import type { CourseLesson } from "@/data/course-types";

export const tauriUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "tauri-mental-model",
    titleAr:
      "النموذج الذهني لـ`Tauri 2`: نواة `Rust` صغيرة و`WebView` النظام بدل متصفح مضمّن",
    titleEn:
      "The Tauri 2 mental model: a small Rust core and the system WebView instead of a bundled browser",
    summaryAr:
      "مدخل كورس `Tauri` في مجال تطوير الويب والتطبيقات، ويتطلب `Rust` أساسية و`HTML/CSS/JavaScript` (ويُفضَّل `TypeScript`). `Tauri` إطار لبناء تطبيقات سطح مكتب وجوال بواجهة ويب تعرفها أصلًا، لكن بمعمارية معاكسة لـ`Electron`: لا متصفح `Chromium` مضمّنًا في كل تطبيق، بل نواة `Rust` أصلية صغيرة تفتح `WebView` نظام التشغيل نفسه (`WebView2` على `Windows` و`WKWebView` على `macOS/iOS` و`WebKitGTK` على `Linux`)، وتتواصل الواجهة مع النواة عبر `IPC` مضبوط بصلاحيات. النتيجة المعتادة: مثبّت ببضعة ميغابايتات بدل مئة فأكثر، وذاكرة أقل، وسطح هجوم أضيق — مقابل اختلافات محركات `WebView` بين المنصات يجب اختبارها. نبني هنا النموذج الذهني كاملًا: العمليتان، وحدّ الثقة بينهما، ومتى تختار `Tauri` ومتى تختار غيره بصدق.",
    summaryEn:
      "The entry to the Tauri course in the web and application development domain, requiring basic Rust plus HTML/CSS/JavaScript (TypeScript preferred). Tauri builds desktop and mobile apps with the web UI you already know, but with the opposite architecture to Electron: no Chromium bundled into every app, instead a small native Rust core that opens the operating system's own WebView (WebView2 on Windows, WKWebView on macOS/iOS, WebKitGTK on Linux), with the UI talking to the core over permission-controlled IPC. The usual result: an installer of a few megabytes instead of a hundred-plus, less memory, and a narrower attack surface—against WebView engine differences across platforms that you must test. Here we build the full mental model: the two sides, the trust boundary between them, and honestly when to choose Tauri and when something else.",
    duration: "115 دقيقة",
    source: "https://v2.tauri.app/concept/architecture/",
    prerequisitesAr: [
      "مجال التطبيقات، بمتطلب `Rust`؛ نفترض ملكية واستعارة و`Result` ودوالًا من كورس `Rust`، وبناء واجهات بـ`HTML/CSS/JavaScript`، ولا أي خبرة سطح مكتب سابقة.",
      "راحة مع الطرفية و`Cargo` ومدير حزم `JavaScript` (`npm` أو `pnpm`)؛ سنستخدم الطرفيتين معًا طوال الكورس.",
      "استعداد ذهني لحدّ ثقة صريح: الواجهة كود ويب قد يُخترق، والنواة هي حارس النظام؛ كل قرار تصميم في الكورس يمر بهذا الحد.",
    ],
    prerequisitesEn: [
      "The applications domain, with Rust as a prerequisite; we assume ownership, borrowing, Result, and functions from the Rust course, and building UIs with HTML/CSS/JavaScript, with zero prior desktop experience.",
      "Terminal comfort plus Cargo and a JavaScript package manager (npm or pnpm); we use both toolchains throughout.",
      "Mental readiness for an explicit trust boundary: the UI is web code that could be compromised, and the core guards the system; every design decision in this course crosses that boundary.",
    ],
    objectivesAr: [
      "شرح معمارية `Tauri`: نواة `Rust` و`WebView` نظام و`IPC`، ومقارنتها بمعمارية `Electron` (عملية رئيسية `Node.js` + `Chromium` مضمّن).",
      "تفسير مصدر صغر الحجم والذاكرة: عدم شحن محرك متصفح و`Node.js` مع كل تطبيق.",
      "تسمية محرك `WebView` لكل منصة وآثار اختلافه على الاختبار والتوافق.",
      "رسم حدّ الثقة: ما تستطيع الواجهة فعله وحدها، وما لا يمر إلا عبر أوامر وصلاحيات النواة.",
      "اتخاذ قرار صادق بين `Tauri` و`Electron` و`Flutter` والأصلي حسب قيود المنتج لا الحماس.",
    ],
    objectivesEn: [
      "Explain Tauri's architecture—Rust core, system WebView, IPC—and contrast it with Electron's (Node.js main process plus bundled Chromium).",
      "Explain where the small size and memory come from: not shipping a browser engine and Node.js with every app.",
      "Name each platform's WebView engine and what its differences imply for testing and compatibility.",
      "Draw the trust boundary: what the UI can do alone, and what only passes through core commands and permissions.",
      "Decide honestly between Tauri, Electron, Flutter, and native based on product constraints, not enthusiasm.",
    ],
    explanationAr: [
      "وُلد `Tauri` من ملاحظة بسيطة ومؤلمة: تطبيقات `Electron` ناجحة ومحبوبة، لكن كل تطبيق منها يشحن نسخته الخاصة من `Chromium` و`Node.js`، فتتضخم المثبّتات إلى مئة ميغابايت فأكثر ويتكرر المحرك نفسه عشرات المرات على جهاز المستخدم، وتتأخر تحديثات الأمان بقدر تأخر كل تطبيق. إجابة `Tauri` (والإصدار الثاني هو الحالي المستقر) معمارية مختلفة جذريًا: نواة مكتوبة بـ`Rust` تُترجم إلى ثنائي أصلي صغير، وواجهة ويب تعمل داخل `WebView` يوفره نظام التشغيل ويحدّثه، فيختفي المحرك من حزمة التطبيق أصلًا. أنت تكتب الواجهة بأي إطار ويب تعرفه، وتكتب منطق النظام والملفات والأداء الحساس بـ`Rust`، ويربطهما جسر `IPC` سنفصّله طوال الكورس.",
      "المحرك يختلف باختلاف المنصة وهذا ثمن الصغر الصريح: `Microsoft Edge WebView2` (محرك `Chromium`) على `Windows`، و`WKWebView` (محرك `WebKit` كسفاري) على `macOS` و`iOS`، و`WebKitGTK` على `Linux`، ومحرك النظام على `Android`. عمليًا يعني هذا أن واجهتك تعمل على محركين أو ثلاثة لا محرك واحد مضمون كـ`Electron`، فميزة `CSS` أو `JavaScript` حديثة جدًا قد تعمل على `Windows` وتتعثر على `macOS` أقدم. القاعدة المهنية: ابنِ بمعايير ويب مستقرة، واختبر على المنصات الثلاث فعلًا (أو في `CI` بمصفوفة أنظمة)، ولا تفترض تطابق المحركات. في المقابل تكسب إحساسًا أصليًا أكثر وتحديثات محرك من النظام نفسه.",
      "حدّ الثقة هو قلب التصميم الأمني: كود الواجهة يعمل في بيئة متصفح ولا يملك بذاته أي وصول للملفات أو النظام؛ كل قدرة — قراءة ملف، إشعار، فتح حوار — تمر عبر أمر `Rust` كتبته أنت أو إضافة (`Plugin`) صرّحت بها، ومحكومة بملفات صلاحيات (`Capabilities`) تحدد أي نافذة تملك أي إذن وبأي نطاق. هذا عكس نموذج «الواجهة تملك كل شيء» القديم، ويعني أن ثغرة `XSS` في واجهتك لا تتحول تلقائيًا إلى قراءة قرص المستخدم كله. سنبني على هذا الحد في كل وحدة: أوامر ضيقة مكتوبة الأنواع، وصلاحيات بأقل امتياز، وتحقق من المدخلات في النواة لا الواجهة.",
      "المقارنة الصادقة: أمام `Electron` يتفوق `Tauri` في الحجم والذاكرة والأمان الافتراضي، ويتخلف في نضج النظام البيئي وضمان تطابق المحرك ووفرة الأمثلة؛ وأمام `Flutter` يتفوق في إعادة استخدام مهارات وأكواد الويب و`Rust` في النواة، ويتخلف في اتساق الرسم عبر المنصات؛ وأمام الأصلي (`Swift`/`Kotlin`/`WinUI`) يتفوق في قاعدة كود واحدة، ويتخلف في عمق تكامل النظام. اختر `Tauri` حين تكون واجهة ويب كافية ومنطق `Rust` ميزة والحجم والأمان مهمين؛ واختر غيره حين يفرض منتجك محركًا واحدًا مضمونًا أو رسمًا موحدًا تمامًا أو تكامل نظام عميقًا. هذا الصدق سيتكرر: لا إطار يفوز دائمًا.",
    ],
    explanationEn: [
      "Tauri was born from a simple, painful observation: Electron apps are successful and loved, but each ships its own copy of Chromium and Node.js, so installers swell past a hundred megabytes, the same engine repeats dozens of times on a user's machine, and security updates lag as much as each app lags. Tauri's answer (version 2 is the current stable line) is a radically different architecture: a core written in Rust compiled to a small native binary, and a web UI running inside a WebView provided and updated by the operating system, so the engine disappears from your bundle entirely. You write the UI in any web framework you know, system logic, files, and performance-sensitive work in Rust, and an IPC bridge—detailed throughout this course—connects them.",
      "The engine differs by platform, and that is the explicit price of smallness: Microsoft Edge WebView2 (Chromium engine) on Windows, WKWebView (WebKit, like Safari) on macOS and iOS, WebKitGTK on Linux, and the system engine on Android. In practice your UI runs on two or three engines, not one guaranteed engine as in Electron, so a very new CSS or JavaScript feature may work on Windows and stumble on an older macOS. The professional rule: build on stable web standards, actually test on all three platforms (or in CI with an OS matrix), and never assume engines match. In return you gain a more native feel and engine updates from the OS itself.",
      "The trust boundary is the heart of the security design: UI code runs in a browser environment and by itself has no file or system access; every capability—reading a file, a notification, opening a dialog—passes through a Rust command you wrote or a plugin you declared, governed by capability files that state which window holds which permission and with what scope. This is the opposite of the old 'the UI owns everything' model, and it means an XSS flaw in your UI does not automatically become reading the user's whole disk. We build on this boundary in every unit: narrow typed commands, least-privilege permissions, and input validation in the core, not the UI.",
      "The honest comparison: against Electron, Tauri leads in size, memory, and default security, and trails in ecosystem maturity, guaranteed engine uniformity, and abundance of examples; against Flutter, it leads in reusing web skills/code and Rust in the core, and trails in cross-platform rendering consistency; against native (Swift/Kotlin/WinUI), it leads in one codebase and trails in depth of OS integration. Choose Tauri when a web UI suffices, Rust logic is an asset, and size and security matter; choose something else when your product demands one guaranteed engine, perfectly uniform rendering, or deep OS integration. This honesty will repeat: no framework always wins.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Tauri؟",
            "en": "From zero, no background 1: what is Tauri?"
          },
          "paragraphs": {
            "ar": [
              "بناء تطبيقات سطح مكتب خفيفة: واجهة ويب في الأمام ونواة Rust صغيرة وآمنة في الخلف.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Tauri خطوة بخطوة",
            "en": "From zero 2: set up Tauri tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Rust عبر rustup وNode.js، ثم أنشئ مشروعًا بـ npm create tauri-app@latest واتبع الخطوات ثم npm run tauri dev. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Tauri",
            "en": "From zero 3: your first practical success in Tauri"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص الواجهة إلى Hello, World! واحفظ وشاهد نافذة التطبيق تتحدث.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML/CSS/JavaScript ثم واجهة التطبيق ثم أساسيات Rust ثم التواصل بين الواجهة والنواة ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "العمليتان وحدّ الثقة: من يملك ماذا؟",
          en: "The two sides and the trust boundary: who owns what?",
        },
        paragraphs: {
          ar: [
            "تخيّل تطبيق ملاحظات: الواجهة تعرض وتحرّر، لكن حفظ ملف على القرص فعل نظام. في `Tauri` لا تستطيع الواجهة الحفظ مباشرة؛ تستدعي أمرًا في النواة اسمه مثلًا `save_note`، فتتحقق النواة من المسار والمحتوى ثم تكتب. هذا الفصل ليس بيروقراطية: هو ما يجعل مراجعة الأمان ممكنة — قائمة الأوامر والصلاحيات هي سطح الهجوم كله، وكل ما عداها واجهة معزولة.",
            "النواة أيضًا تملك دورة حياة التطبيق: إنشاء النوافذ، القوائم، أيقونة الصينية (`Tray`)، الاختصارات العامة، والتحديثات. الواجهة تطلب وتشترك في الأحداث، والنواة تقرر وتنفّذ. حين تصمم أي ميزة اسأل أولًا: أي جانب يملكها؟ إن احتاجت نظامًا أو سرًا أو أداءً فهي نواة؛ وإن كانت عرضًا وتفاعلًا فهي واجهة.",
          ],
          en: [
            "Picture a notes app: the UI displays and edits, but saving a file to disk is a system act. In Tauri the UI cannot save directly; it calls a core command, say save_note, and the core validates path and content, then writes. This separation is not bureaucracy: it is what makes security review possible—the list of commands and permissions is the entire attack surface, and everything else is an isolated UI.",
            "The core also owns the app lifecycle: creating windows, menus, the tray icon, global shortcuts, and updates. The UI requests and subscribes to events; the core decides and executes. When designing any feature ask first: which side owns it? If it needs the system, a secret, or performance, it is core; if it is display and interaction, it is UI.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// src-tauri/src/lib.rs — قلب يملك قدرات نظام.\n#[tauri::command]\nfn save_note(title: &str, body: &str) -> Result<String, String> {\n    // قلب يتحقق؛ واجهة أبدًا موثوقة بمسارات.\n    if title.contains(\'/\') || title.contains("..") {\n        return Err("invalid title".into());\n    }\n    Ok(format!("saved \'{title}\' ({} bytes)", body.len()))\n}\n\npub fn run() {\n    tauri::Builder::default()\n        .invoke_handler(tauri::generate_handler![save_note])\n        .run(tauri::generate_context!())\n        .expect("error while running tauri application");\n}',
          explanation: {
            ar: "أمر واحد مسجّل صراحة في `generate_handler!` هو كل ما تستطيع الواجهة طلبه من هذا التطبيق؛ ما لم يُسجَّل لا يوجد بالنسبة للواجهة.",
            en: "One command explicitly registered in generate_handler! is everything the UI may ask of this app; what is not registered does not exist for the UI.",
          },
          expectedOutput: "saved 'ideas' (26 bytes)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأمان افتراضي لكنه ليس تلقائيًا",
            en: "Note: security is the default, not automatic",
          },
          body: {
            ar: "النموذج آمن بالتصميم، لكن أمرًا واسعًا مثل «نفّذ أي أمر نظام» أو صلاحية ملفات بلا نطاق يهدم الحدّ كله. الأمان قراراتك داخل النموذج، وسنتمرن عليها في وحدة الصلاحيات.",
            en: "The model is secure by design, but a broad command like 'run any system command' or an unscoped file permission demolishes the whole boundary. Security is your decisions inside the model, practiced in the permissions unit.",
          },
        },
      },
      {
        title: {
          ar: "أين يذهب الحجم؟ `WebView` النظام مقابل `Chromium` مضمّن",
          en: "Where does the size go? System WebView vs bundled Chromium",
        },
        paragraphs: {
          ar: [
            "مثبّت `Tauri` النموذجي لتطبيق بسيط بضعة ميغابايتات: ثنائي `Rust` مضغوط وأصول واجهتك، لأن المحرك موجود أصلًا على الجهاز ويُحدَّث مع النظام (`WebView2` يصل مع `Windows` الحديث ويُثبَّت تلقائيًا عند الحاجة عبر `bootstrapper` يضبطه المثبّت). مثبّت `Electron` المكافئ يبدأ عادة حول مئة ميغابايت لأنه يحمل المحرك و`Node.js` كاملين. الفارق ليس تجميليًا: تنزيل أسرع، وتحديثات أصغر، وقبول أعلى في المتاجر والشبكات البطيئة.",
            "لكن لا تبالغ في الوعد: واجهة ثقيلة بأصول ضخمة واعتماديات `Rust` كثيرة ستكبر مهما كان الإطار، ومحركات `WebView` المختلفة تعني اختبارًا أوسع. الحجم ميزة معمارية حقيقية، لا سحر؛ وسنقيسه ونضبطه في درس الأداء والحجم بدل ترديد أرقام تسويقية.",
          ],
          en: [
            "A typical Tauri installer for a simple app is a few megabytes: a stripped Rust binary plus your UI assets, because the engine already exists on the device and updates with the OS (WebView2 ships with modern Windows and installs automatically when needed via a bootstrapper the installer configures). The equivalent Electron installer usually starts around a hundred megabytes because it carries the full engine and Node.js. The difference is not cosmetic: faster downloads, smaller updates, and higher acceptance in stores and on slow networks.",
            "But do not oversell the promise: a heavy UI with huge assets and many Rust dependencies will grow whatever the framework, and differing WebView engines mean broader testing. Size is a real architectural advantage, not magic; we will measure and tune it in the performance and size lesson instead of repeating marketing numbers.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// جانب واجهة: بلا Node.js، بلا fs — جسر فقط.\nimport { invoke } from "@tauri-apps/api/core";\n\nconst message = await invoke<string>("save_note", {\n  title: "ideas",\n  body: "Ship the small core first.",\n});\nconsole.log(message); // the core validated and saved',
          explanation: {
            ar: "`invoke` هي بوابة الواجهة الوحيدة نحو النواة؛ لا `require('fs')` ولا وصول نظام مباشر، وهذا هو حدّ الثقة في سطرين.",
            en: "invoke is the UI's only gate to the core; no require('fs'), no direct system access—this is the trust boundary in two lines.",
          },
          expectedOutput: "saved 'ideas' (26 bytes)",
        },
        table: {
          title: {
            ar: "جدول قرار: متى تختار `Tauri` ومتى تختار غيرها؟",
            en: "Decision table: when to choose Tauri and when something else",
          },
          headers: {
            ar: ["الموقف", "الاختيار الأرجح", "لماذا فعلًا", "قرارك العملي"],
            en: [
              "Situation",
              "Likely choice",
              "Why, really",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "واجهة ويب جاهزة ومنطق نظام/أداء بـ`Rust` وحجم صغير مهم",
                "`Tauri`",
                "إعادة استخدام الويب + نواة أصلية صغيرة آمنة",
                "ابدأ بـ`Tauri` واختبر المحركات الثلاثة",
              ],
              cellsEn: [
                "Ready web UI, system/performance logic in Rust, small size matters",
                "Tauri",
                "Web reuse plus a small, safe native core",
                "Start with Tauri and test all three engines",
              ],
            },
            {
              cellsAr: [
                "محرك متصفح واحد مضمون ونظام بيئي ضخم جاهز",
                "`Electron`",
                "`Chromium` مضمّن متطابق في كل مكان",
                "اقبل الحجم مقابل الضمان والنضج",
              ],
              cellsEn: [
                "One guaranteed browser engine and a huge ready ecosystem",
                "Electron",
                "Bundled Chromium identical everywhere",
                "Accept the size for the guarantee and maturity",
              ],
            },
            {
              cellsAr: [
                "رسم موحّد تمامًا عبر سطح مكتب وجوال من كود واحد",
                "`Flutter`",
                "محرك رسم خاص لا يعتمد على `WebView`",
                "اختره إن كان الاتساق البصري حاكمًا",
              ],
              cellsEn: [
                "Perfectly uniform rendering across desktop and mobile from one codebase",
                "Flutter",
                "Its own rendering engine, no WebView dependence",
                "Choose it if visual consistency governs",
              ],
            },
            {
              cellsAr: [
                "تكامل نظام عميق جدًا أو أداء رسومي قصوى",
                "الأصلي",
                "وصول كامل لواجهات المنصة بلا جسر",
                "ابنِ أصليًا لكل منصة وادفع كلفة التكرار",
              ],
              cellsEn: [
                "Very deep OS integration or maximum graphics performance",
                "Native",
                "Full platform APIs with no bridge",
                "Build natively per platform and pay duplication",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم قائمة الأوامر كواجهة برمجة عامة",
            en: "Tip: design the command list like a public API",
          },
          body: {
            ar: "عامل أوامرك كما تعامل `API` منشورًا: أسماء واضحة، مدخلات ضيقة مكتوبة، أخطاء مفهومة، ولا أمر «عام» ينفّذ ما يُطلب منه. قائمة الأوامر هي عقد الأمان والتوافق معًا.",
            en: "Treat your commands like a published API: clear names, narrow typed inputs, understandable errors, and no 'general' command that executes whatever it is asked. The command list is both the security and compatibility contract.",
          },
        },
      },
      {
        title: {
          ar: "`Tauri 2` تحديدًا: سطح مكتب وجوال من مشروع واحد",
          en: "Tauri 2 specifically: desktop and mobile from one project",
        },
        paragraphs: {
          ar: [
            "الإصدار الثاني وحّد ما كان منفصلًا: المشروع نفسه يستهدف `Windows` و`macOS` و`Linux` و`Android` و`iOS`، بنظام إضافات (`Plugins`) رسمي واسع (ملفات، حوارات، إشعارات، تحديثات، `SQL`…) ونظام صلاحيات `Capabilities` صريح لكل نافذة. هذا يعني أن قراراتك المبكرة — أوامر ضيقة، واجهة متجاوبة، صلاحيات أقل امتياز — تخدم خمس منصات دفعة واحدة، وأن إهمالها يتضاعف أثره بالقدر نفسه.",
            "لكن «مشروع واحد» لا يعني «لا فروق»: كل منصة لها متطلبات بناء وتوقيع ومتجر ومراجعة، والجوال له قيود صلاحيات ودورة حياة مختلفة. الكورس يبني سطح المكتب أولًا بعمق، ثم يخصّص دروسًا للتغليف والتوقيع والتحديثات والجوال، حتى تخرج بخريطة إنتاج كاملة لا بعرض تجريبي يعمل على جهازك فقط.",
          ],
          en: [
            "Version 2 unified what was separate: the same project targets Windows, macOS, Linux, Android, and iOS, with a broad official plugin system (files, dialogs, notifications, updates, SQL…) and an explicit per-window capabilities permission system. Your early decisions—narrow commands, responsive UI, least-privilege permissions—serve five platforms at once, and neglecting them multiplies the damage just as much.",
            "But 'one project' does not mean 'no differences': each platform has build, signing, store, and review requirements, and mobile has different permission and lifecycle constraints. The course builds desktop deeply first, then dedicates lessons to bundling, signing, updates, and mobile, so you leave with a complete production map, not a demo that only runs on your machine.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "productName": "Sanad Notes",\n  "version": "0.1.0",\n  "identifier": "com.sanad.notes",\n  "app": {\n    "windows": [{ "title": "Sanad Notes", "width": 1000, "height": 700 }]\n  }\n}',
          expectedOutput: "$ pnpm tauri dev\nتُفتح نافذة بعنوان Sanad Notes بمقاس 1000×700",
          explanation: {
            ar: "ملف `tauri.conf.json` هو بطاقة هوية التطبيق: الاسم والمعرّف الفريد والنوافذ؛ سنفصّله في الدرس التالي.",
            en: "tauri.conf.json is the app's identity card: name, unique identifier, and windows; we detail it next lesson.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنقل عادات `Electron` كما هي",
            en: "Warning: do not carry Electron habits over unchanged",
          },
          body: {
            ar: "من جاء من `Electron` سيفتقد `Node.js` في الواجهة و`ipcMain` الحر؛ هنا كل قدرة نظام تمر بنواة `Rust` وصلاحية معلنة. من يقاوم النموذج سيبني أوامر واسعة خطرة؛ ومن يتبناه يكسب الأمان والحجم معًا.",
            en: "Coming from Electron you will miss Node.js in the UI and free-form ipcMain; here every system capability passes through the Rust core and a declared permission. Resist the model and you build broad, dangerous commands; adopt it and you gain security and size together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: افتراض تطابق محركات `WebView`",
          en: "Trap: assuming WebView engines match",
        },
        body: {
          ar: "ميزة تعمل على `WebView2` قد تغيب عن `WKWebView` أقدم أو `WebKitGTK`. ابنِ بمعايير مستقرة، ووفّر بدائل (`fallbacks`)، واختبر على المنصات المستهدفة فعلًا قبل الإطلاق لا بعده.",
          en: "A feature working on WebView2 may be missing on an older WKWebView or WebKitGTK. Build on stable standards, provide fallbacks, and test on target platforms before launch, not after.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ظن أن «آمن افتراضيًا» يعني إهمال الصلاحيات",
          en: "Security trap: thinking 'secure by default' means ignoring permissions",
        },
        body: {
          ar: "النموذج يمنحك الأدوات لا القرارات: صلاحية ملفات بلا نطاق أو أمر تنفيذ عام يلغي الحماية. راجع ملفات `Capabilities` كما تراجع كود المصادقة.",
          en: "The model gives you tools, not decisions: an unscoped file permission or a general execute command cancels the protection. Review capability files like you review authentication code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اختيار الإطار بالحماس لا بالقيود",
          en: "Trap: choosing the framework by enthusiasm, not constraints",
        },
        body: {
          ar: "إن كان منتجك يحتاج محركًا مضمونًا أو تكامل نظام عميقًا، فـ`Tauri` اختيار خاطئ مهما صغُر حجمه. اكتب قيودك الحاكمة أولًا ثم اختر، كما في جدول القرار.",
          en: "If your product needs a guaranteed engine or deep OS integration, Tauri is the wrong choice however small it is. Write your governing constraints first, then choose, as in the decision table.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ارسم حدّ الثقة لتطبيق من اختيارك",
          en: "Exercise 1: draw the trust boundary for an app of your choice",
        },
        prompt: {
          ar: "اختر تطبيق سطح مكتب تعرفه (مشغّل موسيقى، مدير كلمات مرور، محرّر صور) واكتب قائمتين: ما تفعله الواجهة وحدها، وما يجب أن يمر عبر أوامر نواة — مع اسم أمر مقترح ومدخلاته الضيقة لكل قدرة نظام.",
          en: "Pick a desktop app you know (music player, password manager, photo editor) and write two lists: what the UI does alone, and what must pass through core commands—with a proposed command name and its narrow inputs for each system capability.",
        },
        requirements: {
          ar: [
            "خمس قدرات نظام على الأقل، لكل منها أمر ضيّق الاسم والمدخلات لا أمر عام.",
            "تحديد ما لا يجب أن تصل إليه الواجهة أبدًا (مسارات حرة، أسرار، تنفيذ أوامر).",
            "ملاحظة فرق محرك `WebView` واحد قد يؤثر في هذا التطبيق وكيف تختبره.",
          ],
          en: [
            "At least five system capabilities, each with a narrowly named, narrowly input command—no general command.",
            "State what the UI must never reach (free paths, secrets, command execution).",
            "Note one WebView engine difference that could affect this app and how you would test it.",
          ],
        },
        hint: {
          ar: "اسأل عن كل ميزة: هل تحتاج ملفًا أو نظامًا أو سرًا أو أداءً؟ إن نعم فهي نواة؛ وإن كانت عرضًا وتفاعلًا فهي واجهة.",
          en: "Ask of each feature: does it need a file, the system, a secret, or performance? If yes, core; if display and interaction, UI.",
        },
        solution: {
          language: "rust",
          code: '// مثال حد لقلب مشغل موسيقى:\n#[tauri::command]\nfn play_track(track_id: u64) -> Result<(), String> {\n    // واجهة ترسل معرّفًا، أبدًا مسار ملف حر.\n    if track_id == 0 { return Err("unknown track".into()); }\n    Ok(())\n}\n#[tauri::command]\nfn list_library() -> Vec<String> { vec!["track-1".into()] }\n// Never exposed: read_any_file(path), run_shell(cmd), get_secret()',
          explanation: {
            ar: "الواجهة تتعامل بمعرّفات وأفعال محددة، والنواة وحدها تعرف المسارات والأسرار؛ هذا هو حدّ الثقة عمليًا.",
            en: "The UI deals in IDs and specific actions; only the core knows paths and secrets—that is the trust boundary in practice.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر الإطار لثلاثة سيناريوهات وبرّر بصدق",
          en: "Exercise 2: choose the framework for three scenarios and justify honestly",
        },
        prompt: {
          ar: "لكل سيناريو اختر `Tauri` أو `Electron` أو `Flutter` أو الأصلي مع القيد الحاكم: (أ) أداة مطوّر داخلية بواجهة ويب جاهزة توزَّع على شبكة بطيئة؛ (ب) تطبيق محادثة ضخم يحتاج محركًا واحدًا مضمونًا ومكتبات جاهزة؛ (ج) محرّر فيديو احترافي بتكامل نظام ورسوميات قصوى.",
          en: "For each scenario choose Tauri, Electron, Flutter, or native with the governing constraint: (a) an internal developer tool with a ready web UI distributed over a slow network; (b) a huge chat app needing one guaranteed engine and ready libraries; (c) a professional video editor with deep OS integration and maximum graphics.",
        },
        requirements: {
          ar: [
            "قرار لكل سيناريو مربوط بقيد حاكم واحد واضح لا بقائمة مزايا عامة.",
            "ذكر ثمن الاختيار صراحة في كل حالة (ما الذي تتخلى عنه).",
            "شرط واحد لو تغيّر لانقلب القرار في سيناريو واحد على الأقل.",
          ],
          en: [
            "A decision per scenario tied to one clear governing constraint, not a generic feature list.",
            "State the price of each choice explicitly (what you give up).",
            "One condition that, if changed, would flip the decision in at least one scenario.",
          ],
        },
        hint: {
          ar: "ارجع إلى جدول القرار: الحجم والأمان وإعادة استخدام الويب مقابل ضمان المحرك وعمق التكامل.",
          en: "Return to the decision table: size, security, and web reuse versus engine guarantee and integration depth.",
        },
        solution: {
          language: "text",
          code: "(a) Tauri — ready web UI + slow network: small installer governs;\n    price: test three WebView engines.\n(b) Electron — one guaranteed engine + ecosystem governs;\n    price: ~100MB+ installers and memory.\n(c) Native — deep OS/graphics integration governs;\n    price: separate codebases per platform.",
          explanation: {
            ar: "لا فائز مطلقًا: القيد الحاكم في كل سيناريو يفرض اختيارًا مختلفًا، وهذا هو التفكير المهني.",
            en: "No absolute winner: the governing constraint in each scenario forces a different choice—that is professional thinking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع `Tauri` في المسار: مجال التطبيقات بعد `Rust`، بمتطلبات `Rust` و`HTML/CSS/JavaScript`، لبناء سطح مكتب وجوال بواجهة ويب ونواة أصلية.",
      "المعمارية: نواة `Rust` صغيرة + `WebView` نظام (`WebView2`/`WKWebView`/`WebKitGTK`) + `IPC` مضبوط، مقابل `Chromium` و`Node.js` مضمّنين في `Electron`.",
      "صغر الحجم والذاكرة نتيجة عدم شحن المحرك، وثمنه اختلاف المحركات ووجوب اختبار المنصات فعلًا.",
      "حدّ الثقة: الواجهة معزولة، وكل قدرة نظام تمر بأمر مسجّل وصلاحية معلنة بأقل امتياز.",
      "الاختيار الصادق حسب القيد الحاكم: حجم وأمان وإعادة استخدام ويب مقابل ضمان محرك أو رسم موحّد أو تكامل عميق.",
    ],
    takeawaysEn: [
      "Tauri placement: the applications domain after Rust, requiring Rust plus HTML/CSS/JavaScript, building desktop and mobile with a web UI and native core.",
      "Architecture: a small Rust core plus system WebView (WebView2/WKWebView/WebKitGTK) plus controlled IPC, versus Electron's bundled Chromium and Node.js.",
      "Small size and memory come from not shipping the engine; the price is engine differences and truly testing platforms.",
      "Trust boundary: the UI is isolated, and every system capability passes through a registered command and a declared least-privilege permission.",
      "Choose honestly by the governing constraint: size, security, and web reuse versus engine guarantee, uniform rendering, or deep integration.",
    ],
    glossary: [
      {
        term: "WebView",
        definition: {
          ar: "مكوّن نظام التشغيل الذي يعرض محتوى الويب داخل نافذة التطبيق؛ في `Tauri` يوفره النظام ويحدّثه لا حزمة التطبيق.",
          en: "The OS component rendering web content inside the app window; in Tauri the system provides and updates it, not the app bundle.",
        },
      },
      {
        term: "IPC",
        definition: {
          ar: "اتصال بين العمليات (`Inter-Process Communication`): الجسر الذي تعبره استدعاءات الواجهة إلى النواة وردودها وأحداثها.",
          en: "Inter-process communication: the bridge across which UI calls reach the core, and replies and events return.",
        },
      },
      {
        term: "Core (النواة)",
        definition: {
          ar: "جزء التطبيق المكتوب بـ`Rust`: الأوامر والصلاحيات ودورة الحياة وكل قدرة نظام.",
          en: "The Rust part of the app: commands, permissions, lifecycle, and every system capability.",
        },
      },
      {
        term: "Capability",
        definition: {
          ar: "ملف صلاحيات يعلن أي نافذة تملك أي أذونات وبأي نطاق؛ أساس نموذج أمان `Tauri 2`.",
          en: "A permission file declaring which window holds which permissions and with what scope; the basis of Tauri 2's security model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-mental-model-demo.rs — منطق نواة Rust كما يعيش داخل Tauri
// في المشروع الحقيقي تُسجَّل الدالة أمرًا بـ #[tauri::command] وتستدعيها الواجهة.
// هنا تُشغَّل وحدها: rustc demo.rs -o demo && ./demo
fn save_note(title: &str, body: &str) -> Result<String, String> {
    // النواة تقرر: الواجهة تطلب فقط ولا تلمس النظام مباشرة
    if title.contains("..") {
        return Err("invalid title".to_string());
    }
    Ok(format!("saved '{title}' ({} bytes)", body.len()))
}

fn main() {
    println!("{:?}", save_note("ideas", "small core"));
    println!("{:?}", save_note("../etc/passwd", "x"));
    println!("tauri installer: a few MB; electron: 100MB+");
}
// المخرج المتوقع:
// Ok("saved 'ideas' (10 bytes)")
// Err("invalid title")
// tauri installer: a few MB; electron: 100MB+`,
    quiz: [
      {
        questionAr:
          "فريق لديه واجهة ويب ناضجة ومنطق ملفات حساس، ويوزّع على شبكة بطيئة، ويريد مثبّتًا صغيرًا. ما الاختيار الأرجح ولماذا؟",
        questionEn:
          "A team has a mature web UI and sensitive file logic, distributes over a slow network, and wants a small installer. What is the likely choice and why?",
        optionsAr: [
          "`Tauri`: إعادة استخدام الواجهة، نواة `Rust` للملفات، وحجم صغير لعدم شحن المحرك",
          "`Electron` لأنه الأصغر حجمًا دائمًا",
          "الأصلي لكل منصة لأن الواجهة جاهزة أصلًا",
          "`Flutter` لأنه يعيد استخدام كود الويب كما هو",
        ],
        optionsEn: [
          "Tauri: UI reuse, a Rust core for files, and small size from not shipping the engine",
          "Electron because it is always the smallest",
          "Native per platform because the UI is already ready",
          "Flutter because it reuses web code as-is",
        ],
        answer: 0,
        explanationAr:
          "القيود الحاكمة — واجهة جاهزة وحجم صغير ومنطق نظام — هي بالضبط موطن قوة `Tauri`.",
        explanationEn:
          "The governing constraints—ready UI, small size, system logic—are exactly Tauri's home ground.",
      },
      {
        questionAr:
          "ميزة `CSS` حديثة تعمل على `Windows` وتتعثر على `macOS` في تطبيق `Tauri`. ما التفسير الأرجح؟",
        questionEn:
          "A modern CSS feature works on Windows but stumbles on macOS in a Tauri app. What is the likeliest explanation?",
        optionsAr: [
          "خطأ في نواة `Rust` يمنع `CSS` على `macOS`",
          "اختلاف محرك `WebView`: `WebView2` (`Chromium`) مقابل `WKWebView` (`WebKit`)",
          "`Tauri` لا يدعم `CSS` الحديث إطلاقًا",
          "المثبّت ناقص ويحتاج إعادة بناء",
        ],
        optionsEn: [
          "A Rust core bug blocking CSS on macOS",
          "Different WebView engines: WebView2 (Chromium) versus WKWebView (WebKit)",
          "Tauri does not support modern CSS at all",
          "The installer is incomplete and needs rebuilding",
        ],
        answer: 1,
        explanationAr:
          "ثمن عدم شحن المحرك هو اختلاف المحركات؛ الحل معايير مستقرة وبدائل واختبار منصات.",
        explanationEn:
          "The price of not shipping the engine is engine differences; the fix is stable standards, fallbacks, and platform testing.",
      },
      {
        questionAr:
          "ثغرة `XSS` في واجهة تطبيق `Tauri` بصلاحيات ضيقة. ما أسوأ أثر متوقع عادة؟",
        questionEn:
          "An XSS flaw in a Tauri app UI with narrow permissions. What is the usual worst expected impact?",
        optionsAr: [
          "قراءة أي ملف على الجهاز فورًا",
          "تنفيذ أوامر نظام بصلاحيات المدير",
          "محصور بما تسمح به الأوامر والصلاحيات المعلنة، لا قراءة القرص كله تلقائيًا",
          "حذف نظام التشغيل نفسه",
        ],
        optionsEn: [
          "Reading any file on the device immediately",
          "Running system commands with admin rights",
          "Confined to what declared commands and permissions allow, not automatically reading the whole disk",
          "Deleting the operating system itself",
        ],
        answer: 2,
        explanationAr:
          "حدّ الثقة يحصر الضرر في سطح الأوامر والصلاحيات، ولهذا ضيقها قرار أمني حقيقي.",
        explanationEn:
          "The trust boundary confines damage to the command/permission surface, which is why narrowing it is a real security decision.",
      },
      {
        questionAr:
          "منتج يحتاج محرك متصفح واحدًا متطابقًا مضمونًا على كل الأجهزة مهما كبر الحجم. ما القرار الصادق؟",
        questionEn:
          "A product needs one identical, guaranteed browser engine on every device whatever the size. What is the honest decision?",
        optionsAr: [
          "اختيار `Tauri` لأنه يضمّن `Chromium` أيضًا",
          "اختيار `Tauri` وإجبار المستخدمين على تحديث أنظمتهم",
          "بناء متصفح خاص من الصفر",
          "اختيار `Electron` وقبول حجم المثبّت مقابل ضمان المحرك",
        ],
        optionsEn: [
          "Choose Tauri because it also bundles Chromium",
          "Choose Tauri and force users to update their systems",
          "Build a custom browser from scratch",
          "Choose Electron and accept installer size in exchange for the engine guarantee",
        ],
        answer: 3,
        explanationAr:
          "حين يكون ضمان المحرك هو القيد الحاكم، يفوز من يشحن المحرك ويدفع ثمن الحجم.",
        explanationEn:
          "When engine guarantee is the governing constraint, whoever ships the engine wins and pays the size price.",
      },
    ],
  },
  {
    slug: "tauri-setup-cli-project",
    titleAr:
      "إعداد المشروع و`CLI`: من `create-tauri-app` إلى تشغيل أول نافذة وفهم تشريح المشروع",
    titleEn:
      "Project setup and the CLI: from create-tauri-app to running your first window and understanding the project anatomy",
    summaryAr:
      "نبني أول مشروع `Tauri 2` حقيقي: متطلبات النظام لكل منصة، إنشاء المشروع بـ`create-tauri-app` مع إطار واجهة و`TypeScript`، تشريح المجلدين (`src` للواجهة و`src-tauri` للنواة)، أوامر `CLI` اليومية (`dev` و`build` و`info` و`add`)، وملف `tauri.conf.json` بوصفه عقد الهوية والنوافذ والبناء. الهدف أن تعرف أين يعيش كل شيء ولماذا، وأن تشخّص أعطال الإعداد الشائعة من رسائلها بدل التخمين، قبل أن نكتب أي منطق.",
    summaryEn:
      "We build the first real Tauri 2 project: system prerequisites per platform, creating the project with create-tauri-app with a UI framework and TypeScript, the anatomy of the two folders (src for the UI, src-tauri for the core), everyday CLI commands (dev, build, info, add), and tauri.conf.json as the identity, windows, and build contract. The goal is knowing where everything lives and why, and diagnosing common setup failures from their messages instead of guessing, before writing any logic.",
    duration: "100 دقيقة",
    source: "https://v2.tauri.app/start/prerequisites/",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني وحدّ الثقة؛ و`Rust` و`Cargo` من كورس `Rust`، و`Node.js` ومدير حزم من كورسات الويب.",
      "جهاز تطوير واحد على الأقل (`Windows` أو `macOS` أو `Linux`) بصلاحية تثبيت أدوات بناء النظام.",
      "فهم أن البناء لكل منصة يتم على نظامها عادة؛ الإعداد هنا لمنصتك، والتغليف متعدد المنصات في وحدة الإنتاج.",
    ],
    prerequisitesEn: [
      "The previous lesson: mental model and trust boundary; Rust and Cargo from the Rust course, Node.js and a package manager from the web courses.",
      "At least one development machine (Windows, macOS, or Linux) with permission to install system build tools.",
      "Understanding that building for each platform normally happens on that OS; setup here is for your platform, multi-platform bundling is in the production unit.",
    ],
    objectivesAr: [
      "تثبيت متطلبات النظام الصحيحة لمنصتك والتحقق منها بـ`tauri info`.",
      "إنشاء مشروع بـ`create-tauri-app` واختيار إطار واجهة ومدير حزم بوعي.",
      "شرح تشريح المشروع: `src` و`src-tauri` وملفات `Cargo.toml` و`tauri.conf.json` و`capabilities`.",
      "استخدام أوامر `CLI` الأساسية: `dev` و`build` و`info` و`add` و`icon`.",
      "تشخيص أعطال الإعداد الشائعة: أدوات بناء ناقصة، `WebView` غائب، منفذ تطوير مشغول.",
    ],
    objectivesEn: [
      "Install the correct system prerequisites for your platform and verify them with tauri info.",
      "Create a project with create-tauri-app, consciously choosing a UI framework and package manager.",
      "Explain the project anatomy: src, src-tauri, Cargo.toml, tauri.conf.json, and capabilities.",
      "Use the core CLI commands: dev, build, info, add, and icon.",
      "Diagnose common setup failures: missing build tools, absent WebView, busy dev port.",
    ],
    explanationAr: [
      "متطلبات النظام هي حيث يتعثر المبتدئون، لأن `Tauri` يبني ثنائيًا أصليًا لا صفحة ويب: على `Windows` تحتاج `Microsoft C++ Build Tools` و`WebView2` (موجود عادة في `Windows 10/11` الحديث) و`Rust` عبر `rustup`؛ وعلى `macOS` تحتاج `Xcode Command Line Tools`؛ وعلى `Linux` حزم نظام مثل `libwebkit2gtk-4.1-dev` و`build-essential` و`libssl-dev` وأخواتها حسب التوزيعة. وفوقها `Node.js` لأدوات الواجهة و`CLI`. لا تحفظ القوائم: وثائق المتطلبات الرسمية لكل منصة هي المرجع، وأمر `tauri info` يفحص بيئتك ويخبرك بما ينقص بالضبط.",
      "إنشاء المشروع بأداة `create-tauri-app` تفاعليًا: تختار اسم المشروع ومدير الحزم (`pnpm` مثلًا) وإطار الواجهة (`React` أو `Vue` أو `Svelte` أو `Vanilla`…) ولغة `TypeScript`. الناتج مشروعان متعاونان في مجلد واحد: واجهة ويب عادية بأدواتها (`Vite` غالبًا) في الجذر و`src`، ونواة `Rust` في `src-tauri`. هذه الثنائية مقصودة: كل جانب بأدواته القياسية، و`CLI` هو المنسّق الذي يشغّلهما معًا في التطوير ويجمعهما في مثبّت واحد في الإنتاج.",
      "تشريح `src-tauri` يستحق الحفظ: `Cargo.toml` يعلن اعتماديات النواة (`tauri` والإضافات) وميزاتها (`features`)؛ و`src/main.rs` نقطة دخول رقيقة تستدعي `lib.rs` حيث يعيش `Builder` والأوامر (فصل يخدم الجوال لاحقًا)؛ و`tauri.conf.json` عقد الهوية والنوافذ والبناء والتغليف؛ ومجلد `capabilities` ملفات الصلاحيات لكل نافذة؛ ومجلد `icons` أيقونات كل المنصات. حين يحدث عطل، اسأل: أي ملف من هؤلاء يملك هذا القرار؟ ستجد الجواب دائمًا تقريبًا.",
      "دورة العمل اليومية بأوامر قليلة: `pnpm tauri dev` يشغّل خادم واجهة التطوير ويبني النواة ويفتح النافذة مع إعادة تحميل حية للواجهة وإعادة بناء للنواة عند تغيير `Rust`؛ و`pnpm tauri build` ينتج مثبّت منصتك في `src-tauri/target/release/bundle`؛ و`pnpm tauri info` يشخّص البيئة؛ و`pnpm tauri add <plugin>` يثبّت إضافة بجانبيها (`Rust` و`JavaScript`) ويهيئها؛ و`pnpm tauri icon` يولّد كل مقاسات الأيقونات من صورة واحدة. أتقن هذه الخمسة وستغطي تسعين بالمئة من يومك.",
    ],
    explanationEn: [
      "System prerequisites are where beginners stumble, because Tauri builds a native binary, not a web page: on Windows you need Microsoft C++ Build Tools and WebView2 (usually present on modern Windows 10/11) plus Rust via rustup; on macOS, Xcode Command Line Tools; on Linux, system packages such as libwebkit2gtk-4.1-dev, build-essential, libssl-dev, and friends per distribution. On top, Node.js for UI tooling and the CLI. Do not memorize lists: the official per-platform prerequisites docs are the reference, and tauri info inspects your environment and tells you exactly what is missing.",
      "Project creation uses create-tauri-app interactively: you choose the project name, package manager (pnpm, say), UI framework (React, Vue, Svelte, Vanilla…), and TypeScript. The result is two cooperating projects in one folder: an ordinary web UI with its tooling (usually Vite) at the root and src, and a Rust core in src-tauri. This duality is deliberate: each side with its standard tools, and the CLI is the coordinator that runs them together in development and joins them into one installer in production.",
      "The src-tauri anatomy is worth memorizing: Cargo.toml declares core dependencies (tauri and plugins) and their features; src/main.rs is a thin entry point calling lib.rs, where the Builder and commands live (a split that serves mobile later); tauri.conf.json is the identity, windows, build, and bundling contract; the capabilities folder holds permission files per window; and icons holds every platform's icons. When something breaks, ask: which of these files owns this decision? You will almost always find the answer.",
      "The daily loop is a few commands: pnpm tauri dev runs the UI dev server, builds the core, and opens the window with live UI reload and core rebuilds on Rust changes; pnpm tauri build produces your platform's installer under src-tauri/target/release/bundle; pnpm tauri info diagnoses the environment; pnpm tauri add <plugin> installs a plugin on both sides (Rust and JavaScript) and wires it; and pnpm tauri icon generates all icon sizes from one image. Master these five and you cover ninety percent of your day.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر إلى نافذة تعمل",
          en: "From zero to a working window",
        },
        paragraphs: {
          ar: [
            "الترتيب الصحيح يوفّر ساعات: ثبّت متطلبات النظام أولًا، ثم `Rust` و`Node.js`، ثم أنشئ المشروع، ثم شغّل. من يعكس الترتيب يقضي يومه يطارد رسائل مترجم `C++` غامضة سببها أداة بناء ناقصة لا كوده. ووثّق بيئتك بـ`tauri info` قبل طلب المساعدة من أي أحد؛ نصف أسئلة الدعم تُحل بقراءة مخرجاته.",
            "اختيار إطار الواجهة قرار فريق لا قرار `Tauri`: الإطار لا يهتم، لأن الواجهة عنده ملفات ويب. اختر ما يتقنه فريقك (`React` و`TypeScript` في أمثلة الكورس) ولا تتعلم إطارًا جديدًا وإطار سطح مكتب في وقت واحد إن استطعت.",
          ],
          en: [
            "The right order saves hours: install system prerequisites first, then Rust and Node.js, then create the project, then run. Reverse it and you spend a day chasing cryptic C++ compiler messages whose cause is a missing build tool, not your code. And document your environment with tauri info before asking anyone for help; half of support questions are solved by reading its output.",
            "Choosing the UI framework is a team decision, not Tauri's: the framework does not care, because to it the UI is web files. Choose what your team masters (React and TypeScript in this course's examples) and do not learn a new UI framework and a desktop framework simultaneously if you can avoid it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# 1) Prerequisites per OS: https://v2.tauri.app/start/prerequisites/\n# 2) Create the project (interactive: framework + TypeScript)\npnpm create tauri-app@latest sanad-notes\ncd sanad-notes\npnpm install\n# 3) Diagnose the environment, then run\npnpm tauri info\npnpm tauri dev",
          explanation: {
            ar: "ثلاث خطوات بترتيبها: متطلبات، إنشاء، تشخيص ثم تشغيل؛ `tauri info` قبل `dev` عادة المحترفين.",
            en: "Three steps in order: prerequisites, create, diagnose then run; tauri info before dev is the professional habit.",
          },
          expectedOutput:
            "✔ Rust stable, Node.js, WebView2 found — opening window…",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثبّت إصدارات الأدوات في المشروع",
            en: "Tip: pin tool versions in the project",
          },
          body: {
            ar: "وثّق إصدار `Rust` (`rust-toolchain.toml`) و`Node.js` ومدير الحزم في المستودع؛ «يعمل على جهازي» في تطبيقات سطح المكتب غالبًا اختلاف أدوات بناء لا اختلاف كود.",
            en: "Document the Rust version (rust-toolchain.toml), Node.js, and package manager in the repo; 'works on my machine' in desktop apps is usually build-tool drift, not code drift.",
          },
        },
      },
      {
        title: {
          ar: "تشريح المشروع: أين يعيش كل قرار؟",
          en: "Project anatomy: where does each decision live?",
        },
        paragraphs: {
          ar: [
            "حين تفهم التشريح تتوقف عن البحث العشوائي: عنوان النافذة وحجمها في `tauri.conf.json`؛ أمر جديد في `lib.rs` وتسجيله في `generate_handler!`؛ إضافة جديدة في `Cargo.toml` و`package.json` وصلاحيتها في `capabilities`؛ شكل الواجهة في `src`. كل عطل أو ميزة له بيت واحد واضح، والجدول التالي خريطتك.",
            "فصل `main.rs` عن `lib.rs` ليس شكليًا: على الجوال تُستدعى النواة كمكتبة من غلاف أصلي، فمنطقك كله في `lib.rs` يجعل الانتقال للجوال لاحقًا بلا إعادة هيكلة. اكتب في `lib.rs` من اليوم الأول.",
          ],
          en: [
            "Once you understand the anatomy you stop searching randomly: window title and size in tauri.conf.json; a new command in lib.rs registered in generate_handler!; a new plugin in Cargo.toml and package.json with its permission in capabilities; UI appearance in src. Every bug or feature has one clear home, and the following table is your map.",
            "The main.rs/lib.rs split is not cosmetic: on mobile the core is invoked as a library from a native shell, so keeping all logic in lib.rs makes the later mobile move restructure-free. Write in lib.rs from day one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "sanad-notes/\n├─ src/                  # واجهة ويب (React + TypeScript)\n├─ package.json          # اعتماديات واجهة + @tauri-apps/api + CLI\n├─ vite.config.ts        # خادم تطوير (منفذ ثابت لـTauri)\n└─ src-tauri/\n   ├─ Cargo.toml         # اعتماديات Rust: tauri + إضافات + ميزات\n   ├─ tauri.conf.json    # هوية، نوافذ، بناء، حزمة\n   ├─ capabilities/      # ملفات إذن لكل نافذة\n   ├─ icons/             # أيقونات منصة مولّدة\n   └─ src/\n      ├─ main.rs         # دخول رشيق: ينادي lib::run()\n      └─ lib.rs          # Builder, commands, plugins",
          expectedOutput: "بنية المشروع: src/ للواجهة وsrc-tauri/ لنواة Rust\n(Cargo.toml وtauri.conf.json وcapabilities/ وicons/ وsrc/main.rs وlib.rs)",
          explanation: {
            ar: "مجلدان وعالمان: واجهة ويب قياسية ونواة `Rust` قياسية، و`CLI` ينسّق بينهما.",
            en: "Two folders, two worlds: a standard web UI and a standard Rust core, coordinated by the CLI.",
          },
        },
        table: {
          title: {
            ar: "خريطة الملفات: القرار وبيته",
            en: "File map: the decision and its home",
          },
          headers: {
            ar: ["القرار", "البيت", "مثال", "خطأ شائع"],
            en: ["Decision", "Home", "Example", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "اسم التطبيق ونوافذه",
                "`tauri.conf.json`",
                "`productName` و`app.windows`",
                "تعديل عنوان `HTML` فقط",
              ],
              cellsEn: [
                "App name and windows",
                "tauri.conf.json",
                "productName and app.windows",
                "Editing only the HTML title",
              ],
            },
            {
              cellsAr: [
                "قدرة نظام جديدة",
                "`lib.rs` + تسجيل",
                "أمر في `generate_handler!`",
                "كتابة الأمر ونسيان تسجيله",
              ],
              cellsEn: [
                "A new system capability",
                "lib.rs + registration",
                "A command in generate_handler!",
                "Writing the command, forgetting to register it",
              ],
            },
            {
              cellsAr: [
                "إضافة رسمية",
                "`Cargo.toml` + `package.json` + `capabilities`",
                "`tauri add fs`",
                "تثبيت جانب واحد فقط",
              ],
              cellsEn: [
                "An official plugin",
                "Cargo.toml + package.json + capabilities",
                "tauri add fs",
                "Installing only one side",
              ],
            },
            {
              cellsAr: [
                "شكل الواجهة وتفاعلها",
                "`src`",
                "مكونات `React`",
                "وضع منطق نظام في الواجهة",
              ],
              cellsEn: [
                "UI look and interaction",
                "src",
                "React components",
                "Putting system logic in the UI",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `identifier` قرار لا يُغيَّر بخفة",
            en: "Note: the identifier is not changed lightly",
          },
          body: {
            ar: "معرّف التطبيق (`com.sanad.notes`) يحدد مجلدات بياناته وهويته عند النظام والمتاجر؛ تغييره بعد الإطلاق يعني تطبيقًا «جديدًا» ببيانات منفصلة. اختره صحيحًا من أول يوم.",
            en: "The app identifier (com.sanad.notes) determines its data folders and identity to the OS and stores; changing it after launch means a 'new' app with separate data. Choose it right on day one.",
          },
        },
      },
      {
        title: {
          ar: "`tauri.conf.json`: عقد الهوية والبناء",
          en: "tauri.conf.json: the identity and build contract",
        },
        paragraphs: {
          ar: [
            "الملف أربعة أقسام ذهنية: الهوية (`productName` و`version` و`identifier`)، والبناء (`build.beforeDevCommand` و`devUrl` و`beforeBuildCommand` و`frontendDist`)، والتطبيق (`app.windows` و`app.security`)، والتغليف (`bundle`). قسم البناء هو الجسر بين العالمين: يخبر `CLI` كيف يشغّل خادم واجهتك في التطوير وأين يجد ناتجها المبني في الإنتاج، فأي خلل «نافذة بيضاء» يبدأ فحصه من هنا ومن منفذ `devUrl`.",
            "الملف يُتحقق منه بمخطط (`$schema`) في محررك، فاستفد من الإكمال والتحقق الفوري بدل حفظ أسماء الحقول. وتذكّر أن الإعدادات يمكن أن تتفرع لكل منصة بملفات مثل `tauri.windows.conf.json` تُدمج فوق الأساسي — مفيد حين تختلف النوافذ أو التغليف بين الأنظمة.",
          ],
          en: [
            "The file has four mental sections: identity (productName, version, identifier), build (build.beforeDevCommand, devUrl, beforeBuildCommand, frontendDist), app (app.windows, app.security), and bundle. The build section is the bridge between the worlds: it tells the CLI how to run your UI dev server and where to find its built output in production, so any 'white window' failure starts inspection here and at the devUrl port.",
            "The file is validated by a schema ($schema) in your editor, so use completion and instant validation instead of memorizing field names. And settings can branch per platform with files like tauri.windows.conf.json merged over the base—useful when windows or bundling differ across systems.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "$schema": "https://schema.tauri.app/config/2",\n  "productName": "Sanad Notes",\n  "version": "0.1.0",\n  "identifier": "com.sanad.notes",\n  "build": {\n    "beforeDevCommand": "pnpm dev",\n    "devUrl": "http://localhost:1420",\n    "beforeBuildCommand": "pnpm build",\n    "frontendDist": "../dist"\n  },\n  "app": {\n    "windows": [{ "title": "Sanad Notes", "width": 1000, "height": 700 }]\n  },\n  "bundle": { "active": true, "targets": "all" }\n}',
          expectedOutput: "$ pnpm tauri dev\nيُشغَّل pnpm dev ثم تُفتح النافذة على http://localhost:1420\n$ pnpm tauri build\nيُبنى ../dist ثم تُغلَّف حزم كل الأهداف",
          explanation: {
            ar: "الهوية والبناء والنوافذ والتغليف في عقد واحد؛ `devUrl` و`frontendDist` هما جسر الواجهة.",
            en: "Identity, build, windows, and bundling in one contract; devUrl and frontendDist are the UI bridge.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: النافذة البيضاء ليست لغزًا",
            en: "Warning: the white window is not a mystery",
          },
          body: {
            ar: "أشهر أسبابها: خادم الواجهة لم يعمل، أو منفذ `devUrl` لا يطابق إعداد `Vite`، أو خطأ `JavaScript` مبكر. افتح أدوات المطوّر في النافذة واقرأ وحدة التحكم قبل تغيير أي شيء.",
            en: "Its most common causes: the UI dev server did not run, the devUrl port mismatches the Vite config, or an early JavaScript error. Open devtools in the window and read the console before changing anything.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تخطي متطلبات النظام والبدء بالكود",
          en: "Trap: skipping system prerequisites and starting with code",
        },
        body: {
          ar: "رسائل مترجم `C++` أو رابط (`linker`) غامضة تعني غالبًا أداة بناء ناقصة. شغّل `tauri info` أولًا وأصلح البيئة قبل لمس الكود.",
          en: "Cryptic C++ compiler or linker messages usually mean a missing build tool. Run tauri info first and fix the environment before touching code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: منفذ تطوير متغير يكسر `devUrl`",
          en: "Trap: a drifting dev port breaks devUrl",
        },
        body: {
          ar: "إن اختار `Vite` منفذًا آخر عند انشغال المنفذ، فتحت النافذة على لا شيء. ثبّت المنفذ بـ`strictPort: true` في إعداد `Vite` كما يفعل القالب.",
          en: "If Vite picks another port when busy, the window opens on nothing. Pin the port with strictPort: true in the Vite config, as the template does.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: معرّف تطبيق مستعار أو عام",
          en: "Security trap: a borrowed or generic app identifier",
        },
        body: {
          ar: "معرّف مثل `com.example.app` في الإنتاج يصطدم بتطبيقات أخرى ويخلط مجلدات البيانات. استخدم نطاقًا تملكه بصيغة معكوسة من أول إصدار.",
          en: "An identifier like com.example.app in production collides with other apps and mixes data folders. Use a domain you own, reversed, from the first release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أنشئ مشروعك وشخّص بيئتك",
          en: "Exercise 1: create your project and diagnose your environment",
        },
        prompt: {
          ar: "أنشئ مشروع `Tauri` بإطار واجهتك المفضل و`TypeScript`، شغّله، ثم غيّر عنوان النافذة وحجمها من `tauri.conf.json` وأعد التشغيل لإثبات أنك تعرف بيت القرار.",
          en: "Create a Tauri project with your preferred UI framework and TypeScript, run it, then change the window title and size from tauri.conf.json and rerun to prove you know the decision's home.",
        },
        requirements: {
          ar: [
            "مخرجات `tauri info` نظيفة أو موثّقة النواقص مع إصلاحها.",
            "نافذة تعمل بعنوان وحجم من اختيارك عبر الإعداد لا عبر `HTML`.",
            "شرح بجملة واحدة لدور كل من `lib.rs` و`capabilities` و`frontendDist`.",
          ],
          en: [
            "Clean tauri info output, or documented gaps with their fixes.",
            "A working window with your chosen title and size via config, not HTML.",
            "A one-sentence explanation of the role of lib.rs, capabilities, and frontendDist.",
          ],
        },
        hint: {
          ar: "اتبع ترتيب الدرس: متطلبات، إنشاء، `info`، `dev`؛ وعدّل حقلًا واحدًا في كل مرة.",
          en: "Follow the lesson order: prerequisites, create, info, dev; change one field at a time.",
        },
        solution: {
          language: "bash",
          code: "pnpm create tauri-app@latest my-app   # اختر إطارًا + TypeScript\ncd my-app && pnpm install\npnpm tauri info    # أصلح أي شيء يعلّمه أولًا\npnpm tauri dev     # نافذة تفتح بإعادة تحميل حية\n# عدّل tauri.conf.json: app.windows[0].title / width / height\npnpm tauri dev     # prove the config owns the window",
          explanation: {
            ar: "الإنشاء والتشخيص والتشغيل ثم تعديل إعداد واحد وإثبات أثره: دورة تعلم كاملة في دقائق.",
            en: "Create, diagnose, run, then change one setting and prove its effect: a full learning loop in minutes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شخّص ثلاثة أعطال إعداد من رسائلها",
          en: "Exercise 2: diagnose three setup failures from their messages",
        },
        prompt: {
          ar: "لكل عطل حدّد السبب الأرجح والإصلاح: (أ) خطأ رابط `linker` عند أول بناء على `Windows`؛ (ب) نافذة بيضاء وخادم الواجهة يعمل على منفذ مختلف؛ (ج) أمر `invoke` يرد بأن الأمر غير موجود رغم كتابته في `Rust`.",
          en: "For each failure name the likeliest cause and fix: (a) a linker error on first Windows build; (b) a white window while the UI server runs on a different port; (c) invoke replies the command does not exist despite writing it in Rust.",
        },
        requirements: {
          ar: [
            "سبب وإصلاح لكل عطل مربوطان بملف أو أداة محددة.",
            "أمر تشخيص واحد على الأقل (`tauri info` أو أدوات المطوّر) قبل الإصلاح.",
            "قاعدة وقاية تمنع تكرار كل عطل في فريقك.",
          ],
          en: [
            "A cause and fix per failure tied to a specific file or tool.",
            "At least one diagnostic step (tauri info or devtools) before the fix.",
            "A prevention rule stopping each failure recurring on your team.",
          ],
        },
        hint: {
          ar: "ارجع إلى خريطة الملفات: أدوات البناء، `devUrl`، وتسجيل `generate_handler!`.",
          en: "Return to the file map: build tools, devUrl, and generate_handler! registration.",
        },
        solution: {
          language: "text",
          code: "(a) Missing C++ Build Tools -> install them; verify with tauri info.\n(b) devUrl port != Vite port -> pin strictPort and match devUrl.\n(c) Command written but not registered -> add it to\n    tauri::generate_handler![...] in lib.rs.",
          explanation: {
            ar: "كل عطل له بيت: البيئة، أو عقد البناء، أو تسجيل الأوامر؛ التشخيص يبدأ من الخريطة لا من التخمين.",
            en: "Every failure has a home: environment, build contract, or command registration; diagnosis starts from the map, not guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متطلبات النظام أولًا ثم `Rust` و`Node.js`؛ و`tauri info` مرجع تشخيص البيئة قبل أي تخمين.",
      "`create-tauri-app` ينتج عالمين متعاونين: واجهة ويب قياسية في `src` ونواة `Rust` في `src-tauri` ينسّقهما `CLI`.",
      "التشريح: `Cargo.toml` للاعتماديات، `lib.rs` للمنطق والأوامر، `tauri.conf.json` للهوية والنوافذ والبناء، `capabilities` للصلاحيات.",
      "الأوامر الخمسة اليومية: `dev` و`build` و`info` و`add` و`icon`.",
      "`identifier` ومنفذ التطوير الثابت قراران مبكران يصعب أو يزعج تغييرهما لاحقًا.",
    ],
    takeawaysEn: [
      "System prerequisites first, then Rust and Node.js; tauri info is the environment diagnosis reference before any guessing.",
      "create-tauri-app produces two cooperating worlds: a standard web UI in src and a Rust core in src-tauri, coordinated by the CLI.",
      "Anatomy: Cargo.toml for dependencies, lib.rs for logic and commands, tauri.conf.json for identity/windows/build, capabilities for permissions.",
      "The five daily commands: dev, build, info, add, and icon.",
      "The identifier and a pinned dev port are early decisions that are hard or annoying to change later.",
    ],
    glossary: [
      {
        term: "CLI",
        definition: {
          ar: "واجهة سطر أوامر `Tauri` (`@tauri-apps/cli`): تشغيل التطوير والبناء والإضافات والأيقونات والتشخيص.",
          en: "Tauri's command-line interface (@tauri-apps/cli): dev, build, plugins, icons, and diagnostics.",
        },
      },
      {
        term: "frontendDist",
        definition: {
          ar: "مسار ناتج بناء الواجهة الذي تضمّنه النواة في التطبيق الإنتاجي.",
          en: "Path to the built UI output the core embeds in the production app.",
        },
      },
      {
        term: "devUrl",
        definition: {
          ar: "عنوان خادم واجهة التطوير الذي تفتحه النافذة أثناء `tauri dev`.",
          en: "The UI dev-server address the window opens during tauri dev.",
        },
      },
      {
        term: "identifier",
        definition: {
          ar: "معرّف التطبيق الفريد بصيغة نطاق معكوسة؛ يحدد هويته ومجلدات بياناته عند النظام.",
          en: "The app's unique reverse-domain identifier; defines its identity and data folders to the OS.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-setup-cli-project-demo.rs — فحص إعداد كما يفعله tauri info
// التشغيل: rustc demo.rs -o demo && ./demo
fn main() {
    let steps = [
        "check prerequisites (tauri info)",
        "start UI dev server on http://localhost:1420",
        "build Rust core (cargo)",
        "open WebView window -> devUrl",
    ];
    for (index, step) in steps.iter().enumerate() {
        println!("{}. {step}", index + 1);
    }
    println!("identity: Sanad Notes / com.sanad.notes");
}
// المخرج المتوقع:
// 1. check prerequisites (tauri info)
// 2. start UI dev server on http://localhost:1420
// 3. build Rust core (cargo)
// 4. open WebView window -> devUrl
// identity: Sanad Notes / com.sanad.notes`,
    quiz: [
      {
        questionAr:
          "أول بناء على `Windows` يفشل بخطأ رابط (`linker`) غامض قبل تشغيل أي كود منك. ما الخطوة الصحيحة الأولى؟",
        questionEn:
          "The first Windows build fails with a cryptic linker error before any of your code runs. What is the correct first step?",
        optionsAr: [
          "إعادة كتابة `lib.rs` من الصفر",
          "تشغيل `tauri info` والتحقق من أدوات بناء `C++` ومتطلبات النظام",
          "تغيير إطار الواجهة",
          "حذف `tauri.conf.json`",
        ],
        optionsEn: [
          "Rewrite lib.rs from scratch",
          "Run tauri info and verify the C++ build tools and system prerequisites",
          "Change the UI framework",
          "Delete tauri.conf.json",
        ],
        answer: 1,
        explanationAr:
          "أخطاء الرابط المبكرة بيئية عادة؛ التشخيص قبل تعديل الكود.",
        explanationEn:
          "Early linker errors are usually environmental; diagnose before editing code.",
      },
      {
        questionAr:
          "نافذة التطوير بيضاء بينما خادم `Vite` يعمل ويطبع منفذًا مختلفًا عن المعتاد. ما السبب الأرجح؟",
        questionEn:
          "The dev window is white while the Vite server runs and prints an unusual port. What is the likeliest cause?",
        optionsAr: [
          "نواة `Rust` تمنع عرض `HTML`",
          "الأيقونات ناقصة فلا تُرسم الواجهة",
          "انشغل المنفذ الأصلي فاختار `Vite` غيره، بينما `devUrl` يشير للأصلي",
          "`identifier` غير صحيح",
        ],
        optionsEn: [
          "The Rust core blocks HTML rendering",
          "Missing icons prevent UI rendering",
          "The original port was busy so Vite chose another, while devUrl points to the original",
          "The identifier is invalid",
        ],
        answer: 2,
        explanationAr:
          "ثبّت المنفذ بـ`strictPort` وطابِق `devUrl`؛ النافذة تفتح عنوانًا محددًا لا تخمّن.",
        explanationEn:
          "Pin the port with strictPort and match devUrl; the window opens a specific address, it does not guess.",
      },
      {
        questionAr: "أين يعيش منطق الأوامر ولماذا لا في `main.rs`؟",
        questionEn: "Where does command logic live, and why not in main.rs?",
        optionsAr: [
          "في `tauri.conf.json` لأنه عقد التطبيق",
          "في الواجهة لأنها الأقرب للمستخدم",
          "في `Cargo.toml` مع الاعتماديات",
          "في `lib.rs`؛ لأن الجوال يستدعي النواة كمكتبة، و`main.rs` مجرد مدخل رقيق",
        ],
        optionsEn: [
          "In tauri.conf.json because it is the app contract",
          "In the UI because it is closest to the user",
          "In Cargo.toml with the dependencies",
          "In lib.rs; because mobile invokes the core as a library, and main.rs is just a thin entry",
        ],
        answer: 3,
        explanationAr:
          "فصل المكتبة عن المدخل يجعل الانتقال للجوال بلا إعادة هيكلة.",
        explanationEn:
          "Splitting library from entry makes the mobile move restructure-free.",
      },
      {
        questionAr:
          "غيّرت `identifier` بعد إطلاق التطبيق للمستخدمين. ما الأثر المتوقع؟",
        questionEn:
          "You changed the identifier after releasing the app to users. What is the expected effect?",
        optionsAr: [
          "يعامله النظام كتطبيق جديد بمجلدات بيانات منفصلة عن بيانات المستخدمين الحالية",
          "لا أثر؛ المعرّف تجميلي فقط",
          "يتحدث التطبيق أسرع تلقائيًا",
          "تتغير أيقونة التطبيق فقط",
        ],
        optionsEn: [
          "The OS treats it as a new app with data folders separate from users' existing data",
          "No effect; the identifier is purely cosmetic",
          "The app updates faster automatically",
          "Only the app icon changes",
        ],
        answer: 0,
        explanationAr:
          "المعرّف هوية عند النظام والمتاجر؛ يُختار صحيحًا من اليوم الأول.",
        explanationEn:
          "The identifier is identity to the OS and stores; choose it right on day one.",
      },
    ],
  },
  {
    slug: "tauri-frontend-integration",
    titleAr:
      "تكامل الواجهة: أي إطار ويب، وأصول مضمّنة، و`CSP`، وحدود ما تستطيع الواجهة فعله",
    titleEn:
      "Frontend integration: any web framework, embedded assets, CSP, and the limits of what the UI can do",
    summaryAr:
      "الواجهة في `Tauri` تطبيق ويب عادي يُبنى بأدواتك المعتادة ثم تُضمَّن أصوله داخل الثنائي، لكن بفروق حاسمة عن موقع مستضاف: لا خادم، ومسارات أصول نسبية، وسياسة أمان محتوى (`CSP`) صارمة، ووصول للنظام فقط عبر `@tauri-apps/api`. نضبط `Vite` لـ`Tauri`، ونفهم كيف تُخدم الأصول في الإنتاج، ونكتب `CSP` لا يكسر تطبيقك ولا يفتحه، ونتعامل مع الروابط الخارجية والتنقّل داخل نافذة ليست متصفحًا.",
    summaryEn:
      "The UI in Tauri is an ordinary web app built with your usual tools, its assets then embedded into the binary—but with decisive differences from a hosted site: no server, relative asset paths, a strict Content Security Policy (CSP), and system access only via @tauri-apps/api. We tune Vite for Tauri, understand how assets are served in production, write a CSP that neither breaks nor opens your app, and handle external links and navigation inside a window that is not a browser.",
    duration: "100 دقيقة",
    source: "https://v2.tauri.app/start/frontend/",
    prerequisitesAr: [
      "مشروع يعمل من الدرس السابق، وإطار واجهة واحد تتقنه (`React` في الأمثلة) مع `TypeScript`.",
      "أساسيات بناء الويب: `Vite` والأصول والمسارات، من كورسات الواجهة.",
      "فهم أولي لـ`CSP` من أمن الويب؛ سنطبقه هنا على سياق سطح المكتب.",
    ],
    prerequisitesEn: [
      "A working project from the previous lesson, and one UI framework you master (React in examples) with TypeScript.",
      "Web build basics: Vite, assets, and paths, from the frontend courses.",
      "A first understanding of CSP from web security; we apply it here to the desktop context.",
    ],
    objectivesAr: [
      "ضبط `Vite` لـ`Tauri`: منفذ ثابت، وعدم مسح وحدة التحكم، ومتغيرات بيئة بادئة `TAURI_ENV_`.",
      "شرح خدمة الأصول في الإنتاج: تضمين داخل الثنائي وبروتوكول مخصص بدل خادم `HTTP`.",
      "كتابة `CSP` مناسبة تسمح بما يحتاجه تطبيقك وتمنع حقن السكربتات.",
      "فتح الروابط الخارجية في متصفح النظام عبر إضافة `opener` لا داخل النافذة.",
      "التمييز بين ما تفعله الواجهة وحدها وما يتطلب `@tauri-apps/api` وصلاحية.",
    ],
    objectivesEn: [
      "Tune Vite for Tauri: fixed port, no console clearing, TAURI_ENV_-prefixed variables.",
      "Explain production asset serving: embedded in the binary via a custom protocol instead of an HTTP server.",
      "Write a suitable CSP that allows what your app needs and blocks script injection.",
      "Open external links in the system browser via the opener plugin, not inside the window.",
      "Distinguish what the UI does alone from what requires @tauri-apps/api and a permission.",
    ],
    explanationAr: [
      "في التطوير تبدو الواجهة موقعًا عاديًا على `localhost`، وفي الإنتاج تختفي الشبكة: أصولك المبنية (`HTML/CSS/JS` والصور والخطوط) تُضمَّن داخل ثنائي `Rust` وتُخدم للـ`WebView` عبر بروتوكول مخصص آمن. نتيجتان عمليتان: لا تفترض خادمًا يعيد كتابة المسارات (توجيه `SPA` يعمل داخل الواجهة، لكن تحديث الصفحة على مسار عميق ليس طلب خادم)، واجعل مسارات الأصول نسبية كما يضبطها قالب `Vite`، لأن مسارًا مطلقًا يفترض جذر موقع قد ينكسر في سياق البروتوكول المخصص.",
      "ضبط `Vite` في قالب `Tauri` ليس زخرفة: منفذ ثابت صارم يطابق `devUrl`، و`clearScreen: false` حتى لا يمحو `Vite` رسائل أخطاء `Rust` من الطرفية، ومتغيرات بيئة تبدأ بـ`TAURI_ENV_` تُمرَّر للواجهة (كالمنصة المستهدفة وإصدار التطبيق) لتبني واجهة تتكيف مع المنصة دون تخمين. من ينسخ إعداد `Vite` من مشروع ويب عادي يفقد هذه الضبطات ويطارد أعطالًا صامتة؛ ابدأ من القالب وعدّل بوعي.",
      "سياسة أمان المحتوى (`CSP`) في `app.security.csp` هي خط دفاع الواجهة الأول ضد حقن السكربتات: القالب يضع سياسة مقيدة تسمح بأصول التطبيق نفسه وتمنع السكربتات الخارجية والمضمّنة العشوائية. كل توسعة — خطوط خارجية، صور بعيدة، اتصال بواجهة برمجة — تُضاف صراحة بمصدر محدد، لا بـ`*` التي تلغي السياسة. وتذكّر أن `CSP` يحمي الواجهة، بينما `Capabilities` تحمي النظام من الواجهة؛ الطبقتان معًا هما النموذج، وإهمال إحداهما يترك بابًا مفتوحًا.",
      "النافذة ليست متصفحًا: لا شريط عنوان ولا زر رجوع ولا تبويبات، والروابط الخارجية إن فُتحت داخلها حبست المستخدم في صفحة غريبة بلا مخرج وعرّضت واجهتك لمحتوى غير موثوق بصلاحيات تطبيقك. القاعدة: روابط خارجية تُفتح في متصفح النظام عبر إضافة `opener`، وتنقّل داخلي يديره موجّه واجهتك، ومحتوى ويب بعيد لا يُحمَّل داخل نافذة مميزة الصلاحيات أبدًا — إن احتجته ففي نافذة معزولة بلا صلاحيات نظام.",
    ],
    explanationEn: [
      "In development the UI looks like an ordinary site on localhost; in production the network disappears: your built assets (HTML/CSS/JS, images, fonts) are embedded into the Rust binary and served to the WebView over a secure custom protocol. Two practical consequences: do not assume a server rewriting paths (SPA routing works inside the UI, but refreshing on a deep route is not a server request), and keep asset paths relative as the Vite template configures, because an absolute path assuming a site root can break in the custom-protocol context.",
      "The Vite tuning in the Tauri template is not decoration: a strict fixed port matching devUrl, clearScreen: false so Vite does not wipe Rust error messages from the terminal, and TAURI_ENV_-prefixed environment variables passed to the UI (like target platform and app version) so the UI adapts to the platform without guessing. Copying a Vite config from an ordinary web project loses these tunings and chases silent failures; start from the template and modify consciously.",
      "The Content Security Policy (CSP) in app.security.csp is the UI's first defense line against script injection: the template sets a restrictive policy allowing the app's own assets and blocking external and arbitrary inline scripts. Every widening—external fonts, remote images, an API connection—is added explicitly with a specific source, never with * which cancels the policy. And remember CSP protects the UI, while capabilities protect the system from the UI; both layers together are the model, and neglecting either leaves a door open.",
      "The window is not a browser: no address bar, back button, or tabs, and external links opened inside it trap the user on a foreign page with no exit and expose your UI to untrusted content with your app's permissions. The rule: external links open in the system browser via the opener plugin, internal navigation is managed by your UI router, and remote web content never loads inside a privileged window—if you need it, in an isolated window with no system permissions.",
    ],
    sections: [
      {
        title: {
          ar: "ضبط `Vite` الذي يريده `Tauri`",
          en: "The Vite tuning Tauri wants",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسطر في إعداد `Vite` تمنع فئة كاملة من الأعطال الصامتة: المنفذ الثابت الصارم يطابق `devUrl` دائمًا أو يفشل بصوت عالٍ، وعدم مسح الشاشة يبقي أخطاء `Rust` مرئية بجانب أخطاء الواجهة، وبادئة متغيرات البيئة تتيح للواجهة معرفة المنصة والإصدار وقت البناء. اقرأ إعداد قالبك مرة واحدة بتمعن بدل معاملته صندوقًا أسود.",
            "متغيرات `TAURI_ENV_PLATFORM` وأخواتها تتيح تكييف الواجهة: اختصارات لوحة مفاتيح بصيغة `macOS` أو `Windows`، أو إخفاء ميزة غير متاحة على منصة. تكيّف وقت البناء أنظف من كشف متصفح وقت التشغيل وأصدق منه.",
          ],
          en: [
            "Three lines in the Vite config prevent a whole class of silent failures: the strict fixed port always matches devUrl or fails loudly, not clearing the screen keeps Rust errors visible beside UI errors, and the env prefix lets the UI know platform and version at build time. Read your template config once carefully instead of treating it as a black box.",
            "TAURI_ENV_PLATFORM and siblings let the UI adapt: keyboard shortcuts in macOS or Windows style, or hiding a feature unavailable on a platform. Build-time adaptation is cleaner and more honest than runtime browser sniffing.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// vite.config.ts — أجزاء واعية Tauri\nimport { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\n\nconst host = process.env.TAURI_DEV_HOST;\n\nexport default defineConfig({\n  plugins: [react()],\n  clearScreen: false, // أبقِ أخطاء Rust ظاهرة\n  server: {\n    port: 1420,\n    strictPort: true, // يجب يطابق devUrl في tauri.conf.json\n    host: host || false,\n  },\n  envPrefix: ["VITE_", "TAURI_ENV_"],\n});',
          expectedOutput: "$ pnpm dev\nVITE ready at http://localhost:1420/ (منفذ صارم لا يتغير)\nوأخطاء Rust تبقى ظاهرة في الطرفية (clearScreen: false)",
          explanation: {
            ar: "منفذ صارم وشاشة لا تُمسح ومتغيرات منصة: ضبطات صغيرة تمنع أعطالًا صامتة كبيرة.",
            en: "Strict port, uncleared screen, platform variables: small tunings preventing large silent failures.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض المنصة والإصدار في شاشة «حول»",
            en: "Tip: show platform and version in an About screen",
          },
          body: {
            ar: "استخدم متغيرات `TAURI_ENV_` لعرض المنصة وإصدار التطبيق في واجهتك؛ تقارير أخطاء المستخدمين تصبح قابلة للتشخيص بدل «لا يعمل عندي».",
            en: "Use TAURI_ENV_ variables to show platform and app version in your UI; user bug reports become diagnosable instead of 'it does not work for me'.",
          },
        },
      },
      {
        title: {
          ar: "الأصول المضمّنة وبروتوكول التطبيق",
          en: "Embedded assets and the app protocol",
        },
        paragraphs: {
          ar: [
            "حين تبني للإنتاج، يقرأ `CLI` مجلد `frontendDist` ويضمّن ملفاته في الثنائي؛ وعند التشغيل يطلبها الـ`WebView` فيقدّمها `Tauri` من الذاكرة عبر بروتوكول مخصص. لا ملفات واجهة منفصلة يعبث بها المستخدم بسهولة، ولا خادم محلي يفتح منفذًا على الجهاز. ولهذا أيضًا حجم أصولك جزء من حجم المثبّت مباشرة: صور وخطوط ومكتبات واجهة ضخمة تكبّر التطبيق مهما صغُرت النواة.",
            "عرض ملفات المستخدم المحلية (صورة اختارها مثلًا) لا يتم بمسار ملف حر في `img`؛ بل عبر بروتوكول الأصول (`asset protocol`) المفعّل صراحة وبنطاق مسارات محدد في الإعداد، أو بقراءة النواة للملف وإرجاع بياناته. الفرق أمني جوهري: نطاق معلن ضيّق مقابل وصول قرص كامل من الواجهة.",
          ],
          en: [
            "When you build for production, the CLI reads the frontendDist folder and embeds its files into the binary; at runtime the WebView requests them and Tauri serves them from memory over a custom protocol. No separate UI files for users to tamper with easily, and no local server opening a port on the device. This is also why your asset size is directly part of installer size: huge images, fonts, and UI libraries grow the app however small the core.",
            "Displaying the user's local files (a chosen image, say) is not done with a free file path in img; it goes through the asset protocol, explicitly enabled with a defined path scope in config, or the core reads the file and returns its data. The security difference is fundamental: a declared narrow scope versus full-disk access from the UI.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { convertFileSrc } from "@tauri-apps/api/core";\n\n// يعمل فقط إن بروتوكول أصل مفعّل بنطاق\n// يغطي هذا مسار في tauri.conf.json (app.security.assetProtocol).\nconst src = convertFileSrc("/Users/sara/Pictures/cat.png");\nimgElement.src = src; // served by Tauri, scope-checked',
          expectedOutput: "src → asset://localhost/Users/sara/Pictures/cat.png\n(على Windows: http://asset.localhost/...)\nتُعرض الصورة إن كان المسار داخل النطاق المسموح، وإلا تُحظر",
          explanation: {
            ar: "`convertFileSrc` يحوّل مسارًا محليًا إلى عنوان بروتوكول الأصول، والنطاق المعلن في الإعداد هو الحارس.",
            en: "convertFileSrc turns a local path into an asset-protocol URL, and the declared scope in config is the guard.",
          },
        },
        table: {
          title: {
            ar: "حدود الواجهة: وحدها مقابل عبر النواة",
            en: "UI limits: alone versus through the core",
          },
          headers: {
            ar: ["الفعل", "الواجهة وحدها؟", "الطريق الصحيح", "لماذا"],
            en: ["Action", "UI alone?", "The right path", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عرض وتفاعل ورسوم",
                "نعم",
                "إطار الواجهة",
                "بيئة متصفح كاملة",
              ],
              cellsEn: [
                "Display, interaction, charts",
                "Yes",
                "UI framework",
                "Full browser environment",
              ],
            },
            {
              cellsAr: [
                "قراءة ملف محلي",
                "لا",
                "أمر نواة أو إضافة `fs` بصلاحية ونطاق",
                "حدّ الثقة",
              ],
              cellsEn: [
                "Reading a local file",
                "No",
                "Core command or fs plugin with permission and scope",
                "Trust boundary",
              ],
            },
            {
              cellsAr: [
                "فتح رابط خارجي",
                "لا",
                "إضافة `opener` لمتصفح النظام",
                "النافذة ليست متصفحًا",
              ],
              cellsEn: [
                "Opening an external link",
                "No",
                "opener plugin to the system browser",
                "The window is not a browser",
              ],
            },
            {
              cellsAr: [
                "طلب `HTTP` لواجهة برمجة",
                "بحذر",
                "`fetch` مع `CSP` صريح أو إضافة `http`",
                "`CORS` و`CSP` يحكمان",
              ],
              cellsEn: [
                "HTTP request to an API",
                "Carefully",
                "fetch with explicit CSP or the http plugin",
                "CORS and CSP govern",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: نطاق بروتوكول الأصول بأضيق حد",
            en: "Security: asset protocol scope as narrow as possible",
          },
          body: {
            ar: "فعّل بروتوكول الأصول فقط إن احتجته، وبنطاق مجلدات تطبيقك أو ما يختاره المستخدم، لا بنطاق القرص كله. كل نطاق واسع باب قراءة ملفات من أي كود يعمل في الواجهة.",
            en: "Enable the asset protocol only if you need it, scoped to your app's folders or user-chosen locations, never the whole disk. Every broad scope is a file-reading door for any code running in the UI.",
          },
        },
      },
      {
        title: {
          ar: "`CSP` عمليًا: اسمح بما تحتاج فقط",
          en: "CSP in practice: allow only what you need",
        },
        paragraphs: {
          ar: [
            "ابدأ بسياسة القالب المقيدة ثم وسّع بمصادر محددة عند حاجة مثبتة: خطوط من نطاق بعينه، صور من نطاق بعينه، اتصال بواجهة برمجتك بعينها. كل توسعة تُراجَع كتغيير أمني في طلب الدمج، لا كإصلاح سريع لإسكات خطأ وحدة تحكم. وإن كسرت سياسة صارمة ميزة، اقرأ رسالة المخالفة في أدوات المطوّر: تخبرك بالمصدر المحظور بالضبط، فأضفه وحده إن كان موثوقًا.",
            "احذر الحل الكسول `default-src *` أو `unsafe-inline` الشامل للسكربتات؛ إنه يلغي الحماية التي وُضعت السياسة لأجلها ويحوّل أي حقن إلى تنفيذ كامل بصلاحيات نافذتك. السياسة الجيدة قصيرة ومفهومة وتُقرأ في ثوانٍ أثناء المراجعة.",
          ],
          en: [
            "Start with the template's restrictive policy and widen with specific sources only on proven need: fonts from a named domain, images from a named domain, connection to your named API. Every widening is reviewed as a security change in the pull request, not a quick fix to silence a console error. If a strict policy breaks a feature, read the violation message in devtools: it names the blocked source exactly—add only it, if trusted.",
            "Beware the lazy fix default-src * or blanket unsafe-inline for scripts; it cancels the protection the policy exists for and turns any injection into full execution with your window's permissions. A good policy is short, understandable, and readable in seconds during review.",
          ],
        },
        code: {
          language: "json",
          snippet:
            "{\n  \"app\": {\n    \"security\": {\n      \"csp\": \"default-src 'self'; img-src 'self' asset: http://asset.localhost; connect-src 'self' https://api.sanad.example; style-src 'self' 'unsafe-inline'\"\n    }\n  }\n}",
          expectedOutput: "صور من asset: واتصالات إلى https://api.sanad.example فقط\nأي مصدر آخر (سكريبت خارجي مثلًا) يحظره المتصفح ويُسجَّل في وحدة التحكم",
          explanation: {
            ar: "سياسة تبدأ من الذات وتضيف مصادر مسماة فقط: بروتوكول الأصول وواجهة برمجة واحدة محددة.",
            en: "A policy starting from self and adding only named sources: the asset protocol and one specific API.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحمّل محتوى بعيدًا في نافذة مميزة",
            en: "Warning: never load remote content in a privileged window",
          },
          body: {
            ar: "صفحة ويب بعيدة داخل نافذة تملك صلاحيات نظام تعني أن مخترق تلك الصفحة يرث صلاحياتك. المحتوى البعيد مكانه متصفح النظام أو نافذة معزولة بلا أي صلاحية.",
            en: "A remote web page inside a window holding system permissions means whoever compromises that page inherits your permissions. Remote content belongs in the system browser or an isolated window with no permissions at all.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: نسخ إعداد `Vite` من مشروع ويب عادي",
          en: "Trap: copying a Vite config from an ordinary web project",
        },
        body: {
          ar: "تفقد المنفذ الصارم ومتغيرات المنصة ووضوح أخطاء `Rust`. ابدأ من قالب `Tauri` وعدّل فوقه بوعي موثّق.",
          en: "You lose the strict port, platform variables, and Rust error visibility. Start from the Tauri template and modify on top, consciously and documented.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: إسكات أخطاء `CSP` بـ`*`",
          en: "Security trap: silencing CSP errors with *",
        },
        body: {
          ar: "كل `*` تلغي طبقة حماية كاملة. اقرأ رسالة المخالفة وأضف المصدر المحدد الموثوق فقط، وراجع التوسعة كتغيير أمني.",
          en: "Every * cancels a whole protection layer. Read the violation message, add only the specific trusted source, and review the widening as a security change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: روابط خارجية تُفتح داخل النافذة",
          en: "Trap: external links opening inside the window",
        },
        body: {
          ar: "المستخدم يُحبس في صفحة غريبة بلا زر رجوع، ومحتوى غير موثوق يعمل بسياق تطبيقك. افتح الخارجي في متصفح النظام دائمًا عبر `opener`.",
          en: "The user is trapped on a foreign page with no back button, and untrusted content runs in your app's context. Always open external links in the system browser via opener.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اضبط واجهتك واعرض هوية المنصة",
          en: "Exercise 1: tune your UI and display platform identity",
        },
        prompt: {
          ar: "في مشروعك، تحقق من ضبطات `Vite` الثلاث، واعرض في الواجهة المنصة المستهدفة وإصدار التطبيق من متغيرات `TAURI_ENV_` في شاشة «حول» بسيطة.",
          en: "In your project, verify the three Vite tunings, and display the target platform and app version from TAURI_ENV_ variables in a simple About screen.",
        },
        requirements: {
          ar: [
            "منفذ صارم يطابق `devUrl` و`clearScreen: false` وبادئة بيئة صحيحة.",
            "شاشة تعرض المنصة والإصدار فعليًا وقت التشغيل.",
            "كسر مقصود واحد (تغيير المنفذ) وملاحظة الفشل الصاخب لا الصامت.",
          ],
          en: [
            "Strict port matching devUrl, clearScreen: false, and correct env prefix.",
            "A screen actually showing platform and version at runtime.",
            "One deliberate break (change the port) observing loud, not silent, failure.",
          ],
        },
        hint: {
          ar: "المتغيرات تصل الواجهة وقت البناء عبر `import.meta.env` كما في `Vite` المعتاد.",
          en: "Variables reach the UI at build time via import.meta.env, as usual in Vite.",
        },
        solution: {
          language: "typescript",
          code: "const platform = import.meta.env.TAURI_ENV_PLATFORM;\nconst version = import.meta.env.TAURI_ENV_APP_VERSION;\nexport function About() {\n  return <p>Sanad Notes v{version} on {platform}</p>;\n}",
          explanation: {
            ar: "هوية المنصة والإصدار من متغيرات البناء مباشرة، بلا كشف متصفح ولا تخمين.",
            en: "Platform and version identity straight from build variables, no browser sniffing or guessing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اكتب `CSP` لتطبيق يحتاج خطوطًا وواجهة برمجة",
          en: "Exercise 2: write a CSP for an app needing fonts and an API",
        },
        prompt: {
          ar: "تطبيقك يحتاج خطوطًا من `fonts.gstatic.com` واتصالًا بـ`https://api.example.com` وصورًا محلية عبر بروتوكول الأصول. اكتب سياسة بأضيق مصادر ممكنة وبرّر كل توجيه.",
          en: "Your app needs fonts from fonts.gstatic.com, a connection to https://api.example.com, and local images via the asset protocol. Write a policy with the narrowest possible sources and justify each directive.",
        },
        requirements: {
          ar: [
            "لا `*` في أي توجيه، ومصادر مسماة فقط.",
            "تبرير بجملة لكل توجيه مضاف فوق `default-src 'self'`.",
            "ذكر ما سيُحظر عمدًا وأثره على تجربة المستخدم.",
          ],
          en: [
            "No * in any directive, named sources only.",
            "A one-sentence justification per directive added beyond default-src 'self'.",
            "State what is deliberately blocked and its user-experience effect.",
          ],
        },
        hint: {
          ar: "فكّر بفئات المصادر: خطوط `font-src`، اتصال `connect-src`، صور `img-src`.",
          en: "Think in source categories: font-src for fonts, connect-src for connections, img-src for images.",
        },
        solution: {
          language: "text",
          code: "default-src 'self';\nfont-src 'self' https://fonts.gstatic.com;\nconnect-src 'self' https://api.example.com;\nimg-src 'self' asset: http://asset.localhost;\nstyle-src 'self' 'unsafe-inline'",
          explanation: {
            ar: "كل توجيه مصدر مسمى وحاجة مثبتة؛ لا نجمة واحدة تلغي الحماية.",
            en: "Every directive a named source and a proven need; not one star cancelling protection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الواجهة تطبيق ويب عادي تُضمَّن أصوله في الثنائي وتُخدم ببروتوكول مخصص، بلا خادم ولا منفذ مفتوح في الإنتاج.",
      "ضبط `Vite`: منفذ صارم يطابق `devUrl`، شاشة لا تُمسح، ومتغيرات `TAURI_ENV_` لتكييف المنصة.",
      "`CSP` يحمي الواجهة من الحقن و`Capabilities` تحمي النظام من الواجهة؛ الطبقتان معًا.",
      "الروابط الخارجية في متصفح النظام عبر `opener`، والمحتوى البعيد لا يدخل نافذة مميزة أبدًا.",
      "ملفات المستخدم المحلية عبر بروتوكول أصول بنطاق ضيّق معلن، لا مسارات حرة من الواجهة.",
    ],
    takeawaysEn: [
      "The UI is an ordinary web app whose assets embed into the binary and serve over a custom protocol, with no server or open port in production.",
      "Vite tuning: strict port matching devUrl, uncleared screen, TAURI_ENV_ variables for platform adaptation.",
      "CSP protects the UI from injection and capabilities protect the system from the UI; both layers together.",
      "External links go to the system browser via opener, and remote content never enters a privileged window.",
      "User local files via a narrowly scoped declared asset protocol, not free paths from the UI.",
    ],
    glossary: [
      {
        term: "CSP",
        definition: {
          ar: "سياسة أمان المحتوى: قواعد تحدد مصادر السكربتات والأنماط والصور والاتصالات المسموحة في الواجهة.",
          en: "Content Security Policy: rules defining allowed script, style, image, and connection sources in the UI.",
        },
      },
      {
        term: "Asset protocol",
        definition: {
          ar: "بروتوكول `Tauri` لعرض ملفات محلية في الواجهة ضمن نطاق مسارات معلن ومحكوم.",
          en: "Tauri's protocol for displaying local files in the UI within a declared, governed path scope.",
        },
      },
      {
        term: "frontendDist",
        definition: {
          ar: "مجلد ناتج بناء الواجهة الذي يُضمَّن في الثنائي الإنتاجي.",
          en: "The built UI output folder embedded into the production binary.",
        },
      },
      {
        term: "Opener plugin",
        definition: {
          ar: "إضافة رسمية تفتح الروابط والملفات بتطبيقات النظام الافتراضية بدل داخل النافذة.",
          en: "The official plugin opening links and files with default system apps instead of inside the window.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-frontend-integration-demo.rs — منطق فحص CSP في النواة
// التشغيل: rustc demo.rs -o demo && ./demo
fn allowed(sources: &[&str], url: &str) -> bool {
    sources.iter().any(|source| {
        if *source == "'self'" { url.starts_with('/') } else { url.starts_with(source) }
    })
}

fn main() {
    let script_src = ["'self'"];
    let connect_src = ["'self'", "https://api.sanad.example"];
    println!("own script: {}", allowed(&script_src, "/assets/app.js"));
    println!("evil script: {}", allowed(&script_src, "https://evil.example/x.js"));
    println!("api call: {}", allowed(&connect_src, "https://api.sanad.example/notes"));
}
// المخرج المتوقع:
// own script: true
// evil script: false
// api call: true`,
    quiz: [
      {
        questionAr: "في الإنتاج، من أين تُخدم ملفات واجهتك للـ`WebView`؟",
        questionEn:
          "In production, from where are your UI files served to the WebView?",
        optionsAr: [
          "من خادم `Node.js` يعمل في الخلفية",
          "من موقعك المستضاف على الإنترنت",
          "مضمّنة داخل الثنائي وتُقدَّم عبر بروتوكول مخصص، بلا خادم `HTTP` محلي",
          "من مجلد ملفات منفصل بجانب المثبّت دائمًا",
        ],
        optionsEn: [
          "From a Node.js server running in the background",
          "From your hosted website on the internet",
          "Embedded in the binary and served over a custom protocol, with no local HTTP server",
          "From a separate files folder beside the installer, always",
        ],
        answer: 2,
        explanationAr:
          "التضمين والبروتوكول المخصص يعنيان لا منفذ مفتوح ولا ملفات واجهة سائبة.",
        explanationEn:
          "Embedding plus the custom protocol means no open port and no loose UI files.",
      },
      {
        questionAr: "خطأ `CSP` يمنع خطًا خارجيًا تحتاجه فعلًا. ما الإصلاح الصحيح؟",
        questionEn:
          "A CSP error blocks an external font you truly need. What is the correct fix?",
        optionsAr: [
          "وضع `default-src *` لإنهاء كل الأخطاء",
          "حذف `CSP` نهائيًا من الإعداد",
          "نقل الخط إلى نواة `Rust`",
          "إضافة مصدر الخطوط المحدد إلى `font-src` ومراجعة التوسعة أمنيًا",
        ],
        optionsEn: [
          "Set default-src * to end all errors",
          "Delete the CSP from config entirely",
          "Move the font into the Rust core",
          "Add the specific font source to font-src and review the widening as a security change",
        ],
        answer: 3,
        explanationAr:
          "التوسعة بمصدر مسمى واحد تحل الحاجة وتبقي الحماية قائمة.",
        explanationEn:
          "Widening by one named source solves the need and keeps protection standing.",
      },
      {
        questionAr: "رابط «وثائق» خارجي في تطبيقك. أين يُفتح ولماذا؟",
        questionEn:
          "An external 'docs' link in your app. Where does it open and why?",
        optionsAr: [
          "في متصفح النظام عبر `opener`؛ النافذة ليست متصفحًا والمحتوى البعيد لا يدخل سياقًا مميزًا",
          "داخل النافذة نفسها لسرعة أكبر",
          "في نافذة جديدة بكل صلاحيات التطبيق",
          "لا يُفتح؛ الروابط الخارجية ممنوعة في `Tauri`",
        ],
        optionsEn: [
          "In the system browser via opener; the window is not a browser and remote content must not enter a privileged context",
          "Inside the same window for speed",
          "In a new window with all app permissions",
          "It does not open; external links are banned in Tauri",
        ],
        answer: 0,
        explanationAr:
          "فتح الخارجي في النظام يحمي المستخدم من الحبس ويحمي صلاحياتك من المحتوى الغريب.",
        explanationEn:
          "Opening external content in the system protects the user from being trapped and your permissions from foreign content.",
      },
      {
        questionAr: "لماذا `strictPort: true` في إعداد `Vite` لمشروع `Tauri`؟",
        questionEn:
          "Why strictPort: true in the Vite config of a Tauri project?",
        optionsAr: [
          "لتسريع بناء الإنتاج",
          "ليفشل بصوت عالٍ عند انشغال المنفذ بدل اختيار منفذ آخر لا يطابق `devUrl` فيفتح نافذة بيضاء",
          "لتشفير اتصال التطوير",
          "لمنع الواجهة من الوصول للنواة",
        ],
        optionsEn: [
          "To speed up the production build",
          "To fail loudly when the port is busy instead of picking another that mismatches devUrl and opens a white window",
          "To encrypt the dev connection",
          "To prevent the UI reaching the core",
        ],
        answer: 1,
        explanationAr:
          "الفشل الصاخب المبكر أرخص دائمًا من عطل صامت يُطارد لساعات.",
        explanationEn:
          "Early loud failure is always cheaper than a silent fault chased for hours.",
      },
    ],
  },
];
