import type { CourseLesson } from "@/data/course-types";

export const systemDesignUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "design-url-shortener",
    titleAr: "تصميم مختصر روابط: أول نظام كامل من المتطلبات إلى التوسع",
    titleEn:
      "Design a URL shortener: first complete system from requirements to scale",
    summaryAr:
      "تطبيق كل ما سبق على نظام صغير كامل: رابط طويل يصبح قصيرًا ويعيد التوجيه. متطلبات وتقدير وواجهة وتوليد مفاتيح فريدة وتخزين وذاكرة مؤقتة وتوسع، بمنهجية ستعيد استخدامها في كل تصميم.",
    summaryEn:
      "Apply everything to a small complete system: a long link becomes short and redirects. Requirements, estimation, API, unique key generation, storage, cache, and scale—with a method you will reuse in every design.",
    duration: "90 دقيقة",
    source:
      "https://github.com/donnemartin/system-design-primer#design-a-url-shortener",
    prerequisitesAr: [
      "الدرس السابق: الموثوقية والمراقبة وSLO: نظام يعمل ونعرف حاله.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Reliability, observability, and SLOs: a system that works and whose state we know.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "اتباع منهجية تصميم من خمس خطوات",
      "تقدير حمل مختصر روابط وتخزينه",
      "توليد مفاتيح قصيرة فريدة بلا تصادم",
      "اختيار تخزين وذاكرة لقراءة ثقيلة",
      "معالجة روابط منتهية وإساءة استخدام",
    ],
    objectivesEn: [
      "Follow a five-step design method",
      "Estimate a shortener's load and storage",
      "Generate unique short keys without collision",
      "Choose storage and cache for read-heavy load",
      "Handle expired links and abuse",
    ],
    explanationAr: [
      "المنهجية: متطلبات، تقدير، واجهة، تصميم عالي المستوى، ثم تعمق في الاختناقات. متطلباتنا: إنشاء رابط قصير من طويل، إعادة توجيه الزائر للأصل، انتهاء اختياري، وإحصاء نقرات بسيط. غير وظيفي: توجيه سريع جدًا وتوافر عالٍ لأن رابطًا ميتًا يكسر كل من شاركه.",
      "تقدير: 100 مليون رابط جديد شهريًا تعني نحو 40 إنشاء في الثانية، وقراءة أثقل مئة مرة: 4,000 توجيه في الثانية. كل سجل نحو 500 بايت فيعني 50 غيغابايت شهريًا. أرقام تقول: قاعدة واحدة قوية مع ذاكرة مؤقتة تكفي طويلًا، والتجزئة لاحقًا عند الحاجة.",
      "المفتاح القصير من حروف وأرقام: 7 خانات من 62 رمزًا تعطي أكثر من 3.5 تريليون احتمال. التوليد إما عداد عالمي يحوّل لأساس 62 فيضمن الفرادة لكنه قابل للتخمين، أو عشوائي مع فحص تصادم، أو خدمة مفاتيح تجهز دفعات مسبقًا. اختر بحسب حساسية التخمين.",
      "التوجيه قراءة ثقيلة مثالية للذاكرة المؤقتة وCDN: رابط مشهور يُجاب من الذاكرة دون قاعدة. رد 301 دائم يخزنه المتصفح بقوة لكنه يخفي إحصاء النقرات، و302 مؤقت يمر بخادمك كل مرة فيعد النقرات. مقايضة صغيرة تلخص روح الكورس.",
    ],
    explanationEn: [
      "The method: requirements, estimation, API, high-level design, then dive into bottlenecks. Our requirements: create a short link from a long one, redirect visitors to the original, optional expiry, simple click counts. Non-functional: very fast redirect and high availability, because a dead link breaks everyone who shared it.",
      "Estimation: 100 million new links monthly is about 40 creations per second; reads a hundred times heavier: 4,000 redirects per second. Each record about 500 bytes means 50 GB monthly. Numbers say: one strong database with cache suffices long; sharding later if needed.",
      "The short key uses letters and digits: 7 characters from 62 symbols give over 3.5 trillion possibilities. Generation is either a global counter converted to base 62—guaranteed unique but guessable—or random with collision check, or a key service preparing batches ahead. Choose by guessing sensitivity.",
      "Redirect is read-heavy, ideal for cache and CDN: a famous link answers from memory without the database. A permanent 301 is cached hard by browsers but hides click statistics; temporary 302 passes your server each time and counts clicks. A small trade-off summarizing the course's spirit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عداد يصنع مفتاحًا قصيرًا",
          en: "Start here: an easy example first—a counter making a short key",
        },
        paragraphs: {
          ar: [
            "نحوّل رقمًا متسلسلًا لحروف وأرقام بأساس 62 مبسط هنا بأساس صغير للتوضيح. جرّب أرقامًا أكبر.",
          ],
          en: [
            "We convert a sequential number to letters and digits—base 62, simplified here with a small base for clarity. Try bigger numbers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'chars = "abcXYZ09"\ndef encode(n):\n    key = ""\n    while n > 0:\n        key = chars[n % len(chars)] + key\n        n //= len(chars)\n    return key or "a"\nprint(encode(1), encode(100), encode(5000))',
          explanation: {
            ar: "(1) رموز المفتاح المسموحة. (2) دالة التحويل. (3) مفتاح فارغ نبدأ به. (4) نكرر ما دام الرقم أكبر من صفر. (5) باقي القسمة يختار رمزًا نضعه في المقدمة. (6) قسمة صحيحة تصغر الرقم. (7) نرجع المفتاح أو رمزًا واحدًا للصفر. (8) ثلاثة أرقام تصبح مفاتيح قصيرة فريدة لأن العداد لا يكرر.",
            en: "(1) Allowed key symbols. (2) The conversion function. (3) Start with an empty key. (4) Loop while the number exceeds zero. (5) Remainder picks a symbol placed at the front. (6) Integer division shrinks the number. (7) Return the key, or one symbol for zero. (8) Three numbers become unique short keys because the counter never repeats.",
          },
          expectedOutput: "b bYY bb0ba",
        },
      },
      {
        title: {
          ar: "إساءة وانتهاء وإحصاء",
          en: "Abuse, expiry, and statistics",
        },
        paragraphs: {
          ar: [
            "مختصر روابط أداة تصيد محببة: إخفاء وجهة خبيثة خلف رابط قصير. دفاعات: فحص وجهات ضد قوائم خبيثة، حد معدل إنشاء، وصفحة تحذير للروابط المشبوهة، وحذف سريع عند بلاغ. أمن المنتج جزء من تصميمه لا إضافة لاحقة.",
            "انتهاء الروابط: فحص عند القراءة أبسط من مسح دوري شامل، ومسح خلفي هادئ ينظف المنتهي. إحصاء النقرات لا يكتب في مسار التوجيه السريع؛ حدث لطابور يجمع بالخلفية حتى لا يبطئ العدُّ التوجيهَ.",
          ],
          en: [
            "Shorteners are a beloved phishing tool: hiding a malicious destination behind a short link. Defenses: check destinations against malicious lists, rate-limit creation, warning pages for suspicious links, fast deletion on report. Product security is part of design, not an afterthought.",
            "Link expiry: checking on read is simpler than periodic full scans; a quiet background sweep cleans expired ones. Click statistics never write in the fast redirect path; an event to a queue aggregates in background so counting never slows redirecting.",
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
            ar: "قرار: خيارات مختصر الروابط",
            en: "Decision: URL shortener choices",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مفاتيح لا يجوز تخمينها",
                "عشوائي طويل مع فحص تصادم",
                "العداد المتسلسل قابل للتخمين",
              ],
              cellsEn: [
                "Keys must not be guessable",
                "Long random with collision check",
                "Sequential counter is guessable",
              ],
            },
            {
              cellsAr: [
                "إحصاء نقرات دقيق",
                "توجيه 302 وحدث طابور",
                "كل نقرة تمر بالخادم",
              ],
              cellsEn: [
                "Precise click statistics",
                "302 redirect plus queue event",
                "Every click passes the server",
              ],
            },
            {
              cellsAr: [
                "أقصى سرعة توجيه",
                "301 وذاكرة وCDN",
                "المتصفح يخزن الوجهة",
              ],
              cellsEn: [
                "Maximum redirect speed",
                "301 with cache and CDN",
                "Browser caches destination",
              ],
            },
            {
              cellsAr: [
                "حمل قراءة ضخم",
                "ذاكرة مؤقتة ونسخ قراءة",
                "القراءة تتوزع بسهولة",
              ],
              cellsEn: [
                "Huge read load",
                "Cache and read replicas",
                "Reads distribute easily",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مختصرك قد يخفي تصيدًا",
            en: "Security: your shortener may hide phishing",
          },
          body: {
            ar: "افحص الوجهات وحدد معدل الإنشاء واحذف المبلغ عنه بسرعة؛ سمعة نطاقك تُحظر إن صار ملاذ روابط خبيثة.",
            en: "Check destinations, rate-limit creation, delete reported links fast; your domain's reputation gets blocked if it becomes a haven for malicious links.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مفاتيح متسلسلة لروابط حساسة",
          en: "Sequential keys for sensitive links",
        },
        body: {
          ar: "تخمين روابط غيرك بزيادة واحد.",
          en: "Guessing others' links by adding one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عد نقرات في مسار التوجيه",
          en: "Counting clicks in the redirect path",
        },
        body: {
          ar: "بطء التوجيه وهو وعدك الأساسي.",
          en: "Slowing redirect, your core promise.",
        },
      },
      {
        kind: "warning",
        title: { ar: "لا خطة إساءة استخدام", en: "No abuse plan" },
        body: {
          ar: "نطاقك يُحظر كملاذ تصيد.",
          en: "Your domain blocked as a phishing haven.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "قدّر نظامك", en: "Estimate your system" },
        prompt: {
          ar: "10 ملايين رابط شهريًا وقراءة 50 ضعف الإنشاء. احسب إنشاء وتوجيهًا في الثانية.",
          en: "10M links monthly, reads 50× creation. Compute creations and redirects per second.",
        },
        requirements: {
          ar: ["رقمان", "استنتاج تصميم"],
          en: ["Two numbers", "Design conclusion"],
        },
        hint: {
          ar: "شهر نحو 2.6 مليون ثانية.",
          en: "A month is about 2.6M seconds.",
        },
        solution: {
          language: "python",
          code: "create = 10_000_000 / 2_600_000\nprint(round(create, 1), round(create * 50))  # 3.8 و192",
          explanation: {
            ar: "حمل صغير: قاعدة وذاكرة تكفيان.",
            en: "Small load: database and cache suffice.",
          },
        },
      },
      {
        title: { ar: "اختر 301 أم 302", en: "Choose 301 or 302" },
        prompt: {
          ar: "حملة تسويقية تحتاج عد نقرات دقيقًا. اختر وبرر، واذكر الثمن.",
          en: "A marketing campaign needs precise click counts. Choose, justify, state the price.",
        },
        requirements: {
          ar: ["اختيار", "ثمن مذكور"],
          en: ["Choice", "Price stated"],
        },
        hint: {
          ar: "العد يحتاج مرورًا بالخادم.",
          en: "Counting needs passing the server.",
        },
        solution: {
          language: "text",
          code: "302: كل نقرة تمر بالخادم فتُعد، والثمن زمن توجيه أطول قليلًا وحدث طابور للإحصاء.",
          explanation: { ar: "مقايضة واعية.", en: "Conscious trade-off." },
        },
      },
    ],
    takeawaysAr: [
      "منهجية: متطلبات تقدير واجهة تصميم تعمق",
      "قراءة ثقيلة تعني ذاكرة ونسخ قراءة",
      "مفتاح فريد بأساس 62 أو عشوائي آمن",
      "301 سرعة و302 إحصاء: مقايضة",
    ],
    takeawaysEn: [
      "Method: requirements, estimation, API, design, deep dive",
      "Read-heavy means cache and read replicas",
      "Unique key via base 62 or safe random",
      "301 speed vs 302 statistics: a trade-off",
    ],
    glossary: [
      {
        term: "Base 62",
        termAr: "أساس 62",
        definition: {
          ar: "تمثيل الرقم بحروف وأرقام لصنع مفتاح قصير.",
          en: "Representing a number with letters and digits for a short key.",
        },
      },
      {
        term: "Redirect",
        termAr: "إعادة التوجيه",
        definition: {
          ar: "رد يرسل المتصفح لعنوان آخر.",
          en: "Reply sending the browser to another address.",
        },
      },
      {
        term: "Collision",
        termAr: "التصادم",
        definition: {
          ar: "توليد مفتاح موجود أصلًا لغيره.",
          en: "Generating a key already belonging to another.",
        },
      },
      {
        term: "301 / 302",
        termAr: "توجيه دائم / مؤقت",
        definition: {
          ar: "301 يخزنه المتصفح و302 يمر بالخادم كل مرة.",
          en: "301 browser-cached; 302 passes server each time.",
        },
      },
      {
        term: "Phishing",
        termAr: "التصيد",
        definition: {
          ar: "خداع برابط يخفي وجهة خبيثة.",
          en: "Deception via a link hiding a malicious destination.",
        },
      },
    ],
    code: 'chars = "abcXYZ09"\ndef encode(n):\n    key = ""\n    while n > 0:\n        key = chars[n % len(chars)] + key\n        n //= len(chars)\n    return key or "a"\nprint(encode(1), encode(100), encode(5000))',
    quiz: [
      {
        questionAr: "إنشاء 40/ثانية وتوجيه 4000/ثانية. طبيعة النظام؟",
        questionEn: "40 creations/s and 4,000 redirects/s. System nature?",
        optionsAr: [
          "قراءة ثقيلة تناسبها ذاكرة ونسخ",
          "كتابة ثقيلة فقط",
          "بلا حمل",
          "تخزين ملفات",
        ],
        optionsEn: [
          "Read-heavy, suiting cache and replicas",
          "Write-heavy only",
          "No load",
          "File storage",
        ],
        answer: 0,
        explanationAr: "القراءة مئة ضعف.",
        explanationEn: "Reads are a hundredfold.",
      },
      {
        questionAr: "مفاتيح متسلسلة لروابط خاصة حساسة. الخطر؟",
        questionEn: "Sequential keys for sensitive private links. Danger?",
        optionsAr: ["بطء", "تخمين روابط الغير", "حجم كبير", "لا خطر"],
        optionsEn: [
          "Slowness",
          "Guessing others' links",
          "Large size",
          "No danger",
        ],
        answer: 1,
        explanationAr: "زيادة واحد تكشف التالي.",
        explanationEn: "Plus one reveals the next.",
      },
      {
        questionAr: "عد نقرات دقيق مع توجيه سريع. التصميم؟",
        questionEn: "Precise click counting with fast redirect. Design?",
        optionsAr: [
          "كتابة قاعدة قبل كل توجيه",
          "301 دائمًا",
          "302 وحدث إحصاء لطابور بالخلفية",
          "لا إحصاء",
        ],
        optionsEn: [
          "Database write before each redirect",
          "Always 301",
          "302 plus background queue statistics event",
          "No statistics",
        ],
        answer: 2,
        explanationAr: "لا تبطئ المسار السريع.",
        explanationEn: "Do not slow the fast path.",
      },
      {
        questionAr: "أول خطوة في منهجية التصميم؟",
        questionEn: "First step in design method?",
        optionsAr: [
          "اختيار قاعدة البيانات",
          "رسم خوادم كثيرة",
          "شراء نطاق",
          "المتطلبات الوظيفية وغير الوظيفية",
        ],
        optionsEn: [
          "Choose database",
          "Draw many servers",
          "Buy a domain",
          "Functional and non-functional requirements",
        ],
        answer: 3,
        explanationAr: "ماذا ولأي حجم أولًا.",
        explanationEn: "What and how big first.",
      },
    ],
  },
  {
    slug: "design-chat-messaging",
    titleAr: "تصميم محادثة فورية: اتصال دائم ورسائل لا تضيع ولا تتكرر",
    titleEn:
      "Design instant chat: persistent connections and messages neither lost nor duplicated",
    summaryAr:
      "المحادثة أصعب من صفحات الويب: اتصال مفتوح يدفع الرسائل فورًا، وترتيب داخل المحادثة، وتسليم لمن غاب، وحالة قراءة وحضور. تصميم كامل بأدوات الكورس: بوابات اتصال وطوابير وتخزين رسائل.",
    summaryEn:
      "Chat is harder than web pages: an open connection pushing messages instantly, ordering within a conversation, delivery to the absent, read and presence states. A complete design with course tools: connection gateways, queues, message storage.",
    duration: "95 دقيقة",
    source:
      "https://github.com/donnemartin/system-design-primer#design-a-chat-system",
    prerequisitesAr: [
      "الدرس السابق: تصميم مختصر روابط: أول نظام كامل من المتطلبات إلى التوسع.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Design a URL shortener: first complete system from requirements to scale.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح WebSocket واتصال دائم مقابل طلب ورد",
      "ضمان ترتيب الرسائل داخل محادثة",
      "تسليم موثوق: تأكيد وإعادة وثبات",
      "تخزين رسائل واسترجاع تاريخ بسرعة",
      "حالة حضور وقراءة بلا إغراق النظام",
    ],
    objectivesEn: [
      "Explain WebSocket persistent connection vs request/response",
      "Guarantee message ordering within a conversation",
      "Reliable delivery: acknowledgment, retry, idempotency",
      "Store messages and retrieve history fast",
      "Presence and read states without flooding the system",
    ],
    explanationAr: [
      "طلب ورد HTTP لا يناسب محادثة: الخادم لا يستطيع بدء الكلام. WebSocket اتصال مفتوح ثنائي الاتجاه يبقى حيًا فيدفع الخادم الرسالة لحظة وصولها. ملايين الاتصالات المفتوحة تحتاج خوادم بوابة متخصصة خفيفة الذاكرة لكل اتصال، وموازنة توزع المستخدمين عليها.",
      "ترتيب الرسائل داخل محادثة واحد برقم متسلسل تولده الخدمة عند قبول الرسالة، فتعرض الأجهزة بحسب الرقم لا ساعة مرسل قد تخطئ. ترتيب عالمي عبر كل المحادثات غير مطلوب وغالٍ؛ رتب حيث يهم المستخدم فقط.",
      "تسليم موثوق: المرسل يرسل بمفتاح فريد، الخادم يحفظ ثم يؤكد الاستلام، المستقبل يؤكد الوصول والقراءة. انقطع الاتصال؟ يعاد الإرسال بالمفتاح نفسه فيتجاهل الخادم المكرر. غائب؟ الرسالة محفوظة وتدفع عند عودته مع إشعار هاتف إن طال الغياب.",
      "تخزين الرسائل كتابة كثيفة وقراءة تاريخية: قاعدة مجزأة برقم المحادثة تجعل رسائل محادثة معًا، وفهرس بالرقم المتسلسل يجلب آخر خمسين فورًا. الحضور (متصل الآن) بيانات سريعة التغير تناسب ذاكرة مؤقتة بنبضات دورية، لا قاعدة دائمة تكتب كل ثوانٍ.",
    ],
    explanationEn: [
      "HTTP request/response does not suit chat: the server cannot start speaking. WebSocket is an open two-way connection staying alive so the server pushes a message the moment it arrives. Millions of open connections need specialized gateway servers light on memory per connection, balanced across users.",
      "Order messages within one conversation by a sequence number the service generates on accepting, so devices display by number, not a sender clock that may err. Global ordering across all conversations is unneeded and expensive; order only where the user cares.",
      "Reliable delivery: sender sends with a unique key; server stores then acknowledges; receiver acknowledges arrival and reading. Connection drops? Resend with the same key and the server ignores the duplicate. Absent? The message is stored and pushed on return, with a phone notification if absence is long.",
      "Message storage is write-heavy with historical reads: a database sharded by conversation id keeps a conversation's messages together, and an index on sequence fetches the last fifty instantly. Presence (online now) changes fast and suits a cache with periodic heartbeats, not a permanent database written every few seconds.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — رسائل مرقمة مرتبة",
          en: "Start here: an easy example first—numbered ordered messages",
        },
        paragraphs: {
          ar: [
            "رسائل تصل بترتيب مختلط فنرتبها برقمها المتسلسل قبل العرض. غيّر الأرقام وتوقع الترتيب.",
          ],
          en: [
            "Messages arrive shuffled; we sort by sequence number before display. Change numbers and predict order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'messages = [(3, "تمام"), (1, "مرحبًا"), (2, "كيف حالك؟")]\nfor seq, text in sorted(messages):\n    print(seq, text)',
          explanation: {
            ar: "(1) قائمة أزواج: رقم متسلسل ونص، بترتيب وصول مختلط. (2) sorted ترتب بحسب الرقم أولًا، والحلقة تمر عليها مرتبة. (3) نطبع الرقم والنص. هكذا يعرض الهاتف محادثة صحيحة رغم وصول الشبكة غير المرتب.",
            en: "(1) A list of pairs: sequence number and text, in shuffled arrival order. (2) sorted orders by number first; the loop walks them sorted. (3) Print number and text. This is how a phone displays a correct conversation despite unordered network arrival.",
          },
          expectedOutput: "1 مرحبًا\n2 كيف حالك؟\n3 تمام",
        },
      },
      {
        title: {
          ar: "مجموعات ضخمة وتشفير طرفي",
          en: "Huge groups and end-to-end encryption",
        },
        paragraphs: {
          ar: [
            "مجموعة بمئة ألف عضو: رسالة واحدة تعني دفعًا لمئة ألف اتصال. بوابات الاتصال تتقاسم الأعضاء، والرسالة تُبث عبر خدمة توزيع داخلية، ومن غاب يستلم عند عودته من التخزين لا من دفع فائت. حدود حجم مجموعة قرار منتج بثمن تقني واضح.",
            "التشفير الطرفي (End-to-End Encryption) يعني الرسالة مشفرة على هاتف المرسل ولا تفك إلا على هاتف المستقبل، فالخادم ناقل أعمى. خصوصية قصوى بثمن: بحث داخل الرسائل ونسخ احتياطي واستعادة أصعب. قرار منتج وثقة قبل أن يكون قرارًا تقنيًا.",
          ],
          en: [
            "A group of a hundred thousand: one message means pushing to a hundred thousand connections. Connection gateways share members; the message broadcasts via an internal distribution service; the absent receive on return from storage, not missed pushes. Group size limits are a product decision with clear technical price.",
            "End-to-end encryption means the message is encrypted on the sender's phone and decrypted only on the receiver's; the server is a blind carrier. Ultimate privacy at a price: in-message search, backup, and recovery get harder. A product and trust decision before a technical one.",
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
          title: { ar: "قرار: خيارات المحادثة", en: "Decision: chat choices" },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "دفع فوري للرسائل",
                "WebSocket عبر بوابات اتصال",
                "الخادم يبدأ الكلام",
              ],
              cellsEn: [
                "Instant message push",
                "WebSocket via connection gateways",
                "Server starts speaking",
              ],
            },
            {
              cellsAr: [
                "ترتيب داخل محادثة",
                "رقم متسلسل من الخدمة",
                "ساعات الأجهزة تخطئ",
              ],
              cellsEn: [
                "Ordering within a conversation",
                "Service sequence number",
                "Device clocks err",
              ],
            },
            {
              cellsAr: [
                "مستقبل غائب",
                "حفظ ودفع عند العودة وإشعار",
                "لا رسالة تضيع بالغياب",
              ],
              cellsEn: [
                "Absent receiver",
                "Store, push on return, notify",
                "No message lost to absence",
              ],
            },
            {
              cellsAr: [
                "حالة متصل الآن",
                "ذاكرة مؤقتة بنبضات",
                "تغير سريع لا يستحق قاعدة دائمة",
              ],
              cellsEn: [
                "Online-now presence",
                "Cache with heartbeats",
                "Fast change unworthy of permanent database",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: محادثة خاصة تعني تشفيرًا وصلاحيات عضوية",
            en: "Security: private chat means encryption and membership checks",
          },
          body: {
            ar: "تحقق عضوية المرسل في المجموعة عند كل رسالة، وفكر بتشفير طرفي إن وعدت بخصوصية حقيقية.",
            en: "Verify sender membership in the group on every message, and consider end-to-end encryption if you promise real privacy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ترتيب بساعة هاتف المرسل",
          en: "Ordering by sender phone clock",
        },
        body: {
          ar: "ساعة خاطئة تقلب المحادثة.",
          en: "A wrong clock flips the conversation.",
        },
      },
      {
        kind: "warning",
        title: { ar: "لا تأكيد استلام", en: "No acknowledgment" },
        body: {
          ar: "رسائل تضيع بصمت عند الانقطاع.",
          en: "Messages silently lost on disconnect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حضور يكتب في قاعدة دائمة كل ثوانٍ",
          en: "Presence writing to permanent database every seconds",
        },
        body: {
          ar: "كتابة هائلة لبيانات تافهة العمر.",
          en: "Huge writes for ephemeral data.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "رتب وادمج مكررًا", en: "Order and deduplicate" },
        prompt: {
          ar: "رسائل بأرقام 2،1،2،3: اعرض مرتبة بلا تكرار رقم.",
          en: "Messages numbered 2,1,2,3: display ordered without duplicate numbers.",
        },
        requirements: {
          ar: ["إزالة تكرار", "ترتيب"],
          en: ["Deduplicate", "Order"],
        },
        hint: { ar: "مجموعة أرقام مرئية.", en: "Set of seen numbers." },
        solution: {
          language: "python",
          code: 'seen = set()\nfor seq, text in sorted([(2,"ب"),(1,"أ"),(2,"ب"),(3,"ج")]):\n    if seq not in seen:\n        seen.add(seq)\n        print(seq, text)',
          explanation: {
            ar: "رقم متسلسل يرتب ويمنع التكرار.",
            en: "Sequence orders and deduplicates.",
          },
        },
      },
      {
        title: { ar: "قرار غياب طويل", en: "Long absence decision" },
        prompt: {
          ar: "مستخدم غاب شهرًا وله ألف رسالة. كيف يستلمها عند العودة دون إغراق هاتفه؟",
          en: "A user absent a month has a thousand messages. How do they receive them on return without flooding the phone?",
        },
        requirements: {
          ar: ["جلب مجزأ", "أحدث أولًا أو ملخص"],
          en: ["Paged fetching", "Latest first or summary"],
        },
        hint: { ar: "ترقيم صفحات للتاريخ.", en: "Paginate history." },
        solution: {
          language: "text",
          code: "جلب آخر 50 فورًا ثم صفحات عند التمرير لأعلى، وإشعار ملخص واحد لا ألف إشعار.",
          explanation: {
            ar: "احترام الجهاز والمستخدم.",
            en: "Respect device and user.",
          },
        },
      },
    ],
    takeawaysAr: [
      "WebSocket اتصال دائم يدفع فورًا",
      "رقم متسلسل يرتب داخل المحادثة",
      "تأكيد ومفتاح فريد يمنعان الضياع والتكرار",
      "الحضور ذاكرة مؤقتة والرسائل تخزين مجزأ",
    ],
    takeawaysEn: [
      "WebSocket is a persistent instant-push connection",
      "Sequence numbers order within a conversation",
      "Acknowledgment and unique keys prevent loss and duplication",
      "Presence in cache; messages in sharded storage",
    ],
    glossary: [
      {
        term: "WebSocket",
        termAr: "اتصال ويب دائم",
        definition: {
          ar: "اتصال مفتوح ثنائي يدفع الخادم عبره فورًا.",
          en: "Open two-way connection the server pushes through instantly.",
        },
      },
      {
        term: "Sequence Number",
        termAr: "الرقم المتسلسل",
        definition: {
          ar: "رقم ترتيب تولده الخدمة لكل رسالة بمحادثة.",
          en: "Ordering number the service generates per message.",
        },
      },
      {
        term: "Acknowledgment",
        termAr: "تأكيد الاستلام",
        definition: {
          ar: "إشارة وصول الرسالة أو قراءتها.",
          en: "Signal that a message arrived or was read.",
        },
      },
      {
        term: "Presence",
        termAr: "الحضور",
        definition: {
          ar: "حالة متصل الآن سريعة التغير.",
          en: "Fast-changing online-now state.",
        },
      },
      {
        term: "End-to-End Encryption",
        termAr: "التشفير الطرفي",
        definition: {
          ar: "تشفير على هاتف المرسل وفك على هاتف المستقبل فقط.",
          en: "Encryption on sender phone, decryption only on receiver phone.",
        },
      },
    ],
    code: 'messages = [(3, "تمام"), (1, "مرحبًا"), (2, "كيف حالك؟")]\nfor seq, text in sorted(messages):\n    print(seq, text)',
    quiz: [
      {
        questionAr: "لماذا لا يكفي HTTP وحده للمحادثة الفورية؟",
        questionEn: "Why is HTTP alone insufficient for instant chat?",
        optionsAr: [
          "الخادم لا يستطيع بدء الدفع للعميل",
          "HTTP بطيء دائمًا",
          "لا يدعم نصًا",
          "يحتاج لونًا",
        ],
        optionsEn: [
          "Server cannot initiate push to client",
          "HTTP is always slow",
          "No text support",
          "Needs color",
        ],
        answer: 0,
        explanationAr: "اتصال دائم يدفع.",
        explanationEn: "Persistent connection pushes.",
      },
      {
        questionAr: "رسالة وصلت مرتين بعد انقطاع. الحماية؟",
        questionEn: "A message arrived twice after disconnect. Protection?",
        optionsAr: [
          "حذف المحادثة",
          "مفتاح فريد يتجاهل الخادم مكرره",
          "إعادة تشغيل الهاتف",
          "تجاهل المستخدم",
        ],
        optionsEn: [
          "Delete conversation",
          "Unique key; server ignores duplicate",
          "Restart phone",
          "Ignore user",
        ],
        answer: 1,
        explanationAr: "ثبات عند التكرار.",
        explanationEn: "Idempotency.",
      },
      {
        questionAr: "ترتيب رسائل محادثة يعتمد على؟",
        questionEn: "Conversation message order relies on?",
        optionsAr: [
          "ساعة كل هاتف",
          "طول النص",
          "رقم متسلسل من الخدمة",
          "اسم المرسل",
        ],
        optionsEn: [
          "Each phone's clock",
          "Text length",
          "Service sequence number",
          "Sender name",
        ],
        answer: 2,
        explanationAr: "الساعات تخطئ.",
        explanationEn: "Clocks err.",
      },
      {
        questionAr: "حالة متصل الآن لملايين المستخدمين تخزن أين؟",
        questionEn: "Online presence for millions stored where?",
        optionsAr: [
          "قاعدة دائمة تكتب كل ثانية",
          "ملف نصي",
          "هاتف واحد",
          "ذاكرة مؤقتة بنبضات دورية",
        ],
        optionsEn: [
          "Permanent database written every second",
          "Text file",
          "One phone",
          "Cache with periodic heartbeats",
        ],
        answer: 3,
        explanationAr: "بيانات سريعة الزوال.",
        explanationEn: "Ephemeral data.",
      },
    ],
  },
  {
    slug: "design-news-feed-social",
    titleAr: "تصميم خلاصة اجتماعية: نشر وقراءة وترتيب عند ملايين المستخدمين",
    titleEn:
      "Design a social feed: publishing, reading, and ranking at millions of users",
    summaryAr:
      "منشور يصل لمتابِعين بترتيب يهمهم: بناء خلاصة هجين، وتخزين منشورات وعلاقات متابعة، وترتيب بالصلة لا الزمن فقط، وذاكرة مؤقتة للخلاصات الجاهزة، وحدود إساءة وسبام.",
    summaryEn:
      "A post reaches followers in an order that matters to them: hybrid feed building, storing posts and follow relations, ranking by relevance not time alone, caching ready feeds, and abuse and spam limits.",
    duration: "95 دقيقة",
    source:
      "https://github.com/donnemartin/system-design-primer#design-a-news-feed",
    prerequisitesAr: [
      "الدرس السابق: تصميم محادثة فورية: اتصال دائم ورسائل لا تضيع ولا تتكرر.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Design instant chat: persistent connections and messages neither lost nor duplicated.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "رسم مكونات خلاصة اجتماعية كاملة",
      "اختيار بناء هجين بحسب المتابِعين",
      "تخزين علاقات متابعة ومنشورات",
      "ترتيب خلاصة بعوامل صلة وحداثة",
      "دفاع ضد سبام وحسابات وهمية",
    ],
    objectivesEn: [
      "Draw complete social feed components",
      "Choose hybrid building by follower counts",
      "Store follow relations and posts",
      "Rank a feed by relevance and recency",
      "Defend against spam and fake accounts",
    ],
    explanationAr: [
      "مكونات الخلاصة: خدمة منشورات تحفظ النص والوسائط، خدمة علاقات تعرف من يتابع من، باني خلاصة يوزع أو يجمع، وخدمة ترتيب تقرر الأولوية، وذاكرة مؤقتة تحمل خلاصات جاهزة لأهم المستخدمين نشاطًا. كل مكوّن يتوسع بحسب حمله الخاص.",
      "علاقات المتابعة رسم بياني (Graph): عقد مستخدمين وأسهم متابعة. سؤال من يتابعني ومن أتابع يخدمه فهرسان باتجاهين، ومشاهير بملايين المتابِعين قوائمهم ضخمة تحتاج تخزينًا مجزأً وتخزينًا مؤقتًا خاصًا.",
      "الترتيب الزمني بسيط ومتوقع لكنه يدفن المهم تحت الضجيج. ترتيب الصلة يزن حداثة وقرب علاقة وتفاعلًا سابقًا وجودة محتوى، فيظهر الأهم أولًا بثمن تعقيد وغموض قد يزعج المستخدم. شفافية عوامل الترتيب وخيار زمني يبنيان ثقة.",
      "سبام وحسابات وهمية تهاجم أي خلاصة ناجحة: حد معدل نشر، كشف أنماط آلية، حدود روابط لحسابات جديدة، ومراجعة بشرية للحدود. خلاصة بلا دفاع تصبح مكب إعلانات فيفقدها البشر الحقيقيون.",
    ],
    explanationEn: [
      "Feed components: a posts service storing text and media, a relations service knowing who follows whom, a feed builder distributing or assembling, a ranking service deciding priority, and cache holding ready feeds for the most active users. Each component scales by its own load.",
      "Follow relations are a graph: user nodes and follow arrows. Who follows me and whom I follow are served by indexes in both directions; celebrities with millions of followers have huge lists needing sharded storage and special caching.",
      "Chronological ranking is simple and predictable but buries the important under noise. Relevance ranking weighs recency, relationship closeness, past interaction, and content quality, surfacing the important first at the price of complexity and opacity that may annoy users. Transparent factors and a chronological option build trust.",
      "Spam and fake accounts attack any successful feed: posting rate limits, automated-pattern detection, link limits for new accounts, human review at the edges. An undefended feed becomes an ad dump and real humans leave it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ترتيب منشورات بنقاط صلة",
          en: "Start here: an easy example first—ranking posts by relevance score",
        },
        paragraphs: {
          ar: [
            "ثلاثة منشورات بنقاط حداثة وتفاعل، نرتبها بمجموع بسيط. غيّر الأوزان ولاحظ تبدل الأول.",
          ],
          en: [
            "Three posts with recency and interaction scores; rank by a simple sum. Change weights and watch first place change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'posts = [("قديم محبوب", 2, 9), ("جديد عادي", 9, 2), ("جديد محبوب", 8, 8)]\nranked = sorted(posts, key=lambda p: p[1] + p[2], reverse=True)\nfor title, fresh, likes in ranked:\n    print(title, fresh + likes)',
          explanation: {
            ar: "(1) قائمة منشورات: عنوان وحداثة وتفاعل. (2) sorted ترتب بمفتاح مجموع الحداثة والتفاعل، وlambda دالة صغيرة تحسب المجموع، وreverse تنازلي. (3-4) نطبع مرتبًا. الترتيب الحقيقي عوامل أكثر وأوزان تتعلم من سلوك، لكن الفكرة: نقاط مركبة تقرر الأولوية.",
            en: "(1) A list of posts: title, recency, interaction. (2) sorted ranks by the sum of recency and interaction; lambda is a small function computing the sum; reverse makes it descending. (3–4) Print ranked. Real ranking has more factors and learned weights, but the idea holds: composite scores decide priority.",
          },
          expectedOutput: "جديد محبوب 16\nقديم محبوب 11\nجديد عادي 11",
        },
      },
      {
        title: {
          ar: "خلاصة جاهزة في الذاكرة وتحديثها",
          en: "Ready feeds in cache and updating them",
        },
        paragraphs: {
          ar: [
            "خلاصة مستخدم نشط تُبنى مسبقًا في ذاكرة مؤقتة قائمة بأرقام منشورات مرتبة، فتكون القراءة جلب قائمة ثم تفاصيل منشورات بذاكرة أخرى. منشور جديد لمتابَع عادي يُدخل في خلاصات متابِعيه، ومشهور يُدمج عند القراءة، وهو الهجين الذي تعلمته.",
            "مستخدم خامل شهورًا لا نبني خلاصته عبثًا؛ تُبنى عند عودته ثم تُحفظ. اقتصاد الموارد بحسب النشاط الفعلي لا عدد الحسابات المسجلة، وهو درس تقدير يفرق بين مسجل ونشط.",
          ],
          en: [
            "An active user's feed is prebuilt in cache as an ordered list of post ids; reading fetches the list then post details from another cache. A new post from an ordinary followed account inserts into followers' feeds; a celebrity merges on read—the hybrid you learned.",
            "A user idle for months gets no wastefully built feed; it builds on return, then is kept. Resource economy follows actual activity, not registered accounts—a lesson in estimating registered versus active.",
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
            ar: "قرار: ترتيب وبناء خلاصة",
            en: "Decision: feed ranking and building",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مجتمع صغير يثق بالزمن",
                "ترتيب زمني بسيط",
                "توقع وشفافية",
              ],
              cellsEn: [
                "Small community trusting time",
                "Simple chronological",
                "Predictability and transparency",
              ],
            },
            {
              cellsAr: [
                "محتوى غزير وضجيج عالٍ",
                "ترتيب صلة بعوامل معلنة",
                "المهم أولًا بثقة",
              ],
              cellsEn: [
                "Abundant content, high noise",
                "Relevance ranking with declared factors",
                "Important first, with trust",
              ],
            },
            {
              cellsAr: [
                "مشاهير بملايين",
                "دمج مشاهير عند القراءة",
                "لا ملايين نسخ عند النشر",
              ],
              cellsEn: [
                "Celebrities with millions",
                "Merge celebrities on read",
                "No millions of copies on publish",
              ],
            },
            {
              cellsAr: [
                "مستخدمون خاملون كثر",
                "بناء عند العودة فقط",
                "موارد للنشطين فعليًا",
              ],
              cellsEn: [
                "Many idle users",
                "Build only on return",
                "Resources for the actually active",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب غامض يفقد ثقة المستخدم",
            en: "Warning: opaque ranking loses user trust",
          },
          body: {
            ar: "اعلن عوامل الترتيب ببساطة وامنح خيارًا زمنيًا؛ خلاصة يشعر المستخدم أنها تتلاعب به يهجرها.",
            en: "Declare ranking factors simply and offer a chronological option; a feed users feel manipulates them gets abandoned.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسخ منشور مشهور لملايين الخلاصات",
          en: "Copying celebrity posts to millions of feeds",
        },
        body: {
          ar: "نشر واحد يخنق الباني والذاكرة.",
          en: "One post chokes builder and cache.",
        },
      },
      {
        kind: "warning",
        title: { ar: "بناء خلاصات خاملين", en: "Building idle users' feeds" },
        body: {
          ar: "موارد محروقة بلا قراء.",
          en: "Resources burned with no readers.",
        },
      },
      {
        kind: "warning",
        title: { ar: "لا دفاع سبام", en: "No spam defense" },
        body: {
          ar: "خلاصة مكب إعلانات يهجرها البشر.",
          en: "Feed becomes an ad dump humans abandon.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "رتب بأوزان مختلفة", en: "Rank with different weights" },
        prompt: {
          ar: "بمثال الدرس: اجعل الحداثة ضعف التفاعل واذكر الترتيب الجديد.",
          en: "In the lesson example, weight recency double interaction and state the new order.",
        },
        requirements: {
          ar: ["حساب جديد", "ترتيب مذكور"],
          en: ["New computation", "Order stated"],
        },
        hint: { ar: "اضرب الحداثة في 2.", en: "Multiply recency by 2." },
        solution: {
          language: "python",
          code: 'posts = [("قديم محبوب", 2, 9), ("جديد عادي", 9, 2), ("جديد محبوب", 8, 8)]\nfor t, f, l in sorted(posts, key=lambda p: p[1]*2+p[2], reverse=True):\n    print(t, f*2+l)',
          explanation: {
            ar: "الأوزان قرار منتج.",
            en: "Weights are a product decision.",
          },
        },
      },
      {
        title: { ar: "دفاع سبام لخلاصة", en: "Spam defense for a feed" },
        prompt: {
          ar: "ثلاثة دفاعات متدرجة لحسابات جديدة تنشر روابط.",
          en: "Three graduated defenses for new accounts posting links.",
        },
        requirements: {
          ar: ["حد معدل", "كشف نمط", "مراجعة"],
          en: ["Rate limit", "Pattern detection", "Review"],
        },
        hint: {
          ar: "تدرج لا حظر فوري للكل.",
          en: "Graduate, do not ban everyone instantly.",
        },
        solution: {
          language: "text",
          code: "حد نشر وروابط للحساب الجديد، كشف نمط آلي وتقييد وصول، مراجعة بشرية وبلاغات مستخدمين.",
          explanation: { ar: "دفاع طبقات.", en: "Layered defense." },
        },
      },
    ],
    takeawaysAr: [
      "خلاصة هجين: عادي عند النشر ومشهور عند القراءة",
      "علاقات متابعة رسم بياني بفهارس اتجاهين",
      "ترتيب صلة بعوامل معلنة وخيار زمني",
      "دفاع سبام طبقات منذ البداية",
    ],
    takeawaysEn: [
      "Hybrid feed: ordinary on write, celebrity on read",
      "Follow relations are a graph with two-way indexes",
      "Relevance ranking with declared factors and a time option",
      "Layered spam defense from the start",
    ],
    glossary: [
      {
        term: "Graph",
        termAr: "الرسم البياني",
        definition: {
          ar: "عقد وأسهم علاقات كمتابعة المستخدمين.",
          en: "Nodes and relationship arrows like user follows.",
        },
      },
      {
        term: "Relevance Ranking",
        termAr: "ترتيب الصلة",
        definition: {
          ar: "أولوية بحداثة وعلاقة وتفاعل وجودة.",
          en: "Priority by recency, relation, interaction, quality.",
        },
      },
      {
        term: "Spam",
        termAr: "السبام",
        definition: {
          ar: "محتوى مزعج آلي أو إعلاني غير مرغوب.",
          en: "Unwanted automated or advertising content.",
        },
      },
      {
        term: "Active User",
        termAr: "المستخدم النشط",
        definition: {
          ar: "من يستخدم فعليًا لا مجرد مسجل.",
          en: "Who actually uses, not merely registered.",
        },
      },
      {
        term: "Feed Builder",
        termAr: "باني الخلاصة",
        definition: {
          ar: "خدمة توزع المنشورات أو تجمعها للقراءة.",
          en: "Service distributing posts or assembling them for reading.",
        },
      },
    ],
    code: 'posts = [("قديم محبوب", 2, 9), ("جديد عادي", 9, 2), ("جديد محبوب", 8, 8)]\nranked = sorted(posts, key=lambda p: p[1] + p[2], reverse=True)\nfor title, fresh, likes in ranked:\n    print(title, fresh + likes)',
    quiz: [
      {
        questionAr: "مشهور ينشر لملايين المتابِعين. البناء الأنسب؟",
        questionEn: "Celebrity posts to millions of followers. Best building?",
        optionsAr: [
          "دمج عند القراءة للمشهور",
          "نسخ فوري لملايين الخلاصات",
          "حذف المنشور",
          "إغلاق الحساب",
        ],
        optionsEn: [
          "Merge on read for the celebrity",
          "Instant copy to millions of feeds",
          "Delete post",
          "Close account",
        ],
        answer: 0,
        explanationAr: "هجين اقتصادي.",
        explanationEn: "Economical hybrid.",
      },
      {
        questionAr: "خلاصات مستخدمين خاملين شهورًا؟",
        questionEn: "Feeds of users idle for months?",
        optionsAr: [
          "تُبنى كل ساعة",
          "تُبنى عند عودتهم فقط",
          "تُحذف حساباتهم",
          "تُطبع",
        ],
        optionsEn: [
          "Build hourly",
          "Build only on their return",
          "Delete accounts",
          "Print them",
        ],
        answer: 1,
        explanationAr: "موارد للنشطين.",
        explanationEn: "Resources for the active.",
      },
      {
        questionAr: "ترتيب صلة غامض تمامًا. الخطر؟",
        questionEn: "Fully opaque relevance ranking. Danger?",
        optionsAr: [
          "سرعة زائدة",
          "ذاكرة أقل",
          "فقد ثقة المستخدم وهجره",
          "لا خطر",
        ],
        optionsEn: [
          "Excess speed",
          "Less memory",
          "User trust loss and abandonment",
          "No danger",
        ],
        answer: 2,
        explanationAr: "شفافية تبني ثقة.",
        explanationEn: "Transparency builds trust.",
      },
      {
        questionAr: "علاقات متابعة تُخزن وتُسأل كيف؟",
        questionEn: "Follow relations stored and queried how?",
        optionsAr: [
          "ملف واحد لكل مستخدم فقط",
          "ذاكرة هاتف",
          "لا تخزين",
          "رسم بياني بفهارس اتجاهين",
        ],
        optionsEn: [
          "One file per user only",
          "Phone memory",
          "No storage",
          "Graph with two-way indexes",
        ],
        answer: 3,
        explanationAr: "من يتابعني ومن أتابع.",
        explanationEn: "Who follows me, whom I follow.",
      },
    ],
  },
  {
    slug: "design-ecommerce-checkout-payments",
    titleAr: "تصميم متجر ودفع: سلة ومخزون ومال لا يحتمل الخطأ",
    titleEn:
      "Design e-commerce and payments: cart, stock, and money that tolerates no error",
    summaryAr:
      "متجر كامل: كتالوج يقرأ بكثافة، سلة، حجز مخزون، دفع عبر بوابة خارجية بمفتاح ثبات، وطلبات بحالات واضحة. هنا الاتساق القوي للمال والمخزون، والمرونة لما عداهما.",
    summaryEn:
      "A complete store: read-heavy catalog, cart, stock reservation, payment via external gateway with idempotency key, and orders with clear states. Here strong consistency for money and stock, flexibility for the rest.",
    duration: "95 دقيقة",
    source:
      "https://github.com/donnemartin/system-design-primer#design-a-shopping-cart",
    prerequisitesAr: [
      "الدرس السابق: تصميم خلاصة اجتماعية: نشر وقراءة وترتيب عند ملايين المستخدمين.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Design a social feed: publishing, reading, and ranking at millions of users.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "رسم مكونات متجر وحالات طلب",
      "حجز مخزون بلا بيع زائد",
      "دفع آمن عبر بوابة دون لمس بطاقات",
      "ثبات عند تكرار الدفع والطلب",
      "تعامل مع فشل دفع وإلغاء وحجز منتهٍ",
    ],
    objectivesEn: [
      "Draw store components and order states",
      "Reserve stock without overselling",
      "Safe payment via gateway without touching cards",
      "Idempotency for repeated payment and orders",
      "Handle payment failure, cancellation, expired reservation",
    ],
    explanationAr: [
      "مكونات المتجر: كتالوج منتجات قراءة ثقيلة يناسب ذاكرة وCDN وبحثًا مفهرسًا، سلة تسوق، خدمة طلبات، مخزون، ودفع عبر بوابة خارجية. حالات الطلب واضحة ومتسلسلة: جديد، بانتظار دفع، مدفوع، يُجهز، شُحن، سُلّم، أو ملغي ومسترد. حالة غامضة تعني زبونًا قلقًا ودعمًا غارقًا.",
      "المخزون أخطر اتساق: قطعة أخيرة ومتسوقان معًا. الحل حجز مؤقت عند بدء الدفع بمهلة دقائق يخصم المتاح ذريًا (عملية واحدة لا تتجزأ) فلا يبيعها لغيره، وينتهي الحجز إن لم يكتمل الدفع فتعود القطعة. بيع ما لا يوجد يدمر الثقة أكثر من نفاد صريح.",
      "الدفع لا تلمس فيه أرقام بطاقات أبدًا: بوابة دفع متخصصة تستضيف صفحة البطاقة وترد بنتيجة ورمز عملية، فتخرج من نطاق امتثال أمني ثقيل. طلب الدفع بمفتاح ثبات فريد، وإشعار البوابة الخلفي يتحقق من توقيعه قبل اعتماد الطلب مدفوعًا، لأن إشعارًا مزورًا يعني بضاعة مجانية.",
      "فشل منتصف الطريق حتمي: دُفع ولم يُسجل، أو حُجز ولم يُدفع. تصميم حالات وتعويضات: مهمة خلفية تراجع طلبات بانتظار دفع مع البوابة، وحجوزات منتهية تُحرر، واسترداد موثق بحالة مستقلة. المال يحتاج سجلًا لا يمحى: كل حركة قيد محاسبي جديد لا تعديل صامت للقديم.",
    ],
    explanationEn: [
      "Store components: product catalog, read-heavy, suiting cache, CDN, and indexed search; cart; orders service; stock; payment via external gateway. Order states are clear and sequential: new, awaiting payment, paid, preparing, shipped, delivered, or cancelled and refunded. A vague state means an anxious customer and drowning support.",
      "Stock is the sharpest consistency: one last item, two shoppers at once. The cure is a temporary reservation at payment start with a minutes-long deadline, atomically deducting availability (one indivisible operation) so it cannot sell to another; the reservation expires if payment does not complete and the item returns. Selling what does not exist destroys trust more than honest sold-out.",
      "In payment you never touch card numbers: a specialized gateway hosts the card page and returns a result and transaction reference, removing you from heavy security compliance. The payment request carries a unique idempotency key, and the gateway's backend notification is signature-verified before marking the order paid, because a forged notification means free goods.",
      "Midway failure is inevitable: paid but not recorded, or reserved but not paid. Design states and compensations: a background job reconciles awaiting-payment orders with the gateway, expired reservations release, refunds are documented in their own state. Money needs an indelible record: every movement a new ledger entry, never a silent edit of the old.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حجز قطعة أخيرة",
          en: "Start here: an easy example first—reserving the last item",
        },
        paragraphs: {
          ar: [
            "مخزون قطعة واحدة ومتسوقان يحاولان الحجز: الأول ينجح والثاني يرى نفادًا صريحًا.",
          ],
          en: [
            "Stock of one item, two shoppers try to reserve: first succeeds, second sees honest sold-out.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stock = 1\ndef reserve(buyer):\n    global stock\n    if stock > 0:\n        stock -= 1\n        return f"{buyer}: حُجزت لك"\n    return f"{buyer}: نفدت"\nprint(reserve("سارة"))\nprint(reserve("عمر"))',
          explanation: {
            ar: "(1) مخزون قطعة واحدة. (2) دالة حجز باسم المتسوق. (3) global تعني تعديل متغير خارج الدالة. (4) إن بقي مخزون فالحجز ممكن. (5) نخصم فورًا حتى لا يأخذها غيره. (6) نؤكد الحجز. (7) وإلا نفاد صريح. (8-9) محاولتان ونتيجتان عادلتان. في الحقيقة الخصم والفحص عملية ذرية واحدة في القاعدة حتى لا يتسلل متسوقان بينهما.",
            en: "(1) Stock of one item. (2) Reservation function by buyer name. (3) global means modifying a variable outside the function. (4) If stock remains, reservation is possible. (5) Deduct immediately so nobody else takes it. (6) Confirm reservation. (7) Otherwise honest sold-out. (8–9) Two attempts, two fair outcomes. In reality check-and-deduct is one atomic database operation so two shoppers cannot slip between them.",
          },
          expectedOutput: "سارة: حُجزت لك\nعمر: نفدت",
        },
      },
      {
        title: {
          ar: "سلة مهجورة وتسعير وعروض",
          en: "Abandoned carts, pricing, and offers",
        },
        paragraphs: {
          ar: [
            "سلة التسوق بيانات مرنة تتحمل اتساقًا نهائيًا وتعيش في ذاكرة أو قاعدة خفيفة، لكن سعرها عند الدفع يُعاد حسابه من الكتالوج الحالي لا من سعر قديم في السلة، مع إظهار أي تغير للزبون بشفافية قبل الخصم.",
            "عروض وخصومات وكوبونات قواعد معقدة تخطئ بسهولة: اختبرها بحالات حدودية، واجعل كل خصم موثقًا في الطلب بسببه، وحدد سقفًا أقصى للخصم الكلي حماية من خطأ يبيع المتجر بلا مقابل.",
          ],
          en: [
            "The cart is flexible data tolerating eventual consistency, living in cache or a light database, but its price at checkout is recomputed from the current catalog, not an old cart price, showing any change transparently before charging.",
            "Offers, discounts, and coupons are complex error-prone rules: test them with boundary cases, document every discount in the order with its reason, and cap total discount as protection against an error selling the store for nothing.",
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
            ar: "قرار: اتساق أجزاء المتجر",
            en: "Decision: consistency across store parts",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج وأسعار عرض",
                "ذاكرة وCDN بقدم دقائق",
                "قراءة ثقيلة تتحمل قدمًا بسيطًا",
              ],
              cellsEn: [
                "Catalog and display prices",
                "Cache and CDN, minutes stale",
                "Heavy reads tolerate slight staleness",
              ],
            },
            {
              cellsAr: [
                "مخزون قطعة أخيرة",
                "حجز ذري باتساق قوي",
                "بيع زائد يدمر ثقة",
              ],
              cellsEn: [
                "Last-item stock",
                "Atomic reservation, strong consistency",
                "Overselling destroys trust",
              ],
            },
            {
              cellsAr: [
                "دفع ومال",
                "بوابة خارجية ومفتاح ثبات وسجل قيود",
                "لا خطأ ولا تكرار ولا محو",
              ],
              cellsEn: [
                "Payment and money",
                "External gateway, idempotency key, ledger",
                "No error, duplication, or erasure",
              ],
            },
            {
              cellsAr: ["سلة تسوق", "اتساق نهائي مرن", "راحة بلا مخاطرة مال"],
              cellsEn: [
                "Shopping cart",
                "Flexible eventual consistency",
                "Convenience without money risk",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تلمس أرقام البطاقات أبدًا",
            en: "Security: never touch card numbers",
          },
          body: {
            ar: "بوابة دفع متخصصة تستضيف البطاقة؛ أنت تستلم نتيجة ورمز عملية فقط. تخزين بطاقة عندك مسؤولية أمنية وقانونية هائلة بلا فائدة.",
            en: "A specialized gateway hosts the card; you receive only a result and transaction reference. Storing cards yourself is huge security and legal liability with no benefit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بيع قطعة أخيرة لمتسوقين",
          en: "Selling the last item to two shoppers",
        },
        body: {
          ar: "فحص وخصم غير ذريين يتسلل بينهما الثاني.",
          en: "Non-atomic check-and-deduct lets the second slip between.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتماد دفع بإشعار غير موقّع",
          en: "Trusting an unsigned payment notification",
        },
        body: {
          ar: "إشعار مزور يعني بضاعة مجانية.",
          en: "Forged notification means free goods.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سعر سلة قديم عند الخصم",
          en: "Old cart price at charging",
        },
        body: {
          ar: "نزاع وثقة مكسورة؛ أعد الحساب وأظهر التغير.",
          en: "Dispute and broken trust; recompute and show change.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "حالات طلب كاملة", en: "Complete order states" },
        prompt: {
          ar: "ارسم حالات طلب من جديد إلى تسليم مع فرع إلغاء واسترداد وشرط كل انتقال.",
          en: "Draw order states from new to delivered with cancellation and refund branches and each transition condition.",
        },
        requirements: {
          ar: ["حالات مرتبة", "فرعان", "شروط انتقال"],
          en: ["Ordered states", "Two branches", "Transition conditions"],
        },
        hint: {
          ar: "حالة غامضة زبون قلق.",
          en: "Vague state, anxious customer.",
        },
        solution: {
          language: "text",
          code: "جديد -> بانتظار دفع -> مدفوع -> تجهيز -> شحن -> تسليم. إلغاء قبل شحن، استرداد بعد دفع موثق.",
          explanation: {
            ar: "كل انتقال بشرط واضح.",
            en: "Every transition with a clear condition.",
          },
        },
      },
      {
        title: { ar: "حجز منتهٍ", en: "Expired reservation" },
        prompt: {
          ar: "حجز قطعة ولم يدفع خلال 10 دقائق. صمم تحرير الحجز وإشعار الزبون.",
          en: "An item reserved, unpaid within 10 minutes. Design reservation release and customer notification.",
        },
        requirements: {
          ar: ["مهلة واضحة", "تحرير تلقائي", "إشعار"],
          en: ["Clear deadline", "Automatic release", "Notification"],
        },
        hint: {
          ar: "مهمة خلفية تراجع المنتهي.",
          en: "Background job reviews expired.",
        },
        solution: {
          language: "text",
          code: "مهمة كل دقيقة تحرر حجوزات منتهية وتعيد المخزون وتشعر الزبون بانتهاء حجزه مع رابط إعادة محاولة.",
          explanation: {
            ar: "لا مخزون محبوس للأبد.",
            en: "No stock locked forever.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كتالوج مرن ومخزون ومال باتساق قوي",
      "حجز ذري مؤقت يمنع البيع الزائد",
      "بوابة دفع خارجية ومفتاح ثبات وتوقيع إشعار",
      "حالات طلب واضحة وسجل مال لا يمحى",
    ],
    takeawaysEn: [
      "Flexible catalog; strong consistency for stock and money",
      "Temporary atomic reservation prevents overselling",
      "External gateway, idempotency key, signed notification",
      "Clear order states and an indelible money ledger",
    ],
    glossary: [
      {
        term: "Reservation",
        termAr: "الحجز المؤقت",
        definition: {
          ar: "خصم مخزون بمهلة حتى يكتمل الدفع.",
          en: "Deducting stock with a deadline until payment completes.",
        },
      },
      {
        term: "Atomic Operation",
        termAr: "العملية الذرية",
        definition: {
          ar: "فحص وخصم كخطوة واحدة لا تتجزأ.",
          en: "Check-and-deduct as one indivisible step.",
        },
      },
      {
        term: "Payment Gateway",
        termAr: "بوابة الدفع",
        definition: {
          ar: "خدمة متخصصة تستضيف البطاقة وتعالج الدفع.",
          en: "Specialized service hosting the card and processing payment.",
        },
      },
      {
        term: "Ledger",
        termAr: "سجل القيود",
        definition: {
          ar: "حركات مال موثقة لا تعدل ولا تمحى.",
          en: "Documented money movements, never edited or erased.",
        },
      },
      {
        term: "Overselling",
        termAr: "البيع الزائد",
        definition: {
          ar: "بيع أكثر من المخزون الموجود.",
          en: "Selling more than existing stock.",
        },
      },
    ],
    code: 'stock = 1\ndef reserve(buyer):\n    global stock\n    if stock > 0:\n        stock -= 1\n        return f"{buyer}: حُجزت لك"\n    return f"{buyer}: نفدت"\nprint(reserve("سارة"))\nprint(reserve("عمر"))',
    quiz: [
      {
        questionAr: "قطعة أخيرة ومتسوقان معًا. الحماية؟",
        questionEn: "Last item, two shoppers at once. Protection?",
        optionsAr: [
          "حجز ذري يخصم المتاح فورًا",
          "بيع للاثنين واعتذار",
          "قرعة لاحقة",
          "رفع السعر",
        ],
        optionsEn: [
          "Atomic reservation deducting availability instantly",
          "Sell to both and apologize",
          "Later lottery",
          "Raise price",
        ],
        answer: 0,
        explanationAr: "لا بيع زائد.",
        explanationEn: "No overselling.",
      },
      {
        questionAr: "أين تدخل بيانات البطاقة؟",
        questionEn: "Where do card details go?",
        optionsAr: [
          "قاعدة متجرك",
          "صفحة بوابة دفع متخصصة",
          "بريد الزبون",
          "سجل الأخطاء",
        ],
        optionsEn: [
          "Your store database",
          "Specialized gateway page",
          "Customer email",
          "Error log",
        ],
        answer: 1,
        explanationAr: "لا تلمس البطاقات.",
        explanationEn: "Never touch cards.",
      },
      {
        questionAr: "إشعار دفع من البوابة قبل اعتماده؟",
        questionEn: "Gateway payment notification before trusting it?",
        optionsAr: [
          "تصديقه فورًا",
          "حذفه",
          "التحقق من توقيعه",
          "إعادة إرساله للزبون",
        ],
        optionsEn: [
          "Trust instantly",
          "Delete it",
          "Verify its signature",
          "Resend to customer",
        ],
        answer: 2,
        explanationAr: "مزور يعني بضاعة مجانية.",
        explanationEn: "Forged means free goods.",
      },
      {
        questionAr: "دُفع طلب ولم يُسجل عندك. العلاج التصميمي؟",
        questionEn: "Order paid but not recorded by you. Design cure?",
        optionsAr: [
          "تجاهل الزبون",
          "خصم مجددًا",
          "حذف الطلب",
          "مراجعة خلفية مع البوابة وحالات تعويض",
        ],
        optionsEn: [
          "Ignore customer",
          "Charge again",
          "Delete order",
          "Background reconciliation with gateway and compensation states",
        ],
        answer: 3,
        explanationAr: "فشل منتصف الطريق متوقع.",
        explanationEn: "Midway failure is expected.",
      },
    ],
  },
];
