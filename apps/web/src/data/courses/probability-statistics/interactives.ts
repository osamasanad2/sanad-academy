import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for key Probability and Statistics lessons. */
export const probabilityLessonInteractives: Record<string, LessonInteractive> =
  {
    "probability-statistics/probability-statistics-from-zero": {
      title: {
        ar: "محاكاة: من تجربة عشوائية إلى احتمال (Random Experiment to Probability)",
        en: "Simulation: from random experiment to probability",
      },
      intro: {
        ar: "تتبّع رمية نرد من فضاء العينة إلى الحدث ثم العدّ فالاحتمال، وانقر كل عقدة.",
        en: "Follow a die roll from sample space to event, counting, and probability; click each node.",
      },
      layout: "flow",
      nodes: [
        {
          id: "experiment",
          label: { ar: "تجربة عشوائية (Experiment)", en: "Random experiment" },
          role: {
            ar: "نعرف الممكن لا الواقع",
            en: "Possible known, actual unknown",
          },
          detail: {
            ar: "رمي نرد عادل: الوجوه معروفة سلفًا والنتيجة الفعلية مجهولة قبل الرمي.",
            en: "Rolling a fair die: faces known in advance, actual result unknown before the roll.",
          },
          examples: ["die roll", "coin toss", "server latency"],
          hue: 265,
        },
        {
          id: "space",
          label: { ar: "فضاء العينة (Sample Space)", en: "Sample space" },
          role: { ar: "كل النتائج الممكنة", en: "All possible outcomes" },
          detail: {
            ar: "Ω = {1,2,3,4,5,6} ست نتائج متساوية الفرص لنرد عادل.",
            en: "Ω = {1,2,3,4,5,6}: six equally likely outcomes for a fair die.",
          },
          examples: ["Ω = {1..6}", "P(Ω) = 1"],
          hue: 220,
        },
        {
          id: "event",
          label: { ar: "حدث (Event)", en: "Event" },
          role: { ar: "مجموعة جزئية نهتم بها", en: "Subset we care about" },
          detail: {
            ar: "حدث «عدد زوجي» هو {2,4,6}: ثلاث نتائج ملائمة من ست.",
            en: "Event 'even' is {2,4,6}: three favorable outcomes of six.",
          },
          examples: ["even = {2,4,6}", "favorable = 3"],
          hue: 170,
        },
        {
          id: "probability",
          label: { ar: "احتمال (Probability)", en: "Probability" },
          role: {
            ar: "ملائم ÷ الكل بين 0 و1",
            en: "Favorable / total in [0,1]",
          },
          detail: {
            ar: "P(زوجي) = 3/6 = 0.5: ادعاء تكرار طويل الأمد لا وعد رمية واحدة.",
            en: "P(even) = 3/6 = 0.5: a long-run frequency claim, not a single-roll promise.",
          },
          examples: ["3/6 = 0.5", "50%"],
          hue: 120,
        },
      ],
      steps: [
        {
          title: { ar: "1 · جرّب", en: "1 · Experiment" },
          body: {
            ar: "ارمِ النرد: نتيجة واحدة ستقع من ست ممكنة.",
            en: "Roll the die: one outcome of six possible will occur.",
          },
          nodeIndex: 0,
          payload: "roll",
        },
        {
          title: { ar: "2 · عدّ الكل", en: "2 · Count all" },
          body: {
            ar: "فضاء العينة ست نتائج متساوية الفرص.",
            en: "Sample space: six equally likely outcomes.",
          },
          nodeIndex: 1,
          payload: "|Ω| = 6",
        },
        {
          title: { ar: "3 · عدّ الملائم", en: "3 · Count favorable" },
          body: {
            ar: "الزوجية ثلاث: 2 و4 و6.",
            en: "Evens are three: 2, 4, and 6.",
          },
          nodeIndex: 2,
          payload: "|A| = 3",
        },
        {
          title: { ar: "4 · اقسم", en: "4 · Divide" },
          body: {
            ar: "الاحتمال 3/6 = 0.5 بين الصفر والواحد.",
            en: "Probability 3/6 = 0.5, between zero and one.",
          },
          nodeIndex: 3,
          payload: "P = 0.5 ✓",
        },
      ],
    },
    "probability-statistics/independence-bayes-trees": {
      title: {
        ar: "محاكاة: فحص طبي وقاعدة بايز (Medical Test and Bayes)",
        en: "Simulation: medical test and Bayes' rule",
      },
      intro: {
        ar: "من معدل أساسي منخفض إلى إيجابيات حقيقية وكاذبة فاحتمال بعدي، وانقر كل عقدة.",
        en: "From low base rate to true and false positives and posterior probability; click each node.",
      },
      layout: "flow",
      nodes: [
        {
          id: "prior",
          label: { ar: "معدل أساسي (Base Rate)", en: "Base rate" },
          role: {
            ar: "انتشار 1% قبل الفحص",
            en: "1% prevalence before testing",
          },
          detail: {
            ar: "من 10000 شخص: 100 مريض و9900 سليم قبل أي فحص.",
            en: "Of 10,000 people: 100 sick and 9,900 healthy before any test.",
          },
          examples: ["prior = 0.01", "100 / 10000"],
          hue: 265,
        },
        {
          id: "truepos",
          label: {
            ar: "إيجابيون حقيقيون (True Positives)",
            en: "True positives",
          },
          role: { ar: "حساسية 99% من المرضى", en: "99% sensitivity of sick" },
          detail: {
            ar: "99 من المرضى المئة يظهرون إيجابيين.",
            en: "99 of the 100 sick test positive.",
          },
          examples: ["TP = 99"],
          hue: 170,
        },
        {
          id: "falsepos",
          label: {
            ar: "إيجابيون كاذبون (False Positives)",
            en: "False positives",
          },
          role: { ar: "5% من الأصحاء الكثيرين", en: "5% of the many healthy" },
          detail: {
            ar: "495 سليمًا يظهرون إيجابيين كاذبًا فيطغون عدديًا.",
            en: "495 healthy people test false positive and dominate numerically.",
          },
          examples: ["FP = 495"],
          hue: 20,
        },
        {
          id: "posterior",
          label: { ar: "احتمال بعدي (Posterior)", en: "Posterior" },
          role: { ar: "مرضى بين الإيجابيين", en: "Sick among positives" },
          detail: {
            ar: "99 من 594 إيجابيًا: نحو 16.7% لا 99%.",
            en: "99 of 594 positives: about 16.7%, not 99%.",
          },
          examples: ["99/594 ≈ 0.167"],
          hue: 120,
        },
      ],
      steps: [
        {
          title: { ar: "1 · قبلي", en: "1 · Prior" },
          body: {
            ar: "انتشار منخفض يعني أصحاء أكثر بكثير.",
            en: "Low prevalence means far more healthy people.",
          },
          nodeIndex: 0,
          payload: "1% sick",
        },
        {
          title: { ar: "2 · حقيقيون", en: "2 · True" },
          body: {
            ar: "حساسية عالية تلتقط أغلب المرضى.",
            en: "High sensitivity catches most of the sick.",
          },
          nodeIndex: 1,
          payload: "TP = 99",
        },
        {
          title: { ar: "3 · كاذبون", en: "3 · False" },
          body: {
            ar: "نسبة صغيرة من عدد ضخم عدد كبير.",
            en: "A small rate of a huge count is a large count.",
          },
          nodeIndex: 2,
          payload: "FP = 495",
        },
        {
          title: { ar: "4 · بعدي", en: "4 · Posterior" },
          body: {
            ar: "إيجابي واحد لا يعني مرضًا مؤكدًا عند ندرة.",
            en: "One positive does not mean certain disease under rarity.",
          },
          nodeIndex: 3,
          payload: "≈ 16.7% ✓",
        },
      ],
    },
    "probability-statistics/sampling-distributions-clt": {
      title: {
        ar: "محاكاة: متوسطات عينات تتجمع جرسًا (Sample Means Gather as a Bell)",
        en: "Simulation: sample means gather as a bell",
      },
      intro: {
        ar: "من مجتمع ملتوي إلى عينات متكررة فمتوسطات طبيعية تقريبًا بخطأ معياري، وانقر كل عقدة.",
        en: "From a skewed population to repeated samples and near-normal means with standard error; click each node.",
      },
      layout: "flow",
      nodes: [
        {
          id: "population",
          label: {
            ar: "مجتمع ملتوي (Skewed Population)",
            en: "Skewed population",
          },
          role: { ar: "أفراد غير طبيعيين", en: "Individuals not normal" },
          detail: {
            ar: "دخول أو أزمنة انتظار بذيل طويل: شكل أفراد ملتوي.",
            en: "Incomes or waiting times with a long tail: skewed individual shape.",
          },
          examples: ["μ, σ", "right skew"],
          hue: 265,
        },
        {
          id: "samples",
          label: { ar: "عينات عشوائية (Random Samples)", en: "Random samples" },
          role: {
            ar: "حجم n يتكرر افتراضيًا",
            en: "Size n repeated hypothetically",
          },
          detail: {
            ar: "كل عينة متوسطها الخاص يتذبذب حول μ.",
            en: "Each sample has its own mean fluctuating around μ.",
          },
          examples: ["n = 50", "x̄ per sample"],
          hue: 220,
        },
        {
          id: "means",
          label: {
            ar: "توزيع متوسطات (Means Distribution)",
            en: "Means distribution",
          },
          role: { ar: "جرس بحد مركزي", en: "Bell by central limit" },
          detail: {
            ar: "متوسطات عينات كبيرة تقترب طبيعية مهما شكل مجتمع بشروط.",
            en: "Large sample means approach normal whatever population shape, under conditions.",
          },
          examples: ["center μ", "approx normal"],
          hue: 170,
        },
        {
          id: "se",
          label: { ar: "خطأ معياري (Standard Error)", en: "Standard error" },
          role: { ar: "انتشار متوسطات σ/√n", en: "Means spread σ/√n" },
          detail: {
            ar: "عينة أكبر متوسطات أضيق حول μ بدقة أعلى وكلفة تربيعية لتنصيف خطأ.",
            en: "Larger sample, narrower means around μ, higher precision, quadratic cost to halve error.",
          },
          examples: ["SE = σ/√n"],
          hue: 120,
        },
      ],
      steps: [
        {
          title: { ar: "1 · مجتمع", en: "1 · Population" },
          body: {
            ar: "أفراد ملتويون بمتوسط μ وانحراف σ.",
            en: "Skewed individuals with mean μ and deviation σ.",
          },
          nodeIndex: 0,
          payload: "μ, σ",
        },
        {
          title: { ar: "2 · عاين", en: "2 · Sample" },
          body: {
            ar: "عينات عشوائية متكررة حجم كل منها n.",
            en: "Repeated random samples of size n.",
          },
          nodeIndex: 1,
          payload: "x̄₁, x̄₂, ...",
        },
        {
          title: { ar: "3 · تجمّع", en: "3 · Gather" },
          body: {
            ar: "المتوسطات تتجمع جرسًا حول μ.",
            en: "Means gather as a bell around μ.",
          },
          nodeIndex: 2,
          payload: "approx normal",
        },
        {
          title: { ar: "4 · دقّق", en: "4 · Sharpen" },
          body: {
            ar: "خطأ معياري يضيق بجذر حجم العينة.",
            en: "Standard error narrows with square root of sample size.",
          },
          nodeIndex: 3,
          payload: "σ/√n ✓",
        },
      ],
    },
  };
