import type { CourseLesson } from "@/data/course-types";

export const iosUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "swift-structs-classes-enums-protocols",
    titleAr:
      "بنى Swift وأصنافها وتعداداتها وبروتوكولاتها (Structs, Classes, Enums & Protocols): نمذجة المجال",
    titleEn:
      "Swift structs, classes, enums, and protocols: modeling the domain",
    summaryAr:
      "نمذجة بيانات التطبيق: البنية (Struct) بقيمتها المنسوخة وخصائصها المحسوبة، والصنف (Class) بمرجعيته المشتركة ووراثته، والتعداد (Enum) بقيم مرتبطة (Associated Values) يمثل الحالات المستحيلة الإلغاء، والبروتوكول (Protocol) عقد قدرات، حتى يصبح النموذج نفسه حارسًا على صحة البيانات قبل الواجهة.",
    summaryEn:
      "Modeling app data: the struct with copied value semantics and computed properties, the class with shared reference semantics and inheritance, the enum with associated values eliminating impossible states, and the protocol as a capability contract—so the model itself guards data correctness before the interface.",
    duration: "95 دقيقة",
    source:
      "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures",
    prerequisitesAr: [
      "الدروس السابقة: الأنواع والاختياري والمجموعات والدوال والإغلاقات.",
      "نماذج هذا الدرس هي ما تعرضه قوائم SwiftUI في نهاية الوحدة.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, optionals, collections, functions, and closures.",
      "This lesson's models are what SwiftUI lists display at the unit's end.",
    ],
    objectivesAr: [
      "تعريف بنية بخصائص ومهيئ وخاصية محسوبة وطريقة.",
      "شرح فرق القيمة والمرجع عند الإسناد والتعديل.",
      "تمثيل حالات متنافية بتعداد وقيم مرتبطة ومعالجته بـswitch شامل.",
      "تعريف بروتوكول والتزام نوع به واستخدامه نوعًا عامًا.",
      "اختيار بنية أو صنف بمعايير هوية ومشاركة ووراثة.",
    ],
    objectivesEn: [
      "Define a struct with properties, an initializer, a computed property, and a method.",
      "Explain value versus reference semantics on assignment and mutation.",
      "Model mutually exclusive states with an enum and associated values, handled by exhaustive switch.",
      "Define a protocol, conform a type to it, and use it as a general type.",
      "Choose struct or class by identity, sharing, and inheritance criteria.",
    ],
    explanationAr: [
      "البنية (Struct) نوع قيمة (Value Type): إسنادها ينسخها، فتعديل النسخة لا يلمس الأصل. أغلب نماذج Swift وSwiftUI بنى: عروض ونقاط ومنتجات ومهام. مهيئ العضو (Memberwise Initializer) يولد تلقائيًا، والخصائص المحسوبة (Computed Properties) تشتق قيمة من أخرى فلا تتقادم، وmutating تعلن طريقة تعدّل البنية نفسها.",
      "الصنف (Class) نوع مرجع (Reference Type): إسناده يشارك الكائن نفسه، فتعديل من مرجع يظهر في الآخر. له هوية (Identity) ووراثة ومدمّر (deinit) عند تحرير الذاكرة بعدّ المراجع (ARC). تحتاجه عندما تكون المشاركة مقصودة: نموذج عرض مشترك أو اتصال شبكة أو مورد نظام، لا افتراضيًا لكل نموذج.",
      "التعداد (Enum) قائمة حالات متنافية: حالة تحميل إما جارية أو ناجحة ببيانات أو فاشلة بخطأ، لا مزيج مستحيل منها. القيم المرتبطة (Associated Values) تحمل بيانات لكل حالة، وswitch الشامل يجبر معالجة كل حالة. هذا «جعل الحالات المستحيلة غير قابلة للتمثيل» أقوى من فحوص متفرقة في الواجهة.",
      "البروتوكول (Protocol) عقد قدرات: من يلتزم به يوفر خصائص وطرقًا معلنة. Identifiable يطلب معرّفًا ثابتًا لقوائم SwiftUI، وCodable يطلب ترميزًا وفكًا لبيانات الشبكة، وبروتوكولاتك الخاصة تفصل الاعتماد على قدرة لا على صنف بعينه، فتسهل الاختبارات ببدائل وهمية.",
    ],
    explanationEn: [
      "A struct is a value type: assignment copies it, so mutating the copy never touches the original. Most Swift and SwiftUI models are structs—views, points, products, tasks. The memberwise initializer is generated automatically, computed properties derive a value from others so it never goes stale, and mutating declares a method that modifies the struct itself.",
      "A class is a reference type: assignment shares the same object, so mutation through one reference appears in the other. It has identity, inheritance, and a deinitializer when reference counting (ARC) frees it. You need it when sharing is intended—a shared view model, a network connection, a system resource—not by default for every model.",
      "An enum is a list of mutually exclusive cases: a loading state is either running, succeeded with data, or failed with an error, never an impossible mixture. Associated values carry data per case, and exhaustive switch forces handling each. Making impossible states unrepresentable is stronger than scattered checks in the interface.",
      "A protocol is a capability contract: conformers provide declared properties and methods. Identifiable requires a stable identifier for SwiftUI lists, Codable requires encoding and decoding for network data, and your own protocols depend on a capability rather than a concrete class, easing tests with fakes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نموذج مهمة كبنية: خصائص وخاصية محسوبة وطريقة تبديل إنجاز.",
            "شرح سطرًا سطرًا: (1) يعرّف بنية TaskItem نموذج مهمة واحدة. (2) خاصية ثابتة title عنوان المهمة لا يتغير بعد الإنشاء. (3) خاصية متغيرة isDone تبدأ غير منجزة. (4) خاصية محسوبة label تشتق من isDone والعنوان فلا تخزن ولا تتقادم. (5) طريقة mutating تبدل الإنجاز؛ mutating لأنها تعدّل البنية نفسها. (6) يغلق تعريف البنية. (7) ينشئ مهمة بالمهيئ العضوي المولد تلقائيًا. (8) يبدل حالة الإنجاز إلى منجزة. (9) يطبع التسمية المحسوبة بعلامة الإنجاز.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A task model as a struct: properties, a computed property, and a toggle method.",
            "Line by line: (1) Defines the TaskItem struct, one task's model. (2) A constant title property, unchanged after creation. (3) A variable isDone property starting not done. (4) A computed label derived from isDone and title—never stored, never stale. (5) A mutating method toggling completion; mutating because it modifies the struct itself. (6) Closes the struct definition. (7) Creates a task with the automatically generated memberwise initializer. (8) Toggles completion to done. (9) Prints the computed label with the done mark.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct TaskItem {\n    let title: String\n    var isDone: Bool = false\n    var label: String { isDone ? "✓ \\(title)" : "○ \\(title)" }\n    mutating func toggle() { isDone.toggle() }\n}\nvar task = TaskItem(title: "قراءة")\ntask.toggle()\nprint(task.label)',
          explanation: {
            ar: "نموذج صغير مكتمل: بيانات وسلوك وتسمية مشتقة في بنية واحدة.",
            en: "A complete small model: data, behavior, and a derived label in one struct.",
          },
          expectedOutput: "✓ قراءة",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "القيمة والمرجع (Value vs Reference Semantics)",
          en: "Value versus reference semantics",
        },
        paragraphs: {
          ar: [
            "انسخ بنية وعدّل النسخة يبقى الأصل؛ شارك صنفًا وعدّل من مرجع يتغير عند الجميع. هذا الفرق يفسر لماذا عروض SwiftUI بنى رخيصة يعاد إنشاؤها، ولماذا نموذج العرض المشترك صنف تراقبه عروض كثيرة. الهوية === تقارن مرجعين لصنف: هل هما الكائن نفسه؟ بينما == تقارن القيم.",
            "الوراثة للصنف وحده، لكن Swift يفضل التركيب والبروتوكولات على سلاسل وراثة عميقة. ابدأ بنية، وانتقل لصنف عند حاجة مثبتة: هوية مشتركة أو مورد نظام أو إطار يفرضه. قرار النوع قرار مشاركة قبل أن يكون قرار شكل.",
          ],
          en: [
            "Copy a struct and mutate the copy, the original stays; share a class and mutate through one reference, everyone sees it. This difference explains why SwiftUI views are cheap structs recreated freely, and why a shared view model is a class many views observe. Identity === compares two class references—same object?—while == compares values.",
            "Inheritance belongs to classes alone, but Swift prefers composition and protocols over deep inheritance chains. Start with a struct; move to a class on proven need: shared identity, a system resource, or a framework demanding it. The type decision is a sharing decision before a shape decision.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "struct Point { var x: Int }\nvar a = Point(x: 1)\nvar b = a\nb.x = 99\nprint(a.x, b.x)\nclass Counter { var value = 0 }\nlet c1 = Counter()\nlet c2 = c1\nc2.value = 7\nprint(c1.value, c1 === c2)",
          explanation: {
            ar: "نسخ البنية مستقل ومشاركة الصنف واحدة بهوية واحدة.",
            en: "Struct copies are independent; class sharing is one object with one identity.",
          },
          expectedOutput: "1 99\n7 true",
        },
        table: {
          title: {
            ar: "قرار: بنية أم صنف أم تعداد؟ (Struct, Class, or Enum)",
            en: "Decision: struct, class, or enum?",
          },
          headers: {
            ar: ["النوع", "يناسب عندما", "مثال"],
            en: ["Type", "Fits when", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "Struct بنية",
                "بيانات تنسخ وتقارن بقيمتها ولا هوية مشتركة",
                "مهمة، منتج، نقطة، عرض",
              ],
              cellsEn: [
                "Struct",
                "Data copied and compared by value, no shared identity",
                "Task, product, point, view",
              ],
            },
            {
              cellsAr: [
                "Class صنف",
                "هوية ومشاركة مقصودة أو مورد نظام أو وراثة",
                "نموذج عرض مشترك، اتصال",
              ],
              cellsEn: [
                "Class",
                "Identity and intended sharing, system resource, or inheritance",
                "Shared view model, connection",
              ],
            },
            {
              cellsAr: [
                "Enum تعداد",
                "حالات متنافية محدودة بعضها ببيانات",
                "حالة تحميل، اتجاه، نوع دفع",
              ],
              cellsEn: [
                "Enum",
                "Finite mutually exclusive cases, some with data",
                "Loading state, direction, payment kind",
              ],
            },
            {
              cellsAr: [
                "Protocol بروتوكول",
                "قدرة مشتركة بين أنواع مختلفة",
                "قابل للتعريف، قابل للترميز",
              ],
              cellsEn: [
                "Protocol",
                "A capability shared across different types",
                "Identifiable, Codable",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ابدأ بنية دائمًا (Struct First)",
            en: "Note: start with a struct always",
          },
          body: {
            ar: "البنية أبسط مشاركة وأسهل استدلالًا؛ الصنف عند حاجة هوية أو مشاركة مثبتة لا عادة من لغات أخرى.",
            en: "Structs share more simply and reason more easily; classes come on proven identity or sharing need, not habit from other languages.",
          },
        },
      },
      {
        title: {
          ar: "التعداد بحالات تحميل (Enum Loading State)",
          en: "Enum loading state",
        },
        paragraphs: {
          ar: [
            "حالة شاشة بيانات تعداد بثلاث حالات: تحميل، محتوى بقائمة، خطأ برسالة. الواجهة switch شامل على الحالة فلا شاشة فارغة غامضة ولا مؤشر تحميل فوق خطأ. إضافة حالة رابعة لاحقًا، كمحتوى فارغ، تجعل المترجم يطالب بمعالجتها في كل شاشة.",
            "البروتوكولات تكمل النموذج: Identifiable بمعرّف UUID ثابت لكل عنصر قائمة، وEquatable لمقارنة القيم، وHashable للاستخدام في مجموعات ومفاتيح. التزام البنية بها غالبًا سطر واحد لأن المترجم يولد التنفيذ من الخصائص.",
          ],
          en: [
            "A data screen's state is an enum with three cases: loading, content with a list, error with a message. The interface switches exhaustively over the state, so no ambiguous blank screen and no spinner over an error. Adding a fourth case later, like empty content, makes the compiler demand handling on every screen.",
            "Protocols complete the model: Identifiable with a stable UUID per list element, Equatable for value comparison, Hashable for sets and keys. Struct conformance is often one line because the compiler synthesizes the implementation from the properties.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'enum LoadState {\n    case loading\n    case content([String])\n    case failed(String)\n}\nfunc describe(_ state: LoadState) -> String {\n    switch state {\n    case .loading: return "جارٍ التحميل"\n    case .content(let items): return "\\(items.count) عنصر"\n    case .failed(let message): return "خطأ: \\(message)"\n    }\n}\nprint(describe(.content(["أ", "ب"])))',
          explanation: {
            ar: "حالات متنافية ببياناتها وswitch شامل بلا default.",
            en: "Mutually exclusive cases with their data and exhaustive switch without default.",
          },
          expectedOutput: "2 عنصر",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل المستحيل غير قابل للتمثيل (Make Impossible States Unrepresentable)",
            en: "Tip: make impossible states unrepresentable",
          },
          body: {
            ar: "أعلام منطقية متعددة تسمح بمزيج مستحيل كتحميل وخطأ معًا؛ تعداد واحد يلغي المزيج من النوع نفسه.",
            en: "Multiple Boolean flags allow impossible mixtures like loading and error together; one enum eliminates the mixture in the type itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صنف لكل نموذج (Class for Every Model)",
          en: "Mistake: class for every model",
        },
        body: {
          ar: "مشاركة مرجعية غير مقصودة تجعل تعديلًا في شاشة يفاجئ شاشة أخرى؛ البنية تنسخ فتعزل.",
          en: "Unintended reference sharing makes a mutation on one screen surprise another; structs copy and isolate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلام حالة متعددة (Multiple State Flags)",
          en: "Mistake: multiple state flags",
        },
        body: {
          ar: "isLoading وhasError وitems فارغة تسمح بستة مزيجات نصفها مستحيل؛ تعداد حالة واحد يمثل الصالح فقط.",
          en: "isLoading, hasError, and empty items allow six mixtures, half impossible; one state enum represents only the valid.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرّف يتولد عند كل قراءة (Regenerated Identifier)",
          en: "Mistake: regenerated identifier",
        },
        body: {
          ar: "id محسوب يعيد UUID جديدًا كل مرة يكسر هوية القائمة ورسومها؛ خزّن المعرّف ثابتًا عند الإنشاء.",
          en: "A computed id returning a fresh UUID each read breaks list identity and animations; store the identifier at creation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج منتج",
          en: "Exercise: a product model",
        },
        prompt: {
          ar: "بنية منتج بمعرّف ثابت واسم وسعر وخصم اختياري، وخاصية محسوبة للسعر النهائي، والتزام Identifiable.",
          en: "A product struct with a stable id, name, price, and optional discount, a computed final price, and Identifiable conformance.",
        },
        requirements: {
          ar: ["المعرّف UUID مخزن ثابت.", "السعر النهائي محسوب لا مخزن."],
          en: [
            "The id is a stored constant UUID.",
            "Final price is computed, not stored.",
          ],
        },
        hint: {
          ar: "الخصم نسبة اختيارية تعالج بـ?? صفر.",
          en: "The discount is an optional percent handled with ?? 0.",
        },
        solution: {
          language: "swift",
          code: 'import Foundation\nstruct Product: Identifiable {\n    let id = UUID()\n    let name: String\n    let price: Double\n    var discountPercent: Double? = nil\n    var finalPrice: Double { price * (1 - (discountPercent ?? 0) / 100) }\n}\nprint(Product(name: "كتاب", price: 80, discountPercent: 25).finalPrice)',
          explanation: {
            ar: "معرّف ثابت وسعر نهائي مشتق لا يتقادم عند تغير الخصم.",
            en: "A stable id and a derived final price that never goes stale when the discount changes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حالة طلب",
          en: "Exercise: an order state",
        },
        prompt: {
          ar: "تعداد حالة طلب: قيد التحضير، في الطريق بوقت وصول، تم التسليم، ملغي بسبب؛ ودالة وصف عربية بـswitch شامل.",
          en: "An order-state enum: preparing, on the way with arrival time, delivered, cancelled with a reason; plus an Arabic description function with exhaustive switch.",
        },
        requirements: {
          ar: ["قيم مرتبطة للوقت والسبب.", "بلا default في switch."],
          en: [
            "Associated values for time and reason.",
            "No default in the switch.",
          ],
        },
        hint: {
          ar: "كل حالة تعيد جملة وصف كاملة.",
          en: "Each case returns a complete description sentence.",
        },
        solution: {
          language: "swift",
          code: 'enum OrderState {\n    case preparing\n    case onTheWay(minutes: Int)\n    case delivered\n    case cancelled(reason: String)\n}\nfunc describe(_ s: OrderState) -> String {\n    switch s {\n    case .preparing: return "قيد التحضير"\n    case .onTheWay(let m): return "يصل خلال \\(m) دقيقة"\n    case .delivered: return "تم التسليم"\n    case .cancelled(let r): return "ألغي: \\(r)"\n    }\n}\nprint(describe(.onTheWay(minutes: 15)))',
          explanation: {
            ar: "حالات متنافية ببياناتها ووصف شامل يجبره المترجم.",
            en: "Mutually exclusive cases with data and compiler-forced complete description.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البنية قيمة تنسخ، والصنف مرجع يشارك بهوية واحدة.",
      "ابدأ بنية وانتقل لصنف عند حاجة مشاركة أو هوية مثبتة.",
      "التعداد بقيم مرتبطة يلغي الحالات المستحيلة من النوع.",
      "switch شامل بلا default يحرس إضافة الحالات مستقبلًا.",
      "البروتوكول عقد قدرة يفصل الاعتماد ويسهل الاختبار.",
    ],
    takeawaysEn: [
      "Structs are values that copy; classes are references that share one identity.",
      "Start with a struct; move to a class on proven sharing or identity need.",
      "Enums with associated values eliminate impossible states in the type.",
      "Exhaustive switch without default guards future case additions.",
      "A protocol is a capability contract decoupling dependencies and easing tests.",
    ],
    glossary: [
      {
        term: "البنية (Struct)",
        definition: {
          ar: "نوع قيمة ينسخ عند الإسناد.",
          en: "A value type copied on assignment.",
        },
      },
      {
        term: "الصنف (Class)",
        definition: {
          ar: "نوع مرجع يشارك الكائن نفسه.",
          en: "A reference type sharing the same object.",
        },
      },
      {
        term: "التعداد (Enum)",
        definition: {
          ar: "حالات متنافية محدودة قد تحمل بيانات.",
          en: "Finite mutually exclusive cases that may carry data.",
        },
      },
      {
        term: "قيمة مرتبطة (Associated Value)",
        definition: {
          ar: "بيانات ملحقة بحالة تعداد بعينها.",
          en: "Data attached to a specific enum case.",
        },
      },
      {
        term: "البروتوكول (Protocol)",
        definition: {
          ar: "عقد قدرات تلتزم به الأنواع.",
          en: "A capability contract types conform to.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct TaskItem {\n    let title: String\n    var isDone: Bool = false\n    var label: String { isDone ? "✓ \\(title)" : "○ \\(title)" }\n    mutating func toggle() { isDone.toggle() }\n}\nvar task = TaskItem(title: "قراءة")\ntask.toggle()\nprint(task.label)',
    quiz: [
      {
        questionAr:
          "نسخت بنية مهمة وعدّلت النسخة فتغير الأصل أيضًا في تطبيقك. التفسير؟",
        questionEn:
          "You copied a task struct and mutated the copy, yet the original changed too. Explanation?",
        optionsAr: [
          "النموذج صنف مرجعي لا بنية، فالمشاركة واحدة",
          "Swift ينسخ بالمشاركة دائمًا",
          "المحاكي يخلط الذاكرة",
          "الخاصية محسوبة",
        ],
        optionsEn: [
          "The model is a reference class, not a struct, so sharing is one object",
          "Swift always copies by sharing",
          "The Simulator mixes memory",
          "The property is computed",
        ],
        answer: 0,
        explanationAr:
          "تغير الأصل بتعديل النسخة علامة مرجعية الصنف لا قيمة البنية.",
        explanationEn:
          "The original changing with the copy is the mark of class reference, not struct value.",
      },
      {
        questionAr:
          "شاشة تعرض مؤشر تحميل ورسالة خطأ معًا بسبب علمين منطقيين. الإصلاح البنيوي؟",
        questionEn:
          "A screen shows a spinner and an error together due to two Boolean flags. Structural fix?",
        optionsAr: [
          "علم ثالث للفصل",
          "تعداد حالة واحد بحالات متنافية وswitch شامل",
          "إخفاء الخطأ بمؤقت",
          "تجاهل المزيج",
        ],
        optionsEn: [
          "A third flag to separate them",
          "One state enum with mutually exclusive cases and exhaustive switch",
          "Hide the error with a timer",
          "Ignore the mixture",
        ],
        answer: 1,
        explanationAr: "التعداد يجعل المزيج المستحيل غير قابل للتمثيل أصلًا.",
        explanationEn:
          "The enum makes the impossible mixture unrepresentable in the first place.",
      },
      {
        questionAr:
          "نموذج عرض تشاركه ثلاث شاشات ويجب أن ترى كلها التعديل نفسه. النوع الأنسب؟",
        questionEn:
          "A view model shared by three screens, all seeing the same mutation. Best type?",
        optionsAr: [
          "Struct ينسخ لكل شاشة",
          "Enum بلا بيانات",
          "Class صنف مرجعي مشترك",
          "نص JSON",
        ],
        optionsEn: [
          "A struct copied per screen",
          "A dataless enum",
          "A shared reference class",
          "A JSON string",
        ],
        answer: 2,
        explanationAr: "المشاركة المقصودة بهوية واحدة هي وظيفة الصنف الأساسية.",
        explanationEn:
          "Intended sharing with one identity is the class's core job.",
      },
      {
        questionAr:
          "معرّف عنصر قائمة يتغير كل إعادة رسم فتقفز الرسوم. السبب الأرجح؟",
        questionEn:
          "A list element's identifier changes every redraw and animations jump. Likely cause?",
        optionsAr: [
          "القائمة طويلة",
          "الخط كبير",
          "المحاكي بطيء",
          "المعرّف خاصية محسوبة تولد UUID جديدًا كل قراءة",
        ],
        optionsEn: [
          "The list is long",
          "The font is large",
          "The Simulator is slow",
          "The id is a computed property generating a fresh UUID per read",
        ],
        answer: 3,
        explanationAr:
          "الهوية يجب أن تخزن ثابتة عند الإنشاء لا تولد عند القراءة.",
        explanationEn:
          "Identity must be stored at creation, not generated on read.",
      },
    ],
  },
  {
    slug: "swiftui-views-layout-modifiers",
    titleAr:
      "عروض SwiftUI وتخطيطها ومعدِّلاتها (Views, Layout & Modifiers): تركيب الشاشات",
    titleEn: "SwiftUI views, layout, and modifiers: composing screens",
    summaryAr:
      "تركيب الشاشات من عروض صغيرة: الحاويات VStack وHStack وZStack، ونظام التخطيط باقتراح الحجم واستجابة الابن، وترتيب المعدِّلات (Modifiers) وأثره البصري، والمسافات والإطارات والمحاذاة، والصور والرموز SF Symbols، حتى تبني بطاقة وشاشة كاملة تتكيف مع أحجام واتجاهات مختلفة.",
    summaryEn:
      "Composing screens from small views: VStack, HStack, and ZStack containers; the layout system of proposed size and child response; modifier order and its visual effect; spacing, frames, and alignment; images and SF Symbols—until you build a card and a full screen adapting to different sizes and directions.",
    duration: "95 دقيقة",
    source:
      "https://developer.apple.com/documentation/swiftui/view-layout-and-presentation",
    prerequisitesAr: [
      "الدروس السابقة: أول عرض وحالة، ونماذج بنى تعرض بياناتها هنا.",
      "نعمل في معاينات SwiftUI بأحجام واتجاهات متعددة.",
    ],
    prerequisitesEn: [
      "Previous lessons: a first view with state, and struct models whose data displays here.",
      "We work in SwiftUI previews at multiple sizes and directions.",
    ],
    objectivesAr: [
      "تركيب شاشة من VStack وHStack وZStack وعروض صغيرة مسماة.",
      "شرح نظام التخطيط: الأب يقترح والابن يختار والأب يضع.",
      "توقع أثر ترتيب المعدِّلات على الحشوة والخلفية والقص.",
      "استخدام Spacer والإطار والمحاذاة دون أبعاد صلبة هشة.",
      "عرض رموز SF Symbols وصور بمقاس ومحتوى متكيف.",
    ],
    objectivesEn: [
      "Compose a screen from VStack, HStack, ZStack, and small named views.",
      "Explain the layout system: parent proposes, child chooses, parent places.",
      "Predict modifier-order effects on padding, background, and clipping.",
      "Use Spacer, frame, and alignment without fragile hard dimensions.",
      "Display SF Symbols and images with adaptive sizing and content mode.",
    ],
    explanationAr: [
      "SwiftUI تركيبي (Compositional): شاشة كبيرة عروض صغيرة مسماة لكل منها مسؤولية، والحاويات ترتبها: VStack عموديًا وHStack أفقيًا وZStack طبقات فوق بعضها. استخراج عرض صغير ليس تنظيمًا شكليًا؛ هو وحدة إعادة استخدام ومعاينة واختبار بصري، ويبقي body قصيرًا مقروءًا.",
      "نظام التخطيط ثلاث خطوات: الأب يقترح حجمًا، والابن يختار حجمه ضمن الاقتراح، والأب يضع الابن في موضعه. النص يختار حجمه الطبيعي، والشكل يملأ المقترح، وSpacer يتمدد ليأخذ الفائض. فهم الاقتراح والاختيار يفسر لماذا إطار صلب يقص نصًا عربيًا طويلًا ولماذا محاذاة الحاوية تحرك أبناءها.",
      "المعدِّلات تطبق بالترتيب وكل واحد يلف سابقه بعرض جديد: حشوة ثم خلفية تلون الحشوة، وخلفية ثم حشوة تترك هامشًا شفافًا. قص الزوايا clipShape بعد الخلفية، والظل بعد القص أو قبله نتائج مختلفة. ترتيب المعدِّلات جزء من التصميم لا تفصيل كتابة، وقراءته من الأعلى إلى الأسفل هي قراءة طبقات البناء.",
      "التكيف قبل الكمال البصري: خطوط نظام دلالية تتكبر مع Dynamic Type، وألوان دلالية تتقلب مع الوضع الداكن، ومحاذاة بداية ونهاية تحترم RTL بدل يسار ويمين صلبين. شاشة تبنى بهذه القواعد تعمل على iPhone صغير وiPad وعربي وإنجليزي دون نسخ منفصلة.",
    ],
    explanationEn: [
      "SwiftUI is compositional: a large screen is small named views each with one responsibility, arranged by containers—VStack vertically, HStack horizontally, ZStack in layers. Extracting a small view is not cosmetic organization; it is a unit of reuse, preview, and visual testing that keeps body short and readable.",
      "The layout system has three steps: the parent proposes a size, the child chooses its size within the proposal, and the parent places the child. Text chooses its natural size, a shape fills the proposal, and Spacer expands to take the surplus. Understanding propose-and-choose explains why a hard frame clips long Arabic text and why container alignment moves children.",
      "Modifiers apply in order, each wrapping the previous in a new view: padding then background colors the padding; background then padding leaves a transparent margin. Clipping corners after background, and shadow before or after clipping, give different results. Modifier order is part of the design, not a writing detail, and reading top-to-bottom reads the construction layers.",
      "Adaptivity before visual perfection: semantic system fonts scale with Dynamic Type, semantic colors flip with dark mode, and leading/trailing alignment respects RTL instead of hard left/right. A screen built on these rules works on small iPhone, iPad, Arabic, and English without separate copies.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بطاقة منتج صغيرة: رمز واسم وسعر في صف داخل حشوة وخلفية.",
            "شرح سطرًا سطرًا: (1) يعرف عرض صف منتج قابلًا لإعادة الاستخدام. (2) خاصية الاسم ثابتة تمرر عند الإنشاء. (3) خاصية السعر عدد صحيح تمرر عند الإنشاء. (4) body يصف واجهة الصف. (5) HStack يرتب الأبناء أفقيًا بمسافة 12 نقطة. (6) رمز SF Symbol لكتاب ممتلئ يتكيف مع الخط والاتجاه. (7) VStack بمحاذاة بداية يجمع الاسم والسعر عموديًا. (8) اسم المنتج بخط عنوان دلالي يتكبر مع إعدادات المستخدم. (9) السعر بلون ثانوي دلالي أخف من النص الأساسي. (10) يغلق العمود. (11) Spacer يتمدد فيدفع المحتوى لجهة البداية. (12) يغلق الصف. (13) حشوة حول المحتوى كله. (14) خلفية مادية رقيقة في مستطيل مستدير الزوايا بعد الحشوة فتلونها. (15) يغلق body. (16) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A small product card: symbol, name, and price in a row with padding and background.",
            "Line by line: (1) Defines a reusable product-row view. (2) A constant name property passed at creation. (3) A constant Int price passed at creation. (4) body describes the row's interface. (5) HStack arranges children horizontally with 12-point spacing. (6) An SF Symbol filled book adapting to font and direction. (7) A leading-aligned VStack grouping name and price vertically. (8) The product name in a semantic headline font scaling with user settings. (9) The price in a semantic secondary color, lighter than primary text. (10) Closes the column. (11) Spacer expands, pushing content toward the leading side. (12) Closes the row. (13) Padding around the whole content. (14) A thin-material background in a rounded rectangle after padding, so it colors the padding. (15) Closes body. (16) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct ProductRow: View {\n    let name: String\n    let price: Int\n    var body: some View {\n        HStack(spacing: 12) {\n            Image(systemName: "book.fill")\n            VStack(alignment: .leading) {\n                Text(name).font(.headline)\n                Text("\\(price) جنيه").foregroundStyle(.secondary)\n            }\n            Spacer()\n        }\n        .padding()\n        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 12))\n    }\n}',
          explanation: {
            ar: "صف قابل لإعادة الاستخدام بحاويات ومعدِّلات مرتبة بوعي.",
            en: "A reusable row with containers and consciously ordered modifiers.",
          },
          expectedOutput:
            "صف فيه أيقونة كتاب واسم المنتج وسعره أسفله على جهة البداية، وخلفية مادية مستديرة الزوايا.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "نظام التخطيط: اقتراح واختيار ووضع (Propose, Choose, Place)",
          en: "The layout system: propose, choose, place",
        },
        paragraphs: {
          ar: [
            "عندما يقص نص أو يفيض عنصر فاسأل: ما الحجم المقترح؟ ومن اختار ماذا؟ إطار frame بعرض صلب يقترح ذلك العرض قسرًا، وfixedSize يطلب الحجم الطبيعي، وlayoutPriority يرجح عنصرًا عند التنافس على مساحة. أغلب مشاكل التخطيط اقتراحات متناقضة لا أخطاء رسم.",
            "المحاذاة داخل الحاوية تحدد موضع الأبناء على المحور العرضي، وalignmentGuide ضبط دقيق نادر. منطقة الأمان (Safe Area) تبعد المحتوى عن النتوء وشريط البداية؛ تجاهلها مقصود للخلفيات فقط لا للنصوص والأزرار.",
          ],
          en: [
            "When text clips or an element overflows ask: what size was proposed, and who chose what? A hard frame width force-proposes that width, fixedSize requests natural size, and layoutPriority favors an element competing for space. Most layout problems are contradictory proposals, not drawing errors.",
            "Container alignment positions children on the cross axis, with alignmentGuide for rare fine control. The safe area keeps content clear of the notch and home indicator; ignoring it is deliberate for backgrounds only, not text and buttons.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct Banner: View {\n    var body: some View {\n        ZStack(alignment: .bottomLeading) {\n            RoundedRectangle(cornerRadius: 16)\n                .fill(.blue.gradient)\n                .frame(height: 140)\n            Text("عرض اليوم")\n                .font(.title2.bold())\n                .foregroundStyle(.white)\n                .padding()\n        }\n    }\n}',
          explanation: {
            ar: "ZStack طبقات بمحاذاة بداية سفلية تحترم اتجاه اللغة.",
            en: "ZStack layers with bottom-leading alignment respecting language direction.",
          },
          expectedOutput:
            "مستطيل أزرق متدرج بارتفاع 140 ونص «عرض اليوم» أبيض في زاوية البداية السفلية.",
        },
        table: {
          title: {
            ar: "قرار: أي حاوية أو أداة تخطيط؟ (Choosing Layout Tools)",
            en: "Decision: which container or layout tool?",
          },
          headers: {
            ar: ["الأداة", "تناسب عندما", "احذر"],
            en: ["Tool", "Fits when", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "VStack / HStack",
                "ترتيب خطي عمودي أو أفقي",
                "فيض عند خط كبير بلا تمرير",
              ],
              cellsEn: [
                "VStack / HStack",
                "Linear vertical or horizontal arrangement",
                "Overflow at large text without scrolling",
              ],
            },
            {
              cellsAr: [
                "ZStack",
                "طبقات فوق خلفية أو شارة على صورة",
                "محتوى يخفي ما تحته بلا قصد",
              ],
              cellsEn: [
                "ZStack",
                "Layers over a background or a badge on an image",
                "Content unintentionally hiding what is beneath",
              ],
            },
            {
              cellsAr: [
                "Spacer",
                "دفع عناصر لأطراف متقابلة",
                "يتمدد فيأخذ كل الفائض",
              ],
              cellsEn: [
                "Spacer",
                "Pushing elements to opposite edges",
                "Expands to take all surplus",
              ],
            },
            {
              cellsAr: [
                "frame صلب",
                "حجم ثابت مقصود كأيقونة أو صورة مصغرة",
                "قص نص متغير الطول واللغة",
              ],
              cellsEn: [
                "Hard frame",
                "A deliberate fixed size like an icon or thumbnail",
                "Clipping variable-length, multi-language text",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أبعاد صلبة للنصوص (Hard Sizes for Text)",
            en: "Warning: hard sizes for text",
          },
          body: {
            ar: "عرض ثابت لنص عربي أو خط مكبر يقص المحتوى؛ دع النص يختار حجمه وقيّد الحاوية لا الحروف.",
            en: "A fixed width for Arabic text or enlarged font clips content; let text choose its size and constrain the container, not the letters.",
          },
        },
      },
      {
        title: {
          ar: "استخراج عروض صغيرة ومعاينات متعددة (Extracting Views, Multiple Previews)",
          en: "Extracting small views and multiple previews",
        },
        paragraphs: {
          ar: [
            "حين يتجاوز body شاشة قراءة واحدة استخرج أجزاء مسماة: رأس وبطاقة وزر إجراء. كل جزء يعاين وحده بحالاته: اسم طويل، سعر صفر، عربي، داكن، خط ضخم. المعاينة المتعددة عقد بصري يكشف الفيض قبل أن يراه مستخدم.",
            "التمرير ScrollView يحتضن محتوى أطول من الشاشة، وLazyVStack يبني الصفوف عند الحاجة لقوائم طويلة داخل تمرير مخصص، بينما List الجاهزة للصفوف القياسية بفواصل وحذف وسحب. اختيار الحاوية بحسب سلوك الصفوف لا شكلها فقط.",
          ],
          en: [
            "When body exceeds one readable screen, extract named parts: header, card, action button. Each previews alone in its states: long name, zero price, Arabic, dark, huge text. Multiple previews are a visual contract exposing overflow before a user sees it.",
            "ScrollView hosts content taller than the screen, LazyVStack builds rows on demand for long lists inside custom scrolling, while List is ready-made for standard rows with separators, deletion, and swipe. Choose the container by row behavior, not looks alone.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            '#Preview("عربي خط كبير") {\n    ProductRow(name: "مدخل شامل إلى تطوير تطبيقات iOS الحديثة", price: 250)\n        .environment(\\.locale, Locale(identifier: "ar"))\n        .environment(\\.dynamicTypeSize, .accessibility3)\n        .padding()\n}',
          explanation: {
            ar: "معاينة قاسية واحدة تكشف ما تخفيه المعاينة المريحة.",
            en: "One harsh preview reveals what the comfortable preview hides.",
          },
          expectedOutput:
            "معاينة عربية بخط إتاحة كبير واسم طويل تختبر الفيض والقص.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عاين أقسى حالة لا أجملها (Preview the Harshest Case)",
            en: "Tip: preview the harshest case, not the prettiest",
          },
          body: {
            ar: "اسم طويل وخط ضخم وعربي وداكن معًا؛ إن صمد التخطيط هناك صمد في أغلب الواقع.",
            en: "Long name, huge text, Arabic, and dark together; if layout survives there it survives most of reality.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب معدِّلات عشوائي (Random Modifier Order)",
          en: "Mistake: random modifier order",
        },
        body: {
          ar: "خلفية قبل حشوة غير بعدها، وقص قبل ظل غير بعده؛ اقرأ المعدِّلات طبقات من الداخل إلى الخارج.",
          en: "Background before padding differs from after, clipping before shadow differs from after; read modifiers as layers inside-out.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: يسار ويمين صلبان (Hard Left and Right)",
          en: "Mistake: hard left and right",
        },
        body: {
          ar: "محاذاة .leading و.trailing تتبع اتجاه اللغة، بينما يسار صلب يكسر العربية؛ استخدم الدلالي دائمًا.",
          en: ".leading and .trailing follow language direction, while hard left breaks Arabic; always use the semantic pair.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: body عملاق واحد (One Giant body)",
          en: "Mistake: one giant body",
        },
        body: {
          ar: "شاشة كاملة في body واحد لا تعاين أجزاؤها ولا يعاد استخدامها؛ استخرج عروضًا صغيرة مسماة.",
          en: "A whole screen in one body cannot preview its parts or reuse them; extract small named views.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة مقال",
          en: "Exercise: an article card",
        },
        prompt: {
          ar: "بطاقة فيها صورة رمز علوية وعنوان وملخص سطرين وصف فيه وقت قراءة وشارة تصنيف، تتكيف مع خط كبير.",
          en: "A card with a top symbol image, title, two-line summary, and a row with reading time and a category badge, adapting to large text.",
        },
        requirements: {
          ar: ["VStack رئيسية وHStack للصف السفلي.", "لا أبعاد صلبة للنصوص."],
          en: [
            "A main VStack and an HStack for the bottom row.",
            "No hard dimensions for text.",
          ],
        },
        hint: {
          ar: "lineLimit(2) للملخص وشارة بخلفية مستديرة.",
          en: "lineLimit(2) for the summary and a badge with rounded background.",
        },
        solution: {
          language: "swift",
          code: 'struct ArticleCard: View {\n    var body: some View {\n        VStack(alignment: .leading, spacing: 8) {\n            Image(systemName: "newspaper.fill").font(.largeTitle)\n            Text("مستقبل SwiftUI").font(.headline)\n            Text("ملخص قصير يمتد سطرين كحد أقصى ثم يقص بأناقة.")\n                .foregroundStyle(.secondary).lineLimit(2)\n            HStack {\n                Label("5 دقائق", systemImage: "clock")\n                Spacer()\n                Text("تقنية").padding(.horizontal, 8).padding(.vertical, 4)\n                    .background(.blue.opacity(0.15), in: Capsule())\n            }.font(.caption)\n        }\n        .padding()\n        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 16))\n    }\n}',
          explanation: {
            ar: "تركيب حاويات ومعدِّلات دلالية تتكيف مع الخط والاتجاه.",
            en: "Container composition with semantic modifiers adapting to font and direction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شاشة ترحيب",
          en: "Exercise: a welcome screen",
        },
        prompt: {
          ar: "شاشة فيها رمز كبير وعنوان ووصف وزر إجراء أسفل الشاشة بـSpacer، ومعاينة عربية داكنة.",
          en: "A screen with a large symbol, title, description, and an action button at the bottom via Spacer, with an Arabic dark preview.",
        },
        requirements: {
          ar: ["Spacer يدفع الزر للأسفل.", "زر بعرض كامل maxWidth: .infinity."],
          en: [
            "Spacer pushes the button to the bottom.",
            "Full-width button with maxWidth: .infinity.",
          ],
        },
        hint: {
          ar: "حشوة خارجية واحدة حول العمود كله.",
          en: "One outer padding around the whole column.",
        },
        solution: {
          language: "swift",
          code: 'struct WelcomeView: View {\n    var body: some View {\n        VStack(spacing: 16) {\n            Image(systemName: "swift").font(.system(size: 64))\n            Text("أهلًا بك في سند").font(.largeTitle.bold())\n            Text("تعلم تطوير iOS خطوة بخطوة بالعربية.")\n                .multilineTextAlignment(.center).foregroundStyle(.secondary)\n            Spacer()\n            Button("ابدأ التعلم") {}\n                .buttonStyle(.borderedProminent)\n                .frame(maxWidth: .infinity)\n        }\n        .padding()\n    }\n}',
          explanation: {
            ar: "عمود واحد وSpacer يفصل المحتوى عن إجراء الأسفل بمرونة.",
            en: "One column with Spacer flexibly separating content from the bottom action.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشاشة تركيب عروض صغيرة مسماة في حاويات خطية وطبقية.",
      "الأب يقترح الحجم والابن يختار والأب يضع.",
      "ترتيب المعدِّلات طبقات بناء يغير النتيجة البصرية.",
      "محاذاة بداية ونهاية وخطوط وألوان دلالية للتكيف الكامل.",
      "معاينة أقسى حالة تكشف الفيض قبل المستخدم.",
    ],
    takeawaysEn: [
      "A screen composes small named views in linear and layered containers.",
      "The parent proposes size, the child chooses, the parent places.",
      "Modifier order is construction layers changing the visual result.",
      "Leading/trailing alignment and semantic fonts and colors give full adaptivity.",
      "Previewing the harshest case exposes overflow before the user.",
    ],
    glossary: [
      {
        term: "الحاوية (Container)",
        definition: {
          ar: "عرض يرتب عروضًا أبناء كعمود أو صف.",
          en: "A view arranging child views as a column or row.",
        },
      },
      {
        term: "المعدِّل (Modifier)",
        definition: {
          ar: "دالة تلف عرضًا وتعيد عرضًا معدلًا.",
          en: "A function wrapping a view and returning a modified view.",
        },
      },
      {
        term: "منطقة الأمان (Safe Area)",
        definition: {
          ar: "مساحة الشاشة الخالية من النتوء والأشرطة.",
          en: "Screen area clear of notch and bars.",
        },
      },
      {
        term: "رمز النظام (SF Symbol)",
        definition: {
          ar: "أيقونة نظام متكيفة مع الخط والاتجاه.",
          en: "A system icon adapting to font and direction.",
        },
      },
      {
        term: "التركيب (Composition)",
        definition: {
          ar: "بناء الكبير من أجزاء صغيرة مسماة.",
          en: "Building the large from small named parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct ProductRow: View {\n    let name: String\n    let price: Int\n    var body: some View {\n        HStack(spacing: 12) {\n            Image(systemName: "book.fill")\n            VStack(alignment: .leading) {\n                Text(name).font(.headline)\n                Text("\\(price) جنيه").foregroundStyle(.secondary)\n            }\n            Spacer()\n        }\n        .padding()\n        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 12))\n    }\n}',
    quiz: [
      {
        questionAr:
          "حشوة ثم خلفية أعطت لونًا حول النص، وخلفية ثم حشوة تركت هامشًا شفافًا. السبب؟",
        questionEn:
          "Padding then background colored around the text; background then padding left a transparent margin. Why?",
        optionsAr: [
          "الخلفية عشوائية",
          "المعدِّلات تطبق بالترتيب وكل واحد يلف سابقه",
          "الحشوة لا تعمل مع الخلفية",
          "المحاكي يبدل الترتيب",
        ],
        optionsEn: [
          "Background is random",
          "Modifiers apply in order, each wrapping the previous",
          "Padding does not work with background",
          "The Simulator swaps order",
        ],
        answer: 1,
        explanationAr: "كل معدِّل يبني عرضًا جديدًا حول سابقه فالترتيب طبقات.",
        explanationEn:
          "Each modifier builds a new view around the previous, so order is layers.",
      },
      {
        questionAr:
          "نص عربي طويل يقص داخل إطار عرض صلب وخط مكبر. الإصلاح الأقوى؟",
        questionEn:
          "Long Arabic text clips inside a hard-width frame at enlarged font. Strongest fix?",
        optionsAr: [
          "تصغير الخط قسرًا",
          "حذف النص العربي",
          "إزالة العرض الصلب ودع النص يختار حجمه ضمن حاوية مرنة",
          "إطار أضيق",
        ],
        optionsEn: [
          "Force a smaller font",
          "Delete the Arabic text",
          "Remove the hard width and let text choose its size in a flexible container",
          "A narrower frame",
        ],
        answer: 2,
        explanationAr:
          "النص يختار حجمه الطبيعي؛ القيد الصلب يناقض اقتراح التخطيط.",
        explanationEn:
          "Text chooses its natural size; a hard constraint contradicts the layout proposal.",
      },
      {
        questionAr: "شارة فوق زاوية صورة. الحاوية الأنسب؟",
        questionEn: "A badge over an image corner. Best container?",
        optionsAr: [
          "VStack وحده",
          "HStack وحده",
          "Spacer وحده",
          "ZStack بمحاذاة زاوية",
        ],
        optionsEn: [
          "VStack alone",
          "HStack alone",
          "Spacer alone",
          "ZStack with corner alignment",
        ],
        answer: 3,
        explanationAr: "ZStack طبقات فوق بعضها بمحاذاة تحدد موضع الشارة.",
        explanationEn:
          "ZStack layers views with alignment positioning the badge.",
      },
      {
        questionAr:
          "بطاقة تنكسر في العربية فقط لأن المحاذاة يسار صلبة. الإصلاح؟",
        questionEn:
          "A card breaks only in Arabic because alignment is hard left. The fix?",
        optionsAr: [
          "محاذاة .leading الدلالية تتبع اتجاه اللغة",
          "نسخة عربية منفصلة من البطاقة",
          "إلغاء المحاذاة",
          "خط أصغر للعربية",
        ],
        optionsEn: [
          "Semantic .leading alignment following language direction",
          "A separate Arabic copy of the card",
          "Removing alignment",
          "Smaller font for Arabic",
        ],
        answer: 0,
        explanationAr: "البداية والنهاية دلاليتان تتبعان RTL وLTR تلقائيًا.",
        explanationEn:
          "Leading and trailing are semantic, following RTL and LTR automatically.",
      },
    ],
  },
  {
    slug: "swiftui-state-binding-observable",
    titleAr:
      "حالة SwiftUI وربطها ومراقبتها (State, Binding & Observable): مصدر حقيقة واحد",
    titleEn:
      "SwiftUI state, binding, and observable models: one source of truth",
    summaryAr:
      "قلب SwiftUI النابض: @State لحالة محلية يملكها العرض، و@Binding لتمرير حق التعديل لابن، ونموذج @Observable مشترك تراقبه عروض كثيرة، و@Environment لقيم النظام والحقن، مع قاعدة مصدر الحقيقة الواحد (Single Source of Truth) التي تمنع تعارض النسخ وتحديثات مفقودة.",
    summaryEn:
      "SwiftUI's beating heart: @State for local state a view owns, @Binding passing edit rights to a child, a shared @Observable model many views watch, and @Environment for system values and injection—with the single-source-of-truth rule preventing conflicting copies and lost updates.",
    duration: "100 دقيقة",
    source:
      "https://developer.apple.com/documentation/swiftui/state-and-data-flow",
    prerequisitesAr: [
      "الدروس السابقة: عروض وتخطيط ونماذج بنى وأصناف ومرجعية المشاركة.",
      "نفترض iOS 17 فأحدث لنموذج @Observable الحديث مع ذكر البديل الأقدم.",
    ],
    prerequisitesEn: [
      "Previous lessons: views, layout, struct and class models, and reference sharing.",
      "We assume iOS 17+ for the modern @Observable model, noting the older alternative.",
    ],
    objectivesAr: [
      "امتلاك حالة محلية بـ@State وتوقع إعادة الرسم عند تغيرها.",
      "تمرير @Binding لابن يعدّل حالة أبيه دون نسخها.",
      "بناء نموذج @Observable مشترك وحقنه وقراءته في عروض متعددة.",
      "قراءة قيم @Environment كالاتجاه واللون وحقن نموذج عبر الشجرة.",
      "تطبيق مصدر الحقيقة الواحد وتشخيص تحديث مفقود أو زائد.",
    ],
    objectivesEn: [
      "Own local state with @State and predict redraws on change.",
      "Pass a @Binding to a child editing its parent's state without copying it.",
      "Build a shared @Observable model, inject it, and read it in multiple views.",
      "Read @Environment values like direction and color scheme and inject a model through the tree.",
      "Apply single source of truth and diagnose missing or excess updates.",
    ],
    explanationAr: [
      "@State حالة يملكها العرض ويحفظها النظام خارج بنية العرض الرخيصة المعاد إنشاؤها. تغيرها يعيد قراءة body للعروض القارئة لها. ملكيتها محلية خاصة: عدّاد ومفتاح تبديل ونص حقل وورقة معروضة. جعلها private عادة صارمة لأن ملكيتها لا تعني غير صاحبها.",
      "@Binding حق تعديل مستعار: الأب يملك الحالة ويمرر $value لابن يقرأ ويكتب في المصدر نفسه. مكونات الإدخال الجاهزة كـTextField وToggle وSlider تأخذ Binding. ابن ينسخ القيمة في @State خاص به يفقد التزامن؛ الربط يبقي مصدرًا واحدًا ومسار تعديل واضحًا.",
      "@Observable نموذج صنف مشترك تراقبه العروض: خصائصه المتغيرة تعيد رسم قارئيها فقط بدقة تتبع حديثة. يملكه عرض جذري بـ@State ثم يمرر أو يحقن بـenvironment، والأبناء يقرؤونه بـ@Environment أو وسيطًا، و@Bindable يمنح روابط لحقوله. البديل الأقدم ObservableObject مع @Published و@StateObject و@ObservedObject ما زال في مشاريع قائمة.",
      "مصدر الحقيقة الواحد (Single Source of Truth) قاعدة ذهبية: كل معلومة تملكها جهة واحدة وبقية الجهات تشتق أو تقرأ. نسختان متزامنتان يدويًا تتعارضان يومًا، وحالة مشتقة مخزنة تتقادم. عند تحديث مفقود اسأل: من يملك؟ ومن يقرأ؟ وهل التعديل مر بالمصدر أم بنسخة؟",
    ],
    explanationEn: [
      "@State is state a view owns, stored by the system outside the cheap recreated view struct. Changing it re-reads body for views reading it. Its ownership is local and private: a counter, a toggle, field text, a presented sheet. Making it private is a strict habit because ownership concerns no one else.",
      "@Binding is borrowed edit rights: the parent owns state and passes $value to a child reading and writing the same source. Built-in input controls like TextField, Toggle, and Slider take bindings. A child copying the value into its own @State loses synchronization; binding keeps one source and a clear edit path.",
      "An @Observable class model is shared and watched by views: its changing properties redraw only their readers with modern precise tracking. A root view owns it with @State, then passes or injects it via environment; children read it with @Environment or as a parameter, and @Bindable grants bindings to its fields. The older ObservableObject with @Published, @StateObject, and @ObservedObject remains in existing projects.",
      "Single source of truth is the golden rule: each fact is owned by one place; everywhere else derives or reads. Two manually synchronized copies eventually conflict, and stored derived state goes stale. For a missing update ask: who owns it, who reads it, and did the edit go through the source or a copy?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مفتاح تبديل ونص يتغير معه: حالة محلية واحدة تقود عرضين.",
            "شرح سطرًا سطرًا: (1) يعرف عرض صف إعدادات. (2) حالة محلية خاصة isOn تبدأ مطفأة ويملكها هذا العرض. (3) body يصف الواجهة بحسب الحالة. (4) عمود بمسافة 12 يجمع المفتاح والنص. (5) Toggle يأخذ ربطًا $isOn: علامة الدولار تعني حق تعديل المصدر لا نسخة منه. (6) نص يشتق من الحالة بعامل ثلاثي فيتغير مع كل تبديل. (7) لون ثانوي للنص التوضيحي. (8) يغلق العمود. (9) حشوة حول المحتوى. (10) يغلق body. (11) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A toggle and text changing with it: one local state driving two views.",
            "Line by line: (1) Defines a settings-row view. (2) Private local state isOn starting off, owned by this view. (3) body describes the interface from the state. (4) A column with 12 spacing grouping toggle and text. (5) Toggle takes the binding $isOn: the dollar sign means edit rights to the source, not a copy. (6) Text derived from state with a ternary, changing on every toggle. (7) Secondary color for the explanatory text. (8) Closes the column. (9) Padding around the content. (10) Closes body. (11) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct SettingsRow: View {\n    @State private var isOn = false\n    var body: some View {\n        VStack(spacing: 12) {\n            Toggle("الإشعارات", isOn: $isOn)\n            Text(isOn ? "ستصلك تنبيهات" : "الإشعارات صامتة")\n                .foregroundStyle(.secondary)\n        }\n        .padding()\n    }\n}',
          explanation: {
            ar: "حالة واحدة ومفتاح يعدلها ونص يشتق منها: مصدر حقيقة واحد.",
            en: "One state, a toggle editing it, and text deriving from it: a single source of truth.",
          },
          expectedOutput:
            "مفتاح إشعارات مطفأ ونص «الإشعارات صامتة»؛ تشغيله يبدل النص فورًا إلى «ستصلك تنبيهات».",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "الربط لعرض ابن مخصص (Binding to a Custom Child)",
          en: "Binding to a custom child view",
        },
        paragraphs: {
          ar: [
            "ابن مخصص يستقبل @Binding var value فيقرأ ويكتب حالة أبيه. المعاينة تحتاج ربطًا ثابتًا .constant أو حالة معاينة محلية. الربط مشتق ممكن: ربط يعرض قيمة محولة بقراءة وكتابة مخصصتين عند الحاجة، لكن البساطة أولًا.",
            "تدفق البيانات أحادي الاتجاه غالبًا: الحالة تنزل قيمًا وروابط، والأحداث تصعد إغلاقات. ابن يعدّل حالة أبيه مباشرة عبر ربط معلن مقبول، أما ابن يملك نسخة ويرسل تحديثات متفرقة فيصعب تتبع مصدر الحقيقة.",
          ],
          en: [
            "A custom child receives @Binding var value, reading and writing its parent's state. Previews need a .constant binding or local preview state. Derived bindings are possible—reading and writing a transformed value—when needed, but simplicity first.",
            "Data flow is mostly unidirectional: state flows down as values and bindings, events flow up as closures. A child editing parent state through a declared binding is fine; a child owning a copy and sending scattered updates makes the source of truth hard to trace.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct CounterControls: View {\n    @Binding var count: Int\n    var body: some View {\n        HStack {\n            Button("-") { count -= 1 }\n            Text("\\(count)").monospacedDigit()\n            Button("+") { count += 1 }\n        }\n    }\n}\nstruct ParentView: View {\n    @State private var count = 0\n    var body: some View { CounterControls(count: $count) }\n}',
          explanation: {
            ar: "ابن بلا حالة خاصة يعدّل مصدر أبيه بربط معلن.",
            en: "A child with no own state editing its parent's source through a declared binding.",
          },
          expectedOutput:
            "أزرار ناقص وزائد حول العداد تعدّل حالة الأب مباشرة عبر الربط.",
        },
        table: {
          title: {
            ar: "قرار: أي أداة حالة؟ (Choosing State Tools)",
            en: "Decision: which state tool?",
          },
          headers: {
            ar: ["الأداة", "تناسب عندما", "الملكية"],
            en: ["Tool", "Fits when", "Ownership"],
          },
          rows: [
            {
              cellsAr: [
                "@State",
                "حالة محلية لعرض واحد كعدّاد وورقة",
                "العرض نفسه خاصًا",
              ],
              cellsEn: [
                "@State",
                "Local state for one view like a counter or sheet",
                "The view itself, privately",
              ],
            },
            {
              cellsAr: [
                "@Binding",
                "ابن يعدّل حالة أبيه كمكون إدخال",
                "الأب يملك والابن يستعير",
              ],
              cellsEn: [
                "@Binding",
                "A child editing parent state like an input control",
                "Parent owns, child borrows",
              ],
            },
            {
              cellsAr: [
                "@Observable",
                "نموذج مشترك تراقبه شاشات كثيرة",
                "جذر يملك وبقية تقرأ",
              ],
              cellsEn: [
                "@Observable",
                "A shared model many screens watch",
                "Root owns, the rest read",
              ],
            },
            {
              cellsAr: [
                "@Environment",
                "قيم نظام أو حقن عبر الشجرة بلا تمرير يدوي",
                "النظام أو جذر الحقن",
              ],
              cellsEn: [
                "@Environment",
                "System values or tree injection without manual passing",
                "The system or injection root",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ الحالة في الابن (Copying State into a Child)",
            en: "Warning: copying state into a child",
          },
          body: {
            ar: "ابن يهيئ @State من قيمة أبيه يملك نسخة تنفصل فورًا؛ مرر Binding إن كان التعديل يجب أن يصل المصدر.",
            en: "A child initializing @State from a parent value owns a copy that immediately diverges; pass a Binding if edits must reach the source.",
          },
        },
      },
      {
        title: {
          ar: "نموذج قابل للمراقبة مشترك (Shared Observable Model)",
          en: "A shared observable model",
        },
        paragraphs: {
          ar: [
            "نموذج سلة @Observable يحمل عناصر ومجموعًا محسوبًا وطريقة إضافة؛ شاشة منتجات وشاشة سلة تقرآنه فتتحدثان معًا. الملكية عند الجذر بـ@State والحقن بـenvironment يجعل النموذج متاحًا لشجرة كاملة دون تمرير عبر كل وسيط، والمعاينة تحقن نموذجًا تجريبيًا صغيرًا.",
            "تتبع @Observable دقيق: عرض يقرأ المجموع فقط لا يعاد رسمه عند تغير اسم عنصر لا يقرؤه. هذا يقلل تحديثات زائدة كانت تثقل النموذج الأقدم. مع ذلك أبق النموذج مسؤولية واحدة: سلة لا تعرف الشبكة والملاحة معًا.",
          ],
          en: [
            "An @Observable cart model holds items, a computed total, and an add method; a products screen and a cart screen both read it and update together. Ownership at the root with @State and injection via environment makes the model available to a whole tree without passing through every intermediary, and previews inject a small sample model.",
            "@Observable tracking is precise: a view reading only the total does not redraw when an item name it never reads changes. This reduces excess updates that burdened the older model. Still keep the model single-responsibility: a cart does not also know networking and navigation.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import Observation\n\n@Observable\nfinal class CartModel {\n    var items: [String] = []\n    var count: Int { items.count }\n    func add(_ item: String) { items.append(item) }\n}\nstruct CartBadge: View {\n    @Environment(CartModel.self) private var cart\n    var body: some View {\n        Label("\\(cart.count)", systemImage: "cart")\n    }\n}',
          explanation: {
            ar: "نموذج مشترك محقون تقرؤه الشاشات فتتزامن تلقائيًا.",
            en: "An injected shared model screens read and synchronize automatically.",
          },
          expectedOutput:
            "شارة سلة تعرض عدد العناصر وتتحدث عند كل إضافة من أي شاشة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل من يملك؟ قبل أين أضع؟ (Who Owns It First)",
            en: "Tip: ask who owns it before where to put it",
          },
          body: {
            ar: "ملكية واضحة تختار الأداة وحدها: محلي @State، مستعار Binding، مشترك Observable، نظامي Environment.",
            en: "Clear ownership chooses the tool by itself: local @State, borrowed Binding, shared Observable, system Environment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: @State غير خاصة (Non-Private @State)",
          en: "Mistake: non-private @State",
        },
        body: {
          ar: "حالة محلية مكشوفة تدعو تمريرها ونسخها من الخارج؛ اجعلها private ومرر قيمًا وروابط مقصودة فقط.",
          en: "Exposed local state invites passing and copying from outside; make it private and pass only intended values and bindings.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج مشترك ينشأ في كل عرض (Model Created per View)",
          en: "Mistake: model created per view",
        },
        body: {
          ar: "إنشاء @Observable داخل أبناء متعددين يعني نماذج منفصلة لا تتزامن؛ أنشئه مرة عند مالك جذري واحقنه.",
          en: "Creating an @Observable inside multiple children means separate unsynchronized models; create it once at a root owner and inject it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة مشتقة مخزنة (Stored Derived State)",
          en: "Mistake: stored derived state",
        },
        body: {
          ar: "تخزين مجموع بجانب عناصره وتحديثه يدويًا يتعارض يومًا؛ احسبه خاصية محسوبة من مصدره.",
          en: "Storing a total beside its items and updating manually eventually conflicts; compute it from its source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محرر اسم بربط",
          en: "Exercise: a name editor with binding",
        },
        prompt: {
          ar: "أب يملك اسمًا وابن مخصص فيه حقل نص وزر مسح يعدلان اسم الأب بربط، ونص أب يعرض الاسم حيًا.",
          en: "A parent owns a name; a custom child with a text field and clear button edits it via binding, and parent text shows the name live.",
        },
        requirements: {
          ar: [
            "الابن @Binding بلا حالة خاصة للاسم.",
            "معاينة بربط ثابت أو حالة محلية.",
          ],
          en: [
            "The child uses @Binding with no own name state.",
            "Preview with a constant binding or local state.",
          ],
        },
        hint: {
          ar: "TextField يأخذ ربط النص نفسه.",
          en: "TextField takes the same text binding.",
        },
        solution: {
          language: "swift",
          code: 'struct NameEditor: View {\n    @Binding var name: String\n    var body: some View {\n        HStack {\n            TextField("الاسم", text: $name)\n            Button("مسح") { name = "" }\n        }\n    }\n}\nstruct ProfileView: View {\n    @State private var name = "سارة"\n    var body: some View {\n        VStack { Text(name); NameEditor(name: $name) }.padding()\n    }\n}',
          explanation: {
            ar: "مصدر واحد عند الأب وابن يعدله بربط معلن.",
            en: "One source at the parent, edited by the child through a declared binding.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج مفضلة مشترك",
          en: "Exercise: a shared favorites model",
        },
        prompt: {
          ar: "نموذج @Observable لمفضلة بمعرّفات مجموعة وتبديل وفحص، وزر قلب يقرؤه من البيئة ويبدل عنصرًا.",
          en: "An @Observable favorites model with a set of identifiers, toggle, and contains, plus a heart button reading it from the environment and toggling an item.",
        },
        requirements: {
          ar: [
            "مجموعة Set للمعرّفات الفريدة.",
            "زر يعكس حالة الفحص رمزًا ولونًا.",
          ],
          en: [
            "A Set for unique identifiers.",
            "The button reflects contains state in symbol and color.",
          ],
        },
        hint: {
          ar: "التبديل إدخال عند الغياب وحذف عند الوجود.",
          en: "Toggle inserts when absent and removes when present.",
        },
        solution: {
          language: "swift",
          code: 'import Observation\n@Observable final class FavoritesModel {\n    var ids: Set<String> = []\n    func toggle(_ id: String) {\n        if ids.contains(id) { ids.remove(id) } else { ids.insert(id) }\n    }\n}\nstruct FavoriteButton: View {\n    @Environment(FavoritesModel.self) private var favorites\n    let id: String\n    var body: some View {\n        Button { favorites.toggle(id) } label: {\n            Image(systemName: favorites.ids.contains(id) ? "heart.fill" : "heart")\n        }\n    }\n}',
          explanation: {
            ar: "نموذج مشترك واحد وزر يشتق شكله من حالته مباشرة.",
            en: "One shared model and a button deriving its look directly from its state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "@State ملكية محلية خاصة يعيد تغيرها رسم القارئين.",
      "@Binding حق تعديل مستعار لمصدر يملكه الأب.",
      "@Observable نموذج مشترك بتتبع دقيق لقراء كل خاصية.",
      "@Environment قيم نظام وحقن عبر الشجرة بلا تمرير يدوي.",
      "مصدر حقيقة واحد لكل معلومة والمشتق يحسب لا يخزن.",
    ],
    takeawaysEn: [
      "@State is private local ownership; its change redraws readers.",
      "@Binding is borrowed edit rights to a parent-owned source.",
      "@Observable is a shared model with precise per-property reader tracking.",
      "@Environment carries system values and tree injection without manual passing.",
      "One source of truth per fact; derived values are computed, not stored.",
    ],
    glossary: [
      {
        term: "الحالة (State)",
        definition: {
          ar: "بيانات متغيرة تقود وصف الواجهة.",
          en: "Changing data driving the interface description.",
        },
      },
      {
        term: "الربط (Binding)",
        definition: {
          ar: "حق قراءة وكتابة لمصدر حالة يملكه غيرك.",
          en: "Read-write rights to a state source owned elsewhere.",
        },
      },
      {
        term: "قابل للمراقبة (Observable)",
        definition: {
          ar: "نموذج تعيد خصائصه رسم قارئيها عند تغيرها.",
          en: "A model whose properties redraw their readers on change.",
        },
      },
      {
        term: "البيئة (Environment)",
        definition: {
          ar: "قيم نظام وحقن تسري عبر شجرة العروض.",
          en: "System values and injections flowing through the view tree.",
        },
      },
      {
        term: "مصدر الحقيقة الواحد (Single Source of Truth)",
        definition: {
          ar: "مالك واحد لكل معلومة وبقية الجهات تشتق.",
          en: "One owner per fact; everywhere else derives.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct SettingsRow: View {\n    @State private var isOn = false\n    var body: some View {\n        VStack(spacing: 12) {\n            Toggle("الإشعارات", isOn: $isOn)\n            Text(isOn ? "ستصلك تنبيهات" : "الإشعارات صامتة")\n                .foregroundStyle(.secondary)\n        }\n        .padding()\n    }\n}',
    quiz: [
      {
        questionAr: "حقل ابن يعدّل نسخته ولا يتحدث نص الأب. السبب الأرجح؟",
        questionEn:
          "A child field edits its copy and parent text never updates. Likely cause?",
        optionsAr: [
          "النص لا يتحدث في SwiftUI",
          "الحقل يحتاج إذنًا",
          "الابن يملك @State منسوخة بدل @Binding لمصدر الأب",
          "الأب يحتاج إعادة تشغيل",
        ],
        optionsEn: [
          "Text does not update in SwiftUI",
          "The field needs permission",
          "The child owns a copied @State instead of a @Binding to the parent source",
          "The parent needs restarting",
        ],
        answer: 2,
        explanationAr: "النسخة تنفصل عن المصدر؛ الربط يعدّل المصدر نفسه.",
        explanationEn:
          "A copy diverges from the source; binding edits the source itself.",
      },
      {
        questionAr:
          "سلة تقرؤها شاشة منتجات وشاشة دفع وتتزامن فورًا. الأداة الأنسب؟",
        questionEn:
          "A cart read by products and checkout screens, synchronizing instantly. Best tool?",
        optionsAr: [
          "@State في كل شاشة",
          "نص في UserDefaults",
          "متغير عالمي بلا مراقبة",
          "نموذج @Observable مشترك يملكه جذر ويحقن",
        ],
        optionsEn: [
          "@State in each screen",
          "Text in UserDefaults",
          "An unobserved global variable",
          "A shared @Observable model owned by a root and injected",
        ],
        answer: 3,
        explanationAr: "المشترك المراقب يزامن كل قارئ عند تغير خصائصه.",
        explanationEn:
          "A shared observable synchronizes every reader when its properties change.",
      },
      {
        questionAr: "مجموع سلة مخزن يتعارض أحيانًا مع عناصرها. الإصلاح البنيوي؟",
        questionEn:
          "A stored cart total sometimes conflicts with its items. Structural fix?",
        optionsAr: [
          "جعله خاصية محسوبة من العناصر مصدرًا واحدًا",
          "تحديثه في مواضع أكثر",
          "نسخة ثانية للتحقق",
          "تجاهل التعارض",
        ],
        optionsEn: [
          "Make it a computed property from the items, one source",
          "Update it in more places",
          "A second copy for checking",
          "Ignore the conflict",
        ],
        answer: 0,
        explanationAr: "المشتق المحسوب لا يتقادم لأنه لا يخزن منفصلًا عن مصدره.",
        explanationEn:
          "A computed derivation never goes stale because it is not stored apart from its source.",
      },
      {
        questionAr: "عدّاد داخل بطاقة واحدة لا يشاركه أحد. الأداة الصحيحة؟",
        questionEn: "A counter inside one card shared by no one. Correct tool?",
        optionsAr: [
          "نموذج @Observable عالمي",
          "@State private محلية",
          "@Environment",
          "قاعدة بيانات",
        ],
        optionsEn: [
          "A global @Observable model",
          "Private local @State",
          "@Environment",
          "A database",
        ],
        answer: 1,
        explanationAr: "الملكية المحلية الخاصة هي مجال @State الدقيق.",
        explanationEn: "Private local ownership is exactly @State's domain.",
      },
    ],
  },
  {
    slug: "swiftui-lists-navigation-forms",
    titleAr:
      "قوائم SwiftUI وتنقلها ونماذجها (Lists, Navigation & Forms): شاشات تطبيق حقيقية",
    titleEn: "SwiftUI lists, navigation, and forms: real app screens",
    summaryAr:
      "بناء شاشات تطبيق كاملة: قائمة List بعناصر Identifiable وحذف وإعادة ترتيب، وتنقل NavigationStack بمسار مبرمج وروابط قيمية، ونماذج Form بحقول واختيارات وتحقق، وأوراق Sheet وتنبيهات Alert، حتى تجمع الوحدة في تطبيق مهام صغير متكامل الشاشات.",
    summaryEn:
      "Building complete app screens: List with Identifiable elements, deletion, and reordering; NavigationStack with a programmatic path and value links; Form with fields, pickers, and validation; sheets and alerts—until the unit assembles into a small complete task app.",
    duration: "100 دقيقة",
    source: "https://developer.apple.com/documentation/swiftui/list",
    prerequisitesAr: [
      "دروس الوحدة: نماذج Identifiable وتخطيط وحالة وربط ونموذج مشترك.",
      "هذا درس تجميع الوحدة الأولى ومشروعها الصغير.",
    ],
    prerequisitesEn: [
      "Unit lessons: Identifiable models, layout, state, binding, and shared models.",
      "This is the first unit's assembly lesson and mini-project.",
    ],
    objectivesAr: [
      "عرض قائمة نماذج Identifiable بصفوف مخصصة وحالة فارغة.",
      "حذف عناصر وإعادة ترتيبها بربط القائمة نفسها.",
      "تنقل بـNavigationStack وروابط قيمية ومسار مبرمج.",
      "بناء نموذج Form بحقول واختيارات وتحقق قبل الحفظ.",
      "عرض ورقة إضافة وتنبيه تأكيد بحالة عرض واحدة واضحة.",
    ],
    objectivesEn: [
      "Display a list of Identifiable models with custom rows and an empty state.",
      "Delete and reorder elements by binding the list itself.",
      "Navigate with NavigationStack, value links, and a programmatic path.",
      "Build a Form with fields, pickers, and validation before saving.",
      "Present an add sheet and a confirmation alert with one clear presentation state.",
    ],
    explanationAr: [
      "List حاوية صفوف قياسية بفواصل وتمرير وحذف بالسحب وإعادة ترتيب، تأخذ مجموعة Identifiable وتبني صفًا لكل عنصر بهويته الثابتة. حالة فارغة مصممة بـContentUnavailableView أرحم من شاشة بيضاء. صف مخصص عرض صغير يقرأ نموذجًا، وربط القائمة $items يمنح حذفًا وترتيبًا جاهزين عبر onDelete وonMove.",
      "NavigationStack مكدس شاشات بمسار (Path) يمكن برمجته: روابط قيمية NavigationLink(value:) تدفع قيمة، ووجهة navigationDestination تبني شاشة بحسب نوع القيمة. مسار مربوط بحالة يسمح برابط عميق وإعادة ضبط تنقل من الكود، وهو أنضج من روابط وجهات مباشرة متناثرة في تطبيق يكبر.",
      "Form تجمع حقول إدخال بعناوين وأقسام على نمط النظام: TextField وToggle وPicker وDatePicker وStepper. التحقق قبل الحفظ يعطّل زر الحفظ عند نقص ويشرح السبب نصًا لا لونًا فقط. لوحة مفاتيح مناسبة لنوع الحقل وتركيز FocusState يوجه الإدخال التسلسلي.",
      "العرض المشروط بحالة: sheet لورقة إضافة فوق الشاشة، وalert لتأكيد حذف، وconfirmationDialog لخيارات. حالة عرض واحدة لكل مقدّم تمنع تعارض أوراق متعددة. إغلاق الورقة بعد حفظ ناجح وإبقاؤها عند خطأ تحقق سلوك متوقع يختبر في المعاينة والمحاكي.",
    ],
    explanationEn: [
      "List is a standard row container with separators, scrolling, swipe deletion, and reordering, taking an Identifiable collection and building a row per element by stable identity. A designed empty state with ContentUnavailableView is kinder than a blank screen. A custom row is a small view reading a model, and binding the list with $items grants ready deletion and ordering via onDelete and onMove.",
      "NavigationStack is a screen stack with a programmable path: value links, NavigationLink(value:), push a value, and navigationDestination builds a screen by the value's type. A state-bound path enables deep links and navigation reset from code—more mature than scattered direct destination links in a growing app.",
      "Form groups input fields with titles and sections in system style: TextField, Toggle, Picker, DatePicker, and Stepper. Validation before saving disables the save button when incomplete and explains why in text, not color alone. A keyboard suited to the field type and FocusState guide sequential entry.",
      "Conditional presentation by state: sheet for an add sheet over the screen, alert for delete confirmation, and confirmationDialog for choices. One presentation state per presenter prevents conflicting sheets. Dismissing the sheet after successful save and keeping it on validation error is expected behavior tested in preview and Simulator.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة مهام بصفوف وحذف بالسحب في أقل كود ممكن.",
            "شرح سطرًا سطرًا: (1) يعرف عرض قائمة مهام. (2) حالة قائمة نصوص تملكها الشاشة وتبدأ بثلاث مهام. (3) body يصف الشاشة. (4) NavigationStack مكدس تنقل يحمل عنوانًا وروابط لاحقة. (5) List حاوية صفوف قياسية بتمرير وفواصل. (6) ForEach يبني صفًا لكل مهمة بهوية النص نفسه مؤقتًا للتعلم. (7) صف كل مهمة نص بسيط. (8) يغلق ForEach. (9) onDelete يحذف من الحالة بمواضع السحب فيتحدث العرض. (10) يغلق List. (11) عنوان تنقل يظهر أعلى الشاشة. (12) يغلق مكدس التنقل. (13) يغلق body. (14) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A task list with rows and swipe deletion in minimal code.",
            "Line by line: (1) Defines a task-list view. (2) State list of strings owned by the screen, starting with three tasks. (3) body describes the screen. (4) NavigationStack, a navigation stack carrying title and later links. (5) List, a standard row container with scrolling and separators. (6) ForEach builds a row per task, using the text itself as identity temporarily for learning. (7) Each task's row is simple text. (8) Closes ForEach. (9) onDelete removes from state at swiped offsets, updating the display. (10) Closes List. (11) A navigation title shown atop the screen. (12) Closes the navigation stack. (13) Closes body. (14) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct TaskListView: View {\n    @State private var tasks = ["قراءة", "تمرين", "مراجعة"]\n    var body: some View {\n        NavigationStack {\n            List {\n                ForEach(tasks, id: \\.self) { task in\n                    Text(task)\n                }\n                .onDelete { tasks.remove(atOffsets: $0) }\n            }\n            .navigationTitle("مهامي")\n        }\n    }\n}',
          explanation: {
            ar: "قائمة عاملة بحذف وعنوان تنقل في أربعة عشر سطرًا.",
            en: "A working list with deletion and a navigation title in fourteen lines.",
          },
          expectedOutput:
            "شاشة عنوانها «مهامي» فيها ثلاث مهام، وسحب أي مهمة يكشف حذفها.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "تنقل قيمي ومسار مبرمج (Value Navigation and Path)",
          en: "Value navigation and programmatic path",
        },
        paragraphs: {
          ar: [
            "رابط قيمي يدفع معرّف مهمة أو نموذجها، ووجهة واحدة تبني شاشة التفاصيل بحسب النوع. مسار [TaskItem] مربوط بحالة يسمح بفتح تفاصيل من إشعار أو رابط عميق بإسناد المسار، وإعادة ضبطه بمصفوفة فارغة تعود للجذر. هذا فصل بين قرار التنقل وبناء الشاشة.",
            "شاشة تفاصيل تقرأ نموذجًا وربطًا إن عدّلت، أو نموذجًا مشتركًا إن كانت البيانات عامة. تمرير نموذج كامل بسيط، وتمرير معرّف والبحث في مصدر الحقيقة أصدق عند تغير البيانات أثناء التنقل.",
          ],
          en: [
            "A value link pushes a task identifier or model, and one destination builds the detail screen by type. A [TaskItem] path bound to state lets a notification or deep link open details by assigning the path, and resetting it to empty returns to root. This separates the navigation decision from screen construction.",
            "A detail screen reads a model plus a binding if it edits, or a shared model if data is global. Passing a whole model is simple; passing an identifier and looking up in the source of truth is truer when data changes during navigation.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct TasksHome: View {\n    @State private var path: [String] = []\n    let tasks = ["قراءة", "تمرين"]\n    var body: some View {\n        NavigationStack(path: $path) {\n            List(tasks, id: \\.self) { task in\n                NavigationLink(task, value: task)\n            }\n            .navigationDestination(for: String.self) { task in\n                Text("تفاصيل: \\(task)")\n            }\n            .navigationTitle("مهامي")\n        }\n    }\n}',
          explanation: {
            ar: "روابط قيمية ووجهة واحدة ومسار حالة يفتح باب الروابط العميقة.",
            en: "Value links, one destination, and a state path opening the door to deep links.",
          },
          expectedOutput:
            "قائمة مهام، ونقر مهمة يدفع شاشة تفاصيلها، والمسار قابل للبرمجة من الكود.",
        },
        table: {
          title: {
            ar: "قرار: أي مقدّم عرض؟ (Choosing Presentation)",
            en: "Decision: which presentation?",
          },
          headers: {
            ar: ["المقدّم", "يناسب عندما", "مثال"],
            en: ["Presenter", "Fits when", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "NavigationStack دفع",
                "تفاصيل جزء من تدفق تصفح",
                "قائمة إلى تفاصيل عنصر",
              ],
              cellsEn: [
                "NavigationStack push",
                "Details within a browsing flow",
                "List to item details",
              ],
            },
            {
              cellsAr: [
                "Sheet ورقة",
                "مهمة مركزة مؤقتة كإضافة أو تحرير",
                "نموذج مهمة جديدة",
              ],
              cellsEn: [
                "Sheet",
                "A focused temporary task like add or edit",
                "New-task form",
              ],
            },
            {
              cellsAr: [
                "Alert تنبيه",
                "تأكيد قرار خطير أو إعلام حاسم",
                "تأكيد حذف نهائي",
              ],
              cellsEn: [
                "Alert",
                "Confirming a dangerous decision or critical notice",
                "Confirm permanent deletion",
              ],
            },
            {
              cellsAr: [
                "ConfirmationDialog",
                "اختيار بين إجراءات متعددة",
                "مشاركة أو نسخ أو حذف",
              ],
              cellsEn: [
                "ConfirmationDialog",
                "Choosing among several actions",
                "Share, copy, or delete",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: هوية النص مؤقتة تعليمية (Text Identity Is Temporary)",
            en: "Note: text identity is a teaching shortcut",
          },
          body: {
            ar: "id: \\.self ينكسر عند تكرار النص؛ نماذج حقيقية تحمل معرّفًا ثابتًا Identifiable من الدرس الخامس.",
            en: "id: \\.self breaks when text repeats; real models carry a stable Identifiable id from lesson five.",
          },
        },
      },
      {
        title: {
          ar: "نموذج إضافة بورقة وتحقق (Add Form Sheet with Validation)",
          en: "Add form sheet with validation",
        },
        paragraphs: {
          ar: [
            "ورقة إضافة فيها Form بعنوان ومفتاح أولوية وحقل ملاحظة، وزر حفظ معطل حتى يمتلئ العنوان، وزر إلغاء يغلق دون حفظ. حالة الورقة isPresented أو عنصر اختياري يربط العرض ببياناته. بعد الحفظ تغلق الورقة وتظهر المهمة في القائمة لأن المصدر واحد.",
            "تحقق ودود: رسالة سبب تحت الحقل، وتركيز تلقائي على أول حقل، ولوحة مفاتيح وإرسال ينتقل للحقل التالي. نموذج يرفض بصمت أو يغلق ويفقد الإدخال عند خطأ تجربة مكسورة مهما جملت ألوانه.",
          ],
          en: [
            "An add sheet holds a Form with title, priority toggle, and note field; save disabled until the title is filled; cancel dismisses without saving. Sheet state is isPresented or an optional item binding presentation to its data. After saving the sheet dismisses and the task appears in the list because the source is one.",
            "Friendly validation: a reason message under the field, automatic focus on the first field, and a keyboard submit moving to the next field. A form refusing silently or dismissing and losing input on error is a broken experience however pretty its colors.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct AddTaskView: View {\n    @Environment(\\.dismiss) private var dismiss\n    @State private var title = ""\n    var onSave: (String) -> Void\n    var body: some View {\n        NavigationStack {\n            Form {\n                TextField("عنوان المهمة", text: $title)\n                if title.isEmpty {\n                    Text("العنوان مطلوب").foregroundStyle(.red).font(.caption)\n                }\n            }\n            .navigationTitle("مهمة جديدة")\n            .toolbar {\n                Button("إلغاء") { dismiss() }\n                Button("حفظ") { onSave(title); dismiss() }\n                    .disabled(title.trimmingCharacters(in: .whitespaces).isEmpty)\n            }\n        }\n    }\n}',
          explanation: {
            ar: "تحقق ظاهر وسبب مكتوب وحفظ يغلق بعد نجاحه فقط.",
            en: "Visible validation, a written reason, and save dismissing only after success.",
          },
          expectedOutput:
            "ورقة نموذج بعنوان مطلوب وزر حفظ معطل حتى الإدخال وإلغاء يغلق دون حفظ.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حالة فارغة مصممة دائمًا (Always Design the Empty State)",
            en: "Tip: always design the empty state",
          },
          body: {
            ar: "قائمة فارغة بشاشة بيضاء تبدو عطلًا؛ ContentUnavailableView يشرح ويقترح إجراء أول.",
            en: "An empty list on a blank screen looks broken; ContentUnavailableView explains and suggests a first action.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: هوية متكررة أو متغيرة (Duplicate or Changing Identity)",
          en: "Mistake: duplicate or changing identity",
        },
        body: {
          ar: "عناصر بهوية مكررة تتصرف بغرابة في الحذف والرسوم؛ معرّف ثابت فريد لكل نموذج شرط قائمة سليمة.",
          en: "Elements with duplicate identity behave strangely in deletion and animation; a stable unique id per model is a sound-list requirement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أوراق متعارضة بحالات متعددة (Conflicting Sheets)",
          en: "Mistake: conflicting sheets from multiple states",
        },
        body: {
          ar: "علما عرض لورقتين على العرض نفسه يتعارضان؛ حالة عرض واحدة أو مقدّمون على عروض مختلفة.",
          en: "Two presentation flags for two sheets on one view conflict; use one presentation state or presenters on different views.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ بلا تحقق (Saving Without Validation)",
          en: "Mistake: saving without validation",
        },
        body: {
          ar: "عنوان فارغ يحفظ مهمة شبحًا؛ عطّل الحفظ واشرح السبب نصًا قبل أن يصل البيانات الفاسدة للمصدر.",
          en: "An empty title saves a ghost task; disable save and explain why in text before corrupt data reaches the source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قائمة منتجات بتفاصيل",
          en: "Exercise: product list with details",
        },
        prompt: {
          ar: "قائمة منتجات Identifiable بصف اسم وسعر، ونقر يدفع تفاصيل وصف وسعر، وحالة فارغة مصممة عند غياب المنتجات.",
          en: "A list of Identifiable products with name-price rows; tapping pushes description and price details; a designed empty state when no products exist.",
        },
        requirements: {
          ar: ["نموذج منتج بمعرّف ثابت.", "تنقل قيمي ووجهة واحدة."],
          en: [
            "A product model with a stable id.",
            "Value navigation with one destination.",
          ],
        },
        hint: {
          ar: "ContentUnavailableView للحالة الفارغة بشرط if.",
          en: "ContentUnavailableView for the empty state under an if.",
        },
        solution: {
          language: "swift",
          code: 'struct Product: Identifiable, Hashable {\n    let id = UUID()\n    let name: String\n    let price: Int\n}\nstruct ProductsView: View {\n    let products: [Product]\n    var body: some View {\n        NavigationStack {\n            if products.isEmpty {\n                ContentUnavailableView("لا منتجات", systemImage: "cart")\n            } else {\n                List(products) { product in\n                    NavigationLink(value: product) {\n                        HStack { Text(product.name); Spacer(); Text("\\(product.price)") }\n                    }\n                }\n                .navigationDestination(for: Product.self) { product in\n                    Text("\\(product.name): \\(product.price) جنيه")\n                }\n            }\n        }\n    }\n}',
          explanation: {
            ar: "هوية ثابتة وتنقل قيمي وحالة فارغة مصممة في شاشة واحدة.",
            en: "Stable identity, value navigation, and a designed empty state in one screen.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج إعدادات",
          en: "Exercise: a settings form",
        },
        prompt: {
          ar: "Form بأقسام: اسم ومفتاح إشعارات واختيار لغة عربية/إنجليزية ومنزلق حجم خط، وملخص حي أسفل النموذج.",
          en: "A Form with sections: name, notifications toggle, Arabic/English language picker, and font-size slider, with a live summary below the form.",
        },
        requirements: {
          ar: [
            "حالة واحدة لكل حقل عند مالك الشاشة.",
            "ملخص يشتق من الحالة مباشرة.",
          ],
          en: [
            "One state per field owned by the screen.",
            "The summary derives directly from state.",
          ],
        },
        hint: {
          ar: "Picker بوسوم نصية وقيم حالة نصية.",
          en: "A Picker with text tags and String state values.",
        },
        solution: {
          language: "swift",
          code: 'struct SettingsForm: View {\n    @State private var name = ""\n    @State private var notifications = true\n    @State private var language = "ar"\n    @State private var fontSize = 16.0\n    var body: some View {\n        Form {\n            Section("الحساب") { TextField("الاسم", text: $name) }\n            Section("التفضيلات") {\n                Toggle("الإشعارات", isOn: $notifications)\n                Picker("اللغة", selection: $language) {\n                    Text("العربية").tag("ar")\n                    Text("English").tag("en")\n                }\n                Slider(value: $fontSize, in: 12...24, step: 1)\n            }\n            Section("ملخص") {\n                Text("\\(name.isEmpty ? "بلا اسم" : name) · \\(language) · خط \\(Int(fontSize))")\n            }\n        }\n    }\n}',
          explanation: {
            ar: "حقول نظام جاهزة بحالة واحدة وملخص مشتق حي.",
            en: "Ready system fields with single state ownership and a live derived summary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "List صفوف قياسية بهوية ثابتة وحذف وترتيب وحالة فارغة مصممة.",
      "NavigationStack بمسار قيمي يفصل قرار التنقل عن بناء الشاشة.",
      "Form حقول نظام بتحقق ظاهر قبل الحفظ وسبب مكتوب.",
      "Sheet لمهمة مركزة وAlert لتأكيد خطير بحالة عرض واحدة.",
      "مصدر بيانات واحد يجعل الحفظ والحذف ينعكسان فورًا في كل شاشة.",
    ],
    takeawaysEn: [
      "List gives standard rows with stable identity, deletion, ordering, and a designed empty state.",
      "NavigationStack with a value path separates navigation decisions from screen construction.",
      "Form gives system fields with visible validation before saving and a written reason.",
      "Sheet for a focused task, alert for dangerous confirmation, one presentation state.",
      "One data source makes saves and deletions reflect instantly on every screen.",
    ],
    glossary: [
      {
        term: "القائمة (List)",
        definition: {
          ar: "حاوية صفوف قياسية بتمرير وحذف وترتيب.",
          en: "A standard row container with scrolling, deletion, and ordering.",
        },
      },
      {
        term: "مكدس التنقل (NavigationStack)",
        definition: {
          ar: "مكدس شاشات بمسار قابل للبرمجة.",
          en: "A screen stack with a programmable path.",
        },
      },
      {
        term: "النموذج (Form)",
        definition: {
          ar: "تجميع حقول إدخال بأقسام على نمط النظام.",
          en: "Grouped input fields in sections, system-styled.",
        },
      },
      {
        term: "الورقة (Sheet)",
        definition: {
          ar: "عرض مؤقت فوق الشاشة لمهمة مركزة.",
          en: "A temporary presentation over the screen for a focused task.",
        },
      },
      {
        term: "الحالة الفارغة (Empty State)",
        definition: {
          ar: "شاشة مصممة عند غياب المحتوى تشرح وتقترح إجراء.",
          en: "A designed screen for absent content explaining and suggesting action.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct TaskListView: View {\n    @State private var tasks = ["قراءة", "تمرين", "مراجعة"]\n    var body: some View {\n        NavigationStack {\n            List {\n                ForEach(tasks, id: \\.self) { task in\n                    Text(task)\n                }\n                .onDelete { tasks.remove(atOffsets: $0) }\n            }\n            .navigationTitle("مهامي")\n        }\n    }\n}',
    quiz: [
      {
        questionAr:
          "مهام بنفس العنوان تتصرف بغرابة عند الحذف من قائمة id: \\.self. السبب؟",
        questionEn:
          "Tasks with the same title behave strangely on deletion in a list using id: \\.self. Why?",
        optionsAr: [
          "القائمة لا تحذف",
          "العنوان عربي",
          "المحاكي يحتاج إعادة تشغيل",
          "هوية مكررة لأن النص نفسه معرّف عنصرين",
        ],
        optionsEn: [
          "Lists cannot delete",
          "The title is Arabic",
          "The Simulator needs restarting",
          "Duplicate identity because the same text identifies two elements",
        ],
        answer: 3,
        explanationAr:
          "الهوية يجب أن تكون فريدة ثابتة؛ النص المتكرر ليس معرّفًا.",
        explanationEn:
          "Identity must be unique and stable; repeated text is not an identifier.",
      },
      {
        questionAr:
          "إشعار يجب أن يفتح تفاصيل مهمة بعينها عند نقره. البنية الأنسب؟",
        questionEn:
          "A notification must open a specific task's details when tapped. Best structure?",
        optionsAr: [
          "مسار NavigationStack مبرمج يسند من معالج الإشعار",
          "روابط وجهات متناثرة",
          "ورقة دائمة",
          "تنبيه Alert",
        ],
        optionsEn: [
          "A programmatic NavigationStack path assigned from the notification handler",
          "Scattered destination links",
          "A permanent sheet",
          "An alert",
        ],
        answer: 0,
        explanationAr:
          "المسار الحالة يسمح بقيادة التنقل من الكود والأحداث الخارجية.",
        explanationEn:
          "A state path lets code and external events drive navigation.",
      },
      {
        questionAr: "زر حفظ نموذج يعمل بعنوان فارغ فيحفظ شبحًا. الإصلاح الأقوى؟",
        questionEn:
          "A form's save button works with an empty title, saving a ghost. Strongest fix?",
        optionsAr: [
          "حذف الشبح لاحقًا يدويًا",
          "تعطيل الحفظ عند الفراغ مع سبب مكتوب ظاهر",
          "عنوان افتراضي صامت",
          "إغلاق النموذج فورًا",
        ],
        optionsEn: [
          "Manually delete ghosts later",
          "Disable save when empty with a visible written reason",
          "A silent default title",
          "Dismiss the form immediately",
        ],
        answer: 1,
        explanationAr: "التحقق قبل الحفظ يمنع البيانات الفاسدة من دخول المصدر.",
        explanationEn:
          "Validation before saving keeps corrupt data out of the source.",
      },
      {
        questionAr: "قائمة فارغة تعرض بياضًا فيظن المستخدم عطلًا. الحل المصمم؟",
        questionEn:
          "An empty list shows blankness and users think it broke. The designed solution?",
        optionsAr: [
          "عناصر وهمية",
          "إخفاء الشاشة",
          "ContentUnavailableView يشرح الغياب ويقترح إجراء أول",
          "رسالة خطأ حمراء",
        ],
        optionsEn: [
          "Dummy elements",
          "Hiding the screen",
          "ContentUnavailableView explaining absence and suggesting a first action",
          "A red error message",
        ],
        answer: 2,
        explanationAr: "الحالة الفارغة حالة واجهة مصممة لا فراغ صامت.",
        explanationEn:
          "The empty state is a designed interface state, not silent blankness.",
      },
    ],
  },
];
