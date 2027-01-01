import type { CourseLesson } from "@/data/course-types";

export const dataEngineeringUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "apis-files-ingestion-landing-zone",
    titleAr:
      "الاستقبال (Ingestion): واجهات API وملفات ومنطقة هبوط (Landing Zone) وترقيم صفحات (Pagination)",
    titleEn: "Ingestion: APIs, files, landing zone, and pagination",
    summaryAr:
      "تستقبل بيانات متجر سند من واجهة REST بترقيم صفحات وحدود معدل، ومن ملفات واردة، إلى منطقة هبوط خام مؤرخة لا تُعدل، مع تحقق مخطط وعدّ وسجل، أساس إعادة المعالجة الآمنة.",
    summaryEn:
      "You ingest Sanad Store data from a REST API with pagination and rate limits, and from incoming files, into a dated immutable raw landing zone, with schema checks, counts, and logs—the basis of safe reprocessing.",
    duration: "90 دقيقة",
    source: "https://requests.readthedocs.io/en/latest/",
    prerequisitesAr: [
      "الدرس السابق: ETL بـPython (Python ETL): استخراج وتحويل وتحميل بمعالجة أخطاء (Error Handling) وسجلات.",
      "ETL بـPython ومعالجة أخطاء.",
    ],
    prerequisitesEn: [
      "Previous lesson: Python ETL: extract, transform, load with error handling and logging.",
      "Python ETL and error handling.",
    ],
    objectivesAr: [
      "جلب API بترقيم صفحات حتى الاكتمال بلا فقد أو تكرار.",
      "احترام حدود المعدل (Rate Limit) وRetry-After.",
      "حفظ الخام مؤرخًا في منطقة هبوط لا تُعدل.",
      "التحقق من مخطط وعدّ عند الباب قبل التحويل.",
      "استقبال ملفات بفحص اسم وحجم وبصمة (Checksum).",
    ],
    objectivesEn: [
      "Fetch an API with pagination to completion without loss or duplication.",
      "Respect rate limits and Retry-After.",
      "Store raw dated in an immutable landing zone.",
      "Validate schema and counts at the door before transform.",
      "Ingest files checking name, size, and checksum.",
    ],
    explanationAr: [
      "منطقة الهبوط (Landing Zone) أول محطة: الخام كما وصل، في مجلدات مؤرخة مثل raw/orders/date=2026-12-27/، لا يُعدل أبدًا. إن اكتشفت خطأ تحويل غدًا أعدت المعالجة من الخام بدل مطاردة المصدر. الخام المحفوظ تأمينك.",
      "ترقيم الصفحات (Pagination) جلب النتائج دفعات: صفحة وحجم أو مؤشر (Cursor). الخطر الصامت: التوقف عند الصفحة الأولى واعتبارها الكل. الخط الصحيح يدور حتى إشارة النهاية ويعدّ الإجمالي ويقارنه بما أعلنه المصدر إن وُجد.",
      "حدود المعدل (Rate Limit) عقد أدب مع المصدر: تجاوزها يجلب 429 وحظرًا. احترم Retry-After، وأبطئ استباقيًا، واجلب تزايديًا (Incremental) منذ آخر علامة بدل كل شيء كل مرة.",
      "الملفات الواردة تُفحص قبل قبولها: اسم متوقع، حجم غير صفري، بصمة SHA-256 تطابق المُعلن، ومخطط أعمدة صحيح. ملف نصف مرفوع يبدو سليمًا حتى ينهار التحويل منتصفه.",
    ],
    explanationEn: [
      "The landing zone is the first stop: raw as arrived, in dated folders like raw/orders/date=2026-12-27/, never modified. If a transform bug surfaces tomorrow, you reprocess from raw instead of chasing the source. Stored raw is your insurance.",
      "Pagination fetches results in batches: page/size or cursor. The silent danger: stopping at page one and treating it as all. A correct pipeline loops to the end signal, counts the total, and compares with the source's declared count when present.",
      "Rate limits are a politeness contract with the source: exceeding brings 429 and blocking. Honor Retry-After, slow down proactively, and fetch incrementally since the last watermark instead of everything every time.",
      "Incoming files are checked before acceptance: expected name, non-zero size, SHA-256 checksum matching the declared, correct column schema. A half-uploaded file looks fine until transform collapses midway.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صفحة واحدة ثم الكل",
          en: "Start here: an easy example first—one page, then all",
        },
        paragraphs: {
          ar: [
            "اجلب صفحة طلبات واحدة واطبع عددها ومؤشر التالي. فهم الصفحة الواحدة قبل حلقة الصفحات.",
            "لاحظ حقل next: غيابه يعني النهاية، ووجوده يعني أكمل.",
          ],
          en: [
            "Fetch one orders page and print its count and next cursor. Understand one page before the pagination loop.",
            "Notice the next field: absent means end, present means continue.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import requests\nresp = requests.get('https://api.sanad.example/orders',\n                    params={'limit': 100}, timeout=30)\nresp.raise_for_status()\ndata = resp.json()\nprint(len(data['items']), data.get('next_cursor'))",
          explanation: {
            ar: "(2-3) طلب GET بحد 100 ومهلة 30 ثانية صريحة حتى لا يعلق الخط للأبد. (4) raise_for_status يحوّل خطأ HTTP لاستثناء واضح. (5-6) قراءة JSON وطباعة عدد الصفحة ومؤشر التالي.",
            en: "(2-3) GET with limit 100 and explicit 30s timeout so the pipeline never hangs forever. (4) raise_for_status turns HTTP errors into clear exceptions. (5-6) Parse JSON, print page count and next cursor.",
          },
          expectedOutput: "100 cur_9f31",
        },
        table: {
          title: {
            ar: "قرار: جلب كامل أم تزايدي؟",
            en: "Decision: full fetch or incremental?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["مصدر صغير يتغير كليًا", "كامل كل مرة", "بساطة واتساق"],
              cellsEn: [
                "Small fully-changing source",
                "Full each time",
                "Simplicity and consistency",
              ],
            },
            {
              cellsAr: [
                "مصدر ضخم يضاف إليه",
                "تزايدي بعلامة زمنية",
                "كلفة ومعدل أقل",
              ],
              cellsEn: [
                "Huge append-only source",
                "Incremental by watermark",
                "Lower cost and rate",
              ],
            },
            {
              cellsAr: [
                "مصدر بلا طابع تحديث",
                "كامل مع مقارنة بصمة",
                "لا علامة موثوقة",
              ],
              cellsEn: [
                "No update timestamp",
                "Full with hash compare",
                "No trustworthy watermark",
              ],
            },
            {
              cellsAr: [
                "تصحيحات متأخرة شائعة",
                "تزايدي بنافذة إعادة",
                "يلتقط المتأخر",
              ],
              cellsEn: [
                "Frequent late corrections",
                "Incremental with lookback window",
                "Catches late arrivals",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حلقة صفحات كاملة وحفظ خام مؤرخ",
          en: "Full pagination loop and dated raw storage",
        },
        paragraphs: {
          ar: [
            "ندور بالمؤشر حتى النهاية، نجمع ونعدّ، ثم نحفظ الخام JSON كما وصل في مجلد تاريخ اليوم. لا تحويل هنا؛ الاستقبال يحفظ فقط.",
            "حفظ ملف لكل دفعة باسمه الزمني يمنع دهس دفعة سابقة عند إعادة الجلب.",
          ],
          en: [
            "Loop by cursor to the end, collect and count, then save raw JSON as arrived in today's dated folder. No transform here; ingestion only stores.",
            "Saving each batch in its own timestamped file prevents overwriting a previous batch on refetch.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nimport logging, sys\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s %(message)s\", stream=sys.stdout)\nlog = logging.getLogger()\nclass FakeResponse:\n    def __init__(self, payload): self._payload = payload\n    def json(self): return self._payload\nclass FakeRequests:\n    def get(self, url, params, timeout):\n        if params.get(\"cursor\"):\n            return FakeResponse({\"items\": [{\"id\": 3}], \"next_cursor\": None})\n        return FakeResponse({\"items\": [{\"id\": 1}, {\"id\": 2}], \"next_cursor\": \"page-2\"})\nrequests = FakeRequests()\nimport json, pathlib, datetime\nitems, cursor = [], None\nwhile True:\n    params = {'limit': 100}\n    if cursor: params['cursor'] = cursor\n    data = requests.get('https://api.sanad.example/orders', params=params, timeout=30).json()\n    items += data['items']\n    cursor = data.get('next_cursor')\n    if not cursor: break\npath = pathlib.Path(f\"raw/orders/date={datetime.date.today()}\")\npath.mkdir(parents=True, exist_ok=True)\n(path / 'batch.json').write_text(json.dumps(items))\nlog.info('landed %d orders', len(items))",
          explanation: {
            ar: "(2) قائمة ومؤشر بداية فارغ. (3-9) حلقة: اجلب، أضف، حدّث المؤشر، توقف عند غيابه. (10-12) مجلد خام مؤرخ وكتابة JSON كما وصل. (13) سجل بعدد الهابط للتحقق.",
            en: "(2) List and empty starting cursor. (3-9) Loop: fetch, append, update cursor, stop when absent. (10-12) Dated raw folder, write JSON as arrived. (13) Log landed count for verification.",
          },
          expectedOutput: "INFO landed 3 orders",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الصفحة الأولى ليست الكل",
            en: "Warning: page one is not everything",
          },
          body: {
            ar: "أشهر فقد صامت في الاستقبال: جلب أول 100 واعتبارها الكل. عدّ الإجمالي وقارنه بإعلان المصدر ودوّر حتى إشارة النهاية دائمًا.",
            en: "The most famous silent ingestion loss: fetching the first 100 as if all. Count totals, compare with the source declaration, and always loop to the end signal.",
          },
        },
      },
      {
        title: {
          ar: "حدود معدل وبصمة ملف",
          en: "Rate limits and file checksum",
        },
        paragraphs: {
          ar: [
            "عند 429 انتظر Retry-After المعلن لا تخمينك. وللملفات احسب SHA-256 وقارنه بالمُعلن قبل قبول الملف في الهبوط.",
            "رفض ملف ببصمة خاطئة عند الباب أرخص من تنظيف بيانات فاسدة تسللت للمستودع.",
          ],
          en: [
            "On 429 wait the declared Retry-After, not your guess. For files compute SHA-256 and compare with the declared before accepting into landing.",
            "Rejecting a bad-checksum file at the door is cheaper than cleaning corrupt data that slipped into the warehouse.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import hashlib\ndef sha256_of(path):\n    h = hashlib.sha256()\n    with open(path, 'rb') as f:\n        for chunk in iter(lambda: f.read(1 << 20), b''):\n            h.update(chunk)\n    return h.hexdigest()\nopen('orders.csv', 'wb').write(b'id,total\\n1,50\\n')\nexpected_hash = sha256_of('orders.csv')\nassert sha256_of('orders.csv') == expected_hash, 'checksum mismatch: reject file'\nprint('checksum ok: file accepted to landing zone')",
          explanation: {
            ar: "(2-7) بصمة SHA-256 بقراءة قطع 1MB حتى لا تُحمّل ملفًا ضخمًا في الذاكرة. (8) مطابقة صريحة: اختلاف يعني رفضًا واضحًا لا معالجة على أمل.",
            en: "(2-7) SHA-256 reading 1MB chunks so a huge file never loads into memory. (8) Explicit match: mismatch means clear rejection, not hopeful processing.",
          },
          expectedOutput: "checksum ok: file accepted to landing zone",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل الخام في الهبوط",
          en: "Mistake: modifying raw in landing",
        },
        body: {
          ar: "تضيع القدرة على إعادة المعالجة والتدقيق؛ الخام لا يُمس والتحويل نسخة جديدة.",
          en: "You lose reprocessing and audit; raw is untouched, transform is a new copy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل 429 والإصرار",
          en: "Mistake: ignoring 429 and pushing",
        },
        body: {
          ar: "حظر أطول وعلاقة مصدر تتضرر؛ احترم Retry-After وأبطئ.",
          en: "Longer blocking and a harmed source relationship; honor Retry-After and slow down.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول ملف بلا بصمة",
          en: "Mistake: accepting a file with no checksum",
        },
        body: {
          ar: "نصف رفع يبدو سليمًا ويفسد لاحقًا؛ بصمة وحجم ومخطط عند الباب.",
          en: "Half-upload looks fine and corrupts later; checksum, size, schema at the door.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حلقة صفحات",
          en: "Exercise: pagination loop",
        },
        prompt: {
          ar: "اكتب جلبًا بمؤشر من واجهة تجريبية أو محاكاة محلية وعدّ الإجمالي وقارنه بالمتوقع.",
          en: "Write cursor fetching from a test API or local simulation; count total and compare with expected.",
        },
        requirements: {
          ar: ["توقف عند غياب المؤشر.", "عدّ إجمالي مسجل."],
          en: ["Stop when cursor absent.", "Logged total count."],
        },
        hint: {
          ar: "ابدأ cursor=None ودوّر.",
          en: "Start cursor=None and loop.",
        },
        solution: {
          language: "python",
          code: "items, cursor = [], None\nwhile True:\n    data = fetch_page(cursor)\n    items += data['items']\n    cursor = data.get('next_cursor')\n    if not cursor: break\nprint(len(items))",
          explanation: {
            ar: "الحلقة تنتهي بإشارة المصدر لا بعدد صفحات مخمن.",
            en: "The loop ends on the source's signal, not a guessed page count.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هبوط مؤرخ",
          en: "Exercise: dated landing",
        },
        prompt: {
          ar: "احفظ دفعة خام في raw/date=اليوم/ واكتب ملف عدّ مرافقًا، ثم أعد الجلب دون دهس السابق.",
          en: "Save a raw batch under raw/date=today/ with a companion count file; refetch without overwriting.",
        },
        requirements: {
          ar: ["مجلد مؤرخ واسم دفعة زمني.", "ملف عدّ للتحقق."],
          en: [
            "Dated folder, timestamped batch name.",
            "Count file for verification.",
          ],
        },
        hint: {
          ar: "pathlib وdatetime.",
          en: "pathlib and datetime.",
        },
        solution: {
          language: "python",
          code: "import pathlib, datetime, json\np = pathlib.Path(f\"raw/orders/date={datetime.date.today()}\"); p.mkdir(parents=True, exist_ok=True)\n(p/'batch.json').write_text(json.dumps(items))\n(p/'_count.txt').write_text(str(len(items)))",
          explanation: {
            ar: "الخام المؤرخ والعدّ المرافق أساس تدقيق وإعادة معالجة.",
            en: "Dated raw plus companion count ground audit and reprocessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخام يهبط مؤرخًا ولا يُعدل أبدًا.",
      "دوّر الصفحات حتى النهاية وعدّ وقارن.",
      "احترم حدود المعدل وRetry-After.",
      "بصمة ومخطط وحجم عند باب الملفات.",
      "تزايدي بعلامة أرخص من كامل متكرر.",
    ],
    takeawaysEn: [
      "Raw lands dated and is never modified.",
      "Loop pages to the end, count, and compare.",
      "Respect rate limits and Retry-After.",
      "Checksum, schema, and size at the file door.",
      "Incremental by watermark beats repeated full fetch.",
    ],
    glossary: [
      {
        term: "Ingestion",
        termAr: "استقبال",
        definition: {
          ar: "جلب البيانات من مصادرها إلى منصتك.",
          en: "Bringing data from sources into your platform.",
        },
      },
      {
        term: "Landing zone",
        termAr: "منطقة هبوط",
        definition: {
          ar: "تخزين الخام كما وصل مؤرخًا بلا تعديل.",
          en: "Storing raw as arrived, dated, unmodified.",
        },
      },
      {
        term: "Pagination",
        termAr: "ترقيم صفحات",
        definition: {
          ar: "جلب النتائج دفعات بمؤشر أو صفحة.",
          en: "Fetching results in batches by cursor or page.",
        },
      },
      {
        term: "Rate limit",
        termAr: "حد معدل",
        definition: {
          ar: "سقف طلبات المصدر في زمن معين.",
          en: "Source's request ceiling per time window.",
        },
      },
      {
        term: "Checksum",
        termAr: "بصمة تحقق",
        definition: {
          ar: "بصمة SHA-256 تكشف تلف الملف أو نقصه.",
          en: "SHA-256 fingerprint revealing corruption or truncation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: ingestion\nitems, cursor = [], None\nwhile True:\n    data = fetch_page(cursor)  # your API call with timeout\n    items += data['items']\n    cursor = data.get('next_cursor')\n    if not cursor:\n        break\nprint('landed', len(items))",
    quiz: [
      {
        questionAr: "واجهة تعيد 100 عنصر ومؤشر تالٍ. خطك توقف عند 100. الخلل؟",
        questionEn:
          "An API returns 100 items and a next cursor. Your pipeline stopped at 100. Flaw?",
        optionsAr: [
          "لم يدور الصفحات حتى إشارة النهاية",
          "الحد صغير",
          "JSON غير مناسب",
          "المهلة قصيرة",
        ],
        optionsEn: [
          "It didn't loop pages to the end signal",
          "Limit too small",
          "JSON unsuitable",
          "Timeout too short",
        ],
        answer: 0,
        explanationAr: "الصفحة الأولى ليست الكل؛ المؤشر يعني أكمل.",
        explanationEn: "Page one is not all; a cursor means continue.",
      },
      {
        questionAr: "اكتشفت خطأ تحويل بعد أسبوع. ما ينقذك؟",
        questionEn: "A transform bug surfaces after a week. What saves you?",
        optionsAr: [
          "ذاكرة الفريق",
          "خام مؤرخ محفوظ في منطقة الهبوط يعاد تحويله",
          "حذف المستودع",
          "طلب المصدر إعادة كل شيء",
        ],
        optionsEn: [
          "Team memory",
          "Dated raw in landing zone, retransformed",
          "Dropping the warehouse",
          "Asking the source to resend everything",
        ],
        answer: 1,
        explanationAr: "الخام المحفوظ يجعل إعادة المعالجة قرارًا لا أزمة.",
        explanationEn:
          "Stored raw makes reprocessing a decision, not a crisis.",
      },
      {
        questionAr: "المصدر رد 429 مع Retry-After: 60. التعامل؟",
        questionEn: "Source replied 429 with Retry-After: 60. Handling?",
        optionsAr: [
          "إعادة فورية أسرع",
          "تجاهل ومواصلة",
          "انتظار 60 ثانية ثم متابعة أبطأ",
          "حذف البيانات",
        ],
        optionsEn: [
          "Retry immediately faster",
          "Ignore and continue",
          "Wait 60 seconds, continue slower",
          "Delete the data",
        ],
        answer: 2,
        explanationAr: "احترام إعلان المصدر يحمي من حظر أطول.",
        explanationEn:
          "Honoring the source's declaration prevents longer blocking.",
      },
      {
        questionAr: "ملف وارد حجمه نصف المتوقع وبصمته مختلفة. القرار؟",
        questionEn:
          "An incoming file is half expected size with mismatched checksum. Decision?",
        optionsAr: [
          "معالجة النصف المتاح",
          "تخمين الباقي",
          "دمجه مع أمس",
          "رفض عند الباب وتنبيه، لا معالجة",
        ],
        optionsEn: [
          "Process the available half",
          "Guess the rest",
          "Merge with yesterday",
          "Reject at the door and alert; do not process",
        ],
        answer: 3,
        explanationAr: "الناقص المعالج يفسد بصمت؛ الرفض الواضح أرخص.",
        explanationEn:
          "Processed incompleteness corrupts silently; clear rejection is cheaper.",
      },
    ],
  },
  {
    slug: "databases-cdc-incremental-watermarks",
    titleAr:
      "قواعد البيانات والتقاط التغيير (CDC): تحميل تزايدي وعلامات مائية (Watermarks) بلا فقد",
    titleEn:
      "Databases and change data capture (CDC): incremental loading and watermarks without loss",
    summaryAr:
      "تنقل بيانات قاعدة متجر سند التشغيلية إلى المستودع تزايديًا بعلامة مائية آمنة، وتفهم CDC من سجل المعاملات (WAL) مع Debezium، وحدود الحذف والتحديث المتأخر، بلا إثقال قاعدة الإنتاج.",
    summaryEn:
      "You move Sanad Store's operational database to the warehouse incrementally with a safe watermark, understand CDC from the transaction log (WAL) with Debezium, and the limits around deletes and late updates—without burdening production.",
    duration: "90 دقيقة",
    source: "https://debezium.io/documentation/reference/stable/",
    prerequisitesAr: [
      "الدرس السابق: الاستقبال (Ingestion): واجهات API وملفات ومنطقة هبوط (Landing Zone) وترقيم صفحات (Pagination).",
      "SQL واستقبال وملفات.",
    ],
    prerequisitesEn: [
      "Previous lesson: Ingestion: APIs, files, landing zone, and pagination.",
      "SQL, ingestion, and files.",
    ],
    objectivesAr: [
      "تحميل تزايدي بعلامة مائية (Watermark) ونافذة أمان.",
      "شرح CDC من سجل WAL مقابل الاستعلام الدوري.",
      "معالجة تحديثات وحذف وناعم الحذف (Soft Delete).",
      "حماية قاعدة الإنتاج: نسخة قراءة وحدود استعلام.",
      "دمج وارد تزايدي في المستودع بمفتاح وطابع.",
    ],
    objectivesEn: [
      "Incremental load with watermark and safety window.",
      "Explain WAL-based CDC versus periodic querying.",
      "Handle updates, deletes, and soft deletes.",
      "Protect production: read replica and query limits.",
      "Merge incremental arrivals into the warehouse by key and timestamp.",
    ],
    explanationAr: [
      "التحميل الكامل كل ليلة ينهار مع نمو الجدول ويضغط الإنتاج. التزايدي يجلب ما تغير منذ علامة مائية (Watermark: آخر طابع زمني عولج بنجاح) فقط. العلامة تتقدم بعد نجاح التحميل لا قبله، وإلا فقدت بيانات عند فشل منتصف الطريق.",
      "نافذة الأمان (Lookback) تعيد جلب آخر ساعة مثلًا لالتقاط تحديثات متأخرة الالتزام، والدمج بالمفتاح يجعل التكرار بلا أثر. التزايدي الصحيح: علامة + نافذة + دمج آمن الإعادة.",
      "CDC (Change Data Capture) يقرأ سجل معاملات القاعدة (WAL في PostgreSQL) فيلتقط كل إدخال وتحديث وحذف بترتيبه، بأدوات مثل Debezium تنشر أحداثًا إلى Kafka. أدق وأخف على الإنتاج من استعلامات دورية، لكنه بنية إضافية تُدار.",
      "الحذف الصلب لا يظهر في استعلام تزايدي بالطابع الزمني؛ إما حذف ناعم (Soft Delete: عمود deleted_at) أو CDC يلتقط الحذف. تجاهل الحذف يبقي عملاء محذوفين في تقاريرك ومخالفة خصوصية محتملة.",
    ],
    explanationEn: [
      "Full nightly loading collapses as tables grow and pressures production. Incremental fetches only what changed since a watermark—the last successfully processed timestamp. The watermark advances after successful load, not before, or a mid-way failure loses data.",
      "A lookback safety window refetches, say, the last hour to catch late-committing updates, and keyed merge makes overlap harmless. Correct incremental: watermark + window + idempotent merge.",
      "CDC reads the database transaction log (PostgreSQL WAL), capturing every insert, update, and delete in order, with tools like Debezium publishing events to Kafka. More accurate and lighter on production than periodic queries, but extra infrastructure to operate.",
      "Hard deletes never appear in timestamp-incremental queries; either soft delete (deleted_at column) or CDC capturing deletes. Ignoring deletes keeps deleted customers in reports and risks privacy violations.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ما تغير منذ أمس؟",
          en: "Start here: an easy example first—what changed since yesterday?",
        },
        paragraphs: {
          ar: [
            "استعلام واحد يجلب الطلبات المعدلة بعد علامة أمس. هذا قلب التزايدي كله.",
            "غيّر العلامة ولاحظ حجم النتيجة يتغير؛ العلامة مقبض التحكم.",
          ],
          en: [
            "One query fetches orders modified after yesterday's watermark. This is the heart of incremental.",
            "Change the watermark and watch result size change; the watermark is the control knob.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT order_id, status, amount, updated_at\nFROM orders\nWHERE updated_at > TIMESTAMP '2026-12-26 00:00:00'\nORDER BY updated_at;",
          explanation: {
            ar: "(1) أعمدة صريحة بمفتاح وطابع. (2) من جدول التشغيل أو نسخة قراءته. (3) شرط العلامة: ما بعد آخر معالجة ناجحة فقط. (4) ترتيب زمني يجعل الدمج والتقدم حتميين.",
            en: "(1) Explicit columns with key and timestamp. (2) From the operational table or its read replica. (3) Watermark condition: only after last successful processing. (4) Time order makes merge and advancement deterministic.",
          },
          expectedOutput:
            "order_id | status  | amount | updated_at\n1042     | shipped | 300.00 | 2026-12-27 09:14\n1051     | paid    | 150.00 | 2026-12-27 10:02",
        },
        table: {
          title: {
            ar: "قرار: استعلام تزايدي أم CDC؟",
            en: "Decision: incremental query or CDC?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحديثات بطابع موثوق وحذف ناعم",
                "استعلام تزايدي",
                "أبسط تشغيلًا",
              ],
              cellsEn: [
                "Reliable timestamps, soft deletes",
                "Incremental query",
                "Simpler to operate",
              ],
            },
            {
              cellsAr: [
                "حذف صلب يجب أن ينعكس",
                "CDC",
                "الاستعلام لا يرى الحذف",
              ],
              cellsEn: [
                "Hard deletes must reflect",
                "CDC",
                "Queries cannot see deletes",
              ],
            },
            {
              cellsAr: [
                "حداثة دقائق وترتيب كامل",
                "CDC + Kafka",
                "أحداث بترتيب الالتزام",
              ],
              cellsEn: [
                "Minute freshness, full order",
                "CDC + Kafka",
                "Events in commit order",
              ],
            },
            {
              cellsAr: [
                "جدول صغير بطيء النمو",
                "كامل مجدول",
                "لا تعقيد بلا حاجة",
              ],
              cellsEn: [
                "Small slow-growing table",
                "Scheduled full",
                "No complexity without need",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "علامة تتقدم بعد النجاح ونافذة أمان",
          en: "Watermark advances after success, with a safety window",
        },
        paragraphs: {
          ar: [
            "نقرأ العلامة، نجلب من قبلها بساعة، ندمج، وعند النجاح فقط نحفظ علامة جديدة هي أقصى طابع عولج. فشل منتصف الطريق يعيد نفس النافذة بأمان.",
            "حفظ العلامة في جدول حالة صغير مع زمن التشغيل وعدد الصفوف يجعل التدقيق ممكنًا.",
          ],
          en: [
            "Read the watermark, fetch from an hour before it, merge, and only on success save the new watermark as the max processed timestamp. Mid-way failure safely replays the same window.",
            "Storing the watermark in a small state table with run time and row counts makes audit possible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\ndef read_watermark(table): return \"2026-12-27 09:02\"\ndef query(sql, params): return [{\"updated_at\": \"2026-12-27 10:02\"}, {\"updated_at\": \"2026-12-27 09:30\"}]\ndef merge_into_warehouse(rows): print(\"merged\", len(rows), \"rows\")\ndef save_watermark(table, value): print(\"watermark ->\", value)\nwm = read_watermark('orders')  # last successful max(updated_at)\nrows = query(\"SELECT * FROM orders WHERE updated_at > %s - interval '1 hour'\", [wm])\nmerge_into_warehouse(rows)     # keyed MERGE, idempotent\nif rows:\n    save_watermark('orders', max(r['updated_at'] for r in rows))",
          explanation: {
            ar: "(1) قراءة علامة آخر نجاح. (2) جلب بنافذة أمان ساعة قبلها لالتقاط المتأخر. (3) دمج بمفتاح آمن الإعادة. (4-5) تقدم العلامة بعد نجاح الدمج فقط، لأقصى طابع عولج فعلًا.",
            en: "(1) Read last-success watermark. (2) Fetch with one-hour lookback for late arrivals. (3) Keyed idempotent merge. (4-5) Advance watermark only after merge succeeds, to the max actually processed.",
          },
          expectedOutput:
            "merged 2 rows\nwatermark -> 2026-12-27 10:02",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تضغط قاعدة الإنتاج",
            en: "Warning: don't pressure the production database",
          },
          body: {
            ar: "استعلامات تحليل ثقيلة على قاعدة تشغيل تبطئ عملاء حقيقيين؛ اقرأ من نسخة قراءة (Read Replica) وحدّد زمن الاستعلام وحجمه.",
            en: "Heavy analytical queries on the operational database slow real customers; read from a read replica and bound query time and size.",
          },
        },
      },
      {
        title: {
          ar: "CDC بـDebezium عندما يلزم الدقة والحذف",
          en: "CDC with Debezium when accuracy and deletes matter",
        },
        paragraphs: {
          ar: [
            "عندما تحتاج كل تغيير بترتيبه بما فيه الحذف، أو حداثة دقائق، يقرأ Debezium سجل WAL وينشر أحداث تغيير إلى Kafka تستهلكها خطوطك. القاعدة التشغيلية لا تُستعلم بثقل.",
            "ثمن CDC تشغيل موصل ومراقبة تأخره وفتحات نسخ (Replication Slots) قد تملأ القرص إن توقف المستهلك؛ بنية تُدار لا سحر مجاني.",
          ],
          en: [
            "When you need every change in order including deletes, or minute-level freshness, Debezium reads the WAL and publishes change events to Kafka for your pipelines. The operational database is not heavily queried.",
            "CDC's price is operating a connector, monitoring its lag, and replication slots that can fill disk if the consumer stops; managed infrastructure, not free magic.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"op": "u", "before": {"order_id": 1042, "status": "paid"},\n "after": {"order_id": 1042, "status": "shipped"},\n "ts_ms": 1798000000000, "source": {"table": "orders"}}',
          explanation: {
            ar: "(1) op=u تحديث مع صورة قبل. (2) صورة بعد بالحالة الجديدة. (3) زمن الحدث ومصدره. حدث الحذف op=d يصل أيضًا، وهو ما لا يراه الاستعلام التزايدي.",
            en: "(1) op=u update with before image. (2) After image with new status. (3) Event time and source. Delete events op=d also arrive—what incremental querying cannot see.",
          },
          expectedOutput: "1 change event: order 1042 paid -> shipped",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقديم العلامة قبل النجاح",
          en: "Mistake: advancing watermark before success",
        },
        body: {
          ar: "فشل لاحق يفقد نافذة كاملة صامتًا؛ العلامة آخر خطوة بعد الدمج.",
          en: "Later failure silently loses a whole window; watermark is the last step after merge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل الحذف",
          en: "Mistake: ignoring deletes",
        },
        body: {
          ar: "محذوفون يبقون في التقارير وخصوصية تُنتهك؛ حذف ناعم أو CDC.",
          en: "Deleted rows linger in reports and privacy is breached; soft delete or CDC.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحليل ثقيل على الإنتاج",
          en: "Mistake: heavy analytics on production",
        },
        body: {
          ar: "عملاء حقيقيون يدفعون ثمن تقريرك؛ نسخة قراءة وحدود صريحة.",
          en: "Real customers pay for your report; read replica and explicit limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تزايدي بنافذة",
          en: "Exercise: incremental with window",
        },
        prompt: {
          ar: "ابنِ جلبًا تزايديًا بعلامة ونافذة ساعة ودمج مفتاح، واختبر إعادة تشغيل بلا تضاعف.",
          en: "Build incremental fetch with watermark, one-hour window, keyed merge; test rerun without doubling.",
        },
        requirements: {
          ar: ["علامة تتقدم بعد النجاح فقط.", "إعادة تشغيل آمنة مثبتة بعدّ."],
          en: [
            "Watermark advances only after success.",
            "Safe rerun proven by counts.",
          ],
        },
        hint: {
          ar: "احفظ العلامة في ملف أو جدول حالة.",
          en: "Store watermark in a file or state table.",
        },
        solution: {
          language: "python",
          code: "wm = read_watermark('orders')\nrows = fetch_changed_since(wm, lookback_hours=1)\nmerge_into_warehouse(rows)\nsave_watermark('orders', max(r['updated_at'] for r in rows))",
          explanation: {
            ar: "النافذة تلتقط المتأخر والدمج يمنع أثر التكرار.",
            en: "Window catches late arrivals; merge nullifies overlap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار CDC",
          en: "Exercise: CDC decision",
        },
        prompt: {
          ar: "وثّق لجدول عملاء فيه حذف صلب وطلب خصوصية: استعلام تزايدي أم CDC ولماذا، مع خطة مراقبة.",
          en: "Document for a customers table with hard deletes and privacy requests: incremental query or CDC, why, with monitoring plan.",
        },
        requirements: {
          ar: ["معالجة حذف صريحة.", "مراقبة تأخر وفتحات نسخ إن CDC."],
          en: [
            "Explicit delete handling.",
            "Lag and replication-slot monitoring if CDC.",
          ],
        },
        hint: {
          ar: "الحذف الصلب حاسم في القرار.",
          en: "Hard deletes are decisive here.",
        },
        solution: {
          language: "text",
          code: "Decision: CDC via Debezium. Reason: hard deletes must propagate for privacy.\nMonitor: connector lag, replication slot size, disk alerts.",
          explanation: {
            ar: "قرار موثق بسببه ومراقبته خير من أداة مختارة بالحماس.",
            en: "A documented decision with reason and monitoring beats a tool chosen by enthusiasm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العلامة المائية تتقدم بعد النجاح لا قبله.",
      "نافذة أمان ودمج مفتاح يلتقطان المتأخر بلا تضاعف.",
      "CDC يرى الحذف والترتيب من سجل المعاملات.",
      "احمِ الإنتاج بنسخة قراءة وحدود استعلام.",
      "الحذف المتجاهل خطر تقارير وخصوصية.",
    ],
    takeawaysEn: [
      "Watermark advances after success, not before.",
      "Lookback plus keyed merge catch late data without doubling.",
      "CDC sees deletes and order from the transaction log.",
      "Protect production with a read replica and query bounds.",
      "Ignored deletes endanger reports and privacy.",
    ],
    glossary: [
      {
        term: "Watermark",
        termAr: "علامة مائية",
        definition: {
          ar: "آخر طابع زمني عولج بنجاح.",
          en: "Last successfully processed timestamp.",
        },
      },
      {
        term: "CDC",
        termAr: "التقاط تغيير البيانات",
        definition: {
          ar: "قراءة سجل المعاملات لالتقاط كل تغيير.",
          en: "Reading the transaction log to capture every change.",
        },
      },
      {
        term: "WAL",
        termAr: "سجل كتابة مسبقة",
        definition: {
          ar: "سجل معاملات PostgreSQL بترتيب الالتزام.",
          en: "PostgreSQL transaction log in commit order.",
        },
      },
      {
        term: "Soft delete",
        termAr: "حذف ناعم",
        definition: {
          ar: "وسم الصف محذوفًا بعمود بدل حذفه فعليًا.",
          en: "Marking a row deleted via column instead of removing it.",
        },
      },
      {
        term: "Read replica",
        termAr: "نسخة قراءة",
        definition: {
          ar: "نسخة قاعدة للقراءة تحمي الإنتاج.",
          en: "Database copy for reads protecting production.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: incremental\nSELECT order_id, status, amount, updated_at\nFROM orders\nWHERE updated_at > TIMESTAMP '2026-12-26 00:00:00' - INTERVAL '1 hour'\nORDER BY updated_at;",
    quiz: [
      {
        questionAr: "فشل الدمج بعد تقديم العلامة المائية. النتيجة؟",
        questionEn: "Merge failed after the watermark advanced. Result?",
        optionsAr: [
          "نافذة بيانات مفقودة صامتًا",
          "لا أثر",
          "تكرار فقط",
          "تسريع لاحق",
        ],
        optionsEn: [
          "A silently lost data window",
          "No effect",
          "Only duplication",
          "Later speedup",
        ],
        answer: 0,
        explanationAr:
          "العلامة وعد بأن ما قبلها عولج؛ تقديمها مبكرًا يكذب الوعد.",
        explanationEn:
          "The watermark promises prior data processed; advancing early breaks the promise.",
      },
      {
        questionAr:
          "عميل طلب حذف بياناته وحُذف صلبًا من التشغيل. لماذا بقي في المستودع؟",
        questionEn:
          "A customer requested deletion, hard-deleted in operations. Why still in the warehouse?",
        optionsAr: [
          "المستودع أسرع",
          "الاستعلام التزايدي لا يرى الحذف الصلب",
          "العلامة قديمة",
          "الدمج خاطئ المفتاح",
        ],
        optionsEn: [
          "Warehouse is faster",
          "Incremental querying cannot see hard deletes",
          "Watermark is old",
          "Merge key is wrong",
        ],
        answer: 1,
        explanationAr: "الحذف يحتاج حذفًا ناعمًا أو CDC لينعكس.",
        explanationEn: "Deletes need soft delete or CDC to propagate.",
      },
      {
        questionAr: "تحديث التزم متأخرًا بطابع قبل العلامة. ما يلتقطه؟",
        questionEn:
          "An update committed late with timestamp before the watermark. What catches it?",
        optionsAr: [
          "علامة أسرع",
          "حذف النافذة",
          "نافذة أمان تعيد جلب ما قبل العلامة",
          "تجاهله",
        ],
        optionsEn: [
          "Faster watermark",
          "Removing the window",
          "Lookback window refetching before the watermark",
          "Ignoring it",
        ],
        answer: 2,
        explanationAr: "النافذة والدمج الآمن مصممان للمتأخر تحديدًا.",
        explanationEn:
          "Window plus safe merge exist precisely for late arrivals.",
      },
      {
        questionAr: "متى يبرر CDC تشغيله الإضافي؟",
        questionEn: "When does CDC justify its extra operations?",
        optionsAr: [
          "جدول صغير ثابت",
          "تقرير سنوي",
          "غياب طابع زمني فقط",
          "حذف صلب وترتيب كامل وحداثة دقائق مطلوبة",
        ],
        optionsEn: [
          "Small static table",
          "Annual report",
          "Merely missing timestamps",
          "Hard deletes, full order, minute freshness required",
        ],
        answer: 3,
        explanationAr: "CDC يُشترى بدقة وحذف وحداثة لا بالموضة.",
        explanationEn:
          "CDC is bought with accuracy, deletes, freshness—not fashion.",
      },
    ],
  },
  {
    slug: "data-modeling-star-schema-scd",
    titleAr:
      "نمذجة المستودع (Warehouse Modeling): مخطط نجمي (Star Schema) وأبعاد وحقائق وتاريخ (SCD)",
    titleEn:
      "Warehouse modeling: star schema, dimensions, facts, and history (SCD)",
    summaryAr:
      "تنمذج مستودع متجر سند مخططًا نجميًا: جدول حقائق مبيعات وأبعاد عميل ومنتج وتاريخ، بمفاتيح بديلة وحبيبية (Grain) معلنة، وتاريخ تغيير بطيء SCD2 لمدينة العميل، لتقارير سريعة صحيحة.",
    summaryEn:
      "You model the Sanad Store warehouse as a star schema: sales fact table with customer, product, and date dimensions, surrogate keys, declared grain, and SCD2 history for customer city—for fast, correct reporting.",
    duration: "95 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الدرس السابق: قواعد البيانات والتقاط التغيير (CDC): تحميل تزايدي وعلامات مائية (Watermarks) بلا فقد.",
      "SQL وتحويلات ونوافذ.",
    ],
    prerequisitesEn: [
      "Previous lesson: Databases and change data capture (CDC): incremental loading and watermarks without loss.",
      "SQL, transforms, and windows.",
    ],
    objectivesAr: [
      "تعريف حبيبية (Grain) جدول الحقائق قبل بنائه.",
      "بناء مخطط نجمي بحقائق وأبعاد ومفاتيح بديلة.",
      "التمييز بين مقياس قابل للجمع ووصف بعدي.",
      "تطبيق SCD نوع 1 و2 بحسب حاجة التاريخ.",
      "بناء بعد تاريخ (Date Dimension) للتقارير الزمنية.",
    ],
    objectivesEn: [
      "Declare fact-table grain before building it.",
      "Build a star schema with facts, dimensions, surrogate keys.",
      "Distinguish additive measures from dimensional attributes.",
      "Apply SCD Type 1 and 2 by history need.",
      "Build a date dimension for time reporting.",
    ],
    explanationAr: [
      "المخطط النجمي (Star Schema) ينظم المستودع حول جدول حقائق (Fact) في المنتصف: كل صف حدث قابل للقياس (بند طلب) بمقاييس رقمية (كمية ومبلغ) ومفاتيح لأبعاد (Dimensions) تصفه: عميل ومنتج وتاريخ ومتجر. سؤال العمل يصبح: مقياس مجمع بحسب أبعاد مرشحة.",
      "الحبيبية (Grain) معنى الصف الواحد: بند طلب أم طلب كامل أم يوم منتج؟ تُعلن قبل البناء وتلتزم؛ خلط الحبيبيات في جدول واحد يفسد كل مجموع. أغلب أخطاء المستودعات حبيبية غامضة لا SQL خاطئ.",
      "المفتاح البديل (Surrogate Key) معرف مستودع مولّد يفصل التاريخ عن مفتاح المصدر: العميل نفسه بمدينتين عبر الزمن صفان بعديان بمفتاحين بديلين ومفتاح عمل واحد. به يعمل SCD2.",
      "SCD (Slowly Changing Dimension): نوع 1 يكتب فوق القديم (تصحيح خطأ إملائي)، نوع 2 يضيف صفًا بتاريخ سريان (مدينة انتقل إليها العميل) حتى تُنسب مبيعات الماضي لمدينة الماضي. اختيار النوع قرار عمل: هل يعاد كتابة التاريخ أم يحفظ؟",
    ],
    explanationEn: [
      "A star schema organizes the warehouse around a central fact table: each row a measurable event (order item) with numeric measures (quantity, amount) and keys to dimensions describing it: customer, product, date, store. Business questions become: measure aggregated by filtered dimensions.",
      "Grain is what one row means: order item, whole order, or product-day? Declare it before building and hold it; mixing grains in one table corrupts every sum. Most warehouse errors are fuzzy grain, not wrong SQL.",
      "A surrogate key is a warehouse-generated identifier separating history from the source key: the same customer in two cities over time is two dimension rows with two surrogate keys and one business key. That enables SCD2.",
      "SCD: Type 1 overwrites (fixing a typo); Type 2 adds a row with effective dates (city the customer moved to) so past sales attribute to the past city. Choosing is a business decision: rewrite history or preserve it?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حقيقة واحدة وبعدان",
          en: "Start here: an easy example first—one fact, two dimensions",
        },
        paragraphs: {
          ar: [
            "جدول حقائق بسيط: تاريخ ومنتج ومبلغ. استعلام يجمع بحسب المنتج يوضح فكرة النجمة كلها.",
            "لاحظ: المقاييس أرقام تُجمع، والأبعاد أوصاف تُرشح وتُجمع بحسبها.",
          ],
          en: [
            "A simple fact table: date, product, amount. Aggregating by product shows the whole star idea.",
            "Notice: measures are numbers summed; dimensions are descriptions filtered and grouped by.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE fact_sales AS\nSELECT sale_date, product_id, SUM(amount) AS amount, SUM(qty) AS qty\nFROM order_items GROUP BY sale_date, product_id;\nSELECT product_id, SUM(amount) AS revenue\nFROM fact_sales GROUP BY product_id ORDER BY revenue DESC;",
          explanation: {
            ar: "(1-3) بناء حقيقة بحبيبية يوم ومنتج بمقاييس مجمعة. (4-5) سؤال عمل: إيراد كل منتج مرتبًا. النجمة تكبر بأبعاد عميل ومتجر دون تغيير الفكرة.",
            en: "(1-3) Build a fact at day-product grain with aggregated measures. (4-5) Business question: revenue per product ranked. The star grows with customer and store dimensions, same idea.",
          },
          expectedOutput:
            "product_id | revenue\nBK-1       | 12500.00\nPH-9       | 9800.50",
        },
        table: {
          title: {
            ar: "قرار: SCD نوع 1 أم 2 أم ثابت؟",
            en: "Decision: SCD Type 1, 2, or fixed?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصحيح خطأ إملائي بالاسم",
                "نوع 1 كتابة فوق",
                "لا تاريخ يستحق الحفظ",
              ],
              cellsEn: [
                "Fixing a name typo",
                "Type 1 overwrite",
                "No history worth keeping",
              ],
            },
            {
              cellsAr: [
                "انتقال مدينة يؤثر تقارير مناطق",
                "نوع 2 صف جديد",
                "الماضي ينسب لمدينته",
              ],
              cellsEn: [
                "City move affecting region reports",
                "Type 2 new row",
                "Past attributes to its city",
              ],
            },
            {
              cellsAr: [
                "تاريخ ميلاد العميل",
                "ثابت لا يتغير",
                "حقيقة لا تتبدل",
              ],
              cellsEn: [
                "Customer birth date",
                "Fixed, never changes",
                "An unchanging fact",
              ],
            },
            {
              cellsAr: [
                "شريحة عميل تسويقية متغيرة",
                "نوع 2 غالبًا",
                "تحليل الشريحة زمنيًا",
              ],
              cellsEn: [
                "Changing marketing segment",
                "Usually Type 2",
                "Segment analysis over time",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نجمة كاملة بمفاتيح بديلة وبعد تاريخ",
          en: "Full star with surrogate keys and date dimension",
        },
        paragraphs: {
          ar: [
            "أبعاد بمفاتيح بديلة، وحقيقة بند طلب تربطها، وبعد تاريخ بأعمدة سنة وشهر ويوم أسبوع جاهزة للتقارير بدل حسابها في كل استعلام.",
            "ربط الحقيقة بالأبعاد بمفاتيح صغيرة سريع، والأوصاف تعيش مرة واحدة في البعد لا مكررة في كل صف حقيقة.",
          ],
          en: [
            "Dimensions with surrogate keys, an order-item fact joining them, and a date dimension with year, month, weekday columns ready for reports instead of computing per query.",
            "Joining fact to dimensions on small keys is fast; descriptions live once in the dimension, not repeated per fact row.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE dim_date AS\nSELECT d AS date_key, EXTRACT(YEAR FROM d) AS year,\n  EXTRACT(MONTH FROM d) AS month, EXTRACT(ISODOW FROM d) AS weekday\nFROM generate_series(DATE '2026-01-01', DATE '2026-12-31', INTERVAL 1 DAY) t(d);\nSELECT dd.month, SUM(f.amount) AS revenue\nFROM fact_order_items f JOIN dim_date dd ON dd.date_key = f.sale_date\nGROUP BY dd.month ORDER BY dd.month;",
          explanation: {
            ar: "(1-4) بعد تاريخ مولّد بسلسلة أيام وأعمدة تقويمية جاهزة. (5-7) إيراد شهري بربط الحقيقة ببعد التاريخ وتجميع بحسب الشهر؛ سؤال تقويمي بلا دوال تاريخ متكررة.",
            en: "(1-4) Generated date dimension with ready calendar columns. (5-7) Monthly revenue joining fact to date dimension grouped by month; a calendar question with no repeated date functions.",
          },
          expectedOutput: "month | revenue\n12    | 48200.00",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: أعلن الحبيبية في جملة",
            en: "Rule: declare grain in one sentence",
          },
          body: {
            ar: "«صف واحد لكل بند طلب» جملة تحسم نصف قرارات النمذجة. إن عجزت عن جملة الحبيبية فالجدول غير جاهز للبناء.",
            en: "'One row per order item' settles half of modeling decisions. If you cannot state the grain sentence, the table is not ready to build.",
          },
        },
      },
      {
        title: {
          ar: "SCD2: مدينة العميل عبر الزمن",
          en: "SCD2: customer city over time",
        },
        paragraphs: {
          ar: [
            "عميل انتقل من القاهرة للإسكندرية في يونيو. صفان بعديان بسريان: مبيعات قبل يونيو تنسب للقاهرة وبعدها للإسكندرية، وتقرير المدينة عبر السنة صادق.",
            "علم الصف الحالي (is_current) وتاريخ نهاية مفتوح 9999-12-31 عادات تجعل الاستعلام الحالي بسيطًا.",
          ],
          en: [
            "A customer moved Cairo to Alexandria in June. Two dimension rows with effective dates: pre-June sales attribute to Cairo, later to Alexandria; the yearly city report stays truthful.",
            "An is_current flag and open end date 9999-12-31 are conventions making current queries simple.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT customer_key, customer_id, city, valid_from, valid_to, is_current\nFROM dim_customer WHERE customer_id = 77 ORDER BY valid_from;",
          explanation: {
            ar: "استعلام تاريخ عميل واحد: صف لكل مدينة بسريانها وعلم الحالي. الحقيقة ربطت بالمفتاح البديل المناسب زمن البيع فلا يعاد كتابة الماضي.",
            en: "One customer's history: a row per city with validity and current flag. Facts joined the surrogate key valid at sale time, so the past is never rewritten.",
          },
          expectedOutput:
            "customer_key | customer_id | city       | valid_from | valid_to   | is_current\n501          | 77          | Cairo      | 2025-01-01 | 2026-05-31 | false\n502          | 77          | Alexandria | 2026-06-01 | 9999-12-31 | true",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط حبيبيات في حقيقة",
          en: "Mistake: mixing grains in one fact",
        },
        body: {
          ar: "طلب وبند طلب معًا يضاعفان المجاميع؛ حبيبية واحدة معلنة لكل حقيقة.",
          en: "Order and order-item together double sums; one declared grain per fact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتابة فوق تاريخ يهم العمل",
          en: "Mistake: overwriting history the business needs",
        },
        body: {
          ar: "مدينة جديدة تمسح نسب الماضي؛ SCD2 عندما يعاد سؤال التاريخ.",
          en: "New city erases past attribution; SCD2 when history gets re-asked.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أوصاف مكررة في الحقيقة",
          en: "Mistake: descriptions repeated in the fact",
        },
        body: {
          ar: "اسم منتج في ملايين الصفوف ينتفخ ويتناقض؛ الوصف في البعد مرة واحدة.",
          en: "Product name in millions of rows bloats and contradicts; description lives once in the dimension.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نجمة متجر",
          en: "Exercise: store star",
        },
        prompt: {
          ar: "صمم نجمة مبيعات: حقيقة بحبيبية معلنة وثلاثة أبعاد ومقاييس، واكتب استعلام إيراد بحسب مدينة وشهر.",
          en: "Design a sales star: fact with declared grain, three dimensions, measures; write revenue by city and month query.",
        },
        requirements: {
          ar: ["جملة حبيبية مكتوبة.", "مفاتيح بديلة للأبعاد."],
          en: ["Written grain sentence.", "Surrogate keys for dimensions."],
        },
        hint: {
          ar: "ابدأ بسؤال العمل ثم الحبيبية ثم الأبعاد.",
          en: "Start from business question, then grain, then dimensions.",
        },
        solution: {
          language: "sql",
          code: "SELECT c.city, d.month, SUM(f.amount) AS revenue\nFROM fact_order_items f\nJOIN dim_customer c ON c.customer_key = f.customer_key\nJOIN dim_date d ON d.date_key = f.sale_date\nGROUP BY c.city, d.month ORDER BY d.month, revenue DESC;",
          explanation: {
            ar: "مقياس واحد وبعدان مرشحان: صيغة كل سؤال نجمي تقريبًا.",
            en: "One measure, two dimensions: the shape of nearly every star question.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: SCD2 عملي",
          en: "Exercise: hands-on SCD2",
        },
        prompt: {
          ar: "أدخل عميلًا بمدينة ثم حدّث مدينته بـSCD2 وأثبت أن مبيعات قبل التغيير ما زالت تنسب للقديمة.",
          en: "Insert a customer with a city, then SCD2-update the city and prove pre-change sales still attribute to the old one.",
        },
        requirements: {
          ar: ["صفان بسريان وعلم حالي.", "استعلام نسب قبل/بعد."],
          en: [
            "Two rows with validity and current flag.",
            "Before/after attribution query.",
          ],
        },
        hint: {
          ar: "أغلق valid_to للقديم وافتح صفًا جديدًا.",
          en: "Close old valid_to, open a new row.",
        },
        solution: {
          language: "sql",
          code: "UPDATE dim_customer SET valid_to = DATE '2026-05-31', is_current = false WHERE customer_id = 77 AND is_current;\nINSERT INTO dim_customer VALUES (502, 77, 'Alexandria', DATE '2026-06-01', DATE '9999-12-31', true);",
          explanation: {
            ar: "التاريخ محفوظ والحالي واضح بعلم واحد.",
            en: "History preserved, current clear via one flag.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحبيبية جملة واحدة قبل أي بناء.",
      "حقائق مقاييس وأبعاد أوصاف في نجمة.",
      "مفاتيح بديلة تفصل تاريخ المستودع عن المصدر.",
      "SCD1 تصحيح وSCD2 تاريخ محفوظ.",
      "بعد تاريخ جاهز يبسط كل تقرير زمني.",
    ],
    takeawaysEn: [
      "Grain is one sentence before any building.",
      "Facts hold measures, dimensions hold descriptions, in a star.",
      "Surrogate keys separate warehouse history from source.",
      "SCD1 corrects; SCD2 preserves history.",
      "A ready date dimension simplifies every time report.",
    ],
    glossary: [
      {
        term: "Star schema",
        termAr: "مخطط نجمي",
        definition: {
          ar: "حقيقة مركزية حولها أبعاد وصفية.",
          en: "Central fact surrounded by descriptive dimensions.",
        },
      },
      {
        term: "Grain",
        termAr: "حبيبية",
        definition: {
          ar: "معنى الصف الواحد في جدول الحقائق.",
          en: "What one fact row means.",
        },
      },
      {
        term: "Surrogate key",
        termAr: "مفتاح بديل",
        definition: {
          ar: "معرف مستودع مولّد مستقل عن المصدر.",
          en: "Warehouse-generated identifier independent of source.",
        },
      },
      {
        term: "SCD",
        termAr: "بعد بطيء التغير",
        definition: {
          ar: "معالجة تغير وصف البعد عبر الزمن.",
          en: "Handling dimension attribute change over time.",
        },
      },
      {
        term: "Measure",
        termAr: "مقياس",
        definition: {
          ar: "رقم قابل للتجميع في الحقيقة كالمبلغ.",
          en: "Aggregatable number in the fact, like amount.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: star schema\n-- Grain: one row per order item\nSELECT c.city, d.month, SUM(f.amount) AS revenue\nFROM fact_order_items f\nJOIN dim_customer c ON c.customer_key = f.customer_key\nJOIN dim_date d ON d.date_key = f.sale_date\nGROUP BY c.city, d.month ORDER BY d.month;",
    quiz: [
      {
        questionAr: "حقيقة فيها صفوف طلب وصفوف بنود طلب معًا. الخطر؟",
        questionEn: "A fact holds both order rows and order-item rows. Danger?",
        optionsAr: [
          "مجاميع مضاعفة لخلط الحبيبية",
          "بطء بسيط فقط",
          "أبعاد زائدة",
          "مفاتيح أطول",
        ],
        optionsEn: [
          "Doubled sums from mixed grain",
          "Only slight slowness",
          "Extra dimensions",
          "Longer keys",
        ],
        answer: 0,
        explanationAr: "خلط الحبيبيات يفسد كل مجموع لاحق.",
        explanationEn: "Mixed grain corrupts every later sum.",
      },
      {
        questionAr: "عميل انتقل مدينة وتقارير المناطق تاريخية. المعالجة؟",
        questionEn:
          "A customer moved city and region reports are historical. Handling?",
        optionsAr: [
          "كتابة فوق المدينة",
          "SCD2: صف جديد بسريان ومفتاح بديل",
          "حذف العميل",
          "تجاهل الانتقال",
        ],
        optionsEn: [
          "Overwrite the city",
          "SCD2: new row with validity and surrogate key",
          "Delete the customer",
          "Ignore the move",
        ],
        answer: 1,
        explanationAr: "الماضي يجب أن ينسب لمدينة الماضي.",
        explanationEn: "The past must attribute to the past city.",
      },
      {
        questionAr: "تصحيح خطأ إملائي في اسم عميل. النوع المناسب؟",
        questionEn: "Fixing a typo in a customer name. Fitting type?",
        optionsAr: [
          "SCD2 بصف تاريخي",
          "حقيقة جديدة",
          "SCD1 كتابة فوق",
          "بعد جديد",
        ],
        optionsEn: [
          "SCD2 historical row",
          "New fact",
          "SCD1 overwrite",
          "New dimension",
        ],
        answer: 2,
        explanationAr: "لا تاريخ يستحق الحفظ لخطأ إملائي.",
        explanationEn: "A typo has no history worth preserving.",
      },
      {
        questionAr: "لماذا مفتاح بديل بدل مفتاح المصدر في البعد؟",
        questionEn: "Why a surrogate key instead of source key in a dimension?",
        optionsAr: [
          "أجمل شكلًا",
          "يلغي الحبيبية",
          "يمنع الربط",
          "يفصل صفوف التاريخ لنفس الكيان عبر الزمن",
        ],
        optionsEn: [
          "Looks nicer",
          "Removes grain",
          "Prevents joins",
          "Separates history rows of the same entity over time",
        ],
        answer: 3,
        explanationAr: "كيان واحد وصفوف تاريخ عدة تحتاج مفاتيح مستودع مميزة.",
        explanationEn:
          "One entity with several history rows needs distinct warehouse keys.",
      },
    ],
  },
];
