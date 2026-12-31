import type { CourseLesson } from "@/data/course-types";

export const flutterUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "flutter-dart-essentials",
    titleAr:
      "أساسيات `Dart` لمطوّر `Flutter`: السلامة من `null` والأنماط الحديثة التي ستبني عليها كل شاشة",
    titleEn:
      "Dart essentials for Flutter developers: null safety and the modern patterns every screen is built on",
    summaryAr:
      "مدخل دورة `Flutter` في المسار الموجّه: تخصص الجوال يأتي بعد أول دورة برمجة (`JavaScript`/`TypeScript` أو `Python`/`Java`)، ولا تحتاج أي خبرة جوال سابقة. قبل أول ودجت نتقن لغة `Dart` كما يستخدمها مطوّر `Flutter` يوميًا: السلامة الصوتية من `null` (`Sound Null Safety`) وعواملها، والفرق الحاسم بين `final` و`const`، والمجموعات (`List` و`Map` و`Set`) مع عوامل الانتشار والتجميع الشرطي، والدوال والإغلاقات (`Closures`)، والأصناف والخلائط (`Mixins`) والإضافات (`Extensions`)، ثم السجلات والأنماط (`Records` و`Patterns`) الحديثة، ولمحة محسوبة عن البرمجة غير المتزامنة (`async`/`Future`) تمهّد لوحدة لاحقة. الهدف أن تقرأ شيفرة `Flutter` الحقيقية وتكتبها بثقة لا أن تحفظ قواعد لغة مجردة.",
    summaryEn:
      "The entry to the Flutter course in the guided path: the mobile specialization comes after a first programming course (JavaScript/TypeScript or Python/Java), and no prior mobile experience is needed. Before the first widget we master Dart as a Flutter developer uses it daily: sound null safety and its operators, the decisive difference between final and const, collections (List, Map, Set) with spread and conditional collection elements, functions and closures, classes, mixins and extensions, then modern records and patterns, and a measured preview of async/Future that prepares a later unit. The goal is to read and write real Flutter code with confidence, not to memorize abstract language rules.",
    duration: "130 دقيقة",
    source: "https://dart.dev/language",
    prerequisitesAr: [
      "إتمام أول دورة برمجة في المسار الموجّه (`JavaScript`/`TypeScript` أو `Python`/`Java`)؛ دورة `Flutter` هي تخصص الجوال الذي يبني عليها.",
      "لا حاجة لأي خبرة جوال أو `Android`/`iOS` سابقة؛ كل ما يخص المنصات سيُشرح من الصفر داخل الدورة.",
      "قدرة على قراءة شيفرة بسيطة وتتبّع متغيراتها وحلقاتها؛ سننقل هذه المهارة إلى `Dart` لا نعيد تعليمها.",
    ],
    prerequisitesEn: [
      "A first programming course completed in the guided path (JavaScript/TypeScript or Python/Java); Flutter is the mobile specialization built on top of it.",
      "No prior mobile or Android/iOS experience needed; everything platform-specific is explained from zero inside the course.",
      "Ability to read simple code and trace its variables and loops; we transfer that skill to Dart rather than reteaching it.",
    ],
    objectivesAr: [
      "تطبيق السلامة من `null` بوعي: اختيار `?` و`?.` و`??` و`!` و`late` كلٌّ في موضعه، وتجنّب تحويل الأخطاء من وقت الترجمة إلى وقت التشغيل.",
      "التمييز بين `final` و`const` و`var` من حيث زمن التثبيت، واستغلال `const` في بناء ودجتات رخيصة إعادة البناء.",
      "معالجة المجموعات بعوامل الانتشار (`...`) والعناصر الشرطية وحلقات التجميع بدل الحلقات اليدوية المطوّلة.",
      "كتابة دوال وإغلاقات وأصناف وخلائط وإضافات بالصياغة التي تراها في شيفرة `Flutter` الاحترافية.",
      "استخدام السجلات والأنماط (`Records`/`Patterns`) لفكّ البيانات والتحقق من الحالات بشكل آمن ومقروء.",
    ],
    objectivesEn: [
      "Apply null safety deliberately: choose ?, ?., ??, ! and late each in its place, and avoid moving errors from compile time to runtime.",
      "Distinguish final, const and var by when the value is fixed, and exploit const to build widgets that are cheap to rebuild.",
      "Manipulate collections with spread (...), conditional elements and collection-for instead of long manual loops.",
      "Write functions, closures, classes, mixins and extensions in the style seen in professional Flutter code.",
      "Use records and patterns to destructure data and check cases safely and readably.",
    ],
    explanationAr: [
      "لغة `Dart` ليست لغة غريبة عليك إن جئت من `TypeScript` أو `Java`: أنواع صريحة اختيارية الاستنتاج، وأصناف، ودوال من الدرجة الأولى، ومكتبة قياسية غنية. لكن خاصيتين تجعلانها مناسبة لـ`Flutter` تحديدًا. الأولى **السلامة الصوتية من `null`** (`Sound Null Safety`): النوع `String` يعني قيمة موجودة حتمًا، و`String?` يعني «قد تكون غائبة»، والمترجم يرفض أي استخدام غير آمن قبل التشغيل. هذه ليست زخرفة؛ في تطبيق جوال تأتي البيانات من شبكة وقاعدة بيانات وإدخال مستخدم، وغياب القيمة حالة طبيعية يجب نمذجتها في النوع لا اكتشافها بانهيار عند مستخدم حقيقي. الثانية **التجميع المسبق والفوري معًا** (`AOT` و`JIT`): أثناء التطوير يعمل `JIT` فيمنحك إعادة التحميل الساخن (`Hot Reload`)، وعند النشر يترجم `AOT` إلى شيفرة آلة أصلية سريعة. لهذا صُممت اللغة بحيث تكون إعادة بناء شجرة الودجتات — وهي عملية تحدث عشرات المرات في الثانية — رخيصة ومتوقعة.",
      "قلب الانضباط اليومي هو ثلاث كلمات: `var` و`final` و`const`. ‏`var` متغير قابل لإعادة الإسناد يستنتج نوعه من القيمة الأولى. ‏`final` يُسند مرة واحدة وقت التشغيل: قيمته قد تأتي من حساب أو من شبكة، لكنه لا يتغير بعدها، وهو الاختيار الافتراضي الصحيح لأغلب المتغيرات والحقول لأن الثبات يجعل تتبّع الحالة ممكنًا. ‏`const` أعمق: قيمته معروفة **وقت الترجمة** وثابتة عميقًا (`Deep Immutability`)، فيدمجها المترجم نسخة واحدة مشتركة (`Canonicalization`)؛ ودجت `const` لا يُعاد بناؤه عند إعادة بناء أبيه لأن الإطار يعرف أنه مطابق حرفيًا. القاعدة العملية: ابدأ بـ`const` إن أمكن، ثم `final`، ولا تستخدم `var` إلا حين تحتاج إعادة إسناد فعلية. وانتبه لفخ شائع: ‏`final list = [1, 2]` يثبّت المرجع لا المحتوى؛ القائمة نفسها قابلة للتعديل، بينما `const [1, 2]` غير قابلة للتعديل إطلاقًا ويرمي تعديلها استثناءً وقت التشغيل.",
      "المجموعات في `Dart` ثلاث: `List` مرتبة بمؤشرات، و`Map` مفاتيح وقيم، و`Set` قيم فريدة. ما يميز كتابتها الحديثة **عوامل التجميع** (`Collection Operators`): الانتشار `...` يفرد مجموعة داخل أخرى، والانتشار الواعي بـ`null` ‏`...?` يتجاهل الغائب، والعنصر الشرطي `if (cond) item` وحلقة التجميع `for (final x in xs) f(x)` يبنيان القائمة تعبيريًا داخل القوسين أنفسهما. هذه الصياغة ليست تجميلًا؛ إنها حرفيًا طريقة بناء قوائم الودجتات في `Flutter`: أبناء `Column` قائمة، تُبنى شرطيًا وتكراريًا بالعوامل نفسها. أضف إليها دوال التحويل الوظيفية `map` و`where` و`fold` و`any`/`every`، وستقرأ أغلب شيفرة معالجة البيانات في التطبيقات الحقيقية. وتذكّر أن `map` و`where` كسولتان (`Lazy`): لا تُنفّذان حتى تُستهلك النتيجة، فحوّل بـ`toList()` حين تحتاج قائمة فعلية، ولا تستدعِهما لمجرد الآثار الجانبية.",
      "أما نمذجة البيانات والسلوك فأدواتها متدرجة: **الأصناف** (`Classes`) بحقول `final` ومنشئات مسماة (`Named Constructors`) ومعاملات مسماة مطلوبة (`required`) هي الأساس، وغالبًا ما تكون كائنات قيمية ثابتة (`Immutable Value Objects`) مع `copyWith` لإنتاج نسخ معدّلة. **الخلائط** (`Mixins`) تضيف سلوكًا مشتركًا دون وراثة متعددة: ‏`class Bird with Flyable` يكتسب الطيران دون أن يكون «نوعًا من» صنف طائر. **الإضافات** (`Extensions`) تضيف دوال لأنواع لا تملكها — `extension on String` يمنحك `'hello'.capitalized` — وهي سر كثير من واجهات `Flutter` المريحة. وفوق ذلك جاءت **السجلات** (`Records`) قيمًا مركبة خفيفة `(String, int)` أو `({String name, int age})` بمساواة بنيوية، و**الأنماط** (`Patterns`) لفكّها والتحقق منها في `switch` شامل يفرضه المترجم (`Exhaustiveness`)، خاصة مع الأصناف المختومة (`Sealed Classes`) لنمذجة حالات مثل «تحميل/نجاح/خطأ» دون فرع افتراضي يخفي الحالات المنسية. وأخيرًا لمحة غير المتزامن: ‏`Future<T>` وعد بقيمة قادمة، و`async`/`await` يكتبان انتظاره بصياغة متزامنة الشكل؛ سنتعمق فيهما في وحدة البيانات، لكنك ستراهما من أول نداء شبكة.",
    ],
    explanationEn: [
      "Dart is not alien if you come from TypeScript or Java: explicit types with inference, classes, first-class functions, and a rich standard library. But two properties suit it to Flutter specifically. The first is **sound null safety**: the type String means a value that certainly exists, String? means 'possibly absent', and the compiler rejects unsafe use before runtime. This is no decoration; in a mobile app data arrives from network, database and user input, and absence is a normal case to model in the type, not to discover via a crash on a real user. The second is **both AOT and JIT compilation**: during development JIT gives you hot reload, and at release AOT compiles to fast native machine code. The language is therefore designed so rebuilding the widget tree—an operation happening dozens of times per second—is cheap and predictable.",
      "The heart of daily discipline is three words: var, final and const. var is a reassignable variable whose type is inferred from its first value. final is assigned once at runtime: its value may come from a computation or the network, but never changes afterwards, and it is the correct default for most variables and fields because constancy makes state traceable. const goes deeper: its value is known at **compile time** and deeply immutable, so the compiler merges it into one shared canonical instance; a const widget is not rebuilt when its parent rebuilds because the framework knows it is literally identical. The practical rule: start with const if possible, then final, and use var only when you truly need reassignment. Watch a common trap: final list = [1, 2] fixes the reference, not the contents; the list itself stays mutable, while const [1, 2] is wholly unmodifiable and mutating it throws at runtime.",
      "Dart has three collections: List ordered by index, Map of keys to values, and Set of unique values. What marks their modern writing is **collection operators**: spread ... unfolds one collection into another, null-aware spread ...? skips an absent one, and the conditional element if (cond) item plus collection-for for (final x in xs) f(x) build the list declaratively inside the brackets themselves. This is not cosmetics; it is literally how widget lists are built in Flutter: a Column's children are a list, built conditionally and repeatedly with the same operators. Add the functional transforms map, where, fold and any/every, and you can read most data-processing code in real apps. Remember map and where are lazy: they do not run until the result is consumed, so call toList() when you need an actual list, and never invoke them merely for side effects.",
      "For modeling data and behavior the tools are graduated: **classes** with final fields, named constructors and required named parameters are the foundation, usually as immutable value objects with copyWith producing modified copies. **Mixins** add shared behavior without multiple inheritance: class Bird with Flyable gains flight without being a 'kind of' flying class. **Extensions** add methods to types you do not own—extension on String gives you 'hello'.capitalized—and they are the secret behind many comfortable Flutter APIs. Above that came **records**, lightweight composite values (String, int) or ({String name, int age}) with structural equality, and **patterns** to destructure and check them in a compiler-enforced exhaustive switch, especially with sealed classes modeling states like loading/success/error without a default branch hiding forgotten cases. Finally, the async preview: Future<T> is a promise of a coming value, and async/await write waiting for it in synchronous-looking syntax; we go deep in the data unit, but you will meet them from the first network call.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Flutter؟",
            "en": "From zero, no background 1: what is Flutter?"
          },
          "paragraphs": {
            "ar": [
              "أداة Google لبناء تطبيقات هاتف وويب وسطح مكتب من كود واحد بلغة Dart.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Flutter خطوة بخطوة",
            "en": "From zero 2: set up Flutter tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Flutter SDK من flutter.dev وشغّل flutter doctor لمعرفة النواقص، ثم flutter create my_app وflutter run. ثبّت VS Code مع إضافة Flutter.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Flutter",
            "en": "From zero 3: your first practical success in Flutter"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص الشاشة في lib/main.dart إلى Hello, World! واحفظ وشاهد التحديث السريع.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: أساسيات البرمجة ثم Dart (متغيرات وأنواع وشروط وحلقات ودوال) ثم ويدجت Flutter والتخطيط ثم الحالة والبيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل قواعد Dart المتقدمة، هذا أصغر برنامج يعمل: يطبع جملة، ثم يخزّن عددًا ويطبعه. إذا فهمت هذين السطرين داخل main، فبقية الدرس تفاصيل تُبنى عليهما خطوة خطوة."],
          en: ["Before advanced Dart rules, here is the smallest working program: it prints a sentence, then stores a number and prints it. Once these lines inside main make sense, the rest of the lesson builds on them step by step."],
        },
        code: {
          language: "dart",
          snippet: "void main() {\n  print(\"مرحبًا بك في سند\");\n  var lessons = 3;\n  print(\"أكملت $lessons دروس\");\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `void main() {` يعرّف دالة main وهي نقطة بداية كل برنامج Dart، وكلمة void تعني أنها لا ترجع قيمة. (2) `print(\"مرحبًا بك في سند\");` يطبع الجملة في وحدة التحكم. (3) `var lessons = 3;` يخزّن الرقم 3 في متغير اسمه lessons، وكلمة var تعني أن Dart يستنتج النوع وحده. (4) `print(\"أكملت $lessons دروس\");` يطبع جملة فيها قيمة المتغير، وعلامة $ قبل اسم المتغير تعني: ضع قيمته هنا. (5) `}` يغلق الدالة.",
            en: "Line by line: (1) `void main() {` defines main, the starting point of every Dart program; void means it returns nothing. (2) `print(\"...\");` prints the sentence to the console. (3) `var lessons = 3;` stores 3 in a variable; var lets Dart infer the type. (4) `print(\"... $lessons ...\");` prints a sentence containing the value; $ before a variable name means 'insert its value here'. (5) `}` closes the function.",
          },
          expectedOutput: "مرحبًا بك في سند\nأكملت 3 دروس",
        },
      },
      {
        title: {
          ar: "السلامة من `null` عمليًا: العوامل الأربعة ومتى يكون كلٌّ منها صادقًا",
          en: "Null safety in practice: the four operators and when each is honest",
        },
        paragraphs: {
          ar: [
            "حين يعلن نوعٌ قابليته للغياب، تمنحك اللغة أربع طرق للتعامل، ولكلٍّ معنى مختلف يجب أن يطابق نيتك. الوصول الآمن `?.` يقول «إن غابت القيمة فالنتيجة غائبة أيضًا» ويصلح للسلاسل الاختيارية. عامل البديل `??` يقول «إن غابت فاستخدم هذه القيمة الاحتياطية» ويصلح للقيم الافتراضية المعروضة. عامل التأكيد `!` يقول «أنا أضمن وجودها والمترجم لا يعرف» وهو وعد منك يتحول إلى انهيار وقت تشغيل إن كذبت، فلا يصح إلا حيث برهنتَ الوجود بفحص سابق لا يستطيع المترجم تتبّعه. أما `late` فيؤجل الإسناد مع وعد بالإسناد قبل أول قراءة، ويصلح لحقول تُهيأ في `initState` مثل متحكمات النصوص، لكنه إن قُرئ قبل الإسناد رمى `LateInitializationError`.",
            "المهارة الحقيقية ليست معرفة العوامل بل **تقليل الغياب نفسه**: اجعل الحقول غير قابلة للغياب افتراضيًا، وحوّل البيانات القادمة من الخارج عند الحدود (فكّ `JSON` مثلًا) إلى أنواع صارمة مرة واحدة، فتختفي علامات الاستفهام من بقية الشيفرة. وانتبه للترقية النوعية (`Type Promotion`): بعد فحص `if (x != null)` يعامل المترجم المتغير المحلي بوصفه موجودًا داخل الفرع، لكنه لا يرقّي الحقول العامة لأن قيمتها قد تتغير بين الفحص والاستخدام؛ الحل نسخ الحقل إلى متغير محلي `final local = field;` ثم فحصه. هذه التفاصيل هي الفرق بين شيفرة مليئة بـ`!` تنهار في الإنتاج وشيفرة يبرهن المترجم سلامتها.",
          ],
          en: [
            "When a type declares possible absence, the language gives four ways to cope, each with a different meaning that must match your intent. Safe access ?. says 'if the value is absent the result is absent too' and suits optional chains. The fallback operator ?? says 'if absent use this backup value' and suits displayed defaults. The assertion operator ! says 'I guarantee it exists and the compiler cannot know'—a promise from you that becomes a runtime crash if you lied, valid only where you proved existence by a check the compiler cannot trace. And late defers assignment with a promise to assign before first read, suiting fields initialized in initState such as text controllers, but read before assignment it throws LateInitializationError.",
            "The real skill is not knowing the operators but **reducing absence itself**: make fields non-nullable by default, and convert incoming external data (decoding JSON, say) into strict types once at the boundary, so question marks vanish from the rest of the code. Note type promotion: after if (x != null) the compiler treats a local variable as present inside the branch, but it does not promote public fields because their value could change between check and use; the fix is copying the field to a local final local = field; then checking it. These details separate code littered with ! that crashes in production from code whose safety the compiler proves.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// أمان العدم: كل معامل يعبّر عن قصد مختلف.
class Learner {
  const Learner({required this.name, this.nickname, this.score});
  final String name;
  final String? nickname; // اختياري فعلًا
  final int? score; // لم يُصحَّح بعد
}

String displayName(Learner learner) =>
    learner.nickname ?? learner.name; // بديل للعرض

String gradeLabel(Learner learner) {
  final score = learner.score; // انسخ الحقل إلى محلي
  if (score == null) return 'not graded';
  return score >= 50 ? 'passed ($score)' : 'retry ($score)';
}

void main() {
  const a = Learner(name: 'Mona', score: 87);
  const b = Learner(name: 'Omar', nickname: 'Abu Layl');
  for (final learner in [a, b]) {
    print('\${displayName(learner)}: \${gradeLabel(learner)}');
    print('  nickname length: \${learner.nickname?.length}');
  }
}`,
          explanation: {
            ar: "كل عامل يصرّح بنيته: `??` لقيمة عرض احتياطية، وفحص صريح بعد نسخ الحقل لمتغير محلي للترقية النوعية، و`?.` لطول قد يغيب، دون أي `!`.",
            en: "Each operator declares its intent: ?? for a display fallback, an explicit check after copying the field to a local for type promotion, and ?. for a possibly absent length, with no ! anywhere.",
          },
          expectedOutput: `Mona: passed (87)
  nickname length: null
Abu Layl: not graded
  nickname length: 8`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `!` دَينٌ يُدفع انهيارًا",
            en: "Warning: ! is a debt paid in crashes",
          },
          body: {
            ar: "كل `!` في شيفرتك نقطة انهيار محتملة أخفيتها عن المترجم. قبل كتابته اسأل: هل أستطيع إعادة النمذجة بحيث يستحيل الغياب؟ أو فحصًا صريحًا مع مسار بديل محترم؟ اترك `!` للحالات المبرهنة فعلًا، وعلّق سبب البرهان بجانبه.",
            en: "Every ! in your code is a potential crash point you hid from the compiler. Before writing it ask: can I remodel so absence is impossible? Or check explicitly with a respectable fallback path? Reserve ! for genuinely proven cases, and comment the proof beside it.",
          },
        },
      },
      {
        title: {
          ar: "المجموعات والدوال: بناء القوائم تعبيريًا كما ستبني الودجتات",
          en: "Collections and functions: building lists declaratively, as you will build widgets",
        },
        paragraphs: {
          ar: [
            "تخيّل شاشة تعرض دروسًا: بعضها مقفل، وبعضها مميز بنجمة، وزر «تابع» يظهر فقط إن وُجد تقدم. في `Flutter` هذه الشاشة قائمة ودجتات داخل `Column` أو `ListView`، وبناؤها يستخدم عوامل التجميع نفسها التي تبني بها قائمة أسماء هنا: انتشار لقائمة جاهزة، وعنصر شرطي لما قد يظهر، وحلقة تجميع لتحويل كل عنصر. من يتقن هذه الصياغة في `Dart` الخالصة يقرأ شجرة الودجتات بوصفها تعبيرًا واحدًا متداخلًا لا سلسلة أوامر. والدوال في `Dart` قيم من الدرجة الأولى: تمرَّر وتُخزّن وتُعاد، والإغلاق (`Closure`) دالة تلتقط متغيرات من محيطها وتحتفظ بها، وهو ما يجعل `onPressed: () => save(id)` يعمل: الدالة المجهولة «تتذكر» قيمة `id` لحظة إنشائها.",
            "انتبه لثلاثة فروق دقيقة. أولًا، الدالة السهمية `=> expr` اختصار لدالة تعيد تعبيرًا واحدًا، لا مكان فيها لعبارات متعددة. ثانيًا، المعاملات المسماة بين قوسين معقوفين `{required this.name, this.age = 0}` هي الأسلوب السائد في واجهات `Flutter` لأنها توثّق نفسها عند النداء وتسمح بترتيب حر، بينما المعاملات الموضعية الاختيارية بين `[ ]` تناسب القيم القليلة الواضحة الترتيب. ثالثًا، مساواة المجموعات مرجعية: ‏`[1, 2] == [1, 2]` قيمتها `false` لأن القائمتين كائنان مختلفان؛ للمقارنة البنيوية قارن العناصر أو استخدم مكتبة `collection`. هذه النقطة ستعود بقوة عند مقارنة الحالة في الودجتات، فاحفظها من الآن.",
          ],
          en: [
            "Imagine a screen listing lessons: some locked, some starred, and a Continue button shown only if progress exists. In Flutter that screen is a list of widgets inside a Column or ListView, and building it uses the same collection operators that build a list of names here: spread for a ready list, a conditional element for what may appear, and collection-for to transform each item. Whoever masters this syntax in pure Dart reads the widget tree as one nested expression, not a sequence of commands. Functions in Dart are first-class values: passed, stored and returned, and a closure is a function capturing variables from its surroundings and keeping them, which is what makes onPressed: () => save(id) work: the anonymous function 'remembers' the value of id at creation time.",
            "Note three fine distinctions. First, the arrow function => expr is shorthand for a function returning one expression; there is no room for multiple statements. Second, named parameters in braces {required this.name, this.age = 0} are the dominant style in Flutter APIs because they self-document at the call site and allow free ordering, while optional positional parameters in [ ] suit few values with obvious order. Third, collection equality is by reference: [1, 2] == [1, 2] is false because the two lists are different objects; for structural comparison compare elements or use the collection package. This point returns forcefully when comparing state in widgets, so memorize it now.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// معاملات المجموعات والإغلاقات: عدّة قوائم العناصر.
void main() {
  final lessons = ['Dart', 'Widgets', 'Layout'];
  final completed = {'Dart'};
  final hasProgress = completed.isNotEmpty;

  final rows = <String>[
    if (hasProgress) 'Continue where you left off',
    for (final (index, title) in lessons.indexed)
      '\${index + 1}. $title\${completed.contains(title) ? ' (done)' : ''}',
    ...['---', 'Total: \${lessons.length} lessons'],
  ];
  rows.forEach(print);

  // مصنع إغلاقات: كل عدّاد يتذكر عدّه.
  int Function() makeCounter() {
    var count = 0;
    return () => ++count;
  }

  final taps = makeCounter();
  print('taps: \${taps()}, \${taps()}, \${taps()}');
  print('list equality is by reference: \${[1, 2] == [1, 2]}');
}`,
          explanation: {
            ar: "عنصر شرطي وحلقة تجميع مع فكّ مؤشرات `indexed` وانتشار، ثم مصنع إغلاقات يحتفظ كل عدّاد فيه بحالته الخاصة.",
            en: "A conditional element, collection-for with indexed destructuring, and spread, then a closure factory where each counter keeps its own state.",
          },
          expectedOutput: `Continue where you left off
1. Dart (done)
2. Widgets
3. Layout
---
Total: 3 lessons
taps: 1, 2, 3
list equality is by reference: false`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فضّل التعبير على الأمر",
            en: "Tip: prefer expressions over statements",
          },
          body: {
            ar: "حين تبني قائمة أو قيمة، اسأل إن كان تعبير واحد بعوامل التجميع والشرط الثلاثي يغني عن حلقة ومتغير وسيط و`add` متكرر. الشيفرة التعبيرية أقصر، وأسهل مراجعة، وهي لهجة `Flutter` الأصلية في بناء الواجهات.",
            en: "When building a list or value, ask whether one expression with collection operators and the ternary replaces a loop, a temporary variable and repeated add calls. Declarative code is shorter, easier to review, and is Flutter's native dialect for building UI.",
          },
        },
      },
      {
        title: {
          ar: "الأصناف والخلائط والإضافات والسجلات: اختيار الأداة بحسب شكل المشكلة",
          en: "Classes, mixins, extensions and records: choosing the tool by problem shape",
        },
        paragraphs: {
          ar: [
            "أربع أدوات تتشابه ظاهريًا وتختلف جوهريًا. الصنف يملك هوية وحالة ودورة حياة: مستخدم، درس، طلب. الخليط (`Mixin`) سلوك قابل لإعادة الاستخدام بلا هوية: القدرة على التسجيل في السجل، أو التحقق من الصلاحية، تُركّب على أصناف لا يجمعها أب مشترك. الإضافة (`Extension`) راحة صياغية على نوع موجود: تحويل `Duration` إلى نص عربي، أو فحص فراغ سلسلة، دون ادعاء وراثة. والسجل (`Record`) قيمة مركبة مؤقتة بلا سلوك: إرجاع قيمتين من دالة دون اختراع صنف لمرة واحدة، مع مساواة بنيوية تجعل `(1, 'a') == (1, 'a')` صحيحة. الخطأ الشائع استخدام صنف كامل لكل ثلاثية عابرة، أو سجل لبيانات لها قواعد عمل وهوية ستعيش طويلًا؛ اسأل عن العمر والهوية والسلوك قبل الاختيار.",
            "وتتوج الأنماط (`Patterns`) هذه الأدوات: فكّ سجل أو قائمة أو خريطة في إسناد واحد، و`switch` تعبيري شامل على صنف مختوم (`Sealed Class`) يجبرك المترجم فيه على معالجة كل حالة، فإذا أضفت حالة جديدة غدًا أشارت الأخطاء إلى كل موضع يحتاج تحديثًا بدل أن تنسى موضعًا صامتًا. هذه هي الطريقة الحديثة لنمذجة حالات الشاشة — تحميل، محتوى، خطأ — وستستخدمها حرفيًا عند جلب البيانات في الوحدات اللاحقة. الجدول التالي يلخص قرار الاختيار، والمثال يريك الأدوات الأربع متعاونة في شيفرة واحدة قصيرة.",
          ],
          en: [
            "Four tools look alike and differ essentially. A class owns identity, state and lifecycle: a user, a lesson, an order. A mixin is reusable behavior without identity: logging ability, or permission checking, composed onto classes sharing no common parent. An extension is syntactic convenience on an existing type: rendering a Duration as Arabic text, or checking string emptiness, without claiming inheritance. A record is a temporary composite value without behavior: returning two values from a function without inventing a one-off class, with structural equality making (1, 'a') == (1, 'a') true. The common error is a full class for every passing triple, or a record for data with business rules and long-lived identity; ask about lifespan, identity and behavior before choosing.",
            "Patterns crown these tools: destructuring a record, list or map in one assignment, and an exhaustive switch expression over a sealed class where the compiler forces handling every case, so adding a new case tomorrow points errors at every site needing update instead of silently forgetting one. This is the modern way to model screen states—loading, content, error—and you will use it literally when fetching data in later units. The table summarizes the choice, and the example shows the four tools cooperating in one short piece of code.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// صنف وخلطة وامتداد وسجل ومبدّل مختوم.
mixin Loggable {
  void log(String message) => print('[log] $message');
}

extension on String {
  String get capitalized =>
      isEmpty ? this : '\${this[0].toUpperCase()}\${substring(1)}';
}

sealed class LoadState {
  const LoadState();
}

class Loading extends LoadState {}

class Loaded extends LoadState {
  const Loaded(this.count);
  final int count;
}

class Failed extends LoadState {
  const Failed(this.reason);
  final String reason;
}

class LessonService with Loggable {
  (String title, int minutes) summary() => ('dart basics', 60);

  String describe(LoadState state) => switch (state) {
        Loading() => 'loading...',
        Loaded(:final count) => 'loaded $count lessons',
        Failed(:final reason) => 'failed: $reason',
      };
}

void main() {
  final service = LessonService();
  final (title, minutes) = service.summary();
  service.log('\${title.capitalized} takes $minutes minutes');
  print(service.describe(const Loaded(7)));
  print(service.describe(const Failed('offline')));
  print('records compare structurally: \${(1, 'a') == (1, 'a')}');
}`,
          explanation: {
            ar: "خليط يضيف التسجيل، وإضافة تجمّل السلسلة، وسجل يعيد قيمتين، وصنف مختوم مع `switch` شامل يفكّ الحقول بالأنماط.",
            en: "A mixin adds logging, an extension prettifies the string, a record returns two values, and a sealed class with exhaustive switch destructures fields via patterns.",
          },
          expectedOutput: `[log] Dart basics takes 60 minutes
loaded 7 lessons
failed: offline
records compare structurally: true`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة نمذجة لأي شكل؟",
            en: "Decision table: which modeling tool for which shape?",
          },
          headers: {
            ar: ["الشكل", "الأداة", "المكسب", "الثمن أو الحد"],
            en: ["Shape", "Tool", "Gain", "Price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "كيان بهوية وحالة ودورة حياة",
                "`Class` بحقول `final`",
                "قواعد عمل و`copyWith` ووضوح",
                "شيفرة أكثر لكل نوع جديد",
              ],
              cellsEn: [
                "Entity with identity, state, lifecycle",
                "Class with final fields",
                "Business rules, copyWith, clarity",
                "More code per new type",
              ],
            },
            {
              cellsAr: [
                "سلوك مشترك بين أصناف لا أب لها",
                "`Mixin`",
                "إعادة استخدام دون وراثة متعددة",
                "يخفي مصدر الدالة أحيانًا",
              ],
              cellsEn: [
                "Behavior shared by unrelated classes",
                "Mixin",
                "Reuse without multiple inheritance",
                "Can hide where a method comes from",
              ],
            },
            {
              cellsAr: [
                "راحة صياغية على نوع لا تملكه",
                "`Extension`",
                "واجهة مقروءة دون وراثة",
                "لا حالة ولا تجاوز افتراضي",
              ],
              cellsEn: [
                "Syntactic comfort on a foreign type",
                "Extension",
                "Readable API without inheritance",
                "No state, no virtual override",
              ],
            },
            {
              cellsAr: [
                "قيمتان أو ثلاث عابرة بلا سلوك",
                "`Record`",
                "خفيف وبمساواة بنيوية",
                "لا قواعد عمل ولا توثيق ذاتي كافٍ",
              ],
              cellsEn: [
                "Two or three passing values, no behavior",
                "Record",
                "Lightweight, structural equality",
                "No business rules, weaker self-documentation",
              ],
            },
            {
              cellsAr: [
                "حالات مغلقة معروفة سلفًا",
                "`Sealed class` + `switch`",
                "شمول يفرضه المترجم",
                "إضافة حالة تلمس كل المواضع",
              ],
              cellsEn: [
                "Closed set of known cases",
                "Sealed class + switch",
                "Compiler-enforced exhaustiveness",
                "Adding a case touches every site",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `async`/`Future` الآن لمحة فقط",
            en: "Note: async/Future is only a preview for now",
          },
          body: {
            ar: "‏`Future<T>` وعد بقيمة ستكتمل لاحقًا، و`await` يوقف الدالة غير المتزامنة دون تجميد الواجهة. يكفي الآن أن تقرأ الصياغة؛ معالجة الأخطاء والإلغاء والتدفقات (`Streams`) لها وحدة البيانات كاملة، فلا تبنِ عليها قرارات معمارية بعد.",
            en: "Future<T> is a promise of a value completing later, and await pauses the async function without freezing the UI. Reading the syntax suffices for now; error handling, cancellation and streams get the full data unit, so do not base architectural decisions on them yet.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "`final` لا يعني ثابت المحتوى",
          en: "final does not mean constant contents",
        },
        body: {
          ar: "‏`final items = []` يثبّت المرجع ويترك القائمة قابلة للإضافة والحذف، فيتغير المحتوى من تحت من يظنه ثابتًا. إن أردت ثباتًا حقيقيًا استخدم `const` أو `List.unmodifiable`، ووثّق من يملك تعديل القائمة.",
          en: "final items = [] fixes the reference and leaves the list open to add/remove, so contents change under whoever assumed constancy. For real immutability use const or List.unmodifiable, and document who owns mutating the list.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "بيانات خارجية بلا تحقق عند الحدود",
          en: "Unchecked external data at the boundary",
        },
        body: {
          ar: "تحويل `JSON` القادم من الشبكة بـ`as String` و`!` في كل موضع ينقل انهيارًا من خادم متغير إلى تطبيق المستخدم. تحقق مرة واحدة عند فكّ الترميز: أنواع، وغياب، وقيم افتراضية آمنة، ثم اعمل داخل التطبيق بأنواع صارمة لا تحتاج تأكيدات.",
          en: "Casting incoming JSON with as String and ! everywhere moves a crash from a changing server into the user's app. Validate once at decoding: types, absence, safe defaults, then work inside the app with strict types needing no assertions.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "`map` الكسولة التي لم تُنفّذ أبدًا",
          en: "The lazy map that never ran",
        },
        body: {
          ar: "‏`items.map((e) => save(e));` وحده لا يحفظ شيئًا لأن `map` كسولة ولا مستهلك للنتيجة. للآثار الجانبية استخدم حلقة `for` صريحة، وللتحويل استهلك النتيجة بـ`toList()` أو مرّرها لمن يستهلكها.",
          en: "items.map((e) => save(e)); alone saves nothing because map is lazy and nothing consumes the result. For side effects use an explicit for loop; for transformation consume the result with toList() or pass it to a consumer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ملخص تقدم آمن من `null`",
          en: "Exercise 1: a null-safe progress summary",
        },
        prompt: {
          ar: "اكتب دالة تستقبل اسم متعلم ودرجة اختيارية وعدد دروس مكتملة اختياريًا، وتعيد سطر ملخص مقروءًا دون أي عامل تأكيد `!`، مع قيمة افتراضية محترمة لكل غياب.",
          en: "Write a function taking a learner name, an optional score and an optional completed-lessons count, returning a readable summary line with no assertion operator ! and a respectable default for each absence.",
        },
        requirements: {
          ar: [
            "لا تستخدم `!` إطلاقًا؛ استخدم `??` وفحصًا صريحًا مع ترقية نوعية.",
            "الدرجة الغائبة تعرض «لم يُقيَّم بعد» لا صفرًا مضللًا.",
            "جرّب ثلاث حالات: كاملة، وبلا درجة، وبلا أي بيانات اختيارية.",
          ],
          en: [
            "Use no ! at all; use ?? and an explicit check with type promotion.",
            "An absent score shows 'not yet validated', not a misleading zero.",
            "Try three cases: complete, without score, and without any optional data.",
          ],
        },
        hint: {
          ar: "انسخ الحقل الاختياري إلى متغير محلي `final` قبل فحصه حتى يعمل الترقية النوعية داخل الفرع.",
          en: "Copy the optional value to a local final before checking it so type promotion works inside the branch.",
        },
        solution: {
          language: "dart",
          code: `String summarize(String name, {int? score, int? done}) {
  final scoreText = score == null ? 'لم يُصحَّح بعد' : 'score $score';
  final doneText = '\${done ?? 0} lessons done';
  return '$name - $scoreText - $doneText';
}

void main() {
  print(summarize('Mona', score: 87, done: 12));
  print(summarize('Omar', done: 3));
  print(summarize('Layla'));
}`,
          explanation: {
            ar: "كل غياب له معنى معروض صادق: الدرجة الغائبة ليست صفرًا، والدروس الغائبة صفر معقول، وبلا أي تأكيد قسري.",
            en: "Each absence gets an honest displayed meaning: a missing score is not zero, missing lessons plausibly are zero, and no forced assertion anywhere.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حالة شاشة بصنف مختوم و`switch` شامل",
          en: "Exercise 2: screen state with a sealed class and exhaustive switch",
        },
        prompt: {
          ar: "نمذج حالات شاشة قائمة دروس (تحميل، محتوى بعدد، فراغ، خطأ بسبب) بصنف مختوم، واكتب دالة تعيد نص العرض لكل حالة بـ`switch` تعبيري دون فرع افتراضي.",
          en: "Model the states of a lesson-list screen (loading, content with a count, empty, error with a reason) as a sealed class, and write a function returning display text per state with a switch expression and no default branch.",
        },
        requirements: {
          ar: [
            "أربع حالات على الأقل، والمحتوى والخطأ يحملان بيانات.",
            "لا فرع `default`؛ الشمول يجب أن يفرضه المترجم.",
            "أضف حالة خامسة مؤقتًا ولاحظ أين يشير المترجم، ثم احذفها.",
          ],
          en: [
            "At least four cases, with content and error carrying data.",
            "No default branch; exhaustiveness must be compiler-enforced.",
            "Temporarily add a fifth case, observe where the compiler points, then remove it.",
          ],
        },
        hint: {
          ar: "اجعل الأصناف الفرعية في الملف نفسه حتى يعرف المترجم أن المجموعة مغلقة، وفكّ الحقول بنمط `Loaded(:final count)`.",
          en: "Keep subclasses in the same file so the compiler knows the set is closed, and destructure fields with the Loaded(:final count) pattern.",
        },
        solution: {
          language: "dart",
          code: `sealed class LessonsState {
  const LessonsState();
}

class Loading extends LessonsState {}

class Content extends LessonsState {
  const Content(this.count);
  final int count;
}

class Empty extends LessonsState {}

class Failure extends LessonsState {
  const Failure(this.reason);
  final String reason;
}

String render(LessonsState state) => switch (state) {
      Loading() => 'Loading lessons...',
      Content(:final count) => 'Showing $count lessons',
      Empty() => 'No lessons yet',
      Failure(:final reason) => 'Something went wrong: $reason',
    };

void main() {
  for (final state in [
    Loading(),
    const Content(7),
    Empty(),
    const Failure('offline'),
  ]) {
    print(render(state));
  }
}`,
          explanation: {
            ar: "الشمول المفروض يعني أن أي حالة جديدة مستقبلًا ستكسر الترجمة في كل موضع عرض حتى تُعالج، بدل أن تسقط صامتة في فرع افتراضي.",
            en: "Enforced exhaustiveness means any future case breaks compilation at every render site until handled, instead of silently falling into a default branch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السلامة من `null` نمذجة للغياب في النوع: قلّله عند الحدود، واختر العامل الذي يطابق نيتك، وتجنّب `!`.",
      "‏`const` ثم `final` ثم `var`: الثبات الافتراضي يجعل الحالة قابلة للتتبع والودجتات رخيصة إعادة البناء.",
      "عوامل التجميع والانتشار والشرط تبني القوائم تعبيريًا، وهي حرفيًا طريقة بناء قوائم الودجتات.",
      "الصنف للهوية، والخليط للسلوك المشترك، والإضافة للراحة الصياغية، والسجل للقيم العابرة.",
      "الأصناف المختومة مع `switch` الشامل تنمذج حالات الشاشة بحيث يفرض المترجم معالجة كل حالة.",
    ],
    takeawaysEn: [
      "Null safety models absence in the type: reduce it at boundaries, pick the operator matching your intent, and avoid !.",
      "const, then final, then var: default constancy makes state traceable and widgets cheap to rebuild.",
      "Collection, spread and conditional operators build lists declaratively—literally how widget lists are built.",
      "Class for identity, mixin for shared behavior, extension for syntactic comfort, record for passing values.",
      "Sealed classes with exhaustive switch model screen states so the compiler forces handling every case.",
    ],
    glossary: [
      {
        term: "Sound Null Safety",
        definition: {
          ar: "سلامة صوتية من `null`: الأنواع تعلن قابلية الغياب والمترجم يبرهن غياب أخطاء `null` قبل التشغيل.",
          en: "Sound null safety: types declare possible absence and the compiler proves freedom from null errors before runtime.",
        },
      },
      {
        term: "Type Promotion",
        definition: {
          ar: "ترقية نوعية: بعد فحص غياب ناجح يعامل المترجم المتغير المحلي بوصفه موجودًا داخل الفرع.",
          en: "Type promotion: after a successful absence check the compiler treats a local variable as present inside the branch.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "إغلاق: دالة تلتقط متغيرات محيطها وتحتفظ بها بعد انتهاء الدالة المنشئة.",
          en: "Closure: a function capturing variables from its surroundings and keeping them after the creating function returns.",
        },
      },
      {
        term: "Mixin",
        definition: {
          ar: "خليط: وحدة سلوك تُركّب على أصناف متعددة دون وراثة متعددة أو هوية خاصة.",
          en: "Mixin: a behavior unit composed onto multiple classes without multiple inheritance or its own identity.",
        },
      },
      {
        term: "Sealed Class",
        definition: {
          ar: "صنف مختوم: مجموعة فرعية مغلقة معروفة للمترجم تتيح `switch` شاملًا مفروضًا.",
          en: "Sealed class: a closed set of subclasses known to the compiler, enabling enforced exhaustive switch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-dart-essentials-demo.dart
// Dart نقية: أمان العدم والمجموعات والسجلات والحالات المختومة.

sealed class FetchState {
  const FetchState();
}

class Fetching extends FetchState {}

class Fetched extends FetchState {
  const Fetched(this.titles);
  final List<String> titles;
}

class FetchFailed extends FetchState {
  const FetchFailed(this.reason);
  final String reason;
}

(String, int) courseStats(List<String> titles, int? learners) =>
    ('\${titles.length} lessons', learners ?? 0);

String describe(FetchState state) => switch (state) {
      Fetching() => 'state: loading',
      Fetched(:final titles) => 'state: \${titles.join(', ')}',
      FetchFailed(:final reason) => 'state: error ($reason)',
    };

extension on String {
  String get shout => '\${toUpperCase()}!';
}

void main() {
  const titles = ['Dart', 'Widgets', 'Layout', 'Theming'];
  final done = {'Dart', 'Widgets'};

  final rows = <String>[
    for (final (i, title) in titles.indexed)
      '\${i + 1}. $title\${done.contains(title) ? ' [done]' : ''}',
    if (done.isNotEmpty) 'progress: \${done.length}/\${titles.length}',
  ];
  rows.forEach(print);

  final (label, learners) = courseStats(titles, null);
  print('stats: $label, $learners learners (fallback applied)');
  print(describe(const Fetched(['Dart', 'Widgets'])));
  print(describe(const FetchFailed('offline')));
  print('extension says: \${'ready'.shout}');
  print('const list is canonical: \${identical(const [1], const [1])}');
}`,
    quiz: [
      {
        questionAr:
          "شاشة تعرض اسمًا مستعارًا اختياريًا وانهارت عند مستخدم بلا اسم مستعار بسبب `learner.nickname!.length`. ما الإصلاح الأصح؟",
        questionEn:
          "A screen shows an optional nickname and crashed for a user without one because of learner.nickname!.length. What is the soundest fix?",
        optionsAr: [
          "استبدال `!` بـ`?.` مع قيمة احتياطية للعرض مثل `learner.nickname?.length ?? 0` أو إخفاء العنصر شرطيًا",
          "تغليف السطر في `try/catch` وإخفاء الشاشة كلها عند الخطأ",
          "جعل `nickname` غير قابل للغياب مع سلسلة فارغة افتراضية في كل مكان دون تفكير في المعنى",
          "إضافة `late` إلى الحقل حتى يتأجل الانهيار",
        ],
        optionsEn: [
          "Replace ! with ?. plus a display fallback such as learner.nickname?.length ?? 0, or hide the element conditionally",
          "Wrap the line in try/catch and hide the whole screen on error",
          "Make nickname non-nullable with an empty-string default everywhere without considering meaning",
          "Add late to the field so the crash is deferred",
        ],
        answer: 0,
        explanationAr:
          "الغياب هنا حالة مشروعة يجب أن يعكسها العرض، لا استثناء يُبتلع ولا تأجيل للانهيار. عاملا `?.` و`??` يصرّحان بهذا المعنى ويبرهنه المترجم.",
        explanationEn:
          "Absence here is a legitimate case the UI must reflect, not an exception to swallow or a crash to defer. ?. and ?? declare that meaning and the compiler proves it.",
      },
      {
        questionAr:
          "زميل كتب `final items = <String>[];` ثم أضاف عناصر من أماكن متعددة مدعيًا أن القائمة «ثابتة لأنها `final`». ما التقييم الدقيق؟",
        questionEn:
          "A colleague wrote final items = <String>[]; then added elements from several places claiming the list is 'constant because it is final'. What is the precise assessment?",
        optionsAr: [
          "صحيح؛ `final` يجعل القائمة ومحتواها غير قابلين للتعديل",
          "خطأ في الترجمة؛ لا يجوز الإضافة إلى قائمة `final`",
          "‏`final` يثبّت المرجع فقط والمحتوى قابل للتعديل؛ الثبات الحقيقي يحتاج `const` أو `List.unmodifiable`",
          "القائمة ثابتة فقط داخل الدالة التي عُرّفت فيها",
        ],
        optionsEn: [
          "Correct; final makes the list and its contents unmodifiable",
          "Compile error; adding to a final list is forbidden",
          "final fixes only the reference while contents stay mutable; real immutability needs const or List.unmodifiable",
          "The list is constant only inside the function where it was defined",
        ],
        answer: 2,
        explanationAr:
          "هذا هو الفخ الأشهر: ثبات المرجع لا يعني ثبات المحتوى. من يحتاج قائمة لا تتغير يستخدم `const` أو نسخة غير قابلة للتعديل ويوثّق مالك التعديل.",
        explanationEn:
          "This is the classic trap: a fixed reference does not mean fixed contents. Whoever needs an unchanging list uses const or an unmodifiable copy and documents the mutation owner.",
      },
      {
        questionAr:
          "دالة يجب أن تعيد عنوان درس ومدته معًا لمرة واحدة داخل الشاشة نفسها، بلا قواعد عمل. أي أداة أنسب؟",
        questionEn:
          "A function must return a lesson title and its duration together, once, inside the same screen, with no business rules. Which tool fits best?",
        optionsAr: [
          "صنف كامل بمنشئ و`copyWith` ومساواة يدوية",
          "سجل (`Record`) مثل `(String, int)` بمساواة بنيوية وفكّ بالأنماط",
          "خريطة `Map<String, dynamic>` بمفاتيح نصية",
          "متغيران عامان يُسند إليهما قبل النداء",
        ],
        optionsEn: [
          "A full class with constructor, copyWith and manual equality",
          "A record such as (String, int) with structural equality and pattern destructuring",
          "A Map<String, dynamic> with string keys",
          "Two global variables assigned before the call",
        ],
        answer: 1,
        explanationAr:
          "القيم العابرة بلا هوية ولا سلوك هي مجال السجلات: خفيفة، آمنة النوع، وتُفكّ بالأنماط. الصنف الكامل مبالغة، والخريطة الديناميكية تفقد سلامة الأنواع.",
        explanationEn:
          "Passing values without identity or behavior are record territory: lightweight, type-safe, destructured by patterns. A full class is overkill, and a dynamic map loses type safety.",
      },
      {
        questionAr:
          "عندك حالات شاشة: تحميل ومحتوى وخطأ، وستضيف حالة «فراغ» قريبًا. لماذا يفضَّل صنف مختوم مع `switch` شامل على سلسلة `if` مع فرع أخير عام؟",
        questionEn:
          "You have screen states loading, content and error, and will soon add an empty state. Why prefer a sealed class with exhaustive switch over an if-chain with a generic final branch?",
        optionsAr: [
          "لأنه أسرع تنفيذًا بفارق كبير دائمًا",
          "لأن `if` ممنوعة في `Dart` الحديثة",
          "لأن الفرع العام يعالج الحالة الجديدة تلقائيًا بشكل صحيح",
          "لأن المترجم سيشير إلى كل موضع عرض لم يعالج «فراغ» عند إضافتها، بدل سقوطها صامتة في الفرع العام",
        ],
        optionsEn: [
          "Because it is always dramatically faster at runtime",
          "Because if is forbidden in modern Dart",
          "Because the generic branch automatically handles the new case correctly",
          "Because the compiler will point at every render site not handling empty when it is added, instead of it silently falling into the generic branch",
        ],
        answer: 3,
        explanationAr:
          "قيمة الشمول المفروض تظهر عند التغيير: الحالة الجديدة تكسر الترجمة في كل موضع يحتاج قرارًا، فلا تُنسى شاشة. الفرع العام يخفي النسيان بسلوك خاطئ صامت.",
        explanationEn:
          "Enforced exhaustiveness pays off at change time: the new case breaks compilation at every site needing a decision, so no screen is forgotten. A generic branch hides the omission behind silently wrong behavior.",
      },
    ],
  },
  {
    slug: "flutter-widget-tree-state",
    titleAr:
      "شجرة الودجتات والحالة: `Stateless` و`Stateful` ودورة حياة `State` ونموذج إعادة البناء",
    titleEn:
      "The widget tree and state: Stateless vs Stateful, the State lifecycle, and the rebuild model",
    summaryAr:
      "قلب `Flutter` النابض: كل شيء ودجت (`Widget`)، والواجهة وصف ثابت (`Immutable Description`) تُبنى منه ثلاث شجرات متوازية — الودجتات والعناصر (`Elements`) وكائنات الرسم (`RenderObjects`). نفهم الفرق الجوهري بين `StatelessWidget` و`StatefulWidget` ولماذا يعيش `State` في كائن منفصل أطول عمرًا من الودجت نفسه، ونمشي في دورة الحياة كاملة من `initState` إلى `dispose` مرورًا بـ`didChangeDependencies` و`didUpdateWidget`، ونضبط استخدام `setState` وحدوده، ونفك لغز المفاتيح (`Keys`) ومتى تحتاجها فعلًا، ونقرأ `BuildContext` بوصفه موقعًا في الشجرة لا مقبضًا سحريًا. من يفهم هذا الدرس يتوقف عن محاربة الإطار ويبدأ التفكير بلغته.",
    summaryEn:
      "The beating heart of Flutter: everything is a widget, and the UI is an immutable description from which three parallel trees are built—widgets, elements and render objects. We grasp the essential difference between StatelessWidget and StatefulWidget and why State lives in a separate, longer-lived object than the widget itself, walk the full lifecycle from initState to dispose through didChangeDependencies and didUpdateWidget, discipline the use and limits of setState, unravel keys and when you truly need them, and read BuildContext as a position in the tree rather than a magic handle. Whoever understands this lesson stops fighting the framework and starts thinking in its language.",
    duration: "125 دقيقة",
    source: "https://docs.flutter.dev/resources/architectural-overview",
    prerequisitesAr: [
      "إتمام درس أساسيات `Dart` السابق في هذه الوحدة؛ ستقرأ أصنافًا وخلائط ودوالًا في كل مثال.",
      "المسار الموجّه: هذه الوحدة تخصص جوال بعد أول دورة برمجة، ولا خبرة واجهات سابقة مطلوبة.",
      "تثبيت `Flutter` وتشغيل مشروع افتراضي واحد على الأقل حتى ترى إعادة التحميل الساخن بعينك.",
    ],
    prerequisitesEn: [
      "The previous Dart essentials lesson in this unit completed; you will read classes, mixins and functions in every example.",
      "Guided path: this unit is the mobile specialization after a first programming course, with no prior UI experience required.",
      "Flutter installed and one default project run at least once, so you have seen hot reload with your own eyes.",
    ],
    objectivesAr: [
      "شرح الشجرات الثلاث وأدوارها: وصف ثابت، وعناصر حية تحمل الحالة، وكائنات رسم تحسب الحجم وترسم.",
      "الاختيار الصحيح بين `StatelessWidget` و`StatefulWidget` ورفع الحالة (`Lifting State Up`) إلى المالك الصحيح.",
      "تتبّع دورة حياة `State` كاملة ووضع التهيئة والتنظيف والاستجابة للتغيرات في مواضعها الصحيحة.",
      "استخدام `setState` بانضباط: تغيير الحالة داخلها، وعدم ندائها أثناء البناء أو بعد التخلص.",
      "تشخيص مشكلات الهوية بالمفاتيح (`Keys`) واستخدام `BuildContext` بأمان عبر الفجوات غير المتزامنة.",
    ],
    objectivesEn: [
      "Explain the three trees and their roles: immutable description, living elements holding state, and render objects sizing and painting.",
      "Choose correctly between StatelessWidget and StatefulWidget and lift state up to its rightful owner.",
      "Trace the full State lifecycle and place initialization, cleanup and change reactions in their correct hooks.",
      "Use setState with discipline: mutate state inside it, never call it during build or after disposal.",
      "Diagnose identity problems with keys and use BuildContext safely across async gaps.",
    ],
    explanationAr: [
      "الجملة الأشهر في `Flutter` — «كل شيء ودجت» — تحتاج تدقيقًا: الودجت ليس عنصر واجهة حيًا بل **وصف ثابت** (`Immutable Configuration`) لما يجب أن يظهر: نص بهذا المحتوى واللون، صف بهذين الابنين. الودجتات رخيصة الإنشاء وتُرمى وتُعاد كتابتها باستمرار؛ كل إعادة بناء تنتج ودجتات جديدة كليًا. فمن يحتفظ بالاستمرارية؟ **شجرة العناصر** (`Element Tree`): كل عنصر هو تجسيد حي لودجت في موقع محدد، يحتفظ بكائن `State` إن وُجد، ويقرر عند وصول ودجت جديد هل يحدّث نفسه أم يُستبدل. وتحت ذلك **شجرة كائنات الرسم** (`RenderObject Tree`) التي تحسب الأحجام والمواضع وترسم البكسلات فعليًا وتختبر اللمس. هذا الفصل الثلاثي هو سر أداء `Flutter` وسر إعادة التحميل الساخن: تعيد كتابة الوصف، فيقارن الإطار ويحدّث الحد الأدنى من الشجرة الحية.",
      "الفرق بين `StatelessWidget` و`StatefulWidget` ليس «ثابت مقابل متحرك» بل **أين تعيش البيانات المتغيرة**. عديم الحالة يعرض ما يُمرَّر إليه فقط: نفس المدخلات، نفس المخرجات، كدالة نقية. ذو الحالة يملك كائن `State` منفصلًا يعيش عبر إعادة البناءات ما دام العنصر في موضعه ونوعه ومفتاحه، بينما يُستبدل الودجت نفسه بنسخ جديدة تحمل إعدادات محدثة يصل إليها `State` عبر `widget`. لهذا تنقسم الشيفرة صنفين: الودجت إعدادات ثابتة بحقول `final`، و`State` منطق وحالة متغيرة. القاعدة الذهبية: اجعل الودجت عديم الحالة ما أمكن، وارفع الحالة إلى أقرب سلف مشترك يحتاجها أبناؤه (`Lifting State Up`)، ولا تضع حالة في كل ورقة لمجرد أنها تتغير؛ فكل حالة مملوكة في غير موضعها تصبح تنسيقًا مؤلمًا لاحقًا حين تحتاج شاشتان القيمة نفسها.",
      "دورة حياة `State` عقد يجب حفظه: ‏`createState` ينشئ الكائن، ثم `initState` مرة واحدة للتهيئة التي لا تعتمد على السياق الموروث (إنشاء متحكمات، اشتراكات)، ثم `didChangeDependencies` حين تتغير قيم موروثة تعتمد عليها (وهي تُنادى أيضًا بعد `initState` مباشرة)، ثم `build` مرارًا ويجب أن يكون **نقيًا وسريعًا** بلا آثار جانبية ولا نداءات شبكة ولا إنشاء متحكمات. عند تحديث الأب للإعدادات يُنادى `didUpdateWidget` بمقارنة القديم بالجديد — موضع إعادة الاشتراك إن تغير معرّف مثلًا. وأخيرًا `dispose` مرة واحدة لتحرير كل ما أنشأته: متحكمات، ومؤقتات، واشتراكات، ومستمعين؛ نسيانه تسريب ذاكرة صامت يتراكم مع التنقل. وبين ذلك `setState` تعني حرفيًا: «غيّرتُ الحالة، أعد بناءي في الإطار التالي»؛ التغيير نفسه يجب أن يحدث داخلها توثيقًا وإن كان الإطار يلاحظ النداء فقط، ونداؤها أثناء `build` أو بعد `dispose` خطأ يصرخ به الإطار في التطوير.",
      "أخيرًا أداتان يساء فهمهما. **المفاتيح** (`Keys`) هوية اختيارية تساعد العنصر على مطابقة ودجت جديد بقديم حين يتغير الترتيب: في قائمة عناصر ذوات حالة تُحذف وتُعاد مرتبة، بلا مفتاح ستلتصق الحالة بالموضع لا بالعنصر، فيظهر عدّاد أو حقل نصي بقيمة جاره. ‏`ValueKey(id)` للهوية المستقرة من البيانات، و`UniqueKey` لإجبار إعادة إنشاء كاملة، و`GlobalKey` للوصول إلى `State` من خارج الشجرة — قوي ومكلف ولا يُستخدم إلا لضرورة كالتحقق من نموذج. و**`BuildContext`** ليس كائن تطبيق عامًا بل هو العنصر نفسه متنكرًا: موقع الودجت في الشجرة، ومنه تصعد للبحث عن أقرب سلف (`Theme.of(context)` و`Navigator.of(context)`). نتيجتان عمليتان: سياق من فوق الودجت المطلوب لا يجده، واستخدام السياق بعد فجوة `await` خطير لأن الودجت قد غادر الشجرة؛ افحص `mounted` قبل استخدامه. من يستوعب الشجرات والمفاتيح والسياق يفهم تسعين بالمئة من أخطاء `Flutter` الشائعة قبل حدوثها.",
    ],
    explanationEn: [
      "Flutter's most famous sentence—'everything is a widget'—needs precision: a widget is not a living UI element but an **immutable description** of what should appear: text with this content and color, a row with these two children. Widgets are cheap to create and constantly thrown away and rewritten; every rebuild produces entirely new widgets. Who keeps continuity? The **element tree**: each element is the living instantiation of a widget at a specific position, holding the State object if any, and deciding when a new widget arrives whether to update itself or be replaced. Beneath that, the **render object tree** computes sizes and positions, actually paints pixels and hit-tests touches. This three-way split is the secret of Flutter's performance and of hot reload: you rewrite the description, and the framework diffs and updates the minimum of the living tree.",
      "The difference between StatelessWidget and StatefulWidget is not 'static versus moving' but **where changing data lives**. The stateless one displays only what is passed to it: same inputs, same output, like a pure function. The stateful one owns a separate State object living across rebuilds as long as the element keeps its position, type and key, while the widget itself is replaced by new instances carrying updated configuration that State reaches via widget. Hence code splits into two classes: the widget as immutable configuration with final fields, and State as logic plus mutable state. The golden rule: make widgets stateless whenever possible, lift state to the nearest common ancestor whose children need it, and do not park state in every leaf merely because it changes; every misplaced state becomes painful coordination later when two screens need the same value.",
      "The State lifecycle is a contract to memorize: createState creates the object, then initState once for initialization not depending on inherited context (creating controllers, subscriptions), then didChangeDependencies when inherited values you depend on change (also called right after initState), then build repeatedly, which must be **pure and fast** with no side effects, network calls or controller creation. When the parent updates configuration, didUpdateWidget is called comparing old and new—the place to resubscribe if an id changed, say. Finally dispose once to release everything you created: controllers, timers, subscriptions, listeners; forgetting it is a silent memory leak accumulating with navigation. In between, setState means literally: 'I changed state, rebuild me next frame'; the mutation itself should happen inside it as documentation even though the framework only notices the call, and calling it during build or after dispose is an error the framework shouts about in development.",
      "Finally, two misunderstood tools. **Keys** are optional identity helping an element match a new widget to an old one when order changes: in a list of stateful items being deleted and reordered, without a key state sticks to position rather than item, so a counter or text field shows its neighbor's value. ValueKey(id) for stable identity from data, UniqueKey to force full recreation, and GlobalKey to reach State from outside the tree—powerful, costly, and only for necessities like form validation. And **BuildContext** is not a global app object but the element itself in disguise: the widget's position in the tree, from which you climb to find the nearest ancestor (Theme.of(context), Navigator.of(context)). Two practical consequences: a context above the sought widget cannot find it, and using context after an await gap is dangerous because the widget may have left the tree; check mounted before using it. Whoever internalizes trees, keys and context understands ninety percent of common Flutter errors before they happen.",
    ],
    sections: [
      {
        title: {
          ar: "عديم الحالة مقابل ذي الحالة: أين تعيش البيانات المتغيرة؟",
          en: "Stateless vs Stateful: where does changing data live?",
        },
        paragraphs: {
          ar: [
            "انظر إلى بطاقة درس فيها زر إكمال: العنوان والمدة بيانات تأتي من الأب وتعرض كما هي، أما «مكتمل أم لا» فيتغير باللمس. التصميم الناضج لا يجعل البطاقة كلها ذا حالة تلقائيًا؛ يسأل أولًا: من غير البطاقة يحتاج معرفة الإكمال؟ إن كان شريط تقدم في الأب يعرض النسبة، فالحالة ملك الأب، والبطاقة عديمة الحالة تستقبل القيمة ودالة رد نداء (`Callback`) تبلغ بها اللمسة، فيعيد الأب البناء فتتحدث البطاقة والشريط معًا من مصدر واحد للحقيقة. إن لم يحتاجها أحد غيرها — توسع تفاصيل محلي مثلًا — فحالة محلية داخلها أبسط وأصح. هذا القرار، مالك الحالة، هو أهم قرار معماري يومي في `Flutter`، وكل حلول إدارة الحالة اللاحقة مجرد أدوات لتنظيمه على نطاق أكبر.",
            "لاحظ في المثال فصل المسؤوليات: الودجت إعدادات ثابتة، و`State` يحتفظ بالقيمة ويغيّرها داخل `setState`، و`build` يقرأ فقط. ولاحظ أن `build` قد يُنادى مرات كثيرة لا تتوقعها — عند دوران الشاشة، أو فتح لوحة المفاتيح، أو إعادة بناء سلف — فأي عمل مكلف أو ذي أثر جانبي داخله سيتكرر بلا رحمة. اجعل `build` ترجمة رخيصة من الحالة إلى وصف، وانقل الحساب المكلف إلى ما قبلها أو خزّنه مؤقتًا.",
          ],
          en: [
            "Consider a lesson card with a completion button: title and duration come from the parent and display as-is, while 'completed or not' changes on tap. The mature design does not automatically make the whole card stateful; it first asks: who besides the card needs to know completion? If a parent progress bar shows the percentage, the state belongs to the parent, and the card is stateless receiving the value plus a callback reporting the tap, so the parent rebuilds and card and bar update together from one source of truth. If nobody else needs it—a local details expansion, say—local state inside it is simpler and righter. This decision, the state owner, is the most important daily architectural decision in Flutter, and every later state-management solution is merely tooling to organize it at larger scale.",
            "Notice the separation in the example: the widget is immutable configuration, State holds the value and mutates it inside setState, and build only reads. Notice too that build may be called many times you do not expect—on rotation, keyboard opening, or an ancestor rebuilding—so any expensive or side-effecting work inside it repeats mercilessly. Make build a cheap translation from state to description, and move heavy computation before it or cache it.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

// بطاقة بلا حالة: الأب يملك الإتمام والبطاقة تبلّغ النقرات.
class LessonCard extends StatelessWidget {
  const LessonCard({
    super.key,
    required this.title,
    required this.done,
    required this.onToggle,
  });

  final String title;
  final bool done;
  final VoidCallback onToggle;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(done ? Icons.check_circle : Icons.circle_outlined),
      title: Text(title),
      trailing: IconButton(
        icon: const Icon(Icons.swap_horiz),
        onPressed: onToggle,
      ),
    );
  }
}

// أب ذو حالة: مصدر الحقيقة الوحيد للتقدم.
class LessonList extends StatefulWidget {
  const LessonList({super.key});

  @override
  State<LessonList> createState() => _LessonListState();
}

class _LessonListState extends State<LessonList> {
  final _done = <String>{'Dart'};

  void _toggle(String title) {
    setState(() {
      _done.contains(title) ? _done.remove(title) : _done.add(title);
    });
  }

  @override
  Widget build(BuildContext context) {
    const titles = ['Dart', 'Widgets', 'Layout'];
    return Column(
      children: [
        LinearProgressIndicator(value: _done.length / titles.length),
        for (final title in titles)
          LessonCard(
            title: title,
            done: _done.contains(title),
            onToggle: () => _toggle(title),
          ),
      ],
    );
  }
}`,
          explanation: {
            ar: "الأب يملك مجموعة المكتمل ويعيد البناء عند اللمس، والبطاقة عديمة الحالة تعرض وتبلّغ فقط؛ مصدر حقيقة واحد يحدّث الشريط والبطاقات معًا.",
            en: "The parent owns the completed set and rebuilds on tap, while the stateless card only displays and reports; one source of truth updates bar and cards together.",
          },
          expectedOutput: `Initial: progress bar at 1/3, Dart checked.
Tap swap on Widgets -> setState rebuilds parent.
Result: progress bar at 2/3, Dart and Widgets checked.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل «من يحتاج هذه القيمة؟» قبل `StatefulWidget`",
            en: "Tip: ask 'who needs this value?' before StatefulWidget",
          },
          body: {
            ar: "إن احتاجها أخ أو سلف، ارفعها إليه ومرّر قيمة ورد نداء. إن احتاجها الودجت وحده، حالة محلية. هذا السؤال الواحد يمنع أغلب فوضى إدارة الحالة قبل أن تبدأ.",
            en: "If a sibling or ancestor needs it, lift it there and pass value plus callback. If only the widget needs it, local state. This one question prevents most state-management chaos before it starts.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة `State`: عقد التهيئة والتنظيف والاستجابة",
          en: "The State lifecycle: the contract of initialization, cleanup and reaction",
        },
        paragraphs: {
          ar: [
            "كل خطاف في دورة الحياة له وظيفة واحدة لا يصح نقلها لغيره. ‏`initState` للتهيئة مرة واحدة: إنشاء `TextEditingController`، بدء اشتراك، قراءة معاملات الودجت الأولى عبر `widget`. لكنه لا يصلح لما يعتمد على قيم موروثة مثل `Theme.of(context)` لأن الاعتماد لم يُسجّل بعد؛ ذلك موضعه `didChangeDependencies` الذي يُنادى بعد `initState` وعند كل تغير في ما تعتمد عليه، فاحذر أن تضع فيه عملًا لا يحتمل التكرار دون حارس. ‏`didUpdateWidget` يقارن الإعدادات القديمة بالجديدة: إن تغير معرّف الدرس المعروض، أعد جلب بياناته هنا لا في `build`. و`dispose` مرآة `initState`: كل متحكم ومؤقت واشتراك ومستمع أنشأته يُحرَّر هنا، وبعده لا `setState` ولا استخدام سياق.",
            "الفخ الأشهر عمليًا: نداء `setState` بعد عملية غير متزامنة اكتملت وقد غادر المستخدم الشاشة، فيرمي الإطار خطأ «`setState() called after dispose()`». الحل فحص `mounted` بعد كل `await` قبل لمس الحالة أو السياق، وهو فحص رخيص يجب أن يصبح عادة عضلية. وفخ ثانٍ: إنشاء المتحكمات داخل `build` فيُنشأ متحكم جديد كل إعادة بناء ويضيع موضع المؤشر وتتسرب القديمة؛ المتحكمات تُنشأ في `initState` وتُحرَّر في `dispose` دائمًا. المثال التالي يطبع ترتيب الخطافات لتثبيته في ذهنك قبل أن تحتاجه في تصحيح خطأ حقيقي.",
          ],
          en: [
            "Each lifecycle hook has one job that must not move elsewhere. initState is for once-only initialization: creating a TextEditingController, starting a subscription, reading the widget's first parameters via widget. But it does not suit what depends on inherited values like Theme.of(context) because the dependency is not yet registered; that belongs in didChangeDependencies, called after initState and on every change in what you depend on, so beware placing non-repeatable work there without a guard. didUpdateWidget compares old and new configuration: if the displayed lesson id changed, refetch its data here, not in build. And dispose mirrors initState: every controller, timer, subscription and listener you created is released here, after which no setState and no context use.",
            "The most common practical trap: calling setState after an async operation completes when the user has left the screen, so the framework throws 'setState() called after dispose()'. The fix is checking mounted after every await before touching state or context, a cheap check that must become muscle memory. A second trap: creating controllers inside build, so a new controller is born each rebuild, cursor position is lost and old ones leak; controllers are created in initState and released in dispose, always. The example prints hook order to fix it in your mind before you need it debugging a real error.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class CounterPage extends StatefulWidget {
  const CounterPage({super.key, required this.lessonId});
  final String lessonId;

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  late final TextEditingController _note;
  var _count = 0;

  @override
  void initState() {
    super.initState();
    _note = TextEditingController(); // مرة هنا
    debugPrint('initState for \${widget.lessonId}');
  }

  @override
  void didUpdateWidget(CounterPage oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.lessonId != widget.lessonId) {
      debugPrint('lesson changed: reset local state');
      _count = 0;
    }
  }

  Future<void> _save() async {
    await Future<void>.delayed(const Duration(milliseconds: 300));
    if (!mounted) return; // المستخدم قد غادر أثناء الانتظار
    setState(() => _count++);
  }

  @override
  void dispose() {
    _note.dispose(); // مرآة initState
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          TextField(controller: _note),
          Text('saved $_count times'),
          ElevatedButton(onPressed: _save, child: const Text('Save')),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "متحكم يُنشأ في `initState` ويُحرَّر في `dispose`، واستجابة لتغير المعرّف في `didUpdateWidget`، وحارس `mounted` بعد `await` قبل `setState`.",
            en: "A controller created in initState and released in dispose, reaction to id change in didUpdateWidget, and a mounted guard after await before setState.",
          },
          expectedOutput: `On open: debugPrint 'initState for <lessonId>'.
On parent passing a new lessonId: 'lesson changed' and count resets.
Save after leaving the screen: no setState-after-dispose error.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `build` ليست مكان العمل",
            en: "Warning: build is not a place for work",
          },
          body: {
            ar: "لا شبكة ولا إنشاء متحكمات ولا `setState` داخل `build`؛ تُنادى مرات لا تتحكم فيها ويجب أن تكون ترجمة نقية سريعة من الحالة إلى وصف. العمل في الخطافات والأحداث، والعرض في `build`.",
            en: "No network, no controller creation, no setState inside build; it is called at times you do not control and must be a pure, fast translation from state to description. Work in hooks and events, display in build.",
          },
        },
      },
      {
        title: {
          ar: "المفاتيح والسياق: الهوية والموقع في الشجرة",
          en: "Keys and context: identity and position in the tree",
        },
        paragraphs: {
          ar: [
            "حين يعيد الأب البناء بقائمة أبناء جديدة، يطابق الإطار كل ودجت جديد بعنصر قديم بمعيارين: النوع والمفتاح. بلا مفتاح، المطابقة بالموضع: العنصر الأول يأخذ إعدادات الودجت الأول الجديد محتفظًا بحالته. هذا صحيح ومطلوب غالبًا، لكنه كارثة حين تُحذف عناصر ذوات حالة من الوسط أو يُعاد ترتيبها: حالة العنصر المحذوف تلتصق بجاره، فيرث حقل نصي نصَّ غيره أو عدّاد قيمة غيره. ‏`ValueKey` بهوية مستقرة من البيانات (معرّف الدرس لا مؤشره) يجعل الحالة تتبع العنصر أينما ذهب. القاعدة: قوائم ذوات حالة قابلة للحذف أو إعادة الترتيب تحتاج مفاتيح قيمية؛ القوائم الثابتة أو عديمة الحالة لا تحتاج شيئًا، وإضافة مفاتيح عشوائية بـ`UniqueKey` في كل بناء تدمر الحالة كل مرة وهي خطأ شائع متنكر في زي حل.",
            "أما `BuildContext` فهو العنصر نفسه: من موقعك تصعد الشجرة باحثًا عن أقرب سلف من نوع ما. ‏`Theme.of(context)` و`MediaQuery.of(context)` و`Navigator.of(context)` كلها صعود. نتيجتان تحكمان أخطاء يومية: سياق ودجت فوق `MaterialApp` لا يجد سمة ولا ملّاحًا لأنهما أسفله لا فوقه — والحل ودجت وسيط أو `Builder` يمنح سياقًا من الموقع الصحيح؛ واستخدام السياق بعد `await` قد يشير إلى عنصر غادر الشجرة — والحل فحص `mounted` أو التقاط ما تحتاجه قبل الفجوة. الجدول يلخص قرار المفتاح، والمثال يريك قائمة مهام بمفاتيح صحيحة وسياقًا آمنًا.",
          ],
          en: [
            "When a parent rebuilds with a new list of children, the framework matches each new widget to an old element by two criteria: type and key. Without a key, matching is by position: the first element takes the first new widget's configuration keeping its state. This is usually correct and desired, but disastrous when stateful items are deleted from the middle or reordered: the deleted item's state sticks to its neighbor, so a text field inherits another's text or a counter another's value. ValueKey with stable identity from data (the lesson id, not its index) makes state follow the item wherever it goes. The rule: stateful lists open to deletion or reordering need value keys; static or stateless lists need nothing, and sprinkling UniqueKey on every build destroys state each time—a common error disguised as a fix.",
            "BuildContext, meanwhile, is the element itself: from your position you climb the tree seeking the nearest ancestor of some type. Theme.of(context), MediaQuery.of(context) and Navigator.of(context) are all climbs. Two consequences govern daily errors: the context of a widget above MaterialApp finds no theme or navigator because they are below it, not above—the fix is an intermediate widget or a Builder granting context from the right position; and using context after await may point at an element that left the tree—the fix is checking mounted or capturing what you need before the gap. The table summarizes the key decision, and the example shows a task list with correct keys and safe context.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class TaskTile extends StatefulWidget {
  const TaskTile({super.key, required this.taskId, required this.title});
  final String taskId;
  final String title;

  @override
  State<TaskTile> createState() => _TaskTileState();
}

class _TaskTileState extends State<TaskTile> {
  var _expanded = false; // حالة محلية يجب أن تتبع المهمة

  @override
  Widget build(BuildContext context) {
    return ListTile(
      title: Text(widget.title),
      subtitle: _expanded ? Text('details of \${widget.taskId}') : null,
      trailing: IconButton(
        icon: Icon(_expanded ? Icons.expand_less : Icons.expand_more),
        onPressed: () => setState(() => _expanded = !_expanded),
      ),
    );
  }
}

class TaskList extends StatelessWidget {
  const TaskList({super.key, required this.tasks});
  final List<({String id, String title})> tasks;

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        for (final task in tasks)
          // ValueKey بمعرّف ثابت: حالة التوسع تتبع المهمة
          // حتى عند حذف عناصر فوقها أو إعادة ترتيبها.
          TaskTile(
            key: ValueKey(task.id),
            taskId: task.id,
            title: task.title,
          ),
      ],
    );
  }
}`,
          explanation: {
            ar: "حالة التوسع محلية لكنها يجب أن تتبع المهمة لا موضعها؛ `ValueKey` بالمعرّف المستقر يحقق ذلك عند الحذف وإعادة الترتيب.",
            en: "Expansion state is local but must follow the task, not its position; ValueKey by stable id achieves that under deletion and reordering.",
          },
          expectedOutput: `Expand task B, delete task A above it.
With ValueKey(id): B stays expanded.
Without keys: state sticks to position and C looks expanded.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي مفتاح لأي موقف؟",
            en: "Decision table: which key for which situation?",
          },
          headers: {
            ar: ["الموقف", "المفتاح", "لماذا", "تحذير"],
            en: ["Situation", "Key", "Why", "Warning"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة ثابتة أو عديمة الحالة",
                "لا مفتاح",
                "المطابقة بالموضع صحيحة ورخيصة",
                "مفاتيح زائدة ضجيج بلا فائدة",
              ],
              cellsEn: [
                "Static or stateless list",
                "No key",
                "Positional matching is correct and cheap",
                "Extra keys are useless noise",
              ],
            },
            {
              cellsAr: [
                "عناصر ذوات حالة تُحذف أو تُرتّب",
                "`ValueKey(id)`",
                "الحالة تتبع الهوية لا الموضع",
                "لا تستخدم المؤشر هويةً",
              ],
              cellsEn: [
                "Stateful items deleted or reordered",
                "ValueKey(id)",
                "State follows identity, not position",
                "Never use the index as identity",
              ],
            },
            {
              cellsAr: [
                "إجبار إعادة إنشاء حالة من الصفر",
                "`UniqueKey` عند التغيير المقصود",
                "عنصر جديد وحالة جديدة",
                "في كل بناء يدمر الحالة دائمًا",
              ],
              cellsEn: [
                "Force recreating state from scratch",
                "UniqueKey on intended change",
                "New element, new state",
                "On every build it always destroys state",
              ],
            },
            {
              cellsAr: [
                "الوصول إلى `State` من خارج الشجرة",
                "`GlobalKey`",
                "تحقق نموذج أو نداء دالة حالة",
                "مكلف؛ آخر الحلول لا أولها",
              ],
              cellsEn: [
                "Reaching State from outside the tree",
                "GlobalKey",
                "Form validation or calling a state method",
                "Costly; last resort, not first",
              ],
            },
            {
              cellsAr: [
                "نفس النوع بمواضع مختلفة ثابتة",
                "لا مفتاح غالبًا",
                "الموضع نفسه هو الهوية المقصودة",
                "المفتاح يغير دلالة المطابقة",
              ],
              cellsEn: [
                "Same type at fixed different positions",
                "Usually no key",
                "Position itself is the intended identity",
                "A key changes matching semantics",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان السياق: لا تستخدم `context` بعد `await` بلا فحص",
            en: "Context safety: never use context after await unchecked",
          },
          body: {
            ar: "بعد أي `await` قد يكون الودجت غادر الشجرة؛ استخدام سياقه للتنقل أو إظهار رسالة قد يرمي خطأ أو يتصرف على شاشة ميتة. افحص `if (!mounted) return;` قبل لمس `context` أو `setState`، أو التقط `Navigator` قبل الفجوة.",
            en: "After any await the widget may have left the tree; using its context to navigate or show a message can throw or act on a dead screen. Check if (!mounted) return; before touching context or setState, or capture the Navigator before the gap.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حالة في كل ورقة وتنسيق مستحيل",
          en: "State in every leaf, impossible coordination",
        },
        body: {
          ar: "حين تملك كل بطاقة حالة إكمالها، لا يستطيع شريط التقدم ولا شاشة الملخص معرفة الحقيقة. ارفع الحالة إلى المالك المشترك ومرّر قيمًا وردود نداء؛ الحالة الموزعة بلا مالك دين معماري.",
          en: "When each card owns its completion state, neither the progress bar nor a summary screen can know the truth. Lift state to the shared owner and pass values and callbacks; ownerless distributed state is architectural debt.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "متحكمات تُنشأ في `build` وتتسرب",
          en: "Controllers created in build and leaked",
        },
        body: {
          ar: "متحكم جديد كل إعادة بناء يعني مؤشرًا يقفز ونصًا يضيع وذاكرة تتسرب. الإنشاء في `initState` والتحرير في `dispose` عقد لا استثناء له، وينطبق على المؤقتات والاشتراكات والمستمعين.",
          en: "A new controller each rebuild means a jumping cursor, lost text and leaking memory. Creation in initState and release in dispose is a contract without exception, applying to timers, subscriptions and listeners too.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "`UniqueKey` في كل بناء يمحو الحالة",
          en: "UniqueKey on every build erases state",
        },
        body: {
          ar: "مفتاح فريد جديد كل إعادة بناء يعني عنصرًا جديدًا وحالة جديدة كل مرة، فيختفي إدخال المستخدم عند أول تحديث. استخدمه فقط لحظة قصد إعادة الإنشاء، وفضّل `ValueKey` بالهوية المستقرة للقوائم.",
          en: "A fresh unique key each rebuild means a new element and new state every time, so user input vanishes at the first update. Use it only at the moment recreation is intended, and prefer ValueKey with stable identity for lists.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّاد بحدود وحالة محلية صحيحة",
          en: "Exercise 1: a bounded counter with correct local state",
        },
        prompt: {
          ar: "ابنِ ودجت عدّادًا ذا حالة بزري زيادة ونقصان وحدّين أدنى وأعلى يمرَّران من الأب، مع تعطيل الزر عند بلوغ الحد، ودون أي حالة خارج الودجت.",
          en: "Build a stateful counter widget with increment and decrement buttons and minimum/maximum bounds passed from the parent, disabling a button at its bound, with no state outside the widget.",
        },
        requirements: {
          ar: [
            "الحدود إعدادات `final` في الودجت والقيمة الحالية في `State`.",
            "التغيير داخل `setState` فقط، والزر المعطّل `onPressed: null`.",
            "إن تغيرت الحدود من الأب وبقيت القيمة خارجها، عالجها في `didUpdateWidget`.",
          ],
          en: [
            "Bounds are final configuration on the widget; current value lives in State.",
            "Mutation only inside setState, and a disabled button uses onPressed: null.",
            "If bounds change from the parent leaving the value outside, handle it in didUpdateWidget.",
          ],
        },
        hint: {
          ar: "قارن في `didUpdateWidget` بين الحدود القديمة والجديدة وقيّد القيمة بـ`clamp` عند الحاجة.",
          en: "Compare old and new bounds in didUpdateWidget and clamp the value when needed.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class BoundedCounter extends StatefulWidget {
  const BoundedCounter({super.key, required this.min, required this.max});
  final int min;
  final int max;

  @override
  State<BoundedCounter> createState() => _BoundedCounterState();
}

class _BoundedCounterState extends State<BoundedCounter> {
  late int _value;

  @override
  void initState() {
    super.initState();
    _value = widget.min;
  }

  @override
  void didUpdateWidget(BoundedCounter oldWidget) {
    super.didUpdateWidget(oldWidget);
    _value = _value.clamp(widget.min, widget.max);
  }

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        IconButton(
          icon: const Icon(Icons.remove),
          onPressed: _value > widget.min
              ? () => setState(() => _value--)
              : null,
        ),
        Text('$_value'),
        IconButton(
          icon: const Icon(Icons.add),
          onPressed: _value < widget.max
              ? () => setState(() => _value++)
              : null,
        ),
      ],
    );
  }
}`,
          explanation: {
            ar: "الإعدادات ثابتة في الودجت، والقيمة في `State`، والتعطيل بصياغة `null` الأصلية، وتقييد القيمة عند تغير الحدود من الأب.",
            en: "Configuration is immutable on the widget, value lives in State, disabling uses the native null idiom, and the value is clamped when parent bounds change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح قائمة تلتصق حالتها بالموضع",
          en: "Exercise 2: fix a list whose state sticks to position",
        },
        prompt: {
          ar: "عندك قائمة مهام قابلة للحذف، وكل عنصر فيه مربع اختيار ذو حالة محلية؛ بعد حذف عنصر يظهر اختيارُه على جاره. شخّص السبب وأصلحه، واشرح لماذا لا يصلح المؤشر هويةً.",
          en: "You have a deletable task list where each item has a locally stateful checkbox; after deleting an item its check appears on the neighbor. Diagnose the cause, fix it, and explain why the index fails as identity.",
        },
        requirements: {
          ar: [
            "الإصلاح بمفتاح قيمي من معرّف مستقر لا من المؤشر.",
            "اشرح المطابقة بالموضع مقابل المطابقة بالهوية في تعليق.",
            "تحقق يدويًا: علّم العنصر الثاني، احذف الأول، وتأكد أن العلامة بقيت على صاحبها.",
          ],
          en: [
            "Fix with a value key from a stable id, not the index.",
            "Explain positional versus identity matching in a comment.",
            "Verify manually: check the second item, delete the first, confirm the check stayed with its owner.",
          ],
        },
        hint: {
          ar: "المؤشر يتغير بعد الحذف فيرث العنصر الجديد هوية سلفه؛ المعرّف لا يتغير أبدًا.",
          en: "The index changes after deletion so the new item inherits its predecessor's identity; the id never changes.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

// التشخيص: دون مفاتيح تتطابق العناصر بالموضع، فيُعاد استخدام
// حالة العنصر المحذوف (مؤشرًا) من جاره.
// الإصلاح: ValueKey بمعرّف المهمة الثابت يجعل الحالة تتبع
// الهوية. الفهرس لا يصلح: يزاح بعد الحذف.
class TaskRow extends StatefulWidget {
  const TaskRow({super.key, required this.title});
  final String title;

  @override
  State<TaskRow> createState() => _TaskRowState();
}

class _TaskRowState extends State<TaskRow> {
  var _checked = false;

  @override
  Widget build(BuildContext context) {
    return CheckboxListTile(
      title: Text(widget.title),
      value: _checked,
      onChanged: (value) => setState(() => _checked = value ?? false),
    );
  }
}

class TaskBoard extends StatelessWidget {
  const TaskBoard({super.key, required this.tasks});
  final List<({String id, String title})> tasks;

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        for (final task in tasks)
          TaskRow(key: ValueKey(task.id), title: task.title),
      ],
    );
  }
}`,
          explanation: {
            ar: "المطابقة بالهوية عبر `ValueKey(id)` تجعل حالة الاختيار تتبع المهمة عند الحذف وإعادة الترتيب، بينما المؤشر هوية زائفة تتبدل.",
            en: "Identity matching via ValueKey(id) makes check state follow the task under deletion and reordering, while the index is a shifting false identity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الودجت وصف ثابت رخيص، والعنصر تجسيد حي يحمل الحالة، وكائن الرسم يحسب ويرسم؛ ثلاث شجرات بأدوار منفصلة.",
      "اجعل الودجت عديم الحالة ما أمكن وارفع الحالة إلى مالكها المشترك بمصدر حقيقة واحد.",
      "‏`initState` للتهيئة مرة، و`build` نقية سريعة، و`dispose` مرآة التهيئة، و`mounted` حارس بعد كل `await`.",
      "‏`setState` إعلان تغيير لا آلية تغيير؛ غيّر داخلها ولا تنادها أثناء البناء أو بعد التخلص.",
      "المفاتيح القيمية بالهوية المستقرة للقوائم ذوات الحالة، والسياق موقع في الشجرة يُصعد منه لا مقبض عام.",
    ],
    takeawaysEn: [
      "A widget is a cheap immutable description, the element a living instantiation holding state, the render object computes and paints; three trees, separate roles.",
      "Make widgets stateless where possible and lift state to its shared owner with one source of truth.",
      "initState for once-only setup, build pure and fast, dispose mirroring setup, mounted guarding after every await.",
      "setState announces change rather than performing it; mutate inside it and never call it during build or after disposal.",
      "Value keys with stable identity for stateful lists, and context as a tree position to climb from, not a global handle.",
    ],
    glossary: [
      {
        term: "Widget",
        definition: {
          ar: "ودجت: وصف ثابت لجزء من الواجهة، رخيص الإنشاء ويُستبدل عند كل إعادة بناء.",
          en: "Widget: an immutable description of part of the UI, cheap to create and replaced on every rebuild.",
        },
      },
      {
        term: "Element",
        definition: {
          ar: "عنصر: التجسيد الحي لودجت في موقع بالشجرة، يحمل `State` ويقرر التحديث أو الاستبدال.",
          en: "Element: the living instantiation of a widget at a tree position, holding State and deciding update versus replacement.",
        },
      },
      {
        term: "RenderObject",
        definition: {
          ar: "كائن رسم: يحسب الحجم والموضع ويرسم البكسلات ويختبر اللمس فعليًا.",
          en: "RenderObject: computes size and position, paints pixels and hit-tests touches for real.",
        },
      },
      {
        term: "Lifting State Up",
        definition: {
          ar: "رفع الحالة: نقل ملكية قيمة متغيرة إلى أقرب سلف مشترك يحتاجها أبناؤه.",
          en: "Lifting state up: moving ownership of a changing value to the nearest common ancestor whose children need it.",
        },
      },
      {
        term: "Key",
        definition: {
          ar: "مفتاح: هوية اختيارية تساعد مطابقة الودجتات بالعناصر عند تغير الترتيب.",
          en: "Key: optional identity helping match widgets to elements when order changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-widget-tree-state-demo.dart
// محاكاة Dart نقية: عناصر ثابتة وعناصر حية،
// ومطابقة موضعية مقابل مفتاحية ودورة حياة الحالة.

class Widget {
  const Widget(this.type, {this.key, this.label = ''});
  final String type;
  final String? key;
  final String label;
}

class Element {
  Element(this.widget) : state = 'fresh';
  Widget widget;
  String state; // يقوم مقام كائن حالة
}

List<Element> reconcile(List<Element> old, List<Widget> next) {
  final byKey = <String, Element>{
    for (final e in old)
      if (e.widget.key != null) e.widget.key!: e,
  };
  final result = <Element>[];
  for (var i = 0; i < next.length; i++) {
    final w = next[i];
    Element? match;
    if (w.key != null) {
      match = byKey[w.key];
    } else if (i < old.length && old[i].widget.type == w.type) {
      match = old[i]; // مطابقة موضعية
    }
    if (match != null && match.widget.type == w.type) {
      match.widget = w; // العنصر يبقى والإعداد يتحدث
      result.add(match);
    } else {
      result.add(Element(w)); // عنصر جديد وحالة طازجة
    }
  }
  return result;
}

void show(String title, List<Element> elements) {
  print(title);
  for (final e in elements) {
    print('  \${e.widget.label}: state=\${e.state}');
  }
}

void main() {
  // ثلاثة صفوف ذات حالة؛ الأوسط يُؤشَّر.
  var rows = reconcile([], [
    const Widget('Row', label: 'A'),
    const Widget('Row', label: 'B'),
    const Widget('Row', label: 'C'),
  ]);
  rows[1].state = 'checked';
  show('before deleting A (no keys):', rows);
  rows = reconcile(rows, [
    const Widget('Row', label: 'B'),
    const Widget('Row', label: 'C'),
  ]);
  show('after deleting A (no keys): state stuck to position', rows);

  var keyed = reconcile([], [
    const Widget('Row', key: 'a', label: 'A'),
    const Widget('Row', key: 'b', label: 'B'),
    const Widget('Row', key: 'c', label: 'C'),
  ]);
  keyed[1].state = 'checked';
  keyed = reconcile(keyed, [
    const Widget('Row', key: 'b', label: 'B'),
    const Widget('Row', key: 'c', label: 'C'),
  ]);
  show('after deleting A (ValueKey): state followed identity', keyed);
}`,
    quiz: [
      {
        questionAr:
          "بطاقة درس فيها زر إكمال، وشريط تقدم في الشاشة يعرض نسبة الإكمال. أين يجب أن تعيش حالة الإكمال؟",
        questionEn:
          "A lesson card has a completion button, and a progress bar on the screen shows completion percentage. Where should completion state live?",
        optionsAr: [
          "داخل كل بطاقة، ويقرأ الشريط قيم البطاقات بمفاتيح عامة",
          "في الشاشة الأب بوصفها المالك المشترك، وتمرَّر القيمة ورد النداء إلى البطاقة عديمة الحالة",
          "في متغير عام يصل إليه الجميع",
          "داخل البطاقة والشريط معًا مع مزامنة يدوية بينهما",
        ],
        optionsEn: [
          "Inside each card, with the bar reading card values via global keys",
          "In the parent screen as shared owner, passing value and callback to the stateless card",
          "In a global variable everyone reaches",
          "Inside both card and bar with manual synchronization between them",
        ],
        answer: 1,
        explanationAr:
          "من يحتاج القيمة غير مالكها يفرض رفعها إلى السلف المشترك؛ مصدر حقيقة واحد يحدّث البطاقة والشريط معًا دون مفاتيح عامة أو مزامنة يدوية هشة.",
        explanationEn:
          "Whoever else needs the value forces lifting it to the common ancestor; one source of truth updates card and bar together without global keys or fragile manual sync.",
      },
      {
        questionAr:
          "بعد `await` لجلب بيانات، نادى المطوّر `setState` فظهر خطأ «`setState() called after dispose()`» أحيانًا فقط. ما السبب والإصلاح؟",
        questionEn:
          "After an await fetching data, the developer called setState and sometimes saw 'setState() called after dispose()'. Cause and fix?",
        optionsAr: [
          "المستخدم غادر الشاشة أثناء الانتظار فتُخلّص من `State`؛ افحص `mounted` بعد `await` قبل `setState`",
          "البيانات كبيرة؛ قسّمها دفعات",
          "‏`setState` لا تعمل مع الدوال غير المتزامنة إطلاقًا؛ استخدم متغيرًا عامًا",
          "أعد إنشاء الودجت بمفتاح فريد بعد كل جلب",
        ],
        optionsEn: [
          "The user left the screen during the wait so State was disposed; check mounted after await before setState",
          "The data is large; split it into batches",
          "setState never works with async functions; use a global variable",
          "Recreate the widget with a unique key after each fetch",
        ],
        answer: 0,
        explanationAr:
          "الخطأ متقطع لأنه سباق بين اكتمال الجلب ومغادرة المستخدم. حارس `mounted` بعد كل فجوة غير متزامنة هو الإصلاح القياسي قبل لمس الحالة أو السياق.",
        explanationEn:
          "The error is intermittent because it is a race between fetch completion and the user leaving. A mounted guard after every async gap is the standard fix before touching state or context.",
      },
      {
        questionAr:
          "قائمة مهام ذوات حالة تُحذف منها عناصر، وبعد الحذف تظهر حالة العنصر المحذوف على جاره. ما التشخيص والإصلاح؟",
        questionEn:
          "A stateful task list supports deletion, and after deleting, the removed item's state appears on its neighbor. Diagnosis and fix?",
        optionsAr: [
          "ذاكرة غير كافية؛ قلّل عدد العناصر",
          "‏`setState` لم تُنادَ؛ نادها مرتين",
          "المطابقة بالموضع بلا مفاتيح؛ أضف `ValueKey` بمعرّف المهمة المستقر لتتبع الحالة الهوية",
          "استخدم `UniqueKey` جديدًا في كل بناء",
        ],
        optionsEn: [
          "Insufficient memory; reduce item count",
          "setState was not called; call it twice",
          "Positional matching without keys; add ValueKey with the stable task id so state follows identity",
          "Use a fresh UniqueKey on every build",
        ],
        answer: 2,
        explanationAr:
          "بلا مفتاح يحتفظ العنصر في الموضع بحالته ويأخذ إعدادات الجار. المفتاح القيمي بالمعرّف المستقر يجعل الحالة تتبع المهمة؛ والمفتاح الفريد كل بناء يمحو الحالة كلها.",
        explanationEn:
          "Without a key the element at the position keeps its state and takes the neighbor's configuration. A value key by stable id makes state follow the task; a fresh unique key each build erases all state.",
      },
      {
        questionAr:
          "مطوّر أنشأ `TextEditingController` داخل `build` فقفز المؤشر وضاع النص عند كل إعادة بناء. ما العقد الصحيح؟",
        questionEn:
          "A developer created a TextEditingController inside build, so the cursor jumped and text vanished on every rebuild. What is the correct contract?",
        optionsAr: [
          "إنشاء المتحكم في `initState` وتحريره في `dispose`، و`build` تقرأه فقط",
          "إنشاء المتحكم في `build` لكن بمفتاح عام",
          "تخزين النص في متغير عام وإعادة حقنه كل بناء",
          "منع إعادة البناء نهائيًا بعد أول عرض",
        ],
        optionsEn: [
          "Create the controller in initState and release it in dispose; build only reads it",
          "Create the controller in build but with a global key",
          "Store text in a global variable and reinject it each build",
          "Prevent rebuilding entirely after first display",
        ],
        answer: 0,
        explanationAr:
          "‏`build` تُنادى مرات لا تتحكم فيها ويجب أن تكون نقية؛ الموارد ذات العمر تُنشأ مرة في `initState` وتُحرَّر في `dispose`، فتبقى حالة الإدخال مستقرة.",
        explanationEn:
          "build is called at times you do not control and must be pure; lifetime resources are created once in initState and released in dispose, keeping input state stable.",
      },
    ],
  },
  {
    slug: "flutter-layout-constraints",
    titleAr:
      "التخطيط والقيود: «القيود تنزل والأحجام تصعد» وإتقان `Row` و`Column` و`Stack` دون فيض",
    titleEn:
      "Layout and constraints: 'constraints go down, sizes go up' and mastering Row, Column and Stack without overflow",
    summaryAr:
      "أكثر أخطاء `Flutter` إحباطًا للمبتدئ — الشريط الأصفر والأسود لفيض التخطيط (`Overflow`) — يختفي حين تفهم جملة واحدة: القيود تنزل من الأب إلى الابن، والأحجام تصعد من الابن إلى الأب، والأب يضع الابن في موضعه. نبني على هذا النموذج إتقان `Row` و`Column` و`Flex` ومحاورهما، والفرق الدقيق بين `Expanded` و`Flexible`، وأدوات الحجم والمسافة `SizedBox` و`Container` و`Padding`، والتكديس بـ`Stack` و`Positioned`، والاستجابة لأحجام الشاشات بـ`MediaQuery` و`LayoutBuilder`، ونختم بمنهجية تشخيص منهجية لأخطاء القيود غير المحدودة (`Unbounded Constraints`) والفيض بدل التجريب العشوائي.",
    summaryEn:
      "The most frustrating beginner error in Flutter—the yellow-and-black overflow stripes—disappears once you understand one sentence: constraints go down from parent to child, sizes go up from child to parent, and the parent positions the child. On this model we build mastery of Row, Column and Flex and their axes, the precise difference between Expanded and Flexible, sizing and spacing tools SizedBox, Container and Padding, stacking with Stack and Positioned, responding to screen sizes with MediaQuery and LayoutBuilder, and finish with a systematic diagnosis method for unbounded-constraint and overflow errors instead of random trial and error.",
    duration: "120 دقيقة",
    source: "https://docs.flutter.dev/ui/layout/constraints",
    prerequisitesAr: [
      "درسا أساسيات `Dart` وشجرة الودجتات في هذه الوحدة؛ التخطيط يحدث في شجرة كائنات الرسم التي عرفتها.",
      "المسار الموجّه: تخصص جوال بعد أول دورة برمجة؛ لا خبرة تخطيط واجهات سابقة مطلوبة.",
      "قدرة على تشغيل تطبيق وتغيير حجم نافذته أو تدوير المحاكي لرؤية الاستجابة عمليًا.",
    ],
    prerequisitesEn: [
      "The Dart essentials and widget-tree lessons in this unit; layout happens in the render-object tree you met there.",
      "Guided path: mobile specialization after a first programming course; no prior UI layout experience required.",
      "Ability to run an app and resize its window or rotate the emulator to see responsiveness in practice.",
    ],
    objectivesAr: [
      "تطبيق نموذج «القيود تنزل والأحجام تصعد والأب يضع» لتفسير أي نتيجة تخطيط قبل تشغيلها.",
      "استخدام `Row` و`Column` و`Flex` بمحاورها ومحاذاتها وتوزيعها بوعي لا بالتجريب.",
      "الاختيار بين `Expanded` و`Flexible` و`Spacer` وفهم عامل المرونة (`flex`) وملاءمته.",
      "بناء تخطيطات متجاوبة بـ`LayoutBuilder` و`MediaQuery` بحسب المساحة المتاحة لا نوع الجهاز.",
      "تشخيص الفيض والقيود غير المحدودة منهجيًا من رسالة الخطأ إلى الإصلاح الصحيح.",
    ],
    objectivesEn: [
      "Apply the 'constraints down, sizes up, parent positions' model to predict any layout result before running it.",
      "Use Row, Column and Flex with their axes, alignments and distributions deliberately, not by trial.",
      "Choose among Expanded, Flexible and Spacer and understand the flex factor and its fit.",
      "Build responsive layouts with LayoutBuilder and MediaQuery based on available space, not device type.",
      "Diagnose overflow and unbounded constraints systematically from error message to correct fix.",
    ],
    explanationAr: [
      "نموذج تخطيط `Flutter` ثلاث خطوات في مرور واحد: الأب يمرر إلى الابن **قيودًا** (`BoxConstraints`: أدنى وأقصى عرض وارتفاع)، والابن يختار **حجمًا** داخل هذه القيود ويعيده، ثم الأب **يضع** الابن في إحداثياته. لا ابن يعرف موضعه، ولا أب يفرض حجمًا دقيقًا إلا عبر قيود ضيقة (`Tight Constraints`) يتساوى فيها الأدنى والأقصى. من هذه البساطة تخرج كل النتائج المدهشة للمبتدئ: ‏`Container` بلا ابن ولا أبعاد يتمدد لأكبر حجم مسموح، ومع ابن ينكمش حوله؛ و`Center` يرخي القيود لابنه ثم يتمدد هو؛ ونص داخل `Row` لا ينكسر لأنه يتلقى عرضًا غير محدود في المحور الرئيسي. حين ترى نتيجة غريبة اسأل دائمًا: ما القيود التي نزلت هنا؟ ومن اختار الحجم؟ وستجد الجواب حتمًا.",
      "‏`Row` و`Column` وجهان لـ`Flex`: محور رئيسي (`Main Axis`) يوزَّع على طوله الأبناء، ومحور متقاطع (`Cross Axis`) تُحاذى عبره. ‏`mainAxisAlignment` توزع الفراغ الفائض (بداية، وسط، بين العناصر...)، و`crossAxisAlignment` تحاذي (بداية، وسط، تمدد `stretch`)، و`mainAxisSize` تقرر هل يأخذ الحاوية كل المساحة أم تنكمش حول أبنائها. الأبناء غير المرنين يُقاسون أولًا بحجمهم الطبيعي، ثم يوزَّع الباقي على المرنين بحسب `flex`. هنا يقع الفرق الحاسم: ‏`Expanded` يجبر الابن على ملء حصته كاملة (`FlexFit.tight`)، بينما `Flexible` يسمح له بأن يكون أصغر (`FlexFit.loose`) حتى حد حصته. و`Spacer` مجرد `Expanded` فارغ لصنع فراغ مرن. أغلب فيوض الصفوف تُحل بجعل النص `Expanded` فينكسر بدل أن يدفع إخوته خارج الشاشة.",
      "أدوات الحجم والمسافة لكلٍّ وظيفة واحدة واضحة إن قاومت إغراء `Container` لكل شيء. ‏`SizedBox` حجم ثابت أو فراغ ثابت، ونسخته `SizedBox.expand` ملء المتاح. ‏`Padding` مسافة داخلية حول ابن. ‏`Container` تركيب مريح يجمع حشوًا وخلفية وحدودًا وأبعادًا، لكنه ليس ودجت تخطيط سحريًا؛ سلوك حجمه يتبع قواعده: بلا ابن ولا أبعاد يتمدد، ومع ابن ينكمش، ومع أبعاد صريحة يفرضها ضمن قيود أبيه. ‏`Stack` يكدس الأبناء فوق بعضهم: غير المموضَعين يحددون حجمه ويُحاذون، و`Positioned` يثبّت ابنًا بحواف محددة — شارة فوق أيقونة، أو زر عائم فوق قائمة، أو تدرج فوق صورة. و`Align` و`Center` يضعان ابنًا داخل مساحة أكبر بمحاذاة نسبية. اختيار الأداة ذات الوظيفة الواحدة يجعل التخطيط مقروءًا وقابلًا للتنبؤ.",
      "التجاوب الحقيقي لا يسأل «هل هذا هاتف أم لوحي؟» بل «كم المساحة المتاحة لهذا الودجت الآن؟». ‏`LayoutBuilder` يعطيك قيود الأب الفعلية في `build` فتقرر: عمود واحد إن ضاق العرض، وعمودان إن اتسع — ويعمل داخل أي حاوية لا الشاشة فقط، فيعيد استخدامه في درج جانبي أو نافذة منبثقة. ‏`MediaQuery` يعطي معلومات الشاشة والبيئة: الحجم الكلي، واتجاه، وهوامش الأمان (`padding` للنتوءات)، ومقياس خط المستخدم الذي يجب احترامه لا تجاوزه بأحجام ثابتة. أما الأخطاء فتشخيصها منهجي: فيض (`RenderFlex overflowed`) يعني أبناءً تجاوز مجموعهم المساحة في المحور الرئيسي؛ وقيود غير محدودة (`unbounded height`) تعني ودجتًا يحتاج حدًا أقصى — قائمة داخل عمود بلا `Expanded` غالبًا — فإما حدّده بمرونة أو بحجم ثابت أو اجعل الحاوية قابلة للتمرير. رسالة الخطأ نفسها تسمي الودجت والمحور والمقدار؛ اقرأها كاملة قبل لمس الشيفرة.",
    ],
    explanationEn: [
      "Flutter's layout model is three steps in one pass: the parent passes the child **constraints** (BoxConstraints: minimum and maximum width and height), the child chooses a **size** within those constraints and returns it, then the parent **positions** the child. No child knows its position, and no parent imposes an exact size except through tight constraints where minimum equals maximum. From this simplicity come every beginner-surprising result: a Container with no child and no dimensions expands to the largest allowed size, and with a child shrinks around it; Center loosens constraints for its child then expands itself; text inside a Row does not wrap because it receives unbounded width on the main axis. When you see a strange result always ask: what constraints came down here? Who chose the size? You will always find the answer.",
      "Row and Column are two faces of Flex: a main axis along which children are distributed, and a cross axis across which they are aligned. mainAxisAlignment distributes leftover space (start, center, space-between...), crossAxisAlignment aligns (start, center, stretch), and mainAxisSize decides whether the container takes all space or shrinks around its children. Non-flex children are measured first at normal size, then the remainder is distributed to flex children by their flex factor. Here lies the decisive difference: Expanded forces the child to fill its share completely (FlexFit.tight), while Flexible allows it to be smaller (FlexFit.loose) up to its share. Spacer is merely an empty Expanded for flexible gap. Most row overflows are solved by making the text Expanded so it wraps instead of pushing siblings off screen.",
      "Sizing and spacing tools each have one clear job if you resist the Container-for-everything temptation. SizedBox is a fixed size or fixed gap, and SizedBox.expand fills the available. Padding is inner space around a child. Container is a convenient composite combining padding, background, borders and dimensions, but no magic layout widget; its sizing follows its rules: no child and no dimensions expands, with a child shrinks, with explicit dimensions imposes them within parent constraints. Stack layers children over each other: non-positioned ones determine its size and alignment, and Positioned pins a child to specified edges—a badge over an icon, a floating button over a list, a gradient over an image. Align and Center place a child within larger space by relative alignment. Choosing the single-job tool makes layout readable and predictable.",
      "Real responsiveness does not ask 'is this a phone or tablet?' but 'how much space is available to this widget now?'. LayoutBuilder gives you the parent's actual constraints in build so you decide: one column if width is narrow, two if wide—and it works inside any container, not only the screen, so it reuses in a drawer or dialog. MediaQuery gives screen and environment information: total size, orientation, safe-area padding for notches, and the user's font scale which must be respected, not overridden with fixed sizes. Errors diagnose systematically: overflow (RenderFlex overflowed) means children whose sum exceeded main-axis space; unbounded constraints mean a widget needing a maximum bound—usually a list inside a column without Expanded—so bound it by flex, by fixed size, or make the container scrollable. The error message itself names the widget, axis and amount; read it fully before touching code.",
    ],
    sections: [
      {
        title: {
          ar: "القيود في العمل: لماذا يتمدد هذا وينكمش ذاك؟",
          en: "Constraints at work: why does this expand and that shrink?",
        },
        paragraphs: {
          ar: [
            "تتبّع مثالًا واحدًا بعناية يثبّت النموذج كله. شاشة `Scaffold` تمرر لابنها قيودًا ضيقة بحجم الشاشة. ‏`Center` يستقبلها فيمرر لابنه قيودًا مرخاة (من صفر إلى حجم الشاشة) ثم يتمدد هو لملء الشاشة ويضع الابن في الوسط. ‏`Container` بلون وبلا ابن ولا أبعاد يستقبل القيود المرخاة فيتمدد لأقصاها — شاشة ملونة كاملة فاجأت كثيرين. أضف ابنًا نصيًا فينكمش الحاوية حول النص مع الحشو. أضف `width: 200` فيفرض العرض ضمن ما يسمح به الأب. كل نتيجة «غريبة» هي تطبيق أمين للقواعد الثلاث؛ الغرابة في توقعنا القادم من `CSS` حيث الأبعاد أوامر، بينما هنا القيود حدود والابن يختار.",
            "أداة عملية للتشخيص: غلّف الودجت المشبوه بـ`LayoutBuilder` واطبع قيوده، أو افتح مفتش الودجتات (`Widget Inspector`) في أدوات التطوير لترى الحجم والقيود لكل عقدة. وحين يفيض صف، لا تصغّر الخطوط عشوائيًا؛ اسأل أي ابن يجب أن ينكمش أو ينكسر، واجعله `Expanded` أو `Flexible`، واترك الثوابت بحجمها الطبيعي. التخطيط الجيد قرار توزيع مساحة، لا معركة أرقام.",
          ],
          en: [
            "Tracing one example carefully fixes the whole model. A Scaffold passes its child tight constraints at screen size. Center receives them, passes its child loosened constraints (zero to screen size), then expands itself to fill the screen and positions the child centrally. A Container with color but no child and no dimensions receives loosened constraints and expands to their maximum—a full colored screen surprising many. Add a text child and the container shrinks around the text plus padding. Add width: 200 and it imposes that width within what the parent allows. Every 'strange' result faithfully applies the three rules; the strangeness is in our expectation imported from CSS where dimensions are commands, while here constraints are bounds and the child chooses.",
            "A practical diagnosis tool: wrap the suspect widget in LayoutBuilder and print its constraints, or open the Widget Inspector in DevTools to see size and constraints per node. When a row overflows, do not shrink fonts randomly; ask which child should shrink or wrap, make it Expanded or Flexible, and leave fixed items at normal size. Good layout is a space-distribution decision, not a battle of numbers.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class ConstraintDemo extends StatelessWidget {
  const ConstraintDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        // Center يرخي القيود ويتمدد،
        // ويضع ابنه في المنتصف.
        child: Container(
          width: 240, // مفروض ضمن حدود الأب
          padding: const EdgeInsets.all(16),
          color: Colors.teal.shade100,
          child: const Column(
            mainAxisSize: MainAxisSize.min, // ينكمش للأبناء
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Constraints go down'),
              SizedBox(height: 8), // فجوة ثابتة ومهمة واحدة
              Text('Sizes go up, parent positions'),
            ],
          ),
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "‏`Center` يرخي ويتمدد ويوسّط، و`Container` يفرض عرضه ضمن الحدود وينكمش حول عمود منكمش بدوره على أبنائه، و`SizedBox` فراغ ثابت بوظيفة واحدة.",
            en: "Center loosens, expands and centers; Container imposes its width within bounds and shrinks around a column itself shrunk to its children; SizedBox is a fixed gap with one job.",
          },
          expectedOutput: `A 240-wide teal card centered on screen,
two text lines with an 8px gap, card height
hugging its content instead of filling the screen.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا ابن يعرف موضعه",
            en: "Note: no child knows its position",
          },
          body: {
            ar: "الودجت لا يعرف أين سيوضع ولا كم سيكون حجمه النهائي حتى تمرر إليه القيود وقت التخطيط. لهذا لا تسأل الودجت عن حجمه في `build`؛ إن احتجت المساحة المتاحة فـ`LayoutBuilder` هو الطريق الصحيح.",
            en: "A widget does not know where it will be placed or its final size until constraints arrive at layout time. So do not ask a widget its size in build; if you need available space, LayoutBuilder is the right road.",
          },
        },
      },
      {
        title: {
          ar: "`Row` و`Column` والمرونة: توزيع المساحة بقرار لا بحظ",
          en: "Row, Column and flex: distributing space by decision, not luck",
        },
        paragraphs: {
          ar: [
            "صفّ شائع: أيقونة ثابتة، عنوان طويل، وشارة حالة. بلا مرونة يأخذ العنوان عرضه الطبيعي غير المحدود فيدفع الشارة خارج الشاشة ويظهر الفيض. الحل قرار توزيع: الأيقونة والشارة بحجمهما الطبيعي، والعنوان `Expanded` يأخذ الباقي وينكسر أو يُقتطع بعلامة حذف (`TextOverflow.ellipsis`) داخل حصته. إن أردت العنوان أصغر من حصته حين يقصر، فـ`Flexible` بملاءمة مرخاة؛ وإن أردت فراغًا يدفع الشارة لليمين فـ`Spacer`. وعوامل `flex` نسب لا بكسلات: ‏`flex: 2` مقابل `flex: 1` يعني ثلثين وثلثًا من الباقي بعد الثوابت، مهما كان عرض الشاشة — وهذا جوهر التجاوب داخل الصف نفسه.",
            "في العمود تنقلب المخاطر: عمود داخل عمود أو قائمة داخل عمود يمنح الابن ارتفاعًا غير محدود في المحور الرئيسي، فتشتكي القائمة أنها لا تعرف حدها. القاعدة: الودجتات القابلة للتمرير تحتاج حدًا أقصى في اتجاه تمريرها؛ امنحه بـ`Expanded` داخل عمود ذي ارتفاع محدود، أو بحجم ثابت `SizedBox(height: ...)`، أو اجعل العمود نفسه `ListView` واحدًا يمرّر كل شيء. وانتبه أن `crossAxisAlignment: CrossAxisAlignment.stretch` يفرض على الأبناء ملء المحور المتقاطع بقيود ضيقة، وهو ما تريده لأزرار بعرض كامل داخل عمود.",
          ],
          en: [
            "A common row: fixed icon, long title, status badge. Without flex the title takes its natural unbounded width, pushes the badge off screen, and overflow appears. The fix is a distribution decision: icon and badge at normal size, title Expanded taking the remainder and wrapping or ellipsizing (TextOverflow.ellipsis) within its share. If you want the title smaller than its share when short, Flexible with loose fit; if you want a gap pushing the badge right, Spacer. Flex factors are ratios, not pixels: flex: 2 versus flex: 1 means two-thirds and one-third of the remainder after fixed items, whatever the screen width—the essence of responsiveness inside the row itself.",
            "In a column the risks invert: a column inside a column, or a list inside a column, grants the child unbounded height on the main axis, and the list complains it knows no bound. The rule: scrollable widgets need a maximum bound in their scroll direction; grant it with Expanded inside a height-bounded column, or a fixed SizedBox(height: ...), or make the column itself one ListView scrolling everything. Note crossAxisAlignment: CrossAxisAlignment.stretch forces children to fill the cross axis with tight constraints—what you want for full-width buttons inside a column.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class LessonRow extends StatelessWidget {
  const LessonRow({super.key, required this.title, required this.badge});
  final String title;
  final String badge;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Row(
        children: [
          const Icon(Icons.menu_book), // حجم طبيعي
          const SizedBox(width: 12),
          Expanded(
            // العنوان يأخذ الباقي ويُختصر بنقاط
            // بدل دفع الشارة خارج الشاشة.
            child: Text(
              title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),
          const SizedBox(width: 12),
          Chip(label: Text(badge)), // حجم طبيعي
        ],
      ),
    );
  }
}

class SplitPane extends StatelessWidget {
  const SplitPane({super.key});

  @override
  Widget build(BuildContext context) {
    return const Row(
      children: [
        Expanded(flex: 2, child: ColoredBox(color: Colors.teal)),
        Expanded(flex: 1, child: ColoredBox(color: Colors.amber)),
      ],
    );
  }
}`,
          explanation: {
            ar: "الثوابت بحجمها الطبيعي والعنوان المرن يأخذ الباقي ويُقتطع بأمان؛ وفي الأسفل نسب مرونة ثلثان وثلث مهما كان العرض.",
            en: "Fixed items keep normal size and the flexible title takes the remainder, ellipsizing safely; below, flex ratios of two-thirds and one-third at any width.",
          },
          expectedOutput: `Long titles ellipsize with the badge always visible.
Split pane keeps a 2:1 ratio on phone and tablet alike.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قائمة داخل عمود بلا حد",
            en: "Warning: a list inside a column without a bound",
          },
          body: {
            ar: "‏`Column(children: [Text(...), ListView(...)])` خطأ قيود غير محدودة كلاسيكي: العمود يمنح القائمة ارتفاعًا لا نهائيًا وهي تحتاج حدًا. غلّف القائمة بـ`Expanded` أو اجعل الشاشة كلها قائمة واحدة بعناصر ثابتة في أعلاها.",
            en: "Column(children: [Text(...), ListView(...)]) is the classic unbounded-constraints error: the column grants the list infinite height while it needs a bound. Wrap the list in Expanded or make the whole screen one list with fixed items on top.",
          },
        },
      },
      {
        title: {
          ar: "التكديس والتجاوب: `Stack` و`LayoutBuilder` و`MediaQuery`",
          en: "Stacking and responsiveness: Stack, LayoutBuilder and MediaQuery",
        },
        paragraphs: {
          ar: [
            "‏`Stack` يحررك من التدفق الخطي: صورة غلاف وعنوان فوقها وشارة في زاويتها وزر في أسفلها. الأبناء غير المموضَعين يحددون حجم المكدس ويُحاذون بمحاذاته، و`Positioned` يثبّت ابنًا من حواف محددة فيتمدد بينها إن ثبتّ جهتين متقابلتين. احذر فخين: ابن مموضَع وحده لا يمنح المكدس حجمًا فينهار إلى صفر إن لم يوجد غير مموضَع يحدده؛ والنص فوق صورة يحتاج طبقة تعتيم أو تدرجًا لقراءته، وهي مسؤولية تصميم لا يحلها التكديس وحده. و`IndexedStack` قريب مفيد: يعرض ابنًا واحدًا من قائمة محتفظًا بحالة الباقين، وهو أساس شاشات التبويبات السفلية.",
            "للتجاوب، ‏`LayoutBuilder` هو الأداة الأولى لأنه يسأل عن المساحة الفعلية الممنوحة لهذا الودجت، فيعمل المكون نفسه في شاشة كاملة أو نصف شاشة أو نافذة. ‏`MediaQuery` للمعلومات البيئية: حجم الشاشة، وهوامش الأمان عبر `SafeArea` غالبًا بدل قراءتها يدويًا، واتجاه، ومقياس خط يجب أن يتنفس تخطيطك معه لا أن ينكسر عند خط كبير — اختبر دائمًا بمقياس خط 1.3 على الأقل. الجدول التالي يربط كل أداة بسؤالها الصحيح، والمثال يجمع مكدسًا ببطاقة متجاوبة تعيد ترتيب نفسها بحسب العرض المتاح.",
          ],
          en: [
            "Stack frees you from linear flow: a cover image, a title over it, a badge in its corner, a button at its bottom. Non-positioned children determine the stack's size and align by its alignment, and Positioned pins a child from specified edges, stretching between opposite pinned edges. Beware two traps: a lone positioned child grants the stack no size, collapsing it to zero without a non-positioned child to define it; and text over an image needs a scrim or gradient layer for readability, a design responsibility stacking alone does not solve. IndexedStack is a useful relative: it shows one child from a list while preserving the others' state, the basis of bottom-tab screens.",
            "For responsiveness, LayoutBuilder is the first tool because it asks about the actual space granted to this widget, so the same component works full-screen, half-screen or in a dialog. MediaQuery serves environmental information: screen size, safe-area insets usually via SafeArea instead of manual reading, orientation, and font scale your layout must breathe with rather than break at large text—always test at font scale 1.3 at least. The table ties each tool to its right question, and the example combines a stack with a responsive card rearranging itself by available width.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class CourseCover extends StatelessWidget {
  const CourseCover({super.key, required this.title});
  final String title;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final wide = constraints.maxWidth >= 600;
        return Stack(
          children: [
            // الابن غير الموضّع يحدد حجم المكدس.
            AspectRatio(
              aspectRatio: wide ? 21 / 9 : 16 / 9,
              child: const ColoredBox(color: Colors.teal),
            ),
            // حجاب لمقروئية النص فوق الغلاف.
            const Positioned.fill(
              child: DecoratedBox(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topCenter,
                    end: Alignment.bottomCenter,
                    colors: [Colors.transparent, Colors.black54],
                  ),
                ),
              ),
            ),
            Positioned(
              left: 16,
              right: 16,
              bottom: 12,
              child: Text(
                title,
                style: const TextStyle(color: Colors.white, fontSize: 20),
              ),
            ),
            const Positioned(
              top: 12,
              right: 12,
              child: Chip(label: Text('New')),
            ),
          ],
        );
      },
    );
  }
}`,
          explanation: {
            ar: "مكدس بحجم يحدده ابن غير مموضَع، وطبقة تعتيم للقراءة، وعنوان وشارة مموضَعان، ونسبة أبعاد تتغير بحسب العرض المتاح فعليًا.",
            en: "A stack sized by a non-positioned child, a scrim for readability, positioned title and badge, and an aspect ratio changing by actually available width.",
          },
          expectedOutput: `Narrow container: 16:9 cover. Wide container: 21:9.
Title stays readable over the gradient; badge pinned top-right.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة تخطيط لأي سؤال؟",
            en: "Decision table: which layout tool for which question?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "لماذا", "فخ شائع"],
            en: ["Question", "Tool", "Why", "Common trap"],
          },
          rows: [
            {
              cellsAr: [
                "أبناء في خط واحد يوزعون الفراغ",
                "`Row`/`Column` مع مرونة",
                "محاور ومحاذاة وتوزيع مدمجة",
                "نص طويل بلا `Expanded` يفيض",
              ],
              cellsEn: [
                "Children in one line distributing space",
                "Row/Column with flex",
                "Built-in axes, alignment, distribution",
                "Long text without Expanded overflows",
              ],
            },
            {
              cellsAr: [
                "عناصر فوق بعضها بمواضع حرة",
                "`Stack` و`Positioned`",
                "تكديس وتثبيت بالحواف",
                "مكدس بلا ابن غير مموضَع ينهار",
              ],
              cellsEn: [
                "Elements over each other, free positions",
                "Stack and Positioned",
                "Layering and edge pinning",
                "Stack with no non-positioned child collapses",
              ],
            },
            {
              cellsAr: [
                "كم المساحة الممنوحة لي الآن؟",
                "`LayoutBuilder`",
                "قيود الأب الفعلية في `build`",
                "استخدام عرض الشاشة بدل المساحة المتاحة",
              ],
              cellsEn: [
                "How much space am I granted now?",
                "LayoutBuilder",
                "Actual parent constraints in build",
                "Using screen width instead of available space",
              ],
            },
            {
              cellsAr: [
                "نتوءات واتجاه ومقياس خط؟",
                "`MediaQuery` و`SafeArea`",
                "معلومات بيئة الشاشة والمستخدم",
                "تجاهل مقياس الخط فينكسر عند خط كبير",
              ],
              cellsEn: [
                "Notches, orientation, font scale?",
                "MediaQuery and SafeArea",
                "Screen and user environment info",
                "Ignoring font scale breaks at large text",
              ],
            },
            {
              cellsAr: [
                "فراغ أو حجم ثابت بوظيفة واحدة",
                "`SizedBox` و`Padding`",
                "وضوح وقابلية تنبؤ",
                "`Container` لكل شيء يخفي النية",
              ],
              cellsEn: [
                "Fixed gap or size, one job",
                "SizedBox and Padding",
                "Clarity and predictability",
                "Container for everything hides intent",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ رسالة خطأ التخطيط كاملة",
            en: "Tip: read the layout error message fully",
          },
          body: {
            ar: "رسائل `Flutter` تسمي الودجت والمحور ومقدار الفيض أو نوع القيد المفقود، وغالبًا تقترح الإصلاح. دقيقة قراءة توفر ساعة تجريب عشوائي في الأرقام والمحاذات.",
            en: "Flutter messages name the widget, axis and overflow amount or missing bound type, and often suggest the fix. A minute of reading saves an hour of random trial in numbers and alignments.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تصغير الخطوط لعلاج فيض بنيوي",
          en: "Shrinking fonts to cure structural overflow",
        },
        body: {
          ar: "الفيض قرار توزيع مساحة لم يُتخذ: ابن يجب أن ينكمش أو ينكسر أو يمرَّر. تصغير الخط يؤجل المشكلة إلى شاشة أضيق أو خط مستخدم أكبر. اجعل المرن مرنًا واترك الثوابت.",
          en: "Overflow is an unmade space-distribution decision: some child must shrink, wrap or scroll. Shrinking fonts postpones the problem to a narrower screen or larger user font. Make the flexible flexible and leave fixed items alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أبعاد ثابتة من تصميم واحد لكل الشاشات",
          en: "Fixed dimensions from one design for all screens",
        },
        body: {
          ar: "عرض `360` بكسل من ملف تصميم يفيض على هاتف صغير ويضيع في لوحي. استخدم نسب مرونة وقيودًا قصوى (`ConstrainedBox`) ونقاط تحول بحسب المساحة المتاحة، واختبر أضيق وأوسع ما تدعمه.",
          en: "A 360px width from a design file overflows a small phone and gets lost on a tablet. Use flex ratios, maximum constraints (ConstrainedBox) and breakpoints by available space, and test your narrowest and widest supported sizes.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "`Container` بلا ابن يتمدد لأقصى حد",
          en: "A childless Container expands to the maximum",
        },
        body: {
          ar: "حاوية ملونة بلا ابن ولا أبعاد داخل `Center` تملأ الشاشة لأن القيود مرخاة وهي تتمدد. أعطها أبعادًا أو ابنًا أو غلّفها بما يحدد حجمها، وتذكّر قواعد حجمها الثلاث.",
          en: "A colored container with no child and no dimensions inside Center fills the screen because constraints are loosened and it expands. Give it dimensions, a child, or wrap it in something bounding its size, and remember its three sizing rules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صف بطاقة لا يفيض أبدًا",
          en: "Exercise 1: a card row that never overflows",
        },
        prompt: {
          ar: "ابنِ صفًا فيه صورة مصغرة ثابتة الحجم، وعمود عنوان ووصف، وسعر في الطرف، بحيث لا يفيض مهما طال العنوان أو ضاقت الشاشة أو كبر خط المستخدم.",
          en: "Build a row with a fixed-size thumbnail, a title-and-description column, and a price at the end, that never overflows however long the title, narrow the screen, or large the user font.",
        },
        requirements: {
          ar: [
            "العنوان والوصف داخل `Expanded` مع اقتطاع آمن للعنوان.",
            "الصورة والسعر بحجمهما الطبيعي وفراغات ثابتة بين العناصر.",
            "اختبر بعرض ضيق وعنوان طويل جدًا ومقياس خط كبير.",
          ],
          en: [
            "Title and description inside Expanded with safe title truncation.",
            "Thumbnail and price at normal size with fixed gaps between elements.",
            "Test with narrow width, a very long title and large font scale.",
          ],
        },
        hint: {
          ar: "العمود نفسه هو الابن المرن، وداخله نصوص تنكسر أو تُقتطع ضمن حصتها من العرض.",
          en: "The column itself is the flexible child, and inside it texts wrap or ellipsize within their width share.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class CourseRow extends StatelessWidget {
  const CourseRow({
    super.key,
    required this.title,
    required this.description,
    required this.price,
  });
  final String title;
  final String description;
  final String price;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SizedBox(
            width: 64,
            height: 64,
            child: ColoredBox(color: Colors.teal),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(context).textTheme.titleMedium,
                ),
                const SizedBox(height: 4),
                Text(description, maxLines: 2,
                    overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Text(price),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "العمود الأوسط مرن فيأخذ الباقي وتنكسر نصوصه داخله، والثوابت محفوظة الحجم، فلا فيض عند أي عرض أو خط.",
            en: "The middle column is flexible taking the remainder with its texts wrapping inside, fixed items keep size, so no overflow at any width or font.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شبكة متجاوبة بعدد أعمدة بحسب المساحة",
          en: "Exercise 2: a responsive grid with column count by available space",
        },
        prompt: {
          ar: "ابنِ ودجتًا يعرض بطاقات في عمود واحد إن ضاقت المساحة، وعمودين إن توسطت، وثلاثة إن اتسعت، مستخدمًا قيود المساحة المتاحة لا عرض الشاشة.",
          en: "Build a widget showing cards in one column when space is narrow, two when medium, three when wide, using available-space constraints rather than screen width.",
        },
        requirements: {
          ar: [
            "استخدم `LayoutBuilder` واقرأ `constraints.maxWidth`.",
            "نقاط تحول واضحة موثقة بتعليق يشرح سببها.",
            "يعمل المكون نفسه داخل حاوية ضيقة على شاشة واسعة بشكل صحيح.",
          ],
          en: [
            "Use LayoutBuilder and read constraints.maxWidth.",
            "Clear breakpoints documented with a comment explaining their reason.",
            "The same component works correctly inside a narrow container on a wide screen.",
          ],
        },
        hint: {
          ar: "احسب عدد الأعمدة من العرض ثم مرّره إلى `GridView.builder` عبر مفوّض شبكة بعدد ثابت.",
          en: "Compute the column count from width, then pass it to GridView.builder via a fixed-count grid delegate.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class ResponsiveCards extends StatelessWidget {
  const ResponsiveCards({super.key, required this.titles});
  final List<String> titles;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        // نقاط التحول بالمساحة الممنوحة لا نوع الجهاز:
        // جزء ضيق على شاشة واسعة يحصل على عمود واحد.
        final columns = switch (constraints.maxWidth) {
          >= 900 => 3,
          >= 600 => 2,
          _ => 1,
        };
        return GridView.builder(
          padding: const EdgeInsets.all(16),
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: columns,
            crossAxisSpacing: 12,
            mainAxisSpacing: 12,
            childAspectRatio: 4 / 3,
          ),
          itemCount: titles.length,
          itemBuilder: (context, index) => Card(
            child: Center(child: Text(titles[index])),
          ),
        );
      },
    );
  }
}`,
          explanation: {
            ar: "عدد الأعمدة دالة في المساحة الممنوحة فعليًا، فيتجاوب المكون مع حاويته أينما وُضع لا مع نوع الجهاز.",
            en: "Column count is a function of actually granted space, so the component responds to its container wherever placed, not to device type.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القيود تنزل والأحجام تصعد والأب يضع؛ كل نتيجة تخطيط تطبيق لهذه القواعد الثلاث.",
      "‏`Expanded` يملأ حصته قسرًا و`Flexible` يسمح بأصغر، وعوامل المرونة نسب من الباقي لا بكسلات.",
      "أدوات الوظيفة الواحدة (`SizedBox` و`Padding`) أوضح من `Container` لكل شيء.",
      "التجاوب سؤال عن المساحة المتاحة عبر `LayoutBuilder` لا عن نوع الجهاز، مع احترام مقياس خط المستخدم.",
      "الفيض والقيود غير المحدودة يُشخَّصان من رسالة الخطأ: من يجب أن ينكمش، ومن يحتاج حدًا أقصى.",
    ],
    takeawaysEn: [
      "Constraints go down, sizes go up, parent positions; every layout result applies these three rules.",
      "Expanded fills its share forcibly and Flexible allows smaller; flex factors are ratios of the remainder, not pixels.",
      "Single-job tools (SizedBox, Padding) are clearer than Container for everything.",
      "Responsiveness asks about available space via LayoutBuilder, not device type, respecting user font scale.",
      "Overflow and unbounded constraints diagnose from the error message: who must shrink, and who needs a maximum bound.",
    ],
    glossary: [
      {
        term: "BoxConstraints",
        definition: {
          ar: "قيود صندوق: أدنى وأقصى عرض وارتفاع يمررها الأب لابنه وقت التخطيط.",
          en: "BoxConstraints: minimum and maximum width and height a parent passes its child at layout time.",
        },
      },
      {
        term: "Tight Constraints",
        definition: {
          ar: "قيود ضيقة: يتساوى فيها الأدنى والأقصى فيُفرض حجم واحد على الابن.",
          en: "Tight constraints: minimum equals maximum, imposing one exact size on the child.",
        },
      },
      {
        term: "Flex Factor",
        definition: {
          ar: "عامل مرونة: نسبة حصة الابن المرن من المساحة الباقية بعد الثوابت.",
          en: "Flex factor: a flexible child's proportional share of space remaining after fixed items.",
        },
      },
      {
        term: "Overflow",
        definition: {
          ar: "فيض: تجاوز مجموع الأبناء مساحة المحور الرئيسي فيظهر شريط التحذير.",
          en: "Overflow: children summing beyond main-axis space, showing the warning stripes.",
        },
      },
      {
        term: "Unbounded Constraints",
        definition: {
          ar: "قيود غير محدودة: غياب حد أقصى في اتجاه يحتاجه الودجت كالقوائم القابلة للتمرير.",
          en: "Unbounded constraints: a missing maximum bound in a direction a widget needs, like scrollable lists.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-layout-constraints-demo.dart
// محاكاة Dart نقية: قيود نازلة وأحجام صاعدة وتوزيع مرن
// وتشخيص الفيض.

class BoxConstraints {
  const BoxConstraints({
    this.minWidth = 0,
    this.maxWidth = double.infinity,
    this.minHeight = 0,
    this.maxHeight = double.infinity,
  });
  final double minWidth;
  final double maxWidth;
  final double minHeight;
  final double maxHeight;

  double clampWidth(double width) =>
      width.clamp(minWidth, maxWidth).toDouble();
}

class Size {
  const Size(this.width, this.height);
  final double width;
  final double height;
  @override
  String toString() =>
      '\${width.toStringAsFixed(0)}x\${height.toStringAsFixed(0)}';
}

/// A text-like leaf: natural width, wraps within constraints.
Size layoutText(BoxConstraints c, double naturalWidth) {
  if (!c.maxWidth.isFinite) return Size(naturalWidth, 20);
  final width = c.clampWidth(naturalWidth);
  final lines = (naturalWidth / width).ceil();
  return Size(width, 20.0 * lines);
}

/// Row layout: fixed children first, flex shares the rest.
void layoutRow(double available, List<double> fixed, List<int> flex) {
  final fixedTotal = fixed.fold(0.0, (a, b) => a + b);
  final remaining = available - fixedTotal;
  print('row width \${available.toStringAsFixed(0)}: '
      'fixed \${fixedTotal.toStringAsFixed(0)}, '
      'remaining \${remaining.toStringAsFixed(0)}');
  if (remaining < 0) {
    print('  OVERFLOW by \${(-remaining).toStringAsFixed(0)}px: '
        'a child must shrink, wrap, or scroll');
    return;
  }
  final flexTotal = flex.fold(0, (a, b) => a + b);
  for (var i = 0; i < flex.length; i++) {
    final share = remaining * flex[i] / flexTotal;
    print('  flex child $i (flex=\${flex[i]}): '
        '\${share.toStringAsFixed(0)}px');
  }
}

void main() {
  // Unbounded width in a row: text takes حجم طبيعي.
  print('text unbounded: \${layoutText(const BoxConstraints(), 500)}');
  // محدود بحصة Expanded: النص يلتف داخل حصته.
  print('text in 200px share: '
      '\${layoutText(const BoxConstraints(maxWidth: 200), 500)}');

  layoutRow(360, [24, 12, 64], [1]); // أيقونة وفجوة وشارة وعنوان
  layoutRow(360, [24, 12, 64, 400], []); // العنوان غير مرن
  layoutRow(900, [], [2, 1]); // نسبة تقسيم الجزء
}`,
    quiz: [
      {
        questionAr:
          "صف فيه أيقونة وعنوان طويل وشارة، ويفيض العنوان دافعًا الشارة خارج الشاشة. ما الإصلاح البنيوي؟",
        questionEn:
          "A row has an icon, a long title and a badge, and the title overflows pushing the badge off screen. What is the structural fix?",
        optionsAr: [
          "تصغير خط العنوان حتى يناسب أضيق شاشة",
          "جعل العنوان `Expanded` فيأخذ الباقي وينكسر أو يُقتطع داخل حصته",
          "إخفاء الشارة عند طول العنوان",
          "وضع الصف داخل `Stack`",
        ],
        optionsEn: [
          "Shrink the title font until it fits the narrowest screen",
          "Make the title Expanded so it takes the remainder and wraps or ellipsizes within its share",
          "Hide the badge when the title is long",
          "Put the row inside a Stack",
        ],
        answer: 1,
        explanationAr:
          "العنوان بلا مرونة يأخذ عرضه الطبيعي غير المحدود في المحور الرئيسي. المرونة قرار توزيع يجعله يستهلك الباقي فقط، وتصغير الخط يؤجل المشكلة لا يحلها.",
        explanationEn:
          "Without flex the title takes its natural unbounded main-axis width. Flex is the distribution decision making it consume only the remainder; shrinking the font postpones rather than solves.",
      },
      {
        questionAr:
          "خطأ «قيود ارتفاع غير محدودة» عند وضع `ListView` داخل `Column` مع عنوان فوقها. ما السبب والإصلاح؟",
        questionEn:
          "An 'unbounded height constraints' error when placing a ListView inside a Column with a title above it. Cause and fix?",
        optionsAr: [
          "القائمة طويلة جدًا؛ قلّل عناصرها",
          "‏`Column` ممنوعة مع القوائم؛ استخدم `Row`",
          "العمود يمنح القائمة ارتفاعًا لا نهائيًا وهي تحتاج حدًا أقصى؛ غلّفها بـ`Expanded` أو اجعل الشاشة قائمة واحدة",
          "أضف `shrinkWrap` دائمًا بلا تفكير في الأداء",
        ],
        optionsEn: [
          "The list is too long; reduce its items",
          "Column is forbidden with lists; use Row",
          "The column grants the list infinite height while it needs a maximum bound; wrap it in Expanded or make the screen one list",
          "Always add shrinkWrap without considering performance",
        ],
        answer: 2,
        explanationAr:
          "القابل للتمرير يحتاج حدًا أقصى في اتجاه تمريره. ‏`Expanded` يمنحه الباقي المحدود، أو قائمة واحدة تمرّر العنوان مع المحتوى؛ و`shrinkWrap` حل أخير مكلف أداءً.",
        explanationEn:
          "A scrollable needs a maximum bound in its scroll direction. Expanded grants it the bounded remainder, or one list scrolls title with content; shrinkWrap is a costly last resort.",
      },
      {
        questionAr:
          "مكون بطاقة يجب أن يعرض عمودًا واحدًا في درج جانبي ضيق وثلاثة في الشاشة الكاملة على الجهاز نفسه. ما الأداة الصحيحة؟",
        questionEn:
          "A card component must show one column in a narrow side drawer and three full-screen on the same device. Which is the right tool?",
        optionsAr: [
          "‏`LayoutBuilder` يقرأ قيود المساحة الممنوحة فعليًا في كل موضع",
          "‏`MediaQuery` لعرض الشاشة الكلي دائمًا",
          "فحص نوع الجهاز هاتفًا أم لوحيًا",
          "أبعاد ثابتة متوسطة تناسب الموضعين تقريبًا",
        ],
        optionsEn: [
          "LayoutBuilder reading the actually granted space constraints in each placement",
          "MediaQuery for total screen width always",
          "Checking device type, phone or tablet",
          "Fixed medium dimensions roughly suiting both placements",
        ],
        answer: 0,
        explanationAr:
          "السؤال عن المساحة الممنوحة لهذا الودجت لا عن الشاشة؛ ‏`LayoutBuilder` يجيب في كل حاوية، بينما عرض الشاشة يكذب داخل الدرج الضيق.",
        explanationEn:
          "The question is space granted to this widget, not the screen; LayoutBuilder answers in every container, while screen width lies inside the narrow drawer.",
      },
      {
        questionAr:
          "ما الفرق العملي بين `Expanded` و`Flexible` لابن داخل `Row`؟",
        questionEn:
          "What is the practical difference between Expanded and Flexible for a child inside a Row?",
        optionsAr: [
          "لا فرق؛ اسمان لشيء واحد",
          "‏`Expanded` للعمود و`Flexible` للصف فقط",
          "‏`Flexible` أسرع دائمًا فيجب تفضيله",
          "‏`Expanded` يجبر الابن على ملء حصته كاملة، و`Flexible` يسمح له بأن يكون أصغر حتى حد الحصة",
        ],
        optionsEn: [
          "No difference; two names for one thing",
          "Expanded is for Column and Flexible only for Row",
          "Flexible is always faster so prefer it",
          "Expanded forces the child to fill its share completely, Flexible allows it smaller up to the share limit",
        ],
        answer: 3,
        explanationAr:
          "الفرق في ملاءمة المرونة: ضيقة عند `Expanded` فتملأ الحصة، ومرخاة عند `Flexible` فيختار الابن حجمًا حتى الحصة. اختر بحسب هل تريد ملءًا أم حدًا أقصى.",
        explanationEn:
          "The difference is flex fit: tight for Expanded filling the share, loose for Flexible letting the child choose a size up to the share. Choose by whether you want filling or a maximum.",
      },
    ],
  },
  {
    slug: "flutter-material-theming",
    titleAr:
      "الثيمات و`Material 3`: من لون بذرة واحد إلى نظام تصميم متماسك بوضعين فاتح وداكن",
    titleEn:
      "Theming and Material 3: from one seed color to a coherent design system in light and dark",
    summaryAr:
      "التطبيق المحترف لا يلوّن كل ودجت على حدة؛ يبني نظام تصميم (`Design System`) من رموز (`Design Tokens`) تقوده السمة (`Theme`). نتعلم `Material 3` بوصفه الافتراضي الحالي، وتوليد `ColorScheme` كامل من لون بذرة (`Seed Color`) واحد بأدوار لونية دلالية، وضبط الخطوط عبر `TextTheme`، وبناء الوضع الداكن بوصفه مخططًا موازيًا لا ألوانًا مقلوبة، وتخصيص المكونات عبر سماتها الفرعية بدل تجاوز كل نسخة، وتوسيع السمة برموز خاصة عبر `ThemeExtension`. ونمر على `Cupertino` بوصفه لغة تصميم `iOS` ومتى تختاره أو تدمجه، مع انضباط الوصولية: تباين كافٍ وأهداف لمس ومقياس خط محترم.",
    summaryEn:
      "A professional app does not color each widget separately; it builds a design system from tokens driven by the theme. We learn Material 3 as the current default, generating a complete ColorScheme from one seed color with semantic color roles, setting typography through TextTheme, building dark mode as a parallel scheme rather than inverted colors, customizing components through their sub-themes instead of overriding every instance, and extending the theme with custom tokens via ThemeExtension. We pass over Cupertino as the iOS design language and when to choose or blend it, with accessibility discipline: sufficient contrast, touch targets and respected font scale.",
    duration: "115 دقيقة",
    source: "https://docs.flutter.dev/ui/design/material",
    prerequisitesAr: [
      "دروس الوحدة السابقة: الودجتات والحالة والتخطيط؛ السمة قيمة موروثة تُقرأ بالسياق كما تعلمت.",
      "المسار الموجّه: تخصص جوال بعد أول دورة برمجة؛ لا خبرة تصميم سابقة مطلوبة وإن نفعت.",
      "تطبيق يعمل تستطيع تبديل ثيمه وملاحظة انتشار التغيير عبر الشاشات.",
    ],
    prerequisitesEn: [
      "Previous lessons in this unit: widgets, state and layout; the theme is an inherited value read via context as you learned.",
      "Guided path: mobile specialization after a first programming course; no prior design experience required, though it helps.",
      "A running app whose theme you can switch and watch the change propagate across screens.",
    ],
    objectivesAr: [
      "توليد `ColorScheme` فاتح وداكن من لون بذرة واحد وفهم الأدوار اللونية الدلالية.",
      "ضبط `TextTheme` وربط كل نص بدوره الطباعي بدل أحجام مبعثرة في الشاشات.",
      "تخصيص المكونات عبر سماتها الفرعية (`AppBarTheme` و`CardTheme`...) بدل تجاوز كل نسخة.",
      "إضافة رموز تصميم خاصة عبر `ThemeExtension` مع دعم الانتقال بين الوضعين.",
      "الحكم على متى تستخدم `Material` أو `Cupertino` أو مزيجًا واعيًا منهما مع وصولية محترمة.",
    ],
    objectivesEn: [
      "Generate light and dark ColorSchemes from one seed color and understand semantic color roles.",
      "Set TextTheme and tie every text to its typographic role instead of scattered sizes across screens.",
      "Customize components through their sub-themes (AppBarTheme, CardTheme...) instead of overriding every instance.",
      "Add custom design tokens via ThemeExtension with support for switching between modes.",
      "Judge when to use Material, Cupertino or a conscious blend, with respected accessibility.",
    ],
    explanationAr: [
      "‏`Material 3` هو لغة تصميم `Google` الحالية والافتراضية في `Flutter` الحديث، وقلبه فكرة **الأدوار اللونية** (`Color Roles`) لا الألوان الخام: ‏`primary` للعناصر الأهم، و`onPrimary` لما يُكتب فوقه، و`surface` لخلفيات البطاقات والشاشات، و`onSurface` لنصوصها، و`error` و`onError`، وحاويات (`primaryContainer`) لتمييز أخف. حين تلوّن ودجتًا بدور لا بقيمة `Colors.blue` مباشرة، يستطيع الثيم إعادة تلوين التطبيق كله — وضع داكن، هوية علامة جديدة، تباين عالٍ — دون لمس شاشة واحدة. و`ColorScheme.fromSeed` يولّد المخطط الكامل المتناسق من لون بذرة واحد بخوارزمية لونية مدروسة تضمن علاقات تباين معقولة بين الأدوار وأزواجها، فتبدأ بهوية متماسكة بدل اختيار ثلاثين لونًا يدويًا يتصارع نصفها.",
      "الوضع الداكن ليس قلب ألوان: الأسطح الداكنة تحتاج درجات مختلفة، والألوان المشبعة على خلفية داكنة تؤذي العين وتفقد التباين، والظلال تختفي فيحل محلها تمييز سطحي بدرجات أفتح. لهذا تولّد مخططين من البذرة نفسها — `brightness: Brightness.light` و`Brightness.dark` — فيحصل كل وضع على درجاته المدروسة مع بقاء الهوية واحدة، ويختار `MaterialApp` بينهما بـ`themeMode` (نظام، فاتح، داكن) محترمًا تفضيل المستخدم افتراضيًا. والقاعدة الذهبية: لا لون خام في الشاشات؛ كل لون من `Theme.of(context).colorScheme` بدوره الدلالي، وكل نص من `textTheme` بدوره الطباعي (`headlineSmall` و`titleMedium` و`bodyLarge`...). عندها يصبح تغيير الهوية تعديلًا في ملف ثيم واحد، ويصبح الوضع الداكن مجانيًا تقريبًا بدل مشروع إعادة تلوين.",
      "تخصيص المكونات له مستويان يجب عدم خلطهما. مستوى **السمة الفرعية** (`Component Theme`): ‏`AppBarTheme` و`CardTheme` و`ElevatedButtonThemeData` و`InputDecorationTheme` تضبط شكل كل نسخ المكون في التطبيق من مكان واحد — نصف قطر الحواف، الحشو، الارتفاع. ومستوى **النسخة الواحدة**: تجاوز محلي لزر بعينه يختلف لسبب دلالي. الخطأ الشائع قلب المستويين: تزيين كل بطاقة يدويًا في عشر شاشات ثم اكتشاف أن تغيير نصف القطر مشروع بحث واستبدال. وحين تحتاج رموزًا لا يعرفها `Material` — لون نجاح، تدرج علامة، مسافات معيارية — فـ`ThemeExtension` يضيفها إلى `ThemeData` نفسه مع `copyWith` و`lerp` للانتقال السلس بين الوضعين، فتقرأها الشاشات من السياق كأي دور رسمي. هكذا تنمو السمة إلى نظام تصميم خاص بمنتجك دون مغادرة آلية الإطار.",
      "أما `Cupertino` فهي لغة تصميم `iOS` بمكوناتها (`CupertinoButton` و`CupertinoNavigationBar` ومفاتيحها وحركاتها)، و`Flutter` يوفرها كاملة. القرار ليس تقنيًا بل منتجي: تطبيق يستهدف جمهور `iOS` بتوقعات أصلية صارمة قد يختارها أو يكيّف مكونات حساسة للمنصة (`Switch.adaptive` وأمثاله)، بينما أغلب المنتجات متعددة المنصات تختار `Material` هوية واحدة متماسكة على الجميع — وهو اختيار مقبول ومألوف على `iOS` أيضًا لتطبيقات العلامات. ما لا يصح هو الخلط العشوائي: شريط `Material` وزر `Cupertino` وحوار ثالث بلا منطق. وفوق كل ذلك الوصولية ليست زينة: تباين نص لا يقل عن 4.5:1 للنص العادي، وأهداف لمس لا تقل عن 48 بكسل، وعدم نقل المعلومة باللون وحده، واحترام مقياس خط النظام. مخطط البذرة يساعدك على التباين لكنه لا يعفيك من فحص تركيباتك الخاصة.",
    ],
    explanationEn: [
      "Material 3 is Google's current design language and the default in modern Flutter, and its heart is **color roles**, not raw colors: primary for the most important elements, onPrimary for what is written on it, surface for card and screen backgrounds, onSurface for their text, error and onError, and containers (primaryContainer) for softer emphasis. When you color a widget by role rather than a direct Colors.blue value, the theme can recolor the whole app—dark mode, new brand identity, high contrast—without touching one screen. ColorScheme.fromSeed generates the complete harmonious scheme from one seed color with a considered color algorithm guaranteeing reasonable contrast relations between roles and their pairs, so you start with a coherent identity instead of hand-picking thirty colors half of which clash.",
      "Dark mode is not color inversion: dark surfaces need different tones, saturated colors on dark backgrounds hurt the eye and lose contrast, and shadows vanish replaced by tonal surface distinction. Hence you generate two schemes from the same seed—brightness: Brightness.light and Brightness.dark—so each mode gets its considered tones while identity stays one, and MaterialApp chooses between them via themeMode (system, light, dark), respecting user preference by default. The golden rule: no raw color in screens; every color from Theme.of(context).colorScheme by semantic role, and every text from textTheme by typographic role (headlineSmall, titleMedium, bodyLarge...). Then changing identity is an edit in one theme file, and dark mode is nearly free instead of a recoloring project.",
      "Component customization has two levels not to confuse. The **component theme** level: AppBarTheme, CardTheme, ElevatedButtonThemeData and InputDecorationTheme set the shape of every instance of a component app-wide from one place—corner radius, padding, elevation. And the **single instance** level: a local override for one specific button differing for a semantic reason. The common error inverts the levels: decorating every card manually across ten screens, then discovering that changing the radius is a search-and-replace project. When you need tokens Material does not know—success color, brand gradient, standard spacings—ThemeExtension adds them to ThemeData itself with copyWith and lerp for smooth mode transitions, so screens read them from context like any official role. Thus the theme grows into your product's own design system without leaving the framework's mechanism.",
      "Cupertino, meanwhile, is the iOS design language with its components (CupertinoButton, CupertinoNavigationBar, its switches and motions), provided completely by Flutter. The decision is not technical but product: an app targeting an iOS audience with strict native expectations may choose it or adapt platform-sensitive components (Switch.adaptive and kin), while most cross-platform products choose Material as one coherent identity for everyone—an accepted, familiar choice on iOS too for brand apps. What is wrong is random mixing: a Material bar, a Cupertino button and a third-style dialog without logic. Above all, accessibility is not decoration: text contrast at least 4.5:1 for normal text, touch targets at least 48px, never conveying information by color alone, and respecting system font scale. The seed scheme helps with contrast but does not exempt you from checking your own combinations.",
    ],
    sections: [
      {
        title: {
          ar: "من بذرة واحدة إلى مخططين: فاتح وداكن بهوية واحدة",
          en: "From one seed to two schemes: light and dark with one identity",
        },
        paragraphs: {
          ar: [
            "ابدأ بلون علامتك بذرةً، ودع `ColorScheme.fromSeed` يشتق الأدوار كلها للوضعين. ستحصل على `primary` وحاويته، وأسطح بدرجاتها، وألوان ثانوية وثالثية متناغمة، وأزواج `on*` مضمونة التباين المعقول. إن احتجت ضبطًا دقيقًا لاحقًا، عدّل دورًا بعينه بـ`copyWith` على المخطط المولّد بدل بناء مخطط يدوي كامل يفقد التناغم. واربط `themeMode` بتفضيل النظام افتراضيًا مع خيار يدوي في الإعدادات يحفظه التطبيق؛ فرض الوضع الفاتح على مستخدم اختار الداكن في نظامه إزعاج مجاني.",
            "لاحظ في المثال أن الشاشة لا تعرف أي لون خام: الخلفية `surface`، والبطاقة حاوية، والنص فوقها زوجها الدلالي، والزر `primary`. بدّل البذرة أو الوضع وستعيد الشاشة تلوين نفسها كاملة دون تعديل سطر فيها. هذه هي القيمة العملية للأدوار: قرار الهوية مركزي، والشاشات تصف المعنى لا المظهر الخام.",
          ],
          en: [
            "Start with your brand color as seed, and let ColorScheme.fromSeed derive all roles for both modes. You get primary and its container, surfaces in their tones, harmonious secondary and tertiary colors, and on* pairs with reasonable guaranteed contrast. If you later need fine tuning, adjust one specific role via copyWith on the generated scheme instead of building a fully manual scheme losing harmony. Tie themeMode to system preference by default with a manual option in settings the app persists; forcing light mode on a user who chose dark system-wide is gratuitous annoyance.",
            "Notice in the example that the screen knows no raw color: background surface, card a container, text on it its semantic pair, button primary. Change the seed or the mode and the screen recolors itself completely without editing a line in it. That is the practical value of roles: identity decisions are central, screens describe meaning not raw appearance.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

ThemeData buildTheme(Brightness brightness) {
  final scheme = ColorScheme.fromSeed(
    seedColor: const Color(0xFF0E7C66), // بذرة العلامة
    brightness: brightness,
  );
  return ThemeData(
    colorScheme: scheme,
    // Material 3 افتراضي في Flutter الحالي؛
    // يُذكر صراحة هنا للوضوح.
    useMaterial3: true,
  );
}

class ThemedApp extends StatelessWidget {
  const ThemedApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: buildTheme(Brightness.light),
      darkTheme: buildTheme(Brightness.dark),
      themeMode: ThemeMode.system, // احترم المستخدم
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final text = Theme.of(context).textTheme;
    return Scaffold(
      backgroundColor: scheme.surface,
      body: Center(
        child: Card(
          color: scheme.primaryContainer,
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'Welcome back',
                  style: text.headlineSmall?.copyWith(
                    color: scheme.onPrimaryContainer,
                  ),
                ),
                const SizedBox(height: 12),
                FilledButton(
                  onPressed: () {},
                  child: const Text('Continue learning'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "بذرة علامة واحدة تولّد مخططي الفاتح والداكن، والشاشة تلوّن بالأدوار الدلالية فقط فتتبدل هويتها ووضعها دون تعديلها.",
            en: "One flag seed generates light and dark schemes, and the screen colors by semantic roles only, so its identity and mode switch without editing it.",
          },
          expectedOutput: `Light mode: pale teal container, dark text, teal button.
System dark mode: deep teal container, light text,
same layout and identity, zero screen changes.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا لون خام في الشاشات",
            en: "Tip: no raw colors in screens",
          },
          body: {
            ar: "ابحث في شيفرتك عن `Colors.` وقيم `Color(0x...)` خارج ملف الثيم؛ كل نتيجة دين سيظهر عند الوضع الداكن أو تغيير الهوية. استبدلها بدور دلالي من `colorScheme`.",
            en: "Search your code for Colors. and Color(0x...) values outside the theme file; each hit is debt surfacing at dark mode or identity change. Replace it with a semantic role from colorScheme.",
          },
        },
      },
      {
        title: {
          ar: "الخطوط وتخصيص المكونات: قرار واحد في مكان واحد",
          en: "Typography and component customization: one decision in one place",
        },
        paragraphs: {
          ar: [
            "‏`TextTheme` سلّم أدوار طباعية: عناوين عرض (`display`) وعناوين (`headline`) وعناوين فرعية (`title`) ونصوص (`body`) وتسميات (`label`) بدرجات كبيرة ومتوسطة وصغيرة. حين تربط كل نص بدوره، يصبح ضبط عائلة الخط وأوزانه وأحجامه قرارًا واحدًا، ويتناسق التطبيق كله، ويحترم مقياس خط المستخدم تلقائيًا لأن الأدوار نسبية. الخط المخصص يُسجَّل في `pubspec.yaml` ويُشار إليه بـ`fontFamily` في الثيم، مع انتباه خاص للعربية: اختر عائلة تدعم العربية والإنجليزية معًا أو حدّد بدائل (`fontFamilyFallback`) حتى لا تظهر حروف بصناديق أو بخط غريب عن الهوية، واختبر الاتجاهين `RTL` و`LTR` معًا.",
            "وتخصيص المكونات بسماتها الفرعية يجعل الهوية متسقة: كل البطاقات بنصف القطر نفسه، وكل الحقول بحدودها وحشوها، وكل الأزرار بشكلها. ضع هذه القرارات في دالة بناء الثيم، واترك التجاوز المحلي للاستثناء الدلالي الموثق. وحين يتكرر تجاوز محلي في ثلاث شاشات، فهو قرار ثيم لم يُتخذ بعد؛ ارفعه إلى السمة الفرعية. المثال يضبط خطوطًا وبطاقات وأزرارًا وحقولًا من مكان واحد، وسترى الشاشات تستعملها دون أي تزيين محلي.",
          ],
          en: [
            "TextTheme is a ladder of typographic roles: display, headline, title, body and label in large, medium and small grades. Tying every text to its role makes font family, weights and sizes one decision, harmonizes the whole app, and respects user font scale automatically because roles are relative. A custom font registers in pubspec.yaml and is referenced by fontFamily in the theme, with special care for Arabic: choose a family supporting Arabic and English together or specify fontFamilyFallback so letters do not appear as boxes or in an off-identity font, and test RTL and LTR together.",
            "Customizing components via their sub-themes makes identity consistent: all cards with the same radius, all fields with their borders and padding, all buttons with their shape. Put these decisions in the theme-building function, leaving local override for the documented semantic exception. When a local override repeats across three screens, it is a theme decision not yet taken; lift it into the sub-theme. The example sets typography, cards, buttons and fields from one place, and screens use them with no local decoration.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

ThemeData buildBrandedTheme(Brightness brightness) {
  final scheme = ColorScheme.fromSeed(
    seedColor: const Color(0xFF0E7C66),
    brightness: brightness,
  );
  return ThemeData(
    colorScheme: scheme,
    // عائلة واحدة للعربية واللاتينية مع بديل صريح.
    fontFamily: 'IBMPlexSansArabic',
    fontFamilyFallback: const ['Roboto', 'sans-serif'],
    textTheme: const TextTheme(
      headlineSmall: TextStyle(fontSize: 24, fontWeight: FontWeight.w700),
      titleMedium: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
      bodyLarge: TextStyle(fontSize: 16, height: 1.5),
      bodyMedium: TextStyle(fontSize: 14, height: 1.45),
    ),
    cardTheme: CardThemeData(
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: scheme.outlineVariant),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(0, 48), // هدف لمس
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: scheme.surfaceContainerHighest,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide.none,
      ),
    ),
  );
}`,
          explanation: {
            ar: "خط عربي/لاتيني واحد ببدائل صريحة، وسلّم أدوار طباعية، وبطاقات وأزرار وحقول مضبوطة مركزيًا بهدف لمس لا يقل عن 48.",
            en: "One Arabic/Latin family with explicit fallbacks, a typographic role ladder, and centrally set cards, buttons and fields with touch targets of at least 48.",
          },
          expectedOutput: `Every card, button and field shares radius and shape.
Changing the radius later is one edit in this function,
not a search across screens.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خط بلا عربية يكسر الهوية صامتًا",
            en: "Warning: a font without Arabic silently breaks identity",
          },
          body: {
            ar: "عائلة خط لاتينية فقط تجعل العربية تظهر بخط نظام مختلف الوزن والروح، أو بصناديق في أسوأ الحالات. اختر عائلة ثنائية اللغة أو بدائل معلنة، واختبر شاشة عربية كاملة قبل اعتماد الخط.",
            en: "A Latin-only font family makes Arabic render in a system font of different weight and spirit, or boxes at worst. Choose a bilingual family or declared fallbacks, and test a full Arabic screen before adopting the font.",
          },
        },
      },
      {
        title: {
          ar: "رموز خاصة و`Cupertino`: توسيع النظام وحدود الخلط",
          en: "Custom tokens and Cupertino: extending the system and mixing limits",
        },
        paragraphs: {
          ar: [
            "حين يحتاج منتجك لون نجاح أو تحذير أو تدرج علامة أو مسافات معيارية، لا تنثر ثوابت عامة في الشيفرة؛ أضفها رموزًا إلى الثيم عبر `ThemeExtension`. تعرّف صنفًا يرثها بحقولك، وتنفّذ `copyWith` للنسخ المعدّل و`lerp` للانتقال السلس بين ثيمين (عند تبديل الوضع مثلًا)، ثم تسجّل نسخة فاتحة وأخرى داكنة في `extensions` داخل `ThemeData`، وتقرأها الشاشات بـ`Theme.of(context).extension<...>()`. هكذا تسافر رموزك مع الثيم نفسه: تبديل الوضع يبدلها، واختبار ودجت بثيم خاص يضبطها، ولا ثوابت عالمية تتسرب. هذا هو الفرق بين «ألوان في ملف» ونظام تصميم حقيقي.",
            "و`Cupertino` قرار منتج واعٍ: إما هوية `Material` واحدة على كل المنصات، أو تكييف مكونات حساسة للمنصة بصيغ `adaptive`، أو تجربة `Cupertino` كاملة لجمهور `iOS` صارم التوقع. الجدول يلخص القرار، والمثال يبني امتداد رموز نجاح ومسافات يقرأه ودجت من السياق. وتذكّر الوصولية في كل اختيار: لون النجاح وحده لا ينقل المعنى؛ أضف أيقونة أو نصًا، وافحص تباين رموزك الخاصة في الوضعين كما تفحص الأدوار الرسمية.",
          ],
          en: [
            "When your product needs a success or warning color, a brand gradient or standard spacings, do not scatter global constants through code; add them as tokens to the theme via ThemeExtension. Define a class extending it with your fields, implement copyWith for modified copies and lerp for smooth transition between two themes (mode switching, say), register a light and a dark instance in ThemeData extensions, and screens read them via Theme.of(context).extension<...>(). Thus your tokens travel with the theme itself: mode switching swaps them, widget tests with a custom theme set them, and no global constants leak. That is the difference between 'colors in a file' and a real design system.",
            "Cupertino is a conscious product decision: either one Material identity across platforms, or adapting platform-sensitive components with adaptive variants, or a full Cupertino experience for a strict-expectation iOS audience. The table summarizes the decision, and the example builds a success-and-spacing token extension a widget reads from context. Remember accessibility in every choice: success color alone does not convey meaning; add an icon or text, and check your custom tokens' contrast in both modes as you check official roles.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

// رموز تصميم مخصصة تسافر مع السمة.
@immutable
class AppTokens extends ThemeExtension<AppTokens> {
  const AppTokens({required this.success, required this.pagePadding});
  final Color success;
  final double pagePadding;

  @override
  AppTokens copyWith({Color? success, double? pagePadding}) {
    return AppTokens(
      success: success ?? this.success,
      pagePadding: pagePadding ?? this.pagePadding,
    );
  }

  @override
  AppTokens lerp(AppTokens? other, double t) {
    if (other == null) return this;
    return AppTokens(
      success: Color.lerp(success, other.success, t)!,
      pagePadding: pagePadding + (other.pagePadding - pagePadding) * t,
    );
  }
}

const lightTokens = AppTokens(
  success: Color(0xFF1B7A43),
  pagePadding: 20,
);
const darkTokens = AppTokens(
  success: Color(0xFF4CC38A),
  pagePadding: 20,
);

class SuccessBanner extends StatelessWidget {
  const SuccessBanner({super.key, required this.message});
  final String message;

  @override
  Widget build(BuildContext context) {
    final tokens = Theme.of(context).extension<AppTokens>()!;
    return Padding(
      padding: EdgeInsets.all(tokens.pagePadding),
      child: Row(
        children: [
          Icon(Icons.check_circle, color: tokens.success),
          const SizedBox(width: 8),
          // أيقونة ونص: المعنى لا يركب اللون وحده أبدًا.
          Expanded(child: Text(message)),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "رموز نجاح ومسافة تسافر مع الثيم بنسختين فاتحة وداكنة وانتقال سلس، وتُقرأ من السياق كأي دور رسمي، والمعنى بأيقونة ونص لا بلون وحده.",
            en: "Success and spacing tokens travel with the theme in light and dark instances with smooth transition, read from context like any official role, meaning carried by icon and text not color alone.",
          },
          expectedOutput: `Register lightTokens/darkTokens in ThemeData.extensions.
Switching mode swaps the success shade automatically;
the banner code never changes.`,
        },
        table: {
          title: {
            ar: "جدول قرار: `Material` أم `Cupertino` أم تكييف؟",
            en: "Decision table: Material, Cupertino, or adaptive?",
          },
          headers: {
            ar: ["السياق", "الاختيار", "المكسب", "الثمن"],
            en: ["Context", "Choice", "Gain", "Price"],
          },
          rows: [
            {
              cellsAr: [
                "منتج متعدد المنصات بهوية علامة",
                "`Material 3` على الجميع",
                "اتساق واحد وصيانة أبسط",
                "ليس مظهر `iOS` الأصلي حرفيًا",
              ],
              cellsEn: [
                "Cross-platform product with brand identity",
                "Material 3 everywhere",
                "One consistency, simpler maintenance",
                "Not literally the native iOS look",
              ],
            },
            {
              cellsAr: [
                "جمهور `iOS` صارم التوقع الأصلي",
                "`Cupertino` أو تكييف واسع",
                "ألفة أصلية كاملة",
                "هويتان وصيانة مضاعفة",
              ],
              cellsEn: [
                "Strict native-expectation iOS audience",
                "Cupertino or broad adaptation",
                "Full native familiarity",
                "Two identities, doubled maintenance",
              ],
            },
            {
              cellsAr: [
                "مكونات حساسة للمنصة فقط",
                "صيغ `adaptive` للمفاتيح والحوارات",
                "ألفة حيث تهم، هوية حيث لا تهم",
                "قرار لكل مكون يجب توثيقه",
              ],
              cellsEn: [
                "Only platform-sensitive components",
                "Adaptive variants for switches/dialogs",
                "Familiarity where it matters, identity elsewhere",
                "A documented decision per component",
              ],
            },
            {
              cellsAr: [
                "رموز لا يعرفها `Material`",
                "`ThemeExtension`",
                "نظام تصميم خاص داخل آلية الثيم",
                "شيفرة `copyWith` و`lerp` إضافية",
              ],
              cellsEn: [
                "Tokens Material does not know",
                "ThemeExtension",
                "Custom design system inside theme mechanism",
                "Extra copyWith and lerp code",
              ],
            },
            {
              cellsAr: [
                "خلط عشوائي بلا منطق",
                "مرفوض دائمًا",
                "لا مكسب",
                "تجربة مشوشة وصيانة مؤلمة",
              ],
              cellsEn: [
                "Random mixing without logic",
                "Always rejected",
                "No gain",
                "Confused experience, painful maintenance",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الوصولية جزء من الثيم لا مرحلة لاحقة",
            en: "Note: accessibility is part of the theme, not a later phase",
          },
          body: {
            ar: "تباين 4.5:1 للنص العادي، وأهداف لمس 48 بكسل على الأقل، ومعنى لا يحمله اللون وحده، ومقياس خط محترم. افحصها عند بناء الثيم، فإصلاحها بعد انتشار الشاشات أغلى بكثير.",
            en: "Contrast 4.5:1 for normal text, touch targets of at least 48px, meaning never carried by color alone, and respected font scale. Check them when building the theme; fixing after screens spread costs far more.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ألوان خام متناثرة تنهار في الوضع الداكن",
          en: "Scattered raw colors collapsing in dark mode",
        },
        body: {
          ar: "‏`Colors.white` خلفية و`Colors.black` نصًا في عشر شاشات تعني وضعًا داكنًا أبيضَ مبهرًا أو نصًا مختفيًا. كل لون بدور دلالي من `colorScheme`، والخام محبوس في ملف الثيم فقط.",
          en: "Colors.white backgrounds and Colors.black text across ten screens mean a glaring white dark mode or vanishing text. Every color by semantic role from colorScheme, raw values imprisoned in the theme file only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "معلومة باللون وحده تخفي الخطر",
          en: "Information by color alone hiding danger",
        },
        body: {
          ar: "حقل خطأ يتلون أحمر فقط لا يراه مصاب عمى ألوان ولا قارئ شاشة. أضف أيقونة ونص خطأ صريحًا ووصفًا دلاليًا؛ الوصولية هنا أمان استخدام لا تجميل.",
          en: "An error field turning only red is invisible to color-blind users and screen readers. Add an icon, explicit error text and semantic description; accessibility here is usage safety, not decoration.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تجاوز كل نسخة بدل ضبط السمة الفرعية",
          en: "Overriding every instance instead of the sub-theme",
        },
        body: {
          ar: "تزيين كل بطاقة وزر يدويًا يجعل تغيير الهوية مشروع بحث واستبدال ويضمن انحراف نسخ منسية. اضبط السمة الفرعية مرة، واترك التجاوز المحلي لاستثناء دلالي موثق.",
          en: "Decorating every card and button manually makes identity change a search-and-replace project and guarantees forgotten drifting instances. Set the sub-theme once, leaving local override for documented semantic exceptions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ثيم علامة بوضعين من بذرة واحدة",
          en: "Exercise 1: a brand theme in two modes from one seed",
        },
        prompt: {
          ar: "ابنِ دالة ثيم تولّد مخططًا من لون بذرة تختاره للوضعين الفاتح والداكن، مع ضبط بطاقات وأزرار مركزيًا، وشاشة عرض لا تحتوي أي لون خام.",
          en: "Build a theme function generating a scheme from a seed color you choose for light and dark modes, with centrally set cards and buttons, and a showcase screen containing no raw color.",
        },
        requirements: {
          ar: [
            "بذرة واحدة للوضعين و`themeMode` يحترم النظام.",
            "لا `Colors.` ولا `Color(0x...)` في شاشة العرض إطلاقًا.",
            "بدّل وضع النظام وتحقق أن الشاشة تتبدل دون تعديلها.",
          ],
          en: [
            "One seed for both modes and themeMode respecting the system.",
            "No Colors. and no Color(0x...) in the showcase screen at all.",
            "Switch the system mode and verify the screen follows without editing it.",
          ],
        },
        hint: {
          ar: "ابحث نصيًا في ملف الشاشة عن `Colors.` بعد الانتهاء؛ يجب أن تكون النتيجة صفرًا.",
          en: "Text-search the screen file for Colors. when done; the result must be zero.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

ThemeData brandTheme(Brightness brightness) {
  final scheme = ColorScheme.fromSeed(
    seedColor: const Color(0xFF5B4CAD),
    brightness: brightness,
  );
  return ThemeData(
    colorScheme: scheme,
    cardTheme: CardThemeData(
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(0, 48),
      ),
    ),
  );
}

class Showcase extends StatelessWidget {
  const Showcase({super.key});

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Scaffold(
      backgroundColor: scheme.surface,
      body: Center(
        child: Card(
          color: scheme.secondaryContainer,
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'Seed to system',
                  style: TextStyle(color: scheme.onSecondaryContainer),
                ),
                const SizedBox(height: 12),
                FilledButton(
                  onPressed: () {},
                  child: const Text('Action'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "الهوية كلها في دالة الثيم والبذرة، والشاشة تصف أدوارًا دلالية فقط فتتبع الوضع والهوية تلقائيًا.",
            en: "Identity lives entirely in the theme function and seed; the screen describes semantic roles only, following mode and identity automatically.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: رموز تحذير عبر `ThemeExtension`",
          en: "Exercise 2: warning tokens via ThemeExtension",
        },
        prompt: {
          ar: "أضف إلى الثيم رمزي لون تحذير وخلفية تحذير بنسختين فاتحة وداكنة، وابنِ شريط تحذير يقرأهما من السياق مع أيقونة ونص.",
          en: "Add warning color and warning background tokens to the theme in light and dark instances, and build a warning banner reading them from context with icon and text.",
        },
        requirements: {
          ar: [
            "تنفيذ `copyWith` و`lerp` كاملين بلا اختصارات مكسورة.",
            "تسجيل النسختين في `extensions` لكل وضع.",
            "المعنى بأيقونة ونص، وفحص تباين الرمزين في الوضعين.",
          ],
          en: [
            "Complete copyWith and lerp implementations without broken shortcuts.",
            "Register both instances in extensions for each mode.",
            "Meaning via icon and text, and contrast of both tokens checked in both modes.",
          ],
        },
        hint: {
          ar: "‏`Color.lerp` يمزج اللونين أثناء الانتقال؛ لا تنسَ معالجة `other == null` بإعادة `this`.",
          en: "Color.lerp blends the two colors during transition; do not forget handling other == null by returning this.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

@immutable
class WarningTokens extends ThemeExtension<WarningTokens> {
  const WarningTokens({required this.warning, required this.warningBg});
  final Color warning;
  final Color warningBg;

  @override
  WarningTokens copyWith({Color? warning, Color? warningBg}) {
    return WarningTokens(
      warning: warning ?? this.warning,
      warningBg: warningBg ?? this.warningBg,
    );
  }

  @override
  WarningTokens lerp(WarningTokens? other, double t) {
    if (other == null) return this;
    return WarningTokens(
      warning: Color.lerp(warning, other.warning, t)!,
      warningBg: Color.lerp(warningBg, other.warningBg, t)!,
    );
  }
}

const lightWarning = WarningTokens(
  warning: Color(0xFF8A5A00),
  warningBg: Color(0xFFFFF3D6),
);
const darkWarning = WarningTokens(
  warning: Color(0xFFFFC95C),
  warningBg: Color(0xFF3A2E10),
);

class WarningBanner extends StatelessWidget {
  const WarningBanner({super.key, required this.message});
  final String message;

  @override
  Widget build(BuildContext context) {
    final tokens = Theme.of(context).extension<WarningTokens>()!;
    return Container(
      color: tokens.warningBg,
      padding: const EdgeInsets.all(12),
      child: Row(
        children: [
          Icon(Icons.warning_amber, color: tokens.warning),
          const SizedBox(width: 8),
          Expanded(child: Text(message)),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "رموز التحذير تسافر مع الثيم وتتبدل مع الوضع، والشريط يقرأها من السياق ويحمل المعنى بأيقونة ونص لا بلون وحده.",
            en: "Warning tokens travel with the theme and swap with mode; the banner reads them from context and carries meaning by icon and text, not color alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأدوار اللونية الدلالية لا الألوان الخام: الشاشات تصف المعنى والثيم يقرر المظهر.",
      "بذرة واحدة تولّد مخططين متناسقين للفاتح والداكن، والوضع الداكن مخطط موازٍ لا قلب ألوان.",
      "الخطوط أدوار طباعية والخط ثنائي اللغة للعربية والإنجليزية مع بدائل معلنة.",
      "تخصيص المكونات بسماتها الفرعية مركزيًا، والتجاوز المحلي استثناء دلالي موثق فقط.",
      "الرموز الخاصة عبر `ThemeExtension`، و`Cupertino` قرار منتج واعٍ، والوصولية جزء من الثيم.",
    ],
    takeawaysEn: [
      "Semantic color roles, not raw colors: screens describe meaning, the theme decides appearance.",
      "One seed generates two harmonious schemes for light and dark; dark mode is a parallel scheme, not inversion.",
      "Typography as roles, and a bilingual font for Arabic and English with declared fallbacks.",
      "Component customization centrally via sub-themes; local override only as a documented semantic exception.",
      "Custom tokens via ThemeExtension, Cupertino as a conscious product decision, accessibility part of the theme.",
    ],
    glossary: [
      {
        term: "Color Role",
        definition: {
          ar: "دور لوني: وظيفة دلالية للون مثل `primary` و`surface` بدل قيمة خام.",
          en: "Color role: a semantic function for color such as primary and surface instead of a raw value.",
        },
      },
      {
        term: "Seed Color",
        definition: {
          ar: "لون بذرة: لون واحد يولّد منه `ColorScheme.fromSeed` مخططًا كاملًا متناسقًا.",
          en: "Seed color: one color from which ColorScheme.fromSeed generates a complete harmonious scheme.",
        },
      },
      {
        term: "Design Token",
        definition: {
          ar: "رمز تصميم: قيمة معيارية مسماة (لون، مسافة، نصف قطر) يقودها الثيم مركزيًا.",
          en: "Design token: a named standard value (color, spacing, radius) driven centrally by the theme.",
        },
      },
      {
        term: "ThemeExtension",
        definition: {
          ar: "امتداد ثيم: آلية إضافة رموز خاصة إلى `ThemeData` تسافر معه وتتبدل مع الوضع.",
          en: "ThemeExtension: mechanism adding custom tokens to ThemeData that travel with it and swap with mode.",
        },
      },
      {
        term: "TextTheme",
        definition: {
          ar: "سمة نص: سلّم الأدوار الطباعية من `display` إلى `label` بدرجاتها.",
          en: "TextTheme: the ladder of typographic roles from display to label with their grades.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-material-theming-demo.dart
// Dart نقية: أدوار لونية من البذرة وفحوص تباين WCAG.

import 'dart:math';

class Rgb {
  const Rgb(this.r, this.g, this.b);
  final int r;
  final int g;
  final int b;

  Rgb mix(Rgb other, double t) => Rgb(
        (r + (other.r - r) * t).round(),
        (g + (other.g - g) * t).round(),
        (b + (other.b - b) * t).round(),
      );

  double get luminance {
    double channel(int v) {
      final s = v / 255.0;
      return s <= 0.03928 ? s / 12.92 : pow((s + 0.055) / 1.055, 2.4).toDouble();
    }

    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  }

  @override
  String toString() =>
      '#\${r.toRadixString(16).padLeft(2, '0')}'
      '\${g.toRadixString(16).padLeft(2, '0')}'
      '\${b.toRadixString(16).padLeft(2, '0')}';
}

double contrast(Rgb a, Rgb b) {
  final la = a.luminance;
  final lb = b.luminance;
  final hi = max(la, lb);
  final lo = min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

void report(String mode, Map<String, Rgb> roles) {
  print('$mode scheme from one seed:');
  roles.forEach((role, color) => print('  $role: $color'));
  final ratio = contrast(roles['onSurface']!, roles['surface']!);
  print('  onSurface/surface contrast: '
      '\${ratio.toStringAsFixed(2)}:1 '
      '(\${ratio >= 4.5 ? 'passes' : 'FAILS'} WCAG AA text)');
}

void main() {
  const seed = Rgb(14, 124, 102); // أخضر العلامة المزرق
  const white = Rgb(255, 255, 255);
  const black = Rgb(0, 0, 0);

  // رسم اشتقاق لوني: امزج البذرة نحو الأبيض/الأسود.
  final light = <String, Rgb>{
    'primary': seed,
    'onPrimary': white,
    'primaryContainer': seed.mix(white, 0.82),
    'onPrimaryContainer': seed.mix(black, 0.55),
    'surface': seed.mix(white, 0.96),
    'onSurface': seed.mix(black, 0.82),
  };
  final dark = <String, Rgb>{
    'primary': seed.mix(white, 0.45),
    'onPrimary': seed.mix(black, 0.70),
    'primaryContainer': seed.mix(black, 0.45),
    'onPrimaryContainer': seed.mix(white, 0.82),
    'surface': seed.mix(black, 0.88),
    'onSurface': seed.mix(white, 0.90),
  };

  report('light', light);
  report('dark', dark);
  print('same seed, parallel schemes: dark is not inverted light');
}`,
    quiz: [
      {
        questionAr:
          "شاشات مليئة بـ`Colors.white` و`Colors.black`، والوضع الداكن يظهر أبيض مبهرًا. ما الإصلاح الجذري؟",
        questionEn:
          "Screens are full of Colors.white and Colors.black, and dark mode appears glaring white. What is the root fix?",
        optionsAr: [
          "إضافة شرط وضع داكن في كل شاشة يبدل الألوان يدويًا",
          "استبدال الألوان الخام بأدوار دلالية من `colorScheme` كـ`surface` و`onSurface` وحبس الخام في ملف الثيم",
          "إلغاء الوضع الداكن من التطبيق",
          "جعل كل الشاشات داكنة دائمًا",
        ],
        optionsEn: [
          "Add a dark-mode condition in every screen swapping colors manually",
          "Replace raw colors with semantic roles from colorScheme such as surface and onSurface, imprisoning raw values in the theme file",
          "Remove dark mode from the app",
          "Make all screens always dark",
        ],
        answer: 1,
        explanationAr:
          "الأدوار الدلالية تجعل الثيم يعيد تلوين كل شيء مركزيًا في الوضعين. الشروط اليدوية في كل شاشة تضاعف الصيانة وتنسى مواضع حتمًا.",
        explanationEn:
          "Semantic roles let the theme recolor everything centrally in both modes. Manual conditions in every screen multiply maintenance and inevitably miss spots.",
      },
      {
        questionAr:
          "فريق يريد تغيير نصف قطر حواف كل البطاقات، فوجد التزيين مكررًا يدويًا في عشر شاشات. ما الدرس والإصلاح؟",
        questionEn:
          "A team wants to change every card's corner radius and found decoration repeated manually across ten screens. Lesson and fix?",
        optionsAr: [
          "بحث واستبدال أسرع في كل مرة",
          "توثيق الرقم في ويكي الفريق",
          "منع تغيير التصميم مستقبلًا",
          "ضبط `CardTheme` مركزيًا في الثيم وإزالة التزيين المحلي إلا لاستثناء دلالي",
        ],
        optionsEn: [
          "Faster search-and-replace each time",
          "Document the number in the team wiki",
          "Forbid design changes in the future",
          "Set CardTheme centrally in the theme and remove local decoration except semantic exceptions",
        ],
        answer: 3,
        explanationAr:
          "قرارات المكون المتكررة مكانها سمته الفرعية في الثيم؛ التكرار اليدوي دين يظهر عند أول تغيير هوية ويضمن انحراف نسخ منسية.",
        explanationEn:
          "Repeated component decisions belong in its sub-theme; manual repetition is debt surfacing at the first identity change and guaranteeing drifting forgotten instances.",
      },
      {
        questionAr:
          "منتج يحتاج لون نجاح ومسافة صفحة معيارية لا يعرفهما `Material`. أين يعيشان؟",
        questionEn:
          "A product needs a success color and standard page spacing that Material does not know. Where do they live?",
        optionsAr: [
          "ثوابت عامة في ملف أدوات يستورده الجميع",
          "رموز عبر `ThemeExtension` بنسختين فاتحة وداكنة تُقرأ من السياق",
          "قيم خام مكررة في كل شاشة تحتاجها",
          "في `SharedPreferences` يقرأها كل ودجت",
        ],
        optionsEn: [
          "Global constants in a utilities file everyone imports",
          "Tokens via ThemeExtension in light and dark instances read from context",
          "Raw values repeated in every screen needing them",
          "In SharedPreferences read by every widget",
        ],
        answer: 1,
        explanationAr:
          "الرموز الخاصة تسافر مع الثيم عبر الامتداد فتتبدل مع الوضع وتُضبط في الاختبارات، بدل ثوابت عالمية لا تعرف الوضع ولا السياق.",
        explanationEn:
          "Custom tokens travel with the theme via the extension, swapping with mode and settable in tests, instead of global constants knowing neither mode nor context.",
      },
      {
        questionAr:
          "حقل إدخال خاطئ يتلون إطاره أحمر فقط دون أي نص أو أيقونة. ما المشكلة الأهم؟",
        questionEn:
          "An invalid input field only turns its border red with no text or icon. What is the most important problem?",
        optionsAr: [
          "اللون الأحمر غير متناسق مع البذرة",
          "المعلومة محمولة باللون وحده فتغيب عن مصابي عمى الألوان وقارئات الشاشة؛ يلزم نص خطأ وأيقونة ووصف دلالي",
          "الإطار يحتاج سماكة أكبر فقط",
          "يجب استخدام لون `error` من المخطط وينتهي الأمر",
        ],
        optionsEn: [
          "The red clashes with the seed",
          "Information rides on color alone, absent for color-blind users and screen readers; error text, icon and semantic description are required",
          "The border only needs greater thickness",
          "Use the scheme error color and that suffices",
        ],
        answer: 2,
        explanationAr:
          "حتى مع لون الدور الصحيح، المعنى باللون وحده غير متاح. نص الخطأ الصريح والأيقونة والوصف الدلالي يجعلون الحالة مفهومة للجميع.",
        explanationEn:
          "Even with the correct role color, meaning by color alone is inaccessible. Explicit error text, icon and semantic description make the state understandable to everyone.",
      },
    ],
  },
];
