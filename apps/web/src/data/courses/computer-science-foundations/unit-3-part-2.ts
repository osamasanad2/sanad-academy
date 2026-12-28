import type { CourseLesson } from "@/data/course-types";

export const csFoundationsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "ethics-society-computing",
    titleAr:
      "أخلاقيات الحوسبة والمجتمع: خصوصية وتحيز وإتاحة واستدامة ومسؤولية (Computing ethics and society)",
    titleEn:
      "Computing ethics and society: privacy, bias, accessibility, sustainability, and responsibility",
    summaryAr:
      "تقنية تمس مليارات بشر: خصوصية ومراقبة، وتحيز خوارزمي وعدالة، وإتاحة لذوي إعاقة، واستدامة طاقة ونفايات، وملكية فكرية ومصدر مفتوح، ومسؤولية مهنية عند فشل أنظمة، لأن مهندسا بلا أخلاق يبني ضررا فعالا.",
    summaryEn:
      "Technology touching billions: privacy and surveillance, algorithmic bias and fairness, accessibility for people with disabilities, energy and waste sustainability, intellectual property and open source, and professional responsibility when systems fail—because an engineer without ethics builds efficient harm.",
    duration: "85 دقيقة",
    source: "https://www.acm.org/code-of-ethics",
    prerequisitesAr: [
      "دروس أمن وخصوصية وبيانات وذكاء اصطناعي لمحة.",
      "تطبيقات تستخدمها تمس بياناتك وقراراتك يوميا.",
      "استعداد نقاش مسؤولية لا شعارات فقط.",
    ],
    prerequisitesEn: [
      "Security, privacy, data, and AI overview lessons.",
      "Apps you use touch your data and decisions daily.",
      "Readiness to discuss responsibility, not slogans only.",
    ],
    objectivesAr: [
      "تحليل أثر نظام على خصوصية ومراقبة وحقوق.",
      "كشف تحيز بيانات وخوارزمية وقياس عدالة.",
      "تطبيق إتاحة أساسية: تباين ولوحة مفاتيح وقارئ شاشة.",
      "تقدير بصمة طاقة ونفايات قرارات تقنية.",
      "صياغة مسؤولية مهنية وإفصاح عند خطأ نظام.",
    ],
    objectivesEn: [
      "Analyze system impact on privacy, surveillance, and rights.",
      "Detect data and algorithm bias and measure fairness.",
      "Apply basic accessibility: contrast, keyboard, screen reader.",
      "Estimate energy and waste footprint of technical decisions.",
      "Formulate professional responsibility and disclosure on system error.",
    ],
    explanationAr: [
      "كل نظام قرارات قيم متنكرة تقنية: بيانات تجمع، افتراضات واجهة، ترتيب نتائج، أهلية خدمة. خصوصية حق تحكم بمعلومات شخصية لا إخفاء خطأ، ومراقبة جماعية تغير سلوك بشر حتى بلا عقاب. مهندس يسأل قبل بناء: من يستفيد؟ من يتضرر؟ من لا صوت له؟ ما بديل أقل تدخلا؟",
      "تحيز خوارزمي يدخل ببيانات تاريخية منحازة أو تسميات بشرية أو مقياس نجاح ناقص أو غياب فئات باختبار. نظام توظيف أو قروض أو عدالة يضخم ظلم ماض بسرعة واتساق. علاج: بيانات ممثلة، قياس أداء بفئات، شفافية قرار، مراجعة بشرية وطعن، ورفض أتمتة قرار عالي خطورة بلا ضمانات.",
      "إتاحة (Accessibility) تصميم يخدم ذوي إعاقة بصرية وسمعية وحركية ومعرفية: تباين كاف، تنقل لوحة مفاتيح، نص بديل صور، ترجمة مرئية، لغة واضحة. ليست إضافة خيرية بل جودة وسوق وحق، وغالبا تفيد الجميع بظروف صعبة كشمس ساطعة ويد مشغولة. معايير WCAG إرشاد عملي قابل فحص.",
      "استدامة: مراكز بيانات وشبكات وأجهزة تستهلك طاقة ومواد وتنتج نفايات إلكترونية. كفاءة خوارزمية وإطالة عمر جهاز وطاقة متجددة وتصميم قابل إصلاح قرارات مهندس. ملكية فكرية توازن حافز مبدع وانتشار معرفة، وتراخيص مصدر مفتوح عقود اجتماعية تحترم. مسؤولية مهنية: لا ضرر، صدق، كفاءة، إفصاح تضارب، ورفض عمل يخالف أخلاقا بوضوح.",
    ],
    explanationEn: [
      "Every system is value decisions disguised as technology: data collected, interface defaults, result ranking, service eligibility. Privacy is right to control personal information, not hiding wrongdoing; mass surveillance changes human behavior even without punishment. An engineer asks before building: who benefits? Who is harmed? Who has no voice? What less intrusive alternative exists?",
      "Algorithmic bias enters via biased historical data, human labels, incomplete success metric, or absent groups in testing. Hiring, lending, or justice system amplifies past injustice with speed and consistency. Cure: representative data, performance measured by group, decision transparency, human review and appeal, refusing to automate high-stakes decisions without safeguards.",
      "Accessibility designs for visual, hearing, motor, and cognitive disabilities: sufficient contrast, keyboard navigation, image alt text, captions, clear language. Not charitable add-on but quality, market, and right, often helping everyone in hard conditions like bright sun and busy hand. WCAG standards are practical checkable guidance.",
      "Sustainability: data centers, networks, and devices consume energy and materials, produce e-waste. Algorithm efficiency, device longevity, renewable energy, and repairable design are engineer decisions. Intellectual property balances creator incentive and knowledge spread; open-source licenses are social contracts to respect. Professional responsibility: no harm, honesty, competence, conflict disclosure, refusing clearly unethical work.",
    ],
    sections: [
      {
        title: {
          ar: "خصوصية ومراقبة وتصميم أقل تدخلا (Privacy, surveillance, and least-intrusive design)",
          en: "Privacy, surveillance, and least-intrusive design",
        },
        paragraphs: {
          ar: [
            "تطبيق مصباح يطلب موقعا وجهات اتصال وميكروفون بلا حاجة: جمع زائد خطر تسريب ومراقبة. بديل أقل تدخلا يعمل محليا بلا حساب ويجمع مجهولا مجمعا فقط. أسئلة تصميم: هل نحتاج بيانات أصلا؟ هل تعالج على جهاز؟ كم نحتفظ؟ من يصل؟ كيف يحذف مستخدم؟",
            "موافقة مستنيرة بلغة واضحة وخيارات حقيقية لا أزرار مخادعة داكنة النمط. ثقة طويلة أثمن من نمو قصير بخداع واجهة.",
          ],
          en: [
            "A flashlight app requesting location, contacts, and microphone needlessly: excess collection is leak and surveillance risk. Least-intrusive alternative works locally without account, collecting only anonymous aggregate. Design questions: do we need data at all? Process on device? How long retain? Who accesses? How does user delete?",
            "Informed consent in clear language with real choices, not deceptive dark-pattern buttons. Long trust is worth more than short growth by interface deception.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'permissions = {"flashlight": ["camera LED"],\n               "requested": ["location", "contacts", "microphone"]}\nneeded = set(permissions["flashlight"])\nfor item in permissions["requested"]:\n    print(item, "needed?" , item in needed)\nprint("least data, least risk")',
          explanation: {
            ar: "صلاحيات زائدة خطر بلا وظيفة.",
            en: "Excess permissions are risk without function.",
          },
          expectedOutput: `location needed? False
contacts needed? False
microphone needed? False
least data, least risk`,
        },
        table: {
          title: {
            ar: "قرار: أي تصميم أخلاقي لأي موقف؟ (Decision: which ethical design for which situation?)",
            en: "Decision: which ethical design for which situation?",
          },
          headers: {
            ar: ["الموقف", "التصميم", "السبب"],
            en: ["Situation", "Design", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات حساسة غير لازمة",
                "لا تجمع أصلًا",
                "لا تسرب لما لا يوجد",
              ],
              cellsEn: [
                "Unneeded sensitive data",
                "Do not collect at all",
                "What does not exist cannot leak",
              ],
            },
            {
              cellsAr: [
                "قرار توظيف آلي",
                "مراجعة بشرية وطعن وقياس فئات",
                "خطورة وتحيز محتمل",
              ],
              cellsEn: [
                "Automated hiring decision",
                "Human review, appeal, group metrics",
                "High stakes, possible bias",
              ],
            },
            {
              cellsAr: [
                "واجهة لجمهور واسع",
                "إتاحة WCAG من بداية",
                "حق وجودة وسوق",
              ],
              cellsEn: [
                "Interface for wide public",
                "WCAG accessibility from start",
                "Right, quality, market",
              ],
            },
            {
              cellsAr: [
                "نموذج ضخم لكل مهمة صغيرة",
                "نموذج أصغر كاف",
                "طاقة وكلفة بلا فقد جودة",
              ],
              cellsEn: [
                "Huge model for every small task",
                "Sufficient smaller model",
                "Energy and cost without quality loss",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أنماط داكنة خداع لا تصميم ذكي",
            en: "Warning: dark patterns are deception, not smart design",
          },
          body: {
            ar: "إخفاء إلغاء وتضليل موافقة يكسر ثقة وقانونًا أحيانًا؛ وضوح خيارات معيار مهني.",
            en: "Hiding cancellation and misleading consent breaks trust and sometimes law; clear choices are professional standard.",
          },
        },
      },
      {
        title: {
          ar: "تحيز خوارزمي يقاس بفئات لا متوسط فقط (Algorithmic bias measured by groups, not average only)",
          en: "Algorithmic bias measured by groups, not average only",
        },
        paragraphs: {
          ar: [
            "دقة إجمالية 95% قد تخفي 60% لفئة صغيرة متضررة. قس أداء بفئات ذات صلة وسياق، وابحث بيانات تدريب ممثلة وتسميات عادلة ومقياس نجاح لا يكافئ ظلما. عدالة تعريفات متعددة متنازعة رياضيا أحيانا؛ اختيارها قرار مجتمعي شفاف لا تقني صامت.",
            "إنسان في حلقة قرار عالي خطورة وطعن مفهوم وشرح أسباب حد أدنى مسؤولية، لا أتمتة عمياء بحجة كفاءة.",
          ],
          en: [
            "Overall 95% accuracy may hide 60% for a small harmed group. Measure performance by relevant groups and context; seek representative training data, fair labels, success metric not rewarding injustice. Fairness definitions are multiple, sometimes mathematically conflicting; choosing is a transparent societal decision, not silent technical one.",
            "Human in high-stakes decision loop, understandable appeal, and reason explanation are minimum responsibility, not blind automation for efficiency.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'accuracy = {"overall": 0.95, "group A": 0.97, "group B": 0.62}\nfor name, value in accuracy.items():\n    print(name, f"{value:.0%}")\nprint("average hides group harm: measure by group")',
          explanation: {
            ar: "دقة إجمالية تخفي ضرر فئة صغيرة.",
            en: "Overall accuracy hides small-group harm.",
          },
          expectedOutput: `overall 95%
group A 97%
group B 62%
average hides group harm: measure by group`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خوارزمية محايدة رياضيًا قد تظلم اجتماعيًا",
            en: "Note: mathematically neutral algorithm can socially wrong",
          },
          body: {
            ar: "بيانات ومقياس وسياق بشرية؛ حياد شيفرة لا يضمن عدالة نتيجة.",
            en: "Data, metric, and context are human; code neutrality does not guarantee outcome fairness.",
          },
        },
      },
      {
        title: {
          ar: "إتاحة واستدامة ومسؤولية مهنية (Accessibility, sustainability, and professional responsibility)",
          en: "Accessibility, sustainability, and professional responsibility",
        },
        paragraphs: {
          ar: [
            "اختبر واجهتك بلوحة مفاتيح فقط وقارئ شاشة وتباين ونص مكبر؛ إصلاح مبكر أرخص وأكرم من ترقيع لاحق. كفاءة خوارزمية ونموذج أصغر وإطالة جهاز استدامة عملية بيد مهندس يوميا لا مؤتمرات فقط.",
            "عند خطأ نظام يضر بشرا: أوقف ضررا، أبلغ بصدق، أصلح سببا، عوض متضررا، وثق درسا. إخفاء خطأ يحول حادثا لفضيحة وثقة منهارة. مدونة أخلاق ACM مرجع مهني عملي.",
          ],
          en: [
            "Test your interface keyboard-only, screen reader, contrast, enlarged text; early fix is cheaper and more dignified than later patching. Algorithm efficiency, smaller model, and device longevity are daily engineer sustainability, not conferences only.",
            "When system error harms people: stop harm, disclose honestly, fix cause, compensate harmed, document lesson. Hiding error turns incident into scandal and collapsed trust. ACM code of ethics is a practical professional reference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'checks = ["keyboard navigation", "contrast ratio",\n          "alt text", "captions", "clear language"]\nfor check in checks:\n    print("accessibility:", check)\nprint("design for everyone from the start")',
          explanation: {
            ar: "فحص إتاحة أساسي قبل إطلاق واجهة.",
            en: "Basic accessibility check before interface launch.",
          },
          expectedOutput: `accessibility: keyboard navigation
accessibility: contrast ratio
accessibility: alt text
accessibility: captions
accessibility: clear language
design for everyone from the start`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أشرك متضررين محتملين مبكرًا",
            en: "Tip: involve potentially harmed people early",
          },
          body: {
            ar: "من يتحمل أثر نظام يرى مخاطر لا يراها مصمم مريح؛ مشاركة تصميم أخلاق وجودة معًا.",
            en: "Who bears system impact sees risks comfortable designer misses; participatory design is ethics and quality together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقنية محايدة فلا مسؤولية مصمم",
          en: "Mistake: technology neutral so designer not responsible",
        },
        body: {
          ar: "قرارات بيانات وافتراضات ومقاييس بشرية بأثر اجتماعي؛ مسؤولية لا تختفي خلف خوارزمية.",
          en: "Data, default, and metric decisions are human with social impact; responsibility does not vanish behind algorithm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إتاحة تضاف قبل إطلاق بأسبوع",
          en: "Mistake: accessibility added a week before launch",
        },
        body: {
          ar: "ترقيع متأخر مكلف وناقص؛ صمم واختبر إتاحة من بداية كأي متطلب جودة.",
          en: "Late patching is costly and incomplete; design and test accessibility from start like any quality requirement.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مصدر مفتوح يعني بلا ترخيص أو حقوق",
          en: "Mistake: open source means no license or rights",
        },
        body: {
          ar: "تراخيص عقود استخدام وشروط نسب ومشاركة؛ اقرأ واحترم قبل دمج بمشروع.",
          en: "Licenses are use contracts with attribution and sharing terms; read and respect before integrating.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق أخلاقي تطبيق (Exercise: ethical audit of an app)",
          en: "Exercise: ethical audit of an app",
        },
        prompt: {
          ar: "دقق تطبيقا تستخدمه: بيانات وصلاحيات وموافقة وإتاحة وأنماط داكنة، واقترح بديلا أقل تدخلا لكل ملاحظة.",
          en: "Audit an app you use: data, permissions, consent, accessibility, dark patterns; propose least-intrusive alternative per finding.",
        },
        requirements: {
          ar: ["خمس ملاحظات موثقة بأمثلة.", "بديل عملي لكل ملاحظة."],
          en: [
            "Five documented findings with examples.",
            "Practical alternative per finding.",
          ],
        },
        hint: {
          ar: "لا تشارك بيانات شخصية في تدقيقك.",
          en: "Share no personal data in your audit.",
        },
        solution: {
          language: "python",
          code: 'audit = [("location permission", "remove: not needed"),\n         ("no alt text", "add descriptions"),\n         ("hidden cancel", "clear cancel button")]\nfor finding, fix in audit:\n    print(finding, "->", fix)',
          explanation: {
            ar: "تدقيق أخلاقي ببدائل عملية لا شعارات.",
            en: "Ethical audit with practical alternatives, not slogans.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قياس عدالة نموذج بفئات (Exercise: measure model fairness by groups)",
          en: "Exercise: measure model fairness by groups",
        },
        prompt: {
          ar: "احسب دقة نموذج وهمي إجمالا وبفئتين، وحدد ضررا مخفيا وإجراء تصحيح ومراجعة بشرية.",
          en: "Compute dummy model accuracy overall and by two groups, identify hidden harm, correction, and human review.",
        },
        requirements: {
          ar: ["دقة إجمالية وبفئات محسوبة.", "إجراء تصحيح وطعن مقترحان."],
          en: [
            "Overall and group accuracy computed.",
            "Correction and appeal proposed.",
          ],
        },
        hint: {
          ar: "أعداد صغيرة تكفي كشف مبدأ.",
          en: "Small numbers suffice to reveal principle.",
        },
        solution: {
          language: "python",
          code: 'results = {"A": (97, 100), "B": (62, 100)}\ntotal_correct = sum(c for c, _ in results.values())\ntotal = sum(n for _, n in results.values())\nprint("overall", total_correct / total)\nfor group, (correct, n) in results.items():\n    print(group, correct / n)',
          explanation: {
            ar: "قياس فئات يكشف ضررا يخفيه متوسط.",
            en: "Group measurement reveals harm average hides.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام قرارات قيم: من يستفيد ومن يتضرر؟",
      "خصوصية أقل بيانات وموافقة واضحة وتصميم أقل تدخلا.",
      "تحيز يقاس بفئات ويعالج بيانات ومراجعة وطعن.",
      "إتاحة حق وجودة من بداية لا ترقيع لاحق.",
      "مسؤولية مهنية إفصاح وإصلاح لا إخفاء خطأ.",
    ],
    takeawaysEn: [
      "System is value decisions: who benefits, who is harmed?",
      "Privacy: least data, clear consent, least-intrusive design.",
      "Bias measured by groups, treated with data, review, appeal.",
      "Accessibility right and quality from start, not late patch.",
      "Professional responsibility: disclose and fix, not hide error.",
    ],
    glossary: [
      {
        term: "خصوصية (Privacy)",
        definition: {
          ar: "خصوصية: تحكم بمعلومات شخصية.",
          en: "Control over personal information.",
        },
      },
      {
        term: "تحيز خوارزمي (Algorithmic bias)",
        definition: {
          ar: "تحيز خوارزمي: ظلم منهجي ببيانات أو مقياس.",
          en: "Systematic unfairness via data or metric.",
        },
      },
      {
        term: "إتاحة (Accessibility)",
        definition: {
          ar: "إتاحة: تصميم يخدم ذوي إعاقة والجميع.",
          en: "Design serving disabled people and everyone.",
        },
      },
      {
        term: "نمط داكن (Dark pattern)",
        definition: {
          ar: "نمط داكن: واجهة تخدع مستخدم لاختيار.",
          en: "Interface deceiving user into a choice.",
        },
      },
      {
        term: "استدامة (Sustainability)",
        definition: {
          ar: "استدامة: طاقة ومواد ونفايات بمسؤولية.",
          en: "Responsible energy, materials, and waste.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: ethics checklist\nfor question in ["who benefits?", "who is harmed?",\n                 "least data?", "accessible?", "appeal path?"]:\n    print(question)',
    quiz: [
      {
        questionAr: "نموذج توظيف دقة 95% إجمالا و62% لفئة. استنتاج مسؤول؟",
        questionEn:
          "Hiring model 95% overall, 62% for a group. Responsible conclusion?",
        optionsAr: [
          "ممتاز بمتوسطه فانشره",
          "احذف فئة من قياس",
          "زد بيانات فئة متفوقة فقط",
          "ضرر فئة مخفي يحتاج تحقيقا وتصحيحا ومراجعة بشرية",
        ],
        optionsEn: [
          "Excellent by average, ship it",
          "Remove group from measurement",
          "Add only advantaged group data",
          "Hidden group harm needs investigation, correction, human review",
        ],
        answer: 3,
        explanationAr: "متوسط يخفي ظلما منهجيا لفئة.",
        explanationEn: "Average hides systematic group injustice.",
      },
      {
        questionAr: "تطبيق مصباح يطلب موقعا وجهات اتصال. مبدأ منتهك؟",
        questionEn:
          "Flashlight app requests location and contacts. Principle violated?",
        optionsAr: [
          "أقل بيانات وتدخل وخصوصية بتصميم",
          "توافر نظام",
          "ضغط بيانات",
          "سرعة معالج",
        ],
        optionsEn: [
          "Least data/intrusion and privacy by design",
          "System availability",
          "Data compression",
          "CPU speed",
        ],
        answer: 0,
        explanationAr: "جمع بلا وظيفة خطر بلا منفعة.",
        explanationEn: "Collection without function is risk without benefit.",
      },
      {
        questionAr: "إتاحة واجهة أفضل توقيت لمعالجتها؟",
        questionEn: "Best time to address interface accessibility?",
        optionsAr: [
          "قبل إطلاق بيوم",
          "تصميم واختبار من بداية بمعايير WCAG",
          "بعد شكاوى فقط",
          "لا حاجة لجمهور واسع",
        ],
        optionsEn: [
          "Day before launch",
          "Design and test from start with WCAG standards",
          "Only after complaints",
          "No need for wide public",
        ],
        answer: 1,
        explanationAr: "مبكر أرخص وأكرم وأجود.",
        explanationEn: "Early is cheaper, more dignified, higher quality.",
      },
      {
        questionAr: "خطأ نظامك ضر مستخدمين. تصرف مهني؟",
        questionEn: "Your system error harmed users. Professional action?",
        optionsAr: [
          "أخف خطأ حتى ينسى",
          "ألق لوما على مستخدمين",
          "أوقف ضررا وأبلغ بصدق وأصلح سببا وعوض ووثق",
          "احذف سجلات",
        ],
        optionsEn: [
          "Hide error until forgotten",
          "Blame users",
          "Stop harm, disclose honestly, fix cause, compensate, document",
          "Delete logs",
        ],
        answer: 2,
        explanationAr: "إفصاح وإصلاح يحفظان ثقة ومهنة.",
        explanationEn: "Disclosure and fixing preserve trust and profession.",
      },
    ],
  },
  {
    slug: "cs-foundations-capstone",
    titleAr:
      "المشروع الختامي: محاكاة حاسوب مصغر ونظام متكامل بسلّم التقييم 100 نقطة (Capstone project)",
    titleEn:
      "Capstone project: simulate a mini computer and integrated system with 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: ابن محاكاة حاسوب مصغر بتمثيل ثنائي وبوابات منطق وخوارزمية بحث وفرز وهيكل بيانات وذاكرة وتعليمات وملف بيانات وفحص أمن وخصوصية، ووثق قرارات ومقايضات واختبر حدودا، بسلّم التقييم تقييم 100 نقطة.",
    summaryEn:
      "Capstone integrating the whole course: build a mini-computer simulation with binary representation, logic gates, search and sort algorithms, data structure, memory and instructions, data file, and security/privacy check; document decisions and trade-offs and test edges, with a 100-point rubric.",
    duration: "180 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    prerequisitesAr: [
      "كل دروس الكورس السابقة وحدة وحدة.",
      "Python أساسي أو لغة تفضلها بأمثلة قابلة تشغيل.",
      "وقت مركز وملف توثيق قرارات من البداية.",
    ],
    prerequisitesEn: [
      "All previous course lessons unit by unit.",
      "Basic Python or preferred language with runnable examples.",
      "Focused time and decision documentation file from start.",
    ],
    objectivesAr: [
      "بناء محاكاة تجمع تمثيلا ومنطقا وخوارزمية وهيكلا.",
      "تنفيذ ذاكرة وتعليمات مصغرة بدورة جلب وتنفيذ.",
      "حفظ بيانات واسترجاعها بترميز UTF-8 وفحص سلامة.",
      "تطبيق فحص أمن وخصوصية وإتاحة أساسي.",
      "توثيق مقايضات واختبار حدود وتقييم بسلّم التقييم.",
    ],
    objectivesEn: [
      "Build simulation combining representation, logic, algorithm, structure.",
      "Implement mini memory and instructions with fetch-execute cycle.",
      "Store and retrieve data in UTF-8 with integrity check.",
      "Apply basic security, privacy, and accessibility check.",
      "Document trade-offs, test edges, evaluate by rubric.",
    ],
    explanationAr: [
      "مشروعك نظام صغير كامل الطبقات: مدخلات نصية عربية ترمز UTF-8 وبايتات، وبوابات منطق تقرر صلاحية، وهيكل بيانات ينظم سجلات، وخوارزمية فرز وبحث بتعقيد مقاس، وذاكرة وتعليمات مصغرة تنفذ برنامجا، وحفظ ملف ببصمة سلامة، وواجهة نصية واضحة ميسرة. ليس منتجا تجاريا بل إثبات فهم طبقات متصلة.",
      "ابدأ بمتطلبات وتصميم مكتوب: مستخدم ومشكلة وعمليات متكررة وهيكل مختار ومقايضات. نفذ وحدات صغيرة مختبرة: تمثيل، منطق، هيكل، خوارزمية، معالج مصغر، حفظ. ادمج تدريجيا ولا تكتب كل شيء دفعة واحدة. كل وحدة اختبار حدود: فارغ وقصوى ومكرر ومدخل خاطئ.",
      "أمن وخصوصية وإتاحة ليست زينة ختامية: أقل بيانات، لا أسرار بشيفرة، تحقق مدخلات، بصمة سلامة ملف، رسائل خطأ واضحة، تنقل نصي بسيط وتباين إن واجهة رسومية. وثق ما لم تنفذه وحدود نظامك بصدق؛ مهندس يعرف حدود عمله.",
      "سلّم التقييم 100 نقطة: تمثيل ومنطق 20، خوارزمية وهيكل وتعقيد 20، معالج وذاكرة 20، حفظ وسلامة 15، أمن وخصوصية وإتاحة 15، توثيق واختبار وعرض 10. اجتياز وحدات 60% بوابة كورس، ومشروع قوي 85 فأعلى بتوثيق قرارات وقياسات لا شيفرة فقط.",
    ],
    explanationEn: [
      "Your project is a small full-layer system: Arabic text input encoded UTF-8 bytes, logic gates deciding permission, data structure organizing records, sort and search algorithm with measured complexity, mini memory and instructions executing a program, file storage with integrity fingerprint, and clear accessible text interface. Not a commercial product but proof of connected-layer understanding.",
      "Start with written requirements and design: user, problem, frequent operations, chosen structure, trade-offs. Implement small tested units: representation, logic, structure, algorithm, mini CPU, storage. Integrate gradually; do not write everything at once. Each unit edge-tested: empty, extremes, duplicates, invalid input.",
      "Security, privacy, and accessibility are not closing decoration: least data, no secrets in code, input validation, file integrity fingerprint, clear error messages, simple text navigation and contrast if graphical. Document what you did not implement and system limits honestly; an engineer knows work boundaries.",
      "100-point rubric: representation and logic 20, algorithm, structure, and complexity 20, CPU and memory 20, storage and integrity 15, security, privacy, and accessibility 15, documentation, testing, and presentation 10. Unit pass gate is 60%; strong project is 85+ with documented decisions and measurements, not code alone.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم نظامك المصغر بطبقات وقرارات (Design your mini system in layers and decisions)",
          en: "Design your mini system in layers and decisions",
        },
        paragraphs: {
          ar: [
            "اختر سياقا محبوبا: مكتبة كتب، سجل طلاب، مخزون صغير، مهام دراسة. حدد عمليات متكررة تبرر هيكلا: بحث بمفتاح تجزئة، ترتيب قائمة، تراجع مكدس. ارسم طبقات: واجهة، منطق صلاحية، هيكل وخوارزمية، ذاكرة وتعليمات، ملف وبصمة. قرار مكتوب قبل شيفرة يوفر إعادة كتابة.",
            "نطاق صغير كامل يهزم طموحا ضخما ناقصا: خمس عمليات تعمل مختبرة موثقة خير من عشرين نصف عاملة. أكمل نواة ثم وسع إن بقي وقت.",
          ],
          en: [
            "Choose a beloved context: book library, student registry, small inventory, study tasks. Define frequent operations justifying structure: key lookup hashing, ordered list, undo stack. Draw layers: interface, permission logic, structure and algorithm, memory and instructions, file and fingerprint. Written decision before code saves rewriting.",
            "Small complete scope beats huge incomplete ambition: five working tested documented operations beat twenty half-working. Complete core, then expand if time remains.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'design = {\n    "context": "study task manager",\n    "structure": "dict by id + sorted list",\n    "algorithm": "binary search on sorted titles",\n    "storage": "JSON UTF-8 + SHA-256 fingerprint",\n}\nfor key, value in design.items():\n    print(key, "->", value)',
          explanation: {
            ar: "تصميم مكتوب قبل شيفرة بقرارات مبررة.",
            en: "Written design before code with justified decisions.",
          },
          expectedOutput: `context -> study task manager
structure -> dict by id + sorted list
algorithm -> binary search on sorted titles
storage -> JSON UTF-8 + SHA-256 fingerprint`,
        },
        table: {
          title: {
            ar: "قرار: سلّم التقييم مشروعك 100 نقطة (Decision: your project rubric, 100 points)",
            en: "Decision: your project rubric, 100 points",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["تمثيل ومنطق", "20", "تحويلات وبوابات مختبرة"],
              cellsEn: [
                "Representation and logic",
                "20",
                "Tested conversions and gates",
              ],
            },
            {
              cellsAr: [
                "خوارزمية وهيكل وتعقيد",
                "20",
                "قياس خطوات واختيار مبرر",
              ],
              cellsEn: [
                "Algorithm, structure, complexity",
                "20",
                "Step measurement, justified choice",
              ],
            },
            {
              cellsAr: ["معالج وذاكرة مصغرة", "20", "دورة تعليمة منفذة وموثقة"],
              cellsEn: [
                "Mini CPU and memory",
                "20",
                "Executed documented instruction cycle",
              ],
            },
            {
              cellsAr: [
                "حفظ وسلامة وأمن وإتاحة وتوثيق",
                "40",
                "بصمة وفحص واختبار وعرض",
              ],
              cellsEn: [
                "Storage, integrity, security, accessibility, docs",
                "40",
                "Fingerprint, checks, tests, presentation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نطاق صغير كامل يهزم ضخمًا ناقصًا",
            en: "Tip: small complete scope beats huge incomplete",
          },
          body: {
            ar: "نواة تعمل مختبرة موثقة إثبات فهم؛ توسع بعد اكتمال لا قبله.",
            en: "Working tested documented core proves understanding; expand after completion, not before.",
          },
        },
      },
      {
        title: {
          ar: "تنفيذ وحدات واختبار حدود كل وحدة (Implement units and edge-test each)",
          en: "Implement units and edge-test each",
        },
        paragraphs: {
          ar: [
            "وحدة تمثيل تحول نصا لبايتات وعددا لثنائي وسداسي، ومنطق صلاحية بجدول حقيقة، وهيكل سجلات ببحث وفرز مقاس خطوات، ومعالج مصغر بتعليمات حمل وجمع وخزن وقفز. اختبر كل وحدة منفردة قبل دمج: فارغ وواحد ومكرر وقصوى وخاطئ.",
            "دمج تدريجي بتشغيل متكرر يكشف خطأ قريبا من سببه. احفظ نسخا بGit أو ملفات مرقمة لتعود عند كسر، ووثق قرارات أثناء لا من ذاكرة نهاية.",
          ],
          en: [
            "Representation unit converts text to bytes and number to binary/hex; permission logic with truth table; record structure with measured search/sort steps; mini CPU with load, add, store, jump instructions. Test each unit alone before integrating: empty, one, duplicates, extremes, invalid.",
            "Gradual integration with frequent runs reveals error near its cause. Keep versions with Git or numbered files to return on breakage; document decisions during, not from end memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# mini system core: records + logic + search\ntasks = {1: "algorithms", 2: "networks", 3: "logic"}\nlogged, owner = True, True\ncan_edit = logged and owner\ntitles = sorted(tasks.values())\nprint("can edit:", can_edit)\nprint("sorted titles:", titles)\nprint("binary search ready:", titles == sorted(titles))',
          explanation: {
            ar: "نواة نظام: هيكل ومنطق وترتيب بحث.",
            en: "System core: structure, logic, sorted search.",
          },
          expectedOutput: `can edit: True
sorted titles: ['algorithms', 'logic', 'networks']
binary search ready: True`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبر وحدة قبل دمجها",
            en: "Note: test a unit before integrating it",
          },
          body: {
            ar: "خطأ بوحدة منفردة سهل عزل؛ أخطاء دمج كل شيء دفعة واحدة متشابكة ومحبطة.",
            en: "Error in isolated unit is easy to isolate; integrating everything at once tangles errors frustratingly.",
          },
        },
      },
      {
        title: {
          ar: "حفظ وسلامة وأمن وعرض ختامي (Storage, integrity, security, and final presentation)",
          en: "Storage, integrity, security, and final presentation",
        },
        paragraphs: {
          ar: [
            "احفظ سجلات JSON بترميز UTF-8 صريح، واحسب بصمة SHA-256 عند حفظ وتحقق عند تحميل لكشف تعديل أو فساد. لا أسرار بشيفرة، تحقق مدخلات وحدود، أقل بيانات شخصية، رسائل خطأ مفهومة. عرض ختامي: مشكلة وتصميم وقياس تعقيد واختبار حدود وحدود نظام وخطوة تالية.",
            "قيم نفسك بسلّم التقييم بصدق وحدد أضعف معيار لتحسين واحد مركز. مشروع تعليمي قيمته تعلم موثق لا ادعاء كمال.",
          ],
          en: [
            "Store records as JSON with explicit UTF-8 encoding; compute SHA-256 fingerprint on save and verify on load detecting tampering or corruption. No secrets in code, validate inputs and bounds, least personal data, understandable errors. Final presentation: problem, design, complexity measurement, edge tests, system limits, next step.",
            "Score yourself honestly by rubric and identify weakest criterion for one focused improvement. Learning project value is documented learning, not perfection claim.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import hashlib, json\nrecords = [{"id": 1, "title": "خوارزميات"}, {"id": 2, "title": "شبكات"}]\npayload = json.dumps(records, ensure_ascii=False).encode("utf-8")\nfingerprint = hashlib.sha256(payload).hexdigest()\nprint("bytes:", len(payload))\nprint("fingerprint:", fingerprint[:16], "...")\nprint("verify:", hashlib.sha256(payload).hexdigest() == fingerprint)',
          explanation: {
            ar: "حفظ عربي UTF-8 وبصمة سلامة متحقق منها.",
            en: "Arabic UTF-8 storage with verified integrity fingerprint.",
          },
          expectedOutput: `bytes: 76
fingerprint: 87cab39105ef4e22 ...
verify: True`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا أسرار ولا بيانات زائدة بمشروعك",
            en: "Warning: no secrets or excess data in your project",
          },
          body: {
            ar: "مفاتيح وكلمات وبيانات شخصية لا تدخل شيفرة أو عرضًا؛ أمثلة وهمية واضحة دائمًا.",
            en: "Keys, passwords, and personal data never enter code or presentation; clear dummy examples always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بدء شيفرة بلا تصميم مكتوب",
          en: "Mistake: starting code without written design",
        },
        body: {
          ar: "قرارات هيكل وخوارزمية ونطاق تتخبط أثناء تنفيذ؛ صفحة تصميم توفر أيام إعادة.",
          en: "Structure, algorithm, and scope decisions flail during implementation; a design page saves days of rework.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ضخم ناقص بدل نواة كاملة",
          en: "Mistake: huge incomplete scope instead of complete core",
        },
        body: {
          ar: "خمس عمليات مختبرة موثقة تثبت فهم طبقات؛ عشرون نصف عاملة تثبت تشتتا.",
          en: "Five tested documented operations prove layer understanding; twenty half-working prove scattering.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: عرض شيفرة بلا قياس وحدود",
          en: "Mistake: presenting code without measurement and limits",
        },
        body: {
          ar: "تعقيد واختبار حدود وحدود نظام وصدق ما لم ينفذ علامات مهندس ناضج.",
          en: "Complexity, edge tests, system limits, and honesty about unimplemented parts mark mature engineer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نواة مشروع قابلة تشغيل (Exercise: runnable project core)",
          en: "Exercise: runnable project core",
        },
        prompt: {
          ar: "ابن نواة سياقك: سجلات بهيكل مختار وبحث وفرز ومنطق صلاحية وحفظ JSON وبصمة، وشغلها ببيانات وهمية عربية.",
          en: "Build your context core: records with chosen structure, search, sort, permission logic, JSON storage and fingerprint; run with dummy Arabic data.",
        },
        requirements: {
          ar: [
            "نواة تعمل من طرف لطرف بلا خطأ.",
            "بيانات عربية UTF-8 محفوظة ومسترجعة.",
          ],
          en: [
            "Core runs end to end without error.",
            "Arabic UTF-8 data stored and retrieved.",
          ],
        },
        hint: {
          ar: "ابدأ بثلاثة سجلات وعمليتين فقط ثم وسع.",
          en: "Start with three records and two operations, then expand.",
        },
        solution: {
          language: "python",
          code: 'import json, hashlib\nrecords = {1: "منطق", 2: "خوارزميات", 3: "شبكات"}\npayload = json.dumps(records, ensure_ascii=False).encode("utf-8")\nprint("sorted:", sorted(records.values()))\nprint("lookup 2:", records[2])\nprint("fingerprint ok:",\n      hashlib.sha256(payload).hexdigest()[:8])',
          explanation: {
            ar: "نواة صغيرة كاملة الطبقات تعمل فعلا.",
            en: "Small full-layer core actually working.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم سلّم التقييم وخطة تحسين (Exercise: rubric scoring and improvement plan)",
          en: "Exercise: rubric scoring and improvement plan",
        },
        prompt: {
          ar: "قيم مشروعك بسلّم التقييم 100 بصدق لكل معيار ودليل، واختر أضعف معيار وخطة تحسين واحدة قابلة قياس.",
          en: "Score your project by 100-point rubric honestly per criterion with evidence; choose weakest criterion and one measurable improvement plan.",
        },
        requirements: {
          ar: [
            "درجات معايير بأدلة لا انطباعات.",
            "خطة تحسين واحدة بموعد وقياس.",
          ],
          en: [
            "Criterion scores with evidence, not impressions.",
            "One improvement plan with date and measure.",
          ],
        },
        hint: {
          ar: "صدق تقييم يسرع تعلما أكثر من مجاملة ذات.",
          en: "Honest scoring accelerates learning more than self-flattery.",
        },
        solution: {
          language: "python",
          code: 'rubric = {"representation_logic": 18, "algorithm_structure": 17,\n          "cpu_memory": 16, "storage_security_docs": 34}\nprint("total:", sum(rubric.values()), "/ 100")\nprint("weakest:", min(rubric, key=rubric.get))',
          explanation: {
            ar: "سلّم التقييم بأدلة يحول انطباعا لخطة.",
            en: "Evidence rubric turns impression into plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام مصغر كامل طبقات إثبات فهم متصل.",
      "تصميم مكتوب ونطاق صغير ودمج تدريجي واختبار حدود.",
      "أمن وخصوصية وإتاحة من تصميم لا زينة ختامية.",
      "سلّم التقييم 100 يقيس أدلة وقياسات لا شيفرة فقط.",
      "حدود صادقة وخطوة تالية علامة مهندس ناضج.",
    ],
    takeawaysEn: [
      "Complete mini layered system proves connected understanding.",
      "Written design, small scope, gradual integration, edge tests.",
      "Security, privacy, accessibility from design, not closing decoration.",
      "100-point rubric measures evidence and measurements, not code alone.",
      "Honest limits and next step mark mature engineer.",
    ],
    glossary: [
      {
        term: "مشروع ختامي (Capstone)",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس كاملة.",
          en: "Final project integrating whole course skills.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "سلّم التقييم: معايير تقييم بنقاط وأدلة.",
          en: "Scoring criteria with points and evidence.",
        },
      },
      {
        term: "بصمة سلامة (Integrity fingerprint)",
        definition: {
          ar: "بصمة سلامة تكشف تعديل بيانات.",
          en: "Fingerprint detecting data tampering.",
        },
      },
      {
        term: "اختبار حدود (Edge testing)",
        definition: {
          ar: "اختبار حدود: فارغ وقصوى وخاطئ.",
          en: "Testing empty, extremes, invalid.",
        },
      },
      {
        term: "توثيق المقايضات (Trade-off documentation)",
        definition: {
          ar: "توثيق مقايضات قرارات تصميم ومبرراتها.",
          en: "Documenting design trade-offs and justifications.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: capstone layers\nprint("interface -> logic -> structure/algorithm -> mini CPU -> storage")\nprint("small complete scope, tested edges, documented trade-offs")',
    quiz: [
      {
        questionAr: "مشروع ختامي قوي أساسًا يثبت ماذا؟",
        questionEn: "Strong capstone mainly proves what?",
        optionsAr: [
          "فهم طبقات متصلة بقرارات وقياسات واختبار حدود",
          "حفظ صياغة لغة كاملة",
          "استخدام أكبر عدد مكتبات",
          "واجهة ملونة فقط",
        ],
        optionsEn: [
          "Connected-layer understanding with decisions, measurements, edge tests",
          "Memorizing full language syntax",
          "Using most libraries",
          "Colorful interface only",
        ],
        answer: 0,
        explanationAr: "تكامل طبقات موثق جوهر مشروع تأسيسي.",
        explanationEn:
          "Documented layer integration is founding project essence.",
      },
      {
        questionAr: "نطاق مشروع يتعثر بنصف عمليات كثيرة. قرار سليم؟",
        questionEn:
          "Project scope stumbles with many half operations. Sound decision?",
        optionsAr: [
          "إضافة عمليات جديدة",
          "تقليص لنواة كاملة مختبرة ثم توسع",
          "حذف اختبارات لتوفير وقت",
          "إخفاء نقص بعرض",
        ],
        optionsEn: [
          "Add new operations",
          "Shrink to complete tested core, then expand",
          "Delete tests to save time",
          "Hide incompleteness in presentation",
        ],
        answer: 1,
        explanationAr: "كامل صغير يهزم ضخمًا ناقصا تعليميا ومهنيا.",
        explanationEn:
          "Small complete beats huge incomplete educationally and professionally.",
      },
      {
        questionAr: "بصمة SHA-256 لملف بيانات فائدتها؟",
        questionEn: "SHA-256 fingerprint for data file benefit?",
        optionsAr: [
          "تشفير محتوى تلقائيا",
          "ضغط ملف لنصفه",
          "كشف تعديل أو فساد عند تحميل",
          "تسريع بحث بمفتاح",
        ],
        optionsEn: [
          "Automatically encrypt content",
          "Compress file to half",
          "Detect tampering or corruption on load",
          "Speed key lookup",
        ],
        answer: 2,
        explanationAr: "بصمة سلامة لا تشفير ولا ضغط.",
        explanationEn: "Integrity fingerprint, not encryption or compression.",
      },
      {
        questionAr: "عرض ختامي ناضج يشمل حتما؟",
        questionEn: "Mature final presentation necessarily includes?",
        optionsAr: [
          "شيفرة فقط بلا شرح",
          "ادعاء كمال بلا حدود",
          "أسرار تشغيل حقيقية",
          "تصميم وقياس تعقيد واختبار حدود وحدود نظام",
        ],
        optionsEn: [
          "Code only without explanation",
          "Perfection claim without limits",
          "Real operational secrets",
          "Design, complexity measurement, edge tests, system limits",
        ],
        answer: 3,
        explanationAr: "صدق حدود وقياس علامة هندسة ناضجة.",
        explanationEn: "Honest limits and measurement mark mature engineering.",
      },
    ],
  },
  {
    slug: "cs-career-roadmap-next-steps",
    titleAr:
      "خارطة طريق مهنية وخطوات تالية: تخصصات علوم حاسوب وبناء مسار تعلم (Career roadmap and next steps)",
    titleEn:
      "Career roadmap and next steps: CS specializations and building a learning path",
    summaryAr:
      "ختام الكورس بداية مسار: خريطة تخصصات علوم حاسوب ورياضيات وبيانات وأمن وسحابة وهندسة برمجيات، واختيار تخصص بميول وسوق ومشاريع، وخطة تعلم 90 يوما ومعرض أعمال وشهادات وجامعة وتعلم ذاتي، بلا تشتت ولا وعود وهمية.",
    summaryEn:
      "Course end is path beginning: map of CS, mathematics, data, security, cloud, and software-engineering specializations, choosing by inclination, market, and projects, and a 90-day learning plan, portfolio, certifications, university, and self-learning, without scattering or false promises.",
    duration: "85 دقيقة",
    source: "https://www.acm.org/education/curricula-recommendations",
    prerequisitesAr: [
      "كورس مدخل كامل ومشروع ختامي منجز أو مخطط.",
      "ميول أولية من دروس أحببتها أكثر.",
      "هدف مهني أو أكاديمي ولو مؤقت قابل تعديل.",
    ],
    prerequisitesEn: [
      "Complete intro course and capstone done or planned.",
      "Initial inclinations from lessons you loved most.",
      "Career or academic goal, even temporary and revisable.",
    ],
    objectivesAr: [
      "رسم خريطة تخصصات وعلاقاتها بأساس كورسك.",
      "اختيار تخصص تال بمعايير ميول وسوق ومشاريع.",
      "بناء خطة تعلم 90 يوما بمشاريع وقياس تقدم.",
      "تصميم معرض أعمال يثبت مهارة لا شهادات فقط.",
      "تقييم جامعة وشهادات وتعلم ذاتي بواقعية.",
    ],
    objectivesEn: [
      "Map specializations and their relation to your course foundation.",
      "Choose next specialization by inclination, market, and projects.",
      "Build 90-day learning plan with projects and progress measurement.",
      "Design portfolio proving skill, not certificates only.",
      "Evaluate university, certifications, and self-learning realistically.",
    ],
    explanationAr: [
      "تخصصات تتفرع من أساسك: خوارزميات وهياكل ورياضيات متقطعة ومنطق لعمق نظري، معمارية وأنظمة تشغيل لأنظمة، شبكات وأمن سيبراني لدفاع وبنية، بيانات وذكاء اصطناعي لتحليل ونماذج، سحابة وDevOps لتشغيل وتوسع، هندسة برمجيات واختبار لمنتجات فرق. لا تخصص أرقى مطلقا؛ ملاءمة ميول وقدرات وسوق وسياق حياة.",
      "اختر تخصصا بتجربة صغيرة لا خيال: مشروع أسبوعين بكل مرشح، ولاحظ طاقة وفضول وتحمل صعوبة، وابحث سوق عمل منطقتك وعالميا عن مهارات مطلوبة، وتحدث لممارسين. قرار قابل تعديل بعد أساس قوي؛ تشتت أسبوعي بلا إتمام عدو تقدم الحقيقي.",
      "خطة 90 يوما: كورس متخصص واحد بعمق، مشروعان موثقان، تدريب خوارزميات أو مهارة مساندة، مراجعة أسبوعية بقياس مخرجات لا ساعات مشاهدة. جدول واقعي يناسب دراسة وعملا وعائلة يهزم خطة بطولية تنهار أسبوعا. استمرارية صغيرة مركبة تصنع محترفين.",
      "معرض أعمال يثبت: مشاريع عاملة بروابط ووصف مشكلة وقرارات وقياسات واختبارات، وشيفرة نظيفة وتوثيق، ومساهمات مصدر مفتوح أو مجتمع. شهادات تفتح باب مقابلة أحيانا خاصة أمن وسحابة، وجامعة تمنح عمقا وشبكة واعتمادا، وتعلم ذاتي مرونة وسرعة؛ امزج حسب هدف وموارد وبلا وعود دخل سريع وهمية.",
    ],
    explanationEn: [
      "Specializations branch from your foundation: algorithms, structures, discrete math, and logic for theoretical depth; architecture and OS for systems; networks and cybersecurity for defense and infrastructure; data and AI for analysis and models; cloud and DevOps for operation and scaling; software engineering and testing for team products. No specialization is absolutely superior; fit of inclination, abilities, market, and life context.",
      "Choose specialization by small experiment, not fantasy: two-week project in each candidate, notice energy, curiosity, and difficulty tolerance; research your region and global job market for demanded skills; talk to practitioners. Decision is revisable after strong foundation; weekly scattering without completion is progress's real enemy.",
      "90-day plan: one specialized course deeply, two documented projects, algorithms practice or supporting skill, weekly review measuring outputs not watched hours. Realistic schedule fitting study, work, and family beats heroic plan collapsing in a week. Small consistent compounding makes professionals.",
      "Portfolio proves: working projects with links, problem description, decisions, measurements, tests, clean code and documentation, open-source or community contributions. Certifications sometimes open interview doors especially security and cloud; university grants depth, network, and credential; self-learning flexibility and speed; blend by goal and resources, without false quick-income promises.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة تخصصات من أساس واحد (Specialization map from one foundation)",
          en: "Specialization map from one foundation",
        },
        paragraphs: {
          ar: [
            "كل درس كورسك بذرة تخصص: تمثيل ومنطق لرياضيات ومعمارية، خوارزميات وهياكل لعمق حسابي، أنظمة وشبكات لبنية، لغات ومترجمات لأدوات، أمن وخصوصية لدفاع، بيانات لقواعد وذكاء اصطناعي، تاريخ وأخلاق لقيادة منتج. اختر بذرة تسقيها تاليا بوعي لا عشوائية خوارزمية توصية.",
            "رياضيات مساندة حسب تخصص: متقطعة ومنطق لنظرية وأمن، جبر خطي واحتمالات لبيانات وذكاء اصطناعي، تفاضل لرسوميات ونماذج. لا تؤجل كل شيء لرياضيات كاملة ولا تهرب منها إن تخصصك يحتاجها.",
          ],
          en: [
            "Each course lesson is a specialization seed: representation and logic to mathematics and architecture, algorithms and structures to computational depth, systems and networks to infrastructure, languages and compilers to tools, security and privacy to defense, data to databases and AI, history and ethics to product leadership. Choose a seed to water next consciously, not by recommendation algorithm randomness.",
            "Supporting mathematics by specialization: discrete and logic for theory and security, linear algebra and probability for data and AI, calculus for graphics and models. Do not postpone everything for complete mathematics nor flee it if your specialization needs it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'paths = {\n    "algorithms/math": "depth and problem solving",\n    "systems/networks/security": "infrastructure and defense",\n    "data/AI": "analysis and models",\n    "cloud/DevOps": "operate and scale",\n    "software engineering": "team products and quality",\n}\nfor path, focus in paths.items():\n    print(path, "->", focus)',
          explanation: {
            ar: "خريطة تخصصات من أساس كورس واحد.",
            en: "Specialization map from one course foundation.",
          },
          expectedOutput: `algorithms/math -> depth and problem solving
systems/networks/security -> infrastructure and defense
data/AI -> analysis and models
cloud/DevOps -> operate and scale
software engineering -> team products and quality`,
        },
        table: {
          title: {
            ar: "قرار: أي خطوة تالية لأي هدف؟ (Decision: which next step for which goal?)",
            en: "Decision: which next step for which goal?",
          },
          headers: {
            ar: ["الهدف", "خطوة تالية", "دليل تقدم"],
            en: ["Goal", "Next step", "Progress evidence"],
          },
          rows: [
            {
              cellsAr: [
                "عمق نظري وبحث",
                "خوارزميات ورياضيات متقطعة",
                "حل مسائل وإثباتات",
              ],
              cellsEn: [
                "Theoretical depth and research",
                "Algorithms and discrete math",
                "Problem solving and proofs",
              ],
            },
            {
              cellsAr: [
                "بنية ودفاع",
                "شبكات ثم أمن سيبراني",
                "مختبرات موثقة آمنة",
              ],
              cellsEn: [
                "Infrastructure and defense",
                "Networks then cybersecurity",
                "Safe documented labs",
              ],
            },
            {
              cellsAr: [
                "بيانات وذكاء اصطناعي",
                "SQL وإحصاء ثم تعلم آلة",
                "مشاريع تحليل ونماذج مقاسة",
              ],
              cellsEn: [
                "Data and AI",
                "SQL and statistics then ML",
                "Measured analysis and model projects",
              ],
            },
            {
              cellsAr: [
                "منتجات ويب وفرق",
                "هندسة برمجيات واختبار وسحابة",
                "منتج منشور بمستخدمين",
              ],
              cellsEn: [
                "Web products and teams",
                "Software engineering, testing, cloud",
                "Published product with users",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرّب تخصصًا بمشروع قبل التزام طويل",
            en: "Tip: try a specialization with a project before long commitment",
          },
          body: {
            ar: "أسبوعا مشروع حقيقي يكشف ميولًا وتحمل صعوبة أكثر من مئة فيديو تعريفي.",
            en: "Two weeks of real project reveals inclination and difficulty tolerance more than a hundred intro videos.",
          },
        },
      },
      {
        title: {
          ar: "خطة 90 يومًا بمخرجات تقاس (90-day plan with measured outputs)",
          en: "90-day plan with measured outputs",
        },
        paragraphs: {
          ar: [
            "شهر أول كورس متخصص ومشروع صغير، وثان مشروع أعمق وتدريب مهارة، وثالث توثيق ومعرض ومراجعة وبحث فرص أو كورس تال. أسبوعيا مخرج واحد على الأقل: دروس منجزة بمشروع، اختبارات، مقال شرح، مساهمة. قس مخرجات لا مزاجا، وعدل خطة ببيانات لا جلد ذات.",
            "رفيق تعلم أو مجتمع ومرشد يضاعفون استمرارية ومساءلة لطيفة. علم غيرك ما تعلمته شرحا ومقالا؛ تدريس يكشف فجوات فهم ويبني سمعة مهنية مبكرة.",
          ],
          en: [
            "First month specialized course and small project, second deeper project and skill practice, third documentation, portfolio, review, and opportunity search or next course. Weekly at least one output: lessons completed with project, tests, explanation article, contribution. Measure outputs not mood; adjust plan by data, not self-flagellation.",
            "Learning companion, community, and mentor multiply consistency and gentle accountability. Teach others what you learned in explanation and article; teaching reveals understanding gaps and builds early professional reputation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'plan = [\n    ("days 1-30", "specialized course + small project"),\n    ("days 31-60", "deeper project + skill practice"),\n    ("days 61-90", "portfolio + review + next step"),\n]\nfor period, focus in plan:\n    print(period, ":", focus)',
          explanation: {
            ar: "خطة 90 يوما بمراحل ومخرجات واضحة.",
            en: "90-day plan with clear phases and outputs.",
          },
          expectedOutput: `days 1-30 : specialized course + small project
days 31-60 : deeper project + skill practice
days 61-90 : portfolio + review + next step`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: استمرارية واقعية تهزم حماسًا منهارًا",
            en: "Note: realistic consistency beats collapsing enthusiasm",
          },
          body: {
            ar: "ساعة يومية ثابتة سنة تصنع محترفًا؛ عشر ساعات يومًا ثم انقطاع شهر لا تصنع شيئًا.",
            en: "Steady daily hour for a year makes a professional; ten hours one day then month off makes nothing.",
          },
        },
      },
      {
        title: {
          ar: "معرض أعمال وشهادات وجامعة بواقعية (Portfolio, certifications, and university realistically)",
          en: "Portfolio, certifications, and university realistically",
        },
        paragraphs: {
          ar: [
            "مشروع معرض قوي: مشكلة حقيقية، رابط عامل أو فيديو، شيفرة نظيفة، قرارات ومقايضات، اختبارات وقياسات، حدود وخطوة تالية. ثلاثة مشاريع عميقة تهزم عشرين نسخة دروس. وثق تعلمك علنا بمقالات قصيرة تحترم خصوصية وتراخيص.",
            "شهادة بلا مهارة ورقة، ومهارة بلا إثبات خفية، وجامعة بلا مشاريع ناقصة سوقيا، وتعلم ذاتي بلا عمق هش. امزج إثباتات: أساس ومشاريع واعتماد مناسب وشبكة بشر. لا أحد يضمن دخلا سريعا؛ مهارة حقيقية متراكمة أصدق طريق.",
          ],
          en: [
            "Strong portfolio project: real problem, working link or video, clean code, decisions and trade-offs, tests and measurements, limits and next step. Three deep projects beat twenty tutorial copies. Document learning publicly in short articles respecting privacy and licenses.",
            "Certificate without skill is paper, skill without proof is invisible, university without projects is market-incomplete, self-learning without depth is fragile. Blend proofs: foundation, projects, fitting credential, human network. Nobody guarantees quick income; accumulated real skill is truest path.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'portfolio = ["working project link", "problem and decisions",\n             "tests and measurements", "limits and next step"]\nfor item in portfolio:\n    print("portfolio:", item)',
          explanation: {
            ar: "عناصر معرض أعمال يثبت مهارة فعلية.",
            en: "Portfolio elements proving real skill.",
          },
          expectedOutput: `portfolio: working project link
portfolio: problem and decisions
portfolio: tests and measurements
portfolio: limits and next step`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وعود دخل سريع بلا مهارة وهم",
            en: "Warning: quick-income promises without skill are illusion",
          },
          body: {
            ar: "سوق يدفع قيمة مثبتة بمشاريع وحل مشاكل؛ احذر بيع حلم شهادة أو أداة سحرية.",
            en: "Market pays proven value in projects and problem solving; beware selling certificate or magic-tool dreams.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشتت أسبوعي بين تخصصات",
          en: "Mistake: weekly scattering between specializations",
        },
        body: {
          ar: "أساس قوي ثم تخصص واحد بعمق ومشاريع؛ فضول جانبي محدود لا يبتلع مسارا.",
          en: "Strong foundation then one specialization deeply with projects; limited side curiosity not swallowing path.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادات تجمع بلا مشاريع إثبات",
          en: "Mistake: collecting certificates without proof projects",
        },
        body: {
          ar: "مقابلة وعمل يكشفان مهارة؛ مشروع عامل موثق يثبت أكثر من شعارات.",
          en: "Interview and work reveal skill; documented working project proves more than badges.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مقارنة مسارك ببداية غيرك",
          en: "Mistake: comparing your path to others' starts",
        },
        body: {
          ar: "ظروف وموارد وسرعات تختلف؛ قس تقدمك بمخرجاتك عبر زمن لا لقطات اجتماعية.",
          en: "Conditions, resources, and speeds differ; measure progress by your outputs over time, not social snapshots.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة 90 يومًا شخصية (Exercise: personal 90-day plan)",
          en: "Exercise: personal 90-day plan",
        },
        prompt: {
          ar: "اكتب تخصصا تاليا وسبب اختيار وخطة 90 يوما بمخرجات أسبوعية ووقت واقعي ومراجعة شهرية.",
          en: "Write next specialization, choice reason, and 90-day plan with weekly outputs, realistic time, and monthly review.",
        },
        requirements: {
          ar: [
            "تخصص مبرر بميول وسوق ومشروع تجربة.",
            "مخرجات أسبوعية قابلة قياس وموعد مراجعة.",
          ],
          en: [
            "Specialization justified by inclination, market, trial project.",
            "Measurable weekly outputs and review date.",
          ],
        },
        hint: {
          ar: "وقت أقل ثابت خير من خطة بطولية وهمية.",
          en: "Less steady time beats illusory heroic plan.",
        },
        solution: {
          language: "python",
          code: 'plan = {"specialization": "algorithms",\n        "weekly_hours": 7,\n        "outputs": ["course unit", "project milestone", "article"]}\nfor key, value in plan.items():\n    print(key, ":", value)',
          explanation: {
            ar: "خطة واقعية بمخرجات تقاس أسبوعيا.",
            en: "Realistic plan with weekly measured outputs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صفحة معرض مشروع ختامي (Exercise: capstone portfolio page)",
          en: "Exercise: capstone portfolio page",
        },
        prompt: {
          ar: "حول مشروعك الختامي لصفحة معرض: مشكلة وتصميم وقرارات وقياسات واختبارات وحدود وخطوة تالية.",
          en: "Turn your capstone into portfolio page: problem, design, decisions, measurements, tests, limits, and next step.",
        },
        requirements: {
          ar: ["ستة عناصر معرض مكتوبة بوضوح.", "رابط أو لقطات أو فيديو تشغيل."],
          en: [
            "Six portfolio elements clearly written.",
            "Link, screenshots, or running video.",
          ],
        },
        hint: {
          ar: "قارئ مشغول يفهم قيمة مشروعك بدقيقة.",
          en: "Busy reader understands project value in a minute.",
        },
        solution: {
          language: "python",
          code: 'page = ["problem", "design decisions", "measurements",\n        "edge tests", "limits", "next step"]\nfor section in page:\n    print("portfolio section:", section)',
          explanation: {
            ar: "صفحة معرض تحول تعلما لدليل مهني.",
            en: "Portfolio page turns learning into professional evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تخصصات تتفرع أساسا واحدا ولا أرقى مطلقا.",
      "اختر بتجربة مشروع وميول وسوق لا خيال.",
      "خطة 90 يوما بمخرجات أسبوعية تقاس لا ساعات مشاهدة.",
      "معرض مشاريع عميقة موثقة يثبت مهارة فعلية.",
      "استمرارية واقعية متراكمة تصنع محترفين.",
    ],
    takeawaysEn: [
      "Specializations branch one foundation; none absolutely superior.",
      "Choose by project trial, inclination, market, not fantasy.",
      "90-day plan by weekly outputs measured, not watched hours.",
      "Deep documented project portfolio proves real skill.",
      "Realistic accumulated consistency makes professionals.",
    ],
    glossary: [
      {
        term: "تخصص (Specialization)",
        definition: {
          ar: "تخصص: عمق فرع بعد أساس مشترك.",
          en: "Branch depth after shared foundation.",
        },
      },
      {
        term: "معرض أعمال (Portfolio)",
        definition: {
          ar: "معرض أعمال: مشاريع مثبتة بقرارات وقياسات.",
          en: "Proven projects with decisions and measurements.",
        },
      },
      {
        term: "شهادة اعتماد (Certification)",
        definition: {
          ar: "شهادة اعتماد مهارة باختبار معياري.",
          en: "Skill credential by standardized exam.",
        },
      },
      {
        term: "مرشد / مجتمع (Mentor / Community)",
        definition: {
          ar: "مرشد ومجتمع تعلم ومساءلة لطيفة.",
          en: "Mentor and learning community with gentle accountability.",
        },
      },
      {
        term: "خطة 90 يومًا (90-day plan)",
        definition: {
          ar: "خطة 90 يوما بمخرجات ومراجعة شهرية.",
          en: "90-day plan with outputs and monthly review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: next step chosen consciously\nprint("foundation -> specialization -> projects -> portfolio")\nprint("measure outputs weekly; adjust by data, not mood")',
    quiz: [
      {
        questionAr: "اختيار تخصص تال بعد أساس قوي. طريقة أرشد؟",
        questionEn:
          "Choosing next specialization after strong foundation. Wisest method?",
        optionsAr: [
          "أحدث موضة اجتماعية فقط",
          "مشروع تجربة وميول وسوق عمل وحديث ممارسين",
          "أعلى راتب إعلان واحد",
          "تخصص صديقك حتما",
        ],
        optionsEn: [
          "Latest social trend only",
          "Trial project, inclination, job market, practitioner talks",
          "Highest single advertised salary",
          "Necessarily your friend's specialization",
        ],
        answer: 1,
        explanationAr: "تجربة وسياق شخصي وسوق قرار متوازن.",
        explanationEn:
          "Trial, personal context, and market make balanced decision.",
      },
      {
        questionAr: "خطة تعلم تنهار بعد أسبوع حماس. إصلاح أساس؟",
        questionEn: "Learning plan collapses after enthusiasm week. Core fix?",
        optionsAr: [
          "ساعات أطول بيوم واحد",
          "كورسات أكثر متوازية",
          "وقت واقعي ثابت ومخرجات أسبوعية تقاس ومراجعة",
          "انتظار إلهام",
        ],
        optionsEn: [
          "Longer hours in one day",
          "More parallel courses",
          "Realistic steady time, measured weekly outputs, review",
          "Waiting for inspiration",
        ],
        answer: 2,
        explanationAr: "استمرارية متراكمة تهزم حماسا متقطعا.",
        explanationEn: "Accumulated consistency beats intermittent enthusiasm.",
      },
      {
        questionAr: "معرض أعمال يقنع صاحب عمل أساسا؟",
        questionEn: "Portfolio convincing employer mainly?",
        optionsAr: [
          "قائمة شهادات فقط",
          "نسخ دروس بلا تغيير",
          "ادعاء مهارات بلا دليل",
          "مشاريع عاملة بقرارات وقياسات واختبارات وحدود",
        ],
        optionsEn: [
          "Certificate list only",
          "Unchanged tutorial copies",
          "Skill claims without evidence",
          "Working projects with decisions, measurements, tests, limits",
        ],
        answer: 3,
        explanationAr: "دليل عمل حقيقي يثبت مهارة قابلة توظيف.",
        explanationEn: "Real work evidence proves employable skill.",
      },
      {
        questionAr: "شهادة مهنية قيمتها الواقعية؟",
        questionEn: "Realistic value of professional certification?",
        optionsAr: [
          "تفتح بابا أحيانا إن رافقتها مهارة ومشاريع مثبتة",
          "تضمن دخلا سريعا دائما",
          "تغني عن مشاريع كليا",
          "بلا قيمة في كل سياق",
        ],
        optionsEn: [
          "Sometimes opens door if accompanied by proven skill and projects",
          "Always guarantees quick income",
          "Completely replaces projects",
          "Worthless in every context",
        ],
        answer: 0,
        explanationAr: "اعتماد إثبات مساند لا بديل مهارة.",
        explanationEn: "Credential is supporting proof, not skill substitute.",
      },
    ],
  },
];
