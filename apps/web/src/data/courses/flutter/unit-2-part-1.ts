import type { CourseLesson } from "@/data/course-types";

export const flutterUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "flutter-state-management-decision",
    titleAr:
      "إدارة الحالة في `Flutter`: من `setState` إلى قرار معماري بلا تعصب",
    titleEn:
      "State management in Flutter: from setState to an architectural decision without dogma",
    summaryAr:
      "افتتاحية الوحدة الثانية من دورة `Flutter`، وتفترض إتمام الوحدة الأولى كاملة (الودجتات والتخطيط والتنقل والثيمات) ضمن المسار الموجّه. نبدأ بالتمييز الذي يحسم معظم الجدل: الحالة العابرة (`Ephemeral State`) التي تخص ودجتًا واحدًا مقابل حالة التطبيق (`App State`) التي تتشاركها شاشات كثيرة وتحتاج مصدر حقيقة واحدًا. ثم نرسم حدود `setState` بصدق — أين يكفي تمامًا وأين يتحول إلى تمرير خصائص متسلسل (`Prop Drilling`) وإعادة بناء واسعة — ونقارن `Provider` و`Riverpod` و`Bloc`/`Cubit` بجدول قرار يربط الاختيار بشكل الفريق والتطبيق لا بالموضة، مع قاعدة عملية: ابدأ بالأبسط الذي يحل مشكلتك، واصعد فقط عندما تؤلمك حدوده فعلًا.",
    summaryEn:
      "The opener of Flutter Unit 2, assuming Unit 1 fully completed (widgets, layout, navigation, theming) in the guided path. We start with the distinction that settles most arguments: ephemeral state belonging to one widget versus app state shared across many screens needing a single source of truth. Then we draw setState's honest boundaries—where it is entirely enough and where it degenerates into prop drilling and broad rebuilds—and compare Provider, Riverpod, and Bloc/Cubit in a decision table tying the choice to team and app shape rather than fashion, with a practical rule: start with the simplest thing that solves your problem, and climb only when its limits actually hurt.",
    duration: "140 دقيقة",
    source: "https://docs.flutter.dev/data-and-backend/state-mgmt/options",
    prerequisitesAr: [
      "إتمام وحدة `Flutter` الأولى كاملة في المسار الموجّه: الودجتات ودورة حياتها والتخطيط والتنقل.",
      "إتقان `StatefulWidget` و`setState` و`BuildContext` من الوحدة الأولى، لأن هذا الدرس يرسم حدودها لا يعيد شرحها.",
      "يُفضّل إتمام دورة `REST/OpenAPI` قبل درس الشبكة لاحقًا في هذه الوحدة، لكنه ليس شرطًا لهذا الدرس.",
    ],
    prerequisitesEn: [
      "Flutter Unit 1 fully completed in the guided path: widgets, their lifecycle, layout, and navigation.",
      "Fluency with StatefulWidget, setState, and BuildContext from Unit 1, because this lesson draws their boundaries rather than re-teaching them.",
      "The REST/OpenAPI course is recommended before this unit's networking lesson, but is not required for this lesson.",
    ],
    objectivesAr: [
      "التمييز بين الحالة العابرة وحالة التطبيق وتصنيف أي حالة جديدة في ثوانٍ بأسئلة محددة.",
      "تحديد متى يكفي `setState` ومتى يصبح تمرير الخصائص وإعادة البناء الواسعة كلفة حقيقية.",
      "مقارنة `Provider` و`Riverpod` و`Bloc`/`Cubit` من حيث النموذج الذهني والاختبار وحجم الشيفرة النمطية.",
      "اختيار أداة إدارة حالة بحسب شكل الفريق والتطبيق بجدول قرار، وتبرير الاختيار دون تعصب.",
      "رفع الحالة إلى أقرب سلف مشترك (`Lifting State Up`) قبل اللجوء إلى أي مكتبة.",
    ],
    objectivesEn: [
      "Distinguish ephemeral from app state and classify any new piece of state in seconds with concrete questions.",
      "Identify when setState suffices and when prop drilling and broad rebuilds become a real cost.",
      "Compare Provider, Riverpod, and Bloc/Cubit on mental model, testability, and boilerplate volume.",
      "Choose a state-management tool by team and app shape using a decision table, justifying the choice without dogma.",
      "Lift state to the nearest common ancestor before reaching for any library.",
    ],
    explanationAr: [
      "كل واجهة في `Flutter` هي دالة في الحالة: `UI = f(state)`. حين تتغير الحالة تُعاد بناء الودجتات المتأثرة لتعكسها، والسؤال المعماري الوحيد هو: أين تعيش هذه الحالة، ومن يملك تغييرها، ومن يحتاج أن يعلم بتغيرها؟ وثائق `Flutter` الرسمية تقسم الحالة قسمين ينهيان معظم الحيرة. **الحالة العابرة** (`Ephemeral State`) تخص ودجتًا واحدًا ولا يحتاجها غيره: هل هذا القسم مطوي أم مفتوح، ما الصفحة الحالية في `PageView`، ما النص المحدد مؤقتًا قبل الإرسال. هذه تعيش في `State` الودجت نفسه وتتغير بـ`setState`، ولا مكتبة في العالم تحسّنها. **حالة التطبيق** (`App State`) تتشاركها أجزاء متباعدة: المستخدم المسجل، سلة الشراء، إعدادات اللغة والثيم، بيانات محملة من الشبكة تعرضها ثلاث شاشات. هذه تحتاج مالكًا واحدًا واضحًا ومصدر حقيقة واحدًا (`Single Source of Truth`)، وإلا انتهيت بنسخ متضاربة من الحقيقة نفسها في شاشات مختلفة، وهو أصل فئة كاملة من الأخطاء التي تبدو «عشوائية» وهي في الحقيقة تضارب نسخ.",
      "`setState` ليس عدوًا ولا مرحلة مخجلة؛ إنه الأداة الصحيحة داخل حدوده. حدوده تظهر في ثلاثة أعراض قابلة للقياس. الأول **تمرير الخصائص المتسلسل** (`Prop Drilling`): قيمة تولد في ودجت عالٍ وتحتاجها شاشة عميقة، فتمر عبر خمس طبقات وسيطة لا تستخدمها، وكل تعديل يلمس السلسلة كلها. الثاني **إعادة البناء الواسعة**: `setState` في ودجت أب كبير يعيد بناء شجرته الفرعية كلها، فإذا كانت الشجرة ثقيلة أو التغيير متكررًا (عدّاد كل ثانية، مؤشر تقدم) دفعت كلفة إعادة بناء لا تحتاجها أجزاء ثابتة. الثالث **تشتت منطق العمل**: حين تعيش قواعد مثل «لا يمكن إضافة عنصر مكرر إلى السلة» داخل ودجتات متعددة، يصبح المنطق غير قابل للاختبار دون تشغيل الواجهة، ويتكرر بصيغ متباينة. إذا لم تعانِ أيًا من الثلاثة فأنت لا تحتاج مكتبة بعد، واعتماد واحدة الآن كلفة تعلم وصيانة بلا مكسب. وإذا عانيت واحدًا منها في حالة تطبيق حقيقية، فقد حان وقت أداة تنقل الحالة خارج الودجتات إلى كائنات قابلة للاختبار وإعادة الاستخدام.",
      "المكتبات الثلاث الأشهر تجيب السؤال نفسه بثلاث فلسفات. **`Provider`** يبني على آلية `InheritedWidget` المدمجة: تضع `ChangeNotifier` فوق الشجرة، وتقرأه الودجتات بـ`context.watch` فتعاد بناءها عند `notifyListeners`، وتستدعي أفعاله بـ`context.read`. نموذجه الذهني قريب من `Flutter` نفسه، وشيفرته النمطية قليلة، وهو توصية الوثائق الرسمية كنقطة بداية. **`Riverpod`** — من مؤلف `Provider` نفسه — يعيد التصميم ليحرر الحالة من الشجرة: موفّرات (`Providers`) معلنة عالميًا لكن مقيدة النطاق بـ`ProviderScope`، آمنة النوع وقت الترجمة، قابلة للاختبار والاستبدال دون `BuildContext`، مع أدوات مدمجة للحالات غير المتزامنة مثل `AsyncValue`. ثمنه مفاهيم أكثر في البداية ومنحنى تعلم أشد. **`Bloc`** ونسخته المبسطة **`Cubit`** يفرضان تدفقًا أحادي الاتجاه صارمًا: أحداث (`Events`) تدخل، وحالات (`States`) غير قابلة للتعديل تخرج، والمنطق كله في كتلة (`Bloc`) منفصلة تمامًا عن الواجهة. `Cubit` يستبدل الأحداث بدوال تستدعيها مباشرة فيقلل الشيفرة النمطية. مكسب `Bloc` انضباط وقابلية تتبع ممتازة في الفرق الكبيرة والتطبيقات المعقدة، وثمنه شيفرة نمطية أكثر وصرامة قد تخنق تطبيقًا صغيرًا. لا واحدة «الأفضل» مطلقًا؛ كل واحدة مقايضة بين بساطة وصرامة وقابلية اختبار.",
      "القرار المهني إذن يبدأ من شكل المشكلة لا من حماس المجتمع. اسأل: كم شاشة تتشارك هذه الحالة؟ كم مطورًا سيعمل على الشيفرة، وهل يحتاج الفريق انضباطًا مفروضًا بالأداة أم يكفيه اتفاق؟ هل الحالة غالبها غير متزامنة من شبكة وقاعدة بيانات؟ هل ستختبر منطق العمل منفصلًا عن الواجهة؟ تطبيق فردي صغير بحالة مشتركة محدودة يزدهر بـ`Provider` أو حتى `ValueNotifier` مدمج. تطبيق متوسط ينمو وفريق صغير يريد أمان نوع واختبارًا سهلًا يجد في `Riverpod` توازنًا قويًا. منتج كبير بفرق متعددة وتدفقات حالة معقدة قابلة للتدقيق يبرر صرامة `Bloc`. والأهم من الاختيار نفسه: **افصل منطق العمل عن الودجتات** أيًا كانت الأداة، واجعل الحالة غير قابلة للتعديل العشوائي من كل مكان، ووثّق قرارك وسببه في مستودع المشروع حتى لا يعيد كل مطور جديد فتح المعركة. التعصب لأداة — أو احتقار `setState` — علامة هواية؛ المحترف يسمّي المقايضة ويختار بوعي ويستطيع الدفاع عن اختياره بأسطر قليلة.",
    ],
    explanationEn: [
      "Every Flutter interface is a function of state: `UI = f(state)`. When state changes, affected widgets rebuild to reflect it, and the only architectural question is: where does this state live, who may change it, and who needs to know? The official Flutter docs split state in two, ending most confusion. **Ephemeral state** belongs to one widget and nobody else needs it: whether this section is collapsed, the current page in a PageView, temporarily selected text before submitting. It lives in the widget's own State and changes via setState, and no library on earth improves it. **App state** is shared by distant parts: the signed-in user, the shopping cart, language and theme settings, network data shown on three screens. It needs one clear owner and a single source of truth, or you end with conflicting copies of the same truth on different screens—the root of a whole class of bugs that look 'random' but are really copy divergence.",
      "setState is neither an enemy nor an embarrassing phase; it is the right tool within its limits. Those limits appear as three measurable symptoms. First, **prop drilling**: a value born in a high widget is needed by a deep screen, passing through five intermediate layers that never use it, so every change touches the whole chain. Second, **broad rebuilds**: setState in a large parent rebuilds its entire subtree, so with a heavy tree or frequent changes (a per-second counter, a progress indicator) you pay rebuild cost for parts that never change. Third, **scattered business logic**: when rules like 'a duplicate item cannot enter the cart' live inside several widgets, the logic becomes untestable without running the UI and repeats in diverging forms. If you suffer none of the three, you do not need a library yet, and adopting one now is learning and maintenance cost without gain. If you suffer one of them in genuine app state, it is time for a tool that moves state out of widgets into testable, reusable objects.",
      "The three best-known libraries answer the same question with three philosophies. **Provider** builds on the built-in InheritedWidget mechanism: you place a ChangeNotifier above the tree, widgets read it with `context.watch` and rebuild on `notifyListeners`, and invoke its actions with `context.read`. Its mental model stays close to Flutter itself, boilerplate is low, and the official docs recommend it as a starting point. **Riverpod**—by Provider's own author—redesigns to free state from the tree: providers declared globally but scoped by ProviderScope, compile-time type-safe, testable and overridable without BuildContext, with built-in tools for asynchronous states such as AsyncValue. Its price is more concepts up front and a steeper learning curve. **Bloc** and its simplified sibling **Cubit** enforce strict unidirectional flow: events go in, immutable states come out, and all logic sits in a bloc fully separated from the UI; Cubit replaces events with directly called methods, cutting boilerplate. Bloc's gain is discipline and excellent traceability in large teams and complex apps; its price is more boilerplate and strictness that can suffocate a small app. None is 'the best' absolutely; each is a trade-off among simplicity, strictness, and testability.",
      "The professional decision therefore starts from problem shape, not community enthusiasm. Ask: how many screens share this state? How many developers will touch the code, and does the team need tool-enforced discipline or is convention enough? Is the state mostly asynchronous, from network and database? Will you test business logic apart from the UI? A small solo app with limited shared state thrives on Provider or even the built-in ValueNotifier. A growing medium app with a small team wanting type safety and easy testing finds a strong balance in Riverpod. A large product with multiple teams and complex, auditable state flows justifies Bloc's strictness. And more important than the choice itself: **separate business logic from widgets** whatever the tool, keep state from being mutated randomly from everywhere, and document your decision and its reason in the project repository so every new developer does not reopen the war. Dogma about a tool—or contempt for setState—is an amateur marker; the professional names the trade-off, chooses consciously, and can defend the choice in a few lines.",
    ],
    sections: [
      {
        title: {
          ar: "تصنيف الحالة ورفعها إلى أقرب سلف مشترك",
          en: "Classifying state and lifting it to the nearest common ancestor",
        },
        paragraphs: {
          ar: [
            "قبل أي مكتبة، جرّب أقدم تقنية في `Flutter` و`React` معًا: **رفع الحالة** (`Lifting State Up`). إذا احتاج ودجتان شقيقتان القيمة نفسها — حقل بحث وقائمة نتائج مثلًا — انقل الحالة إلى أبيهما المشترك الأقرب، ومرّر القيمة نزولًا ورد النداء (`Callback`) صعودًا. هذا يحل نسبة مدهشة من حالات «أحتاج إدارة حالة» دون أي تبعية، لأن الحالة المشتركة محليًا داخل شاشة واحدة ليست حالة تطبيق عالمية. القاعدة: ارفع الحالة إلى **أقرب** سلف مشترك لا إلى جذر التطبيق؛ فكلما ارتفعت أكثر اتسع نطاق إعادة البناء وازدادت الشيفرة ارتباطًا بلا داعٍ. وحين يصبح السلف المشترك بعيدًا جدًا — شاشات منفصلة في شجرة التنقل — فهذه إشارة صادقة أن الحالة أصبحت حالة تطبيق تستحق مالكًا خارج الودجتات.",
            "صنّف أي حالة جديدة بثلاثة أسئلة: هل يحتاجها ودجت آخر غير مالكها؟ هل يجب أن تنجو من إغلاق الشاشة وإعادة فتحها؟ هل هي مشتقة من حالة أخرى يمكن حسابها بدل تخزينها؟ «لا» ثلاث مرات تعني حالة عابرة تبقى في `setState`. «نعم» للأولى مع سلف مشترك قريب تعني رفع حالة. «نعم» مع مسافة بعيدة أو بقاء عبر الشاشات تعني حالة تطبيق لأداة مخصصة. أما الحالة المشتقة — مجموع السلة من عناصرها، عدد العناصر المحددة — فلا تخزّنها أبدًا نسخة ثانية؛ احسبها عند الحاجة أو عبر `getter`، لأن كل نسخة مخزنة من قيمة مشتقة هي وعد مستقبلي بعدم التزامن. هذا التصنيف الثلاثي، مطبقًا بصدق على كل حالة، يمنع التضخم المعماري الذي يبدأ عادة بوضع كل شيء — بما فيه طيّ قسم وفتحه — في مخزن عالمي واحد.",
          ],
          en: [
            "Before any library, try the oldest technique in both Flutter and React: **lifting state up**. If two sibling widgets need the same value—a search field and a results list, say—move the state to their nearest common parent, pass the value down and a callback up. This solves a surprising share of 'I need state management' cases with zero dependencies, because state shared locally inside one screen is not global app state. The rule: lift to the **nearest** common ancestor, not the app root; the higher it rises, the wider the rebuild scope and the more coupled the code for no reason. And when the common ancestor becomes very distant—separate screens in the navigation tree—that is an honest signal the state has become app state deserving an owner outside widgets.",
            "Classify any new state with three questions: does another widget besides its owner need it? Must it survive closing and reopening the screen? Is it derived from other state that could be computed instead of stored? Three 'no' answers mean ephemeral state staying in setState. 'Yes' to the first with a near common ancestor means lifting. 'Yes' with long distance or survival across screens means app state for a dedicated tool. Derived state—the cart total from its items, the count of selected items—never store as a second copy; compute it on demand or via a getter, because every stored copy of a derived value is a future promise of desynchronization. This three-way classification, applied honestly to every piece of state, prevents the architectural bloat that usually begins by putting everything—including a section's collapse toggle—into one global store.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Lifting state: search field + results share one parent.
// No library needed: the common ancestor is near.
class SearchScreen extends StatefulWidget {
  const SearchScreen({super.key});
  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  String _query = ''; // owned here, the nearest common ancestor

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        TextField(
          onChanged: (value) => setState(() => _query = value),
          decoration: const InputDecoration(hintText: 'Search courses'),
        ),
        Expanded(child: ResultsList(query: _query)),
      ],
    );
  }
}

class ResultsList extends StatelessWidget {
  const ResultsList({super.key, required this.query});
  final String query;
  @override
  Widget build(BuildContext context) =>
      Center(child: Text('Results for: \$query'));
}`,
          explanation: {
            ar: "الحالة المشتركة محليًا تعيش في الأب المشترك الأقرب: قيمة تنزل ورد نداء يصعد، دون مكتبة ودون مخزن عالمي.",
            en: "Locally shared state lives in the nearest common parent: value flows down, callback flows up, with no library and no global store.",
          },
          expectedOutput: `// Typing "dart" rebuilds SearchScreen; ResultsList shows:
// Results for: dart
// The query never leaves this screen: correctly not app state.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الحالة المشتقة تُحسب ولا تُخزّن",
            en: "Tip: derived state is computed, not stored",
          },
          body: {
            ar: "مجموع السلة وعدد العناصر المحددة ونسبة الإكمال كلها مشتقة من حالة أصلية واحدة. تخزينها نسخًا مستقلة يخلق مصادر حقيقة متنافسة تتضارب عند أول مسار تحديث منسي؛ احسبها بـ`getter` أو عند البناء وستبقى متزامنة بالتعريف.",
            en: "Cart totals, selected counts, and completion percentages are all derived from one original state. Storing them as independent copies creates competing sources of truth that diverge at the first forgotten update path; compute them via a getter or at build time and they stay synchronized by definition.",
          },
        },
      },
      {
        title: {
          ar: "الثلاثة الكبار عمليًا: `Provider` و`Riverpod` و`Cubit`",
          en: "The big three in practice: Provider, Riverpod, and Cubit",
        },
        paragraphs: {
          ar: [
            "انظر إلى المشكلة نفسها — عدّاد سلة مشترك — بثلاث أدوات لترى الفلسفة لا الشعارات. في `Provider` تكتب صنفًا يرث `ChangeNotifier`، تعدّل الحقول ثم تنادي `notifyListeners`، وتقرأ الودجتات بـ`context.watch<CartModel>()`. بسيط ومألوف، لكن الانضباط بيدك: لا شيء يمنع تعديل حقل دون إشعار، أو استدعاء `watch` في مكان خاطئ يسبب خطأ وقت تشغيل. في `Riverpod` تعلن `NotifierProvider` خارج الشجرة، وتقرأ بـ`ref.watch(cartProvider)` داخل `ConsumerWidget`، فيتحقق المترجم من الأنواع والوجود، وتستطيع في الاختبار استبدال الموفّر بقيمة وهمية دون بناء شجرة ودجتات. في `Cubit` تعلن حالة غير قابلة للتعديل وأفعالًا تنبعث منها حالات جديدة بـ`emit`، وتربط الواجهة بـ`BlocBuilder`، فيصبح كل انتقال حالة حدثًا صريحًا قابلًا للتسجيل والاختبار بمعزل كامل.",
            "لاحظ ما لا يتغير عبر الثلاثة: منطق العمل يعيش خارج الودجتات، والواجهة تقرأ حالة وتستدعي أفعالًا، والتدفق في اتجاه واحد من الفعل إلى الحالة إلى العرض. من يتقن هذا الفصل يستطيع الانتقال بين الأدوات في أيام؛ ومن يخلط المنطق بالودجتات لن تنقذه أي أداة. لاحظ أيضًا كلفة كل خيار في الشيفرة النمطية: `Provider` الأقل، و`Riverpod` متوسط مع أمان نوع أعلى، و`Cubit` أكثر بنية لكنه الأوضح تتبعًا. عند تقييم أي أداة جديدة مستقبلًا اسأل الأسئلة نفسها: أين تعيش الحالة؟ من يستطيع تغييرها؟ كيف تعلم الواجهة؟ كيف أختبر المنطق دون واجهة؟ إجاباتها تصنف الأداة فورًا مهما كان اسمها التسويقي.",
          ],
          en: [
            "Look at the same problem—a shared cart counter—through three tools to see philosophy, not slogans. In Provider you write a class extending ChangeNotifier, mutate fields then call `notifyListeners`, and widgets read with `context.watch<CartModel>()`. Simple and familiar, but discipline is on you: nothing prevents mutating a field without notifying, or calling watch in the wrong place causing a runtime error. In Riverpod you declare a NotifierProvider outside the tree and read with `ref.watch(cartProvider)` inside a ConsumerWidget, so the compiler verifies types and existence, and in tests you can override the provider with a fake without building a widget tree. In Cubit you declare immutable state and actions emitting new states with `emit`, binding the UI with BlocBuilder, so every state transition becomes an explicit event that can be logged and tested in complete isolation.",
            "Notice what does not change across the three: business logic lives outside widgets, the UI reads state and invokes actions, and flow runs one way from action to state to rendering. Whoever masters this separation can switch tools in days; whoever mixes logic into widgets will be saved by no tool. Notice also each option's boilerplate cost: Provider least, Riverpod medium with higher type safety, Cubit most structured but clearest to trace. When evaluating any future tool ask the same questions: where does state live? Who may change it? How does the UI learn? How do I test logic without UI? The answers classify the tool instantly whatever its marketing name.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// The same cart counter, three philosophies (stable public APIs).

// 1) Provider: ChangeNotifier above the tree.
class CartModel extends ChangeNotifier {
  int _count = 0;
  int get count => _count;
  void add() {
    _count++;
    notifyListeners(); // discipline is manual
  }
}
// Widget: context.watch<CartModel>().count
// Action: context.read<CartModel>().add()

// 2) Riverpod: provider outside the tree, type-safe.
class CartNotifier extends Notifier<int> {
  @override
  int build() => 0;
  void add() => state++;
}
final cartProvider =
    NotifierProvider<CartNotifier, int>(CartNotifier.new);
// Widget: ref.watch(cartProvider)
// Action: ref.read(cartProvider.notifier).add()

// 3) Cubit: immutable state, explicit transitions.
class CartCubit extends Cubit<int> {
  CartCubit() : super(0);
  void add() => emit(state + 1);
}
// Widget: BlocBuilder<CartCubit, int>(builder: (c, count) => ...)
// Action: context.read<CartCubit>().add()`,
          explanation: {
            ar: "المشكلة نفسها بثلاث فلسفات: إشعار يدوي في `Provider`، وموفّر آمن النوع خارج الشجرة في `Riverpod`، وانتقالات صريحة في `Cubit`؛ والفصل بين المنطق والواجهة ثابت في الثلاثة.",
            en: "The same problem in three philosophies: manual notification in Provider, a type-safe provider outside the tree in Riverpod, explicit transitions in Cubit; logic/UI separation constant across all three.",
          },
          expectedOutput: `// All three: tap "add" -> count 0 -> 1 -> 2, UI rebuilds.
// Difference is discipline, type safety, and testability,
// not what the user sees.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `ValueNotifier` المدمج يكفي أحيانًا",
            en: "Note: the built-in ValueNotifier sometimes suffices",
          },
          body: {
            ar: "لقيمة مشتركة بسيطة واحدة — ثيم التطبيق أو لغة الواجهة — قد يكفي `ValueNotifier` مع `ValueListenableBuilder` من مكتبة `Flutter` نفسها دون أي تبعية خارجية. لا تستورد مكتبة لإدارة قيمة واحدة؛ اصعد عندما تتعدد القيم المترابطة أو يتعقد منطق تغييرها.",
            en: "For one simple shared value—app theme or UI language—the built-in ValueNotifier with ValueListenableBuilder may suffice with no external dependency. Do not import a library to manage a single value; climb when values multiply and interrelate or their change logic grows complex.",
          },
        },
      },
      {
        title: {
          ar: "جدول القرار: الاختيار بحسب شكل الفريق والتطبيق",
          en: "The decision table: choosing by team and app shape",
        },
        paragraphs: {
          ar: [
            "الجدول التالي يترجم الفلسفات إلى قرارات. لاحظ أن كل صف يبدأ من سياق — حجم فريق، تعقيد تدفقات، حاجة اختبار — لا من تفضيل شخصي. تطبيقك الأول الذي تتعلم به يجب أن يكون بأبسط أداة تفهمها بعمق، لأنك تتعلم `Flutter` نفسه لا مكتبة فوقه؛ ولهذا توصي الوثائق الرسمية بـ`Provider` بداية. وحين ينمو التطبيق وتظهر آلام حقيقية — أخطاء وقت تشغيل من `context`، صعوبة اختبار، حالة غير متزامنة متشابكة — تصبح الهجرة إلى `Riverpod` أو `Bloc` قرارًا مبنيًا على ألم مقاس لا على مقال حماسي. الهجرة المبكرة جدًا تهدر التعلم، والمتأخرة جدًا تهدر إعادة الكتابة؛ والعلامة الفاصلة هي الأعراض الثلاثة من الشرح: تمرير متسلسل، إعادة بناء واسعة، منطق مشتت غير قابل للاختبار.",
            "مهما اخترت، احمِ قرارك بثلاثة انضباطات لا تفرضها أداة وحدها. أولًا **اتجاه واحد**: الواجهة تستدعي أفعالًا وتقرأ حالة، ولا تعدّل حقول الحالة مباشرة من الودجتات. ثانيًا **حدود واضحة**: لكل مجال — مصادقة، سلة، إعدادات — مالك حالة واحد، لا مخزن عالمي عملاق يخلط كل شيء في كائن واحد يعرفه الجميع ويعدّله الجميع. ثالثًا **توثيق القرار**: سجل قصير في المستودع (`docs/decisions`) يذكر الأداة والسبب والبدائل المرفوضة، فيتحول الجدل المستقبلي إلى مراجعة أسباب لا معركة أذواق. فرق كثيرة لا تفشل بسبب اختيار «خاطئ» بين الثلاثة، بل بسبب غياب هذه الانضباطات مع أي اختيار، أو بسبب خلط أداتين في التطبيق نفسه دون حدود فاصلة معلنة.",
          ],
          en: [
            "The table below translates philosophies into decisions. Notice every row starts from context—team size, flow complexity, testing needs—not personal preference. Your first learning app should use the simplest tool you understand deeply, because you are learning Flutter itself, not a library above it; hence the official docs recommend Provider as a start. When the app grows and real pains appear—runtime errors from context, hard testing, tangled asynchronous state—migrating to Riverpod or Bloc becomes a decision based on measured pain, not an enthusiastic article. Migrating too early wastes learning, too late wastes rewriting; the dividing marker is the three symptoms from the explanation: prop drilling, broad rebuilds, scattered untestable logic.",
            "Whatever you choose, protect the decision with three disciplines no tool enforces alone. First, **one direction**: the UI invokes actions and reads state, never mutating state fields directly from widgets. Second, **clear boundaries**: each domain—auth, cart, settings—has one state owner, not a giant global store mixing everything into one object everyone knows and everyone mutates. Third, **document the decision**: a short record in the repository (`docs/decisions`) naming the tool, the reason, and rejected alternatives, turning future debate into reviewing reasons rather than a taste war. Many teams fail not from a 'wrong' choice among the three, but from missing these disciplines under any choice, or from mixing two tools in one app without declared boundaries.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Selector: rebuild only when the slice you read changes.
// Provider example: badge rebuilds, the rest of the bar does not.
class CartBadge extends StatelessWidget {
  const CartBadge({super.key});

  @override
  Widget build(BuildContext context) {
    final count = context.select<CartModel, int>(
      (cart) => cart.count,
    );
    return Badge(
      label: Text('\$count'),
      child: const Icon(Icons.shopping_cart),
    );
  }
}

// Riverpod equivalent: ref.watch(cartProvider) already
// rebuilds only watchers of that provider.
// Bloc equivalent: BlocBuilder with buildWhen comparing
// the previous and current state slices.`,
          explanation: {
            ar: "المحددات (`Selectors`) تقصر إعادة البناء على الشريحة المقروءة فعلًا، فلا يدفع شريط علوي كامل ثمن تغير عدّاد صغير.",
            en: "Selectors confine rebuilds to the slice actually read, so a whole app bar does not pay for a small counter changing.",
          },
          expectedOutput: `// Adding an item rebuilds CartBadge only.
// Sibling widgets in the app bar are untouched.`,
        },
        table: {
          title: {
            ar: "جدول قرار إدارة الحالة",
            en: "State-management decision table",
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
                "حالة ودجت واحد أو شاشة واحدة",
                "`setState` ورفع الحالة",
                "صفر تبعيات وبساطة كاملة",
                "لا يصلح عبر شاشات متباعدة",
              ],
              cellsEn: [
                "One widget's or one screen's state",
                "setState and lifting state",
                "Zero dependencies, full simplicity",
                "Does not reach across distant screens",
              ],
            },
            {
              cellsAr: [
                "تطبيق صغير أو أول تطبيق، مطور فردي",
                "`Provider`",
                "نموذج ذهني قريب من `Flutter` وشيفرة نمطية قليلة",
                "انضباط يدوي وأخطاء `context` وقت التشغيل",
              ],
              cellsEn: [
                "Small or first app, solo developer",
                "Provider",
                "Mental model close to Flutter, low boilerplate",
                "Manual discipline, runtime context errors",
              ],
            },
            {
              cellsAr: [
                "تطبيق متوسط ينمو، حالة غير متزامنة كثيرة",
                "`Riverpod`",
                "أمان نوع واختبار واستبدال سهل وأدوات `AsyncValue`",
                "مفاهيم أكثر ومنحنى تعلم أشد في البداية",
              ],
              cellsEn: [
                "Growing medium app, much async state",
                "Riverpod",
                "Type safety, easy testing/overrides, AsyncValue tools",
                "More concepts, steeper initial learning curve",
              ],
            },
            {
              cellsAr: [
                "منتج كبير، فرق متعددة، تدفقات قابلة للتدقيق",
                "`Bloc`/`Cubit`",
                "انضباط مفروض وانتقالات صريحة قابلة للتتبع",
                "شيفرة نمطية أكثر وصرامة قد تخنق الصغير",
              ],
              cellsEn: [
                "Large product, multiple teams, auditable flows",
                "Bloc/Cubit",
                "Enforced discipline, explicit traceable transitions",
                "More boilerplate, strictness can suffocate small apps",
              ],
            },
            {
              cellsAr: [
                "قيمة مشتركة بسيطة واحدة كالثيم",
                "`ValueNotifier` المدمج",
                "لا تبعية خارجية إطلاقًا",
                "لا ينمو لقيم مترابطة معقدة",
              ],
              cellsEn: [
                "One simple shared value like theme",
                "Built-in ValueNotifier",
                "No external dependency at all",
                "Does not grow to complex interrelated values",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خلط أداتين دون حدود",
            en: "Warning: mixing two tools without boundaries",
          },
          body: {
            ar: "استخدام `Provider` للمصادقة و`Bloc` للسلة في التطبيق نفسه ليس ممنوعًا مطلقًا، لكنه دون حدود معلنة يضاعف منحنى التعلم ويشتت أعراف الفريق. اختر أداة رئيسية واحدة، واسمح باستثناء موثق لسبب مقاس فقط.",
            en: "Using Provider for auth and Bloc for the cart in one app is not absolutely forbidden, but without declared boundaries it doubles the learning curve and scatters team conventions. Pick one primary tool, allowing a documented exception only for a measured reason.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مخزن عالمي لكل شيء بما فيه الحالة العابرة",
          en: "A global store for everything, including ephemeral state",
        },
        body: {
          ar: "وضع طيّ الأقسام وموضع التمرير ونص حقل مؤقت في إدارة حالة عالمية يجعل كل ودجت مرتبطًا بالمخزن ويعيد بناء أجزاء واسعة لتغيرات محلية. الحالة العابرة تبقى في ودجتها بـ`setState`؛ العالمية لحالة التطبيق المشتركة فقط.",
          en: "Putting section collapse, scroll position, and temporary field text into global state management couples every widget to the store and rebuilds wide areas for local changes. Ephemeral state stays in its widget with setState; global is for shared app state only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعديل الحالة مباشرة من الودجتات",
          en: "Mutating state directly from widgets",
        },
        body: {
          ar: "حين تعدّل الودجتات حقول النموذج بنفسها ثم تنادي الإشعار يدويًا، يتشتت منطق العمل ويضيع تتبع من غيّر ماذا ومتى. اجعل التغيير عبر أفعال مسماة في مالك الحالة وحده، والواجهة تقرأ وتستدعي فقط.",
          en: "When widgets mutate model fields themselves and notify manually, business logic scatters and tracing who changed what when is lost. Route changes through named actions in the state owner alone; the UI only reads and invokes.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اختيار الأداة قبل فهم المشكلة",
          en: "Choosing the tool before understanding the problem",
        },
        body: {
          ar: "اعتماد أثقل أداة لأن «المشاريع الاحترافية تستخدمها» في تطبيق شاشتين يفرض شيفرة نمطية بلا مكسب ويبطئ التعلم. ابدأ بالأبسط، وقس الأعراض الثلاثة، واصعد عندما تؤلم الحدود فعلًا لا افتراضيًا.",
          en: "Adopting the heaviest tool because 'professional projects use it' in a two-screen app imposes boilerplate without gain and slows learning. Start simplest, measure the three symptoms, and climb when limits actually hurt, not hypothetically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تصنيف حالات تطبيق حقيقي واختيار أداة مبررة",
          en: "Classify a real app's state and justify a tool choice",
        },
        prompt: {
          ar: "تطبيق متجر صغير فيه: لغة الواجهة، المستخدم المسجل، عناصر السلة، مجموع السلة، هل قسم الوصف مطوي، نص البحث الحالي، وموضع تمرير قائمة المنتجات. صنّف كل حالة (عابرة/مرفوعة/تطبيق/مشتقة) واختر أداة إدارة حالة مع تبرير بجدول القرار.",
          en: "A small shop app has: UI language, signed-in user, cart items, cart total, whether the description section is collapsed, current search text, and product-list scroll position. Classify each state (ephemeral/lifted/app/derived) and choose a state-management tool justified by the decision table.",
        },
        requirements: {
          ar: [
            "تصنيف الحالات السبع كلها مع سبب بجملة واحدة لكل حالة.",
            "المجموع معالج بوصفه مشتقًا لا مخزنًا، مع صيغة حسابه.",
            "اختيار أداة واحدة وتبريرها بشكل التطبيق والفريق لا بالشعبية.",
            "تسمية ما يبقى في `setState` صراحة ولماذا.",
          ],
          en: [
            "Classify all seven states with a one-sentence reason each.",
            "Treat the total as derived, not stored, with its computation.",
            "Choose one tool justified by app and team shape, not popularity.",
            "Name explicitly what stays in setState and why.",
          ],
        },
        hint: {
          ar: "اسأل الأسئلة الثلاثة عن كل حالة: يحتاجها غير مالكها؟ تنجو من إغلاق الشاشة؟ مشتقة من غيرها؟",
          en: "Ask the three questions of each state: needed beyond its owner? survives screen closure? derived from another?",
        },
        solution: {
          language: "dart",
          code: `// Classification:
// - UI language: app state (every screen reads it)
// - Signed-in user: app state (shared, survives screens)
// - Cart items: app state (list, badge, checkout share it)
// - Cart total: DERIVED -> compute, never store
// - Description collapsed: ephemeral -> setState in its widget
// - Search text: lifted state (field + results, one screen)
// - Scroll position: ephemeral -> ScrollController in the list

class CartModel extends ChangeNotifier {
  final List<({String name, double price})> _items = [];
  List<({String name, double price})> get items =>
      List.unmodifiable(_items);

  // Derived: always in sync by definition.
  double get total =>
      _items.fold(0, (sum, item) => sum + item.price);

  void add(String name, double price) {
    _items.add((name: name, price: price));
    notifyListeners();
  }
}

// Tool choice: Provider. Small app, solo developer, three
// shared domains; lowest boilerplate, docs-recommended start.
// Revisit if async state tangles or testing demands grow.`,
          explanation: {
            ar: "ثلاث حالات تطبيق فقط تستحق الأداة، والمجموع مشتق، والباقي محلي؛ و`Provider` مبرر بحجم التطبيق والفريق لا بشعبيته.",
            en: "Only three app states deserve the tool, the total is derived, the rest is local; Provider is justified by app and team size, not popularity.",
          },
        },
      },
      {
        title: {
          ar: "بناء مخزن حالة مصغر قابل للاختبار",
          en: "Build a mini testable state store",
        },
        prompt: {
          ar: "اكتب بلغة `Dart` الصرفة صنف مخزن عام (`Store<S>`) يحمل حالة، ويقبل أفعالًا تغيرها، ويُعلم المستمعين عند التغير فقط، ويدعم إلغاء الاشتراك. ثم طبّقه على سلة شراء بقاعدة عمل: لا عنصر مكرر بالاسم نفسه.",
          en: "Write in pure Dart a generic Store<S> class holding state, accepting actions that change it, notifying listeners only on change, and supporting unsubscribe. Then apply it to a shopping cart with a business rule: no duplicate item names.",
        },
        requirements: {
          ar: [
            "المخزن عام النوع ولا يعرف شيئًا عن السلة أو الواجهة.",
            "الإشعار يحدث فقط عندما تتغير الحالة فعلًا.",
            "إلغاء الاشتراك يوقف الإشعارات فورًا.",
            "قاعدة منع التكرار داخل منطق السلة لا في المستمعين.",
          ],
          en: [
            "The store is generic and knows nothing of cart or UI.",
            "Notification fires only when state actually changes.",
            "Unsubscribing stops notifications immediately.",
            "The no-duplicate rule lives in cart logic, not listeners.",
          ],
        },
        hint: {
          ar: "قارن الحالة الجديدة بالقديمة قبل الإشعار، واجعل `listen` يعيد دالة إلغاء تحذف المستمع من القائمة.",
          en: "Compare new state with old before notifying, and have listen return a cancel function removing the listener from the list.",
        },
        solution: {
          language: "dart",
          code: `class Store<S> {
  Store(this._state);
  S _state;
  final List<void Function(S)> _listeners = [];

  S get state => _state;

  void Function() listen(void Function(S) listener) {
    _listeners.add(listener);
    return () => _listeners.remove(listener);
  }

  void update(S Function(S current) change) {
    final next = change(_state);
    if (identical(next, _state)) return; // no change, no notify
    _state = next;
    for (final listener in List.of(_listeners)) {
      listener(_state);
    }
  }
}

class Cart {
  Cart(this.items);
  final List<String> items;

  Cart add(String name) {
    if (items.contains(name)) return this; // rule: no duplicates
    return Cart([...items, name]);
  }
}

void main() {
  final store = Store<Cart>(Cart(const []));
  final cancel = store.listen(
    (cart) => print('cart: \${cart.items}'),
  );
  store.update((cart) => cart.add('book'));
  store.update((cart) => cart.add('book')); // rejected silently
  store.update((cart) => cart.add('pen'));
  cancel();
  store.update((cart) => cart.add('ruler')); // no listener left
  print('final: \${store.state.items}');
}`,
          explanation: {
            ar: "المخزن المصغر يجسد جوهر كل الأدوات: حالة واحدة، أفعال تغيرها، إشعار عند التغير فقط؛ وقاعدة العمل داخل منطق السلة قابلة للاختبار دون واجهة.",
            en: "The mini store embodies every tool's essence: one state, actions changing it, notification only on change; the business rule inside cart logic is testable without UI.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالة العابرة لودجت واحد تبقى في `setState`، وحالة التطبيق المشتركة تحتاج مالكًا واحدًا ومصدر حقيقة واحدًا.",
      "حدود `setState` ثلاثة أعراض قابلة للقياس: تمرير خصائص متسلسل، إعادة بناء واسعة، منطق مشتت غير قابل للاختبار.",
      "`Provider` الأبسط، و`Riverpod` أمان نوع واختبار أعلى، و`Bloc`/`Cubit` انضباط وتتبع أقصى بثمن شيفرة نمطية.",
      "اختر بحسب شكل الفريق والتطبيق لا بالموضة، ووثّق القرار وسببه في المستودع.",
      "الحالة المشتقة تُحسب ولا تُخزّن، ورفع الحالة لأقرب سلف مشترك يحل كثيرًا قبل أي مكتبة.",
    ],
    takeawaysEn: [
      "Ephemeral state for one widget stays in setState; shared app state needs one owner and a single source of truth.",
      "setState's limits are three measurable symptoms: prop drilling, broad rebuilds, scattered untestable logic.",
      "Provider is simplest, Riverpod adds type safety and testability, Bloc/Cubit maximize discipline and traceability at boilerplate cost.",
      "Choose by team and app shape, not fashion, and document the decision and its reason in the repository.",
      "Derived state is computed, not stored, and lifting state to the nearest common ancestor solves much before any library.",
    ],
    glossary: [
      {
        term: "Ephemeral State",
        definition: {
          ar: "حالة تخص ودجتًا واحدًا ولا يحتاجها غيره، تعيش في `State` الودجت وتتغير بـ`setState`.",
          en: "State belonging to one widget that nobody else needs, living in the widget's State and changing via setState.",
        },
      },
      {
        term: "App State",
        definition: {
          ar: "حالة تتشاركها شاشات متباعدة وتحتاج مالكًا واحدًا ومصدر حقيقة واحدًا خارج الودجتات.",
          en: "State shared across distant screens needing one owner and a single source of truth outside widgets.",
        },
      },
      {
        term: "Prop Drilling",
        definition: {
          ar: "تمرير قيمة عبر طبقات وسيطة لا تستخدمها للوصول إلى ودجت عميق يحتاجها.",
          en: "Passing a value through intermediate layers that never use it to reach a deep widget that needs it.",
        },
      },
      {
        term: "Single Source of Truth",
        definition: {
          ar: "مبدأ أن لكل معلومة مالكًا واحدًا فقط، فلا توجد نسخ متنافسة تتضارب عبر الشاشات.",
          en: "The principle that each piece of information has exactly one owner, with no competing copies diverging across screens.",
        },
      },
      {
        term: "Lifting State Up",
        definition: {
          ar: "نقل حالة مشتركة محليًا إلى أقرب سلف مشترك للودجتات التي تحتاجها بدل مخزن عالمي.",
          en: "Moving locally shared state to the nearest common ancestor of the widgets needing it instead of a global store.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-state-management-decision-demo.dart
// A mini state container in pure Dart: one source of truth,
// named actions, listeners notified only on real change.
// Run: dart run flutter-state-management-decision-demo.dart

class Store<S> {
  Store(this._state);
  S _state;
  final List<void Function(S)> _listeners = [];

  S get state => _state;

  void Function() listen(void Function(S) listener) {
    _listeners.add(listener);
    return () => _listeners.remove(listener);
  }

  void update(S Function(S current) change) {
    final next = change(_state);
    if (identical(next, _state)) {
      print('  (no change -> no notification)');
      return;
    }
    _state = next;
    for (final listener in List.of(_listeners)) {
      listener(_state);
    }
  }
}

class Cart {
  const Cart(this.items);
  final List<String> items;

  // Business rule lives here, testable without any UI.
  Cart add(String name) {
    if (items.contains(name)) return this; // no duplicates
    return Cart([...items, name]);
  }

  Cart remove(String name) =>
      Cart(items.where((item) => item != name).toList());

  // Derived state: computed, never stored.
  int get count => items.length;
}

void main() {
  final store = Store<Cart>(const Cart([]));

  // Two distant "screens" observing the same truth.
  final cancelBadge = store.listen(
    (cart) => print('badge screen: count = \${cart.count}'),
  );
  store.listen(
    (cart) => print('cart screen: items = \${cart.items}'),
  );

  print('add book');
  store.update((cart) => cart.add('book'));
  print('add book again (rule rejects)');
  store.update((cart) => cart.add('book'));
  print('add pen');
  store.update((cart) => cart.add('pen'));
  print('remove book');
  store.update((cart) => cart.remove('book'));

  cancelBadge();
  print('badge unsubscribed; add ruler');
  store.update((cart) => cart.add('ruler'));

  print('final truth: \${store.state.items} '
      '(count \${store.state.count})');
}`,
    quiz: [
      {
        questionAr:
          "مطور وضع حالة «هل قسم الوصف مطوي» وموضع تمرير القائمة في مخزن `Riverpod` عالمي، فأصبحت إعادة البناء واسعة وكل ودجت مرتبطًا بالمخزن. ما التشخيص الأدق؟",
        questionEn:
          "A developer put 'is the description section collapsed' and list scroll position into a global Riverpod store; rebuilds became broad and every widget coupled to the store. What is the most precise diagnosis?",
        optionsAr: [
          "الأداة خاطئة ويجب الانتقال إلى `Bloc` فورًا",
          "حالة عابرة عوملت كحالة تطبيق؛ مكانها `setState` داخل ودجتها",
          "المخزن يحتاج محددات أكثر فقط",
          "الحالة يجب أن تكون غير قابلة للتعديل فقط",
        ],
        optionsEn: [
          "The tool is wrong; migrate to Bloc immediately",
          "Ephemeral state was treated as app state; it belongs in setState inside its widget",
          "The store merely needs more selectors",
          "The state merely needs to be immutable",
        ],
        answer: 1,
        explanationAr:
          "طيّ قسم وموضع تمرير يخصان ودجتًا واحدًا ولا يحتاجهما غيره، فهما حالة عابرة بالتعريف؛ رفعهما عالميًا يخلق الارتباط وإعادة البناء دون أي مكسب.",
        explanationEn:
          "Section collapse and scroll position belong to one widget nobody else needs, so they are ephemeral by definition; globalizing them creates coupling and rebuilds with zero gain.",
      },
      {
        questionAr:
          "تطبيق شاشتين بمطور فردي، حالة مشتركة وحيدة هي لغة الواجهة، وفريق العمل يقترح `Bloc` كاملًا بأحداث وحالات لكل شيء لأن «المشاريع الاحترافية تفعل ذلك». ما الرد الهندسي الأقوى؟",
        questionEn:
          "A two-screen app by a solo developer whose only shared state is UI language; the team proposes full Bloc with events and states for everything because 'professional projects do that'. What is the strongest engineering reply?",
        optionsAr: [
          "الموافقة؛ الصرامة القصوى دائمًا أفضل",
          "استخدام أداتين معًا لتوازن الصرامة والبساطة",
          "حذف إدارة الحالة نهائيًا من التطبيق",
          "قيمة واحدة بسيطة يكفيها `ValueNotifier` المدمج؛ الصرامة بلا ألم مقاس كلفة بلا مكسب",
        ],
        optionsEn: [
          "Agree; maximum strictness is always better",
          "Use two tools together to balance strictness and simplicity",
          "Remove state management from the app entirely",
          "One simple value is served by the built-in ValueNotifier; strictness without measured pain is cost without gain",
        ],
        answer: 3,
        explanationAr:
          "الاختيار بحسب شكل المشكلة: قيمة مشتركة واحدة في تطبيق صغير لا تبرر شيفرة `Bloc` النمطية؛ اصعد عندما تظهر الأعراض الثلاثة فعلًا.",
        explanationEn:
          "Choose by problem shape: one shared value in a small app does not justify Bloc boilerplate; climb when the three symptoms actually appear.",
      },
      {
        questionAr:
          "شاشة سلة تعرض مجموعًا مخزنًا في حقل مستقل يحدّثه كل مسار إضافة وحذف يدويًا، وظهرت حالات مجموع لا يطابق العناصر. ما الإصلاح الجذري؟",
        questionEn:
          "A cart screen shows a total stored in a separate field manually updated by every add/remove path, and cases appeared where the total does not match the items. What is the root fix?",
        optionsAr: [
          "حساب المجموع مشتقًا من العناصر بـ`getter` وحذف الحقل المخزن",
          "إضافة مسارات تحديث إضافية للحقل عند كل عملية جديدة",
          "نقل الحقل إلى مخزن عالمي أكبر",
          "إعادة حساب المجموع عند فتح الشاشة فقط",
        ],
        optionsEn: [
          "Compute the total derived from items via a getter and delete the stored field",
          "Add more update paths for the field at every new operation",
          "Move the field to a bigger global store",
          "Recompute the total only when the screen opens",
        ],
        answer: 0,
        explanationAr:
          "المجموع حالة مشتقة؛ تخزينه يخلق مصدر حقيقة منافسًا يتضارب عند أول مسار منسي. الحساب المشتق متزامن بالتعريف دائمًا.",
        explanationEn:
          "The total is derived state; storing it creates a competing source of truth diverging at the first forgotten path. Derived computation is synchronized by definition, always.",
      },
      {
        questionAr:
          "منتج كبير بثلاثة فرق، تدفقات حالة معقدة تحتاج تدقيقًا وتتبعًا لكل انتقال، وشكاوى متكررة من تعديلات حالة عشوائية من الودجتات. أي اختيار يعالج الألم الموصوف مباشرة؟",
        questionEn:
          "A large product with three teams, complex state flows needing audit and tracing of every transition, and repeated complaints about random state mutations from widgets. Which choice addresses the described pain directly?",
        optionsAr: [
          "`setState` في كل شاشة مع اتفاق شفهي على الانضباط",
          "`ValueNotifier` واحد عالمي لكل التطبيق",
          "`Bloc`/`Cubit` بانتقالات صريحة وحالة غير قابلة للتعديل تفرض الانضباط بالأداة",
          "حذف إدارة الحالة والاعتماد على إعادة تشغيل التطبيق",
        ],
        optionsEn: [
          "setState in every screen with a verbal discipline agreement",
          "One global ValueNotifier for the whole app",
          "Bloc/Cubit with explicit transitions and immutable state enforcing discipline by tool",
          "Remove state management and rely on restarting the app",
        ],
        answer: 2,
        explanationAr:
          "فرق متعددة وتدقيق انتقالات وتعديلات عشوائية هي بالضبط ما صُممت صرامة `Bloc` لعلاجه: أفعال صريحة وحالة لا تُعدّل من الواجهة.",
        explanationEn:
          "Multiple teams, transition auditing, and random mutations are exactly what Bloc's strictness was designed to treat: explicit actions and state the UI cannot mutate.",
      },
    ],
  },
  {
    slug: "flutter-async-future-stream",
    titleAr:
      "البرمجة غير المتزامنة في `Dart` و`Flutter`: `Future` و`Stream` وحالات الواجهة الأربع",
    titleEn:
      "Asynchronous programming in Dart and Flutter: Future, Stream, and the four UI states",
    summaryAr:
      "الدرس الثاني في وحدة `Flutter` الثانية، ويبني على إدارة الحالة من الدرس السابق ضمن المسار الموجّه بعد إتمام الوحدة الأولى. كل تطبيق حقيقي ينتظر: شبكة وقاعدة بيانات وملفات، والانتظار في `Dart` له نموذجان دقيقان — `Future` لقيمة واحدة قادمة و`Stream` لسلسلة قيم عبر الزمن — ولكل منهما حرفة أخطاء وإلغاء وسباقات (`Race Conditions`) تظهر في الواجهة بوصفها شاشات عالقة أو بيانات قديمة تدهس جديدة. نتعلم `async`/`await` بعمق، ونربطهما بـ`FutureBuilder` و`StreamBuilder`، ونفرض انضباط الحالات الأربع — تحميل وخطأ وفراغ وبيانات — لأن واجهة تعرض البيانات فقط وتتجاهل الباقي واجهة نصف منجزة مهما بدت جميلة في العرض التقديمي.",
    summaryEn:
      "The second lesson in Flutter Unit 2, building on state management from the previous lesson in the guided path after Unit 1. Every real app waits: network, database, files—and waiting in Dart has two precise models, Future for one coming value and Stream for a series of values over time, each with a craft of errors, cancellation, and race conditions that surface in the UI as stuck screens or stale data overwriting fresh. We learn async/await deeply, bind them to FutureBuilder and StreamBuilder, and enforce the discipline of the four states—loading, error, empty, and data—because a UI showing only data and ignoring the rest is a half-finished UI however beautiful it looks in the demo.",
    duration: "135 دقيقة",
    source: "https://dart.dev/libraries/async/async-await",
    prerequisitesAr: [
      "إتمام وحدة `Flutter` الأولى ودرس إدارة الحالة السابق في هذه الوحدة ضمن المسار الموجّه.",
      "إتقان دوال `Dart` والأصناف والاستثناءات الأساسية؛ هذا الدرس يضيف البعد الزمني فوقها.",
      "يُفضّل إتمام دورة `REST/OpenAPI` قبل درس الشبكة التالي، لكنه ليس شرطًا لفهم `Future` و`Stream`.",
    ],
    prerequisitesEn: [
      "Flutter Unit 1 and the previous state-management lesson in this unit completed in the guided path.",
      "Fluency with Dart functions, classes, and basic exceptions; this lesson adds the time dimension above them.",
      "The REST/OpenAPI course is recommended before the next networking lesson, but is not required to understand Future and Stream.",
    ],
    objectivesAr: [
      "شرح نموذج `Future` و`async`/`await` وكيف يعمل خيط واحد دون حجب الواجهة.",
      "معالجة الأخطاء غير المتزامنة بـ`try`/`catch` و`timeout` دون ابتلاع صامت أو انهيار.",
      "التمييز بين `Future` و`Stream` واستخدام `StreamBuilder` و`FutureBuilder` بوعي بحدودهما.",
      "عرض حالات التحميل والخطأ والفراغ والبيانات الأربع في كل شاشة غير متزامنة.",
      "منع سباقات الواجهة والإلغاء الآمن عند مغادرة الشاشة أو تغير الطلب.",
    ],
    objectivesEn: [
      "Explain the Future and async/await model and how one thread works without blocking the UI.",
      "Handle asynchronous errors with try/catch and timeout without silent swallowing or crashing.",
      "Distinguish Future from Stream and use StreamBuilder and FutureBuilder aware of their limits.",
      "Render the four states—loading, error, empty, and data—in every asynchronous screen.",
      "Prevent UI race conditions and cancel safely when leaving a screen or changing the request.",
    ],
    explanationAr: [
      "`Dart` لغة أحادية الخيط في عزلتها (`Isolate`) الرئيسية: شيفرتك تعمل على خيط الواجهة نفسه، فإذا حجبتَه بحلقة طويلة أو انتظار متزامن تجمدت الرسوم واللمس معًا. الحل ليس خيوطًا متوازية في كل مكان بل **برمجة غير متزامنة**: تطلق عملية بطيئة — طلب شبكة، قراءة ملف — وتسجّل ما يجب فعله عند اكتمالها، بينما يواصل الخيط رسم الإطارات ومعالجة اللمس. وحدة هذا النموذج هي **`Future<T>`**: وعد بقيمة من نوع `T` ستأتي لاحقًا أو بخطأ سيقع لاحقًا. الدالة المعلنة `async` تعيد `Future` دائمًا، وكلمة `await` داخلها تعني «علّق تنفيذ هذه الدالة هنا حتى يكتمل المستقبل، دون حجب الخيط». تحت الغطاء، بقية الدالة بعد `await` تصبح رد نداء يُستدعى عند الاكتمال، لكن الصياغة الخطية تجعل الشيفرة تُقرأ كأنها متزامنة، وهو مكسب قراءة هائل دفع ثمنه سوء فهم شائع: `await` لا يجعل العملية أسرع ولا يوقف العالم؛ إنه يوقف **دالتك أنت فقط** عند نقطة الانتظار.",
      "أخطاء العالم غير المتزامن تصل عبر القناة نفسها: `Future` يكتمل بخطأ بدل قيمة، و`await` يعيد رميه في نقطة الانتظار فيلتقطه `try`/`catch` المألوف. ثلاثة انضباطات تحميك. أولًا **لا تبتلع الخطأ صامتًا**: `catch` فارغ يحول عطل شبكة قابلًا للتشخيص إلى شاشة فارغة غامضة؛ سجّل وحوّل الخطأ إلى حالة واجهة أو أعد رميه لمن يستطيع معالجته. ثانيًا **المهلة** (`Timeout`): طلب بلا مهلة قد يعلق للأبد على شبكة ميتة، فاستخدم `timeout` على المستقبلات الحرجة وحوّل انتهاءها إلى خطأ مفهوم للمستخدم مع زر إعادة محاولة. ثالثًا **التوازي الواعي**: `await` متسلسل لطلبات مستقلة يهدر زمنًا — ثلاثة طلبات كل منها ثانية تصبح ثلاث ثوانٍ — بينما `Future.wait` يطلقها معًا فيثمر ثانية واحدة، بشرط استقلالها فعلًا وعدم إغراق الخادم. وانتبه لفخ `async void`: دالة `async` تعيد `void` تبتلع أخطاءها بعيدًا عن أي ملتقط، فلا تستخدمها إلا لمعالجات أحداث الواجهة حيث لا مستقبل يُنتظر، واجعل كل ما عداها يعيد `Future` صريحًا.",
      "حين تكون القيمة سلسلة عبر الزمن لا قيمة واحدة، فالأداة هي **`Stream<T>`**: أحداث متتابعة قد تكون بيانات أو أخطاء ثم إغلاقًا. أمثلته الطبيعية: تحديثات موقع، رسائل محادثة، نتائج بحث أثناء الكتابة، تغيرات قاعدة بيانات محلية، عدّاد زمني. تستهلك التيار بـ`await for` داخل دالة `async`، أو بالاشتراك اليدوي `listen` حين تحتاج تحكمًا دقيقًا بالإيقاف والإلغاء. التمييز الحاسم بين نوعي التيار: **أحادي الاشتراك** (`Single-Subscription`) لمستهلك واحد يبدأ عند اشتراكه كقراءة ملف، و**البث** (`Broadcast`) لمستهلكين متعددين كأحداث واجهة يتشاركها كثيرون. وأدوات التحويل — `map` و`where` و`distinct` و`debounce` عبر مكتبات — تجعل التيار خط أنابيب معلنًا: نص بحث يتحول إلى طلبات مخففة التكرار لا إلى فوضى ردود نداء متداخلة. كل اشتراك مسؤولية: من اشترك يجب أن يلغي، وإلا تسربت الذاكرة واستمرت ردود نداء تعمل على شاشات ميتة.",
      "في الواجهة، `FutureBuilder` و`StreamBuilder` يربطان الانتظار بالبناء: تعطيهما المستقبل أو التيار ودالة بناء تستقبل لقطة (`AsyncSnapshot`) فيها الحالة والبيانات أو الخطأ. حرفتهما الحقيقية ليست الربط بل **الحالات الأربع** التي يجب أن تعرضها كل شاشة غير متزامنة: **تحميل** بمؤشر واضح لا شاشة بيضاء، و**خطأ** برسالة مفهومة وزر إعادة محاولة لا انهيار ولا فراغ صامت، و**فراغ** حين تنجح العملية بلا نتائج — وهو مختلف جوهريًا عن الخطأ ويستحق تصميمه الخاص — و**بيانات** عند النجاح. فخان شهيران: إنشاء المستقبل داخل `build` فيُعاد إطلاق الطلب مع كل إعادة بناء، والصواب إنشاؤه في `initState` أو في مالك الحالة؛ واستدعاء `setState` بعد مغادرة الشاشة حين يكتمل طلب متأخر، والصواب فحص `mounted` أو إلغاء الاشتراك في `dispose`. وأخطر فخ هو **السباق**: بحثان متتاليان يعود الثاني منهما أولًا ثم يدهسه الأول الأقدم، فتعرض الواجهة نتائج لا تطابق النص الحالي؛ علاجه إلغاء الطلب السابق أو ختم كل طلب برقم تسلسلي وتجاهل الردود القديمة. من يتقن الحالات الأربع والسباقات والإلغاء يملك تسعين بالمئة من حرفة الواجهات غير المتزامنة.",
    ],
    explanationEn: [
      "Dart is single-threaded in its main isolate: your code runs on the UI thread itself, so blocking it with a long loop or synchronous wait freezes rendering and touch together. The answer is not parallel threads everywhere but **asynchronous programming**: launch a slow operation—network request, file read—register what to do when it completes, and the thread keeps drawing frames and handling touch. The unit of this model is **`Future<T>`**: a promise of a value of type T coming later, or an error occurring later. A function declared async always returns a Future, and `await` inside it means 'suspend this function here until the future completes, without blocking the thread'. Under the hood, the rest of the function after await becomes a callback invoked on completion, but the linear syntax makes code read as if synchronous—a huge readability gain whose price is a common misunderstanding: await does not make the operation faster or stop the world; it stops **your function only** at the waiting point.",
      "Asynchronous errors arrive through the same channel: a Future completes with an error instead of a value, and await rethrows it at the waiting point for familiar try/catch to catch. Three disciplines protect you. First, **never swallow errors silently**: an empty catch turns a diagnosable network failure into a mysterious blank screen; log it, convert it to UI state, or rethrow to whoever can handle it. Second, **timeouts**: a request without a timeout can hang forever on a dead network, so apply `timeout` to critical futures and turn expiry into a user-understandable error with a retry button. Third, **conscious parallelism**: sequential awaits of independent requests waste time—three one-second requests become three seconds—while `Future.wait` launches them together for one second, provided they are truly independent and will not flood the server. And beware the `async void` trap: an async function returning void swallows its errors beyond any catcher, so use it only for UI event handlers where no future is awaited, and make everything else return an explicit Future.",
      "When the value is a series over time rather than one value, the tool is **`Stream<T>`**: successive events that may be data or errors, then closure. Its natural examples: location updates, chat messages, search-as-you-type results, local database changes, a timer. Consume a stream with `await for` inside an async function, or manual `listen` subscription when you need precise pause and cancel control. The decisive distinction is between stream kinds: **single-subscription** for one consumer starting at subscription like file reading, and **broadcast** for many consumers like UI events shared widely. Transformation tools—`map`, `where`, `distinct`, and `debounce` via libraries—turn the stream into a declared pipeline: search text becomes throttled requests rather than nested callback chaos. Every subscription is a responsibility: whoever subscribes must cancel, or memory leaks and callbacks keep firing on dead screens.",
      "In the UI, FutureBuilder and StreamBuilder bind waiting to building: you give them the future or stream and a builder receiving a snapshot (`AsyncSnapshot`) holding state and data or error. Their real craft is not the binding but the **four states** every asynchronous screen must render: **loading** with a clear indicator, not a white screen; **error** with an understandable message and retry button, not a crash or silent emptiness; **empty** when the operation succeeds with no results—fundamentally different from error and deserving its own design; and **data** on success. Two famous traps: creating the future inside `build`, relaunching the request on every rebuild—the fix is creating it in `initState` or the state owner; and calling setState after leaving the screen when a late request completes—the fix is checking `mounted` or cancelling the subscription in `dispose`. The most dangerous trap is the **race**: two successive searches where the second returns first, then the older first overwrites it, so the UI shows results not matching the current text; the cure is cancelling the previous request or stamping each request with a sequence number and ignoring stale responses. Whoever masters the four states, races, and cancellation owns ninety percent of asynchronous UI craft.",
    ],
    sections: [
      {
        title: {
          ar: "`async`/`await` بعمق: التوازي والمهلات والأخطاء",
          en: "async/await in depth: parallelism, timeouts, and errors",
        },
        paragraphs: {
          ar: [
            "الشيفرة غير المتزامنة الجيدة تُقرأ خطيًا وتتصرف بوعي زمني. القاعدة الأولى: كل `await` نقطة تعليق قد يتغير عندها العالم — قد يغادر المستخدم الشاشة، أو تتغير الحالة، أو يصل طلب منافس — فلا تفترض أن ما كان صحيحًا قبل `await` باقٍ بعده دون فحص. القاعدة الثانية: فرّق بين التبعية والاستقلال؛ طلب يحتاج نتيجة طلب سابق ينتظره تسلسليًا بضرورة، أما طلبات مستقلة — ملف مستخدم وإعدادات وإشعارات — فتطلق معًا بـ`Future.wait` أو بالبدء دون انتظار فوري ثم الانتظار عند الحاجة. الخطأ الشائع هو التسلسل الافتراضي لكل شيء فيتضاعف زمن الشاشة بلا سبب، وعكسه إطلاق كل شيء متوازيًا فيغرق الخادم وتتشابك الأخطاء. اسأل عن كل زوج طلبات: هل يحتاج الثاني بيانات الأول؟ إن لا، فالتوازي هو الأصل.",
            "معالجة الخطأ غير المتزامن تصميم لا زخرفة. صنّف الأخطاء: خطأ شبكة عابر يستحق إعادة محاولة، وخطأ مصادقة يستحق إعادة توجيه لتسجيل الدخول، وخطأ خادم يستحق رسالة ورقم تتبع، وخطأ برمجي يستحق إصلاحًا لا رسالة للمستخدم. طبقة البيانات تلتقط الاستثناءات الخام وتحولها إلى أنواع خطأ مفهومة، وطبقة الواجهة تعرض لكل نوع تصرفه. المهلات جزء من التصميم: حدد لكل عملية حرجة زمنًا أقصى معقولًا بحسب طبيعتها، وحوّل `TimeoutException` إلى حالة خطأ قابلة لإعادة المحاولة بدل تعليق لا نهائي. وتذكر أن إعادة المحاولة العمياء الفورية عند كل خطأ قد تحول عطل خادم مؤقت إلى عاصفة طلبات؛ التأخير المتزايد (`Exponential Backoff`) حرفة درس الشبكة التالي، لكن بذرتها هنا: لا تعيد المحاولة بلا حدود ولا بلا انتظار.",
          ],
          en: [
            "Good asynchronous code reads linearly and behaves with time awareness. First rule: every await is a suspension point where the world may change—the user may leave the screen, state may change, a competing request may land—so never assume what was true before await remains true after without checking. Second rule: distinguish dependency from independence; a request needing a previous result waits sequentially by necessity, while independent requests—user profile, settings, notifications—launch together via `Future.wait` or by starting without immediate awaiting then waiting when needed. The common error is defaulting everything to sequential, multiplying screen time for no reason; its opposite is parallelizing everything, flooding the server and entangling errors. Ask of each request pair: does the second need the first's data? If not, parallelism is the default.",
            "Asynchronous error handling is design, not decoration. Classify errors: a transient network error deserves retry, an auth error deserves redirect to sign-in, a server error deserves a message and trace id, a programming error deserves a fix, not a user message. The data layer catches raw exceptions and converts them to understandable error types; the UI layer renders each type's action. Timeouts are part of design: set each critical operation a reasonable maximum by its nature, and convert `TimeoutException` into a retryable error state instead of infinite hanging. And remember blind immediate retry on every error can turn a temporary server outage into a request storm; exponential backoff is the next networking lesson's craft, but its seed is here: never retry without limits or without waiting.",
          ],
        },
        code: {
          language: "dart",
          snippet: `Future<String> fetchPart(String name, int millis) async {
  await Future<void>.delayed(Duration(milliseconds: millis));
  return name;
}

Future<void> loadScreen() async {
  // Independent: launch together, wait once.
  final stopwatch = Stopwatch()..start();
  try {
    final parts = await Future.wait([
      fetchPart('profile', 300),
      fetchPart('settings', 200),
      fetchPart('notifications', 400),
    ]).timeout(const Duration(seconds: 5));
    print('loaded \$parts in \${stopwatch.elapsedMilliseconds}ms');
  } on TimeoutException {
    print('too slow: show retry state, do not hang forever');
  } catch (error) {
    print('classified error for the UI: \$error');
  }
}

// Sequential would take 300+200+400 = 900ms.
// Parallel takes about max(300, 200, 400) = 400ms.`,
          explanation: {
            ar: "طلبات مستقلة تُطلق معًا بـ`Future.wait` تحت مهلة شاملة، والخطأ يصنف ويعرض حالة قابلة لإعادة المحاولة بدل تعليق أو ابتلاع صامت.",
            en: "Independent requests launch together via Future.wait under an overall timeout, and errors are classified into a retryable state instead of hanging or silent swallowing.",
          },
          expectedOutput: `loaded [profile, settings, notifications] in about 400ms`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فخ `async void`",
            en: "Warning: the async void trap",
          },
          body: {
            ar: "دالة `async` تعيد `void` لا يستطيع أي مستدعٍ انتظارها أو التقاط أخطائها، فتضيع الاستثناءات في منطقة غير ملتقطة. استخدمها فقط لمعالجات أحداث الواجهة، واجعل كل دالة عمل تعيد `Future` صريحًا يستطيع المستدعي انتظاره واختباره.",
            en: "An async function returning void cannot be awaited or have its errors caught by any caller, so exceptions vanish into an uncaught zone. Use it only for UI event handlers, and make every work function return an explicit Future callers can await and test.",
          },
        },
      },
      {
        title: {
          ar: "الحالات الأربع في `FutureBuilder` و`StreamBuilder`",
          en: "The four states in FutureBuilder and StreamBuilder",
        },
        paragraphs: {
          ar: [
            "كل شاشة غير متزامنة لها أربع حالات لا حالة واحدة، والتصميم الناقص يعرض البيانات ويترك الباقي للصدفة: شاشة بيضاء أثناء التحميل، وانهيار أو فراغ عند الخطأ، و«لا نتائج» تبدو كعطل. الانضباط المهني: دالة البناء تفحص اللقطة بترتيب صريح — هل ما زلنا ننتظر؟ هل وقع خطأ؟ هل نجحنا بلا بيانات؟ هل لدينا بيانات؟ — ولكل فرع ودجت مصمم: مؤشر تحميل مع هيكل تقريبي (`Skeleton`) أحيانًا، ورسالة خطأ بلغة المستخدم مع زر إعادة محاولة يستدعي إعادة الإطلاق فعلًا، وحالة فراغ تشرح وتقترح فعلًا تاليًا، وقائمة بيانات عند النجاح. إعادة المحاولة تعني إنشاء مستقبل جديد وتحديث الحالة، لا مجرد إعادة بناء المستقبل الميت نفسه. هذا الانضباط وحده يفرق بين تطبيق يبدو احترافيًا على شبكة حقيقية متقلبة وآخر يبدو جميلًا فقط في عرض على شبكة مكتب سريعة.",
            "أين يعيش المستقبل أو التيار؟ لا داخل `build` أبدًا، لأن `build` قد تُستدعى مرات كثيرة لأسباب لا علاقة لها بالبيانات — دوران شاشة، فتح لوحة مفاتيح، إعادة بناء أب — وكل استدعاء سيطلق طلبًا جديدًا ويعيد الحالة إلى التحميل في وميض مزعج وكلفة شبكة مهدورة. المكان الصحيح: `initState` لشاشة تملك طلبها، أو مالك الحالة من الدرس السابق حين تتشارك شاشات البيانات نفسها، فيعيش الطلب مرة واحدة وتقرأ الشاشات حالته. `StreamBuilder` يضيف ميزة: اشتراكه وإلغاؤه يديرهما الإطار مع دورة حياة الودجت، فلا تسرب اشتراكًا منسيًا؛ أما الاشتراك اليدوي بـ`listen` فمسؤوليتك إلغاؤه في `dispose`. وحين تتحول البيانات من طلب واحد إلى تحديثات مستمرة — محادثة، تتبع طلب — ينتقل التصميم من `Future` إلى `Stream` طبيعيًا دون تغيير انضباط الحالات الأربع.",
          ],
          en: [
            "Every asynchronous screen has four states, not one, and incomplete design renders data and leaves the rest to chance: a white screen while loading, a crash or emptiness on error, and 'no results' looking like a malfunction. The professional discipline: the builder checks the snapshot in explicit order—still waiting? error occurred? succeeded with no data? have data?—with a designed widget per branch: a loading indicator, sometimes with a skeleton; an error message in the user's language with a retry button that genuinely relaunches; an empty state explaining and suggesting a next action; and the data list on success. Retry means creating a new future and updating state, not merely rebuilding the same dead future. This discipline alone separates an app feeling professional on a real flaky network from one looking beautiful only in a demo on fast office Wi-Fi.",
            "Where does the future or stream live? Never inside `build`, because build may be called many times for reasons unrelated to data—rotation, keyboard opening, parent rebuild—and each call would launch a new request and reset state to loading in an annoying flicker and wasted network cost. The right place: `initState` for a screen owning its request, or the state owner from the previous lesson when screens share the same data, so the request lives once and screens read its state. StreamBuilder adds a benefit: the framework manages its subscription and cancellation with the widget lifecycle, so no forgotten subscription leaks; manual `listen` subscription is your responsibility to cancel in `dispose`. And when data evolves from one request to continuous updates—chat, order tracking—the design moves from Future to Stream naturally without changing the four-state discipline.",
          ],
        },
        code: {
          language: "dart",
          snippet: `class CoursesScreen extends StatefulWidget {
  const CoursesScreen({super.key});
  @override
  State<CoursesScreen> createState() => _CoursesScreenState();
}

class _CoursesScreenState extends State<CoursesScreen> {
  late Future<List<String>> _coursesFuture;

  @override
  void initState() {
    super.initState();
    _coursesFuture = fetchCourses(); // created once, not in build
  }

  void _retry() =>
      setState(() => _coursesFuture = fetchCourses());

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<List<String>>(
      future: _coursesFuture,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Center(child: CircularProgressIndicator());
        }
        if (snapshot.hasError) {
          return Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Text('Could not load courses.'),
                ElevatedButton(
                  onPressed: _retry,
                  child: const Text('Retry'),
                ),
              ],
            ),
          );
        }
        final courses = snapshot.data ?? const <String>[];
        if (courses.isEmpty) {
          return const Center(child: Text('No courses yet.'));
        }
        return ListView.builder(
          itemCount: courses.length,
          itemBuilder: (context, i) =>
              ListTile(title: Text(courses[i])),
        );
      },
    );
  }
}`,
          explanation: {
            ar: "المستقبل يُنشأ مرة في `initState` لا في `build`، ودالة البناء تعرض الحالات الأربع بترتيب صريح مع إعادة محاولة حقيقية تنشئ مستقبلًا جديدًا.",
            en: "The future is created once in initState, not build, and the builder renders the four states in explicit order with a real retry creating a new future.",
          },
          expectedOutput: `// Slow network  -> spinner (loading)
// Server down   -> message + Retry button (error)
// Zero courses  -> "No courses yet." (empty, not an error)
// Courses exist -> the list (data)`,
        },
        table: {
          title: {
            ar: "جدول قرار: `Future` أم `Stream`؟",
            en: "Decision table: Future or Stream?",
          },
          headers: {
            ar: ["شكل البيانات", "الأداة الأنسب", "مثال", "ملاحظة حرفة"],
            en: ["Data shape", "Best-fit tool", "Example", "Craft note"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة واحدة قادمة مرة",
                "`Future`",
                "جلب ملف مستخدم",
                "مهلة وإعادة محاولة عند الخطأ",
              ],
              cellsEn: [
                "One value coming once",
                "Future",
                "Fetching a user profile",
                "Timeout and retry on error",
              ],
            },
            {
              cellsAr: [
                "قيم متتابعة عبر الزمن",
                "`Stream`",
                "رسائل محادثة، موقع",
                "إلغاء الاشتراك عند المغادرة",
              ],
              cellsEn: [
                "Successive values over time",
                "Stream",
                "Chat messages, location",
                "Cancel subscription on leaving",
              ],
            },
            {
              cellsAr: [
                "بحث أثناء الكتابة",
                "`Stream` مع تخفيف تكرار",
                "نتائج بحث فورية",
                "إلغاء أو تجاهل الردود القديمة ضد السباق",
              ],
              cellsEn: [
                "Search as you type",
                "Stream with debouncing",
                "Instant search results",
                "Cancel or ignore stale replies against races",
              ],
            },
            {
              cellsAr: [
                "طلبات مستقلة متزامنة",
                "`Future.wait`",
                "ملف وإعدادات وإشعارات",
                "توازٍ فقط عند الاستقلال الحقيقي",
              ],
              cellsEn: [
                "Independent concurrent requests",
                "Future.wait",
                "Profile, settings, notifications",
                "Parallelism only when truly independent",
              ],
            },
            {
              cellsAr: [
                "تحديثات قاعدة بيانات محلية",
                "`Stream` من طبقة البيانات",
                "قائمة مهام حية",
                "الواجهة تقرأ التيار ولا تستعلم يدويًا",
              ],
              cellsEn: [
                "Local database updates",
                "Stream from the data layer",
                "A live task list",
                "UI reads the stream, never polls manually",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الفراغ ليس خطأ",
            en: "Tip: empty is not an error",
          },
          body: {
            ar: "نجاح بلا نتائج حالة شرعية تستحق تصميمًا يشرح ويقترح فعلًا — «لا دورات بعد، ابدأ بإنشاء أول دورة» — لا رسالة خطأ تخيف المستخدم ولا فراغًا يبدو عطلًا. الخلط بين الفراغ والخطأ من أكثر عيوب الواجهات غير المتزامنة شيوعًا.",
            en: "Success with no results is a legitimate state deserving design that explains and suggests an action—'No courses yet, create your first'—not a frightening error message or emptiness looking like a malfunction. Confusing empty with error is among the most common async UI defects.",
          },
        },
      },
      {
        title: {
          ar: "الإلغاء والسباقات: حين يصل الماضي بعد الحاضر",
          en: "Cancellation and races: when the past arrives after the present",
        },
        paragraphs: {
          ar: [
            "**السباق** (`Race Condition`) في الواجهة يحدث حين يتنافس طلبان على تحديث الحالة نفسها ويصل الأقدم أخيرًا. سيناريو البحث الكلاسيكي: تكتب «دار» فينطلق طلب، تكمل «دارت» فينطلق ثانٍ أسرع يعود أولًا ويعرض نتائج صحيحة، ثم يعود طلب «دار» البطيء ويدهسها بنتائج لا تطابق النص الظاهر. المستخدم يرى نتائج خاطئة بلا أي خطأ في السجلات. علاجان ناضجان: **الإلغاء** — إلغاء الطلب أو الاشتراك السابق عند إطلاق جديد، وهو الأفضل حين تدعمه الطبقة تحتك — أو **الختم التسلسلي**: كل طلب يحمل رقمًا متزايدًا، وعند وصول رد لا يُقبل إلا إذا كان رقمه هو الأحدث، وإلا يُتجاهل بصمت. تخفيف التكرار (`Debounce`) — انتظار توقف الكتابة لحظة قبل الإطلاق — يقلل عدد الطلبات أصلًا ويخفف السباق لكنه لا يلغيه وحده، فاجمعه مع أحد العلاجين.",
            "الإلغاء الآمن يمتد لدورة حياة الشاشة: طلب اكتمل بعد مغادرة المستخدم الشاشة لا يجب أن ينادي `setState` على ودجت ميت، فالنتيجة استثناء «`setState` بعد `dispose`» الشهير. الدفاعات مرتبة من الأقوى: إلغاء الاشتراكات والمؤقتات في `dispose`، وفحص `mounted` بعد كل `await` قبل لمس الواجهة، ونقل الطلبات المشتركة إلى مالك حالة يعيش أطول من الشاشة فلا تموت بموتها ولا تحدّث ميتًا. لاحظ أن `Future` نفسه لا يُلغى في `Dart` — لا توجد آلية إلغاء مدمجة للمستقبلات — فالإلغاء يعني تجاهل النتيجة عند وصولها أو إلغاء العملية تحتها إن دعمت ذلك مكتبة الشبكة، بينما اشتراكات `Stream` قابلة للإلغاء صراحة بـ`cancel`. فهم هذا الفرق يمنع وعود إلغاء وهمية في التصميم ويوجهك للختم التسلسلي حيث لا إلغاء حقيقيًا.",
          ],
          en: [
            "A UI **race condition** occurs when two requests compete to update the same state and the older arrives last. The classic search scenario: you type 'dar' launching a request, complete 'dart' launching a faster second that returns first showing correct results, then the slow 'dar' request returns and overwrites them with results not matching the visible text. The user sees wrong results with no error in any log. Two mature cures: **cancellation**—cancel the previous request or subscription when launching a new one, best when the layer beneath supports it—or **sequence stamping**: each request carries an increasing number, and a response is accepted only if its number is the latest, otherwise silently ignored. Debouncing—waiting for typing to pause before launching—reduces request count and eases races but does not eliminate them alone, so combine it with one of the cures.",
            "Safe cancellation extends to screen lifecycle: a request completing after the user leaves must not call setState on a dead widget, producing the famous 'setState after dispose' exception. Defenses ordered strongest first: cancel subscriptions and timers in `dispose`, check `mounted` after every await before touching the UI, and move shared requests to a state owner outliving the screen so they neither die with it nor update the dead. Note that a Future itself cannot be cancelled in Dart—there is no built-in future cancellation—so cancellation means ignoring the result on arrival or cancelling the underlying operation if the network library supports it, while Stream subscriptions are explicitly cancellable via `cancel`. Understanding this difference prevents illusory cancellation promises in design and points you to sequence stamping where no real cancellation exists.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Sequence stamping: stale responses are ignored.
class SearchController {
  int _latestRequest = 0;
  List<String> results = const [];

  Future<void> search(String query) async {
    final requestId = ++_latestRequest;
    final found = await fetchResults(query); // may be slow
    if (requestId != _latestRequest) {
      return; // a newer search superseded this one: ignore
    }
    results = found;
    // notify UI here (setState / state owner update)
  }
}

// In a widget, also guard the lifecycle after every await:
//   final data = await fetchData();
//   if (!mounted) return;
//   setState(() => _data = data);
//
// And cancel stream subscriptions in dispose:
//   @override
//   void dispose() {
//     _subscription.cancel();
//     super.dispose();
//   }`,
          explanation: {
            ar: "الختم التسلسلي يجعل الرد الأقدم يُتجاهل عند وصوله متأخرًا، وفحص `mounted` وإلغاء الاشتراك في `dispose` يحميان دورة حياة الشاشة.",
            en: "Sequence stamping makes the older response ignored on late arrival, while the mounted check and cancelling subscriptions in dispose protect screen lifecycle.",
          },
          expectedOutput: `// Type "dar" then "dart" quickly:
// "dart" results arrive first and display.
// "dar" results arrive later and are ignored.
// The UI always matches the visible text.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا تعرض خطأ خامًا للمستخدم",
            en: "Security: never show raw errors to the user",
          },
          body: {
            ar: "استثناءات الشبكة والخادم الخام قد تسرب عناوين داخلية وبنية نظام ورموز تتبع. سجّل التفاصيل في أدوات المراقبة، واعرض للمستخدم رسالة مصنفة بلغة بشرية مع فعل تالٍ واضح كإعادة المحاولة.",
            en: "Raw network and server exceptions can leak internal addresses, system structure, and trace codes. Log details to monitoring tools, and show the user a classified human-language message with a clear next action like retry.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إنشاء المستقبل داخل `build`",
          en: "Creating the future inside build",
        },
        body: {
          ar: "كل إعادة بناء تطلق طلبًا جديدًا وتعيد الشاشة لحالة التحميل في وميض وكلفة مهدورة، وقد تخلق حلقة طلبات لا نهائية. أنشئ المستقبل في `initState` أو مالك الحالة، ومرّره إلى `FutureBuilder` جاهزًا.",
          en: "Every rebuild launches a new request and resets the screen to loading in flicker and wasted cost, possibly creating an endless request loop. Create the future in initState or the state owner and pass it ready to FutureBuilder.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ابتلاع الأخطاء بصمت",
          en: "Swallowing errors silently",
        },
        body: {
          ar: "`catch` فارغ أو تجاهل `snapshot.hasError` يحول أعطالًا قابلة للتشخيص إلى شاشات فارغة غامضة يستحيل دعمها. كل خطأ يُسجّل ويُصنف ويُعرض حالة قابلة لفعل، أو يُعاد رميه لمن يستطيع معالجته.",
          en: "An empty catch or ignoring snapshot.hasError turns diagnosable failures into mysterious blank screens impossible to support. Every error is logged, classified, and rendered as an actionable state, or rethrown to whoever can handle it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اشتراكات لا تُلغى و`setState` بعد `dispose`",
          en: "Subscriptions never cancelled and setState after dispose",
        },
        body: {
          ar: "اشتراك `Stream` منسي يستمر يعمل على شاشة ميتة، يسرب الذاكرة وقد ينادي `setState` بعد التخلص فينهار التطبيق. ألغِ في `dispose`، وافحص `mounted` بعد كل `await` قبل لمس الواجهة.",
          en: "A forgotten Stream subscription keeps firing on a dead screen, leaking memory and possibly calling setState after disposal, crashing the app. Cancel in dispose, and check mounted after every await before touching the UI.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شاشة بحث بلا سباقات",
          en: "A race-free search screen",
        },
        prompt: {
          ar: "صمم منطق بحث أثناء الكتابة: كل تغيير نص يطلق طلبًا بعد تخفيف تكرار 300 مللي ثانية، والردود القديمة لا تدهس الجديدة أبدًا، والحالات الأربع معروضة. اكتب صنف المتحكم بلغة `Dart` مع دالة جلب وهمية متغيرة السرعة تثبت السباق وعلاجه.",
          en: "Design search-as-you-type logic: each text change launches a request after 300ms debouncing, stale responses never overwrite fresh ones, and the four states render. Write the controller class in Dart with a variable-speed fake fetch proving the race and its cure.",
        },
        requirements: {
          ar: [
            "تخفيف تكرار بمؤقت يُلغى ويُعاد عند كل تغيير نص.",
            "ختم تسلسلي أو إلغاء يمنع الرد الأقدم من الدهس.",
            "حالات تحميل وخطأ وفراغ وبيانات ممثلة في حالة المتحكم.",
            "إثبات عملي: طلب بطيء قديم لا يغير نتيجة طلب سريع جديد.",
          ],
          en: [
            "Debouncing with a timer cancelled and restarted on each text change.",
            "Sequence stamping or cancellation preventing stale overwrite.",
            "Loading, error, empty, and data states represented in controller state.",
            "Practical proof: a slow old request does not change a fast new result.",
          ],
        },
        hint: {
          ar: "اجعل سرعة الجلب الوهمي عكس طول النص: القصير بطيء والطويل سريع، فيصل الجديد أولًا حتمًا ويختبر ختمك.",
          en: "Make fake fetch speed inverse to text length: short is slow, long is fast, so the new necessarily arrives first and tests your stamping.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:async';

enum SearchPhase { loading, error, empty, data }

class SearchController {
  SearchPhase phase = SearchPhase.empty;
  List<String> results = const [];
  Timer? _debounce;
  int _latest = 0;

  // Fake fetch: short queries are slow, long ones fast.
  Future<List<String>> _fetch(String query) async {
    final millis = query.length <= 3 ? 400 : 50;
    await Future<void>.delayed(Duration(milliseconds: millis));
    if (query == 'boom') throw StateError('server down');
    return query.isEmpty ? const [] : ['result for \$query'];
  }

  void onQueryChanged(String query) {
    _debounce?.cancel();
    _debounce = Timer(const Duration(milliseconds: 300), () {
      _run(query);
    });
  }

  Future<void> _run(String query) async {
    final id = ++_latest;
    phase = SearchPhase.loading;
    try {
      final found = await _fetch(query);
      if (id != _latest) return; // stale: ignore
      results = found;
      phase = found.isEmpty
          ? SearchPhase.empty
          : SearchPhase.data;
    } catch (_) {
      if (id != _latest) return;
      phase = SearchPhase.error;
    }
  }

  void dispose() => _debounce?.cancel();
}

Future<void> main() async {
  final controller = SearchController();
  controller.onQueryChanged('dar');
  await Future<void>.delayed(
    const Duration(milliseconds: 350),
  );
  controller.onQueryChanged('dart');
  await Future<void>.delayed(
    const Duration(milliseconds: 900),
  );
  print('phase: \${controller.phase}');
  print('results: \${controller.results}');
  controller.dispose();
}`,
          explanation: {
            ar: "التخفيف يقلل الطلبات والختم التسلسلي يمنع الدهس، والحالات الأربع صريحة في المتحكم؛ الطلب البطيء القديم يصل أخيرًا ويُتجاهل.",
            en: "Debouncing reduces requests and sequence stamping prevents overwrite, with the four states explicit in the controller; the slow old request arrives last and is ignored.",
          },
        },
      },
      {
        title: {
          ar: "تحميل متوازٍ بمهلة وتصنيف أخطاء",
          en: "Parallel loading with timeout and error classification",
        },
        prompt: {
          ar: "اكتب دالة تحمل ثلاثة أجزاء مستقلة لشاشة — ملف وإعدادات وإشعارات — بالتوازي تحت مهلة شاملة ثانيتين، وتصنف النتيجة إلى نجاح كامل أو مهلة منتهية أو خطأ جزئي، بحيث لا يسقط فشل الإشعارات وحده الشاشة كلها.",
          en: "Write a function loading three independent screen parts—profile, settings, notifications—in parallel under an overall two-second timeout, classifying the outcome as full success, timeout, or partial error, so notifications failing alone does not sink the whole screen.",
        },
        requirements: {
          ar: [
            "الأجزاء الثلاثة تنطلق معًا لا تسلسليًا.",
            "مهلة شاملة تحول التعليق إلى نتيجة مصنفة لا انتظار أبدي.",
            "فشل جزء غير حرج يعرض الشاشة بدونه مع تنبيه، لا شاشة خطأ كاملة.",
            "فشل جزء حرج كالملف يعرض حالة خطأ قابلة لإعادة المحاولة.",
          ],
          en: [
            "The three parts launch together, not sequentially.",
            "An overall timeout turns hanging into a classified outcome, not eternal waiting.",
            "A non-critical part failing renders the screen without it plus a notice, not a full error screen.",
            "A critical part like profile failing renders a retryable error state.",
          ],
        },
        hint: {
          ar: "التقط خطأ الجزء غير الحرج داخل مستقبله نفسه وأعد قيمة احتياطية، فينجح `Future.wait` كليًا ما دامت الأجزاء الحرجة سليمة.",
          en: "Catch the non-critical part's error inside its own future and return a fallback value, so Future.wait succeeds overall while critical parts are healthy.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:async';

Future<String> _part(String name, int millis,
    {bool fail = false}) async {
  await Future<void>.delayed(Duration(milliseconds: millis));
  if (fail) throw StateError('\$name unavailable');
  return name;
}

Future<void> loadHome({bool notificationsDown = false}) async {
  // Non-critical part: failure becomes a fallback, not a crash.
  final notifications = _part('notifications', 300,
          fail: notificationsDown)
      .catchError((Object _) => 'notifications (offline)');

  try {
    final parts = await Future.wait([
      _part('profile', 400), // critical
      _part('settings', 200), // critical
      notifications,
    ]).timeout(const Duration(seconds: 2));
    print('screen ready: \$parts');
  } on TimeoutException {
    print('timeout state: show retry, never hang');
  } catch (error) {
    print('critical error state with retry: \$error');
  }
}

Future<void> main() async {
  await loadHome();
  await loadHome(notificationsDown: true);
}`,
          explanation: {
            ar: "التوازي تحت مهلة شاملة، وفشل الجزء غير الحرج يُحتوى داخل مستقبله بقيمة احتياطية فلا تسقط الشاشة، بينما فشل الحرج يصنف حالة خطأ قابلة لإعادة المحاولة.",
            en: "Parallelism under an overall timeout, with non-critical failure contained inside its future via a fallback so the screen stands, while critical failure classifies as a retryable error state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Future` قيمة واحدة قادمة و`Stream` سلسلة قيم عبر الزمن؛ `await` يعلق دالتك فقط ولا يحجب خيط الواجهة.",
      "كل شاشة غير متزامنة تعرض أربع حالات: تحميل وخطأ وفراغ وبيانات، والفراغ ليس خطأ.",
      "المستقبل يُنشأ في `initState` أو مالك الحالة لا في `build`، وإعادة المحاولة تنشئ مستقبلًا جديدًا.",
      "الطلبات المستقلة تتوازى بـ`Future.wait` تحت مهلات، والأخطاء تصنف ولا تبتلع صامتًا أبدًا.",
      "السباقات تعالج بالإلغاء أو الختم التسلسلي، والاشتراكات تُلغى في `dispose` مع فحص `mounted` بعد كل `await`.",
    ],
    takeawaysEn: [
      "Future is one coming value and Stream a series over time; await suspends only your function and never blocks the UI thread.",
      "Every asynchronous screen renders four states: loading, error, empty, and data—and empty is not an error.",
      "The future is created in initState or the state owner, not build, and retry creates a new future.",
      "Independent requests parallelize via Future.wait under timeouts, and errors are classified, never silently swallowed.",
      "Races are cured by cancellation or sequence stamping, and subscriptions cancel in dispose with a mounted check after every await.",
    ],
    glossary: [
      {
        term: "Future",
        definition: {
          ar: "وعد بقيمة واحدة ستأتي لاحقًا أو بخطأ سيقع لاحقًا، وحدة البرمجة غير المتزامنة في `Dart`.",
          en: "A promise of one value coming later or an error occurring later, the unit of asynchronous programming in Dart.",
        },
      },
      {
        term: "Stream",
        definition: {
          ar: "سلسلة أحداث عبر الزمن قد تكون بيانات أو أخطاء ثم إغلاقًا، لمستهلك واحد أو بث لمتعددين.",
          en: "A series of events over time that may be data or errors then closure, for one consumer or broadcast to many.",
        },
      },
      {
        term: "Race Condition",
        definition: {
          ar: "تنافس طلبين على تحديث الحالة نفسها فيصل الأقدم أخيرًا ويدهس الأحدث بنتيجة قديمة.",
          en: "Two requests competing to update the same state where the older arrives last and overwrites the newer with a stale result.",
        },
      },
      {
        term: "Debounce",
        definition: {
          ar: "تأجيل إطلاق عملية حتى يتوقف الإدخال لحظة، فيقل عدد الطلبات أثناء الكتابة المتواصلة.",
          en: "Delaying an operation until input pauses briefly, reducing request count during continuous typing.",
        },
      },
      {
        term: "AsyncSnapshot",
        definition: {
          ar: "لقطة حالة الانتظار في `FutureBuilder` و`StreamBuilder` تحمل الحالة والبيانات أو الخطأ.",
          en: "The waiting-state snapshot in FutureBuilder and StreamBuilder carrying state and data or error.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-async-future-stream-demo.dart
// Pure Dart: parallel futures, a stream pipeline, the four
// states, and a race cured by sequence stamping.
// Run: dart run flutter-async-future-stream-demo.dart

import 'dart:async';

Future<String> fetchPart(String name, int millis) async {
  await Future<void>.delayed(Duration(milliseconds: millis));
  return name;
}

Future<void> parallelDemo() async {
  final parts = await Future.wait([
    fetchPart('profile', 120),
    fetchPart('settings', 80),
    fetchPart('notifications', 160),
  ]).timeout(const Duration(seconds: 2));
  print('parallel loaded \$parts '
      '(parallel, not 120+80+160 sequential)');
}

Future<void> streamDemo() async {
  final ticks = Stream<int>.periodic(
    const Duration(milliseconds: 30),
    (count) => count + 1,
  ).take(4);
  final doubled = ticks
      .where((value) => value.isEven)
      .map((value) => value * 10);
  await for (final value in doubled) {
    print('stream event: \$value');
  }
  print('stream closed');
}

Future<List<String>> fakeSearch(String query) async {
  // Short queries slow, long queries fast: forces a race.
  final millis = query.length <= 3 ? 200 : 40;
  await Future<void>.delayed(Duration(milliseconds: millis));
  return ['results for \$query'];
}

Future<void> raceDemo() async {
  var latest = 0;
  var displayed = <String>[];

  Future<void> search(String query) async {
    final id = ++latest;
    final found = await fakeSearch(query);
    if (id != latest) {
      print('stale reply for "\$query" ignored');
      return;
    }
    displayed = found;
    print('displayed: \$displayed');
  }

  final slow = search('dar');
  final fast = search('dart');
  await Future.wait([slow, fast]);
  print('final UI matches latest text: \$displayed');
}

Future<void> fourStatesDemo() async {
  Future<List<String>> load(bool fail, bool empty) async {
    await Future<void>.delayed(
      const Duration(milliseconds: 20),
    );
    if (fail) throw StateError('server down');
    return empty ? const [] : const ['Dart Basics'];
  }

  for (final scenario in [
    (fail: false, empty: false),
    (fail: false, empty: true),
    (fail: true, empty: false),
  ]) {
    print('state: loading');
    try {
      final data = await load(scenario.fail, scenario.empty);
      print(data.isEmpty
          ? 'state: empty (not an error)'
          : 'state: data \$data');
    } catch (error) {
      print('state: error with retry ($error)');
    }
  }
}

Future<void> main() async {
  await parallelDemo();
  await streamDemo();
  await raceDemo();
  await fourStatesDemo();
}`,
    quiz: [
      {
        questionAr:
          "شاشة تنشئ مستقبل جلب البيانات داخل `build` وتمريره إلى `FutureBuilder`، فكل دوران للشاشة أو فتح لوحة مفاتيح يعيد التحميل من الصفر مع وميض. ما الإصلاح الصحيح؟",
        questionEn:
          "A screen creates its data-fetch future inside build and passes it to FutureBuilder, so every rotation or keyboard opening reloads from scratch with flicker. What is the correct fix?",
        optionsAr: [
          "إضافة مؤشر تحميل أكبر يخفي الوميض",
          "تعطيل دوران الشاشة ولوحة المفاتيح",
          "إنشاء المستقبل مرة في `initState` أو مالك الحالة وتمريره جاهزًا إلى `build`",
          "استبدال `FutureBuilder` بـ`setState` داخل `build`",
        ],
        optionsEn: [
          "Add a bigger loading indicator hiding the flicker",
          "Disable screen rotation and the keyboard",
          "Create the future once in initState or the state owner and pass it ready into build",
          "Replace FutureBuilder with setState inside build",
        ],
        answer: 2,
        explanationAr:
          "`build` تُستدعى لأسباب كثيرة لا علاقة لها بالبيانات؛ إنشاء المستقبل فيها يعيد إطلاق الطلب كل مرة. مكانه `initState` أو مالك الحالة مرة واحدة.",
        explanationEn:
          "build is called for many reasons unrelated to data; creating the future there relaunches the request every time. Its place is initState or the state owner, once.",
      },
      {
        questionAr:
          "بحث أثناء الكتابة يعرض أحيانًا نتائج لا تطابق النص الظاهر، بلا أي خطأ في السجلات، خاصة على شبكة بطيئة. ما التشخيص والعلاج؟",
        questionEn:
          "Search-as-you-type sometimes shows results not matching the visible text, with no error in logs, especially on a slow network. What is the diagnosis and cure?",
        optionsAr: [
          "سباق طلبات: الرد الأقدم يصل أخيرًا ويدهس الأحدث؛ العلاج إلغاء السابق أو ختم تسلسلي يتجاهل القديم",
          "ذاكرة تخزين مؤقت فاسدة؛ العلاج مسح التطبيق",
          "خطأ خادم صامت؛ العلاج إعادة تشغيل الخادم",
          "ودجتات كثيرة؛ العلاج تقليل عدد النتائج المعروضة",
        ],
        optionsEn: [
          "A request race: the older reply arrives last and overwrites the newer; cure by cancelling the previous or sequence-stamping to ignore stale replies",
          "Corrupt cache memory; cure by clearing the app",
          "A silent server error; cure by restarting the server",
          "Too many widgets; cure by reducing displayed results",
        ],
        answer: 0,
        explanationAr:
          "غياب الأخطاء مع نتائج قديمة تدهس جديدة هو توقيع السباق الكلاسيكي؛ الإلغاء أو الختم التسلسلي يضمن أن المعروض يطابق أحدث طلب فقط.",
        explanationEn:
          "No errors with stale results overwriting fresh ones is the classic race signature; cancellation or sequence stamping guarantees the display matches only the latest request.",
      },
      {
        questionAr:
          "شاشة تحمل ملف مستخدم وإعدادات وإشعارات بثلاثة `await` متسلسلة، كل طلب ثانية، فتستغرق ثلاث ثوانٍ رغم استقلال الطلبات. ما التحسين الصحيح وحدوده؟",
        questionEn:
          "A screen loads profile, settings, and notifications with three sequential awaits, each request one second, taking three seconds despite independence. What is the correct improvement and its limit?",
        optionsAr: [
          "حذف طلب الإشعارات نهائيًا من التطبيق",
          "جعل الدالة `async void` فتصبح أسرع",
          "تخزين النتائج في متغيرات عالمية دون انتظار",
          "`Future.wait` لإطلاقها معًا فتصبح نحو ثانية، بشرط استقلالها فعلًا وعدم إغراق الخادم",
        ],
        optionsEn: [
          "Delete the notifications request from the app entirely",
          "Make the function async void so it becomes faster",
          "Store results in global variables without awaiting",
          "Future.wait to launch them together for about one second, provided they are truly independent and do not flood the server",
        ],
        answer: 3,
        explanationAr:
          "الاستقلال الحقيقي يعني أن التوازي آمن ومكسبه زمن أبطأ طلب لا مجموعها؛ أما التبعية الحقيقية فتفرض التسلسل، والإفراط في التوازي يغرق الخادم.",
        explanationEn:
          "True independence means parallelism is safe and gains the slowest request's time, not the sum; genuine dependency forces sequence, and excessive parallelism floods the server.",
      },
      {
        questionAr:
          "مستخدم يغادر شاشة أثناء طلب جارٍ، وعند اكتمال الطلب ينهار التطبيق باستثناء `setState` بعد `dispose`. ما الدفاع الصحيح مرتبًا؟",
        questionEn:
          "A user leaves a screen during an in-flight request, and on completion the app crashes with setState after dispose. What is the correct layered defense?",
        optionsAr: [
          "منع المستخدم من مغادرة الشاشة حتى يكتمل الطلب",
          "إلغاء الاشتراكات في `dispose` وفحص `mounted` بعد كل `await` قبل لمس الواجهة",
          "التقاط الاستثناء وابتلاعه بصمت في كل مكان",
          "إطالة مهلة الطلب حتى لا يكتمل أبدًا",
        ],
        optionsEn: [
          "Prevent the user from leaving the screen until the request completes",
          "Cancel subscriptions in dispose and check mounted after every await before touching the UI",
          "Catch the exception and swallow it silently everywhere",
          "Lengthen the request timeout so it never completes",
        ],
        answer: 1,
        explanationAr:
          "دورة حياة الشاشة أقصر من الطلب أحيانًا؛ الإلغاء في `dispose` وفحص `mounted` بعد الانتظار يمنعان تحديث ودجت ميت دون حبس المستخدم أو ابتلاع أخطاء.",
        explanationEn:
          "Screen lifecycle is sometimes shorter than the request; cancelling in dispose and checking mounted after awaiting prevent updating a dead widget without imprisoning the user or swallowing errors.",
      },
    ],
  },
  {
    slug: "flutter-http-json-models",
    titleAr:
      "استهلاك `REST` في `Flutter`: حزمة `http` ونماذج `JSON` ورسم الأخطاء",
    titleEn:
      "Consuming REST in Flutter: the http package, JSON models, and error mapping",
    summaryAr:
      "الدرس الثالث في وحدة `Flutter` الثانية، ويبني على إدارة الحالة والبرمجة غير المتزامنة من الدرسين السابقين، ويُفضّل قبله إتمام دورة `REST/OpenAPI` في المسار الموجّه حتى تقرأ العقد الذي تستهلكه هنا بوصفك عميلًا. نبني طبقة شبكة محترفة بحزمة `http`: طلبات `GET` و`POST` بترويسات صحيحة، وفك ترميز `JSON` إلى نماذج `Dart` آمنة النوع بـ`fromJson` و`toJson` بدل خرائط مبعثرة في الواجهة، ومفاضلة صادقة بين كتابة النماذج يدويًا وتوليدها بـ`json_serializable` و`freezed`. ثم الحرفة التي تفرق الإنتاج عن العرض: رسم أخطاء الشبكة والخادم إلى أنواع مفهومة، والمهلات، وإعادة المحاولة بتأخير متزايد دون عاصفة طلبات، وفصل طبقة البيانات عن الواجهة بحيث تُختبر دون شبكة حقيقية.",
    summaryEn:
      "The third lesson in Flutter Unit 2, building on state management and asynchronous programming from the previous two lessons, ideally preceded by the REST/OpenAPI course in the guided path so you read the contract you consume here as a client. We build a professional network layer with the http package: GET and POST requests with correct headers, decoding JSON into type-safe Dart models with fromJson and toJson instead of scattered maps in the UI, and an honest trade-off between hand-writing models and generating them with json_serializable and freezed. Then the craft separating production from demo: mapping network and server errors to understandable types, timeouts, retry with exponential backoff without a request storm, and separating the data layer from the UI so it tests without a real network.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/data-and-backend/networking",
    prerequisitesAr: [
      "إتمام وحدة `Flutter` الأولى ودرسي إدارة الحالة والبرمجة غير المتزامنة في هذه الوحدة ضمن المسار الموجّه.",
      "يُفضّل بشدة إتمام دورة `REST/OpenAPI` قبل هذا الدرس: المناهج ورموز الحالة والترويسات وعقد الواجهة.",
      "إتقان أصناف `Dart` والخرائط والقوائم ومعالجة الاستثناءات من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "Flutter Unit 1 and this unit's state-management and asynchronous lessons completed in the guided path.",
      "The REST/OpenAPI course is strongly recommended before this lesson: methods, status codes, headers, and the API contract.",
      "Fluency with Dart classes, maps, lists, and exception handling from Unit 1.",
    ],
    objectivesAr: [
      "تنفيذ طلبات `GET` و`POST` بحزمة `http` بترويسات وجسم صحيحين وفحص رمز الحالة قبل فك الترميز.",
      "بناء نماذج `Dart` بـ`fromJson` و`toJson` تتحمل الحقول الناقصة والقيم الفارغة بوعي.",
      "المفاضلة بين النماذج اليدوية وتوليد الشيفرة بـ`json_serializable` و`freezed` بحسب حجم المشروع.",
      "رسم أخطاء الشبكة والخادم والمصادقة إلى أنواع خطأ مفهومة تعرضها الواجهة بتصرف مناسب.",
      "تطبيق مهلات وإعادة محاولة بتأخير متزايد على العمليات الآمنة فقط دون عاصفة طلبات.",
    ],
    objectivesEn: [
      "Execute GET and POST requests with the http package with correct headers and body, checking status code before decoding.",
      "Build Dart models with fromJson and toJson consciously tolerating missing fields and null values.",
      "Weigh hand-written models against code generation with json_serializable and freezed by project size.",
      "Map network, server, and auth errors to understandable error types the UI renders with suitable action.",
      "Apply timeouts and exponential-backoff retry to safe operations only, without a request storm.",
    ],
    explanationAr: [
      "طبقة الشبكة في تطبيق محترف ليست استدعاءات `http.get` مبعثرة داخل الودجتات، بل **طبقة بيانات** (`Data Layer`) لها حدود واضحة: مستودعات (`Repositories`) تعرض للواجهة دوال بلغة المجال — `fetchCourses()` تعيد `Future<List<Course>>` — وتخفي داخلها العناوين والترويسات وفك الترميز ورسم الأخطاء. هذا الفصل يشتري ثلاث خصائص دفعة واحدة: الواجهة لا تعرف شيئًا عن `JSON` فلا تتسرب خرائط ديناميكية إلى كل شاشة، والشبكة تُستبدل في الاختبار بعميل وهمي دون لمس الواجهة، وتغيير عقد الواجهة الخلفية يلمس طبقة واحدة لا التطبيق كله. حزمة `http` الرسمية هي نقطة البداية القياسية: `http.get` و`http.post` للطلبات البسيطة، و`http.Client` حين تحتاج إعادة استخدام اتصالات أو حقن عميل وهمي في الاختبار أو ترويسات مشتركة. بدائل أثقل مثل `dio` تضيف معترضات (`Interceptors`) وإلغاءً مدمجًا، وهي مشروعة عند الحاجة، لكن ابدأ بالقياسي حتى تؤلمك حدوده فعلًا، كما تعلمت في قرار إدارة الحالة.",
      "طلب صحيح يبدأ قبل الإرسال: عنوان مبني بـ`Uri` لا بدمج سلاسل يدوي يخطئ في الترميز، وترويسات معلنة — `Accept: application/json` لما تقبله، و`Content-Type: application/json` لما ترسله، و`Authorization: Bearer` للهوية — وجسم مرمّز بـ`jsonEncode` لا ببناء نصي هش. وعند الوصول، الترتيب لا يقبل العكس: **افحص رمز الحالة أولًا**، فالرد `500` بجسم `HTML` لصفحة خطأ إذا فككت ترميزه بوصفه `JSON` انفجر استثناء مضلل يخفي السبب الحقيقي. رموز `2xx` نجاح يُفك ترميزه، و`401`/`403` مشكلة مصادقة أو صلاحية تصرفها إعادة التوجيه أو التجديد، و`404` غياب مورد قد يكون حالة فراغ شرعية، و`422` أخطاء تحقق من الخادم تحمل تفاصيل للحقول، و`5xx` عطل خادم يستحق إعادة محاولة ورسالة عامة. هذا الرسم من رموز إلى معانٍ هو قلب حرفة العميل، وهو تطبيق مباشر لدلالات `HTTP` التي درستها في دورة `REST/OpenAPI` من جهة المصمم، والآن من جهة المستهلك.",
      "فك ترميز `JSON` يعيد خرائط وقوائم ديناميكية النوع، وتركها تتسرب إلى الواجهة يعني أن كل شاشة تكتب `data['title']` بلا تحقق مترجم، فيتحول خطأ إملائي في اسم حقل إلى انهيار وقت تشغيل عند المستخدم. الحل **نماذج** (`Models`): أصناف `Dart` بحقول آمنة النوع ودالة `fromJson` تحول الخريطة إلى كائن مرة واحدة عند الحدود، و`toJson` تعيد التحويل عند الإرسال. حرفة `fromJson` في التفاصيل: حقول قد تغيب فتأخذ قيمة افتراضية واعية لا انهيارًا، وأرقام قد تأتي `int` أو `double` بحسب الخادم فتُحوّل بـ`num`، وتواريخ نصية تُحلّل بـ`DateTime.parse` مع بديل آمن، وقوائم متداخلة تُحوّل عنصرًا عنصرًا. وحين تكبر النماذج وتتعدد، يصبح **توليد الشيفرة** (`Code Generation`) جذابًا: `json_serializable` يولّد `fromJson`/`toJson` من تعليقات توضيحية فيقلل الشيفرة النمطية وأخطاءها، و`freezed` يضيف عدم قابلية تعديل ومساواة قيمية واتحادات مختومة فوق التوليد. الثمن خطوة بناء (`build_runner`) وملفات مولدة يجب فهمها وعدم تعديلها يدويًا. القاعدة العملية: نماذج قليلة بسيطة تُكتب يدويًا بشفافية كاملة، ونماذج كثيرة متداخلة تتغير مع العقد تستحق التوليد؛ وفي الحالتين النموذج عند حدود الطبقة لا الخريطة الخام.",
      "أخطاء الشبكة واقع لا استثناء: انقطاع اتصال، مهلة منتهية، خادم ساقط، رمز منتهي. طبقة البيانات المحترفة **ترسم** (`Map`) هذه الفوضى إلى أنواع خطأ قليلة مفهومة — `NetworkError` و`AuthError` و`ServerError` و`NotFoundError` — تعرض الواجهة لكل منها تصرفه من درس الحالات الأربع، بدل تسريب استثناءات خام تحمل عناوين داخلية إلى الشاشة. **إعادة المحاولة** حرفة ذات حدين: طلب `GET` آمن (`Idempotent`) فشل بعطل عابر يستحق محاولات محدودة بتأخير متزايد (`Exponential Backoff`) مع عشوائية خفيفة (`Jitter`) حتى لا تتزامن آلاف العملاء في عاصفة على خادم يتعافى، بينما طلب `POST` ينشئ طلب شراء لا يعاد تلقائيًا أبدًا دون مفتاح عدم تكرار (`Idempotency Key`) وإلا اشترى المستخدم مرتين. المهلات لكل طلب، وسجل مراقبة بلا أسرار — لا تسجل ترويسة `Authorization` ولا أجسامًا حساسة — وعميل `http.Client` محقون قابل للاستبدال في الاختبار: بهذه الانضباطات تصبح طبقة الشبكة مكونًا هندسيًا قابلًا للاختبار والمراقبة، لا مجموعة استدعاءات تأمل أن تعمل على شبكة المستخدم الحقيقية المتقلبة.",
    ],
    explanationEn: [
      "A professional app's network layer is not http.get calls scattered inside widgets, but a **data layer** with clear boundaries: repositories exposing domain-language functions to the UI—`fetchCourses()` returning `Future<List<Course>>`—hiding URLs, headers, decoding, and error mapping inside. This separation buys three properties at once: the UI knows nothing of JSON so dynamic maps never leak into every screen, the network is replaceable in tests by a fake client without touching the UI, and a backend contract change touches one layer, not the whole app. The official http package is the standard starting point: `http.get` and `http.post` for simple requests, and `http.Client` when you need connection reuse, injecting a fake client in tests, or shared headers. Heavier alternatives like dio add interceptors and built-in cancellation, legitimate when needed, but start standard until its limits actually hurt, as you learned in the state-management decision.",
      "A correct request begins before sending: a URL built with `Uri`, not manual string concatenation that botches encoding; declared headers—`Accept: application/json` for what you accept, `Content-Type: application/json` for what you send, `Authorization: Bearer` for identity; and a body encoded with `jsonEncode`, not fragile text building. On arrival, the order is non-negotiable: **check the status code first**, because a 500 response with an HTML error-page body, decoded as JSON, explodes into a misleading exception hiding the real cause. 2xx codes are success to decode, 401/403 are auth or permission problems whose action is redirect or refresh, 404 is a missing resource that may be a legitimate empty state, 422 carries server validation details for fields, and 5xx is a server fault deserving retry and a general message. This mapping from codes to meanings is the heart of client craft, a direct application of the HTTP semantics you studied in the REST/OpenAPI course from the designer's side, now from the consumer's.",
      "JSON decoding returns dynamically-typed maps and lists, and letting them leak into the UI means every screen writes `data['title']` with no compiler check, turning a field-name typo into a runtime crash at the user. The answer is **models**: Dart classes with type-safe fields and a `fromJson` converting the map to an object once at the boundary, and `toJson` converting back on send. fromJson craft lives in details: fields may be absent and take a conscious default instead of crashing, numbers may arrive as int or double depending on the server and convert via `num`, text dates parse with `DateTime.parse` with a safe fallback, nested lists convert element by element. When models grow and multiply, **code generation** becomes attractive: json_serializable generates fromJson/toJson from annotations, cutting boilerplate and its errors, and freezed adds immutability, value equality, and sealed unions above generation. The price is a build step (`build_runner`) and generated files to understand and never hand-edit. The practical rule: few simple models are hand-written with full transparency, many nested models changing with the contract deserve generation; either way, the model sits at the layer boundary, not the raw map.",
      "Network errors are reality, not exception: dropped connection, expired timeout, fallen server, expired token. The professional data layer **maps** this chaos to a few understandable error types—NetworkError, AuthError, ServerError, NotFoundError—each rendered by the UI with its action from the four-states lesson, instead of leaking raw exceptions carrying internal addresses to the screen. **Retry** is a double-edged craft: a safe, idempotent GET failing transiently deserves limited attempts with exponential backoff and light jitter so thousands of clients do not synchronize into a storm on a recovering server, while a POST creating a purchase order is never auto-retried without an idempotency key, or the user buys twice. Timeouts on every request, monitoring logs without secrets—never log the Authorization header or sensitive bodies—and an injected http.Client replaceable in tests: with these disciplines the network layer becomes an engineerable, testable, observable component, not a set of calls hoping to work on the user's real flaky network.",
    ],
    sections: [
      {
        title: {
          ar: "طلب `GET` محترف: ترويسات ورمز حالة قبل فك الترميز",
          en: "A professional GET: headers and status code before decoding",
        },
        paragraphs: {
          ar: [
            "المستودع التالي يجسد حدود الطبقة: الواجهة تنادي `fetchCourses` فتحصل على نماذج أو خطأ مصنف، ولا ترى عنوانًا ولا خريطة ولا رمز حالة. لاحظ الترتيب الصارم داخل الدالة: بناء `Uri` بأجزاء مهيكلة، إرسال بترويسات معلنة ومهلة، فحص رمز الحالة ورسمه إلى خطأ مصنف، ثم فك الترميز والتحويل إلى نماذج أخيرًا. عميل `http.Client` محقون في الباني لا منشأ داخليًا، فيستطيع الاختبار تمرير عميل وهمي يعيد ردودًا معدة دون شبكة، وتستطيع بيئة الإنتاج تمرير عميل بترويسات مشتركة. هذه الحقنة الصغيرة هي الفرق بين شيفرة قابلة للاختبار وشيفرة لا تُختبر إلا على خادم حقيقي.",
            "رسم الأخطاء هنا مقصود بسيطًا وقابلًا للنمو: `401` إلى خطأ مصادقة، و`404` إلى غياب، و`5xx` إلى خطأ خادم، واستثناء الشبكة والمهلة إلى خطأ اتصال. الواجهة تستقبل أنواعًا قليلة فتعرض لكل تصرفه: إعادة توجيه لتسجيل الدخول، حالة فراغ، زر إعادة محاولة. لاحظ ما لا يحدث: لا رسالة استثناء خام تصل الشاشة، ولا تسجيل لترويسة الهوية، ولا فك ترميز لجسم خطأ بوصفه بيانات. وحين يضيف الخادم تفاصيل أخطاء منظمة في الجسم — كما تعلمت في نموذج أخطاء دورة `REST` — تستطيع الطبقة قراءتها وإرفاقها بالخطأ المصنف دون تغيير واجهة المستودع.",
          ],
          en: [
            "The repository below embodies layer boundaries: the UI calls `fetchCourses` and receives models or a classified error, seeing no URL, map, or status code. Notice the strict order inside: build a Uri from structured parts, send with declared headers and a timeout, check the status code and map it to a classified error, then decode and convert to models last. The http.Client is injected in the constructor, not created internally, so tests can pass a fake client returning prepared responses without a network, and production can pass a client with shared headers. This small injection is the difference between testable code and code testable only against a real server.",
            "Error mapping here is deliberately simple and growable: 401 to auth error, 404 to absence, 5xx to server error, network exception and timeout to connection error. The UI receives few types and renders each one's action: redirect to sign-in, empty state, retry button. Notice what does not happen: no raw exception message reaches the screen, no identity header is logged, no error body is decoded as data. And when the server adds structured error details in the body—as you learned in the REST course's error model—the layer can read and attach them to the classified error without changing the repository interface.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'dart:async';
import 'dart:convert';
import 'package:http/http.dart' as http;

sealed class ApiError implements Exception {
  const ApiError(this.message);
  final String message;
}

class AuthError extends ApiError {
  const AuthError() : super('session expired');
}

class NotFoundError extends ApiError {
  const NotFoundError() : super('resource not found');
}

class ServerError extends ApiError {
  const ServerError(super.message);
}

class NetworkError extends ApiError {
  const NetworkError() : super('connection failed');
}

class CourseRepository {
  CourseRepository(this._client, {required this.baseUrl});
  final http.Client _client;
  final String baseUrl;

  Future<List<Course>> fetchCourses(String token) async {
    final uri = Uri.parse('\$baseUrl/api/v1/courses');
    final http.Response response;
    try {
      response = await _client.get(
        uri,
        headers: {
          'Accept': 'application/json',
          'Authorization': 'Bearer \$token',
        },
      ).timeout(const Duration(seconds: 10));
    } on TimeoutException {
      throw const NetworkError();
    } on http.ClientException {
      throw const NetworkError();
    }
    // Status first: never decode an error body as data.
    switch (response.statusCode) {
      case 200:
        final decoded = jsonDecode(response.body) as List;
        return decoded
            .map((item) =>
                Course.fromJson(item as Map<String, dynamic>))
            .toList();
      case 401:
      case 403:
        throw const AuthError();
      case 404:
        throw const NotFoundError();
      default:
        throw ServerError('status \${response.statusCode}');
    }
  }
}`,
          explanation: {
            ar: "مستودع بحدود واضحة: عميل محقون قابل للاستبدال في الاختبار، ترويسات معلنة ومهلة، فحص رمز الحالة ورسمه قبل فك الترميز أخيرًا إلى نماذج.",
            en: "A repository with clear boundaries: injected client replaceable in tests, declared headers and timeout, status checked and mapped before decoding last into models.",
          },
          expectedOutput: `// 200 -> List<Course> models for the UI
// 401 -> AuthError (redirect to sign-in)
// 404 -> NotFoundError (empty state)
// 500 -> ServerError (retry state)
// No network -> NetworkError (offline message)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تسجل الأسرار أبدًا",
            en: "Warning: never log secrets",
          },
          body: {
            ar: "تسجيل الطلبات كاملة بترويساتها يسرب رموز `Authorization` إلى ملفات سجل قد تُشارك في تقارير أعطال. سجّل المنهج والمسار ورمز الحالة والزمن، واحجب الهوية والأجسام الحساسة دائمًا.",
            en: "Logging full requests with headers leaks Authorization tokens into log files that may be shared in crash reports. Log method, path, status code, and duration, and always redact identity and sensitive bodies.",
          },
        },
      },
      {
        title: {
          ar: "نماذج آمنة النوع: `fromJson` يدوي أم توليد شيفرة؟",
          en: "Type-safe models: hand-written fromJson or code generation?",
        },
        paragraphs: {
          ar: [
            "النموذج اليدوي الجيد يعلن حقوله أنواعًا صريحة، ويجعل الباني `const` حيث أمكن، ويعالج في `fromJson` غياب الحقول والقيم الفارغة والأرقام المرنة بوعي موثق: قيمة افتراضية هنا تعني قرار منتج — درس بلا مدة مدته صفر أم يُرفض؟ — لا مجرد إسكات للمترجم. `toJson` يعيد خريطة نظيفة للإرسال، والمساواة القيمية (`==` و`hashCode`) تجعل النماذج قابلة للمقارنة في الاختبارات وحالات الواجهة. كتابة هذا يدويًا لثلاثة نماذج شفافة وتعليمية؛ لثلاثين نموذجًا متداخلًا تتغير أسبوعيًا مع العقد تصبح عبئًا مصدر أخطاء نسخ ولصق، وهنا يدفع توليد الشيفرة ثمنه.",
            "`json_serializable` يقرأ تعليقات `@JsonSerializable` ويولّد دوال التحويل في ملف مصاحب، فتكتب الحقول فقط ويتولى الباقي، مع خيارات لأسماء حقول مختلفة بين `JSON` و`Dart` (`@JsonKey`). `freezed` يذهب أبعد: نماذج غير قابلة للتعديل مع `copyWith` ومساواة واتحادات مختومة لحالات مثل نتيجة عملية، فوق توليد `JSON` نفسه. المقايضة صادقة: التوليد يضيف خطوة `build_runner` يجب تشغيلها عند كل تغيير نموذج وملفات مولدة تدخل المستودع عادة، ومنحنى تعلم لأدواته؛ واليدوي يضيف شيفرة نمطية تنمو مع كل حقل وخطأ بشري محتمل في كل تحويل. قرار بحسب الحجم ووتيرة التغيير ككل قرارات هذه الوحدة، ويمكن البدء يدويًا والهجرة حين تؤلم الشيفرة النمطية فعلًا، لأن واجهة النموذج — حقول و`fromJson` و`toJson` — تبقى نفسها في الحالتين.",
          ],
          en: [
            "A good hand-written model declares explicit field types, makes its constructor const where possible, and handles absent fields, nulls, and flexible numbers in fromJson with documented consciousness: a default value here is a product decision—is a lesson without duration zero-length or rejected?—not merely silencing the compiler. toJson returns a clean map for sending, and value equality (`==` and `hashCode`) makes models comparable in tests and UI states. Writing this by hand for three models is transparent and educational; for thirty nested models changing weekly with the contract it becomes a copy-paste error source, and here code generation earns its price.",
            "json_serializable reads `@JsonSerializable` annotations and generates conversion functions in a companion file, so you write only fields and it handles the rest, with options for differing field names between JSON and Dart (`@JsonKey`). freezed goes further: immutable models with copyWith, equality, and sealed unions for states like an operation result, above the same JSON generation. The trade-off is honest: generation adds a build_runner step to run on every model change and generated files usually entering the repository, plus its tools' learning curve; hand-writing adds boilerplate growing with every field and possible human error in every conversion. A decision by size and change rate like every decision in this unit, and you can start hand-written and migrate when boilerplate actually hurts, because the model interface—fields, fromJson, toJson—stays the same either way.",
          ],
        },
        code: {
          language: "dart",
          snippet: `class Course {
  const Course({
    required this.slug,
    required this.title,
    required this.lessonsCount,
    required this.rating,
    this.level = 'beginner',
  });

  final String slug;
  final String title;
  final int lessonsCount;
  final double rating;
  final String level;

  factory Course.fromJson(Map<String, dynamic> json) {
    return Course(
      slug: json['slug'] as String,
      title: json['title'] as String,
      // Server may send 21 or 21.0: convert via num.
      lessonsCount: (json['lessons_count'] as num).toInt(),
      rating: (json['rating'] as num?)?.toDouble() ?? 0,
      // Absent field: conscious product default.
      level: json['level'] as String? ?? 'beginner',
    );
  }

  Map<String, dynamic> toJson() => {
        'slug': slug,
        'title': title,
        'lessons_count': lessonsCount,
        'rating': rating,
        'level': level,
      };

  @override
  bool operator ==(Object other) =>
      other is Course &&
      other.slug == slug &&
      other.title == title &&
      other.lessonsCount == lessonsCount;

  @override
  int get hashCode => Object.hash(slug, title, lessonsCount);
}`,
          explanation: {
            ar: "نموذج يدوي آمن النوع: أرقام مرنة عبر `num`، قيم افتراضية واعية للحقول الغائبة، `toJson` نظيف ومساواة قيمية للاختبار والمقارنة.",
            en: "A type-safe hand-written model: flexible numbers via num, conscious defaults for absent fields, clean toJson, and value equality for testing and comparison.",
          },
          expectedOutput: `// {"slug":"dart-basics","title":"Dart Basics",
//  "lessons_count":21.0}
// -> Course(slug: dart-basics, lessonsCount: 21,
//           rating: 0.0, level: beginner)`,
        },
        table: {
          title: {
            ar: "جدول قرار: يدوي أم توليد شيفرة للنماذج؟",
            en: "Decision table: hand-written or generated models?",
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
                "نماذج قليلة بسيطة مستقرة",
                "يدوي",
                "شفافية كاملة وصفر أدوات بناء",
                "شيفرة نمطية تنمو مع كل حقل",
              ],
              cellsEn: [
                "Few simple stable models",
                "Hand-written",
                "Full transparency, zero build tools",
                "Boilerplate growing with every field",
              ],
            },
            {
              cellsAr: [
                "نماذج كثيرة متداخلة تتغير مع العقد",
                "`json_serializable`",
                "تحويل مولّد بلا أخطاء نسخ ولصق",
                "خطوة `build_runner` وملفات مولدة",
              ],
              cellsEn: [
                "Many nested models changing with the contract",
                "json_serializable",
                "Generated conversion without copy-paste errors",
                "A build_runner step and generated files",
              ],
            },
            {
              cellsAr: [
                "حالات معقدة وعدم قابلية تعديل صارمة",
                "`freezed`",
                "`copyWith` ومساواة واتحادات مختومة",
                "منحنى تعلم وأدوات أثقل",
              ],
              cellsEn: [
                "Complex states and strict immutability",
                "freezed",
                "copyWith, equality, sealed unions",
                "Steeper learning curve and heavier tooling",
              ],
            },
            {
              cellsAr: [
                "تعلم الأساسيات أول مرة",
                "يدوي أولًا ثم هجرة",
                "فهم ما يولّده المولّد قبل اعتماده",
                "إعادة كتابة محدودة لاحقًا",
              ],
              cellsEn: [
                "Learning the fundamentals first time",
                "Hand-written first, migrate later",
                "Understanding what the generator generates before adopting it",
                "Limited rewriting later",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تعدّل الملفات المولدة يدويًا",
            en: "Note: never hand-edit generated files",
          },
          body: {
            ar: "ملفات `.g.dart` و`.freezed.dart` تُعاد كتابتها عند كل توليد، فأي تعديل يدوي يضيع صامتًا. غيّر النموذج والتعليقات التوضيحية ثم أعد تشغيل `build_runner`، واجعل المولّد مصدر الحقيقة الوحيد لملفاته.",
            en: "Files like `.g.dart` and `.freezed.dart` are rewritten on every generation, so any hand edit vanishes silently. Change the model and annotations, rerun build_runner, and let the generator be the sole source of truth for its files.",
          },
        },
      },
      {
        title: {
          ar: "إعادة المحاولة والمهلات: صمود دون عاصفة",
          en: "Retry and timeouts: resilience without a storm",
        },
        paragraphs: {
          ar: [
            "إعادة المحاولة قرار له ثلاثة أسئلة: هل العملية آمنة التكرار؟ هل الخطأ عابر يستحق؟ كم مرة وبأي انتظار؟ `GET` آمن بطبيعته، و`PUT` و`DELETE` آمنا التكرار دلاليًا في `REST` المنضبط، أما `POST` المنشئ فلا يعاد تلقائيًا دون مفتاح عدم تكرار يتفق عليه مع الخادم. الأخطاء العابرة — انقطاع لحظي، `502`/`503` أثناء نشر خادم — تستحق محاولات محدودة، بينما `400` و`401` و`422` لن تصلحها إعادة الطلب نفسه فتُعرض فورًا. الانتظار بين المحاولات يتزايد أسيًا — نصف ثانية، ثانية، ثانيتان — مع عشوائية خفيفة تكسر تزامن العملاء، وسقف إجمالي يمنع تعليق المستخدم دقائق. وكل محاولة لها مهلتها الخاصة، فلا تتحول ثلاث محاولات بلا مهلة إلى تعليق ثلاثي.",
            "طبّق إعادة المحاولة في طبقة البيانات حول العملية كلها لا داخل الواجهة، بحيث ترى الواجهة حالة تحميل واحدة ونتيجة نهائية واحدة، وتُختبر سياسة المحاولة بعميل وهمي يفشل مرتين ثم ينجح. وسجّل المحاولات في المراقبة بمقاييس مجمعة — معدل نجاح بعد إعادة محاولة مؤشر صحة خادم — دون أسرار. احذر النمط المعاكس الشائع: إعادة محاولة فورية لا نهائية داخل حلقة، تحول عطل خادم دقيقة واحدة إلى ملايين الطلبات تمنع تعافيه، وهي عاصفة إعادة المحاولة (`Retry Storm`) التي أسقطت أنظمة حقيقية. الصمود المهني محدود ومتأخر ومقاس، لا حماسي ولا نهائي.",
          ],
          en: [
            "Retry is a decision with three questions: is the operation safe to repeat? Is the error transient and deserving? How many times with what waiting? GET is safe by nature, PUT and DELETE are semantically idempotent in disciplined REST, while a creating POST is never auto-retried without an idempotency key agreed with the server. Transient errors—a momentary drop, 502/503 during a server deploy—deserve limited attempts, while 400, 401, and 422 will not be fixed by repeating the same request and render immediately. Waiting between attempts grows exponentially—half a second, one, two—with light jitter breaking client synchronization, and an overall cap preventing minutes of user hanging. Each attempt has its own timeout, so three attempts without timeouts do not become triple hanging.",
            "Apply retry in the data layer around the whole operation, not inside the UI, so the UI sees one loading state and one final outcome, and the retry policy tests with a fake client failing twice then succeeding. Log attempts to monitoring as aggregate metrics—success-after-retry rate is a server health signal—without secrets. Beware the common opposite pattern: immediate infinite retry in a loop, turning a one-minute server outage into millions of requests preventing its recovery, the retry storm that has felled real systems. Professional resilience is limited, delayed, and measured, not enthusiastic and endless.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'dart:async';
import 'dart:math';

// Retry only safe operations, only transient errors,
// with exponential backoff and jitter.
Future<T> withRetry<T>(
  Future<T> Function() operation, {
  int maxAttempts = 3,
  Duration baseDelay = const Duration(milliseconds: 500),
}) async {
  final random = Random();
  var attempt = 0;
  while (true) {
    attempt++;
    try {
      return await operation()
          .timeout(const Duration(seconds: 10));
    } on NetworkError {
      if (attempt >= maxAttempts) rethrow;
      final backoff = baseDelay * (1 << (attempt - 1));
      final jitter = Duration(
        milliseconds: random.nextInt(200),
      );
      await Future<void>.delayed(backoff + jitter);
    }
    // AuthError / NotFoundError are not caught here:
    // repeating the same request cannot fix them.
  }
}

// Usage: safe GET only.
// final courses = await withRetry(
//   () => repository.fetchCourses(token),
// );`,
          explanation: {
            ar: "إعادة محاولة محدودة للعمليات الآمنة والأخطاء العابرة فقط، بتأخير متزايد وعشوائية ومهلة لكل محاولة؛ أخطاء المصادقة والغياب لا تعاد.",
            en: "Limited retry for safe operations and transient errors only, with exponential backoff, jitter, and a per-attempt timeout; auth and absence errors are not retried.",
          },
          expectedOutput: `// Attempt 1: network drop -> wait ~500ms + jitter
// Attempt 2: network drop -> wait ~1000ms + jitter
// Attempt 3: success -> courses reach the UI once
// A 401 at any point: AuthError immediately, no retry`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: `POST` المنشئ لا يعاد دون مفتاح عدم تكرار",
            en: "Security: a creating POST is not retried without an idempotency key",
          },
          body: {
            ar: "إعادة طلب إنشاء طلب شراء أو دفع تلقائيًا قد تنشئ نسختين وتخصم مرتين إذا نجح الأول وضاع رده. لا تعيد إلا بمفتاح عدم تكرار (`Idempotency-Key`) يتعرف به الخادم على التكرار ويرجع النتيجة نفسها.",
            en: "Auto-retrying a purchase or payment creation may create two copies and charge twice if the first succeeded but its response was lost. Retry only with an idempotency key the server recognizes to return the same result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فك ترميز الجسم قبل فحص رمز الحالة",
          en: "Decoding the body before checking the status code",
        },
        body: {
          ar: "جسم خطأ `500` قد يكون `HTML` أو رسالة منظمة لا بياناتك؛ فك ترميزه بوصفه نموذجًا ينتج استثناءً مضللًا يخفي العطل الحقيقي. افحص الرمز وارسمه إلى خطأ مصنف أولًا، وفك الترميز للنجاح فقط.",
          en: "A 500 error body may be HTML or a structured message, not your data; decoding it as a model produces a misleading exception hiding the real fault. Check and map the code to a classified error first, decoding only success.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خرائط ديناميكية تتسرب إلى الواجهة",
          en: "Dynamic maps leaking into the UI",
        },
        body: {
          ar: "حين تكتب الشاشات `data['title']` بلا نماذج، يتحول كل خطأ حقل إلى انهيار وقت تشغيل ويستحيل إعادة هيكلة العقد بأمان. النماذج عند حدود طبقة البيانات، والواجهة تتعامل مع أنواع يتحقق منها المترجم.",
          en: "When screens write `data['title']` without models, every field error becomes a runtime crash and contract refactoring becomes unsafe. Models sit at the data-layer boundary; the UI handles compiler-checked types.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة محاولة عمياء لا نهائية",
          en: "Blind infinite retry",
        },
        body: {
          ar: "حلقة إعادة فورية بلا سقف ولا تأخير تحول عطل خادم مؤقت إلى عاصفة طلبات تمنع تعافيه وتستنزف بطارية المستخدم وبياناته. محاولات محدودة بتأخير متزايد وعشوائية، وللعمليات الآمنة فقط.",
          en: "An immediate retry loop without cap or delay turns a temporary server outage into a request storm preventing recovery and draining user battery and data. Limited attempts with exponential backoff and jitter, for safe operations only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مستودع دروس كامل بعميل وهمي قابل للاختبار",
          en: "A complete lessons repository with a testable fake client",
        },
        prompt: {
          ar: "اكتب مستودعًا يجلب دروس دورة بـ`GET` ويرسل إكمال درس بـ`POST`، بنموذج `Lesson` ورسم أخطاء مصنف، وعميل `http` محقون. ثم اكتب عميلًا وهميًا في الاختبار يعيد `200` مرة و`500` مرة ويثبت السلوكين دون شبكة.",
          en: "Write a repository fetching a course's lessons with GET and submitting lesson completion with POST, with a Lesson model, classified error mapping, and an injected http client. Then write a fake client in a test returning 200 once and 500 once, proving both behaviors without a network.",
        },
        requirements: {
          ar: [
            "العميل محقون في الباني، والمستودع لا ينشئ عميلًا داخليًا.",
            "`POST` يرسل `Content-Type: application/json` وجسمًا مرمّزًا بـ`jsonEncode`.",
            "رمز الحالة يفحص ويرسم قبل أي فك ترميز في العمليتين.",
            "العميل الوهمي يثبت نجاح الجلب ورسم `500` إلى خطأ خادم.",
          ],
          en: [
            "The client is injected in the constructor; the repository creates no internal client.",
            "POST sends Content-Type application/json and a jsonEncode-encoded body.",
            "Status code is checked and mapped before any decoding in both operations.",
            "The fake client proves fetch success and 500 mapping to a server error.",
          ],
        },
        hint: {
          ar: "حزمة `http` توفر `MockClient` في `package:http/testing.dart` يرد على الطلبات بدالة تعدها، وهو العميل الوهمي القياسي لهذا النمط.",
          en: "The http package provides MockClient in package:http/testing.dart answering requests with a function you prepare, the standard fake client for this pattern.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

class Lesson {
  const Lesson({required this.id, required this.title});
  final int id;
  final String title;

  factory Lesson.fromJson(Map<String, dynamic> json) =>
      Lesson(
        id: (json['id'] as num).toInt(),
        title: json['title'] as String,
      );
}

class LessonRepository {
  LessonRepository(this._client, {required this.baseUrl});
  final http.Client _client;
  final String baseUrl;

  Future<List<Lesson>> fetchLessons(String courseSlug) async {
    final response = await _client.get(
      Uri.parse('\$baseUrl/api/v1/courses/\$courseSlug/lessons'),
      headers: {'Accept': 'application/json'},
    ).timeout(const Duration(seconds: 10));
    if (response.statusCode != 200) {
      throw StateError('status \${response.statusCode}');
    }
    final decoded = jsonDecode(response.body) as List;
    return decoded
        .map((e) => Lesson.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<void> completeLesson(int lessonId) async {
    final response = await _client.post(
      Uri.parse('\$baseUrl/api/v1/lessons/\$lessonId/completions'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'completed': true}),
    ).timeout(const Duration(seconds: 10));
    if (response.statusCode < 200 ||
        response.statusCode >= 300) {
      throw StateError('status \${response.statusCode}');
    }
  }
}

Future<void> main() async {
  var calls = 0;
  final fake = MockClient((request) async {
    calls++;
    if (calls == 1) {
      return http.Response(
        jsonEncode([
          {'id': 1, 'title': 'Intro'},
          {'id': 2, 'title': 'Widgets'},
        ]),
        200,
        headers: {'content-type': 'application/json'},
      );
    }
    return http.Response('server error', 500);
  });
  final repository =
      LessonRepository(fake, baseUrl: 'https://api.example');
  final lessons = await repository.fetchLessons('flutter');
  print('fetched: \${lessons.map((l) => l.title).toList()}');
  try {
    await repository.fetchLessons('flutter');
  } on StateError catch (error) {
    print('mapped error: \$error');
  }
}`,
          explanation: {
            ar: "عميل محقون يستبدل بـ`MockClient` فيثبت النجاح ورسم الخطأ دون شبكة، و`POST` بترويسة وجسم صحيحين ورمز يفحص قبل فك الترميز.",
            en: "An injected client replaced by MockClient proves success and error mapping without a network, with POST carrying correct header and body and status checked before decoding.",
          },
        },
      },
      {
        title: {
          ar: "نموذج متداخل يتحمل عقدًا ناقصًا",
          en: "A nested model tolerating an incomplete contract",
        },
        prompt: {
          ar: "خادم يعيد دورة فيها قائمة دروس متداخلة، وبعض الدروس بلا مدة، والتقييم قد يغيب، وعدد الدروس قد يأتي عددًا عشريًا. اكتب نموذجين متداخلين بـ`fromJson` و`toJson` يتحملان ذلك بقرارات موثقة، واختبر جولة ذهاب وعودة (`Round-Trip`) كاملة.",
          en: "A server returns a course with a nested lesson list; some lessons lack duration, rating may be absent, and lesson count may arrive as a decimal. Write two nested models with fromJson and toJson tolerating this with documented decisions, and test a full round-trip.",
        },
        requirements: {
          ar: [
            "القائمة المتداخلة تحول عنصرًا عنصرًا إلى نماذج لا خرائط.",
            "المدة الغائبة والتقييم الغائب بقيم افتراضية موثقة كقرار منتج.",
            "الأرقام المرنة تحول عبر `num` دون انهيار على عشري.",
            "جولة `toJson` ثم `fromJson` تعيد نموذجًا مساويًا للأصل.",
          ],
          en: [
            "The nested list converts element by element to models, not maps.",
            "Absent duration and rating take defaults documented as product decisions.",
            "Flexible numbers convert via num without crashing on decimals.",
            "A toJson then fromJson round-trip returns a model equal to the original.",
          ],
        },
        hint: {
          ar: "عامل القائمة الغائبة كقائمة فارغة لا انهيارًا، ووثّق كل قيمة افتراضية بتعليق يشرح قرار المنتج خلفها.",
          en: "Treat an absent list as an empty list, not a crash, and document each default with a comment explaining the product decision behind it.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:convert';

class Lesson {
  const Lesson({required this.title, this.minutes = 0});
  final String title;
  // Product decision: unknown duration counts as 0 minutes
  // in totals, never blocks displaying the lesson.
  final int minutes;

  factory Lesson.fromJson(Map<String, dynamic> json) =>
      Lesson(
        title: json['title'] as String,
        minutes: (json['minutes'] as num?)?.toInt() ?? 0,
      );

  Map<String, dynamic> toJson() =>
      {'title': title, 'minutes': minutes};
}

class Course {
  const Course({
    required this.slug,
    required this.lessons,
    this.rating = 0,
  });
  final String slug;
  final List<Lesson> lessons;
  // Product decision: unrated courses show 0, not an error.
  final double rating;

  factory Course.fromJson(Map<String, dynamic> json) {
    final rawLessons = json['lessons'] as List? ?? const [];
    return Course(
      slug: json['slug'] as String,
      lessons: rawLessons
          .map((e) => Lesson.fromJson(e as Map<String, dynamic>))
          .toList(),
      rating: (json['rating'] as num?)?.toDouble() ?? 0,
    );
  }

  Map<String, dynamic> toJson() => {
        'slug': slug,
        'lessons': lessons.map((l) => l.toJson()).toList(),
        'rating': rating,
      };
}

void main() {
  const payload = '{"slug":"flutter-basics","lessons":['
      '{"title":"Intro","minutes":12},{"title":"Widgets"}]}';
  final course =
      Course.fromJson(jsonDecode(payload) as Map<String, dynamic>);
  print('lessons: \${course.lessons.length}, '
      'second minutes: \${course.lessons[1].minutes}, '
      'rating: \${course.rating}');
  final roundTrip = Course.fromJson(course.toJson());
  print('round-trip slug: \${roundTrip.slug}, '
      'lessons: \${roundTrip.lessons.length}');
}`,
          explanation: {
            ar: "نماذج متداخلة تتحمل غياب الحقول بقرارات منتج موثقة وأرقامًا مرنة عبر `num`، وجولة ذهاب وعودة تثبت سلامة التحويلين معًا.",
            en: "Nested models tolerating absent fields with documented product decisions and flexible numbers via num, with a round-trip proving both conversions together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقة بيانات بمستودعات تخفي العناوين و`JSON` عن الواجهة، وعميل `http` محقون قابل للاستبدال في الاختبار.",
      "رمز الحالة يفحص ويرسم إلى خطأ مصنف قبل فك الترميز دائمًا؛ لا تفك جسم خطأ بوصفه بيانات.",
      "النماذج آمنة النوع عند الحدود، يدوية للصغير وبتوليد شيفرة للكثير المتغير مع العقد.",
      "الأخطاء ترسم إلى أنواع قليلة مفهومة، ولا أسرار في السجلات أبدًا.",
      "إعادة المحاولة للعمليات الآمنة والأخطاء العابرة فقط، محدودة وبتأخير متزايد وعشوائية ومهلات.",
    ],
    takeawaysEn: [
      "A data layer with repositories hides URLs and JSON from the UI, with an injected http client replaceable in tests.",
      "Status code is checked and mapped to a classified error before decoding, always; never decode an error body as data.",
      "Type-safe models at the boundary, hand-written for the small and code-generated for the many changing with the contract.",
      "Errors map to a few understandable types, and no secrets ever enter logs.",
      "Retry only safe operations and transient errors, limited with exponential backoff, jitter, and timeouts.",
    ],
    glossary: [
      {
        term: "Repository",
        definition: {
          ar: "كائن طبقة بيانات يعرض دوال بلغة المجال ويخفي الشبكة وفك الترميز ورسم الأخطاء عن الواجهة.",
          en: "A data-layer object exposing domain-language functions and hiding network, decoding, and error mapping from the UI.",
        },
      },
      {
        term: "Error Mapping",
        definition: {
          ar: "تحويل أخطاء خام متنوعة إلى أنواع قليلة مفهومة تعرض الواجهة لكل منها تصرفه المناسب.",
          en: "Converting varied raw errors into a few understandable types, each rendered by the UI with its suitable action.",
        },
      },
      {
        term: "Code Generation",
        definition: {
          ar: "توليد شيفرة نمطية كتحويلات `JSON` من تعليقات توضيحية بأداة بناء، بدل كتابتها يدويًا.",
          en: "Generating boilerplate code such as JSON conversions from annotations with a build tool, instead of hand-writing it.",
        },
      },
      {
        term: "Exponential Backoff",
        definition: {
          ar: "انتظار متزايد أسيًا بين محاولات إعادة الطلب مع عشوائية، لمنع عاصفة طلبات على خادم متعافٍ.",
          en: "Exponentially growing waits between retry attempts with jitter, preventing a request storm on a recovering server.",
        },
      },
      {
        term: "Idempotency Key",
        definition: {
          ar: "مفتاح يرفق بطلب منشئ فيتعرف الخادم على تكراره ويرجع النتيجة نفسها دون إنشاء مكرر.",
          en: "A key attached to a creating request so the server recognizes repeats and returns the same result without duplicate creation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-http-json-models-demo.dart
// Pure Dart: JSON model round-trip, status-code error
// mapping, and retry with exponential backoff against a
// fake transport. No network, deterministic output.
// Run: dart run flutter-http-json-models-demo.dart

import 'dart:async';
import 'dart:convert';

class Course {
  const Course({
    required this.slug,
    required this.title,
    required this.lessonsCount,
    this.rating = 0,
    this.level = 'beginner',
  });

  final String slug;
  final String title;
  final int lessonsCount;
  final double rating;
  final String level;

  factory Course.fromJson(Map<String, dynamic> json) {
    return Course(
      slug: json['slug'] as String,
      title: json['title'] as String,
      lessonsCount: (json['lessons_count'] as num).toInt(),
      rating: (json['rating'] as num?)?.toDouble() ?? 0,
      level: json['level'] as String? ?? 'beginner',
    );
  }

  Map<String, dynamic> toJson() => {
        'slug': slug,
        'title': title,
        'lessons_count': lessonsCount,
        'rating': rating,
        'level': level,
      };

  @override
  String toString() => 'Course(\$slug, \$lessonsCount lessons, '
      'rating \$rating, \$level)';
}

class FakeResponse {
  const FakeResponse(this.statusCode, this.body);
  final int statusCode;
  final String body;
}

String mapStatus(int statusCode) {
  if (statusCode >= 200 && statusCode < 300) return 'success';
  if (statusCode == 401 || statusCode == 403) {
    return 'AuthError -> redirect to sign-in';
  }
  if (statusCode == 404) {
    return 'NotFoundError -> empty state';
  }
  if (statusCode == 422) {
    return 'ValidationError -> show field errors';
  }
  return 'ServerError -> retry state';
}

Future<List<Course>> fetchCourses(
  Future<FakeResponse> Function() transport,
) async {
  final response = await transport();
  // Status first: never decode an error body as data.
  if (response.statusCode != 200) {
    throw StateError(mapStatus(response.statusCode));
  }
  final decoded = jsonDecode(response.body) as List;
  return decoded
      .map((e) => Course.fromJson(e as Map<String, dynamic>))
      .toList();
}

Future<T> withRetry<T>(
  Future<T> Function() operation, {
  int maxAttempts = 3,
}) async {
  var attempt = 0;
  while (true) {
    attempt++;
    try {
      return await operation();
    } on StateError catch (error) {
      final transient =
          error.message.contains('ServerError');
      if (!transient || attempt >= maxAttempts) rethrow;
      final delay = Duration(milliseconds: 50 << attempt);
      print('attempt \$attempt failed transiently, '
          'retrying after \${delay.inMilliseconds}ms');
      await Future<void>.delayed(delay);
    }
  }
}

Future<void> main() async {
  // 1) Model round-trip with a decimal count and gaps.
  const payload = '[{"slug":"dart-basics",'
      '"title":"Dart Basics","lessons_count":21.0},'
      '{"slug":"flutter-ui","title":"Flutter UI",'
      '"lessons_count":14,"rating":4.5,"level":"medium"}]';
  final courses = await fetchCourses(
    () async => const FakeResponse(200, payload),
  );
  for (final course in courses) {
    print(course);
  }
  final encoded = jsonEncode(
    courses.map((course) => course.toJson()).toList(),
  );
  print('round-trip bytes: \${encoded.length}');

  // 2) Error mapping across status codes.
  for (final code in [401, 404, 422, 503]) {
    print('HTTP \$code -> \${mapStatus(code)}');
  }

  // 3) Retry: two transient 503s, then success.
  var calls = 0;
  final recovered = await withRetry(() {
    calls++;
    if (calls < 3) {
      return fetchCourses(
        () async => const FakeResponse(503, 'busy'),
      );
    }
    return fetchCourses(
      () async => const FakeResponse(200, payload),
    );
  });
  print('recovered after \$calls attempts: '
      '\${recovered.length} courses');
}`,
    quiz: [
      {
        questionAr:
          "تطبيق يفك ترميز جسم كل رد بـ`jsonDecode` مباشرة دون فحص رمز الحالة، فينهار عند `500` بجسم `HTML` باستثناء صيغة مضلل يخفي عطل الخادم. ما الإصلاح الجذري؟",
        questionEn:
          "An app jsonDecodes every response body directly without checking the status code, crashing on a 500 with an HTML body in a misleading format exception hiding the server fault. What is the root fix?",
        optionsAr: [
          "التقاط استثناء الصيغة وعرضه للمستخدم كما هو",
          "طلب الخادم أن يعيد أخطاءه بصيغة `JSON` فقط ثم الاستمرار كما هو",
          "إضافة `try`/`catch` حول كل شاشة تعرض البيانات",
          "فحص رمز الحالة أولًا ورسمه إلى خطأ مصنف، وفك الترميز لردود النجاح فقط",
        ],
        optionsEn: [
          "Catch the format exception and show it to the user as-is",
          "Ask the server to return errors as JSON only and continue as-is",
          "Add try/catch around every data-displaying screen",
          "Check the status code first and map it to a classified error, decoding only success responses",
        ],
        answer: 3,
        explanationAr:
          "ترتيب العميل الصحيح: الرمز ثم الرسم ثم فك الترميز للنجاح فقط؛ غير ذلك يحول كل عطل خادم إلى لغز صيغة بدل خطأ مصنف قابل للتصرف.",
        explanationEn:
          "Correct client order: code, then mapping, then decoding success only; anything else turns every server fault into a format riddle instead of an actionable classified error.",
      },
      {
        questionAr:
          "مشروع فيه ثلاثون نموذجًا متداخلًا تتغير أسبوعيًا مع عقد الواجهة، وأخطاء نسخ ولصق متكررة في `fromJson` اليدوي. ما القرار الأقوى تبريرًا؟",
        questionEn:
          "A project has thirty nested models changing weekly with the API contract, and repeated copy-paste errors in hand-written fromJson. What is the best-justified decision?",
        optionsAr: [
          "الاستمرار يدويًا لأن التوليد ممنوع في الإنتاج",
          "اعتماد توليد شيفرة بـ`json_serializable` أو `freezed` ودفع ثمن خطوة البناء مقابل حذف الشيفرة النمطية وأخطائها",
          "حذف النماذج والعودة لخرائط ديناميكية في الواجهة",
          "تجميد عقد الواجهة حتى لا تتغير النماذج",
        ],
        optionsEn: [
          "Continue hand-written because generation is forbidden in production",
          "Adopt code generation with json_serializable or freezed, paying the build-step price to delete boilerplate and its errors",
          "Delete models and return to dynamic maps in the UI",
          "Freeze the API contract so models never change",
        ],
        answer: 1,
        explanationAr:
          "حجم كبير وتغير متكرر وأخطاء نمطية مقاسة هي بالضبط شروط دفع ثمن التوليد؛ النماذج القليلة المستقرة تبقى يدوية بشفافية.",
        explanationEn:
          "Large volume, frequent change, and measured boilerplate errors are exactly the conditions for paying generation's price; few stable models stay hand-written transparently.",
      },
      {
        questionAr:
          "فريق يضيف إعادة محاولة تلقائية فورية بلا سقف لكل الطلبات بما فيها `POST` إنشاء طلب شراء، فاشتكى مستخدمون من طلبات مكررة وازدحام خادم عند كل عطل. ما التشخيص الكامل؟",
        questionEn:
          "A team adds immediate unlimited automatic retry to all requests including purchase-creation POST, and users complain of duplicate orders and server congestion at every outage. What is the complete diagnosis?",
        optionsAr: [
          "الخادم ضعيف ويحتاج ترقية فقط",
          "المستخدمون يضغطون الزر مرتين دائمًا",
          "إعادة بلا تمييز: المنشئ لا يعاد دون مفتاح عدم تكرار، والآمن يعاد محدودًا بتأخير متزايد وعشوائية لا فوريًا بلا سقف",
          "إعادة المحاولة ممنوعة مطلقًا في تطبيقات الجوال",
        ],
        optionsEn: [
          "The server is weak and merely needs upgrading",
          "Users always double-tap the button",
          "Undiscriminating retry: creating requests are not retried without an idempotency key, and safe ones retry limited with exponential backoff and jitter, not immediately without cap",
          "Retry is absolutely forbidden in mobile apps",
        ],
        answer: 2,
        explanationAr:
          "عيبان معًا: تكرار إنشاء بلا مفتاح عدم تكرار، وعاصفة طلبات من إعادة فورية لا نهائية؛ الصمود المهني مميز ومحدود ومتأخر.",
        explanationEn:
          "Two defects together: duplicate creation without an idempotency key, and a request storm from immediate endless retry; professional resilience is discriminating, limited, and delayed.",
      },
      {
        questionAr:
          "شاشات كثيرة تكتب `data['titel']` بخطأ إملائي في اسم حقل، فتنهار عند المستخدم دون أن يلتقط المترجم شيئًا. ما العلاج المعماري؟",
        questionEn:
          "Many screens write `data['titel']` with a field-name typo, crashing at the user with the compiler catching nothing. What is the architectural cure?",
        optionsAr: [
          "نماذج آمنة النوع عند حدود طبقة البيانات، والواجهة تقرأ حقولًا يتحقق منها المترجم",
          "مراجعة يدوية لكل اسم حقل في كل شاشة أسبوعيًا",
          "إعادة تسمية الحقل في الخادم ليطابق الخطأ الإملائي",
          "التقاط الانهيار وعرض شاشة فارغة",
        ],
        optionsEn: [
          "Type-safe models at the data-layer boundary, with the UI reading compiler-checked fields",
          "Manual weekly review of every field name in every screen",
          "Rename the server field to match the typo",
          "Catch the crash and show a blank screen",
        ],
        answer: 0,
        explanationAr:
          "الخرائط الديناميكية في الواجهة تلغي حماية المترجم؛ النموذج عند الحدود يحول أخطاء الحقول إلى أخطاء ترجمة تلتقط قبل وصولها للمستخدم.",
        explanationEn:
          "Dynamic maps in the UI cancel compiler protection; a model at the boundary turns field errors into compile errors caught before reaching the user.",
      },
    ],
  },
  {
    slug: "flutter-local-persistence",
    titleAr:
      "التخزين المحلي في `Flutter`: من `shared_preferences` إلى قواعد البيانات و`Offline-First`",
    titleEn:
      "Local persistence in Flutter: from shared_preferences to databases and offline-first",
    summaryAr:
      "الدرس الرابع في وحدة `Flutter` الثانية، ويكمل مثلث البيانات بعد إدارة الحالة والبرمجة غير المتزامنة واستهلاك `REST` في المسار الموجّه. بيانات الشبكة التي جلبتها في الدرس السابق تضيع عند إغلاق التطبيق ما لم تحفظها، وحفظها له طيف كامل: `shared_preferences` لقيم بسيطة، وقواعد `NoSQL` محلية مثل `Hive` و`Isar` لكائنات سريعة، و`SQLite` عبر `sqflite` أو `drift` لعلاقات واستعلامات معقدة، وتخزين آمن مشفر للرموز والأسرار. نبني جدول قرار يربط الأداة بشكل البيانات وحجمها واستعلاماتها، ثم نرتقي إلى تفكير `Offline-First`: ذاكرة مؤقتة بصلاحية زمنية، ومزامنة عند عودة الاتصال، وترحيلات (`Migrations`) لا تكسر بيانات مستخدمين حقيقيين عند كل تحديث تطبيق.",
    summaryEn:
      "The fourth lesson in Flutter Unit 2, completing the data triangle after state management, asynchronous programming, and REST consumption in the guided path. The network data you fetched last lesson vanishes when the app closes unless you persist it, and persistence spans a full spectrum: shared_preferences for simple values, local NoSQL databases like Hive and Isar for fast objects, SQLite via sqflite or drift for relations and complex queries, and encrypted secure storage for tokens and secrets. We build a decision table tying the tool to data shape, volume, and queries, then rise to offline-first thinking: time-bound caching, synchronization when connectivity returns, and migrations that never break real users' data at every app update.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/cookbook/persistence/key-value",
    prerequisitesAr: [
      "إتمام وحدة `Flutter` الأولى ودروس إدارة الحالة والبرمجة غير المتزامنة واستهلاك `REST` في هذه الوحدة ضمن المسار الموجّه.",
      "فهم نماذج `JSON` وطبقة البيانات من الدرس السابق، لأن التخزين المحلي يحفظ النماذج نفسها غالبًا.",
      "معرفة أولية بأن التطبيق يُغلق ويُعاد فتحه وأن ذاكرة العملية لا تنجو من ذلك.",
    ],
    prerequisitesEn: [
      "Flutter Unit 1 and this unit's state-management, asynchronous, and REST lessons completed in the guided path.",
      "Understanding JSON models and the data layer from the previous lesson, because local storage usually persists those same models.",
      "A first awareness that the app closes and reopens and process memory does not survive that.",
    ],
    objectivesAr: [
      "اختيار أداة تخزين بحسب شكل البيانات وحجمها واستعلاماتها بجدول قرار لا بالعادة.",
      "استخدام `shared_preferences` لقيم بسيطة ومعرفة حدوده الصارمة في الحجم والبنية والأمان.",
      "المفاضلة بين `Hive`/`Isar` و`sqflite`/`drift` من حيث العلاقات والاستعلام وأمان النوع.",
      "تصميم ذاكرة مؤقتة بصلاحية زمنية (`TTL`) وتفكير `Offline-First` مع مزامنة عند عودة الاتصال.",
      "كتابة ترحيلات مخطط آمنة وحفظ الرموز في تخزين آمن مشفر لا في تفضيلات عادية.",
    ],
    objectivesEn: [
      "Choose a storage tool by data shape, volume, and queries with a decision table, not habit.",
      "Use shared_preferences for simple values and know its strict limits in size, structure, and security.",
      "Weigh Hive/Isar against sqflite/drift on relations, querying, and type safety.",
      "Design time-bound (TTL) caching and offline-first thinking with synchronization when connectivity returns.",
      "Write safe schema migrations and store tokens in encrypted secure storage, not plain preferences.",
    ],
    explanationAr: [
      "أول سؤال تخزين ليس «ما المكتبة؟» بل «ما شكل البيانات وكم تعيش ومن يسأل عنها؟». قيم بسيطة قليلة — لغة الواجهة، الثيم، هل أكمل المستخدم التعريف بالتطبيق — مكانها **`shared_preferences`**: مخزن مفتاح/قيمة بسيط فوق تفضيلات المنصة، سهل حد التفاهة، وحدوده صارمة بالقدر نفسه: لا بنية علائقية، ولا استعلام، وأداء ينهار إذا حشوته آلاف السجلات أو أجسام `JSON` ضخمة، ولا تشفير فلا رموز ولا أسرار فيه أبدًا. كثير من التطبيقات تبدأ به لكل شيء ثم تدفع ثمن الهجرة المؤلمة حين تنمو البيانات؛ وكثير عكسي يستورد قاعدة بيانات كاملة لحفظ قيمة منطقية واحدة. القرار بحسب الشكل: قيم مفردة بسيطة للتفضيلات، وكائنات كثيرة بلا علاقات معقدة لقاعدة `NoSQL` محلية، وبيانات علائقية باستعلامات وتقارير لقاعدة `SQL`.",
      "في المنتصف تقف قواعد **`NoSQL`** المحلية مثل **`Hive`** و**`Isar`**: تخزين كائنات `Dart` مباشرة في صناديق (`Boxes`) أو مجموعات، قراءة وكتابة سريعة متزامنة غالبًا، وفهارس واستعلامات بسيطة إلى متوسطة دون كتابة `SQL`. `Hive` خفيف وبسيط ويناسب ذاكرة مؤقتة وكائنات مستقلة؛ `Isar` أغنى استعلامًا وفهرسة ويراقب التغيرات بتيارات تناسب واجهات حية. في المقابل تقف **`SQLite`** — محرك قاعدة البيانات المدمج في كل هاتف — عبر **`sqflite`** بكتابة `SQL` يدوية، أو **`drift`** الذي يولّد شيفرة آمنة النوع من تعريف جداول `Dart` ويعطيك استعلامات مترجمة التحقق وتيارات مراقبة وترحيلات منظمة. حين تكون بياناتك علائقية حقًا — دورات ودروس وتقدم وعلاقات بينها، واستعلامات مثل «دروس لم تكتمل في دورات بدأت قبل شهر مرتبة بالأولوية» — تتفوق `SQL` بلا منازع؛ وحين تكون كائنات مستقلة تقرأ بمفتاحها، تكون `NoSQL` أبسط وأسرع تطويرًا. لا أداة أشرف من أخرى؛ الشكل يقرر.",
      "فوق التخزين يأتي تفكير **`Offline-First`**: التطبيق يعمل بلا اتصال بوصفه حالة طبيعية لا عطلًا، والشبكة مزامنة تحسّن البيانات لا شرط لعرضها. نمطه الأساسي **ذاكرة مؤقتة** (`Cache`) في طبقة البيانات: عند طلب بيانات اعرض المحفوظ فورًا إن وجد، وحدّث من الشبكة في الخلفية، وحدّث الواجهة عند الوصول — فيرى المستخدم محتوى لحظيًا بدل مؤشر تحميل على كل فتح. لكل ذاكرة **صلاحية زمنية** (`TTL`) بحسب طبيعة البيانات: قائمة دورات تصلح ساعات، وأسعار تصلح دقائق، وبيانات حساب حساسة قد لا تصلح أصلًا. الكتابات دون اتصال — إكمال درس، ملاحظة — تحفظ محليًا في قائمة انتظار (`Outbox`) وتزامن عند عودة الاتصال مع معالجة تعارضات معلنة: من يفوز إذا عدّل المستخدم على جهازين؟ إجابة موثقة — الأحدث زمنيًا، أو الخادم مرجع، أو دمج — خير من تعارض صامت يكتشفه المستخدم بفقدان عمله. هذا التفكير يحوّل انقطاع الشبكة من شاشة خطأ إلى تجربة سلسة، وهو فرق تنافسي حقيقي في أسواق اتصالها متقلب.",
      "أخيرًا حرفتان تحميان بيانات مستخدمين حقيقيين. **الترحيلات** (`Migrations`): مخطط قاعدتك سيتغير مع كل إصدار — عمود جديد، جدول منقسم — وبيانات المستخدم على هاتفه لا يجب أن تضيع أو تكسر التطبيق عند التحديث؛ فكل تغيير مخطط يرافقه ترحيل مكتوب ومختبر يحوّل البيانات القديمة إلى الشكل الجديد، ورقم إصدار مخطط صريح، واختبار ترحيل من كل إصدار منشور سابق. حذف القاعدة وإعادة إنشائها عند التحديث «حل» يمحو تقدم مستخدميك ويدمر ثقتهم. و**التخزين الآمن** (`Secure Storage`): رموز المصادقة والأسرار لا تعيش في `shared_preferences` النصي ولا في قاعدة عادية، بل في مخزن المنصة المشفر — `Keychain` في `iOS` و`Keystore` في `Android` — عبر حزمة مثل `flutter_secure_storage`، لأن هاتفًا مسروقًا أو نسخة احتياطية مسربة لا يجب أن تسلم حساب المستخدم. واجمع ذلك كله خلف طبقة بيانات الدرس السابق: الواجهة تطلب نماذج من مستودع، والمستودع يقرر شبكة أم ذاكرة أم قاعدة، فتتبدل سياسة التخزين دون لمس شاشة واحدة.",
    ],
    explanationEn: [
      "The first storage question is not 'which library?' but 'what shape is the data, how long does it live, and who queries it?'. Few simple values—UI language, theme, whether the user finished onboarding—belong in **shared_preferences**: a simple key-value store over platform preferences, trivially easy, with equally strict limits: no relational structure, no querying, performance collapsing if you stuff it with thousands of records or huge JSON bodies, and no encryption, so never tokens or secrets in it. Many apps start with it for everything then pay painful migration when data grows; the opposite many import a full database to store one boolean. Decide by shape: simple singular values for preferences, many objects without complex relations for a local NoSQL database, relational data with queries and reports for SQL.",
      "In the middle stand local **NoSQL** databases like **Hive** and **Isar**: storing Dart objects directly in boxes or collections, mostly synchronous fast reads and writes, and simple-to-medium indexes and queries without writing SQL. Hive is light and simple, suiting caches and independent objects; Isar is richer in querying and indexing and watches changes with streams fitting live UIs. Opposite stands **SQLite**—the database engine embedded in every phone—via **sqflite** with hand-written SQL, or **drift** generating type-safe code from Dart table definitions with compile-checked queries, watch streams, and organized migrations. When your data is truly relational—courses, lessons, progress, and relations among them, with queries like 'unfinished lessons in courses started before last month ordered by priority'—SQL wins uncontested; when objects are independent and read by key, NoSQL is simpler and faster to develop. No tool is nobler than another; shape decides.",
      "Above storage comes **offline-first** thinking: the app works without connectivity as a normal state, not a malfunction, and the network is synchronization improving data, not a precondition for showing it. Its basic pattern is a **cache** in the data layer: on requesting data, show the stored copy immediately if present, refresh from the network in the background, and update the UI on arrival—so the user sees instant content instead of a loading spinner on every open. Every cache has a **time-to-live (TTL)** by data nature: a course list is good for hours, prices for minutes, sensitive account data perhaps not at all. Offline writes—completing a lesson, a note—store locally in an outbox queue and synchronize when connectivity returns, with declared conflict handling: who wins if the user edited on two devices? A documented answer—latest timestamp, server as reference, or merge—beats a silent conflict the user discovers by losing work. This thinking turns network outage from an error screen into a smooth experience, a real competitive difference in markets with flaky connectivity.",
      "Finally, two crafts protecting real users' data. **Migrations**: your schema will change with every release—a new column, a split table—and the user's on-phone data must neither vanish nor break the app on update; every schema change ships with a written, tested migration converting old data to the new shape, an explicit schema version number, and migration tests from every previously published version. Deleting and recreating the database on update is a 'solution' erasing your users' progress and destroying their trust. And **secure storage**: auth tokens and secrets never live in plain shared_preferences or an ordinary database, but in the platform encrypted store—Keychain on iOS, Keystore on Android—via a package like flutter_secure_storage, because a stolen phone or leaked backup must not hand over the user's account. Gather all of this behind the previous lesson's data layer: the UI requests models from a repository, the repository decides network, cache, or database, and storage policy changes without touching one screen.",
    ],
    sections: [
      {
        title: {
          ar: "`shared_preferences` في مكانه الصحيح وحدوده الصارمة",
          en: "shared_preferences in its right place and its strict limits",
        },
        paragraphs: {
          ar: [
            "استخدم `shared_preferences` لما صُنع له: قيم مفردة بسيطة تقرأ عند بدء التطبيق — لغة، ثيم، علم إكمال تعريف، آخر تبويب مفتوح. واجهته غير متزامنة للحصول على المثيل ثم قراءات سريعة، وكتاباته تصل القرص في الخلفية فلا تعتمد عليها لحظة إغلاق قسري لبيانات حرجة. غلّفه خلف صنف إعدادات (`SettingsStore`) بدوال مسماة بلغة المجال بدل مفاتيح نصية مبعثرة في الشاشات، فيصبح تغيير مفتاح أو هجرة قيمة تغييرًا في مكان واحد قابلًا للاختبار بقيم وهمية. هذا التغليف الصغير هو ما يجعل الهجرة لاحقًا إلى أداة أثقل — حين تنمو الإعدادات إلى بنية معقدة — عملية محلية لا إعادة كتابة منتشرة.",
            "حدوده ثلاثة لا تتجاوزها: **الحجم** — آلاف السجلات أو أجسام `JSON` ضخمة تبطئ البدء وتخاطر بفساد ملف التفضيلات كله؛ **البنية** — لا علاقات ولا استعلام ولا ترتيب إلا ما تبنيه يدويًا فوق قوائم نصية هشة؛ **الأمان** — قيم نصية عادية تقرأها النسخ الاحتياطية وأدوات استخراج البيانات، فلا رمز مصادقة ولا كلمة مرور ولا بيانات شخصية حساسة. علامة تجاوز الحد عمليًا: حين تبدأ ترمّز قوائم كائنات `JSON` داخل قيمة نصية واحدة وتفكها وتفلترها يدويًا عند كل قراءة، فقد بنيت قاعدة بيانات رديئة فوق أداة إعدادات، وحان الانتقال إلى `Hive` أو `SQLite` بوعي قبل أن تكبر البيانات أكثر وتؤلم الهجرة أكثر.",
          ],
          en: [
            "Use shared_preferences for what it was made for: simple singular values read at app start—language, theme, onboarding-completed flag, last open tab. Its interface is asynchronous to obtain the instance, then fast reads, and writes reach disk in the background, so do not depend on it at a forced-close moment for critical data. Wrap it behind a settings class (`SettingsStore`) with domain-named functions instead of text keys scattered across screens, so changing a key or migrating a value becomes a one-place, testable change with fake values. This small wrapping is what makes later migration to a heavier tool—when settings grow into complex structure—a local operation, not a sprawling rewrite.",
            "Its limits are three, never to cross: **size**—thousands of records or huge JSON bodies slow startup and risk corrupting the whole preferences file; **structure**—no relations, querying, or ordering except what you hand-build over fragile text lists; **security**—plain text values readable by backups and data-extraction tools, so no auth token, password, or sensitive personal data. The practical sign of crossing the limit: when you start encoding object lists as JSON inside one text value, decoding and filtering manually at every read, you have built a poor database atop a settings tool, and it is time to move to Hive or SQLite consciously before data grows further and migration hurts more.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:shared_preferences/shared_preferences.dart';

// Wrapped behind domain-named functions: no scattered keys.
class SettingsStore {
  SettingsStore(this._prefs);
  final SharedPreferences _prefs;

  static const _languageKey = 'language';
  static const _darkModeKey = 'dark_mode';
  static const _onboardingKey = 'onboarding_done';

  String get language => _prefs.getString(_languageKey) ?? 'ar';
  Future<void> setLanguage(String value) =>
      _prefs.setString(_languageKey, value);

  bool get darkMode => _prefs.getBool(_darkModeKey) ?? false;
  Future<void> setDarkMode(bool value) =>
      _prefs.setBool(_darkModeKey, value);

  bool get onboardingDone =>
      _prefs.getBool(_onboardingKey) ?? false;
  Future<void> completeOnboarding() =>
      _prefs.setBool(_onboardingKey, true);
}

// Startup:
// final prefs = await SharedPreferences.getInstance();
// final settings = SettingsStore(prefs);
// runApp(MyApp(language: settings.language));
//
// Never here: auth tokens, passwords, thousands of records.
// Tokens belong in secure storage (Keychain/Keystore).`,
          explanation: {
            ar: "تفضيلات مغلفة بدوال مسماة بلغة المجال وقيم افتراضية واعية، للقيَم البسيطة فقط؛ الرموز والأسرار والسجلات الكثيرة خارجها قطعًا.",
            en: "Preferences wrapped in domain-named functions with conscious defaults, for simple values only; tokens, secrets, and many records stay out categorically.",
          },
          expectedOutput: `// First launch: language ar, darkMode false,
// onboarding not done -> show onboarding.
// Later launches read saved values instantly at startup.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: الرموز في التخزين الآمن المشفر فقط",
            en: "Security: tokens only in encrypted secure storage",
          },
          body: {
            ar: "رمز المصادقة في `shared_preferences` نص عادي يسرّبه نسخ احتياطي أو هاتف مسروق فيسلم الحساب كاملًا. احفظه في `Keychain`/`Keystore` عبر `flutter_secure_storage`، وامسحه عند تسجيل الخروج، ولا تسجله في أي سجل مراقبة.",
            en: "An auth token in shared_preferences is plain text leaked by a backup or stolen phone, handing over the whole account. Store it in Keychain/Keystore via flutter_secure_storage, delete it on sign-out, and never log it to monitoring.",
          },
        },
      },
      {
        title: {
          ar: "كائنات أم علاقات: `Hive`/`Isar` مقابل `sqflite`/`drift`",
          en: "Objects or relations: Hive/Isar versus sqflite/drift",
        },
        paragraphs: {
          ar: [
            "اسأل بياناتك سؤالين: هل الكائنات مستقلة تقرأ بمفتاحها غالبًا؟ أم مترابطة تسأل عنها بعلاقات وشروط وترتيب وتجميع؟ الأولى عالم `NoSQL` المحلي: صندوق `Hive` تحفظ فيه نماذج دورات بمفتاحها وتقرأها متزامنًا بسرعة، أو مجموعة `Isar` بفهارس واستعلامات ومراقبة تغير. الثانية عالم `SQLite`: جداول وعلاقات ومفاتيح خارجية واستعلام واحد يجيب سؤالًا معقدًا بدل تحميل كل شيء وفلترته في الذاكرة. `drift` يجعل `SQLite` مريحة في `Dart` بتوليد آمن النوع: تعرّف الجداول أصنافًا، فتتحقق الاستعلامات وقت الترجمة، وتراقب النتائج بتيارات تحدّث الواجهة تلقائيًا، وتكتب ترحيلات منظمة. `sqflite` أبسط وأقرب إلى `SQL` الخام، مناسب لمن يعرف `SQL` ويريد تحكمًا مباشرًا، وثمنه سلاسل استعلام يدوية لا يتحقق منها المترجم.",
            "لا تنسَ كلفة التشغيل الطويل: قاعدة محلية تعني مخططًا وترحيلات واختبارات ترحيل ونسخًا احتياطيًا عند الحاجة، فلا تستوردها لبيانات يعيد الخادم جلبها في ثانية ولا يحتاجها المستخدم دون اتصال. وفي المقابل، تطبيق تعليمي أو إنتاجي يعمل في اتصال متقلب ويحمل تقدم مستخدم لا يجوز فقدانه يبرر قاعدة محلية كاملة بلا تردد. معيار الحسم العملي: هل فقدان البيانات المحلية عند مسح التطبيق خسارة للمستخدم أم مجرد إعادة جلب؟ هل يعمل التطبيق دون اتصال وظيفيًا أم يعرض رسالة خطأ؟ إجاباتك تختار بين ذاكرة مؤقتة بسيطة وقاعدة محلية جادة، وبينهما طيف لا حد فاصل حاد.",
          ],
          en: [
            "Ask your data two questions: are objects independent, mostly read by key? Or interrelated, queried by relations, conditions, ordering, and aggregation? The first is local NoSQL's world: a Hive box storing course models by key read synchronously at speed, or an Isar collection with indexes, queries, and change watching. The second is SQLite's world: tables, relations, foreign keys, and one query answering a complex question instead of loading everything and filtering in memory. drift makes SQLite comfortable in Dart with type-safe generation: define tables as classes, queries verify at compile time, results watch via streams updating the UI automatically, and migrations are organized. sqflite is simpler and closer to raw SQL, suiting those who know SQL and want direct control, at the price of hand-written query strings the compiler never checks.",
            "Do not forget long-run operating cost: a local database means schema, migrations, migration tests, and backup when needed, so do not import one for data the server refetches in a second that the user never needs offline. Conversely, an educational or productivity app working on flaky connectivity carrying user progress that must not be lost justifies a full local database without hesitation. The practical deciding criterion: is losing local data on app clear a loss to the user or merely a refetch? Does the app function offline or show an error message? Your answers choose between a simple cache and a serious local database, with a spectrum between them, not a sharp boundary.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Relational shape -> SQLite via drift (type-safe, generated).
// Table definitions as Dart classes; queries compile-checked.
class Courses extends Table {
  TextColumn get slug => text()();
  TextColumn get title => text()();
  IntColumn get lessonsCount => integer()();

  @override
  Set<Column> get primaryKey => {slug};
}

class Progress extends Table {
  TextColumn get courseSlug =>
      text().references(Courses, #slug)();
  IntColumn get lessonId => integer()();
  BoolColumn get completed =>
      boolean().withDefault(const Constant(false))();
  DateTimeColumn get updatedAt => dateTime()();

  @override
  Set<Column> get primaryKey => {courseSlug, lessonId};
}

// A relational question in one checked query:
// unfinished lessons, oldest progress first.
// final query = select(progress)
//   ..where((row) => row.completed.equals(false))
//   ..orderBy([(row) => OrderingTerm.asc(row.updatedAt)]);
// final rows = await query.get();
// Or watch it live: query.watch() -> Stream for the UI.`,
          explanation: {
            ar: "بيانات علائقية بجداول ومفاتيح خارجية واستعلام مترجم التحقق عبر `drift`؛ سؤال معقد يجاب باستعلام واحد لا بتحميل وفلترة في الذاكرة.",
            en: "Relational data with tables, foreign keys, and a compile-checked query via drift; a complex question answered by one query, not loading and filtering in memory.",
          },
          expectedOutput: `// Unfinished lessons across all courses, oldest first,
// from one query. The UI can watch() it as a Stream and
// rebuild automatically when progress changes.`,
        },
        table: {
          title: {
            ar: "جدول قرار التخزين المحلي",
            en: "Local storage decision table",
          },
          headers: {
            ar: [
              "شكل البيانات",
              "الأداة الأنسب",
              "المكسب الرئيسي",
              "الثمن المدفوع",
            ],
            en: ["Data shape", "Best-fit tool", "Main gain", "Price paid"],
          },
          rows: [
            {
              cellsAr: [
                "قيم مفردة بسيطة كاللغة والثيم",
                "`shared_preferences`",
                "بساطة قصوى وصفر مخطط",
                "لا بنية ولا استعلام ولا تشفير",
              ],
              cellsEn: [
                "Simple singular values like language and theme",
                "shared_preferences",
                "Maximum simplicity, zero schema",
                "No structure, querying, or encryption",
              ],
            },
            {
              cellsAr: [
                "كائنات مستقلة تقرأ بمفتاحها، ذاكرة مؤقتة",
                "`Hive`",
                "سرعة وبساطة وحفظ كائنات مباشر",
                "استعلام وعلاقات محدودة",
              ],
              cellsEn: [
                "Independent objects read by key, cache",
                "Hive",
                "Speed, simplicity, direct object storage",
                "Limited querying and relations",
              ],
            },
            {
              cellsAr: [
                "كائنات بفهارس واستعلام ومراقبة تغير",
                "`Isar`",
                "استعلام غني وتيارات تحديث حية",
                "أدوات توليد ومخطط يجب إدارته",
              ],
              cellsEn: [
                "Objects with indexes, queries, change watching",
                "Isar",
                "Rich querying and live update streams",
                "Generation tooling and a schema to manage",
              ],
            },
            {
              cellsAr: [
                "بيانات علائقية واستعلامات معقدة وتقارير",
                "`drift` فوق `SQLite`",
                "أمان نوع واستعلام مترجم التحقق وترحيلات منظمة",
                "توليد شيفرة ومنحنى تعلم أشد",
              ],
              cellsEn: [
                "Relational data, complex queries, reports",
                "drift over SQLite",
                "Type safety, compile-checked queries, organized migrations",
                "Code generation and steeper learning curve",
              ],
            },
            {
              cellsAr: [
                "رموز مصادقة وأسرار",
                "تخزين آمن (`Keychain`/`Keystore`)",
                "تشفير منصة يحمي الحساب عند سرقة الهاتف",
                "لقيم صغيرة فقط لا لبيانات عامة",
              ],
              cellsEn: [
                "Auth tokens and secrets",
                "Secure storage (Keychain/Keystore)",
                "Platform encryption protecting the account if the phone is stolen",
                "For small values only, not general data",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غلّف التخزين خلف مستودع دائمًا",
            en: "Tip: always wrap storage behind a repository",
          },
          body: {
            ar: "الواجهة تطلب نماذج من مستودع، والمستودع يقرر شبكة أم ذاكرة أم قاعدة. بهذا تتبدل أداة التخزين أو سياسة الذاكرة المؤقتة دون لمس شاشة، وتُختبر الطبقة بمخزن وهمي في الذاكرة.",
            en: "The UI requests models from a repository; the repository decides network, cache, or database. Storage tool or cache policy then changes without touching a screen, and the layer tests with an in-memory fake store.",
          },
        },
      },
      {
        title: {
          ar: "`Offline-First`: ذاكرة بصلاحية ومزامنة وترحيلات آمنة",
          en: "Offline-first: TTL cache, synchronization, and safe migrations",
        },
        paragraphs: {
          ar: [
            "نمط الذاكرة المؤقتة الناضج له ثلاث قواعد: اعرض المحفوظ فورًا إن وجد حتى لا ينتظر المستخدم شبكة ليرى ما رآه أمس، وحدّث في الخلفية وادمج النتيجة في الواجهة بهدوء، واحترم صلاحية زمنية لكل نوع بيانات فلا تعرض أسعارًا من الأسبوع الماضي بوصفها حقيقة. تنفيذيًا، المستودع يحفظ البيانات مع ختم زمني، وعند الطلب يقارن عمرها بصلاحيتها: صالحة تعرض وتحدّث خلفيًا أو تكتفى، منتهية تجلب من الشبكة مع إبقاء القديم معروضًا أثناء الجلب لا شاشة تحميل فارغة. فشل التحديث الخلفي لا يمحو المعروض ولا يصرخ بخطأ؛ يبقي القديم مع مؤشر خفيف أن البيانات قد لا تكون الأحدث. هذه التفاصيل الصغيرة هي الفرق بين تطبيق يبدو سريعًا موثوقًا وآخر يبدو هشًا على شبكة حقيقية.",
            "الكتابات دون اتصال أصعب من القراءات لأنها تخلق حقائق محلية يجب أن تصل الخادم لاحقًا دون فقدان أو تكرار: نمط **قائمة الانتظار الصادرة** (`Outbox`) يحفظ كل كتابة محليًا مع معرّف فريد وحالة مزامنة، وخدمة مزامنة ترسلها عند عودة الاتصال وتمسح المؤكد منها، مع إعادة محاولة الدرس السابق للعابر فقط. التعارضات — عدّل المستخدم تقدمه على جهازين دون اتصال — تحتاج سياسة معلنة قبل وقوعها: الأحدث زمنيًا يفوز للبيانات البسيطة، والخادم مرجع للبيانات المالية، والدمج حيث البنية تسمح. و**الترحيلات** تحمي هذا كله عبر إصدارات التطبيق: كل تغيير مخطط بترحيل مكتوب ومختبر من الإصدارات المنشورة، فلا يستيقظ مستخدم بعد تحديث على تقدم ممحو أو تطبيق ينهار عند الفتح. بيانات المستخدم أمانة؛ التخزين المحلي حرفة أمانة قبل أن يكون حرفة أدوات.",
          ],
          en: [
            "The mature cache pattern has three rules: show the stored copy immediately if present so the user does not wait on network to see what they saw yesterday, refresh in the background merging the result quietly into the UI, and respect a time-to-live per data type so last week's prices never render as truth. In implementation, the repository stores data with a timestamp and on request compares its age to its TTL: valid data renders with background refresh or suffices, expired data fetches from network while keeping the old visible during fetching, not an empty loading screen. Background refresh failure neither erases the display nor screams an error; it keeps the old with a light indicator that data may not be freshest. These small details separate an app feeling fast and trustworthy from one feeling fragile on a real network.",
            "Offline writes are harder than reads because they create local truths that must reach the server later without loss or duplication: the **outbox** pattern stores each write locally with a unique id and sync state, and a sync service sends them when connectivity returns, clearing confirmed ones, with the previous lesson's retry for transient failures only. Conflicts—the user edited progress on two offline devices—need a policy declared before they happen: latest timestamp wins for simple data, server as reference for financial data, merge where structure allows. And **migrations** protect all of this across app versions: every schema change with a written migration tested from published versions, so no user wakes after an update to erased progress or an app crashing on open. User data is a trust; local storage is a craft of trust before a craft of tools.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Cache with TTL inside the repository: UI sees models only.
class CachedCourseRepository {
  CachedCourseRepository(this._remote, this._cache);
  final CourseRepository _remote; // network (previous lesson)
  final Map<String, ({List<Course> data, DateTime at})> _cache;
  static const _ttl = Duration(hours: 6);

  Future<List<Course>> fetchCourses(String token) async {
    final cached = _cache['courses'];
    final fresh = cached != null &&
        DateTime.now().difference(cached.at) < _ttl;
    if (fresh) {
      // Show instantly; refresh quietly in the background.
      _refresh(token);
      return cached.data;
    }
    try {
      final data = await _remote.fetchCourses(token);
      _cache['courses'] = (data: data, at: DateTime.now());
      return data;
    } on NetworkError {
      if (cached != null) return cached.data; // stale beats error
      rethrow; // nothing stored: honest error state
    }
  }

  Future<void> _refresh(String token) async {
    try {
      final data = await _remote.fetchCourses(token);
      _cache['courses'] = (data: data, at: DateTime.now());
    } on ApiError {
      // Keep showing cached data; never erase on refresh fail.
    }
  }
}`,
          explanation: {
            ar: "ذاكرة بصلاحية زمنية داخل المستودع: عرض فوري للمحفوظ الصالح، تحديث خلفي صامت، والقديم المنتهي أفضل من شاشة خطأ عند انقطاع الشبكة.",
            en: "A TTL cache inside the repository: instant display of valid stored data, silent background refresh, and stale data beating an error screen when the network drops.",
          },
          expectedOutput: `// Reopen app within 6h: courses instantly, refresh behind.
// Offline with cache: stale courses shown, no error screen.
// Offline without cache: honest NetworkError state.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف القاعدة عند التحديث ليس ترحيلًا",
            en: "Warning: deleting the database on update is not a migration",
          },
          body: {
            ar: "إعادة إنشاء القاعدة عند كل تغيير مخطط تمحو تقدم المستخدمين وبياناتهم المحلية وتدمر الثقة، وقد تخالف سياسات المتاجر لتطبيقات تحمل بيانات مهمة. اكتب ترحيلًا يحول البيانات القديمة واختبره من كل إصدار منشور.",
            en: "Recreating the database at every schema change erases users' progress and local data and destroys trust, possibly violating store policies for apps carrying important data. Write a migration converting old data and test it from every published version.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "رموز مصادقة في تفضيلات نصية عادية",
          en: "Auth tokens in plain text preferences",
        },
        body: {
          ar: "`shared_preferences` غير مشفر؛ نسخة احتياطية أو هاتف مسروق يسلم رمز الحساب كاملًا. الرموز والأسرار في تخزين المنصة الآمن المشفر فقط، وتُمسح عند تسجيل الخروج.",
          en: "shared_preferences is unencrypted; a backup or stolen phone hands over the full account token. Tokens and secrets belong only in the platform encrypted secure store, deleted on sign-out.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قاعدة بيانات رديئة فوق أداة إعدادات",
          en: "A poor database atop a settings tool",
        },
        body: {
          ar: "ترميز آلاف الكائنات `JSON` داخل قيمة تفضيلات واحدة وفكها وفلترتها يدويًا عند كل قراءة يبطئ البدء ويخاطر بفساد الملف كله. حين تنمو البيانات بنية وحجمًا انتقل إلى `Hive` أو `SQLite` بوعي مبكر.",
          en: "Encoding thousands of objects as JSON inside one preferences value, decoding and filtering manually at every read, slows startup and risks corrupting the whole file. When data grows in structure and volume, move to Hive or SQLite consciously and early.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ذاكرة مؤقتة بلا صلاحية تعرض ماضيًا بوصفه حقيقة",
          en: "A cache without TTL showing the past as truth",
        },
        body: {
          ar: "عرض بيانات محفوظة قديمة دون ختم زمني أو مؤشر حداثة يخدع المستخدم بأسعار أو حالات منتهية. لكل ذاكرة صلاحية بحسب طبيعة بياناتها، والقديم يعرض مع إشارة واضحة عند تعذر التحديث.",
          en: "Showing old stored data without a timestamp or freshness indicator deceives the user with expired prices or states. Every cache has a TTL by its data's nature, and stale data renders with a clear signal when refresh fails.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختيار تخزين لتطبيق تعليمي بثلاثة أنواع بيانات",
          en: "Storage choices for a learning app with three data kinds",
        },
        prompt: {
          ar: "تطبيق تعليمي فيه: لغة الواجهة والثيم، ورمز مصادقة المستخدم، وتقدم دروس علائقي يحتاج استعلام «غير المكتمل مرتبًا بالأقدم» ويعمل دون اتصال. اختر أداة لكل نوع مع تبرير بجدول القرار، واكتب واجهة مستودع تقدم تخفي الأداة عن الواجهة.",
          en: "A learning app has: UI language and theme, the user's auth token, and relational lesson progress needing an 'unfinished ordered by oldest' query working offline. Choose a tool per kind justified by the decision table, and write a progress repository interface hiding the tool from the UI.",
        },
        requirements: {
          ar: [
            "أداة مختلفة لكل نوع بيانات مع تبرير بشكل البيانات لا بالعادة.",
            "الرمز في تخزين آمن مشفر صراحة لا في تفضيلات.",
            "واجهة مستودع تقدم بدوال لغة مجال وتيار تحديث للواجهة.",
            "ذكر سياسة ترحيل عند تغير مخطط التقدم مستقبلًا.",
          ],
          en: [
            "A different tool per data kind, justified by data shape, not habit.",
            "The token explicitly in encrypted secure storage, not preferences.",
            "A progress repository interface with domain-language functions and an update stream for the UI.",
            "State a migration policy for future progress schema changes.",
          ],
        },
        hint: {
          ar: "طابق كل نوع مع صف جدوله: قيم بسيطة، سر صغير، علاقات واستعلام وعمل دون اتصال.",
          en: "Match each kind to its table row: simple values, a small secret, relations with querying and offline work.",
        },
        solution: {
          language: "dart",
          code: `// Choices by data shape:
// - Language + theme: shared_preferences (simple values)
// - Auth token: flutter_secure_storage (Keychain/Keystore)
// - Lesson progress: drift/SQLite (relational query,
//   offline-first, migrations as schema evolves)

class LessonProgress {
  const LessonProgress({
    required this.courseSlug,
    required this.lessonId,
    required this.completed,
    required this.updatedAt,
  });
  final String courseSlug;
  final int lessonId;
  final bool completed;
  final DateTime updatedAt;
}

// The UI depends on this interface only; the tool behind
// it can change without touching a screen.
abstract interface class ProgressRepository {
  Stream<List<LessonProgress>> watchUnfinished();
  Future<void> markCompleted(String courseSlug, int lessonId);
  Future<List<LessonProgress>> pendingSync();
  Future<void> confirmSynced(List<LessonProgress> items);
}

// Migration policy: every schema change ships a written
// drift migration tested from each published version;
// user progress is never deleted on app update.`,
          explanation: {
            ar: "ثلاثة أنواع بيانات بثلاث أدوات مطابقة لشكلها، وواجهة مستودع تخفي الأداة عن الواجهة مع سياسة ترحيل تحمي تقدم المستخدم.",
            en: "Three data kinds with three shape-matched tools, and a repository interface hiding the tool from the UI with a migration policy protecting user progress.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرة مؤقتة بصلاحية وقائمة انتظار مزامنة",
          en: "A TTL cache and a sync outbox",
        },
        prompt: {
          ar: "اكتب بلغة `Dart` الصرفة ذاكرة مؤقتة عامة بختم زمني وصلاحية لكل مفتاح، وقائمة انتظار كتابات (`Outbox`) تحفظ عمليات دون اتصال بمعرّفات فريدة وترسلها عند عودة الاتصال وتمسح المؤكد فقط، مع إثبات عملي للسلوكين.",
          en: "Write in pure Dart a generic cache with timestamps and per-key TTL, and an outbox queue storing offline operations with unique ids, sending them when connectivity returns and clearing only confirmed ones, with practical proof of both behaviors.",
        },
        requirements: {
          ar: [
            "الذاكرة تعيد القيمة الصالحة وتعتبر المنتهية غائبة مع بقائها احتياطًا عند فشل الشبكة.",
            "كل عملية انتظار بمعرّف فريد وحالة مزامنة صريحة.",
            "المزامنة تمسح المؤكد فقط وتبقي الفاشل للمحاولة التالية.",
            "إثبات عملي بساعة وهمية ومرسل وهمي يفشل مرة ثم ينجح.",
          ],
          en: [
            "The cache returns valid values and treats expired as absent while keeping them as fallback on network failure.",
            "Each outbox operation has a unique id and explicit sync state.",
            "Synchronization clears only confirmed operations, keeping failed ones for the next attempt.",
            "Practical proof with a fake clock and a fake sender failing once then succeeding.",
          ],
        },
        hint: {
          ar: "اجعل الساعة دالة محقونة تعيد الوقت الحالي، فيستطيع الاختبار تقديم الزمن دون انتظار حقيقي.",
          en: "Make the clock an injected function returning the current time, so tests can advance time without real waiting.",
        },
        solution: {
          language: "dart",
          code: `class TtlCache<V> {
  TtlCache({DateTime Function()? clock})
      : _clock = clock ?? DateTime.now;
  final DateTime Function() _clock;
  final Map<String, ({V value, DateTime at, Duration ttl})>
      _entries = {};

  void put(String key, V value, Duration ttl) {
    _entries[key] = (value: value, at: _clock(), ttl: ttl);
  }

  V? getFresh(String key) {
    final entry = _entries[key];
    if (entry == null) return null;
    final age = _clock().difference(entry.at);
    return age < entry.ttl ? entry.value : null;
  }

  // Stale fallback: better than an error screen offline.
  V? getStale(String key) => _entries[key]?.value;
}

class Outbox {
  final List<({String id, String operation})> _pending = [];
  var _sequence = 0;

  void enqueue(String operation) {
    _pending.add((id: 'op-\${++_sequence}', operation: operation));
  }

  int get pendingCount => _pending.length;

  Future<void> sync(
    Future<bool> Function(String operation) send,
  ) async {
    final confirmed = <String>[];
    for (final item in List.of(_pending)) {
      if (await send(item.operation)) {
        confirmed.add(item.id);
      }
    }
    _pending.removeWhere((item) => confirmed.contains(item.id));
  }
}

Future<void> main() async {
  var now = DateTime(2026, 1, 1, 10);
  final cache = TtlCache<String>(clock: () => now);
  cache.put('courses', 'cached list', const Duration(hours: 6));
  print('fresh: \${cache.getFresh('courses')}');
  now = now.add(const Duration(hours: 7));
  print('after TTL fresh: \${cache.getFresh('courses')}');
  print('stale fallback: \${cache.getStale('courses')}');

  final outbox = Outbox()
    ..enqueue('complete lesson 1')
    ..enqueue('complete lesson 2');
  var attempts = 0;
  await outbox.sync((operation) async {
    attempts++;
    return attempts > 1; // first send fails, rest succeed
  });
  print('pending after partial sync: \${outbox.pendingCount}');
  await outbox.sync((operation) async => true);
  print('pending after full sync: \${outbox.pendingCount}');
}`,
          explanation: {
            ar: "ذاكرة بصلاحية وساعة محقونة قابلة للاختبار واحتياط قديم عند فشل الشبكة، وقائمة انتظار تمسح المؤكد فقط فلا تضيع كتابة دون اتصال ولا تتكرر.",
            en: "A TTL cache with an injected testable clock and stale fallback on network failure, and an outbox clearing only confirmed operations so offline writes are neither lost nor duplicated.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختر التخزين بشكل البيانات: قيم بسيطة للتفضيلات، كائنات مستقلة لـ`NoSQL`، علاقات واستعلامات لـ`SQLite`.",
      "`shared_preferences` بلا بنية ولا استعلام ولا تشفير؛ الرموز والأسرار في تخزين المنصة الآمن فقط.",
      "`Offline-First` يعني عرض المحفوظ فورًا وتحديثًا خلفيًا وصلاحية زمنية لكل ذاكرة بحسب طبيعة بياناتها.",
      "الكتابات دون اتصال في قائمة انتظار مزامنة بسياسة تعارض معلنة، لا أملًا أن يعود الاتصال سريعًا.",
      "كل تغيير مخطط بترحيل مكتوب ومختبر؛ حذف قاعدة المستخدم عند التحديث تدمير ثقة لا حل.",
    ],
    takeawaysEn: [
      "Choose storage by data shape: simple values for preferences, independent objects for NoSQL, relations and queries for SQLite.",
      "shared_preferences has no structure, querying, or encryption; tokens and secrets belong only in platform secure storage.",
      "Offline-first means instant stored display, background refresh, and a TTL per cache by its data's nature.",
      "Offline writes go in a sync outbox with a declared conflict policy, not hope that connectivity returns soon.",
      "Every schema change ships a written, tested migration; deleting the user's database on update destroys trust, it is not a solution.",
    ],
    glossary: [
      {
        term: "Offline-First",
        definition: {
          ar: "تصميم يعمل فيه التطبيق دون اتصال حالة طبيعية، والشبكة مزامنة تحسّن البيانات لا شرط لعرضها.",
          en: "Design where the app works without connectivity as a normal state, and the network is synchronization improving data, not a precondition for showing it.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "صلاحية زمنية للبيانات المحفوظة بعدها تعتبر منتهية وتحتاج تحديثًا قبل عرضها بوصفها حديثة.",
          en: "A time-to-live for stored data after which it counts as expired and needs refresh before rendering as fresh.",
        },
      },
      {
        term: "Migration",
        definition: {
          ar: "تحويل مكتوب ومختبر لبيانات مخطط قديم إلى مخطط جديد عند تحديث التطبيق دون فقدان بيانات المستخدم.",
          en: "A written, tested conversion of old-schema data to a new schema on app update without losing user data.",
        },
      },
      {
        term: "Outbox",
        definition: {
          ar: "قائمة انتظار كتابات محلية دون اتصال ترسل عند عودة الاتصال وتمسح المؤكد منها فقط.",
          en: "A queue of local offline writes sent when connectivity returns, clearing only confirmed ones.",
        },
      },
      {
        term: "Secure Storage",
        definition: {
          ar: "مخزن منصة مشفر (`Keychain`/`Keystore`) للرموز والأسرار الصغيرة، لا للبيانات العامة.",
          en: "The platform encrypted store (Keychain/Keystore) for tokens and small secrets, not general data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-local-persistence-demo.dart
// Pure Dart: a TTL cache with stale fallback and an
// offline outbox that clears only confirmed writes.
// Deterministic: injected clock, fake sender.
// Run: dart run flutter-local-persistence-demo.dart

class TtlCache<V> {
  TtlCache({DateTime Function()? clock})
      : _clock = clock ?? DateTime.now;
  final DateTime Function() _clock;
  final Map<String, ({V value, DateTime at, Duration ttl})>
      _entries = {};

  void put(String key, V value, Duration ttl) {
    _entries[key] = (value: value, at: _clock(), ttl: ttl);
  }

  V? getFresh(String key) {
    final entry = _entries[key];
    if (entry == null) return null;
    final age = _clock().difference(entry.at);
    return age < entry.ttl ? entry.value : null;
  }

  V? getStale(String key) => _entries[key]?.value;
}

class Outbox {
  final List<({String id, String operation})> _pending = [];
  var _sequence = 0;

  void enqueue(String operation) {
    _pending.add(
      (id: 'op-\${++_sequence}', operation: operation),
    );
    print('queued offline: \$operation');
  }

  int get pendingCount => _pending.length;

  Future<void> sync(
    Future<bool> Function(String operation) send,
  ) async {
    final confirmed = <String>[];
    for (final item in List.of(_pending)) {
      if (await send(item.operation)) {
        confirmed.add(item.id);
        print('synced and confirmed: \${item.operation}');
      } else {
        print('send failed, kept for retry: '
            '\${item.operation}');
      }
    }
    _pending.removeWhere(
      (item) => confirmed.contains(item.id),
    );
  }
}

Future<void> main() async {
  var now = DateTime(2026, 1, 1, 10);
  final cache = TtlCache<List<String>>(clock: () => now);
  cache.put(
    'courses',
    const ['Dart Basics', 'Flutter UI'],
    const Duration(hours: 6),
  );
  print('within TTL, instant display: '
      '\${cache.getFresh('courses')}');

  now = now.add(const Duration(hours: 7));
  print('past TTL, fresh lookup: '
      '\${cache.getFresh('courses')}');
  print('offline fallback still shows stale: '
      '\${cache.getStale('courses')}');

  final outbox = Outbox()
    ..enqueue('complete lesson 1')
    ..enqueue('complete lesson 2')
    ..enqueue('save note');
  var attempts = 0;
  await outbox.sync((operation) async {
    attempts++;
    return attempts != 2; // middle send fails once
  });
  print('pending after partial sync: '
      '\${outbox.pendingCount}');
  await outbox.sync((operation) async => true);
  print('pending after full sync: \${outbox.pendingCount}');
  print('no offline write lost, none duplicated');
}`,
    quiz: [
      {
        questionAr:
          "تطبيق يحفظ رمز مصادقة المستخدم في `shared_preferences` لسهولته، واكتشف الفريق أن النسخ الاحتياطية تسرب الرمز نصًا عاديًا. ما الإصلاح الصحيح؟",
        questionEn:
          "An app stores the user's auth token in shared_preferences for convenience, and the team discovered backups leak the token as plain text. What is the correct fix?",
        optionsAr: [
          "نقل الرمز إلى تخزين المنصة الآمن المشفر (`Keychain`/`Keystore`) ومسحه عند تسجيل الخروج",
          "تشفير الرمز بمفتاح مكتوب داخل شيفرة التطبيق وحفظه في التفضيلات",
          "حفظ الرمز مقسمًا على عدة مفاتيح تفضيلات",
          "تقصير عمر الرمز وترك مكان حفظه كما هو",
        ],
        optionsEn: [
          "Move the token to platform encrypted secure storage (Keychain/Keystore) and delete it on sign-out",
          "Encrypt the token with a key written inside the app code and keep it in preferences",
          "Store the token split across several preference keys",
          "Shorten the token lifetime and leave its storage place as-is",
        ],
        answer: 0,
        explanationAr:
          "التفضيلات نص عادي بالتصميم؛ الأسرار مكانها مخزن المنصة المشفر. مفتاح داخل الشيفرة يستخرج من التطبيق نفسه فلا حماية حقيقية.",
        explanationEn:
          "Preferences are plain text by design; secrets belong in the platform encrypted store. A key inside the code is extractable from the app itself, so no real protection.",
      },
      {
        questionAr:
          "تطبيق يحشو آلاف سجلات تقدم علائقية `JSON` داخل قيمة `shared_preferences` واحدة ويفلترها يدويًا عند كل قراءة، فبطؤ البدء وتكرر فساد الملف. ما القرار الأقوى؟",
        questionEn:
          "An app stuffs thousands of relational progress records as JSON inside one shared_preferences value, filtering manually at every read; startup slowed and file corruption recurred. What is the strongest decision?",
        optionsAr: [
          "ضغط نص `JSON` قبل حفظه في القيمة نفسها",
          "تقسيم السجلات على قيم تفضيلات أكثر",
          "الهجرة إلى قاعدة علائقية محلية مثل `drift`/`SQLite` بجداول واستعلامات وترحيلات",
          "حذف سجلات التقدم القديمة أسبوعيًا تلقائيًا",
        ],
        optionsEn: [
          "Compress the JSON text before storing it in the same value",
          "Split records across more preference values",
          "Migrate to a local relational database like drift/SQLite with tables, queries, and migrations",
          "Automatically delete old progress records weekly",
        ],
        answer: 2,
        explanationAr:
          "بيانات علائقية كثيرة باستعلامات هي بالضبط ما صُنعت له `SQLite`؛ البقاء فوق أداة إعدادات يفاقم البطء والفساد مهما حسّنت الترميز.",
        explanationEn:
          "Many relational records with queries are exactly what SQLite was made for; staying atop a settings tool worsens slowness and corruption however you improve encoding.",
      },
      {
        questionAr:
          "تحديث تطبيق غيّر مخطط قاعدة التقدم، فاختار الفريق حذف القاعدة وإعادة إنشائها عند الفتح، ففقد المستخدمون تقدمهم وانهارت التقييمات. ما كان يجب فعله؟",
        questionEn:
          "An app update changed the progress database schema, and the team chose deleting and recreating the database on open; users lost their progress and ratings collapsed. What should have been done?",
        optionsAr: [
          "تحذير المستخدمين في وصف التحديث أن تقدمهم سيضيع",
          "كتابة ترحيل يحول البيانات القديمة إلى المخطط الجديد واختباره من كل إصدار منشور قبل الإطلاق",
          "تأجيل تغيير المخطط إلى الأبد",
          "حفظ نسخة من القاعدة في التفضيلات قبل حذفها",
        ],
        optionsEn: [
          "Warn users in the update description that their progress will vanish",
          "Write a migration converting old data to the new schema and test it from every published version before release",
          "Postpone the schema change forever",
          "Save a copy of the database in preferences before deleting it",
        ],
        answer: 1,
        explanationAr:
          "بيانات المستخدم أمانة؛ الترحيل المكتوب والمختبر هو الطريق الوحيد لتطور المخطط دون فقدان، والحذف تدمير ثقة لا حل هندسي.",
        explanationEn:
          "User data is a trust; a written, tested migration is the only path to schema evolution without loss, and deletion is trust destruction, not an engineering solution.",
      },
      {
        questionAr:
          "تطبيق يعرض قائمة محفوظة من أسبوع بوصفها حديثة دون ختم زمني، فاشترى مستخدمون بأسعار منتهية. أي انضباط غائب؟",
        questionEn:
          "An app shows a week-old stored list as fresh without a timestamp, and users bought at expired prices. Which discipline is missing?",
        optionsAr: [
          "مؤشر تحميل أكبر أثناء عرض القائمة",
          "حذف الذاكرة المؤقتة نهائيًا من التطبيق",
          "تشفير القائمة المحفوظة قبل عرضها",
          "صلاحية زمنية (`TTL`) بحسب طبيعة البيانات مع تحديث خلفي وإشارة حداثة عند تعذر التحديث",
        ],
        optionsEn: [
          "A bigger loading indicator while showing the list",
          "Deleting the cache from the app entirely",
          "Encrypting the stored list before showing it",
          "A TTL by data nature with background refresh and a freshness signal when refresh fails",
        ],
        answer: 3,
        explanationAr:
          "الذاكرة بلا صلاحية تعرض الماضي بوصفه حقيقة؛ `TTL` مناسب للأسعار قصير، مع تحديث خلفي وإشارة صريحة حين يتعذر.",
        explanationEn:
          "A cache without TTL shows the past as truth; prices need a short TTL, with background refresh and an explicit signal when it fails.",
      },
    ],
  },
];
