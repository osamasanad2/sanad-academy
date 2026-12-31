import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 3 part 2: metrics and purple teaming. */
export const blueTeamDetectionUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "metrics-mttd-mttr-coverage",
    titleAr:
      "مقاييس الكشف (Detection Metrics): زمن الاكتشاف والاستجابة والتغطية",
    titleEn: "Detection Metrics: MTTD, MTTR, and Coverage",
    summaryAr:
      "ما لا يُقاس يُدار بالانطباع. تتعلم زمن الاكتشاف MTTD وزمن الاستجابة MTTR وتعريفاتهما الدقيقة، ودقة القواعد وضجيجها، وتغطية مختبَرة، ومقاييس مضللة يجب رفضها، ولوحة قياس أسبوعية صغيرة صادقة.",
    summaryEn:
      "What is not measured is managed by impression. Learn mean time to detect (MTTD) and respond (MTTR) with precise definitions, rule precision and noise, tested coverage, misleading metrics to refuse, and a small honest weekly dashboard.",
    duration: "80 دقيقة",
    source: "https://www.cisa.gov/resources-tools/resources/blue-team",
    prerequisitesAr: [
      "فرز وتصعيد وكتيبات من الدرس السابق.",
      "دقة قاعدة وضجيجها وخريطة تغطية ثلاثية الدرجات.",
    ],
    prerequisitesEn: [
      "Triage, escalation, and playbooks from the previous lesson.",
      "Rule precision, noise, and three-grade coverage map.",
    ],
    objectivesAr: [
      "تعريف MTTD وMTTR بنقطتي بداية ونهاية لا لبس فيهما.",
      "حساب متوسط ووسيط زمن اكتشاف وتفسير فرقهما.",
      "قياس دقة وضجيج وتغطية مختبَرة بلوحة أسبوعية صغيرة.",
      "رفض مقاييس مضللة كعدد تنبيهات وحده أو تغطية مدعاة.",
    ],
    objectivesEn: [
      "Define MTTD and MTTR with unambiguous start and end points.",
      "Compute mean and median detection time and interpret their difference.",
      "Measure precision, noise, and tested coverage in a small weekly dashboard.",
      "Refuse misleading metrics like raw alert count or claimed coverage.",
    ],
    explanationAr: [
      "زمن الاكتشاف MTTD واسمها الكامل Mean Time To Detect متوسط المدة من بدء سلوك مهاجم أو حدثه الأول حتى تنبيه أو اكتشاف بشري موثق. زمن الاستجابة MTTR واسمها Mean Time To Respond أو Recover بحسب تعريف فريقك، من الاكتشاف حتى احتواء أو إصلاح موثق. تعريف نقطتي البداية والنهاية كتابة شرط قياس؛ رقم بلا تعريف قابل للتلاعب باختيار بداية متأخرة تجمّله. سجل لكل حادث: وقت أول حدث شرير معروف، ووقت التنبيه، ووقت الاحتواء، وستحسب مقاييسك من بيانات لا ذاكرة.",
      "المتوسط وحده يكذب بأدب: حادث اكتشف بعد شهر يرفع متوسطًا يخفي أن أغلب الحوادث اكتشفت بساعة. الوسيط (Median) قيمة المنتصف يقاوم القيم الشاذة، وعرضهما معًا مع عدد الحوادث أصدق. كذلك دقة قواعد وضجيج أسبوعي لكل قاعدة، ونسبة تغطية مختبَرة من تقنيات مستهدفة، وزمن فرز تنبيه عالٍ. لوحة أسبوعية صغيرة بخمسة أرقام معرّفة خير من ثلاثين رسمًا لا قرار وراءها.",
      "مقاييس مضللة ارفضها: عدد تنبيهات وحده يكافئ الضجيج، ونسبة تغطية برقم تقنية بلا اختبار تكافئ الادعاء، وزمن إغلاق تنبيهات وحده يكافئ إغلاقًا متسرعًا بلا تحقيق، وعدد قواعد وحده يكافئ التكاثر لا القيمة. كل مقياس اسأل: ما سلوك فريق سيولده إن ربطته بتقييم؟ مقياس يولد سلوكًا ضارًا مقياس ضار ولو بدا دقيقًا.",
    ],
    explanationEn: [
      "Mean Time To Detect (MTTD) is the average duration from an attacker's first behaviour or event until a documented alert or human discovery. Mean Time To Respond (MTTR), or Recover by your team's definition, runs from detection until documented containment or remediation. Writing start and end point definitions is a measurement condition; a number without definition is manipulable by choosing a late start that beautifies it. Record per incident: first known evil event time, alert time, containment time, and compute metrics from data, not memory.",
      "The mean alone lies politely: one incident detected after a month raises an average hiding that most were detected within an hour. The median, the middle value, resists outliers; showing both with incident count is honester. Likewise rule precision and weekly noise per rule, tested-coverage ratio of targeted techniques, and high-alert triage time. A small weekly dashboard with five defined numbers beats thirty charts with no decision behind them.",
      "Refuse misleading metrics: raw alert count rewards noise; coverage ratio by technique number without testing rewards claiming; alert closure time alone rewards hasty closure without investigation; rule count alone rewards multiplication, not value. For every metric ask: what team behaviour will it generate if tied to evaluation? A metric generating harmful behaviour is a harmful metric however precise it looks.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: احسب MTTD بمتوسط ووسيط",
          en: "From zero: compute MTTD by mean and median",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: أزمنة اكتشاف حوادث تجريبية بالساعات. (1) نحسب متوسطًا. (2) نحسب وسيطًا. (3) نقارن أثر حادث شاذ متأخر. غيّر قيمة الشاذ وشغّل مجددًا ولاحظ المتوسط يتحرك بعنف والوسيط بهدوء. درس قياس كامل في ثلاثة أسطر.",
            "عرّف بداية زمنك كتابة قبل الحساب: أول حدث شرير معروف بأثر رجعي أم أول تنبيه؟ تعريفان مختلفان ورقمان مختلفان، وكلاهما مشروع إن سمي بوضوح ولم يقارن بغير تعريفه.",
          ],
          en: [
            "A small working example: sample incident detection times in hours. (1) Compute mean. (2) Compute median. (3) Compare a late outlier's effect. Change the outlier and rerun; watch the mean move violently and the median calmly. A whole measurement lesson in three lines.",
            "Define your time start in writing before computing: first known evil event in hindsight, or first alert? Two definitions, two numbers, both legitimate if clearly named and never compared across definitions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# MTTD بمتوسط ووسيط وأثر حادث شاذ متأخر\nimport statistics\ndetect_hours = [1, 2, 1, 3, 2, 720]  # خمسة سريعة وواحد بعد شهر\nmean = statistics.mean(detect_hours)\nmedian = statistics.median(detect_hours)\nprint(f"incidents={len(detect_hours)} mean={mean:.1f}h median={median:.1f}h")\nprint("lesson: report mean+median+count, investigate the outlier separately")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ستة أزمنة اكتشاف أحدها 720 ساعة. (2) المتوسط يقفز فوق مئة وعشرين ساعة. (3) الوسيط يبقى ساعتين ممثلًا التجربة المعتادة. الحادث الشاذ يستحق تحقيقًا خاصًا لا إخفاءه في متوسط ولا تجاهله بوسيط.",
            en: "Line by line: (1) six detection times, one 720 hours. (2) mean jumps above 120 hours. (3) median stays two hours representing typical experience. The outlier deserves its own investigation, neither hidden in a mean nor ignored by a median.",
          },
          expectedOutput:
            "incidents=6 mean=121.5h median=2.0h\nlesson: report mean+median+count, investigate the outlier separately",
        },
      },
      {
        title: {
          ar: "لوحة أسبوعية صغيرة صادقة",
          en: "A small honest weekly dashboard",
        },
        paragraphs: {
          ar: [
            "خمسة أرقام أسبوعية بتعريف مكتوب ومالك وقرار: تنبيهات عالية وزمن فرزها الوسيط، ودقة أعلى خمس قواعد ضجيجًا، ومصادر بيانات صامتة، وتقنيات مختبَرة جديدة، وحوادث بزمن اكتشاف واحتواء. كل رقم بسؤال: ماذا سنفعل مختلفًا إن ساء؟ رقم بلا قرار زخرفة لوحة.",
            "اعرض اتجاه أربعة أسابيع لا أسبوعًا وحيدًا؛ ضجيج أسبوع واحد قد يكون مشروعًا شرعيًا عابرًا، واتجاه صاعد شهرًا مشكلة نظام.",
          ],
          en: [
            "Five weekly numbers with written definition, owner, and decision: high alerts and their median triage time, precision of the five noisiest rules, silent data sources, newly tested techniques, incidents with detection and containment times. Every number with a question: what will we do differently if it worsens? A number without a decision is dashboard decoration.",
            "Show a four-week trend, not a single week; one week's noise may be a passing legitimate project, a month-long rising trend is a system problem.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مقياس تثق به؟",
            en: "Decision: which metric do you trust?",
          },
          headers: {
            ar: ["المقياس", "الحكم", "لماذا"],
            en: ["Metric", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عدد تنبيهات أسبوعي وحده",
                "مضلل",
                "يكافئ الضجيج ويعاقب ضبطًا ناجحًا يقلله",
              ],
              cellsEn: [
                "Weekly alert count alone",
                "Misleading",
                "Rewards noise and punishes successful tuning reducing it",
              ],
            },
            {
              cellsAr: [
                "دقة قاعدة وضجيجها الأسبوعي معًا",
                "موثوق",
                "قيمة وضجيج في رقمين يقودان ضبطًا",
              ],
              cellsEn: [
                "Rule precision with weekly noise together",
                "Trustworthy",
                "Value and noise in two numbers driving tuning",
              ],
            },
            {
              cellsAr: [
                "تغطية برقم تقنية بلا اختبار محاكاة",
                "مدعاة",
                "تلوين خريطة لا إثبات صيد فعلي",
              ],
              cellsEn: [
                "Coverage by technique number without simulation test",
                "Claimed",
                "Map colouring, not proof of actual catching",
              ],
            },
            {
              cellsAr: [
                "MTTD بمتوسط ووسيط وعدد حوادث وتعريف",
                "موثوق",
                "قيم شاذة ظاهرة وتعريف يمنع تلاعب بداية",
              ],
              cellsEn: [
                "MTTD mean, median, count, and definition",
                "Trustworthy",
                "Outliers visible and definition prevents start manipulation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قياس بلا عقاب يولد صدقًا",
          en: "Measurement without punishment breeds honesty",
        },
        paragraphs: {
          ar: [
            "إن عوقب فريق على MTTD طويل سيختار تعريفات تجمّله ويخفي حوادث متأخرة. قس لتحسين نظام: مصدر بيانات ناقص، قاعدة عمياء، كتيب غامض، مناوبة مرهقة. راجع حادثًا شاذًا بلا لوم أشخاص وبأسئلة نظام: أين انكسرت السلسلة؟ وما إصلاحها الأرخص الأقوى؟",
            "شارك مقاييسك بتعريفاتها مع إدارة بلغة خطر وقرار: تغطية مختبَرة كذا، وعمى كذا، واستثمار مقترح يسد كذا بزمن اكتشاف متوقع. أرقام بلا طلب قرار اجتماع ضائع.",
          ],
          en: [
            "If a team is punished for long MTTD it will choose beautifying definitions and hide late incidents. Measure to improve the system: missing data source, blind rule, ambiguous playbook, exhausted shift. Review an outlier incident without blaming people, with system questions: where did the chain break, and what is its cheapest strongest fix?",
            "Share metrics with definitions to management in risk and decision language: tested coverage this, blindness that, proposed investment filling this with expected detection-time gain. Numbers without a decision request are a wasted meeting.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "مقياس يكافئ سلوكًا ضارًا مقياس ضار",
            en: "A metric rewarding harmful behaviour is harmful",
          },
          body: {
            ar: "زمن إغلاق وحده يكافئ إغلاقًا متسرعًا، وعدد تنبيهات يكافئ ضجيجًا؛ اسأل عن سلوك كل مقياس قبل ربطه بتقييم.",
            en: "Closure time alone rewards hasty closure and alert count rewards noise; ask each metric's behaviour before tying it to evaluation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متوسط وحده بلا وسيط وعدد",
          en: "Mean alone without median and count",
        },
        body: {
          ar: "حادث شاذ واحد يشوه صورة شهر كامل أو يخفي تدهورًا معتادًا؛ ثلاثتها معًا أصدق.",
          en: "One outlier distorts a whole month or hides typical deterioration; all three together are honester.",
        },
      },
      {
        kind: "note",
        title: { ar: "تعريف زمن غير مكتوب", en: "Unwritten time definition" },
        body: {
          ar: "بداية متأخرة مختارة تجمّل أي رقم؛ تعريف مكتوب ثابت شرط مقارنة عبر الزمن.",
          en: "A chosen late start beautifies any number; a fixed written definition gates comparison over time.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب MTTR وسيطًا", en: "Compute median MTTR" },
        prompt: {
          ar: "أزمنة احتواء بالساعات: 2،4،3،48. احسب متوسطًا ووسيطًا وفسّر فرقهما بجملة.",
          en: "Containment times in hours: 2, 4, 3, 48. Compute mean and median and interpret their difference in one sentence.",
        },
        solution: {
          language: "python",
          code: '# MTTR بمتوسط ووسيط مع حادث شاذ\nimport statistics\ncontain = [2, 4, 3, 48]\nprint(f"mean={statistics.mean(contain):.1f}h median={statistics.median(contain):.1f}h n={len(contain)}")\nprint("typical containment is hours; the 48h incident needs its own review")',
          explanation: {
            ar: "متوسط فوق أربع عشرة ساعة ووسيط ثلاث ونصف؛ المعتاد ساعات والشاذ يستحق مراجعة نظام خاصة.",
            en: "Mean above fourteen hours, median three and a half; typical is hours and the outlier deserves its own system review.",
          },
        },
      },
      {
        title: { ar: "ارفض مقياسًا مضللًا", en: "Refuse a misleading metric" },
        prompt: {
          ar: "اقترح بديلًا موثوقًا لمقياس عدد قواعد كشف الفريق، واشرح سلوكًا ضارًا يولده الأصلي.",
          en: "Propose a trustworthy alternative to team rule-count metric, and explain harmful behaviour the original generates.",
        },
        solution: {
          language: "text",
          code: "الأصلي يكافئ تكاثر قواعد متداخلة ضجيجية بلا قيمة مثبتة.\nالبديل: تقنيات مستهدفة مختبَرة بمحاكاة مؤرخة من مجموع مستهدف، مع دقة وضجيج أسبوعي.\nRule count rewards noisy duplication; tested-technique ratio with precision and noise rewards proven value.",
          explanation: {
            ar: "بديل يقيس قيمة مثبتة وضجيجًا معًا يولد سلوك اختبار وضبط لا تكاثر ملفات.",
            en: "An alternative measuring proven value with noise generates testing and tuning behaviour, not file multiplication.",
          },
        },
      },
    ],
    takeawaysAr: [
      "MTTD اكتشاف وMTTR استجابة بتعريف بداية ونهاية مكتوب ثابت.",
      "متوسط ووسيط وعدد حوادث معًا أصدق من أي رقم وحيد.",
      "لوحة خمسة أرقام بقرار وراء كل رقم واتجاه أربعة أسابيع.",
      "ارفض مقاييس تكافئ ضجيجًا أو ادعاء أو إغلاقًا متسرعًا.",
    ],
    takeawaysEn: [
      "MTTD detection and MTTR response with fixed written start/end definitions.",
      "Mean, median, and incident count together beat any single number.",
      "Five-number dashboard with a decision behind each and a four-week trend.",
      "Refuse metrics rewarding noise, claiming, or hasty closure.",
    ],
    glossary: [
      {
        term: "MTTD",
        termAr: "متوسط زمن الاكتشاف",
        definition: {
          ar: "متوسط مدة من أول سلوك شرير معروف حتى اكتشاف موثق.",
          en: "Average duration from first known evil behaviour to documented detection.",
        },
      },
      {
        term: "MTTR",
        termAr: "متوسط زمن الاستجابة",
        definition: {
          ar: "متوسط مدة من الاكتشاف حتى احتواء أو إصلاح موثق بتعريف فريقك.",
          en: "Average duration from detection to documented containment or remediation, by your definition.",
        },
      },
      {
        term: "Median",
        termAr: "الوسيط",
        definition: {
          ar: "قيمة منتصف مرتبة تقاوم أثر قيم شاذة متطرفة.",
          en: "Middle ordered value resisting extreme outlier effects.",
        },
      },
      {
        term: "Tested Coverage",
        termAr: "التغطية المختبَرة",
        definition: {
          ar: "نسبة تقنيات مستهدفة أثبتت محاكاة آمنة أن قواعدك تصيدها.",
          en: "Ratio of targeted techniques safe simulation proved your rules catch.",
        },
      },
      {
        term: "Outlier",
        termAr: "القيمة الشاذة",
        definition: {
          ar: "حادث متطرف زمنيًا يستحق مراجعة نظام خاصة لا إخفاء بمتوسط.",
          en: "A time-extreme incident deserving its own system review, not mean-hiding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: لوحة مقاييس أسبوعية مبسطة بتعريفات\n# python3 metrics_dashboard.py\nimport statistics\nweek = {"high_alerts": 14, "triage_median_min": 22,\n        "noisiest_precision": 0.18, "silent_sources": 1,\n        "newly_tested_techniques": 2}\nfor key, value in week.items():\n    print(key, value)\nprint("decision: tune noisiest rule, fix silent source, keep hunt time")',
    quiz: [
      {
        questionAr: "تعريف MTTD الدقيق يحتاج؟",
        questionEn: "Precise MTTD definition needs?",
        optionsAr: [
          "نقطتي بداية ونهاية مكتوبتين ثابتتين",
          "متوسطًا فقط بلا عدد حوادث أبدًا",
          "لونًا أخضر في لوحة عرض الإدارة",
          "مقارنة بفرق أخرى بلا تعريفات موحدة عند الاعتماد على الانطباع الأول وحده دائمًا",
        ],
        optionsEn: [
          "Fixed written start and end points",
          "Only a mean with no incident count ever",
          "A green colour in the management display dashboard",
          "Comparison with other teams without unified definitions when relying on first impression alone, always",
        ],
        answer: 0,
        explanationAr: "بداية ونهاية مكتوبتان تمنعان تلاعب تجميل الرقم.",
        explanationEn:
          "Written start and end prevent beautifying manipulation.",
      },
      {
        questionAr: "متوسط اكتشاف 121 ساعة ووسيط ساعتين يعني؟",
        questionEn: "Mean detection 121 hours, median two hours means?",
        optionsAr: [
          "كل الحوادث اكتشفت بعد خمسة أيام تقريبًا في أغلب أيام العمل العادية دون مراجعة",
          "معتاد سريع وحادث شاذ متأخر يرفع المتوسط",
          "بيانات القياس فاسدة حتمًا بلا أي معنى",
          "الوسيط خطأ دائمًا والمتوسط صواب مطلق",
        ],
        optionsEn: [
          "All incidents were detected after about five days on most ordinary working days without review",
          "Typical fast detection and a late outlier raising the mean",
          "Measurement data is certainly corrupt with no meaning",
          "Median is always wrong and mean is absolute truth",
        ],
        answer: 1,
        explanationAr: "شاذ متأخر واحد يشوه متوسطًا ووسيط يمثل المعتاد.",
        explanationEn:
          "One late outlier distorts the mean; median represents the typical.",
      },
      {
        questionAr: "أي مقياس مضلل وحده؟",
        questionEn: "Which metric is misleading alone?",
        optionsAr: [
          "دقة قاعدة مع ضجيجها الأسبوعي معًا بحسب ما تقوله الواجهة في لحظتها الأولى",
          "تغطية مختبَرة بمحاكاة مؤرخة موثقة",
          "عدد تنبيهات أسبوعي بلا دقة أو سياق",
          "MTTD بمتوسط ووسيط وعدد وتعريف",
        ],
        optionsEn: [
          "Rule precision together with its weekly noise according to what the interface says at first glance",
          "Tested coverage by documented dated simulation",
          "Weekly alert count with no precision or context",
          "MTTD with mean, median, count, and definition",
        ],
        answer: 2,
        explanationAr: "عدد تنبيهات وحده يكافئ ضجيجًا ويعاقب ضبطًا ناجحًا.",
        explanationEn:
          "Alert count alone rewards noise and punishes successful tuning.",
      },
      {
        questionAr: "قياس بلا عقاب أشخاص يولد؟",
        questionEn: "Measurement without punishing people generates?",
        optionsAr: [
          "إخفاء حوادث متأخرة خوفًا من اللوم",
          "إلغاء كل المقاييس من لوحة الفريق نهائيًا دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "تنبيهات أكثر وضجيجًا أعلى كل أسبوع",
          "صدق تعريفات وإصلاح نظام بدل تجميل أرقام",
        ],
        optionsEn: [
          "Hiding late incidents for fear of blame",
          "Cancelling all metrics from the team dashboard forever with no need to check extra data or context ever",
          "More alerts and higher noise every week",
          "Honest definitions and system repair instead of number beautification",
        ],
        answer: 3,
        explanationAr: "أمان القياس ينتج صدقًا وإصلاح سلسلة لا تجميل رقم.",
        explanationEn:
          "Measurement safety produces honesty and chain repair, not number beautification.",
      },
    ],
  },
  {
    slug: "purple-teaming-validation",
    titleAr:
      "الفريق البنفسجي والتحقق (Purple Teaming): هجوم مصرح يكشف عمى الدفاع",
    titleEn:
      "Purple Teaming and Validation: Authorized Attack Revealing Defensive Blindness",
    summaryAr:
      "جلسة بنفسجية تعاون منظم: مهاجم مصرح ينفذ تقنية، ومدافع يراقب كشفه لحظيًا، وكلاهما يتعلم ويصلح فورًا. تتعلم قواعد اشتباك ونطاقًا مكتوبًا، وسيناريو متدرجًا، وتقرير فجوات بأولويات إصلاح، وحدود أمان لا تُكسر.",
    summaryEn:
      "A purple session is organized collaboration: an authorized attacker executes a technique, a defender watches detection live, and both learn and fix immediately. Learn rules of engagement and written scope, a graduated scenario, a gap report with fix priorities, and unbreakable safety limits.",
    duration: "85 دقيقة",
    source: "https://attack.mitre.org/resources/",
    prerequisitesAr: [
      "اختبار Atomic وخريطة تغطية مختبَرة من الدروس السابقة.",
      "أدوار أزرق وأحمر وبنفسجي وتصريح مكتوب من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Atomic testing and tested coverage map from earlier lessons.",
      "Blue, red, purple roles and written authorization from Lesson 1.",
    ],
    objectivesAr: [
      "تمييز بنفسجي تعاوني عن أحمر خفي وأزرق دفاعي وحده.",
      "كتابة قواعد اشتباك ونطاق وسلامة قبل أي محاكاة.",
      "تنفيذ سيناريو متدرج بتقنيات مرتبة ومراقبة كشف لحظية.",
      "تقرير فجوات بأولوية إصلاح ومالك وموعد إعادة اختبار.",
    ],
    objectivesEn: [
      "Distinguish collaborative purple from stealth red and blue alone.",
      "Write rules of engagement, scope, and safety before any simulation.",
      "Execute a graduated scenario with ordered techniques and live detection watching.",
      "Report gaps with fix priority, owner, and retest date.",
    ],
    explanationAr: [
      "الفريق البنفسجي (Purple Team) ليس فريقًا ثالثًا دائمًا بل طريقة عمل: مهاجم مصرح ومدافع في غرفة واحدة أو قناة واحدة، ينفذ الأول تقنية معلنة، ويراقب الثاني هل نبّه الكشف ومتى وبأي حقول، ثم يصلحان معًا ويعيدان الاختبار. يقابله فريق أحمر خفي يختبر بلا إعلان لقياس واقعية أشد، وفريق أزرق وحده يبني بلا خصم حي. بنفسجي أسرع تعلمًا وأرخص إصلاحًا، وأحمر خفي أصدق قياسًا لجاهزية ناضجة؛ ترتيب نضج طبيعي يبدأ بنفسجيًا.",
      "قواعد الاشتباك (Rules of Engagement) وثيقة قبل أي تنفيذ: نطاق أنظمة وحسابات وشبكات مسموحة وممنوعة، ونافذة زمنية، وتقنيات مسموحة ومحظورة كحذف بيانات أو إيقاف خدمة، وبيانات مخترعة فقط، وقناة طوارئ وإيقاف فوري، ومسؤول سلامة يوقف الجلسة بكلمة واحدة. في هذا الكورس نطاقك مختبر معزول تملكه فقط؛ محاكاة على بيئة عمل حقيقية تحتاج تصريحًا مكتوبًا من مالكها وقيادتها، بلا استثناء لصغر اختبار.",
      "سيناريو متدرج يحاكي قصة مهاجم لا تقنيات مبعثرة: دخول بتخمين، تنفيذ PowerShell، ثبات بمفتاح تشغيل، اكتشاف حسابات، حركة لحساب مدير، حجم صادر تجريبي لخادم مختبر. كل خطوة تقنية ATT&CK مسماة ووقت تنفيذ موثق ومراقبة تنبيه. فجوة عند خطوة مبكرة تعني إصلاحها قبل الاحتفال بكشف خطوة متأخرة؛ مهاجم حقيقي يمر بالمبكرة أولًا.",
    ],
    explanationEn: [
      "A purple team is not always a third permanent team but a way of working: authorized attacker and defender in one room or channel, the first executes an announced technique, the second watches whether detection alerted, when, and with what fields, then they fix together and retest. Against it, a stealth red team tests unannounced for harsher realism, and blue alone builds with no live adversary. Purple learns fastest and fixes cheapest; stealth red measures mature readiness honestly; natural maturity starts purple.",
      "Rules of engagement are a document before any execution: allowed and forbidden systems, accounts, and networks scope; time window; allowed and banned techniques such as data deletion or service stopping; invented data only; emergency channel and immediate stop; a safety owner who halts the session with one word. In this course your scope is an isolated lab you own only; simulation on a real work environment needs written authorization from its owner and leadership, no exception for test smallness.",
      "A graduated scenario simulates an attacker story, not scattered techniques: logon guessing entry, PowerShell execution, Run-key persistence, account discovery, movement to an admin account, sample outbound volume to a lab server. Each step is a named ATT&CK technique with documented execution time and alert watching. A gap at an early step means fixing it before celebrating late-step detection; a real attacker passes the early step first.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: جلسة بنفسجية مبسطة بجدول نتائج",
          en: "From zero: a mini purple session with a results table",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: خطوات سيناريو تجريبية بنتيجة كشف كل منها. (1) نعرّف خطوات وتقنيات وزمن تنبيه أو غيابه. (2) نطبع جدولًا. (3) نحدد أول فجوة مبكرة أولوية إصلاح. غيّر نتيجة خطوة وشغّل مجددًا. جدول كهذا قلب تقرير بنفسجي مهني.",
            "في مختبرك تنفذ الخطوات بأحداث بريئة مولدة يدويًا أو اختبارات Atomic مقروءة ومنظفة، وتراقب SIEM لحظيًا مع زميل أو وحدك بجدول موقوت. تعاون بلا جدول ذاكرة انطباعات.",
          ],
          en: [
            "A small working example: sample scenario steps with each detection result. (1) Define steps, techniques, alert time or absence. (2) Print a table. (3) Name the first early gap as fix priority. Change one step's result and rerun. Such a table is a professional purple report's heart.",
            "In your lab you execute steps with manually generated benign events or read-and-cleaned Atomic tests, watching the SIEM live with a colleague or alone with a timed table. Collaboration without a table is impression memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جلسة بنفسجية مبسطة: خطوات سيناريو ونتيجة كشف كل خطوة\nsteps = [\n    ("logon guessing", "T1110", 4),        # تنبيه بعد 4 دقائق\n    ("powershell encoded", "T1059.001", 2),\n    ("run key persistence", "T1547.001", None),  # لا تنبيه: فجوة\n    ("account discovery", "T1087", None),\n    ("sample exfiltration", "T1048", 9),\n]\nfor name, technique, minutes in steps:\n    result = f"ALERT {minutes}m" if minutes is not None else "NO ALERT - GAP"\n    print(f"{technique:10s} {name:22s} {result}")\ngaps = [s for s in steps if s[2] is None]\nprint(f"gaps={len(gaps)} first fix priority: {gaps[0][1]} {gaps[0][0]}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خمس خطوات سيناريو بزمن تنبيه أو غياب. (2) جدول نتائج. (3) فجوتان وأولاهما ثبات مفتاح تشغيل أولوية إصلاح قبل اكتشاف حسابات. كشف تسريب متأخر لا يعوض عمى ثبات مبكر يمر به مهاجم أولًا.",
            en: "Line by line: (1) five scenario steps with alert time or absence. (2) results table. (3) two gaps, first being Run-key persistence as fix priority before account discovery. Late exfiltration detection does not compensate early persistence blindness an attacker passes first.",
          },
          expectedOutput:
            "T1110      logon guessing         ALERT 4m\nT1059.001  powershell encoded     ALERT 2m\nT1547.001  run key persistence    NO ALERT - GAP\nT1087      account discovery      NO ALERT - GAP\nT1048      sample exfiltration    ALERT 9m\ngaps=2 first fix priority: T1547.001 run key persistence",
        },
      },
      {
        title: {
          ar: "تقرير فجوات بأولوية ومالك وإعادة اختبار",
          en: "Gap report with priority, owner, and retest",
        },
        paragraphs: {
          ar: [
            "كل فجوة في التقرير: تقنية وخطوة ودليل غياب تنبيه وسبب مرجح (مصدر غائب، قاعدة غائبة، حقل مكسور، ضجيج أخفى) وإصلاح مقترح ومالك وموعد إعادة اختبار بنفس خطوة السيناريو. إعادة اختبار بنفس الخطوة تثبت إصلاحًا؛ خطوة مختلفة قد تنجح لسبب آخر وتخفي فجوة أصلية باقية.",
            "شارك التقرير مع قيادة بلغة خطر: مهاجم يصل لثبات صامت في دقائق، وإصلاحه قاعدة ومصدر بكلفة كذا وموعد كذا. فجوات بلا مالك وموعد قائمة أمنيات مؤجلة للأبد.",
          ],
          en: [
            "Each report gap: technique, step, no-alert evidence, likely cause (absent source, absent rule, broken field, hiding noise), proposed fix, owner, and retest date with the same scenario step. Retesting the same step proves a fix; a different step may pass for another reason, hiding the original gap.",
            "Share the report with leadership in risk language: an attacker reaches silent persistence in minutes; its fix is a rule and source costing this by that date. Gaps without owner and date are a forever-deferred wish list.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي فجوة تصلح أولًا؟",
            en: "Decision: which gap do you fix first?",
          },
          headers: {
            ar: ["الحالة", "الأولوية", "لماذا"],
            en: ["Case", "Priority", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فجوة خطوة مبكرة يمر بها كل مهاجم",
                "الأولى",
                "إصلاح مبكر يقطع قصة الهجوم من بدايتها",
              ],
              cellsEn: [
                "Early-step gap every attacker passes",
                "First",
                "Early fix cuts the attack story at its start",
              ],
            },
            {
              cellsAr: [
                "فجوة مصدر بيانات غائب لتقنية شائعة",
                "عالية: اجمع المصدر",
                "لا قاعدة ولا صيد بلا عيون على السلوك",
              ],
              cellsEn: [
                "Absent data source gap for common technique",
                "High: collect source",
                "No rule or hunt without eyes on behaviour",
              ],
            },
            {
              cellsAr: [
                "قاعدة موجودة لم تنبّه لحقل مكسور",
                "عالية وسريعة",
                "إصلاح حقل أرخص من بناء كشف جديد",
              ],
              cellsEn: [
                "Existing rule silent from broken field",
                "High and fast",
                "Field fix is cheaper than new detection building",
              ],
            },
            {
              cellsAr: [
                "فجوة تقنية نادرة متأخرة بأثر محدود",
                "أخّرها موثقة",
                "أولوية خطر حقيقي لا اكتمال جدول",
              ],
              cellsEn: [
                "Rare late technique gap, limited impact",
                "Defer documented",
                "Real-risk priority, not table completeness",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سلامة وأخلاق جلسة بنفسجية",
          en: "Purple session safety and ethics",
        },
        paragraphs: {
          ar: [
            "سلامة قبل تعلم: نطاق مكتوب، وبيانات مخترعة، ولقطات، وتنظيف حسابات وملفات وثبات تجريبي بعد الجلسة، وقناة إيقاف فوري، وعدم لمس أنظمة خارج نطاق ولو ظهرت فرصة مغرية. فضول خارج نطاق خرق تصريح ينهي ثقة برنامج بنفسجي كله.",
            "عامل زميلك المهاجم المصرح كشريك تعلم لا خصم غرور؛ هدفكما فجوة مكتشفة مبكرًا لا فائز جلسة. ثقافة لوم تخفي فجوات قادمة خوفًا.",
          ],
          en: [
            "Safety before learning: written scope, invented data, snapshots, cleanup of test accounts, files, and persistence after the session, immediate-stop channel, and never touching out-of-scope systems however tempting an opportunity appears. Out-of-scope curiosity is an authorization breach ending a whole purple programme's trust.",
            "Treat your authorized attacker colleague as a learning partner, not an ego opponent; your goal is an early-found gap, not a session winner. Blame culture hides future gaps in fear.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "نطاق مكتوب أو لا جلسة",
            en: "Written scope or no session",
          },
          body: {
            ar: "مختبرك المعزول فقط في هذا الكورس؛ أي بيئة حقيقية بتصريح مكتوب من مالكها وقيادتها وقواعد اشتباك موقعة قبل التنفيذ.",
            en: "Your isolated lab only in this course; any real environment needs written owner and leadership authorization and signed rules of engagement before execution.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "احتفال كشف متأخر وعمى مبكر",
          en: "Celebrating late detection with early blindness",
        },
        body: {
          ar: "مهاجم يمر بمبكر صامت أولًا؛ أول فجوة مبكرة أولوية إصلاح قبل أي احتفال.",
          en: "An attacker passes early silence first; first early gap is fix priority before any celebration.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "جلسة بلا جدول نتائج موقوت",
          en: "Session without a timed results table",
        },
        body: {
          ar: "ذاكرة انطباعات لا تثبت تغطية ولا تقود إصلاحًا؛ خطوة وتقنية ووقت ونتيجة لكل تنفيذ.",
          en: "Impression memory proves no coverage and drives no fix; step, technique, time, result per execution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب قواعد اشتباك مختبر",
          en: "Write lab rules of engagement",
        },
        prompt: {
          ar: "اكتب خمسة بنود: نطاق وزمن وتقنيات ممنوعة وبيانات وإيقاف طارئ لجلسة مختبرك.",
          en: "Write five clauses: scope, time, banned techniques, data, emergency stop for your lab session.",
        },
        solution: {
          language: "text",
          code: "النطاق: جهازا مختبر معزول LAB-WS وLAB-SRV فقط، لا شبكة منزلية ولا إنترنت.\nالزمن: جلسة ساعتين بلقطة قبل البدء وتنظيف بعد الانتهاء.\nممنوع: حذف بيانات، إيقاف خدمة، أي هدف خارج النطاق.\nالبيانات: حسابات وملفات مخترعة فقط.\nالإيقاف: كلمة STOP من أي مشارك تنهي التنفيذ فورًا وتوثق الحالة.\nScope, time, banned, data, emergency stop.",
          explanation: {
            ar: "بنود مكتوبة قبل تنفيذ تحمي أشخاصًا وأنظمة وثقة برنامج كامل.",
            en: "Clauses written before execution protect people, systems, and a whole programme's trust.",
          },
        },
      },
      {
        title: { ar: "رتّب إصلاح فجوات", en: "Rank gap fixes" },
        prompt: {
          ar: "فجوات: ثبات مبكر بلا قاعدة، تسريب متأخر بقاعدة مكسورة حقل، تقنية نادرة بلا مصدر. رتّب وعلل.",
          en: "Gaps: early persistence no rule, late exfiltration broken-field rule, rare technique no source. Rank and justify.",
        },
        solution: {
          language: "text",
          code: "الأولى ثبات مبكر: يمر به مهاجم أولًا وإصلاحه قاعدة على مصدر موجود.\nالثانية حقل مكسور: إصلاح سريع رخيص يعيد قاعدة قائمة.\nالأخيرة نادرة بلا مصدر: موثقة مؤجلة بأولوية خطر أقل.\nEarly persistence, broken field, rare no-source.",
          explanation: {
            ar: "ترتيب بموقع خطوة وكلفة إصلاح وشيوع تقنية، لا بترتيب اكتشاف فجوات.",
            en: "Ranking by step position, fix cost, and technique prevalence, not gap discovery order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنفسجي تعاون معلن: تنفيذ ومراقبة كشف وإصلاح وإعادة اختبار فورية.",
      "قواعد اشتباك ونطاق مكتوب وسلامة قبل أي محاكاة بلا استثناء.",
      "سيناريو قصة متدرج وأول فجوة مبكرة أولوية إصلاح قصوى.",
      "تقرير فجوات بسبب ومالك وموعد إعادة اختبار بنفس الخطوة.",
    ],
    takeawaysEn: [
      "Purple is announced collaboration: execute, watch detection, fix, retest immediately.",
      "Rules of engagement, written scope, and safety before any simulation, no exceptions.",
      "Graduated story scenario; first early gap is top fix priority.",
      "Gap report with cause, owner, and same-step retest date.",
    ],
    glossary: [
      {
        term: "Purple Team",
        termAr: "الفريق البنفسجي",
        definition: {
          ar: "تعاون معلن بين مهاجم مصرح ومدافع لتنفيذ ومراقبة وإصلاح فوري.",
          en: "Announced collaboration between authorized attacker and defender to execute, watch, fix immediately.",
        },
      },
      {
        term: "Rules of Engagement",
        termAr: "قواعد الاشتباك",
        definition: {
          ar: "وثيقة نطاق وزمن وتقنيات مسموحة وممنوعة وإيقاف طارئ قبل محاكاة.",
          en: "Document of scope, time, allowed/banned techniques, and emergency stop before simulation.",
        },
      },
      {
        term: "Scope",
        termAr: "النطاق",
        definition: {
          ar: "أنظمة وحسابات وشبكات مسموحة صراحة، وما عداها ممنوع لمسه.",
          en: "Explicitly allowed systems, accounts, and networks; everything else untouchable.",
        },
      },
      {
        term: "Gap",
        termAr: "الفجوة",
        definition: {
          ar: "تقنية أو خطوة سيناريو لم ينبّه عليها كشفك بدليل موثق.",
          en: "A technique or scenario step your detection did not alert on, with documented evidence.",
        },
      },
      {
        term: "Retest",
        termAr: "إعادة الاختبار",
        definition: {
          ar: "تنفيذ نفس خطوة فجوة بعد إصلاح لإثبات أن الكشف صار يصيدها.",
          en: "Re-executing the same gap step after a fix to prove detection now catches it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: تقرير فجوات بنفسجي مبسط بأولويات\n# python3 purple_gaps.py\ngaps = [\n    {"technique": "T1547.001", "cause": "no rule", "owner": "detection", "retest": "2027-01-10"},\n    {"technique": "T1087", "cause": "field broken", "owner": "platform", "retest": "2027-01-12"},\n]\nfor g in gaps:\n    print(g["technique"], g["cause"], "owner:", g["owner"], "retest:", g["retest"])',
    quiz: [
      {
        questionAr: "جوهر عمل بنفسجي؟",
        questionEn: "Purple work's essence?",
        optionsAr: [
          "تعاون معلن تنفيذ ومراقبة وإصلاح وإعادة اختبار",
          "مهاجم خفي بلا إعلان لقياس واقعية قصوى",
          "مدافع وحده يبني قواعد بلا خصم حي أبدًا",
          "اجتماع إداري بلا تنفيذ تقنيات فعلية مطلقًا في بيئة العمل المعتادة دون تحقق إضافي",
        ],
        optionsEn: [
          "Announced collaboration: execute, watch, fix, retest",
          "A stealth attacker unannounced for maximum realism",
          "A defender alone building rules with no live adversary ever",
          "A management meeting with no actual technique execution at all in the usual work environment without extra checking",
        ],
        answer: 0,
        explanationAr: "إعلان وتعاون وإصلاح فوري أسرع تعلم دفاعي.",
        explanationEn:
          "Announcement, collaboration, and immediate fix are fastest defensive learning.",
      },
      {
        questionAr: "قبل أي جلسة بنفسجية يجب؟",
        questionEn: "Before any purple session there must be?",
        optionsAr: [
          "حماس فريق وكاميرا توثيق اجتماعية فقط",
          "نطاق وقواعد اشتباك مكتوبة وتصريح واضح",
          "أدوات هجوم حديثة بلا قراءة أو حدود",
          "هدف إنتاجي حقيقي لإثبات الجدية الكاملة كما يبدو من أول نظرة سريعة على التنبيه",
        ],
        optionsEn: [
          "Team enthusiasm and a social documentation camera only",
          "Written scope, rules of engagement, and clear authorization",
          "Modern attack tools with no reading or limits",
          "A real production target to prove complete seriousness as it appears from a first quick look at the alert",
        ],
        answer: 1,
        explanationAr: "نطاق مكتوب وتصريح وسلامة شروط تنفيذ لا استثناء لها.",
        explanationEn:
          "Written scope, authorization, and safety gate execution without exception.",
      },
      {
        questionAr: "فجوة ثبات مبكر وكشف تسريب متأخر ناجح. الأولوية؟",
        questionEn:
          "Early persistence gap, late exfiltration detection working. Priority?",
        optionsAr: [
          "احتفال تسريب وتأجيل ثبات لعام قادم",
          "حذف قاعدة تسريب لأنها نجحت مرة واحدة",
          "إصلاح ثبات مبكر أولًا يمر به مهاجم أولًا",
          "إلغاء جلسات بنفسجية نهائيًا بعد اليوم عند الاعتماد على الانطباع الأول وحده دائمًا",
        ],
        optionsEn: [
          "Celebrate exfiltration and defer persistence to next year",
          "Delete the exfiltration rule because it succeeded once",
          "Fix early persistence first; an attacker passes it first",
          "Cancel purple sessions forever after today when relying on first impression alone, always",
        ],
        answer: 2,
        explanationAr: "أول فجوة مبكرة تقطع قصة هجوم من بدايتها عند إصلاحها.",
        explanationEn:
          "First early gap, when fixed, cuts the attack story at its start.",
      },
      {
        questionAr: "إعادة اختبار فجوة صحيحة تكون؟",
        questionEn: "Correct gap retest is?",
        optionsAr: [
          "خطوة مختلفة أسهل تنجح وتخفي فجوة أصلية في أغلب أيام العمل العادية دون مراجعة",
          "رأي كاتب قاعدة بأنها صارت تعمل غالبًا",
          "لون أخضر جديد في خريطة عرض الإدارة",
          "نفس خطوة سيناريو بعد إصلاح بدليل تنبيه",
        ],
        optionsEn: [
          "A different easier step that passes and hides the original gap on most ordinary working days without review",
          "Rule author's opinion that it probably works now",
          "A new green colour in the management display map",
          "The same scenario step after a fix, with alert evidence",
        ],
        answer: 3,
        explanationAr: "نفس الخطوة بدليل تنبيه تثبت إصلاحًا لا ادعاءه.",
        explanationEn:
          "Same step with alert evidence proves a fix, not claims it.",
      },
    ],
  },
];
