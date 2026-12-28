import type { CourseLesson } from "@/data/course-types";

export const flutterUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "flutter-lists-forms-input",
    titleAr:
      "القوائم والنماذج والإدخال: تمرير كسول و`Slivers` وتحقق منضبط ومتحكمات تُحرَّر في وقتها",
    titleEn:
      "Lists, forms and input: lazy scrolling, slivers, disciplined validation and controllers released on time",
    summaryAr:
      "شاشتا التطبيق الأكثر شيوعًا: قائمة طويلة ونموذج إدخال. نتقن `ListView.builder` ببنائه الكسول الذي يبني المرئي فقط، و`GridView`، وفصل العناصر، ثم مدخل `Slivers` مع `CustomScrollView` لشاشات تجمع شريطًا منكمشًا وقائمة وشبكة في تمرير واحد متماسك. ثم النماذج: `TextField` ومتحكماته ودورة حياته، و`Form` مع `GlobalKey` والتحقق (`Validators`) ورسائل خطأ محترمة، وإدارة التركيز (`Focus`) والتنقل بين الحقول، وسلوك لوحة المفاتيح حتى لا تحجب زر الإرسال. خيط الدرس كله: الأداء والانضباط في الموارد — ما يُبنى كسولًا، وما يُنشأ مرة ويُحرَّر مرة.",
    summaryEn:
      "The two most common app screens: a long list and an input form. We master ListView.builder with lazy building of only the visible, GridView, and item separators, then an introduction to slivers with CustomScrollView for screens combining a collapsing bar, list and grid in one coherent scroll. Then forms: TextField, its controllers and their lifecycle, Form with GlobalKey and validators with respectable error messages, focus management and field traversal, and keyboard behavior so it never hides the submit button. The lesson's thread: performance and resource discipline—what builds lazily, and what is created once and released once.",
    duration: "115 دقيقة",
    source: "https://docs.flutter.dev/cookbook/lists/long-lists",
    prerequisitesAr: [
      "دروس الوحدة السابقة، خاصة دورة حياة `State` لتحرير المتحكمات، والقيود لحدود القوائم.",
      "المسار الموجّه: تخصص جوال بعد أول دورة برمجة؛ لا خبرة نماذج أو قوائم سابقة مطلوبة.",
      "تطبيق يعمل تستطيع تمرير قائمة طويلة فيه وفتح لوحة المفاتيح على حقول إدخال.",
    ],
    prerequisitesEn: [
      "Previous lessons in this unit, especially the State lifecycle for releasing controllers, and constraints for list bounds.",
      "Guided path: mobile specialization after a first programming course; no prior forms or lists experience required.",
      "A running app where you can scroll a long list and open the keyboard on input fields.",
    ],
    objectivesAr: [
      "اختيار `ListView.builder` للقوائم الطويلة وفهم البناء الكسول وإعادة تدوير العناصر.",
      "بناء شبكات `GridView` وفواصل وقوائم أفقية بحدود قيود صحيحة.",
      "تجميع شاشة تمرير واحدة بـ`CustomScrollView` و`Slivers` بدل تمريرات متداخلة متنازعة.",
      "بناء نموذج متحقق منه بـ`Form` و`TextFormField` ورسائل خطأ واضحة وموقوتة جيدًا.",
      "إدارة المتحكمات والتركيز ولوحة المفاتيح بانضباط: إنشاء وتحرير وانتقال وإخفاء صحيح.",
    ],
    objectivesEn: [
      "Choose ListView.builder for long lists and understand lazy building and element recycling.",
      "Build GridView grids, separators and horizontal lists with correct constraint bounds.",
      "Compose one scrolling screen with CustomScrollView and slivers instead of nested competing scrolls.",
      "Build a validated form with Form and TextFormField and clear, well-timed error messages.",
      "Manage controllers, focus and keyboard with discipline: correct creation, release, traversal and dismissal.",
    ],
    explanationAr: [
      "القائمة الطويلة اختبار أداء صامت: ‏`ListView(children: [...])` يبني كل العناصر فورًا ولو كانت ألفًا، بينما `ListView.builder` يبني فقط ما يظهر في نافذة العرض مع هامش صغير، ويعيد تدوير العناصر الخارجة لعناصر داخلة. الفرق بين تمرير سلس وذاكرة منتفخة وتقطيع ملحوظ. القاعدة: قائمة معروفة قصيرة ثابتة — أبناء مباشرون؛ قائمة طويلة أو ديناميكية من بيانات — `builder` دائمًا مع `itemCount` و`itemBuilder`. و`ListView.separated` يضيف فواصل بين العناصر ببنّاء خاص، و`GridView.builder` النظير الشبكي بمفوّض يحدد عدد الأعمدة أو أقصى عرض للخلية. وتذكّر درس القيود: القابلة للتمرير تحتاج حدًا أقصى في اتجاهها؛ قائمة أفقية داخل عمود تحتاج ارتفاعًا محددًا بـ`SizedBox`، وقائمة داخل عمود تحتاج `Expanded`.",
      "حين تجمع الشاشة شريط تطبيق منكمشًا وقسمًا أفقيًا وقائمة طويلة وشبكة، فالتمريرات المتداخلة تتنازع الإيماءات وتكسر الأداء. الحل **الشرائح** (`Slivers`): أجزاء من منطقة تمرير واحدة يديرها `CustomScrollView`. ‏`SliverAppBar` شريط يتمدد وينكمش مع التمرير، و`SliverList.builder` قائمة كسولة داخل التمرير الموحد، و`SliverGrid` شبكة، و`SliverToBoxAdapter` يغلّف ودجتًا عاديًا ليشارك في التمرير. الفكرة العميقة: كل شريحة تتلقى قيود تمرير وتعيد هندسة ما عرضته، فيتعاون الجميع في إيماءة واحدة. لا تحتاج `Slivers` لكل شاشة؛ قائمة واحدة بسيطة يكفيها `ListView`، لكن حين تتعدد أقسام التمرير فهي الأداة الصحيحة بدل حيل `shrinkWrap` المكلفة التي تبني كل شيء فورًا وتلغي الكسل.",
      "النموذج الجيد عقد بين المستخدم والتطبيق: حقول واضحة التسمية، ولوحة مفاتيح مناسبة لنوع الإدخال (`keyboardType`)، وإجراءات إدخال تقود للالتالي أو الإرسال (`textInputAction`)، وتحقق يخبر بالخطأ بلغة بشرية وفي الوقت الصحيح — لا صراخ أحمر أثناء أول حرف، ولا صمت حتى يفشل الإرسال بلا تفسير. آليًا: ‏`Form` بمفتاح `GlobalKey<FormState>` يجمع حقول `TextFormField`، ولكل حقل `validator` يعيد `null` للصالح أو رسالة خطأ، ونداء `validate()` عند الإرسال يشغّل الجميع ويعرض الرسائل. وضع التحقق التلقائي (`autovalidateMode`) يضبط التوقيت: بعد أول محاولة إرسال غالبًا هو التوازن المحترم. و`onSaved` أو قراءة المتحكمات تجمع القيم بعد نجاح التحقق، مع تحويل الأنواع عند الحدود كما تعلمت في درس `Dart`.",
      "المتحكمات موارد ذات عمر: ‏`TextEditingController` يُنشأ في `initState` ويُحرَّر في `dispose`، وإنشاؤه في `build` يمحو النص والمؤشر عند كل إعادة بناء. المتحكم هو مصدر حقيقة النص وموضع المؤشر والاختيار؛ استمع إليه عند الحاجة وحرّر المستمعين، ولا تخلط بين قراءة `controller.text` وحالة منفصلة تتزامن يدويًا. التركيز (`FocusNode`) يدير أي حقل نشط: انتقال تلقائي للتالي عند الإكمال، وتركيز أول حقل خاطئ بعد تحقق فاشل، وإخفاء لوحة المفاتيح عند الإرسال أو اللمس خارج الحقول. ولوحة المفاتيح نفسها جزء من التخطيط: ‏`Scaffold` يقلّص الجسم افتراضيًا (`resizeToAvoidBottomInset`) فيصعد المحتوى فوقها إن كان قابلًا للتمرير، وزر إرسال ثابت أسفل الشاشة يجب أن يبقى مرئيًا فوقها أو داخل منطقة التمرير. نموذج يحجبه الكيبورد أو يمحو إدخاله عند تدوير الشاشة نموذج مكسور مهما جمُل مظهره.",
    ],
    explanationEn: [
      "A long list is a silent performance test: ListView(children: [...]) builds every item immediately even if a thousand, while ListView.builder builds only what shows in the viewport plus a small margin, recycling elements leaving for those entering. The difference between smooth scrolling and bloated memory with visible jank. The rule: a known short static list—direct children; a long or data-driven list—builder always with itemCount and itemBuilder. ListView.separated adds separators between items with its own builder, and GridView.builder is the grid counterpart with a delegate setting column count or maximum cell width. Remember the constraints lesson: a scrollable needs a maximum bound in its direction; a horizontal list inside a column needs a fixed height via SizedBox, and a list inside a column needs Expanded.",
      "When a screen combines a collapsing app bar, a horizontal section, a long list and a grid, nested scrolls fight over gestures and break performance. The solution is **slivers**: parts of one scroll area managed by CustomScrollView. SliverAppBar expands and collapses with scrolling, SliverList.builder is a lazy list inside the unified scroll, SliverGrid a grid, and SliverToBoxAdapter wraps an ordinary widget to join the scroll. The deep idea: each sliver receives scroll constraints and returns the geometry it displayed, so all cooperate in one gesture. You do not need slivers for every screen; one simple list suffices with ListView, but when scroll sections multiply they are the right tool instead of costly shrinkWrap tricks building everything immediately and cancelling laziness.",
      "A good form is a contract between user and app: clearly labeled fields, a keyboard suited to input type (keyboardType), input actions leading to next or submit (textInputAction), and validation reporting errors in human language at the right time—no red shouting at the first character, no silence until submission fails unexplained. Mechanically: Form with a GlobalKey<FormState> gathers TextFormField fields, each field has a validator returning null for valid or an error message, and calling validate() at submission runs all and shows messages. Autovalidate mode sets timing: after the first submission attempt is usually the respectful balance. onSaved or reading controllers collects values after successful validation, converting types at the boundary as you learned in the Dart lesson.",
      "Controllers are lifetime resources: TextEditingController is created in initState and released in dispose, and creating it in build erases text and cursor on every rebuild. The controller is the source of truth for text, cursor position and selection; listen when needed and release listeners, and do not mix reading controller.text with separate manually synchronized state. Focus (FocusNode) manages which field is active: automatic advance to next on completion, focusing the first invalid field after failed validation, and dismissing the keyboard on submit or tapping outside fields. The keyboard itself is part of layout: Scaffold shrinks the body by default (resizeToAvoidBottomInset) so content rises above it if scrollable, and a fixed submit button at screen bottom must stay visible above it or inside the scroll area. A form hidden by the keyboard or erasing input on rotation is broken however pretty it looks.",
    ],
    sections: [
      {
        title: {
          ar: "البناء الكسول: قوائم وشبكات تبني المرئي فقط",
          en: "Lazy building: lists and grids that build only the visible",
        },
        paragraphs: {
          ar: [
            "جرّب ذهنيًا قائمة ألف درس: بنّاء الأبناء المباشرين ينشئ ألف ودجت وعنصر دفعة واحدة، فيتأخر فتح الشاشة وتثقل الذاكرة ولو لم ير المستخدم إلا عشرة. ‏`ListView.builder` يطلب من `itemBuilder` مؤشرات النافذة المرئية فقط، وكلما مرّرت بنى الداخل وحرّر الخارج. لهذا يجب أن يكون `itemBuilder` رخيصًا ونقيًا: لا حسابات ثقيلة ولا نداءات شبكة داخله، والبيانات جاهزة في قائمة أو مصدر يقرأ منه بالمؤشر. وأضف `ValueKey` بهوية العنصر حين تُحذف العناصر أو تُرتّب وتحمل حالة محلية، كما تعلمت في درس الحالة.",
            "الشبكة نظيرتها: ‏`GridView.builder` بمفوّض عدد أعمدة ثابت أو أقصى عرض خلية (`SliverGridDelegateWithMaxCrossAxisExtent`) يتكيف مع العرض. والقائمة الأفقية (`scrollDirection: Axis.horizontal`) تحتاج ارتفاعًا محددًا من أبيها وإلا اشتكت القيود. والفواصل بـ`ListView.separated` أنظف من حشو فواصل يدويًا داخل العناصر. كلها تطبيقات لقاعدة واحدة: ابنِ كسولًا ما طال، وحدّد حدود ما تمرّر.",
          ],
          en: [
            "Imagine a list of a thousand lessons: direct-children building creates a thousand widgets and elements at once, delaying screen opening and weighing memory though the user sees only ten. ListView.builder asks itemBuilder only for visible-window indices, and as you scroll builds entering and releases leaving. Hence itemBuilder must be cheap and pure: no heavy computation or network calls inside, data ready in a list or source read by index. Add ValueKey with item identity when items are deleted or reordered and carry local state, as you learned in the state lesson.",
            "The grid is its counterpart: GridView.builder with a fixed column-count delegate or maximum cell extent (SliverGridDelegateWithMaxCrossAxisExtent) adapting to width. A horizontal list (scrollDirection: Axis.horizontal) needs a definite height from its parent or constraints complain. Separators via ListView.separated are cleaner than hand-stuffing dividers inside items. All applications of one rule: build lazily what is long, and bound what scrolls.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class LessonListScreen extends StatelessWidget {
  const LessonListScreen({super.key, required this.lessons});
  final List<({String id, String title, int minutes})> lessons;

  @override
  Widget build(BuildContext context) {
    // builder: only visible items are built, however long
    // the list. itemBuilder must stay cheap and pure.
    return ListView.separated(
      itemCount: lessons.length,
      separatorBuilder: (context, index) => const Divider(height: 1),
      itemBuilder: (context, index) {
        final lesson = lessons[index];
        return ListTile(
          key: ValueKey(lesson.id),
          leading: CircleAvatar(child: Text('\${index + 1}')),
          title: Text(lesson.title),
          subtitle: Text('\${lesson.minutes} minutes'),
          trailing: const Icon(Icons.chevron_right),
          onTap: () {},
        );
      },
    );
  }
}

class TopicGrid extends StatelessWidget {
  const TopicGrid({super.key, required this.topics});
  final List<String> topics;

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
        maxCrossAxisExtent: 180, // adapts column count to width
        crossAxisSpacing: 12,
        mainAxisSpacing: 12,
        childAspectRatio: 4 / 3,
      ),
      itemCount: topics.length,
      itemBuilder: (context, index) =>
          Card(child: Center(child: Text(topics[index]))),
    );
  }
}`,
          explanation: {
            ar: "قائمة كسولة بفواصل ومفاتيح هوية، وشبكة تتكيف أعمدتها مع العرض بأقصى امتداد خلية؛ المرئي فقط يُبنى مهما طالت البيانات.",
            en: "A lazy list with separators and identity keys, and a grid adapting columns to width by maximum cell extent; only the visible builds however long the data.",
          },
          expectedOutput: `A 1000-item list opens instantly and scrolls smoothly.
Grid shows 2 columns on a phone, more on wider screens,
without any manual breakpoint code.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `shrinkWrap` يلغي الكسل",
            en: "Warning: shrinkWrap cancels laziness",
          },
          body: {
            ar: "‏`shrinkWrap: true` يجعل القائمة تقيس وتبني كل عناصرها لتعرف حجمها، فيختفي مكسب البناء الكسول ويتقطع التمرير في القوائم الطويلة. استخدمه لقوائم قصيرة معلومة فقط، وفضّل `Expanded` أو `Slivers` للطويلة.",
            en: "shrinkWrap: true makes the list measure and build all its items to know its size, erasing the lazy-building gain and janking long lists. Use it only for known short lists, preferring Expanded or slivers for long ones.",
          },
        },
      },
      {
        title: {
          ar: "`Slivers`: شاشة تمرير واحدة بأقسام متعددة",
          en: "Slivers: one scrolling screen with multiple sections",
        },
        paragraphs: {
          ar: [
            "شاشة رئيسية نموذجية: شريط علوي بصورة غلاف ينكمش عند التمرير، ثم عنوان قسم، ثم شبكة موضوعات، ثم قائمة دروس طويلة. بتمريرات متداخلة ستتنازع الإيماءات: هل السحب يمرّر الشبكة أم الشاشة؟ وبـ`CustomScrollView` تصبح كلها شرائح في تمرير واحد: ‏`SliverAppBar` ممتد ينكمش، و`SliverToBoxAdapter` لعنوان القسم، و`SliverGrid` للموضوعات، و`SliverList.builder` للدروس الكسولة. كل شريحة تعرف كم عرضت من محتواها فيتعاون المجموع بسلاسة، ويبقى البناء كسولًا في الأقسام الطويلة.",
            "متى لا تحتاجها؟ شاشة قائمة واحدة بسيطة يكفيها `ListView`، وإقحام الشرائح فيها تعقيد بلا مكسب. القاعدة: قسم تمرير واحد أداة واحدة بسيطة، وأقسام متعددة في إيماءة واحدة شرائح. وانتبه أن `SliverToBoxAdapter` يبني ابنه كاملًا دائمًا، فلا تضع فيه قائمة طويلة؛ الطويل مكانه شريحة كسولة مخصصة.",
          ],
          en: [
            "A typical home screen: a top bar with cover image collapsing on scroll, then a section title, then a topic grid, then a long lesson list. With nested scrolls gestures fight: does the drag scroll the grid or the screen? With CustomScrollView all become slivers in one scroll: an expanding SliverAppBar that collapses, SliverToBoxAdapter for the section title, SliverGrid for topics, and SliverList.builder for lazy lessons. Each sliver knows how much of its content it displayed so the whole cooperates smoothly, and building stays lazy in long sections.",
            "When do you not need them? A simple one-list screen suffices with ListView, and forcing slivers into it is complexity without gain. The rule: one scroll section, one simple tool; multiple sections in one gesture, slivers. Note SliverToBoxAdapter always builds its child fully, so never put a long list in it; the long belongs in a dedicated lazy sliver.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class HomeScroll extends StatelessWidget {
  const HomeScroll({super.key, required this.lessons});
  final List<String> lessons;

  @override
  Widget build(BuildContext context) {
    return CustomScrollView(
      slivers: [
        const SliverAppBar(
          expandedHeight: 180,
          pinned: true, // stays visible, collapsed, at top
          flexibleSpace: FlexibleSpaceBar(
            title: Text('Sanad Academy'),
            background: ColoredBox(color: Colors.teal),
          ),
        ),
        const SliverToBoxAdapter(
          child: Padding(
            padding: EdgeInsets.all(16),
            child: Text('Continue learning'),
          ),
        ),
        // Lazy list inside the unified scroll.
        SliverList.builder(
          itemCount: lessons.length,
          itemBuilder: (context, index) => ListTile(
            leading: const Icon(Icons.play_circle_outline),
            title: Text(lessons[index]),
          ),
        ),
      ],
    );
  }
}`,
          explanation: {
            ar: "شريط منكمش مثبت وعنوان قسم وقائمة كسولة في تمرير واحد متعاون، بدل تمريرات متداخلة متنازعة على الإيماءة.",
            en: "A pinned collapsing bar, section title and lazy list in one cooperating scroll, instead of nested scrolls fighting over the gesture.",
          },
          expectedOutput: `Scrolling collapses the cover bar to a pinned toolbar,
then the lesson list continues in the same gesture,
building items lazily as they enter.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قسم واحد أداة بسيطة، أقسام شرائح",
            en: "Tip: one section, simple tool; sections, slivers",
          },
          body: {
            ar: "لا تعقّد شاشة القائمة الواحدة بالشرائح، ولا تحشر أقسامًا متعددة في تمريرات متداخلة. عدد أقسام التمرير في الإيماءة الواحدة هو معيار القرار.",
            en: "Do not complicate a one-list screen with slivers, and do not cram multiple sections into nested scrolls. The number of scroll sections in one gesture is the decision criterion.",
          },
        },
      },
      {
        title: {
          ar: "النماذج والتحقق والتركيز ولوحة المفاتيح",
          en: "Forms, validation, focus and the keyboard",
        },
        paragraphs: {
          ar: [
            "نموذج تسجيل محترم: اسم وبريد وكلمة مرور، لكل حقل تسمية ولوحة مفاتيح مناسبة وإجراء انتقال، وتحقق برسائل بشرية تظهر بعد أول محاولة إرسال ثم تتحدث لحظيًا أثناء الإصلاح. آليًا يجمع `Form` الحقول بمفتاح عام، و`validate()` يشغّل مدققات الجميع، فإذا نجحت قرأت القيم من المتحكمات وحوّلتها عند الحدود. ركّز أول حقل خاطئ بعد الفشل حتى لا يبحث المستخدم عنه، وأخفِ لوحة المفاتيح عند الإرسال الناجح، واجعل المحتوى قابلًا للتمرير حتى يصعد فوق لوحة المفاتيح بدل أن تحجب الزر.",
            "انضباط الموارد هو نصف الدرس: متحكم لكل حقل يُنشأ في `initState` ويُحرَّر في `dispose`، وعقد تركيز تُحرَّر كذلك. ولا تنسَ أن إدخال المستخدم حالة ثمينة: إعادة بناء الشاشة أو تدويرها يجب ألا يمحو النص، وهو ما يضمنه المتحكم المستقر العمر. والتحقق على العميل تجربة استخدام لا أمان؛ الخادم يعيد التحقق دائمًا لأن العميل قابل للتلاعب، وهي قاعدة ستعود في وحدة البيانات والشبكة.",
          ],
          en: [
            "A respectable registration form: name, email and password, each field labeled with suitable keyboard and traversal action, validation with human messages appearing after the first submission attempt then updating live during fixing. Mechanically Form gathers fields with a global key, validate() runs all validators, and on success you read values from controllers converting at the boundary. Focus the first invalid field after failure so the user does not hunt for it, dismiss the keyboard on successful submission, and make content scrollable so it rises above the keyboard instead of the button being hidden.",
            "Resource discipline is half the lesson: a controller per field created in initState and released in dispose, focus nodes released likewise. And user input is precious state: rebuilding or rotating the screen must not erase text, guaranteed by the stable-lifetime controller. Client validation is user experience, not security; the server always revalidates because the client is tamperable, a rule returning in the data and network unit.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class RegisterForm extends StatefulWidget {
  const RegisterForm({super.key});

  @override
  State<RegisterForm> createState() => _RegisterFormState();
}

class _RegisterFormState extends State<RegisterForm> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _name;
  late final TextEditingController _email;
  var _submittedOnce = false;

  @override
  void initState() {
    super.initState();
    _name = TextEditingController();
    _email = TextEditingController();
  }

  @override
  void dispose() {
    _name.dispose();
    _email.dispose();
    super.dispose();
  }

  void _submit() {
    setState(() => _submittedOnce = true);
    if (_formKey.currentState!.validate()) {
      FocusScope.of(context).unfocus(); // dismiss keyboard
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Welcome, \${_name.text.trim()}')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      // Respectful timing: quiet until first submit,
      // then live feedback while fixing.
      autovalidateMode: _submittedOnce
          ? AutovalidateMode.onUserInteraction
          : AutovalidateMode.disabled,
      child: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          TextFormField(
            controller: _name,
            textInputAction: TextInputAction.next,
            decoration: const InputDecoration(labelText: 'Full name'),
            validator: (value) => (value == null || value.trim().isEmpty)
                ? 'Please enter your name'
                : null,
          ),
          const SizedBox(height: 16),
          TextFormField(
            controller: _email,
            keyboardType: TextInputType.emailAddress,
            textInputAction: TextInputAction.done,
            onFieldSubmitted: (_) => _submit(),
            decoration: const InputDecoration(labelText: 'Email'),
            validator: (value) {
              final text = value?.trim() ?? '';
              if (text.isEmpty) return 'Please enter your email';
              if (!text.contains('@') || !text.contains('.')) {
                return 'That email looks incomplete';
              }
              return null;
            },
          ),
          const SizedBox(height: 24),
          FilledButton(onPressed: _submit, child: const Text('Register')),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "متحكمات مستقرة العمر تُحرَّر في `dispose`، وتحقق هادئ حتى أول إرسال ثم حي أثناء الإصلاح، ولوحة مفاتيح مناسبة وإخفاء عند النجاح ومحتوى يمرَّر فوقها.",
            en: "Stable-lifetime controllers released in dispose, quiet validation until first submit then live while fixing, suitable keyboard dismissed on success, and content scrolling above it.",
          },
          expectedOutput: `Empty submit: both fields show human error messages.
Fixing a field clears its error live.
Valid submit: keyboard dismisses, welcome message shows.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة تمرير أو إدخال لأي موقف؟",
            en: "Decision table: which scroll or input tool for which situation?",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "فخ شائع"],
            en: ["Situation", "Tool", "Why", "Common trap"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة طويلة من بيانات",
                "`ListView.builder`",
                "بناء كسول للمرئي فقط",
                "أبناء مباشرون يبنون الكل فورًا",
              ],
              cellsEn: [
                "Long data-driven list",
                "ListView.builder",
                "Lazy building of the visible only",
                "Direct children build everything at once",
              ],
            },
            {
              cellsAr: [
                "أقسام متعددة في إيماءة واحدة",
                "`CustomScrollView` و`Slivers`",
                "تمريرة واحدة متعاونة كسولة",
                "تمريرات متداخلة و`shrinkWrap` مكلف",
              ],
              cellsEn: [
                "Multiple sections in one gesture",
                "CustomScrollView and slivers",
                "One cooperating lazy scroll",
                "Nested scrolls and costly shrinkWrap",
              ],
            },
            {
              cellsAr: [
                "حقول بتحقق جماعي عند الإرسال",
                "`Form` و`TextFormField`",
                "مدققات ورسائل موحدة التوقيت",
                "تحقق يدوي متناثر بلا رسائل واضحة",
              ],
              cellsEn: [
                "Fields with collective submit validation",
                "Form and TextFormField",
                "Validators with unified timing",
                "Scattered manual validation, unclear messages",
              ],
            },
            {
              cellsAr: [
                "نص يتحكم فيه برمجيًا أو يُقرأ عند الإرسال",
                "`TextEditingController` مستقر العمر",
                "مصدر حقيقة النص والمؤشر",
                "إنشاؤه في `build` يمحو الإدخال",
              ],
              cellsEn: [
                "Text controlled programmatically or read at submit",
                "Stable-lifetime TextEditingController",
                "Source of truth for text and cursor",
                "Creating it in build erases input",
              ],
            },
            {
              cellsAr: [
                "انتقال منظم بين الحقول وتركيز الخطأ",
                "`FocusNode` و`textInputAction`",
                "تجربة إدخال موجهة بلا بحث",
                "ترك المستخدم يخمن الحقل الخاطئ",
              ],
              cellsEn: [
                "Ordered field traversal and error focus",
                "FocusNode and textInputAction",
                "Guided input experience without hunting",
                "Leaving the user to guess the invalid field",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: تحقق العميل تجربة، وتحقق الخادم أمان",
            en: "Security: client validation is experience, server validation is security",
          },
          body: {
            ar: "مدققات النموذج ترشد المستخدم الصادق فقط؛ مهاجم يرسل طلبات مباشرة يتجاوزها كلها. الخادم يعيد التحقق من كل قيمة وصلاحية دائمًا، ولا تثق أبدًا بما جاء من العميل.",
            en: "Form validators only guide the honest user; an attacker sending direct requests bypasses them all. The server always revalidates every value and permission, never trusting what came from the client.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قائمة طويلة بأبناء مباشرين تتقطع",
          en: "A long list with direct children janking",
        },
        body: {
          ar: "ألف عنصر يُبنى فورًا يعني فتحًا بطيئًا وذاكرة منتفخة. القوائم الطويلة أو الديناميكية بـ`builder` دائمًا، و`itemBuilder` رخيص نقي بلا حساب أو شبكة.",
          en: "A thousand items built at once means slow opening and bloated memory. Long or dynamic lists always use builder, with itemBuilder cheap and pure, no computation or network.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "متحكم في `build` يمحو إدخال المستخدم",
          en: "A controller in build erasing user input",
        },
        body: {
          ar: "متحكم جديد كل إعادة بناء يصفّر النص والمؤشر ويتسرب القديم. الإنشاء في `initState` والتحرير في `dispose`، وينطبق على عقد التركيز والمستمعين.",
          en: "A new controller each rebuild zeroes text and cursor and leaks the old. Creation in initState, release in dispose, applying to focus nodes and listeners too.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "لوحة مفاتيح تحجب زر الإرسال",
          en: "Keyboard hiding the submit button",
        },
        body: {
          ar: "نموذج ثابت غير قابل للتمرير يختفي زره خلف لوحة المفاتيح فيعلق المستخدم. اجعل المحتوى قابلًا للتمرير أو الزر فوق منطقة الإدخال، واختبر على شاشة صغيرة فعلًا.",
          en: "A fixed non-scrollable form hides its button behind the keyboard, stranding the user. Make content scrollable or the button above the inset, and test on a genuinely small screen.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قائمة دروس كسولة ببحث فوري",
          en: "Exercise 1: a lazy lesson list with instant search",
        },
        prompt: {
          ar: "ابنِ شاشة فيها حقل بحث وقائمة دروس طويلة تُصفّى أثناء الكتابة، ببناء كسول ومتحكم بحث مستقر العمر ورسالة فراغ محترمة عند غياب النتائج.",
          en: "Build a screen with a search field and a long lesson list filtered while typing, with lazy building, a stable-lifetime search controller, and a respectable empty message when no results.",
        },
        requirements: {
          ar: [
            "التصفية عند تغير النص مع `setState` منضبطة أو مستمع محرَّر.",
            "القائمة بـ`ListView.builder` ومفاتيح هوية للعناصر.",
            "حالة فراغ واضحة بدل شاشة بيضاء صامتة.",
          ],
          en: [
            "Filtering on text change with disciplined setState or a released listener.",
            "List via ListView.builder with identity keys for items.",
            "A clear empty state instead of a silent white screen.",
          ],
        },
        hint: {
          ar: "احسب القائمة المصفاة من النص الحالي في `build` إن كانت رخيصة، واترك البناء الكسول للقائمة نفسها.",
          en: "Compute the filtered list from current text in build if cheap, leaving lazy building to the list itself.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class LessonSearch extends StatefulWidget {
  const LessonSearch({super.key, required this.lessons});
  final List<({String id, String title})> lessons;

  @override
  State<LessonSearch> createState() => _LessonSearchState();
}

class _LessonSearchState extends State<LessonSearch> {
  late final TextEditingController _search;
  var _query = '';

  @override
  void initState() {
    super.initState();
    _search = TextEditingController();
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final results = widget.lessons
        .where((l) => l.title.toLowerCase().contains(_query))
        .toList();
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.all(16),
          child: TextField(
            controller: _search,
            decoration: const InputDecoration(
              labelText: 'Search lessons',
              prefixIcon: Icon(Icons.search),
            ),
            onChanged: (value) =>
                setState(() => _query = value.trim().toLowerCase()),
          ),
        ),
        Expanded(
          child: results.isEmpty
              ? const Center(child: Text('No lessons match your search'))
              : ListView.builder(
                  itemCount: results.length,
                  itemBuilder: (context, index) => ListTile(
                    key: ValueKey(results[index].id),
                    title: Text(results[index].title),
                  ),
                ),
        ),
      ],
    );
  }
}`,
          explanation: {
            ar: "بحث فوري بمتحكم مستقر، وقائمة كسولة داخل `Expanded` بحد قيود صحيح، وحالة فراغ صريحة بدل الصمت.",
            en: "Instant search with a stable controller, lazy list inside Expanded with a correct constraint bound, and an explicit empty state instead of silence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نموذج ملف شخصي بتحقق محترم التوقيت",
          en: "Exercise 2: a profile form with respectfully timed validation",
        },
        prompt: {
          ar: "ابنِ نموذج اسم وعمر اختياري وهدف تعلم، بتحقق هادئ حتى أول إرسال ثم حي، ولوحات مفاتيح مناسبة، وتركيز منظم، وتحرير كامل للموارد.",
          en: "Build a form with name, optional age and learning goal, with quiet validation until first submit then live, suitable keyboards, organized focus, and full resource release.",
        },
        requirements: {
          ar: [
            "العمر اختياري لكن إن أُدخل وجب أن يكون رقمًا في نطاق معقول.",
            "رسائل خطأ بشرية محددة لا «قيمة غير صالحة» عامة.",
            "كل المتحكمات وعقد التركيز تُحرَّر في `dispose`.",
          ],
          en: [
            "Age optional but if entered must be a number in a sensible range.",
            "Specific human error messages, not a generic 'invalid value'.",
            "All controllers and focus nodes released in dispose.",
          ],
        },
        hint: {
          ar: "في مدقق العمر: الفراغ صالح، وغير الرقم رسالة، وخارج النطاق رسالة مختلفة؛ ثلاث حالات ثلاث رسائل.",
          en: "In the age validator: empty is valid, non-number one message, out of range a different message; three cases, three messages.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class ProfileForm extends StatefulWidget {
  const ProfileForm({super.key});

  @override
  State<ProfileForm> createState() => _ProfileFormState();
}

class _ProfileFormState extends State<ProfileForm> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _name;
  late final TextEditingController _age;
  var _submittedOnce = false;

  @override
  void initState() {
    super.initState();
    _name = TextEditingController();
    _age = TextEditingController();
  }

  @override
  void dispose() {
    _name.dispose();
    _age.dispose();
    super.dispose();
  }

  void _submit() {
    setState(() => _submittedOnce = true);
    if (_formKey.currentState!.validate()) {
      FocusScope.of(context).unfocus();
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Profile saved')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      autovalidateMode: _submittedOnce
          ? AutovalidateMode.onUserInteraction
          : AutovalidateMode.disabled,
      child: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          TextFormField(
            controller: _name,
            textInputAction: TextInputAction.next,
            decoration: const InputDecoration(labelText: 'Name'),
            validator: (value) => (value == null || value.trim().isEmpty)
                ? 'Please tell us your name'
                : null,
          ),
          const SizedBox(height: 16),
          TextFormField(
            controller: _age,
            keyboardType: TextInputType.number,
            textInputAction: TextInputAction.done,
            onFieldSubmitted: (_) => _submit(),
            decoration: const InputDecoration(
              labelText: 'Age (optional)',
            ),
            validator: (value) {
              final text = value?.trim() ?? '';
              if (text.isEmpty) return null; // optional
              final age = int.tryParse(text);
              if (age == null) return 'Age should be a number';
              if (age < 5 || age > 100) {
                return 'Age should be between 5 and 100';
              }
              return null;
            },
          ),
          const SizedBox(height: 24),
          FilledButton(onPressed: _submit, child: const Text('Save')),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "تحقق موقوت باحترام، ورسائل محددة لكل حالة، ولوحة أرقام للعمر، وموارد محررة؛ نموذج يرشد ولا يصرخ.",
            en: "Respectfully timed validation, specific messages per case, numeric keyboard for age, and released resources; a form that guides rather than shouts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القوائم الطويلة بـ`builder` كسولًا يبني المرئي فقط، و`itemBuilder` رخيص نقي دائمًا.",
      "أقسام تمرير متعددة في إيماءة واحدة مكانها `Slivers` لا تمريرات متداخلة ولا `shrinkWrap`.",
      "النموذج عقد: تسميات واضحة ولوحات مناسبة وتحقق برسائل بشرية موقوتة باحترام.",
      "المتحكمات وعقد التركيز موارد تُنشأ في `initState` وتُحرَّر في `dispose` بلا استثناء.",
      "تحقق العميل تجربة استخدام والخادم يعيد التحقق دائمًا؛ ولوحة المفاتيح جزء من التخطيط.",
    ],
    takeawaysEn: [
      "Long lists use lazy builder building only the visible, with itemBuilder always cheap and pure.",
      "Multiple scroll sections in one gesture belong to slivers, not nested scrolls or shrinkWrap.",
      "A form is a contract: clear labels, suitable keyboards, validation with human messages timed respectfully.",
      "Controllers and focus nodes are resources created in initState and released in dispose without exception.",
      "Client validation is user experience and the server always revalidates; the keyboard is part of layout.",
    ],
    glossary: [
      {
        term: "Lazy Building",
        definition: {
          ar: "بناء كسول: إنشاء العناصر المرئية فقط عند الحاجة بدل القائمة كلها فورًا.",
          en: "Lazy building: creating only visible items on demand instead of the whole list at once.",
        },
      },
      {
        term: "Sliver",
        definition: {
          ar: "شريحة: جزء من منطقة تمرير واحدة يديرها `CustomScrollView` بتعاون مع أخواتها.",
          en: "Sliver: part of one scroll area managed by CustomScrollView cooperating with its siblings.",
        },
      },
      {
        term: "Validator",
        definition: {
          ar: "مدقق: دالة تعيد `null` للقيمة الصالحة أو رسالة خطأ بشرية للخاطئة.",
          en: "Validator: a function returning null for a valid value or a human error message for an invalid one.",
        },
      },
      {
        term: "TextEditingController",
        definition: {
          ar: "متحكم تحرير نص: مصدر حقيقة النص والمؤشر والاختيار في حقل إدخال.",
          en: "TextEditingController: source of truth for text, cursor and selection in an input field.",
        },
      },
      {
        term: "FocusNode",
        definition: {
          ar: "عقدة تركيز: تمثل حالة نشاط حقل وتدير الانتقال بين الحقول وإخفاء لوحة المفاتيح.",
          en: "FocusNode: represents a field's active state and manages traversal between fields and keyboard dismissal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-lists-forms-input-demo.dart
// Pure Dart: lazy list building window + form validators.

class LazyList {
  LazyList(this.itemCount, {this.viewport = 5, this.cache = 2});
  final int itemCount;
  final int viewport;
  final int cache;
  var builtTotal = 0;

  /// Indices a builder would build for a scroll offset:
  /// visible window plus cache margin, clamped to range.
  List<int> windowAt(int firstVisible) {
    final start = (firstVisible - cache).clamp(0, itemCount);
    final end = (firstVisible + viewport + cache).clamp(0, itemCount);
    final indices = [for (var i = start; i < end; i++) i];
    builtTotal += indices.length;
    return indices;
  }
}

String? validateName(String? value) =>
    (value == null || value.trim().isEmpty)
        ? 'Please enter your name'
        : null;

String? validateEmail(String? value) {
  final text = value?.trim() ?? '';
  if (text.isEmpty) return 'Please enter your email';
  if (!text.contains('@') || !text.contains('.')) {
    return 'That email looks incomplete';
  }
  return null;
}

String? validateAge(String? value) {
  final text = value?.trim() ?? '';
  if (text.isEmpty) return null; // optional field
  final age = int.tryParse(text);
  if (age == null) return 'Age should be a number';
  if (age < 5 || age > 100) return 'Age should be between 5 and 100';
  return null;
}

void main() {
  final list = LazyList(1000);
  print('eager children would build: 1000 items');
  print('builder at top builds: \${list.windowAt(0)}');
  print('builder scrolled builds: \${list.windowAt(500)}');
  print('builder at end builds: \${list.windowAt(998)}');

  final form = <String, String? Function(String?)>{
    'name': validateName,
    'email': validateEmail,
    'age': validateAge,
  };
  final inputs = {'name': '  ', 'email': 'mona@', 'age': 'abc'};
  var valid = true;
  form.forEach((field, validator) {
    final error = validator(inputs[field]);
    if (error != null) valid = false;
    print('$field: \${error ?? 'ok'}');
  });
  print('form valid: $valid');

  final fixed = {'name': 'Mona', 'email': 'mona@example.com', 'age': ''};
  final allOk =
      form.entries.every((e) => e.value(fixed[e.key]) == null);
  print('after fixing (age left optional-empty): valid=$allOk');
}`,
    quiz: [
      {
        questionAr:
          "قائمة ألف عنصر بأبناء مباشرين تتأخر عند الفتح وتتقطع عند التمرير. ما الإصلاح؟",
        questionEn:
          "A thousand-item list with direct children opens slowly and janks while scrolling. What is the fix?",
        optionsAr: [
          "تقليل عدد العناصر المعروضة للمستخدم قسرًا",
          "إضافة `shrinkWrap` إلى القائمة",
          "‏`ListView.builder` يبني المرئي فقط كسولًا مع `itemBuilder` رخيص نقي",
          "تغليف كل عنصر بـ`Container` ملون",
        ],
        optionsEn: [
          "Forcibly reduce items shown to the user",
          "Add shrinkWrap to the list",
          "ListView.builder lazily building only the visible with a cheap pure itemBuilder",
          "Wrap every item in a colored Container",
        ],
        answer: 2,
        explanationAr:
          "البناء الكسول هو الحل البنيوي: المرئي فقط يُبنى ويُعاد تدوير الخارج. ‏`shrinkWrap` يفعل العكس تمامًا إذ يبني الكل لقياس الحجم.",
        explanationEn:
          "Lazy building is the structural fix: only the visible builds and leaving items recycle. shrinkWrap does the exact opposite, building all to measure size.",
      },
      {
        questionAr:
          "شاشة فيها شريط منكمش وقسم أفقي وقائمة طويلة، والتمريرات المتداخلة تتنازع الإيماءة. ما الأداة الصحيحة؟",
        questionEn:
          "A screen has a collapsing bar, horizontal section and long list, and nested scrolls fight over the gesture. What is the right tool?",
        optionsAr: [
          "‏`CustomScrollView` بشرائح (`Slivers`) في تمرير واحد متعاون كسول",
          "قائمة داخل قائمة مع `shrinkWrap` في كل مستوى",
          "تعطيل تمرير الأقسام الداخلية نهائيًا",
          "وضع كل قسم في شاشة منفصلة",
        ],
        optionsEn: [
          "CustomScrollView with slivers in one cooperating lazy scroll",
          "List inside list with shrinkWrap at every level",
          "Disable inner section scrolling entirely",
          "Put each section on a separate screen",
        ],
        answer: 0,
        explanationAr:
          "الشرائح أجزاء تمرير واحد تتعاون في إيماءة واحدة وتبقى كسولة في الأقسام الطويلة، بدل نزاع متداخل أو بناء كامل مكلف.",
        explanationEn:
          "Slivers are parts of one scroll cooperating in a single gesture while staying lazy in long sections, instead of nested fighting or costly full building.",
      },
      {
        questionAr:
          "نموذج يعرض أخطاء حمراء منذ أول حرف يكتبه المستخدم في البريد. ما ضبط التوقيت المحترم؟",
        questionEn:
          "A form shows red errors from the first character the user types in the email. What is the respectful timing setting?",
        optionsAr: [
          "إلغاء التحقق نهائيًا حتى لا ينزعج المستخدم",
          "تحقق هادئ حتى أول محاولة إرسال، ثم تحقق حي أثناء الإصلاح عبر `autovalidateMode`",
          "إظهار الأخطاء بعد إغلاق الشاشة فقط",
          "تلوين الحقل أخضر دائمًا مهما كانت القيمة",
        ],
        optionsEn: [
          "Remove validation entirely so the user is not annoyed",
          "Quiet validation until the first submission attempt, then live validation while fixing via autovalidateMode",
          "Show errors only after closing the screen",
          "Always color the field green whatever the value",
        ],
        answer: 1,
        explanationAr:
          "الصراخ أثناء الكتابة الأولى يعاقب المستخدم على عدم الإكمال بعد. التوازن: صمت حتى الإرسال الأول، ثم تغذية حية أثناء الإصلاح.",
        explanationEn:
          "Shouting during first typing punishes the user for not having finished yet. The balance: silence until first submit, then live feedback while fixing.",
      },
      {
        questionAr:
          "نص حقل إدخال يختفي عند كل إعادة بناء للشاشة. ما السبب الأرجح والإصلاح؟",
        questionEn:
          "An input field's text vanishes on every screen rebuild. Most likely cause and fix?",
        optionsAr: [
          "لوحة المفاتيح تعيد ضبط الحقول؛ عطّلها",
          "‏`setState` تمحو النصوص؛ امنع إعادة البناء",
          "الحقل يحتاج مفتاحًا عامًا جديدًا كل بناء",
          "المتحكم يُنشأ في `build` فيولد فارغًا كل مرة؛ أنشئه في `initState` وحرّره في `dispose`",
        ],
        optionsEn: [
          "The keyboard resets fields; disable it",
          "setState erases texts; prevent rebuilding",
          "The field needs a fresh global key each build",
          "The controller is created in build, born empty each time; create it in initState and release in dispose",
        ],
        answer: 3,
        explanationAr:
          "المتحكم مصدر حقيقة النص؛ عمره يجب أن يستقر عبر إعادة البناءات بإنشائه مرة في `initState` وتحريره في `dispose`.",
        explanationEn:
          "The controller is the text's source of truth; its lifetime must stay stable across rebuilds by creating it once in initState and releasing in dispose.",
      },
    ],
  },
  {
    slug: "flutter-navigation-routing",
    titleAr:
      "التنقل والتوجيه: مكدس `Navigator` والتوجيه التصريحي بـ`go_router` والروابط العميقة والحراس",
    titleEn:
      "Navigation and routing: the Navigator stack, declarative routing with go_router, deep links and guards",
    summaryAr:
      "التطبيق شاشات ومسارات بينها، والتنقل قرار معماري لا مجرد دفع صفحات. نبدأ بنموذج المكدس (`Stack`) في `Navigator` 1.0: دفع (`push`) وسحب (`pop`) وإعادة نتائج، والمسارات المسماة وحدودها، ثم ننتقل إلى التوجيه التصريحي (`Declarative Routing`) مع `go_router`: مسارات معلنة بمعاملات، وتنقل بالعنوان لا بالإجراء، وروابط عميقة (`Deep Links`) تفتح الشاشة الصحيحة من خارج التطبيق، وتمرير بيانات آمن النوع، وحراس مسارات (`Route Guards`) تحمي شاشات المصادقة بإعادة توجيه. الهدف أن تختار الأداة بحسب حجم التطبيق وتعقيده، لا أن تفرض مكتبة على تطبيق شاشتين ولا مكدسًا يدويًا على منتج بروابط عميقة.",
    summaryEn:
      "An app is screens and paths between them, and navigation is an architectural decision, not merely pushing pages. We start with the stack model in Navigator 1.0: push, pop and returning results, named routes and their limits, then move to declarative routing with go_router: declared routes with parameters, navigation by location rather than action, deep links opening the right screen from outside the app, type-safe data passing, and route guards protecting authenticated screens by redirect. The goal is choosing the tool by app size and complexity, not forcing a library on a two-screen app nor a manual stack on a product with deep links.",
    duration: "115 دقيقة",
    source: "https://docs.flutter.dev/ui/navigation",
    prerequisitesAr: [
      "دروس الوحدة السابقة، خاصة `BuildContext` وحارس `mounted` بعد الفجوات غير المتزامنة.",
      "المسار الموجّه: تخصص جوال بعد أول دورة برمجة؛ لا خبرة توجيه ويب سابقة مطلوبة وإن نفعت.",
      "تطبيق متعدد الشاشات بسيط تستطيع الدفع والسحب فيه وملاحظة زر الرجوع.",
    ],
    prerequisitesEn: [
      "Previous lessons in this unit, especially BuildContext and the mounted guard after async gaps.",
      "Guided path: mobile specialization after a first programming course; no prior web routing experience required, though it helps.",
      "A simple multi-screen app where you can push and pop and observe the back button.",
    ],
    objectivesAr: [
      "استخدام مكدس `Navigator`: دفع وسحب وإعادة نتائج واستبدال وإزالة حتى مسار.",
      "تمرير البيانات بين الشاشات بمعاملات منشئ آمنة النوع بدل خرائط ديناميكية هشة.",
      "إعلان مسارات `go_router` بمعاملات مسار واستعلام وتنقل بالعنوان (`go` مقابل `push`).",
      "دعم الروابط العميقة وفتح الشاشة الصحيحة من رابط خارجي مع حالة مكدس سليمة.",
      "حماية المسارات بحراس إعادة توجيه (`redirect`) للمصادقة وشاشات الإعداد الأولي.",
    ],
    objectivesEn: [
      "Use the Navigator stack: push, pop, return results, replace, and pop until a route.",
      "Pass data between screens with type-safe constructor parameters instead of fragile dynamic maps.",
      "Declare go_router routes with path and query parameters and navigate by location (go versus push).",
      "Support deep links opening the right screen from an external link with a sound stack state.",
      "Protect routes with redirect guards for authentication and first-run onboarding screens.",
    ],
    explanationAr: [
      "نموذج `Navigator` 1.0 مكدس مسارات (`Routes`): ‏`push` يضع شاشة جديدة فوق الحالية، و`pop` يزيل العليا فيعود ما تحتها، وزر الرجوع في `Android` وإيماءة الرجوع في `iOS` يتعاملان مع المكدس نفسه. كل `push` يعيد `Future` يكتمل بما تمرره الشاشة المدفوعة إلى `pop` عند عودتها — هكذا تفتح شاشة اختيار وتستلم الاختيار. ‏`pushReplacement` يستبدل العليا (شاشة دخول بعد نجاح المصادقة حتى لا يعود إليها الرجوع)، و`popUntil` يسحب حتى مسار بعينه. تمرير البيانات للداخل بمعاملات منشئ الشاشة آمن النوع وموثق ذاتيًا: ‏`LessonScreen(lessonId: id)` لا خريطة ديناميكية تنهار عند خطأ إملائي في مفتاح. هذا النموذج الإجرائي بسيط وكافٍ تمامًا لتطبيقات صغيرة بلا روابط خارجية، ولا عيب فيه ما دام حجمه يناسب المشكلة.",
      "حدود المكدس اليدوي تظهر حين يصبح العنوان نفسه معلومة: رابط عميق من بريد أو إشعار يجب أن يفتح درسًا بعينه، وويب يحتاج عنوان `URL` يعكس الشاشة وقابلًا للمشاركة والرجوع، وشاشات محمية يجب ألا تُفتح بلا مصادقة مهما كان مصدر الطلب. هنا يأتي **التوجيه التصريحي** (`Declarative Routing`): تعلن خريطة مسارات (`/lessons/:id`) ويربط الإطار العنوان الحالي بشجرة الشاشات، فيصبح التنقل تغيير عنوان لا سلسلة إجراءات دفع. ‏`go_router` هو الحزمة الموصى بها رسميًا لهذا في منظومة `Flutter`: مسارات معلنة بمعاملات، ومسارات فرعية متداخلة لقشرات التبويبات (`ShellRoute`)، وإعادة توجيه (`redirect`) للحراس، ومعالجة أخطاء للمسارات المجهولة. الفرق الجوهري بين `context.go` و`context.push`: الأولى تقفز للعنوان معيدة بناء المكدس بحسب الخريطة، والثانية تدفع فوق الحالي محتفظة بالرجوع إليه.",
      "تمرير البيانات له ثلاث قنوات يجب عدم خلطها. معاملات المسار (`/lessons/:id`) للهوية التي يجب أن تعيش في العنوان وقابلة للمشاركة وإعادة البناء بعد إغلاق التطبيق. معاملات الاستعلام (`?tab=quiz`) لخيارات عرض اختيارية. والكائنات الممررة (`extra` في `go_router` أو معاملات منشئ في المكدس اليدوي) لبيانات غنية جاهزة في الذاكرة لا تحتاج عنوانًا — لكنها تضيع عند إعادة بناء المسار من رابط عميق أو تحديث ويب، فلا تعتمد عليها وحدها لشاشة يجب أن تُفتح من الخارج؛ اجعل المعرّف في المسار واجلب البيانات به، واستخدم الكائن الممرر تسريعًا اختياريًا لا مصدر حقيقة وحيدًا. هذه القاعدة وحدها تمنع فئة كاملة من انهيارات «الشاشة فارغة عند فتح الرابط».",
      "حراس المسارات (`Route Guards`) في `go_router` إعادة توجيه تصريحية: دالة `redirect` تفحص حالة المصادقة والعنوان المطلوب، فتعيد غير المسجل إلى `/login` محتفظة بوجهته الأصلية ليعود إليها بعد الدخول، وتمنع المسجل من شاشات الدخول، وتوجه الجديد إلى الإعداد الأولي حتى يكمله. لأن الحارس يعمل على كل تغيير عنوان — دفعًا كان أم رابطًا عميقًا أم رجوعًا — فالحماية شاملة لا تعتمد على تذكّر الفحص في كل زر. لكن الحارس تجربة استخدام لا أمان خادم: البيانات المحمية يحميها الخادم بصلاحياته، والحارس فقط يمنع شاشات عبثية. وأخيرًا اختبر تنقلك كمنتج: رجوع من كل شاشة، ورابط عميق والتطبيق مغلق ومفتوح، وتسجيل خروج من شاشة محمية، وعنوان مجهول يعرض صفحة خطأ محترمة لا انهيارًا.",
    ],
    explanationEn: [
      "The Navigator 1.0 model is a stack of routes: push places a new screen over the current, pop removes the top revealing what is beneath, and Android's back button and iOS's back gesture operate on the same stack. Each push returns a Future completing with what the pushed screen passes to pop on return—how you open a picker screen and receive the choice. pushReplacement replaces the top (a login screen after successful authentication so back does not return to it), and popUntil pops to a specific route. Passing data inward via screen constructor parameters is type-safe and self-documenting: LessonScreen(lessonId: id), not a dynamic map collapsing on a key typo. This imperative model is simple and entirely sufficient for small apps without external links, and there is no shame in it while its size fits the problem.",
      "Manual stack limits appear when the location itself becomes information: a deep link from email or notification must open a specific lesson, web needs a URL reflecting the screen, shareable and back-able, and protected screens must not open unauthenticated whatever the request source. Here comes **declarative routing**: you declare a route map (/lessons/:id) and the framework binds current location to the screen tree, so navigation becomes changing location, not a chain of push actions. go_router is the officially recommended package for this in the Flutter ecosystem: declared routes with parameters, nested sub-routes for tab shells (ShellRoute), redirect for guards, and error handling for unknown routes. The essential difference between context.go and context.push: the first jumps to the location rebuilding the stack per the map, the second pushes over current preserving back to it.",
      "Data passing has three channels not to confuse. Path parameters (/lessons/:id) for identity that must live in the location, shareable and rebuildable after app closure. Query parameters (?tab=quiz) for optional display choices. And passed objects (extra in go_router or constructor parameters in the manual stack) for rich in-memory data needing no location—but they vanish when the route rebuilds from a deep link or web refresh, so never rely on them alone for a screen that must open from outside; put the id in the path and fetch data by it, using the passed object as optional acceleration, not sole source of truth. This rule alone prevents a whole class of 'empty screen when opening the link' crashes.",
      "Route guards in go_router are declarative redirect: a redirect function checks authentication state and requested location, sending the unauthenticated to /login while preserving their original destination to return after sign-in, keeping the authenticated out of login screens, and directing newcomers to onboarding until completed. Because the guard runs on every location change—push, deep link or back—protection is comprehensive, not dependent on remembering a check at every button. But the guard is user experience, not server security: protected data is guarded by the server with its permissions; the guard only prevents nonsensical screens. Finally test your navigation as a product: back from every screen, deep link with app closed and open, sign-out from a protected screen, and an unknown location showing a respectable error page, not a crash.",
    ],
    sections: [
      {
        title: {
          ar: "مكدس `Navigator`: دفع وسحب ونتائج بمعاملات آمنة",
          en: "The Navigator stack: push, pop and results with safe parameters",
        },
        paragraphs: {
          ar: [
            "شاشة قائمة تدفع شاشة تفاصيل بمعرّف الدرس معاملَ منشئ، وشاشة اختيار تعيد قيمة عبر `pop` فيستلمها الدافع بـ`await` مع حارس `mounted`. هذا هو النمط الإجرائي كاملًا في مثال واحد: بيانات للداخل بالمنشئ، ونتيجة للخارج بـ`Future` الدفع، واستبدال بعد الدخول حتى لا يعود الرجوع لشاشة المصادقة. لاحظ أن كل شاشة تعلن حاجتها في منشئها، فيتحقق المترجم من كل نداء تنقل كما يتحقق من أي دالة.",
            "أخطاء المكدس الشائعة: دفع الشاشة نفسها مرارًا بنقرات سريعة متكررة فيتكدس نسخ منها — عطّل الزر أثناء الانتقال أو افحص المسار الحالي؛ واستخدام سياق شاشة غادرت بعد `await` — حارس `mounted`؛ وسحب أكثر مما في المكدس فيخرج من التطبيق — افحص `canPop` عند الحاجة. المكدس بسيط لكنه عقد يجب احترامه.",
          ],
          en: [
            "A list screen pushes a details screen with the lesson id as constructor parameter, and a picker screen returns a value via pop received by the pusher with await plus a mounted guard. That is the imperative pattern complete in one example: data inward by constructor, result outward by the push Future, and replacement after sign-in so back does not return to authentication. Notice each screen declares its need in its constructor, so the compiler checks every navigation call as it checks any function.",
            "Common stack errors: pushing the same screen repeatedly with rapid taps stacking copies—disable the button during transition or check current route; using a departed screen's context after await—the mounted guard; and popping more than the stack holds, exiting the app—check canPop when needed. The stack is simple but a contract to respect.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class LessonDetails extends StatelessWidget {
  const LessonDetails({super.key, required this.lessonId});
  final String lessonId; // type-safe inward data

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Lesson $lessonId')),
      body: Center(
        child: FilledButton(
          // Result outward: pop carries the chosen value.
          onPressed: () => Navigator.of(context).pop('completed'),
          child: const Text('Mark complete and return'),
        ),
      ),
    );
  }
}

class LessonList extends StatelessWidget {
  const LessonList({super.key});

  Future<void> _open(BuildContext context, String id) async {
    final result = await Navigator.of(context).push<String>(
      MaterialPageRoute(
        builder: (context) => LessonDetails(lessonId: id),
      ),
    );
    if (!context.mounted) return; // screen may have left
    if (result == 'completed') {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Lesson completed')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ListView(
        children: [
          ListTile(
            title: const Text('Navigation basics'),
            onTap: () => _open(context, 'nav-1'),
          ),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "بيانات للداخل بمعامل منشئ آمن النوع، ونتيجة للخارج عبر `pop` يستلمها `Future` الدفع، وحارس `mounted` بعد الانتظار.",
            en: "Data inward by type-safe constructor parameter, result outward via pop received by the push Future, and a mounted guard after waiting.",
          },
          expectedOutput: `Tap the lesson, mark complete, return:
the list shows 'Lesson completed'.
Pressing back instead returns null and shows nothing.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المنشئ عقد الشاشة",
            en: "Tip: the constructor is the screen's contract",
          },
          body: {
            ar: "كل ما تحتاجه شاشة يعلن في منشئها بأنواع صريحة، فيتحقق المترجم من كل تنقل إليها. خرائط الوسائط الديناميكية تخفي العقد وتنهار عند أول خطأ إملائي في مفتاح.",
            en: "Everything a screen needs is declared in its constructor with explicit types, so the compiler checks every navigation to it. Dynamic argument maps hide the contract and collapse at the first key typo.",
          },
        },
      },
      {
        title: {
          ar: "التوجيه التصريحي بـ`go_router`: العنوان مصدر الحقيقة",
          en: "Declarative routing with go_router: location as source of truth",
        },
        paragraphs: {
          ar: [
            "في `go_router` تعلن خريطة المسارات مرة واحدة: مسارات بمعاملات (`/lessons/:id`)، ومسارات فرعية، وشاشة خطأ للعناوين المجهولة. التنقل بالعنوان: ‏`context.go('/lessons/nav-1')` يقفز معيدًا بناء المكدس بحسب الخريطة — مناسب للتبويبات والروابط العميقة وتسجيل الدخول — و`context.push` يدفع فوق الحالي محتفظًا بالرجوع — مناسب للتفاصيل فوق القائمة. الخلط بينهما مصدر أخطاء رجوع محيرة: قفزة `go` من تفاصيل إلى قائمة تمحو مكدس الرجوع الذي توقعه المستخدم، ودفع `push` للتبويبات يكدّس نسخًا لا تنتهي.",
            "الروابط العميقة تصل عنوانًا من خارج التطبيق — إشعار، بريد، صفحة ويب — فيطابقها الموجّه بالخريطة ويبني الشاشة الصحيحة بمكدس سليم تحتها. لهذا يجب أن تحمل الشاشة القابلة للفتح خارجيًا هويتها في المسار وتجلب بياناتها بالمعرّف، لا أن تعتمد على كائن ممرر في الذاكرة يضيع عند البدء البارد. واختبر الرابط والتطبيق مغلق تمامًا، فهو المسار الذي يفشل فيه الاعتماد على الذاكرة.",
          ],
          en: [
            "In go_router you declare the route map once: routes with parameters (/lessons/:id), sub-routes, and an error screen for unknown locations. Navigation by location: context.go('/lessons/nav-1') jumps rebuilding the stack per the map—suited to tabs, deep links and sign-in—and context.push pushes over current preserving back—suited to details over a list. Confusing them sources bewildering back errors: a go jump from details to list erases the back stack the user expected, and push for tabs stacks endless copies.",
            "Deep links deliver a location from outside the app—notification, email, web page—and the router matches it against the map building the right screen with a sound stack beneath. Hence a screen openable externally must carry its identity in the path and fetch data by id, not depend on an in-memory passed object lost at cold start. Test the link with the app fully closed; that is the path where memory dependence fails.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

final router = GoRouter(
  initialLocation: '/lessons',
  routes: [
    GoRoute(
      path: '/lessons',
      builder: (context, state) => const LessonListScreen(),
      routes: [
        GoRoute(
          path: ':id', // /lessons/nav-1, deep-linkable
          builder: (context, state) => LessonDetailsScreen(
            lessonId: state.pathParameters['id']!,
          ),
        ),
      ],
    ),
    GoRoute(
      path: '/login',
      builder: (context, state) => const LoginScreen(),
    ),
  ],
  errorBuilder: (context, state) => const Scaffold(
    body: Center(child: Text('Page not found')),
  ),
);

class LessonListScreen extends StatelessWidget {
  const LessonListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ListTile(
        title: const Text('Navigation basics'),
        // push: details over list, back returns here.
        onTap: () => context.push('/lessons/nav-1'),
      ),
    );
  }
}

// Placeholder screens for this routing sketch.
class LessonDetailsScreen extends StatelessWidget {
  const LessonDetailsScreen({super.key, required this.lessonId});
  final String lessonId;

  @override
  Widget build(BuildContext context) =>
      Scaffold(body: Center(child: Text('Lesson $lessonId')));
}

class LoginScreen extends StatelessWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context) =>
      const Scaffold(body: Center(child: Text('Login')));
}`,
          explanation: {
            ar: "خريطة مسارات معلنة بمعامل هوية في المسار وشاشة خطأ للعناوين المجهولة، ودفع للتفاصيل فوق القائمة محتفظًا بالرجوع.",
            en: "A declared route map with identity parameter in the path and an error screen for unknown locations, pushing details over the list preserving back.",
          },
          expectedOutput: `Opening /lessons/nav-1 from a deep link lands on
the lesson with the list beneath it in the stack.
An unknown path shows 'Page not found', not a crash.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `go` ليست `push`",
            en: "Warning: go is not push",
          },
          body: {
            ar: "‏`context.go` يقفز للعنوان معيدًا بناء المكدس، و`context.push` يدفع فوق الحالي. استخدم القفز للتبويبات والدخول والروابط العميقة، والدفع للتفاصيل فوق سياق يعود إليه الرجوع.",
            en: "context.go jumps to the location rebuilding the stack, context.push pushes over current. Use jump for tabs, sign-in and deep links, push for details over a context back returns to.",
          },
        },
      },
      {
        title: {
          ar: "الحراس والبيانات: حماية المسارات وقنوات التمرير الثلاث",
          en: "Guards and data: protecting routes and the three passing channels",
        },
        paragraphs: {
          ar: [
            "حارس `redirect` في `go_router` يفحص كل تغيير عنوان: غير المسجل المتجه لشاشة محمية يُعاد إلى `/login` مع حفظ وجهته في معامل استعلام ليعود إليها بعد الدخول، والمسجل المتجه لشاشة الدخول يُعاد للرئيسية، ومن لم يكمل الإعداد الأولي يُوجَّه إليه حتى ينتهي. لأن الفحص مركزي على العنوان، يشمل الدفع والرابط العميق والرجوع معًا، فلا ثغرة من زر نسي الفحص. وعند تغير حالة المصادقة — تسجيل خروج مثلًا — يجب إشعار الموجّه ليعيد تقييم الحارس (`refreshListenable`)، وإلا بقي المستخدم في شاشة محمية بعد خروجه حتى التنقل التالي.",
            "وقنوات البيانات ثلاث: معامل مسار للهوية القابلة للمشاركة، ومعامل استعلام لخيار عرض، وكائن ممرر لبيانات ذاكرة غنية لا تعيش في العنوان. القاعدة الحاسمة: شاشة تُفتح من رابط خارجي تعتمد على المسار وحده وتجلب بياناتها، والكائن الممرر تسريع اختياري. الجدول يلخص القرارات، والمثال يبني حارس مصادقة كاملًا بحفظ الوجهة.",
          ],
          en: [
            "The redirect guard in go_router checks every location change: the unauthenticated heading to a protected screen is sent to /login preserving their destination in a query parameter to return after sign-in, the authenticated heading to login is sent home, and whoever has not completed onboarding is directed there until done. Because checking is central on location, it covers push, deep link and back together, leaving no hole from a button that forgot to check. When authentication state changes—sign-out, say—the router must be notified to re-evaluate the guard (refreshListenable), or the user stays on a protected screen after signing out until the next navigation.",
            "Data channels are three: path parameter for shareable identity, query parameter for display choice, and passed object for rich memory data not living in the location. The decisive rule: a screen opened from an external link depends on the path alone and fetches its data, the passed object being optional acceleration. The table summarizes decisions, and the example builds a complete authentication guard preserving destination.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

// Minimal auth state the guard reads; in a real app this
// is your session store, notified on sign-in/out.
class AuthState extends ChangeNotifier {
  var signedIn = false;

  void signIn() {
    signedIn = true;
    notifyListeners(); // router re-evaluates the guard
  }

  void signOut() {
    signedIn = false;
    notifyListeners();
  }
}

GoRouter buildRouter(AuthState auth) {
  return GoRouter(
    initialLocation: '/lessons',
    refreshListenable: auth,
    redirect: (context, state) {
      final goingToLogin = state.matchedLocation == '/login';
      if (!auth.signedIn && !goingToLogin) {
        // Preserve destination to return after sign-in.
        final from = Uri.encodeComponent(state.uri.toString());
        return '/login?from=$from';
      }
      if (auth.signedIn && goingToLogin) {
        final from = state.uri.queryParameters['from'];
        return from ?? '/lessons';
      }
      return null; // no redirect: proceed
    },
    routes: [
      GoRoute(
        path: '/lessons',
        builder: (context, state) =>
            const Scaffold(body: Center(child: Text('Lessons'))),
      ),
      GoRoute(
        path: '/login',
        builder: (context, state) =>
            const Scaffold(body: Center(child: Text('Login'))),
      ),
    ],
  );
}`,
          explanation: {
            ar: "حارس مركزي يعيد غير المسجل للدخول حافظًا وجهته، ويعيد المسجل من الدخول لوجهته، ويُشعَر عند تغير المصادقة ليعيد التقييم فورًا.",
            en: "A central guard sends the unauthenticated to login preserving destination, returns the authenticated from login to their destination, and is notified on auth change to re-evaluate immediately.",
          },
          expectedOutput: `Deep link to /lessons while signed out lands on
/login?from=%2Flessons; signing in returns to /lessons.
Signing out on a protected screen redirects at once.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي تنقل وقناة بيانات لأي موقف؟",
            en: "Decision table: which navigation and data channel for which situation?",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "فخ شائع"],
            en: ["Situation", "Tool", "Why", "Common trap"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق صغير بلا روابط خارجية",
                "مكدس `Navigator` بمعاملات منشئ",
                "بساطة وفحص مترجم كامل",
                "مكتبة توجيه ثقيلة بلا حاجة",
              ],
              cellsEn: [
                "Small app without external links",
                "Navigator stack with constructor parameters",
                "Simplicity and full compiler checking",
                "Heavy routing library without need",
              ],
            },
            {
              cellsAr: [
                "روابط عميقة أو ويب أو حراس",
                "`go_router` تصريحي",
                "العنوان مصدر حقيقة وحارس مركزي",
                "مكدس يدوي يتشعب بفحوص منسية",
              ],
              cellsEn: [
                "Deep links, web or guards",
                "Declarative go_router",
                "Location as source of truth, central guard",
                "Manual stack sprawling with forgotten checks",
              ],
            },
            {
              cellsAr: [
                "هوية شاشة قابلة للمشاركة",
                "معامل مسار `/lessons/:id`",
                "يعيش في العنوان ويعيد البناء باردًا",
                "كائن ذاكرة يضيع عند فتح الرابط",
              ],
              cellsEn: [
                "Shareable screen identity",
                "Path parameter /lessons/:id",
                "Lives in location, rebuilds cold",
                "Memory object lost when opening the link",
              ],
            },
            {
              cellsAr: [
                "خيار عرض اختياري",
                "معامل استعلام `?tab=quiz`",
                "اختياري وقابل للمشاركة",
                "حشره في المسار فيتكاثر المسارات",
              ],
              cellsEn: [
                "Optional display choice",
                "Query parameter ?tab=quiz",
                "Optional and shareable",
                "Stuffing it in path, multiplying routes",
              ],
            },
            {
              cellsAr: [
                "تفاصيل فوق قائمة يعود إليها الرجوع",
                "`context.push`",
                "يحتفظ بمكدس الرجوع",
                "‏`go` يمحو الرجوع المتوقع",
              ],
              cellsEn: [
                "Details over a list back returns to",
                "context.push",
                "Preserves the back stack",
                "go erases expected back",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: حارس المسار تجربة لا حماية بيانات",
            en: "Security: a route guard is experience, not data protection",
          },
          body: {
            ar: "الحارس يمنع شاشات عبثية لغير المسجل، لكنه لا يحمي بيانات: مهاجم يطلب واجهة الخادم مباشرة يتجاوز التطبيق كله. الخادم يتحقق من الهوية والصلاحية في كل طلب دائمًا.",
            en: "The guard prevents nonsensical screens for the unauthenticated, but protects no data: an attacker requesting the server API directly bypasses the whole app. The server verifies identity and permission on every request, always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شاشة رابط عميق تعتمد على كائن ذاكرة",
          en: "A deep-link screen depending on a memory object",
        },
        body: {
          ar: "فتح الرابط والتطبيق مغلق لا ذاكرة فيه، فتنهار الشاشة أو تفرغ. الهوية في المسار والبيانات تُجلب بها، والكائن الممرر تسريع اختياري لا مصدر حقيقة وحيد.",
          en: "Opening the link with the app closed has no memory, so the screen crashes or empties. Identity in the path, data fetched by it, passed object optional acceleration not sole truth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نقرات سريعة تكدّس الشاشة نفسها",
          en: "Rapid taps stacking the same screen",
        },
        body: {
          ar: "زر يدفع بلا حماية يكدّس نسخًا عند النقر المزدوج فيحتاج المستخدم رجوعًا متكررًا. عطّل أثناء الانتقال أو افحص المسار الحالي قبل الدفع.",
          en: "An unguarded pushing button stacks copies on double-tap, forcing repeated back presses. Disable during transition or check the current route before pushing.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تسجيل خروج لا يعيد تقييم الحارس",
          en: "Sign-out not re-evaluating the guard",
        },
        body: {
          ar: "بلا إشعار الموجّه بتغير المصادقة يبقى الخارج في شاشة محمية حتى التنقل التالي. اربط حالة المصادقة بـ`refreshListenable` ليعيد الحارس التقييم فورًا.",
          en: "Without notifying the router of auth change, the signed-out user stays on a protected screen until next navigation. Tie auth state to refreshListenable so the guard re-evaluates immediately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شاشة اختيار تعيد نتيجة للمكدس",
          en: "Exercise 1: a picker screen returning a result to the stack",
        },
        prompt: {
          ar: "ابنِ شاشة رئيسية تدفع شاشة اختيار مستوى، فتعيد الاختيار عبر `pop`، وتعرضه الرئيسية مع معالجة الرجوع بلا اختيار وحارس `mounted`.",
          en: "Build a home screen pushing a level-picker screen that returns the choice via pop, displayed by home with handling for back-without-choice and a mounted guard.",
        },
        requirements: {
          ar: [
            "النتيجة نوع صريح لا ديناميكي، والرجوع بلا اختيار لا يغير شيئًا.",
            "حارس `mounted` بعد `await` قبل لمس السياق أو الحالة.",
            "منع تكديس الشاشة بنقرات سريعة متكررة.",
          ],
          en: [
            "Result explicitly typed, not dynamic, and back-without-choice changes nothing.",
            "Mounted guard after await before touching context or state.",
            "Prevent stacking the screen with rapid repeated taps.",
          ],
        },
        hint: {
          ar: "علم منطقي «الفتح جارٍ» يعطّل الزر حتى يكتمل `Future` الدفع.",
          en: "A boolean 'opening in progress' disables the button until the push Future completes.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class LevelPicker extends StatelessWidget {
  const LevelPicker({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Choose your level')),
      body: ListView(
        children: [
          for (final level in ['Beginner', 'Intermediate', 'Advanced'])
            ListTile(
              title: Text(level),
              onTap: () => Navigator.of(context).pop(level),
            ),
        ],
      ),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  var _level = 'Not chosen yet';
  var _opening = false;

  Future<void> _pick() async {
    if (_opening) return; // rapid taps cannot stack copies
    _opening = true;
    final chosen = await Navigator.of(context).push<String>(
      MaterialPageRoute(builder: (context) => const LevelPicker()),
    );
    _opening = false;
    if (!mounted) return;
    if (chosen != null) {
      setState(() => _level = chosen);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Level: $_level'),
            const SizedBox(height: 12),
            FilledButton(
              onPressed: _pick,
              child: const Text('Choose level'),
            ),
          ],
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "نتيجة مكتوبة النوع عبر `pop`، ورجوع بلا اختيار يبقي القيمة، وحارسا `mounted` ومنع التكديس يحميان السباقات.",
            en: "A typed result via pop, back-without-choice keeps the value, and mounted plus anti-stacking guards protect against races.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مسارات محمية بحارس وحفظ وجهة",
          en: "Exercise 2: protected routes with a guard preserving destination",
        },
        prompt: {
          ar: "ابنِ موجّه `go_router` فيه مسارات عامة ومحمية وحارس يعيد غير المسجل للدخول حافظًا وجهته، ويعيده إليها بعد الدخول، مع شاشة خطأ للعناوين المجهولة.",
          en: "Build a go_router router with public and protected routes and a guard sending the unauthenticated to login preserving destination, returning them after sign-in, with an error screen for unknown locations.",
        },
        requirements: {
          ar: [
            "حفظ الوجهة الأصلية في معامل استعلام والعودة إليها بعد الدخول.",
            "إشعار الموجّه عند تغير المصادقة ليعيد الحارس التقييم فورًا.",
            "عنوان مجهول يعرض شاشة خطأ محترمة لا انهيارًا.",
          ],
          en: [
            "Preserve the original destination in a query parameter and return to it after sign-in.",
            "Notify the router on auth change so the guard re-evaluates immediately.",
            "An unknown location shows a respectable error screen, not a crash.",
          ],
        },
        hint: {
          ar: "قارن `state.matchedLocation` بمسار الدخول لتجنب حلقة إعادة توجيه لا نهائية.",
          en: "Compare state.matchedLocation with the login path to avoid an infinite redirect loop.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class Session extends ChangeNotifier {
  var signedIn = false;

  void toggle() {
    signedIn = !signedIn;
    notifyListeners();
  }
}

GoRouter buildAppRouter(Session session) {
  return GoRouter(
    initialLocation: '/home',
    refreshListenable: session,
    redirect: (context, state) {
      final atLogin = state.matchedLocation == '/login';
      if (!session.signedIn && !atLogin) {
        final from = Uri.encodeComponent(state.uri.toString());
        return '/login?from=$from';
      }
      if (session.signedIn && atLogin) {
        return state.uri.queryParameters['from'] ?? '/home';
      }
      return null;
    },
    routes: [
      GoRoute(
        path: '/home',
        builder: (context, state) =>
            const Scaffold(body: Center(child: Text('Home'))),
      ),
      GoRoute(
        path: '/profile',
        builder: (context, state) =>
            const Scaffold(body: Center(child: Text('Profile'))),
      ),
      GoRoute(
        path: '/login',
        builder: (context, state) =>
            const Scaffold(body: Center(child: Text('Login'))),
      ),
    ],
    errorBuilder: (context, state) => const Scaffold(
      body: Center(child: Text('Page not found')),
    ),
  );
}`,
          explanation: {
            ar: "حارس مركزي بحفظ وجهة وإشعار تغير مصادقة وشاشة خطأ؛ حماية شاملة للدفع والرابط العميق والرجوع معًا.",
            en: "A central guard with destination preservation, auth-change notification and error screen; comprehensive protection for push, deep link and back together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المكدس الإجرائي كافٍ للتطبيقات الصغيرة: دفع وسحب ونتائج ومعاملات منشئ آمنة النوع.",
      "الروابط العميقة والويب والحراس تستدعي توجيهًا تصريحيًا بـ`go_router` عنوانه مصدر الحقيقة.",
      "‏`go` قفز يعيد بناء المكدس و`push` دفع يحتفظ بالرجوع؛ الخلط بينهما أخطاء رجوع محيرة.",
      "هوية الشاشة القابلة للمشاركة في المسار، وخيار العرض في الاستعلام، والكائن الممرر تسريع لا حقيقة وحيدة.",
      "الحارس مركزي على كل تغيير عنوان مع إشعار عند تغير المصادقة، وهو تجربة لا أمان خادم.",
    ],
    takeawaysEn: [
      "The imperative stack suffices for small apps: push, pop, results and type-safe constructor parameters.",
      "Deep links, web and guards call for declarative go_router routing with location as source of truth.",
      "go jumps rebuilding the stack and push preserves back; confusing them causes bewildering back errors.",
      "Shareable screen identity in the path, display choice in query, passed object as acceleration not sole truth.",
      "The guard is central on every location change with auth-change notification, and it is experience not server security.",
    ],
    glossary: [
      {
        term: "Route",
        definition: {
          ar: "مسار: شاشة أو وجهة في مكدس التنقل أو خريطة التوجيه المعلنة.",
          en: "Route: a screen or destination in the navigation stack or declared routing map.",
        },
      },
      {
        term: "Declarative Routing",
        definition: {
          ar: "توجيه تصريحي: إعلان خريطة مسارات وربط العنوان الحالي بشجرة الشاشات.",
          en: "Declarative routing: declaring a route map and binding current location to the screen tree.",
        },
      },
      {
        term: "Deep Link",
        definition: {
          ar: "رابط عميق: عنوان خارجي يفتح شاشة محددة داخل التطبيق مباشرة.",
          en: "Deep link: an external location opening a specific screen inside the app directly.",
        },
      },
      {
        term: "Route Guard",
        definition: {
          ar: "حارس مسار: إعادة توجيه مركزية تمنع وجهات لا تناسب حالة المستخدم.",
          en: "Route guard: central redirect preventing destinations unsuited to the user's state.",
        },
      },
      {
        term: "Path Parameter",
        definition: {
          ar: "معامل مسار: جزء متغير من العنوان يحمل هوية مثل معرّف درس.",
          en: "Path parameter: a variable part of the location carrying identity such as a lesson id.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-navigation-routing-demo.dart
// Pure Dart: navigation stack + declarative route matching
// with parameters and an auth guard.

class NavStack {
  final _routes = <String>[];

  void push(String route) {
    _routes.add(route);
    print('push $route -> $_routes');
  }

  String? pop([String? result]) {
    if (_routes.length <= 1) {
      print('pop blocked: cannot pop the root route');
      return null;
    }
    final removed = _routes.removeLast();
    print('pop $removed (result: $result) -> $_routes');
    return result;
  }

  void replace(String route) {
    _routes[_routes.length - 1] = route;
    print('replace with $route -> $_routes');
  }
}

class RouteMatch {
  const RouteMatch(this.pattern, this.params);
  final String pattern;
  final Map<String, String> params;
}

RouteMatch? matchRoute(List<String> patterns, String location) {
  final path = Uri.parse(location).path;
  final segments = path.split('/').where((s) => s.isNotEmpty).toList();
  for (final pattern in patterns) {
    final parts =
        pattern.split('/').where((s) => s.isNotEmpty).toList();
    if (parts.length != segments.length) continue;
    final params = <String, String>{};
    var ok = true;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].startsWith(':')) {
        params[parts[i].substring(1)] = segments[i];
      } else if (parts[i] != segments[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return RouteMatch(pattern, params);
  }
  return null;
}

String? guard(String location, {required bool signedIn}) {
  final atLogin = location.startsWith('/login');
  if (!signedIn && !atLogin) {
    return '/login?from=\${Uri.encodeComponent(location)}';
  }
  if (signedIn && atLogin) return '/lessons';
  return null;
}

void main() {
  final nav = NavStack();
  nav.push('/lessons');
  nav.push('/lessons/nav-1');
  nav.pop('completed');
  nav.replace('/home');
  nav.pop();

  const patterns = ['/lessons', '/lessons/:id', '/login'];
  for (final location in ['/lessons/nav-1', '/lessons', '/nope']) {
    final match = matchRoute(patterns, location);
    print(match == null
        ? '$location -> no match (error screen)'
        : '$location -> \${match.pattern} \${match.params}');
  }

  print('guard signed-out to lesson: '
      '\${guard('/lessons/nav-1', signedIn: false)}');
  print('guard signed-in to login: '
      '\${guard('/login', signedIn: true)}');
  print('guard signed-in to lesson: '
      '\${guard('/lessons/nav-1', signedIn: true)}');
}`,
    quiz: [
      {
        questionAr:
          "شاشة اختيار مستوى يجب أن تعيد اختيارها للشاشة التي فتحتها. ما النمط الصحيح في المكدس اليدوي؟",
        questionEn:
          "A level-picker screen must return its choice to the screen that opened it. What is the correct manual-stack pattern?",
        optionsAr: [
          "متغير عام تكتب فيه الشاشة وتقرأه الأخرى عند عودتها",
          "الدافع ينتظر `Future` الذي يعيده `push`، والمختارة تمرر القيمة إلى `pop`، مع حارس `mounted`",
          "حفظ الاختيار في قاعدة بيانات وقراءته عند كل بناء",
          "إعادة إنشاء الشاشة الرئيسية من الصفر بالاختيار",
        ],
        optionsEn: [
          "A global variable the picker writes and the other reads on return",
          "The pusher awaits the Future push returns, and the picker passes the value to pop, with a mounted guard",
          "Saving the choice in a database and reading it on every build",
          "Recreating the home screen from scratch with the choice",
        ],
        answer: 3,
        explanationAr:
          "‏`push` يعيد `Future` يكتمل بقيمة `pop`؛ هذا عقد النتيجة المدمج في المكدس، آمن النوع وبلا متغيرات عامة أو تخزين جانبي.",
        explanationEn:
          "push returns a Future completing with pop's value; that is the stack's built-in result contract, type-safe with no globals or side storage.",
      },
      {
        questionAr:
          "رابط عميق يفتح شاشة درس، لكنها تعتمد على كائن درس ممرر في الذاكرة فتظهر فارغة عند البدء البارد. ما الإصلاح؟",
        questionEn:
          "A deep link opens a lesson screen, but it depends on an in-memory passed lesson object so it appears empty at cold start. What is the fix?",
        optionsAr: [
          "الهوية في معامل المسار `/lessons/:id` والبيانات تُجلب بالمعرّف؛ الكائن الممرر تسريع اختياري فقط",
          "منع الروابط العميقة حتى يسجل المستخدم دخوله دائمًا",
          "حفظ الكائن في متغير عام عند أول فتح",
          "إعادة تشغيل التطبيق عند وصول رابط عميق",
        ],
        optionsEn: [
          "Identity in the path parameter /lessons/:id and data fetched by id; passed object only optional acceleration",
          "Block deep links until the user always signs in",
          "Save the object in a global variable at first opening",
          "Restart the app when a deep link arrives",
        ],
        answer: 0,
        explanationAr:
          "البدء البارد لا ذاكرة فيه؛ ما يعيش في العنوان وحده يعيد بناء الشاشة. المعرّف في المسار وجلب البيانات به هو القاعدة.",
        explanationEn:
          "Cold start has no memory; only what lives in the location rebuilds the screen. Id in the path and fetching data by it is the rule.",
      },
      {
        questionAr:
          "من شاشة تفاصيل درس، استخدم مطوّر `context.go('/lessons')` للعودة للقائمة فاختفى زر الرجوع المتوقع ومكدسه. ما التفسير؟",
        questionEn:
          "From a lesson details screen, a developer used context.go('/lessons') to return to the list and the expected back button and stack vanished. Explanation?",
        optionsAr: [
          "‏`go_router` لا يدعم الرجوع إطلاقًا",
          "‏`go` يقفز للعنوان معيدًا بناء المكدس بحسب الخريطة؛ العودة فوق سياق تحتاج `pop` أو دفعًا بـ`push` أصلًا",
          "القائمة لا تقبل أن تكون وجهة تنقل",
          "يجب إعادة تشغيل الموجّه بعد كل قفزة",
        ],
        optionsEn: [
          "go_router does not support back at all",
          "go jumps to the location rebuilding the stack per the map; returning over a context needs pop, or push in the first place",
          "A list cannot be a navigation destination",
          "The router must restart after every jump",
        ],
        answer: 3,
        explanationAr:
          "القفز والدفع دلالتان مختلفتان: ‏`go` للتبويبات والروابط والدخول، و`push`/`pop` للتفاصيل فوق سياق يعود إليه الرجوع.",
        explanationEn:
          "Jump and push are different semantics: go for tabs, links and sign-in, push/pop for details over a context back returns to.",
      },
      {
        questionAr:
          "غير مسجل يفتح رابطًا عميقًا لشاشة محمية، وبعد تسجيل دخوله يجب أن يصل لوجهته الأصلية. ما الآلية؟",
        questionEn:
          "An unauthenticated user opens a deep link to a protected screen, and after signing in must reach their original destination. What mechanism?",
        optionsAr: [
          "فحص المصادقة في زر كل شاشة محمية على حدة",
          "حارس `redirect` مركزي يعيده للدخول حافظًا الوجهة في معامل استعلام، ثم يعيده إليها بعد الدخول مع إشعار الموجّه بتغير المصادقة",
          "إخفاء الشاشات المحمية من الواجهة فقط",
          "طلب تسجيل الدخول داخل كل شاشة محمية بنموذج مكرر",
        ],
        optionsEn: [
          "Checking authentication at every protected screen's button separately",
          "A central redirect guard sending them to login preserving destination in a query parameter, then returning them after sign-in, with the router notified of auth change",
          "Only hiding protected screens from the UI",
          "Asking for sign-in inside every protected screen with a repeated form",
        ],
        answer: 2,
        explanationAr:
          "الحارس المركزي يشمل الرابط العميق والدفع والرجوع معًا، وحفظ الوجهة يعيد المستخدم لهدفه، والإشعار يعيد التقييم فور تغير المصادقة.",
        explanationEn:
          "The central guard covers deep link, push and back together, destination preservation returns the user to their goal, and notification re-evaluates immediately on auth change.",
      },
    ],
  },
  {
    slug: "flutter-unit-1-project",
    titleAr:
      "مشروع الوحدة: تطبيق تتبّع عادات متعدد الشاشات يجمع كل ما بنيته بمعايير قبول قابلة للقياس",
    titleEn:
      "Unit project: a multi-screen habit tracker combining everything you built, with measurable acceptance criteria",
    summaryAr:
      "مشروع موجّه يختم الوحدة الأولى: تطبيق تتبّع عادات (`Habit Tracker`) متعدد الشاشات بحالة محلية فقط وبلا أي خادم بعد، يجمع دروس الوحدة كلها في منتج واحد متماسك — نمذجة `Dart` آمنة من `null` وبأصناف مختومة، وودجتات عديمة الحالة ترفع حالتها لمالك واحد، وتخطيط بالقيود لا يفيض، وثيم `Material 3` من بذرة بوضعين فاتح وداكن، وقائمة كسولة ونموذج إضافة متحقق منه، وتنقل بمسارات وحارس إعداد أولي. نبنيه خطوة خطوة بمعايير قبول (`Acceptance Criteria`) قابلة للقياس والتحقق اليدوي، ونختم بقائمة فحص جودة: وصولية، واتجاهان عربي وإنجليزي، وأحجام شاشات وخطوط. ما لا يدخله المشروع عمدًا: شبكة وقاعدة بيانات ومصادقة حقيقية — تلك وحدات قادمة تبني على هذا الأساس.",
    summaryEn:
      "A guided project closing unit one: a multi-screen habit tracker with local state only and no server yet, combining every lesson of the unit into one coherent product—null-safe Dart modeling with sealed classes, stateless widgets lifting state to one owner, constraint-based layout that never overflows, a Material 3 seed theme in light and dark, a lazy list and validated add form, and navigation with routes and a first-run guard. We build it step by step with measurable acceptance criteria verifiable by hand, closing with a quality checklist: accessibility, Arabic and English directions, screen and font sizes. Deliberately excluded: network, database and real authentication—later units building on this foundation.",
    duration: "120 دقيقة",
    source: "https://docs.flutter.dev/cookbook",
    prerequisitesAr: [
      "دروس الوحدة الستة السابقة كلها؛ المشروع يجمعها ولا يشرح أدوات جديدة جوهرية.",
      "المسار الموجّه: تخصص جوال بعد أول دورة برمجة، وهذا أول منتج متكامل تبنيه في الدورة.",
      "مشروع `Flutter` يعمل على محاكي أو جهاز، مع `go_router` مضافًا إلى التبعيات.",
    ],
    prerequisitesEn: [
      "All six previous lessons of the unit; the project combines them and introduces no essential new tools.",
      "Guided path: mobile specialization after a first programming course, and this is the first complete product you build in the course.",
      "A Flutter project running on emulator or device, with go_router added to dependencies.",
    ],
    objectivesAr: [
      "نمذجة مجال العادات بأنواع `Dart` صارمة: كيان ثابت وحالات إكمال وسلاسل أيام محسوبة.",
      "بناء شاشات عديمة الحالة حول مالك حالة واحد يحدّث القائمة والتفاصيل والملخص معًا.",
      "تطبيق الثيم والتخطيط والقائمة الكسولة ونموذج الإضافة المتحقق منه كما في الدروس.",
      "تنظيم التنقل بمسارات معلنة وحارس إعداد أولي وشاشة خطأ للعناوين المجهولة.",
      "التحقق من المنتج بمعايير قبول قابلة للقياس وقائمة فحص وصولية واتجاه وأحجام.",
    ],
    objectivesEn: [
      "Model the habit domain with strict Dart types: immutable entity, completion states and computed streaks.",
      "Build stateless screens around one state owner updating list, details and summary together.",
      "Apply theme, layout, lazy list and validated add form as in the lessons.",
      "Organize navigation with declared routes, a first-run guard and an error screen for unknown locations.",
      "Verify the product with measurable acceptance criteria and an accessibility, direction and sizes checklist.",
    ],
    explanationAr: [
      "المشروع تطبيق تتبّع عادات: شاشة رئيسية بقائمة عادات اليوم ومربعات إكمال وشريط تقدم، وشاشة تفاصيل لكل عادة بسلسلة أيامها (`Streak`) وسجل أسبوعها، وشاشة إضافة بنموذج متحقق منه، وشاشة إعداد أولي تظهر مرة واحدة، وإعدادات للوضع الفاتح والداكن. الحالة محلية في الذاكرة فقط عمدًا: لا شبكة ولا قاعدة بيانات ولا مصادقة، لأن هدف الوحدة إتقان الواجهة وحالتها وتنقلها، وإدخال الخادم الآن يشتت عن الأساس. لكن النمذجة منضبطة كأن البيانات قادمة من خادم غدًا: كيان عادة ثابت الحقول بمعرّف مستقر و`copyWith`، وحالات شاشة بصنف مختوم عند الحاجة، وتحويل عند الحدود. هكذا تصبح وحدة البيانات لاحقًا استبدال مصدر لا إعادة بناء منتج.",
      "معمارية الحالة قرار واحد مركزي: مالك واحد لقائمة العادات وحالات إكمالها يعيش فوق الشاشات، والشاشات عديمة الحالة تعرض وتبالغ بردود نداء. إكمال عادة في القائمة يحدّث شريط التقدم وتفاصيلها وملخصها من مصدر حقيقة واحد، بلا مفاتيح عامة ولا مزامنة يدوية. في هذه الوحدة يكفي `StatefulWidget` أعلى الشجرة مع تمرير قيم وردود، أو `InheritedWidget` بسيط؛ حلول إدارة الحالة الأكبر تأتي في وحدتها حين يبررها الحجم، وفهمك اليدوي الآن هو ما يجعلك تحكم عليها لاحقًا بدل تقليدها. وكل شاشة تعلن حاجتها بمعاملات منشئ أو معامل مسار، فلا بيانات سحرية عالمية.",
      "خطة البناء بترتيب يقلل إعادة العمل: أولًا النمذجة والثيم (بذرة علامة، وضعان، خط ثنائي اللغة)، ثم هيكل التنقل بمساراته وحارس الإعداد الأولي وشاشات فارغة، ثم القائمة الرئيسية كسولة بمفاتيح هوية وشريط تقدم، ثم نموذج الإضافة بتحققه ومتحكماته، ثم التفاصيل بسلسلة الأيام، وأخيرًا الإعدادات وتبديل الوضع. كل خطوة تنتهي بتطبيق يعمل وقابل للعرض، لا بهيكل نصف مكسور ينتظر الخطوة الأخيرة. هذا الترتيب نفسه مهارة مهنية: شرائح عمودية صغيرة كاملة بدل طبقات أفقية لا تكتمل إلا معًا في النهاية.",
      "القبول قابل للقياس لا انطباعيًا: كل معيار جملة يمكن التحقق منها يدويًا بنعم أو لا — إضافة عادة باسم فارغ تظهر رسالة محددة ولا تُحفظ، وإكمال عادتين من خمس يجعل شريط التقدم 40%، وحذف عادة مكتملة لا ينقل إكمالها لجارتها، وتبديل الوضع الداكن يعيد تلوين كل الشاشات دون نص مختفٍ، وفتح رابط تفاصيل عادة مباشرة يعمل والتطبيق مغلق، وتكبير خط النظام إلى 1.3 لا يفيض أي شاشة. وقائمة الفحص الختامية: أهداف لمس 48 على الأقل، وتباين نصوص، ومعنى لا يحمله اللون وحده، واتجاه عربي `RTL` كامل بلا عناصر مقلوبة خطأ، وشاشة صغيرة وكبيرة. منتج يجتاز هذه القائمة أساس صلب للوحدات القادمة؛ ومنتج جميل في لقطة واحدة وينهار عند أول خط كبير أو حذف ليس منتجًا بعد.",
    ],
    explanationEn: [
      "The project is a habit tracker: a home screen with today's habit list, completion checkboxes and progress bar, a details screen per habit with its streak and week history, an add screen with validated form, a first-run onboarding screen shown once, and settings for light and dark mode. State is local in memory only, deliberately: no network, database or authentication, because the unit's goal is mastering UI, its state and navigation, and introducing a server now distracts from the foundation. But modeling is disciplined as if data arrives from a server tomorrow: an immutable habit entity with stable id and copyWith, screen states as sealed class where needed, conversion at boundaries. Thus the later data unit becomes source replacement, not product rebuild.",
      "State architecture is one central decision: a single owner of the habit list and completion states living above the screens, screens stateless displaying and reporting via callbacks. Completing a habit in the list updates progress bar, details and summary from one source of truth, with no global keys or manual synchronization. In this unit a StatefulWidget high in the tree passing values and callbacks suffices, or a simple InheritedWidget; larger state-management solutions come in their unit when size justifies them, and your manual understanding now is what lets you judge them later instead of imitating them. Every screen declares its need via constructor parameters or path parameter, with no magical global data.",
      "Build order reduces rework: first modeling and theme (brand seed, two modes, bilingual font), then navigation skeleton with routes, first-run guard and empty screens, then the lazy home list with identity keys and progress bar, then the add form with validation and controllers, then details with streak, finally settings and mode switching. Each step ends with a working, demonstrable app, not a half-broken skeleton awaiting the last step. This order itself is a professional skill: small complete vertical slices instead of horizontal layers completing only together at the end.",
      "Acceptance is measurable, not impressionistic: each criterion is a sentence verifiable by hand yes or no—adding a habit with empty name shows a specific message and does not save, completing two of five habits makes the progress bar 40%, deleting a completed habit does not transfer its completion to its neighbor, switching dark mode recolors every screen with no vanishing text, opening a habit details link directly works with the app closed, and enlarging system font to 1.3 overflows no screen. The closing checklist: touch targets at least 48, text contrast, meaning never by color alone, full Arabic RTL direction with no wrongly flipped elements, small and large screens. A product passing this list is a solid foundation for coming units; a product pretty in one screenshot collapsing at the first large font or deletion is not a product yet.",
    ],
    sections: [
      {
        title: {
          ar: "النمذجة ومالك الحالة: كيان ثابت ومصدر حقيقة واحد",
          en: "Modeling and the state owner: immutable entity, one source of truth",
        },
        paragraphs: {
          ar: [
            "عادة واحدة كيان ثابت: معرّف مستقر، واسم، وهدف أيام أسبوعي، ومجموعة أيام مكتملة بتواريخها. الإكمال لا يعدّل الكيان بل ينتج نسخة بـ`copyWith`، وسلسلة الأيام (`Streak`) قيمة محسوبة من التواريخ لا مخزنة قابلة للانحراف عن مصدرها. هذا الانضباط من درس `Dart` يجعل كل تحديث قابلًا للتتبع: قائمة جديدة، وكيان جديد للعادة المتغيرة، وبقية العادات كما هي بهوياتها.",
            "مالك الحالة يجلس فوق الشاشات: يحتفظ بالقائمة، ويعرض دوال إضافة وإكمال وحذف، ويعيد البناء بـ`setState` فيحدّث كل شاشة تقرأ منه. الشاشات عديمة الحالة تستقبل قيمًا وردود نداء. لاحظ أن حذف عادة مكتملة لا ينقل إكمالها لجارتها لأن القائمة بمفاتيح هوية والحالة في المالك لا في صفوف القائمة.",
          ],
          en: [
            "One habit is an immutable entity: stable id, name, weekly day goal, and a set of completed dates. Completion does not mutate the entity but produces a copy via copyWith, and the streak is a value computed from dates, not stored able to drift from its source. This discipline from the Dart lesson makes every update traceable: a new list, a new entity for the changed habit, the rest unchanged with their identities.",
            "The state owner sits above the screens: holds the list, exposes add, complete and delete functions, and rebuilds via setState updating every screen reading from it. Screens are stateless receiving values and callbacks. Note deleting a completed habit does not transfer its completion to its neighbor because the list uses identity keys and state lives in the owner, not in list rows.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Domain model: immutable entity, computed streak.
class Habit {
  const Habit({
    required this.id,
    required this.name,
    required this.weeklyGoal,
    this.completedDays = const {},
  });

  final String id;
  final String name;
  final int weeklyGoal;
  final Set<DateTime> completedDays;

  bool doneOn(DateTime day) =>
      completedDays.contains(DateTime(day.year, day.month, day.day));

  Habit toggleDay(DateTime day) {
    final key = DateTime(day.year, day.month, day.day);
    final next = {...completedDays};
    next.contains(key) ? next.remove(key) : next.add(key);
    return Habit(
      id: id,
      name: name,
      weeklyGoal: weeklyGoal,
      completedDays: next,
    );
  }

  /// Consecutive completed days ending today (or yesterday,
  /// so an unfinished today does not break the streak yet).
  int streak(DateTime today) {
    var day = DateTime(today.year, today.month, today.day);
    if (!doneOn(day)) {
      day = day.subtract(const Duration(days: 1));
    }
    var count = 0;
    while (doneOn(day)) {
      count++;
      day = day.subtract(const Duration(days: 1));
    }
    return count;
  }
}`,
          explanation: {
            ar: "كيان ثابت بمعرّف مستقر ونسخ معدّلة عند الإكمال، وسلسلة أيام محسوبة من التواريخ لا مخزنة قابلة للانحراف.",
            en: "An immutable entity with stable id and modified copies on completion, streak computed from dates rather than stored able to drift.",
          },
          expectedOutput: `Toggling today returns a new Habit; the original
is unchanged. Streak counts consecutive days and
survives an unfinished today until the day ends.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احسب ما تستطيع، وخزّن ما يجب فقط",
            en: "Tip: compute what you can, store only what you must",
          },
          body: {
            ar: "سلسلة الأيام ونسبة التقدم قيم مشتقة من التواريخ والإكمالات؛ تخزينها يخلق مصدرين للحقيقة ينحرفان. خزّن الوقائع واحسب العرض منها دائمًا.",
            en: "Streak and progress percentage are values derived from dates and completions; storing them creates two sources of truth that drift. Store facts and always compute display from them.",
          },
        },
      },
      {
        title: {
          ar: "الشاشات والتنقل: قائمة كسولة ونموذج ومسارات بحارس",
          en: "Screens and navigation: lazy list, form, and guarded routes",
        },
        paragraphs: {
          ar: [
            "الشاشة الرئيسية قائمة كسولة بمفاتيح هوية وشريط تقدم محسوب، وزر إضافة يدفع نموذجًا متحققًا منه يعيد العادة الجديدة نتيجةً أو يضيف عبر رد نداء المالك. التفاصيل مسار بمعامل هوية `/habits/:id` يفتح من القائمة ومن رابط عميق على السواء، ويقرأ العادة من المالك بالمعرّف لا من كائن ممرر وحده. وحارس إعادة توجيه يوجه أول تشغيل لشاشة إعداد أولي حتى يكملها المستخدم، ثم لا تظهر مجددًا.",
            "الثيم من بذرة واحدة بوضعين وخط ثنائي اللغة، والإعدادات تبدل الوضع وتحفظ الاختيار في حالة التطبيق. كل شاشة تلوّن بالأدوار الدلالية وتربط نصوصها بأدوار طباعية، فيعمل الوضع الداكن والاتجاه العربي دون شاشات خاصة. المثال يجمع هيكل المسارات والحارس، وشاشاتك تملأ أجساده بما بنيته في الدروس.",
          ],
          en: [
            "The home screen is a lazy list with identity keys and computed progress bar, and an add button pushing a validated form returning the new habit as result or adding via the owner's callback. Details is a route with identity parameter /habits/:id opening from the list and from a deep link alike, reading the habit from the owner by id, not from a passed object alone. A redirect guard directs first run to onboarding until the user completes it, then it never appears again.",
            "The theme comes from one seed in two modes with a bilingual font, and settings switch mode persisting the choice in app state. Every screen colors by semantic roles and ties texts to typographic roles, so dark mode and Arabic direction work with no special screens. The example assembles the route skeleton and guard; your screens fill its bodies with what you built in the lessons.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

// App-level flags the guard reads; notified on change.
class AppFlags extends ChangeNotifier {
  var onboarded = false;

  void completeOnboarding() {
    onboarded = true;
    notifyListeners();
  }
}

GoRouter buildHabitRouter(AppFlags flags) {
  return GoRouter(
    initialLocation: '/',
    refreshListenable: flags,
    redirect: (context, state) {
      final atOnboarding = state.matchedLocation == '/welcome';
      if (!flags.onboarded && !atOnboarding) return '/welcome';
      if (flags.onboarded && atOnboarding) return '/';
      return null;
    },
    routes: [
      GoRoute(
        path: '/',
        builder: (context, state) => const HomeScreen(),
        routes: [
          GoRoute(
            path: 'habits/:id', // deep-linkable details
            builder: (context, state) => HabitDetailsScreen(
              habitId: state.pathParameters['id']!,
            ),
          ),
          GoRoute(
            path: 'add',
            builder: (context, state) => const AddHabitScreen(),
          ),
        ],
      ),
      GoRoute(
        path: '/welcome',
        builder: (context, state) => const WelcomeScreen(),
      ),
      GoRoute(
        path: '/settings',
        builder: (context, state) => const SettingsScreen(),
      ),
    ],
    errorBuilder: (context, state) => const Scaffold(
      body: Center(child: Text('Page not found')),
    ),
  );
}

// Placeholder screens: fill with the unit's lessons.
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});
  @override
  Widget build(BuildContext context) =>
      const Scaffold(body: Center(child: Text('Today habits')));
}

class HabitDetailsScreen extends StatelessWidget {
  const HabitDetailsScreen({super.key, required this.habitId});
  final String habitId;
  @override
  Widget build(BuildContext context) =>
      Scaffold(body: Center(child: Text('Habit $habitId')));
}

class AddHabitScreen extends StatelessWidget {
  const AddHabitScreen({super.key});
  @override
  Widget build(BuildContext context) =>
      const Scaffold(body: Center(child: Text('Add habit form')));
}

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});
  @override
  Widget build(BuildContext context) =>
      const Scaffold(body: Center(child: Text('Welcome')));
}

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});
  @override
  Widget build(BuildContext context) =>
      const Scaffold(body: Center(child: Text('Settings')));
}`,
          explanation: {
            ar: "هيكل مسارات كامل: رئيسية وتفاصيل بهوية في المسار وإضافة وإعداد أولي محروس وإعدادات وشاشة خطأ، جاهز لتملأ شاشاته بدروس الوحدة.",
            en: "A complete route skeleton: home, details with identity in path, add, guarded onboarding, settings and error screen, ready for its screens to be filled with the unit's lessons.",
          },
          expectedOutput: `First launch lands on /welcome; completing it
goes home and never shows welcome again.
Opening /habits/<id> directly shows that habit.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا خادم ولا قاعدة بيانات في هذا المشروع",
            en: "Warning: no server and no database in this project",
          },
          body: {
            ar: "إدخال شبكة أو تخزين دائم الآن يشتت عن هدف الوحدة ويخفي أخطاء الواجهة خلف أخطاء بيانات. حالة محلية منضبطة النمذجة، والبيانات الحقيقية وحدتها القادمة على هذا الأساس.",
            en: "Introducing network or persistent storage now distracts from the unit goal and hides UI errors behind data errors. Disciplined local state; real data gets its coming unit on this foundation.",
          },
        },
      },
      {
        title: {
          ar: "معايير القبول وقائمة الفحص: منتج يُقاس لا يُنطبَع",
          en: "Acceptance criteria and checklist: a product measured, not impressioned",
        },
        paragraphs: {
          ar: [
            "قبل اعتبار المشروع منتهيًا، مرّ على معايير قبول قابلة للقياس واحدًا واحدًا وسجّل نعم أو لا: إضافة عادة باسم فارغ أو هدف خارج النطاق تظهر رسالة محددة ولا تحفظ؛ إكمال عادتين من خمس يجعل التقدم 40% في الرئيسية والملخص معًا؛ حذف عادة مكتملة لا ينقل إكمالها لجارتها؛ تفاصيل عادة تعرض سلسلتها الصحيحة بعد إكمال اليوم وإلغائه؛ رابط تفاصيل مباشر يعمل والتطبيق مغلق؛ إعداد أولي يظهر مرة واحدة فقط؛ وضع داكن يعيد تلوين كل الشاشات بلا نص مختفٍ؛ خط نظام 1.3 وشاشة صغيرة بلا فيض في أي شاشة.",
            "ثم قائمة جودة أخيرة: أهداف لمس 48 بكسل على الأقل، وتباين نصوص لا يقل عن 4.5:1، ومعنى الإكمال بأيقونة ونص لا لون وحده، واتجاه عربي كامل بلا عناصر مقلوبة خطأ، ومتحكمات محررة في `dispose`، ولا ألوان خام خارج الثيم، ولا `!` بلا برهان معلّق. ما يفشل من القائمة إصلاحه جزء من المشروع لا مرحلة لاحقة اختيارية؛ هكذا تُبنى عادة الجودة التي تحملها لكل وحدة قادمة.",
          ],
          en: [
            "Before considering the project done, walk measurable acceptance criteria one by one recording yes or no: adding a habit with empty name or out-of-range goal shows a specific message and does not save; completing two of five habits makes progress 40% on home and summary together; deleting a completed habit does not transfer completion to its neighbor; habit details show the correct streak after completing and uncompleting today; a direct details link works with the app closed; onboarding shows exactly once; dark mode recolors every screen with no vanishing text; system font 1.3 and a small screen overflow no screen.",
            "Then a final quality list: touch targets at least 48px, text contrast at least 4.5:1, completion meaning by icon and text not color alone, full Arabic direction with no wrongly flipped elements, controllers released in dispose, no raw colors outside the theme, and no ! without a commented proof. Whatever fails the list, fixing it is part of the project, not an optional later phase; thus the quality habit you carry to every coming unit is built.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Acceptance checks as executable assertions over the
// domain model (the UI criteria are verified by hand).
void checkAcceptance() {
  final today = DateTime(2026, 12, 26);
  DateTime daysAgo(int n) => today.subtract(Duration(days: n));

  var habit = Habit(
    id: 'read',
    name: 'Read 20 minutes',
    weeklyGoal: 5,
    completedDays: {daysAgo(2), daysAgo(1)},
  );
  assert(habit.streak(today) == 2, 'streak survives unfinished today');

  habit = habit.toggleDay(today);
  assert(habit.streak(today) == 3, 'completing today extends streak');

  habit = habit.toggleDay(today);
  assert(habit.streak(today) == 2, 'uncompleting restores streak');

  final habits = [habit];
  final doneToday = habits.where((h) => h.doneOn(today)).length;
  final progress = habits.isEmpty ? 0.0 : doneToday / habits.length;
  assert(progress == 0.0, 'progress computed from facts');
}`,
          explanation: {
            ar: "معايير المجال القابلة للأتمتة تأكيدات تنفيذية على النموذج، ومعايير الواجهة تحقق يدوي بنعم أو لا؛ لا انطباعات في القبول.",
            en: "Automatable domain criteria are executable assertions over the model, and UI criteria are manual yes-or-no verification; no impressions in acceptance.",
          },
          expectedOutput: `All assertions pass silently.
Any failure names the broken criterion in its message,
pointing at the exact behavior to fix.`,
        },
        table: {
          title: {
            ar: "جدول معايير قبول المشروع القابلة للقياس",
            en: "Measurable project acceptance criteria table",
          },
          headers: {
            ar: ["المعيار", "طريقة التحقق", "النتيجة المطلوبة", "درس الوحدة"],
            en: [
              "Criterion",
              "Verification method",
              "Required result",
              "Unit lesson",
            ],
          },
          rows: [
            {
              cellsAr: [
                "إضافة باسم فارغ",
                "إرسال النموذج فارغًا",
                "رسالة محددة ولا حفظ",
                "النماذج والتحقق",
              ],
              cellsEn: [
                "Add with empty name",
                "Submit the form empty",
                "Specific message, no save",
                "Forms and validation",
              ],
            },
            {
              cellsAr: [
                "تقدم عادتين من خمس",
                "إكمال عادتين وملاحظة الشريط",
                "40% في الرئيسية والملخص",
                "الحالة ومالكها",
              ],
              cellsEn: [
                "Progress of two of five",
                "Complete two habits, observe bar",
                "40% on home and summary",
                "State and its owner",
              ],
            },
            {
              cellsAr: [
                "حذف عادة مكتملة",
                "حذف مكتملة فوق غير مكتملة",
                "لا إكمال ينتقل للجارة",
                "المفاتيح والهوية",
              ],
              cellsEn: [
                "Delete a completed habit",
                "Delete completed above uncompleted",
                "No completion transfers to neighbor",
                "Keys and identity",
              ],
            },
            {
              cellsAr: [
                "رابط تفاصيل مباشر",
                "فتح الرابط والتطبيق مغلق",
                "تفاصيل العادة الصحيحة",
                "التنقل والروابط العميقة",
              ],
              cellsEn: [
                "Direct details link",
                "Open link with app closed",
                "Correct habit details",
                "Navigation and deep links",
              ],
            },
            {
              cellsAr: [
                "وضع داكن وخط كبير",
                "تبديل الوضع وخط 1.3 وشاشة صغيرة",
                "لا نص مختفٍ ولا فيض",
                "الثيمات والتخطيط",
              ],
              cellsEn: [
                "Dark mode and large font",
                "Switch mode, font 1.3, small screen",
                "No vanishing text, no overflow",
                "Theming and layout",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ما بعد هذا المشروع",
            en: "Note: what comes after this project",
          },
          body: {
            ar: "الوحدات القادمة تضيف إدارة حالة أوسع، وتخزينًا دائمًا، وشبكة ومصادقة حقيقية، واختبارات ونشرًا — كلها على هذا الأساس نفسه. احتفظ بالمشروع نظيفًا؛ سيكون مختبرك لكل وحدة.",
            en: "Coming units add broader state management, persistent storage, network and real authentication, testing and release—all on this same foundation. Keep the project clean; it will be your lab for every unit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حالة موزعة على الشاشات تتناقض",
          en: "State distributed across screens contradicting itself",
        },
        body: {
          ar: "قائمة تملك إكمالها وتفاصيل تملك نسختها تعني تقدمًا يكذب وسلسلة تختلف بين شاشتين. مالك واحد فوق الشاشات وشاشات عديمة الحالة تعرض وتبلّغ فقط.",
          en: "A list owning its completion and details owning its copy means lying progress and streaks differing between screens. One owner above screens; stateless screens display and report only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قبول انطباعي بلا معايير مقاسة",
          en: "Impressionistic acceptance without measured criteria",
        },
        body: {
          ar: "«يبدو يعمل» في لقطة واحدة يخفي فيض الخط الكبير وحذفًا ينقل الحالة ورابطًا مكسورًا باردًا. مرّ على جدول المعايير بنعم أو لا قبل إعلان الانتهاء.",
          en: "'Seems to work' in one screenshot hides large-font overflow, state-transferring deletion and a broken cold link. Walk the criteria table yes-or-no before declaring done.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "توسيع النطاق قبل إتقان الأساس",
          en: "Expanding scope before mastering the foundation",
        },
        body: {
          ar: "إضافة شبكة وحسابات وإشعارات قبل اجتياز معايير الوحدة تبني على رمل. أتمم الأساس بجودة، فكل وحدة قادمة تفترضه وتضيف طبقة واحدة في وقتها.",
          en: "Adding network, accounts and notifications before passing unit criteria builds on sand. Complete the foundation with quality; every coming unit assumes it and adds one layer at a time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شاشة رئيسية كاملة بمعاييرها",
          en: "Exercise 1: a complete home screen with its criteria",
        },
        prompt: {
          ar: "ابنِ الشاشة الرئيسية: شريط تقدم محسوب، وقائمة عادات كسولة بمفاتيح هوية ومربعات إكمال، وحالة فراغ محترمة، وزر إضافة يدفع نموذج الإضافة.",
          en: "Build the home screen: computed progress bar, lazy habit list with identity keys and completion checkboxes, respectable empty state, and an add button pushing the add form.",
        },
        requirements: {
          ar: [
            "التقدم محسوب من الإكمالات لا مخزن، ويتحدث مع كل إكمال.",
            "حذف عادة مكتملة لا ينقل إكمالها لجارتها — تحقق يدويًا.",
            "حالة فراغ بأيقونة ونص وزر إضافة واضح.",
          ],
          en: [
            "Progress computed from completions, not stored, updating with each completion.",
            "Deleting a completed habit does not transfer completion to its neighbor—verify manually.",
            "Empty state with icon, text and a clear add button.",
          ],
        },
        hint: {
          ar: "مرّر القائمة وردود الإكمال والحذف من المالك؛ الشاشة نفسها عديمة الحالة تمامًا.",
          en: "Pass the list and completion/deletion callbacks from the owner; the screen itself is fully stateless.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class Habit {
  const Habit({required this.id, required this.name, this.doneToday = false});
  final String id;
  final String name;
  final bool doneToday;
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({
    super.key,
    required this.habits,
    required this.onToggle,
    required this.onDelete,
    required this.onAdd,
  });

  final List<Habit> habits;
  final void Function(String id) onToggle;
  final void Function(String id) onDelete;
  final VoidCallback onAdd;

  @override
  Widget build(BuildContext context) {
    final done = habits.where((h) => h.doneToday).length;
    final progress = habits.isEmpty ? 0.0 : done / habits.length;
    return Scaffold(
      appBar: AppBar(title: const Text('Today')),
      floatingActionButton: FloatingActionButton(
        onPressed: onAdd,
        child: const Icon(Icons.add),
      ),
      body: habits.isEmpty
          ? Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(Icons.spa_outlined, size: 48),
                  const SizedBox(height: 12),
                  const Text('No habits yet. Add your first one.'),
                  const SizedBox(height: 12),
                  FilledButton(
                    onPressed: onAdd,
                    child: const Text('Add habit'),
                  ),
                ],
              ),
            )
          : Column(
              children: [
                LinearProgressIndicator(value: progress),
                Expanded(
                  child: ListView.builder(
                    itemCount: habits.length,
                    itemBuilder: (context, index) {
                      final habit = habits[index];
                      return CheckboxListTile(
                        key: ValueKey(habit.id),
                        title: Text(habit.name),
                        value: habit.doneToday,
                        onChanged: (_) => onToggle(habit.id),
                        secondary: IconButton(
                          icon: const Icon(Icons.delete_outline),
                          onPressed: () => onDelete(habit.id),
                        ),
                      );
                    },
                  ),
                ),
              ],
            ),
    );
  }
}`,
          explanation: {
            ar: "شاشة عديمة الحالة حول مالك واحد: تقدم محسوب، وقائمة كسولة بمفاتيح هوية، وحالة فراغ محترمة، وكل فعل يبلَّغ برد نداء.",
            en: "A stateless screen around one owner: computed progress, lazy list with identity keys, respectable empty state, and every action reported by callback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نموذج إضافة بتحقق كامل المعايير",
          en: "Exercise 2: an add form with full-criteria validation",
        },
        prompt: {
          ar: "ابنِ نموذج إضافة عادة: اسم مطلوب، وهدف أسبوعي بين 1 و7، وتحقق هادئ حتى أول إرسال ثم حي، ومتحكمات محررة، وإعادة العادة الجديدة نتيجةً عند النجاح.",
          en: "Build an add-habit form: required name, weekly goal between 1 and 7, quiet validation until first submit then live, released controllers, and returning the new habit as result on success.",
        },
        requirements: {
          ar: [
            "رسائل محددة لكل حالة: اسم فارغ، وهدف غير رقمي، وهدف خارج النطاق.",
            "لوحة أرقام للهدف وإجراء إرسال من لوحة المفاتيح.",
            "لا حفظ عند أي خطأ، ونتيجة مكتوبة النوع عند النجاح.",
          ],
          en: [
            "Specific messages per case: empty name, non-numeric goal, out-of-range goal.",
            "Numeric keyboard for the goal and submit action from the keyboard.",
            "No save on any error, and a typed result on success.",
          ],
        },
        hint: {
          ar: "أعد كائن العادة عبر `Navigator.pop` أو رد نداء المالك، ولا تكتب في قائمة عالمية من النموذج.",
          en: "Return the habit object via Navigator.pop or the owner's callback; never write into a global list from the form.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class NewHabit {
  const NewHabit({required this.name, required this.weeklyGoal});
  final String name;
  final int weeklyGoal;
}

class AddHabitScreen extends StatefulWidget {
  const AddHabitScreen({super.key});

  @override
  State<AddHabitScreen> createState() => _AddHabitScreenState();
}

class _AddHabitScreenState extends State<AddHabitScreen> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _name;
  late final TextEditingController _goal;
  var _submittedOnce = false;

  @override
  void initState() {
    super.initState();
    _name = TextEditingController();
    _goal = TextEditingController(text: '5');
  }

  @override
  void dispose() {
    _name.dispose();
    _goal.dispose();
    super.dispose();
  }

  void _submit() {
    setState(() => _submittedOnce = true);
    if (!_formKey.currentState!.validate()) return;
    Navigator.of(context).pop(
      NewHabit(
        name: _name.text.trim(),
        weeklyGoal: int.parse(_goal.text.trim()),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Add habit')),
      body: Form(
        key: _formKey,
        autovalidateMode: _submittedOnce
            ? AutovalidateMode.onUserInteraction
            : AutovalidateMode.disabled,
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            TextFormField(
              controller: _name,
              textInputAction: TextInputAction.next,
              decoration: const InputDecoration(
                labelText: 'Habit name',
                hintText: 'Read 20 minutes',
              ),
              validator: (value) =>
                  (value == null || value.trim().isEmpty)
                      ? 'Please name your habit'
                      : null,
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _goal,
              keyboardType: TextInputType.number,
              textInputAction: TextInputAction.done,
              onFieldSubmitted: (_) => _submit(),
              decoration: const InputDecoration(
                labelText: 'Days per week (1-7)',
              ),
              validator: (value) {
                final goal = int.tryParse(value?.trim() ?? '');
                if (goal == null) return 'Goal should be a number';
                if (goal < 1 || goal > 7) {
                  return 'Goal should be between 1 and 7 days';
                }
                return null;
              },
            ),
            const SizedBox(height: 24),
            FilledButton(
              onPressed: _submit,
              child: const Text('Save habit'),
            ),
          ],
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "تحقق موقوت باحترام ورسائل محددة وموارد محررة ونتيجة مكتوبة النوع؛ النموذج يبلّغ ولا يكتب في حالة عالمية.",
            en: "Respectfully timed validation, specific messages, released resources and a typed result; the form reports and never writes global state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منتج الوحدة يجمع الدروس كلها: نمذجة صارمة وحالة بمالك واحد وثيم وتخطيط وقوائم ونماذج وتنقل.",
      "الحالة المحلية المنضبطة النمذجة أساس تصبح معه وحدة البيانات استبدال مصدر لا إعادة بناء.",
      "البناء شرائح عمودية صغيرة كاملة تنتهي كلٌّ منها بتطبيق يعمل قابل للعرض.",
      "القبول معايير قابلة للقياس بنعم أو لا، لا انطباع من لقطة شاشة واحدة.",
      "قائمة الجودة — وصولية واتجاه وأحجام وخطوط — جزء من المشروع لا مرحلة اختيارية لاحقة.",
    ],
    takeawaysEn: [
      "The unit product combines all lessons: strict modeling, one state owner, theme, layout, lists, forms and navigation.",
      "Disciplined local state is a foundation making the data unit source replacement, not rebuild.",
      "Build in small complete vertical slices, each ending with a working demonstrable app.",
      "Acceptance is measurable yes-or-no criteria, not an impression from one screenshot.",
      "The quality list—accessibility, direction, sizes, fonts—is part of the project, not an optional later phase.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول: شروط قابلة للقياس والتحقق بنعم أو لا لاعتبار العمل منتهيًا.",
          en: "Acceptance criteria: measurable yes-or-no conditions for considering work done.",
        },
      },
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة عمودية: جزء صغير كامل من المنتج يعمل من الواجهة إلى الحالة.",
          en: "Vertical slice: a small complete part of the product working from UI to state.",
        },
      },
      {
        term: "Streak",
        definition: {
          ar: "سلسلة أيام: عدد الأيام المتتالية المكتملة حتى اليوم أو أمس.",
          en: "Streak: number of consecutive completed days ending today or yesterday.",
        },
      },
      {
        term: "State Owner",
        definition: {
          ar: "مالك الحالة: الودجت أو الكائن الوحيد المسؤول عن قيمة متغيرة ومصدر حقيقتها.",
          en: "State owner: the single widget or object responsible for a changing value and its source of truth.",
        },
      },
      {
        term: "Onboarding",
        definition: {
          ar: "إعداد أولي: شاشات ترحيب وتوجيه تظهر عند أول تشغيل حتى إكمالها.",
          en: "Onboarding: welcome and guidance screens shown at first run until completed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-unit-1-project-demo.dart
// Pure Dart: the habit tracker domain core with
// acceptance checks mirroring the project criteria.

class Habit {
  const Habit({
    required this.id,
    required this.name,
    required this.weeklyGoal,
    this.completedDays = const {},
  });

  final String id;
  final String name;
  final int weeklyGoal;
  final Set<DateTime> completedDays;

  static DateTime dayKey(DateTime day) =>
      DateTime(day.year, day.month, day.day);

  bool doneOn(DateTime day) => completedDays.contains(dayKey(day));

  Habit toggleDay(DateTime day) {
    final key = dayKey(day);
    final next = {...completedDays};
    next.contains(key) ? next.remove(key) : next.add(key);
    return Habit(
      id: id,
      name: name,
      weeklyGoal: weeklyGoal,
      completedDays: next,
    );
  }

  int streak(DateTime today) {
    var day = dayKey(today);
    if (!doneOn(day)) day = day.subtract(const Duration(days: 1));
    var count = 0;
    while (doneOn(day)) {
      count++;
      day = day.subtract(const Duration(days: 1));
    }
    return count;
  }
}

class HabitStore {
  HabitStore(this._habits);
  List<Habit> _habits;

  List<Habit> get habits => List.unmodifiable(_habits);

  void toggle(String id, DateTime day) {
    _habits = [
      for (final habit in _habits)
        if (habit.id == id) habit.toggleDay(day) else habit,
    ];
  }

  void delete(String id) {
    _habits = _habits.where((h) => h.id != id).toList();
  }

  double progressOn(DateTime day) {
    if (_habits.isEmpty) return 0;
    final done = _habits.where((h) => h.doneOn(day)).length;
    return done / _habits.length;
  }
}

void main() {
  final today = DateTime(2026, 12, 26);
  DateTime daysAgo(int n) => today.subtract(Duration(days: n));

  final store = HabitStore([
    Habit(
      id: 'read',
      name: 'Read 20 minutes',
      weeklyGoal: 5,
      completedDays: {daysAgo(2), daysAgo(1)},
    ),
    const Habit(id: 'walk', name: 'Walk 30 minutes', weeklyGoal: 4),
    const Habit(id: 'code', name: 'Code 1 hour', weeklyGoal: 6),
    const Habit(id: 'water', name: 'Drink water', weeklyGoal: 7),
    const Habit(id: 'sleep', name: 'Sleep by 23:00', weeklyGoal: 5),
  ]);

  print('habits: \${store.habits.length}');
  print('read streak before today: '
      '\${store.habits.first.streak(today)}');

  store.toggle('read', today);
  store.toggle('walk', today);
  print('progress after 2 of 5: '
      '\${(store.progressOn(today) * 100).round()}%');
  print('read streak after completing today: '
      '\${store.habits.first.streak(today)}');

  // Deleting a completed habit must not transfer completion.
  store.delete('read');
  print('after deleting completed read: '
      '\${store.habits.length} habits, progress '
      '\${(store.progressOn(today) * 100).round()}% '
      '(walk still the only completion)');

  final names = store.habits.map((h) => h.name).join(', ');
  print('remaining: $names');
}`,
    quiz: [
      {
        questionAr:
          "شريط التقدم في الرئيسية يقول 40% وملخص التفاصيل يقول قيمة مختلفة بعد إكمال عادة. ما السبب البنيوي الأرجح؟",
        questionEn:
          "The home progress bar says 40% and the details summary says a different value after completing a habit. Most likely structural cause?",
        optionsAr: [
          "شريط التقدم يحتاج إعادة تشغيل التطبيق ليتحدث",
          "الحالة موزعة على الشاشات بنسخ منفصلة بدل مالك واحد ومصدر حقيقة واحد تُحسب منه القيم",
          "الألوان متقاربة فتبدو القيم مختلفة",
          "القائمة كسولة فلا تحدّث الملخص",
        ],
        optionsEn: [
          "The progress bar needs an app restart to update",
          "State is distributed across screens in separate copies instead of one owner and one source of truth values are computed from",
          "Colors are similar so values look different",
          "The list is lazy so it does not update the summary",
        ],
        answer: 3,
        explanationAr:
          "تناقض الشاشات علامة حالة موزعة بلا مالك. مالك واحد فوق الشاشات وقيم محسوبة من وقائعه يجعلان كل عرض متسقًا حتمًا.",
        explanationEn:
          "Contradicting screens signal ownerless distributed state. One owner above screens with values computed from its facts makes every display necessarily consistent.",
      },
      {
        questionAr: "أي ترتيب بناء يقلل إعادة العمل في مشروع الوحدة؟",
        questionEn: "Which build order reduces rework in the unit project?",
        optionsAr: [
          "كل الشاشات جميلة أولًا ثم الحالة والتنقل في النهاية",
          "الشبكة وقاعدة البيانات أولًا ثم الواجهة فوقهما",
          "نمذجة وثيم، ثم هيكل تنقل، ثم شرائح شاشات كاملة صغيرة تنتهي كلٌّ منها بتطبيق يعمل",
          "كتابة كل الشيفرة دفعة واحدة ثم تشغيلها أول مرة",
        ],
        optionsEn: [
          "All screens pretty first, then state and navigation at the end",
          "Network and database first, then UI over them",
          "Modeling and theme, then navigation skeleton, then small complete screen slices each ending with a working app",
          "Writing all code at once then running it the first time",
        ],
        answer: 2,
        explanationAr:
          "الشرائح العمودية الكاملة الصغيرة تكشف أخطاء التكامل مبكرًا وتبقي التطبيق قابلًا للعرض دائمًا، بينما الطبقات الأفقية لا تكتمل إلا معًا في النهاية.",
        explanationEn:
          "Small complete vertical slices reveal integration errors early and keep the app always demonstrable, while horizontal layers complete only together at the end.",
      },
      {
        questionAr:
          "مطوّر يعلن المشروع منتهيًا لأن لقطة الشاشة جميلة، دون فحص خط كبير أو حذف أو رابط بارد. ما الحكم المهني؟",
        questionEn:
          "A developer declares the project done because the screenshot is pretty, without checking large font, deletion or cold link. Professional judgment?",
        optionsAr: [
          "مقبول؛ الجمال دليل الجودة",
          "القبول معايير قابلة للقياس بنعم أو لا؛ ما لم تُفحص فالمشروع غير منتهٍ مهما جمُلت اللقطة",
          "يكفي فحص شاشة واحدة من كل نوع",
          "الفحص مسؤولية المستخدمين بعد النشر",
        ],
        optionsEn: [
          "Acceptable; beauty proves quality",
          "Acceptance is measurable yes-or-no criteria; until checked the project is not done however pretty the screenshot",
          "Checking one screen of each type suffices",
          "Checking is users' responsibility after release",
        ],
        answer: 0,
        explanationAr:
          "لقطة واحدة تخفي فيض الخط الكبير ونقل حالة الحذف وكسر الرابط البارد. جدول المعايير المقاسة هو تعريف الانتهاء لا الانطباع.",
        explanationEn:
          "One screenshot hides large-font overflow, deletion state transfer and cold-link breakage. The measured criteria table is the definition of done, not impression.",
      },
      {
        questionAr:
          "لماذا يُستبعد الخادم وقاعدة البيانات عمدًا من مشروع هذه الوحدة؟",
        questionEn:
          "Why are server and database deliberately excluded from this unit's project?",
        optionsAr: [
          "لأنهما ممنوعان في `Flutter`",
          "لأن التطبيقات الحقيقية لا تحتاجهما أبدًا",
          "لأن الحالة المحلية أسرع دائمًا فيجب الاكتفاء بها",
          "هدف الوحدة إتقان الواجهة وحالتها وتنقلها؛ إدخالهما الآن يشتت ويخفي أخطاء الأساس، ووحدتهما القادمة تبني على نمذجة منضبطة جاهزة لهما",
        ],
        optionsEn: [
          "Because they are forbidden in Flutter",
          "Because real apps never need them",
          "Because local state is always faster so it suffices",
          "The unit goal is mastering UI, its state and navigation; introducing them now distracts and hides foundation errors, and their coming unit builds on disciplined modeling ready for them",
        ],
        answer: 1,
        explanationAr:
          "الاستبعاد قرار تعليمي ومهني: طبقة واحدة في وقتها على أساس متقن، مع نمذجة تجعل إضافة البيانات لاحقًا استبدال مصدر لا إعادة بناء.",
        explanationEn:
          "Exclusion is a pedagogical and professional decision: one layer at a time on a mastered foundation, with modeling making later data addition source replacement, not rebuild.",
      },
    ],
  },
];
