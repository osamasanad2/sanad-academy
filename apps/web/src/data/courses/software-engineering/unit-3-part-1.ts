import type { CourseLesson } from "@/data/course-types";

export const softwareEngineeringUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "software-quality-metrics",
    titleAr:
      "جودة البرمجيات وقياسها: نماذج جودة ومقاييس وتحليل ساكن (Software quality and metrics)",
    titleEn:
      "Software quality and its measurement: quality models, metrics, and static analysis",
    summaryAr:
      "ما لا يُقاس لا يُدار، وما يُقاس خطأ يُلاعب. ستتعلم نماذج جودة ISO 25010، ومقاييس منتج وعملية، وكثافة عيوب ومهلة إصلاح، وتحليلًا ساكنًا ومراجعات، وكيف تبني لوحة جودة تقود قرارات لا مسرحية أرقام.",
    summaryEn:
      "What is not measured is not managed, and what is measured wrongly is gamed. You will learn ISO 25010 quality models, product and process metrics, defect density and fix lead time, static analysis and reviews, and how to build a quality dashboard driving decisions, not number theater.",
    duration: "60 دقيقة",
    source: "https://www.iso.org/standard/35733.html",
    prerequisitesAr: [
      "اختبار برمجيات ومستوياته وتغطية شيفرة.",
      "خصائص جودة من درس هندسة البرمجيات الأول.",
      "قراءة متوسطات ونسب بصورة أساسية.",
    ],
    prerequisitesEn: [
      "Software testing, its levels, and code coverage.",
      "Quality attributes from the first software engineering lesson.",
      "Basic reading of averages and percentages.",
    ],
    objectivesAr: [
      "وصف خصائص نموذج جودة ISO 25010 الرئيسة.",
      "التمييز بين مقاييس منتج وعملية ومشروع.",
      "حساب كثافة عيوب ومعدل هروب عيوب وتفسيرهما.",
      "استخدام تحليل ساكن ومراجعات كبوابات جودة مبكرة.",
      "تصميم لوحة جودة بمقاييس تقاوم التلاعب.",
    ],
    objectivesEn: [
      "Describe main ISO 25010 quality model characteristics.",
      "Distinguish product, process, and project metrics.",
      "Compute defect density and defect escape rate and interpret them.",
      "Use static analysis and reviews as early quality gates.",
      "Design a quality dashboard with metrics resisting gaming.",
    ],
    explanationAr: [
      "جودة البرمجيات (Software Quality) مطابقة متطلبات وخصائص معلنة وضمنية وحاجة مستخدم. نموذج ISO/IEC 25010 يصنف خصائص منتج: ملاءمة وظيفية، كفاءة أداء، توافق، قابلية استخدام، موثوقية، أمن، قابلية صيانة، وقابلية نقل. نموذج بلا أولويات سياق قائمة أمنيات؛ منتج طبي وبنكي ولعبة يرتبونها مختلفًا تمامًا.",
      "مقاييس منتج تقيس النظام نفسه: كثافة عيوب، تعقيد، تغطية، أداء. مقاييس عملية تقيس طريقة العمل: مهلة تغيير، معدل فشل نشر، زمن استعادة. مقاييس مشروع تقيس خطة: انحراف موعد وكلفة. خلط الأنواع يقود قرارات خاطئة: سرعة عملية عالية بمنتج معيب ليست جودة.",
      "كثافة العيوب (Defect Density) عيوب لكل وحدة حجم كألف سطر أو نقطة وظيفية؛ تقارن وحدات وإصدارات بحذر سياق. معدل هروب العيوب (Defect Escape Rate) نسبة عيوب اكتُشفت بعد إطلاق إلى كل العيوب؛ يقيس فعالية بوابات قبل إطلاق. مهلة إصلاح عيب حرج تقيس استجابة لا مجرد عدّ.",
      "تحليل ساكن (Static Analysis) فحص شيفرة دون تنفيذ: أنماط عيوب وأمن وتعقيد وأسلوب بأدوات Lint وSAST. مراجعات بشرية تكشف قصدًا وتصميمًا لا تراه أدوات. بوابات جودة (Quality Gates) شروط آلية قبل دمج أو نشر: اختبارات ناجحة، لا عيوب أمن حرجة جديدة، تغطية منطق حرج لا تنخفض. مقياس يصبح هدفًا يُلاعب؛ قانون غودهارت يحذر.",
    ],
    explanationEn: [
      "Software quality is conformance to stated and implied requirements and user need. The ISO/IEC 25010 model classifies product characteristics: functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, and portability. A model without context priorities is a wish list; a medical product, a bank, and a game rank them completely differently.",
      "Product metrics measure the system itself: defect density, complexity, coverage, performance. Process metrics measure how work flows: change lead time, deployment failure rate, recovery time. Project metrics measure the plan: schedule and cost variance. Mixing types misleads decisions: high process speed with a defective product is not quality.",
      "Defect density is defects per size unit such as thousand lines or function points; it compares modules and releases with context caution. Defect escape rate is the share of defects found after launch among all defects; it measures pre-launch gate effectiveness. Critical defect fix lead time measures responsiveness, not mere counting.",
      "Static analysis examines code without execution: defect patterns, security, complexity, and style via lint and SAST tools. Human reviews reveal intent and design tools cannot see. Quality gates are automated conditions before merge or deployment: passing tests, no new critical security defects, critical-logic coverage not decreasing. A metric becoming a target gets gamed; Goodhart's Law warns.",
    ],
    sections: [
      {
        title: {
          ar: "مقاييس عيوب تحسب وتفسر بسياق (Defect metrics)",
          en: "Defect metrics computed and interpreted in context",
        },
        paragraphs: {
          ar: [
            "وحدة دفع 4000 سطر فيها 12 عيبًا مكتشفًا قبل إطلاق و3 بعده: كثافة عيوب 3 لكل ألف سطر، ومعدل هروب 20%. مقارنة بوحدة تقارير أقل حرجية بلا سياق ظلم؛ قارن اتجاه وحدة بنفسها عبر إصدارات وحرجية عيوب لا عددها فقط. عيب أمن واحد قد يزن مئة عيب تجميلي.",
            "مقاييس تدفق DORA: تكرار نشر، مهلة تغيير من التزام لإنتاج، معدل فشل تغيير، وزمن استعادة خدمة. فرق عالية أداء تنشر متكررًا بفشل أقل واستعادة أسرع؛ سرعة واستقرار معًا لا مقايضة حتمية بينهما عند انضباط هندسي.",
          ],
          en: [
            "A payment module of 4000 lines with 12 defects found before launch and 3 after: defect density 3 per thousand lines, escape rate 20%. Comparing with a less critical reports module without context is injustice; compare a module's trend across releases and defect severity, not count only. One security defect may outweigh a hundred cosmetic ones.",
            "DORA flow metrics: deployment frequency, change lead time from commit to production, change failure rate, and service recovery time. High-performing teams deploy frequently with less failure and faster recovery; speed and stability together, not an inevitable trade-off under engineering discipline.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'defect_before, defect_after, kloc = 12, 3, 4.0\ndensity = (defect_before + defect_after) / kloc\nescape = defect_after / (defect_before + defect_after) * 100\nprint(f"defect density: {density:.2f} per KLOC")\nprint(f"escape rate: {escape:.0f}% found after launch")\nprint("interpret with severity and module criticality")',
          explanation: {
            ar: "حساب كثافة عيوب ومعدل هروب وتفسيرهما بسياق.",
            en: "Computing defect density and escape rate, interpreting in context.",
          },
          expectedOutput:
            "defect density: 3.75 per KLOC\nescape rate: 20% found after launch\ninterpret with severity and module criticality",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس جودة أتابع؟ (Decision: which quality metric?)",
            en: "Decision: which quality metric to track?",
          },
          headers: {
            ar: ["السؤال", "المقياس", "قرار يقوده"],
            en: ["Question", "Metric", "Decision it drives"],
          },
          rows: [
            {
              cellsAr: [
                "هل تفلت عيوب لمستخدمين؟",
                "معدل هروب بحرجية",
                "تقوية بوابات قبل إطلاق",
              ],
              cellsEn: [
                "Do defects escape to users?",
                "Escape rate by severity",
                "Strengthen pre-launch gates",
              ],
            },
            {
              cellsAr: [
                "هل نصلح حرجًا بسرعة؟",
                "مهلة إصلاح حرج p90",
                "مناوبة ومراجعة عاجلة",
              ],
              cellsEn: [
                "Do we fix critical fast?",
                "Critical fix lead time p90",
                "On-call and urgent review",
              ],
            },
            {
              cellsAr: [
                "هل نشرنا آمن متكرر؟",
                "معدل فشل تغيير وتكرار نشر",
                "إصدارات أصغر وأتمتة أكثر",
              ],
              cellsEn: [
                "Is our deployment safely frequent?",
                "Change failure rate and deploy frequency",
                "Smaller releases, more automation",
              ],
            },
            {
              cellsAr: [
                "أين منطق حرج بلا حماية؟",
                "تغطية فروع منطق حرج",
                "اختبارات موجهة لمناطق خطر",
              ],
              cellsEn: [
                "Where is critical logic unprotected?",
                "Critical-logic branch coverage",
                "Targeted tests for risk areas",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مقياس هدف يُلاعب",
            en: "Warning: a metric as target gets gamed",
          },
          body: {
            ar: "مكافأة عدد عيوب مغلقة تشجع تقسيم عيوب وتافهها؛ قس أثرًا وهروبًا وحرجية.",
            en: "Rewarding closed-defect count encourages splitting and trivial defects; measure impact, escape, and severity.",
          },
        },
      },
      {
        title: {
          ar: "تحليل ساكن ومراجعات وبوابات جودة (Static analysis and gates)",
          en: "Static analysis, reviews, and quality gates",
        },
        paragraphs: {
          ar: [
            "أدوات Lint وSAST في CI تلتقط أنماطًا: متغير غير مستخدم، حقن محتمل، سر مكتوب في شيفرة، تعقيد دالة مفرط. اضبط قواعد بفريق وابدأ بتحذيرات لا حظر شامل يوقف عملًا؛ بوابة تمنع عيوبًا حرجة جديدة لا دينًا قديمًا كله دفعة واحدة.",
            "مراجعة بشرية ترى ما لا تراه أداة: متطلب مساء فهمه، تصميم يخنق توسعًا، اختبار شكلي بلا تأكيد. جودة بوابات متعددة الطبقات: تحليل ساكن آلي، مراجعة زميل، اختبارات، ومراقبة إنتاج؛ كل طبقة تلتقط عيوبًا تفلت من غيرها كنموذج جبن سويسري.",
          ],
          en: [
            "Lint and SAST tools in CI catch patterns: unused variable, potential injection, secret written in code, excessive function complexity. Tune rules with the team and start with warnings, not total blocking stopping work; a gate prevents new critical defects, not all old debt at once.",
            "Human review sees what tools cannot: a misunderstood requirement, design choking scale, a formal test without assertion. Multi-layer quality gates: automated static analysis, peer review, tests, and production monitoring; each layer catches defects escaping others, like the Swiss cheese model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'gate = {\n    "tests pass": True,\n    "no new critical SAST findings": True,\n    "critical-logic coverage not decreased": False,\n    "one review approval": True,\n}\nfor check, ok in gate.items():\n    print(f"{\'PASS\' if ok else \'BLOCK\'}  {check}")\nprint("merge blocked until coverage gate passes")',
          explanation: {
            ar: "بوابة جودة آلية قبل دمج بشروط قابلة فحص.",
            en: "Automated quality gate before merging with checkable conditions.",
          },
          expectedOutput:
            "PASS  tests pass\nPASS  no new critical SAST findings\nBLOCK  critical-logic coverage not decreased\nPASS  one review approval\nmerge blocked until coverage gate passes",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بوابة تمنع جديدًا حرجًا لا قديمًا كله",
            en: "Tip: gate blocks new critical, not all old",
          },
          body: {
            ar: "حظر شامل بدين قديم يعطل فريقًا فيعطل البوابة؛ امنع تدهورًا جديدًا وسدد قديمًا تدريجيًا.",
            en: "Total blocking on old debt stalls a team into disabling the gate; prevent new deterioration and repay old gradually.",
          },
        },
      },
      {
        title: {
          ar: "لوحة جودة تقود قرارًا لا مسرحية (Quality dashboard)",
          en: "A quality dashboard driving decisions, not theater",
        },
        paragraphs: {
          ar: [
            "لوحة جودة نافعة قليلة مقاييس مرتبطة بقرارات: هروب عيوب بحرجية، مهلة إصلاح حرج، معدل فشل نشر، زمن استعادة، وتغطية منطق حرج باتجاه زمني. كل مقياس بمالك وحد تنبيه وإجراء عند تجاوزه؛ رقم بلا إجراء زخرفة اجتماعات.",
            "راجع مقاييس نفسها دوريًا: هل ما زالت تقيس جودة أم أصبحت هدفًا ملاعبًا؟ هل تخفي حرجية خلف متوسطات؟ متوسط مهلة إصلاح يخفي عيبًا حرجًا واحدًا بعمر شهر؛ اعرض توزيعًا وذيلًا أقصى لا متوسطًا مريحًا فقط.",
          ],
          en: [
            "A useful quality dashboard has few metrics tied to decisions: defect escape by severity, critical fix lead time, deployment failure rate, recovery time, and critical-logic coverage as a time trend. Each metric has an owner, alert threshold, and action when exceeded; a number without action is meeting decoration.",
            "Review the metrics themselves periodically: do they still measure quality or become a gamed target? Do they hide severity behind averages? Average fix lead time hides one critical defect aged a month; show distribution and worst tail, not only a comfortable average.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'dashboard = [\n    ("escape rate (critical)", "4%", "alert > 5%", "strengthen pre-launch gates"),\n    ("critical fix lead time p90", "26h", "alert > 48h", "add on-call reviewer"),\n    ("change failure rate", "8%", "alert > 15%", "smaller releases"),\n    ("recovery time p90", "55m", "alert > 2h", "rehearse rollback"),\n]\nfor metric, value, alert, action in dashboard:\n    print(f"{metric:30s} {value:6s} {alert:14s} -> {action}")',
          explanation: {
            ar: "لوحة جودة بمقاييس وحدود تنبيه وإجراءات مقابلة.",
            en: "Quality dashboard with metrics, alert thresholds, and corresponding actions.",
          },
          expectedOutput:
            "escape rate (critical)         4%     alert > 5%     -> strengthen pre-launch gates\ncritical fix lead time p90     26h    alert > 48h    -> add on-call reviewer\nchange failure rate            8%     alert > 15%    -> smaller releases\nrecovery time p90              55m    alert > 2h     -> rehearse rollback",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: متوسط مريح يخفي ذيلًا خطيرًا",
            en: "Note: a comfortable average hides a dangerous tail",
          },
          body: {
            ar: "اعرض نسبة مئوية تسعين وأقصى قيمة مع متوسط؛ حوادث تسكن ذيول توزيع.",
            en: "Show ninetieth percentile and maximum with the average; incidents live in distribution tails.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكافأة عدد عيوب مغلقة",
          en: "Mistake: rewarding closed-defect count",
        },
        body: {
          ar: "يشجع تقسيم عيوب وتافهها وإهمال حرج صعب؛ قس هروبًا وحرجية وأثرًا.",
          en: "Encourages splitting and trivial defects, neglecting hard critical ones; measure escape, severity, and impact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة كثافة عيوب بلا سياق حرجية",
          en: "Mistake: comparing defect density without criticality context",
        },
        body: {
          ar: "وحدة دفع وتقارير تجميلية لا تتساويان؛ قارن اتجاهًا وحرجية داخل سياق.",
          en: "Payment and cosmetic reports modules are not equal; compare trend and severity in context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة جودة بلا مالك وإجراء",
          en: "Mistake: quality gate without owner and action",
        },
        body: {
          ar: "تنبيه بلا مسؤول وخطوة تالية ضجيج يُتجاهل حتى حادث حقيقي.",
          en: "An alert without an owner and next step is noise ignored until a real incident.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب وفسر مقاييس عيوب (Exercise: compute defect metrics)",
          en: "Exercise: compute and interpret defect metrics",
        },
        prompt: {
          ar: "وحدة 6000 سطر: 18 عيبًا قبل إطلاق و6 بعده، منها حرجان بعد إطلاق. احسب كثافة عيوب ومعدل هروب، وفسر بسياق حرجية واقترح إجراءً.",
          en: "A 6000-line module: 18 defects before launch and 6 after, including 2 critical after launch. Compute defect density and escape rate, interpret with severity context, and propose an action.",
        },
        requirements: {
          ar: [
            "حساب صحيح لكثافة وهروب مع وحدات.",
            "إجراء مرتبط بحرجية عيوب هاربة لا عددها فقط.",
          ],
          en: [
            "Correct density and escape calculation with units.",
            "Action tied to escaped defect severity, not count only.",
          ],
        },
        hint: {
          ar: "كثافة لكل ألف سطر، وهروب نسبة بعد إطلاق من الكل.",
          en: "Density per thousand lines; escape is after-launch share of total.",
        },
        solution: {
          language: "python",
          code: 'before, after, kloc = 18, 6, 6.0\nprint(f"density = {(before+after)/kloc:.1f} defects/KLOC")\nprint(f"escape rate = {after/(before+after)*100:.0f}%")\nprint("2 critical escaped: strengthen acceptance and security gates")',
          explanation: {
            ar: "مقاييس محسوبة ومفسرة بحرجية وإجراء مقابل.",
            en: "Metrics computed and interpreted by severity with a corresponding action.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم لوحة جودة صغيرة (Exercise: design a small dashboard)",
          en: "Exercise: design a small quality dashboard",
        },
        prompt: {
          ar: "لمنصة دروس صمم لوحة بأربعة مقاييس: قيمة حالية متخيلة وحد تنبيه ومالك وإجراء عند تجاوز لكل مقياس.",
          en: "For a lessons platform design a dashboard with four metrics: imagined current value, alert threshold, owner, and action on exceeding for each.",
        },
        requirements: {
          ar: [
            "أربعة مقاييس بأنواع مختلفة منتج وعملية.",
            "مالك وإجراء صريحان لكل مقياس.",
          ],
          en: [
            "Four metrics of different types, product and process.",
            "Explicit owner and action per metric.",
          ],
        },
        hint: {
          ar: "تجنب مقياسًا يُلاعب بسهولة كعدد أسطر شيفرة.",
          en: "Avoid an easily gamed metric like lines of code count.",
        },
        solution: {
          language: "python",
          code: 'dashboard = [\n    ("critical escape rate", "3%", ">5%", "QA lead", "add acceptance gate"),\n    ("change failure rate", "10%", ">15%", "release manager", "smaller releases"),\n    ("recovery time p90", "40m", ">2h", "on-call", "rehearse rollback"),\n    ("critical coverage trend", "82%", "decreasing", "tech lead", "targeted tests"),\n]\nfor row in dashboard:\n    print(" | ".join(row))',
          explanation: {
            ar: "لوحة مقاييس قليلة بمالكين وحدود وإجراءات.",
            en: "Small metrics dashboard with owners, thresholds, and actions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جودة خصائص ISO 25010 مرتبة أولويات بسياق منتج لا قائمة أمنيات.",
      "مقاييس منتج وعملية ومشروع مختلفة أسئلة وقرارات.",
      "هروب عيوب بحرجية يقيس بوابات قبل إطلاق بصدق.",
      "تحليل ساكن ومراجعة واختبار ومراقبة طبقات جبن سويسري متكاملة.",
      "مقياس يصبح هدفًا يُلاعب؛ اربطه بقرار ومالك وإجراء.",
    ],
    takeawaysEn: [
      "ISO 25010 quality characteristics prioritized by product context, not a wish list.",
      "Product, process, and project metrics differ in questions and decisions.",
      "Defect escape by severity honestly measures pre-launch gates.",
      "Static analysis, review, testing, and monitoring are complementary Swiss-cheese layers.",
      "A metric becoming a target gets gamed; tie it to decision, owner, and action.",
    ],
    glossary: [
      {
        term: "كثافة عيوب (Defect Density)",
        definition: {
          ar: "كثافة عيوب: عيوب لكل وحدة حجم كألف سطر شيفرة.",
          en: "Defects per size unit such as thousand lines of code.",
        },
      },
      {
        term: "معدل هروب عيوب (Defect Escape Rate)",
        definition: {
          ar: "معدل هروب عيوب: نسبة عيوب اكتُشفت بعد إطلاق من كل العيوب.",
          en: "Share of defects found after launch among all defects.",
        },
      },
      {
        term: "تحليل ساكن (Static Analysis)",
        definition: {
          ar: "تحليل ساكن: فحص شيفرة دون تنفيذ لأنماط عيوب وأمن وتعقيد.",
          en: "Examining code without execution for defect, security, and complexity patterns.",
        },
      },
      {
        term: "بوابة جودة (Quality Gate)",
        definition: {
          ar: "بوابة جودة: شروط آلية قبل دمج أو نشر تمنع تدهورًا حرجًا.",
          en: "Automated conditions before merge or deployment preventing critical deterioration.",
        },
      },
      {
        term: "قانون غودهارت (Goodhart's Law)",
        definition: {
          ar: "قانون غودهارت: مقياس يصبح هدفًا يفقد صدقه كمقياس.",
          en: "A measure becoming a target ceases to be a good measure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — quality demo: speed and stability together\ndora = {"deploy frequency": "daily", "change lead time": "4 hours",\n        "change failure rate": "8%", "recovery time": "55 minutes"}\nfor metric, value in dora.items():\n    print(f"{metric:22s} {value}")\nprint("fast and stable is an engineering discipline outcome")',
    quiz: [
      {
        questionAr: "وحدة فيها 20 عيبًا قبل إطلاق و5 بعده. معدل هروبها؟",
        questionEn:
          "A module has 20 defects before launch and 5 after. Its escape rate?",
        optionsAr: [
          "20% من كل العيوب اكتُشفت بعد إطلاق",
          "5% فقط",
          "25% حتمًا",
          "لا يمكن حسابه أبدًا",
        ],
        optionsEn: [
          "20% of all defects found after launch",
          "Only 5%",
          "Certainly 25%",
          "Can never be computed",
        ],
        answer: 0,
        explanationAr: "هروب = بعد إطلاق مقسومًا على الكل: 5 على 25 تساوي 20%.",
        explanationEn:
          "Escape equals after launch divided by total: 5 over 25 equals 20%.",
      },
      {
        questionAr: "مكافأة فريق بعدد عيوب مغلقة شهريًا. خطر غودهارت؟",
        questionEn:
          "Rewarding a team by monthly closed-defect count. Goodhart risk?",
        optionsAr: [
          "جودة تتحسن حتمًا",
          "تقسيم عيوب واختيار تافهها وإهمال حرج صعب",
          "عيوب تختفي تلقائيًا",
          "لا أثر سلوكي إطلاقًا",
        ],
        optionsEn: [
          "Quality certainly improves",
          "Splitting defects, choosing trivial ones, neglecting hard critical ones",
          "Defects vanish automatically",
          "No behavioral effect at all",
        ],
        answer: 1,
        explanationAr: "مقياس هدف يغير سلوكًا نحو رقم لا نحو جودة حقيقية.",
        explanationEn:
          "A target metric changes behavior toward the number, not real quality.",
      },
      {
        questionAr: "بوابة جودة تمنع كل دمج بسبب دين قديم ضخم. إصلاحها؟",
        questionEn:
          "A quality gate blocks all merging due to huge old debt. Its fix?",
        optionsAr: [
          "حذف البوابة نهائيًا بلا بديل",
          "تجاهل كل تنبيهاتها سرًا",
          "تجميد منتج سنة كاملة",
          "منع عيوب حرجة جديدة وسداد قديم تدريجيًا بمالك وخطة",
        ],
        optionsEn: [
          "Delete the gate forever with no replacement",
          "Secretly ignore all its alerts",
          "Freeze the product a full year",
          "Block new critical defects and repay old gradually with owner and plan",
        ],
        answer: 3,
        explanationAr: "بوابة قابلة عيش تمنع تدهورًا جديدًا وتسدد قديمًا بجرعات.",
        explanationEn:
          "A livable gate prevents new deterioration and repays old debt in doses.",
      },
      {
        questionAr:
          "متوسط مهلة إصلاح ممتاز لكن عيبًا حرجًا بعمر شهر مخفي. الدرس؟",
        questionEn:
          "Excellent average fix lead time but a month-old critical defect hidden. The lesson?",
        optionsAr: [
          "المتوسط يكفي دائمًا",
          "احذف العيب من إحصاء",
          "اعرض توزيعًا وذيلًا أقصى p90 لا متوسطًا مريحًا فقط",
          "أغلق العيب شكليًا",
        ],
        optionsEn: [
          "The average always suffices",
          "Delete the defect from statistics",
          "Show distribution and worst tail p90, not only a comfortable average",
          "Close the defect formally",
        ],
        answer: 2,
        explanationAr: "حوادث تسكن ذيول توزيع تخفيها متوسطات مطمئنة.",
        explanationEn:
          "Incidents live in distribution tails hidden by reassuring averages.",
      },
    ],
  },
  {
    slug: "estimation-planning-risk",
    titleAr:
      "التقدير والتخطيط وإدارة المخاطر في مشاريع البرمجيات (Estimation, planning, risk)",
    titleEn: "Estimation, planning, and risk management in software projects",
    summaryAr:
      "تقدير متفائل بلا نطاق عدم يقين وصفة تأخر وصراع. ستتعلم لماذا تقديرات البرمجيات صعبة، وتقنيات تقدير بقياس ونقاط قصة وPERT، وتخطيطًا بمراحل واحتياطي، وسجل مخاطر باحتمال وأثر واستجابة، وتواصل تقدير بصدق مع أصحاب مصلحة.",
    summaryEn:
      "An optimistic estimate without an uncertainty range is a recipe for delay and conflict. You will learn why software estimation is hard, estimation techniques by analogy, story points, and PERT, planning with milestones and buffer, a risk register with probability, impact, and response, and communicating estimates honestly with stakeholders.",
    duration: "60 دقيقة",
    source:
      "https://www.pmi.org/learning/library/software-estimation-techniques-7306",
    prerequisitesAr: [
      "قصص مستخدم وقائمة منتج مرتبة.",
      "دورة حياة ونماذج عمليات وبوابات مراحل.",
      "حساب متوسطات ونطاقات بصورة أساسية.",
    ],
    prerequisitesEn: [
      "User stories and an ordered product backlog.",
      "Lifecycle, process models, and phase gates.",
      "Basic averages and ranges calculation.",
    ],
    objectivesAr: [
      "شرح مصادر عدم يقين تقدير برمجيات ومخروط عدم اليقين.",
      "تقدير بقياس تاريخي ونقاط قصة وسرعة فريق.",
      "حساب تقدير PERT ثلاثي النقاط ونطاق ثقة.",
      "بناء خطة بمراحل واعتماديات واحتياطي مخاطر.",
      "إدارة سجل مخاطر باحتمال وأثر واستجابة ومالك.",
    ],
    objectivesEn: [
      "Explain software estimation uncertainty sources and the cone of uncertainty.",
      "Estimate by historical analogy, story points, and team velocity.",
      "Compute a three-point PERT estimate and confidence range.",
      "Build a plan with milestones, dependencies, and risk buffer.",
      "Manage a risk register with probability, impact, response, and owner.",
    ],
    explanationAr: [
      "تقدير البرمجيات صعب لأن عملًا معرفيًا غير مرئي ومتطلبات تتغير واعتماديات خفية وتفاؤل بشري منهجي. مخروط عدم اليقين (Cone of Uncertainty): تقدير بداية مشروع قد يخطئ بأربعة أضعاف، ويضيق مع تعلم ونماذج وشرائح منجزة. تقدير نقطة واحدة بلا نطاق ادعاء يقين كاذب؛ قدّم نطاقًا بافتراضات صريحة.",
      "تقنيات تقدير: قياس تاريخي بمشاريع مشابهة منجزة فعليًا، تفكيك عمل لمهام صغيرة تقدّر وتجمع، نقاط قصة (Story Points) حجم نسبي بتعقيد وجهد وعدم يقين لا ساعات، وسرعة فريق (Velocity) نقاط منجزة بدورة تتنبأ بدورات قادمة بنطاق. تقدير جماعي ببوكر تخطيط يكشف افتراضات مختلفة بين مقدرين.",
      "تقدير ثلاثي النقاط PERT: متفائل ومرجح ومتشائم، ومتوسط مرجح (متفائل + 4×مرجح + متشائم) مقسومًا على 6. يجبر تفكيرًا في سيناريو سيئ منسي: اعتماديات تتأخر ومرض ومراجعات وبيئة تنكسر. خطة بلا احتياطي مخاطر خطة تفترض عالمًا مثاليًا لا يسكنه مشروع.",
      "إدارة مخاطر (Risk Management) تحديد وتقييم احتمال وأثر واستجابة ومالك ومراقبة: تجنب أو تخفيف أو نقل أو قبول واعٍ. سجل مخاطر حي يراجع أسبوعيًا: اعتماد مزود دفع، مهندس وحيد يعرف نظامًا، متطلب تنظيمي متغير. خطر بلا مالك واستجابة أمنية بأن لا يحدث.",
    ],
    explanationEn: [
      "Software estimation is hard because knowledge work is invisible, requirements change, dependencies hide, and human optimism is systematic. The cone of uncertainty: an early project estimate may err fourfold, narrowing with learning, prototypes, and completed slices. A single-point estimate without a range claims false certainty; present a range with explicit assumptions.",
      "Estimation techniques: historical analogy with actually completed similar projects, decomposing work into small tasks estimated and summed, story points as relative size by complexity, effort, and uncertainty not hours, and team velocity, points completed per iteration predicting future iterations as a range. Group estimation by planning poker reveals differing assumptions among estimators.",
      "Three-point PERT estimation: optimistic, most likely, and pessimistic, with weighted mean (optimistic + 4×most likely + pessimistic) divided by 6. It forces thinking about a forgotten bad scenario: delayed dependencies, illness, reviews, broken environments. A plan without risk buffer assumes a perfect world no project inhabits.",
      "Risk management identifies, assesses probability and impact, response, owner, and monitoring: avoid, mitigate, transfer, or consciously accept. A living risk register reviewed weekly: payment provider dependency, a single engineer knowing a system, changing regulatory requirement. A risk without owner and response is a hope it does not happen.",
    ],
    sections: [
      {
        title: {
          ar: "مخروط عدم يقين وتقدير بنطاق (Cone of uncertainty)",
          en: "Cone of uncertainty and range estimation",
        },
        paragraphs: {
          ar: [
            "في فكرة أولية قدّر «3 إلى 12 شهرًا بافتراض نطاق كذا وفريق كذا»؛ بعد نموذج أولي وشرائح منجزة يضيق نطاق بثقة مبررة. ضغط إدارة لرقم واحد مبكر ينتج رقمًا سيُحاسب عليه فريق كوعد، فيتضخم تقدير دفاعيًا أو ينهار موعد لاحقًا. صدق نطاق يحمي ثقة الطرفين.",
            "افتراضات تقدير تُكتب: نطاق ثابت، مزود دفع متاح، مهندسان متفرغان، لا متطلب تنظيمي جديد. تغير افتراض يعيد تقديرًا مشروعًا لا فشل فريق. تقدير بلا افتراضات رقم يتيم لا يمكن الدفاع عنه أو مراجعته.",
          ],
          en: [
            "At initial idea estimate 3 to 12 months assuming such scope and team; after a prototype and completed slices the range narrows with justified confidence. Management pressure for one early number produces a number a team is held to as a promise, so estimates inflate defensively or dates collapse later. An honest range protects both sides' trust.",
            "Estimate assumptions are written: fixed scope, payment provider available, two dedicated engineers, no new regulatory requirement. A changed assumption legitimately re-estimates, not a team failure. An estimate without assumptions is an orphan number that cannot be defended or reviewed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stages = [("initial idea", "0.25x to 4x"), ("requirements approved", "0.5x to 2x"),\n          ("prototype done", "0.67x to 1.5x"), ("half slices shipped", "0.8x to 1.25x")]\nfor stage, cone in stages:\n    print(f"{stage:24s} uncertainty {cone}")\nprint("estimate as range + assumptions, narrow by learning")',
          explanation: {
            ar: "مخروط عدم يقين يضيق مع تعلم وشرائح منجزة.",
            en: "Cone of uncertainty narrowing with learning and completed slices.",
          },
          expectedOutput:
            "initial idea             uncertainty 0.25x to 4x\nrequirements approved    uncertainty 0.5x to 2x\nprototype done           uncertainty 0.67x to 1.5x\nhalf slices shipped      uncertainty 0.8x to 1.25x\nestimate as range + assumptions, narrow by learning",
        },
        table: {
          title: {
            ar: "قرار: أي تقنية تقدير؟ (Decision: which estimation technique?)",
            en: "Decision: which estimation technique?",
          },
          headers: {
            ar: ["السياق", "التقنية", "لماذا"],
            en: ["Context", "Technique", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مشاريع مشابهة منجزة ببيانات فعلية",
                "قياس تاريخي",
                "واقع سابق يهزم تفاؤل حاضر",
              ],
              cellsEn: [
                "Similar completed projects with actual data",
                "Historical analogy",
                "Past reality beats present optimism",
              ],
            },
            {
              cellsAr: [
                "قائمة قصص وفريق مستقر بدورات",
                "نقاط قصة وسرعة",
                "تنبؤ بنطاق من إنجاز فعلي",
              ],
              cellsEn: [
                "Story backlog and stable team with iterations",
                "Story points and velocity",
                "Range forecast from actual completion",
              ],
            },
            {
              cellsAr: [
                "مهمة بخطر ذيل طويل",
                "PERT ثلاثي نقاط",
                "متشائم صريح يرفع تقديرًا بواقعية",
              ],
              cellsEn: [
                "Task with long risk tail",
                "Three-point PERT",
                "Explicit pessimistic raises estimate realistically",
              ],
            },
            {
              cellsAr: [
                "عمل كبير غامض متعدد اعتماديات",
                "تفكيك وورشة تقدير جماعي",
                "افتراضات مختلفة تظهر وتُناقش",
              ],
              cellsEn: [
                "Large vague work, many dependencies",
                "Decomposition and group estimation workshop",
                "Differing assumptions surface and are discussed",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رقم واحد مبكر وعد كاذب",
            en: "Warning: one early number is a false promise",
          },
          body: {
            ar: "قدّم نطاقًا وافتراضات وموعد إعادة تقدير بعد تعلم؛ يقين مدعى ينفجر لاحقًا.",
            en: "Present a range, assumptions, and a re-estimation date after learning; claimed certainty explodes later.",
          },
        },
      },
      {
        title: {
          ar: "نقاط قصة وسرعة وتنبؤ بنطاق (Story points and velocity)",
          en: "Story points, velocity, and range forecasting",
        },
        paragraphs: {
          ar: [
            "نقاط قصة حجم نسبي: قصة مرجعية بنقطتين تقارن بها قصص تعقيدًا وجهدًا وعدم يقين، لا تحويل ثابت لساعات يختلف بمهندس. سرعة فريق متوسط نقاط منجزة فعلًا بدورات أخيرة؛ قائمة 120 نقطة وسرعة 20 إلى 30 تعني 4 إلى 6 دورات تنبؤًا بنطاق صادق.",
            "سرعة مقياس تخطيط فريق لا أداء أفراد؛ مكافأة نقاط أعلى تضخم تقديرات وتلاعب مقياسًا. قارن فريقًا بنفسه عبر زمن وسياق ثابت، لا فرقًا مختلفة بتعريفات نقاط مختلفة.",
          ],
          en: [
            "Story points are relative size: a reference story of two points against which stories compare in complexity, effort, and uncertainty, not a fixed conversion to hours varying by engineer. Team velocity is average points actually completed in recent iterations; a 120-point backlog with velocity 20 to 30 means 4 to 6 iterations, an honest range forecast.",
            "Velocity is a team planning measure, not individual performance; rewarding higher points inflates estimates and games the metric. Compare a team with itself over time in stable context, not different teams with different point definitions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'backlog_points = 120\nvelocity_low, velocity_high = 20, 30\nprint(f"backlog: {backlog_points} points")\nprint(f"forecast: {backlog_points/velocity_high:.0f} to {backlog_points/velocity_low:.0f} iterations")\nprint("range forecast from actual velocity, not a promised date")',
          explanation: {
            ar: "تنبؤ دورات بنطاق من سرعة فريق فعلية.",
            en: "Iteration forecast as a range from actual team velocity.",
          },
          expectedOutput:
            "backlog: 120 points\nforecast: 4 to 6 iterations\nrange forecast from actual velocity, not a promised date",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سرعة للتخطيط لا لمحاكمة أفراد",
            en: "Tip: velocity for planning, not judging individuals",
          },
          body: {
            ar: "ربط نقاط بمكافأة يضخم تقديرات ويدمر صدق تنبؤ الفريق كله.",
            en: "Tying points to reward inflates estimates and destroys the whole team's forecast honesty.",
          },
        },
      },
      {
        title: {
          ar: "PERT وسجل مخاطر حي (PERT and risk register)",
          en: "PERT and a living risk register",
        },
        paragraphs: {
          ar: [
            "مهمة متفائل 4 أيام ومرجح 7 ومتشائم 16: PERT يساوي (4+28+16)/6 أي 8 أيام، أعلى من مرجح لأن ذيل خطر طويل. احتياطي خطة يغطي مخاطر معروفة بلا تضخيم كل مهمة سرًا؛ احتياطي ظاهر يدار بوعي ويُستهلك بأسباب موثقة.",
            "سجل مخاطر: خطر وسبب واحتمال وأثر ودرجة واستجابة ومالك وموعد مراجعة. استجابات: تجنب بتغيير نطاق، تخفيف بنموذج أولي مبكر، نقل بعقد أو تأمين، قبول باحتياطي واعٍ. خطر عالي بلا استجابة قبل حدوثه إهمال موثق.",
          ],
          en: [
            "A task optimistic 4 days, most likely 7, pessimistic 16: PERT equals (4+28+16)/6, that is 8 days, above most likely because the risk tail is long. Plan buffer covers known risks without secretly inflating every task; visible buffer is managed consciously and consumed for documented reasons.",
            "Risk register: risk, cause, probability, impact, score, response, owner, and review date. Responses: avoid by changing scope, mitigate by early prototype, transfer by contract or insurance, accept with conscious buffer. A high risk without response before it happens is documented negligence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'optimistic, likely, pessimistic = 4, 7, 16\npert = (optimistic + 4*likely + pessimistic) / 6\nprint(f"PERT estimate: {pert:.1f} days (likely alone was {likely})")\nrisks = [("payment provider delay", 0.4, 9), ("key engineer leaves", 0.2, 10),\n         ("regulatory change", 0.3, 7)]\nfor name, probability, impact in risks:\n    print(f"{name:26s} score {probability*impact:.1f}")',
          explanation: {
            ar: "تقدير PERT ودرجات مخاطر باحتمال في أثر.",
            en: "PERT estimate and risk scores by probability times impact.",
          },
          expectedOutput:
            "PERT estimate: 8.0 days (likely alone was 7)\npayment provider delay     score 3.6\nkey engineer leaves        score 2.0\nregulatory change          score 2.1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: احتياطي ظاهر يدار، مخفي يضخم",
            en: "Note: visible buffer is managed, hidden inflates",
          },
          body: {
            ar: "احتياطي مخاطر معلن بمالك وأسباب استهلاك أصدق من تضخيم سري لكل مهمة.",
            en: "Declared risk buffer with owner and consumption reasons is honester than secretly inflating every task.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقدير يتحول وعدًا تعاقديًا صامتًا",
          en: "Mistake: estimate silently becomes contractual promise",
        },
        body: {
          ar: "فرّق تقديرًا تنبؤيًا والتزامًا؛ التزام يحتاج نطاقًا واحتياطي وثمن تغير.",
          en: "Distinguish forecast estimate from commitment; commitment needs scope, buffer, and change price.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان عمل غير برمجي في تقدير",
          en: "Mistake: forgetting non-coding work in estimates",
        },
        body: {
          ar: "مراجعات واختبار ونشر وتوثيق واجتماعات ودعم جزء حقيقي من مدة تسليم.",
          en: "Reviews, testing, deployment, documentation, meetings, and support are a real part of delivery duration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة بلا اعتماديات خارجية ظاهرة",
          en: "Mistake: plan without visible external dependencies",
        },
        body: {
          ar: "مزود وموافقة قانونية وبيانات عميل قد توقف مسارًا حرجًا؛ ارسمها ومالكها وموعدها.",
          en: "Provider, legal approval, and client data can stop a critical path; draw them with owner and date.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقدير PERT وخطة احتياطي (Exercise: PERT and buffer)",
          en: "Exercise: PERT estimate and buffer plan",
        },
        prompt: {
          ar: "ثلاث مهام بمتفائل ومرجح ومتشائم من عندك: احسب PERT كل مهمة ومجموع خطة واحتياطي مخاطر ظاهرًا مبررًا.",
          en: "Three tasks with optimistic, most likely, and pessimistic values of your own: compute each task's PERT, plan total, and a justified visible risk buffer.",
        },
        requirements: {
          ar: [
            "حساب PERT صحيح لثلاث مهام ومجموع.",
            "احتياطي ظاهر بسبب مخاطر مسماة لا نسبة عمياء.",
          ],
          en: [
            "Correct PERT calculation for three tasks and total.",
            "Visible buffer justified by named risks, not a blind percentage.",
          ],
        },
        hint: {
          ar: "PERT يساوي متفائل زائد أربعة مرجح زائد متشائم مقسومًا على ستة.",
          en: "PERT equals optimistic plus four times most likely plus pessimistic, divided by six.",
        },
        solution: {
          language: "python",
          code: 'tasks = [("API", 3, 5, 10), ("UI", 4, 6, 12), ("migration", 2, 4, 9)]\ntotal = 0\nfor name, o, m, p in tasks:\n    pert = (o + 4*m + p) / 6\n    total += pert\n    print(f"{name:10s} PERT {pert:.1f} days")\nprint(f"plan total {total:.1f} days + visible buffer for provider delay")',
          explanation: {
            ar: "تقديرات PERT بمجموع خطة واحتياطي مخاطر ظاهر.",
            en: "PERT estimates with plan total and visible risk buffer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل مخاطر مشروع (Exercise: project risk register)",
          en: "Exercise: project risk register",
        },
        prompt: {
          ar: "لمنصة دفع اكتب أربعة مخاطر: سبب واحتمال وأثر ودرجة واستجابة ومالك لكل خطر.",
          en: "For a payment platform write four risks: cause, probability, impact, score, response, and owner per risk.",
        },
        requirements: {
          ar: [
            "أربعة مخاطر كاملة الحقول ودرجات محسوبة.",
            "استجابة واحدة على الأقل تخفيف بنموذج أولي مبكر.",
          ],
          en: [
            "Four risks with complete fields and computed scores.",
            "At least one mitigation response by early prototype.",
          ],
        },
        hint: {
          ar: "درجة خطر احتمال مضروبًا في أثر على مقياس موحد.",
          en: "Risk score is probability multiplied by impact on a unified scale.",
        },
        solution: {
          language: "python",
          code: 'risks = [\n    ("provider integration delay", 0.4, 9, "prototype in week 1", "tech lead"),\n    ("regulatory change", 0.3, 8, "compliance review monthly", "product owner"),\n    ("key engineer leaves", 0.2, 10, "pairing and decision records", "eng manager"),\n    ("peak load failure", 0.3, 9, "load test before campaign", "SRE"),\n]\nfor name, prob, impact, response, owner in risks:\n    print(f"{name:28s} score {prob*impact:.1f} | {response} | {owner}")',
          explanation: {
            ar: "سجل مخاطر بدرجات واستجابات ومالكين صريحين.",
            en: "Risk register with scores, responses, and explicit owners.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقدير بنطاق وافتراضات أصدق من رقم واحد مدعي يقين.",
      "مخروط عدم يقين يضيق بتعلم ونماذج وشرائح منجزة.",
      "نقاط قصة وسرعة فريق تنبؤ بنطاق لا محاكمة أفراد.",
      "PERT يجبر تفكيرًا في سيناريو متشائم منسي.",
      "خطر بلا مالك واستجابة أمنية؛ سجل حي يراجع أسبوعيًا.",
    ],
    takeawaysEn: [
      "A range estimate with assumptions is honester than one number claiming certainty.",
      "The cone of uncertainty narrows with learning, prototypes, and completed slices.",
      "Story points and team velocity forecast as a range, not individual judgment.",
      "PERT forces thinking about a forgotten pessimistic scenario.",
      "A risk without owner and response is a hope; a living register is reviewed weekly.",
    ],
    glossary: [
      {
        term: "مخروط عدم اليقين (Cone of Uncertainty)",
        definition: {
          ar: "مخروط عدم اليقين: خطأ تقدير واسع مبكرًا يضيق مع تعلم.",
          en: "Wide early estimation error narrowing with learning.",
        },
      },
      {
        term: "نقاط قصة (Story Points)",
        definition: {
          ar: "نقاط قصة: حجم نسبي بتعقيد وجهد وعدم يقين لا ساعات.",
          en: "Relative size by complexity, effort, and uncertainty, not hours.",
        },
      },
      {
        term: "سرعة فريق (Velocity)",
        definition: {
          ar: "سرعة فريق: نقاط منجزة فعلًا بدورة للتنبؤ بنطاق.",
          en: "Points actually completed per iteration for range forecasting.",
        },
      },
      {
        term: "تقدير PERT (PERT Estimate)",
        definition: {
          ar: "تقدير PERT: متوسط مرجح متفائل ومرجح ومتشائم.",
          en: "Weighted mean of optimistic, most likely, and pessimistic.",
        },
      },
      {
        term: "سجل مخاطر (Risk Register)",
        definition: {
          ar: "سجل مخاطر: مخاطر باحتمال وأثر واستجابة ومالك ومراجعة.",
          en: "Risks with probability, impact, response, owner, and review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — estimation demo: forecast range, not promise\nbacklog, velocities = 90, [18, 22, 20, 24]\navg = sum(velocities) / len(velocities)\nprint(f"average velocity {avg:.0f} points/iteration")\nprint(f"forecast {backlog/max(velocities):.1f} to {backlog/min(velocities):.1f} iterations")\nprint("communicate range + assumptions + re-estimate date")',
    quiz: [
      {
        questionAr:
          "بداية مشروع تقدير «ستة أشهر بالضبط» بلا نطاق وافتراضات. المشكلة؟",
        questionEn:
          "At project start an estimate of exactly six months with no range or assumptions. The problem?",
        optionsAr: [
          "تقدير مثالي دائمًا",
          "ادعاء يقين كاذب في أوسع مخروط عدم يقين",
          "نطاق يضعف إدارة",
          "افتراضات لا تهم أبدًا",
        ],
        optionsEn: [
          "Always a perfect estimate",
          "False certainty claim at the widest cone of uncertainty",
          "A range weakens management",
          "Assumptions never matter",
        ],
        answer: 1,
        explanationAr:
          "تقدير مبكر بنطاق وافتراضات وموعد إعادة تقدير بعد تعلم أصدق.",
        explanationEn:
          "An early range estimate with assumptions and re-estimation after learning is honester.",
      },
      {
        questionAr: "مهمة متفائل 2 ومرجح 5 ومتشائم 14. تقدير PERT؟",
        questionEn:
          "Task optimistic 2, most likely 5, pessimistic 14. PERT estimate?",
        optionsAr: ["5 أيام بالضبط", "7 أيام", "14 يومًا", "6 أيام"],
        optionsEn: ["Exactly 5 days", "7 days", "14 days", "6 days"],
        answer: 3,
        explanationAr:
          "(2 + 20 + 14) مقسومًا على 6 يساوي 6؛ ذيل خطر يرفع تقديرًا.",
        explanationEn:
          "(2 + 20 + 14) divided by 6 equals 6; risk tail raises the estimate.",
      },
      {
        questionAr: "قائمة 100 نقطة وسرعة فريق 20-25 بدورة. تنبؤ سليم؟",
        questionEn:
          "Backlog 100 points, team velocity 20-25 per iteration. Sound forecast?",
        optionsAr: [
          "تاريخ مضمون بيوم محدد",
          "دورة واحدة بضغط فريق",
          "4 إلى 5 دورات بنطاق وافتراضات ثابتة",
          "لا يمكن تنبؤ إطلاقًا",
        ],
        optionsEn: [
          "Guaranteed date on a specific day",
          "One iteration by pressuring the team",
          "4 to 5 iterations as a range with stable assumptions",
          "Forecasting is impossible at all",
        ],
        answer: 2,
        explanationAr: "سرعة فعلية تعطي نطاق دورات صادقًا لا وعد تاريخ.",
        explanationEn:
          "Actual velocity gives an honest iteration range, not a date promise.",
      },
      {
        questionAr: "خطر عالي الدرجة بلا مالك ولا استجابة في سجل. الحكم؟",
        questionEn:
          "A high-score risk with no owner or response in the register. Judgment?",
        optionsAr: [
          "إهمال موثق؛ عيّن مالكًا واستجابة وموعد مراجعة فورًا",
          "إدارة مخاطر مثالية",
          "الخطر يختفي بتسجيله",
          "مالك غير مهم أبدًا",
        ],
        optionsEn: [
          "Documented negligence; assign owner, response, and review date immediately",
          "Perfect risk management",
          "Risk vanishes by being registered",
          "Owner never matters",
        ],
        answer: 0,
        explanationAr: "تسجيل خطر بداية؛ قيمة إدارة في استجابة ومالك ومراقبة.",
        explanationEn:
          "Registering a risk is the start; management value is response, owner, and monitoring.",
      },
    ],
  },
  {
    slug: "agile-scrum-kanban-teams",
    titleAr:
      "Agile وScrum وKanban لفرق البرمجيات عمليًا (Agile, Scrum, Kanban in practice)",
    titleEn: "Agile, Scrum, and Kanban for software teams in practice",
    summaryAr:
      "رشاقة حقيقية تدفق قيمة وتغذية راجعة سريعة لا اجتماعات كثيرة. ستتعلم Scrum بأدوار وأحداث ومخرجات، وKanban بحدود عمل جارٍ وتدفق، واختيار إطار بسياق عمل، وقياس تدفق بمهلة وزمن دورة، وتجنب رشاقة شكلية بلا منتج عامل.",
    summaryEn:
      "Real agility is value flow and fast feedback, not many meetings. You will learn Scrum with roles, events, and artifacts, Kanban with work-in-progress limits and flow, choosing a framework by work context, measuring flow by lead and cycle time, and avoiding formal agility without a working product.",
    duration: "60 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "قصص مستخدم وقائمة منتج ونقاط قصة وسرعة.",
      "بيان Agile وقيمه من درس نماذج العمليات.",
      "كورس Agile متخصص لاحق يعمق هذا المدخل العملي.",
    ],
    prerequisitesEn: [
      "User stories, product backlog, story points, and velocity.",
      "Agile Manifesto and its values from the process models lesson.",
      "A later specialized Agile course deepens this practical introduction.",
    ],
    objectivesAr: [
      "وصف أدوار Scrum وأحداثه ومخرجاته بدقة.",
      "تطبيق Kanban بحدود عمل جارٍ وسحب عمل.",
      "اختيار Scrum أو Kanban بسياق عمل فريق.",
      "قياس تدفق بمهلة وزمن دورة وإنتاجية.",
      "اكتشاف رشاقة شكلية وإصلاحها بمنتج عامل وتغذية راجعة.",
    ],
    objectivesEn: [
      "Describe Scrum roles, events, and artifacts accurately.",
      "Apply Kanban with WIP limits and pull-based work.",
      "Choose Scrum or Kanban by team work context.",
      "Measure flow by lead time, cycle time, and throughput.",
      "Detect formal agility and fix it with working product and feedback.",
    ],
    explanationAr: [
      "Scrum إطار تجريبي لدورات قصيرة (Sprints) غالبًا أسبوعان: مالك منتج (Product Owner) يرتب قائمة منتج ويعظم قيمة، Scrum Master يخدم فريقًا ويزيل عوائق ويحرس إطارًا، ومطورون يبنون زيادة منتج (Increment) عاملة قابلة إطلاق كل دورة. أحداث: تخطيط دورة، اجتماع يومي قصير، مراجعة دورة مع أصحاب مصلحة، واستعراض تحسين عملية.",
      "هدف دورة (Sprint Goal) وهدف منتج (Product Goal) يمنحان تركيزًا يتجاوز قائمة مهام؛ قائمة دورة (Sprint Backlog) خطة فريق، وتعريف إنجاز (Definition of Done) معيار جودة زيادة: شيفرة مراجعة ومختبرة وموثقة وقابلة نشر. زيادة لا تجتاز تعريف إنجاز عمل غير منتهٍ متنكر تقدمًا.",
      "Kanban طريقة تدفق بصري: لوحة أعمدة حالات، حدود عمل جارٍ (WIP Limits) لكل عمود، وسحب عمل عند فراغ لا دفع عمل لفريق مشبع. حد WIP يكشف اختناقات ويقصر مهلة بإنهاء بدأ قبل بدء جديد. يناسب عمل دعم وتشغيل وتدفق طلبات متغير لا دورات ثابتة.",
      "قياس تدفق: مهلة (Lead Time) من طلب لتسليم، زمن دورة (Cycle Time) من بدء عمل لإنهائه، وإنتاجية (Throughput) عناصر منجزة بزمن. قانون ليتل: مهلة تتناسب مع عمل جارٍ مقسومًا على إنتاجية؛ تقليل WIP يقصر مهلة بلا ضغط أفراد. رشاقة شكلية اجتماعات ولوحات بلا زيادة عاملة وتغذية راجعة مستخدم فشل متنكر بمصطلحات.",
    ],
    explanationEn: [
      "Scrum is an empirical framework of short Sprints, often two weeks: a Product Owner orders the product backlog and maximizes value, a Scrum Master serves the team, removes obstacles, and guards the framework, and Developers build a working potentially releasable Increment each Sprint. Events: Sprint Planning, Daily Scrum, Sprint Review with stakeholders, and Sprint Retrospective improving process.",
      "A Sprint Goal and Product Goal give focus beyond a task list; the Sprint Backlog is the team's plan, and the Definition of Done is the Increment quality standard: code reviewed, tested, documented, and deployable. An Increment not meeting the Definition of Done is unfinished work disguised as progress.",
      "Kanban is a visual flow method: a board of status columns, work-in-progress limits per column, and pulling work when space frees rather than pushing work onto a saturated team. WIP limits reveal bottlenecks and shorten lead time by finishing started work before starting new. It fits support, operations, and variable request flow rather than fixed iterations.",
      "Flow measurement: lead time from request to delivery, cycle time from starting work to finishing it, and throughput of items completed per time. Little's Law: lead time is proportional to work in progress divided by throughput; reducing WIP shortens lead time without pressuring people. Formal agility of meetings and boards without a working increment and user feedback is failure disguised in terminology.",
    ],
    sections: [
      {
        title: {
          ar: "Scrum بأدوار وأحداث وتعريف إنجاز (Scrum in practice)",
          en: "Scrum with roles, events, and Definition of Done",
        },
        paragraphs: {
          ar: [
            "دورة سليمة تبدأ هدفًا وقائمة مختارة بقدرة فريق واقعية، وتنتهي زيادة عاملة تعرض على أصحاب مصلحة في مراجعة فيتعلم فريق ويعدل قائمة منتج، ثم استعراض يحسن عملية بتحسين واحد ملموس. اجتماع يومي تنسيق فريق نحو هدف دورة في 15 دقيقة، لا تقرير حالة لمدير.",
            "تعريف إنجاز صارم يحمي جودة: مراجعة واختبارات آلية وتوثيق ونشر تجريبي وبلا عيوب حرجة معروفة. تخفيف تعريف إنجاز تحت ضغط موعد دين جودة يظهر حوادث وهروب عيوب؛ قلّص نطاقًا بدل خفض جودة صامتًا.",
          ],
          en: [
            "A sound Sprint starts with a goal and selected backlog by realistic team capacity, ends with a working increment shown to stakeholders in review so the team learns and adjusts the product backlog, then a retrospective improving process by one concrete improvement. Daily Scrum is team coordination toward the Sprint Goal in 15 minutes, not a status report to a manager.",
            "A strict Definition of Done protects quality: review, automated tests, documentation, staging deployment, and no known critical defects. Weakening the Definition of Done under date pressure is quality debt appearing as incidents and defect escape; cut scope instead of silently lowering quality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'scrum = {\n    "Product Owner": "orders backlog, maximizes value",\n    "Scrum Master": "serves team, removes obstacles",\n    "Developers": "build working increment each sprint",\n    "Sprint Goal": "focus beyond task list",\n    "Definition of Done": "reviewed, tested, documented, deployable",\n}\nfor role, duty in scrum.items():\n    print(f"{role:20s} {duty}")',
          explanation: {
            ar: "أدوار Scrum وهدف دورة وتعريف إنجاز باختصار عملي.",
            en: "Scrum roles, Sprint Goal, and Definition of Done in practical brief.",
          },
          expectedOutput:
            "Product Owner        orders backlog, maximizes value\nScrum Master         serves team, removes obstacles\nDevelopers           build working increment each sprint\nSprint Goal          focus beyond task list\nDefinition of Done   reviewed, tested, documented, deployable",
        },
        table: {
          title: {
            ar: "قرار: Scrum أم Kanban؟ (Decision: Scrum or Kanban?)",
            en: "Decision: Scrum or Kanban?",
          },
          headers: {
            ar: ["سياق العمل", "الإطار الأنسب", "السبب"],
            en: ["Work context", "Best-fit framework", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "منتج يتطور وهدف دورة وتغذية راجعة منتظمة",
                "Scrum",
                "دورات وهدف ومراجعة أصحاب مصلحة",
              ],
              cellsEn: [
                "Evolving product, iteration goal, regular feedback",
                "Scrum",
                "Iterations, goal, stakeholder review",
              ],
            },
            {
              cellsAr: [
                "دعم وتشغيل وطلبات عاجلة متغيرة يوميًا",
                "Kanban",
                "تدفق سحب وحدود WIP بلا دورة ثابتة",
              ],
              cellsEn: [
                "Support, operations, daily-changing urgent requests",
                "Kanban",
                "Pull flow and WIP limits without fixed iteration",
              ],
            },
            {
              cellsAr: [
                "فريق منتج وصيانة عاجلة معًا",
                "هجين واعٍ",
                "دورات منتج ومسار عاجل محدود WIP",
              ],
              cellsEn: [
                "Product team plus urgent maintenance together",
                "Conscious hybrid",
                "Product iterations plus limited-WIP urgent lane",
              ],
            },
            {
              cellsAr: [
                "عمل بحثي استكشافي غير مؤكد",
                "دورات تعلم قصيرة بأهداف فرضيات",
                "تجربة وتغذية راجعة قبل التزام بناء",
              ],
              cellsEn: [
                "Uncertain exploratory research work",
                "Short learning iterations with hypothesis goals",
                "Experiment and feedback before construction commitment",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اجتماع يومي تقرير لمدير ليس Scrum",
            en: "Warning: daily status report to a manager is not Scrum",
          },
          body: {
            ar: "اجتماع يومي تنسيق فريق نحو هدف دورة؛ تحويله محاكمة حالة يقتل صدق عوائق.",
            en: "Daily Scrum coordinates the team toward the Sprint Goal; turning it into a status trial kills obstacle honesty.",
          },
        },
      },
      {
        title: {
          ar: "Kanban وحدود WIP وتدفق سحب (Kanban and WIP limits)",
          en: "Kanban, WIP limits, and pull flow",
        },
        paragraphs: {
          ar: [
            "لوحة بأعمدة: جاهز، قيد تنفيذ بحد 3، مراجعة بحد 2، منجز. عمود ممتلئ يمنع سحب جديد فيجبر فريقًا مساعدة اختناق وإنهاء بدأ. بلا حدود WIP يبدأ كل فرد عملًا جديدًا فتتكدس عناصر نصف منتهية وتطول مهلة كل عنصر رغم انشغال الجميع.",
            "نظام سحب (Pull) يبدأ عملًا عند قدرة حقيقية، عكس دفع (Push) يكدس مهام على مشبعين. سياسات صريحة لكل عمود: متى يدخل عنصر مراجعة؟ تعريف إنجاز؟ أولوية عاجل؟ لوحة بلا سياسات رسم جميل لا نظام تدفق.",
          ],
          en: [
            "A board with columns: ready, in progress limit 3, review limit 2, done. A full column prevents pulling new work, forcing the team to help the bottleneck and finish started work. Without WIP limits everyone starts new work, half-finished items pile up, and every item's lead time lengthens despite everyone being busy.",
            "A pull system starts work at real capacity, unlike push piling tasks on saturated people. Explicit policies per column: when does an item enter review? Definition of done? Urgent priority? A board without policies is a pretty drawing, not a flow system.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'board = {"ready": 8, "in progress (limit 3)": 3,\n         "review (limit 2)": 2, "done this week": 11}\nfor column, count in board.items():\n    print(f"{column:24s} {count}")\nprint("full column = help bottleneck, do not start new work")',
          explanation: {
            ar: "لوحة Kanban بحدود عمل جارٍ تكشف اختناق مراجعة.",
            en: "Kanban board with WIP limits revealing a review bottleneck.",
          },
          expectedOutput:
            "ready                    8\nin progress (limit 3)    3\nreview (limit 2)         2\ndone this week           11\nfull column = help bottleneck, do not start new work",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أنهِ بدأ قبل بدء جديد",
            en: "Tip: finish started before starting new",
          },
          body: {
            ar: "تقليل عمل جارٍ يقصر مهلة بقانون ليتل دون ضغط أفراد إضافي.",
            en: "Reducing work in progress shortens lead time by Little's Law without extra people pressure.",
          },
        },
      },
      {
        title: {
          ar: "قياس تدفق واختيار إطار (Flow metrics and framework choice)",
          en: "Flow metrics and framework choice",
        },
        paragraphs: {
          ar: [
            "مهلة طلب لتسليم تهم عميلًا، وزمن دورة بدء لإنهاء يهم فريقًا، وإنتاجية عناصر منجزة أسبوعيًا تتنبأ بلا نقاط. قس توزيعًا وذيلًا لا متوسطًا فقط؛ عنصر عالق شهرًا في مراجعة يختفي خلف متوسط مهلة جميل.",
            "اختر Scrum لمنتج يتطور بدورات وهدف وتغذية راجعة أصحاب مصلحة منتظمة، وKanban لتدفق طلبات متغير ودعم وتشغيل بأولويات تتبدل يوميًا، وهجينًا واعيًا عند حاجة الاثنين. إطار بلا سياق موضة؛ سياق عمل يقرر.",
          ],
          en: [
            "Lead time request to delivery matters to a customer, cycle time start to finish matters to a team, and throughput items completed weekly forecasts without points. Measure distribution and tail, not average only; an item stuck a month in review hides behind a beautiful average lead time.",
            "Choose Scrum for a product evolving in iterations with a goal and regular stakeholder feedback, Kanban for variable request flow, support, and operations with daily-changing priorities, and a conscious hybrid when both are needed. A framework without context is fashion; work context decides.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'wip, throughput_per_week = 12, 4\nlead_time_weeks = wip / throughput_per_week\nprint(f"WIP {wip}, throughput {throughput_per_week}/week")\nprint(f"Little\'s Law lead time ~ {lead_time_weeks:.1f} weeks")\nprint("halve WIP to halve lead time at same throughput")',
          explanation: {
            ar: "قانون ليتل يربط عملًا جاريًا بمهلة وإنتاجية.",
            en: "Little's Law linking work in progress to lead time and throughput.",
          },
          expectedOutput:
            "WIP 12, throughput 4/week\nLittle's Law lead time ~ 3.0 weeks\nhalve WIP to halve lead time at same throughput",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: انشغال الجميع لا يعني تدفق قيمة",
            en: "Note: everyone busy does not mean value flowing",
          },
          body: {
            ar: "عناصر نصف منتهية كثيرة مهلة طويلة؛ قس إنهاءً وتسليمًا لا نشاطًا واجتماعات.",
            en: "Many half-finished items mean long lead time; measure finishing and delivery, not activity and meetings.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رشاقة اجتماعات بلا زيادة عاملة",
          en: "Mistake: agility of meetings without a working increment",
        },
        body: {
          ar: "لوحات ومصطلحات بلا منتج يراه مستخدم فشل متنكر؛ زيادة عاملة كل دورة معيار صدق.",
          en: "Boards and terminology without a product a user sees is disguised failure; a working increment each iteration is the honesty standard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بدء عمل جديد واختناق مراجعة ممتلئ",
          en: "Mistake: starting new work while review bottleneck is full",
        },
        body: {
          ar: "حدود WIP تجبر مساعدة اختناق وإنهاء بدأ؛ بدء جديد يطيل مهلة الكل.",
          en: "WIP limits force helping the bottleneck and finishing started work; starting new lengthens everyone's lead time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخفيف تعريف إنجاز تحت ضغط موعد",
          en: "Mistake: weakening Definition of Done under date pressure",
        },
        body: {
          ar: "جودة مخففة صامتًا دين يظهر حوادث؛ قلّص نطاقًا بوعي بدل خفض جودة.",
          en: "Silently weakened quality is debt appearing as incidents; consciously cut scope instead of lowering quality.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم دورة Scrum أسبوعين (Exercise: design a two-week Sprint)",
          en: "Exercise: design a two-week Sprint",
        },
        prompt: {
          ar: "لمنصة دروس صمم دورة: هدف دورة وثلاث قصص مختارة وتعريف إنجاز وحدث مراجعة واستعراض بتحسين واحد.",
          en: "For a lessons platform design a Sprint: Sprint Goal, three selected stories, Definition of Done, review event, and retrospective with one improvement.",
        },
        requirements: {
          ar: [
            "هدف دورة قيمة لا قائمة مهام فقط.",
            "تعريف إنجاز بجودة قابلة فحص قبل عرض زيادة.",
          ],
          en: [
            "Sprint Goal as value, not only a task list.",
            "Definition of Done with checkable quality before showing the increment.",
          ],
        },
        hint: {
          ar: "هدف مثل: طالب يكمل أول درس ويدفع دون مساعدة دعم.",
          en: "A goal like: a student completes a first lesson and pays without support help.",
        },
        solution: {
          language: "python",
          code: 'sprint = {\n    "goal": "student completes first lesson and pays unaided",\n    "stories": ["lesson player", "card payment", "progress saving"],\n    "done": "reviewed, tested, documented, staging-deployed",\n    "review": "demo increment to teachers and students, collect feedback",\n    "retrospective": "one improvement: limit review WIP to 2",\n}\nfor key, value in sprint.items():\n    print(f"{key:14s} {value}")',
          explanation: {
            ar: "دورة Scrum بهدف قيمة وتعريف إنجاز وتغذية راجعة.",
            en: "A Scrum Sprint with value goal, Definition of Done, and feedback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لوحة Kanban لفريق دعم (Exercise: Kanban board for support)",
          en: "Exercise: Kanban board for a support team",
        },
        prompt: {
          ar: "صمم لوحة دعم فني: أعمدة وحدود WIP وسياسة دخول كل عمود ومسار عاجل محدود، ومقياس تدفق تتابع أسبوعيًا.",
          en: "Design a technical support board: columns, WIP limits, entry policy per column, a limited urgent lane, and a flow metric tracked weekly.",
        },
        requirements: {
          ar: [
            "حدود WIP رقمية وسياسات دخول صريحة.",
            "مسار عاجل بسقف لا يبتلع كل تدفق.",
          ],
          en: [
            "Numeric WIP limits and explicit entry policies.",
            "Urgent lane with a cap not swallowing all flow.",
          ],
        },
        hint: {
          ar: "عاجل بلا سقف يجعل كل شيء عاجلًا فينهار تدفق عادي.",
          en: "Urgent without a cap makes everything urgent and normal flow collapses.",
        },
        solution: {
          language: "python",
          code: 'board = [\n    ("triage", "no limit", "classified by severity"),\n    ("in progress", "WIP 4", "owner assigned, customer updated"),\n    ("waiting customer", "WIP 6", "question sent with deadline"),\n    ("review", "WIP 2", "fix tested, reply drafted"),\n    ("done", "-", "customer confirmed or 3 days silent"),\n]\nfor column, limit, policy in board:\n    print(f"{column:18s} {limit:10s} entry: {policy}")\nprint("urgent lane cap: 1 item at a time")',
          explanation: {
            ar: "لوحة تدفق بحدود وسياسات ومسار عاجل مسقوف.",
            en: "Flow board with limits, policies, and a capped urgent lane.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Scrum دورات بهدف وزيادة عاملة وتعريف إنجاز صارم.",
      "Kanban تدفق سحب بحدود WIP تكشف اختناقات وتقصر مهلة.",
      "قانون ليتل: تقليل عمل جارٍ يقصر مهلة بلا ضغط أفراد.",
      "إطار بسياق عمل لا موضة؛ منتج ودعم يختلفان.",
      "رشاقة بلا زيادة عاملة وتغذية راجعة فشل متنكر بمصطلحات.",
    ],
    takeawaysEn: [
      "Scrum is iterations with a goal, working increment, and strict Definition of Done.",
      "Kanban is pull flow with WIP limits revealing bottlenecks and shortening lead time.",
      "Little's Law: reducing work in progress shortens lead time without pressuring people.",
      "Framework by work context, not fashion; product and support differ.",
      "Agility without a working increment and feedback is failure disguised in terminology.",
    ],
    glossary: [
      {
        term: "دورة Scrum (Sprint)",
        definition: {
          ar: "دورة Scrum: فترة قصيرة ثابتة لبناء زيادة منتج عاملة.",
          en: "Short fixed period building a working product increment.",
        },
      },
      {
        term: "تعريف الإنجاز (Definition of Done)",
        definition: {
          ar: "تعريف الإنجاز: معيار جودة زيادة منتج قبل اعتبارها منتهية.",
          en: "Quality standard for a product increment before it counts as done.",
        },
      },
      {
        term: "حد عمل جارٍ (WIP Limit)",
        definition: {
          ar: "حد عمل جارٍ: سقف عناصر بعمود تدفق يجبر إنهاء بدأ.",
          en: "Cap on items in a flow column forcing finishing started work.",
        },
      },
      {
        term: "مهلة تسليم (Lead Time)",
        definition: {
          ar: "مهلة تسليم: زمن من طلب عنصر إلى تسليمه فعليًا.",
          en: "Time from requesting an item to actually delivering it.",
        },
      },
      {
        term: "نظام سحب (Pull System)",
        definition: {
          ar: "نظام سحب: بدء عمل عند قدرة حقيقية لا دفع لمشبعين.",
          en: "Starting work at real capacity, not pushing onto saturated people.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — flow demo: WIP drives lead time\nfor wip in (20, 10, 5):\n    throughput = 5  # items per week\n    print(f"WIP {wip:2d} -> lead time {wip/throughput:.1f} weeks")\nprint("finish started work before starting new")',
    quiz: [
      {
        questionAr:
          "عمود مراجعة ممتلئ بحد WIP وفريق يبدأ ميزات جديدة. الإجراء Kanban؟",
        questionEn:
          "Review column is full at its WIP limit and the team starts new features. Kanban action?",
        optionsAr: [
          "رفع حد WIP فورًا لإخفاء اختناق",
          "بدء عمل أكثر لانشغال ظاهر",
          "إيقاف بدء جديد ومساعدة اختناق مراجعة لإنهاء بدأ",
          "حذف لوحة التدفق",
        ],
        optionsEn: [
          "Raise the WIP limit immediately to hide the bottleneck",
          "Start more work for visible busyness",
          "Stop starting new work and help the review bottleneck finish started work",
          "Delete the flow board",
        ],
        answer: 2,
        explanationAr: "حدود WIP تكشف اختناقًا وتجبر إنهاءً يقصر مهلة الكل.",
        explanationEn:
          "WIP limits reveal bottlenecks and force finishing that shortens everyone's lead time.",
      },
      {
        questionAr: "زيادة دورة لم تُختبر ولا رُوجعت لكنها عُرضت منتهية. المنتهك؟",
        questionEn:
          "A Sprint increment was neither tested nor reviewed but shown as done. What is violated?",
        optionsAr: [
          "تعريف الإنجاز Definition of Done",
          "هدف المنتج فقط",
          "حد WIP",
          "قانون ليتل",
        ],
        optionsEn: [
          "The Definition of Done",
          "Only the Product Goal",
          "WIP limit",
          "Little's Law",
        ],
        answer: 0,
        explanationAr: "زيادة بلا معيار جودة عمل غير منتهٍ متنكر تقدمًا.",
        explanationEn:
          "An increment without a quality standard is unfinished work disguised as progress.",
      },
      {
        questionAr:
          "عمل جارٍ 15 عنصرًا وإنتاجية 5 أسبوعيًا. مهلة تقريبية بقانون ليتل؟",
        questionEn:
          "Work in progress 15 items, throughput 5 weekly. Approximate lead time by Little's Law?",
        optionsAr: ["أسبوع واحد", "3 أسابيع", "5 أسابيع", "15 أسبوعًا"],
        optionsEn: ["One week", "3 weeks", "5 weeks", "15 weeks"],
        answer: 1,
        explanationAr:
          "مهلة تساوي عملًا جاريًا مقسومًا على إنتاجية: 15 على 5 تساوي 3.",
        explanationEn:
          "Lead time equals work in progress divided by throughput: 15 over 5 equals 3.",
      },
      {
        questionAr: "فريق دعم بطلبات عاجلة تتغير يوميًا. إطار أنسب غالبًا؟",
        questionEn:
          "A support team with urgent requests changing daily. Usually best-fit framework?",
        optionsAr: [
          "شلال سنوي ثابت",
          "Scrum بلا أي تغيير مسموح",
          "بلا لوحة ولا حدود",
          "Kanban بتدفق سحب وحدود WIP",
        ],
        optionsEn: [
          "Fixed annual waterfall",
          "Scrum with no change allowed",
          "No board and no limits",
          "Kanban with pull flow and WIP limits",
        ],
        answer: 3,
        explanationAr:
          "تدفق متغير يناسبه سحب وحدود عمل جارٍ لا دورة ثابتة جامدة.",
        explanationEn:
          "Variable flow fits pull and WIP limits, not a rigid fixed iteration.",
      },
    ],
  },
];
