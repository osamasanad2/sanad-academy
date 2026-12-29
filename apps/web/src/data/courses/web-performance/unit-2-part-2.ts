import type { CourseLesson } from "@/data/course-types";

export const webPerformanceUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "javascript-long-tasks-main-thread",
    titleAr:
      "مهام JavaScript الطويلة والخيط الرئيسي (Long Tasks & Main Thread): استجابة بلا تجميد",
    titleEn:
      "JavaScript long tasks and the main thread: responsiveness without freezing",
    summaryAr:
      "الخيط الرئيسي واحد ينفذ JavaScript والتخطيط والرسم ومعالجة النقرات؛ مهمة تتجاوز 50 مللي ثانية تحجبه فتتأخر الاستجابة ويرتفع INP وتتعثر الحركة. نتعلم قياس المهام الطويلة، وتقسيم العمل وتسليم الخيط بين الدفعات، وتأجيل غير العاجل لوقت الخمول، وتخفيف معالجات الأحداث، ورد فعل فوري قبل العمل الثقيل.",
    summaryEn:
      "The main thread is one, executing JavaScript, layout, paint, and tap handling; a task over 50 milliseconds blocks it, delaying responsiveness, raising INP, and stuttering motion. We learn measuring long tasks, splitting work and yielding the thread between chunks, deferring non-urgent work to idle time, lightening event handlers, and immediate feedback before heavy work.",
    duration: "105 دقائق",
    source: "https://web.dev/articles/optimize-long-tasks",
    prerequisitesAr: [
      "دروس INP ولوحة Performance وتقسيم الكود.",
      "JavaScript أحداث ووعد وتزامن من كورسها.",
    ],
    prerequisitesEn: [
      "INP, Performance panel, and code splitting lessons.",
      "JavaScript events, promises, and async from its course.",
    ],
    objectivesAr: [
      "تحديد مهام طويلة في أثر Performance وربطها بـINP وTBT.",
      "تقسيم عمل طويل دفعات مع تسليم الخيط بينها بـscheduler.yield أو بدائله.",
      "تأجيل عمل غير عاجل لوقت خمول بـrequestIdleCallback أو تأجيل مدروس.",
      "تخفيف معالج حدث: رد فعل فوري أولًا ثم عمل ثقيل مقسم أو مؤجل.",
      "تقليل كلفة تحديث DOM بعد تفاعل وتجنب تخطيط قسري متعثر.",
    ],
    objectivesEn: [
      "Identify long tasks in a Performance trace and tie them to INP and TBT.",
      "Split long work into chunks yielding the thread between them with scheduler.yield or alternatives.",
      "Defer non-urgent work to idle time with requestIdleCallback or considered deferral.",
      "Lighten an event handler: immediate feedback first, then split or deferred heavy work.",
      "Reduce DOM update cost after interaction and avoid forced layout thrashing.",
    ],
    explanationAr: [
      "مهمة طويلة تعريفها تجاوز 50 مللي ثانية على الخيط الرئيسي؛ ما فوق الخمسين هو زمن الحجب الذي تنتظره نقرة أو إطار. مصدرها نمطيًا: تحليل وتنفيذ حزم كبيرة عند التحميل، معالجة بيانات ضخمة في معالج حدث، تحديث DOM واسع يعيد تخطيطًا ورسمًا، وسكربتات طرف ثالث. أثر Performance يسميها كتلًا عريضة، وTBT يجمع حجبها أثناء التحميل، وINP يعاقبها حين تصادف تفاعلًا حقيقيًا. جهاز جمهورك أبطأ من جهازك، فمهمة 40 مللي ثانية عندك قد تكون طويلة حاجبة عنده؛ قيّد محاكاة المعالج عند القياس.",
      "علاجها الأول التقسيم والتسليم: عمل طويل ينقسم دفعات قصيرة، وبين كل دفعة نسلّم الخيط للمتصفح ليلتقط نقرة ويرسم إطارًا، بواجهة scheduler.yield الحديثة أو setTimeout بصفر أو قناة رسائل كبدائل أوسع دعمًا. العمل نفسه لا يختفي لكن الاستجابة تعود لأن الانتظار الأقصى صار دفعة واحدة قصيرة. ورد فعل فوري قبل العمل — زر يتغير لونه أو مؤشر يظهر — يجعل الانتظار محسوسًا كاستجابة لا موتًا، وهو جزء من INP لأن الرسم التالي يحدث مبكرًا.",
      "عمل غير عاجل — تحليلات، تهيئة مكونات أسفل الشاشة، حسابات تحضيرية — يؤجل لوقت خمول المتصفح بـrequestIdleCallback مع مهلة قصوى حتى لا يضيع، أو بعد تفاعل أول مهم. ومعالجات أحداث متكررة كتمرير وتغيير حجم تخفف بتجميع وخنق (Throttle) وطلب إطار رسم. وتحديث DOM بعد نقرة يقلل ما يتغير فعلًا، ويجمع قراءات التخطيط قبل كتاباته، ويحرّك بـtransform. إن بقي عمل حسابي ثقيل لا يقسم بسهولة، فمكانه عامل ويب في الدرس التالي.",
    ],
    explanationEn: [
      "A long task is defined as exceeding 50 milliseconds on the main thread; the portion beyond fifty is blocking time a tap or frame waits. Typical sources: parsing and executing large bundles at load, processing huge data in an event handler, wide DOM updates redoing layout and paint, and third-party scripts. The Performance trace names them as wide blocks, TBT sums their blocking during load, and INP punishes them when they collide with real interaction. Your audience's device is slower than yours, so a 40ms task for you may be a blocking long task for them; throttle CPU emulation when measuring.",
      "Its first cure is splitting and yielding: long work divides into short chunks, and between chunks we yield the thread to the browser to catch a tap and paint a frame, via the modern scheduler.yield API or setTimeout zero or message channel as wider-supported alternatives. The work itself does not vanish but responsiveness returns because maximum wait becomes one short chunk. Immediate feedback before the work — a button changing color or a spinner appearing — makes waiting feel like response, not death, and is part of INP because the next paint happens early.",
      "Non-urgent work — analytics, below-the-fold component initialization, preparatory computation — defers to browser idle time with requestIdleCallback plus a maximum timeout so it is not lost, or after the first important interaction. Frequent event handlers like scroll and resize are lightened with batching, throttling, and animation-frame requests. DOM updates after a tap change only what truly changes, batch layout reads before writes, and animate with transform. If heavy computation remains that does not split easily, its place is a web worker in the next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تقسيم حلقة طويلة وتسليم الخيط خطوة بخطوة",
          en: "Start here: an easy example first — splitting a long loop and yielding, step by step",
        },
        paragraphs: {
          ar: [
            "(1) زر يحسب مجموعًا كبيرًا كان يجمد الصفحة في درس Performance. (2) الآن رد فعل فوري: الزر يعلن «جارٍ الحساب» قبل أي عمل ثقيل. (3) الحساب ينقسم دفعات، وبعد كل دفعة تسليم خيط بـscheduler.yield إن توفر وإلا setTimeout. (4) أثناء الدفعات تستطيع النقرات والرسم التسلل فلا تجمد. (5) عند الاكتمال يظهر الناتج. سجّل أثرًا قبل وبعد بنفس سياق محاكاة المعالج؛ النتيجة المتوقعة وصفًا كتل قصيرة متتابعة بدل كتلة واحدة عريضة، وناتج حسابي نفسه صحيحًا.",
            "حجم الدفعة موازنة: صغيرة جدًا تهدر بكلفة تسليم متكرر، وكبيرة تعيد الحجب. ابدأ بدفعة تستغرق أقل من إطار تقريبًا على جهاز جمهورك وقِس.",
          ],
          en: [
            "(1) A button computing a large sum froze the page in the Performance lesson. (2) Now immediate feedback: the button announces 'computing' before any heavy work. (3) Computation splits into chunks, yielding the thread after each via scheduler.yield if available, else setTimeout. (4) During chunks, taps and paint can interleave, so no freeze. (5) On completion the result shows. Record before/after traces in the same CPU emulation context; expected result, described, is short sequential blocks instead of one wide block, with the same correct computed result.",
            "Chunk size is a balance: too small wastes repeated yielding cost, too large re-blocks. Start with a chunk taking under roughly a frame on your audience's device and measure.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const yieldToBrowser = () =>\n  "scheduler" in window && "yield" in scheduler\n    ? scheduler.yield()\n    : new Promise((r) => setTimeout(r, 0));\n\nbtn.addEventListener("click", async () => {\n  btn.textContent = "جارٍ الحساب…"; // رد فعل فوري أولًا\n  let sum = 0;\n  for (let i = 0; i < 200_000_000; i++) {\n    sum += i;\n    if (i % 5_000_000 === 0) await yieldToBrowser();\n  }\n  output.textContent = String(sum);\n});',
          explanation: {
            ar: "رد فعل فوري ثم دفعات بينها تسليم خيط؛ النقرات والرسم يتسللان فتعود الاستجابة دون حذف العمل.",
            en: "Immediate feedback, then chunks yielding the thread between them; taps and paint interleave, restoring responsiveness without deleting work.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: لا تجمد محسوس أثناء الحساب، وناتج صحيح عند الاكتمال، وكتل قصيرة في الأثر.",
        },
      },
      {
        title: {
          ar: "تأجيل غير العاجل وتخفيف معالجات متكررة",
          en: "Deferring non-urgent work and lightening frequent handlers",
        },
        paragraphs: {
          ar: [
            "تهيئة تحليلات ومكونات أسفل الشاشة وحسابات تحضيرية لا تستحق منافسة أول تفاعل؛ requestIdleCallback ينفذها وقت خمول بمهلة قصوى تضمن عدم ضياعها إن لم يأت خمول. وانتبه: عمل خمول ثقيل دفعة واحدة يعيد صنع مهمة طويلة؛ قسّمه أيضًا. ومعالج تمرير يعمل عشرات المرات في الثانية يخنق ليحدث مرة لكل إطار رسم بـrequestAnimationFrame ويقرأ قياساته مجمعة قبل كتاباته.",
            "سكربتات طرف ثالث مصدر مهام طويلة خفي: قس كلفتها في الأثر، وأجّل غير العاجل منها بعد تفاعل أول، واحذف ما لا قيمة مقاسة له. كل طرف ثالث قرار أداء وخصوصية معًا.",
          ],
          en: [
            "Analytics initialization, below-the-fold components, and preparatory computation do not deserve competing with first interaction; requestIdleCallback runs them at idle with a maximum timeout guaranteeing they are not lost if idle never comes. Beware: heavy idle work in one chunk remakes a long task; split it too. A scroll handler running dozens of times per second is throttled to once per animation frame via requestAnimationFrame, reading its measurements batched before writes.",
            "Third-party scripts are a hidden long-task source: measure their cost in the trace, defer the non-urgent past first interaction, and delete what has no measured value. Every third party is a performance and privacy decision together.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: عمل على الخيط الرئيسي وعلاجه",
            en: "Decision table: main-thread work and its treatment",
          },
          headers: {
            ar: ["العمل", "العلاج", "متى"],
            en: ["Work", "Treatment", "When"],
          },
          rows: [
            {
              cellsAr: [
                "حساب طويل في معالج نقرة",
                "رد فعل فوري ثم دفعات وتسليم",
                "حين لا بد من العمل الآن",
              ],
              cellsEn: [
                "Long computation in tap handler",
                "Immediate feedback, then chunks and yield",
                "When work must happen now",
              ],
            },
            {
              cellsAr: [
                "تهيئة تحليلات ومكونات سفلية",
                "تأجيل لخمول بمهلة قصوى",
                "حين لا يحتاجه أول تفاعل",
              ],
              cellsEn: [
                "Analytics and below-fold init",
                "Defer to idle with max timeout",
                "When first interaction does not need it",
              ],
            },
            {
              cellsAr: [
                "معالج تمرير متكرر ثقيل",
                "خنق لإطار رسم وقراءات مجمعة",
                "حين يتكرر عشرات المرات بالثانية",
              ],
              cellsEn: [
                "Frequent heavy scroll handler",
                "Throttle to animation frame, batched reads",
                "When it fires dozens of times per second",
              ],
            },
            {
              cellsAr: [
                "حساب ثقيل لا يقسم بسهولة",
                "عامل ويب خارج الخيط الرئيسي",
                "حين يبقى طويلًا بعد التقسيم",
              ],
              cellsEn: [
                "Heavy computation resisting splitting",
                "Web worker off the main thread",
                "When it stays long after splitting",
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
          ar: "خطأ: عمل ثقيل قبل أي رد فعل",
          en: "Mistake: heavy work before any feedback",
        },
        body: {
          ar: "نقرة بلا رد فعل مرئي تبدو ميتة وترفع INP؛ اعرض رد فعل فوريًا ثم اعمل.",
          en: "A tap with no visible feedback feels dead and raises INP; show immediate feedback, then work.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس على معالج مكتبي سريع",
          en: "Mistake: measuring on a fast desktop CPU",
        },
        body: {
          ar: "مهمة قصيرة عندك طويلة عند جمهور جوال؛ قيّد محاكاة المعالج عند الحكم.",
          en: "A short task for you is long for a mobile audience; throttle CPU emulation when judging.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمل خمول دفعة واحدة ثقيلة",
          en: "Mistake: idle work as one heavy chunk",
        },
        body: {
          ar: "تأجيل مهمة طويلة لا يقصرها؛ قسّم عمل الخمول أيضًا دفعات قصيرة.",
          en: "Deferring a long task does not shorten it; split idle work into short chunks too.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إصلاح معالج بحث ثقيل",
          en: "Exercise: fix a heavy search handler",
        },
        prompt: {
          ar: "معالج بحث يرشح مئة ألف عنصر ويرسم كل النتائج دفعة واحدة عند كل ضغطة مفتاح فيجمد الكتابة. اكتب خطة إصلاح: رد فعل، تقسيم أو تأجيل، ورسم محدود.",
          en: "A search handler filters a hundred thousand items and renders all results at once on each keystroke, freezing typing. Write a fix plan: feedback, splitting or deferral, and limited rendering.",
        },
        requirements: {
          ar: [
            "رد فعل فوري قبل العمل الثقيل.",
            "رسم أول نتائج فقط أو تمرير افتراضي.",
          ],
          en: [
            "Immediate feedback before heavy work.",
            "Render first results only or virtual scrolling.",
          ],
        },
        hint: {
          ar: "خنق الكتابة، ترشيح مقسم أو عامل، ورسم عشرين نتيجة أولى يكفي غالبًا.",
          en: "Debounce typing, chunked filtering or a worker, and rendering the first twenty results usually suffices.",
        },
        solution: {
          language: "javascript",
          code: 'let timer;\ninput.addEventListener("input", () => {\n  status.textContent = "جارٍ البحث…"; // رد فعل فوري\n  clearTimeout(timer);\n  timer = setTimeout(async () => {\n    const results = await filterInChunks(input.value);\n    render(results.slice(0, 20)); // ارسم أول عشرين فقط\n    status.textContent = `${results.length} نتيجة`;\n  }, 150);\n});',
          explanation: {
            ar: "خنق ورد فعل فوري وترشيح مقسم ورسم محدود يحول تجميد كتابة إلى بحث مستجيب.",
            en: "Debounce, immediate feedback, chunked filtering, and limited rendering turn frozen typing into responsive search.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تأجيل تهيئة غير عاجلة",
          en: "Exercise: defer non-urgent initialization",
        },
        prompt: {
          ar: "اكتب كودًا يؤجل تهيئة تحليلات ومكون تعليقات أسفل الشاشة لوقت خمول بمهلة قصوى، مع بديل إن غاب requestIdleCallback.",
          en: "Write code deferring analytics and below-fold comments initialization to idle time with a maximum timeout, with a fallback if requestIdleCallback is absent.",
        },
        requirements: {
          ar: [
            "مهلة قصوى حتى لا يضيع العمل.",
            "بديل setTimeout عند غياب الواجهة.",
          ],
          en: [
            "Maximum timeout so work is not lost.",
            "setTimeout fallback when the API is absent.",
          ],
        },
        hint: {
          ar: "requestIdleCallback بخيار timeout؛ بديله مؤقت قصير بعد التحميل.",
          en: "requestIdleCallback with timeout option; fallback is a short timer after load.",
        },
        solution: {
          language: "javascript",
          code: 'function whenIdle(fn) {\n  if ("requestIdleCallback" in window) {\n    requestIdleCallback(fn, { timeout: 2000 });\n  } else {\n    setTimeout(fn, 200);\n  }\n}\nwhenIdle(() => initAnalytics());\nwhenIdle(() => initComments());',
          explanation: {
            ar: "عمل غير عاجل ينتظر خمولًا بمهلة ضامنة، فلا ينافس أول تفاعل ولا يضيع.",
            en: "Non-urgent work waits for idle with a guaranteeing timeout, neither competing with first interaction nor getting lost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مهمة فوق 50 مللي ثانية تحجب نقرة ورسمًا وترفع INP وTBT.",
      "رد فعل فوري أولًا ثم عمل مقسم دفعات بينها تسليم خيط.",
      "غير العاجل يؤجل لخمول بمهلة قصوى ويقسم أيضًا.",
      "معالجات متكررة تخنق لإطار رسم وقراءات التخطيط تجمع قبل كتاباته.",
      "قس بمحاكاة معالج جمهورك لا بسرعة جهازك.",
    ],
    takeawaysEn: [
      "A task over 50ms blocks taps and paint, raising INP and TBT.",
      "Immediate feedback first, then work split into chunks yielding between them.",
      "Non-urgent work defers to idle with a max timeout and is split too.",
      "Frequent handlers throttle to animation frames; layout reads batch before writes.",
      "Measure with your audience's CPU emulation, not your machine's speed.",
    ],
    glossary: [
      {
        term: "المهمة الطويلة (Long task)",
        definition: {
          ar: "مهمة خيط رئيسي تتجاوز 50 مللي ثانية.",
          en: "Main-thread task exceeding 50 milliseconds.",
        },
      },
      {
        term: "تسليم الخيط (Yielding)",
        definition: {
          ar: "إيقاف العمل مؤقتًا لتتقدم نقرات ورسم.",
          en: "Pausing work so taps and paint can proceed.",
        },
      },
      {
        term: "scheduler.yield",
        definition: {
          ar: "واجهة حديثة لتسليم الخيط واستئناف العمل بعده.",
          en: "Modern API to yield the thread and resume work after.",
        },
      },
      {
        term: "requestIdleCallback",
        definition: {
          ar: "تنفيذ عمل غير عاجل وقت خمول المتصفح.",
          en: "Running non-urgent work during browser idle time.",
        },
      },
      {
        term: "الخنق (Throttling)",
        definition: {
          ar: "تحديد معدل تنفيذ معالج متكرر كالتمرير.",
          en: "Limiting execution rate of a frequent handler like scroll.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'btn.addEventListener("click", async () => {\n  btn.textContent = "جارٍ العمل…"; // رد فعل فوري\n  for (const chunk of chunks) {\n    process(chunk);\n    await yieldToBrowser(); // سلّم الخيط بين الدفعات\n  }\n});',
    quiz: [
      {
        questionAr: "تعريف مهمة طويلة وحد حجبها؟",
        questionEn: "Definition of a long task and its blocking portion?",
        optionsAr: [
          "أي مهمة JavaScript",
          "فوق ثانية كاملة فقط",
          "مهمة شبكة بطيئة",
          "فوق 50 مللي ثانية على الخيط الرئيسي، وما فوقها زمن حجب",
        ],
        optionsEn: [
          "Any JavaScript task",
          "Only over a full second",
          "A slow network task",
          "Over 50ms on the main thread; the excess is blocking time",
        ],
        answer: 3,
        explanationAr:
          "خمسون مللي ثانية حد التعريف، والفائض انتظار نقرة وإطار.",
        explanationEn:
          "Fifty milliseconds is the definition threshold; the excess is tap and frame waiting.",
      },
      {
        questionAr: "أول خطوة في معالج نقرة ثقيل لتحسين INP المحسوس؟",
        questionEn: "First step in a heavy tap handler to improve felt INP?",
        optionsAr: [
          "رد فعل مرئي فوري قبل العمل الثقيل المقسم",
          "حذف الزر",
          "عمل أثقل أسرع",
          "إخفاء الصفحة",
        ],
        optionsEn: [
          "Immediate visible feedback before split heavy work",
          "Delete the button",
          "Heavier work faster",
          "Hide the page",
        ],
        answer: 0,
        explanationAr: "الرسم التالي المبكر هو جوهر INP وتجربة الاستجابة.",
        explanationEn:
          "Early next paint is the essence of INP and responsiveness experience.",
      },
      {
        questionAr: "تأجيل مهمة طويلة لوقت خمول دون تقسيمها نتيجته؟",
        questionEn:
          "Deferring a long task to idle time without splitting it results in?",
        optionsAr: [
          "تختفي كلفتها",
          "تبقى طويلة حاجبة حين تعمل؛ التأجيل لا يقصرها",
          "تصبح عامل ويب",
          "تحسن CLS",
        ],
        optionsEn: [
          "Its cost vanishes",
          "It stays long and blocking when it runs; deferral does not shorten it",
          "It becomes a web worker",
          "It improves CLS",
        ],
        answer: 1,
        explanationAr: "التوقيت والطول مشكلتان مختلفتان؛ عالج الاثنين.",
        explanationEn: "Timing and length are different problems; treat both.",
      },
      {
        questionAr:
          "مهمة 40 مللي ثانية على جهازك المكتبي قد تكون مشكلة جمهور جوال لأن…",
        questionEn:
          "A 40ms task on your desktop may be a mobile-audience problem because…",
        optionsAr: [
          "الجوال لا ينفذ JavaScript",
          "الشاشة أصغر",
          "معالج الجوال أبطأ فتتجاوز عنده حد المهمة الطويلة",
          "الكاش أصغر حتمًا",
        ],
        optionsEn: [
          "Phones do not run JavaScript",
          "The screen is smaller",
          "The phone CPU is slower, so it exceeds the long-task threshold there",
          "Cache is necessarily smaller",
        ],
        answer: 2,
        explanationAr: "قيّد محاكاة المعالج لترى زمن جمهورك لا زمنك.",
        explanationEn:
          "Throttle CPU emulation to see your audience's time, not yours.",
      },
    ],
  },
  {
    slug: "web-workers-offloading",
    titleAr: "عمال الويب (Web Workers): نقل الحساب الثقيل خارج الخيط الرئيسي",
    titleEn: "Web workers: moving heavy computation off the main thread",
    summaryAr:
      "عامل الويب (Web Worker) خيط JavaScript منفصل يعمل بالتوازي مع الصفحة دون حجب نقراتها ورسمها، يتواصل معها برسائل. ننقل إليه حسابات ثقيلة — ترشيح وبحث وتحليل بيانات ومعالجة صور — ونتعلم كلفة نقل البيانات بين الخيوط، والكائنات القابلة للنقل، وحدود العامل: لا DOM له، وبدء تشغيله كلفة، ولا يناسب عملًا صغيرًا.",
    summaryEn:
      "A web worker is a separate JavaScript thread running parallel to the page without blocking its taps and paint, communicating by messages. We move heavy computation to it — filtering, search, data analysis, image processing — and learn data-transfer cost between threads, transferable objects, and worker limits: no DOM access, startup cost, and unsuitability for small work.",
    duration: "100 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API",
    prerequisitesAr: [
      "درس مهام JavaScript الطويلة والخيط الرئيسي.",
      "JavaScript وحدات ورسائل وأحداث.",
    ],
    prerequisitesEn: [
      "Long tasks and main thread lesson.",
      "JavaScript modules, messages, and events.",
    ],
    objectivesAr: [
      "إنشاء عامل ويب وتبادل رسائل طلب ونتيجة مع الصفحة.",
      "نقل حساب ثقيل مناسب لعامل وإبقاء رد الفعل والرسم على الخيط الرئيسي.",
      "فهم كلفة نسخ البيانات بين الخيوط والكائنات القابلة للنقل بلا نسخ.",
      "معرفة حدود العامل: لا DOM، كلفة بدء، وتصحيح واختبار.",
      "قرار متى عامل ومتى تقسيم خيط رئيسي ومتى لا شيء.",
    ],
    objectivesEn: [
      "Create a web worker and exchange request/result messages with the page.",
      "Move suitable heavy computation to a worker, keeping feedback and paint on the main thread.",
      "Understand data-copy cost between threads and transferable objects without copying.",
      "Know worker limits: no DOM, startup cost, debugging and testing.",
      "Decide when a worker, when main-thread splitting, and when neither.",
    ],
    explanationAr: [
      "العامل خيط منفصل بذاكرة منفصلة: لا يصل إلى DOM الصفحة ولا يعدلها، بل يحسب ويرسل نتيجة برسالة postMessage تستقبلها الصفحة فترسمها. مرشحاته المثالية حسابات نقية ثقيلة: بحث وترشيح في بيانات كبيرة، تحليل وتجميع، معالجة صور وبكسلات، ضغط وتشفير، ومحاكاة. ما يحتاج DOM كل خطوة أو عمل صغير سريع يبقى على الخيط الرئيسي مقسمًا؛ بدء عامل وتنزيل ملفه وتهيئته كلفة لا تستحق إلا عملًا يبررها أو استخدامًا متكررًا يعيد استعمال عامل قائم.",
      "البيانات بين الخيوط تُنسخ بنيويًا (Structured Clone) افتراضيًا: إرسال مصفوفة ضخمة ذهابًا ونتيجة ضخمة إيابًا قد يكلف نسخًا يأكل مكسب التوازي. الحلول: إرسال مدخلات صغيرة ونتائج ملخصة، وإبقاء البيانات الكبيرة مقيمة في العامل ترسل له استعلامات صغيرة، وكائنات قابلة للنقل (Transferable) كـArrayBuffer تنتقل ملكيتها بلا نسخ لكنها تنفصل عن المرسل. صمم بروتوكول رسائل واضحًا: نوع طلب ومعرف وبيانات، ورد بنفس المعرف، ومعالجة خطأ وإلغاء طلبات قديمة عند بحث متسارع الكتابة.",
      "عامل مشترك يعاد استعماله لطلبات متكررة أفضل من إنشاء عامل لكل نقرة. ومكتبات تخفي بروتوكول الرسائل بواجهة وعود، لكن فهم الأساس يمنع أخطاء نسخ ونقل. وقياس العامل: أثر Performance يري خيط العامل منفصلًا وخيطًا رئيسيًا حرًا أثناء الحساب، وINP ميداني يؤكد وصول الاستجابة للمستخدم. عامل لا يقاس أثره قد يكون تعقيدًا بلا مكسب.",
    ],
    explanationEn: [
      "A worker is a separate thread with separate memory: it cannot access or modify the page DOM, but computes and sends a result via postMessage that the page receives and paints. Its ideal candidates are heavy pure computations: search and filtering over large data, analysis and aggregation, image and pixel processing, compression and encryption, simulation. Work needing DOM every step or small fast work stays on the main thread, split; starting a worker, downloading its file, and initializing it is a cost only justified by worthwhile or repeated work reusing a standing worker.",
      "Data between threads is structured-cloned by default: sending a huge array over and a huge result back can cost copying that eats the parallelism gain. Solutions: send small inputs and summarized results, keep large data resident in the worker sending it small queries, and transferable objects like ArrayBuffer whose ownership moves without copying but detaches from the sender. Design a clear message protocol: request type, id, and data, reply with the same id, and handle errors and cancelling stale requests in fast-typing search.",
      "A standing shared worker reused for repeated requests beats creating a worker per tap. Libraries hide the message protocol behind a promise interface, but understanding the basics prevents copy and transfer mistakes. Measuring the worker: the Performance trace shows the worker thread separate and the main thread free during computation, and field INP confirms responsiveness reached the user. A worker whose impact is unmeasured may be complexity without gain.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بحث ثقيل في عامل خطوة بخطوة",
          en: "Start here: an easy example first — heavy search in a worker, step by step",
        },
        paragraphs: {
          ar: [
            "(1) الصفحة تنشئ عاملًا من ملف search-worker.js مرة واحدة. (2) عند كتابة المستخدم ترسل الصفحة رسالة فيها نص البحث ومعرف طلب متزايد، وتعرض «جارٍ البحث» فورًا. (3) العامل يرشح بيانات كبيرة مقيمة عنده دون حجب كتابة المستخدم. (4) يرسل النتائج الأولى فقط مع نفس المعرف. (5) الصفحة تتجاهل ردًا قديمًا معرفه أقدم من آخر طلب، وترسم النتائج. النتيجة المتوقعة وصفًا: كتابة سلسة أثناء بحث ثقيل، ونتائج تصل دون تجميد، لأن الحساب على خيط آخر.",
            "لاحظ إبقاء البيانات الكبيرة في العامل وإرسال استعلامات صغيرة ونتائج محدودة؛ نسخ البيانات كلها مع كل حرف يلغي المكسب.",
          ],
          en: [
            "(1) The page creates a worker from search-worker.js once. (2) As the user types, the page sends a message with query text and an increasing request id, showing 'searching' immediately. (3) The worker filters large data resident with it without blocking typing. (4) It sends only the first results with the same id. (5) The page ignores a stale reply whose id is older than the latest request and paints results. Expected result, described: smooth typing during heavy search and results arriving without freezing, because computation is on another thread.",
            "Note keeping large data in the worker and sending small queries and limited results; copying all data per keystroke cancels the gain.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// الصفحة: عامل واحد يعاد استعماله\nconst worker = new Worker("search-worker.js", { type: "module" });\nlet requestId = 0;\ninput.addEventListener("input", () => {\n  status.textContent = "جارٍ البحث…";\n  worker.postMessage({ id: ++requestId, query: input.value });\n});\nworker.addEventListener("message", (e) => {\n  if (e.data.id !== requestId) return; // تجاهل رد قديم\n  render(e.data.results);\n});\n\n// search-worker.js: بيانات كبيرة مقيمة هنا\nlet catalog = [];\nself.addEventListener("message", (e) => {\n  const { id, query } = e.data;\n  const results = catalog.filter((x) => x.name.includes(query)).slice(0, 20);\n  self.postMessage({ id, results });\n});',
          explanation: {
            ar: "بروتوكول رسائل بمعرف طلب يمنع ردودًا قديمة، وبيانات كبيرة مقيمة في العامل، ونتائج محدودة تعود للرسم على الخيط الرئيسي.",
            en: "Message protocol with request id preventing stale replies, large data resident in the worker, and limited results returning to paint on the main thread.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: كتابة لا تتجمد أثناء الترشيح، ونتائج أحدث طلب فقط تُرسم.",
        },
      },
      {
        title: {
          ar: "كلفة النقل وحدود العامل وقرار الاستخدام",
          en: "Transfer cost, worker limits, and the usage decision",
        },
        paragraphs: {
          ar: [
            "نسخ بنيوي لبيانات ضخمة ذهابًا وإيابًا كلفة حقيقية على الخيطين؛ قلّل ما يعبر: مدخلات صغيرة، نتائج ملخصة أو أول صفحة فقط، وبيانات مقيمة في العامل. ArrayBuffer قابل للنقل ينتقل بلا نسخ لكنه ينفصل عن المرسل فلا يعود صالحًا عنده؛ مناسب لبكسلات صورة تعالج وترجع. والعامل لا DOM له ولا نافذة؛ أي نتيجة بصرية ترجع رسالة لترسمها الصفحة.",
            "قرار الاستخدام بثلاثة أسئلة: هل العمل حسابي ثقيل ومتكرر أو طويل بما يبرر كلفة بدء ونقل؟ هل ينفصل عن DOM بخطوات نقية؟ هل قست مهمة طويلة فعلية يعالجها؟ نعم ثلاثًا تعني عاملًا؛ عمل قصير أو DOMي كثيف يعني تقسيم خيط رئيسي؛ ولا مشكلة مقاسة تعني لا تعقيد جديد.",
          ],
          en: [
            "Structured copying of huge data back and forth is a real cost on both threads; minimize what crosses: small inputs, summarized results or first page only, data resident in the worker. A transferable ArrayBuffer moves without copying but detaches from the sender, unusable there afterward; suited to image pixels processed and returned. The worker has no DOM and no window; any visual result returns as a message for the page to paint.",
            "The usage decision in three questions: is the work heavy computation, repeated or long enough to justify startup and transfer cost? Does it separate from DOM in pure steps? Did you measure an actual long task it treats? Three yeses mean a worker; short or DOM-heavy work means main-thread splitting; no measured problem means no new complexity.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: عمل ثقيل وأين يذهب",
            en: "Decision table: heavy work and where it goes",
          },
          headers: {
            ar: ["العمل", "الوجهة", "السبب"],
            en: ["Work", "Destination", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ترشيح مئة ألف عنصر عند بحث",
                "عامل ببيانات مقيمة",
                "حساب نقي ثقيل متكرر بلا DOM",
              ],
              cellsEn: [
                "Filtering 100k items on search",
                "Worker with resident data",
                "Heavy repeated pure computation, no DOM",
              ],
            },
            {
              cellsAr: [
                "تحديث DOM واسع بعد نقرة",
                "خيط رئيسي مقسم ورسم محدود",
                "DOM لا يعيش إلا على الخيط الرئيسي",
              ],
              cellsEn: [
                "Wide DOM update after tap",
                "Main thread split, limited paint",
                "DOM lives only on the main thread",
              ],
            },
            {
              cellsAr: [
                "معالجة بكسلات صورة كبيرة",
                "عامل بنقل ArrayBuffer",
                "حساب ثقيل ونقل بلا نسخ",
              ],
              cellsEn: [
                "Large image pixel processing",
                "Worker with ArrayBuffer transfer",
                "Heavy computation, copy-free transfer",
              ],
            },
            {
              cellsAr: [
                "حساب صغير سريع",
                "خيط رئيسي كما هو",
                "كلفة عامل ونقل أكبر من العمل",
              ],
              cellsEn: [
                "Small fast computation",
                "Main thread as is",
                "Worker and transfer cost exceeds the work",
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
          ar: "خطأ: عامل لكل نقرة",
          en: "Mistake: a worker per tap",
        },
        body: {
          ar: "كلفة بدء وتنزيل كل مرة تلتهم المكسب؛ عامل قائم يعاد استعماله.",
          en: "Startup and download cost each time eats the gain; a standing worker is reused.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بيانات ضخمة مع كل رسالة",
          en: "Mistake: copying huge data with every message",
        },
        body: {
          ar: "النسخ البنيوي كلفة على الخيطين؛ بيانات مقيمة واستعلامات صغيرة ونتائج محدودة.",
          en: "Structured copying costs both threads; resident data, small queries, limited results.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاولة لمس DOM من العامل",
          en: "Mistake: trying to touch DOM from the worker",
        },
        body: {
          ar: "لا DOM في العامل؛ يحسب ويرسل نتيجة ترسمها الصفحة.",
          en: "No DOM in a worker; it computes and sends a result the page paints.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عامل تجميع بيانات",
          en: "Exercise: a data aggregation worker",
        },
        prompt: {
          ar: "اكتب عاملًا يستقبل أرقام مبيعات كبيرة مرة واحدة ثم طلبات تجميع صغيرة (مجموع ومتوسط وأعلى) ويرد بملخص فقط، مع بروتوكول معرف طلب.",
          en: "Write a worker receiving large sales numbers once, then small aggregation requests (sum, average, max), replying with summary only, with a request-id protocol.",
        },
        requirements: {
          ar: [
            "بيانات كبيرة ترسل مرة وتقيم في العامل.",
            "ردود ملخصة صغيرة بمعرف طلب.",
          ],
          en: [
            "Large data sent once and resident in the worker.",
            "Small summarized replies with request id.",
          ],
        },
        hint: {
          ar: "رسالة تهيئة بالبيانات، ورسائل استعلام صغيرة بعدها.",
          en: "An init message with data, then small query messages after.",
        },
        solution: {
          language: "javascript",
          code: '// worker.js\nlet sales = [];\nself.addEventListener("message", (e) => {\n  const { id, type, data } = e.data;\n  if (type === "init") { sales = data; return; }\n  const sum = sales.reduce((a, b) => a + b, 0);\n  self.postMessage({ id, sum, avg: sum / sales.length,\n                     max: Math.max(...sales) });\n});',
          explanation: {
            ar: "بيانات مقيمة مرة واحدة واستعلامات وردود صغيرة؛ كلفة النقل تدفع مرة لا مع كل طلب.",
            en: "Data resident once with small queries and replies; transfer cost paid once, not per request.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار عامل أم تقسيم",
          en: "Exercise: worker or splitting decision",
        },
        prompt: {
          ar: "ثلاثة أعمال: تنسيق تاريخ واحد، تحليل ملف CSV ضخم عند رفع، إعادة رسم قائمة ألف عنصر. قرر وجهة كل منها وبرر بأسئلة الدرس الثلاثة.",
          en: "Three works: formatting one date, analyzing a huge CSV on upload, re-rendering a thousand-item list. Decide each destination justified by the lesson's three questions.",
        },
        requirements: {
          ar: ["قرار مبرر لكل عمل من الثلاثة.", "ذكر كلفة بدء ونقل حيث تهم."],
          en: [
            "A justified decision for each of the three works.",
            "Mention startup and transfer cost where relevant.",
          ],
        },
        hint: {
          ar: "صغير يبقى، حساب ضخم نقي عامل، رسم DOM خيط رئيسي محدود ومقسم.",
          en: "Small stays, huge pure computation worker, DOM paint main thread limited and split.",
        },
        solution: {
          language: "text",
          code: "1) One date format: main thread; tiny work, worker cost larger.\n2) Huge CSV analysis: worker; heavy pure computation, send file\n   buffer as transferable, reply with summary.\n3) 1000-item list render: main thread; DOM work, render first\n   page / virtualize and split updates with yielding.",
          explanation: {
            ar: "قرارات بأسئلة الثقل والانفصال عن DOM والمشكلة المقاسة، لا بحماس تقنية جديدة.",
            en: "Decisions by heaviness, DOM separation, and measured problem, not new-technology enthusiasm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عامل الويب خيط حساب منفصل بلا DOM يتواصل برسائل.",
      "بيانات كبيرة تقيم في العامل واستعلامات ونتائج صغيرة تعبر.",
      "نسخ بنيوي كلفة، وArrayBuffer قابل للنقل بلا نسخ لكنه ينفصل.",
      "عامل قائم يعاد استعماله، لا عامل لكل نقرة.",
      "عامل لثقيل نقي مقاس، وتقسيم لDOMي، ولا تعقيد بلا مشكلة مقاسة.",
    ],
    takeawaysEn: [
      "A web worker is a separate computation thread without DOM, communicating by messages.",
      "Large data resides in the worker; small queries and results cross.",
      "Structured copying costs; transferable ArrayBuffer moves copy-free but detaches.",
      "A standing reused worker, not a worker per tap.",
      "Worker for measured heavy pure work, splitting for DOM work, no complexity without a measured problem.",
    ],
    glossary: [
      {
        term: "عامل الويب (Web Worker)",
        definition: {
          ar: "خيط JavaScript منفصل يعمل بالتوازي مع الصفحة.",
          en: "Separate JavaScript thread running parallel to the page.",
        },
      },
      {
        term: "postMessage",
        definition: {
          ar: "إرسال رسالة بين الصفحة والعامل.",
          en: "Sending a message between page and worker.",
        },
      },
      {
        term: "النسخ البنيوي (Structured clone)",
        definition: {
          ar: "نسخ بيانات عميق عند عبورها بين الخيوط افتراضيًا.",
          en: "Deep data copying when crossing threads by default.",
        },
      },
      {
        term: "القابل للنقل (Transferable)",
        definition: {
          ar: "كائن تنتقل ملكيته بين خيوط بلا نسخ وينفصل عن مرسله.",
          en: "Object whose ownership moves between threads without copying, detaching from sender.",
        },
      },
      {
        term: "البيانات المقيمة (Resident data)",
        definition: {
          ar: "بيانات كبيرة تبقى في العامل وتستعلم برسائل صغيرة.",
          en: "Large data staying in the worker, queried by small messages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'const worker = new Worker("search-worker.js", { type: "module" });\nworker.postMessage({ id: 1, query: "سند" });\nworker.addEventListener("message", (e) => render(e.data.results));',
    quiz: [
      {
        questionAr: "ماذا لا يستطيع عامل الويب فعله مباشرة؟",
        questionEn: "What can a web worker not do directly?",
        optionsAr: [
          "لمس DOM الصفحة وتعديله",
          "حساب ترشيح ثقيل",
          "إرسال رسالة للصفحة",
          "معالجة بكسلات",
        ],
        optionsEn: [
          "Touch and modify the page DOM",
          "Heavy filtering computation",
          "Send a message to the page",
          "Process pixels",
        ],
        answer: 0,
        explanationAr:
          "العامل يحسب ويرسل نتيجة ترسمها الصفحة على خيطها الرئيسي.",
        explanationEn:
          "The worker computes and sends a result the page paints on its main thread.",
      },
      {
        questionAr: "إرسال مصفوفة ضخمة مع كل حرف بحث إلى عامل مشكلته؟",
        questionEn:
          "Sending a huge array with every search keystroke to a worker: the problem?",
        optionsAr: [
          "العامل يرفض الرسائل",
          "نسخ بنيوي متكرر يأكل مكسب التوازي؛ البيانات تقيم في العامل",
          "البحث يصبح أدق",
          "لا مشكلة",
        ],
        optionsEn: [
          "The worker refuses messages",
          "Repeated structured copying eats parallelism gain; data should reside in the worker",
          "Search becomes more accurate",
          "No problem",
        ],
        answer: 1,
        explanationAr:
          "استعلامات صغيرة وبيانات مقيمة ونتائج محدودة تصميم النقل الصحيح.",
        explanationEn:
          "Small queries, resident data, and limited results are correct transfer design.",
      },
      {
        questionAr: "ArrayBuffer قابل للنقل عند إرساله لعامل…",
        questionEn: "A transferable ArrayBuffer sent to a worker…",
        optionsAr: [
          "ينسخ مرتين",
          "يبقى صالحًا في الطرفين دائمًا",
          "ينتقل بلا نسخ وينفصل عن المرسل فلا يعود صالحًا عنده",
          "يتحول إلى DOM",
        ],
        optionsEn: [
          "Copies twice",
          "Stays valid on both sides always",
          "Moves without copying and detaches from the sender, unusable there after",
          "Turns into DOM",
        ],
        answer: 2,
        explanationAr: "نقل ملكية لا نسخ؛ المرسل يفقد الوصول إليه.",
        explanationEn:
          "Ownership transfer, not copying; the sender loses access to it.",
      },
      {
        questionAr: "حساب صغير سريع في معالج نقرة وجهته الصحيحة؟",
        questionEn:
          "A small fast computation in a tap handler: correct destination?",
        optionsAr: [
          "عامل جديد لكل نقرة",
          "حذف الحساب",
          "خادم بعيد دائمًا",
          "الخيط الرئيسي كما هو؛ كلفة عامل أكبر من العمل",
        ],
        optionsEn: [
          "A new worker per tap",
          "Delete the computation",
          "A remote server always",
          "Main thread as is; worker cost exceeds the work",
        ],
        answer: 3,
        explanationAr: "عامل لثقيل مقاس يبرر بدءه ونقله لا لكل حساب.",
        explanationEn:
          "A worker is for measured heavy work justifying startup and transfer, not every computation.",
      },
    ],
  },
  {
    slug: "http-caching-headers-strategy",
    titleAr:
      "تخزين HTTP المؤقت (HTTP Caching): ترويسات واستراتيجية أصول ومستندات",
    titleEn: "HTTP caching: headers and strategy for assets and documents",
    summaryAr:
      "الكاش أسرع طلب هو الذي لا يحدث: أصول ثابتة ببصمة إصدار تُخزّن طويلًا بلا إعادة تحقق، ومستندات HTML تُعاد مراجعتها حتى لا يرى الزائر صفحة قديمة، وواجهات API خاصة لا تُخزّن مشتركًا أبدًا. نتعلم Cache-Control بكل توجيهاته، وETag وإعادة التحقق، وبصمات أسماء الملفات، واستراتيجية لكل نوع مورد بلا كسر تحديثات.",
    summaryEn:
      "The fastest request is the one that never happens: fingerprinted static assets cache long without revalidation, HTML documents revalidate so visitors never see a stale page, and private APIs never cache shared. We learn Cache-Control with all its directives, ETag and revalidation, filename fingerprints, and a strategy per resource type without breaking updates.",
    duration: "100 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
    prerequisitesAr: [
      "دروس الشلال والزيارة المتكررة والمسار الحرج.",
      "أساسيات HTTP ترويسات وطلب ورد.",
    ],
    prerequisitesEn: [
      "Waterfall, repeat view, and critical path lessons.",
      "HTTP basics: headers, request and response.",
    ],
    objectivesAr: [
      "كتابة Cache-Control صحيحة لأصول ثابتة ببصمة إصدار ومستندات وAPI.",
      "شرح ETag وإعادة تحقق 304 وكلفة رحلتها مقابل تنزيل كامل.",
      "بصمة أسماء ملفات تجعل كاشًا طويلًا آمنًا مع كل نشر جديد.",
      "تمييز كاش متصفح خاص وكاش مشترك CDN وما لا يُخزّن مشتركًا أبدًا.",
      "تشخيص كاش مكسور أو قديم من الشلال والترويسات وإصلاحه.",
    ],
    objectivesEn: [
      "Write correct Cache-Control for fingerprinted static assets, documents, and APIs.",
      "Explain ETag, 304 revalidation, and its trip cost versus full download.",
      "Fingerprint filenames making long cache safe with every new deploy.",
      "Distinguish private browser cache and shared CDN cache and what never caches shared.",
      "Diagnose broken or stale cache from waterfall and headers and fix it.",
    ],
    explanationAr: [
      "ترويسة Cache-Control لغة سياسة الكاش: max-age ثواني صلاحية النسخة دون سؤال الخادم، وimmutable تعني لن يتغير هذا الرابط أبدًا فلا إعادة تحقق حتى عند تحديث الصفحة، وno-cache تعني خزّن لكن أعد التحقق قبل كل استخدام، وno-store تعني لا تخزّن إطلاقًا لبيانات حساسة، وprivate للمتصفح فقط لا كاش مشترك، وpublic قابلة لكاش مشترك. الخلط الأشهر: no-cache لا تعني لا كاش؛ تعني تحقق قبل الاستخدام، بينما no-store هي المنع الكامل.",
      "استراتيجية الأصول الثابتة الذهبية: اسم ملف ببصمة محتوى (app.a1b2c3.js) يتغير اسمه كلما تغير محتواه، فيُخزّن سنة كاملة immutable بأمان لأن نشرًا جديدًا يعني اسمًا جديدًا يطلبه مستند جديد. مستند HTML عكس ذلك: رابط ثابت ومحتوى متغير، فيُعاد تحققه كل زيارة بـno-cache مع ETag، فيرد الخادم 304 بلا جسم إن لم يتغير أو مستندًا جديدًا إن تغير. رحلة إعادة تحقق أرخص من تنزيل كامل لكنها رحلة شبكة؛ مستند مخزّن على حافة CDN قصير العمر يوازن سرعة وحداثة لصفحات عامة.",
      "API وبيانات مستخدم منطقة خطر: رد خاص بمستخدم لا يُخزّن في كاش مشترك أبدًا وإلا تسرب لغيره، وprivate أو no-store حسب الحساسية. وبيانات عامة بطيئة التغير قد تُخزّن قصيرًا مع stale-while-revalidate: قدّم نسخة قديمة فورًا وحدّث في الخلفية للطلب التالي، موازنة سرعة وحداثة مقبولة لقوائم عامة لا لأسعار دفع أو أرصدة. كل سياسة كاش قرار حداثة وخصوصية معًا، وخطؤها إما بطء دائم أو محتوى قديم أو تسريب.",
    ],
    explanationEn: [
      "The Cache-Control header is cache policy language: max-age is seconds a copy stays valid without asking the server, immutable means this URL never changes so no revalidation even on reload, no-cache means store but revalidate before every use, no-store means never store at all for sensitive data, private is browser-only not shared cache, public is shared-cacheable. The most common confusion: no-cache does not mean no caching; it means validate before use, while no-store is the complete prohibition.",
      "The golden static-asset strategy: a content-fingerprinted filename (app.a1b2c3.js) changes name whenever content changes, so it caches a full year immutable safely because a new deploy means a new name requested by a new document. The HTML document is the opposite: fixed URL, changing content, so it revalidates every visit with no-cache plus ETag, and the server replies 304 with no body if unchanged or a new document if changed. A revalidation trip is cheaper than full download but still a network trip; a short-lived CDN-edge-cached document balances speed and freshness for public pages.",
      "APIs and user data are a danger zone: a user-specific response never caches in shared cache or it leaks to others, with private or no-store per sensitivity. Slow-changing public data may cache briefly with stale-while-revalidate: serve a stale copy immediately and refresh in background for the next request, a speed/freshness balance acceptable for public lists, not checkout prices or balances. Every cache policy is a freshness and privacy decision together, and its error is either permanent slowness, stale content, or leakage.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ثلاث ترويسات لثلاثة أنواع موارد خطوة بخطوة",
          en: "Start here: an easy example first — three headers for three resource types, step by step",
        },
        paragraphs: {
          ar: [
            "(1) أصل ثابت ببصمة إصدار: كاش سنة immutable فلا يسأل المتصفح عنه أبدًا حتى يتغير اسمه بنشر جديد. (2) مستند HTML: no-cache فيخزّن ويعيد تحقق بـETag كل زيارة، و304 رخيصة إن لم يتغير. (3) API خاص بمستخدم: private وno-store لبيانات حساسة فلا كاش مشترك ولا تخزين. (4) زور الصفحة مرتين وراقب الشلال الثاني: الأصول تختفي من الشبكة، والمستند طلب تحقق صغير، والAPI طلب كامل دائمًا. النتيجة المتوقعة وصفًا: زيارة متكررة أخف بكثير بلا محتوى قديم وبلا تسريب خاص.",
            "لو رأيت الأصول تنزّل كاملة في الزيارة الثانية فترويساتك أو بصماتك مكسورة؛ الشلال الثاني كاشف كاش صادق.",
          ],
          en: [
            "(1) Fingerprinted static asset: one-year immutable cache, so the browser never asks about it until its name changes in a new deploy. (2) HTML document: no-cache, stored and revalidated by ETag each visit, cheap 304 if unchanged. (3) User-private API: private and no-store for sensitive data, no shared cache and no storage. (4) Visit the page twice and watch the second waterfall: assets vanish from network, document is a small validation request, API is always a full request. Expected result, described: a much lighter repeat visit with no stale content and no private leakage.",
            "If assets download fully on the second visit, your headers or fingerprints are broken; the second waterfall is an honest cache detector.",
          ],
        },
        code: {
          language: "http",
          snippet:
            '# أصل ثابت ببصمة محتوى: كاش طويل آمن\nGET /assets/app.a1b2c3.js\nCache-Control: public, max-age=31536000, immutable\n\n# مستند HTML: خزّن وأعد تحقق كل زيارة\nGET /product\nCache-Control: no-cache\nETag: "v42"\n\n# API خاص حساس: لا تخزين إطلاقًا\nGET /api/my-orders\nCache-Control: private, no-store',
          explanation: {
            ar: "ثلاث سياسات لثلاثة أنواع: ثابت مبصوم طويلًا، مستند يعاد تحققه، وخاص حساس لا يخزّن. الخلط بينها بطء أو قدم أو تسريب.",
            en: "Three policies for three types: fingerprinted static long, document revalidated, sensitive private never stored. Confusing them means slowness, staleness, or leakage.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا في زيارة متكررة: أصول من الكاش، مستند تحقق 304 إن لم يتغير، وAPI طلب جديد كامل.",
        },
      },
      {
        title: {
          ar: "ETag وstale-while-revalidate وكاش مشترك",
          en: "ETag, stale-while-revalidate, and shared cache",
        },
        paragraphs: {
          ar: [
            "ETag بصمة نسخة مورد يرسلها الخادم؛ عند إعادة التحقق يرسلها المتصفح في If-None-Match فيرد الخادم 304 بلا جسم إن تطابقت. توفر تنزيلًا كاملًا لكن رحلة الشبكة باقية بزمن سفرها، فمستند يعاد تحققه من خادم بعيد يدفع TTFB كل زيارة؛ كاش حافة CDN للمستند العام قصير العمر أو stale-while-revalidate يقلل الرحلات بحداثة مقبولة. بيانات عامة كقائمة منتجات تتحمل قدم دقائق؛ سعر دفع أو رصيد لا يتحمل ثانية قدم.",
            "كاش مشترك CDN يخدم زوارًا كثيرين من نسخة واحدة فيضاعف مكسبه وخطر خطئه: صفحة عامة مخزّنة مشتركًا سرعة للجميع، وصفحة فيها اسم مستخدم مخزّنة مشتركًا تسريب للجميع. قاعدة لا تنكسر: ما يختلف باختلاف المستخدم لا يدخل كاشًا مشتركًا، وترويسات Vary تعلن ما يغير الرد كاللغة والترميز حتى لا تقدم نسخة بلغة لزائر بلغة أخرى.",
          ],
          en: [
            "ETag is a resource version fingerprint the server sends; on revalidation the browser sends it in If-None-Match and the server replies 304 with no body if it matches. It saves full download but the network trip remains with its travel time, so a document revalidated from a distant server pays TTFB every visit; short-lived CDN edge cache for the public document or stale-while-revalidate reduces trips at acceptable freshness. Public data like a product list tolerates minutes of staleness; a checkout price or balance tolerates no second of it.",
            "A shared CDN cache serves many visitors from one copy, multiplying both its gain and its error risk: a public page cached shared is speed for all, and a page containing a user's name cached shared is leakage to all. An unbreakable rule: what varies by user never enters shared cache, and Vary headers declare what changes the response, like language and encoding, so a version in one language is not served to a visitor in another.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: نوع مورد وسياسة كاشه",
            en: "Decision table: resource type and its cache policy",
          },
          headers: {
            ar: ["المورد", "السياسة", "السبب"],
            en: ["Resource", "Policy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أصل ثابت ببصمة إصدار",
                "public, max-age=31536000, immutable",
                "الاسم يتغير بتغير المحتوى فلا قدم",
              ],
              cellsEn: [
                "Fingerprinted static asset",
                "public, max-age=31536000, immutable",
                "Name changes with content, so no staleness",
              ],
            },
            {
              cellsAr: [
                "مستند HTML عام",
                "no-cache مع ETag أو كاش حافة قصير",
                "حداثة مع تحقق رخيص أو سرعة حافة",
              ],
              cellsEn: [
                "Public HTML document",
                "no-cache with ETag or short edge cache",
                "Freshness with cheap validation or edge speed",
              ],
            },
            {
              cellsAr: [
                "قائمة عامة بطيئة التغير",
                "max-age قصير + stale-while-revalidate",
                "سرعة فورية وحداثة خلفية مقبولة",
              ],
              cellsEn: [
                "Slow-changing public list",
                "Short max-age + stale-while-revalidate",
                "Immediate speed, acceptable background freshness",
              ],
            },
            {
              cellsAr: [
                "API خاص أو حساس",
                "private, no-store",
                "لا كاش مشترك ولا تخزين لتسريب أو قدم خطر",
              ],
              cellsEn: [
                "Private or sensitive API",
                "private, no-store",
                "No shared cache or storage against leakage or dangerous staleness",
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
          ar: "خطأ: كاش طويل لرابط ثابت المحتوى متغير",
          en: "Mistake: long cache for a fixed URL with changing content",
        },
        body: {
          ar: "زوار يرون نسخة قديمة أسابيع؛ الطويل للمبصوم فقط والمستند يعاد تحققه.",
          en: "Visitors see a stale version for weeks; long cache is for fingerprinted only, documents revalidate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين no-cache وno-store",
          en: "Mistake: confusing no-cache with no-store",
        },
        body: {
          ar: "الأولى تخزين مع تحقق قبل استخدام، والثانية منع تخزين كامل للحساس.",
          en: "The first is store with validate-before-use; the second is complete storage prohibition for sensitive data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش مشترك لرد يختلف بالمستخدم",
          en: "Mistake: shared cache for a user-varying response",
        },
        body: {
          ar: "تسريب بيانات مستخدم لغيره؛ خاص لا يدخل كاشًا مشتركًا أبدًا.",
          en: "Leaking one user's data to another; private never enters shared cache.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسات كاش لمتجر كامل",
          en: "Exercise: cache policies for a whole store",
        },
        prompt: {
          ar: "اكتب Cache-Control لكل من: ملف CSS ببصمة، صفحة منتج عامة، قائمة منتجات API عامة تتغير كل ساعة، صفحة طلباتي الخاصة، صورة منتج برابط ثابت تستبدل أحيانًا بنفس الاسم.",
          en: "Write Cache-Control for each: fingerprinted CSS file, public product page, public product-list API changing hourly, private my-orders page, product image at a fixed URL sometimes replaced under the same name.",
        },
        requirements: {
          ar: [
            "سياسة مبررة لكل مورد من الخمسة.",
            "معالجة صورة الرابط الثابت بخطر قدمها.",
          ],
          en: [
            "A justified policy for each of the five resources.",
            "Handle the fixed-URL image with its staleness risk.",
          ],
        },
        hint: {
          ar: "مبصوم طويل، مستند تحقق، قائمة قصير مع stale، خاص no-store، صورة ثابتة قصير أو بصمة.",
          en: "Fingerprinted long, document validate, list short with stale, private no-store, fixed image short or fingerprint it.",
        },
        solution: {
          language: "http",
          code: "# CSS مبصوم\nCache-Control: public, max-age=31536000, immutable\n# صفحة منتج عامة\nCache-Control: no-cache\n# قائمة API عامة\nCache-Control: public, max-age=300, stale-while-revalidate=3600\n# طلباتي الخاصة\nCache-Control: private, no-store\n# صورة رابط ثابت: قصير حتى تبصم أسماؤها\nCache-Control: public, max-age=86400",
          explanation: {
            ar: "كل سياسة بموازنة حداثة وخصوصية نوع موردها؛ صورة الرابط الثابت لا تستحق طويلًا حتى تبصم.",
            en: "Each policy balancing its resource type's freshness and privacy; a fixed-URL image does not earn long cache until fingerprinted.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص زيارة متكررة ثقيلة",
          en: "Exercise: diagnose a heavy repeat visit",
        },
        prompt: {
          ar: "شلال زيارة متكررة كالأولى تقريبًا وأصول بلا بصمات وترويسة max-age=0 على كل شيء. حدد السببين وخطة إصلاح بترتيب وقياس تحقق.",
          en: "Repeat-view waterfall nearly identical to the first, assets without fingerprints, and max-age=0 on everything. Name both causes and a ranked fix plan with verification measurement.",
        },
        requirements: {
          ar: [
            "سببان مميزان: بصمة وترويسة.",
            "تحقق بشلال زيارة متكررة بعد الإصلاح.",
          ],
          en: [
            "Two distinct causes: fingerprint and header.",
            "Verification by repeat-view waterfall after the fix.",
          ],
        },
        hint: {
          ar: "بصمة أسماء في البناء أولًا ثم ترويسات طويلة للمبصوم وتحقق للمستند.",
          en: "Filename fingerprinting in build first, then long headers for fingerprinted and validation for the document.",
        },
        solution: {
          language: "text",
          code: "Causes: no filename fingerprints, max-age=0 everywhere.\nFix order:\n1) Fingerprint static assets in build output.\n2) Long immutable cache for fingerprinted assets.\n3) Document no-cache + ETag revalidation.\nVerify: repeat-view waterfall; assets vanish from network,\ndocument is a small 304 when unchanged.",
          explanation: {
            ar: "إصلاح بصمة ثم ترويسة يحول زيارة متكررة ثقيلة إلى خفيفة بلا قدم محتوى.",
            en: "Fingerprint-then-header fix turns a heavy repeat visit light without stale content.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مبصوم الاسم يخزّن سنة immutable بأمان؛ ثابت الرابط يعاد تحققه.",
      "no-cache تحقق قبل استخدام، وno-store منع تخزين كامل للحساس.",
      "ETag و304 يوفران تنزيلًا كاملًا لا رحلة الشبكة نفسها.",
      "ما يختلف بالمستخدم لا يدخل كاشًا مشتركًا أبدًا.",
      "شلال الزيارة المتكررة كاشف صدق سياسة الكاش كلها.",
    ],
    takeawaysEn: [
      "Fingerprinted names cache a year immutable safely; fixed URLs revalidate.",
      "no-cache is validate before use; no-store is complete prohibition for sensitive data.",
      "ETag and 304 save full download, not the network trip itself.",
      "What varies by user never enters shared cache.",
      "The repeat-view waterfall is the honesty detector of the whole cache policy.",
    ],
    glossary: [
      {
        term: "Cache-Control",
        definition: {
          ar: "ترويسة سياسة التخزين المؤقت وتوجيهاتها.",
          en: "Cache policy header and its directives.",
        },
      },
      {
        term: "immutable",
        definition: {
          ar: "رابط لن يتغير محتواه فلا إعادة تحقق له.",
          en: "URL whose content never changes, so no revalidation.",
        },
      },
      {
        term: "ETag",
        definition: {
          ar: "بصمة نسخة مورد لإعادة تحقق رخيصة بـ304.",
          en: "Resource version fingerprint for cheap 304 revalidation.",
        },
      },
      {
        term: "بصمة الاسم (Fingerprint)",
        definition: {
          ar: "جزء من اسم ملف مشتق من محتواه يتغير بتغيره.",
          en: "Filename part derived from content, changing when it changes.",
        },
      },
      {
        term: "stale-while-revalidate",
        definition: {
          ar: "تقديم نسخة قديمة فورًا وتحديثها في الخلفية.",
          en: "Serving a stale copy immediately and refreshing in background.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أصل مبصوم: سنة كاملة بلا إعادة تحقق\nCache-Control: public, max-age=31536000, immutable\n# مستند: تحقق كل زيارة\nCache-Control: no-cache",
    quiz: [
      {
        questionAr:
          "ملف app.js برابط ثابت ومحتوى يتغير كل نشر، وترويسة كاش سنة. النتيجة؟",
        questionEn:
          "app.js at a fixed URL changing every deploy, with one-year cache header. Result?",
        optionsAr: [
          "سرعة مثالية بلا خطر",
          "زوار عائدون يرون كودًا قديمًا طويلًا؛ الطويل للمبصوم فقط",
          "المتصفح يتجاهل الترويسة",
          "النشر يحدث الكاش وحده",
        ],
        optionsEn: [
          "Perfect speed with no risk",
          "Returning visitors see old code for long; long cache is for fingerprinted only",
          "The browser ignores the header",
          "Deploying updates cache by itself",
        ],
        answer: 1,
        explanationAr:
          "رابط ثابت وكاش طويل وصفة محتوى قديم؛ البصمة تحلها بتغير الاسم.",
        explanationEn:
          "Fixed URL plus long cache is a stale-content recipe; fingerprinting solves it by changing the name.",
      },
      {
        questionAr: "no-cache تعني بدقة؟",
        questionEn: "no-cache precisely means?",
        optionsAr: [
          "لا تخزّن إطلاقًا",
          "خزّن سنة",
          "خزّن لكن أعد التحقق قبل كل استخدام",
          "كاش مشترك فقط",
        ],
        optionsEn: [
          "Never store at all",
          "Cache for a year",
          "Store but revalidate before every use",
          "Shared cache only",
        ],
        answer: 2,
        explanationAr: "منع التخزين الكامل هو no-store لا no-cache.",
        explanationEn:
          "Complete storage prohibition is no-store, not no-cache.",
      },
      {
        questionAr: "رد 304 عند إعادة تحقق يوفر ماذا ولا يوفر ماذا؟",
        questionEn: "A 304 revalidation response saves what and not what?",
        optionsAr: [
          "يوفر كل شيء",
          "لا يوفر شيئًا",
          "يوفر DNS فقط",
          "يوفر تنزيل الجسم كاملًا ولا يوفر رحلة الشبكة وزمن سفرها",
        ],
        optionsEn: [
          "Saves everything",
          "Saves nothing",
          "Saves DNS only",
          "Saves full body download, not the network trip and its travel time",
        ],
        answer: 3,
        explanationAr: "تحقق رخيص لكنه رحلة؛ كاش حافة يقلل الرحلات نفسها.",
        explanationEn:
          "Cheap validation but still a trip; edge cache reduces trips themselves.",
      },
      {
        questionAr:
          "صفحة فيها اسم المستخدم وبياناته خزّنت في كاش CDN مشترك. الحكم؟",
        questionEn:
          "A page with the user's name and data cached in shared CDN cache. Verdict?",
        optionsAr: [
          "تسريب خطر؛ ما يختلف بالمستخدم لا يدخل كاشًا مشتركًا أبدًا",
          "سرعة ذكية",
          "مقبول إن كان سريعًا",
          "يحسّن SEO",
        ],
        optionsEn: [
          "Dangerous leakage; what varies by user never enters shared cache",
          "Clever speed",
          "Acceptable if fast",
          "Improves SEO",
        ],
        answer: 0,
        explanationAr:
          "كاش مشترك يخدم نسخة واحدة للجميع؛ الخاص يبقى خاصًا أو لا يخزّن.",
        explanationEn:
          "Shared cache serves one copy to all; private stays private or unstored.",
      },
    ],
  },
];
