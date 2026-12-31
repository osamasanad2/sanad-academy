import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "browser-email-artifacts",
    titleAr: "آثار المتصفح والبريد الإلكتروني (Browser & Email Artifacts)",
    titleEn: "Browser and Email Artifacts",
    summaryAr:
      "المتصفح ذاكرة حياة رقمية: تاريخ وتنزيلات وبحث وكوكيز وجلسات، والبريد رؤوس ومرفقات وسلاسل. تتعلم قواعد SQLite للمتصفحات، وتحليل رؤوس بريد ومرفقات بأمان، وحدود الخصوصية والتصريح، وتستعلم قاعدة تاريخ تدريبية بنفسك.",
    summaryEn:
      "The browser is a digital-life memory: history, downloads, searches, cookies, sessions; email holds headers, attachments, threads. Learn browser SQLite databases, safe email header/attachment analysis, privacy and authorization limits, and query a practice history database yourself.",
    duration: "80 دقيقة",
    source: "https://www.sqlite.org/",
    prerequisitesAr: [
      "آثار نظام وسجلات وحدود تفسير الأثر.",
      "فهم بريد ومتصفح يومي؛ قواعد البيانات من الصفر.",
    ],
    prerequisitesEn: [
      "System artifacts, logs, and interpretation limits.",
      "Everyday browser/email use; databases from zero.",
    ],
    objectivesAr: [
      "شرح آثار Chrome/Edge وFirefox: تاريخ وتنزيل وبحث وكوكيز.",
      "الاستعلام عن SQLite بأمان على نسخة قراءة فقط.",
      "قراءة رؤوس بريد: مرسل ومسار وأوقات ومعرفات رسائل.",
      "فحص مرفقات بأمان: بصمة ونوع حقيقي وبيئة معزولة.",
      "احترام حدود خصوصية وتصريح في بيانات اتصالات حساسة.",
    ],
    objectivesEn: [
      "Explain Chrome/Edge and Firefox artifacts: history, downloads, searches, cookies.",
      "Query SQLite safely on a read-only copy.",
      "Read email headers: sender, path, times, message IDs.",
      "Examine attachments safely: hash, true type, isolated environment.",
      "Respect privacy and authorization limits in sensitive communications data.",
    ],
    explanationAr: [
      "متصفحات Chromium كـChrome وEdge تخزن ملف المستخدم في قواعد SQLite (قاعدة بيانات ملف واحد خفيفة): History فيه urls للصفحات المزارة وvisits لكل زيارة وdownloads للتنزيلات بمصدرها وهدفها وأوقاتها، وCookies لجلسات ومواقع، وWeb Data لبحث وملء تلقائي أحيانًا. Firefox يستخدم places.sqlite للتاريخ والإشارات وdownloads ضمنه وكوكيز منفصلة. وضع التصفح الخاص يقلل الآثار المحلية ولا يمحو آثار شبكة ومزود وجهاز آخر. ملفات مقفلة أثناء عمل المتصفح؛ تعمل على نسخ من صورة أو جمع مصرح، قراءة فقط، لأن فتح SQLite قد يعدل ملفات WAL المرافقة.",
      "تاريخ المتصفح يثبت أن متصفحًا زار عنوانًا في وقت، لا أن شخصًا معينًا قرأ وفهم ووافق؛ إعادة توجيه وإعلانات وبرمجيات تفتح صفحات، ومزامنة حساب تنقل تاريخًا بين أجهزة. تنزيل مسجل بمصدر وهدف أقوى: ربط بملف على قرص وبصمته وPrefetch تشغيله يصنع قصة. بحث مسجل كلمات مفتاحية قد يكشف نية أو فضولًا أو بحثًا لغيره؛ سياق وتقاطع قبل أي استنتاج نفسي. وكوكيز وجلسات بيانات اعتماد حساسة: لا تستخدمها للدخول لحسابات، فذلك تجاوز تصريح وخصوصية حتى لو وجدتها في دليل مصرح بفحصه.",
      "البريد الإلكتروني: رأس الرسالة (Header) سطور وصفية تسبق المحتوى: From وTo وSubject وDate وMessage-ID فريد، وسطور Received تتراكم كل خادم مرت به الرسالة بأوقات، ونتائج مصادقة SPF وDKIM وDMARC تختبر انتحال نطاق المرسل. ملفات بريد محلية كـPST/OST في Outlook وMBOX في غيره تحوي رسائل ومرفقات وسلاسل. مرفق يفحص كبصمة ونوع حقيقي بتوقيع وبيئة معزولة، لا يفتح بنقر على محطتك. وبيانات اتصالات أشد حساسية قانونيًا وأخلاقيًا: نطاق تصريح ضيق، وصول بأقل قدر، وتقرير بما يلزم القضية فقط.",
    ],
    explanationEn: [
      "Chromium browsers like Chrome and Edge store profiles in SQLite databases (lightweight single-file databases): History holds urls for visited pages, visits per visit, downloads with source/target/times; Cookies for sessions/sites; Web Data for search/autofill sometimes. Firefox uses places.sqlite for history/bookmarks/downloads and separate cookies. Private browsing reduces local artifacts but does not erase network, provider, or other-device traces. Files lock while the browser runs; work on copies from an image or authorized collection, read-only, because opening SQLite may modify companion WAL files.",
      "Browser history proves a browser visited a URL at a time, not that a specific person read, understood, and agreed; redirects, ads, and software open pages, and account sync moves history between devices. A recorded download with source and target is stronger: linking to a disk file, its hash, and execution Prefetch makes a story. Recorded search keywords may reveal intent, curiosity, or searching for another; context and intersection before any psychological conclusion. Cookies and sessions are sensitive credentials: never use them to enter accounts — that exceeds authorization and privacy even if found in evidence you may examine.",
      "Email: the header is descriptive lines before content: From, To, Subject, Date, unique Message-ID, Received lines accumulating per server traversed with times, and SPF/DKIM/DMARC authentication results testing sender-domain spoofing. Local mail files like Outlook PST/OST and MBOX elsewhere hold messages, attachments, threads. An attachment is examined by hash, true signature type, and isolated environment, never double-clicked on your workstation. Communications data is legally and ethically most sensitive: narrow authorization scope, least access, report only what the case needs.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: استعلم تاريخ متصفح تدريبي",
          en: "From zero: query a practice browser history",
        },
        paragraphs: {
          ar: [
            "مثال حقيقي: أنشأنا قاعدة SQLite تدريبية بجدول urls وصفين، واستعلمنا مرتبًا بعدد الزيارات. (1) إنشاء جدول. (2) إدخال صفوف تعليمية. (3) استعلام SELECT. غيّر عدد زيارات ولاحظ الترتيب. على نسخة History حقيقية مصرحة الاستعلام نفسه مع أعمدة أوقات وتنزيلات، قراءة فقط وعلى نسخة لا أصل.",
            "أوقات Chrome بصيغة WebKit منذ 1601 بالميكروثانية، وFirefox Unix بالميكروثانية غالبًا؛ أدوات تحليل كـAutopsy وحدة متصفح وHindsight تحولها لتواريخ مقروءة. وثّق تحويلك ومنطقتك الزمنية دائمًا.",
          ],
          en: [
            "A real example: we created a practice SQLite database with a urls table and two rows, queried ordered by visit count. (1) Create table. (2) Insert teaching rows. (3) SELECT query. Change a visit count and watch ordering. On a real authorized History copy the same query with time/download columns, read-only on a copy, never the original.",
            "Chrome times are WebKit format since 1601 in microseconds, Firefox usually Unix microseconds; analysis tools like Autopsy's browser module and Hindsight convert to readable dates. Always document your conversion and time zone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قاعدة تاريخ متصفح تدريبية واستعلامها\nimport sqlite3\ncon=sqlite3.connect('History.db'); c=con.cursor()\nc.execute('CREATE TABLE IF NOT EXISTS urls(url TEXT,title TEXT,visit_count INT)')\nfor r in c.execute('SELECT url,visit_count FROM urls ORDER BY visit_count DESC'):\n    print(r)\ncon.close()",
          explanation: {
            ar: "استعلام بسيط يرتب الصفحات بالأكثر زيارة؛ في قضية ترشح بوقت ونطاق وكلمة وتنزيل وتربط بملفات قرص. نسخة قراءة فقط تحمي الأصل من تعديل WAL.",
            en: "A simple query orders pages by most visited; in a case you filter by time, domain, keyword, download and link to disk files. A read-only copy protects the original from WAL modification.",
          },
          expectedOutput:
            "('https://example.org/report', 3)\n('https://example.invalid/drop', 1)",
        },
      },
      {
        title: {
          ar: "بريد: رأس يروي مسارًا ومرفق يفحص بأمان",
          en: "Email: headers tell a path, attachments examined safely",
        },
        paragraphs: {
          ar: [
            "اقرأ Received من الأسفل للأعلى زمنيًا غالبًا: كل خادم يضيف سطرًا فوق السابق، فالأعلى أحدث. قارن Date المرسل بأوقات الخوادم؛ اختلاف كبير سؤال. نتائج SPF/DKIM/DMARC فاشلة مع ادعاء نطاق رسمي إشارة انتحال تستحق تحقيقًا، ونجاحها لا يثبت صدق المحتوى ولا هوية كاتب بشري بعينه. Message-ID يربط سلسلة ونسخًا عبر صناديق.",
            "مرفق: بصمة أولًا، توقيع نوع حقيقي، حجم واسم، فحص بيئة معزولة وأدوات عرض آمنة، ولا تشغيل تنفيذي ولا تفعيل ماكرو مستند. اسم مرفق مضلل بامتداد مزدوج أو أيقونة مستند حيلة قديمة يكشفها التوقيع كما تعلمت.",
          ],
          en: [
            "Read Received bottom-to-top chronologically usually: each server prepends a line, so top is newest. Compare sender Date with server times; large divergence is a question. Failed SPF/DKIM/DMARC with an official-domain claim signals spoofing worth investigating; passing does not prove content truth or a specific human author. Message-ID links threads and copies across mailboxes.",
            "Attachment: hash first, true-type signature, size and name, isolated-environment examination with safe viewers, never run executables or enable document macros. Misleading double-extension or document-icon names are old tricks signatures expose, as you learned.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أثر اتصال وسؤاله وحدّه",
            en: "Decision: communication artifact, question, limit",
          },
          headers: {
            ar: ["الأثر", "يجيب", "حدّه"],
            en: ["Artifact", "Answers", "Limit"],
          },
          rows: [
            {
              cellsAr: [
                "تاريخ متصفح",
                "زار المتصفح عنوانًا متى؟",
                "لا يثبت قارئًا بعينه أو فهمًا",
              ],
              cellsEn: [
                "Browser history",
                "Browser visited URL when?",
                "Does not prove specific reader/understanding",
              ],
            },
            {
              cellsAr: [
                "تنزيل مسجل",
                "من أين نزل ملف وإلى أين؟",
                "ربط بملف وبصمة وتشغيل يقويه",
              ],
              cellsEn: [
                "Recorded download",
                "Downloaded from where to where?",
                "Link file/hash/execution to strengthen",
              ],
            },
            {
              cellsAr: [
                "رأس بريد Received",
                "مسار رسالة وأوقات خوادم؟",
                "رؤوس قد تزور جزئيًا؛ مصادقة وتقاطع",
              ],
              cellsEn: [
                "Email Received headers",
                "Message path and server times?",
                "Headers partly forgeable; authenticate/intersect",
              ],
            },
            {
              cellsAr: [
                "كوكيز/جلسة",
                "وجود جلسة موقع؟",
                "بيانات اعتماد لا تستخدم للدخول أبدًا",
              ],
              cellsEn: [
                "Cookies/session",
                "Site session existed?",
                "Credentials never to be used for entry",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خصوصية وتصريح: أشد البيانات حساسية",
          en: "Privacy and authorization: most sensitive data",
        },
        paragraphs: {
          ar: [
            "تاريخ وبريد يكشفان صحة وعلاقات ومعتقدات وسياسة بلا قصد القضية. نطاق تصريحك يحدد حسابات وفترات وموضوعات؛ ما خرج عنه لا تقرأه ولا تذكره. وصول بأقل قدر: رشّح بوقت ومرسل ونطاق قبل فتح محتوى، وسجل كل وصول. تقريرك يلخص ما يلزم إثباته لا يعيد نشر حياة شخص.",
            "مزامنة سحابية وحسابات مشتركة وأجهزة عائلية تعقد نسبة فعل لشخص؛ اذكر بدائل النسبة صراحة واطلب تقاطعًا: جهاز، جلسة نظام، كاميرا، سجل مزود بتصريح مختص. المحقق الأمين يحمي بريئًا محتملًا بقدر ما يكشف مذنبًا.",
          ],
          en: [
            "History and email reveal health, relationships, beliefs, and politics beyond case intent. Your authorization scope defines accounts, periods, and topics; what falls outside you neither read nor mention. Least access: filter by time, sender, and domain before opening content, and log every access. Your report summarizes what must be proven, not republishes a person's life.",
            "Cloud sync, shared accounts, and family devices complicate attributing an act to a person; state attribution alternatives explicitly and seek intersection: device, OS session, CCTV, provider records via competent authorization. An honest investigator protects a possible innocent as much as exposes a guilty party.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تحويل وقت Chrome WebKit لوقت مقروء (مثال حسابي)\nimport datetime\nwebkit=13348540800000000  # ميكروثانية منذ 1601، قيمة تعليمية\nunix=webkit/1_000_000-11644473600\nprint(datetime.datetime.fromtimestamp(unix,datetime.timezone.utc).isoformat())",
          explanation: {
            ar: "طرح فرق حقبة 1601 إلى 1970 يحول وقت Chrome؛ أدوات التحليل تفعله، وفهمك يمنع خطأ قرن كامل في خط زمني.",
            en: "Subtracting the 1601-to-1970 epoch difference converts Chrome time; tools do it, and your understanding prevents a whole-century timeline error.",
          },
          expectedOutput: "2024-01-01T00:00:00+00:00",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان وخصوصية: جلسة وجدتها ليست إذن دخول",
            en: "Safety/privacy: a found session is not entry permission",
          },
          body: {
            ar: "كوكيز أو رمز جلسة في دليل مصرح بفحصه لا يجيز دخول حساب صاحبه. افحص وجوده وسياقه ضمن نطاقك، ولا تستخدمه أبدًا للوصول لخدمة.",
            en: "A cookie or session token in evidence you may examine does not authorize entering its owner's account. Examine its existence/context within scope; never use it to access a service.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فتح SQLite الأصلي فيعدل WAL وآثارًا",
          en: "Mistake: opening original SQLite, modifying WAL/artifacts",
        },
        body: {
          ar: "نسخة قراءة فقط من صورة دائمًا، وبصمة قبل وبعد عند الحاجة.",
          en: "Read-only copy from image always, hash before/after when needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تاريخ متصفح يساوي شخصًا قرأ ووافق",
          en: "Mistake: browser history equals a person read and agreed",
        },
        body: {
          ar: "إعادة توجيه ومزامنة ومشاركة بدائل. نسبة فعل تحتاج تقاطعًا.",
          en: "Redirects, sync, and sharing are alternatives. Attribution needs intersection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فتح مرفق بريد على محطة التحليل",
          en: "Mistake: opening email attachment on analysis workstation",
        },
        body: {
          ar: "بصمة وتوقيع وبيئة معزولة وعرض آمن، لا تشغيل ولا ماكرو.",
          en: "Hash, signature, isolated environment, safe viewing; no execution or macros.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استعلام تاريخ تدريبي مرشح",
          en: "Exercise: filtered practice history query",
        },
        prompt: {
          ar: "أنشئ قاعدة urls تدريبية بعشرة صفوف تعليمية، واستعلم عن نطاق معين مرتبًا بالزيارات، ووثق استعلامك وحدود تفسير النتيجة.",
          en: "Create a practice urls database with ten teaching rows, query a specific domain ordered by visits, document your query and interpretation limits.",
        },
        requirements: {
          ar: [
            "استعلام SELECT مرشح ومرتب منفذ فعليًا.",
            "حد تفسير: زيارة متصفح لا قارئ بعينه.",
          ],
          en: [
            "Filtered ordered SELECT actually executed.",
            "Interpretation limit: browser visit, not specific reader.",
          ],
        },
        hint: {
          ar: "WHERE url LIKE مع ORDER BY visit_count DESC بداية كافية.",
          en: "WHERE url LIKE with ORDER BY visit_count DESC is a sufficient start.",
        },
        solution: {
          language: "python",
          code: "import sqlite3\ncon=sqlite3.connect('practice.db')\nfor r in con.execute(\"SELECT url,visit_count FROM urls WHERE url LIKE '%example%' ORDER BY visit_count DESC\"):\n    print(r)",
          explanation: {
            ar: "ترشيح موثق قابل لإعادة الإنتاج؛ في قضية تضيف وقتًا وتنزيلات وربط ملفات.",
            en: "Documented reproducible filtering; in a case add time, downloads, and file linkage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة رأس بريد تعليمي",
          en: "Exercise: reading a teaching email header",
        },
        prompt: {
          ar: "اكتب رأس بريد تعليميًا من إنشائك بسطور From وDate وMessage-ID وReceived وSPF، وحلل مساره وحدود إثباته.",
          en: "Write a teaching email header you create with From, Date, Message-ID, Received, and SPF lines; analyze its path and proof limits.",
        },
        requirements: {
          ar: [
            "مسار خوادم مرتب زمنيًا من Received.",
            "حد مصادقة: نطاق لا صدق محتوى ولا كاتب بعينه.",
          ],
          en: [
            "Server path ordered chronologically from Received.",
            "Authentication limit: domain, not content truth or specific author.",
          ],
        },
        hint: {
          ar: "Received يقرأ أسفل لأعلى زمنيًا؛ الأعلى أحدث خادم.",
          en: "Received reads bottom-to-top chronologically; top is newest server.",
        },
        solution: {
          language: "bash",
          code: "cat > header.txt <<'EOF'\nReceived: by mx.example.org 09:05\nReceived: by mail.sender.example 09:04\nFrom: sender@example.com\nMessage-ID: <abc123@example.com>\nSPF: pass\nEOF\ncat header.txt",
          explanation: {
            ar: "رأس مرتب يكشف مسارًا ووقتًا؛ مصادقة نطاق لا تثبت صدق رسالة.",
            en: "An ordered header reveals path and time; domain authentication does not prove message truth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متصفحات SQLite: تاريخ وتنزيلات وكوكيز على نسخ قراءة فقط.",
      "زيارة متصفح لا تساوي قارئًا بعينه؛ تنزيل مربوط بملف أقوى.",
      "رأس بريد مسار ومصادقة نطاق، لا صدق محتوى.",
      "مرفق ببصمة وتوقيع وبيئة معزولة لا نقر مباشر.",
      "خصوصية وتصريح ضيق ووصول بأقل قدر في الاتصالات.",
    ],
    takeawaysEn: [
      "Browser SQLite: history, downloads, cookies on read-only copies.",
      "A browser visit is not a specific reader; download linked to file is stronger.",
      "Email headers show path and domain authentication, not content truth.",
      "Attachments by hash, signature, isolation — never direct clicking.",
      "Narrow authorization and least access for communications.",
    ],
    glossary: [
      {
        term: "SQLite",
        termAr: "قاعدة SQLite",
        definition: {
          ar: "قاعدة بيانات ملف واحد تخزن آثار متصفحات كثيرة.",
          en: "Single-file database storing many browser artifacts.",
        },
      },
      {
        term: "Download Record",
        termAr: "سجل التنزيل",
        definition: {
          ar: "مصدر ملف منزّل وهدفه ووقته في تاريخ متصفح.",
          en: "Downloaded file source, target, and time in browser history.",
        },
      },
      {
        term: "Email Header",
        termAr: "رأس البريد",
        definition: {
          ar: "سطور وصفية بمرسل ومسار وأوقات ومعرف رسالة.",
          en: "Descriptive lines with sender, path, times, message ID.",
        },
      },
      {
        term: "SPF/DKIM/DMARC",
        termAr: "مصادقة بريد",
        definition: {
          ar: "فحوص تختبر انتحال نطاق مرسل رسالة.",
          en: "Checks testing sender-domain spoofing.",
        },
      },
      {
        term: "Session Cookie",
        termAr: "كوكي جلسة",
        definition: {
          ar: "بيانات اعتماد جلسة موقع حساسة لا تستخدم للدخول.",
          en: "Sensitive site-session credential never to use for entry.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# استعلام تاريخ تدريبي\n# SELECT url, visit_count FROM urls ORDER BY visit_count DESC\nprint('read-only copy, documented query, stated limits')",
    quiz: [
      {
        questionAr:
          "تاريخ متصفح يظهر زيارة موقع حساس 23:00. أقوى استنتاج سليم؟",
        questionEn:
          "History shows sensitive site visit 23:00. Strongest sound conclusion?",
        optionsAr: [
          "صاحب الجهاز قرأ ووافق على كل محتوى الموقع",
          "المتصفح زار العنوان حينها؛ القارئ والنية يحتاجان تقاطعًا",
          "الموقع اخترق الجهاز حتمًا بمجرد الزيارة المسجلة",
          "المستخدم حذف تاريخه عمدًا لأن الزيارة ليلية",
        ],
        optionsEn: [
          "Owner read and agreed with all site content",
          "Browser visited URL then; reader and intent need intersection",
          "Site certainly hacked the machine by the recorded visit",
          "User deliberately deleted history because visit was nightly",
        ],
        answer: 1,
        explanationAr:
          "زيارة متصفح واقعة تقنية؛ نسبة لشخص وفهم ونية أسئلة متقاطعة.",
        explanationEn:
          "A browser visit is a technical fact; person attribution, understanding, intent are intersecting questions.",
      },
      {
        questionAr: "وجدت كوكي جلسة بريد في صورة مصرح بفحصها. التصرف؟",
        questionEn:
          "Found an email session cookie in an image you may examine. Action?",
        optionsAr: [
          "استخدامه سريعًا لقراءة بريد حديث ثم الخروج",
          "مشاركته مع فريقك ليدخل كل منهم ويتحقق",
          "توثيق وجوده ضمن نطاقك دون استخدامه للدخول أبدًا",
          "حذفه من الصورة حتى لا يغري أي محقق لاحق",
        ],
        optionsEn: [
          "Use it quickly to read recent mail then exit",
          "Share with your team so each can enter and verify",
          "Document its existence within scope, never use it to enter",
          "Delete it from image so no later investigator is tempted",
        ],
        answer: 2,
        explanationAr:
          "فحص دليل لا يجيز انتحال جلسة صاحب حساب؛ حدود تصريح وخصوصية صلبة.",
        explanationEn:
          "Examining evidence does not authorize impersonating an account session; authorization/privacy limits are hard.",
      },
      {
        questionAr: "مرفق اسمه invoice.pdf وتوقيعه تنفيذي MZ. التعامل؟",
        questionEn:
          "Attachment invoice.pdf, signature executable MZ. Handling?",
        optionsAr: [
          "بصمة وتوثيق تنكر وفحص معزول، لا تشغيل ولا فتح مباشر",
          "فتحه بقارئ PDF لأنه يحمل امتداد مستند آمن",
          "تشغيله لمعرفة وظيفته ثم إغلاقه بسرعة",
          "إعادة تسميته تنفيذيًا وإرساله لصاحبه للتجربة",
        ],
        optionsEn: [
          "Hash, document disguise, isolated examination; no execution/direct open",
          "Open in PDF reader; document extension means safe",
          "Run it to learn its function, close quickly",
          "Rename executable and send to owner to try",
        ],
        answer: 0,
        explanationAr:
          "التوقيع يتغلب على الاسم؛ محتوى تنفيذي متنكر يعامل كخطر معزول.",
        explanationEn:
          "Signature beats name; disguised executable content is treated as isolated danger.",
      },
      {
        questionAr: "لماذا نسخة SQLite قراءة فقط لا فتح الأصل؟",
        questionEn: "Why read-only SQLite copy, not opening original?",
        optionsAr: [
          "SQLite لا يفتح إلا بنسخة في كل أنظمة العالم في كل الحالات ودون أي استثناء أو سياق",
          "الأصل لا يحتوي بيانات قبل نسخه أول مرة",
          "الفتح قد يعدل WAL وآثارًا ويغير الدليل",
          "القراءة فقط تجعل الاستعلام أسرع دائمًا حتمًا",
        ],
        optionsEn: [
          "SQLite only opens copies on every system worldwide in every case, without any exception or context",
          "Original holds no data before first copying",
          "Opening may modify WAL/artifacts and alter evidence",
          "Read-only always makes queries faster necessarily",
        ],
        answer: 2,
        explanationAr:
          "حماية سلامة أصل قاعدة وملفاتها المرافقة قاعدة كل تحليل.",
        explanationEn:
          "Protecting database original and companion files is every analysis's rule.",
      },
    ],
  },
  {
    slug: "memory-forensics-volatility",
    titleAr: "جنائيات الذاكرة (Memory Forensics) بأداة Volatility 3",
    titleEn: "Memory Forensics with Volatility 3",
    summaryAr:
      "الذاكرة الحية تحمل ما لا يحمله القرص: عمليات عاملة واتصالات مفتوحة ومفاتيح تشفير وكود لا ملف له. تتعلم التقاط RAM بأمان، وتحليلها بـVolatility 3: عمليات وشبكة وملفات وحقن كود، وحدود التفسير والتحقق المتقاطع.",
    summaryEn:
      "Live memory holds what disk does not: running processes, open connections, encryption keys, fileless code. Learn safe RAM capture and Volatility 3 analysis: processes, network, files, code injection, with interpretation limits and cross-validation.",
    duration: "90 دقيقة",
    source: "https://volatility3.readthedocs.io/",
    prerequisitesAr: [
      "ترتيب تطاير: RAM أول ما يجمع من جهاز عامل.",
      "آثار نظام وسجلات لتقاطع نتائج الذاكرة معها.",
    ],
    prerequisitesEn: [
      "Order of volatility: RAM is collected first from a running machine.",
      "System artifacts and logs to intersect memory findings with.",
    ],
    objectivesAr: [
      "شرح ما تحمله RAM ولا يحمله قرص ومتى يستحق الالتقاط.",
      "التقاط ذاكرة بأدوات موثقة وبصمة وسلسلة حيازة.",
      "تحليل Volatility 3: pslist وpstree وnetscan وmalfind.",
      "كشف عملية مخفية وحقن كود بمقارنة قوائم ومسح.",
      "تقاطع نتائج ذاكرة مع قرص وسجلات وشبكة بحدود صريحة.",
    ],
    objectivesEn: [
      "Explain what RAM holds that disk does not, and when capture is worth it.",
      "Capture memory with documented tools, hash, and custody.",
      "Analyze with Volatility 3: pslist, pstree, netscan, malfind.",
      "Detect hidden processes and code injection by list-vs-scan comparison.",
      "Intersect memory findings with disk, logs, and network, limits explicit.",
    ],
    explanationAr: [
      "ذاكرة الوصول العشوائي (RAM) مسرح الجريمة الحي: عمليات عاملة الآن بعلاقات أب وابن، اتصالات شبكة مفتوحة بعناوين ومنافذ، ملفات مفتوحة، مفاتيح تشفير قرص أو محادثة، كلمات مرور وسلاسل نصية، وكود خبيث لا ملف له على قرص (Fileless Malware: يعمل في ذاكرة فقط). إطفاء الجهاز يمحو المسرح كله؛ لهذا RAM أول التطاير. لكن الالتقاط نفسه يغير ذاكرة قليلًا بأداته؛ نوثق الأداة والإصدار والوقت والأثر المتوقع بصدق، فشفافية أفضل من كمال مدعى.",
      "التقاط ذاكرة Windows بأدوات مثل FTK Imager Capture Memory أو DumpIt أو WinPmem، وLinux بـLiME أو AVML، على وسيط خارجي مصرح مع بصمة فورية وسجل حيازة. صورة ذاكرة بحجم RAM تقريبًا، فتحسب مساحة ووقتًا قبل البدء. جهاز مشفر يعمل: ذاكرة قد تحمل مفتاحًا يفتح قرصًا، فقيمة الالتقاط مضاعفة وحساسيته مضاعفة؛ حماية مشددة ووصول بأقل قدر.",
      "Volatility 3 إطار تحليل ذاكرة مفتوح: يتعرف نظام التشغيل وبنيته من الصورة، وإضافات (Plugins) تجيب أسئلة: windows.pslist قائمة عمليات، pstree شجرتها بعلاقات أب، psscan مسح يجد مخفية من القائمة، netscan اتصالات ومنافذ، malfind مناطق كود مشبوهة محقونة، dlllist مكتبات عملية، cmdline أوامر تشغيلها، وfilescan ملفات في ذاكرة. منهجك: قارن قائمة بمسح لاكتشاف إخفاء، واربط عملية باتصال وملف وأب غريب، ثم تقاطع مع قرص وسجلات. عملية باسم نظامي في مجلد غريب وبلا أب منطقي وباتصال خارجي قصة تستحق تعميقًا، لا إدانة فورية.",
    ],
    explanationEn: [
      "RAM is the live crime scene: currently running processes with parent-child relations, open network connections with addresses/ports, open files, disk or chat encryption keys, passwords and strings, and fileless malware running only in memory. Power-off erases the whole scene; hence RAM is first in volatility. But capture itself slightly changes memory via its tool; document tool, version, time, and expected impact honestly — transparency beats claimed perfection.",
      "Capture Windows memory with tools like FTK Imager Capture Memory, DumpIt, or WinPmem; Linux with LiME or AVML; to authorized external media with immediate hash and custody log. A memory image is roughly RAM size, so calculate space and time first. On a running encrypted machine, memory may hold a key unlocking the disk: double value, double sensitivity; strict protection and least access.",
      "Volatility 3 is an open memory-analysis framework: it identifies OS and structure from the image, and plugins answer questions: windows.pslist process list, pstree parent tree, psscan scanning for list-hidden processes, netscan connections/ports, malfind suspicious injected code regions, dlllist process libraries, cmdline launch commands, filescan files in memory. Method: compare list vs scan to detect hiding, link process to connection/file/strange parent, then intersect with disk and logs. A system-named process in a strange folder, illogical parent, external connection is a story worth deepening, not instant guilt.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سلاسل نصية في عينة ثنائية",
          en: "From zero: strings in a binary sample",
        },
        paragraphs: {
          ar: [
            "قبل Volatility كامل، فكرة أساسية: ذاكرة وملفات ثنائية تحمل سلاسل نصية مقروءة وسط بايتات. مثال حقيقي: عينة تدريبية زرعنا فيها عنوانًا ومسار ملف، وأداة strings أخرجتهما حرفيًا. (1) إنشاء عينة. (2) strings. (3) تفسير حذر: سلسلة عنوان إشارة بحث لا إثبات اتصال. جرّب على ملفاتك التدريبية فقط.",
            "في صورة ذاكرة حقيقية strings بداية خشنة فقط؛ Volatility يعطي بنية وسياق عملية واتصال، وهو الفرق بين كلمات متناثرة وقصة مترابطة.",
          ],
          en: [
            "Before full Volatility, a core idea: memory and binary files hold readable text strings amid bytes. Real example: a practice sample with a planted URL and file path; the strings tool extracted them literally. (1) Create sample. (2) strings. (3) Cautious interpretation: a URL string is a lead, not proof of connection. Practice only on your own files.",
            "On a real memory image strings is only a rough start; Volatility gives structure and process/connection context — the difference between scattered words and a connected story.",
          ],
        },
        code: {
          language: "bash",
          snippet: "# سلاسل نصية من عينة ثنائية تدريبية\nstrings sample.bin",
          explanation: {
            ar: "أخرجت الأداة العنوان ومسار الملف المزروعين؛ في تحقيق حقيقي تربط السلسلة بعملية واتصال وسجل قبل أي استنتاج، فالنص وحده لا يثبت فعلًا.",
            en: "The tool extracted the planted URL and file path; in a real investigation link the string to process, connection, and log before concluding — text alone proves no act.",
          },
          expectedOutput:
            "http://example.invalid/beacon\nC:\\Users\\analyst\\secret.docx",
        },
      },
      {
        title: {
          ar: "منهج Volatility: قائمة ومسح وتقاطع",
          en: "Volatility method: list, scan, intersect",
        },
        paragraphs: {
          ar: [
            "ابدأ بتعريف الصورة ونظامها، ثم pslist وpstree لرسم العمليات وآبائها، وpsscan لمقارنة مخفي، وnetscan لاتصالات كل عملية، وcmdline لأوامر تشغيل غريبة، وmalfind لحقن مشبوه في عمليات شرعية. كل نتيجة مشبوهة تسأل: هل لها ملف قرص وبصمة وتوقيع؟ هل سجل حدث يدعم؟ هل اتصال شبكة مسجل خارجيًا؟ تقاطع ثلاثي يبني ثقة، ونتيجة أداة منفردة بداية فقط.",
            "أسماء عمليات نظامية متنكرة حيلة شائعة: svchost.exe الحقيقي أبوه services.exe ومساره System32؛ نسخة في مجلد مستخدم بأب غريب واتصال خارجي تناقض يستحق تعميقًا. احفظ جداول إضافاتك CSV مبصومة مع أوامرها وإصدار Volatility ورموز نظامها.",
          ],
          en: [
            "Start by identifying image and OS, then pslist/pstree to map processes and parents, psscan to compare hidden, netscan for each process's connections, cmdline for strange launch commands, malfind for suspicious injection into legitimate processes. Each suspicious finding asks: disk file with hash/signature? Supporting event log? Externally recorded network connection? Triple intersection builds confidence; a lone tool result is only a start.",
            "Disguised system process names are a common trick: real svchost.exe has parent services.exe and System32 path; a copy in a user folder with strange parent and external connection is a contradiction worth deepening. Save plugin tables as hashed CSV with commands, Volatility version, and OS symbols.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سؤال ذاكرة وإضافة Volatility",
            en: "Decision: memory question and Volatility plugin",
          },
          headers: {
            ar: ["السؤال", "الإضافة", "تقاطع يقويه"],
            en: ["Question", "Plugin", "Strengthening intersection"],
          },
          rows: [
            {
              cellsAr: [
                "ما العمليات وآباؤها؟",
                "pslist + pstree",
                "مسار ملف وتوقيع وPrefetch",
              ],
              cellsEn: [
                "Processes and parents?",
                "pslist + pstree",
                "File path, signature, Prefetch",
              ],
            },
            {
              cellsAr: [
                "عملية مخفية من القائمة؟",
                "psscan مقارنة pslist",
                "اتصال وملف وسجل حدث",
              ],
              cellsEn: [
                "Process hidden from list?",
                "psscan vs pslist",
                "Connection, file, event log",
              ],
            },
            {
              cellsAr: [
                "اتصالات مفتوحة لمن؟",
                "netscan",
                "pcap وسجلات مزود وجدار ناري",
              ],
              cellsEn: [
                "Open connections to whom?",
                "netscan",
                "pcap, provider/firewall logs",
              ],
            },
            {
              cellsAr: [
                "حقن كود في عملية شرعية؟",
                "malfind",
                "مكتبات dlllist وسلاسل وشبكة",
              ],
              cellsEn: [
                "Code injected in legitimate process?",
                "malfind",
                "dlllist libraries, strings, network",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود ذاكرة وحساسية مفاتيح",
          en: "Memory limits and key sensitivity",
        },
        paragraphs: {
          ar: [
            "صورة ذاكرة لقطة لحظة؛ عملية انتهت قبل الالتقاط قد تبقى بقاياها جزئيًا أو تختفي، واتصال أغلق لا يظهر مفتوحًا. غياب في ذاكرة لا ينفي حدثًا سابقًا؛ سجلات وقرص وشبكة تكمل الزمن. ورموز نظام غير مطابقة قد تفسد تحليلًا أو تمنعه؛ وثّق إصدار نظام ورموزك ومصدرها.",
            "ذاكرة تحمل أسرارًا حية: مفاتيح وكلمات مرور ومحادثات. عامل صورتها كأشد الأدلة حساسية: تشفير تخزين، صلاحيات ضيقة، لا نسخ سحابية شخصية، وتقرير بما يلزم فقط دون نشر سر لا يخدم القضية. قوة الذاكرة مسؤوليتها.",
          ],
          en: [
            "A memory image is a moment snapshot; a process ended before capture may remain partially or vanish, and a closed connection will not show open. Memory absence does not deny a prior event; logs, disk, and network complete the timeline. Mismatched OS symbols can corrupt or block analysis; document OS version, symbols, and their source.",
            "Memory holds live secrets: keys, passwords, chats. Treat its image as most sensitive evidence: encrypted storage, narrow permissions, no personal cloud copies, report only what is needed without publishing secrets irrelevant to the case. Memory's power is its responsibility.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحليل Volatility 3 على صورة مصرحة (أمثلة أوامر)\n# vol -f memory.raw windows.pslist\n# vol -f memory.raw windows.pstree\n# vol -f memory.raw windows.netscan\n# vol -f memory.raw windows.malfind\n echo 'hash image first; save plugin CSVs with version + commands'",
          explanation: {
            ar: "أوامر معلقة لأنها تحتاج صورة ذاكرة مصرحة ورموز نظام مطابقة؛ الترتيب منهجي: عمليات، شجرة، شبكة، حقن، ثم تقاطع قرص وسجلات.",
            en: "Commands commented: they need an authorized memory image and matching OS symbols; order is methodical: processes, tree, network, injection, then disk/log intersection.",
          },
          expectedOutput:
            "hash image first; save plugin CSVs with version + commands",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: صورة ذاكرة قد تحمل مفاتيح حية",
            en: "Safety: a memory image may hold live keys",
          },
          body: {
            ar: "شفر تخزينها وضيّق صلاحياتها ولا تنسخها لخدمات شخصية. تسرب صورة ذاكرة قد يسرب مفاتيح وكلمات مرور ومحادثات دفعة واحدة.",
            en: "Encrypt its storage, narrow permissions, never copy to personal services. Leaking a memory image can leak keys, passwords, and chats at once.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطفاء جهاز مشفر عامل قبل قرار ذاكرة",
          en: "Mistake: powering off running encrypted machine before memory decision",
        },
        body: {
          ar: "مفتاح وجلسة وعمليات تموت بالإطفاء. قرار تطاير موثق أولًا.",
          en: "Key, session, and processes die at power-off. Documented volatility decision first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عملية باسم نظامي تساوي شرعية",
          en: "Mistake: system-named process equals legitimate",
        },
        body: {
          ar: "مسار وأب واتصال وتوقيع يميزون متنكرًا. قارن بنية لا اسمًا.",
          en: "Path, parent, connection, and signature expose disguise. Compare structure, not name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نتيجة malfind وحدها إدانة حقن خبيث",
          en: "Mistake: malfind result alone proves malicious injection",
        },
        body: {
          ar: "مناطق شرعية قد تعلّم؛ مكتبات وسلاسل وشبكة وقرص تتقاطع قبل حكم.",
          en: "Legitimate regions can flag; libraries, strings, network, and disk intersect before verdict.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة التقاط ذاكرة",
          en: "Exercise: memory capture plan",
        },
        prompt: {
          ar: "جهاز Windows مشفر يعمل بجلسة مفتوحة في سيناريو مصرح: اكتب خطة التقاط ذاكرة بأداة ووسيط وبصمة وحيازة وحماية مفاتيح وخطوة تالية للقرص.",
          en: "Running encrypted Windows machine, open session, authorized scenario: write a memory capture plan with tool, media, hash, custody, key protection, and next disk step.",
        },
        requirements: {
          ar: [
            "أداة ووسيط خارجي ومساحة محسوبة.",
            "بصمة وحيازة وحماية حساسية صريحة.",
          ],
          en: [
            "Tool, external media, calculated space.",
            "Hash, custody, explicit sensitivity protection.",
          ],
        },
        hint: {
          ar: "ذاكرة قبل قرص هنا لأن مفتاحًا وجلسة يموتان بالإطفاء.",
          en: "Memory before disk here because key and session die at power-off.",
        },
        solution: {
          language: "bash",
          code: "cat > capture.txt <<'EOF'\nTool: FTK Imager Capture Memory (version logged)\nDest: external case media, space = RAM size + margin\nHash SHA-256 immediately, custody log, encrypted storage\nThen: disk image via write blocker\nEOF\ncat capture.txt",
          explanation: {
            ar: "خطة تحفظ المسرح الحي وتحمي أسراره وتسلسل الخطوة التالية بلا ارتجال.",
            en: "A plan preserving the live scene, protecting its secrets, and sequencing next steps without improvisation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عملية مشبوهة بفرضيتين",
          en: "Exercise: suspicious process, two hypotheses",
        },
        prompt: {
          ar: "عملية svchost.exe في مجلد مستخدم، أبوها متصفح، اتصال خارجي. اكتب فرضية خبيثة وبديلًا بريئًا وأدلة تمييز من ذاكرة وقرص وسجلات.",
          en: "svchost.exe in a user folder, parent is a browser, external connection. Write malicious hypothesis, innocent alternative, and distinguishing evidence from memory, disk, and logs.",
        },
        requirements: {
          ar: ["فرضيتان معقولتان لا حكم مسبق.", "أدلة تمييز من ثلاثة مصادر."],
          en: [
            "Two reasonable hypotheses, no predetermined verdict.",
            "Distinguishing evidence from three sources.",
          ],
        },
        hint: {
          ar: "مسار وأب غريبان إشارة؛ ملف وتوقيع وسجل وشبكة يميزون.",
          en: "Strange path and parent are a signal; file, signature, log, and network distinguish.",
        },
        solution: {
          language: "bash",
          code: "cat > process.txt <<'EOF'\nMalicious: disguised process, browser parent, beaconing\nInnocent: portable updater misnamed, vendor connection\nDistinguish: file hash/signature, Prefetch, event logs, pcap\nEOF\ncat process.txt",
          explanation: {
            ar: "تناقض بنيوي يفتح تحقيقًا؛ تقاطع مصادر يغلقه بثقة أو يبقيه مفتوحًا بصدق.",
            en: "Structural contradiction opens investigation; source intersection closes it confidently or leaves it honestly open.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RAM مسرح حي: عمليات واتصالات ومفاتيح وكود بلا ملف.",
      "التقط بأداة موثقة وبصمة وحيازة وحماية مشددة.",
      "Volatility: قائمة وشجرة ومسح وشبكة وحقن بتقاطع.",
      "اسم نظامي لا يبرئ؛ مسار وأب واتصال وتوقيع يميزون.",
      "لقطة لحظة؛ غياب ذاكرة لا ينفي حدثًا سابقًا.",
    ],
    takeawaysEn: [
      "RAM is a live scene: processes, connections, keys, fileless code.",
      "Capture with documented tool, hash, custody, strict protection.",
      "Volatility: list, tree, scan, network, injection — intersected.",
      "System name does not exonerate; path, parent, connection, signature distinguish.",
      "A moment snapshot; memory absence does not deny prior events.",
    ],
    glossary: [
      {
        term: "Memory Forensics",
        termAr: "جنائيات الذاكرة",
        definition: {
          ar: "تحليل صورة RAM لعمليات واتصالات وكود حي.",
          en: "Analyzing a RAM image for processes, connections, live code.",
        },
      },
      {
        term: "Volatility 3",
        termAr: "أداة Volatility 3",
        definition: {
          ar: "إطار مفتوح لتحليل صور ذاكرة بإضافات متخصصة.",
          en: "Open framework analyzing memory images with specialized plugins.",
        },
      },
      {
        term: "Fileless Malware",
        termAr: "برمجية بلا ملف",
        definition: {
          ar: "كود خبيث يعمل في ذاكرة دون ملف قرص واضح.",
          en: "Malicious code running in memory without a clear disk file.",
        },
      },
      {
        term: "Code Injection",
        termAr: "حقن الكود",
        definition: {
          ar: "إدخال كود غريب داخل عملية شرعية ليعمل باسمها.",
          en: "Inserting foreign code into a legitimate process to run as it.",
        },
      },
      {
        term: "Process Tree",
        termAr: "شجرة العمليات",
        definition: {
          ar: "علاقات أب وابن بين عمليات عاملة في ذاكرة.",
          en: "Parent-child relations among running processes in memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Volatility منهج\nfor p in ['pslist','pstree','psscan','netscan','malfind']:\n    print('windows.'+p)",
    quiz: [
      {
        questionAr: "جهاز مشفر يعمل وجلسة مفتوحة ولا تدمير نشط. أول جمع؟",
        questionEn:
          "Encrypted running machine, open session, no active destruction. First collection?",
        optionsAr: [
          "إطفاء فوري ثم تصوير قرص بهدوء كامل",
          "فتح كل برامج الجهاز لمعرفة ما يعمل يدويًا بوصفه قاعدة نهائية لا تقبل فحصًا مضادًا",
          "التقاط ذاكرة موثق قبل إطفاء أو تصوير قرص",
          "تحديث نظام التشغيل حتى تستقر العمليات",
        ],
        optionsEn: [
          "Immediate power-off then calm disk imaging",
          "Open every program manually to see what runs as a final rule that admits no challenge or counter-check",
          "Documented memory capture before power-off or disk imaging",
          "Update the OS until processes stabilize",
        ],
        answer: 2,
        explanationAr:
          "مفتاح وجلسة وعمليات في RAM تموت بالإطفاء؛ التطاير يحكم الترتيب.",
        explanationEn:
          "Key, session, and processes in RAM die at power-off; volatility governs order.",
      },
      {
        questionAr:
          "عملية svchost.exe في مجلد مستخدم أبوها متصفح واتصال خارجي. وصف سليم؟",
        questionEn:
          "svchost.exe in user folder, browser parent, external connection. Sound description?",
        optionsAr: [
          "تناقض بنيوي يستحق تعميقًا بتقاطع ملف وسجل وشبكة",
          "شرعية مؤكدة لأن اسمها اسم عملية نظام معروفة مهما كانت الظروف والأدلة المتقاطعة الأخرى",
          "خبيثة مؤكدة نهائيًا دون أي فحص إضافي",
          "خطأ عرض في الأداة يجب تجاهله دائمًا",
        ],
        optionsEn: [
          "Structural contradiction worth deepening via file/log/network intersection",
          "Certainly legitimate; its name is a known system process whatever the circumstances and other intersecting evidence",
          "Certainly malicious finally, no further checks",
          "Tool display error that must always be ignored",
        ],
        answer: 0,
        explanationAr:
          "مسار وأب واتصال يناقضون الاسم؛ تقاطع يميز متنكرًا من بريء غريب.",
        explanationEn:
          "Path, parent, and connection contradict the name; intersection distinguishes disguise from strange innocent.",
      },
      {
        questionAr: "لماذا مقارنة pslist بـpsscan؟",
        questionEn: "Why compare pslist with psscan?",
        optionsAr: [
          "كشف عمليات مخفية من قائمة نظام بمسح ذاكرة مباشر",
          "تسريع تحليل الصورة بتشغيل إضافتين معًا دائمًا",
          "حذف العمليات المكررة من صورة الذاكرة نهائيًا",
          "تحويل أسماء العمليات للغة أخرى في التقرير",
        ],
        optionsEn: [
          "Detect processes hidden from system list by direct memory scan",
          "Speed analysis by always running two plugins together",
          "Permanently delete duplicate processes from the image",
          "Translate process names to another language in report",
        ],
        answer: 0,
        explanationAr:
          "قائمة قد تخدع بإخفاء؛ مسح بنى ذاكرة يكشف اختلافًا يستحق تفسيرًا.",
        explanationEn:
          "A list can be deceived by hiding; scanning memory structures reveals a difference worth explaining.",
      },
      {
        questionAr: "لا اتصال مشبوه في صورة ذاكرة اليوم. استنتاج حذر؟",
        questionEn:
          "No suspicious connection in today's memory image. Cautious conclusion?",
        optionsAr: [
          "لقطة لحظة؛ اتصال سابق قد أغلق ويحتاج سجلات وشبكة",
          "لم يتصل الجهاز بأي جهة مشبوهة في تاريخه قطعًا في كل قضية وجهاز ونظام تشغيل بلا تمييز",
          "المهاجم مسح الذاكرة عمدًا قبل الالتقاط حتمًا",
          "صورة الذاكرة فاسدة وترفض كل نتائجها الأخرى",
        ],
        optionsEn: [
          "Moment snapshot; prior connection may have closed, needs logs/network",
          "Machine never connected anywhere suspicious in its history in every case, device, and operating system without distinction",
          "Attacker certainly wiped memory before capture",
          "Memory image is corrupt; reject all other findings",
        ],
        answer: 0,
        explanationAr: "ذاكرة لحظة واحدة؛ زمن أوسع من سجلات وقرص وpcap.",
        explanationEn:
          "Memory is one moment; wider time comes from logs, disk, and pcap.",
      },
    ],
  },
  {
    slug: "unit-2-project-windows-case",
    titleAr: "مشروع الوحدة 2: قضية Windows من الآثار إلى قصة متقاطعة",
    titleEn:
      "Unit 2 Project: A Windows Case from Artifacts to Intersecting Story",
    summaryAr:
      "مشروع يجمع الوحدة الثانية: سيناريو تسريب USB تجريبي تبني فيه قصة متقاطعة من محذوفات وRegistry وPrefetch وLNK و$MFT/USN وسجلات ومتصفح وذاكرة، بجدول أدلة وفرضيات بديلة ومعايير قبول وسلّم 100 نقطة.",
    summaryEn:
      "A project integrating Unit 2: a practice USB-leak scenario where you build an intersecting story from deleted files, Registry, Prefetch, LNK, $MFT/USN, logs, browser, and memory — with an evidence table, alternative hypotheses, acceptance criteria, and a 100-point rubric.",
    duration: "150 دقيقة",
    source: "https://ericzimmerman.github.io/",
    prerequisitesAr: [
      "دروس الوحدة 2 كلها وملف قضية الوحدة 1 التدريبية.",
      "بيانات تعليمية تنشئها بنفسك؛ لا صورة جهاز شخص حقيقي.",
    ],
    prerequisitesEn: [
      "All Unit 2 lessons and your Unit 1 practice case file.",
      "Teaching data you create yourself; no real person's device image.",
    ],
    objectivesAr: [
      "بناء جدول أدلة متقاطعة لسيناريو تسريب USB تجريبي.",
      "ربط أحداث بمرجع سجل ومسار ووقت موحد المرجع.",
      "صياغة فرضية رئيسية وبديل بريء وأدلة تمييز بينهما.",
      "توثيق كل أثر بأداة وإصدار ومصدر وبصمة وحد تفسير.",
      "تقييم بمعايير قبول قابلة للقياس وسلّم 100 نقطة.",
    ],
    objectivesEn: [
      "Build an intersecting evidence table for a practice USB-leak scenario.",
      "Link events by record reference, path, and unified time reference.",
      "Phrase a main hypothesis, innocent alternative, and distinguishing evidence.",
      "Document each artifact with tool, version, source, hash, interpretation limit.",
      "Grade with measurable acceptance criteria and a 100-point rubric.",
    ],
    explanationAr: [
      "السيناريو التعليمي: موظف تجريبي يشتبه بنقل ملف مشروع report.docx إلى قرص USB ليلة 5 يناير. معطيات مصنوعة للتدريب: USBSTOR قرص برقم تسلسلي وُصل 09:05، Prefetch أداة نسخ 09:07 بعدد 3، LNK هدف E:\\report.docx، ‏$MFT إنشاء 09:02 وحذف سجل، USN تعديل 09:05 وحذف 09:09، سجل دخول ناجح محلي 09:00، تاريخ متصفح تنزيل أداة نسخ قبل يوم، وصورة ذاكرة عملية نسخ باتصال خارجي غير مؤكد. مهمتك ليست إدانة موظف خيالي بل بناء جدول أدلة يميز ما يثبت وما يرجح وما ينقص.",
      "معايير القبول القابلة للقياس: (1) جدول أدلة بثمانية آثار على الأقل، لكل أثر مصدر وأداة ووقت موحد UTC وحد تفسير. (2) خط زمني مرتب بلا تناقض غير مفسر. (3) ربط ملف بمرجع سجل ومسار ووسيط لا اسم وحده. (4) فرضية رئيسية وبديل بريء معقول وثلاثة أدلة تمييز مقترحة قانونيًا. (5) فقرة حدود: فاعل ونية ومحتوى منسوخ ما لم يثبت. (6) ملف قضية بمخرجات مبصومة وملاحظات إعادة إنتاج. أي ادعاء بلا أثر في الجدول يحذف من الاستنتاج.",
      "سلّم 100: جدول أدلة وتوثيق آثار 30، خط زمني وربط هوية ملف 20، تقاطع مصادر واستقلاليتها 20، فرضيات بديلة وأدلة تمييز 15، حدود وخصوصية وعرض 15. نجاح 70 وإتقان 85 بلا خطأ سلامة: لا فحص خارج نطاق، لا استخدام جلسة، لا تشغيل مرفق/تنفيذي، لا ادعاء تنفيذ لم يحدث. قصة قوية بحدود صريحة تتفوق على إدانة صاخبة بثغرة واحدة.",
    ],
    explanationEn: [
      "Teaching scenario: a practice employee is suspected of copying project file report.docx to a USB drive on the night of 5 January. Made-up training givens: USBSTOR drive with serial connected 09:05, copy-tool Prefetch 09:07 count 3, LNK target E:\\report.docx, $MFT creation 09:02 and deleted record, USN modification 09:05 and deletion 09:09, local successful logon 09:00, browser history downloading a copy tool a day earlier, and a memory image with copy process and unconfirmed external connection. Your mission is not convicting a fictional employee but building an evidence table distinguishing proven, probable, and missing.",
      "Measurable acceptance criteria: (1) Evidence table with at least eight artifacts, each with source, tool, unified UTC time, and interpretation limit. (2) Ordered timeline with no unexplained contradiction. (3) File linked by record reference, path, and volume, not name alone. (4) Main hypothesis, reasonable innocent alternative, and three lawfully obtainable distinguishing evidences. (5) Limits paragraph: actor, intent, and copied content unless proven. (6) Case file with hashed outputs and reproducibility notes. Any claim without a table artifact is removed from the conclusion.",
      "100-point rubric: evidence table and artifact documentation 30, timeline and file-identity linking 20, source intersection and independence 20, alternative hypotheses and distinguishing evidence 15, limits/privacy/presentation 15. Pass 70, mastery 85, zero integrity errors: no out-of-scope examination, no session use, no running attachment/executable, no claiming unperformed execution. A strong story with explicit limits beats a loud conviction with one hole.",
    ],
    sections: [
      {
        title: {
          ar: "تنفيذ المشروع: جدول أدلة وخط زمني",
          en: "Executing: evidence table and timeline",
        },
        paragraphs: {
          ar: [
            "ابدأ بجدول لا بسرد: صف لكل أثر بوقت UTC ومصدر وادعاء مدعوم وحد. ثم رتب زمنيًا واختبر اتساقًا: دخول، إنشاء، توصيل، تعديل، تشغيل، فتح من وسيط، حذف. تناقض واحد يوقف السرد ويبحث تفسيره: ساعة، ملف آخر، نسخ، منطقة زمنية. بعد الجدول فقط اكتب قصة قصيرة تحيل كل جملة لصف أثر.",
            "كود يرتب أحداث السيناريو التعليمية ويطبع خطًا زمنيًا؛ عدّل وقتًا ولاحظ كسر الاتساق الذي يجب تفسيره لا تجاهله.",
          ],
          en: [
            "Start with a table, not narrative: a row per artifact with UTC time, source, supported claim, and limit. Then order in time and test consistency: logon, creation, connection, modification, execution, open from medium, deletion. One contradiction stops narrative and seeks explanation: clock, another file, copy, time zone. Only after the table write a short story citing an artifact row per sentence.",
            "Code orders the teaching scenario events and prints a timeline; change a time and notice the consistency break that must be explained, not ignored.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# خط زمني سيناريو تعليمي متقاطع الآثار\nevents=[('09:00','EventLog 4624','local logon'),('09:02','$MFT','report.docx created'),\n('09:05','USBSTOR','USB connected'),('09:05','USN','modified'),\n('09:07','Prefetch','copy tool ran'),('09:07','LNK','opened from E:'),\n('09:09','USN','deleted')]\nfor t,src,what in sorted(events): print(t,src,what)",
          explanation: {
            ar: "سبعة أحداث من ستة مصادر مستقلة نسبيًا تصنع اتساقًا قويًا حول تسلسل، بينما الفاعل والنية ومحتوى منسوخ فعليًا تحتاج أدلة إضافية.",
            en: "Seven events from six relatively independent sources make strong sequence consistency, while actor, intent, and actually copied content need further evidence.",
          },
          expectedOutput:
            "09:00 EventLog 4624 local logon\n09:02 $MFT report.docx created\n09:05 USBSTOR USB connected\n09:05 USN modified\n09:07 Prefetch copy tool ran\n09:07 LNK opened from E:\n09:09 USN deleted",
        },
      },
      {
        title: {
          ar: "فرضيات متنافسة وأدلة تمييز",
          en: "Competing hypotheses and distinguishing evidence",
        },
        paragraphs: {
          ar: [
            "فرضية رئيسية: مستخدم الجلسة نسخ الملف للUSB ثم حذفه. بديل بريء: نسخ احتياطي مشروع مصرح أو مزامنة أو مستخدم آخر بجلسة مفتوحة أو أداة نسخ مجدولة. أدلة تمييز: سياسة وطلب نسخ رسمي، كاميرا/حضور، محتوى USB بتصريح ومقارنة بصمة ملف، سجلات شبكة لاتصال الذاكرة، وملفات أخرى منسوخة بنمط. كل دليل تمييز يجب أن يكون قانوني الحصول ضمن نطاق؛ فضول لا يوسع تصريحًا.",
            "استقلالية المصادر مهمة: LNK وJump List كلاهما اختصارات قد لا يكونا مستقلين تمامًا، بينما سجل دخول وUSBSTOR وUSN مصادر أعمق استقلالًا. قيّم تقاطعك بجودة استقلال لا بعدد صفوف فقط.",
          ],
          en: [
            "Main hypothesis: the session user copied the file to USB then deleted it. Innocent alternative: authorized project backup, sync, another user on an open session, or scheduled copy tool. Distinguishing evidence: policy and official copy request, CCTV/attendance, USB content with authorization and file-hash comparison, network logs for the memory connection, pattern of other copied files. Each distinguishing evidence must be lawfully obtainable within scope; curiosity does not widen authorization.",
            "Source independence matters: LNK and Jump List are both shortcuts, not fully independent, while logon log, USBSTOR, and USN are deeper-independent sources. Grade intersection by independence quality, not row count alone.",
          ],
        },
        table: {
          title: {
            ar: "سلّم مشروع الوحدة 2 (100 نقطة)",
            en: "Unit 2 project rubric (100 points)",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل قبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "جدول أدلة وتوثيق آثار",
                "30",
                "8 آثار بمصدر وأداة ووقت وحد",
              ],
              cellsEn: [
                "Evidence table and artifact documentation",
                "30",
                "8 artifacts with source/tool/time/limit",
              ],
            },
            {
              cellsAr: [
                "خط زمني وربط هوية ملف",
                "20",
                "UTC مرتب ومرجع سجل ومسار ووسيط",
              ],
              cellsEn: [
                "Timeline and file-identity linking",
                "20",
                "Ordered UTC, record ref, path, volume",
              ],
            },
            {
              cellsAr: [
                "تقاطع مصادر واستقلالية",
                "20",
                "مصادر مستقلة مقيمة لا عدد فقط",
              ],
              cellsEn: [
                "Source intersection and independence",
                "20",
                "Independent sources assessed, not just counted",
              ],
            },
            {
              cellsAr: [
                "فرضيات بديلة وتمييز",
                "15",
                "بديل بريء و3 أدلة تمييز قانونية",
              ],
              cellsEn: [
                "Alternative hypotheses and distinction",
                "15",
                "Innocent alternative, 3 lawful distinguishing evidences",
              ],
            },
            {
              cellsAr: [
                "حدود وخصوصية وعرض",
                "15",
                "فاعل/نية/محتوى بحدود صريحة",
              ],
              cellsEn: [
                "Limits, privacy, presentation",
                "15",
                "Actor/intent/content with explicit limits",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عرض قصة بلا مبالغة",
          en: "Presenting a story without exaggeration",
        },
        paragraphs: {
          ar: [
            "صياغة نموذجية: «تتسق الآثار مع توصيل قرص USB محدد 09:05 وتشغيل أداة نسخ 09:07 وفتح report.docx من الوسيط وحذف النسخة المحلية 09:09. لا تثبت الآثار وحدها هوية من كان على لوحة المفاتيح ولا أن محتوى بعينه وصل للقرص ولا نية إخفاء؛ يلزم محتوى الوسيط بتصريح وحضور وسياق سياسة». كل جملة مدعومة بصف جدول، وكل نقص معلن.",
            "احفظ جدولك وخطك الزمني في ملف قضية الوحدة 1؛ في الوحدة 3 تضيف شبكة وخطًا زمنيًا شاملًا وتقريرًا، فيتحول تمرينك لقضية ختامية متكاملة.",
          ],
          en: [
            "Model phrasing: 'Artifacts are consistent with a specific USB drive connected 09:05, copy tool executed 09:07, report.docx opened from the medium, and local copy deleted 09:09. Artifacts alone do not prove who was at the keyboard, that specific content reached the drive, or hiding intent; medium content with authorization, attendance, and policy context are needed.' Every sentence backed by a table row, every gap declared.",
            "Keep your table and timeline in the Unit 1 case file; in Unit 3 you add network, a super-timeline, and a report, turning practice into an integrated capstone case.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تقييم ذاتي مشروع الوحدة 2\nscores={'table':27,'timeline':18,'intersection':17,'hypotheses':13,'limits':14}\nprint('total',sum(scores.values()),'/ 100')",
          explanation: {
            ar: "مجموع مثال 89 إتقان إن صفر أخطاء سلامة؛ قيّم بدليلك الفعلي في جدولك لا بهذا المثال التعليمي.",
            en: "Example total 89 is mastery if zero integrity errors; grade by your actual table evidence, not this teaching example.",
          },
          expectedOutput: "total 89 / 100",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملحوظة: اتساق قوي لا يساوي إثبات كل شيء",
            en: "Note: strong consistency is not proof of everything",
          },
          body: {
            ar: "تسلسل متقاطع يثبت وقائع تقنية بثقة، ويبقي فاعلًا ونية ومحتوى أسئلة منفصلة. فصل الطبقات علامة محقق لا ضعف قضية.",
            en: "An intersecting sequence proves technical facts confidently, leaving actor, intent, and content as separate questions. Separating layers is an investigator's mark, not case weakness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرد قصة قبل جدول أدلة",
          en: "Mistake: narrating story before evidence table",
        },
        body: {
          ar: "سرد بلا صفوف أثر يولد ادعاءات بلا سند. جدول أولًا وجملة لكل صف.",
          en: "Narrative without artifact rows breeds unsupported claims. Table first, sentence per row.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ LNK وJump List مصدرين مستقلين تمامًا",
          en: "Mistake: counting LNK and Jump List as fully independent",
        },
        body: {
          ar: "كلاهما اختصارات؛ استقلال أعمق من سجلات وUSBSTOR وUSN. قيّم جودة لا عددًا.",
          en: "Both are shortcuts; deeper independence from logs, USBSTOR, USN. Grade quality, not count.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدانة فاعل ونية من تسلسل تقني وحده",
          en: "Mistake: convicting actor/intent from technical sequence alone",
        },
        body: {
          ar: "جلسة ونسخ وحذف لا تسمي شخصًا ولا قصدًا. حضور وسياق ومحتوى يلزم.",
          en: "Session, copy, and deletion name neither person nor purpose. Attendance, context, content needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفّذ جدول الأدلة كاملًا",
          en: "Exercise: execute the full evidence table",
        },
        prompt: {
          ar: "ابنِ جدول ثمانية آثار للسيناريو التعليمي بمصدر وأداة ووقت UTC وادعاء مدعوم وحد تفسير، وخطًا زمنيًا مرتبًا.",
          en: "Build an eight-artifact table for the teaching scenario with source, tool, UTC time, supported claim, and interpretation limit, plus ordered timeline.",
        },
        requirements: {
          ar: [
            "ثمانية صفوف كاملة بلا ادعاء بلا أثر.",
            "خط زمني بلا تناقض غير مفسر.",
          ],
          en: [
            "Eight complete rows, no claim without artifact.",
            "Timeline with no unexplained contradiction.",
          ],
        },
        hint: {
          ar: "ابدأ دخول وإنشاء وتوصيل وتشغيل وفتح وحذف وتنزيل وذاكرة.",
          en: "Start logon, creation, connection, execution, open, deletion, download, memory.",
        },
        solution: {
          language: "bash",
          code: "cat > evidence.txt <<'EOF'\n09:00 UTC EventLog4624 local logon | limit: session != person\n09:05 UTC USBSTOR USB serial | limit: connection != copying\n09:07 UTC Prefetch copy tool | limit: execution != actor\n09:09 UTC USN deleted | limit: deletion != hiding intent\nEOF\ncat evidence.txt",
          explanation: {
            ar: "جدول بحدود لكل صف يجعل قصتك قوية وقابلة للفحص المضاد في آن.",
            en: "A table with limits per row makes your story strong and challengeable at once.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بديل بريء وأدلة تمييز",
          en: "Exercise: innocent alternative and distinguishing evidence",
        },
        prompt: {
          ar: "اكتب بديلًا بريئًا معقولًا لسيناريو التسريب وثلاثة أدلة تمييز قانونية الحصول، وما نتيجة كل دليل في كل فرضية.",
          en: "Write a reasonable innocent alternative to the leak scenario and three lawfully obtainable distinguishing evidences, with each evidence's expected result under each hypothesis.",
        },
        requirements: {
          ar: [
            "بديل معقول لا رجل قش ضعيف.",
            "تنبؤ نتيجة لكل دليل في الفرضيتين.",
          ],
          en: [
            "Reasonable alternative, not a weak strawman.",
            "Predicted result per evidence under both hypotheses.",
          ],
        },
        hint: {
          ar: "نسخ احتياطي مصرح بديل قوي؛ طلب رسمي ومحتوى وسيط وحضور يميزون.",
          en: "Authorized backup is a strong alternative; official request, medium content, attendance distinguish.",
        },
        solution: {
          language: "bash",
          code: "cat > distinguish.txt <<'EOF'\nAlt: authorized project backup to USB\nEvidence: change ticket (exists if alt), USB hash match, CCTV person\nEach result predicted under leak vs backup before collecting\nEOF\ncat distinguish.txt",
          explanation: {
            ar: "تنبؤ قبل جمع يمنع انحياز تأكيد ويجعل الدليل حاسمًا فعلًا.",
            en: "Predicting before collecting prevents confirmation bias and makes evidence truly decisive.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جدول أدلة قبل سرد، وجملة لكل صف أثر.",
      "خط زمني UTC وربط ملف بمرجع ومسار ووسيط.",
      "تقاطع يقيم باستقلال مصادر لا عدد صفوف فقط.",
      "بديل بريء وأدلة تمييز قانونية قلب المشروع.",
      "اتساق تقني قوي يبقي فاعلًا ونية ومحتوى بحدود.",
    ],
    takeawaysEn: [
      "Evidence table before narrative, a sentence per artifact row.",
      "UTC timeline, file linked by reference, path, and volume.",
      "Intersection graded by source independence, not row count alone.",
      "Innocent alternative and lawful distinguishing evidence are the project's heart.",
      "Strong technical consistency leaves actor, intent, content with limits.",
    ],
    glossary: [
      {
        term: "Evidence Table",
        termAr: "جدول الأدلة",
        definition: {
          ar: "صف لكل أثر بمصدر ووقت وادعاء وحد تفسير.",
          en: "A row per artifact with source, time, claim, interpretation limit.",
        },
      },
      {
        term: "Intersecting Story",
        termAr: "قصة متقاطعة",
        definition: {
          ar: "سرد مدعوم بمصادر مستقلة متفقة زمنيًا وبنيويًا.",
          en: "Narrative supported by independent sources agreeing in time/structure.",
        },
      },
      {
        term: "Innocent Alternative",
        termAr: "البديل البريء",
        definition: {
          ar: "تفسير معقول غير خبيث للأدلة نفسها يختبر بجدية.",
          en: "Reasonable non-malicious explanation of same evidence, seriously tested.",
        },
      },
      {
        term: "Distinguishing Evidence",
        termAr: "دليل التمييز",
        definition: {
          ar: "دليل تختلف نتيجته المتوقعة بين فرضيتين متنافستين.",
          en: "Evidence whose expected result differs between competing hypotheses.",
        },
      },
      {
        term: "Source Independence",
        termAr: "استقلال المصادر",
        definition: {
          ar: "عدم اشتقاق مصادر من أصل واحد فيقوى تقاطعها.",
          en: "Sources not derived from one origin, strengthening intersection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مشروع وحدة 2: جدول -> خط زمني -> فرضيات -> حدود\nprint('every sentence cites an artifact row')",
    quiz: [
      {
        questionAr:
          "جدولك يثبت توصيل USB وتشغيل نسخ وفتح ملف وحذفه. ما لا يثبت وحده؟",
        questionEn:
          "Table proves USB connection, copy execution, file open, deletion. What alone does it not prove?",
        optionsAr: [
          "أن أحداثًا تقنية متسلسلة حدثت في أوقات موثقة",
          "أن مصادر متعددة اتسقت حول تسلسل واحد",
          "أن تحقيقًا إضافيًا مبرر بأدلة تمييز قانونية",
          "هوية من على لوحة المفاتيح ونية الإخفاء ومحتوى وصل فعلًا",
        ],
        optionsEn: [
          "That sequential technical events occurred at documented times",
          "That multiple sources were consistent on one sequence",
          "That further investigation with lawful distinguishing evidence is justified",
          "Keyboard person's identity, hiding intent, and content actually transferred",
        ],
        answer: 3,
        explanationAr:
          "طبقات إثبات منفصلة: تقنية قوية، فاعل ونية ومحتوى تحتاج أدلة أخرى.",
        explanationEn:
          "Separate proof layers: technical strong; actor, intent, content need other evidence.",
      },
      {
        questionAr: "لماذا بديل بريء معقول يقوي تحقيقك لا يضعفه؟",
        questionEn:
          "Why does a reasonable innocent alternative strengthen investigation?",
        optionsAr: [
          "لأنه يبرئ المشتبه دائمًا مهما كانت الأدلة",
          "لأنه يلغي الحاجة لأي جدول أدلة أو خط زمني",
          "يفرض أدلة تمييز تمنع انحياز تأكيد وانهيارًا لاحقًا",
          "لأنه يجعل التقرير أطول فيبدو أكثر احترافًا مهما كانت الظروف والأدلة المتقاطعة الأخرى",
        ],
        optionsEn: [
          "It always exonerates the suspect whatever evidence",
          "It eliminates need for evidence table or timeline",
          "It forces distinguishing evidence preventing confirmation bias and later collapse",
          "It lengthens the report so it looks more professional whatever the circumstances and other intersecting evidence",
        ],
        answer: 2,
        explanationAr: "فرضية متنافسة مختبرة تجعل نتيجتك صامدة أمام فحص مضاد.",
        explanationEn:
          "A tested competing hypothesis makes your result withstand challenge.",
      },
      {
        questionAr: "LNK وJump List متفقان على ملف. تقييم استقلال سليم؟",
        questionEn:
          "LNK and Jump List agree on a file. Sound independence assessment?",
        optionsAr: [
          "مصدران مستقلان تمامًا كأنهما جهازان منفصلان مهما كانت الظروف والأدلة المتقاطعة الأخرى",
          "اتفاق مفيد لكنهما اختصارات، استقلال أعمق يحتاج سجلًا وUSN",
          "لا قيمة لاتفاقهما إطلاقًا ويحذفان من الجدول",
          "يثبتان فاعلًا ونية بمجرد اتفاقهما معًا",
        ],
        optionsEn: [
          "Fully independent sources like two separate devices whatever the circumstances and other intersecting evidence",
          "Useful agreement but both shortcuts; deeper independence needs log and USN",
          "Agreement has no value; delete both from table",
          "Together they prove actor and intent by agreeing",
        ],
        answer: 1,
        explanationAr: "جودة استقلال لا عدد صفوف؛ مصادر مشتقة جزئيًا تقيم بحذر.",
        explanationEn:
          "Independence quality, not row count; partially derived sources are assessed cautiously.",
      },
      {
        questionAr: "ادعاء في استنتاجك بلا صف أثر في الجدول. التصرف؟",
        questionEn: "A conclusion claim with no artifact row in table. Action?",
        optionsAr: [
          "إبقاؤه لأنه يبدو منطقيًا من سياق القصة العام حتى لو ناقضته مصادر مستقلة متعددة موثقة",
          "تكراره بصيغ مختلفة حتى يبدو مدعومًا",
          "حذف الادعاء أو جمع أثر قانوني يدعمه وتوثيقه",
          "نسبته لأداة مشهورة دون مخرجات محفوظة",
        ],
        optionsEn: [
          "Keep it; it seems logical from overall story context even if multiple documented independent sources contradict it",
          "Repeat it in different phrasings until it looks supported",
          "Remove claim or lawfully collect and document supporting artifact",
          "Attribute it to a famous tool without saved outputs",
        ],
        answer: 2,
        explanationAr: "كل جملة استنتاج تحيل لأثر موثق؛ بلا صف لا ادعاء.",
        explanationEn:
          "Every conclusion sentence cites a documented artifact; no row, no claim.",
      },
    ],
  },
];
