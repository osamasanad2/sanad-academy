import type { CourseLesson } from "@/data/course-types";

export const ctUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "automation-and-ai-thinking",
    titleAr:
      "الأتمتة والتفكير مع الأدوات والذكاء الاصطناعي بمسؤولية (Automation and AI Thinking)",
    titleEn: "Automation and Thinking with Tools and AI Responsibly",
    summaryAr:
      "الأتمتة (Automation) تفويض خطوات متكررة لأداة بعد فهمها، والذكاء الاصطناعي (Artificial Intelligence) مسرّع تفكير لا بديل عنه: يولّد مسودات وبدائل، وأنت تصوغ المشكلة وتتحقق وتقرر. ستتعلم متى تؤتمت، وكيف تسأل أداة ذكاء اصطناعي بدقة، وكيف تتحقق من مخرجاتها قبل اعتمادها.",
    summaryEn:
      "Automation delegates repeated steps to a tool after understanding them, and artificial intelligence accelerates thinking without replacing it: it generates drafts and alternatives while you frame the problem, verify, and decide. You will learn when to automate, how to ask an AI tool precisely, and how to verify its outputs before adopting them.",
    duration: "90 دقيقة",
    source: "https://iste.org/standards/students",
    prerequisitesAr: [
      "اختبار الحل والتحقق وتغطية الفروع.",
      "صياغة مشكلة بمدخلات ومخرجات وقيود.",
    ],
    prerequisitesEn: [
      "Solution testing, verification, and branch coverage.",
      "Framing with inputs, outputs, and constraints.",
    ],
    objectivesAr: [
      "تحديد مهمة متكررة تستحق الأتمتة بحساب كلفة.",
      "صياغة طلب دقيق لأداة ذكاء اصطناعي بسياق وقيود.",
      "التحقق من مخرجات أداة باختبارات ومصادر مستقلة.",
      "حماية بيانات حساسة عند استخدام أدوات خارجية.",
      "إبقاء قرار ومسؤولية بشرية في كل أتمتة.",
    ],
    objectivesEn: [
      "Identify a repeated task worth automating by cost calculation.",
      "Formulate a precise AI-tool request with context and constraints.",
      "Verify tool outputs with tests and independent sources.",
      "Protect sensitive data when using external tools.",
      "Keep human decision and responsibility in every automation.",
    ],
    explanationAr: [
      "الأتمتة (Automation) تستحق حين تتكرر مهمة مفهومة الخطوات كثيرًا: تقرير أسبوعي يدوي بساعة يصبح نصًا برمجيًا بدقائق. احسب: كلفة بناء الأتمتة وصيانتها مقابل زمن التكرار اليدوي وأخطائه، فإن لم تتكرر المهمة فالأتمتة ترف مكلف.",
      "أداة الذكاء الاصطناعي (AI Tool) تولّد نصًا وشيفرة وبدائل بسرعة، لكنها قد تخطئ بثقة: معلومة مختلقة أو شيفرة تنهار عند حد. عامل مخرجاتها مسودة خبير سريع يحتاج مراجعة، لا حقيقة منزلة. صياغتك الدقيقة للمشكلة وقيودها تحدد جودة ما يعود إليك.",
      "التحقق قبل الاعتماد: شغّل الشيفرة المقترحة على حالاتك الحدية، وطابق المعلومة بمصدر مستقل، وجرّب البديل على نموذج آمن. من ينسخ بلا تحقق يوقّع على عمل لم يفهمه ويتحمل عواقبه كاملة.",
      "بيانات حساسة لا تُرسل لأدوات خارجية بلا سياسة واضحة: أسماء عملاء وأسرار عمل وبيانات صحية. عمّم المثال أو أخفِ الهويات قبل السؤال. والقرار النهائي والمسؤولية الأخلاقية والقانونية بشرية دائمًا مهما أتمتت.",
    ],
    explanationEn: [
      "Automation pays when an understood-steps task repeats often: an hour-long manual weekly report becomes a minutes-long script. Calculate automation build and maintenance cost against manual repetition time and errors; if the task does not repeat, automation is expensive luxury.",
      "An AI tool generates text, code, and alternatives fast, but may err confidently: invented facts or code collapsing at a boundary. Treat its output as a fast expert's draft needing review, not revealed truth. Your precise problem framing and constraints determine the quality returning to you.",
      "Verify before adopting: run proposed code on your edge cases, match facts against an independent source, trial the alternative on a safe model. Whoever copies without verifying signs work they do not understand and bears its full consequences.",
      "Sensitive data is not sent to external tools without a clear policy: customer names, work secrets, health data. Generalize the example or hide identities before asking. Final decision and ethical and legal responsibility remain human however much you automate.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أتمتة تقرير أسبوعي متكرر (Start here: an easy example first)",
          en: "Start here: an easy example first — automating a repeated weekly report",
        },
        paragraphs: {
          ar: [
            "مبيعات أسبوعية تُجمع يدويًا كل جمعة: أتمتة صغيرة تجمع وتصنف وتطبع تقريرًا في ثوانٍ. مهمة مفهومة متكررة هي مرشح الأتمتة المثالي.",
            "شرح سطرًا سطرًا: (1) مبيعات خمسة أيام مدخلات التقرير المتكرر. (2) جمع آلي بدل حساب يدوي عرضة للخطأ. (3) أفضل يوم يُستخرج بدالة جاهزة مختبرة. (4) طباعة إجمالي الأسبوع بصيغة تقرير ثابتة. (5) طباعة أفضل يوم؛ التقرير نفسه كل أسبوع بلا جهد يدوي.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Weekly sales manually summed every Friday: small automation totals, classifies, and prints a report in seconds. An understood repeated task is the ideal automation candidate.",
            "Line by line: (1) Five days of sales are the repeated report input. (2) Automatic summing instead of error-prone manual calculation. (3) Best day extracted by a tested ready function. (4) Prints weekly total in fixed report form. (5) Prints best day; same report weekly with no manual effort.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sales = [120, 90, 150, 80, 200]\ntotal = sum(sales)\nbest_day = max(sales)\nprint("weekly total:", total)\nprint("best day:", best_day)',
          explanation: {
            ar: "مهمة متكررة مفهومة صارت أتمتة ثوانٍ.",
            en: "An understood repeated task became seconds of automation.",
          },
          expectedOutput: "weekly total: 640\nbest day: 200",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "طلب دقيق لأداة ذكاء اصطناعي ثم تحقق صارم (Precise AI request, strict verification)",
          en: "Precise AI request, then strict verification",
        },
        paragraphs: {
          ar: [
            "طلب غامض «اكتب دالة خصم» يعيد شيفرة مجهولة الحدود. طلب دقيق يسمي مدخلات ومخرجات وقيودًا وحالات حدية: طالب ومتفوق 90 فأكثر 30%، وطالب 10%، وغيره صفر، مع اختبارات. ثم تتحقق أنت بتشغيل الحالات الحدية قبل الاعتماد.",
            "الأداة مسرّع مسودة، وأنت مهندس المواصفة والتحقق والقرار. هذه القسمة تحفظ سرعة الأداة ومسؤولية الإنسان معًا، وهي مهارة مهنية متنامية في كل مجال.",
          ],
          en: [
            "A vague request write a discount function returns code of unknown boundaries. A precise request names inputs, outputs, constraints, and edge cases: excellent student 90-or-more 30%, student 10%, others zero, with tests. Then you verify by running boundary cases before adopting.",
            "The tool accelerates drafts; you engineer specification, verification, and decision. This division preserves tool speed and human responsibility together, a growing professional skill in every field.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def discount(is_student, average):\n    if is_student and average >= 90:\n        return 30\n    if is_student:\n        return 10\n    return 0\n\nfor args, expected in [((True, 90), 30), ((True, 89), 10), ((False, 99), 0)]:\n    got = discount(*args)\n    print(args, "verified" if got == expected else f"REJECT got {got}")',
          explanation: {
            ar: "مخرجات أداة تُتحقق بحالات حدية قبل اعتمادها.",
            en: "Tool output verified with boundary cases before adoption.",
          },
          expectedOutput:
            "(True, 90) verified\n(True, 89) verified\n(False, 99) verified",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ثقة الأداة ليست دليل صحة (Tool confidence is not correctness evidence)",
            en: "Warning: tool confidence is not correctness evidence",
          },
          body: {
            ar: "نص واثق وشيفرة أنيقة قد يخفيان معلومة مختلقة وحدًا منهارًا؛ تحقق بمصدر واختبار مستقلين دائمًا.",
            en: "Confident text and elegant code may hide invented facts and a collapsing boundary; always verify with independent source and test.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: متى تؤتمت ومتى تبقى يدويًا؟ (Decision guide)",
          en: "Decision guide: When to automate and when to stay manual?",
        },
        paragraphs: {
          ar: ["قرار أتمتة حسابي: تكرار وكلفة بناء وصيانة وخطأ يدوي."],
          en: [
            "Automation decision is arithmetic: repetition, build and maintenance cost, manual error.",
          ],
        },
        table: {
          title: {
            ar: "متى تؤتمت ومتى تبقى يدويًا؟",
            en: "When to automate and when to stay manual?",
          },
          headers: {
            ar: ["حال المهمة", "القرار", "سبب"],
            en: ["Task situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "متكررة أسبوعيًا وخطوات مفهومة",
                "أتمت (Automate)",
                "كلفة بناء تُسترد سريعًا",
              ],
              cellsEn: [
                "Weekly repeated, understood steps",
                "Automate",
                "Build cost recovered quickly",
              ],
            },
            {
              cellsAr: [
                "مرة واحدة في العمر",
                "يدوي (Manual)",
                "أتمتة أغلى من تنفيذها",
              ],
              cellsEn: [
                "Once in a lifetime",
                "Manual",
                "Automation pricier than doing it",
              ],
            },
            {
              cellsAr: [
                "خطوات غير مفهومة بعد",
                "افهم أولًا",
                "أتمتة غموض تنتج خطأ سريعًا",
              ],
              cellsEn: [
                "Steps not yet understood",
                "Understand first",
                "Automating vagueness produces fast error",
              ],
            },
            {
              cellsAr: [
                "قرار أخلاقي حساس",
                "بشري بمساعدة أداة",
                "مسؤولية لا تُفوَّض",
              ],
              cellsEn: [
                "Sensitive ethical decision",
                "Human with tool assistance",
                "Responsibility is not delegated",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: نسخ مخرجات أداة بلا تحقق",
          en: "Common mistake: copying tool output without verification",
        },
        body: {
          ar: "شيفرة أنيقة تنهار حديًا ومعلومة مختلقة بثقة؛ اختبر وطابق مصدرًا مستقلًا.",
          en: "Elegant code collapses at boundaries and invented facts arrive confidently; test and match an independent source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: إرسال بيانات حساسة لأداة خارجية",
          en: "Common mistake: sending sensitive data to an external tool",
        },
        body: {
          ar: "أسماء عملاء وأسرار في طلب مساعدة تسريب محتمل؛ عمّم وأخفِ الهويات.",
          en: "Customer names and secrets in a help request are potential leakage; generalize and hide identities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: أتمتة مهمة لا تتكرر",
          en: "Common mistake: automating a non-repeating task",
        },
        body: {
          ar: "ساعات بناء لوفير دقائق مرة واحدة خسارة؛ احسب التكرار قبل البناء.",
          en: "Hours of building to save minutes once is loss; calculate repetition before building.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حساب جدوى أتمتة",
          en: "Exercise 1: automation feasibility calculation",
        },
        prompt: {
          ar: "تقرير يدوي 60 دقيقة أسبوعيًا، وبناء أتمتة 240 دقيقة وصيانة 10 أسبوعيًا. احسب أسبوع التعادل.",
          en: "Manual report 60 minutes weekly; automation build 240 minutes, maintenance 10 weekly. Compute break-even week.",
        },
        requirements: {
          ar: ["حساب أسبوعي مقارن مطبوع.", "أسبوع تعادل محدد."],
          en: ["Weekly comparison printed.", "Break-even week determined."],
        },
        hint: {
          ar: "قارن مجموعين تراكميين أسبوعًا أسبوعًا.",
          en: "Compare cumulative totals week by week.",
        },
        solution: {
          language: "python",
          code: 'manual_weekly = 60\nbuild = 240\nmaintenance = 10\nweek = 0\nmanual_total = 0\nauto_total = build\nwhile auto_total >= manual_total:\n    week += 1\n    manual_total += manual_weekly\n    auto_total += maintenance\nprint("break-even week:", week)\nprint("manual total:", manual_total, "auto total:", auto_total)',
          explanation: {
            ar: "قرار أتمتة بحساب لا حماس.",
            en: "Automation decision by calculation, not enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحقق من مسودة مقترحة",
          en: "Exercise 2: verify a proposed draft",
        },
        prompt: {
          ar: "دالة مقترحة لحساب أجرة توصيل: مجانية فوق 100 وإلا 15. اختبرها عند 100 تمامًا و99 و150.",
          en: "A proposed delivery-fee function: free above 100 else 15. Test it at exactly 100, 99, and 150.",
        },
        requirements: {
          ar: ["حالة حدية 100 مختبرة.", "قبول أو رفض معلن لكل حالة."],
          en: [
            "Boundary 100 case tested.",
            "Accept or reject declared per case.",
          ],
        },
        hint: {
          ar: "فوق 100 تعني أكبر من فقط، فالمئة نفسها مدفوعة.",
          en: "Above 100 means greater-than only, so 100 itself is paid.",
        },
        solution: {
          language: "python",
          code: 'def delivery_fee(order_total):\n    return 0 if order_total > 100 else 15\n\nfor total, expected in [(100, 15), (99, 15), (150, 0)]:\n    got = delivery_fee(total)\n    print(total, "verified" if got == expected else f"REJECT got {got} expected {expected}")',
          explanation: {
            ar: "تحقق حدي قبل اعتماد مسودة أي مصدر.",
            en: "Boundary verification before adopting any source's draft.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أتمت متكررًا مفهومًا بحساب جدوى.",
      "أداة ذكاء اصطناعي مسرّع مسودة لا بديل تفكير.",
      "طلب دقيق بقيود وحدود يعطي مخرجات أجود.",
      "تحقق باختبار ومصدر مستقل قبل الاعتماد.",
      "بيانات حساسة محمية وقرار بشري مسؤول دائمًا.",
    ],
    takeawaysEn: [
      "Automate understood repetition by feasibility calculation.",
      "AI tool accelerates drafts, never replaces thinking.",
      "Precise request with constraints and boundaries yields better output.",
      "Verify with test and independent source before adopting.",
      "Sensitive data protected; human decision always responsible.",
    ],
    glossary: [
      {
        term: "الأتمتة (Automation)",
        definition: {
          ar: "تفويض خطوات متكررة مفهومة لأداة.",
          en: "Delegating understood repeated steps to a tool.",
        },
      },
      {
        term: "الذكاء الاصطناعي (Artificial Intelligence)",
        definition: {
          ar: "أنظمة تولّد نصًا وقرارات من أنماط بيانات.",
          en: "Systems generating text and decisions from data patterns.",
        },
      },
      {
        term: "طلب دقيق (Precise Prompt)",
        definition: {
          ar: "سؤال أداة بسياق وقيود ومخرجات محددة.",
          en: "Tool question with context, constraints, defined outputs.",
        },
      },
      {
        term: "التحقق المستقل (Independent Verification)",
        definition: {
          ar: "فحص مخرجات باختبار ومصدر غير مصدرها.",
          en: "Checking output with a test and source other than its own.",
        },
      },
      {
        term: "نقطة التعادل (Break-even Point)",
        definition: {
          ar: "حين تتساوى كلفة الأتمتة واليدوي ثم تربح.",
          en: "When automation and manual costs equal, then automation wins.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — أداة تسرّع وإنسان يتحقق ويقرر\nprint("frame -> draft with tool -> verify -> decide")',
    quiz: [
      {
        questionAr:
          "مهمة يدوية ساعة أسبوعيًا بخطوات مفهومة ثابتة. قرار الأتمتة؟",
        questionEn:
          "A manual hour-long weekly task with understood fixed steps. Automation decision?",
        optionsAr: [
          "ممنوعة دائمًا",
          "أتمتة بلا حساب فورًا",
          "يدوية للأبد",
          "مرشحة قوية؛ احسب كلفة بناء وصيانة مقابل تكرار وخطأ يدوي",
        ],
        optionsEn: [
          "Always forbidden",
          "Automate immediately without calculation",
          "Manual forever",
          "Strong candidate; calculate build and maintenance against repetition and manual error",
        ],
        answer: 3,
        explanationAr: "تكرار وفهم شرطان وحساب جدوى حسم.",
        explanationEn:
          "Repetition and understanding are conditions; feasibility calculation decides.",
      },
      {
        questionAr:
          "أداة ذكاء اصطناعي أعطت شيفرة أنيقة واثقة. خطوتك قبل اعتمادها إنتاجيًا؟",
        questionEn:
          "An AI tool gave elegant confident code. Your step before production adoption?",
        optionsAr: [
          "تشغيل حالات حدية وفروع ومطابقة أي معلومة بمصدر مستقل",
          "نسخ فوري لثقتها",
          "حذف الاختبارات",
          "إخفاء مصدرها",
        ],
        optionsEn: [
          "Run boundary and branch cases and match any fact with an independent source",
          "Copy immediately for its confidence",
          "Delete tests",
          "Hide its source",
        ],
        answer: 0,
        explanationAr: "ثقة الأسلوب ليست دليل صحة.",
        explanationEn: "Style confidence is not correctness evidence.",
      },
      {
        questionAr:
          "تحتاج مساعدة أداة في مشكلة فيها أسماء عملاء حقيقيون. التصرف الآمن؟",
        questionEn:
          "You need tool help on a problem containing real customer names. Safe action?",
        optionsAr: [
          "إرسال كل شيء لسرعة الحل",
          "تعميم المثال وإخفاء الهويات قبل الإرسال وفق سياسة بيانات واضحة",
          "إرسال نصف الأسماء",
          "تجاهل السياسة",
        ],
        optionsEn: [
          "Send everything for solution speed",
          "Generalize the example and hide identities before sending, per clear data policy",
          "Send half the names",
          "Ignore policy",
        ],
        answer: 1,
        explanationAr: "بيانات حساسة لا تغادر بلا حماية وسياسة.",
        explanationEn:
          "Sensitive data does not leave without protection and policy.",
      },
      {
        questionAr: "طلب أداة غامض أعاد مخرجات عامة ضعيفة. الإصلاح الأول؟",
        questionEn:
          "A vague tool request returned weak general output. First fix?",
        optionsAr: [
          "تكرار الطلب نفسه بصوت أعلى",
          "تغيير أداة كل مرة",
          "صياغة مشكلة دقيقة بمدخلات ومخرجات وقيود وحالات حدية",
          "قبول الضعيف",
        ],
        optionsEn: [
          "Repeat same request louder",
          "Change tool every time",
          "Frame the problem precisely with inputs, outputs, constraints, and edge cases",
          "Accept the weak output",
        ],
        answer: 2,
        explanationAr: "جودة الصياغة تحدد جودة المخرجات.",
        explanationEn: "Framing quality determines output quality.",
      },
    ],
  },
  {
    slug: "real-world-case-study",
    titleAr:
      "دراسة حالة واقعية: جدولة عيادة من الفوضى إلى نظام (Real-World Case Study)",
    titleEn: "Real-World Case Study: Clinic Scheduling from Chaos to System",
    summaryAr:
      "تطبيق متكامل لكل ما سبق على مشكلة واقعية: عيادة صغيرة بمواعيد متضاربة وانتظار طويل. ستعيد صياغة المشكلة، وتفككها، وتمثلها، وتصمم خوارزمية حجز، وتقايض بين عدالة وسرعة، وتختبر حدودها، بمحاكاة قبل أي تنفيذ حقيقي.",
    summaryEn:
      "Integrated application of everything so far to a real problem: a small clinic with conflicting appointments and long waits. You will reframe the problem, decompose it, represent it, design a booking algorithm, trade off fairness and speed, and test its boundaries, simulating before any real execution.",
    duration: "100 دقيقة",
    source: "https://www.csunplugged.org/en/",
    prerequisitesAr: [
      "كل دروس الوحدتين الأولى والثانية واستراتيجيات الثالثة.",
      "أتمتة وتحقق بمسؤولية.",
    ],
    prerequisitesEn: [
      "All lessons of units one and two and unit three strategies.",
      "Responsible automation and verification.",
    ],
    objectivesAr: [
      "إعادة صياغة مشكلة واقعية غامضة بمواصفة قابلة للفحص.",
      "تفكيك نظام جدولة وتمثيل مواعيده ببنية مناسبة.",
      "تصميم خوارزمية حجز بلا تضارب وبحالات حدية.",
      "مقايضة عدالة انتظار وسرعة حجز بمعايير معلنة.",
      "محاكاة النظام واختباره قبل تنفيذ حقيقي.",
    ],
    objectivesEn: [
      "Reframe a vague real problem into a checkable specification.",
      "Decompose a scheduling system and represent appointments fittingly.",
      "Design a conflict-free booking algorithm with edge cases.",
      "Trade off waiting fairness and booking speed with declared criteria.",
      "Simulate and test the system before real execution.",
    ],
    explanationAr: [
      "شكوى العيادة «الانتظار فوضوي» صياغتها الاحترافية: مدخلات طلبات حجز بأطباء ومواعيد ومدد، ومخرجات جدول بلا تضارب ومتوسط انتظار مقاس، وقيود ساعات عمل وخصوصية مرضى وأولوية طوارئ. بلا هذه الصياغة كل إصلاح انطباعي.",
      "التفكيك: حجز وإلغاء وتذكير وقائمة انتظار وتقارير. والتمثيل: قاموس من طبيب إلى مواعيده المرتبة، لأن سؤال «هل هذا الوقت مشغول؟» متكرر. وخوارزمية الحجز تفحص تضاربًا بتداخل فترات زمنية: بداية قبل نهاية الآخر ونهاية بعد بدايته.",
      "المقايضة: حجز فوري بأسبقية الوصول سريع لكنه قد يحرم حالة عاجلة، وحجز أولوية عادلة طبيًا لكنه يعقّد ويبطئ. دالة هدف معلنة توازن انتظارًا عامًا وسلامة عاجلة، وقرار موثق يراجعه فريق العيادة لا خوارزمية صامتة.",
      "المحاكاة قبل التنفيذ: بيانات أسبوع افتراضي بأسماء مختلقة تختبر تضاربًا وإلغاءً وطوارئ واكتمال جدول. نجاح المحاكاة واختبارات الحدود شرط إطلاق تجريبي محدود، وقياس انتظار فعلي بعده يحسم التعميم.",
    ],
    explanationEn: [
      "The clinic complaint waiting is chaotic frames professionally as: inputs booking requests with doctors, times, and durations; outputs a conflict-free schedule with measured average wait; constraints working hours, patient privacy, and emergency priority. Without this framing every fix is impressionistic.",
      "Decomposition: booking, cancellation, reminders, waitlist, reports. Representation: a dictionary from doctor to their sorted appointments, because is this time occupied repeats. The booking algorithm checks conflict by interval overlap: start before the other's end and end after its start.",
      "The trade-off: first-come instant booking is fast but may deprive an urgent case; medical-priority booking is fairer but complicates and slows. A declared objective balances general waiting and urgent safety, in a documented decision reviewed by the clinic team, not a silent algorithm.",
      "Simulation before execution: a hypothetical week's data with invented names tests conflict, cancellation, emergency, and full schedule. Simulation success and boundary tests condition a limited pilot launch, and measured actual waiting afterward decides generalization.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فحص تضارب موعدين (Start here: an easy example first)",
          en: "Start here: an easy example first — checking two appointments for conflict",
        },
        paragraphs: {
          ar: [
            "موعدان على خط زمني بالساعات: الأول 9 إلى 10 والثاني 9:30 إلى 10:30 يتداخلان فهما متضاربان. شرط التداخل سطران يختصران قلب خوارزمية الحجز.",
            "شرح سطرًا سطرًا: (1) الموعد الأول من الساعة 9 إلى 10. (2) الموعد الثاني من 9:30 إلى 10:30 بأعداد عشرية. (3) تداخل يعني بداية كل منهما قبل نهاية الآخر معًا بـAND. (4) طباعة نتيجة فحص التضارب: True متضاربان.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Two appointments on an hourly timeline: first 9 to 10, second 9:30 to 10:30 overlap, so they conflict. The overlap condition is two lines summarizing the booking algorithm's heart.",
            "Line by line: (1) First appointment from 9 to 10. (2) Second appointment 9:30 to 10:30 in decimal hours. (3) Overlap means each start before the other's end, together with AND. (4) Prints conflict check result: True, they conflict.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'start1, end1 = 9, 10\nstart2, end2 = 9.5, 10.5\noverlap = start1 < end2 and start2 < end1\nprint("conflict:", overlap)',
          explanation: {
            ar: "شرط تداخل فترات قلب منع التضارب.",
            en: "Interval overlap condition is conflict prevention's heart.",
          },
          expectedOutput: "conflict: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "خوارزمية حجز كاملة بحالات حدية (Complete booking algorithm with edge cases)",
          en: "Complete booking algorithm with edge cases",
        },
        paragraphs: {
          ar: [
            "حجز جديد يفحص كل مواعيد الطبيب: تضارب واحد يكفي للرفض المسبب، وموعد يبدأ عند نهاية سابق تمامًا لا تضارب فيه لأن الشرط أصغر قطعًا لا أصغر أو يساوي. حالة التلامس الحدية هذه تصطاد خطأ شائعًا يرفض مواعيد متجاورة سليمة.",
            "رفض مسبب يقترح أقرب وقت متاح بدل «لا» صامتة: تجربة مستخدم أفضل وبيانات لقياس الطلب المرفوض. كل رفض معلومة تخطيط لا فشل فقط.",
          ],
          en: [
            "A new booking checks all the doctor's appointments: one conflict suffices for reasoned refusal, and an appointment starting exactly at a previous one's end does not conflict because the condition is strictly less, not less-or-equal. This touching boundary case catches a common error refusing valid adjacent appointments.",
            "Reasoned refusal suggests the nearest available time instead of a silent no: better user experience and data measuring refused demand. Every refusal is planning information, not only failure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def can_book(existing, start, end):\n    for s, e in existing:\n        if start < e and s < end:\n            return False, f"conflicts with {s}-{e}"\n    return True, "booked"\n\nschedule = [(9, 10), (11, 12)]\nprint(can_book(schedule, 10, 11))\nprint(can_book(schedule, 9.5, 10.5))\nprint(can_book(schedule, 12, 13))',
          explanation: {
            ar: "تجاور سليم مقبول وتداخل مرفوض بسبب معلن.",
            en: "Valid adjacency accepted, overlap refused with declared reason.",
          },
          expectedOutput:
            "(True, 'booked')\n(False, 'conflicts with 9-10')\n(True, 'booked')",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خصوصية مرضى قيد صلب (Patient privacy is a hard constraint)",
            en: "Warning: patient privacy is a hard constraint",
          },
          body: {
            ar: "محاكاة بأسماء مختلقة وبيانات حقيقية محمية بصلاحيات وتشفير؛ كفاءة الجدولة لا تبرر تسريبًا صحيًا أبدًا.",
            en: "Simulation with invented names; real data protected by permissions and encryption; scheduling efficiency never justifies health-data leakage.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: قرارات تصميم نظام الجدولة ومقايضاتها (Decision guide)",
          en: "Decision guide: Scheduling system design decisions and trade-offs",
        },
        paragraphs: {
          ar: ["كل قرار تصميم كسب ودفع يعلنهما فريق العيادة."],
          en: [
            "Each design decision has gain and payment declared by the clinic team.",
          ],
        },
        table: {
          title: {
            ar: "قرارات تصميم نظام الجدولة ومقايضاتها",
            en: "Scheduling system design decisions and trade-offs",
          },
          headers: {
            ar: ["القرار", "الكسب", "الدفع"],
            en: ["Decision", "Gain", "Payment"],
          },
          rows: [
            {
              cellsAr: [
                "أسبقية وصول فورية",
                "سرعة وبساطة حجز",
                "عاجل قد ينتظر",
              ],
              cellsEn: [
                "First-come instant",
                "Booking speed and simplicity",
                "Urgent may wait",
              ],
            },
            {
              cellsAr: ["أولوية طبية", "عدالة وسلامة عاجلة", "تعقيد وبطء وفرز"],
              cellsEn: [
                "Medical priority",
                "Fairness and urgent safety",
                "Complexity, slowness, triage",
              ],
            },
            {
              cellsAr: [
                "حجز زائد احتياطي",
                "استغلال غياب متوقع",
                "ازدحام إن حضر الجميع",
              ],
              cellsEn: [
                "Overbooking reserve",
                "Exploits expected absence",
                "Crowding if all attend",
              ],
            },
            {
              cellsAr: [
                "تذكير آلي",
                "غياب أقل وانتظار أقصر",
                "كلفة رسائل وخصوصية",
              ],
              cellsEn: [
                "Automatic reminders",
                "Less absence, shorter waits",
                "Message cost and privacy",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: حل فوضى بلا قياس انتظار",
          en: "Common mistake: solving chaos without measuring wait",
        },
        body: {
          ar: "بلا متوسط انتظار أساسي لا إثبات تحسن؛ قس قبل وبعد بنفس التعريف.",
          en: "Without a baseline average wait there is no improvement proof; measure before and after with the same definition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: رفض مواعيد متجاورة سليمة",
          en: "Common mistake: refusing valid adjacent appointments",
        },
        body: {
          ar: "شرط أصغر أو يساوي يرفض تلامسًا سليمًا؛ تداخل الفترات أصغر قطعًا.",
          en: "Less-or-equal refuses valid touching; interval overlap is strictly less.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: إطلاق كامل بلا محاكاة وتجربة محدودة",
          en: "Common mistake: full launch without simulation and limited pilot",
        },
        body: {
          ar: "نظام يمس مرضى حقيقيين يُحاكى ويُجرَّب محدودًا ويُقاس قبل التعميم.",
          en: "A system touching real patients is simulated, pilot-tested limitedly, and measured before generalization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قائمة انتظار عادلة",
          en: "Exercise 1: fair waitlist",
        },
        prompt: {
          ar: "عند إلغاء موعد، اختر من قائمة انتظار بأولوية عاجلة أولًا ثم أسبقية تسجيل، واطبع المختار وسببه.",
          en: "On cancellation, choose from a waitlist by urgent priority first then registration order; print the chosen and reason.",
        },
        requirements: {
          ar: ["أولوية معلنة بمعيارين مرتبين.", "سبب اختيار مطبوع."],
          en: [
            "Declared priority with two ordered criteria.",
            "Selection reason printed.",
          ],
        },
        hint: {
          ar: "فرز بمفتاح مركب: عاجل أولًا ثم ترتيب.",
          en: "Sort by compound key: urgent first, then order.",
        },
        solution: {
          language: "python",
          code: 'waitlist = [("Omar", False, 1), ("Sara", True, 2), ("Ali", False, 3)]\nchosen = sorted(waitlist, key=lambda p: (not p[1], p[2]))[0]\nprint("chosen:", chosen[0], "reason: urgent priority" if chosen[1] else "reason: earliest")',
          explanation: {
            ar: "عدالة طبية معلنة تتقدم أسبقية التسجيل.",
            en: "Declared medical fairness preceding registration order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محاكاة أسبوع وقياس انتظار",
          en: "Exercise 2: simulate a week and measure wait",
        },
        prompt: {
          ar: "حاكِ خمسة طلبات حجز على جدول طبيب واحد واطبع مقبولًا ومرفوضًا بسبب ونسبة قبول.",
          en: "Simulate five booking requests on one doctor's schedule; print accepted and refused with reasons and acceptance rate.",
        },
        requirements: {
          ar: ["محاكاة بأسماء مختلقة.", "نسبة قبول مقاسة ومطبوعة."],
          en: [
            "Simulation with invented names.",
            "Acceptance rate measured and printed.",
          ],
        },
        hint: {
          ar: "جدول يبنى تدريجيًا مع كل قبول.",
          en: "Schedule builds gradually with each acceptance.",
        },
        solution: {
          language: "python",
          code: 'def can_book(existing, start, end):\n    return all(not (start < e and s < end) for s, e in existing)\n\nschedule = []\nrequests = [(9, 10), (9.5, 10.5), (10, 11), (11, 12), (11.5, 12.5)]\naccepted = 0\nfor start, end in requests:\n    if can_book(schedule, start, end):\n        schedule.append((start, end))\n        accepted += 1\n        print(start, end, "accepted")\n    else:\n        print(start, end, "refused: conflict")\nprint("acceptance rate:", accepted, "/", len(requests))',
          explanation: {
            ar: "محاكاة آمنة تقيس قبل تنفيذ حقيقي.",
            en: "Safe simulation measuring before real execution.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صياغة مقاسة تحول فوضى لمواصفة قابلة للفحص.",
      "تمثيل طبيب لمواعيده يطابق سؤال التضارب المتكرر.",
      "تداخل فترات بأصغر قطعًا يقبل التجاور السليم.",
      "مقايضة عدالة وسرعة بقرار موثق بشري.",
      "محاكاة وتجربة محدودة وقياس قبل تعميم.",
    ],
    takeawaysEn: [
      "Measured framing turns chaos into a checkable specification.",
      "Doctor-to-appointments representation matches repeated conflict question.",
      "Interval overlap with strictly-less accepts valid adjacency.",
      "Fairness-speed trade-off by documented human decision.",
      "Simulation, limited pilot, and measurement before generalization.",
    ],
    glossary: [
      {
        term: "تداخل الفترات (Interval Overlap)",
        definition: {
          ar: "تقاطع زمني بين موعدين يمنع حجزهما معًا.",
          en: "Time intersection between two appointments preventing joint booking.",
        },
      },
      {
        term: "قائمة الانتظار (Waitlist)",
        definition: {
          ar: "طلبات مؤجلة تُختار بأولوية معلنة عند فراغ.",
          en: "Deferred requests chosen by declared priority on vacancy.",
        },
      },
      {
        term: "المحاكاة (Simulation)",
        definition: {
          ar: "تجربة نظام على بيانات افتراضية آمنة قبل الواقع.",
          en: "Trialing a system on safe hypothetical data before reality.",
        },
      },
      {
        term: "الإطلاق التجريبي (Pilot Launch)",
        definition: {
          ar: "تنفيذ محدود مقاس قبل تعميم كامل.",
          en: "Limited measured execution before full generalization.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس قبل التغيير يقارن به التحسن.",
          en: "Pre-change measurement against which improvement compares.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — دراسة حالة: صياغة وتفكيك وتمثيل واختبار\nprint("frame -> decompose -> represent -> simulate -> measure")',
    quiz: [
      {
        questionAr:
          "عيادة تشكو انتظارًا فوضويًا وتريد نظامًا جديدًا فورًا. أول خطوة منهجية؟",
        questionEn:
          "A clinic complains of chaotic waiting and wants a new system immediately. First methodical step?",
        optionsAr: [
          "قياس متوسط انتظار أساسي وصياغة مدخلات ومخرجات وقيود",
          "شراء أغلى برنامج جدولة",
          "إلغاء الحجز كله",
          "توظيف أطباء بلا حساب",
        ],
        optionsEn: [
          "Measure baseline average wait and frame inputs, outputs, and constraints",
          "Buy the most expensive scheduling software",
          "Cancel all booking",
          "Hire doctors without calculation",
        ],
        answer: 0,
        explanationAr: "بلا خط أساس ومواصفة لا إثبات تحسن.",
        explanationEn:
          "Without baseline and specification, no improvement proof.",
      },
      {
        questionAr: "موعد يبدأ 10 تمامًا بعد موعد ينتهي 10 رُفض تضاربًا. التشخيص؟",
        questionEn:
          "An appointment starting exactly at 10 after one ending at 10 was refused as conflict. Diagnosis?",
        optionsAr: [
          "الطبيب مشغول حتمًا",
          "شرط تداخل بأصغر أو يساوي يرفض تجاورًا سليمًا؛ الصحيح أصغر قطعًا",
          "الساعة خاطئة",
          "لا خطأ",
        ],
        optionsEn: [
          "Doctor certainly busy",
          "Overlap condition with less-or-equal refuses valid adjacency; correct is strictly less",
          "Clock is wrong",
          "No error",
        ],
        answer: 1,
        explanationAr: "تلامس الفترات ليس تداخلًا.",
        explanationEn: "Interval touching is not overlapping.",
      },
      {
        questionAr:
          "حجز أسبقية وصول سريع يحرم حالة عاجلة متكررًا. إعادة نظر تصميم؟",
        questionEn:
          "Fast first-come booking repeatedly deprives urgent cases. Design reconsideration?",
        optionsAr: [
          "سرعة أكبر فقط",
          "إخفاء الطوارئ",
          "أولوية طبية معلنة بدالة هدف توازن سرعة وسلامة بقرار فريق موثق",
          "حجز عشوائي",
        ],
        optionsEn: [
          "More speed only",
          "Hide emergencies",
          "Declared medical priority with objective balancing speed and safety by documented team decision",
          "Random booking",
        ],
        answer: 2,
        explanationAr: "مقايضة عدالة وسرعة تُحسم بأولوية معلنة.",
        explanationEn: "Fairness-speed trade-off settles by declared priority.",
      },
      {
        questionAr: "نظام جدولة نجح محاكاةً. خطوة الإطلاق الأرشد؟",
        questionEn:
          "A scheduling system succeeded in simulation. Wisest launch step?",
        optionsAr: [
          "تعميم فوري كامل",
          "حذف النظام القديم بلا رجعة",
          "تجاهل القياس",
          "تجربة محدودة بقياس انتظار فعلي وخصوصية محمية قبل تعميم",
        ],
        optionsEn: [
          "Immediate full generalization",
          "Delete old system irreversibly",
          "Ignore measurement",
          "Limited pilot with actual wait measurement and protected privacy before generalization",
        ],
        answer: 3,
        explanationAr: "واقع مرضى حقيقيين يحتاج تدرجًا مقاسًا.",
        explanationEn: "Real patients' reality needs measured gradualism.",
      },
    ],
  },
  {
    slug: "capstone-problem-solving-project",
    titleAr:
      "المشروع الختامي: حل مشكلة كاملة من الصياغة إلى العرض (Capstone Problem-Solving Project)",
    titleEn:
      "Capstone: Solving a Complete Problem from Framing to Presentation",
    summaryAr:
      "مشروعك الختامي يثبت إتقان الكورس كله: اختر مشكلة حقيقية صغيرة النطاق، وصِغها بمواصفة، وفككها، ومثّل بياناتها، وصمّم خوارزمية، وقايض بمعايير معلنة، واختبر حدودها، وحاكِ أو نفّذ نموذجًا أوليًا، واعرض قراراتك وقياساتك وحدودك بروبرك تقييم من 100 نقطة وبوابات وحدات 60% وشهادة إتمام.",
    summaryEn:
      "Your capstone proves whole-course mastery: choose a small real problem, frame it as a specification, decompose it, represent its data, design an algorithm, trade off with declared criteria, test its boundaries, simulate or prototype it, and present decisions, measurements, and limits under a 100-point rubric, 60% unit gates, and a completion certificate.",
    duration: "180 دقيقة",
    source: "https://iste.org/standards/students",
    prerequisitesAr: [
      "اجتياز بوابات الوحدات الثلاث بحد 60% على الأقل.",
      "دراسة حالة الجدولة وكل استراتيجيات الحل.",
    ],
    prerequisitesEn: [
      "Passing all three unit gates at 60% or more.",
      "The scheduling case study and all solving strategies.",
    ],
    objectivesAr: [
      "اختيار مشكلة حقيقية صغيرة قابلة للإنجاز والقياس.",
      "إنتاج مواصفة وتفكيك وتمثيل وخوارزمية موثقة.",
      "تنفيذ نموذج أولي أو محاكاة مختبرة الحدود.",
      "عرض مقايضات وقياسات وحدود بصدق مهني.",
      "تقييم ذاتي بروبرك 100 وخطة تحسين تالية.",
    ],
    objectivesEn: [
      "Choose a small real problem feasible and measurable.",
      "Produce documented specification, decomposition, representation, algorithm.",
      "Implement a prototype or simulation with tested boundaries.",
      "Present trade-offs, measurements, and limits with professional honesty.",
      "Self-evaluate with a 100-point rubric and next improvement plan.",
    ],
    explanationAr: [
      "اختر مشكلة حقيقية صغيرة النطاق تلمسها أسبوعيًا: تنظيم مكتبة شخصية، جدولة مذاكرة، تتبع مصروفات، توزيع مهام منزل. صغر النطاق فضيلة هنا: مشكلة كاملة منتهية خير من مشروع ضخم مهجور في منتصفه.",
      "سلّم حزمة تفكير كاملة لا شيفرة فقط: مواصفة مدخلات ومخرجات وقيود، وتفكيك أجزاء بواجهات، وتمثيل بيانات مبرر بعملية متكررة، وشبه شيفرة خوارزمية، ودالة هدف مقايضات بأوزان معلنة، ومجموعة اختبار حدود وفروع، ونموذج أولي أو محاكاة بنتائج مقاسة.",
      "روبرك التقييم من 100 نقطة: صياغة مشكلة 15، تفكيك وتمثيل 15، خوارزمية وصحتها 20، اختبار حدود وفروع 15، مقايضات موثقة 10، نموذج أو محاكاة مقاسة 15، عرض وحدود وخطة تالية 10. قيّم نفسك بصدق قبل أي مقيّم خارجي؛ فجوة معلنة خير من ادعاء كمال.",
      "اعرض مشروعك قصة قرارات: مشكلة وقياس أساسي، بدائل رفضتها ولماذا، حدود حلّك الصريحة، وخطوة تالية واحدة قابلة للتنفيذ. هذا العرض بذرة معرض أعمال مهني، وشهادة إتمام الكورس تفتح بواباتها باجتياز وحدات 60% وامتحان نهائي.",
    ],
    explanationEn: [
      "Choose a small real problem you touch weekly: organizing a personal library, scheduling study, tracking expenses, distributing household tasks. Small scope is a virtue here: a complete finished problem beats a huge project abandoned midway.",
      "Deliver a complete thinking package, not code only: specification of inputs, outputs, constraints; decomposition with interfaces; data representation justified by frequent operation; algorithm pseudocode; trade-off objective with declared weights; boundary and branch test suite; and a prototype or simulation with measured results.",
      "The evaluation rubric totals 100 points: problem framing 15, decomposition and representation 15, algorithm and correctness 20, boundary and branch testing 15, documented trade-offs 10, measured prototype or simulation 15, presentation, limits, and next plan 10. Evaluate yourself honestly before any external evaluator; a declared gap beats claimed perfection.",
      "Present your project as a decision story: problem and baseline measurement, alternatives you rejected and why, your solution's explicit limits, and one executable next step. This presentation seeds a professional portfolio, and the course completion certificate unlocks through 60% unit gates and a final exam.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نموذج مصغر: منظم مذاكرة أسبوعي (Start here: an easy example first)",
          en: "Start here: an easy example first — mini model: weekly study organizer",
        },
        paragraphs: {
          ar: [
            "نموذج ختامي مصغر في أسطر: مواد بأولويات تُرتب وتُطبع خطة. مشروعك الحقيقي يوسّع الفكرة نفسها بمواصفة واختبارات وقياسات موثقة.",
            "شرح سطرًا سطرًا: (1) مواد بأولويات رقمية مدخلات المشكلة المصغرة. (2) فرز تنازلي بالأولوية: الأعلى أولًا بخوارزمية واضحة. (3) حلقة تطبع خطة المذاكرة مرتبة. (4) كل سطر مادة وأولويتها مخرجات قابلة للفحص.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A miniature capstone in lines: subjects with priorities sorted into a printed plan. Your real project expands the same idea with documented specification, tests, and measurements.",
            "Line by line: (1) Subjects with numeric priorities are the mini problem input. (2) Descending sort by priority: highest first by clear algorithm. (3) Loop prints the ordered study plan. (4) Each line a subject and priority, checkable output.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'subjects = [("math", 3), ("physics", 2), ("english", 1)]\nplan = sorted(subjects, key=lambda s: -s[1])\nfor name, priority in plan:\n    print("study:", name, "priority", priority)',
          explanation: {
            ar: "بذرة مشروع: تمثيل وخوارزمية ومخرجات واضحة.",
            en: "Project seed: representation, algorithm, clear outputs.",
          },
          expectedOutput:
            "study: math priority 3\nstudy: physics priority 2\nstudy: english priority 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "روبرك 100 نقطة يقيّم حزمة التفكير كاملة (100-point rubric for the whole thinking package)",
          en: "100-point rubric for the whole thinking package",
        },
        paragraphs: {
          ar: [
            "الروبرك يوزع الدرجات على التفكير لا الشيفرة وحدها: صياغة 15 وتفكيك وتمثيل 15 وخوارزمية 20 واختبار 15 ومقايضات 10 ونموذج مقاس 15 وعرض وحدود 10. مجموعها 100 يتحقق حسابيًا قبل اعتماد التقييم.",
            "قيّم كل بند بدليل: صفحة مواصفة، جدول اختبارات، قياس قبل وبعد. بند بلا دليل صفر مهما حسنت النية؛ هكذا يتحول التقييم الذاتي من انطباع إلى مراجعة مهنية.",
          ],
          en: [
            "The rubric distributes points over thinking, not code alone: framing 15, decomposition and representation 15, algorithm 20, testing 15, trade-offs 10, measured prototype 15, presentation and limits 10. Their sum of 100 verifies arithmetically before adopting the evaluation.",
            "Evaluate each item with evidence: specification page, test table, before-after measurement. An item without evidence scores zero however good the intention; thus self-evaluation turns from impression into professional review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {\n    "framing": 15,\n    "decomposition_representation": 15,\n    "algorithm_correctness": 20,\n    "testing_boundaries": 15,\n    "tradeoffs_documented": 10,\n    "prototype_measured": 15,\n    "presentation_limits": 10,\n}\nfor item, points in rubric.items():\n    print(item, points)\nprint("total:", sum(rubric.values()))',
          explanation: {
            ar: "روبرك متوازن مجموعه 100 نقطة متحقق حسابيًا.",
            en: "Balanced rubric totaling a verified 100 points.",
          },
          expectedOutput:
            "framing 15\ndecomposition_representation 15\nalgorithm_correctness 20\ntesting_boundaries 15\ntradeoffs_documented 10\nprototype_measured 15\npresentation_limits 10\ntotal: 100",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مشكلة صغيرة كاملة خير من ضخمة مهجورة (Small complete beats huge abandoned)",
            en: "Tip: small complete beats huge abandoned",
          },
          body: {
            ar: "اختر نطاقًا تنهيه وتقيسه وتعرضه؛ الإتقان يُثبت بحلقة كاملة من صياغة إلى عرض لا بحجم ادعاء.",
            en: "Choose a scope you finish, measure, and present; mastery is proven by a complete framing-to-presentation loop, not claim size.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: روبرك المشروع الختامي من 100 نقطة (Decision guide)",
          en: "Decision guide: Capstone project rubric out of 100 points",
        },
        paragraphs: {
          ar: ["كل بند بدليل قابل للعرض؛ مجموع البنود 100 نقطة."],
          en: ["Each item with presentable evidence; items total 100 points."],
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي من 100 نقطة",
            en: "Capstone project rubric out of 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل الإنجاز"],
            en: ["Item", "Points", "Evidence of achievement"],
          },
          rows: [
            {
              cellsAr: [
                "صياغة مشكلة وقياس أساسي",
                "15",
                "مواصفة مدخلات ومخرجات وقيود وخط أساس",
              ],
              cellsEn: [
                "Problem framing and baseline",
                "15",
                "Inputs, outputs, constraints specification and baseline",
              ],
            },
            {
              cellsAr: [
                "تفكيك وتمثيل بيانات",
                "15",
                "أجزاء بواجهات وتمثيل مبرر بعملية متكررة",
              ],
              cellsEn: [
                "Decomposition and representation",
                "15",
                "Parts with interfaces, representation justified by frequent operation",
              ],
            },
            {
              cellsAr: [
                "خوارزمية وصحتها",
                "20",
                "شبه شيفرة وتتبع وثابت أو برهان صحة",
              ],
              cellsEn: [
                "Algorithm and correctness",
                "20",
                "Pseudocode, trace, and invariant or correctness argument",
              ],
            },
            {
              cellsAr: [
                "اختبار حدود وفروع ومقايضات ونموذج وعرض",
                "50",
                "مجموعة اختبار ودالة هدف ونموذج مقاس وعرض حدود وخطة",
              ],
              cellsEn: [
                "Boundary/branch testing, trade-offs, prototype, presentation",
                "50",
                "Test suite, objective function, measured prototype, limits presentation and plan",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: مشروع ضخم مهجور",
          en: "Common mistake: huge abandoned project",
        },
        body: {
          ar: "نطاق لا ينتهي لا يثبت إتقانًا؛ صغّر المشكلة حتى حلقة كاملة منتهية.",
          en: "A scope that never ends proves no mastery; shrink the problem to a complete finished loop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: شيفرة بلا حزمة تفكير",
          en: "Common mistake: code without thinking package",
        },
        body: {
          ar: "نموذج يعمل بلا مواصفة واختبار ومقايضة نصف مشروع؛ وثّق القرارات كلها.",
          en: "A working prototype without specification, testing, and trade-offs is half a project; document all decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: ادعاء كمال بلا حدود",
          en: "Common mistake: claiming perfection without limits",
        },
        body: {
          ar: "عرض يخفي حدود الحل يفقد ثقة مقيّمه؛ أعلن حدودك وخطوتك التالية بصدق.",
          en: "A presentation hiding solution limits loses evaluator trust; declare limits and next step honestly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مواصفة مشروعك في صفحة",
          en: "Exercise 1: your project specification on one page",
        },
        prompt: {
          ar: "اكتب مواصفة مشروعك الختامي: مشكلة ومدخلات ومخرجات وقيود وخط أساس مقاس، واطبعها منظمة.",
          en: "Write your capstone specification: problem, inputs, outputs, constraints, and measured baseline; print it organized.",
        },
        requirements: {
          ar: ["خمسة عناصر مواصفة كاملة.", "خط أساس رقمي قابل للمقارنة."],
          en: [
            "Five complete specification elements.",
            "Numeric baseline comparable later.",
          ],
        },
        hint: {
          ar: "خط أساس يقاس قبل الحل لا بعده.",
          en: "Baseline is measured before the solution, not after.",
        },
        solution: {
          language: "python",
          code: 'spec = {\n    "problem": "study sessions forgotten weekly",\n    "inputs": "subjects, priorities, free hours",\n    "outputs": "ordered weekly plan",\n    "constraints": "max 2 hours daily, friday off",\n    "baseline": "2 of 5 planned sessions completed",\n}\nfor key, value in spec.items():\n    print(key, "=>", value)',
          explanation: {
            ar: "مواصفة صفحة واحدة تفتح مشروعًا قابلًا للحكم.",
            en: "One-page specification opening a judgeable project.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقييم ذاتي بالروبرك",
          en: "Exercise 2: rubric self-evaluation",
        },
        prompt: {
          ar: "قيّم نموذجًا مصغرًا ببنود الروبرك السبعة واطبع المجموع وفجوة التحسين الأكبر.",
          en: "Evaluate a mini model on the seven rubric items; print the total and largest improvement gap.",
        },
        requirements: {
          ar: ["سبعة بنود مقيمة بأدلة.", "مجموع وفجوة أكبر معلنة."],
          en: [
            "Seven items evaluated with evidence.",
            "Total and largest gap declared.",
          ],
        },
        hint: {
          ar: "الفجوة هي الحد الأقصى ناقص الدرجة.",
          en: "Gap is maximum minus score.",
        },
        solution: {
          language: "python",
          code: 'scores = {"framing": 12, "decomposition": 11, "algorithm": 16,\n          "testing": 9, "tradeoffs": 7, "prototype": 12, "presentation": 8}\nmaxima = {"framing": 15, "decomposition": 15, "algorithm": 20,\n          "testing": 15, "tradeoffs": 10, "prototype": 15, "presentation": 10}\nprint("total:", sum(scores.values()), "/ 100")\ngaps = {k: maxima[k] - scores[k] for k in scores}\nprint("largest gap:", max(gaps, key=gaps.get), max(gaps.values()), "points")',
          explanation: {
            ar: "تقييم صادق يحوّل فجوة لخطة تحسين تالية.",
            en: "Honest evaluation turning a gap into a next improvement plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشكلة صغيرة كاملة تثبت إتقانًا حقيقيًا.",
      "حزمة تفكير كاملة لا شيفرة وحدها.",
      "روبرك 100 يوزع على صياغة وخوارزمية واختبار وعرض.",
      "حدود معلنة وقياس أساسي صدق مهني.",
      "بوابات 60% وامتحان نهائي يفتحان شهادة إتمام.",
    ],
    takeawaysEn: [
      "A small complete problem proves real mastery.",
      "A complete thinking package, not code alone.",
      "100-point rubric across framing, algorithm, testing, presentation.",
      "Declared limits and baseline measurement are professional honesty.",
      "60% gates and a final exam unlock the completion certificate.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع متكامل يثبت إتقان كورس كامل.",
          en: "Integrated project proving whole-course mastery.",
        },
      },
      {
        term: "روبرك التقييم (Rubric)",
        definition: {
          ar: "بنود درجات معلنة بأدلة إنجاز لكل بند.",
          en: "Declared scoring items with achievement evidence each.",
        },
      },
      {
        term: "النموذج الأولي (Prototype)",
        definition: {
          ar: "نسخة أولى عاملة تختبر الفكرة وقياساتها.",
          en: "First working version testing the idea and its measurements.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس قبل الحل يقارن به التحسن بعده.",
          en: "Pre-solution measurement against which improvement compares.",
        },
      },
      {
        term: "معرض الأعمال (Portfolio)",
        definition: {
          ar: "مشاريع موثقة بقرارات وقياسات تثبت مهارة.",
          en: "Documented projects with decisions and measurements proving skill.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — مشروع ختامي: حلقة تفكير كاملة\nprint("frame -> decompose -> algorithm -> test -> present")\nprint("rubric total: 100 | unit gates: 60%")',
    quiz: [
      {
        questionAr:
          "مشروع ختامي ضخم لم ينتهِ مقابل صغير كامل مقاس معروض. الأقوى إثبات إتقان؟",
        questionEn:
          "A huge unfinished capstone versus a small complete measured presented one. Stronger mastery proof?",
        optionsAr: [
          "الضخم المهجور لطموحه",
          "الصغير الكامل؛ حلقة صياغة إلى عرض منتهية بدليل",
          "لا فرق",
          "الأطول شيفرة دائمًا",
        ],
        optionsEn: [
          "Huge abandoned for its ambition",
          "The small complete one; a finished framing-to-presentation loop with evidence",
          "No difference",
          "Longest code always",
        ],
        answer: 1,
        explanationAr: "الإتقان حلقة كاملة لا حجم ادعاء.",
        explanationEn: "Mastery is a complete loop, not claim size.",
      },
      {
        questionAr: "بند روبرك بلا دليل قابل للعرض. درجته المنهجية؟",
        questionEn:
          "A rubric item without presentable evidence. Its methodical score?",
        optionsAr: [
          "كاملة لحسن النية",
          "نصف الدرجة تلقائيًا",
          "صفر حتى يقدم دليل؛ النية لا تُقيَّم",
          "تُحذف من المجموع",
        ],
        optionsEn: [
          "Full for good intention",
          "Half automatically",
          "Zero until evidence is presented; intention is not evaluated",
          "Removed from total",
        ],
        answer: 2,
        explanationAr: "تقييم مهني يقيس أدلة لا انطباعات.",
        explanationEn:
          "Professional evaluation measures evidence, not impressions.",
      },
      {
        questionAr:
          "عرض مشروع يخفي حدود حله وبدائل رفضها. أثره على ثقة المقيّم؟",
        questionEn:
          "A project presentation hiding solution limits and rejected alternatives. Effect on evaluator trust?",
        optionsAr: [
          "يقوّيها بادعاء كمال",
          "لا أثر",
          "يختصر الوقت فقط",
          "يفقدها؛ حدود معلنة وبدائل مبررة صدق مهني يقوّي العرض",
        ],
        optionsEn: [
          "Strengthens it by claiming perfection",
          "No effect",
          "Only saves time",
          "Loses it; declared limits and justified alternatives are professional honesty strengthening the presentation",
        ],
        answer: 3,
        explanationAr: "صدق الحدود علامة إتقان لا ضعفه.",
        explanationEn: "Honest limits signal mastery, not weakness.",
      },
      {
        questionAr: "شرط شهادة إتمام الكورس بحسب بنيته؟",
        questionEn: "Course completion certificate condition by its structure?",
        optionsAr: [
          "اجتياز بوابات الوحدات بحد 60% وامتحان نهائي ومشروع ختامي مقيّم",
          "مشاهدة درس واحد",
          "حفظ المصطلحات فقط",
          "لا شرط",
        ],
        optionsEn: [
          "Passing unit gates at 60%, a final exam, and an evaluated capstone",
          "Watching one lesson",
          "Memorizing terms only",
          "No condition",
        ],
        answer: 0,
        explanationAr: "إتقان مقاس ببوابات ومشروع لا حضور فقط.",
        explanationEn:
          "Mastery measured by gates and project, not attendance only.",
      },
    ],
  },
];
