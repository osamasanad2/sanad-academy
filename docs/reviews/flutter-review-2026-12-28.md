# تدقيق كورس Flutter مقابل خطة هندسة البرمجيات — 2026-12-28

المرجع: خطة تصميم مسار هندسة البرمجيات ولغات البرمجة المعتمدة 2026-12-28 (Dart بمدخل دون تكرار كورسها المستقل قيد البناء، widgets/layout، state management بمقارنة Provider/Riverpod/Bloc، تنقل، شبكة/APIs، قواعد محلية، Firebase بمدخل، أداء ونشر متاجر، صفحة لماذا/متى).
النطاق: الكورس الحي على `main` (21 درسًا في 3 وحدات).
القاعدة: لا كسر ترتيب منشور أو روابط أو فيديوهات؛ الإضافة درس جديد قبل المشروع الختامي.

## جدول التغطية قبل/بعد (دليل: slug الدرس + عدد مرات الذكر)

| الموضوع المطلوب | قبل | الدليل قبل | بعد |
|---|---|---|---|
| Dart بمدخل (بلا تكرار المستقل) | ✅ | `flutter-dart-essentials`؛ Dart×525، null safety×10، Future×230، Stream×94 | ✅ ربط صريح بالكورس المستقل |
| widgets وlayout | ✅ قوي | `flutter-widget-tree-state`، `flutter-layout-constraints`، `flutter-material-theming`؛ Widget×513، constraint×68 | ✅ |
| state management مقارنة | ✅ قوي | `flutter-state-management-decision`؛ Provider×53، Riverpod×26، Bloc×59، Cubit×28 | ✅ |
| تنقل | ✅ | `flutter-navigation-routing`؛ Navigator×26، GoRouter×7، deep link×27 | ✅ |
| شبكة وAPIs | ✅ قوي | `flutter-http-json-models`؛ REST×138، http×83، Dio×8 | ✅ |
| قواعد محلية | ✅ قوي | `flutter-local-persistence`؛ Drift×39، SQLite×23، Hive×18، secure storage×16 | ✅ |
| Firebase بمدخل | ✅ قوي | `flutter-firebase-integration`؛ Firebase×100، Firestore×49، Crashlytics×11 | ✅ + FCM |
| أداء | ✅ جزئي | `flutter-performance-profiling`؛ DevTools×21، لكن Impeller×0 وconst constructor×0 | ✅ درس جديد |
| نشر متاجر | ⚠️ جزئي | `flutter-ci-cd-store-release`؛ appbundle×9، keystore×28، لكن Play Store×0 وTestFlight×0 | ✅ قنوات نشر عملية |
| إشعارات دفع | ❌ شبه غائب | push notification×0، FCM×1 | ✅ مدخل FCM كامل الحالات |
| لماذا/متى مقابل أصلي/RN | ❌ غائب | React Native×0، لا صفحة قرار | ✅ جدول قرار ختامي |

## ما سُدّ

درس جديد `flutter-why-when-store-release-push` قبل `flutter-capstone-production-app` (الكورس 21 ← 22 درسًا): صفحة قرار Flutter/أصلي/React Native/ويب بجدول، Impeller وتجميع التظليل المسبق، بناءات const وقاعدة المحلّل، قنوات نشر Play Console وTestFlight وإنتاج تدريجي ومتطلبات المراجعة، مدخل إشعارات FCM بتصريح وحالات ثلاث وتنقل عميق، وموضع Dart من القرار دون تكرار كورسها المستقل. بمعايير المنصة كاملة: ثنائي اللغة، أهداف، 5 أقسام بكود ومخرجات وجدول وتنبيه، أخطاء شائعة، تمرينان، خلاصات، مصطلحات، اختبار 4 أسئلة.

## فجوات متبقية (موجة لاحقة)

- فيديو للدرس الجديد.
- تعميق GoRouter (ذُكر 7 مرات فقط) إن طلب Dam توسعة تنقل.
- ربط صريح بslug كورس Dart عند دمجه حتى يصبح الرابط حيًا.
