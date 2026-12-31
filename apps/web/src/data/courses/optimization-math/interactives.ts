import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Optimization Mathematics lessons. */
export const optimizationMathLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "optimization-math/what-is-optimization-why-ml-needs-it": {
    title: {
      ar: "محاكاة: بحث عن أفضل معامل (Best Parameter Search Simulation)",
      en: "Simulation: searching for the best parameter",
    },
    intro: {
      ar: "شغّل الرحلة وتابع بحثًا شبكيًا على معامل نموذج واحد: خسارة كبيرة بعيدًا عن الحل، تناقص عند الاقتراب، قاع عند القيمة الصحيحة، ثم زيادة بعد تجاوزها.",
      en: "Play the journey following grid search on one model parameter: large loss far from the solution, decrease approaching, valley at the true value, then increase after passing it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "معامل بعيد (Far Parameter)",
          en: "Far parameter",
        },
        role: {
          ar: "w=0 وخسارة كبيرة",
          en: "w=0, large loss",
        },
        detail: {
          ar: "نبدأ بمعامل صفر فالنموذج يتنبأ بصفر دائمًا والخسارة في أقصاها. البحث يحتاج خريطة وادٍ لا تخمينًا أعمى.",
          en: "We start at parameter zero, model always predicting zero, loss at its largest. Search needs a valley map, not blind guessing.",
        },
        examples: ["w=0", "loss max"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "اقتراب (Approaching)",
          en: "Approaching",
        },
        role: {
          ar: "خسارة تنقص بانتظام",
          en: "Loss steadily falling",
        },
        detail: {
          ar: "كل خطوة شبكية نحو القيمة الحقيقية تنقص الخسارة بانتظام، فيرسم البحث شكل الوادي رقمًا رقمًا.",
          en: "Each grid step toward the true value steadily lowers loss, search drawing the valley shape number by number.",
        },
        examples: ["w=1.5", "loss falling"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "قاع الوادي (Valley Bottom)",
          en: "Valley bottom",
        },
        role: {
          ar: "w=3 وخسارة صفر",
          en: "w=3, zero loss",
        },
        detail: {
          ar: "عند المعامل الصحيح تطابق تنبؤات النموذج البيانات فالخسارة صفر، وهو الحل الأمثل الذي يطارده كل تدريب.",
          en: "At the true parameter model predictions match data, loss zero, the optimum every training chases.",
        },
        examples: ["w=3", "loss=0"],
        hue: 160,
      },
      {
        id: "node-4",
        label: {
          ar: "تجاوز (Overshoot)",
          en: "Overshoot",
        },
        role: {
          ar: "خسارة تصعد مجددًا",
          en: "Loss rising again",
        },
        detail: {
          ar: "تجاوز القاع يعيد رفع الخسارة، فيتعلم البحث أن الأمثل نقطة توازن لا أقصى قيمة معامل ممكنة.",
          en: "Passing the valley raises loss again; search learns optimum is a balance point, not maximum possible parameter.",
        },
        examples: ["w=4.5", "loss rising"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معامل بعيد (Far Parameter)",
          en: "1 · Far parameter",
        },
        body: {
          ar: "نبدأ بمعامل صفر فالنموذج يتنبأ بصفر دائمًا والخسارة في أقصاها. البحث يحتاج خريطة وادٍ لا تخمينًا أعمى.",
          en: "We start at parameter zero, model always predicting zero, loss at its largest. Search needs a valley map, not blind guessing.",
        },
        nodeIndex: 0,
        payload: "w=0 loss max",
      },
      {
        title: {
          ar: "2 · اقتراب (Approaching)",
          en: "2 · Approaching",
        },
        body: {
          ar: "كل خطوة شبكية نحو القيمة الحقيقية تنقص الخسارة بانتظام، فيرسم البحث شكل الوادي رقمًا رقمًا.",
          en: "Each grid step toward the true value steadily lowers loss, search drawing the valley shape number by number.",
        },
        nodeIndex: 1,
        payload: "loss falling",
      },
      {
        title: {
          ar: "3 · قاع الوادي (Valley Bottom)",
          en: "3 · Valley bottom",
        },
        body: {
          ar: "عند المعامل الصحيح تطابق تنبؤات النموذج البيانات فالخسارة صفر، وهو الحل الأمثل الذي يطارده كل تدريب.",
          en: "At the true parameter model predictions match data, loss zero, the optimum every training chases.",
        },
        nodeIndex: 2,
        payload: "w=3 loss=0",
      },
      {
        title: {
          ar: "4 · تجاوز (Overshoot)",
          en: "4 · Overshoot",
        },
        body: {
          ar: "تجاوز القاع يعيد رفع الخسارة، فيتعلم البحث أن الأمثل نقطة توازن لا أقصى قيمة معامل ممكنة.",
          en: "Passing the valley raises loss again; search learns optimum is a balance point, not maximum possible parameter.",
        },
        nodeIndex: 3,
        payload: "overshoot ↑",
      },
    ],
  },
  "optimization-math/gradient-descent-first-steps": {
    title: {
      ar: "محاكاة: خطوات انحدار تدرجي (Gradient Descent Steps Simulation)",
      en: "Simulation: gradient descent steps",
    },
    intro: {
      ar: "تابع خطوات نزول من بداية بعيدة: تدرج كبير وخطوة واسعة، اقتراب يتباطأ قرب القاع، ثم استقرار عند الحل الأمثل دون قفز فوقه.",
      en: "Follow descent steps from a far start: large gradient and wide step, approach slowing near the valley, then settling at the optimum without jumping over it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بداية بعيدة (Far Start)",
          en: "Far start",
        },
        role: {
          ar: "تدرج كبير حاد",
          en: "Large steep gradient",
        },
        detail: {
          ar: "بعيدًا عن القاع الميل حاد والتدرج كبير، فخطوة بمعدل معتدل تقطع مسافة واسعة نحو الحل.",
          en: "Far from the valley slope is steep and gradient large, so a moderate-rate step covers wide distance toward solution.",
        },
        examples: ["w=0", "grad=-6"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "نزول سريع (Fast Descent)",
          en: "Fast descent",
        },
        role: {
          ar: "خسارة تهبط بقوة",
          en: "Loss plunging",
        },
        detail: {
          ar: "خطوات متتالية عكس التدرج تخفض الخسارة بسرعة، وكل خطوة تعيد قياس الميل عند موضع جديد.",
          en: "Successive steps against the gradient cut loss fast, each step re-measuring slope at a new position.",
        },
        examples: ["loss ↓↓", "step"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "اقتراب حذر (Careful Approach)",
          en: "Careful approach",
        },
        role: {
          ar: "تدرج يصغر تدريجيًا",
          en: "Gradient shrinking",
        },
        detail: {
          ar: "قرب القاع يصغر التدرج تلقائيًا فتقصر الخطوات، حماية طبيعية من قفز فوق الحل عند معدل مضبوط.",
          en: "Near the valley gradient shrinks automatically shortening steps, natural protection against jumping over solution at a tuned rate.",
        },
        examples: ["grad small", "short steps"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "استقرار (Settled)",
          en: "Settled",
        },
        role: {
          ar: "تدرج قرب صفر",
          en: "Gradient near zero",
        },
        detail: {
          ar: "عند القاع التدرج صفر تقريبًا والخسارة دنيا، فيتوقف النزول بمعيار تغير صغير أو سقف خطوات.",
          en: "At the valley gradient is near zero and loss minimal; descent stops by small-change criterion or step cap.",
        },
        examples: ["w≈3", "loss≈0"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية بعيدة (Far Start)",
          en: "1 · Far start",
        },
        body: {
          ar: "بعيدًا عن القاع الميل حاد والتدرج كبير، فخطوة بمعدل معتدل تقطع مسافة واسعة نحو الحل.",
          en: "Far from the valley slope is steep and gradient large, so a moderate-rate step covers wide distance toward solution.",
        },
        nodeIndex: 0,
        payload: "grad=-6",
      },
      {
        title: {
          ar: "2 · نزول سريع (Fast Descent)",
          en: "2 · Fast descent",
        },
        body: {
          ar: "خطوات متتالية عكس التدرج تخفض الخسارة بسرعة، وكل خطوة تعيد قياس الميل عند موضع جديد.",
          en: "Successive steps against the gradient cut loss fast, each step re-measuring slope at a new position.",
        },
        nodeIndex: 1,
        payload: "loss plunging",
      },
      {
        title: {
          ar: "3 · اقتراب حذر (Careful Approach)",
          en: "3 · Careful approach",
        },
        body: {
          ar: "قرب القاع يصغر التدرج تلقائيًا فتقصر الخطوات، حماية طبيعية من قفز فوق الحل عند معدل مضبوط.",
          en: "Near the valley gradient shrinks automatically shortening steps, natural protection against jumping over solution at a tuned rate.",
        },
        nodeIndex: 2,
        payload: "steps shorten",
      },
      {
        title: {
          ar: "4 · استقرار (Settled)",
          en: "4 · Settled",
        },
        body: {
          ar: "عند القاع التدرج صفر تقريبًا والخسارة دنيا، فيتوقف النزول بمعيار تغير صغير أو سقف خطوات.",
          en: "At the valley gradient is near zero and loss minimal; descent stops by small-change criterion or step cap.",
        },
        nodeIndex: 3,
        payload: "settled ✓",
      },
    ],
  },
  "optimization-math/convexity-one-valley-guarantee": {
    title: {
      ar: "محاكاة: وادٍ محدب واحد (One Convex Valley Simulation)",
      en: "Simulation: one convex valley",
    },
    intro: {
      ar: "قارن رحلة نزول في وادٍ محدب واحد بلا قيعان خادعة: أي بداية تنتهي في القاع العالمي نفسه، فلا خوف من وادٍ محلي مضلل.",
      en: "Compare descent in one convex valley with no deceptive minima: any start ends in the same global valley, no fear of a misleading local valley.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بداية يسار (Left Start)",
          en: "Left start",
        },
        role: {
          ar: "منحدر أيمن النزول",
          en: "Slope descending right",
        },
        detail: {
          ar: "بداية يسار القاع ميلها سالب فينزل النزول يمينًا بثقة، لا جيوب محلية تعترض الطريق.",
          en: "A start left of the valley has negative slope, descent moving right confidently, no local pockets blocking the way.",
        },
        examples: ["start left", "slope -"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بداية يمين (Right Start)",
          en: "Right start",
        },
        role: {
          ar: "منحدر أيسر النزول",
          en: "Slope descending left",
        },
        detail: {
          ar: "بداية يمين القاع ميلها موجب فينزل النزول يسارًا، وجهة معاكسة وقاع مقصود واحد.",
          en: "A start right of the valley has positive slope, descent moving left, opposite direction, one intended valley.",
        },
        examples: ["start right", "slope +"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "قاع عالمي (Global Valley)",
          en: "Global valley",
        },
        role: {
          ar: "كل بداية تنتهي هنا",
          en: "Every start ends here",
        },
        detail: {
          ar: "في محدبة كل قاع محلي عالمي وكل نقطة حرجة حل أمثل، فضمان رياضي لا أمل تجريبي.",
          en: "In convexity every local minimum is global and every critical point optimal, a mathematical guarantee not empirical hope.",
        },
        examples: ["global min", "guaranteed"],
        hue: 160,
      },
      {
        id: "node-4",
        label: {
          ar: "ضمان (Guarantee)",
          en: "Guarantee",
        },
        role: {
          ar: "بداية واحدة تكفي",
          en: "One start suffices",
        },
        detail: {
          ar: "ضمان التحدب يغير استراتيجية: بداية واحدة وأي نزول محترم يصل الحل نفسه، والخلاف سرعة فقط.",
          en: "Convexity guarantee changes strategy: one start and any respectable descent reach the same solution, differing only in speed.",
        },
        examples: ["one start", "same solution"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية يسار (Left Start)",
          en: "1 · Left start",
        },
        body: {
          ar: "بداية يسار القاع ميلها سالب فينزل النزول يمينًا بثقة، لا جيوب محلية تعترض الطريق.",
          en: "A start left of the valley has negative slope, descent moving right confidently, no local pockets blocking the way.",
        },
        nodeIndex: 0,
        payload: "left start",
      },
      {
        title: {
          ar: "2 · بداية يمين (Right Start)",
          en: "2 · Right start",
        },
        body: {
          ar: "بداية يمين القاع ميلها موجب فينزل النزول يسارًا، وجهة معاكسة وقاع مقصود واحد.",
          en: "A start right of the valley has positive slope, descent moving left, opposite direction, one intended valley.",
        },
        nodeIndex: 1,
        payload: "right start",
      },
      {
        title: {
          ar: "3 · قاع عالمي (Global Valley)",
          en: "3 · Global valley",
        },
        body: {
          ar: "في محدبة كل قاع محلي عالمي وكل نقطة حرجة حل أمثل، فضمان رياضي لا أمل تجريبي.",
          en: "In convexity every local minimum is global and every critical point optimal, a mathematical guarantee not empirical hope.",
        },
        nodeIndex: 2,
        payload: "global valley",
      },
      {
        title: {
          ar: "4 · ضمان (Guarantee)",
          en: "4 · Guarantee",
        },
        body: {
          ar: "ضمان التحدب يغير استراتيجية: بداية واحدة وأي نزول محترم يصل الحل نفسه، والخلاف سرعة فقط.",
          en: "Convexity guarantee changes strategy: one start and any respectable descent reach the same solution, differing only in speed.",
        },
        nodeIndex: 3,
        payload: "guaranteed ✓",
      },
    ],
  },
  "optimization-math/momentum-nesterov-acceleration": {
    title: {
      ar: "محاكاة: زخم في وادٍ ضيق (Momentum in a Narrow Valley)",
      en: "Simulation: momentum in a narrow valley",
    },
    intro: {
      ar: "تابع كرة زخم في وادٍ ضيق طويل: ارتداد جدران يتلاشى في سرعة متراكمة، وتقدم على طول الوادي يتسارع نحو القاع.",
      en: "Follow a momentum ball in a long narrow valley: wall bouncing cancels in accumulated velocity, progress along the valley accelerates toward the bottom.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "وادٍ ضيق (Narrow Valley)",
          en: "Narrow valley",
        },
        role: {
          ar: "جدران حادة وقاع لطيف",
          en: "Sharp walls, gentle floor",
        },
        detail: {
          ar: "انحناء حاد عبر الوادي ولطيف على طوله يذبذب نزولًا بسيطًا بين جدران ويزحف نحو القاع.",
          en: "Sharp curvature across the valley and gentle along it oscillates plain descent between walls, crawling toward the bottom.",
        },
        examples: ["sharp across", "gentle along"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "سرعة تتراكم (Velocity Builds)",
          en: "Velocity builds",
        },
        role: {
          ar: "اتجاهات متفقة تسرع",
          en: "Agreeing directions speed",
        },
        detail: {
          ar: "تدرجات تقدم على طول الوادي متفقة الاتجاه فتتراكم في سرعة الزخم وتسرّع الحركة المفيدة.",
          en: "Progress gradients along the valley agree in direction, accumulating in momentum velocity and speeding useful motion.",
        },
        examples: ["velocity ↑", "along valley"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ارتداد يخمد (Bounce Damps)",
          en: "Bounce damps",
        },
        role: {
          ar: "اتجاهات متعاكسة تتلاشى",
          en: "Opposing directions cancel",
        },
        detail: {
          ar: "تدرجات جدران متعاكسة متناوبة تلغي بعضها في متوسط السرعة فيخمد الارتداد العنيف.",
          en: "Alternating opposing wall gradients cancel in velocity average, damping violent bouncing.",
        },
        examples: ["bounce ↓", "cancel"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "وصول سريع (Fast Arrival)",
          en: "Fast arrival",
        },
        role: {
          ar: "قاع بخطوات أقل",
          en: "Valley in fewer steps",
        },
        detail: {
          ar: "زخم يصل قاع وادٍ ضيق بخطوات أقل بكثير من نزول بسيط، بشرط تخفيض معدل تعلم يناسب خطوة فعالة أكبر.",
          en: "Momentum reaches a narrow valley in far fewer steps than plain descent, provided learning rate lowers for larger effective step.",
        },
        examples: ["fewer steps", "valley"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وادٍ ضيق (Narrow Valley)",
          en: "1 · Narrow valley",
        },
        body: {
          ar: "انحناء حاد عبر الوادي ولطيف على طوله يذبذب نزولًا بسيطًا بين جدران ويزحف نحو القاع.",
          en: "Sharp curvature across the valley and gentle along it oscillates plain descent between walls, crawling toward the bottom.",
        },
        nodeIndex: 0,
        payload: "narrow valley",
      },
      {
        title: {
          ar: "2 · سرعة تتراكم (Velocity Builds)",
          en: "2 · Velocity builds",
        },
        body: {
          ar: "تدرجات تقدم على طول الوادي متفقة الاتجاه فتتراكم في سرعة الزخم وتسرّع الحركة المفيدة.",
          en: "Progress gradients along the valley agree in direction, accumulating in momentum velocity and speeding useful motion.",
        },
        nodeIndex: 1,
        payload: "velocity builds",
      },
      {
        title: {
          ar: "3 · ارتداد يخمد (Bounce Damps)",
          en: "3 · Bounce damps",
        },
        body: {
          ar: "تدرجات جدران متعاكسة متناوبة تلغي بعضها في متوسط السرعة فيخمد الارتداد العنيف.",
          en: "Alternating opposing wall gradients cancel in velocity average, damping violent bouncing.",
        },
        nodeIndex: 2,
        payload: "bounce damps",
      },
      {
        title: {
          ar: "4 · وصول سريع (Fast Arrival)",
          en: "4 · Fast arrival",
        },
        body: {
          ar: "زخم يصل قاع وادٍ ضيق بخطوات أقل بكثير من نزول بسيط، بشرط تخفيض معدل تعلم يناسب خطوة فعالة أكبر.",
          en: "Momentum reaches a narrow valley in far fewer steps than plain descent, provided learning rate lowers for larger effective step.",
        },
        nodeIndex: 3,
        payload: "fast arrival ✓",
      },
    ],
  },
  "optimization-math/adam-rmsprop-adagrad-adaptive": {
    title: {
      ar: "محاكاة: تكييف آدم لكل معامل (Adam Per-Parameter Adaptation)",
      en: "Simulation: Adam per-parameter adaptation",
    },
    intro: {
      ar: "تابع آدم يكيف خطوة كل معامل: حاد التدرج خطواته تصغر، ونادر التدرج خطواته تكبر، دون أن تخبره أي معامل حاد.",
      en: "Follow Adam adapting each parameter's step: sharp-gradient steps shrink, rare-gradient steps grow, without being told which parameter is sharp.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "تدرجات متفاوتة (Varied Gradients)",
          en: "Varied gradients",
        },
        role: {
          ar: "حاد ونادر معًا",
          en: "Sharp and rare together",
        },
        detail: {
          ar: "معاملات طبقات شبكة تدرجاتها متفاوتة بعنف: معدل واحد ثابت يظلم حادًا ونادرًا معًا.",
          en: "Network layer parameters have violently varied gradients: one fixed rate wrongs sharp and rare together.",
        },
        examples: ["sharp grad", "rare grad"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "عزم ثانٍ يرصد (Second Moment Watches)",
          en: "Second moment watches",
        },
        role: {
          ar: "مربعات تدرج متراكمة",
          en: "Accumulated squared gradients",
        },
        detail: {
          ar: "عزم آدم الثاني يتتبع مربعات تدرج كل معامل فيكشف حدته أو ندرته من تاريخه نفسه.",
          en: "Adam's second moment tracks each parameter's squared gradients revealing sharpness or rarity from its own history.",
        },
        examples: ["v tracks", "history"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "خطوات تتكيف (Steps Adapt)",
          en: "Steps adapt",
        },
        role: {
          ar: "حاد أصغر ونادر أكبر",
          en: "Sharp smaller, rare larger",
        },
        detail: {
          ar: "قسمة على جذر عزم ثانٍ تصغّر خطوة حاد وتكبّر خطوة نادر تلقائيًا كل تحديث.",
          en: "Dividing by second-moment square root shrinks sharp steps and enlarges rare steps automatically each update.",
        },
        examples: ["sharp ↓", "rare ↑"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "تقدم متوازن (Balanced Progress)",
          en: "Balanced progress",
        },
        role: {
          ar: "كل معامل بمقياسه",
          en: "Each parameter at its scale",
        },
        detail: {
          ar: "تقدم متوازن عبر معاملات متفاوتة المقاييس دون ضبط يدوي لكل معامل، سر انتشار آدم في تعلم عميق.",
          en: "Balanced progress across varied-scale parameters without manual per-parameter tuning, secret of Adam's deep learning spread.",
        },
        examples: ["balanced", "fast start"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تدرجات متفاوتة (Varied Gradients)",
          en: "1 · Varied gradients",
        },
        body: {
          ar: "معاملات طبقات شبكة تدرجاتها متفاوتة بعنف: معدل واحد ثابت يظلم حادًا ونادرًا معًا.",
          en: "Network layer parameters have violently varied gradients: one fixed rate wrongs sharp and rare together.",
        },
        nodeIndex: 0,
        payload: "varied grads",
      },
      {
        title: {
          ar: "2 · عزم ثانٍ يرصد (Second Moment Watches)",
          en: "2 · Second moment watches",
        },
        body: {
          ar: "عزم آدم الثاني يتتبع مربعات تدرج كل معامل فيكشف حدته أو ندرته من تاريخه نفسه.",
          en: "Adam's second moment tracks each parameter's squared gradients revealing sharpness or rarity from its own history.",
        },
        nodeIndex: 1,
        payload: "v watches",
      },
      {
        title: {
          ar: "3 · خطوات تتكيف (Steps Adapt)",
          en: "3 · Steps adapt",
        },
        body: {
          ar: "قسمة على جذر عزم ثانٍ تصغّر خطوة حاد وتكبّر خطوة نادر تلقائيًا كل تحديث.",
          en: "Dividing by second-moment square root shrinks sharp steps and enlarges rare steps automatically each update.",
        },
        nodeIndex: 2,
        payload: "steps adapt",
      },
      {
        title: {
          ar: "4 · تقدم متوازن (Balanced Progress)",
          en: "4 · Balanced progress",
        },
        body: {
          ar: "تقدم متوازن عبر معاملات متفاوتة المقاييس دون ضبط يدوي لكل معامل، سر انتشار آدم في تعلم عميق.",
          en: "Balanced progress across varied-scale parameters without manual per-parameter tuning, secret of Adam's deep learning spread.",
        },
        nodeIndex: 3,
        payload: "balanced ✓",
      },
    ],
  },
  "optimization-math/constrained-optimization-lagrange": {
    title: {
      ar: "محاكاة: حل مقيد متماس (Tangent Constrained Solution)",
      en: "Simulation: tangent constrained solution",
    },
    intro: {
      ar: "تابع خطوط كنتور هدف تقترب من خط قيد حتى تتماس عنده: نقطة تماس هي حل أمثل مقيد لا اتجاه مجدٍ يحسّنه.",
      en: "Follow objective contours approaching a constraint line until tangent to it: the tangency point is the constrained optimum no feasible direction improves.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "قاع حر ممنوع (Forbidden Free Valley)",
          en: "Forbidden free valley",
        },
        role: {
          ar: "أفضل بلا قيد خارج مسموح",
          en: "Best unconstrained outside allowed",
        },
        detail: {
          ar: "قاع هدف حر يقع خارج منطقة مجدية فلا قيمة قرارية له مهما بدا مغريًا على الورق.",
          en: "Free objective valley lies outside feasible region, no decision value however tempting on paper.",
        },
        examples: ["free valley", "forbidden"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "كنتور يقترب (Contour Approaches)",
          en: "Contour approaches",
        },
        role: {
          ar: "دوائر تتوسع نحو قيد",
          en: "Circles expanding toward constraint",
        },
        detail: {
          ar: "خطوط كنتور هدف دوائر تتوسع من قاع حر حتى تلمس خط قيد أول لمسة عند أقرب نقطة مجدية.",
          en: "Objective contours are circles expanding from free valley until first touching constraint line at closest feasible point.",
        },
        examples: ["contours", "expanding"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "نقطة تماس (Tangency Point)",
          en: "Tangency point",
        },
        role: {
          ar: "تدرجا هدف وقيد متوازيان",
          en: "Objective and constraint gradients parallel",
        },
        detail: {
          ar: "عند تماس تدرجا هدف وقيد متوازيان فلا اتجاه مجدٍ على خط قيد يحسّن هدفًا، شرط لاغرانج هندسيًا.",
          en: "At tangency objective and constraint gradients are parallel, no feasible direction along constraint improves objective, Lagrange condition geometrically.",
        },
        examples: ["tangent", "parallel grads"],
        hue: 160,
      },
      {
        id: "node-4",
        label: {
          ar: "سعر ظلي (Shadow Price)",
          en: "Shadow price",
        },
        role: {
          ar: "مضاعف يسعّر تخفيف قيد",
          en: "Multiplier prices constraint relaxation",
        },
        detail: {
          ar: "مضاعف لاغرانج يخبرك قيمة تخفيف قيد وحدة واحدة، معلومة تفاوض على ميزانية وموارد.",
          en: "Lagrange multiplier tells value of relaxing constraint one unit, budget and resource negotiation information.",
        },
        examples: ["λ price", "negotiate"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قاع حر ممنوع (Forbidden Free Valley)",
          en: "1 · Forbidden free valley",
        },
        body: {
          ar: "قاع هدف حر يقع خارج منطقة مجدية فلا قيمة قرارية له مهما بدا مغريًا على الورق.",
          en: "Free objective valley lies outside feasible region, no decision value however tempting on paper.",
        },
        nodeIndex: 0,
        payload: "forbidden valley",
      },
      {
        title: {
          ar: "2 · كنتور يقترب (Contour Approaches)",
          en: "2 · Contour approaches",
        },
        body: {
          ar: "خطوط كنتور هدف دوائر تتوسع من قاع حر حتى تلمس خط قيد أول لمسة عند أقرب نقطة مجدية.",
          en: "Objective contours are circles expanding from free valley until first touching constraint line at closest feasible point.",
        },
        nodeIndex: 1,
        payload: "contours approach",
      },
      {
        title: {
          ar: "3 · نقطة تماس (Tangency Point)",
          en: "3 · Tangency point",
        },
        body: {
          ar: "عند تماس تدرجا هدف وقيد متوازيان فلا اتجاه مجدٍ على خط قيد يحسّن هدفًا، شرط لاغرانج هندسيًا.",
          en: "At tangency objective and constraint gradients are parallel, no feasible direction along constraint improves objective, Lagrange condition geometrically.",
        },
        nodeIndex: 2,
        payload: "tangency",
      },
      {
        title: {
          ar: "4 · سعر ظلي (Shadow Price)",
          en: "4 · Shadow price",
        },
        body: {
          ar: "مضاعف لاغرانج يخبرك قيمة تخفيف قيد وحدة واحدة، معلومة تفاوض على ميزانية وموارد.",
          en: "Lagrange multiplier tells value of relaxing constraint one unit, budget and resource negotiation information.",
        },
        nodeIndex: 3,
        payload: "shadow price λ",
      },
    ],
  },
  "optimization-math/nonconvex-landscapes-saddles-initialization": {
    title: {
      ar: "محاكاة: هروب من سرج (Escaping a Saddle)",
      en: "Simulation: escaping a saddle",
    },
    intro: {
      ar: "تابع نزولًا عالقًا عند ممر سرجي مسطح، ثم ضجيجًا يكسر تماثلًا فيجد اتجاه هبوط فيهرب متسارعًا نحو وادٍ أعمق.",
      en: "Follow descent stuck at a flat saddle pass, then noise breaking symmetry finding a downhill direction escaping acceleratingly toward a deeper valley.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "ممر سرجي (Saddle Pass)",
          en: "Saddle pass",
        },
        role: {
          ar: "تدرج صفر خادع",
          en: "Deceptive zero gradient",
        },
        detail: {
          ar: "عند سرج تدرج صفر كقاع تمامًا فيخدع نزولًا حتميًا فيتوقف أو يزحف ببطء مؤلم.",
          en: "At a saddle gradient is zero exactly like a valley, fooling deterministic descent into stopping or painful crawling.",
        },
        examples: ["grad=0", "flat pass"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "علوق (Stuck)",
          en: "Stuck",
        },
        role: {
          ar: "خسارة ثابتة طويلًا",
          en: "Loss flat for long",
        },
        detail: {
          ar: "هضبة خسارة ثابتة طويلًا علامة سرج أو تهيئة ميتة غالبًا، لا قاع محلي رديء نادر.",
          en: "Long flat loss plateau usually signals saddle or dead initialization, not a rare poor local valley.",
        },
        examples: ["flat loss", "stuck"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "ضجيج يكسر تماثلًا (Noise Breaks Symmetry)",
          en: "Noise breaks symmetry",
        },
        role: {
          ar: "هز يجد اتجاه هبوط",
          en: "Shake finds downhill",
        },
        detail: {
          ar: "ضجيج دفعات صغيرة يهز مسارًا فيولد مركبة في اتجاه انحناء سالب نازل لم يكن موجودًا.",
          en: "Mini-batch noise shakes the path generating a component in negative-curvature downhill direction that did not exist.",
        },
        examples: ["noise shake", "downhill found"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "هروب متسارع (Accelerating Escape)",
          en: "Accelerating escape",
        },
        role: {
          ar: "ميل يشتد وخسارة تهبط",
          en: "Slope steepens, loss plunges",
        },
        detail: {
          ar: "مركبة هروب تنمو وميل يشتد وخسارة تهبط بسرعة متزايدة نحو وادٍ أعمق، ضجيج آلية هروب لا عيب.",
          en: "Escape component grows, slope steepens, loss plunges acceleratingly toward a deeper valley; noise is escape mechanism, not flaw.",
        },
        examples: ["escaping", "loss ↓↓"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ممر سرجي (Saddle Pass)",
          en: "1 · Saddle pass",
        },
        body: {
          ar: "عند سرج تدرج صفر كقاع تمامًا فيخدع نزولًا حتميًا فيتوقف أو يزحف ببطء مؤلم.",
          en: "At a saddle gradient is zero exactly like a valley, fooling deterministic descent into stopping or painful crawling.",
        },
        nodeIndex: 0,
        payload: "saddle grad=0",
      },
      {
        title: {
          ar: "2 · علوق (Stuck)",
          en: "2 · Stuck",
        },
        body: {
          ar: "هضبة خسارة ثابتة طويلًا علامة سرج أو تهيئة ميتة غالبًا، لا قاع محلي رديء نادر.",
          en: "Long flat loss plateau usually signals saddle or dead initialization, not a rare poor local valley.",
        },
        nodeIndex: 1,
        payload: "stuck flat",
      },
      {
        title: {
          ar: "3 · ضجيج يكسر تماثلًا (Noise Breaks Symmetry)",
          en: "3 · Noise breaks symmetry",
        },
        body: {
          ar: "ضجيج دفعات صغيرة يهز مسارًا فيولد مركبة في اتجاه انحناء سالب نازل لم يكن موجودًا.",
          en: "Mini-batch noise shakes the path generating a component in negative-curvature downhill direction that did not exist.",
        },
        nodeIndex: 2,
        payload: "noise shakes",
      },
      {
        title: {
          ar: "4 · هروب متسارع (Accelerating Escape)",
          en: "4 · Accelerating escape",
        },
        body: {
          ar: "مركبة هروب تنمو وميل يشتد وخسارة تهبط بسرعة متزايدة نحو وادٍ أعمق، ضجيج آلية هروب لا عيب.",
          en: "Escape component grows, slope steepens, loss plunges acceleratingly toward a deeper valley; noise is escape mechanism, not flaw.",
        },
        nodeIndex: 3,
        payload: "escaping ✓",
      },
    ],
  },
  "optimization-math/hyperparameter-search-grid-random-bayesian": {
    title: {
      ar: "محاكاة: بحث عشوائي يغطي حاسمًا (Random Search Covers the Crucial)",
      en: "Simulation: random search covers the crucial",
    },
    intro: {
      ar: "قارن بحثين بميزانية واحدة: شبكة تكرر قيم معامل حاسم عبر بعد غير مهم، وعشوائي يجرب قيمة حاسمة جديدة كل تجربة فيقترب من مثل أعلى.",
      en: "Compare two searches at one budget: grid repeats crucial-parameter values across an unimportant dimension, random tries a new crucial value each trial approaching a higher optimum.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "معامل حاسم (Crucial Parameter)",
          en: "Crucial parameter",
        },
        role: {
          ar: "أداء حساس له بشدة",
          en: "Performance highly sensitive to it",
        },
        detail: {
          ar: "معامل واحد كمعامل تعلم يقرر أداءً تقريبًا، وآخر شبه غير مهم يهدر بحثًا إن عومل بالتساوي.",
          en: "One parameter like learning rate nearly decides performance; another nearly unimportant wastes search if treated equally.",
        },
        examples: ["crucial x", "minor y"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "شبكة تكرر (Grid Repeats)",
          en: "Grid repeats",
        },
        role: {
          ar: "قيم حاسمة معدودة مكررة",
          en: "Few crucial values repeated",
        },
        detail: {
          ar: "شبكة عشر قيم لكل معامل مئة تجربة لكن عشر قيم حاسمة مميزة فقط مكررة عبر بعد غير مهم.",
          en: "Ten-by-ten grid is a hundred trials but only ten distinct crucial values repeated across an unimportant dimension.",
        },
        examples: ["100 trials", "10 distinct"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "عشوائي يغطي (Random Covers)",
          en: "Random covers",
        },
        role: {
          ar: "قيمة حاسمة جديدة كل تجربة",
          en: "New crucial value each trial",
        },
        detail: {
          ar: "عشوائي مئة تجربة يجرب مئة قيمة حاسمة مميزة فيغطي محورًا حاسمًا كثيفًا بميزانية نفسها.",
          en: "Random hundred trials tries a hundred distinct crucial values covering the crucial axis densely at the same budget.",
        },
        examples: ["100 trials", "100 distinct"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "أداء أفضل (Better Performance)",
          en: "Better performance",
        },
        role: {
          ar: "اقتراب أقرب من مثل خفي",
          en: "Closer approach to hidden optimum",
        },
        detail: {
          ar: "تغطية حاسمة أكثف تعني اقترابًا أقرب من قيمة مثلى خفية وأداء تحقق أفضل غالبًا.",
          en: "Denser crucial coverage means closer approach to a hidden optimum value and usually better validation performance.",
        },
        examples: ["closer optimum", "better validation"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معامل حاسم (Crucial Parameter)",
          en: "1 · Crucial parameter",
        },
        body: {
          ar: "معامل واحد كمعامل تعلم يقرر أداءً تقريبًا، وآخر شبه غير مهم يهدر بحثًا إن عومل بالتساوي.",
          en: "One parameter like learning rate nearly decides performance; another nearly unimportant wastes search if treated equally.",
        },
        nodeIndex: 0,
        payload: "crucial param",
      },
      {
        title: {
          ar: "2 · شبكة تكرر (Grid Repeats)",
          en: "2 · Grid repeats",
        },
        body: {
          ar: "شبكة عشر قيم لكل معامل مئة تجربة لكن عشر قيم حاسمة مميزة فقط مكررة عبر بعد غير مهم.",
          en: "Ten-by-ten grid is a hundred trials but only ten distinct crucial values repeated across an unimportant dimension.",
        },
        nodeIndex: 1,
        payload: "grid repeats",
      },
      {
        title: {
          ar: "3 · عشوائي يغطي (Random Covers)",
          en: "3 · Random covers",
        },
        body: {
          ar: "عشوائي مئة تجربة يجرب مئة قيمة حاسمة مميزة فيغطي محورًا حاسمًا كثيفًا بميزانية نفسها.",
          en: "Random hundred trials tries a hundred distinct crucial values covering the crucial axis densely at the same budget.",
        },
        nodeIndex: 2,
        payload: "random covers",
      },
      {
        title: {
          ar: "4 · أداء أفضل (Better Performance)",
          en: "4 · Better performance",
        },
        body: {
          ar: "تغطية حاسمة أكثف تعني اقترابًا أقرب من قيمة مثلى خفية وأداء تحقق أفضل غالبًا.",
          en: "Denser crucial coverage means closer approach to a hidden optimum value and usually better validation performance.",
        },
        nodeIndex: 3,
        payload: "better ✓",
      },
    ],
  },
};
