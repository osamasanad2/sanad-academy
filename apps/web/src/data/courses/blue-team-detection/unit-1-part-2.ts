import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 1 part 2: SIEM and ATT&CK. */
export const blueTeamDetectionUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "siem-architecture-wazuh-elastic-splunk",
    titleAr:
      "معمارية SIEM (SIEM Architecture): Wazuh وElastic وSplunk من الصفر",
    titleEn: "SIEM Architecture: Wazuh, Elastic, and Splunk from Zero",
    summaryAr:
      "نظام SIEM هو قلب مركز العمليات: يجمع ويوحّد ويخزن ويبحث ويُنبّه. تفكك معماريته طبقة طبقة، وتقارن Wazuh مفتوح المصدر بـElastic وSplunk، وتتعلم أين تنكسر السلسلة عادة: الوكيل والمحلّل والفهرسة والاحتفاظ.",
    summaryEn:
      "The SIEM is the SOC's heart: collect, normalize, store, search, alert. Dissect its architecture layer by layer, compare open-source Wazuh with Elastic and Splunk, and learn where the chain usually breaks: agent, parser, indexing, retention.",
    duration: "85 دقيقة",
    source:
      "https://documentation.wazuh.com/current/getting-started/architecture.html",
    prerequisitesAr: [
      "الدروس السابقة: مصادر Windows وLinux والشبكة.",
      "مفهوم الخادم والعميل والشبكة الأساسية.",
    ],
    prerequisitesEn: [
      "Previous lessons: Windows, Linux, and network sources.",
      "Basic server, client, and networking concepts.",
    ],
    objectivesAr: [
      "رسم طبقات SIEM: جمع وتحويل وتخزين وبحث وكشف وعرض.",
      "مقارنة Wazuh وElastic وSplunk بمعايير كلفة وتشغيل وقدرات.",
      "شرح التطبيع (Normalization) ولماذا توحيد الحقول شرط القواعد المحمولة.",
      "تشخيص أعطال السلسلة: وكيل صامت ومحلّل مكسور وفهرس ممتلئ.",
    ],
    objectivesEn: [
      "Draw SIEM layers: collect, transform, store, search, detect, present.",
      "Compare Wazuh, Elastic, and Splunk on cost, operations, and capability.",
      "Explain normalization and why unified fields enable portable rules.",
      "Diagnose chain failures: silent agent, broken parser, full index.",
    ],
    explanationAr: [
      "تخيل مكتب بريد مركزيًا لمدينة: صناديق في كل حي تجمع الرسائل، وفرز يوحّد العناوين، ومخزن مرتب بالتاريخ، وموظفون يبحثون ويُنبّهون عند رسالة مشبوهة. SIEM كذلك بست طبقات: الجمع (Collection) بوكلاء على الأجهزة أو استقبال عبر الشبكة، والتحويل والتطبيع (Normalization) بتحويل صيغ مختلفة إلى حقول موحدة مثل user وsrc_ip، والتخزين والفهرسة (Indexing) لبحث سريع عبر مليارات الأحداث، والبحث (Search) بلغة استعلام، والكشف (Detection) بقواعد مجدولة أو لحظية، والعرض (Presentation) بلوحات وتنبيهات للمحلل.",
      "ثلاثة أسماء ستقابلها: Wazuh مفتوح المصدر يجمع وكيل أجهزة وSIEM وقواعد جاهزة وفحص سلامة ملفات، مناسب لمختبرك وبيئات كثيرة بلا رسوم ترخيص لكنك تدير خوادمه بنفسك. Elastic منظومة بحث وتحليل قوية (Elasticsearch للتخزين والبحث وKibana للعرض) مع قدرات أمنية، مرنة وتحتاج خبرة تشغيل. Splunk تجاري ناضج بلغة بحث SPL قوية وسوق عمل واسع، وكلفته ترتبط بحجم البيانات المدخلة غالبًا. لا يوجد «أفضل مطلق»؛ القرار بمعايير: حجم البيانات، ومهارة الفريق، والميزانية، ومتطلبات الاحتفاظ والامتثال.",
      "أخطر أعطال SIEM صامتة: وكيل توقف عن الإرسال فاختفى جهاز من الرؤية، ومحلّل (Parser) انكسر بعد تحديث مصدر فصارت الحقول فارغة والقواعد عمياء دون خطأ، وفهرس امتلأ فحُذفت بيانات حديثة، وقاعدة تعمل على حقل باسم مختلف في مصدر جديد. لذلك يراقب الفريق الناضج صحة المنظومة نفسها بتنبيهات: حجم كل مصدر يوميًا، ونسبة الأحداث غير المحلَّلة، وزمن تأخر الوصول. SIEM بلا مراقبة صحة لوحة قيادة قد تكون مطفأة وأنت تظن الطريق خاليًا.",
    ],
    explanationEn: [
      "Picture a city's central post office: boxes in every district collect mail, sorting unifies addresses, a dated archive stores it, and staff search and alert on suspicious letters. A SIEM has six layers: collection via device agents or network reception; transformation and normalization converting varied formats into unified fields like user and src_ip; storage and indexing for fast search across billions of events; search in a query language; detection by scheduled or real-time rules; and presentation through dashboards and analyst alerts.",
      "Three names you will meet: Wazuh, open source, combining device agent, SIEM, ready rules, and file-integrity monitoring — fit for your lab and many environments with no licence fees, but you operate its servers. Elastic is a strong search and analytics stack (Elasticsearch for storage and search, Kibana for presentation) with security features — flexible, needing operational skill. Splunk is a mature commercial platform with powerful SPL search and a wide job market, its cost usually tied to ingested data volume. There is no absolute best; decide by data volume, team skill, budget, and retention and compliance needs.",
      "The most dangerous SIEM failures are silent: an agent stops sending and a device vanishes from view; a parser breaks after a source update so fields go empty and rules go blind without error; an index fills and recent data is dropped; a rule references a field name that differs in a new source. Mature teams monitor the platform itself: daily volume per source, unparsed-event ratio, and ingestion delay. A SIEM without health monitoring is a dashboard that may be off while you think the road is clear.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: طبّع حدثين مختلفين إلى حقول موحدة",
          en: "From zero: normalize two different events into unified fields",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: حدث Windows وحدث Linux بصيغتين مختلفتين لمعنى واحد: فشل دخول. (1) نعرّف الحدثين. (2) دالة تحويل لكل مصدر تخرج قاموسًا موحدًا: user وsrc_ip وresult. (3) قاعدة واحدة تعمل على الصيغة الموحدة. غيّر اسم حقل في مصدر دون تحديث محوّله ولاحظ انكسار القاعدة بصمت، وهو درس التطبيع كله.",
            "في Wazuh تسمى محوّلات التحليل Decoders وقواعده Rules، وفي Elastic خطوط Ingest Pipelines، وفي Splunk استخراجات حقول عند البحث أو الإدخال. الأسماء تختلف والمبدأ واحد: حوّل مرة عند الباب، واكتب قواعدك على حقول موحدة.",
          ],
          en: [
            "A small working example: a Windows event and a Linux event in two formats, one meaning: logon failure. (1) Define both events. (2) A converter per source emits a unified dictionary: user, src_ip, result. (3) One rule runs on the unified form. Rename a field in a source without updating its converter and watch the rule break silently — the whole normalization lesson.",
            "In Wazuh the converters are decoders with rules; in Elastic, ingest pipelines; in Splunk, field extractions at search or ingest time. Names differ, principle identical: convert once at the door, write rules on unified fields.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تطبيع حدثي Windows وLinux إلى حقول موحدة ثم قاعدة واحدة\nwin = {"EventID": 4625, "TargetUserName": "sara", "IpAddress": "203.0.113.9"}\nlinux = {"sshd_result": "Failed", "user": "omar", "from_ip": "198.51.100.4"}\n\ndef norm_win(e):  # محوّل مصدر Windows\n    return {"user": e["TargetUserName"], "src_ip": e["IpAddress"],\n            "result": "failure" if e["EventID"] == 4625 else "success"}\n\ndef norm_linux(e):  # محوّل مصدر Linux\n    return {"user": e["user"], "src_ip": e["from_ip"],\n            "result": "failure" if e["sshd_result"] == "Failed" else "success"}\n\nfor event in [norm_win(win), norm_linux(linux)]:\n    print(event)\n    if event["result"] == "failure":\n        print("  -> count toward guessing rule for", event["user"])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حدثان بصيغتين. (2-3) محوّل لكل مصدر يخرج الحقول الموحدة نفسها. (4) قاعدة الفشل تعمل على الناتج الموحد دون معرفة المصدر. هكذا تُكتب قاعدة واحدة لبيئة مختلطة بدل قاعدة لكل نظام.",
            en: "Line by line: (1) two events, two formats. (2-3) a converter per source emits the same unified fields. (4) the failure rule runs on unified output without knowing the source. That is how one rule serves a mixed environment instead of one rule per system.",
          },
          expectedOutput:
            "{'user': 'sara', 'src_ip': '203.0.113.9', 'result': 'failure'}\n  -> count toward guessing rule for sara\n{'user': 'omar', 'src_ip': '198.51.100.4', 'result': 'failure'}\n  -> count toward guessing rule for omar",
        },
      },
      {
        title: {
          ar: "اختيار المنصة بمعايير لا بانبهار",
          en: "Choosing a platform by criteria, not hype",
        },
        paragraphs: {
          ar: [
            "قرار المنصة يلزمك سنوات، فقيّمه بجدول معايير وأوزان قبل أي عرض بيعي. جرّب في مختبرك Wazuh أولًا لأنه مجاني ومتكامل: وكيل ومدير وفهرس ولوحة في حزمة موثقة، وستتعلم به المفاهيم التي تنتقل لأي منصة. ثم اقرأ وثائق Elastic وSplunk وقارن لغة البحث ونموذج الكلفة بوعي.",
            "احذر كلفة خفية: حجم البيانات اليومي مضروبًا في أيام الاحتفاظ يساوي تخزينك، والبحث السريع يحتاج أقراصًا سريعة وذاكرة. ترشيد المصادر وحقولها قبل الشراء أو التوسع يوفر أكثر من أي تفاوض سعري.",
          ],
          en: [
            "A platform decision binds you for years, so score it with criteria and weights before any sales demo. Try Wazuh first in your lab because it is free and integrated — agent, manager, indexer, dashboard in a documented bundle — and you will learn concepts that transfer anywhere. Then read Elastic and Splunk docs and compare search language and cost model knowingly.",
            "Beware hidden cost: daily data volume times retention days equals your storage, and fast search needs fast disks and memory. Rationalizing sources and fields before buying or scaling saves more than any price negotiation.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي منصة تناسب حالتك؟",
            en: "Decision: which platform fits your case?",
          },
          headers: {
            ar: ["الحالة", "الاختيار الأقرب", "لماذا"],
            en: ["Case", "Closest fit", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مختبر تعلم وميزانية صفر وفريق صغير",
                "Wazuh",
                "مفتوح المصدر ومتكامل وكيلًا وقواعد ولوحة",
              ],
              cellsEn: [
                "Learning lab, zero budget, small team",
                "Wazuh",
                "Open source and integrated: agent, rules, dashboard",
              ],
            },
            {
              cellsAr: [
                "فريق بحث وتحليل بيانات قوي أصلًا في Elastic",
                "Elastic Security",
                "مهارة موجودة ولغة KQL ومرونة فهرسة",
              ],
              cellsEn: [
                "Team already strong in Elastic search and analytics",
                "Elastic Security",
                "Existing skill, KQL language, indexing flexibility",
              ],
            },
            {
              cellsAr: [
                "مؤسسة كبيرة وسوق توظيف وميزانية ترخيص",
                "Splunk",
                "نضج تجاري ولغة SPL ودعم مدفوع",
              ],
              cellsEn: [
                "Large enterprise, hiring market, licence budget",
                "Splunk",
                "Commercial maturity, SPL language, paid support",
              ],
            },
            {
              cellsAr: [
                "حجم بيانات ضخم وكلفة إدخال حساسة جدًا",
                "ترشيد مصادر أولًا ثم قارن",
                "الكلفة تتبع الحجم في كل المنصات تقريبًا",
              ],
              cellsEn: [
                "Huge volume, ingestion cost very sensitive",
                "Rationalize sources first, then compare",
                "Cost follows volume on nearly every platform",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صحة المنظومة: راقب المراقِب",
          en: "Platform health: monitor the monitor",
        },
        paragraphs: {
          ar: [
            "ثلاثة مؤشرات صحة لا غنى عنها: حجم كل مصدر يوميًا مقارنة بمتوسطه، ونسبة الأحداث التي فشل تحليلها، وتأخر وصول البيانات من الحدث حتى قابلية البحث. انحراف أي منها تنبيه تشغيلي يعامل بجدية تنبيه أمني، لأن عمى البيانات يسبق كثيرًا من الاختراقات الناجحة.",
            "وثّق لكل مصدر: مالكه، وحقوله الموحدة، وحجمه المتوقع، ومدة احتفاظه، وحالات الكشف المعتمدة عليه. هذه الوثيقة الواحدة تختصر نصف أسئلة أي تحقيق أو تدقيق لاحق.",
          ],
          en: [
            "Three indispensable health indicators: daily volume per source versus its average, ratio of events that failed parsing, and delay from event to searchable. Deviation in any is an operational alert treated as seriously as a security alert, because data blindness precedes many successful compromises.",
            "Document for each source: owner, unified fields, expected volume, retention, and dependent use cases. That single document answers half the questions of any later investigation or audit.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تنبيه صمت لكل مصدر مهم",
            en: "A silence alert for every important source",
          },
          body: {
            ar: "إذا لم يصل من مصدر مهم أي حدث خلال ساعة في وقت عمل معتاد، نبّه فورًا؛ الصمت المفاجئ عطل أو عبث حتى يثبت العكس.",
            en: "If an important source sends nothing for an hour in normal working time, alert immediately; sudden silence is failure or tampering until proven otherwise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شراء المنصة قبل ترشيد المصادر",
          en: "Buying the platform before rationalizing sources",
        },
        body: {
          ar: "ستدفع تخزينًا وترخيصًا لضجيج لا يخدم كشفًا؛ حدد حالات الاستخدام والمصادر أولًا.",
          en: "You will pay storage and licence for noise serving no detection; define use cases and sources first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قواعد على حقول خام مختلفة",
          en: "Rules on differing raw fields",
        },
        body: {
          ar: "قاعدة لكل صيغة مصدر تتكاثر وتنكسر؛ طبّع أولًا واكتب على حقول موحدة.",
          en: "A rule per source format multiplies and breaks; normalize first, write on unified fields.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب تخزين الاحتفاظ", en: "Compute retention storage" },
        prompt: {
          ar: "مصدر يرسل 40 غيغابايت يوميًا وتريد احتفاظًا 90 يومًا مع نسخة احتياطية واحدة. احسب الحجم الكلي ببرنامج.",
          en: "A source sends 40 GB daily; you want 90-day retention plus one backup copy. Compute total size with a program.",
        },
        solution: {
          language: "python",
          code: '# حساب حجم التخزين: يومي × أيام × نسخ\ndaily_gb = 40\ndays = 90\ncopies = 2  # الأصل + نسخة احتياطية\ntotal_tb = daily_gb * days * copies / 1000\nprint(f"total={total_tb:.1f} TB")',
          explanation: {
            ar: "الناتج 7.2 تيرابايت؛ رقم واحد يكشف لماذا ترشيد المصادر قرار مالي قبل أن يكون تقنيًا.",
            en: "The result is 7.2 TB; one number shows why source rationalization is a financial decision before a technical one.",
          },
        },
      },
      {
        title: { ar: "شخّص عمى مفاجئًا", en: "Diagnose sudden blindness" },
        prompt: {
          ar: "توقفت تنبيهات فشل الدخول من خوادم Linux بعد تحديث نظام، بينما Windows يعمل. اذكر ثلاث فرضيات وفحص كل منها.",
          en: "Linux logon-failure alerts stopped after a system update while Windows works. Give three hypotheses and a check for each.",
        },
        solution: {
          language: "text",
          code: "1) تغيرت صيغة سطر auth.log فانكسر المحلّل: افحص نسبة غير المحلَّل وحقول user الفارغة.\n2) توقف الوكيل عن الإرسال: افحص حجم مصدر Linux اليومي وآخر حدث.\n3) تغير اسم حقل موحد في التحويل: قارن حدثًا خامًا حديثًا بحقوله الموحدة.\n1) Log format changed, parser broke. 2) Agent stopped sending. 3) Unified field renamed.",
          explanation: {
            ar: "الفرضيات مرتبة من الأرجح بعد تحديث: الصيغة ثم الوكيل ثم التحويل، ولكل فحص رقمي سريع.",
            en: "Hypotheses ordered by likelihood after an update: format, agent, transform — each with a quick numeric check.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقات SIEM: جمع وتطبيع وتخزين وفهرسة وبحث وكشف وعرض.",
      "Wazuh مجاني متكامل للمختبر، وElastic مرن، وSplunk تجاري ناضج؛ القرار بمعايير.",
      "التطبيع إلى حقول موحدة شرط قواعد محمولة عبر المصادر.",
      "راقب صحة المنظومة: حجم المصادر وغير المحلَّل وتأخر الوصول وصمت المصادر.",
    ],
    takeawaysEn: [
      "SIEM layers: collect, normalize, store, index, search, detect, present.",
      "Wazuh free and integrated for labs, Elastic flexible, Splunk mature commercial; decide by criteria.",
      "Normalization to unified fields enables portable rules across sources.",
      "Monitor platform health: source volume, unparsed ratio, ingestion delay, source silence.",
    ],
    glossary: [
      {
        term: "Normalization",
        termAr: "التطبيع / التوحيد",
        definition: {
          ar: "تحويل صيغ مصادر مختلفة إلى حقول موحدة المعنى والاسم.",
          en: "Converting varied source formats into fields with unified meaning and names.",
        },
      },
      {
        term: "Parser / Decoder",
        termAr: "المحلّل",
        definition: {
          ar: "مكوّن يفك سطرًا خامًا إلى حقول منظمة قابلة للبحث والقواعد.",
          en: "A component splitting a raw line into structured fields for search and rules.",
        },
      },
      {
        term: "Indexing",
        termAr: "الفهرسة",
        definition: {
          ar: "تنظيم الأحداث المخزنة لتسريع البحث عبر مليارات الأسطر.",
          en: "Organizing stored events to speed search across billions of lines.",
        },
      },
      {
        term: "Retention",
        termAr: "مدة الاحتفاظ",
        definition: {
          ar: "كم يومًا تبقى البيانات قابلة للبحث قبل حذفها أو أرشفتها.",
          en: "How many days data stays searchable before deletion or archiving.",
        },
      },
      {
        term: "Agent",
        termAr: "الوكيل",
        definition: {
          ar: "برنامج صغير على الجهاز يجمع سجلاته ويرسلها مركزيًا.",
          en: "A small program on a device collecting and shipping its logs centrally.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: فحص صحة مصادر SIEM مبسط (بيانات تجريبية)\n# python3 siem_health.py\nsources = {\n    "windows-security": {"today": 152000, "avg": 148000, "unparsed_pct": 0.4},\n    "linux-auth": {"today": 0, "avg": 21000, "unparsed_pct": 0.0},\n    "dns": {"today": 98000, "avg": 101000, "unparsed_pct": 7.5},\n}\nfor name, s in sources.items():\n    if s["today"] == 0:\n        print(f"CRITICAL silent source: {name}")\n    elif s["unparsed_pct"] > 2:\n        print(f"WARNING parser trouble: {name} unparsed={s[\'unparsed_pct\']}%")\n    else:\n        print(f"OK {name} today={s[\'today\']}")',
    quiz: [
      {
        questionAr: "ما وظيفة التطبيع (Normalization) في SIEM؟",
        questionEn: "What does normalization do in a SIEM?",
        optionsAr: [
          "توحيد حقول المصادر المختلفة لتعمل قاعدة واحدة",
          "تشفير السجلات قبل تخزينها على القرص الصلب في بيئة العمل المعتادة دون تحقق إضافي",
          "حذف الأحداث القديمة لتوفير مساحة التخزين",
          "رسم لوحات ملونة لعرض التنبيهات على الشاشة",
        ],
        optionsEn: [
          "Unifying different source fields so one rule works",
          "Encrypting logs before storing them on the hard disk in the usual work environment without extra checking",
          "Deleting old events to save storage space",
          "Drawing coloured dashboards to display alerts on screen",
        ],
        answer: 0,
        explanationAr: "التطبيع يوحّد أسماء الحقول ومعانيها عبر المصادر.",
        explanationEn:
          "Normalization unifies field names and meanings across sources.",
      },
      {
        questionAr: "أي وصف يناسب Wazuh؟",
        questionEn: "Which description fits Wazuh?",
        optionsAr: [
          "تجاري فقط ولا يعمل إلا بترخيص سنوي ضخم",
          "مفتوح المصدر ومتكامل وكيلًا وقواعد ولوحة",
          "أداة رسم شبكات لا علاقة لها بالسجلات",
          "خدمة بريد إلكتروني سحابية للشركات الصغيرة",
        ],
        optionsEn: [
          "Commercial only, running solely with a huge annual licence",
          "Open source and integrated: agent, rules, dashboard",
          "A network-drawing tool unrelated to logs",
          "A cloud email service for small companies",
        ],
        answer: 1,
        explanationAr: "Wazuh منظومة مفتوحة المصدر متكاملة مناسبة للمختبر.",
        explanationEn:
          "Wazuh is an integrated open-source stack fit for a lab.",
      },
      {
        questionAr: "توقفت تنبيهات مصدر واحد فجأة وبقي غيره يعمل. أول فحص؟",
        questionEn:
          "Alerts from one source suddenly stop while others work. First check?",
        optionsAr: [
          "إعادة تثبيت نظام تشغيل خادم SIEM كاملًا فورًا عند الاعتماد على الانطباع الأول وحده دائمًا",
          "حذف كل قواعد الكشف وإعادة كتابتها من الصفر",
          "حجم المصدر اليومي وآخر حدث ونسبة غير المحلَّل",
          "تجاهل الأمر ما دامت بقية المصادر تعمل جيدًا",
        ],
        optionsEn: [
          "Reinstall the whole SIEM server operating system immediately when relying on first impression alone, always",
          "Delete all detection rules and rewrite them from zero",
          "Source daily volume, last event, and unparsed ratio",
          "Ignore it while the other sources work well",
        ],
        answer: 2,
        explanationAr: "الصمت أو انكسار المحلّل أرجح الأسباب ويفحص برقم سريع.",
        explanationEn:
          "Silence or parser breakage is likeliest and checked by quick numbers.",
      },
      {
        questionAr: "كلفة SIEM ترتبط غالبًا بأي عامل؟",
        questionEn: "SIEM cost is usually tied to which factor?",
        optionsAr: [
          "عدد ألوان لوحة العرض المستخدمة في المركز في أغلب أيام العمل العادية دون مراجعة",
          "لغة واجهة المستخدم المختارة عند التثبيت",
          "اسم الشركة المصنعة وحده دون أي عامل آخر",
          "حجم البيانات اليومي مضروبًا في مدة الاحتفاظ",
        ],
        optionsEn: [
          "Number of dashboard colours used in the centre on most ordinary working days without review",
          "User-interface language chosen at installation",
          "Manufacturer name alone with no other factor",
          "Daily data volume multiplied by retention period",
        ],
        answer: 3,
        explanationAr:
          "الحجم والاحتفاظ يحددان التخزين والترخيص في أغلب النماذج.",
        explanationEn:
          "Volume and retention drive storage and licensing in most models.",
      },
    ],
  },
  {
    slug: "mitre-attack-mapping-from-zero",
    titleAr: "إطار MITRE ATT&CK (MITRE ATT&CK): خريطة المهاجم من الصفر",
    titleEn: "MITRE ATT&CK: The Attacker Map from Zero",
    summaryAr:
      "إطار MITRE ATT&CK موسوعة منظمة لأساليب المهاجمين الحقيقيين: تكتيكات (Tactics) هي الهدف، وتقنيات (Techniques) هي الطريقة. تتعلم قراءة المصفوفة، وربط تنبيه بتقنية مرقمة، وبناء خريطة تغطية تكشف عماك بصدق.",
    summaryEn:
      "MITRE ATT&CK is an organized encyclopedia of real attacker behaviour: tactics are the goal, techniques are the method. Learn to read the matrix, map an alert to a numbered technique, and build a coverage map that honestly reveals your blindness.",
    duration: "80 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "الدروس السابقة: مصادر البيانات وSIEM والتنبيهات.",
      "لا حاجة لخبرة هجومية؛ الإطار يُقرأ دفاعيًا هنا.",
    ],
    prerequisitesEn: [
      "Previous lessons: data sources, SIEM, and alerts.",
      "No offensive experience needed; the framework is read defensively here.",
    ],
    objectivesAr: [
      "تمييز التكتيك (Tactic) عن التقنية (Technique) والتقنية الفرعية.",
      "قراءة مصفوفة ATT&CK من الاستطلاع حتى التأثير بترتيب منطقي.",
      "ربط تنبيهات واقعية بتقنيات مرقمة مثل T1110 وT1059.001.",
      "بناء خريطة تغطية وقياس نسبة التقنيات المرصودة بصدق.",
    ],
    objectivesEn: [
      "Distinguish tactic, technique, and sub-technique.",
      "Read the ATT&CK matrix from reconnaissance to impact in logical order.",
      "Map realistic alerts to numbered techniques such as T1110 and T1059.001.",
      "Build a coverage map and honestly measure observed-technique ratio.",
    ],
    explanationAr: [
      "منظمة MITRE غير الربحية جمعت من تقارير هجمات حقيقية موسوعة اسمها ATT&CK، وكل حرف فيها له معنى: Adversarial Tactics, Techniques, and Common Knowledge أي تكتيكات الخصم وتقنياته والمعرفة المشتركة بها. الفكرة عبقرية في بساطتها: بدل وصف كل هجوم كقصة فريدة، فكّكه إلى أهداف وطرق تتكرر. التكتيك (Tactic) هو «لماذا»: هدف مرحلي مثل الوصول الأولي (Initial Access) أو الثبات (Persistence) أو سرقة البيانات (Exfiltration). التقنية (Technique) هي «كيف»: طريقة محددة مثل تخمين كلمات المرور، ولها رقم ثابت مثل T1110، ولها أحيانًا تقنيات فرعية أدق مثل T1059.001 لتشغيل PowerShell.",
      "المصفوفة (Matrix) جدول أعمدته التكتيكات مرتبة تقريبًا بترتيب سير الهجوم: استطلاع، تطوير موارد، وصول أولي، تنفيذ، ثبات، رفع صلاحية، إخفاء أثر، سرقة اعتماد، اكتشاف، حركة جانبية، جمع، قيادة وتحكم، تسريب، تأثير. المهاجم لا يمر بها كلها ولا بالترتيب دائمًا، لكنها خريطة أسئلة: إذا رأيت تنفيذًا مريبًا فاسأل عن الوصول قبله والثبات بعده. كل تقنية في موقع attack.mitre.org لها وصف وأمثلة واقعية ومصادر بيانات ترصدها وطرق تخفيف (Mitigations) تقللها.",
      "قيمة الإطار للفريق الأزرق ثلاثية: لغة مشتركة دقيقة بدل «هجوم خطير» الغامضة، وخريطة تغطية (Coverage Map) تلوّن التقنيات التي ترصدها قواعدك فعلًا وتكشف الفراغات، وأولوية بناء: لا تبنِ كشفًا لتقنية نادرة بينما تخمين كلمات المرور عندك أعمى. تحذير صدق: تلوين خلية لأن قاعدة تحمل رقم التقنية لا يعني أنك ترصدها فعلًا؛ التغطية الحقيقية تُثبت باختبار محاكاة آمن في المختبر كما سيأتي في درس التحقق.",
    ],
    explanationEn: [
      "The non-profit MITRE built ATT&CK from real attack reports; the name means Adversarial Tactics, Techniques, and Common Knowledge. Its idea is elegantly simple: instead of describing each attack as a unique story, decompose it into recurring goals and methods. A tactic is the 'why': a phase goal such as Initial Access, Persistence, or Exfiltration. A technique is the 'how': a specific method such as password guessing, with a stable number like T1110, sometimes with finer sub-techniques such as T1059.001 for PowerShell execution.",
      "The matrix is a table whose columns are tactics, roughly in attack order: Reconnaissance, Resource Development, Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, Impact. Attackers do not pass through all of them, nor always in order, but it is a question map: if you see suspicious execution, ask about access before it and persistence after it. Each technique page on attack.mitre.org has a description, real examples, data sources that detect it, and mitigations that reduce it.",
      "The framework's blue-team value is threefold: a precise shared language instead of vague 'serious attack'; a coverage map colouring techniques your rules actually detect and revealing gaps; and build priority — do not build detection for a rare technique while password guessing is blind in your environment. Honesty warning: colouring a cell because a rule carries a technique number does not mean you truly detect it; real coverage is proven by safe lab simulation, as the validation lesson will show.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اربط ثلاثة تنبيهات بتقنياتها",
          en: "From zero: map three alerts to their techniques",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: قاموس يربط وصف تنبيه بتقنية. (1) نعرّف الربط. (2) نطبع كل تنبيه مع رقمه وتكتيكه. (3) نسأل سؤال الخريطة: أي تكتيك لم يظهر؟ غيّر وصفًا وشغّل مجددًا. الأرقام هنا حقيقية من الإطار: T1110 تخمين كلمات المرور ضمن سرقة الاعتماد، وT1059.001 PowerShell ضمن التنفيذ، وT1547.001 مفاتيح تشغيل تلقائي في السجل ضمن الثبات.",
            "تمرين قراءة: افتح attack.mitre.org وابحث عن T1110 واقرأ وصفها ومصادر بياناتها؛ ستجد أحداث دخول فاشلة، وهي بالضبط ما جمعته في الدروس السابقة. هكذا تتحول المصادر من «سجلات عندنا» إلى «عيون على تقنيات مسماة».",
          ],
          en: [
            "A small working example: a dictionary mapping alert descriptions to techniques. (1) Define the mapping. (2) Print each alert with its number and tactic. (3) Ask the map question: which tactic never appeared? Change a description and rerun. The numbers are real: T1110 Brute Force under Credential Access, T1059.001 PowerShell under Execution, T1547.001 Registry Run Keys under Persistence.",
            "Reading exercise: open attack.mitre.org, search T1110, and read its description and data sources; you will find failed logons — exactly what earlier lessons collected. That is how sources turn from 'logs we have' into 'eyes on named techniques'.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ربط تنبيهات تجريبية بتقنيات MITRE ATT&CK الحقيقية\nalerts = [\n    ("50 failed logons then success", "T1110", "Credential Access"),\n    ("PowerShell encoded command", "T1059.001", "Execution"),\n    ("New Run key in registry", "T1547.001", "Persistence"),\n]\nfor name, technique, tactic in alerts:\n    print(f"{technique:10s} {tactic:18s} {name}")\nseen_tactics = {tactic for _, _, tactic in alerts}\nprint("tactics covered:", len(seen_tactics), "of 14")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثلاثة تنبيهات بأرقام تقنياتها وتكتيكاتها. (2) طباعة مرتبة. (3) عدّ التكتيكات المغطاة من أربعة عشر. الرقم الصغير ليس فشلًا بل بداية خريطة صادقة تُبنى تقنية تقنية بالأولوية.",
            en: "Line by line: (1) three alerts with technique numbers and tactics. (2) tidy printing. (3) count covered tactics of fourteen. The small number is not failure but the start of an honest map built technique by technique by priority.",
          },
          expectedOutput:
            "T1110      Credential Access  50 failed logons then success\nT1059.001  Execution          PowerShell encoded command\nT1547.001  Persistence        New Run key in registry\ntactics covered: 3 of 14",
        },
      },
      {
        title: {
          ar: "خريطة التغطية: من التلوين إلى الإثبات",
          en: "Coverage map: from colouring to proof",
        },
        paragraphs: {
          ar: [
            "ابنِ خريطتك بثلاث درجات لا بلونين: مرصودة ومختبَرة بمحاكاة آمنة، وقاعدة موجودة غير مختبَرة، وعمياء بلا مصدر أو قاعدة. الدرجة الوسطى أخطرها لأنها تمنح ثقة غير مثبتة. رتّب سد الفراغات بثلاثة عوامل: شيوع التقنية في هجمات قطاعك، وتوفر مصدر بياناتها عندك، وأثرها إن نجحت.",
            "أداة ATT&CK Navigator الرسمية ترسم المصفوفة وتلوّنها وتستورد طبقات جاهزة، وهي مجانية من MITRE. استخدمها للعرض على الإدارة بلغة الخطر: «نرصد كذا ونعمى عن كذا وخطة السد كذا» بدل أرقام تنبيهات لا تعني شيئًا لغير المتخصص.",
          ],
          en: [
            "Build your map in three grades, not two colours: detected and tested by safe simulation; rule exists but untested; blind with no source or rule. The middle grade is most dangerous because it grants unproven confidence. Order gap-filling by three factors: technique prevalence in your sector's attacks, whether its data source exists for you, and its impact if it succeeds.",
            "The official ATT&CK Navigator draws and colours the matrix and imports ready layers, free from MITRE. Use it to brief management in risk language — 'we detect this, are blind to that, and the filling plan is this' — instead of alert counts meaningless to non-specialists.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي فراغ تسد أولًا؟",
            en: "Decision: which gap do you fill first?",
          },
          headers: {
            ar: ["الحالة", "الأولوية", "لماذا"],
            en: ["Case", "Priority", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقنية شائعة ومصدرها عندك وقاعدتها غائبة",
                "الأولى فورًا",
                "ثمرة قريبة: بيانات موجودة تنتظر قاعدة",
              ],
              cellsEn: [
                "Common technique, source present, rule missing",
                "First, now",
                "Low-hanging fruit: data waiting for a rule",
              ],
            },
            {
              cellsAr: [
                "تقنية شائعة لكن مصدر بياناتها غير مجمّع",
                "الثانية: اجمع المصدر",
                "لا قاعدة بلا بيانات مهما كانت ذكية",
              ],
              cellsEn: [
                "Common technique but its data source not collected",
                "Second: collect the source",
                "No rule without data, however clever",
              ],
            },
            {
              cellsAr: [
                "قاعدة موجودة تحمل رقم تقنية ولم تُختبر",
                "اختبرها قبل أي بناء جديد",
                "ثقة غير مثبتة أخطر من عمى معروف",
              ],
              cellsEn: [
                "Rule carries a technique number but untested",
                "Test it before new building",
                "Unproven confidence beats known blindness in danger",
              ],
            },
            {
              cellsAr: [
                "تقنية نادرة في قطاعك وأثرها محدود",
                "أخّرها ووثّق القرار",
                "الأولوية للخطر الحقيقي لا لاكتمال التلوين",
              ],
              cellsEn: [
                "Rare technique in your sector, limited impact",
                "Defer and document",
                "Priority is real risk, not complete colouring",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود الإطار: ما لا يقوله ATT&CK",
          en: "Framework limits: what ATT&CK does not say",
        },
        paragraphs: {
          ar: [
            "الإطار يصف سلوك المهاجم ولا يقيس احتمال هجومك ولا يغني عن فهم بيئتك: تقنية خطيرة عالميًا قد تكون مستحيلة عندك بضوابط وقائية، وتقنية بسيطة قد تكون بابك المفتوح. كذلك لا يغطي كل شيء: ثغرات منتجات محددة وأخطاء إعداداتك الخاصة تحتاج إدارة ثغرات وضبطًا بجانبه.",
            "استخدمه خريطة أسئلة لا قائمة حفظ: عند كل تنبيه اسأل ما تقنيته؟ وما قبلها وبعدها المحتمل؟ وأي مصدر يؤكدها؟ بهذه الأسئلة الثلاثة يتحول الإطار من ملصق على الحائط إلى أداة تحقيق يومية.",
          ],
          en: [
            "The framework describes attacker behaviour; it does not measure your attack likelihood nor replace understanding your environment: a globally dangerous technique may be impossible for you due to preventive controls, and a simple one may be your open door. It also does not cover everything: specific product vulnerabilities and your own misconfigurations need vulnerability management and hardening beside it.",
            "Use it as a question map, not a memorization list: for each alert ask its technique, its likely before and after, and which source confirms it. With those three questions the framework turns from a wall poster into a daily investigation tool.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "الرقم لغة مشتركة لا زخرفة",
            en: "The number is a shared language, not decoration",
          },
          body: {
            ar: "اكتب رقم التقنية في عنوان القاعدة ووصفها وتقرير الحادث؛ بعد أشهر ستقرأ تاريخك الأمني كقصة مفهومة لا كومة تنبيهات.",
            en: "Write the technique number in the rule title, description, and incident report; months later your security history reads as a comprehensible story, not a pile of alerts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تلوين الخريطة بلا اختبار",
          en: "Colouring the map without testing",
        },
        body: {
          ar: "قاعدة تحمل رقم تقنية قد تكون مكسورة منذ شهور؛ التغطية تُثبت بمحاكاة آمنة في المختبر لا بالنية.",
          en: "A rule carrying a technique number may have been broken for months; coverage is proven by safe lab simulation, not intent.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حفظ الأرقام بدل فهم السلوك",
          en: "Memorizing numbers instead of behaviour",
        },
        body: {
          ar: "الرقم وسيلة تواصل؛ الفهم الحقيقي أن تصف سلوك المهاجم ومصدر رصده دون النظر للرقم.",
          en: "The number is a communication aid; real understanding is describing attacker behaviour and its data source without looking it up.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب نسبة التغطية الصادقة",
          en: "Compute honest coverage",
        },
        prompt: {
          ar: "عندك 40 تقنية مستهدفة: 18 مختبَرة، و9 قواعد غير مختبَرة، والباقي أعمى. احسب النسب الثلاث ببرنامج.",
          en: "You target 40 techniques: 18 tested, 9 untested rules, the rest blind. Compute the three ratios with a program.",
        },
        solution: {
          language: "python",
          code: '# نسب التغطية بثلاث درجات صادقة\ntotal, tested, untested = 40, 18, 9\nblind = total - tested - untested\nprint(f"tested={tested/total:.0%} untested={untested/total:.0%} blind={blind/total:.0%}")',
          explanation: {
            ar: "المختبَرة 45% وغير المختبَرة 22% والعمياء 33%؛ عرض الدرجات الثلاث أصدق من رقم تغطية واحد مضلل.",
            en: "Tested 45%, untested 22%, blind 33%; showing three grades is honester than one misleading coverage number.",
          },
        },
      },
      {
        title: { ar: "اربط تنبيهين", en: "Map two alerts" },
        prompt: {
          ar: "اربط بتقنية وتكتيك: (أ) مسح سجل التدقيق، (ب) إنشاء حساب جديد بصلاحية مدير. ابحث في attack.mitre.org وتحقق.",
          en: "Map to technique and tactic: (a) audit log cleared, (b) new account created with admin rights. Search attack.mitre.org and verify.",
        },
        solution: {
          language: "text",
          code: "(أ) T1070.001 مسح سجلات Windows ضمن إخفاء الأثر Defense Evasion.\n(ب) T1136 إنشاء حساب ضمن الثبات Persistence (وفرعها المحلي T1136.001).\n(a) T1070.001 Clear Windows Event Logs, Defense Evasion. (b) T1136 Create Account, Persistence.",
          explanation: {
            ar: "التحقق من الموقع الرسمي عادة مهنية؛ الأرقام تتحدث وتُضاف تقنيات فرعية عبر الإصدارات.",
            en: "Verifying on the official site is a professional habit; numbers evolve and sub-techniques are added across versions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكتيك هو الهدف «لماذا»، والتقنية هي الطريقة «كيف» برقم ثابت.",
      "المصفوفة خريطة أسئلة: ما قبل التنبيه وما بعده المحتمل؟",
      "خريطة التغطية بثلاث درجات: مختبَرة، وغير مختبَرة، وعمياء.",
      "الأولوية بشيوع التقنية وتوفر مصدرها وأثرها، لا باكتمال التلوين.",
    ],
    takeawaysEn: [
      "Tactic is the goal ('why'); technique is the method ('how') with a stable number.",
      "The matrix is a question map: what likely came before and after the alert?",
      "Coverage map in three grades: tested, untested, blind.",
      "Prioritize by prevalence, source availability, and impact — not complete colouring.",
    ],
    glossary: [
      {
        term: "Tactic",
        termAr: "التكتيك",
        definition: {
          ar: "هدف مرحلي للمهاجم مثل الثبات أو سرقة البيانات: «لماذا».",
          en: "An attacker's phase goal such as persistence or exfiltration: the 'why'.",
        },
      },
      {
        term: "Technique",
        termAr: "التقنية",
        definition: {
          ar: "طريقة محددة لتحقيق تكتيك، برقم ثابت مثل T1110: «كيف».",
          en: "A specific method to achieve a tactic, with a stable number like T1110: the 'how'.",
        },
      },
      {
        term: "Sub-technique",
        termAr: "التقنية الفرعية",
        definition: {
          ar: "صورة أدق من تقنية مثل T1059.001 لتشغيل PowerShell.",
          en: "A finer variant of a technique, such as T1059.001 for PowerShell.",
        },
      },
      {
        term: "Mitigation",
        termAr: "التخفيف",
        definition: {
          ar: "ضابط وقائي يقلل نجاح تقنية أو أثرها قبل حدوثها.",
          en: "A preventive control reducing a technique's success or impact beforehand.",
        },
      },
      {
        term: "ATT&CK Navigator",
        termAr: "متصفح المصفوفة",
        definition: {
          ar: "أداة MITRE الرسمية لرسم المصفوفة وتلوين التغطية وعرضها.",
          en: "MITRE's official tool to draw the matrix and colour coverage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: خريطة تغطية مبسطة بثلاث درجات (بيانات تجريبية)\n# python3 coverage.py\ncoverage = {\n    "T1110 Brute Force": "tested",\n    "T1059.001 PowerShell": "tested",\n    "T1547.001 Run Keys": "untested",\n    "T1070.001 Clear Logs": "tested",\n    "T1048 Exfiltration": "blind",\n    "T1021 Remote Services": "untested",\n}\nfrom collections import Counter\ncounts = Counter(coverage.values())\nfor grade in ["tested", "untested", "blind"]:\n    print(grade, counts.get(grade, 0))\nprint("next: test untested rules in lab before building new ones")',
    quiz: [
      {
        questionAr: "ما الفرق بين التكتيك والتقنية؟",
        questionEn: "What distinguishes tactic from technique?",
        optionsAr: [
          "التكتيك هدف «لماذا» والتقنية طريقة «كيف» مرقمة",
          "التكتيك طريقة مرقمة والتقنية هدف عام واسع",
          "لا فرق، هما اسمان لشيء واحد في الإطار",
          "التكتيك للمدافعين فقط والتقنية للمهاجمين فقط بحسب ما تقوله الواجهة في لحظتها الأولى",
        ],
        optionsEn: [
          "Tactic is the goal 'why'; technique is a numbered method 'how'",
          "Tactic is a numbered method; technique is a broad general goal",
          "No difference; two names for one thing in the framework",
          "Tactics are only for defenders, techniques only for attackers according to what the interface says at first glance",
        ],
        answer: 0,
        explanationAr: "التكتيك غاية مرحلية والتقنية وسيلة محددة برقم ثابت.",
        explanationEn:
          "Tactic is a phase goal; technique is a specific numbered method.",
      },
      {
        questionAr: "تنبيه تخمين كلمات مرور متكرر. أي تقنية؟",
        questionEn: "Repeated password-guessing alert. Which technique?",
        optionsAr: ["T1059.001", "T1110", "T1547.001", "T1070.001"],
        optionsEn: ["T1059.001", "T1110", "T1547.001", "T1070.001"],
        answer: 1,
        explanationAr: "T1110 تخمين كلمات المرور ضمن تكتيك سرقة الاعتماد.",
        explanationEn: "T1110 Brute Force under Credential Access.",
      },
      {
        questionAr: "قاعدة تحمل رقم تقنية ولم تُختبر قط. درجتها في الخريطة؟",
        questionEn:
          "A rule carries a technique number but was never tested. Its map grade?",
        optionsAr: [
          "مرصودة ومثبتة التغطية بالكامل واليقين",
          "عمياء تمامًا كأن لا قاعدة موجودة أصلًا في بيئة العمل المعتادة دون تحقق إضافي",
          "غير مختبَرة: ثقة غير مثبتة تحتاج محاكاة آمنة",
          "تُحذف من الخريطة حتى تُنسى نهائيًا",
        ],
        optionsEn: [
          "Detected with fully proven coverage and certainty",
          "Completely blind as if no rule existed at all in the usual work environment without extra checking",
          "Untested: unproven confidence needing safe simulation",
          "Removed from the map until forgotten forever",
        ],
        answer: 2,
        explanationAr: "الدرجة الوسطى أخطرها لأنها تمنح ثقة بلا إثبات.",
        explanationEn:
          "The middle grade is most dangerous: confidence without proof.",
      },
      {
        questionAr: "أي فراغ يُسد أولًا عادة؟",
        questionEn: "Which gap is usually filled first?",
        optionsAr: [
          "تقنية نادرة جدًا بلا مصدر بيانات متاح",
          "أي تقنية تلوّن الخريطة أسرع بصريًا فقط كما يبدو من أول نظرة سريعة على التنبيه",
          "لا أولوية، كل الفراغات متساوية دائمًا",
          "تقنية شائعة ومصدرها موجود وقاعدتها غائبة",
        ],
        optionsEn: [
          "A very rare technique with no available data source",
          "Any technique colouring the map fastest visually only as it appears from a first quick look at the alert",
          "No priority; all gaps are always equal",
          "A common technique, source present, rule missing",
        ],
        answer: 3,
        explanationAr: "الشائعة ذات المصدر الموجود ثمرة قريبة عالية القيمة.",
        explanationEn:
          "Common with source present is high-value low-hanging fruit.",
      },
    ],
  },
];
