import type { CourseLesson } from "@/data/course-types";

export const systemDesignUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "search-feeds-data-pipelines",
    titleAr: "البحث والخلاصات وخطوط البيانات: فهرس معكوس وترتيب ذكي",
    titleEn:
      "Search, feeds, and data pipelines: inverted index and smart ranking",
    summaryAr:
      "بحث سريع في ملايين النصوص لا يمسحها كلها: فهرس معكوس يربط الكلمة بمواضعها. وخلاصة أخبار تُبنى عند النشر أو عند القراءة بحسب عدد المتابِعين. وخطوط بيانات تنقل وتحوّل بأمان.",
    summaryEn:
      "Fast search over millions of texts does not scan them all: an inverted index maps each word to its locations. A news feed is built at publish time or read time depending on follower counts. Data pipelines move and transform safely.",
    duration: "90 دقيقة",
    source:
      "https://www.elastic.co/guide/en/elasticsearch/reference/current/inverted-index.html",
    prerequisitesAr: [
      "الدرس السابق: المتراص والخدمات المصغرة وبوابة API: كيف نقسم النظام؟.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Monolith, microservices, and API gateway: how do we split the system?.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح الفهرس المعكوس بتشبيه فهرس الكلمات",
      "فهم ترتيب النتائج بالصلة والحداثة",
      "مقارنة بناء الخلاصة عند النشر والقراءة",
      "معالجة مشكلة المشهور بملايين المتابِعين",
      "شرح خط بيانات: نقل وتحويل وتحميل",
    ],
    objectivesEn: [
      "Explain the inverted index with a word-index analogy",
      "Understand ranking by relevance and recency",
      "Compare feed building at publish vs read time",
      "Handle the celebrity problem with millions of followers",
      "Explain a data pipeline: extract, transform, load",
    ],
    explanationAr: [
      "الفهرس المعكوس (Inverted Index) قلب محركات البحث: بدل سؤال كل مستند هل فيه كلمة قهوة، جدول جاهز يربط كلمة قهوة بقائمة المستندات التي تحويها. البحث يصبح تقاطع قوائم، فيجيب في مللي ثوانٍ عن ملايين النصوص. محركات مثل Elasticsearch وOpenSearch تبني هذا وتضيف ترتيبًا وتصحيح إملاء.",
      "الترتيب (Ranking) يقرر ما يظهر أولًا: صلة النص بالسؤال، حداثته، جودته، وربما موقع السائل ولغته. بحث بلا ترتيب جيد كومة نتائج صحيحة عديمة الفائدة؛ الصفحة الأولى هي المنتج فعليًا.",
      "خلاصة الأخبار (Feed) قائمة منشورات من تتابعهم مرتبة. بناء عند النشر (Fan-out on Write): عند نشر منشور ننسخه لخلاصات كل المتابِعين فتكون القراءة فورية، لكن مشهورًا بملايين المتابِعين يجعل نشرة واحدة ملايين النسخ. بناء عند القراءة (Fan-out on Read): نجمع عند الطلب من المتابَعين، نشر رخيص وقراءة أثقل.",
      "الحل الهجين الشائع: العاديون عند النشر والمشاهير عند القراءة، فتجمع سرعة الأولى واقتصاد الثانية. وخط البيانات (Data Pipeline) ينقل الأحداث من النظام التشغيلي لمستودع تحليلات: استخراج وتحويل وتحميل (ETL)، بفحوص جودة حتى لا تفسد تقارير القرارات.",
    ],
    explanationEn: [
      "The inverted index is the heart of search engines: instead of asking every document whether it contains 'coffee', a ready table maps the word coffee to the list of documents containing it. Search becomes list intersection, answering over millions of texts in milliseconds. Engines like Elasticsearch and OpenSearch build this and add ranking and spelling correction.",
      "Ranking decides what appears first: text relevance to the query, recency, quality, perhaps the asker's location and language. Search without good ranking is a pile of correct useless results; the first page is effectively the product.",
      "A feed is your followed accounts' posts, ordered. Fan-out on write: on publishing, copy the post into every follower's feed so reads are instant—but a celebrity with millions of followers makes one post millions of copies. Fan-out on read: assemble at request from followed accounts; cheap publishing, heavier reads.",
      "The common hybrid: ordinary users on write, celebrities on read, combining the first's speed with the second's economy. A data pipeline moves events from the operational system to an analytics warehouse—extract, transform, load (ETL)—with quality checks so decision reports are not corrupted.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فهرس معكوس صغير",
          en: "Start here: an easy example first—a tiny inverted index",
        },
        paragraphs: {
          ar: [
            "ثلاثة مستندات قصيرة نبني منها جدول كلمة إلى مستنداتها، ثم نبحث عن كلمة فورًا.",
          ],
          en: [
            "Three short documents; we build a word-to-documents table, then search a word instantly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'docs = {1: "قهوة عربية", 2: "شاي مغربي", 3: "قهوة تركية"}\nindex = {}\nfor doc_id, text in docs.items():\n    for word in text.split():\n        index.setdefault(word, []).append(doc_id)\nprint(index["قهوة"])',
          explanation: {
            ar: "(1) قاموس مستندات برقم ونص. (2) فهرس فارغ سنملؤه. (3) نمر على كل مستند. (4) split تقسم النص لكلمات. (5) setdefault تنشئ قائمة للكلمة إن غابت ثم append تضيف رقم المستند. (6) بحث كلمة قهوة قفزة واحدة لقائمتها [1, 3] دون مسح النصوص.",
            en: "(1) A dictionary of documents by id and text. (2) An empty index to fill. (3) Loop over documents. (4) split breaks text into words. (5) setdefault creates a list for a new word, append adds the document id. (6) Searching 'coffee' is one jump to its list [1, 3] without scanning texts.",
          },
          expectedOutput: "[1, 3]",
        },
      },
      {
        title: {
          ar: "بحث عربي وخطوط بيانات آمنة",
          en: "Arabic search and safe data pipelines",
        },
        paragraphs: {
          ar: [
            "البحث العربي يحتاج معالجة خاصة: تطبيع الهمزات والتاء المربوطة، تجاهل التشكيل، وجذور كلمات، وإلا فشل بحث «قهوه» عن «قهوة». اختبر بحثك بأخطاء بشرية حقيقية لا بكلمات معجمية فقط.",
            "خط البيانات الجيد قابل لإعادة التشغيل: إذا فشل في المنتصف أعدته دون مضاعفة، ويفحص أعداد الصفوف والقيم الشاذة قبل التحميل، ويحتفظ بالخام كما وصل حتى تستطيع إعادة التحويل عند اكتشاف خطأ. تقرير قرار مبني على بيانات فاسدة أخطر من لا تقرير.",
          ],
          en: [
            "Arabic search needs special handling: normalizing hamzas and taa marbuta, ignoring diacritics, word roots—else searching a misspelling fails to find the correct word. Test search with real human typos, not only dictionary words.",
            "A good pipeline is rerunnable: fail midway and rerun without duplication; check row counts and anomalies before loading; keep raw data as received so you can re-transform when an error surfaces. A decision report on corrupted data is worse than no report.",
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
            ar: "قرار: بناء خلاصة عند النشر أم القراءة؟",
            en: "Decision: build the feed on write or on read?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "متابِعون قلائل لكل ناشر",
                "عند النشر",
                "قراءة فورية رخيصة",
              ],
              cellsEn: [
                "Few followers per publisher",
                "On write",
                "Instant cheap reads",
              ],
            },
            {
              cellsAr: [
                "مشاهير بملايين المتابِعين",
                "عند القراءة للمشاهير",
                "نشر بلا ملايين النسخ",
              ],
              cellsEn: [
                "Celebrities with millions of followers",
                "On read for celebrities",
                "Publishing without millions of copies",
              ],
            },
            {
              cellsAr: [
                "قراءة أثقل بكثير من النشر",
                "عند النشر غالبًا",
                "ادفع مرة واقرأ ملايين",
              ],
              cellsEn: [
                "Reads far heavier than publishing",
                "Usually on write",
                "Pay once, read millions",
              ],
            },
            {
              cellsAr: [
                "خلاصة مخصصة معقدة الترتيب",
                "تجميع وترتيب عند القراءة",
                "مرونة ترتيب لكل مستخدم",
              ],
              cellsEn: [
                "Complex personalized ranking",
                "Assemble and rank on read",
                "Per-user ranking flexibility",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الفهرس نسخة مشتقة لا مصدر حقيقة",
            en: "Tip: the index is a derived copy, not the source of truth",
          },
          body: {
            ar: "إذا فسد فهرس البحث أعد بناءه من قاعدة البيانات الأصلية. لا تحفظ في الفهرس وحده شيئًا لا يوجد غيره.",
            en: "If the search index corrupts, rebuild it from the original database. Never store in the index alone anything that exists nowhere else.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "بحث يمسح النصوص كلها", en: "Search scanning all texts" },
        body: {
          ar: "بطء ينهار مع نمو المحتوى؛ الفهرس المعكوس هو الحل.",
          en: "Slowness collapsing as content grows; the inverted index is the cure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسخ منشور مشهور لملايين الخلاصات",
          en: "Copying a celebrity post to millions of feeds",
        },
        body: {
          ar: "نشر واحد يخنق النظام؛ المشاهير عند القراءة.",
          en: "One post chokes the system; celebrities on read.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خط بيانات بلا فحص جودة",
          en: "Pipeline without quality checks",
        },
        body: {
          ar: "تقارير قرارات فاسدة بثقة زائفة.",
          en: "Decision reports corrupted with false confidence.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "ابحث بكلمتين", en: "Search with two words" },
        prompt: {
          ar: "من مثال الدرس: مستندات فيها قهوة وعربية معًا بتقاطع القائمتين.",
          en: "From the lesson example: documents containing both words via list intersection.",
        },
        requirements: {
          ar: ["تقاطع مجموعتين", "نتيجة صحيحة"],
          en: ["Set intersection", "Correct result"],
        },
        hint: { ar: "set و& للتقاطع.", en: "set and & for intersection." },
        solution: {
          language: "python",
          code: "print(set([1, 3]) & set([1]))  # {1}",
          explanation: {
            ar: "تقاطع القوائم قلب البحث.",
            en: "List intersection is search's heart.",
          },
        },
      },
      {
        title: { ar: "قرار خلاصة تطبيقك", en: "Your app's feed decision" },
        prompt: {
          ar: "تطبيق فيه 1000 مستخدم عادي و3 مشاهير بملايين. اختر استراتيجية وبرر.",
          en: "An app with 1,000 ordinary users and 3 celebrities with millions: choose a strategy and justify.",
        },
        requirements: {
          ar: ["هجين مبرر", "ذكر المشاهير"],
          en: ["Justified hybrid", "Celebrities addressed"],
        },
        hint: {
          ar: "العادي والمشهور مختلفان.",
          en: "Ordinary and celebrity differ.",
        },
        solution: {
          language: "text",
          code: "هجين: عاديون عند النشر لقراءة فورية، مشاهير عند القراءة لتجنب ملايين النسخ.",
          explanation: { ar: "أفضل العالمين.", en: "Best of both worlds." },
        },
      },
    ],
    takeawaysAr: [
      "الفهرس المعكوس يربط الكلمة بمستنداتها",
      "الترتيب يجعل النتائج منتجًا لا كومة",
      "الخلاصة عند النشر سريعة وعند القراءة اقتصادية",
      "الهجين يحل مشكلة المشهور",
    ],
    takeawaysEn: [
      "The inverted index maps words to documents",
      "Ranking makes results a product, not a pile",
      "Feed on write is fast; on read is economical",
      "The hybrid solves the celebrity problem",
    ],
    glossary: [
      {
        term: "Inverted Index",
        termAr: "الفهرس المعكوس",
        definition: {
          ar: "جدول كلمة إلى قائمة مستندات تحويها.",
          en: "Table of word to list of documents containing it.",
        },
      },
      {
        term: "Ranking",
        termAr: "الترتيب",
        definition: {
          ar: "ترتيب النتائج بالصلة والحداثة والجودة.",
          en: "Ordering results by relevance, recency, quality.",
        },
      },
      {
        term: "Fan-out",
        termAr: "التوزيع الواسع",
        definition: {
          ar: "نسخ منشور لخلاصات المتابِعين أو تجميعه عند القراءة.",
          en: "Copying a post to followers' feeds or assembling on read.",
        },
      },
      {
        term: "ETL",
        termAr: "الاستخراج والتحويل والتحميل",
        definition: {
          ar: "نقل البيانات وتحويلها لمستودع تحليلات.",
          en: "Moving and transforming data into an analytics warehouse.",
        },
      },
      {
        term: "Feed",
        termAr: "الخلاصة",
        definition: {
          ar: "قائمة منشورات من تتابعهم مرتبة.",
          en: "Ordered list of posts from accounts you follow.",
        },
      },
    ],
    code: 'docs = {1: "قهوة عربية", 2: "شاي مغربي", 3: "قهوة تركية"}\nindex = {}\nfor doc_id, text in docs.items():\n    for word in text.split():\n        index.setdefault(word, []).append(doc_id)\nprint(index["قهوة"])',
    quiz: [
      {
        questionAr: "بحث سريع في ملايين النصوص يعتمد على؟",
        questionEn: "Fast search over millions of texts relies on?",
        optionsAr: [
          "فهرس معكوس كلمة إلى مستندات",
          "مسح كل نص كل مرة",
          "ذاكرة هاتف",
          "حذف النصوص",
        ],
        optionsEn: [
          "Inverted index word to documents",
          "Scanning every text each time",
          "Phone memory",
          "Deleting texts",
        ],
        answer: 0,
        explanationAr: "قفزة بدل مسح.",
        explanationEn: "Jump instead of scan.",
      },
      {
        questionAr: "مشهور بملايين المتابِعين ينشر. الخطر في البناء عند النشر؟",
        questionEn:
          "A celebrity with millions publishes. Danger of fan-out on write?",
        optionsAr: [
          "لا خطر",
          "ملايين النسخ دفعة واحدة تخنق النظام",
          "المنشور يختفي",
          "المتابِعون يقلون",
        ],
        optionsEn: [
          "No danger",
          "Millions of copies at once choke the system",
          "Post vanishes",
          "Followers decrease",
        ],
        answer: 1,
        explanationAr: "المشاهير عند القراءة.",
        explanationEn: "Celebrities on read.",
      },
      {
        questionAr: "فهرس بحث فسد. العلاج؟",
        questionEn: "Search index corrupted. Cure?",
        optionsAr: [
          "حذف قاعدة البيانات",
          "إغلاق البحث للأبد",
          "إعادة بنائه من مصدر الحقيقة",
          "تخمين النتائج",
        ],
        optionsEn: [
          "Delete the database",
          "Close search forever",
          "Rebuild it from the source of truth",
          "Guess results",
        ],
        answer: 2,
        explanationAr: "المشتق يُعاد بناؤه.",
        explanationEn: "Derived copies rebuild.",
      },
      {
        questionAr: "ترتيب نتائج البحث يراعي؟",
        questionEn: "Search ranking considers?",
        optionsAr: [
          "طول الكلمة فقط",
          "لون الصفحة",
          "رقم المستند فقط",
          "الصلة والحداثة والجودة",
        ],
        optionsEn: [
          "Word length only",
          "Page color",
          "Document id only",
          "Relevance, recency, quality",
        ],
        answer: 3,
        explanationAr: "الصفحة الأولى هي المنتج.",
        explanationEn: "First page is the product.",
      },
    ],
  },
  {
    slug: "object-storage-media-delivery",
    titleAr: "تخزين الملفات والوسائط: صور وفيديو بلا خنق قاعدة البيانات",
    titleEn:
      "File and media storage: images and video without choking the database",
    summaryAr:
      "الصور والفيديوهات والمرفقات لا تعيش في جداول: تخزين كائنات رخيص واسع، ورفع مباشر بروابط موقعة، ومعالجة بالخلفية لنسخ متعددة الأحجام، وتوصيل عبر CDN. القاعدة تحفظ الرابط والوصف فقط.",
    summaryEn:
      "Images, videos, and attachments do not live in tables: cheap vast object storage, direct upload via signed URLs, background processing into multiple sizes, and CDN delivery. The database keeps only the link and metadata.",
    duration: "85 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer#blob-storage",
    prerequisitesAr: [
      "الدرس السابق: البحث والخلاصات وخطوط البيانات: فهرس معكوس وترتيب ذكي.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Search, feeds, and data pipelines: inverted index and smart ranking.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "التمييز بين تخزين كائنات وقاعدة بيانات",
      "رفع مباشر برابط موقع دون مرور بالخادم",
      "معالجة وسائط بالخلفية: أحجام وصيغ",
      "توصيل عبر CDN وتخزين مؤقت طويل",
      "حماية ملفات خاصة بروابط منتهية الصلاحية",
    ],
    objectivesEn: [
      "Distinguish object storage from databases",
      "Direct upload via signed URL bypassing the server",
      "Background media processing: sizes and formats",
      "CDN delivery with long caching",
      "Protect private files with expiring links",
    ],
    explanationAr: [
      "تخزين الكائنات (Object Storage) مثل S3 وما يشبهه: مستودع ملفات ضخم رخيص، كل ملف كائن بمفتاح (مسار) وبيانات وصفية، يُجلب برابط. لا جداول ولا علاقات، لكنه يتسع لملايين الملفات وينسخها داخليًا لحمايتها. قاعدة البيانات تحفظ مفتاح الملف ومالكه ووصفه، والملف نفسه في المستودع.",
      "الرفع عبر خادمك يعني ملفًا ضخمًا يعبر ذاكرته وشبكته مرتين. الرفع المباشر: خادمك يصدر رابطًا موقعًا (Signed URL) صالحًا دقائق لملف واحد، فيرفع العميل مباشرة للمستودع، ثم يخبر خادمك بالإتمام فيتحقق ويسجل. خادمك بواب يصدر تصاريح لا حمال أمتعة.",
      "المعالجة بالخلفية عبر طابور: صورة تُصغر لأحجام عرض مختلفة وصيغ حديثة أخف، وفيديو يُحوّل لجودات متدرجة حتى يختار المشغل بحسب سرعة الاتصال (Adaptive Streaming). الأصل يبقى محفوظًا والنسخ مشتقة يعاد توليدها عند الحاجة.",
      "التوصيل عبر CDN مع تخزين مؤقت طويل وبصمة إصدار في اسم الملف: صورة جديدة اسم جديد فلا نسخة قديمة عالقة. والملفات الخاصة لا روابط عامة لها؛ رابط موقع قصير العمر بعد التحقق من صلاحية الطالب، فينتهي التسرب بانتهاء الرابط.",
    ],
    explanationEn: [
      "Object storage like S3 and its kin is a vast cheap file warehouse: each file an object with a key (path) and metadata, fetched by link. No tables or relations, but it holds millions of files and replicates them internally for protection. The database stores the file key, owner, and description; the file itself lives in the warehouse.",
      "Uploading through your server means a huge file crossing its memory and network twice. Direct upload: your server issues a signed URL valid minutes for one file; the client uploads straight to storage, then notifies your server, which verifies and records. Your server is a gatekeeper issuing permits, not a porter.",
      "Background processing via queue: an image is resized to display sizes and lighter modern formats; video is transcoded to graduated qualities so the player chooses by connection speed (adaptive streaming). The original stays saved; copies are derived and regenerable.",
      "CDN delivery with long caching and a version fingerprint in the filename: a new image gets a new name, so no stale copy sticks. Private files have no public links; a short-lived signed link after checking the requester's permission, so leaks expire with the link.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سجل ملف لا الملف نفسه",
          en: "Start here: an easy example first—a file record, not the file itself",
        },
        paragraphs: {
          ar: [
            "نحاكي قاعدة تحفظ مفتاح الصورة ومالكها فقط، بينما الصورة في مستودع. لاحظ خفة السجل.",
          ],
          en: [
            "We simulate a database storing only the image key and owner while the image sits in storage. Notice how light the record is.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'storage = {"photos/cat.jpg": "<بيانات الصورة>"}\nrecord = {"key": "photos/cat.jpg", "owner": "sara"}\nprint("السجل في القاعدة:", record)\nprint("الملف من المستودع:", storage[record["key"]])',
          explanation: {
            ar: "(1) قاموس يمثل مستودع الكائنات: مفتاح إلى محتوى. (2) سجل القاعدة خفيف: مفتاح ومالك فقط بلا بيانات صورة. (3) نطبع السجل كما تحفظه القاعدة. (4) نجلب الملف من المستودع بمفتاح السجل. فصل الوصف عن المحتوى هو الفكرة كلها.",
            en: "(1) A dictionary stands for object storage: key to content. (2) The database record is light: key and owner only, no image data. (3) Print the record as the database keeps it. (4) Fetch the file from storage by the record's key. Separating description from content is the whole idea.",
          },
          expectedOutput:
            "السجل في القاعدة: {'key': 'photos/cat.jpg', 'owner': 'sara'}\nالملف من المستودع: <بيانات الصورة>",
        },
      },
      {
        title: {
          ar: "رفع مجزأ واستئناف وحدود أمان",
          en: "Chunked resumable upload and safety limits",
        },
        paragraphs: {
          ar: [
            "ملف ضخم على شبكة متقطعة يحتاج رفعًا مجزأ (Multipart Upload): قطع صغيرة تُرفع وتُستأنف من حيث توقفت بدل البدء من الصفر، وتُجمع في النهاية. تجربة رفع فيديو من هاتف بلا استئناف تجربة فاشلة مهما كان الخادم قويًا.",
            "أمان الرفع: تحقق من نوع الملف الحقيقي لا امتداده فقط، وحد أقصى للحجم، وفحص برمجيات خبيثة للملفات المشتركة، وأسماء مولدة من النظام لا من المستخدم حتى لا يخمن أحد روابط غيره أو يكتب فوق ملفه.",
          ],
          en: [
            "A huge file on a flaky network needs multipart upload: small chunks uploaded and resumed where they stopped instead of restarting from zero, assembled at the end. Phone video upload without resume is a failed experience however strong the server.",
            "Upload safety: verify the file's real type, not only its extension; enforce maximum size; scan shared files for malware; system-generated names, not user-chosen, so nobody guesses others' links or overwrites their files.",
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
            ar: "قرار: أين يعيش هذا؟",
            en: "Decision: where does this live?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صورة منتج عامة",
                "تخزين كائنات + CDN",
                "رخيص وسريع قرب المستخدم",
              ],
              cellsEn: [
                "Public product image",
                "Object storage + CDN",
                "Cheap and fast near users",
              ],
            },
            {
              cellsAr: [
                "فاتورة PDF خاصة بزبون",
                "تخزين خاص + رابط موقع قصير",
                "لا رابط عام لبيانات خاصة",
              ],
              cellsEn: [
                "Customer-private PDF invoice",
                "Private storage + short signed link",
                "No public link for private data",
              ],
            },
            {
              cellsAr: [
                "اسم الصورة ومالكها ووصفها",
                "قاعدة البيانات",
                "بيانات صغيرة قابلة للسؤال",
              ],
              cellsEn: [
                "Image name, owner, description",
                "Database",
                "Small queryable data",
              ],
            },
            {
              cellsAr: [
                "فيديو أصلي ضخم",
                "تخزين كائنات ومعالجة خلفية",
                "نسخ جودات مشتقة للعرض",
              ],
              cellsEn: [
                "Huge original video",
                "Object storage, background processing",
                "Derived quality copies for playback",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: رابط موقع قصير العمر للخاص دائمًا",
            en: "Security: short-lived signed links for private files, always",
          },
          body: {
            ar: "رابط عام لفاتورة خاصة يتسرب ويبقى صالحًا للأبد. صلاحية دقائق بعد تحقق هوية تحد الضرر.",
            en: "A public link to a private invoice leaks and stays valid forever. Minutes of validity after identity check limits harm.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ملفات ضخمة داخل جداول القاعدة",
          en: "Huge files inside database tables",
        },
        body: {
          ar: "نسخ احتياطي بطيء واستعلامات مختنقة.",
          en: "Slow backups and choked queries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رفع عبر خادم التطبيق",
          en: "Upload through the app server",
        },
        body: {
          ar: "ذاكرة وشبكة الخادم عنق زجاجة للملفات.",
          en: "Server memory and network become the file bottleneck.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "روابط عامة لملفات خاصة",
          en: "Public links for private files",
        },
        body: {
          ar: "تسرب واحد يعني وصولًا أبديًا.",
          en: "One leak means eternal access.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم رفع صورة ملف شخصي",
          en: "Design profile-photo upload",
        },
        prompt: {
          ar: "خطوات من اختيار الصورة حتى ظهورها بأحجام متعددة، مع أين يعيش كل شيء.",
          en: "Steps from choosing the photo to it appearing in multiple sizes, with where everything lives.",
        },
        requirements: {
          ar: ["رابط موقع", "معالجة خلفية", "CDN"],
          en: ["Signed URL", "Background processing", "CDN"],
        },
        hint: {
          ar: "الخادم بواب لا حمال.",
          en: "Server is gatekeeper, not porter.",
        },
        solution: {
          language: "text",
          code: "رابط موقع، رفع مباشر، طابور تصغير، سجل قاعدة بالمفتاح، توصيل CDN.",
          explanation: {
            ar: "فصل الوصف عن المحتوى.",
            en: "Separate description from content.",
          },
        },
      },
      {
        title: { ar: "قرار ملف خاص", en: "Private file decision" },
        prompt: {
          ar: "مستندات هوية مستخدمين: أين تحفظ وكيف تصل لموظف مراجعة؟",
          en: "User identity documents: where stored and how does a reviewer access them?",
        },
        requirements: {
          ar: ["تخزين خاص", "رابط قصير بعد صلاحية"],
          en: ["Private storage", "Short link after permission check"],
        },
        hint: { ar: "لا رابط عام أبدًا.", en: "Never a public link." },
        solution: {
          language: "text",
          code: "تخزين كائنات خاص مشفر، رابط موقع 5 دقائق بعد تحقق صلاحية الموظف وتسجيل الوصول.",
          explanation: {
            ar: "أقل وصول وأقصر عمر.",
            en: "Least access, shortest life.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الملفات في تخزين كائنات والقاعدة للوصف",
      "رفع مباشر برابط موقع يحرر الخادم",
      "معالجة خلفية تنتج أحجامًا وجودات",
      "الخاص برابط قصير العمر بعد تحقق",
    ],
    takeawaysEn: [
      "Files in object storage; database for description",
      "Direct signed upload frees the server",
      "Background processing yields sizes and qualities",
      "Private files via short-lived links after checks",
    ],
    glossary: [
      {
        term: "Object Storage",
        termAr: "تخزين الكائنات",
        definition: {
          ar: "مستودع ملفات ضخم رخيص بمفاتيح وروابط.",
          en: "Vast cheap file warehouse with keys and links.",
        },
      },
      {
        term: "Signed URL",
        termAr: "الرابط الموقع",
        definition: {
          ar: "رابط مؤقت مصرح لعملية واحدة قصيرة العمر.",
          en: "Temporary authorized link for one short-lived operation.",
        },
      },
      {
        term: "Adaptive Streaming",
        termAr: "البث المتكيف",
        definition: {
          ar: "جودات متدرجة يختار المشغل منها بحسب السرعة.",
          en: "Graduated qualities the player picks by speed.",
        },
      },
      {
        term: "Multipart Upload",
        termAr: "الرفع المجزأ",
        definition: {
          ar: "قطع صغيرة قابلة للاستئناف تجمع في النهاية.",
          en: "Small resumable chunks assembled at the end.",
        },
      },
      {
        term: "Metadata",
        termAr: "البيانات الوصفية",
        definition: {
          ar: "وصف الملف: مالك وحجم ونوع وتاريخ.",
          en: "File description: owner, size, type, date.",
        },
      },
    ],
    code: 'storage = {"photos/cat.jpg": "<بيانات الصورة>"}\nrecord = {"key": "photos/cat.jpg", "owner": "sara"}\nprint("السجل في القاعدة:", record)\nprint("الملف من المستودع:", storage[record["key"]])',
    quiz: [
      {
        questionAr: "أين تعيش صورة منتج عامة؟",
        questionEn: "Where does a public product image live?",
        optionsAr: [
          "تخزين كائنات وتوصيل CDN",
          "داخل جدول الطلبات",
          "ذاكرة الخادم",
          "هاتف الزبون فقط",
        ],
        optionsEn: [
          "Object storage with CDN delivery",
          "Inside the orders table",
          "Server memory",
          "Only the customer's phone",
        ],
        answer: 0,
        explanationAr: "المحتوى للمستودع والوصف للقاعدة.",
        explanationEn: "Content to warehouse, description to database.",
      },
      {
        questionAr: "فائدة الرفع المباشر برابط موقع؟",
        questionEn: "Benefit of direct signed upload?",
        optionsAr: [
          "تشفير أقوى تلقائيًا",
          "الملف لا يعبر خادم التطبيق",
          "لا حاجة لمستودع",
          "حجم أصغر",
        ],
        optionsEn: [
          "Automatically stronger encryption",
          "File bypasses the app server",
          "No storage needed",
          "Smaller size",
        ],
        answer: 1,
        explanationAr: "الخادم بواب لا حمال.",
        explanationEn: "Gatekeeper, not porter.",
      },
      {
        questionAr: "فاتورة خاصة برابط عام دائم. الخطر؟",
        questionEn: "Private invoice on a permanent public link. Danger?",
        optionsAr: ["بطء بسيط", "لا خطر", "تسرب واحد وصول أبدي", "لون الرابط"],
        optionsEn: [
          "Slight slowness",
          "No danger",
          "One leak, eternal access",
          "Link color",
        ],
        answer: 2,
        explanationAr: "الخاص قصير العمر.",
        explanationEn: "Private means short-lived.",
      },
      {
        questionAr: "فيديو يتكيف مع سرعة الاتصال يحتاج؟",
        questionEn: "Video adapting to connection speed needs?",
        optionsAr: [
          "ملفًا واحدًا ضخمًا فقط",
          "قاعدة أكبر",
          "شاشة أكبر",
          "نسخ جودات متدرجة معالجة بالخلفية",
        ],
        optionsEn: [
          "Only one huge file",
          "Bigger database",
          "Bigger screen",
          "Graduated quality copies processed in background",
        ],
        answer: 3,
        explanationAr: "بث متكيف.",
        explanationEn: "Adaptive streaming.",
      },
    ],
  },
  {
    slug: "reliability-observability-slo",
    titleAr: "الموثوقية والمراقبة وSLO: نظام يعمل ونعرف حاله",
    titleEn:
      "Reliability, observability, and SLOs: a system that works and whose state we know",
    summaryAr:
      "الأعطال حتمية، والموثوقية هندسة التعامل معها: تكرار وتجاوز فشل، ومراقبة بسجلات ومقاييس وتتبع، وأهداف مستوى خدمة بأرقام، وميزانية خطأ تقرر متى نسرع ومتى نثبّت.",
    summaryEn:
      "Failures are inevitable; reliability is engineering for them: redundancy and failover, observability via logs, metrics, and tracing, service-level objectives with numbers, and an error budget deciding when to speed up and when to stabilize.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/table-of-contents/",
    prerequisitesAr: [
      "الدرس السابق: تخزين الملفات والوسائط: صور وفيديو بلا خنق قاعدة البيانات.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: File and media storage: images and video without choking the database.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح التكرار وتجاوز الفشل التلقائي",
      "التمييز بين سجلات ومقاييس وتتبع موزع",
      "كتابة SLO قابل للقياس",
      "فهم ميزانية الخطأ وقرار الإطلاق",
      "إجراء تمرين عطل آمن قبل عطل حقيقي",
    ],
    objectivesEn: [
      "Explain redundancy and automatic failover",
      "Distinguish logs, metrics, and distributed tracing",
      "Write a measurable SLO",
      "Understand error budget and release decisions",
      "Run a safe failure drill before a real failure",
    ],
    explanationAr: [
      "الموثوقية (Reliability) أن يعمل النظام كما وعد رغم أعطال أجزائه. التكرار (Redundancy) نسخ إضافية من كل مكوّن حرج، وتجاوز الفشل (Failover) انتقال تلقائي للنسخة السليمة عند سقوط الأصلية، بشرط اختباره؛ تجاوز لم يُجرب وهم أمان.",
      "المراقبة أو قابلية الملاحظة (Observability) ثلاث عدسات: سجلات (Logs) أحداث مفصلة بما حدث، ومقاييس (Metrics) أرقام عبر الزمن كزمن الرد ونسبة الأخطاء، وتتبع موزع (Tracing) رحلة طلب واحد عبر الخدمات لمعرفة أين بطؤ. بلا هذه العدسات إصلاح الأعطال تخمين في الظلام.",
      "هدف مستوى الخدمة (SLO) وعد رقمي: 99.9% من الطلبات تنجح خلال شهر، و95% ترد خلال 300 مللي ثانية. مؤشر مستوى الخدمة (SLI) القياس الفعلي، والاتفاقية (SLA) وعد تعاقدي بغرامات. الرقم يحول «النظام بطيء» من انطباع إلى حقيقة قابلة للنقاش.",
      "ميزانية الخطأ (Error Budget) مقدار الفشل المسموح قبل كسر الوعد: توافر 99.9% يسمح بنحو 43 دقيقة توقف شهريًا. بقيت ميزانية؟ أطلق ميزات بسرعة. نفدت؟ جمّد الميزات وركز على الثبات. هكذا تتوازن سرعة التطوير والموثوقية برقم لا بصراخ.",
    ],
    explanationEn: [
      "Reliability is the system working as promised despite part failures. Redundancy is extra copies of every critical component; failover is automatic switching to the healthy copy when the original falls—provided it is tested; untested failover is false safety.",
      "Observability is three lenses: logs, detailed events of what happened; metrics, numbers over time like response time and error rate; distributed tracing, one request's journey across services to find where it slowed. Without these lenses, fixing failures is guessing in the dark.",
      "A service-level objective (SLO) is a numeric promise: 99.9% of requests succeed over a month, 95% reply within 300 ms. The SLI is the actual measurement; the SLA is a contractual promise with penalties. Numbers turn 'the system is slow' from impression into discussable fact.",
      "The error budget is allowed failure before breaking the promise: 99.9% availability permits about 43 minutes of monthly downtime. Budget remaining? Ship features fast. Exhausted? Freeze features and focus on stability. Development speed and reliability balance by number, not shouting.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ميزانية خطأ بحساب بسيط",
          en: "Start here: an easy example first—error budget by simple math",
        },
        paragraphs: {
          ar: [
            "شهر فيه نحو 43,200 دقيقة. توافر 99.9% يسمح بجزء من ألف توقفًا. نحسبه بسطرين.",
          ],
          en: [
            "A month has about 43,200 minutes. 99.9% availability allows one part in a thousand down. Compute in two lines.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'minutes = 30 * 24 * 60\nbudget = minutes * 0.001\nprint("دقائق الشهر:", minutes)\nprint("ميزانية التوقف:", round(budget), "دقيقة")',
          explanation: {
            ar: "(1) دقائق الشهر: 30 يومًا × 24 ساعة × 60 دقيقة. (2) 0.001 هو 0.1% المسموح توقفه عند توافر 99.9%. (3-4) نطبع الرقمين. 43 دقيقة فقط: عطل واحد طويل يستهلك ميزانية الشهر كلها، لذلك التجاوز التلقائي السريع ليس رفاهية.",
            en: "(1) Minutes per month: 30 days × 24 hours × 60 minutes. (2) 0.001 is the 0.1% allowed down at 99.9% availability. (3–4) Print both numbers. Only 43 minutes: one long outage eats the month's whole budget, so fast automatic failover is not a luxury.",
          },
          expectedOutput: "دقائق الشهر: 43200\nميزانية التوقف: 43 دقيقة",
        },
      },
      {
        title: {
          ar: "تنبيهات ذكية وتمارين عطل",
          en: "Smart alerts and failure drills",
        },
        paragraphs: {
          ar: [
            "تنبيه جيد يوقظك لما يهم المستخدم: نسبة أخطاء ترتفع وميزانية تحترق بسرعة، لا لكل معالج مشغول. تنبيهات كثيرة كاذبة تعلّم الفريق تجاهلها، فيضيع التنبيه الحقيقي بين الضجيج. كل تنبيه يحتاج إجراءً واضحًا وإلا فهو إزعاج.",
            "تمارين العطل (Chaos Drills) إسقاط مقصود آمن لجزء في وقت مختار للتأكد أن التجاوز والتنبيهات والفريق يعملون فعلًا. اكتشف ضعفك بتمرين صغير نهارًا خير من اكتشافه بعطل كبير ليلًا أمام الزبائن.",
          ],
          en: [
            "A good alert wakes you for what matters to users: rising error rate and fast-burning budget, not every busy CPU. Many false alerts teach the team to ignore them, and the real alert drowns in noise. Every alert needs a clear action or it is mere annoyance.",
            "Chaos drills deliberately and safely drop a part at a chosen time to verify failover, alerts, and team actually work. Discovering weakness in a small daytime drill beats discovering it in a big nighttime outage before customers.",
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
            ar: "قرار: ماذا أراقب وأينبه؟",
            en: "Decision: what do I monitor and alert on?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نسبة طلبات فاشلة ترتفع",
                "تنبيه فوري",
                "المستخدم يتأذى الآن",
              ],
              cellsEn: [
                "Rising failed-request ratio",
                "Immediate alert",
                "Users are hurting now",
              ],
            },
            {
              cellsAr: [
                "معالج مشغول والمستخدم سعيد",
                "لوحة متابعة بلا إيقاظ",
                "لا أثر على الوعد بعد",
              ],
              cellsEn: [
                "Busy CPU, happy users",
                "Dashboard, no wake-up",
                "No effect on the promise yet",
              ],
            },
            {
              cellsAr: [
                "ميزانية خطأ تحترق بسرعة",
                "تنبيه وتجميد إطلاق",
                "الوعد الشهري في خطر",
              ],
              cellsEn: [
                "Error budget burning fast",
                "Alert and freeze releases",
                "Monthly promise at risk",
              ],
            },
            {
              cellsAr: [
                "قرص يمتلئ خلال أسبوعين",
                "تذكرة عمل مجدولة",
                "مهم غير عاجل الليلة",
              ],
              cellsEn: [
                "Disk filling in two weeks",
                "Scheduled work ticket",
                "Important, not tonight-urgent",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر التجاوز قبل أن تحتاجه",
            en: "Tip: test failover before you need it",
          },
          body: {
            ar: "نسخة احتياطية لم تُستعد وتجاوز لم يُجرب قصص مطمئنة لا حماية. تمرين مجدول صغير يكشف الحقيقة بأمان.",
            en: "A backup never restored and failover never tried are comforting stories, not protection. A small scheduled drill reveals truth safely.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مراقبة الخوادم لا تجربة المستخدم",
          en: "Monitoring servers, not user experience",
        },
        body: {
          ar: "كل شيء أخضر والزبائن يعانون من بطء شبكة.",
          en: "Everything green while customers suffer network slowness.",
        },
      },
      {
        kind: "warning",
        title: { ar: "تنبيهات كاذبة كثيرة", en: "Many false alerts" },
        body: {
          ar: "الفريق يتجاهل الكل بما فيه الحقيقي.",
          en: "The team ignores all, including the real one.",
        },
      },
      {
        kind: "warning",
        title: { ar: "تجاوز فشل لم يُختبر", en: "Untested failover" },
        body: {
          ar: "يوم العطل تكتشف أنه لا يعمل.",
          en: "On outage day you discover it does not work.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "اكتب SLO لمتجر", en: "Write an SLO for a store" },
        prompt: {
          ar: "هدفان رقميان: نجاح طلبات وزمن رد، مع فترة قياس.",
          en: "Two numeric objectives: request success and response time, with measurement window.",
        },
        requirements: {
          ar: ["رقمان", "فترة قياس"],
          en: ["Two numbers", "Measurement window"],
        },
        hint: {
          ar: "وعد قابل للقياس لا أمنية.",
          en: "Measurable promise, not a wish.",
        },
        solution: {
          language: "text",
          code: "99.9% طلبات ناجحة شهريًا، و95% ردود خلال 400 مللي ثانية.",
          explanation: {
            ar: "أرقام تناقش وتقاس.",
            en: "Numbers to discuss and measure.",
          },
        },
      },
      {
        title: { ar: "احسب ميزانية 99.95%", en: "Compute a 99.95% budget" },
        prompt: {
          ar: "كم دقيقة توقف شهريًا يسمح توافر 99.95%؟",
          en: "How many monthly downtime minutes does 99.95% allow?",
        },
        requirements: {
          ar: ["حساب ظاهر", "نتيجة"],
          en: ["Shown math", "Result"],
        },
        hint: { ar: "المسموح 0.05%.", en: "Allowed is 0.05%." },
        solution: {
          language: "python",
          code: "print(round(43200 * 0.0005))  # 22 دقيقة تقريبًا",
          explanation: {
            ar: "كل تسعة أضيق ميزانية.",
            en: "Each nine tightens the budget.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأعطال حتمية والموثوقية هندستها",
      "سجلات ومقاييس وتتبع عدسات الملاحظة",
      "SLO وعد رقمي وميزانية خطأ توازن السرعة",
      "اختبر التجاوز بتمرين قبل العطل الحقيقي",
    ],
    takeawaysEn: [
      "Failures are inevitable; reliability engineers for them",
      "Logs, metrics, tracing are the observability lenses",
      "SLO is a numeric promise; error budget balances speed",
      "Test failover in a drill before real failure",
    ],
    glossary: [
      {
        term: "Redundancy",
        termAr: "التكرار الاحتياطي",
        definition: {
          ar: "نسخ إضافية من مكوّنات حرجة.",
          en: "Extra copies of critical components.",
        },
      },
      {
        term: "Failover",
        termAr: "تجاوز الفشل",
        definition: {
          ar: "انتقال تلقائي لنسخة سليمة عند سقوط الأصلية.",
          en: "Automatic switching to a healthy copy on failure.",
        },
      },
      {
        term: "Observability",
        termAr: "قابلية الملاحظة",
        definition: {
          ar: "معرفة حال النظام من سجلات ومقاييس وتتبع.",
          en: "Knowing system state from logs, metrics, tracing.",
        },
      },
      {
        term: "SLO",
        termAr: "هدف مستوى الخدمة",
        definition: {
          ar: "وعد رقمي بنجاح وسرعة الخدمة.",
          en: "Numeric promise of service success and speed.",
        },
      },
      {
        term: "Error Budget",
        termAr: "ميزانية الخطأ",
        definition: {
          ar: "مقدار الفشل المسموح قبل كسر الوعد.",
          en: "Allowed failure before breaking the promise.",
        },
      },
    ],
    code: 'minutes = 30 * 24 * 60\nbudget = minutes * 0.001\nprint("دقائق الشهر:", minutes)\nprint("ميزانية التوقف:", round(budget), "دقيقة")',
    quiz: [
      {
        questionAr: "ميزانية خطأ نفدت هذا الشهر. القرار؟",
        questionEn: "Error budget exhausted this month. Decision?",
        optionsAr: [
          "تجميد ميزات والتركيز على الثبات",
          "إطلاق أسرع",
          "حذف المراقبة",
          "تجاهل الرقم",
        ],
        optionsEn: [
          "Freeze features, focus on stability",
          "Ship faster",
          "Delete monitoring",
          "Ignore the number",
        ],
        answer: 0,
        explanationAr: "الوعد أولًا حتى تعود الميزانية.",
        explanationEn: "Promise first until budget returns.",
      },
      {
        questionAr: "طلب بطيء يعبر خمس خدمات ولا نعرف أين بطؤ. العدسة؟",
        questionEn:
          "A slow request crosses five services; where did it slow? Which lens?",
        optionsAr: ["سجل واحد", "تتبع موزع", "مقياس معالج", "تخمين"],
        optionsEn: ["One log", "Distributed tracing", "CPU metric", "Guessing"],
        answer: 1,
        explanationAr: "رحلة الطلب كاملة.",
        explanationEn: "The request's full journey.",
      },
      {
        questionAr: "تجاوز فشل لم يُختبر أبدًا. تقييمه؟",
        questionEn: "Failover never tested. Assessment?",
        optionsAr: [
          "حماية كاملة",
          "لا حاجة له",
          "وهم أمان حتى يثبت بتمرين",
          "أسرع دائمًا",
        ],
        optionsEn: [
          "Full protection",
          "Unneeded",
          "False safety until a drill proves it",
          "Always faster",
        ],
        answer: 2,
        explanationAr: "اختبر قبل الحاجة.",
        explanationEn: "Test before need.",
      },
      {
        questionAr: "تنبيهات كاذبة كل ساعة. الخطر؟",
        questionEn: "False alerts every hour. Danger?",
        optionsAr: [
          "سرعة زائدة",
          "ذاكرة ممتلئة",
          "لا خطر",
          "الفريق يتجاهل التنبيه الحقيقي",
        ],
        optionsEn: [
          "Excess speed",
          "Full memory",
          "No danger",
          "Team ignores the real alert",
        ],
        answer: 3,
        explanationAr: "الضجيج يقتل الإشارة.",
        explanationEn: "Noise kills signal.",
      },
    ],
  },
];
