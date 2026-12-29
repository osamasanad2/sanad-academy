import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive simulations for every Deep Learning lesson.
 * Key: `deep-learning/<lesson-slug>`, as `getLessonInteractive` expects. Each simulation walks the process the
 * lesson teaches, node by node, with a travelling payload.
 */
export const deepLearningInteractives: Record<string, LessonInteractive> = {
  "deep-learning/deep-learning-mental-model": {
    title: {
      ar: "محاكاة: رحلة صورة داخل شبكة عميقة (Image Journey Simulation)",
      en: "Simulation: an image's journey through a deep network",
    },
    intro: {
      ar: "شغّل الرحلة لترى كيف تتحول بكسلات خام إلى قرار، وانقر كل مرحلة لتفاصيلها.",
      en: "Play the journey to see raw pixels become a decision, and click each stage for detail.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pixels",
        label: {
          ar: "بكسلات خام (Raw Pixels)",
          en: "Raw Pixels",
        },
        role: {
          ar: "أرقام لون لا معنى فرادي",
          en: "Color numbers, meaningless alone",
        },
        detail: {
          ar: "الصورة مصفوفة أرقام 224×224×3. لا تعرف الشبكة ما القطة؛ تعرف أرقامًا فقط، وكل ما سيأتي تحويلات رياضية متعلمة على هذه الأرقام.",
          en: "The image is a 224×224×3 number array. The network does not know what a cat is; it knows numbers, and everything ahead is learned math on them.",
        },
        examples: ["224×224×3", "0–255"],
        hue: 265,
      },
      {
        id: "edges",
        label: {
          ar: "حواف وملمس (Edges & Texture)",
          en: "Edges & Texture",
        },
        role: {
          ar: "طبقات أولى تلتقط أنماطًا محلية",
          en: "Early layers catch local patterns",
        },
        detail: {
          ar: "مرشحات صغيرة تنزلق على الصورة فتستجيب لحواف باتجاهات معينة وملمس كالفراء. هذه المرشحات معلمات متعلمة لا مصممة.",
          en: "Small filters slide over the image responding to oriented edges and textures like fur. These filters are learned parameters, not designed.",
        },
        examples: ["edge", "fur texture"],
        hue: 230,
      },
      {
        id: "parts",
        label: {
          ar: "أجزاء (Parts)",
          en: "Parts",
        },
        role: {
          ar: "تجميع الحواف في عين وأذن",
          en: "Edges combine into eye and ear",
        },
        detail: {
          ar: "طبقات أعمق تجمع استجابات الحواف في أجزاء ذات معنى: عين، أذن، شارب. ظهرت لأنها تساعد تقليل خسارة التصنيف.",
          en: "Deeper layers combine edge responses into meaningful parts: eye, ear, whisker. They emerged because they help reduce classification loss.",
        },
        examples: ["eye", "ear"],
        hue: 195,
      },
      {
        id: "concepts",
        label: {
          ar: "مفاهيم (Concepts)",
          en: "Concepts",
        },
        role: {
          ar: "وجه قطة مقابل وجه كلب",
          en: "Cat face vs dog face",
        },
        detail: {
          ar: "الطبقات الأخيرة تجمع الأجزاء في مفاهيم شبه كاملة، وتمثيلًا مضغوطًا يلخص الصورة بما يخدم القرار.",
          en: "Final layers combine parts into near-complete concepts and a compressed representation summarizing the image for the decision.",
        },
        examples: ["cat face", "embedding"],
        hue: 160,
      },
      {
        id: "decision",
        label: {
          ar: "قرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "احتمالات فئات",
          en: "Class probabilities",
        },
        detail: {
          ar: "طبقة أخيرة تنتج درجات لكل فئة تتحول بsoftmax إلى احتمالات: قطة 0.93، كلب 0.05، غير ذلك 0.02.",
          en: "A final layer produces class scores turned by softmax into probabilities: cat 0.93, dog 0.05, other 0.02.",
        },
        examples: ["cat 0.93", "dog 0.05"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دخول البكسلات",
          en: "1 · Pixels enter",
        },
        body: {
          ar: "150 ألف رقم خام يدخل الشبكة؛ لا معنى لأي رقم وحده.",
          en: "150 thousand raw numbers enter; no single number means anything.",
        },
        nodeIndex: 0,
        payload: "224×224×3",
      },
      {
        title: {
          ar: "2 · كشف الحواف",
          en: "2 · Edges detected",
        },
        body: {
          ar: "المرشحات الأولى تستجيب لحدود الأذن والفراء.",
          en: "First filters respond to ear boundaries and fur.",
        },
        nodeIndex: 1,
        payload: "edge maps",
      },
      {
        title: {
          ar: "3 · تجميع الأجزاء",
          en: "3 · Parts assembled",
        },
        body: {
          ar: "الحواف تتجمع في عين وأذن وشارب.",
          en: "Edges assemble into eye, ear, whisker.",
        },
        nodeIndex: 2,
        payload: "eye + ear",
      },
      {
        title: {
          ar: "4 · مفهوم الوجه",
          en: "4 · Face concept",
        },
        body: {
          ar: "الأجزاء تصنع تمثيل وجه قطة مميزًا عن الكلب.",
          en: "Parts form a cat-face representation distinct from dog.",
        },
        nodeIndex: 3,
        payload: "cat-face vector",
      },
      {
        title: {
          ar: "5 · القرار النهائي",
          en: "5 · Final decision",
        },
        body: {
          ar: "احتمالات: قطة 93%. القرار خرج من أرقام فقط.",
          en: "Probabilities: cat 93%. The decision came from numbers alone.",
        },
        nodeIndex: 4,
        payload: "cat 0.93 ✓",
      },
    ],
  },
  "deep-learning/tensors-pytorch-foundations": {
    title: {
      ar: "محاكاة: موتر يعبر طبقة خطية ويعود تدرجه (Tensor & Gradient Simulation)",
      en: "Simulation: a tensor crosses a linear layer and its gradient returns",
    },
    intro: {
      ar: "تتبع دفعة بيانات في التمرير الأمامي ثم التدرج في الخلفي، وانقر كل مرحلة.",
      en: "Follow a data batch forward, then the gradient backward, clicking each stage.",
    },
    layout: "flow",
    nodes: [
      {
        id: "batch",
        label: {
          ar: "دفعة مدخلات (Input Batch)",
          en: "Input Batch",
        },
        role: {
          ar: "(32, 128) ميزات",
          en: "(32, 128) features",
        },
        detail: {
          ar: "32 عينة لكل منها 128 ميزة. الشكل عقد: أي مرحلة تالية يجب أن تحترمه أو تغيّره بقصد.",
          en: "32 samples of 128 features each. Shape is a contract: later stages must respect it or change it deliberately.",
        },
        examples: ["(32,128)"],
        hue: 265,
      },
      {
        id: "matmul",
        label: {
          ar: "ضرب مصفوفات (Matmul)",
          en: "Matmul",
        },
        role: {
          ar: "@ أوزان (128,10)",
          en: "@ weights (128,10)",
        },
        detail: {
          ar: "كل عينة تُسقَط من 128 ميزة إلى 10 درجات فئات. البعد الداخلي 128 يجب أن يتطابق.",
          en: "Each sample projects from 128 features to 10 class scores. Inner dimension 128 must match.",
        },
        examples: ["(32,10)"],
        hue: 230,
      },
      {
        id: "bias",
        label: {
          ar: "انحياز مبثوث (Broadcast Bias)",
          en: "Broadcast Bias",
        },
        role: {
          ar: "+ (10,) لكل صف",
          en: "+ (10,) to every row",
        },
        detail: {
          ar: "متجه انحياز واحد يُبث على الصفوف الـ32 كلها دون نسخ فعلي في الذاكرة.",
          en: "One bias vector broadcasts over all 32 rows without physical copies in memory.",
        },
        examples: ["(10,)"],
        hue: 195,
      },
      {
        id: "loss",
        label: {
          ar: "خسارة عددية (Scalar Loss)",
          en: "Scalar Loss",
        },
        role: {
          ar: "رقم واحد للخطأ",
          en: "One number for error",
        },
        detail: {
          ar: "الدرجات تقارن بالفئات الحقيقية فتنهار إلى رقم خسارة واحد يوجه كل شيء.",
          en: "Scores compare against true classes and collapse into one loss number guiding everything.",
        },
        examples: ["loss=2.31"],
        hue: 160,
      },
      {
        id: "grad",
        label: {
          ar: "تدرجات (Gradients)",
          en: "Gradients",
        },
        role: {
          ar: "شكل التدرج = شكل المعلمة",
          en: "Grad shape = parameter shape",
        },
        detail: {
          ar: "backward يمشي عكسيًا في الرسم المسجل فينتج تدرجًا لكل وزن بنفس شكله تمامًا.",
          en: "backward walks the recorded graph in reverse, producing a gradient for every weight in exactly its shape.",
        },
        examples: ["w.grad (128,10)"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دخول الدفعة",
          en: "1 · Batch enters",
        },
        body: {
          ar: "32 عينة × 128 ميزة تصل الطبقة.",
          en: "32 samples × 128 features reach the layer.",
        },
        nodeIndex: 0,
        payload: "(32,128)",
      },
      {
        title: {
          ar: "2 · الإسقاط الخطي",
          en: "2 · Linear projection",
        },
        body: {
          ar: "ضرب المصفوفات يحوّل الميزات لدرجات فئات.",
          en: "Matmul turns features into class scores.",
        },
        nodeIndex: 1,
        payload: "(32,10)",
      },
      {
        title: {
          ar: "3 · إضافة الانحياز",
          en: "3 · Bias added",
        },
        body: {
          ar: "البث يضيف الانحياز نفسه لكل عينة.",
          en: "Broadcasting adds the same bias to every sample.",
        },
        nodeIndex: 2,
        payload: "+(10,)",
      },
      {
        title: {
          ar: "4 · حساب الخسارة",
          en: "4 · Loss computed",
        },
        body: {
          ar: "الخطأ كله ينهار في رقم واحد.",
          en: "All error collapses into one number.",
        },
        nodeIndex: 3,
        payload: "2.31",
      },
      {
        title: {
          ar: "5 · عودة التدرج",
          en: "5 · Gradient returns",
        },
        body: {
          ar: "التدرجات تصل الأوزان جاهزة للتحديث بعد zero_grad.",
          en: "Gradients reach the weights, ready to update after zero_grad.",
        },
        nodeIndex: 4,
        payload: "w.grad ✓",
      },
    ],
  },
  "deep-learning/perceptron-mlp-activations": {
    title: {
      ar: "محاكاة: حد قرار يتشكل طبقة بعد طبقة (Decision Boundary Simulation)",
      en: "Simulation: a decision boundary forming layer by layer",
    },
    intro: {
      ar: "تتبع عينة حلقة خارجية عبر MLP لترى كيف يبني حدًا مغلقًا مستحيلًا على خط مستقيم.",
      en: "Follow an outer-ring sample through an MLP building a closed boundary impossible for a straight line.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: {
          ar: "مدخل (Input)",
          en: "Input",
        },
        role: {
          ar: "إحداثيان x وy",
          en: "Coordinates x and y",
        },
        detail: {
          ar: "نقطة على الحلقة الخارجية (1.5, 0). خط مستقيم واحد لا يستطيع فصل الحلقة الداخلية عن الخارجية مهما مال.",
          en: "A point on the outer ring (1.5, 0). No single straight line can separate inner ring from outer, however tilted.",
        },
        examples: ["(1.5, 0)"],
        hue: 265,
      },
      {
        id: "hidden1",
        label: {
          ar: "خفية أولى (Hidden 1)",
          en: "Hidden 1",
        },
        role: {
          ar: "64 كاشف خط بعتبة",
          en: "64 thresholded line detectors",
        },
        detail: {
          ar: "كل عصبون يرسم خطًا ويشتعل في جهة منه. 64 خطًا باتجاهات مختلفة تحيط بالحلقة الداخلية كسور متعدد الأضلاع.",
          en: "Each neuron draws a line and fires on one side. 64 lines in different directions surround the inner ring like a polygonal fence.",
        },
        examples: ["64 lines"],
        hue: 230,
      },
      {
        id: "relu",
        label: {
          ar: "تنشيط ReLU (ReLU)",
          en: "ReLU",
        },
        role: {
          ar: "صمت أو اشتعال",
          en: "Silent or firing",
        },
        detail: {
          ar: "ReLU تسكت الكاشفات التي ترى النقطة في جهتها الخاطئة، فيبقى نمط اشتعال مميز لموضع النقطة.",
          en: "ReLU silences detectors seeing the point on their wrong side, leaving a firing pattern distinctive of the point's position.",
        },
        examples: ["pattern"],
        hue: 195,
      },
      {
        id: "hidden2",
        label: {
          ar: "خفية ثانية (Hidden 2)",
          en: "Hidden 2",
        },
        role: {
          ar: "تجميع الأنماط",
          en: "Combining patterns",
        },
        detail: {
          ar: "الطبقة الثانية تجمع أنماط الاشتعال في مفهوم «داخل السور» مقابل «خارجه» — حد مغلق فعليًا.",
          en: "The second layer combines firing patterns into 'inside the fence' versus 'outside'—effectively a closed boundary.",
        },
        examples: ["inside/outside"],
        hue: 160,
      },
      {
        id: "logits",
        label: {
          ar: "درجات فئات (Logits)",
          en: "Logits",
        },
        role: {
          ar: "قرار نهائي",
          en: "Final decision",
        },
        detail: {
          ar: "درجتان خام: خارجية أعلى بكثير، فتختار argmax الفئة الصحيحة بثقة.",
          en: "Two raw scores: outer much higher, so argmax picks the correct class confidently.",
        },
        examples: ["[-2.1, 3.4]"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نقطة خارجية",
          en: "1 · Outer point",
        },
        body: {
          ar: "النقطة (1.5,0) تدخل الشبكة.",
          en: "Point (1.5, 0) enters the network.",
        },
        nodeIndex: 0,
        payload: "(1.5,0)",
      },
      {
        title: {
          ar: "2 · كاشفات الخطوط",
          en: "2 · Line detectors",
        },
        body: {
          ar: "64 خطًا يختبر كل منها جهة النقطة.",
          en: "64 lines each test which side the point is on.",
        },
        nodeIndex: 1,
        payload: "64 tests",
      },
      {
        title: {
          ar: "3 · نمط الاشتعال",
          en: "3 · Firing pattern",
        },
        body: {
          ar: "ReLU تبقي الكاشفات الموافقة فقط.",
          en: "ReLU keeps only agreeing detectors.",
        },
        nodeIndex: 2,
        payload: "pattern ✓",
      },
      {
        title: {
          ar: "4 · مفهوم الخارج",
          en: "4 · Outside concept",
        },
        body: {
          ar: "النمط يُقرأ «خارج السور».",
          en: "The pattern reads as 'outside the fence'.",
        },
        nodeIndex: 3,
        payload: "outside",
      },
      {
        title: {
          ar: "5 · القرار",
          en: "5 · Decision",
        },
        body: {
          ar: "درجة الفئة الخارجية تفوز بوضوح.",
          en: "Outer class score wins clearly.",
        },
        nodeIndex: 4,
        payload: "class 1 ✓",
      },
    ],
  },
  "deep-learning/loss-functions-deep-learning": {
    title: {
      ar: "محاكاة: احتمال يتعلم التواضع (Cross-Entropy Simulation)",
      en: "Simulation: a probability learns humility",
    },
    intro: {
      ar: "تتبع عينة مريض عبر الخسارة والتدرج لترى كيف تعاقب الثقة الخاطئة وتدفع الاحتمال نحو الصواب.",
      en: "Follow a patient sample through loss and gradient to see confident error punished and probability pushed toward truth.",
    },
    layout: "flow",
    nodes: [
      {
        id: "logits",
        label: {
          ar: "درجات خام (Logits)",
          en: "Logits",
        },
        role: {
          ar: "مريض: سليم 2.0، مريض −1.0",
          en: "Healthy 2.0, sick −1.0",
        },
        detail: {
          ar: "النموذج واثق أن المريض سليم، لكن الحقيقة أنه مريض. الدرجات الخام قبل أي تحويل احتمالي.",
          en: "The model is confident the patient is healthy, but truth is sick. Raw scores before any probability transform.",
        },
        examples: ["[2.0, -1.0]"],
        hue: 265,
      },
      {
        id: "softmax",
        label: {
          ar: "احتمالات (Softmax)",
          en: "Softmax",
        },
        role: {
          ar: "سليم 0.95، مريض 0.05",
          en: "Healthy 0.95, sick 0.05",
        },
        detail: {
          ar: "softmax تحول الدرجات لاحتمالات مجموعها واحد. احتمال الصواب 0.05 فقط — ثقة خاطئة خطيرة.",
          en: "Softmax turns scores into probabilities summing to one. True-class probability is only 0.05—dangerous confident error.",
        },
        examples: ["p=0.05"],
        hue: 230,
      },
      {
        id: "loss",
        label: {
          ar: "خسارة (Loss)",
          en: "Loss",
        },
        role: {
          ar: "−ln(0.05) = 3.0",
          en: "−ln(0.05) = 3.0",
        },
        detail: {
          ar: "الخسارة عالية لأن اللوغاريتم يعاقب قرب احتمال الصواب من الصفر بقسوة متصاعدة.",
          en: "Loss is high because the logarithm punishes true-class probability near zero with escalating harshness.",
        },
        examples: ["3.0"],
        hue: 195,
      },
      {
        id: "grad",
        label: {
          ar: "تدرج (Gradient)",
          en: "Gradient",
        },
        role: {
          ar: "احتمال ناقص هدف",
          en: "Probability minus target",
        },
        detail: {
          ar: "تدرج كل درجة = احتمالها ناقص هدفها: درجة «مريض» تدرجها 0.05−1 = −0.95 فتُرفع بقوة، و«سليم» تُخفض.",
          en: "Each score's gradient = probability minus target: 'sick' gradient 0.05−1 = −0.95 so it rises strongly; 'healthy' falls.",
        },
        examples: ["-0.95"],
        hue: 160,
      },
      {
        id: "update",
        label: {
          ar: "تحديث (Update)",
          en: "Update",
        },
        role: {
          ar: "احتمال الصواب يرتفع",
          en: "True probability rises",
        },
        detail: {
          ar: "بعد تحديثات متكررة على عينات مشابهة يتعلم النموذج أنماط المرض ويرتفع احتمال الصواب وتنخفض الخسارة.",
          en: "After repeated updates on similar samples the model learns disease patterns; true probability rises and loss falls.",
        },
        examples: ["p→0.8"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ثقة خاطئة",
          en: "1 · Confident error",
        },
        body: {
          ar: "النموذج يقول سليم بثقة والحقيقة مريض.",
          en: "Model says healthy confidently; truth is sick.",
        },
        nodeIndex: 0,
        payload: "[2.0,-1.0]",
      },
      {
        title: {
          ar: "2 · احتمال الصواب ضئيل",
          en: "2 · True probability tiny",
        },
        body: {
          ar: "softmax تكشف احتمال صواب 5% فقط.",
          en: "Softmax reveals only 5% true-class probability.",
        },
        nodeIndex: 1,
        payload: "0.05",
      },
      {
        title: {
          ar: "3 · عقوبة لوغاريتمية",
          en: "3 · Logarithmic punishment",
        },
        body: {
          ar: "الخسارة 3.0 — أعلى بكثير من خطأ متردد.",
          en: "Loss 3.0—far above a hesitant error.",
        },
        nodeIndex: 2,
        payload: "3.0",
      },
      {
        title: {
          ar: "4 · إشارة تدرج نظيفة",
          en: "4 · Clean gradient signal",
        },
        body: {
          ar: "ارفع درجة مريض واخفض سليم بمقدار الخطأ.",
          en: "Raise sick score, lower healthy, by the error amount.",
        },
        nodeIndex: 3,
        payload: "-0.95",
      },
      {
        title: {
          ar: "5 · تعلم تدريجي",
          en: "5 · Gradual learning",
        },
        body: {
          ar: "تكرار العينات يبني كاشفات مرض حقيقية.",
          en: "Repeated samples build real disease detectors.",
        },
        nodeIndex: 4,
        payload: "p→0.8 ✓",
      },
    ],
  },
  "deep-learning/gradient-descent-backpropagation": {
    title: {
      ar: "محاكاة: لوم الخسارة يعود طبقة طبقة (Backpropagation Simulation)",
      en: "Simulation: loss blame returns layer by layer",
    },
    intro: {
      ar: "تتبع تمريرًا أماميًا ثم خلفيًا في شبكة صغيرة لترى قاعدة السلسلة توزع اللوم.",
      en: "Follow a forward then backward pass in a small network as the chain rule assigns blame.",
    },
    layout: "flow",
    nodes: [
      {
        id: "forward",
        label: {
          ar: "تمرير أمامي (Forward)",
          en: "Forward Pass",
        },
        role: {
          ar: "تنشيطات تُحسب وتُخزن",
          en: "Activations computed and stored",
        },
        detail: {
          ar: "البيانات تعبر الطبقات وتُخزن التنشيطات الوسيطة لأن التمرير الخلفي سيحتاجها لحساب كل تدرج وزن.",
          en: "Data crosses layers and intermediate activations are stored because the backward pass needs them for every weight gradient.",
        },
        examples: ["h1, h2 stored"],
        hue: 265,
      },
      {
        id: "loss",
        label: {
          ar: "خسارة (Loss)",
          en: "Loss",
        },
        role: {
          ar: "رقم خطأ واحد",
          en: "One error number",
        },
        detail: {
          ar: "المقارنة بالهدف تنتج خسارة عددية؛ منها يبدأ اللوم رحلته العكسية.",
          en: "Comparison with the target produces a scalar loss; from it blame begins its reverse journey.",
        },
        examples: ["loss=1.84"],
        hue: 230,
      },
      {
        id: "chain",
        label: {
          ar: "قاعدة سلسلة (Chain Rule)",
          en: "Chain Rule",
        },
        role: {
          ar: "ضرب تدرجات محلية",
          en: "Multiplying local gradients",
        },
        detail: {
          ar: "كل طبقة تضرب اللوم القادم في تدرجها المحلي: ReLU تمرر أو تسكت، والخطية توزع على مداخلها.",
          en: "Each layer multiplies incoming blame by its local gradient: ReLU passes or silences, linear distributes to its inputs.",
        },
        examples: ["× local grad"],
        hue: 195,
      },
      {
        id: "grads",
        label: {
          ar: "تدرجات أوزان (Weight Gradients)",
          en: "Weight Gradients",
        },
        role: {
          ar: "لكل وزن نصيبه من اللوم",
          en: "Every weight gets its blame share",
        },
        detail: {
          ar: "تدرج كل وزن = لوم مخرجه × تنشيط مدخله المخزن. ملايين التدرجات بكلفة تمرير واحد عكسي.",
          en: "Each weight's gradient = output blame × stored input activation. Millions of gradients for one reverse pass.",
        },
        examples: ["dW shapes"],
        hue: 160,
      },
      {
        id: "step",
        label: {
          ar: "خطوة تحديث (Update Step)",
          en: "Update Step",
        },
        role: {
          ar: "عكس التدرج بمعدل التعلم",
          en: "Against gradient by learning rate",
        },
        detail: {
          ar: "كل معلمة تتحرك خطوة صغيرة عكس تدرجها؛ تكرار ذلك على دفعات كثيرة هو التعلم كله.",
          en: "Every parameter moves a small step against its gradient; repeating over many batches is all of learning.",
        },
        examples: ["w -= lr·grad"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أمامي وتخزين",
          en: "1 · Forward and store",
        },
        body: {
          ar: "التنشيطات تُحسب وتُحفظ للعودة.",
          en: "Activations computed and saved for the return.",
        },
        nodeIndex: 0,
        payload: "h stored",
      },
      {
        title: {
          ar: "2 · خسارة واحدة",
          en: "2 · One loss",
        },
        body: {
          ar: "الخطأ كله رقم واحد يبدأ منه اللوم.",
          en: "All error is one number blame starts from.",
        },
        nodeIndex: 1,
        payload: "1.84",
      },
      {
        title: {
          ar: "3 · ضرب محلي عكسي",
          en: "3 · Reverse local multiply",
        },
        body: {
          ar: "قاعدة السلسلة توزع اللوم طبقة طبقة.",
          en: "Chain rule distributes blame layer by layer.",
        },
        nodeIndex: 2,
        payload: "chain",
      },
      {
        title: {
          ar: "4 · تدرج لكل وزن",
          en: "4 · Gradient per weight",
        },
        body: {
          ar: "كل وزن يعرف اتجاه تحسينه وحجمه.",
          en: "Every weight knows its improvement direction and size.",
        },
        nodeIndex: 3,
        payload: "dW ✓",
      },
      {
        title: {
          ar: "5 · خطوة نزول",
          en: "5 · Descent step",
        },
        body: {
          ar: "المعلمات تنزل سطح الخسارة قليلًا.",
          en: "Parameters descend the loss surface a little.",
        },
        nodeIndex: 4,
        payload: "loss ↓",
      },
    ],
  },
  "deep-learning/optimizers-learning-rate-schedules": {
    title: {
      ar: "محاكاة: كرة في وادٍ ضيق (Optimizer Valley Simulation)",
      en: "Simulation: a ball in a narrow valley",
    },
    intro: {
      ar: "قارن SGD والزخم وAdam وهي تنزل واديًا ممدودًا، وانقر كل مرحلة.",
      en: "Compare SGD, momentum, and Adam descending an elongated valley, clicking each stage.",
    },
    layout: "flow",
    nodes: [
      {
        id: "valley",
        label: {
          ar: "وادٍ ضيق (Narrow Valley)",
          en: "Narrow Valley",
        },
        role: {
          ar: "انحناء حاد عبرًا ولطيف طولًا",
          en: "Steep across, gentle along",
        },
        detail: {
          ar: "سطح الخسارة النموذجي: اتجاهات حادة الانحناء وأخرى مسطحة، ومعدل واحد لا يناسب الاثنين معًا.",
          en: "Typical loss surface: sharply curved directions and flat ones; one rate fits neither together.",
        },
        examples: ["steep/flat"],
        hue: 265,
      },
      {
        id: "sgd",
        label: {
          ar: "SGD متعرج (Zigzag SGD)",
          en: "Zigzag SGD",
        },
        role: {
          ar: "اهتزاز عبر الوادي",
          en: "Oscillating across valley",
        },
        detail: {
          ar: "التدرج الكبير عبر الوادي يرمي الخطوة من جدار لآخر بينما التقدم على طوله بطيء.",
          en: "Large cross-valley gradient throws steps wall to wall while progress along it is slow.",
        },
        examples: ["zigzag"],
        hue: 230,
      },
      {
        id: "momentum",
        label: {
          ar: "زخم (Momentum)",
          en: "Momentum",
        },
        role: {
          ar: "سرعة متراكمة تلغي الاهتزاز",
          en: "Accumulated velocity cancels oscillation",
        },
        detail: {
          ar: "الاهتزازات المتعاكسة تلغي بعضها في ذاكرة السرعة، والاتجاه الثابت على طول الوادي يتضخم.",
          en: "Opposing oscillations cancel in velocity memory; consistent along-valley direction amplifies.",
        },
        examples: ["velocity"],
        hue: 195,
      },
      {
        id: "adam",
        label: {
          ar: "Adam مكيف (Adaptive Adam)",
          en: "Adaptive Adam",
        },
        role: {
          ar: "خطوة لكل محور بمقياسه",
          en: "Per-axis step at its own scale",
        },
        detail: {
          ar: "Adam يقسم كل محور على حجم تدرجه النمطي: الحاد يخطو صغيرًا والمسطح يخطو كبيرًا، فينزل بثبات.",
          en: "Adam divides each axis by its typical gradient size: steep steps small, flat steps large, descending steadily.",
        },
        examples: ["per-param"],
        hue: 160,
      },
      {
        id: "settle",
        label: {
          ar: "استقرار مجدول (Scheduled Settle)",
          en: "Scheduled Settle",
        },
        role: {
          ar: "اضمحلال المعدل نحو القاع",
          en: "Rate decay toward bottom",
        },
        detail: {
          ar: "الجدولة تصغّر الخطوات أخيرًا فيستقر النموذج في قاع مسطح واسع يعمم جيدًا.",
          en: "Scheduling shrinks steps at the end, settling the model in a wide flat bottom that generalizes well.",
        },
        examples: ["cosine→0"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شكل الوادي",
          en: "1 · Valley shape",
        },
        body: {
          ar: "انحناءات متفاوتة بمراتب في اتجاهات مختلفة.",
          en: "Curvatures varying by orders across directions.",
        },
        nodeIndex: 0,
        payload: "valley",
      },
      {
        title: {
          ar: "2 · تعرج SGD",
          en: "2 · SGD zigzag",
        },
        body: {
          ar: "اهتزاز عبرًا وبطء طولًا.",
          en: "Oscillation across, slowness along.",
        },
        nodeIndex: 1,
        payload: "zigzag",
      },
      {
        title: {
          ar: "3 · انزلاق الزخم",
          en: "3 · Momentum glide",
        },
        body: {
          ar: "الذاكرة تلغي الاهتزاز وتسرّع الطول.",
          en: "Memory cancels oscillation, speeds the length.",
        },
        nodeIndex: 2,
        payload: "glide",
      },
      {
        title: {
          ar: "4 · تكييف Adam",
          en: "4 · Adam adaptation",
        },
        body: {
          ar: "كل محور يخطو بمقياس انحنائه.",
          en: "Each axis steps at its curvature's scale.",
        },
        nodeIndex: 3,
        payload: "adaptive",
      },
      {
        title: {
          ar: "5 · استقرار أخير",
          en: "5 · Final settle",
        },
        body: {
          ar: "اضمحلال المعدل يثبّت القاع الجيد.",
          en: "Rate decay fixes the good bottom.",
        },
        nodeIndex: 4,
        payload: "settled ✓",
      },
    ],
  },
  "deep-learning/regularization-overfitting-generalization": {
    title: {
      ar: "محاكاة: منحنيان يفترقان (Learning Curves Simulation)",
      en: "Simulation: two curves diverging",
    },
    intro: {
      ar: "تتبع خسارتي التدريب والتحقق عبر الحقب لترى لحظة بدء الحفظ وعلاجها.",
      en: "Follow training and validation losses across epochs to see memorization begin and its remedy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "بداية (Start)",
          en: "Start",
        },
        role: {
          ar: "خسارتان متقاربتان عاليتان",
          en: "Both losses high and close",
        },
        detail: {
          ar: "أوزان عشوائية: النموذج لا يعرف شيئًا، وخسارة التدريب والتحقق قرب ln(الفئات).",
          en: "Random weights: model knows nothing; train and validation losses near ln(classes).",
        },
        examples: ["2.30"],
        hue: 265,
      },
      {
        id: "learn",
        label: {
          ar: "تعلم نمط (Pattern Learning)",
          en: "Pattern Learning",
        },
        role: {
          ar: "الاثنتان تنخفضان معًا",
          en: "Both falling together",
        },
        detail: {
          ar: "النموذج يتعلم النمط العام الحقيقي؛ كل تحسن تدريب ينعكس تحسن تحقق. هذه المنطقة الذهبية.",
          en: "Model learns the true general pattern; every training gain reflects in validation. The golden region.",
        },
        examples: ["both ↓"],
        hue: 230,
      },
      {
        id: "best",
        label: {
          ar: "أفضل نقطة (Best Point)",
          en: "Best Point",
        },
        role: {
          ar: "تحقق في أدنى مستوى",
          en: "Validation at minimum",
        },
        detail: {
          ar: "خسارة التحقق تبلغ أدناها؛ هنا يُحفظ أفضل نموذج. بعدها يبدأ حفظ الضجيج.",
          en: "Validation loss bottoms out; here the best model is saved. Beyond it, noise memorization begins.",
        },
        examples: ["checkpoint ✓"],
        hue: 195,
      },
      {
        id: "memorize",
        label: {
          ar: "حفظ ضجيج (Memorization)",
          en: "Memorization",
        },
        role: {
          ar: "تدريب ينخفض وتحقق يرتفع",
          en: "Train falls, validation rises",
        },
        detail: {
          ar: "النموذج يحفظ خصوصيات عينات التدريب وأخطاء وسومها؛ الفجوة تتسع كل حقبة.",
          en: "Model memorizes training samples' idiosyncrasies and label errors; gap widens each epoch.",
        },
        examples: ["gap ↑"],
        hue: 160,
      },
      {
        id: "remedy",
        label: {
          ar: "علاج (Remedy)",
          en: "Remedy",
        },
        role: {
          ar: "إيقاف وتنظيم وبيانات",
          en: "Stop, regularize, more data",
        },
        detail: {
          ar: "إيقاف مبكر يستعيد أفضل نقطة، وتنظيم وزيادة بيانات يدفعان نقطة الانعكاس أبعد ويخفضان قاع التحقق.",
          en: "Early stopping restores the best point; regularization and augmentation push the turning point later and lower the validation bottom.",
        },
        examples: ["generalize ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية عشوائية",
          en: "1 · Random start",
        },
        body: {
          ar: "لا معرفة بعد؛ خسارتان عاليتان متقاربتان.",
          en: "No knowledge yet; both losses high and close.",
        },
        nodeIndex: 0,
        payload: "2.30",
      },
      {
        title: {
          ar: "2 · تعلم حقيقي",
          en: "2 · Real learning",
        },
        body: {
          ar: "المنحنيان ينخفضان معًا: نمط عام يُتعلم.",
          en: "Curves fall together: general pattern being learned.",
        },
        nodeIndex: 1,
        payload: "both ↓",
      },
      {
        title: {
          ar: "3 · نقطة الحفظ",
          en: "3 · Checkpoint point",
        },
        body: {
          ar: "التحقق في أدناه؛ احفظ هذا النموذج.",
          en: "Validation at its lowest; save this model.",
        },
        nodeIndex: 2,
        payload: "best ✓",
      },
      {
        title: {
          ar: "4 · افتراق المنحنيين",
          en: "4 · Curves diverge",
        },
        body: {
          ar: "حفظ الضجيج يرفع التحقق رغم انخفاض التدريب.",
          en: "Noise memorization raises validation despite falling training.",
        },
        nodeIndex: 3,
        payload: "gap ↑",
      },
      {
        title: {
          ar: "5 · استعادة وتنظيم",
          en: "5 · Restore and regularize",
        },
        body: {
          ar: "أفضل نقطة تعود، والتنظيم يحسّن القاع التالي.",
          en: "Best point restored; regularization improves the next bottom.",
        },
        nodeIndex: 4,
        payload: "generalize ✓",
      },
    ],
  },
  "deep-learning/training-loop-datasets-evaluation": {
    title: {
      ar: "محاكاة: دفعة تعبر خط التدريب (Training Pipeline Simulation)",
      en: "Simulation: a batch crosses the training pipeline",
    },
    intro: {
      ar: "تتبع دفعة من القرص إلى نقطة الحفظ عبر التحميل والتدريب والتحقق.",
      en: "Follow a batch from disk to checkpoint through loading, training, and validation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "dataset",
        label: {
          ar: "مجموعة بيانات (Dataset)",
          en: "Dataset",
        },
        role: {
          ar: "عينات مفهرسة وتحويلات",
          en: "Indexed samples and transforms",
        },
        detail: {
          ar: "كل عينة تُجلب وتُحوّل: تطبيع وزيادة بيانات للتدريب فقط. الواجهة تخفي مصدر البيانات عن الحلقة.",
          en: "Each sample is fetched and transformed: normalization and augmentation for training only. The interface hides the data source from the loop.",
        },
        examples: ["__getitem__"],
        hue: 265,
      },
      {
        id: "loader",
        label: {
          ar: "محمّل دفعات (DataLoader)",
          en: "DataLoader",
        },
        role: {
          ar: "خلط وتجميع وتوازٍ",
          en: "Shuffle, batch, parallelize",
        },
        detail: {
          ar: "العمال يحملون الدفعة التالية بينما الحالية تُحسب، فلا تنتظر GPU القرص أبدًا.",
          en: "Workers load the next batch while the current computes, so the GPU never waits on disk.",
        },
        examples: ["batch 64"],
        hue: 230,
      },
      {
        id: "trainstep",
        label: {
          ar: "خطوة تدريب (Train Step)",
          en: "Train Step",
        },
        role: {
          ar: "خمس خطوات ثابتة",
          en: "Five fixed steps",
        },
        detail: {
          ar: "zero_grad ثم أمامي وخسارة وخلفي وتحديث. قلب التعلم الذي لا يتغير بتغير المعمارية.",
          en: "zero_grad, forward, loss, backward, update. The learning core unchanged across architectures.",
        },
        examples: ["loss ↓"],
        hue: 195,
      },
      {
        id: "validate",
        label: {
          ar: "تحقق (Validation)",
          en: "Validation",
        },
        role: {
          ar: "eval وno_grad ومقاييس موزونة",
          en: "eval, no_grad, weighted metrics",
        },
        detail: {
          ar: "قياس حتمي بلا Dropout ولا تدرجات، يقرر هل هذه أفضل نسخة حتى الآن.",
          en: "Deterministic measurement without dropout or gradients, deciding if this is the best version yet.",
        },
        examples: ["val acc"],
        hue: 160,
      },
      {
        id: "checkpoint",
        label: {
          ar: "نقطة حفظ (Checkpoint)",
          en: "Checkpoint",
        },
        role: {
          ar: "أفضل نسخة محفوظة كاملة",
          en: "Best version saved completely",
        },
        detail: {
          ar: "عند تحسن التحقق تُحفظ الحالة كاملة للاستئناف والنشر، مع إعدادات التجربة وبذورها.",
          en: "On validation improvement, full state is saved for resume and deployment, with experiment config and seeds.",
        },
        examples: ["best.pt ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جلب عينات",
          en: "1 · Fetch samples",
        },
        body: {
          ar: "عينات مفهرسة تتحول وتُطبّع.",
          en: "Indexed samples transformed and normalized.",
        },
        nodeIndex: 0,
        payload: "samples",
      },
      {
        title: {
          ar: "2 · تجميع دفعة",
          en: "2 · Batch assembled",
        },
        body: {
          ar: "64 عينة مخلوطة تصل جاهزة دون انتظار.",
          en: "64 shuffled samples arrive ready without waiting.",
        },
        nodeIndex: 1,
        payload: "(64,…)",
      },
      {
        title: {
          ar: "3 · خطوة تعلم",
          en: "3 · Learning step",
        },
        body: {
          ar: "خسارة وتدرج وتحديث في خمس خطوات.",
          en: "Loss, gradient, and update in five steps.",
        },
        nodeIndex: 2,
        payload: "loss ↓",
      },
      {
        title: {
          ar: "4 · قياس صادق",
          en: "4 · Honest measurement",
        },
        body: {
          ar: "تحقق حتمي يقرر الأفضلية.",
          en: "Deterministic validation decides best-so-far.",
        },
        nodeIndex: 3,
        payload: "val acc",
      },
      {
        title: {
          ar: "5 · حفظ الأفضل",
          en: "5 · Save the best",
        },
        body: {
          ar: "الحالة الكاملة تُحفظ عند التحسن فقط.",
          en: "Full state saved only on improvement.",
        },
        nodeIndex: 4,
        payload: "best.pt ✓",
      },
    ],
  },
  "deep-learning/cnn-convolution-pooling": {
    title: {
      ar: "محاكاة: مرشح ينزلق على صورة (Convolution Simulation)",
      en: "Simulation: a filter sliding over an image",
    },
    intro: {
      ar: "تتبع مرشح حافة عمودية وهو ينزلق كاشفًا حدود أذن قطة أينما ظهرت.",
      en: "Follow a vertical-edge filter sliding, detecting a cat ear boundary wherever it appears.",
    },
    layout: "flow",
    nodes: [
      {
        id: "image",
        label: {
          ar: "صورة (Image)",
          en: "Image",
        },
        role: {
          ar: "بكسلات 224×224×3",
          en: "Pixels 224×224×3",
        },
        detail: {
          ar: "صورة قطة بموضع غير متوقع. النموذج يجب أن يجد الأذن أينما كانت لا حيث اعتاد رؤيتها.",
          en: "A cat image at an unexpected position. The model must find the ear wherever it is, not where it usually was.",
        },
        examples: ["224×224"],
        hue: 265,
      },
      {
        id: "filter",
        label: {
          ar: "مرشح 3×3 (3×3 Filter)",
          en: "3×3 Filter",
        },
        role: {
          ar: "أوزان كاشف حافة عمودية",
          en: "Vertical-edge detector weights",
        },
        detail: {
          ar: "تسعة أوزان متعلمة تستجيب بقوة حين يسار الرقعة داكن ويمينها فاتح — حد عمودي.",
          en: "Nine learned weights responding strongly when a patch's left is dark and right is light—a vertical boundary.",
        },
        examples: ["[-1,0,1]"],
        hue: 230,
      },
      {
        id: "slide",
        label: {
          ar: "انزلاق مشترك (Shared Sliding)",
          en: "Shared Sliding",
        },
        role: {
          ar: "نفس الأوزان كل موضع",
          en: "Same weights every position",
        },
        detail: {
          ar: "المرشح نفسه يزور كل رقعة؛ حافة الأذن تُكشف بذات الكاشف سواء كانت يسار الصورة أو يمينها.",
          en: "The same filter visits every patch; the ear edge is detected by the same detector left or right of the image.",
        },
        examples: ["weight sharing"],
        hue: 195,
      },
      {
        id: "map",
        label: {
          ar: "خريطة ميزات (Feature Map)",
          en: "Feature Map",
        },
        role: {
          ar: "إضاءة عند الحواف فقط",
          en: "Lighting only at edges",
        },
        detail: {
          ar: "الخريطة تضيء عند حدود الأذن والوجه وتظلم في المناطق المسطحة؛ 64 مرشحًا يعطون 64 خريطة أنماط مختلفة.",
          en: "The map lights at ear and face boundaries, dark in flat regions; 64 filters give 64 different pattern maps.",
        },
        examples: ["64 maps"],
        hue: 160,
      },
      {
        id: "pool",
        label: {
          ar: "تجميع وتصغير (Pooling)",
          en: "Pooling",
        },
        role: {
          ar: "نصف الأبعاد وثبات إزاحة",
          en: "Half dimensions, shift stability",
        },
        detail: {
          ar: "تجميع أقصى يحتفظ بأقوى استجابة في كل رقعة فيصغر الخريطة ويتحمل إزاحات صغيرة دون تغيير القرار.",
          en: "Max pooling keeps the strongest response per patch, shrinking the map and tolerating small shifts without changing the decision.",
        },
        examples: ["112×112"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صورة بموضع جديد",
          en: "1 · Image, new position",
        },
        body: {
          ar: "القطة مزاحة عن مواضع التدريب المعتادة.",
          en: "The cat is shifted from usual training positions.",
        },
        nodeIndex: 0,
        payload: "image",
      },
      {
        title: {
          ar: "2 · مرشح حافة",
          en: "2 · Edge filter",
        },
        body: {
          ar: "كاشف حد عمودي بتسعة أوزان متعلمة.",
          en: "Vertical boundary detector with nine learned weights.",
        },
        nodeIndex: 1,
        payload: "3×3",
      },
      {
        title: {
          ar: "3 · انزلاق بلا تمييز موضع",
          en: "3 · Position-blind sliding",
        },
        body: {
          ar: "نفس الكاشف يفحص كل رقعة بالتساوي.",
          en: "The same detector scans every patch equally.",
        },
        nodeIndex: 2,
        payload: "shared",
      },
      {
        title: {
          ar: "4 · خريطة تضيء",
          en: "4 · Map lights up",
        },
        body: {
          ar: "الاستجابة القوية عند حدود الأذن فقط.",
          en: "Strong response only at ear boundaries.",
        },
        nodeIndex: 3,
        payload: "edge map",
      },
      {
        title: {
          ar: "5 · تصغير ثابت",
          en: "5 · Stable shrink",
        },
        body: {
          ar: "التجميع يلخص ويتحمل إزاحة صغيرة.",
          en: "Pooling summarizes and tolerates small shift.",
        },
        nodeIndex: 4,
        payload: "112×112 ✓",
      },
    ],
  },
  "deep-learning/cnn-architectures-transfer-learning-vision": {
    title: {
      ar: "محاكاة: وصلة تتجاوز الطبقات (Residual Connection Simulation)",
      en: "Simulation: a connection skipping layers",
    },
    intro: {
      ar: "تتبع إشارة وتدرجًا عبر كتلة متبقية لترى لماذا لا يتدهور العمق.",
      en: "Follow signal and gradient through a residual block to see why depth does not degrade.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: {
          ar: "مدخل x (Input x)",
          en: "Input x",
        },
        role: {
          ar: "تمثيل قادم من طبقات سابقة",
          en: "Representation from earlier layers",
        },
        detail: {
          ar: "تمثيل جيد أصلًا من طبقات سابقة؛ الكتلة التالية يجب ألا تدمره إن لم تضف قيمة.",
          en: "An already-good representation from earlier layers; the next block must not destroy it if it adds no value.",
        },
        examples: ["x"],
        hue: 265,
      },
      {
        id: "body",
        label: {
          ar: "جسم الكتلة F(x) (Block Body)",
          en: "Block Body F(x)",
        },
        role: {
          ar: "التفافان وتطبيع وتنشيط",
          en: "Two convs, norm, activation",
        },
        detail: {
          ar: "الجسم يقترح تصحيحًا على التمثيل لا بديلًا كاملًا عنه؛ تصحيح صفري خيار سهل التعلم.",
          en: "The body proposes a correction to the representation, not a full replacement; zero correction is easy to learn.",
        },
        examples: ["F(x)"],
        hue: 230,
      },
      {
        id: "add",
        label: {
          ar: "جمع هوية (Identity Add)",
          en: "Identity Add",
        },
        role: {
          ar: "y = F(x) + x",
          en: "y = F(x) + x",
        },
        detail: {
          ar: "المدخل يضاف كما هو؛ المعلومة الأصلية محفوظة والتصحيح يعدّلها فقط حيث يفيد.",
          en: "Input added as-is; original information preserved, correction modifies only where useful.",
        },
        examples: ["y"],
        hue: 195,
      },
      {
        id: "grad",
        label: {
          ar: "طريق تدرج مباشر (Direct Gradient Path)",
          en: "Direct Gradient Path",
        },
        role: {
          ar: "التدرج يعود بلا خنق",
          en: "Gradient returns unchoked",
        },
        detail: {
          ar: "في الانتشار العكسي يتدفق التدرج عبر الجمع مباشرة للطبقات الأولى، فلا يتلاشى عبر مئات الطبقات.",
          en: "In backprop, gradient flows through the addition directly to early layers, not vanishing across hundreds of layers.",
        },
        examples: ["grad →"],
        hue: 160,
      },
      {
        id: "deep",
        label: {
          ar: "عمق آمن (Safe Depth)",
          en: "Safe Depth",
        },
        role: {
          ar: "مئات طبقات تتحسن",
          en: "Hundreds of layers improving",
        },
        detail: {
          ar: "كل كتلة إضافية تستطيع أن تكون هوية إن لم تفد، فالعمق لا يتدهور والتمثيل يتجرد تدريجيًا.",
          en: "Each extra block can be identity if useless, so depth does not degrade and representation abstracts gradually.",
        },
        examples: ["152 layers"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تمثيل جيد يدخل",
          en: "1 · Good representation enters",
        },
        body: {
          ar: "x يحمل معرفة طبقات سابقة يجب حمايتها.",
          en: "x carries earlier layers' knowledge to protect.",
        },
        nodeIndex: 0,
        payload: "x",
      },
      {
        title: {
          ar: "2 · تصحيح مقترح",
          en: "2 · Correction proposed",
        },
        body: {
          ar: "الجسم يحسب تعديلًا لا بديلًا كاملًا.",
          en: "Body computes an adjustment, not a full replacement.",
        },
        nodeIndex: 1,
        payload: "F(x)",
      },
      {
        title: {
          ar: "3 · جمع يحفظ الأصل",
          en: "3 · Addition preserves origin",
        },
        body: {
          ar: "y يجمع الأصل والتصحيح معًا.",
          en: "y combines origin and correction.",
        },
        nodeIndex: 2,
        payload: "y=F(x)+x",
      },
      {
        title: {
          ar: "4 · تدرج يعود مباشرة",
          en: "4 · Gradient returns directly",
        },
        body: {
          ar: "طريق الهوية يمنع تلاشي التدرج.",
          en: "Identity path prevents gradient vanishing.",
        },
        nodeIndex: 3,
        payload: "grad",
      },
      {
        title: {
          ar: "5 · عمق بلا تدهور",
          en: "5 · Depth without degradation",
        },
        body: {
          ar: "مئات الكتل تتراكم تحسينًا لا ضررًا.",
          en: "Hundreds of blocks accumulate improvement, not harm.",
        },
        nodeIndex: 4,
        payload: "deep ✓",
      },
    ],
  },
  "deep-learning/embeddings-sequence-representation": {
    title: {
      ar: "محاكاة: كلمة تصبح متجهًا (Embedding Simulation)",
      en: "Simulation: a word becomes a vector",
    },
    intro: {
      ar: "تتبع جملة عربية من نص خام إلى متجهات دلالية جاهزة لنموذج تسلسلي.",
      en: "Follow an Arabic sentence from raw text to semantic vectors ready for a sequence model.",
    },
    layout: "flow",
    nodes: [
      {
        id: "text",
        label: {
          ar: "نص خام (Raw Text)",
          en: "Raw Text",
        },
        role: {
          ar: "«القطة تجلس على الحصيرة»",
          en: "'The cat sits on the mat'",
        },
        detail: {
          ar: "نص بشري بتشكيل وهمزات وصرف غني؛ الشبكة لا تقرأ حروفًا بل أرقامًا.",
          en: "Human text with diacritics, hamzas, rich morphology; the network reads numbers, not letters.",
        },
        examples: ["Arabic text"],
        hue: 265,
      },
      {
        id: "tokenize",
        label: {
          ar: "ترميز فرعي (Subword Tokenize)",
          en: "Subword Tokenize",
        },
        role: {
          ar: "تقطيع وحدات معروفة",
          en: "Splitting into known units",
        },
        detail: {
          ar: "المرمز يقطع الجملة رموزًا من مفرداته؛ النادر يتفكك أجزاء معروفة بدل مجهول كامل.",
          en: "Tokenizer splits the sentence into vocabulary tokens; rare items break into known pieces instead of full unknown.",
        },
        examples: ["tokens"],
        hue: 230,
      },
      {
        id: "ids",
        label: {
          ar: "معرفات (Token IDs)",
          en: "Token IDs",
        },
        role: {
          ar: "أعداد صحيحة في مفردات",
          en: "Integers in vocabulary",
        },
        detail: {
          ar: "كل رمز معرف صحيح؛ الأرقام نفسها بلا معنى ترتيبي — معرف 500 ليس أكبر معنى من 5.",
          en: "Each token an integer id; numbers themselves carry no ordinal meaning—id 500 is not 'more' than 5.",
        },
        examples: ["[2,3,4,5]"],
        hue: 195,
      },
      {
        id: "lookup",
        label: {
          ar: "بحث تضمين (Embedding Lookup)",
          en: "Embedding Lookup",
        },
        role: {
          ar: "صف متجه لكل رمز",
          en: "A vector row per token",
        },
        detail: {
          ar: "جدول التضمين يختار متجهًا كثيفًا متعلمًا لكل معرف؛ «قطة» قرب «كلب» وبعيدة عن «سيارة».",
          en: "Embedding table selects a learned dense vector per id; 'cat' near 'dog', far from 'car'.",
        },
        examples: ["128-d"],
        hue: 160,
      },
      {
        id: "sequence",
        label: {
          ar: "تسلسل متجهات (Vector Sequence)",
          en: "Vector Sequence",
        },
        role: {
          ar: "جاهز لـRNN أو محول",
          en: "Ready for RNN or transformer",
        },
        detail: {
          ar: "تسلسل متجهات مقنّع الحشو يدخل نموذجًا تسلسليًا يقرأ ترتيبًا وسياقًا ويقرر.",
          en: "Masked vector sequence enters a sequence model reading order and context to decide.",
        },
        examples: ["(len,128)"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نص بشري",
          en: "1 · Human text",
        },
        body: {
          ar: "جملة عربية بصرفها وتشكيلها الطبيعي.",
          en: "An Arabic sentence with natural morphology and diacritics.",
        },
        nodeIndex: 0,
        payload: "text",
      },
      {
        title: {
          ar: "2 · تقطيع رموز",
          en: "2 · Token split",
        },
        body: {
          ar: "وحدات معروفة من مفردات مدربة على عربية.",
          en: "Known units from an Arabic-trained vocabulary.",
        },
        nodeIndex: 1,
        payload: "tokens",
      },
      {
        title: {
          ar: "3 · معرفات صحيحة",
          en: "3 · Integer ids",
        },
        body: {
          ar: "كل رمز رقم بلا معنى ترتيبي.",
          en: "Each token a number with no ordinal meaning.",
        },
        nodeIndex: 2,
        payload: "[2,3,4,5]",
      },
      {
        title: {
          ar: "4 · متجهات دلالية",
          en: "4 · Semantic vectors",
        },
        body: {
          ar: "بحث في جدول متعلم يضع المتشابه قرب بعضه.",
          en: "Lookup in a learned table placing similars near each other.",
        },
        nodeIndex: 3,
        payload: "128-d",
      },
      {
        title: {
          ar: "5 · تسلسل جاهز",
          en: "5 · Ready sequence",
        },
        body: {
          ar: "متجهات مقنّعة تدخل النموذج التسلسلي.",
          en: "Masked vectors enter the sequence model.",
        },
        nodeIndex: 4,
        payload: "ready ✓",
      },
    ],
  },
  "deep-learning/rnn-lstm-gru-sequences": {
    title: {
      ar: "محاكاة: ذاكرة تعبر جملة (Recurrent Memory Simulation)",
      en: "Simulation: memory crossing a sentence",
    },
    intro: {
      ar: "تتبع حالة LSTM عبر جملة استدراكية لترى بواباتها تنسى وتكتب.",
      en: "Follow LSTM state across a contrastive sentence as its gates forget and write.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "بداية جملة (Sentence Start)",
          en: "Sentence Start",
        },
        role: {
          ar: "حالة صفرية فارغة",
          en: "Empty zero state",
        },
        detail: {
          ar: "الذاكرة فارغة قبل أول كلمة؛ كل خطوة ستكتب فيها بقدر ما تقرر البوابات.",
          en: "Memory empty before the first word; each step writes as much as gates decide.",
        },
        examples: ["h=0"],
        hue: 265,
      },
      {
        id: "negative",
        label: {
          ar: "«مملًا» (Boring)",
          en: "Boring",
        },
        role: {
          ar: "ذاكرة سلبية تتراكم",
          en: "Negative memory accumulates",
        },
        detail: {
          ar: "كلمات البداية تكتب انطباعًا سلبيًا في حالة الخلية عبر بوابة الإدخال.",
          en: "Opening words write a negative impression into cell state via the input gate.",
        },
        examples: ["negative"],
        hue: 230,
      },
      {
        id: "but",
        label: {
          ar: "«لكن» (But)",
          en: "But",
        },
        role: {
          ar: "بوابة نسيان تنفتح جزئيًا",
          en: "Forget gate partially opens",
        },
        detail: {
          ar: "كلمة الاستدراك إشارة متعلمة: ما قبلها يفقد وزنه، والذاكرة تستعد لانقلاب الحكم.",
          en: "The contrast word is a learned signal: what preceded loses weight; memory prepares for verdict flip.",
        },
        examples: ["forget ↑"],
        hue: 195,
      },
      {
        id: "positive",
        label: {
          ar: "«نهايته مذهلة» (Amazing Ending)",
          en: "Amazing Ending",
        },
        role: {
          ar: "كتابة إيجابية قوية",
          en: "Strong positive write",
        },
        detail: {
          ar: "النهاية الإيجابية تكتب بقوة وتغلب بقايا السلبية في الحالة النهائية.",
          en: "The positive ending writes strongly and dominates negative residue in the final state.",
        },
        examples: ["positive"],
        hue: 160,
      },
      {
        id: "decide",
        label: {
          ar: "قرار مشاعر (Sentiment Decision)",
          en: "Sentiment Decision",
        },
        role: {
          ar: "حالة أخيرة إلى طبقة خطية",
          en: "Final state to linear layer",
        },
        detail: {
          ar: "الحالة الأخيرة تلخص الجملة بوزن نهايتها؛ طبقة خطية تقرأها إيجابية بثقة معتدلة.",
          en: "Final state summarizes the sentence weighted toward its ending; a linear layer reads it positive with moderate confidence.",
        },
        examples: ["positive 0.78"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذاكرة فارغة",
          en: "1 · Empty memory",
        },
        body: {
          ar: "الحالة تبدأ صفرًا قبل أول كلمة.",
          en: "State starts at zero before the first word.",
        },
        nodeIndex: 0,
        payload: "h=0",
      },
      {
        title: {
          ar: "2 · انطباع سلبي",
          en: "2 · Negative impression",
        },
        body: {
          ar: "«مملًا» تكتب سلبية في الخلية.",
          en: "'Boring' writes negativity into the cell.",
        },
        nodeIndex: 1,
        payload: "negative",
      },
      {
        title: {
          ar: "3 · استدراك يقلب",
          en: "3 · Contrast flips",
        },
        body: {
          ar: "«لكن» تفتح النسيان جزئيًا.",
          en: "'But' partially opens forgetting.",
        },
        nodeIndex: 2,
        payload: "forget",
      },
      {
        title: {
          ar: "4 · نهاية تغلب",
          en: "4 · Ending dominates",
        },
        body: {
          ar: "إيجابية قوية تكتب فوق البقايا.",
          en: "Strong positivity writes over residue.",
        },
        nodeIndex: 3,
        payload: "positive",
      },
      {
        title: {
          ar: "5 · حكم نهائي",
          en: "5 · Final verdict",
        },
        body: {
          ar: "الحالة الأخيرة تُقرأ مشاعر إيجابية.",
          en: "Final state reads as positive sentiment.",
        },
        nodeIndex: 4,
        payload: "0.78 ✓",
      },
    ],
  },
  "deep-learning/attention-transformer-architecture": {
    title: {
      ar: "محاكاة: ضمير يستعلم عن مرجعه (Attention Simulation)",
      en: "Simulation: a pronoun querying its referent",
    },
    intro: {
      ar: "تتبع رمز «هو» وهو ينظر لكل رموز جملته ليجد مرجعه مباشرة.",
      en: "Follow the token 'he' looking at all sentence tokens to find its referent directly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "tokens",
        label: {
          ar: "رموز جملة (Sentence Tokens)",
          en: "Sentence Tokens",
        },
        role: {
          ar: "«الطبيب قال إنه سيأتي»",
          en: "'The doctor said he will come'",
        },
        detail: {
          ar: "ضمير «إنه» غامض وحده؛ معناه عند «الطبيب» في أول الجملة مهما بعدت المسافة.",
          en: "The pronoun is ambiguous alone; its meaning sits at 'the doctor' at sentence start however distant.",
        },
        examples: ["tokens"],
        hue: 265,
      },
      {
        id: "query",
        label: {
          ar: "سؤال الضمير (Pronoun Query)",
          en: "Pronoun Query",
        },
        role: {
          ar: "«من مرجعي؟»",
          en: "'Who is my referent?'",
        },
        detail: {
          ar: "موضع الضمير يصوغ سؤالًا متجهًا يبحث عن اسم شخص فاعل مناسب نحويًا ودلاليًا.",
          en: "The pronoun position formulates a vector query seeking a grammatically and semantically suitable person noun.",
        },
        examples: ["Q"],
        hue: 230,
      },
      {
        id: "keys",
        label: {
          ar: "مفاتيح الرموز (Token Keys)",
          en: "Token Keys",
        },
        role: {
          ar: "كل رمز يعلن ما يحمله",
          en: "Each token advertises what it holds",
        },
        detail: {
          ar: "«الطبيب» مفتاحه يطابق سؤال الضمير بقوة؛ «قال» و«سيأتي» تطابق ضعيف.",
          en: "'Doctor' key strongly matches the pronoun query; 'said' and 'will come' match weakly.",
        },
        examples: ["K"],
        hue: 195,
      },
      {
        id: "weights",
        label: {
          ar: "أوزان انتباه (Attention Weights)",
          en: "Attention Weights",
        },
        role: {
          ar: "softmax يوزع النظر",
          en: "Softmax distributes looking",
        },
        detail: {
          ar: "الأوزان تتركز على «الطبيب» بنسبة غالبة مع قليل على السياق الفعلي المحيط.",
          en: "Weights concentrate mostly on 'doctor' with a little on surrounding verbal context.",
        },
        examples: ["0.82 doctor"],
        hue: 160,
      },
      {
        id: "value",
        label: {
          ar: "قيمة مجمعة (Gathered Value)",
          en: "Gathered Value",
        },
        role: {
          ar: "تمثيل ضمير مفهوم المرجع",
          en: "Pronoun representation with resolved referent",
        },
        detail: {
          ar: "مخرج الضمير خليط قيم يغلب عليه تمثيل الطبيب؛ الطبقات التالية تقرأه فاهمًا مرجعه.",
          en: "Pronoun output is a value mixture dominated by doctor representation; later layers read it understanding its referent.",
        },
        examples: ["resolved ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جملة بضمير غامض",
          en: "1 · Sentence with ambiguous pronoun",
        },
        body: {
          ar: "المعنى موزع بين أول الجملة وآخرها.",
          en: "Meaning distributed between sentence start and end.",
        },
        nodeIndex: 0,
        payload: "tokens",
      },
      {
        title: {
          ar: "2 · سؤال يصاغ",
          en: "2 · Query formulated",
        },
        body: {
          ar: "الضمير يسأل عن مرجعه متجهيًا.",
          en: "Pronoun asks for its referent as a vector.",
        },
        nodeIndex: 1,
        payload: "Q",
      },
      {
        title: {
          ar: "3 · مفاتيح تجيب",
          en: "3 · Keys answer",
        },
        body: {
          ar: "كل رمز يعرض مدى مطابقته للسؤال.",
          en: "Each token shows its match to the query.",
        },
        nodeIndex: 2,
        payload: "K",
      },
      {
        title: {
          ar: "4 · نظر يتركز",
          en: "4 · Looking concentrates",
        },
        body: {
          ar: "softmax يضع الوزن الغالب على الطبيب.",
          en: "Softmax puts dominant weight on doctor.",
        },
        nodeIndex: 3,
        payload: "0.82",
      },
      {
        title: {
          ar: "5 · مرجع مفهوم",
          en: "5 · Referent understood",
        },
        body: {
          ar: "تمثيل الضمير صار يحمل معنى مرجعه.",
          en: "Pronoun representation now carries its referent's meaning.",
        },
        nodeIndex: 4,
        payload: "resolved ✓",
      },
    ],
  },
  "deep-learning/transformer-pretraining-fine-tuning": {
    title: {
      ar: "محاكاة: رمز مقنّع يتعلم من سياقه (Masked Language Simulation)",
      en: "Simulation: a masked token learning from context",
    },
    intro: {
      ar: "تتبع تدريبًا مسبقًا مقنّعًا: كلمة مخفية تتنبأ من جيرانها فيتعلم النموذج اللغة.",
      en: "Follow masked pretraining: a hidden word predicted from neighbors as the model learns language.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sentence",
        label: {
          ar: "جملة خام (Raw Sentence)",
          en: "Raw Sentence",
        },
        role: {
          ar: "نص بلا وسوم بشرية",
          en: "Text without human labels",
        },
        detail: {
          ar: "مليارات جمل من كتب وويب بلا أي وسم مهمة؛ النص نفسه سيصنع أهداف التعلم.",
          en: "Billions of sentences from books and web with no task labels; text itself will make learning targets.",
        },
        examples: ["raw text"],
        hue: 265,
      },
      {
        id: "mask",
        label: {
          ar: "إخفاء رمز (Mask Token)",
          en: "Mask Token",
        },
        role: {
          ar: "«القطة [MASK] على الحصيرة»",
          en: "'The cat [MASK] on the mat'",
        },
        detail: {
          ar: "رمز عشوائي يُستبدل بقناع؛ مهمة النموذج تخمينه من سياق قبل وبعد معًا.",
          en: "A random token replaced by mask; model's task is guessing it from before-and-after context together.",
        },
        examples: ["[MASK]"],
        hue: 230,
      },
      {
        id: "context",
        label: {
          ar: "سياقان (Both Contexts)",
          en: "Both Contexts",
        },
        role: {
          ar: "انتباه ينظر يمينًا ويسارًا",
          en: "Attention looks both ways",
        },
        detail: {
          ar: "مشفر ثنائي الاتجاه يجمع أدلة «القطة» و«الحصيرة» ليضيق الاحتمالات لفعل جلوس.",
          en: "Bidirectional encoder gathers evidence from 'cat' and 'mat' narrowing possibilities to a sitting verb.",
        },
        examples: ["context"],
        hue: 195,
      },
      {
        id: "predict",
        label: {
          ar: "تنبؤ وخسارة (Predict & Loss)",
          en: "Predict & Loss",
        },
        role: {
          ar: "احتمالات مفردات كاملة",
          en: "Full vocabulary probabilities",
        },
        detail: {
          ar: "النموذج يوزع احتمالًا على المفردات؛ خسارة إنتروبيا متقاطعة تعاقب بعدها عن الكلمة الحقيقية.",
          en: "Model distributes probability over vocabulary; cross-entropy loss punishes distance from true word.",
        },
        examples: ["تجلس 0.71"],
        hue: 160,
      },
      {
        id: "knowledge",
        label: {
          ar: "معرفة لغوية (Language Knowledge)",
          en: "Language Knowledge",
        },
        role: {
          ar: "تمثيلات جاهزة لمهام لاحقة",
          en: "Representations ready for downstream tasks",
        },
        detail: {
          ar: "تكرار مليارات الأمثلة يبني نحوًا ودلالة ومعرفة عالم في التمثيلات، تُضبط لاحقًا لمهام موسومة قليلة.",
          en: "Repeating billions of examples builds grammar, semantics, and world knowledge into representations, later fine-tuned for few labeled tasks.",
        },
        examples: ["pretrained ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نص بلا وسوم",
          en: "1 · Unlabeled text",
        },
        body: {
          ar: "جمل خام لا تحتاج بشرًا يوسمها.",
          en: "Raw sentences needing no human labelers.",
        },
        nodeIndex: 0,
        payload: "text",
      },
      {
        title: {
          ar: "2 · إخفاء عشوائي",
          en: "2 · Random masking",
        },
        body: {
          ar: "كلمة تختفي وتصبح هدف تعلم.",
          en: "A word disappears and becomes learning target.",
        },
        nodeIndex: 1,
        payload: "[MASK]",
      },
      {
        title: {
          ar: "3 · أدلة سياقية",
          en: "3 · Contextual evidence",
        },
        body: {
          ar: "الجيران قبل وبعد يضيقون الاحتمالات.",
          en: "Neighbors before and after narrow possibilities.",
        },
        nodeIndex: 2,
        payload: "context",
      },
      {
        title: {
          ar: "4 · تخمين وخسارة",
          en: "4 · Guess and loss",
        },
        body: {
          ar: "احتمال الكلمة الحقيقية يقود التحديث.",
          en: "True word's probability drives the update.",
        },
        nodeIndex: 3,
        payload: "0.71",
      },
      {
        title: {
          ar: "5 · معرفة متراكمة",
          en: "5 · Accumulated knowledge",
        },
        body: {
          ar: "تمثيلات لغوية عامة جاهزة للضبط الدقيق.",
          en: "General linguistic representations ready for fine-tuning.",
        },
        nodeIndex: 4,
        payload: "pretrained ✓",
      },
    ],
  },
  "deep-learning/autoencoders-vae-representation": {
    title: {
      ar: "محاكاة: صورة تنضغط وتولد (VAE Simulation)",
      en: "Simulation: an image compressed and regenerated",
    },
    intro: {
      ar: "تتبع صورة عبر مشفر VAE إلى فضاء كامن منتظم ثم عينة جديدة تولد منه.",
      en: "Follow an image through a VAE encoder to a regular latent space, then a new sample generated from it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "image",
        label: {
          ar: "صورة مدخلة (Input Image)",
          en: "Input Image",
        },
        role: {
          ar: "آلاف بكسلات مترابطة",
          en: "Thousands of correlated pixels",
        },
        detail: {
          ar: "صورة وجه ببكسلات كثيرة لكن بنية جوهرية أقل: اتجاه وابتسامة وإضاءة وعمر تقريبي.",
          en: "A face image with many pixels but less essential structure: orientation, smile, lighting, approximate age.",
        },
        examples: ["pixels"],
        hue: 265,
      },
      {
        id: "encoder",
        label: {
          ar: "مشفر احتمالي (Probabilistic Encoder)",
          en: "Probabilistic Encoder",
        },
        role: {
          ar: "متوسط وتباين لكل بعد كامن",
          en: "Mean and variance per latent dim",
        },
        detail: {
          ar: "المشفر لا يعطي نقطة بل منطقة توزيع في الفضاء الكامن تعكس عدم يقين التمثيل.",
          en: "Encoder gives not a point but a distribution region in latent space reflecting representation uncertainty.",
        },
        examples: ["μ, σ"],
        hue: 230,
      },
      {
        id: "latent",
        label: {
          ar: "فضاء كامن منتظم (Regular Latent)",
          en: "Regular Latent",
        },
        role: {
          ar: "KL يسحب نحو غاوسي قياسي",
          en: "KL pulls toward standard Gaussian",
        },
        detail: {
          ar: "الفضاء ممتلئ بلا فراغات هراء؛ كل نقطة قريبة من بيانات معقولة عند فكها.",
          en: "Space is filled without nonsense gaps; every point near plausible data when decoded.",
        },
        examples: ["z ~ N(0,1)"],
        hue: 195,
      },
      {
        id: "sample",
        label: {
          ar: "عينة جديدة (New Sample)",
          en: "New Sample",
        },
        role: {
          ar: "نقطة عشوائية من الفضاء",
          en: "Random point from space",
        },
        detail: {
          ar: "نقطة لم تأت من أي صورة تدريب تُسحب من التوزيع القياسي وتدخل المفكك.",
          en: "A point from no training image is drawn from standard distribution into the decoder.",
        },
        examples: ["z random"],
        hue: 160,
      },
      {
        id: "generate",
        label: {
          ar: "وجه مولد (Generated Face)",
          en: "Generated Face",
        },
        role: {
          ar: "صورة جديدة معقولة ضبابية قليلًا",
          en: "New plausible slightly blurry image",
        },
        detail: {
          ar: "المفكك يولد وجهًا جديدًا لم يوجد في التدريب؛ ضبابية VAE النمطية ثمن انتظام فضائه.",
          en: "Decoder generates a new face never in training; VAE's typical blur is the price of its regular space.",
        },
        examples: ["new face ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صورة تدخل",
          en: "1 · Image enters",
        },
        body: {
          ar: "بكسلات كثيرة ببنية جوهرية مضغوطة.",
          en: "Many pixels with compressible essential structure.",
        },
        nodeIndex: 0,
        payload: "image",
      },
      {
        title: {
          ar: "2 · توزيع لا نقطة",
          en: "2 · Distribution, not point",
        },
        body: {
          ar: "المشفر يخرج متوسطًا وتباينًا كامنين.",
          en: "Encoder outputs latent mean and variance.",
        },
        nodeIndex: 1,
        payload: "μ,σ",
      },
      {
        title: {
          ar: "3 · فضاء منتظم",
          en: "3 · Regular space",
        },
        body: {
          ar: "KL يملأ الفضاء بلا فراغات هراء.",
          en: "KL fills space without nonsense gaps.",
        },
        nodeIndex: 2,
        payload: "z",
      },
      {
        title: {
          ar: "4 · عينة عشوائية",
          en: "4 · Random sample",
        },
        body: {
          ar: "نقطة جديدة من توزيع قياسي.",
          en: "New point from standard distribution.",
        },
        nodeIndex: 3,
        payload: "z random",
      },
      {
        title: {
          ar: "5 · توليد جديد",
          en: "5 · New generation",
        },
        body: {
          ar: "وجه لم يوجد يولد من الفضاء.",
          en: "A never-existing face generated from space.",
        },
        nodeIndex: 4,
        payload: "generated ✓",
      },
    ],
  },
  "deep-learning/gan-diffusion-generative-models": {
    title: {
      ar: "محاكاة: ضجيج يتحول صورة (Diffusion Simulation)",
      en: "Simulation: noise becoming an image",
    },
    intro: {
      ar: "تتبع توليد انتشار من ضجيج صافٍ إلى صورة موجهة بنص خطوة خطوة.",
      en: "Follow diffusion generation from pure noise to a text-guided image step by step.",
    },
    layout: "flow",
    nodes: [
      {
        id: "noise",
        label: {
          ar: "ضجيج صافٍ (Pure Noise)",
          en: "Pure Noise",
        },
        role: {
          ar: "لا بنية ولا معنى بعد",
          en: "No structure or meaning yet",
        },
        detail: {
          ar: "نقطة بداية التوليد: ضجيج غاوسي عشوائي كامل كنهاية عملية أمامية أذابت صورة.",
          en: "Generation start: complete random Gaussian noise, like the end of a forward process that dissolved an image.",
        },
        examples: ["x_T"],
        hue: 265,
      },
      {
        id: "prompt",
        label: {
          ar: "وصف نصي (Text Prompt)",
          en: "Text Prompt",
        },
        role: {
          ar: "تضمينات محول توجه المسار",
          en: "Transformer embeddings guide path",
        },
        detail: {
          ar: "وصف «قطة عربية على سطح عند الغروب» يتحول تضمينات تنتبه لها شبكة إزالة الضجيج كل خطوة.",
          en: "Prompt 'an Arabian cat on a rooftop at sunset' becomes embeddings the denoising network attends to each step.",
        },
        examples: ["prompt"],
        hue: 230,
      },
      {
        id: "denoise",
        label: {
          ar: "إزالة ضجيج تدريجية (Gradual Denoising)",
          en: "Gradual Denoising",
        },
        role: {
          ar: "تنبؤ ضجيج وإزالته خطوة خطوة",
          en: "Predict noise and remove step by step",
        },
        detail: {
          ar: "كل خطوة تتنبأ الشبكة بالضجيج الحالي وتزيل جزءًا؛ بنية غامضة تتبلور: أفق ثم سطح ثم قطة.",
          en: "Each step network predicts current noise and removes part; vague structure crystallizes: horizon, rooftop, then cat.",
        },
        examples: ["steps"],
        hue: 195,
      },
      {
        id: "detail",
        label: {
          ar: "تفاصيل تتبلور (Details Crystallize)",
          en: "Details Crystallize",
        },
        role: {
          ar: "ملمس وحواف وألوان غروب",
          en: "Texture, edges, sunset colors",
        },
        detail: {
          ar: "خطوات أخيرة تضيف تفاصيل دقيقة: فراء وشارب وتدرج سماء، بتوجيه نصي مستمر.",
          en: "Final steps add fine detail: fur, whiskers, sky gradient, under continuous text guidance.",
        },
        examples: ["details"],
        hue: 160,
      },
      {
        id: "image",
        label: {
          ar: "صورة مولدة (Generated Image)",
          en: "Generated Image",
        },
        role: {
          ar: "جديدة لم توجد في التدريب",
          en: "New, never in training",
        },
        detail: {
          ar: "صورة كاملة مطابقة وصف لم تكن في بيانات التدريب؛ وسمها مولدة واجب قبل أي نشر.",
          en: "A complete prompt-matching image never in training data; labeling it generated is mandatory before any publishing.",
        },
        examples: ["generated ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ضجيج بداية",
          en: "1 · Starting noise",
        },
        body: {
          ar: "لا صورة بعد؛ عشوائية صافية فقط.",
          en: "No image yet; pure randomness only.",
        },
        nodeIndex: 0,
        payload: "x_T",
      },
      {
        title: {
          ar: "2 · وصف يوجه",
          en: "2 · Prompt guides",
        },
        body: {
          ar: "تضمينات نص تحدد وجهة المسار العكسي.",
          en: "Text embeddings set the reverse path's destination.",
        },
        nodeIndex: 1,
        payload: "prompt",
      },
      {
        title: {
          ar: "3 · بنية تتبلور",
          en: "3 · Structure crystallizes",
        },
        body: {
          ar: "إزالة ضجيج تدريجية تكشف أفقًا وسطحًا.",
          en: "Gradual denoising reveals horizon and rooftop.",
        },
        nodeIndex: 2,
        payload: "denoise",
      },
      {
        title: {
          ar: "4 · تفاصيل أخيرة",
          en: "4 · Final details",
        },
        body: {
          ar: "فراء وألوان غروب تكتمل أخيرًا.",
          en: "Fur and sunset colors complete last.",
        },
        nodeIndex: 3,
        payload: "details",
      },
      {
        title: {
          ar: "5 · صورة جديدة",
          en: "5 · New image",
        },
        body: {
          ar: "مولدة كاملة تستوجب وسمًا مسؤولًا.",
          en: "Complete generation demanding responsible labeling.",
        },
        nodeIndex: 4,
        payload: "generated ✓",
      },
    ],
  },
  "deep-learning/normalization-initialization-stability": {
    title: {
      ar: "محاكاة: إشارة تعبر مئة طبقة (Signal Stability Simulation)",
      en: "Simulation: signal crossing a hundred layers",
    },
    intro: {
      ar: "تتبع إشارة وتدرجًا عبر عمق كبير بتهيئة وتطبيع ووصلات متبقية.",
      en: "Follow signal and gradient across great depth with initialization, normalization, and residuals.",
    },
    layout: "flow",
    nodes: [
      {
        id: "init",
        label: {
          ar: "تهيئة صحيحة (Sound Initialization)",
          en: "Sound Initialization",
        },
        role: {
          ar: "تباين إشارة قرب واحد",
          en: "Signal variance near one",
        },
        detail: {
          ar: "أوزان He تبدأ بتباين يحفظ إشارة ReLU حية؛ لا انفجار ولا تلاشٍ من أول تمرير.",
          en: "He weights start with variance keeping ReLU signal alive; no explosion or vanishing from first pass.",
        },
        examples: ["std≈1"],
        hue: 265,
      },
      {
        id: "norm",
        label: {
          ar: "تطبيع يعيد ضبط (Normalization Resets)",
          en: "Normalization Resets",
        },
        role: {
          ar: "كل طبقة تبدأ مقياسًا مستقرًا",
          en: "Each layer starts stable scale",
        },
        detail: {
          ar: "تطبيع يعيد تنشيطات منحرفة لمتوسط وانحراف مستقرين مع مقياس متعلم يعيد تعبيرًا.",
          en: "Normalization resets drifted activations to stable mean and std with learned scale restoring expression.",
        },
        examples: ["norm"],
        hue: 230,
      },
      {
        id: "residual",
        label: {
          ar: "طريق هوية (Identity Path)",
          en: "Identity Path",
        },
        role: {
          ar: "إشارة أصلية محفوظة دائمًا",
          en: "Original signal always preserved",
        },
        detail: {
          ar: "وصلة متبقية تحمل إشارة وتدرجًا مباشرة عبر كتل؛ عمق إضافي لا يخنق ما قبله.",
          en: "Residual connection carries signal and gradient directly across blocks; extra depth does not choke what preceded.",
        },
        examples: ["+x"],
        hue: 195,
      },
      {
        id: "deep",
        label: {
          ar: "عمق مئة طبقة (Hundred Layers)",
          en: "Hundred Layers",
        },
        role: {
          ar: "تجريد يتدرج بلا انهيار",
          en: "Abstraction grades without collapse",
        },
        detail: {
          ar: "كل كتلة تصحح تمثيلًا محفوظًا؛ إحصاءات طبقات مستقرة حول واحد من أولها لآخرها.",
          en: "Each block corrects a preserved representation; layer statistics stable around one from first to last.",
        },
        examples: ["100 layers"],
        hue: 160,
      },
      {
        id: "learn",
        label: {
          ar: "تعلم فعلي (Actual Learning)",
          en: "Actual Learning",
        },
        role: {
          ar: "تدرجات تصل أول طبقة",
          en: "Gradients reach first layer",
        },
        detail: {
          ar: "تدرج حي يصل أقدم طبقة فيتعلم النموذج كله معًا لا قمته فقط.",
          en: "Live gradient reaches oldest layer so whole model learns together, not only its top.",
        },
        examples: ["grad ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية مضبوطة",
          en: "1 · Calibrated start",
        },
        body: {
          ar: "تباين إشارة قرب واحد من أول طبقة.",
          en: "Signal variance near one from first layer.",
        },
        nodeIndex: 0,
        payload: "std≈1",
      },
      {
        title: {
          ar: "2 · إعادة ضبط متكررة",
          en: "2 · Repeated resetting",
        },
        body: {
          ar: "تطبيع يمنع انحراف مقاييس عبر عمق.",
          en: "Normalization prevents scale drift across depth.",
        },
        nodeIndex: 1,
        payload: "norm",
      },
      {
        title: {
          ar: "3 · هوية تحفظ",
          en: "3 · Identity preserves",
        },
        body: {
          ar: "وصلة متبقية تحمل إشارة وتدرجًا مباشرة.",
          en: "Residual carries signal and gradient directly.",
        },
        nodeIndex: 2,
        payload: "+x",
      },
      {
        title: {
          ar: "4 · عمق مستقر",
          en: "4 · Stable depth",
        },
        body: {
          ar: "مئة طبقة بإحصاءات حية مستقرة.",
          en: "Hundred layers with stable live statistics.",
        },
        nodeIndex: 3,
        payload: "100",
      },
      {
        title: {
          ar: "5 · تعلم كامل",
          en: "5 · Full learning",
        },
        body: {
          ar: "أول طبقة تتلقى تدرجًا وتتعلم مع الكل.",
          en: "First layer receives gradient and learns with all.",
        },
        nodeIndex: 4,
        payload: "learn ✓",
      },
    ],
  },
  "deep-learning/hyperparameter-tuning-experiments": {
    title: {
      ar: "محاكاة: تجارب تتسابق وتُقصى (Tuning Race Simulation)",
      en: "Simulation: trials racing and being pruned",
    },
    intro: {
      ar: "تتبع بحث فرط معلمات من تعيين عشوائي إلى اعتماد مستقر ببذور متعددة.",
      en: "Follow hyperparameter search from random sampling to stable adoption across seeds.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sample",
        label: {
          ar: "تعيين إعدادات (Sample Configs)",
          en: "Sample Configs",
        },
        role: {
          ar: "نطاقات لوغاريتمية ذكية",
          en: "Smart logarithmic ranges",
        },
        detail: {
          ar: "ثلاثون إعدادًا عشوائيًا من نطاقات معقولة؛ معدل لوغاريتمي وتنظيم وسعة متنوعة.",
          en: "Thirty random configs from sensible ranges; logarithmic rate, varied regularization and capacity.",
        },
        examples: ["30 trials"],
        hue: 265,
      },
      {
        id: "screen",
        label: {
          ar: "غربلة قصيرة (Short Screening)",
          en: "Short Screening",
        },
        role: {
          ar: "حقب قليلة ترتب تقريبًا",
          en: "Few epochs rank approximately",
        },
        detail: {
          ar: "تدريب قصير يكشف إعدادات ميتة ووَاعدة بجزء كلفة كاملة.",
          en: "Short training reveals dead and promising settings at fraction of full cost.",
        },
        examples: ["screen"],
        hue: 230,
      },
      {
        id: "prune",
        label: {
          ar: "إيقاف ضعيف (Prune Weak)",
          en: "Prune Weak",
        },
        role: {
          ar: "متأخر بوضوح يخرج مبكرًا",
          en: "Clearly lagging exits early",
        },
        detail: {
          ar: "مقصّ ينهي تجارب متأخرة عن أقرانها فيوفر حوسبة لواعدة أطول تدريبًا.",
          en: "Pruner ends trials lagging peers, saving compute for longer promising training.",
        },
        examples: ["pruned"],
        hue: 195,
      },
      {
        id: "full",
        label: {
          ar: "تدريب كامل لقمم (Full Top Training)",
          en: "Full Top Training",
        },
        role: {
          ar: "أفضل خمسة بجدولة كاملة",
          en: "Top five with full schedule",
        },
        detail: {
          ar: "وُاعدة تُدرّب كاملة بإحماء واضمحلال وإيقاف مبكر تحقق.",
          en: "Promising ones train fully with warmup, decay, and validation early stopping.",
        },
        examples: ["top 5"],
        hue: 160,
      },
      {
        id: "adopt",
        label: {
          ar: "اعتماد مستقر (Stable Adoption)",
          en: "Stable Adoption",
        },
        role: {
          ar: "قمم تعاد ببذور متعددة",
          en: "Peaks rerun across seeds",
        },
        detail: {
          ar: "أفضل إعدادات تعاد ببذور مختلفة ويُعتمد مستقر لا محظوظ، ثم اختبار مقفل مرة.",
          en: "Top settings rerun with different seeds; stable not lucky adopted, then locked test once.",
        },
        examples: ["adopt ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تعيين واسع",
          en: "1 · Wide sampling",
        },
        body: {
          ar: "إعدادات متنوعة من نطاقات ذكية.",
          en: "Diverse configs from smart ranges.",
        },
        nodeIndex: 0,
        payload: "30",
      },
      {
        title: {
          ar: "2 · غربلة رخيصة",
          en: "2 · Cheap screening",
        },
        body: {
          ar: "حقب قليلة ترتب إعدادات تقريبًا.",
          en: "Few epochs rank settings approximately.",
        },
        nodeIndex: 1,
        payload: "screen",
      },
      {
        title: {
          ar: "3 · إقصاء ضعيف",
          en: "3 · Weak pruned",
        },
        body: {
          ar: "حوسبة تتحرر لواعدة فقط.",
          en: "Compute freed for promising only.",
        },
        nodeIndex: 2,
        payload: "pruned",
      },
      {
        title: {
          ar: "4 · قمم كاملة",
          en: "4 · Full peaks",
        },
        body: {
          ar: "أفضل خمسة بتدريب وجدولة كاملين.",
          en: "Top five with full training and schedule.",
        },
        nodeIndex: 3,
        payload: "top5",
      },
      {
        title: {
          ar: "5 · اعتماد ببذور",
          en: "5 · Seed adoption",
        },
        body: {
          ar: "مستقر يفوز لا محظوظ تحقق.",
          en: "Stable wins, not validation-lucky.",
        },
        nodeIndex: 4,
        payload: "adopt ✓",
      },
    ],
  },
  "deep-learning/gpu-mixed-precision-distributed-training": {
    title: {
      ar: "محاكاة: دفعة تعبر GPU بدقة مختلطة (GPU Mixed Precision Simulation)",
      en: "Simulation: a batch crossing a GPU in mixed precision",
    },
    intro: {
      ar: "تتبع دفعة من تحميل متوازٍ إلى تحديث مستقر بدقة مختلطة وتراكم.",
      en: "Follow a batch from parallel loading to stable update with mixed precision and accumulation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "load",
        label: {
          ar: "تحميل متوازٍ (Parallel Loading)",
          en: "Parallel Loading",
        },
        role: {
          ar: "عمال يجهزون دفعة تالية",
          en: "Workers prepare next batch",
        },
        detail: {
          ar: "بينما GPU تحسب دفعة حالية، عمال CPU يحملون ويحولون التالية فلا انتظار.",
          en: "While GPU computes current batch, CPU workers load and transform next, so no waiting.",
        },
        examples: ["workers"],
        hue: 265,
      },
      {
        id: "forward",
        label: {
          ar: "أمامي مختلط (Mixed Forward)",
          en: "Mixed Forward",
        },
        role: {
          ar: "float16 سريع قليل ذاكرة",
          en: "Fast low-memory float16",
        },
        detail: {
          ar: "ضرب مصفوفات بدقة أقل يستغل أنوية GPU المتخصصة بسرعة وذاكرة أقل.",
          en: "Lower-precision matmul exploits specialized GPU cores faster with less memory.",
        },
        examples: ["fp16"],
        hue: 230,
      },
      {
        id: "scale",
        label: {
          ar: "مقياس تدرج (Gradient Scaling)",
          en: "Gradient Scaling",
        },
        role: {
          ar: "خسارة مضخمة قبل خلفي",
          en: "Loss inflated before backward",
        },
        detail: {
          ar: "تضخيم يحمي تدرجات صغيرة من الاختفاء صفرًا في مدى float16 الضيق.",
          en: "Inflation protects small gradients vanishing to zero in float16 narrow range.",
        },
        examples: ["scaler"],
        hue: 195,
      },
      {
        id: "accum",
        label: {
          ar: "تراكم دفعات (Accumulation)",
          en: "Accumulation",
        },
        role: {
          ar: "تدرجات صغيرة تجمع تحديثًا",
          en: "Micro gradients sum to update",
        },
        detail: {
          ar: "دفعات صغيرة متتابعة تجمع تدرجات مقسومة حتى دفعة فعالة كبيرة بذاكرة صغيرة.",
          en: "Successive micro-batches sum divided gradients into large effective batch with small memory.",
        },
        examples: ["x8"],
        hue: 160,
      },
      {
        id: "update",
        label: {
          ar: "تحديث مستقر (Stable Update)",
          en: "Stable Update",
        },
        role: {
          ar: "أوزان float32 تحدث بأمان",
          en: "Float32 weights update safely",
        },
        detail: {
          ar: "فك مقياس وقص وتحديث نسخ كاملة الدقة يغلق خطوة سريعة مستقرة.",
          en: "Unscale, clip, and full-precision weight update closes a fast stable step.",
        },
        examples: ["step ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بيانات جاهزة",
          en: "1 · Data ready",
        },
        body: {
          ar: "عمال يسبقون GPU فلا تجوع أبدًا.",
          en: "Workers stay ahead so GPU never starves.",
        },
        nodeIndex: 0,
        payload: "batch",
      },
      {
        title: {
          ar: "2 · حساب سريع",
          en: "2 · Fast compute",
        },
        body: {
          ar: "دقة مختلطة تستغل أنوية متخصصة.",
          en: "Mixed precision exploits specialized cores.",
        },
        nodeIndex: 1,
        payload: "fp16",
      },
      {
        title: {
          ar: "3 · حماية تدرج",
          en: "3 · Gradient protection",
        },
        body: {
          ar: "مقياس يمنع اختفاء تدرجات صغيرة.",
          en: "Scaler prevents small gradients vanishing.",
        },
        nodeIndex: 2,
        payload: "scaled",
      },
      {
        title: {
          ar: "4 · تجميع فعال",
          en: "4 · Effective accumulation",
        },
        body: {
          ar: "دفعات صغيرة تصنع تحديثًا كبيرًا.",
          en: "Micro-batches make a large update.",
        },
        nodeIndex: 3,
        payload: "x8",
      },
      {
        title: {
          ar: "5 · تحديث آمن",
          en: "5 · Safe update",
        },
        body: {
          ar: "أوزان كاملة الدقة تستقر خطوة بعد خطوة.",
          en: "Full-precision weights settle step after step.",
        },
        nodeIndex: 4,
        payload: "step ✓",
      },
    ],
  },
  "deep-learning/model-compression-quantization-distillation": {
    title: {
      ar: "محاكاة: نموذج ينكمش دون أن ينسى (Compression Simulation)",
      en: "Simulation: a model shrinking without forgetting",
    },
    intro: {
      ar: "تتبع نموذجًا كبيرًا عبر تكميم وتقطير وتقليم إلى نسخة هاتف خفيفة.",
      en: "Follow a large model through quantization, distillation, and pruning to a light phone version.",
    },
    layout: "flow",
    nodes: [
      {
        id: "big",
        label: {
          ar: "نموذج كبير دقيق (Large Accurate Model)",
          en: "Large Accurate Model",
        },
        role: {
          ar: "400MB وبطيء على هاتف",
          en: "400MB, slow on phone",
        },
        detail: {
          ar: "معلم دقيق لكنه لا يسع تطبيق هاتف ولا يرد بزمن مقبول ولا بطارية محتملة.",
          en: "Accurate teacher but does not fit a phone app, respond in acceptable latency, or spare battery.",
        },
        examples: ["400MB"],
        hue: 265,
      },
      {
        id: "quant",
        label: {
          ar: "تكميم int8 (Int8 Quantization)",
          en: "Int8 Quantization",
        },
        role: {
          ar: "ربع حجم بمعايرة ممثلة",
          en: "Quarter size with representative calibration",
        },
        detail: {
          ar: "أوزان بثمانية بتات تصغر ملفًا أربع مرات بخطأ تقريب صغير مقيس على تحقق.",
          en: "Eight-bit weights shrink file fourfold with small rounding error measured on validation.",
        },
        examples: ["100MB"],
        hue: 230,
      },
      {
        id: "distill",
        label: {
          ar: "تقطير لطالب (Distill to Student)",
          en: "Distill to Student",
        },
        role: {
          ar: "أهداف ناعمة تعلّم صغيرًا",
          en: "Soft targets teach a small model",
        },
        detail: {
          ar: "طالب أصغر بمراتب يتعلم علاقات فئات معلم فيقترب دقته بحجم ضئيل.",
          en: "Orders-smaller student learns teacher class relations, approaching its accuracy at tiny size.",
        },
        examples: ["student"],
        hue: 195,
      },
      {
        id: "prune",
        label: {
          ar: "تقليم قنوات (Channel Pruning)",
          en: "Channel Pruning",
        },
        role: {
          ar: "حذف قنوات قليلة أثر وضبط",
          en: "Remove low-impact channels, tune",
        },
        detail: {
          ar: "قنوات زائدة تحذف هيكليًا فيسرع استدلال فعليًا على عتاد هاتف عادي.",
          en: "Redundant channels removed structurally, truly speeding inference on ordinary phone hardware.",
        },
        examples: ["faster"],
        hue: 160,
      },
      {
        id: "phone",
        label: {
          ar: "نسخة هاتف خفيفة (Light Phone Version)",
          en: "Light Phone Version",
        },
        role: {
          ar: "ميغابايتات وميلي ثوانٍ",
          en: "Megabytes and milliseconds",
        },
        detail: {
          ar: "نموذج نهائي يسع تطبيقًا ويرد فوريًا بدقة قريبة معلم؛ مقايضة مقيسة لا ادعاء.",
          en: "Final model fits an app and responds instantly near teacher accuracy; measured tradeoff, not claim.",
        },
        examples: ["deployed ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معلم ضخم",
          en: "1 · Huge teacher",
        },
        body: {
          ar: "دقة عالية بحجم وزمن غير منتجيين.",
          en: "High accuracy at unproductive size and latency.",
        },
        nodeIndex: 0,
        payload: "400MB",
      },
      {
        title: {
          ar: "2 · تكميم معاير",
          en: "2 · Calibrated quantization",
        },
        body: {
          ar: "ربع حجم بخطأ صغير مقيس.",
          en: "Quarter size with small measured error.",
        },
        nodeIndex: 1,
        payload: "100MB",
      },
      {
        title: {
          ar: "3 · طالب يتعلم",
          en: "3 · Student learns",
        },
        body: {
          ar: "أهداف ناعمة تنقل معرفة لصغير.",
          en: "Soft targets transfer knowledge to a small model.",
        },
        nodeIndex: 2,
        payload: "student",
      },
      {
        title: {
          ar: "4 · قنوات تحذف",
          en: "4 · Channels removed",
        },
        body: {
          ar: "تقليم مهيكل يسرّع فعليًا.",
          en: "Structured pruning truly speeds.",
        },
        nodeIndex: 3,
        payload: "faster",
      },
      {
        title: {
          ar: "5 · منتج خفيف",
          en: "5 · Light product",
        },
        body: {
          ar: "حجم وزمن ودقة بمقايضة مقيسة.",
          en: "Size, latency, and accuracy in measured tradeoff.",
        },
        nodeIndex: 4,
        payload: "deployed ✓",
      },
    ],
  },
  "deep-learning/model-deployment-onnx-serving": {
    title: {
      ar: "محاكاة: طلب تنبؤ يعبر خدمة إنتاجية (Serving Simulation)",
      en: "Simulation: a prediction request crossing a production service",
    },
    intro: {
      ar: "تتبع طلب مستخدم من عقد مدخلات إلى رد موثق بإصدار ومراقبة انحراف.",
      en: "Follow a user request from input contract to versioned response and drift monitoring.",
    },
    layout: "flow",
    nodes: [
      {
        id: "request",
        label: {
          ar: "طلب مستخدم (User Request)",
          en: "User Request",
        },
        role: {
          ar: "شكوى عربية خام تصل API",
          en: "Raw Arabic complaint reaches API",
        },
        detail: {
          ar: "نص شكوى بلهجة محلية يصل خدمة تصنيف؛ عقد مدخلات يتحقق نوعًا وحجمًا قبل أي حساب.",
          en: "A local-dialect complaint text reaches classification service; input contract validates type and size before any compute.",
        },
        examples: ["request"],
        hue: 265,
      },
      {
        id: "preprocess",
        label: {
          ar: "معالجة مطابقة (Matching Preprocessing)",
          en: "Matching Preprocessing",
        },
        role: {
          ar: "تطبيع وترميز كالتدريب حرفيًا",
          en: "Normalization and tokenization exactly as training",
        },
        detail: {
          ar: "نفس كود معالجة تدريب يطبع همزات ويرمز بمرمز النموذج؛ لا انحراف صامت.",
          en: "Same training preprocessing code normalizes hamzas and tokenizes with model's tokenizer; no silent drift.",
        },
        examples: ["tokens"],
        hue: 230,
      },
      {
        id: "infer",
        label: {
          ar: "استدلال ONNX (ONNX Inference)",
          en: "ONNX Inference",
        },
        role: {
          ar: "محرك محسن يرد ميلي ثوانٍ",
          en: "Optimized engine responds in milliseconds",
        },
        detail: {
          ar: "نموذج مصدّر متحقق تطابق يعمل بمحرك استدلال سريع على عتاد خدمة.",
          en: "Parity-verified exported model runs on fast inference engine on serving hardware.",
        },
        examples: ["logits"],
        hue: 195,
      },
      {
        id: "response",
        label: {
          ar: "رد موثق إصدار (Versioned Response)",
          en: "Versioned Response",
        },
        role: {
          ar: "فئة واحتمال وإصدار نموذج",
          en: "Class, probability, model version",
        },
        detail: {
          ar: "رد يحمل تصنيفًا واحتمالًا وإصدار نموذج لتتبع أي حادث لاحق بدقة.",
          en: "Response carries classification, probability, and model version to trace any later incident precisely.",
        },
        examples: ["v3 · 0.87"],
        hue: 160,
      },
      {
        id: "monitor",
        label: {
          ar: "مراقبة انحراف (Drift Monitoring)",
          en: "Drift Monitoring",
        },
        role: {
          ar: "توزيع مدخلات يقارن بتدريب",
          en: "Input distribution compared with training",
        },
        detail: {
          ar: "طلب يسجل في إحصاءات انحراف وزمن وأخطاء؛ تغير لهجات أو أطوال ينذر قبل انهيار دقة.",
          en: "Request logs into drift, latency, and error statistics; dialect or length change warns before accuracy collapse.",
        },
        examples: ["monitored ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب يتحقق",
          en: "1 · Request validated",
        },
        body: {
          ar: "عقد مدخلات يرفض هراء قبل حساب.",
          en: "Input contract rejects nonsense before compute.",
        },
        nodeIndex: 0,
        payload: "request",
      },
      {
        title: {
          ar: "2 · معالجة مطابقة",
          en: "2 · Matching preprocessing",
        },
        body: {
          ar: "تطبيع وترميز كالتدريب حرفيًا.",
          en: "Normalization and tokenization exactly as training.",
        },
        nodeIndex: 1,
        payload: "tokens",
      },
      {
        title: {
          ar: "3 · استدلال سريع",
          en: "3 · Fast inference",
        },
        body: {
          ar: "محرك ONNX يرد بميلي ثوانٍ.",
          en: "ONNX engine responds in milliseconds.",
        },
        nodeIndex: 2,
        payload: "logits",
      },
      {
        title: {
          ar: "4 · رد موثق",
          en: "4 · Versioned response",
        },
        body: {
          ar: "فئة واحتمال وإصدار في رد واحد.",
          en: "Class, probability, and version in one response.",
        },
        nodeIndex: 3,
        payload: "v3",
      },
      {
        title: {
          ar: "5 · مراقبة مستمرة",
          en: "5 · Continuous monitoring",
        },
        body: {
          ar: "انحراف وزمن يسجلان لإنذار مبكر.",
          en: "Drift and latency logged for early warning.",
        },
        nodeIndex: 4,
        payload: "monitored ✓",
      },
    ],
  },
  "deep-learning/interpretability-robustness-ethics": {
    title: {
      ar: "محاكاة: قرار قرض يفسر ويختبر عدالة (Model Audit Simulation)",
      en: "Simulation: a loan decision explained and fairness-tested",
    },
    intro: {
      ar: "تتبع قرارًا مؤثرًا عبر تفسير محلي ومتانة وعدالة فرعية ومساءلة بشرية.",
      en: "Follow an impactful decision through local explanation, robustness, subgroup fairness, and human accountability.",
    },
    layout: "flow",
    nodes: [
      {
        id: "decision",
        label: {
          ar: "قرار رفض (Rejection Decision)",
          en: "Rejection Decision",
        },
        role: {
          ar: "احتمال تعثر مرتفع",
          en: "High default probability",
        },
        detail: {
          ar: "نموذج قروض يرفض متقدمًا باحتمال تعثر 0.81؛ قرار يمس حياة شخص يستوجب أكثر من رقم.",
          en: "Loan model rejects an applicant with 0.81 default probability; a life-touching decision demands more than a number.",
        },
        examples: ["0.81"],
        hue: 265,
      },
      {
        id: "explain",
        label: {
          ar: "تفسير محلي (Local Explanation)",
          en: "Local Explanation",
        },
        role: {
          ar: "دخل وديون وتاريخ ائتمان",
          en: "Income, debt, credit history",
        },
        detail: {
          ar: "مساهمات ميزات تظهر عبء دين وتاريخًا قصيرًا دافعين رئيسيين؛ وصف نموذج لا حكم قيمة على شخص.",
          en: "Feature contributions show debt burden and short history as main drivers; model description, not value judgment on a person.",
        },
        examples: ["SHAP"],
        hue: 230,
      },
      {
        id: "robust",
        label: {
          ar: "اختبار متانة (Robustness Test)",
          en: "Robustness Test",
        },
        role: {
          ar: "ضجيج قياس وقيم مفقودة",
          en: "Measurement noise and missing values",
        },
        detail: {
          ar: "قرار يستقر أمام ضجيج واقعي صغير أو يتقلب هشًا؛ تقلب يعني مراجعة بشرية واجبة.",
          en: "Decision stable under small realistic noise or flips fragily; flipping means mandatory human review.",
        },
        examples: ["stable?"],
        hue: 195,
      },
      {
        id: "fair",
        label: {
          ar: "عدالة فرعية (Subgroup Fairness)",
          en: "Subgroup Fairness",
        },
        role: {
          ar: "أخطاء عبر مجموعات تقارن",
          en: "Errors compared across groups",
        },
        detail: {
          ar: "معدلات رفض وخطأ مجموعات متقاربة أو فجوة تستوجب تحقيق سبب قبل استمرار نشر.",
          en: "Group rejection and error rates comparable, or a gap requiring cause investigation before continued deployment.",
        },
        examples: ["audit"],
        hue: 160,
      },
      {
        id: "human",
        label: {
          ar: "مساءلة بشرية (Human Accountability)",
          en: "Human Accountability",
        },
        role: {
          ar: "اعتراض وتصحيح ومسؤول",
          en: "Appeal, correction, and owner",
        },
        detail: {
          ar: "متقدم يستطيع اعتراضًا وتصحيح بيانات ومراجعة بشرية؛ نموذج أداة قرار لا درع مسؤولية.",
          en: "Applicant can appeal, correct data, and get human review; model is a decision tool, not a responsibility shield.",
        },
        examples: ["appeal ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قرار مؤثر",
          en: "1 · Impactful decision",
        },
        body: {
          ar: "رفض قرض برقم احتمال فقط لا يكفي.",
          en: "Loan rejection by probability number alone is insufficient.",
        },
        nodeIndex: 0,
        payload: "0.81",
      },
      {
        title: {
          ar: "2 · أسباب محلية",
          en: "2 · Local reasons",
        },
        body: {
          ar: "ميزات دافعة تظهر بوصف نموذج حذر.",
          en: "Driving features shown with cautious model description.",
        },
        nodeIndex: 1,
        payload: "SHAP",
      },
      {
        title: {
          ar: "3 · صمود يختبر",
          en: "3 · Robustness tested",
        },
        body: {
          ar: "ضجيج واقعي لا يقلب قرارًا مستقرًا.",
          en: "Realistic noise does not flip a stable decision.",
        },
        nodeIndex: 2,
        payload: "stable",
      },
      {
        title: {
          ar: "4 · عدالة تدقق",
          en: "4 · Fairness audited",
        },
        body: {
          ar: "فجوات مجموعات تقاس وتحقق أسبابها.",
          en: "Group gaps measured and causes investigated.",
        },
        nodeIndex: 3,
        payload: "audit",
      },
      {
        title: {
          ar: "5 · إنسان مسؤول",
          en: "5 · Human accountable",
        },
        body: {
          ar: "اعتراض وتصحيح ومراجعة متاحة دائمًا.",
          en: "Appeal, correction, and review always available.",
        },
        nodeIndex: 4,
        payload: "appeal ✓",
      },
    ],
  },
  "deep-learning/deep-learning-project-workflow": {
    title: {
      ar: "محاكاة: مشروع من فكرة إلى تحسين بأخطائه (Project Workflow Simulation)",
      en: "Simulation: a project from idea to error-driven improvement",
    },
    intro: {
      ar: "تتبع مشروع تصنيف شكاوى من صياغة مشكلة إلى تحسين موجه بتحليل أخطاء.",
      en: "Follow a complaint-classification project from problem formulation to error-guided improvement.",
    },
    layout: "flow",
    nodes: [
      {
        id: "problem",
        label: {
          ar: "مشكلة ومقياس (Problem & Metric)",
          en: "Problem & Metric",
        },
        role: {
          ar: "قرار وكلفة خطأين واضحان",
          en: "Decision and both error costs clear",
        },
        detail: {
          ar: "فريق دعم يوجّه شكاوى لأقسام؛ خطأ توجيه يكلف زمنًا ورضا، ومقياس F1 موزون بكلفة أقسام.",
          en: "Support team routes complaints to departments; misrouting costs time and satisfaction; metric is cost-weighted F1.",
        },
        examples: ["metric"],
        hue: 265,
      },
      {
        id: "audit",
        label: {
          ar: "تدقيق بيانات (Data Audit)",
          en: "Data Audit",
        },
        role: {
          ar: "وسوم وتسريب وتمثيل لهجات",
          en: "Labels, leakage, dialect representation",
        },
        detail: {
          ar: "عينة وسوم تكشف تناقضًا وتكرارات عبر تقسيم ولهجة ممثلة ضعيفًا قبل أي تدريب.",
          en: "Label sample reveals contradiction, duplicates across splits, and weakly represented dialect before any training.",
        },
        examples: ["audit"],
        hue: 230,
      },
      {
        id: "baseline",
        label: {
          ar: "خط أساس سريع (Fast Baseline)",
          en: "Fast Baseline",
        },
        role: {
          ar: "رأس مجمد وخط كامل يعمل",
          en: "Frozen head, full pipeline working",
        },
        detail: {
          ar: "نموذج صغير من طرف لطرف بنشر تجريبي يكشف أعطال معالجة ومقياس بدقائق.",
          en: "Small end-to-end model with trial deployment reveals preprocessing and metric faults in minutes.",
        },
        examples: ["baseline"],
        hue: 195,
      },
      {
        id: "errors",
        label: {
          ar: "تحليل أخطاء (Error Analysis)",
          en: "Error Analysis",
        },
        role: {
          ar: "أنماط بنسب توجه إصلاحًا",
          en: "Patterns with shares direct fixes",
        },
        detail: {
          ar: "مئة خطأ تصنف: وسوم خاطئة ولهجة نادرة وشكاوى متعددة أقسام؛ أكبر نمط أولوية.",
          en: "Hundred errors classified: wrong labels, rare dialect, multi-department complaints; largest pattern is priority.",
        },
        examples: ["patterns"],
        hue: 160,
      },
      {
        id: "improve",
        label: {
          ar: "تحسين مقيس (Measured Improvement)",
          en: "Measured Improvement",
        },
        role: {
          ar: "إصلاح موجه وإعادة قياس",
          en: "Targeted fix and remeasure",
        },
        detail: {
          ar: "تنظيف وسوم وبيانات لهجة يرفعان مقياسًا موثقًا؛ تكرار منضبط بفرضية وتغيير وقياس.",
          en: "Label cleaning and dialect data raise documented metric; disciplined iteration of hypothesis, change, measurement.",
        },
        examples: ["improved ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صياغة قرار",
          en: "1 · Decision formulated",
        },
        body: {
          ar: "صاحب قرار وكلفة ومقياس قبل نموذج.",
          en: "Decision owner, cost, and metric before model.",
        },
        nodeIndex: 0,
        payload: "metric",
      },
      {
        title: {
          ar: "2 · بيانات تدقق",
          en: "2 · Data audited",
        },
        body: {
          ar: "وسوم وتسريب وتمثيل قبل تدريب.",
          en: "Labels, leakage, and representation before training.",
        },
        nodeIndex: 1,
        payload: "audit",
      },
      {
        title: {
          ar: "3 · خط يعمل",
          en: "3 · Pipeline works",
        },
        body: {
          ar: "أساس سريع كامل يكشف أعطالًا مبكرًا.",
          en: "Fast full baseline reveals faults early.",
        },
        nodeIndex: 2,
        payload: "baseline",
      },
      {
        title: {
          ar: "4 · أخطاء تصنف",
          en: "4 · Errors classified",
        },
        body: {
          ar: "أنماط بنسب تحدد أولوية إصلاح.",
          en: "Patterns with shares set fix priority.",
        },
        nodeIndex: 3,
        payload: "patterns",
      },
      {
        title: {
          ar: "5 · تحسين يثبت",
          en: "5 · Improvement proven",
        },
        body: {
          ar: "إصلاح موجه يقاس ويوثق ويكرر.",
          en: "Targeted fix measured, documented, iterated.",
        },
        nodeIndex: 4,
        payload: "improved ✓",
      },
    ],
  },
  "deep-learning/deep-learning-capstone-project": {
    title: {
      ar: "محاكاة: مشروع ختامي من فكرة إلى شهادة (Capstone Simulation)",
      en: "Simulation: capstone from idea to certificate",
    },
    intro: {
      ar: "تتبع مشروعًا كاملًا عبر بوابات روبرك من صياغة مشكلة إلى نشر مراقب.",
      en: "Follow a complete project through rubric gates from problem formulation to monitored deployment.",
    },
    layout: "flow",
    nodes: [
      {
        id: "formulate",
        label: {
          ar: "صياغة مشكلة (Formulate)",
          en: "Formulate",
        },
        role: {
          ar: "مقياس وكلفة وقيود نشر",
          en: "Metric, cost, deployment constraints",
        },
        detail: {
          ar: "مهمة حقيقية بصاحب قرار ومقياس مشتق من كلفة خطأ وقيود زمن وحجم وخصوصية.",
          en: "Real task with decision owner, metric derived from error cost, and latency/size/privacy constraints.",
        },
        examples: ["10 pts"],
        hue: 265,
      },
      {
        id: "data",
        label: {
          ar: "بيانات مدققة (Audited Data)",
          en: "Audited Data",
        },
        role: {
          ar: "وسوم وتسريب وتمثيل وتقسيم مقفل",
          en: "Labels, leakage, representation, locked split",
        },
        detail: {
          ar: "تدقيق يكشف وسومًا وتكرارات وتمثيلًا؛ تقسيم بلا تسريب واختبار مقفل لحكم أخير.",
          en: "Audit reveals labels, duplicates, and representation; leakage-free split and locked test for final judgment.",
        },
        examples: ["20 pts"],
        hue: 230,
      },
      {
        id: "train",
        label: {
          ar: "أساس ونموذج (Baseline & Model)",
          en: "Baseline & Model",
        },
        role: {
          ar: "معمارية مناسبة وتدريب منظم مضبوط",
          en: "Suitable architecture, regularized tuned training",
        },
        detail: {
          ar: "خط أساس صادق ثم نموذج رئيسي يتفوق تحققًا بتتبع تجارب وأفضل نقطة حفظ.",
          en: "Honest baseline then main model beating it on validation with experiment tracking and best checkpoint.",
        },
        examples: ["25 pts"],
        hue: 195,
      },
      {
        id: "evaluate",
        label: {
          ar: "تقييم وأخطاء وعدالة (Evaluate & Fairness)",
          en: "Evaluate & Fairness",
        },
        role: {
          ar: "أنماط أخطاء ومقاييس فرعية ومتانة",
          en: "Error patterns, subgroup metrics, robustness",
        },
        detail: {
          ar: "مئة خطأ تصنف وعدالة فرعية ومتانة تحويلات؛ أكبر نمط يصلح ويعاد قياسه.",
          en: "Hundred errors classified, subgroup fairness and transform robustness; largest pattern fixed and remeasured.",
        },
        examples: ["20 pts"],
        hue: 160,
      },
      {
        id: "deploy",
        label: {
          ar: "نشر مراقب وشهادة (Deploy & Certificate)",
          en: "Deploy & Certificate",
        },
        role: {
          ar: "تصدير متحقق ومراقبة وتراجع وتوثيق",
          en: "Verified export, monitoring, rollback, documentation",
        },
        detail: {
          ar: "خدمة مراقبة بإصدار وتراجع وبطاقة نموذج؛ عرض صادق وشهادة وخطة تخصص تالية.",
          en: "Monitored service with version, rollback, and model card; honest presentation, certificate, and next specialization plan.",
        },
        examples: ["25 pts ✓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مشكلة تصاغ",
          en: "1 · Problem formulated",
        },
        body: {
          ar: "قرار ومقياس وكلفة قبل معمارية.",
          en: "Decision, metric, and cost before architecture.",
        },
        nodeIndex: 0,
        payload: "10",
      },
      {
        title: {
          ar: "2 · بيانات تقفل",
          en: "2 · Data locked",
        },
        body: {
          ar: "تدقيق وتقسيم بلا تسريب واختبار مقفل.",
          en: "Audit, leakage-free split, locked test.",
        },
        nodeIndex: 1,
        payload: "20",
      },
      {
        title: {
          ar: "3 · نموذج يتفوق أساسًا",
          en: "3 · Model beats baseline",
        },
        body: {
          ar: "تدريب منظم مضبوط بتتبع تجارب.",
          en: "Regularized tuned training with experiment tracking.",
        },
        nodeIndex: 2,
        payload: "25",
      },
      {
        title: {
          ar: "4 · أخطاء وعدالة",
          en: "4 · Errors and fairness",
        },
        body: {
          ar: "أنماط ومقاييس فرعية توجه إصلاحًا.",
          en: "Patterns and subgroup metrics direct fixes.",
        },
        nodeIndex: 3,
        payload: "20",
      },
      {
        title: {
          ar: "5 · نشر وشهادة",
          en: "5 · Deploy and certificate",
        },
        body: {
          ar: "مراقبة وتراجع وتوثيق وعرض صادق.",
          en: "Monitoring, rollback, documentation, honest presentation.",
        },
        nodeIndex: 4,
        payload: "100 ✓",
      },
    ],
  },
};
