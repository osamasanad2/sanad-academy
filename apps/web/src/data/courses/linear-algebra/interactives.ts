import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every linear algebra lesson, keyed by course/lesson slug. */
export const linearAlgebraInteractives: Record<string, LessonInteractive> = {
  "linear-algebra/vectors-geometry-operations": {
    title: {
      ar: "محاكاة: رحلة متجهين إلى تركيب خطي (Vectors to Combination)",
      en: "Simulation: two vectors to a linear combination",
    },
    intro: {
      ar: "تتبّع متجهين من مركّباتهما إلى الجمع إلى الخلط بالأوزان، وانقر كل عقدة.",
      en: "Follow two vectors from components to addition to weighted mixing, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vectors",
        label: {
          ar: "المتجهان v وw (Vectors)",
          en: "Vectors v and w",
        },
        role: {
          ar: "مركّبات مرتبة",
          en: "Ordered components",
        },
        detail: {
          ar: "v = (3, 2) وw = (1, 4): سهمان أو صفا خصائص.",
          en: "v = (3, 2), w = (1, 4): two arrows or feature rows.",
        },
        examples: ["v=(3,2)", "w=(1,4)"],
        hue: 210,
      },
      {
        id: "add",
        label: {
          ar: "الجمع (Addition)",
          en: "Addition",
        },
        role: {
          ar: "مركّبة بمركّبة",
          en: "Component by component",
        },
        detail: {
          ar: "(3+1, 2+4) = (4, 6): رأس إلى ذيل أو قطر متوازي الأضلاع.",
          en: "(3+1, 2+4) = (4, 6): head-to-tail or parallelogram diagonal.",
        },
        examples: ["v+w=(4,6)"],
        hue: 180,
      },
      {
        id: "scale",
        label: {
          ar: "الضرب القياسي (Scaling)",
          en: "Scalar multiplication",
        },
        role: {
          ar: "تمديد أو عكس",
          en: "Stretch or flip",
        },
        detail: {
          ar: "2v يضاعف الطول و−w يعكس الاتجاه دون تدوير.",
          en: "2v doubles length and −w reverses direction without rotating.",
        },
        examples: ["2v=(6,4)", "-w=(-1,-4)"],
        hue: 150,
      },
      {
        id: "combo",
        label: {
          ar: "التركيب الخطي (Combination)",
          en: "Linear combination",
        },
        role: {
          ar: "خلط بالأوزان",
          en: "Mixing with weights",
        },
        detail: {
          ar: "2v − w = (5, 0): نقطة جديدة من خلط اتجاهين.",
          en: "2v − w = (5, 0): a new point from mixing two directions.",
        },
        examples: ["2v-w=(5,0)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التمثيل",
          en: "1 · Represent",
        },
        body: {
          ar: "نكتب المتجهين مركّباتٍ مرتبة.",
          en: "Write both vectors as ordered components.",
        },
        nodeIndex: 0,
        payload: "v=(3,2)",
      },
      {
        title: {
          ar: "2 · الجمع",
          en: "2 · Add",
        },
        body: {
          ar: "نجمع مركّبة بمركّبة.",
          en: "Add component by component.",
        },
        nodeIndex: 1,
        payload: "v+w=(4,6)",
      },
      {
        title: {
          ar: "3 · التمديد",
          en: "3 · Scale",
        },
        body: {
          ar: "نمدّد ونعكس بالأعداد القياسية.",
          en: "Stretch and flip with scalars.",
        },
        nodeIndex: 2,
        payload: "2v=(6,4)",
      },
      {
        title: {
          ar: "4 · الخلط",
          en: "4 · Mix",
        },
        body: {
          ar: "نخلط بالأوزان لنصل إلى نقطة جديدة.",
          en: "Mix with weights to reach a new point.",
        },
        nodeIndex: 3,
        payload: "2v-w=(5,0)",
      },
    ],
  },
  "linear-algebra/dot-product-norms-angles": {
    title: {
      ar: "محاكاة: من ضرب نقطي إلى تشابه (Dot to Similarity)",
      en: "Simulation: dot product to similarity",
    },
    intro: {
      ar: "تتبّع متجهين من الضرب النقطي إلى المعيار إلى الزاوية إلى قرار التشابه.",
      en: "Follow two vectors from dot product to norm to angle to a similarity decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "dot",
        label: {
          ar: "الضرب النقطي (Dot Product)",
          en: "Dot product",
        },
        role: {
          ar: "عدد واحد يلخّص",
          en: "One summarizing number",
        },
        detail: {
          ar: "(3,2)·(1,4) = 11 موجب فالزاوية حادة.",
          en: "(3,2)·(1,4) = 11, positive so the angle is acute.",
        },
        examples: ["v·w=11"],
        hue: 210,
      },
      {
        id: "norm",
        label: {
          ar: "المعياران (Norms)",
          en: "Norms",
        },
        role: {
          ar: "طول كل متجه",
          en: "Each vector's length",
        },
        detail: {
          ar: "|v| و|w| بفيثاغورس من المركّبات.",
          en: "|v| and |w| by Pythagoras from components.",
        },
        examples: ["|v|=√13"],
        hue: 180,
      },
      {
        id: "angle",
        label: {
          ar: "الزاوية (Angle)",
          en: "Angle",
        },
        role: {
          ar: "cos θ من الصيغة",
          en: "cos θ from the formula",
        },
        detail: {
          ar: "cos θ = v·w ÷ (|v||w|) قيمة بين −1 و1.",
          en: "cos θ = v·w / (|v||w|), between −1 and 1.",
        },
        examples: ["cos θ≈0.74"],
        hue: 150,
      },
      {
        id: "decision",
        label: {
          ar: "قرار التشابه (Decision)",
          en: "Similarity decision",
        },
        role: {
          ar: "ترتيب أو رفض",
          en: "Rank or reject",
        },
        detail: {
          ar: "قريب من 1 يُقدَّم في البحث والتوصية، وقريب من صفر يُستبعد.",
          en: "Near 1 ranks first in search and recommendation; near zero is dropped.",
        },
        examples: ["similar ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الضرب",
          en: "1 · Dot",
        },
        body: {
          ar: "نحسب الضرب النقطي ونقرأ إشارته.",
          en: "Compute the dot product and read its sign.",
        },
        nodeIndex: 0,
        payload: "v·w=11",
      },
      {
        title: {
          ar: "2 · القياس",
          en: "2 · Measure",
        },
        body: {
          ar: "نقيس طولي المتجهين.",
          en: "Measure both lengths.",
        },
        nodeIndex: 1,
        payload: "|v|=√13",
      },
      {
        title: {
          ar: "3 · الزاوية",
          en: "3 · Angle",
        },
        body: {
          ar: "نستخرج جيب تمام الزاوية.",
          en: "Extract the cosine of the angle.",
        },
        nodeIndex: 2,
        payload: "cos θ≈0.74",
      },
      {
        title: {
          ar: "4 · القرار",
          en: "4 · Decide",
        },
        body: {
          ar: "نقرر التشابه ونرتّب النتائج.",
          en: "Decide similarity and rank results.",
        },
        nodeIndex: 3,
        payload: "similar ✓",
      },
    ],
  },
  "linear-algebra/matrices-operations-transpose": {
    title: {
      ar: "محاكاة: مصفوفة تُجمع وتُنقل (Add and Transpose)",
      en: "Simulation: a matrix added and transposed",
    },
    intro: {
      ar: "تتبّع مصفوفة بيانات من أبعادها إلى جمعها إلى منقولتها إلى قراءتها عيّنات وخصائص.",
      en: "Follow a data matrix from dimensions to addition to transpose to samples-and-features reading.",
    },
    layout: "flow",
    nodes: [
      {
        id: "shape",
        label: {
          ar: "الأبعاد (Dimensions)",
          en: "Dimensions",
        },
        role: {
          ar: "صفوف × أعمدة",
          en: "Rows × columns",
        },
        detail: {
          ar: "A مصفوفة 2×3: صفان وثلاثة أعمدة.",
          en: "A is 2×3: two rows, three columns.",
        },
        examples: ["2x3"],
        hue: 210,
      },
      {
        id: "add",
        label: {
          ar: "الجمع (Addition)",
          en: "Addition",
        },
        role: {
          ar: "عنصر بعنصر",
          en: "Entry by entry",
        },
        detail: {
          ar: "يشترط تطابق الأبعاد تمامًا.",
          en: "Requires exactly matching dimensions.",
        },
        examples: ["A+B"],
        hue: 180,
      },
      {
        id: "transpose",
        label: {
          ar: "المنقولة (Transpose)",
          en: "Transpose",
        },
        role: {
          ar: "صفوف تصبح أعمدة",
          en: "Rows become columns",
        },
        detail: {
          ar: "2×3 تصبح 3×2 و(Aᵀ)ᵀ = A.",
          en: "2×3 becomes 3×2 and (Aᵀ)ᵀ = A.",
        },
        examples: ["Aᵀ 3x2"],
        hue: 150,
      },
      {
        id: "data",
        label: {
          ar: "قراءة البيانات (Data)",
          en: "Data reading",
        },
        role: {
          ar: "عيّنات × خصائص",
          en: "Samples × features",
        },
        detail: {
          ar: "كل صف عيّنة وكل عمود خاصية باتفاق معلن.",
          en: "Each row a sample, each column a feature, by declared convention.",
        },
        examples: ["1000x20"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأبعاد",
          en: "1 · Shape",
        },
        body: {
          ar: "نحدّد الصفوف والأعمدة أولًا.",
          en: "Fix rows and columns first.",
        },
        nodeIndex: 0,
        payload: "2x3",
      },
      {
        title: {
          ar: "2 · الجمع",
          en: "2 · Add",
        },
        body: {
          ar: "نجمع عنصرًا بعنصر.",
          en: "Add entry by entry.",
        },
        nodeIndex: 1,
        payload: "A+B",
      },
      {
        title: {
          ar: "3 · النقل",
          en: "3 · Transpose",
        },
        body: {
          ar: "نبدّل الصفوف والأعمدة.",
          en: "Swap rows and columns.",
        },
        nodeIndex: 2,
        payload: "Aᵀ 3x2",
      },
      {
        title: {
          ar: "4 · القراءة",
          en: "4 · Read",
        },
        body: {
          ar: "نقرأ العيّنات والخصائص.",
          en: "Read samples and features.",
        },
        nodeIndex: 3,
        payload: "1000x20",
      },
    ],
  },
  "linear-algebra/matrix-multiplication-composition": {
    title: {
      ar: "محاكاة: تحويلان يُركَّبان (Composing Transformations)",
      en: "Simulation: composing two transformations",
    },
    intro: {
      ar: "تتبّع متجهًا عبر تحويلين مركّبين بضرب مصفوفتين، ولاحظ أثر الترتيب.",
      en: "Follow a vector through two composed transformations via matrix product, noting order's effect.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vector",
        label: {
          ar: "المتجه x (Vector)",
          en: "Vector x",
        },
        role: {
          ar: "نقطة البداية",
          en: "Starting point",
        },
        detail: {
          ar: "x = (5, 6) أوزان لأعمدة A أو إحداثيات نقطة.",
          en: "x = (5, 6): weights for A's columns or point coordinates.",
        },
        examples: ["x=(5,6)"],
        hue: 210,
      },
      {
        id: "first",
        label: {
          ar: "التحويل الأول B (First)",
          en: "First transformation B",
        },
        role: {
          ar: "يُطبَّق أولًا",
          en: "Applied first",
        },
        detail: {
          ar: "في AB يُطبَّق B على x قبل A، قراءة من اليمين.",
          en: "In AB, B acts on x before A, reading right to left.",
        },
        examples: ["Bx"],
        hue: 180,
      },
      {
        id: "second",
        label: {
          ar: "التحويل الثاني A (Second)",
          en: "Second transformation A",
        },
        role: {
          ar: "يُطبَّق ثانيًا",
          en: "Applied second",
        },
        detail: {
          ar: "A تستقبل ناتج B وتحوّله بدورها.",
          en: "A receives B's output and transforms it in turn.",
        },
        examples: ["A(Bx)"],
        hue: 150,
      },
      {
        id: "product",
        label: {
          ar: "الحاصل AB (Product)",
          en: "Product AB",
        },
        role: {
          ar: "تحويل واحد مكافئ",
          en: "One equivalent transformation",
        },
        detail: {
          ar: "AB مصفوفة واحدة تفعل عمل التحويلين معًا.",
          en: "AB is one matrix doing both transformations' work.",
        },
        examples: ["(AB)x = A(Bx)"],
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
          ar: "نبدأ بالمتجه x.",
          en: "Start with vector x.",
        },
        nodeIndex: 0,
        payload: "x=(5,6)",
      },
      {
        title: {
          ar: "2 · الأول",
          en: "2 · First",
        },
        body: {
          ar: "نطبّق B أولًا رغم كتابته يمينًا.",
          en: "Apply B first despite its right position.",
        },
        nodeIndex: 1,
        payload: "Bx",
      },
      {
        title: {
          ar: "3 · الثاني",
          en: "3 · Second",
        },
        body: {
          ar: "نطبّق A على الناتج.",
          en: "Apply A to the result.",
        },
        nodeIndex: 2,
        payload: "A(Bx)",
      },
      {
        title: {
          ar: "4 · التركيب",
          en: "4 · Compose",
        },
        body: {
          ar: "الحاصل AB يختصر الخطوتين.",
          en: "The product AB collapses both steps.",
        },
        nodeIndex: 3,
        payload: "(AB)x = A(Bx)",
      },
    ],
  },
  "linear-algebra/linear-systems-gaussian-elimination": {
    title: {
      ar: "محاكاة: نظام يُحذف ويُحل (Eliminate and Solve)",
      en: "Simulation: eliminate and solve",
    },
    intro: {
      ar: "تتبّع نظامًا من معادلاته إلى المصفوفة الموسّعة إلى المثلث إلى الحل.",
      en: "Follow a system from equations to augmented matrix to triangle to solution.",
    },
    layout: "flow",
    nodes: [
      {
        id: "equations",
        label: {
          ar: "المعادلات (Equations)",
          en: "Equations",
        },
        role: {
          ar: "خطوط تتقاطع",
          en: "Intersecting lines",
        },
        detail: {
          ar: "2x + y = 5 وx − 3y = −1 خطان وحلّهما نقطة تقاطعهما.",
          en: "2x + y = 5 and x − 3y = −1: two lines, solution at intersection.",
        },
        examples: ["Ax=b"],
        hue: 210,
      },
      {
        id: "augmented",
        label: {
          ar: "الموسّعة (Augmented)",
          en: "Augmented matrix",
        },
        role: {
          ar: "A مع b",
          en: "A with b",
        },
        detail: {
          ar: "عمود الثوابت يرافق كل عملية صفوف.",
          en: "The constant column accompanies every row operation.",
        },
        examples: ["[A|b]"],
        hue: 180,
      },
      {
        id: "triangle",
        label: {
          ar: "المثلث العلوي (Triangular)",
          en: "Upper triangular",
        },
        role: {
          ar: "محاور وأصفار تحتها",
          en: "Pivots, zeros below",
        },
        detail: {
          ar: "الحذف يصفّر تحت المحاور خطوة خطوة.",
          en: "Elimination zeros below pivots step by step.",
        },
        examples: ["U"],
        hue: 150,
      },
      {
        id: "solution",
        label: {
          ar: "الحل (Solution)",
          en: "Solution",
        },
        role: {
          ar: "تعويض خلفي",
          en: "Back substitution",
        },
        detail: {
          ar: "من آخر معادلة صعودًا: y ثم x، ثم تحقق.",
          en: "From the last equation up: y then x, then verify.",
        },
        examples: ["x=2, y=1"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الترجمة",
          en: "1 · Translate",
        },
        body: {
          ar: "نكتب النظام Ax = b.",
          en: "Write the system as Ax = b.",
        },
        nodeIndex: 0,
        payload: "Ax=b",
      },
      {
        title: {
          ar: "2 · الإلحاق",
          en: "2 · Append",
        },
        body: {
          ar: "نلصق b بالمصفوفة.",
          en: "Append b to the matrix.",
        },
        nodeIndex: 1,
        payload: "[A|b]",
      },
      {
        title: {
          ar: "3 · الحذف",
          en: "3 · Eliminate",
        },
        body: {
          ar: "نحذف حتى المثلث العلوي.",
          en: "Eliminate to upper triangular form.",
        },
        nodeIndex: 2,
        payload: "U",
      },
      {
        title: {
          ar: "4 · التعويض",
          en: "4 · Substitute",
        },
        body: {
          ar: "نعوّض خلفيًا ونتحقق.",
          en: "Back-substitute and verify.",
        },
        nodeIndex: 3,
        payload: "x=2, y=1",
      },
    ],
  },
  "linear-algebra/inverse-matrices-lu": {
    title: {
      ar: "محاكاة: تحويل يُعكس ويُحلَّل (Invert and Factor)",
      en: "Simulation: invert and factor",
    },
    intro: {
      ar: "تتبّع مصفوفة من فحص انفرادها إلى معكوسها إلى تحليل LU وحل متكرر.",
      en: "Follow a matrix from singularity check to inverse to LU and repeated solving.",
    },
    layout: "flow",
    nodes: [
      {
        id: "check",
        label: {
          ar: "فحص الانفراد (Check)",
          en: "Singularity check",
        },
        role: {
          ar: "محدد ومحاور",
          en: "Determinant and pivots",
        },
        detail: {
          ar: "محدد غير صفري ومحاور كاملة يعني معكوسًا موجودًا.",
          en: "Nonzero determinant and full pivots mean an inverse exists.",
        },
        examples: ["det≠0"],
        hue: 210,
      },
      {
        id: "inverse",
        label: {
          ar: "المعكوس (Inverse)",
          en: "Inverse",
        },
        role: {
          ar: "يعكس التحويل",
          en: "Undoes the transformation",
        },
        detail: {
          ar: "A A⁻¹ = I: تطبيق ثم عكس يعيد الأصل.",
          en: "A A⁻¹ = I: apply then undo returns the original.",
        },
        examples: ["A⁻¹"],
        hue: 180,
      },
      {
        id: "lu",
        label: {
          ar: "تحليل LU (Factor)",
          en: "LU factorization",
        },
        role: {
          ar: "حذف مخزّن",
          en: "Stored elimination",
        },
        detail: {
          ar: "A = LU بمثلثية سفلية وعلوية.",
          en: "A = LU with lower and upper triangular factors.",
        },
        examples: ["A=LU"],
        hue: 150,
      },
      {
        id: "solve",
        label: {
          ar: "حل متكرر (Solve)",
          en: "Repeated solving",
        },
        role: {
          ar: "تعويضان مثلثيان",
          en: "Two triangular solves",
        },
        detail: {
          ar: "كل b جديدة تُحل بكلفة n² دون حذف جديد.",
          en: "Each new b solves at n² cost without new elimination.",
        },
        examples: ["Ly=b, Ux=y"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفحص",
          en: "1 · Check",
        },
        body: {
          ar: "نتأكد أن المصفوفة غير مفردة.",
          en: "Confirm the matrix is non-singular.",
        },
        nodeIndex: 0,
        payload: "det≠0",
      },
      {
        title: {
          ar: "2 · العكس",
          en: "2 · Invert",
        },
        body: {
          ar: "نحسب المعكوس أو نفهمه نظريًا.",
          en: "Compute the inverse or understand it theoretically.",
        },
        nodeIndex: 1,
        payload: "A⁻¹",
      },
      {
        title: {
          ar: "3 · التحليل",
          en: "3 · Factor",
        },
        body: {
          ar: "نخزّن الحذف في LU.",
          en: "Store elimination in LU.",
        },
        nodeIndex: 2,
        payload: "A=LU",
      },
      {
        title: {
          ar: "4 · الحل",
          en: "4 · Solve",
        },
        body: {
          ar: "نحل لكل b جديدة بسرعة.",
          en: "Solve fast for each new b.",
        },
        nodeIndex: 3,
        payload: "Ly=b, Ux=y",
      },
    ],
  },
  "linear-algebra/determinants": {
    title: {
      ar: "محاكاة: مساحة تتمدد أو تنهار (Area Scaling)",
      en: "Simulation: area scaling or collapsing",
    },
    intro: {
      ar: "تتبّع عمودين من متوازي أضلاعهما إلى المحدد إلى حكم المعكوس.",
      en: "Follow two columns from their parallelogram to determinant to inverse verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "columns",
        label: {
          ar: "العمودان (Columns)",
          en: "Columns",
        },
        role: {
          ar: "يرسمان متوازي أضلاع",
          en: "Span a parallelogram",
        },
        detail: {
          ar: "عمودا A سهمان من الأصل يحددان مساحة.",
          en: "A's columns are arrows from the origin defining an area.",
        },
        examples: ["(3,2)", "(1,4)"],
        hue: 210,
      },
      {
        id: "area",
        label: {
          ar: "المساحة (Area)",
          en: "Area",
        },
        role: {
          ar: "قيمة مطلقة للمحدد",
          en: "Absolute determinant",
        },
        detail: {
          ar: "مساحة متوازي الأضلاع 10 وحدات مربعة.",
          en: "Parallelogram area is 10 square units.",
        },
        examples: ["area=10"],
        hue: 180,
      },
      {
        id: "sign",
        label: {
          ar: "الإشارة (Sign)",
          en: "Sign",
        },
        role: {
          ar: "اتجاه محفوظ أو معكوس",
          en: "Orientation kept or flipped",
        },
        detail: {
          ar: "موجب يحفظ الاتجاه وسالب يعكسه وصفر ينهار.",
          en: "Positive keeps orientation, negative flips, zero collapses.",
        },
        examples: ["det=+10"],
        hue: 150,
      },
      {
        id: "verdict",
        label: {
          ar: "حكم المعكوس (Verdict)",
          en: "Inverse verdict",
        },
        role: {
          ar: "موجود أو مفردة",
          en: "Exists or singular",
        },
        detail: {
          ar: "محدد غير صفري يعني معكوسًا موجودًا وحلًا وحيدًا.",
          en: "Nonzero determinant means inverse exists and solution is unique.",
        },
        examples: ["invertible ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الرسم",
          en: "1 · Draw",
        },
        body: {
          ar: "نرسم العمودين ومتوازي الأضلاع.",
          en: "Draw columns and parallelogram.",
        },
        nodeIndex: 0,
        payload: "(3,2)",
      },
      {
        title: {
          ar: "2 · القياس",
          en: "2 · Measure",
        },
        body: {
          ar: "نقيس المساحة بالمحدد.",
          en: "Measure area by determinant.",
        },
        nodeIndex: 1,
        payload: "area=10",
      },
      {
        title: {
          ar: "3 · الإشارة",
          en: "3 · Sign",
        },
        body: {
          ar: "نقرأ إشارة الاتجاه.",
          en: "Read orientation sign.",
        },
        nodeIndex: 2,
        payload: "det=+10",
      },
      {
        title: {
          ar: "4 · الحكم",
          en: "4 · Verdict",
        },
        body: {
          ar: "نحكم على المعكوس والحل.",
          en: "Judge inverse and solution.",
        },
        nodeIndex: 3,
        payload: "invertible ✓",
      },
    ],
  },
  "linear-algebra/vector-spaces-subspaces": {
    title: {
      ar: "محاكاة: مجموعة تُختبر فضاءً جزئيًا (Subspace Test)",
      en: "Simulation: testing a subspace",
    },
    intro: {
      ar: "تتبّع خطًا عبر الأصل عبر فحوص الصفر والجمع والضرب إلى الحكم.",
      en: "Follow a line through the origin through zero, addition, and scaling checks to a verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "set",
        label: {
          ar: "المجموعة (Set)",
          en: "The set",
        },
        role: {
          ar: "خط عبر الأصل",
          en: "Line through origin",
        },
        detail: {
          ar: "y = 2x مجموعة نقاط لا نهائية في المستوى.",
          en: "y = 2x, infinitely many points in the plane.",
        },
        examples: ["y=2x"],
        hue: 210,
      },
      {
        id: "zero",
        label: {
          ar: "فحص الصفر (Zero)",
          en: "Zero check",
        },
        role: {
          ar: "هل الأصل داخل؟",
          en: "Is origin inside?",
        },
        detail: {
          ar: "(0, 0) يحقق 0 = 2×0 فهو داخل المجموعة.",
          en: "(0, 0) satisfies 0 = 2×0, so it is inside.",
        },
        examples: ["(0,0) ✓"],
        hue: 180,
      },
      {
        id: "closure",
        label: {
          ar: "الإغلاق (Closure)",
          en: "Closure",
        },
        role: {
          ar: "جمع وضرب يبقيان داخل",
          en: "Add and scale stay inside",
        },
        detail: {
          ar: "مجموع نقطتين على الخط ومضاعف أي نقطة يبقيان عليه.",
          en: "Sum of two line points and any multiple stay on it.",
        },
        examples: ["v+w", "kv"],
        hue: 150,
      },
      {
        id: "verdict",
        label: {
          ar: "الحكم (Verdict)",
          en: "Verdict",
        },
        role: {
          ar: "فضاء جزئي",
          en: "Subspace",
        },
        detail: {
          ar: "الفحوص الثلاثة ناجحة فالخط فضاء جزئي بعده 1.",
          en: "All three checks pass: a one-dimensional subspace.",
        },
        examples: ["subspace ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المجموعة",
          en: "1 · Set",
        },
        body: {
          ar: "نعرّف المجموعة المرشحة.",
          en: "Define the candidate set.",
        },
        nodeIndex: 0,
        payload: "y=2x",
      },
      {
        title: {
          ar: "2 · الصفر",
          en: "2 · Zero",
        },
        body: {
          ar: "نفحص احتواء الصفر.",
          en: "Check zero containment.",
        },
        nodeIndex: 1,
        payload: "(0,0) ✓",
      },
      {
        title: {
          ar: "3 · الإغلاق",
          en: "3 · Closure",
        },
        body: {
          ar: "نفحص إغلاق الجمع والضرب.",
          en: "Check addition and scaling closure.",
        },
        nodeIndex: 2,
        payload: "v+w",
      },
      {
        title: {
          ar: "4 · الحكم",
          en: "4 · Verdict",
        },
        body: {
          ar: "نحكم: فضاء جزئي أم لا.",
          en: "Decide: subspace or not.",
        },
        nodeIndex: 3,
        payload: "subspace ✓",
      },
    ],
  },
  "linear-algebra/linear-independence-span-basis": {
    title: {
      ar: "محاكاة: من امتداد إلى أساس (Span to Basis)",
      en: "Simulation: span to basis",
    },
    intro: {
      ar: "تتبّع متجهين من تراكيبهما إلى فحص الاستقلال إلى أساس وإحداثيات.",
      en: "Follow two vectors from combinations to independence check to basis and coordinates.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vectors",
        label: {
          ar: "المتجهان (Vectors)",
          en: "Two vectors",
        },
        role: {
          ar: "مرشحا أساس",
          en: "Basis candidates",
        },
        detail: {
          ar: "v = (1, 1) وw = (1, −1) اتجاهان مختلفان.",
          en: "v = (1, 1), w = (1, −1): two different directions.",
        },
        examples: ["v=(1,1)", "w=(1,-1)"],
        hue: 210,
      },
      {
        id: "span",
        label: {
          ar: "الامتداد (Span)",
          en: "Span",
        },
        role: {
          ar: "كل التراكيب",
          en: "All combinations",
        },
        detail: {
          ar: "تراكيبهما تصل كل نقطة في المستوى.",
          en: "Their combinations reach every plane point.",
        },
        examples: ["span=R²"],
        hue: 180,
      },
      {
        id: "independence",
        label: {
          ar: "الاستقلال (Independence)",
          en: "Independence",
        },
        role: {
          ar: "لا تكرار",
          en: "No redundancy",
        },
        detail: {
          ar: "لا واحد منهما مضاعف الآخر فهما مستقلان.",
          en: "Neither is a multiple of the other: independent.",
        },
        examples: ["independent ✓"],
        hue: 150,
      },
      {
        id: "basis",
        label: {
          ar: "الأساس والإحداثيات (Basis)",
          en: "Basis and coordinates",
        },
        role: {
          ar: "كتابة وحيدة",
          en: "Unique writing",
        },
        detail: {
          ar: "(3, 1) = 2v + w إحداثياته (2, 1) بهذا الأساس.",
          en: "(3, 1) = 2v + w, coordinates (2, 1) in this basis.",
        },
        examples: ["coords=(2,1)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الترشيح",
          en: "1 · Propose",
        },
        body: {
          ar: "نقترح متجهين مرشحين.",
          en: "Propose two candidate vectors.",
        },
        nodeIndex: 0,
        payload: "v=(1,1)",
      },
      {
        title: {
          ar: "2 · الامتداد",
          en: "2 · Span",
        },
        body: {
          ar: "نفحص وصول تراكيبهما للكل.",
          en: "Check their combinations reach everything.",
        },
        nodeIndex: 1,
        payload: "span=R²",
      },
      {
        title: {
          ar: "3 · الاستقلال",
          en: "3 · Independence",
        },
        body: {
          ar: "نفحص غياب التكرار.",
          en: "Check absence of redundancy.",
        },
        nodeIndex: 2,
        payload: "independent ✓",
      },
      {
        title: {
          ar: "4 · الإحداثيات",
          en: "4 · Coordinates",
        },
        body: {
          ar: "نكتب الهدف إحداثيات وحيدة.",
          en: "Write the target in unique coordinates.",
        },
        nodeIndex: 3,
        payload: "coords=(2,1)",
      },
    ],
  },
  "linear-algebra/rank-nullity-four-subspaces": {
    title: {
      ar: "محاكاة: خريطة الفضاءات الأربعة (Four Subspaces)",
      en: "Simulation: map of the four subspaces",
    },
    intro: {
      ar: "تتبّع مصفوفة من محاورها إلى رتبتها وعدمها إلى فضاءاتها الأربعة.",
      en: "Follow a matrix from pivots to rank and nullity to its four subspaces.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pivots",
        label: {
          ar: "المحاور (Pivots)",
          en: "Pivots",
        },
        role: {
          ar: "بعد الحذف",
          en: "After elimination",
        },
        detail: {
          ar: "محور واحد لمصفوفة صفها مكرر الاتجاه.",
          en: "One pivot for a repeated-direction-row matrix.",
        },
        examples: ["pivots=1"],
        hue: 210,
      },
      {
        id: "rank",
        label: {
          ar: "الرتبة (Rank)",
          en: "Rank",
        },
        role: {
          ar: "بعد فضاء الأعمدة",
          en: "Column-space dimension",
        },
        detail: {
          ar: "الصورة خط واحد فالرتبة 1.",
          en: "Image is one line, so rank is 1.",
        },
        examples: ["rank=1"],
        hue: 180,
      },
      {
        id: "nullity",
        label: {
          ar: "العدمية (Nullity)",
          en: "Nullity",
        },
        role: {
          ar: "اتجاهات ممحوة",
          en: "Erased directions",
        },
        detail: {
          ar: "اتجاه عدم واحد (−2, 1) يحوَّل لصفر.",
          en: "One null direction (−2, 1) maps to zero.",
        },
        examples: ["nullity=1"],
        hue: 150,
      },
      {
        id: "four",
        label: {
          ar: "الفضاءات الأربعة (Four)",
          en: "Four subspaces",
        },
        role: {
          ar: "خريطة كاملة",
          en: "Complete map",
        },
        detail: {
          ar: "أعمدة وعدم وصفوف وعدم أيسر بعلاقتي تعامد.",
          en: "Columns, null, rows, left null with two orthogonality relations.",
        },
        examples: ["C(A), N(A)", "C(Aᵀ), N(Aᵀ)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحذف",
          en: "1 · Eliminate",
        },
        body: {
          ar: "نحذف ونعدّ المحاور.",
          en: "Eliminate and count pivots.",
        },
        nodeIndex: 0,
        payload: "pivots=1",
      },
      {
        title: {
          ar: "2 · الرتبة",
          en: "2 · Rank",
        },
        body: {
          ar: "نقرأ بعد فضاء الأعمدة.",
          en: "Read column-space dimension.",
        },
        nodeIndex: 1,
        payload: "rank=1",
      },
      {
        title: {
          ar: "3 · العدم",
          en: "3 · Nullity",
        },
        body: {
          ar: "نبني أساس العدم من الحر.",
          en: "Build null basis from free variables.",
        },
        nodeIndex: 2,
        payload: "nullity=1",
      },
      {
        title: {
          ar: "4 · الخريطة",
          en: "4 · Map",
        },
        body: {
          ar: "نرسم الفضاءات الأربعة وتعامدها.",
          en: "Draw the four subspaces and orthogonality.",
        },
        nodeIndex: 3,
        payload: "C(A), N(A)",
      },
    ],
  },
  "linear-algebra/linear-transformations": {
    title: {
      ar: "محاكاة: فضاء يتحول (Space Transformed)",
      en: "Simulation: space transformed",
    },
    intro: {
      ar: "تتبّع متجهي أساس عبر تحويل إلى صورتيهما إلى مصفوفته وتركيبه.",
      en: "Follow basis vectors through a transformation to their images, its matrix, and composition.",
    },
    layout: "flow",
    nodes: [
      {
        id: "basis",
        label: {
          ar: "متجها الأساس (Basis)",
          en: "Basis vectors",
        },
        role: {
          ar: "(1,0) و(0,1)",
          en: "(1,0) and (0,1)",
        },
        detail: {
          ar: "نقطتا الانطلاق اللتان تحددان التحويل كله.",
          en: "The two starting points determining the whole transformation.",
        },
        examples: ["e1", "e2"],
        hue: 210,
      },
      {
        id: "images",
        label: {
          ar: "الصورتان (Images)",
          en: "Images",
        },
        role: {
          ar: "أين يذهبان؟",
          en: "Where do they go?",
        },
        detail: {
          ar: "تدوير 90° يرسل e1 إلى (0, 1) وe2 إلى (−1, 0).",
          en: "90° rotation sends e1 to (0, 1), e2 to (−1, 0).",
        },
        examples: ["(0,1)", "(-1,0)"],
        hue: 180,
      },
      {
        id: "matrix",
        label: {
          ar: "المصفوفة (Matrix)",
          en: "Matrix",
        },
        role: {
          ar: "الصورتان عمودان",
          en: "Images as columns",
        },
        detail: {
          ar: "[[0, −1], [1, 0]] عموداها صورتا الأساس.",
          en: "[[0, −1], [1, 0]] with basis images as columns.",
        },
        examples: ["R"],
        hue: 150,
      },
      {
        id: "compose",
        label: {
          ar: "التركيب (Compose)",
          en: "Composition",
        },
        role: {
          ar: "ضرب مصفوفات",
          en: "Matrix product",
        },
        detail: {
          ar: "تحويل ثانٍ بعد الأول حاصل ضرب مصفوفتيهما بترتيب معكوس القراءة.",
          en: "A second transformation after the first is their matrix product, read in reverse.",
        },
        examples: ["AB"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأساس",
          en: "1 · Basis",
        },
        body: {
          ar: "نبدأ بمتجهي الأساس.",
          en: "Start with basis vectors.",
        },
        nodeIndex: 0,
        payload: "e1",
      },
      {
        title: {
          ar: "2 · الصور",
          en: "2 · Images",
        },
        body: {
          ar: "نتتبع أين يذهب كل منهما.",
          en: "Track where each goes.",
        },
        nodeIndex: 1,
        payload: "(0,1)",
      },
      {
        title: {
          ar: "3 · المصفوفة",
          en: "3 · Matrix",
        },
        body: {
          ar: "نضعهما عمودين في مصفوفة.",
          en: "Place them as matrix columns.",
        },
        nodeIndex: 2,
        payload: "R",
      },
      {
        title: {
          ar: "4 · التركيب",
          en: "4 · Compose",
        },
        body: {
          ar: "نركّب تحويلًا ثانيًا بالضرب.",
          en: "Compose a second transformation by multiplication.",
        },
        nodeIndex: 3,
        payload: "AB",
      },
    ],
  },
  "linear-algebra/change-of-basis-coordinates": {
    title: {
      ar: "محاكاة: متجه يغيّر لغته (Vector Changes Language)",
      en: "Simulation: a vector changes language",
    },
    intro: {
      ar: "تتبّع متجهًا من إحداثياته المائلة عبر P إلى القياسية والعودة.",
      en: "Follow a vector from tilted coordinates through P to standard and back.",
    },
    layout: "flow",
    nodes: [
      {
        id: "tilted",
        label: {
          ar: "إحداثيات مائلة (Tilted)",
          en: "Tilted coordinates",
        },
        role: {
          ar: "(2, 1) بأساس جديد",
          en: "(2, 1) in new basis",
        },
        detail: {
          ar: "وزنان لمتجهي الأساس المائل v وw.",
          en: "Weights for tilted basis vectors v and w.",
        },
        examples: ["(2,1)_B"],
        hue: 210,
      },
      {
        id: "P",
        label: {
          ar: "مصفوفة P (Matrix P)",
          en: "Matrix P",
        },
        role: {
          ar: "أعمدة الأساس",
          en: "Basis columns",
        },
        detail: {
          ar: "أعمدتها v وw بالإحداثيات القياسية.",
          en: "Columns are v and w in standard coordinates.",
        },
        examples: ["P"],
        hue: 180,
      },
      {
        id: "standard",
        label: {
          ar: "قياسية (Standard)",
          en: "Standard",
        },
        role: {
          ar: "(3, 1)",
          en: "(3, 1)",
        },
        detail: {
          ar: "نفس السهم بوصف قياسي مألوف.",
          en: "Same arrow in familiar standard description.",
        },
        examples: ["(3,1)"],
        hue: 150,
      },
      {
        id: "return",
        label: {
          ar: "العودة (Return)",
          en: "Return",
        },
        role: {
          ar: "P⁻¹ تعيد البدء",
          en: "P⁻¹ returns to start",
        },
        detail: {
          ar: "حل نظام أو ضرب بالمعكوس يعيد (2, 1).",
          en: "Solving or inverse multiplication returns (2, 1).",
        },
        examples: ["(2,1)_B ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الوصف",
          en: "1 · Describe",
        },
        body: {
          ar: "نصف المتجه بالأساس المائل.",
          en: "Describe vector in tilted basis.",
        },
        nodeIndex: 0,
        payload: "(2,1)_B",
      },
      {
        title: {
          ar: "2 · الترجمة",
          en: "2 · Translate",
        },
        body: {
          ar: "نضرب في P للترجمة.",
          en: "Multiply by P to translate.",
        },
        nodeIndex: 1,
        payload: "P",
      },
      {
        title: {
          ar: "3 · القياسية",
          en: "3 · Standard",
        },
        body: {
          ar: "نقرأ الإحداثيات القياسية.",
          en: "Read standard coordinates.",
        },
        nodeIndex: 2,
        payload: "(3,1)",
      },
      {
        title: {
          ar: "4 · العودة",
          en: "4 · Return",
        },
        body: {
          ar: "نعود بالمعكوس للتحقق.",
          en: "Return by inverse to verify.",
        },
        nodeIndex: 3,
        payload: "(2,1)_B ✓",
      },
    ],
  },
  "linear-algebra/orthogonality-projection": {
    title: {
      ar: "محاكاة: ظل أقرب نقطة (Closest Point Shadow)",
      en: "Simulation: closest-point shadow",
    },
    intro: {
      ar: "تتبّع متجهًا من إسقاطه على فضاء إلى خطئه العمودي إلى حكم الأقربية.",
      en: "Follow a vector from subspace projection to perpendicular error to closeness verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vector",
        label: {
          ar: "المتجه b (Vector)",
          en: "Vector b",
        },
        role: {
          ar: "خارج الفضاء",
          en: "Outside subspace",
        },
        detail: {
          ar: "b = (3, 4) هدف لا يقع على محور الإسقاط.",
          en: "b = (3, 4), target off the projection axis.",
        },
        examples: ["b=(3,4)"],
        hue: 210,
      },
      {
        id: "projection",
        label: {
          ar: "الإسقاط p (Projection)",
          en: "Projection p",
        },
        role: {
          ar: "أقرب نقطة",
          en: "Closest point",
        },
        detail: {
          ar: "p = (3, 0) أقرب نقطة محور إلى b.",
          en: "p = (3, 0), closest axis point to b.",
        },
        examples: ["p=(3,0)"],
        hue: 180,
      },
      {
        id: "error",
        label: {
          ar: "الخطأ e (Error)",
          en: "Error e",
        },
        role: {
          ar: "عمودي على الفضاء",
          en: "Perpendicular to subspace",
        },
        detail: {
          ar: "e = (0, 4) عمودي على المحور فلا تحسين ممكن.",
          en: "e = (0, 4) perpendicular to axis, no improvement possible.",
        },
        examples: ["e=(0,4)", "a·e=0"],
        hue: 150,
      },
      {
        id: "decomposition",
        label: {
          ar: "التحليل (Decomposition)",
          en: "Decomposition",
        },
        role: {
          ar: "b = p + e",
          en: "b = p + e",
        },
        detail: {
          ar: "مركّبة فضاء ومركّبة مكمل عمودي وحيدتان.",
          en: "Unique subspace and complement components.",
        },
        examples: ["b=p+e"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الهدف",
          en: "1 · Target",
        },
        body: {
          ar: "نحدّد المتجه والفضاء.",
          en: "Fix vector and subspace.",
        },
        nodeIndex: 0,
        payload: "b=(3,4)",
      },
      {
        title: {
          ar: "2 · الإسقاط",
          en: "2 · Project",
        },
        body: {
          ar: "نحسب أقرب نقطة إسقاط.",
          en: "Compute closest projection point.",
        },
        nodeIndex: 1,
        payload: "p=(3,0)",
      },
      {
        title: {
          ar: "3 · الخطأ",
          en: "3 · Error",
        },
        body: {
          ar: "نفحص تعامد الخطأ.",
          en: "Check error perpendicularity.",
        },
        nodeIndex: 2,
        payload: "e=(0,4)",
      },
      {
        title: {
          ar: "4 · التحليل",
          en: "4 · Decompose",
        },
        body: {
          ar: "نكتب تحليل المتجه الوحيد.",
          en: "Write unique vector decomposition.",
        },
        nodeIndex: 3,
        payload: "b=p+e",
      },
    ],
  },
  "linear-algebra/gram-schmidt-qr": {
    title: {
      ar: "محاكاة: أساس يتعامد (Orthogonalizing a Basis)",
      en: "Simulation: orthogonalizing a basis",
    },
    intro: {
      ar: "تتبّع متجهين من طرح الإسقاط إلى التطبيع إلى تحليل QR وحل مستقر.",
      en: "Follow two vectors from projection subtraction to normalization to QR and stable solving.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vectors",
        label: {
          ar: "المتجهان (Vectors)",
          en: "Two vectors",
        },
        role: {
          ar: "أساس مائل",
          en: "Tilted basis",
        },
        detail: {
          ar: "a وb غير متعامدين لكنهما مستقلان.",
          en: "a and b non-perpendicular but independent.",
        },
        examples: ["a", "b"],
        hue: 210,
      },
      {
        id: "subtract",
        label: {
          ar: "طرح الإسقاط (Subtract)",
          en: "Subtract projection",
        },
        role: {
          ar: "باقٍ عمودي",
          en: "Perpendicular remainder",
        },
        detail: {
          ar: "b ناقص إسقاطه على a عمودي على a.",
          en: "b minus its projection on a is perpendicular to a.",
        },
        examples: ["b-proj"],
        hue: 180,
      },
      {
        id: "normalize",
        label: {
          ar: "التطبيع (Normalize)",
          en: "Normalize",
        },
        role: {
          ar: "أطوال واحد",
          en: "Unit lengths",
        },
        detail: {
          ar: "قسمة كل باقٍ على طوله تعطي Q متعامدة معيارية.",
          en: "Dividing each remainder by length gives orthonormal Q.",
        },
        examples: ["QᵀQ=I"],
        hue: 150,
      },
      {
        id: "qr",
        label: {
          ar: "تحليل QR (Factor)",
          en: "QR factorization",
        },
        role: {
          ar: "A = QR",
          en: "A = QR",
        },
        detail: {
          ar: "R معاملات الإسقاط مثلثية علوية لحل مستقر.",
          en: "R holds projection coefficients, upper triangular for stable solving.",
        },
        examples: ["A=QR"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البدء",
          en: "1 · Start",
        },
        body: {
          ar: "نبدأ بأساس مائل مستقل.",
          en: "Start with independent tilted basis.",
        },
        nodeIndex: 0,
        payload: "a",
      },
      {
        title: {
          ar: "2 · الطرح",
          en: "2 · Subtract",
        },
        body: {
          ar: "نطرح الإسقاطات على السابقين.",
          en: "Subtract projections on predecessors.",
        },
        nodeIndex: 1,
        payload: "b-proj",
      },
      {
        title: {
          ar: "3 · التطبيع",
          en: "3 · Normalize",
        },
        body: {
          ar: "نطبّع البواقي لأطوال واحد.",
          en: "Normalize remainders to unit length.",
        },
        nodeIndex: 2,
        payload: "QᵀQ=I",
      },
      {
        title: {
          ar: "4 · التحليل",
          en: "4 · Factor",
        },
        body: {
          ar: "نكتب A = QR ونحل بثبات.",
          en: "Write A = QR and solve stably.",
        },
        nodeIndex: 3,
        payload: "A=QR",
      },
    ],
  },
  "linear-algebra/eigenvalues-eigenvectors": {
    title: {
      ar: "محاكاة: اتجاه لا يدور (Direction That Does Not Rotate)",
      en: "Simulation: a direction that does not rotate",
    },
    intro: {
      ar: "تتبّع متجهًا ذاتيًا عبر تحويل يمدّده دون تدوير إلى حكم استقرار.",
      en: "Follow an eigenvector through a transformation scaling it without rotation to a stability verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vector",
        label: {
          ar: "المتجه v (Vector)",
          en: "Vector v",
        },
        role: {
          ar: "اتجاه مرشح",
          en: "Candidate direction",
        },
        detail: {
          ar: "v = (1, 1) اتجاه مائل في المستوى.",
          en: "v = (1, 1), a tilted plane direction.",
        },
        examples: ["v=(1,1)"],
        hue: 210,
      },
      {
        id: "transform",
        label: {
          ar: "التحويل A (Transform)",
          en: "Transformation A",
        },
        role: {
          ar: "يُطبَّق على v",
          en: "Applied to v",
        },
        detail: {
          ar: "A = [[2,1],[1,2]] ترسل v إلى (3, 3).",
          en: "A = [[2,1],[1,2]] sends v to (3, 3).",
        },
        examples: ["Av=(3,3)"],
        hue: 180,
      },
      {
        id: "eigen",
        label: {
          ar: "الزوج الذاتي (Eigenpair)",
          en: "Eigenpair",
        },
        role: {
          ar: "Av = 3v",
          en: "Av = 3v",
        },
        detail: {
          ar: "الاتجاه ثابت والمعامل λ = 3 تمديد.",
          en: "Direction fixed, factor λ = 3 scaling.",
        },
        examples: ["λ=3"],
        hue: 150,
      },
      {
        id: "stability",
        label: {
          ar: "حكم النمو (Growth)",
          en: "Growth verdict",
        },
        role: {
          ar: "تكرار يضخّم",
          en: "Repetition amplifies",
        },
        detail: {
          ar: "تطبيق متكرر يضاعف المركّبة ثلاثًا كل خطوة.",
          en: "Repeated application triples this component each step.",
        },
        examples: ["growth"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الترشيح",
          en: "1 · Propose",
        },
        body: {
          ar: "نقترح اتجاهًا مرشحًا.",
          en: "Propose a candidate direction.",
        },
        nodeIndex: 0,
        payload: "v=(1,1)",
      },
      {
        title: {
          ar: "2 · التطبيق",
          en: "2 · Apply",
        },
        body: {
          ar: "نطبّق التحويل عليه.",
          en: "Apply the transformation.",
        },
        nodeIndex: 1,
        payload: "Av=(3,3)",
      },
      {
        title: {
          ar: "3 · الفحص",
          en: "3 · Check",
        },
        body: {
          ar: "نفحص ثبات الاتجاه ومعامله.",
          en: "Check fixed direction and factor.",
        },
        nodeIndex: 2,
        payload: "λ=3",
      },
      {
        title: {
          ar: "4 · الحكم",
          en: "4 · Verdict",
        },
        body: {
          ar: "نحكم على النمو عند التكرار.",
          en: "Judge growth under repetition.",
        },
        nodeIndex: 3,
        payload: "growth",
      },
    ],
  },
  "linear-algebra/diagonalization-powers": {
    title: {
      ar: "محاكاة: قوة بلا ضرب متكرر (Power Without Repetition)",
      en: "Simulation: power without repetition",
    },
    intro: {
      ar: "تتبّع مصفوفة من أساسها الذاتي إلى قطرها إلى قوتها العاشرة وهيمنة أكبر قيمة.",
      en: "Follow a matrix from eigenbasis to diagonal to tenth power and largest-eigenvalue dominance.",
    },
    layout: "flow",
    nodes: [
      {
        id: "eigenbasis",
        label: {
          ar: "الأساس الذاتي (Eigenbasis)",
          en: "Eigenbasis",
        },
        role: {
          ar: "اتجاهات لا تدور",
          en: "Non-rotating directions",
        },
        detail: {
          ar: "متجهان ذاتيان مستقلان يفكان اقتران التحويل.",
          en: "Two independent eigenvectors decouple the transformation.",
        },
        examples: ["P"],
        hue: 210,
      },
      {
        id: "diagonal",
        label: {
          ar: "القطر D (Diagonal)",
          en: "Diagonal D",
        },
        role: {
          ar: "تمديدات مستقلة",
          en: "Independent scalings",
        },
        detail: {
          ar: "قطر D قيمتان 3 و1 على محوري الأساس الذاتي.",
          en: "D diagonal holds 3 and 1 on eigenbasis axes.",
        },
        examples: ["D=diag(3,1)"],
        hue: 180,
      },
      {
        id: "power",
        label: {
          ar: "القوة (Power)",
          en: "Power",
        },
        role: {
          ar: "رفع قطر فقط",
          en: "Raise diagonal only",
        },
        detail: {
          ar: "D^10 قطرها 59049 و1 بلا ضرب متكرر.",
          en: "D^10 diagonal is 59049 and 1, no repeated multiplication.",
        },
        examples: ["D^10"],
        hue: 150,
      },
      {
        id: "return",
        label: {
          ar: "العودة (Return)",
          en: "Return",
        },
        role: {
          ar: "PD^10P⁻¹",
          en: "PD^10P⁻¹",
        },
        detail: {
          ar: "عودة للأساس القياسي تعطي A^10 وهيمنة اتجاه 3.",
          en: "Returning to standard basis gives A^10 with direction-3 dominance.",
        },
        examples: ["A^10"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفك",
          en: "1 · Decouple",
        },
        body: {
          ar: "ننتقل لأساس ذاتي يفك الاقتران.",
          en: "Move to decoupling eigenbasis.",
        },
        nodeIndex: 0,
        payload: "P",
      },
      {
        title: {
          ar: "2 · القطر",
          en: "2 · Diagonal",
        },
        body: {
          ar: "نقرأ التمديدات القطرية.",
          en: "Read diagonal scalings.",
        },
        nodeIndex: 1,
        payload: "D=diag(3,1)",
      },
      {
        title: {
          ar: "3 · الرفع",
          en: "3 · Raise",
        },
        body: {
          ar: "نرفع القطر للقوة المطلوبة.",
          en: "Raise diagonal to required power.",
        },
        nodeIndex: 2,
        payload: "D^10",
      },
      {
        title: {
          ar: "4 · العودة",
          en: "4 · Return",
        },
        body: {
          ar: "نعود للأساس القياسي.",
          en: "Return to standard basis.",
        },
        nodeIndex: 3,
        payload: "A^10",
      },
    ],
  },
  "linear-algebra/symmetric-matrices-spectral": {
    title: {
      ar: "محاكاة: طيف متناظرة (Symmetric Spectrum)",
      en: "Simulation: symmetric spectrum",
    },
    intro: {
      ar: "تتبّع مصفوفة متناظرة من قيمها الحقيقية إلى متجهاتها المتعامدة إلى تصنيفها.",
      en: "Follow a symmetric matrix from real eigenvalues to orthogonal eigenvectors to classification.",
    },
    layout: "flow",
    nodes: [
      {
        id: "symmetric",
        label: {
          ar: "المتناظرة (Symmetric)",
          en: "Symmetric matrix",
        },
        role: {
          ar: "Aᵀ = A",
          en: "Aᵀ = A",
        },
        detail: {
          ar: "عناصر خارج القطر متساوية عبر القطر.",
          en: "Off-diagonal entries mirror across diagonal.",
        },
        examples: ["Aᵀ=A"],
        hue: 210,
      },
      {
        id: "values",
        label: {
          ar: "القيم الحقيقية (Values)",
          en: "Real eigenvalues",
        },
        role: {
          ar: "1 و3",
          en: "1 and 3",
        },
        detail: {
          ar: "لا مركّب ولا معيب في المتناظرة الحقيقية.",
          en: "No complex, no defective in real symmetric matrices.",
        },
        examples: ["λ=1,3"],
        hue: 180,
      },
      {
        id: "vectors",
        label: {
          ar: "متجهات متعامدة (Vectors)",
          en: "Orthogonal eigenvectors",
        },
        role: {
          ar: "أساس Q",
          en: "Basis Q",
        },
        detail: {
          ar: "اتجاها (1,1) و(1,−1) متعامدان معياريًا بعد التطبيع.",
          en: "Directions (1,1) and (1,−1) orthonormal after normalizing.",
        },
        examples: ["QᵀQ=I"],
        hue: 150,
      },
      {
        id: "class",
        label: {
          ar: "التصنيف (Class)",
          en: "Classification",
        },
        role: {
          ar: "موجبة التعريف",
          en: "Positive definite",
        },
        detail: {
          ar: "قيم موجبة كلها فسطح صيغة وعاء لأعلى.",
          en: "All values positive: upward-bowl quadratic surface.",
        },
        examples: ["positive definite"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التناظر",
          en: "1 · Symmetry",
        },
        body: {
          ar: "نتحقق من Aᵀ = A.",
          en: "Verify Aᵀ = A.",
        },
        nodeIndex: 0,
        payload: "Aᵀ=A",
      },
      {
        title: {
          ar: "2 · القيم",
          en: "2 · Values",
        },
        body: {
          ar: "نحسب قيمًا حقيقية مضمونة.",
          en: "Compute guaranteed real eigenvalues.",
        },
        nodeIndex: 1,
        payload: "λ=1,3",
      },
      {
        title: {
          ar: "3 · التعامد",
          en: "3 · Orthogonality",
        },
        body: {
          ar: "نفحص تعامد المتجهات الذاتية.",
          en: "Check eigenvector orthogonality.",
        },
        nodeIndex: 2,
        payload: "QᵀQ=I",
      },
      {
        title: {
          ar: "4 · التصنيف",
          en: "4 · Classify",
        },
        body: {
          ar: "نصنّف من إشارات القيم.",
          en: "Classify from eigenvalue signs.",
        },
        nodeIndex: 3,
        payload: "positive definite",
      },
    ],
  },
  "linear-algebra/least-squares-regression": {
    title: {
      ar: "محاكاة: خط يقترب من نقاط (Line Approaching Points)",
      en: "Simulation: line approaching points",
    },
    intro: {
      ar: "تتبّع نقاطًا متناثرة من مصفوفة تصميم إلى إسقاط إلى بواقٍ وحكم جودة.",
      en: "Follow scattered points from design matrix to projection to residuals and quality verdict.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "النقاط (Data)",
          en: "Data points",
        },
        role: {
          ar: "ضوضاء حول اتجاه",
          en: "Noise around a trend",
        },
        detail: {
          ar: "ثلاث نقاط لا يمر بها خط واحد تمامًا.",
          en: "Three points no single line passes through exactly.",
        },
        examples: ["(0,1)", "(1,2)", "(2,2)"],
        hue: 210,
      },
      {
        id: "design",
        label: {
          ar: "مصفوفة التصميم (Design)",
          en: "Design matrix",
        },
        role: {
          ar: "ثابت وخاصية",
          en: "Intercept and feature",
        },
        detail: {
          ar: "عمود آحاد وعمود x وهدف y.",
          en: "Ones column, x column, target y.",
        },
        examples: ["A", "b"],
        hue: 180,
      },
      {
        id: "projection",
        label: {
          ar: "الإسقاط (Projection)",
          en: "Projection",
        },
        role: {
          ar: "أفضل خط",
          en: "Best line",
        },
        detail: {
          ar: "إسقاط b على فضاء أعمدة A يعطي تنبؤات الخط الأمثل.",
          en: "Projecting b onto A's column space gives best-line predictions.",
        },
        examples: ["Ax̂"],
        hue: 150,
      },
      {
        id: "residuals",
        label: {
          ar: "البواقي (Residuals)",
          en: "Residuals",
        },
        role: {
          ar: "عمودية على الأعمدة",
          en: "Perpendicular to columns",
        },
        detail: {
          ar: "بواقٍ صغيرة عشوائية وR² يحكمان جودة الملاءمة.",
          en: "Small random residuals and R² judge fit quality.",
        },
        examples: ["e", "R²"],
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
          ar: "نجمع نقاطًا متناثرة حول اتجاه.",
          en: "Gather points scattered around a trend.",
        },
        nodeIndex: 0,
        payload: "(0,1)",
      },
      {
        title: {
          ar: "2 · التصميم",
          en: "2 · Design",
        },
        body: {
          ar: "نبني مصفوفة تصميم وهدفًا.",
          en: "Build design matrix and target.",
        },
        nodeIndex: 1,
        payload: "A",
      },
      {
        title: {
          ar: "3 · الإسقاط",
          en: "3 · Project",
        },
        body: {
          ar: "نسقط على فضاء الأعمدة لأفضل خط.",
          en: "Project onto column space for best line.",
        },
        nodeIndex: 2,
        payload: "Ax̂",
      },
      {
        title: {
          ar: "4 · الحكم",
          en: "4 · Judge",
        },
        body: {
          ar: "نحكم بالبواقي وR² واختبار محجوب.",
          en: "Judge by residuals, R², held-out test.",
        },
        nodeIndex: 3,
        payload: "e",
      },
    ],
  },
  "linear-algebra/svd-pca": {
    title: {
      ar: "محاكاة: مصفوفة تتفكك وتُضغط (Factor and Compress)",
      en: "Simulation: factor and compress",
    },
    intro: {
      ar: "تتبّع مصفوفة من تفكيك SVD إلى طيف قيمها إلى قطع ذيلها وتقريبها.",
      en: "Follow a matrix from SVD factorization to singular spectrum to tail truncation and approximation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "matrix",
        label: {
          ar: "المصفوفة A (Matrix)",
          en: "Matrix A",
        },
        role: {
          ar: "أي شكل",
          en: "Any shape",
        },
        detail: {
          ar: "مستطيلة أو مربعة، مفردة أو كاملة، SVD يعمل.",
          en: "Rectangular or square, singular or full, SVD works.",
        },
        examples: ["A"],
        hue: 210,
      },
      {
        id: "factors",
        label: {
          ar: "العوامل UΣVᵀ (Factors)",
          en: "Factors UΣVᵀ",
        },
        role: {
          ar: "تدوير تمديد تدوير",
          en: "Rotate scale rotate",
        },
        detail: {
          ar: "Vᵀ لاتجاهات رئيسية وΣ تمديد وU لمخرجات.",
          en: "Vᵀ to principal directions, Σ scales, U to outputs.",
        },
        examples: ["UΣVᵀ"],
        hue: 180,
      },
      {
        id: "spectrum",
        label: {
          ar: "الطيف (Spectrum)",
          en: "Spectrum",
        },
        role: {
          ar: "قيم مرتبة تنازليًا",
          en: "Descending values",
        },
        detail: {
          ar: "هبوط حاد يعني بنية رتبة منخفضة قابلة ضغط.",
          en: "Sharp drop means compressible low-rank structure.",
        },
        examples: ["σ1≥σ2≥..."],
        hue: 150,
      },
      {
        id: "truncate",
        label: {
          ar: "القطع (Truncate)",
          en: "Truncate",
        },
        role: {
          ar: "تقريب أمثل",
          en: "Optimal approximation",
        },
        detail: {
          ar: "حذف ذيل صغير يضغط بخطأ مقاس ومحسوب.",
          en: "Dropping small tail compresses with measured error.",
        },
        examples: ["A_r"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التفكيك",
          en: "1 · Factor",
        },
        body: {
          ar: "نفكك A إلى UΣVᵀ.",
          en: "Factor A into UΣVᵀ.",
        },
        nodeIndex: 0,
        payload: "A",
      },
      {
        title: {
          ar: "2 · الطيف",
          en: "2 · Spectrum",
        },
        body: {
          ar: "نقرأ اضمحلال القيم المفردة.",
          en: "Read singular-value decay.",
        },
        nodeIndex: 1,
        payload: "UΣVᵀ",
      },
      {
        title: {
          ar: "3 · القرار",
          en: "3 · Decide",
        },
        body: {
          ar: "نختار رتبة بمقايضة خطأ وحجم.",
          en: "Choose rank trading error and size.",
        },
        nodeIndex: 2,
        payload: "σ1≥σ2≥...",
      },
      {
        title: {
          ar: "4 · الضغط",
          en: "4 · Compress",
        },
        body: {
          ar: "نقطع الذيل ونقيس إعادة البناء.",
          en: "Truncate tail and measure reconstruction.",
        },
        nodeIndex: 3,
        payload: "A_r",
      },
    ],
  },
  "linear-algebra/applications-graphics-ml": {
    title: {
      ar: "محاكاة: أدوات على مسائل حقيقية (Tools on Real Problems)",
      en: "Simulation: tools on real problems",
    },
    intro: {
      ar: "تتبّع مسائل رسوميات وشبكات وبحث وضغط إلى أداة جبر خطي مناسبة لكل منها.",
      en: "Follow graphics, network, search, and compression problems to the right linear-algebra tool for each.",
    },
    layout: "flow",
    nodes: [
      {
        id: "graphics",
        label: {
          ar: "رسوميات (Graphics)",
          en: "Graphics",
        },
        role: {
          ar: "تحويلات مركّبة",
          en: "Composed transforms",
        },
        detail: {
          ar: "نموذج وعرض وإسقاط ضرب مصفوفات متجانسة على GPU.",
          en: "Model, view, projection: homogeneous matrix products on GPU.",
        },
        examples: ["MVP"],
        hue: 210,
      },
      {
        id: "neural",
        label: {
          ar: "شبكة عصبية (Neural)",
          en: "Neural network",
        },
        role: {
          ar: "خطي ثم تنشيط",
          en: "Linear then activation",
        },
        detail: {
          ar: "Wx + b ثم ReLU طبقة بعد طبقة.",
          en: "Wx + b then ReLU, layer after layer.",
        },
        examples: ["ReLU(Wx+b)"],
        hue: 180,
      },
      {
        id: "search",
        label: {
          ar: "بحث دلالي (Search)",
          en: "Semantic search",
        },
        role: {
          ar: "تشابه تمثيلات",
          en: "Embedding similarity",
        },
        detail: {
          ar: "أقرب متجهات معنى لاستعلام بجيب تمام.",
          en: "Nearest meaning vectors to a query by cosine.",
        },
        examples: ["cosine"],
        hue: 150,
      },
      {
        id: "compress",
        label: {
          ar: "ضغط (Compression)",
          en: "Compression",
        },
        role: {
          ar: "SVD رتبة منخفضة",
          en: "Low-rank SVD",
        },
        detail: {
          ar: "قطع قيم مفردة صغيرة يضغط صورة وبيانات.",
          en: "Truncating small singular values compresses images and data.",
        },
        examples: ["A_r"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المسألة",
          en: "1 · Problem",
        },
        body: {
          ar: "نصيغ مسألة حقيقية متجهات ومصفوفات.",
          en: "Formulate a real problem as vectors and matrices.",
        },
        nodeIndex: 0,
        payload: "MVP",
      },
      {
        title: {
          ar: "2 · السؤال",
          en: "2 · Question",
        },
        body: {
          ar: "نسأل: حل أم هيمنة أم بنية أم ملاءمة؟",
          en: "Ask: solve, dominance, structure, or fit?",
        },
        nodeIndex: 1,
        payload: "ReLU(Wx+b)",
      },
      {
        title: {
          ar: "3 · الأداة",
          en: "3 · Tool",
        },
        body: {
          ar: "نختار أداة تناسب السؤال.",
          en: "Choose the tool fitting the question.",
        },
        nodeIndex: 2,
        payload: "cosine",
      },
      {
        title: {
          ar: "4 · التحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "نتحقق بأبعاد وخطأ وأداء خارجي.",
          en: "Verify by dimensions, error, and external performance.",
        },
        nodeIndex: 3,
        payload: "A_r",
      },
    ],
  },
  "linear-algebra/capstone-recommender-image-compression": {
    title: {
      ar: "محاكاة: مشروع يجمع الكورس (Capstone Integration)",
      en: "Simulation: capstone integrating the course",
    },
    intro: {
      ar: "تتبّع مشروعًا من بيانات مشروعة إلى توصية وضغط إلى تقييم وروبرك وشهادة.",
      en: "Follow a project from legitimate data to recommendation and compression to evaluation, rubric, and certificate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "بيانات مشروعة (Data)",
          en: "Legitimate data",
        },
        role: {
          ar: "مصدر وتقسيم محجوب",
          en: "Source and held-out split",
        },
        detail: {
          ar: "تقييمات مرخصة أو مولدة وصورة ملك أو مفتوحة، وتقسيم قبل ضبط.",
          en: "Licensed or generated ratings and owned/open image, split before tuning.",
        },
        examples: ["train/test"],
        hue: 210,
      },
      {
        id: "recommender",
        label: {
          ar: "توصية SVD (Recommender)",
          en: "SVD recommender",
        },
        role: {
          ar: "عوامل كامنة وتشابه",
          en: "Latent factors and similarity",
        },
        detail: {
          ar: "تفكيك تقييمات وترتيب عناصر بتشابه جيب التمام.",
          en: "Factor ratings and rank items by cosine similarity.",
        },
        examples: ["UΣVᵀ"],
        hue: 180,
      },
      {
        id: "compression",
        label: {
          ar: "ضغط صورة (Compression)",
          en: "Image compression",
        },
        role: {
          ar: "رتبة منخفضة ومنحنى",
          en: "Low rank and curve",
        },
        detail: {
          ar: "تقريبات رتب متعددة بخطأ وحجم مقاسين.",
          en: "Several rank approximations with measured error and size.",
        },
        examples: ["rank curve"],
        hue: 150,
      },
      {
        id: "rubric",
        label: {
          ar: "روبرك وشهادة (Rubric)",
          en: "Rubric and certificate",
        },
        role: {
          ar: "100 نقطة وبوابات 60%",
          en: "100 points, 60% gates",
        },
        detail: {
          ar: "تقييم ذاتي بدليل وبوابات وحدات لشهادة إتمام.",
          en: "Evidence-based self-assessment and unit gates for completion certificate.",
        },
        examples: ["100 pts"],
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
          ar: "نوثق مصدرًا ونقسم محجوبًا.",
          en: "Document source and split held-out.",
        },
        nodeIndex: 0,
        payload: "train/test",
      },
      {
        title: {
          ar: "2 · البناء",
          en: "2 · Build",
        },
        body: {
          ar: "نبني توصية بعوامل كامنة.",
          en: "Build latent-factor recommender.",
        },
        nodeIndex: 1,
        payload: "UΣVᵀ",
      },
      {
        title: {
          ar: "3 · الضغط",
          en: "3 · Compress",
        },
        body: {
          ar: "نضغط صورة ونرسم منحنى مقايضة.",
          en: "Compress image and draw tradeoff curve.",
        },
        nodeIndex: 2,
        payload: "rank curve",
      },
      {
        title: {
          ar: "4 · التقييم",
          en: "4 · Evaluate",
        },
        body: {
          ar: "نقيّم بخطوط أساس وروبرك 100.",
          en: "Evaluate with baselines and 100-point rubric.",
        },
        nodeIndex: 3,
        payload: "100 pts",
      },
    ],
  },
};
