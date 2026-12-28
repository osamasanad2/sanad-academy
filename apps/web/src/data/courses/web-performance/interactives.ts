import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for key Web Performance lessons (first lesson mandatory). */
export const webPerformanceInteractives: Record<string, LessonInteractive> = {
  "web-performance/why-web-performance-business-cost": {
    title: {
      ar: "محاكاة: رحلة تحميل صفحة من النقرة إلى التفاعل (Load Journey)",
      en: "Simulation: a page load journey from tap to interaction",
    },
    intro: {
      ar: "تتبّع صفحة منتج من نقرة الزائر حتى زر يستجيب، وانقر كل مرحلة لترى أين يضيع الوقت.",
      en: "Follow a product page from the visitor's tap to a responsive button, clicking each stage to see where time is lost.",
    },
    layout: "flow",
    nodes: [
      {
        id: "network",
        label: {
          ar: "الشبكة والخادم (Network & Server)",
          en: "Network & server",
        },
        role: {
          ar: "انتظار أول بايت",
          en: "Waiting for first byte",
        },
        detail: {
          ar: "DNS واتصال وتشفير وانتظار خادم حتى أول بايت TTFB؛ بطء هنا صفحة بيضاء طويلة.",
          en: "DNS, connection, encryption, and server wait until first byte TTFB; slowness here is a long blank page.",
        },
        examples: ["TTFB", "DNS", "TLS"],
        hue: 200,
      },
      {
        id: "assets",
        label: {
          ar: "تنزيل الأصول (Asset Download)",
          en: "Asset download",
        },
        role: {
          ar: "CSS وJavaScript وصور وخطوط",
          en: "CSS, JavaScript, images, fonts",
        },
        detail: {
          ar: "المتصفح يكتشف موارد وينزّلها؛ حجم كبير وسلاسل اكتشاف طويلة تطيل الانتظار.",
          en: "The browser discovers and downloads resources; large size and long discovery chains lengthen waiting.",
        },
        examples: ["CSS", "JS bundle", "hero.webp"],
        hue: 160,
      },
      {
        id: "render",
        label: {
          ar: "التحليل والرسم (Parse & Paint)",
          en: "Parse & paint",
        },
        role: {
          ar: "DOM وتخطيط وبكسلات",
          en: "DOM, layout, pixels",
        },
        detail: {
          ar: "بناء DOM وCSSOM وتخطيط ورسم؛ أكبر محتوى يظهر هنا لحظة LCP.",
          en: "Building DOM and CSSOM, layout and paint; the largest content appears here at the LCP moment.",
        },
        examples: ["DOM", "Layout", "LCP"],
        hue: 120,
      },
      {
        id: "interact",
        label: {
          ar: "التفاعل (Interaction)",
          en: "Interaction",
        },
        role: {
          ar: "نقرة تستجاب بلا تجميد",
          en: "A tap answered without freezing",
        },
        detail: {
          ar: "خيط رئيسي حر يستقبل نقرة ويرسم رد فعل؛ مهام طويلة هنا ترفع INP.",
          en: "A free main thread receives the tap and paints feedback; long tasks here raise INP.",
        },
        examples: ["INP", "Long task"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النقرة والانتظار",
          en: "1 · Tap and wait",
        },
        body: {
          ar: "الزائر ينقر رابطًا وينتظر أول بايت.",
          en: "The visitor taps a link and waits for the first byte.",
        },
        nodeIndex: 0,
        payload: "TTFB",
      },
      {
        title: {
          ar: "2 · الأصول تصل",
          en: "2 · Assets arrive",
        },
        body: {
          ar: "CSS وسكربتات وصورة بطل تُنزَّل بترتيب اكتشاف وأولوية.",
          en: "CSS, scripts, and hero image download in discovery and priority order.",
        },
        nodeIndex: 1,
        payload: "assets",
      },
      {
        title: {
          ar: "3 · المحتوى يظهر",
          en: "3 · Content appears",
        },
        body: {
          ar: "أكبر عنصر يُرسم فيشعر الزائر أن الصفحة وصلت.",
          en: "The largest element paints and the visitor feels the page arrived.",
        },
        nodeIndex: 2,
        payload: "LCP",
      },
      {
        title: {
          ar: "4 · الزر يستجيب",
          en: "4 · Button responds",
        },
        body: {
          ar: "نقرة شراء تلقى رد فعل فوريًا بلا تجميد.",
          en: "A buy tap gets immediate feedback without freezing.",
        },
        nodeIndex: 3,
        payload: "INP",
      },
    ],
  },
  "web-performance/rendering-pipeline-critical-rendering-path": {
    title: {
      ar: "محاكاة: خط أنابيب العرض من HTML إلى بكسلات (Rendering Pipeline)",
      en: "Simulation: the rendering pipeline from HTML to pixels",
    },
    intro: {
      ar: "انقر كل خطوة في خط العرض وشغّل الرحلة لترى ما يحجب أول رسم.",
      en: "Click each rendering step and play the journey to see what blocks first paint.",
    },
    layout: "flow",
    nodes: [
      {
        id: "dom",
        label: {
          ar: "شجرة DOM",
          en: "DOM tree",
        },
        role: {
          ar: "عناصر HTML عقدًا متداخلة",
          en: "HTML elements as nested nodes",
        },
        detail: {
          ar: "المحلل يبني DOM تدريجيًا؛ سكربت تقليدي في الرأس يوقف التحليل.",
          en: "The parser builds DOM incrementally; a classic head script pauses parsing.",
        },
        examples: ["HTML", "parser"],
        hue: 210,
      },
      {
        id: "cssom",
        label: {
          ar: "CSSOM",
          en: "CSSOM",
        },
        role: {
          ar: "قواعد أنماط محسوبة",
          en: "Computed style rules",
        },
        detail: {
          ar: "CSS يحجب الرسم حتى يكتمل حتى لا ترسم صفحة بأنماط ناقصة ثم تقفز.",
          en: "CSS blocks rendering until complete so the page never paints unstyled then jumps.",
        },
        examples: ["CSS", "blocking"],
        hue: 170,
      },
      {
        id: "layout",
        label: {
          ar: "التخطيط (Layout)",
          en: "Layout",
        },
        role: {
          ar: "أحجام ومواضع كل عنصر",
          en: "Every element's size and position",
        },
        detail: {
          ar: "حساب هندسة الصفحة؛ قراءة قياس بعد كتابة نمط تجبر تخطيطًا قسريًا.",
          en: "Computing page geometry; reading measurement after a style write forces layout.",
        },
        examples: ["width", "position"],
        hue: 130,
      },
      {
        id: "paint",
        label: {
          ar: "الرسم والتركيب (Paint & Composite)",
          en: "Paint & composite",
        },
        role: {
          ar: "بكسلات وطبقات على الشاشة",
          en: "Pixels and layers on screen",
        },
        detail: {
          ar: "ملء نصوص وألوان في طبقات ثم دمجها؛ transform يكتفي غالبًا بالتركيب.",
          en: "Filling text and colors into layers then merging; transform usually needs compositing only.",
        },
        examples: ["paint", "transform"],
        hue: 90,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تحليل HTML",
          en: "1 · Parse HTML",
        },
        body: {
          ar: "DOM يبنى عقدة عقدة.",
          en: "DOM builds node by node.",
        },
        nodeIndex: 0,
        payload: "DOM",
      },
      {
        title: {
          ar: "2 · انتظار CSS",
          en: "2 · CSS wait",
        },
        body: {
          ar: "الرسم ينتظر أنماطًا كاملة.",
          en: "Paint waits for complete styles.",
        },
        nodeIndex: 1,
        payload: "CSSOM",
      },
      {
        title: {
          ar: "3 · هندسة الصفحة",
          en: "3 · Page geometry",
        },
        body: {
          ar: "أحجام ومواضع تحسب قبل بكسلات.",
          en: "Sizes and positions compute before pixels.",
        },
        nodeIndex: 2,
        payload: "layout",
      },
      {
        title: {
          ar: "4 · أول رسم",
          en: "4 · First paint",
        },
        body: {
          ar: "طبقات تدمج فيرى المستخدم محتوى.",
          en: "Layers merge and the user sees content.",
        },
        nodeIndex: 3,
        payload: "paint",
      },
    ],
  },
  "web-performance/core-web-vitals-lcp-inp-cls": {
    title: {
      ar: "محاكاة: ثلاث لحظات Core Web Vitals في زيارة واحدة",
      en: "Simulation: three Core Web Vitals moments in one visit",
    },
    intro: {
      ar: "صورة بطل ونقرة زر وشريط يقفز: ثلاث شكاوى وثلاثة مقاييس في زيارة واحدة.",
      en: "A hero image, a button tap, and a jumping banner: three complaints and three metrics in one visit.",
    },
    layout: "flow",
    nodes: [
      {
        id: "lcp",
        label: {
          ar: "LCP أكبر محتوى",
          en: "LCP largest content",
        },
        role: {
          ar: "حد جيد 2.5 ثانية عند p75",
          en: "Good ≤2.5s at p75",
        },
        detail: {
          ar: "صورة منتج كبيرة تكتمل وتُرسم؛ تأخر اكتشافها أو حجمها يرفع LCP.",
          en: "A large product image completes and paints; late discovery or size raises LCP.",
        },
        examples: ["LCP ≤ 2.5s"],
        hue: 150,
      },
      {
        id: "inp",
        label: {
          ar: "INP استجابة نقرة",
          en: "INP tap responsiveness",
        },
        role: {
          ar: "حد جيد 200 مللي ثانية عند p75",
          en: "Good ≤200ms at p75",
        },
        detail: {
          ar: "نقرة شراء تنتظر خيطًا رئيسيًا مشغولًا بمهمة طويلة قبل رد فعل مرئي.",
          en: "A buy tap waits for a main thread busy with a long task before visible feedback.",
        },
        examples: ["INP ≤ 200ms"],
        hue: 110,
      },
      {
        id: "cls",
        label: {
          ar: "CLS ثبات تخطيط",
          en: "CLS layout stability",
        },
        role: {
          ar: "حد جيد 0.1 عند p75",
          en: "Good ≤0.1 at p75",
        },
        detail: {
          ar: "شريط خصم يظهر متأخرًا بلا مساحة محجوزة فيدفع محتوى ويخطئ إصبعًا.",
          en: "A discount banner arrives late without reserved space, pushing content and missing a finger.",
        },
        examples: ["CLS ≤ 0.1"],
        hue: 70,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البطل يظهر",
          en: "1 · Hero appears",
        },
        body: {
          ar: "أكبر عنصر يُرسم لحظة LCP.",
          en: "The largest element paints at the LCP moment.",
        },
        nodeIndex: 0,
        payload: "LCP",
      },
      {
        title: {
          ar: "2 · النقرة تنتظر",
          en: "2 · Tap waits",
        },
        body: {
          ar: "خيط مشغول يؤخر رد فعل زر.",
          en: "A busy thread delays button feedback.",
        },
        nodeIndex: 1,
        payload: "INP",
      },
      {
        title: {
          ar: "3 · الصفحة تقفز",
          en: "3 · Page jumps",
        },
        body: {
          ar: "شريط متأخر بلا حجز مساحة يزحزح محتوى.",
          en: "A late banner without reserved space shifts content.",
        },
        nodeIndex: 2,
        payload: "CLS",
      },
    ],
  },
  "web-performance/capstone-performance-audit": {
    title: {
      ar: "محاكاة: منهج تدقيق أداء من أساس إلى حراسة مكسب",
      en: "Simulation: audit method from baseline to guarding the gain",
    },
    intro: {
      ar: "تتبّع تدقيقًا مهنيًا: أساس موثق وتفكيك بدليل وإصلاح مرتب وتحقق وحراسة.",
      en: "Follow a professional audit: documented baseline, evidenced decomposition, ranked fix, verification, and guarding.",
    },
    layout: "flow",
    nodes: [
      {
        id: "baseline",
        label: {
          ar: "أساس موثق (Baseline)",
          en: "Documented baseline",
        },
        role: {
          ar: "سياق وقوالب وقياس ميداني ومخبري",
          en: "Context, templates, field and lab measurement",
        },
        detail: {
          ar: "قوالب ممثلة وسياق جهاز وشبكة موثق ووسيط تشغيلات قبل أي إصلاح.",
          en: "Representative templates, documented device/network context, and run median before any fix.",
        },
        examples: ["p75", "median"],
        hue: 200,
      },
      {
        id: "decompose",
        label: {
          ar: "تفكيك بدليل (Decompose)",
          en: "Decompose with evidence",
        },
        role: {
          ar: "مراحل مقاييس وأسباب",
          en: "Metric phases and causes",
        },
        detail: {
          ar: "LCP بمراحله وINP بمهامه وCLS بمصادره، بشلال وأثر وحزمة وكاش.",
          en: "LCP by phases, INP by tasks, CLS by sources, with waterfall, trace, bundle, and cache.",
        },
        examples: ["waterfall", "trace"],
        hue: 160,
      },
      {
        id: "fix",
        label: {
          ar: "إصلاح مرتب (Ranked fix)",
          en: "Ranked fix",
        },
        role: {
          ar: "أثر وجهد ومخاطرة",
          en: "Impact, effort, risk",
        },
        detail: {
          ar: "أكبر أثر على مقياس فاشل بأقل جهد ومخاطرة ينفذ أولًا.",
          en: "Largest impact on a failing metric at least effort and risk implements first.",
        },
        examples: ["impact", "effort"],
        hue: 120,
      },
      {
        id: "guard",
        label: {
          ar: "تحقق وحراسة (Verify & guard)",
          en: "Verify & guard",
        },
        role: {
          ar: "قبل وبعد وميزانية ومراقبة",
          en: "Before/after, budget, monitoring",
        },
        detail: {
          ar: "قياس بنفس سياق وحكم ميداني صبور وميزانية وبوابة وRUM تحرس مكسبًا.",
          en: "Same-context measurement, patient field judgment, and budget, gate, and RUM guarding the gain.",
        },
        examples: ["CI gate", "RUM"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قِس ووثّق",
          en: "1 · Measure and document",
        },
        body: {
          ar: "أساس بسياق قابل للمقارنة العادلة.",
          en: "A baseline in fairly comparable context.",
        },
        nodeIndex: 0,
        payload: "baseline",
      },
      {
        title: {
          ar: "2 · فكّك بدليل",
          en: "2 · Decompose with evidence",
        },
        body: {
          ar: "مراحل وأسباب لا انطباعات.",
          en: "Phases and causes, not impressions.",
        },
        nodeIndex: 1,
        payload: "evidence",
      },
      {
        title: {
          ar: "3 · أصلح مرتبًا",
          en: "3 · Fix ranked",
        },
        body: {
          ar: "أهم إصلاح أولًا بأثر وجهد.",
          en: "Most important fix first by impact and effort.",
        },
        nodeIndex: 2,
        payload: "fix",
      },
      {
        title: {
          ar: "4 · تحقق واحرس",
          en: "4 · Verify and guard",
        },
        body: {
          ar: "قبل وبعد وميزانية ومراقبة ضد تراجع.",
          en: "Before/after with budget and monitoring against regression.",
        },
        nodeIndex: 3,
        payload: "guard",
      },
    ],
  },
};
