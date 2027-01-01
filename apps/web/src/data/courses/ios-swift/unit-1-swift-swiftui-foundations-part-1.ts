import type { CourseLesson } from "@/data/course-types";

export const iosUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "ios-xcode-swiftui-first-app",
    titleAr:
      "أول تطبيق iOS بـSwiftUI وXcode: من المشروع الفارغ إلى شاشة تعمل (Your First iOS App)",
    titleEn:
      "Your first iOS app with SwiftUI and Xcode: from empty project to a working screen",
    summaryAr:
      "مدخل كورس تطوير تطبيقات iOS بـSwift وSwiftUI ضمن عائلة تطبيقات الهاتف وسطح المكتب، تخصص أصلي (Native) لمنصة Apple بعد كورس برمجة أول. نثبّت Xcode من متجر Mac App Store، وننشئ مشروعًا، ونتعرف على المحاكي (Simulator) والمعاينة الحية (Preview)، ونقرأ بنية التطبيق: نقطة الدخول @main والمشهد (Scene) والعرض (View) وخاصية body، حتى ترى أول شاشة تعمل وتغيّرها بنفسك.",
    summaryEn:
      "Entry to iOS development with Swift and SwiftUI in the mobile and desktop family, a native Apple specialization after a first programming course. We install Xcode from the Mac App Store, create a project, meet the Simulator and live Preview, and read the app structure—@main entry point, Scene, View, and the body property—until your first screen runs and you change it yourself.",
    duration: "85 دقيقة",
    source: "https://developer.apple.com/documentation/swiftui",
    prerequisitesAr: [
      "موقع الكورس: عائلة تطبيقات الهاتف وسطح المكتب، تخصص أصلي بعد كورس برمجة أول مثل Python أو JavaScript؛ لا نفترض خبرة Swift سابقة.",
      "تحتاج جهاز Mac لتشغيل Xcode وبناء تطبيقات iOS؛ يمكن القراءة والتخطيط دون Mac لكن التطبيق العملي يتطلبه، وحساب Apple ID مجاني يكفي للتعلم والمحاكي.",
    ],
    prerequisitesEn: [
      "Placement: mobile and desktop family, a native specialization after a first programming course such as Python or JavaScript; no prior Swift assumed.",
      "You need a Mac to run Xcode and build iOS apps; reading and planning work without one, but hands-on practice requires it, and a free Apple ID suffices for learning and the Simulator.",
    ],
    objectivesAr: [
      "إنشاء مشروع iOS جديد في Xcode واختيار قالب App بواجهة SwiftUI ولغة Swift.",
      "تشغيل التطبيق على المحاكي (Simulator) وقراءة رسائل وحدة التحكم (Console).",
      "شرح دور @main والمشهد (Scene) وWindowGroup في إقلاع التطبيق.",
      "قراءة عرض SwiftUI: بروتوكول View وخاصية body والمعدِّلات (Modifiers).",
      "استخدام المعاينة الحية (Preview) لتعديل الواجهة ورؤية النتيجة فورًا.",
    ],
    objectivesEn: [
      "Create a new iOS project in Xcode choosing the App template with SwiftUI and Swift.",
      "Run the app on the Simulator and read Console messages.",
      "Explain the roles of @main, Scene, and WindowGroup at app launch.",
      "Read a SwiftUI view: the View protocol, the body property, and modifiers.",
      "Use live Preview to edit the interface and see results instantly.",
    ],
    explanationAr: [
      "تطوير iOS الأصلي (Native) يعني بناء التطبيق بأدوات Apple الرسمية: لغة Swift وإطار SwiftUI للواجهات وبيئة Xcode للتطوير. المقابل هو أطر عابرة للمنصات مثل Flutter وReact Native بقاعدة كود واحدة؛ الأصلي يعطيك أحدث واجهات النظام فور صدورها وأداءً وتكاملًا كاملين مع المنصة، مقابل كود خاص بمنصة Apple وحدها. قرار المنصة قرار منتج قبل أن يكون قرارًا تقنيًا، وسنقارنه بجدول قرار في هذا الدرس.",
      "SwiftUI إطار تصريحي (Declarative): تصف شكل الواجهة بحسب الحالة، والنظام يحدّث الشاشة عندما تتغير الحالة. بدل أوامر متسلسلة «أنشئ زرًا ثم ضعه ثم غيّر نصه»، تكتب وصفًا واحدًا: نص وزر في عمود، وعند تغير العداد يعيد النظام رسم ما يلزم. هذا النموذج الذهني — الواجهة دالة في الحالة — هو قلب الكورس كله.",
      "Xcode بيئة التطوير المتكاملة (IDE): محرر كود ومصمم معاينة ومحاكي ومنقّح أخطاء (Debugger) وأدوات أداء في برنامج واحد. المشروع الجديد يولّد ملفات قليلة: ملف التطبيق بنقطة الدخول، وملف العرض الرئيسي ContentView، وأصول (Assets) للأيقونة والألوان. لا تخف من كثرة الإعدادات؛ سنلمس فقط ما نحتاجه كل درس.",
      "المحاكي (Simulator) يشغّل التطبيق على Mac كأنه iPhone بأحجام وإصدارات مختلفة، وهو سريع ومناسب لمعظم التعلم، لكنه لا يحاكي الكاميرا والحركة الحقيقية والأداء الفعلي؛ الجهاز الحقيقي يلزم قبل النشر. المعاينة الحية (Preview) أسرع من الاثنين لتطوير الواجهة: ترى العرض وحده دون تشغيل التطبيق كله.",
    ],
    explanationEn: [
      "Native iOS development means building with Apple's official tools: the Swift language, the SwiftUI interface framework, and the Xcode environment. The alternative is cross-platform frameworks such as Flutter and React Native with one codebase; native gives you the newest system APIs on day one and full platform integration and performance, in exchange for Apple-only code. The platform choice is a product decision before a technical one, compared in this lesson's decision table.",
      "SwiftUI is declarative: you describe the interface as a function of state, and the system updates the screen when state changes. Instead of sequential commands—create a button, place it, change its text—you write one description: text and button in a column, and when the counter changes the system redraws what is needed. This mental model, UI as a function of state, is the heart of the whole course.",
      "Xcode is the integrated development environment: code editor, preview canvas, simulator, debugger, and performance tools in one program. A new project generates few files: the app file with the entry point, the main ContentView, and Assets for icon and colors. Do not fear the many settings; we touch only what each lesson needs.",
      "The Simulator runs the app on your Mac as if it were an iPhone in various sizes and versions—fast and enough for most learning—but it does not emulate the camera, real motion, or true performance; a real device is required before release. Live Preview is faster than both for interface work: you see one view alone without launching the whole app.",
    ],
    sections: [
      {
        "title": {
          "ar": "أول نجاح في 3 دقائق: أول شاشة آيفون في ثمانية أسطر",
          "en": "First win in 3 minutes: your first iPhone screen in eight lines"
        },
        "paragraphs": {
          "ar": [
            "Swift لغة آبل لبناء تطبيقات آيفون، وSwiftUI إطارها لبناء الواجهات بوصف الشكل لا برسمه خطوة خطوة. الواجهة (View) قطعة شاشة تصف ما يراه المستخدم. المثال التالي شاشة كاملة: أيقونة وعنوان ترحيب، تظهر في المعاينة الحية داخل Xcode فور كتابتها.",
            "سطرًا سطرًا: struct ContentView: View يعرّف شاشة اسمها ContentView. var body هو وصف محتواها. VStack يرتّب عناصره عموديًا واحدًا تحت الآخر. Image(systemName:) يعرض أيقونة جاهزة من مكتبة آبل اسمها globe. Text يعرض جملة الترحيب. لاحظ أنك لا تقول للنظام أين يرسم كل عنصر بالإحداثيات؛ تصف الترتيب والعلاقات وهو يتولى المقاسات لكل جهاز. هذه هي روح SwiftUI، وبقية الدرس تبني عليها؛ جلسة أولى قصيرة تكتفي بهذا القسم والجدول التالي."
          ],
          "en": [
            "Swift is Apple's language for building iPhone apps, and SwiftUI is its framework for building interfaces by describing the shape rather than drawing it step by step. A view is a piece of screen describing what the user sees. The example below is a complete screen: an icon and a welcome title, appearing in Xcode's live preview the moment you write it.",
            "Line by line: struct ContentView: View defines a screen named ContentView. var body describes its content. VStack stacks its elements vertically, one under another. Image(systemName:) shows a ready-made Apple icon named globe. Text shows the welcome sentence. Notice you never tell the system pixel coordinates; you describe order and relationships and it handles sizing for every device. That is the spirit of SwiftUI, and the rest of the lesson builds on it; a short first sitting needs only this section and the next table."
          ]
        },
        "code": {
          "language": "swift",
          "snippet": "import SwiftUI // استيراد إطار الواجهات\n\nstruct ContentView: View { // تعريف شاشة\n    var body: some View { // وصف محتوى الشاشة\n        VStack { // ترتيب عمودي للعناصر\n            Image(systemName: \"globe\") // أيقونة جاهزة\n            Text(\"مرحبًا بك في تطبيقك الأول\") // عنوان الترحيب\n        }\n    }\n}",
          "explanation": {
            "ar": "ثمانية أسطر تصف شاشة كاملة: أيقونة فوق عنوان، والنظام يتولى المقاسات والمواضع لكل جهاز.",
            "en": "Eight lines describe a complete screen: an icon above a title, with the system handling sizes and positions for every device."
          },
          "expectedOutput": "(في معاينة Xcode ترى أيقونة كرة أرضية وتحتها: مرحبًا بك في تطبيقك الأول)"
        }
      },
      {
        "title": {
          "ar": "لماذا تتعلم هذا؟ أين تقابل Swift وSwiftUI",
          "en": "Why learn this? Where you meet Swift and SwiftUI"
        },
        "paragraphs": {
          "ar": [
            "كل تطبيق آيفون تستخدمه يوميًا مبني غالبًا بهذه اللغة وهذا الإطار. الجدول يربط ما تتعلمه بشاشات تعرفها."
          ],
          "en": [
            "Almost every iPhone app you use daily is built with this language and framework. The table ties what you are learning to screens you know."
          ]
        },
        "table": {
          "title": {
            "ar": "SwiftUI في مواقف مألوفة",
            "en": "SwiftUI in familiar situations"
          },
          "headers": {
            "ar": [
              "الشاشة التي تعرفها",
              "ما تبنيه أنت",
              "المفهوم الذي ستتعلمه"
            ],
            "en": [
              "A screen you know",
              "What you build",
              "The concept you will learn"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "قائمة محادثات في تطبيق رسائل",
                "صفوف تتكرر من بيانات حقيقية",
                "List وForEach"
              ],
              "cellsEn": [
                "A chat list in a messaging app",
                "Rows repeated from real data",
                "List and ForEach"
              ]
            },
            {
              "cellsAr": [
                "زر إعجاب يتلوّن عند الضغط",
                "حالة تتغير فتتحدث الشاشة وحدها",
                "@State"
              ],
              "cellsEn": [
                "A like button that colors when tapped",
                "State changes and the screen updates itself",
                "@State"
              ]
            },
            {
              "cellsAr": [
                "التنقل من قائمة إلى تفاصيل",
                "شاشة تدفع شاشة أخرى فوقها",
                "NavigationStack"
              ],
              "cellsEn": [
                "Moving from a list to details",
                "One screen pushing another above it",
                "NavigationStack"
              ]
            },
            {
              "cellsAr": [
                "الوضع الليلي في كل التطبيقات",
                "ألوان تتكيف مع مظهر النظام",
                "الألوان الدلالية Semantic Colors"
              ],
              "cellsEn": [
                "Dark mode across all apps",
                "Colors adapting to the system appearance",
                "Semantic colors"
              ]
            }
          ]
        }
      },

      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أصغر شاشة مفيدة: نص ترحيب وزر يزيد عدادًا. انسخه في ContentView وشغّل المعاينة.",
            "شرح سطرًا سطرًا: (1) يستورد إطار SwiftUI حتى نستخدم أنواعه مثل View وText وButton. (2) سطر فارغ للقراءة فقط. (3) يعرّف بنية (Struct) اسمها ContentView تلتزم ببروتوكول View، أي أنها شاشة أو جزء شاشة. (4) يعرّف حالة (State) اسمها count تبدأ بصفر؛ @State تعني أن SwiftUI يحفظها ويعيد الرسم عند تغيرها، وprivate تعني أنها خاصة بهذا العرض. (5) سطر فارغ. (6) خاصية body هي وصف الواجهة؛ some View تعني «نوع عرض ما» يحدده المترجم. (7) VStack يرتب العناصر عموديًا، وspacing: 16 يضع مسافة 16 نقطة بينها. (8) Text يعرض نصًا، و\\(count) يزرع قيمة العداد داخل النص (استيفاء النصوص String Interpolation). (9) Button زر بعنوان «انقرني»؛ ما بين القوسين المعقوفين ينفذ عند النقر: زيادة العداد بواحد. (10) يغلق VStack. (11) المعدِّل padding يضيف حشوة حول المحتوى كله. (12) يغلق body. (13) يغلق البنية.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "The smallest useful screen: a greeting text and a button that increments a counter. Paste it into ContentView and run the preview.",
            "Line by line: (1) Imports the SwiftUI framework so its types such as View, Text, and Button are available. (2) A blank line for readability only. (3) Defines a struct named ContentView conforming to the View protocol—it is a screen or part of one. (4) Defines state named count starting at zero; @State means SwiftUI stores it and redraws on change, and private keeps it inside this view. (5) A blank line. (6) The body property describes the interface; some View means 'some view type' the compiler infers. (7) VStack arranges children vertically; spacing: 16 puts 16 points between them. (8) Text shows a string, and \\(count) embeds the counter value inside it (string interpolation). (9) Button titled 'click me' (Tap me); the braces run on tap: increment the counter by one. (10) Closes the VStack. (11) The padding modifier adds padding around the whole content. (12) Closes body. (13) Closes the struct.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import SwiftUI\n\nstruct ContentView: View {\n    @State private var count = 0\n\n    var body: some View {\n        VStack(spacing: 16) {\n            Text("مرحبًا! نقرت \\(count) مرة")\n            Button("انقرني") { count += 1 }\n        }\n        .padding()\n    }\n}',
          explanation: {
            ar: "شاشة بعدّاد: الحالة تقود الواجهة، والنقر يغيّر الحالة فتتحدث الشاشة وحدها.",
            en: "A counter screen: state drives the interface, and tapping changes state so the screen updates itself.",
          },
          expectedOutput:
            "تظهر شاشة فيها نص «مرحبًا! نقرت 0 مرة» وزر «انقرني» أسفله؛ كل نقرة تزيد الرقم في النص فورًا.",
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
          ar: "بنية المشروع ونقطة الدخول (Project Structure and Entry Point)",
          en: "Project structure and entry point",
        },
        paragraphs: {
          ar: [
            "ملف التطبيق يحمل @main: علامة تقول للنظام «ابدأ من هنا». داخله خاصية body تعيد مشهدًا (Scene) من نوع WindowGroup يحتوي العرض الجذري ContentView. على iPhone نافذة واحدة عادة؛ على iPad وMac قد تتعدد النوافذ، والمشهد هو وحدة العرض التي يديرها النظام.",
            "إعدادات المشروع المهمة الآن ثلاثة: هدف النشر (Deployment Target) وهو أقدم إصدار iOS تدعمه، ومعرّف الحزمة (Bundle Identifier) وهو اسم فريد بصيغة نطاق معكوس مثل com.example.app، والفريق (Team) لحساب التوقيع. اختيار هدف نشر أحدث يعطيك واجهات أحدث ويقصي أجهزة أقدم؛ قرار يوازن الجمهور والميزات.",
          ],
          en: [
            "The app file carries @main: a marker telling the system 'start here'. Its body returns a Scene, a WindowGroup containing the root ContentView. On iPhone there is usually one window; on iPad and Mac there may be several, and the scene is the display unit the system manages.",
            "Three project settings matter now: the Deployment Target, the oldest iOS version you support; the Bundle Identifier, a unique reverse-domain name such as com.example.app; and the Team for signing. A newer deployment target gives newer APIs and excludes older devices—a decision balancing audience and features.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "import SwiftUI\n\n@main\nstruct SanadApp: App {\n    var body: some Scene {\n        WindowGroup {\n            ContentView()\n        }\n    }\n}",
          explanation: {
            ar: "نقطة الدخول: @main ثم مشهد WindowGroup ثم العرض الجذري.",
            en: "The entry point: @main, then a WindowGroup scene, then the root view.",
          },
          expectedOutput:
            "يقلع التطبيق ويعرض ContentView شاشة أولى داخل نافذة النظام.",
        },
        table: {
          title: {
            ar: "قرار: أصلي بـSwiftUI أم عابر للمنصات؟ (Native vs Cross-Platform)",
            en: "Decision: native SwiftUI or cross-platform?",
          },
          headers: {
            ar: ["الخيار", "يناسب عندما", "الثمن"],
            en: ["Option", "Fits when", "The cost"],
          },
          rows: [
            {
              cellsAr: [
                "SwiftUI أصلي",
                "منتج iOS أولًا، أحدث واجهات النظام، تجربة منصة كاملة",
                "كود منفصل عن Android وفريق أو وقت إضافي",
              ],
              cellsEn: [
                "Native SwiftUI",
                "iOS-first product, newest system APIs, full platform feel",
                "Separate code from Android, extra team or time",
              ],
            },
            {
              cellsAr: [
                "Flutter",
                "قاعدة كود واحدة للمنصتين وسرعة إطلاق",
                "واجهات نظام جديدة تتأخر، وحجم تطبيق أكبر",
              ],
              cellsEn: [
                "Flutter",
                "One codebase for both platforms, fast launch",
                "New system APIs arrive later, larger app size",
              ],
            },
            {
              cellsAr: [
                "React Native",
                "فريق ويب React موجود ومنتج محتوى غالبًا",
                "طبقة جسر وتعقيد وحدات أصلية عند الحاجة العميقة",
              ],
              cellsEn: [
                "React Native",
                "An existing React web team, content-heavy product",
                "A bridge layer and native-module complexity for deep needs",
              ],
            },
            {
              cellsAr: [
                "ويب/PWA",
                "محتوى وقراءة بلا متجر ولا أذونات جهاز",
                "لا حضور متجر ولا إشعارات وتكامل نظام كامل",
              ],
              cellsEn: [
                "Web/PWA",
                "Content and reading without store or device permissions",
                "No store presence, limited notifications and system integration",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: هدف النشر قرار جمهور (Deployment Target)",
            en: "Note: the deployment target is an audience decision",
          },
          body: {
            ar: "كل إصدار أقدم تدعمه يوسع الجمهور ويقيد الواجهات المتاحة؛ راجع توزيع إصدارات iOS قبل الاختيار لا بعده.",
            en: "Every older version you support widens the audience and restricts available APIs; check iOS version distribution before choosing, not after.",
          },
        },
      },
      {
        title: {
          ar: "المعاينة والمحاكي والجهاز: حلقة التطوير (Preview, Simulator, Device)",
          en: "Preview, Simulator, device: the development loop",
        },
        paragraphs: {
          ar: [
            "حلقة العمل اليومية: عدّل في المعاينة لترى العرض فورًا بحالات متعددة (فاتح/داكن، عربي/إنجليزي، خط كبير)، ثم شغّل على المحاكي لاختبار التنقل ودورة الحياة، ثم على جهاز حقيقي للأداء والكاميرا والأذونات. ماكرو #Preview في نهاية الملف يعرّف ما تعرضه المعاينة، ويمكن تعدد المعاينات لعرض واحد بحالات مختلفة.",
            "عندما يتعطل شيء اقرأ أول رسالة خطأ لا آخرها: أخطاء SwiftUI المتسلسلة تبدأ من سطر واحد غالبًا. وحدة التحكم (Console) تعرض print ورسائل النظام، ونقاط التوقف (Breakpoints) توقف التنفيذ لفحص القيم. مهارة قراءة الخطأ أثمن من حفظ الواجهات.",
          ],
          en: [
            "The daily loop: edit in Preview to see the view instantly in several states (light/dark, Arabic/English, large text), run on the Simulator for navigation and lifecycle, then on a real device for performance, camera, and permissions. The #Preview macro at the file's end defines what the preview shows, and one view can have several previews in different states.",
            "When something breaks, read the first error, not the last: cascading SwiftUI errors usually start from one line. The Console shows print output and system messages, and breakpoints pause execution to inspect values. Reading errors is a more valuable skill than memorizing APIs.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            '#Preview("عداد عربي") {\n    ContentView()\n        .environment(\\.locale, Locale(identifier: "ar"))\n}\n\n#Preview("Dark") {\n    ContentView()\n        .preferredColorScheme(.dark)\n}',
          explanation: {
            ar: "معاينات متعددة تكشف مشاكل الاتجاه واللون قبل التشغيل الكامل.",
            en: "Multiple previews expose direction and color issues before a full run.",
          },
          expectedOutput:
            "تظهر معاينتان للعرض نفسه: واحدة بالعربية وواحدة بالوضع الداكن.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عاين بالعربية من اليوم الأول (Preview in Arabic Early)",
            en: "Tip: preview in Arabic from day one",
          },
          body: {
            ar: "الاتجاه من اليمين لليسار والخطوط العربية تكشفان مشاكل التخطيط مبكرًا؛ إصلاحها في المعاينة أرخص من إصلاحها بعد النشر.",
            en: "Right-to-left direction and Arabic fonts expose layout problems early; fixing them in preview is cheaper than after release.",
          },
        },
      },
      {
        "title": {
          "ar": "الخلاصة السريعة وورقة المراجعة قبل الامتحان",
          "en": "Quick review and cheat sheet before the exam"
        },
        "paragraphs": {
          "ar": [
            "خمس جمل تلخص الدرس: Swift لغة آبل الآمنة سريعة الأداء. SwiftUI يصف الواجهة إعلانيًا: تقول ما تريد لا كيف يُرسم. كل شاشة View وبداخلها body يصف المحتوى. VStack يرتّب عموديًا وHStack أفقيًا وZStack فوق بعضه. والمعاينة الحية في Xcode تريك النتيجة أثناء الكتابة فتتعلم بالتجربة الفورية."
          ],
          "en": [
            "Five sentences summarize the lesson: Swift is Apple's safe, fast language. SwiftUI describes interfaces declaratively: you say what you want, not how to draw it. Every screen is a View whose body describes the content. VStack stacks vertically, HStack horizontally, and ZStack layers elements. Xcode's live preview shows the result as you type, so you learn by instant experiment."
          ]
        },
        "table": {
          "title": {
            "ar": "ورقة مراجعة: مفاهيم الدرس الأول",
            "en": "Cheat sheet: first-lesson concepts"
          },
          "headers": {
            "ar": [
              "المفهوم",
              "معناه بجملة واحدة"
            ],
            "en": [
              "Concept",
              "Meaning in one sentence"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "View",
                "قطعة شاشة تصف ما يراه المستخدم"
              ],
              "cellsEn": [
                "View",
                "A piece of screen describing what the user sees"
              ]
            },
            {
              "cellsAr": [
                "body",
                "وصف محتوى الشاشة الذي يعيد رسمه النظام عند تغيّر الحالة"
              ],
              "cellsEn": [
                "body",
                "The content description the system redraws when state changes"
              ]
            },
            {
              "cellsAr": [
                "VStack / HStack",
                "ترتيب العناصر عموديًا / أفقيًا"
              ],
              "cellsEn": [
                "VStack / HStack",
                "Stacking elements vertically / horizontally"
              ]
            },
            {
              "cellsAr": [
                "@State",
                "قيمة تملكها الشاشة وتغيّرها يعيد رسمها"
              ],
              "cellsEn": [
                "@State",
                "A value the screen owns; changing it redraws the screen"
              ]
            },
            {
              "cellsAr": [
                "المعاينة الحية (Preview)",
                "نتيجة الشاشة داخل Xcode أثناء الكتابة"
              ],
              "cellsEn": [
                "Live preview",
                "The screen's result inside Xcode as you type"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل ملفات مولّدة بلا فهم (Editing Generated Files Blindly)",
          en: "Mistake: editing generated files blindly",
        },
        body: {
          ar: "إعدادات المشروع وملف Info.plist مولّدة ومدارة من Xcode؛ عدّلها من واجهة الإعدادات لا بتحرير خام يكسر البناء.",
          en: "Project settings and Info.plist are generated and managed by Xcode; edit them through the settings UI, not raw edits that break the build.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على المحاكي وحده (Simulator Only)",
          en: "Mistake: relying on the Simulator alone",
        },
        body: {
          ar: "المحاكي أسرع من أغلب الأجهزة ولا يحاكي الكاميرا والحرارة والبطارية؛ اختبر على جهاز حقيقي قبل أي إصدار.",
          en: "The Simulator is faster than most devices and does not emulate camera, heat, or battery; test on a real device before any release.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة بأوامر متسلسلة (Imperative UI Thinking)",
          en: "Mistake: imperative UI thinking",
        },
        body: {
          ar: "من يبحث عن «غيّر نص الزر» في SwiftUI يصارع الإطار؛ غيّر الحالة ودع الوصف يعيد رسم الواجهة.",
          en: "Looking for 'change the button text' in SwiftUI fights the framework; change the state and let the description redraw the interface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّاد بحدّين",
          en: "Exercise: a bounded counter",
        },
        prompt: {
          ar: "وسّع مثال الدرس: زر زيادة وزر إنقاص وزر تصفير، والعداد لا ينزل تحت الصفر ولا يتجاوز 10، مع تعطيل الزر عند الحد.",
          en: "Extend the lesson example: increment, decrement, and reset buttons; the counter never goes below 0 or above 10, with buttons disabled at the limits.",
        },
        requirements: {
          ar: [
            "استخدم @State واحدة للعداد.",
            "عطّل زر الزيادة عند 10 والإنقاص عند 0 بـdisabled.",
          ],
          en: [
            "Use one @State for the counter.",
            "Disable increment at 10 and decrement at 0 with disabled.",
          ],
        },
        hint: {
          ar: "المعدِّل disabled يأخذ شرطًا منطقيًا ويعطّل العنصر بصريًا وتفاعليًا.",
          en: "The disabled modifier takes a Boolean and disables the element visually and interactively.",
        },
        solution: {
          language: "swift",
          code: 'struct ContentView: View {\n    @State private var count = 0\n    var body: some View {\n        VStack(spacing: 16) {\n            Text("\\(count)").font(.largeTitle)\n            HStack {\n                Button("-") { count -= 1 }.disabled(count == 0)\n                Button("تصفير") { count = 0 }\n                Button("+") { count += 1 }.disabled(count == 10)\n            }\n        }\n    }\n}',
          explanation: {
            ar: "الحالة واحدة والحدود شروط على الأزرار، فلا يمكن تجاوزها من أي مسار.",
            en: "One state and limits as button conditions, so no path can exceed them.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة تعريف",
          en: "Exercise: a profile card",
        },
        prompt: {
          ar: "ابنِ بطاقة فيها رمز SF Symbol واسم ووصف قصير داخل VStack بحشوة وخلفية مستديرة الزوايا، وعاينها بالعربية والداكن.",
          en: "Build a card with an SF Symbol, a name, and a short description in a padded VStack with a rounded background, previewed in Arabic and dark mode.",
        },
        requirements: {
          ar: [
            "استخدم Image(systemName:) لرمز النظام.",
            "أضف معاينتين: عربية وداكنة.",
          ],
          en: [
            "Use Image(systemName:) for a system symbol.",
            "Add two previews: Arabic and dark.",
          ],
        },
        hint: {
          ar: "المعدِّلات تطبق بالترتيب: الحشوة قبل الخلفية غير الحشوة بعدها.",
          en: "Modifiers apply in order: padding before background differs from padding after it.",
        },
        solution: {
          language: "swift",
          code: 'struct ProfileCard: View {\n    var body: some View {\n        VStack(spacing: 8) {\n            Image(systemName: "person.crop.circle.fill")\n                .font(.system(size: 48))\n            Text("سارة").font(.headline)\n            Text("مطورة iOS").foregroundStyle(.secondary)\n        }\n        .padding()\n        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 16))\n    }\n}',
          explanation: {
            ar: "بطاقة بسيطة بمعدِّلات مرتبة: محتوى ثم حشوة ثم خلفية مستديرة.",
            en: "A simple card with ordered modifiers: content, then padding, then rounded background.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SwiftUI تصريحي: الواجهة وصف دالة في الحالة، وتغيّر الحالة يعيد الرسم.",
      "@main نقطة الدخول، والمشهد WindowGroup يحتوي العرض الجذري.",
      "كل عرض يلتزم View ويصف نفسه في body بمعدِّلات مرتبة.",
      "المعاينة أسرع حلقة تطوير، والمحاكي للتنقل، والجهاز الحقيقي قبل النشر.",
      "هدف النشر ومعرّف الحزمة قراران مبكران يؤثران في الجمهور والنشر.",
    ],
    takeawaysEn: [
      "SwiftUI is declarative: the interface describes a function of state, and state changes redraw it.",
      "@main is the entry point; the WindowGroup scene holds the root view.",
      "Every view conforms to View and describes itself in body with ordered modifiers.",
      "Preview is the fastest loop, the Simulator covers navigation, and a real device precedes release.",
      "Deployment target and bundle identifier are early decisions affecting audience and release.",
    ],
    glossary: [
      {
        term: "تصريحي (Declarative)",
        definition: {
          ar: "وصف النتيجة المطلوبة بدل خطوات تنفيذها.",
          en: "Describing the desired result instead of the steps to build it.",
        },
      },
      {
        term: "المحاكي (Simulator)",
        definition: {
          ar: "برنامج على Mac يشغّل التطبيق كأنه جهاز iOS.",
          en: "A Mac program running the app as if on an iOS device.",
        },
      },
      {
        term: "المشهد (Scene)",
        definition: {
          ar: "وحدة عرض يديرها النظام كالنافذة.",
          en: "A display unit the system manages, such as a window.",
        },
      },
      {
        term: "المعدِّل (Modifier)",
        definition: {
          ar: "دالة تعدّل عرضًا وتعيد عرضًا جديدًا.",
          en: "A function that transforms a view and returns a new view.",
        },
      },
      {
        term: "هدف النشر (Deployment Target)",
        definition: {
          ar: "أقدم إصدار نظام يدعمه التطبيق.",
          en: "The oldest OS version the app supports.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import SwiftUI\n\nstruct ContentView: View {\n    @State private var count = 0\n\n    var body: some View {\n        VStack(spacing: 16) {\n            Text("مرحبًا! نقرت \\(count) مرة")\n            Button("انقرني") { count += 1 }\n        }\n        .padding()\n    }\n}',
    quiz: [
      {
        questionAr: "زر يزيد @State count لكن النص لا يتحدث. ما السبب الأرجح؟",
        questionEn:
          "A button increments @State count but the text never updates. Most likely cause?",
        optionsAr: [
          "النص لا يقرأ count أصلًا أو العداد متغير عادي لا حالة",
          "المحاكي يحتاج إعادة تشغيل كل نقرة",
          "SwiftUI لا يحدّث النصوص",
          "الزر يحتاج إذنًا خاصًا",
        ],
        optionsEn: [
          "The text never reads count, or the counter is a plain variable, not state",
          "The Simulator must restart per tap",
          "SwiftUI does not update text",
          "Buttons need a special permission",
        ],
        answer: 0,
        explanationAr:
          "الواجهة تتحدث عندما تقرأ حالة تتغير؛ متغير عادي لا يطلق إعادة رسم.",
        explanationEn:
          "The interface updates when it reads changing state; a plain variable triggers no redraw.",
      },
      {
        questionAr:
          "فريق منتجه iOS فقط ويحتاج أحدث واجهات النظام فور صدورها. الخيار الأنسب؟",
        questionEn:
          "A team's product is iOS-only and needs the newest system APIs on day one. Best fit?",
        optionsAr: ["Flutter", "SwiftUI أصلي", "موقع ويب", "React Native"],
        optionsEn: ["Flutter", "Native SwiftUI", "A website", "React Native"],
        answer: 1,
        explanationAr:
          "الأصلي يصل إلى واجهات النظام الجديدة فورًا دون انتظار طبقة وسيطة.",
        explanationEn:
          "Native reaches new system APIs immediately without waiting for an intermediary layer.",
      },
      {
        questionAr: "ما دور @main في ملف التطبيق؟",
        questionEn: "What is @main's role in the app file?",
        optionsAr: [
          "يخفي التطبيق عن المتجر",
          "يزيد سرعة الرسم",
          "يحدد نقطة دخول التطبيق التي يبدأ منها النظام",
          "يعرّف أيقونة التطبيق",
        ],
        optionsEn: [
          "It hides the app from the store",
          "It speeds up drawing",
          "It marks the app entry point where the system starts",
          "It defines the app icon",
        ],
        answer: 2,
        explanationAr: "@main علامة نقطة الدخول، وbody بعده يعيد المشهد الأول.",
        explanationEn:
          "@main marks the entry point; the body after it returns the first scene.",
      },
      {
        questionAr:
          "معاينة عربية أظهرت نصًا مقصوصًا بينما الإنجليزية سليمة. الدرس المستفاد؟",
        questionEn:
          "An Arabic preview showed clipped text while English was fine. The lesson?",
        optionsAr: [
          "العربية غير مدعومة في SwiftUI",
          "المحاكي لا يعرض العربية",
          "يجب حذف المعاينة العربية",
          "المعاينة متعددة اللغات والاتجاهات من اليوم الأول تكشف مشاكل التخطيط مبكرًا",
        ],
        optionsEn: [
          "Arabic is unsupported in SwiftUI",
          "The Simulator cannot show Arabic",
          "The Arabic preview should be deleted",
          "Multi-language, multi-direction previews from day one expose layout problems early",
        ],
        answer: 3,
        explanationAr: "مشاكل RTL والخطوط تظهر مبكرًا في المعاينة فتصلح رخيصًا.",
        explanationEn:
          "RTL and font problems surface early in preview, where fixes are cheap.",
      },
    ],
  },
  {
    slug: "swift-variables-types-optionals",
    titleAr:
      "متغيرات Swift وأنواعها والاختياري (Optionals): أمان الأنواع من أول سطر (Variables, Types & Optionals)",
    titleEn:
      "Swift variables, types, and optionals: type safety from the first line",
    summaryAr:
      "لغة Swift قبل الواجهات: الثوابت let والمتغيرات var واستنتاج الأنواع (Type Inference)، والأنواع الأساسية Int وDouble وBool وString واستيفاء النصوص، ثم الفكرة الأهم في اللغة: الاختياري (Optional) وقيمة nil وفكّ التغليف الآمن (Optional Binding) بـif let وguard let، حتى تختفي فئة كاملة من الانهيارات قبل أن تولد.",
    summaryEn:
      "The Swift language before interfaces: let constants, var variables, and type inference; the core types Int, Double, Bool, and String with string interpolation; then the language's most important idea—the Optional, nil, and safe unwrapping with if let and guard let—so a whole class of crashes never exists.",
    duration: "90 دقيقة",
    source:
      "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics",
    prerequisitesAr: [
      "الدرس السابق: أول تطبيق ومعاينة تعمل؛ نكتب Swift هنا في ملعب (Playground) أو داخل عرض.",
      "لا خبرة Swift مفترضة؛ نفترض فقط مفاهيم متغير وشرط من أي لغة سابقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: a first app and working preview; here we write Swift in a Playground or inside a view.",
      "No Swift assumed; only the ideas of variable and condition from any prior language.",
    ],
    objectivesAr: [
      "التمييز بين let وvar واختيار الثابت افتراضيًا.",
      "قراءة استنتاج الأنواع وكتابة تعليق نوع صريح عند الحاجة.",
      "استخدام Int وDouble وBool وString واستيفاء النصوص بأمان.",
      "شرح الاختياري ونيل ولماذا يمنع المترجم استخدامه بلا فحص.",
      "فك التغليف بـif let وguard let وقيمة افتراضية ?? وتجنب الفك القسري !.",
    ],
    objectivesEn: [
      "Distinguish let from var and default to constants.",
      "Read type inference and write explicit type annotations when needed.",
      "Use Int, Double, Bool, and String and string interpolation safely.",
      "Explain optionals and nil and why the compiler blocks unchecked use.",
      "Unwrap with if let, guard let, and the ?? default, avoiding force unwrap !.",
    ],
    explanationAr: [
      "Swift لغة آمنة الأنواع (Type-Safe): كل قيمة لها نوع يعرفه المترجم وقت الترجمة، فجمع نص مع عدد خطأ ترجمة لا انهيار وقت تشغيل. استنتاج الأنواع (Type Inference) يجعل الكود قصيرًا: let age = 30 عدد صحيح دون كتابة النوع، لكن النوع موجود وصارم رغم غيابه عن النص. التعليق الصريح let price: Double = 9 يكتب عند قصد تغيير النوع المستنتج.",
      "الثابت let لا يتغير بعد إسناده، والمتغير var يتغير. القاعدة المهنية: ابدأ بـlet دائمًا ولا تنتقل إلى var إلا عند حاجة مثبتة للتغيير؛ ثوابت أكثر تعني حالات أقل يفكر فيها القارئ والمترجم، وأخطاء إسناد عرضي تتحول إلى أخطاء ترجمة. داخل SwiftUI الحالة المتغيرة لها أدواتها الخاصة، أما القيم العادية فثوابت غالبًا.",
      "الاختياري (Optional) نوع يقول: قيمة من نوع ما أو لا شيء nil. اسم مستخدم قد يغيب، وصورة قد لا توجد، وبحث قد لا يجد نتيجة؛ بدل قيم سحرية كسلسلة فارغة أو ‎-1‎ يعلن النوع نفسه إمكان الغياب. المترجم يمنع استخدام الاختياري كقيمة عادية حتى تفك تغليفه، فيتحول انهيار «مرجع فارغ» الشهير إلى خطأ ترجمة تراه قبل النشر.",
      "فك التغليف الآمن ثلاث أدوات: if let يفتح فرعًا عند وجود قيمة، وguard let يخرج مبكرًا عند غيابها ويبقي القيمة لبقية الدالة، وعامل ?? يعطي قيمة افتراضية. الفك القسري ! يقول «أنا متأكد» وينهار إن أخطأت؛ مكانه نادر ومبرر بتعليق، لا عادة يومية.",
    ],
    explanationEn: [
      "Swift is type-safe: every value has a type the compiler knows at compile time, so adding text to a number is a compile error, not a runtime crash. Type inference keeps code short—let age = 30 is an Int without writing the type—but the type exists and is strict despite being unwritten. An explicit annotation, let price: Double = 9, is written when you intend to change the inferred type.",
      "A let constant never changes after assignment; a var variable does. The professional rule: start with let always, moving to var only on proven need to mutate; more constants mean fewer states for reader and compiler to consider, and accidental assignment becomes a compile error. Inside SwiftUI, changing state has its own tools; ordinary values are usually constants.",
      "An Optional is a type saying: a value of some type, or nothing—nil. A username may be absent, an image may not exist, a search may find nothing; instead of magic values like an empty string or -1, the type itself declares possible absence. The compiler blocks using an optional as a plain value until you unwrap it, turning the famous null-reference crash into a compile error you see before release.",
      "Safe unwrapping has three tools: if let opens a branch when a value exists, guard let exits early when it does not and keeps the value for the rest of the function, and ?? supplies a default. Force unwrap ! says 'I am sure' and crashes if you are wrong; its place is rare and justified by a comment, not a daily habit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بطاقة مستخدم صغيرة: ثابت ومتغير ونص مستوفى واختياري يفك بأمان.",
            "شرح سطرًا سطرًا: (1) ثابت name نص مستنتج النوع String لا يتغير لاحقًا. (2) متغير points عدد صحيح يبدأ بأربعين. (3) يزيد points بعشرة؛ += اختصار points = points + 10. (4) اختياري نصي nickname قيمته nil أي لا لقب؛ علامة الاستفهام بعد النوع تعني اختياريًا. (5) يطبع نصًا مستوفى: \\(name) و\\(points) يزرعان القيمتين داخل النص. (6) عامل ?? يعطي «بلا لقب» عند غياب اللقب، فلا انهيار ولا نص فارغ غامض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A small user card: a constant, a variable, interpolated text, and an optional unwrapped safely.",
            "Line by line: (1) A constant name, inferred as String, never changing later. (2) A variable points, an Int starting at forty. (3) Adds ten to points; += abbreviates points = points + 10. (4) An optional String nickname holding nil—no nickname; the question mark after the type means optional. (5) Prints interpolated text: \\(name) and \\(points) embed both values. (6) The ?? operator supplies 'without a title' (no nickname) when absent—no crash, no ambiguous empty text.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'let name = "سارة"\nvar points = 40\npoints += 10\nlet nickname: String? = nil\nprint("\\(name) عندها \\(points) نقطة")\nprint("اللقب: \\(nickname ?? "بلا لقب")")',
          explanation: {
            ar: "ثوابت ومتغيرات واختياري بقيمة افتراضية في ستة أسطر.",
            en: "Constants, a variable, and an optional with a default in six lines.",
          },
          expectedOutput: "سارة عندها 50 نقطة\nاللقب: بلا لقب",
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
          ar: "الأنواع الأساسية والتحويل الصريح (Core Types and Explicit Conversion)",
          en: "Core types and explicit conversion",
        },
        paragraphs: {
          ar: [
            "Int للأعداد الصحيحة وDouble للعشرية وBool للمنطقي وString للنص. Swift لا يحوّل بينها ضمنيًا: جمع Int وDouble يحتاج تحويلًا صريحًا Double(count) أو Int(price)، وهذا مقصود حتى لا تضيع كسور أو دقة بصمت. قسمة عددين صحيحين تعطي عددًا صحيحًا: 7 / 2 تساوي 3، وإن أردت 3.5 حوّل أولًا.",
            "النصوص في Swift غنية: خصائص مثل count وisEmpty، وطرق مثل uppercased() وcontains، واستيفاء بأي تعبير. المقارنة == للقيم، وعوامل المنطق && و|| و! للشروط. تسمية المتغيرات بأسماء واضحة camelCase جزء من الكود المقروء لا زخرفة.",
          ],
          en: [
            "Int for whole numbers, Double for decimals, Bool for logic, String for text. Swift never converts implicitly: adding Int and Double needs explicit Double(count) or Int(price), deliberately, so fractions or precision never vanish silently. Integer division yields an integer: 7 / 2 is 3; convert first if you want 3.5.",
            "Swift strings are rich: properties like count and isEmpty, methods like uppercased() and contains, and interpolation of any expression. == compares values; &&, ||, and ! combine conditions. Clear camelCase names are part of readable code, not decoration.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'let items = 7\nlet groups = 2\nlet each = Double(items) / Double(groups)\nprint(each)\nlet title = "  سند  "\nprint(title.trimmingCharacters(in: .whitespaces).count)',
          explanation: {
            ar: "تحويل صريح قبل القسمة العشرية، وتشذيب نص قبل عدّ حروفه.",
            en: "Explicit conversion before decimal division, and trimming text before counting characters.",
          },
          expectedOutput: "3.5\n3",
        },
        table: {
          title: {
            ar: "قرار: كيف أفك هذا الاختياري؟ (How to Unwrap)",
            en: "Decision: how do I unwrap this optional?",
          },
          headers: {
            ar: ["الأداة", "تناسب عندما", "مثال"],
            en: ["Tool", "Fits when", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "if let",
                "فرعان مختلفان لوجود القيمة وغيابها",
                "عرض لقب أو إخفاء سطره",
              ],
              cellsEn: [
                "if let",
                "Two different branches for present vs absent",
                "Show a nickname or hide its row",
              ],
            },
            {
              cellsAr: [
                "guard let",
                "غياب القيمة يعني خروجًا مبكرًا من الدالة",
                "تحقق مدخلات في أول الدالة",
              ],
              cellsEn: [
                "guard let",
                "Absence means exiting the function early",
                "Input validation at a function's start",
              ],
            },
            {
              cellsAr: [
                "?? افتراضي",
                "قيمة بديلة طبيعية موجودة",
                "اسم ضيف عند غياب الاسم",
              ],
              cellsEn: [
                "?? default",
                "A natural fallback value exists",
                "'Guest' when the name is absent",
              ],
            },
            {
              cellsAr: [
                "! قسري",
                "نادرًا جدًا مع برهان وتعليق",
                "أصل مضمّن تعرف وجوده يقينًا",
              ],
              cellsEn: [
                "! force",
                "Very rarely, with proof and a comment",
                "A bundled asset you know exists",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الفك القسري دين انهيار (Force Unwrap Debt)",
            en: "Warning: force unwrap is crash debt",
          },
          body: {
            ar: "كل ! في الكود وعد بأن القيمة موجودة؛ إن تغير مصدر البيانات انهار التطبيق عند المستخدم لا عندك. اجعلها استثناء موثقًا.",
            en: "Every ! is a promise the value exists; if the data source changes, the app crashes for the user, not for you. Make it a documented exception.",
          },
        },
      },
      {
        title: {
          ar: "guard let والخروج المبكر (Guard and Early Exit)",
          en: "Guard and early exit",
        },
        paragraphs: {
          ar: [
            "guard let يقلب الشرط: إن غابت القيمة اخرج الآن، وإلا تابع بالقيمة المفكوكة لبقية النطاق دون تعشيش. النتيجة كود مسطح يقرأ من الأعلى: تحققات أولًا ثم العمل الحقيقي. هذا النمط سيظهر في كل دالة تستقبل مدخلات اختيارية في بقية الكورس.",
            "تسلسل اختياري (Optional Chaining) بعلامة ?. يصل إلى خاصية داخل اختياري بأمان: user?.name يعطي الاسم أو nil إن غاب المستخدم. وربط متعدد if let a, let b يفك قيمتين بشرط واحد. الأدوات صغيرة لكنها تبني انضباط «الغياب حالة طبيعية تعالج لا مفاجأة تنهار».",
          ],
          en: [
            "guard let inverts the condition: if the value is absent exit now, otherwise continue with the unwrapped value for the rest of the scope without nesting. The result is flat code read top-down: validations first, then the real work. This pattern appears in every function taking optional input for the rest of the course.",
            "Optional chaining with ?. reaches a property inside an optional safely: user?.name yields the name or nil if the user is absent. Multiple binding, if let a, let b, unwraps two values in one condition. Small tools, but they build the discipline that absence is a normal case to handle, not a surprise that crashes.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'func greet(name: String?) -> String {\n    guard let name, !name.isEmpty else {\n        return "مرحبًا بضيفنا"\n    }\n    return "مرحبًا \\(name)"\n}\nprint(greet(name: nil))\nprint(greet(name: "ليلى"))',
          explanation: {
            ar: "guard يخرج مبكرًا عند الغياب أو الفراغ ويبقي الاسم لبقية الدالة.",
            en: "Guard exits early on absence or emptiness and keeps the name for the rest of the function.",
          },
          expectedOutput: "مرحبًا بضيفنا\nمرحبًا ليلى",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الاختياري بصدق (Name Optionals Honestly)",
            en: "Tip: name optionals honestly",
          },
          body: {
            ar: "إن كان الغياب مستحيلًا في مجالك فلا تجعل النوع اختياريًا؛ كل اختياري غير لازم يفرض فكًا في كل استخدام.",
            en: "If absence is impossible in your domain, do not make the type optional; every needless optional forces unwrapping at each use.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: var في كل مكان (var Everywhere)",
          en: "Mistake: var everywhere",
        },
        body: {
          ar: "متغيرات لا تتغير تخفي نية الكود وتسمح بإسناد عرضي؛ ابدأ بـlet وغيّر عند حاجة حقيقية يطلبها المترجم.",
          en: "Variables that never change hide intent and allow accidental assignment; start with let and change when the compiler demands it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قسمة صحيحة تتوقع كسرًا (Integer Division Surprise)",
          en: "Mistake: integer division surprise",
        },
        body: {
          ar: "7 / 2 في Swift تساوي 3 لأن الطرفين صحيحان؛ حوّل إلى Double قبل القسمة إن أردت الكسر.",
          en: "7 / 2 in Swift is 3 because both sides are integers; convert to Double before dividing if you want the fraction.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سلسلة فارغة بدل nil (Empty String Instead of nil)",
          en: "Mistake: empty string instead of nil",
        },
        body: {
          ar: "تمثيل الغياب بنص فارغ يخلط «لا قيمة» بـ«قيمة فارغة مقصودة» ويتسرب إلى الواجهة؛ الاختياري يقول الحقيقة في النوع.",
          en: "Representing absence as empty text confuses 'no value' with 'intentionally empty' and leaks into the UI; the optional tells the truth in the type.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حاسبة خصم آمنة",
          en: "Exercise: a safe discount calculator",
        },
        prompt: {
          ar: "اكتب دالة تأخذ سعرًا اختياريًا ونسبة خصم وتعيد السعر بعد الخصم أو صفرًا عند غياب السعر، دون أي فك قسري.",
          en: "Write a function taking an optional price and a discount percent, returning the discounted price or zero when the price is absent, with no force unwrap.",
        },
        requirements: {
          ar: [
            "استخدم guard let للخروج المبكر.",
            "السعر Double والنسبة Double.",
          ],
          en: [
            "Use guard let for early exit.",
            "Price and percent are Double.",
          ],
        },
        hint: {
          ar: "الخصم = السعر × (1 - النسبة/100).",
          en: "Discounted = price × (1 - percent/100).",
        },
        solution: {
          language: "swift",
          code: "func discounted(price: Double?, percent: Double) -> Double {\n    guard let price else { return 0 }\n    return price * (1 - percent / 100)\n}\nprint(discounted(price: 200, percent: 25))\nprint(discounted(price: nil, percent: 25))",
          explanation: {
            ar: "guard يعالج الغياب أولًا فيبقى الحساب نظيفًا بلا تعشيش.",
            en: "Guard handles absence first, leaving the calculation clean and unnested.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملخص ملف شخصي",
          en: "Exercise: a profile summary",
        },
        prompt: {
          ar: "من اسم ثابت وعمر متغير ولقب اختياري وبريد اختياري ابنِ سطر ملخص يعرض المتاح ويستبدل الغائب بقيم افتراضية عربية.",
          en: "From a constant name, a variable age, an optional nickname, and an optional email, build a summary line showing what exists and replacing absence with Arabic defaults.",
        },
        requirements: {
          ar: ["استيفاء نصوص مع ?? لكل اختياري.", "لا فك قسري إطلاقًا."],
          en: [
            "String interpolation with ?? for each optional.",
            "No force unwrap at all.",
          ],
        },
        hint: {
          ar: "اجمع السطر في ثابت واحد ثم اطبعه.",
          en: "Assemble the line in one constant, then print it.",
        },
        solution: {
          language: "swift",
          code: 'let name = "عمر"\nvar age = 28\nlet nickname: String? = nil\nlet email: String? = "omar@example.com"\nlet summary = "\\(name) (\\(age)) · \\(nickname ?? "بلا لقب") · \\(email ?? "بلا بريد")"\nprint(summary)',
          explanation: {
            ar: "قيم افتراضية واضحة تجعل الغياب مقروءًا لا فارغًا.",
            en: "Clear defaults make absence readable, not blank.",
          },
        },
      },
    ],
    takeawaysAr: [
      "let افتراضيًا وvar عند حاجة مثبتة للتغيير فقط.",
      "استنتاج الأنواع يختصر الكتابة ولا يلغي صرامة الأنواع.",
      "لا تحويل ضمنيًا بين Int وDouble؛ حوّل صراحة.",
      "الاختياري يعلن إمكان الغياب في النوع نفسه فيمنع انهيار المرجع الفارغ.",
      "if let وguard let و?? أدوات الفك الآمن، و! استثناء موثق نادر.",
    ],
    takeawaysEn: [
      "Default to let; use var only on proven need to mutate.",
      "Type inference shortens writing without relaxing type strictness.",
      "No implicit conversion between Int and Double; convert explicitly.",
      "The optional declares possible absence in the type itself, preventing null crashes.",
      "if let, guard let, and ?? are the safe unwraps; ! is a rare documented exception.",
    ],
    glossary: [
      {
        term: "ثابت (Constant)",
        definition: {
          ar: "قيمة لا تتغير بعد إسنادها بـlet.",
          en: "A value that never changes after let assignment.",
        },
      },
      {
        term: "استنتاج الأنواع (Type Inference)",
        definition: {
          ar: "استنتاج المترجم نوع القيمة من إسنادها.",
          en: "The compiler deducing a value's type from its assignment.",
        },
      },
      {
        term: "الاختياري (Optional)",
        definition: {
          ar: "نوع يحمل قيمة أو nil.",
          en: "A type holding a value or nil.",
        },
      },
      {
        term: "فك التغليف (Unwrapping)",
        definition: {
          ar: "استخراج القيمة من الاختياري بعد فحص وجودها.",
          en: "Extracting the value from an optional after checking presence.",
        },
      },
      {
        term: "استيفاء النصوص (String Interpolation)",
        definition: {
          ar: "زرع قيم داخل نص بـ\\().",
          en: "Embedding values inside text with \\().",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'let name = "سارة"\nvar points = 40\npoints += 10\nlet nickname: String? = nil\nprint("\\(name) عندها \\(points) نقطة")\nprint("اللقب: \\(nickname ?? "بلا لقب")")',
    quiz: [
      {
        questionAr:
          "بحث في قاموس أعاد String? وحاولت عرضه مباشرة فرفض المترجم. لماذا؟",
        questionEn:
          "A dictionary lookup returned String? and the compiler refused to display it directly. Why?",
        optionsAr: [
          "لأن النصوص لا تعرض في SwiftUI",
          "لأن القيمة قد تكون nil ويجب فكها أو إعطاء بديل أولًا",
          "لأن القاموس يحتاج إذنًا",
          "لأن String? نوع غير موجود",
        ],
        optionsEn: [
          "Because strings cannot display in SwiftUI",
          "Because the value may be nil and must be unwrapped or given a fallback first",
          "Because dictionaries need permission",
          "Because String? does not exist",
        ],
        answer: 1,
        explanationAr:
          "الاختياري يجبرك على معالجة الغياب قبل الاستخدام، وهذا مقصده.",
        explanationEn:
          "The optional forces handling absence before use—that is its purpose.",
      },
      {
        questionAr: "متغير لا يتغير أبدًا بعد إسناده. الإعلان الأفضل؟",
        questionEn: "A value never changes after assignment. Best declaration?",
        optionsAr: ["var", "@State", "let", "static var"],
        optionsEn: ["var", "@State", "let", "static var"],
        answer: 2,
        explanationAr: "الثابت يعلن النية ويمنع الإسناد العرضي وقت الترجمة.",
        explanationEn:
          "A constant declares intent and blocks accidental assignment at compile time.",
      },
      {
        questionAr: "نتيجة 7 / 2 في Swift ولماذا؟",
        questionEn: "The result of 7 / 2 in Swift, and why?",
        optionsAr: [
          "3.5 دائمًا",
          "خطأ ترجمة",
          "4 بالتقريب",
          "3 لأن الطرفين Int والقسمة صحيحة",
        ],
        optionsEn: [
          "Always 3.5",
          "A compile error",
          "4 by rounding",
          "3, because both sides are Int and division is integer",
        ],
        answer: 3,
        explanationAr:
          "نوع النتيجة يتبع نوع الطرفين؛ الكسر يحتاج تحويلًا إلى Double أولًا.",
        explanationEn:
          "The result type follows the operands; a fraction needs Double conversion first.",
      },
      {
        questionAr:
          "دالة تتحقق من مدخل اختياري وتخرج فورًا عند غيابه ثم تكمل بالقيمة. الأداة الأنسب؟",
        questionEn:
          "A function validates an optional input, exits immediately if absent, then continues with the value. Best tool?",
        optionsAr: [
          "guard let",
          "الفك القسري !",
          "if متعشش عميق",
          "تجاهل الفحص",
        ],
        optionsEn: [
          "guard let",
          "Force unwrap !",
          "Deeply nested if",
          "Skipping the check",
        ],
        answer: 0,
        explanationAr:
          "guard مصمم للخروج المبكر وإبقاء القيمة لبقية النطاق بلا تعشيش.",
        explanationEn:
          "Guard is designed for early exit, keeping the value for the rest of the scope unnested.",
      },
    ],
  },
  {
    slug: "swift-collections-control-flow",
    titleAr:
      "مجموعات Swift والتحكم في التدفق (Collections & Control Flow): قوائم وقواميس وحلقات آمنة",
    titleEn:
      "Swift collections and control flow: safe lists, dictionaries, and loops",
    summaryAr:
      "المصفوفة (Array) والقاموس (Dictionary) والمجموعة (Set) بأنواع صريحة وعمليات آمنة، والحلقات for-in والنطاقات (Ranges)، والشروط if وswitch الشامل (Exhaustive) بأنماطه، حتى تعالج قوائم حقيقية — مهام ومنتجات ورسائل — دون أخطاء حدود أو حالات منسية.",
    summaryEn:
      "Array, Dictionary, and Set with explicit types and safe operations; for-in loops and ranges; if conditions and the exhaustive switch with patterns—so you handle real lists of tasks, products, and messages without boundary errors or forgotten cases.",
    duration: "90 دقيقة",
    source:
      "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/collectiontypes",
    prerequisitesAr: [
      "الدرس السابق: الأنواع والاختياري وفك التغليف؛ بحث القاموس هنا يعيد اختياريًا.",
      "نكتب في ملعب Swift أو داخل عرض؛ لا واجهات جديدة في هذا الدرس.",
    ],
    prerequisitesEn: [
      "Previous lesson: types, optionals, and unwrapping; dictionary lookup here returns an optional.",
      "We write in a Swift Playground or inside a view; no new interface work in this lesson.",
    ],
    objectivesAr: [
      "إنشاء مصفوفة وقاموس ومجموعة وقراءة عناصرها بأمان.",
      "إضافة عناصر وحذفها وفحص الاحتواء والعدّ.",
      "تكرار العناصر بـfor-in مع النطاقات والمؤشرات عند الحاجة.",
      "كتابة switch شامل يغطي كل الحالات دون default يخفي النسيان.",
      "اختيار المجموعة المناسبة: ترتيب أو بحث بمفتاح أو تفرّد.",
    ],
    objectivesEn: [
      "Create an array, dictionary, and set and read their elements safely.",
      "Append, remove, check containment, and count elements.",
      "Iterate with for-in, ranges, and indices when needed.",
      "Write an exhaustive switch covering every case without a hiding default.",
      "Choose the right collection: order, key lookup, or uniqueness.",
    ],
    explanationAr: [
      "المصفوفة (Array) قائمة مرتبة بعناصر من نوع واحد: [String] أسماء، و[Int] درجات. الوصول بمؤشر خارج الحدود ينهار وقت التشغيل، لذا الفحص count أو استخدام first وlast الاختياريين أأمن من مؤشرات مفترضة. عملياتها اليومية: append للإضافة، وcontains للفحص، وsorted للفرز دون تغيير الأصل، وmap وfilter لتحويل وتصفية سنعمقها في درس الدوال.",
      "القاموس (Dictionary) خريطة مفتاح إلى قيمة: [String: Int] أسعار بمعرّفات. البحث بمفتاح يعيد اختياريًا لأن المفتاح قد يغيب، وهذا الاختياري حماية لا إزعاج. القاموس لا يضمن ترتيبًا؛ إن احتجت عرضًا مرتبًا افرز المفاتيح أو خزّن مصفوفة نماذج. المجموعة (Set) عناصر فريدة بلا ترتيب، مثالية لمعرّفات مختارة أو وسوم، وعملياتها الاتحاد والتقاطع والفرق.",
      "حلقة for-in تمر على العناصر مباشرة دون مؤشرات: for name in names. النطاق 1...5 شامل الطرفين و1..<5 يستبعد الأخير، وenumerated() يعطي المؤشر والعنصر معًا عند الحاجة. while تتكرر بشرط، وrepeat-while تنفذ مرة على الأقل؛ أغلب عمل القوائم for-in لأنها تلغي أخطاء الحدود من الأساس.",
      "switch في Swift شامل (Exhaustive): يجب تغطية كل الحالات أو default، ولا يسقط من حالة لأخرى كما في لغات قديمة. يقارن قيمًا ونطاقات وأنماطًا متعددة بفواصل، وwhere تضيف شرطًا. مع التعدادات لاحقًا يصبح switch دون default حارسًا: إضافة حالة جديدة تجعل المترجم يطالبك بمعالجتها في كل موضع.",
    ],
    explanationEn: [
      "An Array is an ordered list of one element type: [String] names, [Int] scores. Indexing out of bounds crashes at runtime, so checking count or using the optional first and last is safer than assumed indices. Daily operations: append to add, contains to check, sorted to sort without mutating the original, and map and filter to transform and select, deepened in the functions lesson.",
      "A Dictionary maps keys to values: [String: Int] prices by identifier. Lookup returns an optional because the key may be absent—that optional is protection, not annoyance. Dictionaries guarantee no order; for ordered display sort the keys or store an array of models. A Set holds unique unordered elements, ideal for selected identifiers or tags, with union, intersection, and difference operations.",
      "The for-in loop walks elements directly without indices: for name in names. The range 1...5 includes both ends, 1..<5 excludes the last, and enumerated() yields index and element together when needed. while repeats on a condition and repeat-while runs at least once; most list work is for-in because it eliminates boundary errors by construction.",
      "Swift's switch is exhaustive: every case must be covered or a default provided, and it never falls through to the next case as in older languages. It matches values, ranges, and multiple patterns separated by commas, with where adding a condition. With enums later, a switch without default becomes a guard: adding a new case makes the compiler demand handling everywhere.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة مهام صغيرة: مصفوفة وحلقة وعدّاد منجز.",
            "شرح سطرًا سطرًا: (1) مصفوفة نصوص tasks مستنتجة النوع [String] بثلاث مهام؛ var لأنها ستتغير. (2) append تضيف مهمة رابعة في النهاية. (3) حلقة for-in تمر على كل مهمة وتسميها task داخل جسم الحلقة. (4) يطبع كل مهمة مسبوقة بشرطة باستخدام الاستيفاء. (5) يغلق جسم الحلقة. (6) count عدد العناصر الحالي، ويطبع المجموع بعد الإضافة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A small task list: an array, a loop, and a done counter.",
            "Line by line: (1) A String array tasks, inferred [String], with three tasks; var because it will change. (2) append adds a fourth task at the end. (3) A for-in loop walks each task, naming it task inside the loop body. (4) Prints each task prefixed with a dash using interpolation. (5) Closes the loop body. (6) count is the current element count; prints the total after appending.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'var tasks = ["قراءة", "تمرين", "مراجعة"]\ntasks.append("نوم مبكر")\nfor task in tasks {\n    print("- \\(task)")\n}\nprint("المجموع: \\(tasks.count)")',
          explanation: {
            ar: "مصفوفة تنمو وحلقة تعرضها وعدّاد يؤكد الحجم.",
            en: "A growing array, a loop displaying it, and a count confirming its size.",
          },
          expectedOutput: "- قراءة\n- تمرين\n- مراجعة\n- نوم مبكر\nالمجموع: 4",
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
          ar: "القاموس والمجموعة (Dictionary and Set)",
          en: "Dictionary and set",
        },
        paragraphs: {
          ar: [
            "القاموس يجيب «ما قيمة هذا المفتاح؟» بسرعة، وبحثه اختياري يعالج بـ?? أو if let. التحديث إسناد لمفتاح موجود، والحذف إسناد nil، وupdateValue يعيد القيمة القديمة إن احتجتها. المجموعة تجيب «هل هذا العنصر موجود؟» وتمنع التكرار تلقائيًا: إدخال عنصر موجود لا يغيّر شيئًا.",
            "اختيار المجموعة قرار تصميم: ترتيب وعرض متسلسل يعني مصفوفة، بحث بمفتاح يعني قاموسًا، تفرّد وفحص عضوية يعني مجموعة. كثير من الأخطاء تبدأ بمصفوفة تستخدم كقاموس بحث خطي أو قاموس يعرض بترتيب مفترض.",
          ],
          en: [
            "A dictionary answers 'what is this key's value?' fast, and its optional lookup is handled with ?? or if let. Updating is assigning to an existing key, deleting is assigning nil, and updateValue returns the old value if needed. A set answers 'is this element present?' and prevents duplicates automatically: inserting an existing element changes nothing.",
            "Choosing a collection is a design decision: order and sequential display mean array, key lookup means dictionary, uniqueness and membership mean set. Many bugs start with an array used as a linear-search dictionary or a dictionary displayed in an assumed order.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'var prices: [String: Int] = ["كتاب": 80, "قلم": 15]\nprices["دفتر"] = 30\nprint(prices["كتاب"] ?? 0)\nprint(prices["حقيبة"] ?? 0)\nvar tags: Set<String> = ["swift", "ios", "swift"]\nprint(tags.count)',
          explanation: {
            ar: "بحث قاموس بقيمة افتراضية، ومجموعة تلغي التكرار تلقائيًا.",
            en: "Dictionary lookup with a default, and a set removing duplicates automatically.",
          },
          expectedOutput: "80\n0\n2",
        },
        table: {
          title: {
            ar: "قرار: أي مجموعة أستخدم؟ (Choosing a Collection)",
            en: "Decision: which collection do I use?",
          },
          headers: {
            ar: ["المجموعة", "تناسب عندما", "احذر"],
            en: ["Collection", "Fits when", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "Array مصفوفة",
                "ترتيب مهم وعرض متسلسل وتكرار مسموح",
                "مؤشر خارج الحدود ينهار",
              ],
              cellsEn: [
                "Array",
                "Order matters, sequential display, duplicates allowed",
                "Out-of-bounds index crashes",
              ],
            },
            {
              cellsAr: [
                "Dictionary قاموس",
                "بحث سريع بمفتاح فريد",
                "لا ترتيب مضمون والبحث اختياري",
              ],
              cellsEn: [
                "Dictionary",
                "Fast lookup by unique key",
                "No guaranteed order; lookup is optional",
              ],
            },
            {
              cellsAr: [
                "Set مجموعة",
                "تفرّد وفحص عضوية وعمليات مجموعات",
                "لا ترتيب ولا مؤشرات",
              ],
              cellsEn: [
                "Set",
                "Uniqueness, membership tests, set algebra",
                "No order and no indices",
              ],
            },
            {
              cellsAr: [
                "مصفوفة نماذج",
                "عناصر غنية بخصائص متعددة تعرض وتفرز",
                "بحث متكرر بالمعرّف قد يحتاج قاموسًا مرافقًا",
              ],
              cellsEn: [
                "Array of models",
                "Rich elements with many properties, displayed and sorted",
                "Repeated lookup by id may need a companion dictionary",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بحث القاموس اختياري دائمًا (Dictionary Lookup Is Optional)",
            en: "Note: dictionary lookup is always optional",
          },
          body: {
            ar: "المفتاح قد يغيب، فالنتيجة اختيارية؛ عالج الغياب بقيمة افتراضية أو فرع واضح لا بفك قسري.",
            en: "The key may be absent, so the result is optional; handle absence with a default or a clear branch, not force unwrap.",
          },
        },
      },
      {
        title: {
          ar: "switch الشامل والأنماط (Exhaustive Switch and Patterns)",
          en: "Exhaustive switch and patterns",
        },
        paragraphs: {
          ar: [
            "switch على درجة يعطي تقديرًا بنطاقات: 90...100 ممتاز وهكذا، وdefault يلتقط ما خارج النطاقات كدرجة سالبة. النطاقات في الحالات تجعل حدود التقدير مقروءة في موضع واحد بدل سلسلة if متعششة يصعب تدقيق حدودها.",
            "حالات متعددة بفواصل تجمع قيمًا تشترك في نتيجة، وwhere تضيف شرطًا على النمط، وربط القيمة case let x يلتقط القيمة لاستخدامها. مع التعدادات في الدرس الخامس يصبح الشمول بلا default إنذار ترجمة عند إضافة حالة، وهو من أقوى أدوات صيانة Swift.",
          ],
          en: [
            "A switch on a score yields a grade by ranges: 90...100 excellent, and so on, with default catching out-of-range values like a negative score. Ranges in cases keep grade boundaries readable in one place instead of a nested if chain whose boundaries are hard to audit.",
            "Multiple cases separated by commas group values sharing a result, where adds a condition to a pattern, and value binding with case let x captures the value for use. With enums in lesson five, exhaustiveness without default becomes a compile-time alarm when a case is added—one of Swift's strongest maintenance tools.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'func grade(score: Int) -> String {\n    switch score {\n    case 90...100: return "ممتاز"\n    case 75..<90: return "جيد جدًا"\n    case 60..<75: return "مقبول"\n    case 0..<60: return "يحتاج مراجعة"\n    default: return "درجة غير صالحة"\n    }\n}\nprint(grade(score: 82))\nprint(grade(score: -5))',
          explanation: {
            ar: "نطاقات switch تجعل حدود التقدير صريحة وdefault يلتقط المستحيل.",
            en: "Switch ranges make grade boundaries explicit and default catches the impossible.",
          },
          expectedOutput: "جيد جدًا\nدرجة غير صالحة",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تجنب default مع التعدادات (Avoid default with Enums)",
            en: "Tip: avoid default with enums",
          },
          body: {
            ar: "default يخفي الحالات الجديدة عند توسع التعداد؛ بدونه يطالبك المترجم بمعالجة كل حالة في كل switch.",
            en: "default hides new cases when an enum grows; without it the compiler demands handling every case in every switch.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤشر مفترض الوجود (Assumed Index)",
          en: "Mistake: assumed index",
        },
        body: {
          ar: "tasks[5] على قائمة أقصر ينهار؛ افحص count أو استخدم first وlast الاختياريين أو مرّ بالعناصر مباشرة.",
          en: "tasks[5] on a shorter list crashes; check count, use optional first/last, or iterate elements directly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب قاموس مفترض (Assumed Dictionary Order)",
          en: "Mistake: assumed dictionary order",
        },
        body: {
          ar: "القاموس لا يعد بترتيب إدخال أو أبجدي؛ افرز المفاتيح صراحة إن كان العرض مرتبًا مطلوبًا.",
          en: "A dictionary promises neither insertion nor alphabetical order; sort keys explicitly if ordered display is required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل مجموعة أثناء تكرارها (Mutating While Iterating)",
          en: "Mistake: mutating while iterating",
        },
        body: {
          ar: "إضافة عناصر لمصفوفة داخل حلقة تمر عليها سلوك ملتبس؛ اجمع التعديلات أو استخدم filter لبناء قائمة جديدة.",
          en: "Appending to an array inside a loop over it is confusing behavior; collect changes or use filter to build a new list.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إحصاء درجات",
          en: "Exercise: score statistics",
        },
        prompt: {
          ar: "من مصفوفة درجات احسب العدد والمجموع والمتوسط وأعلى درجة، دون مؤشرات يدوية.",
          en: "From an array of scores compute count, sum, average, and maximum without manual indices.",
        },
        requirements: {
          ar: [
            "استخدم reduce أو حلقة for-in للمجموع.",
            "الأعلى بـmax() الاختيارية مع بديل.",
          ],
          en: [
            "Use reduce or a for-in loop for the sum.",
            "Maximum via optional max() with a fallback.",
          ],
        },
        hint: {
          ar: "المتوسط يحتاج تحويلًا إلى Double قبل القسمة.",
          en: "The average needs Double conversion before division.",
        },
        solution: {
          language: "swift",
          code: "let scores = [70, 85, 92, 60, 88]\nlet total = scores.reduce(0, +)\nlet average = Double(total) / Double(scores.count)\nprint(scores.count, total, average, scores.max() ?? 0)",
          explanation: {
            ar: "reduce يجمع بلا مؤشرات وmax اختيارية تعالج القائمة الفارغة.",
            en: "reduce sums without indices and optional max handles the empty list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سلة تسوق بقاموس",
          en: "Exercise: a dictionary shopping basket",
        },
        prompt: {
          ar: "قاموس أسعار وقائمة مشتريات: احسب المجموع متجاهلًا صنفًا غير موجود مع طباعة تحذير له.",
          en: "A price dictionary and a shopping list: compute the total, skipping a missing item while printing a warning for it.",
        },
        requirements: {
          ar: [
            "بحث اختياري لكل صنف بـif let.",
            "تحذير واضح للصنف الغائب لا انهيار.",
          ],
          en: [
            "Optional lookup per item with if let.",
            "A clear warning for the missing item, no crash.",
          ],
        },
        hint: {
          ar: "اجمع داخل فرع الوجود واطبع التحذير في else.",
          en: "Add inside the present branch and print the warning in else.",
        },
        solution: {
          language: "swift",
          code: 'let prices = ["خبز": 5, "حليب": 12, "بيض": 20]\nvar total = 0\nfor item in ["خبز", "بيض", "جبن"] {\n    if let price = prices[item] { total += price }\n    else { print("غير موجود: \\(item)") }\n}\nprint("المجموع: \\(total)")',
          explanation: {
            ar: "الغياب يعالج بتحذير ويستمر الحساب لبقية الأصناف.",
            en: "Absence is handled with a warning and the total continues for the rest.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصفوفة للترتيب والقاموس للبحث بمفتاح والمجموعة للتفرّد.",
      "بحث القاموس اختياري دائمًا ويعالج ببديل أو فرع.",
      "for-in تلغي أخطاء المؤشرات في أغلب عمل القوائم.",
      "النطاق ... شامل الطرفين و..< يستبعد الأخير.",
      "switch شامل، وبلا default مع التعدادات يحرس الصيانة.",
    ],
    takeawaysEn: [
      "Array for order, dictionary for key lookup, set for uniqueness.",
      "Dictionary lookup is always optional, handled with a fallback or branch.",
      "for-in eliminates index errors in most list work.",
      "The ... range includes both ends; ..< excludes the last.",
      "Switch is exhaustive, and without default over enums it guards maintenance.",
    ],
    glossary: [
      {
        term: "المصفوفة (Array)",
        definition: {
          ar: "قائمة مرتبة بعناصر من نوع واحد.",
          en: "An ordered list of elements of one type.",
        },
      },
      {
        term: "القاموس (Dictionary)",
        definition: {
          ar: "خريطة من مفتاح فريد إلى قيمة.",
          en: "A map from a unique key to a value.",
        },
      },
      {
        term: "المجموعة (Set)",
        definition: {
          ar: "عناصر فريدة بلا ترتيب.",
          en: "Unique elements with no order.",
        },
      },
      {
        term: "النطاق (Range)",
        definition: {
          ar: "تسلسل قيم بين حدين شامل أو مستبعد الطرف.",
          en: "A sequence of values between bounds, inclusive or exclusive.",
        },
      },
      {
        term: "الشمول (Exhaustiveness)",
        definition: {
          ar: "تغطية switch كل الحالات الممكنة.",
          en: "A switch covering every possible case.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'var tasks = ["قراءة", "تمرين", "مراجعة"]\ntasks.append("نوم مبكر")\nfor task in tasks {\n    print("- \\(task)")\n}\nprint("المجموع: \\(tasks.count)")',
    quiz: [
      {
        questionAr:
          "قائمة مهام تعرض بالترتيب وتسمح بتكرار الاسم. المجموعة الأنسب؟",
        questionEn:
          "A task list displayed in order allowing duplicate names. Best collection?",
        optionsAr: [
          "Dictionary قاموس",
          "Set مجموعة",
          "Array مصفوفة",
          "Int واحد",
        ],
        optionsEn: ["Dictionary", "Set", "Array", "A single Int"],
        answer: 2,
        explanationAr: "الترتيب والتكرار صفتا المصفوفة الأساسيتان.",
        explanationEn: "Order and duplicates are the array's defining traits.",
      },
      {
        questionAr: "أسعار تبحث بمعرّف المنتج مئات المرات. البنية الأنسب؟",
        questionEn:
          "Prices looked up by product identifier hundreds of times. Best structure?",
        optionsAr: [
          "مصفوفة بحث خطي كل مرة",
          "Set أسعار فقط",
          "نص واحد مفصول بفواصل",
          "Dictionary قاموس بمفتاح المعرّف",
        ],
        optionsEn: [
          "An array searched linearly each time",
          "A set of prices only",
          "One comma-separated string",
          "A dictionary keyed by identifier",
        ],
        answer: 3,
        explanationAr:
          "القاموس بحث مباشر بالمفتاح بدل مسح القائمة كاملة كل مرة.",
        explanationEn:
          "A dictionary looks up directly by key instead of scanning the whole list each time.",
      },
      {
        questionAr:
          "أضفت حالة جديدة لتعداد وswitch بلا default توقف عن الترجمة. هذا؟",
        questionEn:
          "You added an enum case and a switch without default stopped compiling. This is?",
        optionsAr: [
          "حماية مقصودة: المترجم يطالب بمعالجة الحالة الجديدة في كل موضع",
          "خلل في Xcode",
          "سبب لحذف الحالة",
          "دليل أن switch لا يناسب التعدادات",
        ],
        optionsEn: [
          "Intended protection: the compiler demands handling the new case everywhere",
          "An Xcode bug",
          "A reason to delete the case",
          "Proof switch does not suit enums",
        ],
        answer: 0,
        explanationAr:
          "الشمول بلا default يحول النسيان الصامت إلى خطأ ترجمة ظاهر.",
        explanationEn:
          "Exhaustiveness without default turns silent forgetting into a visible compile error.",
      },
      {
        questionAr: "tasks[10] انهار وقت التشغيل. الإصلاح الأقوى بنيويًا؟",
        questionEn:
          "tasks[10] crashed at runtime. The strongest structural fix?",
        optionsAr: [
          "إضافة عناصر وهمية حتى العاشر",
          "المرور بالعناصر بـfor-in أو فحص الحدود واستخدام الاختياريات",
          "فك قسري أوسع",
          "تجاهل الانهيار",
        ],
        optionsEn: [
          "Add dummy elements up to the tenth",
          "Iterate with for-in, or check bounds and use optionals",
          "Wider force unwrapping",
          "Ignore the crash",
        ],
        answer: 1,
        explanationAr: "إلغاء المؤشرات المفترضة يلغي فئة الانهيار من أصلها.",
        explanationEn:
          "Removing assumed indices removes the crash class at its root.",
      },
    ],
  },
  {
    slug: "swift-functions-closures",
    titleAr:
      "دوال Swift والإغلاقات (Functions & Closures): منطق قابل لإعادة الاستخدام والاختبار",
    titleEn: "Swift functions and closures: reusable, testable logic",
    summaryAr:
      "تعريف الدوال بوسائط مسماة (Argument Labels) وقيم معادة وقيم افتراضية، والدوال كقيم تمرر وتخزن، والإغلاقات (Closures) بصيغها المختصرة، وعمليات map وfilter وreduce وsorted(by:) على المجموعات، حتى يخرج المنطق من الواجهة إلى وحدات صغيرة تختبر وتقرأ كجمل.",
    summaryEn:
      "Defining functions with argument labels, return values, and defaults; functions as values that pass and store; closures in their shorthand forms; and map, filter, reduce, and sorted(by:) over collections—so logic leaves the interface into small units that test well and read like sentences.",
    duration: "90 دقيقة",
    source:
      "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/functions",
    prerequisitesAr: [
      "الدرسان السابقان: الأنواع والاختياري والمجموعات والتحكم في التدفق.",
      "نكتب في ملعب Swift؛ الدوال هنا ستصبح منطق نماذج العرض لاحقًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, optionals, collections, and control flow.",
      "We write in a Swift Playground; these functions later become view-model logic.",
    ],
    objectivesAr: [
      "كتابة دالة بوسائط مسماة وقيمة معادة وقيمة افتراضية.",
      "استدعاء الدالة بقراءة تشبه جملة إنجليزية واضحة.",
      "تمرير دالة كوسيط واستخدام إغلاق بصيغة مختصرة.",
      "تحويل مجموعة وتصفيتها وتجميعها بـmap وfilter وreduce.",
      "فرز مجموعة بمعيار مخصص بـsorted(by:) دون تغيير الأصل.",
    ],
    objectivesEn: [
      "Write a function with argument labels, a return value, and a default.",
      "Call functions reading like clear English sentences.",
      "Pass a function as an argument and use a closure in shorthand form.",
      "Transform, filter, and aggregate a collection with map, filter, and reduce.",
      "Sort a collection by a custom criterion with sorted(by:) without mutating the original.",
    ],
    explanationAr: [
      "الدالة في Swift تعلن مدخلاتها ومخرجاتها في توقيعها: func area(width: Double, height: Double) -> Double. أسماء الوسائط الخارجية (Argument Labels) جزء من الاستدعاء فتقرأ الجملة: move(from: a, to: b). علامة _ تلغي الاسم الخارجي عند وضوح المعنى، والقيمة الافتراضية تجعل الوسيط اختياريًا عند الاستدعاء. دالة بلا قيمة معادة تعيد Void ضمنيًا.",
      "الإغلاق (Closure) كتلة كود بلا اسم تلتقط قيمًا من محيطها وتعامل كقيمة: تخزن في متغير وتمرر وسيطًا وتستدعى لاحقًا. صيغه تتدرج من الكاملة { (x: Int) -> Int in x * 2 } إلى المختصرة { $0 * 2 } حيث $0 الوسيط الأول. الإغلاق الأخير (Trailing Closure) يخرج من الأقواس إن كان آخر وسيط، وهو ما تراه في Button وList في SwiftUI كل يوم.",
      "عمليات المجموعات العليا تبني على الإغلاقات: map تحوّل كل عنصر، وfilter تبقي المطابق لشرط، وreduce تجمع الكل في قيمة، وsorted(by:) تفرز بمعيار. كلها تعيد قيمًا جديدة ولا تعدّل الأصل، فتتسلسل كخط معالجة مقروء: درجات ناجحة ثم أسماؤها ثم مرتبة. هذا الأسلوب التصريحي يطابق عقلية SwiftUI نفسها.",
      "دالة جيدة صغيرة واسمها فعل واضح ومدخلاتها صريحة ومخرجاتها قيمة لا آثار جانبية مخفية. المنطق النقي (Pure) الذي يعتمد على وسائطه فقط يختبر بسطر واحد ويعاد استخدامه في الواجهة والاختبارات والودجت. كلما خرج منطق من body العرض إلى دالة، صار العرض وصفًا والمنطق قابلًا للفحص.",
    ],
    explanationEn: [
      "A Swift function declares inputs and outputs in its signature: func area(width: Double, height: Double) -> Double. External argument labels are part of the call, so it reads as a sentence: move(from: a, to: b). An underscore removes the external label when meaning is clear, and a default value makes an argument optional at the call site. A function with no return value implicitly returns Void.",
      "A closure is an unnamed code block capturing values from its surroundings, treated as a value: stored in a variable, passed as an argument, called later. Its forms range from full { (x: Int) -> Int in x * 2 } to shorthand { $0 * 2 }, where $0 is the first argument. A trailing closure moves outside the parentheses when it is the last argument—what you see in SwiftUI Button and List every day.",
      "Higher-order collection operations build on closures: map transforms each element, filter keeps matches, reduce aggregates into one value, and sorted(by:) sorts by a criterion. All return new values without mutating the original, chaining as a readable pipeline: passing scores, then their names, then sorted. This declarative style matches SwiftUI's own mindset.",
      "A good function is small, named with a clear verb, explicit in inputs, and returns a value rather than hiding side effects. Pure logic depending only on its arguments tests in one line and reuses across interface, tests, and widgets. Every piece of logic moved from a view's body into a function makes the view a description and the logic checkable.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة تحية بوسيط مسمى وقيمة افتراضية، تستدعى مرتين.",
            "شرح سطرًا سطرًا: (1) تعريف دالة greet تأخذ name نصًا وexcited منطقيًا بقيمة افتراضية false وتعيد String. (2) عامل ثلاثي ? : يختار علامة التعجب عند الحماس والنقطة في غير ذلك. (3) يعيد نص التحية مستوفى بالاسم والعلامة؛ return تنهي الدالة بالقيمة. (4) يغلق جسم الدالة. (5) استدعاء بالاسم فقط فيأخذ excited قيمته الافتراضية. (6) استدعاء ثانٍ بحماس صريح فتتغير العلامة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A greeting function with a labeled argument and a default, called twice.",
            "Line by line: (1) Defines greet taking a String name and a Bool excited defaulting to false, returning String. (2) The ternary ? : picks an exclamation mark when excited, a period otherwise. (3) Returns the greeting interpolated with name and mark; return ends the function with the value. (4) Closes the function body. (5) A call with name only, so excited takes its default. (6) A second call with explicit excitement, changing the mark.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'func greet(name: String, excited: Bool = false) -> String {\n    let mark = excited ? "!" : "."\n    return "مرحبًا \\(name)\\(mark)"\n}\nprint(greet(name: "سارة"))\nprint(greet(name: "عمر", excited: true))',
          explanation: {
            ar: "توقيع صريح وقيمة افتراضية واستدعاء يقرأ كجملة.",
            en: "An explicit signature, a default value, and calls reading as sentences.",
          },
          expectedOutput: "مرحبًا سارة.\nمرحبًا عمر!",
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
          ar: "الإغلاقات كقيم (Closures as Values)",
          en: "Closures as values",
        },
        paragraphs: {
          ar: [
            "حين تمرر دالة وسيطًا فأنت تمرر سلوكًا لا بيانات: sorted(by:) لا تعرف معيارك حتى تعطيها إغلاقًا يقارن عنصرين. الالتقاط (Capturing) يعني أن الإغلاق يتذكر متغيرات محيطه حتى بعد انتهاء الدالة المنشئة، وهو أساس عدادات وحالات مخفية صغيرة، ويحتاج انتباهًا لذاكرة سنعود إليه مع الأصناف.",
            'الصيغة المختصرة $0 و$1 تختصر إغلاقات قصيرة واضحة، لكنها في إغلاق طويل تخفي المعنى؛ القاعدة: مختصرة لسطر واحد بديهي، ومسماة لما يحتاج قراءة. الإغلاق الأخير يجعل استدعاءات SwiftUI مقروءة: Button("حفظ") { save() } إغلاق فعل النقر خارج الأقواس.',
          ],
          en: [
            "Passing a function as an argument passes behavior, not data: sorted(by:) does not know your criterion until you give it a closure comparing two elements. Capturing means the closure remembers surrounding variables even after the creating function ends—the basis of counters and small hidden state, needing memory attention we revisit with classes.",
            'Shorthand $0 and $1 abbreviate short obvious closures, but in a long closure they hide meaning; the rule: shorthand for a one-line obvious case, named parameters for anything needing reading. The trailing closure makes SwiftUI calls readable: Button("save") { save() } puts the tap-action closure outside the parentheses.',
          ],
        },
        code: {
          language: "swift",
          snippet:
            'let names = ["ليلى", "عمر", "سارة"]\nlet byLength = names.sorted { $0.count < $1.count }\nprint(byLength)\nlet shout: (String) -> String = { $0.uppercased() + "!" }\nprint(shout("سند"))',
          explanation: {
            ar: "إغلاق مقارنة قصير للفرز بالطول، وإغلاق مخزن في ثابت يستدعى كدالة.",
            en: "A short comparison closure sorting by length, and a closure stored in a constant called like a function.",
          },
          expectedOutput: '["عمر", "ليلى", "سارة"]\nسند!',
        },
        table: {
          title: {
            ar: "قرار: دالة مسماة أم إغلاق؟ (Named Function or Closure)",
            en: "Decision: named function or closure?",
          },
          headers: {
            ar: ["الشكل", "يناسب عندما", "مثال"],
            en: ["Form", "Fits when", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "دالة مسماة",
                "منطق يعاد استخدامه ويختبر وله اسم يشرحه",
                "حساب خصم أو تحقق بريد",
              ],
              cellsEn: [
                "Named function",
                "Logic reused and tested, with a name explaining it",
                "Discount calculation or email validation",
              ],
            },
            {
              cellsAr: [
                "إغلاق مختصر",
                "سلوك قصير لمرة واحدة داخل عملية مجموعة",
                "filter { $0 > 0 }",
              ],
              cellsEn: [
                "Shorthand closure",
                "Short one-off behavior inside a collection operation",
                "filter { $0 > 0 }",
              ],
            },
            {
              cellsAr: [
                "إغلاق أخير",
                "فعل حدث في SwiftUI كالنقر والظهور",
                "Button { save() }",
              ],
              cellsEn: [
                "Trailing closure",
                "A SwiftUI event action such as tap or appear",
                "Button { save() }",
              ],
            },
            {
              cellsAr: [
                "دالة كقيمة",
                "استراتيجية تتبدل بحسب السياق",
                "معيار فرز يختاره المستخدم",
              ],
              cellsEn: [
                "Function as value",
                "A strategy swapping by context",
                "A sort criterion the user chooses",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: $0 وضوح مشروط بالقصر (Shorthand Clarity)",
            en: "Note: shorthand clarity depends on brevity",
          },
          body: {
            ar: "إغلاق من سطر واحد يقرأ بـ$0 بسهولة؛ إغلاق متعدد الأسطر بأسماء صريحة أرحم بمن يصون الكود بعدك.",
            en: "A one-line closure reads easily with $0; a multi-line closure with explicit names is kinder to whoever maintains the code after you.",
          },
        },
      },
      {
        title: {
          ar: "خط معالجة المجموعات (Collection Pipeline)",
          en: "Collection pipeline",
        },
        paragraphs: {
          ar: [
            "تسلسل filter ثم map ثم sorted يقرأ كجملة معالجة: خذ الناجحين، حوّلهم أسماء، رتبهم. كل خطوة تعيد مجموعة جديدة فلا آثار جانبية، وكل خطوة تختبر وحدها. compactMap يحوّل ويسقط nil في خطوة، مثالي لتحويل نصوص إلى أعداد مع تجاهل الفاسد.",
            "الأداء: كل خطوة تمر على المجموعة مرة، ولقوائم واجهة صغيرة هذا لا يهم؛ لبيانات ضخمة فكر في تمرير واحد أو كسل (Lazy). الوضوح أولًا والقياس عند الحاجة، لا تحسين مبكر يعقد الكود قبل دليل.",
          ],
          en: [
            "Chaining filter, then map, then sorted reads as a processing sentence: take the passing, turn them into names, order them. Each step returns a new collection with no side effects, and each tests alone. compactMap transforms and drops nil in one step, ideal for converting strings to numbers while ignoring the invalid.",
            "Performance: each step walks the collection once, irrelevant for small interface lists; for huge data consider a single pass or laziness. Clarity first and measurement when needed—no premature optimization complicating code before evidence.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'let scores = [("سارة", 92), ("عمر", 55), ("ليلى", 88), ("خالد", 70)]\nlet passed = scores\n    .filter { $0.1 >= 60 }\n    .sorted { $0.1 > $1.1 }\n    .map { $0.0 }\nprint(passed)\nlet numbers = ["10", "x", "30"].compactMap { Int($0) }\nprint(numbers)',
          explanation: {
            ar: "خط تصفية وفرز وتحويل مقروء، وcompactMap يسقط التحويل الفاشل.",
            en: "A readable filter-sort-transform pipeline, and compactMap dropping failed conversions.",
          },
          expectedOutput: '["سارة", "ليلى", "خالد"]\n[10, 30]',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: منطق نقي خارج الواجهة (Pure Logic Outside Views)",
            en: "Tip: pure logic outside views",
          },
          body: {
            ar: "حساب داخل body يصعب اختباره وإعادة استخدامه؛ دالة نقية بوسائط صريحة تختبر بسطر وتعمل في كل مكان.",
            en: "Calculation inside body is hard to test and reuse; a pure function with explicit arguments tests in one line and works everywhere.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دالة عملاقة بآثار مخفية (Giant Function, Hidden Effects)",
          en: "Mistake: giant function, hidden effects",
        },
        body: {
          ar: "دالة تعدّل حالة عالمية وتطبع وتحسب معًا لا تختبر ولا يعاد استخدامها؛ قسمها واجعل المخرجات قيمًا معادة.",
          en: "A function mutating global state, printing, and calculating together neither tests nor reuses; split it and return values.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء وسائط غامضة (Cryptic Labels)",
          en: "Mistake: cryptic labels",
        },
        body: {
          ar: "func move(_ a: Int, _ b: Int) لا يقول من أين وإلى أين؛ أسماء خارجية واضحة تجعل الاستدعاء وثيقة.",
          en: "func move(_ a: Int, _ b: Int) says neither from nor to; clear external labels make the call site documentation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إغلاق طويل بـ$0 و$1 (Long Shorthand Closure)",
          en: "Mistake: long shorthand closure",
        },
        body: {
          ar: "بعد ثلاثة أسطر ينسى القارئ ما $0؛ سمِّ الوسائط أو استخرج دالة مسماة.",
          en: "After three lines the reader forgets what $0 is; name the parameters or extract a named function.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: متوسط الناجحين",
          en: "Exercise: average of the passing",
        },
        prompt: {
          ar: "اكتب دالة تأخذ درجات وتعيد متوسط الناجحين (60 فأكثر) أو صفرًا إن لم ينجح أحد، بخط معالجة واحد.",
          en: "Write a function taking scores and returning the average of passing scores (60+) or zero if none pass, in one pipeline.",
        },
        requirements: {
          ar: ["filter ثم reduce للمتوسط.", "guard لقائمة ناجحين فارغة."],
          en: [
            "filter then reduce for the average.",
            "guard for an empty passing list.",
          ],
        },
        hint: {
          ar: "احسب قائمة الناجحين أولًا ثم متوسطها.",
          en: "Compute the passing list first, then its average.",
        },
        solution: {
          language: "swift",
          code: "func passingAverage(_ scores: [Int]) -> Double {\n    let passed = scores.filter { $0 >= 60 }\n    guard !passed.isEmpty else { return 0 }\n    return Double(passed.reduce(0, +)) / Double(passed.count)\n}\nprint(passingAverage([92, 55, 88, 70]))",
          explanation: {
            ar: "خط واضح وحارس فراغ يمنع قسمة على صفر.",
            en: "A clear pipeline and an emptiness guard preventing division by zero.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز منتجات بسعر",
          en: "Exercise: sort products by price",
        },
        prompt: {
          ar: "من قائمة أزواج (اسم، سعر) أعد الأسماء مرتبة من الأرخص، متجاهلًا منتجات بسعر صفر أو سالب.",
          en: "From a list of (name, price) pairs return names ordered cheapest first, ignoring products priced zero or negative.",
        },
        requirements: {
          ar: [
            "filter للسعر الموجب ثم sorted ثم map.",
            "لا تعديل للقائمة الأصلية.",
          ],
          en: [
            "filter for positive price, then sorted, then map.",
            "No mutation of the original list.",
          ],
        },
        hint: {
          ar: "المعيار مقارنة الأسعار $0.1 < $1.1.",
          en: "The criterion compares prices: $0.1 < $1.1.",
        },
        solution: {
          language: "swift",
          code: 'let products = [("قلم", 15), ("كتاب", 80), ("ملصق", 0), ("دفتر", 30)]\nlet names = products\n    .filter { $0.1 > 0 }\n    .sorted { $0.1 < $1.1 }\n    .map { $0.0 }\nprint(names)',
          explanation: {
            ar: "تصفية وفرز وتحويل في خط واحد مقروء بلا آثار جانبية.",
            en: "Filter, sort, and transform in one readable pipeline with no side effects.",
          },
        },
      },
    ],
    takeawaysAr: [
      "توقيع الدالة عقد: أسماء وسائط خارجية تجعل الاستدعاء جملة.",
      "القيم الافتراضية تختصر الاستدعاء الشائع دون إخفاء الخيار.",
      "الإغلاق سلوك كقيمة يمرر ويخزن ويلتقط محيطه.",
      "map وfilter وreduce وsorted خط معالجة بلا تعديل للأصل.",
      "منطق نقي صغير خارج الواجهة يختبر ويعاد استخدامه.",
    ],
    takeawaysEn: [
      "A function signature is a contract: external labels make calls read as sentences.",
      "Default values shorten the common call without hiding the option.",
      "A closure is behavior as a value—passed, stored, capturing its surroundings.",
      "map, filter, reduce, and sorted form a pipeline without mutating the original.",
      "Small pure logic outside the interface tests and reuses well.",
    ],
    glossary: [
      {
        term: "وسيط مسمى (Argument Label)",
        definition: {
          ar: "اسم خارجي يظهر عند استدعاء الدالة.",
          en: "The external name shown when calling a function.",
        },
      },
      {
        term: "الإغلاق (Closure)",
        definition: {
          ar: "كتلة كود بلا اسم تعامل كقيمة وتلتقط محيطها.",
          en: "An unnamed code block treated as a value, capturing its surroundings.",
        },
      },
      {
        term: "الالتقاط (Capturing)",
        definition: {
          ar: "احتفاظ الإغلاق بمتغيرات محيطه بعد إنشائه.",
          en: "A closure retaining surrounding variables after creation.",
        },
      },
      {
        term: "إغلاق أخير (Trailing Closure)",
        definition: {
          ar: "إغلاق آخر وسيط يكتب خارج الأقواس.",
          en: "A last-argument closure written outside the parentheses.",
        },
      },
      {
        term: "منطق نقي (Pure Logic)",
        definition: {
          ar: "حساب يعتمد على وسائطه فقط بلا آثار جانبية.",
          en: "Computation depending only on its arguments, without side effects.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'func greet(name: String, excited: Bool = false) -> String {\n    let mark = excited ? "!" : "."\n    return "مرحبًا \\(name)\\(mark)"\n}\nprint(greet(name: "سارة"))\nprint(greet(name: "عمر", excited: true))',
    quiz: [
      {
        questionAr:
          'زر SwiftUI يكتب Button("حفظ") { save() }. ما بين المعقوفين؟',
        questionEn:
          'A SwiftUI button is written Button("save") { save() }. What is between the braces?',
        optionsAr: ["قاموس", "شرط", "تعليق", "إغلاق أخير ينفذ عند النقر"],
        optionsEn: [
          "A dictionary",
          "A condition",
          "A comment",
          "A trailing closure executed on tap",
        ],
        answer: 3,
        explanationAr: "فعل النقر إغلاق أخير خارج أقواس الاستدعاء.",
        explanationEn:
          "The tap action is a trailing closure outside the call parentheses.",
      },
      {
        questionAr:
          "تحويل كل درجة إلى تقدير نصي دون تغيير القائمة الأصلية. العملية؟",
        questionEn:
          "Converting each score to a text grade without changing the original list. The operation?",
        optionsAr: ["map", "filter", "reduce", "append"],
        optionsEn: ["map", "filter", "reduce", "append"],
        answer: 0,
        explanationAr: "map تحوّل كل عنصر وتعيد قائمة جديدة بنفس العدد.",
        explanationEn:
          "map transforms each element and returns a new list of the same count.",
      },
      {
        questionAr: "دالة داخل body تحسب خصمًا معقدًا ولا تختبر. الإصلاح الأقوى؟",
        questionEn:
          "A complex discount calculation inside body cannot be tested. Strongest fix?",
        optionsAr: [
          "نسخ الحساب في كل عرض",
          "استخراج دالة نقية بوسائط صريحة خارج العرض واختبارها مباشرة",
          "إخفاؤه في تعليق",
          "جعله متغيرًا عالميًا",
        ],
        optionsEn: [
          "Copy the calculation into every view",
          "Extract a pure function with explicit arguments outside the view and test it directly",
          "Hide it in a comment",
          "Make it a global variable",
        ],
        answer: 1,
        explanationAr:
          "المنطق النقي المستخرج يختبر بسطر ويعاد استخدامه في كل مكان.",
        explanationEn:
          "Extracted pure logic tests in one line and reuses everywhere.",
      },
      {
        questionAr:
          "نصوص أعداد بعضها فاسد تريد أعدادًا صالحة فقط. العملية الأنسب؟",
        questionEn:
          "Number strings, some invalid; you want only valid numbers. Best operation?",
        optionsAr: [
          "map مع فك قسري",
          "sorted وحده",
          "compactMap مع Int($0) يسقط الفاشل",
          "reduce نصي",
        ],
        optionsEn: [
          "map with force unwrap",
          "sorted alone",
          "compactMap with Int($0), dropping failures",
          "String reduce",
        ],
        answer: 2,
        explanationAr:
          "compactMap يحوّل ويسقط nil الناتج عن التحويل الفاشل بأمان.",
        explanationEn:
          "compactMap transforms and safely drops nil from failed conversions.",
      },
    ],
  },
];
