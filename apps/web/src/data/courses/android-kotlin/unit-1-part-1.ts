import type { CourseLesson } from "@/data/course-types";

export const androidKotlinUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "android-mental-model-studio-first-app",
    titleAr:
      "النموذج الذهني لأندرويد (Android Mental Model) وأول تطبيق في Android Studio",
    titleEn: "The Android mental model and your first app in Android Studio",
    summaryAr:
      "مدخل تطوير تطبيقات أندرويد الأصلي (Native Android) بـKotlin وJetpack Compose ضمن عائلة تطبيقات الهاتف وسطح المكتب، بعد أساسيات برمجة أولى. أندرويد ليس «لغة» بل منظومة: نظام تشغيل يدير عمليات التطبيقات وذاكرتها، وإطار عمل (Framework) بمكونات مثل النشاط (Activity)، وأدوات بناء Gradle، ومتجر Google Play بقواعد نشر صارمة. نبني هنا الخريطة كاملة ثم أول تطبيق يعمل على محاكي (Emulator) أو هاتف حقيقي.",
    summaryEn:
      "Entry to native Android development with Kotlin and Jetpack Compose in the mobile/desktop family, after a first programming course. Android is not a language but a system: an OS managing app processes and memory, a framework with components such as Activity, Gradle build tooling, and Google Play with strict publishing rules. We map the whole system, then run a first app on an emulator or a real phone.",
    duration: "80 دقيقة",
    source: "https://developer.android.com/studio/intro",
    prerequisitesAr: [
      "موضع الكورس: تخصص تطبيقات هاتف أصلي بعد كورس برمجة أول (Python أو JavaScript أو Java)؛ نفترض متغيرات ودوالًا وأصنافًا أساسية.",
      "جهاز تطوير بذاكرة 16GB يفضّل، وAndroid Studio حديث، وهاتف أندرويد اختياري للتجربة الحقيقية.",
    ],
    prerequisitesEn: [
      "Placement: a native mobile specialization after a first programming course (Python, JavaScript, or Java); variables, functions, and basic classes assumed.",
      "A development machine, preferably 16GB RAM, current Android Studio, and an optional Android phone for real-device testing.",
    ],
    objectivesAr: [
      "رسم طبقات أندرويد: نواة Linux ووقت تشغيل ART وإطار العمل والتطبيق.",
      "التمييز بين التطوير الأصلي (Native) وعابر المنصات (Cross-Platform) ومتى يفوز كلٌّ منهما.",
      "إنشاء مشروع Compose وتشغيله على محاكي وهاتف وفهم بنية مجلداته.",
      "شرح دور Gradle وملفات البناء وإصدارات SDK: compileSdk وtargetSdk وminSdk.",
      "قراءة Logcat وتشخيص أول أخطاء البناء والتشغيل بثقة.",
    ],
    objectivesEn: [
      "Draw Android's layers: Linux kernel, ART runtime, framework, and app.",
      "Distinguish native from cross-platform development and when each wins.",
      "Create a Compose project, run it on emulator and phone, and understand its folders.",
      "Explain Gradle, build files, and SDK levels: compileSdk, targetSdk, minSdk.",
      "Read Logcat and diagnose first build and runtime errors confidently.",
    ],
    explanationAr: [
      "كل تطبيق أندرويد يعيش في عملية (Process) معزولة بهوية Linux خاصة (UID)، وذاكرة لا يشاركها مع غيره، وصندوق رمل (Sandbox) يمنعه من ملفات التطبيقات الأخرى. هذا العزل هو أساس أمن أندرويد ونموذجه الذهني الأول: التطبيق ضيف عند نظام التشغيل، يستطيع النظام قتله عند ضغط الذاكرة، ويطلب منه الموارد عبر واجهات الإطار لا مباشرة. من يفهم هذا يفهم لماذا توجد دورة حياة (Lifecycle) وأذونات (Permissions) ومكونات يديرها النظام لا أنت.",
      "فوق النواة يعمل وقت تشغيل أندرويد (Android Runtime - ART) الذي ينفّذ شيفرة Kotlin بعد ترجمتها إلى بايت كود DEX ثم شيفرة آلة، وإطار العمل (Framework) الذي يمنحك النشاط (Activity) والخدمة (Service) ومستقبل البث (Broadcast Receiver) ومزوّد المحتوى (Content Provider). في التطوير الحديث تكتب واجهتك بـJetpack Compose التصريحية (Declarative UI): تصف كيف تبدو الشاشة لحالة معينة، والإطار يعيد الرسم عند تغير الحالة، بدل أوامر متسلسلة لتعديل عناصر.",
      "الأصلي مقابل عابر المنصات قرار اقتصادي وتقني: Flutter وReact Native بقاعدة شيفرة واحدة لسرعة الوصول لمنصتين، والأصلي بـKotlin لأقصى أداء وتكامل مع أحدث واجهات أندرويد (ودجتات، إشعارات، كاميرا، خدمات خلفية) وبلا طبقة وسيطة عند تصحيح الأعطال العميقة. هذا الكورس يبني المسار الأصلي كاملًا: Compose، معمارية MVVM، بيانات Room وشبكات، خلفية وإشعارات، أمن وأداء، ونشر على Google Play.",
      "أدواتك اليومية ثلاث: Android Studio بيئة التطوير (IDE) بمحرر ومصحح أخطاء ومصمم معاينة، وGradle نظام البناء الذي يجمع الشيفرة والموارد والمكتبات في حزمة APK أو AAB، والمحاكي (Emulator) أو الهاتف الحقيقي للتشغيل. ملف build.gradle.kts يعلن إصدارات SDK والتبعيات، وAndroidManifest.xml يعلن مكونات التطبيق وأذوناته للنظام. أول نجاح اليوم: تطبيق يعرض تحية ويستجيب لنقرة.",
    ],
    explanationEn: [
      "Every Android app lives in an isolated process with its own Linux UID, unshared memory, and a sandbox blocking other apps' files. This isolation is Android's security foundation and first mental model: the app is a guest of the OS, which may kill it under memory pressure, and it requests resources through framework APIs, never directly. Understand this and you understand why there is a lifecycle, permissions, and components the system manages, not you.",
      "Above the kernel runs the Android Runtime (ART), executing Kotlin code compiled to DEX bytecode then machine code, and the framework granting Activity, Service, Broadcast Receiver, and Content Provider components. In modern development you write UI with declarative Jetpack Compose: describe how the screen looks for a given state and the framework redraws when state changes, instead of imperative commands mutating views.",
      "Native versus cross-platform is an economic and technical decision: Flutter and React Native share one codebase for speed across two platforms; native Kotlin gives maximum performance, deepest integration with the newest Android APIs (widgets, notifications, camera, background services), and no intermediary layer when debugging deep issues. This course builds the full native path: Compose, MVVM architecture, Room data and networking, background work and notifications, security and performance, and Google Play release.",
      "Your daily tools are three: Android Studio, the IDE with editor, debugger, and preview; Gradle, the build system assembling code, resources, and libraries into an APK or AAB; and the emulator or a real phone to run on. build.gradle.kts declares SDK levels and dependencies; AndroidManifest.xml declares the app's components and permissions to the system. Today's first win: an app showing a greeting and responding to a tap.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الطبقات والأدوات، هذا أصغر تطبيق Compose يعمل: شاشة تعرض تحية وزرًّا يعدّ النقرات. انسخه في MainActivity وشغّله، ثم غيّر النص ولاحظ إعادة الرسم فورًا.",
          ],
          en: [
            "Before layers and tools, here is the smallest working Compose app: a screen showing a greeting and a button counting taps. Paste it into MainActivity, run it, then change the text and watch it redraw instantly.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'class MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent { Greeting() }\n    }\n}\n\n@Composable\nfun Greeting() {\n    var taps by remember { mutableIntStateOf(0) }\n    Button(onClick = { taps++ }) { Text("مرحبًا أندرويد: $taps") }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `class MainActivity : ComponentActivity()` يعرّف شاشة التطبيق الرئيسية ويرث قدرات النشاط من الإطار. (2) `override fun onCreate(...)` دالة يناديها النظام عند إنشاء الشاشة؛ أنت لا تناديها بنفسك. (3) `super.onCreate(savedInstanceState)` ينفّذ تهيئة الإطار أولًا، وحذفه يسبب انهيارًا. (4) `setContent { Greeting() }` يركّب واجهة Compose داخل الشاشة. (5) `@Composable fun Greeting()` دالة واجهة تصف ما يُرسم؛ الوسم يخبر المترجم أنها لبناء واجهة. (6) `var taps by remember { mutableIntStateOf(0) }` حالة (State) محفوظة عبر إعادة الرسم تبدأ بصفر. (7) `Button(onClick = { taps++ })` زر يزيد العداد عند النقر، فتتغير الحالة ويُعاد رسم النص تلقائيًا. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `class MainActivity : ComponentActivity()` defines the main screen, inheriting Activity abilities from the framework. (2) `override fun onCreate(...)` is called by the system when the screen is created; you never call it yourself. (3) `super.onCreate(savedInstanceState)` runs framework initialization first; removing it crashes. (4) `setContent { Greeting() }` mounts the Compose UI inside the screen. (5) `@Composable fun Greeting()` is a UI function describing what to draw; the annotation marks it as UI-building. (6) `var taps by remember { mutableIntStateOf(0) }` is state kept across redraws, starting at zero. (7) `Button(onClick = { taps++ })` increments on tap; state changes and the text redraws automatically. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput:
            "شاشة فيها زر «مرحبًا أندرويد: 0»؛ كل نقرة تزيد الرقم واحدًا",
        },
      },
      {
        title: {
          ar: "بنية المشروع وGradle: أين يعيش كل شيء؟",
          en: "Project structure and Gradle: where everything lives",
        },
        paragraphs: {
          ar: [
            "مشروع أندرويد الحديث وحدة تطبيق واحدة غالبًا (app) داخل جذر فيه ملفات Gradle. داخل app/src/main تجد شيفرة Kotlin في java (اسم تاريخي)، والموارد في res (نصوص وصور وسمات)، وAndroidManifest.xml إعلان المكونات. ملف app/build.gradle.kts يضبط compileSdk (واجهات الترجمة)، وtargetSdk (سلوك النظام المستهدف وسياسات المتجر)، وminSdk (أقدم جهاز مدعوم)، وتبعيات المكتبات عبر كتالوج إصدارات (Version Catalog) في gradle/libs.versions.toml.",
            "Gradle يبني على مراحل: يدمج الموارد والمانيفست، يترجم Kotlin إلى DEX، يضغط ويوقّع الحزمة. أوامر assembleDebug للتجربة وbundleRelease لحزمة النشر AAB. فهم مراحل البناء يحوّل رسائل الخطأ من طلاسم إلى عناوين: خطأ موارد غير خطأ ترجمة غير خطأ توقيع.",
          ],
          en: [
            "A modern Android project is usually one app module inside a root with Gradle files. Inside app/src/main, Kotlin code sits in java (a historical name), resources in res (strings, images, themes), and AndroidManifest.xml declares components. app/build.gradle.kts sets compileSdk (APIs you compile against), targetSdk (targeted system behavior and store policies), minSdk (oldest supported device), and library dependencies via a version catalog in gradle/libs.versions.toml.",
            "Gradle builds in stages: merging resources and manifest, compiling Kotlin to DEX, shrinking and signing the package. assembleDebug for testing, bundleRelease for the AAB publishing bundle. Understanding build stages turns error messages from riddles into addresses: a resource error differs from a compile error differs from a signing error.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '// app/build.gradle.kts (مقتطف)\nandroid {\n    namespace = "com.example.hello"\n    compileSdk = 35\n    defaultConfig {\n        applicationId = "com.example.hello"\n        minSdk = 26\n        targetSdk = 35\n        versionCode = 1\n        versionName = "1.0"\n    }\n}',
          explanation: {
            ar: "compileSdk 35 يتيح أحدث الواجهات، وminSdk 26 يعد بدعم أندرويد 8 فأحدث، وtargetSdk 35 يلتزم بسلوكيات النظام الحديثة التي يشترطها المتجر. applicationId هوية التطبيق الفريدة في المتجر ولا يتغير بعد النشر.",
            en: "compileSdk 35 enables the newest APIs, minSdk 26 promises Android 8+, and targetSdk 35 commits to modern system behaviors the store requires. applicationId is the app's unique store identity and never changes after publishing.",
          },
          expectedOutput: "مشروع يُبنى ويُثبّت على أجهزة أندرويد 8.0 فأحدث",
        },
        table: {
          title: {
            ar: "قرار: أصلي أم عابر منصات؟",
            en: "Decision: native or cross-platform?",
          },
          headers: {
            ar: ["الخيار", "يفوز عندما", "الثمن"],
            en: ["Option", "Wins when", "The cost"],
          },
          rows: [
            {
              cellsAr: [
                "أصلي Kotlin + Compose",
                "أداء وتكامل عميق وأحدث واجهات أندرويد أولًا",
                "شيفرة منفصلة لكل منصة",
              ],
              cellsEn: [
                "Native Kotlin + Compose",
                "Performance, deep integration, newest Android APIs first",
                "Separate code per platform",
              ],
            },
            {
              cellsAr: [
                "Flutter",
                "فريق صغير ومنصتان بسرعة وواجهة موحدة",
                "طبقة رسم خاصة وحجم أكبر وتكامل أصلي عبر قنوات",
              ],
              cellsEn: [
                "Flutter",
                "Small team, two platforms fast, unified UI",
                "Own rendering layer, larger size, native integration via channels",
              ],
            },
            {
              cellsAr: [
                "React Native",
                "فريق ويب React موجود ومكونات أصلية",
                "جسر/وحدات أصلية وتعقيد تبعيات JavaScript",
              ],
              cellsEn: [
                "React Native",
                "Existing React web team, native components",
                "Native modules and JavaScript dependency complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: minSdk قرار سوق لا رقم تقني فقط",
            en: "Note: minSdk is a market decision, not just a technical number",
          },
          body: {
            ar: "رفع minSdk يبسّط الشيفرة ويحذف حلول توافق، لكنه يستبعد أجهزة قديمة قد تكون جمهورك. قرّر ببيانات جمهورك لا بالحماس.",
            en: "Raising minSdk simplifies code and removes compatibility workarounds, but excludes older devices that may be your audience. Decide with audience data, not enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "المحاكي والهاتف وLogcat: حلقة التطوير اليومية",
          en: "Emulator, phone, and Logcat: the daily development loop",
        },
        paragraphs: {
          ar: [
            "المحاكي (Emulator) جهاز افتراضي بصور نظام متعددة الإصدارات والأحجام، مثالي لاختبار التوافق والشاشات، لكنه لا يمثل أداء هاتف حقيقي ولا كاميرا ولا حساسات بدقة. الهاتف الحقيقي عبر USB أو Wi-Fi بتصحيح لاسلكي هو مرجع الأداء والتجربة. القاعدة: طوّر على المحاكي لسرعة التكرار، وتحقق على هاتف حقيقي قبل أي إصدار.",
            "Logcat نافذة سجلات النظام والتطبيق: رسائل Log.d للتصحيح، وتتبع الانهيارات (Stack Trace) يسمي الاستثناء والسطر. مهارة قراءة أول سطرين من التتبع وحزمة تطبيقك تختصر ساعات تخمين. وAndroid Studio Profiler لاحقًا يقيس وحدة المعالجة والذاكرة والشبكة على الجهاز نفسه.",
          ],
          en: [
            "The emulator is a virtual device with multiple system images and sizes, ideal for compatibility and screen testing, but it does not faithfully represent real-phone performance, camera, or sensors. A real phone over USB or wireless debugging is the performance and experience reference. Rule: develop on the emulator for iteration speed, verify on a real phone before any release.",
            "Logcat is the system and app log window: Log.d debug messages, and crash stack traces naming the exception and line. Reading the first lines and your app's package saves hours of guessing. Android Studio Profiler later measures CPU, memory, and network on the device itself.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'import android.util.Log\n\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        Log.d("HelloApp", "onCreate: الشاشة بدأت")\n        setContent { Greeting() }\n    }\n}',
          explanation: {
            ar: "وسم HelloApp يصفّي Logcat لرسائلك وحدها. لا تسجّل بيانات حساسة أبدًا؛ السجلات تُقرأ بأدوات على الجهاز وتتسرب في تقارير الأعطال.",
            en: "The HelloApp tag filters Logcat to your messages alone. Never log sensitive data; logs are readable with on-device tools and leak into crash reports.",
          },
          expectedOutput: "D/HelloApp: onCreate: الشاشة بدأت",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جهازان في المحاكي على الأقل",
            en: "Tip: at least two emulator devices",
          },
          body: {
            ar: "أنشئ محاكيًا بهاتف صغير وآخر بلوحي أو قابل للطي منذ اليوم الأول؛ مشكلات التخطيط تظهر مبكرًا رخيصة.",
            en: "Create a small-phone emulator and a tablet/foldable one from day one; layout problems surface early and cheap.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التطبيق يملك شاشته وذاكرته دائمًا",
          en: "Mistake: the app always owns its screen and memory",
        },
        body: {
          ar: "النظام يقتل العمليات الخلفية عند ضغط الذاكرة ويدير دورة الحياة؛ صمّم لحفظ الحالة واستعادتها من الدرس الثالث.",
          en: "The system kills background processes under memory pressure and manages the lifecycle; design for saving and restoring state from lesson three.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار على محاكي واحد فاخر فقط",
          en: "Mistake: testing only on one flagship emulator",
        },
        body: {
          ar: "جمهورك على أجهزة متوسطة وشاشات متنوعة وإصدارات أقدم؛ مصفوفة أجهزة صغيرة منذ البداية تمنع مفاجآت المتجر.",
          en: "Your audience is on mid-range devices, varied screens, and older versions; a small device matrix from the start prevents store surprises.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفاتيح وأسرار داخل الشيفرة أو المانيفست",
          en: "Mistake: keys and secrets inside code or manifest",
        },
        body: {
          ar: "حزمة التطبيق تُفكك بسهولة؛ أي سر مضمّن منشور. الأسرار الحقيقية على خادمك، والمفاتيح المقيدة بقيود تطبيق وبصمة توقيع فقط.",
          en: "An app package is easily decompiled; any embedded secret is published. Real secrets live on your server; keys must be restricted by app and signing fingerprint.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أول تطبيق بعدّاد ونص مرحب",
          en: "Exercise: first app with counter and welcome text",
        },
        prompt: {
          ar: "أنشئ مشروع Compose جديدًا واعرض اسمك وزر عدّاد، وشغّله على محاكي، ثم غيّر minSdk ولاحظ أثره في التوافق.",
          en: "Create a new Compose project showing your name and a counter button, run it on an emulator, then change minSdk and observe the compatibility effect.",
        },
        requirements: {
          ar: [
            "يعمل على المحاكي بلا أخطاء بناء.",
            "تغيّر النص يظهر بعد إعادة التشغيل.",
          ],
          en: [
            "Runs on the emulator with no build errors.",
            "Changed text appears after rerunning.",
          ],
        },
        hint: {
          ar: "ابدأ بقالب Empty Activity مع Compose؛ لا تضف مكتبات بعد.",
          en: "Start from the Empty Activity template with Compose; add no libraries yet.",
        },
        solution: {
          language: "kotlin",
          code: '@Composable\nfun Welcome(name: String) {\n    var taps by remember { mutableIntStateOf(0) }\n    Column {\n        Text("مرحبًا $name")\n        Button(onClick = { taps++ }) { Text("نقرات: $taps") }\n    }\n}',
          explanation: {
            ar: "Column يرتب العناصر عموديًا، والحالة taps تعيد رسم الزر عند كل نقرة.",
            en: "Column stacks items vertically, and taps state redraws the button on every tap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة طبقات لتطبيقك",
          en: "Exercise: layer map for your app",
        },
        prompt: {
          ar: "اختر تطبيقًا تستخدمه وارسم ما يفعله النظام وما يفعله التطبيق: عملية، أذونات، إشعارات، تخزين.",
          en: "Pick an app you use and map what the system does versus the app: process, permissions, notifications, storage.",
        },
        requirements: {
          ar: [
            "أربع طبقات مصنفة بوضوح.",
            "مثال إذن واحد يطلبه التطبيق من النظام.",
          ],
          en: [
            "Four clearly classified layers.",
            "One permission example the app requests from the system.",
          ],
        },
        hint: {
          ar: "اسأل عن كل قدرة: من يملكها فعلًا، التطبيق أم النظام؟",
          en: "For each capability ask: who truly owns it, app or system?",
        },
        solution: {
          language: "kotlin",
          code: '// مثال: إذن إشعارات يملكه النظام ويمنحه المستخدم\n// التطبيق يطلب، النظام يعرض الحوار، المستخدم يقرر\nval owns = mapOf(\n    "process" to "system",\n    "ui" to "app",\n    "permission dialog" to "system",\n    "business logic" to "app",\n)',
          explanation: {
            ar: "الخريطة تكشف أن التطبيق ضيف: يطلب ولا يفرض.",
            en: "The map reveals the app is a guest: it requests, never imposes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التطبيق عملية معزولة ضيفة عند نظام التشغيل؛ العزل أساس الأمن ودورة الحياة.",
      "Compose واجهة تصريحية: صف الشاشة لحالة، والإطار يعيد الرسم عند تغيرها.",
      "Gradle يبني، وAndroid Studio يطوّر، والمحاكي والهاتف يشغّلان، وLogcat يشخّص.",
      "compileSdk للترجمة وtargetSdk للسلوك والسياسات وminSdk لأقدم جهاز مدعوم.",
      "الأصلي يفوز بالأداء والتكامل العميق؛ عابر المنصات يفوز بسرعة منصتين بفريق صغير.",
    ],
    takeawaysEn: [
      "The app is an isolated process, a guest of the OS; isolation underpins security and lifecycle.",
      "Compose is declarative UI: describe the screen for a state; the framework redraws on change.",
      "Gradle builds, Android Studio develops, emulator and phone run, Logcat diagnoses.",
      "compileSdk for compiling, targetSdk for behavior and policies, minSdk for oldest supported device.",
      "Native wins on performance and deep integration; cross-platform wins on two-platform speed with a small team.",
    ],
    glossary: [
      {
        term: "النشاط (Activity)",
        definition: {
          ar: "مكوّن شاشة يديره النظام بدورة حياة.",
          en: "A screen component managed by the system with a lifecycle.",
        },
      },
      {
        term: "وقت تشغيل أندرويد (ART)",
        definition: {
          ar: "بيئة تنفيذ شيفرة التطبيق بعد ترجمتها.",
          en: "The runtime executing app code after compilation.",
        },
      },
      {
        term: "المحاكي (Emulator)",
        definition: {
          ar: "جهاز افتراضي لتشغيل التطبيق واختباره.",
          en: "A virtual device for running and testing the app.",
        },
      },
      {
        term: "صندوق الرمل (Sandbox)",
        definition: {
          ar: "عزل ملفات وذاكرة كل تطبيق عن غيره.",
          en: "Isolation of each app's files and memory from others.",
        },
      },
      {
        term: "حزمة التطبيق (AAB)",
        definition: {
          ar: "صيغة النشر على Google Play تولّد APKs مخصصة.",
          en: "The Google Play publishing format generating tailored APKs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// app/build.gradle.kts (مقتطف)\nandroid {\n    namespace = "com.example.hello"\n    compileSdk = 35\n    defaultConfig {\n        applicationId = "com.example.hello"\n        minSdk = 26\n        targetSdk = 35\n        versionCode = 1\n        versionName = "1.0"\n    }\n}',
    quiz: [
      {
        questionAr:
          "تطبيق في الخلفية اختفى من الذاكرة عند فتح لعبة ثقيلة ثم عاد المستخدم فأُعيد إنشاؤه. تفسير صحيح؟",
        questionEn:
          "A background app vanished from memory when a heavy game opened; returning recreated it. Correct explanation?",
        optionsAr: [
          "النظام قتل العملية عند ضغط الذاكرة وهذا سلوك طبيعي يجب التصميم له",
          "عيب في الهاتف يستوجب إعادة تشغيله",
          "المستخدم حذف التطبيق دون قصد",
          "Google Play أوقف التطبيق مؤقتًا",
        ],
        optionsEn: [
          "The system killed the process under memory pressure; normal behavior to design for",
          "A phone defect requiring restart",
          "The user deleted the app accidentally",
          "Google Play paused the app",
        ],
        answer: 0,
        explanationAr:
          "التطبيق ضيف عند النظام؛ قتل الخلفية متوقع وحفظ الحالة واجب.",
        explanationEn:
          "The app is an OS guest; background kills are expected and state saving is mandatory.",
      },
      {
        questionAr:
          "فريق صغير يحتاج منصتين بسرعة وواجهة موحدة بلا تكامل عتاد عميق. الاختيار الأرجح؟",
        questionEn:
          "A small team needs two platforms fast with a unified UI and no deep hardware integration. Likeliest choice?",
        optionsAr: [
          "أصلي كامل لمنصتين من اليوم الأول",
          "عابر منصات مثل Flutter بقاعدة شيفرة واحدة",
          "موقع ويب فقط بلا تطبيق",
          "تطبيقان أصليان بفريق واحد مضاعف الوقت",
        ],
        optionsEn: [
          "Full native for both platforms from day one",
          "Cross-platform such as Flutter with one codebase",
          "A website only, no app",
          "Two native apps with one team doubling time",
        ],
        answer: 1,
        explanationAr: "سرعة الوصول بفريق صغير هي نقطة قوة عابر المنصات.",
        explanationEn:
          "Speed to market with a small team is cross-platform's strength.",
      },
      {
        questionAr:
          "تريد استخدام واجهة جديدة في أندرويد 15 مع دعم أجهزة أندرويد 8. ضبط صحيح؟",
        questionEn:
          "You want a new Android 15 API while supporting Android 8 devices. Correct setup?",
        optionsAr: [
          "minSdk حديث وإهمال الأجهزة القديمة دائمًا",
          "compileSdk منخفض حتى لا تنكسر الأجهزة",
          "compileSdk حديث وminSdk منخفض مع فحص إصدار وقت التشغيل",
          "targetSdk وحده يكفي لكل شيء",
        ],
        optionsEn: [
          "Modern minSdk, always abandoning old devices",
          "Low compileSdk so devices do not break",
          "Modern compileSdk, low minSdk, with runtime version checks",
          "targetSdk alone suffices for everything",
        ],
        answer: 2,
        explanationAr:
          "الترجمة بأحدث واجهات، والدعم بأقدم جهاز، والفحص وقت التشغيل عند الاستخدام.",
        explanationEn:
          "Compile against newest APIs, support oldest device, check at runtime when using.",
      },
      {
        questionAr: "انهار التطبيق عند التشغيل. أول مكان تنظر فيه؟",
        questionEn: "The app crashed on launch. First place to look?",
        optionsAr: [
          "إعدادات متجر Google Play",
          "ملف README للمشروع",
          "إعادة تثبيت Android Studio فورًا",
          "Logcat: الاستثناء وتتبع المكدس وسطر الشيفرة",
        ],
        optionsEn: [
          "Google Play store settings",
          "The project README file",
          "Reinstalling Android Studio immediately",
          "Logcat: the exception, stack trace, and code line",
        ],
        answer: 3,
        explanationAr: "تتبع المكدس يسمي السبب والسطر؛ التخمين يضيع ساعات.",
        explanationEn:
          "The stack trace names cause and line; guessing wastes hours.",
      },
    ],
  },
  {
    slug: "kotlin-essentials-android",
    titleAr:
      "أساسيات Kotlin لتطوير أندرويد (Kotlin Essentials): الأمان من null والأصناف والمجموعات",
    titleEn:
      "Kotlin essentials for Android: null safety, classes, and collections",
    summaryAr:
      "Kotlin لغة أندرويد الرسمية الأولى: موجزة وآمنة من null ومتوافقة مع Java. هذا الدرس يبني عدّة اللغة التي ستستخدمها كل يوم: val وvar، الأنواع القابلة للغياب، أصناف البيانات (Data Classes)، الأصناف المختومة (Sealed Classes) لحالات الواجهة، الدوال العليا واللامبدا، والمجموعات وتحويلاتها، ونطاق الدوال (Scope Functions) دون إفراط.",
    summaryEn:
      "Kotlin is Android's first official language: concise, null-safe, and Java-interoperable. This lesson builds the daily language toolkit: val and var, nullable types, data classes, sealed classes for UI states, higher-order functions and lambdas, collections and transforms, and scope functions without excess.",
    duration: "85 دقيقة",
    source: "https://kotlinlang.org/docs/basic-syntax.html",
    prerequisitesAr: [
      "الدرس السابق: أول تطبيق يعمل في Android Studio.",
      "أساسيات برمجة: متغيرات ودوال وأصناف من أي لغة.",
    ],
    prerequisitesEn: [
      "Previous lesson: a first working app in Android Studio.",
      "Programming basics: variables, functions, and classes from any language.",
    ],
    objectivesAr: [
      "التمييز بين val وvar واختيار الثبات افتراضيًا.",
      "استخدام الأمان من null: ?. و?: والفحص الصريح وتجنب !!.",
      "نمذجة البيانات بأصناف بيانات والحالات بأصناف مختومة شاملة.",
      "تحويل المجموعات بـmap وfilter وgroupBy بقراءة تعبيرية.",
      "استخدام دوال النطاق let وrun وapply وalso في مواضعها الصحيحة.",
    ],
    objectivesEn: [
      "Distinguish val from var and default to immutability.",
      "Use null safety: ?., ?:, explicit checks, and avoid !!.",
      "Model data with data classes and states with exhaustive sealed classes.",
      "Transform collections with map, filter, and groupBy declaratively.",
      "Use scope functions let, run, apply, and also in their right places.",
    ],
    explanationAr: [
      "قلب Kotlin اليومي كلمتان: val قيمة تُسند مرة ولا تتغير مرجعها، وvar متغير قابل لإعادة الإسناد. الافتراضي الصحيح val دائمًا، ولا تلجأ إلى var إلا لحالة تتغير فعلًا كعداد أو حالة واجهة. الثبات يجعل تتبع الحالة ممكنًا ويمنع فئة كاملة من الأخطاء، وهو روح تصميم Compose والمعمارية الحديثة: بيانات ثابتة تتدفق، وحالة جديدة تحل محل القديمة لا تُعدّل في مكانها.",
      "الأمان من null (Null Safety) أشهر مزايا Kotlin: النوع String يعني قيمة موجودة حتمًا، وString? يعني قد تغيب، والمترجم يرفض استخدامًا غير آمن قبل التشغيل. في أندرويد تأتي البيانات من شبكة وقاعدة وإدخال مستخدم، والغياب حالة طبيعية تُمثَّل في النوع. أدواتك: الوصول الآمن ?.، وعامل البديل ?: لقيمة احتياطية، والفحص الصريح مع الترقية النوعية (Smart Cast)، وتجنب !! الذي يحوّل وعدك إلى انهيار وقت تشغيل.",
      "نمذجة البيانات بأصناف البيانات (Data Classes) تمنحك مساواة بنيوية وcopy وtoString مجانًا، وهي مثالية لعناصر القوائم وحالات الشاشة. والأصناف المختومة (Sealed Classes) مع when شامل يفرضه المترجم تنمذج حالات «تحميل/نجاح/خطأ» دون فرع افتراضي يخفي حالة منسية؛ كلما أضفت حالة أجبرك المترجم على معالجتها في كل مكان. هذه ليست زخرفة لغوية بل أداة منع أخطاء واجهة حقيقية.",
      "الدوال في Kotlin قيم من الدرجة الأولى: تمرَّر وتُخزّن، واللامبدا { } تختصرها، وهو ما تراه في onClick وفي تحويلات المجموعات. map وfilter وgroupBy وsortedBy تبني قوائم جديدة تعبيريًا دون حلقات وأوامر تعديل. ودوال النطاق let وapply وalso وrun تختصر تهيئة الكائنات والتعامل مع الغائب، لكن الإفراط في تداخلها يجعل الشيفرة لغزًا؛ قاعدة عملية: مستوى تداخل واحد كحد أقصى غالبًا.",
    ],
    explanationEn: [
      "Kotlin's daily heart is two words: val, assigned once with an unchanging reference, and var, reassignable. The correct default is always val; reach for var only for genuinely changing state like a counter or UI state. Immutability makes state traceable and prevents a whole class of bugs; it is the spirit of Compose and modern architecture: immutable data flows, and new state replaces old rather than mutating in place.",
      "Null safety is Kotlin's most famous feature: String means a value that certainly exists, String? means possibly absent, and the compiler rejects unsafe use before runtime. On Android, data arrives from network, database, and user input, and absence is a normal case modeled in the type. Your tools: safe call ?., Elvis operator ?: for a fallback, explicit checks with smart casts, and avoiding !! which turns your promise into a runtime crash.",
      "Data classes give structural equality, copy, and toString for free, ideal for list items and screen states. Sealed classes with compiler-enforced exhaustive when model loading/success/error states without a default branch hiding a forgotten case; adding a state forces handling everywhere. This is not language decoration but a real UI bug-prevention tool.",
      "Functions in Kotlin are first-class values: passed and stored, with lambdas { } as shorthand, seen in onClick and collection transforms. map, filter, groupBy, and sortedBy build new lists declaratively without loops and mutation commands. Scope functions let, apply, also, and run shorten object setup and nullable handling, but over-nesting makes code a riddle; a practical rule is one nesting level at most.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل القواعد المتقدمة، هذا أصغر برنامج Kotlin: يخزّن اسمًا وعدد دروس ويطبع جملة. شغّله في Kotlin Playground أو داخل تطبيقك وغيّر القيم.",
          ],
          en: [
            "Before advanced rules, here is the smallest Kotlin program: store a name and a lesson count and print a sentence. Run it in Kotlin Playground or inside your app and change the values.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'fun main() {\n    val name = "Mona"\n    var lessons = 3\n    lessons += 1\n    println("مرحبًا $name، أكملت $lessons دروس")\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `fun main() {` يعرّف دالة main نقطة بداية برنامج Kotlin المستقل. (2) `val name = "Mona"` قيمة ثابتة لا تُعاد كتابتها؛ المترجم يستنتج نوعها String. (3) `var lessons = 3` متغير قابل للتغيير يبدأ بثلاثة. (4) `lessons += 1` يزيد العداد واحدًا فيصبح أربعة. (5) `println(...)` يطبع الجملة، وعلامة $ قبل الاسم تضع قيمته داخل النص (قالب نصي String Template). جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `fun main() {` defines main, the entry point of a standalone Kotlin program. (2) `val name = "Mona"` is an immutable value; the compiler infers String. (3) `var lessons = 3` is a mutable variable starting at three. (4) `lessons += 1` increments the counter to four. (5) `println(...)` prints the sentence; $ before a name inserts its value (string template). Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "مرحبًا Mona، أكملت 4 دروس",
        },
      },
      {
        title: {
          ar: "الأمان من null عمليًا وحالات الواجهة المختومة",
          en: "Null safety in practice and sealed UI states",
        },
        paragraphs: {
          ar: [
            "حين يعلن نوع قابليته للغياب، لكل أداة معنى يجب أن يطابق نيتك: ?. تعني «إن غاب فالنتيجة غائبة»، و?: تعني «إن غاب فهذه قيمة بديلة»، والفحص الصريح يفتح فرعًا كاملًا للمعالجة. المهارة الأعمق تقليل الغياب نفسه: حوّل بيانات الخارج عند الحدود (فك JSON مثلًا) إلى أنواع صارمة مرة واحدة، فتختفي علامات الاستفهام من بقية الشيفرة.",
            "حالة الشاشة نمط يتكرر في كل تطبيق: تحميل أو نجاح ببيانات أو خطأ برسالة. صنف مختوم مع when شامل يجعل نسيان حالة خطأ ترجمة لا عطلًا عند مستخدم. وبيانات الشاشة صنف بيانات ثابت، والتحديث يكون بـcopy بقيم جديدة، وهو ما يتوافق تمامًا مع إعادة رسم Compose عند تغير الحالة.",
          ],
          en: [
            "When a type declares possible absence, each tool has a meaning that must match your intent: ?. means 'if absent, result absent', ?: means 'if absent, this fallback', and an explicit check opens a full handling branch. The deeper skill is reducing absence itself: convert external data at the boundary (decoding JSON, say) into strict types once, so question marks vanish from the rest of the code.",
            "Screen state repeats in every app: loading, success with data, or error with a message. A sealed class with exhaustive when makes forgetting a state a compile error, not a user-facing bug. Screen data is an immutable data class, updated via copy with new values, matching Compose redraw on state change exactly.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'data class Lesson(val id: Int, val title: String, val score: Int?)\n\nsealed interface UiState {\n    data object Loading : UiState\n    data class Success(val lessons: List<Lesson>) : UiState\n    data class Error(val message: String) : UiState\n}\n\nfun label(lesson: Lesson): String =\n    lesson.score?.let { "درجتك $it" } ?: "لم يُصحَّح بعد"',
          explanation: {
            ar: "score قابل للغياب لأن الدرس قد لا يُصحح؛ let ينفّذ فقط عند وجود قيمة، و?: يعطي نصًا بديلًا. UiState مختوم بثلاث حالات لا رابعة لها.",
            en: "score is nullable because a lesson may be ungraded; let runs only when present, ?: gives fallback text. UiState is sealed with exactly three states.",
          },
          expectedOutput: "label لدرس بلا درجة = «لم يُصحَّح بعد»",
        },
        table: {
          title: {
            ar: "قرار: أي أداة غياب؟",
            en: "Decision: which absence tool?",
          },
          headers: {
            ar: ["الأداة", "المعنى", "مثال"],
            en: ["Tool", "Meaning", "Example"],
          },
          rows: [
            {
              cellsAr: ["?. وصول آمن", "غياب ينتشر بهدوء", "nickname?.length"],
              cellsEn: [
                "?. safe call",
                "Absence propagates quietly",
                "nickname?.length",
              ],
            },
            {
              cellsAr: ["?: بديل", "قيمة احتياطية للعرض", 'name ?: "ضيف"'],
              cellsEn: [
                "?: Elvis",
                "Fallback value for display",
                'name ?: "Guest"',
              ],
            },
            {
              cellsAr: [
                "فحص صريح",
                "فرع معالجة كامل",
                "if (x != null) ... else ...",
              ],
              cellsEn: [
                "Explicit check",
                "Full handling branch",
                "if (x != null) ... else ...",
              ],
            },
            {
              cellsAr: ["!! تأكيد", "وعد قد ينهار؛ تجنبه", "x!!"],
              cellsEn: [
                "!! assertion",
                "A promise that may crash; avoid",
                "x!!",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: !! دَين يُدفع انهيارًا",
            en: "Warning: !! is a debt paid in crashes",
          },
          body: {
            ar: "كل !! نقطة انهيار أخفيتها عن المترجم. قبل كتابته اسأل: هل أستطيع إعادة النمذجة ليستحيل الغياب، أو فحصًا مع بديل محترم؟",
            en: "Every !! is a crash point hidden from the compiler. Before writing it ask: can I remodel so absence is impossible, or check with a respectable fallback?",
          },
        },
      },
      {
        title: {
          ar: "المجموعات والدوال العليا ودوال النطاق",
          en: "Collections, higher-order functions, and scope functions",
        },
        paragraphs: {
          ar: [
            "قوائم Kotlin ثابتة افتراضيًا بـlistOf وقابلة للتعديل بـmutableListOf، والافتراضي الصحيح الثابتة. التحويلات التعبيرية map وfilter وgroupBy وsumOf تقرأ كوصف لما تريد لا خطوات تنفيذ، وتنتج قوائم جديدة دون تعديل الأصل، وهو ما تحتاجه واجهة تصريحية تعيد الرسم من بيانات جديدة.",
            "دوال النطاق تختصر أنماطًا متكررة: let للتعامل مع قيمة قد تغيب أو تحويلها، وapply لتهيئة كائن وإرجاعه، وalso لأثر جانبي كتسجيل، وrun لحساب بنطاق كائن. اختر بحسب ما ترجعه الدالة وما تسميه القيمة (it أو this)، وتجنب التداخل العميق الذي يخفي التدفق.",
          ],
          en: [
            "Kotlin lists are immutable by default with listOf, mutable with mutableListOf; immutable is the correct default. Declarative transforms map, filter, groupBy, and sumOf read as a description of what you want, not execution steps, producing new lists without mutating the original—exactly what a declarative UI redrawing from new data needs.",
            "Scope functions shorten repeated patterns: let for handling a possibly absent value or transforming it, apply for configuring an object and returning it, also for a side effect like logging, run for computing within an object's scope. Choose by what the function returns and how it names the value (it or this), and avoid deep nesting that hides flow.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val lessons = listOf(\n    Lesson(1, "Kotlin", 90),\n    Lesson(2, "Compose", null),\n    Lesson(3, "Room", 75),\n)\nval passed = lessons.filter { (it.score ?: 0) >= 60 }\nval titles = passed.map { it.title }\nval average = passed.mapNotNull { it.score }.average()\nprintln("$titles avg=$average")',
          explanation: {
            ar: "filter يبقي الناجحين مع معالجة الغياب بصفر، وmap يستخرج العناوين، وmapNotNull يجمع الدرجات الموجودة فقط لحساب المتوسط.",
            en: "filter keeps passing lessons treating absence as zero, map extracts titles, and mapNotNull collects present scores only for the average.",
          },
          expectedOutput: "[Kotlin, Room] avg=82.5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ التحويلات كجملة",
            en: "Tip: read transforms as a sentence",
          },
          body: {
            ar: "«رشّح الناجحين ثم خذ عناوينهم» ترجمة حرفية للشيفرة التعبيرية؛ إن لم تقرأ كجملة فأعد صياغتها.",
            en: "'Filter the passing, then take their titles' is a literal translation of declarative code; if it does not read as a sentence, rewrite it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: var لكل شيء افتراضيًا",
          en: "Mistake: var for everything by default",
        },
        body: {
          ar: "متغيرات تتغير من أماكن كثيرة تجعل الحالة لغزًا؛ ابدأ بـval ولا تفتح التغيير إلا بحاجة مثبتة.",
          en: "Variables changed from many places make state a riddle; start with val and open mutation only with proven need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: !! لإسكات المترجم",
          en: "Mistake: !! to silence the compiler",
        },
        body: {
          ar: "المترجم يحذرك من غياب حقيقي محتمل؛ إسكاته بـ!! ينقل الانهيار إلى هاتف المستخدم.",
          en: "The compiler warns of genuinely possible absence; silencing it with !! moves the crash to the user's phone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل قائمة الحالة في مكانها",
          en: "Mistake: mutating the state list in place",
        },
        body: {
          ar: "Compose يلاحظ تغير المرجع؛ تعديل القائمة نفسها قد لا يعيد الرسم. أنتج قائمة جديدة دائمًا.",
          en: "Compose observes reference change; mutating the same list may not redraw. Always produce a new list.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج درس وحالة شاشة",
          en: "Exercise: lesson model and screen state",
        },
        prompt: {
          ar: "عرّف صنف بيانات لمنتج بسعر قد يغيب، وحالة شاشة مختومة بثلاث حالات، ودالة تعرض السعر أو بديلًا.",
          en: "Define a data class for a product with a possibly absent price, a sealed screen state with three cases, and a function showing price or fallback.",
        },
        requirements: {
          ar: ["when شامل بلا فرع افتراضي.", "لا استخدام لـ!! إطلاقًا."],
          en: [
            "Exhaustive when with no default branch.",
            "No use of !! at all.",
          ],
        },
        hint: {
          ar: "الغياب في النوع، والحالات في صنف مختوم، والعرض بدالة واحدة.",
          en: "Absence in the type, states in a sealed class, display in one function.",
        },
        solution: {
          language: "kotlin",
          code: 'data class Product(val name: String, val price: Double?)\n\nsealed interface ShopState {\n    data object Loading : ShopState\n    data class Success(val items: List<Product>) : ShopState\n    data class Error(val message: String) : ShopState\n}\n\nfun priceLabel(p: Product) = p.price?.let { "$it ر.س" } ?: "السعر عند الطلب"',
          explanation: {
            ar: "النموذج يمثل الغياب بصدق، والحالة المختومة تمنع نسيان التحميل أو الخطأ.",
            en: "The model represents absence honestly, and the sealed state prevents forgetting loading or error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحويلات قائمة درجات",
          en: "Exercise: grade list transforms",
        },
        prompt: {
          ar: "من قائمة طلاب بدرجات قد تغيب، استخرج الناجحين مرتبين تنازليًا واحسب متوسط الدرجات الموجودة.",
          en: "From a student list with possibly absent grades, extract passing students sorted descending and compute the average of present grades.",
        },
        requirements: {
          ar: [
            "تحويلات تعبيرية بلا حلقات تعديل.",
            "معالجة الغياب صريحة لا انهيار.",
          ],
          en: [
            "Declarative transforms without mutation loops.",
            "Explicit absence handling, no crash.",
          ],
        },
        hint: {
          ar: "filter ثم sortedByDescending ثم mapNotNull وaverage.",
          en: "filter, then sortedByDescending, then mapNotNull and average.",
        },
        solution: {
          language: "kotlin",
          code: 'data class Student(val name: String, val grade: Int?)\nval students = listOf(Student("Mona", 90), Student("Omar", null), Student("Lina", 75))\nval passed = students.filter { (it.grade ?: 0) >= 60 }\n    .sortedByDescending { it.grade }\nval avg = students.mapNotNull { it.grade }.average()\nprintln("${passed.map { it.name }} avg=$avg")',
          explanation: {
            ar: "سلسلة تحويلات واحدة تقرأ كوصف: رشّح ورتّب، واجمع الموجود للمتوسط.",
            en: "One transform chain reads as a description: filter and sort, collect present grades for the average.",
          },
        },
      },
    ],
    takeawaysAr: [
      "val افتراضيًا، وvar لحالة تتغير فعلًا فقط.",
      "الغياب يُنمذج في النوع String? ويُعالج بـ?. و?: والفحص، لا بـ!!.",
      "أصناف البيانات للبيانات الثابتة، والمختومة لحالات الشاشة الشاملة.",
      "التحويلات التعبيرية تنتج قوائم جديدة تناسب واجهة تعيد الرسم.",
      "دوال النطاق تختصر باعتدال؛ التداخل العميق يخفي التدفق.",
    ],
    takeawaysEn: [
      "val by default; var only for genuinely changing state.",
      "Absence is modeled in the type String? and handled with ?., ?:, and checks, not !!.",
      "Data classes for immutable data; sealed classes for exhaustive screen states.",
      "Declarative transforms produce new lists fitting a redrawing UI.",
      "Scope functions shorten in moderation; deep nesting hides flow.",
    ],
    glossary: [
      {
        term: "الأمان من null (Null Safety)",
        definition: {
          ar: "منع المترجم استخدام قيم قد تغيب دون معالجة.",
          en: "The compiler preventing use of possibly absent values without handling.",
        },
      },
      {
        term: "صنف البيانات (Data Class)",
        definition: {
          ar: "صنف بمساواة بنيوية وcopy مولدة تلقائيًا.",
          en: "A class with generated structural equality and copy.",
        },
      },
      {
        term: "الصنف المختوم (Sealed Class)",
        definition: {
          ar: "صنف بورثة محدودة معروفة للمترجم لشمول when.",
          en: "A class with limited known subclasses for exhaustive when.",
        },
      },
      {
        term: "اللامبدا (Lambda)",
        definition: {
          ar: "دالة مجهولة قصيرة تمرَّر كقيمة.",
          en: "A short anonymous function passed as a value.",
        },
      },
      {
        term: "قالب النص (String Template)",
        definition: {
          ar: "تضمين قيم داخل نص بعلامة $.",
          en: "Embedding values in text with the $ sign.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'data class Lesson(val id: Int, val title: String, val score: Int?)\n\nsealed interface UiState {\n    data object Loading : UiState\n    data class Success(val lessons: List<Lesson>) : UiState\n    data class Error(val message: String) : UiState\n}\n\nfun label(lesson: Lesson): String =\n    lesson.score?.let { "درجتك $it" } ?: "لم يُصحَّح بعد"',
    quiz: [
      {
        questionAr: "متغير اسم مستخدم لا يتغير بعد تسجيل الدخول. إعلان صحيح؟",
        questionEn:
          "A username variable never changes after login. Correct declaration?",
        optionsAr: [
          "var دائمًا لأنه أأمن",
          "val لأن الثبات افتراضي ولا حاجة لإعادة إسناد",
          "lateinit var في كل مكان",
          "var مع !! عند القراءة",
        ],
        optionsEn: [
          "var always because it is safer",
          "val, because immutability is the default and no reassignment is needed",
          "lateinit var everywhere",
          "var with !! when reading",
        ],
        answer: 1,
        explanationAr: "val يمنع تغييرًا عرضيًا ويوثّق النية.",
        explanationEn: "val prevents accidental change and documents intent.",
      },
      {
        questionAr: "nickname قد يغيب وتريد عرضه أو كلمة «ضيف». صياغة صحيحة؟",
        questionEn:
          "nickname may be absent; show it or the word 'Guest'. Correct form?",
        optionsAr: [
          "nickname!!",
          "nickname.length مباشرة",
          'nickname ?: "ضيف"',
          "nickname as String",
        ],
        optionsEn: [
          "nickname!!",
          "nickname.length directly",
          'nickname ?: "Guest"',
          "nickname as String",
        ],
        answer: 2,
        explanationAr: "عامل البديل ?: يعطي قيمة احتياطية آمنة.",
        explanationEn: "The Elvis operator ?: gives a safe fallback.",
      },
      {
        questionAr:
          "حالة شاشة: تحميل/نجاح/خطأ وتريد أن يجبرك المترجم على معالجة كل حالة. أداة؟",
        questionEn:
          "Screen state loading/success/error, and you want the compiler to force handling each. Tool?",
        optionsAr: [
          "enum بنصوص حرة",
          "Booleanان منفصلان",
          "خريطة مفاتيح نصية",
          "صنف مختوم مع when شامل",
        ],
        optionsEn: [
          "Enum with free strings",
          "Two separate booleans",
          "A string-keyed map",
          "Sealed class with exhaustive when",
        ],
        answer: 3,
        explanationAr: "الشمول المفحوص ترجميًا يمنع نسيان حالة.",
        explanationEn:
          "Compile-checked exhaustiveness prevents forgetting a state.",
      },
      {
        questionAr:
          "أضفت عنصرًا لقائمة الحالة نفسها فلم تتحدث الواجهة. سبب أرجح؟",
        questionEn:
          "You added an item to the same state list and the UI did not update. Likeliest cause?",
        optionsAr: [
          "Compose يلاحظ تغير المرجع؛ التعديل في المكان لا يطلق إعادة رسم موثوقة",
          "الشاشة تحتاج إعادة تشغيل الهاتف",
          "القائمة كبيرة جدًا دائمًا",
          "Kotlin لا يدعم القوائم",
        ],
        optionsEn: [
          "Compose observes reference change; in-place mutation does not reliably trigger redraw",
          "The screen needs a phone restart",
          "The list is always too large",
          "Kotlin does not support lists",
        ],
        answer: 0,
        explanationAr: "أنتج قائمة جديدة عند كل تغيير حالة.",
        explanationEn: "Produce a new list on every state change.",
      },
    ],
  },
  {
    slug: "activity-lifecycle-intents-manifest",
    titleAr:
      "دورة حياة النشاط (Activity Lifecycle) والنوايا (Intents) وملف المانيفست (Manifest)",
    titleEn: "Activity lifecycle, intents, and the manifest",
    summaryAr:
      "النشاط شاشة يديرها النظام: ينشئها ويوقفها ويدمرها ويعيد إنشاءها عند تدوير الجهاز أو ضغط الذاكرة. فهم دورة الحياة وحفظ الحالة واستعادتها، والتنقل بين المكونات بالنوايا الصريحة والضمنية، وإعلان كل شيء في AndroidManifest.xml، هو الفرق بين تطبيق ينهار عند أول تدوير وتطبيق محترف.",
    summaryEn:
      "An activity is a screen the system manages: creating, pausing, destroying, and recreating it on rotation or memory pressure. Understanding the lifecycle, saving and restoring state, moving between components with explicit and implicit intents, and declaring everything in AndroidManifest.xml separates an app crashing on first rotation from a professional one.",
    duration: "85 دقيقة",
    source:
      "https://developer.android.com/guide/components/activities/activity-lifecycle",
    prerequisitesAr: [
      "الدرسان السابقان: أول تطبيق وأساسيات Kotlin.",
      "فكرة الحالة (State) في Compose من مثال العداد.",
    ],
    prerequisitesEn: [
      "Previous lessons: first app and Kotlin essentials.",
      "The state idea from the Compose counter example.",
    ],
    objectivesAr: [
      "رسم حالات دورة الحياة ونداءاتها: onCreate حتى onDestroy.",
      "التمييز بين تغيير إعدادات (Configuration Change) وقتل عملية وحفظ الحالة لكلٍّ.",
      "استخدام rememberSaveable وSavedStateHandle لحالة تنجو من إعادة الإنشاء.",
      "إرسال نوايا صريحة وضمنية واستقبال نتائج بأنماط حديثة.",
      "قراءة المانيفست: أنشطة وأذونات ومرشحات نوايا وتصدير المكونات بأمان.",
    ],
    objectivesEn: [
      "Draw lifecycle states and callbacks: onCreate through onDestroy.",
      "Distinguish configuration change from process death and state saving for each.",
      "Use rememberSaveable and SavedStateHandle for state surviving recreation.",
      "Send explicit and implicit intents and receive results with modern APIs.",
      "Read the manifest: activities, permissions, intent filters, and safe component exporting.",
    ],
    explanationAr: [
      "دورة حياة النشاط سلسلة حالات يفرضها النظام: onCreate عند الإنشاء، onStart عند الظهور، onResume عند التفاعل، ثم onPause وonStop عند المغادرة، وonDestroy عند النهاية. أنت لا تنادي هذه الدوال؛ تستجيب لها: تهيئ في onCreate، وتبدأ ما يحتاج شاشة مرئية في onStart أو onResume، وتحرر الموارد الثقيلة عند الإيقاف. مكتبة Lifecycle تمنحك مراقبين (Observers) ووعيًا بدورة الحياة في المكونات بدل تشتيت المنطق في النشاط.",
      "أخطر لحظتين: تغيير الإعدادات (تدوير، وضع ليلي، لغة) يعيد إنشاء النشاط افتراضيًا، وقتل العملية في الخلفية يمحو الذاكرة كلها. الحالة العابرة في Compose تنجو بـrememberSaveable الذي يكتب في حزمة الحالة المحفوظة (Saved Instance State)، والحالة الأكبر أو المنطقية تعيش في ViewModel ينجو من تغيير الإعدادات لا من قتل العملية، والبيانات الدائمة في قاعدة أو ملفات. اختيار مكان الحالة بحسب عمرها المطلوب مهارة معمارية أساسية.",
      "النية (Intent) رسالة طلب إجراء: صريحة تسمي مكوّنًا بعينه داخل تطبيقك، وضمنية تصف إجراءً كفتح رابط أو مشاركة نص فيختار النظام تطبيقًا مناسبًا. النوايا تحمل بيانات إضافية (Extras) صغيرة، لا كائنات ضخمة. واستقبال النتائج الحديث عبر Activity Result API بعقود جاهزة للكاميرا والأذونات واختيار الملفات، بدل onActivityResult القديم الهش.",
      "AndroidManifest.xml عقد تطبيقك مع النظام: الأنشطة والخدمات والمستقبلات، الأذونات المطلوبة، ومرشحات النوايا التي تعلن ما تستطيع فتحه. كل مكوّن بمرشح نية يجب أن يعلن exported صراحة؛ تصدير مكوّن حساس بلا حماية يفتح بابًا لتطبيقات أخرى تستدعيه ببيانات خبيثة. المانيفست أيضًا مكان سمات التطبيق وأيقونته ونقطة الدخول LAUNCHER.",
    ],
    explanationEn: [
      "The activity lifecycle is a sequence of states the system imposes: onCreate on creation, onStart on visibility, onResume on interaction, then onPause and onStop on leaving, and onDestroy at the end. You do not call these; you respond: initialize in onCreate, start what needs a visible screen in onStart or onResume, release heavy resources on stop. The Lifecycle library gives observers and lifecycle awareness in components instead of scattering logic in the activity.",
      "The two dangerous moments: configuration change (rotation, dark mode, language) recreates the activity by default, and background process death erases all memory. Transient Compose state survives with rememberSaveable writing to saved instance state; larger or logical state lives in a ViewModel surviving configuration change but not process death; durable data lives in a database or files. Choosing state's home by required lifetime is a core architectural skill.",
      "An intent is an action-request message: explicit naming a specific component in your app, implicit describing an action like opening a link or sharing text so the system picks a suitable app. Intents carry small extras, not huge objects. Modern result receiving uses the Activity Result API with ready contracts for camera, permissions, and file picking, instead of the fragile old onActivityResult.",
      "AndroidManifest.xml is your app's contract with the system: activities, services, receivers, requested permissions, and intent filters declaring what you can open. Every component with an intent filter must declare exported explicitly; exporting a sensitive component unprotected opens a door for other apps to invoke it with malicious data. The manifest also holds app theme, icon, and the LAUNCHER entry point.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل التفاصيل، هذا عداد ينجو من تدوير الجهاز: جرّب تدوير المحاكي ولاحظ بقاء الرقم، ثم استبدل rememberSaveable بـremember ولاحظ ضياعه.",
          ],
          en: [
            "Before details, here is a counter surviving device rotation: rotate the emulator and watch the number persist, then replace rememberSaveable with remember and watch it vanish.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun Counter() {\n    var taps by rememberSaveable { mutableIntStateOf(0) }\n    Button(onClick = { taps++ }) {\n        Text("نقرات محفوظة: $taps")\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `@Composable fun Counter()` دالة واجهة تعرض زر عداد. (2) `rememberSaveable` يحفظ الحالة في حزمة الحالة المحفوظة فتنجو من إعادة إنشاء الشاشة عند التدوير وقتل العملية. (3) `mutableIntStateOf(0)` حالة عددية تبدأ بصفر وتطلق إعادة الرسم عند تغيرها. (4) `Button(onClick = { taps++ })` كل نقرة تزيد العداد وتحدّث الحزمة المحفوظة. (5) `Text(...)` يعرض الرقم الحالي؛ دوّر الجهاز وستجده كما هو. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `@Composable fun Counter()` is a UI function showing a counter button. (2) `rememberSaveable` saves state in the saved-state bundle, surviving recreation on rotation and process death. (3) `mutableIntStateOf(0)` is integer state starting at zero, triggering redraw on change. (4) `Button(onClick = { taps++ })` increments and updates the saved bundle each tap. (5) `Text(...)` shows the current number; rotate the device and it remains. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "زر يعرض العداد ويحتفظ بقيمته بعد التدوير",
        },
      },
      {
        title: {
          ar: "أين تعيش الحالة؟ عمر كل مكان وحدوده",
          en: "Where does state live? Each home's lifetime and limits",
        },
        paragraphs: {
          ar: [
            "أربعة بيوت للحالة بأعمار مختلفة: remember يعيش ما عاشت التركيبة (Composition) ويموت مع إعادة الإنشاء؛ rememberSaveable يضيف حزمة محفوظة صغيرة تنجو من التدوير وقتل العملية لكنها محدودة الحجم؛ ViewModel ينجو من تغيير الإعدادات ويحمل منطقًا وحالة شاشة أكبر لكنه يموت مع العملية؛ والتخزين الدائم (Room/DataStore) ينجو من كل شيء. الخطأ الشائع وضع كل شيء في بيت واحد: إما ضياع عند التدوير أو حزمة محفوظة منتفخة ببيانات ضخمة تنهار عند حد المعاملة.",
            "قاعدة عملية: حالة واجهة عابرة صغيرة في rememberSaveable، وحالة شاشة منطقية في ViewModel مع SavedStateHandle للمعرفات الأساسية، وبيانات عمل في مستودع وقاعدة. واختبر قتل العملية فعليًا بأدوات المطور (Don't keep activities أو قتل العملية يدويًا) قبل أن يكتشفه مستخدم.",
          ],
          en: [
            "Four state homes with different lifetimes: remember lives while the composition lives and dies on recreation; rememberSaveable adds a small saved bundle surviving rotation and process death but size-limited; ViewModel survives configuration change and holds larger screen logic/state but dies with the process; durable storage (Room/DataStore) survives everything. The common mistake is one home for everything: either loss on rotation or a bloated saved bundle crashing at the transaction limit.",
            "Practical rule: small transient UI state in rememberSaveable, logical screen state in ViewModel with SavedStateHandle for key identifiers, business data in a repository and database. Actually test process death with developer tools (Don't keep activities or manual process kill) before a user discovers it.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'class ProfileViewModel(\n    private val savedState: SavedStateHandle\n) : ViewModel() {\n    // معرف أساسي ينجو من قتل العملية\n    val userId: StateFlow<String> =\n        savedState.getStateFlow("userId", "guest")\n    fun select(id: String) { savedState["userId"] = id }\n}',
          explanation: {
            ar: "SavedStateHandle داخل ViewModel يحفظ المعرفات الصغيرة في الحزمة المحفوظة، بينما البيانات الكبيرة تُعاد جلبها من المستودع عند العودة.",
            en: "SavedStateHandle inside the ViewModel keeps small identifiers in the saved bundle, while large data is refetched from the repository on return.",
          },
          expectedOutput: "اختيار مستخدم يبقى بعد قتل العملية وإعادة الفتح",
        },
        table: {
          title: {
            ar: "قرار: بيت الحالة بحسب عمرها",
            en: "Decision: state home by lifetime",
          },
          headers: {
            ar: ["البيت", "ينجو من", "يناسب"],
            en: ["Home", "Survives", "Suits"],
          },
          rows: [
            {
              cellsAr: ["remember", "إعادة الرسم فقط", "حالة عابرة لحظية"],
              cellsEn: ["remember", "Redraw only", "Momentary transient state"],
            },
            {
              cellsAr: [
                "rememberSaveable",
                "التدوير وقتل العملية (حجم صغير)",
                "عداد، نص بحث، موضع تمرير",
              ],
              cellsEn: [
                "rememberSaveable",
                "Rotation and process death (small)",
                "Counter, search text, scroll position",
              ],
            },
            {
              cellsAr: ["ViewModel", "تغيير الإعدادات", "حالة شاشة ومنطقها"],
              cellsEn: [
                "ViewModel",
                "Configuration change",
                "Screen state and logic",
              ],
            },
            {
              cellsAr: [
                "Room / DataStore",
                "كل شيء",
                "بيانات عمل وإعدادات دائمة",
              ],
              cellsEn: [
                "Room / DataStore",
                "Everything",
                "Business data and durable settings",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الحزمة المحفوظة ليست قاعدة بيانات",
            en: "Warning: the saved bundle is not a database",
          },
          body: {
            ar: "حزمة الحالة المحفوظة محدودة الحجم وتعبر حدود عملية؛ وضع قوائم ضخمة فيها يسبب TransactionTooLargeException وانهيارًا عند الخلفية.",
            en: "The saved-state bundle is size-limited and crosses a process boundary; putting huge lists in it causes TransactionTooLargeException and a crash on backgrounding.",
          },
        },
      },
      {
        title: {
          ar: "النوايا والمانيفست: عقدك مع النظام والتطبيقات الأخرى",
          en: "Intents and manifest: your contract with the system and other apps",
        },
        paragraphs: {
          ar: [
            "نية ضمنية للمشاركة أو فتح رابط تمنح المستخدم اختيار تطبيقه المفضل وتختصر بناء متصفح أو محرر داخل تطبيقك. لكن البيانات القادمة من نوايا خارجية غير موثوقة: تحقق من الروابط العميقة (Deep Links) والمدخلات قبل استخدامها، ولا تنفّذ إجراءً حساسًا لمجرد وصول نية. ومرشحات النوايا في المانيفست إعلان عام؛ كل مكوّن مصدّر سطح هجوم يجب تبريره.",
            "نتائج الأنشطة الحديثة بعقود: اختيار صورة، طلب إذن، التقاط كاميرا، كلها مسجلة قبل بدء الشاشة وتستقبل نتيجة آمنة النوع. هذا النمط ينجو من إعادة الإنشاء لأن التسجيل جزء من دورة الحياة لا متغير عابر.",
          ],
          en: [
            "An implicit intent for sharing or opening a link lets users choose their preferred app and saves building a browser or editor inside yours. But data arriving from external intents is untrusted: validate deep links and inputs before use, and never perform a sensitive action merely because an intent arrived. Manifest intent filters are a public declaration; every exported component is an attack surface needing justification.",
            "Modern activity results use contracts: picking an image, requesting permission, capturing camera—all registered before the screen starts and receiving type-safe results. This pattern survives recreation because registration is part of the lifecycle, not a transient variable.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'fun shareText(context: Context, text: String) {\n    val intent = Intent(Intent.ACTION_SEND).apply {\n        type = "text/plain"\n        putExtra(Intent.EXTRA_TEXT, text)\n    }\n    context.startActivity(Intent.createChooser(intent, "شارك عبر"))\n}',
          explanation: {
            ar: "نية ضمنية ACTION_SEND بنوع نصي؛ النظام يعرض منتقي تطبيقات المشاركة. لا تضع بيانات حساسة في نص مشاركة يختار المستخدم وجهته.",
            en: "An implicit ACTION_SEND intent with text type; the system shows a share-target chooser. Never put sensitive data in share text whose destination the user chooses.",
          },
          expectedOutput: "ورقة مشاركة نظامية بتطبيقات المستخدم",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مكوّن مصدّر بلا حماية باب مفتوح",
            en: "Security: an unprotected exported component is an open door",
          },
          body: {
            ar: "أي تطبيق يستطيع استدعاء مكوّن exported ببيانات مصممة؛ اجعل الافتراضي false ولا تصدّر إلا ما يجب مع تحقق صارم من المدخلات.",
            en: "Any app can invoke an exported component with crafted data; default to false and export only what must, with strict input validation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة مهمة في remember فقط",
          en: "Mistake: important state in remember only",
        },
        body: {
          ar: "أول تدوير يمحوها ويغضب المستخدم؛ rememberSaveable للحالة الصغيرة التي يجب أن تنجو.",
          en: "First rotation erases it and angers users; rememberSaveable for small state that must survive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منع التدوير هربًا من دورة الحياة",
          en: "Mistake: locking orientation to escape the lifecycle",
        },
        body: {
          ar: "قفل الاتجاه يخفي المشكلة ويضر الإتاحة والأجهزة القابلة للطي؛ عالج الحالة صح واترك الاتجاه حرًا.",
          en: "Locking orientation hides the problem and harms accessibility and foldables; handle state correctly and leave orientation free.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة عمياء ببيانات نية واردة",
          en: "Mistake: blind trust in incoming intent data",
        },
        body: {
          ar: "روابط عميقة وإضافات نوايا قد تأتي من تطبيقات خبيثة؛ تحقق قبل التنقل أو التنفيذ الحساس.",
          en: "Deep links and intent extras may come from malicious apps; validate before navigating or sensitive execution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عداد ونص بحث ينجوان من التدوير",
          en: "Exercise: counter and search text surviving rotation",
        },
        prompt: {
          ar: "ابنِ شاشة بعدّاد وحقل بحث، واجعلهما ينجوان من التدوير وقتل العملية، واختبر بالتدوير الفعلي.",
          en: "Build a screen with a counter and search field surviving rotation and process death; test by actually rotating.",
        },
        requirements: {
          ar: ["القيمتان تبقيان بعد التدوير.", "لا استخدام لحزمة محفوظة ضخمة."],
          en: ["Both values persist after rotation.", "No huge saved bundle."],
        },
        hint: {
          ar: "rememberSaveable للحالتين الصغيرتين.",
          en: "rememberSaveable for both small states.",
        },
        solution: {
          language: "kotlin",
          code: '@Composable\nfun SearchCounter() {\n    var query by rememberSaveable { mutableStateOf("") }\n    var taps by rememberSaveable { mutableIntStateOf(0) }\n    Column {\n        OutlinedTextField(query, { query = it }, label = { Text("بحث") })\n        Button(onClick = { taps++ }) { Text("نقرات: $taps") }\n    }\n}',
          explanation: {
            ar: "حالتان صغيرتان في الحزمة المحفوظة تنجوان من إعادة الإنشاء.",
            en: "Two small states in the saved bundle survive recreation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشاركة وفتح رابط بنوايا ضمنية",
          en: "Exercise: share and open link with implicit intents",
        },
        prompt: {
          ar: "أضف زر مشاركة نص وزر فتح موقع، وتعامل مع غياب تطبيق مناسب دون انهيار.",
          en: "Add a share-text button and an open-website button, handling no suitable app without crashing.",
        },
        requirements: {
          ar: ["منتقي مشاركة نظامي يظهر.", "لا انهيار عند غياب معالج للنية."],
          en: [
            "A system share chooser appears.",
            "No crash when no handler exists.",
          ],
        },
        hint: {
          ar: "createChooser للمشاركة، وفحص أو try/catch لفتح الرابط.",
          en: "createChooser for sharing; check or try/catch for opening the link.",
        },
        solution: {
          language: "kotlin",
          code: 'fun openSite(context: Context, url: String) {\n    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))\n    runCatching { context.startActivity(intent) }\n        .onFailure { Toast.makeText(context, "لا تطبيق لفتح الرابط", Toast.LENGTH_SHORT).show() }\n}',
          explanation: {
            ar: "نية ضمنية مع معالجة غياب المعالج برسالة بدل انهيار.",
            en: "An implicit intent handling a missing handler with a message instead of a crash.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النظام يدير دورة الحياة؛ أنت تستجيب للنداءات ولا تناديها.",
      "بيت الحالة يختار بعمرها: remember وrememberSaveable وViewModel وتخزين دائم.",
      "الحزمة المحفوظة صغيرة الحجم للمعرفات والحالة العابرة لا للبيانات الضخمة.",
      "النوايا الصريحة داخلية والضمنية للنظام والتطبيقات الأخرى مع تحقق من الوارد.",
      "كل مكوّن مصدّر في المانيفست سطح هجوم يجب تبريره وحمايته.",
    ],
    takeawaysEn: [
      "The system manages the lifecycle; you respond to callbacks, never call them.",
      "State's home is chosen by lifetime: remember, rememberSaveable, ViewModel, durable storage.",
      "The saved bundle is small, for identifiers and transient state, not huge data.",
      "Explicit intents are internal; implicit go to system/other apps with input validation.",
      "Every exported manifest component is an attack surface to justify and protect.",
    ],
    glossary: [
      {
        term: "دورة الحياة (Lifecycle)",
        definition: {
          ar: "حالات المكوّن من الإنشاء إلى التدمير بإدارة النظام.",
          en: "Component states from creation to destruction, system-managed.",
        },
      },
      {
        term: "النية (Intent)",
        definition: {
          ar: "رسالة طلب إجراء لمكوّن أو تطبيق آخر.",
          en: "An action-request message to a component or another app.",
        },
      },
      {
        term: "تغيير الإعدادات (Configuration Change)",
        definition: {
          ar: "تدوير أو لغة أو وضع ليلي يعيد إنشاء الشاشة.",
          en: "Rotation, language, or dark mode recreating the screen.",
        },
      },
      {
        term: "قتل العملية (Process Death)",
        definition: {
          ar: "إنهاء النظام عملية الخلفية لاسترداد الذاكرة.",
          en: "The system ending a background process to reclaim memory.",
        },
      },
      {
        term: "المانيفست (Manifest)",
        definition: {
          ar: "إعلان مكونات التطبيق وأذوناته للنظام.",
          en: "Declaration of app components and permissions to the system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'class ProfileViewModel(\n    private val savedState: SavedStateHandle\n) : ViewModel() {\n    // معرف أساسي ينجو من قتل العملية\n    val userId: StateFlow<String> =\n        savedState.getStateFlow("userId", "guest")\n    fun select(id: String) { savedState["userId"] = id }\n}',
    quiz: [
      {
        questionAr: "دوّر المستخدم الجهاز فاختفى نص بحث كتبه. سبب وحل؟",
        questionEn:
          "The user rotated the device and typed search text vanished. Cause and fix?",
        optionsAr: [
          "الشاشة انكسرت؛ استبدل الهاتف",
          "النظام يحذف النصوص عمدًا بلا حل",
          "الحالة في remember فقط؛ انقلها إلى rememberSaveable",
          "اقفل التدوير نهائيًا هو الحل الوحيد",
        ],
        optionsEn: [
          "The screen broke; replace the phone",
          "The system deletes text deliberately with no fix",
          "State was in remember only; move it to rememberSaveable",
          "Locking rotation forever is the only fix",
        ],
        answer: 2,
        explanationAr:
          "إعادة الإنشاء عند التدوير طبيعية؛ الحالة الصغيرة تُحفظ في الحزمة.",
        explanationEn:
          "Recreation on rotation is normal; small state belongs in the saved bundle.",
      },
      {
        questionAr:
          "بيانات قائمة ضخمة وضعتها في الحزمة المحفوظة فانهار التطبيق عند الخلفية. تفسير؟",
        questionEn:
          "Huge list data in the saved bundle crashed the app on backgrounding. Explanation?",
        optionsAr: [
          "الحزمة المحفوظة لا تقبل قوائم أبدًا بأي حجم",
          "الخلفية ممنوعة في أندرويد",
          "القائمة تحتاج إذن إنترنت",
          "تجاوزت حد حجم المعاملة؛ البيانات الكبيرة في قاعدة وتُعاد جلبها",
        ],
        optionsEn: [
          "The saved bundle never accepts lists of any size",
          "Backgrounding is forbidden on Android",
          "The list needs internet permission",
          "Exceeded the transaction size limit; large data belongs in a database, refetched",
        ],
        answer: 3,
        explanationAr: "الحزمة للمعرفات والحالة الصغيرة فقط.",
        explanationEn: "The bundle is for identifiers and small state only.",
      },
      {
        questionAr: "تريد مشاركة نص ليختار المستخدم تطبيق وجهته. أداة صحيحة؟",
        questionEn:
          "You want to share text letting the user choose the destination app. Correct tool?",
        optionsAr: [
          "نية ضمنية ACTION_SEND مع منتقي نظام",
          "نية صريحة لتطبيق واحد تفرضه",
          "نسخ النص لملف عام",
          "إرسال عبر بث لكل التطبيقات",
        ],
        optionsEn: [
          "Implicit ACTION_SEND intent with system chooser",
          "Explicit intent forcing one app",
          "Copying text to a public file",
          "Broadcasting to all apps",
        ],
        answer: 0,
        explanationAr: "الضمنية تصف الإجراء والنظام والمستخدم يختاران المعالج.",
        explanationEn:
          "Implicit describes the action; system and user choose the handler.",
      },
      {
        questionAr: "مكوّن مصدّر يستقبل بيانات ويفتح شاشة دفع دون تحقق. خطر؟",
        questionEn:
          "An exported component receives data and opens a payment screen without validation. Risk?",
        optionsAr: [
          "لا خطر لأن التصدير آمن دائمًا",
          "تطبيق خبيث يستدعيه ببيانات مصممة لخداع المستخدم أو تجاوز خطوات",
          "الخطر فقط بطء الشاشة",
          "النظام يتحقق من نية المستدعي تلقائيًا",
        ],
        optionsEn: [
          "No risk; exporting is always safe",
          "A malicious app invokes it with crafted data to deceive users or skip steps",
          "Only screen slowness",
          "The system validates caller intent automatically",
        ],
        answer: 1,
        explanationAr: "المصدّر سطح هجوم؛ تحقق صارم أو إلغاء تصدير.",
        explanationEn:
          "Exported means attack surface; strict validation or unexport.",
      },
    ],
  },
  {
    slug: "compose-state-recomposition",
    titleAr:
      "Jetpack Compose: الحالة (State) وإعادة التركيب (Recomposition) ورفع الحالة (State Hoisting)",
    titleEn: "Jetpack Compose: state, recomposition, and state hoisting",
    summaryAr:
      "Compose واجهة تصريحية: دوال قابلة للتركيب (Composable) تصف الشاشة، والحالة تقود الرسم، وإعادة التركيب تحدّث ما تغير فقط. هذا الدرس يبني النموذج الذهني الصحيح: حالة أحادية المصدر، رفع الحالة للأب، أحداث تصعد وبيانات تنزل، وثبات الأنواع (Stability) لأداء إعادة تركيب ذكي، بدل محاربة الإطار بأوامر تعديل.",
    summaryEn:
      "Compose is declarative UI: composable functions describe the screen, state drives drawing, and recomposition updates only what changed. This lesson builds the right mental model: single-source state, state hoisting to the parent, events up and data down, and type stability for smart recomposition, instead of fighting the framework with mutation commands.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/jetpack/compose/state",
    prerequisitesAr: [
      "الدروس السابقة: أول تطبيق وKotlin ودورة الحياة.",
      "مثال العداد وحالة rememberSaveable.",
    ],
    prerequisitesEn: [
      "Previous lessons: first app, Kotlin, and lifecycle.",
      "The counter example and rememberSaveable state.",
    ],
    objectivesAr: [
      "شرح إعادة التركيب ومتى تحدث وما الذي يُعاد تنفيذه فعلًا.",
      "رفع الحالة إلى الأب المشترك وجعل المكونات عديمة الحالة قابلة لإعادة الاستخدام والاختبار.",
      "تطبيق تدفق بيانات أحادي الاتجاه: أحداث تصعد وبيانات تنزل.",
      "التمييز بين remember وrememberSaveable وحالة ViewModel في Compose.",
      "تشخيص إعادة تركيب مفرطة بأدوات التخطيط والثبات واللامبدا المستقرة.",
    ],
    objectivesEn: [
      "Explain recomposition, when it happens, and what actually re-executes.",
      "Hoist state to the common parent, making stateless components reusable and testable.",
      "Apply unidirectional data flow: events up, data down.",
      "Distinguish remember, rememberSaveable, and ViewModel state in Compose.",
      "Diagnose excessive recomposition with layout tools, stability, and stable lambdas.",
    ],
    explanationAr: [
      "في Compose لا تملك عناصر واجهة تعدّلها؛ تكتب دوال تصف الشاشة لحالة معينة، وعند تغير الحالة يعيد الإطار تنفيذ الدوال المتأثرة (Recomposition) ويحدّث الرسم. الدالة القابلة للتركيب يجب أن تكون سريعة وبلا آثار جانبية: لا شبكة ولا كتابة قاعدة داخل جسمها، لأنها قد تُنفّذ مرات كثيرة أو تُتخطى. الآثار الجانبية مكانها معالجات أحداث أو LaunchedEffect بمفاتيح مدروسة.",
      "رفع الحالة (State Hoisting) النمط المركزي: المكوّن الابن يستقبل قيمة وحدثًا (value + onValueChange) ولا يملك الحالة، والأب المشترك يملكها. النتيجة مكوّن عديم حالة قابل لإعادة الاستخدام والمعاينة والاختبار، ومصدر حقيقة واحد لا تتضارب نسخه. القاعدة: ارفع الحالة إلى أدنى أب مشترك يحتاجها كل المستهلكين، لا إلى جذر الشاشة دائمًا ولا تبقها مدفونة في ورقة.",
      "تدفق البيانات أحادي الاتجاه (Unidirectional Data Flow) يكمل الصورة: البيانات تنزل من مالك الحالة إلى المكونات، والأحداث تصعد من المكونات إلى المالك الذي يحدّث الحالة فتعيد الرسم. هذا التدفق يجعل تتبع أي تغيير سؤالًا واحدًا: من يملك الحالة ومن أرسل الحدث؟ وهو النمط نفسه الذي ستعممه المعمارية في وحدة MVVM على الشاشة كلها.",
      "أداء إعادة التركيب يعتمد على الثبات (Stability): أنواع ثابتة كالنصوص والأعداد وأصناف البيانات بخصائص ثابتة تسمح بتخطي إعادة تنفيذ مكوّن لم تتغير مدخلاته، بينما قوائم قابلة للتعديل ولامبدا تلتقط متغيرات متغيرة تكسر التخطي. لا تطارد الأداء مبكرًا بلا قياس؛ ابنِ صح أولًا (حالة مرفوعة، بيانات ثابتة، مفاتيح قوائم)، وقس بأدوات إعادة التركيب في مفتش التخطيط عند ظهور بطء فعلي.",
    ],
    explanationEn: [
      "In Compose you do not own UI elements to mutate; you write functions describing the screen for a state, and when state changes the framework re-executes affected functions (recomposition) and updates drawing. A composable must be fast and side-effect free: no network or database writes in its body, because it may run many times or be skipped. Side effects belong in event handlers or LaunchedEffect with considered keys.",
      "State hoisting is the central pattern: a child component receives value plus event (value + onValueChange) and owns no state; the common parent owns it. The result is a stateless component reusable, previewable, and testable, with one source of truth whose copies never conflict. Rule: hoist state to the lowest common parent all consumers need, not always to the screen root, and do not leave it buried in a leaf.",
      "Unidirectional data flow completes the picture: data flows down from the state owner to components, events flow up from components to the owner who updates state and redraws. This makes tracing any change one question: who owns the state and who sent the event? It is the same pattern MVVM architecture generalizes to the whole screen.",
      "Recomposition performance depends on stability: stable types like strings, numbers, and data classes with immutable properties let unchanged-input components skip re-execution, while mutable lists and lambdas capturing changing variables break skipping. Do not chase performance early without measurement; build correctly first (hoisted state, immutable data, list keys), and measure with recomposition tools in Layout Inspector when real slowness appears.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل النظرية، هذا حقل اسم مرفوع الحالة: الأب يملك النص والابن يعرض ويبلّغ. اكتب ولاحظ تحديث التحية فورًا.",
          ],
          en: [
            "Before theory, here is a hoisted-state name field: the parent owns the text, the child displays and reports. Type and watch the greeting update instantly.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun NameScreen() {\n    var name by rememberSaveable { mutableStateOf("") }\n    Column {\n        NameField(name = name, onNameChange = { name = it })\n        Text("مرحبًا $name")\n    }\n}\n\n@Composable\nfun NameField(name: String, onNameChange: (String) -> Unit) {\n    OutlinedTextField(value = name, onValueChange = onNameChange)\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `NameScreen` الأب يملك حالة الاسم في rememberSaveable. (2) `NameField(name, onNameChange)` الابن يستقبل قيمة وحدثًا ولا يملك حالة. (3) `Text("مرحبًا $name")` يقرأ الحالة نفسها فيتحدث مع كل حرف. (4) `NameField` دالة عديمة حالة: تعرض ما يُعطى وتبلّغ ما يُكتب. (5) `OutlinedTextField(value, onValueChange)` حقل مضبوط بالكامل من الأب؛ مصدر حقيقة واحد. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `NameScreen`, the parent, owns name state in rememberSaveable. (2) `NameField(name, onNameChange)`: the child receives value and event, owning no state. (3) `Text("Hello $name")` reads the same state, updating per character. (4) `NameField` is stateless: displays what it is given, reports what is typed. (5) `OutlinedTextField(value, onValueChange)` is fully controlled by the parent; one source of truth. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "حقل اسم وتحية تتحدث مع كل حرف تكتبه",
        },
      },
      {
        title: {
          ar: "إعادة التركيب بلا آثار جانبية: LaunchedEffect وremember",
          en: "Recomposition without side effects: LaunchedEffect and remember",
        },
        paragraphs: {
          ar: [
            "جسم الدالة القابلة للتركيب قد يُنفّذ صفر مرة أو مرات كثيرة بترتيب لا تتحكم فيه؛ لذلك أي عمل يجب أن يحدث مرة عند ظهور الشاشة أو عند تغير مفتاح (جلب بيانات، بدء مؤقت، إظهار رسالة) مكانه LaunchedEffect(key) الذي يلغي عمله السابق عند تغير المفتاح أو مغادرة التركيبة. وremember يحسب قيمة مكلفة مرة ويحتفظ بها عبر إعادة التركيب ما لم تتغير مفاتيحه.",
            "الأخطاء الكلاسيكية: نداء شبكة داخل جسم مكوّن فيتكرر مع كل إعادة رسم، وكتابة حالة أثناء التركيب فتطلق إعادة تركيب لا نهائية، وLaunchedEffect بمفتاح ثابت لعمل يجب أن يتكرر عند تغير معرف. القاعدة: التركيب وصف نقي، والأحداث والآثار في أماكنها المعلنة.",
          ],
          en: [
            "A composable body may execute zero or many times in an order you do not control; therefore work that must happen once on appearance or key change (fetching data, starting a timer, showing a message) belongs in LaunchedEffect(key), which cancels prior work on key change or leaving composition. remember computes an expensive value once and keeps it across recompositions unless its keys change.",
            "Classic mistakes: a network call inside a component body repeating per redraw, writing state during composition triggering infinite recomposition, and LaunchedEffect with a constant key for work that must repeat when an ID changes. Rule: composition is pure description; events and effects live in their declared places.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun LessonScreen(lessonId: Int, load: suspend (Int) -> String) {\n    var title by remember { mutableStateOf("جارٍ التحميل") }\n    LaunchedEffect(lessonId) {\n        title = load(lessonId) // يُلغى ويُعاد عند تغير المعرف\n    }\n    Text(title)\n}',
          explanation: {
            ar: "LaunchedEffect بمفتاح lessonId يجلب مرة لكل معرف ويلغي الجلب السابق عند التبديل السريع، بدل نداء شبكة داخل جسم التركيب.",
            en: "LaunchedEffect keyed by lessonId fetches once per ID and cancels the previous fetch on fast switching, instead of a network call in the composition body.",
          },
          expectedOutput: "عنوان الدرس بعد التحميل، ويتحدث عند تبديل المعرف",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش العمل؟",
            en: "Decision: where does the work live?",
          },
          headers: {
            ar: ["العمل", "المكان", "لماذا"],
            en: ["Work", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: ["وصف الواجهة", "جسم المكوّن", "نقي وسريع وقابل للتخطي"],
              cellsEn: [
                "UI description",
                "Component body",
                "Pure, fast, skippable",
              ],
            },
            {
              cellsAr: ["نقرة وكتابة", "معالج حدث", "يحدث مرة بفعل المستخدم"],
              cellsEn: [
                "Tap and typing",
                "Event handler",
                "Happens once by user action",
              ],
            },
            {
              cellsAr: [
                "جلب عند الظهور/تغير مفتاح",
                "LaunchedEffect(key)",
                "إلغاء تلقائي عند التغير",
              ],
              cellsEn: [
                "Fetch on appear/key change",
                "LaunchedEffect(key)",
                "Automatic cancellation on change",
              ],
            },
            {
              cellsAr: ["حساب مكلف ثابت", "remember(keys)", "لا يتكرر بلا سبب"],
              cellsEn: [
                "Expensive stable computation",
                "remember(keys)",
                "Not repeated without cause",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كتابة حالة أثناء التركيب حلقة لا نهائية",
            en: "Warning: writing state during composition is an infinite loop",
          },
          body: {
            ar: "تعديل حالة يقرأها المكوّن نفسه داخل جسمه يعيد تركيبه فيعدّلها مجددًا؛ انقل التعديل لحدث أو أثر جانبي معلن.",
            en: "Mutating state the component itself reads inside its body recomposes it to mutate again; move mutation to an event or declared effect.",
          },
        },
      },
      {
        title: {
          ar: "الثبات والأداء: متى تتخطى Compose العمل؟",
          en: "Stability and performance: when does Compose skip work?",
        },
        paragraphs: {
          ar: [
            "عند تغير حالة، تعيد Compose تنفيذ المكونات التي تقرأها، وتتخطى مكوّنًا مدخلاته ثابتة النوع ولم تتغير قيمها. أصناف بيانات بخصائص val وأنواع بدائية ثابتة، بينما واجهات بلا وعد ثبات وقوائم قابلة للتعديل غير مستقرة فتُعاد دائمًا. اللامبدا التي تلتقط قيمًا ثابتة مستقرة، والتي تلتقط متغيرًا متغيرًا تُنشأ من جديد كل مرة.",
            "عمليًا: مرّر بيانات ثابتة لا قوائم قابلة للتعديل، واجعل أصناف نموذج الواجهة أصناف بيانات، واستخدم مفاتيح عناصر القوائم، ولا تحسب في جسم مكوّن ما يمكن حسابه في ViewModel. ثم قس: مفتش التخطيط يعدّ مرات إعادة التركيب والتخطي لكل مكوّن، فتصلح الساخن فعلًا لا المتخيل.",
          ],
          en: [
            "On state change, Compose re-executes components reading it and skips a component whose inputs are stable-typed and unchanged. Data classes with val properties and primitive types are stable, while interfaces without stability promise and mutable lists are unstable and always rerun. Lambdas capturing stable values are stable; those capturing a changing variable are recreated each time.",
            "Practically: pass immutable data not mutable lists, make UI model classes data classes, use list item keys, and do not compute in a component body what a ViewModel can compute. Then measure: Layout Inspector counts recompositions and skips per component, so you fix the truly hot, not the imagined.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "data class LessonUi(val id: Int, val title: String, val done: Boolean)\n\n@Composable\nfun LessonRow(lesson: LessonUi, onToggle: (Int) -> Unit) {\n    Row {\n        Checkbox(lesson.done, onCheckedChange = { onToggle(lesson.id) })\n        Text(lesson.title)\n    }\n}",
          explanation: {
            ar: "LessonUi صنف بيانات ثابت الخصائص، فصف لم تتغير بياناته يُتخطى عند إعادة تركيب القائمة بدل إعادة رسمه.",
            en: "LessonUi is a data class with immutable properties, so an unchanged row is skipped during list recomposition instead of redrawn.",
          },
          expectedOutput: "صف درس بعلامة إنجاز؛ تبديل صف لا يعيد رسم البقية",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قس قبل أن تحسّن",
            en: "Tip: measure before optimizing",
          },
          body: {
            ar: "إعادة تركيب رخيصة غالبًا؛ لا تعقّد الشيفرة بثبات مصطنع قبل أن يريك المفتش مكوّنًا ساخنًا فعلًا.",
            en: "Recomposition is usually cheap; do not complicate code with artificial stability before the inspector shows a truly hot component.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة مدفونة في كل مكوّن ورقة",
          en: "Mistake: state buried in every leaf component",
        },
        body: {
          ar: "مكونات تملك حالتها لا تُعاد استخدامها ولا تُختبر ولا تتزامن؛ ارفع الحالة للأب المشترك.",
          en: "Components owning their state are not reusable, testable, or synchronizable; hoist state to the common parent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة أو قاعدة داخل جسم مكوّن",
          en: "Mistake: network or database inside a component body",
        },
        body: {
          ar: "إعادة التركيب تكرر النداء بلا ضابط؛ الآثار في LaunchedEffect أو ViewModel.",
          en: "Recomposition repeats the call uncontrolled; effects belong in LaunchedEffect or ViewModel.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمرير قائمة قابلة للتعديل كمُدخل",
          en: "Mistake: passing a mutable list as input",
        },
        body: {
          ar: "نوع غير مستقر يكسر التخطي ويخفي التغيرات؛ مرّر قائمة ثابتة جديدة عند التغيير.",
          en: "An unstable type breaks skipping and hides changes; pass a new immutable list on change.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مفتاح تبديل عديم الحالة",
          en: "Exercise: stateless toggle component",
        },
        prompt: {
          ar: "ابنِ مكوّن إعدادات يستقبل عنوانًا وقيمة وحدث تبديل، وأبًا يملك حالتين ويعرض ملخصًا.",
          en: "Build a settings component receiving title, value, and toggle event, with a parent owning two states and showing a summary.",
        },
        requirements: {
          ar: [
            "المكوّن الابن بلا حالة داخلية.",
            "الملخص يتحدث من مصدر الحقيقة نفسه.",
          ],
          en: [
            "The child component has no internal state.",
            "The summary updates from the same source of truth.",
          ],
        },
        hint: {
          ar: "value + onValueChange نمط الرفع الكامل.",
          en: "value + onValueChange is the full hoisting pattern.",
        },
        solution: {
          language: "kotlin",
          code: '@Composable\nfun SettingRow(title: String, checked: Boolean, onChange: (Boolean) -> Unit) {\n    Row {\n        Text(title, Modifier.weight(1f))\n        Switch(checked, onChange)\n    }\n}\n\n@Composable\nfun SettingsScreen() {\n    var wifi by rememberSaveable { mutableStateOf(true) }\n    var dark by rememberSaveable { mutableStateOf(false) }\n    Column {\n        SettingRow("Wi-Fi", wifi) { wifi = it }\n        SettingRow("الوضع الليلي", dark) { dark = it }\n        Text("Wi-Fi=$wifi Dark=$dark")\n    }\n}',
          explanation: {
            ar: "ابن عديم حالة يعاد استخدامه، وأب يملك الحقيقة ويعرض الملخص.",
            en: "A stateless child reused twice; the parent owns truth and shows the summary.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ إعادة التركيب",
          en: "Exercise: count recompositions",
        },
        prompt: {
          ar: "أضف عدّادًا جانبيًا يرصد إعادة تركيب مكوّن ابن عند تغير حالة أب لا يستخدمها، ثم أصلح بتمرير بيانات ثابتة أضيق.",
          en: "Add a side counter observing a child recomposing when parent state it does not use changes, then fix by passing narrower stable data.",
        },
        requirements: {
          ar: [
            "ملاحظة موثقة قبل الإصلاح وبعده.",
            "لا كتابة حالة أثناء التركيب في الحل النهائي.",
          ],
          en: [
            "Documented observation before and after the fix.",
            "No state writing during composition in the final solution.",
          ],
        },
        hint: {
          ar: "مفتش التخطيط يعدّ إعادة التركيب والتخطي مباشرة.",
          en: "Layout Inspector counts recompositions and skips directly.",
        },
        solution: {
          language: "kotlin",
          code: '@Composable\nfun Parent() {\n    var taps by remember { mutableIntStateOf(0) }\n    Column {\n        Button(onClick = { taps++ }) { Text("نقرات $taps") }\n        StaticBadge("شارة ثابتة") // مدخل ثابت: يُتخطى غالبًا\n    }\n}\n\n@Composable\nfun StaticBadge(text: String) { Text(text) }',
          explanation: {
            ar: "مدخل نصي ثابت يسمح بتخطي الشارة عند تغير عداد لا تقرأه.",
            en: "A stable text input lets the badge skip when a counter it does not read changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Compose وصف تصريحي: حالة تقود الرسم وإعادة تركيب تحدّث المتأثر فقط.",
      "ارفع الحالة لأدنى أب مشترك؛ الابن عديم الحالة يعاد استخدامه ويُختبر.",
      "بيانات تنزل وأحداث تصعد: تدفق أحادي يجعل التتبع سؤالًا واحدًا.",
      "الآثار الجانبية في أحداث وLaunchedEffect لا في جسم التركيب.",
      "بيانات ثابتة ومفاتيح قوائم أولًا، وقياس قبل تحسين أداء متخيل.",
    ],
    takeawaysEn: [
      "Compose is declarative description: state drives drawing; recomposition updates only the affected.",
      "Hoist state to the lowest common parent; stateless children are reusable and testable.",
      "Data down, events up: unidirectional flow makes tracing one question.",
      "Side effects live in events and LaunchedEffect, not the composition body.",
      "Immutable data and list keys first; measure before imagined performance work.",
    ],
    glossary: [
      {
        term: "إعادة التركيب (Recomposition)",
        definition: {
          ar: "إعادة تنفيذ دوال واجهة تأثرت بتغير حالة.",
          en: "Re-executing UI functions affected by state change.",
        },
      },
      {
        term: "رفع الحالة (State Hoisting)",
        definition: {
          ar: "نقل ملكية الحالة للأب وتمرير قيمة وحدث للابن.",
          en: "Moving state ownership to the parent, passing value and event to the child.",
        },
      },
      {
        term: "تدفق أحادي الاتجاه (Unidirectional Data Flow)",
        definition: {
          ar: "بيانات تنزل وأحداث تصعد لمصدر حقيقة واحد.",
          en: "Data down, events up, to one source of truth.",
        },
      },
      {
        term: "الثبات (Stability)",
        definition: {
          ar: "وعد نوع بأن قيمه لا تتغير خفية فيُتخطى بأمان.",
          en: "A type's promise values do not change secretly, enabling safe skipping.",
        },
      },
      {
        term: "الأثر الجانبي (Side Effect)",
        definition: {
          ar: "عمل خارج وصف الواجهة كشبكة أو مؤقت.",
          en: "Work outside UI description, like network or a timer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Composable\nfun LessonScreen(lessonId: Int, load: suspend (Int) -> String) {\n    var title by remember { mutableStateOf("جارٍ التحميل") }\n    LaunchedEffect(lessonId) {\n        title = load(lessonId) // يُلغى ويُعاد عند تغير المعرف\n    }\n    Text(title)\n}',
    quiz: [
      {
        questionAr:
          "مكوّن ابن يملك حالة بحثه والأب يحتاج النص للتصفية. إصلاح معماري؟",
        questionEn:
          "A child owns search state and the parent needs the text for filtering. Architectural fix?",
        optionsAr: [
          "نسخ الحالة في الأب والابن معًا",
          "قراءة حالة الابن بمتغير عام",
          "إعادة إنشاء الشاشة عند كل حرف",
          "رفع الحالة للأب وتمرير قيمة وحدث للابن",
        ],
        optionsEn: [
          "Copy state in both parent and child",
          "Read child state via a global variable",
          "Recreate the screen per character",
          "Hoist state to the parent, passing value and event to the child",
        ],
        answer: 3,
        explanationAr: "مصدر حقيقة واحد عند أدنى أب مشترك.",
        explanationEn: "One source of truth at the lowest common parent.",
      },
      {
        questionAr: "نداء شبكة داخل جسم مكوّن يتكرر مرات كثيرة. سبب ونقل صحيح؟",
        questionEn:
          "A network call in a component body repeats many times. Cause and correct move?",
        optionsAr: [
          "إعادة التركيب تنفّذ الجسم مرارًا؛ انقله إلى LaunchedEffect أو ViewModel",
          "الشبكة بطيئة؛ كرر النداء أكثر",
          "المكوّن يحتاج remember للشبكة نفسها",
          "أعد تشغيل التطبيق عند كل جلب",
        ],
        optionsEn: [
          "Recomposition executes the body repeatedly; move it to LaunchedEffect or ViewModel",
          "Network is slow; repeat the call more",
          "The component needs remember for the network itself",
          "Restart the app per fetch",
        ],
        answer: 0,
        explanationAr: "التركيب وصف نقي؛ الآثار في أماكن معلنة.",
        explanationEn:
          "Composition is pure description; effects in declared places.",
      },
      {
        questionAr:
          "قائمة عناصر تتغير بإضافة عنصر لكن الواجهة لا تتحدث لأن القائمة نفسها عُدّلت. حل؟",
        questionEn:
          "A list changes by adding an item but UI does not update because the same list was mutated. Fix?",
        optionsAr: [
          "إجبار إعادة رسم الشاشة كلها يدويًا دائمًا",
          "إنتاج قائمة ثابتة جديدة عند كل تغيير حالة",
          "استخدام var لقائمة قابلة للتعديل نفسها",
          "تأخير التحديث بمؤقت",
        ],
        optionsEn: [
          "Always force full-screen redraw manually",
          "Produce a new immutable list on every state change",
          "Use var for the same mutable list",
          "Delay updates with a timer",
        ],
        answer: 1,
        explanationAr: "Compose يلاحظ مرجعًا جديدًا وقيمًا ثابتة النوع.",
        explanationEn:
          "Compose observes a new reference and stable-typed values.",
      },
      {
        questionAr:
          "مكوّن لم تتغير مدخلاته الثابتة أثناء إعادة تركيب أبيه. سلوك Compose؟",
        questionEn:
          "A component whose stable inputs did not change during parent recomposition. Compose behavior?",
        optionsAr: [
          "يُعاد تنفيذه حتمًا كل مرة",
          "يُدمّر ويُنشأ من جديد",
          "يُتخطى تنفيذه توفيرًا للعمل",
          "يوقف إعادة تركيب الأب كله",
        ],
        optionsEn: [
          "It always re-executes every time",
          "It is destroyed and recreated",
          "Its execution is skipped to save work",
          "It stops all parent recomposition",
        ],
        answer: 2,
        explanationAr: "الثبات وعدم تغير القيم يسمحان بالتخطي الآمن.",
        explanationEn: "Stability plus unchanged values allow safe skipping.",
      },
    ],
  },
];
