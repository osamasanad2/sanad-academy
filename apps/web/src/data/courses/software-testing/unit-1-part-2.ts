import type { CourseLesson } from "@/data/course-types";

export const softwareTestingUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "test-plan-strategy-risk-traceability",
    titleAr:
      "خطة الاختبار واستراتيجيته (Test Plan & Strategy): ماذا نختبر ولماذا؟",
    titleEn: "Test plan and strategy: what do we test and why?",
    summaryAr:
      "قبل مئات الحالات، قرار واحد: أين نضع جهدنا المحدود؟ خطة الاختبار (Test Plan) وثيقة تجيب: ما النطاق وما خارجه، ما المخاطر الأعلى، أي مستويات وأنواع سنستخدم، من يفعل ماذا ومتى، ما معايير الدخول والخروج، وكيف نتتبع كل متطلب إلى حالاته (Traceability). الاستراتيجية (Strategy) هي المنطق العام، والخطة تطبيقه على إصدار بعينه. نكتب خطة مصغرة لإطلاق خصومات متجر سند.",
    summaryEn:
      "Before hundreds of cases, one decision: where do we put limited effort? A test plan answers: what is in and out of scope, the highest risks, which levels and types we will use, who does what and when, entry and exit criteria, and how we trace each requirement to its cases. Strategy is the general logic; the plan applies it to a specific release. We write a mini plan for the Sanad Store discount launch.",
    duration: "80 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "الدروس السابقة: حالة الاختبار وأحكامها، ودورة حياة الاختبار.",
      "مثالنا الجاري: إطلاق ميزة قسائم وخصومات في متجر سند.",
    ],
    prerequisitesEn: [
      "Previous lessons: test case and verdicts, test lifecycle.",
      "Running example: launching coupons and discounts in Sanad Store.",
    ],
    objectivesAr: [
      "التمييز بين استراتيجية الاختبار العامة وخطة إصدار محددة.",
      "تحديد نطاق داخل وخارج صراحة مع مبرر لكل استبعاد.",
      "ترتيب أولويات الاختبار بالمخاطر: احتمال × أثر.",
      "بناء مصفوفة تتبع (Traceability Matrix) من متطلب إلى حالة إلى نتيجة.",
      "كتابة معايير دخول وخروج وقرار إطلاق قابل للدفاع.",
    ],
    objectivesEn: [
      "Distinguish general test strategy from a specific release plan.",
      "Define in-scope and out-of-scope explicitly with reasons.",
      "Prioritize testing by risk: likelihood times impact.",
      "Build a traceability matrix from requirement to case to result.",
      "Write entry/exit criteria and a defensible release decision.",
    ],
    explanationAr: [
      "الجهد محدود والاحتمالات لا نهائية، فالخطة هي قرار توزيع الجهد قبل أن يوزعه الضغط عشوائيًا. استراتيجية الاختبار (Test Strategy) منطق ثابت نسبيًا في المنظمة: مستوياتنا المعتادة، أدواتنا، قواعد الأتمتة، تعريف الجاهزية. خطة الاختبار (Test Plan) تطبيقها على إصدار: نطاق هذه الميزة، مخاطرها، جدولها، مسؤولياتها، ومعايير خروجها. بلا خطة يختبر كل شخص ما يعرفه، وتُنسى المناطق الخطرة غير المريحة.",
      "النطاق (Scope) يُكتب باتجاهين: ما سنختبره وما لن نختبره ولماذا. استبعاد صريح متفق عليه قرار مهني، أما منطقة منسية بلا قرار فثغرة. في إطلاق القسائم: داخل النطاق حساب الخصم وانتهاء القسيمة وتكديسها مع الشحن، وخارجه إعادة تصميم الصفحة الرئيسية لأنها لم تتغير ولها تغطية تراجع قائمة. كل استبعاد له مالك ومبرر وتاريخ مراجعة.",
      "الأولوية بالمخاطر (Risk-Based Testing): خطر كل منطقة احتمال فشلها مضروبًا في أثر الفشل على المستخدم والعمل. الدفع احتمال متوسط وأثر كارثي فيتصدر، ولون زر احتمال عالٍ وأثر تافه فيتأخر. الخطر يوجه عمق الاختبار: منطقة عالية الخطر حالات أكثر ومراجعة وأتمتة ومراقبة إطلاق، ومنخفضة الخطر فحص سريع. هكذا تدافع عن خطتك أمام سؤال «لماذا لم تختبر كل شيء؟» بجواب مهني.",
      "التتبع (Traceability) خيط يربط كل متطلب بحالاته ونتائجه وعيوبه: متطلب الخصم عشرة بالمئة له حالتان إيجابية وسلبية، نجحتا في بناء 1.4.2، وعيب واحد أغلق. به تجيب فورًا: أي متطلب بلا حالة؟ أي حالة بلا متطلب؟ ما أثر تغيير متطلب على الحالات؟ مصفوفة التتبع ليست بيروقراطية؛ هي خريطة تغطية تمنع نسيان متطلب كامل بصمت.",
    ],
    explanationEn: [
      "Effort is limited and possibilities endless, so the plan is the decision distributing effort before pressure distributes it randomly. Test strategy is the organization's relatively stable logic: usual levels, tools, automation rules, definition of ready. A test plan applies it to a release: this feature's scope, risks, schedule, responsibilities, exit criteria. Without a plan everyone tests what they know, and dangerous uncomfortable areas get forgotten.",
      "Scope is written both ways: what we will test and what we will not, and why. An explicit agreed exclusion is a professional decision; a forgotten area with no decision is a hole. In the coupon launch: in scope are discount math, coupon expiry, stacking with shipping; out of scope is home page redesign because it did not change and has existing regression coverage. Every exclusion has an owner, reason, and review date.",
      "Risk-based prioritization: each area's risk is failure likelihood times impact on user and business. Payment is medium likelihood, catastrophic impact, so it leads; button color is high likelihood, trivial impact, so it waits. Risk directs test depth: high-risk areas get more cases, review, automation, and release monitoring; low-risk get a quick check. This is how you defend your plan against 'why didn't you test everything?' professionally.",
      "Traceability is the thread linking each requirement to its cases, results, and defects: the ten percent discount requirement has positive and negative cases, passed on build 1.4.2, one defect closed. With it you answer instantly: which requirement has no case? Which case has no requirement? What does a requirement change affect? The traceability matrix is not bureaucracy; it is a coverage map preventing a whole requirement being silently forgotten.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ترتيب المخاطر بالأرقام",
          en: "Start here: an easy example first — ranking risks with numbers",
        },
        paragraphs: {
          ar: [
            "قيّم كل منطقة برقمين من واحد إلى خمسة: احتمال الفشل وأثره، واضربهما. الأعلى حاصلًا يختبر أولًا وأعمق. لاحظ أن الدفع يتصدر رغم احتمال متوسط، لأن أثره الأعلى؛ وهذا هو الفرق بين اختبار بحسب الخطر واختبار بحسب السهولة.",
            "شرح سطرًا سطرًا: (1) risks قائمة أزواج: اسم المنطقة واحتمالها وأثرها. (2) for name, like, impact in sorted(...) يرتب تنازليًا بحاصل الضرب، وعلامة - تعكس الترتيب من الأكبر. (3) print تطبع الاسم وحاصل الخطر. غيّر أثر لون الزر إلى خمسة ولاحظ قفزه في الترتيب؛ الأرقام تقديرات فريق تناقش وتوثق، لا حقائق فيزيائية.",
          ],
          en: [
            "Score each area with two numbers from one to five: failure likelihood and impact, and multiply. Highest product tests first and deepest. Notice payment leads despite medium likelihood because its impact is highest; that is the difference between risk-based and ease-based testing.",
            "Line by line: (1) risks is a list of tuples: area name, likelihood, impact. (2) for name, like, impact in sorted(...) sorts descending by the product; the - reverses order from largest. (3) print shows name and risk product. Change button color impact to five and watch it jump; numbers are team estimates to discuss and document, not physical facts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'risks = [\n    ("payment", 3, 5),\n    ("discount math", 3, 4),\n    ("coupon expiry", 3, 3),\n    ("button color", 5, 1),\n]\nfor name, like, impact in sorted(risks, key=lambda r: -(r[1] * r[2])):\n    print(name, like * impact)',
          explanation: {
            ar: "ترتيب أولويات بالمخاطر: احتمال مضروب في أثر.",
            en: "Risk prioritization: likelihood multiplied by impact.",
          },
          expectedOutput:
            "payment 15\ndiscount math 12\ncoupon expiry 9\nbutton color 5",
        },
        table: {
          title: {
            ar: "قرار: ماذا تحتوي خطة اختبار مصغرة؟",
            en: "Decision: what does a mini test plan contain?",
          },
          headers: {
            ar: ["البند", "سؤال يجيب عنه", "مثال القسائم"],
            en: ["Item", "Question it answers", "Coupon example"],
          },
          rows: [
            {
              cellsAr: [
                "النطاق داخل/خارج",
                "ماذا نختبر وماذا لا ولماذا؟",
                "حساب وانتهاء داخل، تصميم رئيسية خارج",
              ],
              cellsEn: [
                "Scope in/out",
                "What do we test, not test, and why?",
                "Math and expiry in, home redesign out",
              ],
            },
            {
              cellsAr: [
                "المخاطر والأولويات",
                "أين الجهد الأعمق؟",
                "دفع وخصم أولًا، لون زر أخيرًا",
              ],
              cellsEn: [
                "Risks and priorities",
                "Where is deepest effort?",
                "Payment and discount first, button color last",
              ],
            },
            {
              cellsAr: [
                "المستويات والأنواع",
                "بأي طبقات وأدوات؟",
                "وحدة وAPI وواجهة وتراجع",
              ],
              cellsEn: [
                "Levels and types",
                "With which layers and tools?",
                "Unit, API, UI, regression",
              ],
            },
            {
              cellsAr: [
                "البيئة والبيانات",
                "أين وبأي بيانات وهمية؟",
                "QA بقسائم تجريبية مولدة",
              ],
              cellsEn: [
                "Environment and data",
                "Where, with what fake data?",
                "QA with generated test coupons",
              ],
            },
            {
              cellsAr: [
                "معايير دخول/خروج",
                "متى نبدأ ومتى ننتهي؟",
                "بناء مستقر دخولًا، حرجة ناجحة خروجًا",
              ],
              cellsEn: [
                "Entry/exit criteria",
                "When do we start and finish?",
                "Stable build to enter, critical pass to exit",
              ],
            },
            {
              cellsAr: [
                "التتبع والتقرير",
                "كيف نثبت التغطية؟",
                "مصفوفة متطلب-حالة-نتيجة",
              ],
              cellsEn: [
                "Traceability and report",
                "How do we prove coverage?",
                "Requirement-case-result matrix",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الخطة قرار لا مستند زخرفي",
            en: "Note: the plan is a decision, not a decorative document",
          },
          body: {
            ar: "خطة لا تغير توزيع الجهد ولا قرار الإطلاق ورق ضائع. كل بند فيها يجب أن يحسم اختيارًا.",
            en: "A plan that changes neither effort distribution nor release decision is wasted paper. Every item must settle a choice.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة التتبع: لا متطلب يضيع بصمت",
          en: "Traceability matrix: no requirement lost silently",
        },
        paragraphs: {
          ar: [
            "ابن المصفوفة من أول يوم: صف لكل متطلب، وأعمدة للحالات والنتائج والعيوب. عند تغيير متطلب، تعرف الحالات المتأثرة فورًا. وعند سؤال الإدارة عن جاهزية الإطلاق، تعرض تغطية المتطلبات لا عدد الحالات وحده؛ فمئة حالة على متطلب واحد وصفر على الدفع تغطية مضللة.",
            "التتبع باتجاهين: أمامي من متطلب إلى حالاته يكشف متطلبات بلا تغطية، وخلفي من حالة إلى متطلبها يكشف حالات يتيمة تختبر سلوكًا لم يطلبه أحد أو متطلبًا حذف. الحالات اليتيمة إما توثق متطلبًا ضمنيًا يجب كتابته، أو تحذف لتوفير جهد الصيانة.",
          ],
          en: [
            "Build the matrix from day one: a row per requirement, columns for cases, results, and defects. When a requirement changes, you know affected cases instantly. When management asks about release readiness, you show requirement coverage, not case count alone; a hundred cases on one requirement and zero on payment is misleading coverage.",
            "Traceability runs both ways: forward from requirement to cases reveals uncovered requirements; backward from case to requirement reveals orphan cases testing behavior nobody asked for or a deleted requirement. Orphans either document an implicit requirement to write down, or get deleted to save maintenance effort.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'matrix = {\n    "REQ-DISC-10%": ["TC-DISC-01 PASS", "TC-DISC-02 PASS"],\n    "REQ-COUPON-EXPIRY": ["TC-DISC-03 PASS"],\n    "REQ-PAYMENT-RETRY": [],\n}\nfor req, cases in matrix.items():\n    print(req, "covered" if cases else "NO COVERAGE")',
          explanation: {
            ar: "مصفوفة تتبع تكشف متطلب إعادة محاولة الدفع بلا أي حالة.",
            en: "A traceability matrix revealing payment retry with no case at all.",
          },
          expectedOutput:
            "REQ-DISC-10% covered\nREQ-COUPON-EXPIRY covered\nREQ-PAYMENT-RETRY NO COVERAGE",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع المصفوفة عند كل تغيير متطلب",
            en: "Tip: review the matrix at every requirement change",
          },
          body: {
            ar: "تغيير المتطلب بلا تحديث حالاته يترك اختبارات تحرس سلوكًا قديمًا وتفوت الجديد.",
            en: "Changing a requirement without updating its cases leaves tests guarding old behavior and missing the new.",
          },
        },
      },
      {
        title: {
          ar: "معايير الخروج وقرار الإطلاق: أطلق أم لا؟",
          en: "Exit criteria and the release decision: ship or not?",
        },
        paragraphs: {
          ar: [
            "قرار الإطلاق (Go/No-Go) يجب أن يستند إلى معايير اتفق عليها قبل ضغط الموعد: الحالات الحرجة ناجحة، لا عيوب مانعة مفتوحة، مخاطر متبقية موثقة ومقبولة من مالك المنتج، وخطة تراجع جاهزة إن ظهر فشل إنتاجي. المختبر يقدم أدلة وخيارات، ومالك المنتج يملك قرار قبول الخطر؛ الخلط بين الدورين يظلم الجميع.",
            "إن لم تتحقق المعايير، قدم خيارات لا رفضًا مطلقًا: تأجيل، أو إطلاق جزئي بلا ميزة القسائم، أو إطلاق مع قبول خطر موثق ومراقبة مشددة. هكذا تكون شريك قرار لا بوابة صماء، وتبقى الحقيقة موثقة أيًا كان الاختيار.",
          ],
          en: [
            "The go/no-go release decision must rest on criteria agreed before deadline pressure: critical cases passing, no open blocking defects, residual risks documented and accepted by the product owner, and a rollback plan ready if production fails. The tester provides evidence and options; the product owner owns risk acceptance; mixing the roles wrongs everyone.",
            "If criteria are unmet, offer options, not absolute refusal: delay, partial release without coupons, or release with documented risk acceptance and heightened monitoring. That makes you a decision partner, not a deaf gate, and truth stays documented whatever is chosen.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'exit_criteria = {\n    "critical_cases_pass": True,\n    "no_blocking_defects": True,\n    "residual_risks_accepted": False,\n    "rollback_ready": True,\n}\nprint("GO" if all(exit_criteria.values()) else "NO-GO: criteria unmet")',
          explanation: {
            ar: "قرار إطلاق بمعايير صريحة لا بانطباع نهاية المشروع.",
            en: "Release decision by explicit criteria, not end-of-project impression.",
          },
          expectedOutput: "NO-GO: criteria unmet",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قبول الخطر قرار مالك لا مختبر",
            en: "Warning: risk acceptance is the owner's decision, not the tester's",
          },
          body: {
            ar: "وثّق من قبل أي خطر ومتى؛ توقيع المختبر على خطر عمل ليس من صلاحيته ولا حمايته.",
            en: "Document who accepted which risk and when; a tester signing business risk is neither their authority nor protection.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة بلا نطاق خارجي صريح",
          en: "Mistake: plan with no explicit out-of-scope",
        },
        body: {
          ar: "ما لم يستبعد بقرار سيُفترض مختبرًا. اكتب المستبعد ومبرره ومالكه.",
          en: "What is not excluded by decision will be assumed tested. Write exclusions, reasons, owners.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أولويات بالسهولة لا بالمخاطر",
          en: "Mistake: priorities by ease, not risk",
        },
        body: {
          ar: "اختبار السهل أولًا يترك الدفع لآخر يوم. رتب باحتمال × أثر ووثق التقدير.",
          en: "Testing easy first leaves payment to the last day. Rank by likelihood times impact and document estimates.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: عد الحالات دليل تغطية",
          en: "Mistake: case count as coverage proof",
        },
        body: {
          ar: "مئة حالة على منطقة واحدة لا تغطي متطلبًا منسيًا. التغطية بالمتطلبات والمخاطر.",
          en: "A hundred cases in one area do not cover a forgotten requirement. Coverage is by requirements and risks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مصغرة لميزة تقييمات",
          en: "Exercise: mini plan for a reviews feature",
        },
        prompt: {
          ar: "اكتب خطة مصغرة لميزة تقييمات منتجات في متجر سند: نطاق داخل وخارج، ثلاثة مخاطر مرتبة، مستويات اختبار، معيارا دخول وخروج.",
          en: "Write a mini plan for product reviews in Sanad Store: in/out scope, three ranked risks, test levels, entry and exit criteria.",
        },
        requirements: {
          ar: [
            "استبعاد واحد على الأقل بمبرر.",
            "مخاطر مرتبة باحتمال وأثر لا بانطباع.",
          ],
          en: [
            "At least one exclusion with a reason.",
            "Risks ranked by likelihood and impact, not impression.",
          ],
        },
        hint: {
          ar: "فكر في إساءة الاستخدام: تقييمات مزيفة وسبام وخصوصية.",
          en: "Think misuse: fake reviews, spam, privacy.",
        },
        solution: {
          language: "text",
          code: "In: submit/edit review, rating average, spam filter.\nOut: review photos (later release, owner: PM).\nRisks: fake-review abuse 4x4, wrong average 3x4, spam 4x3.\nLevels: unit average, API submit, UI journey.\nEntry: QA build stable. Exit: critical pass, no blockers.",
          explanation: {
            ar: "خطة صفحة واحدة تحسم قرارات الجهد والإطلاق.",
            en: "A one-page plan settling effort and release decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصفوفة تتبع تكشف فجوة",
          en: "Exercise: traceability matrix revealing a gap",
        },
        prompt: {
          ar: "لأربعة متطلبات قسائم اكتب مصفوفة تتبع بحالاتها ونتائجها، وحدد متطلبًا بلا تغطية واقترح حالته الأولى.",
          en: "For four coupon requirements write a traceability matrix with cases and results, identify an uncovered requirement, and propose its first case.",
        },
        requirements: {
          ar: [
            "صف لكل متطلب بنتيجة أو فجوة صريحة.",
            "حالة مقترحة كاملة الأجزاء للفجوة.",
          ],
          en: [
            "A row per requirement with result or explicit gap.",
            "A complete proposed case for the gap.",
          ],
        },
        hint: {
          ar: "ابحث عن متطلب أمان أو حد أقصى غالبًا ما يُنسى.",
          en: "Look for a security or maximum-limit requirement, often forgotten.",
        },
        solution: {
          language: "text",
          code: "REQ-10% -> TC-01 PASS | REQ-EXPIRY -> TC-02 PASS\nREQ-STACK -> TC-03 PASS | REQ-MAX-50 -> NO COVERAGE\nPropose TC-04: coupon 60% on 100, expected capped at 50.",
          explanation: {
            ar: "المصفوفة حولت نسيانًا صامتًا إلى حالة مكتوبة.",
            en: "The matrix turned silent forgetting into a written case.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستراتيجية منطق عام، والخطة تطبيقها على إصدار بعينه.",
      "النطاق يكتب داخلًا وخارجًا، وكل استبعاد له مبرر ومالك.",
      "الأولوية بالمخاطر: احتمال الفشل مضروبًا في أثره.",
      "التتبع يربط متطلبًا بحالاته ونتائجه فلا يضيع متطلب بصمت.",
      "قرار الإطلاق بمعايير خروج متفق عليها، وقبول الخطر لمالك المنتج.",
    ],
    takeawaysEn: [
      "Strategy is general logic; the plan applies it to a specific release.",
      "Scope is written in and out; every exclusion has reason and owner.",
      "Priority by risk: failure likelihood multiplied by impact.",
      "Traceability links requirement to cases and results so none is silently lost.",
      "Release decision by agreed exit criteria; risk acceptance belongs to the product owner.",
    ],
    glossary: [
      {
        term: "خطة الاختبار (Test Plan)",
        definition: {
          ar: "وثيقة نطاق ومخاطر ومسؤوليات ومعايير لإصدار محدد.",
          en: "Document of scope, risks, responsibilities, criteria for a release.",
        },
      },
      {
        term: "استراتيجية الاختبار (Test Strategy)",
        definition: {
          ar: "المنطق العام الثابت للاختبار في المنظمة.",
          en: "The organization's stable general testing logic.",
        },
      },
      {
        term: "الاختبار بالمخاطر (Risk-Based Testing)",
        definition: {
          ar: "توجيه الجهد والعمق بحسب احتمال الفشل وأثره.",
          en: "Directing effort and depth by failure likelihood and impact.",
        },
      },
      {
        term: "مصفوفة التتبع (Traceability Matrix)",
        definition: {
          ar: "ربط كل متطلب بحالاته ونتائجه وعيوبه.",
          en: "Linking each requirement to its cases, results, and defects.",
        },
      },
      {
        term: "معايير الخروج (Exit Criteria)",
        definition: {
          ar: "شروط متفق عليها لإنهاء الاختبار وقرار الإطلاق.",
          en: "Agreed conditions to finish testing and decide release.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'risks = [\n    ("payment", 3, 5),\n    ("discount math", 3, 4),\n    ("coupon expiry", 3, 3),\n    ("button color", 5, 1),\n]\nfor name, like, impact in sorted(risks, key=lambda r: -(r[1] * r[2])):\n    print(name, like * impact)',
    quiz: [
      {
        questionAr:
          "منطقة احتمال فشلها 2 وأثرها 5، وأخرى احتمالها 5 وأثرها 1. أيهما أولًا؟",
        questionEn:
          "Area A likelihood 2 impact 5; area B likelihood 5 impact 1. Which first?",
        optionsAr: [
          "الأولى: خطرها 10 مقابل 5",
          "الثانية لأن احتمالها أعلى فقط",
          "لا فرق بينهما",
          "الأسهل اختبارًا دائمًا",
        ],
        optionsEn: [
          "The first: risk 10 vs 5",
          "The second, higher likelihood only",
          "No difference",
          "Always the easier to test",
        ],
        answer: 0,
        explanationAr: "الخطر حاصل الاحتمال في الأثر لا أحدهما وحده.",
        explanationEn: "Risk is likelihood times impact, not either alone.",
      },
      {
        questionAr: "لماذا نكتب النطاق الخارجي صراحة؟",
        questionEn: "Why write out-of-scope explicitly?",
        optionsAr: [
          "لتطويل المستند",
          "ليكون الاستبعاد قرارًا متفقًا لا نسيانًا مفترضًا مختبرًا",
          "لإخفاء ما لم نختبره",
          "لا فائدة له",
        ],
        optionsEn: [
          "To lengthen the document",
          "So exclusion is an agreed decision, not forgetting assumed tested",
          "To hide what we did not test",
          "It has no benefit",
        ],
        answer: 1,
        explanationAr: "الاستبعاد الموثق بمبرر ومالك قرار مهني قابل للمراجعة.",
        explanationEn:
          "Documented exclusion with reason and owner is a reviewable professional decision.",
      },
      {
        questionAr: "مصفوفة التتبع أظهرت متطلب دفع بلا حالات. الإجراء؟",
        questionEn:
          "Traceability matrix shows a payment requirement with no cases. Action?",
        optionsAr: [
          "تجاهله لأن الحالات كثيرة إجمالًا",
          "حذف المتطلب بصمت",
          "كتابة حالاته أو استبعاده بقرار موثق قبل الإطلاق",
          "اعتباره ناجحًا افتراضيًا",
        ],
        optionsEn: [
          "Ignore it, total cases are many",
          "Silently delete the requirement",
          "Write its cases or exclude it by documented decision before release",
          "Assume it passes by default",
        ],
        answer: 2,
        explanationAr: "فجوة تغطية في منطقة عالية الخطر يجب أن تحسم بقرار.",
        explanationEn:
          "A coverage gap in a high-risk area must be settled by decision.",
      },
      {
        questionAr: "من يملك قبول خطر إطلاق بعيب معروف؟",
        questionEn:
          "Who owns accepting the risk of releasing with a known defect?",
        optionsAr: [
          "المختبر وحده بتوقيعه",
          "أحدث مبرمج في الفريق",
          "لا أحد، الخطر يقبل نفسه",
          "مالك المنتج، والمختبر يقدم الأدلة والخيارات",
        ],
        optionsEn: [
          "The tester alone by signature",
          "The newest programmer",
          "Nobody, risk accepts itself",
          "The product owner; the tester provides evidence and options",
        ],
        answer: 3,
        explanationAr: "قبول خطر العمل قرار عمل موثق، لا توقيع مختبر.",
        explanationEn:
          "Business risk acceptance is a documented business decision, not a tester signature.",
      },
    ],
  },
  {
    slug: "levels-of-testing-pyramid",
    titleAr: "مستويات الاختبار (Test Levels): وحدة وتكامل ونظام وقبول",
    titleEn: "Levels of testing: unit, integration, system, acceptance",
    summaryAr:
      "الاختبار يحدث على مستويات (Levels) من الأصغر إلى الأكبر: وحدة (Unit) تفحص دالة واحدة، تكامل (Integration) يفحص تعاون أجزاء، نظام (System) يفحص المنتج كاملًا في بيئة تشبه الإنتاج، وقبول (Acceptance) يفحص رضا المستخدم والعمل. هرم الاختبار (Test Pyramid) يرشد التوزيع: وحدات كثيرة سريعة في القاعدة، ورحلات واجهة قليلة بطيئة في القمة. نطبق المستويات على خصم ودفع متجر سند.",
    summaryEn:
      "Testing happens at levels from smallest to largest: unit checks one function, integration checks parts cooperating, system checks the whole product in a production-like environment, and acceptance checks user and business satisfaction. The test pyramid guides distribution: many fast unit tests at the base, few slow UI journeys at the top. We apply the levels to Sanad Store discount and payment.",
    duration: "80 دقيقة",
    source: "https://martinfowler.com/articles/practical-test-pyramid.html",
    prerequisitesAr: [
      "الدروس السابقة: حالة الاختبار، وخطة الاختبار والمخاطر.",
      "مثالنا الجاري: دالة خصم، وخدمة دفع، ورحلة شراء كاملة في متجر سند.",
    ],
    prerequisitesEn: [
      "Previous lessons: test case, test plan and risks.",
      "Running example: discount function, payment service, full purchase journey in Sanad Store.",
    ],
    objectivesAr: [
      "التمييز بين مستويات الوحدة والتكامل والنظام والقبول بسؤال كل مستوى.",
      "رسم هرم الاختبار وتبرير توزيع الجهد سرعة وكلفة وثقة.",
      "اختيار أدنى مستوى يكشف عيبًا معينًا بدل صعوده للواجهة دائمًا.",
      "التمييز بين قبول ألفا وبيتا وقبول مستخدم (UAT) ومعايير قبول.",
      "تشخيص هرم مقلوب (Ice-Cream Cone) وكلفته على السرعة والثقة.",
    ],
    objectivesEn: [
      "Distinguish unit, integration, system, acceptance by each level's question.",
      "Draw the test pyramid and justify effort by speed, cost, and confidence.",
      "Choose the lowest level that catches a given defect instead of always UI.",
      "Distinguish alpha, beta, user acceptance testing, and acceptance criteria.",
      "Diagnose an inverted pyramid (ice-cream cone) and its cost.",
    ],
    explanationAr: [
      "اختبار الوحدة (Unit Test) يفحص أصغر جزء قابل للعزل: دالة خصم، حساب شحن، تحقق بريد. سريع بميلي ثوانٍ، دقيق المكان عند الفشل، ويكتبه المبرمج غالبًا مع الكود. سؤاله: هل هذه القطعة وحدها صحيحة؟ اختبار التكامل (Integration Test) يفحص تعاون قطعتين أو أكثر: خدمة الطلبات مع قاعدة البيانات، أو المتجر مع بوابة دفع تجريبية. سؤاله: هل تتفاهم الأجزاء بالعقود والبيانات الصحيحة؟",
      "اختبار النظام (System Test) يفحص المنتج كاملًا من الخارج في بيئة تشبه الإنتاج: رحلة شراء من البحث إلى تأكيد الطلب، بأدوار وبيانات واقعية. سؤاله: هل يعمل المنتج ككل كما في المتطلبات؟ اختبار القبول (Acceptance Test) سؤاله مختلف: هل يرضي هذا حاجة العمل والمستخدم فعلًا؟ ينفذه مالك المنتج أو مستخدمون ممثلون بمعايير قبول متفق عليها، وقد يكون يدويًا استكشافيًا لا حالات جامدة فقط.",
      "هرم الاختبار (Test Pyramid) توزيع حكيم: قاعدة واسعة من اختبارات وحدة سريعة رخيصة، وسط أضيق من تكامل، وقمة صغيرة من رحلات نظام وواجهة بطيئة هشة نسبيًا. المنطق: العيب يُكشف في أدنى مستوى ممكن، حيث التشخيص أسرع والإصلاح أرخص والتشغيل أسرع. هرم مقلوب يشبه مخروط آيس كريم: واجهة كثيرة بطيئة متقلبة ووحدات قليلة، فيبطأ الفريق ويفقد الثقة ويبدأ بتجاهل الفشل.",
      "ألفا (Alpha) قبول داخلي بموظفين في بيئة مضبوطة، وبيتا (Beta) قبول خارجي بمستخدمين حقيقيين محدودين قبل الإطلاق العام، وقبول المستخدم (UAT) تحقق رسمي من معايير قبول العمل قبل الاعتماد أو الدفع غالبًا. المستويات ليست جدرانًا: عيب خصم قد تكشفه وحدة، وعيب عقد دفع يكشفه تكامل، وعيب رحلة يكشفه نظام، وعيب قيمة يكشفه قبول. اختر المستوى بسؤالك لا بعادتك.",
    ],
    explanationEn: [
      "A unit test checks the smallest isolable part: discount function, shipping calculation, email validation. Fast in milliseconds, precise about failure location, usually written by the programmer with the code. Its question: is this piece alone correct? An integration test checks two or more parts cooperating: order service with database, or store with a test payment gateway. Its question: do parts agree on contracts and data?",
      "A system test checks the whole product from outside in a production-like environment: a purchase journey from search to order confirmation, with realistic roles and data. Its question: does the product as a whole work per requirements? Acceptance testing asks a different question: does this truly satisfy business and user need? The product owner or representative users run it against agreed acceptance criteria, possibly manually and exploratorily, not only rigid cases.",
      "The test pyramid is a wise distribution: a wide base of fast cheap unit tests, a narrower middle of integration, and a small top of slow, relatively fragile system/UI journeys. Logic: catch each defect at the lowest possible level, where diagnosis is fastest, fixing cheapest, and running quickest. An inverted pyramid resembles an ice-cream cone: much slow flaky UI, few units, so the team slows, loses trust, and starts ignoring failures.",
      "Alpha is internal acceptance by staff in a controlled environment, beta is external acceptance by limited real users before general release, and user acceptance testing (UAT) is formal verification of business acceptance criteria before sign-off or payment, often. Levels are not walls: a discount defect may be caught by unit, a payment contract defect by integration, a journey defect by system, a value defect by acceptance. Choose the level by your question, not your habit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عيب واحد في أدنى مستوى",
          en: "Start here: an easy example first — one defect at the lowest level",
        },
        paragraphs: {
          ar: [
            "معادلة خصم خاطئة لا تحتاج فتح متصفح وتسجيل دخول وبناء سلة لاكتشافها؛ اختبار وحدة من سطرين يكشفها في أجزاء ثانية ويشير إلى الدالة بالاسم. كلما صعدت بمستوى الفحص ازدادت الكلفة والبطء وغموض مكان العيب. القاعدة العملية: اسأل ما أدنى مستوى يجيب سؤالي؟",
            "شرح سطرًا سطرًا: (1) def total_after_discount(price, rate) دالة تحسب الإجمالي بعد خصم بنسبة. (2) return price * (1 - rate) تعيد السعر مضروبًا في الباقي بعد الخصم. (3) assert total_after_discount(100, 0.10) == 90 يتأكد أن خصم عشرة بالمئة على مئة يعطي تسعين. (4) print تطبع نجاحًا. غيّر الصيغة إلى price * (1 + rate) ولاحظ فشلًا فوريًا دقيق المكان، دون متصفح أو شبكة أو بيانات.",
          ],
          en: [
            "A wrong discount formula does not need opening a browser, logging in, and building a cart to discover; a two-line unit test catches it in fractions of a second and names the function. The higher the level, the more cost, slowness, and ambiguity about defect location. Practical rule: ask what is the lowest level answering my question?",
            "Line by line: (1) def total_after_discount(price, rate) defines a function computing total after a rate discount. (2) return price * (1 - rate) returns price times the remainder after discount. (3) assert total_after_discount(100, 0.10) == 90 verifies ten percent off one hundred gives ninety. (4) print shows success. Change the formula to price * (1 + rate) and notice instant precise failure, no browser, network, or data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def total_after_discount(price, rate):\n    return price * (1 - rate)\n\nassert total_after_discount(100, 0.10) == 90\nprint("unit PASS")',
          explanation: {
            ar: "عيب معادلة يكشف في مستوى الوحدة بسرعة ودقة مكان.",
            en: "A formula defect caught at unit level with speed and precise location.",
          },
          expectedOutput: "unit PASS",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى لسؤالي؟",
            en: "Decision: which level for my question?",
          },
          headers: {
            ar: ["السؤال", "المستوى", "مثال متجر سند"],
            en: ["Question", "Level", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: [
                "هل الدالة وحدها صحيحة؟",
                "وحدة (Unit)",
                "خصم 10% على 100 يساوي 90",
              ],
              cellsEn: [
                "Is the function alone correct?",
                "Unit",
                "10% off 100 equals 90",
              ],
            },
            {
              cellsAr: [
                "هل تتفاهم الأجزاء؟",
                "تكامل (Integration)",
                "طلب يحفظ في قاعدة ويخصم مخزونًا",
              ],
              cellsEn: [
                "Do parts agree?",
                "Integration",
                "Order saves to DB and decrements stock",
              ],
            },
            {
              cellsAr: [
                "هل المنتج ككل يعمل؟",
                "نظام (System)",
                "رحلة بحث-سلة-دفع-تأكيد كاملة",
              ],
              cellsEn: [
                "Does the whole product work?",
                "System",
                "Full search-cart-pay-confirm journey",
              ],
            },
            {
              cellsAr: [
                "هل يرضي العمل والمستخدم؟",
                "قبول (Acceptance)",
                "مالك متجر يجرب قسيمة موسمية حقيقية",
              ],
              cellsEn: [
                "Does it satisfy business/user?",
                "Acceptance",
                "Store owner tries a real seasonal coupon",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المستوى سؤال لا أداة",
            en: "Note: a level is a question, not a tool",
          },
          body: {
            ar: "pytest قد يشغل وحدة أو تكاملًا أو API؛ المستوى يتحدد بما تفحصه وعزله، لا باسم الأداة.",
            en: "pytest can run unit, integration, or API; level is defined by what you check and its isolation, not tool name.",
          },
        },
      },
      {
        title: {
          ar: "هرم الاختبار: سرعة وكلفة وثقة",
          en: "The test pyramid: speed, cost, and confidence",
        },
        paragraphs: {
          ar: [
            "أرقام توضيحية لاتجاه حقيقي: ألف اختبار وحدة قد تعمل في ثوانٍ، ومئة تكامل في دقائق، وعشر رحلات واجهة في دقائق أطول مع هشاشة أعلى. لذلك نبني ثقة عريضة في القاعدة ونحتفظ بقمة صغيرة لرحلات حرجة فقط: دخول، شراء، دفع. رحلة واجهة لكل قاعدة خصم صغيرة إهدار؛ قواعد الخصم في الوحدة، ورحلة شراء واحدة تثبت تجميعها.",
            "الثقة أيضًا توزع: وحدة تنجح لا تثبت أن الدفع الخارجي يعمل، ورحلة نظام تنجح مرة لا تثبت كل قواعد الخصم. الهرم ليس عداوة للواجهة؛ هو وضع كل فحص حيث قوته: قواعد كثيرة في وحدة، عقود في تكامل، رحلات حرجة في نظام، قيمة في قبول.",
          ],
          en: [
            "Illustrative numbers for a real direction: a thousand unit tests may run in seconds, a hundred integration in minutes, ten UI journeys in longer minutes with higher fragility. So we build broad confidence at the base and keep a small top for critical journeys only: login, purchase, payment. A UI journey per small discount rule is waste; discount rules belong in unit, one purchase journey proves assembly.",
            "Confidence also distributes: a passing unit does not prove external payment works, and one passing system journey does not prove all discount rules. The pyramid is not hostility to UI; it places each check where its strength lies: many rules in unit, contracts in integration, critical journeys in system, value in acceptance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pyramid = {"unit": 700, "integration": 200, "system_ui": 50, "acceptance": 10}\ntotal = sum(pyramid.values())\nfor level, count in pyramid.items():\n    print(level, round(count / total * 100), "%")',
          explanation: {
            ar: "توزيع توضيحي: قاعدة وحدة واسعة وقمة رحلات صغيرة.",
            en: "Illustrative distribution: wide unit base, small journey top.",
          },
          expectedOutput:
            "unit 73 %\nintegration 21 %\nsystem_ui 5 %\nacceptance 1 %",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل عيب إنتاجي اسأل أين كان يجب أن يُكشف",
            en: "Tip: for each production defect ask where it should have been caught",
          },
          body: {
            ar: "إن كشفته رحلة واجهة وكان قاعدة حساب، أضف اختبار وحدة له؛ هكذا يبنى الهرم من الواقع.",
            en: "If a UI journey caught what was a math rule, add a unit test for it; that is how the pyramid builds from reality.",
          },
        },
      },
      {
        title: {
          ar: "قبول ألفا وبيتا ومستخدم: رضا العمل سؤال مستقل",
          en: "Alpha, beta, and user acceptance: business satisfaction is its own question",
        },
        paragraphs: {
          ar: [
            "قد تعمل قسيمة الخصم تقنيًا بكمال وتفشل قبولًا: مالك المتجر اكتشف أنها لا تستثني المنتجات المخفضة أصلًا كما يحتاج موسميًا، أو أن تقريرها لا يبين كلفة الحملة. هذا ليس عيب كود بل فجوة قيمة ومتطلب، ولا تكشفه وحدة ولا تكامل؛ يكشفه قبول بمعايير عمل حقيقية وسيناريوهات موسمية.",
            "معايير القبول (Acceptance Criteria) تكتب قبل البناء بلغة عمل قابلة للفحص: «قسيمة موسمية لا تطبق على منتج مخفض، ويظهر تقرير الحملة إجمالي الخصم وعدد الطلبات». ألفا داخلية مضبوطة، بيتا خارجية محدودة حقيقية، وUAT اعتماد رسمي. كلها تسأل سؤال الرضا لا سؤال الصحة التقنية وحده.",
          ],
          en: [
            "A discount coupon may work technically perfectly and fail acceptance: the store owner discovers it does not exclude already-discounted products as seasonally needed, or its report does not show campaign cost. That is not a code defect but a value and requirement gap, caught by neither unit nor integration; acceptance with real business criteria and seasonal scenarios catches it.",
            "Acceptance criteria are written before building in checkable business language: 'a seasonal coupon does not apply to discounted products, and the campaign report shows total discount and order count.' Alpha is controlled internal, beta limited real external, UAT formal sign-off. All ask the satisfaction question, not only technical correctness.",
          ],
        },
        code: {
          language: "gherkin",
          snippet:
            "Scenario: seasonal coupon excludes discounted products\n  Given a product already discounted to 80\n  When the owner applies coupon SEASON10\n  Then the price stays 80\n  And the report shows coupon cost 0 for this order",
          explanation: {
            ar: "معيار قبول بلغة عمل قابلة للفحص قبل البناء وبعده.",
            en: "Acceptance criterion in business language, checkable before and after building.",
          },
          expectedOutput:
            "Scenario passes when price stays 80 and report cost is 0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نجاح تقني لا يعني قبول عمل",
            en: "Warning: technical pass does not mean business acceptance",
          },
          body: {
            ar: "منتج يعمل كما كتب ولا يلبي الحاجة فشل قبول، حتى لو كل اختباراته خضراء.",
            en: "A product working as written but missing the need is an acceptance failure, even if all its tests are green.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص كل قاعدة عبر واجهة المتصفح",
          en: "Mistake: checking every rule through the browser UI",
        },
        body: {
          ar: "بطيء وهش وغامض المكان. القواعد في وحدة، والواجهة لرحلات حرجة مجمعة.",
          en: "Slow, fragile, ambiguous location. Rules in unit, UI for assembled critical journeys.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وحدات فقط بلا تكامل ولا نظام",
          en: "Mistake: units only, no integration or system",
        },
        body: {
          ar: "قطع صحيحة منفردة قد تتفاهم خطأ وتفشل رحلة كاملة. الهرم قاعدة لا قاعدة وحدها.",
          en: "Individually correct pieces may disagree and fail a full journey. The pyramid is a base, not base alone.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قبول بلا معايير عمل مكتوبة",
          en: "Mistake: acceptance without written business criteria",
        },
        body: {
          ar: "يصبح القبول ذوقًا متأخرًا وجدلًا. اكتب معايير قبول قابلة للفحص قبل البناء.",
          en: "Acceptance becomes late taste and debate. Write checkable acceptance criteria before building.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الفحوص بمستوياتها",
          en: "Exercise: classify checks by level",
        },
        prompt: {
          ar: "صنّف: (أ) خصم 10% على 100، (ب) حفظ طلب وخصم مخزون، (ج) رحلة شراء كاملة، (د) مالك يجرب حملة موسمية. علل كل تصنيف بسؤال المستوى.",
          en: "Classify: (a) 10% off 100, (b) save order and decrement stock, (c) full purchase journey, (d) owner tries seasonal campaign. Justify each by the level's question.",
        },
        requirements: {
          ar: [
            "مستوى وسؤال معلل لكل فحص.",
            "ذكر أدنى مستوى ممكن لا الأعلى عادة.",
          ],
          en: [
            "Level and justified question per check.",
            "Name the lowest possible level, not the habitual highest.",
          ],
        },
        hint: {
          ar: "اسأل: قطعة وحدها، تعاون أجزاء، منتج كامل، أم رضا عمل؟",
          en: "Ask: piece alone, parts cooperating, whole product, or business satisfaction?",
        },
        solution: {
          language: "text",
          code: "a) Unit - formula alone. b) Integration - order+DB+stock agree.\nc) System - whole journey. d) Acceptance - business value.",
          explanation: {
            ar: "التصنيف بسؤال كل مستوى لا باسم الأداة.",
            en: "Classification by each level's question, not tool name.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح هرمًا مقلوبًا",
          en: "Exercise: fix an inverted pyramid",
        },
        prompt: {
          ar: "فريق لديه 300 رحلة واجهة بطيئة و20 اختبار وحدة، ويتجاهل الفشل المتقلب. اقترح خطة نقل فحوص إلى مستويات أدنى بلا فقدان ثقة.",
          en: "A team has 300 slow UI journeys and 20 unit tests, ignoring flaky failures. Propose a plan moving checks to lower levels without losing confidence.",
        },
        requirements: {
          ar: [
            "تصنيف رحلات الواجهة: قواعد تنقل ورحلات حرجة تبقى.",
            "معيار نجاح: زمن تشغيل وثقة وفشل متقلب.",
          ],
          en: [
            "Classify UI journeys: rules move down, critical journeys stay.",
            "Success criteria: runtime, confidence, flakiness.",
          ],
        },
        hint: {
          ar: "ابدأ بقواعد الحساب والتحقق المتكررة في رحلات كثيرة.",
          en: "Start with math and validation rules repeated across many journeys.",
        },
        solution: {
          language: "text",
          code: "Move discount/tax/validation rules to unit (fast, precise).\nMove API contract checks to integration.\nKeep 15 critical UI journeys: login, buy, pay, refund.\nSuccess: suite minutes not hours, flaky rate near zero.",
          explanation: {
            ar: "نقل الفحص لأدنى مستوى يستعيد السرعة والثقة.",
            en: "Moving checks to the lowest level restores speed and confidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوحدة تسأل عن قطعة، والتكامل عن تعاون، والنظام عن منتج كامل، والقبول عن رضا.",
      "هرم الاختبار قاعدة وحدة واسعة وقمة رحلات صغيرة حرجة فقط.",
      "اكشف كل عيب في أدنى مستوى ممكن سرعة ودقة وكلفة.",
      "ألفا داخلية وبيتا خارجية محدودة وUAT اعتماد بمعايير عمل.",
      "هرم مقلوب بطيء متقلب يقتل الثقة ويعلم الفريق تجاهل الفشل.",
    ],
    takeawaysEn: [
      "Unit asks about a piece, integration cooperation, system whole product, acceptance satisfaction.",
      "The pyramid: wide unit base, small top of critical journeys only.",
      "Catch each defect at the lowest possible level for speed, precision, cost.",
      "Alpha internal, beta limited external, UAT sign-off by business criteria.",
      "An inverted pyramid is slow and flaky, kills trust, and teaches ignoring failure.",
    ],
    glossary: [
      {
        term: "اختبار الوحدة (Unit Test)",
        definition: {
          ar: "فحص أصغر جزء معزول كدالة واحدة بسرعة ودقة.",
          en: "Checking the smallest isolated part, like one function, fast and precisely.",
        },
      },
      {
        term: "اختبار التكامل (Integration Test)",
        definition: {
          ar: "فحص تعاون أجزاء وعقودها وبياناتها معًا.",
          en: "Checking parts cooperating with their contracts and data.",
        },
      },
      {
        term: "اختبار النظام (System Test)",
        definition: {
          ar: "فحص المنتج كاملًا من الخارج في بيئة تشبه الإنتاج.",
          en: "Checking the whole product from outside in a production-like environment.",
        },
      },
      {
        term: "اختبار القبول (Acceptance Test)",
        definition: {
          ar: "فحص رضا العمل والمستخدم بمعايير قبول متفق عليها.",
          en: "Checking business and user satisfaction against agreed criteria.",
        },
      },
      {
        term: "هرم الاختبار (Test Pyramid)",
        definition: {
          ar: "توزيع جهد: وحدات كثيرة سريعة ورحلات واجهة قليلة.",
          en: "Effort distribution: many fast units, few UI journeys.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def total_after_discount(price, rate):\n    return price * (1 - rate)\n\nassert total_after_discount(100, 0.10) == 90\nprint("unit PASS")',
    quiz: [
      {
        questionAr:
          "قاعدة ضريبة خاطئة تكشفها رحلة متصفح بعد 10 دقائق. التحسين الأفضل؟",
        questionEn:
          "A wrong tax rule is caught by a browser journey after 10 minutes. Best improvement?",
        optionsAr: [
          "رحلات متصفح أكثر للقاعدة نفسها",
          "اختبار وحدة لقاعدة الضريبة يكشفها بثوانٍ ومكان دقيق",
          "حذف فحص الضريبة",
          "اختبار قبول فقط",
        ],
        optionsEn: [
          "More browser journeys for the same rule",
          "A unit test for the tax rule catching it in seconds, precisely",
          "Delete tax checking",
          "Acceptance testing only",
        ],
        answer: 1,
        explanationAr: "أدنى مستوى ممكن أسرع وأدق وأرخص لقاعدة حساب.",
        explanationEn:
          "Lowest possible level is fastest, most precise, cheapest for a math rule.",
      },
      {
        questionAr:
          "كل الوحدات ناجحة لكن الطلب لا يحفظ في قاعدة البيانات. أي مستوى فات؟",
        questionEn:
          "All units pass but orders do not save to the database. Which level was missed?",
        optionsAr: [
          "الوحدة فقط مجددًا",
          "ألفا فقط",
          "التكامل بين خدمة الطلبات وقاعدة البيانات",
          "لا مستوى، هذا طبيعي",
        ],
        optionsEn: [
          "Unit only again",
          "Alpha only",
          "Integration between order service and database",
          "No level, this is normal",
        ],
        answer: 2,
        explanationAr: "تعاون الأجزاء سؤال التكامل لا الوحدة المعزولة.",
        explanationEn:
          "Parts cooperating is integration's question, not isolated unit's.",
      },
      {
        questionAr:
          "القسيمة تعمل تقنيًا لكن مالك المتجر رفضها لأنها لا تستثني المخفض. نوع الفشل؟",
        questionEn:
          "Coupon works technically but owner rejects it for not excluding discounted items. Failure type?",
        optionsAr: [
          "فشل وحدة حساب",
          "نجاح كامل بلا ملاحظة",
          "عطل بيئة",
          "فشل قبول: فجوة قيمة ومتطلب عمل",
        ],
        optionsEn: [
          "Unit math failure",
          "Complete success, no note",
          "Environment outage",
          "Acceptance failure: value and business requirement gap",
        ],
        answer: 3,
        explanationAr: "الصحة التقنية لا تعني رضا العمل؛ القبول سؤال مستقل.",
        explanationEn:
          "Technical correctness is not business satisfaction; acceptance is its own question.",
      },
      {
        questionAr: "فريق يتجاهل فشل رحلات واجهة متقلبة يوميًا. التشخيص الأرجح؟",
        questionEn:
          "A team ignores flaky UI journey failures daily. Most likely diagnosis?",
        optionsAr: [
          "هرم مقلوب: واجهة كثيرة بطيئة قتلت الثقة",
          "وحدات كثيرة جدًا",
          "معايير قبول واضحة جدًا",
          "بيئة اختبار مستقرة جدًا",
        ],
        optionsEn: [
          "Inverted pyramid: much slow UI killed trust",
          "Far too many unit tests",
          "Acceptance criteria too clear",
          "Test environment too stable",
        ],
        answer: 0,
        explanationAr: "البطء والتقلب يعلمان الفريق تجاهل الإشارة كلها.",
        explanationEn:
          "Slowness and flakiness teach the team to ignore the whole signal.",
      },
    ],
  },
  {
    slug: "types-of-testing-functional-nonfunctional",
    titleAr:
      "أنواع الاختبار (Test Types): وظيفي وغير وظيفي وتراجع ودخان واستكشافي",
    titleEn:
      "Types of testing: functional, non-functional, regression, smoke, exploratory",
    summaryAr:
      "المستويات تجيب «على أي حجم نفحص؟» والأنواع تجيب «ما صفة الجودة التي نفحصها؟». وظيفي (Functional) يسأل هل يعمل ما يجب، وغير وظيفي (Non-Functional) يسأل كيف يعمل: سرعة وأمان وإتاحة وقابلية استخدام. حولهما أنواع عملية يومية: دخان (Smoke) وسلامة (Sanity) وتراجع (Regression) واستكشافي (Exploratory) وتأكيد إصلاح (Confirmation). نرتبها على متجر سند حتى لا تتحول إلى قائمة مصطلحات محفوظة.",
    summaryEn:
      "Levels answer 'at what size do we check?' and types answer 'which quality attribute do we check?' Functional asks whether it does what it should; non-functional asks how it behaves: speed, security, accessibility, usability. Around them are daily practical types: smoke, sanity, regression, exploratory, and confirmation. We organize them on Sanad Store so they do not become a memorized term list.",
    duration: "80 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "الدرس السابق: مستويات الاختبار وهرمه.",
      "مثالنا الجاري: متجر سند بدخول وسلة وخصم ودفع وبحث.",
    ],
    prerequisitesEn: [
      "Previous lesson: test levels and pyramid.",
      "Running example: Sanad Store with login, cart, discount, payment, search.",
    ],
    objectivesAr: [
      "التمييز بين وظيفي وغير وظيفي بأمثلة صفات جودة محددة.",
      "التمييز بين دخان وسلامة وتراجع وتأكيد إصلاح بتوقيت وهدف كل منها.",
      "تصميم جلسة استكشافية بميثاق (Charter) وحدود زمن وتقرير ملاحظات.",
      "اختيار نوع اختبار مناسب لسؤال جودة معين دون خلط بالمستوى.",
      "بناء مجموعة تراجع (Regression Suite) من عيوب سابقة ورحلات حرجة.",
    ],
    objectivesEn: [
      "Distinguish functional vs non-functional with concrete quality attributes.",
      "Distinguish smoke, sanity, regression, confirmation by timing and goal.",
      "Design an exploratory session with charter, timebox, and notes report.",
      "Choose the right test type for a quality question without mixing levels.",
      "Build a regression suite from past defects and critical journeys.",
    ],
    explanationAr: [
      "الاختبار الوظيفي (Functional Testing) يفحص ماذا يفعل النظام: دخول صحيح يفتح، خصم ينقص، دفع يؤكد طلبًا. الاختبار غير الوظيفي (Non-Functional) يفحص كيف يفعل: كم سرعته تحت حمل، هل يقاوم إساءة أمان، هل يستخدمه قارئ شاشة ولوحة مفاتيح، هل يتحمل أجهزة ومتصفحات، هل يتعافى من عطل. منتج وظيفي صحيح وبطيء أو غير آمن أو غير متاح منتج فاشل في السوق رغم خضرة حالاته الوظيفية.",
      "أنواع عملية تحكم إيقاع اليوم: الدخان (Smoke) فحص سطحي سريع بعد بناء جديد: هل يفتح ويسجل ويشتري أساسيًا أم البناء مكسور فلا نضيع وقتًا؟ السلامة (Sanity) فحص ضيق عميق بعد تغيير صغير: هل إصلاح الخصم يعمل ومنطقه سليم؟ تأكيد الإصلاح (Confirmation/Retest) إعادة حالة العيب نفسه بعد إصلاحه. التراجع (Regression) إعادة فحص ما كان يعمل لنتأكد أن تغييرًا لم يكسره، وهو أوسع وأهم مع كل إصدار.",
      "الاختبار الاستكشافي (Exploratory Testing) تعلم وتصميم وتنفيذ في وقت واحد بيد مختبر فضولي منظم: ميثاق (Charter) يحدد منطقة وهدفًا، وحد زمني كساعة، وملاحظات وأدلة، ثم تقرير بما غطي ووجد. ليس عشوائية؛ خبرة المختبر توجهه إلى زوايا لم تخطر لحالات مكتوبة: تكديس قسائم، تراجع متصفح أثناء دفع، جلستان متزامنتان. الحالات المكتوبة تحرس المعروف، والاستكشاف يصطاد المجهول.",
      "صفات غير وظيفية لها دروس متخصصة لاحقة في هذا الكورس: أداء وحمل، أمان، إتاحة، توافق أجهزة ومتصفحات، قابلية استخدام. ترتيبها في خطة بحسب خطر المنتج: متجر يبيع في موسم تخفيضات أداؤه حرج، وتطبيق مصرفي أمانه حرج، وخدمة حكومية إتاحتها التزام. النوع اختيار سؤال جودة، والمستوى اختيار حجم فحص؛ فأمان قد يفحص بوحدة تحقق أو رحلة نظام، وأداء قد يفحص API أو صفحة كاملة.",
    ],
    explanationEn: [
      "Functional testing checks what the system does: correct login opens, discount reduces, payment confirms an order. Non-functional checks how it does it: speed under load, resistance to security abuse, screen reader and keyboard usability, device and browser tolerance, recovery from failure. A functionally correct product that is slow, insecure, or inaccessible fails in the market despite green functional cases.",
      "Practical types govern the day's rhythm: smoke is a quick shallow check after a new build—does it open, log in, buy basically, or is the build broken so we waste no time? Sanity is a narrow deep check after a small change—is the discount fix working and logically sound? Confirmation/retest reruns the defect's own case after its fix. Regression rechecks what used to work to ensure a change did not break it, wider and more important with every release.",
      "Exploratory testing is learning, design, and execution at once by a curious organized tester: a charter defining area and goal, a timebox like one hour, notes and evidence, then a report of coverage and findings. It is not randomness; tester experience steers it to corners written cases never imagined: coupon stacking, browser back during payment, two concurrent sessions. Written cases guard the known; exploration hunts the unknown.",
      "Non-functional attributes get specialized lessons later in this course: performance and load, security, accessibility, device/browser compatibility, usability. Order them in the plan by product risk: a store selling in sale season has critical performance, a banking app critical security, a government service accessibility as obligation. Type chooses the quality question, level chooses check size; security may be checked by a validation unit or system journey, performance by API or full page.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دخان سريع بعد بناء جديد",
          en: "Start here: an easy example first — quick smoke after a new build",
        },
        paragraphs: {
          ar: [
            "وصل بناء جديد لمتجر سند. قبل تشغيل مئات الحالات، فحص دخان من أربع خطوات حرجة: الصفحة تفتح، الدخول يعمل، إضافة للسلة تعمل، صفحة الدفع تفتح. إن فشل أي منها فالبناء مكسور ويعود فورًا دون إضاعة يوم في حالات تفصيلية على أساس منهار. الدخان بوابة قبول بناء لا إثبات جودة كاملة.",
            "شرح سطرًا سطرًا: (1) checks قاموس فحوص دخان وقيمها True أو False بحسب ما لاحظته. (2) for name, ok in checks.items() يمر على كل فحص باسمه ونتيجته. (3) print تطبع PASS أو FAIL بجانب الاسم باستعمال شرط مختصر. (4) السطر الأخير يطبع الحكم العام: كلها ناجحة أم بناء مرفوض. غيّر checkout إلى False ولاحظ انقلاب الحكم؛ بوابة واحدة فاشلة تكفي لرفض البناء.",
          ],
          en: [
            "A new Sanad Store build arrived. Before running hundreds of cases, a four-step critical smoke check: home opens, login works, add to cart works, checkout opens. If any fails, the build is broken and returns immediately without wasting a day on detailed cases over a collapsed base. Smoke is a build acceptance gate, not proof of full quality.",
            "Line by line: (1) checks is a dictionary of smoke checks with True/False as observed. (2) for name, ok in checks.items() iterates each check with name and result. (3) print shows PASS or FAIL beside the name via a short conditional. (4) The last line prints the overall verdict: all pass or build rejected. Change checkout to False and watch the verdict flip; one failed gate suffices to reject the build.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'checks = {"home": True, "login": True, "add_to_cart": True, "checkout": True}\nfor name, ok in checks.items():\n    print(name, "PASS" if ok else "FAIL")\nprint("BUILD ACCEPTED" if all(checks.values()) else "BUILD REJECTED")',
          explanation: {
            ar: "فحص دخان سريع يقرر قبول البناء أو رفضه قبل الاختبار التفصيلي.",
            en: "Quick smoke check deciding build acceptance before detailed testing.",
          },
          expectedOutput:
            "home PASS\nlogin PASS\nadd_to_cart PASS\ncheckout PASS\nBUILD ACCEPTED",
        },
        table: {
          title: {
            ar: "قرار: أي نوع لسؤالي وتوقيتي؟",
            en: "Decision: which type for my question and timing?",
          },
          headers: {
            ar: ["السؤال/التوقيت", "النوع", "مثال متجر سند"],
            en: ["Question/timing", "Type", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: [
                "هل البناء الجديد حي أساسيًا؟",
                "دخان (Smoke)",
                "فتح ودخول وسلة ودفع سطحيًا",
              ],
              cellsEn: [
                "Is the new build basically alive?",
                "Smoke",
                "Open, login, cart, checkout shallowly",
              ],
            },
            {
              cellsAr: [
                "هل إصلاح صغير منطقي سليم؟",
                "سلامة (Sanity)",
                "خصم مصلح على ثلاث قيم حدية",
              ],
              cellsEn: [
                "Is a small fix logically sound?",
                "Sanity",
                "Fixed discount on three boundary values",
              ],
            },
            {
              cellsAr: [
                "هل عيب بعينه أصلح؟",
                "تأكيد (Confirmation)",
                "إعادة حالة الخصم 110 نفسها",
              ],
              cellsEn: [
                "Is a specific defect fixed?",
                "Confirmation",
                "Rerun the exact 110 discount case",
              ],
            },
            {
              cellsAr: [
                "هل كسر التغيير ما كان يعمل؟",
                "تراجع (Regression)",
                "رحلات دخول وشراء ودفع حرجة",
              ],
              cellsEn: [
                "Did change break what worked?",
                "Regression",
                "Critical login, buy, pay journeys",
              ],
            },
            {
              cellsAr: [
                "ما المجهول في منطقة خطرة؟",
                "استكشافي (Exploratory)",
                "ميثاق تكديس قسائم ساعة واحدة",
              ],
              cellsEn: [
                "What is unknown in a risky area?",
                "Exploratory",
                "One-hour coupon-stacking charter",
              ],
            },
            {
              cellsAr: [
                "كيف يتصرف تحت ضغط/إساءة؟",
                "غير وظيفي",
                "حمل موسمي وأمان وإتاحة",
              ],
              cellsEn: [
                "How does it behave under pressure/abuse?",
                "Non-functional",
                "Seasonal load, security, accessibility",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النوع سؤال جودة والمستوى حجم فحص",
            en: "Note: type is quality question, level is check size",
          },
          body: {
            ar: "أمان على مستوى وحدة أو نظام كلاهما أمان؛ لا تخلط تصنيفين في محور واحد.",
            en: "Security at unit or system level is still security; do not mix two classifications on one axis.",
          },
        },
      },
      {
        title: {
          ar: "مجموعة التراجع: ذاكرة الفريق ضد كسر القديم",
          en: "Regression suite: the team's memory against breaking the old",
        },
        paragraphs: {
          ar: [
            "كل عيب إنتاجي أو مهم يتحول إلى حالة تراجع دائمة، وكل رحلة حرجة تدخل المجموعة، ثم تعمل المجموعة مع كل بناء مهم آليًا قدر الإمكان. هكذا يتعلم النظام من أخطائه ولا يعيدها. مجموعة تراجع تنمو بلا مراجعة تصبح بطيئة مكررة؛ راجعها دوريًا: احذف المكرر، وانقل القواعد لوحدة، وأبق رحلات حرجة قليلة سريعة موثوقة.",
            "أولوية التراجع بالمخاطر والقرب من التغيير: تغيير في الدفع يشغل تراجع دفع وسلة وطلبات أولًا، لا كل شيء بعمق متساوٍ دائمًا. لكن قبل إطلاق كبير تعمل المجموعة الحرجة كاملة. وثق زمن المجموعة وثقتها؛ مجموعة تستغرق ساعات وتتقلب لن تعمل عند الحاجة الحقيقية.",
          ],
          en: [
            "Every production or important defect becomes a permanent regression case, every critical journey joins the suite, and the suite runs with every important build, automated as much as possible. That is how the system learns from its mistakes and does not repeat them. A regression suite growing without review becomes slow and duplicated; review periodically: delete duplicates, move rules to unit, keep few fast reliable critical journeys.",
            "Regression priority by risk and proximity to change: a payment change runs payment, cart, and order regression first, not everything equally deep always. But before a major release the full critical suite runs. Document suite duration and reliability; a suite taking hours and flaking will not run when truly needed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'regression = ["login", "discount-110-bug", "checkout", "refund"]\nchanged = "discount"\nselected = [c for c in regression if changed in c or c in ("login", "checkout")]\nprint(selected)',
          explanation: {
            ar: "اختيار تراجع قريب من التغيير مع رحلات حرجة دائمة.",
            en: "Selecting regression near the change plus permanent critical journeys.",
          },
          expectedOutput: "['login', 'discount-110-bug', 'checkout']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل عيب مهم يترك حالة تراجع خلفه",
            en: "Tip: every important defect leaves a regression case behind",
          },
          body: {
            ar: "إصلاح بلا حالة تراجع دعوة لعودة العيب نفسه في إصدار لاحق بصمت.",
            en: "A fix without a regression case invites the same defect back silently in a later release.",
          },
        },
      },
      {
        title: {
          ar: "جلسة استكشافية بميثاق: فضول منظم لا تجول عشوائي",
          en: "Exploratory session with a charter: organized curiosity, not random wandering",
        },
        paragraphs: {
          ar: [
            "ميثاق جيد: «استكشف تكديس القسائم والخصومات لمدة ساعة لاكتشاف إجمالي سالب أو خصم مزدوج، ببيانات QA، وسجل كل تركيبة ونتيجتها». أثناء الجلسة تعلم وعدل اتجاهك بحسب ما تجد، وفي النهاية تقرير: مناطق غطيت، عيوب وجدت، أسئلة بقيت، وحالات مكتوبة تقترح إضافتها. الزمن المحدد يحمي الاستكشاف من التحول إلى تجول لا نهائي.",
            "الاستكشاف قوي حيث المتطلبات ناقصة أو المنطقة معقدة أو الوقت ضيق، وضعيف كدليل تغطية وحيد لأنه يعتمد على من نفذه. امزجه بحالات مكتوبة: المكتوب يثبت المعروف قابلًا للإعادة، والمستكشف يوسع الخريطة ويغذي حالات جديدة. مختبر عظيم يجيد الاثنين ويعرف متى يستخدم كلًا.",
          ],
          en: [
            "A good charter: 'Explore coupon and discount stacking for one hour to discover negative totals or double discounts, with QA data, recording every combination and result.' During the session learn and adjust direction by findings; at the end report: areas covered, defects found, questions remaining, and written cases to add. The timebox protects exploration from becoming endless wandering.",
            "Exploration is strong where requirements are incomplete, area complex, or time tight, and weak as sole coverage evidence because it depends on who ran it. Mix it with written cases: written proves the known repeatably, exploratory expands the map and feeds new cases. A great tester masters both and knows when to use each.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Charter: explore coupon stacking for negative/double totals\nTimebox: 60 min | Env: QA | Data: SAVE10, SEASON20, free-shipping\nNotes: combo -> total -> verdict, screenshot on anomaly\nReport: covered combos, defects, open questions, new cases",
          explanation: {
            ar: "ميثاق استكشافي بمنطقة وهدف وزمن وبيانات وتقرير.",
            en: "Exploratory charter with area, goal, timebox, data, and report.",
          },
          expectedOutput:
            "Session ready: charter, 60 min, QA data, report template",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: استكشاف بلا ملاحظات لا يترك أثرًا",
            en: "Warning: exploration without notes leaves no trace",
          },
          body: {
            ar: "ما لم يسجل لا يثبت تغطية ولا يعاد ولا يبنى عليه؛ سجل التركيبات والنتائج والأدلة أثناء الجلسة.",
            en: "Unrecorded work proves no coverage, cannot repeat, and builds nothing; record combinations, results, evidence during the session.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وظيفي فقط وإهمال كيف يعمل النظام",
          en: "Mistake: functional only, ignoring how the system behaves",
        },
        body: {
          ar: "بطء وأمان وإتاحة وتوافق صفات إطلاق حقيقية. خطط غير الوظيفي بحسب خطر المنتج.",
          en: "Speed, security, accessibility, compatibility are real release attributes. Plan non-functional by product risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط دخان بتراجع كامل",
          en: "Mistake: confusing smoke with full regression",
        },
        body: {
          ar: "الدخان بوابة سريعة سطحية، والتراجع حماية واسعة لما كان يعمل. لكل منهما توقيت وهدف.",
          en: "Smoke is a quick shallow gate; regression is broad protection of what worked. Each has timing and goal.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: استكشاف عشوائي بلا ميثاق ولا تقرير",
          en: "Mistake: random exploration with no charter or report",
        },
        body: {
          ar: "الفضول المنظم بميثاق وزمن وملاحظات ينتج أدلة وحالات؛ التجول ينتج انطباعات.",
          en: "Organized curiosity with charter, timebox, and notes produces evidence and cases; wandering produces impressions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف بأسئلة الجودة",
          en: "Exercise: classify by quality questions",
        },
        prompt: {
          ar: "صنّف كل فحص بنوعه: (أ) بحث يعيد منتجًا صحيحًا، (ب) بحث تحت ألف مستخدم، (ج) قارئ شاشة يقرأ السلة، (د) إعادة رحلة شراء بعد تغيير دفع، (هـ) ساعة تكديس قسائم بميثاق.",
          en: "Classify each check by type: (a) search returns correct product, (b) search under a thousand users, (c) screen reader reads cart, (d) rerun purchase journey after payment change, (e) one-hour coupon stacking with charter.",
        },
        requirements: {
          ar: ["نوع وسؤال جودة لكل فحص.", "تمييز وظيفي من غير وظيفي صراحة."],
          en: [
            "Type and quality question per check.",
            "Explicit functional vs non-functional distinction.",
          ],
        },
        hint: {
          ar: "ماذا يفعل أم كيف يفعل؟ وتوقيت الفحص وهدفه؟",
          en: "What it does or how? And check timing and goal?",
        },
        solution: {
          language: "text",
          code: "a) Functional. b) Non-functional performance.\nc) Non-functional accessibility. d) Regression.\ne) Exploratory with charter.",
          explanation: {
            ar: "التصنيف بسؤال الجودة والتوقيت لا بالأداة.",
            en: "Classification by quality question and timing, not tool.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ميثاق استكشافي لبحث المتجر",
          en: "Exercise: exploratory charter for store search",
        },
        prompt: {
          ar: "اكتب ميثاقًا لاستكشاف بحث متجر سند: منطقة وهدف وزمن وبيانات وأسئلة بداية وتقرير متوقع.",
          en: "Write a charter to explore Sanad Store search: area, goal, timebox, data, starting questions, expected report.",
        },
        requirements: {
          ar: [
            "هدف قابل للحكم لا «جرّب البحث».",
            "بيانات عربية وإنجليزية وأخطاء إملائية ضمن الأسئلة.",
          ],
          en: [
            "A judgeable goal, not 'try search'.",
            "Arabic, English, and typo data among questions.",
          ],
        },
        hint: {
          ar: "فكر في عربي بلا همزات، ومرادفات، وفلاتر متناقضة.",
          en: "Think Arabic without hamza, synonyms, contradictory filters.",
        },
        solution: {
          language: "text",
          code: "Charter: explore Arabic/English search + filters, 45 min, QA.\nGoal: find empty/wrong results for valid product names.\nData: hamza variants, typos, synonyms, price+brand filters.\nReport: queries tried, defects, new written cases.",
          explanation: {
            ar: "ميثاق منظم يحول الفضول إلى أدلة وحالات.",
            en: "Organized charter turning curiosity into evidence and cases.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوظيفي يسأل ماذا يفعل، وغير الوظيفي يسأل كيف يفعل سرعة وأمانًا وإتاحة.",
      "الدخان بوابة بناء سريعة، والسلامة فحص تغيير ضيق، والتأكيد إعادة عيب مصلح.",
      "التراجع ذاكرة الفريق: كل عيب مهم ورحلة حرجة حالة دائمة.",
      "الاستكشافي فضول منظم بميثاق وزمن وملاحظات يصطاد المجهول.",
      "النوع سؤال جودة، والمستوى حجم فحص؛ لا تخلط المحورين.",
    ],
    takeawaysEn: [
      "Functional asks what it does; non-functional how: speed, security, accessibility.",
      "Smoke is a quick build gate, sanity a narrow change check, confirmation a fixed-defect rerun.",
      "Regression is team memory: every important defect and critical journey a permanent case.",
      "Exploratory is organized curiosity with charter, timebox, notes hunting the unknown.",
      "Type is quality question, level is check size; do not mix the axes.",
    ],
    glossary: [
      {
        term: "الاختبار الوظيفي (Functional Testing)",
        definition: {
          ar: "فحص ماذا يفعل النظام وفق المتطلبات.",
          en: "Checking what the system does per requirements.",
        },
      },
      {
        term: "الاختبار غير الوظيفي (Non-Functional Testing)",
        definition: {
          ar: "فحص كيف يعمل: أداء وأمان وإتاحة وتوافق.",
          en: "Checking how it behaves: performance, security, accessibility, compatibility.",
        },
      },
      {
        term: "فحص الدخان (Smoke Test)",
        definition: {
          ar: "فحص سطحي سريع لقبول بناء جديد أو رفضه.",
          en: "Quick shallow check to accept or reject a new build.",
        },
      },
      {
        term: "اختبار التراجع (Regression Testing)",
        definition: {
          ar: "إعادة فحص ما كان يعمل بعد تغيير لاكتشاف كسره.",
          en: "Rechecking what worked after a change to detect breakage.",
        },
      },
      {
        term: "الاختبار الاستكشافي (Exploratory Testing)",
        definition: {
          ar: "تعلم وتصميم وتنفيذ متزامن بميثاق وحد زمني وملاحظات.",
          en: "Simultaneous learning, design, execution with charter, timebox, notes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'checks = {"home": True, "login": True, "add_to_cart": True, "checkout": True}\nfor name, ok in checks.items():\n    print(name, "PASS" if ok else "FAIL")\nprint("BUILD ACCEPTED" if all(checks.values()) else "BUILD REJECTED")',
    quiz: [
      {
        questionAr: "بناء جديد لا يفتح صفحة الدخول أصلًا. الإجراء الصحيح؟",
        questionEn:
          "New build does not even open the login page. Correct action?",
        optionsAr: [
          "تشغيل كل حالات التراجع كاملة",
          "اعتباره ناجحًا لأن الكود جديد",
          "رفض البناء بفحص دخان فاشل دون إضاعة وقت تفصيلي",
          "جلسة استكشافية أسبوعًا",
        ],
        optionsEn: [
          "Run all regression cases fully",
          "Pass it because code is new",
          "Reject build on failed smoke without wasting detailed time",
          "A week-long exploratory session",
        ],
        answer: 2,
        explanationAr:
          "الدخان بوابة قبول بناء؛ الأساس المنهار لا يبنى عليه تفصيل.",
        explanationEn:
          "Smoke is the build gate; detail is not built on a collapsed base.",
      },
      {
        questionAr: "أصلح عيب خصم 110 وأعدت حالته نفسها فنجحت. هذا؟",
        questionEn:
          "Discount 110 defect fixed and its exact case rerun passes. This is?",
        optionsAr: [
          "دخان بناء جديد فقط",
          "قبول بيتا",
          "لا حاجة لأي فحص آخر أبدًا",
          "تأكيد إصلاح، ويبقى تراجع حوله مطلوبًا",
        ],
        optionsEn: [
          "Only new-build smoke",
          "Beta acceptance",
          "No other check ever needed",
          "Confirmation, with regression around it still needed",
        ],
        answer: 3,
        explanationAr:
          "التأكيد يثبت العيب أصلح، والتراجع يثبت الإصلاح لم يكسر جيرانه.",
        explanationEn:
          "Confirmation proves the defect fixed; regression proves the fix broke no neighbors.",
      },
      {
        questionAr:
          "بحث صحيح النتائج لكنه يستغرق 20 ثانية تحت حمل الموسم. نوع الفشل؟",
        questionEn:
          "Search results correct but takes 20 seconds under seasonal load. Failure type?",
        optionsAr: [
          "غير وظيفي: أداء، رغم صحة الوظيفة",
          "وظيفي فقط",
          "لا فشل ما دامت النتائج صحيحة",
          "فشل قبول ألفا حتمًا",
        ],
        optionsEn: [
          "Non-functional performance, despite correct function",
          "Functional only",
          "No failure if results are correct",
          "Necessarily alpha acceptance failure",
        ],
        answer: 0,
        explanationAr: "كيف يعمل تحت ضغط سؤال غير وظيفي مستقل عن ماذا يفعل.",
        explanationEn:
          "How it behaves under pressure is non-functional, independent of what it does.",
      },
      {
        questionAr: "جلسة استكشافية جيدة تتميز بماذا؟",
        questionEn: "A good exploratory session is distinguished by what?",
        optionsAr: [
          "تجول بلا هدف ولا تسجيل",
          "ميثاق وحد زمني وملاحظات وتقرير وحالات جديدة",
          "إعادة حالات مكتوبة حرفيًا فقط",
          "غياب أي حد زمني",
        ],
        optionsEn: [
          "Wandering with no goal or recording",
          "Charter, timebox, notes, report, and new cases",
          "Only rerunning written cases literally",
          "Absence of any timebox",
        ],
        answer: 1,
        explanationAr: "التنظيم يحول الفضول إلى أدلة قابلة للبناء عليها.",
        explanationEn:
          "Organization turns curiosity into evidence to build on.",
      },
    ],
  },
];
