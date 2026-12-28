import type { CourseLesson } from "@/data/course-types";

export const softwareEngineeringUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "clean-code-refactoring",
    titleAr:
      "الشيفرة النظيفة وإعادة الهيكلة والدين التقني (Clean code and refactoring)",
    titleEn: "Clean code, refactoring, and technical debt",
    summaryAr:
      "شيفرة تُقرأ أكثر مما تُكتب، وتُعدّل أكثر مما تُنشأ. ستتعلم تسمية ودوالًا صغيرة وتعليقات نافعة، وروائح شيفرة شائعة، وتقنيات إعادة هيكلة آمنة محمية باختبارات، وإدارة دين تقني بوعي بدل تراكمه صامتًا حتى يشل الفريق.",
    summaryEn:
      "Code is read more than written, and modified more than created. You will learn naming, small functions, and useful comments, common code smells, safe refactoring techniques guarded by tests, and managing technical debt consciously instead of letting it silently paralyze the team.",
    duration: "60 دقيقة",
    source: "https://refactoring.com/",
    prerequisitesAr: [
      "برمجة عملية ودوال وأصناف بلغة واحدة.",
      "مبادئ تصميم: تماسك واقتران ومسؤولية واحدة.",
      "اختبارات وحدة بصورة أولية مفيدة هنا.",
    ],
    prerequisitesEn: [
      "Practical programming with functions and classes in one language.",
      "Design principles: cohesion, coupling, single responsibility.",
      "Basic unit testing is useful here.",
    ],
    objectivesAr: [
      "تسمية متغيرات ودوال تكشف النية دون تعليق.",
      "تقسيم دالة طويلة إلى دوال صغيرة بمستوى تجريد واحد.",
      "اكتشاف روائح: تكرار وأرقام سحرية ومعاملات كثيرة.",
      "تنفيذ إعادة هيكلة بخطوات صغيرة واختبارات خضراء.",
      "تقدير دين تقني وخطة سداد مرتبة بالأثر.",
    ],
    objectivesEn: [
      "Name variables and functions revealing intent without comments.",
      "Split a long function into small functions at one abstraction level.",
      "Detect smells: duplication, magic numbers, many parameters.",
      "Perform refactoring in small steps with green tests.",
      "Estimate technical debt and a repayment plan ordered by impact.",
    ],
    explanationAr: [
      "الشيفرة النظيفة (Clean Code) شيفرة يفهمها قارئ جديد بسرعة ويعدّلها بثقة: أسماء تكشف نية، دوال صغيرة تفعل شيئًا واحدًا، تجريد بمستوى واحد، وغياب مفاجآت. تُقرأ الشيفرة عشرات مرات مقابل كتابتها مرة؛ استثمار دقائق وضوح يوفر ساعات فهم لاحقة. ذكاء مفرط في سطر واحد دين على كل قارئ بعده.",
      "التسمية أهم أداة توثيق: «d» و«data2» و«process» أسماء تخفي؛ «days_since_last_login» و«calculate_invoice_total» تكشف. تعليق يشرح ماذا يفعل سطر واضح ضجيج؛ تعليق يشرح لماذا قرار غريب أو قيد خارجي كنز. علّق على السبب لا على إعادة صياغة الشيفرة.",
      "روائح شيفرة (Code Smells): تكرار منطق في أماكن عدة يتغير أحدها وينسى الباقي، دالة طويلة بمستويات تجريد مخلوطة، معاملات كثيرة متكررة معًا، أرقام سحرية بلا اسم، وشروط متداخلة عميقة. كل رائحة تقنية إعادة هيكلة مقابلة: استخراج دالة، إدخال كائن معاملات، استبدال رقم سحري بثابت مسمى، حراس مبكرة بدل تداخل.",
      "الدين التقني (Technical Debt) اختصار واعٍ أو مهمل يدفع فوائد صيانة: سرعة اليوم مقابل بطء كل تغيير غدًا. دين واعٍ بقرار وخطة سداد أداة عمل مشروعة لإطلاق سوقي؛ دين مهمل متراكم يشل سرعة الفريق حتى تصبح ميزة صغيرة مشروعًا. اجعل الدين مرئيًا بقائمة مرتبة بأثره على التغييرات القادمة.",
    ],
    explanationEn: [
      "Clean code is code a new reader understands quickly and modifies confidently: intention-revealing names, small functions doing one thing, one abstraction level, no surprises. Code is read dozens of times for each writing; minutes invested in clarity save hours of later understanding. Excess cleverness in one line is debt owed by every reader after it.",
      "Naming is the most important documentation tool: d, data2, and process hide; days_since_last_login and calculate_invoice_total reveal. A comment explaining what a clear line does is noise; a comment explaining why a strange decision or external constraint exists is treasure. Comment the reason, not a restatement of code.",
      "Code smells: duplicated logic in several places where one changes and the rest are forgotten, a long function with mixed abstraction levels, many parameters traveling together, magic numbers without names, and deeply nested conditions. Each smell has a refactoring technique: extract function, introduce parameter object, replace magic number with a named constant, guard clauses instead of nesting.",
      "Technical debt is a conscious or neglected shortcut paying maintenance interest: speed today against slowness of every change tomorrow. Conscious debt with a decision and repayment plan is a legitimate business tool for a market launch; neglected accumulated debt paralyzes team speed until a small feature becomes a project. Make debt visible in a list ordered by impact on upcoming changes.",
    ],
    sections: [
      {
        title: {
          ar: "تسمية ودوال صغيرة وتعليق لماذا (Naming and small functions)",
          en: "Naming, small functions, and why-comments",
        },
        paragraphs: {
          ar: [
            "دالة تفعل شيئًا واحدًا بمستوى تجريد واحد تُسمى باسمها كاملًا وتُختبر وحدها. دالة «معالجة» بمئتي سطر تخلط تحققًا وحسابًا وحفظًا وإشعارًا؛ استخرج كل خطوة دالة مسماة فيصبح الأصل سردًا مقروءًا: تحقق، احسب، احفظ، أشعر. القارئ يفهم القصة قبل التفاصيل.",
            "حراس مبكرة (Guard Clauses) تخرج مبكرًا عند حالات فشل فتفلطح تداخل الشروط: إن غاب المستخدم ارجع خطأ فورًا، وإن نفد المخزون ارجع، ثم المسار السعيد بلا تداخل. شيفرة مسطحة تُقرأ خطيًا وتُختبر حالاتها بوضوح.",
          ],
          en: [
            "A function doing one thing at one abstraction level is fully named by its name and tested alone. A two-hundred-line process function mixes validation, calculation, saving, and notification; extract each step into a named function and the original becomes a readable narrative: validate, calculate, save, notify. The reader understands the story before details.",
            "Guard clauses exit early on failure cases, flattening nested conditions: if user missing return error immediately, if stock empty return, then the happy path unnested. Flat code reads linearly and its cases test clearly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def checkout(user, stock, amount):\n    if user is None:\n        return "error: login required"\n    if stock <= 0:\n        return "error: out of stock"\n    if amount <= 0:\n        return "error: invalid amount"\n    return f"order confirmed for {user}: {amount}"\n\nprint(checkout(None, 5, 100))\nprint(checkout("sara", 0, 100))\nprint(checkout("sara", 5, 100))',
          explanation: {
            ar: "حراس مبكرة تفلطح الشروط وتوضح المسار السعيد.",
            en: "Guard clauses flatten conditions and clarify the happy path.",
          },
          expectedOutput:
            "error: login required\nerror: out of stock\norder confirmed for sara: 100",
        },
        table: {
          title: {
            ar: "قرار: أي رائحة أعالج أولًا؟ (Decision: which smell first?)",
            en: "Decision: which smell first?",
          },
          headers: {
            ar: ["الرائحة", "التقنية", "متى تسبق"],
            en: ["Smell", "Technique", "When it comes first"],
          },
          rows: [
            {
              cellsAr: [
                "تكرار منطق يتغير كثيرًا",
                "استخراج دالة واحدة",
                "تغيير قادم سينسى نسخة حتمًا",
              ],
              cellsEn: [
                "Duplicated logic changing often",
                "Extract one function",
                "Upcoming change will surely forget a copy",
              ],
            },
            {
              cellsAr: [
                "دالة طويلة مخلوطة التجريد",
                "استخراج دوال مسماة",
                "ميزة قادمة تلمسها مباشرة",
              ],
              cellsEn: [
                "Long function, mixed abstraction",
                "Extract named functions",
                "Upcoming feature touches it directly",
              ],
            },
            {
              cellsAr: [
                "أرقام سحرية متناثرة",
                "ثوابت مسماة",
                "قيمة ستتغير بقانون أو سياسة",
              ],
              cellsEn: [
                "Scattered magic numbers",
                "Named constants",
                "Value will change by law or policy",
              ],
            },
            {
              cellsAr: [
                "شروط متداخلة عميقة",
                "حراس مبكرة",
                "حالات فشل جديدة ستضاف قريبًا",
              ],
              cellsEn: [
                "Deeply nested conditions",
                "Guard clauses",
                "New failure cases coming soon",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعليق يشرح ماذا ضجيج",
            en: "Warning: a what-comment is noise",
          },
          body: {
            ar: "علّق على لماذا قرار أو قيد خارجي؛ ماذا يجب أن تقوله الأسماء والبنية.",
            en: "Comment why a decision or external constraint; what must be said by names and structure.",
          },
        },
      },
      {
        title: {
          ar: "روائح وتقنيات إعادة هيكلة مقابلة (Smells and techniques)",
          en: "Smells and corresponding refactoring techniques",
        },
        paragraphs: {
          ar: [
            "تكرار منطق خصم في ثلاثة أماكن: استخراج دالة واحدة مصدر حقيقة. معاملات عنوان متكررة (مدينة وحي وشارع ورمز): كائن عنوان واحد. رقم 86400 متناثر: ثابت SECONDS_PER_DAY. شرط معقد متكرر: دالة مسند مسماة is_eligible_for_discount. كل تقنية خطوة صغيرة سلوكها ثابت واختبارها أخضر.",
            "إعادة هيكلة بلا اختبارات مقامرة بسلوك يعتمد عليه مستخدمون. شبكة أمان: اختبارات وحدة وتكامل تغطي المسارات المعدلة، وخطوات صغيرة تُدمج كل منها خضراء، ومراجعة زميل للفروق. كتالوج فاولر لإعادة الهيكلة مرجع تقنيات بأسماء موحدة يفهمها الفريق.",
          ],
          en: [
            "Duplicated discount logic in three places: extract one function as source of truth. Repeated address parameters (city, district, street, code): one address object. Scattered 86400: a SECONDS_PER_DAY constant. Repeated complex condition: a named predicate is_eligible_for_discount. Each technique is a small step with fixed behavior and green tests.",
            "Refactoring without tests gambles with behavior users depend on. Safety net: unit and integration tests covering modified paths, small steps each merged green, and peer review of diffs. Fowler's refactoring catalog is a technique reference with unified names the team understands.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'SECONDS_PER_DAY = 86_400\n\ndef is_eligible_for_discount(customer_years, total):\n    return customer_years >= 2 and total >= 500\n\ndef discounted_total(total, eligible):\n    return total * 0.9 if eligible else total\n\nprint("session seconds:", SECONDS_PER_DAY)\nprint("total:", discounted_total(600, is_eligible_for_discount(3, 600)))\nprint("named constants and predicates replace magic and mystery")',
          explanation: {
            ar: "ثابت مسمى ودالة مسند بدل رقم سحري وشرط غامض.",
            en: "Named constant and predicate function instead of magic number and obscure condition.",
          },
          expectedOutput:
            "session seconds: 86400\ntotal: 540.0\nnamed constants and predicates replace magic and mystery",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطوات صغيرة خضراء دائمًا",
            en: "Tip: small steps, always green",
          },
          body: {
            ar: "كل خطوة إعادة هيكلة تنتهي باختبارات ناجحة؛ خطوة حمراء طويلة فقدان سيطرة.",
            en: "Each refactoring step ends with passing tests; a long red step is loss of control.",
          },
        },
      },
      {
        title: {
          ar: "دين تقني مرئي وخطة سداد (Visible debt, repayment plan)",
          en: "Visible technical debt and repayment plan",
        },
        paragraphs: {
          ar: [
            "سجل دين تقني: وصف وسبب وكلفة فائدة (بطء تغييرات بعينها) وخطة سداد ومالك. رتب السداد بأثره على عمل قادم: دين في وحدة ستتغير قريبًا يسدد قبل دين في كود مستقر. قاعدة المعسكر: كل لمس لملف يتركه أنظف قليلًا، فيسدد الدين بجرعات مع العمل لا بمشروع تجميد كبير.",
            "دين واعٍ لإطلاق قبل موسم بيع قرار عمل مشروع إن وُثق وسُدد بعده؛ دين مهمل بلا سجل يتراكم حتى تتجاوز كلفة ميزة صغيرة قيمتها. الفرق بين فريق سريع وفريق مشلول غالبًا إدارة دين لا مهارة برمجة.",
          ],
          en: [
            "A technical debt register: description, reason, interest cost (slowness of specific changes), repayment plan, and owner. Order repayment by impact on upcoming work: debt in a module changing soon is repaid before debt in stable code. Campground rule: every touch leaves a file a bit cleaner, repaying debt in doses with work, not a big freeze project.",
            "Conscious debt to launch before a selling season is a legitimate business decision if documented and repaid after; neglected unregistered debt accumulates until a small feature's cost exceeds its value. The difference between a fast team and a paralyzed one is often debt management, not programming skill.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'debt = [\n    ("duplicated discount logic", "changes here monthly", 9),\n    ("no tests in reports", "reports change quarterly", 5),\n    ("ugly legacy importer", "untouched for years", 1),\n]\nfor item, interest, score in sorted(debt, key=lambda d: -d[2]):\n    print(f"[{score}] {item:30s} interest: {interest}")\nprint("repay by upcoming-change impact, not by ugliness")',
          explanation: {
            ar: "ترتيب سداد دين تقني بأثره على تغييرات قادمة.",
            en: "Ordering debt repayment by impact on upcoming changes.",
          },
          expectedOutput:
            "[9] duplicated discount logic      interest: changes here monthly\n[5] no tests in reports            interest: reports change quarterly\n[1] ugly legacy importer           interest: untouched for years\nrepay by upcoming-change impact, not by ugliness",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دين واعٍ أداة، ومهمل شلل",
            en: "Note: conscious debt is a tool, neglected debt is paralysis",
          },
          body: {
            ar: "وثّق الاختصار وسبب وخطة سداد؛ الصمت عن الدين لا يلغي فوائده.",
            en: "Document the shortcut, its reason, and repayment plan; silence about debt does not cancel its interest.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة هيكلة وتغيير سلوك معًا",
          en: "Mistake: refactoring and behavior change together",
        },
        body: {
          ar: "خلطهما يجعل سبب كسر الاختبار غامضًا؛ افصل خطوات بنية عن خطوات سلوك.",
          en: "Mixing them makes test-break causes obscure; separate structure steps from behavior steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء ذكية مختصرة غامضة",
          en: "Mistake: clever cryptic short names",
        },
        body: {
          ar: "اختصار يوفر ثواني كتابة ويكلف كل قارئ دقائق فهم؛ سمِّ بكامل المعنى.",
          en: "An abbreviation saving writing seconds costs every reader understanding minutes; name in full meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميد منتج شهرًا لسداد كل الدين",
          en: "Mistake: freezing product a month to repay all debt",
        },
        body: {
          ar: "سداد بجرعات مع عمل قادم أعلى عائدًا وأقل مخاطرة من مشروع تنظيف شامل.",
          en: "Repayment in doses with upcoming work returns more and risks less than a total cleanup project.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نظّف دالة متسخة (Exercise: clean a dirty function)",
          en: "Exercise: clean a dirty function",
        },
        prompt: {
          ar: "دالة تحسب خصمًا برقم سحري 0.15 وشروط متداخلة واسم متغير x. أعد كتابتها نظيفة بثابت مسمى وحراس مبكرة واسم كاشف، مع اختبار ذهني لحالتين.",
          en: "A function computes a discount with magic number 0.15, nested conditions, and variable x. Rewrite it cleanly with a named constant, guard clauses, and revealing names, mentally testing two cases.",
        },
        requirements: {
          ar: [
            "ثابت مسمى وحراس مبكرة واسم دالة كاشف.",
            "حالتا فحص: مؤهل وغير مؤهل بنتيجة متوقعة.",
          ],
          en: [
            "Named constant, guard clauses, revealing function name.",
            "Two check cases: eligible and not, with expected results.",
          ],
        },
        hint: {
          ar: "ابدأ بحارس عدم أهلية يرجع السعر كاملًا فورًا.",
          en: "Start with an ineligibility guard returning full price immediately.",
        },
        solution: {
          language: "python",
          code: "LOYALTY_DISCOUNT_RATE = 0.15\n\ndef price_after_loyalty_discount(total, customer_years):\n    if customer_years < 2:\n        return total\n    return total * (1 - LOYALTY_DISCOUNT_RATE)\n\nprint(price_after_loyalty_discount(200, 3))  # 170.0 eligible\nprint(price_after_loyalty_discount(200, 1))  # 200 not eligible",
          explanation: {
            ar: "شيفرة نظيفة بثابت وحارس واسم يكشف النية.",
            en: "Clean code with constant, guard, and intention-revealing name.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل دين تقني (Exercise: debt register)",
          en: "Exercise: technical debt register",
        },
        prompt: {
          ar: "لمنتج تتخيله اكتب ثلاثة ديون تقنية: وصف وسبب وكلفة فائدة وخطة سداد، ورتبها بأثرها على تغييرات قادمة.",
          en: "For an imagined product write three technical debts: description, reason, interest cost, repayment plan, ordered by impact on upcoming changes.",
        },
        requirements: {
          ar: [
            "ثلاثة ديون كاملة الحقول ومرتبة بمبرر.",
            "دين واحد واعٍ مقبول مؤقتًا بسبب عمل صريح.",
          ],
          en: [
            "Three debts with complete fields, ordered with justification.",
            "One conscious debt temporarily accepted for an explicit business reason.",
          ],
        },
        hint: {
          ar: "الفائدة تقاس ببطء تغييرات بعينها لا بشعور عام بالقبح.",
          en: "Interest is measured by slowness of specific changes, not a general feeling of ugliness.",
        },
        solution: {
          language: "python",
          code: 'debt = [\n    ("manual invoice export", "launch deadline", "finance loses a day monthly", "automate next quarter"),\n    ("duplicated pricing rules", "copy-paste growth", "price changes risky", "extract pricing module"),\n    ("no load tests", "small early load", "peak risk unknown", "add load test before campaign"),\n]\nfor item, reason, interest, plan in debt:\n    print(f"{item}: reason={reason}; interest={interest}; plan={plan}")',
          explanation: {
            ar: "سجل دين مرئي يجعل السداد قرارًا مرتبًا لا أمنية.",
            en: "A visible debt register making repayment an ordered decision, not a wish.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شيفرة تُقرأ أكثر مما تُكتب؛ الوضوح استثمار عائده فهم سريع.",
      "أسماء كاشفة ودوال صغيرة وحراس مبكرة قلب الشيفرة النظيفة.",
      "كل رائحة شيفرة تقنية إعادة هيكلة مقابلة بخطوات صغيرة خضراء.",
      "إعادة هيكلة بلا اختبارات مقامرة بسلوك المستخدمين.",
      "دين تقني مرئي يسدد بأثره على تغييرات قادمة لا بقبحه.",
    ],
    takeawaysEn: [
      "Code is read more than written; clarity invests in fast understanding.",
      "Revealing names, small functions, and guard clauses are clean code's heart.",
      "Each code smell has a refactoring technique in small green steps.",
      "Refactoring without tests gambles with user behavior.",
      "Visible technical debt is repaid by upcoming-change impact, not ugliness.",
    ],
    glossary: [
      {
        term: "شيفرة نظيفة (Clean Code)",
        definition: {
          ar: "شيفرة نظيفة: شيفرة مفهومة سريعًا وقابلة تعديل بثقة.",
          en: "Code quickly understood and confidently modified.",
        },
      },
      {
        term: "إعادة هيكلة (Refactoring)",
        definition: {
          ar: "إعادة هيكلة: تحسين بنية دون تغيير سلوك بخطوات صغيرة مختبرة.",
          en: "Improving structure without changing behavior, in small tested steps.",
        },
      },
      {
        term: "رائحة شيفرة (Code Smell)",
        definition: {
          ar: "رائحة شيفرة: إشارة بنية تكلف تغييرًا قادمًا عاليًا.",
          en: "Structure signal costing high upcoming change.",
        },
      },
      {
        term: "دين تقني (Technical Debt)",
        definition: {
          ar: "دين تقني: اختصار اليوم بفوائد صيانة غدًا.",
          en: "Today's shortcut with tomorrow's maintenance interest.",
        },
      },
      {
        term: "حارس مبكر (Guard Clause)",
        definition: {
          ar: "حارس مبكر: خروج مبكر عند فشل يفلطح تداخل الشروط.",
          en: "Early exit on failure flattening nested conditions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — clean code demo: reading cost dominates\nnames = {"d": "days? data? distance?", "days_since_last_login": "clear",\n         "process2": "process what?", "calculate_invoice_total": "clear"}\nfor name, verdict in names.items():\n    print(f"{name:28s} {verdict}")',
    quiz: [
      {
        questionAr: "تعليق نافع حقًا؟",
        questionEn: "A truly useful comment?",
        optionsAr: [
          "«نزيد العداد بواحد» فوق سطر زيادة واضح",
          "«مهلة البوابة 30 ثانية بفرض عقد المزود» يشرح لماذا",
          "«دالة مهمة» فوق كل دالة",
          "نسخ اسم الدالة تعليقًا",
        ],
        optionsEn: [
          "Increment counter by one above an obvious increment line",
          "Gateway timeout 30s imposed by provider contract, explaining why",
          "Important function above every function",
          "Copying the function name as a comment",
        ],
        answer: 1,
        explanationAr: "التعليق كنز حين يشرح سببًا أو قيدًا لا تراه الشيفرة.",
        explanationEn:
          "A comment is treasure when it explains a reason or constraint code cannot show.",
      },
      {
        questionAr: "تكرار منطق خصم في ثلاثة أماكن يتغير شهريًا. أول تقنية؟",
        questionEn:
          "Duplicated discount logic in three places changing monthly. First technique?",
        optionsAr: [
          "نسخ رابع للسرعة",
          "تعليق تحذير فقط",
          "استخراج دالة واحدة مصدر حقيقة محمية باختبارات",
          "إعادة كتابة النظام كله",
        ],
        optionsEn: [
          "A fourth copy for speed",
          "Only a warning comment",
          "Extract one function as source of truth, guarded by tests",
          "Rewrite the whole system",
        ],
        answer: 2,
        explanationAr: "تكرار متغير حتمًا ينسى نسخة؛ مصدر واحد ينهي الخطر.",
        explanationEn:
          "Changing duplication surely forgets a copy; one source ends the risk.",
      },
      {
        questionAr: "دين تقني واعٍ مشروع متى؟",
        questionEn: "Conscious technical debt is legitimate when?",
        optionsAr: [
          "اختصار صامت لا يعرفه أحد",
          "تراكم مهمل بلا سجل",
          "تجميد منتج سنة لتنظيفه",
          "قرار موثق بسبب عمل وخطة سداد ومالك",
        ],
        optionsEn: [
          "Silent shortcut nobody knows",
          "Neglected accumulation without a register",
          "Freezing product a year to clean it",
          "Documented decision with business reason, repayment plan, and owner",
        ],
        answer: 3,
        explanationAr: "الدين أداة عمل إن وُثق وسُدد؛ مهملًا يشل الفريق.",
        explanationEn:
          "Debt is a business tool if documented and repaid; neglected, it paralyzes the team.",
      },
      {
        questionAr: "إعادة هيكلة آمنة شرطها الأساس؟",
        questionEn: "Safe refactoring's core condition?",
        optionsAr: [
          "خطوات صغيرة واختبارات خضراء بعد كل خطوة دون تغيير سلوك",
          "تغيير بنية وسلوك معًا لسرعة",
          "حذف الاختبارات المزعجة",
          "خطوة عملاقة واحدة في عطلة",
        ],
        optionsEn: [
          "Small steps and green tests after each, without behavior change",
          "Changing structure and behavior together for speed",
          "Deleting annoying tests",
          "One giant step over a holiday",
        ],
        answer: 0,
        explanationAr:
          "فصل البنية عن السلوك وشبكة اختبارات يجعلان الخطوة آمنة قابلة عكس.",
        explanationEn:
          "Separating structure from behavior with a test net makes steps safe and reversible.",
      },
    ],
  },
  {
    slug: "version-control-collaboration",
    titleAr:
      "التحكم بالإصدارات والتعاون: فروع وطلبات دمج ومراجعة شيفرة (Version control and collaboration)",
    titleEn:
      "Version control and collaboration: branches, pull requests, and code review",
    summaryAr:
      "فريق بلا تحكم إصدارات منضبط يدهس عمل بعضه. ستتعلم سير عمل Git جماعيًا: فروع قصيرة العمر، رسائل التزام واضحة، طلبات دمج صغيرة، مراجعة شيفرة بناءة، حل تعارضات، وحماية الفرع الرئيس بفحوص آلية، فوق أساسيات Git التي تعرفها.",
    summaryEn:
      "A team without disciplined version control tramples each other's work. You will learn team Git workflow: short-lived branches, clear commit messages, small pull requests, constructive code review, conflict resolution, and protecting the main branch with automated checks, above the Git basics you know.",
    duration: "60 دقيقة",
    source: "https://git-scm.com/book/en/v2",
    prerequisitesAr: [
      "أساسيات Git: التزام وفرع ودمج ودفع وسحب.",
      "حساب GitHub أو منصة مشابهة للتجربة.",
      "كورس Git وGitHub يعمق الأداة؛ هنا تركيز تعاون فريق.",
    ],
    prerequisitesEn: [
      "Git basics: commit, branch, merge, push, pull.",
      "A GitHub or similar account for practice.",
      "The Git and GitHub course deepens the tool; here focus is team collaboration.",
    ],
    objectivesAr: [
      "اختيار استراتيجية فروع تناسب فريقًا وإصداراته.",
      "كتابة رسالة التزام تشرح لماذا لا ماذا فقط.",
      "فتح طلب دمج صغير قابل مراجعة بوصف وفحوص.",
      "مراجعة شيفرة زميل بملاحظات بناءة مرتبة بالأهمية.",
      "حل تعارض دمج وفهم أسبابه والوقاية منه.",
    ],
    objectivesEn: [
      "Choose a branching strategy fitting a team and its releases.",
      "Write a commit message explaining why, not only what.",
      "Open a small reviewable pull request with description and checks.",
      "Review a teammate's code with constructive prioritized comments.",
      "Resolve a merge conflict and understand its causes and prevention.",
    ],
    explanationAr: [
      "التحكم بالإصدارات (Version Control) ذاكرة الفريق وسجل قراراته: من غيّر ماذا ولماذا ومتى، وعودة آمنة لأي نقطة. Git موزع: كل مطور نسخة كاملة بتاريخها. قيمة جماعية تتحقق بسير عمل منضبط لا بالأداة وحدها: فرع رئيس محمي دائمًا قابل نشر، وفروع قصيرة العمر لميزات وإصلاحات.",
      "استراتيجيات فروع: GitHub Flow فرع رئيس وفروع ميزات قصيرة تُدمج بطلب دمج وتنشر؛ يناسب نشرًا مستمرًا. GitFlow فروع إصدار وتطوير وساخنة؛ يناسب إصدارات مجدولة ومنتجات منشورة بنسخ. فروع طويلة العمر تتراكم تعارضات وتبتعد عن الرئيس حتى يصبح دمجها مشروعًا مؤلمًا؛ قصّر عمر الفرع وادمج صغيرًا متكررًا.",
      "طلب الدمج (Pull Request) وحدة مراجعة ونقاش وفحوص آلية: وصف يشرح لماذا وكيف اختُبر، فروق صغيرة مركزة، وفحوص CI خضراء قبل دمج. طلب بألفي سطر لا يُراجع بل يُختم؛ طلب بمئتي سطر يُقرأ ويُناقش. قسّم عملًا كبيرًا طلبات متسلسلة كل منها آمن وحده.",
      "مراجعة الشيفرة (Code Review) بوابة جودة وتعلم لا محاكمة: صحح عيوبًا واقترح تحسينات وشارك معرفة واكشف افتراضات. ملاحظات مرتبة: مانع دمج لعيب أو أمن، اقتراح تحسين، وسؤال فهم. راجع الشيفرة لا الشخص، واشرح سببًا واقترح بديلًا، واشكر جهدًا جيدًا صراحة.",
    ],
    explanationEn: [
      "Version control is the team's memory and decision record: who changed what, why, and when, with safe return to any point. Git is distributed: every developer has a full copy with history. Team value comes from disciplined workflow, not the tool alone: a protected main branch always deployable, and short-lived branches for features and fixes.",
      "Branching strategies: GitHub Flow has a main branch and short feature branches merged by pull request and deployed; fits continuous deployment. GitFlow has release, develop, and hotfix branches; fits scheduled releases and versioned products. Long-lived branches accumulate conflicts and drift from main until merging them is a painful project; shorten branch life and merge small and often.",
      "A pull request is a unit of review, discussion, and automated checks: a description explaining why and how it was tested, small focused diffs, and green CI checks before merging. A two-thousand-line request is not reviewed but stamped; a two-hundred-line request is read and discussed. Split large work into sequential requests each safe alone.",
      "Code review is a quality and learning gate, not a trial: catch defects, suggest improvements, share knowledge, expose assumptions. Prioritized comments: merge-blocking for defect or security, improvement suggestion, and understanding question. Review code not the person, explain reasons and propose alternatives, and explicitly thank good work.",
    ],
    sections: [
      {
        title: {
          ar: "فروع قصيرة ورئيس محمي قابل نشر (Short branches, protected main)",
          en: "Short branches and a protected deployable main",
        },
        paragraphs: {
          ar: [
            "رئيس محمي بقواعد: لا دفع مباشر، طلب دمج ومراجعة وفحوص خضراء قبل دمج. هكذا يبقى الرئيس قابل نشر في أي لحظة لإصلاح عاجل، لا مكب تجارب نصف منتهية. فرع ميزة يعيش أيامًا لا أسابيع، ويُحدّث من الرئيس متكررًا لتقليل تعارضات.",
            "أعلام ميزات (Feature Flags) تسمح دمج شيفرة غير مكتملة للرئيس مخفية عن مستخدمين، فتقصر الفروع وتقل تعارضات. علم بلا خطة إزالة دين تقني؛ احذفه بعد إطلاق الميزة واستقرارها.",
          ],
          en: [
            "A protected main with rules: no direct push, pull request, review, and green checks before merging. Main stays deployable at any moment for an urgent fix, not a dump of half-finished experiments. A feature branch lives days not weeks, updated from main frequently to reduce conflicts.",
            "Feature flags allow merging incomplete code to main hidden from users, shortening branches and reducing conflicts. A flag without a removal plan is technical debt; delete it after the feature launches and stabilizes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'workflow = [\n    "branch from main: feat/deadline-reminder",\n    "small commits with why-messages",\n    "open pull request: description + test evidence",\n    "CI checks green + one review approval",\n    "merge to protected main, delete branch",\n    "deploy main continuously",\n]\nfor i, step in enumerate(workflow, 1):\n    print(f"{i}. {step}")',
          explanation: {
            ar: "سير عمل GitHub Flow من فرع قصير إلى نشر مستمر.",
            en: "GitHub Flow workflow from short branch to continuous deployment.",
          },
          expectedOutput:
            "1. branch from main: feat/deadline-reminder\n2. small commits with why-messages\n3. open pull request: description + test evidence\n4. CI checks green + one review approval\n5. merge to protected main, delete branch\n6. deploy main continuously",
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية فروع؟ (Decision: which branching strategy?)",
            en: "Decision: which branching strategy?",
          },
          headers: {
            ar: ["السياق", "الاستراتيجية", "السبب"],
            en: ["Context", "Strategy", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نشر مستمر ويب وفريق واحد",
                "GitHub Flow",
                "رئيس قابل نشر وفروع قصيرة وطلبات دمج",
              ],
              cellsEn: [
                "Continuous web deployment, one team",
                "GitHub Flow",
                "Deployable main, short branches, pull requests",
              ],
            },
            {
              cellsAr: [
                "إصدارات مجدولة ونسخ مدعومة",
                "GitFlow",
                "فروع إصدار وإصلاح ساخن لنسخ حية",
              ],
              cellsEn: [
                "Scheduled releases, supported versions",
                "GitFlow",
                "Release and hotfix branches for live versions",
              ],
            },
            {
              cellsAr: [
                "فريق كبير ودمج متكرر جدًا",
                "تطوير على الرئيس بأعلام ميزات",
                "تقليل فروع وتعارضات بتكامل مستمر",
              ],
              cellsEn: [
                "Large team, very frequent merging",
                "Trunk-based with feature flags",
                "Fewer branches and conflicts via continuous integration",
              ],
            },
            {
              cellsAr: [
                "تجربة بحثية غير مؤكدة",
                "فرع تجريبي محدد عمر",
                "عزل تجربة بقرار دمج أو حذف صريح",
              ],
              cellsEn: [
                "Uncertain research experiment",
                "Time-boxed experiment branch",
                "Isolating experiment with explicit merge-or-delete decision",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فرع عمره شهر قنبلة تعارضات",
            en: "Warning: a month-old branch is a conflict bomb",
          },
          body: {
            ar: "ابتعاد طويل عن رئيس متغير يجعل الدمج مؤلمًا ومخاطرًا؛ ادمج صغيرًا متكررًا.",
            en: "Long drift from a changing main makes merging painful and risky; merge small and often.",
          },
        },
      },
      {
        title: {
          ar: "رسائل التزام وطلبات دمج صغيرة (Commits and small PRs)",
          en: "Commit messages and small pull requests",
        },
        paragraphs: {
          ar: [
            "رسالة التزام جيدة عنوان آمر قصير وجسم يشرح لماذا وسياقًا ومرجع قضية: «امنع خصمًا مكررًا بمفتاح عدم تكرار» لا «إصلاحات». بعد سنة يقرأ فريق تاريخًا فيفهم قرارات لا ألغازًا. التزام واحد تغيير منطقي واحد قابل عكس وحده عند كسر.",
            "وصف طلب دمج: مشكلة وحل وكيف اختُبر ومخاطر وصور واجهة إن وجدت. مراجع يفهم قصدًا في دقائق يراجع بعمق؛ مراجع يخمن قصدًا يختم أو يعطل. طلبات صغيرة متسلسلة تسرع مراجعة ودمجًا ونشرًا وتقلل نطاق انفجار عيب.",
          ],
          en: [
            "A good commit message has a short imperative title and a body explaining why, context, and issue reference: prevent duplicate charge with idempotency key, not fixes. A year later a team reads history understanding decisions, not riddles. One commit is one logical change reversible alone when it breaks.",
            "Pull request description: problem, solution, how tested, risks, and interface screenshots if any. A reviewer understanding intent in minutes reviews deeply; one guessing intent stamps or blocks. Small sequential requests speed review, merging, and deployment, and shrink a defect's blast radius.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'commits = [\n    "fix: prevent duplicate charge with idempotency key",\n    "feat: add deadline reminder banner",\n    "test: cover refund failure path",\n    "docs: record ADR for one-database decision",\n]\nfor message in commits:\n    print("-", message)\nprint("why-messages turn history into decision record")',
          explanation: {
            ar: "رسائل التزام تشرح لماذا وتصنف نوع التغيير.",
            en: "Commit messages explaining why and classifying change type.",
          },
          expectedOutput:
            "- fix: prevent duplicate charge with idempotency key\n- feat: add deadline reminder banner\n- test: cover refund failure path\n- docs: record ADR for one-database decision\nwhy-messages turn history into decision record",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: طلب دمج يُقرأ في جلسة واحدة",
            en: "Tip: a pull request readable in one sitting",
          },
          body: {
            ar: "مئتا سطر مركز تُراجع بعمق؛ ألفا سطر تُختم بلا قراءة حقيقية.",
            en: "Two hundred focused lines are reviewed deeply; two thousand are stamped without real reading.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة بناءة وتعارضات دمج (Review and conflicts)",
          en: "Constructive review and merge conflicts",
        },
        paragraphs: {
          ar: [
            "ملاحظة مراجعة بناءة محددة بسبب وبديل: «هذا الاستعلام داخل حلقة يسبب N+1 عند ألف طلب؛ اجلبه دفعة واحدة قبل الحلقة» لا «شيفرة سيئة». صنف ملاحظاتك مانعًا واقتراحًا وسؤالًا، واعترف بما أعجبك. مراجعة سريعة محترمة تحفظ تدفق فريق؛ انتظار أيام يقتل فروعًا قصيرة.",
            "تعارض دمج (Merge Conflict) يحدث حين يعدل فرعان أسطرًا متقاربة؛ Git يطلب قرارًا بشريًا. حلّه بفهم قصد الطرفين لا اختيار أعمى، ثم اختبار بعد حل. وقاية: فروع قصيرة وتحديث متكرر وتقسيم ملفات بمسؤوليات واضحة وتواصل قبل لمس منطقة مشتركة.",
          ],
          en: [
            "A constructive review comment is specific with reason and alternative: this query inside a loop causes N+1 at a thousand requests; fetch it in one batch before the loop, not bad code. Classify comments as blocker, suggestion, and question, and acknowledge what you liked. Fast respectful review preserves team flow; waiting days kills short branches.",
            "A merge conflict occurs when two branches modify nearby lines; Git asks for a human decision. Resolve it by understanding both sides' intent, not blind choice, then test after resolving. Prevention: short branches, frequent updates, file division by clear responsibilities, and communication before touching a shared area.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'review = [\n    ("BLOCKER", "query in loop causes N+1 at 1000 requests; batch it"),\n    ("SUGGESTION", "extract predicate is_eligible for readability"),\n    ("QUESTION", "why 30s timeout here? provider contract?"),\n    ("PRAISE", "failure-path tests are thorough"),\n]\nfor kind, comment in review:\n    print(f"{kind:12s} {comment}")',
          explanation: {
            ar: "ملاحظات مراجعة مصنفة بالأهمية وبناءة السبب.",
            en: "Review comments classified by importance with constructive reasons.",
          },
          expectedOutput:
            "BLOCKER      query in loop causes N+1 at 1000 requests; batch it\nSUGGESTION   extract predicate is_eligible for readability\nQUESTION     why 30s timeout here? provider contract?\nPRAISE       failure-path tests are thorough",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: راجع الشيفرة لا الشخص",
            en: "Note: review code, not the person",
          },
          body: {
            ar: "نقد محدد بسبب وبديل يعلم ويصلح؛ نقد شخصي يغلق نقاشًا ويخفي عيوبًا لاحقة.",
            en: "Specific criticism with reason and alternative teaches and fixes; personal criticism closes discussion and hides later defects.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دفع مباشر للرئيس بلا مراجعة",
          en: "Mistake: direct push to main without review",
        },
        body: {
          ar: "رئيس غير محمي مكب تجارب يكسر نشرًا عاجلًا؛ احمه بطلبات وفحوص.",
          en: "Unprotected main is an experiment dump breaking urgent deployment; protect it with requests and checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلب دمج عملاق بعد شهر عمل",
          en: "Mistake: giant pull request after a month",
        },
        body: {
          ar: "لا يُراجع بعمق ويتعارض بكل شيء؛ قسّم طلبات صغيرة متسلسلة آمنة.",
          en: "Not reviewed deeply and conflicts with everything; split into small safe sequential requests.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حل تعارض باختيار طرف أعمى",
          en: "Mistake: resolving conflict by blind side choice",
        },
        body: {
          ar: "اختيار أعمى يحذف قصد زميل بصمت؛ افهم الطرفين واختبر بعد حل.",
          en: "Blind choice silently deletes a teammate's intent; understand both sides and test after resolving.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة سير عمل فريق (Exercise: team workflow plan)",
          en: "Exercise: team workflow plan",
        },
        prompt: {
          ar: "لفريق أربعة ينشر ويب أسبوعيًا صمم سير عمل: استراتيجية فروع وقواعد حماية رئيس وحجم طلب دمج وفحوص إلزامية.",
          en: "For a team of four deploying web weekly design a workflow: branching strategy, main protection rules, pull request size, and mandatory checks.",
        },
        requirements: {
          ar: [
            "استراتيجية مبررة بسياق نشر الفريق.",
            "قواعد حماية رئيس وفحوص آلية صريحة.",
          ],
          en: [
            "Strategy justified by the team's deployment context.",
            "Explicit main protection rules and automated checks.",
          ],
        },
        hint: {
          ar: "نشر أسبوعي وفريق صغير يناسبانه GitHub Flow غالبًا.",
          en: "Weekly deployment and a small team usually fit GitHub Flow.",
        },
        solution: {
          language: "python",
          code: 'workflow = {\n    "strategy": "GitHub Flow: short feature branches from main",\n    "main protection": "no direct push; PR + 1 review + green CI",\n    "PR size": "target < 300 lines, split larger work",\n    "checks": "lint, type-check, unit tests, build",\n    "release": "merge to main deploys staging; tag deploys production",\n}\nfor key, value in workflow.items():\n    print(f"{key:18s} {value}")',
          explanation: {
            ar: "سير عمل فريق بسيط محمي بفحوص ومراجعة.",
            en: "Simple team workflow protected by checks and review.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع مقطع شيفرة (Exercise: review a code snippet)",
          en: "Exercise: review a code snippet",
        },
        prompt: {
          ar: "راجع ذهنيًا دالة تجلب مستخدمين باستعلام داخل حلقة وتخزن كلمات مرور نصيًا وتتجاهل أخطاء. اكتب ثلاث ملاحظات مصنفة مانع/اقتراح/سؤال بسبب وبديل.",
          en: "Mentally review a function fetching users with a query in a loop, storing passwords in plain text, and ignoring errors. Write three classified comments blocker/suggestion/question with reason and alternative.",
        },
        requirements: {
          ar: [
            "ملاحظة أمنية مانعة لكلمات المرور النصية.",
            "كل ملاحظة بسبب وبديل مقترح لا نقد عام.",
          ],
          en: [
            "Blocking security comment for plain-text passwords.",
            "Each comment with reason and proposed alternative, not general criticism.",
          ],
        },
        hint: {
          ar: "كلمات مرور تُجزأ بـArgon2id ولا تُخزن نصيًا أبدًا.",
          en: "Passwords are hashed with Argon2id, never stored in plain text.",
        },
        solution: {
          language: "python",
          code: 'review = [\n    "BLOCKER: plain-text passwords; hash with Argon2id and force reset.",\n    "BLOCKER: query in loop is N+1; fetch users in one batched query.",\n    "QUESTION: errors ignored here; should failure alert or retry?",\n]\nfor comment in review:\n    print("-", comment)',
          explanation: {
            ar: "مراجعة مصنفة تحمي أمنًا وأداء ووضوح فشل.",
            en: "Classified review protecting security, performance, and failure clarity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رئيس محمي قابل نشر دائمًا وفروع قصيرة العمر قلب تعاون Git.",
      "رسالة التزام تشرح لماذا تحوّل التاريخ سجل قرارات.",
      "طلب دمج صغير يُراجع بعمق؛ عملاق يُختم بلا قراءة.",
      "مراجعة بناءة مصنفة تعلم وتصلح دون محاكمة أشخاص.",
      "تعارض دمج يُحل بفهم قصد الطرفين واختبار بعد حل.",
    ],
    takeawaysEn: [
      "A protected always-deployable main and short-lived branches are Git collaboration's heart.",
      "A why commit message turns history into a decision record.",
      "A small pull request is reviewed deeply; a giant is stamped unread.",
      "Classified constructive review teaches and fixes without trying people.",
      "A merge conflict is resolved by understanding both intents and testing after.",
    ],
    glossary: [
      {
        term: "طلب دمج (Pull Request)",
        definition: {
          ar: "طلب دمج: وحدة مراجعة ونقاش وفحوص قبل دمج فرع.",
          en: "Unit of review, discussion, and checks before merging a branch.",
        },
      },
      {
        term: "مراجعة شيفرة (Code Review)",
        definition: {
          ar: "مراجعة شيفرة: فحص زميل لتغيير قبل دمجه جودة وتعلمًا.",
          en: "Peer examination of a change before merging, for quality and learning.",
        },
      },
      {
        term: "تعارض دمج (Merge Conflict)",
        definition: {
          ar: "تعارض دمج: تعديلات متقاربة بفرعين تحتاج قرارًا بشريًا.",
          en: "Nearby edits in two branches needing a human decision.",
        },
      },
      {
        term: "علم ميزة (Feature Flag)",
        definition: {
          ar: "علم ميزة: إخفاء شيفرة مدمجة عن مستخدمين حتى إطلاقها.",
          en: "Hiding merged code from users until its launch.",
        },
      },
      {
        term: "فرع رئيس محمي (Protected Main)",
        definition: {
          ar: "فرع رئيس محمي: رئيس لا يُدفع له مباشرة ويشترط مراجعة وفحوصًا.",
          en: "Main with no direct push, requiring review and checks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — collaboration demo: PR size vs review depth\nfor lines in (150, 400, 2000):\n    verdict = "deep review" if lines <= 300 else "skim" if lines <= 800 else "rubber stamp"\n    print(f"PR {lines:5d} lines -> {verdict}")',
    quiz: [
      {
        questionAr: "فرع ميزة عمره شهر ورئيس تغير كثيرًا. الخطر الأكبر؟",
        questionEn:
          "A feature branch is a month old and main changed a lot. Biggest risk?",
        optionsAr: [
          "الفرع يصبح أسرع تلقائيًا",
          "لا خطر إطلاقًا",
          "تعارضات دمج مؤلمة وابتعاد يجعل الدمج مشروعًا",
          "الرئيس يحذف نفسه",
        ],
        optionsEn: [
          "The branch automatically becomes faster",
          "No risk at all",
          "Painful merge conflicts and drift making merging a project",
          "Main deletes itself",
        ],
        answer: 2,
        explanationAr: "فروع قصيرة ودمج صغير متكرر يقللان تعارضات وابتعادًا.",
        explanationEn:
          "Short branches and small frequent merging reduce conflicts and drift.",
      },
      {
        questionAr: "طلب دمج بألفي سطر بعد شهر عمل. المشكلة الأساسية؟",
        questionEn:
          "A two-thousand-line pull request after a month. Core problem?",
        optionsAr: [
          "مراجعون يحبون الطلبات العملاقة",
          "لا يُراجع بعمق بل يُختم، ونطاق انفجار عيبه ضخم",
          "الفحوص الآلية تلغي المراجعة",
          "الحجم يضمن الجودة",
        ],
        optionsEn: [
          "Reviewers love giant requests",
          "Not reviewed deeply but stamped, with a huge defect blast radius",
          "Automated checks abolish review",
          "Size guarantees quality",
        ],
        answer: 1,
        explanationAr: "قسّم عملًا كبيرًا طلبات صغيرة متسلسلة آمنة كل منها.",
        explanationEn:
          "Split large work into small sequential requests each safe alone.",
      },
      {
        questionAr: "ملاحظة مراجعة بناءة؟",
        questionEn: "A constructive review comment?",
        optionsAr: [
          "«استعلام داخل حلقة يسبب N+1 عند ألف طلب؛ اجلبه دفعة واحدة»",
          "«شيفرة سيئة» بلا سبب",
          "«أعد كتابة كل شيء» بلا بديل",
          "صمت ثم رفض مفاجئ",
        ],
        optionsEn: [
          "Query in loop causes N+1 at a thousand requests; fetch it in one batch",
          "Bad code with no reason",
          "Rewrite everything with no alternative",
          "Silence then sudden rejection",
        ],
        answer: 0,
        explanationAr: "محددة بسبب وبديل وتصنيف أهمية، تراجع شيفرة لا شخصًا.",
        explanationEn:
          "Specific with reason, alternative, and importance class, reviewing code not person.",
      },
      {
        questionAr: "حل تعارض دمج سليم؟",
        questionEn: "Sound merge conflict resolution?",
        optionsAr: [
          "اختيار طرفي دائمًا بلا قراءة",
          "حذف ملف زميل كاملًا",
          "دمج بلا اختبار بعده",
          "فهم قصد الطرفين ودمج واعٍ واختبار بعد حل",
        ],
        optionsEn: [
          "Always choose my side unread",
          "Delete the teammate's whole file",
          "Merge with no test after",
          "Understand both intents, conscious merge, test after resolving",
        ],
        answer: 3,
        explanationAr: "اختيار أعمى يحذف قصد زميل بصمت ويكسر سلوكًا خفيًا.",
        explanationEn:
          "Blind choice silently deletes a teammate's intent and breaks hidden behavior.",
      },
    ],
  },
  {
    slug: "testing-verification-validation",
    titleAr:
      "اختبار البرمجيات والتحقق والمصادقة: مستويات وتصميم حالات (Testing, verification, validation)",
    titleEn:
      "Software testing, verification, and validation: levels and test design",
    summaryAr:
      "اختبار جيد يثبت جودة ويكشف عيوبًا قبل مستخدمين، لا يطارد تغطية شكلية. ستتعلم مستويات اختبار من وحدة إلى قبول، وهرم الاختبارات، وتصميم حالات بتقسيم تكافؤ وقيم حدية، واختبار صندوق أسود وأبيض، وقياس تغطية بوعي حدودها.",
    summaryEn:
      "Good testing proves quality and reveals defects before users, not chasing formal coverage. You will learn test levels from unit to acceptance, the test pyramid, test design by equivalence partitioning and boundary values, black-box and white-box testing, and measuring coverage aware of its limits.",
    duration: "65 دقيقة",
    source: "https://testing.googleblog.com/",
    prerequisitesAr: [
      "شيفرة نظيفة ودوال صغيرة قابلة اختبار.",
      "معايير قبول قصص مستخدم كأساس اختبار قبول.",
      "كورس اختبار متخصص لاحق يعمق هذا المدخل.",
    ],
    prerequisitesEn: [
      "Clean code and small testable functions.",
      "User story acceptance criteria as acceptance test basis.",
      "A later specialized testing course deepens this introduction.",
    ],
    objectivesAr: [
      "التمييز بين تحقق ومصادقة ومستويات اختبار أربعة.",
      "تطبيق هرم اختبارات بتوازن سرعة وثقة وكلفة.",
      "تصميم حالات بتقسيم تكافؤ وقيم حدية وجدول قرار.",
      "كتابة اختبار وحدة بعزل تبعيات وبدائل اختبار.",
      "تفسير تغطية شيفرة وحدودها دون عبادة رقم.",
    ],
    objectivesEn: [
      "Distinguish verification, validation, and four test levels.",
      "Apply the test pyramid balancing speed, confidence, and cost.",
      "Design cases by equivalence partitioning, boundary values, and decision tables.",
      "Write a unit test isolating dependencies with test doubles.",
      "Interpret code coverage and its limits without worshipping a number.",
    ],
    explanationAr: [
      "اختبار البرمجيات (Software Testing) تنفيذ نظام أو مكون بمدخلات مخططة ومقارنة مخرجات متوقعة لكشف عيوب وبناء ثقة. التحقق (Verification) بناء المنتج صحيحًا مقابل مواصفة، والمصادقة (Validation) بناء المنتج الصحيح مقابل حاجة مستخدم. اختبار لا يثبت غياب عيوب؛ يقلل خطرًا بمستوى مقبول وموثق.",
      "مستويات اختبار: وحدة (Unit) دالة أو صنف بعزل، تكامل (Integration) تفاعل مكونات وقاعدة بيانات وAPI، نظام (System) منتج كامل ببيئة شبيهة إنتاج، وقبول (Acceptance) معايير قصص وحاجة مستخدم. كل مستوى يكشف عيوبًا لا يراها غيره: وحدة سليمة قد تتكامل خطأ، ونظام متكامل قد يرفضه مستخدم.",
      "هرم الاختبارات (Test Pyramid): قاعدة واسعة اختبارات وحدة سريعة رخيصة، طبقة وسطى تكامل أقل، قمة صغيرة اختبارات طرف لطرف (End-to-End) بطيئة هشة لكنها تثبت رحلات حاسمة. هرم مقلوب بمعظم اختبارات واجهة بطيئة يعني تغذية راجعة متأخرة وصيانة مؤلمة وثقة زائفة.",
      "تصميم حالات ذكي يقلل انفجار تركيبات: تقسيم تكافؤ (Equivalence Partitioning) مجموعات مدخلات تتصرف مثلًا تختار ممثلًا منها، قيم حدية (Boundary Values) أطراف نطاقات حيث تسكن عيوب، وجدول قرار لقواعد متراكبة. تغطية شيفرة (Coverage) نسبة أسطر أو فروع منفذة؛ تغطية عالية بلا تأكيدات قوية مسرحية، ومنخفضة في منطق حرج خطر صامت.",
    ],
    explanationEn: [
      "Software testing executes a system or component with planned inputs and compares expected outputs to reveal defects and build confidence. Verification is building the product right against a specification; validation is building the right product against user need. Testing does not prove absence of defects; it reduces risk to an acceptable documented level.",
      "Test levels: unit, a function or class in isolation; integration, interaction of components, database, and API; system, the complete product in a production-like environment; acceptance, story criteria and user need. Each level reveals defects others miss: a sound unit may integrate wrongly, and an integrated system may be rejected by users.",
      "The test pyramid: a wide base of fast cheap unit tests, a middle layer of fewer integration tests, and a small top of slow fragile end-to-end tests proving critical journeys. An inverted pyramid with mostly slow interface tests means late feedback, painful maintenance, and false confidence.",
      "Smart test design reduces combination explosion: equivalence partitioning groups inputs behaving alike and picks a representative; boundary values test range edges where defects live; decision tables handle stacked rules. Code coverage is the share of lines or branches executed; high coverage without strong assertions is theater, and low coverage in critical logic is silent risk.",
    ],
    sections: [
      {
        title: {
          ar: "هرم اختبارات وتوازن مستويات (Test pyramid)",
          en: "Test pyramid and level balance",
        },
        paragraphs: {
          ar: [
            "اختبار وحدة يعمل بميلي ثوانٍ ويحدد موضع كسر بدقة؛ اختبار طرف لطرف يعمل بدقائق ويفشل لأسباب شبكة وتوقيت وواجهة. ابنِ معظم ثقتك وحدة وتكاملًا سريعين في CI عند كل تغيير، واحتفظ بطرف لطرف لرحلات مال وتسجيل وشراء حاسمة فقط.",
            "بدائل اختبار (Test Doubles): وهمي (Fake) تحقيق مبسط يعمل، ومحاكاة (Mock) تتحقق تفاعلات، وعنصر نائب (Stub) يرد قيمًا جاهزة. عزل وحدة عن قاعدة بيانات وشبكة يجعل اختبارها سريعًا وحتميًا، لكن تكاملًا حقيقيًا يبقى لازمًا لإثبات أسلاك فعلية.",
          ],
          en: [
            "A unit test runs in milliseconds and pinpoints breakage precisely; an end-to-end test runs in minutes and fails for network, timing, and interface reasons. Build most confidence from fast unit and integration tests in CI on every change, reserving end-to-end for critical money, login, and purchase journeys only.",
            "Test doubles: a fake is a simplified working implementation, a mock verifies interactions, a stub returns canned values. Isolating a unit from database and network makes its test fast and deterministic, but real integration remains necessary to prove actual wiring.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pyramid = [("unit", 70, "ms, precise"), ("integration", 20, "seconds, wiring"),\n           ("end-to-end", 10, "minutes, critical journeys")]\nfor level, share, note in pyramid:\n    print(f"{level:14s} {share:3d}%  {note}")\nprint("wide fast base, small slow top")',
          explanation: {
            ar: "هرم اختبارات بنسب إرشادية وسرعة كل مستوى.",
            en: "Test pyramid with indicative shares and each level's speed.",
          },
          expectedOutput:
            "unit            70%  ms, precise\nintegration     20%  seconds, wiring\nend-to-end      10%  minutes, critical journeys\nwide fast base, small slow top",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى اختبار؟ (Decision: which test level?)",
            en: "Decision: which test level?",
          },
          headers: {
            ar: ["ما تريد إثباته", "المستوى", "مثال"],
            en: ["What to prove", "Level", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "حساب خصم صحيح بحدود أهلية",
                "وحدة",
                "دالة خصم بقيم حدية وتأكيدات",
              ],
              cellsEn: [
                "Discount calculation correct at eligibility boundaries",
                "Unit",
                "Discount function with boundary values and assertions",
              ],
            },
            {
              cellsAr: [
                "طلب يُحفظ ويُقرأ من قاعدة بيانات",
                "تكامل",
                "خدمة طلبات مع قاعدة اختبار حقيقية",
              ],
              cellsEn: [
                "Order saved and read from database",
                "Integration",
                "Order service with a real test database",
              ],
            },
            {
              cellsAr: [
                "رحلة شراء كاملة من متصفح لدفع",
                "طرف لطرف",
                "تسجيل وبحث ودفع وتأكيد",
              ],
              cellsEn: [
                "Complete purchase journey browser to payment",
                "End-to-end",
                "Login, search, pay, confirmation",
              ],
            },
            {
              cellsAr: [
                "مستخدم يقبل ميزة بحاجته الحقيقية",
                "قبول",
                "معايير قصة مع مالك منتج ومستخدمين",
              ],
              cellsEn: [
                "User accepts feature against real need",
                "Acceptance",
                "Story criteria with product owner and users",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هرم مقلوب تغذية راجعة متأخرة",
            en: "Warning: inverted pyramid, late feedback",
          },
          body: {
            ar: "معظم اختبارات واجهة بطيئة هشة تعني اكتشاف كسر متأخرًا وصيانة مؤلمة.",
            en: "Mostly slow fragile interface tests mean late breakage discovery and painful maintenance.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم تكافؤ وقيم حدية (Equivalence and boundaries)",
          en: "Equivalence partitioning and boundary values",
        },
        paragraphs: {
          ar: [
            "حقل عمر مقبول 18 إلى 65: فئات تكافؤ أقل من 18 مرفوض، و18-65 مقبول، وأكثر من 65 مرفوض؛ ممثل من كل فئة يكفي مبدئيًا. قيم حدية تختبر 17 و18 و19 و64 و65 و66 حيث أخطاء أقل من أو يساوي تسكن. اختبار عشوائي بقيم وسطى مريحة يفوّت حدودًا خطرة.",
            "جدول قرار لقواعد متراكبة: خصم بحسب عضوية ومبلغ وموسم؛ كل تركيبة صف بنتيجة متوقعة يكشف قواعد متناقضة أو منسية قبل شيفرة. تصميم حالات وثيقة تفكير لا مجرد قائمة تنفيذ لاحقة.",
          ],
          en: [
            "An age field accepting 18 to 65: equivalence classes under 18 rejected, 18-65 accepted, over 65 rejected; one representative per class suffices initially. Boundary values test 17, 18, 19, 64, 65, 66 where less-than-or-equal errors live. Random testing with comfortable middle values misses dangerous boundaries.",
            "A decision table for stacked rules: discount by membership, amount, and season; each combination is a row with expected result revealing contradictory or forgotten rules before code. Test design is a thinking document, not merely a later execution list.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def age_accepted(age):\n    return 18 <= age <= 65\n\nfor age in (17, 18, 19, 40, 64, 65, 66):\n    print(age, "accepted" if age_accepted(age) else "rejected")\nprint("boundaries 17/18 and 65/66 are where defects live")',
          explanation: {
            ar: "قيم حدية حول نطاق عمر مقبول تكشف أخطاء مقارنة.",
            en: "Boundary values around an accepted age range revealing comparison errors.",
          },
          expectedOutput:
            "17 rejected\n18 accepted\n19 accepted\n40 accepted\n64 accepted\n65 accepted\n66 rejected\nboundaries 17/18 and 65/66 are where defects live",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الحدود والفشل قبل الوسط المريح",
            en: "Tip: test boundaries and failure before the comfortable middle",
          },
          body: {
            ar: "عيوب تسكن أطراف نطاقات وحالات فشل، لا قيمًا وسطى سعيدة.",
            en: "Defects live at range edges and failure cases, not happy middle values.",
          },
        },
      },
      {
        title: {
          ar: "تغطية بوعي وصندوق أسود وأبيض (Coverage, black and white box)",
          en: "Coverage awareness, black-box and white-box",
        },
        paragraphs: {
          ar: [
            "صندوق أسود (Black-Box) يختبر سلوكًا من مواصفة دون معرفة بنية داخلية؛ صندوق أبيض (White-Box) يصمم حالات من فروع شيفرة ومساراتها. يكملان بعضهما: أسود يكشف متطلبًا منسيًا، وأبيض يكشف فرعًا ميتًا أو معالجة خطأ لا تُبلغ.",
            "تغطية 100% بلا تأكيدات (Assertions) قوية لا تثبت شيئًا؛ شيفرة منفذة قد تحسب خطأ ولا يلاحظ اختبار. قس تغطية فروع في منطق حرج، وراجع جودة تأكيدات وحالات فشل، واجعل رقم تغطية إشارة تحقيق لا هدفًا يُلاعب باختبارات فارغة.",
          ],
          en: [
            "Black-box tests behavior from specification without internal structure knowledge; white-box designs cases from code branches and paths. They complement each other: black-box reveals a forgotten requirement; white-box reveals a dead branch or unreachable error handling.",
            "100% coverage without strong assertions proves nothing; executed code may compute wrongly and no test notices. Measure branch coverage in critical logic, review assertion quality and failure cases, and make the coverage number an investigation signal, not a goal gamed by empty tests.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def discount(total, member):\n    if member and total >= 500:\n        return total * 0.9\n    return total\n\n# strong assertions, not just execution\nassert discount(600, True) == 540\nassert discount(600, False) == 600\nassert discount(100, True) == 100\nprint("branch cases pass with strong assertions")',
          explanation: {
            ar: "اختبارات فروع بتأكيدات قوية لا تنفيذ شكلي.",
            en: "Branch tests with strong assertions, not formal execution.",
          },
          expectedOutput: "branch cases pass with strong assertions",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تغطية إشارة تحقيق لا هدف مقدس",
            en: "Note: coverage is an investigation signal, not a sacred goal",
          },
          body: {
            ar: "رقم عالٍ باختبارات فارغة مسرحية؛ منطق حرج منخفض تغطية خطر يستحق تحقيقًا.",
            en: "A high number with empty tests is theater; critical logic with low coverage is risk deserving investigation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار مسار سعيد فقط",
          en: "Mistake: testing only the happy path",
        },
        body: {
          ar: "فشل وحدود وتكرار وانقطاع مصادر حوادث إنتاج؛ صمم حالاتها صراحة.",
          en: "Failure, boundaries, duplication, and drops source production incidents; design their cases explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة تغطية 100% باختبارات فارغة",
          en: "Mistake: chasing 100% coverage with empty tests",
        },
        body: {
          ar: "تنفيذ بلا تأكيد قوي لا يثبت صحة؛ جودة حالات أهم من رقم.",
          en: "Execution without strong assertion proves no correctness; case quality matters more than the number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبارات هشة تعتمد ترتيبًا ووقتًا وشبكة",
          en: "Mistake: fragile tests depending on order, time, and network",
        },
        body: {
          ar: "اختبار يفشل عشوائيًا يُتجاهل ثم يخفي كسرًا حقيقيًا؛ اجعله حتميًا معزولًا.",
          en: "A randomly failing test gets ignored then hides real breakage; make it deterministic and isolated.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم حالات لحقل كمية (Exercise: design quantity cases)",
          en: "Exercise: design cases for a quantity field",
        },
        prompt: {
          ar: "حقل كمية طلب يقبل 1 إلى 10 وحدات. صمم فئات تكافؤ وقيمًا حدية ونتائج متوقعة، واكتب اختبارات Python بتأكيدات.",
          en: "An order quantity field accepts 1 to 10 units. Design equivalence classes and boundary values with expected results, and write Python tests with assertions.",
        },
        requirements: {
          ar: [
            "فئات تكافؤ ثلاث على الأقل وقيم حدية حول الطرفين.",
            "تأكيدات قوية لكل حالة لا تنفيذ فقط.",
          ],
          en: [
            "At least three equivalence classes and boundary values around both ends.",
            "Strong assertions per case, not execution only.",
          ],
        },
        hint: {
          ar: "حدود: 0 و1 و2 و9 و10 و11 وسالب وكسر إن أمكن.",
          en: "Boundaries: 0, 1, 2, 9, 10, 11, negative, and fraction if possible.",
        },
        solution: {
          language: "python",
          code: 'def quantity_valid(q):\n    return isinstance(q, int) and 1 <= q <= 10\n\ncases = [(0, False), (1, True), (2, True), (5, True),\n         (9, True), (10, True), (11, False), (-1, False)]\nfor value, expected in cases:\n    assert quantity_valid(value) == expected, value\nprint("all boundary cases pass")',
          explanation: {
            ar: "حالات حدية بتأكيدات حول نطاق كمية مقبول.",
            en: "Boundary cases with assertions around an accepted quantity range.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هرم اختبارات لمنصة دفع (Exercise: pyramid for payments)",
          en: "Exercise: test pyramid for a payment platform",
        },
        prompt: {
          ar: "صمم خطة اختبار منصة دفع: أمثلة وحدة وتكامل وطرف لطرف وقبول، ونسب تقريبية وسبب توازنها.",
          en: "Design a payment platform test plan: unit, integration, end-to-end, and acceptance examples, approximate shares, and balance reasoning.",
        },
        requirements: {
          ar: [
            "مثال ملموس لكل مستوى من الأربعة.",
            "رحلة طرف لطرف حاسمة واحدة على الأقل بمال حقيقي المسار.",
          ],
          en: [
            "A concrete example per each of the four levels.",
            "At least one critical end-to-end journey on a real money path.",
          ],
        },
        hint: {
          ar: "وحدة لحساب رسوم، تكامل لبوابة وهمية أو بيئة اختبار، قبول لمعايير قصة استرداد.",
          en: "Unit for fee calculation, integration for a fake gateway or test environment, acceptance for refund story criteria.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    ("unit 70%", "fee and discount calculation boundaries"),\n    ("integration 20%", "payment service with gateway sandbox and database"),\n    ("end-to-end 10%", "login -> checkout -> pay -> receipt journey"),\n    ("acceptance", "refund story criteria with product owner"),\n]\nfor level, example in plan:\n    print(f"{level:18s} {example}")',
          explanation: {
            ar: "خطة اختبار متوازنة بسرعة وثقة وكلفة صيانة.",
            en: "Balanced test plan by speed, confidence, and maintenance cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار يقلل خطرًا موثقًا ولا يثبت غياب عيوب مطلقًا.",
      "هرم اختبارات: قاعدة وحدة سريعة وقمة طرف لطرف صغيرة حاسمة.",
      "تقسيم تكافؤ وقيم حدية يصممان حالات ذكية بلا انفجار تركيبات.",
      "صندوق أسود وأبيض يكملان: متطلب منسي وفرع ميت.",
      "تغطية بلا تأكيدات قوية مسرحية؛ جودة حالات أهم من رقم.",
    ],
    takeawaysEn: [
      "Testing reduces documented risk; it does not prove absolute absence of defects.",
      "Test pyramid: fast unit base and small critical end-to-end top.",
      "Equivalence partitioning and boundary values design smart cases without combination explosion.",
      "Black-box and white-box complement: forgotten requirement and dead branch.",
      "Coverage without strong assertions is theater; case quality beats the number.",
    ],
    glossary: [
      {
        term: "اختبار وحدة (Unit Test)",
        definition: {
          ar: "اختبار وحدة: فحص دالة أو صنف بعزل تبعياته.",
          en: "Checking a function or class isolating its dependencies.",
        },
      },
      {
        term: "هرم الاختبارات (Test Pyramid)",
        definition: {
          ar: "هرم الاختبارات: توازن وحدة سريعة كثيرة وطرف لطرف قليل بطيء.",
          en: "Balance of many fast unit tests and few slow end-to-end tests.",
        },
      },
      {
        term: "تقسيم تكافؤ (Equivalence Partitioning)",
        definition: {
          ar: "تقسيم تكافؤ: تجميع مدخلات متشابهة سلوك واختيار ممثل.",
          en: "Grouping similarly behaving inputs and choosing a representative.",
        },
      },
      {
        term: "قيم حدية (Boundary Values)",
        definition: {
          ar: "قيم حدية: اختبار أطراف نطاقات حيث تسكن عيوب مقارنة.",
          en: "Testing range edges where comparison defects live.",
        },
      },
      {
        term: "تغطية شيفرة (Code Coverage)",
        definition: {
          ar: "تغطية شيفرة: نسبة أسطر أو فروع منفذة باختبارات.",
          en: "Share of lines or branches executed by tests.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — testing demo: boundaries catch comparison bugs\ndef shipping_free(total):\n    return total >= 200\n\nfor total in (199, 200, 201):\n    print(total, "free shipping" if shipping_free(total) else "paid shipping")\nprint("middle values would never reveal a > vs >= bug")',
    quiz: [
      {
        questionAr: "حقل يقبل عمر 18-65. أي مجموعة حالات أذكى؟",
        questionEn: "A field accepts age 18-65. Which case set is smartest?",
        optionsAr: [
          "25 و30 و35 فقط قيم وسطى مريحة",
          "100 حالة عشوائية بلا نتائج متوقعة",
          "حالة واحدة ناجحة فقط",
          "17 و18 و40 و65 و66 بفئات تكافؤ وقيم حدية",
        ],
        optionsEn: [
          "Only 25, 30, 35 comfortable middle values",
          "100 random cases with no expected results",
          "One successful case only",
          "17, 18, 40, 65, 66 by equivalence classes and boundary values",
        ],
        answer: 3,
        explanationAr: "حدود وفئات تكشف أخطاء مقارنة ورفض وقبول بأقل حالات.",
        explanationEn:
          "Boundaries and classes reveal comparison, rejection, and acceptance errors with fewest cases.",
      },
      {
        questionAr: "هرم اختبارات سليم شكله؟",
        questionEn: "A sound test pyramid shape?",
        optionsAr: [
          "وحدة سريعة كثيرة، تكامل أقل، طرف لطرف قليل حاسم",
          "معظمها واجهة بطيئة هشة",
          "لا اختبارات وحدة إطلاقًا",
          "اختبار يدوي فقط قبل إطلاق",
        ],
        optionsEn: [
          "Many fast unit, fewer integration, few critical end-to-end",
          "Mostly slow fragile interface tests",
          "No unit tests at all",
          "Only manual testing before launch",
        ],
        answer: 0,
        explanationAr:
          "قاعدة سريعة رخيصة تغذية راجعة فورية وقمة صغيرة تثبت رحلات حاسمة.",
        explanationEn:
          "A fast cheap base gives instant feedback; a small top proves critical journeys.",
      },
      {
        questionAr: "تغطية 100% واختبارات بلا تأكيدات قوية. الحكم؟",
        questionEn:
          "100% coverage and tests without strong assertions. Judgment?",
        optionsAr: [
          "جودة مضمونة مطلقًا",
          "لا حاجة لاختبار قبول",
          "مسرحية؛ تنفيذ شيفرة لا يثبت صحة نتائجها",
          "عيوب مستحيلة",
        ],
        optionsEn: [
          "Absolutely guaranteed quality",
          "No need for acceptance testing",
          "Theater; executing code does not prove its results correct",
          "Defects impossible",
        ],
        answer: 2,
        explanationAr:
          "تأكيدات وحالات فشل وحدود تثبت سلوكًا؛ رقم وحده لا يثبت شيئًا.",
        explanationEn:
          "Assertions and failure and boundary cases prove behavior; a number alone proves nothing.",
      },
      {
        questionAr:
          "وحدة سليمة وحدها لكن طلبًا لا يُحفظ في قاعدة بيانات عند تكامل. أي مستوى يكشف؟",
        questionEn:
          "A unit is sound alone but an order is not saved to the database on integration. Which level reveals it?",
        optionsAr: [
          "اختبار وحدة معزول فقط",
          "اختبار تكامل (Integration)",
          "مراجعة تسمية متغيرات",
          "اختبار قبول تسويقي",
        ],
        optionsEn: [
          "Isolated unit test only",
          "Integration testing",
          "Variable naming review",
          "Marketing acceptance test",
        ],
        answer: 1,
        explanationAr: "تفاعل مكونات وأسلاك حقيقية مجال اختبار التكامل.",
        explanationEn:
          "Component interaction and real wiring are integration testing's domain.",
      },
    ],
  },
];
