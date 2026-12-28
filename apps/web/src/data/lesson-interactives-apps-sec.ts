import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive visuals for the app-development and security courses:
 * Flutter, React Native, Tauri, cybersecurity foundations and web security.
 * Attack simulations here are purely conceptual and defensive — they show
 * where a defence stops an attack, never how to carry one out.
 */

const flutterWidgetTree: LessonInteractive = {
  title: {
    ar: "استكشف شجرة الـ Widgets تفاعليًا (Widget Tree Explorer)",
    en: "Explore the widget tree interactively",
  },
  intro: {
    ar: "كل واجهة في Flutter شجرة من الـ Widgets. انقر أي عنصر لترى دوره، ثم شغّل الرحلة لترى ماذا يحدث فعلًا عند الضغط على الزر واستدعاء setState: لا يُعاد رسم الشاشة كلها، بل يُعاد بناء الجزء المتغيّر فقط.",
    en: "Every Flutter UI is a tree of widgets. Click any element to see its role, then play the journey to see what really happens when the button is tapped and setState runs: the whole screen is not redrawn — only the changed part rebuilds.",
  },
  layout: "tree",
  nodes: [
    {
      id: "material-app",
      label: { ar: "MaterialApp الجذر (Root)", en: "MaterialApp Root" },
      role: { ar: "نقطة بداية التطبيق والثيم", en: "App entry point and theme" },
      detail: {
        ar: "جذر الشجرة: يوفّر الثيم (Theme) والتنقّل (Navigator) واللغة لكل ما تحته. أي Widget أسفله يستطيع الوصول إلى هذه القيم عبر BuildContext.",
        en: "The root of the tree: it provides the theme, navigator, and locale to everything below it. Any widget underneath can reach those values through its BuildContext.",
      },
      examples: ["MaterialApp", "ThemeData", "Navigator"],
      hue: 205,
    },
    {
      id: "scaffold",
      label: { ar: "Scaffold الهيكل (Scaffold)", en: "Scaffold" },
      role: { ar: "هيكل الشاشة الأساسي", en: "The basic screen structure" },
      detail: {
        ar: "يمنح الشاشة هيكلها المألوف: شريط علوي (AppBar) وجسم (Body) وزر عائم (FloatingActionButton). هو Widget تركيبي يجمع Widgets أخرى في أماكنها الصحيحة.",
        en: "Gives the screen its familiar structure: an AppBar, a body, and a floating action button. It is a composition widget that places other widgets in the right slots.",
      },
      examples: ["appBar:", "body:", "floatingActionButton:"],
      hue: 190,
    },
    {
      id: "column",
      label: { ar: "Column العمود (Column)", en: "Column" },
      role: { ar: "يرتّب أبناءه عموديًا", en: "Arranges children vertically" },
      detail: {
        ar: "Widget تخطيط (Layout): يمرّر القيود (Constraints) إلى أبنائه ويرتّبهم واحدًا تحت الآخر. القاعدة الذهبية: القيود تنزل من الأب، والأحجام تصعد من الابن.",
        en: "A layout widget: it passes constraints down to its children and stacks them vertically. The golden rule: constraints go down, sizes go up.",
      },
      examples: ["children: []", "mainAxisAlignment"],
      hue: 170,
    },
    {
      id: "counter-text",
      label: { ar: "Text العدّاد (Counter Text)", en: "Counter Text" },
      role: { ar: "يعرض قيمة الحالة الحالية", en: "Displays the current state value" },
      detail: {
        ar: "Widget عديم الحالة (Stateless) يعرض الرقم فقط. عندما تتغير القيمة يُبنى من جديد بنص جديد، بينما يبقى مكانه في الشجرة كما هو.",
        en: "A stateless widget that only displays the number. When the value changes it is rebuilt with new text, while its place in the tree stays the same.",
      },
      examples: ["Text('$_counter')"],
      hue: 145,
    },
    {
      id: "button",
      label: { ar: "ElevatedButton الزر (Button)", en: "ElevatedButton" },
      role: { ar: "يستقبل اللمس ويطلق الحدث", en: "Receives the tap and fires the event" },
      detail: {
        ar: "عند الضغط ينفّذ onPressed الذي يستدعي setState. الزر نفسه لا يرسم الرقم الجديد؛ هو فقط يخبر الإطار أن الحالة تغيّرت.",
        en: "On tap it runs onPressed, which calls setState. The button does not draw the new number itself; it only tells the framework that state changed.",
      },
      examples: ["onPressed: _increment"],
      hue: 120,
    },
    {
      id: "state",
      label: { ar: "State كائن الحالة (State)", en: "State object" },
      role: { ar: "يحفظ القيمة المتغيرة", en: "Holds the changing value" },
      detail: {
        ar: "الـ Widgets نفسها ثابتة (Immutable) وتُستبدل باستمرار، أما كائن State فيعيش طويلًا ويحفظ _counter. هذا الفصل هو سر كفاءة Flutter.",
        en: "Widgets themselves are immutable and constantly replaced, while the State object lives on and holds _counter. This separation is the secret of Flutter's efficiency.",
      },
      examples: ["int _counter = 0", "setState(() {})"],
      hue: 95,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تضغط الزر", en: "1 · You tap the button" },
      body: {
        ar: "يصل اللمس إلى ElevatedButton فينفّذ onPressed. حتى الآن لم يتغير أي شيء على الشاشة.",
        en: "The tap reaches the ElevatedButton and onPressed runs. Nothing on screen has changed yet.",
      },
      nodeIndex: 4,
      payload: "onPressed()",
    },
    {
      title: { ar: "2 · setState تعلّم العنصر", en: "2 · setState marks it dirty" },
      body: {
        ar: "تزيد _counter داخل setState، فيُعلَّم العنصر المرتبط بهذه الحالة بأنه يحتاج إعادة بناء (Dirty) في الإطار التالي.",
        en: "_counter increments inside setState, and the element tied to this state is marked dirty for the next frame.",
      },
      nodeIndex: 5,
      payload: "_counter++",
    },
    {
      title: { ar: "3 · إعادة بناء الجزء المتغيّر", en: "3 · Rebuilding only what changed" },
      body: {
        ar: "يستدعي الإطار build من جديد لهذا الفرع فقط، فيولد Text جديد بالرقم الجديد. بقية الشجرة لا تُلمس.",
        en: "The framework calls build again for this branch only, producing a new Text with the new number. The rest of the tree is untouched.",
      },
      nodeIndex: 3,
      payload: "build()",
    },
    {
      title: { ar: "4 · المقارنة مع الشجرة القديمة", en: "4 · Diffing against the old tree" },
      body: {
        ar: "تقارن شجرة العناصر (Element Tree) الـ Widgets الجديدة بالقديمة: النوع نفسه والمكان نفسه، إذن نحدّث الموجود بدل إنشاء كل شيء من الصفر.",
        en: "The element tree compares new widgets with old ones: same type, same place — so the existing objects are updated instead of recreated from scratch.",
      },
      nodeIndex: 2,
      payload: "diff ✓",
    },
    {
      title: { ar: "5 · التخطيط والرسم", en: "5 · Layout and paint" },
      body: {
        ar: "تُحسب الأحجام والمواضع المتأثرة فقط، ثم يُرسم الرقم الجديد. كل هذا خلال أجزاء من الثانية، فيبدو التحديث فوريًا وسلسًا.",
        en: "Only affected sizes and positions are recalculated, then the new number is painted. All within a frame, so the update feels instant and smooth.",
      },
      nodeIndex: 1,
      payload: "frame ✓",
    },
  ],
};

const reactNativeArchitecture: LessonInteractive = {
  title: {
    ar: "رحلة العرض في React Native (Rendering Journey)",
    en: "The React Native rendering journey",
  },
  intro: {
    ar: "شغّل الرحلة لترى كيف يتحول مكوّن React تكتبه بـ JavaScript إلى عناصر واجهة أصلية حقيقية على الهاتف، وكيف تعود اللمسات إليك. هذه هي المعمارية الجديدة (New Architecture).",
    en: "Play the journey to see how a React component you write in JavaScript becomes real native UI elements on the phone — and how touches travel back to you. This is the New Architecture.",
  },
  layout: "flow",
  nodes: [
    {
      id: "js-thread",
      label: { ar: "خيط JavaScript", en: "JavaScript Thread" },
      role: { ar: "حيث يعيش كود React", en: "Where your React code lives" },
      detail: {
        ar: "يعمل محرك Hermes على تشغيل كودك: المكوّنات والحالة ومنطق التطبيق. إذا انشغل هذا الخيط بحساب طويل، تتجمد الاستجابة للمس.",
        en: "The Hermes engine runs your code: components, state, and app logic. If this thread is busy with a long computation, touch response freezes.",
      },
      examples: ["Hermes", "React", "useState"],
      hue: 195,
    },
    {
      id: "jsi",
      label: { ar: "واجهة JSI المباشرة", en: "JSI Interface" },
      role: { ar: "اتصال مباشر دون وسيط نصي", en: "Direct calls, no text middleman" },
      detail: {
        ar: "تتيح JavaScript Interface للكود استدعاء دوال أصلية مباشرة ومزامنة عند الحاجة، بدل تسلسل كل رسالة إلى JSON وانتظارها في طابور كما في الجسر القديم.",
        en: "The JavaScript Interface lets code call native functions directly — synchronously when needed — instead of serialising every message to JSON and queueing it like the old bridge.",
      },
      examples: ["JSI", "C++ host objects"],
      hue: 175,
    },
    {
      id: "fabric",
      label: { ar: "محرك Fabric", en: "Fabric Renderer" },
      role: { ar: "يحوّل الشجرة إلى عناصر أصلية", en: "Turns the tree into native views" },
      detail: {
        ar: "يأخذ Fabric شجرة React ويبني شجرة ظل (Shadow Tree) يحسب عليها Yoga التخطيط، ثم ينشئ عناصر الواجهة الأصلية أو يحدّثها.",
        en: "Fabric takes the React tree, builds a shadow tree where Yoga computes layout, then creates or updates the native views.",
      },
      examples: ["Fabric", "Yoga layout", "Shadow Tree"],
      hue: 155,
    },
    {
      id: "turbo-modules",
      label: { ar: "وحدات TurboModules", en: "TurboModules" },
      role: { ar: "قدرات الجهاز من JavaScript", en: "Device capabilities from JS" },
      detail: {
        ar: "وحدات أصلية تُحمَّل عند الحاجة فقط (Lazy) وتُستدعى عبر JSI: الكاميرا والتخزين والموقع. كل وحدة لها عقد أنواع (Codegen) يضمن تطابق الطرفين.",
        en: "Native modules loaded lazily and called through JSI: camera, storage, location. Each has a typed contract (Codegen) guaranteeing both sides agree.",
      },
      examples: ["TurboModules", "Codegen"],
      hue: 135,
    },
    {
      id: "native-ui",
      label: { ar: "الواجهة الأصلية", en: "Native UI" },
      role: { ar: "عناصر iOS وAndroid الحقيقية", en: "Real iOS and Android views" },
      detail: {
        ar: "ما تراه ليس صفحة ويب: إنه UIView على iOS وView على Android، لذا تبدو الحركة والتمرير طبيعيين تمامًا كما في التطبيقات الأصلية.",
        en: "What you see is not a web page: it is a UIView on iOS and a View on Android, so motion and scrolling feel fully native.",
      },
      examples: ["UIView", "android.view.View"],
      hue: 110,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تكتب مكوّنًا", en: "1 · You write a component" },
      body: {
        ar: "يصف مكوّن React الشاشة: نص وزر وقائمة. هذه مجرد أوصاف في JavaScript، لم يظهر شيء بعد.",
        en: "A React component describes the screen: text, a button, a list. These are just descriptions in JavaScript — nothing is shown yet.",
      },
      nodeIndex: 0,
      payload: "<View><Text/></View>",
    },
    {
      title: { ar: "2 · العبور عبر JSI", en: "2 · Crossing through JSI" },
      body: {
        ar: "تصل الأوصاف إلى الطرف الأصلي عبر JSI مباشرة، دون تحويلها إلى نصوص JSON وانتظارها في طابور.",
        en: "The descriptions reach the native side directly through JSI, without JSON serialisation or queueing.",
      },
      nodeIndex: 1,
      payload: "JSI call →",
    },
    {
      title: { ar: "3 · التخطيط بـ Yoga", en: "3 · Layout with Yoga" },
      body: {
        ar: "يحسب Yoga أحجام العناصر ومواضعها من قواعد Flexbox التي كتبتها، على شجرة الظل قبل لمس الشاشة.",
        en: "Yoga computes element sizes and positions from your Flexbox rules, on the shadow tree before touching the screen.",
      },
      nodeIndex: 2,
      payload: "layout ✓",
    },
    {
      title: { ar: "4 · عناصر أصلية تظهر", en: "4 · Native views appear" },
      body: {
        ar: "ينشئ Fabric عناصر UIView أو View حقيقية بالمواضع المحسوبة، فتظهر الشاشة أمام المستخدم.",
        en: "Fabric creates real UIView or View objects at the computed positions, and the screen appears.",
      },
      nodeIndex: 4,
      payload: "native views ✓",
    },
    {
      title: { ar: "5 · اللمسة تعود إليك", en: "5 · The touch comes back" },
      body: {
        ar: "عند الضغط على الزر يسافر الحدث عكسيًا إلى JavaScript فينفَّذ onPress، وتتحدث الحالة، وتبدأ الرحلة من جديد للجزء المتغيّر فقط.",
        en: "When the button is pressed, the event travels back to JavaScript, onPress runs, state updates, and the journey repeats for the changed part only.",
      },
      nodeIndex: 0,
      payload: "onPress ✓",
    },
  ],
};

const reactNativeBridge: LessonInteractive = {
  title: {
    ar: "محاكاة الجسر والوحدات الأصلية (Bridge Simulation)",
    en: "Bridge and native module simulation",
  },
  intro: {
    ar: "تتبّع استدعاءً واحدًا من JavaScript إلى وحدة أصلية مكتوبة بـ Kotlin أو Swift ثم عودة النتيجة. ستفهم الفرق بين الجسر القديم (Bridge) والاتصال المباشر الحديث عبر JSI.",
    en: "Follow one call from JavaScript into a native module written in Kotlin or Swift and back. You will see the difference between the old Bridge and modern direct calls through JSI.",
  },
  layout: "flow",
  nodes: [
    {
      id: "js-call",
      label: { ar: "طلب JavaScript", en: "JavaScript Call" },
      role: { ar: "تطلب قدرة من الجهاز", en: "You request a device capability" },
      detail: {
        ar: "تستدعي دالة تبدو عادية تمامًا، مثل قراءة مستوى البطارية أو فتح الكاميرا، دون أن تعرف أن التنفيذ سيحدث بلغة أخرى.",
        en: "You call a function that looks perfectly ordinary — reading the battery level or opening the camera — without knowing it will run in another language.",
      },
      examples: ["await Battery.getLevel()"],
      hue: 195,
    },
    {
      id: "boundary",
      label: { ar: "حدود العبور", en: "The Boundary" },
      role: { ar: "جسر قديم أو JSI مباشر", en: "Old bridge or direct JSI" },
      detail: {
        ar: "في الجسر القديم تُحوَّل الرسالة إلى JSON وتُنتظر في طابور غير متزامن. مع JSI يصبح الاستدعاء مباشرًا، ويمكن أن يكون متزامنًا عند الحاجة.",
        en: "On the old bridge the message becomes JSON and waits in an asynchronous queue. With JSI the call is direct and can be synchronous when needed.",
      },
      examples: ["Bridge (async JSON)", "JSI (direct)"],
      hue: 170,
    },
    {
      id: "native-module",
      label: { ar: "الوحدة الأصلية", en: "Native Module" },
      role: { ar: "Kotlin أو Swift تنفّذ الطلب", en: "Kotlin or Swift does the work" },
      detail: {
        ar: "تستقبل الوحدة الأصلية الطلب وتتحقق من المدخلات ثم تنفّذ العمل الحقيقي. عقد الأنواع (Codegen) يضمن أن الطرفين متفقان على شكل البيانات.",
        en: "The native module receives the request, validates inputs, and does the real work. The typed contract (Codegen) guarantees both sides agree on the data shape.",
      },
      examples: ["Kotlin", "Swift", "Codegen spec"],
      hue: 145,
    },
    {
      id: "os-api",
      label: { ar: "واجهات النظام", en: "OS APIs" },
      role: { ar: "القدرة الفعلية للجهاز", en: "The device's real capability" },
      detail: {
        ar: "هنا تُستخدم واجهات Android وiOS الرسمية: الحساسات والتخزين الآمن والإشعارات. الأذونات (Permissions) تُطلب هنا أيضًا.",
        en: "Here the official Android and iOS APIs are used: sensors, secure storage, notifications. Permissions are requested at this layer too.",
      },
      examples: ["Android SDK", "iOS SDK"],
      hue: 120,
    },
    {
      id: "promise",
      label: { ar: "عودة النتيجة", en: "Result Returns" },
      role: { ar: "تُحسم الـ Promise في كودك", en: "Your Promise resolves" },
      detail: {
        ar: "تعود النتيجة عبر الحدود نفسها فتُحسم الـ Promise أو تُرفض بخطأ واضح. صمّم دائمًا مسار الخطأ: رفض الإذن أو غياب العتاد حالات طبيعية.",
        en: "The result crosses back and your Promise resolves — or rejects with a clear error. Always design the error path: denied permission or missing hardware are normal cases.",
      },
      examples: ["resolve(value)", "reject(error)"],
      hue: 100,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الطلب من JavaScript", en: "1 · The request from JavaScript" },
      body: {
        ar: "تستدعي getLevel وتنتظر النتيجة بـ await. واجهتك تبقى مستجيبة لأن العمل لا يحدث على خيط الواجهة.",
        en: "You call getLevel and await the result. Your UI stays responsive because the work does not happen on the UI thread.",
      },
      nodeIndex: 0,
      payload: "getLevel()",
    },
    {
      title: { ar: "2 · عبور الحدود", en: "2 · Crossing the boundary" },
      body: {
        ar: "يعبر الاستدعاء إلى الطرف الأصلي: رسالة JSON منتظرة في الجسر القديم، أو استدعاء مباشر عبر JSI في المعمارية الجديدة.",
        en: "The call crosses to the native side: a queued JSON message on the old bridge, or a direct JSI call in the New Architecture.",
      },
      nodeIndex: 1,
      payload: "→ native",
    },
    {
      title: { ar: "3 · التنفيذ الأصلي", en: "3 · Native execution" },
      body: {
        ar: "تنفّذ وحدة Kotlin أو Swift الطلب وتقرأ القيمة من نظام التشغيل بعد التحقق من الأذونات.",
        en: "The Kotlin or Swift module executes the request and reads the value from the OS after checking permissions.",
      },
      nodeIndex: 2,
      payload: "Kotlin / Swift",
    },
    {
      title: { ar: "4 · نظام التشغيل يرد", en: "4 · The OS answers" },
      body: {
        ar: "تعيد واجهة النظام القيمة الفعلية، مثل نسبة البطارية 82٪، إلى الوحدة الأصلية.",
        en: "The OS API returns the real value — say, 82% battery — to the native module.",
      },
      nodeIndex: 3,
      payload: "82%",
    },
    {
      title: { ar: "5 · النتيجة في كودك", en: "5 · The result in your code" },
      body: {
        ar: "تُحسم الـ Promise بالقيمة، فتحدّث الحالة ويُعاد عرض الجزء المتغيّر من الشاشة فقط.",
        en: "The Promise resolves with the value, state updates, and only the changed part of the screen re-renders.",
      },
      nodeIndex: 4,
      payload: "await → 0.82 ✓",
    },
  ],
};

const tauriIpc: LessonInteractive = {
  title: {
    ar: "محاكاة IPC في Tauri (IPC Simulation)",
    en: "Tauri IPC simulation",
  },
  intro: {
    ar: "واجهة Tauri صفحة ويب داخل WebView، وقوته في Rust. تتبّع استدعاء invoke واحدًا وهو يعبر قناة IPC إلى أمر Rust ثم تعود النتيجة — مع فحص الصلاحيات في الطريق.",
    en: "A Tauri frontend is a web page inside a WebView; its power lives in Rust. Follow one invoke call as it crosses the IPC channel to a Rust command and back — with a permission check on the way.",
  },
  layout: "flow",
  nodes: [
    {
      id: "webview",
      label: { ar: "الواجهة", en: "Frontend in WebView" },
      role: { ar: "WebView: HTML وCSS وJS", en: "HTML, CSS, and JavaScript" },
      detail: {
        ar: "تعمل واجهتك داخل WebView النظام نفسه، لا متصفح مدمج كامل كما في Electron؛ لهذا تكون تطبيقات Tauri صغيرة الحجم وسريعة الإقلاع.",
        en: "Your UI runs inside the system's own WebView, not a bundled browser like Electron — which is why Tauri apps are small and start fast.",
      },
      examples: ["invoke('greet', { name })"],
      hue: 25,
    },
    {
      id: "ipc-channel",
      label: { ar: "قناة IPC", en: "IPC Channel" },
      role: { ar: "جسر الرسائل الآمن", en: "The secure message bridge" },
      detail: {
        ar: "تُسلسَل الرسالة وتُرسل عبر بروتوكول مخصص إلى عملية Rust. لا يستطيع كود الواجهة لمس نظام الملفات مباشرة؛ كل شيء يمر من هنا.",
        en: "The message is serialised and sent over a custom protocol to the Rust process. Frontend code cannot touch the filesystem directly; everything passes through here.",
      },
      examples: ["invoke()", "JSON payload"],
      hue: 45,
    },
    {
      id: "capability-check",
      label: { ar: "فحص الصلاحيات", en: "Capability Check" },
      role: { ar: "فحص الإذن أولًا", en: "Is this window allowed?" },
      detail: {
        ar: "قبل التنفيذ يتحقق Tauri من ملفات القدرات (Capabilities): هل هذه النافذة مصرّح لها بهذا الأمر؟ إن لم تكن، يُرفض الطلب فورًا.",
        en: "Before execution, Tauri checks the capability files: is this window authorised for this command? If not, the request is rejected immediately.",
      },
      examples: ["capabilities/*.json", "permissions"],
      hue: 75,
    },
    {
      id: "rust-command",
      label: { ar: "أمر Rust", en: "Rust Command" },
      role: { ar: "منطق أصلي آمن", en: "Safe native logic" },
      detail: {
        ar: "دالة Rust معلّمة بـ #[tauri::command] تستقبل المدخلات مُتحققًا من أنواعها، وتنفّذ العمل: ملفات وقواعد بيانات وشبكة بسرعة أصلية.",
        en: "A Rust function marked #[tauri::command] receives type-checked inputs and does the work: files, databases, and networking at native speed.",
      },
      examples: ["#[tauri::command]"],
      hue: 110,
    },
    {
      id: "os-core",
      label: { ar: "نظام التشغيل", en: "Operating System" },
      role: { ar: "القدرات الفعلية للجهاز", en: "The device's real capabilities" },
      detail: {
        ar: "من Rust تصل إلى كل شيء: نظام الملفات والإشعارات وقائمة النظام (Tray) والعمليات. هذه القوة هي سبب أهمية فحص الصلاحيات قبلها.",
        en: "From Rust you can reach everything: filesystem, notifications, system tray, processes. That power is exactly why the permission check before it matters.",
      },
      examples: ["std::fs", "Tray", "Notifications"],
      hue: 150,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الواجهة تطلب", en: "1 · The frontend asks" },
      body: {
        ar: "يضغط المستخدم زر الحفظ، فتستدعي الواجهة invoke مع اسم الأمر والبيانات، وتنتظر Promise بالنتيجة.",
        en: "The user clicks Save, and the frontend calls invoke with the command name and data, awaiting a Promise for the result.",
      },
      nodeIndex: 0,
      payload: "invoke('save_file')",
    },
    {
      title: { ar: "2 · الرسالة تعبر IPC", en: "2 · The message crosses IPC" },
      body: {
        ar: "تُسلسَل البيانات وتسافر عبر القناة إلى عملية Rust. الواجهة نفسها لا تملك أي وصول مباشر للقرص.",
        en: "The data is serialised and travels across the channel to the Rust process. The frontend itself has no direct disk access.",
      },
      nodeIndex: 1,
      payload: "IPC →",
    },
    {
      title: { ar: "3 · فحص القدرات", en: "3 · Capability check" },
      body: {
        ar: "يتحقق Tauri: هل نافذة main مصرّح لها بأمر save_file ضمن قدراتها؟ نعم، فيمر الطلب؛ لو لا، لانتهت الرحلة هنا بالرفض.",
        en: "Tauri checks: is the main window authorised for save_file in its capabilities? Yes, so it passes; if not, the journey would end here in rejection.",
      },
      nodeIndex: 2,
      payload: "allowed ✓",
    },
    {
      title: { ar: "4 · Rust ينفّذ", en: "4 · Rust executes" },
      body: {
        ar: "يستقبل الأمر المدخلات بأنواع مضمونة، يتحقق منها، ثم يكتب الملف فعليًا على القرص.",
        en: "The command receives type-guaranteed inputs, validates them, then actually writes the file to disk.",
      },
      nodeIndex: 3,
      payload: "fs::write ✓",
    },
    {
      title: { ar: "5 · النتيجة تعود", en: "5 · The result returns" },
      body: {
        ar: "تعود قيمة Ok أو Err عبر القناة نفسها فتُحسم الـ Promise، وتعرض الواجهة رسالة نجاح أو خطأ واضحًا للمستخدم.",
        en: "An Ok or Err value returns across the same channel, the Promise settles, and the UI shows success or a clear error.",
      },
      nodeIndex: 0,
      payload: "Promise ✓",
    },
  ],
};

const tauriCapabilities: LessonInteractive = {
  title: {
    ar: "محاكاة الدفاع بالصلاحيات (Capability Defence Simulation)",
    en: "Capability defence simulation",
  },
  intro: {
    ar: "ماذا لو حاول محتوى غير موثوق داخل النافذة استدعاء أمر خطير؟ شغّل المحاكاة لترى كيف توقفه طبقات الدفاع في Tauri قبل أن يصل إلى نظام التشغيل.",
    en: "What if untrusted content inside the window tried to call a dangerous command? Play the simulation to see how Tauri's defence layers stop it before it reaches the operating system.",
  },
  layout: "flow",
  nodes: [
    {
      id: "untrusted",
      label: { ar: "محتوى غير موثوق", en: "Untrusted Content" },
      role: { ar: "يحاول تجاوز حدوده", en: "Tries to exceed its bounds" },
      detail: {
        ar: "افترض أن صفحة خارجية أو إضافة حاولت استدعاء أمر حذف ملفات. في نموذج Tauri الأمني، الواجهة غير موثوقة افتراضيًا مهما كان مصدرها.",
        en: "Suppose an external page or plugin tried to call a file-deletion command. In Tauri's security model, the frontend is untrusted by default, whatever its source.",
      },
      examples: ["invoke('delete_all')"],
      hue: 0,
    },
    {
      id: "capability-gate",
      label: { ar: "بوابة القدرات", en: "Capability Gate" },
      role: { ar: "القائمة البيضاء أولًا", en: "The allow-list first" },
      detail: {
        ar: "كل نافذة لها قدرات معلنة صراحة في ملفات JSON. أمر غير مذكور في القائمة يُرفض قبل أي تنفيذ، حتى لو كان الأمر موجودًا في Rust.",
        en: "Each window has capabilities declared explicitly in JSON files. A command not on the list is rejected before any execution, even if it exists in Rust.",
      },
      examples: ["capabilities/main.json"],
      hue: 35,
    },
    {
      id: "permission-scope",
      label: { ar: "نطاق الصلاحية", en: "Permission Scope" },
      role: { ar: "حتى المسموح محدود النطاق", en: "Even allowed is scoped" },
      detail: {
        ar: "الصلاحيات الممنوحة يمكن تقييدها بنطاق: قراءة مجلد المستندات فقط مثلًا، لا القرص كله. هذا مبدأ أقل صلاحية ممكنة (Least Privilege).",
        en: "Granted permissions can be scoped: read only the documents folder, for example, not the whole disk. This is the principle of least privilege.",
      },
      examples: ["fs:allow-read", "scope: $DOCUMENT/**"],
      hue: 70,
    },
    {
      id: "rust-validation",
      label: { ar: "تحقق Rust", en: "Rust Validation" },
      role: { ar: "لا تثق بالمدخلات أبدًا", en: "Never trust the inputs" },
      detail: {
        ar: "حتى الطلب المصرّح له يمر بتحقق الأنواع والقيم داخل الأمر نفسه. الدفاع طبقات: قدرات ثم نطاق ثم تحقق، فلا نقطة فشل واحدة.",
        en: "Even an authorised request passes type and value validation inside the command itself. Defence in layers: capabilities, then scope, then validation — no single point of failure.",
      },
      examples: ["Result<T, String>"],
      hue: 110,
    },
    {
      id: "os-protected",
      label: { ar: "النظام محمي", en: "OS Protected" },
      role: { ar: "الطلب الخبيث لم يصل أبدًا", en: "The hostile request never arrived" },
      detail: {
        ar: "النتيجة: توقف الطلب عند البوابة الأولى وسُجّل الرفض. المستخدم لا يلاحظ شيئًا، وملفاته كما هي. هكذا يعمل الأمن بالتصميم.",
        en: "The result: the request stopped at the first gate and the rejection was logged. The user notices nothing, and their files are untouched. That is security by design.",
      },
      examples: ["rejected + logged ✓"],
      hue: 150,
    },
  ],
  steps: [
    {
      title: { ar: "1 · المحاولة تبدأ", en: "1 · The attempt begins" },
      body: {
        ar: "يحاول محتوى غير موثوق استدعاء أمر حذف عبر invoke، مقلّدًا كود واجهتك الشرعي.",
        en: "Untrusted content tries to invoke a deletion command, imitating your legitimate frontend code.",
      },
      nodeIndex: 0,
      payload: "invoke('delete_all')",
    },
    {
      title: { ar: "2 · البوابة تسأل: هل هو مصرّح؟", en: "2 · The gate asks: authorised?" },
      body: {
        ar: "تفحص بوابة القدرات قائمة هذه النافذة: أمر الحذف غير موجود فيها أصلًا، فيُرفض الطلب فورًا.",
        en: "The capability gate checks this window's list: the deletion command is not on it at all, so the request is rejected immediately.",
      },
      nodeIndex: 1,
      payload: "denied ✕",
    },
    {
      title: { ar: "3 · وحتى المسموح محدود", en: "3 · Even allowed is limited" },
      body: {
        ar: "لو جرّب المحتوى أمر قراءة مصرّحًا به لكن خارج نطاقه، كقراءة مجلد النظام، لرفضه النطاق أيضًا.",
        en: "If the content tried an authorised read command outside its scope — like reading a system folder — the scope would reject it too.",
      },
      nodeIndex: 2,
      payload: "out of scope ✕",
    },
    {
      title: { ar: "4 · التحقق آخر خط", en: "4 · Validation is the last line" },
      body: {
        ar: "وما يمر من البوابات يخضع لتحقق الأنواع والقيم في Rust، فتُرفض المدخلات الشاذة قبل أي أثر.",
        en: "Whatever passes the gates faces type and value validation in Rust, so malformed inputs are rejected before any effect.",
      },
      nodeIndex: 3,
      payload: "validate ✓",
    },
    {
      title: { ar: "5 · النظام سالم", en: "5 · The system is safe" },
      body: {
        ar: "لم يصل أي طلب خبيث إلى نظام التشغيل. ثلاث طبقات مستقلة تعني أن اختراق واحدة لا يكفي أبدًا.",
        en: "No hostile request reached the operating system. Three independent layers mean breaching one is never enough.",
      },
      nodeIndex: 4,
      payload: "protected ✓",
    },
  ],
};

const webSecurity: LessonInteractive = {
  title: {
    ar: "محاكاة هجوم ودفاع آمنة (Attack & Defence Simulation)",
    en: "Safe attack and defence simulation",
  },
  intro: {
    ar: "محاكاة تعليمية آمنة تمامًا: نتتبع مدخلات غير موثوقة وهي تحاول الوصول إلى قاعدة البيانات ومتصفح الضحية، ونرى أين توقفها كل طبقة دفاع. الهدف أن تبني الدفاع، لا الهجوم.",
    en: "A fully safe educational simulation: we follow untrusted input trying to reach the database and a victim's browser, and see where each defence layer stops it. The goal is building the defence, not the attack.",
  },
  layout: "flow",
  nodes: [
    {
      id: "untrusted-input",
      label: { ar: "مدخلات غير موثوقة", en: "Untrusted Input" },
      role: { ar: "كل ما يأتي من المستخدم", en: "Everything from the user" },
      detail: {
        ar: "القاعدة الأولى في أمن الويب: كل مدخل قادم من المتصفح غير موثوق حتى يثبت العكس، مهما بدا بريئًا في الواجهة.",
        en: "The first rule of web security: every input from the browser is untrusted until proven otherwise, however innocent it looks in the UI.",
      },
      examples: ["form fields", "URL params", "headers"],
      hue: 0,
    },
    {
      id: "validation",
      label: { ar: "التحقق بالخادم", en: "Server Validation" },
      role: { ar: "الشكل والطول والنوع", en: "Shape, length, and type" },
      detail: {
        ar: "يتحقق الخادم من نوع كل قيمة وطولها وصيغتها ويرفض ما لا يطابق. التحقق في المتصفح للتجربة فقط؛ الحقيقي دائمًا على الخادم.",
        en: "The server checks each value's type, length, and format and rejects mismatches. Browser validation is only for user experience; the real check is always on the server.",
      },
      examples: ["allow-list", "max length"],
      hue: 40,
    },
    {
      id: "parameterized",
      label: { ar: "استعلامات آمنة", en: "Parameterized Queries" },
      role: { ar: "توقف حقن SQL", en: "Stops SQL injection" },
      detail: {
        ar: "تُرسل القيم إلى قاعدة البيانات منفصلة عن نص الاستعلام، فتُعامل دائمًا كبيانات لا كأوامر. بهذا يموت حقن SQL من جذوره.",
        en: "Values are sent to the database separately from the query text, so they are always treated as data, never as commands. SQL injection dies at the root.",
      },
      examples: ["WHERE id = ?", "ORM bindings"],
      hue: 80,
    },
    {
      id: "output-encoding",
      label: { ar: "ترميز المخرجات", en: "Output Encoding" },
      role: { ar: "يوقف XSS", en: "Stops XSS" },
      detail: {
        ar: "عند عرض بيانات المستخدم في الصفحة تُرمَّز الرموز الخاصة، فيظهر النص كنص ولا يُنفَّذ كشيفرة في متصفح أي زائر.",
        en: "When user data is shown on a page, special characters are encoded, so the text displays as text and never executes as code in any visitor's browser.",
      },
      examples: ["escape HTML", "framework auto-escape"],
      hue: 120,
    },
    {
      id: "csrf-csp",
      label: { ar: "CSRF وCSP", en: "CSRF Tokens & CSP" },
      role: { ar: "شبكة أمان أخيرة", en: "The final safety net" },
      detail: {
        ar: "رمز CSRF مع كوكيز SameSite يمنع المواقع الأخرى من تنفيذ طلبات باسم المستخدم، وسياسة CSP تقيّد ما يستطيع المتصفح تشغيله حتى لو تسلل شيء.",
        en: "A CSRF token with SameSite cookies stops other sites from acting in the user's name, and a CSP policy restricts what the browser may run even if something slips through.",
      },
      examples: ["CSRF token", "SameSite=Lax", "CSP header"],
      hue: 160,
    },
  ],
  steps: [
    {
      title: { ar: "1 · مدخل مشبوه يصل", en: "1 · Suspicious input arrives" },
      body: {
        ar: "يُرسل نموذج بحث بقيمة مصممة لخداع قاعدة البيانات أو المتصفح. الخادم يعاملها كغير موثوقة من اللحظة الأولى.",
        en: "A search form is submitted with a value crafted to trick the database or the browser. The server treats it as untrusted from the first moment.",
      },
      nodeIndex: 0,
      payload: "untrusted →",
    },
    {
      title: { ar: "2 · التحقق يرفض الشاذ", en: "2 · Validation rejects the abnormal" },
      body: {
        ar: "يفحص الخادم النوع والطول والصيغة؛ ما لا يطابق المتوقع يُرفض قبل أن يلمس أي منطق داخلي.",
        en: "The server checks type, length, and format; anything unexpected is rejected before touching any internal logic.",
      },
      nodeIndex: 1,
      payload: "validate",
    },
    {
      title: { ar: "3 · قاعدة البيانات محصّنة", en: "3 · The database is shielded" },
      body: {
        ar: "ما يمر يصل إلى الاستعلام كقيمة مُعامَلة منفصلة، فلا يستطيع تغيير منطق الاستعلام مهما احتوى.",
        en: "What passes reaches the query as a separate parameter value, so it cannot alter the query's logic whatever it contains.",
      },
      nodeIndex: 2,
      payload: "data ≠ command ✓",
    },
    {
      title: { ar: "4 · العرض آمن", en: "4 · Display is safe" },
      body: {
        ar: "عند عرض النتيجة تُرمَّز الرموز الخاصة، فيراها الزوار نصًا عاديًا ولا تعمل أي شيفرة في متصفحاتهم.",
        en: "When the result is displayed, special characters are encoded, so visitors see plain text and no code runs in their browsers.",
      },
      nodeIndex: 3,
      payload: "encoded ✓",
    },
    {
      title: { ar: "5 · شبكة الأمان الأخيرة", en: "5 · The final safety net" },
      body: {
        ar: "حتى لو أخطأت طبقة، تمنع رموز CSRF وSameSite وCSP الضرر. الدفاع طبقات، فلا تعتمد على جدار واحد أبدًا.",
        en: "Even if one layer fails, CSRF tokens, SameSite, and CSP prevent harm. Defence in layers — never rely on a single wall.",
      },
      nodeIndex: 4,
      payload: "defence in depth ✓",
    },
  ],
};

const phishingDefence: LessonInteractive = {
  title: {
    ar: "محاكاة دفاع ضد التصيّد (Phishing Defence Simulation)",
    en: "Phishing defence simulation",
  },
  intro: {
    ar: "محاكاة آمنة لرسالة تصيّد نموذجية: نتتبعها من وصولها إلى بريدك حتى لحظة القرار، ونرى العلامات التي تكشفها والدفاعات التي تجعل حتى الخطأ غير قاتل.",
    en: "A safe simulation of a typical phishing message: we follow it from your inbox to the moment of decision, seeing the signs that expose it and the defences that make even a mistake non-fatal.",
  },
  layout: "flow",
  nodes: [
    {
      id: "lure",
      label: { ar: "الرسالة الطُعم", en: "The Lure" },
      role: { ar: "استعجال وخوف وفضول", en: "Urgency, fear, curiosity" },
      detail: {
        ar: "تبدأ معظم الهجمات برسالة تدفعك للتصرف فورًا: حسابك سيُغلق، طردك ينتظر، جائزة بانتظارك. الاستعجال نفسه أول علامة تحذير.",
        en: "Most attacks start with a message pushing you to act now: your account will close, a parcel waits, a prize awaits. The urgency itself is the first warning sign.",
      },
      examples: ["act now!", "verify immediately"],
      hue: 0,
    },
    {
      id: "inspect",
      label: { ar: "فحص المرسل والرابط", en: "Inspect Sender & Link" },
      role: { ar: "ثلاثون ثانية تنقذك", en: "Thirty seconds save you" },
      detail: {
        ar: "تحقق من عنوان المرسل كاملًا لا الاسم المعروض، ومرّر فوق الرابط لترى وجهته الحقيقية دون ضغط. اختلاف حرف واحد يعني موقعًا مزيفًا.",
        en: "Check the full sender address, not the display name, and hover over the link to see its real destination without clicking. One different letter means a fake site.",
      },
      examples: ["sender domain", "link preview"],
      hue: 40,
    },
    {
      id: "fake-page",
      label: { ar: "الصفحة المزيفة", en: "The Fake Page" },
      role: { ar: "نسخة طبق الأصل ظاهريًا", en: "A visual copy of the real one" },
      detail: {
        ar: "الصفحة المزيفة تنسخ الشعار والألوان بدقة، لكن عنوانها في شريط المتصفح مختلف. القاعدة: ادخل حساباتك من التطبيق الرسمي أو بكتابة العنوان بنفسك.",
        en: "The fake page copies the logo and colours perfectly, but its address in the browser bar differs. The rule: reach your accounts via the official app or by typing the address yourself.",
      },
      examples: ["check the domain"],
      hue: 80,
    },
    {
      id: "mfa-passkey",
      label: { ar: "MFA وPasskeys", en: "MFA & Passkeys" },
      role: { ar: "حتى الخطأ لا يكفي المهاجم", en: "Even a mistake is not enough" },
      detail: {
        ar: "لو سُرقت كلمة المرور، توقف المصادقة متعددة العوامل (MFA) الدخول. ومفاتيح المرور (Passkeys) أقوى: مرتبطة بالموقع الحقيقي فلا تعمل على المزيف أصلًا.",
        en: "If a password is stolen, multi-factor authentication still blocks entry. Passkeys are stronger: bound to the real site, they simply do not work on the fake one.",
      },
      examples: ["MFA", "Passkeys", "authenticator app"],
      hue: 120,
    },
    {
      id: "report",
      label: { ar: "الإبلاغ والحظر", en: "Report & Block" },
      role: { ar: "تحمي غيرك أيضًا", en: "You protect others too" },
      detail: {
        ar: "أبلغ عن الرسالة كتصيّد واحظر المرسل. إبلاغك يدرّب المرشحات ويحمي زملاءك الذين وصلتهم الرسالة نفسها.",
        en: "Report the message as phishing and block the sender. Your report trains the filters and protects colleagues who received the same message.",
      },
      examples: ["report phishing", "block sender"],
      hue: 160,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الرسالة تصل", en: "1 · The message arrives" },
      body: {
        ar: "رسالة تدّعي أن حسابك سيُغلق خلال ساعات وتطلب التحقق الفوري. لاحظ الاستعجال المصمم لمنعك من التفكير.",
        en: "A message claims your account will close within hours and demands immediate verification. Notice the urgency designed to stop you thinking.",
      },
      nodeIndex: 0,
      payload: "urgent!",
    },
    {
      title: { ar: "2 · تتوقف وتفحص", en: "2 · You pause and inspect" },
      body: {
        ar: "بدل الضغط، تفحص عنوان المرسل كاملًا ووجهة الرابط: النطاق لا يطابق الجهة الحقيقية. انكشفت الخدعة.",
        en: "Instead of clicking, you check the full sender address and the link destination: the domain does not match the real organisation. The trick is exposed.",
      },
      nodeIndex: 1,
      payload: "domain ✕",
    },
    {
      title: { ar: "3 · لا تدخل من الرابط", en: "3 · You do not enter via the link" },
      body: {
        ar: "للاطمئنان على حسابك تفتح التطبيق الرسمي مباشرة؛ كل شيء طبيعي، فتتأكد أن الرسالة كانت مزيفة.",
        en: "To check your account you open the official app directly; everything is normal, confirming the message was fake.",
      },
      nodeIndex: 2,
      payload: "official app ✓",
    },
    {
      title: { ar: "4 · دفاعك الاحتياطي جاهز", en: "4 · Your backup defence is ready" },
      body: {
        ar: "حتى لو أخطأت يومًا، المصادقة متعددة العوامل ومفاتيح المرور تجعل كلمة المرور المسروقة وحدها عديمة الفائدة.",
        en: "Even if you slip one day, MFA and passkeys make a stolen password alone useless.",
      },
      nodeIndex: 3,
      payload: "MFA ✓",
    },
    {
      title: { ar: "5 · تبلّغ وتحظر", en: "5 · You report and block" },
      body: {
        ar: "تبلّغ عن الرسالة وتحظر المرسل، فتحمي نفسك وتساعد المرشحات على حماية الجميع من الرسالة التالية.",
        en: "You report the message and block the sender, protecting yourself and helping filters protect everyone from the next one.",
      },
      nodeIndex: 4,
      payload: "reported ✓",
    },
  ],
};

export const appsSecInteractives: Record<string, LessonInteractive> = {
  "flutter/flutter-widget-tree-state": flutterWidgetTree,
  "react-native/react-native-mental-model-new-architecture":
    reactNativeArchitecture,
  "react-native/react-native-native-modules-bridging": reactNativeBridge,
  "tauri/tauri-ipc-deep-dive": tauriIpc,
  "tauri/tauri-permissions-capabilities-security": tauriCapabilities,
  "cybersecurity-foundations/web-app-security-basics": webSecurity,
  "cybersecurity-foundations/phishing-social-engineering": phishingDefence,
};
