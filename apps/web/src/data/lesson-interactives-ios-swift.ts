import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * iOS with Swift and SwiftUI lesson simulations: one interactive per
 * lesson, keyed by `${courseSlug}/${lessonSlug}` like the main registry.
 */
export const iosSwiftInteractives: Record<string, LessonInteractive> = {
  "ios-swift/ios-xcode-swiftui-first-app": {
    title: {
      ar: "محاكاة: رحلة إقلاع التطبيق (App Launch Simulation)",
      en: "Simulation: the app launch journey",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع إقلاع التطبيق من نقرة الأيقونة حتى أول شاشة: كل محطة طبقة، وانقر أي محطة لترى دورها وخطأها الشائع.",
      en: "Play the simulation and follow app launch from icon tap to first screen: each station is a layer; click any station for its role and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "أيقونة التطبيق (App Icon)",
          en: "App Icon",
        },
        role: {
          ar: "نقرة المستخدم",
          en: "The user's tap",
        },
        detail: {
          ar: "ينقر المستخدم الأيقونة فيطلب النظام تشغيل عملية التطبيق. زمن الإقلاع البارد يقاس من هنا، وكل عمل ثقيل قبل أول شاشة يؤخر الإحساس بالسرعة.",
          en: "The user taps the icon and the system starts the app process. Cold-launch time is measured from here; heavy work before the first screen delays perceived speed.",
        },
        examples: ["Cold Launch", "Process"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "نقطة الدخول (@main)",
          en: "Entry Point (@main)",
        },
        role: {
          ar: "بداية الكود",
          en: "Where code begins",
        },
        detail: {
          ar: "يستدعي النظام بنية التطبيق المعلّمة بـ@main. هنا تهيئة خفيفة فقط؛ تحميل الشبكة والملفات الثقيلة يؤجل لبعد أول شاشة.",
          en: "The system calls the app struct marked @main. Keep initialization light here; network and heavy file loading wait until after the first screen.",
        },
        examples: ["@main", "App"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "المشهد (Scene)",
          en: "Scene",
        },
        role: {
          ar: "وحدة العرض",
          en: "The display unit",
        },
        detail: {
          ar: "يعيد body مشهد WindowGroup. النظام يدير دورة حياة المشهد: نشط، غير نشط، في الخلفية، ولكل حالة سلوك متوقع.",
          en: "The body returns a WindowGroup scene. The system manages the scene lifecycle—active, inactive, background—with expected behavior per state.",
        },
        examples: ["WindowGroup", "ScenePhase"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "العرض الجذري (Root View)",
          en: "Root View",
        },
        role: {
          ar: "أول وصف واجهة",
          en: "First interface description",
        },
        detail: {
          ar: "يُنشأ ContentView ويقرأ body لبناء وصف الواجهة. العروض بنى خفيفة رخيصة الإنشاء؛ الحالة المحفوظة بـ@State تعيش خارجها عند النظام.",
          en: "ContentView is created and its body read to build the interface description. Views are lightweight structs, cheap to create; @State storage lives outside them with the system.",
        },
        examples: ["ContentView", "body"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرسم والتفاعل (Render & Interact)",
          en: "Render & Interact",
        },
        role: {
          ar: "شاشة حية",
          en: "A living screen",
        },
        detail: {
          ar: "يرسم النظام الوصف على الشاشة ويبدأ استقبال اللمس. كل تغير حالة لاحق يعيد قراءة body للعروض المتأثرة فقط ويحدّث الفرق.",
          en: "The system renders the description and starts receiving touches. Each later state change re-reads body for affected views only and updates the difference.",
        },
        examples: ["Render", "Touch"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أيقونة التطبيق (App Icon)",
          en: "1 · App Icon",
        },
        body: {
          ar: "ينقر المستخدم الأيقونة فيبدأ النظام عملية التطبيق.",
          en: "The user taps the icon and the system starts the app process.",
        },
        nodeIndex: 0,
        payload: "Tap →",
      },
      {
        title: {
          ar: "2 · نقطة الدخول (@main)",
          en: "2 · Entry Point (@main)",
        },
        body: {
          ar: "يصل التنفيذ إلى @main، بداية كودك أنت.",
          en: "Execution reaches @main, the start of your code.",
        },
        nodeIndex: 1,
        payload: "@main →",
      },
      {
        title: {
          ar: "3 · المشهد (Scene)",
          en: "3 · Scene",
        },
        body: {
          ar: "يبني النظام المشهد الذي سيحتوي النوافذ.",
          en: "The system builds the scene that will hold windows.",
        },
        nodeIndex: 2,
        payload: "Scene →",
      },
      {
        title: {
          ar: "4 · العرض الجذري (Root View)",
          en: "4 · Root View",
        },
        body: {
          ar: "يقرأ النظام body العرض الجذري لبناء الوصف.",
          en: "The system reads the root view's body to build the description.",
        },
        nodeIndex: 3,
        payload: "body →",
      },
      {
        title: {
          ar: "5 · الرسم والتفاعل (Render & Interact)",
          en: "5 · Render & Interact",
        },
        body: {
          ar: "تظهر الشاشة حية، والتفاعل يغيّر الحالة فيعيد الرسم.",
          en: "The screen appears alive; interaction changes state and redraws.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/swift-variables-types-optionals": {
    title: {
      ar: "محاكاة: رحلة قيمة اختيارية (Optional Value Simulation)",
      en: "Simulation: an optional value's journey",
    },
    intro: {
      ar: "تتبّع قيمة قد تغيب من مصدرها حتى الشاشة: كل محطة قرار، وانقر أي محطة لترى أداة الفك المناسبة وخطأها الشائع.",
      en: "Follow a possibly-absent value from its source to the screen: each station is a decision; click any station for the right unwrapping tool and its common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المصدر (Source)",
          en: "Source",
        },
        role: {
          ar: "قد توجد أو تغيب",
          en: "May exist or be absent",
        },
        detail: {
          ar: "بحث أو شبكة أو إدخال مستخدم: الغياب احتمال حقيقي يعلنه النوع الاختياري بدل إخفائه بقيمة سحرية.",
          en: "A lookup, network, or user input: absence is a real possibility the optional type declares instead of hiding behind a magic value.",
        },
        examples: ["Dictionary", "API", "Input"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الفحص (Check)",
          en: "Check",
        },
        role: {
          ar: "هل توجد قيمة؟",
          en: "Is there a value?",
        },
        detail: {
          ar: "if let يفرع بحسب الوجود، وguard let يخرج مبكرًا عند الغياب. اختيار الأداة بحسب شكل الكود بعد الفحص.",
          en: "if let branches on presence; guard let exits early on absence. Choose by the shape of the code after the check.",
        },
        examples: ["if let", "guard let"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "القيمة المفكوكة (Unwrapped)",
          en: "Unwrapped",
        },
        role: {
          ar: "قيمة عادية آمنة",
          en: "A safe plain value",
        },
        detail: {
          ar: "داخل الفرع تصبح القيمة نوعًا عاديًا يستخدم بحرية؛ المترجم يعرف أنها موجودة هنا يقينًا.",
          en: "Inside the branch the value becomes a plain type used freely; the compiler knows it certainly exists here.",
        },
        examples: ["String", "Int"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "البديل (Fallback)",
          en: "Fallback",
        },
        role: {
          ar: "خطة الغياب",
          en: "The absence plan",
        },
        detail: {
          ar: "عند الغياب: قيمة افتراضية بـ?? أو رسالة واضحة أو إخفاء عنصر. الغياب حالة واجهة مصممة لا فراغ صامت.",
          en: "On absence: a ?? default, a clear message, or hiding an element. Absence is a designed interface state, not silent blankness.",
        },
        examples: ["??", "Empty State"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الشاشة (Screen)",
          en: "Screen",
        },
        role: {
          ar: "لا انهيار",
          en: "No crash",
        },
        detail: {
          ar: "تصل الشاشة قيمة مضمونة في الحالتين، فيختفي انهيار المرجع الفارغ من فئة أخطائك نهائيًا.",
          en: "The screen receives a guaranteed value in both cases, and the null-reference crash leaves your error classes for good.",
        },
        examples: ["UI", "Safe"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المصدر (Source)",
          en: "1 · Source",
        },
        body: {
          ar: "تولد القيمة اختيارية: موجودة أو nil.",
          en: "The value is born optional: present or nil.",
        },
        nodeIndex: 0,
        payload: "String? →",
      },
      {
        title: {
          ar: "2 · الفحص (Check)",
          en: "2 · Check",
        },
        body: {
          ar: "يُفحص الوجود قبل أي استخدام.",
          en: "Presence is checked before any use.",
        },
        nodeIndex: 1,
        payload: "Check →",
      },
      {
        title: {
          ar: "3 · القيمة المفكوكة (Unwrapped)",
          en: "3 · Unwrapped",
        },
        body: {
          ar: "تعمل بالقيمة المفكوكة بأمان كامل.",
          en: "You work with the unwrapped value in full safety.",
        },
        nodeIndex: 2,
        payload: "Value ✓",
      },
      {
        title: {
          ar: "4 · البديل (Fallback)",
          en: "4 · Fallback",
        },
        body: {
          ar: "يعالج الغياب ببديل مقصود ومقروء.",
          en: "Absence is handled with a deliberate, readable fallback.",
        },
        nodeIndex: 3,
        payload: "Fallback →",
      },
      {
        title: {
          ar: "5 · الشاشة (Screen)",
          en: "5 · Screen",
        },
        body: {
          ar: "تعرض الشاشة نتيجة آمنة في وجود القيمة وغيابها.",
          en: "The screen renders safely whether the value exists or not.",
        },
        nodeIndex: 4,
        payload: "Render ✓",
      },
    ],
  },
  "ios-swift/swift-collections-control-flow": {
    title: {
      ar: "محاكاة: رحلة قائمة مهام (Task List Simulation)",
      en: "Simulation: a task list's journey",
    },
    intro: {
      ar: "تتبّع قائمة مهام من الإنشاء حتى العرض والفرز والتصفية: كل محطة عملية مجموعة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a task list from creation through display, sorting, and filtering: each station is a collection operation; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الإنشاء (Create)",
          en: "Create",
        },
        role: {
          ar: "مصفوفة مرتبة",
          en: "An ordered array",
        },
        detail: {
          ar: "تنشأ المصفوفة بعناصر من نوع واحد وترتيب إدخال محفوظ. النوع الصريح يمنع خلط نصوص وأعداد في قائمة واحدة.",
          en: "The array is created with elements of one type and preserved insertion order. The explicit type prevents mixing text and numbers in one list.",
        },
        examples: ["[String]", "[Task]"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الإضافة والحذف (Mutate)",
          en: "Mutate",
        },
        role: {
          ar: "نمو منضبط",
          en: "Disciplined growth",
        },
        detail: {
          ar: "append تضيف في النهاية وremove(at:) تحذف بمؤشر مفحوص. التعديل أثناء التكرار على المجموعة نفسها يربك؛ ابنِ قائمة جديدة بـfilter عند الحاجة.",
          en: "append adds at the end and remove(at:) deletes at a checked index. Mutating during iteration over the same collection confuses; build a new list with filter when needed.",
        },
        examples: ["append", "remove(at:)"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التكرار (Iterate)",
          en: "Iterate",
        },
        role: {
          ar: "مرور بلا مؤشرات",
          en: "Index-free traversal",
        },
        detail: {
          ar: "for-in تمر على كل عنصر مباشرة فلا حدود تنهار. enumerated() عند حاجة المؤشر للعرض فقط لا للوصول.",
          en: "for-in walks each element directly so no bounds can crash. enumerated() serves when the index is needed for display, not access.",
        },
        examples: ["for-in", "enumerated()"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "التحويل والتصفية (Transform)",
          en: "Transform",
        },
        role: {
          ar: "قوائم جديدة",
          en: "New lists",
        },
        detail: {
          ar: "map تحوّل كل عنصر وfilter تختار المطابق وsorted تفرز نسخة. الأصل لا يتغير فتسهل المقارنة والتراجع.",
          en: "map transforms each element, filter selects matches, and sorted sorts a copy. The original is unchanged, easing comparison and undo.",
        },
        examples: ["map", "filter", "sorted"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض (Display)",
          en: "Display",
        },
        role: {
          ar: "قائمة على الشاشة",
          en: "A list on screen",
        },
        detail: {
          ar: "تصل القائمة إلى SwiftUI List لاحقًا بمعرّفات ثابتة لكل عنصر. هوية ثابتة تعني تحديثات ورسومًا متحركة صحيحة.",
          en: "The list later reaches SwiftUI List with stable identifiers per element. Stable identity means correct updates and animations.",
        },
        examples: ["List", "Identifiable"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الإنشاء (Create)",
          en: "1 · Create",
        },
        body: {
          ar: "تولد القائمة مرتبة بنوع عناصر واحد.",
          en: "The list is born ordered with one element type.",
        },
        nodeIndex: 0,
        payload: "Array →",
      },
      {
        title: {
          ar: "2 · الإضافة والحذف (Mutate)",
          en: "2 · Mutate",
        },
        body: {
          ar: "تنمو القائمة وتتقلص بعمليات صريحة.",
          en: "The list grows and shrinks through explicit operations.",
        },
        nodeIndex: 1,
        payload: "Mutate →",
      },
      {
        title: {
          ar: "3 · التكرار (Iterate)",
          en: "3 · Iterate",
        },
        body: {
          ar: "تمر الحلقة على العناصر واحدًا واحدًا بأمان.",
          en: "The loop walks elements one by one safely.",
        },
        nodeIndex: 2,
        payload: "Loop →",
      },
      {
        title: {
          ar: "4 · التحويل والتصفية (Transform)",
          en: "4 · Transform",
        },
        body: {
          ar: "تشتق قوائم جديدة دون لمس الأصل.",
          en: "New lists are derived without touching the original.",
        },
        nodeIndex: 3,
        payload: "Transform →",
      },
      {
        title: {
          ar: "5 · العرض (Display)",
          en: "5 · Display",
        },
        body: {
          ar: "تعرض القائمة بهويات ثابتة لكل عنصر.",
          en: "The list renders with stable identity per element.",
        },
        nodeIndex: 4,
        payload: "Render ✓",
      },
    ],
  },
  "ios-swift/swift-functions-closures": {
    title: {
      ar: "محاكاة: خط معالجة درجات (Score Pipeline Simulation)",
      en: "Simulation: a score pipeline",
    },
    intro: {
      ar: "تتبّع درجات خام عبر تصفية وفرز وتحويل وتجميع: كل محطة عملية مجموعة، وانقر أي محطة لترى عقدها وخطأها الشائع.",
      en: "Follow raw scores through filtering, sorting, transforming, and aggregating: each station is a collection operation; click any station for its contract and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "البيانات الخام (Raw Data)",
          en: "Raw Data",
        },
        role: {
          ar: "قائمة أصلية",
          en: "The original list",
        },
        detail: {
          ar: "درجات بأسماء في مصفوفة ثابتة. الخط كله يشتق قوائم جديدة فتبقى الخام مرجعًا للمقارنة والتراجع.",
          en: "Scores with names in a constant array. The whole pipeline derives new lists, keeping the raw data as reference for comparison and undo.",
        },
        examples: ["[Score]", "let"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "التصفية (Filter)",
          en: "Filter",
        },
        role: {
          ar: "إبقاء المطابق",
          en: "Keep matches",
        },
        detail: {
          ar: "filter تبقي الناجحين بشرط إغلاق. الشرط دالة صغيرة تعيد Bool لكل عنصر، وخطأها الشائع قلب المقارنة.",
          en: "filter keeps the passing via a closure condition. The condition is a small function returning Bool per element; its common mistake is an inverted comparison.",
        },
        examples: ["filter", "Bool"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الفرز (Sort)",
          en: "Sort",
        },
        role: {
          ar: "ترتيب بمعيار",
          en: "Order by criterion",
        },
        detail: {
          ar: "sorted(by:) تقارن عنصرين بإغلاقك وتعيد نسخة مرتبة. معيار غير متسق يعطي ترتيبًا غير مستقر يصعب تتبعه.",
          en: "sorted(by:) compares two elements with your closure and returns an ordered copy. An inconsistent criterion yields unstable order that is hard to trace.",
        },
        examples: ["sorted(by:)", "<"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "التحويل (Map)",
          en: "Map",
        },
        role: {
          ar: "شكل جديد",
          en: "A new shape",
        },
        detail: {
          ar: "map تحوّل كل عنصر إلى اسم فقط. العدد نفسه والشكل أبسط، جاهز للعرض دون حمل بيانات زائدة.",
          en: "map transforms each element into just a name. Same count, simpler shape, ready for display without carrying extra data.",
        },
        examples: ["map", "compactMap"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض أو التجميع (Present)",
          en: "Present",
        },
        role: {
          ar: "نتيجة نهائية",
          en: "Final result",
        },
        detail: {
          ar: "تصل الأسماء المرتبة إلى القائمة، أو يجمع reduce الدرجات متوسطًا. نتيجة مشتقة قابلة لإعادة الحساب عند تغير الخام.",
          en: "Ordered names reach the list, or reduce aggregates scores into an average. A derived result, recomputed when the raw data changes.",
        },
        examples: ["List", "reduce"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البيانات الخام (Raw Data)",
          en: "1 · Raw Data",
        },
        body: {
          ar: "تبدأ المعالجة من قائمة خام لا تتغير.",
          en: "Processing starts from a raw list that never changes.",
        },
        nodeIndex: 0,
        payload: "Raw →",
      },
      {
        title: {
          ar: "2 · التصفية (Filter)",
          en: "2 · Filter",
        },
        body: {
          ar: "تسقط الدرجات الراسبة ويبقى الناجحون.",
          en: "Failing scores drop out; the passing remain.",
        },
        nodeIndex: 1,
        payload: "Filter →",
      },
      {
        title: {
          ar: "3 · الفرز (Sort)",
          en: "3 · Sort",
        },
        body: {
          ar: "ترتب النسخة من الأعلى إلى الأدنى.",
          en: "The copy is ordered highest to lowest.",
        },
        nodeIndex: 2,
        payload: "Sort →",
      },
      {
        title: {
          ar: "4 · التحويل (Map)",
          en: "4 · Map",
        },
        body: {
          ar: "تتحول العناصر الغنية إلى أسماء عرض.",
          en: "Rich elements become display names.",
        },
        nodeIndex: 3,
        payload: "Map →",
      },
      {
        title: {
          ar: "5 · العرض أو التجميع (Present)",
          en: "5 · Present",
        },
        body: {
          ar: "تعرض النتيجة المشتقة أو تجمع رقمًا واحدًا.",
          en: "The derived result displays, or aggregates into one number.",
        },
        nodeIndex: 4,
        payload: "Result ✓",
      },
    ],
  },
  "ios-swift/swift-structs-classes-enums-protocols": {
    title: {
      ar: "محاكاة: رحلة نموذج بيانات (Data Model Simulation)",
      en: "Simulation: a data model's journey",
    },
    intro: {
      ar: "تتبّع نموذج مهمة من تعريفه حتى عرضه في قائمة: كل محطة قرار نمذجة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a task model from definition to list display: each station is a modeling decision; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التعريف (Define)",
          en: "Define",
        },
        role: {
          ar: "بنية بخصائص",
          en: "A struct with properties",
        },
        detail: {
          ar: "تعرّف البنية خصائص ثابتة ومتغيرة ومهيئًا عضويًا. ثوابت أكثر تعني نموذجًا لا يتغير من وراء ظهرك.",
          en: "The struct defines constant and variable properties with a memberwise initializer. More constants mean a model that never changes behind your back.",
        },
        examples: ["struct", "let/var"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الاشتقاق (Derive)",
          en: "Derive",
        },
        role: {
          ar: "خصائص محسوبة",
          en: "Computed properties",
        },
        detail: {
          ar: "التسمية والسعر النهائي يشتقان من البيانات فلا يتقادمان. تخزين المشتق يخلق مصدرين للحقيقة يتعارضان يومًا.",
          en: "Label and final price derive from data so they never go stale. Storing derived values creates two sources of truth that eventually conflict.",
        },
        examples: ["computed", "label"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "تعداد متنافٍ",
          en: "A mutually exclusive enum",
        },
        detail: {
          ar: "حالة التحميل أو الطلب تعداد واحد. المزيج المستحيل لا يمثل، والواجهة تعالج كل حالة بـswitch شامل.",
          en: "Loading or order state is one enum. Impossible mixtures cannot be represented, and the interface handles each case with exhaustive switch.",
        },
        examples: ["enum", "switch"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الهوية (Identity)",
          en: "Identity",
        },
        role: {
          ar: "معرّف ثابت",
          en: "A stable identifier",
        },
        detail: {
          ar: "Identifiable بمعرّف مخزن ثابت يمنح كل عنصر هوية عبر إعادة الرسم. هوية ثابتة تعني تحديثًا ورسومًا صحيحة.",
          en: "Identifiable with a stored stable id gives each element identity across redraws. Stable identity means correct updates and animations.",
        },
        examples: ["Identifiable", "UUID"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض (Display)",
          en: "Display",
        },
        role: {
          ar: "قائمة SwiftUI",
          en: "A SwiftUI list",
        },
        detail: {
          ar: "تصل النماذج إلى List فتعرض صفًا لكل عنصر بهويته. تعديل نموذج يعيد رسم صفه وحده لا القائمة كلها.",
          en: "Models reach List, rendering a row per element by identity. Mutating one model redraws its row alone, not the whole list.",
        },
        examples: ["List", "ForEach"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التعريف (Define)",
          en: "1 · Define",
        },
        body: {
          ar: "يولد النموذج بخصائص صريحة الأنواع.",
          en: "The model is born with explicitly typed properties.",
        },
        nodeIndex: 0,
        payload: "Model →",
      },
      {
        title: {
          ar: "2 · الاشتقاق (Derive)",
          en: "2 · Derive",
        },
        body: {
          ar: "تشتق القيم العرضية من البيانات الأساسية.",
          en: "Display values derive from the core data.",
        },
        nodeIndex: 1,
        payload: "Derive →",
      },
      {
        title: {
          ar: "3 · الحالة (State)",
          en: "3 · State",
        },
        body: {
          ar: "تتحدد الحالة بقيمة تعداد واحدة لا أعلام متعددة.",
          en: "State is one enum value, not multiple flags.",
        },
        nodeIndex: 2,
        payload: "State →",
      },
      {
        title: {
          ar: "4 · الهوية (Identity)",
          en: "4 · Identity",
        },
        body: {
          ar: "يثبت معرّف العنصر طوال حياته في القائمة.",
          en: "The element's identifier stays fixed throughout its list life.",
        },
        nodeIndex: 3,
        payload: "ID →",
      },
      {
        title: {
          ar: "5 · العرض (Display)",
          en: "5 · Display",
        },
        body: {
          ar: "تعرض النماذج صفوفًا بهويات ثابتة.",
          en: "Models render as rows with stable identities.",
        },
        nodeIndex: 4,
        payload: "Render ✓",
      },
    ],
  },
  "ios-swift/swiftui-views-layout-modifiers": {
    title: {
      ar: "محاكاة: رحلة تخطيط بطاقة (Card Layout Simulation)",
      en: "Simulation: a card layout journey",
    },
    intro: {
      ar: "تتبّع بطاقة من اقتراح الحجم حتى الرسم: كل محطة خطوة تخطيط، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a card from size proposal to rendering: each station is a layout step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الاقتراح (Propose)",
          en: "Propose",
        },
        role: {
          ar: "الأب يقترح حجمًا",
          en: "The parent proposes a size",
        },
        detail: {
          ar: "تقترح الحاوية على البطاقة عرض الشاشة المتاح. الاقتراح ليس أمرًا؛ البطاقة تختار ضمنه بحسب محتواها وحشوتها.",
          en: "The container proposes the available screen width to the card. A proposal is not a command; the card chooses within it by its content and padding.",
        },
        examples: ["Proposal", "Safe Area"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الاختيار (Choose)",
          en: "Choose",
        },
        role: {
          ar: "الابن يختار حجمه",
          en: "The child chooses its size",
        },
        detail: {
          ar: "النص يختار حجمه الطبيعي بخطه الحالي، والرمز بحجم خطه، وSpacer يتمدد للفائض. خط أكبر يعني اختيارًا أكبر تلقائيًا.",
          en: "Text chooses its natural size at its current font, the symbol at its font size, and Spacer expands into surplus. Larger text means a larger choice automatically.",
        },
        examples: ["Natural Size", "Dynamic Type"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "المعدِّلات (Modifiers)",
          en: "Modifiers",
        },
        role: {
          ar: "طبقات حول المحتوى",
          en: "Layers around content",
        },
        detail: {
          ar: "الحشوة توسع ثم الخلفية تلون الموسع ثم القص يستدير. كل معدِّل عرض جديد يلف سابقه بترتيب الكتابة.",
          en: "Padding expands, then background colors the expanded area, then clipping rounds it. Each modifier is a new view wrapping the previous in written order.",
        },
        examples: ["padding", "background", "clipShape"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الوضع (Place)",
          en: "Place",
        },
        role: {
          ar: "الأب يضع الأبناء",
          en: "The parent places children",
        },
        detail: {
          ar: "تضع الحاويات أبناءها بمحاذاة ومسافات معلنة. محاذاة بداية تحترم اتجاه اللغة فتنعكس البطاقة عربيًا بلا كود إضافي.",
          en: "Containers place children with declared alignment and spacing. Leading alignment respects language direction, so the card mirrors in Arabic with no extra code.",
        },
        examples: ["Alignment", "Spacing"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرسم (Render)",
          en: "Render",
        },
        role: {
          ar: "بطاقة على الشاشة",
          en: "A card on screen",
        },
        detail: {
          ar: "يرسم النظام النتيجة ويعيد التخطيط عند تغير الحجم أو الخط أو الاتجاه. تخطيط مرن يعني إعادة حساب لا كسرًا.",
          en: "The system renders the result and re-lays out when size, font, or direction changes. Flexible layout means recomputation, not breakage.",
        },
        examples: ["Render", "Relayout"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاقتراح (Propose)",
          en: "1 · Propose",
        },
        body: {
          ar: "يقترح الأب الحجم المتاح على البطاقة.",
          en: "The parent proposes the available size to the card.",
        },
        nodeIndex: 0,
        payload: "Propose →",
      },
      {
        title: {
          ar: "2 · الاختيار (Choose)",
          en: "2 · Choose",
        },
        body: {
          ar: "يختار كل ابن حجمه ضمن الاقتراح.",
          en: "Each child chooses its size within the proposal.",
        },
        nodeIndex: 1,
        payload: "Choose →",
      },
      {
        title: {
          ar: "3 · المعدِّلات (Modifiers)",
          en: "3 · Modifiers",
        },
        body: {
          ar: "تلف المعدِّلات المحتوى طبقة فوق طبقة.",
          en: "Modifiers wrap the content layer over layer.",
        },
        nodeIndex: 2,
        payload: "Wrap →",
      },
      {
        title: {
          ar: "4 · الوضع (Place)",
          en: "4 · Place",
        },
        body: {
          ar: "توضع العناصر في مواضعها بمحاذاة دلالية.",
          en: "Elements are placed with semantic alignment.",
        },
        nodeIndex: 3,
        payload: "Place →",
      },
      {
        title: {
          ar: "5 · الرسم (Render)",
          en: "5 · Render",
        },
        body: {
          ar: "ترسم البطاقة وتتكيف مع كل تغير حجم واتجاه.",
          en: "The card renders and adapts to every size and direction change.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/swiftui-state-binding-observable": {
    title: {
      ar: "محاكاة: رحلة تغير حالة (State Change Simulation)",
      en: "Simulation: a state change journey",
    },
    intro: {
      ar: "تتبّع نقرة زر تضيف عنصرًا لسلة مشتركة حتى تحديث شارتين: كل محطة خطوة تدفق بيانات، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a button tap adding an item to a shared cart until two badges update: each station is a data-flow step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحدث (Event)",
          en: "Event",
        },
        role: {
          ar: "نقرة مستخدم",
          en: "A user tap",
        },
        detail: {
          ar: "ينقر المستخدم زر إضافة فينفذ إغلاق الفعل. الحدث لا يرسم شيئًا؛ يطلب تغيير حالة فقط.",
          en: "The user taps Add and the action closure runs. The event draws nothing; it only requests a state change.",
        },
        examples: ["Button", "Tap"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "تغيير المصدر (Mutate Source)",
          en: "Mutate Source",
        },
        role: {
          ar: "النموذج المشترك يتغير",
          en: "The shared model changes",
        },
        detail: {
          ar: "تضيف طريقة النموذج عنصرًا لقائمته. التعديل مر بالمصدر الواحد لا بنسخ شاشات، فكل قارئ سيراه.",
          en: "The model's method appends an item to its list. The edit went through the single source, not screen copies, so every reader will see it.",
        },
        examples: ["@Observable", "append"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الإشعار الدقيق (Precise Notify)",
          en: "Precise Notify",
        },
        role: {
          ar: "قراء الخاصية فقط",
          en: "Only the property's readers",
        },
        detail: {
          ar: "تتبع @Observable يعرف من قرأ العناصر أو العدد فيشعرهم وحدهم. عروض لم تقرأها لا يعاد رسمها عبثًا.",
          en: "@Observable tracking knows who read items or count and notifies only them. Views that never read them are not redrawn wastefully.",
        },
        examples: ["Tracking", "Readers"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "إعادة الوصف (Re-describe)",
          en: "Re-describe",
        },
        role: {
          ar: "body يقرأ من جديد",
          en: "body reads again",
        },
        detail: {
          ar: "تعيد العروض المشعرة قراءة body بالقيم الجديدة فتنتج وصفًا محدثًا. العروض بنى رخيصة؛ الحالة تعيش عند النظام والنموذج.",
          en: "Notified views re-read body with new values, producing an updated description. Views are cheap structs; state lives with the system and model.",
        },
        examples: ["body", "Diff"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "التحديث البصري (Visual Update)",
          en: "Visual Update",
        },
        role: {
          ar: "شارتان تتزامنان",
          en: "Two badges synchronize",
        },
        detail: {
          ar: "يحدّث النظام الفرق البصري فقط: عدد الشارة في شاشتين معًا. تزامن تلقائي لأنه مصدر واحد لا رسائل متبادلة.",
          en: "The system updates only the visual difference: badge counts on two screens together. Automatic synchronization because one source, not exchanged messages.",
        },
        examples: ["Render", "Sync"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحدث (Event)",
          en: "1 · Event",
        },
        body: {
          ar: "تبدأ الرحلة بحدث لا برسم مباشر.",
          en: "The journey starts with an event, not direct drawing.",
        },
        nodeIndex: 0,
        payload: "Tap →",
      },
      {
        title: {
          ar: "2 · تغيير المصدر (Mutate Source)",
          en: "2 · Mutate Source",
        },
        body: {
          ar: "يتغير مصدر الحقيقة الواحد مرة واحدة.",
          en: "The single source of truth changes once.",
        },
        nodeIndex: 1,
        payload: "Mutate →",
      },
      {
        title: {
          ar: "3 · الإشعار الدقيق (Precise Notify)",
          en: "3 · Precise Notify",
        },
        body: {
          ar: "يشعر النظام قراء الخاصية المتغيرة فقط.",
          en: "The system notifies only readers of the changed property.",
        },
        nodeIndex: 2,
        payload: "Notify →",
      },
      {
        title: {
          ar: "4 · إعادة الوصف (Re-describe)",
          en: "4 · Re-describe",
        },
        body: {
          ar: "يوصف الشكل الجديد من الحالة الجديدة.",
          en: "The new shape is described from the new state.",
        },
        nodeIndex: 3,
        payload: "Describe →",
      },
      {
        title: {
          ar: "5 · التحديث البصري (Visual Update)",
          en: "5 · Visual Update",
        },
        body: {
          ar: "تتحدث الشاشتان معًا من مصدر واحد.",
          en: "Both screens update together from one source.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/swiftui-lists-navigation-forms": {
    title: {
      ar: "محاكاة: رحلة إضافة مهمة (Add Task Simulation)",
      en: "Simulation: an add-task journey",
    },
    intro: {
      ar: "تتبّع إضافة مهمة من زر الإضافة حتى ظهورها في القائمة: كل محطة خطوة شاشة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow adding a task from the add button to its appearance in the list: each station is a screen step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "زر الإضافة (Add Button)",
          en: "Add Button",
        },
        role: {
          ar: "يفتح ورقة",
          en: "Opens a sheet",
        },
        detail: {
          ar: "زر في شريط الأدوات يقلب حالة عرض واحدة فتظهر ورقة الإضافة. حالة عرض واحدة تمنع أوراقًا متعارضة.",
          en: "A toolbar button flips one presentation state and the add sheet appears. One presentation state prevents conflicting sheets.",
        },
        examples: ["Toolbar", "Sheet"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "النموذج (Form)",
          en: "Form",
        },
        role: {
          ar: "إدخال وتحقق",
          en: "Entry and validation",
        },
        detail: {
          ar: "حقول Form بحالة محلية للورقة وتحقق حي: حفظ معطل وسبب مكتوب حتى يمتلئ العنوان. الإلغاء يفقد المسودة قصدًا.",
          en: "Form fields with sheet-local state and live validation: save disabled with a written reason until the title fills. Cancel discards the draft deliberately.",
        },
        examples: ["TextField", "Validation"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الحفظ (Save)",
          en: "Save",
        },
        role: {
          ar: "كتابة في المصدر",
          en: "Writing to the source",
        },
        detail: {
          ar: "الحفظ يضيف نموذجًا بمعرّف ثابت إلى مصدر الحقيقة الواحد ثم يغلق الورقة. ترتيب الإغلاق بعد نجاح الكتابة لا قبلها.",
          en: "Save appends a model with a stable id to the single source of truth, then dismisses the sheet. Dismissal after successful writing, not before.",
        },
        examples: ["Append", "Dismiss"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "القائمة تتحدث (List Updates)",
          en: "List Updates",
        },
        role: {
          ar: "صف جديد بهوية",
          en: "A new row with identity",
        },
        detail: {
          ar: "ترى القائمة العنصر الجديد بهويته الثابتة فتدرج صفًا برسوم متحركة صحيحة. هوية متغيرة كانت ستقفز بالصفوف.",
          en: "The list sees the new element by stable identity and inserts a row with correct animation. Changing identity would make rows jump.",
        },
        examples: ["List", "Identifiable"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "التفاصيل (Details)",
          en: "Details",
        },
        role: {
          ar: "تنقل قيمي",
          en: "Value navigation",
        },
        detail: {
          ar: "نقر الصف يدفع قيمته في مسار التنقل فتبني الوجهة شاشة تفاصيله. المسار نفسه يفتح من إشعار لاحقًا.",
          en: "Tapping the row pushes its value onto the navigation path and the destination builds its detail screen. The same path later opens from a notification.",
        },
        examples: ["NavigationStack", "Path"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · زر الإضافة (Add Button)",
          en: "1 · Add Button",
        },
        body: {
          ar: "يفتح الزر ورقة إضافة بحالة عرض واحدة.",
          en: "The button opens an add sheet via one presentation state.",
        },
        nodeIndex: 0,
        payload: "Tap + →",
      },
      {
        title: {
          ar: "2 · النموذج (Form)",
          en: "2 · Form",
        },
        body: {
          ar: "يدخل المستخدم ويتحقق النموذج لحظيًا.",
          en: "The user types and the form validates instantly.",
        },
        nodeIndex: 1,
        payload: "Type →",
      },
      {
        title: {
          ar: "3 · الحفظ (Save)",
          en: "3 · Save",
        },
        body: {
          ar: "يكتب الحفظ في المصدر ثم تغلق الورقة.",
          en: "Save writes to the source, then the sheet dismisses.",
        },
        nodeIndex: 2,
        payload: "Save ✓",
      },
      {
        title: {
          ar: "4 · القائمة تتحدث (List Updates)",
          en: "4 · List Updates",
        },
        body: {
          ar: "يظهر صف جديد في القائمة بهوية ثابتة.",
          en: "A new row appears in the list with stable identity.",
        },
        nodeIndex: 3,
        payload: "Insert →",
      },
      {
        title: {
          ar: "5 · التفاصيل (Details)",
          en: "5 · Details",
        },
        body: {
          ar: "يتنقل المستخدم لتفاصيل المهمة الجديدة.",
          en: "The user navigates to the new task's details.",
        },
        nodeIndex: 4,
        payload: "Push ✓",
      },
    ],
  },
  "ios-swift/swiftui-architecture-mvvm-dependencies": {
    title: {
      ar: "محاكاة: رحلة طلب شاشة عبر الطبقات (Screen Request Simulation)",
      en: "Simulation: a screen request across layers",
    },
    intro: {
      ar: "تتبّع فتح شاشة مهام من الحدث حتى الرسم عبر الطبقات: كل محطة مسؤولية، وانقر أي محطة لترى حدها وخطأها الشائع.",
      en: "Follow opening a task screen from event to rendering across layers: each station is a responsibility; click any station for its boundary and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "العرض (View)",
          en: "View",
        },
        role: {
          ar: "يصف ويرسل حدثًا",
          en: "Describes and sends an event",
        },
        detail: {
          ar: "يظهر العرض فيرسل نية تحميل لنموذج عرضه. العرض لا يعرف شبكة ولا حفظًا؛ يعرف وصفًا وأحداثًا فقط.",
          en: "The view appears and sends a load intent to its view model. The view knows no network or storage—only description and events.",
        },
        examples: ["body", "Event"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "نموذج العرض (ViewModel)",
          en: "ViewModel",
        },
        role: {
          ar: "حالة وفعل تنسيق",
          en: "State and coordinating action",
        },
        detail: {
          ar: "يضع نموذج العرض حالة تحميل ويستدعي خدمته المحقونة. أفعاله أسماء مجال تختبر دون واجهة.",
          en: "The view model sets loading state and calls its injected service. Its actions are domain names testable without interface.",
        },
        examples: ["@Observable", "load()"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الخدمة (Service)",
          en: "Service",
        },
        role: {
          ar: "عمل خارجي خلف بروتوكول",
          en: "External work behind a protocol",
        },
        detail: {
          ar: "تنفذ الخدمة الجلب الحقيقي أو بديل الذاكرة بحسب الحقن. نموذج العرض يعتمد القدرة لا التنفيذ.",
          en: "The service performs the real fetch or the memory double depending on injection. The view model depends on capability, not implementation.",
        },
        examples: ["Protocol", "Injection"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "النتيجة والحالة (Result State)",
          en: "Result State",
        },
        role: {
          ar: "محتوى أو خطأ",
          en: "Content or error",
        },
        detail: {
          ar: "تعود النتيجة فيضع نموذج العرض حالة محتوى أو خطأ برسالة. حالة واحدة تعدادية لا أعلام متعارضة.",
          en: "The result returns and the view model sets content or error state with a message. One enum state, no conflicting flags.",
        },
        examples: ["Enum State", "Result"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرسم (Render)",
          en: "Render",
        },
        role: {
          ar: "وجه الحالة",
          en: "The state's face",
        },
        detail: {
          ar: "يقرأ العرض الحالة الجديدة فيرسم قائمة أو رسالة خطأ وزر إعادة. إعادة الرسم لقراء الحالة فقط.",
          en: "The view reads the new state and draws a list or an error message with retry. Redraw only for state readers.",
        },
        examples: ["Switch", "Render"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · العرض (View)",
          en: "1 · View",
        },
        body: {
          ar: "يبدأ العرض بحدث نية لا بعمل خارجي.",
          en: "The view starts with an intent event, not external work.",
        },
        nodeIndex: 0,
        payload: "Appear →",
      },
      {
        title: {
          ar: "2 · نموذج العرض (ViewModel)",
          en: "2 · ViewModel",
        },
        body: {
          ar: "ينسق نموذج العرض الحالة والخدمة.",
          en: "The view model coordinates state and service.",
        },
        nodeIndex: 1,
        payload: "Load →",
      },
      {
        title: {
          ar: "3 · الخدمة (Service)",
          en: "3 · Service",
        },
        body: {
          ar: "تنفذ الخدمة العمل الخارجي بمعزل عن الشاشة.",
          en: "The service does external work isolated from the screen.",
        },
        nodeIndex: 2,
        payload: "Fetch →",
      },
      {
        title: {
          ar: "4 · النتيجة والحالة (Result State)",
          en: "4 · Result State",
        },
        body: {
          ar: "تتحول النتيجة إلى حالة شاشة واحدة واضحة.",
          en: "The result becomes one clear screen state.",
        },
        nodeIndex: 3,
        payload: "State →",
      },
      {
        title: {
          ar: "5 · الرسم (Render)",
          en: "5 · Render",
        },
        body: {
          ar: "ترسم الشاشة وجه حالتها الحالي فقط.",
          en: "The screen draws only its current state's face.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/swift-concurrency-async-await-actors": {
    title: {
      ar: "محاكاة: رحلة مهمة بحث (Search Task Simulation)",
      en: "Simulation: a search task journey",
    },
    intro: {
      ar: "تتبّع بحثًا حيًا من حرف مكتوب حتى نتيجة معروضة مع إلغاء سابق: كل محطة خطوة تزامن، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow live search from a typed character to displayed results with prior cancellation: each station is a concurrency step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحرف الجديد (New Keystroke)",
          en: "New Keystroke",
        },
        role: {
          ar: "معرّف مهمة يتغير",
          en: "Task identifier changes",
        },
        detail: {
          ar: "كتابة حرف تغير معرّف .task فيلغي النظام مهمة البحث السابق تلقائيًا. عمر المهمة مربوط بمدخلها لا بذاكرة المبرمج.",
          en: "Typing changes the .task identifier, so the system cancels the previous search task automatically. Task lifetime binds to its input, not programmer memory.",
        },
        examples: [".task(id:)", "Cancel"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "التأجيل (Debounce)",
          en: "Debounce",
        },
        role: {
          ar: "انتظار قصير",
          en: "A short wait",
        },
        detail: {
          ar: "تنام المهمة 300 مللي ثانية منتظرة حروفًا أخرى دون حجز خيط. حرف جديد أثناء النوم يلغيها عند نقطة await.",
          en: "The task sleeps 300 milliseconds awaiting more characters without holding a thread. A new character during sleep cancels it at the await point.",
        },
        examples: ["Task.sleep", "await"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "فحص الإلغاء (Cancellation Check)",
          en: "Cancellation Check",
        },
        role: {
          ar: "هل ما زلت مطلوبًا؟",
          en: "Am I still wanted?",
        },
        detail: {
          ar: "بعد الاستيقاظ تفحص المهمة isCancelled قبل أي عمل أو نشر. نتيجة ملغاة لا تصل شاشة ولا تتجاوز أحدث.",
          en: "After waking, the task checks isCancelled before any work or publishing. A cancelled result reaches no screen and overtakes nothing newer.",
        },
        examples: ["isCancelled", "Guard"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الجلب (Fetch)",
          en: "Fetch",
        },
        role: {
          ar: "عمل خلفي منتظر",
          en: "Awaited background work",
        },
        detail: {
          ar: "تجلب الخدمة النتائج بعيدًا عن الخيط الرئيسي فتبقى الكتابة والتمرير سلسين. خطأ شبكة يتحول حالة خطأ لا انهيارًا.",
          en: "The service fetches results away from the main thread, keeping typing and scrolling smooth. A network error becomes error state, not a crash.",
        },
        examples: ["Service", "Background"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "النشر على الرئيسي (Publish on Main)",
          en: "Publish on Main",
        },
        role: {
          ar: "حالة واجهة آمنة",
          en: "Safe interface state",
        },
        detail: {
          ar: "ينشر نموذج العرض @MainActor النتائج فتعيد القائمة رسمها. نشر من خلفية مباشرة كان سيعرض أعطالًا متقطعة.",
          en: "The @MainActor view model publishes results and the list redraws. Publishing directly from background would risk intermittent glitches.",
        },
        examples: ["@MainActor", "Render"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحرف الجديد (New Keystroke)",
          en: "1 · New Keystroke",
        },
        body: {
          ar: "يلغي حرف جديد مهمة البحث السابق.",
          en: "A new character cancels the previous search task.",
        },
        nodeIndex: 0,
        payload: "Key →",
      },
      {
        title: {
          ar: "2 · التأجيل (Debounce)",
          en: "2 · Debounce",
        },
        body: {
          ar: "ينتظر البحث استقرار الكتابة دون تجميد.",
          en: "Search waits for typing to settle without freezing.",
        },
        nodeIndex: 1,
        payload: "Sleep →",
      },
      {
        title: {
          ar: "3 · فحص الإلغاء (Cancellation Check)",
          en: "3 · Cancellation Check",
        },
        body: {
          ar: "تتأكد المهمة أنها ما زالت البحث الأحدث.",
          en: "The task confirms it is still the newest search.",
        },
        nodeIndex: 2,
        payload: "Check →",
      },
      {
        title: {
          ar: "4 · الجلب (Fetch)",
          en: "4 · Fetch",
        },
        body: {
          ar: "تجلب النتائج في الخلفية والواجهة حية.",
          en: "Results fetch in the background while the interface stays alive.",
        },
        nodeIndex: 3,
        payload: "Fetch →",
      },
      {
        title: {
          ar: "5 · النشر على الرئيسي (Publish on Main)",
          en: "5 · Publish on Main",
        },
        body: {
          ar: "تعرض النتائج الأحدث فقط على الشاشة.",
          en: "Only the newest results display on screen.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/ios-networking-urlsession-codable": {
    title: {
      ar: "محاكاة: رحلة طلب شبكة (Network Request Simulation)",
      en: "Simulation: a network request journey",
    },
    intro: {
      ar: "تتبّع طلب كتب من بناء العنوان حتى قائمة معروضة: كل محطة خطوة شبكة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a books request from URL building to displayed list: each station is a network step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "بناء الطلب (Build Request)",
          en: "Build Request",
        },
        role: {
          ar: "عنوان وترويسات",
          en: "URL and headers",
        },
        detail: {
          ar: "يبنى العنوان بمكونات ووسائط مرمزة ويحمل الطلب ترويسات قبول ومصادقة من مخزن آمن. لصق نصي هنا يفسد عربية ومسافات.",
          en: "The URL builds from components with encoded query items; the request carries accept and auth headers from secure storage. String concatenation here corrupts Arabic and spaces.",
        },
        examples: ["URLComponents", "Headers"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الإرسال والانتظار (Send & Await)",
          en: "Send & Await",
        },
        role: {
          ar: "شبكة بلا تجميد",
          en: "Network without freezing",
        },
        detail: {
          ar: "يرسل URLSession الطلب وتنتظر المهمة عند await دون حجز خيط. الشاشة تعرض تحميلًا وتبقى حية للمس وإلغاء.",
          en: "URLSession sends the request and the task waits at await without holding a thread. The screen shows loading and stays alive to touch and cancellation.",
        },
        examples: ["URLSession", "await"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "فحص الحالة (Status Check)",
          en: "Status Check",
        },
        role: {
          ar: "معنى الرد أولًا",
          en: "Response meaning first",
        },
        detail: {
          ar: "تفحص حالة HTTP قبل لمس الجسم: نجاح يفك ومصادقة توجه دخولًا وخادم يعرض إعادة. فك أعمى يخفي السبب الحقيقي.",
          en: "HTTP status is checked before touching the body: success decodes, authentication routes to sign-in, server offers retry. Blind decoding hides the real cause.",
        },
        examples: ["200", "401", "500"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الفك (Decode)",
          en: "Decode",
        },
        role: {
          ar: "JSON إلى نماذج",
          en: "JSON into models",
        },
        detail: {
          ar: "يفك Codable الجسم إلى نماذج صارمة الشكل بمفاتيح محولة وتواريخ مضبوطة. تغير عقد يظهر خطأ فك واضحًا لا فسادًا صامتًا.",
          en: "Codable decodes the body into strict-shaped models with converted keys and controlled dates. A contract change surfaces as a clear decoding error, not silent corruption.",
        },
        examples: ["Codable", "JSONDecoder"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض (Display)",
          en: "Display",
        },
        role: {
          ar: "قائمة أو خطأ مصنف",
          en: "List or classified error",
        },
        detail: {
          ar: "ينشر نموذج العرض محتوى أو خطأ برسالة وتصرف بحسب التصنيف. فشل مصمم بمسار خروج لا شاشة ميتة.",
          en: "The view model publishes content or an error with message and action by classification. A designed failure with an exit path, not a dead screen.",
        },
        examples: ["List", "Retry"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بناء الطلب (Build Request)",
          en: "1 · Build Request",
        },
        body: {
          ar: "يبنى طلب آمن الترميز بترويسات معلنة.",
          en: "A safely encoded request builds with declared headers.",
        },
        nodeIndex: 0,
        payload: "Request →",
      },
      {
        title: {
          ar: "2 · الإرسال والانتظار (Send & Await)",
          en: "2 · Send & Await",
        },
        body: {
          ar: "يسافر الطلب والواجهة حية أثناء الانتظار.",
          en: "The request travels while the interface stays alive during the wait.",
        },
        nodeIndex: 1,
        payload: "Send →",
      },
      {
        title: {
          ar: "3 · فحص الحالة (Status Check)",
          en: "3 · Status Check",
        },
        body: {
          ar: "تقرر الحالة معنى الجسم قبل فكه.",
          en: "Status decides the body's meaning before decoding.",
        },
        nodeIndex: 2,
        payload: "Status →",
      },
      {
        title: {
          ar: "4 · الفك (Decode)",
          en: "4 · Decode",
        },
        body: {
          ar: "يتحول JSON إلى نماذج Swift موثوقة الشكل.",
          en: "JSON becomes shape-trusted Swift models.",
        },
        nodeIndex: 3,
        payload: "Decode →",
      },
      {
        title: {
          ar: "5 · العرض (Display)",
          en: "5 · Display",
        },
        body: {
          ar: "تعرض القائمة أو خطأ مصنف بتصرف واضح.",
          en: "The list displays, or a classified error with a clear action.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/ios-persistence-swiftdata-keychain": {
    title: {
      ar: "محاكاة: رحلة حفظ مهمة (Save Task Simulation)",
      en: "Simulation: a save-task journey",
    },
    intro: {
      ar: "تتبّع مهمة من إدخالها حتى بقائها بعد إعادة فتح التطبيق: كل محطة خطوة حفظ، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a task from insertion to surviving app reopening: each station is a persistence step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الإدخال (Insert)",
          en: "Insert",
        },
        role: {
          ar: "نموذج في سياق",
          en: "A model in context",
        },
        detail: {
          ar: "يدخل نموذج مهمة في سياق SwiftData فيصبح متتبعًا للتغيرات. إدخال بلا سياق نموذج ذاكرة يموت بإغلاق الشاشة.",
          en: "A task model inserts into the SwiftData context and becomes change-tracked. Insertion without a context is a memory model dying with the screen.",
        },
        examples: ["ModelContext", "Insert"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الحفظ (Save)",
          en: "Save",
        },
        role: {
          ar: "كتابة قاعدة بيانات",
          en: "Database write",
        },
        detail: {
          ar: "يحفظ السياق تلقائيًا أو صراحة عند نقطة حساسة فيكتب لقاعدة على القرص. فشل حفظ يعالج لا يبتلع صامتًا.",
          en: "The context saves automatically or explicitly at a sensitive point, writing to an on-disk database. Save failure is handled, not silently swallowed.",
        },
        examples: ["Save", "SQLite"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الإغلاق (Close)",
          en: "Close",
        },
        role: {
          ar: "عملية تموت",
          en: "The process dies",
        },
        detail: {
          ar: "يغلق المستخدم التطبيق فتموت العملية وذاكرتها كلها. ما بقي هو ما كتب لمخزن دائم فقط.",
          en: "The user closes the app and the process and all its memory die. What remains is only what was written to durable storage.",
        },
        examples: ["Process", "Disk"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "إعادة الفتح والاستعلام (Reopen & Query)",
          en: "Reopen & Query",
        },
        role: {
          ar: "حاوية واستعلام حي",
          en: "Container and live query",
        },
        detail: {
          ar: "يقلع التطبيق بحاويته المحقونة ويستعلم العرض مهامه مرتبة. ترحيل مخطط عند الحاجة يسبق الاستعلام بأمان.",
          en: "The app launches with its injected container and the view queries its tasks sorted. Schema migration when needed safely precedes querying.",
        },
        examples: ["ModelContainer", "@Query"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض المستمر (Continued Display)",
          en: "Continued Display",
        },
        role: {
          ar: "بيانات نجت",
          en: "Data that survived",
        },
        detail: {
          ar: "تظهر المهمة كما تركت بإنجازها وتاريخها. بقاء موثوق هو الفرق بين تطبيق لعبة وأداة يعتمد عليها.",
          en: "The task appears as left, with completion and date. Reliable survival is the difference between a toy app and a dependable tool.",
        },
        examples: ["List", "Persisted"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الإدخال (Insert)",
          en: "1 · Insert",
        },
        body: {
          ar: "يدخل النموذج سياق الحفظ فيتتبع.",
          en: "The model enters the persistence context and is tracked.",
        },
        nodeIndex: 0,
        payload: "Insert →",
      },
      {
        title: {
          ar: "2 · الحفظ (Save)",
          en: "2 · Save",
        },
        body: {
          ar: "تكتب المهمة على القرص لا في ذاكرة فقط.",
          en: "The task writes to disk, not memory only.",
        },
        nodeIndex: 1,
        payload: "Save →",
      },
      {
        title: {
          ar: "3 · الإغلاق (Close)",
          en: "3 · Close",
        },
        body: {
          ar: "يموت التطبيق وتبقى البيانات المحفوظة على القرص.",
          en: "The app dies; persisted data remains on disk.",
        },
        nodeIndex: 2,
        payload: "Close →",
      },
      {
        title: {
          ar: "4 · إعادة الفتح والاستعلام (Reopen & Query)",
          en: "4 · Reopen & Query",
        },
        body: {
          ar: "يستعلم التطبيق مهامه المحفوظة عند إقلاعه.",
          en: "The app queries its persisted tasks at launch.",
        },
        nodeIndex: 3,
        payload: "Query →",
      },
      {
        title: {
          ar: "5 · العرض المستمر (Continued Display)",
          en: "5 · Continued Display",
        },
        body: {
          ar: "تعود المهمة بعد إعادة الفتح كما تركت تمامًا.",
          en: "The task returns after reopening exactly as left.",
        },
        nodeIndex: 4,
        payload: "Pixels ✓",
      },
    ],
  },
  "ios-swift/ios-media-photos-files-sharing": {
    title: {
      ar: "محاكاة: رحلة صورة ملف (Profile Photo Simulation)",
      en: "Simulation: a profile photo journey",
    },
    intro: {
      ar: "تتبّع صورة ملف من اختيارها حتى عرضها مضغوطة آمنة: كل محطة خطوة وسائط، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a profile photo from picking to safe compressed display: each station is a media step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الاختيار (Pick)",
          en: "Pick",
        },
        role: {
          ar: "منتقي نظام بأقل وصول",
          en: "System picker, least access",
        },
        detail: {
          ar: "يختار المستخدم صورة واحدة في منتقي خارج عملية التطبيق. التطبيق لا يرى مكتبته كلها ولا يحتاج إذنها.",
          en: "The user chooses one photo in a picker outside the app process. The app never sees the whole library nor needs its permission.",
        },
        examples: ["PhotosPicker", "Least Access"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "التحميل (Load)",
          en: "Load",
        },
        role: {
          ar: "بيانات غير متزامنة",
          en: "Asynchronous data",
        },
        detail: {
          ar: "تحمل بيانات العنصر المختار بمهمة مربوطة بالاختيار تلغي سابقتها عند تغييره. فشل تحميل يعرض بديلًا لا انهيارًا.",
          en: "The picked item's data loads in a task bound to the selection, cancelling its predecessor on change. Load failure shows an alternative, not a crash.",
        },
        examples: ["loadTransferable", "Task"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التنقية والضغط (Strip & Compress)",
          en: "Strip & Compress",
        },
        role: {
          ar: "خصوصية وحجم",
          en: "Privacy and size",
        },
        detail: {
          ar: "تزال بيانات موقع EXIF وتضغط الصورة بأبعاد وجودة معقولة. سر صاحبها لا يغادر جهازه ورفعها سريع.",
          en: "EXIF location data is stripped and the photo compressed to reasonable dimensions and quality. Its owner's secret never leaves the device and upload is fast.",
        },
        examples: ["EXIF Strip", "JPEG"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "العرض (Display)",
          en: "Display",
        },
        role: {
          ar: "إطار ثابت دائري",
          en: "Fixed circular frame",
        },
        detail: {
          ar: "تعرض الصورة في إطار ثابت مقصوص دائريًا فلا يقفز تخطيط. نائب قبل وصولها وفشل مصمم عند خطأ.",
          en: "The photo displays in a fixed circular-clipped frame so layout never jumps. A placeholder precedes it and designed failure covers error.",
        },
        examples: ["Frame", "ClipShape"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الحفظ أو الرفع (Store or Upload)",
          en: "Store or Upload",
        },
        role: {
          ar: "ملف بمرجع",
          en: "A file by reference",
        },
        detail: {
          ar: "تحفظ مضغوطة ملفًا في مستندات بمرجع قاعدة أو ترفع لخادم برمز مصادقة. بايتات كبيرة لا تسكن قاعدة استعلام.",
          en: "It stores compressed as a documents file with a database reference, or uploads to a server with an auth token. Large bytes never live in a query database.",
        },
        examples: ["Documents", "Upload"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاختيار (Pick)",
          en: "1 · Pick",
        },
        body: {
          ar: "تختار صورة واحدة دون فتح مكتبة كاملة.",
          en: "One photo is chosen without opening the full library.",
        },
        nodeIndex: 0,
        payload: "Pick →",
      },
      {
        title: {
          ar: "2 · التحميل (Load)",
          en: "2 · Load",
        },
        body: {
          ar: "تصل بيانات الصورة المختارة غير متزامنًا.",
          en: "The chosen photo's data arrives asynchronously.",
        },
        nodeIndex: 1,
        payload: "Load →",
      },
      {
        title: {
          ar: "3 · التنقية والضغط (Strip & Compress)",
          en: "3 · Strip & Compress",
        },
        body: {
          ar: "تنقى الصورة وتضغط قبل أي خروج من الجهاز.",
          en: "The photo is stripped and compressed before leaving the device.",
        },
        nodeIndex: 2,
        payload: "Prepare →",
      },
      {
        title: {
          ar: "4 · العرض (Display)",
          en: "4 · Display",
        },
        body: {
          ar: "تظهر الصورة في إطار ثابت لا يزحزح جيرانها.",
          en: "The photo appears in a fixed frame never shifting neighbors.",
        },
        nodeIndex: 3,
        payload: "Show →",
      },
      {
        title: {
          ar: "5 · الحفظ أو الرفع (Store or Upload)",
          en: "5 · Store or Upload",
        },
        body: {
          ar: "تحفظ الصورة ملفًا آمنًا جاهزًا لاستخدام لاحق.",
          en: "The photo stores as a safe file ready for later use.",
        },
        nodeIndex: 4,
        payload: "Store ✓",
      },
    ],
  },
  "ios-swift/ios-maps-location-notifications": {
    title: {
      ar: "محاكاة: رحلة تذكير ومكان (Reminder and Place Simulation)",
      en: "Simulation: a reminder and place journey",
    },
    intro: {
      ar: "تتبّع تذكير مهمة ومكانها من إذن حتى نقر إشعار يفتح تفاصيل: كل محطة خطوة سياق جهاز، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a task reminder and its place from permission to a notification tap opening details: each station is a device-context step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "قيمة واضحة (Clear Value)",
          en: "Clear Value",
        },
        role: {
          ar: "تفعيل تذكير",
          en: "Enabling a reminder",
        },
        detail: {
          ar: "ينقر المستخدم تفعيل تذكير مهمة فيفهم فائدة إذن إشعارات فورًا. طلب عند قيمة يقبل، وطلب إقلاع أعمى يرفض.",
          en: "The user taps enable task reminder and immediately understands the notification permission's benefit. A request at value is accepted; a blind launch request is denied.",
        },
        examples: ["Context", "Value"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الإذن (Permission)",
          en: "Permission",
        },
        role: {
          ar: "ضيق على قدر مهمة",
          en: "Narrow, task-sized",
        },
        detail: {
          ar: "يطلب إذن إشعارات وموقع أثناء استخدام عند حاجة مكان، بوصف استخدام واضح. رفض يقود بديلًا يدويًا لا شاشة ميتة.",
          en: "Notification permission and WhenInUse location if place is needed are requested with clear usage descriptions. Denial leads to a manual alternative, not a dead screen.",
        },
        examples: ["WhenInUse", "Notifications"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الجدولة (Schedule)",
          en: "Schedule",
        },
        role: {
          ar: "معرّف مهمة ومحفز",
          en: "Task identifier and trigger",
        },
        detail: {
          ar: "يجدول إشعار محلي بمعرّف مهمة ومحفز زمني ومحتوى واضح. إتمام مهمة قبل موعده يلغي بنفس معرّف.",
          en: "A local notification schedules with the task identifier, a time trigger, and clear content. Completing the task before its time cancels by the same identifier.",
        },
        examples: ["UNNotificationRequest", "Trigger"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الوصول (Delivery)",
          en: "Delivery",
        },
        role: {
          ar: "في وقته بلا إزعاج زائد",
          en: "On time without excess annoyance",
        },
        detail: {
          ar: "يصل إشعار في وقته بعنوان ونص يشرحان فعلًا واحدًا. إشعارات متكررة بلا قيمة تطفئ إذنها نهائيًا.",
          en: "The notification arrives on time with title and body explaining one action. Repeated valueless notifications switch their permission off permanently.",
        },
        examples: ["Alert", "Sound"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الفتح العميق (Deep Open)",
          en: "Deep Open",
        },
        role: {
          ar: "تفاصيل مهمة ومكانها",
          en: "Task details and its place",
        },
        detail: {
          ar: "نقر إشعار يفتح تفاصيل مهمة بمسار تنقل مبرمج وخريطة مكانها. وجهة عميقة لا شاشة رئيسية تجعل مستخدمًا يبحث.",
          en: "Tapping the notification opens task details via programmatic navigation path with its place map. A deep destination, not a home screen making the user search.",
        },
        examples: ["Deep Link", "Map"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قيمة واضحة (Clear Value)",
          en: "1 · Clear Value",
        },
        body: {
          ar: "تبدأ الأذونات بقيمة يراها مستخدم لا عند إقلاع.",
          en: "Permissions start at user-visible value, not at launch.",
        },
        nodeIndex: 0,
        payload: "Tap →",
      },
      {
        title: {
          ar: "2 · الإذن (Permission)",
          en: "2 · Permission",
        },
        body: {
          ar: "يطلب أضيق إذن يكفي مهمة معلنة.",
          en: "The narrowest permission sufficient for the declared task is requested.",
        },
        nodeIndex: 1,
        payload: "Ask →",
      },
      {
        title: {
          ar: "3 · الجدولة (Schedule)",
          en: "3 · Schedule",
        },
        body: {
          ar: "يجدول تذكير مربوط بحياة مهمته.",
          en: "A reminder schedules bound to its task's life.",
        },
        nodeIndex: 2,
        payload: "Schedule →",
      },
      {
        title: {
          ar: "4 · الوصول (Delivery)",
          en: "4 · Delivery",
        },
        body: {
          ar: "يصل تذكير واحد مطلوب في وقته.",
          en: "One requested reminder arrives on time.",
        },
        nodeIndex: 3,
        payload: "Notify →",
      },
      {
        title: {
          ar: "5 · الفتح العميق (Deep Open)",
          en: "5 · Deep Open",
        },
        body: {
          ar: "يفتح نقر إشعار مهمته ومكانها مباشرة.",
          en: "A notification tap opens its task and place directly.",
        },
        nodeIndex: 4,
        payload: "Open ✓",
      },
    ],
  },
  "ios-swift/ios-accessibility-localization-rtl": {
    title: {
      ar: "محاكاة: رحلة شاشة عربية متاحة (Accessible Arabic Screen Simulation)",
      en: "Simulation: an accessible Arabic screen journey",
    },
    intro: {
      ar: "تتبّع شاشة عربية بخط ضخم وقارئ شاشة من فتحها حتى إتمام فعل: كل محطة خطوة إتاحة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow an Arabic screen with huge text and a screen reader from opening to completing an action: each station is an accessibility step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الفتح عربيًا (Open in Arabic)",
          en: "Open in Arabic",
        },
        role: {
          ar: "اتجاه RTL دلالي",
          en: "Semantic RTL direction",
        },
        detail: {
          ar: "تفتح شاشة عربية فتنعكس محاذاة بداية ونهاية وأيقونات اتجاه تلقائيًا. يسار صلب كان سيكسر تخطيطًا عربيًا.",
          en: "An Arabic screen opens and leading/trailing alignment and directional icons mirror automatically. Hard left would have broken Arabic layout.",
        },
        examples: ["RTL", "Leading/Trailing"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "خط ضخم (Huge Text)",
          en: "Huge Text",
        },
        role: {
          ar: "تخطيط مرن يصمد",
          en: "Flexible layout survives",
        },
        detail: {
          ar: "خط إتاحة ضخم يلف نصًا ويحول صفوفًا مزدحمة أعمدة بلا قص. خط صلب كان سيفيض ويخفي أسعارًا.",
          en: "Huge accessibility text wraps and turns crowded rows into columns without clipping. Hard fonts would overflow and hide prices.",
        },
        examples: ["Dynamic Type", "ViewThatFits"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "تنقل قارئ (Reader Navigation)",
          en: "Reader Navigation",
        },
        role: {
          ar: "عناوين منطوقة واضحة",
          en: "Clear spoken labels",
        },
        detail: {
          ar: "يتنقل VoiceOver بعناصر مجمعة بعناوين وقيم وتلميحات عربية. زر أيقونة غامض كان سيوقف مهمة كاملة.",
          en: "VoiceOver navigates grouped elements with Arabic labels, values, and hints. An ambiguous icon button would have halted a whole task.",
        },
        examples: ["VoiceOver", "Labels"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "هدف لمس وتباين (Touch & Contrast)",
          en: "Touch & Contrast",
        },
        role: {
          ar: "إصبع ونظر ضعيف",
          en: "Finger and low vision",
        },
        detail: {
          ar: "أهداف 44 نقطة وتباين كاف ومعلومة بنص ورمز لا لون وحده. فعل يلمس ويرى ويفهم بقنوات متعددة.",
          en: "44-point targets, sufficient contrast, and information by text and symbol, not color alone. An action touched, seen, and understood through multiple channels.",
        },
        examples: ["44pt", "Contrast"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "إتمام فعل (Complete Action)",
          en: "Complete Action",
        },
        role: {
          ar: "مهمة منجزة للجميع",
          en: "A task completed by everyone",
        },
        detail: {
          ar: "يتم مستخدم كفيف أو ضعيف نظر أو عربي خط ضخم مهمته كاملة. إتاحة ناجحة تقاس بإتمام مهمة لا قائمة فحص.",
          en: "A blind, low-vision, or Arabic huge-text user completes the task fully. Successful accessibility is measured by task completion, not a checklist.",
        },
        examples: ["Task Done", "Inclusive"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفتح عربيًا (Open in Arabic)",
          en: "1 · Open in Arabic",
        },
        body: {
          ar: "تنعكس شاشة عربية دلاليًا بلا نسخة منفصلة.",
          en: "The Arabic screen mirrors semantically with no separate copy.",
        },
        nodeIndex: 0,
        payload: "Open →",
      },
      {
        title: {
          ar: "2 · خط ضخم (Huge Text)",
          en: "2 · Huge Text",
        },
        body: {
          ar: "يتكبر خط مستخدم ويتكيف تخطيط حوله.",
          en: "User text scales and layout adapts around it.",
        },
        nodeIndex: 1,
        payload: "Scale →",
      },
      {
        title: {
          ar: "3 · تنقل قارئ (Reader Navigation)",
          en: "3 · Reader Navigation",
        },
        body: {
          ar: "ينطق قارئ كل عنصر باسم وحالة وفعل.",
          en: "The reader speaks each element with name, state, and action.",
        },
        nodeIndex: 2,
        payload: "Swipe →",
      },
      {
        title: {
          ar: "4 · هدف لمس وتباين (Touch & Contrast)",
          en: "4 · Touch & Contrast",
        },
        body: {
          ar: "يلمس هدف مريح ويرى بتباين كاف.",
          en: "A comfortable target is touched and seen with sufficient contrast.",
        },
        nodeIndex: 3,
        payload: "Touch →",
      },
      {
        title: {
          ar: "5 · إتمام فعل (Complete Action)",
          en: "5 · Complete Action",
        },
        body: {
          ar: "تنجز مهمة كاملة بكل قناة وصول.",
          en: "A full task completes through every access channel.",
        },
        nodeIndex: 4,
        payload: "Done ✓",
      },
    ],
  },
  "ios-swift/ios-testing-xctest-swift-testing-ui": {
    title: {
      ar: "محاكاة: رحلة اختبار أحمر إلى أخضر (Red to Green Test Simulation)",
      en: "Simulation: a red-to-green test journey",
    },
    intro: {
      ar: "تتبّع عطل خصم من اكتشافه باختبار حتى إصلاح مثبت: كل محطة خطوة جودة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a discount defect from test discovery to proven fix: each station is a quality step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "كتابة توقع (Write Expectation)",
          en: "Write Expectation",
        },
        role: {
          ar: "سلوك معلن قبل إصلاح",
          en: "Declared behavior before fixing",
        },
        detail: {
          ar: "يكتب اختبار حالة حدود: سلة فارغة صفر وخصم غائب يبقي مجموعًا. توقع معلن يمنع إصلاحًا يخمن نتيجة صحيحة.",
          en: "A boundary test is written: empty cart zero and absent discount keeping total. A declared expectation prevents a fix guessing the correct result.",
        },
        examples: ["@Test", "#expect"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "أحمر (Red)",
          en: "Red",
        },
        role: {
          ar: "فشل يكشف عطلًا",
          en: "Failure revealing a defect",
        },
        detail: {
          ar: "يعمل اختبار فيفشل بتوقع وفعلي واضحين. أحمر حتمي إشارة تشخيص لا إزعاج يحذف أو يعدل أعمى.",
          en: "The test runs and fails with clear expected versus actual. Deterministic red is a diagnostic signal, not annoyance to delete or blindly edit.",
        },
        examples: ["Failure", "Diagnosis"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التشخيص والإصلاح (Diagnose & Fix)",
          en: "Diagnose & Fix",
        },
        role: {
          ar: "سبب لا عرض",
          en: "Cause, not symptom",
        },
        detail: {
          ar: "يقرأ فشل ويحدد سببًا في منطق خصم ويصلحه في مصدره النقي. تعديل توقع ليناسب عطلًا خيانة اختبار.",
          en: "The failure is read, the cause found in discount logic, and fixed at its pure source. Editing the expectation to fit the defect betrays the test.",
        },
        examples: ["Root Cause", "Pure Logic"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "أخضر (Green)",
          en: "Green",
        },
        role: {
          ar: "إثبات إصلاح",
          en: "Proven fix",
        },
        detail: {
          ar: "يعمل اختبار فينجح وكل اختبارات سابقة تبقى خضراء فلا انحدار. إصلاح مثبت لا مدعى بعرض يدوي مرة.",
          en: "The test passes and all previous tests stay green, so no regression. A proven fix, not one claimed by a single manual demo.",
        },
        examples: ["Pass", "No Regression"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "خط أنابيب (Pipeline)",
          en: "Pipeline",
        },
        role: {
          ar: "حراسة كل تغيير",
          en: "Guarding every change",
        },
        detail: {
          ar: "تعمل اختبارات آليًا عند كل دفع فتمنع عودة عطل مستقبلًا. اختبار لا يعمل آليًا ذكرى جودة لا حراسة.",
          en: "Tests run automatically on every push, preventing the defect's future return. A test not running automatically is a quality memory, not a guard.",
        },
        examples: ["CI", "Every Push"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتابة توقع (Write Expectation)",
          en: "1 · Write Expectation",
        },
        body: {
          ar: "يعلن سلوك صحيح متوقع قبل لمس كود.",
          en: "Correct expected behavior is declared before touching code.",
        },
        nodeIndex: 0,
        payload: "Expect →",
      },
      {
        title: {
          ar: "2 · أحمر (Red)",
          en: "2 · Red",
        },
        body: {
          ar: "يفشل اختبار فيكشف عطلًا قبل مستخدم.",
          en: "A test fails, revealing a defect before users.",
        },
        nodeIndex: 1,
        payload: "Red ✗",
      },
      {
        title: {
          ar: "3 · التشخيص والإصلاح (Diagnose & Fix)",
          en: "3 · Diagnose & Fix",
        },
        body: {
          ar: "يصلح سبب عطل في منطق نقي واحد.",
          en: "The defect cause is fixed in one pure logic place.",
        },
        nodeIndex: 2,
        payload: "Fix →",
      },
      {
        title: {
          ar: "4 · أخضر (Green)",
          en: "4 · Green",
        },
        body: {
          ar: "ينجح اختبار وتبقى بقية خضراء بلا انحدار.",
          en: "The test passes and the rest stay green without regression.",
        },
        nodeIndex: 3,
        payload: "Green ✓",
      },
      {
        title: {
          ar: "5 · خط أنابيب (Pipeline)",
          en: "5 · Pipeline",
        },
        body: {
          ar: "تحرس اختبارات كل تغيير قادم آليًا.",
          en: "Tests guard every coming change automatically.",
        },
        nodeIndex: 4,
        payload: "Guard ✓",
      },
    ],
  },
  "ios-swift/swiftui-animation-gestures-transitions": {
    title: {
      ar: "محاكاة: رحلة بطاقة مسحوبة (Dragged Card Simulation)",
      en: "Simulation: a dragged card journey",
    },
    intro: {
      ar: "تتبّع بطاقة من لمسها حتى قرار إفلاتها: كل محطة خطوة حركة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a card from touch to release decision: each station is a motion step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "اللمس (Touch)",
          en: "Touch",
        },
        role: {
          ar: "إيماءة تبدأ",
          en: "A gesture begins",
        },
        detail: {
          ar: "يلمس إصبع بطاقة فيبدأ سحب أفقي باتجاه واضح. زر مكافئ بجانبها لمن لا يسحب.",
          en: "A finger touches the card and horizontal drag begins in a clear direction. An equivalent button sits beside it for those who do not drag.",
        },
        examples: ["DragGesture", "Button"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الإزاحة المؤقتة (Temporary Offset)",
          en: "Temporary Offset",
        },
        role: {
          ar: "حركة لا تفسد نموذجًا",
          en: "Movement corrupting no model",
        },
        detail: {
          ar: "تتبع بطاقة إصبعًا بإزاحة حالة مؤقتة منفصلة عن بياناتها. إلغاء حركة لا يترك بيانات نصف مكتوبة.",
          en: "The card follows the finger with temporary offset state separate from its data. Cancelling movement leaves no half-written data.",
        },
        examples: ["Offset", "Temporary"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "العتبة (Threshold)",
          en: "Threshold",
        },
        role: {
          ar: "نقطة قرار واضحة",
          en: "A clear decision point",
        },
        detail: {
          ar: "تجاوز مسافة معلنة يظهر تأكيدًا بصريًا ولمسيًا خفيفًا أن إفلاتًا سيتمم. عتبة غامضة تجعل فعلًا مقامرة.",
          en: "Crossing a declared distance shows visual and light haptic confirmation that release will complete. A vague threshold makes the action a gamble.",
        },
        examples: ["120pt", "Haptic"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإفلات والقرار (Release & Decide)",
          en: "Release & Decide",
        },
        role: {
          ar: "إتمام أو عودة",
          en: "Complete or return",
        },
        detail: {
          ar: "إفلات بعد عتبة يتمم فعلًا مرة واحدة، وقبلها تعود بطاقة نابضة موضعها. قرار واحد عند نهاية لا كتابات متكررة أثناء سحب.",
          en: "Release past the threshold completes the action once; before it, the card springs back to place. One decision at the end, not repeated writes during drag.",
        },
        examples: ["onEnded", "Spring"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "تأكيد بصري (Visual Confirmation)",
          en: "Visual Confirmation",
        },
        role: {
          ar: "نتيجة مفهومة",
          en: "An understood result",
        },
        detail: {
          ar: "تختفي مهمة منجزة بحركة حذف أو تعود بطاقة مكانها بلا تغيير. حركة أخيرة تشرح نتيجة قرار مستخدم.",
          en: "The completed task disappears with deletion animation, or the card returns unchanged. Final motion explains the user's decision result.",
        },
        examples: ["Transition", "Confirm"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اللمس (Touch)",
          en: "1 · Touch",
        },
        body: {
          ar: "تبدأ إيماءة سحب وزر مكافئ متاح دائمًا.",
          en: "A drag gesture begins with an equivalent button always available.",
        },
        nodeIndex: 0,
        payload: "Touch →",
      },
      {
        title: {
          ar: "2 · الإزاحة المؤقتة (Temporary Offset)",
          en: "2 · Temporary Offset",
        },
        body: {
          ar: "تتحرك بطاقة مؤقتًا دون لمس مصدر حقيقة.",
          en: "The card moves temporarily without touching the source of truth.",
        },
        nodeIndex: 1,
        payload: "Drag →",
      },
      {
        title: {
          ar: "3 · العتبة (Threshold)",
          en: "3 · Threshold",
        },
        body: {
          ar: "يعلن تجاوز عتبة قرار إفلات القادم.",
          en: "Crossing the threshold declares the coming release decision.",
        },
        nodeIndex: 2,
        payload: "Cross →",
      },
      {
        title: {
          ar: "4 · الإفلات والقرار (Release & Decide)",
          en: "4 · Release & Decide",
        },
        body: {
          ar: "يقرر إفلات إتمامًا أو عودة نابضة آمنة.",
          en: "Release decides completion or safe spring return.",
        },
        nodeIndex: 3,
        payload: "Release →",
      },
      {
        title: {
          ar: "5 · تأكيد بصري (Visual Confirmation)",
          en: "5 · Visual Confirmation",
        },
        body: {
          ar: "تؤكد حركة أخيرة نتيجة قرار بوضوح.",
          en: "Final motion clearly confirms the decision result.",
        },
        nodeIndex: 4,
        payload: "Done ✓",
      },
    ],
  },
  "ios-swift/ios-app-lifecycle-scenes-widgets-intents": {
    title: {
      ar: "محاكاة: رحلة تطبيق عبر خلفية وودجت (Background and Widget Simulation)",
      en: "Simulation: an app journey through background and widget",
    },
    intro: {
      ar: "تتبّع تطبيقًا من نشاطه لخلفية وودجته وعودته برابط: كل محطة خطوة دورة حياة، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow an app from activity to background, its widget, and return by link: each station is a lifecycle step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "نشط (Active)",
          en: "Active",
        },
        role: {
          ar: "تفاعل وحالة حية",
          en: "Interaction and live state",
        },
        detail: {
          ar: "مشهد نشط يستقبل لمسًا ويحدث حالة ومسودة في ذاكرة وحفظ خفيف. افتراض بقاء هذه الحالة أبدًا بداية فقدان بيانات.",
          en: "An active scene receives touch and updates state and draft in memory and light storage. Assuming this state lasts forever begins data loss.",
        },
        examples: ["ScenePhase", "Active"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "انتقال خلفية (Background Transition)",
          en: "Background Transition",
        },
        role: {
          ar: "حفظ قبل تعليق",
          en: "Save before suspension",
        },
        detail: {
          ar: "مكالمة أو زر رئيسية ينقل مشهدًا لخلفية فيحفظ مسودة ومسار تنقل فورًا. نظام قد يعلق عملية بعدها ويقتلها بلا تحذير آخر.",
          en: "A call or Home button moves the scene to background, saving draft and navigation path immediately. The system may then suspend and kill the process with no further warning.",
        },
        examples: ["Background", "Save"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "ودجت يعرض (Widget Displays)",
          en: "Widget Displays",
        },
        role: {
          ar: "جدول بلا تطبيق حي",
          en: "Timeline without a live app",
        },
        detail: {
          ar: "ودجت شاشة رئيسية يعرض إدخال جدول حاليًا بمهام متبقية رغم موت عملية تطبيق. معلومة صادقة بجدول تحديث وإعادة تحميل عند تغير.",
          en: "The Home-screen widget displays the current timeline entry with remaining tasks despite the app process being dead. Honest information via update timeline and reload on change.",
        },
        examples: ["WidgetKit", "Timeline"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "نقر ورابط عميق (Tap & Deep Link)",
          en: "Tap & Deep Link",
        },
        role: {
          ar: "وجهة مقصودة متحقق منها",
          en: "A verified intended destination",
        },
        detail: {
          ar: "نقر ودجت يفتح تطبيقًا برابط وجهة مهام يتحقق مسارها قبل تنقل. فعل حساس لا ينفذ من رابط بل يؤكد داخل تطبيق.",
          en: "Tapping the widget opens the app via a tasks-destination link whose path verifies before navigating. Sensitive action never executes from a link; it confirms in-app.",
        },
        examples: ["Deep Link", "Verify"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "استعادة ونشاط (Restore & Active)",
          en: "Restore & Active",
        },
        role: {
          ar: "مسودة ومسار كما تركا",
          en: "Draft and path as left",
        },
        detail: {
          ar: "يقلع تطبيق فيستعيد مسودة ومسارًا محفوظين ويحدث بيانات قديمة عند عودة نشاط. استمرارية يشعرها مستخدم كأن تطبيقًا لم يمت.",
          en: "The app launches restoring saved draft and path and refreshing stale data on return to active. Continuity the user feels as if the app never died.",
        },
        examples: ["Restore", "Refresh"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نشط (Active)",
          en: "1 · Active",
        },
        body: {
          ar: "يعمل تطبيق نشطًا بحالة حية متفاعلة.",
          en: "The app runs active with live interactive state.",
        },
        nodeIndex: 0,
        payload: "Active →",
      },
      {
        title: {
          ar: "2 · انتقال خلفية (Background Transition)",
          en: "2 · Background Transition",
        },
        body: {
          ar: "يحفظ تطبيق حالته عند انتقال خلفية.",
          en: "The app saves its state on background transition.",
        },
        nodeIndex: 1,
        payload: "Background →",
      },
      {
        title: {
          ar: "3 · ودجت يعرض (Widget Displays)",
          en: "3 · Widget Displays",
        },
        body: {
          ar: "يعرض ودجت معلومة محدثة بلا تطبيق حي.",
          en: "The widget shows updated information with no live app.",
        },
        nodeIndex: 2,
        payload: "Widget →",
      },
      {
        title: {
          ar: "4 · نقر ورابط عميق (Tap & Deep Link)",
          en: "4 · Tap & Deep Link",
        },
        body: {
          ar: "يفتح نقر ودجت وجهة معلومته متحققًا منها.",
          en: "A widget tap opens its information destination, verified.",
        },
        nodeIndex: 3,
        payload: "Tap →",
      },
      {
        title: {
          ar: "5 · استعادة ونشاط (Restore & Active)",
          en: "5 · Restore & Active",
        },
        body: {
          ar: "يعود تطبيق بمسودته ومساره كما تركا تمامًا.",
          en: "The app returns with draft and path exactly as left.",
        },
        nodeIndex: 4,
        payload: "Active ✓",
      },
    ],
  },
  "ios-swift/ios-security-privacy-permissions": {
    title: {
      ar: "محاكاة: رحلة طلب آمن (Secure Request Simulation)",
      en: "Simulation: a secure request journey",
    },
    intro: {
      ar: "تتبّع طلبًا حساسًا من بصمة محلية حتى تحقق خادم: كل محطة طبقة حماية، وانقر أي محطة لترى حدها وخطأها الشائع.",
      en: "Follow a sensitive request from local biometrics to server verification: each station is a protection layer; click any station for its boundary and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "قفل محلي (Local Lock)",
          en: "Local Lock",
        },
        role: {
          ar: "بصمة تفتح جهازًا",
          en: "Biometrics open the device",
        },
        detail: {
          ar: "بصمة وجه تفتح قفلًا محليًا لاستخدام رمز محفوظ بسبب واضح. بصمة وحدها لا تثبت هوية لخادم.",
          en: "Face biometrics open a local lock to use a stored token, with a clear reason. Biometrics alone never prove identity to a server.",
        },
        examples: ["Face ID", "Local"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "سر من Keychain (Keychain Secret)",
          en: "Keychain Secret",
        },
        role: {
          ar: "رمز قصير مشفر",
          en: "A short encrypted token",
        },
        detail: {
          ar: "يقرأ رمز جلسة قصير من Keychain عند طلب ولا يسجل ولا يطبع. مفتاح خادم لا يوجد في تطبيق أصلًا.",
          en: "A short session token reads from Keychain per request, never logged or printed. No server key exists in the app at all.",
        },
        examples: ["Keychain", "Bearer"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "نقل مشفر (Encrypted Transport)",
          en: "Encrypted Transport",
        },
        role: {
          ar: "HTTPS بATS",
          en: "HTTPS under ATS",
        },
        detail: {
          ar: "يسافر طلب HTTPS بشهادة صالحة وتشفير حديث تفرضه ATS. استثناء غير مشفر بلا تبرير قوي يرفض مراجعة وثقة.",
          en: "The request travels HTTPS with a valid certificate and modern encryption enforced by ATS. An unjustified unencrypted exception fails review and trust.",
        },
        examples: ["HTTPS", "ATS"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "تحقق خادم (Server Verification)",
          en: "Server Verification",
        },
        role: {
          ar: "هوية وصلاحية كل طلب",
          en: "Identity and authorization per request",
        },
        detail: {
          ar: "يتحقق خادم رمزًا وجلسة وصلاحية فعل حساس مهما ادعى تطبيق معدل. تطبيق لا يقرر صلاحية وحده أبدًا.",
          en: "The server verifies token, session, and sensitive-action authorization whatever a modified app claims. The app never decides authorization alone.",
        },
        examples: ["AuthZ", "Session"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "نتيجة محمية (Protected Result)",
          en: "Protected Result",
        },
        role: {
          ar: "عرض وسجل نظيفان",
          en: "Clean display and logs",
        },
        detail: {
          ar: "تعرض نتيجة حساسة وتخفى في مبدل تطبيقات ولا تتسرب لسجل تشخيص. حماية طبقات نقل وتخزين وعرض وسجل معًا.",
          en: "The sensitive result displays, hides in the app switcher, and never leaks to diagnostic logs. Protection across transport, storage, display, and logging layers together.",
        },
        examples: ["Privacy Snapshot", "Scrubbed Logs"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قفل محلي (Local Lock)",
          en: "1 · Local Lock",
        },
        body: {
          ar: "تفتح بصمة قفلًا محليًا لا جلسة خادم وحدها.",
          en: "Biometrics open a local lock, not a server session alone.",
        },
        nodeIndex: 0,
        payload: "Unlock →",
      },
      {
        title: {
          ar: "2 · سر من Keychain (Keychain Secret)",
          en: "2 · Keychain Secret",
        },
        body: {
          ar: "يخرج رمز قصير من مخزن مشفر لحظة طلب فقط.",
          en: "A short token leaves encrypted storage only at request moment.",
        },
        nodeIndex: 1,
        payload: "Token →",
      },
      {
        title: {
          ar: "3 · نقل مشفر (Encrypted Transport)",
          en: "3 · Encrypted Transport",
        },
        body: {
          ar: "يسافر طلب مشفرًا لا مكشوفًا على شبكة.",
          en: "The request travels encrypted, not exposed on the network.",
        },
        nodeIndex: 2,
        payload: "Send →",
      },
      {
        title: {
          ar: "4 · تحقق خادم (Server Verification)",
          en: "4 · Server Verification",
        },
        body: {
          ar: "يقرر خادم صلاحية لا حزمة على جهاز مستخدم.",
          en: "The server decides authorization, not a bundle on a user device.",
        },
        nodeIndex: 3,
        payload: "Verify →",
      },
      {
        title: {
          ar: "5 · نتيجة محمية (Protected Result)",
          en: "5 · Protected Result",
        },
        body: {
          ar: "تصل نتيجة محمية بلا تسريب عرض أو سجل.",
          en: "The protected result arrives with no display or log leakage.",
        },
        nodeIndex: 4,
        payload: "Done ✓",
      },
    ],
  },
  "ios-swift/ios-performance-instruments-optimization": {
    title: {
      ar: "محاكاة: رحلة تمرير قائمة صور (Image List Scroll Simulation)",
      en: "Simulation: an image list scroll journey",
    },
    intro: {
      ar: "تتبّع تمرير قائمة صور من صف ظاهر حتى إلغاء جلب غائب: كل محطة خطوة أداء، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow image-list scrolling from a visible row to cancelling an absent fetch: each station is a performance step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "صف ظاهر (Visible Row)",
          en: "Visible Row",
        },
        role: {
          ar: "بناء كسول عند حاجة",
          en: "Lazy building on need",
        },
        detail: {
          ar: "يبني عمود كسول صفوفًا تقترب من شاشة فقط بهويات ثابتة. ألف صف مخفي لا يبنى ولا يحسب عبثًا.",
          en: "A lazy column builds only rows approaching the screen, with stable identities. A thousand hidden rows are never built or calculated pointlessly.",
        },
        examples: ["LazyVStack", "Stable ID"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "صورة مضبوطة (Controlled Image)",
          en: "Controlled Image",
        },
        role: {
          ar: "حجم عرض وتخزين",
          en: "Display size and caching",
        },
        detail: {
          ar: "تطلب صورة بحجم عرضها وتقرأ من تخزين ذاكرة أو قرص إن وجدت. فك ضخم لمصغرة وجلب متكرر متهما تقطيع أولان.",
          en: "The image requests at display size and reads from memory or disk cache if present. Huge decoding for a thumbnail and repeated fetching are stutter's first suspects.",
        },
        examples: ["Cache", "Thumbnail"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "تمرير سريع (Fast Scroll)",
          en: "Fast Scroll",
        },
        role: {
          ar: "إلغاء عمل غائب",
          en: "Cancelling absent work",
        },
        detail: {
          ar: "صفوف تغادر شاشة تلغي مهام جلبها فلا تنافس صفوفًا ظاهرة على شبكة ومعالج. عمل لا يرى لا يستحق موارد.",
          en: "Rows leaving the screen cancel their fetch tasks, never competing with visible rows for network and processor. Unseen work deserves no resources.",
        },
        examples: ["Cancellation", "Task"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "رسم دقيق (Precise Render)",
          en: "Precise Render",
        },
        role: {
          ar: "قارئو خاصية فقط",
          en: "Only property readers",
        },
        detail: {
          ar: "تغير حالة صف يعيد رسم قارئيه بهوية ثابتة وتتبع @Observable دقيق. قائمة كلها لا تعاد لبناء صف واحد تغير.",
          en: "A row state change redraws its readers with stable identity and precise @Observable tracking. The whole list never rebuilds for one changed row.",
        },
        examples: ["Identity", "Tracking"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "قياس مثبت (Proven Measurement)",
          en: "Proven Measurement",
        },
        role: {
          ar: "إطارات بلا تعليق",
          en: "Frames without hangs",
        },
        detail: {
          ar: "Instruments بسيناريو تمرير على جهاز قديم يري إطارات ثابتة وتعليقات نادرة برقم موثق. سلاسة مثبتة لا انطباع محاكي فارغ.",
          en: "Instruments with a scrolling scenario on an old device shows stable frames and rare hangs in documented numbers. Proven smoothness, not an empty-Simulator impression.",
        },
        examples: ["Instruments", "Frames"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صف ظاهر (Visible Row)",
          en: "1 · Visible Row",
        },
        body: {
          ar: "يبنى صف ظاهر فقط عند اقترابه من شاشة.",
          en: "Only a visible row builds as it approaches the screen.",
        },
        nodeIndex: 0,
        payload: "Appear →",
      },
      {
        title: {
          ar: "2 · صورة مضبوطة (Controlled Image)",
          en: "2 · Controlled Image",
        },
        body: {
          ar: "تصل صورة مضبوطة من تخزين قريب بسرعة.",
          en: "A controlled image arrives quickly from nearby cache.",
        },
        nodeIndex: 1,
        payload: "Image →",
      },
      {
        title: {
          ar: "3 · تمرير سريع (Fast Scroll)",
          en: "3 · Fast Scroll",
        },
        body: {
          ar: "يلغي تمرير سريع عمل صفوف غادرت شاشة.",
          en: "Fast scrolling cancels work of rows that left the screen.",
        },
        nodeIndex: 2,
        payload: "Scroll →",
      },
      {
        title: {
          ar: "4 · رسم دقيق (Precise Render)",
          en: "4 · Precise Render",
        },
        body: {
          ar: "يرسم صف متغير وحده لا قائمة كاملة.",
          en: "Only the changed row renders, not the whole list.",
        },
        nodeIndex: 3,
        payload: "Render →",
      },
      {
        title: {
          ar: "5 · قياس مثبت (Proven Measurement)",
          en: "5 · Proven Measurement",
        },
        body: {
          ar: "يثبت قياس تمريرًا سلسًا على جهاز واقعي.",
          en: "Measurement proves smooth scrolling on a realistic device.",
        },
        nodeIndex: 4,
        payload: "Smooth ✓",
      },
    ],
  },
  "ios-swift/swift-packages-spm-modularization": {
    title: {
      ar: "محاكاة: رحلة اعتماد حزمة (Package Dependency Simulation)",
      en: "Simulation: a package dependency journey",
    },
    intro: {
      ar: "تتبّع حزمة من تقييمها حتى بناء مثبت بقفل: كل محطة خطوة اعتماد، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a package from evaluation to locked reproducible build: each station is a dependency step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التقييم (Evaluate)",
          en: "Evaluate",
        },
        role: {
          ar: "ترخيص وخصوصية وصيانة",
          en: "License, privacy, maintenance",
        },
        detail: {
          ar: "تقيم مكتبة بترخيص تجاري وبيان خصوصية وصيانة نشطة وحجم وبديل نظام قبل أي دمج. شهرة وحدها لا تكفي قرارًا.",
          en: "A library is evaluated by commercial license, privacy manifest, active maintenance, size, and system alternative before any integration. Fame alone never suffices for a decision.",
        },
        examples: ["License", "Privacy"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "إضافة مقيدة (Constrained Add)",
          en: "Constrained Add",
        },
        role: {
          ar: "إصدار رئيسي متوافق",
          en: "Compatible major version",
        },
        detail: {
          ar: "تضاف حزمة برابط وقاعدة إصدار منذ رئيسي متوافق حتى قبل كاسر تالٍ. فرع متحرك يمنع بناء قابلًا لإعادة إنتاج.",
          en: "The package adds by URL with a version rule from a compatible major up to before the next breaking one. A moving branch prevents reproducible builds.",
        },
        examples: ["SPM", "SemVer"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "القفل (Lock)",
          en: "Lock",
        },
        role: {
          ar: "إصدار دقيق مثبت",
          en: "Exact version committed",
        },
        detail: {
          ar: "يثبت Package.resolved في مستودع بإصدار دقيق وبصمة فيبني كل مطور وخط أنابيب اعتماديات نفسها تمامًا.",
          en: "Package.resolved commits to the repository with exact version and checksum, so every developer and pipeline builds identical dependencies.",
        },
        examples: ["Package.resolved", "Checksum"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "بناء وحدة (Module Build)",
          en: "Module Build",
        },
        role: {
          ar: "حدود واجهة عامة",
          en: "Public interface boundaries",
        },
        detail: {
          ar: "تبنى وحدة بواجهة عامة صغيرة وداخل خاص واتجاه اعتماديات واحد. تغيير داخلها لا يلمس مستهلكي واجهة ثابتة.",
          en: "The module builds with a small public interface, private internals, and one dependency direction. Internal change never touches consumers of a fixed interface.",
        },
        examples: ["Public", "Private"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "تحديث مقصود (Deliberate Update)",
          en: "Deliberate Update",
        },
        role: {
          ar: "مراجعة واختبارات",
          en: "Review and tests",
        },
        detail: {
          ar: "تحديث اعتماد فعل مقصود بقراءة تغييرات وتشغيل اختبارات وقياس أثر. انزلاق صامت عند بناء خط أنابيب مفاجأة ممنوعة.",
          en: "Dependency updating is a deliberate act reading changelogs, running tests, and measuring impact. Silent drift at pipeline build is a forbidden surprise.",
        },
        examples: ["Changelog", "Tests"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التقييم (Evaluate)",
          en: "1 · Evaluate",
        },
        body: {
          ar: "يقيم اعتماد قبل أن يصبح دينًا طويلًا.",
          en: "A dependency is evaluated before becoming long debt.",
        },
        nodeIndex: 0,
        payload: "Evaluate →",
      },
      {
        title: {
          ar: "2 · إضافة مقيدة (Constrained Add)",
          en: "2 · Constrained Add",
        },
        body: {
          ar: "يضاف اعتماد مقيد إصدار لا فرع متحرك.",
          en: "A version-constrained dependency adds, not a moving branch.",
        },
        nodeIndex: 1,
        payload: "Add →",
      },
      {
        title: {
          ar: "3 · القفل (Lock)",
          en: "3 · Lock",
        },
        body: {
          ar: "يقفل اعتماديات دقيقة لبناء قابل لإعادة إنتاج.",
          en: "Exact dependencies lock for reproducible builds.",
        },
        nodeIndex: 2,
        payload: "Lock →",
      },
      {
        title: {
          ar: "4 · بناء وحدة (Module Build)",
          en: "4 · Module Build",
        },
        body: {
          ar: "تبنى وحدة بحدود واضحة وتغيير محلي.",
          en: "A module builds with clear boundaries and local change.",
        },
        nodeIndex: 3,
        payload: "Build →",
      },
      {
        title: {
          ar: "5 · تحديث مقصود (Deliberate Update)",
          en: "5 · Deliberate Update",
        },
        body: {
          ar: "يحدث اعتماد بقرار مراجع مختبر لا انزلاق صامت.",
          en: "A dependency updates by reviewed tested decision, not silent drift.",
        },
        nodeIndex: 4,
        payload: "Update ✓",
      },
    ],
  },
  "ios-swift/ios-ci-cd-signing-testflight": {
    title: {
      ar: "محاكاة: رحلة بناء إلى TestFlight (Build to TestFlight Simulation)",
      en: "Simulation: a build journey to TestFlight",
    },
    intro: {
      ar: "تتبّع تغيير كود من دفع حتى مختبرين: كل محطة خطوة إصدار، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a code change from push to testers: each station is a release step; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "دفع ووسم (Push & Tag)",
          en: "Push & Tag",
        },
        role: {
          ar: "مصدر معلن قابل لتتبع",
          en: "Declared traceable source",
        },
        detail: {
          ar: "يدفع كود ويوسم إصدار برقم بناء متزايد فيرتبط بناء قادم بمصدر دقيق. بناء غامض بلا وسم لا يتتبع عطل مختبر.",
          en: "Code pushes and a release tags with increasing build number, binding the coming build to exact source. A mysterious untagged build cannot trace a tester defect.",
        },
        examples: ["Git Tag", "Build Number"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "بناء واختبار (Build & Test)",
          en: "Build & Test",
        },
        role: {
          ar: "بوابة نجاح آلية",
          en: "Automated success gate",
        },
        detail: {
          ar: "خط أنابيب يثبت اعتماديات مقيدة ويبني ويشغل اختبارات وحدة وواجهة حرجة. فشل يوقف أرشفة قبل مختبرين.",
          en: "The pipeline installs locked dependencies, builds, and runs unit and critical UI tests. Failure stops archiving before testers.",
        },
        examples: ["CI", "Tests"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "أرشفة وتوقيع (Archive & Sign)",
          en: "Archive & Sign",
        },
        role: {
          ar: "شهادة وملف تعريف",
          en: "Certificate and profile",
        },
        detail: {
          ar: "يؤرشف بناء إصدار ويوقّع بشهادة توزيع وملف تعريف قدرات مطابقة من أسرار CI مشفرة. لا مفاتيح في مستودع كود.",
          en: "The release build archives and signs with a distribution certificate and capability-matching profile from encrypted CI secrets. No keys in the code repository.",
        },
        examples: ["Signing", "Provisioning"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "رفع ومعالجة (Upload & Process)",
          en: "Upload & Process",
        },
        role: {
          ar: "فحص متجر أولي",
          en: "Initial store checks",
        },
        detail: {
          ar: "يرفع بناء App Store Connect فيعالج ويفحص تشفيرًا وقدرات وترقيمًا. رفض معالجة يقرأ سببه ويصلح مصدره برقم جديد.",
          en: "The build uploads to App Store Connect, processing and checking encryption, capabilities, and numbering. A processing rejection's reason is read and its source fixed under a new number.",
        },
        examples: ["App Store Connect", "Processing"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "مختبرون وملاحظات (Testers & Notes)",
          en: "Testers & Notes",
        },
        role: {
          ar: "فحص موجه قابل لتتبع",
          en: "Guided traceable checking",
        },
        detail: {
          ar: "يصل بناء TestFlight بملاحظات ما تغير وما يفحص وقيود معروفة. تعليق مختبر برقم بناء يتتبع لمصدر وسم دقيق.",
          en: "The build reaches TestFlight with notes on what changed, what to check, and known limitations. Tester feedback with build number traces to exact tagged source.",
        },
        examples: ["TestFlight", "Feedback"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دفع ووسم (Push & Tag)",
          en: "1 · Push & Tag",
        },
        body: {
          ar: "يبدأ إصدار من مصدر موسوم قابل لتتبع.",
          en: "A release starts from tagged traceable source.",
        },
        nodeIndex: 0,
        payload: "Push →",
      },
      {
        title: {
          ar: "2 · بناء واختبار (Build & Test)",
          en: "2 · Build & Test",
        },
        body: {
          ar: "يجتاز بناء بوابة اختبار آلية أو يتوقف.",
          en: "The build passes an automated test gate or stops.",
        },
        nodeIndex: 1,
        payload: "Test →",
      },
      {
        title: {
          ar: "3 · أرشفة وتوقيع (Archive & Sign)",
          en: "3 · Archive & Sign",
        },
        body: {
          ar: "يوقّع أرشيف إصدار بأسرار محمية خارج مصدر.",
          en: "A release archive signs with protected secrets outside source.",
        },
        nodeIndex: 2,
        payload: "Sign →",
      },
      {
        title: {
          ar: "4 · رفع ومعالجة (Upload & Process)",
          en: "4 · Upload & Process",
        },
        body: {
          ar: "يعالج بناء مرفوع ويفحص قبل مختبرين.",
          en: "An uploaded build processes and checks before testers.",
        },
        nodeIndex: 3,
        payload: "Upload →",
      },
      {
        title: {
          ar: "5 · مختبرون وملاحظات (Testers & Notes)",
          en: "5 · Testers & Notes",
        },
        body: {
          ar: "يفحص مختبرون بناء موجهًا قابلًا لتتبع مصدره.",
          en: "Testers check a guided build traceable to its source.",
        },
        nodeIndex: 4,
        payload: "Testers ✓",
      },
    ],
  },
  "ios-swift/ios-app-store-release-review": {
    title: {
      ar: "محاكاة: رحلة إطلاق متجر (Store Launch Simulation)",
      en: "Simulation: a store launch journey",
    },
    intro: {
      ar: "تتبّع بناء مختبرًا من صفحة متجر حتى إطلاق تدريجي مراقب: كل محطة بوابة إطلاق، وانقر أي محطة لترى قاعدتها وخطأها الشائع.",
      en: "Follow a tested build from store page to monitored phased launch: each station is a launch gate; click any station for its rule and common mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "صفحة صادقة (Honest Page)",
          en: "Honest Page",
        },
        role: {
          ar: "وعد يطابق تطبيقًا",
          en: "A promise matching the app",
        },
        detail: {
          ar: "اسم ووصف ولقطات عربية وإنجليزية من تطبيق فعلي بميزات موجودة. وعد كاذب يرفض مراجعة ويكسر ثقة معًا.",
          en: "Name, description, and Arabic and English screenshots from the actual app with existing features. A false promise fails review and breaks trust together.",
        },
        examples: ["Screenshots", "Description"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "خصوصية مطابقة (Matching Privacy)",
          en: "Matching Privacy",
        },
        role: {
          ar: "تصريح يطابق سلوكًا",
          en: "Declaration matching behavior",
        },
        detail: {
          ar: "تصريح بيانات وبيان خصوصية وسياسة تطابق جمعًا فعليًا ومكتبات مدمجة. SDK خفي جمعًا مسؤولية تطبيق يدمجه.",
          en: "Data declaration, privacy manifest, and policy match actual collection and integrated libraries. An SDK's hidden collection is the integrating app's responsibility.",
        },
        examples: ["Manifest", "Declaration"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "خريطة مراجع (Reviewer Map)",
          en: "Reviewer Map",
        },
        role: {
          ar: "حساب ومسارات فحص",
          en: "Account and check paths",
        },
        detail: {
          ar: "حساب تجريبي ممتلئ وملاحظات مسارات وسبب أذونات يقود مراجعًا لميزة رئيسية. غموض وصول يرفض تطبيقًا كاملًا.",
          en: "A filled demo account and notes with paths and permission reasons guide a reviewer to the main feature. Access ambiguity rejects a complete app.",
        },
        examples: ["Demo Account", "Notes"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "موافقة وإطلاق تدريجي (Approval & Phasing)",
          en: "Approval & Phasing",
        },
        role: {
          ar: "نسب متزايدة قابلة إيقاف",
          en: "Growing pausable percentages",
        },
        detail: {
          ar: "بناء مختبر ناجح نفسه يطلق تدريجيًا لنسب مستخدمين متزايدة. عطل مبكر يوقف انتشارًا قبل كل مستخدمين.",
          en: "The same successful tested build releases phased to growing user percentages. An early defect pauses spread before all users.",
        },
        examples: ["Phased Release", "Tested Build"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "مراقبة وإصلاح (Monitor & Fix)",
          en: "Monitor & Fix",
        },
        role: {
          ar: "انهيار وتقييم ودعم",
          en: "Crashes, ratings, support",
        },
        detail: {
          ar: "مراقبة أول أيام بعتبات إيقاف وردود تقييم ودعم وإصلاح مختبر سريع عند عطل حرج. إطلاق مسؤولية مستمرة لا زر ونسيان.",
          en: "Early-days monitoring with pause thresholds, rating replies, support, and a tested rapid fix on critical defect. Launch is continuing responsibility, not a button and forgetting.",
        },
        examples: ["Crashes", "Ratings"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صفحة صادقة (Honest Page)",
          en: "1 · Honest Page",
        },
        body: {
          ar: "تعد صفحة متجر بما يقدمه تطبيق فعلًا فقط.",
          en: "The store page promises only what the app actually delivers.",
        },
        nodeIndex: 0,
        payload: "Page →",
      },
      {
        title: {
          ar: "2 · خصوصية مطابقة (Matching Privacy)",
          en: "2 · Matching Privacy",
        },
        body: {
          ar: "يطابق تصريح خصوصية سلوكًا فعليًا ومكتبات.",
          en: "Privacy declaration matches actual behavior and libraries.",
        },
        nodeIndex: 1,
        payload: "Privacy →",
      },
      {
        title: {
          ar: "3 · خريطة مراجع (Reviewer Map)",
          en: "3 · Reviewer Map",
        },
        body: {
          ar: "يجد مراجع ميزة ويفهم أذونات بلا تعثر.",
          en: "The reviewer finds the feature and understands permissions without stumbling.",
        },
        nodeIndex: 2,
        payload: "Review →",
      },
      {
        title: {
          ar: "4 · موافقة وإطلاق تدريجي (Approval & Phasing)",
          en: "4 · Approval & Phasing",
        },
        body: {
          ar: "يطلق بناء مختبر تدريجيًا لا دفعة عمياء كاملة.",
          en: "A tested build launches phased, not one blind full batch.",
        },
        nodeIndex: 3,
        payload: "Launch →",
      },
      {
        title: {
          ar: "5 · مراقبة وإصلاح (Monitor & Fix)",
          en: "5 · Monitor & Fix",
        },
        body: {
          ar: "يراقب إطلاق ويصلح عطلًا مبكرًا ببناء مختبر.",
          en: "Launch is monitored and an early defect fixed with a tested build.",
        },
        nodeIndex: 4,
        payload: "Monitor ✓",
      },
    ],
  },
  "ios-swift/ios-capstone-production-app": {
    title: {
      ar: "محاكاة: رحلة مشروع ختامي (Capstone Journey Simulation)",
      en: "Simulation: a capstone journey",
    },
    intro: {
      ar: "تتبّع مشروعًا ختاميًا من شريحة عمودية حتى تسليم أدلة: كل محطة بوابة روبرك، وانقر أي محطة لترى دليلها وخصمها المعلن.",
      en: "Follow a capstone from vertical slice to evidence submission: each station is a rubric gate; click any station for its evidence and declared deduction.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "شريحة عمودية (Vertical Slice)",
          en: "Vertical Slice",
        },
        role: {
          ar: "تكامل مثبت مبكرًا",
          en: "Integration proven early",
        },
        detail: {
          ar: "دخول وقائمة شبكة وحفظ واختبار وTestFlight مبكر يثبت كل طبقات نظام. شاشات كثيرة بلا تكامل تنهار دمجًا متأخرًا.",
          en: "Sign-in, network list, storage, a test, and early TestFlight prove all system layers. Many screens without integration collapse at late merging.",
        },
        examples: ["Slice", "TestFlight"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "توسع موزون (Weighted Expansion)",
          en: "Weighted Expansion",
        },
        role: {
          ar: "ميزات بوزن روبرك",
          en: "Features by rubric weight",
        },
        detail: {
          ar: "بحث وودجت وحركة وإتاحة كاملة بترتيب وزن ومخاطرة لا حماس لحظي. تقييم ذاتي منتصف يوجه وقتًا متبقيًا.",
          en: "Search, widget, motion, and full accessibility ordered by weight and risk, not momentary enthusiasm. Mid-project self-assessment directs remaining time.",
        },
        examples: ["Rubric", "Risk"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "مرور جودة (Quality Pass)",
          en: "Quality Pass",
        },
        role: {
          ar: "عربية وإتاحة وأمن وأداء",
          en: "Arabic, accessibility, security, performance",
        },
        detail: {
          ar: "مرور كامل VoiceOver وخط ضخم وخصوصية وأسرار وقياس أداء جهاز قديم. معايير قبول أرقام ومهام وتقارير قابلة إعادة فحص.",
          en: "A full pass of VoiceOver, huge text, privacy, secrets, and old-device performance measurement. Acceptance criteria are numbers, tasks, and re-checkable reports.",
        },
        examples: ["A11y", "Privacy", "Perf"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "تجميد وإصدار (Freeze & Release)",
          en: "Freeze & Release",
        },
        role: {
          ar: "بناء مختبر نفسه",
          en: "The same tested build",
        },
        detail: {
          ar: "تجميد ميزات وإصلاح عيوب فقط وبناء TestFlight ناجح أساس متجر صادق. ميزة ليلة تسليم تكسر ثقة مثبتة.",
          en: "Feature freeze, defect fixes only, and a successful TestFlight build grounding an honest store. A submission-night feature breaks proven trust.",
        },
        examples: ["Freeze", "Store"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "حزمة أدلة (Evidence Bundle)",
          en: "Evidence Bundle",
        },
        role: {
          ar: "تسليم يعاد فحصه",
          en: "Re-checkable submission",
        },
        detail: {
          ar: "مستودع موسوم وتقارير اختبارات وقياس وصفحة متجر ووثيقة قرارات وحدود. عمل بلا دليل لا يأخذ نقاط محوره.",
          en: "A tagged repository, test and measurement reports, store page, and decisions and limitations document. Work without evidence earns no axis points.",
        },
        examples: ["Evidence", "Rubric 100"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شريحة عمودية (Vertical Slice)",
          en: "1 · Vertical Slice",
        },
        body: {
          ar: "تثبت شريحة كاملة تكامل نظام قبل توسع.",
          en: "A complete slice proves system integration before expansion.",
        },
        nodeIndex: 0,
        payload: "Slice →",
      },
      {
        title: {
          ar: "2 · توسع موزون (Weighted Expansion)",
          en: "2 · Weighted Expansion",
        },
        body: {
          ar: "يتوسع مشروع بوزن ومخاطرة معلنين.",
          en: "The project expands by declared weight and risk.",
        },
        nodeIndex: 1,
        payload: "Expand →",
      },
      {
        title: {
          ar: "3 · مرور جودة (Quality Pass)",
          en: "3 · Quality Pass",
        },
        body: {
          ar: "يفحص مرور جودة كل محاور روبرك بدليل.",
          en: "A quality pass checks every rubric axis with evidence.",
        },
        nodeIndex: 2,
        payload: "Pass →",
      },
      {
        title: {
          ar: "4 · تجميد وإصدار (Freeze & Release)",
          en: "4 · Freeze & Release",
        },
        body: {
          ar: "يجمد مشروع ويصدر بناء مختبرًا نفسه.",
          en: "The project freezes and releases the same tested build.",
        },
        nodeIndex: 3,
        payload: "Release →",
      },
      {
        title: {
          ar: "5 · حزمة أدلة (Evidence Bundle)",
          en: "5 · Evidence Bundle",
        },
        body: {
          ar: "يسلم مشروع بأدلة يعيد مراجع فحصها بنفسه.",
          en: "The project submits with evidence a reviewer re-checks personally.",
        },
        nodeIndex: 4,
        payload: "Submit ✓",
      },
    ],
  },
};
