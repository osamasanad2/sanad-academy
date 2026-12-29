import type { CourseLesson } from "@/data/course-types";

export const systemDesignUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "design-video-streaming-file-sharing",
    titleAr: "تصميم بث فيديو ومشاركة ملفات: رفع ومعالجة وتوصيل عالمي",
    titleEn:
      "Design video streaming and file sharing: upload, processing, global delivery",
    summaryAr:
      "فيديو يرفع مرة ويشاهد ملايين المرات: رفع مجزأ قابل للاستئناف، معالجة خلفية لجودات وصور مصغرة، تخزين كائنات، توصيل CDN بقطع صغيرة تتكيف مع السرعة، وعد مشاهدات لا يبطئ التشغيل.",
    summaryEn:
      "A video uploads once and is watched millions of times: resumable chunked upload, background processing into qualities and thumbnails, object storage, CDN delivery in small adaptive chunks, and view counting that never slows playback.",
    duration: "95 دقيقة",
    source:
      "https://github.com/donnemartin/system-design-primer#design-a-video-sharing-service",
    prerequisitesAr: [
      "الدرس السابق: تصميم متجر ودفع: سلة ومخزون ومال لا يحتمل الخطأ.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Design e-commerce and payments: cart, stock, and money that tolerates no error.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "رسم خط فيديو من رفع إلى مشاهدة",
      "رفع مجزأ مستأنف لملفات ضخمة",
      "معالجة متوازية لجودات وصور مصغرة",
      "بث بقطع متكيفة عبر CDN",
      "مشاركة ملفات بصلاحيات وروابط آمنة",
    ],
    objectivesEn: [
      "Draw the video pipeline from upload to viewing",
      "Resumable chunked upload for huge files",
      "Parallel processing into qualities and thumbnails",
      "Adaptive chunked streaming via CDN",
      "File sharing with permissions and safe links",
    ],
    explanationAr: [
      "خط الفيديو: رفع مجزأ لتخزين كائنات، حدث يطلق معالجة خلفية، عمال يحولون لجودات وصيغ وصور مصغرة وترجمة، بيانات وصفية في قاعدة، وتوصيل عبر CDN. الرفع كتابة نادرة ضخمة والمشاهدة قراءة هائلة، فالتصميم يميل بقوة لخدمة القراءة.",
      "المعالجة المتوازية تقسم الفيديو مقاطع زمنية يحولها عمال كثيرون معًا ثم تجمع، ففيديو ساعة يجهز بدقائق لا بساعة. أولوية ذكية: جودة منخفضة أولًا ليبدأ النشر سريعًا ثم جودات أعلى، وصورة مصغرة مبكرة لصفحة العرض.",
      "البث المتكيف بقطع (Chunks) ثوانٍ قليلة لكل جودة وملف قائمة يصفها؛ المشغل يختار قطعة بحسب سرعة الاتصال اللحظية فيرفع الجودة عند التحسن ويخفضها عند الضعف دون توقف. CDN يحفظ القطع المشهورة قرب المشاهدين فلا يعبر كل بث العالم من أصل واحد.",
      "مشاركة الملفات تضيف صلاحيات: مالك ومحرر ومشاهد، رابط مشاركة بقدرة محدودة وانتهاء، وسجل وصول. مزامنة ملفات بين أجهزة تقارن بصمات قطع (Hash) فترفع المتغير فقط لا الملف كله. وعد المشاهدات حدث طابور يجمع بالخلفية حتى لا يخنق التشغيل.",
    ],
    explanationEn: [
      "The video pipeline: chunked upload to object storage, an event triggering background processing, workers transcoding to qualities, formats, thumbnails, and captions, metadata in a database, CDN delivery. Upload is rare huge writing; viewing is enormous reading, so design leans strongly to serving reads.",
      "Parallel processing splits video into time segments many workers transcode together, then assembles, so an hour video is ready in minutes, not an hour. Smart priority: low quality first for fast publishing, then higher qualities, and an early thumbnail for the listing page.",
      "Adaptive streaming uses chunks of a few seconds per quality with a playlist file describing them; the player picks each chunk by momentary connection speed, raising quality on improvement and lowering on weakness without stopping. CDN caches famous chunks near viewers so not every stream crosses the world from one origin.",
      "File sharing adds permissions: owner, editor, viewer; a sharing link with limited capability and expiry; access log. Syncing files across devices compares chunk hashes, uploading only changed parts, not the whole file. View counting is a queue event aggregated in background so it never chokes playback.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قطع فيديو وجودات",
          en: "Start here: an easy example first—video chunks and qualities",
        },
        paragraphs: {
          ar: [
            "نحاكي مشغلًا يختار جودة القطعة التالية بحسب السرعة. غيّر السرعة وتوقع الجودة.",
          ],
          en: [
            "We simulate a player choosing the next chunk's quality by speed. Change speed and predict quality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def pick_quality(mbps):\n    if mbps >= 10:\n        return "1080p"\n    if mbps >= 3:\n        return "480p"\n    return "144p"\nfor speed in [20, 5, 1]:\n    print(speed, "->", pick_quality(speed))',
          explanation: {
            ar: "(1) دالة اختيار جودة بحسب سرعة بالميغابت. (2-3) سرعة عالية تعني جودة عالية. (4-5) متوسطة تعني متوسطة. (6) وإلا أدنى جودة حتى لا يتوقف التشغيل. (7-8) ثلاث سرعات وثلاث جودات. المشغل الحقيقي يفعل هذا كل قطعة ثوانٍ قليلة.",
            en: "(1) Quality-picking function by megabits speed. (2–3) High speed means high quality. (4–5) Medium means medium. (6) Otherwise lowest quality so playback never stops. (7–8) Three speeds, three qualities. A real player does this every few-second chunk.",
          },
          expectedOutput: "20 -> 1080p\n5 -> 480p\n1 -> 144p",
        },
      },
      {
        title: {
          ar: "حقوق وحذف وتكلفة توصيل",
          en: "Rights, deletion, and delivery cost",
        },
        paragraphs: {
          ar: [
            "محتوى محمي بحقوق يحتاج بصمة مطابقة عند الرفع وحظر أو تقييد بحسب سياسة، وبلاغات حذف سريعة موثقة. وفيديو خاص أو غير مدرج روابطه غير قابلة للتخمين وصلاحياته مفحوصة عند كل تشغيل لا عند الرابط فقط.",
            "تكلفة التوصيل تهيمن على فاتورة الفيديو: CDN يقلل عبور الأصل، وصيغ ضغط حديثة تصغر الحجم بجودة نفسها، وجودة افتراضية معقولة لشاشات الهاتف. كل ميغابايت توفرها تضرب في ملايين المشاهدات.",
          ],
          en: [
            "Rights-protected content needs fingerprint matching on upload and blocking or restriction by policy, with fast documented takedown reports. Private or unlisted video links are unguessable and permissions checked at every playback, not only at the link.",
            "Delivery cost dominates the video bill: CDN reduces origin traffic, modern compression formats shrink size at same quality, and a sensible default quality for phone screens. Every megabyte saved multiplies by millions of views.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: خيارات فيديو وملفات",
            en: "Decision: video and file choices",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "رفع فيديو ضخم من هاتف",
                "مجزأ قابل للاستئناف",
                "شبكة متقطعة لا تبدأ من صفر",
              ],
              cellsEn: [
                "Huge phone video upload",
                "Resumable chunked",
                "Flaky network never restarts from zero",
              ],
            },
            {
              cellsAr: [
                "نشر سريع بعد رفع",
                "جودة منخفضة أولًا ثم أعلى",
                "يبدأ العرض وتتحسن الجودة",
              ],
              cellsEn: [
                "Fast publishing after upload",
                "Low quality first, then higher",
                "Playback starts, quality improves",
              ],
            },
            {
              cellsAr: [
                "مشاهدة عالمية كثيفة",
                "CDN بقطع متكيفة",
                "قرب وسرعة وتكلفة أقل",
              ],
              cellsEn: [
                "Dense global viewing",
                "CDN with adaptive chunks",
                "Proximity, speed, lower cost",
              ],
            },
            {
              cellsAr: [
                "ملف خاص مشترك",
                "صلاحيات ورابط منتهٍ وسجل وصول",
                "مشاركة مضبوطة قابلة للإلغاء",
              ],
              cellsEn: [
                "Shared private file",
                "Permissions, expiring link, access log",
                "Controlled revocable sharing",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عد المشاهدات لا يخنق التشغيل",
            en: "Warning: view counting must not choke playback",
          },
          body: {
            ar: "كتابة قاعدة مع كل مشاهدة وكل قطعة انهيار مضمون عند نجاح فيديو. أحداث طابور وتجميع خلفي وتقريب مقبول.",
            en: "A database write per view and per chunk guarantees collapse when a video succeeds. Queue events, background aggregation, acceptable approximation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "معالجة فيديو في طلب الرفع",
          en: "Processing video inside the upload request",
        },
        body: {
          ar: "انتظار ساعة ومهلات منقطعة.",
          en: "Hour-long waits and timed-out requests.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جودة واحدة ضخمة للجميع",
          en: "One huge quality for everyone",
        },
        body: {
          ar: "هواتف ضعيفة الاتصال لا تشاهد وتكلفة هائلة.",
          en: "Weak-connection phones cannot watch; huge cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "روابط خاصة قابلة للتخمين",
          en: "Guessable private links",
        },
        body: {
          ar: "خصوصية وهمية تنكشف بتخمين.",
          en: "Fake privacy exposed by guessing.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "خط معالجة فيديو", en: "Video processing pipeline" },
        prompt: {
          ar: "رتب خطوات من رفع إلى مشاهدة مع أولوية نشر سريع.",
          en: "Order steps from upload to viewing with fast-publish priority.",
        },
        requirements: {
          ar: ["رفع مجزأ", "معالجة متوازية", "CDN"],
          en: ["Chunked upload", "Parallel processing", "CDN"],
        },
        hint: { ar: "منخفضة أولًا للنشر.", en: "Low quality first to publish." },
        solution: {
          language: "text",
          code: "رفع مجزأ، حدث معالجة، صورة مصغرة وجودة منخفضة أولًا، جودات أعلى متوازية، قائمة قطع وCDN.",
          explanation: {
            ar: "نشر سريع ثم تحسين.",
            en: "Publish fast, then improve.",
          },
        },
      },
      {
        title: {
          ar: "مزامنة ملف متغير جزئيًا",
          en: "Sync a partially changed file",
        },
        prompt: {
          ar: "ملف 100 قطعة تغيرت قطعتان. كيف تزامن بأقل رفع؟",
          en: "A 100-chunk file, two chunks changed. Sync with least upload?",
        },
        requirements: {
          ar: ["بصمات قطع", "رفع متغير فقط"],
          en: ["Chunk hashes", "Upload changed only"],
        },
        hint: { ar: "قارن البصمات.", en: "Compare hashes." },
        solution: {
          language: "text",
          code: "مقارنة بصمة كل قطعة ورفع القطعتين المتغيرتين فقط ثم تحديث قائمة القطع.",
          explanation: { ar: "توفير شبكة ووقت.", en: "Save network and time." },
        },
      },
    ],
    takeawaysAr: [
      "رفع مجزأ ومعالجة خلفية متوازية",
      "بث متكيف بقطع عبر CDN",
      "جودة منخفضة أولًا لنشر سريع",
      "صلاحيات وروابط منتهية للخاص",
    ],
    takeawaysEn: [
      "Chunked upload and parallel background processing",
      "Adaptive chunked streaming via CDN",
      "Low quality first for fast publishing",
      "Permissions and expiring links for private files",
    ],
    glossary: [
      {
        term: "Transcoding",
        termAr: "التحويل",
        definition: {
          ar: "تحويل فيديو لجودات وصيغ مختلفة.",
          en: "Converting video to different qualities and formats.",
        },
      },
      {
        term: "Chunk",
        termAr: "القطعة",
        definition: {
          ar: "جزء صغير من ملف أو بث يعالج مستقلًا.",
          en: "Small part of a file or stream processed independently.",
        },
      },
      {
        term: "Thumbnail",
        termAr: "الصورة المصغرة",
        definition: {
          ar: "صورة معاينة صغيرة للفيديو.",
          en: "Small preview image for a video.",
        },
      },
      {
        term: "Hash",
        termAr: "البصمة",
        definition: {
          ar: "قيمة قصيرة تمثل محتوى قطعة لكشف تغيرها.",
          en: "Short value representing chunk content to detect change.",
        },
      },
      {
        term: "Origin",
        termAr: "الأصل",
        definition: {
          ar: "مصدر المحتوى الأول الذي تنسخ منه CDN.",
          en: "First content source CDN copies from.",
        },
      },
    ],
    code: 'def pick_quality(mbps):\n    if mbps >= 10:\n        return "1080p"\n    if mbps >= 3:\n        return "480p"\n    return "144p"\nfor speed in [20, 5, 1]:\n    print(speed, "->", pick_quality(speed))',
    quiz: [
      {
        questionAr: "رفع فيديو ضخم انقطع عند 90%. التصميم الجيد؟",
        questionEn: "Huge video upload cut at 90%. Good design?",
        optionsAr: [
          "استئناف من حيث توقف بقطع",
          "بدء من صفر دائمًا",
          "حذف الفيديو",
          "رفع ببريد",
        ],
        optionsEn: [
          "Resume where it stopped, in chunks",
          "Always restart from zero",
          "Delete video",
          "Upload by email",
        ],
        answer: 0,
        explanationAr: "مجزأ قابل للاستئناف.",
        explanationEn: "Resumable chunked.",
      },
      {
        questionAr: "مشاهد اتصاله يضعف أثناء التشغيل. المشغل؟",
        questionEn: "Viewer's connection weakens during playback. Player?",
        optionsAr: [
          "يوقف نهائيًا",
          "يخفض جودة القطع التالية دون توقف",
          "يرفع الجودة",
          "يحذف الفيديو",
        ],
        optionsEn: [
          "Stops permanently",
          "Lowers next chunks' quality without stopping",
          "Raises quality",
          "Deletes video",
        ],
        answer: 1,
        explanationAr: "بث متكيف.",
        explanationEn: "Adaptive streaming.",
      },
      {
        questionAr: "فيديو ساعة يجهز بدقائق كيف؟",
        questionEn: "Hour video ready in minutes how?",
        optionsAr: [
          "عامل واحد أسرع دائمًا",
          "جودة صفر",
          "تقسيم مقاطع ومعالجة عمال متوازية",
          "حذف نصف الفيديو",
        ],
        optionsEn: [
          "One worker always faster",
          "Zero quality",
          "Split segments, parallel workers",
          "Delete half the video",
        ],
        answer: 2,
        explanationAr: "توازي المعالجة.",
        explanationEn: "Processing parallelism.",
      },
      {
        questionAr: "عد مشاهدات فيديو مشهور بأمان؟",
        questionEn: "Count famous video views safely?",
        optionsAr: [
          "كتابة قاعدة كل قطعة",
          "لا عد أبدًا",
          "عد يدوي",
          "أحداث طابور وتجميع خلفي",
        ],
        optionsEn: [
          "Database write per chunk",
          "Never count",
          "Manual counting",
          "Queue events, background aggregation",
        ],
        answer: 3,
        explanationAr: "لا تخنق التشغيل.",
        explanationEn: "Do not choke playback.",
      },
    ],
  },
  {
    slug: "security-cost-tradeoffs-interview-method",
    titleAr: "الأمن والتكلفة والمقايضات ومنهجية المقابلة: تصميم ناضج",
    titleEn: "Security, cost, trade-offs, and interview method: mature design",
    summaryAr:
      "تصميم يعمل ليس كافيًا: آمن من هجمات شائعة، بتكلفة محسوبة، ومقايضات مبررة بصوت عالٍ. ومنهجية مقابلة تصميم أنظمة خطوة خطوة تصلح أيضًا لاجتماعات عمل حقيقية.",
    summaryEn:
      "A working design is not enough: secure against common attacks, cost-calculated, trade-offs justified aloud. And a step-by-step system-design interview method that also serves real work meetings.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "الدرس السابق: تصميم بث فيديو ومشاركة ملفات: رفع ومعالجة وتوصيل عالمي.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Design video streaming and file sharing: upload, processing, global delivery.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "دمج أمن أساسي في كل طبقة تصميم",
      "تقدير تكلفة تشغيل ومقارنتها ببدائل",
      "تبرير مقايضة بسياق منتج لا بذوق",
      "اتباع منهجية مقابلة من ست خطوات",
      "إدارة وقت المقابلة وأسئلة المتابعة",
    ],
    objectivesEn: [
      "Embed basic security in every design layer",
      "Estimate running cost and compare alternatives",
      "Justify trade-offs by product context, not taste",
      "Follow a six-step interview method",
      "Manage interview time and follow-up questions",
    ],
    explanationAr: [
      "أمن التصميم طبقات: هوية وصلاحيات بأقل امتياز، تشفير نقل وتخزين، تحقق مدخلات ومعاملات مربوطة ضد حقن، حدود معدل ضد إغراق وتخمين، أسرار خارج الكود، وسجلات تدقيق لا تحوي أسرارًا. قائمة OWASP لأخطر ثغرات الويب مرجع فحص سريع لكل تصميم.",
      "التكلفة جزء من المعمارية: خوادم وتخزين وشبكة وخدمات مدارة وفريق تشغيل. خدمة مدارة أغلى لكل وحدة لكنها توفر أسابيع تشغيل؛ بناء ذاتي أرخص عند حجم ضخم وخبرة ناضجة. احسب تكلفة لكل ألف مستخدم وقارن بديلين بأرقام لا بانطباعات.",
      "المقايضة الناضجة تذكر سياقًا: اخترنا اتساقًا نهائيًا للإعجاب لأن قدم ثوانٍ بلا ثمن وتوافرًا أعلى، واتساقًا قويًا للمال لأن خطأه كارثة. جملة بهذا الشكل في مقابلة أو اجتماع تساوي عشر مصطلحات بلا تبرير.",
      "منهجية المقابلة: وضح متطلبات واسأل عن حجم، قدّر أرقامًا، عرّف واجهة وبيانات، ارسم عالي المستوى، تعمق في اختناق يختاره المحاور، ثم لخص مقايضات وتوسعًا مستقبليًا. إدارة الوقت: لا تغرق في تفصيل قبل إكمال الصورة الكاملة.",
    ],
    explanationEn: [
      "Design security is layered: identity and least-privilege permissions, encryption in transit and at rest, input validation and bound parameters against injection, rate limits against flooding and guessing, secrets outside code, audit logs containing no secrets. The OWASP top web risks list is a quick checklist for every design.",
      "Cost is part of architecture: servers, storage, network, managed services, operations team. A managed service costs more per unit but saves weeks of operations; self-building is cheaper at huge scale with mature expertise. Compute cost per thousand users and compare two alternatives with numbers, not impressions.",
      "A mature trade-off states context: we chose eventual consistency for likes because seconds of staleness cost nothing and availability is higher, and strong consistency for money because its error is disaster. One such sentence in an interview or meeting outweighs ten unjustified terms.",
      "Interview method: clarify requirements and ask scale, estimate numbers, define API and data, draw high-level, dive into a bottleneck the interviewer picks, then summarize trade-offs and future scaling. Time management: never drown in a detail before completing the whole picture.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تكلفة لكل ألف مستخدم",
          en: "Start here: an easy example first—cost per thousand users",
        },
        paragraphs: {
          ar: [
            "فاتورة شهرية وعدد مستخدمين نحسب منهما تكلفة الألف. غيّر المستخدمين ولاحظ اقتصاد الحجم.",
          ],
          en: [
            "A monthly bill and user count; compute cost per thousand. Change users and notice economies of scale.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'monthly_cost = 300\nusers = 50_000\nper_thousand = monthly_cost / (users / 1000)\nprint("تكلفة كل ألف مستخدم:", per_thousand, "دولار")',
          explanation: {
            ar: "(1) فاتورة شهرية افتراضية. (2) عدد مستخدمين نشطين. (3) نقسم الفاتورة على عدد الآلاف فيخرج نصيب الألف. (4) نطبع النتيجة. رقم كهذا يقارن تصميمين ويكشف إن كان النمو يربح أم يخسر مع كل مستخدم جديد.",
            en: "(1) A hypothetical monthly bill. (2) Active user count. (3) Divide bill by number of thousands for per-thousand share. (4) Print result. Such a number compares two designs and reveals whether growth profits or loses with each new user.",
          },
          expectedOutput: "تكلفة كل ألف مستخدم: 6.0 دولار",
        },
      },
      {
        title: {
          ar: "أسئلة متابعة المحاور وكيف تجيب",
          en: "Interviewer follow-ups and how to answer",
        },
        paragraphs: {
          ar: [
            "أسئلة المتابعة تستكشف عمقك: ماذا لو تضاعف الحمل عشر مرات؟ أين نقطة الفشل الوحيدة؟ كيف ترحل بيانات دون توقف؟ أجب بتحديد أضيق حلقة أولًا وعلاجها ثم أثر العلاج على بقية السلسلة، واعترف بحدود معرفتك مع خطة تحقق.",
            "ترحيل بلا توقف نمط متكرر: كتابة مزدوجة للقديم والجديد، نسخ تاريخي بالخلفية، مقارنة وتحقق، ثم تحويل قراءة تدريجيًا مع رجوع سريع عند مشكلة. ذكر خطة رجوع في أي تغيير كبير علامة نضج.",
          ],
          en: [
            "Follow-ups probe depth: what if load grows tenfold? Where is the single point of failure? How do you migrate data without downtime? Answer by naming the narrowest link first, its cure, then the cure's effect on the rest of the chain, and admit knowledge limits with a verification plan.",
            "Zero-downtime migration is a recurring pattern: dual-write old and new, background historical copy, compare and verify, then gradual read switch with fast rollback on trouble. Mentioning a rollback plan for any big change is a maturity sign.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أمن وتكلفة ومقايضة",
            en: "Decision: security, cost, trade-off",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات حساسة وامتثال",
                "تشفير وصلاحيات صارمة وتدقيق",
                "ثقة وقانون قبل سرعة إطلاق",
              ],
              cellsEn: [
                "Sensitive data and compliance",
                "Encryption, strict permissions, audit",
                "Trust and law before launch speed",
              ],
            },
            {
              cellsAr: [
                "فريق صغير بلا تشغيل",
                "خدمات مدارة أغلى وحدة",
                "وقت الفريق أغلى من الفاتورة",
              ],
              cellsEn: [
                "Small team, no operations",
                "Managed services, pricier per unit",
                "Team time costs more than the bill",
              ],
            },
            {
              cellsAr: [
                "حجم ضخم وخبرة ناضجة",
                "بناء ذاتي انتقائي",
                "اقتصاد حجم يبرر التشغيل",
              ],
              cellsEn: [
                "Huge scale, mature expertise",
                "Selective self-building",
                "Scale economy justifies operations",
              ],
            },
            {
              cellsAr: [
                "قدم ثوانٍ بلا ثمن",
                "اتساق نهائي وتوافر أعلى",
                "مقايضة بسياق واضح",
              ],
              cellsEn: [
                "Seconds of staleness costless",
                "Eventual consistency, higher availability",
                "Trade-off with clear context",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: أسرار خارج الكود والسجلات دائمًا",
            en: "Security: secrets outside code and logs, always",
          },
          body: {
            ar: "مفاتيح وكلمات مرور في مستودع أو سجل تسريب ينتظر الحدوث. متغيرات بيئة أو خزنة أسرار، وتدوير فوري عند شك.",
            en: "Keys and passwords in a repository or log are a leak waiting to happen. Environment variables or a secrets vault, and immediate rotation on suspicion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أمن يضاف بعد الإطلاق",
          en: "Security added after launch",
        },
        body: {
          ar: "ثغرات بنيوية إصلاحها إعادة بناء.",
          en: "Structural holes whose fix is rebuilding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تكلفة بلا حساب لكل مستخدم",
          en: "Cost without per-user math",
        },
        body: {
          ar: "نمو يخسر أكثر كلما نجح.",
          en: "Growth losing more the more it succeeds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مصطلحات بلا تبرير سياق",
          en: "Terms without context justification",
        },
        body: {
          ar: "انطباع حفظ لا هندسة.",
          en: "Impression of memorization, not engineering.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "برر مقايضتين", en: "Justify two trade-offs" },
        prompt: {
          ar: "جملتان بسياق: اتساق إعجاب واتساق مال في منتج واحد.",
          en: "Two contextual sentences: likes consistency and money consistency in one product.",
        },
        requirements: {
          ar: ["سياق لكل", "ثمن وفائدة"],
          en: ["Context each", "Cost and benefit"],
        },
        hint: { ar: "لأن... مقابل...", en: "Because... in exchange for..." },
        solution: {
          language: "text",
          code: "إعجاب نهائي لأن قدم ثوانٍ بلا ثمن مقابل توافر أعلى. مال قوي لأن خطأه كارثة مقابل بطء مقبول.",
          explanation: { ar: "تبرير ناضج.", en: "Mature justification." },
        },
      },
      {
        title: { ar: "محاكاة مقابلة قصيرة", en: "Short interview simulation" },
        prompt: {
          ar: "صمم مختصر روابط في ست خطوات مكتوبة بعناوين فقط مع سؤال متابعة وجوابه.",
          en: "Design a URL shortener in six titled steps with one follow-up question and answer.",
        },
        requirements: {
          ar: ["ست خطوات", "متابعة وجواب"],
          en: ["Six steps", "Follow-up and answer"],
        },
        hint: {
          ar: "صورة كاملة قبل تفصيل.",
          en: "Whole picture before detail.",
        },
        solution: {
          language: "text",
          code: "متطلبات، تقدير، واجهة وبيانات، رسم، اختناق قراءة بذاكرة، مقايضات. متابعة: تضاعف عشرًا؟ ذاكرة ونسخ ثم تجزئة.",
          explanation: { ar: "منهجية كاملة.", en: "Complete method." },
        },
      },
    ],
    takeawaysAr: [
      "أمن طبقات منذ الرسم الأول",
      "تكلفة لكل ألف مستخدم تقارن بدائل",
      "مقايضة بسياق تساوي مصطلحات كثيرة",
      "منهجية مقابلة: وضح قدّر ارسم تعمق لخص",
    ],
    takeawaysEn: [
      "Layered security from the first sketch",
      "Cost per thousand users compares alternatives",
      "Contextual trade-off outweighs many terms",
      "Interview method: clarify, estimate, draw, dive, summarize",
    ],
    glossary: [
      {
        term: "Least Privilege",
        termAr: "أقل امتياز",
        definition: {
          ar: "صلاحيات بقدر الحاجة فقط لا أكثر.",
          en: "Permissions only as needed, no more.",
        },
      },
      {
        term: "OWASP",
        termAr: "مشروع أمن تطبيقات الويب",
        definition: {
          ar: "مرجع أخطر ثغرات الويب وفحصها.",
          en: "Reference for top web risks and checking them.",
        },
      },
      {
        term: "Managed Service",
        termAr: "الخدمة المدارة",
        definition: {
          ar: "خدمة يشغلها مزود مقابل رسوم.",
          en: "Service operated by a provider for fees.",
        },
      },
      {
        term: "Rollback",
        termAr: "الرجوع",
        definition: {
          ar: "عودة سريعة لنسخة سابقة عند مشكلة تغيير.",
          en: "Fast return to previous version on change trouble.",
        },
      },
      {
        term: "Dual Write",
        termAr: "الكتابة المزدوجة",
        definition: {
          ar: "كتابة للقديم والجديد أثناء ترحيل.",
          en: "Writing to old and new during migration.",
        },
      },
    ],
    code: 'monthly_cost = 300\nusers = 50_000\nper_thousand = monthly_cost / (users / 1000)\nprint("تكلفة كل ألف مستخدم:", per_thousand, "دولار")',
    quiz: [
      {
        questionAr: "أفضل تبرير مقايضة في مقابلة؟",
        questionEn: "Best trade-off justification in an interview?",
        optionsAr: [
          "سياق منتج وثمن وفائدة صريحان",
          "مصطلحات كثيرة سريعة",
          "لأن شركة كبرى تفعل",
          "ذوق شخصي",
        ],
        optionsEn: [
          "Product context with explicit cost and benefit",
          "Many fast terms",
          "Because a big company does",
          "Personal taste",
        ],
        answer: 0,
        explanationAr: "هندسة لا حفظ.",
        explanationEn: "Engineering, not memorization.",
      },
      {
        questionAr: "أسرار ومفاتيح API مكانها؟",
        questionEn: "Where do secrets and API keys belong?",
        optionsAr: [
          "داخل الكود",
          "خزنة أسرار أو متغيرات بيئة",
          "سجلات التطبيق",
          "صفحة عامة",
        ],
        optionsEn: [
          "Inside code",
          "Secrets vault or environment variables",
          "Application logs",
          "Public page",
        ],
        answer: 1,
        explanationAr: "تسريب ينتظر الحدوث غير ذلك.",
        explanationEn: "Otherwise a leak waiting to happen.",
      },
      {
        questionAr: "فريق صغير بلا خبرة تشغيل وحمل متوسط. غالبًا؟",
        questionEn:
          "Small team, no operations expertise, medium load. Usually?",
        optionsAr: [
          "بناء كل شيء ذاتيًا",
          "لا خوادم",
          "خدمات مدارة توفر وقت الفريق",
          "تأجيل الإطلاق سنة",
        ],
        optionsEn: [
          "Build everything yourself",
          "No servers",
          "Managed services saving team time",
          "Delay launch a year",
        ],
        answer: 2,
        explanationAr: "وقت الفريق أغلى.",
        explanationEn: "Team time is pricier.",
      },
      {
        questionAr: "أول دقائق مقابلة تصميم؟",
        questionEn: "First minutes of a design interview?",
        optionsAr: [
          "رسم خوادم كثيرة فورًا",
          "اختيار قاعدة فورًا",
          "كتابة كود",
          "توضيح متطلبات وحجم قبل الرسم",
        ],
        optionsEn: [
          "Draw many servers immediately",
          "Choose database immediately",
          "Write code",
          "Clarify requirements and scale before drawing",
        ],
        answer: 3,
        explanationAr: "ماذا ولأي حجم أولًا.",
        explanationEn: "What and how big first.",
      },
    ],
  },
  {
    slug: "capstone-design-complete-system",
    titleAr: "المشروع الختامي: صمم نظامًا كاملًا من الصفر إلى الإنتاج",
    titleEn: "Capstone: design a complete system from zero to production",
    summaryAr:
      "تتويج الكورس: تصميم منصة تعليم عربية كاملة تخدم مئة ألف متعلم، أو نظام تختاره بموافقة مرشدك، بملف تصميم كامل: متطلبات وتقدير ومعمارية وبيانات وأمن وموثوقية وتكلفة، وسلّم تقييم 100 نقطة وشهادة.",
    summaryEn:
      "Course culmination: design a complete Arabic learning platform serving a hundred thousand learners, or a system you choose with mentor approval, in a full design document: requirements, estimation, architecture, data, security, reliability, and cost, with a 100-point rubric and certificate.",
    duration: "180 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer",
    prerequisitesAr: [
      "الدرس السابق: الأمن والتكلفة والمقايضات ومنهجية المقابلة: تصميم ناضج.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Security, cost, trade-offs, and interview method: mature design.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "إنتاج ملف تصميم نظام كامل قابل للمراجعة",
      "تطبيق منهجية الكورس على منتج واقعي",
      "تبرير كل قرار رئيس بمقايضة وسياق",
      "خطة توسع وموثوقية وأمن وتكلفة",
      "عرض التصميم والدفاع عنه بأسئلة متابعة",
    ],
    objectivesEn: [
      "Produce a complete reviewable system design document",
      "Apply the course method to a realistic product",
      "Justify every major decision with trade-off and context",
      "Plan scaling, reliability, security, and cost",
      "Present the design and defend it under follow-ups",
    ],
    explanationAr: [
      "المهمة: منصة تعليم عربية بمئة ألف متعلم نشط شهريًا، دروس نصية وفيديو، اختبارات وبوابات وشهادات، بحث عربي، وإشعارات. أو نظام بديل بنفس العمق بموافقة مرشد. المخرج ملف تصميم مكتوب ورسم معمارية وعرض دفاع، لا كود كامل؛ أنت الآن مهندس تصميم يقود قرارًا.",
      "ملفك يتبع منهجية الكورس: متطلبات وظيفية وغير وظيفية بأرقام، تقدير حمل وتخزين وذروة، واجهات وبيانات أساسية، رسم مكونات وتدفق طلب رئيس، تعمق في اختناقين، أمن وموثوقية ومراقبة، تكلفة لكل ألف مستخدم، وخطة نمو عشر أضعاف.",
      "قرارات متوقعة تبريرها: كتالوج ودروس قراءة ثقيلة بذاكرة وCDN، فيديو بث متكيف، تقدم واختبارات اتساق قوي عند بوابات وشهادات، بحث فهرس معكوس عربي، إشعارات طابور، دفع بوابة خارجية بمفتاح ثبات إن وجد اشتراك. كل قرار بجملة سياق وثمن وفائدة.",
      "سلّم التقييم 100 نقطة: متطلبات وتقدير 15، معمارية وتدفق 25، بيانات واتساق 20، توسع وموثوقية 15، أمن 10، تكلفة ومقايضات 10، عرض ودفاع 5. شرط إنتاج: لا صفر في أمن أو موثوقية، وملف يفهمه مهندس جديد دون شرحك الشفهي.",
    ],
    explanationEn: [
      "The task: an Arabic learning platform with a hundred thousand monthly active learners, text and video lessons, quizzes, gates, and certificates, Arabic search, and notifications—or an equally deep alternative with mentor approval. Output is a written design document, architecture diagram, and defense presentation, not full code; you are now a design engineer leading a decision.",
      "Your document follows the course method: functional and non-functional requirements with numbers, load/storage/peak estimation, core APIs and data, component diagram and main request flow, deep dive into two bottlenecks, security, reliability, observability, cost per thousand users, and a tenfold growth plan.",
      "Expected decisions to justify: catalog and lessons read-heavy with cache and CDN, adaptive video streaming, progress and quizzes strongly consistent at gates and certificates, Arabic inverted-index search, queue notifications, external payment gateway with idempotency if subscriptions exist. Every decision in one context-cost-benefit sentence.",
      "Rubric of 100 points: requirements and estimation 15, architecture and flow 25, data and consistency 20, scaling and reliability 15, security 10, cost and trade-offs 10, presentation and defense 5. Production condition: no zero in security or reliability, and a document a new engineer understands without your oral explanation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تقدير منصة التعليم",
          en: "Start here: an easy example first—estimating the learning platform",
        },
        paragraphs: {
          ar: [
            "مئة ألف متعلم، كل منهم 50 طلبًا يوميًا، ذروة 8 أضعاف المتوسط. نحسب ونقرر حجم البداية.",
          ],
          en: [
            "A hundred thousand learners, 50 requests each daily, peak 8× average. Compute and decide starting size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'users = 100_000\nrps = users * 50 / 100_000\nprint("متوسط طلب/ثانية:", rps)\nprint("ذروة تقريبية:", rps * 8)',
          explanation: {
            ar: "(1) متعلمون نشطون يوميًا افتراضًا مبسطًا. (2) ضرب طلبات كل متعلم وقسمة على ثواني اليوم التقريبية. (3) متوسط 50 طلبًا في الثانية. (4) ذروة 400 بضرب 8. أرقام تقول: خوادم قليلة خلف موازن وقاعدة قوية وذاكرة وCDN بداية كافية، وفيديو عبر CDN لا عبر خوادمك.",
            en: "(1) Daily active learners, a simplifying assumption. (2) Multiply requests per learner, divide by rounded seconds per day. (3) Average 50 requests per second. (4) Peak 400 by multiplying 8. Numbers say: few servers behind a balancer, a strong database, cache, and CDN are a sufficient start; video via CDN, not your servers.",
          },
          expectedOutput: "متوسط طلب/ثانية: 50.0\nذروة تقريبية: 400.0",
        },
      },
      {
        title: {
          ar: "خطة نمو ودفاع عن التصميم",
          en: "Growth plan and defending the design",
        },
        paragraphs: {
          ar: [
            "نمو عشر أضعاف: أول اختناق غالبًا قاعدة البيانات أو تكلفة فيديو. خطة مرتبة: ذاكرة أعمق ونسخ قراءة، فصل بحث وفيديو لخدمات متخصصة، تجزئة تقدم متعلمين برقم المستخدم عند الحاجة، ومناطق أقرب للمتعلمين. كل خطوة بمؤشر قياس يطلقها لا بتاريخ اعتباطي.",
            "الدفاع: توقع أسئلة ماذا لو سقط مكوّن، تضاعف الحمل، تسربت بيانات، أو تجاوزت التكلفة. أجب من ملفك: نقطة فشل وعلاجها، أضيق حلقة وخطوتها، طبقات أمن، وتكلفة لكل ألف. تصميم يصمد للأسئلة تصميم ناضج.",
          ],
          en: [
            "Tenfold growth: first bottleneck is usually the database or video cost. Ordered plan: deeper cache and read replicas, extract search and video to specialized services, shard learner progress by user id when needed, regions closer to learners. Each step triggered by a measured indicator, not an arbitrary date.",
            "Defense: expect what if a component falls, load multiplies, data leaks, or cost overruns. Answer from your document: failure point and cure, narrowest link and its step, security layers, cost per thousand. A design surviving questions is a mature design.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سلّم تقييم المشروع الختامي",
            en: "Decision: capstone rubric",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "متطلبات وتقدير بأرقام",
                "15 نقطة",
                "ماذا ولأي حجم وذروة",
              ],
              cellsEn: [
                "Requirements and estimation with numbers",
                "15 points",
                "What, how big, peak",
              ],
            },
            {
              cellsAr: [
                "معمارية وتدفق طلب رئيس",
                "25 نقطة",
                "رسم واضح ومكونات مبررة",
              ],
              cellsEn: [
                "Architecture and main request flow",
                "25 points",
                "Clear diagram, justified components",
              ],
            },
            {
              cellsAr: [
                "بيانات واتساق وتوسع وموثوقية",
                "35 نقطة",
                "قرارات بسياق وخطة نمو",
              ],
              cellsEn: [
                "Data, consistency, scaling, reliability",
                "35 points",
                "Contextual decisions, growth plan",
              ],
            },
            {
              cellsAr: [
                "أمن وتكلفة وعرض ودفاع",
                "25 نقطة",
                "لا صفر أمن أو موثوقية",
              ],
              cellsEn: [
                "Security, cost, presentation, defense",
                "25 points",
                "No zero in security or reliability",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ملف يفهمه مهندس جديد دونك",
            en: "Tip: a document a new engineer understands without you",
          },
          body: {
            ar: "اكتب قراراتك وأسبابها وبدائل رفضتها؛ ذاكرة الفريق لا تسكن رأس شخص واحد. هذا هو الفرق بين رسم جميل ووثيقة هندسية.",
            en: "Write decisions, reasons, and rejected alternatives; team memory must not live in one head. That is the difference between a pretty diagram and an engineering document.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رسم بلا أرقام متطلبات",
          en: "Diagram without requirement numbers",
        },
        body: {
          ar: "معمارية لا يعرف أحد إن كانت تكفي.",
          en: "Architecture nobody knows suffices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قرارات بلا مقايضات مبررة",
          en: "Decisions without justified trade-offs",
        },
        body: {
          ar: "انطباع تقليد لا هندسة.",
          en: "Impression of imitation, not engineering.",
        },
      },
      {
        kind: "warning",
        title: { ar: "لا خطة عطل أو تكلفة", en: "No failure or cost plan" },
        body: { ar: "تصميم يوم مشمس فقط.", en: "A sunny-day-only design." },
      },
    ],
    exercises: [
      {
        title: { ar: "ملف تصميم كامل", en: "Complete design document" },
        prompt: {
          ar: "أنتج ملف منصة التعليم أو بديل معتمد بكل أقسام السلّم ورسم معمارية وتدفق طلب رئيس.",
          en: "Produce the learning-platform document or approved alternative with all rubric sections, architecture diagram, and main request flow.",
        },
        requirements: {
          ar: [
            "متطلبات وتقدير",
            "رسم وتدفق",
            "أمن وموثوقية وتكلفة",
            "خطة نمو عشر أضعاف",
          ],
          en: [
            "Requirements and estimation",
            "Diagram and flow",
            "Security, reliability, cost",
            "Tenfold growth plan",
          ],
        },
        hint: {
          ar: "ابدأ بالأرقام لا بالمربعات.",
          en: "Start with numbers, not boxes.",
        },
        solution: {
          language: "text",
          code: "ملف بأقسام السلّم السبعة ورسم وتدفق، كل قرار رئيس بجملة سياق وثمن وفائدة.",
          explanation: {
            ar: "وثيقة هندسية قابلة للمراجعة.",
            en: "A reviewable engineering document.",
          },
        },
      },
      {
        title: { ar: "دفاع بأسئلة متابعة", en: "Defense under follow-ups" },
        prompt: {
          ar: "أجب كتابة: سقوط قاعدة، تضاعف حمل عشرًا، تسرب بيانات، تجاوز تكلفة، من ملفك.",
          en: "Answer in writing: database fall, tenfold load, data leak, cost overrun, from your document.",
        },
        requirements: {
          ar: ["أربعة أجوبة", "مرجع لقسم بالملف"],
          en: ["Four answers", "Reference to document section"],
        },
        hint: {
          ar: "نقطة فشل وأضيق حلقة وطبقات أمن وتكلفة ألف.",
          en: "Failure point, narrowest link, security layers, per-thousand cost.",
        },
        solution: {
          language: "text",
          code: "تجاوز لنسخة جاهزة، خطة نمو بمؤشرات، تدوير أسرار وإشعار، بدائل مدارة ومقارنة تكلفة.",
          explanation: {
            ar: "دفاع من وثيقة لا ارتجال.",
            en: "Defense from document, not improvisation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منهجية كاملة: متطلبات تقدير رسم تعمق مقايضات",
      "كل قرار بسياق وثمن وفائدة",
      "أمن وموثوقية وتكلفة جزء من التصميم",
      "ملف يفهمه مهندس جديد ويدافع عنه صاحبه",
    ],
    takeawaysEn: [
      "Complete method: requirements, estimation, diagram, deep dive, trade-offs",
      "Every decision with context, cost, benefit",
      "Security, reliability, cost are part of design",
      "A document a new engineer understands and its author defends",
    ],
    glossary: [
      {
        term: "Design Document",
        termAr: "ملف التصميم",
        definition: {
          ar: "وثيقة قرارات ومعمارية وأسباب قابلة للمراجعة.",
          en: "Reviewable document of decisions, architecture, reasons.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم التقييم",
        definition: {
          ar: "معايير نقاط موزعة لتقييم المشروع.",
          en: "Distributed point criteria for evaluating the project.",
        },
      },
      {
        term: "Architecture Diagram",
        termAr: "رسم المعمارية",
        definition: {
          ar: "مربعات مكونات وأسهم تدفق توضح النظام.",
          en: "Component boxes and flow arrows showing the system.",
        },
      },
      {
        term: "Bottleneck",
        termAr: "الاختناق",
        definition: {
          ar: "أضيق حلقة تحد أداء النظام كله.",
          en: "Narrowest link limiting whole system performance.",
        },
      },
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع تتويجي يجمع مهارات الكورس كلها.",
          en: "Culminating project gathering all course skills.",
        },
      },
    ],
    code: 'users = 100_000\nrps = users * 50 / 100_000\nprint("متوسط طلب/ثانية:", rps)\nprint("ذروة تقريبية:", rps * 8)',
    quiz: [
      {
        questionAr: "ملف تصميم بلا أرقام متطلبات. الحكم؟",
        questionEn: "Design document without requirement numbers. Verdict?",
        optionsAr: [
          "ناقص: لا يعرف أحد إن كان يكفي",
          "ممتاز دائمًا",
          "أسرع",
          "أجمل",
        ],
        optionsEn: [
          "Incomplete: nobody knows if it suffices",
          "Always excellent",
          "Faster",
          "Prettier",
        ],
        answer: 0,
        explanationAr: "الأرقام أساس الحكم.",
        explanationEn: "Numbers ground judgment.",
      },
      {
        questionAr: "سلّم 100 نقطة وصفر في الأمن. النتيجة؟",
        questionEn: "100-point rubric with zero in security. Result?",
        optionsAr: [
          "يجتاز بتفوق",
          "لا يجتاز شرط الإنتاج",
          "شهادة فورية",
          "لا يهم",
        ],
        optionsEn: [
          "Passes with excellence",
          "Fails the production condition",
          "Instant certificate",
          "Irrelevant",
        ],
        answer: 1,
        explanationAr: "لا صفر أمن أو موثوقية.",
        explanationEn: "No zero security or reliability.",
      },
      {
        questionAr: "تقدم متعلم وبوابة شهادة يحتاجان؟",
        questionEn: "Learner progress and certificate gate need?",
        optionsAr: [
          "قدمًا طويلًا",
          "حذفًا دوريًا",
          "اتساقًا قويًا عند الحسم",
          "تخمينًا",
        ],
        optionsEn: [
          "Long staleness",
          "Periodic deletion",
          "Strong consistency at decision points",
          "Guessing",
        ],
        answer: 2,
        explanationAr: "حسم لا يحتمل خطأ.",
        explanationEn: "Decisions tolerate no error.",
      },
      {
        questionAr: "خطة نمو ناضجة تُطلق خطواتها بـ؟",
        questionEn: "A mature growth plan triggers steps by?",
        optionsAr: [
          "مزاج الفريق",
          "كل أسبوع",
          "لا خطة",
          "مؤشرات قياس لا تواريخ اعتباطية",
        ],
        optionsEn: [
          "Team mood",
          "Every week",
          "No plan",
          "Measured indicators, not arbitrary dates",
        ],
        answer: 3,
        explanationAr: "قياس يقود قرارًا.",
        explanationEn: "Measurement drives decision.",
      },
    ],
  },
];
