import type { LessonInteractive } from "@/data/lesson-interactives";

/** تفاعلات كورس البحث العلمي في الذكاء الاصطناعي — AI research lesson interactives. */
export const aiResearchLessonInteractives: Record<string, LessonInteractive> = {
  "ai-research/what-is-ai-research-research-loop": {
    title: {
      ar: "محاكاة: حلقة البحث (Research Loop Simulation)",
      en: "Simulation: the research loop",
    },
    intro: {
      ar: "شغّل الحلقة وتابع سؤالًا عربيًا من الفضول إلى النشر: سؤال، أدبيات، فرضية، تجربة عادلة، تحليل بعدم يقين، كتابة تولد سؤالًا جديدًا.",
      en: "Play the loop and follow an Arabic question from curiosity to publication: question, literature, hypothesis, fair experiment, analysis with uncertainty, writing that spawns a new question.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "سؤال (Question)", en: "Question" },
        role: {
          ar: "فضول يصبح سؤالًا قابلًا للقياس",
          en: "Curiosity becomes a measurable question",
        },
        detail: {
          ar: "هل يفهم النموذج اللهجات أسوأ من الفصحى؟ سؤال محدد بمتغير ومقارنة ومقياس، لا رأي عام.",
          en: "Does the model understand dialects worse than MSA? A specific question with variable, comparison, and metric, not a general opinion.",
        },
        examples: ["dialects vs MSA", "measurable"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "أدبيات (Literature)", en: "Literature" },
        role: {
          ar: "ماذا يعرف العالم قبلك؟",
          en: "What does the world already know?",
        },
        detail: {
          ar: "خريطة محاور وجدول مقارنة يكشفان فجوة: لا مقارنة موحدة عبر لهجات متعددة بعد.",
          en: "A theme map and comparison table reveal a gap: no unified comparison across multiple dialects yet.",
        },
        examples: ["themes", "gap"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "فرضية (Hypothesis)", en: "Hypothesis" },
        role: {
          ar: "إجابة مقترحة قابلة للدحض",
          en: "A proposed answer that can be refuted",
        },
        detail: {
          ar: "الدقة على اللهجات أقل بعشر نقاط على الأقل، وفرضية صفرية تقول لا فرق حقيقي.",
          en: "Dialect accuracy is at least ten points lower, with a null hypothesis of no real difference.",
        },
        examples: ["10 points", "null"],
        hue: 195,
      },
      {
        id: "node-4",
        label: { ar: "تجربة (Experiment)", en: "Experiment" },
        role: {
          ar: "اختبار عادل ضد خط أساس قوي",
          en: "A fair test against a strong baseline",
        },
        detail: {
          ar: "نفس النموذج والبيانات المتوازنة عبر الأنواع، خمس بذور، واستئصال يكشف صانع الفرق.",
          en: "Same model and balanced data across varieties, five seeds, ablation revealing the difference-maker.",
        },
        examples: ["baseline", "5 seeds"],
        hue: 165,
      },
      {
        id: "node-5",
        label: {
          ar: "تحليل وكتابة (Analysis & Writing)",
          en: "Analysis & writing",
        },
        role: {
          ar: "رقم بعدم يقين ثم ورقة تنقد",
          en: "A number with uncertainty, then a critiqued paper",
        },
        detail: {
          ar: "فرق مع فترة ثقة وحدود معلنة يتحول ورقة وملصقًا، وملاحظات القراء تولد سؤال الحلقة التالية.",
          en: "A difference with confidence interval and declared limits becomes a paper and poster; reader notes spawn the next loop's question.",
        },
        examples: ["95% CI", "limits"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سؤال (Question)", en: "1 · Question" },
        body: {
          ar: "هل يفهم النموذج اللهجات أسوأ من الفصحى؟ سؤال محدد بمتغير ومقارنة ومقياس، لا رأي عام.",
          en: "Does the model understand dialects worse than MSA? A specific question with variable, comparison, and metric, not a general opinion.",
        },
        nodeIndex: 0,
        payload: "question?",
      },
      {
        title: { ar: "2 · أدبيات (Literature)", en: "2 · Literature" },
        body: {
          ar: "خريطة محاور وجدول مقارنة يكشفان فجوة: لا مقارنة موحدة عبر لهجات متعددة بعد.",
          en: "A theme map and comparison table reveal a gap: no unified comparison across multiple dialects yet.",
        },
        nodeIndex: 1,
        payload: "gap found",
      },
      {
        title: { ar: "3 · فرضية (Hypothesis)", en: "3 · Hypothesis" },
        body: {
          ar: "الدقة على اللهجات أقل بعشر نقاط على الأقل، وفرضية صفرية تقول لا فرق حقيقي.",
          en: "Dialect accuracy is at least ten points lower, with a null hypothesis of no real difference.",
        },
        nodeIndex: 2,
        payload: "hypothesis",
      },
      {
        title: { ar: "4 · تجربة (Experiment)", en: "4 · Experiment" },
        body: {
          ar: "نفس النموذج والبيانات المتوازنة عبر الأنواع، خمس بذور، واستئصال يكشف صانع الفرق.",
          en: "Same model and balanced data across varieties, five seeds, ablation revealing the difference-maker.",
        },
        nodeIndex: 3,
        payload: "fair test",
      },
      {
        title: {
          ar: "5 · تحليل وكتابة (Analysis & Writing)",
          en: "5 · Analysis & writing",
        },
        body: {
          ar: "فرق مع فترة ثقة وحدود معلنة يتحول ورقة وملصقًا، وملاحظات القراء تولد سؤال الحلقة التالية.",
          en: "A difference with confidence interval and declared limits becomes a paper and poster; reader notes spawn the next loop's question.",
        },
        nodeIndex: 4,
        payload: "publish -> new question",
      },
    ],
  },
  "ai-research/reading-papers-three-pass-method": {
    title: {
      ar: "محاكاة: مرورات قراءة ورقة (Three-Pass Reading)",
      en: "Simulation: three-pass paper reading",
    },
    intro: {
      ar: "تابع ورقة مؤسسة عبر ثلاث جولات: مسح عشر دقائق لقرار، فهم ساعة للبنية والحجج، وإعادة بناء نقدية للأوراق التي ستبني عليها.",
      en: "Follow a founding paper through three rounds: a ten-minute scan to decide, an hour understanding structure and arguments, and critical reconstruction for papers you will build on.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "مرور أول (First Pass)", en: "First pass" },
        role: {
          ar: "مسح وقرار في عشر دقائق",
          en: "Scan and decide in ten minutes",
        },
        detail: {
          ar: "عنوان وملخص ومقدمة وعناوين وخاتمة تجيب الأسئلة الخمسة: نوع وسياق وافتراضات ومساهمة ووضوح.",
          en: "Title, abstract, introduction, headings, and conclusion answer five questions: type, context, assumptions, contribution, clarity.",
        },
        examples: ["10 min", "5 questions"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "مرور ثانٍ (Second Pass)", en: "Second pass" },
        role: {
          ar: "بنية وحجج ورسوم دون إثباتات",
          en: "Structure, arguments, figures, no proofs",
        },
        detail: {
          ar: "قراءة كاملة تتجاوز الرياضيات الثقيلة وتركز على جداول ورسوم وأشرطة خطأ ومراجع لاحقة.",
          en: "Full reading skipping heavy math, focusing on tables, figures, error bars, and later references.",
        },
        examples: ["~1 hour", "figures"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "ملخص الحلقة (Loop Summary)", en: "Loop summary" },
        role: {
          ar: "ستة أسطر تحفظ القراءة",
          en: "Six lines preserving the reading",
        },
        detail: {
          ar: "سؤال ومعروف وفرضية وتجربة ونتيجة وما لا تثبته الورقة، مكتوبة في جلسة القراءة نفسها.",
          en: "Question, prior knowledge, hypothesis, experiment, result, and what it does not prove, written in the same session.",
        },
        examples: ["6 lines", "notebook"],
        hue: 195,
      },
      {
        id: "node-4",
        label: { ar: "مرور ثالث (Third Pass)", en: "Third pass" },
        role: {
          ar: "إعادة بناء افتراضية نقدية",
          en: "Critical virtual re-implementation",
        },
        detail: {
          ar: "تتخيل أنك المؤلف وتعيد اشتقاق النتائج فتكتشف افتراضات خفية ونقاط ضعف وابتكارًا حقيقيًا.",
          en: "Imagine you are the author and re-derive results, discovering hidden assumptions, weaknesses, and true innovation.",
        },
        examples: ["hours-days", "core papers"],
        hue: 165,
      },
      {
        id: "node-5",
        label: { ar: "أسئلة جديدة (New Questions)", en: "New questions" },
        role: { ar: "قراءة تولد بحثًا", en: "Reading generates research" },
        detail: {
          ar: "أفكار تجارب وفجوات من ملخصك تصبح أسئلة مشروعك التالي وخريطة أدبياتك.",
          en: "Experiment ideas and gaps from your summary become your next project's questions and literature map.",
        },
        examples: ["ideas", "gap"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مرور أول (First Pass)", en: "1 · First pass" },
        body: {
          ar: "عنوان وملخص ومقدمة وعناوين وخاتمة تجيب الأسئلة الخمسة: نوع وسياق وافتراضات ومساهمة ووضوح.",
          en: "Title, abstract, introduction, headings, and conclusion answer five questions: type, context, assumptions, contribution, clarity.",
        },
        nodeIndex: 0,
        payload: "decide",
      },
      {
        title: { ar: "2 · مرور ثانٍ (Second Pass)", en: "2 · Second pass" },
        body: {
          ar: "قراءة كاملة تتجاوز الرياضيات الثقيلة وتركز على جداول ورسوم وأشرطة خطأ ومراجع لاحقة.",
          en: "Full reading skipping heavy math, focusing on tables, figures, error bars, and later references.",
        },
        nodeIndex: 1,
        payload: "understand",
      },
      {
        title: { ar: "3 · ملخص الحلقة (Loop Summary)", en: "3 · Loop summary" },
        body: {
          ar: "سؤال ومعروف وفرضية وتجربة ونتيجة وما لا تثبته الورقة، مكتوبة في جلسة القراءة نفسها.",
          en: "Question, prior knowledge, hypothesis, experiment, result, and what it does not prove, written in the same session.",
        },
        nodeIndex: 2,
        payload: "summarize",
      },
      {
        title: { ar: "4 · مرور ثالث (Third Pass)", en: "4 · Third pass" },
        body: {
          ar: "تتخيل أنك المؤلف وتعيد اشتقاق النتائج فتكتشف افتراضات خفية ونقاط ضعف وابتكارًا حقيقيًا.",
          en: "Imagine you are the author and re-derive results, discovering hidden assumptions, weaknesses, and true innovation.",
        },
        nodeIndex: 3,
        payload: "reconstruct",
      },
      {
        title: {
          ar: "5 · أسئلة جديدة (New Questions)",
          en: "5 · New questions",
        },
        body: {
          ar: "أفكار تجارب وفجوات من ملخصك تصبح أسئلة مشروعك التالي وخريطة أدبياتك.",
          en: "Experiment ideas and gaps from your summary become your next project's questions and literature map.",
        },
        nodeIndex: 4,
        payload: "next research",
      },
    ],
  },
  "ai-research/baselines-ablations-experiment-design": {
    title: {
      ar: "محاكاة: تصميم تجربة عادلة (Fair Experiment Design)",
      en: "Simulation: fair experiment design",
    },
    intro: {
      ar: "صمم تجربة تقتل التفسيرات البديلة: خط أساس قوي، ضبط متماثل، استئصال مكوّن واحد كل مرة، وكلفة معلنة بجانب الدقة.",
      en: "Design an experiment killing alternative explanations: strong baseline, equal tuning, one-component-at-a-time ablation, declared cost beside accuracy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "خط أساس قوي (Strong Baseline)", en: "Strong baseline" },
        role: {
          ar: "أقوى طريقة حديثة لا دمية قش",
          en: "Strongest recent method, not a strawman",
        },
        detail: {
          ar: "مقارنة بأفضل طريقة منشورة على بياناتك نفسها مضبوطة بجهد متماثل وبيانات موحدة.",
          en: "Compare against the best published method on your same data, tuned with equal effort on unified data.",
        },
        examples: ["recent", "equal tuning"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "ضبط مربكات (Confounders)", en: "Confounders" },
        role: {
          ar: "بيانات وكلفة وضبط متماثلة",
          en: "Identical data, cost, and tuning",
        },
        detail: {
          ar: "أي فرق باقٍ ينسب لفكرتك لا لبيانات أكثر أو ضبط أطول أو حساب أضعاف مخفي.",
          en: "Any remaining difference is credited to your idea, not more data, longer tuning, or hidden compute multiples.",
        },
        examples: ["same data", "declared cost"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "طريقة كاملة (Full Method)", en: "Full method" },
        role: { ar: "فكرتك بكل مكوناتها", en: "Your idea with all components" },
        detail: {
          ar: "نتيجة كاملة ببذور متعددة ومتوسط وفترة ثقة، لا أفضل تشغيل منتقى وحيد.",
          en: "Full result across seeds with mean and confidence interval, not one selected best run.",
        },
        examples: ["5 seeds", "95% CI"],
        hue: 195,
      },
      {
        id: "node-4",
        label: { ar: "استئصال (Ablation)", en: "Ablation" },
        role: {
          ar: "إزالة مكوّن واحد كل مرة",
          en: "Remove one component at a time",
        },
        detail: {
          ar: "بلا تشكيل تهبط الدقة كثيرًا فهو جوهري، وبلا بيانات إضافية قليلًا فمساهمتها محدودة.",
          en: "Without diacritics accuracy drops greatly, so essential; without extra data little, so limited contribution.",
        },
        examples: ["-diacritics", "-extra data"],
        hue: 165,
      },
      {
        id: "node-5",
        label: {
          ar: "استنتاج صادق (Honest Conclusion)",
          en: "Honest conclusion",
        },
        role: {
          ar: "صانع الفرق وحدوده معلنة",
          en: "Difference-maker and limits declared",
        },
        detail: {
          ar: "جملة بأرقام: مكوّن صنع معظم التحسن، وآخر حذف تبسيطًا، وحدود نطاق صريحة.",
          en: "One sentence with numbers: a component made most of the gain, another was deleted for simplicity, explicit scope limits.",
        },
        examples: ["effect size", "limits"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خط أساس قوي (Strong Baseline)",
          en: "1 · Strong baseline",
        },
        body: {
          ar: "مقارنة بأفضل طريقة منشورة على بياناتك نفسها مضبوطة بجهد متماثل وبيانات موحدة.",
          en: "Compare against the best published method on your same data, tuned with equal effort on unified data.",
        },
        nodeIndex: 0,
        payload: "fair baseline",
      },
      {
        title: { ar: "2 · ضبط مربكات (Confounders)", en: "2 · Confounders" },
        body: {
          ar: "أي فرق باقٍ ينسب لفكرتك لا لبيانات أكثر أو ضبط أطول أو حساب أضعاف مخفي.",
          en: "Any remaining difference is credited to your idea, not more data, longer tuning, or hidden compute multiples.",
        },
        nodeIndex: 1,
        payload: "controlled",
      },
      {
        title: { ar: "3 · طريقة كاملة (Full Method)", en: "3 · Full method" },
        body: {
          ar: "نتيجة كاملة ببذور متعددة ومتوسط وفترة ثقة، لا أفضل تشغيل منتقى وحيد.",
          en: "Full result across seeds with mean and confidence interval, not one selected best run.",
        },
        nodeIndex: 2,
        payload: "full result",
      },
      {
        title: { ar: "4 · استئصال (Ablation)", en: "4 · Ablation" },
        body: {
          ar: "بلا تشكيل تهبط الدقة كثيرًا فهو جوهري، وبلا بيانات إضافية قليلًا فمساهمتها محدودة.",
          en: "Without diacritics accuracy drops greatly, so essential; without extra data little, so limited contribution.",
        },
        nodeIndex: 3,
        payload: "contributions",
      },
      {
        title: {
          ar: "5 · استنتاج صادق (Honest Conclusion)",
          en: "5 · Honest conclusion",
        },
        body: {
          ar: "جملة بأرقام: مكوّن صنع معظم التحسن، وآخر حذف تبسيطًا، وحدود نطاق صريحة.",
          en: "One sentence with numbers: a component made most of the gain, another was deleted for simplicity, explicit scope limits.",
        },
        nodeIndex: 4,
        payload: "conclusion",
      },
    ],
  },
  "ai-research/statistics-seeds-confidence-significance": {
    title: {
      ar: "محاكاة: بذور وفترات ثقة (Seeds & Confidence)",
      en: "Simulation: seeds and confidence",
    },
    intro: {
      ar: "تابع فرق نقطتين من تشغيل محظوظ واحد إلى حكم إحصائي: بذور متعددة ومتوسط وانحراف وفترة ثقة وحجم أثر وأهمية عملية.",
      en: "Follow a two-point gap from one lucky run to a statistical judgment: multiple seeds, mean, deviation, confidence interval, effect size, and practical importance.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "تشغيل واحد (One Run)", en: "One run" },
        role: { ar: "عينة حظ لا حكم", en: "A luck sample, not a judgment" },
        detail: {
          ar: "89 مقابل 87 ببذرة واحدة قد يقارن حظ بذرتين لا جودة طريقتين.",
          en: "89 versus 87 on one seed may compare two seeds' luck, not two methods' quality.",
        },
        examples: ["seed 42", "no verdict"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "بذور متعددة (Many Seeds)", en: "Many seeds" },
        role: {
          ar: "تكرار يكشف التوزيع",
          en: "Repetition reveals the distribution",
        },
        detail: {
          ar: "خمس بذور لكل طريقة بنفس البذور لمقارنة مزدوجة أقوى وانتشار ظاهر.",
          en: "Five seeds per method with the same seeds for stronger paired comparison and visible spread.",
        },
        examples: ["5 seeds", "paired"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "متوسط وانحراف (Mean & SD)", en: "Mean & SD" },
        role: {
          ar: "مركز واستقرار النتائج",
          en: "Center and stability of results",
        },
        detail: {
          ar: "متوسط أعلى بانحراف صغير طريقة مستقرة، وانحراف كبير تقلب يصعب الوثوق به.",
          en: "Higher mean with small deviation is a stable method; large deviation is hard-to-trust volatility.",
        },
        examples: ["mean", "sd"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "فترة ثقة (Confidence Interval)",
          en: "Confidence interval",
        },
        role: {
          ar: "عدم يقين التقدير ظاهر",
          en: "Estimate uncertainty made visible",
        },
        detail: {
          ar: "فترتا ثقة شبه منفصلتين وفرق نقطتين: فرق مرجح الحقيقة لا ضجيج بذرة.",
          en: "Nearly separate intervals and a two-point gap: a likely real difference, not seed noise.",
        },
        examples: ["95% CI", "2 points"],
        hue: 165,
      },
      {
        id: "node-5",
        label: {
          ar: "أهمية عملية (Practical Importance)",
          en: "Practical importance",
        },
        role: {
          ar: "دلالة لا تعني أهمية دائمًا",
          en: "Significance does not always mean importance",
        },
        detail: {
          ar: "حجم أثر وكلفة وسياق استخدام يحكمان قرار الاعتماد لا قيمة p وحدها.",
          en: "Effect size, cost, and use context judge adoption, not the p-value alone.",
        },
        examples: ["effect size", "cost"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تشغيل واحد (One Run)", en: "1 · One run" },
        body: {
          ar: "89 مقابل 87 ببذرة واحدة قد يقارن حظ بذرتين لا جودة طريقتين.",
          en: "89 versus 87 on one seed may compare two seeds' luck, not two methods' quality.",
        },
        nodeIndex: 0,
        payload: "luck?",
      },
      {
        title: { ar: "2 · بذور متعددة (Many Seeds)", en: "2 · Many seeds" },
        body: {
          ar: "خمس بذور لكل طريقة بنفس البذور لمقارنة مزدوجة أقوى وانتشار ظاهر.",
          en: "Five seeds per method with the same seeds for stronger paired comparison and visible spread.",
        },
        nodeIndex: 1,
        payload: "distribution",
      },
      {
        title: { ar: "3 · متوسط وانحراف (Mean & SD)", en: "3 · Mean & SD" },
        body: {
          ar: "متوسط أعلى بانحراف صغير طريقة مستقرة، وانحراف كبير تقلب يصعب الوثوق به.",
          en: "Higher mean with small deviation is a stable method; large deviation is hard-to-trust volatility.",
        },
        nodeIndex: 2,
        payload: "stability",
      },
      {
        title: {
          ar: "4 · فترة ثقة (Confidence Interval)",
          en: "4 · Confidence interval",
        },
        body: {
          ar: "فترتا ثقة شبه منفصلتين وفرق نقطتين: فرق مرجح الحقيقة لا ضجيج بذرة.",
          en: "Nearly separate intervals and a two-point gap: a likely real difference, not seed noise.",
        },
        nodeIndex: 3,
        payload: "likely real",
      },
      {
        title: {
          ar: "5 · أهمية عملية (Practical Importance)",
          en: "5 · Practical importance",
        },
        body: {
          ar: "حجم أثر وكلفة وسياق استخدام يحكمان قرار الاعتماد لا قيمة p وحدها.",
          en: "Effect size, cost, and use context judge adoption, not the p-value alone.",
        },
        nodeIndex: 4,
        payload: "decision",
      },
    ],
  },
  "ai-research/reproducibility-code-release": {
    title: {
      ar: "محاكاة: إصدار قابل لإعادة الإنتاج (Reproducible Release)",
      en: "Simulation: reproducible release",
    },
    intro: {
      ar: "من رقم في ورقة إلى تحقق غريب كامل: بذور وبيئة مثبتة، أمر واحد يعيد الجدول الرئيس، تراخيص وحدود واختبار نسخ نظيف.",
      en: "From a paper number to full stranger verification: fixed seeds and environment, one command reproducing the main table, licenses, limits, and a fresh-clone test.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "بذور مثبتة (Fixed Seeds)", en: "Fixed seeds" },
        role: {
          ar: "كل رقم له بذرة تستدعى",
          en: "Every number has an invocable seed",
        },
        detail: {
          ar: "تشغيلان بنفس البذرة يعطيان الرقم نفسه، وبذرة مختلفة توزع النتائج بمتوسط وفترة ثقة.",
          en: "Two runs with the same seed give the same number; different seeds distribute results with mean and interval.",
        },
        examples: ["seed 42", "rerun"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "بيئة موثقة (Environment)", en: "Environment" },
        role: {
          ar: "إصدارات وعتاد بجانب النتيجة",
          en: "Versions and hardware beside results",
        },
        detail: {
          ar: "ملف بيئة بإصدارات دقيقة ووصف عتاد وزمن تشغيل لكل تجربة رئيسة.",
          en: "An environment file with exact versions plus hardware and runtime description per main experiment.",
        },
        examples: ["requirements", "GPU time"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "أمر واحد (One Command)", en: "One command" },
        role: {
          ar: "يعيد جدول النتائج الرئيس",
          en: "Reproduces the main results table",
        },
        detail: {
          ar: "README بأمر تثبيت وتشغيل واحد ونتائج متوقعة وكلفة، لقارئ غريب كفء.",
          en: "README with one install-and-run command, expected results and cost, for a competent stranger.",
        },
        examples: ["README", "main table"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "تراخيص وحدود (Licenses & Limits)",
          en: "Licenses & limits",
        },
        role: {
          ar: "استخدام قانوني وحدود صريحة",
          en: "Legal use and explicit limits",
        },
        detail: {
          ar: "ترخيص كود وبيانات وبطاقة نموذج باستخدمات مقصودة ومحظورة وفشل معروف.",
          en: "Code and data licenses plus a model card with intended and prohibited uses and known failures.",
        },
        examples: ["MIT", "model card"],
        hue: 165,
      },
      {
        id: "node-5",
        label: { ar: "اختبار الغريب (Stranger Test)", en: "Stranger test" },
        role: {
          ar: "نسخ نظيف وREADME حرفيًا",
          en: "Fresh clone, README literally",
        },
        detail: {
          ar: "كل تعثر عندك يصلح قبل مئة قارئ؛ إصدار يجتازه غريب عملة ثقة المجتمع.",
          en: "Every stumble of yours is fixed before a hundred readers; a release passing a stranger is community trust currency.",
        },
        examples: ["fresh clone", "checklist"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: { ar: "1 · بذور مثبتة (Fixed Seeds)", en: "1 · Fixed seeds" },
        body: {
          ar: "تشغيلان بنفس البذرة يعطيان الرقم نفسه، وبذرة مختلفة توزع النتائج بمتوسط وفترة ثقة.",
          en: "Two runs with the same seed give the same number; different seeds distribute results with mean and interval.",
        },
        nodeIndex: 0,
        payload: "same number",
      },
      {
        title: { ar: "2 · بيئة موثقة (Environment)", en: "2 · Environment" },
        body: {
          ar: "ملف بيئة بإصدارات دقيقة ووصف عتاد وزمن تشغيل لكل تجربة رئيسة.",
          en: "An environment file with exact versions plus hardware and runtime description per main experiment.",
        },
        nodeIndex: 1,
        payload: "documented",
      },
      {
        title: { ar: "3 · أمر واحد (One Command)", en: "3 · One command" },
        body: {
          ar: "README بأمر تثبيت وتشغيل واحد ونتائج متوقعة وكلفة، لقارئ غريب كفء.",
          en: "README with one install-and-run command, expected results and cost, for a competent stranger.",
        },
        nodeIndex: 2,
        payload: "one command",
      },
      {
        title: {
          ar: "4 · تراخيص وحدود (Licenses & Limits)",
          en: "4 · Licenses & limits",
        },
        body: {
          ar: "ترخيص كود وبيانات وبطاقة نموذج باستخدمات مقصودة ومحظورة وفشل معروف.",
          en: "Code and data licenses plus a model card with intended and prohibited uses and known failures.",
        },
        nodeIndex: 3,
        payload: "legal & honest",
      },
      {
        title: {
          ar: "5 · اختبار الغريب (Stranger Test)",
          en: "5 · Stranger test",
        },
        body: {
          ar: "كل تعثر عندك يصلح قبل مئة قارئ؛ إصدار يجتازه غريب عملة ثقة المجتمع.",
          en: "Every stumble of yours is fixed before a hundred readers; a release passing a stranger is community trust currency.",
        },
        nodeIndex: 4,
        payload: "verified",
      },
    ],
  },
  "ai-research/submitting-peer-review-rebuttal": {
    title: {
      ar: "محاكاة: تقديم وتحكيم ورد (Submit, Review, Rebut)",
      en: "Simulation: submit, review, rebut",
    },
    intro: {
      ar: "رحلة ورقة من اختيار جهة مناسبة إلى قرار: تقديم منضبط، تحكيم أقران، تصنيف ملاحظات، ورد مهني بدليل يحول نقدًا إلى قوة.",
      en: "A paper's journey from fitting venue to decision: disciplined submission, peer review, note classification, and a professional evidence rebuttal turning critique into strength.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "اختيار جهة (Venue Choice)", en: "Venue choice" },
        role: { ar: "ملاءمة لا بريق اسم", en: "Fit, not name glamour" },
        detail: {
          ar: "ورشة عربية متخصصة لعمل ناشئ أو مؤتمر لغة رئيس لعمل ناضج، بمعايير مكتوبة موزونة.",
          en: "A specialized Arabic workshop for emerging work or a main language conference for mature work, by written weighted criteria.",
        },
        examples: ["fit", "audience"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "تقديم منضبط (Submission)", en: "Submission" },
        role: {
          ar: "تنسيق وإخفاء هوية ومواد تكميلية",
          en: "Format, anonymization, supplementary",
        },
        detail: {
          ar: "خطة عكسية من موعد صارم، كود وإقرارات أخلاقيات، وجهة محكمة واحدة في كل مرة.",
          en: "Backward plan from a strict deadline, code and ethics declarations, one reviewed venue at a time.",
        },
        examples: ["deadline", "anonymous"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "تحكيم أقران (Peer Review)", en: "Peer review" },
        role: {
          ar: "خبراء يفحصون مساهمة ودليلًا",
          en: "Experts examine contribution and evidence",
        },
        detail: {
          ar: "جدة وأهمية وعدالة مقارنة وإحصاء ووضوح وحدود، من محكمين متطوعين مشغولين.",
          en: "Novelty, importance, comparison fairness, statistics, clarity, and limits, from busy volunteer reviewers.",
        },
        examples: ["novelty", "evidence"],
        hue: 195,
      },
      {
        id: "node-4",
        label: { ar: "تصنيف ملاحظات (Classify Notes)", en: "Classify notes" },
        role: {
          ar: "خطأ وسوء فهم وطلب واعتراض",
          en: "Error, misunderstanding, request, objection",
        },
        detail: {
          ar: "بعد تهدئة انفعال: أصلح خطأ، أوضح غموضًا، أنفذ أعلى قيمة، وأرد على جوهر بدليل.",
          en: "After emotions settle: fix errors, clarify ambiguity, run highest-value requests, answer substance with evidence.",
        },
        examples: ["fix", "clarify"],
        hue: 165,
      },
      {
        id: "node-5",
        label: {
          ar: "رد وقرار (Rebuttal & Decision)",
          en: "Rebuttal & decision",
        },
        role: {
          ar: "نقطة نقطة بدليل وتعديلات",
          en: "Point by point with evidence and changes",
        },
        detail: {
          ar: "شكر محدد وأرقام جديدة ومواضع تعديل واعتراف حدود؛ قبول أو رفض خريطة تحسين.",
          en: "Specific thanks, new numbers, change locations, admitted limits; acceptance or rejection as an improvement map.",
        },
        examples: ["evidence", "limits"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: { ar: "1 · اختيار جهة (Venue Choice)", en: "1 · Venue choice" },
        body: {
          ar: "ورشة عربية متخصصة لعمل ناشئ أو مؤتمر لغة رئيس لعمل ناضج، بمعايير مكتوبة موزونة.",
          en: "A specialized Arabic workshop for emerging work or a main language conference for mature work, by written weighted criteria.",
        },
        nodeIndex: 0,
        payload: "venue",
      },
      {
        title: { ar: "2 · تقديم منضبط (Submission)", en: "2 · Submission" },
        body: {
          ar: "خطة عكسية من موعد صارم، كود وإقرارات أخلاقيات، وجهة محكمة واحدة في كل مرة.",
          en: "Backward plan from a strict deadline, code and ethics declarations, one reviewed venue at a time.",
        },
        nodeIndex: 1,
        payload: "submitted",
      },
      {
        title: { ar: "3 · تحكيم أقران (Peer Review)", en: "3 · Peer review" },
        body: {
          ar: "جدة وأهمية وعدالة مقارنة وإحصاء ووضوح وحدود، من محكمين متطوعين مشغولين.",
          en: "Novelty, importance, comparison fairness, statistics, clarity, and limits, from busy volunteer reviewers.",
        },
        nodeIndex: 2,
        payload: "reports",
      },
      {
        title: {
          ar: "4 · تصنيف ملاحظات (Classify Notes)",
          en: "4 · Classify notes",
        },
        body: {
          ar: "بعد تهدئة انفعال: أصلح خطأ، أوضح غموضًا، أنفذ أعلى قيمة، وأرد على جوهر بدليل.",
          en: "After emotions settle: fix errors, clarify ambiguity, run highest-value requests, answer substance with evidence.",
        },
        nodeIndex: 3,
        payload: "action plan",
      },
      {
        title: {
          ar: "5 · رد وقرار (Rebuttal & Decision)",
          en: "5 · Rebuttal & decision",
        },
        body: {
          ar: "شكر محدد وأرقام جديدة ومواضع تعديل واعتراف حدود؛ قبول أو رفض خريطة تحسين.",
          en: "Specific thanks, new numbers, change locations, admitted limits; acceptance or rejection as an improvement map.",
        },
        nodeIndex: 4,
        payload: "decision",
      },
    ],
  },
  "ai-research/capstone-mini-research-project": {
    title: {
      ar: "محاكاة: مشروع ختامي كامل (Capstone Journey)",
      en: "Simulation: complete capstone journey",
    },
    intro: {
      ar: "بحث صغير من سؤال إلى عرض: أدبيات وفجوة، تجربة عادلة، إحصاء بذور، كتابة وملصق، وسلّم مئة نقطة يكافئ عدالة وصدقًا.",
      en: "Mini research from question to presentation: literature and gap, fair experiment, seed statistics, writing and poster, and a 100-point rubric rewarding fairness and honesty.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "سؤال وفجوة (Question & Gap)", en: "Question & gap" },
        role: {
          ar: "أدبيات محاور وجدول مقارنة",
          en: "Thematic literature and comparison table",
        },
        detail: {
          ar: "سؤال ضيق مهم وفرضية قابلة للدحض ومعايير نجاح وفشل معلنة قبل التجربة.",
          en: "A narrow important question, falsifiable hypothesis, and success/failure criteria declared before the experiment.",
        },
        examples: ["gap", "criteria"],
        hue: 265,
      },
      {
        id: "node-2",
        label: { ar: "بيانات وأخلاقيات (Data & Ethics)", en: "Data & ethics" },
        role: {
          ar: "بطاقة وفحص وتقسيم نظيف",
          en: "Datasheet, check, clean splits",
        },
        detail: {
          ar: "موافقة وترخيص وخصوصية وفحص تسرب وتمثيل وغياب موثقة قبل تدريب.",
          en: "Consent, license, privacy, leakage check, and documented representation and absence before training.",
        },
        examples: ["datasheet", "leakage"],
        hue: 225,
      },
      {
        id: "node-3",
        label: { ar: "تجربة عادلة (Fair Experiment)", en: "Fair experiment" },
        role: {
          ar: "خطوط قوية واستئصال وشرائح",
          en: "Strong baselines, ablation, slices",
        },
        detail: {
          ar: "ضبط متماثل وكلفة معلنة ومقاييس تناسب أخطاء وتحليل لهجات وفئات.",
          en: "Equal tuning, declared cost, error-fitting metrics, and dialect and group slice analysis.",
        },
        examples: ["baselines", "ablation"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "إحصاء وكتابة (Statistics & Writing)",
          en: "Statistics & writing",
        },
        role: {
          ar: "بذور وفترات ثقة وورقة صغيرة",
          en: "Seeds, intervals, and a mini-paper",
        },
        detail: {
          ar: "متوسطات وحجم أثر وحدود صادقة وملخص خمس جمل وظيفية وملصق لقارئ واقف.",
          en: "Means, effect size, honest limits, five functional abstract sentences, and a standing-reader poster.",
        },
        examples: ["95% CI", "poster"],
        hue: 165,
      },
      {
        id: "node-5",
        label: {
          ar: "سلّم وخطوة تالية (Rubric & Next)",
          en: "Rubric & next step",
        },
        role: {
          ar: "مئة نقطة وورشة أو سؤال أعمق",
          en: "100 points and a workshop or deeper question",
        },
        detail: {
          ar: "عدالة وصدق لا اتجاه نتيجة؛ خطة تالية بمواعيد وعادة قراءة ومجتمع مساهم.",
          en: "Fairness and honesty, not result direction; a dated next plan, reading habit, and contributing community.",
        },
        examples: ["85+", "next step"],
        hue: 135,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سؤال وفجوة (Question & Gap)",
          en: "1 · Question & gap",
        },
        body: {
          ar: "سؤال ضيق مهم وفرضية قابلة للدحض ومعايير نجاح وفشل معلنة قبل التجربة.",
          en: "A narrow important question, falsifiable hypothesis, and success/failure criteria declared before the experiment.",
        },
        nodeIndex: 0,
        payload: "question",
      },
      {
        title: {
          ar: "2 · بيانات وأخلاقيات (Data & Ethics)",
          en: "2 · Data & ethics",
        },
        body: {
          ar: "موافقة وترخيص وخصوصية وفحص تسرب وتمثيل وغياب موثقة قبل تدريب.",
          en: "Consent, license, privacy, leakage check, and documented representation and absence before training.",
        },
        nodeIndex: 1,
        payload: "ethical data",
      },
      {
        title: {
          ar: "3 · تجربة عادلة (Fair Experiment)",
          en: "3 · Fair experiment",
        },
        body: {
          ar: "ضبط متماثل وكلفة معلنة ومقاييس تناسب أخطاء وتحليل لهجات وفئات.",
          en: "Equal tuning, declared cost, error-fitting metrics, and dialect and group slice analysis.",
        },
        nodeIndex: 2,
        payload: "fair test",
      },
      {
        title: {
          ar: "4 · إحصاء وكتابة (Statistics & Writing)",
          en: "4 · Statistics & writing",
        },
        body: {
          ar: "متوسطات وحجم أثر وحدود صادقة وملخص خمس جمل وظيفية وملصق لقارئ واقف.",
          en: "Means, effect size, honest limits, five functional abstract sentences, and a standing-reader poster.",
        },
        nodeIndex: 3,
        payload: "write-up",
      },
      {
        title: {
          ar: "5 · سلّم وخطوة تالية (Rubric & Next)",
          en: "5 · Rubric & next step",
        },
        body: {
          ar: "عدالة وصدق لا اتجاه نتيجة؛ خطة تالية بمواعيد وعادة قراءة ومجتمع مساهم.",
          en: "Fairness and honesty, not result direction; a dated next plan, reading habit, and contributing community.",
        },
        nodeIndex: 4,
        payload: "researcher",
      },
    ],
  },
};
