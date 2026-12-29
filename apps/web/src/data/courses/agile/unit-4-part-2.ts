import type { CourseLesson } from "@/data/course-types";

export const agileUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "leadership-conflict-negotiation-change",
    titleAr:
      "القيادة والخلاف والتفاوض والتغيير (Leadership, Conflict, Negotiation, and Change)",
    titleEn: "Leadership, Conflict, Negotiation, and Change",
    summaryAr:
      "قيادة فرق برمجية تعني وضوحًا وخدمة وتفاوضًا على مقايضات وإدارة خلاف صحي وتغيير تنظيمي بلا فرض أعمى.",
    summaryEn:
      "Leading software teams means clarity, service, negotiating trade-offs, managing healthy conflict, and organizational change without blind imposition.",
    duration: "90 دقيقة",
    source: "https://www.scrum.org/resources/blog/servant-leadership",
    prerequisitesAr: [
      "الدرس السابق: إدارة المشاريع التقليدية والهجينة (Traditional and Hybrid Project Management).",
      "أدوار فريق وأصحاب مصلحة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Traditional and Hybrid Project Management.",
      "Team roles and stakeholders.",
    ],
    objectivesAr: [
      "شرح القيادة الخادمة (Servant Leadership) عند اتخاذ قرار فريق.",
      "تطبيق الخلاف الصحي (Healthy Conflict) قبل الالتزام بنطاق أو تاريخ.",
      "تحليل التفاوض على المقايضة (Trade-Off Negotiation) باستخدام دليل قابل للفحص.",
      "تصميم الاستماع النشط (Active Listening) مع موازنة القيمة والمخاطر.",
      "تقييم إدارة التغيير (Change Management) في سياق منتج حقيقي.",
    ],
    objectivesEn: [
      "Explain servant leadership when making a team decision.",
      "Apply healthy conflict before committing scope or date.",
      "Analyze trade-off negotiation using inspectable evidence.",
      "Design active listening balancing value and risk.",
      "Evaluate change management in a real product context.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: القائد يزيل عوائق ويطور الناس ويوضح غرضًا، لا يحتكر قرارات الفريق. مثال عملي: serve and clarify. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "في العمل اليومي يظهر ذلك عندما اختلاف حول أفكار وأدلة مبكرًا يمنع قرارات ضعيفة وخلافًا شخصيًا متأخرًا. مثال عملي: disagree and commit. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: عرض خيارات نطاق وتاريخ وجودة وسعة بآثارها بدل رفض أو قبول أعمى. مثال عملي: options with costs. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: فهم مصالح الطرف الآخر وقيوده قبل الرد، وتلخيص للتحقق من الفهم. مثال عملي: interests not positions. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Leader removes impediments, develops people, clarifies purpose, does not monopolize team decisions. Practical example: serve and clarify. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "In daily work this appears when Early disagreement about ideas and evidence prevents weak decisions and late personal conflict. Practical example: disagree and commit. Its value appears when waiting, risk, or rework visibly falls.",
      "The professional decision here rests on observable evidence, not taste: Presenting scope, date, quality, capacity options with impacts instead of blind refusal or acceptance. Practical example: options with costs. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Understanding other party interests and constraints before replying, summarizing to verify understanding. Practical example: interests not positions. The real test is its effect on a decision or outcome, not activity around it.",
    ],
    sections: [
      {
        title: {
          ar: "قيادة خادمة واضحة (Clear Servant Leadership)",
          en: "Clear Servant Leadership",
        },
        paragraphs: {
          ar: [
            "القائد يزيل عوائق ويطور الناس ويوضح غرضًا، لا يحتكر قرارات الفريق. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: serve and clarify.",
            "اختلاف حول أفكار وأدلة مبكرًا يمنع قرارات ضعيفة وخلافًا شخصيًا متأخرًا. حوّل الخلاف الصحي (Healthy Conflict) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: disagree and commit.",
          ],
          en: [
            "Leader removes impediments, develops people, clarifies purpose, does not monopolize team decisions. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: serve and clarify.",
            "Early disagreement about ideas and evidence prevents weak decisions and late personal conflict. Turn healthy conflict into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: disagree and commit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Trade-off options with explicit cost\noptions = {'core now':'date kept, reports later','all scope':'+3 weeks','add team':'cost + coordination'}\nfor name, impact in options.items(): print(name, '->', impact)",
          explanation: {
            ar: "خيارات مقايضة بدل وعد مستحيل.",
            en: "Trade-off options instead of impossible promise.",
          },
          expectedOutput: "core now -> date kept, reports later\nall scope -> +3 weeks\nadd team -> cost + coordination",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: كيف نقود خلافًا؟ (How to Lead Conflict?)",
            en: "Decision guide: How to Lead Conflict?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "طلب مستحيل بتاريخ ثابت",
                "خيارات مقايضة بأثر واضح",
                "لا وعد كاذب",
              ],
              cellsEn: [
                "Impossible request fixed date",
                "Trade-off options with clear impact",
                "No false promise",
              ],
            },
            {
              cellsAr: [
                "خلاف تقني محتدم",
                "أدلة وتجربة صغيرة وقرار مالك",
                "الفكرة لا الشخص",
              ],
              cellsEn: [
                "Heated technical conflict",
                "Evidence, small experiment, decision owner",
                "Idea not person",
              ],
            },
            {
              cellsAr: [
                "تغيير عملية يقاوم",
                "شارك متأثرين وجرّب وادعم",
                "التبني لا يفرض",
              ],
              cellsEn: [
                "Process change resisted",
                "Involve affected, pilot, support",
                "Adoption not imposed",
              ],
            },
            {
              cellsAr: [
                "أداء فردي ضعيف",
                "تغذية محددة ودعم وخطة ومتابعة",
                "وضوح ورحمة معًا",
              ],
              cellsEn: [
                "Weak individual performance",
                "Specific feedback, support, plan, follow-up",
                "Clarity and compassion together",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: قيادة خادمة بلا حسم (Mistake: Servant Leadership Without Decisiveness)",
            en: "Mistake: Servant Leadership Without Decisiveness",
          },
          body: {
            ar: "الخدمة لا تلغي وضوح قرار وحدود.",
            en: "Service does not abolish clear decisions and boundaries.",
          },
        },
      },
      {
        title: {
          ar: "خلاف صحي وتفاوض (Healthy Conflict and Negotiation)",
          en: "Healthy Conflict and Negotiation",
        },
        paragraphs: {
          ar: [
            "عرض خيارات نطاق وتاريخ وجودة وسعة بآثارها بدل رفض أو قبول أعمى. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: options with costs.",
            "فهم مصالح الطرف الآخر وقيوده قبل الرد، وتلخيص للتحقق من الفهم. حوّل الاستماع النشط (Active Listening) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: interests not positions.",
          ],
          en: [
            "Presenting scope, date, quality, capacity options with impacts instead of blind refusal or acceptance. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: options with costs.",
            "Understanding other party interests and constraints before replying, summarizing to verify understanding. Turn active listening into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: interests not positions.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Leadership and Negotiation Record\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Trade-Off Negotiation: \n- Active Listening: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Leadership and Negotiation Record",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: تجنب كل خلاف (Mistake: Avoiding All Conflict)",
            en: "Mistake: Avoiding All Conflict",
          },
          body: {
            ar: "الخلاف المكبوت يعود سياسة ومفاجآت.",
            en: "Suppressed conflict returns as politics and surprises.",
          },
        },
      },
      {
        title: {
          ar: "تغيير يتبناه الناس (Change People Adopt)",
          en: "Change People Adopt",
        },
        paragraphs: {
          ar: [
            "مساعدة الناس على انتقال سلوكي بتواصل ومشاركة وتدريب ودعم، لا إعلان فقط. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: adoption curve.",
            "ملاحظة سلوك وأثر وطلب محدد في وقت قريب، بلا أحكام شخصية. حوّل التغذية الراجعة (Feedback) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: SBI feedback.",
          ],
          en: [
            "Helping people through behavior transition with communication, participation, training, support, not announcement only. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: adoption curve.",
            "Behavior, impact, specific request soon after event, without personal judgments. Turn feedback into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: SBI feedback.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Servant Leadership', 'Healthy Conflict', 'Trade-Off Negotiation', 'Active Listening', 'Change Management', 'Feedback']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Servant Leadership - attach evidence\n[ ] Healthy Conflict - attach evidence\n[ ] Trade-Off Negotiation - attach evidence\n[ ] Active Listening - attach evidence\n[ ] Change Management - attach evidence\n[ ] Feedback - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: تغيير بإعلان بريدي (Mistake: Change by Email Announcement)",
            en: "Mistake: Change by Email Announcement",
          },
          body: {
            ar: "الناس يحتاجون سببًا ومشاركة وتدريبًا ودعمًا.",
            en: "People need reason, participation, training, support.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيادة خادمة بلا حسم (Mistake: Servant Leadership Without Decisiveness)",
          en: "Mistake: Servant Leadership Without Decisiveness",
        },
        body: {
          ar: "الخدمة لا تلغي وضوح قرار وحدود.",
          en: "Service does not abolish clear decisions and boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجنب كل خلاف (Mistake: Avoiding All Conflict)",
          en: "Mistake: Avoiding All Conflict",
        },
        body: {
          ar: "الخلاف المكبوت يعود سياسة ومفاجآت.",
          en: "Suppressed conflict returns as politics and surprises.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: تغيير بإعلان بريدي (Mistake: Change by Email Announcement)",
          en: "Mistake: Change by Email Announcement",
        },
        body: {
          ar: "الناس يحتاجون سببًا ومشاركة وتدريبًا ودعمًا.",
          en: "People need reason, participation, training, support.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تفاوض مقايضة (Exercise: Trade-Off Negotiation)",
          en: "Exercise: Trade-Off Negotiation",
        },
        prompt: {
          ar: "اكتب ردًا على طلب ميزة عاجلة بثلاثة خيارات وآثار.",
          en: "Reply to urgent feature request with three options and impacts.",
        },
        requirements: {
          ar: ["توصية واضحة.", "ما سيخرج من نطاق."],
          en: ["Clear recommendation.", "What leaves scope."],
        },
        hint: {
          ar: "لا تقل لا فقط.",
          en: "Do not only say no.",
        },
        solution: {
          language: "markdown",
          code: "# Options\nA: core now, reports later (date kept)\nB: all scope, +3 weeks\nC: add team, cost + coordination risk\nRecommendation: A",
          explanation: {
            ar: "الخيارات تحول ضغطًا لقرار.",
            en: "Options turn pressure into decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تغذية راجعة SBI (Exercise: SBI Feedback)",
          en: "Exercise: SBI Feedback",
        },
        prompt: {
          ar: "اكتب تغذية راجعة بموقف وسلوك وأثر وطلب.",
          en: "Write feedback with situation, behavior, impact, request.",
        },
        requirements: {
          ar: ["سلوك قابل للملاحظة.", "طلب مستقبلي محدد."],
          en: ["Observable behavior.", "Specific future request."],
        },
        hint: {
          ar: "افصل شخصًا عن سلوك.",
          en: "Separate person from behavior.",
        },
        solution: {
          language: "markdown",
          code: "In review (S), interrupting twice (B) stopped risks surfacing (I).\nRequest: let speaker finish, then challenge idea.",
          explanation: {
            ar: "التغذية المحددة قابلة للتنفيذ.",
            en: "Specific feedback is actionable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القيادة الخادمة (Servant Leadership): القائد يزيل عوائق ويطور الناس ويوضح غرضًا، لا يحتكر قرارات الفريق.",
      "الخلاف الصحي (Healthy Conflict): اختلاف حول أفكار وأدلة مبكرًا يمنع قرارات ضعيفة وخلافًا شخصيًا متأخرًا.",
      "التفاوض على المقايضة (Trade-Off Negotiation): عرض خيارات نطاق وتاريخ وجودة وسعة بآثارها بدل رفض أو قبول أعمى.",
      "الاستماع النشط (Active Listening): فهم مصالح الطرف الآخر وقيوده قبل الرد، وتلخيص للتحقق من الفهم.",
      "إدارة التغيير (Change Management): مساعدة الناس على انتقال سلوكي بتواصل ومشاركة وتدريب ودعم، لا إعلان فقط.",
    ],
    takeawaysEn: [
      "Servant Leadership: Leader removes impediments, develops people, clarifies purpose, does not monopolize team decisions.",
      "Healthy Conflict: Early disagreement about ideas and evidence prevents weak decisions and late personal conflict.",
      "Trade-Off Negotiation: Presenting scope, date, quality, capacity options with impacts instead of blind refusal or acceptance.",
      "Active Listening: Understanding other party interests and constraints before replying, summarizing to verify understanding.",
      "Change Management: Helping people through behavior transition with communication, participation, training, support, not announcement only.",
    ],
    glossary: [
      {
        term: "القيادة الخادمة (Servant Leadership)",
        definition: {
          ar: "القائد يزيل عوائق ويطور الناس ويوضح غرضًا، لا يحتكر قرارات الفريق.",
          en: "Leader removes impediments, develops people, clarifies purpose, does not monopolize team decisions.",
        },
      },
      {
        term: "الخلاف الصحي (Healthy Conflict)",
        definition: {
          ar: "اختلاف حول أفكار وأدلة مبكرًا يمنع قرارات ضعيفة وخلافًا شخصيًا متأخرًا.",
          en: "Early disagreement about ideas and evidence prevents weak decisions and late personal conflict.",
        },
      },
      {
        term: "التفاوض على المقايضة (Trade-Off Negotiation)",
        definition: {
          ar: "عرض خيارات نطاق وتاريخ وجودة وسعة بآثارها بدل رفض أو قبول أعمى.",
          en: "Presenting scope, date, quality, capacity options with impacts instead of blind refusal or acceptance.",
        },
      },
      {
        term: "الاستماع النشط (Active Listening)",
        definition: {
          ar: "فهم مصالح الطرف الآخر وقيوده قبل الرد، وتلخيص للتحقق من الفهم.",
          en: "Understanding other party interests and constraints before replying, summarizing to verify understanding.",
        },
      },
      {
        term: "إدارة التغيير (Change Management)",
        definition: {
          ar: "مساعدة الناس على انتقال سلوكي بتواصل ومشاركة وتدريب ودعم، لا إعلان فقط.",
          en: "Helping people through behavior transition with communication, participation, training, support, not announcement only.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Trade-off options with explicit cost\noptions = {'core now':'date kept, reports later','all scope':'+3 weeks','add team':'cost + coordination'}\nfor name, impact in options.items(): print(name, '->', impact)",
    quiz: [
      {
        questionAr: "مدير يطلب كل النطاق بنفس التاريخ والجودة. الرد؟",
        questionEn: "Manager wants all scope same date quality. Reply?",
        optionsAr: [
          "وعد ثم أمل",
          "خيارات مقايضة بآثار وتوصية",
          "خفض جودة سرًا",
          "رفض غاضب",
        ],
        optionsEn: [
          "Promise then hope",
          "Trade-off options with impacts and recommendation",
          "Secretly cut quality",
          "Angry refusal",
        ],
        answer: 1,
        explanationAr: "التفاوض يعرض كلفة القرار.",
        explanationEn: "Negotiation shows decision cost.",
      },
      {
        questionAr: "خلاف حول معمارية. قيادة صحية؟",
        questionEn: "Architecture conflict. Healthy leadership?",
        optionsAr: [
          "إسكات الأصغر",
          "تصويت شعبي فقط",
          "أدلة وتجربة ومالك قرار وموعد",
          "تأجيل بلا نهاية",
        ],
        optionsEn: [
          "Silence junior",
          "Popularity vote only",
          "Evidence, experiment, decision owner, date",
          "Endless delay",
        ],
        answer: 2,
        explanationAr: "الخلاف حول فكرة يدار بدليل.",
        explanationEn: "Idea conflict managed with evidence.",
      },
      {
        questionAr: "تغيير أداة يقاومه فريق. بداية أفضل؟",
        questionEn: "Team resists tool change. Better start?",
        optionsAr: [
          "فرض فوري وعقاب",
          "إعلان بريدي فقط",
          "إخفاء التغيير",
          "مشاركة وتجربة صغيرة وتدريب ودعم",
        ],
        optionsEn: [
          "Immediate impose and punish",
          "Email announcement only",
          "Hide change",
          "Participation, small pilot, training, support",
        ],
        answer: 3,
        explanationAr: "التبني سلوك يحتاج دعمًا.",
        explanationEn: "Adoption is behavior needing support.",
      },
      {
        questionAr: "تغذية راجعة جيدة؟",
        questionEn: "Good feedback?",
        optionsAr: [
          "سلوك محدد وأثر وطلب مستقبلي",
          "أنت مهمل دائمًا",
          "الجميع غاضب",
          "كن أفضل",
        ],
        optionsEn: [
          "Specific behavior, impact, future request",
          "You are always careless",
          "Everyone angry",
          "Be better",
        ],
        answer: 0,
        explanationAr: "التحديد يمنع الدفاعية.",
        explanationEn: "Specificity prevents defensiveness.",
      },
    ],
  },
  {
    slug: "portfolio-remote-ai-delivery",
    titleAr:
      "المحفظة والعمل عن بعد والتسليم بمساعدة الذكاء الاصطناعي (Portfolio, Remote Work, and AI-Assisted Delivery)",
    titleEn: "Portfolio, Remote Work, and AI-Assisted Delivery",
    summaryAr:
      "نوازن محفظة مشاريع وقدرة تنظيمية، ونصمم تعاونًا غير متزامن عبر مناطق زمنية، ونستخدم الذكاء الاصطناعي بمسؤولية ومراجعة وخصوصية.",
    summaryEn:
      "Balance project portfolio and organizational capacity, design asynchronous collaboration across time zones, and use AI responsibly with review and privacy.",
    duration: "90 دقيقة",
    source: "https://www.atlassian.com/agile/project-management",
    prerequisitesAr: [
      "الدرس السابق: القيادة والخلاف والتفاوض والتغيير (Leadership, Conflict, Negotiation, and Change).",
      "أولويات ومقاييس وقيادة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Leadership, Conflict, Negotiation, and Change.",
      "Priorities, metrics, leadership.",
    ],
    objectivesAr: [
      "شرح إدارة المحفظة (Portfolio Management) قبل الالتزام بنطاق أو تاريخ.",
      "تطبيق حد العمل التنظيمي (Organizational WIP Limit) باستخدام دليل قابل للفحص.",
      "تحليل التعاون غير المتزامن (Asynchronous Collaboration) مع موازنة القيمة والمخاطر.",
      "تصميم ساعات تداخل (Overlap Hours) في سياق منتج حقيقي.",
      "تقييم مساعد ذكاء اصطناعي (AI Assistant) عند اتخاذ قرار فريق.",
    ],
    objectivesEn: [
      "Explain portfolio management before committing scope or date.",
      "Apply organizational wip limit using inspectable evidence.",
      "Analyze asynchronous collaboration balancing value and risk.",
      "Design overlap hours in a real product context.",
      "Evaluate ai assistant when making a team decision.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: اختيار وموازنة مشاريع ومنتجات بحسب استراتيجية وقدرة ومخاطر، لا قبول كل طلب. مثال عملي: stop starting. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "في العمل اليومي يظهر ذلك عندما سقف مبادرات جارية يحمي تركيز فرق وإنهاء قيمة بدل بدء كل شيء. مثال عملي: max 5 initiatives. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: قرارات ووثائق وتسجيلات تسمح بالتقدم دون اجتماع دائم عبر مناطق زمنية. مثال عملي: write it down. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: وقت مشترك محدود للقرارات الحية والخلاف، يحمى من اجتماعات روتينية. مثال عملي: 2h overlap. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Selecting and balancing projects/products by strategy, capacity, risk, not accepting every request. Practical example: stop starting. Its value appears when waiting, risk, or rework visibly falls.",
      "In daily work this appears when Cap on active initiatives protecting team focus and finishing value instead of starting everything. Practical example: max 5 initiatives. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "The professional decision here rests on observable evidence, not taste: Decisions, documents, recordings allowing progress without constant meetings across time zones. Practical example: write it down. The real test is its effect on a decision or outcome, not activity around it.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Limited shared time for live decisions and conflict, protected from routine meetings. Practical example: 2h overlap. If team behavior or user experience does not change, the concept has not entered the work yet.",
    ],
    sections: [
      {
        title: {
          ar: "محفظة وقدرة (Portfolio and Capacity)",
          en: "Portfolio and Capacity",
        },
        paragraphs: {
          ar: [
            "اختيار وموازنة مشاريع ومنتجات بحسب استراتيجية وقدرة ومخاطر، لا قبول كل طلب. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: stop starting.",
            "سقف مبادرات جارية يحمي تركيز فرق وإنهاء قيمة بدل بدء كل شيء. حوّل حد العمل التنظيمي (Organizational WIP Limit) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: max 5 initiatives.",
          ],
          en: [
            "Selecting and balancing projects/products by strategy, capacity, risk, not accepting every request. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: stop starting.",
            "Cap on active initiatives protecting team focus and finishing value instead of starting everything. Turn organizational wip limit into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: max 5 initiatives.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Portfolio WIP limit\ninitiatives = ['checkout','mobile','ai search','reports','migration','loyalty']\nlimit = 4\nprint('active:', initiatives[:limit])\nprint('deferred:', initiatives[limit:])",
          explanation: {
            ar: "حد مبادرات يحمي إنهاء القيمة.",
            en: "Initiative limit protects finishing value.",
          },
          expectedOutput:
            "active: ['checkout', 'mobile', 'ai search', 'reports']\ndeferred: ['migration', 'loyalty']",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: كم مشروعًا نبدأ؟ (How Many Projects to Start?)",
            en: "Decision guide: How Many Projects to Start?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "مبادرات كثيرة ولا إنهاء",
                "حد محفظة وإيقاف أو تأجيل",
                "البدء ليس قيمة",
              ],
              cellsEn: [
                "Many initiatives, no finishing",
                "Portfolio limit, stop or defer",
                "Starting is not value",
              ],
            },
            {
              cellsAr: [
                "فريق عبر قارات",
                "غير متزامن وتداخل للقرار فقط",
                "الاجتماع ليس تقدمًا",
              ],
              cellsEn: [
                "Team across continents",
                "Async, overlap for decisions only",
                "Meeting is not progress",
              ],
            },
            {
              cellsAr: [
                "كود مولد بالذكاء",
                "مراجعة واختبار وأمن كأي كود",
                "المسؤولية بشرية",
              ],
              cellsEn: [
                "AI-generated code",
                "Review, test, security like any code",
                "Accountability is human",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة في موجه",
                "منع أو إخفاء وسياسة معتمدة",
                "الخصوصية قبل السرعة",
              ],
              cellsEn: [
                "Sensitive data in prompt",
                "Ban or redact, approved policy",
                "Privacy before speed",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: كل مشروع أولوية قصوى (Mistake: Every Project Top Priority)",
            en: "Mistake: Every Project Top Priority",
          },
          body: {
            ar: "إذا كان كل شيء أولوية فلا أولوية.",
            en: "If everything is priority, nothing is.",
          },
        },
      },
      {
        title: {
          ar: "تعاون غير متزامن (Asynchronous Collaboration)",
          en: "Asynchronous Collaboration",
        },
        paragraphs: {
          ar: [
            "قرارات ووثائق وتسجيلات تسمح بالتقدم دون اجتماع دائم عبر مناطق زمنية. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: write it down.",
            "وقت مشترك محدود للقرارات الحية والخلاف، يحمى من اجتماعات روتينية. حوّل ساعات تداخل (Overlap Hours) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 2h overlap.",
          ],
          en: [
            "Decisions, documents, recordings allowing progress without constant meetings across time zones. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: write it down.",
            "Limited shared time for live decisions and conflict, protected from routine meetings. Turn overlap hours into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 2h overlap.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Portfolio and Remote AI Working Agreement\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Asynchronous Collaboration: \n- Overlap Hours: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Portfolio and Remote AI Working Agreement",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: اجتماعات تعوض غموض كتابة (Mistake: Meetings Compensate Vague Writing)",
            en: "Mistake: Meetings Compensate Vague Writing",
          },
          body: {
            ar: "الكتابة الواضحة تقلل اجتماعات وتحفظ قرارًا.",
            en: "Clear writing reduces meetings and preserves decisions.",
          },
        },
      },
      {
        title: {
          ar: "ذكاء اصطناعي مسؤول (Responsible AI)",
          en: "Responsible AI",
        },
        paragraphs: {
          ar: [
            "أداة لتوليد مسودات وتلخيص واختبارات وكود، تحتاج مراجعة بشرية وسياقًا وحدود خصوصية. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: draft + review.",
            "سياسات بيانات وأمن وحقوق ومسؤولية وتحقق من مخرجات قبل اعتمادها في منتج. حوّل حوكمة الذكاء الاصطناعي (AI Governance) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: no secrets in prompts.",
          ],
          en: [
            "Tool for drafts, summaries, tests, code, needing human review, context, privacy boundaries. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: draft + review.",
            "Data, security, rights, accountability, output verification policies before product adoption. Turn ai governance into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: no secrets in prompts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Portfolio Management', 'Organizational WIP Limit', 'Asynchronous Collaboration', 'Overlap Hours', 'AI Assistant', 'AI Governance']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Portfolio Management - attach evidence\n[ ] Organizational WIP Limit - attach evidence\n[ ] Asynchronous Collaboration - attach evidence\n[ ] Overlap Hours - attach evidence\n[ ] AI Assistant - attach evidence\n[ ] AI Governance - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: ثقة عمياء بمخرجات ذكاء (Mistake: Blind Trust in AI Output)",
            en: "Mistake: Blind Trust in AI Output",
          },
          body: {
            ar: "المخرجات قد تخطئ بثقة؛ تحقق واختبر وراجع.",
            en: "Output can err confidently; verify, test, review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل مشروع أولوية قصوى (Mistake: Every Project Top Priority)",
          en: "Mistake: Every Project Top Priority",
        },
        body: {
          ar: "إذا كان كل شيء أولوية فلا أولوية.",
          en: "If everything is priority, nothing is.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اجتماعات تعوض غموض كتابة (Mistake: Meetings Compensate Vague Writing)",
          en: "Mistake: Meetings Compensate Vague Writing",
        },
        body: {
          ar: "الكتابة الواضحة تقلل اجتماعات وتحفظ قرارًا.",
          en: "Clear writing reduces meetings and preserves decisions.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: ثقة عمياء بمخرجات ذكاء (Mistake: Blind Trust in AI Output)",
          en: "Mistake: Blind Trust in AI Output",
        },
        body: {
          ar: "المخرجات قد تخطئ بثقة؛ تحقق واختبر وراجع.",
          en: "Output can err confidently; verify, test, review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حد محفظة (Exercise: Portfolio Limit)",
          en: "Exercise: Portfolio Limit",
        },
        prompt: {
          ar: "رتّب ثماني مبادرات واختر خمسًا جارية مع إيقاف ثلاث.",
          en: "Rank eight initiatives, choose five active, stop three.",
        },
        requirements: {
          ar: ["معيار استراتيجي وقدرة.", "قرار إيقاف صريح."],
          en: ["Strategy and capacity criteria.", "Explicit stop decision."],
        },
        hint: {
          ar: "ابدأ الإنهاء لا البدء.",
          en: "Start finishing, not starting.",
        },
        solution: {
          language: "python",
          code: "initiatives=['checkout','mobile','ai search','reports','migration','loyalty','chat','ads']\nprint('active',initiatives[:5])\nprint('deferred',initiatives[5:])",
          explanation: {
            ar: "حد المحفظة يحمي التركيز.",
            en: "Portfolio limit protects focus.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة ذكاء اصطناعي (Exercise: AI Policy)",
          en: "Exercise: AI Policy",
        },
        prompt: {
          ar: "اكتب سياسة فريق لاستخدام ذكاء اصطناعي في كود ووثائق.",
          en: "Write team AI policy for code and documents.",
        },
        requirements: {
          ar: ["بيانات ممنوعة.", "مراجعة واختبار إلزاميان."],
          en: ["Forbidden data.", "Mandatory review and tests."],
        },
        hint: {
          ar: "المسؤولية لا تفوض لنموذج.",
          en: "Accountability not delegated to model.",
        },
        solution: {
          language: "markdown",
          code: "# AI policy\n- No secrets or personal data in prompts\n- Human review + tests for generated code\n- Cite sources; verify facts",
          explanation: {
            ar: "السياسة تسمح بسرعة آمنة.",
            en: "Policy enables safe speed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إدارة المحفظة (Portfolio Management): اختيار وموازنة مشاريع ومنتجات بحسب استراتيجية وقدرة ومخاطر، لا قبول كل طلب.",
      "حد العمل التنظيمي (Organizational WIP Limit): سقف مبادرات جارية يحمي تركيز فرق وإنهاء قيمة بدل بدء كل شيء.",
      "التعاون غير المتزامن (Asynchronous Collaboration): قرارات ووثائق وتسجيلات تسمح بالتقدم دون اجتماع دائم عبر مناطق زمنية.",
      "ساعات تداخل (Overlap Hours): وقت مشترك محدود للقرارات الحية والخلاف، يحمى من اجتماعات روتينية.",
      "مساعد ذكاء اصطناعي (AI Assistant): أداة لتوليد مسودات وتلخيص واختبارات وكود، تحتاج مراجعة بشرية وسياقًا وحدود خصوصية.",
    ],
    takeawaysEn: [
      "Portfolio Management: Selecting and balancing projects/products by strategy, capacity, risk, not accepting every request.",
      "Organizational WIP Limit: Cap on active initiatives protecting team focus and finishing value instead of starting everything.",
      "Asynchronous Collaboration: Decisions, documents, recordings allowing progress without constant meetings across time zones.",
      "Overlap Hours: Limited shared time for live decisions and conflict, protected from routine meetings.",
      "AI Assistant: Tool for drafts, summaries, tests, code, needing human review, context, privacy boundaries.",
    ],
    glossary: [
      {
        term: "إدارة المحفظة (Portfolio Management)",
        definition: {
          ar: "اختيار وموازنة مشاريع ومنتجات بحسب استراتيجية وقدرة ومخاطر، لا قبول كل طلب.",
          en: "Selecting and balancing projects/products by strategy, capacity, risk, not accepting every request.",
        },
      },
      {
        term: "حد العمل التنظيمي (Organizational WIP Limit)",
        definition: {
          ar: "سقف مبادرات جارية يحمي تركيز فرق وإنهاء قيمة بدل بدء كل شيء.",
          en: "Cap on active initiatives protecting team focus and finishing value instead of starting everything.",
        },
      },
      {
        term: "التعاون غير المتزامن (Asynchronous Collaboration)",
        definition: {
          ar: "قرارات ووثائق وتسجيلات تسمح بالتقدم دون اجتماع دائم عبر مناطق زمنية.",
          en: "Decisions, documents, recordings allowing progress without constant meetings across time zones.",
        },
      },
      {
        term: "ساعات تداخل (Overlap Hours)",
        definition: {
          ar: "وقت مشترك محدود للقرارات الحية والخلاف، يحمى من اجتماعات روتينية.",
          en: "Limited shared time for live decisions and conflict, protected from routine meetings.",
        },
      },
      {
        term: "مساعد ذكاء اصطناعي (AI Assistant)",
        definition: {
          ar: "أداة لتوليد مسودات وتلخيص واختبارات وكود، تحتاج مراجعة بشرية وسياقًا وحدود خصوصية.",
          en: "Tool for drafts, summaries, tests, code, needing human review, context, privacy boundaries.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Portfolio WIP limit\ninitiatives = ['checkout','mobile','ai search','reports','migration','loyalty']\nlimit = 4\nprint('active:', initiatives[:limit])\nprint('deferred:', initiatives[limit:])",
    quiz: [
      {
        questionAr: "عشر مبادرات وفرق مشتتة ولا إنهاء. الإصلاح؟",
        questionEn: "Ten initiatives, scattered teams, no finishing. Fix?",
        optionsAr: [
          "بدء مبادرة 11",
          "اجتماعات أكثر",
          "حد محفظة وتأجيل أو إيقاف صريح",
          "تقارير فردية",
        ],
        optionsEn: [
          "Start initiative 11",
          "More meetings",
          "Portfolio limit and explicit defer/stop",
          "Individual reports",
        ],
        answer: 2,
        explanationAr: "إنهاء أقل عددًا أسرع قيمة.",
        explanationEn: "Finishing fewer delivers value sooner.",
      },
      {
        questionAr: "فريق بلا تداخل زمني تقريبًا. تصميم عمل؟",
        questionEn: "Team with almost no time overlap. Work design?",
        optionsAr: [
          "اجتماع يومي منتصف ليل",
          "انتظار دائم",
          "لا توثيق",
          "قرارات مكتوبة غير متزامنة وتداخل نادر للخلاف",
        ],
        optionsEn: [
          "Daily midnight meeting",
          "Permanent waiting",
          "No documentation",
          "Async written decisions, rare overlap for conflict",
        ],
        answer: 3,
        explanationAr: "الكتابة تحمل التعاون.",
        explanationEn: "Writing carries collaboration.",
      },
      {
        questionAr: "ذكاء ولّد كود دفع. قبل دمج؟",
        questionEn: "AI generated payment code. Before merge?",
        optionsAr: [
          "مراجعة بشرية واختبار وأمن وخصوصية",
          "دمج لأنه سريع",
          "ثقة بالنموذج",
          "حذف اختبارات",
        ],
        optionsEn: [
          "Human review, tests, security, privacy",
          "Merge because fast",
          "Trust model",
          "Delete tests",
        ],
        answer: 0,
        explanationAr: "المسؤولية بشرية.",
        explanationEn: "Accountability human.",
      },
      {
        questionAr: "موجه يحتوي أسرار عميل. الحكم؟",
        questionEn: "Prompt contains client secrets. Verdict?",
        optionsAr: [
          "مقبول للسرعة",
          "منع وإخفاء وسياسة معتمدة",
          "إرسال ثم حذف",
          "مشاركة أوسع",
        ],
        optionsEn: [
          "Acceptable for speed",
          "Ban, redact, approved policy",
          "Send then delete",
          "Share wider",
        ],
        answer: 1,
        explanationAr: "الخصوصية قبل السرعة.",
        explanationEn: "Privacy before speed.",
      },
    ],
  },
  {
    slug: "capstone-agile-project-simulation",
    titleAr:
      "المشروع الختامي: محاكاة مشروع Agile كامل (Capstone: Full Agile Project Simulation)",
    titleEn: "Capstone: Full Agile Project Simulation",
    summaryAr:
      "مشروع ختامي يدير منتجًا من رؤية واكتشاف إلى أربعة سبرنتات وإطلاق تدريجي، بمحاكاة قرارات ومخاطر ومقاييس، وروبرك تقييم 100 نقطة بدليل لكل بند.",
    summaryEn:
      "Capstone managing a product from vision and discovery through four Sprints and progressive launch, simulating decisions, risks, metrics, with a 100-point rubric requiring evidence per item.",
    duration: "300 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: المحفظة والعمل عن بعد والتسليم بمساعدة الذكاء الاصطناعي (Portfolio, Remote Work, and AI-Assisted Delivery).",
      "إكمال دروس الكورس وبوابات وحداته.",
    ],
    prerequisitesEn: [
      "Previous lesson: Portfolio, Remote Work, and AI-Assisted Delivery.",
      "Complete course lessons and unit gates.",
    ],
    objectivesAr: [
      "شرح ميثاق منتج ختامي (Capstone Product Charter) باستخدام دليل قابل للفحص.",
      "تطبيق خطة أربعة سبرنتات (Four-Sprint Plan) مع موازنة القيمة والمخاطر.",
      "تحليل سجل قرارات ومخاطر (Decision and Risk Log) في سياق منتج حقيقي.",
      "تصميم لوحة مقاييس متوازنة (Balanced Metrics Board) عند اتخاذ قرار فريق.",
      "تقييم إطلاق تدريجي (Progressive Launch) قبل الالتزام بنطاق أو تاريخ.",
    ],
    objectivesEn: [
      "Explain capstone product charter using inspectable evidence.",
      "Apply four-sprint plan balancing value and risk.",
      "Analyze decision and risk log in a real product context.",
      "Design balanced metrics board when making a team decision.",
      "Evaluate progressive launch before committing scope or date.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: رؤية ومستخدم ونتيجة وحدود وافتراضات ومخاطر في صفحة واحدة توجه المشروع كله. مثال عملي: one-page charter. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "في العمل اليومي يظهر ذلك عندما هدف لكل سبرنت وزيادة عاملة ومراجعة وريترو، مع نطاق مرن وتاريخ تنبؤ احتمالي. مثال عملي: 4 sprint goals. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: قرارات ومقايضات ومخاطر واعتماديات بمالكين وأدلة، يظهر إدارة حقيقية لا سردًا. مثال عملي: RAID + decisions. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: DORA وتدفق ونتيجة منتج وصحة فريق بخط أساس وتفسير، لا رقم واحد. مثال عملي: balanced dashboard. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Vision, user, outcome, boundaries, assumptions, risks on one page guiding whole project. Practical example: one-page charter. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "In daily work this appears when Goal per Sprint, working increment, review, retro, flexible scope, probabilistic date forecast. Practical example: 4 sprint goals. The real test is its effect on a decision or outcome, not activity around it.",
      "The professional decision here rests on observable evidence, not taste: Decisions, trade-offs, risks, dependencies with owners and evidence, showing real management not narrative. Practical example: RAID + decisions. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: DORA, flow, product outcome, team health with baseline and interpretation, not one number. Practical example: balanced dashboard. Its value appears when waiting, risk, or rework visibly falls.",
    ],
    sections: [
      {
        title: {
          ar: "إطلاق منتج ورؤية واكتشاف (Product Launch Vision Discovery)",
          en: "Product Launch Vision Discovery",
        },
        paragraphs: {
          ar: [
            "رؤية ومستخدم ونتيجة وحدود وافتراضات ومخاطر في صفحة واحدة توجه المشروع كله. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: one-page charter.",
            "هدف لكل سبرنت وزيادة عاملة ومراجعة وريترو، مع نطاق مرن وتاريخ تنبؤ احتمالي. حوّل خطة أربعة سبرنتات (Four-Sprint Plan) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 4 sprint goals.",
          ],
          en: [
            "Vision, user, outcome, boundaries, assumptions, risks on one page guiding whole project. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: one-page charter.",
            "Goal per Sprint, working increment, review, retro, flexible scope, probabilistic date forecast. Turn four-sprint plan into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 4 sprint goals.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Capstone rubric: evidence required per item\nrubric = {\n 'vision_discovery': 15,\n 'backlog_stories': 15,\n 'sprints_delivery': 20,\n 'risk_stakeholders': 15,\n 'quality_security_metrics': 20,\n 'launch_presentation_reflection': 15,\n}\nassert sum(rubric.values()) == 100\nfor item, points in rubric.items(): print(item, points, 'pts - evidence required')\nprint('total: 100 points')",
          explanation: {
            ar: "روبرك موزع بمجموع 100 ودليل لكل بند.",
            en: "Distributed rubric totaling 100 with evidence per item.",
          },
          expectedOutput: "vision_discovery 15 pts - evidence required\nbacklog_stories 15 pts - evidence required\nsprints_delivery 20 pts - evidence required\nrisk_stakeholders 15 pts - evidence required\nquality_security_metrics 20 pts - evidence required\nlaunch_presentation_reflection 15 pts - evidence required\ntotal: 100 points",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: هل المشروع جاهز للإطلاق؟ (Is Project Ready to Launch?)",
            en: "Decision guide: Is Project Ready to Launch?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نتيجة غير مثبتة",
                "تجربة اكتشاف قبل بناء واسع",
                "الدليل قبل الالتزام",
              ],
              cellsEn: [
                "Outcome unproven",
                "Discovery experiment before broad build",
                "Evidence before commitment",
              ],
            },
            {
              cellsAr: [
                "سبرنت فشل هدفه",
                "فحص سبب وتكييف نطاق وخطة",
                "التعلم جزء التسليم",
              ],
              cellsEn: [
                "Sprint missed goal",
                "Inspect cause, adapt scope and plan",
                "Learning is delivery",
              ],
            },
            {
              cellsAr: [
                "مقياس جودة يتدهور",
                "إيقاف توسع وإصلاح قبل إطلاق",
                "السرعة بلا استقرار خطر",
              ],
              cellsEn: [
                "Quality metric worsening",
                "Stop expansion, fix before launch",
                "Speed without stability is risk",
              ],
            },
            {
              cellsAr: [
                "روبرك بلا دليل",
                "لا نقاط كاملة دون artefact أو قياس",
                "الدليل يصنع الصدق",
              ],
              cellsEn: [
                "Rubric without evidence",
                "No full points without artifact or measure",
                "Evidence creates honesty",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: مشروع ورقي بلا زيادة (Mistake: Paper Project Without Increment)",
            en: "Mistake: Paper Project Without Increment",
          },
          body: {
            ar: "المشروع يحتاج منتجًا أو نموذجًا عاملًا قابلًا للتجربة.",
            en: "Project needs working product or prototype that can be tried.",
          },
        },
      },
      {
        title: {
          ar: "أربعة سبرنتات وقرارات (Four Sprints and Decisions)",
          en: "Four Sprints and Decisions",
        },
        paragraphs: {
          ar: [
            "قرارات ومقايضات ومخاطر واعتماديات بمالكين وأدلة، يظهر إدارة حقيقية لا سردًا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: RAID + decisions.",
            "DORA وتدفق ونتيجة منتج وصحة فريق بخط أساس وتفسير، لا رقم واحد. حوّل لوحة مقاييس متوازنة (Balanced Metrics Board) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: balanced dashboard.",
          ],
          en: [
            "Decisions, trade-offs, risks, dependencies with owners and evidence, showing real management not narrative. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: RAID + decisions.",
            "DORA, flow, product outcome, team health with baseline and interpretation, not one number. Turn balanced metrics board into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: balanced dashboard.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Capstone Agile Project Portfolio\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Decision and Risk Log: \n- Balanced Metrics Board: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Capstone Agile Project Portfolio",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: خطة مثالية بلا مفاجآت (Mistake: Perfect Plan Without Surprises)",
            en: "Mistake: Perfect Plan Without Surprises",
          },
          body: {
            ar: "المحاكاة يجب أن تتضمن عائقًا وتغييرًا ومقايضة حقيقية.",
            en: "Simulation must include impediment, change, real trade-off.",
          },
        },
      },
      {
        title: {
          ar: "إطلاق وروبرك 100 (Launch and 100-Point Rubric)",
          en: "Launch and 100-Point Rubric",
        },
        paragraphs: {
          ar: [
            "علم ميزة ونسب مستخدمين ومراقبة ومعايير إيقاف وتراجع ودعم جاهز. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: 1% to 100%.",
            "توزيع: رؤية واكتشاف 15، قائمة وقصص 15، سبرنتات وتسليم 20، مخاطر وأصحاب مصلحة 15، جودة وأمن ومقاييس 20، إطلاق وعرض وتأمل 15. حوّل روبرك 100 نقطة (100-Point Rubric) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 15+15+20+15+20+15=100.",
          ],
          en: [
            "Feature flag, user percentages, monitoring, stop criteria, rollback, ready support. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: 1% to 100%.",
            "Distribution: vision/discovery 15, backlog/stories 15, sprints/delivery 20, risk/stakeholders 15, quality/security/metrics 20, launch/presentation/reflection 15. Turn 100-point rubric into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 15+15+20+15+20+15=100.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Capstone Product Charter', 'Four-Sprint Plan', 'Decision and Risk Log', 'Balanced Metrics Board', 'Progressive Launch', '100-Point Rubric']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Capstone Product Charter - attach evidence\n[ ] Four-Sprint Plan - attach evidence\n[ ] Decision and Risk Log - attach evidence\n[ ] Balanced Metrics Board - attach evidence\n[ ] Progressive Launch - attach evidence\n[ ] 100-Point Rubric - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: تقييم ذاتي متضخم (Mistake: Inflated Self-Assessment)",
            en: "Mistake: Inflated Self-Assessment",
          },
          body: {
            ar: "كل بند روبرك يحتاج دليلًا وحدًا لأضعف بندين.",
            en: "Every rubric item needs evidence and weakest-two plan.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع ورقي بلا زيادة (Mistake: Paper Project Without Increment)",
          en: "Mistake: Paper Project Without Increment",
        },
        body: {
          ar: "المشروع يحتاج منتجًا أو نموذجًا عاملًا قابلًا للتجربة.",
          en: "Project needs working product or prototype that can be tried.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة مثالية بلا مفاجآت (Mistake: Perfect Plan Without Surprises)",
          en: "Mistake: Perfect Plan Without Surprises",
        },
        body: {
          ar: "المحاكاة يجب أن تتضمن عائقًا وتغييرًا ومقايضة حقيقية.",
          en: "Simulation must include impediment, change, real trade-off.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: تقييم ذاتي متضخم (Mistake: Inflated Self-Assessment)",
          en: "Mistake: Inflated Self-Assessment",
        },
        body: {
          ar: "كل بند روبرك يحتاج دليلًا وحدًا لأضعف بندين.",
          en: "Every rubric item needs evidence and weakest-two plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفذ المشروع الختامي (Exercise: Execute Capstone)",
          en: "Exercise: Execute Capstone",
        },
        prompt: {
          ar: "ابنِ منتجًا صغيرًا أو نموذجًا عاملًا عبر أربعة سبرنتات موثقة.",
          en: "Build small product or working prototype through four documented Sprints.",
        },
        requirements: {
          ar: [
            "رؤية واكتشاف وقائمة مرتبة.",
            "زيادة ومراجعة وريترو لكل سبرنت.",
            "مقاييس ومخاطر وإطلاق تدريجي.",
          ],
          en: [
            "Vision, discovery, ordered backlog.",
            "Increment, review, retro per Sprint.",
            "Metrics, risks, progressive launch.",
          ],
        },
        hint: {
          ar: "اختر منتجًا ضيقًا ذا مستخدم واضح.",
          en: "Choose narrow product with clear user.",
        },
        solution: {
          language: "markdown",
          code: "# Capstone\nVision + outcome\nDiscovery evidence\nBacklog + stories\nSprint 1-4 goals/increments/reviews/retros\nMetrics + RAID + launch plan\nRubric evidence",
          explanation: {
            ar: "المشروع يجمع الكورس كله بدليل.",
            en: "Capstone gathers whole course with evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم بروبرك 100 (Exercise: Assess With 100 Rubric)",
          en: "Exercise: Assess With 100 Rubric",
        },
        prompt: {
          ar: "قيّم مشروعك بروبرك 100 بدليل لكل بند وخطة لأضعف بندين.",
          en: "Assess project with 100 rubric, evidence per item, weakest-two plan.",
        },
        requirements: {
          ar: ["مجموع 100 بالضبط.", "دليل لكل درجة."],
          en: ["Total exactly 100.", "Evidence per score."],
        },
        hint: {
          ar: "كن قاسيًا بصدق لا مجاملًا.",
          en: "Be honestly strict, not flattering.",
        },
        solution: {
          language: "python",
          code: "rubric={'vision_discovery':(15,13),'backlog_stories':(15,12),'sprints_delivery':(20,17),'risk_stakeholders':(15,12),'quality_metrics':(20,16),'launch_reflection':(15,13)}\nprint('total',sum(got for _,got in rubric.values()),'/100')\nfor k,(full,got) in rubric.items(): print(k,got,'/',full)",
          explanation: {
            ar: "الروبرك خريطة نمو لا رقم تجميلي.",
            en: "Rubric is growth map, not cosmetic number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ميثاق منتج ختامي (Capstone Product Charter): رؤية ومستخدم ونتيجة وحدود وافتراضات ومخاطر في صفحة واحدة توجه المشروع كله.",
      "خطة أربعة سبرنتات (Four-Sprint Plan): هدف لكل سبرنت وزيادة عاملة ومراجعة وريترو، مع نطاق مرن وتاريخ تنبؤ احتمالي.",
      "سجل قرارات ومخاطر (Decision and Risk Log): قرارات ومقايضات ومخاطر واعتماديات بمالكين وأدلة، يظهر إدارة حقيقية لا سردًا.",
      "لوحة مقاييس متوازنة (Balanced Metrics Board): DORA وتدفق ونتيجة منتج وصحة فريق بخط أساس وتفسير، لا رقم واحد.",
      "إطلاق تدريجي (Progressive Launch): علم ميزة ونسب مستخدمين ومراقبة ومعايير إيقاف وتراجع ودعم جاهز.",
    ],
    takeawaysEn: [
      "Capstone Product Charter: Vision, user, outcome, boundaries, assumptions, risks on one page guiding whole project.",
      "Four-Sprint Plan: Goal per Sprint, working increment, review, retro, flexible scope, probabilistic date forecast.",
      "Decision and Risk Log: Decisions, trade-offs, risks, dependencies with owners and evidence, showing real management not narrative.",
      "Balanced Metrics Board: DORA, flow, product outcome, team health with baseline and interpretation, not one number.",
      "Progressive Launch: Feature flag, user percentages, monitoring, stop criteria, rollback, ready support.",
    ],
    glossary: [
      {
        term: "ميثاق منتج ختامي (Capstone Product Charter)",
        definition: {
          ar: "رؤية ومستخدم ونتيجة وحدود وافتراضات ومخاطر في صفحة واحدة توجه المشروع كله.",
          en: "Vision, user, outcome, boundaries, assumptions, risks on one page guiding whole project.",
        },
      },
      {
        term: "خطة أربعة سبرنتات (Four-Sprint Plan)",
        definition: {
          ar: "هدف لكل سبرنت وزيادة عاملة ومراجعة وريترو، مع نطاق مرن وتاريخ تنبؤ احتمالي.",
          en: "Goal per Sprint, working increment, review, retro, flexible scope, probabilistic date forecast.",
        },
      },
      {
        term: "سجل قرارات ومخاطر (Decision and Risk Log)",
        definition: {
          ar: "قرارات ومقايضات ومخاطر واعتماديات بمالكين وأدلة، يظهر إدارة حقيقية لا سردًا.",
          en: "Decisions, trade-offs, risks, dependencies with owners and evidence, showing real management not narrative.",
        },
      },
      {
        term: "لوحة مقاييس متوازنة (Balanced Metrics Board)",
        definition: {
          ar: "DORA وتدفق ونتيجة منتج وصحة فريق بخط أساس وتفسير، لا رقم واحد.",
          en: "DORA, flow, product outcome, team health with baseline and interpretation, not one number.",
        },
      },
      {
        term: "إطلاق تدريجي (Progressive Launch)",
        definition: {
          ar: "علم ميزة ونسب مستخدمين ومراقبة ومعايير إيقاف وتراجع ودعم جاهز.",
          en: "Feature flag, user percentages, monitoring, stop criteria, rollback, ready support.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone rubric: evidence required per item\nrubric = {\n 'vision_discovery': 15,\n 'backlog_stories': 15,\n 'sprints_delivery': 20,\n 'risk_stakeholders': 15,\n 'quality_security_metrics': 20,\n 'launch_presentation_reflection': 15,\n}\nassert sum(rubric.values()) == 100\nfor item, points in rubric.items(): print(item, points, 'pts - evidence required')\nprint('total: 100 points')",
    quiz: [
      {
        questionAr: "مشروع ختامي بلا مستخدم أو دليل اكتشاف. الحكم؟",
        questionEn: "Capstone without user or discovery evidence. Verdict?",
        optionsAr: [
          "ممتاز إذا كود نظيف",
          "يكفي عرض شرائح",
          "النقاط كاملة",
          "ناقص جوهريًا مهما كان الكود",
        ],
        optionsEn: [
          "Excellent if code clean",
          "Slides suffice",
          "Full points",
          "Fundamentally incomplete however good code",
        ],
        answer: 3,
        explanationAr: "القيمة تبدأ بمشكلة حقيقية.",
        explanationEn: "Value starts with real problem.",
      },
      {
        questionAr: "سبرنت فشل بسبب عائق خارجي. أفضل توثيق؟",
        questionEn:
          "Sprint failed due external impediment. Best documentation?",
        optionsAr: [
          "أثر وتصعيد ومقايضة وتكييف خطة",
          "إخفاء الفشل",
          "لوم فرد",
          "ادعاء نجاح",
        ],
        optionsEn: [
          "Impact, escalation, trade-off, plan adaptation",
          "Hide failure",
          "Blame individual",
          "Claim success",
        ],
        answer: 0,
        explanationAr: "الإدارة تظهر في الاستجابة.",
        explanationEn: "Management shows in response.",
      },
      {
        questionAr: "روبرك 100 بلا أدلة. قيمته؟",
        questionEn: "100 rubric without evidence. Value?",
        optionsAr: [
          "تقييم صارم",
          "رقم تجميلي لا تقييم",
          "شهادة جودة",
          "خطة نمو",
        ],
        optionsEn: [
          "Strict assessment",
          "Cosmetic number, not assessment",
          "Quality certificate",
          "Growth plan",
        ],
        answer: 1,
        explanationAr: "الدليل شرط النقاط.",
        explanationEn: "Evidence conditions points.",
      },
      {
        questionAr: "إطلاق آمن لمشروع ختامي يشمل؟",
        questionEn: "Safe capstone launch includes?",
        optionsAr: [
          "كل المستخدمين فورًا",
          "بلا مراقبة",
          "علم وتدرج ومراقبة وتراجع ودعم",
          "إخفاء أعطال",
        ],
        optionsEn: [
          "All users immediately",
          "No monitoring",
          "Flag, progression, monitoring, rollback, support",
          "Hide failures",
        ],
        answer: 2,
        explanationAr: "الإطلاق قابل للعكس والملاحظة.",
        explanationEn: "Launch reversible and observable.",
      },
    ],
  },
];
