import type { CourseLesson } from "@/data/course-types";

export const softwareEngineeringUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "requirements-engineering",
    titleAr:
      "هندسة المتطلبات: وظيفية وغير وظيفية واستنباط الحاجة الحقيقية (Requirements engineering)",
    titleEn:
      "Requirements engineering: functional, non-functional, and eliciting the real need",
    summaryAr:
      "أغلى أخطاء البرمجيات تُزرع هنا: بناء نظام صحيح لمتطلب خاطئ. ستتعلم الفرق بين متطلبات وظيفية وغير وظيفية، وتقنيات الاستنباط من مقابلات وملاحظة ونماذج، وأصحاب المصلحة وصراعاتهم، وكيف تحوّل رغبات غامضة إلى متطلبات قابلة للاختبار والقياس.",
    summaryEn:
      "The costliest software mistakes are planted here: building a correct system for a wrong requirement. You will learn functional versus non-functional requirements, elicitation techniques from interviews to observation and prototypes, stakeholders and their conflicts, and how to turn vague wishes into testable, measurable requirements.",
    duration: "60 دقيقة",
    source:
      "https://www.computer.org/education/bodies-of-knowledge/software-engineering",
    prerequisitesAr: [
      "دورة الحياة ونماذج العمليات من الدرسين السابقين.",
      "قدرة على الاستماع وطرح أسئلة؛ مهارة تُبنى هنا.",
      "لا خبرة تحليل أعمال سابقة مطلوبة.",
    ],
    prerequisitesEn: [
      "Lifecycle and process models from the previous lessons.",
      "Ability to listen and ask questions; a skill built here.",
      "No prior business analysis experience required.",
    ],
    objectivesAr: [
      "التمييز بين متطلب وظيفي وغير وظيفي وقيود.",
      "تحديد أصحاب المصلحة ومصالحهم المتعارضة.",
      "تطبيق تقنيات استنباط: مقابلة وملاحظة وورشة ونموذج.",
      "صياغة متطلب قابل للاختبار بمعيار قياس واضح.",
      "اكتشاف متطلبات ضمنية لا يقولها المستخدم صراحة.",
    ],
    objectivesEn: [
      "Distinguish functional requirements, non-functional requirements, and constraints.",
      "Identify stakeholders and their conflicting interests.",
      "Apply elicitation techniques: interview, observation, workshop, prototype.",
      "Write a testable requirement with a clear measurement criterion.",
      "Discover implicit requirements users never state explicitly.",
    ],
    explanationAr: [
      "المتطلب (Requirement) شرط أو قدرة يحتاجها مستخدم أو نظام لتحقيق هدف. الوظيفي (Functional) يصف ماذا يفعل النظام: «يستطيع الطالب تسجيل مقرر». غير الوظيفي (Non-Functional) يصف كيف يؤدي: سرعة وأمن وموثوقية وإتاحة وقابلية استخدام. القيود (Constraints) حدود مفروضة: ميزانية أو تقنية أو قانون. إهمال غير الوظيفية سبب كلاسيكي لنظام «يعمل» ويرفضه الجميع لبطئه أو خطره.",
      "أصحاب المصلحة (Stakeholders) كل من يتأثر بالنظام: مستخدمون ومدراء ومشغلون ومنظمون وفرق دعم وحتى مهاجمون محتملون. مصالحهم تتعارض: الإدارة تريد تقارير مراقبة، والموظفون يريدون خصوصية وسهولة. هندسة المتطلبات لا تخفي التعارض؛ تظهره مبكرًا وتفاوض أولويات صريحة بدل اكتشافه بعد الإطلاق غضبًا.",
      "الاستنباط (Elicitation) استخراج الحاجة الحقيقية لا الطلب السطحي: مقابلات بأسئلة مفتوحة، ملاحظة العمل الفعلي لا الموصوف، ورش جمع، تحليل وثائق وأنظمة قائمة، ونماذج أولية تستفز ردود فعل صادقة. المستخدم يطلب «زرًا أسرع» وحاجته الحقيقية تقرير شهري يأخذ يومًا؛ اسأل «لماذا» خمس مرات قبل «ماذا».",
      "المتطلب الجيد واضح وقابل للاختبار وذو أولوية ومتتبع لمصدره. «النظام سريع» أمنية؛ «تظهر نتائج البحث خلال ثانيتين عند 95% من الطلبات بحمل ألف مستخدم متزامن» متطلب يقاس ويختبر ويُحاسب عليه. كل متطلب بلا معيار قبول سيصبح خلافًا عند التسليم حول معنى «انتهينا».",
    ],
    explanationEn: [
      "A requirement is a condition or capability a user or system needs to achieve a goal. Functional describes what the system does: a student can register for a course. Non-functional describes how well: speed, security, reliability, availability, usability. Constraints are imposed limits: budget, technology, or law. Neglecting non-functional requirements classically yields a system that works yet everyone rejects for slowness or danger.",
      "Stakeholders are everyone affected by the system: users, managers, operators, regulators, support teams, even potential attackers. Their interests conflict: management wants monitoring reports, employees want privacy and ease. Requirements engineering does not hide conflict; it surfaces it early and negotiates explicit priorities instead of discovering it as anger after launch.",
      "Elicitation extracts the real need, not the surface request: open-question interviews, observing actual work not described work, group workshops, analyzing documents and existing systems, and prototypes provoking honest reactions. A user asks for a faster button while the real need is a monthly report taking a day; ask why five times before what.",
      "A good requirement is clear, testable, prioritized, and traceable to its source. The system is fast is a wish; search results appear within two seconds for 95% of requests at a thousand concurrent users is a requirement that can be measured, tested, and held to account. Every requirement without an acceptance criterion becomes a delivery dispute over what done means.",
    ],
    sections: [
      {
        title: {
          ar: "وظيفي وغير وظيفي وقيود بأمثلة (Functional, non-functional, constraints)",
          en: "Functional, non-functional, and constraints with examples",
        },
        paragraphs: {
          ar: [
            "صنّف كل جملة: «يدفع العميل ببطاقة» وظيفي، «يكتمل الدفع خلال ثلاث ثوانٍ» غير وظيفي أداء، «تشفير بيانات البطاقة وفق PCI DSS» غير وظيفي أمن وقيد تنظيمي، «الإطلاق قبل موسم التسوق» قيد زمني. التصنيف ليس أكاديميًا؛ كل نوع يُختبر ويُصمم له بطريقة مختلفة.",
            "غير الوظيفية تُسمى خصائص جودة وتحتاج أرقامًا: إتاحة 99.9% تعني توقفًا مسموحًا نحو 8.8 ساعة سنويًا، و99.99% نحو 52 دقيقة بكلفة أعلى بكثير. رقم بلا سياق كلفة وعد خطير؛ فاوض الرقم بثمنه.",
          ],
          en: [
            "Classify each sentence: customer pays by card is functional; payment completes within three seconds is non-functional performance; card data encrypted per PCI DSS is non-functional security and a regulatory constraint; launch before shopping season is a time constraint. Classification is not academic; each type is tested and designed for differently.",
            "Non-functional requirements are quality attributes needing numbers: 99.9% availability allows about 8.8 hours downtime yearly; 99.99% about 52 minutes at far higher cost. A number without cost context is a dangerous promise; negotiate the number with its price.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'reqs = [\n    ("customer pays by card", "functional"),\n    ("payment < 3s at peak", "non-functional: performance"),\n    ("card data per PCI DSS", "non-functional: security + constraint"),\n    ("launch before shopping season", "constraint: time"),\n]\nfor text, kind in reqs:\n    print(f"{text:34s} {kind}")\nfor pct in (99.9, 99.99):\n    print(pct, "% availability =", round(365*24*(100-pct)/100, 2), "hours/year down")',
          explanation: {
            ar: "تصنيف متطلبات وحساب توقف مسموح للإتاحة.",
            en: "Classifying requirements and computing allowed downtime for availability.",
          },
          expectedOutput:
            "customer pays by card              functional\npayment < 3s at peak               non-functional: performance\ncard data per PCI DSS              non-functional: security + constraint\nlaunch before shopping season      constraint: time\n99.9 % availability = 8.76 hours/year down\n99.99 % availability = 0.88 hours/year down",
        },
        table: {
          title: {
            ar: "قرار: أي تقنية استنباط؟ (Decision: which elicitation technique?)",
            en: "Decision: which elicitation technique?",
          },
          headers: {
            ar: ["الموقف", "التقنية", "لماذا"],
            en: ["Situation", "Technique", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حاجة غامضة ومستخدمون متاحون",
                "مقابلات مفتوحة",
                "قصص آخر مرة تكشف الألم الحقيقي",
              ],
              cellsEn: [
                "Vague need, users available",
                "Open interviews",
                "Last-time stories reveal real pain",
              ],
            },
            {
              cellsAr: [
                "عمل يومي معقد بخطوات ضمنية",
                "ملاحظة ميدانية",
                "ترى ما لا يُقال في المقابلات",
              ],
              cellsEn: [
                "Complex daily work with implicit steps",
                "Field observation",
                "You see what interviews never say",
              ],
            },
            {
              cellsAr: [
                "أصحاب مصلحة متعارضون",
                "ورشة أولويات",
                "تعارض ظاهر وتفاوض موثق",
              ],
              cellsEn: [
                "Conflicting stakeholders",
                "Priority workshop",
                "Visible conflict, documented negotiation",
              ],
            },
            {
              cellsAr: [
                "واجهة جديدة غير مألوفة",
                "نموذج أولي ورقي",
                "رد فعل صادق على شيء ملموس",
              ],
              cellsEn: [
                "Unfamiliar new interface",
                "Paper prototype",
                "Honest reaction to something concrete",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سريع وآمن وسهل ليست متطلبات",
            en: "Warning: fast, secure, easy are not requirements",
          },
          body: {
            ar: "صفات بلا أرقام ومعايير قبول خلافات مؤجلة؛ حوّلها لقياسات قابلة للاختبار.",
            en: "Adjectives without numbers and acceptance criteria are postponed disputes; turn them into testable measures.",
          },
        },
      },
      {
        title: {
          ar: "استنباط الحاجة: مقابلات وملاحظة ونماذج (Elicitation techniques)",
          en: "Eliciting need: interviews, observation, prototypes",
        },
        paragraphs: {
          ar: [
            "المقابلة الجيدة أسئلة مفتوحة عن آخر مرة حدثت المشكلة، لا استبيان نعم/لا عن حل مقترح. الملاحظة تكشف خطوات لا يذكرها المستخدم لأنها «بديهية» عنده: جدول إكسل جانبي، مكالمة تأكيد، ختم ورقي. هذه الضمنيات إن غابت عن النظام الجديد رفضه المستخدم ولو كان أجمل.",
            "النموذج الأولي أداة استنباط قبل أن يكون أداة تصميم: شاشات ورقية أمام مستخدم حقيقي تستخرج «لا، نحتاج أيضًا...» في دقائق، وهي جملة تكلف شهورًا إن ظهرت بعد البناء. صمم الاستنباط لاستفزاز الحقيقة مبكرًا ورخيصًا.",
          ],
          en: [
            "A good interview asks open questions about the last time the problem happened, not a yes/no survey about a proposed solution. Observation reveals steps users never mention because they are obvious to them: a side spreadsheet, a confirmation call, a paper stamp. If these implicits are absent from the new system, users reject it however beautiful.",
            "A prototype is an elicitation tool before a design tool: paper screens before a real user extract no, we also need... in minutes, a sentence costing months if it appears after construction. Design elicitation to provoke truth early and cheaply.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'techniques = {\n    "interview": "why and last-time stories",\n    "observation": "implicit steps users forget to mention",\n    "workshop": "conflicts surfaced and prioritized",\n    "prototype": "reactions to something concrete",\n    "document analysis": "rules hidden in forms and reports",\n}\nfor name, reveals in techniques.items():\n    print(f"{name:18s} reveals: {reveals}")',
          explanation: {
            ar: "تقنيات الاستنباط وما تكشفه كل تقنية.",
            en: "Elicitation techniques and what each reveals.",
          },
          expectedOutput:
            "interview          reveals: why and last-time stories\nobservation        reveals: implicit steps users forget to mention\nworkshop           reveals: conflicts surfaced and prioritized\nprototype          reveals: reactions to something concrete\ndocument analysis  reveals: rules hidden in forms and reports",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن آخر مرة لا عن الرأي",
            en: "Tip: ask about last time, not opinion",
          },
          body: {
            ar: "«احكِ آخر مرة أزعجك النظام» أصدق من «هل يعجبك هذا التصميم؟».",
            en: "Tell me the last time the system annoyed you is truer than do you like this design?",
          },
        },
      },
      {
        title: {
          ar: "أصحاب مصلحة متعارضون وأولويات (Stakeholders and priorities)",
          en: "Conflicting stakeholders and priorities",
        },
        paragraphs: {
          ar: [
            "ارسم خريطة أصحاب مصلحة بقوتهم واهتمامهم: من يقرر، من يستخدم، من يتضرر، من ينظم. أخطر غائب صاحب مصلحة صامت: فريق دعم سيتحمل الشكاوى، أو مستخدم ذو إعاقة تُنسى إتاحته، أو منظم يوقف الإطلاق. الغائب عن الاستنباط حاضر عند الفشل.",
            "الأولويات تفاوض صريح بمعايير: قيمة مستخدم، خطر تنظيمي، كلفة، اعتماديات. طريقة MoSCoW تصنف: يجب (Must)، ينبغي (Should)، يمكن (Could)، لن يكون الآن (Won't). «كل شيء Must» تعني لا أولويات، وأول تأخر سيختار عشوائيًا ما يُحذف.",
          ],
          en: [
            "Map stakeholders by power and interest: who decides, who uses, who is harmed, who regulates. The most dangerous absentee is a silent stakeholder: a support team bearing complaints, a disabled user whose accessibility is forgotten, or a regulator stopping launch. Absent from elicitation, present at failure.",
            "Priorities are explicit negotiation by criteria: user value, regulatory risk, cost, dependencies. MoSCoW classifies Must, Should, Could, Won't have now. Everything is Must means no priorities, and the first delay will randomly choose what gets cut.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'backlog = [("login", "Must"), ("search", "Must"),\n           ("dark mode", "Could"), ("export PDF", "Should"),\n           ("chatbot", "Won\'t now")]\nfor item, priority in backlog:\n    print(f"{priority:10s} {item}")\nprint("everything Must = no priorities at all")',
          explanation: {
            ar: "تصنيف أولويات MoSCoW لقائمة متطلبات.",
            en: "MoSCoW priority classification for a requirements list.",
          },
          expectedOutput:
            "Must       login\nMust       search\nCould      dark mode\nShould     export PDF\nWon't now  chatbot\neverything Must = no priorities at all",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التعارض المبكر نعمة",
            en: "Note: early conflict is a blessing",
          },
          body: {
            ar: "صراع أصحاب مصلحة في ورشة أرخص من صراعهم بعد إطلاق أمام عملاء.",
            en: "Stakeholder conflict in a workshop is cheaper than their conflict after launch before customers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سؤال المستخدم عن الحل لا المشكلة",
          en: "Mistake: asking users for the solution, not the problem",
        },
        body: {
          ar: "المستخدم خبير ألمه لا تصميمك؛ اسأل عن المشكلة وقيودها ودع الحل للتصميم.",
          en: "Users are experts on their pain, not your design; ask about the problem and constraints, leave solution to design.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متطلبات غير وظيفية لاحقًا",
          en: "Mistake: non-functional requirements later",
        },
        body: {
          ar: "أمن وأداء وإتاحة قرارات معمارية مبكرة؛ إضافتها لاحقًا إعادة بناء لا لمسة أخيرة.",
          en: "Security, performance, and availability are early architectural decisions; adding them later is a rebuild, not a final touch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء أولوية قصوى",
          en: "Mistake: everything is top priority",
        },
        body: {
          ar: "بلا ترتيب، أول ضغط زمني يحذف عشوائيًا وربما يحذف الأهم.",
          en: "Without ranking, first time pressure cuts randomly, perhaps cutting the most important.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حوّل أمنيات لمتطلبات (Exercise: wishes to requirements)",
          en: "Exercise: turn wishes into requirements",
        },
        prompt: {
          ar: "حوّل: «الموقع سريع»، «التطبيق آمن»، «سهل الاستخدام» إلى متطلبات قابلة للاختبار بأرقام ومعايير قبول.",
          en: "Convert the site is fast, the app is secure, easy to use into testable requirements with numbers and acceptance criteria.",
        },
        requirements: {
          ar: ["رقم وسياق قياس لكل متطلب.", "طريقة اختبار مذكورة لكل متطلب."],
          en: [
            "A number and measurement context per requirement.",
            "A stated test method per requirement.",
          ],
        },
        hint: {
          ar: "اسأل: كيف سنعرف عند التسليم أننا نجحنا؟",
          en: "Ask: how will we know at delivery that we succeeded?",
        },
        solution: {
          language: "python",
          code: 'reqs = [\n    "search results < 2s for 95% of requests at 1000 concurrent users",\n    "passwords hashed with Argon2id; login rate-limited to 5/min",\n    "new user completes first order in < 3 minutes without help (test: 8/10 users)",\n]\nfor r in reqs:\n    print("-", r)',
          explanation: {
            ar: "متطلبات بأرقام وسياق وطريقة تحقق.",
            en: "Requirements with numbers, context, and verification method.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة أصحاب مصلحة (Exercise: stakeholder map)",
          en: "Exercise: stakeholder map",
        },
        prompt: {
          ar: "لمنصة دروس عبر الإنترنت: حدد ستة أصحاب مصلحة، مصلحة كل منهم، وتعارضًا واحدًا محتملًا وكيف تفاوضه.",
          en: "For an online lessons platform: identify six stakeholders, each one's interest, and one likely conflict and how you negotiate it.",
        },
        requirements: {
          ar: [
            "ستة أصحاب مصلحة بمصلحة صريحة لكل منهم.",
            "تعارض واحد وخطة تفاوض أولويات.",
          ],
          en: [
            "Six stakeholders with an explicit interest each.",
            "One conflict and a priority negotiation plan.",
          ],
        },
        hint: {
          ar: "لا تنسَ الدعم والمنظم والمستخدم ذا الإعاقة.",
          en: "Do not forget support, regulators, and disabled users.",
        },
        solution: {
          language: "python",
          code: 'stakeholders = {\n    "students": "easy lessons, fair price",\n    "teachers": "income and content control",\n    "support": "few confusing flows",\n    "regulator": "privacy and consumer rights",\n    "disabled users": "accessibility (screen reader, captions)",\n    "management": "growth and revenue reports",\n}\nfor who, interest in stakeholders.items():\n    print(f"{who:16s} {interest}")',
          explanation: {
            ar: "خريطة مصالح تكشف تعارضات قبل أن تنفجر.",
            en: "An interest map revealing conflicts before they explode.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوظيفي ماذا، وغير الوظيفي كيف وبأي جودة، والقيد حد مفروض.",
      "الحاجة الحقيقية تُستنبط بأسئلة لماذا وملاحظة ونماذج.",
      "متطلب بلا معيار قبول خلاف مؤجل عند التسليم.",
      "أصحاب المصلحة الصامتون حاضرون عند الفشل.",
      "أولويات صريحة MoSCoW تحمي الأهم عند أول ضغط.",
    ],
    takeawaysEn: [
      "Functional is what, non-functional is how well, constraint is an imposed limit.",
      "Real need is elicited with why questions, observation, and prototypes.",
      "A requirement without acceptance criteria is a postponed delivery dispute.",
      "Silent stakeholders are present at failure.",
      "Explicit MoSCoW priorities protect the most important under first pressure.",
    ],
    glossary: [
      {
        term: "متطلب وظيفي (Functional Requirement)",
        definition: {
          ar: "متطلب وظيفي: قدرة أو سلوك يقدمه النظام.",
          en: "A capability or behavior the system provides.",
        },
      },
      {
        term: "متطلب غير وظيفي (Non-Functional Requirement)",
        definition: {
          ar: "متطلب غير وظيفي: خاصية جودة: أداء وأمن وإتاحة وإتاحة استخدام.",
          en: "Quality attribute: performance, security, availability, usability.",
        },
      },
      {
        term: "استنباط (Elicitation)",
        definition: {
          ar: "استنباط: استخراج الحاجة الحقيقية من أصحاب المصلحة.",
          en: "Extracting real need from stakeholders.",
        },
      },
      {
        term: "صاحب مصلحة (Stakeholder)",
        definition: {
          ar: "صاحب مصلحة: كل من يتأثر بالنظام أو يؤثر فيه.",
          en: "Everyone affected by or affecting the system.",
        },
      },
      {
        term: "معيار قبول (Acceptance Criterion)",
        definition: {
          ar: "معيار قبول: شرط قابل للفحص يثبت تحقيق المتطلب.",
          en: "Checkable condition proving a requirement is met.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — requirements demo: wish vs testable requirement\nwish = "the system should be fast"\nrequirement = "search < 2s for 95% of requests at 1000 concurrent users"\nprint("wish       :", wish)\nprint("requirement:", requirement)\nprint("only the second can be tested, priced, and accepted")',
    quiz: [
      {
        questionAr:
          "«تظهر نتائج البحث خلال ثانيتين عند ألف مستخدم متزامن» نوعه؟",
        questionEn:
          "Search results appear within two seconds at a thousand concurrent users is what type?",
        optionsAr: [
          "متطلب وظيفي",
          "قيد ميزانية",
          "قصة مستخدم",
          "متطلب غير وظيفي أداء قابل للاختبار",
        ],
        optionsEn: [
          "Functional requirement",
          "Budget constraint",
          "User story",
          "Testable non-functional performance requirement",
        ],
        answer: 3,
        explanationAr: "يصف كيف يؤدي النظام وبأي سرعة، برقم وسياق قياس.",
        explanationEn:
          "It describes how well the system performs, with number and measurement context.",
      },
      {
        questionAr:
          "مستخدم يطلب زرًا أكبر، وملاحظة عمله تكشف تقريرًا يدويًا يأخذ يومًا. الدرس؟",
        questionEn:
          "A user asks for a bigger button; observing their work reveals a manual report taking a day. The lesson?",
        optionsAr: [
          "نفذ الزر فورًا بلا سؤال",
          "تجاهل المستخدم تمامًا",
          "استنبط الحاجة الحقيقية بملاحظة وأسئلة لماذا، لا الطلب السطحي",
          "أضف ميزات عشوائية",
        ],
        optionsEn: [
          "Implement the button immediately without asking",
          "Ignore the user entirely",
          "Elicit the real need by observation and why questions, not the surface request",
          "Add random features",
        ],
        answer: 2,
        explanationAr: "المستخدم خبير ألمه؛ الملاحظة تكشف الألم الأكبر المخفي.",
        explanationEn:
          "Users are experts on their pain; observation reveals the bigger hidden pain.",
      },
      {
        questionAr: "كل متطلبات المشروع مصنفة Must. المشكلة؟",
        questionEn:
          "All project requirements are classified Must. The problem?",
        optionsAr: [
          "المشروع مضمون النجاح",
          "لا أولويات حقيقية؛ أول تأخر سيحذف عشوائيًا",
          "الفريق سيعمل أسرع تلقائيًا",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "Project success is guaranteed",
          "No real priorities; first delay will cut randomly",
          "The team will automatically work faster",
          "No problem at all",
        ],
        answer: 1,
        explanationAr: "الأولوية ترتيب عند الندرة؛ تساوي الكل إلغاء للترتيب.",
        explanationEn:
          "Priority is ranking under scarcity; everything equal cancels ranking.",
      },
      {
        questionAr: "أي متطلب قابل للاختبار؟",
        questionEn: "Which requirement is testable?",
        optionsAr: [
          "يكمل مستخدم جديد أول طلب في أقل من 3 دقائق دون مساعدة في اختبار 8 من 10",
          "التطبيق سهل ومريح",
          "الواجهة جميلة جدًا",
          "المستخدمون سيحبونه",
        ],
        optionsEn: [
          "A new user completes a first order in under 3 minutes unaided in a test of 8 of 10",
          "The app is easy and comfortable",
          "The interface is very beautiful",
          "Users will love it",
        ],
        answer: 0,
        explanationAr:
          "رقم وسياق وطريقة فحص يجعل المتطلب قابلًا للقبول أو الرفض.",
        explanationEn:
          "Number, context, and check method make a requirement acceptable or rejectable.",
      },
    ],
  },
  {
    slug: "user-stories-acceptance-criteria",
    titleAr:
      "قصص المستخدم ومعايير القبول وقائمة المنتج (User stories and acceptance criteria)",
    titleEn: "User stories, acceptance criteria, and the product backlog",
    summaryAr:
      "قصة المستخدم جملة صغيرة تحمل حاجة كبيرة: من، ماذا، ولماذا. ستتعلم صياغة قصص جيدة بمعايير INVEST، وكتابة معايير قبول بصيغة Given-When-Then، وتقسيم القصص الكبيرة، وبناء قائمة منتج مرتبة بالأولوية تتحول إلى خطط دورات واقعية.",
    summaryEn:
      "A user story is a small sentence carrying a big need: who, what, and why. You will learn writing good stories by INVEST criteria, acceptance criteria in Given-When-Then form, splitting large stories, and building a prioritized product backlog that turns into realistic iteration plans.",
    duration: "55 دقيقة",
    source: "https://www.agilealliance.org/glossary/user-stories/",
    prerequisitesAr: [
      "هندسة المتطلبات وتصنيفها وأصحاب المصلحة.",
      "فهم معيار القبول كشرط قابل للفحص.",
      "لا خبرة Scrum سابقة مطلوبة.",
    ],
    prerequisitesEn: [
      "Requirements engineering, classification, and stakeholders.",
      "Understanding acceptance criteria as checkable conditions.",
      "No prior Scrum experience required.",
    ],
    objectivesAr: [
      "صياغة قصة مستخدم بصيغة دور وحاجة وقيمة.",
      "تقييم قصة بمعايير INVEST وإصلاح عيوبها.",
      "كتابة معايير قبول Given-When-Then لحالات حدية.",
      "تقسيم ملحمة كبيرة إلى قصص صغيرة قابلة للتسليم.",
      "ترتيب قائمة منتج بقيمة وخطر واعتماديات.",
    ],
    objectivesEn: [
      "Write a user story in role, need, and value form.",
      "Evaluate a story by INVEST and fix its flaws.",
      "Write Given-When-Then acceptance criteria including edge cases.",
      "Split a large epic into small deliverable stories.",
      "Order a product backlog by value, risk, and dependencies.",
    ],
    explanationAr: [
      "قصة المستخدم (User Story) وصف قصير لحاجة من منظور صاحبها: «كطالب، أريد تنبيهًا قبل موعد التسليم، حتى لا يفوتني». الصيغة دور وحاجة وقيمة؛ القيمة تمنع بناء ميزات بلا سبب. القصة ليست مواصفة كاملة بل وعد بمحادثة (Conversation) تُستكمل بمعايير قبول وتصميم واختبار.",
      "معايير INVEST لقصة جيدة: مستقلة (Independent)، قابلة للتفاوض (Negotiable)، ذات قيمة (Valuable)، قابلة للتقدير (Estimable)، صغيرة (Small)، قابلة للاختبار (Testable). قصة «ابنِ منصة تعليم كاملة» تخالف الصغر والتقدير والاختبار؛ تُقسم شرائح قيمة عمودية كل منها تعمل من الواجهة للبيانات.",
      "معايير القبول (Acceptance Criteria) شروط تحقق القصة، تُكتب غالبًا Given-When-Then: «عندما يكون الموعد بعد 24 ساعة، وعندما يفتح الطالب التطبيق، إذن يظهر تنبيه». تشمل حالات حدية وفشل: موعد مضى، منطقة زمنية مختلفة، إشعارات معطلة. معيار قبول مكتوب قبل البناء اختبار قبول جاهز بعده.",
      "قائمة المنتج (Product Backlog) مخزون مرتب من القصص والتحسينات والعيوب، يملكها مالك المنتج ويرتبها بقيمة وخطر واعتماديات وتعلم. ليست قائمة أمنيات جامدة؛ تُنقّح (Refinement) باستمرار: قصص قريبة صغيرة واضحة، وبعيدة كبيرة غامضة حتى يقترب وقتها. ترتيب القائمة هو استراتيجية المنتج مجسدة.",
    ],
    explanationEn: [
      "A user story is a short description of a need from its owner's perspective: as a student, I want a reminder before the deadline, so I do not miss it. The form is role, need, value; value prevents building features without a reason. A story is not a complete specification but a promise of a conversation completed by acceptance criteria, design, and testing.",
      "INVEST criteria for a good story: Independent, Negotiable, Valuable, Estimable, Small, Testable. Build a complete learning platform violates small, estimable, and testable; it splits into vertical value slices each working from interface to data.",
      "Acceptance criteria are conditions fulfilling the story, often written Given-When-Then: given the deadline is in 24 hours, when the student opens the app, then a reminder appears. They include edge and failure cases: past deadline, different time zone, disabled notifications. Acceptance criteria written before construction are a ready acceptance test after it.",
      "The product backlog is an ordered inventory of stories, improvements, and defects, owned by the product owner and ordered by value, risk, dependencies, and learning. It is not a frozen wish list; it is continuously refined: near stories small and clear, far ones large and vague until their time approaches. Backlog order is product strategy embodied.",
    ],
    sections: [
      {
        title: {
          ar: "صياغة قصة وتقييم INVEST (Writing and INVEST)",
          en: "Writing a story and INVEST evaluation",
        },
        paragraphs: {
          ar: [
            "قارن: «أضف زر تصدير» طلب حل بلا دور ولا قيمة؛ «كمحاسب، أريد تصدير تقرير شهري إلى Excel حتى أغلق الحسابات دون نسخ يدوي» قصة تكشف الدور والألم ومعيار نجاح ضمنيًا. كل قصة بلا «حتى» مشبوهة: لماذا نبنيها أصلًا؟",
            "فحص INVEST عملي: هل تعتمد على قصة أخرى؟ هل قيمتها لمستخدم أم لمهندس فقط؟ هل يمكن تقديرها بثقة؟ هل تنتهي في دورة واحدة؟ هل نعرف كيف نختبرها؟ كل «لا» إصلاح محدد: تقسيم أو توضيح أو معيار قبول.",
          ],
          en: [
            "Compare: add an export button is a solution request without role or value; as an accountant, I want to export a monthly report to Excel so I close accounts without manual copying is a story revealing role, pain, and implicit success criterion. Every story without a so-that is suspicious: why build it at all?",
            "INVEST check in practice: does it depend on another story? Is its value for a user or only an engineer? Can it be estimated confidently? Does it finish in one iteration? Do we know how to test it? Each no is a specific fix: split, clarify, or add acceptance criteria.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'story = {"role": "accountant", "need": "export monthly report to Excel",\n         "value": "close accounts without manual copying"}\nprint(f"As a {story[\'role\']}, I want to {story[\'need\']}, "\n      f"so that I can {story[\'value\']}.")\ninvest = ["Independent", "Negotiable", "Valuable",\n          "Estimable", "Small", "Testable"]\nprint("INVEST:", ", ".join(invest))',
          explanation: {
            ar: "صياغة قصة بدور وحاجة وقيمة ومعايير INVEST.",
            en: "Story formulation with role, need, value, and INVEST criteria.",
          },
          expectedOutput:
            "As a accountant, I want to export monthly report to Excel, so that I can close accounts without manual copying.\nINVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable",
        },
        table: {
          title: {
            ar: "قرار: كيف تقسم قصة كبيرة؟ (Decision: how to split a large story?)",
            en: "Decision: how to split a large story?",
          },
          headers: {
            ar: ["نمط التقسيم", "مثال", "متى يناسب"],
            en: ["Split pattern", "Example", "When it fits"],
          },
          rows: [
            {
              cellsAr: [
                "خطوات سير عمل",
                "تسجيل ثم دفع ثم تأكيد",
                "رحلة مستخدم طويلة",
              ],
              cellsEn: [
                "Workflow steps",
                "Register, then pay, then confirm",
                "Long user journey",
              ],
            },
            {
              cellsAr: [
                "قواعد عمل",
                "خصم طالب ثم خصم موسمي",
                "قواعد متراكبة معقدة",
              ],
              cellsEn: [
                "Business rules",
                "Student discount, then seasonal",
                "Complex stacked rules",
              ],
            },
            {
              cellsAr: [
                "مسار سعيد ثم استثناءات",
                "دفع ناجح ثم فشل واسترداد",
                "إطلاق مبكر بقيمة أساسية",
              ],
              cellsEn: [
                "Happy path then exceptions",
                "Successful payment, then failure and refund",
                "Early launch with core value",
              ],
            },
            {
              cellsAr: [
                "أنواع بيانات",
                "استيراد CSV ثم Excel ثم API",
                "صيغ متعددة متكافئة",
              ],
              cellsEn: [
                "Data types",
                "Import CSV, then Excel, then API",
                "Multiple equivalent formats",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قصة بلا قيمة ميزة بلا سبب",
            en: "Warning: a story without value is a feature without a reason",
          },
          body: {
            ar: "غياب «حتى» علامة طلب حل مقنع؛ اسأل عن الألم قبل البناء.",
            en: "Missing so-that signals a disguised solution request; ask about the pain before building.",
          },
        },
      },
      {
        title: {
          ar: "معايير قبول وحالات حدية (Acceptance criteria and edges)",
          en: "Acceptance criteria and edge cases",
        },
        paragraphs: {
          ar: [
            "اكتب معايير القبول قبل البناء مع مالك المنتج والمختبر: مسار سعيد، وحالات حدية، وفشل متوقع. لقصة تنبيه موعد: قبل 24 ساعة يظهر، بعد الموعد لا يظهر، إشعارات معطلة يظهر داخل التطبيق، منطقة زمنية للطالب لا للخادم. كل معيار سيناريو اختبار جاهز.",
            "صيغة Given-When-Then تجبر الدقة: سياق ابتدائي، فعل، نتيجة قابلة للملاحظة. «يعمل التنبيه جيدًا» ليست معيارًا؛ «يظهر تنبيه واحد فقط لا يتكرر عند إعادة الفتح» معيار يُفحص.",
          ],
          en: [
            "Write acceptance criteria before construction with product owner and tester: happy path, edge cases, expected failure. For a deadline reminder story: appears 24 hours before, not after the deadline, in-app if notifications are off, student's time zone not server's. Each criterion is a ready test scenario.",
            "Given-When-Then forces precision: initial context, action, observable result. The reminder works well is not a criterion; exactly one reminder appears and does not repeat on reopening is a checkable criterion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'criteria = [\n    ("deadline in 24h", "student opens app", "reminder appears"),\n    ("deadline passed", "student opens app", "no reminder"),\n    ("notifications off", "deadline in 24h", "in-app banner shows"),\n    ("reminder shown", "app reopened", "no duplicate reminder"),\n]\nfor given, when, then in criteria:\n    print(f"Given {given}; When {when}; Then {then}.")',
          explanation: {
            ar: "معايير قبول بصيغة Given-When-Then مع حالات حدية.",
            en: "Given-When-Then acceptance criteria with edge cases.",
          },
          expectedOutput:
            "Given deadline in 24h; When student opens app; Then reminder appears.\nGiven deadline passed; When student opens app; Then no reminder.\nGiven notifications off; When deadline in 24h; Then in-app banner shows.\nGiven reminder shown; When app reopened; Then no duplicate reminder.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب الفشل قبل النجاح",
            en: "Tip: write failure before success",
          },
          body: {
            ar: "حالات الفشل والحدود مصدر معظم العيوب؛ سمِّها في معايير القبول مبكرًا.",
            en: "Failure and boundary cases source most defects; name them early in acceptance criteria.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم الملاحم وترتيب القائمة (Splitting epics, ordering backlog)",
          en: "Splitting epics and ordering the backlog",
        },
        paragraphs: {
          ar: [
            "الملحمة (Epic) قصة كبيرة تُقسم بطرق: خطوات سير عمل، قواعد عمل، أنواع بيانات، مسار سعيد ثم استثناءات. تقسيم «دفع إلكتروني» إلى دفع ببطاقة، ثم محفظة، ثم استرداد، ثم فواتير؛ كل شريحة قيمة تعمل وتُختبر وحدها، لا طبقات أفقية تنتظر اكتمال الكل.",
            "ترتيب القائمة موازنة قيمة وخطر وتعلم: شريحة صغيرة عالية القيمة والخطر أولًا تعلّم الفريق والسوق مبكرًا. قائمة مرتبة جيدًا تجعل سؤال «ماذا بعد؟» إجابته دائمًا أعلى القائمة، لا اجتماعًا جديدًا كل أسبوع.",
          ],
          en: [
            "An epic is a large story split by workflow steps, business rules, data types, happy path then exceptions. Splitting electronic payment into card payment, then wallet, then refund, then invoices; each slice works and tests alone, not horizontal layers awaiting everything.",
            "Backlog ordering balances value, risk, and learning: a small high-value high-risk slice first teaches team and market early. A well-ordered backlog makes what next always answered by the top of the list, not a new meeting every week.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'epic = "electronic payment"\nslices = ["card payment (happy path)", "wallet payment",\n          "refund flow", "invoices and receipts",\n          "failed payment retries"]\nprint("epic:", epic)\nfor i, s in enumerate(slices, 1):\n    print(f"  slice {i}: {s}  [works and tests alone]")',
          explanation: {
            ar: "تقسيم ملحمة دفع إلى شرائح قيمة عمودية.",
            en: "Splitting a payment epic into vertical value slices.",
          },
          expectedOutput:
            "epic: electronic payment\n  slice 1: card payment (happy path)  [works and tests alone]\n  slice 2: wallet payment  [works and tests alone]\n  slice 3: refund flow  [works and tests alone]\n  slice 4: invoices and receipts  [works and tests alone]\n  slice 5: failed payment retries  [works and tests alone]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شريحة عمودية لا طبقة أفقية",
            en: "Note: vertical slice, not horizontal layer",
          },
          body: {
            ar: "واجهة كاملة بلا بيانات خلفية لا قيمة لها؛ شريحة ضيقة تعمل كاملة تعلّم وتُسلّم.",
            en: "A complete interface without backend data has no value; a narrow slice working end to end teaches and delivers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قصة مهمة تقنية بلا مستخدم",
          en: "Mistake: technical task story with no user",
        },
        body: {
          ar: "«ترقية قاعدة البيانات» مهمة لا قصة؛ اربطها بقيمة أو خطر يفهمه مالك المنتج.",
          en: "Upgrade the database is a task, not a story; tie it to value or risk the product owner understands.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معايير قبول بعد البناء",
          en: "Mistake: acceptance criteria after construction",
        },
        body: {
          ar: "معيار يُكتب بعد البناء يبرر ما بُني؛ يُكتب قبلها ليوجّه ما يُبنى.",
          en: "Criteria written after construction justify what was built; written before, they guide what to build.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة منتج بلا ترتيب حقيقي",
          en: "Mistake: backlog with no real order",
        },
        body: {
          ar: "قائمة كلها عاجلة تعني قرار الأولوية يُتخذ تحت ضغط كل دورة من الصفر.",
          en: "An all-urgent backlog means priority decisions restart under pressure every iteration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب ثلاث قصص (Exercise: write three stories)",
          en: "Exercise: write three stories",
        },
        prompt: {
          ar: "لمنصة حجز عيادات اكتب ثلاث قصص بأدوار مختلفة (مريض، طبيب، موظف استقبال) مع قيمة صريحة لكل قصة.",
          en: "For a clinic booking platform write three stories with different roles (patient, doctor, receptionist) with explicit value each.",
        },
        requirements: {
          ar: [
            "صيغة دور وحاجة وقيمة في كل قصة.",
            "فحص INVEST سريع لكل قصة بسطر.",
          ],
          en: [
            "Role, need, and value form in each story.",
            "Quick INVEST check per story in one line.",
          ],
        },
        hint: {
          ar: "القيمة تبدأ بـ«حتى» وتسمي ألمًا يزول أو مكسبًا يتحقق.",
          en: "Value starts with so that and names a pain removed or gain achieved.",
        },
        solution: {
          language: "python",
          code: 'stories = [\n    "As a patient, I want to see free slots today, so that I book without calling.",\n    "As a doctor, I want my day schedule in one view, so that I prepare between patients.",\n    "As a receptionist, I want no-show alerts, so that I refill cancelled slots.",\n]\nfor s in stories:\n    print("-", s)',
          explanation: {
            ar: "قصص بأدوار وقيم صريحة قابلة للفحص.",
            en: "Stories with explicit roles and values, ready to check.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معايير قبول لقصة دفع (Exercise: payment acceptance criteria)",
          en: "Exercise: acceptance criteria for a payment story",
        },
        prompt: {
          ar: "لقصة «دفع ببطاقة» اكتب أربعة معايير Given-When-Then: نجاح، بطاقة مرفوضة، انقطاع شبكة، دفع مكرر بالضغط مرتين.",
          en: "For a pay-by-card story write four Given-When-Then criteria: success, declined card, network drop, double-click duplicate payment.",
        },
        requirements: {
          ar: [
            "أربعة معايير بصيغة Given-When-Then كاملة.",
            "معيار يمنع خصمًا مكررًا صراحة.",
          ],
          en: [
            "Four complete Given-When-Then criteria.",
            "A criterion explicitly preventing duplicate charge.",
          ],
        },
        hint: {
          ar: "الدفع المكرر يعالج بمفتاح عدم تكرار Idempotency Key.",
          en: "Duplicate payment is handled with an idempotency key.",
        },
        solution: {
          language: "python",
          code: 'criteria = [\n    "Given valid card; When pay clicked; Then charged once and receipt shown.",\n    "Given declined card; When pay clicked; Then clear error, no charge.",\n    "Given network drop mid-payment; When reconnected; Then status verified before retry.",\n    "Given pay double-clicked; When both requests arrive; Then one charge only (idempotency key).",\n]\nfor c in criteria:\n    print("-", c)',
          explanation: {
            ar: "معايير قبول تغطي نجاحًا وفشلًا وتكرارًا خطيرًا.",
            en: "Acceptance criteria covering success, failure, and dangerous duplication.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القصة دور وحاجة وقيمة، ووعد بمحادثة لا مواصفة كاملة.",
      "INVEST فحص عملي: مستقلة وقيمة وصغيرة وقابلة للاختبار.",
      "معايير القبول قبل البناء اختبارات قبول جاهزة بعده.",
      "الملحمة تُقسم شرائح عمودية تعمل وتُختبر وحدها.",
      "ترتيب قائمة المنتج استراتيجية المنتج مجسدة.",
    ],
    takeawaysEn: [
      "A story is role, need, value, and a promise of conversation, not a full specification.",
      "INVEST is a practical check: independent, valuable, small, testable.",
      "Acceptance criteria before construction are ready acceptance tests after it.",
      "An epic splits into vertical slices that work and test alone.",
      "Backlog order is product strategy embodied.",
    ],
    glossary: [
      {
        term: "قصة مستخدم (User Story)",
        definition: {
          ar: "قصة مستخدم: حاجة قصيرة بصيغة دور وحاجة وقيمة.",
          en: "Short need in role, need, value form.",
        },
      },
      {
        term: "معايير قبول (Acceptance Criteria)",
        definition: {
          ar: "معايير قبول: شروط تحقق القصة القابلة للفحص.",
          en: "Checkable conditions fulfilling a story.",
        },
      },
      {
        term: "ملحمة (Epic)",
        definition: {
          ar: "ملحمة: قصة كبيرة تحتاج تقسيمًا لشرائح.",
          en: "Large story needing splitting into slices.",
        },
      },
      {
        term: "قائمة المنتج (Product Backlog)",
        definition: {
          ar: "قائمة المنتج: مخزون عمل مرتب بالأولوية يملكه مالك المنتج.",
          en: "Prioritized work inventory owned by the product owner.",
        },
      },
      {
        term: "تنقيح القائمة (Backlog Refinement)",
        definition: {
          ar: "تنقيح القائمة: توضيح وتقسيم وتقدير قصص قادمة باستمرار.",
          en: "Continuously clarifying, splitting, and estimating upcoming stories.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — user story demo: value makes priority arguable\nstories = [("student", "deadline reminder", "never miss submission", 9),\n           ("teacher", "bulk grading", "save an evening weekly", 7),\n           ("admin", "audit log export", "pass compliance review", 5)]\nfor role, need, value, score in sorted(stories, key=lambda s: -s[3]):\n    print(f"[{score}] As a {role}, I want {need}, so that I {value}.")',
    quiz: [
      {
        questionAr: "قصة: «أضف زر تصدير». عيبها الأساس؟",
        questionEn: "Story: add an export button. Its main flaw?",
        optionsAr: [
          "طلب حل بلا دور ولا قيمة؛ لا نعرف من يحتاجه ولماذا",
          "طويلة جدًا",
          "فيها كلمة زر",
          "ليست بالإنجليزية",
        ],
        optionsEn: [
          "Solution request without role or value; we do not know who needs it or why",
          "Too long",
          "It contains the word button",
          "It is not in English",
        ],
        answer: 0,
        explanationAr:
          "بلا دور وقيمة لا أولوية ولا معيار نجاح يمكن الدفاع عنه.",
        explanationEn:
          "Without role and value there is no defensible priority or success criterion.",
      },
      {
        questionAr: "قصة «ابنِ منصة تعليم كاملة» تخالف INVEST في؟",
        questionEn: "Build a complete learning platform violates INVEST in?",
        optionsAr: [
          "ذات قيمة",
          "قابلة للتفاوض",
          "صغيرة وقابلة للتقدير والاختبار",
          "مستقلة",
        ],
        optionsEn: [
          "Valuable",
          "Negotiable",
          "Small, estimable, and testable",
          "Independent",
        ],
        answer: 2,
        explanationAr: "ملحمة ضخمة لا تُقدّر ولا تُختبر كوحدة؛ تُقسم شرائح قيمة.",
        explanationEn:
          "A huge epic cannot be estimated or tested as a unit; split it into value slices.",
      },
      {
        questionAr: "أي معيار قبول سليم؟",
        questionEn: "Which acceptance criterion is sound?",
        optionsAr: [
          "التنبيه يعمل جيدًا",
          "المستخدمون سعداء بالتنبيه",
          "التنبيه جميل التصميم",
          "Given موعد بعد 24 ساعة؛ When يفتح الطالب التطبيق؛ Then يظهر تنبيه واحد فقط",
        ],
        optionsEn: [
          "The reminder works well",
          "Users are happy with the reminder",
          "The reminder is beautifully designed",
          "Given deadline in 24 hours; When student opens app; Then exactly one reminder appears",
        ],
        answer: 3,
        explanationAr: "سياق وفعل ونتيجة قابلة للملاحظة والفحص.",
        explanationEn: "Context, action, and observable checkable result.",
      },
      {
        questionAr:
          "تقسيم ملحمة دفع إلى واجهة كاملة ثم قاعدة بيانات كاملة ثم API كامل. المشكلة؟",
        questionEn:
          "Splitting a payment epic into complete interface, then complete database, then complete API. The problem?",
        optionsAr: [
          "التقسيم سريع جدًا",
          "طبقات أفقية لا قيمة لها حتى يكتمل الكل؛ الصح شرائح عمودية تعمل",
          "الواجهة يجب أن تكون أخيرًا دائمًا",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "Splitting is too fast",
          "Horizontal layers with no value until everything completes; correct is working vertical slices",
          "Interface must always be last",
          "No problem at all",
        ],
        answer: 1,
        explanationAr: "شريحة عمودية ضيقة تعمل كاملة تعلّم وتُسلّم وتُختبر وحدها.",
        explanationEn:
          "A narrow vertical slice working end to end teaches, delivers, and tests alone.",
      },
    ],
  },
  {
    slug: "requirements-specification-validation",
    titleAr:
      "مواصفة المتطلبات والتحقق منها وتتبعها (Specification, validation, traceability)",
    titleEn: "Requirements specification, validation, and traceability",
    summaryAr:
      "قصص ومتطلبات متناثرة لا تكفي مشروعًا كبيرًا أو منظمًا: تحتاج مواصفة (SRS) وحالات استخدام وتتبعًا يربط كل متطلب بتصميم واختبار. ستتعلم بنية مواصفة جيدة، وحالات الاستخدام وسيناريوهاتها، ومصفوفة التتبع، وتقنيات التحقق من المتطلبات قبل أن تصبح شيفرة غالية.",
    summaryEn:
      "Scattered stories and requirements do not suffice for a large or regulated project: you need a specification (SRS), use cases, and traceability linking each requirement to design and test. You will learn good specification structure, use cases and scenarios, the traceability matrix, and validating requirements before they become expensive code.",
    duration: "60 دقيقة",
    source: "https://www.iso.org/standard/72089.html",
    prerequisitesAr: [
      "متطلبات وظيفية وغير وظيفية وقصص ومعايير قبول.",
      "فهم بوابات المراحل ومعنى اعتماد مواصفة.",
      "لا خبرة توثيق رسمي سابقة مطلوبة.",
    ],
    prerequisitesEn: [
      "Functional and non-functional requirements, stories, and acceptance criteria.",
      "Understanding phase gates and what approving a specification means.",
      "No prior formal documentation experience required.",
    ],
    objectivesAr: [
      "وصف بنية مواصفة متطلبات SRS جيدة.",
      "كتابة حالة استخدام بفاعلين وتدفقات بديلة واستثنائية.",
      "بناء مصفوفة تتبع من متطلب لتصميم لاختبار.",
      "تطبيق تحقق متطلبات: مراجعة ونموذج واختبارات قبول مبكرة.",
      "إدارة تغيير متطلبات بأثر وتحليل واعتماد موثق.",
    ],
    objectivesEn: [
      "Describe the structure of a good SRS specification.",
      "Write a use case with actors and alternative and exception flows.",
      "Build a traceability matrix from requirement to design to test.",
      "Apply requirements validation: review, prototype, early acceptance tests.",
      "Manage requirements change with impact analysis and documented approval.",
    ],
    explanationAr: [
      "مواصفة متطلبات البرمجيات (Software Requirements Specification - SRS) وثيقة مرجعية تصف ما سيفعله النظام وحدوده وخصائص جودته، بمعيار IEEE 29148 لبنية المحتوى. تشمل مقدمة ونطاقًا وتعريفات، ووصفًا عامًا، ومتطلبات محددة مرقمة قابلة للتتبع. قيمتها عقد فهم مشترك بين عميل وفريق، لا رواية تُكتب وتُنسى؛ تُحدّث مع التغيير المعتمد.",
      "حالة الاستخدام (Use Case) تفاعل فاعل (Actor) مع النظام لتحقيق هدف: فاعل رئيس، شروط قبلية، تدفق أساسي، تدفقات بديلة واستثنائية، وشروط بعدية. «سحب نقدي» تدفقها الأساسي بطاقة ورقم سري ومبلغ؛ بدائلها رصيد غير كافٍ وبطاقة محتجزة وانقطاع شبكة. الاستثناءات المنسية هنا حوادث إنتاج لاحقًا.",
      "التتبع (Traceability) ربط كل متطلب بمصدره وتصميمه وشيفرته واختباره في مصفوفة تتبع (Traceability Matrix). عند تغيير متطلب تعرف فورًا ما يتأثر، وعند فشل اختبار تعرف أي متطلب كُسر، وعند تدقيق تنظيمي تثبت أن كل متطلب مختبر. بلا تتبع، تغيير صغير مقامرة على نظام كامل.",
      "التحقق من المتطلبات (Requirements Validation) التأكد أنها صحيحة وكاملة ومتسقة وقابلة للتحقيق قبل البناء: مراجعات رسمية بقوائم فحص، نماذج أولية أمام مستخدمين، وكتابة اختبارات قبول مبكرة تكشف الغموض. وتغيير المتطلبات حتمي؛ إدارته بطلب تغيير وتحليل أثر واعتماد وتحديث مواصفة وتتبع، لا بمحادثة عابرة تنسى.",
    ],
    explanationEn: [
      "The software requirements specification (SRS) is a reference document describing what the system will do, its boundaries, and quality attributes, with IEEE 29148 guiding content structure. It includes introduction, scope, definitions, general description, and specific numbered traceable requirements. Its value is a shared-understanding contract between client and team, not a novel written and forgotten; it updates with approved change.",
      "A use case is an actor interacting with the system to achieve a goal: primary actor, preconditions, main flow, alternative and exception flows, and postconditions. Cash withdrawal's main flow is card, PIN, amount; its alternatives are insufficient balance, retained card, and network drop. Exceptions forgotten here become production incidents later.",
      "Traceability links each requirement to its source, design, code, and test in a traceability matrix. When a requirement changes you immediately know what is affected; when a test fails you know which requirement broke; under regulatory audit you prove every requirement is tested. Without traceability, a small change is a gamble on the whole system.",
      "Requirements validation ensures requirements are correct, complete, consistent, and feasible before construction: formal reviews with checklists, prototypes before users, and writing early acceptance tests exposing ambiguity. Requirements change is inevitable; manage it with a change request, impact analysis, approval, and updating specification and traceability, not a passing conversation that gets forgotten.",
    ],
    sections: [
      {
        title: {
          ar: "بنية SRS وترقيم المتطلبات (SRS structure)",
          en: "SRS structure and requirement numbering",
        },
        paragraphs: {
          ar: [
            "متطلب مرقم مثل REQ-PAY-014 قابل للإشارة في تصميم واختبار وتقرير عيب وطلب تغيير؛ فقرة نثرية بلا رقم لا تُتتبع. اكتب كل متطلب جملة واحدة واضحة بصيغة «يجب أن» مع معيار قبول، وتجنب «و/أو» المتراكبة التي تخفي متطلبات عدة في جملة.",
            "المواصفة الجيدة تفصل ما عن كيف: تصف سلوكًا وقيودًا لا تصميمًا داخليًا، إلا قيدًا مفروضًا حقيقيًا. مواصفة تفرض جداول قاعدة بيانات بعينها سرقت قرار التصميم مبكرًا وربطت العميل بحل قبل تقييم بدائل.",
          ],
          en: [
            "A numbered requirement like REQ-PAY-014 is referenceable in design, test, defect report, and change request; an unnumbered prose paragraph cannot be traced. Write each requirement as one clear shall sentence with an acceptance criterion, avoiding stacked and/or hiding several requirements in one sentence.",
            "A good specification separates what from how: it describes behavior and constraints, not internal design, except a real imposed constraint. A specification mandating specific database tables steals the design decision early and binds the client to a solution before evaluating alternatives.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'requirements = [\n    ("REQ-PAY-014", "system shall reject duplicate payment within 24h"),\n    ("REQ-PAY-015", "system shall issue receipt within 5s of success"),\n    ("REQ-SEC-003", "system shall lock account after 5 failed logins"),\n]\nfor rid, text in requirements:\n    print(rid, "-", text)\nprint("numbered = traceable in design, test, and change")',
          explanation: {
            ar: "متطلبات مرقمة قابلة للتتبع في كل مرحلة لاحقة.",
            en: "Numbered requirements traceable through every later phase.",
          },
          expectedOutput:
            "REQ-PAY-014 - system shall reject duplicate payment within 24h\nREQ-PAY-015 - system shall issue receipt within 5s of success\nREQ-SEC-003 - system shall lock account after 5 failed logins\nnumbered = traceable in design, test, and change",
        },
        table: {
          title: {
            ar: "قرار: مواصفة رسمية أم قصص خفيفة؟ (Decision: formal spec or light stories?)",
            en: "Decision: formal specification or light stories?",
          },
          headers: {
            ar: ["السياق", "الأداة الأنسب", "السبب"],
            en: ["Context", "Best-fit tool", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "منتج سوقي سريع التغير",
                "قصص ومعايير قبول",
                "تعلم وتغير بلا ثقل وثائقي",
              ],
              cellsEn: [
                "Fast-changing market product",
                "Stories and acceptance criteria",
                "Learning and change without document weight",
              ],
            },
            {
              cellsAr: [
                "نظام منظم خاضع لتدقيق",
                "SRS ومصفوفة تتبع",
                "إثبات كل متطلب مختبر ومعتمد",
              ],
              cellsEn: [
                "Regulated audited system",
                "SRS and traceability matrix",
                "Proving every requirement tested and approved",
              ],
            },
            {
              cellsAr: [
                "عقد خارجي بسعر ثابت",
                "مواصفة معتمدة وطلبات تغيير",
                "حدود نطاق تحسم الخلاف",
              ],
              cellsEn: [
                "Fixed-price external contract",
                "Approved specification and change requests",
                "Scope boundaries settling disputes",
              ],
            },
            {
              cellsAr: [
                "فريق داخلي صغير وعميل متاح",
                "قصص ومحادثة ونماذج",
                "قرب العميل يغني عن ثقل الوثيقة",
              ],
              cellsEn: [
                "Small internal team, available client",
                "Stories, conversation, prototypes",
                "Client closeness replaces document weight",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مواصفة تفرض التصميم سرقة قرار",
            en: "Warning: a specification imposing design steals the decision",
          },
          body: {
            ar: "صف السلوك والقيود الحقيقية، ودع كيف للتصميم وتقييم البدائل.",
            en: "Describe behavior and real constraints; leave how to design and alternative evaluation.",
          },
        },
      },
      {
        title: {
          ar: "حالة استخدام بتدفقات استثنائية (Use case flows)",
          en: "Use case with exception flows",
        },
        paragraphs: {
          ar: [
            "اكتب التدفق الأساسي خطوات مرقمة بين فاعل ونظام، ثم اسأل عند كل خطوة: ماذا لو فشل؟ ماذا لو تأخر؟ ماذا لو كرر؟ إجاباتك تدفقات بديلة واستثنائية بمعالجة صريحة ورسالة مستخدم وحالة نظام آمنة. نظام بلا معالجة استثناء مصممة يعالجها بانهيار.",
            "الشروط القبلية والبعدية تحدد عقد حالة الاستخدام: قبل السحب بطاقة صالحة وحساب نشط؛ بعده رصيد محدث وسجل معاملة وإيصال. عقد واضح يجعل الاختبار والتكامل مع حالات أخرى آمنًا.",
          ],
          en: [
            "Write the main flow as numbered steps between actor and system, then ask at each step: what if it fails? What if it delays? What if repeated? Your answers are alternative and exception flows with explicit handling, user message, and safe system state. A system without designed exception handling handles exceptions by crashing.",
            "Preconditions and postconditions define the use case contract: before withdrawal a valid card and active account; after it an updated balance, transaction record, and receipt. A clear contract makes testing and integration with other cases safe.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'use_case = {\n    "actor": "customer",\n    "goal": "withdraw cash",\n    "main": ["insert card", "enter PIN", "choose amount", "receive cash"],\n    "exceptions": ["insufficient balance -> clear message, no debit",\n                   "wrong PIN x3 -> card retained, alert sent",\n                   "network drop -> transaction reversed, receipt of reversal"],\n}\nprint(use_case["actor"], "->", use_case["goal"])\nfor step in use_case["main"]:\n    print("  main:", step)\nfor exc in use_case["exceptions"]:\n    print("  exception:", exc)',
          explanation: {
            ar: "حالة استخدام بتدفق أساسي واستثناءات معالجة صراحة.",
            en: "A use case with main flow and explicitly handled exceptions.",
          },
          expectedOutput:
            "customer -> withdraw cash\n  main: insert card\n  main: enter PIN\n  main: choose amount\n  main: receive cash\n  exception: insufficient balance -> clear message, no debit\n  exception: wrong PIN x3 -> card retained, alert sent\n  exception: network drop -> transaction reversed, receipt of reversal",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عند كل خطوة اسأل ماذا لو فشل؟",
            en: "Tip: at each step ask what if it fails?",
          },
          body: {
            ar: "الاستثناءات المصممة مبكرًا أرخص من حوادث إنتاج مكتشفة لاحقًا.",
            en: "Exceptions designed early are cheaper than production incidents discovered later.",
          },
        },
      },
      {
        title: {
          ar: "تتبع وتحقق وإدارة تغيير (Traceability, validation, change)",
          en: "Traceability, validation, and change management",
        },
        paragraphs: {
          ar: [
            "مصفوفة التتبع جدول بسيط بقوة كبيرة: متطلب، مصدر، عنصر تصميم، اختبار، حالة. مراجعتها تكشف متطلبًا بلا اختبار (خطر صامت) واختبارًا بلا متطلب (عمل بلا سبب) وتصميمًا بلا متطلب (تعقيد زائد). في المشاريع المنظمة هي دليل تدقيق إلزامي.",
            "طلب تغيير سليم: وصف وسبب، تحليل أثر على متطلبات وتصميم واختبارات وموعد وكلفة، قرار اعتماد أو رفض موثق، ثم تحديث مواصفة ومصفوفة. تغيير شفهي «سريع» بلا أثر محسوب مصدر كلاسيكي لتسليم لا يطابق توقع أي طرف.",
          ],
          en: [
            "The traceability matrix is a simple table with great power: requirement, source, design element, test, status. Reviewing it reveals a requirement without a test (silent risk), a test without a requirement (work without reason), and design without a requirement (excess complexity). In regulated projects it is mandatory audit evidence.",
            "A sound change request: description and reason, impact analysis on requirements, design, tests, schedule, and cost, documented approve or reject decision, then updating specification and matrix. A quick verbal change without calculated impact is a classic source of delivery matching nobody's expectation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'matrix = [\n    ("REQ-PAY-014", "payment service", "test_duplicate_rejected", "pass"),\n    ("REQ-PAY-015", "receipt module", "test_receipt_under_5s", "pass"),\n    ("REQ-SEC-003", "auth service", "(missing test)", "RISK"),\n]\nfor req, design, test, status in matrix:\n    print(f"{req:14s} {design:18s} {test:26s} {status}")\nprint("requirement without test = silent risk")',
          explanation: {
            ar: "مصفوفة تتبع تكشف متطلبًا بلا اختبار كخطر صامت.",
            en: "Traceability matrix revealing a requirement without a test as silent risk.",
          },
          expectedOutput:
            "REQ-PAY-014    payment service    test_duplicate_rejected    pass\nREQ-PAY-015    receipt module     test_receipt_under_5s      pass\nREQ-SEC-003    auth service       (missing test)             RISK\nrequirement without test = silent risk",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التغيير حتمي فأدره لا تنكره",
            en: "Note: change is inevitable, manage it",
          },
          body: {
            ar: "عملية تغيير خفيفة موثقة تحمي الموعد والجودة؛ إنكار التغيير يدفعه تحت الطاولة أخطر.",
            en: "A light documented change process protects schedule and quality; denying change pushes it under the table, more dangerous.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مواصفة تُكتب وتُنسى",
          en: "Mistake: a specification written and forgotten",
        },
        body: {
          ar: "وثيقة لا تُحدّث مع التغيير المعتمد تصبح كذبة مرجعية أخطر من غيابها.",
          en: "A document not updated with approved change becomes a reference lie more dangerous than its absence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متطلبات متناقضة بلا اكتشاف",
          en: "Mistake: contradictory requirements undiscovered",
        },
        body: {
          ar: "«استجابة فورية» و«تشفير شامل بفحص يدوي» قد يتناقضان؛ مراجعة التحقق تكشف التعارض مبكرًا.",
          en: "Instant response and full encryption with manual review may contradict; validation review exposes conflict early.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير شفهي سريع",
          en: "Mistake: quick verbal change",
        },
        body: {
          ar: "بلا تحليل أثر واعتماد، التغيير الصغير يكسر اختبارات ومواعيد وتوقعات بصمت.",
          en: "Without impact analysis and approval, a small change silently breaks tests, dates, and expectations.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حالة استخدام حجز موعد (Exercise: book appointment use case)",
          en: "Exercise: book appointment use case",
        },
        prompt: {
          ar: "اكتب حالة استخدام «حجز موعد عيادة»: فاعل وشروط قبلية وتدفق أساسي وثلاثة استثناءات بمعالجة.",
          en: "Write a book clinic appointment use case: actor, preconditions, main flow, and three exceptions with handling.",
        },
        requirements: {
          ar: [
            "تدفق أساسي مرقم بين فاعل ونظام.",
            "ثلاثة استثناءات بمعالجة وحالة آمنة لكل منها.",
          ],
          en: [
            "Numbered main flow between actor and system.",
            "Three exceptions with handling and safe state each.",
          ],
        },
        hint: {
          ar: "استثناءات: موعد امتلأ أثناء الحجز، دفع فشل، إلغاء متأخر.",
          en: "Exceptions: slot filled during booking, payment failed, late cancellation.",
        },
        solution: {
          language: "python",
          code: 'uc = {\n    "actor": "patient", "goal": "book clinic appointment",\n    "pre": ["logged in", "clinic schedule published"],\n    "main": ["choose clinic", "pick free slot", "confirm", "receive code"],\n    "exceptions": ["slot taken meanwhile -> offer nearest alternatives",\n                   "payment failed -> hold released after 10 min",\n                   "late cancel -> fee policy shown before confirm"],\n}\nprint(uc["actor"], "->", uc["goal"])\nfor s in uc["main"]: print("  main:", s)\nfor e in uc["exceptions"]: print("  exception:", e)',
          explanation: {
            ar: "حالة استخدام بعقد واضح واستثناءات معالجة.",
            en: "A use case with a clear contract and handled exceptions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصفوفة تتبع صغيرة (Exercise: small traceability matrix)",
          en: "Exercise: small traceability matrix",
        },
        prompt: {
          ar: "لأربعة متطلبات من عندك ابنِ مصفوفة: متطلب مرقم ومصدر وعنصر تصميم واختبار، وعلّم أي فجوة.",
          en: "For four requirements of your own build a matrix: numbered requirement, source, design element, and test, marking any gap.",
        },
        requirements: {
          ar: [
            "أربعة صفوف كاملة الأعمدة أو فجوة معلنة.",
            "تعليق على أخطر فجوة وكيف تُسد.",
          ],
          en: [
            "Four complete rows or a declared gap.",
            "Comment on the riskiest gap and how to close it.",
          ],
        },
        hint: {
          ar: "متطلب بلا اختبار فجوة أخطر من اختبار بلا متطلب.",
          en: "A requirement without a test is a riskier gap than a test without a requirement.",
        },
        solution: {
          language: "python",
          code: 'matrix = [\n    ("REQ-01", "patients", "booking service", "test_book_free_slot"),\n    ("REQ-02", "clinic", "schedule module", "test_no_double_booking"),\n    ("REQ-03", "regulator", "privacy module", "test_data_export"),\n    ("REQ-04", "patients", "reminder service", "(missing)"),\n]\nfor row in matrix:\n    print(" | ".join(row))\nprint("gap: REQ-04 has no test -> write acceptance test first")',
          explanation: {
            ar: "مصفوفة تكشف فجوة اختبار قبل أن تصبح حادثًا.",
            en: "A matrix revealing a test gap before it becomes an incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SRS عقد فهم مشترك مرقم قابل للتتبع ويُحدّث مع التغيير.",
      "حالة الاستخدام تدفق أساسي واستثناءات مصممة لا مرتجلة.",
      "التتبع يربط متطلبًا بتصميم واختبار فيكشف الفجوات صامتة الخطر.",
      "التحقق من المتطلبات قبل البناء أرخص من إصلاح شيفرة بعده.",
      "التغيير حتمي؛ يُدار بأثر واعتماد وتحديث مواصفة.",
    ],
    takeawaysEn: [
      "An SRS is a numbered, traceable shared-understanding contract updated with change.",
      "A use case is a main flow with designed, not improvised, exceptions.",
      "Traceability links requirement to design and test, revealing silently risky gaps.",
      "Validating requirements before construction is cheaper than fixing code after.",
      "Change is inevitable; manage it with impact, approval, and specification update.",
    ],
    glossary: [
      {
        term: "مواصفة متطلبات (SRS)",
        definition: {
          ar: "مواصفة متطلبات: وثيقة مرجعية لما سيفعله النظام وحدوده وجودته.",
          en: "Reference document for what the system does, its boundaries, and quality.",
        },
      },
      {
        term: "حالة استخدام (Use Case)",
        definition: {
          ar: "حالة استخدام: تفاعل فاعل مع نظام لتحقيق هدف بتدفقات واستثناءات.",
          en: "Actor interacting with a system for a goal, with flows and exceptions.",
        },
      },
      {
        term: "فاعل (Actor)",
        definition: {
          ar: "فاعل: دور خارجي يتفاعل مع النظام: إنسان أو نظام آخر.",
          en: "External role interacting with the system: human or another system.",
        },
      },
      {
        term: "مصفوفة تتبع (Traceability Matrix)",
        definition: {
          ar: "مصفوفة تتبع: ربط متطلب بمصدره وتصميمه واختباره وحالته.",
          en: "Linking a requirement to source, design, test, and status.",
        },
      },
      {
        term: "طلب تغيير (Change Request)",
        definition: {
          ar: "طلب تغيير: تغيير مقترح بتحليل أثر وقرار اعتماد موثق.",
          en: "Proposed change with impact analysis and documented approval decision.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — traceability demo: change impact in seconds\nlinks = {"REQ-PAY-014": ["payment service", "test_duplicate"],\n         "REQ-SEC-003": ["auth service", "test_lockout"]}\nchanged = "REQ-PAY-014"\nprint("changing", changed, "affects:", ", ".join(links[changed]))\nprint("without traceability, impact analysis is guessing")',
    quiz: [
      {
        questionAr: "متطلب بلا اختبار في مصفوفة التتبع يعني؟",
        questionEn:
          "A requirement without a test in the traceability matrix means?",
        optionsAr: [
          "المتطلب ممتاز تلقائيًا",
          "خطر صامت: لا دليل أن المتطلب تحقق",
          "الاختبار غير مهم أبدًا",
          "المصفوفة خاطئة حتمًا",
        ],
        optionsEn: [
          "The requirement is automatically excellent",
          "Silent risk: no evidence the requirement is fulfilled",
          "Testing never matters",
          "The matrix is certainly wrong",
        ],
        answer: 1,
        explanationAr: "بلا اختبار لا إثبات تحقق، وفي التدقيق فشل مباشر.",
        explanationEn:
          "Without a test there is no proof of fulfillment, and in audit a direct failure.",
      },
      {
        questionAr:
          "عميل يطلب تغييرًا شفهيًا «صغيرًا» قبل التسليم بأسبوع. الإجراء السليم؟",
        questionEn:
          "A client verbally requests a small change a week before delivery. Sound procedure?",
        optionsAr: [
          "طلب تغيير بتحليل أثر واعتماد وتحديث مواصفة وتتبع",
          "تنفيذ فوري بلا توثيق",
          "رفض كل تغيير دائمًا",
          "تنفيذ وإخفاؤه عن الفريق",
        ],
        optionsEn: [
          "Change request with impact analysis, approval, and updating specification and traceability",
          "Immediate implementation without documentation",
          "Reject all change always",
          "Implement and hide it from the team",
        ],
        answer: 0,
        explanationAr: "التغيير حتمي لكن يُدار بأثر محسوب وقرار موثق.",
        explanationEn:
          "Change is inevitable but managed with calculated impact and a documented decision.",
      },
      {
        questionAr: "مواصفة تفرض أسماء جداول قاعدة البيانات الداخلية. المشكلة؟",
        questionEn:
          "A specification mandates internal database table names. The problem?",
        optionsAr: [
          "المواصفة قصيرة جدًا",
          "الجداول ممنوعة في البرمجيات",
          "تسرق قرار التصميم وتربط العميل بحل قبل تقييم بدائل",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "The specification is too short",
          "Tables are banned in software",
          "It steals the design decision and binds the client to a solution before evaluating alternatives",
          "No problem at all",
        ],
        answer: 2,
        explanationAr: "المواصفة تصف ما وقيودًا حقيقية؛ كيف قرار تصميم لاحق.",
        explanationEn:
          "A specification describes what and real constraints; how is a later design decision.",
      },
      {
        questionAr: "أفضل وقت لكتابة اختبارات قبول متطلب؟",
        questionEn: "The best time to write a requirement's acceptance tests?",
        optionsAr: [
          "بعد سنوات من الإطلاق",
          "عند شكوى عميل فقط",
          "لا تُكتب أبدًا",
          "أثناء التحقق من المتطلبات قبل البناء لكشف الغموض",
        ],
        optionsEn: [
          "Years after launch",
          "Only upon customer complaint",
          "Never written",
          "During requirements validation before construction, to expose ambiguity",
        ],
        answer: 3,
        explanationAr:
          "اختبار قبول مبكر يجبر المتطلب أن يكون واضحًا وقابلًا للقياس.",
        explanationEn:
          "An early acceptance test forces the requirement to be clear and measurable.",
      },
    ],
  },
];
