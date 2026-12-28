import type { CourseLesson } from "@/data/course-types";

export const cppUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "cpp-build-cmake-packages",
    titleAr:
      "البناء والحزم في `C++`: أهداف `CMake` والمكتبات و`find_package` و`vcpkg` و`Conan` والساكن مقابل المشترك واستقرار `ABI` والتكامل المستمر",
    titleEn:
      "Build and packages in C++: CMake targets, libraries, find_package, vcpkg and Conan, static versus shared, ABI stability, and CI",
    summaryAr:
      "برنامج `C++` حقيقي لا يبنى بأمر مترجم واحد طويل؛ يبنى بنظام يعلن أهدافًا واعتماديات ويعيد البناء نفسه على جهاز كل مطور وخادم تكامل. نبني الدرس على `CMake` الحديث القائم على الأهداف: مكتبة تحمل متطلباتها معها — مسارات تضمين ومعايير لغة وأعلامًا واعتماديات — فيرثها من يرتبط بها دون نسخ إعدادات هشة في كل مكان، ونتجنب أسلوب المتغيرات العامة القديم الذي يلوث كل هدف. ثم استهلاك مكتبات خارجية بـ`find_package` ومديري حزم مثل `vcpkg` و`Conan` بمفاهيمهما: إصدارات مثبتة وبيان اعتماديات قابل لإعادة الإنتاج لا تثبيت يدوي غامض على جهاز واحد. ونقارن الربط الساكن والمشترك بثمنيهما في الحجم والنشر والتحديث، ونشرح استقرار واجهة التطبيق والواجهة الثنائية `API` و`ABI` ولماذا كسرهما قرار إصدار كبير. ونختم بتكامل مستمر يبني ويختبر بمصفوفة مترجمات وأنظمة ومعقّمات صارمة تفشل عند أي كسر بناء أو اختبار أو توافق.",
    summaryEn:
      "A real C++ program is not built by one long compiler command; it is built by a system declaring targets and dependencies and reproducing the same build on every developer machine and integration server. We build the lesson on modern target-based CMake: a library carries its requirements with it—include paths, language standards, flags and dependencies—so whoever links it inherits them without copying fragile settings everywhere, avoiding the old global-variable style polluting every target. Then consuming external libraries with find_package and package managers like vcpkg and Conan in their concepts: pinned versions and a reproducible dependency manifest, not mysterious manual installation on one machine. We compare static and shared linking with their costs in size, deployment and updating, and explain API and ABI stability and why breaking them is a major-version decision. We close with continuous integration building and testing across a matrix of compilers, systems and sanitizers.",
    duration: "135 دقيقة",
    source: "https://cmake.org/cmake/help/latest/guide/tutorial/index.html",
    prerequisitesAr: [
      "فهم الترجمة والربط من الوحدات السابقة: وحدات ترجمة وملفات كائنات ومكتبات، لأن `CMake` ينظم هذه المراحل لا يخفيها سحرًا.",
      "درس الاختبار والمعقّمات السابق، لأن التكامل المستمر هنا يشغّل تلك الدفاعات آليًا عند كل تغيير.",
      "راحة مع الطرفية ومتغيرات البيئة وبناء خارج مجلد المصدر، فكل بناء مهني يفصل النواتج عن الشيفرة.",
    ],
    prerequisitesEn: [
      "Understanding of compilation and linking from earlier units: translation units, object files and libraries, because CMake organizes these stages, not hides them by magic.",
      "The previous testing and sanitizers lesson, because continuous integration here runs those defenses automatically at every change.",
      "Terminal comfort, environment variables and out-of-source builds, since every professional build separates outputs from code.",
    ],
    objectivesAr: [
      "تعريف أهداف `CMake` حديثة: مكتبة وتنفيذي واختبارات، بمتطلبات استخدام تنتقل عبر الربط لا متغيرات عامة.",
      "استهلاك مكتبة خارجية بـ`find_package` وهدف مستورد، وتثبيت اعتماديات ببيان `vcpkg` أو `Conan` قابل لإعادة الإنتاج.",
      "المقارنة العملية بين الربط الساكن والمشترك في الحجم والنشر والتحديث والأمن واختيار المناسب لمنتجك.",
      "شرح الفرق بين استقرار `API` و`ABI` وما يكسر كلًا منهما، وربطه بترقيم الإصدارات الدلالي.",
      "بناء تكامل مستمر بمصفوفة مترجمات وأنظمة وبناءات معقّمات، يفشل صارمًا عند كسر بناء أو اختبار.",
    ],
    objectivesEn: [
      "Define modern CMake targets: library, executable and tests, with usage requirements traveling through linking, not global variables.",
      "Consume an external library via find_package and an imported target, and pin dependencies with a reproducible vcpkg or Conan manifest.",
      "Compare static and shared linking practically in size, deployment, updating and security, choosing what fits your product.",
      "Explain the difference between API and ABI stability and what breaks each, tying it to semantic versioning.",
      "Build continuous integration with a matrix of compilers, systems and sanitizer builds, failing strictly on broken build or test.",
    ],
    explanationAr: [
      "`CMake` الحديث لغة أهداف لا لغة متغيرات: تعرّف مكتبة أو تنفيذيًا هدفًا، وتصف متطلباته بخصائص ملتصقة به — مجلدات تضمين عامة وخاصة، ومعيار لغة مطلوب، وأعلام تحذير، ومكتبات يرتبط بها — فيرث كل من يرتبط بالهدف متطلبات استخدامه تلقائيًا. الفرق بين `PUBLIC` و`PRIVATE` و`INTERFACE` هو قلب التصميم: ما يحتاجه مستخدمو مكتبتك في ترويساتها عام، وما يخص تنفيذها الداخلي خاص لا يتسرب، وما هو متطلب استخدام فقط دون تنفيذ واجهة. الأسلوب القديم بمتغيرات عامة ومسارات تضمين شاملة يلوث كل هدف بكل شيء، فيبني على جهازك وينهار عند زميلك، ويخفي اعتماديات حقيقية حتى تنفجر عند أول إعادة تنظيم. هدف نظيف الحدود هو وحدة بناء قابلة للفهم والاختبار وإعادة الاستخدام.",
      "استهلاك مكتبات خارجية يمر ببوابتين: اكتشافها بـ`find_package` الذي يبحث عن حزمة مثبّتة ويمنحك هدفًا مستوردًا باسم نطاقي مثل `fmt::fmt` ترتبط به فتنتقل متطلباته إليك، وجلبها وتثبيت إصدارها بمدير حزم. `vcpkg` و`Conan` أشهر مديرين في منظومة `C++`، وفكرتهما واحدة رغم اختلاف التفاصيل: بيان اعتماديات في مستودعك يعلن المكتبات وإصداراتها، فيبني كل مطور وخادم تكامل البيئة نفسها من الصفر، بدل تثبيت يدوي غامض على جهاز واحد يضيع معه. لا تضف تبعية بلا فحص ترخيص وصيانة وحجم وبدائل، وثبّت إصدارها وحدّثها بقرار مختبر لا بمفاجأة بناء صباحي. تبعية غير مثبتة الإصدار قنبلة إعادة إنتاج مؤجلة.",
      "الربط الساكن يدمج كود المكتبة داخل تنفيذيك: ملف واحد سهل النشر، وأداء ربط بلا بحث زمن تشغيل، لكن كل إصلاح أمني في مكتبة يستلزم إعادة بناء منتجك وإعادة توزيعه، وحجم التنفيذي يكبر. الربط المشترك يبقي المكتبة ملفًا منفصلًا يحمّل عند التشغيل: تحديث مكتبة واحدة يصلح منتجات كثيرة، وذاكرة مشتركة بين عمليات، لكن النشر يحتاج ضمان وجود الإصدار الصحيح على جهاز المستخدم، وصراعات إصدارات مكتبات مشتركة وجع تاريخي. لا يوجد اختيار صحيح مطلقًا: أداة سطر أوامر توزع لعامة المستخدمين تميل للساكن وبساطة النشر، ونظام تشغيل أو منصة إضافات تميل للمشترك وحدوده المستقرة. قرّر بمعايير منتجك ووثّق القرار، ولا ترثه مصادفة من إعداد افتراضي لم تنتبه له.",
      "استقرار الواجهات عقد مع مستخدمي مكتبتك على مستويين: `API` ما يراه المبرمج في الترويسات — أسماء وتواقيع ومعانٍ — وكسره يجبر مستخدميك على تعديل شيفرتهم؛ و`ABI` ما يراه الرابط وزمن التشغيل — تخطيط بنى وأحجام وأسماء رموز واتفاقيات نداء — وكسره يجبر إعادة ترجمة كل ما ارتبط بمكتبتك حتى لو لم تتغير شيفرته. إضافة حقل إلى بنية عامة أو دالة افتراضية إلى صنف قد تكسر `ABI` صامتًا بينما تبدو إضافة بريئة في `API`. لذلك مكتبات جادة تخفي التنفيذ خلف واجهات صغيرة مستقرة، وتعلن سياسة إصدارات: كسر `API` أو `ABI` يعني إصدارًا رئيسيًا جديدًا برقم يصرخ بذلك وفق الترقيم الدلالي. ويحرس التكامل المستمر كل هذا: مصفوفة مترجمات وأنظمة ومعايير لغة وبناءات معقّمات واختبارات، تفشل صارمة عند أي كسر، فلا يصل كسر بناء أو توافق إلى مستخدميك أول مرة.",
    ],
    explanationEn: [
      "Modern CMake is a language of targets, not variables: you define a library or executable as a target and describe its requirements as properties attached to it—public and private include directories, required language standard, warning flags, libraries it links—so everyone linking the target inherits its usage requirements automatically. The difference between PUBLIC, PRIVATE and INTERFACE is the heart of the design: what your library's users need in its headers is public, what concerns its internal implementation is private and does not leak, and what is a usage requirement only without implementation is interface. The old style of global variables and blanket include paths pollutes every target with everything, builds on your machine and collapses at your colleague's, and hides real dependencies until they explode at the first reorganization. A target with clean boundaries is a build unit understandable, testable and reusable.",
      "Consuming external libraries passes two gates: discovering them with find_package, which searches for an installed package and grants you an imported target with a namespaced name like fmt::fmt that you link so its requirements travel to you, and fetching and pinning their version with a package manager. vcpkg and Conan are the best-known managers in the C++ ecosystem, and their idea is one despite differing details: a dependency manifest in your repository declaring libraries and versions, so every developer and integration server builds the same environment from scratch, instead of mysterious manual installation on one machine lost with it. Add no dependency without checking license, maintenance, size and alternatives, pin its version, and update it by tested decision, not morning-build surprise. An unpinned dependency is a deferred reproducibility bomb.",
      "Static linking merges library code into your executable: one file easy to deploy, link performance with no runtime search, but every security fix in a library requires rebuilding and redistributing your product, and executable size grows. Shared linking keeps the library a separate file loaded at runtime: updating one library fixes many products, memory shared between processes, but deployment must guarantee the right version exists on the user's machine, and shared-library version conflicts are historical pain. No absolutely right choice exists: a command-line tool distributed to general users leans static and deployment simplicity, an operating system or plugin platform leans shared with its stable boundaries. Decide by your product's criteria and document the decision, rather than inheriting it by accident from a default you never noticed.",
      "Interface stability is a contract with your library's users on two levels: API is what the programmer sees in headers—names, signatures and meanings—and breaking it forces users to change their code; ABI is what the linker and runtime see—struct layouts, sizes, symbol names and calling conventions—and breaking it forces recompilation of everything linked to your library even if its code never changed. Adding a field to a public struct or a virtual function to a class may break ABI silently while looking like an innocent API addition. Therefore serious libraries hide implementation behind small stable interfaces and declare a versioning policy: breaking API or ABI means a new major version whose number screams that, per semantic versioning. Continuous integration guards all this: a matrix of compilers, systems, language standards, sanitizer builds and tests, failing strictly at any break, so no build or compatibility break reaches your users first.",
    ],
    sections: [
      {
        title: {
          ar: "أهداف تحمل متطلباتها: مكتبة وتنفيذي واختبارات بحدود نظيفة",
          en: "Targets carrying their requirements: library, executable and tests with clean boundaries",
        },
        paragraphs: {
          ar: [
            "قسّم مشروعك أهدافًا بحدود معنى: مكتبة جوهرية بلا واجهة مستخدم، وتنفيذي رقيق يرتبط بها ويعالج الإدخال، وهدف اختبارات يرتبط بالمكتبة نفسها فيختبر ما يشحنه المنتج فعلًا. كل هدف يعلن معيار لغته ومجلدات تضمينه وأعلام تحذيره، والعام منها ينتقل لمن يرتبط به والخاص يبقى داخله. بهذا يستحيل تقريبًا أن يبني هدف بمصادفة مسار تضمين لم يعلنه، ويصبح حذف اعتماد أو تبديلها تغيير سطر ربط واحد لا مطاردة متغيرات عامة. وابنِ دائمًا خارج مجلد المصدر في مجلد بناء منفصل يمسح ويعاد توليده بلا خوف، فمصدرك نظيف وبناؤك قابل لإعادة الإنتاج من الصفر عند أي شك.",
            "فعّل تحذيرات مترجم صارمة على أهدافك واعتبرها أخطاء في تكاملك المستمر، لأن تحذيرًا يتجاهله الجميع ضجيج يخفي تحذيرًا حقيقيًا قادمًا. وافصل أعلام البناء بحسب النوع: تصحيح برموز وبلا تحسين، وإنتاج بتحسينات، واختبار بمعقّمات، كلها مجلدات بناء متوازية من مصدر واحد لا تعديلات يدوية متنازعة. ووثّق أمر البناء والاختبار الكامل في ملف المشروع الرئيسي وجرّبه على بيئة نظيفة؛ بناء لا يستطيع مطور جديد إنتاجه باتباع وثائقك في ساعة عطل توثيق لا عطل مطور. هذه الانضباطات مملة الشكل وهي الفرق بين مشروع ينمو ومشروع يخاف فريقه لمس بنائه.",
          ],
          en: [
            "Divide your project into targets with meaning boundaries: a core library with no user interface, a thin executable linking it and handling input, and a test target linking the same library so it tests what the product actually ships. Each target declares its language standard, include directories and warning flags, the public ones traveling to whoever links it and the private staying inside. This makes it nearly impossible for a target to build by accident through an include path it never declared, and removing or swapping a dependency becomes one link-line change, not a global-variable hunt. Always build out of source in a separate build directory deletable and regenerable without fear, so your source stays clean and your build reproducible from scratch at any doubt.",
            "Enable strict compiler warnings on your targets and treat them as errors in continuous integration, because a warning everyone ignores is noise hiding a coming real warning. Separate build flags by type: debug with symbols and no optimization, production with optimizations, test with sanitizers, all parallel build directories from one source, not conflicting manual edits. Document the complete build and test command in the project README and try it on a clean environment; a build a new developer cannot reproduce following your documents within an hour is a documentation fault, not a developer fault. These disciplines look boring and are the difference between a project that grows and one whose team fears touching its build.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `// CMakeLists.txt shape (shown as comments beside the C++ it
// builds; this lesson adds no build files to the repository):
//
// cmake_minimum_required(VERSION 3.24)
// project(sanad_core CXX)
//
// add_library(core src/stats.cpp)
// target_include_directories(core PUBLIC include)
// target_compile_features(core PUBLIC cxx_std_20)
// target_compile_options(core PRIVATE -Wall -Wextra)
//
// add_executable(app src/main.cpp)
// target_link_libraries(app PRIVATE core)
//
// enable_testing()
// add_executable(core_tests tests/stats_tests.cpp)
// target_link_libraries(core_tests PRIVATE core)
// add_test(NAME core_tests COMMAND core_tests)
//
// PUBLIC requirements travel to whoever links core; PRIVATE
// stay inside. No global include paths, no global flags.

#include <cstddef>
#include <vector>

// include/core/stats.hpp -- the library's public interface.
double average(const std::vector<double>& values);

// src/stats.cpp -- private implementation, hidden from users.
double average(const std::vector<double>& values) {
    double sum = 0;
    for (double v : values) sum += v;
    return values.empty() ? 0.0
                          : sum / static_cast<double>(values.size());
}`,
          explanation: {
            ar: "أهداف بحدود: مكتبة تحمل متطلباتها العامة لمن يرتبط بها، وتنفيذي واختبارات يرثانها بسطر ربط، بلا متغيرات عامة ملوثة.",
            en: "Bounded targets: a library carrying its public requirements to whoever links it, executable and tests inheriting them by one link line, with no polluting global variables.",
          },
          expectedOutput:
            "A clean out-of-source build produces library, executable and tests; deleting the build directory and reconfiguring reproduces all three.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عام وخاص قرار تصميم لا زخرفة",
            en: "Note: public and private is a design decision, not decoration",
          },
          body: {
            ar: "ما تعلنه `PUBLIC` يفرض على كل مستخدمي مكتبتك مسارات وأعلامًا واعتماديات. اجعل العام أدنى ما تحتاجه ترويساتك، والباقي خاصًا، فتحمي مستخدميك من تفاصيل تنفيذك.",
            en: "What you declare PUBLIC imposes paths, flags and dependencies on all your library's users. Make public the minimum your headers need and the rest private, protecting users from your implementation details.",
          },
        },
      },
      {
        title: {
          ar: "اعتماديات مثبتة: `find_package` ومديرو حزم وإعادة إنتاج",
          en: "Pinned dependencies: find_package, package managers and reproducibility",
        },
        paragraphs: {
          ar: [
            "حين تحتاج مكتبة خارجية، ابحث عنها بـ`find_package` وارتبط بهدفها المستورد ذي النطاق، فتنتقل مساراتها وأعلامها واعتمادياتها إليك بلا تخمين يدوي. واجلبها بمدير حزم ببيان في مستودعك: `vcpkg` بملف بيان يعلن الاعتماديات، أو `Conan` بملف وصفة وملف تثبيت، وكلاهما يثبّت إصدارات محددة تبني البيئة نفسها لكل مطور وخادم. الفرق بينهما تفاصيل منظومة وتكامل، لا مبدأ؛ اختر واحدًا يناسب فريقك والتزم به، فخلط مديرين في مشروع واحد وصفة فوضى إصدارات. وقبل أي تبعية اسأل أسئلة الاعتماد الإنتاجي: ترخيص يناسب توزيعك؟ صيانة نشطة وإصدارات أمنية؟ حجم واعتماديات فرعية؟ بديل في المكتبة القياسية يكفي؟ تبعية تدخل مشروعك بسهولة وتخرج بصعوبة بالغة.",
            "وثبّت إصدارات اعتمادياتك وحدّثها بقرارات صغيرة مختبرة في طلبات تغيير منفصلة، فيظهر كسر توافق مكتبة جديدة وحده واضحًا لا مختلطًا بعمل آخر. واحتفظ بملف قفل أو بيان دقيق في المستودع حتى يبني تكاملك المستمر ما بنيته أنت بالضبط، لا أحدث ما نشرته المكتبة صباح اليوم. وافحص الاعتماديات الفرعية التي تجرها مكتبة واحدة؛ شجرة اعتماديات ضخمة سطح هجوم وصيانة لم تختره بوعي. وفي بيئات مقيدة الشبكة، جهّز مرآة أو مخزن حزم داخليًا بدل اعتماد بناء إنتاج على إنترنت عام متقلب. إعادة الإنتاج ليست شعارًا: بناء اليوم وبناء بعد سنة من المصدر نفسه يجب أن يعطيا منتجًا مكافئًا.",
          ],
          en: [
            "When you need an external library, find it with find_package and link its namespaced imported target, so its paths, flags and dependencies travel to you without manual guessing. Fetch it with a package manager via a manifest in your repository: vcpkg with a manifest file declaring dependencies, or Conan with a recipe and lock file, both pinning specific versions building the same environment for every developer and server. The difference between them is ecosystem and integration detail, not principle; choose one fitting your team and commit to it, because mixing two managers in one project is a version-chaos recipe. Before any dependency ask production-dependency questions: a license fitting your distribution? Active maintenance and security releases? Size and transitive dependencies? A standard-library alternative that suffices? A dependency enters your project easily and leaves with extreme difficulty.",
            "Pin your dependency versions and update them in small tested decisions in separate change requests, so a new library's compatibility break appears alone and clear, not mixed with other work. Keep a lock file or precise manifest in the repository so your continuous integration builds exactly what you built, not the newest the library published this morning. Inspect transitive dependencies one library drags in; a huge dependency tree is attack and maintenance surface you never consciously chose. In network-restricted environments, prepare an internal package mirror or store instead of depending production builds on fickle public internet. Reproducibility is not a slogan: today's build and a build a year later from the same source must give an equivalent product.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `// Consuming an external library, CMake shape in comments:
//
// find_package(fmt CONFIG REQUIRED)
// target_link_libraries(app PRIVATE fmt::fmt)
//
// vcpkg manifest (vcpkg.json) declares pinned dependencies:
//   { "dependencies": ["fmt", "catch2"] }
// Conan recipe declares requires with exact versions and a
// lock file. Either way: manifest in the repo, same versions
// for every developer and CI server, updates by tested PRs.

#include <string>

// The C++ side stays clean: include the library header and
// use its API. Include paths, flags and transitive links
// arrive through the imported target, never hand-copied.
// #include <fmt/format.h>

std::string greeting(const std::string& name, int count) {
    // With fmt linked: return fmt::format("hello {} x{}", name, count);
    return "hello " + name + " x" + std::to_string(count);
}

// Dependency checklist before adding any library:
// license fits distribution? actively maintained?
// security releases? size and transitive tree acceptable?
// standard library alternative truly insufficient?
// version pinned in a manifest the whole team shares?`,
          explanation: {
            ar: "هدف مستورد ذو نطاق ينقل متطلبات المكتبة، وبيان مدير حزم يثبّت إصداراتها لكل الفريق والتكامل؛ لا تثبيت يدوي غامض على جهاز واحد.",
            en: "A namespaced imported target carries the library's requirements, and a package-manager manifest pins its versions for the whole team and CI; no mysterious manual install on one machine.",
          },
          expectedOutput:
            "A fresh clone plus documented configure command fetches pinned dependencies and builds identically on developer machine and CI.",
        },
        table: {
          title: {
            ar: "جدول قرار: ساكن أم مشترك، وتبعية أم مكتبة قياسية؟",
            en: "Decision table: static or shared, dependency or standard library?",
          },
          headers: {
            ar: ["القرار", "يميل إلى", "لماذا", "الثمن"],
            en: ["Decision", "Leans toward", "Why", "The price"],
          },
          rows: [
            {
              cellsAr: [
                "أداة توزع لعامة المستخدمين",
                "ربط ساكن",
                "ملف واحد بلا بحث مكتبات عند التشغيل",
                "إصلاح أمني يستلزم إعادة بناء وتوزيع",
              ],
              cellsEn: [
                "Tool distributed to general users",
                "Static linking",
                "One file, no runtime library search",
                "Security fix requires rebuild and redistribution",
              ],
            },
            {
              cellsAr: [
                "منصة إضافات أو نظام بمكتبات مشتركة",
                "ربط مشترك بواجهة مستقرة",
                "تحديث مكتبة يصلح منتجات كثيرة",
                "ضمان إصدار صحيح على جهاز المستخدم",
              ],
              cellsEn: [
                "Plugin platform or shared-library system",
                "Shared linking, stable interface",
                "One library update fixes many products",
                "Guaranteeing the right version on user machines",
              ],
            },
            {
              cellsAr: [
                "حاجة تغطيها المكتبة القياسية",
                "لا تبعية جديدة",
                "صفر ترخيص وصيانة وسطح هجوم إضافي",
                "قد تكون أبطأ أو أقل راحة من مكتبة متخصصة",
              ],
              cellsEn: [
                "Need covered by the standard library",
                "No new dependency",
                "Zero extra license, maintenance, attack surface",
                "May be slower or less convenient than a specialist library",
              ],
            },
            {
              cellsAr: [
                "صيغة معقدة كتحليل `JSON` إنتاجي",
                "مكتبة ناضجة مثبتة الإصدار",
                "تحليل مختبر بدل محلل يدوي مثقوب",
                "اعتماد ترخيص وصيانة وتحديثات دورية",
              ],
              cellsEn: [
                "Complex format like production JSON parsing",
                "Mature version-pinned library",
                "Tested parsing instead of a hole-ridden hand parser",
                "License, maintenance and periodic update burden",
              ],
            },
            {
              cellsAr: [
                "مكتبة داخلية بين منتجات فريقك",
                "هدف `CMake` بواجهة صغيرة مستقرة",
                "حدود واضحة واختبارات وإصدارات معلنة",
                "انضباط `API` و`ABI` عند كل تغيير",
              ],
              cellsEn: [
                "Internal library between your team's products",
                "CMake target, small stable interface",
                "Clear boundaries, tests and declared versions",
                "API and ABI discipline at every change",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تبعية غير مثبتة قنبلة إعادة إنتاج",
            en: "Warning: an unpinned dependency is a reproducibility bomb",
          },
          body: {
            ar: "بناء يجلب أحدث إصدار كل مرة سيكسر صباحًا بلا تغيير منك، ويستحيل معه إعادة إنتاج منتج قديم. ثبّت الإصدارات ببيان وحدّثها بقرارات صغيرة مختبرة منفصلة.",
            en: "A build fetching the newest version every time will break one morning with no change from you, and reproducing an old product becomes impossible. Pin versions in a manifest and update them in small separate tested decisions.",
          },
        },
      },
      {
        title: {
          ar: "استقرار `API` و`ABI` وتكامل مستمر يحرس البناء",
          en: "API and ABI stability and CI guarding the build",
        },
        paragraphs: {
          ar: [
            "عامل واجهة مكتبتك العامة عقدًا منشورًا: كل اسم وتوقيع ومعنى في ترويساتك التزام، وكل تخطيط بنية عامة وحجمها ودوالها الافتراضية التزام ثنائي أعمق. قبل أي تغيير في واجهة عامة اسأل سؤالين منفصلين: هل تنكسر شيفرة مستخدميّ عند إعادة ترجمتها (`API`)؟ وهل تنكسر ثنائياتهم المبنية سلفًا دون إعادة ترجمة (`ABI`)؟ إجابة نعم لأي منهما قرار إصدار رئيسي معلن وملاحظات ترحيل، لا تعديل صامت في إصدار فرعي. وقلّل سطح العقد أصلًا: واجهات صغيرة، وتنفيذ مخفي خلف مؤشر تنفيذ أو دوال حرة، وأنواع قياسية مستقرة في الحدود، فكل ما لا تعرضه لا تلتزم به. مكتبة واجهتها صغيرة تتطور بحرية داخلها؛ مكتبة تعرض كل شيء تتجمد أو تكسر مستخدميها.",
            "والتكامل المستمر حارس هذا كله آليًا: عند كل طلب تغيير، بناء بمصفوفة مترجمات رئيسية وأنظمة تشغيل تدعمها فعلًا، واختبارات وحدة، وبناء معقّمات، وفحص تنسيق وتحليل ساكن، وبناء وثائق إن وجدت. اجعل الفشل صارمًا مانعًا للدمج، وسرعة المصفوفة معقولة حتى لا يتعلم الفريق تجاهلها أو تجاوزها؛ مصفوفة عملاقة بطيئة تصبح عدوة، ومصفوفة صغيرة سريعة تغطي مخاطرك الحقيقية حليفة. ووثّق ما تدعمه صراحة: مترجمات وإصدارات لغة وأنظمة، فدعم غير معلن افتراضات مستخدمين تنكسر بصمت. بناء أخضر في التكامل شهادة أن مصدرك واعتمادياتك المثبتة وواجهاتك ما زالت عقدًا يعمل، لا مجرد شيفرة تجمعت على جهاز كاتبها.",
          ],
          en: [
            "Treat your library's public interface as a published contract: every name, signature and meaning in your headers is a commitment, and every public struct layout, size and virtual functions a deeper binary commitment. Before any public-interface change ask two separate questions: does my users' code break when recompiled (API)? Do their already-built binaries break without recompilation (ABI)? A yes to either is a declared major-version decision with migration notes, not a silent tweak in a minor release. Shrink the contract surface in the first place: small interfaces, implementation hidden behind an implementation pointer or free functions, stable standard types at boundaries, because whatever you do not expose you do not commit to. A library with a small interface evolves freely inside; a library exposing everything freezes or breaks its users.",
            "Continuous integration guards all this automatically: at every change request, builds across a matrix of main compilers and operating systems you truly support, unit tests, a sanitizer build, format and static-analysis checks, and documentation build if present. Make failure strict and merge-blocking, and matrix speed reasonable so the team does not learn to ignore or bypass it; a giant slow matrix becomes an enemy, a small fast matrix covering your real risks an ally. Document what you support explicitly: compilers, language versions and systems, because undeclared support is user assumptions breaking silently. A green CI build certifies that your source, pinned dependencies and interfaces remain a working contract, not merely code that compiled on its author's machine.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <memory>
#include <string>

// Small stable public interface: implementation hidden behind
// an opaque pointer, so internal changes break neither API
// (user code) nor ABI (user binaries) casually.
class Report {
public:
    Report();
    ~Report();
    Report(const Report&) = delete;
    Report& operator=(const Report&) = delete;
    Report(Report&&) noexcept;
    Report& operator=(Report&&) noexcept;

    void addLine(std::string line);        // stable signature
    std::string render() const;            // stable meaning
private:
    struct Impl;                           // hidden layout:
    std::unique_ptr<Impl> impl_;           // size never changes
};

// CI matrix shape (documented, merge-blocking, reasonably fast):
//   compilers: GCC, Clang, MSVC (versions you truly support)
//   systems:   Linux, Windows, macOS as your users require
//   builds:    release, debug+tests, ASan+UBSan test build
//   checks:    format, static analysis, warnings as errors
// Breaking API or ABI = major version + migration notes,
// never a silent minor-release surprise for your users.`,
          explanation: {
            ar: "واجهة صغيرة بتنفيذ مخفي تحمي `API` و`ABI` من تغيرات داخلية، وتكامل مستمر بمصفوفة معقولة يحرس البناء والتوافق آليًا.",
            en: "A small interface with hidden implementation protects API and ABI from internal changes, and CI with a reasonable matrix guards build and compatibility automatically.",
          },
          expectedOutput:
            "Internal Impl changes require no user code or binary changes; CI matrix stays green across supported compilers and sanitizer builds.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صغّر سطح العقد تتسع حريتك",
            en: "Tip: shrink the contract surface, widen your freedom",
          },
          body: {
            ar: "كل ترويسة عامة وحقل مكشوف التزام مستقبلي. واجهة صغيرة بتنفيذ مخفي تتيح إعادة بناء الداخل كله دون كسر مستخدم، وهي أرخص سياسة استقرار تشتريها مبكرًا.",
            en: "Every public header and exposed field is a future commitment. A small interface with hidden implementation lets you rebuild the whole inside without breaking a user, the cheapest stability policy bought early.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متغيرات `CMake` عامة تلوث كل هدف",
          en: "Global CMake variables polluting every target",
        },
        body: {
          ar: "مسارات تضمين وأعلام شاملة تخفي اعتماديات حقيقية وتبني بالمصادفة. أهداف تحمل متطلباتها بعام وخاص واضحين حدود قابلة للفهم وإعادة الاستخدام.",
          en: "Blanket include paths and flags hide real dependencies and build by accident. Targets carrying their requirements with clear public and private are understandable reusable boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كسر `ABI` بتعديل يبدو إضافة بريئة",
          en: "Breaking ABI with a change looking like an innocent addition",
        },
        body: {
          ar: "حقل جديد في بنية عامة أو دالة افتراضية جديدة يغير تخطيطًا ثنائيًا فيكسر ثنائيات مبنية سلفًا. اسأل سؤالي `API` و`ABI` قبل كل تغيير واجهة عامة.",
          en: "A new field in a public struct or a new virtual function changes binary layout, breaking already-built binaries. Ask both API and ABI questions before every public-interface change.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مصفوفة تكامل عملاقة بطيئة يتجاوزها الفريق",
          en: "A giant slow CI matrix the team bypasses",
        },
        body: {
          ar: "تكامل يستغرق ساعة يعلم الفريق الدمج دون انتظاره فيفقد قيمته حارسًا. مصفوفة صغيرة سريعة تغطي مخاطرك الحقيقية وتمنع الدمج عند الفشل أفضل دائمًا.",
          en: "Integration taking an hour teaches the team to merge without waiting, losing its guardian value. A small fast matrix covering your real risks and blocking merge on failure is always better.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مشروع `CMake` بأهداف نظيفة وتكامل",
          en: "Exercise 1: a CMake project with clean targets and CI",
        },
        prompt: {
          ar: "ابنِ مشروعًا صغيرًا في مجلدك الخاص: مكتبة جوهرية وتنفيذي واختبارات بأهداف حديثة ومتطلبات عامة وخاصة، وبناء خارج المصدر، ووصفة تكامل مستمر بمترجمين وبناء معقّمات.",
          en: "Build a small project in your own folder: core library, executable and tests with modern targets and public/private requirements, out-of-source build, and a CI recipe with two compilers and a sanitizer build.",
        },
        requirements: {
          ar: [
            "لا متغيرات عامة للمسارات أو الأعلام؛ كل متطلب ملتصق بهدفه بعام أو خاص مبرر.",
            "بناء نظيف من الصفر بأمر موثق واحد، واختبارات تعمل عبر `ctest` أو ما يعادله.",
            "وصفة تكامل تمنع الدمج عند فشل بناء أو اختبار أو معقّم، بمصفوفة سريعة معقولة.",
          ],
          en: [
            "No global variables for paths or flags; every requirement attached to its target with justified public or private.",
            "Clean build from scratch with one documented command, and tests running via ctest or equivalent.",
            "A CI recipe blocking merge on build, test or sanitizer failure, with a reasonably fast matrix.",
          ],
        },
        hint: {
          ar: "ابدأ بمكتبة واحدة ودالة واحدة واختبار واحد، وأثبت البناء النظيف، ثم وسّع؛ هيكل بناء صحيح صغير خير من هيكل ضخم لم يبنَ من الصفر قط.",
          en: "Start with one library, one function and one test, prove the clean build, then expand; a small correct build structure beats a huge one never built from scratch.",
        },
        solution: {
          language: "cpp",
          code: `// Project shape (your own folder, not this repository):
//   CMakeLists.txt        targets: core, app, core_tests
//   include/core/*.hpp    public interface only
//   src/*.cpp             private implementation
//   tests/*.cpp           tests linking core like users do
//   .github/workflows/ci.yml   matrix: gcc + clang,
//                              release + ASan/UBSan test build
//
// Documented commands:
//   cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
//   cmake --build build
//   ctest --test-dir build --output-on-failure
//
// Rules enforced: no global include paths or flags, PUBLIC
// only what headers need, warnings as errors in CI, merge
// blocked on any red job, build directory deletable anytime.`,
          explanation: {
            ar: "هيكل أهداف نظيف وبناء قابل لإعادة الإنتاج وتكامل حارس؛ هذا هو الحد الأدنى المهني لأي مشروع `C++` يتجاوز ملفًا واحدًا.",
            en: "Clean target structure, reproducible build and guarding CI; that is the professional minimum for any C++ project beyond one file.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرار تبعية وربط موثق",
          en: "Exercise 2: a documented dependency and linking decision",
        },
        prompt: {
          ar: "اختر حاجة حقيقية — تحليل `JSON` أو تنسيق نص أو اختبارات — وقارن مكتبتين مرشحتين والمكتبة القياسية بمعايير ترخيص وصيانة وحجم واعتماديات فرعية، وقرّر ربطًا ساكنًا أو مشتركًا لمنتجك بوثيقة قرار قصيرة.",
          en: "Choose a real need—JSON parsing, text formatting or testing—compare two candidate libraries and the standard library by license, maintenance, size and transitive dependencies, and decide static or shared linking for your product in a short decision document.",
        },
        requirements: {
          ar: [
            "جدول مقارنة بمعايير معلنة وأدلة: ترخيص وإصدار أخير ونشاط صيانة وحجم شجرة اعتماديات.",
            "قرار ربط مبرر بنوع منتجك وتوزيعه وتحديثاته الأمنية، لا بتفضيل عام مجرد.",
            "خطة تثبيت إصدار وتحديث مختبر وخروج من التبعية إن ماتت صيانتها يومًا.",
          ],
          en: [
            "A comparison table with declared criteria and evidence: license, latest release, maintenance activity and dependency tree size.",
            "A linking decision justified by your product type, distribution and security updates, not abstract general preference.",
            "A version-pinning, tested-update and exit plan if the dependency's maintenance ever dies.",
          ],
        },
        hint: {
          ar: "اسأل أولًا هل تكفي المكتبة القياسية بصدق؛ أرخص تبعية هي التي لم تدخل مشروعك، وثاني أرخصها مثبتة الإصدار خلف واجهة صغيرة من عندك.",
          en: "Ask first whether the standard library honestly suffices; the cheapest dependency is the one never entering your project, the second cheapest is version-pinned behind a small interface of yours.",
        },
        solution: {
          language: "cpp",
          code: `// Decision document shape (one page, kept in the repo):
// Need: JSON configuration parsing in production.
// Candidates: Library A (mature, MIT, active, header-only),
//             Library B (fast, smaller community),
//             Standard library (no JSON: insufficient).
// Criteria: license, maintenance, security releases,
//           transitive size, API fit behind our interface.
// Decision: Library A, version pinned in vcpkg manifest,
//           wrapped behind our own config interface so exit
//           costs one file, updated by quarterly tested PRs.
// Linking: static, because we ship one CLI binary to
//           general users; security fixes ship with our
//           releases, which are frequent and auto-updated.
// Revisit when: maintenance stalls or distribution changes.`,
          explanation: {
            ar: "قرار تبعية وربط بمعايير وأدلة وخطة خروج وتحديث، لا اختيار بالشهرة؛ وثيقة قصيرة تحمي المشروع سنوات من تبعية دخلت بمصادفة.",
            en: "A dependency and linking decision with criteria, evidence, exit and update plans, not choice by fame; a short document protecting the project for years from a dependency that entered by accident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`CMake` الحديث أهداف تحمل متطلباتها بعام وخاص واضحين، لا متغيرات عامة تلوث كل شيء وتبني بالمصادفة.",
      "`find_package` وهدف مستورد لاستهلاك مكتبة، وبيان `vcpkg` أو `Conan` مثبت الإصدارات لإعادة إنتاج بيئة الفريق والتكامل.",
      "الساكن بساطة نشر بثمن إعادة بناء عند إصلاح، والمشترك تحديث مركزي بثمن ضمان إصدار على جهاز المستخدم؛ قرّر بمنتجك ووثّق.",
      "كسر `API` يجبر تعديل شيفرة، وكسر `ABI` يجبر إعادة ترجمة ثنائيات؛ كلاهما إصدار رئيسي معلن لا مفاجأة فرعية.",
      "تكامل مستمر سريع صارم بمصفوفة مترجمات ومعقّمات واختبارات يحرس البناء والتوافق قبل وصول كسر لمستخدميك.",
    ],
    takeawaysEn: [
      "Modern CMake is targets carrying requirements with clear public and private, not global variables polluting everything and building by accident.",
      "find_package and an imported target to consume a library, and a version-pinned vcpkg or Conan manifest reproducing team and CI environments.",
      "Static is deployment simplicity at rebuild-on-fix price, shared is central updating at guarantee-the-version price; decide by your product and document.",
      "Breaking API forces code changes, breaking ABI forces binary recompilation; both are a declared major version, not a minor surprise.",
      "Fast strict CI with a compiler, sanitizer and test matrix guards build and compatibility before a break reaches your users.",
    ],
    glossary: [
      {
        term: "Target",
        definition: {
          ar: "هدف بناء: مكتبة أو تنفيذي أو اختبارات بمتطلبات ملتصقة به تنتقل لمن يرتبط به، وحدة `CMake` الحديث الأساسية.",
          en: "Target: a library, executable or tests with requirements attached traveling to whoever links it, modern CMake's basic unit.",
        },
      },
      {
        term: "Imported Target",
        definition: {
          ar: "هدف مستورد: تمثيل مكتبة خارجية اكتشفها `find_package` بهدف ذي نطاق ترتبط به فتنتقل متطلباته إليك.",
          en: "Imported target: representation of an external library discovered by find_package as a namespaced target you link so its requirements travel to you.",
        },
      },
      {
        term: "Static / Shared Linking",
        definition: {
          ar: "ربط ساكن يدمج كود المكتبة في التنفيذي، ومشترك يبقيها ملفًا يحمّل عند التشغيل؛ لكل منهما ثمن نشر وتحديث.",
          en: "Static linking merges library code into the executable; shared keeps it a file loaded at runtime; each has deployment and update prices.",
        },
      },
      {
        term: "API / ABI",
        definition: {
          ar: "واجهة برمجة يراها المبرمج في الترويسات، وواجهة ثنائية يراها الرابط في التخطيط والرموز؛ كسر أي منهما قرار إصدار رئيسي.",
          en: "API is what the programmer sees in headers; ABI is what the linker sees in layout and symbols; breaking either is a major-version decision.",
        },
      },
      {
        term: "Manifest",
        definition: {
          ar: "بيان اعتماديات: ملف في المستودع يعلن مكتبات المشروع وإصداراتها المثبتة فيبني الجميع البيئة نفسها من الصفر.",
          en: "Manifest: a repository file declaring the project's libraries and pinned versions so everyone builds the same environment from scratch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-build-cmake-packages-demo.js
// Simulates dependency resolution with pinned versions versus
// floating latest, and static vs shared deployment trade-offs.

function resolve(manifest, registry, pinned) {
  const resolved = {};
  for (const name of Object.keys(manifest)) {
    resolved[name] = pinned ? manifest[name] : registry[name];
  }
  return resolved;
}

const manifest = { fmt: "10.2.1", catch2: "3.5.2" };
const registryToday = { fmt: "10.2.1", catch2: "3.5.2" };
const registryTomorrow = { fmt: "11.0.0", catch2: "3.6.0" };

console.log("pinned today:   ", resolve(manifest, registryToday, true));
console.log("pinned tomorrow:", resolve(manifest, registryTomorrow, true));
console.log("floating tomorrow:", resolve(manifest, registryTomorrow, false));
console.log("Floating builds break with no change from you;");
console.log("pinned builds reproduce until a tested update PR.");

// Deployment trade-off sketch for one CLI tool.
const products = 3;
const librarySizeMB = 2;
console.log("static: each binary grows ~" + librarySizeMB +
  "MB, one file to ship, security fix = rebuild all " + products);
console.log("shared: one library file updates all " + products +
  " products, but every user machine needs the right version");
console.log("Decide by product and distribution, document it,");
console.log("and guard API/ABI breaks as major-version events.");`,
    quiz: [
      {
        questionAr:
          "مشروع يبني على جهاز كاتبه وينهار عند زميله لأن مسارات تضمين عامة أخفت اعتماديات حقيقية. ما الإصلاح البنيوي؟",
        questionEn:
          "A project builds on its author's machine and collapses at a colleague's because global include paths hid real dependencies. What is the structural fix?",
        optionsAr: [
          "نسخ إعدادات جهاز الكاتب إلى كل الأجهزة يدويًا",
          "أهداف `CMake` تحمل متطلباتها بعام وخاص، فيرث الرابط متطلبات استخدامه صراحة ولا يبني هدف بالمصادفة",
          "إضافة مسارات شاملة أكثر حتى يبني في كل مكان",
          "تجميد المشروع على جهاز واحد للأبد",
        ],
        optionsEn: [
          "Manually copying the author's machine settings to every machine",
          "CMake targets carrying their requirements with public and private, so linkers inherit usage requirements explicitly and no target builds by accident",
          "Adding more blanket paths until it builds everywhere",
          "Freezing the project on one machine forever",
        ],
        answer: 1,
        explanationAr:
          "المتغيرات العامة تخفي الاعتماديات حتى تنفجر عند أول بيئة مختلفة. الأهداف بحدود معلنة تجعل كل اعتماد صريحًا قابلًا لإعادة الإنتاج.",
        explanationEn:
          "Global variables hide dependencies until they explode at the first different environment. Targets with declared boundaries make every dependency explicit and reproducible.",
      },
      {
        questionAr:
          "بناء التكامل المستمر انكسر صباحًا دون أي تغيير في مستودعكم، لأن مكتبة خارجية نشرت إصدارًا كاسرًا. ما القاعدة المنتهكة؟",
        questionEn:
          "CI broke one morning with no change in your repository, because an external library published a breaking release. What rule was violated?",
        optionsAr: [
          "المكتبات الخارجية يجب ألا تنشر إصدارات أبدًا",
          "التكامل المستمر يجب أن يعمل أسبوعيًا فقط",
          "اعتماديات غير مثبتة الإصدار ببيان؛ ثبّت وحدّث بقرارات صغيرة مختبرة منفصلة",
          "المشروع يجب أن يكتب كل مكتباته بنفسه",
        ],
        optionsEn: [
          "External libraries must never publish releases",
          "CI should run only weekly",
          "Dependencies unpinned by manifest; pin them and update in small separate tested decisions",
          "The project must write all its libraries itself",
        ],
        answer: 2,
        explanationAr:
          "بناء يجلب الأحدث كل مرة يرهن استقراره لقرارات غرباء. التثبيت ببيان يجعل التحديث قرارك المختبر لا مفاجأة صباحية.",
        explanationEn:
          "A build fetching the newest every time mortgages its stability to strangers' decisions. Manifest pinning makes updating your tested decision, not a morning surprise.",
      },
      {
        questionAr:
          "مكتبة أضافت حقلًا إلى بنية عامة في إصدار فرعي، فانكسرت ثنائيات مستخدمين مبنية سلفًا دون إعادة ترجمة. ماذا كسرت؟",
        questionEn:
          "A library added a field to a public struct in a minor release, breaking users' already-built binaries without recompilation. What did it break?",
        optionsAr: [
          "التنسيق فقط، ولا أثر حقيقيًا",
          "ترخيص المكتبة القانوني",
          "أداء البناء فقط",
          "الواجهة الثنائية `ABI` بتغيير تخطيط البنية؛ قرار إصدار رئيسي معلن كان واجبًا لا تعديل فرعي صامت",
        ],
        optionsEn: [
          "Only formatting, with no real effect",
          "The library's legal license",
          "Only build performance",
          "The ABI by changing struct layout; a declared major-version decision was required, not a silent minor tweak",
        ],
        answer: 3,
        explanationAr:
          "تخطيط البنى العامة عقد ثنائي؛ تغييره يكسر ما بُني سلفًا حتى لو لم تتغير شيفرة المستخدم. هذا كسر `ABI` يستحق إصدارًا رئيسيًا.",
        explanationEn:
          "Public struct layout is a binary contract; changing it breaks what was already built even if user code never changed. That is an ABI break deserving a major version.",
      },
      {
        questionAr:
          "أداة سطر أوامر توزع لعامة المستخدمين على أجهزة لا تتحكم بها، وتحديثاتها متكررة وآلية. أي ربط يميل إليه القرار ولماذا؟",
        questionEn:
          "A command-line tool distributed to general users on machines you do not control, with frequent automated updates. Which linking does the decision lean toward and why?",
        optionsAr: [
          "ساكن: ملف واحد بلا بحث مكتبات عند التشغيل، وثمن إعادة البناء عند إصلاح تدفعه تحديثاتك المتكررة الآلية",
          "مشترك: لأن كل منتج يجب أن يشارك مكتباته دائمًا",
          "لا ربط أصلًا: توزيع الشيفرة المصدرية فقط",
          "ساكن ومشترك معًا بلا قرار موثق",
        ],
        optionsEn: [
          "Static: one file with no runtime library search, and frequent automated updates pay the rebuild-on-fix price",
          "Shared: because every product must always share its libraries",
          "No linking at all: distribute source code only",
          "Both static and shared with no documented decision",
        ],
        answer: 0,
        explanationAr:
          "قرار الربط يتبع المنتج والتوزيع: بساطة ملف واحد لعامة المستخدمين تستحق ثمن إعادة بناء تدفعه قناة تحديث آلية متكررة.",
        explanationEn:
          "The linking decision follows product and distribution: one-file simplicity for general users is worth a rebuild price paid by a frequent automated update channel.",
      },
    ],
  },
  {
    slug: "cpp-modern-cpp-safety",
    titleAr:
      "`C++` الحديثة والسلامة: جولة `C++20` و`C++23`، وعمر `span` و`string_view`، والكوروتينات، وإرشادات الأساس، ومقارنة صادقة مع `Rust`",
    titleEn:
      "Modern C++ and safety: a C++20/23 tour, span and string_view lifetimes, coroutines, Core Guidelines, and an honest Rust comparison",
    summaryAr:
      "`C++` لغة حية تتطور بمعايير ثلاثية، ومن يكتبها اليوم بأسلوب عقدين مضيا يدفع كلفة أخطاء حلّتها اللغة جزئيًا. نجول في `C++20` و`C++23` بما يهم الممارس: مفاهيم (`Concepts`) تجعل قيود القوالب مقروءة ورسائل أخطائها بشرية، ومديات (`Ranges`) تركّب خوارزميات متدفقة بلا أزواج مؤشرات مكررة، ووحدات (`Modules`) واعدة بحالة اعتماد مترجمات وأدوات ما تزال تنضج بصدق لا دعاية. ثم مناظر غير مالكة `std::span` و`std::string_view` التي تلغي نسخًا وتخصيصات بثمن انضباط عمر صارم: منظر يعيش بعد بياناته قنبلة معلقة. ومدخل كوروتينات للعمليات غير المتزامنة بلا مكتبات سحرية. ونربط السلامة بإرشادات الأساس (`Core Guidelines`) وملامح سلامة ناشئة، ونختم بمقارنة صادقة مع `Rust` لأنظمة جديدة: أين تتفوق ضماناتها، وأين تبقى `C++` اختيارًا عقلانيًا بمنظومتها وعتادها وفرقها القائمة فعلًا، بمعايير مشروع موثقة لا شعارات معسكرات متصارعة أبدًا في أي قرار مهني جاد.",
    summaryEn:
      "C++ is a living language evolving in three-year standards, and whoever writes it today in the style of two decades ago pays for errors the language partly solved. We tour C++20 and C++23 for what matters to practitioners: concepts making template constraints readable and their error messages human, ranges composing streaming algorithms without repeated iterator pairs, and modules promising with compiler and tooling adoption still honestly maturing, not hype. Then non-owning views std::span and std::string_view eliminating copies and allocations at the price of strict lifetime discipline: a view outliving its data is a dangling bomb. And a coroutines introduction for asynchronous operations without magic libraries. We tie safety to the Core Guidelines and emerging safety profiles, and close with an honest Rust comparison for new systems: where its guarantees excel, and where C++ remains a rational choice through ecosystem, hardware and teams.",
    duration: "130 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/constraints",
    prerequisitesAr: [
      "إتقان القوالب الأساسية والخوارزميات والحاويات من الوحدات السابقة، لأن المفاهيم والمديات تطور لهما لا بديل عن فهمهما.",
      "فهم الملكية والعمر بعمق: مناظر غير مالكة تنجح أو تنفجر بحسب انضباط عمر البيانات التي تشير إليها.",
      "دروس التزامن والاختبار والمعقّمات، لأن ادعاءات السلامة الحديثة تختبر بتلك الأدوات لا تقبل دعاية.",
    ],
    prerequisitesEn: [
      "Mastery of basic templates, algorithms and containers from earlier units, because concepts and ranges evolve them, not replace understanding them.",
      "Deep understanding of ownership and lifetime: non-owning views succeed or explode according to lifetime discipline of the data they point to.",
      "The concurrency, testing and sanitizer lessons, because modern safety claims are tested with those tools, not accepted as hype.",
    ],
    objectivesAr: [
      "كتابة قيود مفاهيم لقوالبك فتقرأ الواجهة قصدها وتنتج رسائل خطأ مفهومة عند سوء الاستخدام.",
      "تركيب خطوط مديات متدفقة بمرشحات وتحويلات، ومعرفة كلفة التقييم الكسول وحدودها.",
      "تقييم حالة الوحدات بصدق في مترجماتك وأدواتك قبل اعتمادها في مشروع إنتاجي.",
      "استخدام `span` و`string_view` بلا نسخ مع انضباط عمر يمنع مناظر معلقة بعد موت بياناتها.",
      "شرح كوروتينات مدخلًا، وتطبيق إرشادات أساس عملية، ومقارنة `C++` و`Rust` لأنظمة جديدة بمعايير معلنة.",
    ],
    objectivesEn: [
      "Write concept constraints for your templates so interfaces read their intent and produce understandable errors on misuse.",
      "Compose streaming range pipelines with filters and transforms, knowing lazy evaluation's cost and limits.",
      "Assess modules' honest state in your compilers and tools before adopting them in a production project.",
      "Use span and string_view without copying, with lifetime discipline preventing dangling views after their data dies.",
      "Explain coroutines as an introduction, apply practical Core Guidelines, and compare C++ and Rust for new systems by declared criteria.",
    ],
    explanationAr: [
      "المفاهيم (`Concepts`) في `C++20` جعلت قيود القوالب جزءًا معلنًا من الواجهة بدل حيل استبدال فاشل غامضة: دالة تقبل نوعًا قابلًا للترتيب أو مدى من الأعداد تعلن ذلك باسم مقروء، فيرفض المترجم سوء الاستخدام برسالة تسمي القيد المنتهك بدل جدار أخطاء قالب داخلي. هذا يغير تصميم مكتبات القوالب: قيود صغيرة مسماة بمعنى المجال، وواجهات توثق متطلباتها في شيفرتها لا في تعليق منسي، وتحميل زائد يختار بحسب القيد بوضوح. والمديات (`Ranges`) رفيقتها العملية: خوارزميات تأخذ مدى كاملًا بدل زوجي بداية ونهاية مكررين، ومرشحات وتحويلات تتركب بأنابيب متدفقة كسولة لا تبني حاويات وسيطة. كسل التقييم مكسب ومسؤولية معًا: خط أنابيب لم يستهلك لم ينفذ، ومنظر على بيانات تموت قبل الاستهلاك خطأ عمر كلاسيكي بثوب حديث.",
      "الوحدات (`Modules`) وعد `C++20` الأكبر والأبطأ نضجًا: استيراد واجهات مترجمة بدل نسخ ترويسات نصيًا في كل وحدة ترجمة، بعزل أسماء وبناء أسرع نظريًا. الحالة الصادقة أن دعم المترجمات الرئيسية تقدم كثيرًا لكن منظومة الأدوات — مديرو حزم ومحللات وبناءات مختلطة وترويسات مكتبات قديمة — ما تزال تنضج، واعتماد وحدات في مشروع إنتاجي قرار يختبر بمترجماتك ومكتباتك الفعلية لا بحماس مقال. مشروع جديد صغير بمترجم حديث قد يبدأ بها؛ قاعدة شيفرة ضخمة بمكتبات ترويسية تعتمدها تدريجيًا أو تنتظر. الصدق عن حالة الاعتماد جزء من احتراف اللغة الحديثة: ميزة معيارية موجودة لا تعني منظومة جاهزة لكل مشروع اليوم.",
      "المناظر غير المالكة من أنفع أدوات `C++` الحديثة اليومية وأخطرها عمرًا: `std::string_view` منظر على سلسلة لا ينسخها، و`std::span` منظر على مصفوفة متصلة بطولها، فيمران للقراءة بلا تخصيص ولا نسخ ويحملان الحجم مع المؤشر فيختفي خطأ طول منفصل. لكن المنظر لا يملك شيئًا؛ إن ماتت البيانات الأصلية أو أعيد تخصيص حاويتها، صار المنظر معلقًا يقرأ ذاكرة غريبة بسلوك غير معرّف. القاعدة صارمة: منظر يعيش داخل نطاق بياناته فقط، ولا يخزن في بنية طويلة العمر إلا بعقد عمر موثق ومضمون، ولا يعاد من دالة يشير إلى محلي فيها. أدوات تحليل ومعقّمات تصيد بعض المعلقات، لكن الانضباط التصميمي — ملكية واضحة ومناظر قصيرة العمر — هو الحماية الأولى.",
      "الكوروتينات في `C++20` آلية لغة لدوال تعلق وتستأنف، تبنى عليها مولدات ومهام غير متزامنة، لكن المكتبة القياسية منحت الآلية دون منظومة مهام كاملة جاهزة، فالاستخدام الإنتاجي اليوم غالبًا عبر مكتبات وأطر توفر أنواع مهام ومجدولات. ادخلها بفهم أنها أداة تحكم تدفق قوية بتعقيد عمر وملكية حقيقي، لا سحر يجعل التزامن سهلًا. وعلى مستوى السلامة الشامل، إرشادات الأساس (`CppCoreGuidelines`) ومحللاتها وملامح سلامة ناشئة في منظومة اللغة تدفع `C++` نحو افتراضات آمنة: ملكية معلنة، ولا مؤشرات خام مالكة، وفحص حدود، وتجنب سلوك غير معرّف بتصميم. والمقارنة الصادقة مع `Rust` تعترف أن ضمانات ملكيتها واقتراضها عند الترجمة تمنع فئات أخطاء ذاكرة وسباقات بنيويًا بلا جامع قمامة، بثمن منحنى تعلم ومنظومة أصغر في مجالات كثيرة؛ وتبقى `C++` عقلانية حيث مكتبات وعتاد وفرق واعتماديات قائمة، أو متطلبات توافق ثنائي ومنصات لا تغطيها البدائل. قرار لغة أنظمة جديد يقاس بمعايير مشروعك لا بحرب معسكرات.",
    ],
    explanationEn: [
      "Concepts in C++20 made template constraints a declared part of the interface instead of obscure substitution-failure tricks: a function accepting a sortable type or a range of numbers declares that in a readable name, so the compiler rejects misuse with a message naming the violated constraint instead of a wall of internal template errors. This changes template library design: small constraints named by domain meaning, interfaces documenting requirements in their code not a forgotten comment, and overloading chosen by constraint clearly. Ranges are their practical companion: algorithms taking a whole range instead of repeated begin-end pairs, and filters and transforms composing in lazy streaming pipelines building no intermediate containers. Lazy evaluation is gain and responsibility together: an unconsumed pipeline never executed, and a view over data dying before consumption is a classic lifetime bug in modern dress.",
      "Modules are C++20's biggest and slowest-maturing promise: importing compiled interfaces instead of textually copying headers into every translation unit, with name isolation and theoretically faster builds. The honest state is that main compiler support advanced greatly but the tooling ecosystem—package managers, analyzers, mixed builds and old library headers—is still maturing, and adopting modules in a production project is a decision tested with your actual compilers and libraries, not article enthusiasm. A small new project on a modern compiler may start with them; a huge codebase with header libraries adopts gradually or waits. Honesty about adoption state is part of modern-language professionalism: a standardized feature existing does not mean an ecosystem ready for every project today.",
      "Non-owning views are among modern C++'s most useful daily tools and most dangerous in lifetime: std::string_view views a string without copying it, and std::span views a contiguous array with its length, passing for reading with no allocation or copy and carrying size with the pointer so separate-length errors vanish. But a view owns nothing; if the original data dies or its container reallocates, the view dangles reading foreign memory with undefined behavior. The rule is strict: a view lives only inside its data's scope, is never stored in a long-lived structure except under a documented guaranteed lifetime contract, and never returns from a function pointing at its local. Analyzers and sanitizers catch some dangling, but design discipline—clear ownership and short-lived views—is the first protection.",
      "Coroutines in C++20 are a language mechanism for functions suspending and resuming, on which generators and asynchronous tasks are built, but the standard library granted the mechanism without a complete ready task ecosystem, so production use today is usually through libraries and frameworks providing task types and schedulers. Enter them understanding they are a powerful flow-control tool with real lifetime and ownership complexity, not magic making concurrency easy. At whole-safety level, the CppCoreGuidelines, their analyzers and emerging safety profiles in the language ecosystem push C++ toward safe defaults: declared ownership, no owning raw pointers, bounds checking, and avoiding undefined behavior by design. The honest Rust comparison admits its compile-time ownership and borrowing guarantees prevent whole memory-error and race classes structurally with no garbage collector, at the price of a learning curve and smaller ecosystem in many domains; C++ remains rational where existing libraries, hardware, teams and dependencies stand, or binary-compatibility and platform requirements alternatives do not cover. A new systems-language decision is measured by your project's criteria, not camp warfare.",
    ],
    sections: [
      {
        title: {
          ar: "مفاهيم ومديات: واجهات تعلن قصدها وخطوط متدفقة",
          en: "Concepts and ranges: interfaces declaring intent and streaming pipelines",
        },
        paragraphs: {
          ar: [
            "اكتب قيود قوالبك مفاهيم مسماة بمعنى مجالك: نوع قابل للجمع، أو مدى أعداد، أو مفتاح قابل للتجزئة، فيقرأ مستخدم مكتبتك المتطلب في التوقيع ويرفض المترجم سوء الاستخدام برسالة تسمي القيد. ابدأ بمفاهيم المكتبة القياسية الجاهزة قبل اختراع مفاهيمك، واجعل كل قيد أدنى ما يحتاجه تنفيذك فعلًا؛ قيد أضيق من الحاجة يرفض أنواعًا صالحة ويجمد واجهتك، وقيد أوسع يعيد أخطاء القوالب الغامضة. واختبر رسائل الرفض نفسها بتمرير نوع خاطئ عمدًا وقراءة ما يراه مستخدمك؛ واجهة قالب جيدة تقاس بجودة أخطائها كما تقاس بعملها الصحيح.",
            "وركّب معالجة بياناتك خطوط مديات: ترشيح وتحويل وأخذ أول عناصر، بتقييم كسول لا يبني حاويات وسيطة ولا ينفذ إلا عند الاستهلاك. انتبه لثمن الكسل: خط يعاد استهلاكه يعيد حسابه، ومنظر على حاوية تعدل أثناء الاستهلاك قد يبطل، وتحويل مكلف داخل مرشح يفاجئ من يقرأ الأنبوب كقائمة بسيطة. قس الأداء حين تهم الحلقة الساخنة، فالمديات تجريد صفر كلفة نظريًا لكن أنابيب معقدة قد تخفي تخصيصات أو نسخًا في محولات معينة. الوضوح مكسب حقيقي، والقياس حارسه من أن يتحول أنبوب أنيق إلى بطء غامض.",
          ],
          en: [
            "Write your template constraints as concepts named by your domain's meaning: an addable type, a range of numbers, a hashable key, so your library's user reads the requirement in the signature and the compiler rejects misuse with a message naming the constraint. Start with ready standard-library concepts before inventing your own, and make each constraint the minimum your implementation truly needs; a narrower-than-needed constraint rejects valid types and freezes your interface, a wider one returns obscure template errors. Test the rejection messages themselves by deliberately passing a wrong type and reading what your user sees; a good template interface is measured by its error quality as by its correct work.",
            "Compose your data processing as range pipelines: filtering, transforming and taking first elements, with lazy evaluation building no intermediate containers and executing only on consumption. Mind laziness's price: a re-consumed pipeline recomputes, a view over a container modified during consumption may invalidate, and an expensive transform inside a filter surprises whoever reads the pipeline as a simple list. Measure performance when the loop is hot, because ranges are theoretically zero-cost abstraction but complex pipelines may hide allocations or copies in certain adaptors. Clarity is a real gain, and measurement guards it from an elegant pipeline becoming mysterious slowness.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <concepts>
#include <ranges>
#include <vector>

// Concept: the constraint is declared in the interface, so
// misuse fails with a message naming Numeric, not a wall of
// internal template errors.
template <typename T>
concept Numeric = std::integral<T> || std::floating_point<T>;

template <Numeric T>
T sumPositive(const std::vector<T>& values) {
    T total{};
    // Ranges pipeline: lazy filter + transform, no intermediate
    // containers, executes only when the loop consumes it.
    auto pipeline = values
        | std::views::filter([](T v) { return v > T{}; })
        | std::views::transform([](T v) { return v * T{2}; });
    for (T v : pipeline) total += v;
    return total;
}

int main() {
    std::vector<int> values{-3, 1, 4, -1, 5};
    // (1 + 4 + 5) * 2 == 20
    return sumPositive(values) == 20 ? 0 : 1;
    // sumPositive(std::vector<std::string>{}) would be rejected
    // naming the Numeric constraint: readable misuse errors.
}`,
          explanation: {
            ar: "قيد مفهوم معلن في التوقيع وخط مديات كسول بلا حاويات وسيطة؛ واجهة تقرأ قصدها وترفض سوء الاستخدام برسالة بشرية.",
            en: "A concept constraint declared in the signature and a lazy ranges pipeline with no intermediate containers; an interface reading its intent and rejecting misuse humanly.",
          },
          expectedOutput:
            "Exit code 0 with result 20; passing strings fails compilation naming the Numeric constraint.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قيد أدنى ما يحتاجه التنفيذ",
            en: "Note: constrain the minimum the implementation needs",
          },
          body: {
            ar: "قيد أضيق من الحاجة يرفض أنواعًا صالحة ويجمد واجهتك، وأوسع يعيد أخطاء غامضة. صمّم القيد من عمليات تنفيذك الفعلية واختبر رسائل رفضه بنوع خاطئ عمدًا.",
            en: "A narrower-than-needed constraint rejects valid types and freezes your interface; a wider one returns obscure errors. Design the constraint from your implementation's actual operations and test its rejection messages with a deliberately wrong type.",
          },
        },
      },
      {
        title: {
          ar: "مناظر بلا ملكية: مكسب نسخ بثمن انضباط عمر",
          en: "Views without ownership: copy savings at lifetime-discipline price",
        },
        paragraphs: {
          ar: [
            "مرّر للقراءة فقط مناظر بدل نسخ: `string_view` لنص، و`span` لمصفوفة متصلة بطولها، فتلغي تخصيصات ونسخًا وتحمل الحجم مع المؤشر فتختفي أخطاء طول منفصل كلاسيكية. صمّم واجهاتك تقبل أوسع منظر يناسبها — `span<const T>` يقبل متجهًا ومصفوفة ثابتة ومخزنًا خامًا بطول — فيتحرر مستخدموك من حاوية بعينها. لكن كل منظر عقد عمر: البيانات الأصلية يجب أن تعيش أطول من المنظر وتثبت عنوانها طوال استخدامه؛ إعادة تخصيص حاوية أثناء منظر عليها، أو إرجاع منظر إلى محلي، أو تخزين منظر في بنية طويلة العمر بلا ضمان، كلها قنابل معلقة بسلوك غير معرّف. وثّق عمر المناظر في واجهاتك كما توثق الملكية، واجعل الافتراضي مناظر قصيرة داخل نطاق واحد.",
            "واحذر مناظر تولد من مؤقتات: منظر على سلسلة مؤقتة في تعبير واحد يموت بنهاية التعبير، وخط مديات كسول على حاوية مؤقتة ينفجر عند استهلاك لاحق. أدوات تحليل ساكن ومعقّمات تصيد بعضها، لكن لا أداة تحل محل تصميم ملكية واضح: مالك واحد معلن، ومناظر مقترضة قصيرة، ونسخ صريح حين تحتاج عمرًا مستقلًا. النسخ الواعي أرخص دائمًا من مطاردة منظر معلق نادر في إنتاج. واسأل عند كل منظر في مراجعة شيفرة: من يملك البيانات، ومتى تموت، وهل يثبت عنوانها؟ ثلاثة أسئلة تمنع فئة أخطاء كاملة من أخطر أخطاء `C++` الحديثة.",
          ],
          en: [
            "Pass views instead of copies for read-only use: string_view for text, span for a contiguous array with its length, eliminating allocations and copies and carrying size with the pointer so classic separate-length errors vanish. Design interfaces accepting the widest fitting view—span<const T> accepts a vector, a fixed array and a raw buffer with length—freeing users from one specific container. But every view is a lifetime contract: original data must outlive the view and keep its address throughout use; reallocating a container while a view is on it, returning a view to a local, or storing a view in a long-lived structure without guarantee are all dangling bombs with undefined behavior. Document view lifetimes in your interfaces as you document ownership, and default to short views inside one scope.",
            "Beware views born from temporaries: a view on a temporary string in one expression dies at the expression's end, and a lazy ranges pipeline on a temporary container explodes at later consumption. Static analyzers and sanitizers catch some, but no tool replaces clear ownership design: one declared owner, short borrowed views, and explicit copying when you need independent lifetime. A conscious copy is always cheaper than chasing a rare dangling view in production. Ask at every view in code review: who owns the data, when does it die, and does its address stay fixed? Three questions preventing a whole class of modern C++'s most dangerous bugs.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstddef>
#include <span>
#include <string>
#include <string_view>
#include <vector>

// Views for read-only parameters: no copy, no allocation,
// size travels with the pointer. Caller keeps data alive.
std::size_t countPrefix(std::span<const std::string> names,
                        std::string_view prefix) {
    std::size_t hits = 0;
    for (std::string_view name : names)
        if (name.starts_with(prefix)) ++hits;
    return hits;
}

int main() {
    std::vector<std::string> names{"sanad", "sara", "omar"};
    // Views live inside this scope; names outlives them all.
    std::size_t hits = countPrefix(names, "sa");
    return hits == 2 ? 0 : 1;
}

// Forbidden shapes (dangling views, undefined behavior):
// std::string_view bad() {
//     std::string local = "temporary";
//     return local;            // view to dead local: bomb
// }
// Storing a view in a long-lived struct without a documented
// lifetime guarantee is the same bomb with a longer fuse.
// When independent lifetime is needed, copy consciously.`,
          explanation: {
            ar: "مناظر قراءة بلا نسخ داخل نطاق مالكها، وأشكال ممنوعة معلقة موثقة في التعليقات؛ مكسب الأداء مشروط بانضباط العمر دائمًا.",
            en: "Read-only views without copying inside their owner's scope, with forbidden dangling shapes documented in comments; the performance gain is always conditioned on lifetime discipline.",
          },
          expectedOutput:
            "Exit code 0 with two prefix hits and zero allocations for the views; the forbidden shapes are never compiled into the program.",
        },
        table: {
          title: {
            ar: "جدول قرار: منظر أم نسخ أم ملكية منقولة؟",
            en: "Decision table: view, copy, or moved ownership?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا", "شرط السلامة"],
            en: ["Need", "Choice", "Why", "Safety condition"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة فقط داخل نطاق المالك",
                "`span` أو `string_view`",
                "لا نسخ ولا تخصيص وحجم مع مؤشر",
                "المالك يعيش أطول ويثبت عنوانه",
              ],
              cellsEn: [
                "Read-only inside owner's scope",
                "span or string_view",
                "No copy or allocation, size with pointer",
                "Owner outlives it and keeps its address",
              ],
            },
            {
              cellsAr: [
                "تخزين طويل العمر مستقل",
                "نسخ مالك صريح",
                "عمر مستقل بلا عقد اقتراض هش",
                "كلفة نسخ واعية مقبولة وموثقة",
              ],
              cellsEn: [
                "Independent long-lived storage",
                "Explicit owning copy",
                "Independent lifetime, no fragile borrow contract",
                "Conscious documented copy cost accepted",
              ],
            },
            {
              cellsAr: [
                "نقل ملكية مخزن كبير",
                "نقل `move` بلا نسخ عناصر",
                "ملكية تنتقل ومصدر يفرغ بلا تخصيص",
                "لا استخدام للمصدر بعد النقل إلا إعادة إسناد",
              ],
              cellsEn: [
                "Transferring a large buffer's ownership",
                "move without element copying",
                "Ownership transfers, source empties, no allocation",
                "No source use after move except reassignment",
              ],
            },
            {
              cellsAr: [
                "مشاركة ملكية حقيقية متعددة",
                "`shared_ptr` بحذر وقياس",
                "عمر مشترك بعدّ مرجعي آمن خيطيًا للعدّ",
                "لا دورات مرجعية، ولا بديل أبسط بمالك واحد",
              ],
              cellsEn: [
                "Genuinely shared multiple ownership",
                "shared_ptr with care and measurement",
                "Shared lifetime with thread-safe reference count",
                "No reference cycles, no simpler single-owner design",
              ],
            },
            {
              cellsAr: [
                "منظر على مؤقت أو محلي",
                "ممنوع دائمًا",
                "معلق لحظة موت المؤقت بسلوك غير معرّف",
                "انسخ أو أعد تصميم الملكية من الأساس",
              ],
              cellsEn: [
                "View on a temporary or local",
                "Always forbidden",
                "Dangling the moment the temporary dies, undefined",
                "Copy or redesign ownership from the foundation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: منظر يعيش بعد بياناته قنبلة معلقة",
            en: "Warning: a view outliving its data is a dangling bomb",
          },
          body: {
            ar: "لا إرجاع منظر إلى محلي، ولا تخزين منظر طويل العمر بلا عقد عمر مضمون، ولا منظر على حاوية يعاد تخصيصها. اسأل عند كل منظر: من يملك، ومتى يموت، وهل يثبت العنوان؟",
            en: "Never return a view to a local, store a long-lived view without a guaranteed lifetime contract, or view a container being reallocated. Ask at every view: who owns it, when does it die, and does the address stay fixed?",
          },
        },
      },
      {
        title: {
          ar: "وحدات وكوروتينات وسلامة، ومقارنة صادقة مع `Rust`",
          en: "Modules, coroutines and safety, and an honest Rust comparison",
        },
        paragraphs: {
          ar: [
            "قيّم الوحدات والكوروتينات بمعيار اعتماد لا حماس: جرّب وحدات في مشروع صغير بمترجماتك ومكتباتك الفعلية وقس زمن البناء وكسر الأدوات قبل اعتمادها في قاعدة ضخمة، وادخل الكوروتينات عبر مكتبة مهام ناضجة تناسب مجالك مع فهم عمر الإطارات المعلقة وملكيتها. وطبّق إرشادات الأساس العملية يوميًا: ملكية معلنة بمؤشرات ذكية وحاويات، ولا مؤشرات خام مالكة، وفحص حدود عند المدخلات، وثوابت `const` حيث لا تغيير، وواجهات صغيرة واضحة العمر. محللات ساكنة تطبق كثيرًا من الإرشادات آليًا في تكاملك؛ فعّلها وعالج تقاريرها كأخطاء لا زخارف. سلامة `C++` الحديثة منظومة عادات وأدوات، لا ميزة لغة واحدة تنقذك وحدها.",
            "وحين يبدأ نظام جديد من الصفر، قارن `Rust` بصدق لا بمعسكر: ضمانات ملكية واقتراض عند الترجمة تمنع بنيويًا فئات أخطاء ذاكرة وسباقات بيانات بلا جامع قمامة، ومنظومة حزم وأدوات موحدة مريحة، بثمن منحنى تعلم حاد وفريق يحتاج بناء خبرة ومكتبات قد لا تغطي مجالك أو عتادك بعد. و`C++` تمنح منظومة مكتبات عقود، ودعم عتاد ومنصات واسعًا، وفرقًا خبيرة متاحة، وتوافقًا مع شيفرات قائمة، بثمن انضباط أدوات وعادات لا تفرضه اللغة كله. معايير القرار مشروعك: خطورة أخطاء الذاكرة في مجالك، وخبرة فريقك، ومكتباتك الحاسمة، ومنصاتك المستهدفة، وعمر النظام وصيانته. فريق يقرر بجدول معايير موثق ينجو من حرب لغات؛ فريق يقرر بشعار يدفع ثمنه سنوات.",
          ],
          en: [
            "Evaluate modules and coroutines by adoption criteria, not enthusiasm: try modules in a small project with your actual compilers and libraries and measure build time and tooling breakage before adopting in a huge codebase, and enter coroutines through a mature task library fitting your domain while understanding suspended frame lifetimes and ownership. Apply practical Core Guidelines daily: declared ownership with smart pointers and containers, no owning raw pointers, bounds checking at inputs, const where nothing changes, and small interfaces with clear lifetimes. Static analyzers apply many guidelines automatically in your integration; enable them and treat reports as errors, not decoration. Modern C++ safety is a system of habits and tools, not one language feature saving you alone.",
            "When a new system starts from scratch, compare Rust honestly, not by camp: compile-time ownership and borrowing guarantees structurally prevent whole memory-error and data-race classes with no garbage collector, and a unified package and tooling ecosystem is comfortable, at the price of a steep learning curve, a team needing to build expertise, and libraries possibly not yet covering your domain or hardware. C++ grants a decades-deep library ecosystem, wide hardware and platform support, available expert teams, and compatibility with existing code, at the price of tool and habit discipline the language does not fully impose. Decision criteria are your project's: memory-bug severity in your domain, your team's expertise, your critical libraries, your target platforms, and the system's lifetime and maintenance. A team deciding by a documented criteria table survives language wars; a team deciding by slogan pays for it for years.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <memory>
#include <string>
#include <vector>

// Core-Guidelines-shaped ownership: containers and smart
// pointers own, raw pointers only observe briefly, const
// marks what never changes, interfaces state lifetimes.
class Document {
public:
    explicit Document(std::string title)
        : title_(std::move(title)) {}
    void addParagraph(std::string text) {
        paragraphs_.push_back(std::move(text));
    }
    const std::string& title() const { return title_; }
    std::size_t paragraphCount() const { return paragraphs_.size(); }
private:
    std::string title_;                    // owned value
    std::vector<std::string> paragraphs_;  // owned container
};

// Modules status, honestly: compiler support advanced, tooling
// and mixed header ecosystems still maturing. Pilot small,
// measure build times, adopt gradually in huge codebases.
// Coroutines: language mechanism without a complete standard
// task ecosystem; adopt via a mature library, understand
// suspended-frame lifetime before production use.
// Rust comparison: compile-time ownership guarantees versus
// C++ ecosystem, hardware, teams and existing code. Decide by
// documented project criteria, never by camp slogan.`,
          explanation: {
            ar: "ملكية معلنة بحاويات وقيم وثوابت، وحالة وحدات وكوروتينات ومقارنة `Rust` بصدق اعتماد لا دعاية معسكرات.",
            en: "Declared ownership with containers, values and const, plus modules, coroutines and Rust comparison by adoption honesty, not camp hype.",
          },
          expectedOutput:
            "Compiles as a unit with no owning raw pointers; adoption decisions documented by measured criteria in project records.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ميزة معيارية لا تعني منظومة جاهزة",
            en: "Note: a standardized feature does not mean a ready ecosystem",
          },
          body: {
            ar: "وحدات وكوروتينات موجودة في المعيار، واعتمادها الإنتاجي يختبر بمترجماتك ومكتباتك وأدواتك الفعلية. جرّب صغيرًا وقس، ثم اعتمد تدريجيًا بقرار موثق.",
            en: "Modules and coroutines exist in the standard, and their production adoption is tested with your actual compilers, libraries and tools. Pilot small, measure, then adopt gradually by documented decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مناظر مخزنة طويلًا أو معادة من محليات",
          en: "Views stored long-term or returned from locals",
        },
        body: {
          ar: "منظر لا يملك شيئًا؛ تخزينه أو إرجاعه بعد موت بياناته سلوك غير معرّف نادر الظهور. مناظر قصيرة داخل نطاق مالكها، ونسخ واعٍ لعمر مستقل.",
          en: "A view owns nothing; storing or returning it after its data dies is rarely-appearing undefined behavior. Short views inside their owner's scope, and conscious copying for independent lifetime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتماد وحدات أو كوروتينات بحماس مقال",
          en: "Adopting modules or coroutines by article enthusiasm",
        },
        body: {
          ar: "حالة اعتماد الأدوات والمكتبات جزء من القرار؛ جرّب بمترجماتك الفعلية وقس البناء والكسر قبل تعميم في قاعدة إنتاج ضخمة.",
          en: "Tooling and library adoption state is part of the decision; pilot with your actual compilers and measure build and breakage before generalizing in a huge production codebase.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قرار لغة أنظمة بشعار معسكر",
          en: "A systems-language decision by camp slogan",
        },
        body: {
          ar: "`Rust` ضماناتها حقيقية و`C++` منظومتها حقيقية؛ القرار بمعايير مشروعك الموثقة: خطورة أخطاء وفريق ومكتبات ومنصات وعمر نظام.",
          en: "Rust's guarantees are real and C++'s ecosystem is real; the decision belongs to your documented project criteria: bug severity, team, libraries, platforms and system lifetime.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حدّث واجهة بمفاهيم ومديات ومناظر",
          en: "Exercise 1: modernize an interface with concepts, ranges and views",
        },
        prompt: {
          ar: "خذ دالة معالجة قديمة بمؤشر وطول ونسخ سلاسل، وأعد كتابتها بقيد مفهوم وخط مديات ومناظر قراءة، مع اختبارات حدود ورسالة رفض نوع خاطئ موثقة.",
          en: "Take an old processing function with pointer, length and string copies, rewrite it with a concept constraint, ranges pipeline and read-only views, with boundary tests and a documented wrong-type rejection message.",
        },
        requirements: {
          ar: [
            "لا مؤشر وطول منفصلان ولا نسخ قراءة؛ مناظر بعمر موثق داخل نطاق مالكها.",
            "قيد مفهوم أدنى ما يحتاجه التنفيذ، ورسالة رفض نوع خاطئ مقروءة وموثقة بلقطة أو نص.",
            "اختبارات فارغ ومفرد وحدود، وقياس بسيط إن ادعيت مكسب أداء من إلغاء النسخ.",
          ],
          en: [
            "No separate pointer and length and no read copies; views with documented lifetime inside their owner's scope.",
            "A concept constraint at the minimum the implementation needs, with a readable wrong-type rejection message documented by capture or text.",
            "Empty, single and boundary tests, and a simple measurement if you claim performance gain from removing copies.",
          ],
        },
        hint: {
          ar: "ابدأ بتوقيع المنظر وحده واختبره، ثم أضف القيد، ثم خط المديات؛ تحديث تدريجي مختبر خير من إعادة كتابة شاملة بلا شبكة.",
          en: "Start with the view signature alone and test it, then add the constraint, then the ranges pipeline; tested gradual modernization beats a total rewrite without a net.",
        },
        solution: {
          language: "cpp",
          code: `#include <concepts>
#include <ranges>
#include <span>
#include <string_view>

// Before: process(const char* text, std::size_t length,
//                 std::string copiedPrefix) -- separate length
//                 errors and needless copies everywhere.
// After: views carry size, concepts declare intent, ranges
// compose lazily. Lifetimes documented: views borrow only
// for this call; the caller owns the underlying data.
template <typename T>
concept TextLike = std::convertible_to<T, std::string_view>;

std::size_t countLong(std::span<const std::string_view> words,
                      std::size_t minLength) {
    auto pipeline = words | std::views::filter(
        [minLength](std::string_view w) {
            return w.size() >= minLength;
        });
    std::size_t hits = 0;
    for (std::string_view word : pipeline) {
        (void)word;
        ++hits;
    }
    return hits;
}
// Tests: empty span -> 0, single word, boundary length.
// Wrong-type call fails naming its constraint, documented.`,
          explanation: {
            ar: "تحديث تدريجي مختبر: مناظر تلغي نسخًا وأخطاء طول، ومفهوم يعلن القصد، ومديات تركب بلا حاويات وسيطة.",
            en: "Tested gradual modernization: views removing copies and length errors, a concept declaring intent, and ranges composing without intermediate containers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وثيقة قرار `C++` مقابل `Rust` لنظام جديد",
          en: "Exercise 2: a C++ versus Rust decision document for a new system",
        },
        prompt: {
          ar: "اختر نظامًا جديدًا واقعيًا من مجالك واكتب وثيقة قرار من صفحة: معايير معلنة وأدلة مكتبات ومنصات وفريق وخطورة أخطاء ذاكرة، وقرار مبرر وشروط إعادة نظر، دون شعارات معسكرات.",
          en: "Choose a realistic new system from your domain and write a one-page decision document: declared criteria and evidence on libraries, platforms, team and memory-bug severity, a justified decision and revisit conditions, without camp slogans.",
        },
        requirements: {
          ar: [
            "معايير موزونة معلنة قبل القرار، وأدلة قابلة للفحص لمكتبات حاسمة ومنصات مستهدفة.",
            "اعتراف صريح بنقاط قوة الخيار المرفوض وثمن الخيار المختار وخطة تخفيفه بأدوات وعادات.",
            "شروط إعادة نظر محددة: تغير فريق أو مكتبة حاسمة أو منصة أو خطورة أخطاء.",
          ],
          en: [
            "Weighted criteria declared before the decision, and checkable evidence for critical libraries and target platforms.",
            "Explicit acknowledgment of the rejected option's strengths and the chosen option's price with a mitigation plan of tools and habits.",
            "Specific revisit conditions: team, critical library, platform or bug-severity changes.",
          ],
        },
        hint: {
          ar: "اكتب المعايير والأوزان قبل بحث المكتبات حتى لا تبرر قرارًا اتخذته مسبقًا؛ وثيقة قرار صادقة تقرأ كتجربة لا كدفاع محامٍ.",
          en: "Write criteria and weights before researching libraries so you do not rationalize a pre-made decision; an honest decision document reads like an experiment, not a lawyer's defense.",
        },
        solution: {
          language: "cpp",
          code: `// Decision document shape (one page, kept in the repo):
// System: network log collector, Linux servers, 5-year life.
// Criteria and weights declared first: memory-bug severity
//   in untrusted parsing (high), team expertise (high),
//   critical libraries (medium), platforms (medium).
// Evidence: Rust guarantees prevent parser memory bugs
//   structurally; team has deep C++ and no Rust production
//   experience; required vendor SDK ships C++ headers only.
// Decision: C++20 with strict discipline -- sanitizers in
//   CI, fuzzed parsers, Core Guidelines analyzers, views
//   with lifetime review -- because vendor SDK and team
//   expertise outweigh guarantee gains for this system.
// Rejected option strength acknowledged: Rust would remove
//   whole bug classes by construction; mitigation plan
//   above is the price we consciously pay and audit.
// Revisit when: vendor ships Rust bindings, or team gains
//   production Rust experience, or parser incidents rise.`,
          explanation: {
            ar: "قرار بمعايير سابقة وأدلة واعتراف بقوة المرفوض وخطة تخفيف ثمن المختار؛ هكذا تقارن لغات الأنظمة مهنيًا لا معسكريًا.",
            en: "A decision with prior criteria, evidence, acknowledgment of the rejected strength and mitigation for the chosen price; that is how systems languages are compared professionally, not by camp.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مفاهيم تعلن قيود القوالب في الواجهة وترفض سوء الاستخدام برسائل بشرية، ومديات تركب خطوطًا كسولة بلا حاويات وسيطة.",
      "وحدات وعد كبير باعتماد أدوات ما يزال ينضج؛ جرّب صغيرًا بمترجماتك وقس قبل تعميم إنتاجي.",
      "مناظر `span` و`string_view` تلغي نسخًا وأخطاء طول بثمن انضباط عمر صارم؛ معلق واحد يفسد المكسب كله.",
      "كوروتينات آلية قوية بلا منظومة مهام قياسية كاملة؛ ادخلها بمكتبة ناضجة وفهم عمر إطارات معلقة.",
      "سلامة `C++` منظومة عادات وأدوات وإرشادات أساس، ومقارنة `Rust` بمعايير مشروع موثقة لا شعارات معسكرات.",
    ],
    takeawaysEn: [
      "Concepts declare template constraints in the interface and reject misuse humanly, and ranges compose lazy pipelines without intermediate containers.",
      "Modules are a big promise with tooling adoption still maturing; pilot small with your compilers and measure before production generalization.",
      "span and string_view views remove copies and length errors at strict lifetime-discipline price; one dangling view ruins the whole gain.",
      "Coroutines are a powerful mechanism without a complete standard task ecosystem; enter via a mature library understanding suspended-frame lifetimes.",
      "C++ safety is a system of habits, tools and Core Guidelines, and the Rust comparison belongs to documented project criteria, not camp slogans.",
    ],
    glossary: [
      {
        term: "Concept",
        definition: {
          ar: "مفهوم: قيد مسمى معلن على أنواع قوالب يوثق متطلبات الواجهة ويرفض سوء الاستخدام برسالة تسمي القيد المنتهك.",
          en: "Concept: a named declared constraint on template types documenting interface requirements and rejecting misuse with a message naming the violated constraint.",
        },
      },
      {
        term: "Ranges",
        definition: {
          ar: "مديات: خوارزميات ومحولات على مدى كامل تتركب أنابيب ترشيح وتحويل كسولة بلا حاويات وسيطة أو أزواج مؤشرات مكررة.",
          en: "Ranges: algorithms and adaptors over a whole range composing lazy filter and transform pipelines without intermediate containers or repeated iterator pairs.",
        },
      },
      {
        term: "View",
        definition: {
          ar: "منظر: إشارة غير مالكة إلى بيانات مع حجمها كـ`span` و`string_view`، تلغي النسخ وتشترط عمر مالك أطول وعنوانًا ثابتًا.",
          en: "View: a non-owning reference to data with its size, like span and string_view, removing copies and requiring a longer-lived owner with fixed address.",
        },
      },
      {
        term: "Coroutine",
        definition: {
          ar: "كوروتين: دالة تعلق وتستأنف بآلية لغة، تبنى عليها مولدات ومهام غير متزامنة بمكتبات توفر أنواع مهام ومجدولات.",
          en: "Coroutine: a function suspending and resuming by language mechanism, on which generators and asynchronous tasks are built via libraries providing task types and schedulers.",
        },
      },
      {
        term: "Core Guidelines",
        definition: {
          ar: "إرشادات الأساس: قواعد مجتمع `C++` لملكية معلنة وواجهات آمنة وتجنب سلوك غير معرّف، تطبق كثيرًا منها محللات ساكنة.",
          en: "Core Guidelines: C++ community rules for declared ownership, safe interfaces and avoiding undefined behavior, many applied by static analyzers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-modern-cpp-safety-demo.js
// Simulates a dangling view: a view borrows data it does not
// own, so owner death or reallocation invalidates it silently.

function makeView(owner) {
  return { data: owner.data, length: owner.data.length,
           ownerAlive: () => owner.alive };
}

const owner = { data: [10, 20, 30], alive: true };
const view = makeView(owner);
console.log("view while owner alive:", view.data.slice(0, view.length));

// Owner dies / container reallocates: in C++ the view now
// dangles and reading it is undefined behavior, however
// plausible the garbage looks. This model flags it instead.
owner.alive = false;
owner.data = [9999, -7777, 12345]; // memory reused by others
console.log("owner alive:", view.ownerAlive());
console.log("reading dangling view would see:", view.data);
console.log("In C++ that read is undefined behavior, not data.");

// Safe pattern: view lives inside owner's scope, or copy.
const owner2 = { data: [1, 2, 3], alive: true };
const copy = owner2.data.slice(); // owning copy, independent
owner2.alive = false;
console.log("owning copy after owner death:", copy);
console.log("Rule: short borrowed views, conscious copies for");
console.log("independent lifetime, ownership always declared.");`,
    quiz: [
      {
        questionAr:
          "دالة تعيد `string_view` إلى سلسلة محلية بنتها داخلها، والاختبارات تمر غالبًا. ما الحكم؟",
        questionEn:
          "A function returns a string_view to a local string it built inside, and tests usually pass. What is the verdict?",
        optionsAr: [
          "سليم ما دامت الاختبارات تمر",
          "منظر معلق إلى بيانات ميتة وسلوك غير معرّف؛ أعد سلسلة مالكة أو أعد تصميم الملكية، ومرور الاختبار مصادفة ذاكرة",
          "سليم إن كان المنظر قصيرًا",
          "يحتاج تعليقًا يشرح الخطر فقط",
        ],
        optionsEn: [
          "Sound as long as tests pass",
          "A dangling view to dead data and undefined behavior; return an owning string or redesign ownership, and test passing is memory coincidence",
          "Sound if the view is short",
          "It only needs a comment explaining the danger",
        ],
        answer: 2,
        explanationAr:
          "المنظر لا يملك شيئًا والمحلية تموت عند العودة. قراءة ذاكرة ميتة قد تبدو صحيحة حتى يعاد استخدامها؛ الإصلاح ملكية لا تعليق.",
        explanationEn:
          "The view owns nothing and the local dies on return. Reading dead memory may look right until it is reused; the fix is ownership, not a comment.",
      },
      {
        questionAr:
          "فريق يريد اعتماد وحدات `C++20` فورًا في قاعدة شيفرة ضخمة بمكتبات ترويسية قديمة اعتمادًا على مقال حماسي. ما الأسلوب المهني؟",
        questionEn:
          "A team wants to adopt C++20 modules immediately in a huge codebase with old header libraries based on an enthusiastic article. What is the professional approach?",
        optionsAr: [
          "اعتماد فوري شامل لأن الميزة معيارية",
          "رفض الوحدات للأبد لأنها جديدة",
          "انتظار معيار اللغة التالي دون تجربة",
          "تجربة صغيرة بمترجماتهم ومكتباتهم الفعلية وقياس بناء وكسر أدوات، ثم اعتماد تدريجي بقرار موثق",
        ],
        optionsEn: [
          "Immediate total adoption because the feature is standardized",
          "Rejecting modules forever because they are new",
          "Waiting for the next language standard without experimenting",
          "A small pilot with their actual compilers and libraries, measuring build and tooling breakage, then gradual adoption by documented decision",
        ],
        answer: 3,
        explanationAr:
          "وجود ميزة في المعيار لا يعني نضج منظومتها لكل مشروع. تجربة مقاسة صغيرة تحوّل الحماس إلى قرار اعتماد صادق.",
        explanationEn:
          "A feature existing in the standard does not mean its ecosystem is mature for every project. A small measured pilot turns enthusiasm into an honest adoption decision.",
      },
      {
        questionAr:
          "نظام جديد لتحليل مدخلات عدائية، فريق خبير `C++` بلا خبرة `Rust`، ومكتبة مورد حاسمة بترويسات `C++` فقط. ما قرار مهني ممكن؟",
        questionEn:
          "A new system parsing hostile input, a team expert in C++ with no Rust experience, and a critical vendor library with C++ headers only. What is a possible professional decision?",
        optionsAr: [
          "`C++` بانضباط صارم موثق — معقّمات وتجريب محلّلات وإرشادات أساس — بمعايير معلنة وشروط إعادة نظر، مع اعتراف بقوة ضمانات `Rust` المرفوضة",
          "`Rust` فورًا لأن ضماناتها تلغي كل معيار آخر",
          "`C++` بلا أدوات سلامة لأن الفريق خبير",
          "تأجيل النظام حتى يتقن الفريق كل اللغات",
        ],
        optionsEn: [
          "C++ with documented strict discipline—sanitizers, parser fuzzing and Core Guidelines—by declared criteria and revisit conditions, acknowledging rejected Rust guarantees' strength",
          "Rust immediately because its guarantees cancel every other criterion",
          "C++ with no safety tools because the team is expert",
          "Postponing the system until the team masters every language",
        ],
        answer: 0,
        explanationAr:
          "القرار بمعايير مشروع: مكتبة حاسمة وخبرة فريق قد ترجح `C++` منضبطة، بشرط دفع ثمن السلامة أدوات وعادات واعتراف صريح بما رفضته.",
        explanationEn:
          "The decision follows project criteria: a critical library and team expertise may favor disciplined C++, provided safety's price is paid in tools and habits with explicit acknowledgment of what was rejected.",
      },
      {
        questionAr:
          "قالب يقبل أي نوع فيفشل عند سوء استخدام بجدار أخطاء داخلي غامض يخيف مستخدمي مكتبتك. ما علاج `C++20`؟",
        questionEn:
          "A template accepts any type and fails on misuse with a wall of obscure internal errors frightening your library users. What is the C++20 cure?",
        optionsAr: [
          "تعليق طويل يحذر المستخدمين من الخطأ",
          "قيد مفهوم مسمى يعلن المتطلب في التوقيع فيرفض سوء الاستخدام برسالة تسمي القيد المنتهك",
          "حذف القالب وكتابة نسخة لكل نوع يدويًا دائمًا",
          "إخفاء رسائل المترجم عن المستخدمين",
        ],
        optionsEn: [
          "A long comment warning users about mistakes",
          "A named concept constraint declaring the requirement in the signature, rejecting misuse with a message naming the violated constraint",
          "Deleting the template and hand-writing a version per type always",
          "Hiding compiler messages from users",
        ],
        answer: 1,
        explanationAr:
          "المفاهيم تنقل متطلبات القالب من حيل غامضة إلى واجهة معلنة، فتصبح أخطاء سوء الاستخدام دروسًا مقروءة لا جدران رعب.",
        explanationEn:
          "Concepts move template requirements from obscure tricks to a declared interface, turning misuse errors into readable lessons, not walls of dread.",
      },
    ],
  },
  {
    slug: "cpp-capstone-systems-app",
    titleAr:
      "مشروع تخرج `C++`: تطبيق أنظمة بدرجة إنتاج — خط أنابيب سجلات متزامن أو مخزن مفتاح وقيمة مصغر بمعايير قبول مقاسة وسلّم تقييم من مئة نقطة",
    titleEn:
      "C++ capstone: a production-grade systems application—a concurrent log pipeline or mini key-value store with measurable acceptance criteria and a 100-point rubric",
    summaryAr:
      "الدرس السابع والأخير من الوحدة الثالثة في دورة `C++` مشروع تخرج الوحدة: بناء تطبيق أنظمة بدرجة إنتاج يجمع دروسها كلها في نظام واحد عامل، لا تمارين منفصلة. اختر منتجًا واحدًا بحدود صارمة: خط أنابيب سجلات متزامن يستقبل سجلات ويحللها ويجمع إحصاءات ويكتب تقارير، أو مخزن مفتاح وقيمة مصغر بواجهة أوامر وحفظ دائم على القرص. كلاهما يفرض موضعية ذاكرة وأداء مقاسًا، وتزامنًا بلا سباقات، وملفات وتحليلًا دفاعيًا وصيغة بإصدار، واختبارات ومعقّمات وتجريبًا عشوائيًا، وبناء `CMake` بأهداف واعتماديات مثبتة وتكامل مستمر، و`C++` حديثة بمناظر آمنة العمر وملكية معلنة. ويقيّم المشروع بسلّم موزون من مئة نقطة داخل هذا الدرس: أوزان معلنة لكل محور، ودليل مطلوب لكل نقطة، وخصومات صريحة لأخطاء قاتلة كسباق بيانات أو منظر معلق أو صيغة بلا إصدار، ومعايير قبول مقاسة بأرقام لا انطباعات، فيعرف المتعلم قبل البدء ما يبنى وكيف يحكم عليه.",
    summaryEn:
      "Lesson seven, the last of unit three in the C++ course, is the unit capstone: building a production-grade systems application gathering all its lessons into one working system, not separate exercises. Choose one product with strict boundaries: a concurrent log pipeline receiving records, parsing them, aggregating statistics and writing reports, or a mini key-value store with a command interface and durable disk persistence. Both impose memory locality and measured performance, race-free concurrency, files with defensive parsing and a versioned format, tests with sanitizers and fuzzing, a CMake build with targets, pinned dependencies and continuous integration, and modern C++ with lifetime-safe views and declared ownership. The project is assessed by a weighted 100-point rubric inside this lesson: declared weights per axis, evidence required for every point, explicit deductions for fatal faults like a data race, a dangling view or an unversioned format, and measurable acceptance criteria, so the learner knows before starting what is built and how it is judged.",
    duration: "180 دقيقة",
    source: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines",
    prerequisitesAr: [
      "دروس الوحدة الثالثة كلها مفترضة تطبيقًا: أداء وموضعية، وتزامن وسباقات، وملفات وتسلسل، واختبار ومعقّمات، وبناء وحزم، و`C++` حديثة وسلامة.",
      "وحدتا الدورة السابقتان: ملكية وحاويات وقوالب وخوارزميات، لأن المشروع يجمعها في نظام واحد بلا شرح جديد لها.",
      "بيئة بناء كاملة على جهازك: مترجم حديث و`CMake` وأدوات معقّمات، ومستودع خاص بالمشروع بتكامل مستمر أو وصفته الموثقة.",
    ],
    prerequisitesEn: [
      "All unit-three lessons assumed as application: performance and locality, concurrency and races, files and serialization, testing and sanitizers, build and packages, modern C++ and safety.",
      "The course's earlier two units: ownership, containers, templates and algorithms, because the project gathers them into one system with no new explanation.",
      "A complete build environment on your machine: modern compiler, CMake and sanitizer tools, and a project repository with CI or its documented recipe.",
    ],
    objectivesAr: [
      "بناء تطبيق أنظمة كامل بحدود منتج صارمة: خط أنابيب سجلات متزامن أو مخزن مفتاح وقيمة مصغر دائم الحفظ.",
      "إثبات أداء وتزامن مقاسين: معايير قبول رقمية، ومحلّل قبل تحسين، وبناء معقّمات نظيف من سباقات وفساد ذاكرة.",
      "تسليم صيغة ملف بإصدار وتحليل دفاعي مجرّب عشوائيًا، وكتابة ذرّية لا تمزق بيانات عند انهيار.",
      "هيكلة بناء `CMake` بأهداف نظيفة واعتماديات مثبتة وتكامل مستمر صارم بمصفوفة معقولة.",
      "تقييم المشروع ذاتيًا بسلّم المئة نقطة: أوزان ودليل لكل محور وخصومات صريحة وخطة سد فجوات مرتبة.",
    ],
    objectivesEn: [
      "Build a complete systems application with strict product boundaries: a concurrent log pipeline or a durable mini key-value store.",
      "Prove measured performance and concurrency: numeric acceptance criteria, profiling before optimizing, and a sanitizer build clean of races and memory corruption.",
      "Deliver a versioned file format with fuzz-tested defensive parsing, and atomic writing that never tears data on crash.",
      "Structure a CMake build with clean targets, pinned dependencies and strict CI with a reasonable matrix.",
      "Self-assess the project with the 100-point rubric: weights, evidence per axis, explicit deductions and an ordered gap-closing plan.",
    ],
    explanationAr: [
      "اختر منتجًا واحدًا والتزم حدوده بصرامة، فمشروع تخرج يتسع لكل شيء لا يثبت شيئًا. الخيار الأول خط أنابيب سجلات متزامن: يستقبل سجلات نصية من ملفات أو مدخل قياسي، ويحللها دفاعيًا في مجمع خيوط محدود، ويجمع إحصاءات بلا سباقات، ويكتب تقريرًا ذرّيًا، مع ضغط عكسي عند امتلاء الطابور وسياسة إسقاط أو انتظار معلنة. الخيار الثاني مخزن مفتاح وقيمة مصغر: أوامر وضع وجلب وحذف، وفهرس ذاكرة متصل الأداء، وحفظ دائم بصيغة ملف بإصدار وكتابة ذرّية واسترداد عند إعادة التشغيل يتحمل سجلًا أخيرًا ممزقًا. كلا المنتجين صغير السطح عميق الأنظمة: كل درس في الوحدة يظهر فيه قرارًا حقيقيًا بثمن، وهذا هو مقصود مشروع التخرج لا حجم الميزات.",
      "معايير القبول أرقام تعلن قبل البناء وتقاس بعده، لا انطباعات تسليم. أمثلة قابلة للتكييف مع جهازك وتوثيقها: معالجة مئة ألف سجل في زمن مقاس بوسيط تكرارات على بيانات واقعية الحجم، وذاكرة قصوى بحد معلن لا تتجاوزها تحت حمل ذروة، وصفر تقارير معقّمات عناوين وسلوك غير معرّف وخيوط في مجموعة الاختبارات كاملة، واسترداد صحيح بعد قتل العملية وسط كتابة، ورفض نظيف لملفات فاسدة مجربة عشوائيًا بعدد مدخلات موثق، وبناء نظيف من استنساخ جديد بأمر موثق واحد. كل معيار بدليل يفتحه مقيّم غريب: سجل قياس، أو تقرير معقّم نظيف، أو اختبار استرداد، أو سجل تكامل أخضر. معيار بلا دليل ادعاء، وادعاء في مشروع تخرج أنظمة لا يقبل.",
      "ترتيب البناء يتبع المخاطر لا الحماس: هيكل أهداف `CMake` واختبار فارغ أخضر في تكامل أولًا، ثم نواة منطق نقية قابلة للاختبار بلا ملفات ولا خيوط، ثم صيغة ملف بإصدار وتحليل دفاعي واختبارات فساد، ثم تزامن بمجمع محدود واختبارات ضغط تحت معقّم خيوط، ثم أداء بمحلّل ومعايير صادقة على البقعة الساخنة المسماة فقط، ثم تجريب عشوائي على المحلّل وتوثيق تشغيل وحدود. كل مرحلة تنتهي بدليل أخضر قبل التالية، فلا يتراكم نظام ضخم لم يعمل قط. ووثّق قراراتك الكبرى وثائق قصيرة: لماذا هذا التخطيط، ولماذا هذا القفل أو الذرّية، ولماذا هذه الصيغة والربط، ومتى تعيد النظر. قرارات موثقة بمعايير هي ما يميز مهندس أنظمة من كاتب شيفرة تعمل مصادفة.",
      "سلّم التقييم من مئة نقطة بأوزان معلنة قبل البدء: صحة المنتج وحدوده عشرون، والأداء والموضعية المقاسان خمس عشرة، والتزامن الخالي من السباقات خمس عشرة، والملفات والصيغة والتحليل الدفاعي خمس عشرة، والاختبار والمعقّمات والتجريب العشوائي عشرون، والبناء والحزم والتكامل والتوثيق خمس عشرة؛ المجموع مئة بالضبط. كل نقطة بدليل قابل للفحص، وخصومات صريحة للأخطاء القاتلة: سباق بيانات مثبت يخصم محور التزامن كله، ومنظر معلق أو فساد ذاكرة يخصم محور الاختبار والسلامة، وصيغة بلا إصدار أو كتابة تمزق عند انهيار تخصم محور الملفات، وبناء لا يعاد إنتاجه من استنساخ نظيف يخصم محور البناء. قيّم نفسك بصدق قبل التسليم، ورتّب سد الفجوات بأثر النقطة وكلفة الإصلاح، فالسلّم خريطة تحسين لا حكم قيمة.",
    ],
    explanationEn: [
      "Choose one product and commit to its boundaries strictly, because a capstone expanding to everything proves nothing. Option one is a concurrent log pipeline: receiving text records from files or standard input, parsing them defensively in a bounded thread pool, aggregating statistics race-free, and writing a report atomically, with backpressure when the queue fills and a declared drop-or-wait policy. Option two is a mini key-value store: put, get and delete commands, a locality-conscious in-memory index, and durable persistence in a versioned file format with atomic writing and restart recovery tolerating a torn last record. Both products are small in surface and deep in systems: every unit lesson appears in them as a real decision with a price, and that is the capstone's intent, not feature volume.",
      "Acceptance criteria are numbers declared before building and measured after, not delivery impressions. Examples adaptable to your machine and documented: processing a hundred thousand records in a time measured by repetition median on realistic-size data, peak memory within a declared limit under peak load, zero address, undefined-behavior and thread sanitizer reports across the full test suite, correct recovery after killing the process mid-write, clean rejection of fuzzed corrupt files with documented input count, and a clean build from a fresh clone with one documented command. Every criterion carries evidence a stranger evaluator can open: a measurement log, a clean sanitizer report, a recovery test, or a green CI log. A criterion without evidence is a claim, and claims are not accepted in a systems capstone.",
      "Build order follows risks, not enthusiasm: CMake target structure and an empty green test in CI first, then a pure logic core testable without files or threads, then a versioned file format with defensive parsing and corruption tests, then concurrency with a bounded pool and stress tests under the thread sanitizer, then performance with a profiler and honest benchmarks on the named hot spot only, then parser fuzzing and operations-and-limits documentation. Each stage ends with green evidence before the next, so no huge system accumulates that never worked. Document your major decisions in short records: why this layout, why this lock or atomic, why this format and linking, and when you revisit. Decisions documented by criteria are what distinguish a systems engineer from a writer of code that happens to work.",
      "The rubric is one hundred points with weights declared before starting: product correctness and boundaries twenty, measured performance and locality fifteen, race-free concurrency fifteen, files, format and defensive parsing fifteen, testing, sanitizers and fuzzing twenty, and build, packages, CI and documentation fifteen; the total exactly one hundred. Every point requires inspectable evidence, with explicit deductions for fatal faults: a proven data race deducts the whole concurrency axis, a dangling view or memory corruption deducts the testing and safety axis, an unversioned format or crash-tearing write deducts the files axis, and a build not reproducible from a clean clone deducts the build axis. Assess yourself honestly before delivery and order gap-closing by point impact and fix cost; the rubric is an improvement map, not a worth judgment.",
    ],
    sections: [
      {
        title: {
          ar: "حدود المنتج ومعمارية تفرض دروس الوحدة كلها",
          en: "Product boundaries and an architecture imposing every unit lesson",
        },
        paragraphs: {
          ar: [
            "اكتب حدود منتجك في صفحة قبل أي شيفرة: مدخلات ومخرجات، وأوامر أو صيغة سجلات، وحدود حجم وذاكرة وتزامن، وسياسة أخطاء وضغط عكسي، وما لا يفعله المنتج صراحة. خط أنابيب السجلات يعلن صيغة سجل وحقول إحصاء وسياسة طابور ممتلئ؛ مخزن المفتاح والقيمة يعلن أوامره وحدود مفتاح وقيمة وضمانات استرداد. حدود صريحة تمنع زحف ميزات يبتلع وقت الأنظمة العميق، وتجعل معايير القبول قابلة للقياس لأن المنتج معرف. وكل توسع لاحق قرار موثق بثمنه، لا انزلاق حماسي أثناء البناء يكسر معايير أعلنتها.",
            "المعمارية طبقات بحدود أهداف: نواة منطق نقية بلا ملفات ولا خيوط تختبر وحدها، وطبقة ملفات وصيغة بإصدار وتحليل دفاعي، وطبقة تزامن بمجمع محدود وطابور آمن، وواجهة أوامر رقيقة تعالج إدخالًا وتطبع نتائج. ملكية معلنة في كل طبقة، ومناظر قصيرة العمر عند حدود القراءة، وحالة مشتركة قليلة مغلقة الواجهة بقفل أو ذرّيات بحسب علاقة القيم. هذا التقسيم ليس تجميلًا: هو ما يجعل اختبار كل خطر معزولًا ممكنًا، ومعقّم الخيوط يفحص طبقة التزامن، والتجريب العشوائي يستهدف طبقة التحليل، والمحلّل يسمي بقعة ساخنة في طبقة بعينها. نظام بلا حدود طبقات يعطل كل أدواتك دفعة واحدة.",
          ],
          en: [
            "Write your product boundaries on one page before any code: inputs and outputs, commands or record format, size, memory and concurrency limits, error and backpressure policy, and what the product explicitly does not do. The log pipeline declares a record format, statistics fields and a full-queue policy; the key-value store declares its commands, key and value limits and recovery guarantees. Explicit boundaries prevent feature creep swallowing deep-systems time, and make acceptance criteria measurable because the product is defined. Every later expansion is a documented decision with its price, not enthusiastic drift during building breaking criteria you declared.",
            "The architecture is layers with target boundaries: a pure logic core without files or threads tested alone, a files layer with versioned format and defensive parsing, a concurrency layer with a bounded pool and safe queue, and a thin command interface handling input and printing results. Declared ownership in every layer, short-lived views at reading boundaries, and little shared state behind a closed interface with lock or atomics according to value relations. This division is not decoration: it makes testing each risk in isolation possible, the thread sanitizer examining the concurrency layer, fuzzing targeting the parsing layer, and the profiler naming a hot spot in one specific layer. A system without layer boundaries disables all your tools at once.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstddef>
#include <cstdint>
#include <string>
#include <string_view>

// Capstone skeleton shape: layered targets, declared limits.
//   core/      pure logic, no files, no threads, unit-tested
//   storage/   versioned format, defensive parse, atomic write
//   pipeline/  bounded pool, safe queue, backpressure policy
//   app/       thin command interface, input and output only

struct Limits {
    std::size_t maxRecordBytes = 64 * 1024;
    std::size_t maxQueueDepth = 4096;      // backpressure bound
    std::size_t workerThreads = 4;         // bounded pool
    std::size_t maxMemoryBytes = 256ull * 1024 * 1024;
};

// Product choice A: concurrent log pipeline.
//   Input records -> defensive parse -> aggregate statistics
//   -> atomic report write. Full queue: wait or drop, declared.
// Product choice B: mini key-value store.
//   put/get/delete -> in-memory index -> versioned durable
//   file, atomic replace, recovery tolerates torn last record.

struct RecordStats {
    std::uint64_t accepted = 0;
    std::uint64_t rejected = 0;   // corrupt input counted, not fatal
    std::uint64_t bytes = 0;
};

bool parseRecord(std::string_view line, RecordStats& stats) {
    if (line.size() > Limits{}.maxRecordBytes) {
        ++stats.rejected;
        return false;             // clean reject, located reason
    }
    ++stats.accepted;
    stats.bytes += line.size();
    return true;
}`,
          explanation: {
            ar: "هيكل طبقات بحدود منتج وحدود موارد معلنة ورفض نظيف للفاسد؛ كل طبقة تختبر خطرها معزولًا بأداته المناسبة.",
            en: "A layered skeleton with product boundaries, declared resource limits and clean corrupt rejection; each layer tests its risk in isolation with its right tool.",
          },
          expectedOutput:
            "Skeleton compiles as a unit; oversized records are rejected and counted, never crashing or allocating unboundedly.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حدود صارمة تثبت عمقًا لا ضيق أفق",
            en: "Note: strict boundaries prove depth, not narrow vision",
          },
          body: {
            ar: "منتج صغير السطح مكتمل الأنظمة — أداء وتزامن وملفات واختبار وبناء — أقوى دليل مهارة من منتج واسع الميزات هش في كل طبقة. العمق المقاس هو مشروع التخرج.",
            en: "A small-surface product complete in systems—performance, concurrency, files, testing and build—is stronger skill evidence than a feature-wide product fragile in every layer. Measured depth is the capstone.",
          },
        },
      },
      {
        title: {
          ar: "ترتيب بناء بالمخاطر ومعايير قبول مقاسة بأدلة",
          en: "Risk-ordered build and measurable acceptance criteria with evidence",
        },
        paragraphs: {
          ar: [
            "ابنِ بترتيب المخاطر وكل مرحلة بدليل أخضر: هيكل أهداف وتكامل واختبار فارغ، فنواة منطق باختبارات حدود، فصيغة ملف بإصدار وكتابة ذرّية واختبارات فساد واسترداد، فتزامن بمجمع محدود واختبارات ضغط تحت معقّم خيوط، فأداء بمحلّل ومعيار صادق على بقعة مسماة، فتجريب عشوائي على المحلّل وتوثيق تشغيل وحدود وقرارات. لا تبدأ مرحلة فوق مرحلة حمراء؛ نظام متراكم بلا أدلة مرحلية ينهار تشخيصه عند أول عطل غامض. واحتفظ بسجل أدلة جارٍ: أرقام قياس قبل وبعد، وتقارير معقّمات نظيفة، وعدد مدخلات تجريب، وسجلات تكامل خضراء، فتسليمك ملف أدلة لا عرض شرائح ادعاءات.",
            "معايير قبولك الرقمية تكيف مع جهازك وتوثق معه: زمن معالجة حجم معلن بوسيط تكرارات، وذاكرة قصوى تحت ذروة، وصفر تقارير معقّمات في المجموعة كاملة، واسترداد بعد قتل وسط كتابة، ورفض نظيف لفساد مجرب بعدد موثق، وبناء نظيف من استنساخ جديد بأمر واحد موثق. إن فشل معيار، فإما إصلاح سببي بدليل جديد أو تخفيض معيار بقرار موثق يشرح الثمن؛ ممنوع تخفيض صامت بعد القياس لتمرير التسليم. هذه الصرامة هي الفرق بين مشروع تخرج أنظمة ومشروع هواية كبير: أرقام معلنة قبلًا، وأدلة بعدًا، وقرارات موثقة بينهما.",
          ],
          en: [
            "Build in risk order, each stage with green evidence: target structure, CI and an empty test; then a logic core with boundary tests; then a versioned file format with atomic writing and corruption and recovery tests; then concurrency with a bounded pool and stress tests under the thread sanitizer; then performance with a profiler and honest benchmark on a named spot; then parser fuzzing and operations, limits and decision documentation. Never start a stage atop a red stage; a system accumulated without stage evidence collapses diagnostically at the first mysterious fault. Keep a running evidence log: before-and-after measurement numbers, clean sanitizer reports, fuzzing input counts, and green CI logs, so your delivery is an evidence file, not a claim slide deck.",
            "Your numeric acceptance criteria adapt to your machine and are documented with it: processing time for a declared volume by repetition median, peak memory under peak load, zero sanitizer reports across the full suite, recovery after a kill mid-write, clean rejection of fuzzed corruption with documented count, and a clean build from a fresh clone with one documented command. If a criterion fails, either a causal fix with new evidence or a criterion reduction by documented decision explaining the price; silent reduction after measurement to pass delivery is forbidden. This strictness is the difference between a systems capstone and a large hobby project: numbers declared before, evidence after, and documented decisions between them.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstddef>
#include <cstdint>
#include <iostream>
#include <string>

// Acceptance criteria: numbers declared before building,
// measured after, each with evidence a stranger can open.
struct Acceptance {
    std::size_t records = 100'000;        // declared volume
    double maxMedianMillis = 2000.0;      // adapt to your machine
    std::size_t maxMemoryMB = 256;        // peak under load
    int sanitizerReports = 0;             // ASan+UBSan+TSan clean
    std::size_t fuzzInputs = 1'000'000;   // documented count
    bool recoveryAfterKill = true;        // mid-write kill test
    bool cleanCloneBuild = true;          // one documented command
};

bool checkAcceptance(const Acceptance& target,
                     double measuredMedianMillis,
                     std::size_t measuredMemoryMB,
                     int measuredSanitizerReports) {
    bool ok = measuredMedianMillis <= target.maxMedianMillis &&
              measuredMemoryMB <= target.maxMemoryMB &&
              measuredSanitizerReports == target.sanitizerReports;
    std::cout << "median " << measuredMedianMillis << "ms / "
              << target.maxMedianMillis << "ms, memory "
              << measuredMemoryMB << "MB / " << target.maxMemoryMB
              << "MB, sanitizer reports "
              << measuredSanitizerReports << "\\n";
    // A failed criterion means causal fix with new evidence,
    // or documented criterion reduction. Never silent lowering
    // after measurement to pass delivery.
    return ok;
}`,
          explanation: {
            ar: "معايير قبول رقمية معلنة قبل البناء تقاس بعده بأدلة مفتوحة؛ فشلها إصلاح سببي أو تخفيض موثق، لا صمت ممرر.",
            en: "Numeric acceptance criteria declared before building and measured after with open evidence; failure means causal fix or documented reduction, not passing silence.",
          },
          expectedOutput:
            "A printed comparison of measured median, memory and sanitizer reports against declared targets, pass or fail without ambiguity.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا مرحلة فوق مرحلة حمراء",
            en: "Warning: no stage atop a red stage",
          },
          body: {
            ar: "بناء تزامن فوق نواة غير مختبرة أو أداء فوق فساد معقّمات يراكم غموضًا يستحيل تشخيصه. كل مرحلة بدليل أخضر قبل التالية، مهما ضغط الحماس أو الوقت.",
            en: "Building concurrency atop an untested core or performance atop sanitizer corruption accumulates undiagnosable mystery. Every stage with green evidence before the next, however enthusiasm or time presses.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم من مئة نقطة: أوزان ودليل وخصومات صريحة",
          en: "The 100-point rubric: weights, evidence and explicit deductions",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك بالسلّم التالي قبل التسليم، وامنح النقطة فقط بدليل يفتحه مقيّم غريب ويراه بنفسه: سجل قياس أو تقرير معقّم نظيف أو اختبار استرداد أو سجل تكامل أو وثيقة قرار. الأوزان: صحة المنتج وحدوده عشرون، والأداء والموضعية المقاسان خمس عشرة، والتزامن الخالي من السباقات خمس عشرة، والملفات والصيغة والتحليل الدفاعي خمس عشرة، والاختبار والمعقّمات والتجريب العشوائي عشرون، والبناء والحزم والتكامل والتوثيق خمس عشرة؛ المجموع مئة بالضبط. داخل كل محور وزّع النقاط على بنود الجدول المعلنة، فلا نقطة لمزاج ولا صفر لانطباع، وكل محور ناقص يقابله دليل غائب مسمى تستطيع سده.",
            "الخصومات الصريحة تعلن الأخطاء القاتلة التي لا يعوّضها جمال بقية المحاور: سباق بيانات مثبت بتقرير معقّم خيوط يخصم محور التزامن كله حتى إصلاح سببي وتقرير نظيف، ومنظر معلق أو فساد ذاكرة يخصم محور الاختبار والسلامة، وصيغة بلا إصدار أو كتابة تمزق بيانات عند انهيار تخصم محور الملفات، وبناء لا يعاد إنتاجه من استنساخ نظيف أو اعتماديات غير مثبتة تخصم محور البناء، ومعيار قبول خفض صامتًا بعد قياس يخصم محور الأداء والصدق معًا. بعد التقييم رتّب سد الفجوات بأثر النقطة وكلفة الإصلاح وخطورة الخطأ: سباق وفساد قبل تجميل أداء، واسترداد بيانات قبل ميزة إضافية. شارك نتيجتك وأدلتها؛ سلّم شفاف يحول مشروع تخرج إلى خريطة نمو مهني تالية.",
          ],
          en: [
            "Assess your project with the following rubric before delivery, granting a point only with evidence a stranger evaluator can open and see: a measurement log, a clean sanitizer report, a recovery test, a CI log or a decision document. The weights: product correctness and boundaries twenty, measured performance and locality fifteen, race-free concurrency fifteen, files, format and defensive parsing fifteen, testing, sanitizers and fuzzing twenty, and build, packages, CI and documentation fifteen; the total exactly one hundred. Inside each axis distribute points over the table's declared items, so no point rests on mood and no zero on impression, and every incomplete axis corresponds to a named missing evidence you can close.",
            "Explicit deductions declare fatal faults no beauty in other axes compensates: a proven data race in a thread-sanitizer report deducts the whole concurrency axis until a causal fix and clean report, a dangling view or memory corruption deducts the testing and safety axis, an unversioned format or crash-tearing write deducts the files axis, a build not reproducible from a clean clone or unpinned dependencies deduct the build axis, and an acceptance criterion silently lowered after measurement deducts performance and honesty together. After assessment, order gap-closing by point impact, fix cost and fault severity: races and corruption before performance cosmetics, data recovery before an extra feature. Share your result and its evidence; a transparent rubric turns a capstone into a next professional growth map.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <vector>

// Rubric self-assessment: evidence-linked, arithmetic shown.
struct Axis {
    std::string name;
    int weight;
    int earned;          // granted only with openable evidence
    std::string evidence;
};

int main() {
    std::vector<Axis> rubric = {
        {"product correctness", 20, 0, "boundary tests log"},
        {"performance/locality", 15, 0, "median benchmark log"},
        {"race-free concurrency", 15, 0, "clean TSan report"},
        {"files/format/defense", 15, 0, "recovery + fuzz log"},
        {"testing/sanitizers/fuzz", 20, 0, "CI + sanitizer logs"},
        {"build/packages/CI/docs", 15, 0, "clean-clone build log"},
    };
    int weightSum = 0;
    int earnedSum = 0;
    for (const Axis& axis : rubric) {
        weightSum += axis.weight;
        earnedSum += axis.earned;
        std::cout << axis.name << ": " << axis.earned << "/"
                  << axis.weight << " evidence: "
                  << axis.evidence << "\\n";
    }
    std::cout << "weights sum: " << weightSum << " (must be 100)\\n";
    std::cout << "earned: " << earnedSum << "/100\\n";
    // Fill earned honestly per axis before delivery. Fatal
    // deductions: proven race, dangling view, unversioned
    // format, non-reproducible build, silently lowered bar.
    return weightSum == 100 ? 0 : 1;
}`,
          explanation: {
            ar: "تقييم ذاتي مرتبط بدليل لكل محور وحساب أوزان ظاهر مجموعه مئة؛ نقاط بلا دليل مفتوح لا تمنح مهما بدا المشروع جميلًا.",
            en: "Evidence-linked self-assessment per axis with visible weight arithmetic summing to one hundred; points without openable evidence are never granted however beautiful the project looks.",
          },
          expectedOutput:
            `product correctness: 0/20 evidence: boundary tests log
performance/locality: 0/15 evidence: median benchmark log
race-free concurrency: 0/15 evidence: clean TSan report
files/format/defense: 0/15 evidence: recovery + fuzz log
testing/sanitizers/fuzz: 0/20 evidence: CI + sanitizer logs
build/packages/CI/docs: 0/15 evidence: clean-clone build log
weights sum: 100 (must be 100)
earned: 0/100`,
        },
        table: {
          title: {
            ar: "جدول سلّم التقييم: محور ووزن ودليل مطلوب وخصم صريح",
            en: "Rubric table: axis, weight, required evidence and explicit deduction",
          },
          headers: {
            ar: [
              "المحور والوزن",
              "الدليل المطلوب لكل نقطة",
              "خصم صريح",
              "معيار قبول مقاس",
            ],
            en: [
              "Axis and weight",
              "Evidence required per point",
              "Explicit deduction",
              "Measurable acceptance criterion",
            ],
          },
          rows: [
            {
              cellsAr: [
                "صحة المنتج وحدوده — ٢٠",
                "اختبارات حدود ومسارات خطأ ووثيقة حدود منتج",
                "ميزات زاحفة بلا حدود معلنة تخفض المحور",
                "كل أمر أو سجل معرف يعمل أو يرفض نظيفًا",
              ],
              cellsEn: [
                "Product correctness and boundaries — 20",
                "Boundary and error-path tests, product-boundaries document",
                "Creeping features without declared boundaries reduce the axis",
                "Every defined command or record works or rejects cleanly",
              ],
            },
            {
              cellsAr: [
                "الأداء والموضعية — ١٥",
                "سجل محلّل ومعيار وسيط قبل وبعد على حجم واقعي",
                "معيار خفض صامتًا بعد قياس يخصم المحور",
                "زمن وذاكرة قصوى ضمن حدين معلنين موثقين",
              ],
              cellsEn: [
                "Performance and locality — 15",
                "Profiler log and median benchmark before/after at realistic volume",
                "Criterion silently lowered after measurement deducts the axis",
                "Time and peak memory within two declared documented limits",
              ],
            },
            {
              cellsAr: [
                "تزامن خالٍ من السباقات — ١٥",
                "تقرير معقّم خيوط نظيف واختبارات ضغط حتمية النتائج",
                "سباق مثبت يخصم المحور كله حتى إصلاح وتقرير نظيف",
                "نتائج ضغط متطابقة عبر تشغيلات متكررة موثقة",
              ],
              cellsEn: [
                "Race-free concurrency — 15",
                "Clean thread-sanitizer report and deterministic stress tests",
                "Proven race deducts the whole axis until fix and clean report",
                "Identical stress results across documented repeated runs",
              ],
            },
            {
              cellsAr: [
                "ملفات وصيغة وتحليل دفاعي — ١٥",
                "صيغة بإصدار واختبار استرداد وسجل تجريب فساد",
                "صيغة بلا إصدار أو كتابة ممزقة تخصم المحور",
                "استرداد بعد قتل وسط كتابة ورفض نظيف لفساد مجرب",
              ],
              cellsEn: [
                "Files, format and defensive parsing — 15",
                "Versioned format, recovery test and corruption-fuzz log",
                "Unversioned format or tearing write deducts the axis",
                "Recovery after mid-write kill and clean fuzzed-corruption rejection",
              ],
            },
            {
              cellsAr: [
                "اختبار ومعقّمات وتجريب — ٢٠",
                "سجلات تكامل ومعقّمات نظيفة وعدد مدخلات تجريب",
                "منظر معلق أو فساد ذاكرة يخصم المحور",
                "صفر تقارير معقّمات في المجموعة كاملة",
              ],
              cellsEn: [
                "Testing, sanitizers and fuzzing — 20",
                "CI logs, clean sanitizer reports and fuzz input count",
                "Dangling view or memory corruption deducts the axis",
                "Zero sanitizer reports across the full suite",
              ],
            },
            {
              cellsAr: [
                "بناء وحزم وتكامل وتوثيق — ١٥",
                "سجل بناء استنساخ نظيف وبيان اعتماديات ووثائق قرار",
                "بناء غير قابل لإعادة الإنتاج يخصم المحور",
                "بناء واختبار بأمر موثق واحد من استنساخ جديد",
              ],
              cellsEn: [
                "Build, packages, CI and documentation — 15",
                "Clean-clone build log, dependency manifest and decision documents",
                "Non-reproducible build deducts the axis",
                "Build and test by one documented command from a fresh clone",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نقطة بلا دليل ادعاء لا تقييم",
            en: "Warning: a point without evidence is a claim, not assessment",
          },
          body: {
            ar: "امنح كل نقطة بدليل يفتحه مقيّم غريب: سجل أو تقرير أو اختبار أو وثيقة قرار. مشروع أنظمة يقاس بأدلته المقاسة، والخصومات الصريحة تحمي السلّم من تجميل أخطاء قاتلة.",
            en: "Grant every point with evidence a stranger evaluator can open: a log, report, test or decision document. A systems project is measured by its measured evidence, and explicit deductions protect the rubric from cosmetics over fatal faults.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "زحف ميزات يبتلع عمق الأنظمة",
          en: "Feature creep swallowing systems depth",
        },
        body: {
          ar: "منتج واسع هش في كل طبقة أضعف من منتج صغير مكتمل أداء وتزامنًا وملفات واختبارًا وبناء. حدود صارمة معلنة وكل توسع قرار موثق بثمنه.",
          en: "A wide product fragile in every layer is weaker than a small product complete in performance, concurrency, files, testing and build. Strict declared boundaries, and every expansion a documented decision with its price.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخفيض معايير قبول صامتًا بعد قياس فاشل",
          en: "Silently lowering acceptance criteria after failed measurement",
        },
        body: {
          ar: "معيار يخفض بعد القياس لتمرير تسليم يدمر صدق المشروع كله. إصلاح سببي بدليل جديد أو تخفيض موثق يشرح الثمن؛ الصمت ممنوع.",
          en: "A criterion lowered after measurement to pass delivery destroys the whole project's honesty. A causal fix with new evidence or a documented reduction explaining the price; silence is forbidden.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تسليم بلا ملف أدلة قابل للفحص",
          en: "Delivery without an inspectable evidence file",
        },
        body: {
          ar: "سجلات قياس وتقارير معقّمات نظيفة واختبارات استرداد وسجلات تكامل ووثائق قرار هي التسليم الحقيقي. شيفرة تعمل على جهازك وحدها ادعاء لا إثبات.",
          en: "Measurement logs, clean sanitizer reports, recovery tests, CI logs and decision documents are the real delivery. Code working only on your machine is a claim, not proof.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ابنِ المشروع بمراحل أدلة خضراء",
          en: "Exercise 1: build the project in green-evidence stages",
        },
        prompt: {
          ar: "نفّذ منتجك المختار بمراحل المخاطر الست في الدرس، واحتفظ بسجل أدلة لكل مرحلة: هيكل وتكامل، نواة واختبارات، صيغة واسترداد، تزامن ومعقّم خيوط، أداء مقاس، تجريب وتوثيق.",
          en: "Execute your chosen product in the lesson's six risk stages, keeping an evidence log per stage: structure and CI, core and tests, format and recovery, concurrency and thread sanitizer, measured performance, fuzzing and documentation.",
        },
        requirements: {
          ar: [
            "لا مرحلة تبدأ فوق مرحلة حمراء؛ كل مرحلة تنتهي بدليل أخضر مسجل بتاريخ ونتيجة.",
            "معايير قبول رقمية معلنة قبل مرحلة الأداء، مقاسة بوسيط وذاكرة قصوى موثقين.",
            "سجل أدلة نهائي يفتحه مقيّم غريب: قياسات وتقارير نظيفة واسترداد وتكامل وقرارات.",
          ],
          en: [
            "No stage starts atop a red stage; each stage ends with dated green evidence and result.",
            "Numeric acceptance criteria declared before the performance stage, measured by documented median and peak memory.",
            "A final evidence log a stranger evaluator can open: measurements, clean reports, recovery, CI and decisions.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر هيكل أهداف واختبار فارغ أخضر في تكامل؛ زخم الأدلة الخضراء المبكر يحمي المشروع من تراكم غموض قاتل لاحقًا.",
          en: "Start with the smallest target structure and an empty green test in CI; early green-evidence momentum protects the project from later fatal mystery accumulation.",
        },
        solution: {
          language: "cpp",
          code: `// Stage evidence log shape (kept in the project repo):
// Stage 1 structure/CI: clean-clone build green, date, log link
// Stage 2 core logic: boundary tests green, coverage of
//   empty/single/limit/corrupt/error paths listed
// Stage 3 format/recovery: versioned format, atomic write,
//   kill-mid-write recovery test green, corrupt files rejected
// Stage 4 concurrency: bounded pool, stress results identical
//   across repeated runs, TSan report clean and attached
// Stage 5 performance: profiler named hot spot, median
//   before/after at declared volume, peak memory recorded
// Stage 6 fuzz/docs: fuzz input count and duration, crashes
//   fixed as regression tests, operations and limits written
// Delivery = code + this evidence log + decision documents.`,
          explanation: {
            ar: "مراحل مخاطر بأدلة خضراء مسجلة تحول مشروعًا ضخمًا مخيفًا إلى سلسلة إثباتات صغيرة، كل منها يحرس التالية.",
            en: "Risk stages with recorded green evidence turn a frightening huge project into a chain of small proofs, each guarding the next.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قيّم نفسك بالسلّم وسد الفجوات",
          en: "Exercise 2: assess yourself with the rubric and close gaps",
        },
        prompt: {
          ar: "طبّق سلّم المئة نقطة على مشروعك بصدق: نقاط بدليل مفتوح فقط، وخصومات صريحة مطبقة، وخطة سد فجوات مرتبة بأثر النقطة وكلفة الإصلاح وخطورة الخطأ، ثم نفّذ أعلى بندين وأعد التقييم.",
          en: "Apply the 100-point rubric to your project honestly: points only with openable evidence, explicit deductions applied, and a gap-closing plan ordered by point impact, fix cost and fault severity, then execute the top two items and reassess.",
        },
        requirements: {
          ar: [
            "جدول محاور بأوزان مجموعها مئة ونقاط مكتسبة ودليل كل محور مسمى برابط أو سجل.",
            "خصومات قاتلة مطبقة بلا تجميل: سباق أو معلق أو صيغة بلا إصدار أو بناء غير قابل لإعادة إنتاج.",
            "خطة سد مرتبة بمالك وتاريخ، وإعادة تقييم بعد تنفيذ أعلى بندين بأدلة جديدة.",
          ],
          en: [
            "An axis table with weights summing to one hundred, earned points and each axis's evidence named by link or log.",
            "Fatal deductions applied without cosmetics: race, dangling view, unversioned format or non-reproducible build.",
            "An ordered closing plan with owner and date, and reassessment after executing the top two items with new evidence.",
          ],
        },
        hint: {
          ar: "قيّم كأنك مقيّم غريب لا يعرف نياتك: ما لا دليل مفتوح له صفر مؤقت حتى تنتج دليله، وهذا الصفر نفسه خطة عملك التالية.",
          en: "Assess as a stranger evaluator who does not know your intentions: whatever has no openable evidence is a temporary zero until you produce its evidence, and that zero itself is your next work plan.",
        },
        solution: {
          language: "cpp",
          code: `// Self-assessment shape (evidence-linked, honest zeros):
// product 20: earned __ evidence: boundary tests + limits doc
// performance 15: earned __ evidence: median log before/after
// concurrency 15: earned __ evidence: clean TSan report
// files 15: earned __ evidence: recovery + fuzz corruption log
// testing 20: earned __ evidence: CI + sanitizer clean logs
// build/docs 15: earned __ evidence: clean-clone build log
// weights sum check: 20+15+15+15+20+15 = 100 exactly
// Fatal deductions applied first, before any cosmetics:
// proven race / dangling view / unversioned format /
// non-reproducible build / silently lowered criterion.
// Gap plan ordered by impact x severity / fix cost, with
// owner and date; reassess after top two items with new
// evidence attached. Rubric as growth map, not worth verdict.`,
          explanation: {
            ar: "تقييم غريب العين بنقاط دليل فقط وخصومات قاتلة أولًا وخطة سد مرتبة؛ هكذا يتحول سلّم مشروع تخرج إلى نمو مهني تالٍ.",
            en: "Stranger-eyed assessment with evidence-only points, fatal deductions first and an ordered closing plan; that is how a capstone rubric becomes next professional growth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منتج واحد بحدود صارمة — خط أنابيب سجلات متزامن أو مخزن مفتاح وقيمة دائم — عمقه الأنظمة المقاسة لا حجم ميزاته.",
      "معايير قبول رقمية معلنة قبل البناء ومقاسة بعده بأدلة مفتوحة، وتخفيضها الصامت بعد فشل ممنوع.",
      "ترتيب بناء بالمخاطر وكل مرحلة بدليل أخضر: هيكل ونواة وصيغة وتزامن وأداء وتجريب وتوثيق.",
      "سلّم مئة نقطة بأوزان معلنة ودليل لكل نقطة وخصومات قاتلة صريحة لسباق ومعلق وصيغة بلا إصدار وبناء غير قابل لإعادة إنتاج.",
      "تسليمك ملف أدلة وقرارات موثقة بمعايير، لا شيفرة تعمل على جهازك وحدها وادعاءات انطباع.",
    ],
    takeawaysEn: [
      "One product with strict boundaries—a concurrent log pipeline or durable key-value store—whose depth is measured systems, not feature volume.",
      "Numeric acceptance criteria declared before building and measured after with open evidence, whose silent lowering after failure is forbidden.",
      "Risk-ordered building with green evidence per stage: structure, core, format, concurrency, performance, fuzzing and documentation.",
      "A 100-point rubric with declared weights, evidence per point and explicit fatal deductions for races, dangling views, unversioned formats and non-reproducible builds.",
      "Your delivery is an evidence file and criteria-documented decisions, not code working only on your machine and impression claims.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول: أرقام معلنة قبل البناء تقاس بعده بأدلة مفتوحة، تحدد نجاح المنتج بلا انطباعات تسليم.",
          en: "Acceptance criteria: numbers declared before building and measured after with open evidence, defining product success without delivery impressions.",
        },
      },
      {
        term: "Backpressure",
        definition: {
          ar: "ضغط عكسي: سياسة معلنة عند امتلاء طابور أو تجاوز حد، انتظار أو رفض أو إسقاط، تمنع فيضان ذاكرة وانهيارًا صامتًا.",
          en: "Backpressure: a declared policy when a queue fills or a limit is exceeded—wait, reject or drop—preventing memory flood and silent collapse.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم: أوزان محاور مجموعها مئة ودليل مطلوب لكل نقطة وخصومات صريحة، يجعل الجودة قابلة للقياس والمناقشة.",
          en: "Rubric: axis weights summing to one hundred, evidence required per point and explicit deductions, making quality measurable and discussable.",
        },
      },
      {
        term: "Evidence Log",
        definition: {
          ar: "سجل أدلة: قياسات وتقارير معقّمات واختبارات استرداد وسجلات تكامل وقرارات، يفتحها مقيّم غريب فيتحقق بنفسه.",
          en: "Evidence log: measurements, sanitizer reports, recovery tests, CI logs and decisions that a stranger evaluator opens and verifies personally.",
        },
      },
      {
        term: "Durable Persistence",
        definition: {
          ar: "حفظ دائم: كتابة ذرّية بصيغة بإصدار واسترداد يتحمل انهيارًا وسط كتابة، فلا تضيع بيانات ولا تمزق صامتًا.",
          en: "Durable persistence: atomic writing in a versioned format with recovery tolerating a mid-write crash, so data is neither lost nor silently torn.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-capstone-systems-app-demo.js
// Rubric calculator: weights must sum to exactly 100, points
// require evidence, fatal deductions apply before cosmetics.

const rubric = [
  { axis: "product correctness", weight: 20, earned: 18,
    evidence: "boundary tests log" },
  { axis: "performance/locality", weight: 15, earned: 12,
    evidence: "median benchmark log" },
  { axis: "race-free concurrency", weight: 15, earned: 15,
    evidence: "clean TSan report" },
  { axis: "files/format/defense", weight: 15, earned: 13,
    evidence: "recovery + fuzz log" },
  { axis: "testing/sanitizers/fuzz", weight: 20, earned: 17,
    evidence: "CI + sanitizer logs" },
  { axis: "build/packages/CI/docs", weight: 15, earned: 14,
    evidence: "clean-clone build log" },
];

const weightSum = rubric.reduce((sum, a) => sum + a.weight, 0);
if (weightSum !== 100) {
  throw new Error("Rubric weights must sum to 100, got " + weightSum);
}

function assess(rubric, fatalFaults) {
  let total = 0;
  for (const axis of rubric) {
    if (!axis.evidence) {
      console.log(axis.axis + ": 0 (no evidence, no points)");
      continue;
    }
    if (axis.earned > axis.weight) {
      throw new Error(axis.axis + " earned exceeds weight");
    }
    total += axis.earned;
    console.log(axis.axis + ": " + axis.earned + "/" +
      axis.weight + " [" + axis.evidence + "]");
  }
  for (const fault of fatalFaults) {
    console.log("FATAL DEDUCTION: " + fault);
  }
  return total;
}

console.log("weights sum:", weightSum);
const total = assess(rubric, []);
console.log("total:", total + "/100");
console.log("Fatal faults deduct whole axes first: proven race,");
console.log("dangling view, unversioned format, non-reproducible");
console.log("build, silently lowered acceptance criterion.");
console.log("Gap plan: order by impact and severity over fix cost.");`,
    quiz: [
      {
        questionAr:
          "أوزان سلّم المشروع: صحة عشرون وأداء خمس عشرة وتزامن خمس عشرة وملفات خمس عشرة واختبار عشرون وبناء خمس عشرة. ما المجموع وقاعدة منح النقطة؟",
        questionEn:
          "The project rubric weights: correctness twenty, performance fifteen, concurrency fifteen, files fifteen, testing twenty, build fifteen. What is the total and the point-granting rule?",
        optionsAr: [
          "المجموع خمس وتسعون والنقاط بانطباع المقيّم العام",
          "المجموع مئة وعشرة والنقاط بنية الفريق الحسنة",
          "المجموع مئة بالضبط، وكل نقطة بدليل قابل للفحص يفتحه مقيّم غريب لا بادعاء تقرير",
          "المجموع مئة، ونقطة بوجود إعداد مكتوب حتى لو لم يعمل",
        ],
        optionsEn: [
          "The total is ninety-five and points rest on the evaluator's general impression",
          "The total is one hundred ten and points rest on team goodwill",
          "The total is exactly one hundred, and every point requires inspectable evidence a stranger evaluator can open, not a report claim",
          "The total is one hundred, and a point rests on a written setting existing even if it does not work",
        ],
        answer: 2,
        explanationAr:
          "الأوزان مصممة لتجمع مئة بالضبط، وكل نقطة مشروطة بدليل — سجل أو تقرير أو اختبار أو وثيقة قرار — فالتقييم قابل للمناقشة والتحسين لا مزاجي.",
        explanationEn:
          "The weights are designed to sum to exactly one hundred, and every point is conditioned on evidence—a log, report, test or decision document—so assessment is discussable and improvable, not mood-based.",
      },
      {
        questionAr:
          "مشروعك سريع وجميل لكن تقرير معقّم الخيوط أثبت سباق بيانات في تجميع الإحصاءات. كيف يقيّم السلّم ذلك؟",
        questionEn:
          "Your project is fast and beautiful but the thread-sanitizer report proved a data race in statistics aggregation. How does the rubric assess that?",
        optionsAr: [
          "خصم صريح يخصم محور التزامن كله حتى إصلاح سببي وتقرير نظيف، ولا يعوّضه جمال بقية المحاور",
          "خصم نقطة واحدة لأن السباق نادر الظهور",
          "لا خصم ما دامت النتائج تبدو صحيحة غالبًا",
          "تعويض كامل من محور الأداء السريع",
        ],
        optionsEn: [
          "An explicit deduction deducting the whole concurrency axis until a causal fix and clean report, uncompensated by other axes' beauty",
          "A one-point deduction because the race rarely appears",
          "No deduction while results usually look correct",
          "Full compensation from the fast performance axis",
        ],
        answer: 0,
        explanationAr:
          "سباق مثبت سلوك غير معرّف وخطأ قاتل في نظام متزامن؛ الخصم الصريح يمنع تجميله بسرعة أو جمال، والإصلاح السببي وحده يعيد المحور.",
        explanationEn:
          "A proven race is undefined behavior and a fatal fault in a concurrent system; the explicit deduction prevents cosmetics by speed or beauty, and only a causal fix restores the axis.",
      },
      {
        questionAr:
          "معيار قبولك زمن معالجة معلن، والقياس الصادق أظهر تجاوزه بضعف. ما التصرف المهني قبل التسليم؟",
        questionEn:
          "Your acceptance criterion is a declared processing time, and honest measurement showed double it. What is the professional action before delivery?",
        optionsAr: [
          "تخفيض المعيار صامتًا حتى يمر القياس",
          "إصلاح سببي بمحلّل يسمي البقعة الساخنة وقياس جديد، أو تخفيض معيار بقرار موثق يشرح الثمن؛ الصمت ممنوع",
          "قياس بناء تصحيح بطيء ثم إعلان تحسن نسبي",
          "حذف المعيار من وثائق التسليم نهائيًا",
        ],
        optionsEn: [
          "Silently lowering the criterion until measurement passes",
          "A causal fix with a profiler naming the hot spot and new measurement, or criterion reduction by documented decision explaining the price; silence is forbidden",
          "Timing a slow debug build then announcing relative improvement",
          "Deleting the criterion from delivery documents entirely",
        ],
        answer: 1,
        explanationAr:
          "معايير معلنة قبلًا وأدلة بعدًا وقرارات موثقة بينهما؛ تخفيض صامت يدمر صدق المشروع كله مهما كانت شيفرته جيدة.",
        explanationEn:
          "Criteria declared before, evidence after, and documented decisions between them; silent lowering destroys the whole project's honesty however good its code.",
      },
      {
        questionAr:
          "فريق يبدأ مشروع التخرج بتزامن معقد وأداء متقدم قبل نواة مختبرة أو هيكل بناء أخضر. ما خلل الترتيب؟",
        questionEn:
          "A team starts the capstone with complex concurrency and advanced performance before a tested core or green build structure. What is the ordering flaw?",
        optionsAr: [
          "لا خلل؛ الأصعب أولًا دائمًا أفضل",
          "الخلل جمالي فقط في ترتيب الملفات",
          "التزامن يجب أن يسبق أي اختبار دائمًا",
          "بناء فوق مراحل حمراء يراكم غموضًا يستحيل تشخيصه؛ ترتيب المخاطر يبدأ هيكلًا ونواة وصيغة بأدلة خضراء ثم تزامنًا وأداء",
        ],
        optionsEn: [
          "No flaw; hardest first is always best",
          "The flaw is only aesthetic file ordering",
          "Concurrency must always precede any testing",
          "Building atop red stages accumulates undiagnosable mystery; risk order starts with structure, core and format with green evidence, then concurrency and performance",
        ],
        answer: 3,
        explanationAr:
          "كل مرحلة بدليل أخضر تحرس التالية؛ تزامن فوق نواة غير مختبرة يجعل كل عطل لغز طبقات متداخلة لا يفكها إلا إعادة بناء من الأساس.",
        explanationEn:
          "Each stage with green evidence guards the next; concurrency atop an untested core makes every fault a layered mystery only rebuilding from the foundation can untangle.",
      },
    ],
  },
];
