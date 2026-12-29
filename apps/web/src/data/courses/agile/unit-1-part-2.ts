import type { CourseLesson } from "@/data/course-types";

export const agileUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "user-stories-acceptance-criteria",
    titleAr:
      "قصص المستخدم ومعايير القبول (User Stories and Acceptance Criteria)",
    titleEn: "User Stories and Acceptance Criteria",
    summaryAr:
      "نكتب قصصًا صغيرة ذات قيمة قابلة للاختبار، ونقسم الملحميات بطرق تحافظ على رحلة المستخدم، ونصوغ معايير قبول واضحة وتعريف إنجاز يمنع اختلاف الفهم في نهاية السبرنت.",
    summaryEn:
      "Write small valuable testable stories, split epics while preserving the user journey, and craft clear acceptance criteria and a Definition of Done that prevent misunderstanding at sprint end.",
    duration: "90 دقيقة",
    source: "https://www.mountaingoatsoftware.com/agile/user-stories",
    prerequisitesAr: [
      "الدرس السابق: اكتشاف المنتج وبحث المستخدم (Product Discovery and User Research).",
      "فهم المشكلة والمستخدم من درس الاكتشاف.",
    ],
    prerequisitesEn: [
      "Previous lesson: Product Discovery and User Research.",
      "Problem and user understanding from discovery.",
    ],
    objectivesAr: [
      "شرح قصة المستخدم (User Story) باستخدام دليل قابل للفحص.",
      "تطبيق معايير INVEST (INVEST Criteria) مع موازنة القيمة والمخاطر.",
      "تحليل تقسيم القصص (Story Splitting) في سياق منتج حقيقي.",
      "تصميم معايير القبول (Acceptance Criteria) عند اتخاذ قرار فريق.",
      "تقييم تعريف الإنجاز (Definition of Done) قبل الالتزام بنطاق أو تاريخ.",
    ],
    objectivesEn: [
      "Explain user story using inspectable evidence.",
      "Apply invest criteria balancing value and risk.",
      "Analyze story splitting in a real product context.",
      "Design acceptance criteria when making a team decision.",
      "Evaluate definition of done before committing scope or date.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: وعد بمحادثة عن قيمة لمستخدم في ظرف ما، لا مواصفة كاملة ولا مهمة تقنية معزولة. مثال عملي: As a patient, I can.... لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "في العمل اليومي يظهر ذلك عندما القصة المستقلة والقابلة للتفاوض وذات القيمة والقابلة للتقدير والصغيرة والقابلة للاختبار أسهل في التدفق. مثال عملي: INVEST check. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: نقسم بحسب خطوات الرحلة أو قواعد العمل أو أنواع البيانات مع بقاء كل شريحة ذات معنى للمستخدم. مثال عملي: happy path first. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: شروط قابلة للملاحظة تحدد نجاح القصة وحدودها وحالات الخطأ المهمة قبل بدء العمل. مثال عملي: Given/When/Then. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: A promise of a conversation about value for a user in a situation, not a complete specification or isolated technical task. Practical example: As a patient, I can.... It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "In daily work this appears when Independent, negotiable, valuable, estimable, small, and testable stories flow more easily. Practical example: INVEST check. The real test is its effect on a decision or outcome, not activity around it.",
      "The professional decision here rests on observable evidence, not taste: Split by journey steps, business rules, or data types while keeping each slice meaningful to the user. Practical example: happy path first. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Observable conditions defining story success, boundaries, and important error cases before work starts. Practical example: Given/When/Then. Its value appears when waiting, risk, or rework visibly falls.",
    ],
    sections: [
      {
        title: {
          ar: "قصة جيدة صغيرة وقيمة (A Good Story Is Small and Valuable)",
          en: "A Good Story Is Small and Valuable",
        },
        paragraphs: {
          ar: [
            "وعد بمحادثة عن قيمة لمستخدم في ظرف ما، لا مواصفة كاملة ولا مهمة تقنية معزولة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: As a patient, I can....",
            "القصة المستقلة والقابلة للتفاوض وذات القيمة والقابلة للتقدير والصغيرة والقابلة للاختبار أسهل في التدفق. حوّل معايير INVEST (INVEST Criteria) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: INVEST check.",
          ],
          en: [
            "A promise of a conversation about value for a user in a situation, not a complete specification or isolated technical task. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: As a patient, I can....",
            "Independent, negotiable, valuable, estimable, small, and testable stories flow more easily. Turn invest criteria into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: INVEST check.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# INVEST readiness check\nstory = {'independent': True, 'valuable': True, 'small': True, 'testable': True}\nready = all(story.values())\nprint('story ready:', ready)\nfor key, value in story.items(): print(key, value)",
          explanation: {
            ar: "فحص سريع لجودة القصة قبل التقدير.",
            en: "A quick story quality check before estimation.",
          },
          expectedOutput: "story ready: True\nindependent True\nvaluable True\nsmall True\ntestable True",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: هل القصة جاهزة للتنفيذ؟ (Is the Story Ready to Build?)",
            en: "Decision guide: Is the Story Ready to Build?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "قصة تستغرق شهرًا",
                "قسّمها شرائح رحلة",
                "الكبر يخفي المخاطر",
              ],
              cellsEn: [
                "Story takes a month",
                "Split into journey slices",
                "Size hides risk",
              ],
            },
            {
              cellsAr: [
                "معيار قبول: يعمل جيدًا",
                "حوّله لشرط قابل للقياس",
                "الغموض يصنع نزاعًا",
              ],
              cellsEn: [
                "Criterion: works well",
                "Turn it into a measurable condition",
                "Ambiguity creates disputes",
              ],
            },
            {
              cellsAr: [
                "مهمة تقنية بلا مستخدم مباشر",
                "اربطها بنتيجة أو خطر يقل",
                "القيمة قد تكون تمكينية",
              ],
              cellsEn: [
                "Technical task, no direct user",
                "Tie it to an outcome or reduced risk",
                "Value can be enabling",
              ],
            },
            {
              cellsAr: [
                "حالة خطأ نادرة خطيرة",
                "ضمّنها في معايير القبول",
                "الندرة لا تلغي الأثر",
              ],
              cellsEn: [
                "Rare dangerous error case",
                "Include it in acceptance criteria",
                "Rarity does not cancel impact",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: قصة بصيغة صحيحة فارغة (Mistake: Correct Format, Empty Story)",
            en: "Mistake: Correct Format, Empty Story",
          },
          body: {
            ar: "صيغة بصفتي أريد حتى لا تنقذ قصة بلا قيمة أو مستخدم حقيقي.",
            en: "As-a/I-want/so-that format does not rescue a story with no value or real user.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم الملحميات (Splitting Epics)",
          en: "Splitting Epics",
        },
        paragraphs: {
          ar: [
            "نقسم بحسب خطوات الرحلة أو قواعد العمل أو أنواع البيانات مع بقاء كل شريحة ذات معنى للمستخدم. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: happy path first.",
            "شروط قابلة للملاحظة تحدد نجاح القصة وحدودها وحالات الخطأ المهمة قبل بدء العمل. حوّل معايير القبول (Acceptance Criteria) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: Given/When/Then.",
          ],
          en: [
            "Split by journey steps, business rules, or data types while keeping each slice meaningful to the user. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: happy path first.",
            "Observable conditions defining story success, boundaries, and important error cases before work starts. Turn acceptance criteria into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: Given/When/Then.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# User Story and Acceptance Criteria\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Story Splitting: \n- Acceptance Criteria: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# User Story and Acceptance Criteria",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: معايير قبول هي التصميم (Mistake: Acceptance Criteria as Design)",
            en: "Mistake: Acceptance Criteria as Design",
          },
          body: {
            ar: "المعايير تصف النتيجة والحدود وتترك للفريق اختيار الحل المناسب.",
            en: "Criteria describe outcome and boundaries, leaving solution choice to the team.",
          },
        },
      },
      {
        title: {
          ar: "قبول وإنجاز بلا غموض (Acceptance and Done Without Ambiguity)",
          en: "Acceptance and Done Without Ambiguity",
        },
        paragraphs: {
          ar: [
            "معيار جودة مشترك لكل عمل: مراجعة واختبار وتوثيق ونشر ومراقبة بحسب سياق المنتج. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: reviewed + tested + deployed.",
            "قائمة خفيفة تمنع بدء عمل غامض، لكنها لا تتحول إلى بوابة بيروقراطية تؤخر التعلم. حوّل تعريف الجاهزية (Definition of Ready) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: clear value + criteria.",
          ],
          en: [
            "A shared quality standard for all work: review, tests, documentation, release, and monitoring as context requires. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: reviewed + tested + deployed.",
            "A light checklist preventing vague work from starting, without becoming a bureaucratic gate delaying learning. Turn definition of ready into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: clear value + criteria.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['User Story', 'INVEST Criteria', 'Story Splitting', 'Acceptance Criteria', 'Definition of Done', 'Definition of Ready']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] User Story - attach evidence\n[ ] INVEST Criteria - attach evidence\n[ ] Story Splitting - attach evidence\n[ ] Acceptance Criteria - attach evidence\n[ ] Definition of Done - attach evidence\n[ ] Definition of Ready - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: إنجاز يعني كتبت الكود (Mistake: Done Means Code Written)",
            en: "Mistake: Done Means Code Written",
          },
          body: {
            ar: "بلا اختبار ومراجعة ونشر ومراقبة لا توجد قيمة آمنة للمستخدم.",
            en: "Without tests, review, release, and monitoring there is no safe user value.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قصة بصيغة صحيحة فارغة (Mistake: Correct Format, Empty Story)",
          en: "Mistake: Correct Format, Empty Story",
        },
        body: {
          ar: "صيغة بصفتي أريد حتى لا تنقذ قصة بلا قيمة أو مستخدم حقيقي.",
          en: "As-a/I-want/so-that format does not rescue a story with no value or real user.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معايير قبول هي التصميم (Mistake: Acceptance Criteria as Design)",
          en: "Mistake: Acceptance Criteria as Design",
        },
        body: {
          ar: "المعايير تصف النتيجة والحدود وتترك للفريق اختيار الحل المناسب.",
          en: "Criteria describe outcome and boundaries, leaving solution choice to the team.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: إنجاز يعني كتبت الكود (Mistake: Done Means Code Written)",
          en: "Mistake: Done Means Code Written",
        },
        body: {
          ar: "بلا اختبار ومراجعة ونشر ومراقبة لا توجد قيمة آمنة للمستخدم.",
          en: "Without tests, review, release, and monitoring there is no safe user value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قسّم ملحمية (Exercise: Split an Epic)",
          en: "Exercise: Split an Epic",
        },
        prompt: {
          ar: "قسّم ملحمية حجز مواعيد إلى خمس قصص مرتبة بالقيمة والمخاطر.",
          en: "Split an appointment booking epic into five stories ordered by value and risk.",
        },
        requirements: {
          ar: ["كل قصة رحلة ذات معنى.", "أول قصة مسار سعيد كامل."],
          en: [
            "Each story a meaningful journey.",
            "First story a complete happy path.",
          ],
        },
        hint: {
          ar: "قسّم عموديًا لا طبقات تقنية.",
          en: "Split vertically, not by technical layers.",
        },
        solution: {
          language: "markdown",
          code: "# Epic split\n1. Find and book an available slot\n2. Pay and receive confirmation\n3. Reschedule once\n4. Reminder before visit\n5. Cancel with refund rule",
          explanation: {
            ar: "التقسيم العمودي يسلم قيمة مبكرة.",
            en: "Vertical splitting delivers early value.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معايير قبول (Exercise: Acceptance Criteria)",
          en: "Exercise: Acceptance Criteria",
        },
        prompt: {
          ar: "اكتب أربعة معايير بصيغة معطى/عندما/إذن لقصة إعادة تعيين كلمة المرور.",
          en: "Write four Given/When/Then criteria for password reset.",
        },
        requirements: {
          ar: ["حالة نجاح وانتهاء صلاحية.", "حماية من إعادة الاستخدام."],
          en: ["Success and expiry cases.", "Protection against reuse."],
        },
        hint: {
          ar: "فكّر في إساءة الاستخدام.",
          en: "Think about misuse.",
        },
        solution: {
          language: "markdown",
          code: "Given a valid reset link\nWhen the user sets a strong password\nThen old sessions are revoked\nAnd the link cannot be reused",
          explanation: {
            ar: "المعايير الواضحة قابلة للاختبار.",
            en: "Clear criteria are testable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قصة المستخدم (User Story): وعد بمحادثة عن قيمة لمستخدم في ظرف ما، لا مواصفة كاملة ولا مهمة تقنية معزولة.",
      "معايير INVEST (INVEST Criteria): القصة المستقلة والقابلة للتفاوض وذات القيمة والقابلة للتقدير والصغيرة والقابلة للاختبار أسهل في التدفق.",
      "تقسيم القصص (Story Splitting): نقسم بحسب خطوات الرحلة أو قواعد العمل أو أنواع البيانات مع بقاء كل شريحة ذات معنى للمستخدم.",
      "معايير القبول (Acceptance Criteria): شروط قابلة للملاحظة تحدد نجاح القصة وحدودها وحالات الخطأ المهمة قبل بدء العمل.",
      "تعريف الإنجاز (Definition of Done): معيار جودة مشترك لكل عمل: مراجعة واختبار وتوثيق ونشر ومراقبة بحسب سياق المنتج.",
    ],
    takeawaysEn: [
      "User Story: A promise of a conversation about value for a user in a situation, not a complete specification or isolated technical task.",
      "INVEST Criteria: Independent, negotiable, valuable, estimable, small, and testable stories flow more easily.",
      "Story Splitting: Split by journey steps, business rules, or data types while keeping each slice meaningful to the user.",
      "Acceptance Criteria: Observable conditions defining story success, boundaries, and important error cases before work starts.",
      "Definition of Done: A shared quality standard for all work: review, tests, documentation, release, and monitoring as context requires.",
    ],
    glossary: [
      {
        term: "قصة المستخدم (User Story)",
        definition: {
          ar: "وعد بمحادثة عن قيمة لمستخدم في ظرف ما، لا مواصفة كاملة ولا مهمة تقنية معزولة.",
          en: "A promise of a conversation about value for a user in a situation, not a complete specification or isolated technical task.",
        },
      },
      {
        term: "معايير INVEST (INVEST Criteria)",
        definition: {
          ar: "القصة المستقلة والقابلة للتفاوض وذات القيمة والقابلة للتقدير والصغيرة والقابلة للاختبار أسهل في التدفق.",
          en: "Independent, negotiable, valuable, estimable, small, and testable stories flow more easily.",
        },
      },
      {
        term: "تقسيم القصص (Story Splitting)",
        definition: {
          ar: "نقسم بحسب خطوات الرحلة أو قواعد العمل أو أنواع البيانات مع بقاء كل شريحة ذات معنى للمستخدم.",
          en: "Split by journey steps, business rules, or data types while keeping each slice meaningful to the user.",
        },
      },
      {
        term: "معايير القبول (Acceptance Criteria)",
        definition: {
          ar: "شروط قابلة للملاحظة تحدد نجاح القصة وحدودها وحالات الخطأ المهمة قبل بدء العمل.",
          en: "Observable conditions defining story success, boundaries, and important error cases before work starts.",
        },
      },
      {
        term: "تعريف الإنجاز (Definition of Done)",
        definition: {
          ar: "معيار جودة مشترك لكل عمل: مراجعة واختبار وتوثيق ونشر ومراقبة بحسب سياق المنتج.",
          en: "A shared quality standard for all work: review, tests, documentation, release, and monitoring as context requires.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# INVEST readiness check\nstory = {'independent': True, 'valuable': True, 'small': True, 'testable': True}\nready = all(story.values())\nprint('story ready:', ready)\nfor key, value in story.items(): print(key, value)",
    quiz: [
      {
        questionAr: "أي قصة أفضل؟",
        questionEn: "Which story is best?",
        optionsAr: [
          "كفريق نبني جدول قاعدة بيانات",
          "كنظام أكون سريعًا",
          "كمدير أريد كل شيء",
          "كمريض أستطيع حجز أقرب موعد متاح لتقليل الانتظار",
        ],
        optionsEn: [
          "As a team we build a database table",
          "As a system I am fast",
          "As a manager I want everything",
          "As a patient I can book the nearest available slot to reduce waiting",
        ],
        answer: 3,
        explanationAr: "المستخدم والقيمة والظرف واضحون.",
        explanationEn: "User, value, and situation are clear.",
      },
      {
        questionAr: "قصة كبيرة جدًا وغامضة. أول خطوة؟",
        questionEn: "A story is huge and vague. First step?",
        optionsAr: [
          "تقسيمها شرائح قيمة واختبار أخطر افتراض",
          "تقديرها بدقة أكبر",
          "إسنادها لأسرع مطور",
          "إخفاؤها في أسفل القائمة",
        ],
        optionsEn: [
          "Split into value slices and test the riskiest assumption",
          "Estimate it more precisely",
          "Assign it to the fastest developer",
          "Hide it at the bottom",
        ],
        answer: 0,
        explanationAr: "التقسيم يكشف القيمة والمخاطر.",
        explanationEn: "Splitting reveals value and risk.",
      },
      {
        questionAr: "معيار قبول جيد؟",
        questionEn: "A good acceptance criterion?",
        optionsAr: [
          "يجب أن يكون جميلًا",
          "عند انتهاء الرابط يظهر خطأ واضح ولا تتغير كلمة المرور",
          "يعمل بسرعة",
          "يستخدم أحدث تقنية",
        ],
        optionsEn: [
          "It should be beautiful",
          "When the link expires, a clear error shows and password is unchanged",
          "It works fast",
          "It uses newest technology",
        ],
        answer: 1,
        explanationAr: "الشرط قابل للملاحظة والاختبار.",
        explanationEn: "The condition is observable and testable.",
      },
      {
        questionAr: "تعريف الإنجاز يفيد في؟",
        questionEn: "Definition of Done helps by?",
        optionsAr: [
          "زيادة الاجتماعات",
          "إلغاء معايير القبول",
          "منع اعتبار العمل منتهيًا قبل الجودة والنشر",
          "تحديد راتب الفريق",
        ],
        optionsEn: [
          "Increasing meetings",
          "Replacing acceptance criteria",
          "Preventing work being called finished before quality and release",
          "Setting team salaries",
        ],
        answer: 2,
        explanationAr: "الإنجاز معيار جودة مشترك.",
        explanationEn: "Done is a shared quality standard.",
      },
    ],
  },
  {
    slug: "backlog-refinement-prioritization",
    titleAr:
      "قائمة المنتج والتنقيح والأولويات (Product Backlog, Refinement, and Prioritization)",
    titleEn: "Product Backlog, Refinement, and Prioritization",
    summaryAr:
      "ندير قائمة منتج حية مرتبة بالقيمة والمخاطر والتعلم، ونوازن الميزات والديون التقنية والتمكين، ونستخدم أدوات أولوية دون تحويلها إلى حساب زائف الدقة.",
    summaryEn:
      "Manage a living product backlog ordered by value, risk, and learning, balancing features, technical debt, and enablers, using prioritization tools without false precision.",
    duration: "90 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: قصص المستخدم ومعايير القبول (User Stories and Acceptance Criteria).",
      "قصص ومعايير قبول من الدرس السابق.",
    ],
    prerequisitesEn: [
      "Previous lesson: User Stories and Acceptance Criteria.",
      "Stories and acceptance criteria from the previous lesson.",
    ],
    objectivesAr: [
      "شرح قائمة المنتج (Product Backlog) مع موازنة القيمة والمخاطر.",
      "تطبيق تنقيح القائمة (Backlog Refinement) في سياق منتج حقيقي.",
      "تحليل كلفة التأخير (Cost of Delay) عند اتخاذ قرار فريق.",
      "تصميم العمل الممكّن (Enabler Work) قبل الالتزام بنطاق أو تاريخ.",
      "تقييم الدين التقني (Technical Debt) باستخدام دليل قابل للفحص.",
    ],
    objectivesEn: [
      "Explain product backlog balancing value and risk.",
      "Apply backlog refinement in a real product context.",
      "Analyze cost of delay when making a team decision.",
      "Design enabler work before committing scope or date.",
      "Evaluate technical debt using inspectable evidence.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: قائمة ناشئة مرتبة لكل ما قد يحسن المنتج، يملك ترتيبها مالك المنتج ويغذيها الفريق وأصحاب المصلحة. مثال عملي: single ordered backlog. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "في العمل اليومي يظهر ذلك عندما عمل مستمر لتوضيح العناصر القريبة وتقسيمها وتقديرها بقدر يكفي للقرار لا لإنتاج مواصفات بعيدة. مثال عملي: refine near horizon. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: قيمة نخسرها كل أسبوع تأجيل، وتشمل إيرادًا وثقة وفرصة سوق ومخاطر متزايدة. مثال عملي: delay costs 8k/week. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: بنية أو بحث أو أداة لا يراها المستخدم مباشرة لكنها تفتح قيمة مستقبلية أو تخفض خطرًا. مثال عملي: payment sandbox. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: An emergent ordered list of everything that might improve the product, ordered by the Product Owner and fed by team and stakeholders. Practical example: single ordered backlog. The real test is its effect on a decision or outcome, not activity around it.",
      "In daily work this appears when Ongoing work to clarify, split, and size near items enough for decisions, not to produce distant specifications. Practical example: refine near horizon. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "The professional decision here rests on observable evidence, not taste: Value lost per week of delay, including revenue, trust, market opportunity, and growing risk. Practical example: delay costs 8k/week. Its value appears when waiting, risk, or rework visibly falls.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Architecture, research, or tooling users do not see directly but that unlocks future value or reduces risk. Practical example: payment sandbox. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
    ],
    sections: [
      {
        title: {
          ar: "قائمة حية مرتبة (A Living Ordered Backlog)",
          en: "A Living Ordered Backlog",
        },
        paragraphs: {
          ar: [
            "قائمة ناشئة مرتبة لكل ما قد يحسن المنتج، يملك ترتيبها مالك المنتج ويغذيها الفريق وأصحاب المصلحة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: single ordered backlog.",
            "عمل مستمر لتوضيح العناصر القريبة وتقسيمها وتقديرها بقدر يكفي للقرار لا لإنتاج مواصفات بعيدة. حوّل تنقيح القائمة (Backlog Refinement) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: refine near horizon.",
          ],
          en: [
            "An emergent ordered list of everything that might improve the product, ordered by the Product Owner and fed by team and stakeholders. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: single ordered backlog.",
            "Ongoing work to clarify, split, and size near items enough for decisions, not to produce distant specifications. Turn backlog refinement into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: refine near horizon.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# WSJF-style conversation starter: cost of delay / job size\nitems = {'checkout fix': (21, 3), 'dark mode': (5, 2), 'search': (13, 5)}\nfor name, (delay, size) in items.items():\n    print(name, 'score', round(delay / size, 1))",
          explanation: {
            ar: "درجة نسبية لبدء حوار الأولوية لا لإنهائه.",
            en: "A relative score to start priority conversation, not end it.",
          },
          expectedOutput: "checkout fix score 7.0\ndark mode score 2.5\nsearch score 2.6",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: ما الذي يصعد في القائمة؟ (What Rises in the Backlog?)",
            en: "Decision guide: What Rises in the Backlog?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "ميزة لامعة وأساس مكسور",
                "أصلح الأساس أولًا غالبًا",
                "الغياب الأساسي يدمر الثقة",
              ],
              cellsEn: [
                "Shiny feature, broken basic",
                "Usually fix the basic first",
                "Missing basics destroy trust",
              ],
            },
            {
              cellsAr: [
                "دين يبطئ كل تغيير",
                "استثمر بحدود وأثر مقاس",
                "الفائدة اليومية مرئية",
              ],
              cellsEn: [
                "Debt slowing every change",
                "Invest with bounds and measured effect",
                "Daily interest is visible",
              ],
            },
            {
              cellsAr: [
                "عنصر بعيد غامض",
                "اتركه خشنًا حتى يقترب",
                "التفاصيل البعيدة تفسد",
              ],
              cellsEn: [
                "Distant vague item",
                "Keep it coarse until nearer",
                "Distant detail spoils",
              ],
            },
            {
              cellsAr: [
                "طلب عاجل منخفض القيمة",
                "اسأل عن كلفة التأخير والبديل",
                "العجلة ليست قيمة",
              ],
              cellsEn: [
                "Urgent low-value request",
                "Ask cost of delay and alternative",
                "Urgency is not value",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: قوائم متعددة متنافسة (Mistake: Competing Backlogs)",
            en: "Mistake: Competing Backlogs",
          },
          body: {
            ar: "قوائم الفرق المنفصلة تخفي المقايضات الحقيقية على مستوى المنتج.",
            en: "Separate team lists hide real product-level trade-offs.",
          },
        },
      },
      {
        title: {
          ar: "تنقيح بلا إفراط (Refinement Without Excess)",
          en: "Refinement Without Excess",
        },
        paragraphs: {
          ar: [
            "قيمة نخسرها كل أسبوع تأجيل، وتشمل إيرادًا وثقة وفرصة سوق ومخاطر متزايدة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: delay costs 8k/week.",
            "بنية أو بحث أو أداة لا يراها المستخدم مباشرة لكنها تفتح قيمة مستقبلية أو تخفض خطرًا. حوّل العمل الممكّن (Enabler Work) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: payment sandbox.",
          ],
          en: [
            "Value lost per week of delay, including revenue, trust, market opportunity, and growing risk. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: delay costs 8k/week.",
            "Architecture, research, or tooling users do not see directly but that unlocks future value or reduces risk. Turn enabler work into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: payment sandbox.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Backlog Ordering Record\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Cost of Delay: \n- Enabler Work: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Backlog Ordering Record",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: درجة أولوية زائفة الدقة (Mistake: False-Precision Priority Score)",
            en: "Mistake: False-Precision Priority Score",
          },
          body: {
            ar: "الأرقام تساعد الحوار ولا تستبدل الحكم والسياق.",
            en: "Numbers aid conversation; they do not replace judgment and context.",
          },
        },
      },
      {
        title: {
          ar: "أولوية اقتصادية وإنسانية (Economic and Human Priority)",
          en: "Economic and Human Priority",
        },
        paragraphs: {
          ar: [
            "اختصارات سابقة ترفع كلفة التغيير والمخاطر؛ يدار كاستثمار بفوائد مرئية لا كشكوى عامة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: slow fragile module.",
            "يميز الأساسيات التي يغضب غيابها عن محسنات الأداء والمبهجات، فيمنع مطاردة الإبهار قبل الأساس. حوّل نموذج كانو (Kano Model) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: must-be vs delighter.",
          ],
          en: [
            "Past shortcuts raising change cost and risk; managed as investment with visible interest, not general complaint. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: slow fragile module.",
            "Distinguishes basics whose absence angers, performance enhancers, and delighters, preventing delight-chasing before basics. Turn kano model into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: must-be vs delighter.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Product Backlog', 'Backlog Refinement', 'Cost of Delay', 'Enabler Work', 'Technical Debt', 'Kano Model']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Product Backlog - attach evidence\n[ ] Backlog Refinement - attach evidence\n[ ] Cost of Delay - attach evidence\n[ ] Enabler Work - attach evidence\n[ ] Technical Debt - attach evidence\n[ ] Kano Model - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: لا وقت للديون أبدًا (Mistake: Never Time for Debt)",
            en: "Mistake: Never Time for Debt",
          },
          body: {
            ar: "تجاهل الفائدة يجعل كل ميزة أبطأ وأخطر حتى يتوقف التدفق.",
            en: "Ignoring interest makes every feature slower and riskier until flow stops.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوائم متعددة متنافسة (Mistake: Competing Backlogs)",
          en: "Mistake: Competing Backlogs",
        },
        body: {
          ar: "قوائم الفرق المنفصلة تخفي المقايضات الحقيقية على مستوى المنتج.",
          en: "Separate team lists hide real product-level trade-offs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجة أولوية زائفة الدقة (Mistake: False-Precision Priority Score)",
          en: "Mistake: False-Precision Priority Score",
        },
        body: {
          ar: "الأرقام تساعد الحوار ولا تستبدل الحكم والسياق.",
          en: "Numbers aid conversation; they do not replace judgment and context.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: لا وقت للديون أبدًا (Mistake: Never Time for Debt)",
          en: "Mistake: Never Time for Debt",
        },
        body: {
          ar: "تجاهل الفائدة يجعل كل ميزة أبطأ وأخطر حتى يتوقف التدفق.",
          en: "Ignoring interest makes every feature slower and riskier until flow stops.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رتّب قائمة (Exercise: Order a Backlog)",
          en: "Exercise: Order a Backlog",
        },
        prompt: {
          ar: "رتّب ستة عناصر بقيمة وكلفة تأخير وجهد وخطر، واشرح أول عنصرين.",
          en: "Order six items by value, cost of delay, effort, and risk; explain the top two.",
        },
        requirements: {
          ar: ["درجات نسبية لا دقة زائفة.", "عنصر تمكيني واحد على الأقل."],
          en: [
            "Relative scores, not false precision.",
            "At least one enabler.",
          ],
        },
        hint: {
          ar: "اسأل ما الذي يخسره التأخير أسبوعيًا؟",
          en: "Ask what delay loses weekly.",
        },
        solution: {
          language: "python",
          code: "items = {'fix checkout': (10,3), 'dark mode': (3,2), 'payment sandbox': (7,2)}\nfor name,(value,effort) in sorted(items.items(), key=lambda x:-x[1][0]/x[1][1]):\n    print(name, round(value/effort,1))",
          explanation: {
            ar: "النسبة بداية حوار لا حكم نهائي.",
            en: "The ratio starts conversation, not final judgment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جلسة تنقيح (Exercise: Refinement Session)",
          en: "Exercise: Refinement Session",
        },
        prompt: {
          ar: "حضّر أجندة تنقيح 45 دقيقة لثلاث قصص قريبة.",
          en: "Prepare a 45-minute refinement agenda for three near stories.",
        },
        requirements: {
          ar: ["هدف ومخرج لكل قصة.", "أسئلة مفتوحة ومالك إجابة."],
          en: [
            "Goal and output per story.",
            "Open questions with answer owners.",
          ],
        },
        hint: {
          ar: "لا تنقّح كل القائمة.",
          en: "Do not refine the whole backlog.",
        },
        solution: {
          language: "markdown",
          code: "# Refinement 45m\n- Value and user (5m)\n- Split and criteria (25m)\n- Risks and dependencies (10m)\n- Size and next questions (5m)",
          explanation: {
            ar: "التنقيح الجيد ينتج قرارات.",
            en: "Good refinement produces decisions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قائمة المنتج (Product Backlog): قائمة ناشئة مرتبة لكل ما قد يحسن المنتج، يملك ترتيبها مالك المنتج ويغذيها الفريق وأصحاب المصلحة.",
      "تنقيح القائمة (Backlog Refinement): عمل مستمر لتوضيح العناصر القريبة وتقسيمها وتقديرها بقدر يكفي للقرار لا لإنتاج مواصفات بعيدة.",
      "كلفة التأخير (Cost of Delay): قيمة نخسرها كل أسبوع تأجيل، وتشمل إيرادًا وثقة وفرصة سوق ومخاطر متزايدة.",
      "العمل الممكّن (Enabler Work): بنية أو بحث أو أداة لا يراها المستخدم مباشرة لكنها تفتح قيمة مستقبلية أو تخفض خطرًا.",
      "الدين التقني (Technical Debt): اختصارات سابقة ترفع كلفة التغيير والمخاطر؛ يدار كاستثمار بفوائد مرئية لا كشكوى عامة.",
    ],
    takeawaysEn: [
      "Product Backlog: An emergent ordered list of everything that might improve the product, ordered by the Product Owner and fed by team and stakeholders.",
      "Backlog Refinement: Ongoing work to clarify, split, and size near items enough for decisions, not to produce distant specifications.",
      "Cost of Delay: Value lost per week of delay, including revenue, trust, market opportunity, and growing risk.",
      "Enabler Work: Architecture, research, or tooling users do not see directly but that unlocks future value or reduces risk.",
      "Technical Debt: Past shortcuts raising change cost and risk; managed as investment with visible interest, not general complaint.",
    ],
    glossary: [
      {
        term: "قائمة المنتج (Product Backlog)",
        definition: {
          ar: "قائمة ناشئة مرتبة لكل ما قد يحسن المنتج، يملك ترتيبها مالك المنتج ويغذيها الفريق وأصحاب المصلحة.",
          en: "An emergent ordered list of everything that might improve the product, ordered by the Product Owner and fed by team and stakeholders.",
        },
      },
      {
        term: "تنقيح القائمة (Backlog Refinement)",
        definition: {
          ar: "عمل مستمر لتوضيح العناصر القريبة وتقسيمها وتقديرها بقدر يكفي للقرار لا لإنتاج مواصفات بعيدة.",
          en: "Ongoing work to clarify, split, and size near items enough for decisions, not to produce distant specifications.",
        },
      },
      {
        term: "كلفة التأخير (Cost of Delay)",
        definition: {
          ar: "قيمة نخسرها كل أسبوع تأجيل، وتشمل إيرادًا وثقة وفرصة سوق ومخاطر متزايدة.",
          en: "Value lost per week of delay, including revenue, trust, market opportunity, and growing risk.",
        },
      },
      {
        term: "العمل الممكّن (Enabler Work)",
        definition: {
          ar: "بنية أو بحث أو أداة لا يراها المستخدم مباشرة لكنها تفتح قيمة مستقبلية أو تخفض خطرًا.",
          en: "Architecture, research, or tooling users do not see directly but that unlocks future value or reduces risk.",
        },
      },
      {
        term: "الدين التقني (Technical Debt)",
        definition: {
          ar: "اختصارات سابقة ترفع كلفة التغيير والمخاطر؛ يدار كاستثمار بفوائد مرئية لا كشكوى عامة.",
          en: "Past shortcuts raising change cost and risk; managed as investment with visible interest, not general complaint.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# WSJF-style conversation starter: cost of delay / job size\nitems = {'checkout fix': (21, 3), 'dark mode': (5, 2), 'search': (13, 5)}\nfor name, (delay, size) in items.items():\n    print(name, 'score', round(delay / size, 1))",
    quiz: [
      {
        questionAr: "من يملك ترتيب قائمة المنتج في Scrum؟",
        questionEn: "Who owns Product Backlog ordering in Scrum?",
        optionsAr: [
          "مالك المنتج مع مدخلات الفريق وأصحاب المصلحة",
          "أعلى صوت في الاجتماع",
          "كل مطور قائمته",
          "العميل الأكبر وحده",
        ],
        optionsEn: [
          "Product Owner with team and stakeholder input",
          "Loudest voice in meeting",
          "Each developer their own list",
          "Largest customer alone",
        ],
        answer: 0,
        explanationAr: "مسؤولية واحدة للترتيب تمنع المقايضات الخفية.",
        explanationEn:
          "Single ordering accountability prevents hidden trade-offs.",
      },
      {
        questionAr: "عنصر بعد ستة أشهر غامض. الأفضل؟",
        questionEn: "A vague item six months away. Best?",
        optionsAr: [
          "تفصيله الآن بالكامل",
          "إبقاؤه خشنًا حتى يقترب ويتضح التعلم",
          "حذفه نهائيًا",
          "تقديره بساعات دقيقة",
        ],
        optionsEn: [
          "Detail it fully now",
          "Keep it coarse until nearer and learning clarifies",
          "Delete it forever",
          "Estimate exact hours",
        ],
        answer: 1,
        explanationAr: "التفصيل يتناسب مع القرب والثقة.",
        explanationEn: "Detail matches proximity and confidence.",
      },
      {
        questionAr: "دين تقني يسبب أعطالًا أسبوعية. التعامل؟",
        questionEn: "Technical debt causing weekly incidents. Response?",
        optionsAr: [
          "تجاهله حتى إعادة كتابة كاملة",
          "إخفاؤه عن مالك المنتج",
          "استثمار محدود بأثر مقاس في القائمة",
          "لوم كاتب الكود",
        ],
        optionsEn: [
          "Ignore until full rewrite",
          "Hide it from Product Owner",
          "Bounded investment with measured effect in backlog",
          "Blame the code author",
        ],
        answer: 2,
        explanationAr: "الدين اقتصاد وفائدة لا لوم.",
        explanationEn: "Debt is economics and interest, not blame.",
      },
      {
        questionAr: "كلفة التأخير تساعد في؟",
        questionEn: "Cost of delay helps with?",
        optionsAr: [
          "حساب راتب الفريق",
          "إلغاء التقدير",
          "اختيار لون الواجهة",
          "مقارنة قيمة السرعة بين خيارات",
        ],
        optionsEn: [
          "Calculating team salary",
          "Abolishing estimation",
          "Choosing UI color",
          "Comparing value of speed across options",
        ],
        answer: 3,
        explanationAr: "التأخير له ثمن اقتصادي.",
        explanationEn: "Delay has an economic price.",
      },
    ],
  },
  {
    slug: "agile-team-roles-health",
    titleAr: "أدوار الفريق وصحته (Agile Team Roles and Health)",
    titleEn: "Agile Team Roles and Health",
    summaryAr:
      "نبني فريقًا متعدد المهارات مستقرًا بمسؤوليات واضحة: مالك منتج، Scrum Master، مطورون، وقيادة تخدم التعلم والأمان النفسي واتفاقيات عمل صريحة.",
    summaryEn:
      "Build a stable cross-functional team with clear accountabilities: Product Owner, Scrum Master, Developers, and leadership serving learning, psychological safety, and explicit working agreements.",
    duration: "85 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: قائمة المنتج والتنقيح والأولويات (Product Backlog, Refinement, and Prioritization).",
      "فهم قائمة المنتج والأولويات.",
    ],
    prerequisitesEn: [
      "Previous lesson: Product Backlog, Refinement, and Prioritization.",
      "Understanding backlog and priorities.",
    ],
    objectivesAr: [
      "شرح مالك المنتج (Product Owner) في سياق منتج حقيقي.",
      "تطبيق Scrum Master (Scrum Master) عند اتخاذ قرار فريق.",
      "تحليل المطورون (Developers) قبل الالتزام بنطاق أو تاريخ.",
      "تصميم الفريق متعدد المهارات (Cross-Functional Team) باستخدام دليل قابل للفحص.",
      "تقييم الأمان النفسي (Psychological Safety) مع موازنة القيمة والمخاطر.",
    ],
    objectivesEn: [
      "Explain product owner in a real product context.",
      "Apply scrum master when making a team decision.",
      "Analyze developers before committing scope or date.",
      "Design cross-functional team using inspectable evidence.",
      "Evaluate psychological safety balancing value and risk.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: مسؤول عن تعظيم قيمة المنتج وترتيب القائمة ووضوح الهدف، لا كاتب تذاكر ولا وسيط طلبات. مثال عملي: owns product goal. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "في العمل اليومي يظهر ذلك عندما قائد خادم يساعد الفريق والمنظمة على فهم Scrum وإزالة العوائق وتحسين الفعالية، لا مدير مهام. مثال عملي: removes impediments. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: كل من يبني الزيادة ويملك خطة السبرنت والجودة، بمهارات متنوعة لا تقسيمات جامدة. مثال عملي: own sprint backlog. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: يمتلك المهارات اللازمة لتسليم قيمة دون انتظار تسليمات خارجية لكل خطوة. مثال عملي: design+code+test+data. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Accountable for maximizing product value, backlog ordering, and goal clarity, not a ticket writer or request relay. Practical example: owns product goal. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "In daily work this appears when A servant leader helping team and organization understand Scrum, remove impediments, and improve effectiveness, not a task manager. Practical example: removes impediments. Its value appears when waiting, risk, or rework visibly falls.",
      "The professional decision here rests on observable evidence, not taste: Everyone building the increment and owning sprint plan and quality, with varied skills rather than rigid divisions. Practical example: own sprint backlog. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Has skills needed to deliver value without waiting for external handoffs at every step. Practical example: design+code+test+data. The real test is its effect on a decision or outcome, not activity around it.",
    ],
    sections: [
      {
        title: {
          ar: "مسؤوليات لا ألقاب (Accountabilities Not Titles)",
          en: "Accountabilities Not Titles",
        },
        paragraphs: {
          ar: [
            "مسؤول عن تعظيم قيمة المنتج وترتيب القائمة ووضوح الهدف، لا كاتب تذاكر ولا وسيط طلبات. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: owns product goal.",
            "قائد خادم يساعد الفريق والمنظمة على فهم Scrum وإزالة العوائق وتحسين الفعالية، لا مدير مهام. حوّل Scrum Master (Scrum Master) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: removes impediments.",
          ],
          en: [
            "Accountable for maximizing product value, backlog ordering, and goal clarity, not a ticket writer or request relay. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: owns product goal.",
            "A servant leader helping team and organization understand Scrum, remove impediments, and improve effectiveness, not a task manager. Turn scrum master into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: removes impediments.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Decision ownership check\ndecisions = {'backlog order':'Product Owner','sprint plan':'Developers','impediment removal':'Scrum Master + org'}\nfor decision, owner in decisions.items():\n    print(decision, '->', owner)",
          explanation: {
            ar: "وضوح الملكية يمنع انتظار قرارات مجهولة.",
            en: "Ownership clarity prevents waiting on unknown decisions.",
          },
          expectedOutput: "backlog order -> Product Owner\nsprint plan -> Developers\nimpediment removal -> Scrum Master + org",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: من يقرر ماذا؟ (Who Decides What?)",
            en: "Decision guide: Who Decides What?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نزاع على أولوية ميزة",
                "مالك المنتج يقرر بعد سماع الأدلة",
                "مسؤولية قيمة واحدة",
              ],
              cellsEn: [
                "Dispute over feature priority",
                "Product Owner decides after hearing evidence",
                "Single value accountability",
              ],
            },
            {
              cellsAr: [
                "عائق تنظيمي متكرر",
                "Scrum Master يصعّد ويزيل مع الإدارة",
                "العائق خارج الفريق",
              ],
              cellsEn: [
                "Recurring organizational impediment",
                "Scrum Master escalates and removes with management",
                "Impediment is outside team",
              ],
            },
            {
              cellsAr: [
                "تقدير حجم عمل",
                "المطورون الذين سينفذون",
                "من يبني يقدّر",
              ],
              cellsEn: [
                "Sizing work",
                "Developers who will do it",
                "Builders estimate",
              ],
            },
            {
              cellsAr: [
                "خلاف تقني داخلي",
                "الفريق يجرب ويقرر بدليل",
                "الاستقلالية مع المسؤولية",
              ],
              cellsEn: [
                "Internal technical disagreement",
                "Team experiments and decides with evidence",
                "Autonomy with accountability",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: Scrum Master مدير مشروع (Mistake: Scrum Master as Project Manager)",
            en: "Mistake: Scrum Master as Project Manager",
          },
          body: {
            ar: "إسناد المهام ومراقبة الأفراد يقتل الملكية والتنظيم الذاتي.",
            en: "Assigning tasks and monitoring individuals kills ownership and self-management.",
          },
        },
      },
      {
        title: {
          ar: "فريق متعدد المهارات (Cross-Functional Team)",
          en: "Cross-Functional Team",
        },
        paragraphs: {
          ar: [
            "كل من يبني الزيادة ويملك خطة السبرنت والجودة، بمهارات متنوعة لا تقسيمات جامدة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: own sprint backlog.",
            "يمتلك المهارات اللازمة لتسليم قيمة دون انتظار تسليمات خارجية لكل خطوة. حوّل الفريق متعدد المهارات (Cross-Functional Team) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: design+code+test+data.",
          ],
          en: [
            "Everyone building the increment and owning sprint plan and quality, with varied skills rather than rigid divisions. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: own sprint backlog.",
            "Has skills needed to deliver value without waiting for external handoffs at every step. Turn cross-functional team into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: design+code+test+data.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Team Working Agreements\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Developers: \n- Cross-Functional Team: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Team Working Agreements",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: مالك منتج غائب (Mistake: Absent Product Owner)",
            en: "Mistake: Absent Product Owner",
          },
          body: {
            ar: "غياب القرار يحول الفريق إلى منفذ طلبات متضاربة.",
            en: "Absent decisions turn the team into executor of conflicting requests.",
          },
        },
      },
      {
        title: {
          ar: "أمان نفسي واتفاقيات (Safety and Agreements)",
          en: "Safety and Agreements",
        },
        paragraphs: {
          ar: [
            "اعتقاد مشترك أن طرح سؤال أو خطأ أو اعتراض لن يقابل بعقاب أو إحراج، وهو شرط التعلم الصادق. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: safe to dissent.",
            "قواعد صريحة يصنعها الفريق للاجتماعات والمراجعة والتوافر والقرارات، وتراجع عند الاحتكاك. حوّل اتفاقيات العمل (Working Agreements) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: review within 4 hours.",
          ],
          en: [
            "Shared belief that questions, mistakes, or dissent will not be punished or humiliated; a condition for honest learning. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: safe to dissent.",
            "Explicit team-made rules for meetings, review, availability, and decisions, revisited when friction appears. Turn working agreements into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: review within 4 hours.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Product Owner', 'Scrum Master', 'Developers', 'Cross-Functional Team', 'Psychological Safety', 'Working Agreements']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Product Owner - attach evidence\n[ ] Scrum Master - attach evidence\n[ ] Developers - attach evidence\n[ ] Cross-Functional Team - attach evidence\n[ ] Psychological Safety - attach evidence\n[ ] Working Agreements - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: أمان نفسي يعني راحة دائمة (Mistake: Safety Means Constant Comfort)",
            en: "Mistake: Safety Means Constant Comfort",
          },
          body: {
            ar: "الأمان يسمح بالخلاف الصريح حول العمل لا بتجنب الحقيقة.",
            en: "Safety allows candid disagreement about work, not avoiding truth.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Scrum Master مدير مشروع (Mistake: Scrum Master as Project Manager)",
          en: "Mistake: Scrum Master as Project Manager",
        },
        body: {
          ar: "إسناد المهام ومراقبة الأفراد يقتل الملكية والتنظيم الذاتي.",
          en: "Assigning tasks and monitoring individuals kills ownership and self-management.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مالك منتج غائب (Mistake: Absent Product Owner)",
          en: "Mistake: Absent Product Owner",
        },
        body: {
          ar: "غياب القرار يحول الفريق إلى منفذ طلبات متضاربة.",
          en: "Absent decisions turn the team into executor of conflicting requests.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: أمان نفسي يعني راحة دائمة (Mistake: Safety Means Constant Comfort)",
          en: "Mistake: Safety Means Constant Comfort",
        },
        body: {
          ar: "الأمان يسمح بالخلاف الصريح حول العمل لا بتجنب الحقيقة.",
          en: "Safety allows candid disagreement about work, not avoiding truth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة قرار (Exercise: Decision Matrix)",
          en: "Exercise: Decision Matrix",
        },
        prompt: {
          ar: "اكتب مصفوفة مسؤوليات لخمسة قرارات متكررة في فريقك.",
          en: "Write a responsibility matrix for five recurring team decisions.",
        },
        requirements: {
          ar: ["مسؤول واحد لكل قرار.", "من يُستشار ومن يُبلّغ."],
          en: [
            "One accountable per decision.",
            "Who is consulted and informed.",
          ],
        },
        hint: {
          ar: "ميّز القرار عن التنفيذ.",
          en: "Separate deciding from doing.",
        },
        solution: {
          language: "markdown",
          code: "| Decision | Accountable | Consulted |\n|---|---|---|\n| Backlog order | Product Owner | Team, users |\n| Sprint plan | Developers | Product Owner |",
          explanation: {
            ar: "وضوح القرار يقلل الانتظار.",
            en: "Decision clarity reduces waiting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اتفاقيات عمل (Exercise: Working Agreements)",
          en: "Exercise: Working Agreements",
        },
        prompt: {
          ar: "صغ خمس اتفاقيات قابلة للملاحظة ومراجعة شهرية.",
          en: "Draft five observable working agreements with monthly review.",
        },
        requirements: {
          ar: ["سلوك قابل للقياس.", "طريقة معالجة كسر الاتفاق."],
          en: ["Measurable behavior.", "How to handle breaches."],
        },
        hint: {
          ar: "تجنب كن محترمًا فقط.",
          en: "Avoid only be respectful.",
        },
        solution: {
          language: "markdown",
          code: "# Working agreements\n- Review requests within 4 working hours\n- Raise blockers same day\n- No silent scope changes\n- Demo working software, not slides",
          explanation: {
            ar: "الاتفاق الصريح يقلل الاحتكاك الخفي.",
            en: "Explicit agreements reduce hidden friction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مالك المنتج (Product Owner): مسؤول عن تعظيم قيمة المنتج وترتيب القائمة ووضوح الهدف، لا كاتب تذاكر ولا وسيط طلبات.",
      "Scrum Master (Scrum Master): قائد خادم يساعد الفريق والمنظمة على فهم Scrum وإزالة العوائق وتحسين الفعالية، لا مدير مهام.",
      "المطورون (Developers): كل من يبني الزيادة ويملك خطة السبرنت والجودة، بمهارات متنوعة لا تقسيمات جامدة.",
      "الفريق متعدد المهارات (Cross-Functional Team): يمتلك المهارات اللازمة لتسليم قيمة دون انتظار تسليمات خارجية لكل خطوة.",
      "الأمان النفسي (Psychological Safety): اعتقاد مشترك أن طرح سؤال أو خطأ أو اعتراض لن يقابل بعقاب أو إحراج، وهو شرط التعلم الصادق.",
    ],
    takeawaysEn: [
      "Product Owner: Accountable for maximizing product value, backlog ordering, and goal clarity, not a ticket writer or request relay.",
      "Scrum Master: A servant leader helping team and organization understand Scrum, remove impediments, and improve effectiveness, not a task manager.",
      "Developers: Everyone building the increment and owning sprint plan and quality, with varied skills rather than rigid divisions.",
      "Cross-Functional Team: Has skills needed to deliver value without waiting for external handoffs at every step.",
      "Psychological Safety: Shared belief that questions, mistakes, or dissent will not be punished or humiliated; a condition for honest learning.",
    ],
    glossary: [
      {
        term: "مالك المنتج (Product Owner)",
        definition: {
          ar: "مسؤول عن تعظيم قيمة المنتج وترتيب القائمة ووضوح الهدف، لا كاتب تذاكر ولا وسيط طلبات.",
          en: "Accountable for maximizing product value, backlog ordering, and goal clarity, not a ticket writer or request relay.",
        },
      },
      {
        term: "Scrum Master (Scrum Master)",
        definition: {
          ar: "قائد خادم يساعد الفريق والمنظمة على فهم Scrum وإزالة العوائق وتحسين الفعالية، لا مدير مهام.",
          en: "A servant leader helping team and organization understand Scrum, remove impediments, and improve effectiveness, not a task manager.",
        },
      },
      {
        term: "المطورون (Developers)",
        definition: {
          ar: "كل من يبني الزيادة ويملك خطة السبرنت والجودة، بمهارات متنوعة لا تقسيمات جامدة.",
          en: "Everyone building the increment and owning sprint plan and quality, with varied skills rather than rigid divisions.",
        },
      },
      {
        term: "الفريق متعدد المهارات (Cross-Functional Team)",
        definition: {
          ar: "يمتلك المهارات اللازمة لتسليم قيمة دون انتظار تسليمات خارجية لكل خطوة.",
          en: "Has skills needed to deliver value without waiting for external handoffs at every step.",
        },
      },
      {
        term: "الأمان النفسي (Psychological Safety)",
        definition: {
          ar: "اعتقاد مشترك أن طرح سؤال أو خطأ أو اعتراض لن يقابل بعقاب أو إحراج، وهو شرط التعلم الصادق.",
          en: "Shared belief that questions, mistakes, or dissent will not be punished or humiliated; a condition for honest learning.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Decision ownership check\ndecisions = {'backlog order':'Product Owner','sprint plan':'Developers','impediment removal':'Scrum Master + org'}\nfor decision, owner in decisions.items():\n    print(decision, '->', owner)",
    quiz: [
      {
        questionAr: "مالك المنتج يغيب أسابيع والطلبات تتضارب. الخطر؟",
        questionEn: "Product Owner absent for weeks, requests conflict. Risk?",
        optionsAr: [
          "زيادة سرعة الفريق تلقائيًا",
          "فقدان ترتيب قيمة وهدف واضح",
          "تحسن الجودة حتمًا",
          "لا أثر",
        ],
        optionsEn: [
          "Team speed rises automatically",
          "Loss of value ordering and clear goal",
          "Quality certainly improves",
          "No effect",
        ],
        answer: 1,
        explanationAr: "قرار القيمة يحتاج مسؤولًا متاحًا.",
        explanationEn: "Value decisions need an available accountable person.",
      },
      {
        questionAr: "Scrum Master يسند كل مهمة ويراقب الأفراد. المشكلة؟",
        questionEn:
          "Scrum Master assigns every task and monitors individuals. Problem?",
        optionsAr: [
          "هذا جوهر Scrum",
          "يزيد الأمان النفسي",
          "يقوض التنظيم الذاتي وملكية الفريق",
          "يلغي الحاجة لمالك منتج",
        ],
        optionsEn: [
          "This is core Scrum",
          "Raises psychological safety",
          "Undermines self-management and team ownership",
          "Removes need for Product Owner",
        ],
        answer: 2,
        explanationAr: "الدور قيادة خادمة لا إدارة مهام.",
        explanationEn: "The role is servant leadership, not task management.",
      },
      {
        questionAr: "عضو يخاف ذكر عائق. أول إصلاح؟",
        questionEn: "A member fears raising an impediment. First fix?",
        optionsAr: [
          "معاقبة التأخير",
          "إلغاء الاجتماعات",
          "إخفاء العوائق",
          "بناء أمان نفسي واستجابة غير عقابية",
        ],
        optionsEn: [
          "Punish the delay",
          "Cancel meetings",
          "Hide impediments",
          "Build psychological safety and non-punitive response",
        ],
        answer: 3,
        explanationAr: "العوائق الصامتة تدمر التدفق.",
        explanationEn: "Silent impediments destroy flow.",
      },
      {
        questionAr: "فريق يحتاج موافقة خارجية لكل اختبار ونشر. مشكلته؟",
        questionEn:
          "Team needs external approval for every test and release. Problem?",
        optionsAr: [
          "ليس متعدد المهارات/الصلاحيات بما يكفي",
          "قصصه قصيرة جدًا",
          "اجتماعاته كثيرة فقط",
          "لا يستخدم نقاطًا",
        ],
        optionsEn: [
          "Not cross-functional/empowered enough",
          "Stories too short",
          "Only too many meetings",
          "Does not use points",
        ],
        answer: 0,
        explanationAr: "التسليم يحتاج مهارات وصلاحيات.",
        explanationEn: "Delivery needs skills and authority.",
      },
    ],
  },
];
