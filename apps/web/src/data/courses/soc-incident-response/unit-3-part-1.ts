import type { CourseLesson } from "@/data/course-types";

export const socUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "containment-eradication-recovery-decisions",
    titleAr:
      "قرارات الاحتواء والاستئصال والتعافي (Containment, Eradication, Recovery): مقايضات تحت النار",
    titleEn:
      "Containment, eradication, and recovery decisions: trade-offs under fire",
    summaryAr:
      "أصعب قرارات الحادثة مقايضات: سرعة احتواء مقابل أدلة، إيقاف خدمة مقابل انتشار ضرر، تنظيف سريع مقابل عودة مؤكدة آمنة. هذا الدرس يبني إطار قرار موثقًا بصلاحيات معلنة ومعايير انتقال بين المراحل، حتى لا تُتخذ قرارات مصيرية بمزاج لحظة.",
    summaryEn:
      "The hardest incident decisions are trade-offs: containment speed vs evidence, service stop vs harm spread, fast cleaning vs certain safe return. This lesson builds a documented decision framework with declared authorities and phase-transition criteria, so fateful decisions are not made by momentary mood.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "دورة حياة الاستجابة ومراحلها الأربع.",
      "تحقيق ونطاق وخط زمني موثق.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Response lifecycle and its four phases.",
      "Investigation, scope, and documented timeline.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "موازنة احتواء فوري مقابل حفظ أدلة بمعايير معلنة.",
      "اختيار احتواء قصير وطويل الأجل (Short/Long-term Containment).",
      "وضع معايير انتقال من احتواء لاستئصال لتعافٍ.",
      "إدارة مقايضة إيقاف خدمة مقابل انتشار ضرر بصلاحية صحيحة.",
      "توثيق قرارات مقايضة بسجل يصمد أمام مراجعة لاحقة.",
    ],
    objectivesEn: [
      "Balance immediate containment vs evidence preservation with declared criteria.",
      "Choose short-term and long-term containment.",
      "Set transition criteria from containment to eradication to recovery.",
      "Manage service-stop vs harm-spread trade-off with correct authority.",
      "Document trade-off decisions in a log withstanding later review.",
    ],
    explanationAr: [
      "الاحتواء قصير الأجل (Short-term Containment) يوقف النزيف الآن: عزل جهاز، قتل جلسات، حظر وجهة. الاحتواء طويل الأجل (Long-term Containment) يبقي العمل آمنًا أثناء إصلاح جذري أطول: نظام بديل نظيف، تجزئة مؤقتة، مراقبة مشددة. خلطهما ينتج إما شللًا طويلًا بإجراء طارئ، أو عودة متسرعة قبل إصلاح السبب.",
      "مقايضة الأدلة مقابل السرعة تحسمها قاعدة: ضرر جارٍ مدمر أو مسرّب يسبق الأدلة، وضرر موقوف أو بطيء يمنح وقت جمع أدلة منظم. القرار يوثق بمن قرر ولماذا وما الذي ضحي به واعيًا؛ مراجعة لاحقة تحاكم القرار بمعلومات لحظته لا بمعرفة الغيب.",
      "الانتقال بين المراحل بمعايير لا بمشاعر: من احتواء لاستئصال عندما يستقر النطاق المعروف ويتوقف الضرر، ومن استئصال لتعافٍ عندما يزال السبب وتغلق المداخل وتجهز مراقبة عودة. معايير مكتوبة قبل الحادثة تحمي من ضغط «متى نعود؟» المتكرر كل ساعة.",
    ],
    explanationEn: [
      "Short-term containment stops bleeding now: isolate a machine, kill sessions, block a destination. Long-term containment keeps work safe during longer root fixing: clean alternative system, temporary segmentation, close monitoring. Confusing them yields either long paralysis from an emergency measure or hasty return before cause is fixed.",
      "The evidence-vs-speed trade-off follows a rule: ongoing destructive or leaking harm precedes evidence; stopped or slow harm grants organized evidence-collection time. The decision documents who decided, why, and what was consciously sacrificed; later review judges it by moment-of-decision information, not hindsight.",
      "Phase transitions follow criteria, not feelings: containment to eradication when known scope stabilizes and harm stops; eradication to recovery when cause is removed, entries closed, and return monitoring ready. Criteria written before the incident protect against hourly 'when do we return?' pressure.",
    ],
    sections: [
      {
        title: {
          ar: "احتواء قصير وطويل الأجل",
          en: "Short- and long-term containment",
        },
        paragraphs: {
          ar: [
            "مثال: عزل خادم ملفات مصاب احتواء قصير، وتشغيل خادم بديل نظيف ببيانات موثقة ومراقبة مشددة احتواء طويل أثناء تحقيق الأصلي وإعادة بنائه. العمل يستمر، والضرر موقوف، والأدلة محفوظة؛ ثلاثية لا يحققها إجراء واحد متسرع.",
            "كل احتواء مؤقت بزمن انتهاء ومراجعة؛ تجزئة طارئة منسية قد تخنق عملًا بعد أشهر أو تفتح بابًا ظن مغلقًا.",
          ],
          en: [
            "Example: isolating an infected file server is short-term containment; running a clean replacement with verified data under close monitoring is long-term containment while the original is investigated and rebuilt. Work continues, harm stops, evidence preserved—a trio no single hasty action achieves.",
            "Every temporary containment has expiry and review; forgotten emergency segmentation may choke work months later or open a door thought closed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطة احتواء: قصير مقابل طويل أجل بانتهاء (اصطناعي)\nplan = [("isolate file server", "short", "now"),\n        ("clean replacement + monitoring", "long", "review 7d"),\n        ("rebuild original from trusted image", "eradication", "after scope")]\nfor action, kind, when in plan:\n    print(f"{kind:12s} {action} ({when})")',
          explanation: {
            ar: "احتواء قصير وطويل واستئصال بمراجعات زمنية معلنة.",
            en: "Short/long containment and eradication with declared time reviews.",
          },
          expectedOutput: "short        isolate file server (now)\nlong         clean replacement + monitoring (review 7d)\neradication  rebuild original from trusted image (after scope)",
        },
        table: {
          title: {
            ar: "قرار: مقايضة وحسمها بمعيار",
            en: "Decision: trade-off settled by criterion",
          },
          headers: {
            ar: ["المقايضة", "يحسمها", "يوثق"],
            en: ["Trade-off", "Settled by", "Documented"],
          },
          rows: [
            {
              cellsAr: [
                "سرعة احتواء مقابل أدلة",
                "هل ضرر مدمر أو مسرّب جارٍ الآن؟",
                "ما ضحي به واعيًا ومن قرر",
              ],
              cellsEn: [
                "Containment speed vs evidence",
                "Is destructive/leaking harm ongoing now?",
                "What was consciously sacrificed, who decided",
              ],
            },
            {
              cellsAr: [
                "إيقاف خدمة مقابل انتشار",
                "أثر توقف مقابل أثر انتشار متوقع",
                "صلاحية قائد ومالك عمل معًا",
              ],
              cellsEn: [
                "Service stop vs spread",
                "Outage impact vs expected spread impact",
                "Commander and business-owner authority together",
              ],
            },
            {
              cellsAr: [
                "تنظيف سريع مقابل إعادة بناء",
                "عمق إصابة وثقة إثبات نظافة",
                "معايير عودة ومراقبة لاحقة",
              ],
              cellsEn: [
                "Fast cleaning vs rebuild",
                "Infection depth and cleanliness-proof confidence",
                "Return criteria and later monitoring",
              ],
            },
            {
              cellsAr: [
                "إعلان انتهاء مقابل مراقبة أطول",
                "استقرار نطاق وغياب إشارات فترة معلنة",
                "شرط إعادة فتح الحادثة",
              ],
              cellsEn: [
                "Declaring done vs longer monitoring",
                "Scope stability and signal absence for declared period",
                "Incident reopen condition",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قرار موثق بمعلومات لحظته يصمد أمام مراجعة الغيب",
            en: "Note: a decision documented with moment information withstands hindsight review",
          },
          body: {
            ar: "اكتب ما عرفته وما لم تعرفه وقت القرار لا بعده.",
            en: "Write what you knew and did not know at decision time, not after.",
          },
        },
      },
      {
        title: {
          ar: "معايير انتقال بين المراحل",
          en: "Phase-transition criteria",
        },
        paragraphs: {
          ar: [
            "قائمة انتقال عملية: ضرر موقوف موثق، نطاق معروف مستقر بمحاور كاملة، أدلة جوهرية محفوظة، سبب دخول مفهوم أو فرضياته محصورة، خطة استئصال بمالك وزمن، ومراقبة عودة جاهزة. بند ناقص يعني بقاء مرحلة أو قبول خطر موثق بصلاحية أعلى.",
            "ضغط العودة للعمل حقيقي ومشروع؛ معايير معلنة تحوله من جدال ساعي إلى قائمة بنود تُستكمل بجهد جماعي.",
          ],
          en: [
            "Practical transition checklist: documented stopped harm, stable known scope with full pivots, essential evidence preserved, entry cause understood or hypotheses bounded, eradication plan with owner and time, return monitoring ready. A missing item means staying in phase or documented risk acceptance by higher authority.",
            "Return-to-work pressure is real and legitimate; declared criteria turn it from hourly argument into a checklist completed by collective effort.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > transition.txt <<'EOF'\n[ ] harm stopped and documented\n[ ] known scope stable (full pivot round, no new seeds)\n[ ] essential evidence preserved\n[ ] entry cause understood or hypotheses bounded\n[ ] eradication plan with owner + time\n[ ] return monitoring ready with reopen condition\nEOF\ncat transition.txt",
          explanation: {
            ar: "معايير انتقال مكتوبة تحمي قرار المرحلة من ضغط اللحظة.",
            en: "Written transition criteria protect phase decisions from moment pressure.",
          },
          expectedOutput: "[ ] harm stopped and documented",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعلن معايير العودة قبل أن تُسأل عنها",
            en: "Tip: declare return criteria before being asked",
          },
          body: {
            ar: "قائمة معلنة مبكرًا تهدئ إدارة وتركز فريقًا معًا.",
            en: "An early declared list calms management and focuses the team together.",
          },
        },
      },
      {
        title: {
          ar: "سجل قرارات المقايضة",
          en: "Trade-off decision log",
        },
        paragraphs: {
          ar: [
            "سجل القرارات قلب إدارة الحادثة: وقت، قرار، بدائل نظر فيها، معلومات متاحة، مقايضة واعية، صلاحية، وشرط مراجعة. سجل كهذا يحمي فريقًا تصرف بحسن نية تحت عدم يقين، ويعلم مراجعة لاحقة أين تحسن النظام لا من تلوم.",
            "اختصر السجل ليصمد تحت الضغط: سطر لكل قرار بحقول ثابتة، يكتبه مسجل معين لا قائد مشغول بكل شيء.",
          ],
          en: [
            "The decision log is incident management's heart: time, decision, alternatives considered, available information, conscious trade-off, authority, review condition. Such a log protects a team acting in good faith under uncertainty and teaches later review where to improve the system, not whom to blame.",
            "Keep the log short to survive pressure: one line per decision with fixed fields, written by a designated scribe, not a commander busy with everything.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سطر سجل قرار بمقايضة (اصطناعي)\nlog = [("14:05", "isolate fs2", "service down vs spread", "commander"),\n       ("15:20", "clean replacement live", "speed vs full scope", "ops lead")]\nfor time, decision, tradeoff, authority in log:\n    print(time, decision, "|", tradeoff, "|", authority)',
          explanation: {
            ar: "سجل قرارات بمقايضة وصلاحية لكل قرار مصيري.",
            en: "Decision log with trade-off and authority per fateful decision.",
          },
          expectedOutput:
            "14:05 isolate fs2 | service down vs spread | commander\n15:20 clean replacement live | speed vs full scope | ops lead",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قرار مصيري بلا سجل سيعاد جداله بذاكرات متناقضة",
            en: "Warning: a fateful decision without a log is re-argued with contradictory memories",
          },
          body: {
            ar: "مسجل معين وسطر لكل قرار من أول ساعة.",
            en: "Designated scribe and one line per decision from the first hour.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتواء طارئ يصبح وضعًا دائمًا منسيًا",
          en: "Mistake: emergency containment becoming forgotten permanent state",
        },
        body: {
          ar: "كل مؤقت بانتهاء ومراجعة ومالك.",
          en: "Every temporary measure with expiry, review, and owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتقال مراحل بضغط عودة لا بمعايير",
          en: "Mistake: phase transition by return pressure, not criteria",
        },
        body: {
          ar: "معايير مكتوبة قبل الحادثة تحسم جدال كل ساعة.",
          en: "Criteria written before the incident settle hourly arguments.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تضحية بأدلة جوهرية دون قرار واعٍ موثق",
          en: "Mistake: sacrificing essential evidence without documented conscious decision",
        },
        body: {
          ar: "قد تكون التضحية صحيحة؛ غير الموثق منها هو الخطأ.",
          en: "Sacrifice may be right; the undocumented part is the mistake.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرار إيقاف خدمة",
          en: "Exercise: service-stop decision",
        },
        prompt: {
          ar: "خادم طلبات وحيد مشتبه باختراق نشط في ذروة مبيعات. اكتب قرار احتواء بمقايضة معلنة: بدائل، معلومات متاحة ومجهولة، صلاحية، احتواء قصير وطويل، وشرط مراجعة.",
          en: "A sole orders server is suspected of active compromise at sales peak. Write a containment decision with declared trade-off: alternatives, known/unknown information, authority, short/long containment, and review condition.",
        },
        requirements: {
          ar: [
            "بديلان على الأقل نظر فيهما بصدق.",
            "احتواء قصير وطويل متمايزان.",
          ],
          en: [
            "At least two alternatives honestly considered.",
            "Distinct short- and long-term containment.",
          ],
        },
        hint: {
          ar: "بديل نظيف ومراقبة قد يوقفان المقايضة الحادة بين شلل وانتشار.",
          en: "A clean alternative and monitoring may dissolve the sharp paralysis-vs-spread trade-off.",
        },
        solution: {
          language: "bash",
          code: "cat > decision.txt <<'EOF'\nKnown: odd outbound + new admin account; Unknown: data touched\nAlt A stop server: certain outage, certain containment\nAlt B isolate + clean replacement: brief outage, evidence kept\nDecision B by commander+business owner 14:05\nReview: if replacement shows signals, full stop immediately\nEOF\ncat decision.txt",
          explanation: {
            ar: "قرار مقايضة ببدائل ومعلومات وصلاحية وشرط مراجعة.",
            en: "Trade-off decision with alternatives, information, authority, review condition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معايير انتقال حادثة حساب",
          en: "Exercise: account-incident transition criteria",
        },
        prompt: {
          ar: "حادثة حساب مخترق: اكتب معايير انتقال من احتواء لاستئصال لتعافٍ ببنود قابلة للفحص، وشرط إعادة فتح بعد إعلان الانتهاء.",
          en: "Compromised-account incident: write transition criteria from containment to eradication to recovery as checkable items, plus a reopen condition after declaring done.",
        },
        requirements: {
          ar: [
            "بنود قابلة للفحص لا عبارات عامة.",
            "شرط إعادة فتح محدد بإشارة وزمن.",
          ],
          en: [
            "Checkable items, not general phrases.",
            "Specific reopen condition by signal and time.",
          ],
        },
        hint: {
          ar: "جلسات وأبواب ثبات ونطاق ومراقبة أربعة محاور معايير.",
          en: "Sessions, persistence doors, scope, monitoring: four criteria axes.",
        },
        solution: {
          language: "bash",
          code: "cat > criteria.txt <<'EOF'\nContainment done: sessions killed, password reset, MFA reviewed\nEradication done: rules/delegation/apps removed, scope stable\nRecovery: 7d close monitoring, no anomalous login\nReopen if: new rule/device/login anomaly within 30d\nEOF\ncat criteria.txt",
          explanation: {
            ar: "معايير فحصية تحسم انتقال المراحل وإعلان الانتهاء.",
            en: "Checkable criteria settle phase transitions and done declaration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "احتواء قصير يوقف نزيفًا وطويل يبقي عملًا آمنًا أثناء إصلاح.",
      "ضرر جارٍ مدمر يسبق الأدلة، وضرر موقوف يمنح وقت جمعها.",
      "انتقال مراحل بمعايير مكتوبة لا بضغط عودة.",
      "سجل قرارات بمقايضة وصلاحية وشرط مراجعة.",
      "كل مؤقت بانتهاء ومراجعة ومالك.",
    ],
    takeawaysEn: [
      "Short containment stops bleeding; long keeps work safe during fixing.",
      "Ongoing destructive harm precedes evidence; stopped harm grants collection time.",
      "Phase transitions by written criteria, not return pressure.",
      "Decision log with trade-off, authority, and review condition.",
      "Every temporary measure with expiry, review, and owner.",
    ],
    glossary: [
      {
        term: "الاحتواء قصير الأجل (Short-term containment)",
        definition: {
          ar: "إجراء فوري يوقف انتشار الضرر الآن.",
          en: "Immediate action stopping harm spread now.",
        },
      },
      {
        term: "الاحتواء طويل الأجل (Long-term containment)",
        definition: {
          ar: "ترتيب آمن يبقي العمل أثناء إصلاح جذري.",
          en: "Safe arrangement keeping work during root fixing.",
        },
      },
      {
        term: "المقايضة (Trade-off)",
        definition: {
          ar: "اختيار واعٍ بين قيمتين متعارضتين بثمن معلن.",
          en: "Conscious choice between conflicting values at declared cost.",
        },
      },
      {
        term: "معايير الانتقال (Transition criteria)",
        definition: {
          ar: "بنود فحصية تحسم الانتقال بين مراحل الحادثة.",
          en: "Checkable items settling incident phase transitions.",
        },
      },
      {
        term: "سجل القرارات (Decision log)",
        definition: {
          ar: "توثيق مختوم بقرارات وبدائل ومقايضات وصلاحيات.",
          en: "Timestamped record of decisions, alternatives, trade-offs, authorities.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص بوابة مرحلة (اصطناعي)\ngates = {"harm stopped": True, "scope stable": True,\n         "evidence preserved": True, "monitoring ready": False}\nready = all(gates.values())\nprint("transition ready:", ready,\n      "| missing:", [k for k, v in gates.items() if not v])',
    quiz: [
      {
        questionAr:
          "تشفير نشط يدمر ملفات الآن وجمع أدلة كامل يحتاج ساعة. الأولوية؟",
        questionEn:
          "Active encryption destroying files now; full evidence collection needs an hour. Priority?",
        optionsAr: [
          "جمع أدلة كامل أولًا مهما انتشر الدمار",
          "اجتماع تخطيط غدًا",
          "احتواء فوري يوقف الدمار ولو ضحي ببعض الأدلة بقرار موثق",
          "تصوير الشاشة والمغادرة",
        ],
        optionsEn: [
          "Full evidence first however far destruction spreads",
          "Planning meeting tomorrow",
          "Immediate containment stopping destruction, consciously sacrificing some evidence, documented",
          "Photograph screen and leave",
        ],
        answer: 2,
        explanationAr: "ضرر جارٍ مدمر يسبق الأدلة بقرار واعٍ موثق.",
        explanationEn:
          "Ongoing destructive harm precedes evidence by conscious documented decision.",
      },
      {
        questionAr: "ما الفرق بين احتواء قصير وطويل الأجل؟",
        questionEn: "Difference between short- and long-term containment?",
        optionsAr: [
          "قصير أرخص دائمًا وطويل أغلى دائمًا",
          "قصير للأجهزة وطويل للحسابات فقط",
          "لا فرق عملي بينهما",
          "قصير يوقف نزيفًا الآن، طويل يبقي عملًا آمنًا أثناء إصلاح جذري",
        ],
        optionsEn: [
          "Short always cheaper, long always dearer",
          "Short for machines, long only for accounts",
          "No practical difference",
          "Short stops bleeding now; long keeps work safe during root fixing",
        ],
        answer: 3,
        explanationAr: "وظيفتان مختلفتان لا مجرد مدتين.",
        explanationEn: "Two different functions, not merely two durations.",
      },
      {
        questionAr: "ضغط إدارة للعودة للعمل قبل استقرار النطاق. حماية القرار؟",
        questionEn:
          "Management pressure to return before scope stabilizes. Decision protection?",
        optionsAr: [
          "معايير انتقال مكتوبة وقبول خطر موثق بصلاحية أعلى إن خولفت",
          "الرضوخ الصامت دائمًا",
          "إخفاء عدم استقرار النطاق",
          "إعلان انتهاء وإغلاق السجلات",
        ],
        optionsEn: [
          "Written transition criteria; documented risk acceptance by higher authority if overridden",
          "Always silent submission",
          "Hiding scope instability",
          "Declaring done and closing logs",
        ],
        answer: 0,
        explanationAr: "معايير معلنة وقبول خطر صريح يحميان القرار والفريق.",
        explanationEn:
          "Declared criteria and explicit risk acceptance protect decision and team.",
      },
      {
        questionAr: "سجل قرارات جيد يتضمن حتمًا؟",
        questionEn: "A good decision log necessarily includes?",
        optionsAr: [
          "أسماء المذنبين فقط",
          "بدائل نظر فيها ومقايضة واعية وصلاحية وشرط مراجعة",
          "نتيجة نهائية فقط دون سياق",
          "آراء كل الحاضرين بالتفصيل",
        ],
        optionsEn: [
          "Only culprits' names",
          "Alternatives considered, conscious trade-off, authority, review condition",
          "Only final outcome without context",
          "Every attendee's opinions in detail",
        ],
        answer: 1,
        explanationAr: "قرار بسياق لحظته يصمد أمام مراجعة الغيب.",
        explanationEn:
          "A decision with moment context withstands hindsight review.",
      },
    ],
  },
  {
    slug: "digital-forensics-chain-of-custody",
    titleAr:
      "أساسيات الأدلة الجنائية الرقمية (Digital Forensics): حفظ وسلسلة حيازة بلا تلوث",
    titleEn:
      "Digital forensics basics: preservation and chain of custody without contamination",
    summaryAr:
      "عندما قد تصل حادثة إلى محكمة أو تأمين أو نزاع، تصبح طريقة جمع الأدلة بذات أهمية الأدلة نفسها. هذا الدرس يبني أساسيات دفاعية: ترتيب تطاير، نسخ جنائية ببصمات تحقق (Hash Verification)، سلسلة حيازة (Chain of Custody) موثقة، وحدود ما يفعله فريق SOC وما يتركه لمختصين وقانونيين.",
    summaryEn:
      "When an incident may reach court, insurance, or dispute, how evidence is collected matters as much as the evidence itself. This lesson builds defensive basics: volatility order, forensic copies with hash verification, documented chain of custody, and boundaries between SOC work and specialists/legal.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/",
    prerequisitesAr: [
      "حوادث أجهزة وعزل حافظ للأدلة وترتيب تطاير.",
      "بصمات ملفات (Hashes) وفكرة سلامة البيانات.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Endpoint incidents, evidence-preserving isolation, volatility order.",
      "File hashes and data-integrity idea.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "جمع أدلة بترتيب تطاير من الذاكرة الحية إلى النسخ الخارجية.",
      "إنشاء نسخة جنائية والتحقق ببصمة (Hash) قبل وبعد.",
      "توثيق سلسلة حيازة كاملة: من ومتى وأين وكيف انتقل الدليل.",
      "تجنب تلوث أدلة بأدوات أو لمس غير موثق أو تحليل على أصل.",
      "معرفة متى يتوقف SOC ويستدعي مختصين وقانونيين.",
    ],
    objectivesEn: [
      "Collect evidence by volatility from live memory to external copies.",
      "Create a forensic copy and verify by hash before and after.",
      "Document full chain of custody: who, when, where, how evidence moved.",
      "Avoid evidence contamination by tools, undocumented touch, or analyzing originals.",
      "Know when SOC stops and calls specialists and legal.",
    ],
    explanationAr: [
      "الأدلة الرقمية هشة: تشغيل جهاز يغيره، وفتح ملف يبدل طوابعه، وأداة تنظيف تمحو مسرحًا. القاعدة الذهبية: لا تحلل الأصل أبدًا؛ اصنع نسخة جنائية (Forensic Image) مطابقة بتًا ببت، تحقق ببصمة تشفيرية (Hash) أن النسخة تطابق الأصل، وحلل النسخة وحدها بينما يحفظ الأصل مختومًا موثقًا.",
      "سلسلة الحيازة (Chain of Custody) سجل يرافق الدليل من لحظة جمعه: ما هو، من جمعه ومتى وبأي أداة، أين حفظ، وكل يد انتقل إليها بتوقيع ووقت. فجوة في السلسلة تشكك في الدليل كله مهما كان محتواه قويًا؛ محكمة أو مدقق يسأل عن الطريق قبل الوجهة.",
      "حدود SOC واضحة: حفظ أولي سليم وتوثيق دقيق وعدم تلوث، ثم استدعاء مختصي أدلة جنائية وقانونيين عند اشتباه جريمة أو بيانات منظمة أو نزاع متوقع. فضول تحليلي عميق على أصل وحيد قد يدمر قضية كاملة؛ الانضباط في التوقف مهارة مهنية لا ضعف.",
    ],
    explanationEn: [
      "Digital evidence is fragile: running a machine changes it, opening a file alters timestamps, a cleaning tool erases a scene. Golden rule: never analyze the original; make a bit-for-bit forensic image, verify by cryptographic hash that copy matches original, and analyze only the copy while the original stays sealed and documented.",
      "Chain of custody is the record accompanying evidence from collection: what it is, who collected it when with what tool, where stored, and every hand it passed through with signature and time. A gap in the chain casts doubt on the whole evidence however strong its content; a court or auditor asks about the path before the destination.",
      "SOC boundaries are clear: sound initial preservation, precise documentation, no contamination, then calling forensics specialists and legal on suspected crime, regulated data, or expected dispute. Deep analytical curiosity on a sole original can destroy a whole case; disciplined stopping is professional skill, not weakness.",
    ],
    sections: [
      {
        title: {
          ar: "ترتيب التطاير والجمع الأولي",
          en: "Volatility order and initial collection",
        },
        paragraphs: {
          ar: [
            "اجمع من الأسرع ضياعًا: اتصالات وعمليات حية، ذاكرة، جلسات دخول، ثم سجلات وملفات قرص، ثم نسخ خارجية وسحابية. كل خطوة بأداة موثقة ووقت UTC ومنفذ، وصور شاشة عند الحاجة قبل أي تغيير. إن تعارض جمع أدلة مع وقف دمار جارٍ، أوقف الدمار ووثق التضحية الواعية.",
            "لا تشغّل برامج من الجهاز المشتبه نفسه إن أمكن؛ أدوات خارجية موثوقة تقلل تغيير المسرح. ووثّق ما لم تستطع جمعه ولماذا؛ فجوة معلنة خير من ادعاء اكتمال.",
          ],
          en: [
            "Collect fastest-lost first: live connections and processes, memory, login sessions, then disk logs and files, then external and cloud copies. Each step with documented tool, UTC time, and executor, screenshots when needed before any change. If collection conflicts with stopping ongoing destruction, stop destruction and document the conscious sacrifice.",
            "Do not run programs from the suspect machine itself if possible; trusted external tools reduce scene alteration. Document what you could not collect and why; a declared gap beats claimed completeness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة جمع مرتبة تقلب (اصطناعية)\nsteps = ["live connections", "running processes", "memory",\n         "sessions", "disk logs", "disk image", "cloud exports"]\nfor i, step in enumerate(steps, 1):\n    print(f"{i}. collect {step} - document tool/time/executor")',
          explanation: {
            ar: "جمع بترتيب تطاير وتوثيق أداة ووقت ومنفذ لكل خطوة.",
            en: "Volatility-ordered collection documenting tool, time, executor per step.",
          },
          expectedOutput:
            "1. collect live connections - document tool/time/executor\n2. collect running processes - document tool/time/executor\n3. collect memory - document tool/time/executor\n4. collect sessions - document tool/time/executor\n5. collect disk logs - document tool/time/executor\n6. collect disk image - document tool/time/executor\n7. collect cloud exports - document tool/time/executor",
        },
        table: {
          title: {
            ar: "قرار: دليل وطريقة حفظه",
            en: "Decision: evidence and its preservation",
          },
          headers: {
            ar: ["الدليل", "يحفظ بـ", "خطأ ملوث"],
            en: ["Evidence", "Preserved by", "Contaminating mistake"],
          },
          rows: [
            {
              cellsAr: [
                "ذاكرة وعمليات حية",
                "جمع فوري قبل إطفاء أو إعادة تشغيل",
                "إطفاء متسرع بلا قرار موثق",
              ],
              cellsEn: [
                "Live memory/processes",
                "Immediate collection before power-off/reboot",
                "Hasty power-off without documented decision",
              ],
            },
            {
              cellsAr: [
                "قرص جهاز مشتبه",
                "نسخة جنائية وبصمة تحقق، تحليل على نسخة",
                "تحليل وتعديل على الأصل نفسه",
              ],
              cellsEn: [
                "Suspect machine disk",
                "Forensic image + hash verify, analyze copy",
                "Analyzing and modifying the original",
              ],
            },
            {
              cellsAr: [
                "سجلات سحابة وبريد",
                "تصدير مختوم بفترة وبصمة قبل انتهاء احتفاظ",
                "انتظار حتى تحذف بجدول احتفاظ",
              ],
              cellsEn: [
                "Cloud/mail logs",
                "Sealed export with period and hash before retention expiry",
                "Waiting until retention schedule deletes them",
              ],
            },
            {
              cellsAr: [
                "جهاز مادي",
                "ختم ووسم وسلسلة حيازة من أول يد",
                "تنقل بين أيدٍ بلا سجل وتوقيع",
              ],
              cellsEn: [
                "Physical machine",
                "Seal, tag, custody chain from first hand",
                "Passing between hands without record/signature",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحلل الأصل الوحيد أبدًا",
            en: "Warning: never analyze the sole original",
          },
          body: {
            ar: "نسخة جنائية متحقق ببصمتها للتحليل، وأصل مختوم محفوظ.",
            en: "Hash-verified forensic copy for analysis; original sealed and preserved.",
          },
        },
      },
      {
        title: {
          ar: "بصمات التحقق وسلامة النسخة",
          en: "Hash verification and copy integrity",
        },
        paragraphs: {
          ar: [
            "بصمة تشفيرية (Hash) كـSHA-256 بصمة إصبع للبيانات: تغيير بت واحد يغيرها كليًا. احسب بصمة الأصل والنسخة وقارن؛ تطابق يعني نسخة مطابقة وقت الحساب، ووثّق البصمة في سلسلة الحيازة ليعاد التحقق عند كل نقل أو بعد سنوات.",
            "احفظ نسختين على الأقل في مكانين منفصلين بصلاحيات ضيقة وتدقيق وصول؛ دليل وحيد في درج مكتب مخاطرة لا حفظ.",
          ],
          en: [
            "A cryptographic hash like SHA-256 is data's fingerprint: one changed bit changes it wholly. Compute original and copy hashes and compare; match means identical copy at computation time, and record the hash in the custody chain for re-verification at every transfer or years later.",
            "Keep at least two copies in separate places with narrow permissions and access audit; sole evidence in a desk drawer is risk, not preservation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحقق تجزئة نسخة دليل (بايتات اصطناعية)\nimport hashlib\noriginal = b"synthetic evidence bytes"\ncopy = b"synthetic evidence bytes"\nh = lambda data: hashlib.sha256(data).hexdigest()[:16]\nprint("original", h(original), "copy", h(copy), "match", h(original) == h(copy))',
          explanation: {
            ar: "بصمة SHA-256 تثبت تطابق نسخة الدليل مع أصلها.",
            en: "SHA-256 hash proves evidence copy matches its original.",
          },
          expectedOutput: "original 9f2c... copy 9f2c... match True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البصمة تثبت سلامة منذ الحساب لا صدق المحتوى",
            en: "Note: hash proves integrity since computation, not content truth",
          },
          body: {
            ar: "بصمة مطابقة تعني لم يتغير، لا تعني أن المحتوى بريء أو مذنب.",
            en: "Matching hash means unchanged, not that content is innocent or guilty.",
          },
        },
      },
      {
        title: {
          ar: "سلسلة حيازة وحدود مهنية",
          en: "Chain of custody and professional boundaries",
        },
        paragraphs: {
          ar: [
            "نموذج سلسلة حيازة بسيط: معرف دليل، وصف، مصدر، جامع ووقت وأداة، بصمة، مكان حفظ، وكل انتقال بتسليم واستلام ووقت وسبب. نموذج يملأ في دقائق وقت الجمع أثمن من ذاكرة مثالية مزعومة بعد شهر.",
            "استدعِ مختصين وقانونيين مبكرًا عند: اشتباه جريمة، بيانات صحية أو مالية منظمة، موظف مشتبه داخليًا، أو احتمال تقاضٍ وتأمين. إشراك قانوني مبكر يحمي امتيازًا قانونيًا محتملًا ويوجه حفظًا لا يندم عليه.",
          ],
          en: [
            "A simple custody form: evidence ID, description, source, collector/time/tool, hash, storage place, and every transfer with handover, receipt, time, and reason. A form filled in minutes at collection beats claimed perfect memory a month later.",
            "Call specialists and legal early on: suspected crime, regulated health/financial data, internally suspected employee, or likely litigation/insurance. Early legal involvement protects possible privilege and directs preservation you will not regret.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > custody.txt <<'EOF'\nEvidence ID: EV-2027-014  Source: ws-accountant disk image\nCollected: 2027-01-03 14:20 UTC by SOC analyst, tool documented\nHash SHA256: recorded in full in case file\nStored: sealed evidence vault, access audited\nTransfers: none yet; each future transfer signed + timed\nEOF\ncat custody.txt",
          explanation: {
            ar: "نموذج سلسلة حيازة من لحظة الجمع الأولى.",
            en: "Chain-of-custody form from the first collection moment.",
          },
          expectedOutput:
            "Evidence ID: EV-2027-014  Source: ws-accountant disk image",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صوّر ووثّق قبل أن تلمس",
            en: "Tip: photograph and document before touching",
          },
          body: {
            ar: "حالة المسرح الأولى لا تعود؛ صورة ووقت وملاحظة قبل أي إجراء.",
            en: "The scene's first state never returns; photo, time, and note before any action.",
          },
        },
      },

      {
        title: {
          ar: "أدوات جنائيات بمدخل: Autopsy وVolatility على نسخ مختبر",
          en: "Forensics tools intro: Autopsy and Volatility on lab copies",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل وآمن: صورة قرص اصطناعية أنشأتها بنفسك لتمرين، لا جهاز شخص حقيقي. القاعدة قبل الأداة: الأصل لا يلمس، والتحليل على نسخة عمل بصمتها مطابقة، وعلى قرص حقيقي يستخدم مانع كتابة (Write Blocker) حتى لا يغير نظام التشغيل دليلًا بمجرد التوصيل. (1) Autopsy بواجهته فوق Sleuth Kit يفتح الصورة ويعرض ملفات وخطًا زمنيًا ونتائج بحث كلمات، وكل نتيجة تربطها بمسار ووقت وبصمة. (2) Volatility يحلل صورة ذاكرة التقطتها من آلتك الافتراضية: عمليات واتصالات لحظة الالتقاط، وهي أسرع تطايرًا من القرص فتسبقه في الجمع.",
            "المخرجات حرفية الشكل أدناه من تمرين اصطناعي؛ مهارتك أن تربط كل سطر بسلسلة حيازة: من جمع، متى UTC، بأي أداة وإصدار، وبصمة قبل وبعد. حدودك المهنية واضحة: مدخل تعليمي على نسخ مختبر، وأي قضية حقيقية أو شبهة جنائية تستدعي مختصًا وقانونيًا مبكرًا لا فضولًا أعمق.",
          ],
          en: [
            "An easy, safe scenario: a synthetic disk image you created yourself for an exercise, never a real person's machine. The rule before the tool: the original is untouched, analysis runs on a working copy whose hash matches, and on a real disk a write blocker is used so the operating system cannot alter evidence merely by mounting it. (1) Autopsy, its interface over Sleuth Kit, opens the image and shows files, a timeline, and keyword-search results, each tied to path, time, and hash. (2) Volatility analyzes a memory image captured from your own virtual machine: processes and connections at capture moment, more volatile than disk so collected before it.",
            "The literal-shaped output below is from a synthetic exercise; your skill is binding every line to chain of custody: who collected, when in UTC, with which tool and version, and hash before and after. Your professional limits are clear: an educational intro on lab copies, and any real case or criminal suspicion calls a specialist and legal counsel early, not deeper curiosity.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "$ sha256sum lab-disk.img lab-disk-copy.img\n9f2c1a...  lab-disk.img\n9f2c1a...  lab-disk-copy.img   # match: analyze the copy only\n$ fls -r -p lab-disk-copy.img | head -n 4\nr/r 12:  Users/test-sara/Downloads/invoice-lab.pdf\nr/r 13:  Users/test-sara/AppData/Local/Temp/run-lab.exe\n$ vol -f lab-memory.raw windows.pslist | head -n 5\nPID  PPID  ImageFileName   CreateTime (UTC)\n4212  980  explorer.exe    2026-12-28 00:58:11\n7336 4212  run-lab.exe     2026-12-28 01:02:47\n# Parent + time + path -> timeline entry with custody record",
          explanation: {
            ar: "بصمة متطابقة ثم ملفات الصورة ثم عمليات الذاكرة؛ كل سطر يدخل خطًا زمنيًا بسلسلة حيازة.",
            en: "Matching hash, then image files, then memory processes; every line enters a timeline with a custody record.",
          },
          expectedOutput: "run-lab.exe",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحليل على الأصل الوحيد وتغييره",
          en: "Mistake: analyzing and altering the sole original",
        },
        body: {
          ar: "نسخة جنائية للتحليل وأصل مختوم محفوظ دائمًا.",
          en: "Forensic copy for analysis, original sealed and preserved always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلسلة حيازة بفجوات أيدٍ وأزمنة",
          en: "Mistake: custody chain with hand and time gaps",
        },
        body: {
          ar: "فجوة واحدة تشكك في دليل كامل مهما قوي محتواه.",
          en: "One gap doubts whole evidence however strong its content.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فضول عميق بدل استدعاء مختص وقانوني مبكرًا",
          en: "Mistake: deep curiosity instead of early specialist/legal call",
        },
        body: {
          ar: "انضباط التوقف مهارة تحمي قضية ومنظمة وفريقًا.",
          en: "Disciplined stopping is skill protecting case, organization, and team.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة حفظ أولى لجهاز مشتبه",
          en: "Exercise: initial preservation plan for a suspect machine",
        },
        prompt: {
          ar: "جهاز مدير مالي مشتبه باختراق وبيانات منظمة واحتمال نزاع. اكتب خطة حفظ أولى: ترتيب تطاير، نسخة وبصمة، سلسلة حيازة، من تستدعي ومتى، وما تمتنع عنه صراحة.",
          en: "A finance manager machine suspected compromised with regulated data and possible dispute. Write an initial preservation plan: volatility order, copy and hash, custody chain, who you call when, and what you explicitly refrain from.",
        },
        requirements: {
          ar: [
            "امتناع صريح عن تحليل الأصل وتنظيفه.",
            "استدعاء قانوني ومختص مبكر مبرر.",
          ],
          en: [
            "Explicit refrain from analyzing/cleaning the original.",
            "Justified early legal and specialist call.",
          ],
        },
        hint: {
          ar: "بيانات منظمة ونزاع محتمل يرفعان عتبة الانضباط القانوني.",
          en: "Regulated data and possible dispute raise legal-discipline threshold.",
        },
        solution: {
          language: "bash",
          code: "cat > preserve.txt <<'EOF'\nIsolate network, keep alive; photo + note scene state\nCollect volatile: connections, processes, memory (documented)\nForensic image + SHA256 verify; seal original, analyze copy\nCustody form from first hand; vault storage, audited access\nCall legal + forensics now (regulated data, dispute possible)\nRefrain: no cleaning, no reboot, no analysis on original\nEOF\ncat preserve.txt",
          explanation: {
            ar: "حفظ منضبط يحمي دليلًا وقضية محتملة معًا.",
            en: "Disciplined preservation protects evidence and possible case together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج سلسلة حيازة",
          en: "Exercise: chain-of-custody form",
        },
        prompt: {
          ar: "صمم نموذج سلسلة حيازة من ثمانية حقول واملأه لتصدير سجلات بريد حادثة تصيد، مع انتقال واحد موثق من محلل إلى مخزن أدلة.",
          en: "Design an eight-field custody form and complete it for a phishing-incident mail-log export, with one documented transfer from analyst to evidence vault.",
        },
        requirements: {
          ar: [
            "ثمانية حقول تشمل بصمة وانتقالات.",
            "انتقال موثق بتسليم واستلام ووقت وسبب.",
          ],
          en: [
            "Eight fields including hash and transfers.",
            "Documented transfer with handover, receipt, time, reason.",
          ],
        },
        hint: {
          ar: "معرف ووصف ومصدر وجامع ووقت وأداة وبصمة وحفظ وانتقالات.",
          en: "ID, description, source, collector, time, tool, hash, storage, transfers.",
        },
        solution: {
          language: "bash",
          code: "cat > custody-form.txt <<'EOF'\nID EV-014 | mail log export, phishing campaign, 7d window\nSource: mail gateway | Collected: analyst, 15:00 UTC, export tool vX\nSHA256: full hash in case file | Stored: evidence vault\nTransfer: analyst -> vault keeper 15:40 UTC, signed both, storage\nEOF\ncat custody-form.txt",
          explanation: {
            ar: "سلسلة حيازة كاملة من الجمع إلى الحفظ بلا فجوات.",
            en: "Complete custody chain from collection to storage without gaps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا تحلل الأصل؛ نسخة جنائية ببصمة متحقق منها للتحليل.",
      "جمع بترتيب تطاير وتوثيق أداة ووقت ومنفذ.",
      "سلسلة حيازة بلا فجوات من أول يد إلى الحفظ.",
      "بصمة تثبت سلامة منذ الحساب لا صدق محتوى.",
      "مختص وقانوني مبكرًا عند جريمة أو بيانات منظمة أو نزاع.",
    ],
    takeawaysEn: [
      "Never analyze the original; hash-verified forensic copy for analysis.",
      "Collect by volatility documenting tool, time, executor.",
      "Gapless chain of custody from first hand to storage.",
      "Hash proves integrity since computation, not content truth.",
      "Specialist and legal early on crime, regulated data, or dispute.",
    ],
    glossary: [
      {
        term: "الأدلة الجنائية الرقمية (Digital forensics)",
        definition: {
          ar: "جمع وحفظ وتحليل أدلة رقمية بسلامة موثقة.",
          en: "Collecting, preserving, analyzing digital evidence with documented integrity.",
        },
      },
      {
        term: "النسخة الجنائية (Forensic image)",
        definition: {
          ar: "نسخة مطابقة بتًا ببت من مصدر دليل.",
          en: "Bit-for-bit copy of an evidence source.",
        },
      },
      {
        term: "بصمة التحقق (Hash verification)",
        definition: {
          ar: "مقارنة بصمة تشفيرية لإثبات تطابق نسخة وأصل.",
          en: "Comparing cryptographic hash to prove copy-original match.",
        },
      },
      {
        term: "سلسلة الحيازة (Chain of custody)",
        definition: {
          ar: "سجل انتقال دليل بين أيدٍ بأوقات وتواقيع وأسباب.",
          en: "Record of evidence passing between hands with times, signatures, reasons.",
        },
      },
      {
        term: "تلوث الأدلة (Evidence contamination)",
        definition: {
          ar: "تغيير دليل بلمس أو أداة أو تحليل غير موثق.",
          en: "Altering evidence by undocumented touch, tool, or analysis.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص اكتمال حضانة (اصطناعي)\nfields = {"id": True, "source": True, "collector": True, "time": True,\n          "tool": True, "hash": True, "storage": True, "transfers": False}\nprint("missing:", [k for k, v in fields.items() if not v] or "complete")',
    quiz: [
      {
        questionAr: "جهاز مشتبه وحيد قد يكون دليل نزاع. قاعدة التحليل؟",
        questionEn:
          "A sole suspect machine may be dispute evidence. Analysis rule?",
        optionsAr: [
          "تحليل مباشر على الأصل لسرعة النتيجة",
          "تنظيف أولًا ثم تحليل ما بقي",
          "فتح ملفات مشبوهة لمعرفة محتواها",
          "نسخة جنائية ببصمة متحقق منها للتحليل وأصل مختوم",
        ],
        optionsEn: [
          "Direct analysis on original for speed",
          "Clean first, analyze what remains",
          "Open suspect files to see content",
          "Hash-verified forensic copy for analysis, original sealed",
        ],
        answer: 3,
        explanationAr: "الأصل يحفظ والنسخة تحلل دائمًا.",
        explanationEn: "Original preserved, copy analyzed, always.",
      },
      {
        questionAr: "بصمة نسخة تطابق بصمة أصل. ماذا يثبت ذلك بدقة؟",
        questionEn:
          "Copy hash matches original hash. What exactly does that prove?",
        optionsAr: [
          "النسخة مطابقة للأصل وقت الحساب ولم تتغير منذها",
          "المحتوى بريء حتمًا",
          "المهاجم معروف الهوية",
          "الدليل مقبول قانونيًا بلا سلسلة حيازة",
        ],
        optionsEn: [
          "Copy identical to original at computation, unchanged since",
          "Content certainly innocent",
          "Attacker identity known",
          "Evidence legally admissible without custody chain",
        ],
        answer: 0,
        explanationAr: "البصمة سلامة لا صدق محتوى ولا قبول وحده.",
        explanationEn:
          "Hash is integrity, not content truth or admissibility alone.",
      },
      {
        questionAr: "فجوة ساعتين في سلسلة حيازة دليل قوي المحتوى. الأثر؟",
        questionEn:
          "Two-hour gap in custody chain of strong-content evidence. Effect?",
        optionsAr: [
          "لا أثر إن كان المحتوى مقنعًا",
          "تشكيك في الدليل كله مهما قوي محتواه",
          "يقوي الدليل بغموضه",
          "يلغي الحاجة لبصمة",
        ],
        optionsEn: [
          "No effect if content convincing",
          "Doubt cast on whole evidence however strong content",
          "Strengthens evidence by mystery",
          "Removes need for hash",
        ],
        answer: 1,
        explanationAr: "الطريق يسأل عنه قبل الوجهة في تدقيق ومحكمة.",
        explanationEn:
          "The path is questioned before destination in audit and court.",
      },
      {
        questionAr:
          "بيانات صحية منظمة واشتباه موظف داخلي في حادثة. خطوة مهنية؟",
        questionEn:
          "Regulated health data and suspected insider in an incident. Professional step?",
        optionsAr: [
          "تحقيق منفرد سري حتى النهاية",
          "مواجهة الموظف باتهام فوري",
          "استدعاء قانوني ومختص أدلة مبكرًا وحفظ منضبط بلا فضول عميق",
          "حذف البيانات لحماية الخصوصية",
        ],
        optionsEn: [
          "Solo secret investigation to the end",
          "Confront employee with instant accusation",
          "Call legal and forensics early, disciplined preservation, no deep curiosity",
          "Delete data to protect privacy",
        ],
        answer: 2,
        explanationAr: "انضباط التوقف واستدعاء مبكر يحميان قضية وفريقًا.",
        explanationEn:
          "Disciplined stopping and early call protect case and team.",
      },
    ],
  },
  {
    slug: "incident-communications-legal-ransomware-governance",
    titleAr:
      "تواصل الحوادث والالتزامات القانونية وحوكمة الفدية (Incident Communications & Legal)",
    titleEn:
      "Incident communications, legal obligations, and ransomware governance",
    summaryAr:
      "حادثة تدار تقنيًا ببراعة وتواصلًا بفوضى قد تخسر ثقة عملاء وجهات تنظيمية أكثر مما خسرته من المهاجم. هذا الدرس يبني تواصل حادثة منضبطًا: جمهور ورسائل وإيقاع، التزامات إخطار قانونية بمواعيد، وحوكمة قرار فدية (Ransomware) بلا ارتجال ولا وعود كاذبة.",
    summaryEn:
      "An incident run brilliantly technically and chaotically in communication can lose more customer and regulator trust than it lost to the attacker. This lesson builds disciplined incident communication: audiences, messages, cadence, legal notification obligations with deadlines, and ransomware decision governance without improvisation or false promises.",
    duration: "60 دقيقة",
    source: "https://www.cisa.gov/",
    prerequisitesAr: [
      "قائد حادثة وسجل قرارات ومراحل استجابة.",
      "نطاق حادثة وخط زمني وحقائق مقابل استنتاجات.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Incident commander, decision log, and response phases.",
      "Incident scope, timeline, and facts vs inferences.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "بناء خطة تواصل حادثة بجمهور ورسالة وإيقاع لكل فئة.",
      "صياغة تحديث حادثة بحقائق ومجهولات وخطوة تالية دون مبالغة.",
      "تحديد التزامات إخطار تنظيمية وتعاقدية ومواعيدها بمساعدة قانونية.",
      "حوكمة قرار فدية: أدوار وبدائل استعادة واعتبارات قانونية وأخلاقية.",
      "إدارة أسئلة إعلام وعملاء بصدق واتساق وقناة واحدة.",
    ],
    objectivesEn: [
      "Build an incident communication plan with audience, message, cadence per group.",
      "Write an incident update with facts, unknowns, and next step without exaggeration.",
      "Identify regulatory and contractual notification obligations and deadlines with legal help.",
      "Govern ransomware decisions: roles, recovery alternatives, legal and ethical considerations.",
      "Handle media and customer questions honestly, consistently, through one channel.",
    ],
    explanationAr: [
      "تواصل الحادثة له جمهور متعدد بحاجات مختلفة: فريق تقني يحتاج تفاصيل عمل، إدارة تحتاج أثرًا وقرارات، موظفون يحتاجون تعليمات سلوك، عملاء يحتاجون صدقًا عن بياناتهم وخدمتهم، جهات تنظيمية تحتاج إخطارًا بمواعيد قانونية، وإعلام يحتاج بيانًا دقيقًا لا يسبق الحقائق. رسالة واحدة للكل تفشل مع الكل؛ خطة تواصل بفئات ورسائل وإيقاع تحديث معلن تمنع فراغًا يملؤه إشاعة.",
      "تحديث الحادثة الجيد بنية ثابتة: ما نعرفه بحقائق موثقة، ما لا نعرفه بعد صراحة، ما نفعله الآن، ومتى التحديث التالي. وعود مثل «لا بيانات تأثرت» قبل اكتمال بحث النطاق قنابل ثقة مؤجلة؛ صدق المجهول المعلن يحمي مصداقية كل تحديث لاحق.",
      "قرار الفدية (Ransomware) حوكمة لا ارتجال ذعر: بدائل استعادة من نسخ معزولة مختبرة، أثر توقف عمل، اعتبارات قانونية وتأمينية وعقوبات محتملة، واحتمال عدم وفاء المهاجم بأي وعد. قرار كهذا تتخذه قيادة عليا بمشورة قانونية وتأمينية وجهات مختصة، لا محلل مناوب وحيد تحت ضغط عد تنازلي. الاستعداد الحقيقي نسخ احتياطية معزولة مختبرة تجعل القرار أقل إيلامًا أصلًا.",
    ],
    explanationEn: [
      "Incident communication has multiple audiences with different needs: technical team needs work details, management needs impact and decisions, employees need behavior instructions, customers need honesty about their data and service, regulators need legally-timed notification, media needs an accurate statement not outrunning facts. One message for all fails all; a communication plan with groups, messages, and declared update cadence prevents a vacuum rumor fills.",
      "A good incident update has fixed structure: what we know as documented facts, what we do not yet know explicitly, what we are doing now, and when the next update comes. Promises like 'no data was affected' before scope search completes are delayed trust bombs; honest declared unknowns protect every later update's credibility.",
      "A ransomware decision is governance, not panic improvisation: recovery alternatives from tested isolated backups, business-stop impact, legal, insurance, and possible sanctions considerations, and the chance the attacker honors no promise. Such a decision is made by senior leadership with legal, insurance, and authority counsel—not a lone shift analyst under countdown pressure. Real preparation is tested isolated backups making the decision less painful at all.",
    ],
    sections: [
      {
        title: {
          ar: "خطة تواصل بجمهور وإيقاع",
          en: "Communication plan by audience and cadence",
        },
        paragraphs: {
          ar: [
            "لكل فئة: مالك رسالة، قناة، إيقاع تحديث، ومستوى تفصيل. تقنيون كل ساعة، إدارة عند قرارات كبرى وتحديث دوري، عملاء عند تأكد أثر يمسهم وبصدق مجهولات، تنظيمي بمواعيد قانونية لا مزاجية. قناة واحدة رسمية لكل فئة تمنع رسائل متناقضة من أفراد حسنو النية.",
            "عيّن متحدثًا واحدًا ومسجل أسئلة وأجوبة معتمدة؛ اتساق الرسالة عبر الزمن والمتحدثين رأس مال ثقة لا يعوض.",
          ],
          en: [
            "Per group: message owner, channel, update cadence, detail level. Technical hourly, management at major decisions plus periodic update, customers when confirmed impact touches them with honest unknowns, regulators by legal deadlines not mood. One official channel per group prevents contradictory messages from well-meaning individuals.",
            "Designate one spokesperson and a log of approved Q&A; message consistency across time and speakers is irreplaceable trust capital.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إيقاع تواصل بجمهور (خطة اصطناعية)\nplan = {"technical team": "hourly", "management": "at decisions + 4h",\n        "employees": "action instructions as needed",\n        "customers": "on confirmed impact", "regulator": "legal deadline"}\nfor audience, cadence in plan.items():\n    print(f"{audience:16s} {cadence}")',
          explanation: {
            ar: "إيقاع تواصل لكل جمهور بحسب حاجته والتزامه.",
            en: "Communication cadence per audience by need and obligation.",
          },
          expectedOutput: "technical team   hourly\nmanagement       at decisions + 4h\nemployees        action instructions as needed\ncustomers        on confirmed impact\nregulator        legal deadline",
        },
        table: {
          title: {
            ar: "قرار: جمهور ورسالة وقناة",
            en: "Decision: audience, message, channel",
          },
          headers: {
            ar: ["الجمهور", "يحتاج", "لا يقال له"],
            en: ["Audience", "Needs", "Not told"],
          },
          rows: [
            {
              cellsAr: [
                "فريق تقني",
                "تفاصيل عمل ونطاق ومهام",
                "وعود إدارة لم تحسم",
              ],
              cellsEn: [
                "Technical team",
                "Work details, scope, tasks",
                "Undecided management promises",
              ],
            },
            {
              cellsAr: [
                "إدارة عليا",
                "أثر وقرارات وخيارات بمقايضات",
                "تفاصيل سجلات خام بلا معنى قراري",
              ],
              cellsEn: [
                "Senior management",
                "Impact, decisions, options with trade-offs",
                "Raw log details without decision meaning",
              ],
            },
            {
              cellsAr: [
                "عملاء متأثرون",
                "صدق بيانات وخدمة وخطوات حماية",
                "تطمين مطلق قبل اكتمال النطاق",
              ],
              cellsEn: [
                "Affected customers",
                "Honesty on data/service, protection steps",
                "Absolute reassurance before scope completes",
              ],
            },
            {
              cellsAr: [
                "جهة تنظيمية",
                "إخطار بموعد ومحتوى قانوني",
                "تأخير حتى اكتمال كل التحقيق",
              ],
              cellsEn: [
                "Regulator",
                "Notification by legal deadline and content",
                "Delay until all investigation completes",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فراغ التواصل تملؤه إشاعة أسرع من أي بيان",
            en: "Note: communication vacuum is filled by rumor faster than any statement",
          },
          body: {
            ar: "تحديث مجدول ولو بـ«لا جديد جوهري» يحفظ قناة الثقة حية.",
            en: "A scheduled update even with 'no material news' keeps the trust channel alive.",
          },
        },
      },
      {
        title: {
          ar: "التزامات إخطار قانونية وتعاقدية",
          en: "Legal and contractual notification obligations",
        },
        paragraphs: {
          ar: [
            "قوانين حماية بيانات وقطاعات منظمة وعقود عملاء قد تفرض إخطارًا بمواعيد صارمة من لحظة العلم بالحادثة، بمحتوى محدد وجهات محددة. خريطة التزامات معدة مسبقًا بمساعدة قانونية: أي قانون يمسنا، ما عتبة الإخطار، ما الموعد، من يوقع ويرسل. اكتشاف التزام بعد فوات موعده حادثة ثانية من صنعك.",
            "وثّق لحظة العلم بالحادثة وتصنيفها بدقة؛ مواعيد قانونية تبدأ غالبًا من العلم، وسجل قرارات منضبط يحمي إثبات الالتزام.",
          ],
          en: [
            "Data-protection laws, regulated sectors, and customer contracts may impose notification at strict deadlines from incident awareness, with defined content and recipients. A pre-built obligations map with legal help: which law touches us, notification threshold, deadline, who signs and sends. Discovering an obligation after its deadline is a second incident of your making.",
            "Document incident awareness moment and classification precisely; legal deadlines often start at awareness, and a disciplined decision log protects proof of compliance.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > obligations.txt <<'EOF'\n[ ] data-protection law: threshold? deadline? recipient? signer?\n[ ] sector regulator: threshold? deadline? content?\n[ ] customer contracts: notice clauses and deadlines?\n[ ] insurer: notice requirement and approved vendors?\n[ ] law enforcement: report decision with legal counsel\nEOF\ncat obligations.txt",
          explanation: {
            ar: "خريطة التزامات إخطار معدة قبل الحادثة بمساعدة قانونية.",
            en: "Notification-obligations map built before the incident with legal help.",
          },
          expectedOutput:
            "[ ] data-protection law: threshold? deadline? recipient? signer?",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هذا الدرس توعية عملية لا مشورة قانونية",
            en: "Warning: this lesson is practical awareness, not legal advice",
          },
          body: {
            ar: "التزاماتك الفعلية يحددها قانونيون يعرفون قطاعك وبلدك وعقودك.",
            en: "Your actual obligations are determined by lawyers knowing your sector, country, and contracts.",
          },
        },
      },
      {
        title: {
          ar: "حوكمة قرار الفدية بلا ذعر",
          en: "Ransomware decision governance without panic",
        },
        paragraphs: {
          ar: [
            "عند فدية، أسئلة الحوكمة مرتبة: هل نسخ معزولة مختبرة تستعيد العمل بزمن مقبول؟ ما أثر التوقف يوميًا؟ ما موقف قانوني وتأميني وجهات مختصة؟ هل بيانات مسربة تهدد نشرًا بجانب التشفير؟ من يملك قرارًا نهائيًا بصلاحية معلنة؟ عدّاد مهاجم مصمم لسرقة التفكير؛ عملية معدة مسبقًا تستعيده.",
            "لا وعود بلا أساس لعملاء أو إدارة عن استعادة أو بيانات أثناء تفاوض أو تحقيق جارٍ. واتساق وصدق ومشورة مختصة تحمي منظمة في أسوأ أسبوعها.",
          ],
          en: [
            "In ransomware, governance questions are ordered: do tested isolated backups restore work in acceptable time, what is daily stop impact, what is legal/insurance/authority position, is leaked data threatening publication beside encryption, who owns the final decision with declared authority? An attacker countdown is designed to steal thinking; a pre-built process reclaims it.",
            "No baseless promises to customers or management about recovery or data during negotiation or ongoing investigation. Consistency, honesty, and specialist counsel protect an organization in its worst week.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مداخل حوكمة برامج فدية (جاهزية اصطناعية)\ninputs = {"tested isolated backups": True, "restore time known": True,\n          "legal counsel engaged": True, "insurer notified": False,\n          "decision owner declared": True}\nmissing = [k for k, v in inputs.items() if not v]\nprint("governance gaps:", missing or "ready")',
          explanation: {
            ar: "مدخلات حوكمة فدية معدة قبل أي عد تنازلي مهاجم.",
            en: "Ransomware governance inputs ready before any attacker countdown.",
          },
          expectedOutput: "governance gaps: ['insurer notified']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أفضل قرار فدية يصنع قبل الحادثة بنسخ مختبرة",
            en: "Tip: the best ransomware decision is made before the incident with tested backups",
          },
          body: {
            ar: "استعادة موثوقة تحول ابتزازًا مصيريًا إلى أزمة تشغيل صعبة فقط.",
            en: "Reliable recovery turns existential extortion into merely a hard operations crisis.",
          },
        },
      },

      {
        title: {
          ar: "قالب تقرير حادثة واحد يخدم الفني والإدارة والقانوني",
          en: "One incident report template serving technical, management, and legal readers",
        },
        paragraphs: {
          ar: [
            "تقرير الحادثة منتج نهائي لا ملاحظات مبعثرة، وبنيته ثابتة حتى يقرأه كل جمهور بلا إعادة كتابة: (1) ملخص تنفيذي بفقرة: ماذا حدث، أثره، حالته الآن، قرار مطلوب. (2) خط زمني UTC بمصدر كل حدث. (3) نطاق مؤكد ومشتبه ومستبعد صراحة، فالمستبعد بدليل قيمة كالمؤكد. (4) إجراءات احتواء واستئصال واسترداد بقراراتها وموافقيها. (5) أدلة محفوظة بمعرفاتها وبصماتها وسلسلة حيازتها. (6) سبب جذري بدرجة ثقة معلنة وما لم يعرف بعد. (7) تحسينات بمالك ومهلة ومقياس إغلاق. حقائق واستنتاجات وشكوك موسومة بعناوينها لا مخلوطة في فقرة واحدة.",
            "سيناريو سهل: تقرير حادثة حساب اختبار في صفحة ملخص وملحق فني. اكتبه أثناء الحادثة من سجل قراراتك وخطك الزمني، لا من الذاكرة بعدها؛ وما كتب لجمهور قانوني أو تنظيمي يراجعه مختص قبل إرساله، فهذا القالب توعية عملية لا مشورة قانونية.",
          ],
          en: [
            "An incident report is a final product, not scattered notes, and its structure is fixed so every audience reads it without rewriting: (1) an executive summary paragraph: what happened, its impact, current state, decision needed. (2) a UTC timeline with each event's source. (3) confirmed, suspected, and explicitly ruled-out scope, because ruled out with evidence is as valuable as confirmed. (4) containment, eradication, and recovery actions with their decisions and approvers. (5) preserved evidence with IDs, hashes, and chain of custody. (6) root cause with a declared confidence level and what is still unknown. (7) improvements with owner, deadline, and closure measure. Facts, conclusions, and doubts are labeled under their own headings, never blended in one paragraph.",
            "Easy scenario: a test-account incident report as a one-page summary plus technical appendix. Write it during the incident from your decision log and timeline, not from memory afterward; anything written for a legal or regulatory audience is reviewed by a specialist before sending, because this template is practical awareness, not legal advice.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Incident report: INC-LAB-001 (fictional exercise)\n# 1 Summary: test account compromise, contained, service normal,\n#   decision needed: approve MFA policy change by Friday.\n# 2 Timeline (UTC, sourced): 01:03 fails, 01:07 success, 03:00 alert\n# 3 Scope: confirmed 1 account; suspected 0; ruled out: mail rules\n# 4 Actions: sessions revoked 03:25 (commander approved)\n# 5 Evidence: EV-001 identity export, sha256 recorded, custody held\n# 6 Root cause: reused password (confidence: high); unknown: source\n# 7 Improvements: owner + deadline + closure measure per item",
          explanation: {
            ar: "سبعة أقسام ثابتة من الملخص إلى التحسينات؛ حقائق واستنتاجات ومجهولات موسومة لا مخلوطة.",
            en: "Seven fixed sections from summary to improvements; facts, conclusions, and unknowns labeled, never blended.",
          },
          expectedOutput: "Incident report: INC-LAB-001",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطمين مطلق قبل اكتمال بحث النطاق",
          en: "Mistake: absolute reassurance before scope search completes",
        },
        body: {
          ar: "«لا بيانات تأثرت» مبكرًا قنبلة ثقة تنفجر عند أول دليل عكسي.",
          en: "Early 'no data affected' is a trust bomb exploding at first contrary evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسائل متناقضة من متحدثين متعددين",
          en: "Mistake: contradictory messages from multiple speakers",
        },
        body: {
          ar: "قناة رسمية واحدة ومتحدث معين وأسئلة معتمدة.",
          en: "One official channel, designated spokesperson, approved Q&A.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قرار فدية مرتجل بيد مناوب وحيد تحت عد تنازلي",
          en: "Mistake: improvised ransomware decision by lone analyst under countdown",
        },
        body: {
          ar: "حوكمة قيادة عليا بمشورة قانونية وتأمينية وبدائل استعادة معلنة.",
          en: "Senior-leadership governance with legal/insurance counsel and declared recovery alternatives.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحديث حادثة صادق",
          en: "Exercise: honest incident update",
        },
        prompt: {
          ar: "اكتب تحديث عملاء لحادثة حسابات مخترقة: حقائق مؤكدة، مجهولات معلنة، ما تفعله المنظمة، خطوات حماية للعميل، وموعد تحديث تالٍ، دون تطمين مطلق أو تفاصيل تقنية خطرة.",
          en: "Write a customer update for a compromised-accounts incident: confirmed facts, declared unknowns, what the organization is doing, customer protection steps, and next update time, without absolute reassurance or dangerous technical detail.",
        },
        requirements: {
          ar: [
            "بنية حقائق ومجهولات وفعل وموعد تالٍ كاملة.",
            "خطوات حماية عميل عملية محددة.",
          ],
          en: [
            "Complete facts/unknowns/action/next-time structure.",
            "Specific practical customer protection steps.",
          ],
        },
        hint: {
          ar: "صدق المجهول يحمي مصداقية كل تحديث لاحق.",
          en: "Honest unknowns protect every later update's credibility.",
        },
        solution: {
          language: "bash",
          code: "cat > update.txt <<'EOF'\nWe confirmed unauthorized access to some accounts on [date].\nWe do not yet know if data was copied; investigation continues.\nWe revoked sessions, forced resets, and engaged specialists.\nPlease change your password and enable MFA; beware phishing.\nNext update: tomorrow 12:00 UTC or sooner if facts change.\nEOF\ncat update.txt",
          explanation: {
            ar: "تحديث صادق بمجهولات معلنة وخطوات حماية وموعد تالٍ.",
            en: "Honest update with declared unknowns, protection steps, next time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة التزامات إخطار",
          en: "Exercise: notification obligations map",
        },
        prompt: {
          ar: "لشركة SaaS بعملاء شركات وبيانات شخصية، صمم خريطة التزامات: جهة، عتبة إخطار، موعد، محتوى، مالك إرسال، مع تنبيه أنها تحتاج مراجعة قانونية فعلية.",
          en: "For a SaaS company with business customers and personal data, design an obligations map: recipient, notification threshold, deadline, content, sending owner, noting it needs real legal review.",
        },
        requirements: {
          ar: [
            "خمس جهات أو التزامات متمايزة على الأقل.",
            "مالك وموعد لكل التزام.",
          ],
          en: [
            "At least five distinct recipients or obligations.",
            "Owner and deadline per obligation.",
          ],
        },
        hint: {
          ar: "تنظيمي وتعاقدي وتأميني وقانوني وعملاء متأثرون فئات بداية.",
          en: "Regulatory, contractual, insurance, legal, affected customers are starting categories.",
        },
        solution: {
          language: "bash",
          code: "cat > obligations-map.txt <<'EOF'\nData regulator | personal-data breach | legal deadline | legal owner\nEnterprise customers | contract clause | contract deadline | account lead\nInsurer | incident notice | policy deadline | finance/legal\nLaw enforcement | crime suspected | counsel decision | legal\nAffected users | confirmed impact | with protection steps | comms lead\nNOTE: draft only - requires real legal review for our jurisdiction\nEOF\ncat obligations-map.txt",
          explanation: {
            ar: "خريطة التزامات مسودة بملاك ومواعيد ومراجعة قانونية لازمة.",
            en: "Draft obligations map with owners, deadlines, required legal review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تواصل بجمهور ورسالة وإيقاع وقناة رسمية واحدة لكل فئة.",
      "تحديث بحقائق ومجهولات معلنة وفعل وموعد تالٍ.",
      "لا تطمين مطلق قبل اكتمال بحث النطاق أبدًا.",
      "التزامات إخطار خريطة معدة قانونيًا قبل الحادثة.",
      "قرار فدية حوكمة قيادة بمشورة مختصة وبدائل استعادة مختبرة.",
    ],
    takeawaysEn: [
      "Communication by audience, message, cadence, one official channel per group.",
      "Update with facts, declared unknowns, action, next time.",
      "Never absolute reassurance before scope search completes.",
      "Notification obligations are a legally built map before the incident.",
      "Ransomware decision is leadership governance with specialist counsel and tested recovery.",
    ],
    glossary: [
      {
        term: "تواصل الحوادث (Incident communications)",
        definition: {
          ar: "رسائل منضبطة بجمهور وإيقاع وقناة رسمية أثناء حادثة.",
          en: "Disciplined messages by audience, cadence, official channel during an incident.",
        },
      },
      {
        term: "التزام الإخطار (Notification obligation)",
        definition: {
          ar: "واجب قانوني أو تعاقدي بإبلاغ جهة بموعد ومحتوى محددين.",
          en: "Legal/contractual duty to notify a party by defined deadline/content.",
        },
      },
      {
        term: "حوكمة الفدية (Ransomware governance)",
        definition: {
          ar: "عملية قرار قيادية بمشورة مختصة وبدائل استعادة معلنة.",
          en: "Leadership decision process with specialist counsel and declared recovery alternatives.",
        },
      },
      {
        term: "المتحدث الرسمي (Spokesperson)",
        definition: {
          ar: "صوت معين واحد لرسائل الحادثة الخارجية المتسقة.",
          en: "One designated voice for consistent external incident messages.",
        },
      },
      {
        term: "المجهول المعلن (Declared unknown)",
        definition: {
          ar: "ما لا يعرف بعد ويقال صراحة حماية للمصداقية.",
          en: "What is not yet known, stated explicitly to protect credibility.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# اكتمال هيكل تحديث (اصطناعي)\nupdate = {"facts": True, "unknowns": True, "actions": True,\n          "next_update_time": True, "absolute_reassurance": False}\nprint("ready:", all([update["facts"], update["unknowns"],\n                     update["actions"], update["next_update_time"]])\n      and not update["absolute_reassurance"])',
    quiz: [
      {
        questionAr:
          "بحث نطاق حادثة لم يكتمل وضغط لتطمين عملاء مطلقًا. الصياغة المهنية؟",
        questionEn:
          "Scope search incomplete and pressure for absolute customer reassurance. Professional wording?",
        optionsAr: [
          "حقائق مؤكدة ومجهولات معلنة وخطوات حماية وموعد تحديث تالٍ",
          "لا بيانات تأثرت حتمًا، اطمئنوا تمامًا",
          "لا تعليق أبدًا حتى نهاية التحقيق بعد أشهر",
          "تفاصيل تقنية كاملة عن ثغراتنا الحالية",
        ],
        optionsEn: [
          "Confirmed facts, declared unknowns, protection steps, next update time",
          "Certainly no data affected, be fully reassured",
          "No comment ever until investigation ends months later",
          "Full technical details of current weaknesses",
        ],
        answer: 0,
        explanationAr: "صدق المجهول يحمي مصداقية كل تحديث لاحق.",
        explanationEn:
          "Honest unknowns protect every later update's credibility.",
      },
      {
        questionAr: "موعد إخطار تنظيمي يقترب والتحقيق لم يكتمل. التصرف؟",
        questionEn:
          "Regulatory notification deadline approaches, investigation incomplete. Action?",
        optionsAr: [
          "تأخير حتى اكتمال كل شيء مهما فات الموعد",
          "إخطار بموعد قانوني بمحتوى معروف ومجهولات معلنة بمشورة قانونية",
          "إخفاء الحادثة عن الجهة نهائيًا",
          "إخطار بوعود مطلقة لا تعرفها",
        ],
        optionsEn: [
          "Delay until everything completes however late",
          "Notify by legal deadline with known content and declared unknowns, with legal counsel",
          "Hide incident from regulator entirely",
          "Notify with absolute promises you do not know",
        ],
        answer: 1,
        explanationAr: "مواعيد قانونية لا تنتظر اكتمال التحقيق.",
        explanationEn:
          "Legal deadlines do not wait for investigation completion.",
      },
      {
        questionAr: "قرار فدية بعدّاد تنازلي 48 ساعة. صاحب القرار السليم؟",
        questionEn:
          "Ransomware decision with 48-hour countdown. Proper decision owner?",
        optionsAr: [
          "محلل مناوب وحيد تحت الضغط",
          "أول موظف يقرأ رسالة الابتزاز",
          "قيادة عليا بمشورة قانونية وتأمينية وبدائل استعادة معلنة",
          "تصويت فريق كامل بلا مشورة",
        ],
        optionsEn: [
          "Lone shift analyst under pressure",
          "First employee reading the extortion note",
          "Senior leadership with legal/insurance counsel and declared recovery alternatives",
          "Whole-team vote without counsel",
        ],
        answer: 2,
        explanationAr: "حوكمة لا ارتجال ذعر تحت عد مهاجم.",
        explanationEn:
          "Governance, not panic improvisation under attacker countdown.",
      },
      {
        questionAr:
          "رسائل حادثة متناقضة من ثلاثة مديرين لقنوات مختلفة. العلاج التنظيمي؟",
        questionEn:
          "Contradictory incident messages from three managers on different channels. Organizational cure?",
        optionsAr: [
          "منع كل تواصل نهائيًا",
          "ترك كل مدير يخاطب جمهوره بحرية",
          "حذف الرسائل القديمة فقط",
          "قناة رسمية واحدة ومتحدث معين وأسئلة معتمدة موثقة",
        ],
        optionsEn: [
          "Ban all communication entirely",
          "Let each manager address audiences freely",
          "Only delete old messages",
          "One official channel, designated spokesperson, documented approved Q&A",
        ],
        answer: 3,
        explanationAr: "اتساق الرسالة رأس مال ثقة لا يعوض.",
        explanationEn: "Message consistency is irreplaceable trust capital.",
      },
    ],
  },
  {
    slug: "playbooks-tabletop-exercises",
    titleAr:
      "أدلة الاستجابة وتمارين المحاكاة (Playbooks & Tabletop Exercises): إجراءات جاهزة قبل الأزمة",
    titleEn:
      "Response playbooks and tabletop exercises: procedures ready before crisis",
    summaryAr:
      "دليل الاستجابة (Playbook) يحول خبرة فريق إلى خطوات قابلة للتنفيذ بمناوب جديد في الثالثة فجرًا، وتمرين المحاكاة (Tabletop Exercise) يختبر الخطة والصلاحيات والتواصل بلا حادثة حقيقية. هذا الدرس يبني أدلة عملية ويشغل تمرينًا يكشف فجوات قبل أن يكشفها مهاجم.",
    summaryEn:
      "A response playbook turns team experience into executable steps for a new shift analyst at 3 a.m., and a tabletop exercise tests plan, authorities, and communication without a real incident. This lesson builds practical playbooks and runs an exercise revealing gaps before an attacker does.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "مراحل استجابة وصلاحيات وسجل قرارات.",
      "حوادث هوية وجهاز وتصيد وسحابة كسيناريوهات.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Response phases, authorities, and decision log.",
      "Identity, endpoint, phishing, and cloud incidents as scenarios.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "كتابة دليل استجابة بخطوات وصلاحيات ومعايير تصعيد وإغلاق.",
      "التمييز بين دليل (Playbook) وخطة عامة وإجراء تشغيل قياسي.",
      "تصميم تمرين محاكاة بأهداف وحقنات متدرجة ومقيمين.",
      "قياس تمرين بزمن قرار وفجوات صلاحيات وتواصل لا بانطباع.",
      "تحويل نتائج تمرين لتحسينات مالكة ومواعيد وتحديث أدلة.",
    ],
    objectivesEn: [
      "Write a playbook with steps, authorities, escalation and closure criteria.",
      "Distinguish playbook, general plan, and standard operating procedure.",
      "Design a tabletop exercise with objectives, graduated injects, and evaluators.",
      "Measure an exercise by decision time, authority and communication gaps, not impression.",
      "Turn exercise results into owned improvements, dates, and playbook updates.",
    ],
    explanationAr: [
      "دليل الاستجابة (Playbook) وثيقة تنفيذ لسيناريو محدد: مشغّل يبدأ الدليل، خطوات مرتبة بأدوات وصلاحيات، قرارات متفرعة بمعايير، تصعيد بحدود، وتوثيق وإغلاق بمعايير قبول. دليل جيد يجيب مناوبًا جديدًا في الثالثة فجرًا دون إيقاظ خبير لكل خطوة، ويترك الحكم البشري للفروع غير المتوقعة لا للأساسيات المنسية.",
      "تمرين المحاكاة (Tabletop) اجتماع سيناريو متدرج: ميسّر يقدم حقنات (Injects) متصاعدة، فريق يقرر بصوت عالٍ بأدوار حقيقية وصلاحيات فعلية، ومقيمون يوثقون فجوات قرار وتواصل وصلاحيات. لا أنظمة تلمس ولا بيانات تخاطر؛ الفشل في تمرين هدية رخيصة مقارنة بفشل في حادثة.",
      "أدلة وتمرينات بلا تحديث تتحول لمسرح امتثال: كل حادثة حقيقية وتمرين يحدثان الدليل، وكل تبدل أداة أو صلاحية يراجع خطواته. دليل بتاريخ مراجعة ومالك ونسخة أخيرة معروفة وثيقة حية؛ دليل منسي في مجلد مشترك زينة تدقيق.",
    ],
    explanationEn: [
      "A playbook is an execution document for a specific scenario: a trigger starting it, ordered steps with tools and authorities, branching decisions with criteria, escalation limits, and documentation/closure with acceptance criteria. A good playbook answers a new shift analyst at 3 a.m. without waking an expert per step, leaving human judgment for unexpected branches, not forgotten basics.",
      "A tabletop exercise is a graduated scenario meeting: a facilitator presents escalating injects, the team decides aloud in real roles with actual authorities, and evaluators document decision, communication, and authority gaps. No systems touched, no data risked; failure in an exercise is a cheap gift compared with failure in an incident.",
      "Playbooks and exercises without updating become compliance theater: every real incident and exercise updates the playbook, every tool or authority change reviews its steps. A playbook with review date, owner, and known latest version is a living document; a forgotten playbook in a shared folder is audit decoration.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح دليل استجابة عملي",
          en: "Anatomy of a practical playbook",
        },
        paragraphs: {
          ar: [
            "أقسام دليل ناضج: هدف ونطاق، مشغّل بدء، أدوار وصلاحيات، خطوات احتواء وتحقيق واستئصال وتعافٍ، قرارات متفرعة، تواصل داخلي وخارجي، توثيق وإغلاق بمعايير، ومراجع أدوات وروابط. طوله بقدر التنفيذ لا بقدر إبهار مدقق؛ خطوات قصيرة مرقمة بلغة فعل أمر.",
            "اختبر الدليل بمناوب جديد يقرأه وحده في تمرين؛ كل سؤال يضطر لسؤاله فجوة دليل تصلح قبل حادثة حقيقية.",
          ],
          en: [
            "Mature playbook sections: purpose and scope, start trigger, roles and authorities, containment/investigation/eradication/recovery steps, branching decisions, internal/external communication, documentation and closure criteria, tool references and links. Its length serves execution, not auditor impression; short numbered steps in imperative language.",
            "Test the playbook with a new analyst reading it alone in an exercise; every question they must ask is a playbook gap fixed before a real incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > playbook-skeleton.txt <<'EOF'\nTrigger: confirmed account compromise signal\nRoles: analyst (contain), lead (escalate), comms (notify)\nSteps: 1 revoke sessions 2 reset w/ proofing 3 check persistence\n       4 scope services 5 monitor 7d\nEscalate if: admin account OR data export OR second account\nClose when: criteria met + decision log complete\nOwner/review: SOC lead, quarterly\nEOF\ncat playbook-skeleton.txt",
          explanation: {
            ar: "هيكل دليل بمشغّل وخطوات وتصعيد وإغلاق ومالك مراجعة.",
            en: "Playbook skeleton with trigger, steps, escalation, closure, review owner.",
          },
          expectedOutput: "Trigger: confirmed account compromise signal",
        },
        table: {
          title: {
            ar: "قرار: وثيقة أم تمرين أم أتمتة؟",
            en: "Decision: document, exercise, or automation?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال"],
            en: ["Need", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "خطوات سيناريو متكرر",
                "دليل استجابة (Playbook)",
                "اختراق حساب: جلسات وثبات ونطاق",
              ],
              cellsEn: [
                "Repeated scenario steps",
                "Playbook",
                "Account compromise: sessions, persistence, scope",
              ],
            },
            {
              cellsAr: [
                "اختبار صلاحيات وتواصل فريق",
                "تمرين محاكاة (Tabletop)",
                "فدية ليلية بقرارات قيادة وقانون",
              ],
              cellsEn: [
                "Test team authorities/communication",
                "Tabletop exercise",
                "Night ransomware with leadership/legal decisions",
              ],
            },
            {
              cellsAr: [
                "خطوة آمنة متكررة ناضجة",
                "أتمتة SOAR بحدود موافقة",
                "إثراء تنبيه وفتح تذكرة وربط قضية",
              ],
              cellsEn: [
                "Mature safe repetitive step",
                "SOAR automation with approval limits",
                "Enrich alert, open ticket, link case",
              ],
            },
            {
              cellsAr: [
                "اتجاه عام ومسؤوليات عليا",
                "خطة استجابة عامة (Plan)",
                "أدوار وصلاحيات والتزامات إخطار",
              ],
              cellsEn: [
                "General direction and top responsibilities",
                "General response plan",
                "Roles, authorities, notification duties",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دليل لا يستطيع مناوب جديد تنفيذه وحده ناقص",
            en: "Note: a playbook a new analyst cannot execute alone is incomplete",
          },
          body: {
            ar: "اختبره بقراءة غريبة قبل أن تختبره حادثة حقيقية.",
            en: "Test it with a stranger's reading before a real incident tests it.",
          },
        },
      },
      {
        title: {
          ar: "تصميم تمرين محاكاة بحقنات متدرجة",
          en: "Designing a tabletop with graduated injects",
        },
        paragraphs: {
          ar: [
            "ابدأ بهدف قياس واحد أو اثنين: زمن قرار عزل، وضوح صلاحية إخطار، أو تنسيق قانوني وتقني. سيناريو يبدأ صغيرًا ويتصاعد بحقنات: تنبيه، تأكيد نطاق أوسع، سؤال عميل، موعد تنظيمي، تسريب إعلامي. كل حقنة تجبر قرارًا بصلاحية حقيقية وتوثق فجوة إن تعثر.",
            "ميسّر محايد ومقيمون لا مشاركون في القرار؛ خلط الأدوار يحول التمرين لدفاع عن النفس لا اكتشاف فجوات. وبيئة بلا لوم صريحة من أول دقيقة.",
          ],
          en: [
            "Start with one or two measurement objectives: isolation decision time, notification authority clarity, or legal-technical coordination. Scenario starts small and escalates with injects: alert, wider scope confirmation, customer question, regulatory deadline, media leak. Each inject forces a decision with real authority and documents a gap if it stumbles.",
            "Neutral facilitator and evaluators not participating in decisions; mixing roles turns exercise into self-defense, not gap discovery. Explicit no-blame environment from minute one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خط زمني حقن طاولة (تمرين اصطناعي)\ninjects = [("00:00", "phishing report, 1 mailbox"),\n           ("00:20", "campaign in 214 mailboxes, 2 submitters"),\n           ("00:45", "customer asks: was our data taken?"),\n           ("01:10", "regulator deadline in 24h, scope incomplete"),\n           ("01:30", "media inquiry with partial leaked facts")]\nfor time, inject in injects:\n    print(time, inject)',
          explanation: {
            ar: "حقنات متدرجة تجبر قرارات صلاحيات وتواصل وقانون معًا.",
            en: "Graduated injects forcing authority, communication, and legal decisions together.",
          },
          expectedOutput: "00:00 phishing report, 1 mailbox\n00:20 campaign in 214 mailboxes, 2 submitters\n00:45 customer asks: was our data taken?\n01:10 regulator deadline in 24h, scope incomplete\n01:30 media inquiry with partial leaked facts",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حقنة واحدة لكل قرار تريد قياسه",
            en: "Tip: one inject per decision you want to measure",
          },
          body: {
            ar: "تمرين يحاول قياس كل شيء يقيس لا شيء بدقة.",
            en: "An exercise trying to measure everything measures nothing precisely.",
          },
        },
      },
      {
        title: {
          ar: "قياس تمرين وتحويله لتحسين",
          en: "Measuring an exercise and converting to improvement",
        },
        paragraphs: {
          ar: [
            "قِس: زمن أول قرار احتواء، زمن إعلان خطورة، وضوح صلاحيات عند كل حقنة، اتساق رسائل، وعدد أسئلة بلا مالك. تقرير تمرين بفجوات مصنفة وتحسينات بمالك وموعد وتحديث أدلة محدد، يتابع حتى إنجاز في اجتماع منتظم.",
            "تمرين ناجح ليس تمرينًا بلا أخطاء بل تمرينًا كشف أخطاء رخيصة وعالجها. تمرين مثالي دائمًا سيناريو سهل أو فريق يمثل لا يقرر.",
          ],
          en: [
            "Measure: time to first containment decision, time to severity declaration, authority clarity per inject, message consistency, and ownerless questions count. Exercise report with classified gaps and owned, dated improvements and specific playbook updates, tracked to completion in regular meetings.",
            "A successful exercise is not error-free but one revealing cheap errors and fixing them. An always-perfect exercise is an easy scenario or a team performing, not deciding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بطاقة نتيجة تمرين (اصطناعية)\nmetrics = {"containment decision (min)": 18, "severity declared (min)": 25,\n           "ownerless questions": 4, "message inconsistencies": 2}\nfor name, value in metrics.items():\n    print(f"{name:34s} {value}")',
          explanation: {
            ar: "بطاقة قياس تمرين بأزمنة قرار وفجوات معدودة لا انطباعات.",
            en: "Exercise scorecard with decision times and counted gaps, not impressions.",
          },
          expectedOutput: "containment decision (min)         18\nseverity declared (min)            25\nownerless questions                4\nmessage inconsistencies            2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تمرين لوم يقتل صدق التمرين التالي",
            en: "Warning: a blame exercise kills the next exercise's honesty",
          },
          body: {
            ar: "فجوات بلا لوم أشخاص وتحسينات بمالك نظام.",
            en: "Gaps without blaming people; improvements owned by the system.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دليل طويل مبهر لا ينفذ في الثالثة فجرًا",
          en: "Mistake: long impressive playbook unexecutable at 3 a.m.",
        },
        body: {
          ar: "خطوات قصيرة مرقمة بلغة فعل وصلاحيات واضحة.",
          en: "Short numbered imperative steps with clear authorities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمرين بلا أهداف قياس ومقيمين",
          en: "Mistake: exercise without measurement objectives and evaluators",
        },
        body: {
          ar: "انطباع جميل وفجوات غير موثقة لا تحسن نظامًا.",
          en: "Nice impression and undocumented gaps improve no system.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أدلة وتمرينات لا تحدث بعد حادثة أو تبدل أداة",
          en: "Mistake: playbooks/exercises not updated after incident or tool change",
        },
        body: {
          ar: "وثيقة حية بمالك ومراجعة أو زينة تدقيق منسية.",
          en: "Living document with owner and review, or forgotten audit decoration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دليل استجابة تصيد مصغر",
          en: "Exercise: mini phishing playbook",
        },
        prompt: {
          ar: "اكتب دليلًا مصغرًا لحملة تصيد: مشغّل، أدوار وصلاحيات، خمس خطوات مرتبة، شرطا تصعيد، معيارا إغلاق، ومالك مراجعة وتاريخها.",
          en: "Write a mini playbook for a phishing campaign: trigger, roles and authorities, five ordered steps, two escalation conditions, two closure criteria, review owner and date.",
        },
        requirements: {
          ar: [
            "خطوات فعل أمر قابلة لتنفيذ مناوب جديد وحده.",
            "تصعيد وإغلاق بمعايير لا عبارات عامة.",
          ],
          en: [
            "Imperative steps executable by a new analyst alone.",
            "Escalation and closure by criteria, not general phrases.",
          ],
        },
        hint: {
          ar: "حفظ عينة وبحث حملة وتطهير واحتواء فئات وتواصل قلب الدليل.",
          en: "Preserve sample, campaign search, purge, category containment, communication are the core.",
        },
        solution: {
          language: "bash",
          code: "cat > phishing-playbook.txt <<'EOF'\nTrigger: reported phish OR gateway campaign alert\nRoles: analyst (search/purge), lead (escalate), comms (notify)\n1 preserve original+headers 2 gateway search all mailboxes\n3 purge + block indicators w/ expiry 4 contain by action category\n5 reporter feedback + all-staff note if wide\nEscalate: credential submitters OR attachment run OR exec targeted\nClose: purge verified + categories contained + log complete\nOwner: SOC lead, review quarterly / after each campaign\nEOF\ncat phishing-playbook.txt",
          explanation: {
            ar: "دليل مصغر كامل بمشغّل وخطوات وتصعيد وإغلاق ومراجعة.",
            en: "Complete mini playbook with trigger, steps, escalation, closure, review.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصميم تمرين محاكاة فدية",
          en: "Exercise: design a ransomware tabletop",
        },
        prompt: {
          ar: "صمم تمرين محاكاة فدية ليلي: هدفا قياس، خمس حقنات متدرجة بزمن، أدوار مشاركة ومقيمين، ومقاييس نجاح وفجوات متوقعة تبحث عنها.",
          en: "Design a night ransomware tabletop: two measurement objectives, five timed graduated injects, participating roles and evaluators, success metrics and expected gaps you hunt.",
        },
        requirements: {
          ar: [
            "حقنات تجبر قرارات صلاحيات وتواصل وقانون.",
            "مقاييس عددية لا انطباعية فقط.",
          ],
          en: [
            "Injects forcing authority, communication, legal decisions.",
            "Numeric metrics, not only impressionistic.",
          ],
        },
        hint: {
          ar: "نسخ مختبرة وموعد تنظيمي وسؤال عميل وإعلام حقنات كلاسيكية.",
          en: "Tested backups, regulatory deadline, customer and media questions are classic injects.",
        },
        solution: {
          language: "bash",
          code: "cat > tabletop.txt <<'EOF'\nObjectives: isolation decision time; notification authority clarity\n00:00 encryption alert, file server, night shift\n00:20 scope: 3 servers, backups status unknown\n00:45 customer data question + insurer notice duty\n01:10 regulator deadline 24h, scope incomplete\n01:30 media inquiry, partial facts leaked\nRoles: commander, tech, legal, comms, business; 2 evaluators\nMetrics: decision times, ownerless questions, message consistency\nEOF\ncat tabletop.txt",
          explanation: {
            ar: "تمرين بأهداف وحقنات وأدوار ومقاييس عددية.",
            en: "Exercise with objectives, injects, roles, numeric metrics.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دليل استجابة خطوات تنفيذ لسيناريو بصلاحيات ومعايير إغلاق.",
      "تمرين محاكاة يختبر قرارات وصلاحيات وتواصل بلا مخاطرة أنظمة.",
      "حقنات متدرجة وأهداف قياس ومقيمون محايدون وبلا لوم.",
      "تمرين ناجح يكشف أخطاء رخيصة ويعالجها بمالك وموعد.",
      "أدلة حية تحدث بعد كل حادثة وتمرين وتبدل أداة.",
    ],
    takeawaysEn: [
      "A playbook is scenario execution steps with authorities and closure criteria.",
      "Tabletop tests decisions, authorities, communication without system risk.",
      "Graduated injects, measurement objectives, neutral evaluators, no blame.",
      "Successful exercise reveals cheap errors and fixes them owned and dated.",
      "Living playbooks updated after every incident, exercise, tool change.",
    ],
    glossary: [
      {
        term: "دليل الاستجابة (Playbook)",
        definition: {
          ar: "خطوات تنفيذ سيناريو محدد بصلاحيات ومعايير إغلاق.",
          en: "Execution steps for a specific scenario with authorities and closure criteria.",
        },
      },
      {
        term: "تمرين المحاكاة (Tabletop exercise)",
        definition: {
          ar: "اجتماع سيناريو متدرج لاختبار قرارات بلا أنظمة حقيقية.",
          en: "Graduated scenario meeting testing decisions without real systems.",
        },
      },
      {
        term: "الحقنة (Inject)",
        definition: {
          ar: "حدث سيناريو جديد يجبر قرارًا أثناء تمرين.",
          en: "New scenario event forcing a decision during an exercise.",
        },
      },
      {
        term: "الميسّر (Facilitator)",
        definition: {
          ar: "قائد تمرين محايد يقدم حقنات ويدير إيقاعًا.",
          en: "Neutral exercise leader presenting injects and managing cadence.",
        },
      },
      {
        term: "مشغّل البدء (Trigger)",
        definition: {
          ar: "شرط معلن يبدأ تنفيذ دليل استجابة محدد.",
          en: "Declared condition starting a specific playbook's execution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص طزاجة دليل (اصطناعي)\nplaybooks = [("account compromise", 20), ("phishing", 45),\n             ("ransomware", 200), ("cloud key leak", 90)]\nfor name, days_since_review in playbooks:\n    print(f"{name:20s} reviewed {days_since_review}d ago",\n          "STALE" if days_since_review > 120 else "ok")',
    quiz: [
      {
        questionAr:
          "مناوب جديد لا يستطيع تنفيذ دليل وحده ويضطر سؤال خبير كل خطوة. الحكم؟",
        questionEn:
          "A new analyst cannot execute a playbook alone, asking an expert each step. Verdict?",
        optionsAr: [
          "المناوب ضعيف ويعاقب",
          "الدليل ناقص ويصلح بتمرين قراءة غريبة قبل حادثة",
          "الدليل ممتاز لطوله",
          "احذف الدليل واعتمد ذاكرة الخبراء",
        ],
        optionsEn: [
          "Analyst is weak and punished",
          "Playbook incomplete; fix via stranger-reading exercise before an incident",
          "Playbook excellent for its length",
          "Delete playbook, rely on expert memory",
        ],
        answer: 1,
        explanationAr: "دليل ينفذ وحده في الثالثة فجرًا معيار جودته.",
        explanationEn:
          "Executable alone at 3 a.m. is the playbook quality standard.",
      },
      {
        questionAr: "تمرين محاكاة انتهى بلا أي خطأ أو فجوة. تفسير مرجح؟",
        questionEn:
          "A tabletop ended with zero errors or gaps. Likely interpretation?",
        optionsAr: [
          "نظام مثالي لا يحتاج تحسينًا أبدًا",
          "المقيمون ممتازون حتمًا",
          "سيناريو سهل أو فريق يمثل؛ تمرين ناجح يكشف أخطاء رخيصة",
          "ألغِ التمارين مستقبلًا",
        ],
        optionsEn: [
          "Perfect system needing no improvement ever",
          "Evaluators certainly excellent",
          "Easy scenario or performing team; successful exercise reveals cheap errors",
          "Cancel future exercises",
        ],
        answer: 2,
        explanationAr: "كشف فجوات رخيصة هدف التمرين لا الكمال المسرحي.",
        explanationEn:
          "Revealing cheap gaps is the exercise goal, not theatrical perfection.",
      },
      {
        questionAr: "ما يفرق دليل استجابة عن خطة عامة؟",
        questionEn: "What distinguishes a playbook from a general plan?",
        optionsAr: [
          "الدليل أطول دائمًا",
          "الخطة سرية والدليل علني دائمًا",
          "لا فرق بينهما",
          "دليل خطوات سيناريو محدد تنفيذية، خطة اتجاه ومسؤوليات عليا",
        ],
        optionsEn: [
          "Playbook always longer",
          "Plan always secret, playbook always public",
          "No difference",
          "Playbook is specific-scenario execution steps; plan is direction and top responsibilities",
        ],
        answer: 3,
        explanationAr: "تنفيذ محدد مقابل اتجاه عام.",
        explanationEn: "Specific execution versus general direction.",
      },
      {
        questionAr: "بعد تمرين كشف فجوة صلاحية إخطار. الخطوة التي تغلق الحلقة؟",
        questionEn:
          "Exercise revealed a notification-authority gap. Loop-closing step?",
        optionsAr: [
          "تحسين بمالك وموعد وتحديث دليل يتابع حتى إنجاز",
          "تقرير يحفظ بلا متابعة",
          "لوم من تعثر في التمرين",
          "تمرين آخر فورًا بنفس الفجوة",
        ],
        optionsEn: [
          "Owned, dated improvement and playbook update tracked to completion",
          "Report filed without follow-up",
          "Blaming who stumbled in exercise",
          "Another exercise immediately with same gap",
        ],
        answer: 0,
        explanationAr: "فجوة بلا مالك وموعد تتكرر في حادثة حقيقية.",
        explanationEn:
          "A gap without owner and date recurs in a real incident.",
      },
    ],
  },
];
