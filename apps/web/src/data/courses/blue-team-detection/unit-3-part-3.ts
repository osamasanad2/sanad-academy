import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 3 part 3: data quality and capstone. */
export const blueTeamDetectionUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "data-quality-cost-detection",
    titleAr:
      "جودة البيانات وكلفة الكشف (Data Quality and Cost): عمى صامت وميزانية واعية",
    titleEn: "Data Quality and Cost: Silent Blindness and a Conscious Budget",
    summaryAr:
      "قواعد عظيمة على بيانات مكسورة عمى واثق. تتعلم أبعاد جودة بيانات أمنية، ومراقبة محللات وحقول فارغة وتأخر وصول، وترشيد حجم وكلفة تخزين واحتفاظ بلا التضحية بكشف حيوي، وقرارات مصدر بمعايير قيمة.",
    summaryEn:
      "Great rules on broken data are confident blindness. Learn security data-quality dimensions, monitoring parsers, empty fields, and ingestion delay, and rationalizing volume, storage, and retention cost without sacrificing vital detection, with source decisions by value criteria.",
    duration: "80 دقيقة",
    source:
      "https://documentation.wazuh.com/current/getting-started/architecture.html",
    prerequisitesAr: [
      "صحة SIEM ومحللات وصمت مصادر من الوحدة الأولى.",
      "ضجيج قواعد ودقتها ومقاييس كشف من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "SIEM health, parsers, and source silence from Unit 1.",
      "Rule noise, precision, and detection metrics from earlier lessons.",
    ],
    objectivesAr: [
      "تسمية أبعاد جودة بيانات: اكتمال وصحة وحداثة واتساق وتوفر.",
      "مراقبة نسبة غير محلَّل وحقول فارغة وتأخر وصول بتنبيهات صحة.",
      "ترشيد حجم بتصفية ضجيج معروف وحقول زائدة بلا قتل إشارة.",
      "قرار مصدر بقيمة كشف وكلفة وحجم واحتفاظ موثق.",
    ],
    objectivesEn: [
      "Name data-quality dimensions: completeness, correctness, timeliness, consistency, availability.",
      "Monitor unparsed ratio, empty fields, and ingestion delay with health alerts.",
      "Rationalize volume by filtering known noise and excess fields without killing signal.",
      "Decide sources by detection value, cost, volume, and documented retention.",
    ],
    explanationAr: [
      "جودة بيانات أمنية خمسة أبعاد: اكتمال (Completeness) وصول كل أحداث مصدر وحقولها، وصحة (Correctness) قيم في حقولها الصحيحة لا مزاحة، وحداثة (Timeliness) وصول سريع قابل بحث، واتساق (Consistency) أسماء حقول موحدة عبر مصادر، وتوفر (Availability) مصدر حي لا صامت. انكسار أي بعد عمى جزئي: محلّل مكسور يفرغ حقل مستخدم فتصمت قواعد هوية، وتأخر ساعة يجعل تنبيهًا لحظيًا تقريرًا تاريخيًا، وحقل باسمين يفرق عدّ تخمين على قاعدتين نصف عمياوين.",
      "مراقبة جودة آلية بأرقام يومية لكل مصدر: حجم مقابل متوسط، ونسبة غير محلَّل، ونسبة فراغ حقول حاسمة، وزمن تأخر وصول وسيط وأقصى، وآخر حدث. عتبات تنبيه صحة تعامل كتنبيهات أمنية بمالك ووقت إصلاح؛ مصدر ميت أسبوعًا بلا تنبيه فشل منظومة لا حادث فرد. اختبار إيجابي معروف دوري لكل مصدر حيوي يثبت سلسلة كاملة من حدث إلى بحث إلى تنبيه.",
      "كلفة كشف حجم يومي في احتفاظ في نسخ في بحث سريع، وترشيدها بلا قتل إشارة: صفِّ ضجيجًا معروفًا عند المصدر أو الوكيل قبل إرسال مكلف، واحذف حقولًا ضخمة لا تخدم كشفًا ولا تحقيقًا، وخفف احتفاظًا ساخنًا سريعًا لأرشيف أرخص أبطأ بعد مدة، واجمع مصادر بقيمة كشف مثبتة لا فضول جمع شامل. كل ترشيد يوثق أثره على قواعد معتمدة ويختبر قبل وبعد؛ توفير يعمّي قاعدة حيوية خسارة متنكرة وفورات.",
    ],
    explanationEn: [
      "Security data quality has five dimensions: completeness — all source events and fields arriving; correctness — values in right fields, not shifted; timeliness — fast arrival, searchable; consistency — unified field names across sources; availability — a live, non-silent source. Breaking any dimension is partial blindness: a broken parser empties the user field silencing identity rules, an hour's delay turns a real-time alert into a history report, a field with two names splits guessing counts across two half-blind rules.",
      "Automated quality monitoring with daily numbers per source: volume versus average, unparsed ratio, critical-field emptiness ratio, median and maximum ingestion delay, last event. Health-alert thresholds treated like security alerts with owner and fix time; a source dead a week without alerting is a system failure, not an individual incident. A periodic known-positive test per vital source proves the full chain from event to search to alert.",
      "Detection cost is daily volume times retention times copies times fast search; rationalize without killing signal: filter known noise at source or agent before expensive shipping, drop huge fields serving no detection or investigation, tier hot fast retention to cheaper slower archive after a period, and collect sources by proven detection value, not collect-everything curiosity. Every rationalization documents its effect on dependent rules and tests before and after; savings blinding a vital rule are loss disguised as savings.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحص جودة مصدر بأرقام يومية",
          en: "From zero: source quality check with daily numbers",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: مصادر تجريبية بمؤشرات جودة. (1) لكل مصدر حجم ونسبة غير محلَّل وفراغ حقل حاسم وتأخر. (2) حكم صحة بعتبات. (3) طباعة قرار إصلاح. غيّر مؤشرًا وشغّل مجددًا. أرقام بسيطة يومية تمنع عمى أسابيع صامتًا.",
            "عتبات بداية عملية: غير محلَّل فوق 2% تحذير، وفراغ حقل حاسم فوق 5% تحذير، وتأخر وسيط فوق 15 دقيقة لمصدر لحظي تحذير، وصمت ساعة في وقت عمل حرج. اضبطها على خط أساس بيئتك بعد أسبوعين قياس.",
          ],
          en: [
            "A small working example: sample sources with quality indicators. (1) Per source volume, unparsed ratio, critical-field emptiness, delay. (2) Health verdict by thresholds. (3) Print fix decision. Change an indicator and rerun. Simple daily numbers prevent weeks of silent blindness.",
            "Practical starting thresholds: unparsed above 2% warning, critical-field emptiness above 5% warning, median delay above 15 minutes for a real-time source warning, one hour silence in working time critical. Tune them to your environment baseline after two weeks of measurement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص جودة مصادر يومي بعتبات صحة واضحة\nsources = {\n    "windows-security": {"unparsed": 0.4, "empty_user": 0.1, "delay_min": 2},\n    "linux-auth": {"unparsed": 8.0, "empty_user": 12.0, "delay_min": 3},\n    "dns": {"unparsed": 0.2, "empty_user": 0.0, "delay_min": 65},\n}\nfor name, q in sources.items():\n    issues = []\n    if q["unparsed"] > 2: issues.append(f"unparsed {q[\'unparsed\']}%")\n    if q["empty_user"] > 5: issues.append(f"empty_user {q[\'empty_user\']}%")\n    if q["delay_min"] > 15: issues.append(f"delay {q[\'delay_min\']}m")\n    print(name, "OK" if not issues else "FIX: " + ", ".join(issues))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثلاثة مصادر بمؤشرات جودة. (2) عتبات غير محلَّل وفراغ وتأخر. (3) مصدر سليم، وLinux محلّله مكسور، وDNS متأخر ساعة. كل مشكلة بمالك إصلاح ووقت، لا ملاحظة عابرة في لوحة.",
            en: "Line by line: (1) three sources with quality indicators. (2) unparsed, emptiness, delay thresholds. (3) one healthy source, Linux parser broken, DNS delayed an hour. Each issue gets a fix owner and time, not a passing dashboard note.",
          },
          expectedOutput:
            "windows-security OK\nlinux-auth FIX: unparsed 8.0%, empty_user 12.0%\ndns FIX: delay 65m",
        },
      },
      {
        title: {
          ar: "ترشيد حجم بلا قتل إشارة",
          en: "Volume rationalization without killing signal",
        },
        paragraphs: {
          ar: [
            "رشّد بترتيب أمان: أولًا أحداث ضجيج معروف بلا قيمة كشف موثقة كفحوص صحة متكررة كل ثانية، ثم حقول ضخمة لا قاعدة ولا تحقيق يستخدمها، ثم تكرار متماثل يلخص بعدّ، وأخيرًا احتفاظ متدرج ساخن وبارد. قبل كل ترشيد اسأل قواعد معتمدة على المصدر واختبرها بعده بحدث إيجابي معروف؛ ترشيد بلا اختبار مقامرة بعمى.",
            "وثّق قرار ترشيد بسبب وحجم موفر وقواعد متأثرة وتاريخ مراجعة؛ حاجة تحقيق مستقبلية قد تعيد مصدرًا رشّدته اليوم بوعي لا بندم.",
          ],
          en: [
            "Rationalize in safety order: first known-noise events with no documented detection value such as per-second health checks, then huge fields no rule or investigation uses, then identical repetition summarized by counting, finally tiered hot/cold retention. Before each rationalization ask dependent rules and test them after with a known-positive event; untested rationalization gambles with blindness.",
            "Document each rationalization decision with reason, saved volume, affected rules, and review date; a future investigation need may restore a source you rationalized today knowingly, not regretfully.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مصدر يستحق كلفته؟",
            en: "Decision: is a source worth its cost?",
          },
          headers: {
            ar: ["الحالة", "القرار", "لماذا"],
            en: ["Case", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مصدر يخدم قواعد مختبَرة وحوادث حقيقية",
                "ابقِ وراقب جودته",
                "قيمة كشف مثبتة تبرر حجمًا واحتفاظًا",
              ],
              cellsEn: [
                "Source serving tested rules and real incidents",
                "Keep and monitor quality",
                "Proven detection value justifies volume and retention",
              ],
            },
            {
              cellsAr: [
                "مصدر ضخم بلا قاعدة ولا تحقيق منذ سنة",
                "رشّد أو أوقف موثقًا",
                "كلفة بلا قيمة جمع فضولي لا كشف",
              ],
              cellsEn: [
                "Huge source, no rule or investigation for a year",
                "Rationalize or stop, documented",
                "Cost without value is curiosity collection, not detection",
              ],
            },
            {
              cellsAr: [
                "حقل ضخم لا يستخدمه كشف ولا تحقيق",
                "احذف الحقل واختبر قواعد",
                "توفير حجم بلا فقدان إشارة مثبت بالاختبار",
              ],
              cellsEn: [
                "Huge field used by no detection or investigation",
                "Drop field, test rules",
                "Volume saving with no signal loss, proven by test",
              ],
            },
            {
              cellsAr: [
                "مصدر حيوي محلّله مكسور أسبوعًا",
                "إصلاح عاجل كحادث عمى",
                "قواعد معتمدة عمياء ولو بدت المنصة خضراء",
              ],
              cellsEn: [
                "Vital source parser broken a week",
                "Urgent fix as blindness incident",
                "Dependent rules are blind however green the platform looks",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "احتفاظ متدرج وتحقيق متأخر",
          en: "Tiered retention and late investigation",
        },
        paragraphs: {
          ar: [
            "اختراق يكتشف بعد أسابيع يحتاج بيانات قديمة؛ احتفاظ قصير جدًا يمحو قصة بدايته. تدرج عملي: بحث سريع ساخن لأسابيع، وأرشيف أرخص أبطأ لأشهر يستعاد عند تحقيق، وحذف موثق بعد مدة قانونية وسياسة خصوصية. وازن كلفة أرشيف باحتمال تحقيق متأخر وأثره، لا برغبة تخزين أبدي لكل شيء.",
            "اختبر استعادة أرشيف مرة قبل حادث يحتاجها؛ أرشيف لا يستعاد وعد تخزين لا قدرة تحقيق.",
          ],
          en: [
            "A compromise discovered weeks later needs old data; too-short retention erases its beginning story. Practical tiering: hot fast search for weeks, cheaper slower archive for months restored during investigation, documented deletion after legal period and privacy policy. Balance archive cost against late-investigation probability and impact, not a desire to store everything forever.",
            "Test archive restoration once before an incident needs it; an unrestorable archive is a storage promise, not investigation capability.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "توفير يعمّي قاعدة حيوية خسارة متنكرة",
            en: "Savings blinding a vital rule are disguised loss",
          },
          body: {
            ar: "كل ترشيد حجم يختبر قواعد معتمدة بحدث إيجابي معروف قبل وبعد، ويوثق أثره ومالكه وتاريخ مراجعته.",
            en: "Every volume rationalization tests dependent rules with a known-positive event before and after, documenting impact, owner, and review date.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محلّل مكسور بلا تنبيه صحة",
          en: "Broken parser without health alert",
        },
        body: {
          ar: "حقول فارغة تصمت قواعد أسابيع ولوحة خضراء تكذب؛ نسبة غير محلَّل وفراغ حاسم تنبيهان يوميان.",
          en: "Empty fields silence rules for weeks while a green dashboard lies; unparsed and emptiness ratios are daily alerts.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "جمع كل شيء فضولًا",
          en: "Collecting everything from curiosity",
        },
        body: {
          ar: "حجم وكلفة وخصوصية بلا قيمة كشف؛ مصدر بقيمة مثبتة أو قرار ترشيد موثق.",
          en: "Volume, cost, and privacy without detection value; a source needs proven value or a documented rationalization decision.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب توفير ترشيد", en: "Compute rationalization saving" },
        prompt: {
          ar: "مصدر 100 غيغابايت يوميًا، تصفية ضجيج معروف تخفضه 35%، احتفاظ 90 يومًا. احسب توفير تخزين.",
          en: "A 100 GB/day source; known-noise filtering cuts it 35%; 90-day retention. Compute storage saving.",
        },
        solution: {
          language: "python",
          code: '# توفير تخزين بتصفية ضجيج معروف عند المصدر\ndaily_gb, cut, days = 100, 0.35, 90\nsaved_tb = daily_gb * cut * days / 1000\nprint(f"saved={saved_tb:.2f} TB over {days} days")\nprint("condition: dependent rules retested with known-positive event")',
          explanation: {
            ar: "توفير فوق ثلاثة تيرابايت بشرط إعادة اختبار قواعد معتمدة؛ رقم وشرط سلامة معًا.",
            en: "Saving above three terabytes conditional on retesting dependent rules; number and safety condition together.",
          },
        },
      },
      {
        title: { ar: "شخّص عمى صامتًا", en: "Diagnose silent blindness" },
        prompt: {
          ar: "قواعد هوية صامتة أسبوعًا ومنصة خضراء. اذكر ثلاثة فحوص جودة مرتبة ونتيجة كل محتملة.",
          en: "Identity rules silent a week, platform green. Give three ordered quality checks and each likely result.",
        },
        solution: {
          language: "text",
          code: "1) حجم مصدر هوية وآخر حدث: صمت وكيل أو مصدر ميت.\n2) نسبة غير محلَّل وفراغ حقل مستخدم: محلّل مكسور بعد تحديث.\n3) حدث إيجابي معروف من جهاز مختبر لبحث وتنبيه: كسر سلسلة كاملة أو سلامتها.\nVolume/last event, unparsed/empty user, known-positive end-to-end.",
          explanation: {
            ar: "فحوص مرتبة من مصدر لمحلّل لسلسلة كاملة تميز عمى بيانات عن غياب هجوم.",
            en: "Ordered checks from source to parser to full chain distinguish data blindness from attack absence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جودة بيانات: اكتمال وصحة وحداثة واتساق وتوفر، كسرها عمى جزئي.",
      "تنبيهات صحة يومية لغير محلَّل وفراغ حقول وتأخر وصمت مصادر.",
      "ترشيد حجم بترتيب أمان واختبار قواعد معتمدة قبل وبعد.",
      "احتفاظ متدرج واستعادة أرشيف مختبَرة لتحقيق متأخر واقعي.",
    ],
    takeawaysEn: [
      "Data quality: completeness, correctness, timeliness, consistency, availability; breaking any is partial blindness.",
      "Daily health alerts for unparsed, empty fields, delay, and source silence.",
      "Volume rationalization in safety order, testing dependent rules before and after.",
      "Tiered retention and tested archive restoration for realistic late investigation.",
    ],
    glossary: [
      {
        term: "Data Quality",
        termAr: "جودة البيانات",
        definition: {
          ar: "اكتمال وصحة وحداثة واتساق وتوفر بيانات تصل قواعد كشفك.",
          en: "Completeness, correctness, timeliness, consistency, and availability of data reaching your rules.",
        },
      },
      {
        term: "Unparsed Ratio",
        termAr: "نسبة غير المحلَّل",
        definition: {
          ar: "حصة أحداث فشل تحليلها لحقول منظمة من كل أحداث مصدر.",
          en: "Share of events failing parsing into structured fields among a source's events.",
        },
      },
      {
        term: "Ingestion Delay",
        termAr: "تأخر الوصول",
        definition: {
          ar: "مدة من وقوع حدث حتى صيرورته قابل بحث وتنبيه في SIEM.",
          en: "Duration from event occurrence until searchable and alertable in the SIEM.",
        },
      },
      {
        term: "Hot Retention",
        termAr: "الاحتفاظ الساخن",
        definition: {
          ar: "بيانات حديثة ببحث سريع مكلف لأسابيع تحقيق معتادة.",
          en: "Recent data in fast expensive search for usual investigation weeks.",
        },
      },
      {
        term: "Rationalization",
        termAr: "الترشيد",
        definition: {
          ar: "خفض حجم وكلفة بتصفية ضجيج وحقول زائدة بلا قتل إشارة مثبت بالاختبار.",
          en: "Cutting volume and cost by filtering noise and excess fields without killing signal, proven by test.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: قرار مصدر بقيمة وكلفة وجودة (بيانات تجريبية)\n# python3 source_value.py\nsources = [\n    {"name": "windows-security", "gb_day": 40, "tested_rules": 6, "quality": "ok"},\n    {"name": "verbose-debug", "gb_day": 90, "tested_rules": 0, "quality": "ok"},\n    {"name": "linux-auth", "gb_day": 8, "tested_rules": 3, "quality": "parser-broken"},\n]\nfor s in sources:\n    if s["quality"] != "ok":\n        print(s["name"], "FIX NOW blindness incident")\n    elif s["tested_rules"] == 0 and s["gb_day"] > 50:\n        print(s["name"], "RATIONALIZE documented, no proven value")\n    else:\n        print(s["name"], "KEEP monitor quality")',
    quiz: [
      {
        questionAr: "محلّل مكسور يفرغ حقل مستخدم يعني؟",
        questionEn: "A broken parser emptying the user field means?",
        optionsAr: [
          "قواعد هوية عمياء ولو بدت المنصة خضراء",
          "تحسن أداء بحث بفضل حقول أقل دائمًا",
          "غياب هجمات هوية مؤكد في البيئة كلها",
          "حاجة لحذف مصدر البيانات نهائيًا فورًا بحسب ما تقوله الواجهة في لحظتها الأولى",
        ],
        optionsEn: [
          "Identity rules blind however green the platform looks",
          "Improved search performance from fewer fields always",
          "Confirmed identity-attack absence across the whole environment",
          "Need to delete the data source forever immediately according to what the interface says at first glance",
        ],
        answer: 0,
        explanationAr: "عمى جزئي صامت أخطر من غياب مصدر معلن معروف.",
        explanationEn:
          "Silent partial blindness is worse than known declared source absence.",
      },
      {
        questionAr: "أي مؤشر صحة يومي لا غنى عنه؟",
        questionEn: "Which daily health indicator is indispensable?",
        optionsAr: [
          "لون لوحة عرض مركز العمليات الرئيسي دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "نسبة غير محلَّل وفراغ حقول حاسمة وتأخر",
          "عدد موظفي مناوبة ليل في الأسبوع",
          "اسم شركة منصة SIEM وإصدار واجهتها",
        ],
        optionsEn: [
          "Main SOC display dashboard colour with no need to check extra data or context ever",
          "Unparsed ratio, critical-field emptiness, and delay",
          "Number of night-shift staff in the week",
          "SIEM platform company name and interface version",
        ],
        answer: 1,
        explanationAr: "غير محلَّل وفراغ وتأخر وصمت تكشف عمى بيانات مبكرًا.",
        explanationEn:
          "Unparsed, emptiness, delay, and silence reveal data blindness early.",
      },
      {
        questionAr: "ترشيد حجم آمن يبدأ بـ؟",
        questionEn: "Safe volume rationalization starts with?",
        optionsAr: [
          "حذف مصدر حيوي كامل لتوفير سريع كبير",
          "تقصير احتفاظ ليومين بلا دراسة تحقيق",
          "ضجيج معروف وحقول زائدة مع اختبار قواعد معتمدة",
          "إطفاء تنبيهات صحة حتى لا تزعج الإدارة في بيئة العمل المعتادة دون تحقق إضافي",
        ],
        optionsEn: [
          "Deleting a whole vital source for large quick saving",
          "Shortening retention to two days without investigation study",
          "Known noise and excess fields, testing dependent rules",
          "Turning off health alerts so they do not disturb management in the usual work environment without extra checking",
        ],
        answer: 2,
        explanationAr: "ضجيج وحقول زائدة أولًا، واختبار إيجابي معروف شرط سلامة.",
        explanationEn:
          "Known noise and excess fields first, known-positive testing as safety condition.",
      },
      {
        questionAr: "احتفاظ متدرج يوازن بين؟",
        questionEn: "Tiered retention balances?",
        optionsAr: [
          "ألوان لوحات وعدد رسوم بيانية أسبوعية كما يبدو من أول نظرة سريعة على التنبيه",
          "حذف كل بيانات ومراقبة كل شيء أبديًا",
          "رضا بائع منصة وميزانية تسويق شركة",
          "سرعة بحث حديث وكلفة أرشيف تحقيق متأخر",
        ],
        optionsEn: [
          "Dashboard colours and weekly chart count as it appears from a first quick look at the alert",
          "Deleting all data and monitoring everything eternally",
          "Platform vendor satisfaction and company marketing budget",
          "Recent search speed and late-investigation archive cost",
        ],
        answer: 3,
        explanationAr: "ساخن سريع لأسابيع وأرشيف أرخص لأشهر تحقيق متأخر.",
        explanationEn:
          "Hot fast for weeks, cheaper archive for late-investigation months.",
      },
    ],
  },
  {
    slug: "capstone-detection-pack-coverage-map",
    titleAr:
      "مشروع التخرج (Capstone): حزمة كشف كاملة وخريطة تغطية مثبتة لسيناريو مختبر",
    titleEn:
      "Capstone: Complete Detection Pack and Proven Coverage Map for a Lab Scenario",
    summaryAr:
      "ذروة الكورس: سيناريو مهاجم متدرج في مختبر معزول، وحزمة كشف بإصدار وCI وكتيبات، وخريطة تغطية مختبَرة بمحاكاة آمنة، ومقاييس زمن اكتشاف، وتقرير نهائي بمعايير قبول قابلة للقياس وروبرك مئة نقطة موزون.",
    summaryEn:
      "Course summit: a graduated attacker scenario in an isolated lab, a versioned detection pack with CI and playbooks, a coverage map tested by safe simulation, detection-time metrics, and a final report with measurable acceptance criteria and a weighted 100-point rubric.",
    duration: "480 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "كل دروس الكورس: مصادر وSIEM وقواعد وضبط وصيد وكشف كشيفرة وفرز ومقاييس وبنفسجي.",
      "حزمة كشف الوحدة الثانية ومختبر معزول موثق العزل.",
    ],
    prerequisitesEn: [
      "All course lessons: sources, SIEM, rules, tuning, hunting, detection as code, triage, metrics, purple.",
      "Unit 2 detection pack and documented isolated lab.",
    ],
    objectivesAr: [
      "تنفيذ سيناريو متدرج ثماني خطوات بأمان صارم وتوثيق موقوت.",
      "تسليم حزمة كشف عشرة قواعد بإصدار وCI وكتيبات فرز.",
      "إنتاج خريطة تغطية مختبَرة ومقاييس اكتشاف بتعريفات مكتوبة.",
      "تقييم ذاتي بروبرك مئة نقطة وحدود وخطة تالية بأولويات.",
    ],
    objectivesEn: [
      "Execute an eight-step graduated scenario with strict safety and timed documentation.",
      "Deliver a ten-rule detection pack with version, CI, and triage playbooks.",
      "Produce a tested coverage map and detection metrics with written definitions.",
      "Self-grade with a 100-point rubric, limits, and prioritized next plan.",
    ],
    explanationAr: [
      "مشروع التخرج يجمع الكورس كله في دليل واحد قابل للفحص: سيناريو قصة مهاجم من ثماني خطوات في مختبر معزول تملكه: تخمين دخول، دخول ناجح بحساب تجريبي، تنفيذ PowerShell مرمّز بريء، ثبات بمفتاح تشغيل تجريبي، اكتشاف حسابات، إنشاء حساب مدير تجريبي، اتصال دوري لخادم مختبر، حجم صادر تجريبي لخادم مختبر داخلي. كل خطوة تقنية ATT&CK ووقت تنفيذ ومراقبة تنبيه ووقته وحقوله، وتنظيف كامل بعدها واسترجاع لقطة. لا أهداف خارج مختبرك ولا بيانات حقيقية ولا تقنيات مدمرة في أي خطوة.",
      "تسليمك حزمة كشف إصدار نهائي: عشر قواعد على الأقل عبر خمسة تكتيكات، كل قاعدة Sigma أو استعلام منصة بوثيقة حالة استخدام وكتيب فرز صفحة واختبار إيجابي وسلبي، ومستودع Git بسجل تغييرات وخط أنابيب CI أخضر يتحقق صيغة وحقولًا واختبارات، وخريطة تغطية ثلاثية الدرجات لخمس عشرة تقنية مستهدفة على الأقل مختبَرة منها ما تدعيه مختبَرًا بدليل مؤرخ، ومقاييس زمن اكتشاف كل خطوة سيناريو بمتوسط ووسيط وتعريف بداية ونهاية.",
      "تقريرك النهائي وثيقة مهندس يُوثق به: ماذا بنيت، وسيناريو ونتائجه بجدول موقوت، وخريطة وحدودها، وضجيج متوقع وخطة ضبط، وفجوات بأولوية إصلاح ومالك وموعد إعادة اختبار، وتقييم ذاتي بروبرك مئة نقطة أدناه بلا تجميل. معايير قبول قابلة للقياس تحكم نجاحك قبل رأيك: قواعد واختبارات وتكتيكات وأزمنة وأدلة أرقامها في قسم القرار. مشروع يخفي فجوة مكتشفة فاشل أخلاقيًا ولو اكتملت ملفاته؛ مشروع يعلن فجوة ويصلحها أو يخططها بمالك وموعد ناجح مهنيًا.",
    ],
    explanationEn: [
      "The capstone gathers the whole course into one examinable evidence: an eight-step attacker-story scenario in an isolated lab you own — logon guessing, successful logon with a test account, benign encoded PowerShell execution, test Run-key persistence, account discovery, test admin account creation, periodic connection to a lab server, sample outbound volume to an internal lab server. Each step is an ATT&CK technique with execution time, alert watching with its time and fields, full cleanup afterwards, and snapshot revert. No targets outside your lab, no real data, no destructive techniques in any step.",
      "Your delivery is a final-version detection pack: at least ten rules across five tactics, each Sigma or platform query with a use-case document, one-page triage playbook, and positive and negative tests; a Git repository with changelog and green CI pipeline validating syntax, fields, and tests; a three-grade coverage map for at least fifteen targeted techniques, those claimed tested evidenced by dated proof; and per-scenario-step detection-time metrics with mean, median, and start/end definitions.",
      "Your final report is a trustworthy engineer's document: what you built, scenario and timed results table, map and its limits, expected noise and tuning plan, gaps with fix priority, owner, and retest date, and self-grading by the 100-point rubric below without decoration. Measurable acceptance criteria govern success before your opinion: rules, tests, tactics, times, and evidence numbers in the decision section. A project hiding a discovered gap fails ethically however complete its files; a project declaring a gap and fixing or planning it with owner and date succeeds professionally.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خطة تنفيذ بمراحل وبوابات قبول",
          en: "From zero: execution plan with stages and acceptance gates",
        },
        paragraphs: {
          ar: [
            "نفّذ بأربع مراحل وبوابة لكل منها: (1) تجهيز مختبر وعزل ولقطة وقواعد اشتباك مكتوبة، بوابتها فحص عزل موثق. (2) بناء حزمة عشر قواعد بوثائق وكتيبات وCI، بوابتها خط أنابيب أخضر وعشرون اختبارًا ناجحًا. (3) سيناريو ثماني خطوات موقوت وتنظيف، بوابته جدول نتائج كامل بلا خطوة بلا حكم. (4) خريطة ومقاييس وتقرير وروبرك، بوابتها حدود معلنة وفجوات بمالك وموعد. مرحلة بلا بوابة ناجحة لا تنتقل لتاليتها بتفاؤل.",
            "جدول زمني واقعي: يوم تجهيز وبناء، ويوم سيناريو وإصلاح فجوة مبكرة واحدة على الأقل وإعادة اختبارها، ويوم تقرير ومراجعة زميل أو ذاتية مؤجلة. تخرج متعجل بيوم واحد ينتج ملفات لا إثباتًا.",
          ],
          en: [
            "Execute in four stages with a gate each: (1) lab preparation, isolation, snapshot, written rules of engagement — gate: documented isolation check. (2) Build ten-rule pack with documents, playbooks, CI — gate: green pipeline and twenty passing tests. (3) Timed eight-step scenario and cleanup — gate: complete results table, no step without verdict. (4) Map, metrics, report, rubric — gate: declared limits and gaps with owner and date. A stage without a passing gate does not advance on optimism.",
            "A realistic schedule: a day of preparation and building, a day of scenario plus fixing at least one early gap and retesting it, a day of report and peer or delayed self-review. A rushed one-day capstone produces files, not proof.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص قبول مشروع تخرج آلي بمعايير قابلة للقياس\ncapstone = {\n    "rules": 10, "tactics": 5, "tests_passed": 20,\n    "scenario_steps": 8, "steps_with_verdict": 8,\n    "coverage_techniques": 15, "ci_green": True,\n    "limits_stated": True, "gaps_with_owner_date": True,\n}\nchecks = [\n    capstone["rules"] >= 10, capstone["tactics"] >= 5,\n    capstone["tests_passed"] >= 20,\n    capstone["steps_with_verdict"] == capstone["scenario_steps"],\n    capstone["coverage_techniques"] >= 15, capstone["ci_green"],\n    capstone["limits_stated"], capstone["gaps_with_owner_date"],\n]\nprint(f"acceptance checks: {sum(checks)}/{len(checks)}")\nprint("CAPSTONE ACCEPTED" if all(checks) else "CAPSTONE INCOMPLETE")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أرقام تسليم مشروعك بمعايير قبول. (2) ثمانية فحوص رقمية ومنطقية. (3) قبول باجتماعها كلها لا بأغلبيتها. عدّل الأرقام بنتائجك الحقيقية؛ فحص أحمر واحد خطة إصلاح محددة لا حكم فشل نهائي.",
            en: "Line by line: (1) your delivery numbers against acceptance criteria. (2) eight numeric and logical checks. (3) acceptance requires all together, not a majority. Edit numbers with your real results; one red check is a specific fix plan, not a final failure verdict.",
          },
          expectedOutput: "acceptance checks: 8/8\nCAPSTONE ACCEPTED",
        },
      },
      {
        title: { ar: "روبرك مئة نقطة موزون", en: "Weighted 100-point rubric" },
        paragraphs: {
          ar: [
            "قيّم نفسك أو قيّم زميلك بالروبرك التالي بلا تجميل، وكل نقطة بدليل ملف أو مخرجات أو جدول: سلامة وعزل وتصريح 10، مصادر بيانات وجودتها 10، قواعد عشر ووثائق حالات استخدام 20، كتيبات فرز وتصعيد 10، CI واختبارات إيجابية وسلبية 15، سيناريو ثماني خطوات موقوت وتنظيف 15، خريطة تغطية مختبَرة وحدود 10، مقاييس اكتشاف وضجيج وخطة ضبط 5، تقرير نهائي وفجوات بمالك وموعد 5. مجموعها مئة.",
            "درجة بلا دليل صفر في روبرك مهني؛ ادعاء اختبار بلا مخرجات وادعاء تغطية بلا سجل مؤرخ لا نقاط لهما. صدق الروبرك قيمته كلها.",
          ],
          en: [
            "Grade yourself or a colleague by this rubric without decoration, every point evidenced by file, output, or table: safety, isolation, authorization 10; data sources and quality 10; ten rules and use-case documents 20; triage and escalation playbooks 10; CI with positive and negative tests 15; timed eight-step scenario and cleanup 15; tested coverage map and limits 10; detection metrics, noise, tuning plan 5; final report and gaps with owner and date 5. Total one hundred.",
            "A grade without evidence scores zero in a professional rubric; claimed testing without output and claimed coverage without dated record earn no points. Rubric honesty is its whole value.",
          ],
        },
        table: {
          title: {
            ar: "قرار: روبرك مشروع التخرج الموزون",
            en: "Decision: weighted capstone rubric",
          },
          headers: {
            ar: ["العنصر", "النقاط", "دليل النقاط"],
            en: ["Element", "Points", "Evidence for points"],
          },
          rows: [
            {
              cellsAr: [
                "سلامة وعزل وتصريح وقواعد اشتباك",
                "10",
                "فحص عزل موثق ووثيقة اشتباك وتنظيف",
              ],
              cellsEn: [
                "Safety, isolation, authorization, rules of engagement",
                "10",
                "Documented isolation check, engagement document, cleanup",
              ],
            },
            {
              cellsAr: [
                "مصادر بيانات وجودة وصحة مصادر",
                "10",
                "جدول مصادر ومؤشرات جودة وتنبيهات صمت",
              ],
              cellsEn: [
                "Data sources, quality, source health",
                "10",
                "Source table, quality indicators, silence alerts",
              ],
            },
            {
              cellsAr: [
                "عشر قواعد ووثائق حالات استخدام",
                "20",
                "ملفات قواعد محققة ووثيقة لكل قاعدة",
              ],
              cellsEn: [
                "Ten rules and use-case documents",
                "20",
                "Validated rule files and document per rule",
              ],
            },
            {
              cellsAr: [
                "كتيبات فرز وتصعيد مختبَرة",
                "10",
                "كتيب لكل قاعدة واختبار غير كاتب موقوت",
              ],
              cellsEn: [
                "Tested triage and escalation playbooks",
                "10",
                "Playbook per rule, timed non-author test",
              ],
            },
            {
              cellsAr: [
                "CI واختبارات إيجابية وسلبية",
                "15",
                "خط أنابيب أخضر وعشرون اختبارًا بمخرجات",
              ],
              cellsEn: [
                "CI and positive/negative tests",
                "15",
                "Green pipeline, twenty tests with output",
              ],
            },
            {
              cellsAr: [
                "سيناريو ثماني خطوات موقوت وتنظيف",
                "15",
                "جدول خطوات وتقنيات وأزمنة تنبيه وحكم",
              ],
              cellsEn: [
                "Timed eight-step scenario and cleanup",
                "15",
                "Steps, techniques, alert times, verdict table",
              ],
            },
            {
              cellsAr: [
                "خريطة تغطية مختبَرة وحدود معلنة",
                "10",
                "خمس عشرة تقنية بثلاث درجات وأدلة مؤرخة",
              ],
              cellsEn: [
                "Tested coverage map and declared limits",
                "10",
                "Fifteen techniques, three grades, dated evidence",
              ],
            },
            {
              cellsAr: [
                "مقاييس اكتشاف وضجيج وخطة ضبط",
                "5",
                "متوسط ووسيط وتعريفات وضجيج متوقع مكتوب",
              ],
              cellsEn: [
                "Detection metrics, noise, tuning plan",
                "5",
                "Mean, median, definitions, written expected noise",
              ],
            },
            {
              cellsAr: [
                "تقرير نهائي وفجوات بمالك وموعد",
                "5",
                "تقرير حدود وفجوات بأولوية وإعادة اختبار",
              ],
              cellsEn: [
                "Final report and gaps with owner/date",
                "5",
                "Limits report, prioritized gaps, retest dates",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بعد التخرج: خطة تسعين يومًا",
          en: "After the capstone: a ninety-day plan",
        },
        paragraphs: {
          ar: [
            "خطة تالية بأولويات: سد أول فجوة مبكرة وإعادة اختبارها، وتوسيع تغطية مختبَرة تقنية أسبوعيًا بصيد فرضية، وضبط أعلى قاعدة ضجيجًا برقم قبل وبعد، ومراجعة جودة مصادر شهرية، وجلسة بنفسجية ربع سنوية بسيناريو جديد. مهندس كشف ينمو بعادات أسبوعية صغيرة موثقة لا بحماس مشروع واحد.",
            "احتفظ بحزمتك وتقاريرك محفظة عمل مهنية بلا أي بيانات حقيقية أو أسرار بيئة عمل؛ دليل مهارة آمن للمشاركة عند طلب عمل أو ترقية.",
          ],
          en: [
            "A prioritized next plan: fill the first early gap and retest it, expand tested coverage one technique weekly by hypothesis hunting, tune the noisiest rule with before/after numbers, review source quality monthly, run a quarterly purple session with a new scenario. A detection engineer grows by small documented weekly habits, not one project's enthusiasm.",
            "Keep your pack and reports as a professional work portfolio with no real data or work-environment secrets; safe skill evidence to share when seeking work or promotion.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "سيناريو مختبر معزول فقط بلا استثناء",
            en: "Isolated-lab scenario only, no exceptions",
          },
          body: {
            ar: "ثماني خطوات بأحداث بريئة وحسابات مخترعة وشبكة معزولة ولقطة وتنظيف كامل؛ أي هدف خارج مختبرك أو بيانات حقيقية ممنوع منعًا باتًا.",
            en: "Eight steps with benign events, invented accounts, isolated network, snapshot, and full cleanup; any target outside your lab or real data is absolutely forbidden.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إخفاء فجوة مكتشفة لتجميل تقرير",
          en: "Hiding a discovered gap to beautify the report",
        },
        body: {
          ar: "فجوة معلنة بمالك وموعد نجاح مهني، ومخفية فشل أخلاقي ينهار عند أول حادث حقيقي.",
          en: "A declared gap with owner and date is professional success; a hidden one is ethical failure collapsing at the first real incident.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ملفات كاملة بلا إثبات موقوت",
          en: "Complete files without timed proof",
        },
        body: {
          ar: "قواعد ووثائق بلا سيناريو وجدول أزمنة ادعاء تغطية لا إثبات صيد فعلي.",
          en: "Rules and documents without scenario and times table claim coverage, not prove actual catching.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب درجة روبركك", en: "Compute your rubric score" },
        prompt: {
          ar: "درجات افتراضية بعناصر الروبرك التسعة. احسب مجموعًا وحدد أضعف عنصر نسبة لوزنه.",
          en: "Sample grades across the nine rubric elements. Compute total and name the weakest element relative to its weight.",
        },
        solution: {
          language: "python",
          code: '# مجموع روبرك مئة نقطة وأضعف عنصر نسبة لوزنه\nrubric = {"safety": (10, 10), "sources": (8, 10), "rules": (17, 20),\n          "playbooks": (7, 10), "ci_tests": (13, 15), "scenario": (12, 15),\n          "coverage": (7, 10), "metrics": (4, 5), "report": (4, 5)}\ntotal = sum(got for got, _ in rubric.values())\nweakest = min(rubric, key=lambda k: rubric[k][0] / rubric[k][1])\nprint(f"total={total}/100 weakest={weakest}")',
          explanation: {
            ar: "مجموع اثنتين وثمانين نقطة وأضعف عنصر كتيبات أو تغطية بنسبة سبعين بالمئة؛ تحسين الأضعف أولوية خطة تالية.",
            en: "Total eighty-two points, weakest playbooks or coverage at seventy percent; improving the weakest is next-plan priority.",
          },
        },
      },
      {
        title: {
          ar: "اكتب فقرة حدود نهائية",
          en: "Write a final limits paragraph",
        },
        prompt: {
          ar: "ثلاث جمل: بيئة مختبر لا إنتاج، وضجيج تقديري، وتقنيات لم تُغطَّ وأولويتها.",
          en: "Three sentences: lab not production environment, estimated noise, uncovered techniques and their priority.",
        },
        solution: {
          language: "text",
          code: "سيناريوي في مختبر معزول بجهازين، فأزمنة اكتشافه لا تمثل بيئة إنتاج مزدحمة.\nضجيج قواعدي تقديري من بيانات تجريبية، ويحتاج قياسًا تاريخيًا حقيقيًا قبل أي نشر.\nلم أغطِّ تسريب سحابة وحركة جانبية متقدمة؛ أولويتي التالية ثبات مبكر ثم حركة جانبية.\nLab not production, estimated noise, uncovered techniques prioritized.",
          explanation: {
            ar: "حدود محددة بأثرها وخطة تالية ترفع ثقة قارئ مهني بكل أرقام تقريرك.",
            en: "Specific limits with impact and next plan raise a professional reader's trust in every report number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سيناريو ثماني خطوات موقوت في مختبر معزول بتنظيف كامل.",
      "عشر قواعد بخمسة تكتيكات ووثائق وكتيبات وCI أخضر وعشرون اختبارًا.",
      "خريطة خمس عشرة تقنية مختبَرة بدليل ومقاييس بتعريفات مكتوبة.",
      "روبرك مئة نقطة بدليل لكل نقطة وحدود معلنة بلا تجميل.",
    ],
    takeawaysEn: [
      "Timed eight-step scenario in an isolated lab with full cleanup.",
      "Ten rules, five tactics, documents, playbooks, green CI, twenty tests.",
      "Fifteen-technique map tested with evidence and metrics with written definitions.",
      "100-point rubric with evidence per point and undecorated declared limits.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع التخرج",
        definition: {
          ar: "مشروع ذروة يجمع مهارات كورس كامل في دليل واحد قابل للفحص.",
          en: "Summit project gathering a whole course's skills into one examinable evidence.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك التقييم",
        definition: {
          ar: "جدول معايير موزونة بنقاط ودليل مطلوب لكل عنصر تقييم.",
          en: "Weighted criteria table with points and required evidence per element.",
        },
      },
      {
        term: "Acceptance Criteria",
        termAr: "معايير القبول",
        definition: {
          ar: "شروط رقمية قابلة للقياس تحكم نجاح مشروع قبل رأي صاحبه.",
          en: "Measurable numeric conditions governing project success before owner opinion.",
        },
      },
      {
        term: "Portfolio",
        termAr: "محفظة العمل",
        definition: {
          ar: "حزمة وتقارير آمنة بلا أسرار تثبت مهارة مهنية عند مشاركتها.",
          en: "Safe pack and reports without secrets proving professional skill when shared.",
        },
      },
      {
        term: "Scenario",
        termAr: "السيناريو",
        definition: {
          ar: "قصة مهاجم متدرجة بخطوات تقنية موقوتة لقياس كشف متسلسل.",
          en: "Graduated attacker story with timed technique steps measuring sequential detection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مختبر التخرج: هيكل تسليم نهائي وفحص قبول\n# capstone/\n#   rules/ docs/ playbooks/ tests/ ci/ reports/\n#   COVERAGE.md  خريطة تغطية ثلاثية الدرجات بأدلة مؤرخة\n#   SCENARIO.md  جدول ثماني خطوات بأزمنة تنفيذ وتنبيه وحكم\n#   REPORT.md    حدود وفجوات بمالك وموعد وروبرك ذاتي\n#   CHANGELOG.md إصدار نهائي وسجل تغييرات\n# شغّل فحص قبول الدرس بأرقامك الحقيقية قبل إعلان التخرج",
    quiz: [
      {
        questionAr: "معيار قبول مشروع تخرج يحكمه؟",
        questionEn: "Capstone acceptance is governed by?",
        optionsAr: [
          "معايير رقمية قابلة للقياس بأدلة موثقة",
          "انطباع صاحبه العام بجمال ملفاته المقدمة",
          "عدد صفحات تقرير نهائي وحده بلا أرقام",
          "سرعة إنهائه في يوم واحد بلا مراجعة",
        ],
        optionsEn: [
          "Measurable numeric criteria with documented evidence",
          "Owner's general impression of submitted files' beauty",
          "Final report page count alone with no numbers",
          "Finishing speed in one day without review",
        ],
        answer: 0,
        explanationAr: "أرقام وأدلة قابلة للفحص قبل رأي صاحب المشروع.",
        explanationEn:
          "Examinable numbers and evidence before the project owner's opinion.",
      },
      {
        questionAr: "فجوة مكتشفة في سيناريو تخرج تُعامل؟",
        questionEn: "A discovered capstone scenario gap is handled by?",
        optionsAr: [
          "إخفاؤها لتجميل تقرير وخريطة تغطية نهائية",
          "إعلانها بسبب ومالك وموعد إعادة اختبار",
          "حذف خطوة سيناريو كاملة من جدول نتائج",
          "رفع درجة روبرك تعويضًا عنها بصمت تام",
        ],
        optionsEn: [
          "Hiding it to beautify the report and final coverage map",
          "Declaring it with cause, owner, and retest date",
          "Deleting a whole scenario step from the results table",
          "Silently raising the rubric grade to compensate",
        ],
        answer: 1,
        explanationAr: "فجوة معلنة بمالك وموعد نجاح مهني موثق.",
        explanationEn:
          "A declared gap with owner and date is documented professional success.",
      },
      {
        questionAr: "نقاط روبرك بلا دليل ملف أو مخرجات؟",
        questionEn: "Rubric points without file or output evidence?",
        optionsAr: [
          "تُمنح كاملة بثقة كاتب تقرير المشروع",
          "نصف نقاط احتياطًا بلا سبب موثق واضح",
          "صفر في روبرك مهني صادق قابل للفحص",
          "تُرحل لإصدار قادم بلا ذكر في تقرير",
        ],
        optionsEn: [
          "Granted in full on project report author's confidence",
          "Half points as precaution with no clear documented reason",
          "Zero in an honest examinable professional rubric",
          "Deferred to a future version unmentioned in the report",
        ],
        answer: 2,
        explanationAr: "دليل لكل نقطة شرط صدق الروبرك وقيمته كلها.",
        explanationEn:
          "Evidence per point gates rubric honesty and its whole value.",
      },
      {
        questionAr: "سيناريو تخرج ينفذ أين وبأي بيانات؟",
        questionEn: "Capstone scenario executes where, with what data?",
        optionsAr: [
          "شبكة عمل حقيقية ببيانات موظفين فعلية",
          "أي نظام مفتوح على إنترنت بنية تعليمية",
          "جهاز زميل بلا إخباره لقياس واقعية كاملة دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "مختبر معزول تملكه بحسابات وبيانات مخترعة",
        ],
        optionsEn: [
          "A real work network with actual employee data",
          "Any open internet system with educational intent",
          "A colleague's device without telling them for full realism with no need to check extra data or context ever",
          "An isolated lab you own with invented accounts and data",
        ],
        answer: 3,
        explanationAr:
          "مختبر معزول مملوك وبيانات مخترعة وتنظيف كامل بلا استثناء.",
        explanationEn:
          "Owned isolated lab, invented data, full cleanup — no exceptions.",
      },
    ],
  },
];
