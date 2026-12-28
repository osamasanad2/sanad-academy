import type { CourseLesson } from "@/data/course-types";

export const csFoundationsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "boolean-logic-gates",
    titleAr:
      "المنطق البوليني والبوابات: من جداول الحقيقة إلى دائرة جمع (Boolean logic and gates)",
    titleEn: "Boolean logic and gates: from truth tables to an adder circuit",
    summaryAr:
      "المنطق لغة الحاسوب الأم: AND وOR وNOT وXOR تحكم الشروط في برامجك والبوابات في معالجك واستعلامات بحثك وصلاحيات أنظمتك. جداول حقيقة وقوانين دي مورغان وتبسيط تعبيرات وبناء نصف جامع من بوابات، حتى ترى كيف تولد الحسابات من قرارات ثنائية بسيطة.",
    summaryEn:
      "Logic is the computer's mother tongue: AND, OR, NOT, and XOR govern conditions in your programs, gates in your processor, search queries, and system permissions. Truth tables, De Morgan's laws, expression simplification, and building a half adder from gates, until you see how arithmetic is born from simple binary decisions.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدروس السابقة: بتات وتمثيل بيانات.",
      "فكرة صح/خطأ في كلام يومي: «و» و«أو» و«ليس».",
      "لا رياضيات متقدمة؛ جداول صغيرة تبني كل شيء.",
    ],
    prerequisitesEn: [
      "Previous lessons: bits and data representation.",
      "True/false in daily speech: and, or, not.",
      "No advanced math; small tables build everything.",
    ],
    objectivesAr: [
      "بناء جداول حقيقة AND وOR وNOT وXOR وتعبيرات مركبة.",
      "تطبيق قوانين دي مورغان لتبسيط نفي الشروط.",
      "شرح بوابات منطقية وكيف تصنع ذاكرة وحسابا.",
      "بناء نصف جامع وجامع كامل من بوابات منطقيا.",
      "كتابة شروط برمجية واضحة وتجنب أخطاء أولوية وحدود.",
    ],
    objectivesEn: [
      "Build truth tables for AND, OR, NOT, XOR, and compound expressions.",
      "Apply De Morgan's laws to simplify negated conditions.",
      "Explain logic gates and how they make memory and arithmetic.",
      "Build a half adder and full adder from gates logically.",
      "Write clear program conditions avoiding precedence and boundary errors.",
    ],
    explanationAr: [
      "المتغير البوليني قيمته صح أو خطأ (True/False) لا ثالث لهما. AND صح فقط إن صح الطرفان، وOR صح إن صح أحدهما على الأقل، وNOT يعكس، وXOR صح إن اختلف الطرفان. جدول الحقيقة يسرد كل المدخلات ومخرجاتها فيثبت سلوك تعبير بلا تخمين. كل شرط في برنامجك واستعلام بحث وسياسة صلاحيات تعبير بوليني متنكر.",
      "قوانين دي مورغان تفك النفي: نفي (A وB) يساوي (نفي A أو نفي B)، ونفي (A أو B) يساوي (نفي A و نفي B). بها تحول شرطا معقدا منفيا لصيغة مقروءة، وهي مهارة يومية في مراجعة شيفرة وتصحيح منطق أذونات. التبسيط ليس تجميلا: تعبير أقصر أخطاؤه أقل واختباره أسهل.",
      "في العتاد، البوابة المنطقية (Logic Gate) دائرة ترانزستورات تنفذ AND أو OR أو NOT على بتات. مليارات البوابات في معالجك تبني جامعات ومقارنات وذواكر وسجلات. نصف الجامع يجمع بتين: XOR يعطي الناتج وAND يعطي الحمل. سلسلة جامعات كاملة تجمع أعدادا بأي عرض: الحساب كله منطق مكرر.",
      "المنطق يعود في كل فرع: شروط برمجية، أقنعة بتات، استعلامات قواعد بيانات، جدران نارية، بحث متقدم، إثباتات رياضية، ودوائر رقمية. إتقانه الآن يجعل كورسات المنطق الرياضي والمعمارية لاحقا تعميقا لا بداية من الصفر.",
    ],
    explanationEn: [
      "A Boolean variable is true or false, no third value. AND is true only if both sides are, OR if at least one is, NOT inverts, XOR if sides differ. A truth table lists all inputs and outputs, proving expression behavior without guessing. Every condition in your program, search query, and permission policy is a Boolean expression in disguise.",
      "De Morgan's laws distribute negation: not (A and B) equals (not A or not B), and not (A or B) equals (not A and not B). With them you turn a complex negated condition into readable form, a daily skill in code review and fixing permission logic. Simplification is not cosmetics: a shorter expression has fewer bugs and easier tests.",
      "In hardware, a logic gate is a transistor circuit implementing AND, OR, or NOT on bits. Billions of gates in your processor build adders, comparators, memories, and registers. A half adder adds two bits: XOR gives sum, AND gives carry. A chain of full adders adds numbers of any width: all arithmetic is repeated logic.",
      "Logic returns in every branch: program conditions, bit masks, database queries, firewalls, advanced search, mathematical proofs, and digital circuits. Mastering it now makes later mathematical logic and architecture courses a deepening, not a start from zero.",
    ],
    sections: [
      {
        title: {
          ar: "جداول الحقيقة تثبت ولا تخمن (Truth tables prove, never guess)",
          en: "Truth tables prove, never guess",
        },
        paragraphs: {
          ar: [
            "لتعبير بمتغيرين أربع حالات، وبثلاثة ثمان. اكتب الجدول كاملا عند الشك وسترى التكافؤ والتناقض والتكرار. مثال سياسة دخول: مسموح إن كان مسجلا و(مديرا أو مالك المورد). الجدول يكشف حالات لم تفكر فيها كمدير غير مسجل.",
            "الاختبار البرمجي الجيد يغطي صفوف الجدول المهمة لا حالة سعيدة واحدة. كل شرط مركب في شيفرتك يستحق حالات اختبار بعدد فروعه على الأقل.",
          ],
          en: [
            "Two variables give four cases, three give eight. Write the full table when in doubt and see equivalence, contradiction, redundancy. Example access policy: allowed if logged in and (admin or resource owner). The table reveals cases you had not considered, like a logged-out admin.",
            "Good program testing covers important table rows, not one happy case. Every compound condition in your code deserves test cases at least as many as its branches.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("A B | AND OR XOR")\nfor a in [0, 1]:\n    for b in [0, 1]:\n        print(a, b, "|", a & b, " ", a | b, " ", a ^ b)',
          explanation: {
            ar: "جدول حقيقة البوابات الأساسية مولدا برمجيا.",
            en: "Truth table of basic gates generated in code.",
          },
          expectedOutput: `A B | AND OR XOR
0 0 | 0   0   0
0 1 | 0   1   1
1 0 | 0   1   1
1 1 | 1   1   0`,
        },
        table: {
          title: {
            ar: "قرار: أي بوابة لأي معنى؟ (Decision: which gate for which meaning?)",
            en: "Decision: which gate for which meaning?",
          },
          headers: {
            ar: ["المعنى", "البوابة", "مثال"],
            en: ["Meaning", "Gate", "Example"],
          },
          rows: [
            {
              cellsAr: ["كلاهما مطلوب", "AND", "مسجل ومدير"],
              cellsEn: ["Both required", "AND", "Logged in and admin"],
            },
            {
              cellsAr: ["أحدهما يكفي", "OR", "مدير أو مالك"],
              cellsEn: ["Either suffices", "OR", "Admin or owner"],
            },
            {
              cellsAr: ["عكس الحالة", "NOT", "ليس محظورًا"],
              cellsEn: ["Invert state", "NOT", "Not banned"],
            },
            {
              cellsAr: ["مختلفان تمامًا", "XOR", "بتا جمع دون حمل"],
              cellsEn: [
                "Exactly different",
                "XOR",
                "Adding bits without carry",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سم الشروط المركبة متغيرات",
            en: "Tip: name compound conditions as variables",
          },
          body: {
            ar: "is_owner وis_admin أوضح من تعبير طويل متداخل، وقابلة لاختبار وطباعة عند التصحيح.",
            en: "is_owner and is_admin beat a long nested expression, and are testable and printable when debugging.",
          },
        },
      },
      {
        title: {
          ar: "دي مورغان: فك النفي بلا أخطاء (De Morgan)",
          en: "De Morgan: distributing negation safely",
        },
        paragraphs: {
          ar: [
            "شرط رفض شائع: ارفض إن لم يكن (مسجلا ونشطا). فكه: ارفض إن (غير مسجل أو غير نشط). الصيغة الثانية تقرأ كقائمة أسباب رفض واضحة وتختبر سببا سببا. أخطاء النفي من أكثر أخطاء المنطق تسللا لأن العقل يوزع «ليس» بحدس لغوي لا رياضي.",
            "تحقق دائما بجدول أو أمثلة حدودية بعد أي إعادة صياغة شرط، خصوصا في صلاحيات وأمان حيث خطأ نفي يفتح بابا أو يغلقه على الجميع.",
          ],
          en: [
            "A common rejection: reject if not (logged in and active). Expand: reject if (not logged in or not active). The second reads as a clear list of rejection reasons, testable one by one. Negation bugs are among the sneakiest logic errors because the mind distributes not by linguistic intuition, not mathematics.",
            "Always verify with a table or boundary examples after rewriting a condition, especially in permissions and security where a negation bug opens a door or locks everyone out.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for logged, active in [(True, True), (True, False), (False, True), (False, False)]:\n    original = not (logged and active)\n    expanded = (not logged) or (not active)\n    print(logged, active, original, expanded, original == expanded)",
          explanation: {
            ar: "إثبات تكافؤ دي مورغان بكل الحالات.",
            en: "Proving De Morgan equivalence over all cases.",
          },
          expectedOutput: `True True False False True
True False True True True
False True True True True
False False True True True`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نفي الشرط المركب فخ كلاسيكي",
            en: "Warning: negating compound conditions is a classic trap",
          },
          body: {
            ar: "لا توزع «ليس» بحدسك؛ طبّق دي مورغان وتحقق بالجدول، خاصة في الصلاحيات.",
            en: "Do not distribute not by intuition; apply De Morgan and verify by table, especially in permissions.",
          },
        },
      },
      {
        title: {
          ar: "من بوابات إلى جامع: الحساب منطق مكرر (From gates to adder)",
          en: "From gates to adder: arithmetic is repeated logic",
        },
        paragraphs: {
          ar: [
            "اجمع بتين: 0+0=0، 0+1=1، 1+0=1، 1+1=10 ثنائيا أي ناتج 0 وحمل 1. لاحظ الناتج هو XOR والحمل هو AND: نصف جامع بوابتان. الجامع الكامل يضيف حملا واردا فيسلسل لعرض أي عدد. معالجك يجمع 64 بت بترتيبات أذكى للسرعة لكن الفكرة نفسها.",
            "الذاكرة أيضا بوابات بتغذية راجعة تحفظ حالة، والمقارنات والمضاعفات شبكات بوابات. حين ترى معالجا بعد اليوم تذكر: مليارات قرارات صح/خطأ منسقة بسرعة الضوء تقريبا.",
          ],
          en: [
            "Add two bits: 0+0=0, 0+1=1, 1+0=1, 1+1=10 binary, sum 0 carry 1. Notice sum is XOR and carry is AND: a half adder is two gates. A full adder adds incoming carry, chaining to any width. Your processor adds 64 bits with smarter arrangements for speed, but the idea is identical.",
            "Memory is also gates with feedback holding state; comparators and multipliers are gate networks. When you see a processor henceforth remember: billions of coordinated true/false decisions near light speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def half_adder(a, b):\n    return a ^ b, a & b  # sum, carry\nfor a in [0, 1]:\n    for b in [0, 1]:\n        s, c = half_adder(a, b)\n        print(a, "+", b, "= sum", s, "carry", c)',
          explanation: {
            ar: "نصف جامع: XOR للناتج وAND للحمل.",
            en: "Half adder: XOR for sum, AND for carry.",
          },
          expectedOutput: `0 + 0 = sum 0 carry 0
0 + 1 = sum 1 carry 0
1 + 0 = sum 1 carry 0
1 + 1 = sum 0 carry 1`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل حساب يبدأ قرارًا ثنائيًا",
            en: "Note: all arithmetic starts as binary decision",
          },
          body: {
            ar: "من بوابة واحدة إلى معالج كامل: تركيب بسيط مكرر بانتظام يصنع تعقيدا مذهلا، درس التصميم الأول.",
            en: "From one gate to a full processor: simple composition repeated regularly makes astonishing complexity, design lesson one.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: OR في الكلام اليومي تعني XOR غالبًا",
          en: "Mistake: everyday or often means XOR",
        },
        body: {
          ar: "«شاي أو قهوة» تختار واحدا، لكن OR المنطقية تقبل كليهما. حدد المعنى في المتطلبات قبل الشيفرة.",
          en: "Tea or coffee picks one, but logical OR accepts both. Pin the meaning in requirements before code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أولوية العمليات تترك للحدس",
          en: "Mistake: leaving operator precedence to intuition",
        },
        body: {
          ar: "استخدم أقواسا صريحة في الشروط المركبة حتى لو عرفت الأولوية؛ قارئك القادم قد لا يعرف.",
          en: "Use explicit parentheses in compound conditions even if you know precedence; your next reader may not.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: اختبار الحالة السعيدة فقط",
          en: "Mistake: testing only the happy case",
        },
        body: {
          ar: "شروط مركبة تحتاج صفوف جدولها: كل فرع صح وخطأ وحالات حدودية.",
          en: "Compound conditions need their table rows: each branch true and false, plus boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة دخول بجدول كامل (Exercise: access policy with full table)",
          en: "Exercise: access policy with full table",
        },
        prompt: {
          ar: "سياسة: دخول إن مسجل و(مشترك أو تجريبي) وليس محظورا. ابن جدول كل الحالات وحدد المسموح.",
          en: "Policy: enter if logged in and (subscriber or trial) and not banned. Build the full table and mark allowed cases.",
        },
        requirements: {
          ar: ["جدول 16 حالة أو اختصار مبرر.", "حالات مسموحة محددة صراحة."],
          en: [
            "16-case table or justified reduction.",
            "Allowed cases explicitly identified.",
          ],
        },
        hint: {
          ar: "أربعة متغيرات تعني 16 صفا؛ برمج توليدها.",
          en: "Four variables mean 16 rows; generate them in code.",
        },
        solution: {
          language: "python",
          code: 'count = 0\nfor logged in [0, 1]:\n  for sub in [0, 1]:\n    for trial in [0, 1]:\n      for banned in [0, 1]:\n        allowed = logged and (sub or trial) and not banned\n        count += bool(allowed)\n        if allowed:\n            print("allow", logged, sub, trial, banned)\nprint("allowed cases:", count)',
          explanation: {
            ar: "جدول مولد يكشف كل حالات السياسة.",
            en: "Generated table reveals every policy case.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جامع كامل وسلسلة بتات (Exercise: full adder and bit chain)",
          en: "Exercise: full adder and bit chain",
        },
        prompt: {
          ar: "ابن جامعًا كاملًا ببوابات منطقية ثم سلسل أربعة لجمع عددين 4 بتات وتحقق من الناتج.",
          en: "Build a full adder from logic gates, chain four to add two 4-bit numbers, and verify the result.",
        },
        requirements: {
          ar: ["جامع كامل بمدخل حمل ومخرجه.", "جمع 9+6 يعطي 15 ببتات موثقة."],
          en: [
            "Full adder with carry in and out.",
            "9+6 gives 15 with documented bits.",
          ],
        },
        hint: {
          ar: "الجامع الكامل نصفا جامع وبوابة OR للحمل.",
          en: "A full adder is two half adders and an OR for carry.",
        },
        solution: {
          language: "python",
          code: "def full_adder(a, b, cin):\n    s1, c1 = a ^ b, a & b\n    s, c2 = s1 ^ cin, s1 & cin\n    return s, c1 | c2\ndef add4(x, y):\n    carry, bits = 0, []\n    for i in range(4):\n        s, carry = full_adder((x >> i) & 1, (y >> i) & 1, carry)\n        bits.append(s)\n    return bits[::-1], carry\nprint(add4(9, 6))  # 1111, carry 0 = 15",
          explanation: {
            ar: "سلسلة جامعات تجمع كالمعالج تماما.",
            en: "Chained adders add exactly like a processor.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AND وOR وNOT وXOR أبجدية الشروط والبوابات.",
      "جدول الحقيقة يثبت سلوك أي تعبير بلا تخمين.",
      "دي مورغان يفك النفي المركب بأمان.",
      "نصف الجامع XOR وAND؛ الحساب منطق مكرر.",
      "أقواس صريحة واختبار فروع يمنعان أخطاء منطق.",
    ],
    takeawaysEn: [
      "AND, OR, NOT, XOR alphabetize conditions and gates.",
      "Truth tables prove any expression without guessing.",
      "De Morgan safely distributes compound negation.",
      "Half adder is XOR and AND; arithmetic is repeated logic.",
      "Explicit parentheses and branch tests prevent logic bugs.",
    ],
    glossary: [
      {
        term: "بوليني (Boolean)",
        definition: {
          ar: "بوليني: صح أو خطأ فقط.",
          en: "True or false only.",
        },
      },
      {
        term: "جدول حقيقة (Truth table)",
        definition: {
          ar: "جدول حقيقة: كل المدخلات ومخرجاتها.",
          en: "All inputs and their outputs.",
        },
      },
      {
        term: "بوابة منطقية (Logic gate)",
        definition: {
          ar: "بوابة منطقية: دائرة تنفذ عملية بولينية.",
          en: "Circuit implementing a Boolean operation.",
        },
      },
      {
        term: "قوانين دي مورغان (De Morgan's laws)",
        definition: {
          ar: "قوانين دي مورغان: توزيع النفي على و/أو.",
          en: "Distributing negation over and/or.",
        },
      },
      {
        term: "نصف جامع (Half adder)",
        definition: {
          ar: "نصف جامع: يجمع بتين بناتج وحمل.",
          en: "Adds two bits with sum and carry.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: logic everywhere\nlogged, admin, owner = True, False, True\nprint("can edit:", logged and (admin or owner))\nprint("half adder 1+1:", 1 ^ 1, "carry", 1 & 1)',
    quiz: [
      {
        questionAr:
          "سياسة: ارفض إن لم يكن (مسجلًا ونشطًا). صيغة مكافئة بدي مورغان؟",
        questionEn:
          "Policy: reject if not (logged in and active). De Morgan equivalent?",
        optionsAr: [
          "ارفض إن غير مسجل وغير نشط",
          "ارفض إن مسجل أو نشط",
          "لا صيغة مكافئة",
          "ارفض إن غير مسجل أو غير نشط",
        ],
        optionsEn: [
          "Reject if not logged in and not active",
          "Reject if logged in or active",
          "No equivalent exists",
          "Reject if not logged in or not active",
        ],
        answer: 3,
        explanationAr: "نفي AND يصبح OR مع نفي الطرفين.",
        explanationEn: "Negating AND becomes OR with both sides negated.",
      },
      {
        questionAr: "في نصف جامع، الحمل ينتج من بوابة؟",
        questionEn: "In a half adder, carry comes from which gate?",
        optionsAr: ["AND", "OR", "NOT", "XOR"],
        optionsEn: ["AND", "OR", "NOT", "XOR"],
        answer: 0,
        explanationAr: "الحمل فقط إن كان البتان 1 معا: AND.",
        explanationEn: "Carry only when both bits are 1: AND.",
      },
      {
        questionAr:
          "شرط دخول: مسجل و(مدير أو مالك). مسجل ومالك وليس مديرًا. النتيجة؟",
        questionEn:
          "Entry: logged in and (admin or owner). Logged in, owner, not admin. Result?",
        optionsAr: [
          "يرفض لغياب المدير",
          "يسمح له",
          "يرفض لغياب الاشتراك",
          "حالة غير معرفة",
        ],
        optionsEn: [
          "Rejected for lacking admin",
          "Allowed",
          "Rejected for lacking subscription",
          "Undefined case",
        ],
        answer: 1,
        explanationAr: "OR يكفيها طرف واحد صحيح وهو المالك.",
        explanationEn: "OR needs one true side, the owner.",
      },
      {
        questionAr: "تعبير بثلاثة متغيرات بولينية كم صفًا في جدول حقيقته؟",
        questionEn:
          "An expression with three Boolean variables has how many truth-table rows?",
        optionsAr: ["3", "6", "8", "9"],
        optionsEn: ["3", "6", "8", "9"],
        answer: 2,
        explanationAr: "2 أس 3 تساوي 8 حالات.",
        explanationEn: "2 to the 3 equals 8 cases.",
      },
    ],
  },
  {
    slug: "algorithms-complexity-overview",
    titleAr:
      "الخوارزميات والتعقيد لمحة: بحث وفرز وBig-O وصحة (Algorithms and complexity overview)",
    titleEn:
      "Algorithms and complexity overview: search, sort, Big-O, and correctness",
    summaryAr:
      "قلب علوم الحاسوب النابض: خوارزميات بحث وفرز وتكرار، وقياس كلفتها بـBig-O دون تشغيل، ولماذا ينهار حل تربيعي عند مليون عنصر بينما يطير لوغاريتمي، وصحة الخوارزمية وحالاتها الحدية، قبل كورس الخوارزميات المتخصص.",
    summaryEn:
      "The beating heart of computer science: search, sort, and recursion algorithms, measuring cost with Big-O without running, why a quadratic solution collapses at a million items while a logarithmic one flies, and algorithm correctness with edge cases, before the specialized algorithms course.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدروس السابقة: تمثيل ومنطق وبحث ثنائي تمهيدي.",
      "قوى 2 ولوغاريتم بمعنى عدد مرات التنصيف.",
      "قوائم Python بسيطة وحلقات.",
    ],
    prerequisitesEn: [
      "Previous lessons: representation, logic, introductory binary search.",
      "Powers of two and logarithm as number of halvings.",
      "Simple Python lists and loops.",
    ],
    objectivesAr: [
      "مقارنة بحث خطي وثنائي وشرط ترتيب الثاني.",
      "شرح فرز فقاعي ودمج بفكرة وكلفة كل منهما.",
      "قراءة Big-O الشائعة وتقدير نمو زمن وذاكرة.",
      "استخدام تكرار بحالة أساس وتصحيح أخطائه.",
      "فحص صحة خوارزمية بحالات حدية واختبارات.",
    ],
    objectivesEn: [
      "Compare linear and binary search and the sorting precondition.",
      "Explain bubble sort and merge sort by idea and cost.",
      "Read common Big-O classes and estimate time and memory growth.",
      "Use recursion with a base case and debug its errors.",
      "Check algorithm correctness with edge cases and tests.",
    ],
    explanationAr: [
      "الخوارزمية الجيدة صحيحة أولا وسريعة ثانيا وبسيطة ما أمكن. البحث الخطي يفحص عنصرا عنصرا: بسيط ويعمل على أي قائمة لكنه O(n). البحث الثنائي ينصف النطاق: O(log n) لكنه يشترط قائمة مرتبة. مليون عنصر: خطي حتى مليون خطوة، ثنائي نحو 20. الشرط المسبق جزء من الخوارزمية لا تفصيل.",
      "الفرز يرتب البيانات لعمليات لاحقة سريعة. الفقاعي يقارن جارين ويبدل مرارا: O(n²) يصلح للتعليم وصغار البيانات. فرز الدمج يقسم نصفين ويرتب ويدمج: O(n log n) ويتوسع لملايين. مكتبات اللغات تستخدم فرزا هجينا محسنا، لكن فهم الفكرة يجعلك تقدر كلفة استدعاء sorted بوعي.",
      "Big-O يصف نمو الكلفة مع حجم المدخلات متجاهلا ثوابت وتفاصيل جهاز: O(1) ثابت، O(log n) لوغاريتمي، O(n) خطي، O(n log n)، O(n²) تربيعي، O(2^n) أسي ينفجر سريعا. عند n صغيرة قد يفوز البسيط، وعند نمو كبير يهيمن النمو. اسأل دائما: ما n اليوم وغدا؟ وما أسوأ حالة لا المتوسطة فقط؟",
      "التكرار (Recursion) حل مشكلة بنسخة أصغر منها حتى حالة أساس توقف: عاملي، بحث ثنائي، اجتياز شجرة. بلا حالة أساس أو تقدم نحوها ينهار بمكدس ممتلئ. والصحة تختبر بحالات حدية: فارغ، عنصر واحد، مكررات، مرتب عكسيا، قيم قصوى. خوارزمية تعمل على مثالك فقط لم تثبت شيئا.",
    ],
    explanationEn: [
      "A good algorithm is correct first, fast second, simple where possible. Linear search checks item by item: simple, works on any list, but O(n). Binary search halves the range: O(log n) but requires a sorted list. A million items: linear up to a million steps, binary about 20. The precondition is part of the algorithm, not a detail.",
      "Sorting orders data for fast later operations. Bubble sort compares neighbors and swaps repeatedly: O(n squared), fit for teaching and tiny data. Merge sort splits halves, sorts, and merges: O(n log n), scaling to millions. Language libraries use optimized hybrid sorts, but understanding the idea lets you estimate sorted cost consciously.",
      "Big-O describes cost growth with input size ignoring constants and machine detail: O(1) constant, O(log n), O(n) linear, O(n log n), O(n squared), O(2^n) exponential exploding quickly. At small n simple may win; at large growth, growth dominates. Always ask: what is n today and tomorrow? And what is the worst case, not only average?",
      "Recursion solves a problem via a smaller copy until a base case stops: factorial, binary search, tree traversal. Without a base case or progress toward it, it collapses with stack overflow. Correctness is tested at edges: empty, single item, duplicates, reverse sorted, extreme values. An algorithm working only on your example proves nothing.",
    ],
    sections: [
      {
        title: {
          ar: "بحث خطي وثنائي بالأرقام (Linear and binary search by the numbers)",
          en: "Linear and binary search by the numbers",
        },
        paragraphs: {
          ar: [
            "قارن خطوات لا ثواني جهاز: عد المقارنات عند أحجام متزايدة وسترى الخطي ينمو مع n والثنائي ببطء شديد. مليون عنصر مرتب يبحث ثنائيا في 20 خطوة لأن 2 أس 20 نحو مليون. هذه قوة التنصيف التي رأيتها في المنطق والتمثيل.",
            "لكن الفرز المسبق له كلفة: إن بحثت مرة واحدة في بيانات غير مرتبة فالخطي أرخص من فرز كامل. القرار حسب عدد مرات البحث وتكرار التحديث، مقايضة كلاسيكية أخرى.",
          ],
          en: [
            "Compare steps, not machine seconds: count comparisons at growing sizes and see linear grow with n while binary crawls. A million sorted items binary-search in 20 steps because 2^20 is about a million. That is the halving power you saw in logic and representation.",
            "But prior sorting costs: searching once in unsorted data, linear beats full sorting. Decide by search frequency and update rate, another classic trade-off.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def linear_steps(data, target):\n    for i, x in enumerate(data, 1):\n        if x == target:\n            return i\n    return len(data)\ndef binary_steps(data, target):\n    lo, hi, steps = 0, len(data) - 1, 0\n    while lo <= hi:\n        steps += 1\n        mid = (lo + hi) // 2\n        if data[mid] == target:\n            return steps\n        elif data[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return steps\nfor n in [10, 100, 1000, 100000]:\n    data = list(range(n))\n    print(n, "linear worst", linear_steps(data, n - 1),\n          "binary", binary_steps(data, n - 1))',
          explanation: {
            ar: "خطوات بحث عند أحجام متزايدة تقارن النمو.",
            en: "Search steps at growing sizes compare growth.",
          },
          expectedOutput: `10 linear worst 10 binary 4
100 linear worst 100 binary 7
1000 linear worst 1000 binary 10
100000 linear worst 100000 binary 17`,
        },
        table: {
          title: {
            ar: "قرار: أي خوارزمية لأي حجم؟ (Decision: which algorithm for which size?)",
            en: "Decision: which algorithm for which size?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "السبب"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["بحث مرة في قائمة صغيرة", "خطي", "بساطة بلا فرز"],
              cellsEn: [
                "One search in small list",
                "Linear",
                "Simplicity, no sorting",
              ],
            },
            {
              cellsAr: [
                "بحث متكرر في بيانات ثابتة",
                "فرز ثم ثنائي",
                "كلفة فرز تسترد",
              ],
              cellsEn: [
                "Repeated search in static data",
                "Sort then binary",
                "Sorting cost recovered",
              ],
            },
            {
              cellsAr: [
                "فرز ملايين سجلات",
                "دمج/مكتبة O(n log n)",
                "تربيعي ينهار",
              ],
              cellsEn: [
                "Sorting millions of records",
                "Merge/library O(n log n)",
                "Quadratic collapses",
              ],
            },
            {
              cellsAr: [
                "بيانات شبه مرتبة صغيرة",
                "إدراج/فقاعي",
                "ثوابت صغيرة وبساطة",
              ],
              cellsEn: [
                "Small nearly sorted data",
                "Insertion/bubble",
                "Small constants, simplicity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الشرط المسبق جزء من العقد",
            en: "Note: the precondition is part of the contract",
          },
          body: {
            ar: "بحث ثنائي على غير مرتبة يعطي إجابات خاطئة بصمت؛ وثّق الشروط وافحصها أو رتب أولًا.",
            en: "Binary search on unsorted data silently answers wrongly; document and check preconditions or sort first.",
          },
        },
      },
      {
        title: {
          ar: "Big-O: لغة النمو المشتركة",
          en: "Big-O: the shared language of growth",
        },
        paragraphs: {
          ar: [
            "عند n=1000: خطي ألف خطوة، تربيعي مليون، أسي فلكي. مضاعفة n تضاعف الخطي، وتربع التربيعي أربع مرات، وتضيف خطوة واحدة للوغاريتمي. لهذا تسأل مقابلات العمل عن التعقيد: إنه تنبؤ بسلوك نظامك عند نجاحه ونمو مستخدميه، لا رياضيات للزينة.",
            "ذاكرة أيضا لها Big-O: نسخ قائمة O(n) ذاكرة إضافية، وفرز في المكان O(1) تقريبا. وقت وذاكرة مقايضة: تخزين نتائج محسوبة يسرع ويستهلك ذاكرة، وهو التخزين المؤقت الذي ستراه في الأنظمة.",
          ],
          en: [
            "At n=1000: linear a thousand steps, quadratic a million, exponential astronomical. Doubling n doubles linear, quadruples quadratic, adds one step to logarithmic. Hence job interviews ask complexity: it predicts your system behavior when it succeeds and users grow, not decorative math.",
            "Memory has Big-O too: copying a list is O(n) extra memory, in-place sorting about O(1). Time and memory trade off: storing computed results speeds up and consumes memory, the caching you will see in systems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nfor n in [10, 100, 1000]:\n    print(n, "log", round(math.log2(n), 1), "linear", n,\n          "n log n", round(n * math.log2(n)), "quadratic", n * n)',
          explanation: {
            ar: "نمو فئات Big-O عند أحجام متزايدة.",
            en: "Growth of Big-O classes at increasing sizes.",
          },
          expectedOutput: `10 log 3.3 linear 10 n log n 33 quadratic 100
100 log 6.6 linear 100 n log n 664 quadratic 10000
1000 log 10.0 linear 1000 n log n 9966 quadratic 1000000`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن n وأسوأ حالة دائمًا",
            en: "Tip: always ask n and worst case",
          },
          body: {
            ar: "خوارزمية ممتازة لألف قد تنهار لمليون؛ صمم لحجم الغد المعقول لا حجم اليوم فقط.",
            en: "An algorithm fine for a thousand may collapse at a million; design for tomorrow's reasonable size, not only today's.",
          },
        },
      },
      {
        title: {
          ar: "تكرار وصحة وحالات حدية (Recursion, correctness, and edge cases)",
          en: "Recursion, correctness, and edge cases",
        },
        paragraphs: {
          ar: [
            "عاملي 5 هو 5×عاملي4 حتى عاملي0=1 حالة الأساس. كل استدعاء يصغر المشكلة خطوة. اجتياز مجلدات وشجرات وبحث ثنائي وتقسيم وغزو كلها تكرار متنكر. إن لم تصغر المشكلة أو غابت حالة الأساس انهار المكدس، وهو خطأ تشخصه بقراءة أثر الاستدعاءات.",
            "اختبر خوارزميتك بقائمة حدية ثابتة: فارغة، واحد، مكررات، مرتبة، عكسية، سالبة وقصوى. كثير من الأعطال تعيش عند الحدود لا في الوسط السعيد. هذه عادة مهندسين لا ترف أكاديمي.",
          ],
          en: [
            "Factorial 5 is 5 times factorial 4 down to factorial 0 = 1, the base case. Each call shrinks the problem a step. Traversing folders and trees, binary search, and divide and conquer are recursion in disguise. If the problem does not shrink or base case is missing, the stack overflows, diagnosed by reading the call trace.",
            "Test your algorithm with a fixed edge list: empty, one, duplicates, sorted, reversed, negatives and extremes. Many bugs live at boundaries, not the happy middle. This is an engineering habit, not academic luxury.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def factorial(n):\n    if n == 0:  # base case\n        return 1\n    return n * factorial(n - 1)\nprint([factorial(n) for n in range(6)])\ndef safe_max(data):\n    return max(data) if data else None\nprint(safe_max([]), safe_max([7]), safe_max([3, 9, 9, 1]))",
          explanation: {
            ar: "تكرار بحالة أساس وفحص حالة فارغة.",
            en: "Recursion with base case and empty-case check.",
          },
          expectedOutput: `[1, 1, 2, 6, 24, 120]
None 7 9`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تكرار بلا حالة أساس انهيار مؤكد",
            en: "Warning: recursion without base case surely collapses",
          },
          body: {
            ar: "كل استدعاء يجب أن يقترب من التوقف؛ راجع حالة الأساس والتقدم قبل أي شيء آخر.",
            en: "Every call must approach stopping; review base case and progress before anything else.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: يعمل على مثالي إذن صحيح",
          en: "Mistake: works on my example therefore correct",
        },
        body: {
          ar: "مثال واحد لا يغطي حدودا ومكررات وفراغا؛ اختبر حديا وربما أثبت بثابت حلقة لاحقا.",
          en: "One example covers no edges, duplicates, emptiness; test edges and perhaps prove with a loop invariant later.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين مبكر قبل قياس وحجم",
          en: "Mistake: premature optimization before measuring size",
        },
        body: {
          ar: "بساطة صحيحة أولا، ثم قس وحدد عنق الزجاجة، ثم حسن الخوارزمية لا الأسطر العشوائية.",
          en: "Correct simplicity first, then measure and locate the bottleneck, then improve the algorithm, not random lines.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: Big-O وحده يقرر دائمًا",
          en: "Mistake: Big-O alone always decides",
        },
        body: {
          ar: "ثوابت وذاكرة وبيانات فعلية تهم عند أحجام صغيرة؛ النمو يهيمن عند الكبر فقط.",
          en: "Constants, memory, and real data matter at small sizes; growth dominates only at scale.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عد خطوات فرزين (Exercise: count steps of two sorts)",
          en: "Exercise: count steps of two sorts",
        },
        prompt: {
          ar: "نفذ فرزا فقاعيا وعد مقارناته عند n=10 و50 و100، وقارن بـn log n واشرح النمو.",
          en: "Implement bubble sort counting comparisons at n=10, 50, 100, compare with n log n and explain growth.",
        },
        requirements: {
          ar: [
            "عداد مقارنات مطبوع للأحجام الثلاثة.",
            "استنتاج نمو تربيعي بالأرقام.",
          ],
          en: [
            "Comparison counter printed for three sizes.",
            "Numeric quadratic-growth conclusion.",
          ],
        },
        hint: {
          ar: "بيانات عكسية أسوأ حالة للفقاعي.",
          en: "Reversed data is bubble sort worst case.",
        },
        solution: {
          language: "python",
          code: 'import math\ndef bubble_count(data):\n    a = data[:]\n    comparisons = 0\n    for i in range(len(a)):\n        for j in range(len(a) - 1 - i):\n            comparisons += 1\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n    return comparisons\nfor n in [10, 50, 100]:\n    print(n, bubble_count(list(range(n, 0, -1))),\n          "n log n ~", round(n * math.log2(n)))',
          explanation: {
            ar: "عد الخطوات يجعل التربيعي مرئيا.",
            en: "Counting steps makes quadratic visible.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث ثنائي تكراري مختبر حديا (Exercise: recursive binary search tested at edges)",
          en: "Exercise: recursive binary search tested at edges",
        },
        prompt: {
          ar: "اكتب بحثا ثنائيا تكراريا واختبره: موجود، غائب، فارغ، عنصر واحد، مكررات.",
          en: "Write recursive binary search and test: present, absent, empty, single, duplicates.",
        },
        requirements: {
          ar: [
            "خمس حالات اختبار بنتائج متوقعة.",
            "حالة أساس واضحة في الشيفرة.",
          ],
          en: [
            "Five test cases with expected results.",
            "Clear base case in code.",
          ],
        },
        hint: {
          ar: "نطاق فارغ lo أكبر من hi حالة أساس الغياب.",
          en: "Empty range lo greater than hi is the absent base case.",
        },
        solution: {
          language: "python",
          code: "def bsearch(data, target, lo=0, hi=None):\n    if hi is None:\n        hi = len(data) - 1\n    if lo > hi:\n        return -1\n    mid = (lo + hi) // 2\n    if data[mid] == target:\n        return mid\n    if data[mid] < target:\n        return bsearch(data, target, mid + 1, hi)\n    return bsearch(data, target, lo, mid - 1)\nprint(bsearch([1, 3, 5, 7], 5), bsearch([1, 3, 5], 4),\n      bsearch([], 1), bsearch([9], 9))",
          explanation: {
            ar: "تكرار وحدود مختبرة في دالة واحدة.",
            en: "Recursion and tested edges in one function.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بحث ثنائي O(log n) بشرط قائمة مرتبة.",
      "فرز جيد O(n log n) وتربيعي ينهار عند الكبر.",
      "Big-O لغة نمو تتنبأ بسلوك النجاح.",
      "تكرار يحتاج حالة أساس وتقدما نحوها.",
      "صحة تختبر عند الحدود لا الوسط فقط.",
    ],
    takeawaysEn: [
      "Binary search O(log n) requires sorted list.",
      "Good sorting O(n log n); quadratic collapses at scale.",
      "Big-O is growth language predicting success behavior.",
      "Recursion needs a base case and progress toward it.",
      "Correctness is tested at edges, not only the middle.",
    ],
    glossary: [
      {
        term: "تعقيد خوارزمية (Algorithm complexity)",
        definition: {
          ar: "تعقيد خوارزمية: نمو كلفتها مع الحجم.",
          en: "How cost grows with input size.",
        },
      },
      {
        term: "ترميز Big-O",
        definition: {
          ar: "ترميز حد أعلى لنمو الكلفة.",
          en: "Notation for upper bound of cost growth.",
        },
      },
      {
        term: "بحث ثنائي (Binary search)",
        definition: {
          ar: "بحث ثنائي: تنصيف نطاق مرتب كل خطوة.",
          en: "Halving a sorted range each step.",
        },
      },
      {
        term: "تكرار ذاتي (Recursion)",
        definition: {
          ar: "تكرار ذاتي: حل بنسخة أصغر حتى أساس.",
          en: "Solving via smaller copy until base case.",
        },
      },
      {
        term: "حالة حدية (Edge case)",
        definition: {
          ar: "حالة حدية: فراغ وحدود وقيم قصوى.",
          en: "Empty, boundary, and extreme inputs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: growth decides\nimport math\nn = 1_000_000\nprint("linear steps up to", n)\nprint("binary steps about", round(math.log2(n)))',
    quiz: [
      {
        questionAr:
          "بحث متكرر آلاف المرات في بيانات ثابتة كبيرة غير مرتبة. الأفضل؟",
        questionEn:
          "Searching thousands of times in large static unsorted data. Best?",
        optionsAr: [
          "فرز مرة ثم بحث ثنائي كل مرة",
          "بحث خطي كل مرة",
          "فرز قبل كل بحث",
          "بحث ثنائي دون فرز",
        ],
        optionsEn: [
          "Sort once, then binary search each time",
          "Linear search each time",
          "Sort before every search",
          "Binary search without sorting",
        ],
        answer: 0,
        explanationAr: "كلفة فرز واحدة تسترد ببحث لوغاريتمي متكرر.",
        explanationEn:
          "One sorting cost is recovered by repeated logarithmic search.",
      },
      {
        questionAr: "خوارزمية O(n²) عند n=1000 نحو كم خطوة؟",
        questionEn: "An O(n squared) algorithm at n=1000 about how many steps?",
        optionsAr: ["ألف خطوة", "مليون خطوة", "عشر خطوات", "مليار خطوة"],
        optionsEn: [
          "A thousand steps",
          "A million steps",
          "Ten steps",
          "A billion steps",
        ],
        answer: 1,
        explanationAr: "1000 تربيع تساوي مليونا.",
        explanationEn: "1000 squared equals a million.",
      },
      {
        questionAr: "تكرار ينهار بمكدس ممتلئ. أول فحص؟",
        questionEn: "Recursion collapses with stack overflow. First check?",
        optionsAr: [
          "لون المحرر",
          "حجم الشاشة",
          "حالة الأساس والتقدم نحوها",
          "اسم الدالة",
        ],
        optionsEn: [
          "Editor color",
          "Screen size",
          "Base case and progress toward it",
          "Function name",
        ],
        answer: 2,
        explanationAr: "بلا توقف أو تصغير لا ينتهي التكرار.",
        explanationEn: "Without stopping or shrinking, recursion never ends.",
      },
      {
        questionAr: "بحث ثنائي أعاد «غير موجود» لعنصر موجود فعلًا. سبب مرجح؟",
        questionEn:
          "Binary search returned not found for an existing item. Likely cause?",
        optionsAr: [
          "العنصر كبير جدًا",
          "الحاسوب بطيء",
          "البحث الثنائي لا يعمل أبدًا",
          "القائمة غير مرتبة فانتهك الشرط المسبق",
        ],
        optionsEn: [
          "Item too large",
          "Computer too slow",
          "Binary search never works",
          "List unsorted, precondition violated",
        ],
        answer: 3,
        explanationAr: "التنصيف يفترض ترتيبا كاملا.",
        explanationEn: "Halving assumes full ordering.",
      },
    ],
  },
  {
    slug: "data-structures-abstraction-overview",
    titleAr:
      "هياكل البيانات والتجريد لمحة: مصفوفات وقوائم ومكدسات وأشجار وتجزئة (Data structures and abstraction overview)",
    titleEn:
      "Data structures and abstraction overview: arrays, lists, stacks, trees, and hashing",
    summaryAr:
      "الخوارزمية نصف الحل وهيكل البيانات نصفه الآخر: مصفوفة وقائمة مرتبطة ومكدس وطابور وشجرة ورسم وتجزئة، وعمليات كل منها وكلفتها، ونوع بيانات مجرد يفصل الواجهة عن التنفيذ، ولمحة قواعد بيانات، قبل كورسي هياكل البيانات وقواعد البيانات.",
    summaryEn:
      "The algorithm is half the solution and the data structure the other half: array, linked list, stack, queue, tree, graph, and hash table, each one's operations and costs, abstract data types separating interface from implementation, and a database glimpse, before the data structures and databases courses.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: خوارزميات وBig-O وبحث وفرز.",
      "قوائم وقواميس Python استخداما أساسيا.",
      "فكرة واجهة وتجريد من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Previous lesson: algorithms, Big-O, search and sort.",
      "Basic Python list and dict use.",
      "Interface and abstraction idea from lesson one.",
    ],
    objectivesAr: [
      "مقارنة مصفوفة وقائمة مرتبطة بعمليات وكلفة.",
      "استخدام مكدس وطابور في مواقف مناسبة لكل.",
      "شرح شجرة ورسم وتجزئة بأمثلة واقعية.",
      "تعريف نوع بيانات مجرد وفصل واجهة عن تنفيذ.",
      "اختيار هيكل حسب عمليات متكررة لا عادة.",
    ],
    objectivesEn: [
      "Compare array and linked list by operations and cost.",
      "Use stack and queue in fitting situations.",
      "Explain tree, graph, and hash table with real examples.",
      "Define abstract data type separating interface from implementation.",
      "Choose a structure by frequent operations, not habit.",
    ],
    explanationAr: [
      "هيكل البيانات تنظيم للبيانات يجعل عمليات معينة سريعة: وصول بالفهرس، بحث بقيمة، إدراج وحذف، ترتيب، علاقات. لا هيكل أفضل مطلقا؛ كل هيكل مقايضة عمليات. سؤال التصميم الأول: ما العمليات المتكررة وكم مرة؟ ثم اختر هيكلا يجعلها رخيصة ولو غلت عمليات نادرة.",
      "المصفوفة عناصر متجاورة بذاكرة: وصول بالفهرس O(1) لكن إدراجا بالوسط O(n) لإزاحة الباقي. القائمة المرتبطة عقد تربطها مؤشرات: إدراج عند موضع معروف O(1) لكن وصولا لعنصر بعيد O(n) تنقلا. قوائم Python مصفوفات ديناميكية تنمو تلقائيا، وهي اختيار افتراضي ممتاز لمعظم العمل.",
      "المكدس آخر داخل أول خارج (LIFO): تراجع محرر واستدعاءات دوال. الطابور أول داخل أول خارج (FIFO): مهام طباعة وطلبات خدمة. الشجرة هرمية: ملفات وتصنيفات وشجرة بحث مرتبة. الرسم عقد وحواف: خرائط وصداقات وشبكات. التجزئة (Hash Table) مفتاح لقيمة ببحث متوسط O(1): قواميس اللغات وفهارس قواعد البيانات.",
      "نوع البيانات المجرد (ADT) يعرّف عمليات وواجهة دون تنفيذ: مكدس بـpush وpop يمكن تنفيذه بمصفوفة أو قائمة مرتبطة دون أن يتغير مستخدمه. هذا التجريد يتيح تبديل تنفيذ أسرع لاحقا بلا كسر شيفرة. وقواعد البيانات هياكل منظمة على قرص بفهارس واستعلامات ومعاملات، تعمقها كورسات لاحقة.",
    ],
    explanationEn: [
      "A data structure organizes data making certain operations fast: access by index, search by value, insert and delete, ordering, relationships. No structure is absolutely best; each trades operations. First design question: which operations are frequent and how often? Then choose a structure making them cheap even if rare ones cost more.",
      "An array holds contiguous elements: index access O(1) but middle insertion O(n) shifting the rest. A linked list chains nodes by pointers: insertion at a known position O(1) but reaching a far element O(n) traversal. Python lists are dynamic arrays growing automatically, an excellent default for most work.",
      "A stack is last-in first-out: editor undo and function calls. A queue is first-in first-out: print jobs and service requests. A tree is hierarchical: files, categories, ordered search trees. A graph is nodes and edges: maps, friendships, networks. A hash table maps key to value with average O(1) lookup: language dictionaries and database indexes.",
      "An abstract data type defines operations and interface without implementation: a stack with push and pop can be array or linked list without changing its user. This abstraction allows swapping a faster implementation later without breaking code. Databases are organized on-disk structures with indexes, queries, and transactions, deepened in later courses.",
    ],
    sections: [
      {
        title: {
          ar: "اختر بالعمليات المتكررة لا بالاسم الرائج (Choose by frequent operations, not trendy names)",
          en: "Choose by frequent operations, not trendy names",
        },
        paragraphs: {
          ar: [
            "سجل طلاب يبحث برقم جامعي آلاف المرات: قاموس تجزئة. قائمة تشغيل تضيف وتحذف من الطرفين: قائمة مزدوجة أو deque. خريطة طرق بأقصر مسار: رسم. تصنيفات متجر متفرعة: شجرة. كل اختيار يبرر بعملية متكررة وكلفتها، لا لأن هيكلا «أقوى» في المطلق.",
            "قياس بسيط: اكتب عملياتك المتوقعة وعدد مرات كل منها، ثم قارن كلفة الهياكل المرشحة. دقائق تحليل توفر إعادة كتابة لاحقة عندما تنمو البيانات.",
          ],
          en: [
            "A student registry searched by ID thousands of times: hash dictionary. A playlist adding and removing at both ends: deque. A road map with shortest path: graph. Branching store categories: tree. Each choice is justified by a frequent operation and its cost, not because a structure is stronger in absolute.",
            "Simple measure: write expected operations and counts, then compare candidate structure costs. Minutes of analysis save rewriting later when data grows.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'students = {101: "Sara", 102: "Omar", 103: "Lina"}\nprint(students[102])  # hash lookup, average O(1)\nfrom collections import deque\nqueue = deque(["first", "second"])\nqueue.append("third")\nprint(queue.popleft(), "served first")',
          explanation: {
            ar: "تجزئة للبحث بمفتاح وطابور لخدمة بالترتيب.",
            en: "Hashing for key lookup, queue for ordered service.",
          },
          expectedOutput: `Omar
first served first`,
        },
        table: {
          title: {
            ar: "قرار: أي هيكل لأي عملية؟ (Decision: which structure for which operation?)",
            en: "Decision: which structure for which operation?",
          },
          headers: {
            ar: ["الحاجة", "الهيكل", "السبب"],
            en: ["Need", "Structure", "Why"],
          },
          rows: [
            {
              cellsAr: ["بحث بمفتاح متكرر", "تجزئة/قاموس", "متوسط O(1)"],
              cellsEn: ["Repeated key lookup", "Hash/dict", "Average O(1)"],
            },
            {
              cellsAr: ["تراجع آخر إجراء", "مكدس", "LIFO طبيعي"],
              cellsEn: ["Undo last action", "Stack", "Natural LIFO"],
            },
            {
              cellsAr: ["خدمة بترتيب وصول", "طابور", "FIFO عادل"],
              cellsEn: ["Serve in arrival order", "Queue", "Fair FIFO"],
            },
            {
              cellsAr: ["علاقات ومسارات", "رسم", "عقد وحواف"],
              cellsEn: ["Relationships and paths", "Graph", "Nodes and edges"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الافتراضي قائمة وقاموس",
            en: "Tip: default to list and dict",
          },
          body: {
            ar: "ابدأ بهياكل اللغة المدمجة المحسنة؛ لا تبن هيكلا مخصصا إلا بقياس يثبت الحاجة.",
            en: "Start with optimized built-in structures; build custom only when measurement proves need.",
          },
        },
      },
      {
        title: {
          ar: "مكدس وطابور وشجرة في حياتك البرمجية (Stack, queue, and tree in your programming life)",
          en: "Stack, queue, and tree in your programming life",
        },
        paragraphs: {
          ar: [
            "زر تراجع مكدس إجراءات، واستدعاء دالة داخل دالة مكدس إطارات ينهار عند تكرار لا نهائي، ومهام خلفية طابور، ومجلداتك شجرة، وتعبير حسابي شجرة عمليات. حين تسمي الهيكل في مشكلة جديدة تكون قطعت نصف الحل.",
            "شجرة بحث ثنائية مرتبة تبحث بـO(log n) إن توازنت، وتنهار لقائمة O(n) إن انحرفت. التوازن فكرة تعمقها كورسات هياكل البيانات بأشجار AVL وحمراء سوداء وفهارس B-tree في قواعد البيانات.",
          ],
          en: [
            "Undo button is an action stack, nested function calls a frame stack overflowing on infinite recursion, background jobs a queue, your folders a tree, an arithmetic expression an operation tree. When you name the structure in a new problem you have solved half of it.",
            "A balanced binary search tree searches O(log n) and degenerates to a list O(n) if skewed. Balancing is deepened in data-structure courses with AVL, red-black trees, and B-tree database indexes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stack = []\nfor action in ["type A", "type B", "delete"]:\n    stack.append(action)\nprint("undo:", stack.pop())\ntree = {"root": ["docs", "photos"], "docs": ["cv.pdf"]}\nprint("children of root:", tree["root"])',
          explanation: {
            ar: "مكدس تراجع وشجرة مجلدات بسيطة.",
            en: "Undo stack and a simple folder tree.",
          },
          expectedOutput: `undo: delete
children of root: ['docs', 'photos']`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تسمية الهيكل نصف الحل",
            en: "Note: naming the structure is half the solution",
          },
          body: {
            ar: "مشكلة جديدة؟ اسأل: ترتيب وصول؟ مفتاح؟ هرمية؟ علاقات؟ الإجابة تسمي الهيكل.",
            en: "New problem? Ask: access order? key? hierarchy? relationships? The answer names the structure.",
          },
        },
      },
      {
        title: {
          ar: "ADT وقواعد بيانات لمحة: واجهة ثابتة وتنفيذ يتبدل (ADT and database glimpse)",
          en: "ADT and database glimpse: stable interface, swappable implementation",
        },
        paragraphs: {
          ar: [
            "عرّف مكدسك بواجهة push/pop/peek ثم نفذه بقائمة اليوم وبقائمة مرتبطة غدا دون تغيير مستخدميه. هذا فصل الاهتمامات الذي تبنى به مكتبات وأنظمة كبيرة. الواجهة عقد، والتنفيذ تفصيل قابل للقياس والتبديل.",
            "قاعدة البيانات تطبق الفكرة على قرص: جداول وصفوف وفهارس تجزئة أو B-tree تسرع بحثا، واستعلامات تعلن ماذا تريد لا كيف، ومعاملات تضمن سلامة عند فشل. كورسات SQL وقواعد البيانات تعمقها، لكن بذرتها هنا: هيكل بيانات دائم بواجهة استعلام.",
          ],
          en: [
            "Define your stack by push/pop/peek interface, implement with a list today and linked list tomorrow without changing users. This separation of concerns builds libraries and large systems. Interface is contract; implementation is measurable, swappable detail.",
            "A database applies the idea on disk: tables, rows, and hash or B-tree indexes speeding search, queries declaring what not how, transactions guaranteeing safety on failure. SQL and database courses deepen it, but its seed is here: a persistent data structure with a query interface.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Stack:\n    def __init__(self):\n        self._items = []  # implementation detail, swappable\n    def push(self, x):\n        self._items.append(x)\n    def pop(self):\n        return self._items.pop()\n    def peek(self):\n        return self._items[-1] if self._items else None\ns = Stack()\ns.push("first"); s.push("second")\nprint(s.peek(), s.pop(), s.peek())',
          explanation: {
            ar: "نوع مجرد بواجهة ثابتة وتنفيذ مخفي.",
            en: "Abstract type with stable interface, hidden implementation.",
          },
          expectedOutput: "second second first",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تسريب التنفيذ يكسر التجريد",
            en: "Warning: leaking implementation breaks abstraction",
          },
          body: {
            ar: "إن اعتمد مستخدموك على تفاصيل داخلية فلن تستطيع تبديل التنفيذ أبدًا دون كسرهم.",
            en: "If users depend on internal details you can never swap implementation without breaking them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة لكل شيء مهما كبر البحث",
          en: "Mistake: a list for everything however big search grows",
        },
        body: {
          ar: "بحث خطي متكرر في ملايين يحتاج تجزئة أو فهرسا؛ قس العملية المتكررة واختر لها.",
          en: "Repeated linear search in millions needs hashing or an index; measure the frequent operation and choose for it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء هيكل مخصص بلا قياس",
          en: "Mistake: building custom structures without measurement",
        },
        body: {
          ar: "مدمجات اللغة محسنة ومختبرة؛ التخصيص بلا دليل عبء صيانة وأخطاء.",
          en: "Language built-ins are optimized and tested; customization without evidence is maintenance and bug burden.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تجزئة مرتبة أو شجرة بحث بمفتاح فقط",
          en: "Mistake: expecting hash order or tree key-only search",
        },
        body: {
          ar: "التجزئة لا ترتب، والشجرة ترتب لكن بحثها لوغاريتمي؛ اختر حسب حاجة الترتيب.",
          en: "Hashing does not order; trees order but search logarithmically; choose by ordering need.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم هياكل تطبيق مهام (Exercise: design structures for a task app)",
          en: "Exercise: design structures for a task app",
        },
        prompt: {
          ar: "تطبيق مهام: بحث بمعرف، مهام اليوم مرتبة، تراجع حذف، ومهام خلفية. اختر هيكلا لكل وبرر بعملية وكلفة.",
          en: "Task app: lookup by ID, today's tasks ordered, undo delete, background jobs. Choose a structure for each and justify by operation and cost.",
        },
        requirements: {
          ar: [
            "أربعة اختيارات مبررة بعملية متكررة.",
            "كلفة عملية رئيسية لكل هيكل.",
          ],
          en: [
            "Four choices justified by frequent operation.",
            "Main operation cost per structure.",
          ],
        },
        hint: {
          ar: "لا هيكل واحد يخدم الأربعة بكفاءة.",
          en: "No single structure serves all four efficiently.",
        },
        solution: {
          language: "python",
          code: 'tasks = {1: "write report", 2: "call client"}   # hash by id\ntoday = [2, 1]                                    # ordered ids\nundo_stack = ["deleted task 3"]                   # LIFO\nfrom collections import deque\njobs = deque(["send email", "backup"])            # FIFO\nprint(tasks[1], today, undo_stack[-1], jobs[0])',
          explanation: {
            ar: "أربعة هياكل لأربع عمليات مختلفة.",
            en: "Four structures for four different operations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عد كلفة إدراج مصفوفة وقائمة (Exercise: count array versus linked insertion cost)",
          en: "Exercise: count array versus linked insertion cost",
        },
        prompt: {
          ar: "حاك إدراجا بوسط مصفوفة كبيرة وعد الإزاحات، وقارن بإدراج قائمة مرتبطة عند عقدة معروفة مفاهيميا.",
          en: "Simulate middle insertion in a large array counting shifts, compare conceptually with linked-list insertion at a known node.",
        },
        requirements: {
          ar: [
            "عد إزاحات عند أحجام متزايدة.",
            "استنتاج مقايضة وصول مقابل إدراج.",
          ],
          en: [
            "Shift counts at growing sizes.",
            "Access versus insertion trade-off conclusion.",
          ],
        },
        hint: {
          ar: "إدراج بالوسط يزيح نصف العناصر تقريبا.",
          en: "Middle insertion shifts about half the elements.",
        },
        solution: {
          language: "python",
          code: 'for n in [10, 100, 1000]:\n    shifts = n // 2\n    print(n, "middle insert shifts about", shifts,\n          "| linked at known node: 1 pointer change")',
          explanation: {
            ar: "مقايضة مصفوفة وقائمة بالأرقام.",
            en: "Array versus linked trade-off in numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هيكل البيانات يجعل عمليات متكررة رخيصة.",
      "مصفوفة وصول سريع وإدراج وسط مكلف، والعكس قائمة مرتبطة.",
      "مكدس LIFO وطابور FIFO وشجرة هرمية ورسم علاقات.",
      "تجزئة بحث بمفتاح متوسط O(1) بلا ترتيب.",
      "ADT واجهة ثابتة وتنفيذ قابل للتبديل.",
    ],
    takeawaysEn: [
      "A data structure makes frequent operations cheap.",
      "Array fast access, costly middle insert; linked list reverse.",
      "Stack LIFO, queue FIFO, tree hierarchy, graph relationships.",
      "Hashing key lookup average O(1), unordered.",
      "ADT: stable interface, swappable implementation.",
    ],
    glossary: [
      {
        term: "هيكل بيانات (Data structure)",
        definition: {
          ar: "هيكل بيانات: تنظيم يجعل عمليات سريعة.",
          en: "Organization making operations fast.",
        },
      },
      {
        term: "مكدس / طابور (Stack / Queue)",
        definition: {
          ar: "مكدس LIFO وطابور FIFO.",
          en: "Stack LIFO, queue FIFO.",
        },
      },
      {
        term: "جدول تجزئة (Hash table)",
        definition: {
          ar: "جدول تجزئة: مفتاح لقيمة ببحث سريع.",
          en: "Key to value with fast lookup.",
        },
      },
      {
        term: "شجرة / رسم (Tree / Graph)",
        definition: {
          ar: "شجرة هرمية ورسم عقد وحواف.",
          en: "Hierarchical tree; node-edge graph.",
        },
      },
      {
        term: "نوع مجرد (Abstract data type)",
        definition: {
          ar: "نوع مجرد: واجهة عمليات دون تنفيذ.",
          en: "Operation interface without implementation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: structure follows operation\nfrom collections import deque\nby_id = {7: "task"}          # hash lookup\nundo = ["edit"]              # stack\njobs = deque(["email"])      # queue\nprint(by_id[7], undo[-1], jobs[0])',
    quiz: [
      {
        questionAr: "سجل مليون طالب يبحث برقم جامعي باستمرار. الهيكل الأنسب؟",
        questionEn:
          "A million-student registry searched constantly by ID. Best structure?",
        optionsAr: [
          "قائمة بحث خطي",
          "جدول تجزئة/قاموس بمفتاح الرقم",
          "مكدس",
          "طابور",
        ],
        optionsEn: [
          "Linear-search list",
          "Hash table/dict keyed by ID",
          "Stack",
          "Queue",
        ],
        answer: 1,
        explanationAr: "بحث بمفتاح متكرر عمل التجزئة الأصلي.",
        explanationEn: "Repeated key lookup is hashing's home turf.",
      },
      {
        questionAr: "زر تراجع في محرر يحتاج هيكل؟",
        questionEn: "An editor undo button needs which structure?",
        optionsAr: ["طابور FIFO", "رسم", "مكدس LIFO", "تجزئة"],
        optionsEn: ["FIFO queue", "Graph", "LIFO stack", "Hash table"],
        answer: 2,
        explanationAr: "آخر إجراء يتراجع أولا.",
        explanationEn: "Last action undone first.",
      },
      {
        questionAr: "إدراج متكرر بوسط مصفوفة ضخمة بطيء لأن؟",
        questionEn:
          "Repeated middle insertion in a huge array is slow because?",
        optionsAr: [
          "المصفوفة لا تقبل إدراجًا",
          "الذاكرة تنفد دائمًا",
          "الفهرس يختفي",
          "إزاحة عناصر كثيرة كل مرة O(n)",
        ],
        optionsEn: [
          "Arrays accept no insertion",
          "Memory always runs out",
          "Index disappears",
          "Shifting many elements each time O(n)",
        ],
        answer: 3,
        explanationAr: "التجاور يجعل الإدراج الوسطي إزاحة جماعية.",
        explanationEn: "Contiguity makes middle insertion mass shifting.",
      },
      {
        questionAr: "فائدة نوع بيانات مجرد ADT أساسًا؟",
        questionEn: "Main benefit of an abstract data type?",
        optionsAr: [
          "تبديل التنفيذ دون تغيير المستخدمين",
          "تسريع كل العمليات تلقائيًا",
          "إلغاء الحاجة لاختبار",
          "حفظ البيانات على قرص",
        ],
        optionsEn: [
          "Swapping implementation without changing users",
          "Automatically speeding all operations",
          "Removing need for tests",
          "Storing data on disk",
        ],
        answer: 0,
        explanationAr: "الواجهة عقد ثابت والتنفيذ تفصيل.",
        explanationEn: "Interface is fixed contract, implementation detail.",
      },
    ],
  },
];
