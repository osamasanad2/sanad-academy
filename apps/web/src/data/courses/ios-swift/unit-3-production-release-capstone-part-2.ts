import type { CourseLesson } from "@/data/course-types";

export const iosUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "swift-packages-spm-modularization",
    titleAr:
      "حزم Swift ومديرها SPM وتقسيم الوحدات (Swift Packages & Modularization): اعتماديات منضبطة",
    titleEn:
      "Swift packages, SPM, and modularization: disciplined dependencies",
    summaryAr:
      "نمو تطبيق بلا فوضى اعتماديات: حزم Swift Package Manager محلية وبعيدة بإصدارات دلالية مقيدة، ووحدات ميزات بحدود واضحة، واعتماد على بروتوكولات لا تنفيذات، وتقييم مكتبة خارجية ترخيصًا وصيانة وخصوصية قبل دمجها، حتى يبقى بناء سريعًا وتغييرًا محليًا لا انهيارًا شاملًا.",
    summaryEn:
      "Growing an app without dependency chaos: local and remote Swift Package Manager packages with constrained semantic versions, feature modules with clear boundaries, depending on protocols not implementations, and evaluating an external library's license, maintenance, and privacy before integrating—so builds stay fast and change stays local, not total collapse.",
    duration: "90 دقيقة",
    source: "https://developer.apple.com/documentation/xcode/swift-packages",
    prerequisitesAr: [
      "الدروس السابقة: معمارية طبقات وخدمات بروتوكولات واختبارات بدائل.",
      "مشروع Xcode قائم يضاف إليه حزمة محلية وبعيدة تجريبيًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: layered architecture, protocol services, and test doubles.",
      "An existing Xcode project to add local and remote packages experimentally.",
    ],
    objectivesAr: [
      "إضافة حزمة بعيدة بإصدار مقيد وتثبيت ملف قفل اعتماديات.",
      "إنشاء حزمة محلية لوحدة ميزة بحدود واجهة عامة واضحة.",
      "تقسيم وحدات باتجاه اعتماديات واحد بلا دورات.",
      "تقييم مكتبة خارجية ترخيصًا وصيانة وخصوصية وحجمًا.",
      "بناء واختبار وحدة منفردة بسرعة بمعزل عن تطبيق كامل.",
    ],
    objectivesEn: [
      "Add a remote package with a constrained version and commit the dependency lockfile.",
      "Create a local package for a feature module with clear public interface boundaries.",
      "Split modules with one dependency direction and no cycles.",
      "Evaluate an external library's license, maintenance, privacy, and size.",
      "Build and test one module alone quickly, isolated from the whole app.",
    ],
    explanationAr: [
      "مدير حزم Swift SPM نظام اعتماديات رسمي: حزمة تعلن منتجات وأهدافًا واعتماديات في Package.swift، ومشروع يضيفها برابط وإصدار دلالي مقيد كمنذ 2.0.0 حتى قبل 3.0.0. ملف Package.resolved قفل إصدارات دقيقة يثبت في مستودع فيبنى كل مطور وخط أنابيب بنفس اعتماديات لا مفاجآت تحديث صامت.",
      "حزمة محلية داخل مستودع وحدة ميزة أو أساس مشترك بحدود واجهة عامة public صريحة؛ داخل وحدة خاص لا يتسرب. تقسيم يسرع بناءً تزايديًا واختبار وحدة منفردة ويمنع لمس كل شيء عند تغيير ميزة. وحدات كثيرة صغيرة بلا حدود معنى عبء إدارة لا معمارية.",
      "اتجاه اعتماديات واحد من ميزات إلى أساس مشترك، واعتماد على بروتوكولات أساس لا تنفيذات ميزات أخرى، فيمنع دورات اعتماد تنهار بناءً. تركيب تطبيق جذري يجمع وحدات وخدمات حقيقية في موضع واحد. وحدة تعرف كل وحدات أخرى كتلة مقسمة ملفات فقط.",
      "مكتبة خارجية قرار طويل: ترخيص يسمح استخدامًا تجاريًا وإسنادًا، وصيانة نشطة وإصدارات نظام حديثة، وبيان خصوصية وبيانات تجمع، وحجم واعتماديات متعدية، وبديل نظام رسمي قد يكفي. مكتبة صغيرة لعمل سطرين دين اعتماد وخصوصية بلا قيمة.",
    ],
    explanationEn: [
      "Swift Package Manager is the official dependency system: a package declares products, targets, and dependencies in Package.swift; a project adds it by URL with a constrained semantic version like from 2.0.0 up to before 3.0.0. Package.resolved locks exact versions committed to the repository, so every developer and pipeline builds identical dependencies with no silent update surprises.",
      "A local package inside the repository is a feature module or shared foundation with explicit public interface boundaries; module internals stay private and never leak. Splitting speeds incremental builds and single-module testing and prevents touching everything when a feature changes. Many tiny modules without meaningful boundaries are management burden, not architecture.",
      "One dependency direction from features to shared foundation, depending on foundation protocols not other features' implementations, preventing dependency cycles that collapse builds. A root app composition assembles modules and real services in one place. A module knowing every other module is a blob merely split into files.",
      "An external library is a long decision: a license permitting commercial use and attribution, active maintenance and modern OS versions, a privacy manifest and data collected, size and transitive dependencies, and an official system alternative that may suffice. A small library for two lines of work is dependency and privacy debt without value.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حزمة محلية صغيرة لدوال نصوص عربية بواجهة عامة واحدة.",
            "شرح سطرًا سطرًا: (1) تعليق يسمي ملف تعريف حزمة. (2) يستورد وصف حزم لتعريف Package. (3) سطر فارغ. (4) يبدأ تعريف حزمة باسمها. (5) اسم حزمة SanadText يظهر في مشروع واعتماديات. (6) منتج مكتبة يعرض هدفًا لوحدات مستهلكة. (7) هدف مصدر واحد يحتوي كود حزمة واختباراتها لاحقًا. (8) يغلق تعريف حزمة. (9) تعليق يسمي ملف مصدر داخل هدف. (10) دالة عامة public هي واجهة وحدة المعلنة لمستهلكين. (11) تشذب نصًا عربيًا من مسافات وأسطر طرفية. (12) يغلق دالة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A small local package for Arabic text functions with one public interface.",
            "Line by line: (1) A comment naming the package definition file. (2) Imports package description to define Package. (3) A blank line. (4) Begins the package definition with its name. (5) Package name SanadText shown in project and dependencies. (6) A library product exposing a target to consuming modules. (7) One source target holding package code and later its tests. (8) Closes the package definition. (9) A comment naming a source file inside the target. (10) A public function, the module's declared interface to consumers. (11) Trims Arabic text of edge whitespace and newlines. (12) Closes the function.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            '// Package.swift\nimport PackageDescription\n\nlet package = Package(\n    name: "SanadText",\n    products: [.library(name: "SanadText", targets: ["SanadText"])],\n    targets: [.target(name: "SanadText")]\n)\n// Sources/SanadText/Normalize.swift\npublic func normalizedArabic(_ text: String) -> String {\n    text.trimmingCharacters(in: .whitespacesAndNewlines)\n}',
          explanation: {
            ar: "وحدة صغيرة بواجهة عامة صريحة وداخل خاص لا يتسرب.",
            en: "A small module with an explicit public interface and private internals that never leak.",
          },
          expectedOutput:
            "حزمة SanadText تعلن مكتبة وهدفًا ودالة عامة واحدة تستوردها وحدات أخرى.",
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
          ar: "اعتماد بعيد مقيد وقفل إصدارات (Constrained Remote Dependency)",
          en: "Constrained remote dependency and version lock",
        },
        paragraphs: {
          ar: [
            "حزمة بعيدة برابط مستودع وقاعدة إصدار منذ رئيسي متوافق، وPackage.resolved يثبت إصدارًا دقيقًا وبصمة. تحديث اعتماديات فعل مقصود بمراجعة تغييرات واختبارات، لا انزلاق صامت عند بناء خط أنابيب. إصدار رئيسي جديد كاسر يقرأ دليل ترحيل قبل اعتماد.",
            "اعتماديات متعدية مكتبة تجر مكتباتها؛ شجرة اعتماديات تفحص حجمًا وتراخيص وبيانات خصوصية كلها. تثبيت فرع متحرك بدل إصدار وسم مخاطرة بناء لا يعاد إنتاجه.",
          ],
          en: [
            "A remote package by repository URL and a from-compatible-major version rule; Package.resolved pins an exact version and checksum. Dependency updating is a deliberate act with changelog review and tests, not silent drift at pipeline build. A breaking new major reads its migration guide before adoption.",
            "Transitive dependencies mean a library drags its own libraries; the dependency tree is inspected for size, licenses, and privacy data throughout. Pinning a moving branch instead of a tagged version risks unreproducible builds.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "// في مشروع Xcode: إضافة حزمة برابط وقاعدة إصدار\n// https://github.com/example/Library.git\n// قاعدة: Up to Next Major من 2.0.0\n// Package.resolved يثبت في مستودع بإصدار دقيق وبصمة",
          explanation: {
            ar: "قاعدة إصدار وقفل مستودع يمنعان مفاجآت تحديث صامت.",
            en: "A version rule and repository lock preventing silent update surprises.",
          },
          expectedOutput:
            "اعتماد بعيد مقيد بإصدار رئيسي متوافق وقفل دقيق يبنى به كل مطور وخط أنابيب.",
        },
        table: {
          title: {
            ar: "قرار: مكتبة خارجية أم بناء ذاتي؟ (Library or Build)",
            en: "Decision: external library or build it?",
          },
          headers: {
            ar: ["المعيار", "مكتبة تناسب", "بناء ذاتي يناسب"],
            en: ["Criterion", "Library fits", "Building fits"],
          },
          rows: [
            {
              cellsAr: [
                "تعقيد مجال",
                "تشفير أو صور أو خرائط ناضجة مختبرة",
                "دالتان بسيطتان بمنطق تطبيق خاص",
              ],
              cellsEn: [
                "Domain complexity",
                "Mature tested cryptography, images, or maps",
                "Two simple functions of app-specific logic",
              ],
            },
            {
              cellsAr: [
                "صيانة وترخيص",
                "نشطة وترخيص تجاري واضح وإسناد سهل",
                "مهجورة أو ترخيص غامض مقيد",
              ],
              cellsEn: [
                "Maintenance and license",
                "Active with clear commercial license and easy attribution",
                "Abandoned or vague restrictive license",
              ],
            },
            {
              cellsAr: [
                "خصوصية وحجم",
                "بيان خصوصية نظيف وحجم مقبول",
                "تجمع بيانات زائدة أو تضخم تطبيقًا",
              ],
              cellsEn: [
                "Privacy and size",
                "Clean privacy manifest and acceptable size",
                "Collects excess data or bloats the app",
              ],
            },
            {
              cellsAr: [
                "بديل نظام",
                "لا بديل رسمي كافٍ لمهمة",
                "إطار Apple رسمي يغطي حاجة تمامًا",
              ],
              cellsEn: [
                "System alternative",
                "No sufficient official alternative for the task",
                "An official Apple framework fully covers the need",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مكتبة صغيرة دين اعتماد (Small Library, Dependency Debt)",
            en: "Warning: a small library is dependency debt",
          },
          body: {
            ar: "اعتماد خارجي لعمل سطرين يجر ترخيصًا وخصوصية وتحديثات وحجمًا؛ ابنِ بسيطًا بنفسك واختبره.",
            en: "An external dependency for two lines of work drags license, privacy, updates, and size; build the simple thing yourself and test it.",
          },
        },
      },
      {
        title: {
          ar: "حدود وحدات واتجاه اعتماديات (Module Boundaries and Direction)",
          en: "Module boundaries and dependency direction",
        },
        paragraphs: {
          ar: [
            "ميزات تعتمد أساسًا مشتركًا بروتوكولات ونماذج، وأساس لا يعرف ميزات، وتركيب جذري يجمع تنفيذات حقيقية. دورة اعتماد بين ميزتين تحل باستخراج عقد مشترك لأساس أو دمج ميزتين بصدق. واجهة عامة صغيرة مقصودة وداخل خاص يمنعان تسرب تفاصيل.",
            "اختبار وحدة منفردة يعمل بسرعة بلا بناء تطبيق كامل، وبناء تزايدي يعيد وحدة متغيرة ومستهلكيها فقط. تقسيم بلا حدود معنى أو واجهات عامة عملاقة يفقد فائدتين معًا.",
          ],
          en: [
            "Features depend on a shared foundation of protocols and models; the foundation knows no features; root composition assembles real implementations. A dependency cycle between two features resolves by extracting a shared contract to the foundation or honestly merging the features. A small deliberate public interface and private internals prevent detail leakage.",
            "Single-module tests run fast without building the whole app, and incremental builds rebuild only a changed module and its consumers. Splitting without meaningful boundaries or with giant public interfaces loses both benefits together.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "// اتجاه اعتماديات واحد بلا دورات\n// App (تركيب جذري) -> Features (مهام، منتجات) -> Core (نماذج وبروتوكولات)\n// Core لا يعرف Features، وFeatures لا تعرف بعضها تنفيذًا",
          explanation: {
            ar: "ميزات لأساس وتركيب جذري يجمع، بلا معرفة متبادلة تنفيذية.",
            en: "Features to foundation with root composition assembling, no mutual implementation knowledge.",
          },
          expectedOutput:
            "خريطة اعتماديات أحادية اتجاه تمنع دورات وتجعل تغييرًا محليًا.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: واجهة عامة صغيرة مقصودة (Small Deliberate Public Interface)",
            en: "Tip: a small deliberate public interface",
          },
          body: {
            ar: "كل public وعد صيانة لمستهلكين؛ اعلن أقل ما يحتاجه مستهلك واخفِ داخل وحدة بحرية تغييره.",
            en: "Every public is a maintenance promise to consumers; declare the least a consumer needs and hide module internals free to change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد فرع متحرك بلا قفل (Moving Branch Without Lock)",
          en: "Mistake: moving branch without a lock",
        },
        body: {
          ar: "بناء اليوم غير بناء غدًا بلا تغيير كود؛ إصدار وسم مقيد وPackage.resolved مثبت في مستودع.",
          en: "Today's build differs from tomorrow's with no code change; a constrained tagged version and committed Package.resolved.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دورات اعتماد بين وحدات (Module Dependency Cycles)",
          en: "Mistake: module dependency cycles",
        },
        body: {
          ar: "ميزتان تعرف كل منهما تنفيذ الأخرى تنهاران بناءً وتغييرًا؛ عقد مشترك في أساس واتجاه واحد.",
          en: "Two features knowing each other's implementations collapse building and change; a shared contract in the foundation and one direction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكتبة بلا فحص ترخيص وخصوصية (Library Without License and Privacy Check)",
          en: "Mistake: library without license and privacy check",
        },
        body: {
          ar: "ترخيص مقيد أو جمع بيانات خفي يفاجئ عند إصدار؛ قيم ترخيصًا وصيانة وبيان خصوصية وحجمًا قبل دمج.",
          en: "A restrictive license or hidden data collection surprises at release; evaluate license, maintenance, privacy manifest, and size before integrating.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استخراج وحدة نصوص محلية",
          en: "Exercise: extracting a local text module",
        },
        prompt: {
          ar: "استخرج دوال تطبيع عربي وتنسيق أعداد لحزمة محلية بواجهة عامة صغيرة واختبارات وحدة منفردة.",
          en: "Extract Arabic normalization and number formatting functions into a local package with a small public interface and standalone unit tests.",
        },
        requirements: {
          ar: ["واجهة public مقصودة قليلة.", "اختبارات تعمل بمعزل عن تطبيق."],
          en: [
            "A deliberately small public interface.",
            "Tests running isolated from the app.",
          ],
        },
        hint: {
          ar: "داخل وحدة خاص يغير بحرية ما دامت واجهة ثابتة.",
          en: "Module internals change freely while the interface stays fixed.",
        },
        solution: {
          language: "swift",
          code: 'import Foundation\npublic func arabicNumber(_ value: Int) -> String {\n    let formatter = NumberFormatter()\n    formatter.locale = Locale(identifier: "ar_EG")\n    formatter.numberStyle = .decimal\n    return formatter.string(from: NSNumber(value: value)) ?? "\\(value)"\n}',
          explanation: {
            ar: "وحدة نصوص بواجهة عامة واحدة واختبار منفرد سريع.",
            en: "A text module with one public interface and fast standalone testing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم مكتبة صور خارجية",
          en: "Exercise: evaluating an external image library",
        },
        prompt: {
          ar: "قيم مكتبة تخزين صور بمعايير ترخيص وصيانة وخصوصية وحجم وبديل نظام، واكتب قرار دمج أو رفض مبررًا.",
          en: "Evaluate an image-caching library by license, maintenance, privacy, size, and system alternative; write a justified adopt-or-reject decision.",
        },
        requirements: {
          ar: [
            "معايير خمسة بأدلة لا انطباع.",
            "قرار مشروط بإصدار مقيد وقفل إن دمجت.",
          ],
          en: [
            "Five criteria with evidence, not impression.",
            "A decision conditioned on constrained version and lock if adopted.",
          ],
        },
        hint: {
          ar: "بديل AsyncImage وتخزين ذاتي بسيط يقارن بصدق قبل اعتماد.",
          en: "The AsyncImage and simple own-cache alternative compares honestly before adoption.",
        },
        solution: {
          language: "text",
          code: "ترخيص: MIT تجاري بإسناد - مقبول\nصيانة: إصدارات حديثة ونشاط مستودع - مقبول\nخصوصية: بيان نظيف بلا جمع - مقبول\nحجم واعتماديات: صغير بلا متعديات ثقيلة - مقبول\nبديل نظام: AsyncImage بلا تخزين قرص كافٍ لقائمة صور كبيرة\nقرار: دمج بإصدار رئيسي مقيد وقفل Package.resolved واختبارات تمرير قبل وبعد",
          explanation: {
            ar: "قرار مكتبة بأدلة معايير لا شهرة مستودع وحدها.",
            en: "A library decision by criterion evidence, not repository fame alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SPM اعتماديات بإصدار مقيد وقفل Package.resolved مثبت بمستودع.",
      "حزمة محلية وحدة بحدود واجهة عامة صغيرة وداخل خاص.",
      "اتجاه اعتماديات واحد ميزات لأساس بلا دورات تنفيذية.",
      "مكتبة خارجية تقيم ترخيصًا وصيانة وخصوصية وحجمًا وبديل نظام.",
      "وحدة منفردة تبنى وتختبر بسرعة بمعزل عن تطبيق كامل.",
    ],
    takeawaysEn: [
      "SPM dependencies use constrained versions and a committed Package.resolved lock.",
      "A local package is a module with a small public interface and private internals.",
      "One dependency direction from features to foundation, no implementation cycles.",
      "An external library is evaluated by license, maintenance, privacy, size, and system alternative.",
      "A single module builds and tests fast, isolated from the whole app.",
    ],
    glossary: [
      {
        term: "مدير حزم (Swift Package Manager)",
        definition: {
          ar: "نظام Apple رسمي لاعتماديات Swift ووحداتها.",
          en: "Apple's official system for Swift dependencies and modules.",
        },
      },
      {
        term: "قفل اعتماديات (Package.resolved)",
        definition: {
          ar: "ملف إصدارات دقيقة مثبت يبنى به الجميع نفسه.",
          en: "A committed exact-version file everyone builds identically.",
        },
      },
      {
        term: "وحدة (Module)",
        definition: {
          ar: "حد كود بواجهة عامة وداخل خاص.",
          en: "A code boundary with public interface and private internals.",
        },
      },
      {
        term: "إصدار دلالي (Semantic Versioning)",
        definition: {
          ar: "ترقيم رئيسي كاسر وفرعي متوافق وإصلاحي.",
          en: "Versioning with breaking major, compatible minor, and patch.",
        },
      },
      {
        term: "اعتمادية متعدية (Transitive Dependency)",
        definition: {
          ar: "مكتبة تجرها مكتبة تعتمدها أنت.",
          en: "A library dragged in by a library you depend on.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Package.swift\nimport PackageDescription\n\nlet package = Package(\n    name: "SanadText",\n    products: [.library(name: "SanadText", targets: ["SanadText"])],\n    targets: [.target(name: "SanadText")]\n)\n// Sources/SanadText/Normalize.swift\npublic func normalizedArabic(_ text: String) -> String {\n    text.trimmingCharacters(in: .whitespacesAndNewlines)\n}',
    quiz: [
      {
        questionAr:
          "بناء خط أنابيب يتغير فجأة بلا تغيير كود لأن اعتمادًا على فرع متحرك. الإصلاح؟",
        questionEn:
          "Pipeline builds suddenly change with no code change because a dependency tracks a moving branch. The fix?",
        optionsAr: [
          "إصدار وسم مقيد وقفل Package.resolved مثبت في مستودع",
          "فرع أسرع تحديثًا",
          "حذف قفل اعتماديات",
          "بناء يدوي فقط",
        ],
        optionsEn: [
          "A constrained tagged version and committed Package.resolved lock",
          "A faster-updating branch",
          "Deleting the dependency lock",
          "Manual builds only",
        ],
        answer: 0,
        explanationAr:
          "قفل إصدارات دقيقة يجعل بناء قابلًا لإعادة إنتاج عند كل مطور وخط.",
        explanationEn:
          "An exact-version lock makes builds reproducible for every developer and pipeline.",
      },
      {
        questionAr:
          "ميزتان تعرف كل منهما تنفيذ الأخرى فتنهار بناءات وتغييرات. البنية؟",
        questionEn:
          "Two features knowing each other's implementations collapse builds and changes. The structure?",
        optionsAr: [
          "وحدة ثالثة تعرف الاثنتين تنفيذًا",
          "عقد مشترك في أساس واتجاه اعتماديات واحد بلا دورات",
          "دمج كل تطبيق ملفًا واحدًا",
          "واجهات عامة عملاقة",
        ],
        optionsEn: [
          "A third module knowing both implementations",
          "A shared contract in the foundation and one dependency direction without cycles",
          "Merging the whole app into one file",
          "Giant public interfaces",
        ],
        answer: 1,
        explanationAr:
          "دورة اعتماد تحل بعقد أساس مشترك لا معرفة تنفيذية متبادلة.",
        explanationEn:
          "A dependency cycle resolves with a shared foundation contract, not mutual implementation knowledge.",
      },
      {
        questionAr:
          "مكتبة مشهورة تجمع موقعًا خفيًا وترخيصها مقيد تجاريًا. قرار دمج؟",
        questionEn:
          "A famous library secretly collects location with a commercially restrictive license. Integration decision?",
        optionsAr: [
          "دمج لشهرتها",
          "إخفاء جمع في تصريح",
          "رفض أو بديل؛ ترخيص وخصوصية معيارا دمج قبل شهرة",
          "تجاهل ترخيص حتى ربح",
        ],
        optionsEn: [
          "Integrate for its fame",
          "Hide collection in the declaration",
          "Reject or find an alternative; license and privacy are integration criteria before fame",
          "Ignore the license until profit",
        ],
        answer: 2,
        explanationAr: "شهرة مستودع لا تلغي ترخيصًا مقيدًا وجمع بيانات خفيًا.",
        explanationEn:
          "Repository fame never cancels a restrictive license and hidden data collection.",
      },
      {
        questionAr:
          "دالة تشذيب نصين تستورد مكتبة خارجية كبيرة باعتماديات متعدية. الحكم؟",
        questionEn:
          "A two-line text-trimming function imports a large external library with transitive dependencies. Judgment?",
        optionsAr: [
          "مكتبة دائمًا أنضج",
          "حجم أكبر يعني جودة",
          "اعتماديات متعدية ميزة بذاتها",
          "دين اعتماد وخصوصية بلا قيمة؛ بناء ذاتي بسيط مختبر",
        ],
        optionsEn: [
          "A library is always more mature",
          "Bigger size means quality",
          "Transitive dependencies are a feature in themselves",
          "Dependency and privacy debt without value; simple tested own building",
        ],
        answer: 3,
        explanationAr: "تعقيد اعتماد يبرر بتعقيد مجال لا عمل سطرين بسيط.",
        explanationEn:
          "Dependency complexity is justified by domain complexity, not two simple lines of work.",
      },
    ],
  },
  {
    slug: "ios-ci-cd-signing-testflight",
    titleAr:
      "تكامل iOS المستمر وتوقيعه وTestFlight (CI/CD, Signing & TestFlight): إصدار قابل لإعادة إنتاج",
    titleEn: "iOS CI/CD, signing, and TestFlight: reproducible releases",
    summaryAr:
      "من كود إلى مختبرين بأمان: مخططات وإعدادات بناء، وتوقيع شهادات وملفات تعريف Provisioning بلا أسرار في مستودع، وخط أنابيب Xcode Cloud أو Fastlane يبني ويختبر ويرفع TestFlight، وترقيم إصدار وبناء متزايد، حتى يكون كل إصدار قابلًا لإعادة إنتاج وتتبع لمصدره.",
    summaryEn:
      "From code to testers safely: schemes and build configurations, certificate and provisioning-profile signing without secrets in the repository, an Xcode Cloud or Fastlane pipeline building, testing, and uploading to TestFlight, and increasing version and build numbers—so every release is reproducible and traceable to its source.",
    duration: "100 دقيقة",
    source: "https://developer.apple.com/documentation/xcode/xcode-cloud",
    prerequisitesAr: [
      "الدروس السابقة: اختبارات آلية وحزم مقيدة القفل وحساب مطور للنشر لاحقًا.",
      "رفع TestFlight حقيقي يحتاج عضوية Apple Developer مدفوعة وفريقًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: automated tests, lock-constrained packages, and a developer account for later release.",
      "Real TestFlight upload needs a paid Apple Developer membership and team.",
    ],
    objectivesAr: [
      "تمييز مخطط وإعداد بناء تطوير وإصدار ومتغيرات بيئة.",
      "شرح شهادة توقيع وملف تعريف ومعرّف تطبيق بلا أسرار مستودع.",
      "خط أنابيب يبني ويختبر ويرفع بناء TestFlight آليًا.",
      "ترقيم إصدار تسويقي وبناء متزايد لا يعاد استخدامه.",
      "تتبع بناء لمصدر كود وملاحظات اختبار واضحة لمختبرين.",
    ],
    objectivesEn: [
      "Distinguish scheme, development and release build configurations, and environment variables.",
      "Explain signing certificate, provisioning profile, and app identifier without repository secrets.",
      "A pipeline building, testing, and uploading a TestFlight build automatically.",
      "Marketing version and increasing build number never reused.",
      "Trace a build to source code with clear tester notes.",
    ],
    explanationAr: [
      "مخطط Scheme يعرّف أفعال بناء وتشغيل واختبار وأرشفة، وإعدادات Configurations تطوير وإصدار بمتغيرات بيئة وخادم وعناوين مختلفة. بناء إصدار محسن بلا رموز تصحيح مكشوفة للمستخدم وبلا أدوات تطوير. خلط بيئة إنتاج باختبار في بناء مختبرين خطأ إصدار كلاسيكي يمنعه إعداد معلن وفحص خط أنابيب.",
      "توقيع Code Signing شهادة هوية مطور وملف تعريف Provisioning Profile يربط معرّف تطبيق وقدرات وأجهزة أو توزيع متجر. إدارة تلقائية في Xcode لفريق صغير، ومطابقة Match في Fastlane لفريق أكبر بمستودع شهادات مشفر. مفاتيح خاصة وشهادات لا تثبت خامًا في مستودع كود أبدًا؛ أسرار خط أنابيب في مخزن أسراره المشفر.",
      "خط أنابيب CI/CD عند دفع أو وسم إصدار: تثبيت اعتماديات مقيدة، بناء، اختبارات وحدة وواجهة مختارة، أرشفة موقعة، رفع TestFlight، إشعار مختبرين بملاحظات. Xcode Cloud مدمج Apple وFastlane مرن متعدد منصات؛ اختيار بحسب فريق لا موضة. بناء يدوي من جهاز مطور وحيد لا يعاد إنتاجه ولا يتتبع.",
      "إصدار تسويقي كـ1.2.0 يراه مستخدم، ورقم بناء متزايد لا يعاد لكل رفع TestFlight أو متجر. وسم كود يطابق بناء منشورًا وملاحظات اختبار تخبر مختبرين ما تغير وما يفحص. بناء مرفوض معالجة يقرأ سببها ويصلح مصدرًا لا يعاد رفع نفسه برقم جديد أعمى.",
    ],
    explanationEn: [
      "A scheme defines build, run, test, and archive actions; configurations are development and release with differing environment variables and server addresses. A release build is optimized without user-exposed debug symbols or development tools. Mixing production and test environments in a tester build is a classic release error prevented by declared configuration and pipeline checks.",
      "Code signing is a developer identity certificate plus a provisioning profile binding app identifier, capabilities, and devices or store distribution. Automatic management in Xcode suits a small team; Fastlane Match suits a larger team with an encrypted certificate repository. Private keys and certificates never commit raw to a code repository; pipeline secrets live in its encrypted secret store.",
      "A CI/CD pipeline on push or release tag: install locked dependencies, build, run selected unit and UI tests, signed archive, upload to TestFlight, notify testers with notes. Xcode Cloud is Apple-integrated; Fastlane is flexible and multi-platform; choice follows the team, not fashion. A manual build from one developer's machine is neither reproducible nor traceable.",
      "A marketing version like 1.2.0 is user-visible; an increasing build number never reuses for any TestFlight or store upload. A code tag matches the published build and tester notes tell testers what changed and what to check. A processing-rejected build's reason is read and its source fixed, not blindly re-uploaded under a new number.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أمر بناء واختبار واحد كما يعمل في خط أنابيب قبل أرشفة.",
            "شرح سطرًا سطرًا: (1) أداة سطر أوامر Xcode تبني وتختبر مشروعًا بلا واجهة رسومية. (2) مخطط SanadApp يحدد أهداف بناء واختبار معلنة. (3) وجهة محاكي iPhone محددة يعمل عليها اختبار واجهة ووحدة. (4) إعداد Debug تطويري لاختبار سريع قبل بناء إصدار مؤرشف.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "One build-and-test command as a pipeline runs before archiving.",
            "Line by line: (1) Xcode's command-line tool building and testing a project without a graphical interface. (2) The SanadApp scheme defining declared build and test targets. (3) A specific iPhone Simulator destination running unit and UI tests. (4) Debug development configuration for fast testing before an archived release build.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'xcodebuild test \\\n  -scheme SanadApp \\\n  -destination "platform=iOS Simulator,name=iPhone 16" \\\n  -configuration Debug',
          explanation: {
            ar: "بناء واختبار آلي بأمر واحد قابل لإعادة إنتاج في أي خط أنابيب.",
            en: "Automated build and test in one reproducible command for any pipeline.",
          },
          expectedOutput:
            "بناء مخطط SanadApp وتشغيل اختباراته على محاكي iPhone بنتيجة نجاح أو فشل واضحة لخط أنابيب.",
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
          ar: "توقيع وملفات تعريف بلا أسرار مستودع (Signing Without Repository Secrets)",
          en: "Signing without repository secrets",
        },
        paragraphs: {
          ar: [
            "شهادة توزيع وملف تعريف متجر يوقّعان أرشيفًا يقبل رفعًا، وقدرات كإشعارات دفع وSign in with Apple تعلن بمعرّف تطبيق وملف تعريف مطابق. عدم تطابق قدرة وملف سبب فشل توقيع شائع يشخص برسالة Xcode وخط أنابيب لا تخمين.",
            "أسرار خط أنابيب كمفتاح واجهة App Store Connect وشهادات مشفرة في مخزن أسرار خدمة CI، ووصول أضيق وأدوار فريق محدودة. سر مسرب يدور فورًا ويلغى قديمه؛ حذف من مستودع وحده لا يلغي نسخة تاريخ مسربة.",
          ],
          en: [
            "A distribution certificate and store provisioning profile sign an archive accepted for upload; capabilities like push notifications and Sign in with Apple declare in the app identifier with a matching profile. Capability-profile mismatch is a common signing failure diagnosed by Xcode and pipeline messages, not guessing.",
            "Pipeline secrets like an App Store Connect API key and encrypted certificates live in the CI service's secret store, with narrowest access and limited team roles. A leaked secret rotates immediately and its old version revokes; deleting from a repository alone never invalidates a leaked history copy.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "# أسرار خط أنابيب في مخزن أسرار خدمة CI المشفر فقط\n# APP_STORE_CONNECT_KEY_ID / ISSUER_ID / PRIVATE_KEY\n# لا شهادات خام ولا مفاتيح خاصة في مستودع كود أبدًا",
          explanation: {
            ar: "توقيع موثوق بأسرار محمية خارج مصدر يوزع ويتاريخ.",
            en: "Trusted signing with protected secrets outside distributed, historied source.",
          },
          expectedOutput:
            "قاعدة أسرار إصدار واضحة: مخزن مشفر وتدوير عند تسرب لا مستودع كود.",
        },
        table: {
          title: {
            ar: "قرار: أي خط أنابيب إصدار؟ (Choosing a Release Pipeline)",
            en: "Decision: which release pipeline?",
          },
          headers: {
            ar: ["الخيار", "يناسب عندما", "احذر"],
            en: ["Option", "Fits when", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "Xcode Cloud",
                "فريق Apple بسيط وتكامل متجر مدمج",
                "مرونة منصات متعددة أقل",
              ],
              cellsEn: [
                "Xcode Cloud",
                "A simple Apple team with integrated store flow",
                "Less multi-platform flexibility",
              ],
            },
            {
              cellsAr: [
                "Fastlane + CI عام",
                "توقيع ورفع مخصص ومتعدد منصات",
                "صيانة سكربتات وشهادات فريق",
              ],
              cellsEn: [
                "Fastlane + general CI",
                "Custom signing and upload, multi-platform",
                "Team script and certificate maintenance",
              ],
            },
            {
              cellsAr: [
                "بناء يدوي Xcode",
                "تجربة أولى صغيرة قبل أتمتة",
                "لا إعادة إنتاج ولا تتبع مصدر موثوق",
              ],
              cellsEn: [
                "Manual Xcode build",
                "A small first experiment before automation",
                "No reproducibility or trustworthy source tracing",
              ],
            },
            {
              cellsAr: [
                "رفع مباشر متجر بلا TestFlight",
                "لا يناسب إصدارًا مسؤولًا تقريبًا أبدًا",
                "عيوب تصل مستخدمين بلا مختبرين",
              ],
              cellsEn: [
                "Direct store upload without TestFlight",
                "Almost never fits a responsible release",
                "Defects reach users with no testers",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سر مسرب يدور لا يحذف فقط (Leaked Secrets Rotate)",
            en: "Security: leaked secrets rotate, not merely delete",
          },
          body: {
            ar: "حذف مفتاح من مستودع يبقي تاريخه ونسخه صالحة؛ إلغاء وتدوير فوري ثم تنظيف تاريخ إن لزم.",
            en: "Deleting a key from a repository leaves its history and copies valid; revoke and rotate immediately, then clean history if needed.",
          },
        },
      },
      {
        title: {
          ar: "رفع TestFlight وملاحظات مختبرين (TestFlight Upload and Tester Notes)",
          en: "TestFlight upload and tester notes",
        },
        paragraphs: {
          ar: [
            "بناء مؤرشف موقع يرفع App Store Connect فيعالج ويفحص تشفيرًا وقدرات ثم يتاح TestFlight داخليًا لفريق وخارجيًا بمراجعة اختبار أولى. ملاحظات مختبرين تخبر ما تغير وما يفحص وقيودًا معروفة بلغة واضحة. تعليقات مختبرين ولقطات أعطال تصل مطورًا قبل متجر.",
            "ترقيم بناء متزايد ووسم كود مطابق وملاحظات إصدار داخلية تجعل عطل مختبر قابلًا لتتبع مصدر دقيق. بناء جديد لكل إصلاح مختبر لا تعديل بناء مرفوع نفسه. إصدار متجر لاحق يستخدم بناء مختبرًا ناجحًا نفسه لا بناء جديدًا غير مختبر.",
          ],
          en: [
            "A signed archived build uploads to App Store Connect, processes and checks encryption and capabilities, then becomes available on TestFlight internally to the team and externally after first test review. Tester notes tell what changed, what to check, and known limitations in clear language. Tester feedback and crash screenshots reach the developer before the store.",
            "Increasing build numbers, a matching code tag, and internal release notes make a tester defect traceable to exact source. A new build per tester fix, never modifying an uploaded build itself. A later store release uses the same successful tested build, not a new untested one.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "# سير إصدار مختبرين معلن\n# 1) وسم كود v1.2.0-build.45\n# 2) خط أنابيب: بناء + اختبارات + أرشفة موقعة + رفع TestFlight\n# 3) ملاحظات: ما تغير، ما يفحص، قيود معروفة\n# 4) إصلاح مختبر = بناء جديد برقم متزايد ووسم جديد",
          explanation: {
            ar: "بناء قابل لإعادة إنتاج وتتبع مصدر لا ملف غامض من جهاز مطور.",
            en: "A reproducible build traceable to source, not a mysterious file from a developer machine.",
          },
          expectedOutput:
            "إصدار مختبرين متتبع من وسم كود حتى ملاحظات فحص واضحة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بناء متجر هو بناء مختبر ناجح نفسه (Store Build Is the Tested Build)",
            en: "Tip: the store build is the same tested build",
          },
          body: {
            ar: "إعادة بناء لحظة إصدار متجر تدخل متغيرًا غير مختبر؛ انشر بناء TestFlight الناجح نفسه بثقة مثبتة.",
            en: "Rebuilding at store-release moment introduces an untested variable; publish the same successful TestFlight build with proven confidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: شهادات ومفاتيح في مستودع (Certificates and Keys in Repository)",
          en: "Mistake: certificates and keys in the repository",
        },
        body: {
          ar: "مصدر يتاريخ وينسخ فيسرب توقيعًا؛ مخزن أسرار CI مشفر ووصول ضيق وتدوير عند تسرب.",
          en: "Source is historied and copied, leaking signing; encrypted CI secret store, narrow access, and rotation on leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء يدوي وحيد لا يتتبع (Untraceable Manual Build)",
          en: "Mistake: untraceable manual build",
        },
        body: {
          ar: "بناء من جهاز مطور بلا وسم واختبارات لا يعاد إنتاجه عند عطل؛ خط أنابيب ووسم وترقيم متزايد.",
          en: "A build from a developer machine without tag and tests cannot reproduce on defect; pipeline, tag, and increasing numbering.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيئة اختبار في بناء مختبرين (Test Environment in Tester Build)",
          en: "Mistake: test environment in a tester build",
        },
        body: {
          ar: "خادم اختبار أو مفاتيح تطوير في إصدار يضلل مختبرين ويخاطر بيانات؛ إعدادات معلنة وفحص خط أنابيب قبل رفع.",
          en: "A test server or development keys in a release misleads testers and risks data; declared configurations and pipeline checks before upload.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط أنابيب بناء واختبار",
          en: "Exercise: a build-and-test pipeline",
        },
        prompt: {
          ar: "اكتب خطوات خط أنابيب عند دفع: اعتماديات مقيدة وبناء واختبارات وحدة وواجهة مختارة وأرشفة مشروطة بنجاحها.",
          en: "Write pipeline steps on push: locked dependencies, build, selected unit and UI tests, and archiving conditioned on their success.",
        },
        requirements: {
          ar: [
            "فشل اختبار يوقف أرشفة ورفعًا.",
            "اعتماديات من قفل مثبت لا تحديث صامت.",
          ],
          en: [
            "Test failure stops archiving and upload.",
            "Dependencies from a committed lock, no silent update.",
          ],
        },
        hint: {
          ar: "خطوات معلنة بترتيب وبوابة نجاح قبل إصدار.",
          en: "Declared ordered steps with a success gate before release.",
        },
        solution: {
          language: "text",
          code: "عند دفع لفرع رئيسي:\n1) تثبيت اعتماديات من Package.resolved\n2) xcodebuild build بمخطط تطبيق\n3) اختبارات وحدة وواجهة مهام حرجة\n4) عند نجاح فقط: أرشفة موقعة ورفع TestFlight\n5) إشعار فريق بنتيجة وملاحظات بناء",
          explanation: {
            ar: "بوابة اختبار قبل أرشفة تمنع بناء معطوبًا من وصول مختبرين.",
            en: "A test gate before archiving keeps a broken build from reaching testers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملاحظات TestFlight واضحة",
          en: "Exercise: clear TestFlight notes",
        },
        prompt: {
          ar: "اكتب ملاحظات بناء مختبرين: ما تغير وما يفحص وقيود معروفة وطريقة إبلاغ عطل بلقطة وخطوات.",
          en: "Write tester build notes: what changed, what to check, known limitations, and how to report a defect with screenshot and steps.",
        },
        requirements: {
          ar: ["لغة واضحة بلا مصطلحات داخلية.", "فحص محدد لا جربوا كل شيء."],
          en: [
            "Clear language without internal jargon.",
            "Specific checks, not 'try everything'.",
          ],
        },
        hint: {
          ar: "مختبر موجه يجد عطلًا أسرع من مختبر تائه.",
          en: "A guided tester finds defects faster than a lost one.",
        },
        solution: {
          language: "text",
          code: "ما تغير: قائمة مهام أسرع وودجت مهام متبقية\nافحصوا: تمرير قائمة طويلة، إضافة مهمة، ودجت بعد إتمام مهمة\nقيود معروفة: بحث عربي بطيء في قائمة ضخمة قيد إصلاح\nإبلاغ عطل: لقطة شاشة وخطوات إعادة إنتاج ورقم بناء",
          explanation: {
            ar: "ملاحظات موجهة تحول مختبرين لفحص مركز قابل لتتبع.",
            en: "Guided notes turn testers into focused, traceable checking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مخطط وإعدادات معلنة تفصل تطويرًا وإصدارًا وبيئات خادم.",
      "توقيع شهادة وملف تعريف بأسرار مخزن CI لا مستودع كود.",
      "خط أنابيب يبني ويختبر ويؤرشف ويرفع TestFlight ببوابة نجاح.",
      "إصدار تسويقي ورقم بناء متزايد ووسم كود يتتبع مصدرًا.",
      "بناء متجر هو بناء مختبر ناجح نفسه لا إعادة بناء غير مختبرة.",
    ],
    takeawaysEn: [
      "Declared scheme and configurations separate development, release, and server environments.",
      "Certificate and profile signing with CI secret-store secrets, never code repository.",
      "A pipeline builds, tests, archives, and uploads TestFlight behind a success gate.",
      "Marketing version, increasing build number, and code tag trace the source.",
      "The store build is the same successful tested build, not an untested rebuild.",
    ],
    glossary: [
      {
        term: "المخطط (Scheme)",
        definition: {
          ar: "تعريف أفعال بناء وتشغيل واختبار وأرشفة.",
          en: "Definition of build, run, test, and archive actions.",
        },
      },
      {
        term: "توقيع كود (Code Signing)",
        definition: {
          ar: "شهادة هوية تثبت مصدر بناء وسلامته.",
          en: "An identity certificate proving build origin and integrity.",
        },
      },
      {
        term: "ملف تعريف (Provisioning Profile)",
        definition: {
          ar: "ربط معرّف تطبيق وقدرات وتوزيع مسموح.",
          en: "Binding app identifier, capabilities, and allowed distribution.",
        },
      },
      {
        term: "خط أنابيب (CI/CD Pipeline)",
        definition: {
          ar: "أتمتة بناء واختبار وأرشفة ورفع عند تغيير.",
          en: "Automated build, test, archive, and upload on change.",
        },
      },
      {
        term: "TestFlight (TestFlight)",
        definition: {
          ar: "منصة Apple لاختبار بناءات قبل متجر.",
          en: "Apple's platform for testing builds before the store.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'xcodebuild test \\\n  -scheme SanadApp \\\n  -destination "platform=iOS Simulator,name=iPhone 16" \\\n  -configuration Debug',
    quiz: [
      {
        questionAr:
          "شهادة توقيع ومفتاح خاص مثبّتان في مستودع كود لتسهيل فريق. الحكم؟",
        questionEn:
          "A signing certificate and private key committed to a code repository for team convenience. Judgment?",
        optionsAr: [
          "مريح وآمن إن مستودع خاص",
          "سر مسرب بتاريخ ونسخ؛ مخزن CI مشفر وتدوير فوري إن نشر",
          "آمن إن أخفي اسم ملف",
          "يحتاج تعليق تحذير فقط",
        ],
        optionsEn: [
          "Convenient and safe if the repository is private",
          "A leaked secret through history and copies; encrypted CI store and immediate rotation if published",
          "Safe if the file name is hidden",
          "It only needs a warning comment",
        ],
        answer: 1,
        explanationAr: "مصدر يتاريخ وينسخ لا يكون خزنة مفاتيح توقيع أبدًا.",
        explanationEn: "Historied, copied source is never a signing-key vault.",
      },
      {
        questionAr:
          "بناء TestFlight ناجح مختبر يراد إصداره متجرًا فيعاد بناؤه لحظتها. المخاطرة؟",
        questionEn:
          "A successful tested TestFlight build is rebuilt at store-release moment. The risk?",
        optionsAr: [
          "إعادة بناء أسرع دائمًا",
          "بناء جديد أنظف حتمًا",
          "متغير غير مختبر يدخل إصدارًا؛ انشر بناء مختبرًا ناجحًا نفسه",
          "متجر يفضل غير مختبر",
        ],
        optionsEn: [
          "Rebuilding is always faster",
          "A new build is necessarily cleaner",
          "An untested variable enters the release; publish the same successful tested build",
          "The store prefers untested",
        ],
        answer: 2,
        explanationAr: "ثقة إصدار من بناء مختبر بعينه لا مصدر يشبهه.",
        explanationEn:
          "Release confidence comes from the exact tested build, not similar source.",
      },
      {
        questionAr:
          "مختبرون يتصلون بخادم اختبار في بناء إصدار فيضللون وتخاطر بيانات. المنع؟",
        questionEn:
          "Testers connect to a test server in a release build, misleading them and risking data. Prevention?",
        optionsAr: [
          "تنبيه شفهي لمختبرين",
          "خادم اختبار أسرع",
          "إخفاء عنوان خادم",
          "إعدادات بيئة معلنة وفحص خط أنابيب قبل أرشفة ورفع",
        ],
        optionsEn: [
          "A verbal warning to testers",
          "A faster test server",
          "Hiding the server address",
          "Declared environment configurations and pipeline checks before archive and upload",
        ],
        answer: 3,
        explanationAr: "بيئة بناء قرار إعداد معلن يفحص آليًا لا ذاكرة مطور.",
        explanationEn:
          "Build environment is a declared configuration checked automatically, not developer memory.",
      },
      {
        questionAr:
          "رقم بناء يعاد استخدامه لرفع إصلاح بعد رفض معالجة. القاعدة؟",
        questionEn:
          "A build number is reused to upload a fix after processing rejection. The rule?",
        optionsAr: [
          "رقم بناء متزايد لا يعاد لكل رفع ووسم كود مطابق",
          "إعادة رقم توفر أرقامًا",
          "رقم بناء تجميلي فقط",
          "متجر يقبل تكرارًا دائمًا",
        ],
        optionsEn: [
          "An increasing build number never reused per upload, with a matching code tag",
          "Reusing numbers saves them",
          "Build number is merely cosmetic",
          "The store always accepts duplicates",
        ],
        answer: 0,
        explanationAr:
          "ترقيم متزايد ووسم يجعلان كل بناء فريدًا قابلًا لتتبع مصدر.",
        explanationEn:
          "Increasing numbering and tagging make every build unique and source-traceable.",
      },
    ],
  },
  {
    slug: "ios-app-store-release-review",
    titleAr:
      "نشر iOS على App Store ومراجعته (App Store Release & Review): إطلاق مسؤول",
    titleEn: "iOS App Store release and review: a responsible launch",
    summaryAr:
      "من بناء مختبر إلى مستخدمين: صفحة متجر عربية وإنجليزية صادقة بلقطات فعلية، وتصريح خصوصية وبيانات يطابق سلوكًا، ومراجعة Apple بإرشادات وحساب تجريبي وملاحظات مراجع، وإطلاق تدريجي ومراقبة انهيارات وتقييمات، حتى يكون إطلاقًا يبني ثقة لا رفضًا مفاجئًا أو عطل يوم أول.",
    summaryEn:
      "From tested build to users: an honest Arabic and English store page with real screenshots, privacy and data declarations matching behavior, Apple review with guidelines, a demo account, and reviewer notes, plus phased release and crash and rating monitoring—so launch builds trust, not a surprise rejection or day-one defect.",
    duration: "95 دقيقة",
    source: "https://developer.apple.com/app-store/review/guidelines/",
    prerequisitesAr: [
      "الدروس السابقة: بناء TestFlight مختبر وبيان خصوصية وتصريح بيانات.",
      "نشر حقيقي يحتاج عضوية Apple Developer مدفوعة وحساب متجر.",
    ],
    prerequisitesEn: [
      "Previous lessons: a tested TestFlight build, privacy manifest, and data declaration.",
      "Real publishing needs a paid Apple Developer membership and store account.",
    ],
    objectivesAr: [
      "بناء صفحة متجر عربية وإنجليزية بلقطات ووصف صادقين.",
      "مطابقة تصريح خصوصية وبيانات لسلوك تطبيق ومكتباته.",
      "تجهيز مراجعة بحساب تجريبي وملاحظات ومسارات فحص واضحة.",
      "إطلاق تدريجي ومراقبة انهيارات وتقييمات وخطة إصلاح سريع.",
      "قراءة رفض مراجعة وتصحيح سببه بلا جدال أو التفاف.",
    ],
    objectivesEn: [
      "Build an Arabic and English store page with honest screenshots and description.",
      "Match privacy and data declarations to app and library behavior.",
      "Prepare review with a demo account, notes, and clear check paths.",
      "Phased release with crash and rating monitoring and a rapid-fix plan.",
      "Read a review rejection and correct its cause without argument or circumvention.",
    ],
    explanationAr: [
      "صفحة متجر وعد مستخدم: اسم ووصف ولقطات من تطبيق فعلي بأحجام مطلوبة عربيًا وإنجليزيًا، وكلمات بحث صادقة لا حشو منافسين. لقطة ميزة غير موجودة أو وصف مبالغ رفض مراجعة وكسر ثقة معًا. أيقونة واضحة بلا نص صغير، ومعاينة فيديو إن وجدت من تجربة حقيقية.",
      "تصريح خصوصية بيانات وبيان خصوصية يطابقان جمعًا فعليًا ومكتبات مدمجة وتتبعًا، وسياسة خصوصية برابط عامل بلغة مفهومة. حساب تجريبي ببيانات ممتلئة وملاحظات مراجع تشرح مسارات فحص وميزات خلف تسجيل أو موقع أو دفع، فلا يرفض تطبيق لأن مراجعًا لم يجد ميزة أو علق عند دخول.",
      "إرشادات مراجعة Apple أمان وخصوصية ووظيفة وتصميم وأعمال وقانون: تطبيق كامل لا تجريبي، وقيمة واضحة لا نسخة موقع مغلفة، ودفع رقمي داخل تطبيق بآلية Apple عند انطباق، وحذف حساب داخل تطبيق إن أنشأ حسابًا. قراءة إرشاد منطبق قبل بناء يوفر رفضًا متأخرًا مكلفًا.",
      "إطلاق تدريجي Phased Release يوزع تحديثًا على نسبة مستخدمين متزايدة فيوقف عند انهيار مبكر، ومراقبة انهيارات وتقييمات وردود دعم بأول أيام. إصلاح سريع ببناء جديد ومراجعة معجلة عند عطل حرج مبرر. إطلاق مسؤول خطة مراقبة وتراجع لا زر نشر ونسيان.",
    ],
    explanationEn: [
      "A store page is a user promise: name, description, and screenshots from the actual app at required sizes in Arabic and English, with honest search keywords and no competitor stuffing. A screenshot of a nonexistent feature or exaggerated description is both review rejection and broken trust. A clear icon without small text, and a preview video if present from real experience.",
      "Privacy data declaration and privacy manifest match actual collection, integrated libraries, and tracking, with a working privacy-policy link in understandable language. A demo account with filled data and reviewer notes explaining check paths and features behind sign-in, location, or payment, so the app is not rejected because a reviewer could not find a feature or got stuck at login.",
      "Apple review guidelines cover safety, privacy, functionality, design, business, and legal: a complete app not a demo, clear value not a wrapped website copy, digital payment through Apple's mechanism where applicable, and in-app account deletion if it creates accounts. Reading applicable guidelines before building saves costly late rejection.",
      "Phased release distributes an update to a growing user percentage, pausing on early crashes, with crash, rating, and support monitoring in the first days. A rapid fix with a new build and expedited review for a justified critical defect. A responsible launch is a monitoring and rollback plan, not a publish button and forgetting.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة جاهزية صفحة متجر عربية صادقة قبل إرسال مراجعة.",
            "شرح سطرًا سطرًا: (1) يعرف بنية قائمة جاهزية متجر. (2) لقطات فعلية من تطبيق لا ميزات وهمية. (3) وصف يطابق ميزات موجودة بلا مبالغة مضللة. (4) تصريح خصوصية يطابق سلوك جمع فعلي ومكتبات. (5) حساب تجريبي جاهز ببيانات لمراجع يفحص ميزات مقفلة. (6) خاصية محسوبة جاهزية مراجعة تجمع شروطًا كلها. (7) شرطان أولان يجب صدقهما معًا بعامل و منطقي. (8) وشرطان أخيران يكملان بوابة إرسال مراجعة. (9) يغلق بنية قائمة. (10) يطبع جاهزية قائمة مكتملة الشروط.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "An honest Arabic store-page readiness checklist before review submission.",
            "Line by line: (1) Defines a store-readiness checklist struct. (2) Real screenshots from the app, no imaginary features. (3) Description matching existing features without misleading exaggeration. (4) Privacy declaration matching actual collection behavior and libraries. (5) A demo account ready with data for a reviewer checking locked features. (6) A computed review-readiness property combining all conditions. (7) First two conditions must both hold with logical AND. (8) And the last two complete the review-submission gate. (9) Closes the checklist struct. (10) Prints readiness of a fully conditioned checklist.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "struct StoreChecklist {\n    let screenshotsAreReal = true\n    let descriptionMatchesFeatures = true\n    let privacyDeclarationMatchesBehavior = true\n    let demoAccountReady = true\n    var readyForReview: Bool {\n        screenshotsAreReal && descriptionMatchesFeatures\n            && privacyDeclarationMatchesBehavior && demoAccountReady\n    }\n}\nprint(StoreChecklist().readyForReview)",
          explanation: {
            ar: "بوابة جاهزية بسيطة تمنع إرسال مراجعة ناقص وعد أو تصريح أو حساب.",
            en: "A simple readiness gate preventing review submission missing promise, declaration, or account.",
          },
          expectedOutput: "true",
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
          ar: "مراجعة Apple بلا مفاجآت (Apple Review Without Surprises)",
          en: "Apple review without surprises",
        },
        paragraphs: {
          ar: [
            "ملاحظات مراجع خريطة فحص: حساب تجريبي وخطوات وصول لميزة رئيسية وسبب إذن حساس وبيانات اختبار دفع أو موقع. تطبيق يبدو فارغًا بلا بيانات تجريبية يرفض وظيفة ناقصة وإن كان كوده كاملًا. إرشاد منطبق يقرأ قبل بناء ميزة دفع أو حساب أو محتوى مستخدم بإبلاغ وحظر.",
            "رفض مراجعة يقرأ بند إرشاد وسببًا محددًا ويصلح مصدرًا ويرد باحترام ووضوح في مركز حلول، بلا التفاف يخفي سلوكًا عن مراجع ويظهره لمستخدمين. إخفاء عن مراجعة خطر إزالة تطبيق وحساب مطور لا حيلة إطلاق ذكية.",
          ],
          en: [
            "Reviewer notes are a check map: demo account, steps to the main feature, sensitive-permission reasons, and test data for payment or location. An app appearing empty without demo data is rejected for incomplete functionality even if its code is complete. Applicable guidelines are read before building payment, account, or user-content features with reporting and blocking.",
            "A review rejection is read by guideline clause and specific reason; its source is fixed and answered respectfully and clearly in the resolution center, without circumvention hiding behavior from reviewers while showing users. Hiding from review risks app and developer-account removal, not a clever launch trick.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "# ملاحظات مراجع نموذجية\n# حساب تجريبي: reviewer@example.com / كلمة في حقل مخصص آمن\n# مسار فحص: دخول -> مهام -> إضافة -> ودجت بعد إتمام\n# إذن موقع: أماكن قريبة فقط عند نقر زر، وبديل بحث يدوي عند رفض",
          explanation: {
            ar: "مراجع يجد ميزة ويفهم إذنًا فلا يرفض غموضًا.",
            en: "A reviewer finds the feature and understands permission, never rejecting ambiguity.",
          },
          expectedOutput:
            "خريطة مراجع بحساب ومسار فحص وسبب إذن تمنع رفض تعذر وصول.",
        },
        table: {
          title: {
            ar: "قرار: جاهز إرسال مراجعة؟ (Ready for Review)",
            en: "Decision: ready to submit for review?",
          },
          headers: {
            ar: ["البوابة", "دليل جاهزية", "خطر نقصها"],
            en: ["Gate", "Readiness evidence", "Risk of missing it"],
          },
          rows: [
            {
              cellsAr: [
                "بناء مختبر",
                "TestFlight ناجح نفسه بلا عطل حرج معروف",
                "عيب يوم أول ورفض وظيفة",
              ],
              cellsEn: [
                "Tested build",
                "Same successful TestFlight build, no known critical defect",
                "Day-one defect and functionality rejection",
              ],
            },
            {
              cellsAr: [
                "صفحة صادقة",
                "لقطات ووصف عربي إنجليزي يطابقان ميزات",
                "رفض بيانات وصفية وكسر ثقة",
              ],
              cellsEn: [
                "Honest page",
                "Arabic and English screenshots and description matching features",
                "Metadata rejection and broken trust",
              ],
            },
            {
              cellsAr: [
                "خصوصية مطابقة",
                "تصريح وبيان وسياسة تطابق جمعًا ومكتبات",
                "رفض خصوصية وإزالة لاحقة",
              ],
              cellsEn: [
                "Matching privacy",
                "Declaration, manifest, and policy matching collection and libraries",
                "Privacy rejection and later removal",
              ],
            },
            {
              cellsAr: [
                "خريطة مراجع",
                "حساب تجريبي ومسارات فحص وسبب أذونات",
                "رفض تعذر وصول لميزة مقفلة",
              ],
              cellsEn: [
                "Reviewer map",
                "Demo account, check paths, permission reasons",
                "Rejection for unreachable locked feature",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إخفاء سلوك عن مراجع خطر حساب (Hiding From Review Risks the Account)",
            en: "Warning: hiding behavior from review risks the account",
          },
          body: {
            ar: "سلوك يظهر لمستخدمين ويخفى عن مراجعة التفاف قد يزيل تطبيقًا وحساب مطور؛ صراحة وتصحيح سبب رفض فقط.",
            en: "Behavior shown to users and hidden from review is circumvention that may remove app and developer account; honesty and correcting the rejection cause only.",
          },
        },
      },
      {
        title: {
          ar: "إطلاق تدريجي ومراقبة أول أيام (Phased Release and Early Monitoring)",
          en: "Phased release and early-days monitoring",
        },
        paragraphs: {
          ar: [
            "إطلاق تدريجي بنسبة متزايدة يوقف عند انهيار أو تقييم منهار قبل وصول كل مستخدمين. مراقبة انهيارات مجمعة بأجهزة وإصدارات، وردود تقييمات باحترام وحل، ودعم يلتقط عطلًا لا تراه اختبارات. إصلاح سريع بناء جديد مختبر ومراجعة معجلة مبررة بعطل حرج فقط.",
            "قياس نجاح إطلاق باحتفاظ ومهمة مكتملة لا تنزيلات فقط، وتحديث تالٍ يصلح أعلى عطل مؤثر قبل ميزات جديدة. صفحة متجر تحدث بلقطات ووصف عند تغير ميزات جوهرية فتبقى وعدًا صادقًا مستمرًا.",
          ],
          en: [
            "Phased release at a growing percentage pauses on crashes or collapsing ratings before reaching all users. Crash monitoring grouped by devices and versions, rating replies with respect and resolution, and support catching defects tests never saw. A rapid fix is a new tested build with expedited review justified only by critical defect.",
            "Launch success measures retention and completed tasks, not downloads alone; the next update fixes the highest-impact defect before new features. The store page updates screenshots and description when core features change, remaining a continuously honest promise.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "struct LaunchMonitor {\n    let crashFreePercent: Double\n    let averageRating: Double\n    var shouldPausePhasedRelease: Bool {\n        crashFreePercent < 99.0 || averageRating < 3.0\n    }\n}\nprint(LaunchMonitor(crashFreePercent: 99.6, averageRating: 4.5).shouldPausePhasedRelease)",
          explanation: {
            ar: "عتبات مراقبة معلنة توقف إطلاقًا تدريجيًا عند انهيار أو تقييم منهار.",
            en: "Declared monitoring thresholds pausing phased release on crashes or collapsing ratings.",
          },
          expectedOutput: "false",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إطلاق خطة مراقبة وتراجع (Launch Is a Monitoring Plan)",
            en: "Tip: launch is a monitoring and rollback plan",
          },
          body: {
            ar: "زر نشر بداية مسؤولية أول أيام: انهيارات وتقييمات ودعم وإصلاح سريع مختبر جاهز مسارًا.",
            en: "The publish button begins first-days responsibility: crashes, ratings, support, and a tested rapid-fix path ready.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطات ميزات غير موجودة (Screenshots of Nonexistent Features)",
          en: "Mistake: screenshots of nonexistent features",
        },
        body: {
          ar: "وعد متجر كاذب يرفض مراجعة ويكسر ثقة مستخدم؛ لقطات ووصف من تطبيق فعلي عربي وإنجليزي.",
          en: "A false store promise fails review and breaks user trust; screenshots and description from the actual app in Arabic and English.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجع بلا حساب تجريبي (Reviewer Without Demo Account)",
          en: "Mistake: reviewer without a demo account",
        },
        body: {
          ar: "ميزة خلف دخول تبدو غائبة فيرفض تطبيق كامل؛ حساب ممتلئ ومسارات فحص وسبب أذونات بملاحظات.",
          en: "A feature behind sign-in appears absent, rejecting a complete app; a filled account, check paths, and permission reasons in notes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق كامل بلا مراقبة (Full Launch Without Monitoring)",
          en: "Mistake: full launch without monitoring",
        },
        body: {
          ar: "عطل يوم أول يصل كل مستخدمين قبل اكتشاف؛ إطلاق تدريجي وعتبات إيقاف ومراقبة انهيار وتقييم.",
          en: "A day-one defect reaches all users before discovery; phased release, pause thresholds, and crash and rating monitoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صفحة متجر عربية صادقة",
          en: "Exercise: an honest Arabic store page",
        },
        prompt: {
          ar: "اكتب اسمًا ووصفًا قصيرًا وقائمة لقطات خمسًا لتطبيق مهام عربي، كل لقطة ميزة موجودة فعلًا وبترتيب قيمة مستخدم.",
          en: "Write a name, short description, and five-screenshot list for an Arabic task app, each screenshot an actually existing feature ordered by user value.",
        },
        requirements: {
          ar: [
            "لا ميزة وهمية أو مبالغة مضللة.",
            "لقطات عربية بخط واضح وبيانات واقعية.",
          ],
          en: [
            "No imaginary feature or misleading exaggeration.",
            "Arabic screenshots with clear text and realistic data.",
          ],
        },
        hint: {
          ar: "أول لقطة أقوى قيمة لا شاشة دخول فارغة.",
          en: "The first screenshot is the strongest value, not an empty sign-in screen.",
        },
        solution: {
          language: "text",
          code: "الاسم: سند مهام - نظم يومك بالعربية\nالوصف: مهام وقوائم وتذكيرات وودجت، عربي أولًا وبلا حساب إجباري لمحتوى عام\nلقطات: قائمة اليوم، إضافة سريعة، ودجت متبقٍ، تذكير في وقته، إتاحة خط ضخم وVoiceOver",
          explanation: {
            ar: "وعد متجر صادق بقيمة مستخدم ولقطات ميزات موجودة فعلًا.",
            en: "An honest store promise with user value and screenshots of actually existing features.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة إطلاق تدريجي ومراقبة",
          en: "Exercise: a phased-release monitoring plan",
        },
        prompt: {
          ar: "خطة نسب إطلاق وعتبات إيقاف انهيار وتقييم ومسؤول مراقبة أول أسبوع ومسار إصلاح سريع مختبر.",
          en: "A plan with release percentages, crash and rating pause thresholds, first-week monitoring owner, and a tested rapid-fix path.",
        },
        requirements: {
          ar: [
            "عتبات معلنة قبل إطلاق لا بعده.",
            "إصلاح سريع بناء مختبر جديد لا تعديل منشور.",
          ],
          en: [
            "Thresholds declared before launch, not after.",
            "Rapid fix as a new tested build, not editing the published one.",
          ],
        },
        hint: {
          ar: "إيقاف تدريج لا يصلح عطلًا بل يحد انتشاره حتى إصلاح.",
          en: "Pausing phased release does not fix a defect; it limits spread until a fix.",
        },
        solution: {
          language: "text",
          code: "نسب: 1% ثم 10% ثم 50% ثم كامل بفحص يومي\nإيقاف: خلو انهيار دون 99% أو تقييم دون 3 أو عطل دفع/دخول\nمراقبة: انهيارات مجمعة وتقييمات ودعم أول أسبوع بمسؤول معلن\nإصلاح: بناء جديد مختبر TestFlight ومراجعة معجلة لعطل حرج مبرر فقط",
          explanation: {
            ar: "إطلاق تدريجي بعتبات ومسؤول ومسار إصلاح يحد ضرر عطل مبكر.",
            en: "Phased release with thresholds, an owner, and a fix path limiting early-defect harm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صفحة متجر وعد صادق بلقطات ووصف عربي وإنجليزي فعليين.",
      "تصريح خصوصية وبيان وسياسة تطابق جمعًا ومكتبات وسلوكًا.",
      "خريطة مراجع بحساب تجريبي ومسارات فحص تمنع رفض غموض.",
      "إرشادات مراجعة تقرأ قبل بناء دفع وحساب ومحتوى مستخدم.",
      "إطلاق تدريجي ومراقبة انهيار وتقييم وإصلاح مختبر سريع.",
    ],
    takeawaysEn: [
      "A store page is an honest promise with actual Arabic and English screenshots and description.",
      "Privacy declaration, manifest, and policy match collection, libraries, and behavior.",
      "A reviewer map with demo account and check paths prevents ambiguity rejection.",
      "Review guidelines are read before building payment, account, and user-content features.",
      "Phased release with crash and rating monitoring and a tested rapid fix.",
    ],
    glossary: [
      {
        term: "صفحة متجر (Store Page)",
        definition: {
          ar: "وعد اسم ووصف ولقطات يراه مستخدم قبل تنزيل.",
          en: "The name, description, and screenshot promise users see before downloading.",
        },
      },
      {
        term: "مراجعة Apple (App Review)",
        definition: {
          ar: "فحص تطبيق بإرشادات أمان وخصوصية ووظيفة وأعمال.",
          en: "App checking against safety, privacy, functionality, and business guidelines.",
        },
      },
      {
        term: "حساب تجريبي (Demo Account)",
        definition: {
          ar: "حساب ممتلئ بيانات يفحص به مراجع ميزات مقفلة.",
          en: "A data-filled account for a reviewer to check locked features.",
        },
      },
      {
        term: "إطلاق تدريجي (Phased Release)",
        definition: {
          ar: "توزيع تحديث بنسب متزايدة قابلة إيقاف عند عطل.",
          en: "Distributing an update in growing percentages pausable on defect.",
        },
      },
      {
        term: "تصريح بيانات (Data Declaration)",
        definition: {
          ar: "إعلان أنواع بيانات تجمع وسببها وتتبعها بمتجر.",
          en: "Declaration of data types collected, reasons, and tracking in the store.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "struct StoreChecklist {\n    let screenshotsAreReal = true\n    let descriptionMatchesFeatures = true\n    let privacyDeclarationMatchesBehavior = true\n    let demoAccountReady = true\n    var readyForReview: Bool {\n        screenshotsAreReal && descriptionMatchesFeatures\n            && privacyDeclarationMatchesBehavior && demoAccountReady\n    }\n}\nprint(StoreChecklist().readyForReview)",
    quiz: [
      {
        questionAr:
          "تطبيق كامل يرفض لأن مراجعًا علق عند دخول ولم يجد ميزة رئيسية. الوقاية؟",
        questionEn:
          "A complete app is rejected because a reviewer stuck at sign-in never found the main feature. Prevention?",
        optionsAr: [
          "جدال مع مراجع",
          "إخفاء دخول عن مراجعة",
          "حساب تجريبي ممتلئ وملاحظات مسارات فحص وسبب أذونات",
          "وصف أطول فقط",
        ],
        optionsEn: [
          "Arguing with the reviewer",
          "Hiding sign-in from review",
          "A filled demo account and notes with check paths and permission reasons",
          "Only a longer description",
        ],
        answer: 2,
        explanationAr: "خريطة مراجع تمنع رفض غموض لتطبيق كامل فعليًا.",
        explanationEn:
          "A reviewer map prevents ambiguity rejection of an actually complete app.",
      },
      {
        questionAr: "لقطات متجر تعرض ميزة ذكاء غير موجودة لرفع تنزيلات. الحكم؟",
        questionEn:
          "Store screenshots show a nonexistent AI feature to raise downloads. Judgment?",
        optionsAr: [
          "تسويق ذكي مقبول",
          "ميزة قادمة تبرر لقطة",
          "مستخدم لا يلاحظ",
          "وعد كاذب يرفض مراجعة ويكسر ثقة؛ لقطات تطبيق فعلي فقط",
        ],
        optionsEn: [
          "Acceptable clever marketing",
          "A coming feature justifies the screenshot",
          "Users never notice",
          "A false promise failing review and breaking trust; actual-app screenshots only",
        ],
        answer: 3,
        explanationAr: "صفحة متجر عقد وعد لا لوحة أمنيات مستقبلية.",
        explanationEn:
          "A store page is a promise contract, not a future-wishes board.",
      },
      {
        questionAr:
          "عطل انهيار يوم أول يصل كل مستخدمين قبل اكتشافه. خطة إطلاق أقوى؟",
        questionEn:
          "A day-one crash defect reaches all users before discovery. Stronger launch plan?",
        optionsAr: [
          "إطلاق تدريجي بعتبات إيقاف ومراقبة انهيار وتقييم أول أيام",
          "إطلاق كامل أسرع",
          "إخفاء تقييمات",
          "إصلاح بلا اختبار فورًا",
        ],
        optionsEn: [
          "Phased release with pause thresholds and crash and rating monitoring in early days",
          "Faster full launch",
          "Hiding ratings",
          "An untested immediate fix",
        ],
        answer: 0,
        explanationAr: "تدريج ومراقبة يحدان انتشار عطل مبكر حتى إصلاح مختبر.",
        explanationEn:
          "Phasing and monitoring limit early-defect spread until a tested fix.",
      },
      {
        questionAr:
          "سلوك دفع يخفى عن مراجعة ويظهر لمستخدمين لتجاوز إرشاد. الخطر؟",
        questionEn:
          "Payment behavior hidden from review and shown to users to bypass a guideline. The danger?",
        optionsAr: [
          "حيلة إطلاق ذكية",
          "التفاف قد يزيل تطبيقًا وحساب مطور؛ صراحة وتصحيح سبب فقط",
          "مراجعة لا تكتشف أبدًا",
          "مستخدمون يحمون حسابًا",
        ],
        optionsEn: [
          "A clever launch trick",
          "Circumvention that may remove app and developer account; honesty and cause correction only",
          "Review never discovers it",
          "Users protect the account",
        ],
        answer: 1,
        explanationAr: "إخفاء عن مراجعة مخاطرة حساب كامل لا اختصار إطلاق.",
        explanationEn:
          "Hiding from review risks the whole account, not a launch shortcut.",
      },
    ],
  },
  {
    slug: "ios-capstone-production-app",
    titleAr:
      "المشروع الختامي iOS (Capstone): تطبيق إنتاجي كامل بروبرك 100 نقطة",
    titleEn: "iOS capstone: a complete production app with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في تطبيق iOS إنتاجي واحد: SwiftUI عربي أولًا متاح، ومعمارية MVVM وخدمات، وشبكة وحفظ محلي وأسرار آمنة، واختبارات وحدة وواجهة، وخط أنابيب TestFlight، وصفحة متجر صادقة، يقيم بروبرك موزون 100 نقطة بأدلة قابلة إعادة فحص وخصومات معلنة قبل تسليم.",
    summaryEn:
      "A capstone gathering the whole course into one production iOS app: Arabic-first accessible SwiftUI, MVVM architecture and services, networking, local persistence and secure secrets, unit and UI tests, a TestFlight pipeline, and an honest store page—graded by a weighted 100-point rubric with re-checkable evidence and deductions declared before submission.",
    duration: "180 دقيقة",
    source: "https://developer.apple.com/design/human-interface-guidelines",
    prerequisitesAr: [
      "الكورس كله: Swift وSwiftUI وبيانات ومعمارية وإنتاج ونشر.",
      "مجال مقترح مكتبة قراءة شخصية أو مجال مكافئ بحساب وشبكة وحفظ وإذن وحركة.",
    ],
    prerequisitesEn: [
      "The whole course: Swift, SwiftUI, data, architecture, production, and release.",
      "Suggested domain: a personal reading library, or an equivalent with account, network, storage, permission, and motion.",
    ],
    objectivesAr: [
      "بناء تطبيق إنتاجي متكامل بشريحة عمودية أولًا ثم توسع مثبت.",
      "إثبات جودة بأدلة اختبارات وبناء وقياس قابلة إعادة تشغيل.",
      "عربية وإتاحة وخصوصية وأمن بمعايير قبول قابلة قياس.",
      "إصدار TestFlight وصفحة متجر صادقة ببناء مختبر نفسه.",
      "تقييم ذاتي بروبرك 100 وخصومات معلنة قبل تسليم نهائي.",
    ],
    objectivesEn: [
      "Build a complete production app, one vertical slice first, then proven expansion.",
      "Prove quality with re-runnable test, build, and measurement evidence.",
      "Arabic, accessibility, privacy, and security by measurable acceptance criteria.",
      "A TestFlight release and honest store page with the same tested build.",
      "Self-assess with the 100-point rubric and declared deductions before final submission.",
    ],
    explanationAr: [
      "مشروع ختامي محاكاة مصغرة لهندسة تطبيق إنتاجي: نظام واحد تترابط فيه كل قرارات كورس، ومسار سعيد يعمل مرة على جهازك لا يكفي، بل يصمد لشبكة تنقطع ومستخدم يرفض إذنًا وخط عربي ضخم ومراجع يسأل أين دليل. مجال مقترح مكتبة قراءة شخصية بحساب وكتب شبكة وتقدم قراءة وحفظ دون اتصال وبحث، أو مجال مكافئ بمصادقة وبيانات شبكة وحفظ محلي وميزة إذن وحركة ذات معنى. ألفة مجال مقصودة لأن تقييم جودة هندسة لا جدة فكرة، وكل محور روبرك يعود لدرس ترجع إليه عند تعثر.",
      "منتج ثانٍ أدلة جودة لا ادعاءات: اختبارات وحدة لمنطق مجال ونموذج عرض، واختبارات واجهة لمهام حرجة بحالات تحميل ومحتوى وفراغ وخطأ، وخط أنابيب أخضر عند كل دفع بتحليل ثابت وتنسيق مفحوص. بناء إصدار موقع برقم متزايد ووسم كود وملاحظات إصدار، وأداء مقاس بسيناريو تمرير أو فتح شاشة على جهاز قديم بأرقام مسجلة. عمل بلا دليل قابل إعادة تشغيل لا يأخذ نقاط محوره مهما أقنع عرضًا؛ قاعدة روبرك أولى وأقسى وأعدل.",
      "منتج ثالث جاهزية مستخدم ومتجر: مرور إتاحة كامل بمهمة VoiceOver وأهداف لمس وخط ضخم وتباين، واتجاه عربي كامل برسائل كتالوج وجمع صحيح وتخطيط بداية ونهاية، وأذونات سياقية ورفض رشيق، وأصول متجر صادقة اسمًا ووصفًا ولقطات فعلية وسياسة خصوصية وتصريح بيانات يطابق سلوكًا. معايير قبول أرقام وعتبات وأدلة يعيد مراجع فحصها بأمر أو بناء أو تقرير، وروبرك يوزع 100 نقطة على محاور أولويات إنتاج حقيقية ويعلن خصومات أخطاء هيكلية قبل تقييم فتصلح قبل تسليم. ابدأ شريحة عمودية واحدة مكتملة دخول وقائمة كتب شبكة وحفظ واختبار وخط أنابيب، ثم وسع فوق أساس مثبت.",
      "تسليم نهائي حزمة أدلة: مستودع بوسم إصدار، وبناء TestFlight برقمه، وتقارير اختبارات وقياس أداء، وصفحة متجر وتصريح خصوصية، ووثيقة قرارات معمارية قصيرة وحدود معروفة. تقييم ذاتي صادق بروبرك قبل تسليم يكشف محورًا ضعيفًا يصلح بوقت متبقٍ بدل مفاجأة درجة. مشروع ينجح حين يستطيع مطور آخر بناءه واختباره وإصداره من وثائقه وحدها.",
    ],
    explanationEn: [
      "The capstone is a miniature simulation of production app engineering: one system where every course decision must cohere, where a happy path working once on your machine is not enough, and where the work must withstand a dropping network, a user denying permission, huge Arabic text, and a reviewer asking where the evidence is. The suggested domain is a personal reading library—account, network books, reading progress, offline storage, and search—or an equivalent domain with authentication, network data, local storage, a permission feature, and meaningful motion. Domain familiarity is deliberate because grading targets engineering quality, not idea novelty, and every rubric axis maps to a course lesson you can return to when stuck.",
      "The second product is quality evidence, not claims: unit tests for domain and view-model logic, UI tests for critical tasks in loading, content, empty, and error states, and a green pipeline on every push with static analysis and checked formatting. A signed release build with increasing number, code tag, and release notes, and performance measured in a scrolling or screen-open scenario on an old device with recorded numbers. Work without re-runnable evidence earns no axis points however convincing in a presentation; this is the rubric's first, harshest, and fairest rule.",
      "The third product is user and store readiness: a full accessibility pass with a VoiceOver task, touch targets, huge text, and contrast; complete Arabic direction with catalog messages, correct plurals, and leading/trailing layout; contextual permissions with graceful denial; and honest store assets—name, description, real screenshots, privacy policy, and data declarations matching behavior. Acceptance criteria are numbers, thresholds, and evidence a reviewer re-checks by command, build, or report, and the rubric distributes 100 points over axes reflecting real production priorities, declaring explicit deductions for structural errors before grading so you fix them before submission. Start with one complete vertical slice—sign-in, a book list from network and cache, a test, and a pipeline—then expand on a proven foundation.",
      "Final submission is an evidence bundle: a repository with a release tag, a TestFlight build with its number, test and performance-measurement reports, a store page and privacy declaration, and a short architecture-decisions document with known limitations. Honest self-assessment with the rubric before submission exposes a weak axis fixable with remaining time instead of a grade surprise. The project succeeds when another developer can build, test, and release it from its documentation alone.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "شريحة عمودية أولى: قائمة كتب من نموذج عرض بحالة تعدادية كاملة الوجوه.",
            "شرح سطرًا سطرًا: (1) يعرف عرض مكتبة مشروع ختامي. (2) يمتلك نموذج عرض بخدمة كتب محقونة عند إنشاء. (3) body يصف شاشة بحسب حالة نموذج. (4) مكدس تنقل يحمل عنوانًا وتفاصيل لاحقة. (5) مجموعة تجمع وجوه حالة في موضع تخطيط واحد. (6) switch شامل على حالة شاشة تعدادية بلا وجه مستحيل. (7) وجه تحميل بمؤشر ورسالة عربية واضحة. (8) وجه محتوى بقائمة كتب بهويات ثابتة وعناوين. (9) وجه فراغ مصمم برمز مكتبة ورسالة مفهومة. (10) وجه خطأ برسالة مصنفة وزر إعادة فعل تحميل نفسه. (11) يغلق عمود خطأ وswitch ومجموعة. (12) عنوان تنقل عربي يسمي شاشة مكتبة. (13) مهمة ظهور تحمل بيانات وتلغي عند اختفاء شاشة. (14) يغلق مكدس تنقل. (15) يغلق body. (16) يغلق عرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "First vertical slice: a book list from a view model with full enum-state faces.",
            "Line by line: (1) Defines the capstone library view. (2) Owns a view model with an injected book service at creation. (3) body describes the screen from model state. (4) A navigation stack carrying title and later details. (5) A group gathering state faces in one layout position. (6) Exhaustive switch over enum screen state with no impossible face. (7) A loading face with spinner and clear Arabic message. (8) A content face with a book list by stable identities and titles. (9) A designed empty face with library symbol and understandable message. (10) An error face with classified message and retry button calling the same load action. (11) Closes the error column, switch, and group. (12) An Arabic navigation title naming the library screen. (13) An appearance task loading data and cancelling on screen disappearance. (14) Closes the navigation stack. (15) Closes body. (16) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct LibraryView: View {\n    @State private var model = LibraryViewModel(service: BookService())\n    var body: some View {\n        NavigationStack {\n            Group {\n                switch model.state {\n                case .loading: ProgressView("جارٍ تحميل مكتبتك")\n                case .content(let books): List(books) { Text($0.title) }\n                case .empty: ContentUnavailableView("مكتبة فارغة", systemImage: "books.vertical")\n                case .failed(let message):\n                    VStack { Text(message); Button("إعادة") { Task { await model.load() } } }\n                }\n            }\n            .navigationTitle("مكتبتي")\n            .task { await model.load() }\n        }\n    }\n}',
          explanation: {
            ar: "شريحة عمودية كاملة الوجوه أساس مشروع يثبت قبل توسع ميزات.",
            en: "A full-faced vertical slice: project foundation proven before feature expansion.",
          },
          expectedOutput:
            "شاشة مكتبة بأربعة وجوه: تحميل أو قائمة كتب أو فراغ مصمم أو خطأ بزر إعادة.",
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
          ar: "معايير قبول قابلة قياس وإعادة فحص (Measurable Acceptance Criteria)",
          en: "Measurable, re-checkable acceptance criteria",
        },
        paragraphs: {
          ar: [
            "قبول وظيفي: دخول وخروج، قائمة شبكة بحفظ دون اتصال، بحث عربي، ميزة إذن برفض رشيق، وودجت أو نية واحدة على الأقل. قبول جودة: اختبارات وحدة وواجهة خضراء بخط أنابيب، وبناء موقع TestFlight برقم ووسم، وأداء تمرير مقاس على جهاز قديم بلا تعليق متكرر. كل معيار دليل يعاد فحصه لا وعد عرض.",
            "قبول مستخدم: مهمة VoiceOver كاملة، وخط إتاحة ضخم عربي بلا قص، وتباين وأهداف لمس، وخصوصية بتصريح مطابق وأسرار Keychain ونقل مشفر. معيار لا يقاس برقم أو مهمة أو تقرير يعاد صياغته حتى يقاس قبل بدء مشروع لا عند تسليمه.",
          ],
          en: [
            "Functional acceptance: sign-in and out, network list with offline storage, Arabic search, a permission feature with graceful denial, and at least one widget or intent. Quality acceptance: green unit and UI tests in a pipeline, a signed TestFlight build with number and tag, and scrolling performance measured on an old device without repeated hangs. Every criterion is re-checkable evidence, not a presentation promise.",
            "User acceptance: a complete VoiceOver task, huge Arabic accessibility text without clipping, contrast and touch targets, and privacy with matching declaration, Keychain secrets, and encrypted transport. A criterion not measurable by number, task, or report is reworded until measurable before starting the project, not at submission.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "# حزمة أدلة تسليم مشروع ختامي\n# - مستودع بوسم إصدار وبناء TestFlight برقمه\n# - تقارير اختبارات وحدة وواجهة وخط أنابيب أخضر\n# - قياس أداء سيناريو وجهاز وأرقام قبل/بعد تحسين\n# - صفحة متجر وتصريح خصوصية ووثيقة قرارات وحدود معروفة",
          explanation: {
            ar: "تسليم أدلة قابلة إعادة تشغيل لا عرض شرائح مقنع فقط.",
            en: "Submission of re-runnable evidence, not only a convincing slide deck.",
          },
          expectedOutput:
            "حزمة أدلة كاملة يعيد مراجع فحص كل محور روبرك منها بلا ادعاءات.",
        },
        table: {
          title: {
            ar: "روبرك مشروع ختامي موزون 100 نقطة (100-Point Capstone Rubric)",
            en: "The weighted 100-point capstone rubric",
          },
          headers: {
            ar: ["المحور والوزن", "دليل مطلوب", "خصم صريح معلن"],
            en: [
              "Axis and weight",
              "Required evidence",
              "Declared explicit deduction",
            ],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وحالة 15",
                "MVVM وخدمات بروتوكولات وحالة تعدادية ومصدر حقيقة واحد",
                "منطق شبكة وحساب داخل body: خصم 8",
              ],
              cellsEn: [
                "Architecture and state 15",
                "MVVM, protocol services, enum state, one source of truth",
                "Network and calculation logic inside body: deduct 8",
              ],
            },
            {
              cellsAr: [
                "شبكة وحفظ دون اتصال 15",
                "جلب مصنف أخطاء وحفظ محلي يعمل بلا شبكة وبحث عربي",
                "بيانات وهمية فقط بلا شبكة وحفظ حقيقيين: خصم 10",
              ],
              cellsEn: [
                "Network and offline storage 15",
                "Classified-error fetching, local storage working offline, Arabic search",
                "Fake data only without real network and storage: deduct 10",
              ],
            },
            {
              cellsAr: [
                "أمن وخصوصية 10",
                "أسرار Keychain ونقل مشفر وأذونات سياقية وتصريح مطابق",
                "سر خادم أو رمز في كود أو إعدادات: خصم 10 كاملة محور",
              ],
              cellsEn: [
                "Security and privacy 10",
                "Keychain secrets, encrypted transport, contextual permissions, matching declaration",
                "Server secret or token in code or settings: deduct full axis 10",
              ],
            },
            {
              cellsAr: [
                "اختبارات وجودة 15",
                "وحدة وواجهة خضراء وخط أنابيب وتحليل ثابت منسق",
                "اختبارات بلا تأكيدات سلوك أو متقلبة: خصم 8",
              ],
              cellsEn: [
                "Tests and quality 15",
                "Green unit and UI tests, pipeline, static analysis, formatting",
                "Tests without behavior assertions or flaky: deduct 8",
              ],
            },
            {
              cellsAr: [
                "أداء وحركة 10",
                "قياس جهاز قديم بسيناريو وحركة تشرح وتقليل حركة محترم",
                "ادعاء سرعة بلا قياس قبل وبعد: خصم 6",
              ],
              cellsEn: [
                "Performance and motion 10",
                "Old-device scenario measurement, explanatory motion, respected Reduce Motion",
                "Speed claim without before-and-after measurement: deduct 6",
              ],
            },
            {
              cellsAr: [
                "عربية وإتاحة 15",
                "VoiceOver مهمة كاملة وخط ضخم وجمع واتجاه دلالي",
                "عربية مكسورة اتجاهًا أو جمعًا أو زر أيقونة أعمى: خصم 8",
              ],
              cellsEn: [
                "Arabic and accessibility 15",
                "Complete VoiceOver task, huge text, plurals, semantic direction",
                "Broken Arabic direction or plurals or blind icon button: deduct 8",
              ],
            },
            {
              cellsAr: [
                "إصدار ومتجر ووثائق 20",
                "TestFlight موقع موسوم وصفحة صادقة ووثيقة قرارات وحدود",
                "بناء متجر غير مختبر أو لقطات وهمية: خصم 10",
              ],
              cellsEn: [
                "Release, store, and docs 20",
                "Signed tagged TestFlight, honest page, decisions and limitations document",
                "Untested store build or imaginary screenshots: deduct 10",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عمل بلا دليل لا يأخذ نقاط محوره (No Evidence, No Axis Points)",
            en: "Warning: work without evidence earns no axis points",
          },
          body: {
            ar: "اختبار أو قياس أو بناء لا يعاد تشغيله من حزمة تسليم ادعاء لا دليل؛ وثق أمرًا وتقريرًا ورقم بناء لكل محور.",
            en: "A test, measurement, or build not re-runnable from the submission bundle is a claim, not evidence; document a command, report, and build number per axis.",
          },
        },
      },
      {
        title: {
          ar: "خطة تنفيذ شريحة ثم توسع (Slice First, Then Expand)",
          en: "Slice first, then expand",
        },
        paragraphs: {
          ar: [
            "أسبوع شريحة عمودية: دخول وقائمة شبكة وحفظ واختبار وخط أنابيب TestFlight مبكر يكشف توقيعًا ومراجعة قبل ميزات كثيرة. ثم ميزات بترتيب روبرك وزنًا ومخاطرة: بحث وودجت وحركة وإتاحة مرور كامل. تجميد ميزات قبل إصدار بوقت كاف لاختبار ومراجعة وإصلاح لا إضافة ليلة تسليم.",
            "تقييم ذاتي منتصف مشروع بروبرك يكشف محورًا ضعيفًا فيوجه وقتًا متبقيًا لأعلى وزن ومخاطرة. حدود معروفة توثق بصدق وسبب وخطة تالية؛ إخفاء حد معروف يكسر ثقة مراجع أكثر من حد نفسه.",
          ],
          en: [
            "A vertical-slice week: sign-in, network list, storage, a test, and an early TestFlight pipeline exposing signing and review before many features. Then features ordered by rubric weight and risk: search, widget, motion, and a full accessibility pass. Feature freeze before release with enough time for testing, review, and fixing—no submission-night additions.",
            "Mid-project self-assessment with the rubric exposes a weak axis, directing remaining time to highest weight and risk. Known limitations document honestly with reason and next plan; hiding a known limitation breaks reviewer trust more than the limitation itself.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "# خطة تنفيذ مشروع ختامي\n# 1) شريحة عمودية: دخول + قائمة شبكة + حفظ + اختبار + TestFlight مبكر\n# 2) توسع بوزن روبرك: بحث وودجت وحركة وإتاحة كاملة\n# 3) تجميد ميزات ومرور عربية وإتاحة وخصوصية وأداء مقاس\n# 4) تقييم ذاتي روبرك وحزمة أدلة وتسليم بوسم إصدار",
          explanation: {
            ar: "مخاطرة توقيع ومراجعة تكشف مبكرًا بشريحة لا ليلة إصدار.",
            en: "Signing and review risk surfaces early in a slice, not on release night.",
          },
          expectedOutput:
            "خطة شريحة مثبتة ثم توسع موزون وتجميد وتقييم ذاتي قبل تسليم.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قيم نفسك بروبرك منتصف مشروع (Self-Assess Mid-Project)",
            en: "Tip: self-assess with the rubric mid-project",
          },
          body: {
            ar: "محور ضعيف يكتشف منتصفًا يصلح بوقت متبقٍ؛ اكتشافه عند تسليم مفاجأة درجة لا خطة.",
            en: "A weak axis discovered midway is fixable with remaining time; discovered at submission it is a grade surprise, not a plan.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميزات كثيرة بلا شريحة مثبتة (Many Features, No Proven Slice)",
          en: "Mistake: many features, no proven slice",
        },
        body: {
          ar: "شاشات كثيرة بلا دخول وشبكة وحفظ واختبار وخط أنابيب متكامل تنهار عند دمج متأخر؛ شريحة عمودية أولًا.",
          en: "Many screens without integrated sign-in, network, storage, test, and pipeline collapse at late integration; vertical slice first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سر في حزمة مشروع ختامي (Secret in Capstone Bundle)",
          en: "Mistake: a secret in the capstone bundle",
        },
        body: {
          ar: "مفتاح خادم أو رمز في كود خصم محور أمن كامل ويدور فورًا؛ أسرار Keychain وخادم فقط بلا استثناء مشروع.",
          en: "A server key or token in code deducts the full security axis and rotates immediately; Keychain and server secrets only, no project exception.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافة ميزات ليلة تسليم (Submission-Night Features)",
          en: "Mistake: submission-night features",
        },
        body: {
          ar: "ميزة أخيرة بلا اختبار ومراجعة تكسر بناء مختبرًا؛ تجميد ميزات وإصلاح عيوب فقط قبل إصدار.",
          en: "A last feature without testing and review breaks a tested build; feature freeze and defect fixes only before release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم ذاتي روبرك منتصف مشروع",
          en: "Exercise: mid-project rubric self-assessment",
        },
        prompt: {
          ar: "قيم مشروعك الحالي بكل محور روبرك ووزنه ودليل موجود وفجوة وخطوة إصلاح واحدة أعلى وزن ومخاطرة.",
          en: "Assess your current project per rubric axis with weight, existing evidence, gap, and one highest-weight-and-risk fix step.",
        },
        requirements: {
          ar: [
            "دليل قابل إعادة فحص لكل محور مدعى.",
            "خطوة تالية واحدة مرتبة وزنًا ومخاطرة.",
          ],
          en: [
            "Re-checkable evidence per claimed axis.",
            "One next step ordered by weight and risk.",
          ],
        },
        hint: {
          ar: "محور بلا دليل صفر مؤقت حتى ينتج دليله.",
          en: "An axis without evidence is temporarily zero until its evidence exists.",
        },
        solution: {
          language: "text",
          code: "معمارية 12/15: MVVM وخدمات، فجوة حالة فراغ بحث\nشبكة وحفظ 10/15: جلب وحفظ، فجوة بحث عربي دون اتصال\nأمن 10/10: Keychain وتصريح مطابق بدليل فحص\nاختبارات 8/15: وحدة خضراء، فجوة واجهة مهمة حرجة\nخطوة تالية: اختبار واجهة إضافة كتاب لأنه وزن ومخاطرة معًا",
          explanation: {
            ar: "تقييم صادق بدليل وفجوة يوجه وقتًا متبقيًا لأعلى أثر.",
            en: "Honest assessment with evidence and gaps directing remaining time to highest impact.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وثيقة قرارات وحدود معروفة",
          en: "Exercise: decisions and known-limitations document",
        },
        prompt: {
          ar: "وثيقة قصيرة: مجال ومعمارية وخدمات وحفظ وأمن واختبارات وإصدار، وحدود معروفة بأسباب وخطط تالية.",
          en: "A short document: domain, architecture, services, storage, security, tests, and release, plus known limitations with reasons and next plans.",
        },
        requirements: {
          ar: [
            "قرار وبديل مرفوض وسبب لكل محور رئيسي.",
            "حد معروف بصدق لا إخفاء تسويقي.",
          ],
          en: [
            "Decision, rejected alternative, and reason per main axis.",
            "Known limitations honestly, no marketing hiding.",
          ],
        },
        hint: {
          ar: "مطور آخر يبني ويختبر ويصدر من وثيقة وحدها معيار اكتمالها.",
          en: "Another developer building, testing, and releasing from the document alone is its completeness criterion.",
        },
        solution: {
          language: "text",
          code: "مجال: مكتبة قراءة عربية بحساب وكتب شبكة وتقدم وحفظ دون اتصال\nمعمارية: MVVM وخدمات بروتوكولات وحالة تعدادية ومصدر حقيقة واحد\nحفظ وأمن: SwiftData وKeychain ونقل مشفر وتصريح مطابق\nجودة وإصدار: اختبارات وخط أنابيب وTestFlight موسوم وصفحة صادقة\nحدود معروفة: بحث دون اتصال عنوان فقط، خطة فهرس محلي لاحقًا",
          explanation: {
            ar: "وثيقة قرارات وحدود تجعل مشروعًا قابلًا صيانة وتسليم لفريق آخر.",
            en: "A decisions and limitations document making the project maintainable and handable to another team.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شريحة عمودية مثبتة أولًا ثم توسع بوزن روبرك ومخاطرة.",
      "أدلة قابلة إعادة تشغيل شرط نقاط كل محور روبرك.",
      "عربية وإتاحة وخصوصية وأمن معايير قبول قابلة قياس.",
      "بناء TestFlight مختبر نفسه أساس إصدار متجر صادق.",
      "تقييم ذاتي منتصف مشروع وتجميد ميزات قبل تسليم نهائي.",
    ],
    takeawaysEn: [
      "A proven vertical slice first, then expansion by rubric weight and risk.",
      "Re-runnable evidence conditions every rubric axis's points.",
      "Arabic, accessibility, privacy, and security are measurable acceptance criteria.",
      "The same tested TestFlight build grounds an honest store release.",
      "Mid-project self-assessment and feature freeze before final submission.",
    ],
    glossary: [
      {
        term: "مشروع ختامي (Capstone)",
        definition: {
          ar: "مشروع جامع يثبت مهارات كورس كاملة بنظام واحد.",
          en: "A culminating project proving a whole course's skills in one system.",
        },
      },
      {
        term: "روبرك (Rubric)",
        definition: {
          ar: "سلّم تقييم موزون بمحاور وأدلة وخصومات معلنة.",
          en: "A weighted grading scale with axes, evidence, and declared deductions.",
        },
      },
      {
        term: "شريحة عمودية (Vertical Slice)",
        definition: {
          ar: "مسار كامل صغير عبر كل طبقات نظام يثبت تكاملًا.",
          en: "A small complete path through all system layers proving integration.",
        },
      },
      {
        term: "حزمة أدلة (Evidence Bundle)",
        definition: {
          ar: "تقارير وبناء ووثائق يعيد مراجع فحصها بنفسه.",
          en: "Reports, build, and documents a reviewer re-checks personally.",
        },
      },
      {
        term: "تجميد ميزات (Feature Freeze)",
        definition: {
          ar: "إيقاف إضافات قبل إصدار وإصلاح عيوب فقط.",
          en: "Stopping additions before release, fixing defects only.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct LibraryView: View {\n    @State private var model = LibraryViewModel(service: BookService())\n    var body: some View {\n        NavigationStack {\n            Group {\n                switch model.state {\n                case .loading: ProgressView("جارٍ تحميل مكتبتك")\n                case .content(let books): List(books) { Text($0.title) }\n                case .empty: ContentUnavailableView("مكتبة فارغة", systemImage: "books.vertical")\n                case .failed(let message):\n                    VStack { Text(message); Button("إعادة") { Task { await model.load() } } }\n                }\n            }\n            .navigationTitle("مكتبتي")\n            .task { await model.load() }\n        }\n    }\n}',
    quiz: [
      {
        questionAr:
          "مشروع بعشر شاشات بلا دخول وشبكة وحفظ واختبار متكامل ينهار عند دمج متأخر. الخطة الأقوى؟",
        questionEn:
          "A ten-screen project without integrated sign-in, network, storage, and tests collapses at late integration. Strongest plan?",
        optionsAr: [
          "شاشات أكثر قبل دمج",
          "اختبار بعد تسليم",
          "حذف شبكة وحفظ",
          "شريحة عمودية كاملة أولًا ثم توسع فوق أساس مثبت",
        ],
        optionsEn: [
          "More screens before integration",
          "Testing after submission",
          "Removing network and storage",
          "A complete vertical slice first, then expansion on a proven foundation",
        ],
        answer: 3,
        explanationAr: "شريحة عبر كل طبقات تكشف تكاملًا وتوقيعًا ومراجعة مبكرًا.",
        explanationEn:
          "A slice through all layers exposes integration, signing, and review early.",
      },
      {
        questionAr:
          "محور اختبارات يدعى ممتازًا بلا تقرير أو أمر يعاد تشغيله من حزمة تسليم. نقاطه؟",
        questionEn:
          "A tests axis claimed excellent with no report or re-runnable command in the submission bundle. Its points?",
        optionsAr: [
          "لا نقاط محور بلا دليل قابل إعادة فحص مهما أقنع عرض",
          "نقاط كاملة بانطباع",
          "نصف نقاط بوعد",
          "نقاط إضافية لثقة",
        ],
        optionsEn: [
          "No axis points without re-checkable evidence however convincing the presentation",
          "Full points by impression",
          "Half points by promise",
          "Extra points for confidence",
        ],
        answer: 0,
        explanationAr: "روبرك أدلة لا ادعاءات؛ دليل غائب محور صفر مؤقت.",
        explanationEn:
          "The rubric grades evidence, not claims; absent evidence means a temporarily zero axis.",
      },
      {
        questionAr:
          "مفتاح خادم في كود مشروع ختامي لتسهيل عرض. خصم روبرك وحكم أمني؟",
        questionEn:
          "A server key in capstone code to ease the demo. Rubric deduction and security judgment?",
        optionsAr: [
          "خصم بسيط لنية حسنة",
          "خصم محور أمن كامل وتدوير فوري؛ أسرار خادم لا تصل تطبيقًا",
          "لا خصم في مشروع تعليمي",
          "إخفاء اسم مفتاح يكفي",
        ],
        optionsEn: [
          "Small deduction for good intent",
          "Full security-axis deduction and immediate rotation; server secrets never reach the app",
          "No deduction in an educational project",
          "Hiding the key name suffices",
        ],
        answer: 1,
        explanationAr: "حزمة موزعة ليست خزنة سر ولو كان مشروعًا تعليميًا.",
        explanationEn:
          "A distributed bundle is not a secret vault even for an educational project.",
      },
      {
        questionAr:
          "ليلة تسليم تضيف ميزة بحث جديدة بلا اختبار فتكسر بناء مختبرًا. القاعدة؟",
        questionEn:
          "Submission night adds a new search feature untested, breaking a tested build. The rule?",
        optionsAr: [
          "ميزة أخيرة ترفع درجة دائمًا",
          "اختبار بعد تسليم يكفي",
          "تجميد ميزات قبل إصدار وإصلاح عيوب مختبرة فقط",
          "حذف اختبارات سابقة",
        ],
        optionsEn: [
          "A last feature always raises the grade",
          "Testing after submission suffices",
          "Feature freeze before release, tested defect fixes only",
          "Deleting previous tests",
        ],
        answer: 2,
        explanationAr:
          "بناء مختبر مثبت أثمن من ميزة أخيرة غير مختبرة ليلة إصدار.",
        explanationEn:
          "A proven tested build is worth more than an untested last feature on release night.",
      },
    ],
  },
];
