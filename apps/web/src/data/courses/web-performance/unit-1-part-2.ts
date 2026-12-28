import type { CourseLesson } from "@/data/course-types";

export const webPerformanceUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "lighthouse-audits-that-matter",
    titleAr:
      "Lighthouse عمليًا (Lighthouse in Practice): تدقيقات تهم ودرجة لا تُعبد",
    titleEn:
      "Lighthouse in practice: audits that matter and a score not to worship",
    summaryAr:
      "Lighthouse أداة تدقيق مخبرية من Google تفحص الأداء والإتاحة وأفضل الممارسات وSEO، وتعطي درجة أداء مركبة من مقاييس مخبرية موزونة وفرص إصلاح مقدرة. نتعلم تشغيله بسياق صحيح (جوال مقيد، تكرار ووسيط)، وقراءة فرصه وتشخيصاته بترتيب الأثر، ولماذا الدرجة الكاملة ليست هدفًا، وكيف يتحول إلى بوابة CI بميزانيات في وحدة الإنتاج.",
    summaryEn:
      "Lighthouse is Google's lab auditing tool checking performance, accessibility, best practices, and SEO, giving a composite performance score from weighted lab metrics and estimated fix opportunities. We learn to run it in the right context (throttled mobile, repeats and median), read its opportunities and diagnostics by impact, why a perfect score is not the goal, and how it becomes a CI gate with budgets in the production unit.",
    duration: "95 دقيقة",
    source: "https://developer.chrome.com/docs/lighthouse/overview",
    prerequisitesAr: [
      "درسا Core Web Vitals والقياس الميداني والمخبري.",
      "متصفح Chrome أو Chromium بأدوات مطور.",
    ],
    prerequisitesEn: [
      "Core Web Vitals and field-vs-lab lessons.",
      "Chrome or Chromium browser with DevTools.",
    ],
    objectivesAr: [
      "تشغيل Lighthouse بسياق جوال مقيد وتكرار القياس وأخذ الوسيط.",
      "قراءة مقاييسه المخبرية وعلاقتها بـLCP وCLS وTBT وINP الميداني.",
      "ترتيب الفرص والتشخيصات بأثرها الحقيقي لا بترتيب ظهورها فقط.",
      "تجنب عبادة الدرجة: متى تكون 90 كافية ومتى تخفي مشكلة ميدانية.",
      "تشغيل Lighthouse من سطر الأوامر وحفظ تقرير قابل للمقارنة.",
    ],
    objectivesEn: [
      "Run Lighthouse in throttled mobile context, repeat runs, and take the median.",
      "Read its lab metrics and their relation to LCP, CLS, TBT, and field INP.",
      "Rank opportunities and diagnostics by real impact, not only display order.",
      "Avoid score worship: when 90 suffices and when it hides a field problem.",
      "Run Lighthouse from the command line and save a comparable report.",
    ],
    explanationAr: [
      "درجة أداء Lighthouse مركبة موزونة من مقاييس مخبرية أبرزها LCP وCLS وزمن الحجب الكلي TBT (Total Blocking Time: مجموع أجزاء المهام الطويلة الحاجبة للخيط الرئيسي أثناء التحميل، وهو وكيل مخبري لاستجابة INP التي لا تُقاس مخبريًا بلا تفاعل حقيقي). الدرجة تتحرك بضجيج المحاكاة والشبكة، فتشغيل واحد رقم هش؛ ثلاث تشغيلات بوسيطها وسياق ثابت أصدق. والدرجة ليست الحكم الميداني: صفحة بدرجة عالية مخبريًا قد تفشل ميدانيًا لجمهور أبطأ أو تفاعلات ثقيلة لا يراها التحميل المخبري.",
      "قيمة Lighthouse الحقيقية في قسميه: الفرص (Opportunities) إصلاحات مقدرة التوفير كتقليص صور وإزالة موارد حاجبة وتصغير JavaScript غير المستخدم، والتشخيصات (Diagnostics) حقائق بنيوية كحجم DOM ومهام طويلة وسلاسل طلبات حرجة وعنصر LCP نفسه. التقديرات تقريبية بسياق المحاكاة لا وعود؛ رتّب باجتماع ثلاثة: توفير مقدر كبير، ومقياس ميداني متعثر يطابقه، وكلفة إصلاح معقولة. فرصة توفر ثوانيَ في محاكاة لكنها لا تمس مقياسك الفاشل ميدانيًا ليست أولويتك.",
      "شغّله كما يزور جمهورك: إعداد الجوال الافتراضي بمحاكاة شبكة ومعالج مقيدين أقرب لجمهور الجوال من سطح مكتب سريع، وصفحة ممثلة لا الرئيسية فقط (منتج ومقال ودفع)، وكاش بارد افتراضيًا في التدقيق فيصف الزيارة الأولى. PageSpeed Insights يعرض Lighthouse نفسه مع بيانات CrUX الميدانية إن وجدت، فترى الحكم والتشخيص جنبًا إلى جنب. ولاحقًا في الكورس نحوّله إلى فحص CI بميزانيات تمنع التراجع قبل النشر.",
    ],
    explanationEn: [
      "The Lighthouse performance score is a weighted composite of lab metrics, chiefly LCP, CLS, and Total Blocking Time (TBT: summed blocking portions of long main-thread tasks during load, a lab proxy for INP responsiveness, which cannot be measured in the lab without real interaction). The score moves with simulation and network noise, so one run is a fragile number; three runs with median in fixed context are more honest. And the score is not the field verdict: a high lab score page can fail in the field for a slower audience or heavy interactions lab loading never sees.",
      "Lighthouse's real value is its two sections: Opportunities, estimated-saving fixes like shrinking images, removing blocking resources, and reducing unused JavaScript; and Diagnostics, structural facts like DOM size, long tasks, critical request chains, and the LCP element itself. Estimates are approximate to the simulation context, not promises; rank by the meeting of three: large estimated saving, a matching failing field metric, and reasonable fix cost. An opportunity saving seconds in simulation but not touching your failing field metric is not your priority.",
      "Run it as your audience visits: the default mobile preset with throttled network and CPU emulation is closer to a mobile audience than a fast desktop, on representative pages not only the homepage (product, article, checkout), with cold cache by default describing the first visit. PageSpeed Insights shows the same Lighthouse with CrUX field data when available, so verdict and diagnosis sit side by side. Later in the course we turn it into a CI check with budgets preventing regression before release.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تدقيق أول خطوة بخطوة وقراءة نتيجته",
          en: "Start here: an easy example first — a first audit step by step and reading its result",
        },
        paragraphs: {
          ar: [
            "(1) افتح صفحة من موقعك أو موقعًا تملكه في Chrome، وافتح DevTools واختر تبويب Lighthouse. (2) اختر وضع التنقل (Navigation) وجهاز الجوال وفئة الأداء. (3) شغّل التدقيق وانتظر؛ الصفحة تُعاد تحميلها بمحاكاة مقيدة. (4) اقرأ أولًا المقاييس لا الدرجة: LCP وCLS وTBT وقيمها. (5) انزل إلى الفرص واختر أكبر توفير مقدر، ثم التشخيصات لترى عنصر LCP وسلاسل الطلبات الحرجة. (6) أعد التشغيل مرتين وخذ وسيط المقاييس؛ اختلاف التشغيلات طبيعي وسياقه المحاكاة. النتيجة المتوقعة وصفًا: تقرير بمقاييس وفرص مرتبة، لا رقمًا واحدًا تحفظه.",
            "دوّن مع كل تدقيق: الرابط والجهاز والشبكة والتاريخ ووسيط ثلاث تشغيلات. بلا هذا التوثيق لا مقارنة عادلة بعد إصلاحك.",
          ],
          en: [
            "(1) Open a page of your site or one you own in Chrome, open DevTools, choose the Lighthouse tab. (2) Choose Navigation mode, mobile device, and Performance category. (3) Run the audit and wait; the page reloads under throttled emulation. (4) Read metrics first, not the score: LCP, CLS, TBT and their values. (5) Scroll to Opportunities and pick the largest estimated saving, then Diagnostics to see the LCP element and critical request chains. (6) Run twice more and take metric medians; run variation is normal in simulation context. Expected result, described: a report of metrics and ranked opportunities, not one number to memorize.",
            "Record with each audit: URL, device, network, date, and median of three runs. Without this documentation there is no fair comparison after your fix.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Lighthouse من سطر الأوامر: جوال افتراضي وتقرير JSON للمقارنة\nnpx lighthouse https://your-own-site.example/product \\\n  --only-categories=performance \\\n  --output=json --output-path=./lighthouse-before.json\n# كرر ثلاث مرات وخذ وسيط المقاييس لا أسرع تشغيل",
          explanation: {
            ar: "تشغيل قابل للأتمتة والمقارنة لاحقًا بنفس السياق؛ استبدل الرابط بموقعك أنت.",
            en: "An automatable run comparable later in the same context; replace the URL with your own site.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: ملف تقرير JSON فيه المقاييس والفرص والتشخيصات لسياق المحاكاة المختار.",
        },
      },
      {
        title: {
          ar: "من الفرصة إلى إصلاح: ترتيب بلا عبادة درجة",
          en: "From opportunity to fix: ranking without score worship",
        },
        paragraphs: {
          ar: [
            "فرص متكررة ومعناها: «إزالة موارد حاجبة للرسم» تعني CSS أو JavaScript في المسار الحرج يمكن تأجيله أو تصغيره؛ «تقليص الصور وحجمها» صور أكبر من عرضها الفعلي؛ «تقليل JavaScript غير المستخدم» كود يُنزَّل ويُحلَّل ولا يعمل في هذه الصفحة؛ «تقليل زمن استجابة الخادم» TTFB بطيء. كل فرصة بداية تحقيق لا أمر تنفيذ: افتح تفاصيلها لترى الموارد المسماة، وطابقها بمقياسك الميداني المتعثر قبل أن تعمل.",
            "درجة 90 مخبرية مع مقاييس ميدانية ناجحة عند p75 وضع صحي غالبًا؛ مطاردة النقاط الأخيرة قد تكلف حذف ميزات قيمة أو حيلًا هشة. والعكس: درجة 95 مع INP ميداني فاشل تعني تفاعلات ثقيلة لا يراها تدقيق التحميل، وعلاجها في دروس الخيط الرئيسي لا في مزيد من تدقيق التحميل. الدرجة بوصلة تشخيص لا غاية.",
          ],
          en: [
            "Recurring opportunities and their meaning: 'eliminate render-blocking resources' means CSS or JavaScript on the critical path that can be deferred or shrunk; 'properly size and compress images' means images larger than their displayed size; 'reduce unused JavaScript' means code downloaded and parsed that never runs on this page; 'reduce initial server response time' means slow TTFB. Each opportunity starts an investigation, not an execution order: open its details to see named resources, and match it to your failing field metric before acting.",
            "A lab score of 90 with passing field metrics at p75 is usually healthy; chasing the last points can cost deleting valuable features or fragile tricks. Conversely, 95 with failing field INP means heavy interactions the load audit never sees, treated in main-thread lessons, not more load auditing. The score is a diagnostic compass, not the goal.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: فرصة Lighthouse وأول تحقق قبل تنفيذها",
            en: "Decision table: a Lighthouse opportunity and first verification before acting",
          },
          headers: {
            ar: ["الفرصة", "تحقق أولًا", "إصلاح نمطي"],
            en: ["Opportunity", "Verify first", "Typical fix"],
          },
          rows: [
            {
              cellsAr: [
                "موارد حاجبة للرسم",
                "هل يحتاجها أول محتوى فعلًا؟",
                "defer للسكربتات وCSS حرج صغير",
              ],
              cellsEn: [
                "Render-blocking resources",
                "Does first content truly need them?",
                "defer scripts, small critical CSS",
              ],
            },
            {
              cellsAr: [
                "صور ضخمة",
                "حجمها مقابل عرضها الفعلي على الجوال",
                "أحجام متجاوبة وتنسيق حديث",
              ],
              cellsEn: [
                "Oversized images",
                "Their size vs actual mobile display",
                "Responsive sizes, modern format",
              ],
            },
            {
              cellsAr: [
                "JavaScript غير مستخدم",
                "أي حزم وأي صفحات تحتاجها فعلًا",
                "تقسيم كود وتحميل عند الحاجة",
              ],
              cellsEn: [
                "Unused JavaScript",
                "Which bundles and pages truly need it",
                "Code splitting, load on demand",
              ],
            },
            {
              cellsAr: [
                "زمن خادم بطيء",
                "TTFB في الشلال ومرحلة LCP الغالبة",
                "كاش حافة وتقليل عمل الخادم",
              ],
              cellsEn: [
                "Slow server response",
                "TTFB in waterfall and dominant LCP phase",
                "Edge cache, less server work",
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
          ar: "خطأ: تشغيل واحد وحكم نهائي",
          en: "Mistake: one run and a final verdict",
        },
        body: {
          ar: "ضجيج المحاكاة يحرك النتيجة؛ ثلاث تشغيلات ووسيط وسياق ثابت.",
          en: "Simulation noise moves results; three runs, median, fixed context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق الرئيسية فقط",
          en: "Mistake: auditing only the homepage",
        },
        body: {
          ar: "صفحات المنتج والدفع والمقال قوالب مختلفة الأثقال؛ دقّق ممثلًا من كل قالب مهم.",
          en: "Product, checkout, and article pages are differently weighted templates; audit a representative of each important template.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة 100 بحذف قيمة",
          en: "Mistake: chasing 100 by deleting value",
        },
        body: {
          ar: "النقاط الأخيرة قد تكلف ميزات وخطوطًا وصورًا ذات قيمة؛ الحكم الميداني وميزانية الأداء أصدق غاية.",
          en: "The last points can cost valuable features, fonts, and images; field verdict and performance budget are truer goals.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترتيب فرص بميزانية جهد",
          en: "Exercise: rank opportunities under an effort budget",
        },
        prompt: {
          ar: "تقرير تمرين معطى: صور توفر مقدرًا 1.8 ثانية بجهد صغير، JavaScript غير مستخدم 1.2 بجهد متوسط، موارد حاجبة 0.4 بجهد صغير، وLCP الميداني فاشل وINP ناجح. رتّب أول إصلاحين وبرر.",
          en: "Given exercise report: images estimated 1.8s saving at small effort, unused JavaScript 1.2 at medium effort, blocking resources 0.4 at small effort; field LCP failing, INP passing. Rank the first two fixes and justify.",
        },
        requirements: {
          ar: [
            "ربط الترتيب بالمقياس الميداني الفاشل.",
            "ذكر أن التقديرات تقريبية بسياق المحاكاة.",
          ],
          en: [
            "Tie ranking to the failing field metric.",
            "Note estimates are approximate to simulation context.",
          ],
        },
        hint: {
          ar: "LCP فاشل يجعل صورة البطل وموارد الرسم أولى من كود لا يمس أول محتوى.",
          en: "Failing LCP makes the hero image and rendering resources prior to code not touching first content.",
        },
        solution: {
          language: "text",
          code: "1) Images (1.8s est., small effort, directly LCP resource)\n2) Blocking resources (0.4s est., small effort, render delay)\nLater: unused JS (helps INP/TBT, already passing)\nEstimates are simulation approximations; verify field p75 after.",
          explanation: {
            ar: "ترتيب يجمع توفيرًا مقدرًا ومطابقة للمقياس الفاشل وجهدًا معقولًا، ثم تحقق ميداني.",
            en: "Ranking combining estimated saving, match to the failing metric, and reasonable effort, then field verification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق موثق قابل للمقارنة",
          en: "Exercise: a documented comparable audit",
        },
        prompt: {
          ar: "شغّل Lighthouse ثلاث مرات على صفحة تملكها بسياق جوال، وسجّل وسيط LCP وCLS وTBT وسياق القياس كاملًا في جدول صغير.",
          en: "Run Lighthouse three times on a page you own in mobile context, and record median LCP, CLS, TBT and full measurement context in a small table.",
        },
        requirements: {
          ar: [
            "ثلاث تشغيلات ووسيط لا أسرع تشغيل.",
            "سياق موثق: رابط وجهاز وتاريخ.",
          ],
          en: [
            "Three runs and median, not the fastest run.",
            "Documented context: URL, device, date.",
          ],
        },
        hint: {
          ar: "من سطر الأوامر أو تبويب DevTools؛ ثبّت الإعدادات بين التشغيلات.",
          en: "From CLI or DevTools tab; fix settings across runs.",
        },
        solution: {
          language: "bash",
          code: "for i in 1 2 3; do\n  npx lighthouse https://your-own-site.example/ \\\n    --only-categories=performance --output=json \\\n    --output-path=./lh-$i.json --quiet\ndone\n# then take the median of LCP/CLS/TBT across the three reports",
          explanation: {
            ar: "ثلاثة تقارير بنفس السياق ووسيط مقاييسها أساس مقارنة عادلة بعد أي إصلاح.",
            en: "Three same-context reports with metric medians are the basis of fair comparison after any fix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Lighthouse تشخيص مخبري؛ الحكم الميداني عند p75 لا تلغيه درجة.",
      "ثلاث تشغيلات ووسيط وسياق جوال ثابت أصدق من تشغيل واحد.",
      "الفرص تقديرات تقريبية تُرتب بمطابقتها للمقياس الفاشل وكلفة الإصلاح.",
      "TBT وكيل مخبري لاستجابة INP لا بديل عن قياسه الميداني.",
      "دقّق قوالب ممثلة لا الرئيسية فقط، ووثّق سياق كل تدقيق.",
    ],
    takeawaysEn: [
      "Lighthouse is lab diagnosis; a score does not override the field p75 verdict.",
      "Three runs, median, and fixed mobile context beat one run.",
      "Opportunities are approximate estimates ranked by match to the failing metric and fix cost.",
      "TBT is a lab proxy for INP responsiveness, not a substitute for field measurement.",
      "Audit representative templates, not only the homepage, and document each audit's context.",
    ],
    glossary: [
      {
        term: "Lighthouse",
        definition: {
          ar: "أداة تدقيق مخبرية للأداء والإتاحة وأفضل الممارسات وSEO.",
          en: "Lab auditing tool for performance, accessibility, best practices, and SEO.",
        },
      },
      {
        term: "TBT",
        definition: {
          ar: "زمن الحجب الكلي: أجزاء المهام الطويلة الحاجبة أثناء التحميل.",
          en: "Total Blocking Time: blocking portions of long tasks during load.",
        },
      },
      {
        term: "الفرص (Opportunities)",
        definition: {
          ar: "إصلاحات مقدرة التوفير في تقرير Lighthouse.",
          en: "Estimated-saving fixes in a Lighthouse report.",
        },
      },
      {
        term: "التشخيصات (Diagnostics)",
        definition: {
          ar: "حقائق بنيوية عن الصفحة كحجم DOM وسلاسل الطلبات.",
          en: "Structural page facts like DOM size and request chains.",
        },
      },
      {
        term: "المحاكاة المقيدة (Throttling)",
        definition: {
          ar: "تقييد شبكة ومعالج محاكاة لتقريب جهاز الجمهور.",
          en: "Throttling emulated network and CPU to approximate the audience device.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "npx lighthouse https://your-own-site.example/product \\\n  --only-categories=performance --output=json \\\n  --output-path=./lighthouse-before.json",
    quiz: [
      {
        questionAr:
          "تشغيل Lighthouse واحد أعطى درجة أعلى من أمس بلا أي تغيير. التفسير الأرجح؟",
        questionEn:
          "One Lighthouse run scored higher than yesterday with no change. Most likely explanation?",
        optionsAr: [
          "ضجيج محاكاة وشبكة؛ كرر وخذ الوسيط بسياق ثابت",
          "الموقع تحسن وحده قطعًا",
          "Lighthouse يجاملك",
          "احذف تقرير أمس",
        ],
        optionsEn: [
          "Simulation and network noise; repeat and take the median in fixed context",
          "The site definitely improved by itself",
          "Lighthouse is flattering you",
          "Delete yesterday's report",
        ],
        answer: 0,
        explanationAr:
          "قياس مخبري واحد هش؛ التكرار والوسيط يفصلان الإشارة عن الضجيج.",
        explanationEn:
          "One lab measurement is fragile; repetition and median separate signal from noise.",
      },
      {
        questionAr: "ما علاقة TBT بـINP؟",
        questionEn: "How does TBT relate to INP?",
        optionsAr: [
          "هما المقياس نفسه",
          "وكيل مخبري لحجب الخيط الرئيسي أثناء التحميل، وINP ميداني لتفاعلات حقيقية",
          "TBT يقيس CLS",
          "INP يُقاس مخبريًا فقط",
        ],
        optionsEn: [
          "They are the same metric",
          "A lab proxy for main-thread blocking during load; INP is field, for real interactions",
          "TBT measures CLS",
          "INP is measured only in the lab",
        ],
        answer: 1,
        explanationAr:
          "بلا تفاعل حقيقي في المخبر، TBT يقدّر قابلية الاستجابة من حجب التحميل.",
        explanationEn:
          "Without real interaction in the lab, TBT estimates responsiveness from load-time blocking.",
      },
      {
        questionAr:
          "فرصة توفيرها المقدر كبير لكنها لا تمس مقياسك الميداني الفاشل، وأخرى أصغر تمسه مباشرة. الأولوية؟",
        questionEn:
          "An opportunity with large estimated saving not touching your failing field metric, and a smaller one touching it directly. Priority?",
        optionsAr: [
          "الأكبر دائمًا",
          "لا شيء حتى تصل الدرجة 100",
          "الأصغر المطابقة للمقياس الفاشل أولًا",
          "حذف الصفحة",
        ],
        optionsEn: [
          "Always the largest",
          "Nothing until the score reaches 100",
          "The smaller one matching the failing metric first",
          "Delete the page",
        ],
        answer: 2,
        explanationAr:
          "الترتيب بمطابقة الحكم الميداني وكلفة الإصلاح لا برقم التقدير وحده.",
        explanationEn:
          "Ranking is by match to the field verdict and fix cost, not the estimate alone.",
      },
      {
        questionAr: "أي سياق تدقيق أقرب لجمهور جوال بشبكات متقلبة؟",
        questionEn:
          "Which audit context is closest to a mobile audience on variable networks?",
        optionsAr: [
          "سطح مكتب سريع على الرئيسية فقط",
          "كاش دافئ وجهاز تطوير",
          "بلا محاكاة إطلاقًا",
          "إعداد جوال بمحاكاة شبكة ومعالج مقيدين على قالب ممثل",
        ],
        optionsEn: [
          "Fast desktop on the homepage only",
          "Warm cache on a dev machine",
          "No emulation at all",
          "Mobile preset with throttled network/CPU emulation on a representative template",
        ],
        answer: 3,
        explanationAr:
          "سياق القياس يجب أن يشبه سياق الجمهور ليكون التشخيص ذا معنى.",
        explanationEn:
          "Measurement context must resemble audience context for diagnosis to mean anything.",
      },
    ],
  },
  {
    slug: "devtools-performance-panel-profiling",
    titleAr:
      "لوحة الأداء في DevTools (Performance Panel): تسجيل أثر وقراءة مهام وإطارات",
    titleEn:
      "DevTools Performance panel: recording a trace and reading tasks and frames",
    summaryAr:
      "حين يقول Lighthouse «مهام طويلة» يريك أثر Performance أين ومتى ولماذا: تسجيل تحميل أو تفاعل، ومسار الخيط الرئيسي بمهامه المكدسة، وإطارات الرسم، وطلبات الشبكة، ولقطات الشاشة. نتعلم تسجيل أثر نظيف، وقراءة مهمة طويلة وتفكيكها إلى سكربت وتخطيط ورسم، وربطها بـINP وLCP، دون الغرق في تفاصيل الأثر كلها.",
    summaryEn:
      "When Lighthouse says 'long tasks', a Performance trace shows where, when, and why: recording a load or interaction, the main-thread track with its stacked tasks, rendering frames, network requests, and screenshots. We learn to record a clean trace, read a long task and decompose it into scripting, layout, and paint, and tie it to INP and LCP, without drowning in every trace detail.",
    duration: "100 دقيقة",
    source: "https://developer.chrome.com/docs/devtools/performance",
    prerequisitesAr: [
      "دروس المسار الحرج وCore Web Vitals وLighthouse.",
      "DevTools وتبويب Network من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Critical path, Core Web Vitals, and Lighthouse lessons.",
      "DevTools and the Network tab from lesson one.",
    ],
    objectivesAr: [
      "تسجيل أثر تحميل وتفاعل بسياق موثق ومحاكاة مناسبة.",
      "قراءة مسار الخيط الرئيسي: مهام طويلة وتكديس استدعاءات وألوان عمل.",
      "تفكيك مهمة طويلة إلى سكربت وتخطيط ورسم وتحديد المسؤول.",
      "ربط الأثر بـLCP وINP: ما حجب الرسم وما حجب النقرة.",
      "قياس قبل/بعد بالأثر نفسه للتحقق من إصلاح مهمة طويلة.",
    ],
    objectivesEn: [
      "Record load and interaction traces with documented context and suitable emulation.",
      "Read the main-thread track: long tasks, call stacks, and work colors.",
      "Decompose a long task into scripting, layout, and paint and name the culprit.",
      "Tie the trace to LCP and INP: what blocked paint and what blocked the tap.",
      "Measure before/after with the same trace to verify a long-task fix.",
    ],
    explanationAr: [
      "أثر الأداء (Trace) تسجيل زمني لكل ما فعله المتصفح: طلبات شبكة، مهام خيط رئيسي، تخطيط ورسم وتركيب، إطارات، ولقطات. أهم مسار للمبتدئ الخيط الرئيسي (Main): كتل ملونة مكدسة، عرض الكتلة زمنها، وتكديسها استدعاءات دالة داخل دالة. مهمة طويلة (Long Task) كتلة تتجاوز 50 مللي ثانية على الخيط الرئيسي؛ أثناءها لا يستطيع المتصفح الاستجابة لنقرة ولا رسم إطار، فهي عدو INP والحركة الناعمة معًا. ألوان العمل تقريبية الدلالة: أصفر للسكربت، بنفسجي للتخطيط والأنماط، أخضر للرسم والتركيب في مخططات Chrome المعتادة.",
      "قراءة أثر منهجية: ابدأ من لحظة الشكوى (أول رسم، عنصر LCP، نقرة بطيئة) لا من بداية الأثر، وكبّر حولها، واسأل ما الكتلة الطويلة قبلها أو أثناءها ومن أطلقها (سكربتك أم طرف ثالث)، وفككها: سكربت يعالج بيانات ضخمة، أم تخطيط قسري متكرر، أم رسم طبقات كبيرة. ملخص الأثر وجدول الأسفل يرتبان العمل حسب النشاط والدالة، فيحولان «بطيء» إلى اسم دالة وملف وسطر تقريبًا. سجّل بسياق جمهورك: محاكاة معالج مقيدة للجوال، وكاش بارد للتحميل، وتفاعل واقعي واحد معزول لأثر INP.",
      "الأثر أداة تحقق قبل/بعد ممتازة لإصلاح محدد: سجّل التفاعل نفسه قبل تقسيم مهمة طويلة وبعده، وقارن أطول كتلة وزمن الاستجابة للرسم التالي بنفس السياق. لكنه قياس مخبري بطبيعته: يفسر السبب ولا يحكم على الجمهور؛ الحكم يبقى p75 الميداني. وانتبه لكلفة التسجيل نفسه وملحقات المتصفح التي تلوث الأثر؛ نافذة تصفح خاص بلا ملحقات أنظف.",
    ],
    explanationEn: [
      "A performance trace is a timeline recording of everything the browser did: network requests, main-thread tasks, layout, paint, compositing, frames, and screenshots. The most important track for a beginner is Main: stacked colored blocks whose width is duration and whose stacking is function calls inside functions. A long task is a block exceeding 50 milliseconds on the main thread; during it the browser can neither respond to a tap nor paint a frame, making it the enemy of both INP and smooth motion. Work colors are approximate: yellow for scripting, purple for layout and styles, green for paint and compositing in Chrome's usual charts.",
      "Reading a trace methodically: start at the complaint moment (first paint, LCP element, slow tap), not the trace start, zoom around it, and ask what long block sits before or during it and who launched it (your script or a third party), then decompose: script processing huge data, repeated forced layout, or painting large layers. The trace summary and bottom-up table rank work by activity and function, turning 'slow' into a function name, file, and approximate line. Record in audience context: throttled CPU emulation for mobile, cold cache for load, and one isolated realistic interaction for an INP trace.",
      "The trace is an excellent before/after verification tool for a specific fix: record the same interaction before and after splitting a long task, and compare the longest block and time to next paint in the same context. But it is lab measurement by nature: it explains cause and does not judge the audience; the verdict remains field p75. Mind the recording's own cost and browser extensions polluting the trace; an incognito window without extensions is cleaner.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اصنع مهمة طويلة وارها في الأثر خطوة بخطوة",
          en: "Start here: an easy example first — create a long task and see it in a trace, step by step",
        },
        paragraphs: {
          ar: [
            "(1) أنشئ صفحة فيها زر وسكربت التالي الذي يحسب مجموعًا بحلقة كبيرة عند النقر. (2) افتح DevTools وتبويب Performance واضغط التسجيل. (3) انقر الزر وانتظر ثم أوقف التسجيل. (4) في مسار Main ابحث عن كتلة صفراء عريضة عند لحظة النقر؛ عرضها زمن الحلقة، وهي مهمة طويلة حاجبة. (5) انقر الكتلة لترى الدالة المسؤولة في الملخص. (6) لاحظ أن أي نقرة ثانية أثناء الحلقة لا تستجاب حتى تنتهي — هذا INP بعينك. النتيجة المتوقعة وصفًا: كتلة واحدة طويلة تفسد الاستجابة، وزمنها يختلف بجهازك وحجم الحلقة.",
            "هذا المثال متعمد البطء للتعليم؛ في كود حقيقي تأتي المهام الطويلة من معالجة بيانات كبيرة، أو مكتبات ثقيلة عند التحميل، أو تحديثات DOM ضخمة بعد نقرة.",
          ],
          en: [
            "(1) Create a page with a button and the script below computing a sum in a large loop on click. (2) Open DevTools, Performance tab, press record. (3) Click the button, wait, stop recording. (4) On the Main track find a wide yellow block at the click moment; its width is the loop's time, a blocking long task. (5) Click the block to see the responsible function in the summary. (6) Notice a second click during the loop gets no response until it ends — that is INP before your eyes. Expected result, described: one long block ruining responsiveness, its duration varying with your device and loop size.",
            "This example is deliberately slow for teaching; in real code long tasks come from processing large data, heavy libraries at load, or huge DOM updates after a tap.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<button id="go">احسب</button><p id="out"></p>\n<script>\n  document.getElementById("go").addEventListener("click", () => {\n    let sum = 0;\n    for (let i = 0; i < 200_000_000; i++) sum += i; // مهمة طويلة متعمدة\n    document.getElementById("out").textContent = String(sum);\n  });\n</script>',
          explanation: {
            ar: "حلقة ضخمة في معالج نقرة تحجب الخيط الرئيسي كله؛ في الأثر تظهر كتلة صفراء عريضة، والنقرات أثناءها تنتظر.",
            en: "A huge loop in a click handler blocks the whole main thread; in the trace it is a wide yellow block, and taps during it wait.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: تجمد قصير بعد النقر ثم ظهور الناتج؛ مدة التجمد تختلف بجهازك.",
        },
      },
      {
        title: {
          ar: "من كتلة طويلة إلى مسؤول وإصلاح",
          en: "From a long block to a culprit and a fix",
        },
        paragraphs: {
          ar: [
            "انقر الكتلة الطويلة واقرأ تكديسها من الأعلى: الدالة الأعلى هي من بدأ العمل، والأعمق هي أين قضي الوقت. جدول الأسفل (Bottom-Up) يرتب الدوال بزمنها الذاتي والكلي فيسمي المسؤول. اسأل بعدها: هل العمل لازم كله الآن؟ تقسيمه على دفعات بين إطارات (yielding) يعيد الاستجابة، ونقله لعامل ويب يحرر الخيط الرئيسي، وتقليله خوارزميًا أو تأجيله لوقت خمول يلغي الحاجة. درس الخيط الرئيسي في الوحدة الثانية يبني هذه الإصلاحات بعمق.",
            "لأثر تحميل، اربط الكتل بلحظة LCP: سكربت طويل قبل رسم أكبر عنصر تأخير رسم، وطلب صورة LCP متأخر في مسار الشبكة تأخير تحميل. الأثر الواحد يريك المرحلتين معًا فيفصل بين إصلاح شبكة وإصلاح سكربت.",
          ],
          en: [
            "Click the long block and read its stack top-down: the top function started the work, the deepest is where time was spent. The Bottom-Up table ranks functions by self and total time, naming the culprit. Then ask: must all this work happen now? Splitting it into chunks between frames (yielding) restores responsiveness, moving it to a web worker frees the main thread, and reducing it algorithmically or deferring to idle time removes the need. The main-thread lesson in unit two builds these fixes deeply.",
            "For a load trace, tie blocks to the LCP moment: a long script before the largest element paints is render delay, and a late LCP image request on the network track is load delay. One trace shows both phases together, separating a network fix from a script fix.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: ما تراه في الأثر وما يعنيه وأول خطوة",
            en: "Decision table: what you see in the trace, what it means, first step",
          },
          headers: {
            ar: ["في الأثر", "المعنى", "أول خطوة"],
            en: ["In the trace", "Meaning", "First step"],
          },
          rows: [
            {
              cellsAr: [
                "كتلة صفراء عريضة عند النقر",
                "مهمة سكربت طويلة تحجب INP",
                "سمِّ الدالة من Bottom-Up وقسّم أو انقل العمل",
              ],
              cellsEn: [
                "Wide yellow block at tap",
                "Long script task blocking INP",
                "Name the function in Bottom-Up; split or move work",
              ],
            },
            {
              cellsAr: [
                "بنفسجي متكرر بعد كتابات نمط",
                "تخطيط قسري متعثر",
                "اجمع قراءات التخطيط قبل كتاباته",
              ],
              cellsEn: [
                "Repeated purple after style writes",
                "Forced layout thrashing",
                "Batch layout reads before writes",
              ],
            },
            {
              cellsAr: [
                "طلب LCP يبدأ متأخرًا في الشبكة",
                "تأخير تحميل مورد",
                "إعلان مبكر وأولوية عالية للصورة",
              ],
              cellsEn: [
                "LCP request starts late on network track",
                "Resource load delay",
                "Early declaration, high priority for the image",
              ],
            },
            {
              cellsAr: [
                "إطارات حمراء متقطعة أثناء تمرير",
                "إطارات فائتة وحركة متعثرة",
                "خفف عمل الإطار وحرّك بـtransform",
              ],
              cellsEn: [
                "Broken red frames while scrolling",
                "Dropped frames, janky motion",
                "Lighten frame work, animate with transform",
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
          ar: "خطأ: تسجيل بلا سياق جمهور",
          en: "Mistake: recording without audience context",
        },
        body: {
          ar: "أثر على معالج مكتبي سريع يخفي مهام تقتل جوالًا متوسطًا؛ قيّد محاكاة المعالج.",
          en: "A trace on a fast desktop CPU hides tasks that kill a mid-range phone; throttle CPU emulation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الغرق في كل كتلة صغيرة",
          en: "Mistake: drowning in every small block",
        },
        body: {
          ar: "ابدأ من لحظة الشكوى وأطول كتلة حولها؛ الصغائر ضجيج حتى يثبت العكس.",
          en: "Start at the complaint moment and the longest block around it; small blocks are noise until proven otherwise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أثر ملوث بملحقات",
          en: "Mistake: an extension-polluted trace",
        },
        body: {
          ar: "ملحقات المتصفح تضيف مهام ليست من موقعك؛ سجّل في نافذة خاصة نظيفة.",
          en: "Browser extensions add tasks that are not your site's; record in a clean incognito window.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أثر تفاعل وتسمية مسؤول",
          en: "Exercise: interaction trace and naming the culprit",
        },
        prompt: {
          ar: "سجّل أثر نقرة الزر في مثال الدرس، وحدد أطول مهمة ودالتها المسؤولة وزمنها التقريبي على جهازك، واذكر سياق التسجيل.",
          en: "Record a trace of the lesson example's button click, identify the longest task, its responsible function, and approximate duration on your device, and state recording context.",
        },
        requirements: {
          ar: [
            "اسم الدالة من الملخص أو Bottom-Up.",
            "سياق موثق: جهاز ومحاكاة وكاش.",
          ],
          en: [
            "Function name from summary or Bottom-Up.",
            "Documented context: device, emulation, cache.",
          ],
        },
        hint: {
          ar: "الكتلة الصفراء العريضة عند النقر هي هدفك؛ انقرها.",
          en: "The wide yellow block at the click is your target; click it.",
        },
        solution: {
          language: "text",
          code: "Context: desktop Chrome, CPU throttling 4x, incognito.\nLongest task: click handler loop, wide yellow block on Main.\nCulprit: anonymous click listener (the sum loop).\nEffect: taps during it wait; this is input delay for INP.\nFix candidates: chunk the loop, worker, or smaller work.",
          explanation: {
            ar: "أثر موثق يسمي مسؤولًا واحدًا ويربطه بـINP ويقترح عائلة إصلاح.",
            en: "A documented trace naming one culprit, tying it to INP, and suggesting a fix family.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقسيم مهمة طويلة والتحقق بالأثر",
          en: "Exercise: split a long task and verify by trace",
        },
        prompt: {
          ar: "أعد كتابة حلقة المثال مقسمة على دفعات بـsetTimeout أو scheduler.yield إن توفر، وسجّل أثرًا قبل وبعد وقارن أطول كتلة.",
          en: "Rewrite the example loop chunked with setTimeout or scheduler.yield if available, record before/after traces, and compare the longest block.",
        },
        requirements: {
          ar: [
            "ناتج الحساب نفسه صحيحًا.",
            "مقارنة أطول كتلة بنفس سياق التسجيل.",
          ],
          en: [
            "The same correct computation result.",
            "Longest-block comparison in the same recording context.",
          ],
        },
        hint: {
          ar: "عالج شريحة ثم سلّم الخيط للمتصفح قبل الشريحة التالية.",
          en: "Process a slice, then yield the thread to the browser before the next slice.",
        },
        solution: {
          language: "javascript",
          code: 'let i = 0, sum = 0;\nfunction chunk() {\n  const end = Math.min(i + 5_000_000, 200_000_000);\n  for (; i < end; i++) sum += i;\n  if (i < 200_000_000) setTimeout(chunk, 0); // سلّم الخيط بين الدفعات\n  else document.getElementById("out").textContent = String(sum);\n}\ndocument.getElementById("go").addEventListener("click", chunk);',
          explanation: {
            ar: "دفعات صغيرة بينها تسليم للخيط فتستطيع النقرات والرسم التسلل؛ الأثر بعدها كتل قصيرة بدل كتلة واحدة طويلة.",
            en: "Small chunks yielding the thread between them let taps and paint interleave; the after trace shows short blocks instead of one long block.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأثر تسجيل زمني يريك أين ومتى ولماذا، لا درجة فقط.",
      "مهمة فوق 50 مللي ثانية على الخيط الرئيسي تحجب نقرة ورسمًا معًا.",
      "ابدأ القراءة من لحظة الشكوى وأطول كتلة حولها وسمِّ الدالة.",
      "سجّل بسياق جمهورك ونافذة نظيفة، وقارن قبل/بعد بنفس السياق.",
      "الأثر يفسر السبب مخبريًا؛ الحكم الميداني p75 يبقى النهائي.",
    ],
    takeawaysEn: [
      "A trace is a timeline showing where, when, and why, not just a score.",
      "A task over 50ms on the main thread blocks both taps and paint.",
      "Start reading at the complaint moment and longest nearby block, and name the function.",
      "Record in audience context in a clean window, compare before/after in the same context.",
      "The trace explains cause in the lab; field p75 remains the final verdict.",
    ],
    glossary: [
      {
        term: "الأثر (Trace)",
        definition: {
          ar: "تسجيل زمني لعمل المتصفح أثناء تحميل أو تفاعل.",
          en: "Timeline recording of browser work during load or interaction.",
        },
      },
      {
        term: "المهمة الطويلة (Long task)",
        definition: {
          ar: "مهمة خيط رئيسي تتجاوز 50 مللي ثانية.",
          en: "A main-thread task exceeding 50 milliseconds.",
        },
      },
      {
        term: "الخيط الرئيسي (Main thread)",
        definition: {
          ar: "خيط تنفيذ JavaScript والتخطيط والرسم في الصفحة.",
          en: "The thread executing JavaScript, layout, and paint in the page.",
        },
      },
      {
        term: "Bottom-Up",
        definition: {
          ar: "جدول يرتب الدوال بزمنها في الأثر.",
          en: "Table ranking functions by their time in the trace.",
        },
      },
      {
        term: "تسليم الخيط (Yielding)",
        definition: {
          ar: "إيقاف العمل مؤقتًا ليتاح للنقرات والرسم التقدم.",
          en: "Pausing work so taps and paint can proceed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// مهمة طويلة متعمدة للتعليم: تظهر كتلة صفراء عريضة في الأثر\nbutton.addEventListener("click", () => {\n  let sum = 0;\n  for (let i = 0; i < 200_000_000; i++) sum += i;\n  output.textContent = String(sum);\n});',
    quiz: [
      {
        questionAr:
          "مهمة خيط رئيسي مدتها 300 مللي ثانية أثناء نقرة المستخدم. أثرها المباشر؟",
        questionEn:
          "A 300ms main-thread task during the user's tap. Its direct effect?",
        optionsAr: [
          "تسرّع الرسم",
          "النقرة تنتظر انتهاءها قبل المعالجة والرسم فيتضرر INP",
          "تحسّن CLS",
          "لا أثر لأنها JavaScript فقط",
        ],
        optionsEn: [
          "It speeds up paint",
          "The tap waits for it to finish before processing and paint, hurting INP",
          "It improves CLS",
          "No effect because it is only JavaScript",
        ],
        answer: 1,
        explanationAr: "الخيط الرئيسي واحد؛ مهمة طويلة تحجب كل ما ينتظره.",
        explanationEn:
          "The main thread is one; a long task blocks everything waiting on it.",
      },
      {
        questionAr: "أين تبدأ قراءة أثر شكوى «الزر بطيء»؟",
        questionEn:
          "Where do you start reading a trace for a 'slow button' complaint?",
        optionsAr: [
          "من أول كتلة صغيرة في الأثر",
          "من تبويب الذاكرة",
          "عند لحظة النقرة وأطول كتلة حولها على مسار Main",
          "من درجة Lighthouse",
        ],
        optionsEn: [
          "From the first small block in the trace",
          "From the memory tab",
          "At the tap moment and the longest block around it on the Main track",
          "From the Lighthouse score",
        ],
        answer: 2,
        explanationAr:
          "لحظة الشكوى تركز التحقيق على السبب لا على ضجيج الأثر كله.",
        explanationEn:
          "The complaint moment focuses investigation on the cause, not whole-trace noise.",
      },
      {
        questionAr:
          "بنفسجي متكرر في الأثر بعد كتابات أنماط وقراءات قياس متناوبة. التشخيص المرجح؟",
        questionEn:
          "Repeated purple in the trace after alternating style writes and measurement reads. Likely diagnosis?",
        optionsAr: [
          "شبكة بطيئة",
          "صورة ضخمة",
          "كاش ممتلئ",
          "تخطيط قسري متعثر من قراءة بعد كتابة في نفس الإطار",
        ],
        optionsEn: [
          "Slow network",
          "Oversized image",
          "Full cache",
          "Forced layout thrashing from reading after writing in the same frame",
        ],
        answer: 3,
        explanationAr:
          "قراءة قياس تخطيط بعد كتابة تجبر حساب تخطيط متزامنًا، وتكرارها يتعثر.",
        explanationEn:
          "Reading layout measurement after a write forces synchronous layout, and repeating it thrashes.",
      },
      {
        questionAr: "لماذا نسجل بمحاكاة معالج مقيدة لجمهور جوال؟",
        questionEn:
          "Why record with throttled CPU emulation for a mobile audience?",
        optionsAr: [
          "معالج مكتبي سريع يخفي مهام تقتل جوالًا متوسطًا",
          "لجعل الأثر أجمل",
          "لإطالة التسجيل",
          "لا سبب",
        ],
        optionsEn: [
          "A fast desktop CPU hides tasks that kill a mid-range phone",
          "To make the trace prettier",
          "To lengthen the recording",
          "No reason",
        ],
        answer: 0,
        explanationAr: "سياق القياس يشبه سياق الجمهور ليظهر السبب الحقيقي.",
        explanationEn:
          "Measurement context resembles audience context so the real cause appears.",
      },
    ],
  },
  {
    slug: "webpagetest-waterfall-reading",
    titleAr:
      "WebPageTest وقراءة الشلال (Waterfall): طلبات واتصالات وسلاسل حرجة",
    titleEn:
      "WebPageTest and waterfall reading: requests, connections, and critical chains",
    summaryAr:
      "شلال الطلبات (Waterfall) خريطة زمنية لكل مورد: متى اكتُشف، وكم انتظر اتصالًا، وكم استغرق تنزيله، ومن حجب من. WebPageTest يضيف اختبارًا من مواقع وأجهزة وشبكات حقيقية متعددة، وعرض فيلمي (Filmstrip) للظهور البصري، وزيارة متكررة بالكاش. نتعلم قراءة الشلال كقصة: سلاسل اكتشاف، وموارد حاجبة، وأولويات، وTTFB، ونحوّلها إلى إصلاحات مرتبة.",
    summaryEn:
      "The request waterfall is a timeline map of every resource: when it was discovered, how long it waited for a connection, how long it downloaded, and who blocked whom. WebPageTest adds testing from multiple real locations, devices, and networks, a filmstrip of visual appearance, and repeat view with cache. We learn to read the waterfall as a story: discovery chains, blocking resources, priorities, and TTFB, and turn it into ranked fixes.",
    duration: "95 دقيقة",
    source: "https://docs.webpagetest.org/",
    prerequisitesAr: [
      "دروس المسار الحرج وLighthouse وDevTools.",
      "أساسيات HTTP وDNS وTLS من كورسات الشبكات أو الويب.",
    ],
    prerequisitesEn: [
      "Critical path, Lighthouse, and DevTools lessons.",
      "HTTP, DNS, and TLS basics from networking or web courses.",
    ],
    objectivesAr: [
      "قراءة شلال طلبات: اكتشاف وانتظار واتصال وتنزيل لكل مورد.",
      "تحديد سلاسل الاكتشاف الحرجة التي تطيل أول ظهور وLCP.",
      "استخدام WebPageTest بموقع وجهاز وشبكة تشبه جمهورك وزيارة متكررة.",
      "قراءة العرض الفيلمي لربط الطلبات بالظهور البصري الفعلي.",
      "تحويل ملاحظات الشلال إلى إصلاحات مرتبة بأثر متوقع وقياس تحقق.",
    ],
    objectivesEn: [
      "Read a request waterfall: discovery, waiting, connection, and download per resource.",
      "Identify critical discovery chains lengthening first appearance and LCP.",
      "Use WebPageTest with location, device, and network resembling your audience, plus repeat view.",
      "Read the filmstrip to tie requests to actual visual appearance.",
      "Turn waterfall observations into ranked fixes with expected impact and verification.",
    ],
    explanationAr: [
      "كل سطر في الشلال مورد، وموضعه الأفقي زمنه: فراغ قبل بدئه يعني اكتشافًا متأخرًا أو انتظار اتصال أو أولوية منخفضة، وشريط انتظار الخادم (TTFB للمورد) يعني خادمًا يفكر، وشريط التنزيل يعني حجمًا على شبكة. القصة تُقرأ بأسئلة: ما آخر مورد انتهى قبل أول رسم؟ ما سلسلة الاكتشاف التي أوصلت إليه (مستند ثم CSS ثم خط ثم صورة خلفية)؟ ما الموارد الكبيرة أو البطيئة على المسار الحرج؟ ما طلبات الطرف الثالث وكلفتها؟ شلال قصير عريض بطلبات متوازية مبكرة أصح من شلال طويل متسلسل باكتشافات متأخرة.",
      "WebPageTest يختبر من وكلاء حقيقيين في مدن متعددة بأجهزة وشبكات محاكاة متنوعة، ويعطي شلالًا وعرضًا فيلميًا (لقطات متتابعة للظهور البصري تريك متى بدا المحتوى فعلًا لا متى اكتملت الطلبات)، وزيارة أولى بكاش بارد ومتكررة بكاش دافئ في نفس الاختبار، وتشغيلات متعددة بوسيط. قربه الجغرافي من جمهورك مهم: اختبار من قارة أخرى يضيف زمن سفر شبكي لا يعيشه جمهورك القريب من خادمك، والعكس يكشف كلفة البعد إن كان جمهورك بعيدًا فعلًا.",
      "أولويات التنزيل خفية في الشلال لكنها حاسمة: المتصفح يرتب الموارد بأهميتها لأول رسم، وصورة LCP منخفضة الأولوية أو مكتشفة من CSS متأخر تنتظر خلف سكربتات أقل أهمية. إصلاحات الشلال النمطية: إعلان الحرج مبكرًا في HTML، ورفع أولوية LCP، وتأجيل الطرف الثالث غير العاجل، وتقليل سلاسل الاكتشاف، وتجميع أو تقسيم بوعي حسب البروتوكول. كل إصلاح يُتحقق منه بشلال جديد بنفس موقع الاختبار وجهازه وشبكته.",
    ],
    explanationEn: [
      "Each waterfall row is a resource and its horizontal position is its time: a gap before it starts means late discovery, connection waiting, or low priority; a server-wait bar (resource TTFB) means a thinking server; a download bar means size over network. The story is read with questions: what was the last resource finishing before first paint? What discovery chain led to it (document, then CSS, then font, then background image)? What large or slow resources sit on the critical path? What third-party requests and their cost? A short wide waterfall with early parallel requests is healthier than a long serial one with late discoveries.",
      "WebPageTest tests from real agents in many cities with varied emulated devices and networks, giving a waterfall, a filmstrip (sequential screenshots of visual appearance showing when content actually looked present, not when requests completed), first view with cold cache and repeat view with warm cache in one test, and multiple runs with median. Geographic closeness to your audience matters: testing from another continent adds network travel time your nearby audience does not live, and conversely reveals distance cost if your audience really is far.",
      "Download priorities are hidden in the waterfall but decisive: the browser ranks resources by importance to first paint, and a low-priority LCP image or one discovered from late CSS waits behind less important scripts. Typical waterfall fixes: declare critical resources early in HTML, raise LCP priority, defer non-urgent third parties, shorten discovery chains, and bundle or split deliberately per protocol. Each fix is verified with a new waterfall from the same test location, device, and network.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قراءة شلال صغير خطوة بخطوة",
          en: "Start here: an easy example first — reading a small waterfall step by step",
        },
        paragraphs: {
          ar: [
            "تخيل شلال تمرين معطى لا قياس موقعك: (1) المستند HTML يصل بعد انتظار خادم قصير. (2) فورًا يبدأ CSS وسكربت مؤجل وصورة بطل بالتوازي لأنها معلنة في HTML. (3) خط الويب يبدأ متأخرًا لأنه مكتشف داخل CSS بعد اكتماله — سلسلة اكتشاف من حلقتين. (4) صورة أسفل الشاشة تبدأ أخيرًا بأولوية منخفضة كما يجب. (5) أول رسم يحدث بعد CSS، وLCP عند اكتمال صورة البطل. القراءة: المسار الحرج مستند ثم CSS ثم رسم، وصورة البطل متوازية مبكرة صحية، والخط المتأخر مرشح إعلان مبكر إن كان يبدل نصًا ظاهرًا ويسبب قفزًا.",
            "قارن بصورة مريضة: صورة بطل مكتشفة من سكربت متأخر فتبدأ بعد ثوانٍ، وثلاثة سكربتات طرف ثالث قبل CSS. نفس الموارد تقريبًا، لكن ترتيب الاكتشاف والأولوية صنع الفرق كله.",
          ],
          en: [
            "Imagine a given exercise waterfall, not your site's measurement: (1) the HTML document arrives after a short server wait. (2) Immediately CSS, a deferred script, and the hero image start in parallel because they are declared in HTML. (3) The web font starts late because it is discovered inside CSS after it completes — a two-link discovery chain. (4) A below-the-fold image starts last at low priority as it should. (5) First paint happens after CSS, and LCP at hero image completion. The reading: critical path is document then CSS then paint, the early parallel hero image is healthy, and the late font is a candidate for early declaration if it swaps visible text and causes shift.",
            "Contrast a sick picture: a hero image discovered from a late script starting seconds in, and three third-party scripts before CSS. Nearly the same resources, but discovery order and priority made the whole difference.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!-- إعلان مبكر يقصّر سلاسل الاكتشاف في الشلال -->\n<link rel="preload" href="/fonts/main.woff2" as="font"\n      type="font/woff2" crossorigin>\n<img src="hero.webp" width="1200" height="800"\n     fetchpriority="high" alt="صورة رئيسية">\n<script defer src="app.js"></script>',
          explanation: {
            ar: "الخط يُعلن في HTML بدل اكتشافه داخل CSS، وصورة البطل مبكرة عالية الأولوية، والسكربت مؤجل لا يحجب الرسم.",
            en: "The font is declared in HTML instead of discovered inside CSS, the hero image is early and high priority, and the script is deferred, not blocking paint.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا في الشلال: بدء الخط والصورة مبكرًا بالتوازي بدل سلسلة متأخرة.",
        },
      },
      {
        title: {
          ar: "زيارة أولى ومتكررة وعرض فيلمي: ما لا يقوله الشلال وحده",
          en: "First and repeat view and filmstrip: what the waterfall alone does not say",
        },
        paragraphs: {
          ar: [
            "الزيارة المتكررة في WebPageTest تعيد التحميل بكاش دافئ فترى قيمة ترويسات الكاش فعليًا: موارد ثابتة ببصمة إصدار يجب أن تختفي تقريبًا من الشلال الثاني، وبقاؤها كاملة يعني كاشًا مكسورًا أو ترويسات قصيرة العمر. جمهور متكرر الزيارة يعيش الشلال الثاني، فإهماله إهمال لتجربته الفعلية. والعرض الفيلمي يحسم وهم اكتمال الطلبات: صفحة طلباتها انتهت لكن لقطاتها بيضاء بسبب سكربت يحجب الرسم، أو العكس محتوى ظاهر مبكرًا وطلبات خلفية طويلة لا تهم المستخدم.",
            "اختر موقع اختبار قريبًا من جمهورك وجهازًا وشبكة يمثلانه، وشغّل ثلاث مرات وخذ الوسيط، ووثق السياق مع الرابط. مقارنة شلالين من موقعين مختلفين مقارنة جغرافيا لا إصلاح.",
          ],
          en: [
            "WebPageTest repeat view reloads with warm cache so you see cache headers' real value: fingerprinted static assets should nearly vanish from the second waterfall, and their full presence means broken cache or short-lived headers. A repeat-visit audience lives the second waterfall, so neglecting it neglects their actual experience. The filmstrip settles the illusion of request completion: a page whose requests finished but screenshots are blank due to a paint-blocking script, or conversely content visible early with long background requests the user does not care about.",
            "Choose a test location near your audience and a device and network representing them, run three times and take the median, and document context with the link. Comparing two waterfalls from different locations compares geography, not your fix.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: علامة في الشلال وتفسيرها وإصلاحها",
            en: "Decision table: a waterfall sign, its interpretation, and fix",
          },
          headers: {
            ar: ["العلامة", "التفسير", "الإصلاح"],
            en: ["Sign", "Interpretation", "Fix"],
          },
          rows: [
            {
              cellsAr: [
                "فراغ طويل قبل بدء مورد حرج",
                "اكتشاف متأخر أو أولوية منخفضة",
                "إعلان مبكر في HTML ورفع أولوية",
              ],
              cellsEn: [
                "Long gap before a critical resource starts",
                "Late discovery or low priority",
                "Early HTML declaration, raise priority",
              ],
            },
            {
              cellsAr: [
                "انتظار خادم طويل للمستند",
                "TTFB بطيء: خادم أو بعد جغرافي",
                "كاش حافة CDN وتقليل عمل الخادم",
              ],
              cellsEn: [
                "Long server wait for document",
                "Slow TTFB: server or geographic distance",
                "CDN edge cache, less server work",
              ],
            },
            {
              cellsAr: [
                "سلسلة متدرجة كالدرج",
                "اكتشافات متسلسلة حلقة بعد حلقة",
                "قصّر السلسلة بإعلان الحرج مبكرًا",
              ],
              cellsEn: [
                "Staircase chain",
                "Serial discoveries link after link",
                "Shorten chain by declaring critical early",
              ],
            },
            {
              cellsAr: [
                "شلال ثانٍ كالأول تمامًا",
                "كاش لا يعمل أو ترويسات قصيرة",
                "إصلاح ترويسات كاش الأصول الثابتة",
              ],
              cellsEn: [
                "Second waterfall identical to first",
                "Cache not working or short headers",
                "Fix static-asset cache headers",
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
          ar: "خطأ: اختبار من قارة بعيدة عن الجمهور",
          en: "Mistake: testing from a continent far from the audience",
        },
        body: {
          ar: "زمن السفر الشبكي يشوه الحكم؛ اختر موقع اختبار يمثل جمهورك ووثقه.",
          en: "Network travel time distorts the verdict; choose a test location representing your audience and document it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ الطلبات بدل قراءة المسار الحرج",
          en: "Mistake: counting requests instead of reading the critical path",
        },
        body: {
          ar: "طلبات كثيرة متوازية مبكرة قد تكون صحية؛ سلسلة حرجة طويلة هي المرض.",
          en: "Many early parallel requests can be healthy; a long critical chain is the disease.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال الزيارة المتكررة",
          en: "Mistake: neglecting repeat view",
        },
        body: {
          ar: "جمهورك المتكرر يعيش الكاش الدافئ؛ شلال ثانٍ كالأول يعني كاشًا مكسورًا يجب إصلاحه.",
          en: "Your repeat audience lives warm cache; a second waterfall like the first means broken cache to fix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص شلال معطى",
          en: "Exercise: diagnose a given waterfall",
        },
        prompt: {
          ar: "شلال تمرين: مستند سريع، ثم ثلاثة سكربتات طرف ثالث تقليدية، ثم CSS، ثم صورة بطل مكتشفة من CSS تبدأ أخيرًا. حدد سلسلة الاكتشاف الحرجة وثلاثة إصلاحات مرتبة.",
          en: "Exercise waterfall: fast document, then three classic third-party scripts, then CSS, then a hero image discovered from CSS starting last. Name the critical discovery chain and three ranked fixes.",
        },
        requirements: {
          ar: [
            "سلسلة مكتوبة بترتيب الحلقات.",
            "إصلاحات تمس الاكتشاف والأولوية والحجب.",
          ],
          en: [
            "The chain written in link order.",
            "Fixes addressing discovery, priority, and blocking.",
          ],
        },
        hint: {
          ar: "الصورة الأخيرة هي LCP غالبًا؛ اسأل لماذا بدأت أخيرًا ومن حجب CSS.",
          en: "The last image is likely LCP; ask why it started last and who blocked CSS.",
        },
        solution: {
          language: "text",
          code: "Chain: document -> third-party scripts (blocking) -> CSS -> hero image\nFixes:\n1) Declare hero image in HTML with fetchpriority=high.\n2) Defer/async third-party scripts off the critical path.\n3) Move CSS earlier; shrink critical CSS.\nVerify: same WPT location/device/network, median of 3.",
          explanation: {
            ar: "تشخيص يسمي السلسلة وإصلاحات تقصرها من حلقاتها الأثقل، وتحقق بنفس السياق.",
            en: "Diagnosis naming the chain and fixes shortening its heaviest links, verified in the same context.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار موثق بزيارتين",
          en: "Exercise: documented two-view test",
        },
        prompt: {
          ar: "اختبر صفحة تملكها على WebPageTest أو شلال DevTools بزيارة أولى ومتكررة، وسجل ما اختفى من الشلال الثاني وما بقي وسياق الاختبار.",
          en: "Test a page you own on WebPageTest or a DevTools waterfall with first and repeat views, and record what vanished from the second waterfall, what remained, and test context.",
        },
        requirements: {
          ar: ["مقارنة مورد بمورد بين الزيارتين.", "سياق موثق كامل."],
          en: [
            "Resource-by-resource comparison between views.",
            "Full documented context.",
          ],
        },
        hint: {
          ar: "الأصول الثابتة ببصمة إصدار يجب أن تختفي أو تصغر جدًا في الثانية.",
          en: "Fingerprinted static assets should vanish or shrink greatly in the second view.",
        },
        solution: {
          language: "text",
          code: "Context: location/device/network recorded, 3 runs median.\nFirst view: document + CSS + JS + hero + font all downloaded.\nRepeat view: CSS/JS/font from cache (near-zero transfer),\ndocument revalidated, hero from cache.\nRemaining cost: document TTFB -> next fix candidate.",
          explanation: {
            ar: "مقارنة زيارتين تكشف قيمة الكاش الفعلية وتسمي الكلفة الباقية التالية.",
            en: "Two-view comparison reveals cache's real value and names the next remaining cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشلال قصة اكتشاف وانتظار وتنزيل؛ اقرأ المسار الحرج لا عدد الطلبات.",
      "فراغ قبل مورد حرج يعني اكتشافًا متأخرًا أو أولوية منخفضة.",
      "WebPageTest بموقع وجهاز جمهورك وزيارة متكررة وعرض فيلمي يكمل الشلال.",
      "شلال ثانٍ كالأول كاش مكسور يجب إصلاحه لجمهور متكرر.",
      "تحقق من كل إصلاح بشلال جديد بنفس السياق ووسيط ثلاث تشغيلات.",
    ],
    takeawaysEn: [
      "The waterfall is a story of discovery, waiting, and download; read the critical path, not request count.",
      "A gap before a critical resource means late discovery or low priority.",
      "WebPageTest with your audience's location and device, repeat view, and filmstrip completes the waterfall.",
      "A second waterfall like the first is broken cache to fix for repeat audiences.",
      "Verify each fix with a new waterfall in the same context, median of three runs.",
    ],
    glossary: [
      {
        term: "الشلال (Waterfall)",
        definition: {
          ar: "خريطة زمنية لطلبات الصفحة ومواردها.",
          en: "Timeline map of a page's requests and resources.",
        },
      },
      {
        term: "سلسلة الاكتشاف (Discovery chain)",
        definition: {
          ar: "موارد يكتشف كل منها التالي متسلسلًا.",
          en: "Resources each discovering the next in series.",
        },
      },
      {
        term: "العرض الفيلمي (Filmstrip)",
        definition: {
          ar: "لقطات متتابعة للظهور البصري أثناء التحميل.",
          en: "Sequential screenshots of visual appearance during load.",
        },
      },
      {
        term: "الزيارة المتكررة (Repeat view)",
        definition: {
          ar: "تحميل ثانٍ بكاش دافئ يمثل جمهورًا عائدًا.",
          en: "Second load with warm cache representing returning audience.",
        },
      },
      {
        term: "أولوية التنزيل (Fetch priority)",
        definition: {
          ar: "ترتيب المتصفح للموارد بأهميتها لأول رسم.",
          en: "Browser ranking of resources by importance to first paint.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<!-- قصّر سلسلة الاكتشاف: أعلن الحرج في HTML مبكرًا -->\n<link rel="preload" href="hero.webp" as="image" fetchpriority="high">\n<script defer src="app.js"></script>',
    quiz: [
      {
        questionAr:
          "فراغ طويل قبل بدء صورة البطل في الشلال رغم سرعة تنزيلها حين تبدأ. التشخيص؟",
        questionEn:
          "A long gap before the hero image starts in the waterfall despite fast download once started. Diagnosis?",
        optionsAr: [
          "الصورة كبيرة جدًا",
          "الخادم بطيء حتمًا",
          "اكتشاف متأخر أو أولوية منخفضة؛ أعلنها مبكرًا وارفع أولويتها",
          "الكاش ممتلئ",
        ],
        optionsEn: [
          "The image is too large",
          "The server is necessarily slow",
          "Late discovery or low priority; declare it early and raise priority",
          "Cache is full",
        ],
        answer: 2,
        explanationAr: "مشكلة بدء لا مشكلة تنزيل؛ علاجها اكتشاف وأولوية.",
        explanationEn:
          "A starting problem, not a download problem; its cure is discovery and priority.",
      },
      {
        questionAr: "شلال الزيارة المتكررة مطابق تقريبًا للأولى. المعنى؟",
        questionEn:
          "Repeat-view waterfall nearly identical to the first. Meaning?",
        optionsAr: [
          "الموقع سريع جدًا",
          "الجمهور لا يعود أبدًا",
          "الصور صغيرة",
          "الكاش لا يعمل فعليًا أو ترويساته قصيرة العمر",
        ],
        optionsEn: [
          "The site is very fast",
          "The audience never returns",
          "Images are small",
          "Cache is not actually working or its headers are short-lived",
        ],
        answer: 3,
        explanationAr: "أصول ثابتة يجب أن تختفي من الشلال الثاني بفضل الكاش.",
        explanationEn:
          "Static assets should vanish from the second waterfall thanks to cache.",
      },
      {
        questionAr: "لماذا موقع اختبار WebPageTest مهم؟",
        questionEn: "Why does the WebPageTest test location matter?",
        optionsAr: [
          "زمن السفر الشبكي من موقع بعيد يشوه الحكم على جمهور قريب",
          "لأنه يغير محتوى الصفحة",
          "لأنه يلغي الكاش",
          "لا أهمية له",
        ],
        optionsEn: [
          "Network travel time from a far location distorts judgment for a nearby audience",
          "Because it changes page content",
          "Because it cancels cache",
          "It has no importance",
        ],
        answer: 0,
        explanationAr: "سياق القياس الجغرافي جزء من صدقه عن الجمهور.",
        explanationEn:
          "Geographic measurement context is part of its honesty about the audience.",
      },
      {
        questionAr: "طلبات كثيرة لكنها متوازية مبكرة وسلسلة حرجة قصيرة. الحكم؟",
        questionEn:
          "Many requests but early and parallel with a short critical chain. Verdict?",
        optionsAr: [
          "فاشلة حتمًا لكثرة الطلبات",
          "قد تكون صحية؛ المرض سلسلة حرجة طويلة لا العدد وحده",
          "احذف كل الطلبات",
          "زد الطلبات أكثر",
        ],
        optionsEn: [
          "Necessarily failing for many requests",
          "Potentially healthy; the disease is a long critical chain, not count alone",
          "Delete all requests",
          "Add even more requests",
        ],
        answer: 1,
        explanationAr: "المسار الحرج وترتيب الاكتشاف أهم من عدّ الطلبات الخام.",
        explanationEn:
          "Critical path and discovery order matter more than raw request count.",
      },
    ],
  },
];
