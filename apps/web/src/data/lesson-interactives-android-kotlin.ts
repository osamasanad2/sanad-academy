import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Native Android (Kotlin) lesson simulations: one interactive
 * per lesson, keyed by `${courseSlug}/${lessonSlug}` like the main registry.
 */
export const androidKotlinInteractives: Record<string, LessonInteractive> = {
  "android-kotlin/android-mental-model-studio-first-app": {
    title: {
      ar: "محاكاة: رحلة تشغيل تطبيق أندرويد (App Launch Simulation)",
      en: "Simulation: an Android app launch journey",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع نقرة أيقونة تطبيقك حتى أول إطار مرسوم: كل محطة طبقة من طبقات المنظومة، وانقر أي محطة لترى مسؤوليتها.",
      en: "Play the simulation and follow a tap on your app icon to the first drawn frame: each station is a system layer; click any station to see its responsibility.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المشغّل (Launcher)",
          en: "Launcher",
        },
        role: {
          ar: "نقرة المستخدم تبدأ كل شيء",
          en: "The user tap starts everything",
        },
        detail: {
          ar: "المشغّل يرسل نية (Intent) للنظام لبدء نشاطك الرئيسي المعلن في المانيفست بفئة LAUNCHER.",
          en: "The launcher sends an intent to the system to start your main activity declared with the LAUNCHER category.",
        },
        examples: ["Intent", "MAIN / LAUNCHER"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "عملية التطبيق (App Process)",
          en: "App Process",
        },
        role: {
          ar: "عزل بهوية وذاكرة خاصة",
          en: "Isolation with own identity and memory",
        },
        detail: {
          ar: "النظام ينشئ عملية بهوية Linux خاصة وصندوق رمل، أو يعيد استخدام عملية قائمة إن وجدت.",
          en: "The system creates a process with its own Linux UID and sandbox, or reuses an existing one.",
        },
        examples: ["UID", "Sandbox", "Zygote"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "وقت التشغيل (ART)",
          en: "ART Runtime",
        },
        role: {
          ar: "تحميل الشيفرة وتنفيذها",
          en: "Loading and executing code",
        },
        detail: {
          ar: "ART يحمّل بايت كود DEX ويترجمه أو ينفّذه، وينشئ كائن التطبيق Application قبل أي نشاط.",
          en: "ART loads DEX bytecode, compiles or interprets it, and creates the Application object before any activity.",
        },
        examples: ["DEX", "JIT / AOT"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "النشاط (Activity)",
          en: "Activity",
        },
        role: {
          ar: "دورة حياة الشاشة تبدأ",
          en: "The screen lifecycle begins",
        },
        detail: {
          ar: "النظام ينادي onCreate ثم onStart ثم onResume؛ هنا تركّب واجهة Compose بـsetContent.",
          en: "The system calls onCreate, onStart, then onResume; here you mount Compose UI with setContent.",
        },
        examples: ["onCreate", "setContent"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "أول إطار (First Frame)",
          en: "First Frame",
        },
        role: {
          ar: "القياس والتخطيط والرسم",
          en: "Measure, layout, draw",
        },
        detail: {
          ar: "Compose يقيس العناصر ويرتبها ويرسم أول إطار؛ زمن الوصول إليه هو بدء التشغيل البارد الذي يقيسه المستخدم.",
          en: "Compose measures, lays out, and draws the first frame; time to it is the cold start users feel.",
        },
        examples: ["Cold Start", "16ms Frame"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المشغّل (Launcher)",
          en: "1 · Launcher",
        },
        body: {
          ar: "نقرت الأيقونة؛ المشغّل يطلب من النظام تشغيل نشاطك الرئيسي.",
          en: "You tapped the icon; the launcher asks the system to start your main activity.",
        },
        nodeIndex: 0,
        payload: "Intent →",
      },
      {
        title: {
          ar: "2 · عملية التطبيق (App Process)",
          en: "2 · App Process",
        },
        body: {
          ar: "وُلدت عملية معزولة لتطبيقك؛ لا ترى ملفات غيرها.",
          en: "An isolated process is born for your app; it cannot see others' files.",
        },
        nodeIndex: 1,
        payload: "UID →",
      },
      {
        title: {
          ar: "3 · وقت التشغيل (ART)",
          en: "3 · ART Runtime",
        },
        body: {
          ar: "الشيفرة تُحمّل وتُهيأ؛ كائن التطبيق أول ما يعيش.",
          en: "Code loads and initializes; the Application object lives first.",
        },
        nodeIndex: 2,
        payload: "DEX →",
      },
      {
        title: {
          ar: "4 · النشاط (Activity)",
          en: "4 · Activity",
        },
        body: {
          ar: "النظام ينادي onCreate؛ تركّب واجهتك داخل الشاشة.",
          en: "The system calls onCreate; you mount your UI in the screen.",
        },
        nodeIndex: 3,
        payload: "onCreate →",
      },
      {
        title: {
          ar: "5 · أول إطار (First Frame)",
          en: "5 · First Frame",
        },
        body: {
          ar: "ظهر أول إطار؛ كلما قصرت الرحلة شعر المستخدم بالسرعة.",
          en: "The first frame appears; the shorter the journey, the faster it feels.",
        },
        nodeIndex: 4,
        payload: "Cold Start →",
      },
    ],
  },
  "android-kotlin/kotlin-essentials-android": {
    title: {
      ar: "محاكاة: رحلة قيمة قد تغيب (Nullable Value Simulation)",
      en: "Simulation: a possibly absent value journey",
    },
    intro: {
      ar: "تتبّع درجة طالب قد لا تُصحح بعد من مصدر البيانات حتى العرض: كل محطة قرار معالجة، وانقرها لترى بدائلها.",
      en: "Follow a possibly ungraded student score from data source to display: each station is a handling decision; click it to see alternatives.",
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
          ar: "بيانات خارجية ناقصة بطبيعتها",
          en: "External data is incomplete by nature",
        },
        detail: {
          ar: "الشبكة وقاعدة البيانات وإدخال المستخدم مصادر غياب طبيعية؛ لا تفترض اكتمالها أبدًا.",
          en: "Network, database, and user input are natural absence sources; never assume completeness.",
        },
        examples: ["JSON", "User Input"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "النوع (Type)",
          en: "Type",
        },
        role: {
          ar: "String? يعلن الغياب بصدق",
          en: "String? declares absence honestly",
        },
        detail: {
          ar: "إعلان النوع قابلًا للغياب ينقل المشكلة من انهيار وقت تشغيل إلى قرار وقت ترجمة.",
          en: "Declaring the type nullable moves the problem from runtime crash to compile-time decision.",
        },
        examples: ["Int?", "String?"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الوصول الآمن (Safe Call)",
          en: "Safe Call",
        },
        role: {
          ar: "?. ينشر الغياب بهدوء",
          en: "?. propagates absence quietly",
        },
        detail: {
          ar: "الوصول الآمن يعطي غائبًا عند غياب الأصل دون انهيار، مناسب للسلاسل الاختيارية.",
          en: "Safe call yields absent when the source is absent without crashing, suiting optional chains.",
        },
        examples: ["?.length", "?.let"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "البديل (Fallback)",
          en: "Fallback",
        },
        role: {
          ar: "?: قيمة عرض محترمة",
          en: "?: a respectable display value",
        },
        detail: {
          ar: "عامل البديل يحوّل الغياب إلى نص أو قيمة يفهمها المستخدم بدل فراغ أو انهيار.",
          en: "The Elvis operator turns absence into text or a value users understand instead of blank or crash.",
        },
        examples: ['?: "—"', "?: 0"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض (Display)",
          en: "Display",
        },
        role: {
          ar: "واجهة صادقة بلا مفاجآت",
          en: "An honest UI without surprises",
        },
        detail: {
          ar: "الواجهة تعرض الحالة الحقيقية؛ صدق النموذج يمنع فئة كاملة من انهيارات الإنتاج.",
          en: "The UI shows the true state; model honesty prevents a whole class of production crashes.",
        },
        examples: ["Compose Text", "UiState"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المصدر (Source)",
          en: "1 · Source",
        },
        body: {
          ar: "وصلت درجة غائبة من الخادم؛ الغياب معلومة لا عطل.",
          en: "An absent score arrived from the server; absence is information, not a fault.",
        },
        nodeIndex: 0,
        payload: "JSON →",
      },
      {
        title: {
          ar: "2 · النوع (Type)",
          en: "2 · Type",
        },
        body: {
          ar: "النوع يقول: قد أغيب؛ المترجم يطالبك بخطة.",
          en: "The type says: I may be absent; the compiler demands a plan.",
        },
        nodeIndex: 1,
        payload: "Int? →",
      },
      {
        title: {
          ar: "3 · الوصول الآمن (Safe Call)",
          en: "3 · Safe Call",
        },
        body: {
          ar: "حاولنا القراءة بأمان؛ الغياب مرّ دون انهيار.",
          en: "We read safely; absence passed without a crash.",
        },
        nodeIndex: 2,
        payload: "?.length →",
      },
      {
        title: {
          ar: "4 · البديل (Fallback)",
          en: "4 · Fallback",
        },
        body: {
          ar: "الغياب صار «لم يُصحَّح بعد»؛ المستخدم يفهم الحالة.",
          en: "Absence became 'not graded yet'; the user understands the state.",
        },
        nodeIndex: 3,
        payload: '?: "—" →',
      },
      {
        title: {
          ar: "5 · العرض (Display)",
          en: "5 · Display",
        },
        body: {
          ar: "ظهرت الحالة بصدق؛ لا انهيار ولا فراغ محيّر.",
          en: "The state shows honestly; no crash, no confusing blank.",
        },
        nodeIndex: 4,
        payload: "Compose Text →",
      },
    ],
  },
  "android-kotlin/activity-lifecycle-intents-manifest": {
    title: {
      ar: "محاكاة: تدوير الجهاز وإعادة الإنشاء (Rotation Simulation)",
      en: "Simulation: device rotation and recreation",
    },
    intro: {
      ar: "تتبّع ما يحدث لشاشتك عند التدوير: كل محطة مرحلة دورة حياة، وانقرها لترى ما ينجو وما يموت.",
      en: "Follow what happens to your screen on rotation: each station is a lifecycle phase; click it to see what survives and what dies.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التفاعل (Resumed)",
          en: "Resumed",
        },
        role: {
          ar: "شاشة مرئية تستقبل اللمس",
          en: "Visible screen receiving touches",
        },
        detail: {
          ar: "في onResume الشاشة في المقدمة؛ الحالة في الذاكرة والحزمة المحفوظة محدثة عند كل تغيير صغير.",
          en: "In onResume the screen is foreground; state is in memory and the saved bundle updates on each small change.",
        },
        examples: ["onResume", "Foreground"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "التدوير (Rotation)",
          en: "Rotation",
        },
        role: {
          ar: "تغيير إعدادات يبدأ",
          en: "A configuration change begins",
        },
        detail: {
          ar: "التدوير تغيير إعدادات؛ النظام يقرر إعادة إنشاء النشاط بموارد الاتجاه الجديد افتراضيًا.",
          en: "Rotation is a configuration change; the system recreates the activity with new-orientation resources by default.",
        },
        examples: ["Configuration Change"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الحفظ (Save State)",
          en: "Save State",
        },
        role: {
          ar: "حزمة صغيرة تُكتب",
          en: "A small bundle is written",
        },
        detail: {
          ar: "onSaveInstanceState يكتب الحالة الصغيرة المعلنة؛ rememberSaveable وSavedStateHandle يشاركان هنا.",
          en: "onSaveInstanceState writes declared small state; rememberSaveable and SavedStateHandle participate here.",
        },
        examples: ["SavedState", "Bundle"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "التدمير (Destroy)",
          en: "Destroy",
        },
        role: {
          ar: "النشاط القديم يموت",
          en: "The old activity dies",
        },
        detail: {
          ar: "onPause ثم onStop ثم onDestroy؛ كائنات الشاشة القديمة تُجمع، وViewModel وحده ينجو من هذه الجولة.",
          en: "onPause, onStop, onDestroy; old screen objects are collected, and only the ViewModel survives this round.",
        },
        examples: ["onDestroy", "ViewModel Survives"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "إعادة الإنشاء (Recreate)",
          en: "Recreate",
        },
        role: {
          ar: "شاشة جديدة بحالة مستعادة",
          en: "New screen with restored state",
        },
        detail: {
          ar: "onCreate جديد يستلم الحزمة المحفوظة؛ الواجهة تُرسم بالحالة المستعادة كأن شيئًا لم يحدث.",
          en: "A new onCreate receives the saved bundle; UI draws with restored state as if nothing happened.",
        },
        examples: ["onCreate", "Restore"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التفاعل (Resumed)",
          en: "1 · Resumed",
        },
        body: {
          ar: "المستخدم يكتب بحثه؛ الحالة حية في الذاكرة.",
          en: "The user types a search; state lives in memory.",
        },
        nodeIndex: 0,
        payload: "onResume →",
      },
      {
        title: {
          ar: "2 · التدوير (Rotation)",
          en: "2 · Rotation",
        },
        body: {
          ar: "دوّر الجهاز؛ النظام يستعد لإعادة بناء الشاشة.",
          en: "The device rotates; the system prepares to rebuild the screen.",
        },
        nodeIndex: 1,
        payload: "Configuration Change →",
      },
      {
        title: {
          ar: "3 · الحفظ (Save State)",
          en: "3 · Save State",
        },
        body: {
          ar: "نص البحث والعداد يُكتبان في الحزمة المحفوظة.",
          en: "Search text and counter are written to the saved bundle.",
        },
        nodeIndex: 2,
        payload: "SavedState →",
      },
      {
        title: {
          ar: "4 · التدمير (Destroy)",
          en: "4 · Destroy",
        },
        body: {
          ar: "مات النشاط القديم؛ ViewModel والحزمة باقيان.",
          en: "The old activity died; ViewModel and bundle remain.",
        },
        nodeIndex: 3,
        payload: "onDestroy →",
      },
      {
        title: {
          ar: "5 · إعادة الإنشاء (Recreate)",
          en: "5 · Recreate",
        },
        body: {
          ar: "ظهرت الشاشة بالاتجاه الجديد والنص كما كان.",
          en: "The screen appears in the new orientation with text intact.",
        },
        nodeIndex: 4,
        payload: "onCreate →",
      },
    ],
  },
  "android-kotlin/compose-state-recomposition": {
    title: {
      ar: "محاكاة: نقرة تعيد تركيب الشاشة (Recomposition Simulation)",
      en: "Simulation: a tap recomposing the screen",
    },
    intro: {
      ar: "تتبّع نقرة زر من الحدث حتى الرسم: كل محطة مرحلة تدفق أحادي الاتجاه، وانقرها لترى من يملك ماذا.",
      en: "Follow a button tap from event to drawing: each station is a unidirectional-flow phase; click it to see who owns what.",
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
          ar: "نقرة تصعد للأب",
          en: "A tap flows up to the parent",
        },
        detail: {
          ar: "المكوّن عديم الحالة لا يغيّر شيئًا بنفسه؛ يبلّغ الحدث لمالك الحالة عبر لامبدا.",
          en: "The stateless component changes nothing itself; it reports the event to the state owner via lambda.",
        },
        examples: ["onClick", "Lambda"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "تحديث الحالة (State Update)",
          en: "State Update",
        },
        role: {
          ar: "مصدر حقيقة واحد يتغير",
          en: "One source of truth changes",
        },
        detail: {
          ar: "المالك يحدّث الحالة بقيمة جديدة؛ لا نسخ متضاربة لأن الحقيقة في مكان واحد.",
          en: "The owner updates state with a new value; no conflicting copies because truth lives in one place.",
        },
        examples: ["mutableStateOf", "ViewModel"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "إبطال القرّاء (Invalidation)",
          en: "Invalidation",
        },
        role: {
          ar: "من قرأ الحالة يُعلَّم",
          en: "Readers of the state are marked",
        },
        detail: {
          ar: "Compose يعرف أي مكوّنات قرأت هذه الحالة فيعلّمها لإعادة التركيب دون غيرها.",
          en: "Compose knows which components read this state and marks only them for recomposition.",
        },
        examples: ["Snapshot State"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "إعادة التركيب (Recomposition)",
          en: "Recomposition",
        },
        role: {
          ar: "تنفيذ المتأثر وتخطي الثابت",
          en: "Executing affected, skipping stable",
        },
        detail: {
          ar: "الدوال المتأثرة تُنفّذ بمدخلات جديدة، والثابتة غير المتغيرة تُتخطى توفيرًا للعمل.",
          en: "Affected functions execute with new inputs; stable unchanged ones are skipped to save work.",
        },
        examples: ["Skipping", "Stability"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرسم (Draw)",
          en: "Draw",
        },
        role: {
          ar: "إطار جديد على الشاشة",
          en: "A new frame on screen",
        },
        detail: {
          ar: "التخطيط والرسم ينتجان إطارًا جديدًا خلال ميزانية الإطار؛ المستخدم يرى نتيجة نقرته فورًا.",
          en: "Layout and draw produce a new frame within the frame budget; the user sees the tap result instantly.",
        },
        examples: ["16ms", "Frame"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحدث (Event)",
          en: "1 · Event",
        },
        body: {
          ar: "نقرت الزر؛ الحدث صعد لمالك الحالة.",
          en: "You tapped the button; the event flowed up to the state owner.",
        },
        nodeIndex: 0,
        payload: "onClick →",
      },
      {
        title: {
          ar: "2 · تحديث الحالة (State Update)",
          en: "2 · State Update",
        },
        body: {
          ar: "تغيرت الحالة مرة واحدة في مكانها المعلن.",
          en: "State changed once in its declared home.",
        },
        nodeIndex: 1,
        payload: "mutableStateOf →",
      },
      {
        title: {
          ar: "3 · إبطال القرّاء (Invalidation)",
          en: "3 · Invalidation",
        },
        body: {
          ar: "عُلّمت المكونات القارئة فقط؛ البقية نائمة.",
          en: "Only reading components are marked; the rest sleep.",
        },
        nodeIndex: 2,
        payload: "Snapshot State →",
      },
      {
        title: {
          ar: "4 · إعادة التركيب (Recomposition)",
          en: "4 · Recomposition",
        },
        body: {
          ar: "أُعيد تركيب المتأثر وتُخطي الثابت غير المتغير.",
          en: "Affected recomposed; stable unchanged skipped.",
        },
        nodeIndex: 3,
        payload: "Skipping →",
      },
      {
        title: {
          ar: "5 · الرسم (Draw)",
          en: "5 · Draw",
        },
        body: {
          ar: "ظهر الإطار الجديد؛ اكتملت رحلة النقرة.",
          en: "The new frame appears; the tap journey completes.",
        },
        nodeIndex: 4,
        payload: "16ms →",
      },
    ],
  },
  "android-kotlin/compose-layout-material3-theming": {
    title: {
      ar: "محاكاة: قياس بطاقة ورسمها (Layout Measurement Simulation)",
      en: "Simulation: measuring and drawing a card",
    },
    intro: {
      ar: "تتبّع بطاقة من قيود الشاشة حتى الرسم: كل محطة مرحلة مرور التخطيط الواحد، وانقرها لترى قرارها.",
      en: "Follow a card from screen constraints to drawing: each station is a single-pass layout phase; click it to see its decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "القيود (Constraints)",
          en: "Constraints",
        },
        role: {
          ar: "الشاشة تفرض حدود الحجم",
          en: "The screen imposes size bounds",
        },
        detail: {
          ar: "الأب يمرر أدنى وأقصى عرض وارتفاع؛ الابن لا يستطيع تجاوزها مهما طلبت معدّلاته.",
          en: "The parent passes min/max width and height; the child cannot exceed them whatever its modifiers ask.",
        },
        examples: ["maxWidth", "maxHeight"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "المعدّلات (Modifiers)",
          en: "Modifiers",
        },
        role: {
          ar: "سلسلة بترتيب مقصود",
          en: "A chain in deliberate order",
        },
        detail: {
          ar: "الحشو والخلفية والعرض الكامل تُطبق بترتيب الكتابة من الخارج إلى الداخل.",
          en: "Padding, background, and full width apply in written order, outside-in.",
        },
        examples: ["fillMaxWidth", "padding"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "قياس الأبناء (Measure Children)",
          en: "Measure Children",
        },
        role: {
          ar: "عمود يقيس نصوصه وزرّه",
          en: "Column measures its texts and button",
        },
        detail: {
          ar: "العمود يقيس كل ابن بقيود معدّلة ويجمع الارتفاعات والمسافات ليحسب حجمه.",
          en: "The column measures each child with adjusted constraints and sums heights and spacing for its size.",
        },
        examples: ["Column", "Intrinsic Size"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "الوضع (Placement)",
          en: "Placement",
        },
        role: {
          ar: "الأب يضع كل ابن بموضعه",
          en: "The parent places each child",
        },
        detail: {
          ar: "بعد معرفة الأحجام يضع الأب كل ابن بإحداثياته؛ لا إعادة قياس في هذا المرور الواحد.",
          en: "Knowing sizes, the parent places each child at coordinates; no re-measurement in this single pass.",
        },
        examples: ["place()", "Alignment"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرسم (Draw)",
          en: "Draw",
        },
        role: {
          ar: "ألوان السمة على الشاشة",
          en: "Theme colors on screen",
        },
        detail: {
          ar: "الرسم يستخدم أدوار السمة الحالية؛ تبديل الوضع الليلي يعيد الرسم بأدوار أخرى دون قياس جديد غالبًا.",
          en: "Drawing uses current theme roles; toggling dark mode redraws with other roles, usually without new measurement.",
        },
        examples: ["MaterialTheme", "Dark Mode"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القيود (Constraints)",
          en: "1 · Constraints",
        },
        body: {
          ar: "وصلت قيود الشاشة؛ البطاقة تعرف حدودها.",
          en: "Screen constraints arrive; the card knows its bounds.",
        },
        nodeIndex: 0,
        payload: "maxWidth →",
      },
      {
        title: {
          ar: "2 · المعدّلات (Modifiers)",
          en: "2 · Modifiers",
        },
        body: {
          ar: "طُبقت المعدّلات بترتيبها؛ الحشو خارج الخلفية كما كُتب.",
          en: "Modifiers applied in order; padding outside background as written.",
        },
        nodeIndex: 1,
        payload: "fillMaxWidth →",
      },
      {
        title: {
          ar: "3 · قياس الأبناء (Measure Children)",
          en: "3 · Measure Children",
        },
        body: {
          ar: "قاس العمود أبناءه وجمع حجم البطاقة الكلي.",
          en: "The column measured children and summed the card's total size.",
        },
        nodeIndex: 2,
        payload: "Column →",
      },
      {
        title: {
          ar: "4 · الوضع (Placement)",
          en: "4 · Placement",
        },
        body: {
          ar: "وُضع كل عنصر بموضعه النهائي داخل البطاقة.",
          en: "Each element placed at its final position in the card.",
        },
        nodeIndex: 3,
        payload: "place() →",
      },
      {
        title: {
          ar: "5 · الرسم (Draw)",
          en: "5 · Draw",
        },
        body: {
          ar: "رُسمت البطاقة بأدوار السمة؛ جاهزة للمس.",
          en: "The card draws in theme roles; ready for touch.",
        },
        nodeIndex: 4,
        payload: "MaterialTheme →",
      },
    ],
  },
  "android-kotlin/compose-lists-forms-input": {
    title: {
      ar: "محاكاة: تمرير قائمة كسولة (Lazy List Simulation)",
      en: "Simulation: scrolling a lazy list",
    },
    intro: {
      ar: "تتبّع تمرير قائمة آلاف العناصر: كل محطة مرحلة تركيب وإعادة استخدام، وانقرها لترى لماذا تبقى سلسة.",
      en: "Follow scrolling a thousands-item list: each station is a composition/reuse phase; click it to see why it stays smooth.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "البيانات (Data)",
          en: "Data",
        },
        role: {
          ar: "آلاف العناصر في الذاكرة",
          en: "Thousands of items in memory",
        },
        detail: {
          ar: "البيانات كلها موجودة كقائمة ثابتة، لكن تركيب الواجهة لا يشملها كلها؛ الفرق بين بيانات وعناصر مركبة جوهر الكسل.",
          en: "All data exists as an immutable list, but UI composition does not include all of it; data versus composed items is the essence of laziness.",
        },
        examples: ["List<Task>", "Paging"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "المرئي (Visible Window)",
          en: "Visible Window",
        },
        role: {
          ar: "نافذة العرض تحدد المركّب",
          en: "Viewport determines composition",
        },
        detail: {
          ar: "القائمة الكسولة تحسب العناصر داخل نافذة العرض مع هامش صغير وتركّبها وحدها.",
          en: "The lazy list computes items inside the viewport plus a small margin and composes only those.",
        },
        examples: ["Viewport", "Prefetch"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "التمرير (Scroll)",
          en: "Scroll",
        },
        role: {
          ar: "عناصر تغادر وأخرى تدخل",
          en: "Items leave and enter",
        },
        detail: {
          ar: "عند التمرير تغادر عناصر النافذة فتتفكك تركيبتها، وتدخل عناصر جديدة تركّب عند الحاجة.",
          en: "While scrolling, items leave the window and dispose; new items enter and compose on demand.",
        },
        examples: ["Scroll State"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "إعادة الاستخدام (Reuse)",
          en: "Reuse",
        },
        role: {
          ar: "مفاتيح تحفظ هوية العنصر",
          en: "Keys preserve item identity",
        },
        detail: {
          ar: "مفاتيح المعرفات تجعل حالة كل عنصر وحركته تتبعانه، وأنواع المحتوى تعيد استخدام الصفوف المماثلة.",
          en: "ID keys make each item's state and animation follow it; content types reuse similar rows.",
        },
        examples: ["Key = ID", "Content Type"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الإطار السلس (Smooth Frame)",
          en: "Smooth Frame",
        },
        role: {
          ar: "عمل قليل كل إطار",
          en: "Little work per frame",
        },
        detail: {
          ar: "عمل كل إطار محدود بالمرئي، فيبقى التمرير ضمن ميزانية الإطار حتى على أجهزة متوسطة.",
          en: "Per-frame work is bounded by the visible, keeping scrolling within frame budget even on mid-range devices.",
        },
        examples: ["60/120fps", "Jank-free"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البيانات (Data)",
          en: "1 · Data",
        },
        body: {
          ar: "عندنا 5000 مهمة بيانات؛ الشاشة تعرض عشرًا فقط.",
          en: "We have 5000 tasks of data; the screen shows only ten.",
        },
        nodeIndex: 0,
        payload: "List<Task> →",
      },
      {
        title: {
          ar: "2 · المرئي (Visible Window)",
          en: "2 · Visible Window",
        },
        body: {
          ar: "رُكّبت العناصر المرئية وهامشها فقط.",
          en: "Only visible items and their margin composed.",
        },
        nodeIndex: 1,
        payload: "Viewport →",
      },
      {
        title: {
          ar: "3 · التمرير (Scroll)",
          en: "3 · Scroll",
        },
        body: {
          ar: "مرّرت؛ غادرت عناصر ودخلت أخرى بلا تكلفة الكل.",
          en: "You scrolled; items left and entered without whole-list cost.",
        },
        nodeIndex: 2,
        payload: "Scroll State →",
      },
      {
        title: {
          ar: "4 · إعادة الاستخدام (Reuse)",
          en: "4 · Reuse",
        },
        body: {
          ar: "حالة كل مهمة بقيت معها رغم الحذف والتمرير.",
          en: "Each task's state stayed with it despite deletion and scrolling.",
        },
        nodeIndex: 3,
        payload: "Key = ID →",
      },
      {
        title: {
          ar: "5 · الإطار السلس (Smooth Frame)",
          en: "5 · Smooth Frame",
        },
        body: {
          ar: "التمرير سلس؛ الكسل هنا فضيلة أداء.",
          en: "Scrolling is smooth; laziness here is a performance virtue.",
        },
        nodeIndex: 4,
        payload: "60/120fps →",
      },
    ],
  },
  "android-kotlin/navigation-compose-deep-links": {
    title: {
      ar: "محاكاة: رحلة تنقل ورجوع (Navigation Simulation)",
      en: "Simulation: a navigation and back journey",
    },
    intro: {
      ar: "تتبّع تنقلًا من قائمة لتفاصيل ثم رجوعًا: كل محطة مرحلة مكدس، وانقرها لترى حالة الوجهات.",
      en: "Follow navigation from list to detail and back: each station is a stack phase; click it to see destination state.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "القائمة (List)",
          en: "List",
        },
        role: {
          ar: "وجهة عليا بحالة تمرير",
          en: "Top destination with scroll state",
        },
        detail: {
          ar: "القائمة وجهة في الرسم بحالة تمرير وبحث محفوظة عند مغادرتها لقسم آخر.",
          en: "The list is a graph destination with scroll/search state saved when leaving for another section.",
        },
        examples: ["NavGraph", "Saved State"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "النقر (Tap)",
          en: "Tap",
        },
        role: {
          ar: "حدث تنقل يصعد للأب",
          en: "Navigation event flows up",
        },
        detail: {
          ar: "البطاقة تبلّغ معرف الدرس حدثًا؛ مالك الرسم يقرر التنقل لا البطاقة نفسها.",
          en: "The card reports the lesson ID as an event; the graph owner decides navigation, not the card.",
        },
        examples: ["Lambda Event", "ID"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الدفع للمكدس (Push)",
          en: "Push",
        },
        role: {
          ar: "تفاصيل فوق القائمة",
          en: "Detail above the list",
        },
        detail: {
          ar: "NavController يدفع وجهة التفاصيل بحجتها الآمنة النوع فوق القائمة في مكدس الرجوع.",
          en: "NavController pushes the detail destination with its type-safe argument above the list on the back stack.",
        },
        examples: ["Back Stack", "Detail(7)"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "التفاصيل (Detail)",
          en: "Detail",
        },
        role: {
          ar: "جلب بالمعرف من المصدر",
          en: "Fetching by ID from source",
        },
        detail: {
          ar: "شاشة التفاصيل تجلب الدرس بمعرفه من المستودع؛ لا كائن منقول قد يموت مع العملية.",
          en: "The detail screen fetches the lesson by ID from the repository; no passed object dying with the process.",
        },
        examples: ["Repository", "ID Fetch"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرجوع (Back)",
          en: "Back",
        },
        role: {
          ar: "فك المكدس واستعادة الحالة",
          en: "Popping and restoring state",
        },
        detail: {
          ar: "زر الرجوع يفك التفاصيل ويعيد القائمة بموضع تمريرها وحالتها كما تركتها.",
          en: "Back pops detail and returns the list with its scroll position and state as left.",
        },
        examples: ["Pop", "Restore"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القائمة (List)",
          en: "1 · List",
        },
        body: {
          ar: "أنت في القائمة بموضع تمرير محدد.",
          en: "You are in the list at a specific scroll position.",
        },
        nodeIndex: 0,
        payload: "NavGraph →",
      },
      {
        title: {
          ar: "2 · النقر (Tap)",
          en: "2 · Tap",
        },
        body: {
          ar: "نقرت درسًا؛ معرفه صعد حدثًا لمالك التنقل.",
          en: "You tapped a lesson; its ID flowed up to the navigation owner.",
        },
        nodeIndex: 1,
        payload: "Lambda Event →",
      },
      {
        title: {
          ar: "3 · الدفع للمكدس (Push)",
          en: "3 · Push",
        },
        body: {
          ar: "دُفعت التفاصيل فوق القائمة في المكدس.",
          en: "Detail pushed above the list on the stack.",
        },
        nodeIndex: 2,
        payload: "Back Stack →",
      },
      {
        title: {
          ar: "4 · التفاصيل (Detail)",
          en: "4 · Detail",
        },
        body: {
          ar: "ظهرت التفاصيل ببيانات طازجة من مصدرها.",
          en: "Detail shows with fresh data from its source.",
        },
        nodeIndex: 3,
        payload: "Repository →",
      },
      {
        title: {
          ar: "5 · الرجوع (Back)",
          en: "5 · Back",
        },
        body: {
          ar: "رجعت للقائمة بموضعك نفسه؛ اكتملت الرحلة.",
          en: "You returned to the list at your position; journey complete.",
        },
        nodeIndex: 4,
        payload: "Pop →",
      },
    ],
  },
  "android-kotlin/views-fragments-interop-unit-project": {
    title: {
      ar: "محاكاة: ترحيل شاشة بجسر تشغيل بيني (Migration Simulation)",
      en: "Simulation: migrating a screen via an interop bridge",
    },
    intro: {
      ar: "تتبّع ترحيل شاشة قديمة إلى Compose دون كسر التطبيق: كل محطة خطوة آمنة، وانقرها لترى ضمانها.",
      en: "Follow migrating a legacy screen to Compose without breaking the app: each station is a safe step; click it to see its guarantee.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الشاشة القديمة (Legacy Screen)",
          en: "Legacy Screen",
        },
        role: {
          ar: "Fragment وXML يعملان",
          en: "Fragment and XML working",
        },
        detail: {
          ar: "الشاشة الحالية تخدم مستخدمين؛ أي ترحيل يبدأ باحترام سلوكها القائم واختباره.",
          en: "The current screen serves users; any migration starts by respecting and testing its existing behavior.",
        },
        examples: ["Fragment", "XML Layout"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "اختبار السلوك (Behavior Test)",
          en: "Behavior Test",
        },
        role: {
          ar: "تثبيت الحالي قبل التغيير",
          en: "Pinning current before change",
        },
        detail: {
          ar: "اختبارات سلوك توثق ما تفعله الشاشة الآن فتصبح شبكة أمان للترحيل.",
          en: "Behavior tests document what the screen does now, becoming the migration safety net.",
        },
        examples: ["UI Test", "Screenshot"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الجسر (Bridge)",
          en: "Bridge",
        },
        role: {
          ar: "ComposeView داخل الشظية",
          en: "ComposeView inside the fragment",
        },
        detail: {
          ar: "الشظية تبقى مستضيفة ومنطقها باقٍ؛ الرسم وحده يصبح Compose داخل ComposeView.",
          en: "The fragment stays host with logic intact; only drawing becomes Compose inside ComposeView.",
        },
        examples: ["ComposeView", "Dispose Strategy"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "الاختبارات نفسها تنجح",
          en: "The same tests pass",
        },
        detail: {
          ar: "اختبارات السلوك وتدوير وليلي تثبت أن المستخدم لم يلاحظ كسرًا رغم تغير التقنية.",
          en: "Behavior, rotation, and dark tests prove users noticed no break despite the technology change.",
        },
        examples: ["Regression", "Dark Mode"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "التكرار (Repeat)",
          en: "Repeat",
        },
        role: {
          ar: "شاشة تالية بلا مقامرة",
          en: "Next screen without gambling",
        },
        detail: {
          ar: "النمط نفسه يتكرر شاشة شاشة حتى يكتمل الترحيل بلا لحظة إعادة كتابة خطرة.",
          en: "The same pattern repeats screen by screen until migration completes with no dangerous rewrite moment.",
        },
        examples: ["Incremental", "Safe"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الشاشة القديمة (Legacy Screen)",
          en: "1 · Legacy Screen",
        },
        body: {
          ar: "شاشة قديمة تعمل وتدر قيمة؛ لا نكسرها.",
          en: "A legacy screen works and delivers value; we do not break it.",
        },
        nodeIndex: 0,
        payload: "Fragment →",
      },
      {
        title: {
          ar: "2 · اختبار السلوك (Behavior Test)",
          en: "2 · Behavior Test",
        },
        body: {
          ar: "وثّقنا السلوك الحالي باختبارات قبل لمس الرسم.",
          en: "Current behavior documented by tests before touching drawing.",
        },
        nodeIndex: 1,
        payload: "UI Test →",
      },
      {
        title: {
          ar: "3 · الجسر (Bridge)",
          en: "3 · Bridge",
        },
        body: {
          ar: "ركّبنا جسرًا؛ شاشة Compose داخل هيكل قديم.",
          en: "Bridge installed; a Compose screen inside the old structure.",
        },
        nodeIndex: 2,
        payload: "ComposeView →",
      },
      {
        title: {
          ar: "4 · التحقق (Verify)",
          en: "4 · Verify",
        },
        body: {
          ar: "نجحت الاختبارات؛ الترحيل غير مرئي للمستخدم.",
          en: "Tests pass; migration is invisible to users.",
        },
        nodeIndex: 3,
        payload: "Regression →",
      },
      {
        title: {
          ar: "5 · التكرار (Repeat)",
          en: "5 · Repeat",
        },
        body: {
          ar: "شاشة أخرى غدًا بالنمط نفسه الآمن.",
          en: "Another screen tomorrow with the same safe pattern.",
        },
        nodeIndex: 4,
        payload: "Incremental →",
      },
    ],
  },
  "android-kotlin/mvvm-udf-viewmodel-stateflow": {
    title: {
      ar: "محاكاة: حدث واجهة عبر ViewModel (UDF Simulation)",
      en: "Simulation: a UI event through the ViewModel",
    },
    intro: {
      ar: "تتبّع نقرة حفظ من الشاشة حتى رسالة نجاح: كل محطة طبقة معمارية، وانقرها لترى حدودها.",
      en: "Follow a save tap from screen to success message: each station is an architecture layer; click it to see its boundary.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الواجهة (UI)",
          en: "UI",
        },
        role: {
          ar: "ترسم وترسل حدثًا فقط",
          en: "Draws and sends an event only",
        },
        detail: {
          ar: "الشاشة دالة نقية من الحالة؛ نقرة الحفظ حدث معلن يصعد ولا منطق قرار فيها.",
          en: "The screen is a pure function of state; the save tap is a declared event flowing up with no decision logic in it.",
        },
        examples: ["Compose", "Event"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "نموذج العرض (ViewModel)",
          en: "ViewModel",
        },
        role: {
          ar: "يقرر ويحدّث الحالة",
          en: "Decides and updates state",
        },
        detail: {
          ar: "ViewModel يستقبل الحدث، يضع حالة إرسال جارٍ، وينادي المستودع في نطاقه.",
          en: "The ViewModel receives the event, sets submitting state, and calls the repository in its scope.",
        },
        examples: ["StateFlow", "viewModelScope"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "المستودع (Repository)",
          en: "Repository",
        },
        role: {
          ar: "واجهة مصدر الحقيقة",
          en: "Source-of-truth interface",
        },
        detail: {
          ar: "المستودع يخفي هل الحفظ شبكة أم قاعدة أم كلاهما؛ ViewModel يعرف الواجهة فقط.",
          en: "The repository hides whether saving is network, database, or both; the ViewModel knows only the interface.",
        },
        examples: ["Interface", "Fake in Tests"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "حالة جديدة (New State)",
          en: "New State",
        },
        role: {
          ar: "بيانات تنزل للرسم",
          en: "Data flows down to draw",
        },
        detail: {
          ar: "نجاح الحفظ يحدّث حالة الشاشة ببيانات جديدة فتعيد الواجهة رسم المتأثر فقط.",
          en: "Save success updates screen state with new data; UI redraws only the affected.",
        },
        examples: ["copy()", "Recomposition"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "أثر مرة واحدة (Effect)",
          en: "Effect",
        },
        role: {
          ar: "رسالة لا تتكرر بالتدوير",
          en: "A message not repeating on rotation",
        },
        detail: {
          ar: "رسالة النجاح أثر منفصل يُستهلك مرة؛ تدوير بعدها لا يعيد إظهارها شبحًا.",
          en: "The success message is a separate effect consumed once; rotating after does not resurrect it as a ghost.",
        },
        examples: ["Channel", "Snackbar"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الواجهة (UI)",
          en: "1 · UI",
        },
        body: {
          ar: "نقرت حفظ؛ الحدث صعد بلا منطق في الشاشة.",
          en: "You tapped save; the event flowed up with no logic in the screen.",
        },
        nodeIndex: 0,
        payload: "Compose →",
      },
      {
        title: {
          ar: "2 · نموذج العرض (ViewModel)",
          en: "2 · ViewModel",
        },
        body: {
          ar: "الحالة صارت «جارٍ الحفظ» والزر عطّل نفسه.",
          en: "State became 'saving' and the button disabled itself.",
        },
        nodeIndex: 1,
        payload: "StateFlow →",
      },
      {
        title: {
          ar: "3 · المستودع (Repository)",
          en: "3 · Repository",
        },
        body: {
          ar: "المستودع حفظ دون أن تعرف الواجهة كيف.",
          en: "The repository saved without UI knowing how.",
        },
        nodeIndex: 2,
        payload: "Interface →",
      },
      {
        title: {
          ar: "4 · حالة جديدة (New State)",
          en: "4 · New State",
        },
        body: {
          ar: "نزلت حالة جديدة؛ الشاشة رسمت النتيجة.",
          en: "New state flowed down; the screen drew the result.",
        },
        nodeIndex: 3,
        payload: "copy() →",
      },
      {
        title: {
          ar: "5 · أثر مرة واحدة (Effect)",
          en: "5 · Effect",
        },
        body: {
          ar: "ظهرت «تم الحفظ» مرة واحدة وانتهت الرحلة.",
          en: "'Saved' appeared once; the journey ends.",
        },
        nodeIndex: 4,
        payload: "Channel →",
      },
    ],
  },
  "android-kotlin/coroutines-flow-structured-concurrency": {
    title: {
      ar: "محاكاة: طلب شبكة بكوروتينة (Coroutine Request Simulation)",
      en: "Simulation: a network request with a coroutine",
    },
    intro: {
      ar: "تتبّع طلب شبكة من نقرة حتى نتيجة دون تجميد واجهة: كل محطة مرحلة تعليق واستئناف، وانقرها لترى الخيط والعمر.",
      en: "Follow a network request from tap to result without freezing UI: each station is a suspension/resume phase; click it to see thread and lifetime.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "النقرة (Tap)",
          en: "Tap",
        },
        role: {
          ar: "حدث على خيط الواجهة",
          en: "Event on the UI thread",
        },
        detail: {
          ar: "النقرة تصل Main؛ ViewModel يطلق كوروتينة في نطاقه ويحدّث حالة تحميل فورًا.",
          en: "The tap arrives on Main; the ViewModel launches a coroutine in its scope and sets loading state immediately.",
        },
        examples: ["Main", "viewModelScope"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "التعليق (Suspend)",
          en: "Suspend",
        },
        role: {
          ar: "انتظار بلا حجب خيط",
          en: "Waiting without blocking a thread",
        },
        detail: {
          ar: "الدالة المعلقة تتوقف عند نداء الشبكة وتحرر خيطها؛ لا خيط محجوب ينتظر.",
          en: "The suspend function pauses at the network call and frees its thread; no blocked thread waits.",
        },
        examples: ["suspend", "delay"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "مرسل IO (IO Dispatcher)",
          en: "IO Dispatcher",
        },
        role: {
          ar: "انتظار شبكة على خيوط واسعة",
          en: "Network waiting on a wide pool",
        },
        detail: {
          ar: "عمل الشبكة على مجمع IO؛ خيط الواجهة يرسم إطارات سلسة طوال الانتظار.",
          en: "Network work runs on the IO pool; the UI thread draws smooth frames throughout the wait.",
        },
        examples: ["Dispatchers.IO", "Retrofit"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "الاستئناف (Resume)",
          en: "Resume",
        },
        role: {
          ar: "نتيجة تعود لسياقها",
          en: "Result returns to its context",
        },
        detail: {
          ar: "وصول النتيجة يستأنف الكوروتينة بعد نقطة التعليق بصياغة متسلسلة كأنها لم تتوقف.",
          en: "Result arrival resumes the coroutine after the suspension point in sequential syntax as if it never paused.",
        },
        examples: ["await", "Result"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "رسم نتيجة أو خطأ",
          en: "Drawing result or error",
        },
        detail: {
          ar: "ViewModel يحدّث حالة الشاشة بنجاح أو خطأ؛ مغادرة الشاشة قبلها كانت ستلغي العمل كله.",
          en: "The ViewModel updates screen state with success or error; leaving the screen earlier would have cancelled all work.",
        },
        examples: ["StateFlow", "Cancellation"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النقرة (Tap)",
          en: "1 · Tap",
        },
        body: {
          ar: "نقرت؛ حالة التحميل ظهرت والواجهة حرة.",
          en: "You tapped; loading state shows and UI is free.",
        },
        nodeIndex: 0,
        payload: "Main →",
      },
      {
        title: {
          ar: "2 · التعليق (Suspend)",
          en: "2 · Suspend",
        },
        body: {
          ar: "تعلقت الكوروتينة منتظرة؛ الخيط عاد للرسم.",
          en: "The coroutine suspended waiting; the thread returned to drawing.",
        },
        nodeIndex: 1,
        payload: "suspend →",
      },
      {
        title: {
          ar: "3 · مرسل IO (IO Dispatcher)",
          en: "3 · IO Dispatcher",
        },
        body: {
          ar: "الشبكة تنتظر على IO والواجهة تتحرك بسلاسة.",
          en: "Network waits on IO while UI moves smoothly.",
        },
        nodeIndex: 2,
        payload: "Dispatchers.IO →",
      },
      {
        title: {
          ar: "4 · الاستئناف (Resume)",
          en: "4 · Resume",
        },
        body: {
          ar: "وصلت البيانات واستؤنفت الشيفرة من سطرها التالي.",
          en: "Data arrived and code resumed at its next line.",
        },
        nodeIndex: 3,
        payload: "await →",
      },
      {
        title: {
          ar: "5 · الحالة (State)",
          en: "5 · State",
        },
        body: {
          ar: "ظهرت النتيجة؛ ولو غادرت لأُلغي العمل بنظافة.",
          en: "The result shows; had you left, work would cancel cleanly.",
        },
        nodeIndex: 4,
        payload: "StateFlow →",
      },
    ],
  },
  "android-kotlin/networking-retrofit-okhttp-json": {
    title: {
      ar: "محاكاة: طلب API من الواجهة للخادم (API Request Simulation)",
      en: "Simulation: an API request from UI to server",
    },
    intro: {
      ar: "تتبّع طلب دروس من شاشة حتى رد مسلسل: كل محطة طبقة شبكة، وانقرها لترى مسؤوليتها وأخطاءها.",
      en: "Follow a lessons request from screen to serialized response: each station is a network layer; click it to see its responsibility and errors.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الشاشة (Screen)",
          en: "Screen",
        },
        role: {
          ar: "حدث وحالة تحميل",
          en: "Event and loading state",
        },
        detail: {
          ar: "الشاشة ترسل حدث تحميل وتعرض حالة انتظار؛ لا تعرف عنوان خادم ولا JSON.",
          en: "The screen sends a load event and shows waiting state; it knows no server address or JSON.",
        },
        examples: ["UiState", "Event"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "المستودع (Repository)",
          en: "Repository",
        },
        role: {
          ar: "حدود تصنيف وتحويل",
          en: "Classification and mapping boundary",
        },
        detail: {
          ar: "المستودع ينادي API ويصنف الأخطاء ويحوّل DTO لنماذج مجال قبل صعودها للواجهة.",
          en: "The repository calls the API, classifies errors, and maps DTOs to domain models before they rise to UI.",
        },
        examples: ["DTO → Domain", "Error Mapping"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "Retrofit",
          en: "Retrofit",
        },
        role: {
          ar: "واجهة معلنة تصبح طلبًا",
          en: "Declared interface becomes a request",
        },
        detail: {
          ar: "Retrofit يبني طلب HTTP من وسم الدالة ومعاملاتها ويسلسل جسمًا إن وجد.",
          en: "Retrofit builds the HTTP request from the function annotation and parameters, serializing a body if present.",
        },
        examples: ["@GET", "Suspend Function"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "OkHttp",
          en: "OkHttp",
        },
        role: {
          ar: "اعتراضات واتصال ومهلات",
          en: "Interceptors, connection, timeouts",
        },
        detail: {
          ar: "معترض مصادقة يضيف الرمز، واتصال HTTPS بمهلات مضبوطة يحمل الطلب للخادم.",
          en: "The auth interceptor adds the token; an HTTPS connection with set timeouts carries the request to the server.",
        },
        examples: ["Interceptor", "HTTPS", "Timeout"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرد (Response)",
          en: "Response",
        },
        role: {
          ar: "JSON يصبح نماذج أو خطأ مصنفًا",
          en: "JSON becomes models or classified error",
        },
        detail: {
          ar: "رد ناجح يُسلسل لنماذج، وخطأ يصنف طبقة ورسالة؛ الشاشة تستقبل حالة مفهومة فقط.",
          en: "A successful response serializes to models; an error is classified by layer and message; the screen receives only understandable state.",
        },
        examples: ["Serialization", "401 / 500"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الشاشة (Screen)",
          en: "1 · Screen",
        },
        body: {
          ar: "طلبت الدروس؛ الشاشة تعرض تحميلًا بلا تفاصيل شبكة.",
          en: "You requested lessons; the screen shows loading without network detail.",
        },
        nodeIndex: 0,
        payload: "UiState →",
      },
      {
        title: {
          ar: "2 · المستودع (Repository)",
          en: "2 · Repository",
        },
        body: {
          ar: "المستودع يستعد لنداء API وتصنيف نتيجته.",
          en: "The repository prepares to call the API and classify its result.",
        },
        nodeIndex: 1,
        payload: "DTO → Domain →",
      },
      {
        title: {
          ar: "3 · Retrofit",
          en: "3 · Retrofit",
        },
        body: {
          ar: "تحولت دالة الواجهة لطلب HTTP حقيقي.",
          en: "The interface function became a real HTTP request.",
        },
        nodeIndex: 2,
        payload: "@GET →",
      },
      {
        title: {
          ar: "4 · OkHttp",
          en: "4 · OkHttp",
        },
        body: {
          ar: "أُضيف الرمز وسافر الطلب مشفرًا بمهلة محددة.",
          en: "Token added; the request traveled encrypted with a set timeout.",
        },
        nodeIndex: 3,
        payload: "Interceptor →",
      },
      {
        title: {
          ar: "5 · الرد (Response)",
          en: "5 · Response",
        },
        body: {
          ar: "وصل الرد وصار حالة شاشة؛ اكتملت الرحلة.",
          en: "The response arrived as screen state; journey complete.",
        },
        nodeIndex: 4,
        payload: "Serialization →",
      },
    ],
  },
  "android-kotlin/room-database-entities-dao-migrations": {
    title: {
      ar: "محاكاة: إدخال صف يحدّث الواجهة حية (Room Flow Simulation)",
      en: "Simulation: a row insert updating UI live",
    },
    intro: {
      ar: "تتبّع إدخال درس في Room حتى تحديث قائمة الشاشة تلقائيًا: كل محطة طبقة بيانات، وانقرها لترى ضمانها.",
      en: "Follow inserting a lesson into Room until the screen list updates automatically: each station is a data layer; click it to see its guarantee.",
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
          ar: "إضافة درس من الواجهة",
          en: "Adding a lesson from UI",
        },
        detail: {
          ar: "الشاشة ترسل حدث إضافة؛ ViewModel ينادي مستودعًا لا قاعدة مباشرة.",
          en: "The screen sends an add event; the ViewModel calls a repository, not the database directly.",
        },
        examples: ["Event", "ViewModel"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "المستودع (Repository)",
          en: "Repository",
        },
        role: {
          ar: "تحويل وحدود بيانات",
          en: "Mapping and data boundary",
        },
        detail: {
          ar: "المستودع يحوّل نموذج مجال لكيان Room وينادي DAO بدالة معلقة خارج خيط الواجهة.",
          en: "The repository maps the domain model to a Room entity and calls the DAO as a suspend function off the UI thread.",
        },
        examples: ["Entity Mapping", "Suspend"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "DAO",
          en: "DAO",
        },
        role: {
          ar: "إدخال يفحصه المترجم",
          en: "Compiler-checked insert",
        },
        detail: {
          ar: "Room ينفّذ SQL مولدًا من وسم الإدخال؛ أخطاء أسماء أعمدة ظهرت وقت الترجمة لا الآن.",
          en: "Room executes SQL generated from the insert annotation; column-name errors surfaced at compile time, not now.",
        },
        examples: ["@Insert", "SQLite"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "إبطال الجدول (Table Invalidation)",
          en: "Table Invalidation",
        },
        role: {
          ar: "Room يعلم أن الجدول تغير",
          en: "Room knows the table changed",
        },
        detail: {
          ar: "متتبع إبطال Room يلاحظ تغيير الجدول فيعيد تشغيل استعلامات Flow المراقبة له.",
          en: "Room's invalidation tracker notices the table change and reruns Flow queries observing it.",
        },
        examples: ["Invalidation Tracker"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "قائمة جديدة (New List)",
          en: "New List",
        },
        role: {
          ar: "واجهة تتحدث بلا إعادة جلب",
          en: "UI updates without refetch",
        },
        detail: {
          ar: "تدفق DAO يبث قائمة جديدة فيها الدرس؛ حالة الشاشة تتحدث وإعادة تركيب ترسم الصف الجديد.",
          en: "The DAO flow emits a new list containing the lesson; screen state updates and recomposition draws the new row.",
        },
        examples: ["Flow Emit", "Recomposition"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحدث (Event)",
          en: "1 · Event",
        },
        body: {
          ar: "أضفت درسًا؛ الحدث صعد لمالك الحالة.",
          en: "You added a lesson; the event flowed up to the state owner.",
        },
        nodeIndex: 0,
        payload: "Event →",
      },
      {
        title: {
          ar: "2 · المستودع (Repository)",
          en: "2 · Repository",
        },
        body: {
          ar: "تحول الدرس لكيان جدول واستعد للإدخال.",
          en: "The lesson became a table entity ready to insert.",
        },
        nodeIndex: 1,
        payload: "Entity Mapping →",
      },
      {
        title: {
          ar: "3 · DAO",
          en: "3 · DAO",
        },
        body: {
          ar: "أُدخل الصف في جدول lessons بنجاح.",
          en: "The row inserted into the lessons table successfully.",
        },
        nodeIndex: 2,
        payload: "@Insert →",
      },
      {
        title: {
          ar: "4 · إبطال الجدول (Table Invalidation)",
          en: "4 · Table Invalidation",
        },
        body: {
          ar: "تغير الجدول؛ الاستعلام الحي استيقظ.",
          en: "The table changed; the live query woke.",
        },
        nodeIndex: 3,
        payload: "Invalidation Tracker →",
      },
      {
        title: {
          ar: "5 · قائمة جديدة (New List)",
          en: "5 · New List",
        },
        body: {
          ar: "ظهر الدرس الجديد في القائمة تلقائيًا؛ اكتملت الرحلة.",
          en: "The new lesson appeared in the list automatically; journey complete.",
        },
        nodeIndex: 4,
        payload: "Flow Emit →",
      },
    ],
  },
  "android-kotlin/datastore-files-preferences": {
    title: {
      ar: "محاكاة: تبديل سمة محفوظة حية (DataStore Simulation)",
      en: "Simulation: toggling a live persisted theme",
    },
    intro: {
      ar: "تتبّع تبديل وضع ليلي من مفتاح إعدادات حتى بقائه بعد إعادة تشغيل: كل محطة طبقة حفظ، وانقرها لترى ضمانها.",
      en: "Follow toggling dark mode from a settings switch to surviving restart: each station is a persistence layer; click it to see its guarantee.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المفتاح (Switch)",
          en: "Switch",
        },
        role: {
          ar: "حدث تبديل من الواجهة",
          en: "Toggle event from UI",
        },
        detail: {
          ar: "مفتاح الإعدادات يرسل حدثًا؛ الشاشة لا تكتب ملفًا بنفسها بل تطلب من مالك إعدادات.",
          en: "The settings switch sends an event; the screen writes no file itself but asks the settings owner.",
        },
        examples: ["Event", "Settings UI"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "معاملة تحرير (Edit Transaction)",
          en: "Edit Transaction",
        },
        role: {
          ar: "كتابة ذرية آمنة تزامن",
          en: "Atomic concurrency-safe write",
        },
        detail: {
          ar: "DataStore edit يكتب قيمة السمة ذريًا؛ كتابات متزامنة تتسلسل بلا فساد ملف.",
          en: "DataStore edit writes the theme value atomically; concurrent writes serialize without file corruption.",
        },
        examples: ["edit {}", "Atomic"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "تدفق البث (Flow Emit)",
          en: "Flow Emit",
        },
        role: {
          ar: "قيمة جديدة لكل مراقب",
          en: "New value to every observer",
        },
        detail: {
          ar: "تدفق DataStore يبث إعدادات جديدة؛ كل شاشة مراقبة تستقبل سمة محدثة فورًا.",
          en: "The DataStore flow emits new settings; every observing screen receives the updated theme instantly.",
        },
        examples: ["Flow", "collect"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "إعادة رسم (Redraw)",
          en: "Redraw",
        },
        role: {
          ar: "أدوار سمة ليلية تطبق",
          en: "Dark theme roles apply",
        },
        detail: {
          ar: "سمة التطبيق تقرأ قيمة جديدة فتبدل مخطط أدوار Material كله دون إعادة إنشاء يدوية.",
          en: "The app theme reads the new value and swaps the whole Material role scheme without manual recreation.",
        },
        examples: ["MaterialTheme", "Dark Scheme"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "بقاء (Persistence)",
          en: "Persistence",
        },
        role: {
          ar: "قيمة تنجو من إعادة تشغيل",
          en: "Value survives restart",
        },
        detail: {
          ar: "إعادة تشغيل التطبيق تقرأ ملف DataStore فتبدأ بالسمة المحفوظة لا افتراضية منسية.",
          en: "Restarting the app reads the DataStore file and starts with the saved theme, not a forgotten default.",
        },
        examples: ["Restart", "Saved Value"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المفتاح (Switch)",
          en: "1 · Switch",
        },
        body: {
          ar: "بدّلت الوضع الليلي؛ الحدث صعد لمالك الإعدادات.",
          en: "You toggled dark mode; the event flowed up to the settings owner.",
        },
        nodeIndex: 0,
        payload: "Event →",
      },
      {
        title: {
          ar: "2 · معاملة تحرير (Edit Transaction)",
          en: "2 · Edit Transaction",
        },
        body: {
          ar: "كُتبت قيمة السمة ذريًا في ملف الإعدادات.",
          en: "The theme value wrote atomically to the settings file.",
        },
        nodeIndex: 1,
        payload: "edit {} →",
      },
      {
        title: {
          ar: "3 · تدفق البث (Flow Emit)",
          en: "3 · Flow Emit",
        },
        body: {
          ar: "بث التدفق سمة جديدة لكل الشاشات المراقبة.",
          en: "The flow emitted the new theme to all observing screens.",
        },
        nodeIndex: 2,
        payload: "Flow →",
      },
      {
        title: {
          ar: "4 · إعادة رسم (Redraw)",
          en: "4 · Redraw",
        },
        body: {
          ar: "انقلب التطبيق ليليًا متماسكًا في كل شاشة.",
          en: "The app flipped coherently dark on every screen.",
        },
        nodeIndex: 3,
        payload: "MaterialTheme →",
      },
      {
        title: {
          ar: "5 · بقاء (Persistence)",
          en: "5 · Persistence",
        },
        body: {
          ar: "أعدت التشغيل وبقي الوضع الليلي؛ اكتملت الرحلة.",
          en: "You restarted and dark mode persisted; journey complete.",
        },
        nodeIndex: 4,
        payload: "Restart →",
      },
    ],
  },
  "android-kotlin/repository-offline-first-workmanager-sync": {
    title: {
      ar: "محاكاة: كتابة دون اتصال ثم مزامنة (Offline Sync Simulation)",
      en: "Simulation: offline write then sync",
    },
    intro: {
      ar: "تتبّع ملاحظة كتبت في طائرة حتى تأكيد خادمها: كل محطة مرحلة مزامنة، وانقرها لترى ضمان عدم الفقد والتكرار.",
      en: "Follow a note written on a plane to server confirmation: each station is a sync phase; click it to see no-loss/no-duplication guarantees.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الكتابة المحلية (Local Write)",
          en: "Local Write",
        },
        role: {
          ar: "حفظ فوري بلا شبكة",
          en: "Instant save without network",
        },
        detail: {
          ar: "الملاحظة تُحفظ في قاعدة محلية فورًا بحالة بانتظار مزامنة؛ المستخدم لا ينتظر شبكة.",
          en: "The note saves to the local database instantly as pending-sync; the user waits for no network.",
        },
        examples: ["Room", "Pending"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "الطابور الصادر (Outbox)",
          en: "Outbox",
        },
        role: {
          ar: "نية رفع دائمة بترتيبها",
          en: "Durable upload intent in order",
        },
        detail: {
          ar: "عملية صادرة بمفتاح عدم تكرار تنتظر في قاعدة؛ قتل عملية أو إعادة تشغيل لا يفقدها.",
          en: "An outbox operation with idempotency key waits in the database; process death or restart does not lose it.",
        },
        examples: ["Outbox", "Idempotency Key"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "عودة الشبكة (Network Returns)",
          en: "Network Returns",
        },
        role: {
          ar: "شرط WorkManager يتحقق",
          en: "WorkManager constraint satisfied",
        },
        detail: {
          ar: "هبوط وشبكة متصلة يحققان شرط عمل مزامنة فريد مجدول فيبدأ بلا تدخل مستخدم.",
          en: "Landing and connected network satisfy the scheduled unique sync work constraint; it starts without user intervention.",
        },
        examples: ["Constraint", "Unique Work"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "الرفع (Upload)",
          en: "Upload",
        },
        role: {
          ar: "عملية واحدة بمفتاحها",
          en: "One operation with its key",
        },
        detail: {
          ar: "العامل يرفع عملية بمفتاح عدم تكرار؛ انقطاع وإعادة لا يكرران إنشاء على خادم.",
          en: "The worker uploads the operation with its idempotency key; interruption and retry do not duplicate server creation.",
        },
        examples: ["POST + Key", "Backoff"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "التأكيد (Confirmation)",
          en: "Confirmation",
        },
        role: {
          ar: "حالة نظيفة ومزامنة كاملة",
          en: "Clean state, sync complete",
        },
        detail: {
          ar: "تأكيد خادم يحذف عملية طابور ويعلّم سجلًا نظيفًا؛ واجهة تعرض مزامنة كاملة بصدق.",
          en: "Server confirmation deletes the queue operation and marks the record clean; UI honestly shows sync complete.",
        },
        examples: ["Clean", "Synced"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الكتابة المحلية (Local Write)",
          en: "1 · Local Write",
        },
        body: {
          ar: "كتبت في الطائرة وحُفظت محليًا فورًا.",
          en: "You wrote on the plane; it saved locally instantly.",
        },
        nodeIndex: 0,
        payload: "Room →",
      },
      {
        title: {
          ar: "2 · الطابور الصادر (Outbox)",
          en: "2 · Outbox",
        },
        body: {
          ar: "نية الرفع محفوظة دائمة تنتظر شبكة.",
          en: "Upload intent is durably stored awaiting network.",
        },
        nodeIndex: 1,
        payload: "Outbox →",
      },
      {
        title: {
          ar: "3 · عودة الشبكة (Network Returns)",
          en: "3 · Network Returns",
        },
        body: {
          ar: "عادت الشبكة فبدأت مزامنة مضمونة تلقائيًا.",
          en: "Network returned; guaranteed sync started automatically.",
        },
        nodeIndex: 2,
        payload: "Constraint →",
      },
      {
        title: {
          ar: "4 · الرفع (Upload)",
          en: "4 · Upload",
        },
        body: {
          ar: "رُفعت الملاحظة مرة واحدة رغم احتمال إعادة محاولة.",
          en: "The note uploaded exactly once despite possible retry.",
        },
        nodeIndex: 3,
        payload: "POST + Key →",
      },
      {
        title: {
          ar: "5 · التأكيد (Confirmation)",
          en: "5 · Confirmation",
        },
        body: {
          ar: "تأكدت المزامنة؛ ملاحظة الطائرة على الخادم.",
          en: "Sync confirmed; the plane note is on the server.",
        },
        nodeIndex: 4,
        payload: "Clean →",
      },
    ],
  },
  "android-kotlin/dependency-injection-hilt-modularization": {
    title: {
      ar: "محاكاة: تجميع تبعيات شاشة بـHilt (Hilt Graph Simulation)",
      en: "Simulation: assembling screen dependencies with Hilt",
    },
    intro: {
      ar: "تتبّع بناء شاشة دروس من قاعدة حتى ViewModel: كل محطة عقدة رسم تبعيات، وانقرها لترى عمرها ومصدرها.",
      en: "Follow building a lessons screen from database to ViewModel: each station is a dependency-graph node; click it to see its lifetime and source.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "القاعدة (Database)",
          en: "Database",
        },
        role: {
          ar: "Singleton عملية واحدة",
          en: "One process Singleton",
        },
        detail: {
          ar: "وحدة توفير تبني Room مرة واحدة طوال عملية؛ كل مستهلك يشارك نسخة متسقة.",
          en: "A provider module builds Room once per process; every consumer shares a consistent instance.",
        },
        examples: ["@Provides", "@Singleton"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "DAO وواجهة API",
          en: "DAO & API",
        },
        role: {
          ar: "مصادر بيانات محقونة",
          en: "Injected data sources",
        },
        detail: {
          ar: "DAO من قاعدة وAPI من عميل شبكة Singleton يجهزان لمستودع دون إنشاء يدوي متناثر.",
          en: "DAO from the database and API from a Singleton network client prepare for a repository without scattered manual construction.",
        },
        examples: ["LessonDao", "LessonApi"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "المستودع (Repository)",
          en: "Repository",
        },
        role: {
          ar: "ربط واجهة بتنفيذ",
          en: "Interface bound to implementation",
        },
        detail: {
          ar: "ربط Binds يصل واجهة مستودع بتنفيذها المحقون بقاعدة وشبكة؛ مستهلك يعرف عقدًا فقط.",
          en: "A Binds binding connects the repository interface to its implementation injected with database and network; consumers know only the contract.",
        },
        examples: ["@Binds", "Interface"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "نموذج العرض (ViewModel)",
          en: "ViewModel",
        },
        role: {
          ar: "محقون بعمر وجهة",
          en: "Injected with destination lifetime",
        },
        detail: {
          ar: "HiltViewModel يستقبل مستودعًا بمنشئه ويعيش عمر وجهة شاشة لا عملية كاملة.",
          en: "HiltViewModel receives the repository via constructor and lives a screen-destination lifetime, not the whole process.",
        },
        examples: ["@HiltViewModel", "@Inject"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الشاشة (Screen)",
          en: "Screen",
        },
        role: {
          ar: "ترسم وترسل أحداثًا",
          en: "Draws and sends events",
        },
        detail: {
          ar: "Compose يستقبل ViewModel محقونًا تلقائيًا ويرسم حالته؛ رسم تبعيات كامل فحصه مترجم.",
          en: "Compose receives the injected ViewModel automatically and draws its state; a complete compiler-checked dependency graph.",
        },
        examples: ["Compose", "StateFlow"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القاعدة (Database)",
          en: "1 · Database",
        },
        body: {
          ar: "بُنيت قاعدة واحدة لعملية التطبيق كلها.",
          en: "One database built for the whole app process.",
        },
        nodeIndex: 0,
        payload: "@Provides →",
      },
      {
        title: {
          ar: "2 · DAO وواجهة API",
          en: "2 · DAO & API",
        },
        body: {
          ar: "مصدرا بيانات جاهزان بعمر عملية متسق.",
          en: "Two data sources ready with consistent process lifetime.",
        },
        nodeIndex: 1,
        payload: "LessonDao →",
      },
      {
        title: {
          ar: "3 · المستودع (Repository)",
          en: "3 · Repository",
        },
        body: {
          ar: "اكتمل مستودع خلف واجهته المعلنة.",
          en: "Repository complete behind its declared interface.",
        },
        nodeIndex: 2,
        payload: "@Binds →",
      },
      {
        title: {
          ar: "4 · نموذج العرض (ViewModel)",
          en: "4 · ViewModel",
        },
        body: {
          ar: "بُني ViewModel بمستودعه جاهزًا لشاشة.",
          en: "ViewModel built with its repository ready for a screen.",
        },
        nodeIndex: 3,
        payload: "@HiltViewModel →",
      },
      {
        title: {
          ar: "5 · الشاشة (Screen)",
          en: "5 · Screen",
        },
        body: {
          ar: "ظهرت الشاشة بتبعيات مجمعة وفحص ترجمة ناجح.",
          en: "The screen appeared with assembled dependencies and successful compile checking.",
        },
        nodeIndex: 4,
        payload: "Compose →",
      },
    ],
  },
  "android-kotlin/testing-unit-ui-instrumented-unit-project": {
    title: {
      ar: "محاكاة: هرم اختبار قبل إصدار (Test Pyramid Simulation)",
      en: "Simulation: a test pyramid before release",
    },
    intro: {
      ar: "تتبّع تغيير شيفرة عبر طبقات اختبار حتى ثقة إصدار: كل محطة طبقة هرم، وانقرها لترى سؤالها وسرعتها.",
      en: "Follow a code change through test layers to release confidence: each station is a pyramid layer; click it to see its question and speed.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "وحدوي (Unit)",
          en: "Unit",
        },
        role: {
          ar: "منطق سريع بلا جهاز",
          en: "Fast logic without a device",
        },
        detail: {
          ar: "مئات اختبارات JVM لمنطق وViewModel ومستودع وهمي تعمل في ثوانٍ عند كل تغيير.",
          en: "Hundreds of JVM tests for logic, ViewModel, and fake repository run in seconds per change.",
        },
        examples: ["JVM", "Fake", "Virtual Time"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "واجهة Compose (Compose UI)",
          en: "Compose UI",
        },
        role: {
          ar: "تفاعل دلالي وحالة مرسومة",
          en: "Semantic interaction and drawn state",
        },
        detail: {
          ar: "اختبارات واجهة تنقر وتكتب دلاليًا وتؤكد رسم حالات تحميل وخطأ وفارغ.",
          en: "UI tests tap and type semantically, asserting loading, error, and empty states drawn.",
        },
        examples: ["Semantics", "onNodeWithText"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "لقطات (Screenshots)",
          en: "Screenshots",
        },
        role: {
          ar: "مظهر وسمة وRTL",
          en: "Appearance, theme, and RTL",
        },
        detail: {
          ar: "لقطات فاتح وليلي وعربي وخط كبير تكشف تغير مظهر غير مقصود قبل مستخدم.",
          en: "Light, dark, Arabic, and large-font screenshots reveal unintended appearance change before users.",
        },
        examples: ["Dark Mode", "RTL"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "مجهز (Instrumented)",
          en: "Instrumented",
        },
        role: {
          ar: "جهاز وقاعدة ومسار حرج",
          en: "Device, database, critical path",
        },
        detail: {
          ar: "اختبارات قليلة على جهاز لترحيل قاعدة وكتابة دون اتصال حتى مزامنة كاملة.",
          en: "Few on-device tests for database migration and offline write through complete sync.",
        },
        examples: ["Room Migration", "Device"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "ثقة إصدار (Release Confidence)",
          en: "Release Confidence",
        },
        role: {
          ar: "تغيير مثبت بطبقاته",
          en: "Change proven by its layers",
        },
        detail: {
          ar: "كل طبقة أجابت سؤالها بسرعتها؛ إصدار قرار بثقة مثبتة لا أمل نقرات يدوية.",
          en: "Each layer answered its question at its speed; release is a decision with proven confidence, not manual-tap hope.",
        },
        examples: ["CI Green", "Ship"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وحدوي (Unit)",
          en: "1 · Unit",
        },
        body: {
          ar: "نجح منطق التغيير في ثوانٍ بلا محاكي.",
          en: "Change logic passed in seconds without an emulator.",
        },
        nodeIndex: 0,
        payload: "JVM →",
      },
      {
        title: {
          ar: "2 · واجهة Compose (Compose UI)",
          en: "2 · Compose UI",
        },
        body: {
          ar: "تفاعل الشاشة ورسم حالاتها مثبتان دلاليًا.",
          en: "Screen interaction and state drawing proven semantically.",
        },
        nodeIndex: 1,
        payload: "Semantics →",
      },
      {
        title: {
          ar: "3 · لقطات (Screenshots)",
          en: "3 · Screenshots",
        },
        body: {
          ar: "المظهر سليم في سمة واتجاه وخط كبير.",
          en: "Appearance sound in theme, direction, and large font.",
        },
        nodeIndex: 2,
        payload: "Dark Mode →",
      },
      {
        title: {
          ar: "4 · مجهز (Instrumented)",
          en: "4 · Instrumented",
        },
        body: {
          ar: "مسار حرج حقيقي على جهاز نجح من أوله لآخره.",
          en: "A real critical path on device succeeded end to end.",
        },
        nodeIndex: 3,
        payload: "Room Migration →",
      },
      {
        title: {
          ar: "5 · ثقة إصدار (Release Confidence)",
          en: "5 · Release Confidence",
        },
        body: {
          ar: "اكتمل الهرم؛ الإصدار قرار واثق موثق.",
          en: "Pyramid complete; release is a documented confident decision.",
        },
        nodeIndex: 4,
        payload: "CI Green →",
      },
    ],
  },
  "android-kotlin/permissions-privacy-intents-sharing": {
    title: {
      ar: "محاكاة: طلب إذن بسياق وبديل (Permission Simulation)",
      en: "Simulation: a permission request with context and fallback",
    },
    intro: {
      ar: "تتبّع تفعيل إشعارات دروس من شرح حتى نتيجة: كل محطة مرحلة عقد ثقة، وانقرها لترى بديل رفضها.",
      en: "Follow enabling lesson notifications from rationale to result: each station is a trust-contract phase; click it to see its denial fallback.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الفعل (Action)",
          en: "Action",
        },
        role: {
          ar: "مستخدم يفعّل تنبيهات",
          en: "User enables alerts",
        },
        detail: {
          ar: "طلب إذن يبدأ بفعل مستخدم يفهم غرضه: تفعيل تنبيهات دروس لا مفاجأة أول فتح.",
          en: "Permission request starts with a user action understanding its purpose: enabling lesson alerts, not a first-open surprise.",
        },
        examples: ["User Intent", "Context"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "الشرح (Rationale)",
          en: "Rationale",
        },
        role: {
          ar: "فائدة بجملة قصيرة",
          en: "Benefit in a short sentence",
        },
        detail: {
          ar: "شرح قصير يربط إذنًا بفائدة محددة: تذكير درس يومي لا جمع بيانات غامض.",
          en: "A short rationale ties permission to a specific benefit: a daily lesson reminder, not vague data collection.",
        },
        examples: ["Benefit", "Least Access"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "حوار النظام (System Dialog)",
          en: "System Dialog",
        },
        role: {
          ar: "قرار مستخدم بيد نظام",
          en: "User decision in system hands",
        },
        detail: {
          ar: "حوار نظام يعرض إذنًا واحدًا محددًا؛ تطبيق لا يستطيع تجميله أو إخفاء رفضه.",
          en: "The system dialog shows one specific permission; the app cannot embellish it or hide denial.",
        },
        examples: ["POST_NOTIFICATIONS"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "النتيجة (Result)",
          en: "Result",
        },
        role: {
          ar: "منح أو رفض بعقد نتيجة",
          en: "Grant or denial via result contract",
        },
        detail: {
          ar: "عقد نتيجة يعيد منحًا أو رفضًا لشيفرة تفرع بصدق بلا افتراض قبول.",
          en: "The result contract returns grant or denial to code branching honestly without assuming acceptance.",
        },
        examples: ["Granted / Denied"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "مسار محترم (Respectable Path)",
          en: "Respectable Path",
        },
        role: {
          ar: "تفعيل أو بديل مفيد",
          en: "Enablement or useful fallback",
        },
        detail: {
          ar: "منح يفعّل إشعارات ورفض يعرض تنبيهًا داخل تطبيق؛ منتج مفيد في الحالين وثقة محفوظة.",
          en: "Grant enables notifications; denial shows an in-app notice. The product is useful either way and trust preserved.",
        },
        examples: ["Fallback", "Trust"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفعل (Action)",
          en: "1 · Action",
        },
        body: {
          ar: "فعّلت تنبيهات دروس؛ السياق واضح قبل أي حوار.",
          en: "You enabled lesson alerts; context is clear before any dialog.",
        },
        nodeIndex: 0,
        payload: "User Intent →",
      },
      {
        title: {
          ar: "2 · الشرح (Rationale)",
          en: "2 · Rationale",
        },
        body: {
          ar: "عرفت لماذا يُطلب الإذن قبل رؤيته.",
          en: "You knew why permission is requested before seeing it.",
        },
        nodeIndex: 1,
        payload: "Benefit →",
      },
      {
        title: {
          ar: "3 · حوار النظام (System Dialog)",
          en: "3 · System Dialog",
        },
        body: {
          ar: "ظهر حوار نظام بإذن إشعارات واحد واضح.",
          en: "The system dialog showed one clear notification permission.",
        },
        nodeIndex: 2,
        payload: "POST_NOTIFICATIONS →",
      },
      {
        title: {
          ar: "4 · النتيجة (Result)",
          en: "4 · Result",
        },
        body: {
          ar: "وصلت نتيجة قرارك لشيفرة التطبيق.",
          en: "Your decision result reached app code.",
        },
        nodeIndex: 3,
        payload: "Granted / Denied →",
      },
      {
        title: {
          ar: "5 · مسار محترم (Respectable Path)",
          en: "5 · Respectable Path",
        },
        body: {
          ar: "اكتمل المسار بتفعيل أو بديل؛ لا طريق مسدود.",
          en: "The path completed with enablement or fallback; no dead end.",
        },
        nodeIndex: 4,
        payload: "Fallback →",
      },
    ],
  },
  "android-kotlin/notifications-background-services-fcm": {
    title: {
      ar: "محاكاة: دفع خادم حتى شاشة درس (FCM Simulation)",
      en: "Simulation: server push to a lesson screen",
    },
    intro: {
      ar: "تتبّع تذكير درس من خادم حتى نقر إشعار: كل محطة مرحلة دفع وعرض، وانقرها لترى حدود بياناتها.",
      en: "Follow a lesson reminder from server to notification tap: each station is a push/display phase; click it to see its data limits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الخادم (Server)",
          en: "Server",
        },
        role: {
          ar: "حدث درس جديد بمعرفه",
          en: "New lesson event with its ID",
        },
        detail: {
          ar: "خادم يعرف درسًا جديدًا لمستخدم فيرسل دفعًا بمعرف درس فقط بلا محتوى حساس.",
          en: "The server knows a new lesson for a user and sends push with a lesson ID only, no sensitive content.",
        },
        examples: ["Lesson ID", "User Token"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "FCM",
          en: "FCM",
        },
        role: {
          ar: "توصيل لرمز جهاز بأولوية عادية",
          en: "Delivery to device token, normal priority",
        },
        detail: {
          ar: "FCM يوصل رسالة لجهاز برمز تسجيل وبأولوية عادية تناسب تذكيرًا لا عاجلًا.",
          en: "FCM delivers the message to the device by registration token at normal priority fitting a reminder, not urgent.",
        },
        examples: ["Device Token", "Normal Priority"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "خدمة الرسائل (Messaging Service)",
          en: "Messaging Service",
        },
        role: {
          ar: "بيانات تصل شيفرة تطبيق",
          en: "Data reaches app code",
        },
        detail: {
          ar: "خدمة رسائل تستقبل معرف درس وتبني إشعارًا محليًا بقناة تذكيرات وأهمية عادية.",
          en: "The messaging service receives the lesson ID and builds a local notification on the reminder channel at normal importance.",
        },
        examples: ["RemoteMessage", "Channel"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإشعار (Notification)",
          en: "Notification",
        },
        role: {
          ar: "عنوان واضح بلا حساس",
          en: "Clear title, nothing sensitive",
        },
        detail: {
          ar: "إشعار بعنوان درس ورابط عميق محدد يظهر درج إشعارات وشاشة قفل بأمان.",
          en: "A notification with lesson title and specific deep link appears safely in the shade and lock screen.",
        },
        examples: ["Deep Link", "Auto Cancel"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "النقر (Tap)",
          en: "Tap",
        },
        role: {
          ar: "رابط عميق لشاشة درس",
          en: "Deep link to lesson screen",
        },
        detail: {
          ar: "نقر يفتح تفاصيل درس بمعرفه ويجلب محتوى مصادقًا؛ إشعار يختفي تلقائيًا.",
          en: "Tap opens lesson detail by ID and fetches authenticated content; the notification auto-cancels.",
        },
        examples: ["Detail Screen", "Authenticated Fetch"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الخادم (Server)",
          en: "1 · Server",
        },
        body: {
          ar: "حدث درس جديد على خادم؛ دفع بمعرف فقط.",
          en: "A new lesson event on the server; push with ID only.",
        },
        nodeIndex: 0,
        payload: "Lesson ID →",
      },
      {
        title: {
          ar: "2 · FCM",
          en: "2 · FCM",
        },
        body: {
          ar: "سافر الدفع عبر FCM لجهازك بأولوية مدروسة.",
          en: "Push traveled via FCM to your device at considered priority.",
        },
        nodeIndex: 1,
        payload: "Device Token →",
      },
      {
        title: {
          ar: "3 · خدمة الرسائل (Messaging Service)",
          en: "3 · Messaging Service",
        },
        body: {
          ar: "وصل معرف درس وبُني إشعار بقناته الصحيحة.",
          en: "Lesson ID arrived; a notification built on its correct channel.",
        },
        nodeIndex: 2,
        payload: "RemoteMessage →",
      },
      {
        title: {
          ar: "4 · الإشعار (Notification)",
          en: "4 · Notification",
        },
        body: {
          ar: "ظهر تذكير درس واضح آمن على شاشة قفل.",
          en: "A clear safe lesson reminder appeared on the lock screen.",
        },
        nodeIndex: 3,
        payload: "Deep Link →",
      },
      {
        title: {
          ar: "5 · النقر (Tap)",
          en: "5 · Tap",
        },
        body: {
          ar: "نقرت ففتح الدرس المحدد؛ اكتملت رحلة الدفع.",
          en: "You tapped and the specific lesson opened; push journey complete.",
        },
        nodeIndex: 4,
        payload: "Detail Screen →",
      },
    ],
  },
  "android-kotlin/camera-media-location-sensors": {
    title: {
      ar: "محاكاة: مسح باركود حي (Barcode Scan Simulation)",
      en: "Simulation: live barcode scanning",
    },
    intro: {
      ar: "تتبّع إطار كاميرا من معاينة حتى نتيجة مسح حديثة: كل محطة مرحلة تحليل، وانقرها لترى ضغطها وإغلاقها.",
      en: "Follow a camera frame from preview to fresh scan result: each station is an analysis phase; click it to see its backpressure and closing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المعاينة (Preview)",
          en: "Preview",
        },
        role: {
          ar: "كاميرا مرتبطة بدورة حياة",
          en: "Camera bound to lifecycle",
        },
        detail: {
          ar: "معاينة CameraX تبدأ بظهور شاشة وتتوقف بمغادرتها؛ لا كاميرا تعمل خفية.",
          en: "CameraX preview starts on screen appearance and stops on leaving; no camera runs hidden.",
        },
        examples: ["PreviewView", "Lifecycle"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "الإطار (Frame)",
          en: "Frame",
        },
        role: {
          ar: "صورة لحظية للتحليل",
          en: "A momentary image for analysis",
        },
        detail: {
          ar: "حالة تحليل تستقبل إطارًا بمعدل كاميرا؛ إطار قديم يُسقط عند انشغال محلل.",
          en: "The analysis use case receives a frame at camera rate; stale frames drop while the analyzer is busy.",
        },
        examples: ["ImageProxy", "Keep Latest"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "التحليل (Analysis)",
          en: "Analysis",
        },
        role: {
          ar: "خيط خلفي بلا حجب معاينة",
          en: "Background thread, preview unblocked",
        },
        detail: {
          ar: "مسح باركود على منفذ خلفي؛ معاينة تستمر سلسة أثناء حساب نتيجة.",
          en: "Barcode scanning on a background executor; preview stays smooth while computing the result.",
        },
        examples: ["Executor", "ML Kit"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإغلاق (Close)",
          en: "Close",
        },
        role: {
          ar: "مخزن إطار يتحرر دائمًا",
          en: "Frame buffer always freed",
        },
        detail: {
          ar: "إطار يُغلق في finally بنجاح أو فشل؛ مخازن لا تتسرب ومعاينة لا تجمد.",
          en: "The frame closes in finally on success or failure; buffers do not leak and preview does not freeze.",
        },
        examples: ["finally", "close()"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "النتيجة (Result)",
          en: "Result",
        },
        role: {
          ar: "باركود حديث لحالة شاشة",
          en: "Fresh barcode to screen state",
        },
        detail: {
          ar: "نتيجة أحدث إطار تحدّث حالة شاشة؛ لا نتيجة قديمة تتجاوز مسحًا حديثًا.",
          en: "The latest frame's result updates screen state; no stale result overtakes a fresh scan.",
        },
        examples: ["State Update", "Fresh Result"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المعاينة (Preview)",
          en: "1 · Preview",
        },
        body: {
          ar: "ظهرت معاينة حية مرتبطة بشاشتك.",
          en: "Live preview appeared bound to your screen.",
        },
        nodeIndex: 0,
        payload: "PreviewView →",
      },
      {
        title: {
          ar: "2 · الإطار (Frame)",
          en: "2 · Frame",
        },
        body: {
          ar: "وصل أحدث إطار لمحلل باركود.",
          en: "The latest frame reached the barcode analyzer.",
        },
        nodeIndex: 1,
        payload: "ImageProxy →",
      },
      {
        title: {
          ar: "3 · التحليل (Analysis)",
          en: "3 · Analysis",
        },
        body: {
          ar: "يُحلل الإطار خلفيًا والمعاينة سلسة.",
          en: "The frame analyzes in background; preview is smooth.",
        },
        nodeIndex: 2,
        payload: "Executor →",
      },
      {
        title: {
          ar: "4 · الإغلاق (Close)",
          en: "4 · Close",
        },
        body: {
          ar: "أُغلق الإطار وتحرر مخزنه لما بعده.",
          en: "The frame closed and its buffer freed for the next.",
        },
        nodeIndex: 3,
        payload: "finally →",
      },
      {
        title: {
          ar: "5 · النتيجة (Result)",
          en: "5 · Result",
        },
        body: {
          ar: "ظهر باركود حديث؛ اكتملت رحلة الإطار.",
          en: "A fresh barcode appeared; the frame journey completes.",
        },
        nodeIndex: 4,
        payload: "State Update →",
      },
    ],
  },
  "android-kotlin/android-security-keystore-network-play-integrity": {
    title: {
      ar: "محاكاة: طلب مصادق عبر طبقات أمن (Security Layers Simulation)",
      en: "Simulation: an authenticated request through security layers",
    },
    intro: {
      ar: "تتبّع طلب بيانات حساسة من رمز محلي حتى قرار خادم: كل محطة طبقة دفاع، وانقرها لترى تهديدها وحدودها.",
      en: "Follow a sensitive data request from local token to server decision: each station is a defense layer; click it to see its threat and limits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "رمز محلي (Local Token)",
          en: "Local Token",
        },
        role: {
          ar: "مشفر بمفتاح عتادي",
          en: "Encrypted with a hardware key",
        },
        detail: {
          ar: "رمز تحديث يفك تشفيره بمفتاح Keystore داخل عتاد؛ مادة مفتاح لا تظهر لشيفرة أو ملف.",
          en: "A refresh token decrypts with a Keystore key inside hardware; key material appears to neither code nor file.",
        },
        examples: ["Keystore", "Encrypted Storage"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "حزمة سليمة (Intact Package)",
          en: "Intact Package",
        },
        role: {
          ar: "تعتيم وإشارة سلامة",
          en: "Obfuscation and integrity signal",
        },
        detail: {
          ar: "حزمة معتمة R8 وإشارة Play Integrity ترفعان كلفة عبث وتبلغان خادمًا بمخاطرة جهاز.",
          en: "An R8-obfuscated package and Play Integrity signal raise tamper cost and inform the server of device risk.",
        },
        examples: ["R8", "Play Integrity"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "شبكة مشفرة (Encrypted Network)",
          en: "Encrypted Network",
        },
        role: {
          ar: "HTTPS بلا نص واضح",
          en: "HTTPS without cleartext",
        },
        detail: {
          ar: "طلب يسافر HTTPS بشهادة موثوقة؛ شبكة معادية ترى اتصالًا مشفرًا لا بيانات أو رمزًا.",
          en: "The request travels HTTPS with a trusted certificate; a hostile network sees an encrypted connection, not data or token.",
        },
        examples: ["HTTPS", "No Cleartext"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "تحقق خادم (Server Validation)",
          en: "Server Validation",
        },
        role: {
          ar: "هوية وصلاحية وبيانات",
          en: "Identity, permission, and data",
        },
        detail: {
          ar: "خادم يتحقق رمزًا وصلاحية كائن وبيانات طلب بلا ثقة بعميل أو إشارة سلامة وحدها.",
          en: "The server validates token, object permission, and request data without trusting the client or integrity signal alone.",
        },
        examples: ["AuthZ", "Input Validation"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "بيانات دنيا (Minimal Data)",
          en: "Minimal Data",
        },
        role: {
          ar: "رد بقدر حاجة شاشة",
          en: "Response sized to screen need",
        },
        detail: {
          ar: "رد يحمل بيانات شاشة فقط لا حقولًا حساسة زائدة؛ تسرب محتمل محدود بأقل وصول.",
          en: "The response carries only screen data, no excess sensitive fields; potential leakage is bounded by least access.",
        },
        examples: ["Least Access", "DTO Mapping"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رمز محلي (Local Token)",
          en: "1 · Local Token",
        },
        body: {
          ar: "فُك رمز محلي بمفتاح عتادي لا يغادر جهازًا.",
          en: "A local token decrypted with a hardware key never leaving the device.",
        },
        nodeIndex: 0,
        payload: "Keystore →",
      },
      {
        title: {
          ar: "2 · حزمة سليمة (Intact Package)",
          en: "2 · Intact Package",
        },
        body: {
          ar: "حزمة أصلية بإشارة سلامة ترافق طلبًا.",
          en: "A genuine package with an integrity signal accompanies the request.",
        },
        nodeIndex: 1,
        payload: "R8 →",
      },
      {
        title: {
          ar: "3 · شبكة مشفرة (Encrypted Network)",
          en: "3 · Encrypted Network",
        },
        body: {
          ar: "سافر الطلب مشفرًا عبر شبكة غير موثوقة.",
          en: "The request traveled encrypted across an untrusted network.",
        },
        nodeIndex: 2,
        payload: "HTTPS →",
      },
      {
        title: {
          ar: "4 · تحقق خادم (Server Validation)",
          en: "4 · Server Validation",
        },
        body: {
          ar: "تحقق خادم من كل شيء قبل قرار بيانات.",
          en: "The server validated everything before a data decision.",
        },
        nodeIndex: 3,
        payload: "AuthZ →",
      },
      {
        title: {
          ar: "5 · بيانات دنيا (Minimal Data)",
          en: "5 · Minimal Data",
        },
        body: {
          ar: "وصلت بيانات دنيا لشاشة؛ اكتملت طبقات دفاع.",
          en: "Minimal data reached the screen; defense layers complete.",
        },
        nodeIndex: 4,
        payload: "Least Access →",
      },
    ],
  },
  "android-kotlin/performance-startup-memory-baseline-profiles": {
    title: {
      ar: "محاكاة: بدء بارد حتى أول تفاعل (Cold Start Simulation)",
      en: "Simulation: cold start to first interaction",
    },
    intro: {
      ar: "تتبّع نقرة أيقونة حتى شاشة تفاعلية سريعة: كل محطة مرحلة بدء، وانقرها لترى ما يؤجل وما يقاس.",
      en: "Follow an icon tap to a fast interactive screen: each station is a startup phase; click it to see what defers and what measures.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "نقرة أيقونة (Icon Tap)",
          en: "Icon Tap",
        },
        role: {
          ar: "عملية جديدة من صفر",
          en: "New process from zero",
        },
        detail: {
          ar: "بدء بارد ينشئ عملية ويحمّل شيفرة؛ ملف أساس يترجم رحلة حرجة مسبقًا عند تثبيت.",
          en: "Cold start creates a process and loads code; a Baseline Profile precompiles the critical journey at install.",
        },
        examples: ["Cold Start", "Baseline Profile"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "تهيئة دنيا (Minimal Init)",
          en: "Minimal Init",
        },
        role: {
          ar: "حرج فقط قبل أول إطار",
          en: "Critical only before first frame",
        },
        detail: {
          ar: "تطبيق ونشاط يهيئان ما يحتاجه أول رسم فقط؛ تحليلات ومكتبات نادرة تنتظر.",
          en: "Application and activity initialize only what first drawing needs; analytics and rare libraries wait.",
        },
        examples: ["Lazy Init", "Defer"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "أول إطار (First Frame)",
          en: "First Frame",
        },
        role: {
          ar: "شاشة مرئية ببيانات محلية",
          en: "Visible screen with local data",
        },
        detail: {
          ar: "قائمة من قاعدة محلية ترسم فورًا دون انتظار شبكة؛ مستخدم يرى قيمة لا شاشة بداية طويلة.",
          en: "A list from the local database draws instantly without waiting for network; the user sees value, not a long splash.",
        },
        examples: ["Local Data", "TTFD"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "أول تفاعل (First Interaction)",
          en: "First Interaction",
        },
        role: {
          ar: "لمس وتمرير سلسان",
          en: "Smooth touch and scrolling",
        },
        detail: {
          ar: "خيط واجهة خفيف وإعادة تركيب مضبوطة يجعلان تمريرًا أول ضمن ميزانية إطار.",
          en: "Light UI thread and controlled recomposition keep first scrolling within frame budget.",
        },
        examples: ["16ms", "Smooth Scroll"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "عمل مؤجل (Deferred Work)",
          en: "Deferred Work",
        },
        role: {
          ar: "غير حرج بعد تفاعل",
          en: "Non-critical after interaction",
        },
        detail: {
          ar: "تحليلات ومزامنة خلفية تبدأ بعد تفاعل بشروط بطارية؛ بدء سريع لا يضحي بميزات.",
          en: "Analytics and background sync start after interaction with battery constraints; fast startup sacrifices no features.",
        },
        examples: ["WorkManager", "Analytics"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نقرة أيقونة (Icon Tap)",
          en: "1 · Icon Tap",
        },
        body: {
          ar: "نقرت أيقونة؛ عملية جديدة تولد بشيفرة مهيأة.",
          en: "You tapped the icon; a new process is born with prepared code.",
        },
        nodeIndex: 0,
        payload: "Cold Start →",
      },
      {
        title: {
          ar: "2 · تهيئة دنيا (Minimal Init)",
          en: "2 · Minimal Init",
        },
        body: {
          ar: "تهيئة دنيا سريعة بلا عمل غير حرج مبكر.",
          en: "Minimal fast initialization without early non-critical work.",
        },
        nodeIndex: 1,
        payload: "Lazy Init →",
      },
      {
        title: {
          ar: "3 · أول إطار (First Frame)",
          en: "3 · First Frame",
        },
        body: {
          ar: "ظهر أول إطار ببيانات محلية فورًا.",
          en: "First frame appeared with local data instantly.",
        },
        nodeIndex: 2,
        payload: "Local Data →",
      },
      {
        title: {
          ar: "4 · أول تفاعل (First Interaction)",
          en: "4 · First Interaction",
        },
        body: {
          ar: "مررت فورًا بسلاسة على جهاز متوسط.",
          en: "You scrolled instantly and smoothly on a mid-range device.",
        },
        nodeIndex: 3,
        payload: "16ms →",
      },
      {
        title: {
          ar: "5 · عمل مؤجل (Deferred Work)",
          en: "5 · Deferred Work",
        },
        body: {
          ar: "بدأ عمل ثانوي خلفيًا؛ اكتمل بدء سريع كامل.",
          en: "Secondary work started in background; fast complete startup done.",
        },
        nodeIndex: 4,
        payload: "WorkManager →",
      },
    ],
  },
  "android-kotlin/accessibility-i18n-rtl-adaptive-layouts": {
    title: {
      ar: "محاكاة: شاشة تتكيف هاتفًا ولوحيًا (Adaptive Layout Simulation)",
      en: "Simulation: a screen adapting phone to tablet",
    },
    intro: {
      ar: "تتبّع شاشة دروس من هاتف مدمج حتى لوحي موسع عربي RTL: كل محطة قرار تكيف، وانقرها لترى مكوناتها نفسها.",
      en: "Follow a lessons screen from compact phone to expanded Arabic RTL tablet: each station is an adaptation decision; click it to see the same components.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "هاتف مدمج (Compact Phone)",
          en: "Compact Phone",
        },
        role: {
          ar: "قائمة واحدة وشريط سفلي",
          en: "One list and bottom bar",
        },
        detail: {
          ar: "عرض مدمج يعرض قائمة دروس بشريط سفلي؛ تفاصيل وجهة تنقل منفصلة عند نقر.",
          en: "Compact width shows a lessons list with bottom bar; detail is a separate navigation destination on tap.",
        },
        examples: ["Compact", "Bottom Bar"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "تدوير (Rotation)",
          en: "Rotation",
        },
        role: {
          ar: "حجم نافذة يتغير حيًا",
          en: "Window size changes live",
        },
        detail: {
          ar: "تدوير أو نافذة مقسمة يغير فئة حجم؛ تخطيط يعيد ترتيب مكونات نفسها بلا فقد حالة.",
          en: "Rotation or split window changes size class; layout rearranges the same components without state loss.",
        },
        examples: ["Window Size Class", "State Kept"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "لوحي موسع (Expanded Tablet)",
          en: "Expanded Tablet",
        },
        role: {
          ar: "قائمة وتفاصيل جنبًا لجنب",
          en: "List and detail side by side",
        },
        detail: {
          ar: "عرض موسع يضع قائمة وتفاصيل معًا وسكة تنقل جانبية؛ اختيار قائمة يحدّث تفاصيل فورًا.",
          en: "Expanded width places list and detail together with a navigation rail; list selection updates detail instantly.",
        },
        examples: ["List-Detail", "Navigation Rail"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "عربي RTL",
          en: "Arabic RTL",
        },
        role: {
          ar: "انعكاس تخطيط وأيقونات اتجاهية",
          en: "Layout and directional icons mirror",
        },
        detail: {
          ar: "اتجاه عربي يعكس ترتيب قائمة وتفاصيل وأيقونات رجوع وتقدم؛ شعار ووسائط لا تنعكس.",
          en: "Arabic direction mirrors list/detail order and back/forward icons; logo and media do not mirror.",
        },
        examples: ["RTL", "Bidi"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "خط كبير (Large Font)",
          en: "Large Font",
        },
        role: {
          ar: "نص مكبر بلا قص أو فيض",
          en: "Scaled text without clipping or overflow",
        },
        detail: {
          ar: "خط نظام كبير يوسع بطاقات مرنة ويلف نصًا؛ إتاحة وتكيف يعملان معًا بلا كسر.",
          en: "Large system font expands flexible cards and wraps text; accessibility and adaptation work together without breaking.",
        },
        examples: ["Font Scale", "Flexible Layout"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هاتف مدمج (Compact Phone)",
          en: "1 · Compact Phone",
        },
        body: {
          ar: "هاتف يعرض قائمة واحدة واضحة بلا ازدحام.",
          en: "Phone shows one clear list without crowding.",
        },
        nodeIndex: 0,
        payload: "Compact →",
      },
      {
        title: {
          ar: "2 · تدوير (Rotation)",
          en: "2 · Rotation",
        },
        body: {
          ar: "دوّرت الجهاز فتكيف تخطيط وحالة باقية.",
          en: "You rotated; layout adapted with state kept.",
        },
        nodeIndex: 1,
        payload: "Window Size Class →",
      },
      {
        title: {
          ar: "3 · لوحي موسع (Expanded Tablet)",
          en: "3 · Expanded Tablet",
        },
        body: {
          ar: "لوحي يعرض قائمة وتفاصيل معًا بلا تنقل زائد.",
          en: "Tablet shows list and detail together without extra navigation.",
        },
        nodeIndex: 2,
        payload: "List-Detail →",
      },
      {
        title: {
          ar: "4 · عربي RTL",
          en: "4 · Arabic RTL",
        },
        body: {
          ar: "انعكس تخطيط عربيًا بقراءة طبيعية من يمين.",
          en: "Layout mirrored into natural right-to-left Arabic reading.",
        },
        nodeIndex: 3,
        payload: "RTL →",
      },
      {
        title: {
          ar: "5 · خط كبير (Large Font)",
          en: "5 · Large Font",
        },
        body: {
          ar: "كبر الخط وبقيت شاشة مقروءة كاملة؛ اكتمل تكيف.",
          en: "Font grew and the screen stayed fully readable; adaptation complete.",
        },
        nodeIndex: 4,
        payload: "Font Scale →",
      },
    ],
  },
  "android-kotlin/release-play-signing-aab-flavors-cicd": {
    title: {
      ar: "محاكاة: إصدار من دمج حتى إنتاج تدريجي (Release Simulation)",
      en: "Simulation: a release from merge to gradual production",
    },
    intro: {
      ar: "تتبّع إصدارًا من دمج شيفرة حتى مستخدمين تدريجيًا: كل محطة بوابة جودة، وانقرها لترى ضمانها وعتبة وقفها.",
      en: "Follow a release from code merge to gradual users: each station is a quality gate; click it to see its guarantee and halt threshold.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "دمج (Merge)",
          en: "Merge",
        },
        role: {
          ar: "CI يبني ويختبر",
          en: "CI builds and tests",
        },
        detail: {
          ar: "طلب دمج يشغل بناء واختبارات وحدوية وواجهة ولقطات وتحليلًا ثابتًا قبل قبول تغيير.",
          en: "A pull request runs build, unit/UI/screenshot tests, and static analysis before accepting change.",
        },
        examples: ["CI", "Tests Green"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "توقيع (Signing)",
          en: "Signing",
        },
        role: {
          ar: "حزمة AAB بمفتاح رفع محمي",
          en: "AAB with a protected upload key",
        },
        detail: {
          ar: "وسم إصدار يبني AAB معتمًا ويوقعه بأسرار CI مؤقتة لا تظهر سجلات أو مستودعًا.",
          en: "A release tag builds an obfuscated AAB and signs it with temporary CI secrets appearing in neither logs nor repository.",
        },
        examples: ["AAB", "Secret Storage"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "مسار داخلي (Internal Track)",
          en: "Internal Track",
        },
        role: {
          ar: "فريق يختبر إصدارًا فعليًا",
          en: "Team tests the actual release",
        },
        detail: {
          ar: "مسار داخلي يوزع بناء إصدار معتمًا لفريق فيختبر تسلسلًا وأداء وإتاحة كما ينشر.",
          en: "An internal track distributes the obfuscated release build to the team, testing serialization, performance, and accessibility as published.",
        },
        examples: ["Internal Testing", "Release Build"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "إنتاج تدريجي (Gradual Production)",
          en: "Gradual Production",
        },
        role: {
          ar: "نسب متصاعدة مراقبة",
          en: "Rising monitored percentages",
        },
        detail: {
          ar: "موافقة بشرية تنشر لنسبة صغيرة وتراقب أعطال وANR ومراجعات قبل تصعيد نسبة تالية.",
          en: "Human approval releases to a small percentage, monitoring crashes, ANRs, and reviews before raising the next percentage.",
        },
        examples: ["1% → 10% → 50%", "Crash Monitor"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "اكتمال أو وقف (Complete or Halt)",
          en: "Complete or Halt",
        },
        role: {
          ar: "قرار بعتبات معلنة",
          en: "Decision by declared thresholds",
        },
        detail: {
          ar: "أعطال سليمة تصعّد لاكتمال، وعطل حرج يوقف نشرًا لإصلاح أعلى رقمًا قبل تعميم ضرر.",
          en: "Healthy crashes escalate to completion; a critical crash halts rollout for a higher-number fix before generalizing harm.",
        },
        examples: ["Halt Threshold", "Fix Release"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دمج (Merge)",
          en: "1 · Merge",
        },
        body: {
          ar: "دمج تغيير بعد اختبارات خضراء كاملة.",
          en: "Change merged after fully green tests.",
        },
        nodeIndex: 0,
        payload: "CI →",
      },
      {
        title: {
          ar: "2 · توقيع (Signing)",
          en: "2 · Signing",
        },
        body: {
          ar: "بُنيت حزمة موقعة بأسرار محمية مؤقتة.",
          en: "A signed bundle built with protected temporary secrets.",
        },
        nodeIndex: 1,
        payload: "AAB →",
      },
      {
        title: {
          ar: "3 · مسار داخلي (Internal Track)",
          en: "3 · Internal Track",
        },
        body: {
          ar: "اختبر فريق إصدارًا فعليًا لا بناء تطوير.",
          en: "The team tested the actual release, not a debug build.",
        },
        nodeIndex: 2,
        payload: "Internal Testing →",
      },
      {
        title: {
          ar: "4 · إنتاج تدريجي (Gradual Production)",
          en: "4 · Gradual Production",
        },
        body: {
          ar: "بدأ إنتاج تدريجي بمراقبة كل مرحلة.",
          en: "Gradual production began with per-stage monitoring.",
        },
        nodeIndex: 3,
        payload: "1% → 10% → 50% →",
      },
      {
        title: {
          ar: "5 · اكتمال أو وقف (Complete or Halt)",
          en: "5 · Complete or Halt",
        },
        body: {
          ar: "اكتمل إصدار بثقة مراقبة أو توقف بأمان عند عتبة.",
          en: "Release completed with monitored confidence or halted safely at a threshold.",
        },
        nodeIndex: 4,
        payload: "Halt Threshold →",
      },
    ],
  },
  "android-kotlin/android-capstone-production-app": {
    title: {
      ar: "محاكاة: مشروع ختامي من فكرة حتى شهادة (Capstone Simulation)",
      en: "Simulation: a capstone from idea to certificate",
    },
    intro: {
      ar: "تتبّع مشروعك من نطاق مضبوط حتى دفاع وشهادة: كل محطة مرحلة إثبات، وانقرها لترى دليلها الروبركي.",
      en: "Follow your project from controlled scope to defense and certificate: each station is a proof phase; click it to see its rubric evidence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "النطاق (Scope)",
          en: "Scope",
        },
        role: {
          ar: "ثلاثة أقسام كاملة مضبوطة",
          en: "Three complete controlled sections",
        },
        detail: {
          ar: "نطاق مشروع محدد بقائمة وتفاصيل ونموذج وملف؛ اكتمال مثبت يفوز اتساعًا مكسورًا.",
          en: "A defined project scope with list, detail, form, and profile; proven completeness beats broken breadth.",
        },
        examples: ["Controlled Scope", "Complete"],
        hue: 150,
      },
      {
        id: "stage-2",
        label: {
          ar: "البناء (Build)",
          en: "Build",
        },
        role: {
          ar: "معمارية وبيانات ومزامنة",
          en: "Architecture, data, and sync",
        },
        detail: {
          ar: "Compose وMVVM وRoom دون اتصال وطابور وWorkManager وحقن Hilt باختبارات هرمية خضراء.",
          en: "Compose, MVVM, offline Room, outbox, WorkManager, and Hilt injection with a green test pyramid.",
        },
        examples: ["MVVM", "Offline-First", "CI Green"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الإثبات (Proof)",
          en: "Proof",
        },
        role: {
          ar: "قياسات ولقطات ومسار داخلي",
          en: "Measurements, screenshots, internal track",
        },
        detail: {
          ar: "أداء جهاز متوسط وإتاحة RTL وخط كبير وأمن نموذج تهديد ومسار متجر داخلي أدلة روبرك.",
          en: "Mid-range performance, RTL/large-font accessibility, threat-model security, and an internal store track are rubric evidence.",
        },
        examples: ["Macrobenchmark", "Screenshots", "Internal Track"],
        hue: 230,
      },
      {
        id: "stage-4",
        label: {
          ar: "الدفاع (Defense)",
          en: "Defense",
        },
        role: {
          ar: "قرارات ومقايضات وحدود صادقة",
          en: "Decisions, trade-offs, honest limits",
        },
        detail: {
          ar: "دفاع يشرح بدائل مرفوضة وسياسة تعارض ونموذج تهديد وقياسات وحدودًا بلا إخفاء.",
          en: "Defense explains rejected alternatives, conflict policy, threat model, measurements, and limits without hiding.",
        },
        examples: ["Trade-offs", "Residual Risks"],
        hue: 265,
      },
      {
        id: "stage-5",
        label: {
          ar: "الشهادة (Certificate)",
          en: "Certificate",
        },
        role: {
          ar: "بوابات وامتحان ومشروع مثبت",
          en: "Gates, exam, and proven project",
        },
        detail: {
          ar: "بوابات وحدات 60% وامتحان نهائي وروبرك مشروع يمنحون شهادة قدرة عملية ومعرض أعمال حيًا.",
          en: "60% unit gates, a final exam, and project rubric grant a practical-ability certificate and a living portfolio.",
        },
        examples: ["60% Gates", "Final Exam", "Portfolio"],
        hue: 300,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النطاق (Scope)",
          en: "1 · Scope",
        },
        body: {
          ar: "حددت نطاقًا مكتملًا قابل إثبات لا أمنيات ضخمة.",
          en: "You defined a completable provable scope, not huge wishes.",
        },
        nodeIndex: 0,
        payload: "Controlled Scope →",
      },
      {
        title: {
          ar: "2 · البناء (Build)",
          en: "2 · Build",
        },
        body: {
          ar: "بُني تطبيق كامل باختبارات خضراء في CI.",
          en: "A complete app built with green CI tests.",
        },
        nodeIndex: 1,
        payload: "MVVM →",
      },
      {
        title: {
          ar: "3 · الإثبات (Proof)",
          en: "3 · Proof",
        },
        body: {
          ar: "جُمعت أدلة قابلة تحقق لكل بند روبرك.",
          en: "Verifiable evidence gathered for every rubric item.",
        },
        nodeIndex: 2,
        payload: "Macrobenchmark →",
      },
      {
        title: {
          ar: "4 · الدفاع (Defense)",
          en: "4 · Defense",
        },
        body: {
          ar: "دافعت بأدلة مشروع وحدود معلنة بثقة.",
          en: "You defended with project evidence and declared limits confidently.",
        },
        nodeIndex: 3,
        payload: "Trade-offs →",
      },
      {
        title: {
          ar: "5 · الشهادة (Certificate)",
          en: "5 · Certificate",
        },
        body: {
          ar: "اكتمل مشروع وشهادة بمنتج وأدلة؛ بداية مسار مهني.",
          en: "Project and certificate complete with product and evidence; a professional path begins.",
        },
        nodeIndex: 4,
        payload: "60% Gates →",
      },
    ],
  },
};
