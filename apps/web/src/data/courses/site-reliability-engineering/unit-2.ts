import type { CourseLesson } from "@/data/course-types";

export const sreUnit2Lessons: CourseLesson[] = [
  {
    slug: "incident-management-severity-roles",
    titleAr: "إدارة الحوادث (Incident Management): خطورة وأدوار وقائد حادثة",
    titleEn: "Incident management: severity, roles, and incident commander",
    summaryAr:
      "حين يتعطل الدفع: إعلان حادثة، درجات خطورة، قائد ومتواصل ومنفذون، وقناة واحدة للحقيقة.",
    summaryEn:
      "When payments break: declaring an incident, severity levels, commander, communicator, responders, one channel of truth.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/managing-incidents/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تصنيف خطورة حادثة بأثر مستخدم.",
      "تعيين أدوار قائد واتصال وتنفيذ.",
      "إعلان حادثة مبكرًا بلا خجل.",
      "إدارة قناة حادثة وسجل زمني.",
      "تصعيد بمعايير واضحة.",
    ],
    objectivesEn: [
      "Classify severity by user impact.",
      "Assign commander, comms, responder roles.",
      "Declare incidents early without shame.",
      "Run incident channel and timeline.",
      "Escalate by clear criteria.",
    ],
    explanationAr: [
      "حادثة (Incident) حدث يضر المستخدم أو يهدد بضرر كبير. إعلانها مبكرًا يجلب مساعدة وتنظيمًا؛ التأخر خوفًا من الإزعاج يطيل الضرر. يمكن تخفيض الخطورة لاحقًا دائمًا.",
      "الخطورة بالأثر: SEV1 دفع معطل للكل، SEV2 تدهور كبير لجزء، SEV3 أثر محدود، SEV4 بلا أثر مستخدم. النطاق والمدة والمال والبيانات تحدد الدرجة لا صوت المبلغ.",
      "قائد الحادثة (Incident Commander) ينسق ويقرر ولا يصلح بيده غالبًا. مسؤول اتصال يحدث المستخدمين والإدارة بإيقاع ثابت. منفذون يحققون ويصلحون. كاتب يسجل زمنيًا القرارات.",
      "قناة واحدة للحادثة وسجل زمني واحد يمنعان تشتت الحقيقة في محادثات جانبية. كل قرار وفرضية ونتيجة تُكتب هناك.",
    ],
    explanationEn: [
      "An incident harms users or threatens major harm. Declaring early brings help and structure; delaying from fear of bothering prolongs harm. Severity can always be downgraded later.",
      "Severity by impact: SEV1 payments down for all, SEV2 major degradation for some, SEV3 limited impact, SEV4 no user impact. Scope, duration, money, data set the level, not reporter's volume.",
      "The incident commander coordinates and decides, usually not fixing hands-on. Comms lead updates users and leadership on a fixed cadence. Responders investigate and fix. A scribe logs decisions with timestamps.",
      "One incident channel and one timeline prevent truth scattering across side chats. Every decision, hypothesis, and result is written there.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نصنف خطورة من نسبة متأثرين.",
            "(1) نسبة مستخدمين متأثرين. (2) عتبات خطورة متدرجة. (3) طباعة الدرجة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Classify severity from affected share.",
            "(1) Share of affected users. (2) Tiered severity thresholds. (3) Print severity.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'affected = 100\nsev = 1 if affected > 50 else 2 if affected > 10 else 3\nprint("SEV", sev)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "SEV 1",
        },
      },
      {
        title: {
          ar: "إعلان وتحديثات",
          en: "Declare and updates",
        },
        paragraphs: {
          ar: [
            "أول تحديث خلال 15 دقيقة في SEV1: ماذا يحدث، أثر، ماذا نفعل، متى التحديث التالي. حتى «لا جديد» تحديث يطمئن ويمنع الشائعات.",
          ],
          en: [
            "First update within 15 minutes in SEV1: what happens, impact, what we do, next update time. Even 'no news' reassures and prevents rumors.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "update={'impact':'payments failing','next_update_min':15}\nprint(update)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "{'impact': 'payments failing', 'next_update_min': 15}",
        },
      },
      {
        title: {
          ar: "تصعيد بلا دراما",
          en: "Escalation without drama",
        },
        paragraphs: {
          ar: [
            "تصعيد عند: أثر يتسع، سبب مجهول بعد زمن محدد، حاجة صلاحية أو مزود خارجي. التصعيد طلب موارد لا اعتراف فشل.",
          ],
          en: [
            "Escalate when impact widens, cause unknown after set time, or authority/external provider needed. Escalation requests resources, not admits failure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "mins_unknown=30\nprint('escalate' if mins_unknown>=30 else 'continue')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "escalate",
        },
        table: {
          title: {
            ar: "قرار: درجة الخطورة",
            en: "Decision: severity level",
          },
          headers: {
            ar: ["الأثر", "الدرجة", "الاستجابة"],
            en: ["Impact", "Level", "Response"],
          },
          rows: [
            {
              cellsAr: ["دفع معطل للكل", "SEV1", "قائد واتصال فوري"],
              cellsEn: [
                "Payments down for all",
                "SEV1",
                "Commander and comms now",
              ],
            },
            {
              cellsAr: ["بطء شديد لجزء", "SEV2", "فريق تحقيق عاجل"],
              cellsEn: [
                "Severe slowness for some",
                "SEV2",
                "Urgent investigation",
              ],
            },
            {
              cellsAr: ["ميزة ثانوية معطلة", "SEV3", "إصلاح مخطط سريع"],
              cellsEn: ["Minor feature broken", "SEV3", "Fast planned fix"],
            },
            {
              cellsAr: ["تحذير بلا أثر", "SEV4", "تذكرة"],
              cellsEn: ["Warning, no impact", "SEV4", "Ticket"],
            },
          ],
        },
      },
      {
        title: {
          ar: "أول عشر دقائق حادثة: أدوار قبل حلول",
          en: "First ten minutes of an incident: roles before solutions",
        },
        paragraphs: {
          ar: [
            "حادثة بلا أدوار اجتماع صاخب. قائد حادثة يقرر وينسق ولا يحفر بنفسه بالضرورة، وقائد تقني يقود تشخيصًا، ومسؤول تواصل يحدث أصحاب مصلحة بمواعيد معلنة، وكاتب يسجل خطًا زمنيًا وقرارات. خطورة بمعايير مكتوبة: أثر مستخدم ومدة وبيانات ومال، فلا يجادل أحد هل نوقظ مديرًا. في الكود تصنيف خطورة بسيط بأثر؛ تصنيف مبكر صحيح يعبئ موارد مناسبة بلا تهويل ولا تهوين.",
            "وتواصل حادثة بإيقاع ثابت حتى بلا جديد: ما نعرف، ما لا نعرف، ما نفعل، ومتى التحديث التالي. صمت يملأه قلق وتصعيد عشوائي. وقرارات كتراجع إصدار أو إيقاف ميزة بسلطة قائد معلنة مسبقًا لا انتظار اجتماع. وبعد استقرار، إعلان انتهاء ومراجعة مجدولة وإجراءات بمالكين ومواعيد. إدارة حادثة مهارة مدربة بمحاكاة، لا ارتجال أول مرة في عطل حقيقي فجرًا.",
          ],
          en: [
            "An incident without roles is a noisy meeting. An incident commander decides and coordinates without necessarily digging themselves, a technical lead leads diagnosis, a communications lead updates stakeholders on announced cadence, and a scribe records timeline and decisions. Severity by written criteria: user impact, duration, data, and money, so nobody debates whether to wake a manager. The code's simple impact-based severity classification; correct early classification mobilizes suitable resources without exaggeration or downplaying.",
            "Incident communication on a fixed cadence even with nothing new: what we know, what we do not know, what we are doing, and when the next update is. Silence fills with anxiety and random escalation. Decisions like release rollback or feature shutdown rest with pre-declared commander authority, not waiting for a meeting. After stabilization, declare end, schedule review, and actions with owners and dates. Incident management is a skill trained by simulation, not improvised first time in a real dawn outage.",
          ],
        },
        code: {
          language: "python",
          snippet: "def severity(users_affected_pct, data_loss, revenue_blocked):\n    if data_loss or users_affected_pct >= 50:\n        return \"SEV1: commander + exec updates every 30 min\"\n    if revenue_blocked or users_affected_pct >= 10:\n        return \"SEV2: commander + updates hourly\"\n    return \"SEV3: on-call handles, ticket updates\"\n\nprint(severity(80, False, True))\nprint(severity(15, False, True))\nprint(severity(2, False, False))",
          explanation: {
            ar: "تصنيف خطورة بمعايير أثر مكتوبة يعبئ أدوارًا وإيقاع تواصل مناسبين فورًا بلا جدال أثناء الحادثة.",
            en: "Severity classification by written impact criteria mobilizes suitable roles and communication cadence immediately without debate during the incident.",
          },
          expectedOutput: "SEV1: commander + exec updates every 30 min\nSEV2: commander + updates hourly\nSEV3: on-call handles, ticket updates",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأخير الإعلان",
          en: "Mistake: delayed declaration",
        },
        body: {
          ar: "ضرر أطول ومساعدة متأخرة.",
          en: "Longer harm, late help.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائد يصلح وحده",
          en: "Mistake: commander fixing alone",
        },
        body: {
          ar: "لا أحد ينسق أو يتواصل.",
          en: "Nobody coordinates or communicates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محادثات جانبية",
          en: "Mistake: side chats",
        },
        body: {
          ar: "حقيقة مشتتة وقرارات ضائعة.",
          en: "Scattered truth, lost decisions.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: صلاحيات الطوارئ مؤقتة وموثّقة",
          "en": "Security and privacy: emergency access is temporary and documented"
        },
        "body": {
          "ar": "أثناء حادث كبير يُغري منح الجميع صلاحيات واسعة «مؤقتًا» ثم نسيانها. الصواب: صلاحية طوارئ محددة بزمن تنتهي تلقائيًا، وكل إجراء أثناء الحادث موثّق بمن فعله ومتى، ومراجعة بعد الحادث تسحب ما مُنح وتتحقق أن لا باب بقي مفتوحًا. السرعة في الحادث لا تعني غياب الأثر.",
          "en": "During a major incident it is tempting to grant everyone broad access 'temporarily' and forget it. The right way: time-boxed emergency access that expires automatically, every incident action documented with who did it and when, and a post-incident review revoking what was granted and verifying no door stayed open. Speed during an incident does not mean absence of a trail."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف",
          en: "Exercise: classify",
        },
        prompt: {
          ar: "صنف ثلاث حوادث وبرر بالأثر.",
          en: "Classify three incidents, justify by impact.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['SEV1 payments down','SEV2 slow search','SEV4 disk warning'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول تحديث",
          en: "Exercise: first update",
        },
        prompt: {
          ar: "اكتب تحديث حادثة بأثر وخطوة وموعد تالٍ.",
          en: "Write incident update with impact, step, next time.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print('Payments failing for all. Investigating provider. Next update 15 min.')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصنيف خطورة حادثة بأثر مستخدم.",
      "تعيين أدوار قائد واتصال وتنفيذ.",
      "إعلان حادثة مبكرًا بلا خجل.",
      "إدارة قناة حادثة وسجل زمني.",
      "تصعيد بمعايير واضحة.",
    ],
    takeawaysEn: [
      "Classify severity by user impact.",
      "Assign commander, comms, responder roles.",
      "Declare incidents early without shame.",
      "Run incident channel and timeline.",
      "Escalate by clear criteria.",
    ],
    glossary: [
      {
        term: "Incident",
        definition: {
          ar: "حادثة تضر المستخدم.",
          en: "Event harming users.",
        },
      },
      {
        term: "SEV",
        definition: {
          ar: "درجة خطورة.",
          en: "Severity level.",
        },
      },
      {
        term: "Incident commander",
        definition: {
          ar: "قائد ينسق ويقرر.",
          en: "Coordinator and decider.",
        },
      },
      {
        term: "Timeline",
        definition: {
          ar: "سجل زمني قرارات.",
          en: "Timestamped decision log.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "mins_unknown=30\nprint('escalate' if mins_unknown>=30 else 'continue')",
    quiz: [
      {
        questionAr: "دفع معطل لكل المستخدمين؟",
        questionEn: "Payments down for all?",
        optionsAr: ["SEV1 إعلان فوري", "تذكرة غدًا", "SEV4", "انتظار شكاوى"],
        optionsEn: [
          "SEV1 declare now",
          "Ticket tomorrow",
          "SEV4",
          "Wait for complaints",
        ],
        answer: 0,
        explanationAr: "أثر كامل على رحلة حرجة.",
        explanationEn: "Full impact on critical journey.",
      },
      {
        questionAr: "قائد الحادثة أساسًا؟",
        questionEn: "Incident commander mainly?",
        optionsAr: [
          "يكتب كل الإصلاح",
          "ينسق ويقرر ويتابع",
          "يخفي المعلومات",
          "يلوم الفريق",
        ],
        optionsEn: [
          "Writes all fixes",
          "Coordinates, decides, tracks",
          "Hides information",
          "Blames team",
        ],
        answer: 1,
        explanationAr: "التنسيق دوره.",
        explanationEn: "Coordination is the role.",
      },
      {
        questionAr: "سبب مجهول 30 دقيقة وأثر يتسع؟",
        questionEn: "Cause unknown 30 min, impact widening?",
        optionsAr: ["صمت", "إغلاق حادثة", "تصعيد لموارد إضافية", "لوم مزود"],
        optionsEn: [
          "Silence",
          "Close incident",
          "Escalate for more resources",
          "Blame provider",
        ],
        answer: 2,
        explanationAr: "التصعيد طلب موارد.",
        explanationEn: "Escalation requests resources.",
      },
      {
        questionAr: "تحديث «لا جديد»؟",
        questionEn: "'No news' update?",
        optionsAr: ["ممنوع", "يخيف دائمًا", "بلا قيمة", "مفيد بإيقاع معلن"],
        optionsEn: [
          "Forbidden",
          "Always scary",
          "Worthless",
          "Useful on announced cadence",
        ],
        answer: 3,
        explanationAr: "يمنع شائعات وفراغًا.",
        explanationEn: "Prevents rumors and vacuum.",
      },
    ],
  },
  {
    slug: "troubleshooting-methodology",
    titleAr:
      "منهجية استكشاف الأخطاء (Troubleshooting): فرضيات وقياس وتضييق نطاق",
    titleEn:
      "Troubleshooting methodology: hypotheses, measurement, narrowing scope",
    summaryAr:
      "تحقيق علمي تحت ضغط: ما تغير، أين ينكسر، فرضية قابلة للاختبار، تغيير واحد كل مرة، وتخفيف قبل إصلاح جذري.",
    summaryEn:
      "Scientific investigation under pressure: what changed, where it breaks, testable hypothesis, one change at a time, mitigate before root fix.",
    duration: "100 دقيقة",
    source: "https://sre.google/sre-book/effective-troubleshooting/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "بدء التحقيق بما تغير مؤخرًا.",
      "تضييق النطاق بقياسات طبقات.",
      "صياغة فرضية قابلة للدحض.",
      "تخفيف الأثر قبل السبب الجذري.",
      "توثيق خطوات التحقيق ونتائجها.",
    ],
    objectivesEn: [
      "Start with what recently changed.",
      "Narrow scope with layer measurements.",
      "Form a falsifiable hypothesis.",
      "Mitigate impact before root cause.",
      "Document investigation steps and results.",
    ],
    explanationAr: [
      "أغلب الحوادث من تغيير: نشر، إعداد، شهادة منتهية، حد مزود، حركة غير معتادة. سؤال «ما تغير؟» أولًا يوفر ساعات. راجع سجل النشر والإعدادات والاعتماديات.",
      "ضيّق النطاق: هل المشكلة كل المستخدمين أم منطقة؟ كل النقاط أم دفع فقط؟ منذ متى بالضبط؟ قياس كل طبقة يقسم فضاء البحث نصفين كل مرة.",
      "فرضية جيدة تتنبأ: إن كان مزود الدفع بطيئًا فزمن امتداده مرتفع وأخطاؤه عند مهلة. اختبر التنبؤ قبل تغيير أي شيء، وغيّر عاملًا واحدًا كل مرة وإلا لا تعرف ما أصلح.",
      "خفف أولًا: ارجع بنشر، حوّل حركة، عطّل ميزة بعلم، وسّع سعة. المستخدم لا ينتظر تحقيقك الكامل. الإصلاح الجذري بعد استقرار الخدمة.",
    ],
    explanationEn: [
      "Most incidents come from change: deploy, config, expired certificate, provider limit, unusual traffic. 'What changed?' first saves hours. Check deploy log, config, dependencies.",
      "Narrow scope: all users or one region? All endpoints or payments only? Since exactly when? Measuring each layer halves the search space each time.",
      "A good hypothesis predicts: if payment provider is slow, its span is high and errors are timeouts. Test prediction before changing anything; change one factor at a time or you will not know what fixed it.",
      "Mitigate first: roll back deploy, shift traffic, disable feature by flag, add capacity. Users do not wait for your full investigation. Root fix after service stabilizes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نقارن أخطاء قبل نشر وبعده.",
            "(1) أخطاء قبل النشر بالدقيقة. (2) أخطاء بعده. (3) قفزة عشرة أضعاف تشير للنشر.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compare errors before and after deploy.",
            "(1) Errors/min before deploy. (2) Errors after. (3) Tenfold jump points at deploy.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'before = 2\nafter = 180\nprint("suspect deploy" if after > before * 10 else "look elsewhere")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "suspect deploy",
        },
      },
      {
        title: {
          ar: "تقسيم الطبقات",
          en: "Layer bisection",
        },
        paragraphs: {
          ar: [
            "واجهة سليمة، طلبات سليمة، دفع بطيء، قاعدة سليمة: النطاق دفع ومزوده. قياس كل امتداد في التتبع يقسم البحث.",
          ],
          en: [
            "Web fine, orders fine, payments slow, database fine: scope is payments and its provider. Measuring each trace span bisects search.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "layers={'web':'ok','orders':'ok','payments':'slow','db':'ok'}\nprint([k for k,v in layers.items() if v!='ok'])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['payments']",
        },
      },
      {
        title: {
          ar: "تخفيف ثم إصلاح",
          en: "Mitigate then fix",
        },
        paragraphs: {
          ar: [
            "رجوع بالنشر أوقف النزيف في 5 دقائق؛ السبب الجذري (استعلام بلا فهرس) أُصلح نهارًا باختبار. ترتيب صحيح يحمي المستخدم والتحقيق معًا.",
          ],
          en: [
            "Rollback stopped bleeding in 5 minutes; root cause (unindexed query) fixed in daytime with tests. Right order protects users and investigation together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "steps=['rollback','stabilize','investigate','fix','test','redeploy']\nprint(' -> '.join(steps))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "rollback -> stabilize -> investigate -> fix -> test -> redeploy",
        },
        table: {
          title: {
            ar: "قرار: أول خطوة تحقيق",
            en: "Decision: first investigation step",
          },
          headers: {
            ar: ["الإشارة", "ابدأ بـ", "لماذا"],
            en: ["Signal", "Start with", "Why"],
          },
          rows: [
            {
              cellsAr: ["بدأ بعد نشر", "رجوع/مقارنة نشر", "تغيير مشتبه أول"],
              cellsEn: [
                "Started after deploy",
                "Rollback/compare deploy",
                "Change is prime suspect",
              ],
            },
            {
              cellsAr: ["منطقة واحدة", "شبكة/منطقة", "نطاق جغرافي"],
              cellsEn: ["One region", "Network/region", "Geographic scope"],
            },
            {
              cellsAr: ["بطء تدريجي", "تشبع/سعة", "نمو حمل أو تسرب"],
              cellsEn: [
                "Gradual slowness",
                "Saturation/capacity",
                "Load growth or leak",
              ],
            },
            {
              cellsAr: [
                "خطأ مزود خارجي",
                "حالة مزود وتحويل",
                "اعتمادية خارجية",
              ],
              cellsEn: [
                "External provider error",
                "Provider status/failover",
                "External dependency",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فرضية واحدة وقياس واحد: تضييق بلا عشوائية",
          en: "One hypothesis, one measurement: narrowing without randomness",
        },
        paragraphs: {
          ar: [
            "استكشاف أخطاء عشوائي يبدل إعدادات حتى يعمل شيء، فلا يعرف سبب ولا يمنع عودة. منهج: عرّف عرضًا بدقة، وحدد ما تغير أخيرًا، وضع فرضيات مرتبة باحتمال وكلفة فحص، واختبر واحدة بقياس يميزها، وسجل نتيجة. في الكود تضييق نطاق بفحوص ثنائية: هل العطل لكل مستخدمين أم شريحة؟ منذ إصدار أم قبله؟ كل جواب يقطع فضاء أسباب نصفًا. تغيير واحد في كل مرة، وإلا لم تعرف أيها أصلح أو كسر.",
            "وابدأ بأعراض مستخدم وشرائحها: منطقة وإصدار وعملية، ثم طبقات من حافة لخادم لقاعدة. ورسائل خطأ حرفية وسجلات حول زمن بدء، ومقارنة سليم بمكسور. واحذر تأكيد انحياز: فرضية محببة تبحث لها عن دليل مؤيد وتتجاهل مناقضًا. ووثق خطًا زمنيًا أثناء لا بعد؛ ذاكرة ما بعد حادثة تعيد كتابة قرارات. منهج هادئ تحت ضغط يفرق مهندسًا متمرسًا عن محاولات محمومة.",
          ],
          en: [
            "Random troubleshooting changes settings until something works, knowing no cause and preventing no recurrence. Method: define the symptom precisely, identify what changed recently, list hypotheses ordered by probability and test cost, test one with a distinguishing measurement, and record the result. The code narrows scope with binary checks: is the fault for all users or a slice? Since a release or before? Each answer cuts the cause space in half. One change at a time, or you will not know which fixed or broke.",
            "Start with user symptoms and their slices: region, release, operation, then layers from edge to server to database. Literal error messages and logs around start time, and comparing healthy with broken. Beware confirmation bias: a beloved hypothesis seeking supporting evidence and ignoring contradicting. Document a timeline during, not after; post-incident memory rewrites decisions. A calm method under pressure separates a seasoned engineer from feverish attempts.",
          ],
        },
        code: {
          language: "python",
          snippet: "checks = [\n    (\"all users affected?\", False, \"slice-specific: check region/release\"),\n    (\"started at deploy v2.4.1?\", True, \"suspect release: diff and rollback plan\"),\n    (\"errors only on checkout?\", True, \"narrow to payment path dependencies\"),\n]\nfor q, ans, conclusion in checks:\n    print(q, ans, \"->\", conclusion)",
          explanation: {
            ar: "فحوص ثنائية متسلسلة تضيق فضاء الأسباب من كل شيء إلى مسار دفع بعد إصدار، قبل لمس أي إعداد.",
            en: "Sequential binary checks narrow the cause space from everything to a payment path after a release, before touching any setting.",
          },
          expectedOutput: "all users affected? False -> slice-specific: check region/release\nstarted at deploy v2.4.1? True -> suspect release: diff and rollback plan\nerrors only on checkout? True -> narrow to payment path dependencies",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغييرات متزامنة كثيرة",
          en: "Mistake: many simultaneous changes",
        },
        body: {
          ar: "لا تعرف ما أصلح أو أفسد.",
          en: "Unknown what fixed or broke.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح جذري قبل تخفيف",
          en: "Mistake: root fix before mitigation",
        },
        body: {
          ar: "مستخدم يعاني أثناء تحقيقك.",
          en: "Users suffer during investigation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخمين بلا قياس",
          en: "Mistake: guessing without measurement",
        },
        body: {
          ar: "آراء بدل أدلة.",
          en: "Opinions instead of evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فرضية",
          en: "Exercise: hypothesis",
        },
        prompt: {
          ar: "اكتب فرضية وتنبؤًا واختبارًا لحادثة بطء دفع.",
          en: "Write hypothesis, prediction, test for slow payments.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print('If provider slow, span high and timeouts; check trace')",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تضييق",
          en: "Exercise: narrow scope",
        },
        prompt: {
          ar: "من بيانات طبقات حدد المشتبه وخطوة تالية.",
          en: "From layer data identify suspect and next step.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "l={'web':1,'pay':40,'db':2};print(max(l,key=l.get))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بدء التحقيق بما تغير مؤخرًا.",
      "تضييق النطاق بقياسات طبقات.",
      "صياغة فرضية قابلة للدحض.",
      "تخفيف الأثر قبل السبب الجذري.",
      "توثيق خطوات التحقيق ونتائجها.",
    ],
    takeawaysEn: [
      "Start with what recently changed.",
      "Narrow scope with layer measurements.",
      "Form a falsifiable hypothesis.",
      "Mitigate impact before root cause.",
      "Document investigation steps and results.",
    ],
    glossary: [
      {
        term: "Hypothesis",
        definition: {
          ar: "فرضية قابلة للاختبار.",
          en: "Testable explanation.",
        },
      },
      {
        term: "Mitigation",
        definition: {
          ar: "تخفيف أثر فوري.",
          en: "Immediate impact reduction.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "رجوع لإصدار سابق.",
          en: "Return to previous version.",
        },
      },
      {
        term: "Root cause",
        definition: {
          ar: "سبب جذري أصلي.",
          en: "Original underlying cause.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "steps=['rollback','stabilize','investigate','fix','test','redeploy']\nprint(' -> '.join(steps))",
    quiz: [
      {
        questionAr: "أخطاء قفزت بعد نشر بدقيقتين؟",
        questionEn: "Errors jumped two minutes after deploy?",
        optionsAr: [
          "اشتباه نشر وتخفيف بالرجوع",
          "تجاهل توقيت",
          "شراء خوادم",
          "لوم مستخدمين",
        ],
        optionsEn: [
          "Suspect deploy, mitigate by rollback",
          "Ignore timing",
          "Buy servers",
          "Blame users",
        ],
        answer: 0,
        explanationAr: "التغيير مشتبه أول.",
        explanationEn: "Change is prime suspect.",
      },
      {
        questionAr: "غيّرت ثلاثة أشياء فعادت الخدمة. المشكلة؟",
        questionEn: "Changed three things, service recovered. Problem?",
        optionsAr: ["لا مشكلة", "لا تعرف أيها أصلح", "أسرع دائمًا", "موثق أكثر"],
        optionsEn: [
          "No problem",
          "Unknown which fixed it",
          "Always faster",
          "Better documented",
        ],
        answer: 1,
        explanationAr: "عامل واحد كل مرة.",
        explanationEn: "One factor at a time.",
      },
      {
        questionAr: "أثر مستخدم مستمر وتحقيق طويل؟",
        questionEn: "Ongoing user impact, long investigation?",
        optionsAr: [
          "أكمل تحقيقًا صامتًا",
          "أغلق خدمة",
          "خفف أولًا ثم حقق",
          "انتظر",
        ],
        optionsEn: [
          "Continue silent investigation",
          "Close service",
          "Mitigate first, then investigate",
          "Wait",
        ],
        answer: 2,
        explanationAr: "المستخدم قبل الكمال.",
        explanationEn: "Users before perfection.",
      },
      {
        questionAr: "فرضية جيدة؟",
        questionEn: "Good hypothesis?",
        optionsAr: [
          "شعور عام",
          "لوم فريق",
          "لا تُدحض",
          "تتنبأ بقياس قابل للفحص",
        ],
        optionsEn: [
          "General feeling",
          "Blame team",
          "Unfalsifiable",
          "Predicts a checkable measurement",
        ],
        answer: 3,
        explanationAr: "التنبؤ يميز العلم.",
        explanationEn: "Prediction marks science.",
      },
    ],
  },
  {
    slug: "blameless-postmortem",
    titleAr:
      "مراجعة ما بعد الحادثة بلا لوم (Blameless Postmortem) وإجراءات تصحيحية",
    titleEn: "Blameless postmortem and corrective actions",
    summaryAr:
      "تحويل حادثة لتعلم مؤسسي: خط زمني، أسباب نظامية، إجراءات بمالك وموعد، ونشر الدرس بلا لوم أفراد.",
    summaryEn:
      "Turning an incident into organizational learning: timeline, systemic causes, owned dated actions, sharing lessons without blaming people.",
    duration: "110 دقيقة",
    source: "https://sre.google/sre-book/postmortem-culture/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "كتابة خط زمني وقائعي لحادثة.",
      "تحليل أسباب نظامية لا أخطاء أفراد.",
      "صياغة إجراءات تصحيحية بمالك وموعد.",
      "قياس أثر الحادثة على الميزانية.",
      "نشر دروس قابلة لإعادة الاستخدام.",
    ],
    objectivesEn: [
      "Write factual incident timeline.",
      "Analyze systemic causes, not individual errors.",
      "Write corrective actions with owner and date.",
      "Measure incident impact on budget.",
      "Publish reusable lessons.",
    ],
    explanationAr: [
      "مراجعة بلا لوم (Blameless Postmortem) تفترض أن الناس تصرفوا بعقلانية بما عرفوه وقتها، وتبحث في نظام سمح بالخطأ: تنبيه غائب، واجهة مضللة، إجراء غير مختبر. اللوم يخفي الحقيقة في المرة التالية.",
      "الوثيقة: ملخص وأثر، خط زمني بالدقائق، كشف واستجابة، أسباب جذرية متعددة غالبًا، ما نجح وما لم ينجح، إجراءات تصحيحية. حادثة نادرًا لها سبب واحد.",
      "إجراء تصحيحي بلا مالك وموعد وأولوية أمنية. رتّب: منع التكرار، كشف أسرع، تخفيف أسرع. وتابع الإغلاق في مراجعة دورية، فإجراءات مفتوحة للأبد تعني درسًا لم يُتعلم.",
      "احسب كلفة الحادثة من ميزانية الخطأ وزمن كشف واستجابة (MTTD/MTTR). تحسين الكشف غالبًا أرخص من منع كل فشل.",
    ],
    explanationEn: [
      "A blameless postmortem assumes people acted rationally with what they knew, and examines the system that allowed error: missing alert, misleading UI, untested procedure. Blame hides truth next time.",
      "Document: summary and impact, minute timeline, detection and response, usually multiple root causes, what went well/poorly, corrective actions. Incidents rarely have one cause.",
      "Corrective action without owner, date, priority is a wish. Order: prevent recurrence, detect faster, mitigate faster. Track closure periodically; forever-open actions mean lesson unlearned.",
      "Compute incident cost from error budget and detection/response times (MTTD/MTTR). Improving detection is often cheaper than preventing every failure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب زمن استجابة من خط زمني.",
            "(1) دقيقة الكشف. (2) دقيقة التخفيف. (3) الفرق زمن الاستجابة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute response time from timeline.",
            "(1) Detection minute. (2) Mitigation minute. (3) Difference is response time.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'detected = 10\nmitigated = 35\nprint("MTTR min:", mitigated - detected)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "MTTR min: 25",
        },
      },
      {
        title: {
          ar: "أسباب نظامية",
          en: "Systemic causes",
        },
        paragraphs: {
          ar: [
            "مهندس حذف قاعدة اختبار ظنها إنتاجًا؟ اسأل لماذا تشابهت البيئات ولماذا لم يمنع تأكيد وصلاحية. الإصلاح حواجز لا محاضرة انتباه.",
          ],
          en: [
            "Engineer deleted test database thinking production? Ask why environments looked alike and why confirmation/permissions did not prevent. Fix guardrails, not attention lectures.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "causes=['similar env names','no confirmation','broad permissions']\nprint(causes)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "['similar env names', 'no confirmation', 'broad permissions']",
        },
      },
      {
        title: {
          ar: "إجراءات بمالك وموعد",
          en: "Owned dated actions",
        },
        paragraphs: {
          ar: [
            "إضافة تنبيه احتراق (مالك: سارة، أسبوع)، اختبار رجوع آلي (مالك: عمر، أسبوعان)، مراجعة صلاحيات (مالك: أمن). كل إجراء قابل للتحقق.",
          ],
          en: [
            "Add burn alert (owner Sara, one week), automated rollback test (Omar, two weeks), permission review (security). Each verifiable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "actions=[('burn alert','Sara','1w'),('rollback test','Omar','2w')]\nprint(actions)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "[('burn alert', 'Sara', '1w'), ('rollback test', 'Omar', '2w')]",
        },
        table: {
          title: {
            ar: "قرار: نوع الإجراء",
            en: "Decision: action type",
          },
          headers: {
            ar: ["الهدف", "مثال", "الأولوية"],
            en: ["Goal", "Example", "Priority"],
          },
          rows: [
            {
              cellsAr: ["منع تكرار", "حاجز صلاحية", "أعلى"],
              cellsEn: [
                "Prevent recurrence",
                "Permission guardrail",
                "Highest",
              ],
            },
            {
              cellsAr: ["كشف أسرع", "تنبيه احتراق", "عالية"],
              cellsEn: ["Detect faster", "Burn alert", "High"],
            },
            {
              cellsAr: ["تخفيف أسرع", "رجوع آلي", "عالية"],
              cellsEn: ["Mitigate faster", "Automated rollback", "High"],
            },
            {
              cellsAr: ["توثيق", "تحديث كتيب", "متوسطة"],
              cellsEn: ["Document", "Update runbook", "Medium"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراجعة بلا لوم وإجراءات لا تموت في درج",
          en: "Blameless review and actions that do not die in a drawer",
        },
        paragraphs: {
          ar: [
            "مراجعة ما بعد حادثة تسأل كيف سمح نظام لخطأ أن يصل مستخدمًا، لا من أخطأ. إنسان ضغط زرًا خاطئًا يعني واجهة بلا تأكيد وصلاحية واسعة وغياب تراجع سريع؛ إصلاح نظام يمنع تكرارًا بيد أي إنسان. في الكود هيكل مراجعة بخط زمني وعوامل مساهمة وإجراءات بمالك وموعد؛ إجراء بلا مالك وموعد أمنية. وبلا لوم لا يعني بلا مساءلة نظام: إجراءات تتبع حتى إغلاق وتُراجع أولوية بكلفة حادثة متكررة.",
            "واكتب مراجعة بوقائع وطوابع زمنية من سجلات لا ذاكرة، وافصل ما عُرف وقت قرار عما عُرف لاحقًا حتى لا تحاكم قرارًا بمعلومة مستقبلية. وانشر دروسًا لفريق أوسع بلا أسماء محرجة؛ حادثة فريق تعلم منظمة. وقِس نجاح مراجعات: نسبة إجراءات منجزة في موعدها وتكرار حوادث مشابهة. مراجعة تنتج وثيقة جميلة وحوادث متكررة مسرحية تعلم.",
          ],
          en: [
            "A postmortem asks how the system allowed an error to reach users, not who erred. A human pressing a wrong button means an interface without confirmation, broad permission, and no fast rollback; fixing the system prevents recurrence by any human hand. The code shows a review structure with timeline, contributing factors, and actions with owner and date; an action without owner and date is a wish. Blameless does not mean no system accountability: actions are tracked to closure and prioritized by repeated-incident cost.",
            "Write the review with facts and timestamps from logs, not memory, and separate what was known at decision time from what was known later, so you do not judge a decision with future information. Publish lessons to a wider team without embarrassing names; one team's incident teaches an organization. Measure review success: ratio of actions completed on time and recurrence of similar incidents. A review producing a pretty document and repeated incidents is learning theater.",
          ],
        },
        code: {
          language: "python",
          snippet: "actions = [(\"add deploy confirmation + auto-rollback\", \"sre-lead\", \"2027-01-15\", True),\n           (\"alert on checkout burn rate\", \"oncall\", \"2027-01-10\", True),\n           (\"restrict prod deploy permission\", \"platform\", \"2027-01-20\", False)]\ndone = sum(1 for *_, ok in actions if ok)\nprint(f\"actions done: {done}/{len(actions)}\")\nfor name, owner, due, ok in actions:\n    print((\"DONE\" if ok else \"OPEN\"), name, \"owner\", owner, \"due\", due)",
          explanation: {
            ar: "إجراءات بمالك وموعد وحالة تتبع حتى إغلاق، فنسبة إنجازها مقياس نجاح مراجعة لا جمال وثيقتها.",
            en: "Actions with owner, date, and tracked status to closure, so their completion ratio measures review success, not document beauty.",
          },
          expectedOutput: "actions done: 2/3\nDONE add deploy confirmation + auto-rollback owner sre-lead due 2027-01-15\nDONE alert on checkout burn rate owner oncall due 2027-01-10\nOPEN restrict prod deploy permission owner platform due 2027-01-20",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم فرد",
          en: "Mistake: blaming a person",
        },
        body: {
          ar: "يخفي الحقيقة لاحقًا.",
          en: "Hides future truth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سبب واحد بسيط",
          en: "Mistake: single simple cause",
        },
        body: {
          ar: "حوادث شبكة أسباب.",
          en: "Incidents are cause networks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجراءات بلا مالك",
          en: "Mistake: ownerless actions",
        },
        body: {
          ar: "لا تُنفذ أبدًا.",
          en: "Never executed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط زمني",
          en: "Exercise: timeline",
        },
        prompt: {
          ar: "اكتب خطًا زمنيًا لحادثة افتراضية بخمس نقاط.",
          en: "Write five-point timeline for a hypothetical incident.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['10:00 deploy','10:05 errors','10:10 page','10:20 rollback','10:35 stable'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إجراءات",
          en: "Exercise: actions",
        },
        prompt: {
          ar: "حوّل درسين لإجراءين بمالك وموعد وتحقق.",
          en: "Turn two lessons into owned dated verifiable actions.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print([('alert','Sara','7d'),('guardrail','Omar','14d')])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كتابة خط زمني وقائعي لحادثة.",
      "تحليل أسباب نظامية لا أخطاء أفراد.",
      "صياغة إجراءات تصحيحية بمالك وموعد.",
      "قياس أثر الحادثة على الميزانية.",
      "نشر دروس قابلة لإعادة الاستخدام.",
    ],
    takeawaysEn: [
      "Write factual incident timeline.",
      "Analyze systemic causes, not individual errors.",
      "Write corrective actions with owner and date.",
      "Measure incident impact on budget.",
      "Publish reusable lessons.",
    ],
    glossary: [
      {
        term: "Postmortem",
        definition: {
          ar: "مراجعة ما بعد حادثة.",
          en: "After-incident review.",
        },
      },
      {
        term: "Blameless",
        definition: {
          ar: "بلا لوم أفراد.",
          en: "Without blaming people.",
        },
      },
      {
        term: "MTTR",
        definition: {
          ar: "متوسط زمن استعادة.",
          en: "Mean time to restore.",
        },
      },
      {
        term: "Corrective action",
        definition: {
          ar: "إجراء تصحيحي بمالك.",
          en: "Owned corrective action.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "actions=[('burn alert','Sara','1w'),('rollback test','Omar','2w')]\nprint(actions)",
    quiz: [
      {
        questionAr: "مهندس أخطأ بواجهة مضللة. إصلاح نظامي؟",
        questionEn: "Engineer erred via misleading UI. Systemic fix?",
        optionsAr: [
          "حواجز وتأكيد وصلاحيات أضيق",
          "محاضرة انتباه",
          "عقاب",
          "إخفاء حادثة",
        ],
        optionsEn: [
          "Guardrails, confirmation, narrower permissions",
          "Attention lecture",
          "Punishment",
          "Hide incident",
        ],
        answer: 0,
        explanationAr: "النظام سمح بالخطأ.",
        explanationEn: "System allowed the error.",
      },
      {
        questionAr: "إجراء بلا مالك وموعد؟",
        questionEn: "Action without owner/date?",
        optionsAr: ["خطة كاملة", "أمنية لا خطة", "أسرع تنفيذًا", "أولوية قصوى"],
        optionsEn: [
          "Complete plan",
          "Wish, not plan",
          "Faster",
          "Top priority",
        ],
        answer: 1,
        explanationAr: "الملكية والموعد شرط.",
        explanationEn: "Ownership and date required.",
      },
      {
        questionAr: "لوم في المراجعة يؤدي؟",
        questionEn: "Blame in review leads to?",
        optionsAr: [
          "صدق أكثر",
          "تعلم أسرع",
          "إخفاء حقائق مستقبلًا",
          "حوادث أقل فورًا",
        ],
        optionsEn: [
          "More honesty",
          "Faster learning",
          "Hiding future facts",
          "Fewer incidents instantly",
        ],
        answer: 2,
        explanationAr: "الأمان النفسي يظهر الحقيقة.",
        explanationEn: "Psychological safety reveals truth.",
      },
      {
        questionAr: "MTTR يقيس؟",
        questionEn: "MTTR measures?",
        optionsAr: [
          "عدد أخطاء",
          "كلفة خوادم",
          "رضا فريق",
          "زمن الاستعادة بعد كشف",
        ],
        optionsEn: [
          "Error count",
          "Server cost",
          "Team satisfaction",
          "Restore time after detection",
        ],
        answer: 3,
        explanationAr: "من كشف لتخفيف/استعادة.",
        explanationEn: "Detection to mitigation/restore.",
      },
    ],
  },
  {
    slug: "capacity-planning-load-testing",
    titleAr: "تخطيط السعة (Capacity Planning) واختبار الحمل ونقاط التشبع",
    titleEn: "Capacity planning, load testing, and saturation points",
    summaryAr:
      "كم حركة نتحمل، أين ينكسر أولًا، اختبار حمل آمن، وتوقع نمو قبل موسم ذروة متجر.",
    summaryEn:
      "How much traffic we withstand, where it breaks first, safe load testing, forecasting growth before store peak season.",
    duration: "70 دقيقة",
    source: "https://sre.google/sre-book/addressing-cascading-failures/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "قياس سعة خدمة بطلبات/ثانية.",
      "تصميم اختبار حمل تدريجي آمن.",
      "توقع نمو وذروات موسمية.",
      "حساب هامش أمان وتكلفة فائض.",
      "اكتشاف عنق زجاجة قبل الإنتاج.",
    ],
    objectivesEn: [
      "Measure service capacity in requests/sec.",
      "Design safe gradual load test.",
      "Forecast growth and seasonal peaks.",
      "Compute safety margin and overprovision cost.",
      "Find bottleneck before production.",
    ],
    explanationAr: [
      "السعة (Capacity) أقصى حمل تخدمه بلا كسر SLO. تقاس باختبار حمل تدريجي في بيئة تشبه الإنتاج، مع مراقبة إشارات ذهبية حتى نقطة انحناء التأخير.",
      "تخطيط السعة يجمع توقع طلب (نمو، موسم، حملة تسويق) وسعة وحدة واحدة وعدد وحدات بهامش أمان. ذروة جمعة بيضاء قد تكون عشرة أضعاف يوم عادي.",
      "اختبار حمل على إنتاج يحتاج حذرًا: تدرج، إيقاف تلقائي عند أخطاء، خارج ذروة، وإعلام فرق. أدوات مثل k6 تولد حملًا بسكربت قابل للمراجعة.",
      "فائض سعة دائم هدر مال؛ نقصها حادثة ذروة. توسيع تلقائي (Autoscaling) يوازن إن كان سريعًا ومختبرًا، مع حدود قصوى تحمي من كلفة هاربة.",
    ],
    explanationEn: [
      "Capacity is max load served without breaking SLO. Measured by gradual load test in production-like environment, watching golden signals to latency knee.",
      "Capacity planning combines demand forecast (growth, season, marketing campaign), per-unit capacity, unit count with safety margin. Black Friday peak may be ten times a normal day.",
      "Production load testing needs care: gradual ramp, auto-stop on errors, off-peak, notify teams. Tools like k6 generate load with reviewable scripts.",
      "Permanent overcapacity wastes money; shortage is a peak incident. Autoscaling balances if fast and tested, with max limits protecting from runaway cost.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب وحدات لازمة لحمل متوقع.",
            "(1) ذروة طلبات بالثانية. (2) سعة وحدة واحدة. (3) قسمة ووحدة أمان إضافية. (4) سبع وحدات.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute units needed for forecast load.",
            "(1) Peak requests/sec. (2) One unit capacity. (3) Divide plus one safety unit. (4) Seven units.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'peak_rps = 3000\nper_unit = 500\nunits = peak_rps // per_unit + 1\nprint("units with margin:", units)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "units with margin: 7",
        },
      },
      {
        title: {
          ar: "نقطة الانحناء",
          en: "Latency knee",
        },
        paragraphs: {
          ar: [
            "حتى 70% استخدام تأخير مستقر، بعده طوابير تنفجر تأخيرًا. خطط لهامش قبل الانحناء لا عند 100%.",
          ],
          en: [
            "To 70% utilization latency stable; beyond, queues explode latency. Plan margin before knee, not at 100%.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for u in [50,70,85,95]: print(u, 'ok' if u<80 else 'knee risk')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "50 ok\n70 ok\n85 knee risk\n95 knee risk",
        },
      },
      {
        title: {
          ar: "اختبار k6 مختصر",
          en: "Brief k6 test",
        },
        paragraphs: {
          ar: [
            "سكربت k6 بتدرج وعتبة أخطاء يوقف الاختبار عند كسرها، يراجع ككود ويحفظ مع الخدمة.",
          ],
          en: [
            "k6 script with ramp and error threshold stopping test when broken; reviewed as code, kept with service.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'script="vus ramp 0->100, threshold errors<1%"\nprint(script)',
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "vus ramp 0->100, threshold errors<1%",
        },
        table: {
          title: {
            ar: "قرار: توسيع كيف؟",
            en: "Decision: how to scale?",
          },
          headers: {
            ar: ["الحالة", "الطريقة", "لماذا"],
            en: ["Situation", "Method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ذروة متوقعة موسمية",
                "سعة مسبقة + تلقائي",
                "وقت إقلاع",
              ],
              cellsEn: [
                "Forecast seasonal peak",
                "Pre-provision + autoscale",
                "Startup time",
              ],
            },
            {
              cellsAr: ["حمل متذبذب يومي", "توسيع تلقائي", "كلفة مرنة"],
              cellsEn: [
                "Daily fluctuating load",
                "Autoscaling",
                "Flexible cost",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات مشبعة",
                "تحسين/نسخ قراءة",
                "وحدات تطبيق لا تحل",
              ],
              cellsEn: [
                "Saturated database",
                "Optimize/read replicas",
                "App units do not fix",
              ],
            },
            {
              cellsAr: ["عنق زجاجة مجهول", "اختبار حمل", "قياس قبل شراء"],
              cellsEn: [
                "Unknown bottleneck",
                "Load test",
                "Measure before buying",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سعة بهامش ذروة لا بمتوسط هادئ",
          en: "Capacity with peak headroom, not calm average",
        },
        paragraphs: {
          ar: [
            "تخطيط سعة يبدأ بذروة متوقعة ونمو وهامش أمان، لا متوسط يوم هادئ. خدمة ذروتها ألف طلب بالثانية ونموها عشرون بالمئة ربعيًا تحتاج سعة فوق ألف ومئتين بهامش فشل خادم. في الكود حساب خوادم لازمة بسعة كل خادم مقاسة باختبار حمل، مع تحمل سقوط واحد. سعة بلا هامش تعني ذروة تسويق ناجحة تتحول عطلًا، ونجاح يعاقب نفسه.",
            "واختبار حمل واقعي: نمط طلبات كإنتاج وبيانات بحجم حقيقي ومدة تكفي تسرب ذاكرة وحرارة، وقياس نقطة تشبع حيث ينهار زمن أو أخطاء. اختبر في بيئة تشبه إنتاجًا بلا تعريض مستخدمين، وازد تدريجيًا بمراقبة وحد إيقاف. ونتائج بعنق زجاجة محدد: معالج أم قاعدة أم اتصالات؟ سعة تُشترى لعنق حقيقي لا تخمين طبقة. وراجع خطة قبل مواسم وحملات، فذروة معروفة بلا استعداد اختيار.",
          ],
          en: [
            "Capacity planning starts with expected peak, growth, and safety headroom, not a calm-day average. A service peaking at a thousand requests per second growing twenty percent quarterly needs capacity above twelve hundred with server-failure headroom. The code calculates required servers by per-server capacity measured in load testing, tolerating one failure. Capacity without headroom means a successful marketing peak becomes an outage, and success punishes itself.",
            "Realistic load testing: production-like request patterns, real-sized data, duration sufficient for memory leaks and heat, and measuring the saturation point where latency or errors collapse. Test in a production-like environment without exposing users, ramping gradually with monitoring and a stop limit. Results with a specific bottleneck: CPU, database, or connections? Capacity is bought for a real bottleneck, not a guessed layer. Review the plan before seasons and campaigns, because a known peak without preparation is a choice.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\npeak_rps, growth, per_server_rps = 1000, 1.20, 300\nneeded = peak_rps * growth\nservers = math.ceil(needed / per_server_rps) + 1  # +1 failure headroom\nprint(\"forecast peak rps:\", int(needed))\nprint(\"servers needed (incl. one failure):\", servers)\nprint(\"capacity with one down:\", (servers - 1) * per_server_rps, \"rps\")",
          explanation: {
            ar: "ذروة منماة بهامش سقوط خادم تحسب عدد خوادم يصمد لفشل واحد دون انهيار زمن أو أخطاء.",
            en: "A grown peak with one-server-failure headroom calculates a server count surviving one failure without latency or error collapse.",
          },
          expectedOutput: "forecast peak rps: 1200\nservers needed (incl. one failure): 5\ncapacity with one down: 1200 rps",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخطيط للمتوسط",
          en: "Mistake: plan for average",
        },
        body: {
          ar: "الذروة تكسرك لا المتوسط.",
          en: "Peak breaks you, not average.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار حمل مفاجئ إنتاج",
          en: "Mistake: sudden prod load test",
        },
        body: {
          ar: "تسبب الحادثة التي تمنعها.",
          en: "Cause incident you prevent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توسيع تلقائي غير مختبر",
          en: "Mistake: untested autoscaling",
        },
        body: {
          ar: "يكتشف فشله في الذروة.",
          en: "Failure discovered at peak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سعة موسم",
          en: "Exercise: seasonal capacity",
        },
        prompt: {
          ar: "ذروة 5 أضعاف 800 rps ووحدة 400، احسب وحدات بهامش 30%.",
          en: "Peak 5x800 rps, unit 400; units with 30% margin.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "import math;print(math.ceil(4000*1.3/400))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة اختبار",
          en: "Exercise: test plan",
        },
        prompt: {
          ar: "اكتب خطة اختبار حمل بتدرج وإيقاف ومراقبة.",
          en: "Write load test plan with ramp, stop, monitoring.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['ramp gradual','stop on errors','watch golden signals'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس سعة خدمة بطلبات/ثانية.",
      "تصميم اختبار حمل تدريجي آمن.",
      "توقع نمو وذروات موسمية.",
      "حساب هامش أمان وتكلفة فائض.",
      "اكتشاف عنق زجاجة قبل الإنتاج.",
    ],
    takeawaysEn: [
      "Measure service capacity in requests/sec.",
      "Design safe gradual load test.",
      "Forecast growth and seasonal peaks.",
      "Compute safety margin and overprovision cost.",
      "Find bottleneck before production.",
    ],
    glossary: [
      {
        term: "Capacity",
        definition: {
          ar: "سعة قصوى بلا كسر هدف.",
          en: "Max load without breaking target.",
        },
      },
      {
        term: "Load test",
        definition: {
          ar: "اختبار حمل مولّد.",
          en: "Generated load test.",
        },
      },
      {
        term: "Autoscaling",
        definition: {
          ar: "توسيع تلقائي وحدات.",
          en: "Automatic unit scaling.",
        },
      },
      {
        term: "Headroom",
        definition: {
          ar: "هامش أمان سعة.",
          en: "Capacity safety margin.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'script="vus ramp 0->100, threshold errors<1%"\nprint(script)',
    quiz: [
      {
        questionAr: "تخطيط لمتوسط حركة؟",
        questionEn: "Planning for average traffic?",
        optionsAr: ["ذروة ستكسر الخدمة", "ممارسة مثلى", "يوفر دائمًا", "مطلوب"],
        optionsEn: [
          "Peak will break service",
          "Best practice",
          "Always saves",
          "Required",
        ],
        answer: 0,
        explanationAr: "خطط للذروة بهامش.",
        explanationEn: "Plan peak with margin.",
      },
      {
        questionAr: "تأخير ينفجر بعد 85% استخدام؟",
        questionEn: "Latency explodes after 85% utilization?",
        optionsAr: ["قياس خاطئ", "نقطة انحناء تشبع", "نجاح", "لا علاقة"],
        optionsEn: [
          "Wrong measurement",
          "Saturation knee",
          "Success",
          "Unrelated",
        ],
        answer: 1,
        explanationAr: "طوابير بعد الانحناء.",
        explanationEn: "Queues past knee.",
      },
      {
        questionAr: "اختبار حمل إنتاج آمن؟",
        questionEn: "Safe production load test?",
        optionsAr: [
          "أقصى حمل فجأة",
          "بلا إعلام",
          "تدرج وإيقاف تلقائي وخارج ذروة",
          "وقت ذروة",
        ],
        optionsEn: [
          "Max load suddenly",
          "No notice",
          "Gradual, auto-stop, off-peak",
          "Peak time",
        ],
        answer: 2,
        explanationAr: "حذر يحمي المستخدم.",
        explanationEn: "Care protects users.",
      },
      {
        questionAr: "قاعدة مشبعة وإضافة وحدات تطبيق؟",
        questionEn: "Saturated DB, add app units?",
        optionsAr: [
          "تحل دائمًا",
          "تقلل أخطاء حتمًا",
          "بلا أثر",
          "تزيد ضغط القاعدة",
        ],
        optionsEn: [
          "Always fixes",
          "Surely cuts errors",
          "No effect",
          "Increases DB pressure",
        ],
        answer: 3,
        explanationAr: "عالج عنق الزجاجة نفسه.",
        explanationEn: "Fix bottleneck itself.",
      },
    ],
  },
  {
    slug: "performance-bottlenecks-caching-queues",
    titleAr: "الأداء وعنق الزجاجة: تخزين مؤقت (Caching) وطوابير وفشل متسلسل",
    titleEn: "Performance and bottlenecks: caching, queues, cascading failure",
    summaryAr:
      "أين يضيع الوقت والمال: قياس عنق زجاجة، كاش بحداثة مضبوطة، طوابير تمتص ذروات، ومنع فشل متسلسل.",
    summaryEn:
      "Where time and money go: measuring bottlenecks, cache with controlled freshness, queues absorbing peaks, preventing cascading failure.",
    duration: "80 دقيقة",
    source: "https://sre.google/sre-book/addressing-cascading-failures/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تحديد عنق زجاجة بقياس لا حدس.",
      "تصميم كاش بمفتاح وانتهاء وإبطال.",
      "استخدام طابور لامتصاص ذروة.",
      "شرح فشل متسلسل ووقفه.",
      "موازنة حداثة بيانات وسرعة.",
    ],
    objectivesEn: [
      "Find bottleneck by measurement, not intuition.",
      "Design cache key, expiry, invalidation.",
      "Use queue to absorb peak.",
      "Explain and stop cascading failure.",
      "Balance data freshness and speed.",
    ],
    explanationAr: [
      "عنق الزجاجة (Bottleneck) أبطأ مكوّن يحدد سرعة الكل. تحسين غيره هدر. قس امتدادات التتبع واستعلامات قاعدة وانتظار أقفال قبل أي تحسين.",
      "التخزين المؤقت (Cache) نسخة قريبة سريعة لبيانات تُقرأ كثيرًا وتتغير قليلًا: كتالوج منتجات نعم، رصيد حساب بحذر شديد. انتهاء صلاحية (TTL) وإبطال عند تحديث يضبطان الحداثة.",
      "الطابور (Queue) يفصل منتجًا سريعًا عن مستهلك أبطأ: طلبات تتراكم في ذروة وتُعالج بعدها بدل رفضها. لكن طابورًا بلا حد ومراقبة يخفي انهيارًا ويؤخر بلا نهاية.",
      "فشل متسلسل (Cascading Failure): خدمة بطيئة تحجز خيوط مستدعيها فتتباطأ، فيحجز مستدعوها... حتى يسقط الكل. مهلات وحدود تزامن وعزل موارد توقف السلسلة.",
    ],
    explanationEn: [
      "Bottleneck is slowest component limiting whole. Optimizing elsewhere wastes. Measure trace spans, DB queries, lock waits before optimizing.",
      "Cache is fast nearby copy of frequently read, rarely changed data: product catalog yes, account balance with great care. TTL and invalidation on update control freshness.",
      "Queue decouples fast producer from slower consumer: orders accumulate at peak, processed after instead of rejected. But unbounded unmonitored queue hides collapse and delays forever.",
      "Cascading failure: slow service ties up callers' threads, slowing them, tying their callers... until all fall. Timeouts, concurrency limits, resource isolation stop the chain.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نقارن زمن كاش وقاعدة.",
            "(1) زمن قاعدة بيانات. (2) زمن كاش. (3) تسريع أربعون ضعفًا.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compare cache vs database time.",
            "(1) Database time. (2) Cache time. (3) Forty times faster.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'db_ms = 80\ncache_ms = 2\nprint("speedup:", db_ms // cache_ms, "x")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "speedup: 40 x",
        },
      },
      {
        title: {
          ar: "كاش كتالوج بحداثة",
          en: "Catalog cache freshness",
        },
        paragraphs: {
          ar: [
            "كتالوج TTL دقيقة وإبطال عند تعديل منتج: سرعة وحداثة كافية. سعر لحظة دفع يُقرأ من مصدر حقيقة لا كاش.",
          ],
          en: [
            "Catalog TTL one minute, invalidate on product edit: speed and sufficient freshness. Price at payment moment reads source of truth, not cache.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "ttl=60; print(f'catalog cache ttl={ttl}s, price at checkout from DB')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "catalog cache ttl=60s, price at checkout from DB",
        },
      },
      {
        title: {
          ar: "طابور يمتص ذروة",
          en: "Queue absorbs peak",
        },
        paragraphs: {
          ar: [
            "ذروة 1000 طلب/دقيقة ومعالجة 600: طابور يراكم 400 ثم يفرغ بعد ذروة إن قصُرت. إن طالت الذروة فالسعة ناقصة لا الطابور حلًا.",
          ],
          en: [
            "Peak 1000 orders/min, processing 600: queue accumulates 400, drains after peak if short. If peak persists, capacity is short; queue is no solution.",
          ],
        },
        code: {
          language: "python",
          snippet: "peak=1000; process=600\nprint('backlog/min',peak-process)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "backlog/min 400",
        },
        table: {
          title: {
            ar: "قرار: كاش أم لا؟",
            en: "Decision: cache or not?",
          },
          headers: {
            ar: ["البيانات", "كاش؟", "لماذا"],
            en: ["Data", "Cache?", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج منتجات",
                "نعم TTL قصير",
                "قراءة كثيرة تغير قليل",
              ],
              cellsEn: [
                "Product catalog",
                "Yes short TTL",
                "Many reads, rare change",
              ],
            },
            {
              cellsAr: ["رصيد حساب", "بحذر/لا", "صحة حرجة"],
              cellsEn: [
                "Account balance",
                "Careful/no",
                "Critical correctness",
              ],
            },
            {
              cellsAr: ["سعر عند دفع", "مصدر حقيقة", "مال دقيق"],
              cellsEn: ["Price at checkout", "Source of truth", "Exact money"],
            },
            {
              cellsAr: ["توصيات", "نعم", "تدهور مقبول"],
              cellsEn: ["Recommendations", "Yes", "Degradation acceptable"],
            },
          ],
        },
      },
      {
        title: {
          ar: "عنق زجاجة واحد في كل مرة بقياس قبل وبعد",
          en: "One bottleneck at a time, measured before and after",
        },
        paragraphs: {
          ar: [
            "أداء يتحسن بعنق أضيق أولًا: قِس أين يضيع زمن طلب، أصلح أكبر مرحلة، أعد قياس، فعنق جديد يظهر. في الكود مراحل طلب بقاعدة بيانات مهيمنة؛ تخزين مؤقت لكتالوج نادر التغير يقطع أغلب زمن، بينما تحسين كود سريع أصلًا لا يرى. تخزين مؤقت بمهلة وإبطال عند تحديث، وحذر بيانات قديمة في أسعار ومخزون حيث قدم يكلف مالًا وثقة.",
            "وطوابير تفصل ذروة عن معالجة: طلبات تقبل بسرعة وتعالج بمعدل ثابت، لكن طابورًا بلا حد وبلا مهلة يحوّل بطئًا لانهيار ذاكرة وانتظار لا نهائي. ضغط عكسي وحدود ورفض مهذب عند امتلاء يحمي نظامًا. وفشل متسلسل: خدمة بطيئة تحجز خيوط مستدعيها فيبطؤون مستدعيهم؛ مهلات وقواطع وعزل تجمعات يقطع سلسلة. أداء وموثوقية وجهان لقياس واحد.",
          ],
          en: [
            "Performance improves by narrowest bottleneck first: measure where request time goes, fix the largest stage, remeasure, and a new bottleneck appears. In the code, request stages with a dominant database; caching a rarely-changing catalog cuts most time, while optimizing already-fast code is invisible. Caching with TTL and invalidation on update, and caution with stale data in prices and stock where staleness costs money and trust.",
            "Queues decouple peak from processing: requests accepted fast and processed at a fixed rate, but an unbounded queue without timeout turns slowness into memory collapse and endless waiting. Backpressure, limits, and polite refusal when full protect the system. Cascading failure: a slow service holds its callers' threads, slowing their callers; timeouts, breakers, and pool isolation cut the chain. Performance and reliability are two faces of one measurement.",
          ],
        },
        code: {
          language: "python",
          snippet: "stages = {\"gateway\": 15, \"auth\": 25, \"catalog_db\": 540, \"render\": 60}\ntotal = sum(stages.values())\nfor name, ms in sorted(stages.items(), key=lambda kv: -kv[1]):\n    print(f\"{name:12s} {ms} ms ({ms/total:.0%})\")\ncached_total = total - 540 + 20  # catalog from cache: 20 ms\nprint(\"total before:\", total, \"after catalog cache:\", cached_total)",
          explanation: {
            ar: "قاعدة كتالوج تهيمن على زمن طلب، وتخزينها مؤقتًا يقطع الإجمالي من 640 إلى 120 ميلي ثانية بقياس واضح.",
            en: "Catalog database dominates request time, and caching it cuts total from 640 to 120 milliseconds with clear measurement.",
          },
          expectedOutput: "catalog_db   540 ms (84%)\nrender       60 ms (9%)\nauth         25 ms (4%)\ngateway      15 ms (2%)\ntotal before: 640 after catalog cache: 120",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش بلا إبطال",
          en: "Mistake: cache without invalidation",
        },
        body: {
          ar: "بيانات قديمة بثقة.",
          en: "Stale data confidently served.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طابور بلا حد",
          en: "Mistake: unbounded queue",
        },
        body: {
          ar: "تأخير لا نهائي صامت.",
          en: "Silent infinite delay.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس",
          en: "Mistake: optimize without measuring",
        },
        body: {
          ar: "هدر على غير عنق زجاجة.",
          en: "Waste off bottleneck.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عنق زجاجة",
          en: "Exercise: bottleneck",
        },
        prompt: {
          ar: "من امتدادات حدد عنقًا واقترح إصلاحًا مقاسًا.",
          en: "From spans find bottleneck, propose measured fix.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "s={'web':10,'db':300,'pay':50};print(max(s,key=s.get))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة كاش",
          en: "Exercise: cache policy",
        },
        prompt: {
          ar: "صمم كاش كتالوج بمفتاح وTTL وإبطال.",
          en: "Design catalog cache key, TTL, invalidation.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'key':'product:{id}','ttl':60,'invalidate':'on update'})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحديد عنق زجاجة بقياس لا حدس.",
      "تصميم كاش بمفتاح وانتهاء وإبطال.",
      "استخدام طابور لامتصاص ذروة.",
      "شرح فشل متسلسل ووقفه.",
      "موازنة حداثة بيانات وسرعة.",
    ],
    takeawaysEn: [
      "Find bottleneck by measurement, not intuition.",
      "Design cache key, expiry, invalidation.",
      "Use queue to absorb peak.",
      "Explain and stop cascading failure.",
      "Balance data freshness and speed.",
    ],
    glossary: [
      {
        term: "Cache",
        definition: {
          ar: "نسخة سريعة قريبة.",
          en: "Fast nearby copy.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "مدة صلاحية كاش.",
          en: "Cache lifetime.",
        },
      },
      {
        term: "Queue",
        definition: {
          ar: "طابور يفصل منتجًا ومستهلكًا.",
          en: "Decouples producer/consumer.",
        },
      },
      {
        term: "Cascading failure",
        definition: {
          ar: "فشل ينتشر بين خدمات.",
          en: "Failure spreading across services.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "peak=1000; process=600\nprint('backlog/min',peak-process)",
    quiz: [
      {
        questionAr: "تحسين واجهة وعنق الزجاجة قاعدة؟",
        questionEn: "Optimize web while DB is bottleneck?",
        optionsAr: ["هدر بلا أثر يذكر", "حل كامل", "أسرع طريق", "مطلوب"],
        optionsEn: [
          "Waste, negligible effect",
          "Full fix",
          "Fastest path",
          "Required",
        ],
        answer: 0,
        explanationAr: "عالج الأبطأ أولًا.",
        explanationEn: "Fix slowest first.",
      },
      {
        questionAr: "سعر لحظة الدفع من؟",
        questionEn: "Price at checkout from?",
        optionsAr: ["كاش قديم", "مصدر الحقيقة", "تخمين", "متصفح مستخدم"],
        optionsEn: ["Stale cache", "Source of truth", "Guess", "User browser"],
        answer: 1,
        explanationAr: "مال دقيق لا كاش.",
        explanationEn: "Exact money, no cache.",
      },
      {
        questionAr: "طابور يكبر بلا توقف؟",
        questionEn: "Queue growing endlessly?",
        optionsAr: ["نجاح كامل", "كاش ممتلئ", "سعة معالجة ناقصة", "لا معنى"],
        optionsEn: [
          "Full success",
          "Cache full",
          "Processing capacity insufficient",
          "Meaningless",
        ],
        answer: 2,
        explanationAr: "الطابور يؤجل لا يخلق سعة.",
        explanationEn: "Queue delays, creates no capacity.",
      },
      {
        questionAr: "خدمة بطيئة تسقط مستدعيها تباعًا؟",
        questionEn: "Slow service fells callers in turn?",
        optionsAr: ["توسع ناجح", "كاش", "نسخ احتياطي", "فشل متسلسل"],
        optionsEn: [
          "Successful scaling",
          "Cache",
          "Backup",
          "Cascading failure",
        ],
        answer: 3,
        explanationAr: "مهلات وعزل يوقفانه.",
        explanationEn: "Timeouts and isolation stop it.",
      },
    ],
  },
  {
    slug: "reliability-patterns-retries-timeouts",
    titleAr:
      "أنماط موثوقية: مهلات (Timeouts) وإعادة محاولة وقاطع دائرة وضغط عكسي",
    titleEn:
      "Reliability patterns: timeouts, retries, circuit breaker, backpressure",
    summaryAr:
      "دفاعات خدمة تستدعي غيرها: مهلة دائمًا، إعادة بتراجع وعشوائية، قاطع دائرة، حدود تزامن، وتدهور رشيق.",
    summaryEn:
      "Defenses for a service calling others: always timeouts, retry with backoff and jitter, circuit breaker, concurrency limits, graceful degradation.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/addressing-cascading-failures/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "وضع مهلات لكل استدعاء خارجي.",
      "إعادة محاولة آمنة بتراجع وعشوائية.",
      "تطبيق قاطع دائرة Circuit Breaker.",
      "حد تزامن وضغط عكسي Backpressure.",
      "تدهور رشيق بميزات ثانوية.",
    ],
    objectivesEn: [
      "Set timeouts on every external call.",
      "Retry safely with backoff and jitter.",
      "Apply circuit breaker.",
      "Concurrency limits and backpressure.",
      "Graceful degradation of secondary features.",
    ],
    explanationAr: [
      "مهلة (Timeout) حد انتظار استدعاء: بلا مهلة طلب معلق يحجز موارد للأبد. مهلة أقصر من مهلة مستدعيك، وميزانية زمنية موزعة على السلسلة.",
      "إعادة محاولة (Retry) لعطل عابر فقط، بتراجع أسي (Exponential Backoff) وعشوائية (Jitter) وحد محاولات، ولعمليات آمنة التكرار (Idempotent) أو بمفتاح عدم تكرار. إعادة فورية جماعية عاصفة تسقط المتعافي.",
      "قاطع دائرة (Circuit Breaker) يفتح بعد أخطاء متتالية فيرفض بسرعة بدل انتظار مهلات، ثم يجرب طلبات قليلة نصف مفتوح. يحمي الطرفين ويعطي المتعطل وقت إصلاح.",
      "ضغط عكسي (Backpressure) إشارة إبطاء للمنتج حين يمتلئ المستهلك، وحد تزامن (Bulkhead) يعزل موارد كل اعتمادية. تدهور رشيق: توصيات تختفي ودفع يبقى.",
    ],
    explanationEn: [
      "Timeout bounds call waiting: without it a hung request holds resources forever. Shorter than your caller's timeout, with time budget across chain.",
      "Retry only transient faults, with exponential backoff, jitter, attempt limit, for idempotent operations or with idempotency key. Immediate mass retry is a storm felling the recovering service.",
      "Circuit breaker opens after consecutive errors, failing fast instead of waiting timeouts, then trials few requests half-open. Protects both sides, gives failing service repair time.",
      "Backpressure signals producer to slow when consumer full; bulkhead concurrency limits isolate each dependency's resources. Graceful degradation: recommendations vanish, payments remain.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "تراجع أسي بثلاث محاولات.",
            "(1) انتظار أولي عُشر ثانية. (2) ثلاث محاولات. (3) طباعة كل محاولة وانتظارها. (4) مضاعفة الانتظار كل مرة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Exponential backoff, three attempts.",
            "(1) Initial wait 0.1s. (2) Three attempts. (3) Print each attempt and wait. (4) Double wait each time.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'delay = 0.1\nfor i in range(3):\n    print(f"retry {i+1} after {delay:.1f}s")\n    delay *= 2',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput:
            "retry 1 after 0.1s\nretry 2 after 0.2s\nretry 3 after 0.4s",
        },
      },
      {
        title: {
          ar: "عشوائية تمنع العاصفة",
          en: "Jitter prevents storm",
        },
        paragraphs: {
          ar: [
            "ألف عميل يعيد في اللحظة نفسها موجة ثانية. عشوائية توزعهم على نافذة فيتنفس المتعافي.",
          ],
          en: [
            "A thousand clients retrying same instant is a second wave. Jitter spreads them over a window so recovering service breathes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random; random.seed(1)\nprint([round(random.uniform(0,1),2) for _ in range(3)])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "[0.13, 0.85, 0.76]",
        },
      },
      {
        title: {
          ar: "قاطع دائرة بسيط",
          en: "Simple circuit breaker",
        },
        paragraphs: {
          ar: [
            "خمسة أخطاء متتالية تفتح القاطع 30 ثانية رفضًا سريعًا، ثم تجربة واحدة. عداد ونجاح يعيد الإغلاق.",
          ],
          en: [
            "Five consecutive errors open breaker 30s fast-failing, then one trial. Counter and success re-close it.",
          ],
        },
        code: {
          language: "python",
          snippet: "errors=5\nprint('open' if errors>=5 else 'closed')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "open",
        },
        table: {
          title: {
            ar: "قرار: إعادة محاولة؟",
            en: "Decision: retry?",
          },
          headers: {
            ar: ["الخطأ", "إعادة؟", "لماذا"],
            en: ["Error", "Retry?", "Why"],
          },
          rows: [
            {
              cellsAr: ["مهلة شبكة عابرة", "نعم بتراجع", "قد ينجح"],
              cellsEn: [
                "Transient network timeout",
                "Yes with backoff",
                "May succeed",
              ],
            },
            {
              cellsAr: ["رفض بطاقة", "لا", "قرار نهائي"],
              cellsEn: ["Card declined", "No", "Final decision"],
            },
            {
              cellsAr: ["طلب غير صالح 400", "لا", "لن يتغير"],
              cellsEn: ["Invalid request 400", "No", "Will not change"],
            },
            {
              cellsAr: ["503 مزود مشغول", "نعم محدودة", "عابر غالبًا"],
              cellsEn: [
                "503 provider busy",
                "Limited yes",
                "Usually transient",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة محاولة لا تصنع عاصفة",
          en: "Retries that do not create a storm",
        },
        paragraphs: {
          ar: [
            "مهلة لكل نداء خارجي بلا استثناء؛ نداء بلا مهلة يعلق خيوطًا حتى انهيار مستدعٍ سليم. إعادة محاولة لأخطاء عابرة فقط، بعدد محدود وتراجع أسي مع اهتزاز عشوائي حتى لا تعود كل عملاء في لحظة واحدة عاصفة على خدمة تتعافى. في الكود جدول تراجع باهتزاز؛ لاحظ سقفًا كليًا لزمن محاولات حتى لا يتجاوز مهلة مستخدم. وإعادة كتابة غير idempotent قد تكرر دفعًا؛ مفتاح idempotency شرط إعادة آمنة.",
            "وقاطع دائرة يفتح عند فشل متكرر فيفشل سريعًا بدل انتظار مهلات، ويمنح خدمة مريضة وقت تعافٍ، ثم نصف فتح بتجربة محدودة. وضغط عكسي يرفض فائضًا مبكرًا برسالة واضحة بدل طابور لا نهائي. أنماط موثوقية تُختبر بحقن فشل: خدمة بطيئة وخاطئة ومتقطعة، وقياس سلوك مستدعٍ. نمط بلا اختبار فشل زخرفة معمارية قد تنهار أول حادثة.",
          ],
          en: [
            "A timeout for every external call without exception; a call without timeout hangs threads until a healthy caller collapses. Retry only transient errors, with limited count and exponential backoff with random jitter so all clients do not return in one moment as a storm on a recovering service. The code shows a backoff schedule with jitter; notice a total cap on attempt time so it does not exceed user timeout. Retrying a non-idempotent write may duplicate payment; an idempotency key is a condition of safe retry.",
            "A circuit breaker opens on repeated failure, failing fast instead of waiting for timeouts, granting a sick service recovery time, then half-opens with a limited trial. Backpressure refuses excess early with a clear message instead of an endless queue. Reliability patterns are tested by fault injection: slow, erroring, and intermittent service, measuring caller behavior. A pattern without failure testing is architectural decoration that may collapse at the first incident.",
          ],
        },
        code: {
          language: "python",
          snippet: "import random\nrandom.seed(7)\ndelay = 0.1\ntotal = 0\nfor attempt in range(1, 5):\n    wait = delay + random.uniform(0, 0.05)  # backoff + jitter\n    total += wait\n    print(f\"attempt {attempt} failed, wait {wait:.2f}s\")\n    delay *= 2\nprint(f\"total retry wait: {total:.2f}s (cap by user timeout)\")",
          explanation: {
            ar: "تراجع أسي مضاعف مع اهتزاز عشوائي يوزع عودة عملاء فلا يصنعون عاصفة على خدمة تتعافى.",
            en: "Doubling exponential backoff with random jitter spreads client return so they do not storm a recovering service.",
          },
          expectedOutput: "attempt 1 failed, wait 0.12s\nattempt 2 failed, wait 0.21s\nattempt 3 failed, wait 0.43s\nattempt 4 failed, wait 0.80s\ntotal retry wait: 1.56s (cap by user timeout)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا مهلة",
          en: "Mistake: no timeout",
        },
        body: {
          ar: "تعليق يحجز موارد.",
          en: "Hang holds resources.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة فورية جماعية",
          en: "Mistake: immediate mass retry",
        },
        body: {
          ar: "عاصفة تسقط المتعافي.",
          en: "Storm fells recovering service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة دفع بلا مفتاح",
          en: "Mistake: payment retry without key",
        },
        body: {
          ar: "خصم مزدوج محتمل.",
          en: "Possible double charge.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تراجع وعشوائية",
          en: "Exercise: backoff+jitter",
        },
        prompt: {
          ar: "اكتب إعادة 4 محاولات بتراجع وعشوائية.",
          en: "Write 4-attempt retry with backoff and jitter.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "import random\nd=0.1\nfor i in range(4): print(round(d+random.uniform(0,d),2)); d*=2",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مهلات سلسلة",
          en: "Exercise: chain timeouts",
        },
        prompt: {
          ar: "وزع ميزانية 3 ثوانٍ على ثلاث خدمات.",
          en: "Allocate 3s budget across three services.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'web':3,'orders':2,'pay':1.5})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وضع مهلات لكل استدعاء خارجي.",
      "إعادة محاولة آمنة بتراجع وعشوائية.",
      "تطبيق قاطع دائرة Circuit Breaker.",
      "حد تزامن وضغط عكسي Backpressure.",
      "تدهور رشيق بميزات ثانوية.",
    ],
    takeawaysEn: [
      "Set timeouts on every external call.",
      "Retry safely with backoff and jitter.",
      "Apply circuit breaker.",
      "Concurrency limits and backpressure.",
      "Graceful degradation of secondary features.",
    ],
    glossary: [
      {
        term: "Timeout",
        definition: {
          ar: "حد انتظار استدعاء.",
          en: "Call wait limit.",
        },
      },
      {
        term: "Backoff",
        definition: {
          ar: "تراجع انتظار متزايد.",
          en: "Growing retry wait.",
        },
      },
      {
        term: "Jitter",
        definition: {
          ar: "عشوائية توزع إعادة.",
          en: "Randomness spreading retries.",
        },
      },
      {
        term: "Circuit breaker",
        definition: {
          ar: "قاطع يرفض بسرعة عند أخطاء.",
          en: "Fast-fails on errors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "errors=5\nprint('open' if errors>=5 else 'closed')",
    quiz: [
      {
        questionAr: "استدعاء خارجي بلا مهلة؟",
        questionEn: "External call without timeout?",
        optionsAr: ["تعليق يحجز موارد للأبد", "أسرع", "آمن", "مطلوب"],
        optionsEn: [
          "Hang holds resources forever",
          "Faster",
          "Safe",
          "Required",
        ],
        answer: 0,
        explanationAr: "مهلة دائمًا.",
        explanationEn: "Always timeout.",
      },
      {
        questionAr: "رفض بطاقة نهائي وإعادة محاولة؟",
        questionEn: "Final card decline, retry?",
        optionsAr: ["نعم فورًا", "لا، لن يتغير القرار", "نعم عشرًا", "بلا حد"],
        optionsEn: [
          "Yes immediately",
          "No, decision will not change",
          "Yes ten times",
          "Unlimited",
        ],
        answer: 1,
        explanationAr: "أعد العابر فقط.",
        explanationEn: "Retry transient only.",
      },
      {
        questionAr: "ألف عميل يعيد لحظيًا؟",
        questionEn: "Thousand clients retry instantly?",
        optionsAr: [
          "شفاء سريع",
          "توازن حمل",
          "عاصفة إعادة تسقط المتعافي",
          "كاش",
        ],
        optionsEn: [
          "Fast healing",
          "Load balance",
          "Retry storm fells recovering service",
          "Cache",
        ],
        answer: 2,
        explanationAr: "تراجع وعشوائية يوزعان.",
        explanationEn: "Backoff+jitter spread.",
      },
      {
        questionAr: "قاطع دائرة مفتوح يعني؟",
        questionEn: "Open circuit breaker means?",
        optionsAr: [
          "إغلاق نهائي",
          "نجاح كامل",
          "تجاهل أخطاء",
          "رفض سريع مؤقت لحماية الطرفين",
        ],
        optionsEn: [
          "Permanent shutdown",
          "Full success",
          "Ignore errors",
          "Temporary fast-fail protecting both",
        ],
        answer: 3,
        explanationAr: "ثم تجربة نصف مفتوح.",
        explanationEn: "Then half-open trial.",
      },
    ],
  },
  {
    slug: "release-engineering-canary-flags",
    titleAr:
      "هندسة الإطلاق (Release Engineering): نشر تدريجي Canary وأعلام ميزات ورجوع آمن",
    titleEn:
      "Release engineering: canary deploys, feature flags, safe rollback",
    summaryAr:
      "إطلاق بلا مقامرة: بناء قابل تكرار، نشر تدريجي بمراقبة SLO، أعلام ميزات، ورجوع بدقائق لا ساعات.",
    summaryEn:
      "Launching without gambling: reproducible builds, gradual rollout with SLO watching, feature flags, rollback in minutes not hours.",
    duration: "100 دقيقة",
    source: "https://sre.google/sre-book/release-engineering/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تصميم نشر Canary بمراحل ومعايير.",
      "استخدام أعلام ميزات لفصل نشر عن إطلاق.",
      "رجوع آمن وسريع ومختبر.",
      "ترحيلات قاعدة متوافقة توسع/انكماش.",
      "أتمتة بناء واختبار ونشر CI/CD.",
    ],
    objectivesEn: [
      "Design canary deploy stages and criteria.",
      "Use feature flags separating deploy from release.",
      "Safe fast tested rollback.",
      "Compatible expand/contract DB migrations.",
      "Automate build/test/deploy CI/CD.",
    ],
    explanationAr: [
      "نشر تدريجي (Canary) يعرض إصدارًا جديدًا لنسبة صغيرة من الحركة ويراقب أخطاء وتأخيرًا مقابل القديم، ثم يوسع أو يرجع تلقائيًا. انفجار صغير بدل كارثة كاملة.",
      "علم ميزة (Feature Flag) مفتاح تشغيل في الكود يفصل النشر عن الإطلاق: انشر مغلقًا، فعّل تدريجيًا، عطّل فورًا عند مشكلة بلا نشر جديد. أعلام قديمة تُحذف وإلا صارت متاهة.",
      "رجوع (Rollback) يجب أن يكون زرًا مختبرًا بدقائق، وترحيلات قاعدة متوافقة للخلف: توسع بإضافة عمود، انشر كودًا يقرأ الاثنين، ثم انكماش بحذف القديم لاحقًا.",
      "CI/CD خط أنابيب: بناء مرة واحدة، اختبارات، فحص أمني، نشر بيئة اختبار، ثم تدريجي إنتاج. نفس القطعة المختبرة تصل إنتاجًا لا إعادة بناء مختلفة.",
    ],
    explanationEn: [
      "Canary exposes new version to small traffic share, watches errors/latency vs old, then expands or auto-rolls back. Small blast instead of full catastrophe.",
      "Feature flag is a code switch separating deploy from release: deploy off, enable gradually, disable instantly on trouble without new deploy. Old flags get deleted or become a maze.",
      "Rollback must be a tested button in minutes, DB migrations backward compatible: expand adding column, deploy code reading both, contract removing old later.",
      "CI/CD pipeline: build once, tests, security scan, staging deploy, gradual production. Same tested artifact reaches production, no different rebuild.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "مراحل نشر تدريجي.",
            "(1) نسب حركة متزايدة. (2) كل مرحلة مراقبة أخطاء قبل توسع.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Gradual rollout stages.",
            "(1) Increasing traffic shares. (2) Each stage watches errors before expanding.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for pct in [1, 5, 25, 100]:\n    print(f"canary {pct}% watch errors")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput:
            "canary 1% watch errors\ncanary 5% watch errors\ncanary 25% watch errors\ncanary 100% watch errors",
        },
      },
      {
        title: {
          ar: "معيار إيقاف تلقائي",
          en: "Auto-stop criteria",
        },
        paragraphs: {
          ar: [
            "أخطاء Canary ضعف القديم أو احتراق سريع: إيقاف ورجوع تلقائي بلا اجتماع. معايير مكتوبة قبل الإطلاق.",
          ],
          en: [
            "Canary errors double old or fast burn: auto-stop and rollback, no meeting. Criteria written before launch.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "canary_err=2.0; old_err=0.5\nprint('rollback' if canary_err>old_err*2 else 'continue')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "rollback",
        },
      },
      {
        title: {
          ar: "توسع وانكماش قاعدة",
          en: "Expand and contract DB",
        },
        paragraphs: {
          ar: [
            "أضف عمودًا جديدًا، اكتب في الاثنين، اقرأ الجديد، احذف القديم بعد استقرار. كل خطوة قابلة للرجوع.",
          ],
          en: [
            "Add new column, write both, read new, drop old after stability. Each step reversible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "steps=['add column','dual write','read new','drop old']\nprint(' -> '.join(steps))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "add column -> dual write -> read new -> drop old",
        },
        table: {
          title: {
            ar: "قرار: علم أم نشر؟",
            en: "Decision: flag or deploy?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["ميزة خطرة", "علم + تدريج", "تعطيل فوري"],
              cellsEn: ["Risky feature", "Flag + gradual", "Instant disable"],
            },
            {
              cellsAr: ["إصلاح أمني عاجل", "نشر سريع مراقب", "خطر بقاء أكبر"],
              cellsEn: [
                "Urgent security fix",
                "Fast watched deploy",
                "Staying riskier",
              ],
            },
            {
              cellsAr: ["تغيير قاعدة", "توسع/انكماش", "رجوع ممكن"],
              cellsEn: ["DB change", "Expand/contract", "Rollback possible"],
            },
            {
              cellsAr: ["تجربة A/B", "علم بنسبة", "قياس أثر"],
              cellsEn: ["A/B experiment", "Percentage flag", "Measure effect"],
            },
          ],
        },
      },
      {
        title: {
          ar: "إطلاق تدريجي ببوابات أرقام وتراجع جاهز",
          en: "Gradual release with numeric gates and ready rollback",
        },
        paragraphs: {
          ar: [
            "إطلاق دفعة واحدة لكل مستخدمين مقامرة؛ Canary لنسبة صغيرة أولًا بمراقبة أخطاء وزمن مقارنة بخط أساس، ثم توسع ببوابات أرقام معلنة: خطأ فوق حد أو زمن ذيل متدهور يعني إيقاف وتراجع آلي. في الكود مراحل نسبة بفحص كل مرحلة؛ قرار توسع برقم لا حماس فريق. وعلم ميزة يفصل نشر كود عن تفعيل سلوك، فيُطفأ ميزة خاطئة بلا نشر جديد، بشرط تنظيف أعلام قديمة حتى لا تتحول لمتاهة شروط.",
            "وتراجع مجرّب قبل إطلاق: نسخة سابقة جاهزة، وبيانات متوافقة رجعيًا حتى لا يكسر تراجع مخططًا جديدًا، ومسؤول قرار معروف. وتغييرات قاعدة بيانات بمراحل توسع ثم تقليص: أضف عمودًا، انشر كودًا يقرأ الاثنين، ثم احذف قديمًا لاحقًا. إطلاق آمن سرعة حقيقية؛ فريق يطلق صغيرًا كثيرًا بثقة يتقدم أسرع من فريق يطلق ضخمًا نادرًا بخوف وحوادث.",
          ],
          en: [
            "Releasing at once to all users is gambling; canary to a small percentage first monitoring errors and latency against baseline, then expand by declared numeric gates: error above a limit or degrading tail latency means stop and automatic rollback. The code shows percentage stages checking each; expansion decision by number, not team enthusiasm. A feature flag separates code deployment from behavior activation, so a wrong feature is switched off without a new deployment, provided old flags are cleaned so they do not become a condition maze.",
            "Rollback tested before release: previous version ready, data backward-compatible so rollback does not break a new schema, and a known decision owner. Database changes in expand-then-contract stages: add a column, deploy code reading both, then drop the old later. Safe release is real speed; a team releasing small and often with confidence advances faster than a team releasing huge and rarely with fear and incidents.",
          ],
        },
        code: {
          language: "python",
          snippet: "stages = [(1, 0.2, 280), (5, 0.3, 290), (25, 1.8, 420), (100, None, None)]\n# (traffic %, error %, p95 ms)\nfor pct, err, p95 in stages:\n    if err is None:\n        print(f\"{pct}%: not reached\"); continue\n    ok = err < 1.0 and p95 < 350\n    print(f\"{pct}% traffic: error {err}% p95 {p95}ms -> {'expand' if ok else 'STOP + rollback'}\")\n    if not ok:\n        break",
          explanation: {
            ar: "بوابات أرقام عند كل نسبة حركة توقف إطلاقًا متدهورًا عند ربع مستخدمين وتراجعه قبل وصوله للكل.",
            en: "Numeric gates at each traffic percentage stop a degrading release at a quarter of users and roll it back before reaching everyone.",
          },
          expectedOutput: "1% traffic: error 0.2% p95 280ms -> expand\n5% traffic: error 0.3% p95 290ms -> expand\n25% traffic: error 1.8% p95 420ms -> STOP + rollback",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر كامل دفعة واحدة",
          en: "Mistake: big-bang deploy",
        },
        body: {
          ar: "انفجار كامل عند عيب.",
          en: "Full blast on defect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلام لا تُحذف",
          en: "Mistake: flags never deleted",
        },
        body: {
          ar: "متاهة مسارات كود.",
          en: "Code-path maze.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رجوع غير مختبر",
          en: "Mistake: untested rollback",
        },
        body: {
          ar: "يفشل وقت الحاجة.",
          en: "Fails when needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة Canary",
          en: "Exercise: canary plan",
        },
        prompt: {
          ar: "مراحل ومعايير توسع وإيقاف لإطلاق دفع.",
          en: "Stages and expand/stop criteria for payments launch.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print([(1,'watch'),(5,'watch'),(25,'watch'),(100,'done')])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترحيل آمن",
          en: "Exercise: safe migration",
        },
        prompt: {
          ar: "خطوات توسع/انكماش لتغيير عمود.",
          en: "Expand/contract steps for column change.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['add','dual-write','read-new','drop-old'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم نشر Canary بمراحل ومعايير.",
      "استخدام أعلام ميزات لفصل نشر عن إطلاق.",
      "رجوع آمن وسريع ومختبر.",
      "ترحيلات قاعدة متوافقة توسع/انكماش.",
      "أتمتة بناء واختبار ونشر CI/CD.",
    ],
    takeawaysEn: [
      "Design canary deploy stages and criteria.",
      "Use feature flags separating deploy from release.",
      "Safe fast tested rollback.",
      "Compatible expand/contract DB migrations.",
      "Automate build/test/deploy CI/CD.",
    ],
    glossary: [
      {
        term: "Canary",
        definition: {
          ar: "نشر لنسبة صغيرة أولًا.",
          en: "Small-share first deploy.",
        },
      },
      {
        term: "Feature flag",
        definition: {
          ar: "مفتاح ميزة في كود.",
          en: "Feature switch in code.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "رجوع لإصدار سابق.",
          en: "Return to previous version.",
        },
      },
      {
        term: "Expand/contract",
        definition: {
          ar: "ترحيل متوافق مرحلي.",
          en: "Phased compatible migration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "steps=['add column','dual write','read new','drop old']\nprint(' -> '.join(steps))",
    quiz: [
      {
        questionAr: "أخطاء Canary ضعف القديم؟",
        questionEn: "Canary errors double old?",
        optionsAr: ["إيقاف ورجوع تلقائي", "توسع أسرع", "انتظار يوم", "تجاهل"],
        optionsEn: [
          "Stop and auto-rollback",
          "Expand faster",
          "Wait a day",
          "Ignore",
        ],
        answer: 0,
        explanationAr: "معيار مكتوب مسبقًا.",
        explanationEn: "Prewritten criteria.",
      },
      {
        questionAr: "علم ميزة يفصل؟",
        questionEn: "Feature flag separates?",
        optionsAr: [
          "قاعدة عن تطبيق",
          "النشر عن الإطلاق",
          "مستخدم عن خادم",
          "كود عن اختبار",
        ],
        optionsEn: [
          "DB from app",
          "Deploy from release",
          "User from server",
          "Code from tests",
        ],
        answer: 1,
        explanationAr: "انشر مغلقًا فعّل تدريجيًا.",
        explanationEn: "Deploy off, enable gradually.",
      },
      {
        questionAr: "حذف عمود قديم فورًا مع كود جديد؟",
        questionEn: "Drop old column immediately with new code?",
        optionsAr: ["آمن دائمًا", "أسرع وأفضل", "يكسر الرجوع", "مطلوب"],
        optionsEn: [
          "Always safe",
          "Faster and better",
          "Breaks rollback",
          "Required",
        ],
        answer: 2,
        explanationAr: "توسع ثم انكماش لاحقًا.",
        explanationEn: "Expand, contract later.",
      },
      {
        questionAr: "قطعة إنتاج يجب أن تكون؟",
        questionEn: "Production artifact should be?",
        optionsAr: [
          "معاد بناؤها مختلفًا",
          "من جهاز مطور",
          "بلا اختبار",
          "نفس المختبرة في خط الأنابيب",
        ],
        optionsEn: [
          "Rebuilt differently",
          "From developer laptop",
          "Untested",
          "Same tested in pipeline",
        ],
        answer: 3,
        explanationAr: "بناء مرة واحدة.",
        explanationEn: "Build once.",
      },
    ],
  },
];
