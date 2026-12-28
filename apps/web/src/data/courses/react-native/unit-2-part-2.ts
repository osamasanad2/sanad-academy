import type { CourseLesson } from "@/data/course-types";

export const reactNativeUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "react-native-native-modules-bridging",
    titleAr:
      "الوحدات الأصلية والجسر في `React Native`: متى تحتاج شيفرة أصلية و`TurboModules` وواجهة `Expo Modules` وإضافات الإعداد",
    titleEn:
      "Native modules and bridging in React Native: when native code is needed, TurboModules, the Expo Modules API and config plugins",
    summaryAr:
      "أغلب تطبيقات `React Native` لا تحتاج شيفرة أصلية خاصة، لكن معرفة متى تحتاجها وكيف تبنيها بأمان تفصل مطورًا محترفًا عن من يثبّت مكتبات عشوائية حتى ينكسر البناء. يرسم هذا الدرس حدود الحاجة بصدق: واجهة برمجة منصة غير مكشوفة، أو أداء حساس لا يبلغه `JavaScript`، أو تكامل عتاد خاص، مقابل وهم أن كل شيء أسرع أصليًا. نشرح المعمارية الجديدة (`New Architecture`) و`TurboModules` وتوليد الشيفرة (`Codegen`) من مواصفة مكتوبة الأنواع، وواجهة `Expo Modules API` العملية بكتابة `Swift` و`Kotlin` بواجهة معلنة، وإضافات الإعداد (`Config Plugins`) التي تعدّل مشروعي `iOS` و`Android` المولّدين دون لمسهما يدويًا. ونعالج فروق المنصتين بلا تجميل: أذونات وسلوك خلفية ودورات حياة مختلفة، واختبار على أجهزة حقيقية، وصيانة بناء أصلي عبر تحديثات `Expo` و`React Native` بوصفها تكلفة دائمة لا حدثًا واحدًا.",
    summaryEn:
      "Most React Native apps need no custom native code, but knowing when they do and how to build it safely separates a professional from someone installing random libraries until the build breaks. This lesson honestly draws the need boundary: an unexposed platform API, performance-sensitive work JavaScript cannot reach, or special hardware integration, versus the illusion that everything is faster natively. We explain the New Architecture, TurboModules and codegen from a typed specification, the practical Expo Modules API writing Swift and Kotlin behind a declared interface, and config plugins modifying generated iOS and Android projects without hand-editing them. We treat platform differences without cosmetics: differing permissions, background behavior and lifecycles, testing on real devices, and maintaining a native build across Expo and React Native updates as a permanent cost, not a one-time event.",
    duration: "120 دقيقة",
    source: "https://docs.expo.dev/modules/overview/",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: الأنواع الصارمة هي مواصفة الوحدة الأصلية التي يولّد منها الجسر.",
      "إتمام الوحدة الأولى ودروس هذه الوحدة السابقة: بناء `Expo` التطويري (`Development Build`) شرط أي شيفرة أصلية خاصة.",
      "لا حاجة لخبرة `Swift` أو `Kotlin` عميقة؛ ستقرأ شيفرة أصلية صغيرة وتفهم عقدها، والتعمق مسار لاحق.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: strict types are the native module specification the bridge generates from.",
      "Unit 1 and earlier lessons of this unit completed: an Expo development build is prerequisite for any custom native code.",
      "No deep Swift or Kotlin experience needed; you will read small native code and understand its contract, depth is a later path.",
    ],
    objectivesAr: [
      "الحكم بصدق متى تحتاج شيفرة أصلية خاصة ومتى تكفي مكتبة موجودة أو حل `JavaScript` خالص.",
      "شرح `TurboModules` وتوليد الشيفرة من مواصفة مكتوبة الأنواع في المعمارية الجديدة وحدوده.",
      "كتابة وحدة `Expo Modules` صغيرة بواجهة معلنة ودالة غير متزامنة وحدث، مع بديل آمن عند غيابها.",
      "كتابة إضافة إعداد (`Config Plugin`) تعدّل المشروع المولّد دون لمس ملفات أصلية يدويًا.",
      "معالجة فروق `iOS` و`Android` في الأذونات والخلفية ودورة الحياة باختبار أجهزة حقيقية لا افتراضات.",
    ],
    objectivesEn: [
      "Judge honestly when custom native code is needed and when an existing library or pure JavaScript solution suffices.",
      "Explain TurboModules and codegen from a typed specification in the New Architecture and its limits.",
      "Write a small Expo Module with a declared interface, async function and event, with a safe fallback when absent.",
      "Write a config plugin modifying the generated project without hand-editing native files.",
      "Handle iOS and Android differences in permissions, background and lifecycle with real-device testing, not assumptions.",
    ],
    explanationAr: [
      "أول قرار مهني هو عدم كتابة شيفرة أصلية. منظومة `Expo` و`React Native` تغطي الكاميرا والموقع والإشعارات والتخزين الآمن والملفات والشبكة بمكتبات مصانة مختبرة على منصتين؛ إعادة بنائها بنفسك دين صيانة بلا مكسب. تحتاج شيفرة أصلية خاصة حين توجد **واجهة منصة غير مكشوفة** تحتاجها ميزتك فعلًا، أو **عتاد خاص** كقارئ بطاقات أو طابعة معينة بمكتبة مورد، أو **أداء حساس** مثبت بقياس لا بانطباع، كمعالجة صور ثقيلة أو صوت منخفض التأخير. وحتى عندها اسأل إن كانت مكتبة مجتمع مصانة تغطيها، وقيّم صيانتها وترخيصها وتوافقها مع المعمارية الجديدة قبل تبنيها. كل وحدة أصلية تملكها تعني بناءً تطويريًا خاصًا، واختبار منصتين، وتحديثات عند كل قفزة إصدار؛ تكلفة دائمة يجب أن تشتري قيمة حقيقية.",
      "المعمارية الجديدة (`New Architecture`) غيّرت الجسر جذريًا. الجسر القديم مرّر رسائل `JSON` غير متزامنة مجمعة بين `JavaScript` والأصلي، فكان كل نداء رحلة تسلسل وانتظار. `TurboModules` وحدات أصلية تُحمّل كسولًا عند الحاجة وتُستدعى عبر `JSI` مباشرة بلا تسلسل `JSON`، مع **توليد شيفرة** (`Codegen`) من مواصفة `TypeScript` مكتوبة الأنواع تنتج واجهات `C++` و`Java`/`Objective-C` متوافقة، فيصبح اختلاف الأنواع خطأ بناء لا انهيار تشغيل. ومحرك التصيير `Fabric` يطبق المنطق نفسه على المكونات. عمليًا يعني هذا نداءات أسرع ومتزامنة عند الحاجة وأنواعًا مبرهنة، لكنه لا يعني أن منطق عملك يجب أن يهاجر أصليًا؛ السرعة في الجسر لا تبرر نقل منطق يسهل اختباره في `TypeScript` إلى لغتين أصليتين تصعب صيانتهما.",
      "واجهة `Expo Modules API` هي الطريق العملي لأغلب الفرق: تعرّف وحدة بـ`Swift` على `iOS` و`Kotlin` على `Android` بواجهة معلنة من دوال وخصائص وأحداث، وتولّد المنظومة الربط، وتستهلكها من `TypeScript` بأنواع تعرّفها أنت. تبني بناءً تطويريًا (`Development Build`) يتضمن وحدتك، فلا تعمل في `Expo Go` العام، وهذا متوقع لا عطل. صمّم واجهة الوحدة ضيقة وصادقة: دوال قليلة بأنواع بسيطة قابلة للتسلسل، وأخطاء مميزة، وأحداث للأشياء المتدفقة، وبديل `JavaScript` أو رسالة واضحة عند غياب الوحدة في بيئة لا تدعمها. ولا تسرّب تفاصيل منصة إلى واجهة `TypeScript` إلا حيث تختلف المنصتان فعلًا وتحتاج الواجهة معرفة الفرق.",
      "إضافات الإعداد (`Config Plugins`) تحل مشكلة المشروع المولّد: مجلدا `ios` و`android` في سير عمل `Expo` المدار يُولّدان من إعداد، وتعديلهما يدويًا يضيع عند إعادة التوليد. الإضافة شيفرة `JavaScript` تعدّل الإعداد والملفات المولّدة برمجيًا وقت البناء المسبق (`Prebuild`): إذن في `AndroidManifest`، أو وصف استخدام في `Info.plist`، أو إعداد مكتبة أصلية. اكتبها صغيرة حتمية مختبرة، لأن خطأها يكسر بناء كل مطور. وفروق المنصتين حقيقة لا تجمّل: نموذج أذونات مختلف، وقيود خلفية أشد على `iOS`، وسلوك إشعارات وبطارية يختلف بمصنّع `Android`. القاعدة: جرّد المشترك، واعزل المختلف خلف واجهة صريحة، واختبر على أجهزة حقيقية من المنصتين قبل أي وعد للمستخدم. من جاء من `Flutter` يعرف قنوات المنصة (`Platform Channels`)؛ الفكرة واحدة والأنواع هنا أشد بفضل توليد الشيفرة.",
    ],
    explanationEn: [
      "The first professional decision is not writing native code. The Expo and React Native ecosystem covers camera, location, notifications, secure storage, files and networking with maintained libraries tested on two platforms; rebuilding them yourself is maintenance debt with no gain. You need custom native code when an **unexposed platform API** your feature truly needs exists, or **special hardware** like a card reader or specific printer with a vendor library, or **sensitive performance** proven by measurement not impression, like heavy image processing or low-latency audio. Even then ask whether a maintained community library covers it, evaluating maintenance, license and New Architecture compatibility before adopting. Every native module you own means a custom development build, two-platform testing, and updates at every version jump; a permanent cost that must buy real value.",
      "The New Architecture changed the bridge fundamentally. The old bridge passed batched async JSON messages between JavaScript and native, so every call was a serialization trip and wait. TurboModules are native modules loaded lazily on demand and called via JSI directly without JSON serialization, with **codegen** from a typed TypeScript specification producing matching C++ and Java/Objective-C interfaces, making type mismatch a build error not a runtime crash. The Fabric renderer applies the same logic to components. Practically this means faster calls, synchronous when needed, and proven types, but it does not mean your business logic should migrate native; bridge speed does not justify moving logic easily tested in TypeScript into two native languages harder to maintain.",
      "The Expo Modules API is the practical path for most teams: define a module in Swift on iOS and Kotlin on Android behind a declared interface of functions, properties and events, the ecosystem generates the binding, and you consume it from TypeScript with types you define. You build a development build containing your module, so it does not run in generic Expo Go—expected, not a fault. Design the module interface narrow and honest: few functions with simple serializable types, discriminated errors, events for streaming things, and a JavaScript fallback or clear message when the module is absent in an unsupported environment. Do not leak platform details into the TypeScript interface except where platforms truly differ and the UI needs to know.",
      "Config plugins solve the generated-project problem: the ios and android folders in managed Expo workflow are generated from configuration, and hand-editing them is lost on regeneration. A plugin is JavaScript code modifying configuration and generated files programmatically at prebuild time: a permission in AndroidManifest, a usage description in Info.plist, a native library setting. Write it small, deterministic and tested, because its bug breaks every developer build. Platform differences are uncosmetic reality: different permission models, stricter iOS background limits, notification and battery behavior varying by Android manufacturer. The rule: abstract the common, isolate the different behind an explicit interface, and test on real devices from both platforms before any user promise. Those from Flutter know platform channels; the idea is one, types here stricter thanks to codegen.",
    ],
    sections: [
      {
        title: {
          ar: "قرار الحاجة: مكتبة موجودة أم وحدة خاصة أم لا شيء أصليًا",
          en: "The need decision: existing library, custom module, or nothing native",
        },
        paragraphs: {
          ar: [
            "رتّب البحث: أولًا حل `JavaScript` خالص إن كفى، ثم مكتبة `Expo` رسمية، ثم مكتبة مجتمع مصانة متوافقة مع المعمارية الجديدة، وأخيرًا وحدة خاصة. عند تقييم مكتبة مجتمع افحص آخر إصدار ونشاط القضايا وتوافق `New Architecture` وترخيصها وحجمها وعدد تبعياتها الأصلية؛ مكتبة مهجورة بوحدة أصلية دين يظهر عند أول تحديث `React Native`. وقياس الأداء قبل ادعائه: إن ظننت أن `JavaScript` بطيء لميزة، قس بملف تعريف (`Profiler`) على جهاز متوسط حقيقي، فكثير من «البطء» إعادة تصيير زائدة أو صور عملاقة لا حد لغة.",
            "حين تقرر وحدة خاصة، اكتب عقدها قبل شيفرتها: دوال قليلة، وأنواع بسيطة، وأخطاء مميزة، وسلوك عند غياب العتاد أو رفض الإذن، وفروق منصة معلنة. العقد الضيق يسهل اختبار جانبه `TypeScript` بمحاكاة (`Mock`) ويحصر الشيفرة الأصلية في أصغر سطح. ووثّق سبب الوحدة وتكلفة صيانتها في مستودعها، حتى لا يحذفها قادم ظنًا أنها زائدة ولا يبقيها آخر بعد زوال سببها. الجدول يلخص القرار، والمثال واجهة `TypeScript` لوحدة ببديل آمن.",
          ],
          en: [
            "Order the search: pure JavaScript if sufficient, then an official Expo library, then a maintained community library compatible with the New Architecture, finally a custom module. Evaluating a community library, check last release, issue activity, New Architecture compatibility, license, size and native dependency count; an abandoned library with a native module is debt appearing at the first React Native update. And measure performance before claiming it: if you suspect JavaScript is slow for a feature, profile on a real mid-range device; much 'slowness' is excess re-rendering or giant images, not a language limit.",
            "When you decide on a custom module, write its contract before its code: few functions, simple types, discriminated errors, behavior when hardware is absent or permission denied, declared platform differences. A narrow contract eases testing its TypeScript side with a mock and confines native code to the smallest surface. Document the module reason and maintenance cost in its repository, so a newcomer does not delete it thinking it redundant nor another keep it after its reason vanished. The table summarizes the decision, and the example is a TypeScript interface for a module with a safe fallback.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { requireOptionalNativeModule } from "expo-modules-core";

type BatteryModule = {
  getLevelAsync: () => Promise<number>; // 0..1, or -1 when unknown
  isChargingAsync: () => Promise<boolean>;
};

// Optional: null in Expo Go or unsupported environments.
const NativeBattery = requireOptionalNativeModule<BatteryModule>("SanadBattery");

export async function batteryLevel(): Promise<number | null> {
  if (!NativeBattery) return null; // honest fallback, UI hides the badge
  const level = await NativeBattery.getLevelAsync();
  return level >= 0 ? level : null;
}`,
          explanation: {
            ar: "عقد ضيق مكتوب الأنواع وبديل صادق عند غياب الوحدة، فلا انهيار في بيئة لا تدعمها.",
            en: "A narrow typed contract with an honest fallback when the module is absent, so no crash in unsupported environments.",
          },
          expectedOutput: `Development build shows battery badge; Expo Go hides it gracefully instead of crashing.`,
        },
        table: {
          title: {
            ar: "جدول قرار: من أين تأتي القدرة الأصلية؟",
            en: "Decision table: where does native capability come from?",
          },
          headers: {
            ar: ["الحاجة", "المصدر", "المكسب", "الثمن أو الحد"],
            en: ["Need", "Source", "Gain", "Price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "منطق عمل وعرض بيانات",
                "`JavaScript`/`TypeScript`",
                "اختبار وصيانة أسهل",
                "لا واجهات منصة مباشرة",
              ],
              cellsEn: [
                "Business logic and data display",
                "JavaScript/TypeScript",
                "Easier testing and maintenance",
                "No direct platform APIs",
              ],
            },
            {
              cellsAr: [
                "كاميرا، موقع، إشعارات، تخزين آمن",
                "مكتبة `Expo` رسمية",
                "مصانة ومختبرة منصتين",
                "حدود ما تكشفه الواجهة",
              ],
              cellsEn: [
                "Camera, location, notifications, secure storage",
                "Official Expo library",
                "Maintained, tested on two platforms",
                "Limits of the exposed API",
              ],
            },
            {
              cellsAr: [
                "قدرة متخصصة شائعة",
                "مكتبة مجتمع مصانة",
                "سرعة تبنٍ بلا بناء خاص",
                "دين عند هجرها أو تحديث الإطار",
              ],
              cellsEn: [
                "Common specialized capability",
                "Maintained community library",
                "Fast adoption, no custom build",
                "Debt if abandoned or framework updates",
              ],
            },
            {
              cellsAr: [
                "عتاد خاص أو واجهة غير مكشوفة",
                "وحدة `Expo Modules` خاصة",
                "تحكم كامل بعقد ضيق",
                "بناء تطويري وصيانة منصتين دائمة",
              ],
              cellsEn: [
                "Special hardware or unexposed API",
                "Custom Expo Module",
                "Full control, narrow contract",
                "Development build, permanent two-platform maintenance",
              ],
            },
            {
              cellsAr: [
                "تعديل مشروع مولّد",
                "إضافة إعداد (`Config Plugin`)",
                "ينجو من إعادة التوليد",
                "خطؤها يكسر بناء الجميع",
              ],
              cellsEn: [
                "Modifying generated project",
                "Config plugin",
                "Survives regeneration",
                "Its bug breaks everyone build",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مكتبة أصلية مهجورة دين مؤجل",
            en: "Warning: an abandoned native library is deferred debt",
          },
          body: {
            ar: "مكتبة بوحدة أصلية لم تُحدّث منذ إصدارات قديمة ستنكسر عند تحديث `React Native` أو المعمارية الجديدة، في لحظة تحتاج التحديث لأسباب أمنية. افحص الصيانة والتوافق قبل التبني لا بعده.",
            en: "A library with a native module untouched for old versions will break on a React Native or New Architecture update, exactly when you need updating for security. Check maintenance and compatibility before adoption, not after.",
          },
        },
      },
      {
        title: {
          ar: "وحدة `Expo Modules` عملية: واجهة معلنة وحدث وخطأ مميز",
          en: "A practical Expo Module: declared interface, event and discriminated error",
        },
        paragraphs: {
          ar: [
            "تعريف الوحدة يعلن اسمها ودوالها وخصائصها وأحداثها بلغة المنصة، وتولّد المنظومة الربط إلى `JavaScript`. الدوال غير المتزامنة تعيد وعودًا، والمتزامنة موجودة لكنها تجمّد خيط `JavaScript` أثناء عملها فلا تصلح لعمل ثقيل. الأحداث للمتدفق: تغير بطارية، وقراءات حساس، وتقدم عملية طويلة، مع إلغاء اشتراك صريح عند إغلاق الشاشة حتى لا تتسرب مستمعات. والأخطاء الأصلية تُترجم لأكواد مميزة تفهمها واجهة `TypeScript`، لا نصوص منصة خام تتسرب للمستخدم. وكل قيمة تعبر الجسر يجب أن تكون قابلة للتسلسل بأنواع بسيطة؛ كائنات منصة معقدة تُفكك لحقول بسيطة عند الحدود.",
            "اكتب الوحدة على المنصتين بوعي بالفرق لا بنسخ أعمى: واجهة برمجة بطارية أو حساس تختلف أسماؤها وقيودها بين `iOS` و`Android`، والعقد الموحد يخفي الفرق حيث أمكن ويعلنه حيث لا يمكن. واختبر الوحدة على أجهزة حقيقية: محاكي بلا عتاد يكذب بثقة. وابنِ بناءً تطويريًا مبكرًا وشاركه مع الفريق، فاكتشاف أن الوحدة لا تعمل إلا على جهازك بعد أسابيع كارثة جدول. المثال هيكل تعريف وحدة `Swift` مبسط يقابله عقد `TypeScript` السابق.",
          ],
          en: [
            "A module definition declares its name, functions, properties and events in the platform language, and the ecosystem generates the JavaScript binding. Async functions return promises; synchronous ones exist but freeze the JavaScript thread while running, so they do not suit heavy work. Events are for streaming: battery change, sensor readings, long-operation progress, with explicit unsubscription when the screen closes so listeners do not leak. Native errors translate to discriminated codes the TypeScript interface understands, not raw platform strings leaking to the user. Every value crossing the bridge must be serializable in simple types; complex platform objects decompose to simple fields at the boundary.",
            "Write the module on both platforms aware of difference, not blind copying: battery or sensor APIs differ in names and limits between iOS and Android, and the unified contract hides difference where possible and declares it where not. Test the module on real devices: a simulator without hardware lies confidently. Build a development build early and share it with the team; discovering the module works only on your device after weeks is a schedule disaster. The example is a simplified Swift module definition matching the earlier TypeScript contract.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// SanadBatteryModule.swift (simplified sketch of the native side)
// import ExpoModulesCore
// public class SanadBatteryModule: Module {
//   public func definition() -> ModuleDefinition {
//     Name("SanadBattery")
//     AsyncFunction("getLevelAsync") { () -> Double in
//       UIDevice.current.isBatteryMonitoringEnabled = true
//       return Double(UIDevice.current.batteryLevel) // -1 when unknown
//     }
//     AsyncFunction("isChargingAsync") { () -> Bool in
//       UIDevice.current.batteryState == .charging
//     }
//   }
// }
// Kotlin twin implements the same contract with Android BatteryManager.
// TypeScript side stays identical; platform difference stays native.`,
          explanation: {
            ar: "تعريف معلن بدوال غير متزامنة وعقد واحد للمنصتين، والفرق الأصلي محصور خلف الواجهة لا متسرب للواجهة.",
            en: "Declared definition with async functions and one contract for both platforms; native difference confined behind the interface, not leaking to UI.",
          },
          expectedOutput: `Same TypeScript call works on iOS and Android; unknown level returns -1 mapped to null.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العقد قبل الشيفرة الأصلية",
            en: "Tip: contract before native code",
          },
          body: {
            ar: "اكتب واجهة `TypeScript` وأخطاءها وبديل غيابها أولًا، واختبر الشاشة بمحاكاة. الشيفرة الأصلية بعدها تنفيذ عقد واضح، لا اكتشاف تصميم أثناء كتابة `Swift` و`Kotlin`.",
            en: "Write the TypeScript interface, its errors and absence fallback first, and test the screen with a mock. Native code then implements a clear contract, not design discovery while writing Swift and Kotlin.",
          },
        },
      },
      {
        title: {
          ar: "إضافات الإعداد وفروق المنصتين بلا تجميل",
          en: "Config plugins and platform differences without cosmetics",
        },
        paragraphs: {
          ar: [
            "إضافة الإعداد شيفرة تعمل وقت البناء المسبق تعدّل إعداد التطبيق وملفات المشروع المولّدة: أذونات `Android`، وأوصاف استخدام `iOS`، وإعدادات مكتبات أصلية. قيمتها أنها تنجو من حذف مجلدي `ios` و`android` وإعادة توليدهما، فلا تعديل يدوي ضائع ولا «يعمل على جهازي» لأن ملفًا محليًا مختلف. اكتبها حتمية صغيرة: تعديل واحد واضح، بلا شبكة ولا عشوائية، واختبرها بتوليد نظيف كامل لا بتعديل تراكمي. ووثّق في إعداد التطبيق لماذا توجد كل إضافة، فإضافة منسية تطلب إذنًا لا تحتاجه الميزة بعد تثير رفض متاجر وأسئلة مراجعة.",
            "فروق المنصتين تظهر في الأذونات أولًا: توقيت الطلب وصياغته ورفضه الدائم يختلف، فصمّم تدفق إذن لكل منصة بصدق لا نسخة واحدة متوهمة. الخلفية أشد قيدًا على `iOS`، و`Android` يختلف بمصنّع الجهاز في قتل العمليات وتوفير البطارية. الإشعارات والروابط العميقة والملفات لكلٍّ سلوك منصي. القاعدة العملية: واجهة موحدة حيث السلوك موحد فعلًا، وتفرع صريح صغير معلن حيث يختلف، واختبار أجهزة حقيقية متنوعة قبل الوعد. المثال إضافة إعداد تضيف إذنًا ووصف استخدام.",
          ],
          en: [
            "A config plugin is code running at prebuild time modifying app configuration and generated project files: Android permissions, iOS usage descriptions, native library settings. Its value is surviving deletion and regeneration of the ios and android folders, so no lost hand edit and no 'works on my machine' from a differing local file. Write it deterministic and small: one clear modification, no network or randomness, tested with a full clean generation not incremental edits. Document in app config why each plugin exists; a forgotten plugin requesting a permission the feature no longer needs invites store rejection and review questions.",
            "Platform differences appear first in permissions: request timing, wording and permanent denial differ, so design a permission flow per platform honestly, not one imagined copy. Background is more strictly limited on iOS, and Android varies by manufacturer in process killing and battery saving. Notifications, deep links and files each have platform behavior. The practical rule: unified interface where behavior truly unifies, small explicit declared branching where it differs, and varied real-device testing before promising. The example is a config plugin adding a permission and usage description.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { withAndroidManifest, withInfoPlist, type ConfigPlugin } from "@expo/config-plugins";

// Adds a Bluetooth permission + iOS usage description at prebuild time.
// Survives deleting and regenerating ios/ and android/ folders.
const withSanadBluetooth: ConfigPlugin = (config) => {
  config = withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    manifest["uses-permission"] = manifest["uses-permission"] ?? [];
    const exists = manifest["uses-permission"].some(
      (p) => p.$["android:name"] === "android.permission.BLUETOOTH_CONNECT",
    );
    if (!exists) {
      manifest["uses-permission"].push({
        $: { "android:name": "android.permission.BLUETOOTH_CONNECT" },
      });
    }
    return cfg;
  });
  config = withInfoPlist(config, (cfg) => {
    cfg.modResults.NSBluetoothAlwaysUsageDescription =
      "Sanad Academy connects to your study device over Bluetooth.";
    return cfg;
  });
  return config;
};

export default withSanadBluetooth;`,
          explanation: {
            ar: "تعديل حتمي صغير وقت البناء المسبق ينجو من إعادة التوليد، بإذن أندرويد ووصف استخدام آيفون معًا.",
            en: "A small deterministic prebuild modification surviving regeneration, with Android permission and iOS usage description together.",
          },
          expectedOutput: `Clean prebuild regenerates both projects with permission and usage text intact.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة لمن جاء من `Flutter`",
            en: "Note for those coming from Flutter",
          },
          body: {
            ar: "قنوات المنصة (`Platform Channels`) فكرة مألوفة؛ الفارق أن توليد الشيفرة من مواصفة مكتوبة الأنواع يجعل اختلاف العقد خطأ بناء، وأن إضافات الإعداد تدير المشروع المولّد بدل تعديله يدويًا.",
            en: "Platform channels are a familiar idea; the difference is codegen from a typed specification making contract mismatch a build error, and config plugins managing the generated project instead of hand edits.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وحدة أصلية لمنطق عمل عادي",
          en: "A native module for ordinary business logic",
        },
        body: {
          ar: "نقل منطق يسهل اختباره في `TypeScript` إلى `Swift` و`Kotlin` يضاعف الصيانة بلا مكسب أداء مثبت. الأصلي للواجهات والعتاد والأداء المقاس فقط.",
          en: "Moving logic easily tested in TypeScript into Swift and Kotlin doubles maintenance with no proven performance gain. Native is for APIs, hardware and measured performance only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعديل يدوي في مشروع مولّد",
          en: "Hand edits in a generated project",
        },
        body: {
          ar: "تعديل `ios` أو `android` يدويًا يضيع عند إعادة التوليد ويخلق «يعمل على جهازي». كل تعديل مشروع عبر إضافة إعداد حتمية مختبرة بتوليد نظيف.",
          en: "Hand-editing ios or android is lost on regeneration and creates 'works on my machine'. Every project change goes through a deterministic config plugin tested with clean generation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبار محاكي فقط لعتاد حقيقي",
          en: "Simulator-only testing for real hardware",
        },
        body: {
          ar: "محاكي بلا حساس أو بلوتوث حقيقي يكذب بثقة، وفروق مصنّعي `Android` لا تظهر فيه. اختبر وحدات العتاد على أجهزة حقيقية متنوعة من المنصتين.",
          en: "A simulator without real sensor or Bluetooth lies confidently, and Android manufacturer differences never appear there. Test hardware modules on varied real devices from both platforms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عقد وحدة اهتزاز ببديل آمن",
          en: "Exercise 1: a haptics module contract with safe fallback",
        },
        prompt: {
          ar: "اكتب واجهة `TypeScript` لوحدة اهتزاز مخصصة بدالة نجاح وخطأ مميز وبديل عند غياب الوحدة، دون شيفرة أصلية.",
          en: "Write a TypeScript interface for a custom haptics module with success function, discriminated error and absence fallback, without native code.",
        },
        requirements: {
          ar: [
            "عقد ضيق بأنواع بسيطة قابلة للتسلسل.",
            "غياب الوحدة لا ينهار بالتطبيق.",
            "أخطاء مميزة لا نصوص منصة خام.",
          ],
          en: [
            "Narrow contract with simple serializable types.",
            "Module absence does not crash the app.",
            "Discriminated errors, not raw platform strings.",
          ],
        },
        hint: {
          ar: "ابدأ من حاجة الشاشة لا من واجهة المنصة: ماذا تحتاج الواجهة فعلًا؟",
          en: "Start from screen need, not platform API: what does the UI actually need?",
        },
        solution: {
          language: "ts",
          code: `import { requireOptionalNativeModule } from "expo-modules-core";

type HapticsError = { kind: "unsupported" } | { kind: "hardware"; message: string };
type HapticsModule = { successAsync: () => Promise<void> };

const Native = requireOptionalNativeModule<HapticsModule>("SanadHaptics");

export async function successHaptic(): Promise<{ ok: true } | { ok: false; error: HapticsError }> {
  if (!Native) return { ok: false, error: { kind: "unsupported" } };
  try {
    await Native.successAsync();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: { kind: "hardware", message: String(e) } };
  }
}`,
          explanation: {
            ar: "عقد الشاشة أولًا: نجاح أو خطأ مميز، وغياب الوحدة حالة متوقعة لا انهيار.",
            en: "Screen contract first: success or discriminated error, module absence an expected state not a crash.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إضافة إعداد إذن كاميرا",
          en: "Exercise 2: a camera permission config plugin",
        },
        prompt: {
          ar: "اكتب إضافة إعداد تضيف وصف استخدام كاميرا على `iOS` وإذن كاميرا على `Android` بحتمية ودون تكرار.",
          en: "Write a config plugin adding iOS camera usage description and Android camera permission deterministically without duplication.",
        },
        requirements: {
          ar: [
            "فحص وجود الإذن قبل إضافته حتى لا يتكرر.",
            "نص وصف واضح بلغة المستخدم يشرح السبب.",
            "ينجو التعديل من إعادة توليد نظيفة.",
          ],
          en: [
            "Check permission existence before adding, no duplication.",
            "Clear usage text in user language explaining why.",
            "Modification survives clean regeneration.",
          ],
        },
        hint: {
          ar: "الإضافة تعمل كل بناء مسبق؛ اجعلها عديمة الأثر عند تكرارها (`Idempotent`).",
          en: "The plugin runs every prebuild; make it idempotent when repeated.",
        },
        solution: {
          language: "ts",
          code: `import { withAndroidManifest, withInfoPlist, type ConfigPlugin } from "@expo/config-plugins";

const withSanadCamera: ConfigPlugin = (config) => {
  config = withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    manifest["uses-permission"] = manifest["uses-permission"] ?? [];
    const name = "android.permission.CAMERA";
    if (!manifest["uses-permission"].some((p) => p.$["android:name"] === name)) {
      manifest["uses-permission"].push({ $: { "android:name": name } });
    }
    return cfg;
  });
  config = withInfoPlist(config, (cfg) => {
    cfg.modResults.NSCameraUsageDescription =
      "Sanad Academy uses the camera to scan your worksheet.";
    return cfg;
  });
  return config;
};

export default withSanadCamera;`,
          explanation: {
            ar: "حتمية وعديمة تكرار ووصف صادق؛ توليد نظيف يعيد النتيجة نفسها كل مرة.",
            en: "Deterministic, duplication-free and honestly described; clean generation reproduces the same result every time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أول قرار مهني عدم كتابة أصلي: مكتبة مصانة أو حل `JavaScript` قبل وحدة خاصة.",
      "`TurboModules` وتوليد الشيفرة يجعلان العقد مكتوب الأنواع والنداء مباشرًا بلا تسلسل `JSON`.",
      "واجهة `Expo Modules` عقد ضيق بدوال وأحداث وأخطاء مميزة وبديل غياب صادق.",
      "تعديلات المشروع المولّد عبر إضافات إعداد حتمية، لا لمس يدوي يضيع عند التوليد.",
      "فروق المنصتين حقيقة تختبر على أجهزة حقيقية، لا تجمّل بواجهة موحدة متوهمة.",
    ],
    takeawaysEn: [
      "The first professional decision is not writing native: maintained library or JavaScript solution before a custom module.",
      "TurboModules and codegen make the contract typed and calls direct without JSON serialization.",
      "The Expo Modules API is a narrow contract with functions, events, discriminated errors and honest absence fallback.",
      "Generated-project changes go through deterministic config plugins, not hand edits lost on regeneration.",
      "Platform differences are reality tested on real devices, not cosmetics under an imagined unified interface.",
    ],
    glossary: [
      {
        term: "TurboModule",
        definition: {
          ar: "وحدة أصلية في المعمارية الجديدة تُحمّل كسولًا وتُستدعى عبر `JSI` بلا تسلسل `JSON`.",
          en: "TurboModule: a New Architecture native module loaded lazily and called via JSI without JSON serialization.",
        },
      },
      {
        term: "Codegen",
        definition: {
          ar: "توليد شيفرة: إنتاج واجهات أصلية متوافقة من مواصفة `TypeScript` مكتوبة الأنواع.",
          en: "Codegen: producing matching native interfaces from a typed TypeScript specification.",
        },
      },
      {
        term: "Config Plugin",
        definition: {
          ar: "إضافة إعداد: شيفرة تعدّل المشروع المولّد وقت البناء المسبق وتنجو من إعادة التوليد.",
          en: "Config plugin: code modifying the generated project at prebuild, surviving regeneration.",
        },
      },
      {
        term: "Development Build",
        definition: {
          ar: "بناء تطويري: نسخة تطبيق تتضمن وحداتك الأصلية الخاصة، لا تعمل في `Expo Go` العام.",
          en: "Development build: an app build containing your custom native modules; it does not run in generic Expo Go.",
        },
      },
      {
        term: "JSI",
        definition: {
          ar: "واجهة `JavaScript` الأصلية: نداء مباشر بين `JavaScript` والأصلي بلا جسر رسائل `JSON`.",
          en: "JSI: direct calling between JavaScript and native without a JSON message bridge.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-native-modules-bridging-demo.js
// Plain JS simulation: optional native module contract + fallback + events.

function requireOptionalNativeModule(name, registry) {
  return registry[name] ?? null;
}

// Simulated native side (Swift/Kotlin twin behind one contract).
const registry = {
  SanadBattery: {
    async getLevelAsync() { return 0.82; },
    async isChargingAsync() { return true; },
  },
};

async function batteryBadge(reg) {
  const native = requireOptionalNativeModule("SanadBattery", reg);
  if (!native) return "badge hidden (module absent, honest fallback)";
  const level = await native.getLevelAsync();
  if (level < 0) return "badge hidden (level unknown)";
  const charging = await native.isChargingAsync();
  return \`battery \${Math.round(level * 100)}%\${charging ? " charging" : ""}\`;
}

console.log("development build:", await batteryBadge(registry));
console.log("expo go (no module):", await batteryBadge({}));

// Event subscription with explicit unsubscribe (no leaked listeners).
const listeners = new Set();
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const off = subscribe((v) => console.log("battery event:", v));
for (const fn of listeners) fn("81%");
off();
console.log("listeners after unsubscribe:", listeners.size);
console.log("lesson: narrow contract, honest fallback, explicit unsubscribe.");`,
    quiz: [
      {
        questionAr:
          "ميزة تعرض قائمة دروس ومنطق تقدم، ومطور يقترح وحدة أصلية «للسرعة» دون قياس. ما التقييم المهني؟",
        questionEn:
          "A feature shows a lesson list and progress logic; a developer proposes a native module 'for speed' without measurement. Professional assessment?",
        optionsAr: [
          "منطق عمل وعرض يبقى `TypeScript` قابلًا للاختبار؛ الأصلي لواجهة منصة أو عتاد أو أداء مثبت بقياس على جهاز حقيقي",
          "وافق؛ الأصلي أسرع دائمًا في كل شيء",
          "انقل نصف المنطق أصليًا للتوازن",
          "اكتب الوحدة ثم قس بعدها لتبريرها",
        ],
        optionsEn: [
          "Business logic and display stay testable TypeScript; native is for platform API, hardware or measured performance on a real device",
          "Approve; native is always faster at everything",
          "Move half the logic native for balance",
          "Write the module then measure to justify it",
        ],
        answer: 0,
        explanationAr:
          "سرعة الجسر لا تبرر نقل منطق سهل الاختبار للغتين أصليتين. الأداء يُقاس أولًا، وكثير من البطء إعادة تصيير لا حد لغة.",
        explanationEn:
          "Bridge speed does not justify moving easily tested logic into two native languages. Performance is measured first; much slowness is re-rendering, not a language limit.",
      },
      {
        questionAr:
          "فريق عدّل `AndroidManifest` يدويًا لإذن، وبعد إعادة توليد المشروع اختفى الإذن وانكسرت الميزة. ما الإصلاح الجذري؟",
        questionEn:
          "A team hand-edited AndroidManifest for a permission; after project regeneration the permission vanished and the feature broke. Root fix?",
        optionsAr: [
          "وثّق التعديل اليدوي في ملف نصي وكرره كل مرة",
          "إضافة إعداد حتمية تعدّل المشروع المولّد وقت البناء المسبق وتنجو من إعادة التوليد",
          "امنع إعادة التوليد نهائيًا في الفريق",
          "ضع الإذن في شيفرة `JavaScript`",
        ],
        optionsEn: [
          "Document the hand edit in a text file and repeat it each time",
          "A deterministic config plugin modifying the generated project at prebuild, surviving regeneration",
          "Ban regeneration in the team forever",
          "Put the permission in JavaScript code",
        ],
        answer: 1,
        explanationAr:
          "المشروع المولّد لا يُلمس يدويًا؛ إضافة الإعداد هي مكان التعديل الدائم القابل للمراجعة والاختبار بتوليد نظيف.",
        explanationEn:
          "The generated project is not hand-edited; the config plugin is the permanent reviewable place, tested by clean generation.",
      },
      {
        questionAr:
          "وحدة بلوتوث تعمل في المحاكي وتفشل على أجهزة `Android` من مصنّعين مختلفين في الخلفية. ما الدرس؟",
        questionEn:
          "A Bluetooth module works in the simulator and fails on Android devices from different manufacturers in background. The lesson?",
        optionsAr: [
          "المحاكي يكفي إن نجح مرة",
          "احذف دعم `Android` من الميزة صامتًا",
          "فروق المنصتين والمصنّعين في الخلفية والبطارية حقيقة؛ اختبر عتادًا حقيقيًا متنوعًا واعزل الفرق خلف عقد صريح",
          "زد مهلة الانتظار حتى تنجح",
        ],
        optionsEn: [
          "Simulator suffices if it passed once",
          "Silently drop Android support from the feature",
          "Platform and manufacturer differences in background and battery are reality; test varied real hardware and isolate difference behind an explicit contract",
          "Raise the timeout until it passes",
        ],
        answer: 2,
        explanationAr:
          "محاكي بلا عتاد وقيود مصنّع يكذب بثقة. وحدات العتاد تُختبر على أجهزة حقيقية متنوعة قبل الوعد.",
        explanationEn:
          "A simulator without hardware and manufacturer limits lies confidently. Hardware modules are tested on varied real devices before promising.",
      },
      {
        questionAr:
          "مكتبة مجتمع بوحدة أصلية لم تُحدّث منذ إصدارين قديمين ولا تدعم المعمارية الجديدة، والفريق يريد تبنيها لميزة أساسية. ما الحكم؟",
        questionEn:
          "A community library with a native module untouched for two old versions and no New Architecture support; the team wants it for a core feature. Judgment?",
        optionsAr: [
          "تبنّها؛ تعمل اليوم وهذا يكفي",
          "انسخ شيفرتها دون قراءة ترخيصها",
          "أجّل تحديث الإطار للأبد",
          "دين مؤجل ينكسر عند تحديث الإطار أو أمن؛ ابحث عن بديل مصان أو وحدة خاصة بعقد ضيق تملك صيانتها",
        ],
        optionsEn: [
          "Adopt it; it works today and that suffices",
          "Copy its code without reading its license",
          "Postpone framework updates forever",
          "Deferred debt breaking on framework or security update; seek a maintained alternative or a narrow custom module you own maintaining",
        ],
        answer: 3,
        explanationAr:
          "مكتبة أصلية مهجورة لميزة أساسية مخاطرة جدول وأمن. الصيانة والتوافق شرطا تبنٍ قبل الإعجاب بالميزة.",
        explanationEn:
          "An abandoned native library for a core feature is schedule and security risk. Maintenance and compatibility are adoption conditions before feature admiration.",
      },
    ],
  },
  {
    slug: "react-native-testing-jest-rntl",
    titleAr:
      "الاختبار في `React Native`: `Jest` ومكتبة اختبار `React Native` واختبار السلوك والمحاكاة واختبارات الطرف إلى الطرف وبوابات `CI`",
    titleEn:
      "Testing in React Native: Jest, React Native Testing Library, behavior testing, mocking, end-to-end tests and CI gates",
    summaryAr:
      "اختبارات تنكسر عند كل إعادة تسمية متغير ولا تلتقط عطل مستخدم حقيقي عبء لا حماية. يبني هذا الدرس استراتيجية اختبار عملية في `React Native`: `Jest` للمنطق النقي والمخفضات والمحددات، ومكتبة اختبار `React Native` (`RNTL`) لاختبار ما يراه المستخدم ويفعله لا تفاصيل التنفيذ الداخلية، ومحاكاة صادقة للوحدات الأصلية والتنقل والشبكة عند الحدود لا في كل مكان، واختبارات طرف إلى طرف (`E2E`) بـ`Detox` أو `Maestro` للتدفقات الحرجة القليلة لا لكل شاشة. ونرسم هرم اختبار واقعيًا لفرق الجوال: كثير سريع رخيص، وقليل بطيء غالٍ على أجهزة حقيقية، وبوابات تكامل مستمر (`CI`) تمنع دمج كسر دون أن تتحول إلى عنق زجاجة مهتز يوقفه الفريق. الهدف ثقة تغيير حقيقية: إعادة هيكلة بلا خوف، ونشر بلا صلاة. وكل طبقة فيها مربوطة بخطر حقيقي على مستخدم وكلفة صيانة يقدرها الفريق قبل كتابة أول اختبار جديد.",
    summaryEn:
      "Tests that break on every variable rename and catch no real user fault are burden, not protection. This lesson builds a practical testing strategy in React Native: Jest for pure logic, reducers and selectors, React Native Testing Library (RNTL) testing what the user sees and does rather than internal implementation details, honest mocking of native modules, navigation and network at boundaries not everywhere, and end-to-end tests with Detox or Maestro for the few critical flows, not every screen. We draw a realistic test pyramid for mobile teams: many fast cheap tests, few slow expensive ones on real devices, and CI gates preventing broken merges without becoming a flaky bottleneck the team disables. The goal is real change confidence: refactor without fear, release without prayer.",
    duration: "115 دقيقة",
    source: "https://callstack.github.io/react-native-testing-library/",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: المكونات والخطافات والأنواع أساس كل اختبار واجهة ومنطق هنا.",
      "إتمام الوحدة الأولى ودروس هذه الوحدة: الحالة والشبكة والتخزين والمصادقة والوحدات الأصلية هي ما سنختبره ونحاكيه.",
      "لا حاجة لخبرة اختبار سابقة؛ نبني الهرم والمحاكاة من الصفر بأمثلة من دروس الوحدة نفسها.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: components, hooks and types underpin every UI and logic test here.",
      "Unit 1 and this unit lessons completed: state, networking, storage, auth and native modules are what we test and mock.",
      "No prior testing experience needed; we build the pyramid and mocking from zero with examples from this unit lessons.",
    ],
    objectivesAr: [
      "كتابة اختبارات `Jest` لمنطق نقي ومخفضات ومحددات بحالات حدية ومدخلات عدائية.",
      "اختبار شاشات بـ`RNTL` من منظور المستخدم: نص مرئي وأدوار إمكانية وصول وأفعال حقيقية.",
      "محاكاة الوحدات الأصلية والتنقل والشبكة عند الحدود بمحاكاة أمينة لا تخفي العقد الحقيقي.",
      "اختيار تدفقات `E2E` حرجة قليلة بـ`Detox` أو `Maestro` وتشغيلها على أجهزة حقيقية بثبات.",
      "بناء بوابات `CI` سريعة موثوقة تمنع الكسر ولا تهتز حتى يوقفها الفريق.",
    ],
    objectivesEn: [
      "Write Jest tests for pure logic, reducers and selectors with edge cases and hostile inputs.",
      "Test screens with RNTL from the user perspective: visible text, accessibility roles and real actions.",
      "Mock native modules, navigation and network at boundaries with faithful mocks not hiding the real contract.",
      "Choose few critical E2E flows with Detox or Maestro and run them stably on real devices.",
      "Build fast reliable CI gates preventing breakage without flakiness until the team disables them.",
    ],
    explanationAr: [
      "هرم الاختبار للجوال واقعي لا ملصق حائط: قاعدة عريضة من اختبارات وحدة سريعة لمنطق نقي، وطبقة وسطى لاختبارات مكونات وشاشات بمحاكاة حدود، وقمة ضيقة لاختبارات طرف إلى طرف على أجهزة حقيقية للتدفقات التي إن انكسرت خسرت مستخدمين: دخول، وشراء، وإتمام درس، ومزامنة. كل طبقة أبطأ وأغلى وأهش من أسفلها، فلا تختبر منطق حساب مجموع باختبار جهاز كامل، ولا تدّعي أن اختبار وحدة يثبت تدفق دفع حقيقي. وكلفة الاختبار صيانته لا كتابته: اختبار يهتز عشوائيًا (`Flaky`) يعلّم الفريق تجاهل الأحمر، وهو أسوأ من غياب اختبار لأنه يمنح ثقة كاذبة ويستهلك وقت تحقيق.",
      "قاعدة `RNTL` الذهبية: **اختبر السلوك لا التنفيذ**. اسأل الشاشة كما يسألها مستخدم وقارئ شاشة: نص مرئي، ودور زر، وحقل بعنوان، ثم اضغط واكتب وانتظر نتيجة مرئية. لا تختبر حالة داخلية أو اسم دالة أو ترتيب شجرة مكونات، فهذه تتغير في إعادة هيكلة سليمة وتنكسر اختباراتها بلا عطل مستخدم. الاستعلام بالأدوار والنصوص المرئية يجبرك أيضًا على إمكانية وصول حقيقية: زر بلا عنوان مقروء يفشل اختباره ويفشل مستخدم قارئ شاشة معًا. وانتظر غير المتزامن بأدوات المكتبة (`findBy` و`waitFor`) لا بنوم ثابت (`setTimeout`) يهتز بحسب سرعة الجهاز.",
      "المحاكاة (`Mocking`) عند الحدود لا في القلب: حاكِ الشبكة والوحدات الأصلية والتنقل والتخزين الآمن، واترك منطقك الحقيقي يعمل. محاكاة أمينة تحترم العقد: نجاح وفشل ورفض إذن وغياب وحدة، لا نجاح دائم وردي يخفي مسارات الخطأ حتى الإنتاج. ومحاكاة التنقل تتحقق أن الشاشة طلبت الوجهة الصحيحة بمعلماتها، لا أن مكتبة التنقل تعمل فذاك اختبارها هي. وانتبه لمحاكاة مفرطة تختبر محاكاتك نفسها: إن حاكيت كل شيء لم يبق شيء حقيقي يفشل. وشارك محاكاة حدود معلنة في إعداد اختبار واحد، فلا تعيد كل ملف اختراع شكل وحدة أصلية مختلف.",
      "اختبارات الطرف إلى الطرف بـ`Detox` أو `Maestro` تقود التطبيق الحقيقي على محاكي أو جهاز: تثبيت ودخول وتنقل وضغط وتحقق مرئي. `Detox` عميق التكامل مع `React Native` ومزامنة تلقائية مع الخمول، بثمن إعداد أثقل. `Maestro` تدفقات `YAML` بسيطة سريعة الكتابة، بثمن تحكم أدق أقل. اختر بحسب فريقك، وحصرها في تدفقات حرجة قليلة مستقرة، ببيانات اختبار معزولة وحسابات مخصصة لا بيانات إنتاج. وبوابات `CI` ترتب السرعة: فحص أنواع و`lint` واختبارات وحدة ومكونات على كل طلب دمج، و`E2E` على دمج رئيسي أو ليليًا على أجهزة. بوابة تهتز تُصلح أو تُحذف، لا تُتجاهل؛ أحمر متجاهل عادة فريق تنتهي بكسر حقيقي يمر.",
    ],
    explanationEn: [
      "The mobile test pyramid is reality, not a wall poster: a broad base of fast unit tests for pure logic, a middle layer of component and screen tests with boundary mocks, and a narrow top of end-to-end tests on real devices for flows whose breakage loses users: login, purchase, lesson completion, sync. Each layer is slower, costlier and more fragile than below, so do not test total-calculation logic with a full device test, nor claim a unit test proves a real payment flow. Test cost is maintenance, not writing: a flaky test teaches the team to ignore red, worse than no test because it grants false confidence and consumes investigation time.",
      "The RNTL golden rule: **test behavior, not implementation**. Query the screen as a user and screen reader do: visible text, button role, labeled field, then press, type and await a visible result. Do not test internal state, function names or component tree order; these change in healthy refactoring and their tests break with no user fault. Querying by roles and visible text also forces real accessibility: a button without a readable label fails its test and a screen-reader user together. Await async with library tools (findBy, waitFor), not fixed sleep (setTimeout) flaking by device speed.",
      "Mocking belongs at boundaries, not the core: mock network, native modules, navigation and secure storage, and let your real logic run. A faithful mock honors the contract: success, failure, permission denial and module absence, not permanent rosy success hiding error paths until production. Navigation mocking verifies the screen requested the right destination with its params, not that the navigation library works—that is its own test. Beware over-mocking testing your mocks themselves: mock everything and nothing real remains to fail. Share declared boundary mocks in one test setup, so files do not each reinvent a different native module shape.",
      "End-to-end tests with Detox or Maestro drive the real app on simulator or device: install, login, navigate, press, verify visibly. Detox integrates deeply with React Native with automatic idle synchronization, at heavier setup cost. Maestro offers simple YAML flows fast to write, at less fine control. Choose by your team, confine them to few stable critical flows, with isolated test data and dedicated accounts, never production data. CI gates order by speed: type-check, lint, unit and component tests on every merge request; E2E on main merge or nightly on devices. A flaky gate is fixed or deleted, never ignored; ignored red is a team habit ending with a real break passing.",
    ],
    sections: [
      {
        title: {
          ar: "`Jest` للمنطق النقي: مخفضات ومحددات وحالات عدائية",
          en: "Jest for pure logic: reducers, selectors and hostile cases",
        },
        paragraphs: {
          ar: [
            "أرخص اختبار وأثبته لمنطق نقي: مخفض سلة، ومحدد مجموع، وتصنيف خطأ شبكة، وحساب تراجع إعادة محاولة، ومنطق قائمة مزامنة. مدخلات ومخرجات بلا شاشة ولا شبكة ولا ساعة حقيقية، فيعمل آلاف منها في ثوانٍ. اختبر الحالات الحدية والعدائية لا السعيدة فقط: قائمة فارغة، وحذف غير موجود، وقيمة صفر وسالبة، ونص عربي طويل، وتكرار إضافة. وسمِّ الاختبار بسلوكه «يرفض حذف عنصر غير موجود دون تغيير المجموع» لا باسم الدالة، فيقرأ الفشل كقصة عطل. وتغطية الشيفرة (`Coverage`) مؤشر لا هدف: مئة بالمئة باختبارات تافهة أسوأ من ثمانين باختبارات سلوك حقيقية.",
            "ثبّت الزمن والعشوائية في الاختبارات: ساعة مزيفة (`Fake Timers`) و بذرة عشوائية ثابتة، فاختبار يعتمد على وقت حقيقي أو شبكة حقيقية يهتز ويفقد ثقة الفريق. واعزل كل اختبار: لا حالة مشتركة تتسرب بين الاختبارات فتنجح بترتيب وتفشل بآخر. المثال يختبر مخفض سلة ومحدد مجموع من درس الحالة بحالات حدية.",
          ],
          en: [
            "The cheapest, most stable test targets pure logic: cart reducer, total selector, network error classification, retry backoff calculation, sync queue logic. Inputs and outputs with no screen, network or real clock, so thousands run in seconds. Test edge and hostile cases, not only happy ones: empty list, removing nonexistent, zero and negative values, long Arabic text, duplicate addition. Name the test by behavior 'removing a nonexistent item leaves total unchanged', not function name, so failure reads as a fault story. Code coverage is an indicator, not a goal: one hundred percent with trivial tests is worse than eighty with real behavior tests.",
            "Pin time and randomness in tests: fake timers and fixed random seed, since a test depending on real time or real network flakes and loses team trust. Isolate each test: no shared state leaking between tests passing in one order and failing in another. The example tests a cart reducer and total selector from the state lesson with edge cases.",
          ],
        },
        code: {
          language: "ts",
          snippet: `type Item = { courseId: string; priceCents: number };
type Action =
  | { type: "add"; item: Item }
  | { type: "remove"; courseId: string }
  | { type: "clear" };

export function cartReducer(items: Item[], action: Action): Item[] {
  switch (action.type) {
    case "add":
      return [...items.filter((i) => i.courseId !== action.item.courseId), action.item];
    case "remove":
      return items.filter((i) => i.courseId !== action.courseId);
    case "clear":
      return [];
  }
}
export const cartTotal = (items: Item[]) =>
  items.reduce((sum, i) => sum + i.priceCents, 0);

// cart.test.ts
describe("cart", () => {
  it("adding the same course twice keeps one item", () => {
    const once = cartReducer([], { type: "add", item: { courseId: "rn", priceCents: 100 } });
    const twice = cartReducer(once, { type: "add", item: { courseId: "rn", priceCents: 100 } });
    expect(twice).toHaveLength(1);
    expect(cartTotal(twice)).toBe(100);
  });
  it("removing a nonexistent item leaves total unchanged", () => {
    const items = [{ courseId: "rn", priceCents: 100 }];
    expect(cartTotal(cartReducer(items, { type: "remove", courseId: "x" }))).toBe(100);
  });
  it("empty cart totals zero", () => {
    expect(cartTotal([])).toBe(0);
  });
});`,
          explanation: {
            ar: "منطق نقي بحالات حدية وعدائية وأسماء سلوك، يعمل في أجزاء ثانية بلا شاشة أو شبكة.",
            en: "Pure logic with edge and hostile cases and behavior names, running in fractions of a second with no screen or network.",
          },
          expectedOutput: `Three behavior tests pass instantly; a total bug fails with a readable story.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التغطية مؤشر لا هدف",
            en: "Tip: coverage is an indicator, not a goal",
          },
          body: {
            ar: "مطاردة نسبة تغطية تنتج اختبارات تافهة تنفذ أسطرًا بلا تحقق سلوك. اسأل: إن انكسر هذا السلوك للمستخدم، هل يحمر اختبار؟ هذا هو المقياس الحقيقي.",
            en: "Chasing a coverage percentage produces trivial tests executing lines without verifying behavior. Ask: if this behavior breaks for the user, does a test go red? That is the real measure.",
          },
        },
      },
      {
        title: {
          ar: "`RNTL` لاختبار الشاشة كما يراها المستخدم",
          en: "RNTL testing the screen as the user sees it",
        },
        paragraphs: {
          ar: [
            "اختبار شاشة جيد يقرأ كسيناريو مستخدم: افتح شاشة دخول، اكتب بريدًا وكلمة مرور، اضغط «تسجيل الدخول»، وانتظر ظهور «مرحبًا» أو رسالة خطأ مرئية. الاستعلامات بالنص المرئي والدور والعنوان تجعل الاختبار مقاومًا لإعادة هيكلة داخلية وحساسًا لما يهم المستخدم فعلًا. وغلّف الشاشة بمزوديها الحقيقيين الخفيفين (عميل استعلامات، مظهر) وحاكِ حدود الشبكة والتنقل فقط. وانتظر النتائج غير المتزامنة بـ`findByText` و`waitFor`، لا بنوم ثابت ينجح على جهازك السريع ويفشل في `CI` البطيء.",
            "اختبر حالات الواجهة الأربع من درس الشبكة: تحميل أول، وبيانات، وخطأ مع إعادة محاولة تعمل، وفراغ مصمم. كل حالة محاكاة شبكة مختلفة، وكلها سلوك مستخدم حقيقي. واختبر إمكانية الوصول ضمنيًا بالاستعلام بالأدوار: زر بلا عنوان يفشل الاستعلام فيصلح قبل أن يفشل مستخدم قارئ شاشة. الجدول يلخص طبقات الهرم، والمثال اختبار شاشة دخول كامل.",
          ],
          en: [
            "A good screen test reads as a user scenario: open login screen, type email and password, press 'Sign in', await 'Welcome' or a visible error message. Queries by visible text, role and label make the test resistant to internal refactoring and sensitive to what truly matters to the user. Wrap the screen in its real light providers (query client, theme) and mock only network and navigation boundaries. Await async results with findByText and waitFor, not fixed sleep passing on your fast machine and failing in slow CI.",
            "Test the four UI states from the networking lesson: first load, data, error with working retry, designed empty. Each is a different network mock, all real user behavior. Test accessibility implicitly by role queries: an unlabeled button fails the query and gets fixed before a screen-reader user fails. The table summarizes pyramid layers, and the example is a complete login screen test.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { render, screen, fireEvent } from "@testing-library/react-native";
import { LoginScreen } from "./LoginScreen";

jest.mock("./api", () => ({
  login: jest.fn(),
}));
import { login } from "./api";
const mockLogin = login as jest.Mock;

it("shows a visible error when credentials are rejected", async () => {
  mockLogin.mockRejectedValueOnce({ kind: "http", status: 401 });
  render(<LoginScreen onSignedIn={jest.fn()} />);

  fireEvent.changeText(screen.getByLabelText("Email"), "a@b.example");
  fireEvent.changeText(screen.getByLabelText("Password"), "wrong");
  fireEvent.press(screen.getByRole("button", { name: "Sign in" }));

  expect(await screen.findByText("Invalid email or password")).toBeTruthy();
});

it("calls onSignedIn after successful login", async () => {
  mockLogin.mockResolvedValueOnce({ userId: "u1" });
  const onSignedIn = jest.fn();
  render(<LoginScreen onSignedIn={onSignedIn} />);
  fireEvent.changeText(screen.getByLabelText("Email"), "a@b.example");
  fireEvent.changeText(screen.getByLabelText("Password"), "correct");
  fireEvent.press(screen.getByRole("button", { name: "Sign in" }));
  expect(await screen.findByText("Welcome")).toBeTruthy();
  expect(onSignedIn).toHaveBeenCalledWith("u1");
});`,
          explanation: {
            ar: "سيناريو مستخدم بنصوص وأدوار مرئية ومحاكاة شبكة عند الحد، وانتظار غير متزامن بأدوات المكتبة لا نوم ثابت.",
            en: "A user scenario with visible text and roles, network mocked at the boundary, async awaited with library tools not fixed sleep.",
          },
          expectedOutput: `Rejected credentials show visible error; success welcomes and notifies, both as user sees.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي طبقة اختبار لأي خطر؟",
            en: "Decision table: which test layer for which risk?",
          },
          headers: {
            ar: ["الخطر", "الطبقة", "المكسب", "الثمن أو الحد"],
            en: ["Risk", "Layer", "Gain", "Price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "منطق حساب وتصنيف وتحويل",
                "وحدة `Jest`",
                "سريع ثابت رخيص",
                "لا يثبت تدفق شاشة",
              ],
              cellsEn: [
                "Calculation, classification, transform logic",
                "Jest unit",
                "Fast, stable, cheap",
                "Does not prove screen flow",
              ],
            },
            {
              cellsAr: [
                "سلوك شاشة وحالات واجهة",
                "مكون `RNTL`",
                "سلوك مستخدم بمحاكاة حدود",
                "لا عتاد أو منصة حقيقية",
              ],
              cellsEn: [
                "Screen behavior and UI states",
                "RNTL component",
                "User behavior with boundary mocks",
                "No real hardware or platform",
              ],
            },
            {
              cellsAr: [
                "تدفق حرج كامل على جهاز",
                "طرف إلى طرف `Detox`/`Maestro`",
                "حقيقة كاملة بمنصة حقيقية",
                "بطيء غالٍ أهش، لقليل فقط",
              ],
              cellsEn: [
                "Complete critical flow on device",
                "E2E Detox/Maestro",
                "Full truth on real platform",
                "Slow, costly, fragile; few only",
              ],
            },
            {
              cellsAr: [
                "وحدة أصلية وعتاد",
                "جهاز حقيقي يدوي وآلي",
                "سلوك منصة فعلي",
                "أجهزة متنوعة ووقت إعداد",
              ],
              cellsEn: [
                "Native module and hardware",
                "Real device manual and automated",
                "Actual platform behavior",
                "Varied devices, setup time",
              ],
            },
            {
              cellsAr: [
                "كسر دمج فريق",
                "بوابات `CI` مرتبة بالسرعة",
                "منع مبكر قبل الدمج",
                "اهتزازها يفقد الثقة كلها",
              ],
              cellsEn: [
                "Team merge breakage",
                "Speed-ordered CI gates",
                "Early prevention before merge",
                "Flakiness destroys all trust",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نوم ثابت في اختبار يعني اهتزازًا قادمًا",
            en: "Warning: fixed sleep in a test means coming flakiness",
          },
          body: {
            ar: "انتظار ثانية ثابتة ينجح على جهاز سريع ويفشل في `CI` مزدحم، أو يهدر وقتًا دائمًا. انتظر شرطًا مرئيًا بـ`findBy` و`waitFor` فينتهي الاختبار لحظة تحقق السلوك.",
            en: "Waiting a fixed second passes on a fast machine and fails in busy CI, or always wastes time. Await a visible condition with findBy and waitFor so the test ends the moment behavior holds.",
          },
        },
      },
      {
        title: {
          ar: "محاكاة أمينة و`E2E` قليل حاسم وبوابات `CI` موثوقة",
          en: "Faithful mocks, few decisive E2E tests and trustworthy CI gates",
        },
        paragraphs: {
          ar: [
            "محاكاة وحدة أصلية أمينة تحاكي عقدها كاملًا: نجاح، ورفض إذن، وغياب عتاد، وخطأ منصة، لأن مسارات الخطأ هي ما ينكسر في الإنتاج لا مسار النجاح الوردي. عرّف المحاكاة مرة في إعداد اختبار مشترك بشكل العقد الحقيقي، وحدّثها مع العقد، وإلا اختبرت وهمًا. ومحاكاة تنقل تتحقق من وجهة ومعلمات، ومحاكاة شبكة من طلب واستجابة مصنفة. وكل محاكاة يجب أن تستطيع الإجابة: ما العطل الحقيقي الذي سيلتقطه اختبار يستخدمني؟ إن عجزت، فهي زخرفة. واحذر محاكاة منطقك نفسه؛ عندها يمر الاختبار دائمًا ولا يثبت شيئًا.",
            "تدفقات `E2E` الحاسمة قليلة ومختارة بخسارة كسرها: دخول، وشراء أو إتمام درس، ومزامنة بعد انقطاع. شغّلها على أجهزة أو محاكيات مستقرة ببيانات معزولة، واجعل فشلها قابلًا للتشخيص بلقطات وسجلات. وبوابات `CI` بترتيب سرعة: أنواع و`lint` ووحدة ومكونات على كل طلب دمج في دقائق، و`E2E` على رئيسي أو ليلي. واهتزاز البوابة عطل منتج: أصلح جذره أو احذف الاختبار المهتز مؤقتًا بتذكرة، ولا تعلّم الفريق تجاهل الأحمر. المثال تدفق `Maestro` لدخول حاسم.",
          ],
          en: [
            "A faithful native-module mock simulates its full contract: success, permission denial, absent hardware, platform error, because error paths are what break in production, not the rosy success path. Define mocks once in shared test setup in the real contract shape and update them with the contract, or you test an illusion. Navigation mocks verify destination and params; network mocks verify request and classified response. Every mock must answer: what real fault will a test using me catch? If it cannot, it is decoration. Beware mocking your own logic; then the test always passes and proves nothing.",
            "Decisive E2E flows are few, chosen by breakage loss: login, purchase or lesson completion, sync after disconnect. Run them on stable devices or simulators with isolated data, making failure diagnosable with screenshots and logs. CI gates order by speed: types, lint, unit and component on every merge request in minutes; E2E on main or nightly. Gate flakiness is a product fault: fix its root or temporarily delete the flaky test with a ticket; never teach the team to ignore red. The example is a Maestro flow for decisive login.",
          ],
        },
        code: {
          language: "ts",
          snippet: `# maestro/login.yaml - critical flow only, isolated test account
# appId: com.sanad.academy
# ---
# - launchApp:
#     clearState: true
# - tapOn: "Email"
# - inputText: "learner@test.example"
# - tapOn: "Password"
# - inputText: "test-password"
# - tapOn: "Sign in"
# - assertVisible: "Welcome"
# - assertVisible: "My lessons"
#
# CI order: type-check + lint + unit/component per merge request (minutes),
# E2E critical flows on main/nightly on real devices with screenshots on failure.`,
          explanation: {
            ar: "تدفق حاسم واحد ببيانات معزولة وتحقق مرئي، وبوابات مرتبة بالسرعة فلا ينتظر كل دمج أجهزة بطيئة.",
            en: "One decisive flow with isolated data and visible assertion, gates ordered by speed so no merge waits on slow devices.",
          },
          expectedOutput: `Login breakage on a real device fails nightly E2E with screenshot; merge gates stay fast.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أحمر متجاهل أخطر من لا اختبار",
            en: "Note: ignored red is more dangerous than no test",
          },
          body: {
            ar: "بوابة تهتز فيتجاهلها الفريق تعلّم تجاهل كسر حقيقي لاحقًا. أصلح الاهتزاز من جذره أو احذف الاختبار المهتز بتذكرة معلنة، ولا تترك أحمرًا معتادًا.",
            en: "A flaky gate the team ignores teaches ignoring a later real break. Fix flakiness at its root or delete the flaky test with a declared ticket; never leave habitual red.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبار تنفيذ داخلي ينكسر بإعادة هيكلة سليمة",
          en: "Implementation tests breaking on healthy refactoring",
        },
        body: {
          ar: "فحص حالة داخلية أو اسم دالة يعاقب تحسين الشيفرة ولا يلتقط عطل مستخدم. اختبر نصًا مرئيًا ودورًا وفعلًا ونتيجة كما يراها المستخدم.",
          en: "Checking internal state or function names punishes code improvement and catches no user fault. Test visible text, role, action and result as the user sees.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محاكاة نجاح وردي دائم",
          en: "Permanent rosy-success mocks",
        },
        body: {
          ar: "محاكاة لا تفشل أبدًا تخفي مسارات رفض إذن وغياب عتاد وخطأ شبكة حتى الإنتاج. حاكِ العقد كاملًا بنجاحه وفشله.",
          en: "A mock that never fails hides permission-denial, absent-hardware and network-error paths until production. Mock the full contract, success and failure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "`E2E` لكل شاشة وبوابة مهتزة",
          en: "E2E for every screen and a flaky gate",
        },
        body: {
          ar: "مئات تدفقات جهاز بطيئة تهتز فيتجاهلها الفريق كلها. `E2E` لقليل حاسم مستقر، وبقية الخطر لطبقات أسرع أرخص.",
          en: "Hundreds of slow device flows flake until the team ignores them all. E2E for few stable decisive flows; other risk to faster cheaper layers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار حالات قائمة دروس",
          en: "Exercise 1: test lesson list states",
        },
        prompt: {
          ar: "اكتب اختبارات `RNTL` لحالات خطأ مع إعادة محاولة وفراغ مصمم في شاشة قائمة، بمحاكاة شبكة عند الحد.",
          en: "Write RNTL tests for error-with-retry and designed-empty states in a list screen, mocking network at the boundary.",
        },
        requirements: {
          ar: [
            "استعلام بنص مرئي ودور زر لا تنفيذ داخلي.",
            "ضغط إعادة المحاولة يستدعي الجلب ثانية.",
            "فراغ يعرض رسالة مصممة لا قائمة بيضاء.",
          ],
          en: [
            "Query by visible text and button role, not internals.",
            "Pressing retry calls fetch again.",
            "Empty shows a designed message, not a white list.",
          ],
        },
        hint: {
          ar: "كل حالة محاكاة استجابة مختلفة؛ انتظر النتيجة المرئية بـ`findByText`.",
          en: "Each state is a different response mock; await the visible result with findByText.",
        },
        solution: {
          language: "tsx",
          code: `import { render, screen, fireEvent } from "@testing-library/react-native";
import { LessonList } from "./LessonList";

jest.mock("./api", () => ({ fetchLessons: jest.fn() }));
import { fetchLessons } from "./api";
const mockFetch = fetchLessons as jest.Mock;

it("error state retries on press", async () => {
  mockFetch.mockRejectedValueOnce({ kind: "network" });
  mockFetch.mockResolvedValueOnce([{ id: "1", title: "State" }]);
  render(<LessonList courseId="rn" />);
  fireEvent.press(await screen.findByRole("button", { name: "Retry" }));
  expect(await screen.findByText("State")).toBeTruthy();
});

it("empty state is designed, not blank", async () => {
  mockFetch.mockResolvedValueOnce([]);
  render(<LessonList courseId="rn" />);
  expect(await screen.findByText("No lessons yet")).toBeTruthy();
});`,
          explanation: {
            ar: "حالتان سلوكيتان بمحاكاة حد شبكة وانتظار مرئي، وإعادة محاولة مثبتة بضغط حقيقي.",
            en: "Two behavioral states with network-boundary mocks and visible awaiting; retry proven by a real press.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: هرم اختبار لميزة دفع",
          en: "Exercise 2: a test pyramid for a payment feature",
        },
        prompt: {
          ar: "وزّع مخاطر ميزة دفع على طبقات اختبار: حساب مبلغ، وشاشة تأكيد، وتدفق شراء كامل، ورفض بطاقة. علّل كل توزيع.",
          en: "Distribute payment feature risks across test layers: amount calculation, confirmation screen, full purchase flow, card decline. Justify each.",
        },
        requirements: {
          ar: [
            "حساب المبلغ وحدة سريعة بحالات حدية.",
            "شاشة التأكيد سلوك `RNTL` بمحاكاة دفع.",
            "تدفق كامل واحد `E2E` حاسم ببيانات معزولة.",
          ],
          en: [
            "Amount calculation as fast unit with edge cases.",
            "Confirmation screen as RNTL behavior with payment mock.",
            "One decisive full E2E flow with isolated data.",
          ],
        },
        hint: {
          ar: "اسأل عن كل خطر: ما أرخص طبقة تلتقط كسره بثبات؟",
          en: "For each risk ask: what is the cheapest layer catching its breakage stably?",
        },
        solution: {
          language: "ts",
          code: `// Amount + tax + discount math -> Jest unit (edge: zero, rounding, currency)
// Confirmation screen states -> RNTL with payment boundary mock
//   (success, card declined, network error with retry)
// Full purchase on device -> ONE Maestro/Detox E2E, test account, sandbox PSP
// Card decline details -> RNTL mock contract (decline codes), not real cards
// CI: unit+RNTL per merge request; purchase E2E nightly on real device.
describe("amount", () => {
  it("rounds tax to whole cents", () => {
    expect(Math.round(999 * 1.14)).toBe(1139);
  });
});`,
          explanation: {
            ar: "كل خطر في أرخص طبقة ثابتة تلتقطه، والجهاز الحقيقي لتدفق واحد حاسم لا لكل تفصيلة.",
            en: "Each risk in the cheapest stable layer catching it; real device for one decisive flow, not every detail.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هرم واقعي: وحدة كثيرة سريعة، وشاشات وسطى، و`E2E` قليل حاسم على أجهزة حقيقية.",
      "اختبر السلوك المرئي والأدوار والأفعال، لا حالة داخلية تنكسر بإعادة هيكلة سليمة.",
      "حاكِ الحدود بعقد أمين نجاحًا وفشلًا، واترك منطقك الحقيقي يعمل ويفشل بصدق.",
      "انتظر شروطًا مرئية لا نومًا ثابتًا، وثبّت زمنًا وعشوائية ضد الاهتزاز.",
      "بوابات `CI` مرتبة بالسرعة وموثوقة؛ أحمر مهتز يُصلح أو يُحذف لا يُتجاهل.",
    ],
    takeawaysEn: [
      "A realistic pyramid: many fast unit tests, middle screen tests, few decisive E2E on real devices.",
      "Test visible behavior, roles and actions, not internal state breaking on healthy refactoring.",
      "Mock boundaries with a faithful success-and-failure contract; let real logic run and fail honestly.",
      "Await visible conditions, not fixed sleep; pin time and randomness against flakiness.",
      "CI gates ordered by speed and trustworthy; flaky red is fixed or deleted, never ignored.",
    ],
    glossary: [
      {
        term: "Behavior Testing",
        definition: {
          ar: "اختبار سلوك: التحقق مما يراه المستخدم ويفعله لا تفاصيل تنفيذ داخلية.",
          en: "Behavior testing: verifying what the user sees and does, not internal implementation details.",
        },
      },
      {
        term: "Mock",
        definition: {
          ar: "محاكاة: بديل حدّي أمين لشبكة أو وحدة أصلية يحترم العقد نجاحًا وفشلًا.",
          en: "Mock: a faithful boundary substitute for network or native module honoring the contract in success and failure.",
        },
      },
      {
        term: "Flaky Test",
        definition: {
          ar: "اختبار مهتز: ينجح ويفشل بلا تغيير شيفرة، فيعلّم الفريق تجاهل الأحمر.",
          en: "Flaky test: passes and fails without code change, teaching the team to ignore red.",
        },
      },
      {
        term: "End-to-End Test",
        definition: {
          ar: "اختبار طرف إلى طرف: قيادة التطبيق الحقيقي على جهاز لتدفق حاسم كامل.",
          en: "End-to-end test: driving the real app on a device through a complete decisive flow.",
        },
      },
      {
        term: "CI Gate",
        definition: {
          ar: "بوابة تكامل مستمر: فحص آلي يمنع دمج كسر، مرتب بالسرعة وموثوق بلا اهتزاز.",
          en: "CI gate: an automated check preventing broken merges, ordered by speed and reliable without flakiness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-testing-jest-rntl-demo.js
// Plain JS simulation: behavior assertions on a cart + async screen state.

function assertEqual(actual, expected, label) {
  const ok = Object.is(actual, expected);
  console.log(\`\${ok ? "PASS" : "FAIL"} \${label}: expected \${expected}, got \${actual}\`);
  if (!ok) process.exitCode = 1;
}

const cartTotal = (items) => items.reduce((s, i) => s + i.priceCents, 0);
assertEqual(cartTotal([]), 0, "empty cart totals zero");
assertEqual(cartTotal([{ priceCents: 100 }, { priceCents: 250 }]), 350, "total sums items");

// Simulated screen state machine: behavior, not internals.
function screenState({ data, isPending, isError }) {
  if (data?.length) return "content";
  if (isPending) return "loading";
  if (isError) return "error-with-retry";
  return "empty-designed";
}
assertEqual(screenState({ isPending: true }), "loading", "first load shows loading");
assertEqual(screenState({ data: ["x"], isError: true }), "content", "data wins over refresh error");
assertEqual(screenState({ isError: true }), "error-with-retry", "error offers retry");
assertEqual(screenState({ data: [] }), "empty-designed", "empty is designed");

// Async behavior awaited by condition, not fixed sleep.
let visible = null;
setTimeout(() => (visible = "Welcome"), 20);
await new Promise((resolve) => {
  const check = () => (visible ? resolve() : setTimeout(check, 5));
  check();
});
assertEqual(visible, "Welcome", "awaited visible condition");
console.log("lesson: behavior assertions, edge cases, condition waiting.");`,
    quiz: [
      {
        questionAr:
          "اختبارات تنكسر عند كل إعادة تسمية حالة داخلية رغم سلامة سلوك المستخدم. ما المرض والإصلاح؟",
        questionEn:
          "Tests break on every internal state rename despite healthy user behavior. Disease and fix?",
        optionsAr: [
          "اختبارات قليلة؛ زد عددها بالشكل نفسه",
          "اختبار تنفيذ داخلي لا سلوك؛ اسأل بنص مرئي ودور وفعل ونتيجة كما يرى المستخدم",
          "إعادة التسمية ممنوعة في الشيفرة المختبرة",
          "احذف كل الاختبارات واعتمد اليدوي",
        ],
        optionsEn: [
          "Too few tests; add more of the same shape",
          "Testing internal implementation, not behavior; query visible text, role, action and result as the user sees",
          "Renaming is forbidden in tested code",
          "Delete all tests and rely on manual",
        ],
        answer: 1,
        explanationAr:
          "اختبار التنفيذ يعاقب إعادة هيكلة سليمة ولا يلتقط عطل مستخدم. السلوك المرئي هو العقد الثابت.",
        explanationEn:
          "Implementation tests punish healthy refactoring and catch no user fault. Visible behavior is the stable contract.",
      },
      {
        questionAr:
          "محاكاة شبكة تنجح دائمًا، ومسار خطأ الشاشة لم يُختبر قط حتى انكسر في الإنتاج عند أول انقطاع. ما الدرس؟",
        questionEn:
          "A network mock always succeeds; the screen error path was never tested until it broke in production at first disconnect. Lesson?",
        optionsAr: [
          "الشبكة في الإنتاج يجب ألا تنقطع",
          "زد اختبارات نجاح إضافية",
          "محاكاة أمينة تحاكي العقد كاملًا: نجاح وفشل ورفض وغياب، ومسارات الخطأ تُختبر كالنجاح",
          "احذف مسار الخطأ من الشاشة",
        ],
        optionsEn: [
          "Production network must never disconnect",
          "Add more success tests",
          "Faithful mocks simulate the full contract: success, failure, denial, absence; error paths tested like success",
          "Delete the error path from the screen",
        ],
        answer: 2,
        explanationAr:
          "محاكاة وردية تخفي ما ينكسر فعلًا. العقد يشمل الفشل، واختباره قبل الإنتاج أرخص بكثير.",
        explanationEn:
          "Rosy mocks hide what actually breaks. The contract includes failure; testing it before production is far cheaper.",
      },
      {
        questionAr:
          "فريق يختبر حساب مبلغ بتدفق جهاز كامل بطيء مهتز، وبوابة `CI` حمراء معتادة يتجاهلها الجميع. ما إعادة التصميم؟",
        questionEn:
          "A team tests amount calculation with a slow flaky full-device flow, and the CI gate is habitually red ignored by all. Redesign?",
        optionsAr: [
          "زد أجهزة `E2E` حتى تستقر البوابة",
          "اجعل البوابة تحذيرًا لا مانعًا دائمًا",
          "احذف اختبار المبلغ كليًا",
          "حساب المبلغ وحدة `Jest` سريعة، و`E2E` لقليل حاسم مستقر، وبوابة مهتزة تُصلح أو تُحذف لا تُتجاهل",
        ],
        optionsEn: [
          "Add E2E devices until the gate stabilizes",
          "Make the gate a permanent warning, never blocking",
          "Delete the amount test entirely",
          "Amount calculation as fast Jest unit, E2E for few stable decisive flows, flaky gate fixed or deleted never ignored",
        ],
        answer: 3,
        explanationAr:
          "كل خطر في أرخص طبقة ثابتة. بوابة حمراء معتادة تعلّم تجاهل كسر حقيقي قادم.",
        explanationEn:
          "Each risk in the cheapest stable layer. A habitually red gate teaches ignoring a coming real break.",
      },
      {
        questionAr:
          "اختبار شاشة ينام ثانية ثابتة ثم يتحقق، ينجح محليًا ويفشل عشوائيًا في `CI`. ما الإصلاح الصحيح؟",
        questionEn:
          "A screen test sleeps a fixed second then asserts, passing locally and failing randomly in CI. Correct fix?",
        optionsAr: [
          "انتظر شرطًا مرئيًا بـ`findBy`/`waitFor` فينتهي عند تحقق السلوك لا بزمن ثابت مهتز",
          "زد النوم إلى خمس ثوانٍ دائمًا",
          "شغّل الاختبار ثلاث مرات واقبل أي نجاح",
          "احذف التحقق غير المتزامن",
        ],
        optionsEn: [
          "Await a visible condition with findBy/waitFor, ending when behavior holds, not fixed flaky time",
          "Raise sleep to five seconds always",
          "Run the test three times and accept any pass",
          "Delete the async assertion",
        ],
        answer: 0,
        explanationAr:
          "النوم الثابت سباق مع سرعة الجهاز. انتظار الشرط المرئي حتمي وسريع لحظة تحققه.",
        explanationEn:
          "Fixed sleep races device speed. Awaiting the visible condition is deterministic and fast the moment it holds.",
      },
    ],
  },
  {
    slug: "react-native-offline-sync-unit-2-project",
    titleAr:
      "العمل دون اتصال والمزامنة ومشروع الوحدة الثانية: قائمة صادرة واستراتيجيات تعارض وتطبيق بيانات بمصادقة وذاكرة ومزامنة",
    titleEn:
      "Offline-first and sync with the Unit 2 project: outbox queue, conflict strategies, and a data app with auth, cache and sync",
    summaryAr:
      "تطبيق جوال ينهار عند أول نفق أو مصعد لم يفهم بيئته؛ الاتصال متقطع بطبيعته، والعمل دون اتصال معمارية لا ميزة تضاف أخيرًا. يبني هذا الدرس الختامي للوحدة الثانية نظامًا كاملًا: قراءة من ذاكرة محلية أولًا مع تحديث خلفي، وكتابة متفائلة تدخل قائمة صادرة (`Outbox`) دائمة بمفاتيح عدم تكرار، ومحرك مزامنة يعيد المحاولة بتراجع ويحترم عودة الاتصال وحالة البطارية، واستراتيجيات تعارض صادقة بحسب طبيعة البيانات لا حل سحري واحد، وكشف اتصال لا يثق بمؤشر شبكة كاذب. ثم يجمع مشروع الوحدة كل دروسها: تطبيق بيانات بمصادقة آمنة وذاكرة استعلامات وتخزين محلي ومزامنة دون اتصال، بمعايير قبول قابلة للاختبار على جهاز حقيقي بوضع الطيران. الناتج تطبيق يعمل في النفق كما يعمل على الشبكة، ويصارح المستخدم بما زامَن وما ينتظر. وكل قرار فيها مختبر بانقطاع حقيقي وقتل تطبيق وإعادة اتصال على جهاز مستخدم لا بافتراض شبكة مثالية دائمة.",
    summaryEn:
      "A mobile app collapsing at the first tunnel or elevator has not understood its environment; connectivity is intermittent by nature, and offline-first is architecture, not a feature added last. This Unit 2 closing lesson builds a complete system: local-first reading with background refresh, optimistic writing entering a durable outbox queue with idempotency keys, a sync engine retrying with backoff and respecting connectivity return and battery state, honest conflict strategies by data nature rather than one magic solution, and connectivity detection not trusting a lying network indicator. Then the unit project gathers every lesson: a data app with secure auth, query cache, local storage and offline sync, with acceptance criteria testable on a real device in airplane mode. The result works in a tunnel as on network, honestly telling the user what synced and what waits.",
    duration: "120 دقيقة",
    source: "https://docs.expo.dev/versions/latest/sdk/netinfo/",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: الأنواع والوعود أساس محرك مزامنة وقائمة صادرة مكتوبة الأنواع.",
      "إتمام دروس الوحدة الثانية الستة السابقة: حالة وشبكة وتخزين ومصادقة ووحدات واختبار تجتمع هنا في مشروع واحد.",
      "يُنصح بدرس `REST`/`OpenAPI` قبل المشروع: مفاتيح عدم التكرار وعقود المزامنة تعتمد على عقد `API` واضح.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: types and promises underpin a typed sync engine and outbox queue.",
      "The six previous Unit 2 lessons completed: state, networking, storage, auth, modules and testing gather here in one project.",
      "The REST/OpenAPI lesson is recommended before the project: idempotency keys and sync contracts depend on a clear API contract.",
    ],
    objectivesAr: [
      "تصميم قراءة محلية أولًا وكتابة متفائلة لا تنتظر شبكة ولا تكذب على المستخدم.",
      "بناء قائمة صادرة دائمة بمفاتيح عدم تكرار وحالات عملية صريحة تنجو من قتل التطبيق.",
      "تنفيذ محرك مزامنة بتراجع أسي وكشف اتصال عملي يحترم البطارية ولا يغرق الخادم.",
      "اختيار استراتيجية تعارض بحسب طبيعة البيانات: خادم يفوز، أو دمج، أو سؤال مستخدم.",
      "تسليم مشروع وحدة بمصادقة وذاكرة ومزامنة يجتاز معايير قبول بوضع الطيران على جهاز حقيقي.",
    ],
    objectivesEn: [
      "Design local-first reading and optimistic writing that neither waits for network nor lies to the user.",
      "Build a durable outbox queue with idempotency keys and explicit operation states surviving app kill.",
      "Implement a sync engine with exponential backoff and practical connectivity detection respecting battery without flooding the server.",
      "Choose a conflict strategy by data nature: server wins, merge, or ask the user.",
      "Deliver a unit project with auth, cache and sync passing airplane-mode acceptance criteria on a real device.",
    ],
    explanationAr: [
      "العمل دون اتصال (`Offline-First`) قلب لترتيب الاعتماد: قاعدة البيانات المحلية مصدر قراءة الواجهة، والشبكة قناة مزامنة خلفية، لا العكس. الشاشة تقرأ محليًا فورًا فلا دوّارة عند كل إقلاع، والتحديث الخلفي يجلب جديدًا ويحدّث العرض بهدوء. الكتابة متفائلة (`Optimistic`): يظهر أثر فعل المستخدم فورًا محليًا مع علامة انتظار مزامنة صادقة، لا تجميد واجهة حتى يرد خادم بعيد. لكن التفاؤل بلا صدق كذب: عملية تنتظر يجب أن تبدو منتظرة، وفاشلة نهائيًا يجب أن تعلن فشلها وخيارها، لا تختفي صامتة. وكل بيانات محلية لها عمر وسياسة إخلاء، فجهاز ممتلئ بذاكرة قديمة مشكلة أخرى.",
      "قلب النظام **القائمة الصادرة** (`Outbox`): كل كتابة دون اتصال عملية دائمة في `SQLite` بمعرف عميل فريد ومفتاح عدم تكرار (`Idempotency Key`) ونوع وحمولة وحالة (منتظرة، جارية، منجزة، فاشلة) وعدد محاولات. الدوام يعني نجاة من قتل التطبيق وإعادة تشغيل الجهاز؛ قائمة في الذاكرة فقط تفقد عمل مستخدم عند أول إغلاق. مفتاح عدم التكرار يجعل إعادة إرسال عملية وصلت ولم يصل ردها آمنة: الخادم يتعرف المفتاح فلا ينشئ نسختين. وترتيب العمليات مهم حيث تعتمد على بعضها: إنشاء ثم تعديله يرسلان بالترتيب، ومستقلة يمكن توازيها بحذر. وعملية فاشلة نهائيًا لا تسد القائمة كلها خلفها؛ اعزلها وأعلنها وتابع غيرها.",
      "محرك المزامنة يقرر متى وكيف يرسل: عند عودة اتصال، وعند إقلاع، ودوريًا بحذر، وبطلب مستخدم صريح. كشف الاتصال بمؤشر شبكة (`NetInfo`) إشارة لا حقيقة: متصل بشبكة لا يعني وصولًا لخادمك، فبوابة فندق أو شبكة بلا إنترنت تكذب. عامل فشل الطلب نفسه دليلًا، وتراجع أسيًا مع اهتزاز عند الفشل المتكرر حتى لا تستنزف بطارية وبيانات في محاولات عقيمة. واحترم قيود منصة الخلفية: مزامنة خلفية مجدولة وعود نظام لا ضمان توقيت، فلا تعد مستخدمًا بمزامنة فورية والتطبيق مغلق. وسحب تحديثات الخادم بترقيم أو مؤشر تغيير (`Delta Sync`) أرخص من إعادة تحميل كل شيء عند كل عودة اتصال.",
      "التعارض حقيقة حين يعدّل جهازان أو مستخدم وخادم الشيء نفسه دون اتصال. لا حل سحريًا واحدًا؛ الاستراتيجية بحسب طبيعة البيانات وكلفة الخطأ. **الخادم يفوز** لبيانات يملكها كأسعار وحالة طلب. **آخر كتابة تفوز** بتوقيت موثوق لتفضيلات بسيطة، مع حذر ساعات أجهزة منحرفة. **دمج** لحقول مستقلة أو قوائم إضافية كملاحظات ووسوم. **سؤال المستخدم** لتعارض محتوى مهم كنص محرر على جهازين، بعرض النسختين واختيار صريح. وإصدارات (`Version`/`ETag`) تكشف التعارض بدل الكتابة العمياء فوق جديد. صمّم التعارض قبل وقوعه في عقد `API`، فاكتشافه بعد إطلاق بلا إصدارات يعني فقدان بيانات صامتًا لا يصلحه تحديث لاحق.",
    ],
    explanationEn: [
      "Offline-first inverts dependency order: the local database is the UI reading source, and the network is a background sync channel, not the reverse. Screens read locally instantly with no spinner at every startup, and background refresh fetches new data updating display quietly. Writing is optimistic: the user action effect appears immediately locally with an honest pending-sync mark, no UI freeze awaiting a distant server. But optimism without honesty is lying: a waiting operation must look waiting, and a finally failed one must declare failure and its option, not vanish silently. All local data has a lifetime and eviction policy; a device full of old cache is another problem.",
      "The system heart is the **outbox**: every offline write is a durable SQLite operation with a unique client id, idempotency key, type, payload, state (pending, running, done, failed) and attempt count. Durability means surviving app kill and device restart; a memory-only queue loses user work at first close. The idempotency key makes resending an operation that arrived without its response returning safe: the server recognizes the key and creates no duplicate. Operation order matters where they depend: create then its edit send in order; independent ones may parallelize cautiously. A finally failed operation must not block the whole queue behind it; isolate it, declare it, continue others.",
      "The sync engine decides when and how to send: on connectivity return, at startup, cautiously periodic, and on explicit user request. Connectivity detection via a network indicator (NetInfo) is a signal, not truth: connected to a network does not mean reaching your server; a hotel portal or no-internet network lies. Treat request failure itself as evidence, and back off exponentially with jitter on repeated failure so you do not drain battery and data in futile attempts. Respect platform background limits: scheduled background sync is a system promise, not timing guarantee, so never promise a user instant sync while the app is closed. Pulling server updates by pagination or change cursor (delta sync) is cheaper than reloading everything at every connectivity return.",
      "Conflict is reality when two devices, or user and server, edit the same thing offline. No single magic solution; strategy follows data nature and error cost. **Server wins** for data it owns like prices and order status. **Last write wins** with trustworthy timestamp for simple preferences, cautious of skewed device clocks. **Merge** for independent fields or additive lists like notes and tags. **Ask the user** for important content conflict like text edited on two devices, showing both versions for explicit choice. Versions (version/ETag) detect conflict instead of blindly overwriting new data. Design conflict before it happens in the API contract; discovering it after launch without versions means silent data loss no later update repairs.",
    ],
    sections: [
      {
        title: {
          ar: "قائمة صادرة دائمة: كتابة متفائلة تنجو من قتل التطبيق",
          en: "A durable outbox: optimistic writing surviving app kill",
        },
        paragraphs: {
          ar: [
            "كل فعل كتابة يمر بمسار واحد: طبّق محليًا فورًا، وأدخل عملية في القائمة الصادرة داخل المعاملة نفسها، ثم حاول المزامنة إن أمكن. المعاملة الواحدة تضمن ألا يوجد أثر مرئي بلا عملية مزامنة أو عملية بلا أثر. معرف العميل الفريد يولّد محليًا فيعمل دون اتصال، ومفتاح عدم التكرار يرافق كل إرسال وإعادة. وحالة العملية ظاهرة في الواجهة بصدق: نقطة انتظار على عنصر، وشريط «ثلاث عمليات تنتظر الاتصال»، وخطأ نهائي بخيار إعادة أو حذف. مستخدم يعرف ما زامَن وما ينتظر يثق بالتطبيق في النفق.",
            "ترتيب القائمة وفشلها تصميم لا صدفة: عمليات معتمدة على بعضها بترتيب إدخالها، وفاشلة نهائيًا تُعزل فلا تسد مستقلات خلفها، ومحاولات بعدد وتراجع لا حلقة حرق بطارية. وعند نجاح عملية يُحدّث السجل المحلي بمعرف الخادم وإصداره إن اختلفا، وتُحذف العملية من القائمة أو تُؤرشف قصيرًا للتشخيص. واختبر قتل التطبيق منتصف مزامنة: عملية جارية عند القتل تعود منتظرة عند الإقلاع وتُعاد بمفتاحها نفسه فلا تكرار. المثال مخطط قائمة صادرة ودالة إدخال ذرية.",
          ],
          en: [
            "Every write action follows one path: apply locally instantly, insert an outbox operation inside the same transaction, then attempt sync if possible. The single transaction guarantees no visible effect without a sync operation and no operation without effect. The unique client id generates locally working offline, and the idempotency key accompanies every send and resend. Operation state shows honestly in UI: a pending dot on an item, a bar 'three operations awaiting connection', a final error with retry or delete option. A user knowing what synced and what waits trusts the app in a tunnel.",
            "Queue order and failure are design, not chance: dependent operations in insertion order, finally failed ones isolated not blocking independents behind them, attempts with count and backoff not a battery-burning loop. On operation success the local record updates with server id and version if different, and the operation leaves the queue or archives briefly for diagnosis. Test killing the app mid-sync: a running operation at kill returns to pending at startup and resends with its same key, so no duplicate. The example is an outbox schema and atomic insert function.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("sanad.db");

export async function initOutbox() {
  await db.execAsync(\`
    CREATE TABLE IF NOT EXISTS outbox (
      id TEXT PRIMARY KEY NOT NULL,
      idempotency_key TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL,
      payload TEXT NOT NULL,
      state TEXT NOT NULL DEFAULT 'pending',
      attempts INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_outbox_state
      ON outbox (state, created_at);
  \`);
}

export async function enqueueNote(id: string, courseId: string, body: string) {
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      "INSERT INTO notes (id, course_id, body, updated_at) VALUES (?, ?, ?, ?)",
      [id, courseId, body, Date.now()],
    );
    await db.runAsync(
      "INSERT INTO outbox (id, idempotency_key, type, payload, created_at) VALUES (?, ?, ?, ?, ?)",
      [id, \`note-create-\${id}\`, "note.create", JSON.stringify({ courseId, body }), Date.now()],
    );
  });
}`,
          explanation: {
            ar: "أثر محلي وعملية صادرة في معاملة واحدة، بمفتاح عدم تكرار يجعل إعادة الإرسال بعد قتل التطبيق آمنة.",
            en: "Local effect and outbox operation in one transaction, with an idempotency key making resend after app kill safe.",
          },
          expectedOutput: `Note appears instantly offline, survives app kill, syncs once when connection returns.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قائمة في الذاكرة تفقد عمل المستخدم",
            en: "Warning: a memory-only queue loses user work",
          },
          body: {
            ar: "عمليات انتظار في متغيرات ذاكرة تموت بقتل التطبيق أو إعادة تشغيل الجهاز، فيختفي عمل ظن المستخدم أنه حُفظ. القائمة الصادرة دائمة في `SQLite` دائمًا، بحالات صريحة.",
            en: "Pending operations in memory variables die with app kill or device restart, vanishing work the user thought saved. The outbox is always durable in SQLite, with explicit states.",
          },
        },
      },
      {
        title: {
          ar: "محرك مزامنة وكشف اتصال لا يثق بالمؤشر وحده",
          en: "A sync engine and connectivity detection not trusting the indicator alone",
        },
        paragraphs: {
          ar: [
            "محرك المزامنة حلقة منضبطة: خذ عمليات منتظرة بترتيبها، أرسل، حدّث حالة، وتراجع عند فشل عابر، واعزل فشلًا نهائيًا كرفض تحقق `422` يعرض للمستخدم لا يعاد عبثًا. فشل شبكة يوقف الدورة ويجدول إعادة بتراجع أسي واهتزاز، وعودة اتصال معلنة من `NetInfo` تطلق محاولة فورية لكن فشلها يعيد التراجع، فالمؤشر إشارة بدء لا ضمان وصول. وطلبات متزامنة محدودة العدد حتى لا تغرق خادمًا يتعافى أو بطارية جهاز. وسحب تحديثات بمؤشر تغيير أخير محفوظ يجلب الجديد فقط.",
            "قيود الخلفية تختلف بالمنصة بصدق: نظام التشغيل يجدول مهام خلفية بوعود مرنة لا توقيت دقيق، وبعض مصنّعي `Android` يقتلون بعنف. صمّم على أن المزامنة المضمونة عند فتح التطبيق وعودة الاتصال أثناءه، والخلفية مكسب إضافي لا وعد. وأعلن للمستخدم آخر مزامنة ناجحة وعدد المنتظر، فالشفافية تعوض التأخير. الجدول يلخص استراتيجيات التعارض، والمثال هيكل محرك بتراجع وعزل فشل.",
          ],
          en: [
            "The sync engine is a disciplined loop: take pending operations in order, send, update state, back off on transient failure, isolate final failure like a 422 validation rejection shown to the user, not futilely retried. Network failure stops the cycle and schedules retry with exponential backoff and jitter; declared connectivity return from NetInfo triggers an immediate attempt but its failure re-enters backoff, since the indicator is a start signal, not arrival guarantee. Concurrent requests are limited so as not to flood a recovering server or device battery. Pulling updates with a saved last-change cursor fetches only the new.",
            "Background limits differ by platform honestly: the OS schedules background tasks with flexible promises, not precise timing, and some Android manufacturers kill aggressively. Design on guaranteed sync at app open and connectivity return during use; background is bonus, not promise. Declare to the user last successful sync and pending count; transparency compensates delay. The table summarizes conflict strategies, and the example is an engine skeleton with backoff and failure isolation.",
          ],
        },
        code: {
          language: "ts",
          snippet: `type Op = { id: string; type: string; payload: string; attempts: number };

const backoffMs = (attempts: number) =>
  Math.min(1000 * 2 ** attempts, 60_000) + Math.random() * 500; // jitter

export async function syncOnce(
  pending: Op[],
  send: (op: Op) => Promise<"done" | "retry" | "final-failure">,
) {
  for (const op of pending) {
    const result = await send(op);
    if (result === "done") {
      console.log("synced", op.id);
    } else if (result === "final-failure") {
      console.log("isolated final failure, queue continues", op.id);
    } else {
      console.log("transient failure, stop cycle, retry after", backoffMs(op.attempts));
      break; // network likely down: do not burn battery on the rest
    }
  }
}

// NetInfo 'connected' triggers syncOnce; request failure itself is the truth.
// Hotel portals and no-internet networks make the indicator lie.`,
          explanation: {
            ar: "تراجع أسي باهتزاز للعابر، وعزل للفشل النهائي، وإيقاف دورة عند انقطاع بدل حرق بطارية.",
            en: "Exponential backoff with jitter for transient, isolation for final failure, cycle stop on disconnect instead of burning battery.",
          },
          expectedOutput: `Queue drains in order online; offline it waits with growing delays, not a hot loop.`,
        },
        table: {
          title: {
            ar: "جدول قرار: استراتيجية تعارض بحسب طبيعة البيانات",
            en: "Decision table: conflict strategy by data nature",
          },
          headers: {
            ar: ["طبيعة البيانات", "الاستراتيجية", "المكسب", "الثمن أو الحد"],
            en: ["Data nature", "Strategy", "Gain", "Price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "سعر وحالة طلب يملكها خادم",
                "الخادم يفوز",
                "حقيقة واحدة معلنة",
                "تعديل محلي قد يُرفض بصوت عالٍ",
              ],
              cellsEn: [
                "Price and order status owned by server",
                "Server wins",
                "One declared truth",
                "Local edit may be loudly rejected",
              ],
            },
            {
              cellsAr: [
                "تفضيلات بسيطة",
                "آخر كتابة تفوز",
                "بساطة بلا واجهة تعارض",
                "ساعات أجهزة منحرفة تخدع",
              ],
              cellsEn: [
                "Simple preferences",
                "Last write wins",
                "Simplicity, no conflict UI",
                "Skewed device clocks deceive",
              ],
            },
            {
              cellsAr: [
                "حقول مستقلة ووسوم إضافية",
                "دمج",
                "لا فقدان لتعديلات متوازية",
                "منطق دمج يجب اختباره جيدًا",
              ],
              cellsEn: [
                "Independent fields, additive tags",
                "Merge",
                "No loss of parallel edits",
                "Merge logic must be well tested",
              ],
            },
            {
              cellsAr: [
                "نص مهم محرر على جهازين",
                "سؤال المستخدم",
                "قرار صاحب المحتوى",
                "واجهة تعارض وعبء اختيار",
              ],
              cellsEn: [
                "Important text edited on two devices",
                "Ask the user",
                "Content owner decides",
                "Conflict UI and choice burden",
              ],
            },
            {
              cellsAr: [
                "أي بيانات قابلة للتعارض",
                "إصدارات `ETag` للكشف",
                "تعارض مكشوف لا كتابة عمياء",
                "عقد `API` يجب أن يدعمها مبكرًا",
              ],
              cellsEn: [
                "Any conflict-prone data",
                "ETag versions for detection",
                "Detected conflict, no blind overwrite",
                "API contract must support early",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعلن الانتظار لا تخفه",
            en: "Tip: declare waiting, do not hide it",
          },
          body: {
            ar: "شريط «ثلاث عمليات تنتظر الاتصال وآخر مزامنة قبل ساعة» يبني ثقة أكثر من صمت يوحي بحفظ كامل. الصدق في حالة المزامنة جزء من المنتج لا اعتراف فشل.",
            en: "A bar 'three operations awaiting connection, last sync an hour ago' builds more trust than silence implying complete saving. Sync-state honesty is part of the product, not a failure confession.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: تطبيق بيانات بمصادقة وذاكرة ومزامنة ومعايير قبول",
          en: "Unit project: a data app with auth, cache, sync and acceptance criteria",
        },
        paragraphs: {
          ar: [
            "مشروع الوحدة تطبيق ملاحظات دروس كامل يجمع الدروس الستة: دخول برمز تجديد دوّار في تخزين آمن وتجديد وحيد، وقائمة دروس من ذاكرة استعلامات بمفاتيح هرمية وحالات واجهة صادقة، وملاحظات في `SQLite` بمخطط وترحيل، وكتابة دون اتصال بقائمة صادرة ومفاتيح عدم تكرار، وفتح بيومتري اختياري، واختبارات منطق وشاشة وتدفق حاسم. لا ميزات زائدة؛ العمق في اجتماع الطبقات بلا تناقض: حالة عميل صغيرة، وبيانات خادم في ذاكرة استعلامات، وأسرار آمنة، وسجلات محلية دائمة. هذا الاجتماع هو المهارة الحقيقية التي تختبرها الوحدة.",
            "معايير القبول قابلة للاختبار لا شعارات: بوضع الطيران أنشئ ملاحظة واقتل التطبيق وأعد فتحه فتجدها منتظرة، أوقف الطيران فتزامن مرة واحدة بلا تكرار، عدّلها على جهازين فتظهر استراتيجية تعارض معلنة، اخرج فلا تظهر بياناتك لحساب آخر، وانتهِ رمز وصول أثناء طلبات متوازية فيحدث تجديد واحد. واختبر على جهاز حقيقي لا محاكي فقط، وسجّل آخر مزامنة وعدد منتظر في الواجهة. من يجتاز هذه المعايير يملك معمارية بيانات جوال حقيقية لا عرضًا تجريبيًا.",
          ],
          en: [
            "The unit project is a complete lesson-notes app gathering the six lessons: login with rotating refresh token in secure storage and single-flight refresh, lesson list from query cache with hierarchical keys and honest UI states, notes in SQLite with schema and migration, offline writing with outbox and idempotency keys, optional biometric unlock, and logic, screen and decisive-flow tests. No extra features; depth is layers meeting without contradiction: small client state, server data in query cache, secure secrets, durable local records. This meeting is the real skill the unit tests.",
            "Acceptance criteria are testable, not slogans: in airplane mode create a note, kill the app, reopen and find it pending; disable airplane mode and it syncs once without duplication; edit it on two devices and a declared conflict strategy appears; log out and your data never shows to another account; expire the access token during parallel requests and exactly one refresh happens. Test on a real device, not simulator only, and show last sync and pending count in UI. Whoever passes these criteria owns real mobile data architecture, not a demo.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// Unit 2 project architecture in one view:
// - Auth: rotating refresh in SecureStore, single-flight refresh on 401 wave
// - Server data: TanStack Query, hierarchical keys, honest 4 UI states
// - Client state: small Zustand preferences only (theme, locale)
// - Local records: SQLite notes with versioned schema + migrations
// - Offline writes: durable outbox + idempotency keys + backoff sync engine
// - Biometrics: optional local unlock of existing session
// - Tests: Jest logic, RNTL screens, one Maestro login+sync E2E
//
// Acceptance (real device, airplane mode):
// 1. Create note offline -> kill app -> reopen -> note pending, visible.
// 2. Reconnect -> syncs exactly once, no duplicate on server.
// 3. Edit on two devices -> declared conflict strategy appears.
// 4. Logout -> next account sees none of previous data.
// 5. Token expires under parallel requests -> exactly one refresh.export const projectAcceptance = [
  "offline-create-survives-kill",
  "reconnect-syncs-exactly-once",
  "two-device-conflict-declared",
  "logout-leaks-nothing",
  "one-refresh-under-401-wave",
] as const;`,
          explanation: {
            ar: "معمارية المشروع كلها في نظرة: كل طبقة في مكانها من دروس الوحدة، ومعايير قبول قابلة للاختبار بوضع الطيران.",
            en: "The whole project architecture in one view: each layer in its place from unit lessons, acceptance criteria testable in airplane mode.",
          },
          expectedOutput: `All five acceptance checks pass on a real device; the app works in a tunnel.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المشروع اجتماع طبقات لا ميزات جديدة",
            en: "Note: the project is layers meeting, not new features",
          },
          body: {
            ar: "قيمة المشروع أن المصادقة والذاكرة والتخزين والمزامنة تعمل معًا بلا تناقض، لا إضافة شاشات. إن تعارضت طبقتان فالتصنيف من الدرس الأول هو الحكم.",
            en: "Project value is auth, cache, storage and sync working together without contradiction, not adding screens. If two layers conflict, Lesson 1 classification is the judge.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة متفائلة صامتة بلا علامة انتظار",
          en: "Silent optimistic writing with no pending mark",
        },
        body: {
          ar: "إظهار أثر كأنه حُفظ خادميًا وهو منتظر أو فاشل كذب على المستخدم يكتشفه بفقدان عمل. علامة انتظار وخطأ نهائي معلن وخيار واضح دائمًا.",
          en: "Showing an effect as server-saved while pending or failed lies to the user, discovered by lost work. Always a pending mark, declared final error and clear option.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة إرسال بلا مفتاح عدم تكرار",
          en: "Resending without an idempotency key",
        },
        body: {
          ar: "عملية وصلت الخادم ولم يصل ردها تُعاد فتنشئ نسختين: طلبين أو ملاحظتين. مفتاح عدم تكرار ثابت لكل عملية يجعل الإعادة آمنة.",
          en: "An operation reaching the server without its response returning is resent creating duplicates: two orders or notes. A stable idempotency key per operation makes resend safe.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ثقة بمؤشر اتصال كاذب",
          en: "Trusting a lying connectivity indicator",
        },
        body: {
          ar: "متصل بشبكة فندق بلا إنترنت مؤشر أخضر وطلبات فاشلة. المؤشر إشارة بدء محاولة، وفشل الطلب نفسه هو الحقيقة التي تقود التراجع.",
          en: "Connected to a hotel network without internet is a green indicator and failing requests. The indicator signals starting an attempt; request failure itself is the truth driving backoff.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قائمة صادرة بمحاولات وعزل فشل",
          en: "Exercise 1: outbox with attempts and failure isolation",
        },
        prompt: {
          ar: "اكتب منطق مزامنة يعالج عمليات منتظرة بترتيب، يعزل فشلًا نهائيًا، ويوقف الدورة عند فشل شبكة مع تراجع.",
          en: "Write sync logic processing pending operations in order, isolating final failure, stopping the cycle on network failure with backoff.",
        },
        requirements: {
          ar: [
            "ترتيب إدخال محفوظ للعمليات المعتمدة.",
            "فشل نهائي لا يسد عمليات مستقلة خلفه.",
            "فشل شبكة يوقف الدورة ويجدول تراجعًا أسيًا.",
          ],
          en: [
            "Insertion order preserved for dependent operations.",
            "Final failure does not block independent operations behind it.",
            "Network failure stops the cycle and schedules exponential backoff.",
          ],
        },
        hint: {
          ar: "صنّف نتيجة كل إرسال ثلاثيًا: منجز، عابر، نهائي، ولكلٍّ سلوك مختلف.",
          en: "Classify each send result three ways: done, transient, final; each behaves differently.",
        },
        solution: {
          language: "ts",
          code: `type Op = { id: string; attempts: number };
type SendResult = "done" | "transient" | "final";

export async function drainOutbox(
  ops: Op[],
  send: (op: Op) => Promise<SendResult>,
  mark: (id: string, state: string) => void,
) {
  for (const op of ops) {
    const result = await send(op);
    if (result === "done") mark(op.id, "done");
    else if (result === "final") mark(op.id, "failed-final"); // isolated, continue
    else {
      mark(op.id, "pending"); // network down: stop, backoff, retry later
      return { stopped: true, retryAfterMs: Math.min(1000 * 2 ** op.attempts, 60_000) };
    }
  }
  return { stopped: false, retryAfterMs: 0 };
}`,
          explanation: {
            ar: "تصنيف ثلاثي يجعل كل فشل بسلوكه الصحيح: عزل نهائي، وإيقاف وتراجع لعابر، وتقدم للمنجز.",
            en: "Three-way classification gives each failure its correct behavior: isolate final, stop and back off transient, advance done.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: معايير قبول بوضع الطيران",
          en: "Exercise 2: airplane-mode acceptance criteria",
        },
        prompt: {
          ar: "اكتب خطة اختبار قبول لمشروع الوحدة على جهاز حقيقي تغطي إنشاء دون اتصال وقتل تطبيق وإعادة اتصال وخروجًا نظيفًا.",
          en: "Write an acceptance test plan for the unit project on a real device covering offline creation, app kill, reconnect and clean logout.",
        },
        requirements: {
          ar: [
            "خطوات قابلة لإعادة التنفيذ بنتيجة متوقعة لكل خطوة.",
            "تحقق من عدم تكرار على الخادم بعد إعادة اتصال.",
            "تحقق من عدم تسرب بيانات بعد خروج ودخول آخر.",
          ],
          en: [
            "Repeatable steps with expected result per step.",
            "Verify no server duplication after reconnect.",
            "Verify no data leak after logout and different login.",
          ],
        },
        hint: {
          ar: "كل معيار فعل ونتيجة مرئية أو قابلة للقياس، لا شعارات جودة عامة.",
          en: "Each criterion is an action with a visible or measurable result, not general quality slogans.",
        },
        solution: {
          language: "ts",
          code: `// Acceptance plan (real device):
// 1. Airplane ON, create note "offline" -> visible with pending mark.
// 2. Kill app, reopen (still airplane) -> note present, still pending.
// 3. Airplane OFF -> within seconds pending mark clears, last-sync updates.
// 4. Check server: exactly ONE note with that idempotency key.
// 5. Edit same note on second device offline, reconnect both ->
//    declared conflict strategy appears, no silent overwrite.
// 6. Logout, login as other account -> previous notes nowhere visible.
// 7. Expire access token, fire 5 parallel requests -> one refresh only.
export const acceptanceSteps = 7;`,
          explanation: {
            ar: "خطوات حتمية بنتائج مرئية وقابلة للقياس على خادم وجهاز، تغطي أخطر لحظات المزامنة والمصادقة.",
            en: "Deterministic steps with visible, measurable results on server and device, covering the most dangerous sync and auth moments.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محلي أولًا: الواجهة تقرأ قاعدة محلية، والشبكة قناة مزامنة خلفية لا شرط عرض.",
      "قائمة صادرة دائمة بمفاتيح عدم تكرار وحالات صريحة تنجو من قتل التطبيق ولا تكرر.",
      "محرك مزامنة بتراجع واهتزاز، ومؤشر اتصال إشارة بدء وفشل الطلب حقيقة.",
      "استراتيجية تعارض بحسب طبيعة البيانات وكلفة الخطأ، مصممة في العقد مبكرًا.",
      "مشروع الوحدة اجتماع طبقات بمعايير قبول وضع طيران على جهاز حقيقي.",
    ],
    takeawaysEn: [
      "Local-first: UI reads the local database; network is a background sync channel, not a display condition.",
      "A durable outbox with idempotency keys and explicit states survives app kill and never duplicates.",
      "A sync engine with backoff and jitter; connectivity indicator is a start signal, request failure is truth.",
      "Conflict strategy by data nature and error cost, designed early in the contract.",
      "The unit project is layers meeting, with airplane-mode acceptance criteria on a real device.",
    ],
    glossary: [
      {
        term: "Offline-First",
        definition: {
          ar: "عمل دون اتصال أولًا: قاعدة محلية مصدر قراءة الواجهة وشبكة قناة مزامنة خلفية.",
          en: "Offline-first: local database as UI reading source, network as background sync channel.",
        },
      },
      {
        term: "Outbox",
        definition: {
          ar: "قائمة صادرة: عمليات كتابة دائمة بحالات ومفاتيح عدم تكرار تنتظر مزامنة آمنة.",
          en: "Outbox: durable write operations with states and idempotency keys awaiting safe sync.",
        },
      },
      {
        term: "Idempotency Key",
        definition: {
          ar: "مفتاح عدم تكرار: معرف ثابت يجعل إعادة إرسال عملية آمنة بلا نسخ مكررة.",
          en: "Idempotency key: a stable identifier making operation resend safe without duplicates.",
        },
      },
      {
        term: "Optimistic Writing",
        definition: {
          ar: "كتابة متفائلة: إظهار أثر فعل المستخدم محليًا فورًا مع علامة انتظار صادقة.",
          en: "Optimistic writing: showing user action effect locally instantly with an honest pending mark.",
        },
      },
      {
        term: "Delta Sync",
        definition: {
          ar: "مزامنة فروق: سحب تغييرات منذ مؤشر أخير محفوظ بدل إعادة تحميل كل شيء.",
          en: "Delta sync: pulling changes since a saved cursor instead of reloading everything.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-offline-sync-unit-2-project-demo.js
// Plain JS simulation: durable outbox, idempotent resend, conflict, backoff.

const server = new Map(); // idempotencyKey -> record
let online = false;

const outbox = [];
function enqueue(id, body) {
  const op = { id, key: \`note-create-\${id}\`, body, state: "pending", attempts: 0 };
  outbox.push(op);
  console.log(\`queued offline: \${id} (pending mark shown in UI)\`);
  return op;
}

async function send(op) {
  if (!online) return "transient";
  if (server.has(op.key)) {
    console.log(\`server already has \${op.key}: resend is safe, no duplicate\`);
    return "done";
  }
  server.set(op.key, { id: op.id, body: op.body, version: 1 });
  return "done";
}

async function sync() {
  for (const op of outbox.filter((o) => o.state === "pending")) {
    op.attempts++;
    const result = await send(op);
    if (result === "done") {
      op.state = "done";
      console.log(\`synced \${op.id} after \${op.attempts} attempt(s)\`);
    } else {
      const delay = Math.min(2 ** op.attempts, 60);
      console.log(\`offline: stop cycle, retry \${op.id} after \${delay}s backoff\`);
      break;
    }
  }
}

enqueue("n1", "selectors");
enqueue("n2", "cursors");
await sync(); // airplane mode
console.log("app killed and reopened: outbox survived with", outbox.filter(o => o.state === "pending").length, "pending");
online = true;
await sync(); // reconnect
await sync(); // nothing pending; and a forced resend would dedupe by key
console.log("server records:", server.size, "(exactly once per note)");
console.log("lesson: durable outbox + idempotency + honest pending + backoff.");`,
    quiz: [
      {
        questionAr:
          "ملاحظة أُنشئت دون اتصال واختفت بعد قتل التطبيق لأن قائمة الانتظار في الذاكرة. ما الإصلاح الجذري؟",
        questionEn:
          "A note created offline vanished after app kill because the pending queue lived in memory. Root fix?",
        optionsAr: [
          "تحذير المستخدم ألا يقتل التطبيق",
          "إرسال فوري قسري عند كل كتابة",
          "قائمة صادرة دائمة في `SQLite` بحالات صريحة تنجو من القتل وإعادة التشغيل",
          "حفظ الملاحظة في متغير عام آخر",
        ],
        optionsEn: [
          "Warn the user not to kill the app",
          "Forced instant send on every write",
          "A durable SQLite outbox with explicit states surviving kill and restart",
          "Store the note in another global variable",
        ],
        answer: 2,
        explanationAr:
          "عمل مستخدم منتظر مزامنة يجب أن يكون دائمًا على القرص، لا رهينة عمر عملية التطبيق.",
        explanationEn:
          "User work awaiting sync must be durable on disk, not hostage to app process lifetime.",
      },
      {
        questionAr:
          "عملية وصلت الخادم ولم يصل ردها، فأعاد التطبيق إرسالها ونشأت نسختان. ما الآلية الغائبة؟",
        questionEn:
          "An operation reached the server without its response returning; the app resent it and two copies were created. Missing mechanism?",
        optionsAr: [
          "مهلة أطول قبل إعادة الإرسال",
          "منع إعادة الإرسال نهائيًا",
          "حذف النسخة الأقدم يدويًا دوريًا",
          "مفتاح عدم تكرار ثابت لكل عملية يتعرفه الخادم فيمنع النسخة الثانية",
        ],
        optionsEn: [
          "Longer timeout before resending",
          "Ban resending entirely",
          "Periodically delete the older copy manually",
          "A stable idempotency key per operation the server recognizes, preventing the second copy",
        ],
        answer: 3,
        explanationAr:
          "إعادة الإرسال حتمية في شبكة متقطعة؛ مفتاح عدم التكرار يجعلها آمنة بدل منعها المستحيل.",
        explanationEn:
          "Resending is inevitable on intermittent networks; the idempotency key makes it safe instead of impossibly banning it.",
      },
      {
        questionAr:
          "نص مهم حُرّر دون اتصال على جهازين، والتطبيق كتب أحدهما فوق الآخر صامتًا. ما التصميم الأصح؟",
        questionEn:
          "Important text edited offline on two devices; the app silently overwrote one with the other. Soundest design?",
        optionsAr: [
          "إصدارات تكشف التعارض وسؤال مستخدم بعرض النسختين لمحتوى مهم، لا كتابة عمياء صامتة",
          "آخر جهاز يتصل يفوز دائمًا بصمت",
          "منع التحرير دون اتصال كليًا",
          "دمج النصين عشوائيًا",
        ],
        optionsEn: [
          "Versions detecting conflict and asking the user with both versions for important content, no silent blind overwrite",
          "Last device to connect always wins silently",
          "Ban offline editing entirely",
          "Merge texts randomly",
        ],
        answer: 0,
        explanationAr:
          "كلفة فقدان محتوى مهم عالية؛ كشف بإصدارات وقرار صاحب المحتوى، واستراتيجية بحسب طبيعة البيانات.",
        explanationEn:
          "Losing important content is costly; version detection and content-owner decision, strategy by data nature.",
      },
      {
        questionAr:
          "مؤشر اتصال أخضر على شبكة فندق بلا إنترنت، ومحرك مزامنة يحاول بلا تراجع فيستنزف البطارية. ما الحكم؟",
        questionEn:
          "Green connectivity indicator on a hotel network without internet; the sync engine retries without backoff draining battery. Judgment?",
        optionsAr: [
          "المؤشر حقيقة؛ زد المحاولات",
          "المؤشر إشارة بدء لا ضمان وصول؛ فشل الطلب حقيقة تقود تراجعًا أسيًا باهتزاز وإيقاف دورة",
          "أوقف المزامنة نهائيًا على شبكات الفنادق",
          "اعرض خطأ دائمًا عند أي شبكة جديدة",
        ],
        optionsEn: [
          "The indicator is truth; retry more",
          "The indicator is a start signal, not arrival guarantee; request failure is truth driving exponential backoff with jitter and cycle stop",
          "Disable sync permanently on hotel networks",
          "Always show an error on any new network",
        ],
        answer: 1,
        explanationAr:
          "اتصال بشبكة لا يعني وصولًا لخادمك. المحرك المنضبط يتراجع عند فشل فعلي ويحترم البطارية.",
        explanationEn:
          "Connected to a network does not mean reaching your server. A disciplined engine backs off on actual failure and respects battery.",
      },
    ],
  },
];
