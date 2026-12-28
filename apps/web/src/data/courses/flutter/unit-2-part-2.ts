import type { CourseLesson } from "@/data/course-types";

export const flutterUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "flutter-firebase-integration",
    titleAr:
      "تكامل `Firebase` مع `Flutter`: مصادقة و`Firestore` وإشعارات بعيون مفتوحة على الكلفة والارتباط",
    titleEn:
      "Firebase integration with Flutter: Auth, Firestore, and messaging with eyes open on cost and lock-in",
    summaryAr:
      "الدرس الخامس في وحدة `Flutter` الثانية، ويبني على طبقة البيانات والتخزين المحلي من الدروس السابقة في المسار الموجّه بعد إتمام الوحدة الأولى. `Firebase` منصة باك إند جاهزة من `Google` تمنح تطبيقك مصادقة (`Auth`) وقاعدة بيانات لحظية (`Firestore`) وإشعارات (`Cloud Messaging`) وتقارير أعطال (`Crashlytics`) وتحليلات (`Analytics`) دون إدارة خوادم، فينطلق منتجك في أيام بدل أشهر. لكن الصدق المهني يفرض الوجه الآخر: قواعد أمان (`Security Rules`) هي خط دفاعك الوحيد لأن العميل يتصل مباشرة، وكلفة تنمو مع الاستخدام قد تفاجئ، وارتباط بمورّد (`Lock-in`) يجعل المغادرة مشروع هجرة. نتعلم الإعداد بـ`flutterfire CLI`، ونفكر في القواعد بوصفها عقد أمان، ونقرر بجدول صادق متى يكون `Firebase` الاختيار الصحيح ومتى يكون باك إندك الخاص أرشد.",
    summaryEn:
      "The fifth lesson in Flutter Unit 2, building on the data layer and local storage from previous lessons in the guided path after Unit 1. Firebase is Google's ready backend platform giving your app authentication (Auth), a realtime database (Firestore), notifications (Cloud Messaging), crash reports (Crashlytics), and analytics without managing servers, launching your product in days instead of months. But professional honesty demands the other face: security rules are your only line of defense because the client connects directly, costs grow with usage and can surprise, and vendor lock-in makes leaving a migration project. We learn setup with the flutterfire CLI, think about rules as a security contract, and decide with an honest table when Firebase is the right choice and when your own backend is wiser.",
    duration: "135 دقيقة",
    source: "https://firebase.google.com/docs/flutter/setup",
    prerequisitesAr: [
      "إتمام وحدة `Flutter` الأولى ودروس إدارة الحالة والبرمجة غير المتزامنة و`REST` والتخزين المحلي في هذه الوحدة ضمن المسار الموجّه.",
      "فهم طبقة البيانات والمستودعات، لأن خدمات `Firebase` تعيش خلفها لا داخل الودجتات.",
      "حساب `Google` ومشروع `Firebase` تجريبي للإعداد العملي، أو الاكتفاء بالفهم النظري أولًا.",
    ],
    prerequisitesEn: [
      "Flutter Unit 1 and this unit's state, async, REST, and local-storage lessons completed in the guided path.",
      "Understanding the data layer and repositories, because Firebase services live behind them, not inside widgets.",
      "A Google account and a trial Firebase project for practical setup, or theoretical understanding first.",
    ],
    objectivesAr: [
      "إعداد `Firebase` في مشروع `Flutter` بـ`flutterfire CLI` وفهم ملفات الإعداد المولدة.",
      "استخدام `Auth` و`Firestore` و`Cloud Messaging` و`Crashlytics` و`Analytics` كل في مكانه الصحيح.",
      "كتابة قواعد أمان (`Security Rules`) تمنع الوصول غير المصرح بوصفها خط الدفاع الوحيد.",
      "تقدير كلفة `Firebase` مع النمو وحدود الخطة المجانية دون مفاجآت فواتير.",
      "القرار بصدق متى يناسب `Firebase` ومتى يكون باك إند خاص أرشد رغم سرعة الانطلاق.",
    ],
    objectivesEn: [
      "Set up Firebase in a Flutter project with the flutterfire CLI and understand the generated configuration files.",
      "Use Auth, Firestore, Cloud Messaging, Crashlytics, and Analytics each in its right place.",
      "Write security rules preventing unauthorized access as the only line of defense.",
      "Estimate Firebase cost with growth and free-plan limits without bill surprises.",
      "Decide honestly when Firebase fits and when a custom backend is wiser despite launch speed.",
    ],
    explanationAr: [
      "`Firebase` ليس قاعدة بيانات بل **منصة باك إند متكاملة** (`Backend-as-a-Service`) من `Google`: مصادقة جاهزة بالبريد وكلمات المرور ومزودي هوية اجتماعيين، وقاعدة `Firestore` المستندية اللحظية التي تدفع التحديثات إلى العملاء بتيارات، وإشعارات `Cloud Messaging` عبر منصات الهواتف، و`Crashlytics` لتقارير الأعطال مجمعة بأسبابها، و`Analytics` لقياس سلوك المستخدمين، وتخزين ملفات واستضافة ووظائف سحابية عند الحاجة. قيمته الجوهرية **سرعة الانطلاق وغياب إدارة الخوادم**: فريق صغير يطلق منتجًا بمصادقة ومزامنة لحظية وإشعارات في أيام، بينما بناء المكافئ بنفسك أشهر من عمل باك إند وتشغيل وأمان. لهذا هو اختيار منطقي قوي للنماذج الأولية والمنتجات الناشئة والتطبيقات التي بياناتها مستندية ومزامنتها اللحظية جوهرية، وهو سبب انتشاره الواسع في منظومة `Flutter` تحديدًا حيث التكامل رسمي وموثق جيدًا.",
      "الإعداد الحديث يمر بـ**`flutterfire CLI`**: تنشئ مشروعًا في وحدة تحكم `Firebase`، وتثبّت الأداة، وتشغّل `flutterfire configure` فيسجل تطبيقات منصاتك ويولّد ملف `firebase_options.dart` بإعدادات كل منصة، ثم تهيئ في `main` بـ`Firebase.initializeApp` قبل تشغيل التطبيق، وتضيف حزم الخدمات التي تحتاجها فقط — `firebase_auth` و`cloud_firestore` و`firebase_messaging` — لا المنصة كلها. ملفات الإعداد هذه ليست أسرارًا بالمعنى التقليدي؛ معرفة مشروعك لا تمنح وصولًا ما دامت **قواعد الأمان** محكمة، وهذا يقودنا إلى النقطة الأخطر في النموذج كله: العميل يتصل بقاعدة البيانات **مباشرة** دون خادم وسيط يفحص الطلبات، فقواعد الأمان (`Security Rules`) المكتوبة بلغة `Firebase` هي **خط دفاعك الوحيد** بين بيانات مستخدميك وأي شخص يحمل تطبيقك. قاعدة مفتوحة للتجربة مثل «اسمح بالقراءة والكتابة للجميع» تعني أن أي شخص يستخرج إعدادات مشروعك يقرأ قاعدتك كاملة ويكتب فيها. القواعد الصحيحة تربط كل مستند بمالكه (`request.auth.uid`) وتتحقق من شكل البيانات وحقولها، وتُختبر بمحاكي (`Emulator`) قبل النشر، وتُراجع كشيفرة أمنية لا كإعداد جانبي.",
      "خدمات المنصة لكل منها مكانها وحرفتها. **`Auth`** يدير الهوية والجلسات ويعطيك تيار حالة مصادقة (`authStateChanges`) تبني عليه توجيه الشاشات، ورمز هوية تتحقق منه القواعد والخوادم؛ لا تخزن كلمات مرور بنفسك أبدًا ولا تعيد اختراع المصادقة. **`Firestore`** قاعدة مستندات ومجموعات: صمم بياناتك حول استعلامات شاشاتك لأن الاستعلامات محدودة بلا وصلات (`Joins`)، فتكرار محسوب للبيانات (`Denormalization`) طبيعي هنا، وكل قراءة مستند وكتابة تحسب في الكلفة فيصبح تصميم الاستعلام قرارًا ماليًا أيضًا. **`Cloud Messaging`** يرسل إشعارات برموز أجهزة يجب حفظها وتحديثها وتنظيف الميت منها، مع إذن مستخدم صريح في المنصات الحديثة. **`Crashlytics`** و**`Analytics`** عينا الإنتاج: أعطال مجمعة بسياق إصدار وجهاز، وأحداث سلوك تقيس بها ما يفعله المستخدمون فعلًا لا ما تظنه؛ وكلاهما يحتاج انضباط خصوصية فلا ترسل بيانات شخصية حساسة في أحداث أو سجلات أعطال.",
      "الصدق المهني يفرض وجهي الكلفة والارتباط. **الكلفة**: الخطة المجانية سخية للبدء، لكن التسعير بالاستخدام — قراءات وكتابات مستندات، نقل بيانات، عمليات مصادقة — يعني أن نجاحك يرفع فاتورتك، واستعلام سيئ التصميم يقرأ آلاف المستندات لكل شاشة قد يفاجئك بفاتورة صادمة؛ راقب الاستخدام بتنبيهات ميزانية منذ اليوم الأول، وصمم استعلامات مقتصدة، واعرف حدود خطتك قبل الإطلاق لا بعد الفاتورة. **الارتباط بالمورّد** (`Lock-in`): بياناتك في `Firestore` بصيغته، ومصادقتك عند `Google`، وقواعدك بلغته، فالمغادرة إلى باك إند خاص مشروع هجرة حقيقي لا تبديل إعداد. هذا ليس سبب رفض تلقائي — كل منصة جاهزة ارتباط بدرجة ما، وسرعة الانطلاق قد تساوي أضعاف كلفة هجرة مستقبلية محتملة — لكنه قرار واعٍ: خفف الارتباط بعزل `Firebase` خلف مستودعات طبقة بياناتك كما تعلمت، فتبقى الواجهة ومنطق العمل محمولين، وتصبح الهجرة استبدال تنفيذ مستودع لا إعادة كتابة تطبيق. ومتى يكون باك إندك الخاص أرشد؟ حين منطق عمل معقد لا تختزله قواعد، أو بيانات علائقية عميقة، أو متطلبات سيادة بيانات وتكلفة متوقعة ثابتة، أو فريق باك إند قائم أصلًا. القرار بحسب شكل المنتج والفريق، ككل قرارات هذه الوحدة.",
    ],
    explanationEn: [
      "Firebase is not a database but a complete **backend-as-a-service** platform from Google: ready authentication with email/password and social identity providers, the realtime document database Firestore pushing updates to clients as streams, Cloud Messaging notifications across phone platforms, Crashlytics for crash reports grouped by cause, Analytics for measuring user behavior, plus file storage, hosting, and cloud functions when needed. Its essential value is **launch speed and zero server management**: a small team ships a product with auth, realtime sync, and notifications in days, while building the equivalent yourself is months of backend, operations, and security work. Hence it is a strong logical choice for prototypes, emerging products, and apps whose data is documentary with essential realtime sync, and why it is so widespread in the Flutter ecosystem specifically, where integration is official and well documented.",
      "Modern setup runs through the **flutterfire CLI**: create a project in the Firebase console, install the tool, run `flutterfire configure` registering your platform apps and generating `firebase_options.dart` with each platform's configuration, then initialize in main with `Firebase.initializeApp` before running the app, adding only the service packages you need—firebase_auth, cloud_firestore, firebase_messaging—not the whole platform. These configuration files are not secrets in the traditional sense; knowing your project grants no access while **security rules** are tight, leading to the model's most dangerous point: the client connects to the database **directly** with no intermediary server checking requests, so security rules written in Firebase's language are your **only line of defense** between your users' data and anyone holding your app. An open trial rule like 'allow read and write for everyone' means anyone extracting your project configuration reads your whole database and writes to it. Correct rules bind each document to its owner (`request.auth.uid`), validate data shape and fields, test in an emulator before publishing, and review as security code, not side configuration.",
      "Each platform service has its place and craft. **Auth** manages identity and sessions, giving you an auth-state stream (`authStateChanges`) to route screens on, and an identity token rules and servers verify; never store passwords yourself or reinvent authentication. **Firestore** is a documents-and-collections database: design data around your screens' queries because queries are limited without joins, so calculated data duplication (denormalization) is natural here, and every document read and write counts in cost, making query design a financial decision too. **Cloud Messaging** sends notifications via device tokens you must store, refresh, and clean dead ones from, with explicit user permission on modern platforms. **Crashlytics** and **Analytics** are production's eyes: crashes grouped with version and device context, and behavior events measuring what users actually do, not what you assume; both need privacy discipline, sending no sensitive personal data in events or crash logs.",
      "Professional honesty demands the cost and lock-in faces. **Cost**: the free plan is generous for starting, but usage pricing—document reads and writes, data transfer, auth operations—means your success raises your bill, and a badly designed query reading thousands of documents per screen can shock you with a bill; monitor usage with budget alerts from day one, design economical queries, and know your plan limits before launch, not after the invoice. **Vendor lock-in**: your data sits in Firestore in its format, your auth at Google, your rules in its language, so leaving for a custom backend is a real migration project, not a configuration switch. This is no automatic rejection—every ready platform is lock-in to some degree, and launch speed may be worth multiples of a possible future migration cost—but it is a conscious decision: soften lock-in by isolating Firebase behind your data-layer repositories as you learned, keeping UI and business logic portable, making migration a repository-implementation swap, not an app rewrite. And when is your own backend wiser? When business logic is too complex for rules to reduce, data is deeply relational, data-sovereignty or fixed predictable cost is required, or a backend team already exists. Decide by product and team shape, like every decision in this unit.",
    ],
    sections: [
      {
        title: {
          ar: "الإعداد بـ`flutterfire CLI` وتهيئة نظيفة",
          en: "Setup with the flutterfire CLI and clean initialization",
        },
        paragraphs: {
          ar: [
            "خطوات الإعداد القياسية: أنشئ مشروع `Firebase` من وحدة التحكم، ثبّت `Firebase CLI` وسجل دخولك، فعّل `flutterfire_cli`، ثم شغّل `flutterfire configure` داخل مشروع `Flutter` فيختار مشروعك ويسجل تطبيقات `Android` و`iOS` والويب ويولّد `lib/firebase_options.dart`. في `main` هيّئ `WidgetsFlutterBinding` ثم `Firebase.initializeApp` بخيارات المنصة الحالية قبل `runApp`، حتى لا تستدعي أي خدمة قبل جاهزية المنصة. أضف حزم الخدمات التي تحتاجها فعلًا فقط؛ كل حزمة إضافية حجم تطبيق وسطح صيانة. وافصل بيئاتك منذ البداية: مشروع تطوير ومشروع إنتاج منفصلان على الأقل، حتى لا تختبر على بيانات مستخدمين حقيقيين ولا تلوث تحليلات الإنتاج بتجاربك.",
            "غلّف خدمات `Firebase` خلف مستودعاتك من أول يوم: مستودع مصادقة يعرض تيار مستخدم بلغة مجالك، ومستودع بيانات يعرض نماذج لا مستندات خامًا. الواجهة لا تستورد `cloud_firestore` ولا تعرف أسماء مجموعات؛ بهذا يبقى اختبار منطق العمل بمستودعات وهمية ممكنًا، وتصبح هجرة مستقبلية استبدال تنفيذ لا جراحة منتشرة. محاكيات `Firebase` المحلية (`Emulator Suite`) تتيح تطويرًا واختبار قواعد ومصادقة وقاعدة دون لمس مشروع حقيقي أو دفع كلفة، وهي عادة فرق محترفة لا رفاهية. وثّق خطوات الإعداد في `README` المشروع حتى يعيدها أي مطور جديد دون تخمين، واجعل ملفات الإعداد المولدة في المستودع كما توصي الوثائق، مع فهم أنها ليست أسرارًا وأن الحماية في القواعد.",
          ],
          en: [
            "Standard setup steps: create a Firebase project from the console, install the Firebase CLI and sign in, activate flutterfire_cli, then run `flutterfire configure` inside the Flutter project to select your project, register Android, iOS, and web apps, and generate `lib/firebase_options.dart`. In main, initialize WidgetsFlutterBinding then `Firebase.initializeApp` with the current platform's options before runApp, so no service is called before the platform is ready. Add only the service packages you actually need; each extra package is app size and maintenance surface. Separate environments from the start: at least distinct development and production projects, so you never test on real users' data or pollute production analytics with experiments.",
            "Wrap Firebase services behind your repositories from day one: an auth repository exposing a user stream in your domain language, a data repository exposing models, not raw documents. The UI never imports cloud_firestore or knows collection names; business-logic testing with fake repositories stays possible, and future migration becomes an implementation swap, not sprawling surgery. Local Firebase emulators (Emulator Suite) enable developing and testing rules, auth, and database without touching a real project or paying cost, a professional team habit, not a luxury. Document setup steps in the project README so any new developer repeats them without guessing, and keep generated configuration files in the repository as the docs recommend, understanding they are not secrets and protection lives in the rules.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/material.dart';
import 'firebase_options.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp(
    options: DefaultFirebaseOptions.currentPlatform,
  );
  runApp(const MyApp());
}

// Setup commands (run once, documented in README):
//   npm install -g firebase-tools
//   firebase login
//   dart pub global activate flutterfire_cli
//   flutterfire configure
//     -> registers platform apps, generates
//        lib/firebase_options.dart
//
// Add only the services you use:
//   flutter pub add firebase_auth cloud_firestore
//   flutter pub add firebase_messaging
//   flutter pub add firebase_crashlytics
//
// Separate projects for development and production.
// Configuration files are not secrets: security rules
// are the protection, not hiding the project id.`,
          explanation: {
            ar: "تهيئة قبل `runApp` بخيارات منصة مولدة من `flutterfire configure`، وحزم خدمات بحسب الحاجة فقط، وبيئات منفصلة للتطوير والإنتاج.",
            en: "Initialization before runApp with platform options generated by flutterfire configure, service packages only as needed, and separate development and production environments.",
          },
          expectedOutput: `// App starts with Firebase ready on every platform.
// Calling Auth/Firestore before initializeApp would
// throw: initialization order is part of correctness.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ملفات الإعداد ليست أسرارًا",
            en: "Note: configuration files are not secrets",
          },
          body: {
            ar: "معرّف مشروع `Firebase` ومفاتيح إعداد العميل تظهر في تطبيقك المنشور حتمًا، وإخفاؤها وهم حماية. الحماية الحقيقية قواعد أمان محكمة ومفاتيح خادم سرية لا تدخل التطبيق أبدًا؛ فرّق بين إعداد عميل عام وسر خادم.",
            en: "Your Firebase project id and client configuration keys inevitably appear in your published app, and hiding them is protection theater. Real protection is tight security rules and server secret keys that never enter the app; distinguish public client configuration from server secrets.",
          },
        },
      },
      {
        title: {
          ar: "`Auth` و`Firestore` خلف مستودعات وقواعد أمان محكمة",
          en: "Auth and Firestore behind repositories with tight security rules",
        },
        paragraphs: {
          ar: [
            "مستودع المصادقة يعرض للواجهة تيار حالة بلغة المجال — مستخدم مسجل بمعرّفه وبريده أو لا أحد — ويخفي `FirebaseAuth` خلفه، فتبني الشاشات توجيهها على التيار: مسجل إلى الرئيسية، غير مسجل إلى تسجيل الدخول، دون فحص يدوي متناثر. أخطاء المصادقة ترسم إلى رسائل مفهومة كما تعلمت في رسم الأخطاء، ولا تكشف هل البريد مسجل أصلًا في سياقات حساسة. مستودع البيانات يحول مستندات `Firestore` إلى نماذجك عند الحدود، ويعرض تيارات مراقبة (`snapshots`) تتحول إلى تيارات نماذج تحدّث الواجهة لحظيًا، مع ذاكرة `Firestore` المحلية المدمجة التي تمنح عملًا دون اتصال أساسيًا يجب فهم حدوده لا افتراض سحره.",
            "قواعد الأمان عقدك الأمني المكتوب: كل مجموعة لها قواعد قراءة وكتابة تربط المستند بمالكه وتتحقق من المصادقة وشكل الحقول. قاعدة تقدم تعليمي مثلًا: لا يقرأ ولا يكتب إلا مالكه المسجل، وحقول محددة بأنواع محددة، ولا حذف إلا بشروط. اختبر القواعد بمحاكي ووحدات اختبار قواعد قبل كل نشر، وعامل تغييرها كتغيير شيفرة أمنية بمراجعة، لأن خطأ قاعدة واحدة قد يفتح قاعدتك للعالم أو يقفلها على مستخدميك. وتذكر أن القواعد تتحقق من **من** و**ما الشكل**، لكن منطق عمل معقدًا — خصم مخزون، تحقق دفع — لا تختزله قاعدة؛ مكانه وظائف سحابية أو خادمك، والعميل لا يُوثق به أبدًا في حسابات مالية أو صلاحيات.",
          ],
          en: [
            "The auth repository exposes a domain-language state stream to the UI—a signed-in user with id and email, or nobody—hiding FirebaseAuth behind it, so screens route on the stream: signed in to home, signed out to sign-in, without scattered manual checks. Auth errors map to understandable messages as you learned in error mapping, without revealing whether an email is registered in sensitive contexts. The data repository converts Firestore documents to your models at the boundary and exposes watch streams (`snapshots`) becoming model streams updating the UI in realtime, with Firestore's built-in local cache granting basic offline work whose limits you must understand, not assume magic.",
            "Security rules are your written security contract: every collection has read/write rules binding documents to their owner and validating authentication and field shape. A learning-progress rule, for example: only its signed-in owner reads and writes, specific fields with specific types, deletion only under conditions. Test rules with the emulator and rule unit tests before every publish, and treat changing them as a security-code change with review, because one rule error can open your database to the world or lock out your users. Remember rules validate **who** and **what shape**, but complex business logic—inventory deduction, payment verification—does not reduce to a rule; its place is cloud functions or your server, and the client is never trusted with financial calculations or permissions.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

// Domain user: the UI never sees Firebase types.
class AppUser {
  const AppUser({required this.id, required this.email});
  final String id;
  final String email;
}

class AuthRepository {
  AuthRepository(this._auth);
  final FirebaseAuth _auth;

  Stream<AppUser?> watchUser() {
    return _auth.authStateChanges().map(
          (user) => user == null
              ? null
              : AppUser(id: user.uid, email: user.email ?? ''),
        );
  }

  Future<void> signIn(String email, String password) async {
    try {
      await _auth.signInWithEmailAndPassword(
        email: email,
        password: password,
      );
    } on FirebaseAuthException {
      // Map to a classified, user-safe error upstream.
      throw StateError('sign-in failed');
    }
  }

  Future<void> signOut() => _auth.signOut();
}

class ProgressRepository {
  ProgressRepository(this._firestore);
  final FirebaseFirestore _firestore;

  // Realtime model stream for one user's progress only.
  Stream<List<Map<String, dynamic>>> watchProgress(
    String userId,
  ) {
    return _firestore
        .collection('users')
        .doc(userId)
        .collection('progress')
        .snapshots()
        .map(
          (snapshot) =>
              snapshot.docs.map((doc) => doc.data()).toList(),
        );
  }
}`,
          explanation: {
            ar: "مصادقة وبيانات خلف مستودعات بلغة المجال: تيار حالة يوجه الشاشات، وتيارات مستندات تتحول عند الحدود، وأخطاء ترسم لا تسرب خامًا.",
            en: "Auth and data behind domain-language repositories: a state stream routing screens, document streams converted at the boundary, and errors mapped, never leaked raw.",
          },
          expectedOutput: `// Signed out -> watchUser emits null -> sign-in screen.
// Signed in  -> AppUser -> home; progress updates live
// as Firestore documents change on any device.`,
        },
        table: {
          title: {
            ar: "جدول قرار: `Firebase` أم باك إند خاص؟",
            en: "Decision table: Firebase or a custom backend?",
          },
          headers: {
            ar: [
              "السياق",
              "الاختيار الأنسب",
              "المكسب الرئيسي",
              "الثمن المدفوع",
            ],
            en: ["Context", "Best-fit choice", "Main gain", "Price paid"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج أولي أو منتج ناشئ فريق صغير",
                "`Firebase`",
                "انطلاق بأيام بمصادقة ومزامنة وإشعارات جاهزة",
                "كلفة استخدام وارتباط بمورّد",
              ],
              cellsEn: [
                "Prototype or emerging product, small team",
                "Firebase",
                "Launch in days with ready auth, sync, notifications",
                "Usage cost and vendor lock-in",
              ],
            },
            {
              cellsAr: [
                "بيانات مستندية ومزامنة لحظية جوهرية",
                "`Firebase` مع `Firestore`",
                "تيارات لحظية وذاكرة محلية مدمجة",
                "استعلامات محدودة وتكرار بيانات محسوب",
              ],
              cellsEn: [
                "Documentary data with essential realtime sync",
                "Firebase with Firestore",
                "Realtime streams and built-in local cache",
                "Limited queries and calculated data duplication",
              ],
            },
            {
              cellsAr: [
                "منطق عمل معقد وبيانات علائقية عميقة",
                "باك إند خاص",
                "تحكم كامل واستعلامات وعلاقات بلا حدود منصة",
                "أشهر بناء وتشغيل وأمان على عاتقك",
              ],
              cellsEn: [
                "Complex business logic and deeply relational data",
                "Custom backend",
                "Full control, queries and relations without platform limits",
                "Months of building, operations, and security on you",
              ],
            },
            {
              cellsAr: [
                "كلفة ثابتة متوقعة أو سيادة بيانات صارمة",
                "باك إند خاص",
                "تسعير بنية تحتية متوقع ومكان بيانات تختاره",
                "إدارة خوادم ونسخ احتياطي وتوسع بنفسك",
              ],
              cellsEn: [
                "Fixed predictable cost or strict data sovereignty",
                "Custom backend",
                "Predictable infrastructure pricing and chosen data location",
                "Managing servers, backup, and scaling yourself",
              ],
            },
            {
              cellsAr: [
                "فريق باك إند قائم وعقد `REST` ناضج",
                "باك إند خاص غالبًا",
                "استثمار قائم لا يعاد بناؤه على منصة جديدة",
                "سرعة انطلاق ميزات جديدة أبطأ",
              ],
              cellsEn: [
                "Existing backend team and mature REST contract",
                "Usually custom backend",
                "Existing investment not rebuilt on a new platform",
                "Slower launch speed for new features",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: قاعدة مفتوحة تعني قاعدة مكشوفة للعالم",
            en: "Security: an open rule means a database exposed to the world",
          },
          body: {
            ar: "قواعد التجربة التي تسمح بالقراءة والكتابة للجميع تنتهي صلاحيتها عادة بعد مدة، لكن نشر تطبيق بها أو نسيانها يعني أن أي شخص يقرأ بيانات مستخدميك ويعدلها. انشر بقواعد مالك صارمة مختبرة بالمحاكي، وراجعها مع كل مجموعة جديدة.",
            en: "Trial rules allowing everyone read and write usually expire after a period, but shipping an app with them or forgetting them means anyone reads and modifies your users' data. Ship with strict owner rules tested in the emulator, and review them with every new collection.",
          },
        },
      },
      {
        title: {
          ar: "إشعارات وأعطال وتحليلات: عينا الإنتاج وكلفة النمو",
          en: "Messaging, crashes, and analytics: production eyes and growth cost",
        },
        paragraphs: {
          ar: [
            "`Cloud Messaging` يمنحك قناة إشعارات عبر `Android` و`iOS` برموز أجهزة: اطلب إذن المستخدم صراحة في الوقت المناسب لا عند أول فتح، واحفظ رمز كل جهاز مرتبطًا بمستخدمه في قاعدتك، وحدّثه عند تغيره، ونظّف الرموز الميتة حين يرد الخادم ببطلانها، وإلا تراكمت أخطاء إرسال وكلفة. الإشعار أداة احتفاظ قوية وازعاج سريع في آن: أرسل ما يفيد المستخدم فعلًا بتوقيت محترم، وقس فتحه وأثره، فإشعارات كثيرة رخيصة تقنيًا وغالية ثقة. معالجة الإشعار تختلف بحالة التطبيق — مفتوح، خلفية، مغلق — فاختبر الحالات الثلاث على أجهزة حقيقية لا محاكي فقط، واجعل الضغط على الإشعار يقود لشاشة ذات معنى لا للرئيسية دائمًا.",
            "`Crashlytics` يجمع أعطال الإنتاج مجمعة ببصمة سبب وإصدار وجهاز، فيحول «التطبيق ينهار عندي» إلى تقرير قابل للإصلاح، بشرط رفع رموز فك التعتيم (`Symbols`) لإصداراتك وإلا قرأت تقارير مشفرة. `Analytics` يقيس أحداثًا تعرّفها أنت — إكمال درس، بدء اشتراك — فيبني قرارات منتج على سلوك حقيقي، بشرط انضباط خصوصية وموافقات منصات وقوانين. وكلفة النمو تراقب من اليوم الأول: تنبيهات ميزانية في وحدة تحكم الفوترة، ولوحات استخدام لكل خدمة، واستعلامات `Firestore` مقتصدة لا تقرأ مجموعة كاملة لعرض عشرة عناصر، وترقيم صفحات وحدود استعلام صريحة. نجاح مفاجئ بلا مراقبة قد يعني فاتورة مفاجئة؛ نجاح مراقب يعني كلفة متناسبة مع قيمة تصل مستخدمين يدفعون أو سييدفعون.",
          ],
          en: [
            "Cloud Messaging gives you a notification channel across Android and iOS via device tokens: request user permission explicitly at the right moment, not first open; store each device token bound to its user in your database; refresh it on change; and clean dead tokens when the server reports them invalid, or send errors and cost accumulate. Notifications are a strong retention tool and a fast annoyance at once: send what genuinely benefits the user at a respectful time, and measure opens and impact, because many notifications are technically cheap and expensive in trust. Notification handling differs by app state—foreground, background, terminated—so test all three on real devices, not only an emulator, and make tapping a notification lead to a meaningful screen, not always home.",
            "Crashlytics collects production crashes grouped by cause fingerprint, version, and device, turning 'the app crashes for me' into a fixable report, provided you upload deobfuscation symbols for your releases or you read encrypted reports. Analytics measures events you define—lesson completion, subscription start—building product decisions on real behavior, provided privacy discipline and platform and legal consents. Growth cost is monitored from day one: budget alerts in the billing console, usage dashboards per service, economical Firestore queries never reading a whole collection to show ten items, and explicit pagination and query limits. Surprise success without monitoring can mean a surprise bill; monitored success means cost proportional to value reaching users who pay or will pay.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:firebase_messaging/firebase_messaging.dart';

// Request permission at a meaningful moment, store the
// device token bound to the user, keep it fresh.
Future<void> registerForNotifications(
  String userId,
  Future<void> Function(String userId, String token) saveToken,
) async {
  final messaging = FirebaseMessaging.instance;
  final settings = await messaging.requestPermission();
  if (settings.authorizationStatus !=
      AuthorizationStatus.authorized) {
    return; // Respect refusal; never nag on every open.
  }
  final token = await messaging.getToken();
  if (token != null) {
    await saveToken(userId, token);
  }
  // Tokens rotate: persist every refresh.
  messaging.onTokenRefresh.listen(
    (newToken) => saveToken(userId, newToken),
  );
}

// Economical Firestore query: limit and paginate,
// never read a whole collection to show ten items.
// final page = await firestore
//     .collection('courses')
//     .orderBy('title')
//     .limit(20)
//     .get();
// Every document read counts in cost: query design
// is financial design. Budget alerts from day one.`,
          explanation: {
            ar: "إذن إشعارات باحترام رفض المستخدم، ورمز جهاز يحفظ مرتبطًا بمستخدمه ويحدّث عند دورانه، واستعلامات مقتصدة بحدود لأن كل قراءة مستند كلفة.",
            en: "Notification permission respecting user refusal, a device token stored bound to its user and refreshed on rotation, and economical limited queries because every document read is cost.",
          },
          expectedOutput: `// Permission granted -> token saved for this user.
// Token rotates -> saved token updates automatically.
// Course list reads 20 documents, not the whole
// collection: cost stays proportional to value.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فاتورة النجاح المفاجئة",
            en: "Warning: the surprise success bill",
          },
          body: {
            ar: "تسعير الاستخدام يعني أن انتشارًا مفاجئًا أو استعلامًا يقرأ آلاف المستندات لكل شاشة قد يولّد فاتورة صادمة قبل أن تنتبه. فعّل تنبيهات ميزانية وحدود استخدام منذ اليوم الأول، وراجع لوحات الاستهلاك أسبوعيًا في النمو.",
            en: "Usage pricing means sudden virality or a query reading thousands of documents per screen can generate a shocking bill before you notice. Enable budget alerts and usage limits from day one, and review consumption dashboards weekly during growth.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "النشر بقواعد أمان مفتوحة للتجربة",
          en: "Shipping with open trial security rules",
        },
        body: {
          ar: "العميل يتصل مباشرة وقواعد الأمان خط الدفاع الوحيد؛ قاعدة «للجميع» تعني بيانات مستخدميك مكشوفة قراءة وكتابة لأي شخص. قواعد مالك صارمة مختبرة بالمحاكي قبل النشر، ومراجعة مع كل مجموعة جديدة.",
          en: "The client connects directly and security rules are the only defense; an 'everyone' rule means your users' data exposed read/write to anyone. Strict owner rules tested in the emulator before shipping, reviewed with every new collection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استعلامات تقرأ المجموعة كاملة لعرض عشرة عناصر",
          en: "Queries reading the whole collection to show ten items",
        },
        body: {
          ar: "كل قراءة مستند في `Firestore` كلفة؛ جلب مجموعة كاملة وفلترتها في العميل يضاعف الفاتورة والزمن مع كل نمو. حدود وترقيم وفهارس واستعلامات حول حاجة الشاشة بالضبط.",
          en: "Every Firestore document read is cost; fetching a whole collection and filtering on the client multiplies bill and latency with every growth. Limits, pagination, indexes, and queries shaped exactly to the screen's need.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ارتباط بمورّد غير واعٍ بلا عزل خلف مستودعات",
          en: "Unconscious vendor lock-in without repository isolation",
        },
        body: {
          ar: "استدعاءات `Firebase` مبعثرة في الودجتات تجعل أي هجرة مستقبلية إعادة كتابة تطبيق. اعزل الخدمات خلف مستودعات لغة مجال منذ اليوم الأول، فيبقى الارتباط قرارًا مخففًا قابلًا للعكس بكلفة محدودة.",
          en: "Firebase calls scattered in widgets make any future migration an app rewrite. Isolate services behind domain-language repositories from day one, keeping lock-in a softened, reversible decision at bounded cost.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قواعد أمان لتقدم تعليمي خاص بمالكه",
          en: "Security rules for owner-private learning progress",
        },
        prompt: {
          ar: "بيانات تقدم كل مستخدم تحت `users/{userId}/progress/{lessonId}` بحقول `completed` منطقي و`updatedAt` زمني. اكتب قواعد أمان تمنع أي وصول لغير المالك المسجل، وتتحقق من شكل الحقول، واشرح كيف تختبرها بالمحاكي قبل النشر.",
          en: "Each user's progress lives under users/{userId}/progress/{lessonId} with a boolean completed and timestamp updatedAt. Write security rules denying any access to non-owners, validating field shape, and explain how you test them in the emulator before publishing.",
        },
        requirements: {
          ar: [
            "لا قراءة ولا كتابة إلا لمستخدم مسجل هو مالك المسار نفسه.",
            "التحقق من وجود الحقلين ونوعيهما ورفض حقول إضافية عشوائية.",
            "حذف مقيد أو ممنوع بقرار مبرر صراحة.",
            "خطة اختبار محاكي: مالك ينجح، غريب يرفض، غير مسجل يرفض، شكل فاسد يرفض.",
          ],
          en: [
            "No read or write except a signed-in user who owns the path itself.",
            "Validate both fields' presence and types, rejecting random extra fields.",
            "Deletion restricted or denied with an explicitly justified decision.",
            "An emulator test plan: owner succeeds, stranger denied, signed-out denied, corrupt shape denied.",
          ],
        },
        hint: {
          ar: "قارن `request.auth.uid` بمعرّف المسار، وافحص `request.resource.data` مفاتيح وأنواعًا قبل السماح بالكتابة.",
          en: "Compare request.auth.uid with the path id, and inspect request.resource.data keys and types before allowing writes.",
        },
        solution: {
          language: "dart",
          code: `// firestore.rules
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /users/{userId}/progress/{lessonId} {
//       function isOwner() {
//         return request.auth != null
//           && request.auth.uid == userId;
//       }
//       function validShape() {
//         let data = request.resource.data;
//         return data.keys().hasOnly(
//                  ['completed', 'updatedAt'])
//           && data.completed is bool
//           && data.updatedAt is timestamp;
//       }
//       allow read: if isOwner();
//       allow create, update: if isOwner() && validShape();
//       // Deletion denied: progress history is kept;
//       // account deletion runs server-side instead.
//       allow delete: if false;
//     }
//   }
// }
//
// Emulator test plan before publishing:
// 1. Owner reads/writes own progress      -> allowed
// 2. Stranger reads another user's path   -> denied
// 3. Signed-out request                   -> denied
// 4. Extra field or wrong type            -> denied
// 5. Owner attempts delete                -> denied
// Rules are security code: review every change.`,
          explanation: {
            ar: "قواعد تربط المسار بمالكه المسجل وتتحقق من شكل الحقول وتمنع الحذف بقرار مبرر، مع خطة اختبار محاكي تغطي النجاح والرفض بأنواعه قبل النشر.",
            en: "Rules binding the path to its signed-in owner, validating field shape, and denying deletion with a justified decision, plus an emulator test plan covering success and every denial kind before publishing.",
          },
        },
      },
      {
        title: {
          ar: "قرار منصة لمنتجين مختلفين بجدول صادق",
          en: "A platform decision for two different products with an honest table",
        },
        prompt: {
          ar: "منتج أول: تطبيق محادثة ناشئ بفريق فردي يحتاج مصادقة ومزامنة لحظية وإشعارات خلال أسابيع. منتج ثانٍ: نظام محاسبة بمنطق مالي معقد وبيانات علائقية ومتطلبات سيادة بيانات. قرر لكل منهما `Firebase` أم باك إند خاص مع تبرير بالكلفة والارتباط وسرعة الانطلاق، واذكر كيف تخفف ارتباط الأول.",
          en: "Product one: an emerging chat app by a solo developer needing auth, realtime sync, and notifications within weeks. Product two: an accounting system with complex financial logic, relational data, and data-sovereignty requirements. Decide Firebase or custom backend for each, justified by cost, lock-in, and launch speed, and state how you soften the first's lock-in.",
        },
        requirements: {
          ar: [
            "قرار مختلف لكل منتج مبرر بشكل المنتج والفريق لا بالحماس.",
            "كلفة الاستخدام ومراقبتها مذكورة لاختيار `Firebase`.",
            "تخفيف الارتباط بعزل خلف مستودعات موصوف عمليًا.",
            "منطق مالي لا يوثق بالعميل ولا تختزله قواعد، مذكور صراحة للثاني.",
          ],
          en: [
            "A different decision per product justified by product and team shape, not enthusiasm.",
            "Usage cost and its monitoring stated for the Firebase choice.",
            "Lock-in softening via repository isolation described practically.",
            "Financial logic never trusted to the client nor reduced to rules, stated explicitly for the second.",
          ],
        },
        hint: {
          ar: "طابق كل منتج مع صفوف جدول القرار: سرعة انطلاق ومزامنة لحظية مقابل منطق معقد وسيادة بيانات.",
          en: "Match each product to decision-table rows: launch speed and realtime sync versus complex logic and data sovereignty.",
        },
        solution: {
          language: "dart",
          code: `// Product 1 (chat, solo, weeks): Firebase.
// - Auth + Firestore realtime streams + FCM ready-made;
//   building equivalents alone takes months.
// - Cost: usage pricing monitored with budget alerts
//   from day one; queries limited and paginated.
// - Lock-in softened: all Firebase calls behind
//   AuthRepository / ChatRepository interfaces in
//   domain language; UI and logic stay portable, so
//   migration swaps repository implementations only.
//
// Product 2 (accounting): custom backend.
// - Financial logic (balances, tax, audit) must run
//   server-side under full control; the client is
//   never trusted and rules cannot reduce this logic.
// - Deeply relational data needs SQL joins/reports.
// - Data sovereignty fixes where data lives; cost is
//   predictable infrastructure, not per-read usage.
// - Price paid honestly: months of backend, security,
//   operations, and backup owned by the team.
//
// Same developer, opposite decisions: problem shape
// decides, not platform enthusiasm.`,
          explanation: {
            ar: "قراران متعاكسان لمطور واحد لأن شكل المشكلة يقرر: سرعة ومزامنة للأول مع تخفيف ارتباط ومراقبة كلفة، وتحكم وسيادة ومنطق خادمي للثاني بثمن تشغيل معلن.",
            en: "Opposite decisions for one developer because problem shape decides: speed and sync for the first with softened lock-in and cost monitoring, control, sovereignty, and server logic for the second at a declared operations price.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Firebase` منصة باك إند جاهزة تشتري سرعة انطلاق بمصادقة ومزامنة وإشعارات دون إدارة خوادم.",
      "العميل يتصل مباشرة فقواعد الأمان خط دفاعك الوحيد؛ قواعد مالك صارمة مختبرة بالمحاكي قبل النشر.",
      "كل قراءة مستند كلفة؛ استعلامات مقتصدة ومراقبة ميزانية منذ اليوم الأول تمنع فاتورة مفاجئة.",
      "الارتباط بالمورّد حقيقي ويخفف بعزل الخدمات خلف مستودعات لغة مجال منذ اليوم الأول.",
      "منطق معقد وبيانات علائقية وسيادة بيانات تبرر باك إند خاص رغم بطء انطلاقه؛ الشكل يقرر لا الحماس.",
    ],
    takeawaysEn: [
      "Firebase is a ready backend platform buying launch speed with auth, sync, and notifications without server management.",
      "The client connects directly, so security rules are your only defense; strict owner rules tested in the emulator before shipping.",
      "Every document read is cost; economical queries and budget monitoring from day one prevent a surprise bill.",
      "Vendor lock-in is real and softened by isolating services behind domain-language repositories from day one.",
      "Complex logic, relational data, and data sovereignty justify a custom backend despite slower launch; shape decides, not enthusiasm.",
    ],
    glossary: [
      {
        term: "Backend-as-a-Service",
        definition: {
          ar: "منصة باك إند جاهزة تدير المصادقة والبيانات والإشعارات نيابة عنك مقابل كلفة استخدام وارتباط بمورّد.",
          en: "A ready backend platform managing auth, data, and notifications for you in exchange for usage cost and vendor lock-in.",
        },
      },
      {
        term: "Security Rules",
        definition: {
          ar: "قواعد مكتوبة تحدد من يقرأ ويكتب كل مستند وبأي شكل، خط الدفاع الوحيد عند اتصال العميل مباشرة.",
          en: "Written rules determining who reads and writes each document in what shape, the only defense when the client connects directly.",
        },
      },
      {
        term: "Firestore",
        definition: {
          ar: "قاعدة بيانات مستندية لحظية تدفع التحديثات بتيارات، بلا وصلات، وكلفة بحسب قراءات المستندات وكتاباتها.",
          en: "A realtime document database pushing updates as streams, without joins, priced by document reads and writes.",
        },
      },
      {
        term: "Lock-in",
        definition: {
          ar: "ارتباط بمنصة مورّد يجعل المغادرة مشروع هجرة، يخفف بعزل الخدمات خلف مستودعات لغة مجال.",
          en: "Dependence on a vendor platform making departure a migration project, softened by isolating services behind domain-language repositories.",
        },
      },
      {
        term: "Denormalization",
        definition: {
          ar: "تكرار محسوب للبيانات عبر مستندات لتعويض غياب الوصلات وجعل استعلامات الشاشات مباشرة.",
          en: "Calculated data duplication across documents compensating for absent joins and making screen queries direct.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-firebase-integration-demo.dart
// Pure Dart simulation: an auth state machine, owner-only
// security-rule checks, and a realtime progress stream.
// No Firebase, deterministic output.
// Run: dart run flutter-firebase-integration-demo.dart

import 'dart:async';

enum AuthPhase { signedOut, signingIn, signedIn }

class AuthMachine {
  AuthPhase _phase = AuthPhase.signedOut;
  String? _userId;
  final _controller =
      StreamController<({AuthPhase phase, String? userId})>
          .broadcast();

  Stream<({AuthPhase phase, String? userId})> get changes =>
      _controller.stream;

  void _emit() =>
      _controller.add((phase: _phase, userId: _userId));

  Future<void> signIn(String email, String password) async {
    _phase = AuthPhase.signingIn;
    _emit();
    await Future<void>.delayed(
      const Duration(milliseconds: 30),
    );
    if (password.length < 6) {
      _phase = AuthPhase.signedOut;
      _emit();
      print('sign-in rejected: weak password');
      return;
    }
    _userId = 'user-learner';
    _phase = AuthPhase.signedIn;
    _emit();
    print('signed in as \$_userId');
  }

  void signOut() {
    _phase = AuthPhase.signedOut;
    _userId = null;
    _emit();
    print('signed out');
  }

  Future<void> dispose() => _controller.close();
}

// Security-rule simulation: owner-only, valid shape only.
bool ruleAllows({
  required String? authUid,
  required String pathOwnerId,
  required Map<String, Object?> data,
}) {
  if (authUid == null) return false; // signed out: denied
  if (authUid != pathOwnerId) return false; // stranger
  final keys = data.keys.toSet();
  if (keys.length != 2 ||
      !keys.contains('completed') ||
      !keys.contains('updatedAt')) {
    return false; // corrupt shape
  }
  return data['completed'] is bool;
}

Future<void> main() async {
  final auth = AuthMachine();
  final subscription = auth.changes.listen((state) {
    print('auth stream: \${state.phase} '
        '(user: \${state.userId})');
  });

  await auth.signIn('learner@example.com', '123');
  await auth.signIn('learner@example.com', 'secret6');

  final valid = {'completed': true, 'updatedAt': 'now'};
  print('owner writes own progress: '
      '\${ruleAllows(authUid: 'u1', pathOwnerId: 'u1', data: valid)}');
  print('stranger writes other progress: '
      '\${ruleAllows(authUid: 'u2', pathOwnerId: 'u1', data: valid)}');
  print('signed-out writes progress: '
      '\${ruleAllows(authUid: null, pathOwnerId: 'u1', data: valid)}');
  print('corrupt shape from owner: '
      '\${ruleAllows(authUid: 'u1', pathOwnerId: 'u1', data: {'completed': 'yes'})}');

  auth.signOut();
  await Future<void>.delayed(
    const Duration(milliseconds: 10),
  );
  await subscription.cancel();
  await auth.dispose();
  print('rules are the only defense: owner + shape, '
      'or denied');
}`,
    quiz: [
      {
        questionAr:
          "تطبيق نُشر بقواعد `Firestore` تجريبية تسمح بالقراءة والكتابة للجميع، واكتشف باحث أن بيانات المستخدمين قابلة للقراءة والتعديل من أي شخص. ما أصل الكارثة؟",
        questionEn:
          "An app shipped with trial Firestore rules allowing everyone read and write, and a researcher found user data readable and modifiable by anyone. What is the disaster's root?",
        optionsAr: [
          "ملفات إعداد `Firebase` ظهرت في التطبيق المنشور",
          "العميل يتصل مباشرة وقواعد الأمان خط الدفاع الوحيد؛ قاعدة مفتوحة تعني قاعدة مكشوفة للعالم",
          "حزمة `cloud_firestore` فيها ثغرة معروفة",
          "المستخدمون اختاروا كلمات مرور ضعيفة",
        ],
        optionsEn: [
          "Firebase configuration files appeared in the published app",
          "The client connects directly and security rules are the only defense; an open rule means a database exposed to the world",
          "The cloud_firestore package has a known vulnerability",
          "Users chose weak passwords",
        ],
        answer: 1,
        explanationAr:
          "إعداد العميل عام بطبيعته ولا يحمي شيئًا؛ الحماية قواعد مالك صارمة مختبرة، وغيابها يفتح القاعدة لكل من يعرف معرّف المشروع.",
        explanationEn:
          "Client configuration is public by nature and protects nothing; protection is strict tested owner rules, and their absence opens the database to anyone knowing the project id.",
      },
      {
        questionAr:
          "شاشة قائمة تجلب مجموعة `Firestore` كاملة من عشرة آلاف مستند لتفلترها في العميل وتعرض عشرة عناصر، فتضخمت الفاتورة والزمن مع النمو. ما الإصلاح؟",
        questionEn:
          "A list screen fetches a whole Firestore collection of ten thousand documents to filter on the client and show ten items; bill and latency ballooned with growth. What is the fix?",
        optionsAr: [
          "تخزين المجموعة كاملة في ذاكرة الهاتف بعد أول جلب",
          "ترقية خطة الفوترة لتتحمل القراءات",
          "استعلام حول حاجة الشاشة بالضبط بحدود وترقيم وفهارس، لأن كل قراءة مستند كلفة",
          "جلب المجموعة مرة واحدة يوميًا لكل مستخدم",
        ],
        optionsEn: [
          "Store the whole collection in phone memory after first fetch",
          "Upgrade the billing plan to absorb the reads",
          "Query exactly the screen's need with limits, pagination, and indexes, because every document read is cost",
          "Fetch the collection once daily per user",
        ],
        answer: 2,
        explanationAr:
          "تسعير القراءات يجعل تصميم الاستعلام قرارًا ماليًا؛ حدود وترقيم وفهارس تقرأ ما تعرضه الشاشة فقط لا المجموعة كلها.",
        explanationEn:
          "Per-read pricing makes query design a financial decision; limits, pagination, and indexes read only what the screen shows, not the whole collection.",
      },
      {
        questionAr:
          "فريق فردي يطلق تطبيق محادثة ناشئًا يحتاج مصادقة ومزامنة لحظية وإشعارات خلال أسابيع، ويخشى الارتباط بمورّد. ما القرار المتوازن؟",
        questionEn:
          "A solo developer launches an emerging chat app needing auth, realtime sync, and notifications within weeks, fearing vendor lock-in. What is the balanced decision?",
        optionsAr: [
          "بناء باك إند كامل من الصفر تجنبًا لأي ارتباط مهما تأخر الانطلاق",
          "استخدام `Firebase` باستدعاءات مبعثرة في الودجتات لسرعة قصوى",
          "تأجيل الإطلاق حتى توظيف فريق باك إند",
          "`Firebase` لسرعة الانطلاق مع عزل خلف مستودعات لغة مجال ومراقبة كلفة، فيخف الارتباط وتبقى الهجرة ممكنة",
        ],
        optionsEn: [
          "Build a full backend from scratch avoiding any lock-in however late the launch",
          "Use Firebase with calls scattered in widgets for maximum speed",
          "Postpone launch until hiring a backend team",
          "Firebase for launch speed with isolation behind domain-language repositories and cost monitoring, softening lock-in and keeping migration possible",
        ],
        answer: 3,
        explanationAr:
          "شكل المنتج والفريق يبرر المنصة الجاهزة، والارتباط يدار بعزل مستودعات ومراقبة كلفة لا برفض سرعة الانطلاق ولا بفوضى استدعاءات.",
        explanationEn:
          "Product and team shape justify the ready platform, and lock-in is managed by repository isolation and cost monitoring, not by refusing launch speed or scattering calls.",
      },
      {
        questionAr:
          "نظام محاسبة بمنطق مالي معقد وبيانات علائقية عميقة ومتطلبات سيادة بيانات يقترح فريقه `Firebase` وحده لأن «العميل سيحسب الأرصدة والقواعد ستتحقق». ما الرد الأدق؟",
        questionEn:
          "An accounting system with complex financial logic, deeply relational data, and data-sovereignty requirements; its team proposes Firebase alone because 'the client will compute balances and rules will validate'. What is the most accurate reply?",
        optionsAr: [
          "منطق مالي لا يوثق بالعميل ولا تختزله قواعد، والعلاقات والسيادة تبرر باك إند خاصًا رغم كلفة بنائه وتشغيله",
          "الموافقة؛ القواعد تستطيع التحقق من أي منطق مالي",
          "استخدام `Firebase` مع إخفاء شيفرة الحساب داخل التطبيق",
          "حساب الأرصدة في الواجهة وتخزين النتيجة فقط في القاعدة",
        ],
        optionsEn: [
          "Financial logic is never trusted to the client nor reduced to rules, and relations plus sovereignty justify a custom backend despite build and operations cost",
          "Agree; rules can validate any financial logic",
          "Use Firebase while hiding calculation code inside the app",
          "Compute balances in the UI and store only the result in the database",
        ],
        answer: 0,
        explanationAr:
          "القواعد تتحقق من هوية وشكل، لا تنفذ منطق عمل ماليًا موثوقًا؛ العميل بيئة غير موثوقة، والعلاقات والسيادة تحسمان لباك إند خاص.",
        explanationEn:
          "Rules validate identity and shape; they do not execute trustworthy financial business logic. The client is an untrusted environment, and relations plus sovereignty decide for a custom backend.",
      },
    ],
  },
  {
    slug: "flutter-testing-unit-widget",
    titleAr:
      "الاختبار في `Flutter`: وحدات وودجتات ولقطات ذهبية وتكامل بلا وهم تغطية",
    titleEn:
      "Testing in Flutter: unit, widget, golden, and integration without coverage illusion",
    summaryAr:
      "الدرس السادس في وحدة `Flutter` الثانية، ويجمع خيوط الوحدة كلها — إدارة حالة وبرمجة غير متزامنة وطبقة بيانات وتخزين — في سؤال واحد: كيف تثق أن ما بنيته يعمل وسيبقى يعمل بعد كل تعديل؟ نبني هرم اختبار عمليًا: اختبارات وحدة (`Unit Tests`) لمنطق العمل النقي بسرعة البرق، واختبارات ودجت (`Widget Tests`) بـ`WidgetTester` والمحددات (`Finders`) والضخ (`pump`) تتحقق من العرض والتفاعل دون جهاز، ولقطات ذهبية (`Golden Tests`) تحرس الشكل من انحراف بصري صامت، واختبارات تكامل (`integration_test`) لرحلات مستخدم كاملة على جهاز حقيقي. ونتعلم المحاكاة (`Mocking`) بحدودها، والأهم: ماذا تختبر وماذا لا تختبر، لأن تغطية مئة بالمئة لشيفرة تافهة وهم، واختبارات قليلة ذكية لما ينكسر فعلًا حرفة.",
    summaryEn:
      "The sixth lesson in Flutter Unit 2, gathering the whole unit's threads—state management, asynchronous programming, data layer, and storage—into one question: how do you trust what you built works and keeps working after every change? We build a practical test pyramid: unit tests for pure business logic at lightning speed, widget tests with WidgetTester, finders, and pump verifying rendering and interaction without a device, golden tests guarding appearance against silent visual drift, and integration tests for complete user journeys on a real device. We learn mocking with its limits, and most importantly what to test and what not to, because one hundred percent coverage of trivial code is illusion, while few smart tests for what actually breaks is craft.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/testing/overview",
    prerequisitesAr: [
      "إتمام وحدة `Flutter` الأولى ودروس هذه الوحدة السابقة ضمن المسار الموجّه، خاصة فصل منطق العمل عن الودجتات وطبقة البيانات.",
      "فهم المستودعات والعميل المحقون من درس `REST`، لأن قابلية الاختبار ثمرة ذلك الفصل.",
      "إتقان أصناف `Dart` ودوالها؛ اختبارات الوحدة تبدأ من منطق نقي بلا واجهة.",
    ],
    prerequisitesEn: [
      "Flutter Unit 1 and this unit's previous lessons completed in the guided path, especially separating business logic from widgets and the data layer.",
      "Understanding repositories and injected clients from the REST lesson, because testability is that separation's fruit.",
      "Fluency with Dart classes and functions; unit tests start from pure logic without UI.",
    ],
    objectivesAr: [
      "بناء هرم اختبار متوازن: وحدة كثيرة سريعة، ودجت متوسطة، تكامل قليلة لرحلات حرجة.",
      "كتابة اختبارات وحدة لمنطق عمل نقي بترتيب وفعل وتأكيد واضح وحالات حدودية.",
      "كتابة اختبارات ودجت بـ`WidgetTester` والمحددات والضخ واللمس وإدخال النص.",
      "استخدام اللقطات الذهبية لحراسة الشكل ومعرفة كلفتها في الصيانة والهشاشة.",
      "محاكاة التبعيات بحدود واعية واختيار ماذا يختبر وماذا يترك دون وهم تغطية.",
    ],
    objectivesEn: [
      "Build a balanced test pyramid: many fast unit tests, medium widget tests, few integration tests for critical journeys.",
      "Write unit tests for pure business logic with clear arrange-act-assert and boundary cases.",
      "Write widget tests with WidgetTester, finders, pump, tap, and text entry.",
      "Use golden tests to guard appearance and know their maintenance and fragility cost.",
      "Mock dependencies with conscious limits and choose what to test and what to leave without coverage illusion.",
    ],
    explanationAr: [
      "الاختبار ليس نشاطًا أخلاقيًا لإرضاء ضمير المطور، بل **أداة ثقة وسرعة**: شبكة أمان تتيح تعديل الشيفرة وإعادة هيكلتها دون خوف أن كسرت شيئًا بعيدًا صامتًا، ووثائق تنفيذية تشرح سلوك النظام المتوقع بلغة لا تكذب لأنها تعمل. هرم الاختبار الكلاسيكي يوزع الجهد بحسب السرعة والكلفة: قاعدة واسعة من **اختبارات الوحدة** (`Unit Tests`) السريعة لمنطق نقي — حسابات، قواعد عمل، تحويل نماذج، رسم أخطاء — تعمل بالمئات في ثوانٍ؛ وطبقة متوسطة من **اختبارات الودجت** (`Widget Tests`) تتحقق من عرض وتفاعل شاشات ومكونات في بيئة محاكاة دون جهاز؛ وقمة ضيقة من **اختبارات التكامل** (`Integration Tests`) لرحلات مستخدم كاملة على جهاز أو محاكي حقيقي، بطيئة وهشة نسبيًا فتُحجز لما يستحق: تسجيل دخول، شراء، رحلة جوهرية. هرم مقلوب — تكامل كثير ووحدة قليلة — يعني مجموعة اختبار بطيئة هشة يتوقف الفريق عن تشغيلها، فتموت الثقة التي بُنيت لأجلها.",
      "**اختبار الوحدة** يختبر أصغر وحدة منطق بمعزل: دالة أو صنف بلا واجهة ولا شبكة ولا قرص. بنيته ثلاثية صريحة: **ترتيب** (`Arrange`) يعد المدخلات والتبعيات الوهمية، و**فعل** (`Act`) يستدعي الوحدة مرة، و**تأكيد** (`Assert`) يتحقق من النتيجة بأدوات `expect` ومطابقات (`Matchers`) معبرة. قيمته القصوى في الحالات الحدودية التي يخطئ فيها البشر: قائمة فارغة، صفر وسالب، حد أقصى، نص فارغ، خطأ شبكة مصنف. وهنا يظهر ثمن فصل الدروس السابقة: منطق سلة داخل صنف نقي يختبر في أسطر، بينما المنطق نفسه مبعثر في ودجتات يحتاج تشغيل واجهة لكل حالة. **المحاكاة** (`Mocking`) تستبدل تبعيات — عميل شبكة، مستودع، ساعة — بوهميات تتحكم في ردودها وتتحقق من استدعاءاتها، بأدوات مثل `mocktail` أو وهميات يدوية بسيطة؛ وحدها الصادق أن محاكاة كل شيء تختبر وهمياتك لا نظامك، فحاكِ عند حدودك أنت — شبكة وقرص وزمن — واختبر منطقك الحقيقي داخلها.",
      "**اختبار الودجت** يشغّل شجرة ودجتات في بيئة اختبار (`WidgetTester`) دون جهاز: `pumpWidget` يبني الشجرة، والمحددات (`Finders`) مثل `find.text` و`find.byType` و`find.byKey` تعثر على عناصر، و`tester.tap` و`enterText` يحاكيان تفاعل المستخدم، و`pump` يتقدم إطارًا واحدًا لتنعكس الحالة، و`pumpAndSettle` ينتظر استقرار الرسوم المتحركة والمؤقتات. به تتحقق أن حالة تحميل تعرض مؤشرًا، وأن خطأ يعرض زر إعادة محاولة يطلق فعلًا، وأن ضغط زر يغير العداد — حالات الواجهة الأربع من درس البرمجة غير المتزامنة تصبح اختبارات صريحة بدل أمل يدوي. مفاتيح (`Key`) مستقرة للعناصر المهمة تجعل المحددات صامدة أمام تغيير نصوص وترجمات. حدوده: لا شبكة حقيقية ولا منصات أصلية كاملة، فما يحتاج جهازًا حقيقيًا — إذن إشعارات، كاميرا، أداء رسم — مكانه اختبار تكامل أو يدوي واعٍ.",
      "**اللقطات الذهبية** (`Golden Tests`) تصور ودجتًا أو شاشة صورة مرجعية وتقارن كل تشغيل بها بكسلًا ببكسل، فتحرس الشكل من انحراف بصري صامت عند تغيير ثيم أو خط أو تخطيط. قيمتها حقيقية لمكونات تصميم مستقرة وشاشات حرجة، وكلفتها حقيقية أيضًا: هشاشة أمام فروق منصات وخطوط، وملفات مرجعية يجب مراجعة تحديثها بعيون لا قبولها عمياء عند كل فشل، وإلا تحولت إلى ختم مطاطي يشرعن كل انحراف. **اختبارات التكامل** بـ`integration_test` تقود التطبيق كاملًا على جهاز: تسجيل دخول فعلي، تنقل، شراء تجريبي؛ بطيئة فتُحجز لرحلات قليلة حرجة وتشغّل في تكامل مستمر مجدول لا عند كل حفظ. وفوق الهرم كله سؤال الاختيار: اختبر **ما ينكسر ويؤلم** — منطق عمل، حالات حدودية، رحلات مال ومصادقة، أخطاء وقعت فعلًا فتكتب لها اختبار انحدار (`Regression Test`) يمنع عودتها — ولا تختبر إطار العمل نفسه ولا دوال تافهة بلا منطق ولا تفاصيل تنفيذ تتغير مع كل إعادة هيكلة فتخنقها. تغطية عالية لما يهم، لا رقم تغطية يستعرض.",
    ],
    explanationEn: [
      "Testing is not a moral activity soothing developer conscience, but a **tool of trust and speed**: a safety net letting you change and refactor code without fear of silently breaking something distant, and executable documentation explaining expected system behavior in a language that cannot lie because it runs. The classic test pyramid distributes effort by speed and cost: a wide base of fast **unit tests** for pure logic—calculations, business rules, model conversion, error mapping—running by the hundreds in seconds; a middle layer of **widget tests** verifying screen and component rendering and interaction in a simulated environment without a device; and a narrow top of **integration tests** for complete user journeys on a real device or emulator, slow and relatively fragile, reserved for what deserves it: sign-in, purchase, a core journey. An inverted pyramid—much integration, little unit—means a slow fragile suite the team stops running, killing the very trust it was built for.",
      "A **unit test** tests the smallest logic unit in isolation: a function or class without UI, network, or disk. Its structure is an explicit triple: **arrange** preparing inputs and fake dependencies, **act** invoking the unit once, **assert** verifying the result with `expect` and expressive matchers. Its peak value is boundary cases where humans err: empty list, zero and negative, maximum limit, empty text, classified network error. Here previous lessons' separation pays: cart logic in a pure class tests in lines, while the same logic scattered in widgets needs UI runs per case. **Mocking** replaces dependencies—network client, repository, clock—with fakes whose responses you control and whose calls you verify, via tools like mocktail or simple hand-written fakes; its honest limit is that mocking everything tests your fakes, not your system, so mock at your own boundaries—network, disk, time—and test your real logic inside them.",
      "A **widget test** runs a widget tree in a test environment (`WidgetTester`) without a device: `pumpWidget` builds the tree, finders like `find.text`, `find.byType`, and `find.byKey` locate elements, `tester.tap` and `enterText` simulate user interaction, `pump` advances one frame reflecting state, and `pumpAndSettle` waits for animations and timers to settle. With it you verify loading state shows an indicator, error shows a retry button that actually fires, and tapping a button changes the counter—the four UI states from the async lesson become explicit tests instead of manual hope. Stable keys for important elements make finders resilient to text and translation changes. Its limits: no real network or full native platforms, so what needs a real device—notification permission, camera, rendering performance—belongs to integration or conscious manual testing.",
      "**Golden tests** render a widget or screen to a reference image and compare every run pixel by pixel, guarding appearance against silent visual drift when theme, font, or layout changes. Their value is real for stable design components and critical screens, and their cost is real too: fragility to platform and font differences, and reference files whose updates must be reviewed with eyes, not blindly accepted at every failure, or they become a rubber stamp legitimizing every drift. **Integration tests** with integration_test drive the whole app on a device: real sign-in, navigation, trial purchase; slow, so reserved for few critical journeys and run in scheduled continuous integration, not every save. Above the whole pyramid sits the selection question: test **what breaks and hurts**—business logic, boundary cases, money and auth journeys, bugs that actually occurred earning a regression test preventing their return—and do not test the framework itself, trivial logic-free functions, or implementation details changing with every refactor and strangling it. High coverage of what matters, not a coverage number for display.",
    ],
    sections: [
      {
        title: {
          ar: "اختبارات وحدة لمنطق نقي وحالات حدودية",
          en: "Unit tests for pure logic and boundary cases",
        },
        paragraphs: {
          ar: [
            "ابدأ من منطقك الأنقى: قواعد عمل وحسابات وتحويلات لا تعرف واجهة ولا شبكة. كل اختبار يسمى بسلوك لا بتنفيذ — «يرفض إضافة عنصر مكرر» لا «يستدعي الدالة س» — فيقرأ فشل الاختبار كجملة سلوك مكسور. غطِّ الحالات الحدودية التي تنكسر فيها الأنظمة فعلًا: فارغ وصفر وحد أقصى وقيمة سالبة ومدخل فاسد، لأن المسار السعيد يختبره الاستخدام اليومي أصلًا بينما الحدود تنتظر مستخدمًا حقيقيًا لتفجر. مجموعة اختبارات منظمة بـ`group` لكل وحدة و`setUp` لترتيب مشترك تبقى مقروءة حين تنمو بالمئات. وسرعتها — أجزاء ثانية للمئات — هي ما يجعل تشغيلها عند كل تعديل عادة لا عبئًا، فاحمِ سرعتها من شبكة وقرص حقيقيين بوهميات عند الحدود.",
            "المحاكاة بوعي: عميل شبكة وهمي يعيد ردودًا معدة يختبر رسم أخطاء مستودعك دون خادم، وساعة وهمية تقدم الزمن لاختبار صلاحية ذاكرة دون انتظار، ومستودع وهمي يغذي اختبار واجهة بحالات تحميل وخطأ وفراغ وبيانات عند الطلب. وهميات يدوية بسيطة بأصناف تنفذ واجهتك تكفي غالبًا وتقرأ بوضوح؛ أدوات مثل `mocktail` تسرّع توليد وهميات كثيرة والتحقق من استدعاءات. الحد الفاصل: حاكِ ما لا تملكه — شبكة ومنصة وزمن — واختبر ما تملكه حقيقيًا؛ محاكاة منطقك نفسه أو التحقق من تفاصيل تنفيذ داخلية يجعل الاختبارات هشة تنكسر مع كل إعادة هيكلة سليمة، فتتحول شبكة الأمان إلى قيد على التحسين.",
          ],
          en: [
            "Start from your purest logic: business rules, calculations, and conversions knowing no UI or network. Each test is named by behavior, not implementation—'rejects adding a duplicate item', not 'calls function X'—so a test failure reads as a broken behavior sentence. Cover boundary cases where systems actually break: empty, zero, maximum, negative, corrupt input, because the happy path is tested by daily use anyway while boundaries wait for a real user to explode. A suite organized with `group` per unit and `setUp` for shared arrangement stays readable growing into hundreds. Its speed—fractions of a second for hundreds—is what makes running it at every change a habit, not a burden, so protect its speed from real network and disk with fakes at boundaries.",
            "Mock consciously: a fake network client returning prepared responses tests your repository's error mapping without a server, a fake clock advancing time tests cache TTL without waiting, a fake repository feeds a UI test loading, error, empty, and data states on demand. Simple hand-written fakes as classes implementing your interface usually suffice and read clearly; tools like mocktail speed generating many fakes and verifying calls. The dividing line: mock what you do not own—network, platform, time—and test what you own for real; mocking your own logic or verifying internal implementation details makes tests fragile, breaking at every sound refactor, turning the safety net into a constraint on improvement.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter_test/flutter_test.dart';

// Pure logic under test: no UI, no network.
class Cart {
  final List<({String name, double price})> _items = [];
  List<({String name, double price})> get items =>
      List.unmodifiable(_items);
  double get total =>
      _items.fold(0, (sum, item) => sum + item.price);

  bool add(String name, double price) {
    if (price < 0) return false; // boundary: negative
    if (_items.any((item) => item.name == name)) {
      return false; // rule: no duplicates
    }
    _items.add((name: name, price: price));
    return true;
  }
}

void main() {
  group('Cart', () {
    late Cart cart;
    setUp(() => cart = Cart());

    test('starts empty with zero total', () {
      expect(cart.items, isEmpty);
      expect(cart.total, 0);
    });

    test('adds an item and updates derived total', () {
      final added = cart.add('book', 30);
      expect(added, isTrue);
      expect(cart.total, 30);
    });

    test('rejects a duplicate item name', () {
      cart.add('book', 30);
      expect(cart.add('book', 30), isFalse);
      expect(cart.items, hasLength(1));
    });

    test('rejects a negative price', () {
      expect(cart.add('book', -5), isFalse);
      expect(cart.items, isEmpty);
    });
  });
}`,
          explanation: {
            ar: "اختبارات وحدة بسلوك مسمى وترتيب وفعل وتأكيد وحالات حدودية — فارغ ومكرر وسالب — تعمل بالمئات في ثوانٍ بلا واجهة ولا شبكة.",
            en: "Unit tests with behavior names, arrange-act-assert, and boundary cases—empty, duplicate, negative—running by the hundreds in seconds without UI or network.",
          },
          expectedOutput: `00:01 +4: All tests passed!
// Four behavior tests, including boundaries a happy
// path demo would never touch.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل خطأ إنتاجي يستحق اختبار انحدار",
            en: "Tip: every production bug deserves a regression test",
          },
          body: {
            ar: "حين يقع خطأ حقيقي عند مستخدم، اكتب أولًا اختبارًا يعيد إنتاجه ويفشل، ثم أصلح حتى ينجح. يصبح الاختبار حارسًا دائمًا ضد عودة الخطأ نفسه، وتنمو مجموعتك من آلام حقيقية لا من تخمينات.",
            en: "When a real bug hits a user, first write a test reproducing it and failing, then fix until it passes. The test becomes a permanent guard against that bug's return, and your suite grows from real pain, not guesses.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات ودجت: محددات وضخ وتفاعل وحالات أربع",
          en: "Widget tests: finders, pump, interaction, and the four states",
        },
        paragraphs: {
          ar: [
            "اختبار الودجت يبني شجرة صغيرة معزولة — المكون وحده داخل `MaterialApp` عند الحاجة — فيختبر عرضه وتفاعله دون تطبيق كامل. المحددات تعثر بطرق متدرجة الصمود: `find.byKey` بمفتاح مستقر الأصمد أمام تغيير نصوص وترجمات، و`find.text` لما يراه المستخدم فعلًا، و`find.byType` لنوع ودجت. التفاعل يحاكي مستخدمًا: `tap` و`enterText` و`drag`، ثم `pump` إطارًا لانعكاس الحالة أو `pumpAndSettle` لاستقرار رسوم ومؤقتات — مع حذر أن رسمًا لا نهائيًا كعدّاد دوار يجعل `pumpAndSettle` لا يستقر أبدًا فتستخدم `pump` بمدة محددة. التأكيدات بمطابقات ودجت: `findsOneWidget` و`findsNothing` و`findsNWidgets` تقرأ كجمل سلوك.",
            "القيمة القصوى لاختبار الودجت في حالات الواجهة التي يصعب رؤيتها يدويًا: تحميل بطيء، خطأ شبكة، قائمة فارغة، بيانات كثيرة. مستودع وهمي يتحكم في رده يجعل الحالات الأربع اختبارات حتمية سريعة: وهمي يعلق فيعرض مؤشرًا، وهمي يخطئ فيعرض زر إعادة محاولة يضغط فيطلق من جديد، وهمي فارغ فيعرض رسالة فراغ لا خطأ، وهمي ببيانات فيعرض قائمة. هذا هو درس الحالات الأربع متحولًا من انضباط نظري إلى حراسة آلية. واختبر تفاعلات حرجة — زر شراء معطل أثناء إرسال يمنع طلبًا مزدوجًا، نموذج يرفض إرسالًا ناقصًا برسالة — لا كل بكسل وكل نص ثابت، فاختبارات ودجت كثيرة هشة لتوافه تعيق إعادة هيكلة الواجهة بدل حمايتها.",
          ],
          en: [
            "A widget test builds a small isolated tree—the component alone inside MaterialApp when needed—testing its rendering and interaction without the full app. Finders locate with graded resilience: `find.byKey` with a stable key most resilient to text and translation changes, `find.text` for what the user actually sees, `find.byType` for widget type. Interaction simulates a user: tap, enterText, drag, then pump one frame for state reflection or pumpAndSettle for animations and timers to settle—careful that an endless animation like a spinning indicator makes pumpAndSettle never settle, so use pump with a fixed duration. Assertions use widget matchers: findsOneWidget, findsNothing, findsNWidgets reading as behavior sentences.",
            "Widget testing's peak value is UI states hard to see manually: slow loading, network error, empty list, abundant data. A fake repository controlling its response makes the four states deterministic fast tests: a hanging fake shows an indicator, an erroring fake shows a retry button whose tap relaunches, an empty fake shows an empty message not an error, a data fake shows the list. This is the four-states lesson turned from theoretical discipline into automated guarding. Test critical interactions—a purchase button disabled while submitting preventing double orders, a form rejecting incomplete submission with a message—not every pixel and fixed text, because many fragile widget tests for trivia hinder UI refactoring instead of protecting it.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

class CounterButton extends StatefulWidget {
  const CounterButton({super.key});
  @override
  State<CounterButton> createState() => _CounterButtonState();
}

class _CounterButtonState extends State<CounterButton> {
  int _count = 0;
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('Count: \$_count', key: const Key('count-label')),
        ElevatedButton(
          key: const Key('increment-button'),
          onPressed: () => setState(() => _count++),
          child: const Text('Increment'),
        ),
      ],
    );
  }
}

void main() {
  testWidgets('tapping increment updates the label',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: CounterButton())),
    );

    // Initial state as the user sees it.
    expect(find.text('Count: 0'), findsOneWidget);

    // Simulate the user, then advance one frame.
    await tester.tap(find.byKey(const Key('increment-button')));
    await tester.pump();

    expect(find.text('Count: 1'), findsOneWidget);
    expect(find.text('Count: 0'), findsNothing);
  });

  testWidgets('enterText and settle for async UI',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(body: TextField()),
      ),
    );
    await tester.enterText(find.byType(TextField), 'dart');
    await tester.pumpAndSettle();
    expect(find.text('dart'), findsOneWidget);
  });
}`,
          explanation: {
            ar: "اختبار ودجت بمحددات مفتاح ونص، ولمس وإدخال نص، وضخ إطار واستقرار، وتأكيدات تقرأ كسلوك مستخدم لا تفاصيل تنفيذ.",
            en: "A widget test with key and text finders, tap and text entry, frame pump and settle, and assertions reading as user behavior, not implementation details.",
          },
          expectedOutput: `00:02 +2: All tests passed!
// Render, interaction, and state reflection verified
// without a device, in seconds.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي نوع اختبار لأي سؤال؟",
            en: "Decision table: which test type for which question?",
          },
          headers: {
            ar: ["السؤال", "نوع الاختبار", "المكسب الرئيسي", "الثمن المدفوع"],
            en: ["Question", "Test type", "Main gain", "Price paid"],
          },
          rows: [
            {
              cellsAr: [
                "هل منطق العمل والحسابات صحيحة بحدودها؟",
                "وحدة",
                "مئات الاختبارات في ثوانٍ وعزل كامل",
                "لا يرى واجهة ولا تكاملًا حقيقيًا",
              ],
              cellsEn: [
                "Is business logic and calculation correct at boundaries?",
                "Unit",
                "Hundreds of tests in seconds, full isolation",
                "Sees no UI or real integration",
              ],
            },
            {
              cellsAr: [
                "هل الشاشة تعرض حالاتها وتتفاعل صحيحًا؟",
                "ودجت",
                "عرض وتفاعل وحالات أربع دون جهاز",
                "لا شبكة حقيقية ولا منصات أصلية كاملة",
              ],
              cellsEn: [
                "Does the screen render its states and interact correctly?",
                "Widget",
                "Rendering, interaction, four states without a device",
                "No real network or full native platforms",
              ],
            },
            {
              cellsAr: [
                "هل انحرف شكل مكون تصميم بصريًا؟",
                "لقطة ذهبية",
                "حراسة بكسل ضد انحراف صامت",
                "هشاشة منصات ومراجعة مرجعيات بعيون",
              ],
              cellsEn: [
                "Did a design component drift visually?",
                "Golden",
                "Pixel guarding against silent drift",
                "Platform fragility and reviewing references with eyes",
              ],
            },
            {
              cellsAr: [
                "هل رحلة مستخدم كاملة تعمل على جهاز؟",
                "تكامل",
                "حقيقة كاملة: تطبيق ومنصة وتنقل فعلي",
                "بطء وهشاشة؛ لرحلات قليلة حرجة فقط",
              ],
              cellsEn: [
                "Does a complete user journey work on a device?",
                "Integration",
                "Full truth: app, platform, real navigation",
                "Slow and fragile; few critical journeys only",
              ],
            },
            {
              cellsAr: [
                "هل إطار العمل نفسه يعمل؟",
                "لا تختبر",
                "توفر جهدًا لما تملكه وينكسر فعلًا",
                "لا شيء؛ الإطار مختبر من صانعيه",
              ],
              cellsEn: [
                "Does the framework itself work?",
                "Do not test",
                "Save effort for what you own and actually breaks",
                "Nothing; the framework is tested by its makers",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `pumpAndSettle` مع رسم لا نهائي لا يستقر",
            en: "Warning: pumpAndSettle never settles with endless animation",
          },
          body: {
            ar: "مؤشر تحميل دوار أو رسم متكرر يجعل `pumpAndSettle` ينتظر حتى مهلته ويفشل الاختبار لسبب لا علاقة له بسلوكك. استخدم `pump` بمدة محددة حين توجد رسوم لا نهائية مقصودة في الشاشة.",
            en: "A spinning loading indicator or repeating animation makes pumpAndSettle wait to its timeout and fail the test for a reason unrelated to your behavior. Use pump with a fixed duration when intended endless animations exist on screen.",
          },
        },
      },
      {
        title: {
          ar: "لقطات ذهبية وتكامل واختيار ما لا يختبر",
          en: "Golden tests, integration, and choosing what not to test",
        },
        paragraphs: {
          ar: [
            "اللقطة الذهبية تبدأ بتصوير مرجعي (`--update-goldens`) لمكون أو شاشة بأحجام وثيمات محددة، ثم كل تشغيل يقارن ويفشل عند اختلاف بكسلات فوق حد. استخدمها حيث الشكل عقد: مكونات نظام تصميم، شاشات حرجة، حالات فراغ وخطأ مصممة بعناية. وادفع كلفتها بوعي: ثبّت بيئة التصوير خطوطًا وأحجامًا حتى لا تفشل لفروق منصة، وراجع كل تحديث مرجعي بصريًا قبل قبوله — قبول أعمى عند كل فشل يحول الحارس إلى ختم يشرعن الانحراف الذي وُضع لمنعه. لقطات كثيرة لكل شاشة بكل حالة عبء صيانة يخنق التطور؛ قليلة مختارة لما يستحق حراسة بصرية استثمار يرد ثمنه عند أول تغيير ثيم شامل.",
            "اختبار التكامل بـ`integration_test` يقود تطبيقك الحقيقي على جهاز أو محاكي: يضغط وينتقل وينتظر شبكة تجريبية، فيثبت أن الطبقات كلها تعمل معًا في بيئة منصة حقيقية. بطؤه وهشاشته — توقيتات وشبكة وحالة جهاز — يفرضان قلة واختيارًا: رحلات حرجة قليلة كتسجيل دخول وشراء وإكمال درس، ببيانات تجريبية معزولة لا إنتاجية، وتشغيل في تكامل مستمر مجدول أو قبل إصدار لا عند كل حفظ مطور. وفوق الأنواع كلها انضباط الاختيار: لا تختبر إطار `Flutter` نفسه، ولا دوال تافهة بلا منطق، ولا تفاصيل تنفيذ داخلية تنكسر مع إعادة هيكلة سليمة، ولا تطارد رقم تغطية يستعرض في تقارير. اختبر سلوكًا يهم مستخدمًا أو مالًا أو أمانًا، وحدودًا تنكسر، وأخطاء وقعت فعلًا؛ مجموعة صغيرة ذكية سريعة موثوقة خير من مجموعة ضخمة بطيئة هشة يتجاهلها الفريق.",
          ],
          en: [
            "A golden test starts with a reference rendering (`--update-goldens`) of a component or screen at defined sizes and themes, then every run compares and fails on pixel differences above a threshold. Use it where appearance is a contract: design-system components, critical screens, carefully designed empty and error states. Pay its cost consciously: pin the rendering environment's fonts and sizes so it never fails on platform differences, and review every reference update visually before accepting—blind acceptance at every failure turns the guard into a stamp legitimizing the drift it was placed to prevent. Many goldens for every screen in every state are a maintenance burden strangling evolution; few chosen for what deserves visual guarding are an investment repaid at the first sweeping theme change.",
            "An integration test with integration_test drives your real app on a device or emulator: tapping, navigating, waiting on a trial network, proving all layers work together in a real platform environment. Its slowness and fragility—timings, network, device state—impose fewness and selection: few critical journeys like sign-in, purchase, lesson completion, with isolated trial data not production, run in scheduled continuous integration or before release, not every developer save. Above all types sits selection discipline: do not test the Flutter framework itself, trivial logic-free functions, or internal implementation details breaking at sound refactoring, and do not chase a coverage number for reports. Test behavior mattering to a user, money, or security, boundaries that break, and bugs that actually occurred; a small smart fast trusted suite beats a huge slow fragile one the team ignores.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';

// Golden: guard a design component's appearance.
// Run once with --update-goldens to create the reference,
// review it visually, then every run compares pixels.
void goldenExample() {
  testWidgets('empty state matches golden', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(
          body: Center(child: Text('No courses yet.')),
        ),
      ),
    );
    await expectLater(
      find.byType(MaterialApp),
      matchesGoldenFile('goldens/empty_state.png'),
    );
  });
}

// Integration: one critical journey on a real device.
// Few, slow, scheduled in CI or before release.
void integrationExample() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  testWidgets('sign-in journey reaches home', (tester) async {
    // await tester.pumpWidget(const MyApp());
    // await tester.enterText(
    //   find.byKey(const Key('email-field')),
    //   'learner@example.com',
    // );
    // await tester.enterText(
    //   find.byKey(const Key('password-field')),
    //   'trial-password',
    // );
    // await tester.tap(find.byKey(const Key('sign-in')));
    // await tester.pumpAndSettle();
    // expect(find.text('Home'), findsOneWidget);
  });
}

// Selection discipline:
// Test: business rules, boundaries, money/auth journeys,
//       regression for every production bug.
// Skip: framework itself, trivial getters, internal
//       implementation details, coverage-number chasing.`,
          explanation: {
            ar: "لقطة ذهبية تحرس شكل حالة فراغ بمرجع يراجع بصريًا، واختبار تكامل لرحلة حرجة واحدة على جهاز، وانضباط اختيار يترك التافه والإطار دون اختبار.",
            en: "A golden test guarding an empty state's appearance with a visually reviewed reference, an integration test for one critical journey on device, and selection discipline leaving trivia and framework untested.",
          },
          expectedOutput: `// Golden passes while appearance matches reference;
// a theme change drifting layout fails it for review.
// Integration proves sign-in end to end on device.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التغطية مؤشر لا هدف",
            en: "Note: coverage is an indicator, not a goal",
          },
          body: {
            ar: "نسبة تغطية عالية قد تخفي اختبارات بلا تأكيدات حقيقية، ومنخفضة قد تغطي كل ما ينكسر ويؤلم. راقب التغطية لاكتشاف مناطق منطق مهمة بلا حراسة، ولا تطارد رقمًا باختبارات تافهة تستعرض في تقارير.",
            en: "High coverage can hide tests without real assertions, and low coverage can guard everything that breaks and hurts. Watch coverage to discover important logic areas without guarding, and never chase a number with trivial tests for reports.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "هرم مقلوب: تكامل كثير ووحدة قليلة",
          en: "An inverted pyramid: much integration, little unit",
        },
        body: {
          ar: "مجموعة يغلبها اختبار تكامل بطيء هش يتوقف الفريق عن تشغيلها فتموت الثقة. قاعدة وحدة واسعة سريعة، وودجت متوسطة، وتكامل قليل لرحلات حرجة مجدول في تكامل مستمر.",
          en: "A suite dominated by slow fragile integration tests stops being run by the team and trust dies. A wide fast unit base, medium widget layer, and few integration tests for critical journeys scheduled in continuous integration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محاكاة كل شيء فتختبر وهمياتك لا نظامك",
          en: "Mocking everything so you test your fakes, not your system",
        },
        body: {
          ar: "حين تُحاكى كل تبعية بما فيها منطقك نفسه، تنجح الاختبارات بينما النظام الحقيقي مكسور. حاكِ عند حدود لا تملكها — شبكة وقرص وزمن — واختبر منطقك الحقيقي داخلها بسلوك لا تفاصيل تنفيذ.",
          en: "When every dependency is mocked including your own logic, tests pass while the real system is broken. Mock at boundaries you do not own—network, disk, time—and test your real logic inside them by behavior, not implementation details.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قبول تحديث لقطات ذهبية أعمى عند كل فشل",
          en: "Blindly accepting golden updates at every failure",
        },
        body: {
          ar: "تشغيل `--update-goldens` دون مراجعة بصرية يحول حارس الشكل إلى ختم يشرعن كل انحراف وُضع لمنعه. راجع كل فرق صورة بعينيك: انحراف مقصود يقبل، وغير مقصود يصلح في الشيفرة لا في المرجع.",
          en: "Running --update-goldens without visual review turns the appearance guard into a stamp legitimizing every drift it was placed to prevent. Review each image diff with your eyes: intended drift is accepted, unintended is fixed in code, not the reference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختبارات حالات أربع لشاشة قائمة بمستودع وهمي",
          en: "Four-state tests for a list screen with a fake repository",
        },
        prompt: {
          ar: "شاشة قائمة دورات تعرض تحميلًا وخطأ مع إعادة محاولة وفراغًا وبيانات بحسب مستودع محقون. اكتب مستودعًا وهميًا يتحكم في رده وأربعة اختبارات ودجت تثبت كل حالة، واختبارًا خامسًا يضغط إعادة المحاولة فيثبت إعادة الإطلاق.",
          en: "A course list screen renders loading, error with retry, empty, and data by an injected repository. Write a fake repository controlling its response and four widget tests proving each state, plus a fifth tapping retry proving relaunch.",
        },
        requirements: {
          ar: [
            "مستودع وهمي واحد قابل للبرمجة لكل حالة دون شبكة حقيقية.",
            "كل حالة من الأربع اختبار مستقل بتأكيد يراه المستخدم.",
            "ضغط إعادة المحاولة يثبت استدعاء جلب جديد بعدّاد استدعاءات.",
            "محددات بمفاتيح مستقرة للعناصر الحرجة لا نصوص فقط.",
          ],
          en: [
            "One programmable fake repository for every state without a real network.",
            "Each of the four states an independent test with a user-visible assertion.",
            "Tapping retry proves a new fetch via a call counter.",
            "Key-based finders for critical elements, not text only.",
          ],
        },
        hint: {
          ar: "اجعل الوهمي يعيد مستقبلًا تتحكم فيه: معلقًا للتحميل، خطأً للخطأ، فارغًا للفراغ، بيانات للبيانات، وعدّ استدعاءاته.",
          en: "Have the fake return a future you control: hanging for loading, error for error, empty for empty, data for data, and count its calls.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

abstract interface class CourseRepository {
  Future<List<String>> fetchCourses();
}

class FakeCourseRepository implements CourseRepository {
  Future<List<String>> Function() handler =
      () async => const [];
  int calls = 0;

  @override
  Future<List<String>> fetchCourses() {
    calls++;
    return handler();
  }
}

class CourseListScreen extends StatefulWidget {
  const CourseListScreen({super.key, required this.repository});
  final CourseRepository repository;
  @override
  State<CourseListScreen> createState() =>
      _CourseListScreenState();
}

class _CourseListScreenState extends State<CourseListScreen> {
  late Future<List<String>> _future;
  @override
  void initState() {
    super.initState();
    _future = widget.repository.fetchCourses();
  }

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<List<String>>(
      future: _future,
      builder: (context, snapshot) {
        if (snapshot.connectionState ==
            ConnectionState.waiting) {
          return const CircularProgressIndicator(
            key: Key('loading'),
          );
        }
        if (snapshot.hasError) {
          return ElevatedButton(
            key: const Key('retry'),
            onPressed: () => setState(
              () => _future =
                  widget.repository.fetchCourses(),
            ),
            child: const Text('Retry'),
          );
        }
        final data = snapshot.data ?? const <String>[];
        if (data.isEmpty) {
          return const Text(
            'No courses yet.',
            key: Key('empty'),
          );
        }
        return ListView(
          children: data.map((c) => Text(c)).toList(),
        );
      },
    );
  }
}

void main() {
  Future<FakeCourseRepository> pumpScreen(
    WidgetTester tester,
    Future<List<String>> Function() handler,
  ) async {
    final fake = FakeCourseRepository()..handler = handler;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: CourseListScreen(repository: fake),
        ),
      ),
    );
    return fake;
  }

  testWidgets('loading state shows indicator', (tester) async {
    final completer = Completer<List<String>>();
    await pumpScreen(tester, () => completer.future);
    expect(find.byKey(const Key('loading')), findsOneWidget);
    completer.complete(const []);
    await tester.pump();
  });

  testWidgets('error state shows retry', (tester) async {
    await pumpScreen(
      tester,
      () async => throw StateError('down'),
    );
    await tester.pump();
    expect(find.byKey(const Key('retry')), findsOneWidget);
  });

  testWidgets('empty state is not an error', (tester) async {
    await pumpScreen(tester, () async => const []);
    await tester.pump();
    expect(find.byKey(const Key('empty')), findsOneWidget);
  });

  testWidgets('data state lists courses', (tester) async {
    await pumpScreen(tester, () async => ['Dart Basics']);
    await tester.pump();
    expect(find.text('Dart Basics'), findsOneWidget);
  });

  testWidgets('retry relaunches fetch', (tester) async {
    final fake = await pumpScreen(
      tester,
      () async => throw StateError('down'),
    );
    await tester.pump();
    await tester.tap(find.byKey(const Key('retry')));
    await tester.pump();
    expect(fake.calls, 2);
  });
}`,
          explanation: {
            ar: "مستودع وهمي قابل للبرمجة يجعل الحالات الأربع اختبارات ودجت حتمية، وعدّاد استدعاءات يثبت أن إعادة المحاولة إطلاق جديد لا إعادة بناء ميت.",
            en: "A programmable fake repository makes the four states deterministic widget tests, and a call counter proves retry is a new launch, not rebuilding a dead future.",
          },
        },
      },
      {
        title: {
          ar: "هرم اختبار لتطبيق قائم بلا أي اختبارات",
          en: "A test pyramid for an existing app with no tests",
        },
        prompt: {
          ar: "تطبيق قائم بلا اختبارات فيه منطق أسعار وخصومات، وشاشات قائمة وتفاصيل، ورحلة شراء حرجة، ومكونات تصميم مستقرة. صمم خطة اختبار هرمية مرتبة بالأولوية: ماذا يختبر أولًا وبأي نوع ولماذا، وماذا يترك صراحة، وكيف تقاس الثقة دون مطاردة رقم تغطية.",
          en: "An existing app with no tests has pricing and discount logic, list and detail screens, a critical purchase journey, and stable design components. Design a prioritized pyramid plan: what is tested first, with which type and why, what is explicitly left, and how trust is measured without chasing a coverage number.",
        },
        requirements: {
          ar: [
            "أولوية أولى لمنطق مال وحدوده باختبارات وحدة سريعة.",
            "حالات شاشات أربع باختبارات ودجت ومستودعات وهمية.",
            "رحلة شراء واحدة تكامل مجدولة لا عشرات الرحلات.",
            "ترك صريح للإطار والتافه وتفاصيل التنفيذ مع تبرير.",
          ],
          en: [
            "First priority to money logic and its boundaries with fast unit tests.",
            "Four screen states with widget tests and fake repositories.",
            "One scheduled integration purchase journey, not dozens.",
            "Explicitly leaving framework, trivia, and implementation details with justification.",
          ],
        },
        hint: {
          ar: "رتب بما ينكسر ويؤلم: مال أولًا، ثم حالات يراها المستخدم، ثم رحلة حرجة، ثم شكل مستقر.",
          en: "Order by what breaks and hurts: money first, then user-visible states, then the critical journey, then stable appearance.",
        },
        solution: {
          language: "dart",
          code: `// Prioritized pyramid for a testless existing app:
//
// 1) UNIT first (days, highest trust per effort):
//    pricing/discount rules with boundaries: zero,
//    negative, maximum discount, rounding, expired
//    coupon. Money logic breaking hurts most and
//    tests fastest in pure Dart.
//
// 2) WIDGET next (the four states per key screen):
//    list/detail loading, error+retry, empty, data
//    via fake repositories; purchase button disabled
//    while submitting (double-order guard).
//
// 3) GOLDEN selectively: stable design components
//    and empty/error states only; references reviewed
//    visually on every update, never blind-accepted.
//
// 4) INTEGRATION last and few: ONE purchase journey
//    on a real device with trial data, scheduled in
//    CI / before release, not on every save.
//
// Explicitly NOT tested: Flutter framework itself,
// trivial getters, internal implementation details,
// every fixed text. Coverage watched only to find
// important logic without guarding, never chased
// as a number. Every production bug from now on
// earns a regression test before its fix.`,
          explanation: {
            ar: "خطة مرتبة بما ينكسر ويؤلم: مال بحدوده وحدة أولًا، حالات شاشات ودجت، لقطات مختارة، رحلة تكامل واحدة، وترك صريح للتافه والإطار.",
            en: "A plan ordered by what breaks and hurts: money with boundaries as unit first, screen states as widget, selected goldens, one integration journey, and explicitly leaving trivia and framework.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هرم متوازن: وحدة كثيرة سريعة، ودجت متوسطة، تكامل قليل لرحلات حرجة؛ الهرم المقلوب مجموعة ميتة.",
      "اختبار الوحدة لمنطق نقي بحدوده، والمحاكاة عند حدود لا تملكها لا لمنطقك نفسه.",
      "اختبار الودجت بمحددات وضخ وتفاعل يجعل حالات الواجهة الأربع حراسة آلية حتمية.",
      "اللقطات الذهبية تحرس شكلًا مستقرًا بمرجعيات تراجع بصريًا، لا قبول أعمى عند كل فشل.",
      "اختبر ما ينكسر ويؤلم واكتب اختبار انحدار لكل خطأ إنتاجي؛ التغطية مؤشر لا هدف يستعرض.",
    ],
    takeawaysEn: [
      "A balanced pyramid: many fast unit, medium widget, few integration for critical journeys; an inverted pyramid is a dead suite.",
      "Unit tests for pure logic at its boundaries, mocking at boundaries you do not own, not your own logic.",
      "Widget tests with finders, pump, and interaction make the four UI states deterministic automated guarding.",
      "Golden tests guard stable appearance with visually reviewed references, never blind acceptance at every failure.",
      "Test what breaks and hurts and write a regression test for every production bug; coverage is an indicator, not a display goal.",
    ],
    glossary: [
      {
        term: "Test Pyramid",
        definition: {
          ar: "توزيع جهد الاختبار: وحدة كثيرة سريعة قاعدة، وودجت متوسطة، وتكامل قليل بطيء قمة لرحلات حرجة.",
          en: "Test effort distribution: many fast unit tests as base, medium widget, and few slow integration tests at the top for critical journeys.",
        },
      },
      {
        term: "WidgetTester",
        definition: {
          ar: "أداة اختبار الودجت التي تبني الشجرة وتضخ الإطارات وتحاكي اللمس وإدخال النص دون جهاز.",
          en: "The widget-testing tool building the tree, pumping frames, and simulating tap and text entry without a device.",
        },
      },
      {
        term: "Golden Test",
        definition: {
          ar: "اختبار يقارن تصوير ودجت أو شاشة بصورة مرجعية بكسلًا ببكسل لحراسة الشكل من انحراف صامت.",
          en: "A test comparing a widget or screen rendering to a reference image pixel by pixel, guarding appearance against silent drift.",
        },
      },
      {
        term: "Mocking",
        definition: {
          ar: "استبدال تبعية بوهمي تتحكم في ردوده وتتحقق من استدعاءاته، عند حدود شبكة وقرص وزمن لا تملكها.",
          en: "Replacing a dependency with a fake whose responses you control and calls you verify, at network, disk, and time boundaries you do not own.",
        },
      },
      {
        term: "Regression Test",
        definition: {
          ar: "اختبار يعيد إنتاج خطأ وقع فعلًا فيمنع عودته بعد إصلاحه، حارس دائم من ألم حقيقي.",
          en: "A test reproducing a bug that actually occurred, preventing its return after the fix, a permanent guard from real pain.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-testing-unit-widget-demo.dart
// Pure Dart: a tiny assertion harness testing cart logic
// at its boundaries, printing a deterministic report.
// Run: dart run flutter-testing-unit-widget-demo.dart

class Cart {
  final List<({String name, double price})> _items = [];

  List<({String name, double price})> get items =>
      List.unmodifiable(_items);

  double get total =>
      _items.fold(0, (sum, item) => sum + item.price);

  bool add(String name, double price) {
    if (price < 0) return false;
    if (_items.any((item) => item.name == name)) {
      return false;
    }
    _items.add((name: name, price: price));
    return true;
  }

  bool remove(String name) {
    final before = _items.length;
    _items.removeWhere((item) => item.name == name);
    return _items.length < before;
  }
}

var _passed = 0;
var _failed = 0;

void check(String name, bool condition) {
  if (condition) {
    _passed++;
    print('PASS: \$name');
  } else {
    _failed++;
    print('FAIL: \$name');
  }
}

void main() {
  // Arrange / act / assert, behavior-named checks.
  final cart = Cart();
  check('starts empty with zero total',
      cart.items.isEmpty && cart.total == 0);

  check('adds an item', cart.add('book', 30));
  check('derived total updates', cart.total == 30);

  check('rejects duplicate name', !cart.add('book', 30));
  check('duplicate did not change items',
      cart.items.length == 1);

  check('rejects negative price', !cart.add('pen', -5));
  check('accepts zero price boundary',
      cart.add('free-sample', 0));
  check('total ignores zero-price item', cart.total == 30);

  check('removes existing item', cart.remove('book'));
  check('removing absent item reports false',
      !cart.remove('book'));
  check('total after removal is zero', cart.total == 0);

  print('---');
  print('passed: \$_passed, failed: \$_failed');
  if (_failed > 0) {
    throw StateError('\$_failed check(s) failed');
  }
  print('all boundary checks green');
}`,
    quiz: [
      {
        questionAr:
          "فريق مجموعة اختباره تسعون بالمئة تكامل على أجهزة حقيقية تستغرق ساعة وتفشل عشوائيًا، فتوقف المطورون عن تشغيلها. ما التشخيص والإصلاح؟",
        questionEn:
          "A team's suite is ninety percent integration on real devices taking an hour and failing randomly, so developers stopped running it. What is the diagnosis and fix?",
        optionsAr: [
          "أجهزة الاختبار ضعيفة ويجب ترقيتها فقط",
          "الاختبار نفسه مضيعة ويجب حذفه كله",
          "هرم مقلوب؛ إعادة توازن إلى قاعدة وحدة سريعة وودجت متوسطة وتكامل قليل لرحلات حرجة مجدول",
          "تشغيل التكامل عند كل حفظ مطور لاكتشاف الفشل أبكر",
        ],
        optionsEn: [
          "Test devices are weak and merely need upgrading",
          "Testing itself is waste and should all be deleted",
          "An inverted pyramid; rebalance to a fast unit base, medium widget layer, and few scheduled integration tests for critical journeys",
          "Run integration at every developer save to discover failure earlier",
        ],
        answer: 2,
        explanationAr:
          "بطء وهشاشة القمة حين تصبح القاعدة يقتلان عادة التشغيل والثقة؛ الهرم المتوازن يجعل أغلب الحراسة سريعة حتمية والتكامل قليلًا مجدولًا.",
        explanationEn:
          "The top's slowness and fragility becoming the base kills the running habit and trust; a balanced pyramid makes most guarding fast and deterministic with integration few and scheduled.",
      },
      {
        questionAr:
          "اختبار ودجت لشاشة تحميل يستخدم `pumpAndSettle` فيفشل بمهلة دائمًا رغم سلامة الشاشة يدويًا. ما السبب الأرجح والعلاج؟",
        questionEn:
          "A widget test for a loading screen uses pumpAndSettle and always fails by timeout despite the screen being manually fine. What is the likeliest cause and cure?",
        optionsAr: [
          "الشاشة مكسورة فعلًا ويجب إعادة كتابتها",
          "المحددات خاطئة ويجب تغييرها كلها",
          "جهاز الاختبار بطيء ويجب إطالة المهلة دقائق",
          "مؤشر تحميل دوار رسم لا نهائي لا يستقر أبدًا؛ استخدم `pump` بمدة محددة بدل انتظار الاستقرار",
        ],
        optionsEn: [
          "The screen is genuinely broken and must be rewritten",
          "The finders are wrong and must all change",
          "The test device is slow and the timeout must stretch to minutes",
          "A spinning loading indicator is endless animation never settling; use pump with a fixed duration instead of waiting for settle",
        ],
        answer: 3,
        explanationAr:
          "`pumpAndSettle` ينتظر سكون الرسوم والمؤقتات؛ رسم لا نهائي مقصود يجعل الانتظار عبثيًا، والضخ بمدة محددة يختبر الحالة كما هي.",
        explanationEn:
          "pumpAndSettle waits for animations and timers to quiet; intended endless animation makes waiting futile, and pumping a fixed duration tests the state as it is.",
      },
      {
        questionAr:
          "لقطة ذهبية تفشل بعد تغيير ثيم شامل، فيشغّل المطور `--update-goldens` ويقبل المرجعيات الجديدة دون النظر إليها ويدمج. ما الخطر؟",
        questionEn:
          "A golden test fails after a sweeping theme change; the developer runs --update-goldens, accepts new references without looking, and merges. What is the danger?",
        optionsAr: [
          "تحول حارس الشكل إلى ختم يشرعن أي انحراف بصري بما فيه كسر تخطيط غير مقصود، ففقد الاختبار قيمته",
          "ملفات المرجعيات تكبر حجم المستودع فقط",
          "اللقطات الذهبية تبطئ مجموعة الاختبار دائمًا بلا فائدة",
          "تغيير الثيم نفسه ممنوع في تطبيقات الإنتاج",
        ],
        optionsEn: [
          "The appearance guard became a stamp legitimizing any visual drift including unintended layout breakage, losing the test's value",
          "Reference files merely grow repository size",
          "Golden tests always slow the suite without benefit",
          "Theme changes themselves are forbidden in production apps",
        ],
        answer: 0,
        explanationAr:
          "قيمة اللقطة في مراجعة فرقها بصريًا؛ قبول أعمى يشرعن الانحراف الذي وُضعت لمنعه، مقصودًا كان أم كسرًا صامتًا.",
        explanationEn:
          "A golden's value is visually reviewing its diff; blind acceptance legitimizes the drift it was placed to prevent, intended or silent breakage alike.",
      },
      {
        questionAr:
          "مدير يطلب تغطية اختبار مئة بالمئة قبل الإطلاق، فيكتب الفريق اختبارات لدوال تافهة وإطار العمل نفسه بينما منطق الخصومات بلا اختبار حدود. ما الرد المهني؟",
        questionEn:
          "A manager demands one hundred percent test coverage before launch; the team writes tests for trivial functions and the framework itself while discount logic has no boundary tests. What is the professional reply?",
        optionsAr: [
          "الموافقة؛ رقم التغطية هو الثقة نفسها",
          "التغطية مؤشر لا هدف؛ الأولوية لما ينكسر ويؤلم — منطق مال وحدوده ورحلات حرجة — لا لرقم يستعرض",
          "حذف كل الاختبارات لأن التغطية الكاملة مستحيلة",
          "اختبار الإطار أولًا لأنه أكبر شيفرة في التطبيق",
        ],
        optionsEn: [
          "Agree; the coverage number is trust itself",
          "Coverage is an indicator, not a goal; priority goes to what breaks and hurts—money logic and its boundaries and critical journeys—not a display number",
          "Delete all tests because full coverage is impossible",
          "Test the framework first because it is the app's largest code",
        ],
        answer: 1,
        explanationAr:
          "رقم تغطية بلا تأكيدات سلوك حقيقية وهم؛ حراسة منطق المال وحدوده والرحلات الحرجة تصنع ثقة إطلاق فعلية.",
        explanationEn:
          "A coverage number without real behavior assertions is illusion; guarding money logic, its boundaries, and critical journeys creates actual launch trust.",
      },
    ],
  },
  {
    slug: "flutter-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: تطبيق يقوده البيانات بشبكة وذاكرة وإدارة حالة واختبارات",
    titleEn:
      "Unit 2 project: a data-driven app with network, cache, state management, and tests",
    summaryAr:
      "مشروع ختامي موجّه لوحدة `Flutter` الثانية يجمع دروسها الستة في تطبيق واحد يقوده البيانات (`Data-Driven App`): شاشات تقرأ من واجهة `REST` عبر طبقة بيانات بنماذج آمنة النوع ورسم أخطاء، وذاكرة محلية بصلاحية زمنية تعمل دون اتصال، وإدارة حالة مختارة بجدول قرار موثق، وحالات واجهة أربع في كل شاشة، ومجموعة اختبارات هرمية تحرس منطق العمل والحالات والرحلة الحرجة. لا نبني تطبيقًا بعينه يفرض عليك، بل هيكل مشروع بمعايير قبول قابلة للقياس (`Acceptance Criteria`) تختار مجاله — دورات، مهام، منتجات، أخبار — وتثبت به إتقان الوحدة بمنتج يعمل على شبكة متقلبة حقيقية لا في عرض مثالي. هذا المشروع بوابتك للوحدة التالية وعينتك الأولى في ملف أعمالك.",
    summaryEn:
      "A guided capstone project for Flutter Unit 2 gathering its six lessons into one data-driven app: screens reading from a REST API through a data layer with type-safe models and error mapping, a TTL local cache working offline, state management chosen by a documented decision table, four UI states on every screen, and a pyramid test suite guarding business logic, states, and the critical journey. We do not impose one specific app, but a project structure with measurable acceptance criteria whose domain you choose—courses, tasks, products, news—proving unit mastery with a product working on a real flaky network, not an ideal demo. This project is your gate to the next unit and your first portfolio sample.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/app-architecture/guide",
    prerequisitesAr: [
      "إتمام دروس وحدة `Flutter` الثانية الستة السابقة كاملة ضمن المسار الموجّه بعد الوحدة الأولى.",
      "يُفضّل إتمام دورة `REST/OpenAPI` لقراءة عقد الواجهة التي يستهلكها المشروع بثقة.",
      "مشروع `Flutter` يعمل على جهاز أو محاكي، وواجهة تجريبية أو خادمك الخاص لبيانات المجال المختار.",
    ],
    prerequisitesEn: [
      "All six previous Flutter Unit 2 lessons completed in the guided path after Unit 1.",
      "The REST/OpenAPI course recommended for reading the API contract the project consumes confidently.",
      "A Flutter project running on device or emulator, and a trial API or your own server for the chosen domain's data.",
    ],
    objectivesAr: [
      "تخطيط تطبيق يقوده البيانات بطبقات واضحة: واجهة وإدارة حالة ومستودعات وشبكة وتخزين.",
      "تنفيذ جلب `REST` بنماذج ورسم أخطاء ومهلات وإعادة محاولة آمنة كما في دروس الوحدة.",
      "إضافة ذاكرة محلية بصلاحية وعمل دون اتصال مع سياسة مزامنة معلنة للكتابات.",
      "توثيق قرار إدارة الحالة وجدول قراره في مستودع المشروع بوصفه سجل قرار معماري.",
      "إثبات الجودة بمعايير قبول قابلة للقياس ومجموعة اختبارات هرمية خضراء.",
    ],
    objectivesEn: [
      "Plan a data-driven app with clear layers: UI, state management, repositories, network, and storage.",
      "Implement REST fetching with models, error mapping, timeouts, and safe retry as in the unit's lessons.",
      "Add a TTL local cache and offline work with a declared synchronization policy for writes.",
      "Document the state-management decision and its decision table in the project repository as an architecture decision record.",
      "Prove quality with measurable acceptance criteria and a green pyramid test suite.",
    ],
    explanationAr: [
      "المشروع الجيد يبدأ باختيار مجال وحدود قبل سطر شيفرة. اختر مجالًا بياناته قائمة وتفاصيل وكتابة واحدة على الأقل: دورات ودروس وإكمال، مهام وقوائم وإنجاز، منتجات وسلة وطلب، مقالات وحفظ وقراءة. ثلاثة إلى خمسة شاشات تكفي إثباتًا: قائمة، تفاصيل، شاشة كتابة أو إعدادات، وربما بحث. واجهة البيانات إما واجهة تجريبية عامة مستقرة أو خادمك من دورات سابقة؛ المهم عقد `REST` حقيقي برموز حالة وأخطاء واقعية لا بيانات وهمية داخل الواجهة تخفي حرفة الشبكة كلها. اكتب نطاقك في صفحة واحدة: شاشات، بيانات، كتابات، ما هو خارج النطاق صراحة. مشروع صغير مكتمل بجودة إنتاج خير من مشروع ضخم نصف منجز في ملف أعمال وفي تعلم معًا، وحدود معلنة تحميك من زحف نطاق يأكل أسابيع.",
      "المعمارية تترجم دروس الوحدة طبقات: **واجهة** تعرض حالات أربع وتستدعي أفعالًا، و**إدارة حالة** مختارة بجدول قرار موثق تملك حالة التطبيق المشتركة وتترك العابرة في ودجتاتها، و**مستودعات** بلغة المجال تخفي شبكة وتخزينًا، و**طبقة شبكة** بعميل محقون ونماذج ورسم أخطاء ومهلات وإعادة محاولة آمنة، و**تخزين محلي** بذاكرة صلاحية للقراءات وقائمة انتظار لكتابات دون اتصال وتفضيلات بسيطة للإعدادات وتخزين آمن لأي رمز. كل طبقة تعرف التي تحتها بواجهة لا بتنفيذ، فتستبدل وهميات في الاختبار وتتبدل أدوات دون جراحة منتشرة. سجل قرار إدارة الحالة — أداة وسبب وبدائل مرفوضة — في `docs/decisions` كما تعلمت، وارسم مخطط طبقات بسيطًا في `README`؛ وثائق قرار قصيرة علامة مشروع محترف يقرأه مقيّم أو فريق مستقبلي فيفهم لماذا لا ماذا فقط.",
      "التنفيذ على مراحل صغيرة قابلة للتحقق لا دفعة واحدة عملاقة: نماذج ومستودع شبكة باختبارات وحدة لرسم الأخطاء أولًا، ثم شاشة قائمة بحالاتها الأربع باختبارات ودجت ومستودع وهمي، ثم تفاصيل وكتابة، ثم ذاكرة محلية وعمل دون اتصال تختبره بوضع طيران فعلي، ثم بحث أو تصفية إن بقي نطاق، ثم لقطات ذهبية لمكونات مستقرة واختبار تكامل لرحلة حرجة واحدة. كل مرحلة تنتهي بتطبيق يعمل واختبارات خضراء والتزام (`Commit`) منطقي، فلا تتراكم مخاطر دفعة أخيرة. شبكة متقلبة تختبر عمدًا: أبطئ الاتصال بأدوات محاكي، اقطعه أثناء جلب، أعد خادمًا خطأ، وراقب أن الحالات الأربع تظهر كما صممت لا كما صادفت. هذا الاختبار اليدوي الواعي على ظروف حقيقية جزء من معايير القبول لا زخرفة أخيرة.",
      "معايير القبول القابلة للقياس هي عقد إنجازك: لا «التطبيق يعمل جيدًا» بل بنود تتحقق بنعم أو لا — قائمة تعرض محفوظًا فورًا عند إعادة فتح دون اتصال، خطأ خادم يعرض إعادة محاولة تنجح عند عودته، بحث سريع لا يعرض نتائج قديمة تدهس جديدة، كتابة دون اتصال تزامن عند عودة الاتصال دون تكرار، اختبارات وحدة وودجت خضراء ورحلة تكامل واحدة ناجحة، قرار إدارة حالة موثق. قسّمها وظيفية وغير وظيفية — أداء بدء، حجم تطبيق، إمكانية وصول أساسية — وراجعها بندًا بندًا قبل إعلان الإنجاز، ووثّق ما لم يتحقق بصدق وخطة له. مشروع يثبت بهذه المعايير إتقان شبكة وذاكرة وحالة واختبار معًا هو بوابة حقيقية للوحدة التالية، وعينة ملف أعمال تروي لقارئها قصة هندسية كاملة لا لقطات شاشة جميلة فقط.",
    ],
    explanationEn: [
      "A good project begins choosing domain and boundaries before a line of code. Pick a domain whose data is a list, details, and at least one write: courses, lessons, and completion; tasks, lists, and achievement; products, cart, and order; articles, saving, and reading. Three to five screens suffice as proof: list, details, a write or settings screen, perhaps search. The data API is either a stable public trial API or your server from previous courses; what matters is a real REST contract with status codes and realistic errors, not fake data inside the UI hiding all network craft. Write your scope on one page: screens, data, writes, and what is explicitly out of scope. A small project completed at production quality beats a huge half-finished one in portfolio and learning alike, and declared boundaries protect you from scope creep eating weeks.",
      "Architecture translates the unit's lessons into layers: a **UI** rendering four states and invoking actions, **state management** chosen by a documented decision table owning shared app state and leaving ephemeral state in its widgets, **repositories** in domain language hiding network and storage, a **network layer** with injected client, models, error mapping, timeouts, and safe retry, and **local storage** with a TTL cache for reads, an outbox for offline writes, simple preferences for settings, and secure storage for any token. Each layer knows the one below by interface, not implementation, so fakes substitute in tests and tools swap without sprawling surgery. Record the state-management decision—tool, reason, rejected alternatives—in `docs/decisions` as you learned, and draw a simple layer diagram in the README; short decision documentation marks a professional project an evaluator or future team reads understanding why, not only what.",
      "Implementation proceeds in small verifiable stages, not one giant push: models and network repository with unit tests for error mapping first, then a list screen with its four states and widget tests over a fake repository, then details and writing, then local cache and offline work tested in actual airplane mode, then search or filtering if scope remains, then golden tests for stable components and an integration test for one critical journey. Each stage ends with a working app, green tests, and a logical commit, so risks never accumulate into a final push. A flaky network is tested deliberately: throttle connection with emulator tools, cut it during fetching, return server errors, and watch the four states appear as designed, not as chanced. This conscious manual testing under real conditions is part of acceptance criteria, not final decoration.",
      "Measurable acceptance criteria are your completion contract: not 'the app works well' but yes-or-no verifiable items—a list shows stored data instantly on reopening offline, a server error shows retry succeeding on its return, fast search never shows stale results overwriting fresh, an offline write synchronizes on connectivity return without duplication, unit and widget tests green and one integration journey passing, state-management decision documented. Split them functional and non-functional—startup performance, app size, basic accessibility—review them item by item before declaring completion, and document what was not met honestly with a plan for it. A project proving with these criteria mastery of network, cache, state, and testing together is a real gate to the next unit, and a portfolio sample telling its reader a complete engineering story, not only beautiful screenshots.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل المشروع والطبقات وسجل القرار",
          en: "Project structure, layers, and the decision record",
        },
        paragraphs: {
          ar: [
            "هيكل ملفات يعكس الطبقات يجعل المعمارية مرئية لقارئ جديد: مجلدات للواجهة بحسب الشاشات، وإدارة حالة، ومستودعات، ونماذج، وخدمات شبكة وتخزين، واختبارات تقابلها. لا هيكل مقدس واحد، لكن مبدأ واحد: من يفتح المشروع يخمن مكان كل مسؤولية دون بحث، ولا ملف عملاق يجمع شاشة ومنطقًا وشبكة. حدود الطبقات تفرض بالاستيرادات: الواجهة لا تستورد حزمة شبكة ولا قاعدة بيانات، والمستودعات لا تستورد ودجتات، والنماذج لا تعرف أحدًا. حين تحترم الاستيرادات الاتجاه، تصبح إعادة الهيكلة والاختبار والهجرة عمليات محلية آمنة، ويصبح كسر الحدود مرئيًا في مراجعة شيفرة لا اكتشافًا بعد أشهر.",
            "سجل قرار إدارة الحالة وثيقة قصيرة في `docs/decisions/001-state-management.md`: سياق المشروع وحجم فريقه، الأداة المختارة، بدائل نظرت فيها وسبب رفضها، وعواقب القرار ومتى يعاد النظر فيه. اكتبه الآن بينما الأسباب حاضرة، لا بعد سنة حين يصبح القرار لغزًا يعيد كل مطور جديد فتح جدله. سجلات مشابهة لقرار تخزين وسياسة ذاكرة ومزامنة إن كانت غير بديهية. هذه الوثائق القصيرة — صفحة لكل قرار — هي ما يفرق مشروعًا هندسيًا موثقًا عن شيفرة تعمل بأسباب منسية، وهي تدريب عملي على كتابة قرارات ستحتاجها في فرق حقيقية طوال مسيرتك.",
          ],
          en: [
            "A file structure mirroring layers makes architecture visible to a new reader: folders for UI by screen, state management, repositories, models, network and storage services, and matching tests. No single sacred structure, but one principle: whoever opens the project guesses each responsibility's place without searching, and no giant file gathers screen, logic, and network. Layer boundaries are enforced by imports: UI imports no network or database package, repositories import no widgets, models know nobody. When imports respect direction, refactoring, testing, and migration become safe local operations, and boundary breaking becomes visible in code review, not a discovery months later.",
            "The state-management decision record is a short document in `docs/decisions/001-state-management.md`: project context and team size, chosen tool, alternatives considered and why rejected, decision consequences and when to revisit. Write it now while reasons are present, not a year later when the decision becomes a riddle every new developer reopens. Similar records for storage choice and cache/sync policy if non-obvious. These short documents—a page per decision—separate a documented engineering project from code working for forgotten reasons, and are practical training in writing decisions you will need in real teams throughout your career.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Project structure mirroring layers:
//
// lib/
//   main.dart                 // init + runApp only
//   app.dart                  // theme, routes, providers
//   models/                   // Course, Lesson (pure)
//   repositories/             // domain-language interfaces
//     course_repository.dart
//     progress_repository.dart
//   services/
//     api_client.dart         // http, timeout, retry
//     cache_store.dart        // TTL cache + outbox
//     settings_store.dart     // preferences wrapper
//     secure_token_store.dart // Keychain/Keystore
//   state/                    // chosen state management
//   ui/
//     course_list/            // screen + widgets
//     course_details/
//     settings/
// test/
//   models/  repositories/  state/  ui/
// integration_test/
//   critical_journey_test.dart
// docs/decisions/
//   001-state-management.md
//   002-storage-and-cache.md
//
// Import direction is the architecture:
// UI -> state -> repositories -> services -> models.
// UI never imports http or a database package.`,
          explanation: {
            ar: "هيكل يعكس الطبقات واتجاه استيرادات يفرض الحدود، وسجلات قرار قصيرة توثق لماذا اخترت أدواتك لا ماذا اخترت فقط.",
            en: "A structure mirroring layers with import direction enforcing boundaries, and short decision records documenting why you chose your tools, not only what.",
          },
          expectedOutput: `// A new reader guesses every responsibility's place.
// Breaking a layer boundary shows in code review as a
// wrong-direction import, not months later.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نطاق صغير مكتمل خير من ضخم نصف منجز",
            en: "Tip: a small completed scope beats a huge half-finished one",
          },
          body: {
            ar: "ثلاث إلى خمس شاشات بجودة إنتاج — حالات أربع وذاكرة واختبارات — تثبت إتقان الوحدة وتصلح عينة ملف أعمال، بينما عشر شاشات هشة بلا اختبارات تثبت زحف نطاق فقط. اكتب خارج النطاق صراحة واحمه.",
            en: "Three to five screens at production quality—four states, cache, tests—prove unit mastery and serve as a portfolio sample, while ten fragile untested screens prove only scope creep. Write out-of-scope explicitly and protect it.",
          },
        },
      },
      {
        title: {
          ar: "مراحل تنفيذ قابلة للتحقق على شبكة متقلبة",
          en: "Verifiable implementation stages on a flaky network",
        },
        paragraphs: {
          ar: [
            "رتب التنفيذ مراحل كل منها تنتهي بتطبيق يعمل: أولًا نماذج ومستودع شبكة برسم أخطاء واختبارات وحدة بعميل وهمي، فتثبت طبقة البيانات قبل أي شاشة. ثانيًا شاشة قائمة بحالاتها الأربع وإدارة حالة مختارة واختبارات ودجت بمستودع وهمي. ثالثًا تفاصيل وكتابة واحدة بمعالجة خطأ وإعادة محاولة آمنة. رابعًا ذاكرة محلية بصلاحية وقائمة انتظار كتابات، تختبر بوضع طيران وقطع اتصال أثناء جلب وكتابة. خامسًا بحث بتخفيف تكرار وختم تسلسلي إن كان في النطاق. سادسًا لقطات ذهبية لمكونات مستقرة واختبار تكامل لرحلة حرجة واحدة وتوثيق نهائي. التزام منطقي بعد كل مرحلة يجعل تقدمك مرئيًا وقابلًا للعودة، ويمنع دفعة أخيرة عملاقة تنكسر فيها كل الطبقات معًا.",
            "اختبر على ظروف حقيقية عمدًا لا على شبكة مكتب مثالية: حدّد سرعة اتصال محاكي، اقطع الشبكة أثناء تحميل قائمة وكتابة تقدم، أعد خادمك خطأ خمسمئة، اكتب بحثًا سريعًا متتاليًا، أغلق التطبيق وافتحه دون اتصال. كل ظرف يجب أن يقابل حالة مصممة: مؤشر، رسالة وزر إعادة، محفوظ قديم بإشارة حداثة، نتائج تطابق أحدث نص، كتابة تنتظر مزامنة. وثّق هذه السيناريوهات قائمة فحص يدوية في المشروع وشغّلها قبل كل إصدار؛ اختبارات آلية تحرس المنطق والحالات، وفحص ظروف حقيقية يحرس تجربة لا تراها الوهميات. مشروع نجا من شبكة متقلبة عمدًا ينجو عند مستخدمين حقيقيين غالبًا.",
          ],
          en: [
            "Order implementation in stages each ending with a working app: first models and a network repository with error mapping and unit tests over a fake client, proving the data layer before any screen. Second, a list screen with its four states, chosen state management, and widget tests over a fake repository. Third, details and one write with error handling and safe retry. Fourth, a TTL local cache and write outbox, tested in airplane mode and cutting connectivity during fetch and write. Fifth, search with debouncing and sequence stamping if in scope. Sixth, golden tests for stable components, an integration test for one critical journey, and final documentation. A logical commit after each stage makes progress visible and reversible, preventing a giant final push where all layers break together.",
            "Test under real conditions deliberately, not ideal office network: throttle emulator connection, cut network during list loading and progress writing, return server five-hundred errors, type fast successive search, close and reopen the app offline. Every condition must meet a designed state: indicator, message with retry button, stale stored data with freshness signal, results matching latest text, a write awaiting sync. Document these scenarios as a manual checklist in the project and run it before every release; automated tests guard logic and states, and real-condition checking guards experience fakes cannot see. A project deliberately surviving a flaky network usually survives at real users.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Stage checklist: each stage ends working + green.
//
// [ ] 1. Models + network repository
//        unit tests: decoding, error mapping, retry
// [ ] 2. List screen, four states, chosen state tool
//        widget tests over a fake repository
// [ ] 3. Details + one write
//        safe retry, double-submit guard
// [ ] 4. TTL cache + offline outbox
//        airplane-mode manual check, sync on return
// [ ] 5. Search (if in scope)
//        debounce + sequence stamp, race test
// [ ] 6. Goldens + one integration journey
//        decision records + README layer diagram
//
// Flaky-network manual checklist before release:
// - Throttled connection: loading state, no freeze
// - Cut during fetch: error + retry that recovers
// - Cut during write: queued, syncs without duplicate
// - Reopen offline: cached list instantly, stale signal
// - Fast successive search: results match latest text`,
          explanation: {
            ar: "مراحل تنتهي كل منها بتطبيق يعمل واختبارات خضراء، وقائمة فحص شبكة متقلبة يدوية تحرس تجربة لا تراها الوهميات.",
            en: "Stages each ending with a working app and green tests, and a manual flaky-network checklist guarding experience fakes cannot see.",
          },
          expectedOutput: `// Every stage demonstrable on its own.
// Final release passes automated suite plus the
// flaky-network manual checklist.`,
        },
        table: {
          title: {
            ar: "معايير قبول قابلة للقياس للمشروع",
            en: "Measurable acceptance criteria for the project",
          },
          headers: {
            ar: ["المجال", "معيار القبول", "طريقة التحقق", "الدرس المرجعي"],
            en: [
              "Area",
              "Acceptance criterion",
              "Verification method",
              "Reference lesson",
            ],
          },
          rows: [
            {
              cellsAr: [
                "حالات الواجهة",
                "كل شاشة بيانات تعرض تحميلًا وخطأ مع إعادة وفراغًا وبيانات",
                "اختبارات ودجت بمستودع وهمي لكل حالة",
                "البرمجة غير المتزامنة",
              ],
              cellsEn: [
                "UI states",
                "Every data screen renders loading, error with retry, empty, and data",
                "Widget tests with a fake repository per state",
                "Asynchronous programming",
              ],
            },
            {
              cellsAr: [
                "شبكة وأخطاء",
                "رمز حالة يرسم قبل فك الترميز ومهلة وإعادة آمنة للجلب فقط",
                "اختبارات وحدة بعميل وهمي: نجاح وخطأ ومهلة",
                "استهلاك `REST`",
              ],
              cellsEn: [
                "Network and errors",
                "Status mapped before decoding, timeout, safe retry for fetch only",
                "Unit tests with a fake client: success, error, timeout",
                "REST consumption",
              ],
            },
            {
              cellsAr: [
                "عمل دون اتصال",
                "إعادة فتح دون اتصال تعرض محفوظًا فورًا وكتابة تزامن دون تكرار",
                "فحص يدوي بوضع طيران وقطع أثناء كتابة",
                "التخزين المحلي",
              ],
              cellsEn: [
                "Offline work",
                "Reopening offline shows stored data instantly; writes sync without duplication",
                "Manual airplane-mode check, cut during write",
                "Local persistence",
              ],
            },
            {
              cellsAr: [
                "إدارة حالة وسباقات",
                "قرار موثق بجدول وبحث سريع لا يعرض نتائج قديمة تدهس جديدة",
                "سجل قرار في المستودع واختبار سباق حتمي",
                "إدارة الحالة والبرمجة غير المتزامنة",
              ],
              cellsEn: [
                "State and races",
                "Documented decision with table; fast search never shows stale overwriting fresh",
                "Decision record in repository and a deterministic race test",
                "State management and async",
              ],
            },
            {
              cellsAr: [
                "اختبارات وجودة",
                "وحدة وودجت خضراء ورحلة تكامل حرجة واحدة ناجحة على جهاز",
                "تشغيل مجموعة كاملة وتكامل مجدول قبل إعلان الإنجاز",
                "الاختبار",
              ],
              cellsEn: [
                "Tests and quality",
                "Unit and widget green, one critical integration journey passing on device",
                "Full suite run and scheduled integration before declaring completion",
                "Testing",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيانات وهمية داخل الواجهة تلغي المشروع",
            en: "Warning: fake data inside the UI cancels the project",
          },
          body: {
            ar: "قائمة ثابتة مكتوبة في ودجت تثبت تخطيطًا فقط وتخفي شبكة وأخطاء وذاكرة وحالات هي جوهر الوحدة. بيانات من عقد `REST` حقيقي أو خادم تجريبي، ووهميات في الاختبارات فقط عند حدود الطبقات.",
            en: "A fixed list written in a widget proves layout only and hides network, errors, cache, and states that are the unit's essence. Data from a real REST contract or trial server, fakes only in tests at layer boundaries.",
          },
        },
      },
      {
        title: {
          ar: "إثبات الإنجاز وتوثيق عينة ملف أعمال",
          en: "Proving completion and documenting a portfolio sample",
        },
        paragraphs: {
          ar: [
            "قبل إعلان الإنجاز راجع معايير القبول بندًا بندًا بأدلة: تشغيل مجموعة اختبارات كاملة أخضر، رحلة تكامل على جهاز، قائمة فحص شبكة متقلبة منفذة، سجلات قرار موجودة، `README` يشرح معمارية وتشغيلًا واختبارًا لقارئ جديد. ما لم يتحقق يوثق بصدق مع سبب وخطة، فمشروع بحدود معلنة وصدق موثق أقوى مهنيًا من ادعاء كمال ينكشف عند أول تشغيل. نظّف أسرارًا من المستودع — رموز ومفاتيح خادم لا تدخل شيفرة أبدًا — وراجع أن ملفات إعداد عميل عامة مفهومة بوصفها غير أسرار مع قواعد أمان محكمة إن استخدمت منصة جاهزة. وسم إصدارًا (`Tag`) عند الإنجاز فيصبح المشروع نقطة مرجعية تعود إليها في وحدات تالية تضيف مصادقة أو دفعًا أو نشرًا.",
            "عينة ملف أعمال تروي قصة: مشكلة ومجال، معمارية وطبقات، قرارات ومقايضات موثقة، ظروف شبكة متقلبة نجت منها، اختبارات تحرسها، وما تعلمته وما ستفعله تاليًا. لقطات شاشة أو تسجيل قصير يظهر حالات تحميل وخطأ وفراغ وعمل دون اتصال أبلغ من صور نجاح فقط، لأنه يثبت حرفة الحالات التي تفرق الإنتاج عن العرض. شارك المشروع حيث يناسب مسيرتك — مستودع عام منظم أو عرض في مقابلة — وكن مستعدًا لشرح كل قرار بجدول مقايضاته كما تدربت في دروس الوحدة: لماذا هذه إدارة الحالة، لماذا هذا التخزين، ماذا اختبرت وماذا تركت ولماذا. من يستطيع الدفاع عن قراراته بهدوء وصدق أثبت إتقانًا يتجاوز تشغيل تطبيق.",
          ],
          en: [
            "Before declaring completion, review acceptance criteria item by item with evidence: full test suite run green, integration journey on device, flaky-network checklist executed, decision records present, README explaining architecture, running, and testing to a new reader. What was not met is documented honestly with reason and plan; a project with declared boundaries and documented honesty is professionally stronger than a perfection claim collapsing at first run. Clean secrets from the repository—tokens and server keys never enter code—and review that public client configuration files are understood as non-secrets with tight security rules if you used a ready platform. Tag a release at completion, making the project a reference point returning in later units adding auth, payment, or publishing.",
            "A portfolio sample tells a story: problem and domain, architecture and layers, documented decisions and trade-offs, flaky-network conditions survived, tests guarding it, what you learned and what you would do next. Screenshots or a short recording showing loading, error, empty, and offline work speak louder than success images only, proving the state craft separating production from demo. Share the project where it fits your path—an organized public repository or interview presentation—and be ready to explain every decision by its trade-off table as you practiced in the unit's lessons: why this state management, why this storage, what you tested and left and why. Whoever defends decisions calmly and honestly proves mastery beyond running an app.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Completion evidence checklist (attach to README):
//
// [ ] Full unit + widget suite green (command + output)
// [ ] One integration journey passing on a device
// [ ] Flaky-network manual checklist executed
// [ ] Decision records: state, storage, cache policy
// [ ] README: domain, layers diagram, run, test
// [ ] No secrets in repository (tokens, server keys)
// [ ] Unmet criteria documented honestly with a plan
// [ ] Release tagged as the unit-completion point
//
// Portfolio story to be ready to tell:
// problem -> architecture -> decisions/trade-offs ->
// flaky conditions survived -> tests guarding ->
// learned -> next step. Show loading/error/empty/
// offline states, not only success screenshots.`,
          explanation: {
            ar: "إنجاز يثبت بأدلة قابلة للفحص لا بانطباع، وعينة ملف أعمال تروي قرارات ومقايضات وظروفًا نجت منها لا لقطات نجاح فقط.",
            en: "Completion proven with inspectable evidence, not impression, and a portfolio sample telling decisions, trade-offs, and survived conditions, not only success screenshots.",
          },
          expectedOutput: `// A reviewer runs tests, reads decision records,
// tries airplane mode, and trusts the project
// without taking your word for it.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صدق الحدود قوة مهنية",
            en: "Note: honest boundaries are professional strength",
          },
          body: {
            ar: "توثيق ما لم يتحقق وسببه وخطته لا يضعف مشروعك؛ يثبت حكمًا هندسيًا ناضجًا يعرف حدود نطاقه. ادعاء كمال ينكشف عند أول تشغيل يضعف ثقة قارئك بكل ما وثقته.",
            en: "Documenting what was not met, its reason, and its plan does not weaken your project; it proves mature engineering judgment knowing its scope limits. A perfection claim collapsing at first run weakens reader trust in everything you documented.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "زحف نطاق يحول مشروع إثبات إلى منتج لا ينتهي",
          en: "Scope creep turning a proof project into an endless product",
        },
        body: {
          ar: "إضافة شاشات وميزات بلا حدود مكتوبة تأكل أسابيع وتترك كل الطبقات نصف منجزة. نطاق صفحة واحدة وخارج نطاق صريح، ومراحل تنتهي بتطبيق يعمل، وميزات جديدة لقائمة لاحقة موثقة.",
          en: "Adding screens and features without written boundaries eats weeks and leaves every layer half-finished. A one-page scope with explicit out-of-scope, stages ending with a working app, and new features to a documented later list.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بناء كل الطبقات دفعة واحدة ثم اكتشاف الكسر معًا",
          en: "Building all layers in one push, then discovering breakage together",
        },
        body: {
          ar: "شبكة وحالة وواجهة وذاكرة في دفعة عملاقة تعني أن أول تشغيل يفشل بأسباب متشابكة لا تعرف أي طبقة منها. مراحل صغيرة قابلة للتحقق باختبارات خضراء والتزام بعد كل مرحلة.",
          en: "Network, state, UI, and cache in one giant push means the first run fails with entangled causes you cannot attribute to a layer. Small verifiable stages with green tests and a commit after each stage.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعلان إنجاز بانطباع دون أدلة معايير قبول",
          en: "Declaring completion by impression without acceptance evidence",
        },
        body: {
          ar: "«يبدو يعمل» على شبكة مكتب لا يثبت حالات خطأ ولا عملًا دون اتصال ولا سباقات. معايير قابلة للقياس تراجع بندًا بندًا بأدلة اختبار وفحص ظروف حقيقية قبل إعلان الإنجاز.",
          en: "'Seems to work' on office network proves no error states, offline work, or races. Measurable criteria reviewed item by item with test evidence and real-condition checking before declaring completion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صفحة نطاق ومعايير قبول لمجالك المختار",
          en: "A scope page and acceptance criteria for your chosen domain",
        },
        prompt: {
          ar: "اختر مجال مشروعك واكتب صفحة نطاق: شاشات وبيانات وكتابة واحدة على الأقل وخارج نطاق صريح، وخمسة معايير قبول قابلة للقياس تغطي حالات واجهة وشبكة وعملًا دون اتصال وسباق بحث أو كتابة واختبارات، كل معيار بطريقة تحققه.",
          en: "Choose your project domain and write a scope page: screens, data, at least one write, explicit out-of-scope, and five measurable acceptance criteria covering UI states, network, offline work, a search or write race, and tests, each with its verification method.",
        },
        requirements: {
          ar: [
            "ثلاث إلى خمس شاشات وكتابة واحدة على الأقل وخارج نطاق مكتوب.",
            "خمسة معايير بنعم أو لا لا عبارات انطباعية مثل «يعمل جيدًا».",
            "كل معيار بطريقة تحقق: اختبار آلي أو فحص ظروف حقيقية مسمى.",
            "قرار إدارة حالة وتخزين مبرر بشكل المشروع والفريق بجملتين لكل.",
          ],
          en: [
            "Three to five screens, at least one write, and written out-of-scope.",
            "Five yes-or-no criteria, no impression phrases like 'works well'.",
            "Each criterion with a verification method: a named automated test or real-condition check.",
            "State-management and storage decisions justified by project and team shape in two sentences each.",
          ],
        },
        hint: {
          ar: "حوّل كل درس وحدة إلى معيار واحد قابل للفحص، فيغطي مشروعك الوحدة كلها بلا ثغرة.",
          en: "Turn each unit lesson into one verifiable criterion, so your project covers the whole unit without a gap.",
        },
        solution: {
          language: "dart",
          code: `// Example scope page (adapt the domain, keep the rigor):
//
// Domain: course catalog with lesson completion.
// Screens: course list, course details, settings.
// Write: mark lesson completed (offline-capable).
// Out of scope: payments, social features, admin panel,
//               push notifications, multi-language content.
//
// Acceptance criteria (yes/no, each verifiable):
// 1. UI states: list renders loading/error+retry/empty/
//    data. Verify: four widget tests, fake repository.
// 2. Network: status mapped before decoding; fetch
//    timeout 10s; safe retry on fetch only.
//    Verify: unit tests with a fake http client.
// 3. Offline: reopening in airplane mode shows cached
//    list instantly; completion queued and syncs on
//    reconnect without duplication.
//    Verify: manual airplane-mode checklist.
// 4. Race: fast successive search never shows stale
//    results over fresh. Verify: deterministic race
//    test with variable-speed fake fetch.
// 5. Tests: unit + widget suite green; one integration
//    journey (open app -> complete lesson) passes on
//    a device. Verify: suite output attached to README.
//
// Decisions: Provider (small app, solo, few shared
// domains; revisit if async state tangles). Drift/
// SQLite for relational progress + TTL cache table;
// preferences for settings; secure storage for token.`,
          explanation: {
            ar: "نطاق محدود مكتوب وخمسة معايير بنعم أو لا بطريقة تحقق مسماة لكل منها، وقرارا حالة وتخزين مبرران بشكل المشروع لا بالحماس.",
            en: "A written bounded scope and five yes-or-no criteria each with a named verification method, plus state and storage decisions justified by project shape, not enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "هيكل طبقات مصغر يعمل من الشبكة إلى الشاشة",
          en: "A mini layered skeleton working from network to screen",
        },
        prompt: {
          ar: "ابنِ هيكلًا مصغرًا بلغة `Dart` الصرفة يجسد طبقات مشروعك: نموذج، ومستودع بجلب وهمي ورسم أخطاء وذاكرة صلاحية، وحالة شاشة بأربع حالات، واختبارات تأكيد مدمجة تثبت نجاحًا وخطأ وفراغًا وعملًا دون اتصال بمحفوظ قديم.",
          en: "Build a mini skeleton in pure Dart embodying your project layers: a model, a repository with fake fetch, error mapping, and TTL cache, a screen state with four states, and embedded assertion tests proving success, error, empty, and offline work with stale stored data.",
        },
        requirements: {
          ar: [
            "نموذج آمن النوع بتحويل `JSON` عند حدود المستودع فقط.",
            "مستودع يرسم خطأ شبكة وخادم إلى أنواع مصنفة ويحفظ بصلاحية.",
            "حالة شاشة صريحة بأربع حالات لا قيم فارغة غامضة.",
            "تأكيدات تثبت الحالات والعمل دون اتصال بمحفوظ قديم.",
          ],
          en: [
            "A type-safe model with JSON conversion only at the repository boundary.",
            "A repository mapping network and server errors to classified types and caching with TTL.",
            "Explicit screen state with four states, no ambiguous nulls.",
            "Assertions proving the states and offline work with stale stored data.",
          ],
        },
        hint: {
          ar: "اجعل الجلب الوهمي دالة قابلة للبرمجة كوهمي درس الاختبار، والساعة محقونة لاختبار الصلاحية دون انتظار.",
          en: "Make the fake fetch a programmable function like the testing lesson's fake, and inject the clock to test TTL without waiting.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:convert';

class Course {
  const Course({required this.slug, required this.title});
  final String slug;
  final String title;
  factory Course.fromJson(Map<String, dynamic> json) =>
      Course(
        slug: json['slug'] as String,
        title: json['title'] as String,
      );
}

sealed class ScreenState {
  const ScreenState();
}

class Loading extends ScreenState {
  const Loading();
}

class Failed extends ScreenState {
  const Failed(this.message);
  final String message;
}

class Empty extends ScreenState {
  const Empty();
}

class Data extends ScreenState {
  const Data(this.courses);
  final List<Course> courses;
}

class CourseRepository {
  CourseRepository(this._fetch, {DateTime Function()? clock})
      : _clock = clock ?? DateTime.now;
  final Future<({int status, String body})> Function() _fetch;
  final DateTime Function() _clock;
  ({List<Course> data, DateTime at})? _cache;
  static const _ttl = Duration(hours: 6);

  Future<ScreenState> load() async {
    final cached = _cache;
    if (cached != null &&
        _clock().difference(cached.at) < _ttl) {
      return Data(cached.data);
    }
    try {
      final response = await _fetch();
      if (response.status != 200) {
        if (cached != null) return Data(cached.data);
        return Failed('server error \${response.status}');
      }
      final decoded = jsonDecode(response.body) as List;
      final courses = decoded
          .map((e) => Course.fromJson(e as Map<String, dynamic>))
          .toList();
      _cache = (data: courses, at: _clock());
      return courses.isEmpty ? const Empty() : Data(courses);
    } catch (_) {
      if (cached != null) return Data(cached.data);
      return const Failed('network error');
    }
  }
}

Future<void> main() async {
  var mode = 'data';
  final repository = CourseRepository(() async {
    return switch (mode) {
      'data' => (
          status: 200,
          body: '[{"slug":"dart","title":"Dart Basics"}]'
        ),
      'empty' => (status: 200, body: '[]'),
      'server' => (status: 500, body: 'oops'),
      _ => throw StateError('offline'),
    };
  });

  print('data: \${await repository.load()}');
  mode = 'offline';
  final offline = await repository.load();
  print('offline with cache: \${offline is Data}');

  final emptyRepo = CourseRepository(
    () async => (status: 200, body: '[]'),
  );
  print('empty: \${await emptyRepo.load() is Empty}');

  final errorRepo = CourseRepository(
    () async => (status: 500, body: 'oops'),
  );
  print('error: \${await errorRepo.load() is Failed}');
}`,
          explanation: {
            ar: "هيكل طبقات مصغر: نموذج عند الحدود ومستودع برسم أخطاء وذاكرة صلاحية وحالة شاشة رباعية صريحة، مثبت بنجاح وفراغ وخطأ وعمل دون اتصال.",
            en: "A mini layered skeleton: model at the boundary, repository with error mapping and TTL cache, explicit four-state screen state, proven across success, empty, error, and offline work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع صغير مكتمل بجودة إنتاج ونطاق مكتوب خير من ضخم نصف منجز بزحف نطاق.",
      "طبقات باتجاه استيرادات واضح: واجهة وحالة ومستودعات وشبكة وتخزين، وقرارات موثقة بسجلات قصيرة.",
      "مراحل صغيرة تنتهي بتطبيق يعمل واختبارات خضراء، وفحص شبكة متقلبة عمدًا قبل الإصدار.",
      "معايير قبول قابلة للقياس بنعم أو لا تراجع بأدلة، وحدود غير محققة توثق بصدق وخطة.",
      "عينة ملف أعمال تروي قرارات ومقايضات وظروفًا نجت منها، لا لقطات نجاح فقط.",
    ],
    takeawaysEn: [
      "A small project completed at production quality with written scope beats a huge half-finished one with scope creep.",
      "Layers with clear import direction: UI, state, repositories, network, storage, and decisions documented in short records.",
      "Small stages ending with a working app and green tests, and deliberate flaky-network checking before release.",
      "Measurable yes-or-no acceptance criteria reviewed with evidence, and unmet boundaries documented honestly with a plan.",
      "A portfolio sample telling decisions, trade-offs, and survived conditions, not only success screenshots.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "بنود إنجاز قابلة للتحقق بنعم أو لا بطريقة فحص مسماة، عقد إتمام المشروع لا انطباع عنه.",
          en: "Completion items verifiable yes-or-no with a named checking method, the project's completion contract, not an impression of it.",
        },
      },
      {
        term: "Data-Driven App",
        definition: {
          ar: "تطبيق تقوده بيانات شبكة وتخزين عبر طبقات، شاشاته تعكس حالات البيانات الأربع لا محتوى ثابتًا.",
          en: "An app driven by network and storage data through layers, its screens reflecting the four data states, not fixed content.",
        },
      },
      {
        term: "Architecture Decision Record",
        definition: {
          ar: "وثيقة قصيرة تسجل قرارًا معماريًا وسياقه وبدائله المرفوضة وعواقبه ومتى يعاد النظر فيه.",
          en: "A short document recording an architectural decision, its context, rejected alternatives, consequences, and when to revisit it.",
        },
      },
      {
        term: "Scope Creep",
        definition: {
          ar: "زحف ميزات وشاشات بلا حدود مكتوبة يأكل زمن المشروع ويترك كل طبقاته نصف منجزة.",
          en: "Features and screens creeping without written boundaries, eating project time and leaving every layer half-finished.",
        },
      },
      {
        term: "Layered Architecture",
        definition: {
          ar: "تنظيم شيفرة طبقات باتجاه تبعية واحد — واجهة وحالة ومستودعات وخدمات ونماذج — تحرسه الاستيرادات.",
          en: "Organizing code in layers with one dependency direction—UI, state, repositories, services, models—guarded by imports.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-unit-2-project-demo.dart
// Pure Dart capstone skeleton: model, repository with
// error mapping + TTL cache, four screen states, and
// embedded checks proving every acceptance path.
// Run: dart run flutter-unit-2-project-demo.dart

import 'dart:convert';

class Course {
  const Course({required this.slug, required this.title});
  final String slug;
  final String title;

  factory Course.fromJson(Map<String, dynamic> json) =>
      Course(
        slug: json['slug'] as String,
        title: json['title'] as String,
      );

  @override
  String toString() => 'Course(\$slug)';
}

sealed class ScreenState {
  const ScreenState();
}

class Loading extends ScreenState {
  const Loading();
}

class Failed extends ScreenState {
  const Failed(this.message);
  final String message;
}

class Empty extends ScreenState {
  const Empty();
}

class Data extends ScreenState {
  const Data(this.courses, {this.stale = false});
  final List<Course> courses;
  final bool stale;
}

class CourseRepository {
  CourseRepository(this._fetch, {DateTime Function()? clock})
      : _clock = clock ?? DateTime.now;
  final Future<({int status, String body})> Function() _fetch;
  final DateTime Function() _clock;
  ({List<Course> data, DateTime at})? _cache;
  static const _ttl = Duration(hours: 6);

  Future<ScreenState> load() async {
    final cached = _cache;
    if (cached != null &&
        _clock().difference(cached.at) < _ttl) {
      return Data(cached.data); // instant, fresh cache
    }
    try {
      final response = await _fetch();
      if (response.status != 200) {
        if (cached != null) {
          return Data(cached.data, stale: true);
        }
        return Failed('server error \${response.status}');
      }
      final decoded = jsonDecode(response.body) as List;
      final courses = decoded
          .map(
            (e) => Course.fromJson(e as Map<String, dynamic>),
          )
          .toList();
      _cache = (data: courses, at: _clock());
      return courses.isEmpty ? const Empty() : Data(courses);
    } catch (_) {
      if (cached != null) {
        return Data(cached.data, stale: true);
      }
      return const Failed('network error');
    }
  }
}

String describe(ScreenState state) => switch (state) {
      Loading() => 'loading: show indicator',
      Failed(:final message) =>
        'error: \$message + retry button',
      Empty() => 'empty: designed message, not an error',
      Data(:final courses, :final stale) =>
        'data: \$courses\${stale ? ' (stale, offline)' : ''}',
    };

Future<void> main() async {
  var mode = 'data';
  var now = DateTime(2026, 1, 1, 10);
  final repository = CourseRepository(
    () async {
      return switch (mode) {
        'data' => (
            status: 200,
            body: '[{"slug":"dart-basics",'
                '"title":"Dart Basics"},'
                '{"slug":"flutter-ui","title":"Flutter UI"}]'
          ),
        'empty' => (status: 200, body: '[]'),
        'server' => (status: 500, body: 'oops'),
        _ => throw StateError('offline'),
      };
    },
    clock: () => now,
  );

  print(describe(const Loading()));
  print(describe(await repository.load()));

  now = now.add(const Duration(hours: 7));
  mode = 'offline';
  print('past TTL + offline: '
      '\${describe(await repository.load())}');

  final emptyRepo = CourseRepository(
    () async => (status: 200, body: '[]'),
  );
  print(describe(await emptyRepo.load()));

  final errorRepo = CourseRepository(
    () async => (status: 500, body: 'oops'),
  );
  print(describe(await errorRepo.load()));

  print('acceptance paths proven: loading, data, '
      'stale offline, empty, error');
}`,
    quiz: [
      {
        questionAr:
          "طالب يبني مشروع الوحدة بعشر شاشات وميزات اجتماعية ودفع، وبعد شهر كل الطبقات نصف منجزة ولا اختبارات. ما أصل المشكلة والعلاج؟",
        questionEn:
          "A student builds the unit project with ten screens, social features, and payment; after a month every layer is half-finished with no tests. What is the problem's root and cure?",
        optionsAr: [
          "أدوات `Flutter` بطيئة ويجب تغيير الإطار",
          "المجال صعب بطبيعته ولا علاج إلا مزيد من الأشهر",
          "الاختبارات تعيق السرعة ويجب حذفها من الخطة",
          "زحف نطاق بلا حدود مكتوبة؛ نطاق صفحة واحدة صغير مكتمل بمراحل قابلة للتحقق وخارج نطاق صريح",
        ],
        optionsEn: [
          "Flutter tooling is slow and the framework must change",
          "The domain is inherently hard with no cure but more months",
          "Tests hinder speed and must be removed from the plan",
          "Scope creep without written boundaries; a small one-page scope completed in verifiable stages with explicit out-of-scope",
        ],
        answer: 3,
        explanationAr:
          "مشروع إثبات إتقان يحتاج حدودًا تحمي اكتماله؛ صغير مكتمل بجودة إنتاج يثبت الوحدة، وضخم نصف منجز يثبت زحف نطاق فقط.",
        explanationEn:
          "A mastery-proof project needs boundaries protecting its completion; small and completed at production quality proves the unit, huge and half-finished proves only scope creep.",
      },
      {
        questionAr:
          "مشروع يعرض قائمة ثابتة مكتوبة داخل ودجت ويدّعي إتقان وحدة الشبكة والذاكرة والحالات. لماذا لا يقبل هذا إثباتًا؟",
        questionEn:
          "A project shows a fixed list written inside a widget and claims mastery of the network, cache, and states unit. Why is this not acceptable proof?",
        optionsAr: [
          "بيانات وهمية داخل الواجهة تخفي جوهر الوحدة كله: شبكة وأخطاء وذاكرة وحالات أربع وسباقات",
          "القائمة الثابتة بطيئة العرض دائمًا",
          "الودجتات لا يجب أن تعرض قوائم أصلًا",
          "المشروع يحتاج شاشات أكثر فقط ليقبل",
        ],
        optionsEn: [
          "Fake data inside the UI hides the unit's whole essence: network, errors, cache, four states, and races",
          "A fixed list always renders slowly",
          "Widgets should never render lists at all",
          "The project merely needs more screens to be accepted",
        ],
        answer: 0,
        explanationAr:
          "إثبات الوحدة ببيانات عقد حقيقي عبر طبقات وحالات مصممة؛ محتوى ثابت يثبت تخطيطًا فقط ويتجاوز كل حرفة درستها.",
        explanationEn:
          "Unit proof requires real-contract data through layers with designed states; fixed content proves layout only and bypasses every craft you studied.",
      },
      {
        questionAr: "قبل إعلان إنجاز المشروع، ما الدليل الكافي مهنيًا؟",
        questionEn:
          "Before declaring the project complete, what evidence is professionally sufficient?",
        optionsAr: [
          "انطباع المطور أن التطبيق يعمل جيدًا على شبكة مكتبه",
          "معايير قبول قابلة للقياس مراجعة بندًا بندًا بأدلة: اختبارات خضراء ورحلة تكامل وفحص شبكة متقلبة وسجلات قرار",
          "عدد شاشات كبير ولقطات نجاح جميلة",
          "تغطية اختبار مئة بالمئة مهما كانت التأكيدات",
        ],
        optionsEn: [
          "The developer's impression the app works well on office network",
          "Measurable acceptance criteria reviewed item by item with evidence: green tests, an integration journey, flaky-network checking, and decision records",
          "Many screens and beautiful success screenshots",
          "One hundred percent test coverage whatever the assertions",
        ],
        answer: 1,
        explanationAr:
          "الإنجاز عقد معايير قابلة للفحص بأدلة، لا انطباع ولا عدد شاشات ولا رقم تغطية؛ وما لم يتحقق يوثق بصدق وخطة.",
        explanationEn:
          "Completion is a contract of verifiable criteria with evidence, not impression, screen count, or a coverage number; what was not met is documented honestly with a plan.",
      },
      {
        questionAr:
          "مقيّم يسأل لماذا اخترت أداة إدارة حالتك وتخزينك، فيجيب الطالب «لأنها الأشهر». ما كان يجب أن يوجد في المشروع؟",
        questionEn:
          "An evaluator asks why you chose your state-management and storage tools; the student answers 'because they are the most popular'. What should have existed in the project?",
        optionsAr: [
          "شعار الأدوات الأشهر في واجهة التطبيق",
          "استخدام كل الأدوات معًا لإرضاء كل سائل",
          "سجلات قرار قصيرة بسياق وبدائل مرفوضة ومقايضات ومتى يعاد النظر، فيدافع عن اختياره بشكل المشروع لا شعبيته",
          "حذف إدارة الحالة والتخزين من المشروع",
        ],
        optionsEn: [
          "The most popular tools' logos in the app UI",
          "Using all tools together to please every asker",
          "Short decision records with context, rejected alternatives, trade-offs, and revisit triggers, defending the choice by project shape, not popularity",
          "Removing state management and storage from the project",
        ],
        answer: 2,
        explanationAr:
          "قرارات الوحدة كلها بشكل المشكلة والفريق لا بالحماس؛ سجل قرار موثق يحول اختيارك من ذوق إلى هندسة قابلة للدفاع والمراجعة.",
        explanationEn:
          "Every unit decision is by problem and team shape, not enthusiasm; a documented decision record turns your choice from taste into defensible, reviewable engineering.",
      },
    ],
  },
];
