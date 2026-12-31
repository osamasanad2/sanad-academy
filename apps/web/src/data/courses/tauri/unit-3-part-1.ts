import type { CourseLesson } from "@/data/course-types";

export const tauriUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "tauri-bundling-installers",
    titleAr:
      "البناء والتغليف: مثبّتات `Windows` و`macOS` و`Linux` من إعداد واحد منضبط",
    titleEn:
      "Building and bundling: Windows, macOS, and Linux installers from one disciplined config",
    summaryAr:
      "تطبيق يعمل بـ`tauri dev` ليس منتجًا؛ المنتج مثبّت يصل مستخدمًا غريبًا فيعمل. نتعلم قسم `bundle` في الإعداد: أهداف كل منصة (`NSIS/MSI` و`DMG/.app` و`DEB/RPM/AppImage`)، أيقونات وموارد مضمّنة، إصدار وبيانات وصفية، وحقيقة أن البناء لكل منصة يتم على نظامها عادة في مصفوفة `CI`. تغليف منضبط من أول إصدار يمنع مثبّتات مكسورة وترقيات فاشلة تصل مستخدمين حقيقيين.",
    summaryEn:
      "An app running under tauri dev is not a product; a product is an installer reaching a stranger and working. We learn the bundle config section: each platform's targets (NSIS/MSI, DMG/.app, DEB/RPM/AppImage), icons and embedded resources, version and metadata, and the truth that building per platform normally happens on that OS in a CI matrix. Disciplined bundling from the first release prevents broken installers and failed upgrades reaching real users.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/distribute/",
    prerequisitesAr: [
      "تطبيق وحدة ثانية مدقق يعمل؛ وفهم أن الإنتاج يبدأ من مثبّت لا من أمر تطوير.",
      "معرّف تطبيق واسم وإصدار نهائية الصياغة من دروس الإعداد.",
      "استعداد لبناء منصتك أولًا ثم مصفوفة منصات في درس الإصدارات و`CI`.",
    ],
    prerequisitesEn: [
      "An audited working unit 2 app; and understanding that production starts from an installer, not a dev command.",
      "Final-form app identifier, name, and version from the setup lessons.",
      "Readiness to build your platform first, then a platform matrix in the releases and CI lesson.",
    ],
    objectivesAr: [
      "ضبط قسم `bundle` بأهداف وأيقونات وموارد وبيانات وصفية صحيحة.",
      "بناء مثبّت منصتك وتثبيته وتشغيله كغريب لا كمطور.",
      "التمييز بين أهداف كل منصة ومتى تختار كل صيغة توزيع.",
      "تضمين موارد خارجية وملفات جانبية بمسارات صحيحة في الحزمة.",
      "تشخيص أعطال تغليف شائعة: أيقونة ناقصة ومورد غائب وهدف غير مدعوم.",
    ],
    objectivesEn: [
      "Configure the bundle section with correct targets, icons, resources, and metadata.",
      "Build your platform's installer, install it, and run it as a stranger, not a developer.",
      "Distinguish each platform's targets and when to choose each distribution format.",
      "Embed external resources and sidecar files with correct paths in the bundle.",
      "Diagnose common bundling faults: missing icon, absent resource, unsupported target.",
    ],
    explanationAr: [
      "أمر `tauri build` رحلة كاملة: بناء واجهة الإنتاج، ترجمة نواة `Rust` بوضع الإصدار (`release`)، تضمين الأصول، ثم تغليف مثبّتات المنصة في `src-tauri/target/release/bundle`. قسم `bundle` في الإعداد عقد التغليف: تفعيل وأهداف وأيقونات وموارد وبيانات ناشر ووصف. إعداد ناقص هنا لا يظهر في التطوير أبدًا؛ يظهر عند أول مستخدم غريب، ولهذا يُبنى ويُثبَّت ويُختبر المثبّت نفسه قبل كل إصدار لا الثنائي وحده.",
      "لكل منصة صيغها وعرفها: `Windows` مثبّت `NSIS` خفيف شائع أو `MSI` مؤسسي، و`macOS` حزمة `.app` داخل `DMG`، و`Linux` حزم `DEB` و`RPM` لعائلات توزيعات و`AppImage` محمول يعمل بلا تثبيت. اختيار الصيغ قرار توزيع: قنواتك ومستخدموك ومتاجرك تفرضها، وكل صيغة إضافية اختبار ودعم إضافيان. ابدأ بصيغة واحدة متقنة لكل منصة ثم وسّع عند حاجة مثبتة.",
      "البناء العابر للمنصات محدود بصدق: ثنائي `macOS` يُبنى على `macOS`، ومثبّت `Windows` على `Windows` غالبًا، وحزم `Linux` على `Linux`؛ أدوات النظام والمكتبات والتوقيع تفرض ذلك. الحل المهني مصفوفة `CI` بثلاثة أنظمة تبني بالتوازي من وسم إصدار واحد، كما في درس التحديثات والإصدارات. من يعد بمثبّتات ثلاث منصات من جهازه الواحد بلا `CI` يعد بما لا يملك اختباره.",
      "الأيقونات والموارد تفاصيل تفضح الهواة: أيقونة واحدة عالية الدقة تولّد كل المقاسات بـ`tauri icon`، وموارد خارجية (قوالب، بيانات، ثنائيات جانبية) تُعلن في `bundle.resources` وتُقرأ وقت التشغيل بمسارات موارد رسمية لا مسارات تطوير. مورد يعمل في `dev` ويغيب في المثبّت عطل كلاسيكي سببه إعلان ناقص أو مسار مفترض؛ اختبر المثبّت على جهاز نظيف أو آلة افتراضية بلا أدوات تطويرك.",
    ],
    explanationEn: [
      "The tauri build command is a full journey: building the production UI, compiling the Rust core in release mode, embedding assets, then packaging platform installers under src-tauri/target/release/bundle. The bundle config section is the packaging contract: activation, targets, icons, resources, publisher data, and description. Incomplete config here never shows in development; it shows at the first stranger user, which is why the installer itself is built, installed, and tested before every release, not just the binary.",
      "Each platform has its formats and conventions: Windows a common light NSIS installer or enterprise MSI, macOS an .app bundle inside a DMG, Linux DEB and RPM packages for distribution families and a portable AppImage running without installation. Format choice is a distribution decision: your channels, users, and stores dictate it, and every added format is added testing and support. Start with one mastered format per platform, then widen on proven need.",
      "Cross-platform building is honestly limited: a macOS binary builds on macOS, a Windows installer usually on Windows, Linux packages on Linux; system tools, libraries, and signing dictate it. The professional solution is a CI matrix of three systems building in parallel from one release tag, as in the updates and releases lesson. Whoever promises three-platform installers from one machine without CI promises what they cannot test.",
      "Icons and resources are details exposing amateurs: one high-resolution icon generates all sizes with tauri icon, and external resources (templates, data, sidecar binaries) are declared in bundle.resources and read at runtime via official resource paths, not dev paths. A resource working in dev and absent in the installer is a classic fault of missing declaration or assumed path; test the installer on a clean machine or virtual machine without your dev tools.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد تغليف منضبط كامل",
          en: "Complete disciplined bundle config",
        },
        paragraphs: {
          ar: [
            "اقرأ قسم التغليف كعقد توزيع: أهداف مقصودة لا «الكل» بلا اختبار، أيقونات مولدة، موارد معلنة، وبيانات ناشر ووصف تظهر للمستخدم والنظام. كل حقل هنا وعد توزيع يجب اختباره في مثبّت حقيقي.",
            "إصدار التطبيق في الإعداد هو ما يراه المستخدم والمحدّث؛ انضباط ترقيمه (`semver`) من أول إصدار يمنع فوضى ترقيات لاحقة.",
          ],
          en: [
            "Read the bundle section as a distribution contract: intended targets, not 'all' untested; generated icons; declared resources; publisher data and description shown to user and system. Every field here is a distribution promise to test in a real installer.",
            "The app version in config is what users and the updater see; disciplined semantic versioning from the first release prevents later upgrade chaos.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "productName": "Sanad Files",\n  "version": "1.0.0",\n  "identifier": "com.sanad.files",\n  "bundle": {\n    "active": true,\n    "targets": ["nsis", "dmg", "deb", "appimage"],\n    "icon": [\n      "icons/32x32.png", "icons/128x128.png",\n      "icons/128x128@2x.png", "icons/icon.icns", "icons/icon.ico"\n    ],\n    "resources": ["resources/templates/*"],\n    "publisher": "Sanad Academy",\n    "shortDescription": "A narrow-permission file manager"\n  }\n}',
          expectedOutput: "$ pnpm tauri build\nمخرجات: مثبّت NSIS وDMG وحزمة deb وAppImage\nبأيقونات وموارد templates واسم ناشر Sanad Academy",
          explanation: {
            ar: "أهداف مقصودة وأيقونات وموارد وبيانات ناشر؛ عقد توزيع يُختبر مثبّتًا لا يُفترض.",
            en: "Intended targets, icons, resources, and publisher data; a distribution contract tested as an installer, not assumed.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أهداف «الكل» بلا اختبار وعد كاذب",
            en: "Note: 'all' targets untested is a false promise",
          },
          body: {
            ar: "هدف تغليف لم تثبّته وتشغّله بنفسك ليس دعمًا بل مخاطرة. أعلن ما اختبرته فقط ووسّع باختبار فعلي.",
            en: "A bundle target you never installed and ran yourself is not support but risk. Declare only what you tested and widen with actual testing.",
          },
        },
      },
      {
        title: {
          ar: "بناء وتثبيت كغريب على جهاز نظيف",
          en: "Build and install as a stranger on a clean machine",
        },
        paragraphs: {
          ar: [
            "الاختبار الحقيقي: مثبّت على جهاز أو آلة افتراضية بلا أدوات تطويرك، تثبيت من الصفر، تشغيل أول، إنشاء بيانات، إغلاق وإعادة فتح، ثم ترقية فوق تثبيت سابق وبياناته باقية. كل خطوة تكشف فئة أعطال لا يراها التطوير أبدًا.",
            "وثّق قائمة اختبار مثبّت لكل إصدار وكررها حرفيًا؛ ذاكرة المطور ليست نظام جودة.",
          ],
          en: [
            "The real test: an installer on a machine or VM without your dev tools, fresh install, first run, create data, close and reopen, then upgrade over a previous install with its data intact. Every step reveals a fault class development never sees.",
            "Document an installer test checklist per release and repeat it literally; developer memory is not a quality system.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "pnpm tauri build\n# مثبتات تظهر تحت:\n# src-tauri/target/release/bundle/\n# بروتوكول اختبار: آلة نظيفة -> تثبيت -> تشغيل أول ->\n# إنشاء بيانات -> إعادة تشغيل (بيانات تستمر) -> ترقية فوق قديم\n# version (data still there) -> uninstall (clean, respectful)",
          explanation: {
            ar: "بناء ثم بروتوكول اختبار غريب كامل؛ المثبّت منتج يُختبر لا ناتج يُفترض.",
            en: "Build, then a full stranger test protocol; the installer is a tested product, not an assumed output.",
          },
          expectedOutput: "bundle/nsis/Sanad Files_1.0.0_x64-setup.exe",
        },
        table: {
          title: {
            ar: "صيغ التوزيع بحسب المنصة والقناة",
            en: "Distribution formats by platform and channel",
          },
          headers: {
            ar: ["المنصة", "الصيغة", "تناسب", "حذر"],
            en: ["Platform", "Format", "Suits", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "`Windows`",
                "`NSIS`",
                "توزيع مباشر خفيف شائع",
                "توقيع يمنع تحذيرات مرعبة",
              ],
              cellsEn: [
                "Windows",
                "NSIS",
                "Common light direct distribution",
                "Signing prevents terrifying warnings",
              ],
            },
            {
              cellsAr: [
                "`Windows`",
                "`MSI`",
                "بيئات مؤسسية وإدارة مركزية",
                "تعقيد إعداد أعلى",
              ],
              cellsEn: [
                "Windows",
                "MSI",
                "Enterprise and central management",
                "Higher config complexity",
              ],
            },
            {
              cellsAr: [
                "`macOS`",
                "`DMG` + `.app`",
                "توزيع مباشر معتاد",
                "توقيع وتوثيق إلزاميان عمليًا",
              ],
              cellsEn: [
                "macOS",
                "DMG + .app",
                "Usual direct distribution",
                "Signing and notarization practically mandatory",
              ],
            },
            {
              cellsAr: [
                "`Linux`",
                "`DEB/RPM/AppImage`",
                "عائلات توزيعات أو محمول",
                "اختبر على توزيعات مستهدفة فعلًا",
              ],
              cellsEn: [
                "Linux",
                "DEB/RPM/AppImage",
                "Distribution families or portable",
                "Actually test on target distributions",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الترقية لا التثبيت فقط",
            en: "Tip: test upgrade, not only installation",
          },
          body: {
            ar: "مستخدموك الحاليون يرقّون فوق بياناتهم؛ ترقية تكسر بيانات أو إعدادات أخطر من تثبيت أول متعثر. اختبر المسارين دائمًا.",
            en: "Your existing users upgrade over their data; an upgrade breaking data or settings is more dangerous than a stumbling first install. Always test both paths.",
          },
        },
      },
      {
        title: {
          ar: "موارد مضمّنة بمسارات رسمية",
          en: "Embedded resources with official paths",
        },
        paragraphs: {
          ar: [
            "مورد خارجي يُعلن في الإعداد ويُقرأ وقت التشغيل بمسار موارد يحلّه الإطار لكل منصة؛ مسار نسبي من مجلد عمل التطوير ينكسر في المثبّت حيث لا مجلد عمل مضمون. جرّب غياب مورد عمدًا وتأكد أن رسالة الخطأ مفهومة لا انهيار صامت.",
            "ثنائيات جانبية موارد خاصة بثنائي لكل هدف وتوقيع لكل منها؛ نسيان هدف واحد يكسر منصة كاملة بصمت حتى يشتكي مستخدمها.",
          ],
          en: [
            "An external resource is declared in config and read at runtime via a resource path the framework resolves per platform; a relative path from the dev working directory breaks in the installer where no working directory is guaranteed. Deliberately test a missing resource and confirm an understandable error, not a silent crash.",
            "Sidecar binaries are special resources with a binary per target and signing for each; forgetting one target silently breaks a whole platform until its user complains.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use tauri::Manager;\n\n#[tauri::command]\nfn load_template(app: tauri::AppHandle, name: String)\n    -> Result<String, String> {\n    // حل عبر مجلد موارد رسمي، أبدًا مسارات نسبية تطوير.\n    let path = app.path().resource_dir()\n        .map_err(|e| e.to_string())?\n        .join("resources/templates").join(&name);\n    std::fs::read_to_string(path).map_err(|e| e.to_string())\n}',
          expectedOutput: "load_template('welcome.txt') ← محتوى resources/templates/welcome.txt\nمن مجلد موارد التطبيق المثبّت (لا من مسار تطوير)\nملف غير موجود ← Err برسالة نظام التشغيل",
          explanation: {
            ar: "مسار موارد رسمي يحلّه الإطار لكل منصة؛ يعمل في المثبّت كما في التطوير.",
            en: "An official resource path resolved by the framework per platform; works in the installer as in development.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مورد يعمل في التطوير ويغيب في المثبّت",
            en: "Warning: a resource working in dev and absent in the installer",
          },
          body: {
            ar: "إعلان ناقص في `bundle.resources` أو مسار تطوير مفترض. اختبار جهاز نظيف يكشفه قبل مستخدميك دائمًا.",
            en: "A missing bundle.resources declaration or assumed dev path. Clean-machine testing reveals it before your users, always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: إعلان أهداف لم تُختبر مثبّتاتها",
          en: "Trap: declaring targets whose installers were never tested",
        },
        body: {
          ar: "هدف في الإعداد وعد دعم؛ مثبّت لم تثبّته بنفسك مخاطرة عند مستخدم غريب. أعلن المختبر فقط.",
          en: "A target in config is a support promise; an installer you never installed yourself is risk at a stranger user. Declare only the tested.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اختبار الثنائي بدل المثبّت",
          en: "Trap: testing the binary instead of the installer",
        },
        body: {
          ar: "أعطال موارد وأيقونات وترقية لا تظهر إلا في مثبّت على جهاز نظيف. بروتوكول غريب كامل لكل إصدار.",
          en: "Resource, icon, and upgrade faults appear only in an installer on a clean machine. A full stranger protocol per release.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: وعد منصات ثلاث من جهاز واحد بلا `CI`",
          en: "Trap: promising three platforms from one machine without CI",
        },
        body: {
          ar: "البناء لكل منصة على نظامها عادة؛ مصفوفة `CI` هي الحل المهني لا ادعاء بناء عابر غير مختبر.",
          en: "Building per platform normally happens on that OS; a CI matrix is the professional solution, not untested cross-build claims.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ابنِ مثبّت منصتك واختبره كغريب",
          en: "Exercise 1: build your platform installer and test it as a stranger",
        },
        prompt: {
          ar: "اضبط `bundle` بهدف منصتك وأيقونات مولدة، ابنِ المثبّت، وثبّته على جهاز أو آلة نظيفة ببروتوكول الدرس كاملًا موثق النتائج.",
          en: "Configure bundle with your platform target and generated icons, build the installer, and install it on a clean machine or VM with the lesson's full protocol, documenting results.",
        },
        requirements: {
          ar: [
            "مثبّت يبنى من إعداد مقصود لا أهداف عشوائية.",
            "تثبيت وتشغيل وبيانات وإعادة فتح على بيئة نظيفة.",
            "قائمة اختبار موثقة قابلة للتكرار كل إصدار.",
          ],
          en: [
            "An installer built from intended config, not random targets.",
            "Install, run, data, and reopen on a clean environment.",
            "A documented repeatable test checklist for every release.",
          ],
        },
        hint: {
          ar: "ولّد الأيقونات بـ`tauri icon` من صورة واحدة عالية الدقة قبل البناء.",
          en: "Generate icons with tauri icon from one high-resolution image before building.",
        },
        solution: {
          language: "bash",
          code: "pnpm tauri icon ./app-icon.png\npnpm tauri build\n# آلة نظيفة: تثبيت -> تشغيل -> إنشاء بيانات -> إعادة تشغيل ->\n# upgrade over previous -> data intact -> uninstall cleanly",
          explanation: {
            ar: "مثبّت مختبر كمنتج غريب؛ أساس توقيع وتحديث ونشر لاحقًا.",
            en: "An installer tested as a stranger product; the foundation for later signing, updating, and publishing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرار صيغ توزيع لثلاث قنوات",
          en: "Exercise 2: distribution format decisions for three channels",
        },
        prompt: {
          ar: "اختر صيغًا وبرّر: (أ) توزيع مباشر لمستخدمين أفراد على المنصات الثلاث؛ (ب) عميل مؤسسي يدير أجهزة `Windows` مركزيًا؛ (ج) مستخدمو `Linux` بتوزيعات متنوعة بلا متجر.",
          en: "Choose formats and justify: (a) direct distribution to individual users on three platforms; (b) an enterprise client centrally managing Windows devices; (c) Linux users on varied distributions without a store.",
        },
        requirements: {
          ar: [
            "صيغة لكل قناة مربوطة بعرف منصة وقناة توزيع.",
            "كلفة اختبار ودعم كل صيغة مذكورة صراحة.",
            "لا صيغة معلنة بلا خطة اختبار مثبّت فعلي.",
          ],
          en: [
            "A format per channel tied to platform convention and distribution channel.",
            "Testing and support cost per format stated explicitly.",
            "No declared format without an actual installer test plan.",
          ],
        },
        hint: {
          ar: "ارجع لجدول الصيغ: خفيف مباشر، مؤسسي مركزي، محمول متنوع.",
          en: "Return to the formats table: light direct, central enterprise, varied portable.",
        },
        solution: {
          language: "text",
          code: "(a) NSIS + DMG + AppImage/DEB — direct, conventional, tested each.\n(b) MSI — central enterprise management on Windows.\n(c) AppImage (+ DEB if Debian-family dominates) — portable breadth.\nEach format: clean-machine install + upgrade test before release.",
          explanation: {
            ar: "صيغ بقرار قناة وكلفة اختبار محسوبة؛ لا إعلان بلا اختبار.",
            en: "Formats by channel decision with counted test cost; no declaration without testing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`tauri build` رحلة كاملة لمثبّتات منصة في مجلد `bundle` بعقد إعداد صريح.",
      "صيغ كل منصة بعرفها وقناتها: `NSIS/MSI` و`DMG` و`DEB/RPM/AppImage`.",
      "بناء كل منصة على نظامها عادة؛ مصفوفة `CI` حل المنصات المتعددة المهني.",
      "أيقونات مولدة وموارد معلنة بمسارات رسمية؛ لا مسارات تطوير مفترضة في المثبّت.",
      "المثبّت يُختبر كغريب على جهاز نظيف بترقية وبيانات باقية قبل كل إصدار.",
    ],
    takeawaysEn: [
      "tauri build is a full journey to platform installers in the bundle folder under an explicit config contract.",
      "Each platform's formats by convention and channel: NSIS/MSI, DMG, DEB/RPM/AppImage.",
      "Building per platform on its OS normally; a CI matrix is the professional multi-platform solution.",
      "Generated icons and declared resources with official paths; no assumed dev paths in the installer.",
      "The installer is stranger-tested on a clean machine with upgrade and surviving data before every release.",
    ],
    glossary: [
      {
        term: "Bundle",
        definition: {
          ar: "تغليف التطبيق مثبّتات منصات بأيقونات وموارد وبيانات وصفية من قسم إعداد صريح.",
          en: "Packaging the app into platform installers with icons, resources, and metadata from an explicit config section.",
        },
      },
      {
        term: "NSIS / MSI",
        definition: {
          ar: "صيغتا مثبّت `Windows`: خفيف شائع للتوزيع المباشر ومؤسسي للإدارة المركزية.",
          en: "Windows installer formats: common light for direct distribution and enterprise for central management.",
        },
      },
      {
        term: "DMG",
        definition: {
          ar: "صورة قرص `macOS` تحمل حزمة `.app` للتوزيع المباشر المعتاد.",
          en: "A macOS disk image carrying the .app bundle for usual direct distribution.",
        },
      },
      {
        term: "AppImage",
        definition: {
          ar: "صيغة `Linux` محمولة تعمل بلا تثبيت عبر توزيعات متنوعة.",
          en: "A portable Linux format running without installation across varied distributions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-bundling-installers-demo.rs — أهداف التغليف لكل نظام
// التشغيل: rustc demo.rs -o demo && ./demo
fn main() {
    let targets = [
        ("Windows", "msi / nsis"),
        ("macOS", "dmg / app"),
        ("Linux", "deb / AppImage"),
    ];
    for (os, formats) in targets {
        println!("{os}: {formats}");
    }
    println!("one tauri.conf.json drives all bundles");
}
// المخرج المتوقع:
// Windows: msi / nsis
// macOS: dmg / app
// Linux: deb / AppImage
// one tauri.conf.json drives all bundles`,
    quiz: [
      {
        questionAr:
          "مورد يعمل في التطوير ويغيب عند مستخدم المثبّت. ما السبب الأرجح؟",
        questionEn:
          "A resource works in development and is absent for the installer user. What is the likeliest cause?",
        optionsAr: [
          "المستخدم حذف المورد عمدًا",
          "الأيقونة كبيرة أكثر من اللازم",
          "إعلان ناقص في `bundle.resources` أو مسار تطوير مفترض بدل مسار موارد رسمي",
          "إصدار التطبيق منخفض",
        ],
        optionsEn: [
          "The user deliberately deleted the resource",
          "The icon is too large",
          "A missing bundle.resources declaration or assumed dev path instead of an official resource path",
          "The app version is low",
        ],
        answer: 2,
        explanationAr:
          "أعطال التغليف لا تظهر في التطوير؛ اختبار جهاز نظيف يكشفها قبل المستخدمين.",
        explanationEn:
          "Bundling faults never show in development; clean-machine testing reveals them before users.",
      },
      {
        questionAr:
          "تريد مثبّتات ثلاث منصات وأنت على جهاز واحد. ما الحل المهني؟",
        questionEn:
          "You want three-platform installers while on one machine. What is the professional solution?",
        optionsAr: [
          "إعلان أهداف الكل وبناء منصتك فقط",
          "إرسال الثنائي نفسه لكل المنصات",
          "طلب من المستخدمين البناء بأنفسهم",
          "مصفوفة `CI` بثلاثة أنظمة تبني بالتوازي من وسم إصدار واحد وتُختبر مثبّتاتها",
        ],
        optionsEn: [
          "Declare all targets and build only your platform",
          "Send the same binary to all platforms",
          "Ask users to build it themselves",
          "A CI matrix of three systems building in parallel from one release tag, with installers tested",
        ],
        answer: 3,
        explanationAr:
          "بناء كل منصة على نظامها حقيقة أدوات وتوقيع؛ المصفوفة تحلها بلا ادعاء.",
        explanationEn:
          "Per-platform building on its OS is a tools-and-signing truth; the matrix solves it without pretense.",
      },
      {
        questionAr:
          "عميل مؤسسي يدير أجهزة `Windows` مركزيًا يطلب صيغة مثبّت. ما الاختيار؟",
        questionEn:
          "An enterprise client centrally managing Windows devices requests an installer format. What is the choice?",
        optionsAr: [
          "`MSI` لتوافقه مع الإدارة المركزية المؤسسية",
          "`AppImage` لأنه محمول",
          "`DMG` لأنه أنيق",
          "ملف مضغوط بلا مثبّت",
        ],
        optionsEn: [
          "MSI for its compatibility with enterprise central management",
          "AppImage because it is portable",
          "DMG because it is elegant",
          "A compressed file with no installer",
        ],
        answer: 0,
        explanationAr:
          "صيغة التوزيع قرار قناة؛ المؤسسي المركزي موطن `MSI` المعروف.",
        explanationEn:
          "Distribution format is a channel decision; central enterprise is MSI's known home.",
      },
      {
        questionAr:
          "لماذا اختبار ترقية فوق تثبيت سابق ببياناته جزء إلزامي من اختبار مثبّت؟",
        questionEn:
          "Why is upgrade testing over a previous install with its data a mandatory part of installer testing?",
        optionsAr: [
          "لأن التثبيت الأول لا يهم أبدًا",
          "لأن مستخدميك الحاليين يرقّون فوق بياناتهم، وكسرها أخطر من تعثر تثبيت أول",
          "لزيادة زمن الاختبار شكليًا",
          "لأن الترقيات تحدث تلقائيًا دائمًا",
        ],
        optionsEn: [
          "Because first installation never matters",
          "Because your existing users upgrade over their data, and breaking it is more dangerous than a stumbling first install",
          "To formally increase test time",
          "Because upgrades always happen automatically",
        ],
        answer: 1,
        explanationAr:
          "مسار المستخدم الحقيقي ترقية ببيانات؛ اختباره حماية ثقة قائمة.",
        explanationEn:
          "The real user path is upgrade with data; testing it protects existing trust.",
      },
    ],
  },
  {
    slug: "tauri-code-signing-notarization",
    titleAr:
      "توقيع الكود والتوثيق: ثقة أنظمة التشغيل بشهادات وهويات ناشر حقيقية",
    titleEn:
      "Code signing and notarization: OS trust through certificates and real publisher identities",
    summaryAr:
      "مثبّت غير موقّع يستقبل مستخدمك بتحذيرات مرعبة أو حظر كامل، خاصة على `macOS` حيث التوثيق (`Notarization`) بوابة عملية إلزامية. نتعلم توقيع `Windows` بشهاداته وخياراته الحديثة، وتوقيع `macOS` بهوية مطور وتوثيق آلي، وحماية مفاتيح التوقيع كأخطر أسرار مشروعك، وأتمتة كل ذلك في `CI` بأسرار محمية. التوقيع ليس زخرفة إصدار؛ هو هوية ناشر يثق بها النظام والمستخدم معًا.",
    summaryEn:
      "An unsigned installer greets your user with terrifying warnings or complete blocking, especially on macOS where notarization is a practically mandatory gate. We learn Windows signing with its certificates and modern options, macOS signing with a developer identity and automated notarization, protecting signing keys as your project's most dangerous secrets, and automating it all in CI with protected secrets. Signing is not release decoration; it is a publisher identity the OS and user trust together.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/distribute/sign/",
    prerequisitesAr: [
      "مثبّت منصتك يبنى ويُختبر من الدرس السابق؛ وفهم أن التوقيع خطوة توزيع لا تطوير.",
      "استعداد لحسابات مطور وشهادات مدفوعة غالبًا؛ لا توقيع موثوق مجانيًا بلا هوية.",
      "وعي أن مفتاح توقيع مسرّب يعني برمجيات خبيثة باسمك؛ حمايته أولوية قصوى.",
    ],
    prerequisitesEn: [
      "Your platform installer builds and is tested from the previous lesson; and understanding signing is a distribution step, not development.",
      "Readiness for developer accounts and usually paid certificates; no trusted signing free without identity.",
      "Awareness that a leaked signing key means malware in your name; protecting it is top priority.",
    ],
    objectivesAr: [
      "شرح ما يثبته التوقيع: هوية ناشر وسلامة ملف لم يُعبث به بعد التوقيع.",
      "توقيع `Windows` بشهادة مناسبة وفهم سمعة التحذيرات وخياراتها الحديثة.",
      "توقيع `macOS` بهوية مطور وتوثيق آلي وتدبيس التذكرة في الحزمة.",
      "حماية مفاتيح وشهادات التوقيع في أسرار `CI` محمية لا في المستودع أبدًا.",
      "تشخيص رفض نظام لمثبّت: توقيع ناقص أو توثيق غائب أو هوية خاطئة.",
    ],
    objectivesEn: [
      "Explain what signing proves: publisher identity and file integrity untampered after signing.",
      "Sign Windows with a suitable certificate and understand warning reputation and modern options.",
      "Sign macOS with a developer identity, automated notarization, and stapling the ticket into the bundle.",
      "Protect signing keys and certificates in protected CI secrets, never in the repo.",
      "Diagnose OS rejection of an installer: missing signing, absent notarization, or wrong identity.",
    ],
    explanationAr: [
      "التوقيع الرقمي يربط مثبّتك بهوية ناشر موثقة بشهادة، ويكشف أي عبث بالملف بعد التوقيع؛ نظام التشغيل يتحقق منه قبل التشغيل ويعرض اسم الناشر بدل «ناشر غير معروف» المرعب. هو لا يثبت أن برنامجك آمن منطقيًا، بل من نشره وأنه لم يُبدَّل في الطريق. مستخدم يرى تحذيرًا أحمر عند أول تشغيل يغلق التطبيق غالبًا ولا يعود؛ التوقيع تجربة مستخدم قبل أن يكون إجراء أمنيًا.",
      "على `Windows` تحتاج شهادة توقيع كود من جهة اعتماد، بخيارات تقليدية (`OV/EV`) وخيارات حديثة سحابية مثل `Azure Trusted Signing` تخفف إدارة المفاتيح. تحذير `SmartScreen` يعتمد سمعة الشهادة والناشر عبر الزمن والتنزيلات؛ شهادة جديدة قد تحذّر مؤقتًا رغم صحة التوقيع حتى تبني سمعتها. اضبط التوقيع في إعداد التغليف وبيئة البناء، واختبر مثبّتًا موقّعًا على جهاز نظيف كما يراه مستخدم غريب تمامًا.",
      "على `macOS` البوابة أشد: عضوية برنامج مطور `Apple`، شهادة `Developer ID` للتوزيع خارج المتجر، توقيع الحزمة بصلاحيات (`entitlements`) مضبوطة، ثم إرسالها لتوثيق `Apple` الآلي (`Notarization`) الذي يفحصها ويصدر تذكرة تُدبَّس (`staple`) في الحزمة ليعمل التحقق دون اتصال. مثبّت بلا توثيق يُحظر بـ`Gatekeeper` عند أغلب المستخدمين؛ لا طريق مختصر محترم حوله، فخطط لحساب المطور ووقت التوثيق في جدول إصدارك من البداية.",
      "مفاتيح التوقيع أخطر أسرار مشروعك: تسريبها يعني برمجيات خبيثة موقعة باسمك وثقة منهارة وشهادة ملغاة. لا تدخل مستودعًا أبدًا، ولا تُشارك بنص صريح، وتعيش في أسرار `CI` محمية بصلاحيات ضيقة وسجل استخدام، مع تدوير وإلغاء جاهزين عند الشك. وكل ثنائي جانبي يوقَّع كما يوقَّع التطبيق؛ حلقة واحدة غير موقعة تكسر سلسلة الثقة كلها عند نظام التشغيل.",
    ],
    explanationEn: [
      "Digital signing binds your installer to a certificate-verified publisher identity and reveals any tampering after signing; the OS verifies it before running and shows the publisher name instead of the terrifying 'unknown publisher'. It does not prove your program is logically safe, but who published it and that it was not swapped en route. A user seeing a red warning at first run usually closes the app and never returns; signing is user experience before it is a security procedure.",
      "On Windows you need a code-signing certificate from a certificate authority, with traditional options (OV/EV) and modern cloud options like Azure Trusted Signing easing key management. SmartScreen warnings depend on certificate and publisher reputation over time and downloads; a new certificate may warn temporarily despite valid signing until reputation builds. Configure signing in bundle config and build environment, and test a signed installer on a clean machine exactly as a stranger user sees it.",
      "On macOS the gate is stricter: Apple Developer Program membership, a Developer ID certificate for distribution outside the store, signing the bundle with tuned entitlements, then submitting to Apple's automated notarization which scans it and issues a ticket stapled into the bundle so verification works offline. An unnotarized installer is blocked by Gatekeeper for most users; there is no respectable shortcut around it, so plan the developer account and notarization time into your release schedule from the start.",
      "Signing keys are your project's most dangerous secrets: leaking them means malware signed in your name, collapsed trust, and a revoked certificate. They never enter a repo, never share as plain text, and live in protected CI secrets with narrow permissions and usage logs, with rotation and revocation ready on suspicion. Every sidecar binary is signed as the app is; one unsigned link breaks the whole trust chain at the OS.",
    ],
    sections: [
      {
        title: {
          ar: "توقيع `Windows` في إعداد التغليف",
          en: "Windows signing in bundle config",
        },
        paragraphs: {
          ar: [
            "بصمة شهادة في الإعداد وشهادة مثبتة في بيئة البناء أو خدمة توقيع سحابية؛ لا مفتاح خاص في المستودع أبدًا. البناء الموقّع يُختبر على جهاز نظيف لترى ما يراه المستخدم: اسم ناشر موثق لا تحذير ناشر مجهول.",
            "سمعة `SmartScreen` تُبنى بزمن وتنزيلات نظيفة؛ توقيع صحيح اليوم قد يحذّر مؤقتًا، فخطط توقعات إطلاقك بصدق ولا تعد بتجربة بلا تحذير فورًا.",
          ],
          en: [
            "A certificate thumbprint in config and a certificate installed in the build environment or a cloud signing service; never a private key in the repo. The signed build is tested on a clean machine to see what the user sees: a verified publisher name, not an unknown-publisher warning.",
            "SmartScreen reputation builds with time and clean downloads; correct signing today may warn temporarily, so plan launch expectations honestly and do not promise a warning-free experience immediately.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "bundle": {\n    "windows": {\n      "certificateThumbprint": "YOUR_CERT_THUMBPRINT",\n      "digestAlgorithm": "sha256",\n      "timestampUrl": "http://timestamp.digicert.com"\n    }\n  }\n}\n// شهادة + مفتاح خاص يعيشان في بيئة بناء /\n// cloud signing service — NEVER in the repository.',
          expectedOutput: "مثبّت Windows موقّع بـSHA-256 ومختوم زمنيًا من DigiCert\nخصائص الملف ← تبويب التوقيعات الرقمية يظهر الشهادة",
          explanation: {
            ar: "بصمة شهادة وختم زمني في الإعداد، ومفتاح خاص خارج المستودع دائمًا.",
            en: "Certificate thumbprint and timestamp in config, private key always outside the repo.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: مفتاح توقيع في مستودع كارثة معلنة",
            en: "Security: a signing key in a repo is a declared disaster",
          },
          body: {
            ar: "مستودع يُخترق أو يُنشر خطأ يسلّم هويتك لمهاجم يوقّع خبيثًا باسمك. أسرار `CI` محمية فقط، وتدوير فوري عند أي شك.",
            en: "A breached or accidentally published repo hands your identity to an attacker signing malware in your name. Protected CI secrets only, and immediate rotation on any suspicion.",
          },
        },
      },
      {
        title: {
          ar: "توقيع وتوثيق `macOS` آليًا",
          en: "macOS signing and notarization, automated",
        },
        paragraphs: {
          ar: [
            "هوية مطور في الإعداد وبيانات اعتماد توثيق في متغيرات بيئة محمية، فيوقّع البناء ويرسل للتوثيق ويدبّس التذكرة آليًا. وقت التوثيق جزء من زمن الإصدار؛ خطط له ولا تفاجأ به ليلة الإطلاق.",
            "صلاحيات (`entitlements`) بأقل ما يحتاجه تطبيقك فعلًا؛ صلاحية واسعة بلا حاجة تثير تدقيقًا وتوسع سطحًا بلا فائدة.",
          ],
          en: [
            "A developer identity in config and notarization credentials in protected environment variables, so the build signs, submits for notarization, and staples the ticket automatically. Notarization time is part of release time; plan for it and do not be surprised on launch night.",
            "Entitlements at the least your app truly needs; a broad entitlement without need invites scrutiny and widens surface without benefit.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بيئة (أسرار CI محمية، أبدًا في مستودع):\n# APPLE_CERTIFICATE, APPLE_CERTIFICATE_PASSWORD,\n# APPLE_SIGNING_IDENTITY, APPLE_ID, APPLE_PASSWORD, APPLE_TEAM_ID\npnpm tauri build\n# يوقّع بـDeveloper ID -> يقدم لتوثيق ->\n# staples ticket into the .app/DMG for offline Gatekeeper checks.",
          explanation: {
            ar: "هوية وتوثيق وتدبيس آلي بأسرار محمية؛ بوابة `macOS` تُعبر بخطة لا بمفاجأة.",
            en: "Identity, notarization, and stapling automated with protected secrets; the macOS gate is crossed by plan, not surprise.",
          },
          expectedOutput: "notarization: accepted, ticket stapled",
        },
        table: {
          title: {
            ar: "بوابات الثقة بحسب المنصة",
            en: "Trust gates by platform",
          },
          headers: {
            ar: ["المنصة", "البوابة", "بدونها", "الحل"],
            en: ["Platform", "Gate", "Without it", "Solution"],
          },
          rows: [
            {
              cellsAr: [
                "`Windows`",
                "`SmartScreen` وسمعة شهادة",
                "تحذير ناشر مجهول مرعب",
                "شهادة توقيع وبناء سمعة بزمن",
              ],
              cellsEn: [
                "Windows",
                "SmartScreen and certificate reputation",
                "Terrifying unknown-publisher warning",
                "Signing certificate and reputation over time",
              ],
            },
            {
              cellsAr: [
                "`macOS`",
                "`Gatekeeper` وتوثيق",
                "حظر عند أغلب المستخدمين",
                "`Developer ID` وتوثيق وتدبيس",
              ],
              cellsEn: [
                "macOS",
                "Gatekeeper and notarization",
                "Blocked for most users",
                "Developer ID, notarization, stapling",
              ],
            },
            {
              cellsAr: [
                "`Linux`",
                "حزم ومستودعات موقعة غالبًا",
                "ثقة أقل وتثبيت يدوي متعثر",
                "حزم موقعة وقنوات توزيع معروفة",
              ],
              cellsEn: [
                "Linux",
                "Signed packages and repositories usually",
                "Less trust and stumbling manual install",
                "Signed packages and known distribution channels",
              ],
            },
            {
              cellsAr: [
                "كل المنصات",
                "مفاتيح توقيع محمية",
                "خبيث باسمك عند التسريب",
                "أسرار `CI` ضيقة وتدوير جاهز",
              ],
              cellsEn: [
                "All platforms",
                "Protected signing keys",
                "Malware in your name on leak",
                "Narrow CI secrets and ready rotation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حساب مطور `Apple` كلفة توزيع حقيقية",
            en: "Note: an Apple developer account is a real distribution cost",
          },
          body: {
            ar: "عضوية سنوية وشهادات وتوثيق جزء من اقتصاد توزيع `macOS`؛ احسبها في نموذج منتجك من البداية لا عند أول مثبّت محظور.",
            en: "Annual membership, certificates, and notarization are part of macOS distribution economics; count them in your product model from the start, not at the first blocked installer.",
          },
        },
      },
      {
        title: {
          ar: "حماية المفاتيح وأتمتة التوقيع",
          en: "Key protection and signing automation",
        },
        paragraphs: {
          ar: [
            "توقيع يدوي على جهاز مطور واحد عنق زجاجة ومخاطرة؛ أتمتة `CI` بأسرار محمية توقّع كل إصدار بثبات وسجل. صلاحيات الأسرار لأقل أشخاص ومهام، ومراجعة سجل استخدام دوريًا، وخطة إلغاء وتدوير مكتوبة قبل الحاجة إليها لا بعد حادث.",
            "اختبر مثبّتًا موقّعًا كما يراه غريب: تنزيل من قناة التوزيع الفعلية على جهاز نظيف، لا من مجلد بناء محلي يتجاوز فحوصات التنزيل.",
          ],
          en: [
            "Manual signing on one developer machine is a bottleneck and a risk; CI automation with protected secrets signs every release consistently with a log. Secret permissions for the fewest people and jobs, periodic usage-log review, and a written revocation and rotation plan before needing it, not after an incident.",
            "Test a signed installer as a stranger sees it: downloaded from the actual distribution channel on a clean machine, not from a local build folder bypassing download checks.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# انضباط توقيع CI:\n# - Secrets only in protected CI secret store, least-privilege access\n# - Sign app + every sidecar binary in the same pipeline\n# - Verify signature after build; fail release if verification fails\n# - Test downloaded installer on clean machine (real user path)\n# - Written revocation/rotation plan before first release",
          expectedOutput: "خط CI يوقّع التطبيق وكل جانبي، ثم يتحقق من التوقيع\nفشل التحقق ← يفشل الإصدار ولا يُنشر\nوالمثبّت المنزَّل يُختبر على جهاز نظيف",
          explanation: {
            ar: "انضباط توقيع مؤتمت وموثق ومتحقق منه؛ ثقة تُبنى بنظام لا بجهد فردي.",
            en: "Automated, documented, verified signing discipline; trust built by system, not individual effort.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توقيع صحيح وسمعة لم تُبنَ بعد",
            en: "Warning: correct signing with reputation not yet built",
          },
          body: {
            ar: "شهادة جديدة قد تحذّر رغم صحتها حتى تتراكم تنزيلات نظيفة. أخبر مستخدميك الأوائل بصدق ولا تعد بتجربة صامتة فورًا.",
            en: "A new certificate may warn despite validity until clean downloads accumulate. Tell early users honestly and do not promise an instantly silent experience.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مفتاح خاص في مستودع أو رسالة",
          en: "Security trap: a private key in a repo or message",
        },
        body: {
          ar: "تسريب واحد يسلّم هويتك لمهاجم. أسرار `CI` محمية فقط، وتدوير وإلغاء فوريان عند أي شك تسريب.",
          en: "One leak hands your identity to an attacker. Protected CI secrets only, and immediate rotation and revocation on any leak suspicion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: توقيع التطبيق ونسيان جانبي",
          en: "Trap: signing the app and forgetting a sidecar",
        },
        body: {
          ar: "ثنائي جانبي غير موقّع يكسر سلسلة الثقة ويحجبه النظام. وقّع كل ثنائي في خط البناء نفسه وتحقق آليًا.",
          en: "An unsigned sidecar binary breaks the trust chain and gets blocked by the OS. Sign every binary in the same pipeline and verify automatically.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اكتشاف بوابة توثيق `macOS` ليلة الإطلاق",
          en: "Trap: discovering the macOS notarization gate on launch night",
        },
        body: {
          ar: "حساب مطور وشهادة وتوثيق يحتاجون وقتًا وكلفة. خطط لهم في جدول الإصدار واقتصاد المنتج من البداية.",
          en: "A developer account, certificate, and notarization need time and cost. Plan them in the release schedule and product economics from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة توقيع منصاتك بكلفة ووقت صريحين",
          en: "Exercise 1: a signing plan for your platforms with explicit cost and time",
        },
        prompt: {
          ar: "اكتب خطة توقيع لكل منصة تستهدفها: شهادة وحساب وكلفة ووقت إعداد وأتمتة `CI` وحماية مفاتيح وخطة إلغاء عند تسريب.",
          en: "Write a signing plan per target platform: certificate, account, cost, setup time, CI automation, key protection, and a leak revocation plan.",
        },
        requirements: {
          ar: [
            "منصة بمنصة بشهادة وحساب وكلفة مذكورة.",
            "مفاتيح في أسرار محمية فقط بخطة تدوير مكتوبة.",
            "اختبار مثبّت موقّع من قناة توزيع فعلية على جهاز نظيف.",
          ],
          en: [
            "Platform by platform with certificate, account, and cost stated.",
            "Keys only in protected secrets with a written rotation plan.",
            "Signed installer tested from the actual distribution channel on a clean machine.",
          ],
        },
        hint: {
          ar: "ابحث أسعار وحسابات اليوم من مصادر رسمية؛ لا تعتمد أرقامًا قديمة من ذاكرة.",
          en: "Research today's prices and accounts from official sources; do not rely on old remembered numbers.",
        },
        solution: {
          language: "text",
          code: "Windows: code-signing cert (or Azure Trusted Signing),\n  reputation builds over downloads; secrets in CI.\nmacOS: Apple Developer membership + Developer ID +\n  notarization + stapling; plan account lead time.\nLinux: signed packages via known channels.\nKeys: protected CI secrets only; revocation plan written.",
          explanation: {
            ar: "خطة بكلفة ووقت وحماية صريحة؛ توقيع يُدار كمشروع لا كمفاجأة إطلاق.",
            en: "A plan with explicit cost, time, and protection; signing managed as a project, not a launch surprise.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شخّص ثلاثة رفضات نظام لمثبّتات",
          en: "Exercise 2: diagnose three OS rejections of installers",
        },
        prompt: {
          ar: "لكل رفض حدّد السبب والإصلاح: (أ) `Gatekeeper` يحظر تطبيق `macOS`؛ (ب) `SmartScreen` يحذّر رغم توقيع صحيح جديد؛ (ج) جانبي يُحجب بينما التطبيق يعمل.",
          en: "For each rejection name cause and fix: (a) Gatekeeper blocks a macOS app; (b) SmartScreen warns despite correct new signing; (c) a sidecar is blocked while the app works.",
        },
        requirements: {
          ar: [
            "سبب وإصلاح لكل رفض مربوط ببوابة منصة محددة.",
            "تمييز عطل توقيع عن سمعة لم تُبنَ بعد.",
            "تحقق آلي في خط البناء يمنع تكرار كل رفض.",
          ],
          en: [
            "Cause and fix per rejection tied to a specific platform gate.",
            "Distinguish a signing fault from reputation not yet built.",
            "Automated pipeline verification preventing each rejection recurring.",
          ],
        },
        hint: {
          ar: "ارجع لجدول بوابات الثقة: توثيق، سمعة، سلسلة ثنائيات كاملة.",
          en: "Return to the trust-gates table: notarization, reputation, complete binary chain.",
        },
        solution: {
          language: "text",
          code: "(a) Missing notarization -> Developer ID sign + notarize + staple.\n(b) New-cert reputation -> keep signing consistently, honest user note.\n(c) Unsigned sidecar -> sign every binary, verify in pipeline.",
          explanation: {
            ar: "كل رفض بوابة معروفة بعلاج معروف؛ التشخيص بالبوابة لا بالتخمين.",
            en: "Every rejection is a known gate with a known treatment; diagnose by gate, not guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التوقيع هوية ناشر وسلامة ملف؛ تجربة مستخدم وثقة نظام في آن واحد.",
      "`Windows` بشهادة وسمعة تتراكم، و`macOS` بهوية مطور وتوثيق وتدبيس إلزاميين عمليًا.",
      "مفاتيح التوقيع أخطر أسرار المشروع: أسرار `CI` محمية وتدوير جاهز، لا مستودع أبدًا.",
      "كل ثنائي جانبي يوقَّع ويُتحقق منه آليًا في خط البناء نفسه.",
      "مثبّت موقّع يُختبر من قناة توزيع فعلية على جهاز نظيف كما يراه غريب.",
    ],
    takeawaysEn: [
      "Signing is publisher identity and file integrity; user experience and OS trust at once.",
      "Windows with a certificate and accumulating reputation; macOS with developer identity, notarization, and stapling practically mandatory.",
      "Signing keys are the project's most dangerous secrets: protected CI secrets and ready rotation, never a repo.",
      "Every sidecar binary is signed and automatically verified in the same pipeline.",
      "A signed installer is tested from the actual distribution channel on a clean machine as a stranger sees it.",
    ],
    glossary: [
      {
        term: "Code signing",
        definition: {
          ar: "توقيع رقمي يربط مثبّتًا بهوية ناشر موثقة ويكشف عبثًا بالملف بعد التوقيع.",
          en: "A digital signature binding an installer to a verified publisher identity and revealing post-signing tampering.",
        },
      },
      {
        term: "Notarization",
        definition: {
          ar: "توثيق `Apple` الآلي: فحص حزمة موقعة وإصدار تذكرة تسمح بتشغيلها دون حظر `Gatekeeper`.",
          en: "Apple's automated check of a signed bundle issuing a ticket allowing it to run without Gatekeeper blocking.",
        },
      },
      {
        term: "Stapling",
        definition: {
          ar: "تدبيس تذكرة التوثيق داخل الحزمة ليعمل تحقق `Gatekeeper` دون اتصال بالشبكة.",
          en: "Attaching the notarization ticket inside the bundle so Gatekeeper verification works offline.",
        },
      },
      {
        term: "SmartScreen",
        definition: {
          ar: "بوابة سمعة `Windows` تحذّر من مثبّتات ناشرين جدد حتى تتراكم تنزيلات نظيفة موقعة.",
          en: "Windows' reputation gate warning on new publishers' installers until clean signed downloads accumulate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-code-signing-notarization-demo.rs — فحص جاهزية التوقيع
// التشغيل: rustc demo.rs -o demo && ./demo
fn signing_ready(certificate: Option<&str>, identity: Option<&str>) -> bool {
    // بلا شهادة وهوية ناشر حقيقية لا توقيع ولا توثيق
    certificate.is_some() && identity.is_some()
}

fn main() {
    println!("with cert+identity: {}", signing_ready(Some("cert.p12"), Some("Sanad")));
    println!("without cert: {}", signing_ready(None, Some("Sanad")));
    println!("never commit signing keys to git");
}
// المخرج المتوقع:
// with cert+identity: true
// without cert: false
// never commit signing keys to git`,
    quiz: [
      {
        questionAr:
          "تطبيق `macOS` موقّع بهوية مطور لكن `Gatekeeper` يحظره عند المستخدمين. ما الناقص الأرجح؟",
        questionEn:
          "A macOS app signed with a developer identity but Gatekeeper blocks it for users. What is the likeliest missing piece?",
        optionsAr: [
          "أيقونة أكبر حجمًا",
          "اسم منتج أقصر",
          "صلاحيات واجهة أوسع",
          "التوثيق (`Notarization`) وتدبيس تذكرته في الحزمة",
        ],
        optionsEn: [
          "A larger icon",
          "A shorter product name",
          "Broader UI permissions",
          "Notarization and stapling its ticket into the bundle",
        ],
        answer: 3,
        explanationAr:
          "توقيع `macOS` وحده لا يكفي؛ التوثيق بوابة التوزيع خارج المتجر العملية.",
        explanationEn:
          "macOS signing alone does not suffice; notarization is the practical gate for outside-store distribution.",
      },
      {
        questionAr:
          "مثبّت `Windows` موقّع صحيحًا بشهادة جديدة يحذّر منه `SmartScreen`. ما التفسير والتصرف؟",
        questionEn:
          "A correctly signed Windows installer with a new certificate is warned by SmartScreen. Explanation and behavior?",
        optionsAr: [
          "سمعة لم تُبنَ بعد؛ واصل التوقيع باتساق وأخبر مستخدميك الأوائل بصدق",
          "التوقيع فاسد حتمًا ويجب حذف الشهادة",
          "أوقف التوقيع لتختفي التحذيرات",
          "غيّر اسم المنتج كل إصدار",
        ],
        optionsEn: [
          "Reputation not yet built; keep signing consistently and tell early users honestly",
          "Signing is certainly corrupt and the certificate must be deleted",
          "Stop signing so warnings disappear",
          "Change the product name every release",
        ],
        answer: 0,
        explanationAr:
          "السمعة تتراكم بتنزيلات نظيفة موقعة؛ الصبر والصدق جزء من خطة الإطلاق.",
        explanationEn:
          "Reputation accumulates with clean signed downloads; patience and honesty are part of the launch plan.",
      },
      {
        questionAr:
          "مفتاح توقيع خاص وُجد في مستودع عام بالخطأ. ما التصرف الفوري؟",
        questionEn:
          "A private signing key was found in a public repo by mistake. What is the immediate behavior?",
        optionsAr: [
          "حذف الملف من المستودع واعتبار الأمر منتهيًا",
          "إلغاء الشهادة وتدوير المفتاح فورًا واعتبار كل توقيع به مشبوهًا",
          "تجاهله إن لم يلاحظه أحد",
          "تغيير اسم المستودع",
        ],
        optionsEn: [
          "Delete the file from the repo and consider it done",
          "Revoke the certificate and rotate the key immediately, treating every signature with it as suspect",
          "Ignore it if nobody noticed",
          "Rename the repository",
        ],
        answer: 1,
        explanationAr:
          "مفتاح منشور هوية مسروقة؛ الحذف لا يسترد نسخًا أُخذت، الإلغاء وحده يحمي.",
        explanationEn:
          "A published key is a stolen identity; deletion does not recall taken copies, only revocation protects.",
      },
      {
        questionAr:
          "تطبيق موقّع يعمل وبرنامجه الجانبي يُحجب من النظام. ما السبب الأرجح؟",
        questionEn:
          "A signed app works and its sidecar is blocked by the OS. What is the likeliest cause?",
        optionsAr: [
          "الجانبي يحتاج أيقونة خاصة",
          "الواجهة تمنع الجانبي",
          "الجانبي غير موقّع؛ سلسلة الثقة تشمل كل ثنائي في الحزمة",
          "اسم الجانبي طويل",
        ],
        optionsEn: [
          "The sidecar needs its own icon",
          "The UI blocks the sidecar",
          "The sidecar is unsigned; the trust chain includes every binary in the bundle",
          "The sidecar name is long",
        ],
        answer: 2,
        explanationAr:
          "حلقة غير موقعة واحدة تكسر ثقة الحزمة كلها عند نظام التشغيل.",
        explanationEn:
          "One unsigned link breaks the whole bundle's trust at the OS.",
      },
    ],
  },
  {
    slug: "tauri-updater-ci-releases",
    titleAr: "التحديثات والإصدارات: محدّث موقّع و`CI` بمصفوفة منصات من وسم واحد",
    titleEn:
      "Updates and releases: a signed updater and a platform-matrix CI from one tag",
    summaryAr:
      "إصدار أول بلا طريق تحديث آمن يعني مستخدمين عالقين على أخطاء وثغرات. نبني تحديثات موقعة بإضافة `updater`: مفاتيح توقيع تحديث، ملف `latest.json`، فحص وتثبيت وإعادة تشغيل باحترام، وخط `CI` بمصفوفة أنظمة ثلاثة يبني ويوقّع وينشر من وسم إصدار واحد عبر `tauri-action`. إصدار منضبط قابل للتكرار هو الفرق بين منتج يعيش ومثبّت يُنسى.",
    summaryEn:
      "A first release with no safe update path means users stuck on bugs and vulnerabilities. We build signed updates with the updater plugin: update signing keys, a latest.json file, respectful check/install/relaunch, and a three-OS matrix CI pipeline building, signing, and publishing from one release tag via tauri-action. A disciplined repeatable release is the difference between a living product and a forgotten installer.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/plugin/updater/",
    prerequisitesAr: [
      "مثبّتات موقعة من الدرسين السابقين؛ وفهم أن التحديث قناة ثقة أخطر من التثبيت الأول.",
      "حساب `GitHub` ومستودع مشروع؛ أمثلة `CI` بـ`GitHub Actions` و`tauri-action`.",
      "انضباط ترقيم إصدارات `semver` ووسوم `git` من كورس `Git`.",
    ],
    prerequisitesEn: [
      "Signed installers from the previous two lessons; and understanding updates are a more dangerous trust channel than first installation.",
      "A GitHub account and project repo; CI examples with GitHub Actions and tauri-action.",
      "Semantic versioning and git tag discipline from the Git course.",
    ],
    objectivesAr: [
      "تهيئة إضافة `updater` بمفاتيح توقيع تحديث ونقاط نهاية آمنة.",
      "فحص تحديث وتثبيته وإعادة تشغيل باحترام عمل المستخدم غير المحفوظ.",
      "بناء خط `CI` بمصفوفة أنظمة يبني ويوقّع وينشر مثبّتات من وسم واحد.",
      "إدارة إصدارات بترقيم وملاحظات وتراجع آمن عند إصدار معيب.",
      "حماية مفاتيح تحديث وأسرار `CI` كأخطر أصول قناة التوزيع.",
    ],
    objectivesEn: [
      "Configure the updater plugin with update signing keys and secure endpoints.",
      "Check for, install, and relaunch an update respecting unsaved user work.",
      "Build a matrix CI pipeline building, signing, and publishing installers from one tag.",
      "Manage releases with versioning, notes, and safe rollback on a defective release.",
      "Protect update keys and CI secrets as the distribution channel's most dangerous assets.",
    ],
    explanationAr: [
      "محدّث `Tauri` يفحص نقطة نهاية (`endpoint`) عن ملف وصف إصدار (`latest.json` غالبًا) فيه الإصدار الجديد وروابط مثبّتات كل منصة وتوقيعاتها، فيقارن بإصدار التطبيق الحالي ويعرض التحديث. التوقيع هنا منفصل عن توقيع نظام التشغيل: زوج مفاتيح تحديث خاص، عامّه في إعداد التطبيق وخاصّه سر بناء، يتحقق التطبيق به أن حزمة التحديث منك فعلًا ولم تُبدَّل. محدّث بلا توقيع باب تنفيذ عن بعد لأي مخترق خادم.",
      "تجربة التحديث احترام قبل تقنية: فحص هادئ دوري أو عند طلب المستخدم، إشعار واضح بما سيتغير، تثبيت لا يفقد عملًا غير محفوظ، وإعادة تشغيل بإذن أو في لحظة آمنة. تحديث قسري صامت يغلق التطبيق على مسودة مستخدم يدمّر الثقة أسرع من أي عطل. واستثناء وحيد مبرر: إصلاح ثغرة حرجة بإلحاح معلن وشرح صريح، لا صمت متخفٍ.",
      "خط إصدار `CI` بمصفوفة أنظمة (`Windows` و`macOS` و`Linux`) يستخدم إجراء `tauri-action` الرسمي: وسم إصدار واحد يشغّل بناءً وتوقيعًا وتغليفًا متوازيًا، وينشر مثبّتات وملف تحديث في إصدار `GitHub` واحد. أسرار التوقيع والتوثيق ومفتاح التحديث في أسرار `CI` المحمية، وخطوات تحقق تفشل الإصدار إن غاب توقيع أو مثبّت منصة. إصدار يدوي من جهاز مطور لا يتكرر بثبات ولا يُدقَّق؛ خط مؤتمت موثق هو منتجك الحقيقي المتكرر.",
      "إدارة الإصدار انضباط مستمر: ترقيم `semver` صادق، ملاحظات إصدار يفهمها مستخدم لا قائمة التزامات خام، قناة تجريبية منفصلة عن مستقرة عند النضج، وخطة تراجع بإصدار إصلاح سريع لا سحب صامت يكسر محدّثات. إصدار معيب يصل مستخدمين حتمًا يومًا؛ سرعة إصلاحه وصدق إعلانه يحددان ثقة طويلة الأمد أكثر من كمال مستحيل.",
    ],
    explanationEn: [
      "Tauri's updater checks an endpoint for a release description file (usually latest.json) containing the new version, per-platform installer links, and their signatures, compares with the current app version, and offers the update. Signing here is separate from OS signing: a dedicated update key pair, public key in app config and private key a build secret, by which the app verifies the update bundle is truly yours and unswapped. An unsigned updater is a remote-execution door for any server compromiser.",
      "Update experience is respect before technology: quiet periodic or user-requested checking, clear notice of what changes, installation losing no unsaved work, and relaunch with permission or at a safe moment. A silent forced update closing the app on a user draft destroys trust faster than any bug. One justified exception: a critical vulnerability fix with declared urgency and explicit explanation, not disguised silence.",
      "A matrix CI release pipeline (Windows, macOS, Linux) uses the official tauri-action: one release tag triggers parallel building, signing, and bundling, publishing installers and an update file in one GitHub release. Signing, notarization, and update-key secrets live in protected CI secrets, and verification steps fail the release if a signature or platform installer is missing. A manual release from a developer machine neither repeats consistently nor audits; a documented automated pipeline is your real recurring product.",
      "Release management is continuous discipline: honest semantic versioning, release notes a user understands rather than a raw commit list, a beta channel separate from stable at maturity, and a rollback plan via a fast fix release, not silent withdrawal breaking updaters. A defective release will reach users someday inevitably; fix speed and announcement honesty determine long-term trust more than impossible perfection.",
    ],
    sections: [
      {
        title: {
          ar: "تهيئة المحدّث بمفتاح عام ونقطة نهاية",
          en: "Configuring the updater with public key and endpoint",
        },
        paragraphs: {
          ar: [
            "مفتاح عام في الإعداد يتحقق به التطبيق، وخاص في أسرار البناء يوقّع به خط الإصدار، ونقطة نهاية `HTTPS` تصف أحدث إصدار. توليد الزوج بأمر `CLI` مرة واحدة وحماية خاصّه كأخطر سر توزيع؛ فقدانه يعني عجز تحديث مستخدمين قائمين بثقة.",
            "إنشاء مصنوعات تحديث (`createUpdaterArtifacts`) في التغليف ينتج حزم تحديث موقعة بجانب المثبّتات؛ نسيانه يعني محدّثًا بلا ما يثبّته.",
          ],
          en: [
            "A public key in config the app verifies with, a private key in build secrets the release pipeline signs with, and an HTTPS endpoint describing the latest release. Generate the pair once with the CLI and protect the private key as the most dangerous distribution secret; losing it means inability to update existing users trustworthily.",
            "createUpdaterArtifacts in bundling produces signed update bundles beside installers; forgetting it means an updater with nothing to install.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "bundle": { "createUpdaterArtifacts": true },\n  "plugins": {\n    "updater": {\n      "pubkey": "YOUR_UPDATE_PUBLIC_KEY",\n      "endpoints": [\n        "https://github.com/you/your-app/releases/latest/download/latest.json"\n      ]\n    }\n  }\n}\n// Private key: TAURI_SIGNING_PRIVATE_KEY in protected CI secrets only.',
          expectedOutput: "عند إصدار أحدث: التطبيق يكتشف latest.json ويعرض التحديث\nولا يُثبَّت تحديث توقيعه لا يطابق المفتاح العام",
          explanation: {
            ar: "مفتاح عام ونقطة نهاية ومصنوعات تحديث؛ خاص التوقيع سر بناء محمي دائمًا.",
            en: "Public key, endpoint, and update artifacts; the signing private key always a protected build secret.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: مفتاح تحديث خاص مسرّب تنفيذ عن بعد",
            en: "Security: a leaked update private key is remote execution",
          },
          body: {
            ar: "من يملك خاص التحديث يدفع كودًا موقّعًا موثوقًا لأجهزة مستخدميك كلهم. حمايته وتدويره بخطة مكتوبة أولوية قصوى.",
            en: "Whoever holds the update private key pushes trusted signed code to all your users' devices. Protecting it and rotating by written plan is top priority.",
          },
        },
      },
      {
        title: {
          ar: "فحص وتثبيت وإعادة تشغيل باحترام",
          en: "Check, install, and relaunch with respect",
        },
        paragraphs: {
          ar: [
            "فحص هادئ، عرض واضح بإصدار وملاحظات، تثبيت بتقدم مرئي، وإعادة تشغيل بعد حفظ عمل المستخدم أو إذنه. إضافة `process` تعيد التشغيل (`relaunch`) بعد تثبيت ناجح؛ فشل تثبيت يبقي الإصدار الحالي يعمل ويرسالة مفهومة.",
            "لا تحديث قسري صامت على عمل غير محفوظ أبدًا؛ الاستثناء الأمني الحرج يُعلن ويُشرح صراحة.",
          ],
          en: [
            "Quiet checking, clear offer with version and notes, installation with visible progress, and relaunch after saving user work or with permission. The process plugin relaunches after successful installation; installation failure keeps the current version working with an understandable message.",
            "Never a silent forced update over unsaved work; the critical security exception is declared and explicitly explained.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { check } from "@tauri-apps/plugin-updater";\nimport { relaunch } from "@tauri-apps/plugin-process";\n\nconst update = await check();\nif (update) {\n  console.log(`update ${update.version} available: ${update.body}`);\n  // اسأل مستخدمًا، احفظ مسودات، ثم:\n  await update.downloadAndInstall();\n  await relaunch();\n}',
          explanation: {
            ar: "فحص وعرض وتثبيت وإعادة تشغيل بإذن وحفظ؛ تحديث يحترم عمل المستخدم.",
            en: "Check, offer, install, and relaunch with permission and saving; an update respecting user work.",
          },
          expectedOutput: "update 1.1.0 available",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ملاحظات تحديث بلغة مستخدم",
            en: "Tip: update notes in user language",
          },
          body: {
            ar: "ملاحظات إصدار تشرح فائدة وإصلاحًا بلغة بسيطة ترفع قبول التحديث؛ قائمة التزامات خام تخيف وتُرفض.",
            en: "Release notes explaining benefit and fixes in simple language raise update acceptance; a raw commit list frightens and gets refused.",
          },
        },
      },
      {
        title: {
          ar: "خط إصدار بمصفوفة أنظمة من وسم واحد",
          en: "A matrix release pipeline from one tag",
        },
        paragraphs: {
          ar: [
            "وسم إصدار يشغّل ثلاث وظائف بناء متوازية بأنظمة حقيقية، كل توقّع وتغلّف منصتها، ثم نشر موحد بمثبّتات وملف تحديث. فشل منصة واحدة يفشل الإصدار كله بصوت عالٍ بدل نشر ناقص صامت يكتشفه مستخدمو تلك المنصة.",
            "ذاكرة اعتماديات مؤقتة (`cache`) تسرّع الخط، لكن بناء نظيفًا دوريًا يتحقق أن لا اعتماد على حالة محلية خفية.",
          ],
          en: [
            "A release tag triggers three parallel build jobs on real systems, each signing and bundling its platform, then unified publishing with installers and update file. One platform's failure fails the whole release loudly instead of silent partial publishing discovered by that platform's users.",
            "Dependency caching speeds the pipeline, but periodic clean builds verify no dependence on hidden local state.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# .github/workflows/release.yml (sketch)\nname: Release\non:\n  push:\n    tags: ["v*"]\njobs:\n  build:\n    strategy:\n      matrix:\n        platform: [windows-latest, macos-latest, ubuntu-22.04]\n    runs-on: ${{ matrix.platform }}\n    steps:\n      - uses: actions/checkout@v4\n      - uses: tauri-apps/tauri-action@v0\n        env:\n          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n          TAURI_SIGNING_PRIVATE_KEY: ${{ secrets.TAURI_SIGNING_PRIVATE_KEY }}\n        with:\n          tagName: ${{ github.ref_name }}\n          releaseName: "Sanad Files ${{ github.ref_name }}"\n          releaseDraft: true',
          expectedOutput: "دفع وسم v1.0.0 ← ثلاث وظائف بناء (Windows/macOS/Ubuntu)\nوإصدار GitHub مسودة بمثبّتات الأنظمة الثلاثة للمراجعة قبل النشر",
          explanation: {
            ar: "وسم واحد ومصفوفة أنظمة وإجراء رسمي وأسرار محمية؛ إصدار مسودة يُراجَع قبل نشر.",
            en: "One tag, a system matrix, the official action, and protected secrets; a draft release reviewed before publishing.",
          },
        },
        table: {
          title: {
            ar: "إدارة إصدار وتراجع آمن",
            en: "Release management and safe rollback",
          },
          headers: {
            ar: ["الموقف", "التصرف", "لماذا", "ممنوع"],
            en: ["Situation", "Behavior", "Why", "Forbidden"],
          },
          rows: [
            {
              cellsAr: [
                "إصدار سليم",
                "نشر بملاحظات مستخدم واضحة",
                "ثقة وقبول تحديث",
                "ملاحظات التزامات خام",
              ],
              cellsEn: [
                "Sound release",
                "Publish with clear user notes",
                "Trust and update acceptance",
                "Raw commit-list notes",
              ],
            },
            {
              cellsAr: [
                "عيب بسيط مكتشف",
                "إصدار إصلاح سريع مرقم",
                "ترقية نظيفة فوق المعيب",
                "سحب صامت يكسر محدّثات",
              ],
              cellsEn: [
                "Simple defect found",
                "Fast numbered fix release",
                "Clean upgrade over the defective",
                "Silent withdrawal breaking updaters",
              ],
            },
            {
              cellsAr: [
                "ثغرة حرجة",
                "تحديث عاجل معلن مشروح",
                "حماية مستخدمين بسرعة وصدق",
                "تحديث قسري صامت متخفٍ",
              ],
              cellsEn: [
                "Critical vulnerability",
                "Declared explained urgent update",
                "Protect users fast and honestly",
                "Disguised silent forced update",
              ],
            },
            {
              cellsAr: [
                "ميزة تجريبية",
                "قناة تجريبية منفصلة",
                "مخاطرة بلا تهديد مستقر",
                "تجريب على مستخدمين مستقرين",
              ],
              cellsEn: [
                "Experimental feature",
                "Separate beta channel",
                "Risk without threatening stable",
                "Experimenting on stable users",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إصدار مسودة يُراجَع قبل النشر دائمًا",
            en: "Warning: a draft release is always reviewed before publishing",
          },
          body: {
            ar: "نشر آلي فوري بلا مراجعة مثبّتات وملاحظات وتوقيعات مقامرة. مسودة تُفحص ثم تُنشر بوعي كل مرة.",
            en: "Instant automated publishing without reviewing installers, notes, and signatures is gambling. A draft is inspected, then consciously published every time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: محدّث بلا توقيع حزم",
          en: "Security trap: an updater without bundle signing",
        },
        body: {
          ar: "نقطة نهاية مخترقة تدفع كودًا لأجهزة مستخدميك كلهم. توقيع تحديث بمفتاح عام في التطبيق وخاص محمي دائمًا.",
          en: "A compromised endpoint pushes code to all your users' devices. Update signing with a public key in the app and protected private key, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تحديث قسري يغلق على عمل غير محفوظ",
          en: "Trap: a forced update closing over unsaved work",
        },
        body: {
          ar: "ثقة تدمرها إعادة تشغيل مفاجئة أسرع من أي عطل. حفظ وإذن ولحظة آمنة، واستثناء حرج معلن فقط.",
          en: "Trust destroyed by a surprise relaunch is faster than any bug. Saving, permission, and a safe moment, with only a declared critical exception.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إصدار يدوي من جهاز مطور واحد",
          en: "Trap: manual releasing from one developer machine",
        },
        body: {
          ar: "لا يتكرر بثبات ولا يُدقَّق وينسى منصات وتوقيعات. خط مصفوفة مؤتمت بمسودة مراجعة هو الإصدار المهني.",
          en: "It neither repeats consistently nor audits, and forgets platforms and signatures. An automated matrix pipeline with reviewed draft is the professional release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محدّث موقّع من إصدار تجريبي إلى أحدث",
          en: "Exercise 1: a signed updater from a test release to a newer one",
        },
        prompt: {
          ar: "هيّئ إضافة `updater` بمفاتيح ونقطة نهاية، انشر إصدارين تجريبيين، واثبت أن الأول يكتشف الثاني ويثبّته ويعيد التشغيل باحترام مسودة محفوظة.",
          en: "Configure the updater plugin with keys and endpoint, publish two test releases, and prove the first discovers, installs, and relaunches to the second respecting a saved draft.",
        },
        requirements: {
          ar: [
            "مفتاح عام في إعداد وخاص في أسرار محمية فقط.",
            "فحص وعرض وتثبيت وإعادة تشغيل تعمل فعليًا بين إصدارين.",
            "مسودة غير محفوظة لا تضيع أثناء التحديث.",
          ],
          en: [
            "Public key in config and private key only in protected secrets.",
            "Check, offer, install, and relaunch actually working between two releases.",
            "An unsaved draft is not lost during the update.",
          ],
        },
        hint: {
          ar: "ابدأ بقناة تجريبية أو مستودع اختبار؛ لا تجرّب محدّثًا أول مرة على مستخدمين حقيقيين.",
          en: "Start with a beta channel or test repo; never try an updater first time on real users.",
        },
        solution: {
          language: "bash",
          code: "pnpm tauri signer generate -w ~/.tauri/myapp.key\n# pubkey -> tauri.conf.json plugins.updater\n# مفتاح خاص -> سر CI محمي TAURI_SIGNING_PRIVATE_KEY\n# Publish v0.1.0, install it, publish v0.1.1, verify update flow",
          explanation: {
            ar: "مفاتيح مولدة ومحمية وتدفق تحديث مثبت بين إصدارين حقيقيين.",
            en: "Generated protected keys and an update flow proven between two real releases.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خط مصفوفة إصدار بمسودة مراجعة",
          en: "Exercise 2: a matrix release pipeline with reviewed draft",
        },
        prompt: {
          ar: "ابنِ خط `GitHub Actions` بمصفوفة أنظمة ثلاثة وإجراء `tauri-action` وأسرار توقيع محمية، وأصدر مسودة من وسم وراجع مثبّتاتها قبل نشر.",
          en: "Build a GitHub Actions pipeline with a three-system matrix, tauri-action, and protected signing secrets, and produce a draft from a tag, reviewing its installers before publishing.",
        },
        requirements: {
          ar: [
            "وسم واحد يشغّل بناء منصات ثلاث بالتوازي.",
            "أسرار توقيع وتحديث في أسرار `CI` فقط بلا تسريب سجلات.",
            "مسودة إصدار تُراجَع مثبّتاتها وملاحظاتها قبل نشر واعٍ.",
          ],
          en: [
            "One tag triggers three-platform builds in parallel.",
            "Signing and update secrets only in CI secrets with no log leakage.",
            "A draft release whose installers and notes are reviewed before conscious publishing.",
          ],
        },
        hint: {
          ar: "ابدأ بمسودة دائمًا؛ النشر الآلي الفوري مرحلة نضج لاحقة بتحققات كاملة.",
          en: "Always start with a draft; instant automated publishing is a later maturity stage with complete verifications.",
        },
        solution: {
          language: "bash",
          code: "git tag v0.2.0 && git push origin v0.2.0\n# مصفوفة CI تبني Windows/macOS/Linux وتوقّع وتحزم,\n# تنشئ إصدار مسودة بمثبتات + latest.json.\n# Review draft -> test installers -> publish consciously.",
          explanation: {
            ar: "وسم ومصفوفة ومسودة مراجعة؛ إصدار متكرر قابل للتدقيق لا حدث يدوي.",
            en: "Tag, matrix, and reviewed draft; a repeatable auditable release, not a manual event.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محدّث موقّع بمفتاح عام في التطبيق وخاص محمي؛ بلا توقيع باب تنفيذ عن بعد.",
      "تجربة تحديث محترمة: فحص هادئ وعرض واضح وحفظ عمل وإعادة تشغيل بإذن.",
      "مصفوفة `CI` بثلاثة أنظمة وإجراء رسمي من وسم واحد ومسودة تُراجَع قبل نشر.",
      "ترقيم صادق وملاحظات مستخدم وتراجع بإصلاح سريع لا سحب صامت.",
      "مفاتيح تحديث وأسرار إصدار أخطر أصول التوزيع وتُحمى وتُدوَّر بخطة.",
    ],
    takeawaysEn: [
      "A signed updater with public key in the app and protected private key; unsigned is a remote-execution door.",
      "A respectful update experience: quiet check, clear offer, work saved, relaunch with permission.",
      "A three-system CI matrix and official action from one tag, with a draft reviewed before publishing.",
      "Honest versioning, user notes, and rollback via fast fix, not silent withdrawal.",
      "Update keys and release secrets are distribution's most dangerous assets, protected and rotated by plan.",
    ],
    glossary: [
      {
        term: "Updater plugin",
        definition: {
          ar: "إضافة تحديثات موقعة تفحص نقطة نهاية وتثبّت حزمًا موقعة بمفتاح تطبيق عام.",
          en: "The signed-updates plugin checking an endpoint and installing bundles signed against an app public key.",
        },
      },
      {
        term: "latest.json",
        definition: {
          ar: "ملف وصف أحدث إصدار بروابط مثبّتات منصات وتوقيعاتها يقرأه المحدّث.",
          en: "The latest-release description file with per-platform installer links and signatures the updater reads.",
        },
      },
      {
        term: "CI matrix",
        definition: {
          ar: "مصفوفة بناء متوازية بأنظمة تشغيل متعددة من وسم إصدار واحد.",
          en: "A parallel build matrix across multiple operating systems from one release tag.",
        },
      },
      {
        term: "tauri-action",
        definition: {
          ar: "إجراء `GitHub` الرسمي لبناء وتوقيع وتغليف ونشر إصدارات `Tauri` في `CI`.",
          en: "The official GitHub Action building, signing, bundling, and publishing Tauri releases in CI.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-updater-ci-releases-demo.rs — مقارنة إصدارات المحدّث
// التشغيل: rustc demo.rs -o demo && ./demo
fn parse(version: &str) -> (u32, u32, u32) {
    let mut parts = version.split('.').map(|p| p.parse().unwrap_or(0));
    (parts.next().unwrap_or(0), parts.next().unwrap_or(0), parts.next().unwrap_or(0))
}

fn main() {
    let current = parse("1.2.0");
    let latest = parse("1.3.0");
    println!("update available: {}", latest > current);
    println!("updater verifies the signature before installing");
}
// المخرج المتوقع:
// update available: true
// updater verifies the signature before installing`,
    quiz: [
      {
        questionAr:
          "نقطة نهاية تحديث اختُرقت ودفعت حزمة خبيثة لمستخدميك. ما الحماية التي كان يجب أن تمنعها؟",
        questionEn:
          "An update endpoint was compromised and pushed a malicious bundle to your users. What protection should have prevented it?",
        optionsAr: [
          "توقيع حزم تحديث بمفتاح خاص محمي يتحقق منه التطبيق بمفتاحه العام",
          "اسم ملف تحديث غامض",
          "نقطة نهاية `HTTP` أسرع",
          "إخفاء زر فحص التحديث",
        ],
        optionsEn: [
          "Update-bundle signing with a protected private key the app verifies against its public key",
          "An obscure update filename",
          "A faster HTTP endpoint",
          "Hiding the check-update button",
        ],
        answer: 0,
        explanationAr:
          "المحدّث قناة تنفيذ عن بعد بطبيعته؛ التوقيع وحده يجعلها قناة ثقة.",
        explanationEn:
          "The updater is inherently a remote-execution channel; signing alone makes it a trust channel.",
      },
      {
        questionAr:
          "تحديث يغلق التطبيق فجأة على مسودة غير محفوظة فيفقدها المستخدم. ما الحكم؟",
        questionEn:
          "An update suddenly closes the app over an unsaved draft and the user loses it. What is the verdict?",
        optionsAr: [
          "مقبول لأن التحديث مهم دائمًا",
          "تجربة مدمرة للثقة: حفظ وإذن ولحظة آمنة قبل تثبيت وإعادة تشغيل",
          "خطأ المستخدم لعدم الحفظ",
          "يُحل بتحديثات أكثر تكرارًا",
        ],
        optionsEn: [
          "Acceptable because updates are always important",
          "A trust-destroying experience: saving, permission, and a safe moment before install and relaunch",
          "The user's fault for not saving",
          "Solved by more frequent updates",
        ],
        answer: 1,
        explanationAr:
          "احترام عمل المستخدم شرط تحديث مهني؛ الاستثناء الحرج يُعلن ويُشرح.",
        explanationEn:
          "Respecting user work is a professional update condition; the critical exception is declared and explained.",
      },
      {
        questionAr: "إصدار معيب وصل مستخدمين. ما التراجع الصحيح؟",
        questionEn:
          "A defective release reached users. What is the correct rollback?",
        optionsAr: [
          "سحب الإصدار صامتًا وكسر المحدّثات",
          "إنكار العيب حتى يختفي",
          "إصدار إصلاح سريع مرقم بملاحظات صادقة يرقّي فوق المعيب",
          "إعادة نشر الرقم نفسه بمحتوى مختلف",
        ],
        optionsEn: [
          "Silently withdraw the release and break updaters",
          "Deny the defect until it disappears",
          "A fast numbered fix release with honest notes upgrading over the defective one",
          "Republish the same version number with different content",
        ],
        answer: 2,
        explanationAr:
          "الترقية النظيفة بإصلاح معلن تحفظ ثقة وقناة تحديث سليمة معًا.",
        explanationEn:
          "A clean upgrade with a declared fix preserves trust and a sound update channel together.",
      },
      {
        questionAr: "لماذا مسودة إصدار تُراجَع قبل نشر رغم أتمتة كاملة؟",
        questionEn: "Why a reviewed draft release despite full automation?",
        optionsAr: [
          "لأن الأتمتة لا تعمل أبدًا",
          "لإبطاء الإصدارات عمدًا",
          "لأن `GitHub` يفرض مسودات دائمًا",
          "لأن مثبّتات وملاحظات وتوقيعات قد تخطئ بصمت؛ مراجعة واعية قبل وصولها مستخدمين",
        ],
        optionsEn: [
          "Because automation never works",
          "To deliberately slow releases",
          "Because GitHub always forces drafts",
          "Because installers, notes, and signatures can silently err; conscious review before they reach users",
        ],
        answer: 3,
        explanationAr:
          "الأتمتة تنفّذ بثبات والمراجعة تحكم بوعي؛ الإصدار المهني يجمعهما.",
        explanationEn:
          "Automation executes consistently and review judges consciously; a professional release combines both.",
      },
    ],
  },
];
