import type { CourseLesson } from "@/data/course-types";

export const softwareTestingUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "test-design-equivalence-boundary-decision-state",
    titleAr:
      "تصميم حالات الاختبار (Test Design): تقسيم التكافؤ والحدود والقرار والحالة",
    titleEn:
      "Test design: equivalence partitioning, boundaries, decisions, and states",
    summaryAr:
      "لا نستطيع اختبار كل قيمة، فنصمم حالات ذكية بتقنيات مجربة: تقسيم التكافؤ (Equivalence Partitioning) يختار ممثلًا من كل مجموعة متشابهة، وتحليل الحدود (Boundary Value Analysis) يفحص أطراف النطاقات حيث تختبئ العيوب، وجدول القرار (Decision Table) يغطي تركيبات شروط، وانتقال الحالة (State Transition) يفحص رحلات كالطلب من سلة إلى مدفوع إلى مشحون. نطبقها على عمر وقسيمة وطلب متجر سند بأعداد حالات محسوبة.",
    summaryEn:
      "We cannot test every value, so we design smart cases with proven techniques: equivalence partitioning picks a representative from each similar group, boundary value analysis checks range edges where defects hide, decision tables cover condition combinations, and state transition checks journeys like an order from cart to paid to shipped. We apply them to Sanad Store age, coupon, and order with counted cases.",
    duration: "90 دقيقة",
    source:
      "https://www.istqb.org/certifications/certified-tester-foundation-level",
    prerequisitesAr: [
      "وحدة الأساسيات: حالة الاختبار وخطة المخاطر ومستويات وأنواع الاختبار.",
      "مثالنا الجاري: قسيمة خصم بنسبة بين 1 و50، وطلب يمر بحالات متتابعة.",
    ],
    prerequisitesEn: [
      "Foundations unit: test case, risk plan, levels and types.",
      "Running example: discount coupon rate between 1 and 50, and an order moving through states.",
    ],
    objectivesAr: [
      "تقسيم نطاق قيم إلى مجموعات تكافؤ صالحة وغير صالحة واختيار ممثلين.",
      "اشتقاق قيم حدية لكل طرف: قبل الحد وعنده وبعده مباشرة.",
      "بناء جدول قرار لتركيبات شروط واختزال المستحيل والمكرر منها.",
      "رسم انتقالات حالة طلب وفحص انتقالات صالحة وممنوعة.",
      "حساب عدد حالات كل تقنية وتبرير تغطيتها مقابل اختبار شامل مستحيل.",
    ],
    objectivesEn: [
      "Partition a value range into valid and invalid equivalence groups and pick representatives.",
      "Derive boundary values per edge: just before, at, and just after.",
      "Build a decision table for condition combinations and reduce impossible/duplicated ones.",
      "Draw order state transitions and check valid and forbidden transitions.",
      "Count cases per technique and justify coverage vs impossible exhaustive testing.",
    ],
    explanationAr: [
      "تقسيم التكافؤ (Equivalence Partitioning) فكرته أن قيمًا كثيرة تتصرف بالطريقة نفسها، فاختبار واحدة منها يمثل مجموعتها. قسيمة خصم صالحة بين واحد وخمسين بالمئة: مجموعة صالحة واحدة يمثلها خمسة وعشرون، ومجموعة غير صالحة تحت الواحد يمثلها صفر أو سالب، وأخرى فوق الخمسين يمثلها واحد وخمسون. ثلاث حالات تغطي منطق النطاق بدل خمسين حالة مكررة، بشرط أن يكون التقسيم صحيحًا فعلًا لا افتراضًا كسولًا.",
      "تحليل القيم الحدية (Boundary Value Analysis) يكمل التكافؤ لأن العيوب تتجمع عند الأطراف: مبرمج كتب أصغر من بدل أصغر من أو يساوي، فيرفض الخمسين الصالحة أو يقبل الواحد والخمسين الممنوعة. لكل حد ثلاث قيم: قبله مباشرة وعنده وبعده مباشرة. لحدي واحد وخمسين نحصل على صفر وواحد واثنين، وتسعة وأربعين وخمسين وواحد وخمسين. ست حالات حدية تصطاد عيوب المقارنة الأشهر في البرمجة.",
      "جدول القرار (Decision Table) لتركيبات شروط تتفاعل: قسيمة صالحة؟ منتج مخفض أصلًا؟ عميل مسجل؟ ثلاث شروط تعني ثماني تركيبات نظريًا، نرسمها أعمدة ونحدد فعل كل تركيبة، ثم نختزل المستحيل والمكرر. الجدول يكشف تركيبة لم يفكر فيها أحد، كقسيمة صالحة على منتج مخفض لزائر غير مسجل، قبل أن يكشفها عميل في موسم تخفيضات.",
      "انتقال الحالة (State Transition) لما له ذاكرة ومراحل: طلب يبدأ سلة، ثم بانتظار دفع، ثم مدفوع، ثم مشحون، ثم مسلم، وقد يلغى من مراحل معينة فقط. نرسم الحالات والانتقالات الصالحة، ونفحص كل انتقال صالح، والأهم انتقالات ممنوعة: شحن قبل دفع، إلغاء بعد تسليم، دفع مرتين. عيوب الحالة من أخطر عيوب التجارة لأنها تخلق مالًا ومخزونًا من لا شيء.",
    ],
    explanationEn: [
      "Equivalence partitioning's idea is that many values behave the same way, so testing one represents its group. A valid discount coupon between one and fifty percent: one valid group represented by twenty-five, an invalid group below one represented by zero or negative, another above fifty represented by fifty-one. Three cases cover range logic instead of fifty duplicates, provided the partitioning is truly correct, not a lazy assumption.",
      "Boundary value analysis completes partitioning because defects cluster at edges: a programmer wrote less-than instead of less-than-or-equal, rejecting valid fifty or accepting forbidden fifty-one. Each boundary gets three values: just before, at, just after. For boundaries one and fifty: zero, one, two, and forty-nine, fifty, fifty-one. Six boundary cases hunt programming's most famous comparison defects.",
      "A decision table handles interacting condition combinations: coupon valid? Product already discounted? Customer registered? Three conditions mean eight theoretical combinations; we draw them as columns, define each combination's action, then reduce impossible and duplicated ones. The table reveals a combination nobody considered—valid coupon on discounted product for an unregistered visitor—before a customer reveals it in sale season.",
      "State transition suits things with memory and stages: an order starts cart, then pending payment, paid, shipped, delivered, and may cancel only from certain stages. We draw states and valid transitions, check each valid one, and more importantly forbidden ones: ship before pay, cancel after delivery, pay twice. State defects are among commerce's most dangerous because they create money and stock from nothing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حدود قسيمة الخصم",
          en: "Start here: an easy example first — discount coupon boundaries",
        },
        paragraphs: {
          ar: [
            "قسيمة صالحة من واحد إلى خمسين بالمئة شاملة الطرفين. بدل اختبار كل نسبة، نختبر الحدود الستة وممثلًا أوسط. الكود يفحص كل قيمة ويطبع حكمها؛ لاحظ أن صفرًا وواحدًا وخمسين مرفوضة، وواحدًا وخمسين مقبولة رغم أنهما الطرفان تمامًا.",
            "شرح سطرًا سطرًا: (1) def valid(rate) دالة تسأل هل النسبة صالحة. (2) return 1 <= rate <= 50 تعني النسبة بين واحد وخمسين شاملة، وعلامة <= تعني أصغر من أو يساوي. (3) for rate in [...] يمر على القيم الحدية والممثل الأوسط خمسة وعشرين. (4) print تطبع القيمة وحكمها. غيّر <= الأخيرة إلى < ولاحظ رفض الخمسين الصالحة؛ هذا عيب الحد الأشهر بعينه.",
          ],
          en: [
            "A valid coupon from one to fifty percent inclusive. Instead of testing every rate, we test six boundaries and a middle representative. The code checks each value and prints its verdict; notice zero and fifty-one rejected, one and fifty accepted though exactly at the edges.",
            "Line by line: (1) def valid(rate) asks whether the rate is valid. (2) return 1 <= rate <= 50 means rate between one and fifty inclusive; <= means less than or equal. (3) for rate in [...] iterates boundary values and middle representative twenty-five. (4) print shows value and verdict. Change the last <= to < and watch valid fifty rejected; that is the most famous boundary defect itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def valid(rate):\n    return 1 <= rate <= 50\n\nfor rate in [0, 1, 2, 25, 49, 50, 51]:\n    print(rate, valid(rate))",
          explanation: {
            ar: "قيم حدية وممثل تكافؤ أوسط لنطاق قسيمة واحد إلى خمسين.",
            en: "Boundary values and a middle equivalence representative for a 1-50 coupon range.",
          },
          expectedOutput:
            "0 False\n1 True\n2 True\n25 True\n49 True\n50 True\n51 False",
        },
        table: {
          title: {
            ar: "قرار: أي تقنية تصميم لسؤالي؟",
            en: "Decision: which design technique for my question?",
          },
          headers: {
            ar: ["شكل المشكلة", "التقنية", "مثال متجر سند"],
            en: ["Problem shape", "Technique", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: [
                "نطاق قيم واسع متشابه السلوك",
                "تقسيم تكافؤ",
                "ممثل من صالح وتحت وفوق",
              ],
              cellsEn: [
                "Wide value range, similar behavior",
                "Equivalence partitioning",
                "Representative from valid, below, above",
              ],
            },
            {
              cellsAr: ["أطراف نطاق ومقارنات", "قيم حدية", "0،1،2 و49،50،51"],
              cellsEn: [
                "Range edges and comparisons",
                "Boundary values",
                "0,1,2 and 49,50,51",
              ],
            },
            {
              cellsAr: [
                "شروط تتفاعل بتركيبات",
                "جدول قرار",
                "قسيمة×مخفض×مسجل = 8 تركيبات",
              ],
              cellsEn: [
                "Interacting condition combinations",
                "Decision table",
                "Coupon x discounted x registered = 8",
              ],
            },
            {
              cellsAr: [
                "مراحل وذاكرة وانتقالات",
                "انتقال حالة",
                "سلة-دفع-شحن-تسليم وإلغاء ممنوع",
              ],
              cellsEn: [
                "Stages, memory, transitions",
                "State transition",
                "Cart-pay-ship-deliver, forbidden cancel",
              ],
            },
            {
              cellsAr: [
                "عوامل كثيرة كلها مهمة جزئيًا",
                "أزواج (Pairwise)",
                "متصفح×جهاز×لغة بتغطية أزواج",
              ],
              cellsEn: [
                "Many factors, each partly important",
                "Pairwise",
                "Browser x device x language pair coverage",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التقنية تختزل بذكاء لا تحذف بعشوائية",
            en: "Note: techniques reduce smartly, not delete randomly",
          },
          body: {
            ar: "كل حالة محذوفة يجب أن يبررها ممثل أو حد أو تركيبة مكررة، وإلا فهي تغطية ضائعة.",
            en: "Every removed case must be justified by a representative, boundary, or duplicate combination, or it is lost coverage.",
          },
        },
      },
      {
        title: {
          ar: "جدول القرار: ثماني تركيبات لا تفوت واحدة",
          en: "Decision table: eight combinations, none missed",
        },
        paragraphs: {
          ar: [
            "شروط القسيمة الثلاثة: صالحة، منتج غير مخفض، عميل مسجل. القاعدة: تطبق فقط إن تحققت الثلاثة. جدول القرار يرسم التركيبات الثماني وأفعالها، فيظهر أن سبعًا ترفض وواحدة تقبل، وأن رسالة الرفض يجب أن تختلف بحسب السبب: منتهية، أو منتج مخفض، أو سجل دخولك. بلا جدول قد تختبر القبول ورفضًا واحدًا وتفوت رسائل وأسبابًا أخرى.",
            "اختزال الجدول ممكن حين لا يهم شرط بعد فشل سابق: قسيمة منتهية ترفض مهما كان الباقي، فتدمج تركيباتها في قاعدة واحدة. الاختزال الواعي يقلل حالات دون فقدان منطق، ويوثق لماذا. أما حذف تركيبة لأنها «لن تحدث» بلا دليل فمقامرة؛ المستخدمون يفعلون ما لم نتوقعه بانتظام مدهش.",
          ],
          en: [
            "Three coupon conditions: valid, product not discounted, customer registered. Rule: applies only if all three hold. The decision table draws eight combinations and actions, showing seven reject and one accepts, and rejection messages must differ by cause: expired, discounted product, or sign in. Without a table you might test acceptance and one rejection, missing other messages and causes.",
            "Table reduction is possible when a condition stops mattering after an earlier failure: an expired coupon rejects whatever the rest, merging its combinations into one rule. Conscious reduction cuts cases without losing logic, documenting why. Deleting a combination because it 'will not happen' without evidence is gambling; users do the unexpected with remarkable regularity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def apply_coupon(valid, not_discounted, registered):\n    return valid and not_discounted and registered\n\ncount = 0\nfor v in [True, False]:\n    for d in [True, False]:\n        for r in [True, False]:\n            count += apply_coupon(v, d, r)\nprint("accepted combinations:", count, "of 8")',
          explanation: {
            ar: "تركيبة واحدة من ثمانٍ تقبل القسيمة وفق الشروط الثلاثة.",
            en: "One of eight combinations accepts the coupon under the three conditions.",
          },
          expectedOutput: "accepted combinations: 1 of 8",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسالة الرفض جزء من القرار",
            en: "Tip: rejection message is part of the decision",
          },
          body: {
            ar: "جدول قرار بلا رسائل وأفعال لكل تركيبة ناقص؛ المستخدم يحتاج سببًا قابلًا للتصرف.",
            en: "A decision table without messages and actions per combination is incomplete; users need an actionable reason.",
          },
        },
      },
      {
        title: {
          ar: "انتقالات حالة الطلب: الممنوع أهم من المسموح",
          en: "Order state transitions: forbidden matters more than allowed",
        },
        paragraphs: {
          ar: [
            "حالات الطلب: سلة، بانتظار دفع، مدفوع، مشحون، مسلم، ملغي. انتقالات صالحة: سلة إلى انتظار دفع، إلى مدفوع، إلى مشحون، إلى مسلم، وإلغاء قبل الشحن. ممنوعة: شحن من سلة، تسليم قبل شحن، إلغاء بعد تسليم، دفع طلب ملغي. كل انتقال ممنوع حالة سلبية تحرس مالًا ومخزونًا؛ واجهة تخفي الزر لا تكفي إن قبل الخادم الطلب مباشرة.",
            "افحص أيضًا انتقالات مكررة ومتزامنة: ضغط دفع مرتين، إلغاء وشحن في اللحظة نفسها، إعادة محاولة شبكة ترسل طلبًا مكررًا. عيوب الحالة تظهر عند التكرار والتزامن لا في الرحلة الهادئة الواحدة. صمم حالاتك حول ما يجب ألا يحدث بقدر ما يجب أن يحدث.",
          ],
          en: [
            "Order states: cart, pending payment, paid, shipped, delivered, cancelled. Valid transitions: cart to pending, to paid, to shipped, to delivered, cancel before shipping. Forbidden: ship from cart, deliver before ship, cancel after delivery, pay a cancelled order. Each forbidden transition is a negative case guarding money and stock; a UI hiding the button is not enough if the server accepts the request directly.",
            "Also check repeated and concurrent transitions: double-click pay, cancel and ship simultaneously, network retry sending a duplicate order. State defects appear under repetition and concurrency, not in one calm journey. Design cases around what must not happen as much as what must.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'allowed = {\n    "cart": ["pending", "cancelled"],\n    "pending": ["paid", "cancelled"],\n    "paid": ["shipped"],\n    "shipped": ["delivered"],\n    "delivered": [],\n    "cancelled": [],\n}\nprint("ship from cart:", "shipped" in allowed["cart"])\nprint("ship from paid:", "shipped" in allowed["paid"])',
          explanation: {
            ar: "خريطة انتقالات صالحة تكشف الممنوع: شحن من سلة مرفوض، من مدفوع مقبول.",
            en: "Valid transition map revealing forbidden: ship from cart rejected, from paid accepted.",
          },
          expectedOutput: "ship from cart: False\nship from paid: True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إخفاء الزر ليس حماية انتقال",
            en: "Warning: hiding a button is not transition protection",
          },
          body: {
            ar: "الخادم يجب أن يرفض الانتقال الممنوع حتى لو أرسل الطلب مباشرة دون واجهة.",
            en: "The server must reject forbidden transitions even if the request is sent directly without UI.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار قيم وسطى فقط وتجاهل الحدود",
          en: "Mistake: testing only middle values, ignoring boundaries",
        },
        body: {
          ar: "عيوب المقارنة تسكن الأطراف. لكل حد قبل وعند وبعد مباشرة.",
          en: "Comparison defects live at edges. For each boundary: before, at, after.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم تكافؤ مفترض بلا تحقق",
          en: "Mistake: assumed equivalence partitioning without verification",
        },
        body: {
          ar: "إن اختلف سلوك داخل مجموعة، تقسيمك خاطئ. تحقق من قواعد العمل لكل مجموعة.",
          en: "If behavior differs inside a group, your partition is wrong. Verify business rules per group.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فحص انتقالات صالحة فقط",
          en: "Mistake: checking only valid transitions",
        },
        body: {
          ar: "الممنوع يحرس المال والمخزون. شحن قبل دفع وإلغاء بعد تسليم حالات أساسية.",
          en: "Forbidden guards money and stock. Ship before pay and cancel after delivery are core cases.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدود عمر التسجيل",
          en: "Exercise: registration age boundaries",
        },
        prompt: {
          ar: "تسجيل متجر سند مسموح من 18 إلى 99 شاملًا. اشتق مجموعات تكافؤ وقيمًا حدية كاملة مع متوقع كل قيمة.",
          en: "Sanad Store registration allowed from 18 to 99 inclusive. Derive equivalence groups and full boundary values with expected per value.",
        },
        requirements: {
          ar: [
            "ثلاث مجموعات تكافؤ بممثل لكل منها.",
            "ست قيم حدية بمتوقع قبول أو رفض.",
          ],
          en: [
            "Three equivalence groups with a representative each.",
            "Six boundary values with accept/reject expected.",
          ],
        },
        hint: {
          ar: "حدان: 18 و99، ولكل منهما قبل وعند وبعد.",
          en: "Two boundaries: 18 and 99, each before/at/after.",
        },
        solution: {
          language: "text",
          code: "Groups: <18 reject (10), 18-99 accept (30), >99 reject (120).\nBoundaries: 17 R, 18 A, 19 A, 98 A, 99 A, 100 R.",
          explanation: {
            ar: "تكافؤ وحدود معًا يغطيان النطاق بلا اختبار كل عمر.",
            en: "Equivalence plus boundaries cover the range without testing every age.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جدول قرار شحن مجاني",
          en: "Exercise: free-shipping decision table",
        },
        prompt: {
          ar: "شحن مجاني إن تجاوز الطلب 200 أو كان العميل عضوية ذهبية، ولا يطبق على منتجات ثقيلة. ارسم تركيبات الشروط الثلاثة وأفعالها واختزل المكرر بمبرر.",
          en: "Free shipping if order exceeds 200 or customer is gold member, never for heavy products. Draw three-condition combinations and actions, reduce duplicates with justification.",
        },
        requirements: {
          ar: [
            "ثماني تركيبات أو مختزلة موثقة الاختزال.",
            "فعل ورسالة لكل تركيبة.",
          ],
          en: [
            "Eight combinations or documented reduction.",
            "Action and message per combination.",
          ],
        },
        hint: {
          ar: "الثقيل يلغي المجاني مهما كان الباقي؛ لاحظ الاختزال.",
          en: "Heavy cancels free shipping whatever the rest; notice reduction.",
        },
        solution: {
          language: "text",
          code: "Heavy=Yes -> paid shipping (4 combos merged, reason shown).\nHeavy=No, >200 or Gold -> free. Heavy=No, neither -> paid.\n8 combos reduced to 3 rules with documented merge.",
          explanation: {
            ar: "جدول كامل ثم اختزال واعٍ بلا فقدان منطق.",
            en: "Full table then conscious reduction without logic loss.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقسيم التكافؤ يختار ممثلًا من كل مجموعة متشابهة السلوك.",
      "القيم الحدية قبل الحد وعنده وبعده تصطاد عيوب المقارنة الأشهر.",
      "جدول القرار يغطي تركيبات الشروط ورسائل كل تركيبة.",
      "انتقال الحالة يفحص الممنوع بقدر المسموح حماية للمال والمخزون.",
      "التصميم الجيد يختزل بعدد محسوب ومبرر لا بحذف عشوائي.",
    ],
    takeawaysEn: [
      "Equivalence partitioning picks a representative from each similar-behavior group.",
      "Boundary values before, at, and after hunt the most famous comparison defects.",
      "Decision tables cover condition combinations and each combination's message.",
      "State transition checks forbidden as much as allowed, guarding money and stock.",
      "Good design reduces by counted, justified cases, not random deletion.",
    ],
    glossary: [
      {
        term: "تقسيم التكافؤ (Equivalence Partitioning)",
        definition: {
          ar: "تجميع قيم متشابهة السلوك واختبار ممثل من كل مجموعة.",
          en: "Grouping similar-behavior values and testing one representative each.",
        },
      },
      {
        term: "تحليل القيم الحدية (Boundary Value Analysis)",
        definition: {
          ar: "فحص قبل الحد وعنده وبعده حيث تتجمع عيوب المقارنة.",
          en: "Checking before, at, and after boundaries where comparison defects cluster.",
        },
      },
      {
        term: "جدول القرار (Decision Table)",
        definition: {
          ar: "رسم تركيبات الشروط وأفعال كل تركيبة ورسائلها.",
          en: "Drawing condition combinations with each combination's action and message.",
        },
      },
      {
        term: "انتقال الحالة (State Transition)",
        definition: {
          ar: "فحص انتقالات صالحة وممنوعة بين مراحل ذات ذاكرة.",
          en: "Checking valid and forbidden transitions between stages with memory.",
        },
      },
      {
        term: "الأزواج (Pairwise Testing)",
        definition: {
          ar: "تغطية كل زوج عوامل مرة بدل كل التركيبات الكاملة.",
          en: "Covering every factor pair once instead of all full combinations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def valid(rate):\n    return 1 <= rate <= 50\n\nfor rate in [0, 1, 2, 25, 49, 50, 51]:\n    print(rate, valid(rate))",
    quiz: [
      {
        questionAr:
          "قسيمة صالحة 1-50 رفضت نسبة 50 تمامًا. أي تقنية كانت ستصطادها؟",
        questionEn:
          "Valid 1-50 coupon rejected exactly 50. Which technique would catch it?",
        optionsAr: [
          "ممثل أوسط فقط",
          "قبول بيتا فقط",
          "فحص دخان سطحي",
          "القيم الحدية عند الطرف الأعلى",
        ],
        optionsEn: [
          "Middle representative only",
          "Beta acceptance only",
          "Shallow smoke check",
          "Boundary values at the upper edge",
        ],
        answer: 3,
        explanationAr: "عيب أصغر من بدل أصغر من أو يساوي يسكن الحد نفسه.",
        explanationEn:
          "Less-than vs less-or-equal defect lives exactly at the boundary.",
      },
      {
        questionAr: "ثلاث شروط ثنائية في جدول قرار تعني تركيبات نظرية؟",
        questionEn:
          "Three binary conditions in a decision table mean how many theoretical combinations?",
        optionsAr: [
          "ثماني تركيبات قبل الاختزال الواعي",
          "ثلاث تركيبات",
          "ست تركيبات",
          "تركيبة واحدة",
        ],
        optionsEn: [
          "Eight combinations before conscious reduction",
          "Three combinations",
          "Six combinations",
          "One combination",
        ],
        answer: 0,
        explanationAr:
          "اثنان أس ثلاثة يساوي ثمانية، ثم نختزل المستحيل والمكرر بمبرر.",
        explanationEn:
          "Two to the power three is eight, then reduce impossible/duplicated with justification.",
      },
      {
        questionAr:
          "طلب مسلم ألغي فعاد مبلغه وبقي المنتج عند العميل. فشل أي تصميم؟",
        questionEn:
          "Delivered order cancelled, refunded, product kept by customer. Which design failed?",
        optionsAr: [
          "قيمة حدية عمر",
          "انتقال حالة ممنوع: إلغاء بعد تسليم",
          "تكافؤ قسيمة",
          "دخان بناء",
        ],
        optionsEn: [
          "Age boundary value",
          "Forbidden state transition: cancel after delivery",
          "Coupon equivalence",
          "Build smoke",
        ],
        answer: 1,
        explanationAr: "مراحل الطلب وانتقالاتها الممنوعة تحرس المال والمخزون.",
        explanationEn:
          "Order stages and forbidden transitions guard money and stock.",
      },
      {
        questionAr: "ممثل تكافؤ واحد لكل مجموعة يكفي بشرط ماذا؟",
        questionEn:
          "One equivalence representative per group suffices provided what?",
        optionsAr: [
          "أن الممثل رقم جميل",
          "أن الوقت ضيق دائمًا",
          "أن سلوك قيم المجموعة متشابه فعلًا بقاعدة عمل موثقة",
          "لا شرط إطلاقًا",
        ],
        optionsEn: [
          "The representative is a pretty number",
          "Time is always tight",
          "Group values truly behave alike by documented business rule",
          "No condition at all",
        ],
        answer: 2,
        explanationAr: "تقسيم خاطئ يخفي اختلاف سلوك داخل مجموعة مفترضة.",
        explanationEn:
          "Wrong partitioning hides differing behavior inside an assumed group.",
      },
    ],
  },
  {
    slug: "unit-testing-pytest-aaa-fixtures-mocks-coverage",
    titleAr:
      "اختبار الوحدة بـpytest (Unit Testing): ترتيب وفعل وتأكيد وتغطية صادقة",
    titleEn:
      "Unit testing with pytest: arrange-act-assert, fixtures, mocks, honest coverage",
    summaryAr:
      "اختبار الوحدة الجيد صغير سريع معزول يفحص سلوكًا واحدًا ويشير لمكان الفشل بدقة. نتعلم نمط ترتيب-فعل-تأكيد (Arrange-Act-Assert)، والتجهيزات (Fixtures) لبيانات مشتركة، والتمثيل بمعاملات (Parametrize) لحالات حدية، والبدائل (Mocks/Fakes) لعزل اعتماديات كالدفع والوقت، وقياس التغطية (Coverage) بصدق: نسبة أسطر منفذة لا نسبة صحة. كل ذلك على منطق متجر سند بـpytest.",
    summaryEn:
      "A good unit test is small, fast, isolated, checks one behavior, and pinpoints failure. We learn arrange-act-assert, fixtures for shared data, parametrize for boundary cases, mocks/fakes to isolate dependencies like payment and time, and honest coverage measurement: percent of lines executed, not percent correct. All on Sanad Store logic with pytest.",
    duration: "90 دقيقة",
    source: "https://docs.pytest.org/en/stable/how-to/fixtures.html",
    prerequisitesAr: [
      "الدروس السابقة: أول اختبار pytest، وتصميم حالات حدودية، ومستويات الاختبار.",
      "مثالنا الجاري: دوال خصم وشحن ومخزون في متجر سند.",
    ],
    prerequisitesEn: [
      "Previous lessons: first pytest test, boundary design, test levels.",
      "Running example: discount, shipping, and stock functions in Sanad Store.",
    ],
    objectivesAr: [
      "كتابة اختبار وحدة بنمط ترتيب-فعل-تأكيد وسلوك واحد واضح الاسم.",
      "استخدام تجهيزات (Fixtures) ومعاملات (Parametrize) دون تكرار فوضوي.",
      "عزل اعتماديات ببدائل (Fake/Mock) والتمييز بينهما وبين الحقيقي.",
      "فحص استثناءات وحالات حدية وسلبية في مستوى الوحدة.",
      "قراءة تغطية (Coverage) بصدق وعدم مطاردة مئة بالمئة عمياء.",
    ],
    objectivesEn: [
      "Write a unit test in arrange-act-assert with one behavior and clear name.",
      "Use fixtures and parametrize without chaotic duplication.",
      "Isolate dependencies with fakes/mocks and distinguish them from real.",
      "Check exceptions, boundary, and negative cases at unit level.",
      "Read coverage honestly without blindly chasing one hundred percent.",
    ],
    explanationAr: [
      "نمط ترتيب-فعل-تأكيد (Arrange-Act-Assert) هيكل كل اختبار وحدة واضح: رتّب بيانات وحالة، افعل استدعاءً واحدًا، تأكد من نتيجة واحدة منطقية. اسم الاختبار يروي السلوك: test_discount_caps_at_fifty_percent أبلغ من test1. اختبار يفحص خمسة سلوكيات ويفشل لا يخبرك أيها كسر؛ اختبار لسلوك واحد فشله تشخيص فوري. الصغر هنا قوة لا ضعف.",
      "التجهيزات (Fixtures) في pytest دوال تجهز بيانات أو حالة مشتركة وتحقن في الاختبارات بطلبها بالاسم: سلة جاهزة، مستخدم تجريبي، قاعدة ذاكرة مؤقتة. التمثيل بمعاملات (Parametrize) يشغل الاختبار نفسه بقيم متعددة: حدود قسيمة صفر وواحد وخمسين وواحد وخمسين في جدول واحد. بهما يختفي التكرار النسخي الذي يجعل صيانة الاختبارات كابوسًا عند أول تغيير قاعدة.",
      "البدائل تعزل الوحدة عن اعتماديات بطيئة أو خطرة أو غير حتمية: بوابة دفع حقيقية، وقت نظام، شبكة، عشوائية. البديل البسيط (Fake) تنفيذ خفيف يعمل كقاموس ذاكرة، والمحاكاة (Mock) تسجل الاستدعاءات لتتأكد أنها حدثت بالوسائط الصحيحة، والجذع (Stub) يعيد قيمة مجهزة. قاعدة: بدّل حدود النظام لا قلب المنطق الذي تختبره، وإلا اختبرت بدائلك لا منتجك.",
      "التغطية (Coverage) نسبة أسطر أو فروع نفذتها الاختبارات. مفيدة ككشاف مناطق لم تلمس أبدًا، وخطرة كهدف أعمى: مئة بالمئة أسطر بلا تأكيدات ذات معنى تغطية كاملة وثقة صفرية. اسأل دائمًا: هل التأكيد يفحص نتيجة عمل مهمة؟ هل حدود وسلبية مغطاة؟ تغطية فروع (Branch) أقوى من أسطر لأنها تفحص اتجاهي كل شرط. الرقم بداية سؤال لا نهاية حكم.",
    ],
    explanationEn: [
      "Arrange-act-assert structures every clear unit test: arrange data and state, act with one call, assert one logical result. The test name tells the behavior: test_discount_caps_at_fifty_percent beats test1. A test checking five behaviors that fails does not tell which broke; a one-behavior test's failure is instant diagnosis. Smallness here is strength, not weakness.",
      "Fixtures in pytest are functions preparing shared data or state, injected into tests by name request: ready cart, test user, temporary in-memory database. Parametrize runs the same test with multiple values: coupon boundaries zero, one, fifty, fifty-one in one table. Together they remove copy duplication that makes test maintenance a nightmare at the first rule change.",
      "Doubles isolate the unit from slow, dangerous, or nondeterministic dependencies: real payment gateway, system time, network, randomness. A fake is a light working implementation like an in-memory dictionary, a mock records calls to verify they happened with right arguments, a stub returns a prepared value. Rule: double system boundaries, not the logic core you test, or you test your doubles, not your product.",
      "Coverage is the percent of lines or branches tests executed. Useful as a spotlight on never-touched areas, dangerous as a blind target: one hundred percent lines with meaningless assertions is full coverage and zero confidence. Always ask: does the assertion check an important business result? Are boundaries and negatives covered? Branch coverage beats line because it checks both directions of each condition. The number starts a question, not ends judgment.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختبار خصم بترتيب وفعل وتأكيد",
          en: "Start here: an easy example first — discount test in arrange-act-assert",
        },
        paragraphs: {
          ar: [
            "دالة خصم بسقف خمسين بالمئة: قسيمة ستين لا تخصم أكثر من النصف حماية لهامش المتجر. الاختبار يرتب سعرًا وقسيمة، يفعل استدعاءً واحدًا، ويتأكد من الإجمالي. اسم الاختبار وحده يشرح القاعدة لمن يقرأ قائمة الفشل بعد أشهر.",
            "شرح سطرًا سطرًا: (1) def total(price, rate) دالة إجمالي بعد خصم. (2) capped = min(rate, 0.50) يأخذ الأصغر بين النسبة والسقف، فستون بالمئة تصبح خمسين. (3) return price * (1 - capped) يعيد الإجمالي. (4) def test_discount_caps_at_fifty_percent اسم يروي السلوك. (5) ترتيب: price وrate. (6) فعل: result = total(...). (7) تأكيد: assert result == 50. شغّل pytest -q ولاحظ نجاحًا واحدًا واضحًا.",
          ],
          en: [
            "A discount function capped at fifty percent: a sixty coupon discounts no more than half, protecting store margin. The test arranges price and coupon, acts with one call, asserts the total. The test name alone explains the rule to whoever reads the failure list months later.",
            "Line by line: (1) def total(price, rate) is the after-discount total function. (2) capped = min(rate, 0.50) takes the smaller of rate and cap, so sixty percent becomes fifty. (3) return price * (1 - capped) returns the total. (4) def test_discount_caps_at_fifty_percent names the behavior. (5) Arrange: price and rate. (6) Act: result = total(...). (7) Assert: assert result == 50. Run pytest -q and notice one clear pass.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def total(price, rate):\n    capped = min(rate, 0.50)\n    return price * (1 - capped)\n\ndef test_discount_caps_at_fifty_percent():\n    price, rate = 100, 0.60      # arrange\n    result = total(price, rate)  # act\n    assert result == 50          # assert",
          explanation: {
            ar: "اختبار وحدة بسلوك واحد واسم يروي قاعدة سقف الخصم.",
            en: "One-behavior unit test whose name tells the discount cap rule.",
          },
          expectedOutput:
            ".                                                                        [100%]\n1 passed",
        },
        table: {
          title: {
            ar: "قرار: أي بديل لاعتمادية؟",
            en: "Decision: which double for a dependency?",
          },
          headers: {
            ar: ["الحاجة", "البديل", "مثال متجر سند"],
            en: ["Need", "Double", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة مجهزة تعود فقط",
                "جذع (Stub)",
                "سعر صرف ثابت في اختبار تحويل",
              ],
              cellsEn: [
                "Only a prepared return value",
                "Stub",
                "Fixed exchange rate in conversion test",
              ],
            },
            {
              cellsAr: [
                "تنفيذ خفيف يعمل فعلًا",
                "بديل بسيط (Fake)",
                "مخزون قاموس ذاكرة بدل قاعدة",
              ],
              cellsEn: [
                "Light working implementation",
                "Fake",
                "In-memory dict stock instead of DB",
              ],
            },
            {
              cellsAr: [
                "التأكد أن استدعاء حدث بوسائط",
                "محاكاة (Mock)",
                "بريد تأكيد أرسل مرة لعنوان صحيح",
              ],
              cellsEn: [
                "Verify a call happened with arguments",
                "Mock",
                "Confirmation mail sent once to right address",
              ],
            },
            {
              cellsAr: [
                "اعتمادية رخيصة حتمية سريعة",
                "الحقيقي نفسه",
                "دالة خصم نقية بلا شبكة أو وقت",
              ],
              cellsEn: [
                "Cheap deterministic fast dependency",
                "The real thing",
                "Pure discount function, no network/time",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اسم الاختبار وثيقة",
            en: "Note: the test name is documentation",
          },
          body: {
            ar: "قائمة أسماء اختبارات جيدة تقرأ كمواصفة سلوك للمنتج؛ اجعلها تروي قواعد لا أرقامًا.",
            en: "A good test name list reads as a behavior specification; make it tell rules, not numbers.",
          },
        },
      },
      {
        title: {
          ar: "تجهيزات ومعاملات: حدود بلا نسخ ولصق",
          en: "Fixtures and parametrize: boundaries without copy-paste",
        },
        paragraphs: {
          ar: [
            "حدود القسيمة سبع قيم؛ كتابة سبعة اختبارات منسوخة تعني سبعة أماكن تعديل عند تغيير القاعدة. parametrize يجعلها جدول قيم ومتوقع في اختبار واحد، وفشل قيمة يسميها بدقة. fixture سلة جاهزة يجهز حالة مشتركة لاختبارات سلة كثيرة دون تكرار إعدادها في كل اختبار، ويعزل كل اختبار بنسخة نظيفة فلا يلوث اختبار آخر.",
            "عزل الاختبارات (Isolation) قاعدة ذهبية: كل اختبار ينجح وحده وبأي ترتيب ومع غيره. اختبار يعتمد على بقايا اختبار سابق قنبلة ترتيب تنفجر في CI. التجهيزات بنطاق مناسب وبيانات نظيفة لكل اختبار تحفظ العزل، والبدائل تمنع شبكة ووقتًا حقيقيين من جعل النتيجة حظًا.",
          ],
          en: [
            "Coupon boundaries are seven values; seven copied tests mean seven edit places when the rule changes. Parametrize makes them a value/expected table in one test, and a failing value is named precisely. A ready-cart fixture prepares shared state for many cart tests without repeating setup, isolating each test with a clean copy so tests do not pollute each other.",
            "Test isolation is golden: each test passes alone, in any order, with others. A test depending on a previous test's leftovers is an order bomb exploding in CI. Fixtures with right scope and clean data per test preserve isolation, and doubles stop real network and time making results luck.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pytest\n\ndef valid(rate):\n    return 1 <= rate <= 50\n\n@pytest.mark.parametrize("rate,expected", [\n    (0, False), (1, True), (25, True), (50, True), (51, False),\n])\ndef test_coupon_rate_boundaries(rate, expected):\n    assert valid(rate) == expected',
          explanation: {
            ar: "جدول حدود واحد يشغل خمس حالات مسماة القيم عند الفشل.",
            en: "One boundary table running five cases, naming values on failure.",
          },
          expectedOutput:
            ".....                                                                    [100%]\n5 passed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فشل معامل يجب أن يسمي قيمته",
            en: "Tip: a parametrized failure must name its value",
          },
          body: {
            ar: "جدول قيم واضحة يجعل تقرير الفشل يقول أي حد كسر دون إعادة تشغيل يدوية.",
            en: "A clear value table makes the failure report say which boundary broke without manual rerun.",
          },
        },
      },
      {
        title: {
          ar: "استثناءات وتغطية صادقة: ما لا يراه الرقم",
          en: "Exceptions and honest coverage: what the number cannot see",
        },
        paragraphs: {
          ar: [
            "سلوك الخطأ جزء من المواصفة: سعر سالب يجب أن يرفع استثناء واضحًا لا إجماليًا سالبًا صامتًا. pytest.raises يتأكد أن الاستثناء المتوقع حدث بنوعه ورسالته. اختبار سعيد المسار فقط يترك مسارات الخطأ، وهي حيث يعيش المستخدم الحقيقي نصف وقته، بلا حراسة.",
            "تقرير تغطية يقول تسعين بالمئة أسطر لا يقول هل التأكيدات ذات معنى، ولا هل حدود وسلبية فحصت، ولا هل بدائل أخفت عيب تكامل. اقرأ التغطية كخريطة مناطق مظلمة: فرع خصم منتهٍ لم ينفذ أبدًا سؤال مهم، أما مطاردة سطر تسجيل تافه لمئة بالمئة فمسرحية. الهدف ثقة سلوك لا رقم لوحة.",
          ],
          en: [
            "Error behavior is part of the specification: a negative price must raise a clear exception, not a silent negative total. pytest.raises verifies the expected exception happened with type and message. Happy-path-only testing leaves error paths, where real users live half their time, unguarded.",
            "A coverage report saying ninety percent lines does not say whether assertions mean anything, boundaries and negatives were checked, or doubles hid an integration defect. Read coverage as a map of dark areas: an expired-coupon branch never executed is an important question; chasing a trivial logging line to one hundred percent is theater. The goal is behavior confidence, not a dashboard number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pytest\n\ndef total(price, rate):\n    if price < 0:\n        raise ValueError("price cannot be negative")\n    return price * (1 - rate)\n\ndef test_negative_price_rejected():\n    with pytest.raises(ValueError, match="negative"):\n        total(-100, 0.10)',
          explanation: {
            ar: "مسار خطأ مختبر باستثناء متوقع النوع والرسالة.",
            en: "Error path tested with expected exception type and message.",
          },
          expectedOutput:
            ".                                                                        [100%]\n1 passed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تغطية كاملة بلا تأكيدات ثقة صفرية",
            en: "Warning: full coverage with no assertions is zero confidence",
          },
          body: {
            ar: "تنفيذ سطر لا يعني فحص نتيجته. اسأل عن معنى التأكيد قبل الاحتفال بالرقم.",
            en: "Executing a line does not mean checking its result. Ask about assertion meaning before celebrating the number.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار وحدة يلمس شبكة أو قاعدة حقيقية",
          en: "Mistake: unit test touching real network or database",
        },
        body: {
          ar: "يصبح بطيئًا متقلبًا غامض الفشل. اعزل الحدود ببدائل واترك الحقيقي للتكامل.",
          en: "It becomes slow, flaky, ambiguous. Isolate boundaries with doubles; leave real for integration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأكيدات ضعيفة كوجود قيمة فقط",
          en: "Mistake: weak assertions like mere existence",
        },
        body: {
          ar: "assert result لا يفحص صحة إجمالي. تأكد من قيمة عمل دقيقة وحدود وسلبية.",
          en: "assert result does not check total correctness. Assert exact business values, boundaries, negatives.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مطاردة مئة بالمئة تغطية كهدف",
          en: "Mistake: chasing one hundred percent coverage as a goal",
        },
        body: {
          ar: "تولد اختبارات مسرحية لأسطر تافهة. غط مخاطر وسلوكًا واترك الرقم كشافًا لا سيدًا.",
          en: "It breeds theater tests for trivial lines. Cover risks and behavior; keep the number a spotlight, not master.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبارات شحن بمعاملات",
          en: "Exercise: shipping tests with parametrize",
        },
        prompt: {
          ar: "شحن مجاني من 200 فأكثر، و30 دونها، ويرفض وزن سالب باستثناء. اكتب دالة واختبارات حدود بمعاملات واختبار استثناء.",
          en: "Free shipping from 200 up, 30 below, negative weight rejected with exception. Write the function, boundary tests with parametrize, and an exception test.",
        },
        requirements: {
          ar: [
            "حدود 199 و200 و201 ضمن الجدول.",
            "اسم اختبار يروي قاعدة الشحن المجاني.",
          ],
          en: [
            "Boundaries 199, 200, 201 in the table.",
            "Test name telling the free-shipping rule.",
          ],
        },
        hint: {
          ar: "ابدأ بجدول قيم ومتوقع قبل كتابة الدالة.",
          en: "Start with a value/expected table before writing the function.",
        },
        solution: {
          language: "python",
          code: "import pytest\ndef shipping(total, weight):\n    if weight < 0: raise ValueError('weight')\n    return 0 if total >= 200 else 30\n@pytest.mark.parametrize('total,fee', [(199,30),(200,0),(201,0)])\ndef test_free_shipping_from_200(total, fee):\n    assert shipping(total, 1) == fee",
          explanation: {
            ar: "حدود ومعاملات واسم قاعدة في اختبار صغير كامل.",
            en: "Boundaries, parametrize, and rule name in one small complete test.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بديل مخزون بسيط",
          en: "Exercise: simple stock fake",
        },
        prompt: {
          ar: "اكتب Fake مخزون بقاموس ذاكرة واختبار حجز منتج ينقص الكمية ويرفض حجزًا فوق المتاح، دون قاعدة بيانات.",
          en: "Write an in-memory dict stock fake and a test that reserving decrements quantity and rejects over-reservation, no database.",
        },
        requirements: {
          ar: ["عزل كامل عن قاعدة وشبكة.", "حالة نجاح وحالة رفض فوق المتاح."],
          en: [
            "Full isolation from database and network.",
            "Success case and over-available rejection case.",
          ],
        },
        hint: {
          ar: "القاموس يبدأ بكمية معروفة لكل اختبار نظيف.",
          en: "Dictionary starts with known quantity per clean test.",
        },
        solution: {
          language: "python",
          code: "class FakeStock:\n    def __init__(self): self.qty = {'book': 2}\n    def reserve(self, item, n):\n        if n > self.qty[item]: return False\n        self.qty[item] -= n; return True\ndef test_reserve_decrements_and_rejects_over():\n    s = FakeStock()\n    assert s.reserve('book', 2) is True\n    assert s.reserve('book', 1) is False",
          explanation: {
            ar: "بديل خفيف يعزل منطق الحجز ويفحص نجاحه ورفضه.",
            en: "Light fake isolating reservation logic, checking success and rejection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار وحدة سلوك واحد باسم يروي القاعدة بنمط ترتيب-فعل-تأكيد.",
      "تجهيزات ومعاملات تزيل التكرار وتحفظ عزل الاختبارات وترتيبها.",
      "بدائل تعزل حدود نظام بطيئة وخطرة، لا قلب المنطق المختبر.",
      "مسارات الخطأ والاستثناءات والحدود جزء من المواصفة المختبرة.",
      "التغطية كشاف مناطق مظلمة لا دليل صحة ولا هدف أعمى.",
    ],
    takeawaysEn: [
      "Unit test: one behavior, rule-telling name, arrange-act-assert.",
      "Fixtures and parametrize remove duplication and preserve isolation and order independence.",
      "Doubles isolate slow dangerous system boundaries, not the tested logic core.",
      "Error paths, exceptions, and boundaries are part of the tested specification.",
      "Coverage is a dark-area spotlight, not correctness proof or blind target.",
    ],
    glossary: [
      {
        term: "ترتيب-فعل-تأكيد (Arrange-Act-Assert)",
        definition: {
          ar: "هيكل اختبار: جهز، استدعِ، تأكد من نتيجة.",
          en: "Test structure: prepare, call, verify result.",
        },
      },
      {
        term: "التجهيزة (Fixture)",
        definition: {
          ar: "دالة تجهز حالة مشتركة نظيفة وتحقق في الاختبارات بالاسم.",
          en: "Function preparing clean shared state, injected into tests by name.",
        },
      },
      {
        term: "التمثيل بمعاملات (Parametrize)",
        definition: {
          ar: "تشغيل اختبار واحد بجدول قيم ومتوقع متعدد.",
          en: "Running one test with a table of values and expected results.",
        },
      },
      {
        term: "البديل البسيط (Fake)",
        definition: {
          ar: "تنفيذ خفيف يعمل بدل اعتمادية ثقيلة كقاعدة بيانات.",
          en: "Light working implementation replacing a heavy dependency like a database.",
        },
      },
      {
        term: "التغطية (Coverage)",
        definition: {
          ar: "نسبة أسطر أو فروع نفذتها الاختبارات، لا نسبة صحتها.",
          en: "Percent of lines/branches executed by tests, not their correctness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def total(price, rate):\n    capped = min(rate, 0.50)\n    return price * (1 - capped)\n\ndef test_discount_caps_at_fifty_percent():\n    price, rate = 100, 0.60      # arrange\n    result = total(price, rate)  # act\n    assert result == 50          # assert",
    quiz: [
      {
        questionAr:
          "اختبار وحدة يستدعي بوابة دفع حقيقية ويفشل أحيانًا بلا تغيير كود. المشكلة؟",
        questionEn:
          "Unit test calls a real payment gateway and sometimes fails with no code change. Problem?",
        optionsAr: [
          "اعتمادية شبكية غير معزولة جعلته بطيئًا متقلبًا",
          "اسم الاختبار طويل",
          "تغطية عالية جدًا",
          "assert دقيق جدًا",
        ],
        optionsEn: [
          "Unisolated network dependency made it slow and flaky",
          "Test name too long",
          "Coverage too high",
          "Assert too precise",
        ],
        answer: 0,
        explanationAr: "الوحدة تعزل الحدود ببدائل؛ الحقيقي مكانه التكامل.",
        explanationEn:
          "Unit isolates boundaries with doubles; real belongs to integration.",
      },
      {
        questionAr: "تغطية أسطر مئة بالمئة وتأكيدات assert result فقط. الحكم؟",
        questionEn:
          "One hundred percent line coverage, assertions only assert result. Verdict?",
        optionsAr: [
          "جودة كاملة مثبتة",
          "تنفيذ كامل وثقة ضعيفة؛ التأكيد لا يفحص صحة عمل",
          "لا حاجة لحدود أو سلبية",
          "المنتج بلا عيوب قطعًا",
        ],
        optionsEn: [
          "Complete quality proven",
          "Full execution, weak confidence; assertion checks no business correctness",
          "No boundaries or negatives needed",
          "Product certainly defect-free",
        ],
        answer: 1,
        explanationAr: "التغطية تقيس التنفيذ لا معنى الفحص.",
        explanationEn: "Coverage measures execution, not checking meaning.",
      },
      {
        questionAr: "سبع قيم حدية منسوخة في سبعة اختبارات. التحسين؟",
        questionEn: "Seven boundary values copied in seven tests. Improvement?",
        optionsAr: [
          "حذف ست قيم",
          "نقلها لرحلة واجهة",
          "parametrize بجدول قيم ومتوقع واسم قاعدة واحد",
          "إخفاؤها في تعليق",
        ],
        optionsEn: [
          "Delete six values",
          "Move them to a UI journey",
          "Parametrize with value/expected table and one rule name",
          "Hide them in a comment",
        ],
        answer: 2,
        explanationAr: "جدول واحد صيانة أسهل وفشل يسمي القيمة الكاسرة.",
        explanationEn:
          "One table is easier maintenance and failure names the breaking value.",
      },
      {
        questionAr:
          "سعر سالب أعاد إجماليًا سالبًا صامتًا بلا استثناء. ما ينقص الاختبار؟",
        questionEn:
          "Negative price returned silent negative total, no exception. What is missing?",
        optionsAr: [
          "حالة سعيدة أخرى",
          "تغطية أسطر أعلى فقط",
          "اسم أقصر",
          "حالة سلبية تتأكد من استثناء واضح النوع والرسالة",
        ],
        optionsEn: [
          "Another happy case",
          "Only higher line coverage",
          "Shorter name",
          "Negative case asserting a clear exception type and message",
        ],
        answer: 3,
        explanationAr: "سلوك الخطأ مواصفة يجب أن تحرس كسلوك النجاح.",
        explanationEn:
          "Error behavior is specification to guard like success behavior.",
      },
    ],
  },
  {
    slug: "integration-contract-testing-flaky",
    titleAr:
      "اختبار التكامل والعقود (Integration & Contract): حين تتفاهم الأجزاء أو تختلف",
    titleEn: "Integration and contract testing: when parts agree or disagree",
    summaryAr:
      "قطع صحيحة منفردة قد تفشل معًا: خدمة طلبات ترسل حقلًا، وقاعدة تتوقع آخر، وبوابة دفع تغير ردها. اختبار التكامل (Integration) يفحص تعاون أجزاء حقيقية، واختبار العقد (Contract Testing) يفحص اتفاق منتج ومستهلك على شكل البيانات دون تشغيل الكل. نتعلم حدود التكامل الضيقة والواسعة، وبيانات وبيئات حقيقية آمنة، وتشخيص الاختبارات المتقلبة (Flaky) وعلاجها لا تجاهلها.",
    summaryEn:
      "Individually correct pieces can fail together: order service sends one field, database expects another, payment gateway changes its response. Integration testing checks real parts cooperating; contract testing checks producer and consumer agreeing on data shape without running everything. We learn narrow and broad integration boundaries, safe real data and environments, and diagnosing flaky tests and curing them, not ignoring them.",
    duration: "85 دقيقة",
    source: "https://martinfowler.com/bliki/IntegrationTest.html",
    prerequisitesAr: [
      "الدرس السابق: اختبار وحدة معزول وبدائل وتغطية.",
      "مثالنا الجاري: خدمة طلبات وقاعدة بيانات وبوابة دفع تجريبية في متجر سند.",
    ],
    prerequisitesEn: [
      "Previous lesson: isolated unit testing, doubles, coverage.",
      "Running example: order service, database, and test payment gateway in Sanad Store.",
    ],
    objectivesAr: [
      "التمييز بين تكامل ضيق وواسع واختيار حدوده بحسب الخطر والسرعة.",
      "كتابة اختبار تكامل طلب وقاعدة ببيانات نظيفة معزولة قابلة للإعادة.",
      "شرح عقد منتج ومستهلك وفحص شكل رد API دون نظام كامل.",
      "تشخيص أسباب تقلب (Flaky): وقت وترتيب وشبكة وبيانات مشتركة وتزامن.",
      "وضع سياسة حجر وإصلاح للمتقلب بدل إعادة تشغيل حتى ينجح.",
    ],
    objectivesEn: [
      "Distinguish narrow and broad integration and choose boundaries by risk and speed.",
      "Write an order-database integration test with clean isolated repeatable data.",
      "Explain producer-consumer contract and check API response shape without full system.",
      "Diagnose flaky causes: time, order, network, shared data, concurrency.",
      "Set a quarantine-and-fix policy for flaky tests instead of rerun-until-pass.",
    ],
    explanationAr: [
      "اختبار التكامل (Integration Test) يجيب سؤال تعاون: هل تحفظ خدمة الطلبات طلبًا تقرأه خدمة الشحن كما كتب؟ هل تخصم المخزون مرة واحدة؟ هل تترجم خطأ بوابة الدفع إلى رسالة ورحلة صحيحة؟ التكامل الضيق يفحص خدمة مع اعتمادية حقيقية واحدة غالبًا، كقاعدة بيانات، ببدائل لبقية الحدود. التكامل الواسع يشغل أجزاء كثيرة حقيقية، أقرب للحقيقة وأبطأ وأصعب تشخيصًا. ابدأ ضيقًا وصعّد بحسب خطر.",
      "بيانات التكامل وبيئته نصف الاختبار: قاعدة نظيفة أو معاملة تتراجع بعد كل اختبار، بيانات مولدة بأسماء فريدة، وخدمات خارجية بنسخ تجريبية رسمية كوضع اختبار بوابة الدفع لا بطاقات حقيقية أبدًا. اختبار تكامل يشارك بيانات مع غيره أو يعتمد ترتيب تشغيل متقلب بتصميمه. العزل هنا أصعب من الوحدة لكنه ممكن بانضباط إعداد وتنظيف.",
      "اختبار العقد (Contract Testing) يعالج خوف الفرق المنفصلة: فريق واجهة يعتمد على رد API من فريق خادم، وكل منهما يغير بمعزل. العقد اتفاق موثق على شكل الطلب والرد وحقول مطلوبة وأنواع وأخطاء، يفحصه المستهلك بتوقعاته والمنتج بتنفيذه، غالبًا بأدوات مثل Pact. يكشف كسر توافق مبكرًا دون بيئة نظام كاملة بطيئة، لكنه لا يثبت منطق عمل خلف الشكل؛ الشكل الصحيح بقيمة خاطئة يمر عقدًا ويفشل عملًا.",
      "الاختبار المتقلب (Flaky Test) ينجح ويفشل بلا تغيير كود، وهو سم ثقة: الفريق يتعلم تجاهل الأحمر فيمر عيب حقيقي. أسبابه الشائعة: وقت وتواريخ حدود، ترتيب وبيانات مشتركة، شبكة وخدمات خارجية، انتظار ثابت قصير، تزامن وسباقات، وعشوائية بلا بذرة. علاجه تشخيص سبب جذري وإصلاح أو حجر مؤقت موثق بمالك ومهلة، لا إعادة تشغيل حتى الأخضر وتسمية ذلك نجاحًا.",
    ],
    explanationEn: [
      "Integration testing answers the cooperation question: does the order service save an order the shipping service reads as written? Is stock decremented once? Is a payment gateway error translated into the right message and journey? Narrow integration checks a service with usually one real dependency, like a database, doubling other boundaries. Broad integration runs many real parts, closer to truth, slower, harder to diagnose. Start narrow, escalate by risk.",
      "Integration data and environment are half the test: clean database or transaction rolled back after each test, generated uniquely named data, external services in official test modes like payment gateway test mode, never real cards. An integration test sharing data with others or depending on run order is flaky by design. Isolation here is harder than unit but possible with setup and cleanup discipline.",
      "Contract testing treats separate teams' fear: a UI team depends on an API response from a server team, each changing in isolation. A contract is a documented agreement on request/response shape, required fields, types, and errors, checked by consumer expectations and producer implementation, often with tools like Pact. It catches compatibility breaks early without a slow full-system environment, but does not prove business logic behind shape; correct shape with wrong value passes contract and fails business.",
      "A flaky test passes and fails with no code change, and it is trust poison: the team learns to ignore red and a real defect slips through. Common causes: time and date boundaries, order and shared data, network and external services, short fixed waits, concurrency and races, unseeded randomness. Cure is root-cause diagnosis and fix, or documented temporary quarantine with owner and deadline, not rerunning until green and calling that success.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — طلب يحفظ ويقرأ كما كتب",
          en: "Start here: an easy example first — an order saved and read as written",
        },
        paragraphs: {
          ar: [
            "خدمة طلبات تحفظ طلبًا في قاعدة ذاكرة بسيطة ثم تقرأه خدمة شحن. الفحص ليس دالة وحدها بل تعاون حفظ وقراءة وشكل بيانات. في مشروع حقيقي تستبدل القاموس بقاعدة اختبار حقيقية نظيفة، ويبقى السؤال نفسه: هل ما كتب هو ما قرئ بلا فقد أو تحويل خاطئ؟",
            "شرح سطرًا سطرًا: (1) db قاموس يمثل قاعدة بيانات بسيطة. (2) save_order تحفظ طلبًا برقمه وإجماليه وحالته مدفوع. (3) shipping_view تقرأ الطلب وتبني عرض شحن منه. (4) استدعاء الحفظ برقم 101 وإجمالي تسعين. (5) تأكيد أن عرض الشحن يرى الإجمالي تسعين والحالة مدفوع. غيّر اسم حقل total في الحفظ فقط ولاحظ كسر تعاون رغم سلامة كل دالة منفردة ظاهريًا.",
          ],
          en: [
            "An order service saves an order into a simple in-memory store, then a shipping service reads it. The check is not a function alone but save/read/data-shape cooperation. In a real project the dictionary becomes a clean real test database, and the question stays: is what was written what is read, with no loss or wrong conversion?",
            "Line by line: (1) db is a dictionary representing a simple database. (2) save_order saves an order with id, total, status paid. (3) shipping_view reads the order and builds a shipping view. (4) Save called with id 101 and total ninety. (5) Assert shipping view sees total ninety and status paid. Rename the total field in save only and watch cooperation break despite each function looking fine alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'db = {}\n\ndef save_order(order_id, total):\n    db[order_id] = {"total": total, "status": "paid"}\n\ndef shipping_view(order_id):\n    order = db[order_id]\n    return order["total"], order["status"]\n\nsave_order(101, 90)\nassert shipping_view(101) == (90, "paid")\nprint("integration PASS")',
          explanation: {
            ar: "تعاون حفظ وقراءة وشكل بيانات بين خدمتين على مخزن مشترك.",
            en: "Save, read, and data-shape cooperation between two services on a shared store.",
          },
          expectedOutput: "integration PASS",
        },
        table: {
          title: {
            ar: "قرار: ضيق أم واسع أم عقد؟",
            en: "Decision: narrow, broad, or contract?",
          },
          headers: {
            ar: ["السؤال", "النوع", "مثال متجر سند"],
            en: ["Question", "Type", "Sanad Store example"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة مع قاعدة حقيقية واحدة؟",
                "تكامل ضيق",
                "طلبات تحفظ وتقرأ من قاعدة QA",
              ],
              cellsEn: [
                "Service with one real database?",
                "Narrow integration",
                "Orders save/read from QA database",
              ],
            },
            {
              cellsAr: [
                "أجزاء كثيرة حقيقية معًا؟",
                "تكامل واسع",
                "متجر ودفع تجريبي وشحن وبريد",
              ],
              cellsEn: [
                "Many real parts together?",
                "Broad integration",
                "Store, test payment, shipping, mail",
              ],
            },
            {
              cellsAr: [
                "شكل رد بين فريقين متوافق؟",
                "عقد (Contract)",
                "واجهة تتوقع total رقمًا لا نصًا",
              ],
              cellsEn: [
                "Response shape compatible between teams?",
                "Contract",
                "UI expects total as number, not string",
              ],
            },
            {
              cellsAr: [
                "منطق قاعدة حساب وحدها؟",
                "وحدة لا تكامل",
                "سقف خصم خمسين بالمئة",
              ],
              cellsEn: [
                "Math rule logic alone?",
                "Unit, not integration",
                "Fifty percent discount cap",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حقيقي أكثر ليس دائمًا أفضل",
            en: "Note: more real is not always better",
          },
          body: {
            ar: "كل جزء حقيقي تضيفه يزيد قربًا للحقيقة وبطئًا وغموض تشخيص؛ صعّد بحسب سؤال وخطر.",
            en: "Each real part adds truth-closeness, slowness, and diagnosis ambiguity; escalate by question and risk.",
          },
        },
      },
      {
        title: {
          ar: "عقد API: الشكل اتفاق بين فريقين",
          en: "API contract: shape is an agreement between two teams",
        },
        paragraphs: {
          ar: [
            "عقد رد طلب: معرف رقم، إجمالي رقم، حالة من قائمة معروفة، وعملة نص من ثلاث حروف. فحص عقد يتحقق من وجود الحقول وأنواعها وقيمها المسموحة، فيكشف تغيير خادم كسر الواجهة قبل دمج الفريقين في بيئة واحدة. العقد وثيقة حية تختبر آليًا، لا صفحة ويكي تنسى.",
            "لكن العقد لا يفحص أن الإجمالي صحيح حسابيًا ولا أن الحالة انتقلت قانونيًا؛ تلك منطق وحدة وتكامل ونظام. طبقات الفحص تتكامل: عقد للشكل والتوافق، تكامل للتعاون والبيانات، وحدة للقواعد، نظام للرحلة. من يكتفي بطبقة واحدة يترك بابًا مفتوحًا لعيب من نوع آخر.",
          ],
          en: [
            "Order response contract: id number, total number, status from a known list, currency three-letter text. A contract check verifies field presence, types, and allowed values, catching a server change breaking the UI before teams merge in one environment. The contract is a living automatically tested document, not a forgotten wiki page.",
            "But contract does not check total is arithmetically correct or status transitioned legally; that is unit, integration, and system logic. Check layers complement: contract for shape and compatibility, integration for cooperation and data, unit for rules, system for journey. Settling for one layer leaves a door open to another defect type.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'response = {"id": 101, "total": 90, "status": "paid", "currency": "EGP"}\nassert isinstance(response["id"], int)\nassert isinstance(response["total"], (int, float))\nassert response["status"] in {"pending", "paid", "shipped"}\nassert len(response["currency"]) == 3\nprint("contract PASS")',
          explanation: {
            ar: "فحص شكل رد: حقول وأنواع وقيم مسموحة بلا نظام كامل.",
            en: "Response shape check: fields, types, allowed values without full system.",
          },
          expectedOutput: "contract PASS",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر العقد بوعي وإصدار",
            en: "Tip: change contracts consciously and versioned",
          },
          body: {
            ar: "حذف حقل أو تغيير نوعه كسر توافق؛ أضف جديدًا اختياريًا أولًا ونسق إزالة القديم مع مستهلكيه.",
            en: "Deleting a field or changing its type breaks compatibility; add new optional first and coordinate old removal with consumers.",
          },
        },
      },
      {
        title: {
          ar: "المتقلب (Flaky): تشخيص وعلاج لا تجاهل",
          en: "Flaky tests: diagnose and cure, do not ignore",
        },
        paragraphs: {
          ar: [
            "حين يتقلب اختبار، سجل نمط فشله: وقت معين؟ ترتيب معين؟ حمل شبكة؟ بيانات متبقية؟ ثم اعزل السبب: ثبت وقتًا وهميًا، نظف بيانات، استبدل انتظارًا ثابتًا بانتظار شرط، وازرع عشوائية ببذرة ثابتة. إعادة التشغيل حتى النجاح تخفي السبب وتدرب الفريق على تجاهل الأحمر، وهو أخطر من فشل صريح ثابت.",
            "سياسة صحية: متقلب جديد يحجر مؤقتًا خارج بوابة الدمج ببلاغ ومالك ومهلة إصلاح قصيرة، ونسبة تقلب تقاس وتعلن. حجر بلا مهلة مقبرة اختبارات، وبوابة مليئة متقلبًا بلا حجر مسرحية. الهدف إشارة حمراء يثق بها الفريق فورًا لأنها تعني عيبًا حقيقيًا غالبًا.",
          ],
          en: [
            "When a test flakes, record its failure pattern: certain time, order, network load, leftover data? Then isolate cause: fix a fake clock, clean data, replace fixed wait with condition wait, seed randomness. Rerunning until pass hides cause and trains the team to ignore red, more dangerous than a stable explicit failure.",
            "Healthy policy: a new flaky test is temporarily quarantined outside the merge gate with a ticket, owner, and short fix deadline, and flaky rate is measured and published. Quarantine without deadline is a test graveyard; a gate full of flaky without quarantine is theater. The goal is a red signal the team trusts instantly because it usually means a real defect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سبب تقلب كلاسيكي: اعتماد على وقت حقيقي عند حد يوم\nfrom datetime import date\n\ndef coupon_valid_today(expiry, today=None):\n    today = today or date.today()\n    return today <= expiry\n\n# في الاختبار نثبت اليوم بدل تركه للتقويم الحقيقي\nassert coupon_valid_today(date(2026, 12, 31), today=date(2026, 12, 31))\nprint("deterministic PASS")',
          explanation: {
            ar: "تثبيت الوقت في الاختبار يزيل تقلب حدود اليوم والتقويم.",
            en: "Fixing time in the test removes day-boundary and calendar flakiness.",
          },
          expectedOutput: "deterministic PASS",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أعد التشغيل حتى ينجح ليست استراتيجية",
            en: "Warning: rerun until pass is not a strategy",
          },
          body: {
            ar: "كل إعادة بلا تشخيص تدرب الفريق على تجاهل فشل حقيقي قادم.",
            en: "Every rerun without diagnosis trains the team to ignore the next real failure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكامل واسع لكل فحص صغير",
          en: "Mistake: broad integration for every small check",
        },
        body: {
          ar: "بطء وغموض تشخيص وهشاشة بيئة. ابدأ ضيقًا وصعّد بسؤال وخطر.",
          en: "Slowness, diagnosis ambiguity, environment fragility. Start narrow, escalate by question and risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات مشتركة وترتيب معتمد",
          en: "Mistake: shared data and order dependence",
        },
        body: {
          ar: "اختبارات تلوث بعضها وتتقلب. بيانات نظيفة فريدة وتنظيف أو تراجع معاملة.",
          en: "Tests pollute each other and flake. Clean unique data, cleanup or transaction rollback.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تجاهل متقلب أو إعادة حتى الأخضر",
          en: "Mistake: ignoring flaky or rerunning to green",
        },
        body: {
          ar: "يقتل ثقة الإشارة الحمراء. شخّص واحجر بمالك ومهلة وأصلح السبب.",
          en: "It kills red-signal trust. Diagnose, quarantine with owner and deadline, fix cause.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تكامل مخزون وطلب",
          en: "Exercise: stock and order integration",
        },
        prompt: {
          ar: "اكتب اختبار تكامل ضيق: طلب منتجين من مخزون خمسة ينقصه إلى ثلاثة، وطلب فوق المتاح يرفض دون نقص. بيانات نظيفة لكل حالة.",
          en: "Write a narrow integration test: ordering two from stock five decrements to three; over-order rejects without decrement. Clean data per case.",
        },
        requirements: {
          ar: [
            "حالة نجاح وحالة رفض بلا أثر جانبي.",
            "عزل بيانات يسمح بإعادة التشغيل بأي ترتيب.",
          ],
          en: [
            "Success case and rejection with no side effect.",
            "Data isolation allowing rerun in any order.",
          ],
        },
        hint: {
          ar: "ابدأ كل حالة بمخزون معروف جديد.",
          en: "Start each case with fresh known stock.",
        },
        solution: {
          language: "python",
          code: "def order(stock, qty):\n    if qty > stock['n']: return False\n    stock['n'] -= qty; return True\ndef test_order_decrements_stock():\n    stock = {'n': 5}\n    assert order(stock, 2) is True and stock['n'] == 3\ndef test_over_order_rejected_without_decrement():\n    stock = {'n': 5}\n    assert order(stock, 9) is False and stock['n'] == 5",
          explanation: {
            ar: "تعاون طلب ومخزون بنجاح ورفض نظيف بلا أثر.",
            en: "Order-stock cooperation with success and clean rejection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص متقلبًا",
          en: "Exercise: diagnose a flaky test",
        },
        prompt: {
          ar: "اختبار قسيمة ينجح نهارًا ويفشل قرب منتصف الليل، وآخر يفشل عند تشغيله بعد اختبار حذف منتجات. شخّص سبب كل منهما وعلاجه.",
          en: "A coupon test passes by day and fails near midnight; another fails when run after a product-deletion test. Diagnose each cause and cure.",
        },
        requirements: {
          ar: ["سبب جذري مسمى لكل تقلب.", "علاج حتمي لا إعادة تشغيل."],
          en: ["Named root cause per flake.", "Deterministic cure, not rerun."],
        },
        hint: {
          ar: "وقت حقيقي وبيانات مشتركة متهمان كلاسيكيان.",
          en: "Real time and shared data are classic suspects.",
        },
        solution: {
          language: "text",
          code: "Midnight: real clock/date boundary -> inject fixed today.\nAfter deletion: shared data/order dependence -> clean unique\nfixtures per test, no reliance on leftover products.",
          explanation: {
            ar: "تثبيت وقت وعزل بيانات يزيلان التقلب من جذره.",
            en: "Fixing time and isolating data remove flakiness at its root.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكامل يفحص تعاون أجزاء حقيقية، ضيقًا أولًا وواسعًا بحسب خطر.",
      "بيانات نظيفة معزولة وخدمات تجريبية رسمية نصف اختبار التكامل.",
      "العقد يحرس شكل التوافق بين فريقين لا منطق العمل خلفه.",
      "المتقلب سم ثقة يعالج بتشخيص وحجر موثق بمالك ومهلة.",
      "طبقات وحدة وعقد وتكامل ونظام تتكامل ولا تغني واحدة عن الباقي.",
    ],
    takeawaysEn: [
      "Integration checks real parts cooperating, narrow first, broad by risk.",
      "Clean isolated data and official test services are half of integration testing.",
      "Contract guards compatibility shape between teams, not business logic behind it.",
      "Flaky is trust poison cured by diagnosis and documented quarantine with owner and deadline.",
      "Unit, contract, integration, and system layers complement; none replaces the rest.",
    ],
    glossary: [
      {
        term: "اختبار التكامل (Integration Testing)",
        definition: {
          ar: "فحص تعاون أجزاء حقيقية وبياناتها وعقودها معًا.",
          en: "Checking real parts cooperating with their data and contracts.",
        },
      },
      {
        term: "اختبار العقد (Contract Testing)",
        definition: {
          ar: "فحص اتفاق منتج ومستهلك على شكل طلب ورد وحقول وأنواع.",
          en: "Checking producer-consumer agreement on request/response shape, fields, types.",
        },
      },
      {
        term: "الاختبار المتقلب (Flaky Test)",
        definition: {
          ar: "اختبار ينجح ويفشل بلا تغيير كود فيقتل ثقة الإشارة.",
          en: "Test passing and failing with no code change, killing signal trust.",
        },
      },
      {
        term: "الحجر (Quarantine)",
        definition: {
          ar: "عزل مؤقت موثق لمتقلب خارج البوابة بمالك ومهلة إصلاح.",
          en: "Documented temporary isolation of flaky outside gate with owner and deadline.",
        },
      },
      {
        term: "الحتمية (Determinism)",
        definition: {
          ar: "نتيجة ثابتة عند إعادة التشغيل بلا وقت أو عشوائية حرة.",
          en: "Stable result on rerun without free time or randomness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'db = {}\n\ndef save_order(order_id, total):\n    db[order_id] = {"total": total, "status": "paid"}\n\ndef shipping_view(order_id):\n    order = db[order_id]\n    return order["total"], order["status"]\n\nsave_order(101, 90)\nassert shipping_view(101) == (90, "paid")\nprint("integration PASS")',
    quiz: [
      {
        questionAr:
          "واجهة تتوقع total رقمًا وخادم بدأ يرسله نصًا. أي فحص يكشف مبكرًا؟",
        questionEn:
          "UI expects total as number, server started sending string. Which check catches early?",
        optionsAr: [
          "وحدة خصم معزولة",
          "اختبار عقد شكل الرد بين الفريقين",
          "قبول بيتا فقط",
          "فحص دخان سطحي",
        ],
        optionsEn: [
          "Isolated discount unit",
          "Contract test of response shape between teams",
          "Beta acceptance only",
          "Shallow smoke",
        ],
        answer: 1,
        explanationAr: "توافق الشكل والأنواع سؤال عقد منتج ومستهلك.",
        explanationEn:
          "Shape and type compatibility is a producer-consumer contract question.",
      },
      {
        questionAr: "اختبار يفشل فقط عند تشغيله بعد اختبار آخر. المتهم الأول؟",
        questionEn:
          "Test fails only when run after another test. First suspect?",
        optionsAr: [
          "اسم الاختبار",
          "تغطية منخفضة",
          "بيانات مشتركة واعتماد ترتيب وتلوث حالة",
          "لون الواجهة",
        ],
        optionsEn: [
          "Test name",
          "Low coverage",
          "Shared data, order dependence, state pollution",
          "UI color",
        ],
        answer: 2,
        explanationAr: "العزل المكسور يجعل النتيجة رهينة ترتيب لا كود.",
        explanationEn:
          "Broken isolation makes results hostage to order, not code.",
      },
      {
        questionAr: "سياسة متقلب صحية؟",
        questionEn: "Healthy flaky policy?",
        optionsAr: [
          "إعادة حتى الأخضر دائمًا",
          "حذف صامت بلا بلاغ",
          "تجاهل الأحمر كعادة فريق",
          "حجر موثق بمالك ومهلة وتشخيص سبب جذري وإصلاح",
        ],
        optionsEn: [
          "Always rerun until green",
          "Silent deletion, no ticket",
          "Ignore red as team habit",
          "Documented quarantine with owner, deadline, root-cause diagnosis and fix",
        ],
        answer: 3,
        explanationAr: "الثقة بالإشارة الحمراء أصل يجب حمايته بعلاج لا تجاهل.",
        explanationEn:
          "Trust in the red signal is an asset to protect by cure, not ignoring.",
      },
      {
        questionAr: "عقد ناجح الشكل وإجمالي خاطئ حسابيًا. الاستنتاج؟",
        questionEn:
          "Contract shape passes, total arithmetically wrong. Conclusion?",
        optionsAr: [
          "العقد لا يثبت منطق العمل؛ يلزم وحدة وتكامل",
          "المنتج صحيح كليًا",
          "العقد عديم الفائدة",
          "احذف كل الطبقات الأخرى",
        ],
        optionsEn: [
          "Contract does not prove business logic; unit and integration needed",
          "Product fully correct",
          "Contract is useless",
          "Delete all other layers",
        ],
        answer: 0,
        explanationAr: "كل طبقة تحرس نوع عيب مختلف وتتكامل مع الباقي.",
        explanationEn:
          "Each layer guards a different defect type and complements the rest.",
      },
    ],
  },
  {
    slug: "api-testing-postman-rest-status-schema",
    titleAr: "اختبار واجهات API (API Testing): طلب ورد وحالة ومخطط وأمان",
    titleEn: "API testing: request, response, status, schema, and security",
    summaryAr:
      "واجهة برمجة التطبيقات (API) باب البرامج الخلفي: طلب HTTP بطريقة وعنوان وترويسات وجسم، ورد برمز حالة وجسم. نختبر API متجر سند بـPostman أولًا بصريًا ثم بـpytest آليًا: طرق GET وPOST وPUT وDELETE، رموز حالة 200 و201 و400 و401 و403 و404 و409 و500، تحقق مخطط (Schema) وأنواع، مصادقة وتفويض، حالات سلبية وحدود، وعدم كسر عقد. API أسرع وأدق من الواجهة لمعظم قواعد العمل.",
    summaryEn:
      "An API is the programs' back door: an HTTP request with method, URL, headers, and body, and a response with status code and body. We test Sanad Store's API with Postman first visually, then pytest automatically: GET, POST, PUT, DELETE methods; status codes 200, 201, 400, 401, 403, 404, 409, 500; schema and type validation; authentication and authorization; negative and boundary cases; and not breaking the contract. API is faster and more precise than UI for most business rules.",
    duration: "90 دقيقة",
    source: "https://learning.postman.com/docs/introduction/overview/",
    prerequisitesAr: [
      "الدروس السابقة: تكامل وعقود، وحالة اختبار، وأداة Postman مذكورة في صندوق الأدوات.",
      "مثالنا الجاري: API منتجات وطلبات متجر سند في بيئة QA وهمية.",
    ],
    prerequisitesEn: [
      "Previous lessons: integration and contracts, test case, Postman in the toolbox.",
      "Running example: Sanad Store products and orders API in a fake QA environment.",
    ],
    objectivesAr: [
      "تشريح طلب ورد HTTP: طريقة وعنوان وترويسات وجسم ورمز حالة.",
      "استخدام Postman لإرسال طلبات وحفظ مجموعة وبيئة ومتغيرات آمنة.",
      "التمييز بين رموز حالة نجاح وخطأ عميل وخطأ خادم ومعنى كل منها للاختبار.",
      "التحقق من مخطط رد وأنواع وحقول مطلوبة لا رمز حالة فقط.",
      "فحص مصادقة وتفويض وسلبية وحدود دون أسرار حقيقية أو بيانات عملاء.",
    ],
    objectivesEn: [
      "Dissect HTTP request/response: method, URL, headers, body, status code.",
      "Use Postman to send requests and save a collection, environment, and safe variables.",
      "Distinguish success, client-error, and server-error status codes and test meaning.",
      "Validate response schema, types, and required fields, not status only.",
      "Check authentication, authorization, negatives, and boundaries with no real secrets or customer data.",
    ],
    explanationAr: [
      "طلب HTTP رسالة منظمة: طريقة (Method) تقول الفعل، GET للقراءة وPOST للإنشاء وPUT أو PATCH للتعديل وDELETE للحذف؛ عنوان (URL) يسمي المورد كمنتجات أو طلب برقم؛ ترويسات (Headers) تحمل نوع المحتوى ورمز مصادقة؛ وجسم (Body) يحمل بيانات JSON عند الإنشاء والتعديل. الرد رمز حالة (Status Code) وجسم وترويسات. اختبار API يرسل طلبًا معروفًا ويتأكد من رمز وجسم وآثار جانبية، بلا متصفح ولا نقرات.",
      "رموز الحالة لغة حكم أولى: 200 نجاح قراءة أو تعديل، 201 أنشئ مورد، 204 نجاح بلا جسم، 400 طلب خاطئ البيانات، 401 غير مصادق أي من أنت، 403 مصادق لكن ممنوع أي لا صلاحية، 404 مورد غير موجود، 409 تعارض حالة كمخزون نفد، و500 خطأ خادم يجب ألا يراه عميل في حالات متوقعة. خلط 401 و403 أو إعادة 200 مع جسم خطأ عيوب عقد تربك كل مستهلك.",
      "رمز نجاح وحده لا يكفي؛ تحقق مخطط (Schema) الرد: حقول مطلوبة موجودة، أنواع صحيحة، قيم ضمن مسموح، ولا حقول حساسة مسربة ككلمة مرور مجزأة أو تكلفة داخلية. ثم تحقق معنى عمل: إجمالي طلب يساوي مجموع بنوده ناقص خصمه، وحالة انتقلت قانونيًا، ومخزون نقص مرة واحدة. شكل صحيح بقيمة خاطئة، أو قيمة صحيحة بشكل كاسر، كلاهما فشل من نوع مختلف.",
      "أمان API يفحص في كل درس لا ملحقًا: طلب بلا رمز يجب 401، رمز مستخدم عادي لعملية إدارة يجب 403، تغيير معرف طلب في العنوان لطلب عميل آخر يجب رفضًا لا تسريبًا (IDOR)، ومدخلات خبيثة أو ضخمة ترفض 400 بلا انهيار 500 أو كشف تتبع خطأ داخلي. كل ذلك ببيانات وهمية وبيئة QA وحسابات اختبار، وأسرار في متغيرات بيئة لا في مجموعة محفوظة بمستودع.",
    ],
    explanationEn: [
      "An HTTP request is a structured message: method says the verb, GET read, POST create, PUT/PATCH update, DELETE remove; URL names the resource like products or an order by id; headers carry content type and auth token; body carries JSON data on create/update. Response is status code, body, headers. API testing sends a known request and verifies code, body, and side effects, no browser or clicks.",
      "Status codes are the first verdict language: 200 read/update success, 201 resource created, 204 success no body, 400 bad request data, 401 unauthenticated (who are you), 403 authenticated but forbidden (no permission), 404 not found, 409 state conflict like stock exhausted, 500 server error a client must not see in expected cases. Mixing 401/403 or returning 200 with an error body are contract defects confusing every consumer.",
      "A success code alone is not enough; validate response schema: required fields present, types correct, values within allowed, no sensitive fields leaked like password hash or internal cost. Then validate business meaning: order total equals items minus discount, status transitioned legally, stock decremented once. Correct shape with wrong value, or correct value with breaking shape, are both failures of different kinds.",
      "API security is checked in every lesson, not as an appendix: no-token request must be 401, normal user token for admin operation must be 403, changing an order id in URL to another customer's order must reject, not leak (IDOR), and malicious or huge inputs reject 400 without 500 crash or internal stack leak. All with fake data, QA environment, test accounts, and secrets in environment variables, not in a repo-saved collection.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول طلب API في Postman",
          en: "Start here: an easy example first — first API request in Postman",
        },
        paragraphs: {
          ar: [
            "في Postman أنشئ طلب GET إلى عنوان منتجات بيئة QA، أرسله، ولاحظ رمز 200 وجسم JSON بقائمة منتجات. ثم غيّر العنوان لمنتج غير موجود ولاحظ 404 ورسالة خطأ. أنت الآن تختبر بابًا خلفيًا بلا صفحة: طلب معروف ورد يقارن بمتوقع رمزًا وجسمًا.",
            'شرح سطرًا سطرًا للنسخة الآلية: (1) import requests يستورد مكتبة طلبات HTTP في Python. (2) response = requests.get(...) يرسل GET لمنتج رقم واحد في بيئة QA. (3) assert response.status_code == 200 يتأكد رمز نجاح. (4) data = response.json() يحول جسم JSON إلى قاموس. (5) assert data["id"] == 1 يتأكد أن المنتج المطلوب هو العائد لا أي منتج. في Postman ترى الخطوات نفسها بصريًا قبل أتمتتها.',
          ],
          en: [
            "In Postman create a GET request to the QA products URL, send it, notice 200 and a JSON body with product list. Then change the URL to a nonexistent product and notice 404 with an error message. You are now testing a back door with no page: known request, response compared with expected in code and body.",
            'Line by line for the automated version: (1) import requests imports Python\'s HTTP library. (2) response = requests.get(...) sends GET for product one in QA. (3) assert response.status_code == 200 verifies success code. (4) data = response.json() converts JSON body to a dictionary. (5) assert data["id"] == 1 verifies the requested product returned, not any product. In Postman you see the same steps visually before automating.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'import requests\n\nresponse = requests.get("https://qa.sanad-store.example/api/products/1")\nassert response.status_code == 200\ndata = response.json()\nassert data["id"] == 1\nprint("API PASS", data["name"])',
          explanation: {
            ar: "طلب GET لمنتج في QA مع تحقق رمز وجسم، كما يرى أولًا في Postman.",
            en: "GET product in QA verifying code and body, as first seen in Postman.",
          },
          expectedOutput: "API PASS Sanad Notebook",
        },
        table: {
          title: {
            ar: "قرار: أي رمز حالة أتوقع؟",
            en: "Decision: which status code do I expect?",
          },
          headers: {
            ar: ["الموقف", "الرمز", "معنى اختباري"],
            en: ["Situation", "Code", "Test meaning"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة أو تعديل ناجح",
                "200",
                "تحقق جسمًا ومعنى عمل أيضًا",
              ],
              cellsEn: [
                "Successful read or update",
                "200",
                "Verify body and business meaning too",
              ],
            },
            {
              cellsAr: ["أنشئ طلب جديد", "201", "معرف جديد وموقع مورد في الرد"],
              cellsEn: [
                "New order created",
                "201",
                "New id and resource location in response",
              ],
            },
            {
              cellsAr: [
                "بيانات طلب خاطئة أو ناقصة",
                "400",
                "رسالة حقل واضحة بلا إنشاء جزئي",
              ],
              cellsEn: [
                "Bad or missing request data",
                "400",
                "Clear field message, no partial creation",
              ],
            },
            {
              cellsAr: [
                "بلا رمز أو رمز منتهٍ",
                "401",
                "من أنت؟ لا تسريب بيانات",
              ],
              cellsEn: [
                "No token or expired token",
                "401",
                "Who are you? No data leak",
              ],
            },
            {
              cellsAr: [
                "مصادق بلا صلاحية أو طلب غيره",
                "403/404",
                "ممنوع أو إخفاء وجود بحسب سياسة أمان",
              ],
              cellsEn: [
                "Authenticated, no permission or other's order",
                "403/404",
                "Forbidden or hide existence per security policy",
              ],
            },
            {
              cellsAr: [
                "تعارض مخزون أو حالة",
                "409",
                "حالة حالية تمنع العملية برسالة قابلة لتصرف",
              ],
              cellsEn: [
                "Stock or state conflict",
                "409",
                "Current state blocks operation, actionable message",
              ],
            },
            {
              cellsAr: [
                "انهيار خادم غير متوقع",
                "500",
                "عيب دائمًا في حالة متوقعة، بلا تتبع داخلي مسرب",
              ],
              cellsEn: [
                "Unexpected server crash",
                "500",
                "Always a defect in expected case, no internal trace leak",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 200 مع جسم خطأ كذبة عقد",
            en: "Note: 200 with an error body is a contract lie",
          },
          body: {
            ar: "رمز النجاح يجب أن يعني نجاحًا فعلًا؛ أخطاء العمل لها رموزها ورسائلها الواضحة.",
            en: "A success code must mean actual success; business errors have their codes and clear messages.",
          },
        },
      },
      {
        title: {
          ar: "إنشاء وتعديل وحذف: آثار جانبية تتحقق لا رموز فقط",
          en: "Create, update, delete: verify side effects, not codes only",
        },
        paragraphs: {
          ar: [
            "POST طلب جديد يجب 201 ومعرفًا، ثم GET بالمعرف يقرأ ما أنشئ، وتعديل كمية ينعكس إجماليًا، وحذف أو إلغاء يمنع قراءة أو دفعًا لاحقًا بحسب القاعدة. اختبار API قوي يتتبع دورة مورد كاملة وآثارها في مخزون وحالة، لا يصفق لرمز 201 ويمضي. وإعادة POST نفسه بمفتاح منع تكرار (Idempotency Key) يجب ألا تنشئ طلبين عند إعادة شبكة.",
            "حالات سلبية وحدود في كل عملية: كمية صفر وسالبة وضخمة، منتج غير موجود، قسيمة منتهية، جسم JSON ناقص أو نوع خاطئ، وترويسة محتوى خاطئة. كلها رفض 400 أو 404 أو 409 واضح بلا إنشاء جزئي وبلا 500. الإنشاء الجزئي الصامت أخطر من رفض صريح لأنه يلوث بيانات ومخزونًا.",
          ],
          en: [
            "POST new order must be 201 with an id, then GET by id reads what was created, quantity update reflects in total, and delete/cancel blocks later read or payment per rule. Strong API testing tracks a full resource lifecycle and its stock/status effects, not applauds a 201 and leaves. Repeating the same POST with an idempotency key must not create two orders on network retry.",
            "Negative and boundary cases in every operation: zero, negative, huge quantity; nonexistent product; expired coupon; missing JSON body or wrong type; wrong content header. All clear 400/404/409 rejection with no partial creation and no 500. Silent partial creation is more dangerous than explicit rejection because it pollutes data and stock.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import requests\n\npayload = {"product_id": 1, "quantity": 2, "coupon": "SAVE10"}\ncreated = requests.post("https://qa.sanad-store.example/api/orders", json=payload)\nassert created.status_code == 201\norder = created.json()\nassert order["total"] == 180\nfetched = requests.get(f"https://qa.sanad-store.example/api/orders/{order[\'id\']}")\nassert fetched.json()["status"] == "pending"\nprint("order lifecycle PASS", order["id"])',
          explanation: {
            ar: "إنشاء طلب وقراءته والتحقق من إجمالي وحالة وآثار دورة مورد.",
            en: "Create an order, read it back, verify total, status, and lifecycle effects.",
          },
          expectedOutput: "order lifecycle PASS 101",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مجموعة Postman وثيقة حية بمتغيرات بيئة",
            en: "Tip: Postman collection is a living document with environment variables",
          },
          body: {
            ar: "احفظ طلباتك مجموعة بعناوين ومتغيرات QA، وأسرار خارج الملفات المشتركة دائمًا.",
            en: "Save requests as a collection with QA variables, secrets always outside shared files.",
          },
        },
      },
      {
        title: {
          ar: "مصادقة وتفويض وIDOR: باب خلفي يحتاج حارسًا",
          en: "Authentication, authorization, and IDOR: the back door needs a guard",
        },
        paragraphs: {
          ar: [
            "ثلاثة فحوص أمان أساسية لكل API: بلا رمز 401، برمز مستخدم عادي لعملية إدارة 403، وبتغيير معرف مورد لعميل آخر رفض أو إخفاء دون تسريب. الأخير يسمى IDOR أي مرجع كائن مباشر غير آمن، وهو من أشهر ثغرات API لأن الواجهة تخفي روابط غيرك لكن الخادم قد يقبل المعرف مباشرة. اختبر الخادم لا إخفاء الواجهة.",
            "أضف فحص تسريب حقول: رد مستخدم لا يحمل كلمة مرور مجزأة ولا رمز داخلي، ورد خطأ لا يحمل تتبع مكدس ولا استعلام قاعدة. وفحص حد معدل (Rate Limit) عند إساءة محاولات دخول. كل فحص بحسابات اختبار وبيئة QA وتصريح واضح؛ أمان API على نظام لا تملكه بلا إذن ليس اختبارًا بل اعتداء.",
          ],
          en: [
            "Three basic security checks for every API: no token 401, normal user token for admin operation 403, and changing a resource id to another customer's rejects or hides without leak. The last is IDOR, insecure direct object reference, among the most famous API flaws because UI hides others' links but the server may accept the id directly. Test the server, not UI hiding.",
            "Add field-leak checks: user response carries no password hash or internal token, error response carries no stack trace or database query. And rate-limit checks on login abuse. Every check with test accounts, QA environment, and clear authorization; API security on a system you do not own without permission is not testing but attack.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import requests\n\nbase = "https://qa.sanad-store.example/api"\nno_token = requests.get(f"{base}/orders/101")\nassert no_token.status_code == 401\n\nheaders = {"Authorization": "Bearer TEST_USER_TOKEN"}\nother = requests.get(f"{base}/orders/999", headers=headers)\nassert other.status_code in (403, 404)\nprint("auth guard PASS")',
          explanation: {
            ar: "بلا رمز 401، وطلب عميل آخر مرفوض أو مخفي بلا تسريب.",
            en: "No token 401; another customer's order rejected or hidden, no leak.",
          },
          expectedOutput: "auth guard PASS",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أسرار الاختبار لا تحفظ في مجموعة أو مستودع",
            en: "Warning: test secrets never saved in collection or repo",
          },
          body: {
            ar: "رموز وكلمات مرور في متغيرات بيئة محلية أو خزنة أسرار، وتدوير فوري عند تسرب.",
            en: "Tokens and passwords in local environment variables or secret vault, rotated immediately on leak.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق رمز حالة فقط دون جسم ومعنى",
          en: "Mistake: verifying status code only, no body or meaning",
        },
        body: {
          ar: "200 بإجمالي خاطئ نجاح كاذب. تحقق مخططًا وقيم عمل وآثارًا جانبية.",
          en: "200 with wrong total is false success. Verify schema, business values, side effects.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط 401 و403 وإعادة 200 لخطأ",
          en: "Mistake: mixing 401/403 and returning 200 for errors",
        },
        body: {
          ar: "عقد رموز واضح يوجه كل مستهلك؛ الغموض يكسر واجهات وتكاملات.",
          en: "Clear code contract guides every consumer; ambiguity breaks UIs and integrations.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اختبار API ببيانات وأسرار حقيقية",
          en: "Mistake: API testing with real data and secrets",
        },
        body: {
          ar: "بيئة QA وحسابات وهمية ومتغيرات بيئة دائمًا، وتصريح قبل فحص أمان.",
          en: "QA environment, fake accounts, environment variables always, authorization before security checks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموعة Postman منتجات وطلبات",
          en: "Exercise: Postman collection for products and orders",
        },
        prompt: {
          ar: "ابن مجموعة Postman فيها GET منتج، GET غير موجود، POST طلب صالح، POST كمية سالبة، ووثق متوقع رمز وجسم لكل طلب بمتغير بيئة QA.",
          en: "Build a Postman collection with GET product, GET nonexistent, POST valid order, POST negative quantity, documenting expected code and body per request with a QA environment variable.",
        },
        requirements: {
          ar: [
            "متوقع رمز وجسم لا رمز فقط لكل طلب.",
            "لا سر أو بيانات حقيقية في المجموعة.",
          ],
          en: [
            "Expected code and body, not code only, per request.",
            "No secret or real data in the collection.",
          ],
        },
        hint: {
          ar: "سمِّ كل طلب بسلوكه ومتوقعه كاسم اختبار.",
          en: "Name each request by behavior and expected, like a test name.",
        },
        solution: {
          language: "text",
          code: "GET /products/1 -> 200 id=1 schema ok\nGET /products/99999 -> 404 error message\nPOST /orders qty=2 SAVE10 -> 201 total=180\nPOST /orders qty=-1 -> 400 field error, no order created",
          explanation: {
            ar: "مجموعة حية توثق عقد API وتفحصه إيجابًا وسلبًا.",
            en: "Living collection documenting and checking API contract positively and negatively.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحوص حارس API",
          en: "Exercise: API guard checks",
        },
        prompt: {
          ar: "اكتب فحوصًا آلية أو Postman لثلاثة حراس: بلا رمز، رمز عادي لإدارة، ومعرف طلب عميل آخر، مع متوقع كل منها ومبرر أمانه.",
          en: "Write automated or Postman checks for three guards: no token, normal token for admin, another customer's order id, with expected and security rationale each.",
        },
        requirements: {
          ar: [
            "تمييز 401 من 403 أو 404 بمبرر.",
            "حسابات اختبار وبيئة QA مصرّح بها فقط.",
          ],
          en: [
            "Distinguish 401 from 403/404 with rationale.",
            "Test accounts and authorized QA environment only.",
          ],
        },
        hint: {
          ar: "من أنت؟ هل يسمح لك؟ هل هذا موردك؟ ثلاثة أسئلة مختلفة.",
          en: "Who are you? Are you allowed? Is this your resource? Three different questions.",
        },
        solution: {
          language: "text",
          code: "No token GET order -> 401 authentication required.\nUser token POST /admin/coupons -> 403 forbidden.\nUser token GET other's order id -> 403/404, no data leak.",
          explanation: {
            ar: "حراس مصادقة وتفويض وملكية مورد بفحوص صريحة.",
            en: "Authentication, authorization, and resource-ownership guards in explicit checks.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طلب API طريقة وعنوان وترويسات وجسم، ورد رمز وجسم وآثار جانبية.",
      "رموز حالة لغة عقد: نجاح وإنشاء وخطأ عميل وصلاحية وتعرض وخادم.",
      "تحقق مخطط ومعنى عمل معًا؛ رمز وحده نجاح كاذب محتمل.",
      "Postman للاستكشاف البصري ومجموعات حية، وpytest للأتمتة والبوابات.",
      "مصادقة وتفويض وملكية مورد حراس كل API ببيانات وهمية مصرحة.",
    ],
    takeawaysEn: [
      "API request is method, URL, headers, body; response is code, body, side effects.",
      "Status codes are contract language: success, creation, client error, permission, conflict, server.",
      "Verify schema and business meaning together; code alone can be false success.",
      "Postman for visual exploration and living collections, pytest for automation and gates.",
      "Authentication, authorization, and resource ownership guard every API, with authorized fake data.",
    ],
    glossary: [
      {
        term: "واجهة برمجة التطبيقات (API)",
        definition: {
          ar: "باب تواصل برامج بطلبات وردود منظمة دون واجهة بشرية.",
          en: "Program communication door via structured requests/responses, no human UI.",
        },
      },
      {
        term: "رمز الحالة (Status Code)",
        definition: {
          ar: "رقم رد HTTP يلخص نجاحًا أو خطأ عميل أو خادم.",
          en: "HTTP response number summarizing success, client error, or server error.",
        },
      },
      {
        term: "مخطط الرد (Response Schema)",
        definition: {
          ar: "حقول مطلوبة وأنواع وقيم مسموحة متفق عليها في الرد.",
          en: "Agreed required fields, types, and allowed values in a response.",
        },
      },
      {
        term: "المصادقة والتفويض (AuthN/AuthZ)",
        definition: {
          ar: "من أنت؟ ثم هل يسمح لك بهذا الفعل والمورد؟",
          en: "Who are you? Then are you allowed this action and resource?",
        },
      },
      {
        term: "مرجع كائن غير آمن (IDOR)",
        definition: {
          ar: "تغيير معرف مورد للوصول لبيانات غيرك لغياب فحص ملكية.",
          en: "Changing a resource id to reach others' data due to missing ownership check.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import requests\n\nresponse = requests.get("https://qa.sanad-store.example/api/products/1")\nassert response.status_code == 200\ndata = response.json()\nassert data["id"] == 1\nprint("API PASS", data["name"])',
    quiz: [
      {
        questionAr: "طلب بلا رمز إلى طلبات عميل أعاد 200 وبيانات. الحكم؟",
        questionEn:
          "No-token request to customer orders returned 200 and data. Verdict?",
        optionsAr: [
          "نجاح لأن البيانات ظهرت",
          "خطأ توثيق فقط",
          "فشل أمان حرج: يجب 401 بلا تسريب",
          "يحتاج 201",
        ],
        optionsEn: [
          "Success because data appeared",
          "Documentation error only",
          "Critical security failure: must be 401, no leak",
          "It needs 201",
        ],
        answer: 2,
        explanationAr: "المصادقة حارس أول؛ بيانات بلا هوية تسريب.",
        explanationEn:
          "Authentication is the first guard; data without identity is a leak.",
      },
      {
        questionAr: "POST طلب صالح أعاد 200 بلا معرف وإجمالي خاطئ. المشاكل؟",
        questionEn:
          "Valid order POST returned 200, no id, wrong total. Problems?",
        optionsAr: [
          "لا مشكلة ما دام الرد وصل",
          "يحتاج متصفحًا فقط",
          "الكمية وحدها المسؤولة",
          "رمز إنشاء يجب 201، وجسم ومعنى عمل خاطئان رغم رمز نجاح",
        ],
        optionsEn: [
          "No problem if response arrived",
          "It only needs a browser",
          "Quantity alone is responsible",
          "Creation code should be 201; body and business meaning wrong despite success code",
        ],
        answer: 3,
        explanationAr: "رمز ومخطط ومعنى وآثار كلها جزء من عقد API.",
        explanationEn:
          "Code, schema, meaning, and effects are all part of the API contract.",
      },
      {
        questionAr:
          "مستخدم عادي غير معرف طلب في العنوان فقرأ طلب غيره. اسم الثغرة وعلاجها؟",
        questionEn:
          "Normal user changed order id in URL and read another's order. Flaw name and cure?",
        optionsAr: [
          "IDOR؛ فحص ملكية مورد على الخادم لكل طلب",
          "بطء أداء؛ خادم أسرع",
          "لون واجهة؛ إخفاء رابط فقط",
          "تغطية منخفضة؛ أسطر أكثر",
        ],
        optionsEn: [
          "IDOR; server-side resource ownership check per request",
          "Performance slowness; faster server",
          "UI color; only hide the link",
          "Low coverage; more lines",
        ],
        answer: 0,
        explanationAr: "إخفاء الواجهة لا يحمي؛ الخادم يتحقق من مالك المورد.",
        explanationEn:
          "UI hiding does not protect; server verifies resource owner.",
      },
      {
        questionAr: "كمية سالبة أعادت 500 وتتبع خطأ داخلي. المتوقع الصحيح؟",
        questionEn:
          "Negative quantity returned 500 and internal stack trace. Correct expected?",
        optionsAr: [
          "500 مقبول دائمًا لمدخل خاطئ",
          "400 برسالة حقل واضحة بلا إنشاء جزئي ولا تسريب داخلي",
          "201 وإنشاء طلب سالب",
          "200 وجسم فارغ",
        ],
        optionsEn: [
          "500 always acceptable for bad input",
          "400 with clear field message, no partial creation, no internal leak",
          "201 and create a negative order",
          "200 and empty body",
        ],
        answer: 1,
        explanationAr:
          "مدخل متوقع الخاطئ خطأ عميل يعالج، لا انهيار خادم يكشف داخله.",
        explanationEn:
          "Expected bad input is handled client error, not server crash leaking internals.",
      },
    ],
  },
];
