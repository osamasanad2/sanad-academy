import type { CourseLesson } from "@/data/course-types";

export const androidKotlinUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "performance-startup-memory-baseline-profiles",
    titleAr:
      "الأداء: بدء تشغيل (Startup) وذاكرة وإطارات وملفات أساس (Baseline Profiles)",
    titleEn: "Performance: startup, memory, frames, and Baseline Profiles",
    summaryAr:
      "سرعة محسوسة ميزة منتج: بدء بارد قصير، تمرير بلا إطارات ساقطة، ذاكرة بلا تسرب، وحجم حزمة معقول على أجهزة متوسطة لا رائدة فقط. هذا الدرس يقيس قبل أن يحسّن: Macrobenchmark وProfiler وتتبع إطارات، وملفات أساس تسرّع بدءًا، وR8 يصغّر حزمة، وتحسينات Compose وقوائم وصور بقياس مثبت.",
    summaryEn:
      "Perceived speed is a product feature: short cold start, scrolling without dropped frames, memory without leaks, and reasonable package size on mid-range devices, not flagships only. This lesson measures before optimizing: Macrobenchmark, Profiler, and frame tracing; Baseline Profiles speeding startup; R8 shrinking the package; and Compose/list/image improvements with proven measurement.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/topic/performance",
    prerequisitesAr: [
      "وحدتا أساس ومعمارية وبيانات وإنتاج حتى أمن.",
      "Compose وقوائم وحالة من وحدة أولى.",
    ],
    prerequisitesEn: [
      "Foundations, architecture/data, and production through security.",
      "Compose, lists, and state from unit one.",
    ],
    objectivesAr: [
      "قياس بدء بارد ودافئ وساخن وحدود زمن أول إطار مقبولة.",
      "تشخيص إطارات ساقطة وتقطيع تمرير بأدوات تتبع لا تخمين.",
      "كشف تسرب ذاكرة ومراجع شاشة محتجزة وإصلاح دورة حياة.",
      "إنشاء ملفات أساس لمسارات حرجة وقياس أثرها بMacrobenchmark.",
      "تصغير حزمة R8 وموارد وصور بلا كسر تسلسل أو انعكاس.",
    ],
    objectivesEn: [
      "Measure cold, warm, and hot startup and acceptable first-frame time bounds.",
      "Diagnose dropped frames and scroll jank with tracing tools, not guessing.",
      "Detect memory leaks and retained screen references, fixing lifecycle causes.",
      "Create Baseline Profiles for critical journeys and measure impact with Macrobenchmark.",
      "Shrink package with R8, resources, and images without breaking serialization or reflection.",
    ],
    explanationAr: [
      "بدء تشغيل ثلاث درجات: بارد عملية جديدة من صفر، ودافئ نشاط يعاد إنشاؤه بعملية حية، وساخن عودة لنشاط قائم. زمن أول إطار وأول تفاعل كامل مقياسا إحساس مستخدم، وكل عمل تهيئة في Application ونشاط رئيسي قبل أول إطار يطيل باردًا: مكتبات ثقيلة وشبكة وقاعدة متزامنة وشاشة بداية مبالغ فيها. تأجيل غير حرج لما بعد أول إطار وتحميل كسول لمكونات نادرة يختصران بدءًا بلا حذف ميزات.",
      "إطار سلس بميزانية 16ms ل60Hz وأقل لمعدلات أعلى: عمل خيط واجهة ثقيل أو إعادة تركيب مفرطة أو صور ضخمة بلا تصغير أو قائمة بلا مفاتيح تسبب تقطيعًا (Jank). أدوات تتبع إطارات وProfiler ومفتش إعادة تركيب تحدد مكوّنًا ساخنًا فعليًا؛ تحسين بلا قياس يعقّد شيفرة ويخاطر سلوكًا. جهاز متوسط مرجع قياس لا رائد مختبر يخفي مشكلات جمهور.",
      "تسرب ذاكرة مرجع طويل عمر يحتجز شاشة ميتة: Singleton بنشاط، أو مستمع لا يُلغى، أو كوروتينة بلا نطاق، أو ربط عرض شظية باقٍ. ذاكرة متضخمة تقتل عملية خلفية وتعيد بدءًا باردًا متكررًا. كشف بتتبع ذاكرة وLeakCanary في تطوير، وإصلاح سبب دورة حياة لا زيادة ذاكرة قصوى هربًا.",
      "ملفات أساس (Baseline Profiles) قائمة شيفرة مسارات حرجة تُترجم مسبقًا عند تثبيت فتسرّع بدءًا وتمرينًا أول بلا انتظار ترجمة فورية أثناء استخدام. توليد باختبارات رحلات حرجة وقياس Macrobenchmark قبل وبعد على جهاز حقيقي. R8 يصغّر ويعتم ويقلص موارد فينقص حجم تنزيل وذاكرة، بقواعد إبقاء مختبرة لبناء إصدار فعلي لا تطوير فقط.",
    ],
    explanationEn: [
      "Startup has three degrees: cold, a new process from zero; warm, an activity recreated with a living process; hot, returning to an existing activity. Time to first frame and to full interaction measure user feel; every initialization in Application and main activity before first frame lengthens cold start: heavy libraries, synchronous network/database, and an excessive splash screen. Deferring non-critical work past first frame and lazy-loading rare components shorten startup without deleting features.",
      "A smooth frame has a 16ms budget at 60Hz, less at higher rates: heavy UI-thread work, excessive recomposition, huge unresized images, or a keyless list cause jank. Frame tracing, Profiler, and recomposition inspection identify a truly hot component; optimization without measurement complicates code and risks behavior. A mid-range device is the measurement reference, not a lab flagship hiding audience problems.",
      "A memory leak is a long-lived reference retaining a dead screen: a Singleton with an activity, an uncancelled listener, a scopeless coroutine, or a retained fragment view binding. Bloated memory kills the background process and repeats cold starts. Detect with memory tracing and LeakCanary in development; fix the lifecycle cause, not raise maximum memory as escape.",
      "Baseline Profiles list critical-journey code precompiled at install, speeding startup and first scrolling without waiting for just-in-time compilation during use. Generate them from critical-journey tests and measure Macrobenchmark before/after on a real device. R8 shrinks, obfuscates, and resource-shrinks, reducing download size and memory, with keep rules tested on the actual release build, not debug only.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الأدوات، هذا تأجيل عمل غير حرج لما بعد أول إطار: شاشة تظهر فورًا وتهيئة ثقيلة لاحقًا. لاحظ ترتيب الأولويات.",
          ],
          en: [
            "Before tools, here is deferring non-critical work past the first frame: the screen appears instantly, heavy initialization later. Notice the priority order.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "class MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent { HomeScreen() } // أول إطار أولًا\n        lifecycleScope.launch {\n            delay(500)\n            initializeAnalytics() // غير حرج بعد ظهور شاشة\n        }\n    }\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `setContent { HomeScreen() }` رسم شاشة رئيسية قبل أي تهيئة ثقيلة غير حرجة. (2) تعليق أول إطار يعلن أولوية إحساس مستخدم على عمل خلفي. (3) `lifecycleScope.launch` عمل مؤجل مرتبط بدورة حياة نشاط يُلغى بمغادرته. (4) `delay(500)` انتظار قصير بعد ظهور شاشة لا حجب بدء تشغيل. (5) `initializeAnalytics()` تهيئة تحليلات غير حرجة مؤجلة بلا تأخير أول تفاعل. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `setContent { HomeScreen() }` draws the home screen before any heavy non-critical initialization. (2) The first-frame comment declares user-feel priority over background work. (3) `lifecycleScope.launch` is deferred work tied to activity lifecycle, cancelled on leaving. (4) `delay(500)` is a short wait after screen appearance, not blocking startup. (5) `initializeAnalytics()` is non-critical analytics initialization deferred without delaying first interaction. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "شاشة رئيسية فورية وتهيئة ثانوية بعدها",
        },
      },
      {
        title: {
          ar: "قياس بدء وإطارات بMacrobenchmark وتتبع",
          en: "Measuring startup and frames with Macrobenchmark and tracing",
        },
        paragraphs: {
          ar: [
            "Macrobenchmark يقيس رحلات حقيقية على جهاز: بدء بارد مرات متعددة وتمرين قائمة وفتح شاشة، بنتائج زمن وإطارات قابلة مقارنة قبل وبعد تغيير. قياس على بناء إصدار قريب إنتاج وجهاز متوسط، لا بناء تطوير مصحح أخطاء يضخم كل شيء. تتبع نظام (System Trace) يري خيوطًا وإطارات وعمل واجهة متزامنًا فيحدد عنق زجاجة بعينه.",
            "قاعدة تحسين: قس، حدد ساخنًا، غيّر شيئًا واحدًا، أعد قياسًا، واحتفظ بتغيير مثبت أثر فقط. تحسينات متخيلة كثيرة تعقّد شيفرة وتخاطر سلوكًا بلا مكسب محسوس. أهداف زمنية معلنة لبدء وتمرين على جهاز مرجعي تجعل أداء معيار إصدار لا ذوقًا.",
          ],
          en: [
            "Macrobenchmark measures real journeys on a device: cold startup repeatedly, list scrolling, and screen opening, with time/frame results comparable before and after a change. Measure on a near-production release build and a mid-range device, not a debuggable build inflating everything. System Trace shows threads, frames, and UI work together, pinpointing a specific bottleneck.",
            "Optimization rule: measure, identify the hot spot, change one thing, remeasure, and keep only a proven-impact change. Many imagined optimizations complicate code and risk behavior without felt gain. Declared time targets for startup and scrolling on a reference device make performance a release criterion, not taste.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Test\nfun startup() = benchmarkRule.measureRepeated(\n    packageName = "com.example.app",\n    metrics = listOf(StartupTimingMetric()),\n    iterations = 5,\n    startupMode = StartupMode.COLD,\n) {\n    pressHome()\n    startActivityAndWait()\n}',
          explanation: {
            ar: "قياس بدء بارد متكرر على جهاز بنتائج قابلة مقارنة؛ تحسين بلا رقم قبل وبعد ادعاء لا هندسة.",
            en: "Repeated cold-start measurement on device with comparable results; optimization without before/after numbers is a claim, not engineering.",
          },
          expectedOutput: "أرقام بدء بارد قبل تحسين وبعده على جهاز متوسط",
        },
      },
      {
        title: {
          ar: "ملفات أساس وR8 وحجم حزمة",
          en: "Baseline Profiles, R8, and package size",
        },
        paragraphs: {
          ar: [
            "ملف أساس يولّد من رحلات حرجة مختبرة: بدء وفتح قائمة وتمرينها، فيترجم نظام شيفرتها عند تثبيت بدل ترجمة فورية أثناء أول استخدام. أثر يقاس Macrobenchmark بمقارنة ملف وبدونه على جهاز متوسط؛ مكسب بدء وتمرير أول ملموس غالبًا بلا تغيير شيفرة منتج. تحديث ملف عند تغير رحلات حرجة جزء إصدار.",
            "R8 تصغير وتعتيم وتقليص موارد ينقص حجم تنزيل وبدء وذاكرة، وقواعد إبقاء لنماذج تسلسل ومكتبات انعكاس. صور بصيغ حديثة وأحجام عرض فعلية وموارد غير مستخدمة محذوفة وحزم لغة وكثافة مقسمة متجرًا تخفف تنزيل مستخدم. بناء إصدار مختبر فعليًا قبل نشر شرط لا رفاهية.",
          ],
          en: [
            "A Baseline Profile generates from tested critical journeys: startup, opening a list, and scrolling it, so the system precompiles their code at install instead of just-in-time during first use. Impact is measured by Macrobenchmark comparing with and without the profile on a mid-range device; startup and first-scroll gain is often tangible without product-code change. Updating the profile when critical journeys change is part of release.",
            "R8 shrinking, obfuscation, and resource shrinking reduce download size, startup, and memory, with keep rules for serialization models and reflection libraries. Modern-format images at actual display sizes, removed unused resources, and store-split language/density bundles lighten user download. Actually testing the release build before publishing is a requirement, not a luxury.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "// رحلات حرجة لملف أساس: بدء، قائمة، تمرير، تفاصيل\n// قياس Macrobenchmark قبل ملف وبعده على جهاز متوسط\n// R8 إصدار: تصغير وتعتيم وتقليص موارد بقواعد إبقاء مختبرة",
          explanation: {
            ar: "ملف أساس وR8 تحسينا إصدار مقاسان؛ أثر مثبت بأرقام جهاز لا افتراض مكسب.",
            en: "Baseline Profile and R8 are measured release optimizations; proven impact by device numbers, not assumed gain.",
          },
          expectedOutput: "بدء وتمرير أول أسرع وحزمة أصغر بأرقام مقارنة",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس على جهاز رائد تطوير",
          en: "Mistake: optimizing without measurement on a flagship debug device",
        },
        body: {
          ar: "عنق زجاجة جمهور متوسط يختفي مختبريًا؛ قياس إصدار على جهاز مرجعي متوسط.",
          en: "The mid-range audience bottleneck vanishes in the lab; release measurement on a mid-range reference device.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تهيئة كل مكتبة قبل أول إطار",
          en: "Mistake: initializing every library before first frame",
        },
        body: {
          ar: "بدء بارد طويل لعمل غير حرج؛ تأجيل وكسل لما لا يحتاجه أول تفاعل.",
          en: "Long cold start for non-critical work; defer and lazy-load what first interaction does not need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء إصدار معتم غير مختبر فعليًا",
          en: "Mistake: obfuscated release build never actually tested",
        },
        body: {
          ar: "قواعد إبقاء ناقصة تكسر تسلسلًا صامتًا إنتاجيًا؛ اختبار إصدار قبل نشر دائمًا.",
          en: "Missing keep rules silently break serialization in production; always test the release build before publishing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قياس بدء بارد وتحسين واحد مثبت",
          en: "Exercise: cold-start measurement and one proven improvement",
        },
        prompt: {
          ar: "قس بدءًا باردًا Macrobenchmark على جهاز أو محاكي، أجّل تهيئة غير حرجة واحدة، وأعد قياسًا وقارن أرقامًا.",
          en: "Measure cold startup with Macrobenchmark on a device or emulator, defer one non-critical initialization, remeasure, and compare numbers.",
        },
        requirements: {
          ar: [
            "أرقام قبل وبعد على بناء قريب إنتاج.",
            "تغيير واحد محتفظ به بأثر مثبت فقط.",
          ],
          en: [
            "Before/after numbers on a near-production build.",
            "One change kept only with proven impact.",
          ],
        },
        hint: {
          ar: "جهاز متوسط مرجع وبناء إصدار لا تطوير مصحح.",
          en: "Mid-range reference device and release build, not debuggable.",
        },
        solution: {
          language: "kotlin",
          code: "// قياس: بدء بارد ×5 قبل تأجيل تحليلات وبعده\n// احتفظ بتغيير إن تحسن وسيط زمن أول إطار فعلًا",
          explanation: {
            ar: "قياس متكرر ووسيط مقارنة يمنعان وهم تحسين عشوائي.",
            en: "Repeated measurement and median comparison prevent random-improvement illusion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملف أساس لرحلة قائمة",
          en: "Exercise: Baseline Profile for a list journey",
        },
        prompt: {
          ar: "ولّد ملف أساس لبدء وفتح قائمة وتمرينها وقس أثره Macrobenchmark بمقارنة مع وبدون ملف.",
          en: "Generate a Baseline Profile for startup, list opening, and scrolling; measure its Macrobenchmark impact with and without the profile.",
        },
        requirements: {
          ar: [
            "رحلات حرجة ممثلة لاستخدام فعلي.",
            "أثر مقاس على جهاز لا مفترض.",
          ],
          en: [
            "Critical journeys representing real use.",
            "Impact measured on device, not assumed.",
          ],
        },
        hint: {
          ar: "ملف أساس يترجم شيفرة رحلة عند تثبيت قبل أول استخدام.",
          en: "A Baseline Profile precompiles journey code at install before first use.",
        },
        solution: {
          language: "kotlin",
          code: "// رحلة ملف أساس: بدء بارد، فتح قائمة، تمرير، تفاصيل\n// مقارنة Macrobenchmark: بملف وبدونه على جهاز متوسط",
          explanation: {
            ar: "رحلة حرجة ممثلة وقياس مقارنة يثبتان مكسب ملف أساس.",
            en: "A representative critical journey and comparative measurement prove Baseline Profile gain.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس قبل تحسين على بناء إصدار وجهاز متوسط مرجعي.",
      "بدء بارد يؤجل غير حرج لما بعد أول إطار وتفاعل.",
      "إطار سلس بعمل واجهة خفيف وإعادة تركيب وقوائم وصور مضبوطة.",
      "تسرب ذاكرة سبب دورة حياة يصلح لا ذاكرة قصوى ترفع هربًا.",
      "ملفات أساس وR8 مكسب إصدار مقاس ومختبر فعليًا.",
    ],
    takeawaysEn: [
      "Measure before optimizing on a release build and mid-range reference device.",
      "Cold start defers non-critical work past first frame and interaction.",
      "Smooth frames via light UI work and controlled recomposition, lists, and images.",
      "A memory leak is a lifecycle cause to fix, not maximum memory to raise in escape.",
      "Baseline Profiles and R8 are measured, actually tested release gains.",
    ],
    glossary: [
      {
        term: "البدء البارد (Cold Start)",
        definition: {
          ar: "تشغيل عملية جديدة من صفر حتى أول إطار وتفاعل.",
          en: "New process from zero to first frame and interaction.",
        },
      },
      {
        term: "التقطيع (Jank)",
        definition: {
          ar: "إطارات ساقطة تتجاوز ميزانية عرض فتخشن حركة.",
          en: "Dropped frames exceeding display budget, roughening motion.",
        },
      },
      {
        term: "ملف الأساس (Baseline Profile)",
        definition: {
          ar: "شيفرة رحلات حرجة تترجم عند تثبيت لتسريع بدء.",
          en: "Critical-journey code precompiled at install to speed startup.",
        },
      },
      {
        term: "تسرب الذاكرة (Memory Leak)",
        definition: {
          ar: "مرجع طويل عمر يحتجز شاشة ميتة بلا جمع.",
          en: "A long-lived reference retaining a dead screen without collection.",
        },
      },
      {
        term: "القياس الكلي (Macrobenchmark)",
        definition: {
          ar: "قياس رحلات حقيقية على جهاز بزمن وإطارات.",
          en: "Measuring real journeys on device by time and frames.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Test\nfun startup() = benchmarkRule.measureRepeated(\n    packageName = "com.example.app",\n    metrics = listOf(StartupTimingMetric()),\n    iterations = 5,\n    startupMode = StartupMode.COLD,\n) {\n    pressHome()\n    startActivityAndWait()\n}',
    quiz: [
      {
        questionAr:
          "بدء بارد طويل وتهيئة تحليلات وشبكة متزامنة قبل أول إطار. علاج أول؟",
        questionEn:
          "Long cold start with analytics and synchronous network initialization before first frame. First cure?",
        optionsAr: [
          "تأجيل غير حرج لما بعد أول إطار وتحميل كسول لنادر",
          "شاشة بداية أطول تخفي انتظارًا",
          "جهاز رائد أسرع لكل مستخدم",
          "حذف تحليلات وشبكة نهائيًا",
        ],
        optionsEn: [
          "Defer non-critical past first frame and lazy-load rare components",
          "A longer splash screen hiding the wait",
          "A faster flagship for every user",
          "Delete analytics and network entirely",
        ],
        answer: 0,
        explanationAr: "أول إطار وتفاعل أولوية؛ غير حرج ينتظر ظهور شاشة.",
        explanationEn:
          "First frame and interaction are priority; non-critical waits for screen appearance.",
      },
      {
        questionAr:
          "تمرين قائمة متقطع وتخمينات تحسين بلا أرقام. خطوة هندسية أولى؟",
        questionEn:
          "List scrolling janks with optimization guesses and no numbers. First engineering step?",
        optionsAr: [
          "إعادة كتابة قائمة كاملة فورًا",
          "قياس إطارات وتتبع على جهاز متوسط لتحديد مكوّن ساخن فعلي",
          "تصغير خط قائمة لتسريع تمرير",
          "حذف صور كلها بلا قياس",
        ],
        optionsEn: [
          "Rewrite the whole list immediately",
          "Frame measurement and tracing on a mid-range device to identify a truly hot component",
          "Shrink list font to speed scrolling",
          "Delete all images without measurement",
        ],
        answer: 1,
        explanationAr: "قياس يحدد عنق زجاجة قبل تغيير واحد مثبت.",
        explanationEn:
          "Measurement identifies the bottleneck before one proven change.",
      },
      {
        questionAr:
          "ذاكرة تتضخم وشاشات ميتة محتجزة بمرجع Singleton. إصلاح جذري؟",
        questionEn:
          "Memory bloats with dead screens retained by a Singleton reference. Root fix?",
        optionsAr: [
          "رفع ذاكرة قصوى تطبيق هربًا",
          "إعادة تشغيل عملية عند كل شاشة",
          "إزالة احتجاز شاشة من طويل عمر وإصلاح دورة حياة مستمع وربط",
          "حذف صور من ذاكرة فقط",
        ],
        optionsEn: [
          "Raise app maximum memory in escape",
          "Restart the process per screen",
          "Remove screen retention from long-lived scope and fix listener/binding lifecycle",
          "Only delete images from memory",
        ],
        answer: 2,
        explanationAr: "تسرب سبب مرجع ودورة حياة لا سعة ذاكرة.",
        explanationEn:
          "A leak is a reference/lifecycle cause, not memory capacity.",
      },
      {
        questionAr:
          "بناء إصدار معتم كسر تسلسل JSON لم يظهر تطويريًا. وقاية إصدار؟",
        questionEn:
          "An obfuscated release build broke JSON serialization invisible in debug. Release prevention?",
        optionsAr: [
          "إلغاء تعتيم وتصغير نهائيًا دائمًا",
          "تسلسل يدوي لكل نموذج بلا اختبار",
          "نشر أولًا واكتشاف من مستخدمين",
          "اختبار بناء إصدار فعليًا وقواعد إبقاء نماذج تسلسل مختبرة",
        ],
        optionsEn: [
          "Abolish obfuscation and shrinking forever",
          "Manual serialization per model without testing",
          "Publish first and discover from users",
          "Actually test the release build with tested serialization-model keep rules",
        ],
        answer: 3,
        explanationAr: "إصدار مختلف عن تطوير فيجب اختباره كما ينشر.",
        explanationEn: "Release differs from debug, so test it as published.",
      },
    ],
  },
  {
    slug: "accessibility-i18n-rtl-adaptive-layouts",
    titleAr:
      "الإتاحة (Accessibility) والتدويل (i18n) وRTL والتخطيطات المتكيفة (Adaptive Layouts)",
    titleEn: "Accessibility, internationalization, RTL, and adaptive layouts",
    summaryAr:
      "تطبيق عربي أولًا يجب أن يعمل لكل مستخدم وكل شاشة: قارئ شاشة وخط كبير وتباين ولمس مريح، ونصوص موارد واتجاه RTL صحيح، وتخطيط يتكيف هاتفًا ولوحيًا وقابلًا للطي بلا نسخ شاشات. هذا الدرس يبني إتاحة وتدويلًا وتكيفًا كمعايير إصدار مختبرة لا إضافات أخيرة.",
    summaryEn:
      "An Arabic-first app must work for every user and screen: screen reader, large font, contrast, and comfortable touch; resource strings and correct RTL direction; and layout adapting across phone, tablet, and foldable without duplicating screens. This lesson builds accessibility, internationalization, and adaptation as tested release criteria, not last additions.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/guide/topics/ui/accessibility",
    prerequisitesAr: [
      "تخطيط Compose وسمات Material وقوائم ونماذج.",
      "موارد نصوص واتجاه RTL من وحدة أولى.",
    ],
    prerequisitesEn: [
      "Compose layout, Material themes, lists, and forms.",
      "String resources and RTL direction from unit one.",
    ],
    objectivesAr: [
      "بناء دلالات إتاحة: وصف محتوى وأدوار وعناوين وحالة معلنة لقارئ شاشة.",
      "احترام خط كبير وتباين ومنطقة لمس دنيا وحركة مخفضة بلا فيض.",
      "تدويل نصوص بموارد وجمع وأعداد وتواريخ وعملات بحسب لغة واتجاه.",
      "تصحيح RTL: انعكاس تخطيط وأيقونات اتجاهية ونص مختلط الاتجاه.",
      "تخطيط متكيف بفئات حجم نافذة: قائمة-تفاصيل وسكة تنقل وشبكة أعمدة.",
    ],
    objectivesEn: [
      "Build accessibility semantics: content descriptions, roles, headings, and announced state for screen readers.",
      "Respect large font, contrast, minimum touch targets, and reduced motion without overflow.",
      "Internationalize strings with resources, plurals, numbers, dates, and currencies by locale and direction.",
      "Correct RTL: layout mirroring, directional icons, and mixed-direction text.",
      "Adaptive layout by window size classes: list-detail, navigation rail, and column grids.",
    ],
    explanationAr: [
      "إتاحة Compose دلالات (Semantics) تصف معنى عناصر لقارئ شاشة TalkBack: وصف محتوى لأيقونة ذات معنى، ودور زر أو عنوان، وحالة مختار أو موسع، ودمج عناصر بطاقة في عقدة واحدة مقروءة بدل شظايا. عنصر زخرفي بلا وصف حتى لا يزعج تنقلًا صوتيًا. اختبار إتاحة بTalkBack فعلي وماسح إتاحة يكشف أسماء مفقودة وتباينًا ضعيفًا ولمسًا صغيرًا قبل مستخدم.",
      "خط كبير بإعدادات نظام يكبر نص sp فيجب تخطيط مرن بلا ارتفاعات صلبة تقص نصًا، ومنطقة لمس 48dp دنيا لأهداف تفاعل، وتباين نص وخلفية بمعايير WCAG، ولون لا وحده معنى حالة بل نص وأيقونة أيضًا. حركة مخفضة واحترام إعدادات رسوم متحركة يمنع دوارًا ووميضًا خطرًا. إتاحة اختبار معاينة خط كبير وتباين وليلي وRTL معًا لا منفصلة.",
      "تدويل (i18n) فصل نصوص لموارد بترجمات وجمع (Plurals) لأعداد عربية معقدة، وتنسيق أعداد وتواريخ وعملات بحسب لغة (Locale)، واتجاه RTL ينعكس فيه تخطيط وأيقونات اتجاهية كرجوع وتقدم بينما شعار وساعة ووسائط لا تنعكس. نص مختلط عربي وإنجليزي وأرقام يحتاج عزل اتجاه (Bidi) حتى لا تقفز علامات ترقيم. عربي أولًا يعني اختبار عربي وRTL أساسي لا ترجمة أخيرة.",
      "تخطيط متكيف بفئات حجم نافذة (Window Size Classes) عرضًا وارتفاعًا: هاتف مدمج شاشة واحدة وشريط سفلي، ولوحي أو قابل طي مفتوح قائمة-تفاصيل جنبًا لجنب وسكة تنقل جانبية وشبكة أعمدة أكثر. مكوّنات نفسها بترتيب متكيف لا شاشات منسوخة تتضارب. قابل طي بوضع طاولة ومفصلة يحتاج تخطيطًا يتجنب منطقة طي لعناصر حرجة.",
    ],
    explanationEn: [
      "Compose accessibility is semantics describing element meaning to TalkBack: content description for a meaningful icon, button or heading role, selected/expanded state, and merging card elements into one readable node instead of fragments. A decorative element gets no description so it does not annoy voice navigation. Accessibility testing with real TalkBack and Accessibility Scanner reveals missing names, weak contrast, and small touch targets before users.",
      "Large system font scales sp text, so layout must flex without rigid heights clipping text; minimum 48dp touch targets for interactive elements; text/background contrast by WCAG criteria; and color never alone meaning state—text and icon too. Reduced motion respecting animation settings prevents dizziness and dangerous flashing. Accessibility preview tests large font, contrast, dark, and RTL together, not separately.",
      "Internationalization separates strings to resources with translations and plurals for complex Arabic counts, formats numbers/dates/currencies by locale, and RTL direction mirrors layout and directional icons like back/forward while logos, clocks, and media do not mirror. Mixed Arabic/English/number text needs bidi isolation so punctuation does not jump. Arabic-first means Arabic and RTL testing is primary, not a final translation.",
      "Adaptive layout uses window size classes for width and height: compact phone with one screen and bottom bar; tablet or unfolded foldable with list-detail side by side, navigation rail, and more grid columns. The same components in adaptive arrangement, not duplicated conflicting screens. A foldable in tabletop posture with a hinge needs layout avoiding the fold region for critical elements.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل فئات الحجم، هذا زر أيقونة بوصف محتوى واضح لقارئ شاشة ولمس مريح. فعّل TalkBack واسمع اسمه.",
          ],
          en: [
            "Before size classes, here is an icon button with a clear content description for screen readers and comfortable touch. Enable TalkBack and hear its name.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun FavoriteButton(isFavorite: Boolean, onToggle: () -> Unit) {\n    IconButton(\n        onClick = onToggle,\n        modifier = Modifier.size(48.dp)\n    ) {\n        Icon(\n            imageVector = if (isFavorite) Icons.Filled.Favorite\n                          else Icons.Outlined.FavoriteBorder,\n            contentDescription = if (isFavorite) "إزالة من المفضلة"\n                                 else "إضافة إلى المفضلة"\n        )\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `FavoriteButton(isFavorite, onToggle)` مكوّن عديم حالة بحالة مفضلة وحدث تبديل. (2) `IconButton` زر أيقونة بدور تفاعل يعرفه قارئ شاشة. (3) `Modifier.size(48.dp)` منطقة لمس دنيا مريحة لأصابع متنوعة. (4) `Icons.Filled/Outlined` أيقونة ممتلئة أو مفرغة بحسب حالة بصرية. (5) `contentDescription` اسم صوتي يصف فعلًا وحالة لقارئ شاشة لا شكل أيقونة فقط. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `FavoriteButton(isFavorite, onToggle)` is a stateless component with favorite state and toggle event. (2) `IconButton` is an icon button with an interaction role screen readers know. (3) `Modifier.size(48.dp)` is a minimum comfortable touch target for varied fingers. (4) `Icons.Filled/Outlined` is a filled or outlined icon by visual state. (5) `contentDescription` is a spoken name describing action and state to screen readers, not icon shape only. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "زر مفضلة يقرأه TalkBack بفعل وحالة واضحين",
        },
      },
      {
        title: {
          ar: "دلالات وتباين وخط كبير بلا فيض",
          en: "Semantics, contrast, and large font without overflow",
        },
        paragraphs: {
          ar: [
            "بطاقة درس تدمج عنوانًا ووصفًا وتقدمًا في عقدة دلالية واحدة بوصف شامل، وعناوين أقسام بدور عنوان لتنقل قارئ سريع، وحالة اختيار وإنجاز معلنة نصيًا لا لونًا فقط. أيقونة زخرفية وصفها فارغ، وأيقونة فعل وصفها فعل وحالة. ترتيب تنقل صوتي يطابق ترتيب بصري منطقي لا قفزات تخطيط.",
            "معاينة خط كبير 1.3 وتباين وليلي تكشف قص نص وفيض صفوف وأزرار تنكسر. تخطيط مرن بأوزان والتفاف وارتفاعات دنيا لا صلبة، ونص قابل قص بوعي مع وصول كامل عند حاجة. تباين أدوار سمة مزدوجة يضمن قراءة في وضعين.",
          ],
          en: [
            "A lesson card merges title, description, and progress into one semantic node with a comprehensive description; section titles carry heading role for fast reader navigation; selection/completion state is announced textually, not by color only. A decorative icon has empty description; an action icon describes action and state. Voice navigation order matches logical visual order without layout jumps.",
            "Large-font 1.3, contrast, and dark previews reveal text clipping, row overflow, and breaking buttons. Flexible layout with weights, wrapping, and minimum—not rigid—heights, and consciously truncatable text with full access when needed. Paired theme-role contrast guarantees readability in both modes.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun LessonCardUi(lesson: LessonUi) {\n    Card(Modifier.semantics(mergeDescendants = true) {\n        contentDescription =\n            "${lesson.title}، ${if (lesson.done) "منجز" else "غير منجز"}"\n    }) {\n        Column(Modifier.padding(16.dp)) {\n            Text(lesson.title, style = MaterialTheme.typography.titleMedium)\n            Text(if (lesson.done) "منجز" else "تابع الدرس")\n        }\n    }\n}',
          explanation: {
            ar: "دمج دلالي لبطاقة بوصف شامل وحالة نصية؛ قارئ شاشة يسمع وحدة مفهومة لا شظايا متناثرة.",
            en: "Semantic merging for a card with a comprehensive description and textual state; a screen reader hears one understandable unit, not scattered fragments.",
          },
          expectedOutput: "بطاقة درس مقروءة صوتيًا كوحدة واحدة بحالتها",
        },
      },
      {
        title: {
          ar: "تخطيط متكيف بفئات حجم نافذة",
          en: "Adaptive layout by window size classes",
        },
        paragraphs: {
          ar: [
            "فئة عرض مدمجة هاتف شاشة واحدة وشريط سفلي، ومتوسطة سكة تنقل ومحتوى أوسع، وموسعة لوحي قائمة-تفاصيل جنبًا لجنب وشبكة أعمدة. قرار تخطيط بحجم نافذة حالي لا نوع جهاز ثابت، فيتكيف مع تدوير ونافذة مقسمة وقابل طي يفتح ويغلق. مكوّنات قائمة وتفاصيل نفسها يعاد ترتيبها لا نسخ شاشات.",
            "قابل طي بوضع طاولة يضع فيديو أعلى ومحكمات أسفل متجنبًا مفصلة، ووضع كتاب قائمة وتفاصيل بجانبي طي. اختبار معاينات أحجام واتجاهات ولغات وخطوط مصفوفة صغيرة قبل إصدار تكشف فيضًا وتداخلًا رخيصًا.",
          ],
          en: [
            "Compact width class is a phone with one screen and bottom bar; medium has a navigation rail and wider content; expanded tablet has list-detail side by side and grid columns. Layout decision by current window size, not fixed device type, adapting to rotation, split window, and foldable opening/closing. The same list/detail components rearrange, not duplicated screens.",
            "A foldable in tabletop posture puts video above and controls below avoiding the hinge; book posture puts list and detail on fold sides. Testing a small matrix of size/orientation/language/font previews before release reveals overflow and overlap cheaply.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "@Composable\nfun LessonsAdaptive(widthClass: WindowWidthSizeClass) {\n    when (widthClass) {\n        WindowWidthSizeClass.Compact -> LessonListOnly()\n        else -> Row {\n            LessonList(Modifier.weight(1f))\n            LessonDetail(Modifier.weight(2f))\n        }\n    }\n}",
          explanation: {
            ar: "فئة عرض تقرر شاشة واحدة أو قائمة-تفاصيل جنبًا لجنب بمكونات نفسها؛ تكيف بلا نسخ شاشات متضاربة.",
            en: "Width class decides one screen or list-detail side by side with the same components; adaptation without duplicated conflicting screens.",
          },
          expectedOutput: "هاتف قائمة فقط ولوحي قائمة وتفاصيل معًا",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أيقونة فعل بلا وصف محتوى لقارئ شاشة",
          en: "Mistake: action icon without content description for screen readers",
        },
        body: {
          ar: "مستخدم صوتي يسمع زرًا بلا اسم؛ وصف فعل وحالة لكل أيقونة تفاعل.",
          en: "A voice user hears an unnamed button; action/state description for every interactive icon.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ارتفاعات صلبة تقص نص خط كبير",
          en: "Mistake: rigid heights clipping large-font text",
        },
        body: {
          ar: "خط نظام مكبر يفيض حاويات صلبة؛ تخطيط مرن ومعاينة خط كبير دائمًا.",
          en: "Scaled system font overflows rigid containers; flexible layout and large-font preview always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شاشات منسوخة لهاتف ولوحي تتضارب",
          en: "Mistake: duplicated phone/tablet screens conflicting",
        },
        body: {
          ar: "إصلاح ميزة في نسخة ونسيان أخرى؛ مكوّنات نفسها بترتيب متكيف بفئة حجم.",
          en: "Fixing a feature in one copy and forgetting the other; same components in size-class adaptive arrangement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة درس متاحة دلاليًا",
          en: "Exercise: semantically accessible lesson card",
        },
        prompt: {
          ar: "ابنِ بطاقة بدمج دلالي ووصف شامل وحالة نصية ولمس 48dp، واختبر TalkBack وماسح إتاحة وخطًا كبيرًا.",
          en: "Build a card with semantic merging, comprehensive description, textual state, and 48dp touch; test TalkBack, Accessibility Scanner, and large font.",
        },
        requirements: {
          ar: ["قارئ شاشة يسمع بطاقة وحدة بحالتها.", "خط كبير بلا قص أو فيض."],
          en: [
            "Screen reader hears the card as one unit with state.",
            "Large font without clipping or overflow.",
          ],
        },
        hint: {
          ar: "mergeDescendants ووصف شامل وحالة نصية لا لون فقط.",
          en: "mergeDescendants, comprehensive description, and textual state, not color only.",
        },
        solution: {
          language: "kotlin",
          code: 'Card(Modifier.semantics(mergeDescendants = true) {\n    contentDescription = "درس Kotlin، منجز، تقدم 80 بالمئة"\n}) { /* محتوى بطاقة */ }',
          explanation: {
            ar: "وصف شامل واحد يختصر بطاقة لقارئ شاشة بلا شظايا.",
            en: "One comprehensive description summarizes a card for a screen reader without fragments.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قائمة-تفاصيل متكيفة",
          en: "Exercise: adaptive list-detail",
        },
        prompt: {
          ar: "ابنِ شاشة دروس تتكيف: هاتف قائمة ثم تفاصيل، ولوحي جنبًا لجنب بسكة تنقل، بمكونات نفسها ومعاينات أحجام.",
          en: "Build a lessons screen adapting: phone list then detail, tablet side-by-side with navigation rail, same components and size previews.",
        },
        requirements: {
          ar: ["مكونات نفسها بلا نسخ شاشات.", "معاينات مدمج وموسع وRTL سليمة."],
          en: [
            "Same components without duplicated screens.",
            "Compact, expanded, and RTL previews sound.",
          ],
        },
        hint: {
          ar: "فئة عرض نافذة تقرر ترتيبًا لا نوع جهاز ثابت.",
          en: "Window width class decides arrangement, not fixed device type.",
        },
        solution: {
          language: "kotlin",
          code: "val widthClass = currentWindowAdaptiveInfo().windowSizeClass.windowWidthSizeClass\n// مدمج: قائمة فقط، موسع: قائمة وتفاصيل جنبًا لجنب",
          explanation: {
            ar: "حجم نافذة حالي يقود تخطيطًا يتكيف تدويرًا وطيًا ونافذة مقسمة.",
            en: "Current window size drives layout adapting to rotation, folding, and split window.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دلالات إتاحة وصف ودور وحالة لقارئ شاشة لا شكل بصري فقط.",
      "خط كبير وتباين ولمس 48dp وحركة مخفضة معايير إصدار مختبرة.",
      "نصوص موارد وجمع وتنسيق لغة وRTL انعكاس مدروس لا مرآة عمياء.",
      "تخطيط متكيف بفئة حجم نافذة ومكونات نفسها بلا نسخ شاشات.",
      "عربي وRTL وخط كبير مصفوفة معاينة أساسية قبل إصدار.",
    ],
    takeawaysEn: [
      "Accessibility semantics: description, role, and state for screen readers, not visual shape only.",
      "Large font, contrast, 48dp touch, and reduced motion are tested release criteria.",
      "Resource strings, plurals, locale formatting, and considered RTL mirroring, not blind mirroring.",
      "Adaptive layout by window size class with same components, no duplicated screens.",
      "Arabic, RTL, and large font are a primary preview matrix before release.",
    ],
    glossary: [
      {
        term: "الدلالات (Semantics)",
        definition: {
          ar: "معنى عناصر واجهة لقارئ شاشة واختبار آلي.",
          en: "UI element meaning for screen readers and automated tests.",
        },
      },
      {
        term: "وصف المحتوى (Content Description)",
        definition: {
          ar: "اسم صوتي لعنصر بصري يصف فعلًا وحالة.",
          en: "Spoken name for a visual element describing action and state.",
        },
      },
      {
        term: "التدويل (Internationalization)",
        definition: {
          ar: "فصل نصوص وتنسيقات للغات واتجاهات متعددة.",
          en: "Separating strings/formats for multiple languages and directions.",
        },
      },
      {
        term: "فئة حجم النافذة (Window Size Class)",
        definition: {
          ar: "تصنيف عرض وارتفاع نافذة لتخطيط متكيف.",
          en: "Window width/height classification for adaptive layout.",
        },
      },
      {
        term: "منطقة اللمس (Touch Target)",
        definition: {
          ar: "مساحة تفاعل دنيا مريحة لأصابع متنوعة.",
          en: "Minimum comfortable interaction area for varied fingers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Composable\nfun LessonCardUi(lesson: LessonUi) {\n    Card(Modifier.semantics(mergeDescendants = true) {\n        contentDescription =\n            "${lesson.title}، ${if (lesson.done) "منجز" else "غير منجز"}"\n    }) {\n        Column(Modifier.padding(16.dp)) {\n            Text(lesson.title, style = MaterialTheme.typography.titleMedium)\n            Text(if (lesson.done) "منجز" else "تابع الدرس")\n        }\n    }\n}',
    quiz: [
      {
        questionAr: "زر أيقونة مفضلة يسمعه TalkBack بلا اسم. إصلاح دلالي؟",
        questionEn:
          "A favorite icon button is heard by TalkBack unnamed. Semantic fix?",
        optionsAr: [
          "أيقونة أكبر فقط",
          "وصف محتوى يصف فعلًا وحالة إضافة أو إزالة",
          "لون أوضح لأيقونة",
          "إخفاء زر عن قارئ شاشة",
        ],
        optionsEn: [
          "Only a bigger icon",
          "Content description describing add/remove action and state",
          "Clearer icon color",
          "Hide the button from screen readers",
        ],
        answer: 1,
        explanationAr: "معنى صوتي فعل وحالة لا شكل أيقونة وحده.",
        explanationEn:
          "Spoken meaning is action and state, not icon shape alone.",
      },
      {
        questionAr: "خط نظام كبير قص نص بطاقات بارتفاع صلب. علاج تخطيطي؟",
        questionEn:
          "Large system font clips card text with rigid height. Layout cure?",
        optionsAr: [
          "منع تكبير خط داخل تطبيق",
          "خط أصغر قسرًا لكل نص",
          "تخطيط مرن بارتفاعات دنيا والتفاف ومعاينة خط كبير",
          "قص نص بلا وصول كامل دائمًا",
        ],
        optionsEn: [
          "Block font scaling inside the app",
          "Force smaller font for all text",
          "Flexible layout with minimum heights, wrapping, and large-font preview",
          "Always clip text without full access",
        ],
        answer: 2,
        explanationAr: "إتاحة خط كبير تخطيط مرن مختبر لا قمع إعداد مستخدم.",
        explanationEn:
          "Large-font accessibility is tested flexible layout, not suppressing user settings.",
      },
      {
        questionAr:
          "لوحي يعرض قائمة هاتف ضيقة بفراغ هائل وشاشات منسوخة تتضارب. نمط متكيف؟",
        questionEn:
          "A tablet shows a narrow phone list with huge blank and duplicated conflicting screens. Adaptive pattern?",
        optionsAr: [
          "تكبير عناصر هاتف لملء لوحي",
          "نسخة لوحي منفصلة لكل ميزة",
          "منع لوحي من تثبيت تطبيق",
          "فئة حجم نافذة بقائمة-تفاصيل ومكونات نفسها بترتيب متكيف",
        ],
        optionsEn: [
          "Enlarge phone elements to fill tablet",
          "Separate tablet copy per feature",
          "Block tablets from installing the app",
          "Window size class with list-detail and same components in adaptive arrangement",
        ],
        answer: 3,
        explanationAr: "حجم نافذة حالي يرتب مكونات نفسها بلا نسخ.",
        explanationEn:
          "Current window size arranges the same components without duplication.",
      },
      {
        questionAr:
          "حالة إنجاز بلون أخضر فقط لا تصل لضعاف تمييز ألوان وقارئ شاشة. إصلاح؟",
        questionEn:
          "Completion state by green color only reaches neither color-vision deficiency nor screen reader. Fix?",
        optionsAr: [
          "نص وأيقونة وحالة دلالية مع لون لا وحده",
          "أخضر أغمق فقط",
          "وميض حالة منجزة",
          "إخفاء حالة عن واجهة",
        ],
        optionsEn: [
          "Text, icon, and semantic state with color, not color alone",
          "Only darker green",
          "Flash the completed state",
          "Hide state from UI",
        ],
        answer: 0,
        explanationAr: "معنى بقنوات متعددة لا لون وحده.",
        explanationEn: "Meaning by multiple channels, not color alone.",
      },
    ],
  },
  {
    slug: "release-play-signing-aab-flavors-cicd",
    titleAr:
      "النشر على Google Play: توقيع (Signing) وحزمة AAB ونكهات (Flavors) وCI/CD",
    titleEn: "Google Play release: signing, AAB bundle, flavors, and CI/CD",
    summaryAr:
      "إصدار إنتاجي عملية منضبطة لا رفع ملف عشوائي: توقيع تطبيق بمفتاح محمي، وحزمة AAB تولّد APKs مخصصة، ونكهات بيئات، ومسارات اختبار متجر، وCI/CD يبني ويختبر ويرفع بأمان. هذا الدرس يجهز نشرًا قابلًا لتكرار وتراجع ومراقبة أعطال وسياسات متجر بلا مفاجآت رفض أو فقد مفتاح توقيع.",
    summaryEn:
      "A production release is a disciplined process, not random file upload: app signing with a protected key, an AAB bundle generating tailored APKs, environment flavors, store test tracks, and CI/CD building, testing, and uploading safely. This lesson prepares repeatable, rollback-able release with crash monitoring and store policies, without rejection surprises or signing-key loss.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/studio/publish",
    prerequisitesAr: [
      "وحدة إنتاج حتى أداء وإتاحة وتكيف.",
      "بناء إصدار R8 واختبارات هرمية من دروس سابقة.",
    ],
    prerequisitesEn: [
      "Production unit through performance, accessibility, and adaptation.",
      "R8 release build and pyramid tests from previous lessons.",
    ],
    objectivesAr: [
      "بناء حزمة AAB موقعة بمفتاح رفع محمي وتوقيع تطبيق متجر.",
      "ضبط نكهات وأنواع بناء لبيئات تطوير ومرحلي وإنتاج بلا أسرار شيفرة.",
      "إعداد CI/CD يبني ويختبر ويوقّع ويرفع مسار اختبار بأمان أسرار.",
      "نشر تدريجي بمسارات داخلي ومغلق ومفتوح وإنتاج وتراجع مدروس.",
      "مراقبة أعطال وANR ومراجعات وسياسات متجر بعد إصدار.",
    ],
    objectivesEn: [
      "Build a signed AAB with a protected upload key and store app signing.",
      "Configure flavors and build types for dev, staging, and production without code secrets.",
      "Set up CI/CD building, testing, signing, and uploading to a test track with secret safety.",
      "Roll out gradually via internal, closed, open, and production tracks with considered rollback.",
      "Monitor crashes, ANRs, reviews, and store policies after release.",
    ],
    explanationAr: [
      "حزمة تطبيق أندرويد (AAB) صيغة نشر Google Play: ترفع حزمة واحدة فيولّد متجر APKs مخصصة بلغة وكثافة ومعمارية جهاز، فيصغر تنزيل مستخدم. توقيع تطبيق بمفتاح توقيع يديره متجر (Play App Signing) ومفتاح رفع تملكه لرفع حزم؛ فقد مفتاح رفع قابل لإعادة ضبط بتحقق، وفقد مفتاح توقيع بلا إدارة متجر كارثة هوية تطبيق. مفاتيح وكلمات مرور في مخزن أسرار CI لا مستودع شيفرة أبدًا.",
      "نكهات منتج (Product Flavors) وأنواع بناء (Build Types) مصفوفة متغيرات: تطوير ومرحلي وإنتاج بعناوين خادم ومعرفات تطبيق وأيقونات مميزة، وتصحيح وإصدار بتعتيم وتصغير. أسرار بيئة من متغيرات CI ومخزن آمن لا قيم مضمنة تختلف بنكهة. معرف تطبيق إنتاج ثابت هوية متجر، ومعرفات تطوير منفصلة تسمح تثبيت نسخ جنبًا لجنب على جهاز اختبار.",
      "CI/CD خط أنابيب عند دمج أو وسم إصدار: بناء واختبارات وحدوية وواجهة ولقطات، وتوقيع بحقن أسرار مؤقت، ورفع مسار اختبار داخلي، وملاحظات إصدار وملف تعيين R8 لمراقبة أعطال. نشر إنتاج بموافقة بشرية ونشر تدريجي نسبة مستخدمين متصاعدة ومراقبة أعطال وANR ومراجعات عند كل مرحلة؛ تراجع بوقف نشر وإصدار إصلاحي برقم إصدار أعلى لا إعادة رفع رقم نفسه.",
      "سياسات متجر جزء إصدار: خصوصية بيانات وسلامة بيانات (Data Safety) صادقة تطابق شيفرة، وأذونات مبررة، ومحتوى وتصنيف عمري، وهدف SDK حديث بمواعيد متجر. رفض سياسة يعالج بفهم بند وإصلاح حقيقي لا التفاف. مراقبة ما بعد إصدار بأعطال مجمعة وANR ومراجعات وتقييمات تحوّل إصدارًا لتعلم منتج مستمر.",
    ],
    explanationEn: [
      "The Android App Bundle (AAB) is Google Play's publishing format: upload one bundle and the store generates APKs tailored by language, density, and device architecture, shrinking user download. App signing uses a store-managed signing key (Play App Signing) and an upload key you own for uploading bundles; losing an upload key is resettable with verification, losing a signing key without store management is an app-identity catastrophe. Keys and passwords live in CI secret storage, never a code repository.",
      "Product flavors and build types form a variant matrix: dev, staging, and production with server URLs, application IDs, and distinct icons; debug and release with obfuscation and shrinking. Environment secrets come from CI variables and secure storage, not embedded values varying by flavor. Production application ID is fixed store identity; separate dev IDs allow side-by-side installs on a test device.",
      "CI/CD is a pipeline on merge or release tag: build, unit/UI/screenshot tests, signing with temporary secret injection, upload to an internal test track, release notes, and R8 mapping file for crash monitoring. Production release has human approval, gradual rollout by rising user percentage, and crash/ANR/review monitoring per stage; rollback is halting rollout and a fix release with a higher version code, not re-uploading the same number.",
      "Store policies are part of release: honest data-safety declarations matching code, justified permissions, content and age rating, and modern target SDK by store deadlines. A policy rejection is handled by understanding the clause and genuinely fixing, not circumventing. Post-release monitoring of grouped crashes, ANRs, reviews, and ratings turns a release into continuous product learning.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل CI وسياسات، هذا إعداد إصدار بسيط: تصغير وتعتيم وموارد مقلصة لبناء نشر. لاحظ أن إصدارًا يختلف عن تطوير.",
          ],
          en: [
            "Before CI and policies, here is a simple release setup: shrinking, obfuscation, and resource reduction for a publishing build. Notice release differs from debug.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'android {\n    buildTypes {\n        release {\n            isMinifyEnabled = true\n            isShrinkResources = true\n            proguardFiles(\n                getDefaultProguardFile("proguard-android-optimize.txt"),\n                "proguard-rules.pro")\n        }\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `buildTypes { release { ... } }` نوع بناء إصدار منفصل عن تصحيح تطوير. (2) `isMinifyEnabled = true` تصغير وتعتيم شيفرة R8 لحزمة أصغر وأصعب قراءة. (3) `isShrinkResources = true` تقليص موارد غير مستخدمة من حزمة نشر. (4) `proguardFiles` قواعد إبقاء لنماذج تسلسل ومكتبات انعكاس مختبرة إصداريًا. (5) بناء إصدار يُختبر فعليًا قبل رفع لأن تعتيمًا قد يكسر صامتًا. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `buildTypes { release { ... } }` is a release build type separate from debug. (2) `isMinifyEnabled = true` enables R8 code shrinking/obfuscation for a smaller, harder-to-read package. (3) `isShrinkResources = true` shrinks unused resources from the publishing package. (4) `proguardFiles` are keep rules for serialization models and reflection libraries, release-tested. (5) The release build is actually tested before upload because obfuscation can silently break things. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "بناء إصدار مصغر معتم جاهز لاختبار فعلي قبل رفع",
        },
      },
      {
        title: {
          ar: "توقيع وحزمة AAB ومسارات متجر",
          en: "Signing, AAB bundle, and store tracks",
        },
        paragraphs: {
          ar: [
            "مفتاح رفع يوقّع حزمة ترفعها، ومتجر يعيد توقيع APKs مولدة بمفتاح توقيع تطبيق يديره بأمان وترقية مفاتيح. نسخة احتياطية مشفرة لمفتاح رفع وكلمات مروره في مخزن أسرار فريق لا جهاز مطور وحيد. رقم إصدار (versionCode) متصاعد دائمًا لكل رفع، واسم إصدار (versionName) بشري لملاحظات ومراجعات.",
            "مسارات متجر تدرج ثقة: داخلي لفريق سريع، ومغلق لمختبرين مدعوين، ومفتوح لعامة اختبار، وإنتاج بنشر تدريجي نسبي. كل مسار ملاحظات إصدار واختبار قبول قبل تصعيد. نشر تدريجي يوقف عند أعطال مرتفعة قبل وصول كل مستخدمين.",
          ],
          en: [
            "An upload key signs the bundle you upload; the store re-signs generated APKs with a managed app signing key securely with key upgrade. An encrypted backup of the upload key and passwords lives in team secret storage, not one developer's machine. Version code always ascends per upload; version name is human-facing for notes and reviews.",
            "Store tracks graduate trust: internal for fast team testing, closed for invited testers, open for public testing, and production with gradual percentage rollout. Each track has release notes and acceptance testing before promotion. Gradual rollout halts on elevated crashes before reaching all users.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "// توليد حزمة نشر موقعة بمفتاح رفع من مخزن أسرار CI\n// ./gradlew bundleRelease\n// رفع AAB لمسار داخلي ثم مغلق ثم إنتاج تدريجي\n// versionCode متصاعد دائمًا وملاحظات إصدار لكل مسار",
          explanation: {
            ar: "حزمة AAB موقعة بمفتاح رفع محمي ومسارات تدرج ثقة؛ نشر إنتاج قرار مراقب لا رفع أعمى.",
            en: "A signed AAB with a protected upload key and trust-graduating tracks; production release is a monitored decision, not a blind upload.",
          },
          expectedOutput: "حزمة نشر على مسار داخلي جاهزة تدرجًا مراقبًا",
        },
      },
      {
        title: {
          ar: "CI/CD بأسرار آمنة ومراقبة ما بعد إصدار",
          en: "CI/CD with safe secrets and post-release monitoring",
        },
        paragraphs: {
          ar: [
            "خط CI عند طلب دمج: بناء واختبارات وحدوية وواجهة ولقطات وتحليل ثابت، وعند وسم إصدار: توقيع بحقن أسرار مؤقت من مخزن CI ورفع مسار داخلي وملف تعيين R8. أسرار لا تطبع سجلات ولا تحفظ قطعًا بناء عامة. موافقة بشرية قبل إنتاج ونشر تدريجي بمراقبة أعطال وANR ومراجعات عند كل نسبة.",
            "مراقبة أعطال مجمعة بتتبعات مفكوكة تعتيم بملف تعيين، وANR بعناوين خيوط، ومراجعات مستخدمين بموضوعات متكررة. إصدار إصلاحي سريع برقم أعلى ووقف نشر متدرج عند عطل حرج خطة تراجع معلنة قبل حاجتها.",
          ],
          en: [
            "A CI pipeline on pull request: build, unit/UI/screenshot tests, and static analysis; on release tag: signing with temporary secret injection from CI storage, internal-track upload, and R8 mapping file. Secrets never print to logs or persist in public build artifacts. Human approval before production and gradual rollout monitoring crashes, ANRs, and reviews per percentage.",
            "Grouped crash monitoring with mapping-deobfuscated traces, ANRs with thread titles, and user reviews by recurring themes. A fast fix release with a higher number and halting gradual rollout on a critical crash is a rollback plan declared before needing it.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "# خط إصدار مبسط: اختبار ثم توقيع ثم رفع داخلي\n# - ./gradlew test lint bundleRelease\n# - رفع AAB وملف تعيين R8 لمسار داخلي بأسرار CI مؤقتة\n# - موافقة بشرية قبل إنتاج تدريجي مراقب",
          explanation: {
            ar: "خط إصدار آلي باختبار وتوقيع آمن ورفع داخلي؛ إنتاج بموافقة بشرية ونشر تدريجي مراقب.",
            en: "An automated release pipeline with testing, safe signing, and internal upload; production by human approval and monitored gradual rollout.",
          },
          expectedOutput: "إصدار آلي مختبر على مسار داخلي بأسرار محمية",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح توقيع أو كلمة مروره في مستودع شيفرة",
          en: "Mistake: signing key or its password in a code repository",
        },
        body: {
          ar: "تسرب مستودع يسرق هوية تطبيق؛ مخزن أسرار CI ونسخة احتياطية مشفرة فريقية.",
          en: "A repository leak steals app identity; CI secret storage and encrypted team backup.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر إنتاج كامل دفعة واحدة بلا تدرج ومراقبة",
          en: "Mistake: full production release at once without gradual rollout and monitoring",
        },
        body: {
          ar: "عطل حرج يصل كل مستخدمين قبل اكتشاف؛ مسارات ونشر تدريجي ووقف عند أعطال.",
          en: "A critical crash reaches all users before discovery; tracks, gradual rollout, and halt on crashes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلامة بيانات متجر لا تطابق شيفرة فعلية",
          en: "Mistake: store data-safety declaration mismatching actual code",
        },
        body: {
          ar: "رفض سياسة وفقد ثقة مستخدم؛ إعلان صادق يراجع مع كل تغيير جمع بيانات.",
          en: "Policy rejection and lost user trust; an honest declaration reviewed with every data-collection change.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حزمة إصدار موقعة لمسار داخلي",
          en: "Exercise: signed release bundle to an internal track",
        },
        prompt: {
          ar: "ابنِ AAB إصدار معتمًا واختبره فعليًا وارفعه مسارًا داخليًا بملاحظات وملف تعيين ومراقبة أعطال مهيأة.",
          en: "Build an obfuscated release AAB, actually test it, and upload to an internal track with notes, mapping file, and crash monitoring ready.",
        },
        requirements: {
          ar: [
            "بناء إصدار مختبر لا تطوير فقط.",
            "مفتاح رفع في مخزن أسرار لا مستودع.",
          ],
          en: [
            "Release build tested, not debug only.",
            "Upload key in secret storage, not a repository.",
          ],
        },
        hint: {
          ar: "bundleRelease ومسار داخلي أول تدرج ثقة نشر.",
          en: "bundleRelease and an internal track are the first release-trust graduation.",
        },
        solution: {
          language: "bash",
          code: "./gradlew test lint bundleRelease\n# رفع app-release.aab لمسار داخلي وملف تعيين R8 لمراقبة أعطال",
          explanation: {
            ar: "بناء واختبار وحزمة نشر بأمر واحد قابل تكرار في CI.",
            en: "Build, test, and publishing bundle in one repeatable CI command.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة نشر تدريجي وتراجع",
          en: "Exercise: gradual rollout and rollback plan",
        },
        prompt: {
          ar: "اكتب خطة نسب نشر ومراقبة أعطال وANR ومراجعات وعتبات وقف وإصدار إصلاحي برقم أعلى.",
          en: "Write a rollout-percentage plan with crash/ANR/review monitoring, halt thresholds, and a higher-number fix release.",
        },
        requirements: {
          ar: [
            "عتبات وقف معلنة قبل نشر.",
            "تراجع بإصلاح أعلى رقمًا لا إعادة رفع نفسه.",
          ],
          en: [
            "Halt thresholds declared before rollout.",
            "Rollback by higher-number fix, not re-uploading the same.",
          ],
        },
        hint: {
          ar: "نشر تدريجي مراقب قرار مخاطرة محسوب لا أمل.",
          en: "Monitored gradual rollout is a calculated risk decision, not hope.",
        },
        solution: {
          language: "kotlin",
          code: "val rollout = listOf(1, 10, 50, 100) // نسب مستخدمين بمراقبة بين كل مرحلة",
          explanation: {
            ar: "نسب متصاعدة بمراقبة أعطال بين مراحل نشر إنتاج.",
            en: "Rising percentages with crash monitoring between production rollout stages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AAB حزمة نشر تولّد APKs مخصصة أصغر لكل جهاز.",
      "مفتاح رفع محمي بمخزن أسرار وتوقيع تطبيق يديره متجر.",
      "نكهات بيئات بلا أسرار شيفرة ومعرف إنتاج ثابت هوية.",
      "CI/CD اختبار وتوقيع ورفع داخلي وإنتاج بموافقة وتدرج مراقب.",
      "سياسات وسلامة بيانات صادقة ومراقبة أعطال بعد إصدار.",
    ],
    takeawaysEn: [
      "AAB is the publishing bundle generating smaller tailored APKs per device.",
      "Protected upload key in secret storage; store-managed app signing.",
      "Environment flavors without code secrets; fixed production ID identity.",
      "CI/CD tests, signs, uploads internally; production by approval and monitored gradual rollout.",
      "Honest policies/data safety and post-release crash monitoring.",
    ],
    glossary: [
      {
        term: "حزمة التطبيق (AAB)",
        definition: {
          ar: "صيغة نشر تولّد APKs مخصصة لكل جهاز.",
          en: "Publishing format generating tailored APKs per device.",
        },
      },
      {
        term: "مفتاح الرفع (Upload Key)",
        definition: {
          ar: "مفتاح توقيع حزمة ترفعها لمتجر يعيد توقيعها.",
          en: "Key signing a bundle you upload for store re-signing.",
        },
      },
      {
        term: "النكهة (Product Flavor)",
        definition: {
          ar: "متغير بيئة بمعرف وخادم وأيقونة مميزة.",
          en: "Environment variant with distinct ID, server, and icon.",
        },
      },
      {
        term: "النشر التدريجي (Gradual Rollout)",
        definition: {
          ar: "إصدار إنتاج بنسب مستخدمين متصاعدة مراقبة.",
          en: "Production release by rising monitored user percentages.",
        },
      },
      {
        term: "سلامة البيانات (Data Safety)",
        definition: {
          ar: "إعلان متجر صادق بجمع بيانات ومشاركتها.",
          en: "Honest store declaration of data collection and sharing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// توليد حزمة نشر موقعة بمفتاح رفع من مخزن أسرار CI\n// ./gradlew bundleRelease\n// رفع AAB لمسار داخلي ثم مغلق ثم إنتاج تدريجي\n// versionCode متصاعد دائمًا وملاحظات إصدار لكل مسار",
    quiz: [
      {
        questionAr: "مفتاح توقيع وكلمة مروره في مستودع شيفرة فريق. خطر وعلاج؟",
        questionEn:
          "Signing key and password in a team code repository. Risk and cure?",
        optionsAr: [
          "مستودع خاص آمن مطلقًا دائمًا",
          "كلمة مرور طويلة تكفي في شيفرة",
          "تسرب يسرق هوية تطبيق؛ مخزن أسرار CI ونسخة مشفرة فريقية",
          "حذف مفتاح بعد كل إصدار",
        ],
        optionsEn: [
          "A private repository is always absolutely safe",
          "A long password suffices in code",
          "Leak steals app identity; CI secret storage and encrypted team backup",
          "Delete the key after each release",
        ],
        answer: 2,
        explanationAr: "أسرار توقيع خارج شيفرة في مخزن مخصص محمي.",
        explanationEn:
          "Signing secrets live outside code in dedicated protected storage.",
      },
      {
        questionAr: "عطل حرج وصل كل مستخدمين بنشر كامل فوري. عملية إصدار أأمن؟",
        questionEn:
          "A critical crash reached all users via immediate full release. Safer release process?",
        optionsAr: [
          "نشر أسرع ليتجاوز عطلًا",
          "إخفاء أعطال عن مراقبة",
          "إعادة رفع رقم إصدار نفسه مصلحًا",
          "مسارات اختبار ونشر تدريجي مراقب بعتبات وقف وإصلاح أعلى رقمًا",
        ],
        optionsEn: [
          "Faster release to outrun the crash",
          "Hide crashes from monitoring",
          "Re-upload the same version number fixed",
          "Test tracks and monitored gradual rollout with halt thresholds and higher-number fix",
        ],
        answer: 3,
        explanationAr: "تدرج ومراقبة يحصران عطلًا قبل تعميمه.",
        explanationEn:
          "Graduation and monitoring contain a crash before generalizing it.",
      },
      {
        questionAr:
          "سلامة بيانات متجر تنفي جمع موقع وتطبيق يجمعه فعلًا. نتيجة وعلاج؟",
        questionEn:
          "Store data safety denies location collection while the app actually collects it. Result and cure?",
        optionsAr: [
          "رفض سياسة وفقد ثقة؛ إعلان صادق يطابق شيفرة ويراجع كل تغيير",
          "إعلان تسويقي لا علاقة له بشيفرة",
          "حذف موقع من وصف فقط يكفي",
          "متجر لا يتحقق أبدًا",
        ],
        optionsEn: [
          "Policy rejection and lost trust; honest declaration matching code, reviewed per change",
          "A marketing declaration unrelated to code",
          "Removing location from description only suffices",
          "The store never verifies",
        ],
        answer: 0,
        explanationAr: "إعلان متجر عقد صدق مع مستخدم ومراجع.",
        explanationEn:
          "A store declaration is an honesty contract with users and reviewers.",
      },
      {
        questionAr:
          "بناء إصدار معتم لم يختبر وكسر تسلسلًا إنتاجيًا. بوابة إصدار؟",
        questionEn:
          "An untested obfuscated release build broke production serialization. Release gate?",
        optionsAr: [
          "بناء تطوير ناجح يكفي دائمًا",
          "اختبار بناء إصدار فعليًا ومسار داخلي قبل إنتاج تدريجي",
          "إلغاء تعتيم كل إصدار نهائيًا",
          "نشر إنتاج يكتشف كسرًا أسرع",
        ],
        optionsEn: [
          "A successful debug build always suffices",
          "Actually test the release build and internal track before gradual production",
          "Abolish obfuscation every release permanently",
          "Production release discovers breakage faster",
        ],
        answer: 1,
        explanationAr: "إصدار كما ينشر يختبر قبل مستخدمين.",
        explanationEn: "Release as published is tested before users.",
      },
    ],
  },
  {
    slug: "android-capstone-production-app",
    titleAr: "المشروع الختامي: تطبيق أندرويد إنتاجي أصلي بروبرك 100 نقطة",
    titleEn:
      "Capstone: a production native Android app with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كاملًا: تطبيق أندرويد أصلي بـKotlin وCompose ومعمارية MVVM وبيانات دون اتصال أولًا ومزامنة وأذونات وإشعارات وأمن وأداء وإتاحة ونشر متجر، يقدم بروبرك 100 نقطة بأدلة قابلة تحقق وشهادة إتمام عند اجتياز بوابات وحدات 60% وامتحان نهائي ومشروع مثبت باختبارات وقياسات لا ادعاءات.",
    summaryEn:
      "A capstone integrating the whole course: a native Android app with Kotlin, Compose, MVVM architecture, offline-first data and sync, permissions, notifications, security, performance, accessibility, and store release, presented under a 100-point rubric with verifiable evidence and a completion certificate on passing 60% unit gates, a final exam, and a project proven by tests and measurements, not claims.",
    duration: "180 دقيقة",
    source: "https://developer.android.com/jetpack/compose",
    prerequisitesAr: [
      "الكورس كاملًا: وحدات أساس ومعمارية وبيانات وإنتاج.",
      "بوابات وحدات بحد 60% ومشروعا وحدتين سابقتان.",
    ],
    prerequisitesEn: [
      "The whole course: foundations, architecture/data, and production units.",
      "Unit gates at 60% and the two previous unit projects.",
    ],
    objectivesAr: [
      "تصميم وبناء تطبيق أصلي كامل بمعمارية وبيانات ومزامنة وإنتاج.",
      "تقديم أدلة روبرك: اختبارات وقياسات ولقطات ومسار متجر داخلي.",
      "الدفاع عن قرارات معمارية وأمنية وأدائية ببدائل ومقايضات موثقة.",
      "إثبات إتاحة وRTL وخط كبير ووضع ليلي وتكيف أحجام شاشة.",
      "خطة تحسين ما بعد إصدار بمخاطر متبقية ومالكين ومواعيد.",
    ],
    objectivesEn: [
      "Design and build a complete native app with architecture, data, sync, and production.",
      "Present rubric evidence: tests, measurements, screenshots, and an internal store track.",
      "Defend architecture, security, and performance decisions with documented alternatives and trade-offs.",
      "Prove accessibility, RTL, large font, dark mode, and screen-size adaptation.",
      "A post-release improvement plan with residual risks, owners, and dates.",
    ],
    explanationAr: [
      "مشروع ختامي مقترح تطبيق تعلم أو مهام أو متجر صغير بثلاثة أقسام عليا على الأقل: قائمة وتفاصيل ونموذج وملف وإعدادات، وبيانات Room دون اتصال أولًا ومزامنة شبكة وطابور صادر، وإذن واحد مبرر بمنتقي أو سياق، وإشعار بقناة ورابط عميق، وميزة عتاد واحدة كاميرا أو موقع أو وسائط عند ملاءمة منتج. نطاق مضبوط مكتمل أثمن من نطاق ضخم نصف منجز.",
      "روبرك 100 نقطة يوزع: واجهة Compose وتخطيط وسمات 15، معمارية MVVM وحقن واختبارات 15، بيانات Room وشبكة ودون اتصال ومزامنة 20، أذونات وإشعارات وعتاد 10، أمن وخصوصية 10، أداء وبدء وذاكرة وحزمة 10، إتاحة وتدويل وتكيف 10، نشر متجر وCI ومراقبة وتوثيق 10. كل بند بدليل قابل تحقق: اختبار ناجح أو قياس جهاز أو لقطة أو مسار داخلي، لا شرائح ادعاء.",
      "دفاع مشروع يشرح قرارات ومقايضات: لماذا أصلي لا عابر منصات لهذا منتج، ولماذا قاعدة مصدر حقيقة، وسياسة تعارض مزامنة، ونموذج تهديد أمني، وقياسات أداء قبل وبعد، وحدود إتاحة وتكيف مختبرة. بدائل مرفوضة بأسباب تثبت نضجًا هندسيًا أكثر من قائمة تقنيات مستخدمة.",
      "شهادة إتمام ترتبط باجتياز بوابات وحدات بحد 60% وامتحان نهائي ومشروع روبرك، وتمثل قدرة عملية: بناء تطبيق أصلي إنتاجي من شاشة أولى حتى متجر بمعمارية وبيانات وأمن وأداء وإتاحة واختبارات. مهارة تثبت بمنتج وأدلة لا حفظ مصطلحات، وخطة تحسين تالية بمخاطر متبقية ومالكين ومواعيد تكمل احترافية تقديم.",
    ],
    explanationEn: [
      "A suggested capstone is a learning, tasks, or small-store app with at least three top sections: list, detail, form, profile, and settings; Room offline-first data with network sync and outbox; one justified permission via picker or context; a notification with channel and deep link; and one hardware feature—camera, location, or media—where product-fitting. A controlled complete scope is worth more than a huge half-finished one.",
      "The 100-point rubric allocates: Compose UI, layout, and themes 15; MVVM architecture, injection, and tests 15; Room/network/offline-first/sync data 20; permissions, notifications, and hardware 10; security and privacy 10; performance, startup, memory, and package 10; accessibility, i18n, and adaptation 10; store release, CI, monitoring, and documentation 10. Each item with verifiable evidence: a passing test, device measurement, screenshot, or internal track—not claim slides.",
      "Project defense explains decisions and trade-offs: why native over cross-platform for this product, why the database is source of truth, sync conflict policy, security threat model, before/after performance measurements, and tested accessibility/adaptation limits. Rejected alternatives with reasons prove engineering maturity more than a used-technology list.",
      "A completion certificate ties to passing unit gates at 60%, a final exam, and a rubric project, representing practical ability: building a production native app from first screen to store with architecture, data, security, performance, accessibility, and tests. Skill proven by product and evidence, not term memorization; a next improvement plan with residual risks, owners, and dates completes professional presentation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل روبرك وتقديم، هذه درجة ذاتية صغيرة بنود مشروعك: احسب مجموعًا وحدد أضعف بند لتحسينه أولًا.",
          ],
          en: [
            "Before rubric and presentation, here is a small self-score of your project items: compute a total and identify the weakest item to improve first.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val rubric = mapOf(\n    "ui" to (13 to 15),\n    "architecture_tests" to (14 to 15),\n    "data_sync" to (17 to 20),\n    "permissions_notifications" to (8 to 10),\n    "security" to (9 to 10),\n    "performance" to (8 to 10),\n    "accessibility" to (9 to 10),\n    "release_docs" to (8 to 10),\n)\nval total = rubric.values.sumOf { it.first }\nprintln("TOTAL $total / 100")',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `val rubric = mapOf(...)` خريطة بنود روبرك بدرجة محققة وقصوى لكل بند. (2) كل بند وزن يعكس أهمية معمارية وبيانات وإنتاج في مشروع كامل. (3) `sumOf { it.first }` جمع درجات محققة فقط لا قصوى. (4) `println("TOTAL ...")` مجموع ذاتي يقارن بأدلة لا انطباع عام. (5) أضعف بند نسبة لقصواه أولوية تحسين قبل تقديم نهائي. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `val rubric = mapOf(...)` maps rubric items to achieved and maximum scores. (2) Each item weight reflects architecture, data, and production importance in a complete project. (3) `sumOf { it.first }` sums achieved scores only, not maxima. (4) `println("TOTAL ...")` is a self-total compared against evidence, not general impression. (5) The weakest item relative to its maximum is the improvement priority before final presentation. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "TOTAL 86 / 100",
        },
      },
      {
        title: {
          ar: "روبرك 100 نقطة بأدلة قابلة تحقق",
          en: "100-point rubric with verifiable evidence",
        },
        paragraphs: {
          ar: [
            "واجهة 15: Compose حالة مرفوعة وقوائم مفاتيح ونماذج متحقق وسمة ليلي. معمارية واختبارات 15: MVVM وحالة واحدة وحقن وهرم اختبار ناجح في CI. بيانات ومزامنة 20: Room وشبكة مصنفة أخطاء ودون اتصال أولًا وطابور وWorkManager وتعاض سياسة. أذونات وإشعارات وعتاد 10: أقل وصول وقنوات ورابط عميق وميزة عتاد بديل رفض.",
            "أمن 10: نموذج تهديد وKeystore وHTTPS ومكونات ضيقة ولا سر حزمة. أداء 10: قياسات بدء وإطارات وذاكرة وحزمة وملف أساس على جهاز متوسط. إتاحة وتكيف 10: TalkBack وخط كبير وتباين وRTL وأحجام شاشة بلقطات. نشر وتوثيق 10: AAB مسار داخلي وCI ومراقبة أعطال وREADME قرارات وخطة تحسين. نقطة بلا دليل صفر مهما حسنت نية.",
          ],
          en: [
            "UI 15: Compose hoisted state, keyed lists, validated forms, dark theme. Architecture/tests 15: MVVM, one state, injection, and a passing test pyramid in CI. Data/sync 20: Room, classified-error network, offline-first, outbox, WorkManager, and conflict policy. Permissions/notifications/hardware 10: least access, channels, deep link, and a hardware feature with denial fallback.",
            "Security 10: threat model, Keystore, HTTPS, narrow components, no package secret. Performance 10: startup/frame/memory/package measurements and Baseline Profile on a mid-range device. Accessibility/adaptation 10: TalkBack, large font, contrast, RTL, and screen sizes with screenshots. Release/docs 10: internal-track AAB, CI, crash monitoring, decision README, and improvement plan. A point without evidence is zero, however good the intent.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "// أدلة روبرك: اختبارات CI خضراء، قياسات جهاز متوسط،\n// لقطات ليلي وRTL وخط كبير ولوحي، مسار متجر داخلي،\n// نموذج تهديد وسياسة تعارض وخطة تحسين بمالكين ومواعيد",
          explanation: {
            ar: "أدلة محددة لكل بند روبرك تحوّل تقديمًا من ادعاءات إلى تحقق مستقل سريع.",
            en: "Specific evidence per rubric item turns presentation from claims into quick independent verification.",
          },
          expectedOutput: "ملف أدلة روبرك كامل قابل تحقق بندًا بندًا",
        },
        table: {
          title: {
            ar: "روبرك مشروع ختامي 100 نقطة",
            en: "Capstone project 100-point rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة Compose وسمة",
                "15",
                "لقطات وقوائم ونماذج عاملة",
              ],
              cellsEn: [
                "Compose UI and theme",
                "15",
                "Screenshots, working lists/forms",
              ],
            },
            {
              cellsAr: ["معمارية وحقن واختبارات", "15", "CI أخضر وهرم اختبار"],
              cellsEn: [
                "Architecture, injection, tests",
                "15",
                "Green CI and test pyramid",
              ],
            },
            {
              cellsAr: [
                "بيانات ومزامنة دون اتصال",
                "20",
                "طيران ثم رفع مرة واحدة مثبت",
              ],
              cellsEn: [
                "Offline data and sync",
                "20",
                "Airplane write then exactly-once upload proven",
              ],
            },
            {
              cellsAr: [
                "أذونات وإشعارات وعتاد",
                "10",
                "أقل وصول وقناة ورابط عميق",
              ],
              cellsEn: [
                "Permissions, notifications, hardware",
                "10",
                "Least access, channel, deep link",
              ],
            },
            {
              cellsAr: ["أمن وخصوصية", "10", "نموذج تهديد وKeystore وHTTPS"],
              cellsEn: [
                "Security and privacy",
                "10",
                "Threat model, Keystore, HTTPS",
              ],
            },
            {
              cellsAr: ["أداء وحزمة", "10", "قياسات جهاز متوسط وملف أساس"],
              cellsEn: [
                "Performance and package",
                "10",
                "Mid-range measurements and Baseline Profile",
              ],
            },
            {
              cellsAr: ["إتاحة وتدويل وتكيف", "10", "TalkBack وRTL وخط ولوحي"],
              cellsEn: [
                "Accessibility, i18n, adaptation",
                "10",
                "TalkBack, RTL, font, tablet",
              ],
            },
            {
              cellsAr: [
                "نشر وCI وتوثيق",
                "10",
                "مسار داخلي ومراقبة وخطة تحسين",
              ],
              cellsEn: [
                "Release, CI, documentation",
                "10",
                "Internal track, monitoring, improvement plan",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نطاق مكتمل مضبوط يفوز ضخمًا نصف منجز",
            en: "Tip: a controlled complete scope beats a huge half-finished one",
          },
          body: {
            ar: "ثلاثة أقسام كاملة مختبرة منشورة أثمن روبرك ومعرض أعمال من عشر ميزات مكسورة.",
            en: "Three complete tested published sections are worth more rubric and portfolio than ten broken features.",
          },
        },
      },
      {
        title: {
          ar: "دفاع قرارات وخطة تحسين ما بعد إصدار",
          en: "Decision defense and post-release improvement plan",
        },
        paragraphs: {
          ar: [
            "دفاع يقدم مشكلة منتج ونطاقًا، ومعمارية وبيانات ومزامنة، وأمنًا وأداء وإتاحة، ونشرًا ومراقبة، ثم حدودًا ومخاطر متبقية بصدق. كل قرار ببديل مرفوض وسبب: أصلي لعتاد وأداء، وقاعدة مصدر حقيقة لانقطاع شبكة، وسياسة تعارض لطبيعة بيانات، وملف أساس بقياس مكسب. أسئلة دفاع تجيب بأدلة مشروع لا مصطلحات محفوظة.",
            "خطة تحسين تالية مرتبة أثرًا ومخاطرة: إصلاح أعطال مراقبة، وميزة مستخدم مطلوبة، ودين تقني مقاس، وكل بند مالك وموعد ومعيار نجاح. مشروع ختامي بداية منتج حي لا نهاية تعلم؛ شهادة تمثل قدرة مثبتة ومسار نمو موثق.",
          ],
          en: [
            "Defense presents product problem and scope; architecture, data, and sync; security, performance, and accessibility; release and monitoring; then honest limits and residual risks. Each decision with a rejected alternative and reason: native for hardware/performance, database source of truth for network interruption, conflict policy by data nature, Baseline Profile by measured gain. Defense questions are answered with project evidence, not memorized terms.",
            "A next improvement plan ordered by impact and risk: monitored crash fixes, a requested user feature, measured technical debt, each item with owner, date, and success criterion. A capstone is the start of a living product, not the end of learning; the certificate represents proven ability and a documented growth path.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "// دفاع مشروع: مشكلة ونطاق، معمارية وبيانات، أمن وأداء وإتاحة،\n// نشر ومراقبة، حدود ومخاطر متبقية، خطة تحسين بمالكين ومواعيد",
          explanation: {
            ar: "هيكل دفاع بقرارات وبدائل وأدلة وحدود صادقة؛ نضج هندسي يظهر في مقايضات موثقة.",
            en: "A defense structure with decisions, alternatives, evidence, and honest limits; engineering maturity shows in documented trade-offs.",
          },
          expectedOutput: "تقديم مشروع مقنع بأدلة وحدود وخطة تالية",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ضخم نصف منجز بلا اختبار ونشر",
          en: "Mistake: huge half-finished scope without testing or release",
        },
        body: {
          ar: "روبرك يكافئ اكتمالًا مثبتًا لا عدد ميزات مكسورة؛ نطاق مضبوط كامل أولًا.",
          en: "The rubric rewards proven completeness, not broken feature count; controlled complete scope first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقاط روبرك بادعاءات بلا أدلة",
          en: "Mistake: rubric points by claims without evidence",
        },
        body: {
          ar: "اختبار وقياس ولقطة ومسار داخلي أدلة؛ نقطة بلا دليل صفر.",
          en: "Tests, measurements, screenshots, and internal track are evidence; a point without evidence is zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء حدود ومخاطر متبقية في دفاع",
          en: "Mistake: hiding limits and residual risks in defense",
        },
        body: {
          ar: "صدق حدود وخطة تحسين بمالكين ومواعيد نضج مهني لا ضعف تقديم.",
          en: "Honest limits and an improvement plan with owners/dates are professional maturity, not presentation weakness.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروع وروبرك أدلة",
          en: "Exercise: project plan and evidence rubric",
        },
        prompt: {
          ar: "اكتب نطاق مشروعك وأقسامًا وبيانات ومزامنة وأمنًا وأداء وإتاحة ونشرًا مربوطة ببنود روبرك 100 وأدلة كل بند.",
          en: "Write your project scope, sections, data/sync, security, performance, accessibility, and release mapped to 100-point rubric items and each item's evidence.",
        },
        requirements: {
          ar: [
            "دليل محدد قابل تحقق لكل بند.",
            "نطاق مضبوط مكتمل لا قائمة أمنيات ضخمة.",
          ],
          en: [
            "Specific verifiable evidence per item.",
            "Controlled complete scope, not a huge wish list.",
          ],
        },
        hint: {
          ar: "ابدأ من أدلة روبرك واعمل عكسيًا لميزات واختبارات تنتجها.",
          en: "Start from rubric evidence and work backward to features and tests producing it.",
        },
        solution: {
          language: "kotlin",
          code: 'val plan = mapOf(\n    "data_sync" to "airplane write, exactly-once upload test",\n    "performance" to "Macrobenchmark on mid-range device",\n    "accessibility" to "TalkBack + RTL + large-font screenshots",\n    "release" to "internal track AAB + crash monitoring",\n)',
          explanation: {
            ar: "خطة مربوطة بأدلة روبرك منذ بداية لا تجميع أدلة أخيرًا.",
            en: "A plan mapped to rubric evidence from the start, not evidence gathered last.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دفاع تجريبي بأسئلة مقايضات",
          en: "Exercise: mock defense with trade-off questions",
        },
        prompt: {
          ar: "حضّر إجابات أدلة لأسئلة: لماذا أصلي، سياسة تعارض، نموذج تهديد، قياس أداء، حدود إتاحة، وخطة تحسين.",
          en: "Prepare evidence answers for: why native, conflict policy, threat model, performance measurement, accessibility limits, and improvement plan.",
        },
        requirements: {
          ar: [
            "كل إجابة بديل مرفوض وسبب ودليل مشروع.",
            "حدود ومخاطر متبقية معلنة بصدق.",
          ],
          en: [
            "Each answer has a rejected alternative, reason, and project evidence.",
            "Limits and residual risks honestly declared.",
          ],
        },
        hint: {
          ar: "دفاع ناضج مقايضات موثقة لا قائمة تقنيات.",
          en: "A mature defense is documented trade-offs, not a technology list.",
        },
        solution: {
          language: "kotlin",
          code: 'val defense = listOf(\n    "why native", "conflict policy", "threat model",\n    "performance numbers", "accessibility limits", "next plan",\n)',
          explanation: {
            ar: "أسئلة دفاع متوقعة محضرة بأدلة مشروع محددة.",
            en: "Expected defense questions prepared with specific project evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع كامل مضبوط النطاق أثمن من ضخم نصف منجز.",
      "روبرك 100 بأدلة اختبار وقياس ولقطة ومسار لكل بند.",
      "دفاع قرارات ببدائل مرفوضة ومقايضات وحدود صادقة.",
      "شهادة ببوابات 60% وامتحان نهائي ومشروع مثبت بأدلة.",
      "خطة تحسين بمخاطر متبقية ومالكين ومواعيد تكمل احترافية.",
    ],
    takeawaysEn: [
      "A controlled complete project beats a huge half-finished one.",
      "100-point rubric with test, measurement, screenshot, and track evidence per item.",
      "Decision defense with rejected alternatives, trade-offs, and honest limits.",
      "Certificate via 60% gates, final exam, and evidence-proven project.",
      "Improvement plan with residual risks, owners, and dates completes professionalism.",
    ],
    glossary: [
      {
        term: "روبرك التقييم (Rubric)",
        definition: {
          ar: "بنود نقاط معلنة بأدلة تحقق لكل بند.",
          en: "Declared point items with verification evidence per item.",
        },
      },
      {
        term: "الدفاع (Defense)",
        definition: {
          ar: "شرح قرارات ومقايضات وحدود بأدلة مشروع.",
          en: "Explaining decisions, trade-offs, and limits with project evidence.",
        },
      },
      {
        term: "المخاطر المتبقية (Residual Risks)",
        definition: {
          ar: "مخاطر باقية بعد ضوابط بخطة مالك وموعد.",
          en: "Risks remaining after controls, with owner/date plan.",
        },
      },
      {
        term: "معرض الأعمال (Portfolio)",
        definition: {
          ar: "منتج وأدلة تثبت مهارة لصاحب عمل أو عميل.",
          en: "Product and evidence proving skill to employer or client.",
        },
      },
      {
        term: "بوابة الوحدة (Module Gate)",
        definition: {
          ar: "اختبار وحدة بحد اجتياز 60% قبل تقدم.",
          en: "A unit test with 60% pass threshold before progressing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// أدلة روبرك: اختبارات CI خضراء، قياسات جهاز متوسط،\n// لقطات ليلي وRTL وخط كبير ولوحي، مسار متجر داخلي،\n// نموذج تهديد وسياسة تعارض وخطة تحسين بمالكين ومواعيد",
    quiz: [
      {
        questionAr:
          "مشروع عشر ميزات مكسورة بلا اختبار مقابل ثلاثة أقسام كاملة منشورة مختبرة. روبرك أعلى؟",
        questionEn:
          "Ten broken features untested versus three complete published tested sections. Higher rubric?",
        optionsAr: [
          "عدد ميزات أكبر دائمًا أعلى مهما كسرت",
          "شرائح ادعاء بلا أدلة تكفي",
          "نطاق ضخم يخفي كسورًا بتقديم",
          "نطاق مضبوط مكتمل مثبت بأدلة اختبار ونشر",
        ],
        optionsEn: [
          "More features always higher however broken",
          "Claim slides without evidence suffice",
          "Huge scope hides breakage in presentation",
          "Controlled complete scope proven by test and release evidence",
        ],
        answer: 3,
        explanationAr: "اكتمال مثبت قيمة روبرك ومعرض أعمال حقيقية.",
        explanationEn:
          "Proven completeness is real rubric and portfolio value.",
      },
      {
        questionAr:
          "بند أداء بلا قياس جهاز وادعاء سرعة عامة. تقييم روبرك عادل؟",
        questionEn:
          "A performance item without device measurement and a general speed claim. Fair rubric evaluation?",
        optionsAr: [
          "نقاط ضعيفة؛ أداء يثبت بقياسات جهاز متوسط قبل وبعد",
          "نقاط كاملة بنية حسنة",
          "سرعة محسوسة ذاتيًا تكفي دائمًا",
          "قياس جهاز رائد تطوير وحده يكفي",
        ],
        optionsEn: [
          "Weak points; performance is proven by mid-range device before/after measurements",
          "Full points for good intent",
          "Subjectively felt speed always suffices",
          "Flagship debug-device measurement alone suffices",
        ],
        answer: 0,
        explanationAr: "نقطة بلا دليل قابل تحقق صفر أو ضعيفة.",
        explanationEn: "A point without verifiable evidence is zero or weak.",
      },
      {
        questionAr: "دفاع يخفي حدود إتاحة ومخاطر مزامنة متبقية. أثر مهني؟",
        questionEn:
          "A defense hides accessibility limits and residual sync risks. Professional effect?",
        optionsAr: [
          "تقديم أقوى بإخفاء كل ضعف",
          "ثقة أقل؛ صدق حدود وخطة تحسين بمالكين ومواعيد نضج",
          "حدود لا تذكر في مشروع ختامي أبدًا",
          "مخاطر متبقية تعني فشلًا حتمًا",
        ],
        optionsEn: [
          "Stronger presentation hiding all weakness",
          "Less trust; honest limits and an improvement plan with owners/dates are maturity",
          "Limits are never mentioned in a capstone",
          "Residual risks mean certain failure",
        ],
        answer: 1,
        explanationAr: "نضج هندسي مقايضات وحدود موثقة لا كمال مدعى.",
        explanationEn:
          "Engineering maturity is documented trade-offs and limits, not claimed perfection.",
      },
      {
        questionAr:
          "شهادة إتمام بلا بوابات وحدات وامتحان ومشروع أدلة. معنى مهني؟",
        questionEn:
          "A completion certificate without unit gates, exam, and evidence project. Professional meaning?",
        optionsAr: [
          "شهادة وحدها تثبت مهارة دائمًا",
          "مشروع بلا اختبار يكفي شهادة",
          "ضعيف؛ شهادة قوية ببوابات 60% وامتحان ومشروع مثبت",
          "بوابات وامتحان شكليات بلا قيمة",
        ],
        optionsEn: [
          "A certificate alone always proves skill",
          "An untested project suffices for a certificate",
          "Weak; a strong certificate has 60% gates, exam, and proven project",
          "Gates and exam are worthless formalities",
        ],
        answer: 2,
        explanationAr: "قدرة عملية تثبت بتقييم متعدد ومشروع أدلة.",
        explanationEn:
          "Practical ability is proven by multi-layer assessment and an evidence project.",
      },
    ],
  },
];
