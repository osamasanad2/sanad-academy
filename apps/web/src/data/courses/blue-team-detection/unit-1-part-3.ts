import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 1 part 3: lifecycle and lab project. */
export const blueTeamDetectionUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "detection-engineering-lifecycle",
    titleAr:
      "دورة حياة هندسة الكشف (Detection Engineering Lifecycle): من فكرة إلى قاعدة حية",
    titleEn: "Detection Engineering Lifecycle: From Idea to Living Rule",
    summaryAr:
      "هندسة الكشف ليست كتابة قاعدة مرة واحدة بل دورة حياة: فرضية، بيانات، نموذج أولي، اختبار، نشر، ضبط، تقاعد. تتعلم كل مرحلة بمثال واحد متصل: كشف إنشاء حساب مدير خارج ساعات العمل، ووثيقة حالة استخدام (Use Case) مهنية.",
    summaryEn:
      "Detection engineering is not writing a rule once but a lifecycle: hypothesis, data, prototype, test, deploy, tune, retire. Learn each stage through one continuous example — detecting admin-account creation outside working hours — and a professional use-case document.",
    duration: "85 دقيقة",
    source: "https://attack.mitre.org/techniques/T1136/",
    prerequisitesAr: [
      "الدروس السابقة: المصادر وSIEM وMITRE ATT&CK.",
      "مفهوم القاعدة والعتبة من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Previous lessons: sources, SIEM, and MITRE ATT&CK.",
      "Rule and threshold concepts from lesson 1.",
    ],
    objectivesAr: [
      "تسمية مراحل دورة حياة الكشف ومدخل كل مرحلة ومخرجها.",
      "كتابة فرضية كشف قابلة للاختبار ووثيقة حالة استخدام مختصرة.",
      "التمييز بين النموذج الأولي والنشر والضبط والتقاعد بمعايير رقمية.",
      "تتبع مثال إنشاء حساب مدير عبر المراحل كلها.",
    ],
    objectivesEn: [
      "Name detection lifecycle stages with each stage's input and output.",
      "Write a testable detection hypothesis and a concise use-case document.",
      "Distinguish prototype, deployment, tuning, and retirement by numeric criteria.",
      "Trace the admin-account example through every stage.",
    ],
    explanationAr: [
      "مهندس الكشف (Detection Engineer) يبني قواعد ترصد سلوك مهاجم وتختبرها وتصونها، كما يبني مهندس البرمجيات منتجًا له دورة حياة. المراحل سبع: (1) فرضية (Hypothesis) من تهديد أو حادث أو فجوة خريطة: «مهاجم ينشئ حساب مدير للثبات». (2) تحقق من البيانات: هل حدث 4720 وإضافة المجموعة 4732 يصلان SIEM فعلًا وبحقول كاملة؟ (3) نموذج أولي (Prototype) قاعدة بسيطة على بيانات تاريخية. (4) اختبار (Testing) بمحاكاة آمنة في المختبر وقياس إيجابيات كاذبة على بيانات حقيقية سابقة. (5) نشر (Deployment) بمراجعة زميل ودرجة خطورة وخطوات فرز مكتوبة. (6) ضبط (Tuning) بمتابعة الضجيج واستثناءات موثقة ضيقة. (7) تقاعد (Retirement) حين يموت المصدر أو تتغير التقنية، بأرشفة لا حذف صامت.",
      "وثيقة حالة الاستخدام (Use Case) صفحة واحدة تحفظ عقل القاعدة: الاسم ورقم تقنية ATT&CK، والفرضية، ومصادر البيانات وحقولها، ومنطق القاعدة بلغة بشرية قبل أي صيغة أداة، وخطوات فرز المحلل، والإيجابيات الكاذبة المتوقعة وعلاجها، ومالك القاعدة وتاريخ مراجعتها. بعد سنة، حين يسأل محلل جديد «لماذا توجد هذه القاعدة؟» تجيب الوثيقة لا ذاكرة من رحل.",
      "معايير رقمية تحكم الانتقال بين المراحل: لا نشر إن لم تُختبر القاعدة على بيانات تاريخية أسبوعين على الأقل وتُعرف إيجابياتها الكاذبة المتوقعة أسبوعيًا، ولا بقاء لقاعدة تنبيهاتها كلها ضجيج شهرًا كاملًا دون ضبط أو تقاعد، ولا استثناء دائم بلا تاريخ انتهاء ومالك. الكشف الجيد منتج يُقاس: دقة، وضجيج، وزمن فرز، وتغطية مثبتة.",
    ],
    explanationEn: [
      "A detection engineer builds rules that catch attacker behaviour, tests them, and maintains them, like a software engineer owning a product lifecycle. Seven stages: (1) hypothesis from a threat, incident, or map gap: 'an attacker creates an admin account for persistence'. (2) Data verification: do events 4720 and group-add 4732 actually reach the SIEM with complete fields? (3) Prototype: a simple rule over historical data. (4) Testing: safe lab simulation plus false-positive measurement on past real data. (5) Deployment with peer review, severity, and written triage steps. (6) Tuning: follow noise with narrow documented exceptions. (7) Retirement when the source dies or technique changes — archived, not silently deleted.",
      "A use-case document is one page preserving the rule's mind: name and ATT&CK technique number, hypothesis, data sources and fields, rule logic in human language before any tool syntax, analyst triage steps, expected false positives and their handling, rule owner and review date. A year later, when a new analyst asks 'why does this rule exist?', the document answers, not a departed person's memory.",
      "Numeric criteria govern stage transitions: no deployment unless tested on at least two weeks of historical data with expected weekly false positives known; no rule survives a full month of pure-noise alerts without tuning or retirement; no permanent exception without expiry date and owner. Good detection is a measured product: precision, noise, triage time, proven coverage.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: نموذج أولي لقاعدة حساب المدير",
          en: "From zero: prototype of the admin-account rule",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: أحداث إنشاء حساب تجريبية بساعة الإنشاء وصلاحيته. (1) نعرّف الأحداث. (2) القاعدة: حساب بصلاحية مدير أُنشئ خارج 8-18 أو في عطلة. (3) نطبع التنبيهات. غيّر ساعة حدث وشغّل مجددًا. لاحظ أن المنطق مكتوب بلغة بشرية أولًا في وثيقة حالة الاستخدام، ثم يُترجم لاحقًا إلى Sigma أو لغة SIEM دون تغيير المعنى.",
            "اختبار النموذج على بيانات تاريخية قبل النشر يكشف ضجيجه الحقيقي: حسابات خدمة تُنشأ ليلًا بجدولة معروفة مثلًا، فتُستثنى بضيق بمالك وتاريخ انتهاء، لا بإطفاء القاعدة كلها.",
          ],
          en: [
            "A small working example: sample account-creation events with hour and privilege. (1) Define events. (2) Rule: admin-privileged account created outside 08-18 or on a weekend. (3) Print alerts. Change one event's hour and rerun. Notice the logic is written in human language first in the use-case document, then translated later to Sigma or SIEM language without changing meaning.",
            "Testing the prototype on historical data reveals its real noise: service accounts created nightly by known automation, for example — excepted narrowly with owner and expiry, not by disabling the whole rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نموذج أولي: إنشاء حساب مدير خارج ساعات العمل\nevents = [\n    {"user": "svc-report", "admin": False, "hour": 10, "weekend": False},\n    {"user": "helpdesk.temp", "admin": True, "hour": 11, "weekend": False},\n    {"user": "svc-backup2", "admin": True, "hour": 3, "weekend": False},\n    {"user": "vendor.x", "admin": True, "hour": 12, "weekend": True},\n]\nfor e in events:\n    outside = e["hour"] < 8 or e["hour"] >= 18 or e["weekend"]\n    if e["admin"] and outside:  # مدير + خارج الدوام = تنبيه\n        print(f"ALERT T1136 admin-created user={e[\'user\']} hour={e[\'hour\']}")\nprint("prototype done: 2 alerts expected")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أربعة أحداث. (2) شرط خارج الدوام ساعة أو عطلة. (3) التنبيه للمدير خارج الدوام فقط: حسابان من أربعة. حساب مدير ظهرًا في يوم عمل لا يُنبَّه بهذه القاعدة، وترصده قواعد أخرى أو مراجعة صلاحيات دورية.",
            en: "Line by line: (1) four events. (2) outside-hours condition by hour or weekend. (3) alert only for admin outside hours: two of four. A midday weekday admin creation does not alert here; other rules or periodic access reviews catch it.",
          },
          expectedOutput:
            "ALERT T1136 admin-created user=svc-backup2 hour=3\nALERT T1136 admin-created user=vendor.x hour=12\nprototype done: 2 alerts expected",
        },
      },
      {
        title: {
          ar: "بوابات المراحل بمعايير رقمية",
          en: "Stage gates with numeric criteria",
        },
        paragraphs: {
          ar: [
            "كل انتقال مرحلة له بوابة (Gate) بسؤال رقمي: من الفرضية للبيانات: هل المصدر يصل وحقوله مكتملة بنسبة فوق 95%؟ من النموذج للاختبار: هل عُرف ضجيجه على أسبوعين تاريخيين؟ من الاختبار للنشر: هل نجحت محاكاة المختبر وراجعها زميل وكُتبت خطوات الفرز؟ من النشر للضبط: هل رُوجع ضجيج أول أسبوعين؟ بوابات مكتوبة تمنع قواعد مولودة ميتة أو ضجيجًا بلا مالك.",
            "وثّق قرارات البوابات في وثيقة حالة الاستخدام نفسها بتاريخ واسم؛ بعد أشهر تصبح هذه التواريخ دليل جودة عملك أمام أي تدقيق أو مراجعة حادث.",
          ],
          en: [
            "Each stage transition has a gate with a numeric question: hypothesis to data — does the source arrive with fields over 95% complete? Prototype to test — is its noise known over two historical weeks? Test to deploy — did lab simulation pass, a peer review it, and triage steps get written? Deploy to tune — was first-two-weeks noise reviewed? Written gates prevent stillborn rules and ownerless noise.",
            "Document gate decisions in the use-case document itself with date and name; months later those dates evidence your work quality to any audit or incident review.",
          ],
        },
        table: {
          title: {
            ar: "قرار: هل تنتقل القاعدة للمرحلة التالية؟",
            en: "Decision: does the rule advance to the next stage?",
          },
          headers: {
            ar: ["الحالة", "القرار", "لماذا"],
            en: ["Case", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فرضية قوية لكن مصدر بياناتها لا يصل SIEM",
                "توقف: اجمع المصدر أولًا",
                "لا قاعدة على بيانات غائبة",
              ],
              cellsEn: [
                "Strong hypothesis but its source does not reach the SIEM",
                "Stop: collect source first",
                "No rule on absent data",
              ],
            },
            {
              cellsAr: [
                "نموذج نجح مختبريًا وضجيجه التاريخي مجهول",
                "اختبر تاريخيًا قبل النشر",
                "ضجيج مجهول قد يغرق المحللين أول يوم",
              ],
              cellsEn: [
                "Prototype passed lab, historical noise unknown",
                "Test historically before deploying",
                "Unknown noise may flood analysts on day one",
              ],
            },
            {
              cellsAr: [
                "قاعدة منشورة ضجيجها كله معروف المصدر",
                "ضبط باستثناء ضيق موثق",
                "استثناء بمالك وانتهاء لا إطفاء للقاعدة",
              ],
              cellsEn: [
                "Deployed rule, all noise from known source",
                "Tune with narrow documented exception",
                "Exception with owner and expiry, not rule shutdown",
              ],
            },
            {
              cellsAr: [
                "مصدر القاعدة مات منذ شهر ولا بديل",
                "تقاعد موثق وأرشفة",
                "قاعدة عمياء تمنح ثقة زائفة خطيرة",
              ],
              cellsEn: [
                "Rule's source dead a month, no replacement",
                "Documented retirement and archive",
                "A blind rule grants dangerous false confidence",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "المالك والمراجعة الدورية",
          en: "Ownership and periodic review",
        },
        paragraphs: {
          ar: [
            "كل قاعدة لها مالك مسمى يراجعها دوريًا: هل مصدرها حي؟ هل ضجيجها مقبول؟ هل تقنيتها ما زالت شائعة؟ هل استثناءاتها منتهية؟ قواعد بلا مالك تتحول ببطء إلى ضجيج أو عمى، ومراجعة ربع سنوية قصيرة أرخص من اكتشاف العمى أثناء حادث حقيقي.",
            "اجعل المراجعة خفيفة برقم واحد لكل قاعدة: تنبيهات آخر 90 يومًا ونسبة الحقيقي منها. قاعدة بلا تنبيهات قد تكون ممتازة نادرة أو ميتة صامتة، والاختبار المختبري وحده يفرّق بينهما.",
          ],
          en: [
            "Every rule has a named owner reviewing it periodically: is its source alive, noise acceptable, technique still common, exceptions expired? Ownerless rules slowly become noise or blindness, and a short quarterly review is cheaper than discovering blindness during a real incident.",
            "Keep review light with one number per rule: alerts in the last 90 days and the true-positive ratio. A rule with no alerts may be excellent-and-rare or silently dead; only lab testing distinguishes them.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "وثيقة حالة الاستخدام صفحة واحدة",
            en: "The use-case document is one page",
          },
          body: {
            ar: "إن تجاوزت صفحتين لن يقرأها محلل وقت التنبيه؛ اجعل خطوات الفرز أولها بلغة آمرة قصيرة، والتفاصيل بعدها.",
            en: "If it exceeds two pages no analyst reads it during an alert; put triage steps first in short imperative language, details after.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نشر قاعدة بلا اختبار تاريخي",
          en: "Deploying without historical testing",
        },
        body: {
          ar: "أول يوم عمل قد يولد مئات التنبيهات فيفقد المحللون ثقتهم بالقاعدة وبالفريق كله.",
          en: "Day one may generate hundreds of alerts, destroying analyst trust in the rule and the team.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استثناء دائم بلا انتهاء",
          en: "Permanent exception without expiry",
        },
        body: {
          ar: "استثناء اليوم المشروع يصبح باب الغد المنسي؛ كل استثناء بمالك وتاريخ مراجعة.",
          en: "Today's legitimate exception becomes tomorrow's forgotten door; every exception needs owner and review date.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب فرضية قابلة للاختبار",
          en: "Write a testable hypothesis",
        },
        prompt: {
          ar: "اكتب فرضية كشف لمسح سجل التدقيق: السلوك، والمصدر، والحقول، ومعيار نجاح الاختبار المختبري.",
          en: "Write a detection hypothesis for audit-log clearing: behaviour, source, fields, and lab-test success criterion.",
        },
        solution: {
          language: "text",
          code: "الفرضية: مهاجم يمسح سجل Security لإخفاء أثره بعد دخول مريب.\nالمصدر: Windows Security حدث 1102 بحقول الحساب والوقت والجهاز.\nالمنطق: أي 1102 تنبيه عالٍ فورًا بلا عتبة.\nنجاح الاختبار: مسح سجل مختبر معزول يولد تنبيهًا خلال 5 دقائق بحقول كاملة.\nHypothesis, source 1102, immediate high alert, lab test within 5 minutes.",
          explanation: {
            ar: "فرضية جيدة تسمي سلوكًا ومصدرًا وحقولًا ومعيار نجاح رقميًا قبل كتابة أي صيغة قاعدة.",
            en: "A good hypothesis names behaviour, source, fields, and a numeric success criterion before any rule syntax.",
          },
        },
      },
      {
        title: { ar: "احسب دقة قاعدة", en: "Compute rule precision" },
        prompt: {
          ar: "قاعدة أطلقت 60 تنبيهًا في شهر: 9 حقيقية و51 ضجيجًا. احسب الدقة وقرر: ضبط أم تقاعد؟",
          en: "A rule fired 60 alerts in a month: 9 true, 51 noise. Compute precision and decide: tune or retire?",
        },
        solution: {
          language: "python",
          code: '# دقة القاعدة: الحقيقي مقسوم على الكل\ntrue_pos, total = 9, 60\nprecision = true_pos / total\nprint(f"precision={precision:.0%}")\nprint("decision: tune the known noise source, keep the rule")',
          explanation: {
            ar: "الدقة 15% منخفضة لكن تسعة تنبيهات حقيقية قيمة؛ القرار ضبط مصدر الضجيج لا تقاعد قاعدة تصيد فعلًا.",
            en: "Precision 15% is low but nine true alerts are valuable; tune the noise source, do not retire a rule that truly catches.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دورة الكشف: فرضية وبيانات ونموذج واختبار ونشر وضبط وتقاعد.",
      "وثيقة حالة الاستخدام صفحة تحفظ منطق القاعدة وخطوات فرزها ومالكها.",
      "بوابات رقمية بين المراحل تمنع قواعد ميتة وضجيجًا بلا مالك.",
      "كل قاعدة بمالك ومراجعة دورية واستثناءات منتهية التاريخ.",
    ],
    takeawaysEn: [
      "Detection lifecycle: hypothesis, data, prototype, test, deploy, tune, retire.",
      "The one-page use-case document preserves logic, triage steps, and owner.",
      "Numeric stage gates prevent dead rules and ownerless noise.",
      "Every rule has an owner, periodic review, and expiring exceptions.",
    ],
    glossary: [
      {
        term: "Hypothesis",
        termAr: "الفرضية",
        definition: {
          ar: "عبارة قابلة للاختبار عن سلوك مهاجم ومصدر رصده ومعيار نجاحه.",
          en: "A testable statement of attacker behaviour, its data source, and success criterion.",
        },
      },
      {
        term: "Use Case",
        termAr: "حالة الاستخدام",
        definition: {
          ar: "وثيقة صفحة واحدة لمنطق قاعدة ومصادرها وفرزها ومالكها.",
          en: "One-page document of a rule's logic, sources, triage, and owner.",
        },
      },
      {
        term: "Prototype",
        termAr: "النموذج الأولي",
        definition: {
          ar: "نسخة قاعدة بسيطة تُختبر على بيانات تاريخية قبل النشر.",
          en: "A simple rule version tested on historical data before deployment.",
        },
      },
      {
        term: "Tuning",
        termAr: "الضبط",
        definition: {
          ar: "تقليل ضجيج قاعدة باستثناءات ضيقة موثقة دون قتل إشارتها.",
          en: "Reducing rule noise with narrow documented exceptions without killing signal.",
        },
      },
      {
        term: "Precision",
        termAr: "الدقة",
        definition: {
          ar: "نسبة التنبيهات الحقيقية من كل تنبيهات القاعدة.",
          en: "Ratio of true alerts among all alerts a rule fires.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: لوحة دورة حياة قواعد مبسطة (بيانات تجريبية)\n# python3 lifecycle.py\nrules = [\n    {"name": "admin-created-offhours", "stage": "deployed", "alerts_30d": 6, "true": 2},\n    {"name": "audit-log-cleared", "stage": "testing", "alerts_30d": 0, "true": 0},\n    {"name": "old-vpn-guessing", "stage": "deployed", "alerts_30d": 140, "true": 0},\n]\nfor r in rules:\n    if r["stage"] == "deployed" and r["alerts_30d"] > 50 and r["true"] == 0:\n        print(f"REVIEW tune-or-retire: {r[\'name\']}")\n    elif r["stage"] == "testing":\n        print(f"GATE historical test pending: {r[\'name\']}")\n    else:\n        print(f"OK {r[\'name\']} precision={r[\'true\']}/{r[\'alerts_30d\']}")',
    quiz: [
      {
        questionAr: "ما أول مرحلة في دورة حياة الكشف؟",
        questionEn: "What is the first detection lifecycle stage?",
        optionsAr: [
          "فرضية قابلة للاختبار عن سلوك مهاجم",
          "النشر على بيئة الإنتاج مباشرة دون اختبار",
          "تقاعد القواعد القديمة وأرشفتها نهائيًا",
          "ضبط الاستثناءات بعد شكاوى المحللين",
        ],
        optionsEn: [
          "A testable hypothesis about attacker behaviour",
          "Deploying straight to production without testing",
          "Retiring old rules and archiving them forever",
          "Tuning exceptions after analyst complaints",
        ],
        answer: 0,
        explanationAr: "تبدأ الدورة بفرضية، ثم تحقق بيانات ونموذج واختبار.",
        explanationEn:
          "The lifecycle starts with a hypothesis, then data check, prototype, test.",
      },
      {
        questionAr: "قاعدة نجحت مختبريًا ولم تُختبر على بيانات تاريخية. القرار؟",
        questionEn:
          "A rule passed lab testing but was never tested historically. Decision?",
        optionsAr: [
          "انشرها فورًا فالمختبر يكفي دائمًا وحده",
          "اختبر ضجيجها تاريخيًا قبل أي نشر إنتاجي",
          "احذفها نهائيًا ولا تعيد النظر فيها أبدًا في أغلب أيام العمل العادية دون مراجعة",
          "انشرها بخطورة منخفضة حتى لا تزعج أحدًا",
        ],
        optionsEn: [
          "Deploy now; the lab always suffices alone",
          "Test its noise historically before any production deployment",
          "Delete it forever and never reconsider it on most ordinary working days without review",
          "Deploy at low severity so it disturbs nobody",
        ],
        answer: 1,
        explanationAr: "الضجيج التاريخي المجهول قد يغرق المحللين أول يوم.",
        explanationEn:
          "Unknown historical noise may flood analysts on day one.",
      },
      {
        questionAr: "ما وظيفة وثيقة حالة الاستخدام؟",
        questionEn: "What is the use-case document for?",
        optionsAr: [
          "إرضاء المدققين بورق لا يقرأه أحد أبدًا",
          "استبدال اختبار القاعدة في المختبر المعزول بحسب ما تقوله الواجهة في لحظتها الأولى",
          "حفظ منطق القاعدة ومصادرها وفرزها ومالكها",
          "تسجيل كلمات مرور الأنظمة المراقبة سرًا",
        ],
        optionsEn: [
          "Pleasing auditors with paper nobody ever reads",
          "Replacing rule testing in the isolated lab according to what the interface says at first glance",
          "Preserving rule logic, sources, triage, and owner",
          "Secretly recording monitored systems' passwords",
        ],
        answer: 2,
        explanationAr: "هي ذاكرة القاعدة المؤسسية وخطوات فرز المحلل.",
        explanationEn:
          "It is the rule's institutional memory and analyst triage steps.",
      },
      {
        questionAr: "قاعدة تنبيهاتها شهرًا كاملًا كلها ضجيج معروف. الإجراء؟",
        questionEn:
          "A rule's alerts for a full month are all known noise. Action?",
        optionsAr: [
          "تجاهلها فالضجيج علامة صحة دائمة أكيدة",
          "رفع خطورتها لتجبر المحللين على الانتباه دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "حذف مصدر بياناتها من SIEM نهائيًا فورًا",
          "ضبط باستثناء ضيق موثق أو تقاعد مبرر",
        ],
        optionsEn: [
          "Ignore it; noise is a certain permanent health sign",
          "Raise its severity to force analysts to pay attention with no need to check extra data or context ever",
          "Delete its data source from the SIEM forever immediately",
          "Tune with a narrow documented exception or justified retirement",
        ],
        answer: 3,
        explanationAr: "ضجيج كامل شهرًا يستوجب ضبطًا موثقًا أو تقاعدًا مبررًا.",
        explanationEn:
          "A month of pure noise demands documented tuning or justified retirement.",
      },
    ],
  },
  {
    slug: "unit1-project-home-soc-lab",
    titleAr:
      "مشروع الوحدة الأولى (Unit 1 Project): مختبر SOC منزلي وخريطة تغطية أولى",
    titleEn: "Unit 1 Project: Home SOC Lab and First Coverage Map",
    summaryAr:
      "تجمع الوحدة في مشروع واحد: مختبر معزول تملكه، ومصادر بيانات موثقة، وSIEM مبسط أو Wazuh، وثلاث حالات استخدام بوثائقها، وخريطة تغطية صادقة بثلاث درجات، وتقرير قصير بمعايير قبول قابلة للقياس.",
    summaryEn:
      "Combine the unit into one project: an isolated lab you own, documented data sources, a mini-SIEM or Wazuh, three use cases with documents, an honest three-grade coverage map, and a short report with measurable acceptance criteria.",
    duration: "180 دقيقة",
    source:
      "https://documentation.wazuh.com/current/installation-guide/index.html",
    prerequisitesAr: [
      "دروس الوحدة الأولى كلها: الأدوار والمصادر وSIEM وATT&CK ودورة الكشف.",
      "جهاز يستطيع تشغيل آلة افتراضية (Virtual Machine) أو حاويات.",
    ],
    prerequisitesEn: [
      "All Unit 1 lessons: roles, sources, SIEM, ATT&CK, lifecycle.",
      "A machine able to run a virtual machine or containers.",
    ],
    objectivesAr: [
      "بناء مختبر معزول آمن بلقطات استرجاع وبلا بيانات حقيقية.",
      "توثيق ثلاثة مصادر بيانات بحقولها وحجمها ومالكها.",
      "كتابة ثلاث وثائق حالات استخدام بفرضيات ومعايير اختبار.",
      "إنتاج خريطة تغطية وتقرير قبول بأرقام قابلة للتحقق.",
    ],
    objectivesEn: [
      "Build a safe isolated lab with snapshots and no real data.",
      "Document three data sources with fields, volume, and owner.",
      "Write three use-case documents with hypotheses and test criteria.",
      "Produce a coverage map and acceptance report with verifiable numbers.",
    ],
    explanationAr: [
      "المشروع يحوّل المعرفة إلى دليل عمل. مختبرك شبكة افتراضية معزولة (Host-Only أو شبكة داخلية) فيها جهازان على الأقل: هدف تولّد عليه أحداثًا، ومجمّع يجمعها. العزل يعني لا اتصال بشبكتك المنزلية الحقيقية ولا بالإنترنت إلا لتحديثات مقصودة، ولقطة استرجاع (Snapshot) قبل كل تجربة، وبيانات مخترعة فقط. هذه القواعد ليست شكلية؛ هي ما يجعل التدريب قانونيًا وآمنًا وقابلًا للتكرار.",
      "اختر مسارين بحسب جهازك: المسار الخفيف ببرامج Python تحاكي الجمع والقواعد على ملفات سجلات تجريبية، والمسار الكامل بتثبيت Wazuh بوكيل على جهاز الهدف باتباع وثائقه الرسمية. كلا المسارين يحقق أهداف التعلم نفسها إن وثّقت المصادر وحالات الاستخدام والاختبارات؛ الأداة وسيلة، والهندسة هي الغاية. لا تثبّت أي شيء على جهاز عملك الحقيقي أو شبكة صاحب عمل دون تصريح مكتوب.",
      "معايير القبول قابلة للقياس: ثلاثة مصادر موثقة تصل بياناتها فعليًا وتُبحث خلال خمس دقائق من الحدث، وثلاث حالات استخدام (تخمين دخول، إنشاء حساب مدير خارج الدوام، مسح سجل أو تعديل ملف حساس) لكل منها وثيقة واختبار مختبري ناجح موثق بالمخرجات، وخريطة تغطية بثلاث درجات لعشر تقنيات على الأقل، وتقرير صفحتين يذكر ما لم يُختبر بصدق. مشروع بلا ذكر حدوده تقرير ناقص مهما بدا جميلًا.",
    ],
    explanationEn: [
      "The project turns knowledge into evidence. Your lab is an isolated virtual network (host-only or internal) with at least two machines: a target generating events and a collector gathering them. Isolation means no connection to your real home network or the internet except deliberate updates, a snapshot before each experiment, and invented data only. These rules are not formalities; they make training legal, safe, and repeatable.",
      "Choose by your machine: the light path with Python programs simulating collection and rules over sample log files, or the full path installing Wazuh with an agent on the target following its official documentation. Both meet the same learning goals if you document sources, use cases, and tests; the tool is a means, engineering is the end. Install nothing on your real work machine or an employer's network without written authorization.",
      "Acceptance criteria are measurable: three documented sources whose data actually arrives and is searchable within five minutes of the event; three use cases (logon guessing, off-hours admin creation, log clearing or sensitive-file modification) each with a document and a successful lab test evidenced by output; a three-grade coverage map for at least ten techniques; and a two-page report honestly stating what was not tested. A project hiding its limits is an incomplete report however pretty.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هيكل المختبر الآمن خطوة خطوة",
          en: "From zero: safe lab structure step by step",
        },
        paragraphs: {
          ar: [
            "(1) أنشئ شبكة افتراضية داخلية معزولة في برنامج الآلات الافتراضية لديك. (2) جهاز هدف Linux أو Windows تجريبي بحسابات مخترعة. (3) جهاز مجمّع عليه Wazuh أو مجلد سجلات وبرامج Python. (4) لقطة استرجاع للهدف قبل أي تجربة. (5) تحقق من العزل: الهدف لا يصل شبكتك الحقيقية. اكتب هذه الخطوات في تقريرك مع لقطات أو مخرجات أوامر تثبتها.",
            "ولّد أحداثًا بريئة أولًا: دخول ناجح وفاشل متعمد بحساب تجريبي، وإنشاء مستخدم تجريبي، وتعديل ملف مراقب. ابحث عنها في المجمّع وسجّل زمن الوصول. أحداث بريئة موثقة تثبت السلسلة قبل أي محاكاة هجوم لاحقة.",
          ],
          en: [
            "(1) Create an isolated internal virtual network in your hypervisor. (2) A Linux or Windows target with invented accounts. (3) A collector with Wazuh or a log folder plus Python programs. (4) A target snapshot before any experiment. (5) Verify isolation: the target cannot reach your real network. Write these steps in your report with screenshots or command output proving them.",
            "Generate benign events first: deliberate successful and failed logons with a test account, creating a test user, modifying a watched file. Search for them in the collector and record arrival time. Documented benign events prove the chain before any later attack simulation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص قبول مبسط: هل وصلت أحداث المصادر الثلاثة؟\nsources = {"windows-security": 1240, "linux-auth": 860, "dns": 0}\nfor name, count in sources.items():\n    status = "OK" if count > 0 else "MISSING - investigate"\n    print(f"{name}: events={count} {status}")\npassed = sum(1 for c in sources.values() if c > 0)\nprint(f"acceptance sources: {passed}/3")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) عدد أحداث كل مصدر في نافذة الفحص. (2) حالة كل مصدر. (3) مجموع الناجح من ثلاثة. مصدر بصفر أحداث فشل قبول صريح لا يُجمَّل؛ يُشخَّص سببه ويُعاد الفحص.",
            en: "Line by line: (1) event count per source in the check window. (2) each source's status. (3) total passing of three. A zero-event source is an explicit acceptance failure, not to be decorated; diagnose and re-check.",
          },
          expectedOutput:
            "windows-security: events=1240 OK\nlinux-auth: events=860 OK\ndns: events=0 MISSING - investigate\nacceptance sources: 2/3",
        },
      },
      {
        title: {
          ar: "ثلاث حالات استخدام بوثائق واختبارات",
          en: "Three use cases with documents and tests",
        },
        paragraphs: {
          ar: [
            "لكل حالة استخدام وثيقة صفحة: فرضية وتقنية ATT&CK ومصدر وحقول ومنطق بلغة بشرية وخطوات فرز وإيجابيات كاذبة متوقعة ومالك. ثم اختبار مختبري: ولّد الحدث بأمان، وسجّل وقت التوليد ووقت التنبيه والمخرجات الحرفية. ثلاث حالات ناجحة موثقة أثمن من ثلاثين قاعدة بلا اختبار.",
            "راجع وثائقك بعيون محلل ليل متعب: هل خطوات الفرز أول الوثيقة؟ هل يعرف ماذا يفعل إن كان التنبيه حقيقيًا؟ هل رقم التصعيد موجود؟ وثيقة لا تنفع وقت التنبيه زخرفة أرشيفية.",
          ],
          en: [
            "Each use case gets a one-page document: hypothesis, ATT&CK technique, source and fields, human-language logic, triage steps, expected false positives, owner. Then a lab test: generate the event safely, record generation time, alert time, and literal output. Three documented passing use cases beat thirty untested rules.",
            "Review your documents through a tired night analyst's eyes: are triage steps first? Do they know what to do if real? Is the escalation contact present? A document useless during an alert is archival decoration.",
          ],
        },
        table: {
          title: {
            ar: "قرار: معايير قبول المشروع",
            en: "Decision: project acceptance criteria",
          },
          headers: {
            ar: ["العنصر", "معيار القبول", "الدليل"],
            en: ["Element", "Acceptance criterion", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "عزل المختبر",
                "الهدف لا يصل الشبكة الحقيقية",
                "إعدادات شبكة ومخرجات فحص اتصال",
              ],
              cellsEn: [
                "Lab isolation",
                "Target cannot reach real network",
                "Network settings and connectivity check output",
              ],
            },
            {
              cellsAr: [
                "المصادر الثلاثة",
                "بيانات تصل وتُبحث خلال 5 دقائق",
                "أعداد أحداث وبحث موثق بالوقت",
              ],
              cellsEn: [
                "Three sources",
                "Data arrives, searchable within 5 minutes",
                "Event counts and timed search evidence",
              ],
            },
            {
              cellsAr: [
                "حالات الاستخدام",
                "3 وثائق و3 اختبارات ناجحة",
                "وثائق ومخرجات حرفية لكل اختبار",
              ],
              cellsEn: [
                "Use cases",
                "3 documents and 3 passing tests",
                "Documents and literal output per test",
              ],
            },
            {
              cellsAr: [
                "خريطة التغطية",
                "10 تقنيات بثلاث درجات صادقة",
                "خريطة وسبب كل درجة مكتوب",
              ],
              cellsEn: [
                "Coverage map",
                "10 techniques in three honest grades",
                "Map with written reason per grade",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التقرير وحدود الصدق",
          en: "The report and honesty limits",
        },
        paragraphs: {
          ar: [
            "تقريرك صفحتان: ماذا بنيت، وماذا أثبتّ بالأرقام، وماذا لم تختبر ولماذا، والخطوة التالية الأهم. ذكر الحدود بصدق علامة مهندس يُوثق به؛ إخفاؤها يحوّل المشروع إلى عرض تسويقي. احتفظ بملفات السجلات التجريبية وبرامجك في مجلد مشروع منظم بأسماء واضحة وتواريخ.",
            "قيّم نفسك بمعايير القبول قبل إعلان الإنجاز: كل معيار ناجح بدليل أو فاشل بسبب مكتوب وخطة إصلاح. هذا الانضباط نفسه ستستخدمه في مشروع التخرج آخر الكورس بوزن أكبر.",
          ],
          en: [
            "Your report is two pages: what you built, what you proved with numbers, what you did not test and why, and the single most important next step. Stating limits honestly marks a trustworthy engineer; hiding them turns the project into marketing. Keep sample logs and programs in an organized project folder with clear names and dates.",
            "Grade yourself against acceptance criteria before declaring completion: each criterion passing with evidence or failing with written cause and fix plan. The same discipline returns, heavier, in the final capstone.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا بيانات حقيقية في المختبر أبدًا",
            en: "No real data in the lab, ever",
          },
          body: {
            ar: "حسابات مخترعة وملفات تجريبية فقط؛ نسخ سجلات عمل حقيقية إلى مختبر منزلي تسريب بيانات ولو بحسن نية.",
            en: "Invented accounts and test files only; copying real work logs to a home lab is a data leak even with good intent.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مختبر متصل بالشبكة الحقيقية",
          en: "Lab connected to the real network",
        },
        body: {
          ar: "تجاربك قد تؤثر في أجهزة حقيقية أو تتسرب إليها؛ العزل يُتحقق منه بفحص لا بافتراض.",
          en: "Experiments may affect or leak to real devices; isolation is verified by check, not assumption.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مشروع بلا حدود مذكورة",
          en: "Project with no stated limits",
        },
        body: {
          ar: "تقرير يدعي كل شيء ناجحًا بلا ما لم يُختبر يفقد ثقة قارئه المهني فورًا.",
          en: "A report claiming everything passed with nothing untested loses professional trust instantly.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب درجة مشروعك", en: "Compute your project score" },
        prompt: {
          ar: "قيّم: عزل 20، مصادر 25، حالات استخدام 30، خريطة 15، تقرير 10. احسب مجموع درجات افتراضية وحدد أضعف عنصر.",
          en: "Score: isolation 20, sources 25, use cases 30, map 15, report 10. Compute a sample total and name the weakest element.",
        },
        solution: {
          language: "python",
          code: '# مجموع درجات مشروع الوحدة من مئة\nscores = {"isolation": 20, "sources": 20, "use_cases": 24, "map": 12, "report": 8}\ntotal = sum(scores.values())\nweakest = min(scores, key=scores.get)\nprint(f"total={total}/100 weakest={weakest}")',
          explanation: {
            ar: "المجموع 84 من مئة وأضعف عنصر التقرير بثماني نقاط؛ تحسين الأضعف أولًا أعلى عائدًا من تجميل الأقوى.",
            en: "Total 84 of 100, weakest is the report at 8; improving the weakest first yields more than polishing the strongest.",
          },
        },
      },
      {
        title: { ar: "اكتب فقرة حدود", en: "Write a limits paragraph" },
        prompt: {
          ar: "اكتب ثلاث جمل حدود صادقة لمشروعك: ما لم يُختبر، ولماذا، ومتى يُختبر.",
          en: "Write three honest limit sentences for your project: what was not tested, why, and when it will be.",
        },
        solution: {
          language: "text",
          code: "لم أختبر مصدر شبكة حقيقيًا لأن مختبري جهازان فقط؛ سأضيف سجلات DNS في الوحدة الثانية.\nلم أقسمحاكاة هجوم بعد؛ أحداثي بريئة مولدة يدويًا حتى درس التحقق الآمن.\nزمن الوصول قيس مرة واحدة لا على مدار يوم كامل.\nNo real network source yet; benign events only; arrival time measured once.",
          explanation: {
            ar: "حدود محددة بخطة معالجة ترفع ثقة القارئ بدل أن تخفض درجة المشروع.",
            en: "Specific limits with a remedy plan raise reader trust instead of lowering the project grade.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مختبر معزول بلقطات وبيانات مخترعة شرط أمان وقانون.",
      "ثلاثة مصادر موثقة وثلاث حالات استخدام مختبَرة بدليل حرفي.",
      "خريطة تغطية ثلاثية الدرجات وتقرير يذكر حدوده بصدق.",
      "معايير قبول رقمية قبل إعلان الإنجاز، لا انطباعات.",
    ],
    takeawaysEn: [
      "Isolated lab with snapshots and invented data is a safety and legal condition.",
      "Three documented sources and three tested use cases with literal evidence.",
      "Three-grade coverage map and a report stating its limits honestly.",
      "Numeric acceptance criteria before declaring completion, not impressions.",
    ],
    glossary: [
      {
        term: "Virtual Machine",
        termAr: "الآلة الافتراضية",
        definition: {
          ar: "حاسوب برمجي داخل حاسوبك يعمل بنظام مستقل معزول.",
          en: "A software computer inside yours running an independent isolated system.",
        },
      },
      {
        term: "Snapshot",
        termAr: "لقطة الاسترجاع",
        definition: {
          ar: "حفظ حالة آلة افتراضية للعودة إليها بعد أي تجربة.",
          en: "Saved virtual-machine state to revert to after any experiment.",
        },
      },
      {
        term: "Acceptance Criteria",
        termAr: "معايير القبول",
        definition: {
          ar: "شروط رقمية قابلة للتحقق تحدد نجاح المشروع أو فشله.",
          en: "Verifiable numeric conditions defining project success or failure.",
        },
      },
      {
        term: "Evidence",
        termAr: "الدليل",
        definition: {
          ar: "مخرجات حرفية أو لقطات تثبت ادعاء اختبار أو وصول بيانات.",
          en: "Literal output or screenshots proving a test or data-arrival claim.",
        },
      },
      {
        term: "Isolation",
        termAr: "العزل",
        definition: {
          ar: "فصل شبكة المختبر عن الشبكات الحقيقية لمنع أي تأثير متبادل.",
          en: "Separating the lab network from real networks to prevent mutual impact.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر المشروع: تقرير قبول آلي مبسط من نتائج فحوصك\n# python3 project_acceptance.py  (عدّل القيم بنتائجك الحقيقية)\nchecks = {\n    "lab_isolated": True,\n    "sources_arriving": 3,      # من 3\n    "use_cases_tested": 3,      # من 3\n    "coverage_techniques": 12,  # الهدف 10 على الأقل\n    "report_limits_stated": True,\n}\npassed = (checks["lab_isolated"] and checks["sources_arriving"] == 3\n          and checks["use_cases_tested"] == 3\n          and checks["coverage_techniques"] >= 10\n          and checks["report_limits_stated"])\nprint("PROJECT ACCEPTED" if passed else "PROJECT INCOMPLETE - see report limits")',
    quiz: [
      {
        questionAr: "ما شرط المختبر الأول قبل أي تجربة؟",
        questionEn: "What is the lab's first condition before any experiment?",
        optionsAr: [
          "عزل شبكي ولقطة استرجاع وبيانات مخترعة فقط",
          "اتصال سريع بالإنترنت لتحديث كل الأدوات دائمًا",
          "جهاز قوي بذاكرة ضخمة ولوحة مفاتيح مضيئة",
          "حساب مدير على شبكة صاحب العمل للواقعية",
        ],
        optionsEn: [
          "Network isolation, snapshot, and invented data only",
          "Fast internet connection to always update all tools",
          "A powerful machine with huge memory and lit keyboard",
          "An admin account on the employer's network for realism",
        ],
        answer: 0,
        explanationAr: "العزل واللقطة والبيانات المخترعة أساس الأمان والقانون.",
        explanationEn:
          "Isolation, snapshot, and invented data are the safety and legal base.",
      },
      {
        questionAr: "كم حالة استخدام يطلب المشروع وبأي دليل؟",
        questionEn:
          "How many use cases does the project require, with what evidence?",
        optionsAr: [
          "واحدة بلا وثيقة يكفي انطباع نجاحها العام",
          "ثلاث بوثائق واختبارات ناجحة بمخرجات حرفية",
          "عشر بلا اختبار لأن العدد أهم من الإثبات",
          "ثلاث بلا اختبار فالوثيقة وحدها تثبت الكشف كما يبدو من أول نظرة سريعة على التنبيه",
        ],
        optionsEn: [
          "One undocumented case; a general success impression suffices",
          "Three with documents and passing tests with literal output",
          "Ten untested, because count matters more than proof",
          "Three untested; the document alone proves detection as it appears from a first quick look at the alert",
        ],
        answer: 1,
        explanationAr: "ثلاث حالات موثقة ومختبَرة بدليل أثمن من عدد بلا إثبات.",
        explanationEn:
          "Three documented, tested use cases with evidence beat unproven quantity.",
      },
      {
        questionAr: "مصدر بياناته صفر أحداث في فحص القبول. الحكم؟",
        questionEn:
          "A source shows zero events in the acceptance check. Verdict?",
        optionsAr: [
          "ناجح لأن الصمت يعني غياب الهجمات تمامًا",
          "يُخفى من التقرير حتى لا يبدو المشروع ناقصًا عند الاعتماد على الانطباع الأول وحده دائمًا",
          "فشل قبول صريح يُشخَّص سببه ويُعاد فحصه",
          "يُحسب نصف ناجح بلا تشخيص للسبب أبدًا",
        ],
        optionsEn: [
          "Passing, because silence means total attack absence",
          "Hidden from the report so the project looks complete when relying on first impression alone, always",
          "Explicit acceptance failure; diagnose cause and re-check",
          "Counted half-passing with no cause diagnosis ever",
        ],
        answer: 2,
        explanationAr: "الصفر فشل صريح يستوجب تشخيصًا وإعادة فحص موثقة.",
        explanationEn:
          "Zero is an explicit failure requiring diagnosis and documented re-check.",
      },
      {
        questionAr: "لماذا يذكر التقرير ما لم يُختبر؟",
        questionEn: "Why does the report state what was not tested?",
        optionsAr: [
          "ليبدو أطول وأكثر احترافية في نظر القارئ",
          "لأن معايير القبول تمنع ذكر أي نجاح محقق",
          "لإخفاء النجاحات الحقيقية عن المنافسين دائمًا في أغلب أيام العمل العادية دون مراجعة",
          "صدق الحدود علامة مهندس موثوق ويوجه الخطوة التالية",
        ],
        optionsEn: [
          "To look longer and more professional to the reader",
          "Because acceptance criteria forbid mentioning any achieved success",
          "To always hide real successes from competitors on most ordinary working days without review",
          "Honest limits mark a trustworthy engineer and guide the next step",
        ],
        answer: 3,
        explanationAr: "ذكر الحدود بصدق يبني الثقة ويحدد أولوية العمل التالي.",
        explanationEn:
          "Honest limits build trust and set the next work priority.",
      },
    ],
  },
];
