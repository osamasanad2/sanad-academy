import type { CourseLesson } from "@/data/course-types";

export const flutterUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "flutter-animations-custom-painters",
    titleAr:
      "الحركة والرسم المخصص في `Flutter`: من `Implicit Animations` إلى `CustomPainter` دون إسقاط إطارات",
    titleEn:
      "Motion and custom painting in Flutter: from implicit animations to CustomPainter without dropping frames",
    summaryAr:
      "الدرس الأول في وحدة الإنتاج الثالثة من دورة `Flutter`، ويفترض إتمام الوحدتين الأولى والثانية في المسار الموجّه: بناء الواجهات والتخطيط والتنقل، ثم إدارة الحالة والشبكة والتخزين والاختبار. هنا ننتقل من تطبيق يعمل إلى تطبيق يتحرك باحتراف: نفرّق بين الحركة الضمنية (`Implicit Animations`) التي تعلن فيها القيمة الهدف ويتولى الإطار الاستيفاء، والحركة الصريحة (`Explicit Animations`) التي تقودها بـ`AnimationController` و`Tween` و`Curves` وتتحكم في تشغيلها وعكسها وإيقافها. ثم نستخدم `Hero` لانتقالات العنصر المشترك بين الشاشات، ونرسم ما لا توفره الودجت الجاهزة بـ`CustomPainter` و`Canvas`، ونختم بقواعد أداء صارمة: عزل إعادة الرسم، وتجنب العمل الثقيل داخل `build` و`paint`، واحترام تقليل الحركة لدى المستخدم.",
    summaryEn:
      "The first lesson of Flutter's third, production unit, assuming Units 1 and 2 of the guided path are complete: building interfaces, layout, and navigation, then state management, networking, storage, and testing. Here we move from an app that works to an app that moves professionally: we distinguish implicit animations, where you declare the target value and the framework interpolates, from explicit animations driven by AnimationController, Tween, and Curves, which you play, reverse, and stop yourself. We then use Hero for shared-element transitions between screens, draw what ready-made widgets cannot with CustomPainter and Canvas, and close with strict performance rules: isolating repaints, avoiding heavy work inside build and paint, and respecting the user's reduced-motion preference.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/ui/animations",
    prerequisitesAr: [
      "إتمام وحدتي `Flutter` الأولى والثانية في المسار الموجّه؛ هذا الدرس يفتتح وحدة الإنتاج ويفترض ودجت وحالة وتنقلًا بثقة.",
      "فهم دورة حياة `StatefulWidget` و`initState` و`dispose`، لأن متحكمات الحركة موارد تُنشأ وتُحرَّر يدويًا.",
      "معرفة أساسية بفكرة الإطار (`Frame`) ومعدل التحديث، ولو دون قياس أداء بعد؛ درس الأداء لاحقًا يعمّقها.",
    ],
    prerequisitesEn: [
      "Flutter Units 1 and 2 completed in the guided path; this lesson opens the production unit and assumes widgets, state, and navigation with confidence.",
      "Understanding the StatefulWidget lifecycle—initState and dispose—because animation controllers are resources you create and release manually.",
      "A basic notion of frames and refresh rate, even without performance measurement yet; the later performance lesson deepens it.",
    ],
    objectivesAr: [
      "الاختيار بين الحركة الضمنية والصريحة بحسب الحاجة إلى التحكم والتكرار والتزامن، لا بحسب العادة.",
      "بناء حركة صريحة كاملة بـ`AnimationController` و`Tween` و`CurvedAnimation` مع تحرير صحيح في `dispose`.",
      "تنفيذ انتقال `Hero` لعنصر مشترك بين شاشتين وتشخيص أسباب قفزه أو اختفائه.",
      "رسم شكل مخصص بـ`CustomPainter` مع `shouldRepaint` منضبطة وحدود إعادة رسم معزولة.",
      "تطبيق قواعد حركة آمنة للأداء: `AnimatedBuilder` ضيقة النطاق، ولا حساب ثقيل داخل `build` أو `paint`.",
    ],
    objectivesEn: [
      "Choose between implicit and explicit animation by need for control, repetition, and synchronization, not by habit.",
      "Build a complete explicit animation with AnimationController, Tween, and CurvedAnimation, disposed correctly.",
      "Implement a Hero shared-element transition between two screens and diagnose why it jumps or vanishes.",
      "Draw a custom shape with CustomPainter, disciplined shouldRepaint, and isolated repaint boundaries.",
      "Apply performance-safe motion rules: narrowly scoped AnimatedBuilder, and no heavy computation inside build or paint.",
    ],
    explanationAr: [
      "الحركة في واجهة جيدة ليست زينة؛ إنها **لغة تواصل** تخبر المستخدم أين ذهب العنصر الذي لمسه، وما العلاقة بين الشاشتين، وهل استجاب التطبيق لفعله. حين يتوسع بطاقة كتاب لتصبح صفحة تفاصيله يفهم المستخدم فورًا أنه في المكان نفسه بعمق أكبر، بينما القطع الفوري يفرض عليه إعادة بناء خريطة ذهنية. لكن الحركة السيئة أخطر من غيابها: حركة بطيئة تؤخر المهمة، وحركة متقطعة توحي بأن التطبيق رخيص، وحركة مفرطة تصيب بعض المستخدمين بالدوار. لهذا يعامل هذا الدرس الحركة بوصفها قرارًا هندسيًا له كلفة إطارات وميزانية أداء، لا لمسة أخيرة تضاف في نهاية المشروع. القاعدة الذهبية: كل حركة يجب أن تجيب عن سؤال «ما المعلومة التي تنقلها؟» فإن لم تجب، احذفها وستتحسن الواجهة.",
      "يقدم `Flutter` مستويين رئيسيين. **الحركة الضمنية** (`Implicit Animation`) تعلن فيها القيمة النهائية فقط — `AnimatedContainer` بعرض جديد، `AnimatedOpacity` بشفافية جديدة، `AnimatedSwitcher` بطفل جديد — فيستوفي الإطار بين القديم والجديد خلال مدة ومنحنى تختارهما، ويعيد الاستهداف بسلاسة إن تغيرت القيمة أثناء الحركة. هذا هو الخيار الافتراضي الصحيح لمعظم حركات الواجهة لأنه أقل شيفرة وأقل أخطاء دورة حياة. أما **الحركة الصريحة** (`Explicit Animation`) فتمنحك مقبضًا كاملًا: `AnimationController` ينتج قيمة من صفر إلى واحد عبر الزمن بمساعدة `Ticker` متزامن مع تحديث الشاشة، و`Tween` يحوّل هذه النسبة إلى قيمة مجال حقيقي — حجمًا أو لونًا أو إزاحة — و`Curves` تعيد تشكيل إيقاع التقدم فتتسارع الحركة وتباطأ كالأجسام الطبيعية بدل سرعة خطية آلية. تحتاج الصريحة حين تريد تكرارًا أو عكسًا أو إيقافًا عند نقطة، أو تزامن عناصر متعددة على خط زمني واحد، أو ربط الحركة بإيماءة سحب يقودها إصبع المستخدم.",
      "بين المستويين تقع أدوات متخصصة تستحق معرفتها. `Hero` ينقل عنصرًا بصريًا — صورة غلاف غالبًا — من شاشة إلى أخرى أثناء انتقال المسار (`Route`)، فيطير العنصر ويتغير حجمه بسلاسة بدل أن يختفي ويظهر. و`AnimatedBuilder` يعيد بناء جزء صغير فقط من الشجرة مع كل نبضة حركة، بينما يبقى بقية الواجهة ساكنًا، وهو الفرق بين حركة رخيصة وحركة تعيد بناء شاشة كاملة ستين مرة في الثانية. و`TweenAnimationBuilder` يمنحك استيفاء قيمة واحدة دون إدارة متحكم. أما حين لا توجد ودجت جاهزة لما تريد — رسم بياني، مؤشر تقدم دائري مخصص، موجة صوتية، توقيع بالإصبع — فتنزل إلى `CustomPainter`: ترسم مباشرة على `Canvas` بخطوط وأقواس ومسارات (`Path`) ودهانات (`Paint`)، وتقرر بنفسك متى يعاد الرسم عبر `shouldRepaint`. الرسم المخصص قوة كبيرة ومسؤولية مقابلة: كل ما ترسمه يجب أن يصمد أمام أحجام شاشات واتجاهات `RTL` وحالات وصول مختلفة.",
      "أخيرًا، الحركة الآمنة للأداء والإنسان معًا. أدائيًا: لا تحسب ولا تفرز ولا تفك صورًا داخل `build` أو `paint` لأنهما يناديان مع كل إطار؛ حضّر البيانات مسبقًا وارسم فقط. اعزل الأجزاء المتحركة بـ`RepaintBoundary` حتى لا يعاد رسم الشاشة كلها بسبب مؤشر دوّار صغير، وفضّل تحريك `Transform` و`Opacity` لأنهما غالبًا لا يفرضان إعادة تخطيط (`Layout`) مكلفة كما يفعل تغيير الحجم. وإنسانيًا: احترم إعداد تقليل الحركة في النظام (`MediaQuery.disableAnimations`) فاختصر الحركات أو ألغها لمن يطلب ذلك، واجعل المدد قصيرة عادة — بين 150 و400 ميلي ثانية لمعظم انتقالات الواجهة — لأن المستخدم جاء ينجز مهمة لا يشاهد عرضًا. حركة تحترم الإطارات والإنسان معًا هي علامة تطبيق إنتاجي ناضج.",
    ],
    explanationEn: [
      "Motion in a good interface is not decoration; it is a **communication language** telling the user where the element they touched went, how two screens relate, and whether the app responded to their action. When a book card expands into its detail page, the user instantly understands they are in the same place, deeper; a hard cut forces them to rebuild a mental map. But bad motion is worse than none: slow motion delays the task, janky motion makes the app feel cheap, and excessive motion makes some users dizzy. This lesson therefore treats animation as an engineering decision with a frame cost and a performance budget, not a final touch added at project end. The golden rule: every animation must answer 'what information does it convey?' If it cannot, delete it and the interface improves.",
      "Flutter offers two main levels. With **implicit animation** you declare only the final value—an AnimatedContainer with a new width, an AnimatedOpacity with new opacity, an AnimatedSwitcher with a new child—and the framework interpolates between old and new over a duration and curve you choose, retargeting smoothly if the value changes mid-flight. This is the correct default for most interface motion because it is less code with fewer lifecycle bugs. **Explicit animation** gives you a full handle: an AnimationController produces a value from zero to one over time, driven by a Ticker synchronized with display refresh; a Tween maps that fraction to a real domain value—size, color, offset; and Curves reshape the pacing so motion accelerates and decelerates like physical objects instead of moving at mechanical linear speed. You need explicit animation when you want repetition, reversal, or stopping at a point; several elements synchronized on one timeline; or motion bound to a drag gesture driven by the user's finger.",
      "Between the levels sit specialized tools worth knowing. Hero flies a visual element—usually a cover image—from one screen to another during a route transition, resizing smoothly instead of vanishing and reappearing. AnimatedBuilder rebuilds only a small subtree on each animation tick while the rest of the interface stays still, which is the difference between cheap motion and rebuilding a whole screen sixty times a second. TweenAnimationBuilder interpolates a single value without managing a controller. And when no ready widget exists for what you want—a chart, a custom circular progress indicator, an audio waveform, a finger signature—you drop to CustomPainter: drawing directly on a Canvas with lines, arcs, Paths, and Paints, deciding yourself when to repaint via shouldRepaint. Custom painting is great power with matching responsibility: everything you draw must survive different screen sizes, RTL directions, and accessibility states.",
      "Finally, motion safe for both performance and people. For performance: never compute, sort, or decode images inside build or paint, because they run every frame; prepare data beforehand and only draw. Isolate moving parts with RepaintBoundary so a small spinner does not repaint the whole screen, and prefer animating Transform and Opacity, which usually avoid the expensive relayout that resizing forces. For people: respect the system's reduce-motion setting (MediaQuery.disableAnimations) by shortening or removing animations for those who ask, and keep durations short—typically 150 to 400 milliseconds for most interface transitions—because the user came to complete a task, not watch a show. Motion respecting both frames and humans is the mark of a mature production app.",
    ],
    sections: [
      {
        title: {
          ar: "الحركة الضمنية أولًا: أعلن الهدف ودع الإطار يستوفي",
          en: "Implicit animation first: declare the target, let the framework interpolate",
        },
        paragraphs: {
          ar: [
            "ابدأ دائمًا بالسؤال: هل أحتاج التحكم في الحركة نفسها أم فقط في نتيجتها؟ إن كان الجواب النتيجة — بطاقة تتوسع عند اختيارها، زر يتغير لونه، محتوى يتبدل بتلاشٍ — فالودجت الضمنية هي الأداة: `AnimatedContainer` للحجم واللون والحشو والحواف، و`AnimatedOpacity` للشفافية، و`AnimatedPadding` و`AnimatedAlign` للموضع، و`AnimatedSwitcher` لتبديل طفل بآخر مع انتقال. تكتب الحالة الجديدة فقط عبر `setState` أو مدير حالتك، ويتولى الإطار حساب القيم الوسيطة كل إطار. وإذا غيّر المستخدم رأيه في منتصف الحركة أعادت الودجت الاستهداف من الموضع الحالي بسلاسة، وهو سلوك يصعب بناؤه يدويًا دون أخطاء قفز.",
            "ثلاثة قرارات تصنع جودة الحركة الضمنية: **المدة** قصيرة عادة بين 150 و350 ميلي ثانية للاستجابات المباشرة، و**المنحنى** (`Curve`) يطابق الإحساس المطلوب — `Curves.easeOut` لدخول يستقر، و`Curves.easeInOut` لانتقال بين حالتين — و**خاصية واحدة متحركة في كل مرة** غالبًا، لأن تحريك الحجم واللون والموضع معًا يشتت العين. انتبه أيضًا أن `AnimatedContainer` يحرك خصائص التخطيط فيعيد تخطيط أبنائه كل إطار؛ لبطاقة واحدة هذا مقبول، لقائمة طويلة من البطاقات المتحركة معًا قد يكلف إطارات، وهنا يأتي دور تحريك `Transform` بدل الحجم الحقيقي. المثال التالي بطاقة كتاب تتوسع وتتلون عند اختيارها بحركة ضمنية خالصة.",
          ],
          en: [
            "Always start with the question: do I need control over the motion itself, or only its result? If the answer is the result—a card expanding when selected, a button changing color, content cross-fading—implicit widgets are the tool: AnimatedContainer for size, color, padding, and borders; AnimatedOpacity for transparency; AnimatedPadding and AnimatedAlign for position; AnimatedSwitcher for swapping one child for another with a transition. You write only the new state via setState or your state manager, and the framework computes intermediate values every frame. If the user changes their mind mid-animation, the widget retargets smoothly from the current position, behavior that is hard to hand-build without jump bugs.",
            "Three decisions make implicit motion quality: **duration**, usually 150 to 350 milliseconds for direct responses; **curve**, matching the intended feel—Curves.easeOut for an entrance that settles, Curves.easeInOut for a transition between two states; and usually **one animated property at a time**, because animating size, color, and position together scatters the eye. Note also that AnimatedContainer animates layout properties, relaying out its children every frame; for one card that is fine, but for a long list of cards animating together it can cost frames, which is where animating Transform instead of real size earns its place. The example is a book card expanding and recoloring on selection with pure implicit animation.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class BookCard extends StatefulWidget {
  const BookCard({super.key, required this.title, required this.author});

  final String title;
  final String author;

  @override
  State<BookCard> createState() => _BookCardState();
}

class _BookCardState extends State<BookCard> {
  bool _selected = false;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return GestureDetector(
      onTap: () => setState(() => _selected = !_selected),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 280),
        curve: Curves.easeOutCubic,
        height: _selected ? 148 : 96,
        padding: EdgeInsets.all(_selected ? 20 : 14),
        decoration: BoxDecoration(
          color: _selected
              ? scheme.primaryContainer
              : scheme.surfaceContainerHighest,
          borderRadius: BorderRadius.circular(_selected ? 24 : 16),
          border: Border.all(
            color: _selected ? scheme.primary : Colors.transparent,
            width: 2,
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(widget.title,
                style: Theme.of(context).textTheme.titleMedium),
            const SizedBox(height: 4),
            Text(widget.author,
                style: Theme.of(context).textTheme.bodySmall),
            AnimatedSwitcher(
              duration: const Duration(milliseconds: 200),
              child: Text(
                _selected ? 'Tap again to collapse' : 'Tap to expand',
                key: ValueKey(_selected),
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "لا متحكم ولا مستمعون: الحالة تعلن الهدف فقط، و`AnimatedContainer` و`AnimatedSwitcher` يستوفيان الحجم واللون والحشو والنص، ويعيدان الاستهداف بسلاسة عند نقر سريع متكرر.",
            en: "No controller and no listeners: state declares only the target, while AnimatedContainer and AnimatedSwitcher interpolate size, color, padding, and text, retargeting smoothly under rapid repeated taps.",
          },
          expectedOutput: `// Tap: card grows 96 -> 148 over 280ms with easeOutCubic; rapid double-tap retargets with no jump.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مفتاح لكل طفل في `AnimatedSwitcher`",
            en: "Tip: a key for every AnimatedSwitcher child",
          },
          body: {
            ar: "يميز `AnimatedSwitcher` الأطفال بمفاتيحهم ونوعهم؛ طفلان من النوع نفسه بلا مفاتيح مختلفة يعدّان الطفل نفسه فلا يحدث انتقال. أعط كل حالة `ValueKey` يعبر عن هويتها كما في المثال.",
            en: "AnimatedSwitcher distinguishes children by key and type; two children of the same type without different keys count as the same child, so no transition happens. Give each state a ValueKey expressing its identity, as in the example.",
          },
        },
      },
      {
        title: {
          ar: "الحركة الصريحة: `AnimationController` و`Tween` و`Curves` على خط زمني واحد",
          en: "Explicit animation: AnimationController, Tween, and Curves on one timeline",
        },
        paragraphs: {
          ar: [
            "حين تحتاج تكرارًا أو عكسًا أو تزامن عناصر أو ربطًا بإيماءة، ابنِ الحركة صريحة من ثلاث قطع. `AnimationController` هو الساعة: قيمة من صفر إلى واحد تتقدم بمدة تحددها، يقودها `Ticker` يزامنها مع تحديث الشاشة ويتوقف تلقائيًا حين تختفي الودجت عن الشاشة توفيرًا للبطارية. و`CurvedAnimation` يعيد تشكيل تقدم الساعة بمنحنى، و`Tween` يترجم النسبة المنحنية إلى قيمة مجال: إزاحة بالبكسل، أو زاوية، أو لون بين لونين عبر `ColorTween`. ركّبها بسلسلة `tween.animate(curved)` أو `Animation.drive`، ثم استهلك القيمة في `AnimatedBuilder` ضيقة تحيط بالجزء المتحرك فقط، ومرّر الطفل الثابت عبر معامل `child` حتى لا يعاد بناؤه كل نبضة.",
            "دورة الحياة هنا مسؤوليتك الكاملة، وأخطاؤها كلاسيكية: متحكم لا يُحرَّر في `dispose` يسرب `Ticker` ويصرخ الإطار في الاختبارات، و`setState` على كل نبضة عبر مستمع يعيد بناء الشاشة كلها بدل الجزء المتحرك، ومدة صفر أو منحنى غير رتيب ينتج قفزات. القواعد: أنشئ المتحكم في `initState` مع `vsync: this` وخلط `SingleTickerProviderStateMixin` (أو `TickerProviderStateMixin` لمتحكمات متعددة)، وحرّره في `dispose` قبل `super.dispose`، ولا تستدع `forward` أو `repeat` في `build` أبدًا لأن `build` قد ينادى مرات لا تتوقعها. المثال مؤشر نبض لزر تسجيل صوتي: حلقة تتوسع وتتلاشى بتكرار، مع إيقاف نظيف واحترام تقليل الحركة.",
          ],
          en: [
            "When you need repetition, reversal, synchronized elements, or gesture binding, build the animation explicitly from three pieces. The AnimationController is the clock: a value from zero to one advancing over a duration you set, driven by a Ticker synchronized with display refresh that pauses automatically when the widget leaves the screen, saving battery. CurvedAnimation reshapes the clock's progress with a curve, and a Tween translates the curved fraction into a domain value: pixel offset, angle, or a color between two colors via ColorTween. Compose them with tween.animate(curved) or Animation.drive, then consume the value in a narrow AnimatedBuilder wrapping only the moving part, passing the static child through the child parameter so it is not rebuilt every tick.",
            "Lifecycle here is entirely your responsibility, and its bugs are classic: a controller not disposed leaks its Ticker and the framework complains loudly in tests; setState on every tick via a listener rebuilds the whole screen instead of the moving part; a zero duration or non-monotonic curve produces jumps. The rules: create the controller in initState with vsync: this and SingleTickerProviderStateMixin (or TickerProviderStateMixin for several controllers), dispose it in dispose before super.dispose, and never call forward or repeat inside build, because build may run more often than you expect. The example is a pulsing ring for a voice-record button: expanding and fading on repeat, with clean shutdown and reduced-motion respect.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class PulseRing extends StatefulWidget {
  const PulseRing({super.key, required this.child});

  final Widget child;

  @override
  State<PulseRing> createState() => _PulseRingState();
}

class _PulseRingState extends State<PulseRing>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _scale;
  late final Animation<double> _opacity;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1400),
    );
    final curved = CurvedAnimation(
      parent: _controller,
      curve: Curves.easeOut,
    );
    _scale = Tween<double>(begin: 1.0, end: 1.8).animate(curved);
    _opacity = Tween<double>(begin: 0.45, end: 0.0).animate(curved);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final reduceMotion = MediaQuery.disableAnimationsOf(context);
    if (reduceMotion) {
      _controller.stop();
    } else if (!_controller.isAnimating) {
      _controller.repeat();
    }
  }

  @override
  void dispose() {
    _controller.dispose(); // release the Ticker before super
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      child: widget.child,
      builder: (context, child) {
        return Stack(
          alignment: Alignment.center,
          children: [
            Transform.scale(
              scale: _scale.value,
              child: Opacity(
                opacity: _opacity.value,
                child: Container(
                  width: 72,
                  height: 72,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: Theme.of(context).colorScheme.primary,
                  ),
                ),
              ),
            ),
            child!,
          ],
        );
      },
    );
  }
}`,
          explanation: {
            ar: "ساعة واحدة تقود قيمتين متزامنتين عبر منحنى واحد، و`AnimatedBuilder` يعيد بناء الحلقة فقط بينما يمر الطفل الثابت جاهزًا، والمتحكم يُحرَّر في `dispose` ويتوقف عند تقليل الحركة.",
            en: "One clock drives two synchronized values through one curve, AnimatedBuilder rebuilds only the ring while the static child passes through ready-made, and the controller is disposed and halted under reduced motion.",
          },
          expectedOutput: `// Ring expands 1.0x -> 1.8x fading 0.45 -> 0 over 1400ms, repeating; still under reduced motion, no Ticker leak.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة حركة لأي حاجة؟",
            en: "Decision table: which animation tool for which need?",
          },
          headers: {
            ar: ["الحاجة", "الأداة الأنسب", "لماذا", "احذر"],
            en: ["Need", "Best-fit tool", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة تتغير لحالة جديدة مرة واحدة",
                "`AnimatedContainer` وأخواتها",
                "تعلن الهدف فقط وإعادة استهداف تلقائية",
                "تحريك خصائص تخطيط في قوائم طويلة",
              ],
              cellsEn: [
                "A value changing to a new state once",
                "AnimatedContainer and siblings",
                "Declare the target only; automatic retargeting",
                "Animating layout properties in long lists",
              ],
            },
            {
              cellsAr: [
                "تكرار أو عكس أو إيقاف عند نقطة",
                "`AnimationController` صريح",
                "تحكم كامل في التشغيل والاتجاه",
                "نسيان `dispose` وتسرب `Ticker`",
              ],
              cellsEn: [
                "Repetition, reversal, or stopping at a point",
                "Explicit AnimationController",
                "Full control of playback and direction",
                "Forgetting dispose and leaking the Ticker",
              ],
            },
            {
              cellsAr: [
                "عناصر متعددة متزامنة على إيقاع واحد",
                "متحكم واحد و`Tween`ات متعددة",
                "مصدر زمني واحد يمنع الانحراف",
                "متحكم لكل عنصر يتزامن بالصدفة فقط",
              ],
              cellsEn: [
                "Several elements synchronized on one rhythm",
                "One controller, several Tweens",
                "A single time source prevents drift",
                "One controller per element syncing only by luck",
              ],
            },
            {
              cellsAr: [
                "عنصر يطير بين شاشتين",
                "`Hero` بوسم موحد",
                "انتقال عنصر مشترك جاهز من الإطار",
                "وسم مكرر في الشاشة نفسها يكسر الانتقال",
              ],
              cellsEn: [
                "An element flying between screens",
                "Hero with a matching tag",
                "Framework-provided shared-element transition",
                "A duplicated tag on one screen breaks it",
              ],
            },
            {
              cellsAr: [
                "شكل لا توفره ودجت جاهزة",
                "`CustomPainter` على `Canvas`",
                "رسم مباشر بلا حدود ودجت",
                "`shouldRepaint` دائمًا صحيح يهدر الإطارات",
              ],
              cellsEn: [
                "A shape no ready widget provides",
                "CustomPainter on Canvas",
                "Direct drawing without widget limits",
                "shouldRepaint always true wasting frames",
              ],
            },
            {
              cellsAr: [
                "حركة تقودها إيماءة سحب",
                "متحكم تربط قيمته بالإيماءة",
                "الإصبع يقود التقدم والمنحنى عند الإفلات",
                "تشغيل تلقائي يتصارع مع يد المستخدم",
              ],
              cellsEn: [
                "Motion driven by a drag gesture",
                "Controller whose value the gesture sets",
                "The finger drives progress; curve on release",
                "Autoplay fighting the user's hand",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا `setState` على كل نبضة لشاشة كاملة",
            en: "Warning: no setState per tick for a whole screen",
          },
          body: {
            ar: "مستمع يستدعي `setState` في جذر الشاشة يعيد بناء كل شيء ستين مرة في الثانية، فيتحول مؤشر صغير إلى عنق زجاجة. ضيّق `AnimatedBuilder` حول الجزء المتحرك فقط، ومرّر الباقي طفلًا ثابتًا.",
            en: "A listener calling setState at the screen root rebuilds everything sixty times a second, turning a small indicator into a bottleneck. Narrow AnimatedBuilder around the moving part only, and pass the rest as a static child.",
          },
        },
      },
      {
        title: {
          ar: "`Hero` والرسم المخصص: انتقال العنصر المشترك و`CustomPainter` المنضبط",
          en: "Hero and custom painting: shared-element transitions and disciplined CustomPainter",
        },
        paragraphs: {
          ar: [
            "انتقال `Hero` بسيط في ظاهره: ضع الودجت نفسها بصريًا في الشاشتين داخل `Hero` بالوسم (`tag`) نفسه، فيلتقط الإطار موضعها وحجمها في الشاشة المغادرة وهدفها في الواصلة ويحرك نسخة طائرة بينهما أثناء انتقال المسار. أخطاؤه المعروفة كلها من الوسم والهوية: وسم مكرر لعنصرين في الشاشة نفسها يرمي استثناء، ووسم مختلف بين الشاشتين يعني لا انتقال أصلًا، وطفل يتغير شكله جذريًا أثناء الطيران — نص يعاد تدفقه مثلًا — ينتج قفزًا بصريًا يعالج بـ`flightShuttleBuilder` أو بجعل الطفل صورة ثابتة النسبة. اجعل الوسم معرّفًا فريدًا للمورد نفسه مثل معرّف الكتاب، لا فهرس قائمة يتغير بإعادة الترتيب.",
            "أما `CustomPainter` فيعطيك `Canvas` وحجمًا (`Size`) ويريد منك رسمًا في `paint` وقرار إعادة رسم في `shouldRepaint`. الانضباط هنا ثلاثي: أولًا `shouldRepaint` يقارن المدخلات القديمة بالجديدة ويعيد `true` عند تغير فعلي فقط، لأن إرجاع `true` دائمًا يعيد الرسم مع كل إعادة بناء للأب. ثانيًا لا حساب ثقيل ولا تخصيصات كبيرة داخل `paint`؛ حضّر النقاط والمسارات في المنشئ أو احسبها مرة وخزنها. ثالثًا اعزل الرسام المتحرك بـ`RepaintBoundary` واجعله بحجم محدد صريح حتى لا يفرض تخطيطًا على جيرانه. وتذكّر أن ما ترسمه لا يعرفه قارئ الشاشة؛ رافق الرسم المخصص ذا المعنى بـ`Semantics` يصف قيمته نصيًا، وإلا كان معلومة مخفية عن مستخدمين حقيقيين.",
          ],
          en: [
            "A Hero transition looks simple: place the visually same widget on both screens inside a Hero with the same tag, and the framework captures its position and size on the leaving screen and its target on the arriving one, flying a copy between them during the route transition. Its known failures all come from tag and identity: a duplicated tag for two elements on one screen throws, different tags across screens mean no transition at all, and a child whose shape changes radically mid-flight—reflowing text, say—produces a visual jump, fixed with flightShuttleBuilder or by making the child a fixed-aspect image. Make the tag the resource's own unique identifier, such as the book id, not a list index that changes on reorder.",
            "CustomPainter hands you a Canvas and a Size and wants drawing in paint and a repaint decision in shouldRepaint. Discipline here is threefold: first, shouldRepaint compares old and new inputs and returns true only on real change, because always returning true repaints on every parent rebuild. Second, no heavy computation or large allocations inside paint; prepare points and paths in the constructor or compute once and cache. Third, isolate an animated painter with RepaintBoundary and give it an explicit fixed size so it imposes no layout on neighbors. And remember screen readers cannot see what you draw; accompany meaningful custom painting with Semantics describing its value in text, or it is information hidden from real users.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'dart:math' as math;
import 'package:flutter/material.dart';

class BookCover extends StatelessWidget {
  const BookCover({super.key, required this.bookId, required this.color});

  final String bookId;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Hero(
      tag: 'book-cover-\$bookId', // unique per resource, not per index
      child: Material(
        color: color,
        borderRadius: BorderRadius.circular(12),
        child: const SizedBox(width: 64, height: 88),
      ),
    );
  }
}

class ProgressRingPainter extends CustomPainter {
  const ProgressRingPainter({
    required this.fraction,
    required this.trackColor,
    required this.progressColor,
  });

  final double fraction; // 0.0 .. 1.0
  final Color trackColor;
  final Color progressColor;

  @override
  void paint(Canvas canvas, Size size) {
    final stroke = size.shortestSide * 0.10;
    final rect = Offset.zero & size;
    final inset = rect.deflate(stroke / 2);
    final track = Paint()
      ..color = trackColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = stroke;
    final progress = Paint()
      ..color = progressColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = stroke
      ..strokeCap = StrokeCap.round;
    canvas.drawArc(inset, 0, math.pi * 2, false, track);
    canvas.drawArc(
      inset,
      -math.pi / 2,
      math.pi * 2 * fraction.clamp(0.0, 1.0),
      false,
      progress,
    );
  }

  @override
  bool shouldRepaint(ProgressRingPainter oldDelegate) {
    return oldDelegate.fraction != fraction ||
        oldDelegate.trackColor != trackColor ||
        oldDelegate.progressColor != progressColor;
  }
}

class ProgressRing extends StatelessWidget {
  const ProgressRing({super.key, required this.fraction});

  final double fraction;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final percent = (fraction * 100).round();
    return Semantics(
      label: 'Reading progress \$percent percent',
      child: RepaintBoundary(
        child: CustomPaint(
          size: const Size.square(72),
          painter: ProgressRingPainter(
            fraction: fraction,
            trackColor: scheme.surfaceContainerHighest,
            progressColor: scheme.primary,
          ),
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "وسم `Hero` معرّف مورد فريد، ورسام يقارن مدخلاته في `shouldRepaint` ويرسم فقط بلا حساب ثقيل، معزول بحد إعادة رسم وموصوف لقارئ الشاشة بـ`Semantics`.",
            en: "The Hero tag is a unique resource id, and the painter compares inputs in shouldRepaint and only draws with no heavy computation, isolated by a repaint boundary and described to screen readers via Semantics.",
          },
          expectedOutput: `// Cover flies list -> detail; ring at 0.65 draws a 234-degree arc; same fraction does not repaint.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الرسم المخصص لا يعفيك من الاتجاه والوصول",
            en: "Note: custom painting does not exempt you from direction and access",
          },
          body: {
            ar: "قوس يتقدم باتجاه عقارب الساعة في واجهة إنجليزية قد يحتاج عكسًا في واجهة عربية `RTL` بحسب المعنى، ونص مرسوم على `Canvas` لا يقرأه قارئ شاشة ولا يتكبر مع خط النظام. فكّر في الاتجاه والوصول عند تصميم الرسام لا بعد شكوى مستخدم.",
            en: "An arc advancing clockwise in an English interface may need mirroring in an Arabic RTL one depending on meaning, and text drawn on Canvas is invisible to screen readers and does not scale with system font size. Consider direction and access while designing the painter, not after a user complaint.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متحكم بلا `dispose` يسرب ويكسر الاختبارات",
          en: "A controller without dispose leaks and breaks tests",
        },
        body: {
          ar: "كل `AnimationController` يملك `Ticker` يجب تحريره في `dispose`. نسيانه يبقي الحركة حية بعد زوال الودجت، ويظهر في اختبارات الودجت خطأ «ما زال مؤقت نشطًا» محيرًا. اجعل الإنشاء والتحرير زوجًا لا ينفصل في مراجعة الشيفرة.",
          en: "Every AnimationController owns a Ticker that must be released in dispose. Forgetting keeps the animation alive after the widget is gone and surfaces in widget tests as a confusing 'timer still active' error. Make creation and disposal an inseparable pair in code review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "`shouldRepaint` يعيد `true` دائمًا",
          en: "shouldRepaint always returning true",
        },
        body: {
          ar: "قالب جاهز يعيد `true` يحوّل رسامك إلى إعادة رسم مع كل إعادة بناء للأب، ولو لم يتغير شيء. قارن كل مدخل بالقديم صراحة؛ وإن كان الرسام متحركًا بمتحكم فمرّر الحركة إلى `CustomPaint` عبر `repaint` بدل إعادة بناء الودجت.",
          en: "A boilerplate returning true turns your painter into a repaint on every parent rebuild, even when nothing changed. Compare every input against the old delegate explicitly; if the painter is controller-driven, pass the animation to CustomPaint via repaint instead of rebuilding the widget.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حركة طويلة جميلة تؤخر المهمة",
          en: "Beautiful long motion that delays the task",
        },
        body: {
          ar: "انتقال من ثانية كاملة يبدو فاخرًا في عرض تجريبي ويصبح عائقًا في الاستخدام اليومي المتكرر. اجعل حركات الاستجابة المباشرة بين 150 و400 ميلي ثانية، واحتفظ بالأطول للحظات نادرة ذات معنى، واحترم دائمًا إعداد تقليل الحركة.",
          en: "A full-second transition looks luxurious in a demo and becomes an obstacle in repeated daily use. Keep direct-response motion between 150 and 400 milliseconds, reserve longer durations for rare meaningful moments, and always respect the reduce-motion setting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حوّل حركة صريحة مفرطة إلى ضمنية بسيطة",
          en: "Convert an over-engineered explicit animation into a simple implicit one",
        },
        prompt: {
          ar: "زميل بنى متحكمًا ومستمعًا و`setState` لتغيير لون زر وحجمه عند الضغط فقط، بلا تكرار ولا عكس ولا تزامن. أعد كتابة السلوك بحركة ضمنية، واشرح ما حذفته ولماذا صار السلوك أمتن عند الضغط السريع المتكرر.",
          en: "A teammate built a controller, a listener, and setState merely to change a button's color and size on press, with no repetition, reversal, or synchronization. Rewrite the behavior with implicit animation, and explain what you deleted and why behavior got more robust under rapid repeated presses.",
        },
        requirements: {
          ar: [
            "لا `AnimationController` ولا مستمعون في الحل النهائي.",
            "اللون والحجم يستوفيان بمدة ومنحنى معلنين صراحة.",
            "الضغط السريع المتكرر يعيد الاستهداف بلا قفز ولا تسرب.",
            "شرح مكتوب لمعيار اختيار الضمنية هنا ومتى تنقلب للصريحة.",
          ],
          en: [
            "No AnimationController and no listeners in the final solution.",
            "Color and size interpolate with an explicitly declared duration and curve.",
            "Rapid repeated presses retarget with no jump and no leak.",
            "A written criterion for choosing implicit here and when to switch to explicit.",
          ],
        },
        hint: {
          ar: "اسأل: هل أحتاج مقبضًا على الزمن نفسه؟ إن كان التغيير حالة إلى حالة فقط، فودجت `Animated*` واحدة تحمل العبء كله.",
          en: "Ask: do I need a handle on time itself? If the change is state-to-state only, one Animated* widget carries the whole burden.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class PressableChip extends StatefulWidget {
  const PressableChip({super.key, required this.label});

  final String label;

  @override
  State<PressableChip> createState() => _PressableChipState();
}

class _PressableChipState extends State<PressableChip> {
  bool _active = false;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return GestureDetector(
      onTap: () => setState(() => _active = !_active),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 220),
        curve: Curves.easeOut,
        padding: EdgeInsets.symmetric(
          horizontal: _active ? 24 : 16,
          vertical: 10,
        ),
        decoration: BoxDecoration(
          color: _active ? scheme.primary : scheme.surfaceContainerHighest,
          borderRadius: BorderRadius.circular(999),
        ),
        child: AnimatedDefaultTextStyle(
          duration: const Duration(milliseconds: 220),
          style: TextStyle(
            color: _active ? scheme.onPrimary : scheme.onSurface,
            fontWeight: FontWeight.w600,
          ),
          child: Text(widget.label),
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "حالة إلى حالة بلا تحكم زمني هي مجال الضمنية الطبيعي: شيفرة أقل، لا دورة حياة يدوية، وإعادة استهداف سلسة مجانًا. تنقلب للصريحة عند حاجة تكرار أو عكس أو تزامن أو إيماءة.",
            en: "State-to-state without time control is implicit animation's natural territory: less code, no manual lifecycle, smooth retargeting for free. Switch to explicit when repetition, reversal, synchronization, or gestures enter.",
          },
        },
      },
      {
        title: {
          ar: "رسام موجة صوتية منضبط الإعادة والوصول",
          en: "A disciplined, accessible audio-waveform painter",
        },
        prompt: {
          ar: "ابنِ `CustomPainter` يرسم موجة صوتية من قائمة ارتفاعات أعمدة معيّرة بين صفر وواحد، يلوّن الجزء المسموع بلون مختلف بحسب كسر تقدم، مع `shouldRepaint` مقارنة دقيقة ووصف `Semantics` لنسبة التقدم.",
          en: "Build a CustomPainter drawing an audio waveform from normalized bar heights between zero and one, coloring the played portion differently by a progress fraction, with exact shouldRepaint comparison and a Semantics description of progress.",
        },
        requirements: {
          ar: [
            "الأعمدة ترسم من المنتصف عموديًا وبعرض محسوب من الحجم وعدد الأعمدة.",
            "لون الجزء المسموع يختلف عن الباقي بحسب كسر التقدم.",
            "`shouldRepaint` يقارن القائمة والكسر واللونين صراحة.",
            "لا حساب ثقيل داخل `paint`، ووصف وصول نصي للنسبة.",
          ],
          en: [
            "Bars draw vertically centered, width derived from size and bar count.",
            "Played portion colored differently from the remainder by progress fraction.",
            "shouldRepaint explicitly compares list, fraction, and both colors.",
            "No heavy computation inside paint, and a textual accessibility description of the percentage.",
          ],
        },
        hint: {
          ar: "قارن القوائم بعناصرها لا بهويتها فقط، لأن قائمة جديدة بالقيم نفسها لا تستحق إعادة رسم؛ استخدم مقارنة عنصر بعنصر بسيطة.",
          en: "Compare lists by elements, not identity only, because a new list with the same values does not deserve a repaint; use a simple element-wise comparison.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class WaveformPainter extends CustomPainter {
  const WaveformPainter({
    required this.bars,
    required this.progress,
    required this.playedColor,
    required this.remainingColor,
  });

  final List<double> bars; // normalized 0.0 .. 1.0
  final double progress; // 0.0 .. 1.0
  final Color playedColor;
  final Color remainingColor;

  @override
  void paint(Canvas canvas, Size size) {
    if (bars.isEmpty) return;
    final slot = size.width / bars.length;
    final barWidth = slot * 0.6;
    final playedPaint = Paint()..color = playedColor;
    final remainingPaint = Paint()..color = remainingColor;
    final playedCount = (bars.length * progress).floor();
    for (var i = 0; i < bars.length; i++) {
      final height = (bars[i].clamp(0.05, 1.0)) * size.height;
      final left = i * slot + (slot - barWidth) / 2;
      final top = (size.height - height) / 2;
      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(left, top, barWidth, height),
          Radius.circular(barWidth / 2),
        ),
        i < playedCount ? playedPaint : remainingPaint,
      );
    }
  }

  @override
  bool shouldRepaint(WaveformPainter oldDelegate) {
    if (oldDelegate.progress != progress ||
        oldDelegate.playedColor != playedColor ||
        oldDelegate.remainingColor != remainingColor ||
        oldDelegate.bars.length != bars.length) {
      return true;
    }
    for (var i = 0; i < bars.length; i++) {
      if (oldDelegate.bars[i] != bars[i]) return true;
    }
    return false;
  }
}

class Waveform extends StatelessWidget {
  const Waveform({super.key, required this.bars, required this.progress});

  final List<double> bars;
  final double progress;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Semantics(
      label: 'Audio progress \${(progress * 100).round()} percent',
      child: RepaintBoundary(
        child: CustomPaint(
          size: const Size(double.infinity, 56),
          painter: WaveformPainter(
            bars: bars,
            progress: progress,
            playedColor: scheme.primary,
            remainingColor: scheme.surfaceContainerHighest,
          ),
        ),
      ),
    );
  }
}`,
          explanation: {
            ar: "رسم خفيف بحساب مواضع فقط، ومقارنة إعادة رسم دقيقة عنصرًا بعنصر، وعزل بحد رسم ووصف وصول؛ الارتفاعات المعيّرة تحضّر خارج `paint` مرة واحدة.",
            en: "Light drawing with position math only, exact element-wise repaint comparison, boundary isolation, and an access description; normalized heights are prepared once outside paint.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحركة لغة تواصل لها كلفة إطارات: كل حركة تجيب عما تنقله من معلومة أو تُحذف.",
      "ابدأ بالضمنية — أعلن الهدف ودع الإطار يستوفي ويعيد الاستهداف — ولا تصعد للصريحة إلا لتكرار أو عكس أو تزامن أو إيماءة.",
      "المتحكم الصريح ساعة تملكها: أنشئه في `initState` وحرّره في `dispose` وضيّق `AnimatedBuilder` حول المتحرك فقط.",
      "`Hero` بوسم معرّف مورد فريد، و`CustomPainter` بمقارنة `shouldRepaint` دقيقة وعزل رسم ووصف وصول.",
      "احترم تقليل الحركة واجعل المدد قصيرة؛ حركة تحترم الإطارات والإنسان علامة إنتاج ناضج.",
    ],
    takeawaysEn: [
      "Motion is a communication language with a frame cost: every animation answers what information it conveys, or gets deleted.",
      "Start implicit—declare the target and let the framework interpolate and retarget—and go explicit only for repetition, reversal, synchronization, or gestures.",
      "An explicit controller is a clock you own: create it in initState, dispose it in dispose, and narrow AnimatedBuilder around the moving part only.",
      "Hero with a unique resource-id tag, and CustomPainter with exact shouldRepaint comparison, repaint isolation, and an access description.",
      "Respect reduced motion and keep durations short; motion respecting frames and humans marks mature production work.",
    ],
    glossary: [
      {
        term: "Implicit Animation",
        definition: {
          ar: "حركة تعلن فيها القيمة الهدف فقط فيستوفي الإطار بين القديم والجديد ويعيد الاستهداف عند التغير.",
          en: "Animation where you declare only the target value and the framework interpolates and retargets on change.",
        },
      },
      {
        term: "AnimationController",
        definition: {
          ar: "ساعة حركة تنتج قيمة من صفر إلى واحد عبر مدة، يقودها `Ticker` متزامن مع تحديث الشاشة.",
          en: "An animation clock producing a zero-to-one value over a duration, driven by a Ticker synced to display refresh.",
        },
      },
      {
        term: "Tween",
        definition: {
          ar: "محول يترجم نسبة التقدم إلى قيمة مجال حقيقية كحجم أو لون أو إزاحة بين بداية ونهاية.",
          en: "A converter mapping progress fraction to a real domain value such as size, color, or offset between begin and end.",
        },
      },
      {
        term: "Hero",
        definition: {
          ar: "انتقال عنصر مشترك يطير فيه عنصر بصري بين شاشتين أثناء انتقال المسار بوسم موحد.",
          en: "A shared-element transition flying a visual element between two screens during a route change via a matching tag.",
        },
      },
      {
        term: "CustomPainter",
        definition: {
          ar: "رسام مخصص يرسم مباشرة على `Canvas` ويقرر إعادة رسمه بمقارنة مدخلاته في `shouldRepaint`.",
          en: "A custom painter drawing directly on Canvas and deciding repaints by comparing inputs in shouldRepaint.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-animations-custom-painters-demo.dart
// Pure Dart simulation: easing-curve sampling and interpolation,
// Run: dart run flutter-animations-custom-painters-demo.dart

double linear(double t) => t;

double easeOutCubic(double t) {
  final u = 1 - t;
  return 1 - u * u * u;
}

double easeInOut(double t) =>
    t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) * (-2 * t + 2)) / 2;

double lerp(double begin, double end, double fraction) =>
    begin + (end - begin) * fraction;

void sample(String name, double Function(double) curve) {
  print('curve: \$name (card height 96 -> 148)');
  for (var step = 0; step <= 4; step++) {
    final t = step / 4;
    final eased = curve(t);
    final height = lerp(96, 148, eased);
    print('  t=\${t.toStringAsFixed(2)} '
        'eased=\${eased.toStringAsFixed(3)} '
        'height=\${height.toStringAsFixed(1)}');
  }
}

void main() {
  sample('linear', linear);
  sample('easeOutCubic', easeOutCubic);
  sample('easeInOut', easeInOut);

  final current = lerp(96, 148, easeOutCubic(0.5));
  print('mid-flight height at t=0.50: \${current.toStringAsFixed(1)}');
  print('retarget to 96 from current, no jump: '
      '\${lerp(current, 96, 0).toStringAsFixed(1)} -> '
      '\${lerp(current, 96, 1).toStringAsFixed(1)}');

  const durationMs = 280;
  const frameMs = 1000 / 60;
  print('frames in \${durationMs}ms at 60fps: '
      '\${(durationMs / frameMs).round()}');
}`,
    quiz: [
      {
        questionAr:
          "بطاقة تتوسع عند النقر فقط، بلا تكرار ولا تزامن، وبناها زميل بمتحكم ومستمع `setState` على الشاشة كلها فصارت الحركة متقطعة. ما الإصلاح الأقوى تبريرًا؟",
        questionEn:
          "A card only expands on tap, with no repetition or synchronization, and a teammate built it with a controller plus a setState listener on the whole screen, making motion janky. What is the best-justified fix?",
        optionsAr: [
          "استبدالها بـ`AnimatedContainer` تعلن الحجم الهدف، فيستوفي الإطار ويعيد الاستهداف دون إعادة بناء الشاشة",
          "إطالة مدة المتحكم حتى يختفي التقطيع",
          "إضافة متحكم ثانٍ يوازن الأول",
          "نقل المستمع إلى `build` حتى ينادى أكثر",
        ],
        optionsEn: [
          "Replace it with an AnimatedContainer declaring the target size, letting the framework interpolate and retarget without rebuilding the screen",
          "Lengthen the controller duration until jank disappears",
          "Add a second controller to balance the first",
          "Move the listener into build so it runs more often",
        ],
        answer: 0,
        explanationAr:
          "حالة إلى حالة بلا تحكم زمني مجال الضمنية، وإعادة بناء الشاشة كل نبضة هي سبب التقطيع. إطالة المدة تخفي العرض ولا تعالج السبب.",
        explanationEn:
          "State-to-state without time control is implicit territory, and rebuilding the screen every tick causes the jank. Lengthening duration hides the symptom, not the cause.",
      },
      {
        questionAr:
          "مؤشر نبض يجب أن يتكرر ويتوقف عند تقليل الحركة، وبعد إزالة ودجته ظهر في الاختبار خطأ مؤقت ما زال نشطًا. ما التشخيص والإصلاح؟",
        questionEn:
          "A pulse indicator must repeat and stop under reduced motion, and after its widget is removed a test reports a still-active timer. What is the diagnosis and fix?",
        optionsAr: [
          "المنحنى غير رتيب؛ غيّره إلى خطي",
          "المتحكم لم يُحرَّر في `dispose` فبقي `Ticker` حيًا؛ حرّره قبل `super.dispose` وأوقف التكرار عند `disableAnimations`",
          "المدة قصيرة جدًا؛ أطلها",
          "الودجت تحتاج مفتاحًا جديدًا كل إطار",
        ],
        optionsEn: [
          "The curve is non-monotonic; switch to linear",
          "The controller was not disposed, leaving its Ticker alive; dispose it before super.dispose and stop repeating under disableAnimations",
          "The duration is too short; lengthen it",
          "The widget needs a new key every frame",
        ],
        answer: 1,
        explanationAr:
          "تسرب `Ticker` هو الخطأ الكلاسيكي للحركة الصريحة، وعلاجه زوج إنشاء وتحرير منضبط مع احترام إعداد تقليل الحركة في النظام.",
        explanationEn:
          "A leaked Ticker is explicit animation's classic bug, fixed by disciplined create/dispose pairing plus respecting the system reduce-motion setting.",
      },
      {
        questionAr:
          "انتقال `Hero` لغلاف كتاب لا يحدث أصلًا بين القائمة والتفاصيل، ولا استثناء يظهر. ما السبب الأرجح والفحص الأول؟",
        questionEn:
          "A Hero transition for a book cover simply does not happen between list and detail, with no exception. What is the likeliest cause and first check?",
        optionsAr: [
          "الصورة كبيرة جدًا على الطيران",
          "مدة انتقال المسار صفرية دائمًا",
          "الوسمان مختلفان بين الشاشتين؛ تحقق أنهما معرّف المورد نفسه حرفيًا في الطرفين",
          "الجهاز لا يدعم الحركة",
        ],
        optionsEn: [
          "The image is too large to fly",
          "Route transition duration is always zero",
          "The tags differ between screens; verify both are literally the same resource identifier",
          "The device does not support animation",
        ],
        answer: 2,
        explanationAr:
          "يطابق الإطار الأبطال بالوسم؛ اختلافه يعني عنصرين لا علاقة بينهما فلا انتقال وبلا خطأ. الوسم المكرر في شاشة واحدة هو ما يرمي استثناء، لا المختلف.",
        explanationEn:
          "The framework matches heroes by tag; differing tags mean unrelated elements, so no transition and no error. A duplicated tag on one screen is what throws, not a differing one.",
      },
      {
        questionAr:
          "رسام تقدم مخصص يعيد الرسم باستمرار رغم ثبات قيمته، وكل إعادة بناء للأب تكلف إطارًا. ما الإصلاح الدقيق؟",
        questionEn:
          "A custom progress painter repaints constantly although its value is static, and every parent rebuild costs a frame. What is the precise fix?",
        optionsAr: [
          "حذف الرسام واستبدال صورة به",
          "تكبير حجم الرسام حتى يقل عدد مرات رسمه",
          "نقل الرسم إلى `build` مباشرة",
          "جعل `shouldRepaint` يقارن المدخلات بالقديمة ويعيد `true` عند تغير فعلي فقط، مع عزل بـ`RepaintBoundary`",
        ],
        optionsEn: [
          "Delete the painter and use an image instead",
          "Enlarge the painter so it repaints less often",
          "Move drawing directly into build",
          "Make shouldRepaint compare inputs with the old delegate, returning true only on real change, isolated by RepaintBoundary",
        ],
        answer: 3,
        explanationAr:
          "`shouldRepaint` الدائم الصدق هو السبب المباشر؛ المقارنة الدقيقة مع عزل إعادة الرسم توقف العمل المهدر دون التضحية بالرسم المخصص.",
        explanationEn:
          "An always-true shouldRepaint is the direct cause; exact comparison plus repaint isolation stops the wasted work without sacrificing custom painting.",
      },
    ],
  },
  {
    slug: "flutter-platform-channels-permissions",
    titleAr:
      "قنوات المنصة والأذونات في `Flutter`: `MethodChannel` و`EventChannel` ورفض رشيق لا يكسر التجربة",
    titleEn:
      "Platform channels and permissions in Flutter: MethodChannel, EventChannel, and graceful denial that never breaks the experience",
    summaryAr:
      "الدرس الثاني في وحدة إنتاج `Flutter`، بعد إتمام الوحدتين الأولى والثانية في المسار الموجّه ودرس الحركة والرسم المخصص. مهما غطت حزم المجتمع، ستصل يومًا إلى قدرة نظام لا يوفرها `Flutter` مباشرة — مستوى بطارية، حساس، إعداد نظام، `SDK` أصلي — وهنا تعمل قنوات المنصة (`Platform Channels`): `MethodChannel` لاستدعاءات طلب ورد، و`EventChannel` لتدفقات أحداث مستمرة، مع ترميز رسائل (`StandardMessageCodec`) ينقل أنواعًا محددة بين `Dart` و`Kotlin`/`Swift`. ثم نعالج الأذونات بوصفها تجربة مستخدم قبل أن تكون شيفرة: إعلان في `AndroidManifest` و`Info.plist`، وطلب في لحظة الحاجة مع شرح، ومسارات رفض ورفض دائم تحفظ قيمة التطبيق بدل شاشة ميتة، باستخدام `permission_handler` حيث يناسب.",
    summaryEn:
      "The second lesson of Flutter's production unit, after Units 1 and 2 of the guided path and the motion and custom-painting lesson. However much community packages cover, one day you will reach an operating-system capability Flutter does not expose directly—battery level, a sensor, a system setting, a native SDK—and that is where platform channels work: MethodChannel for request-response calls and EventChannel for continuous event streams, with a message codec (StandardMessageCodec) carrying defined types between Dart and Kotlin/Swift. We then treat permissions as user experience before code: declaration in AndroidManifest and Info.plist, requesting at the moment of need with explanation, and denial and permanent-denial paths that preserve the app's value instead of a dead screen, using permission_handler where it fits.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/platform-integration/platform-channels",
    prerequisitesAr: [
      "إتمام وحدتي `Flutter` الأولى والثانية في المسار الموجّه، ودرس الحركة في هذه الوحدة؛ نفترض حالة وتنقلًا واختبارًا بثقة.",
      "معرفة أن تطبيق `Flutter` يعمل داخل مضيف أصلي (`Android`/`iOS`) له ملفات إعداد وصلاحيات نظام خاصة به.",
      "إلمام أولي بـ`async`/`Future` و`Stream` في `Dart`، لأن القنوات واجهات غير متزامنة بطبيعتها.",
    ],
    prerequisitesEn: [
      "Flutter Units 1 and 2 completed in the guided path, plus this unit's motion lesson; we assume state, navigation, and testing with confidence.",
      "Knowing a Flutter app runs inside a native host (Android/iOS) with its own configuration files and system permissions.",
      "Initial familiarity with async/Future and Stream in Dart, because channels are asynchronous interfaces by nature.",
    ],
    objectivesAr: [
      "بناء `MethodChannel` كاملة الطرفين: استدعاء `Dart` ومعالج `Kotlin`/`Swift` وترميز أنواع وأخطاء `PlatformException`.",
      "استخدام `EventChannel` لتدفق أحداث مستمر مع إلغاء اشتراك نظيف عند زوال الشاشة.",
      "التمييز بين قناة منصة وحزمة مجتمع وعرض منصة (`Platform View`) واختيار أخفها للقدرة المطلوبة.",
      "إعلان الأذونات وطلبها في لحظة الحاجة بشرح مسبق، عبر `permission_handler` أو القناة مباشرة.",
      "تصميم مسارات رفض ورفض دائم وإعدادات نظام تحفظ قيمة التطبيق وتشرح للمستخدم طريقه للعودة.",
    ],
    objectivesEn: [
      "Build a complete MethodChannel on both sides: Dart invocation, Kotlin/Swift handler, type codec, and PlatformException errors.",
      "Use EventChannel for a continuous event stream with clean unsubscription when the screen goes away.",
      "Distinguish a platform channel, a community package, and a platform view, choosing the lightest for the needed capability.",
      "Declare and request permissions at the moment of need with prior explanation, via permission_handler or the channel directly.",
      "Design denial, permanent-denial, and system-settings paths that preserve app value and show the user the way back.",
    ],
    explanationAr: [
      "يعمل تطبيق `Flutter` داخل عملية مضيفة أصلية: `Activity` في `Android` و`UIViewController` في `iOS`، ويرسم واجهته بمحركه الخاص، لكن قدرات النظام — الحساسات، البطارية، البلوتوث، الإشعارات، ملفات النظام — تملكها المنصة لا الإطار. حزم المجتمع تغطي الشائع منها وتغلف القنوات عنك، لكن فهم القنوات يظل مهارة إنتاجية أساسية لثلاثة أسباب: ستحتاج قدرة لا تغطيها حزمة، أو ستصحح خطأ داخل حزمة تفترض قناة تحتها، أو ستدمج `SDK` أصليًا تفرضه جهة عملك. **قناة المنصة** (`Platform Channel`) هي جسر رسائل غير متزامن بين `Dart` والشيفرة الأصلية، له اسم فريد متفق عليه في الطرفين، وترميز (`Codec`) يحوّل القيم ذهابًا وإيابًا. الرسائل لا تتشارك ذاكرة؛ كل استدعاء نسخ وترميز وفك ترميز، فعامل القناة بوصفها حدود شبكة مصغرة: رسائل صغيرة واضحة، لا كائنات ضخمة متكررة كل إطار.",
      "نوعان يغطيان معظم الحاجات. `MethodChannel` نمط طلب ورد: تستدعي من `Dart` منهجًا باسم ووسائط وتنتظر `Future` بنتيجة أو خطأ، ويعالجه الطرف الأصلي ويرد مرة واحدة — مثالي لمستوى بطارية أو فتح إعداد أو قراءة معرّف جهاز. و`EventChannel` نمط تدفق: يشترك `Dart` في `Stream` ويدفع الطرف الأصلي أحداثًا كلما حدثت — تغير بطارية، قراءات حساس، حالة اتصال — حتى يلغي الاشتراك. الترميز الافتراضي `StandardMessageCodec` ينقل أنواعًا محددة: `null` وأعدادًا و`bool` ونصوصًا وقوائم وخرائط بمفاتيح نصية وبايتات، ويقابلها بأنواع أصلية معروفة؛ ما عداها — كائناتك الخاصة — يجب تحويله إلى خريطة صريحة بيدك، وهذا عقد بين الطرفين يستحق التوثيق والاختبار كما أي واجهة برمجية. والأخطاء الأصلية تعود `PlatformException` برمز ورسالة وتفاصيل؛ صمم رموز أخطاء ثابتة يفهمها `Dart` ويترجمها لتجربة مستخدم، لا نصوصًا حرة تتغير كل إصدار.",
      "أما **عروض المنصة** (`Platform Views`) فمستوى آخر: تضمين عنصر واجهة أصلي حقيقي — خريطة، مشغل فيديو، متصفح ويب — داخل شجرة ودجت `Flutter`. قوتها أنها تعرض ما لا يستطيع `Flutter` رسمه، وكلفتها أنها أثقل أداءً وتفاعلًا من الودجت العادية وتختلف سلوكياتها بين المنصات، فلا تلجأ إليها لزر أو حقل نص بل لما يستحق فعلًا. ترتيب الاختيار العملي إذن: حزمة مجتمع ناضجة موثقة إن وجدت، فقناة منصة تكتبها بنفسك لقدرة محددة، فعرض منصة لعنصر أصلي لا بديل عنه. وكلما نزلت مستوى زادت مسؤوليتك عن دورة الحياة والاختبار على أجهزة حقيقية، لأن محاكي `Dart` وحده لا يختبر طرف `Kotlin` أو `Swift` أبدًا.",
      "الأذونات نصف الدرس الثاني وتجربة مستخدم قبل شيفرة. نظاما `Android` و`iOS` يفرضان نموذج موافقة: تعلن الإذن في ملف الإعداد — `AndroidManifest.xml` و`Info.plist` مع نص سبب يقرأه المستخدم في `iOS` — ثم تطلبه وقت التشغيل في لحظة الحاجة الفعلية، لا عند أول تشغيل دفعة واحدة. القاعدة الذهبية: **اشرح قبل أن تطلب**؛ شاشة تمهيدية قصيرة تقول لماذا تحتاج الكاميرا لمسح رمز، ثم حوار النظام، فيوافق المستخدم عن فهم لا عن إزعاج. والرفض ليس نهاية العالم: صمم مسارًا يحفظ قيمة التطبيق — إدخال يدوي بدل المسح، موقع تقريبي أو اختيار مدينة بدل `GPS` — ومسار رفض دائم يوجه لإعدادات النظام بشرح، لأن النظام لن يعرض الحوار مجددًا. حزمة `permission_handler` تختصر طلب الأذونات الشائعة وحالاتها عبر المنصات، لكنها لا تعفيك من الإعلان في ملفات الإعداد ولا من تصميم تجربة الرفض؛ ومن يطلب إذنًا لا يحتاجه فعلًا يخسر ثقة المستخدم ومراجعة المتجر معًا.",
    ],
    explanationEn: [
      "A Flutter app runs inside a native host process—an Activity on Android, a UIViewController on iOS—and draws its interface with its own engine, but operating-system capabilities—sensors, battery, Bluetooth, notifications, system files—belong to the platform, not the framework. Community packages cover the common ones and wrap channels for you, yet understanding channels remains a core production skill for three reasons: you will need a capability no package covers, debug a bug inside a package that assumes a channel beneath it, or integrate a native SDK your employer mandates. A **platform channel** is an asynchronous message bridge between Dart and native code, with a unique name agreed on both sides and a codec converting values back and forth. Messages share no memory; every call is copying, encoding, and decoding, so treat the channel as a miniature network boundary: small, clear messages, not huge objects repeated every frame.",
      "Two types cover most needs. MethodChannel is request-response: from Dart you invoke a named method with arguments and await a Future with a result or error, and the native side handles it and replies once—ideal for battery level, opening a setting, or reading a device identifier. EventChannel is a stream pattern: Dart subscribes to a Stream and the native side pushes events whenever they occur—battery changes, sensor readings, connectivity state—until unsubscription. The default StandardMessageCodec carries defined types: null, numbers, bool, strings, lists, string-keyed maps, and bytes, mapping to known native types; anything else—your own objects—must be converted to an explicit map by hand, a contract between the sides deserving documentation and tests like any API. Native errors return as PlatformException with code, message, and details; design stable error codes Dart understands and translates into user experience, not free text changing every release.",
      "**Platform views** are another level: embedding a real native UI element—a map, video player, web view—inside Flutter's widget tree. Their power is showing what Flutter cannot draw; their cost is heavier performance and interaction than ordinary widgets and behavior differing across platforms, so never reach for one for a button or text field, only for what truly warrants it. The practical selection order is therefore: a mature documented community package if one exists, then a platform channel you write yourself for a defined capability, then a platform view for an irreplaceable native element. The lower you go, the more lifecycle and real-device testing responsibility you own, because Dart simulation alone never tests the Kotlin or Swift side.",
      "Permissions are the lesson's second half, and user experience before code. Android and iOS enforce a consent model: declare the permission in configuration—AndroidManifest.xml, and Info.plist with a purpose string the user reads on iOS—then request it at runtime at the moment of actual need, not all at once on first launch. The golden rule: **explain before you ask**; a short priming screen saying why you need the camera to scan a code, then the system dialog, so the user consents from understanding, not annoyance. Denial is not the end of the world: design a path preserving app value—manual entry instead of scanning, approximate location or city picker instead of GPS—and a permanent-denial path guiding to system settings with explanation, because the system will not show the dialog again. The permission_handler package abbreviates requesting common permissions and their statuses across platforms, but it exempts you from neither declaring in configuration files nor designing the denial experience; and whoever requests a permission they do not truly need loses both user trust and store review.",
    ],
    sections: [
      {
        title: {
          ar: "`MethodChannel` من الطرفين: عقد اسم وأنواع وأخطاء",
          en: "MethodChannel from both sides: a contract of name, types, and errors",
        },
        paragraphs: {
          ar: [
            "ابنِ القناة بوصفها عقدًا صغيرًا موثقًا: اسم فريد بصيغة نطاق معكوس مثل `com.example.reader/battery`، ومناهج بأسماء أفعال واضحة، ووسائط ونتائج بأنواع الترميز القياسي فقط، ورموز أخطاء ثابتة. في `Dart` تغلف الاستدعاء في خدمة صغيرة تترجم `PlatformException` و`MissingPluginException` — حين لا معالج مسجلًا أصلًا، كمنصة سطح مكتب لم تنفذها — إلى نتيجة مجال يفهمها منطقك، فلا تتسرب تفاصيل القناة إلى الواجهة. وفي الطرف الأصلي تسجل المعالج عند إعداد المحرك، وترد بنتيجة أو خطأ أو `notImplemented` لمنهج مجهول، ولا تنس أن الرد يجب أن يحدث مرة واحدة بالضبط لكل استدعاء.",
            "اختبر العقد من طرف `Dart` بمحاكاة معالج القناة في الاختبارات، ومن الطرف الأصلي بتشغيل فعلي على جهاز أو محاكي لكل منصة تدعمها؛ قناة تعمل على `Android` وتصمت على `iOS` لأن التسجيل نُسي هناك خطأ إنتاجي كلاسيكي لا يكشفه اختبار `Dart` وحده. ووثّق في تعليق أعلى ملف الخدمة جدول المناهج ووسائطها ورموز أخطائها، لأن الطرفين يتطوران بملفات ولغات مختلفة وينحرفان بصمت إن لم يوجد مرجع واحد. المثال خدمة بطارية كاملة: استدعاء `Dart`، ومعالج `Kotlin`، ومعالج `Swift`، كلها بالعقد نفسه.",
          ],
          en: [
            "Build the channel as a small documented contract: a unique reverse-domain name such as com.example.reader/battery, verb-named methods, arguments and results in standard-codec types only, and stable error codes. In Dart, wrap invocation in a small service translating PlatformException and MissingPluginException—when no handler is registered at all, as on a desktop platform you did not implement—into a domain result your logic understands, so channel details never leak into the interface. On the native side, register the handler at engine setup and reply with a result, an error, or notImplemented for an unknown method, remembering the reply must happen exactly once per call.",
            "Test the contract from the Dart side by mocking the channel handler in tests, and from the native side by actually running on a device or emulator for every platform you support; a channel working on Android and silent on iOS because registration was forgotten there is a classic production bug no Dart test alone reveals. Document at the top of the service file the methods, arguments, and error codes, because the two sides evolve in different files and languages and drift silently without one reference. The example is a complete battery service: Dart invocation, Kotlin handler, and Swift handler, all under the same contract.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// battery_service.dart
// Channel contract: com.example.reader/battery
//   getBatteryLevel() -> int 0..100
//   errors: UNAVAILABLE (no battery API), UNKNOWN
import 'package:flutter/services.dart';

sealed class BatteryResult {
  const BatteryResult();
}

class BatteryLevel extends BatteryResult {
  const BatteryLevel(this.percent);
  final int percent;
}

class BatteryUnavailable extends BatteryResult {
  const BatteryUnavailable(this.reason);
  final String reason;
}

class BatteryService {
  static const _channel = MethodChannel('com.example.reader/battery');

  Future<BatteryResult> level() async {
    try {
      final percent =
          await _channel.invokeMethod<int>('getBatteryLevel');
      if (percent == null) {
        return const BatteryUnavailable('empty reply from platform');
      }
      return BatteryLevel(percent.clamp(0, 100));
    } on PlatformException catch (e) {
      // Stable native error codes become domain results.
      return BatteryUnavailable('platform error: \${e.code}');
    } on MissingPluginException {
      // No handler registered on this platform at all.
      return const BatteryUnavailable('not implemented here');
    }
  }
}

// --- Android: MainActivity.kt (Kotlin) ---
// class MainActivity : FlutterActivity() {
//   override fun configureFlutterEngine(engine: FlutterEngine) {
//     super.configureFlutterEngine(engine)
//     MethodChannel(engine.dartExecutor.binaryMessenger,
//         "com.example.reader/battery")
//       .setMethodCallHandler { call, result ->
//         when (call.method) {
//           "getBatteryLevel" -> {
//             val manager = getSystemService(BATTERY_SERVICE)
//                 as BatteryManager
//             val level = manager.getIntProperty(
//                 BatteryManager.BATTERY_PROPERTY_CAPACITY)
//             if (level in 0..100) result.success(level)
//             else result.error("UNAVAILABLE", "no battery", null)
//           }
//           else -> result.notImplemented()
//         }
//       }
//   }
// }

// --- iOS: AppDelegate.swift ---
// let channel = FlutterMethodChannel(
//   name: "com.example.reader/battery",
//   binaryMessenger: controller.binaryMessenger)
// channel.setMethodCallHandler { call, result in
//   switch call.method {
//   case "getBatteryLevel":
//     UIDevice.current.isBatteryMonitoringEnabled = true
//     let level = UIDevice.current.batteryLevel
//     if level >= 0 { result(Int(level * 100)) }
//     else { result(FlutterError(code: "UNAVAILABLE",
//       message: "no battery", details: nil)) }
//   default:
//     result(FlutterMethodNotImplemented)
//   }
// }`,
          explanation: {
            ar: "عقد موثق أعلى الملف، وخدمة `Dart` تترجم أخطاء القناة لنتائج مجال، ومعالجان أصليان يردان مرة واحدة بنتيجة أو رمز خطأ ثابت أو غير منفذ.",
            en: "A contract documented atop the file, a Dart service translating channel errors into domain results, and two native handlers replying exactly once with a result, a stable error code, or not-implemented.",
          },
          expectedOutput: `// On Android/iOS: BatteryLevel(percent) from the real device.
// On an unimplemented platform: BatteryUnavailable(
//   'not implemented here') instead of a crash.
// Native failure: BatteryUnavailable('platform error:
//   UNAVAILABLE') with a stable code the UI can translate.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: القناة حدود رسائل لا ذاكرة مشتركة",
            en: "Warning: a channel is a message boundary, not shared memory",
          },
          body: {
            ar: "كل استدعاء ترميز ونسخ وفك ترميز؛ استدعاء قناة كل إطار ببيانات كبيرة يصنع تقطيعًا يشبه بطء شبكة. اجمع الرسائل، وقلل التكرار، وانقل ملخصات لا بيانات خام ضخمة، وراقب كلفة القناة كما تراقب واجهة شبكية.",
            en: "Every call encodes, copies, and decodes; invoking a channel every frame with large data creates network-like jank. Batch messages, reduce frequency, send summaries not huge raw data, and watch channel cost as you would a network API.",
          },
        },
      },
      {
        title: {
          ar: "`EventChannel` للتدفقات وعروض المنصة لما لا يُرسم",
          en: "EventChannel for streams, platform views for what cannot be drawn",
        },
        paragraphs: {
          ar: [
            "حين تكون القدرة أحداثًا متدفقة — تغير حالة بطارية، قراءات مقياس تسارع، حالة بلوتوث — فاستدعاء منهج متكرر بالاستطلاع (`Polling`) هدر وبطء؛ الصواب `EventChannel`: يشترك `Dart` مرة، ويدفع الأصلي حدثًا عند كل تغير، ويلغي الاشتراك عند زوال الشاشة فيتوقف الأصلي عن العمل. مسؤوليتك دورة حياة صريحة: اشترك في `initState` أو عند بدء الحاجة، وألغ في `dispose`، وعالج أخطاء التدفق بوصفها أحداثًا لا انهيارات. وفي الطرف الأصلي نفّذ `onListen` لبدء المراقبة و`onCancel` لإيقافها وتحرير مستقبلات النظام، لأن مستقبلًا أصليًا منسيًا يستنزف البطارية بصمت.",
            "وعروض المنصة (`Platform Views`) خيار أخير لعنصر أصلي لا بديل مرسومًا له: خريطة تفاعلية، مشغل فيديو بتراخيص `DRM`، متصفح مضمن. كلفتها حقيقية: تركيب طبقات أثقل، واختلافات سلوك وإيماءات بين المنصات، وصعوبة اختبار ودجت. قبل اعتمادها اسأل: هل توجد حزمة ترسم بديلًا مقبولًا؟ هل يكفي فتح المتصفح الخارجي أو تطبيق الخرائط؟ إن كان الجواب لا بصدق، فاستخدم عرض المنصة بوعي واختبره على أجهزة حقيقية منخفضة المواصفات، ولا تضعه داخل قائمة طويلة متدحرجة إلا مضطرًا. الجدول يقارن مستويات الوصول للقدرات الأصلية وكلفتها.",
          ],
          en: [
            "When the capability is flowing events—battery state changes, accelerometer readings, Bluetooth state—repeated method calls by polling are wasteful and slow; EventChannel is right: Dart subscribes once, native pushes an event on each change, and unsubscription when the screen goes away stops native work. Your responsibility is explicit lifecycle: subscribe in initState or when need begins, cancel in dispose, and handle stream errors as events, not crashes. On the native side implement onListen to start observing and onCancel to stop and release system receivers, because a forgotten native receiver silently drains battery.",
            "Platform views are a last resort for a native element with no drawn alternative: an interactive map, a DRM-licensed video player, an embedded browser. Their cost is real: heavier layer composition, behavior and gesture differences across platforms, and harder widget testing. Before adopting one ask: does a package draw an acceptable alternative? Would opening the external browser or maps app suffice? If the honest answer is no, use a platform view consciously, test it on low-spec real devices, and never place it inside a long scrolling list unless forced. The table compares native-capability access levels and their costs.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// battery_events.dart
// EventChannel contract: com.example.reader/battery_events
//   events: Map {level: int, charging: bool}
import 'dart:async';
import 'package:flutter/services.dart';

class BatteryEvent {
  const BatteryEvent({required this.level, required this.charging});

  final int level;
  final bool charging;

  factory BatteryEvent.fromMap(Map<dynamic, dynamic> map) {
    return BatteryEvent(
      level: (map['level'] as num?)?.toInt() ?? -1,
      charging: map['charging'] as bool? ?? false,
    );
  }
}

class BatteryMonitor {
  static const _events =
      EventChannel('com.example.reader/battery_events');

  Stream<BatteryEvent> watch() {
    return _events.receiveBroadcastStream().map((raw) {
      return BatteryEvent.fromMap(raw as Map<dynamic, dynamic>);
    });
  }
}

// Usage inside a State: subscribe once, cancel in dispose.
class BatteryBadgeState {
  StreamSubscription<BatteryEvent>? _subscription;
  BatteryEvent? latest;

  void start(BatteryMonitor monitor, void Function() onChange) {
    _subscription = monitor.watch().listen(
      (event) {
        latest = event;
        onChange(); // in a widget: if (mounted) setState(...)
      },
      onError: (Object error) {
        // Stream errors are events to surface, not crashes.
        latest = null;
        onChange();
      },
    );
  }

  void dispose() {
    _subscription?.cancel(); // native onCancel releases receivers
    _subscription = null;
  }
}`,
          explanation: {
            ar: "اشتراك واحد يدفع أحداثًا عند التغير بدل استطلاع متكرر، وإلغاء صريح في `dispose` يحرر مستقبلات النظام أصلًا، وأخطاء التدفق تعالج أحداثًا لا انهيارات.",
            en: "One subscription pushing events on change instead of repeated polling, explicit cancellation in dispose releasing native system receivers, and stream errors handled as events rather than crashes.",
          },
          expectedOutput: `// Subscribing starts native observation (onListen).
// Each battery change emits BatteryEvent(level, charging).
// Disposing the screen cancels the subscription; native
// onCancel unregisters its receiver, draining no battery.`,
        },
        table: {
          title: {
            ar: "جدول قرار: مستويات الوصول إلى قدرات المنصة",
            en: "Decision table: levels of access to platform capabilities",
          },
          headers: {
            ar: ["الحاجة", "المستوى الأنسب", "الكلفة", "مثال"],
            en: ["Need", "Best-fit level", "Cost", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "قدرة شائعة تغطيها حزمة ناضجة",
                "حزمة مجتمع موثقة",
                "اعتماد خارجي يجب تتبع صيانته",
                "أذونات أو مشاركة أو فتح روابط",
              ],
              cellsEn: [
                "Common capability a mature package covers",
                "Documented community package",
                "External dependency whose maintenance you track",
                "Permissions, sharing, or opening links",
              ],
            },
            {
              cellsAr: [
                "استدعاء أصلي محدد طلب ورد",
                "`MethodChannel` تكتبها بنفسك",
                "شيفرة طرفين واختبار أجهزة",
                "مستوى بطارية أو إعداد نظام",
              ],
              cellsEn: [
                "A defined native request-response call",
                "MethodChannel you write yourself",
                "Two-sided code and device testing",
                "Battery level or a system setting",
              ],
            },
            {
              cellsAr: [
                "أحداث أصلية متدفقة عبر الزمن",
                "`EventChannel` باشتراك منضبط",
                "دورة حياة وتحرير مستقبلات",
                "حساسات أو حالة اتصال",
              ],
              cellsEn: [
                "Native events flowing over time",
                "EventChannel with disciplined subscription",
                "Lifecycle and receiver release",
                "Sensors or connectivity state",
              ],
            },
            {
              cellsAr: [
                "عنصر واجهة أصلي لا يُرسم بديله",
                "عرض منصة (`Platform View`)",
                "أداء أثقل واختلاف منصات",
                "خريطة أو مشغل فيديو محمي",
              ],
              cellsEn: [
                "Native UI element with no drawn alternative",
                "Platform view",
                "Heavier performance, platform differences",
                "Map or protected video player",
              ],
            },
            {
              cellsAr: [
                "قدرة يمكن الاستغناء عنها بتصميم أذكى",
                "لا قناة أصلًا: بديل داخل التطبيق",
                "تجربة أبسط قد تكفي المستخدم",
                "اختيار مدينة بدل موقع دقيق",
              ],
              cellsEn: [
                "Capability avoidable by smarter design",
                "No channel at all: in-app alternative",
                "A simpler experience may suffice",
                "City picker instead of precise location",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أخف مستوى يكفي هو المستوى الصحيح",
            en: "Tip: the lightest sufficient level is the right level",
          },
          body: {
            ar: "كل نزول من حزمة إلى قناة إلى عرض منصة يضيف شيفرة أصلية واختبار أجهزة ومسؤولية دورة حياة. لا تكتب قناة لقدرة تغطيها حزمة ناضجة، ولا تعرض عنصرًا أصليًا لما تستطيع ودجت رسمه.",
            en: "Every step down from package to channel to platform view adds native code, device testing, and lifecycle responsibility. Do not write a channel for what a mature package covers, nor embed a native element for what a widget can draw.",
          },
        },
      },
      {
        title: {
          ar: "الأذونات تجربة مستخدم: إعلان وشرح وطلب ورفض رشيق",
          en: "Permissions as user experience: declare, explain, request, and deny gracefully",
        },
        paragraphs: {
          ar: [
            "رحلة الإذن الصحيحة أربع خطوات لا تختصر. **الإعلان**: أضف الإذن إلى `AndroidManifest.xml`، ونص سبب واضحًا إلى `Info.plist` في `iOS` يقرأه المستخدم في حوار النظام ويراجعه فريق المتجر؛ إذن غير معلن يعني رفضًا صامتًا أو انهيارًا، ونص سبب غامض يعني رفض مراجعة. **الشرح**: قبل حوار النظام اعرض تمهيدًا قصيرًا في سياق الفعل — «نحتاج الكاميرا لمسح رمز الكتاب فقط» — بزر متابعة وزر تخطٍّ يحفظ بديلًا. **الطلب**: عند لحظة الحاجة الفعلية لا عند إقلاع التطبيق، وإذنًا واحدًا لكل سياق لا دفعة أذونات مرعبة. **الرفض الرشيق**: مسار بديل يحفظ القيمة، وشرح كيف يمنح لاحقًا من الإعدادات عند الرفض الدائم، دون إلحاح متكرر يحوّل تطبيقك إلى متسول أذونات.",
            "حزمة `permission_handler` توحد طلب الأذونات الشائعة وقراءة حالاتها — ممنوح، مرفوض، مرفوض دائمًا، مقيد — عبر المنصات، وتفتح إعدادات التطبيق عند الحاجة. لكنها لا تكتب إعلانات ملفات الإعداد عنك، ولا تصمم شاشة شرحك، ولا تقرر بديل الرفض؛ هذه قرارات منتج لا مكتبة. وانتبه فروق المنصات الحقيقية: `Android` قد يعرض الحوار مجددًا بعد رفض أول ثم يصمت، و`iOS` يعرضه مرة واحدة غالبًا ثم الإعدادات هي الطريق، وأذونات مثل الإشعارات والموقع الدقيق لها قواعد ومراجعات متجر خاصة. اختبر رحلة الإذن كاملة على جهاز حقيقي بكل حالاتها — منح ورفض ورفض دائم ومنح من الإعدادات — لأنها من أكثر رحلات التطبيق انكسارًا في الإنتاج وأقلها اختبارًا في التطوير.",
          ],
          en: [
            "A correct permission journey has four unshortenable steps. **Declare**: add the permission to AndroidManifest.xml and a clear purpose string to Info.plist on iOS, which the user reads in the system dialog and the store team reviews; an undeclared permission means silent denial or a crash, and a vague purpose string means review rejection. **Explain**: before the system dialog, show a short priming in the action's context—'we need the camera only to scan the book code'—with continue and skip buttons preserving an alternative. **Request**: at the moment of actual need, not at app launch, one permission per context rather than a frightening batch. **Deny gracefully**: an alternative path preserving value, and guidance to grant later from settings on permanent denial, without repeated nagging turning your app into a permission beggar.",
            "The permission_handler package unifies requesting common permissions and reading their statuses—granted, denied, permanently denied, restricted—across platforms, and opens app settings when needed. But it does not write your configuration declarations, design your priming screen, or decide your denial alternative; those are product decisions, not library ones. Mind real platform differences: Android may show the dialog again after a first denial then go silent, iOS typically shows it once and then settings are the path, and permissions like notifications and precise location carry special store rules and review. Test the full permission journey on a real device in every state—grant, denial, permanent denial, grant from settings—because it is among the most broken production journeys and the least tested in development.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// camera_permission_flow.dart
// Requires declarations first:
//   AndroidManifest.xml:
//     <uses-permission android:name=
//       "android.permission.CAMERA" />
//   Info.plist:
//     NSCameraUsageDescription =
//       "Camera is used only to scan book codes you choose."
import 'package:permission_handler/permission_handler.dart';

enum ScanAccess { granted, deniedWithFallback, openSettings }

Future<ScanAccess> ensureCameraForScan({
  required Future<bool> Function() showPriming,
}) async {
  var status = await Permission.camera.status;

  if (status.isGranted || status.isLimited) {
    return ScanAccess.granted;
  }
  if (status.isPermanentlyDenied || status.isRestricted) {
    // The system dialog will not appear again; guide, don't nag.
    return ScanAccess.openSettings;
  }

  // Explain in context BEFORE the system dialog appears.
  final understood = await showPriming();
  if (!understood) {
    // User skipped: manual entry keeps the app valuable.
    return ScanAccess.deniedWithFallback;
  }

  status = await Permission.camera.request();
  if (status.isGranted || status.isLimited) {
    return ScanAccess.granted;
  }
  if (status.isPermanentlyDenied) {
    return ScanAccess.openSettings;
  }
  return ScanAccess.deniedWithFallback;
}

// Caller maps the result to experience, never to a dead end:
//   granted            -> open the scanner
//   deniedWithFallback -> manual code entry, scan offered later
//   openSettings       -> explain + button calling openAppSettings()
Future<void> openSettingsForUser() => openAppSettings();`,
          explanation: {
            ar: "فحص حالة قبل الطلب، وشرح سياقي قبل حوار النظام، ونتائج مجال ثلاث تحفظ بديلًا يدويًا أو توجه للإعدادات عند الرفض الدائم، دون إلحاح.",
            en: "Status check before requesting, contextual explanation before the system dialog, and three domain outcomes preserving manual entry or guiding to settings on permanent denial, without nagging.",
          },
          expectedOutput: `// First scan tap: priming explains, then system dialog.
// Grant -> scanner opens. Deny -> manual entry offered.
// Permanent denial -> explanation with an Open Settings
// button; the dialog is never re-requested in a loop.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن وثقة: اطلب أقل إذن يكفي ولحظة الحاجة فقط",
            en: "Security and trust: request the least permission, only at need",
          },
          body: {
            ar: "إذن موقع دقيق لعرض طقس مدينة، أو كاميرا عند إقلاع تطبيق قراءة، يخسر ثقة المستخدم ويثير مراجعة متجر مشددة. صمم البديل الأقل تدخلًا أولًا — موقع تقريبي، اختيار يدوي — واطلب الأقوى فقط حين يختار المستخدم ميزته بنفسه.",
            en: "Precise location for city weather, or camera at a reading app's launch, loses user trust and invites strict store review. Design the least intrusive alternative first—approximate location, manual choice—and request the stronger permission only when the user chooses its feature.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "طلب كل الأذونات عند أول تشغيل",
          en: "Requesting every permission at first launch",
        },
        body: {
          ar: "دفعة حوارات نظام قبل أن يرى المستخدم قيمة التطبيق تعلّمه الرفض الشامل، وبعض الرفض يصبح دائمًا لا يصلحه إلا الإعدادات. اطلب كل إذن في سياق ميزته مع شرح، وسترتفع نسبة المنح وتقل شكاوى الثقة معًا.",
          en: "A batch of system dialogs before the user sees the app's value teaches blanket denial, and some denials become permanent, fixable only in settings. Request each permission in its feature's context with explanation, and grant rates rise while trust complaints fall.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قناة تعمل على منصة وتصمت على أخرى",
          en: "A channel working on one platform and silent on another",
        },
        body: {
          ar: "تسجيل معالج `Android` ونسيان `iOS` — أو اختلاف اسم القناة حرفيًا بين الطرفين — ينتج `MissingPluginException` في الإنتاج فقط. عالج هذا الاستثناء نتيجة مجال، واختبر كل قناة على كل منصة مدعومة بجهاز أو محاكي فعلي قبل الإصدار.",
          en: "Registering the Android handler and forgetting iOS—or a channel name differing by one character between sides—produces MissingPluginException only in production. Handle that exception as a domain result, and test every channel on every supported platform with a real device or emulator before release.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "رفض إذن يقود إلى شاشة ميتة",
          en: "Permission denial leading to a dead screen",
        },
        body: {
          ar: "رسالة «الإذن مطلوب» بلا بديل ولا طريق عودة تحوّل رفضًا واحدًا إلى حذف تطبيق. كل إذن يحتاج بديلًا يحفظ قيمة أساسية — إدخال يدوي، اختيار مدينة، محتوى دون موقع — وشرح منح لاحق من الإعدادات عند الرفض الدائم.",
          en: "A 'permission required' message with no alternative and no way back turns one denial into an app deletion. Every permission needs an alternative preserving core value—manual entry, city choice, location-free content—and later-grant guidance from settings on permanent denial.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قناة مستوى تخزين كاملة الطرفين مع أخطاء ثابتة",
          en: "A complete two-sided storage-level channel with stable errors",
        },
        prompt: {
          ar: "صمم قناة `MethodChannel` تعيد مساحة التخزين الحرة بالبايت، بعقد موثق وخدمة `Dart` تترجم الأخطاء لنتائج مجال، ومعالج أصلي واحد على الأقل، واختبار `Dart` بمحاكاة معالج القناة لحالتي نجاح وخطأ.",
          en: "Design a MethodChannel returning free storage bytes, with a documented contract, a Dart service translating errors into domain results, at least one native handler, and a Dart test mocking the channel handler for success and error cases.",
        },
        requirements: {
          ar: [
            "اسم قناة فريد وعقد مناهج وأنواع ورموز أخطاء موثق أعلى الملف.",
            "خدمة `Dart` تعالج `PlatformException` و`MissingPluginException` دون تسريب للواجهة.",
            "معالج أصلي يرد مرة واحدة بنتيجة أو خطأ ثابت أو غير منفذ.",
            "اختبار محاكاة يغطي نجاحًا وخطأ منصة وغياب معالج.",
          ],
          en: [
            "Unique channel name and a documented methods/types/error-codes contract atop the file.",
            "A Dart service handling PlatformException and MissingPluginException without leaking to the interface.",
            "A native handler replying exactly once with result, stable error, or not-implemented.",
            "A mock test covering success, platform error, and missing handler.",
          ],
        },
        hint: {
          ar: "في اختبار الودجت سجّل معالج محاكاة عبر `TestDefaultBinaryMessenger` لقناتك بالاسم نفسه، وبدّل سلوكه بين الحالات الثلاث.",
          en: "In a widget test, register a mock handler via TestDefaultBinaryMessenger for your channel under the same name, switching its behavior across the three cases.",
        },
        solution: {
          language: "dart",
          code: `// storage_service.dart
// Contract: com.example.reader/storage
//   freeBytes() -> int bytes available
//   errors: UNAVAILABLE
import 'package:flutter/services.dart';

class StorageService {
  static const channel = MethodChannel('com.example.reader/storage');

  /// Returns free bytes, or null when unavailable here.
  Future<int?> freeBytes() async {
    try {
      return await channel.invokeMethod<int>('freeBytes');
    } on PlatformException {
      return null;
    } on MissingPluginException {
      return null;
    }
  }
}

// Android handler (MainActivity.kt):
// MethodChannel(engine.dartExecutor.binaryMessenger,
//     "com.example.reader/storage")
//   .setMethodCallHandler { call, result ->
//     when (call.method) {
//       "freeBytes" -> {
//         val stat = StatFs(filesDir.path)
//         result.success(stat.availableBytes)
//       }
//       else -> result.notImplemented()
//     }
//   }

// Test sketch (flutter_test):
// final messenger = TestDefaultBinaryMessengerBinding
//     .instance.defaultBinaryMessenger;
// messenger.setMockMethodCallHandler(StorageService.channel,
//   (call) async {
//     if (call.method == 'freeBytes') return 1024 * 1024;
//     throw PlatformException(code: 'UNAVAILABLE');
//   });
// expect(await StorageService().freeBytes(), 1024 * 1024);
// // Re-register a handler throwing PlatformException, then
// // remove it entirely: both cases must return null.`,
          explanation: {
            ar: "عقد صغير موثق وخدمة تترجم كل فشل قناة إلى `null` مجال يفهمه المنطق، ومعالج أصلي برد واحد، ومحاكاة اختبار تغطي النجاح والخطأ والغياب.",
            en: "A small documented contract and a service translating every channel failure into a domain null the logic understands, a native handler with one reply, and test mocking covering success, error, and absence.",
          },
        },
      },
      {
        title: {
          ar: "رحلة إذن موقع ببديل يحفظ القيمة",
          en: "A location permission journey with a value-preserving alternative",
        },
        prompt: {
          ar: "تطبيق طقس يطلب موقعًا دقيقًا عند الإقلاع فيرفض معظم المستخدمين. أعد تصميم الرحلة: بديل اختيار مدينة يعمل بلا إذن، وشرح سياقي عند طلب الموقع، ومسارات رفض ورفض دائم رشيقة، وبرر مستوى دقة الموقع المطلوب فعلًا.",
          en: "A weather app requests precise location at launch and most users deny it. Redesign the journey: a city-picker alternative working without permission, contextual explanation when location is requested, graceful denial and permanent-denial paths, and justification of the location accuracy actually needed.",
        },
        requirements: {
          ar: [
            "التطبيق كامل القيمة باختيار مدينة يدوي دون أي إذن.",
            "طلب الموقع فقط عند اختيار المستخدم ميزة «موقعي الحالي» مع شرح مسبق.",
            "دقة تقريبية مبررة بدل الدقيقة إن كفت لطقس مدينة.",
            "رفض دائم يوجه للإعدادات بشرح دون إعادة طلب حلقية.",
          ],
          en: [
            "The app is fully valuable with manual city choice and no permission.",
            "Location requested only when the user chooses a 'my location' feature, with prior explanation.",
            "Approximate accuracy justified instead of precise if it suffices for city weather.",
            "Permanent denial guides to settings with explanation, without a re-request loop.",
          ],
        },
        hint: {
          ar: "اسأل ما القرار الذي يتغير بالموقع الدقيق مقابل التقريبي لطقس مدينة؛ غالبًا لا شيء، فالإذن الأقوى طلب بلا مكسب يخسر الثقة فقط.",
          en: "Ask what decision changes with precise versus approximate location for city weather; usually nothing, so the stronger permission is a request with no gain, only lost trust.",
        },
        solution: {
          language: "dart",
          code: `import 'package:permission_handler/permission_handler.dart';

enum LocationAccess { granted, useCityPicker, openSettings }

Future<LocationAccess> ensureLocationForWeather({
  required Future<bool> Function() showPriming,
}) async {
  // City weather needs approximate location at most; precise
  // GPS buys no better forecast and costs user trust.
  var status = await Permission.locationWhenInUse.status;
  if (status.isGranted || status.isLimited) {
    return LocationAccess.granted;
  }
  if (status.isPermanentlyDenied || status.isRestricted) {
    return LocationAccess.openSettings;
  }
  final understood = await showPriming();
  if (!understood) return LocationAccess.useCityPicker;

  status = await Permission.locationWhenInUse.request();
  if (status.isGranted || status.isLimited) {
    return LocationAccess.granted;
  }
  if (status.isPermanentlyDenied) {
    return LocationAccess.openSettings;
  }
  return LocationAccess.useCityPicker;
}

// Product rules around this flow:
// - Default experience: manual city picker, zero permissions.
// - 'My location' button is the only entry to this request.
// - Priming says: approximate area only, for local forecast.
// - Denial returns to the picker with weather still shown.
// - Permanent denial explains settings; never loops requests.
// - Declarations: ACCESS_COARSE_LOCATION in the manifest,
//   NSLocationWhenInUseUsageDescription in Info.plist.`,
          explanation: {
            ar: "قيمة كاملة بلا إذن، وطلب سياقي بأقل دقة كافية وشرح مسبق، ورفض يعود لبديل يعمل لا لشاشة ميتة؛ هكذا ترتفع نسبة المنح لأن الطلب صار مفهومًا ومختارًا.",
            en: "Full value without permission, a contextual request at the least sufficient accuracy with prior explanation, and denial returning to a working alternative, not a dead screen; grant rates rise because the request is understood and chosen.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قناة المنصة جسر رسائل غير متزامن بعقد اسم وأنواع وأخطاء؛ عاملها حدود شبكة مصغرة لا ذاكرة مشتركة.",
      "`MethodChannel` لطلب ورد، و`EventChannel` لتدفق أحداث باشتراك وإلغاء منضبطين، وعرض المنصة أخيرًا لما لا يُرسم.",
      "اختر أخف مستوى يكفي: حزمة ناضجة، فقناة تكتبها، فعرض منصة، واختبر كل قناة على كل منصة مدعومة فعليًا.",
      "الإذن رحلة أربع خطوات: إعلان في الإعداد، وشرح سياقي، وطلب لحظة الحاجة، ورفض رشيق ببديل يحفظ القيمة.",
      "اطلب أقل إذن يكفي؛ إذن بلا مكسب حقيقي يخسر ثقة المستخدم ومراجعة المتجر معًا.",
    ],
    takeawaysEn: [
      "A platform channel is an asynchronous message bridge with a name, types, and errors contract; treat it as a miniature network boundary, not shared memory.",
      "MethodChannel for request-response, EventChannel for event streams with disciplined subscribe/cancel, and platform views last for what cannot be drawn.",
      "Choose the lightest sufficient level: mature package, then your own channel, then platform view, testing every channel on every supported platform for real.",
      "Permission is a four-step journey: declare in configuration, explain in context, request at need, and deny gracefully with a value-preserving alternative.",
      "Request the least permission that suffices; a permission with no real gain loses both user trust and store review.",
    ],
    glossary: [
      {
        term: "MethodChannel",
        definition: {
          ar: "قناة منصة بنمط طلب ورد: استدعاء منهج باسم ووسائط من `Dart` ورد أصلي واحد بنتيجة أو خطأ.",
          en: "A request-response platform channel: a named method invoked from Dart with arguments, answered once natively with result or error.",
        },
      },
      {
        term: "EventChannel",
        definition: {
          ar: "قناة منصة بنمط تدفق: اشتراك `Dart` في أحداث يدفعها الأصلي عند كل تغير حتى إلغاء الاشتراك.",
          en: "A stream platform channel: Dart subscribes to events the native side pushes on each change until unsubscription.",
        },
      },
      {
        term: "StandardMessageCodec",
        definition: {
          ar: "ترميز الرسائل الافتراضي بين `Dart` والأصلي لأنواع محددة كالأعداد والنصوص والقوائم والخرائط.",
          en: "The default message codec between Dart and native for defined types such as numbers, strings, lists, and maps.",
        },
      },
      {
        term: "PlatformException",
        definition: {
          ar: "خطأ أصلي يعود إلى `Dart` برمز ورسالة وتفاصيل؛ صمم رموزه ثابتة وترجمها لنتائج مجال.",
          en: "A native error returning to Dart with code, message, and details; design its codes stable and translate them to domain results.",
        },
      },
      {
        term: "Platform View",
        definition: {
          ar: "تضمين عنصر واجهة أصلي حقيقي داخل شجرة ودجت `Flutter` لما لا يستطيع الإطار رسمه.",
          en: "Embedding a real native UI element inside Flutter's widget tree for what the framework cannot draw.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-platform-channels-permissions-demo.dart
// Pure Dart simulation: a message-codec mock plus a permission
// state machine, mirroring channel contracts without Flutter.
// Run: dart run flutter-platform-channels-permissions-demo.dart

// --- Codec mock: only standard types may cross the channel. ---
bool isStandardType(Object? value) {
  if (value == null || value is bool || value is num ||
      value is String) {
    return true;
  }
  if (value is List) return value.every(isStandardType);
  if (value is Map) {
    return value.entries.every(
        (e) => e.key is String && isStandardType(e.value));
  }
  return false;
}

class ChannelReply {
  const ChannelReply.ok(this.value) : errorCode = null;
  const ChannelReply.error(this.errorCode) : value = null;
  final Object? value;
  final String? errorCode;
}

ChannelReply invokeNative(String method, Object? arguments) {
  if (!isStandardType(arguments)) {
    return const ChannelReply.error('BAD_ARGUMENTS');
  }
  switch (method) {
    case 'getBatteryLevel':
      return const ChannelReply.ok(87);
    case 'freeBytes':
      return const ChannelReply.ok(536870912);
    default:
      return const ChannelReply.error('NOT_IMPLEMENTED');
  }
}

// --- Permission state machine: denial keeps a fallback. ---
enum PermissionState { unknown, granted, denied, permanent }

String nextStep(PermissionState state, {required bool primed}) {
  switch (state) {
    case PermissionState.granted:
      return 'open feature';
    case PermissionState.permanent:
      return 'explain + open settings, never re-request';
    case PermissionState.denied:
      return primed
          ? 'offer manual fallback, ask again in context later'
          : 'show priming explanation first';
    case PermissionState.unknown:
      return primed
          ? 'show system dialog now'
          : 'show priming explanation first';
  }
}

void main() {
  final battery = invokeNative('getBatteryLevel', null);
  print('battery reply: value=\${battery.value} '
      'error=\${battery.errorCode}');

  final bad = invokeNative('getBatteryLevel', Object());
  print('non-standard argument reply: error=\${bad.errorCode}');

  final unknown = invokeNative('teleport', null);
  print('unknown method reply: error=\${unknown.errorCode}');

  for (final state in PermissionState.values) {
    print('\${state.name} (primed): '
        '\${nextStep(state, primed: true)}');
    print('\${state.name} (unprimed): '
        '\${nextStep(state, primed: false)}');
  }
}`,
    quiz: [
      {
        questionAr:
          "ميزة تحتاج قراءات مقياس تسارع مستمرة، واقترح زميل استدعاء `MethodChannel` كل 50 ميلي ثانية بالاستطلاع. ما التصميم الأصح ولماذا؟",
        questionEn:
          "A feature needs continuous accelerometer readings, and a teammate proposes invoking a MethodChannel every 50 milliseconds by polling. What is the sounder design and why?",
        optionsAr: [
          "الاستطلاع أسرع لأنه طلبات أكثر",
          "`EventChannel` باشتراك واحد يدفع الأصلي فيه حدثًا عند كل قراءة، وإلغاء عند زوال الشاشة يوقف العمل الأصلي",
          "عرض منصة يعرض الحساس بصريًا",
          "تخزين القراءات في ملف وقراءتها لاحقًا",
        ],
        optionsEn: [
          "Polling is faster because it makes more requests",
          "An EventChannel with one subscription where native pushes an event per reading, and cancellation when the screen leaves stops native work",
          "A platform view displaying the sensor visually",
          "Storing readings in a file and reading them later",
        ],
        answer: 1,
        explanationAr:
          "التدفقات المستمرة مجال `EventChannel`؛ الاستطلاع يهدر رسائل وبطارية ويضيف كمونًا، بينما الاشتراك الواحد يدفع عند التغير ويتوقف بالإلغاء.",
        explanationEn:
          "Continuous streams are EventChannel territory; polling wastes messages and battery and adds latency, while one subscription pushes on change and stops on cancellation.",
      },
      {
        questionAr:
          "قناة بطارية تعمل على `Android` وترمي `MissingPluginException` على `iOS` في الإنتاج فقط. ما السبب الأرجح والإصلاح الكامل؟",
        questionEn:
          "A battery channel works on Android and throws MissingPluginException on iOS only in production. What is the likeliest cause and the complete fix?",
        optionsAr: [
          "بطارية أجهزة `iOS` لا تُقرأ أبدًا",
          "اسم القناة طويل جدًا على `iOS`",
          "معالج `iOS` غير مسجل أو اسمه مختلف حرفيًا؛ سجّله بالاسم نفسه، وعالج الاستثناء نتيجة مجال، واختبر كل منصة فعليًا قبل الإصدار",
          "أعد تشغيل التطبيق فيختفي الخطأ",
        ],
        optionsEn: [
          "iOS device batteries can never be read",
          "The channel name is too long for iOS",
          "The iOS handler is unregistered or its name differs literally; register it under the same name, handle the exception as a domain result, and test every platform for real before release",
          "Restart the app and the error disappears",
        ],
        answer: 2,
        explanationAr:
          "غياب معالج مسجل بالاسم المتفق عليه هو معنى هذا الاستثناء تحديدًا. الإصلاح تسجيل صحيح ودفاع برمجي واختبار منصات حقيقي، لا تجاهل.",
        explanationEn:
          "No handler registered under the agreed name is exactly what this exception means. The fix is correct registration, defensive handling, and real platform testing, not ignoring it.",
      },
      {
        questionAr:
          "تطبيق قراءة يطلب إذن كاميرا وموقع وإشعارات عند أول تشغيل، فيرفض معظم المستخدمين وتصبح بعض الأذونات مرفوضة دائمًا. ما إعادة التصميم الصحيحة؟",
        questionEn:
          "A reading app requests camera, location, and notification permissions at first launch; most users deny, and some permissions become permanently denied. What is the correct redesign?",
        optionsAr: [
          "طلب الأذونات مرتين متتاليتين لزيادة فرصة المنح",
          "إخفاء أزرار الرفض عن حوار النظام",
          "طلب الأذونات قبل شاشة البداية مباشرة",
          "قيمة كاملة بلا أذونات أولًا، ثم كل إذن في سياق ميزته مع شرح مسبق وبديل عند الرفض وتوجيه للإعدادات عند الرفض الدائم",
        ],
        optionsEn: [
          "Request permissions twice in a row to raise grant chances",
          "Hide the denial buttons from the system dialog",
          "Request permissions right before the splash screen",
          "Full value with no permissions first, then each permission in its feature context with prior explanation, a denial alternative, and settings guidance on permanent denial",
        ],
        answer: 3,
        explanationAr:
          "الطلب السياقي المشروح بعد إثبات القيمة يرفع المنح ويحفظ البدائل؛ الدفعات المبكرة تعلّم الرفض الشامل وتخلق رفضًا دائمًا لا يصلحه إلا الإعدادات.",
        explanationEn:
          "Contextual, explained requests after proving value raise grants and preserve alternatives; early batches teach blanket denial and create permanent denial only settings can fix.",
      },
      {
        questionAr:
          "فريق يريد تضمين خريطة أصلية تفاعلية داخل شاشة، وآخر يقترح رسم خريطة بـ`CustomPainter` من الصفر. كيف تحسم القرار هندسيًا؟",
        questionEn:
          "One team wants to embed an interactive native map in a screen; another proposes drawing a map from scratch with CustomPainter. How do you settle this engineering decision?",
        optionsAr: [
          "عرض المنصة مبرر هنا لأن الخريطة التفاعلية عنصر أصلي لا يُرسم بديله واقعيًا، مع قبول كلفة أداء واختبار أجهزة حقيقية وتجنب القوائم الطويلة",
          "الرسم المخصص دائمًا أسرع فيجب رسم الخريطة يدويًا",
          "القناة وحدها تعرض الخرائط دون عرض منصة",
          "افتح الخريطة في متصفح خارجي دائمًا مهما كان السياق",
        ],
        optionsEn: [
          "A platform view is justified here because an interactive map is a native element with no realistic drawn alternative, accepting performance cost and real-device testing and avoiding long lists",
          "Custom painting is always faster, so draw the map by hand",
          "A channel alone displays maps without a platform view",
          "Always open the map in an external browser regardless of context",
        ],
        answer: 0,
        explanationAr:
          "عروض المنصة لما لا يُرسم بديله فعلًا كالخرائط التفاعلية؛ رسم خريطة كاملة من الصفر مشروع منتج آخر، والقناة تنقل رسائل لا تعرض عناصر.",
        explanationEn:
          "Platform views are for what truly has no drawn alternative, like interactive maps; drawing a full map from scratch is another product project, and channels carry messages, not UI elements.",
      },
    ],
  },
  {
    slug: "flutter-performance-profiling",
    titleAr:
      "أداء `Flutter` وقياسه بصدق: ميزانية الإطار و`DevTools` وتشخيص التقطيع (`Jank`) قبل إصلاحه",
    titleEn:
      "Flutter performance measured honestly: the frame budget, DevTools, and diagnosing jank before fixing it",
    summaryAr:
      "الدرس الثالث في وحدة إنتاج `Flutter`، بعد وحدتين في المسار الموجّه ودرسي الحركة والقنوات. الأداء ليس شعورًا بل أرقام: عند معدل تحديث 60 هرتز أمام تطبيقك نحو 16 ميلي ثانية لكل إطار، وأقل عند 90 و120 هرتز، وكل تجاوز يعني إطارًا ساقطًا يراه المستخدم تقطيعًا (`Jank`). نتعلم قياس ذلك بأدوات `DevTools` — مخطط زمن الإطارات، وخط زمن الأداء، وفحص الودجت، وذاكرة التطبيق — ونفرّق بصدق بين وضع التصحيح (`Debug`) البطيء بطبيعته ووضع الملف الشخصي (`Profile`) الذي تقاس عليه الحقيقة. ثم نعالج الأسباب الشائعة بترتيب أثرها: إعادة بناء مفرطة تخففها `const` وتضييق النطاق، وإعادة رسم واسعة تعزلها حدود الرسم، وقوائم وصور غير محسّنة، وحجم تطبيق يضبط بالتقسيم وإزالة ما لا يلزم.",
    summaryEn:
      "The third lesson of Flutter's production unit, after two units in the guided path and the motion and channels lessons. Performance is not a feeling but numbers: at a 60Hz refresh rate your app has about 16 milliseconds per frame, less at 90 and 120Hz, and every overrun is a dropped frame the user sees as jank. We learn to measure this with DevTools—the frame-time chart, performance timeline, widget inspector, and memory view—and to distinguish honestly between debug mode, slow by nature, and profile mode, where truth is measured. We then treat common causes in order of impact: excessive rebuilds eased by const and narrow scoping, wide repaints isolated by repaint boundaries, unoptimized lists and images, and app size controlled by splitting and removing what is unnecessary.",
    duration: "140 دقيقة",
    source: "https://docs.flutter.dev/perf",
    prerequisitesAr: [
      "إتمام وحدتي `Flutter` الأولى والثانية في المسار الموجّه ودرسي الحركة والقنوات في هذه الوحدة.",
      "فهم شجرة الودجت وإعادة البناء (`Rebuild`) ودورة حياة الحالة، لأن معظم تشخيص الأداء يبدأ من هناك.",
      "قدرة على تشغيل التطبيق على جهاز أو محاكي وفتح `DevTools`، ولو دون خبرة قياس سابقة.",
    ],
    prerequisitesEn: [
      "Flutter Units 1 and 2 completed in the guided path, plus this unit's motion and channels lessons.",
      "Understanding the widget tree, rebuilds, and state lifecycle, because most performance diagnosis starts there.",
      "Ability to run the app on a device or emulator and open DevTools, even without prior measurement experience.",
    ],
    objectivesAr: [
      "حساب ميزانية الإطار عند معدلات تحديث مختلفة وربط تجاوزها بالتقطيع المرئي للمستخدم.",
      "قياس الأداء في وضع `Profile` على جهاز حقيقي وقراءة مخطط الإطارات وخط الزمن في `DevTools`.",
      "تشخيص التقطيع إلى سببه: بناء مفرط أو رسم واسع أو عمل ثقيل على خيط الواجهة أو صور ضخمة.",
      "تطبيق إصلاحات مرتبة بالأثر: `const`، تضييق إعادة البناء، حدود إعادة رسم، قوائم كسولة، صور بمقاس العرض.",
      "ضبط حجم التطبيق وبدء التشغيل بقياس قبل وبعد، لا بتخمينات أو حذف عشوائي.",
    ],
    objectivesEn: [
      "Compute the frame budget at different refresh rates and tie overruns to user-visible jank.",
      "Measure performance in profile mode on a real device and read DevTools frame charts and timeline.",
      "Diagnose jank to its cause: excessive building, wide painting, heavy work on the UI thread, or oversized images.",
      "Apply fixes ordered by impact: const, narrowed rebuilds, repaint boundaries, lazy lists, display-sized images.",
      "Control app size and startup by measuring before and after, not by guessing or random deletion.",
    ],
    explanationAr: [
      "ابدأ بالأرقام لأنها تحسم الجدل. شاشة 60 هرتز تعرض إطارًا كل 16.7 ميلي ثانية تقريبًا، وشاشة 120 هرتز كل 8.3 ميلي ثانية. داخل هذه الميزانية يجب أن يبني `Flutter` الودجت المتغيرة ويخططها ويرسمها ويجهزها للتركيب (`Compositing`)، فإن تجاوز العمل الميزانية سقط إطار وظهرت الحركة متقطعة، وهو ما يسمى `Jank`. لاحظ أن الميزانية ليست لتطبيقك وحده بمعزل؛ نظام التشغيل والتركيب النهائي يأخذان حصتهما، فالهدف العملي إبقاء عمل الواجهة والرسم دون الميزانية بهامش أمان، خاصة على أجهزة متوسطة ومنخفضة المواصفات يملكها كثير من المستخدمين الحقيقيين، لا على هاتفك الرائد وحده. تطبيق سلس على جهاز المطور ومتقطع عند المستخدمين ليس سريعًا؛ إنه غير مختبر حيث يهم.",
      "القياس الصادق له قواعد لا تقبل المساومة. أولًا: لا تقس أبدًا في وضع التصحيح (`Debug`)؛ فهو يشغّل شيفرة غير محسّنة مع فحوص وتأكيدات وأدوات تتبع، وبطؤه متوقع ولا يمثل المستخدم. قس في وضع الملف الشخصي (`Profile`) الذي يشغّل شيفرة محسّنة قريبة من الإصدار مع بقاء أدوات القياس متصلة، وعلى جهاز حقيقي لا محاكي يشارك حاسوبك القوي، ويفضل جهاز متوسط المواصفات. ثانيًا: قس سيناريو محددًا قابلًا للإعادة — تمرير قائمة، فتح شاشة، حركة انتقال — وسجل أزمنة إطاراته قبل أي إصلاح، لأن إصلاحًا بلا خط أساس ادعاء لا نتيجة. ثالثًا: أدوات `DevTools` هي مختبرك: مخطط زمن الإطارات يريك الإطارات المتجاوزة، وخط زمن الأداء يفكك الإطار إلى بناء وتخطيط ورسم وتركيب، وفحص الودجت يريك الشجرة وإعادة البناء، وعرض الذاكرة يكشف تسربًا ونموًا غير مبرر.",
      "تشخيص التقطيع يبدأ بسؤال: أي مرحلة تجاوزت؟ إن كان البناء (`Build`) طويلًا فابحث عن إعادة بناء مفرطة: `setState` في جذر شاشة يعيد بناء كل شيء، أو ودجت بلا `const` تعيد إنشاء نفسها، أو حساب ثقيل داخل `build` كفرز قائمة أو تنسيق نصوص كثيرة كل إطار. الإصلاح تضييق نطاق إعادة البناء إلى أصغر ودجت تتغير فعلًا، واستخدام `const` حيثما ثبتت المدخلات فيقارن الإطار الهوية ويتخطى العمل، ونقل الحساب خارج `build` إلى ما قبل العرض أو إلى `Isolate` للعمل الثقيل حقًا. وإن كان الرسم (`Paint`) طويلًا فابحث عن إعادة رسم واسعة: عنصر متحرك صغير يعيد رسم شاشة كاملة، أو ظلال وشفافيات وقص (`Clip`) مكلفة متراكبة؛ الإصلاح حدود إعادة رسم (`RepaintBoundary`) تعزل المتحرك، وتخفيف المؤثرات البصرية الغالية خاصة في القوائم المتدحرجة.",
      "القوائم والصور مصدرا تقطيع كلاسيكيان يستحقان قواعد صريحة. القائمة الطويلة تبنى كسولة بـ`ListView.builder` فتبنى العناصر المرئية فقط، لا عمودًا يبني ألف عنصر دفعة؛ وارتفاع عنصر ثابت معروف يسهل حساب التمرير، ومفاتيح مستقرة تمنع إعادة بناء العناصر عند إعادة الترتيب. والصور تفك بمقاس عرضها لا بمقاسها الأصلي: صورة 4000 بكسل تعرض في بطاقة 200 بكسل تهدر ذاكرة وفك ترميز كل مرة، فاستخدم `cacheWidth`/`cacheHeight` أو مقاسات خادم مناسبة، وفضّل صيغًا حديثة مضغوطة. وأخيرًا حجم التطبيق وبدؤه: قس حجم حزمة الإصدار ومكوناتها، وأزل أصولًا وخطوطًا وحزمًا غير مستخدمة، وفعّل تقليص الشيفرة في بناء الإصدار، واجعل شاشة البداية خفيفة تؤجل العمل الثقيل لما بعد أول إطار. كل إصلاح يقاس قبل وبعد بالسيناريو نفسه؛ ما لا يتحسن رقمه لم يكن إصلاحًا مهما بدا أنيقًا.",
    ],
    explanationEn: [
      "Start with numbers because they settle arguments. A 60Hz screen shows a frame every 16.7 milliseconds or so, and a 120Hz screen every 8.3 milliseconds. Within that budget Flutter must build changed widgets, lay them out, paint them, and prepare them for compositing; if the work overruns the budget a frame drops and motion looks broken, which is jank. Note the budget is not your app's alone in isolation; the operating system and final composition take their share, so the practical goal is keeping UI and raster work under budget with a safety margin, especially on the mid- and low-spec devices many real users own, not only your flagship phone. An app smooth on the developer's device and janky for users is not fast; it is untested where it matters.",
      "Honest measurement has non-negotiable rules. First: never measure in debug mode; it runs unoptimized code with checks, assertions, and tracing tools, and its slowness is expected and unrepresentative. Measure in profile mode, which runs optimized code close to release while keeping measurement tools attached, on a real device rather than an emulator sharing your powerful computer, preferably a mid-spec device. Second: measure a defined, repeatable scenario—scrolling a list, opening a screen, a transition—and record its frame times before any fix, because a fix without a baseline is a claim, not a result. Third: DevTools is your lab: the frame-time chart shows overrunning frames, the performance timeline decomposes a frame into build, layout, paint, and compositing, the widget inspector shows the tree and rebuilds, and the memory view reveals leaks and unjustified growth.",
      "Diagnosing jank starts with one question: which phase overran? If build is long, look for excessive rebuilding: setState at a screen root rebuilding everything, widgets without const recreating themselves, or heavy computation inside build such as sorting a list or formatting many strings every frame. The fix is narrowing rebuild scope to the smallest widget that actually changes, using const wherever inputs are fixed so the framework compares identity and skips work, and moving computation out of build to before display or to an Isolate for truly heavy work. If paint is long, look for wide repainting: a small moving element repainting a whole screen, or expensive stacked shadows, opacities, and clips; the fix is repaint boundaries isolating the mover, and lightening expensive visual effects especially in scrolling lists.",
      "Lists and images are classic jank sources deserving explicit rules. A long list is built lazily with ListView.builder so only visible items build, not a column building a thousand items at once; a known fixed item height eases scroll computation, and stable keys prevent item rebuilds on reorder. Images decode at display size, not original size: a 4000-pixel image shown in a 200-pixel card wastes memory and decoding every time, so use cacheWidth/cacheHeight or appropriate server sizes, and prefer modern compressed formats. Finally app size and startup: measure the release bundle and its components, remove unused assets, fonts, and packages, enable code shrinking in release builds, and keep the first screen light, deferring heavy work until after the first frame. Every fix is measured before and after with the same scenario; whatever does not improve its number was not a fix, however elegant it looked.",
    ],
    sections: [
      {
        title: {
          ar: "القياس الصادق: `Profile` على جهاز حقيقي وخط أساس قبل الإصلاح",
          en: "Honest measurement: profile mode on a real device, baseline before fixing",
        },
        paragraphs: {
          ar: [
            "أكثر خطأ أداء شيوعًا ليس شيفرة بطيئة بل قياس كاذب: مطور يشغّل وضع التصحيح على محاكي، يرى تقطيعًا، فيعيد كتابة شاشة سليمة، أو العكس يرى سلاسة على هاتفه الرائد فيشحن تقطيعًا لملايين الأجهزة المتوسطة. البروتوكول الصحيح ثابت: ابنِ وضع `Profile`، وثبّته على جهاز حقيقي متوسط المواصفات إن أمكن، واتصل بـ`DevTools`، وعيّن سيناريو واحدًا محددًا — تمرير قائمة الكتب من الأعلى للأسفل بسرعة ثابتة مثلًا — وسجل مخطط الإطارات وعدد المتجاوزة منها ومتوسط زمنها. هذا خط الأساس الذي يقاس عليه كل إصلاح لاحق بالسيناريو نفسه والجهاز نفسه، وإلا قارنت تفاحًا ببرتقال وادعيت تحسنًا وهميًا.",
            "قراءة مخطط الإطارات مهارة بحد ذاتها: كل عمود إطار، وارتفاعه زمن عمله، وخط الميزانية يفصل السليم عن المتجاوز، ولونا الواجهة والرسم يخبرانك أي خيط تجاوز — خيط واجهة (`UI Thread`) يبني ويخطط، وخيط رسم (`Raster Thread`) يحول الرسم إلى بكسلات. تجاوز واجهة يعني شيفرة `Dart` ثقيلة أو إعادة بناء مفرطة، وتجاوز رسم يعني مؤثرات بصرية غالية أو صورًا ضخمة أو قصًا وشظايا معقدة. وإطار واحد متجاوز عند فتح شاشة قد يكون تجميع تظليل (`Shader Compilation`) أول مرة يعالج بالإحماء أو التبسيط، بينما تجاوزات منتظمة أثناء التمرير تعني عملًا متكررًا لكل إطار. المثال يلخص بروتوكول القياس أوامر وخطوات قابلة لإعادة التنفيذ في كل إصدار.",
          ],
          en: [
            "The most common performance error is not slow code but false measurement: a developer runs debug mode on an emulator, sees jank, and rewrites a healthy screen; or conversely sees smoothness on a flagship phone and ships jank to millions of mid-spec devices. The correct protocol is fixed: build profile mode, install it on a real mid-spec device if possible, connect DevTools, define one specific scenario—scrolling the book list top to bottom at steady speed, say—and record the frame chart, overrun count, and average frame time. This is the baseline every later fix is measured against with the same scenario and device; otherwise you compare apples to oranges and claim imaginary improvement.",
            "Reading the frame chart is a skill itself: each bar is a frame, its height the work time, the budget line separates healthy from overrunning, and the UI and raster colors tell you which thread overran—the UI thread building and laying out, the raster thread turning painting into pixels. A UI overrun means heavy Dart code or excessive rebuilding; a raster overrun means expensive visual effects, huge images, or complex clipping and shadows. One overrunning frame at screen open may be first-time shader compilation, treated by warm-up or simplification, while regular overruns during scrolling mean repeated per-frame work. The example summarizes the measurement protocol as commands and steps re-runnable every release.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// Performance measurement protocol (run every release):
//
// 1. Build profile mode on a REAL mid-spec device:
//      flutter run --profile -d <device-id>
//    Never judge performance in debug mode: unoptimized
//    code, assertions, and tracing make it unrepresentative.
//    Emulators share your computer and lie about speed.
//
// 2. Open DevTools > Performance. Record ONE defined
//    scenario (e.g. scroll the book list top to bottom
//    at steady speed for 10 seconds). Note:
//      - total frames and frames over the budget line
//      - UI thread vs raster thread overruns
//      - worst frame time and average frame time
//
// 3. Change ONE thing. Re-run the SAME scenario on the
//    SAME device. Compare numbers, not feelings.
//
// 4. Record baseline and result in the pull request:
//      "List scroll: 214 frames, 31 over budget -> 4 over,
//       worst 48ms -> 19ms, Pixel-class mid device, profile."
//
// Frame budgets to keep in mind:
//   60Hz  -> 16.7ms per frame
//   90Hz  -> 11.1ms per frame
//   120Hz ->  8.3ms per frame
// The OS and final compositing take part of the budget,
// so keep app work comfortably below the line.

const frameBudgetsMs = <int, double>{
  60: 16.7,
  90: 11.1,
  120: 8.3,
};

bool isJank(double frameMs, int refreshHz) {
  final budget = frameBudgetsMs[refreshHz] ?? 16.7;
  return frameMs > budget;
}`,
          explanation: {
            ar: "بروتوكول قياس قابل لإعادة التنفيذ: وضع ملف شخصي وجهاز حقيقي وسيناريو محدد وخط أساس مسجل، وتغيير واحد في كل مرة ومقارنة أرقام لا انطباعات.",
            en: "A re-runnable measurement protocol: profile mode, real device, defined scenario, recorded baseline, one change at a time, and comparing numbers rather than impressions.",
          },
          expectedOutput: `// A pull request performance note with real numbers:
// "List scroll, profile, mid device: 214 frames,
//  31 over budget -> 4 over; worst 48ms -> 19ms."
// Debug-mode impressions are never reported as results.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بطء `Debug` ليس خطأ أداء في تطبيقك",
            en: "Warning: debug slowness is not a performance bug in your app",
          },
          body: {
            ar: "وضع التصحيح يشغّل شيفرة غير محسّنة مع تأكيدات وتتبع، فتقطيعه متوقع ولا يمثل أي مستخدم. لا تعيد كتابة شاشات بناء على قياس تصحيح، ولا تطمئن لسلاسة جهازك الرائد؛ الحقيقة في `Profile` على جهاز متوسط.",
            en: "Debug mode runs unoptimized code with assertions and tracing, so its jank is expected and represents no user. Do not rewrite screens based on debug measurement, nor trust your flagship's smoothness; truth lives in profile mode on a mid-spec device.",
          },
        },
      },
      {
        title: {
          ar: "إعادة بناء ورسم منضبطان: `const` وتضييق النطاق وحدود الرسم",
          en: "Disciplined rebuilding and painting: const, narrow scope, and repaint boundaries",
        },
        paragraphs: {
          ar: [
            "إعادة البناء في `Flutter` رخيصة أصلًا حين تكون ضيقة؛ تصبح مشكلة حين تتسع بلا داع. ثلاثة أنماط تصنع الاتساع: `setState` في ودجت جذرية تحمل شاشة كاملة فيعاد بناء كل شيء لتغير رقم صغير، وودجت بلا `const` تنشأ من جديد كل بناء فلا يستطيع الإطار تخطيها بمقارنة الهوية، وحساب ثقيل داخل `build` يتنكر في زي عرض — فرز وتصفية وتنسيق تواريخ لقائمة كاملة كل إطار. العلاج مرتب: انزل بالحالة إلى أصغر ودجت تحتاجها فعلًا أو اعزل الجزء المتغير في ودجت خاصة، واجعل كل ما ثبتت مدخلاته `const` وفعّل قاعدة التحليل التي تنبهك لها، واحسب البيانات المشتقة مرة عند تغير مصدرها لا عند كل عرض. ودجت `ValueListenableBuilder` أو مستمع حالة ضيق حول العداد وحده مثال النمط الصحيح: يتغير الرقم فيعاد بناء نصه فقط.",
            "والرسم ينضبط بالعزل والمؤثرات. عنصر متحرك أو متغير باستمرار — مؤشر تقدم، ساعة، رسام مخصص — داخل شاشة كبيرة يعيد رسم طبقته كلها إن لم تعزله بـ`RepaintBoundary` في طبقة مستقلة يعاد رسمها وحدها. لكن الحدود ليست مجانية؛ كل حد طبقة ذاكرة وتركيب إضافية، فضعها حيث يوجد تغير متكرر فعلي لا في كل ودجت احتياطًا. والمؤثرات الغالية — ظلال كبيرة متعددة، شفافية فوق صور، قص بأشكال معقدة في عناصر قائمة متدحرجة — تكلف خيط الرسم؛ خففها أو استبدلها ببدائل أرخص بصريًا مقاربة، خاصة ما يتكرر في كل عنصر قائمة. القاعدة الجامعة: قس أولًا لتعرف أي مرحلة تتجاوز، ثم أصلح تلك المرحلة بأداتها، ثم أعد القياس؛ إصلاحات عشوائية بلا تشخيص تضيف تعقيدًا ولا تحسن رقمًا.",
          ],
          en: [
            "Rebuilding in Flutter is cheap by design when narrow; it becomes a problem when it widens needlessly. Three patterns create widening: setState in a root widget carrying a whole screen, rebuilding everything for a small number change; widgets without const recreated every build so the framework cannot skip them by identity comparison; and heavy computation inside build disguised as display—sorting, filtering, and date-formatting a whole list every frame. The cure is ordered: push state down to the smallest widget that truly needs it or isolate the changing part in its own widget; make everything with fixed inputs const and enable the lint rule reminding you; and compute derived data once when its source changes, not on every display. A ValueListenableBuilder or narrow state listener around the counter alone exemplifies the right pattern: the number changes and only its text rebuilds.",
            "Painting is disciplined by isolation and effects. A constantly moving or changing element—progress indicator, clock, custom painter—inside a large screen repaints its whole layer unless you isolate it with RepaintBoundary into its own layer repainted alone. But boundaries are not free; each is extra layer memory and compositing, so place them where frequent change actually occurs, not on every widget just in case. Expensive effects—large multiple shadows, opacity over images, complex-shape clipping in scrolling list items—cost the raster thread; lighten them or substitute visually close cheaper alternatives, especially whatever repeats in every list item. The unifying rule: measure first to know which phase overruns, fix that phase with its tool, then re-measure; random fixes without diagnosis add complexity and improve no number.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

// Narrow rebuild: only the counter text rebuilds on change,
// not the whole screen around it.
class ReadingScreen extends StatelessWidget {
  const ReadingScreen({super.key, required this.progress});

  final ValueNotifier<int> progress; // pages read

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Reading')),
      body: Column(
        children: [
          // Static parts are const: identity comparison lets
          // the framework skip them on every rebuild.
          const _BookHeader(),
          const Divider(),
          ValueListenableBuilder<int>(
            valueListenable: progress,
            builder: (context, pages, _) {
              return Text('Pages read: \$pages');
            },
          ),
          const SizedBox(height: 16),
          // Frequently repainting element isolated in its
          // own layer; the rest of the screen stays cached.
          const RepaintBoundary(child: _ProgressRing()),
        ],
      ),
    );
  }
}

class _BookHeader extends StatelessWidget {
  const _BookHeader();

  @override
  Widget build(BuildContext context) {
    return const ListTile(
      leading: Icon(Icons.menu_book),
      title: Text('The Design of Everyday Things'),
      subtitle: Text('Don Norman'),
    );
  }
}

class _ProgressRing extends StatelessWidget {
  const _ProgressRing();

  @override
  Widget build(BuildContext context) {
    return const SizedBox.square(
      dimension: 72,
      child: CircularProgressIndicator(value: 0.65),
    );
  }
}

// Anti-patterns this replaces:
// - setState at the screen root for one changing number
// - non-const static subtrees rebuilt every frame
// - sorting/formatting the full list inside build()
// - an animated element repainting the whole screen layer`,
          explanation: {
            ar: "حالة ضيقة حول النص المتغير فقط، وأجزاء ثابتة `const` يتخطاها الإطار، وعنصر متكرر الرسم معزول بحد رسم؛ كل إصلاح يستهدف مرحلة مقاسة لا تخمينًا.",
            en: "Narrow state around only the changing text, const static parts the framework skips, and a frequently repainting element isolated by a boundary; each fix targets a measured phase, not a guess.",
          },
          expectedOutput: `// Changing progress rebuilds one Text widget only.
// Static header and divider are skipped by const identity.
// The progress ring repaints its own layer alone.
// Frame chart in profile mode stays under budget.`,
        },
        table: {
          title: {
            ar: "جدول تشخيص: عرض التقطيع وسببه وإصلاحه",
            en: "Diagnosis table: jank symptom, cause, and fix",
          },
          headers: {
            ar: ["العرض في القياس", "السبب الأرجح", "الإصلاح المرتب"],
            en: ["Measured symptom", "Likeliest cause", "Ordered fix"],
          },
          rows: [
            {
              cellsAr: [
                "خيط واجهة يتجاوز عند كل تغير صغير",
                "`setState` جذري يعيد بناء شاشة كاملة",
                "تضييق الحالة لأصغر ودجت متغيرة و`const` للثابت",
              ],
              cellsEn: [
                "UI thread overruns on every small change",
                "Root setState rebuilding a whole screen",
                "Narrow state to the smallest changing widget; const for static parts",
              ],
            },
            {
              cellsAr: [
                "خيط رسم يتجاوز أثناء التمرير",
                "ظلال وقص وشفافية غالية في عناصر قائمة",
                "تخفيف المؤثرات وبدائل أرخص وعزل حدود رسم",
              ],
              cellsEn: [
                "Raster thread overruns while scrolling",
                "Expensive shadows, clipping, opacity in list items",
                "Lighten effects, cheaper alternatives, repaint isolation",
              ],
            },
            {
              cellsAr: [
                "إطار واحد ضخم عند فتح شاشة",
                "تجميع تظليل أول مرة أو عمل بدء ثقيل",
                "تبسيط مؤثرات وتأجيل عمل لما بعد أول إطار",
              ],
              cellsEn: [
                "One huge frame when a screen opens",
                "First-time shader compilation or heavy startup work",
                "Simplify effects; defer work until after first frame",
              ],
            },
            {
              cellsAr: [
                "تقطيع يزداد مع طول القائمة",
                "بناء كل العناصر دفعة أو صور بمقاس أصلي",
                "`ListView.builder` كسول وصور بمقاس العرض",
              ],
              cellsEn: [
                "Jank growing with list length",
                "Building all items at once or original-size images",
                "Lazy ListView.builder and display-sized images",
              ],
            },
            {
              cellsAr: [
                "ذاكرة تنمو ولا تعود مع التنقل",
                "مستمعون ومتحكمات لا تُحرَّر في `dispose`",
                "تحرير كل مورد وفحص ذاكرة `DevTools`",
              ],
              cellsEn: [
                "Memory growing and not returning with navigation",
                "Listeners and controllers not disposed",
                "Dispose every resource; check DevTools memory view",
              ],
            },
            {
              cellsAr: [
                "سلاسة على جهاز المطور وتقطيع عند المستخدمين",
                "قياس `Debug` أو جهاز رائد فقط",
                "قياس `Profile` على جهاز متوسط حقيقي",
              ],
              cellsEn: [
                "Smooth on the developer device, janky for users",
                "Debug measurement or flagship-only testing",
                "Profile measurement on a real mid-spec device",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فعّل قواعد تحليل الأداء في مشروعك",
            en: "Tip: enable performance lint rules in your project",
          },
          body: {
            ar: "قواعد مثل `prefer_const_constructors` و`avoid_unnecessary_containers` في `analysis_options.yaml` تلتقط هدرًا شائعًا وقت الكتابة قبل أن يصبح تقطيعًا مقاسًا. الأدوات الرخيصة المبكرة توفر جلسات قياس غالية متأخرة.",
            en: "Rules such as prefer_const_constructors and avoid_unnecessary_containers in analysis_options.yaml catch common waste at writing time before it becomes measured jank. Cheap early tools save expensive late measurement sessions.",
          },
        },
      },
      {
        title: {
          ar: "قوائم وصور وحجم تطبيق: أثقال الإنتاج الصامتة",
          en: "Lists, images, and app size: production's silent weights",
        },
        paragraphs: {
          ar: [
            "القائمة هي شاشة معظم التطبيقات وساحة تقطيعها الأولى. القاعدة: ابنِ كسولًا دائمًا لقائمة قد تطول — `ListView.builder` أو `SliverList` يبنيان المرئي وحاشيته فقط — واجعل عنصر القائمة خفيفًا: لا حساب ولا تنسيق ثقيل ولا مؤثرات غالية في كل عنصر، وارتفاع ثابت إن أمكن عبر `itemExtent` فيسهل حساب مواضع التمرير، ومفاتيح مستقرة بهوية العنصر لا بفهرسه. وإن كانت القائمة تعرض صور شبكة فاجمع بين الكسل ومقاس فك مناسب وذاكرة تخزين مضبوطة، لأن تمريرًا سريعًا يفك عشرات الصور الضخمة في ثانية واحدة وصفة تقطيع وذاكرة منفجرة معًا. واختبر التمرير السريع الطويل تحديدًا؛ كثير من القوائم سلسة في تمرير بطيء قصير وتنهار في قذفة سريعة لقائمة ألف عنصر.",
            "وحجم التطبيق أداء من نوع آخر: كل ميغابايت زائدة تنزيل أبطأ وتثبيت أقل خاصة على شبكات وأجهزة محدودة. قس حجم بناء الإصدار ومكوناته بأدوات تحليل الحجم، ثم عالج الأثقل أولًا: أصول وخطوط غير مستخدمة تحذف، وصور أصول تضغط وتصغر لمقاسات عرضها، وحزم تراجع ضرورتها وصيانتها، وبناء إصدار بتقليص شيفرة وتقسيم بحسب المعمارية حيث يدعم المتجر ذلك. وبدء التشغيل يقاس زمنًا حتى أول إطار تفاعلي، ويحسّن بتأجيل التهيئات الثقيلة — تحليلات، مزامنة، فهارس — لما بعد عرض أول شاشة مفيدة، لا بحذف ميزات. في الحالين القاعدة نفسها: رقم قبل ورقم بعد وتغيير واحد مفهوم، لا حمية عشوائية تكسر ميزات صامتة.",
          ],
          en: [
            "The list is most apps' main screen and first jank arena. The rule: always build lazily for a list that may grow—ListView.builder or SliverList building only the visible and its margin—and keep the list item light: no computation, heavy formatting, or expensive effects per item; fixed height via itemExtent when possible so scroll positions compute easily; and stable keys by item identity, not index. If the list shows network images, combine laziness with appropriate decode size and bounded cache memory, because fast scrolling decoding dozens of huge images in one second is a recipe for jank and exploding memory together. Test long fast scrolling specifically; many lists are smooth in short slow scrolls and collapse in a fast fling through a thousand items.",
            "App size is performance of another kind: every extra megabyte is slower download and fewer installs, especially on limited networks and devices. Measure the release build size and its components with size-analysis tools, then treat the heaviest first: delete unused assets and fonts, compress and resize asset images to display sizes, review packages' necessity and maintenance, and build release with code shrinking and per-architecture splitting where the store supports it. Startup is measured as time to first interactive frame, improved by deferring heavy initialization—analytics, sync, indexes—until after the first useful screen shows, not by deleting features. In both cases the rule is the same: a number before, a number after, one understood change, not a random diet silently breaking features.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class Book {
  const Book({
    required this.id,
    required this.title,
    required this.coverUrl,
  });

  final String id;
  final String title;
  final String coverUrl;
}

// Lazy list: only visible items (plus cache margin) build,
// however long the catalog grows.
class BookList extends StatelessWidget {
  const BookList({super.key, required this.books});

  final List<Book> books;

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      itemCount: books.length,
      // Fixed extent: scroll math stays cheap and stable.
      itemExtent: 88,
      itemBuilder: (context, index) {
        final book = books[index];
        return ListTile(
          // Stable identity key, never the list index.
          key: ValueKey(book.id),
          leading: Image.network(
            book.coverUrl,
            width: 48,
            height: 64,
            fit: BoxFit.cover,
            // Decode near display size, not original size:
            // a 4000px cover in a 48px slot wastes memory
            // and decode time on every fast scroll.
            cacheWidth: 144, // 48 logical * 3x pixel ratio
            cacheHeight: 192,
            errorBuilder: (context, error, stack) =>
                const Icon(Icons.menu_book),
          ),
          title: Text(
            book.title,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        );
      },
    );
  }
}

// App-size and startup checklist (measure before/after):
// - flutter build appbundle --analyze-size (inspect parts)
// - delete unused assets, fonts, and packages
// - compress asset images to display sizes and formats
// - defer analytics/sync/indexing until after first frame
// - record size and cold-start time in the release notes`,
          explanation: {
            ar: "قائمة كسولة بارتفاع ثابت ومفاتيح هوية وصور تفك بمقاس عرضها، وقائمة فحص حجم وبدء تقاس أرقامها قبل وبعد لا بالتخمين.",
            en: "A lazy list with fixed extent, identity keys, and images decoded at display size, plus a size and startup checklist whose numbers are measured before and after, not guessed.",
          },
          expectedOutput: `// Fast fling through 1,000 books builds only visible
// items; covers decode at 144x192 instead of full size.
// Release notes record bundle size and cold-start time
// before and after each size change.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حدود الرسم ليست توابل ترش على كل ودجت",
            en: "Note: repaint boundaries are not seasoning for every widget",
          },
          body: {
            ar: "كل `RepaintBoundary` طبقة ذاكرة وتركيب إضافية؛ رشها على كل عنصر يستهلك ذاكرة ويبطئ التركيب. ضعها حيث قياسك أظهر إعادة رسم متكررة واسعة، واترك الباقي لطبقات الإطار الافتراضية.",
            en: "Every RepaintBoundary is extra layer memory and compositing; sprinkling them on every element consumes memory and slows composition. Place them where your measurement showed frequent wide repainting, and leave the rest to the framework's default layers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إصلاح أداء بلا خط أساس مقاس",
          en: "Fixing performance without a measured baseline",
        },
        body: {
          ar: "تغييرات متعددة دفعة واحدة بلا قياس قبل وبعد لا تخبرك أيها نفع وأيها أضاف تعقيدًا فقط، وقد تحسّن انطباعك وتسوّئ رقم المستخدم. سيناريو واحد وجهاز واحد وتغيير واحد ورقمان مسجلان في طلب الدمج.",
          en: "Several changes at once with no before/after measurement never tell you which helped and which only added complexity, and may improve your impression while worsening the user's number. One scenario, one device, one change, two numbers recorded in the pull request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حساب ثقيل يختبئ داخل `build`",
          en: "Heavy computation hiding inside build",
        },
        body: {
          ar: "فرز وتصفية وتنسيق تواريخ وتحليل نصوص داخل `build` يعاد مع كل إعادة بناء وإطار حركة. احسب المشتقات عند تغير مصدرها وخزنها، وانقل العمل الثقيل حقًا إلى `Isolate`، واجعل `build` عرضًا لقيم جاهزة فقط.",
          en: "Sorting, filtering, date formatting, and text parsing inside build repeat on every rebuild and animation frame. Compute derivations when their source changes and cache them, move truly heavy work to an Isolate, and make build display ready values only.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "صور أصلية المقاس في عناصر صغيرة",
          en: "Original-size images in small elements",
        },
        body: {
          ar: "صورة شبكة 4000 بكسل في صورة مصغرة 48 بكسل تفك كاملة فتأكل ذاكرة وزمن فك مع كل تمرير سريع. حدد `cacheWidth` و`cacheHeight` بمقاس العرض مضروبًا في نسبة بكسل الجهاز، أو اطلب مقاسات خادم مناسبة من المصدر.",
          en: "A 4000-pixel network image in a 48-pixel thumbnail decodes fully, eating memory and decode time on every fast scroll. Set cacheWidth and cacheHeight to display size times device pixel ratio, or request appropriate server sizes at the source.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شخّص تقطيع قائمة وأصلحه بقياس قبل وبعد",
          en: "Diagnose list jank and fix it with before/after measurement",
        },
        prompt: {
          ar: "قائمة كتب من ألف عنصر مبنية بعمود يبني الكل، وصور أصلية المقاس، وظلال كبيرة لكل عنصر، وفرز داخل `build`. اكتب خطة تشخيص وقياس، ثم أصلح الأسباب مرتبة بالأثر المتوقع، ووثق أرقام قبل وبعد بسيناريو تمرير واحد.",
          en: "A thousand-item book list built as a column building everything, original-size images, large shadows per item, and sorting inside build. Write a diagnosis and measurement plan, fix causes ordered by expected impact, and document before/after numbers with one scroll scenario.",
        },
        requirements: {
          ar: [
            "قياس `Profile` على جهاز حقيقي وسيناريو تمرير محدد وخط أساس مسجل.",
            "تحويل البناء إلى كسول وتثبيت ارتفاع العنصر ومفاتيح هوية.",
            "صور بمقاس فك العرض وإخراج الفرز من `build` إلى مصدر البيانات.",
            "تخفيف مؤثرات العنصر وإعادة قياس بالسيناريو نفسه وتوثيق الرقمين.",
          ],
          en: [
            "Profile measurement on a real device, a defined scroll scenario, and a recorded baseline.",
            "Convert building to lazy, fix item extent, and use identity keys.",
            "Display-sized image decoding and sorting moved out of build to the data source.",
            "Lightened item effects, re-measurement with the same scenario, and both numbers documented.",
          ],
        },
        hint: {
          ar: "رتّب الإصلاحات بسؤال: ما الذي يعاد لكل إطار تمرير؟ بناء الكل والفرز والفك الضخم أولًا، ثم المؤثرات البصرية.",
          en: "Order fixes by asking: what repeats every scroll frame? Building everything, sorting, and huge decoding first, then visual effects.",
        },
        solution: {
          language: "dart",
          code: `// Diagnosis plan:
// 1. flutter run --profile on a real mid-spec device.
// 2. DevTools Performance: record a 10s fast scroll of the
//    1,000-book list. Baseline example: 240 frames,
//    96 over budget, worst 72ms (UI + raster both over).
// 3. Fix in impact order, re-measuring the same scenario
//    after each single change.

import 'package:flutter/material.dart';

class Book {
  const Book(this.id, this.title, this.coverUrl);
  final String id;
  final String title;
  final String coverUrl;
}

// Sorting happens once at the data source, never in build.
List<Book> sortedBooks(List<Book> raw) {
  final copy = [...raw];
  copy.sort((a, b) => a.title.compareTo(b.title));
  return List.unmodifiable(copy);
}

class BookList extends StatelessWidget {
  const BookList({super.key, required this.books});

  final List<Book> books; // already sorted upstream

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      itemCount: books.length,
      itemExtent: 80,
      itemBuilder: (context, index) {
        final book = books[index];
        return ListTile(
          key: ValueKey(book.id),
          leading: Image.network(
            book.coverUrl,
            width: 44,
            height: 60,
            fit: BoxFit.cover,
            cacheWidth: 132,
            cacheHeight: 180,
          ),
          title: Text(book.title,
              maxLines: 1, overflow: TextOverflow.ellipsis),
        );
      },
    );
  }
}
// Removed: Column building 1,000 items, per-item large
// shadows, original-size image decoding, sort in build.
// Example result, same scenario/device: 240 frames,
// 6 over budget, worst 21ms. Numbers recorded in the PR.`,
          explanation: {
            ar: "تشخيص مقاس أولًا ثم إصلاحات مرتبة بما يتكرر كل إطار: بناء كسول وفرز خارج العرض وفك بمقاس العرض ومؤثرات خفيفة، مع توثيق رقمين قابلين للمقارنة.",
            en: "Measured diagnosis first, then fixes ordered by what repeats every frame: lazy building, sorting outside display, display-sized decoding, light effects, with two comparable numbers documented.",
          },
        },
      },
      {
        title: {
          ar: "ضيّق إعادة بناء شاشة عداد دون كسر سلوكها",
          en: "Narrow a counter screen's rebuilds without breaking behavior",
        },
        prompt: {
          ar: "شاشة قراءة فيها ترويسة ثابتة وقائمة فصول طويلة وعداد صفحات يتحدث كل ثانية بـ`setState` جذري يعيد بناء الكل. أعد الهيكلة بحيث يعاد بناء العداد فقط، مع الحفاظ على السلوك المرئي نفسه واختبار ودجت يثبته.",
          en: "A reading screen has a static header, a long chapter list, and a page counter updating every second via root setState rebuilding everything. Restructure so only the counter rebuilds, preserving identical visible behavior with a widget test proving it.",
        },
        requirements: {
          ar: [
            "الحالة المتغيرة معزولة في أصغر ودجت أو مستمع ضيق حول العداد.",
            "الأجزاء الثابتة `const` والقائمة لا يعاد بناؤها بتحديث العداد.",
            "السلوك المرئي مطابق: العداد يتحدث والقائمة والتمرير لا يتأثران.",
            "اختبار ودجت يتحقق من تحديث العداد وبقاء عناصر القائمة.",
          ],
          en: [
            "Changing state isolated in the smallest widget or a narrow listener around the counter.",
            "Static parts const, and the list not rebuilt by counter updates.",
            "Visible behavior identical: counter updates, list and scroll unaffected.",
            "A widget test verifying counter updates and list items persisting.",
          ],
        },
        hint: {
          ar: "انقل ملكية الحالة إلى ودجت العداد نفسها أو مرر `ValueNotifier` ومستمعه الضيق؛ الشاشة الأم تصبح ثابتة البنية.",
          en: "Move state ownership into the counter widget itself, or pass a ValueNotifier with its narrow listener; the parent screen becomes structurally static.",
        },
        solution: {
          language: "dart",
          code: `import 'dart:async';
import 'package:flutter/material.dart';

// The counter owns its changing state; the screen around it
// is const and never rebuilds for a ticking number.
class ReadingScreen extends StatelessWidget {
  const ReadingScreen({super.key, required this.chapters});

  final List<String> chapters;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Reading')),
      body: Column(
        children: [
          const ListTile(
            leading: Icon(Icons.menu_book),
            title: Text('Current book'),
          ),
          const PageCounter(),
          Expanded(
            child: ListView.builder(
              itemCount: chapters.length,
              itemBuilder: (context, index) =>
                  ListTile(title: Text(chapters[index])),
            ),
          ),
        ],
      ),
    );
  }
}

class PageCounter extends StatefulWidget {
  const PageCounter({super.key});

  @override
  State<PageCounter> createState() => _PageCounterState();
}

class _PageCounterState extends State<PageCounter> {
  int _pages = 0;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted) setState(() => _pages++);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Text('Pages read: \$_pages');
  }
}

// Widget test sketch:
// await tester.pumpWidget(MaterialApp(
//   home: ReadingScreen(chapters: ['One', 'Two'])));
// expect(find.text('Pages read: 0'), findsOneWidget);
// await tester.pump(const Duration(seconds: 2));
// expect(find.text('Pages read: 2'), findsOneWidget);
// expect(find.text('One'), findsOneWidget);`,
          explanation: {
            ar: "ملكية الحالة نزلت إلى العداد وحده فصارت الشاشة ثابتة البنية، والمؤقت يُحرَّر في `dispose`، واختبار الودجت يثبت تحديث العداد وبقاء القائمة.",
            en: "State ownership moved down to the counter alone, making the screen structurally static; the timer is disposed, and the widget test proves the counter updates while the list persists.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ميزانية الإطار رقم لا شعور: نحو 16.7 ميلي ثانية عند 60 هرتز وأقل عند معدلات أعلى، وكل تجاوز تقطيع مرئي.",
      "لا قياس في `Debug` ولا على محاكي ولا جهاز رائد فقط؛ الحقيقة `Profile` على جهاز حقيقي متوسط وسيناريو محدد.",
      "شخّص المرحلة المتجاوزة أولًا — بناء أم رسم — ثم أصلح بأداتها وقس قبل وبعد بتغيير واحد.",
      "`const` وتضييق إعادة البناء وحدود الرسم وقوائم كسولة وصور بمقاس العرض تعالج معظم تقطيع الإنتاج.",
      "حجم التطبيق وبدؤه أداء أيضًا: قس المكونات، واحذف الأثقل غير المستخدم، وأجّل العمل الثقيل لما بعد أول إطار.",
    ],
    takeawaysEn: [
      "The frame budget is a number, not a feeling: about 16.7 milliseconds at 60Hz and less at higher rates, and every overrun is visible jank.",
      "No measuring in debug, on emulators, or flagship-only; truth is profile mode on a real mid-spec device with a defined scenario.",
      "Diagnose the overrunning phase first—build or paint—then fix with its tool and measure before/after with one change.",
      "Const, narrowed rebuilds, repaint boundaries, lazy lists, and display-sized images treat most production jank.",
      "App size and startup are performance too: measure components, delete the heaviest unused, and defer heavy work until after the first frame.",
    ],
    glossary: [
      {
        term: "Frame Budget",
        definition: {
          ar: "الزمن المتاح لبناء إطار ورسمه قبل موعد عرضه، نحو 16.7 ميلي ثانية عند 60 هرتز.",
          en: "Time available to build and paint a frame before its display deadline, about 16.7 milliseconds at 60Hz.",
        },
      },
      {
        term: "Jank",
        definition: {
          ar: "تقطيع مرئي ناتج عن تجاوز عمل الإطار ميزانيته فسقوط إطارات من الحركة أو التمرير.",
          en: "Visible stutter from frame work overrunning its budget, dropping frames from motion or scrolling.",
        },
      },
      {
        term: "Profile Mode",
        definition: {
          ar: "وضع بناء محسّن قريب من الإصدار مع بقاء أدوات القياس متصلة؛ عليه تقاس حقيقة الأداء.",
          en: "An optimized build mode close to release with measurement tools still attached; performance truth is measured here.",
        },
      },
      {
        term: "RepaintBoundary",
        definition: {
          ar: "ودجت تعزل شجرتها في طبقة رسم مستقلة فلا يعاد رسم جيرانها عند تغيرها المتكرر.",
          en: "A widget isolating its subtree in its own paint layer so neighbors do not repaint on its frequent changes.",
        },
      },
      {
        term: "DevTools",
        definition: {
          ar: "أدوات قياس وتشخيص `Flutter` للأداء والودجت والذاكرة والشبكة أثناء التطوير والملف الشخصي.",
          en: "Flutter's measurement and diagnosis tools for performance, widgets, memory, and network in development and profile modes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-performance-profiling-demo.dart
// Pure Dart simulation: frame-time budget analysis, the same
// arithmetic DevTools frame charts visualize.
// Run: dart run flutter-performance-profiling-demo.dart

class FrameSample {
  const FrameSample(this.uiMs, this.rasterMs);
  final double uiMs;
  final double rasterMs;
  double get totalMs => uiMs + rasterMs;
}

void analyze(String label, List<FrameSample> frames, int hz) {
  final budget = 1000 / hz;
  final over = frames.where((f) => f.totalMs > budget).toList();
  final worst = frames
      .map((f) => f.totalMs)
      .reduce((a, b) => a > b ? a : b);
  final average =
      frames.map((f) => f.totalMs).reduce((a, b) => a + b) /
          frames.length;
  final uiBound = over.where((f) => f.uiMs >= f.rasterMs).length;
  print('\$label @ \${hz}Hz (budget '
      '\${budget.toStringAsFixed(1)}ms)');
  print('  frames: \${frames.length}, over budget: '
      '\${over.length} '
      '(\${(over.length / frames.length * 100).toStringAsFixed(1)}%)');
  print('  worst: \${worst.toStringAsFixed(1)}ms, '
      'average: \${average.toStringAsFixed(1)}ms');
  print('  over-budget frames UI-bound: \$uiBound, '
      'raster-bound: \${over.length - uiBound}');
}

void main() {
  // Before: root setState + original-size images + shadows.
  final before = <FrameSample>[
    for (var i = 0; i < 60; i++)
      FrameSample(6 + (i % 7) * 2.4, 5 + (i % 5) * 2.1),
  ];
  // After: narrow rebuilds, lazy list, display-size images.
  final after = <FrameSample>[
    for (var i = 0; i < 60; i++)
      FrameSample(2.5 + (i % 4) * 0.9, 3 + (i % 3) * 1.1),
  ];

  analyze('list scroll BEFORE', before, 60);
  analyze('list scroll AFTER ', after, 60);
  analyze('list scroll AFTER ', after, 120);
  print('Same work, tighter budget at 120Hz: measure on '
      'the refresh rates your users actually have.');
}`,
    quiz: [
      {
        questionAr:
          "مطور يرى تقطيعًا في وضع التصحيح على محاكي فيعيد كتابة شاشة كاملة، ثم يكتشف أنها كانت سليمة. ما القاعدة التي كسرها؟",
        questionEn:
          "A developer sees jank in debug mode on an emulator and rewrites a whole screen, then discovers it was healthy. Which rule did they break?",
        optionsAr: [
          "إعادة الكتابة يجب أن تكون بلغة أخرى",
          "المحاكي أسرع من الجهاز دائمًا فيخفي التقطيع",
          "لا قياس أداء في `Debug` ولا على محاكي؛ الحقيقة في `Profile` على جهاز حقيقي متوسط بسيناريو محدد وخط أساس",
          "التقطيع يعالج دائمًا بإضافة `const` فقط",
        ],
        optionsEn: [
          "Rewrites must be in another language",
          "Emulators are always faster than devices, hiding jank",
          "No performance measurement in debug or on emulators; truth is profile mode on a real mid-spec device with a defined scenario and baseline",
          "Jank is always fixed by adding const alone",
        ],
        answer: 2,
        explanationAr:
          "وضع التصحيح غير محسّن بطبيعته والمحاكي يشارك حاسوبك القوي، فقياسهما كاذب في الاتجاهين. البروتوكول الصادق ملف شخصي وجهاز حقيقي وسيناريو وخط أساس.",
        explanationEn:
          "Debug mode is unoptimized by nature and emulators share your powerful computer, so their measurement lies both ways. The honest protocol is profile mode, real device, scenario, and baseline.",
      },
      {
        questionAr:
          "مخطط الإطارات يظهر تجاوزات خيط رسم أثناء تمرير قائمة عناصرها بظلال كبيرة وقص معقد وصور أصلية المقاس، بينما خيط الواجهة سليم. ما الإصلاح المرتب؟",
        questionEn:
          "The frame chart shows raster-thread overruns while scrolling a list whose items have large shadows, complex clipping, and original-size images, while the UI thread is healthy. What is the ordered fix?",
        optionsAr: [
          "نقل الفرز خارج `build` فقط",
          "إضافة متحكمات حركة للعناصر",
          "تكبير حجم العناصر حتى تقل مرات رسمها",
          "تخفيف مؤثرات العنصر الغالية وفك الصور بمقاس العرض وعزل حدود رسم حيث يلزم، ثم إعادة القياس بالسيناريو نفسه",
        ],
        optionsEn: [
          "Only move sorting out of build",
          "Add animation controllers to the items",
          "Enlarge items so they paint less often",
          "Lighten expensive item effects, decode images at display size, and isolate repaint boundaries where needed, then re-measure with the same scenario",
        ],
        answer: 3,
        explanationAr:
          "تجاوز خيط الرسم يشير لمؤثرات وصور غالية لا لشيفرة بناء؛ عالج مرحلة الرسم بأدواتها وقس قبل وبعد، ولا تصلح مرحلة سليمة.",
        explanationEn:
          "Raster overruns point to expensive effects and images, not build code; treat the paint phase with its tools, measure before and after, and do not fix a healthy phase.",
      },
      {
        questionAr:
          "عداد يتحدث كل ثانية بـ`setState` في جذر شاشة فيها قائمة طويلة، فيتقطع التمرير مع كل نبضة. ما الإصلاح الأدق؟",
        questionEn:
          "A counter updates every second via setState at the root of a screen containing a long list, so scrolling stutters with every tick. What is the most precise fix?",
        optionsAr: [
          "عزل حالة العداد في أصغر ودجت أو مستمع ضيق حول نصه فقط، وجعل بقية الشاشة ثابتة و`const` حيث أمكن",
          "إيقاف العداد نهائيًا",
          "جعل القائمة أقصر بحذف عناصرها",
          "زيادة مدة النبضة إلى دقيقة",
        ],
        optionsEn: [
          "Isolate counter state in the smallest widget or a narrow listener around its text only, making the rest of the screen static and const where possible",
          "Stop the counter entirely",
          "Shorten the list by deleting its items",
          "Increase the tick period to a minute",
        ],
        answer: 0,
        explanationAr:
          "المشكلة اتساع إعادة البناء لا وجود العداد؛ تضييق النطاق يعيد بناء النص المتغير وحده ويترك القائمة والتمرير بلا مساس.",
        explanationEn:
          "The problem is rebuild width, not the counter's existence; narrowing scope rebuilds only the changing text and leaves list and scrolling untouched.",
      },
      {
        questionAr:
          "فريق يريد خفض حجم التطبيق فيحذف حزمًا وأصولًا عشوائيًا دون قياس، فينكسر خط عربي وتختفي أيقونات. ما المنهج الصحيح؟",
        questionEn:
          "A team wants to shrink the app and deletes packages and assets randomly without measuring, breaking an Arabic font and losing icons. What is the correct method?",
        optionsAr: [
          "حذف المزيد حتى يصغر الحجم بما يكفي",
          "قياس مكونات حزمة الإصدار أولًا، ومعالجة الأثقل غير المستخدم فعلًا بتغيير واحد مفهوم، وتسجيل الحجم قبل وبعد والتحقق من الميزات المتأثرة",
          "إبقاء كل شيء لأن الحجم لا يهم المستخدمين",
          "ضغط ملف التطبيق النهائي بأداة خارجية",
        ],
        optionsEn: [
          "Delete more until the size is small enough",
          "Measure release bundle components first, treat the heaviest genuinely unused part with one understood change, record size before and after, and verify affected features",
          "Keep everything because size does not matter to users",
          "Compress the final app file with an external tool",
        ],
        answer: 1,
        explanationAr:
          "حجم التطبيق يقاس مكونات ويعالج أثقلها غير المستخدم بتغيير مفهوم موثق الرقمين، لا بحمية عشوائية تكسر ميزات صامتة كما حدث للخط والأيقونات.",
        explanationEn:
          "App size is measured by components and treated at its heaviest genuinely unused part with one understood, two-number-documented change, not a random diet silently breaking features like the font and icons.",
      },
    ],
  },
  {
    slug: "flutter-flavors-environments",
    titleAr:
      "نكهات `Flutter` وبيئاته: `Flavors` و`--dart-define` وأسرار لا تسكن التطبيق أبدًا",
    titleEn:
      "Flutter flavors and environments: flavors, --dart-define, and secrets that must never live in the app",
    summaryAr:
      "الدرس الرابع في وحدة إنتاج `Flutter`، بعد وحدتين في المسار الموجّه ودروس الحركة والقنوات والأداء. التطبيق الإنتاجي لا يعيش في بيئة واحدة: تطوير محلي، وبيئة تجريبية (`Staging`) تشبه الإنتاج، وإنتاج حقيقي بمستخدمين وبيانات حقيقية، ولكل بيئة خادمها ومفاتيحها واسمها وأيقونتها أحيانًا. نتعلم بناء ذلك بنكهات (`Flavors`) أصلية في `Android` و`iOS` تقترن بنقاط دخول `Dart` متعددة، أو ببديل أخف عبر `--dart-define` لحقن إعدادات وقت البناء، ونفرّق بدقة بين إعداد عام يجوز شحنه داخل التطبيق وسر حقيقي لا يجوز أبدًا لأن أي تطبيق موزع قابل للفك والقراءة. ونختم بأعلام ميزات (`Feature Flags`) تطلق تدريجيًا وتطفئ عند الحوادث دون إصدار جديد.",
    summaryEn:
      "The fourth lesson of Flutter's production unit, after two units in the guided path and the motion, channels, and performance lessons. A production app does not live in one environment: local development, a staging environment resembling production, and real production with real users and data, each with its own server, keys, and sometimes name and icon. We learn to build this with native flavors on Android and iOS paired with multiple Dart entry points, or a lighter alternative via --dart-define injecting build-time configuration, and we distinguish precisely between public configuration that may ship inside the app and a real secret that never may, because any distributed app can be unpacked and read. We close with feature flags that roll out gradually and switch off during incidents without a new release.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/deployment/flavors",
    prerequisitesAr: [
      "إتمام وحدتي `Flutter` الأولى والثانية في المسار الموجّه ودروس هذه الوحدة الثلاثة السابقة.",
      "فهم أن بناء الإصدار ينتج حزمة موزعة يستطيع أي شخص فكها وقراءة ما فيها من نصوص وموارد.",
      "معرفة أساسية بملفات إعداد `Android` و`iOS` من درس القنوات والأذونات في هذه الوحدة.",
    ],
    prerequisitesEn: [
      "Flutter Units 1 and 2 completed in the guided path, plus this unit's three previous lessons.",
      "Understanding that a release build produces a distributed bundle anyone can unpack and read for strings and resources inside.",
      "Basic knowledge of Android and iOS configuration files from this unit's channels and permissions lesson.",
    ],
    objectivesAr: [
      "تصميم بيئات تطوير وتجريب وإنتاج منفصلة الخوادم والبيانات، ومنع اختبار أي شيء على بيانات إنتاج حقيقية.",
      "بناء نكهات أصلية بهوية تطبيق واسم وأيقونة لكل بيئة مقترنة بنقاط دخول `Dart` واضحة.",
      "حقن إعدادات وقت البناء بـ`--dart-define` وقراءتها بثوابت `String.fromEnvironment` موثقة.",
      "التمييز الحاسم بين إعداد عام يوزع مع التطبيق وسر خادم لا يسكن التطبيق أبدًا مهما أخفي.",
      "استخدام أعلام ميزات لإطلاق تدريجي وإطفاء طارئ، مع تنظيف الأعلام المنتهية بدل تراكمها دينًا.",
    ],
    objectivesEn: [
      "Design development, staging, and production environments with separate servers and data, never testing on real production data.",
      "Build native flavors with per-environment app identity, name, and icon paired with clear Dart entry points.",
      "Inject build-time configuration with --dart-define and read it via documented String.fromEnvironment constants.",
      "Distinguish decisively between public configuration distributed with the app and a server secret that never lives in the app however hidden.",
      "Use feature flags for gradual rollout and emergency shutoff, cleaning up expired flags instead of accumulating debt.",
    ],
    explanationAr: [
      "لماذا بيئات متعددة أصلًا؟ لأن الخلط بينها ينتج أخطاء إنتاجية مؤلمة ومشهورة: مطور يختبر حذف حساب على خادم الإنتاج، أو إصدار تجريبي يرسل إشعارات لمستخدمين حقيقيين، أو تطبيق متجر يشير إلى خادم تطوير فيسقط عند أول مستخدم. **البيئة** (`Environment`) حزمة متماسكة: خادم واجهات، وقاعدة بيانات، ومفاتيح خدمات، وإعدادات إشعارات وتحليلات، وكلها منفصلة تمامًا بين التطوير والتجريب والإنتاج. بيئة التجريب (`Staging`) تشبه الإنتاج في البنية والإعداد قدر الإمكان لكن ببيانات وهمية ومستخدمين داخليين، فتكون آخر محطة تحقق قبل المستخدمين الحقيقيين. والقاعدة التي لا تكسر: لا اختبار ولا تجريب على بيانات إنتاج حقيقية أبدًا، مهما بدا الأمر سريعًا ومغريًا؛ خطأ واحد هناك يمس أناسًا حقيقيين وثقة لا تستعاد بسهولة.",
      "في `Flutter` مستويان لبناء البيئات يختار بينهما بحسب الحاجة. **النكهات** (`Flavors`) إعداد أصلي: نكهات منتج في `Gradle` لـ`Android` ومخططات وإعدادات بناء في `Xcode` لـ`iOS`، تمنح كل بيئة معرّف تطبيق (`Application ID`/`Bundle ID`) واسمًا وأيقونة مختلفة، فيثبّت المطور نسخ التطوير والتجريب والإنتاج جنبًا إلى جنب على جهاز واحد ويميزها بصريًا، وتقترن عادة بنقاط دخول `Dart` متعددة (`main_dev.dart` و`main_prod.dart`) تحقن إعداد البيئة عند الإقلاع. كلفتها تعقيد إعداد أصلي يجب صيانته مع كل ترقية أدوات. أما **`--dart-define`** فبديل أخف: تمرر قيمًا وقت البناء من سطر الأوامر أو خط الأنابيب وتقرأها في `Dart` بثوابت بيئة، فتتغير عناوين الخوادم وأعلام الميزات دون نكهات أصلية، لكن هوية التطبيق واسمها يبقيان واحدًا فلا تتعايش النسخ على جهاز واحد. كثير من الفرق تجمعهما: نكهات للهوية و`--dart-define` للقيم.",
      "أخطر فقرة في الدرس: **لا سر في التطبيق أبدًا**. أي قيمة تشحن داخل حزمة موزعة — نص في شيفرة، أو مورد، أو قيمة `--dart-define`، أو ملف إعداد مضمن — يستطيع أي شخص استخراجها بفك الحزمة وقراءة النصوص، والتعتيم (`Obfuscation`) يصعّب القراءة ولا يمنعها. لذلك فرّق بدقة: **إعداد عام** يجوز شحنه لأنه ليس سرًا بطبيعته — عنوان خادم الواجهات، ومعرّف مشروع تحليلات عام، ومفتاح نشر (`Publishable Key`) مصمم للعميل بصلاحيات مقيدة خادميًا. و**سر حقيقي** لا يسكن التطبيق مطلقًا — مفتاح خادم بصلاحيات كاملة، وكلمة مرور قاعدة بيانات، وسر توقيع، ومفتاح خدمة مدفوعة غير مقيد — مكانه خادمك وحده، ويصل إليه التطبيق عبر واجهتك المصادقة والمخولة، لا مباشرة. من يضع سر خادم في تطبيق جوال فقد نشره للعالم مع أول تنزيل، وكل إخفاء لاحق تجميل لا أمن.",
      "وأخيرًا **أعلام الميزات** (`Feature Flags`): مفاتيح تحكم تشغّل ميزة أو تطفئها دون إصدار جديد، إما بقيم وقت بناء لبيئات مختلفة، أو — وهو الأقوى إنتاجيًا — بإعداد خادمي يجلبه التطبيق فيطلق الميزة تدريجيًا لنسبة مستخدمين ويطفئها فورًا عند حادث. علم جيد له مالك وتاريخ انتهاء وخطة تنظيف؛ علم بلا مالك يتراكم حتى تصبح شيفرتك متاهة شروط لا يعرف أحد أيها حي. واربط الأعلام بالبيئات بوعي: ميزة تجريبية مفعلة في التجريب ومطفأة في الإنتاج حتى تنضج، ومسار إطفاء طارئ مختبر قبل أن تحتاجه في حادث حقيقي الساعة الثالثة فجرًا. بيئات منفصلة وأسرار خادمية وأعلام منضبطة هي الفرق بين تطبيق هواية ونظام إنتاجي يثق به فريق ومستخدمون.",
    ],
    explanationEn: [
      "Why multiple environments at all? Because mixing them produces painful, famous production errors: a developer testing account deletion on the production server, a test build sending notifications to real users, or a store app pointing at a development server and falling over for the first user. An **environment** is a coherent bundle: API server, database, service keys, notification and analytics settings, all completely separate across development, staging, and production. Staging resembles production in structure and configuration as closely as possible but with fake data and internal users, making it the last verification stop before real users. And the unbreakable rule: never test or experiment on real production data, however quick and tempting it seems; one mistake there touches real people and trust not easily regained.",
      "Flutter has two levels for building environments, chosen by need. **Flavors** are native configuration: product flavors in Gradle for Android and schemes and build configurations in Xcode for iOS, giving each environment a different application/bundle ID, name, and icon, so a developer installs development, staging, and production side by side on one device and distinguishes them visually, usually paired with multiple Dart entry points (main_dev.dart and main_prod.dart) injecting environment configuration at startup. Their cost is native configuration complexity maintained through every tool upgrade. **--dart-define** is a lighter alternative: pass values at build time from the command line or pipeline and read them in Dart as environment constants, changing server addresses and feature flags without native flavors, but app identity and name stay one, so builds cannot coexist on one device. Many teams combine both: flavors for identity, --dart-define for values.",
      "The lesson's most dangerous paragraph: **no secret in the app, ever**. Any value shipped inside a distributed bundle—a string in code, a resource, a --dart-define value, an embedded configuration file—anyone can extract by unpacking the bundle and reading strings, and obfuscation makes reading harder, not impossible. So distinguish precisely: **public configuration** may ship because it is not secret by nature—an API server address, a public analytics project identifier, a publishable key designed for clients with server-restricted permissions. A **real secret** never lives in the app at all—a full-permission server key, a database password, a signing secret, an unrestricted paid-service key—its place is your server alone, reached by the app through your authenticated, authorized API, never directly. Whoever puts a server secret in a mobile app has published it to the world with the first download, and every later hiding is cosmetics, not security.",
      "Finally **feature flags**: switches turning a feature on or off without a new release, either as build-time values per environment or—stronger in production—as server configuration the app fetches, rolling the feature out gradually to a percentage of users and switching it off instantly during an incident. A good flag has an owner, an expiry date, and a cleanup plan; an ownerless flag accumulates until your code is a maze of conditions nobody knows which are alive. Tie flags to environments consciously: an experimental feature on in staging and off in production until mature, and an emergency shutoff path tested before you need it in a real incident at three in the morning. Separate environments, server-side secrets, and disciplined flags are the difference between a hobby app and a production system a team and users trust.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد بيئة واحد موثق: نقاط دخول وحقن عند الإقلاع",
          en: "One documented environment configuration: entry points and startup injection",
        },
        paragraphs: {
          ar: [
            "مهما اخترت نكهات أو تعريفات بناء، اجعل إعداد البيئة كائنًا واحدًا صريحًا يبنى عند الإقلاع ويمرر لبقية التطبيق، لا متغيرات عالمية متناثرة تقرأ من كل مكان. كائن `AppConfig` يحمل اسم البيئة وعنوان الواجهات وأعلام الميزات الافتراضية، وتبنيه نقطة دخول كل بيئة — `main_dev.dart` و`main_staging.dart` و`main_prod.dart` — ثم تستدعي دالة إقلاع مشتركة واحدة، فلا تتكرر منطق التهيئة ثلاث مرات وينحرف. واعرض اسم البيئة بوضوح في نسخ غير الإنتاج — شريط أو اسم تطبيق مختلف — حتى لا يختبر أحد وهو يظن نفسه في بيئة أخرى؛ أكثر حوادث البيئات سببها إنسان لم يعرف أين هو، لا شيفرة خاطئة.",
            "ووثّق مصفوفة البيئات في ملف واحد يقرأه كل عضو جديد: لكل بيئة خادمها ومعرّف تطبيقها واسمها وكيف تبنى وكيف تثبت ومن يملك مفاتيحها. مصفوفة موثقة تمنع أسئلة متكررة وأخطاء إعداد صامتة، وتجعل مراجعة إصدار الإنتاج فحصًا سريعًا: هل يشير هذا البناء فعلًا إلى إنتاج؟ هل اسمه وأيقونته نسخة المتجر؟ المثال كائن إعداد ونقاط دخول ثلاث ودالة إقلاع مشتركة، وهو هيكل يصلح مع النكهات وبدونها.",
          ],
          en: [
            "Whichever you choose, flavors or build defines, make environment configuration one explicit object built at startup and passed to the rest of the app, not scattered globals read from everywhere. An AppConfig object carries environment name, API address, and default feature flags, built by each environment's entry point—main_dev.dart, main_staging.dart, main_prod.dart—then calling one shared bootstrap function, so initialization logic is not triplicated and drifting. Display the environment name clearly in non-production builds—a banner or different app name—so nobody tests believing they are elsewhere; most environment incidents are caused by a human not knowing where they are, not by wrong code.",
            "Document the environment matrix in one file every new member reads: for each environment its server, application ID, name, how it is built and installed, and who owns its keys. A documented matrix prevents repeated questions and silent configuration errors, and makes production release review a quick check: does this build really point at production? Are its name and icon the store version? The example is a configuration object, three entry points, and a shared bootstrap, a structure working with or without flavors.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// app_config.dart - one explicit config object per build.
enum AppEnvironment { dev, staging, prod }

class AppConfig {
  const AppConfig({
    required this.environment,
    required this.apiBaseUrl,
    required this.enableExperimentalReader,
  });

  final AppEnvironment environment;
  final String apiBaseUrl; // public configuration, not a secret
  final bool enableExperimentalReader;

  bool get isProduction => environment == AppEnvironment.prod;

  static const dev = AppConfig(
    environment: AppEnvironment.dev,
    apiBaseUrl: 'https://dev-api.example.com',
    enableExperimentalReader: true,
  );

  static const staging = AppConfig(
    environment: AppEnvironment.staging,
    apiBaseUrl: 'https://staging-api.example.com',
    enableExperimentalReader: true,
  );

  static const prod = AppConfig(
    environment: AppEnvironment.prod,
    apiBaseUrl: 'https://api.example.com',
    enableExperimentalReader: false,
  );
}

// main_dev.dart / main_staging.dart / main_prod.dart:
//   void main() => bootstrap(AppConfig.dev);
//   void main() => bootstrap(AppConfig.staging);
//   void main() => bootstrap(AppConfig.prod);
//
// bootstrap() is shared: initialize services with the
// config, show an environment banner outside production,
// then runApp. Initialization logic exists exactly once.
//
// Run examples:
//   flutter run -t lib/main_dev.dart --flavor dev
//   flutter run -t lib/main_prod.dart --flavor prod
//   flutter build appbundle -t lib/main_prod.dart
//       --flavor prod --release`,
          explanation: {
            ar: "كائن إعداد واحد لكل بيئة تبنيه نقطة دخولها وتستهلكه دالة إقلاع مشتركة، فلا منطق مكرر ولا متغيرات عالمية، واسم البيئة ظاهر خارج الإنتاج.",
            en: "One configuration object per environment built by its entry point and consumed by a shared bootstrap, so no duplicated logic or globals, with the environment name visible outside production.",
          },
          expectedOutput: `// Dev build shows a DEV banner and talks to dev-api.
// Staging mirrors production structure with fake data.
// Prod build has no banner and points at api.example.com.
// All three can coexist on one device with flavors.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا اختبار على بيانات إنتاج حقيقية أبدًا",
            en: "Warning: never test on real production data",
          },
          body: {
            ar: "مهما ضاق الوقت، حساب اختبار على خادم الإنتاج أو حذف تجريبي في قاعدة حقيقية مخاطرة تمس مستخدمين حقيقيين وثقة لا تستعاد. بيئة تجريب ببيانات وهمية هي مكان كل تجريب، وصلاحيات الإنتاج أضيق ما يمكن وبأيد محدودة.",
            en: "However tight time is, a test account on the production server or an experimental deletion in a real database risks real users and unrecoverable trust. A staging environment with fake data is where all experimentation belongs, and production access is as narrow as possible in few hands.",
          },
        },
      },
      {
        title: {
          ar: "`--dart-define` للإعداد العام، والأسرار للخادم وحده",
          en: "--dart-define for public configuration; secrets for the server alone",
        },
        paragraphs: {
          ar: [
            "حقن وقت البناء بـ`--dart-define` مناسب لقيم تتغير بين البناءات دون تغيير شيفرة: عنوان واجهات، اسم بيئة، علم ميزة افتراضي، معرّف مشروع عام. تمررها من سطر الأوامر أو متغيرات خط أنابيب، وتقرأها في `Dart` بثوابت `String.fromEnvironment` و`bool.fromEnvironment` مع قيم افتراضية آمنة عند غيابها، وتوثق كل مفتاح ومعناه وقيمه المسموحة في ملف إعداد واحد. لكن افهم طبيعتها بدقة: القيمة المحقونة تصبح جزءًا من الحزمة الموزعة قابلة للاستخراج كأي نص، فهي وسيلة إعداد لا خزنة أسرار. ملف تعريفات منفصل لكل بيئة يمرر بـ`--dart-define-from-file` ينظم القيم ويمنع أخطاء سطر أوامر طويل، بشرط ألا يحتوي أسرارًا حقيقية وأن يراجع ما يدخل مستودع الشيفرة منه.",
            "التمييز العملي يختبر بسؤال واحد: لو قرأ غريب هذه القيمة غدًا، ما الضرر؟ عنوان خادمك معروف أصلًا من حركة الشبكة، ومفتاح نشر مقيد الصلاحيات مصمم للعميل، فلا ضرر جوهري. أما مفتاح خادم كامل الصلاحيات فيعني أن الغريب صار خادمك: يقرأ بيانات كل المستخدمين أو ينفق من حسابك. الحل المعماري ثابت: التطبيق يخاطب واجهتك أنت بمصادقة مستخدم وتخويل خادمي، وخادمك وحده يحمل أسرار الخدمات الخارجية ويستدعيها نيابة عنه بعد التحقق. وإن تسرب سر إلى بناء موزع يومًا فاعتبره منشورًا: دوّره فورًا من جهة الخدمة، ولا تكتف بحذفه من الإصدار التالي لأن النسخ القديمة باقية بأيدي الناس.",
          ],
          en: [
            "Build-time injection with --dart-define suits values changing between builds without code changes: API address, environment name, default feature flag, public project identifier. Pass them from the command line or pipeline variables, read them in Dart via String.fromEnvironment and bool.fromEnvironment constants with safe defaults when absent, and document every key, its meaning, and allowed values in one configuration file. But understand their nature precisely: an injected value becomes part of the distributed bundle, extractable like any string, so it is a configuration mechanism, not a secret vault. A separate defines file per environment passed with --dart-define-from-file organizes values and prevents long-command errors, provided it contains no real secrets and what enters the code repository is reviewed.",
            "The practical distinction is tested by one question: if a stranger read this value tomorrow, what is the harm? Your server address is already known from network traffic, and a permission-restricted publishable key is designed for clients, so no essential harm. A full-permission server key means the stranger became your server: reading every user's data or spending from your account. The architectural solution is fixed: the app talks to your own API with user authentication and server authorization, and your server alone holds external-service secrets and calls them on its behalf after verification. If a secret ever leaks into a distributed build, treat it as published: rotate it immediately at the service, and do not merely delete it from the next release because old copies remain in people's hands.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// build_config.dart
// Public build-time configuration ONLY. Every value here
// ships inside the distributed bundle and can be extracted
// by anyone; none of it may be a real secret.
//
// Keys (documented contract with the build pipeline):
//   API_BASE_URL   e.g. https://api.example.com
//   ENVIRONMENT    dev | staging | prod
//   NEW_READER     true | false (default feature flag)
class BuildConfig {
  static const apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'https://dev-api.example.com',
  );

  static const environment = String.fromEnvironment(
    'ENVIRONMENT',
    defaultValue: 'dev',
  );

  static const newReaderEnabled = bool.fromEnvironment(
    'NEW_READER',
    defaultValue: false,
  );

  static bool get isProduction => environment == 'prod';
}

// Build examples:
//   flutter build appbundle --release \\
//     --dart-define=ENVIRONMENT=prod \\
//     --dart-define=API_BASE_URL=https://api.example.com
//
//   flutter build appbundle --release \\
//     --dart-define-from-file=config/prod.json
//
// NEVER pass through --dart-define:
//   server API keys, database passwords, signing secrets,
//   unrestricted paid-service keys. Those live on your
//   server; the app reaches them only via your own
//   authenticated, authorized API.`,
          explanation: {
            ar: "مفاتيح إعداد عام موثقة بقيم افتراضية آمنة تقرأ بثوابت بيئة، وتحذير صريح أن المحقون جزء من الحزمة القابلة للفك فلا أسرار فيه أبدًا.",
            en: "Documented public configuration keys with safe defaults read as environment constants, with an explicit warning that injected values are part of the unpackable bundle, so no secrets ever belong there.",
          },
          expectedOutput: `// Prod build talks to https://api.example.com with
// ENVIRONMENT=prod; a build missing defines falls back
// to dev defaults instead of crashing or hitting prod.
// No server secret exists anywhere in the bundle.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أين تسكن كل قيمة؟",
            en: "Decision table: where does each value live?",
          },
          headers: {
            ar: ["القيمة", "مكانها الصحيح", "لماذا"],
            en: ["Value", "Its correct home", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عنوان خادم الواجهات لكل بيئة",
                "إعداد تطبيق عبر نكهة أو `--dart-define`",
                "معروف من حركة الشبكة أصلًا وليس سرًا",
              ],
              cellsEn: [
                "API server address per environment",
                "App configuration via flavor or --dart-define",
                "Already known from network traffic; not a secret",
              ],
            },
            {
              cellsAr: [
                "مفتاح نشر مقيد الصلاحيات للعميل",
                "داخل التطبيق مع قيود خادمية صارمة",
                "مصمم للعميل بصلاحيات لا تتجاوز حاجته",
              ],
              cellsEn: [
                "Permission-restricted publishable client key",
                "Inside the app with strict server-side restrictions",
                "Designed for clients with least-necessary permissions",
              ],
            },
            {
              cellsAr: [
                "مفتاح خادم كامل الصلاحيات لخدمة خارجية",
                "خادمك وحده، والتطبيق عبر واجهتك المصادقة",
                "من يقرأه يصبح خادمك بكل صلاحياته",
              ],
              cellsEn: [
                "Full-permission server key for an external service",
                "Your server alone; the app via your authenticated API",
                "Whoever reads it becomes your server with all its powers",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور قاعدة بيانات أو سر توقيع",
                "إدارة أسرار الخادم وبيئة تشغيله فقط",
                "تسربه اختراق كامل لا يصلحه حذف لاحق",
              ],
              cellsEn: [
                "Database password or signing secret",
                "Server secret management and runtime only",
                "Its leak is total compromise no later deletion fixes",
              ],
            },
            {
              cellsAr: [
                "علم ميزة يطفأ عند حادث دون إصدار",
                "إعداد خادمي يجلبه التطبيق ويخزنه مؤقتًا",
                "تحكم فوري وإطلاق تدريجي بنسبة مستخدمين",
              ],
              cellsEn: [
                "Feature flag switched off in an incident without release",
                "Server configuration the app fetches and caches",
                "Instant control and gradual percentage rollout",
              ],
            },
            {
              cellsAr: [
                "اسم وأيقونة ومعرّف نسخة التجريب",
                "نكهة أصلية بهوية تطبيق مستقلة",
                "تعايش النسخ على جهاز واحد وتمييز بصري",
              ],
              cellsEn: [
                "Staging build name, icon, and application ID",
                "Native flavor with independent app identity",
                "Builds coexist on one device, visually distinct",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التعتيم يصعّب القراءة ولا يصنع سرًا",
            en: "Security: obfuscation hinders reading; it does not create a secret",
          },
          body: {
            ar: "تعتيم الشيفرة وتقسيم النصوص وتشفيرها بمفتاح داخل التطبيق نفسه كلها تأخير قراءة لا منعها، لأن المفتاح والشيفرة بأيدي من يفك الحزمة. السر الحقيقي الوحيد الآمن هو ما لم يشحن أصلًا وبقي على خادمك.",
            en: "Code obfuscation, string splitting, and encrypting with a key inside the app itself all delay reading rather than prevent it, because key and code are in the unpacker's hands. The only safe real secret is one never shipped, remaining on your server.",
          },
        },
      },
      {
        title: {
          ar: "أعلام ميزات منضبطة: إطلاق تدريجي وإطفاء طارئ وتنظيف",
          en: "Disciplined feature flags: gradual rollout, emergency shutoff, and cleanup",
        },
        paragraphs: {
          ar: [
            "علم الميزة الجيد أداة إدارة مخاطرة: تطلق ميزة جديدة لنسبة صغيرة من المستخدمين، وتراقب أخطاءها وقياساتها، ثم توسع أو تطفئ فورًا إن ساءت، كل ذلك دون انتظار مراجعة متجر وإصدار جديد. إعداد خادمي يجلبه التطبيق عند الإقلاع ويخزنه مؤقتًا ليعمل دون شبكة، مع قيم افتراضية آمنة عند فشل الجلب — عادة إطفاء التجريبي وتشغيل المستقر — هو النمط الإنتاجي. واربط العلم ببيئة وهوية مستخدم بثبات، فلا تتقلب الميزة على المستخدم نفسه بين جلستين، واجعل قرار الإطلاق قابلًا للقياس: أي نسبة، وأي مؤشر نجاح، وأي عتبة إطفاء.",
            "لكن كل علم دين مستقبلي: فرع شرطي في الشيفرة ومسارا سلوك يجب اختبارهما. الانضباط ثلاثي: لكل علم مالك مسؤول وتاريخ انتهاء متوقع يكتبان عند إنشائه، وبعد اكتمال الإطلاق واستقرار الميزة يحذف العلم وفرعه الميت في مهمة تنظيف مجدولة لا مؤجلة للأبد، وعدد الأعلام الحية يراجع دوريًا كما تراجع الديون. علم بلا مالك منذ عامين لا يعرف أحد أثر حذفه هو مخاطرة بحد ذاته. واختبر مسار الإطفاء الطارئ قبل الحاجة: علم يطفئ ميزة مكسورة يجب أن يعمل فعلًا حين يضغط في حادث، لا أن يكتشف عطله وقتها.",
          ],
          en: [
            "A good feature flag is a risk-management tool: release a new feature to a small percentage of users, watch its errors and metrics, then expand or switch off immediately if it goes wrong, all without waiting for store review and a new release. Server configuration fetched at startup and cached to work offline, with safe defaults when fetching fails—usually experimental off, stable on—is the production pattern. Bind the flag stably to environment and user identity so the feature does not flip for the same user between sessions, and make the rollout decision measurable: what percentage, what success indicator, what shutoff threshold.",
            "But every flag is future debt: a conditional branch in code and two behavior paths to test. Discipline is threefold: every flag has a responsible owner and expected expiry written at creation; after rollout completes and the feature stabilizes, the flag and its dead branch are deleted in a scheduled cleanup task, not postponed forever; and the count of live flags is reviewed periodically like debt. An ownerless two-year-old flag whose deletion impact nobody knows is itself a risk. And test the emergency shutoff path before needing it: a flag switching off a broken feature must actually work when pressed during an incident, not be discovered broken then.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// feature_flags.dart
// Server-driven flags with safe offline defaults.
// Every flag: owner + expiry + cleanup task at creation.
class FeatureFlags {
  const FeatureFlags({
    required this.newReader,
    required this.offlineDownloads,
  });

  final bool newReader;
  final bool offlineDownloads;

  // Safe defaults when fetch fails or first launch offline:
  // experimental OFF, stable ON. Never default a risky
  // feature to enabled.
  static const safeDefaults = FeatureFlags(
    newReader: false,
    offlineDownloads: true,
  );

  factory FeatureFlags.fromJson(Map<String, dynamic> json) {
    return FeatureFlags(
      newReader: json['new_reader'] as bool? ?? false,
      offlineDownloads:
          json['offline_downloads'] as bool? ?? true,
    );
  }
}

// Flag registry (keep beside the code, review quarterly):
//   new_reader        owner: reader-team  expires: 2027-03
//     rollout: 5% -> 25% -> 100%, shutoff if crash rate
//     rises above baseline; delete flag + old reader after
//     2 stable weeks at 100%.
//   offline_downloads owner: platform     expires: stable
//     emergency shutoff if storage bugs appear in prod.
//
// Rules:
// - Bind rollout bucketing to stable user identity so a
//   feature never flips for the same user between sessions.
// - Test the emergency shutoff path before you need it.
// - An ownerless expired flag is debt: schedule its removal.`,
          explanation: {
            ar: "أعلام خادمية بقيم افتراضية آمنة عند فشل الجلب، وسجل مالك وانتهاء وإطلاق تدريجي وعتبة إطفاء وتنظيف مجدول، لا مفاتيح منسية تتراكم.",
            en: "Server-driven flags with safe defaults on fetch failure, and a registry of owner, expiry, gradual rollout, shutoff threshold, and scheduled cleanup—not forgotten accumulating switches.",
          },
          expectedOutput: `// New reader reaches 5% of users; metrics watched.
// Crash rise -> flag off server-side, feature disappears
// without a store release. After stable 100%, flag and
// old code path are deleted in the cleanup task.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افتراضي آمن عند غياب الإعداد الخادمي",
            en: "Tip: a safe default when server configuration is absent",
          },
          body: {
            ar: "أول تشغيل دون شبكة أو فشل جلب أعلام يجب ألا يشغّل ميزة تجريبية خطرة افتراضيًا. اجعل الافتراضي إطفاء التجريبي وتشغيل المستقر، وخزّن آخر إعداد ناجح ليعمل التطبيق دون اتصال بسلوك معروف.",
            en: "First launch offline or a failed flag fetch must not enable a risky experimental feature by default. Default experimental off and stable on, and cache the last successful configuration so the app behaves predictably offline.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "سر خادم مخفي داخل التطبيق بتشفير محلي",
          en: "A server secret hidden inside the app with local encryption",
        },
        body: {
          ar: "تشفير سر بمفتاح موجود في الحزمة نفسها تأخير قراءة لا حماية؛ من يفك الحزمة يملك النص المشفر والمفتاح وشيفرة الفك معًا. انقل السر إلى خادمك واجعل التطبيق يصل عبر واجهتك المصادقة، ودوّر أي سر سبق شحنه فورًا.",
          en: "Encrypting a secret with a key inside the same bundle delays reading, not protects; whoever unpacks it holds ciphertext, key, and decryption code together. Move the secret to your server, let the app reach it via your authenticated API, and rotate any previously shipped secret immediately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بناء إنتاج يشير إلى خادم تجريب أو العكس",
          en: "A production build pointing at staging, or the reverse",
        },
        body: {
          ar: "خطأ إعداد واحد يجعل نسخة المتجر تتكلم مع بيئة وهمية أو نسخة تجريب تمس بيانات حقيقية. شريط بيئة ظاهر خارج الإنتاج، ومصفوفة بيئات موثقة، وفحص إصدار صريح لعنوان الخادم واسم التطبيق قبل الرفع للمتجر.",
          en: "One configuration mistake makes the store build talk to a fake environment or a test build touch real data. A visible environment banner outside production, a documented environment matrix, and an explicit release check of server address and app name before store upload.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "أعلام ميزات منسية تتحول متاهة شروط",
          en: "Forgotten feature flags becoming a condition maze",
        },
        body: {
          ar: "كل علم بلا مالك وانتهاء يبقى فرعًا حيًا في الشيفرة ومسار اختبار إضافيًا، حتى لا يعرف أحد أي سلوك يراه المستخدمون فعلًا. سجل مالك وانتهاء عند الإنشاء، وتنظيف مجدول بعد استقرار الإطلاق، ومراجعة دورية لعدد الأعلام الحية.",
          en: "Every ownerless, expiry-less flag remains a live code branch and extra test path until nobody knows which behavior users actually see. Register owner and expiry at creation, schedule cleanup after rollout stabilizes, and review live-flag count periodically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم مصفوفة بيئات لتطبيق قراءة بثلاث نسخ متعايشة",
          en: "Design an environment matrix for a reading app with three coexisting builds",
        },
        prompt: {
          ar: "فريق تطبيق قراءة يثبّت نسخة واحدة ويبدل عنوان الخادم يدويًا قبل كل اختبار، فوقع حادث اختبار على إنتاج. صمم مصفوفة بيئات تطوير وتجريب وإنتاج بنكهات وهويات وأسماء ونقاط دخول، ووثق كيف يبنى كل منها ويتحقق منه قبل الإصدار.",
          en: "A reading-app team installs one build and manually swaps the server address before each test, causing a testing-on-production incident. Design a development/staging/production matrix with flavors, identities, names, and entry points, documenting how each is built and verified before release.",
        },
        requirements: {
          ar: [
            "ثلاث بيئات منفصلة الخوادم والبيانات، والتجريب ببيانات وهمية تشبه الإنتاج بنية.",
            "هوية واسم وأيقونة مميزة لكل نسخة تتعايش على جهاز واحد.",
            "نقطة دخول لكل بيئة ودالة إقلاع مشتركة وكائن إعداد واحد.",
            "فحص إصدار صريح يتحقق من خادم واسم وهوية بناء الإنتاج قبل الرفع.",
          ],
          en: [
            "Three environments with separate servers and data; staging with fake data resembling production structure.",
            "Distinct identity, name, and icon per build coexisting on one device.",
            "An entry point per environment, one shared bootstrap, and one configuration object.",
            "An explicit release check verifying production build server, name, and identity before upload.",
          ],
        },
        hint: {
          ar: "اسأل عن كل خطأ بيئة وقع أو قد يقع: ما العلامة البصرية أو الفحص الآلي الذي كان سيمنعه؟ صمم العلامة والفحص لا اللوم.",
          en: "Ask of every environment error that happened or could: what visual marker or automated check would have prevented it? Design the marker and check, not blame.",
        },
        solution: {
          language: "dart",
          code: `// Environment matrix (documented in docs/environments.md):
//
// | Env     | Flavor  | App ID suffix | Name        |
// |---------|---------|---------------|-------------|
// | dev     | dev     | .dev          | Reader Dev  |
// | staging | staging | .staging      | Reader Stg  |
// | prod    | prod    | (none)        | Reader      |
//
// | Env     | API server              | Data        |
// |---------|-------------------------|-------------|
// | dev     | dev-api.example.com     | disposable  |
// | staging | staging-api.example.com | fake, seeded|
// | prod    | api.example.com         | REAL USERS  |
//
// Entry points: main_dev.dart, main_staging.dart,
// main_prod.dart -> shared bootstrap(AppConfig.x).
// Non-prod builds show an environment banner and use a
// distinct icon badge; all three coexist on one device.
//
// Build commands:
//   flutter run --flavor dev -t lib/main_dev.dart
//   flutter build appbundle --flavor staging \\
//       -t lib/main_staging.dart --release
//   flutter build appbundle --flavor prod \\
//       -t lib/main_prod.dart --release
//
// Release checklist before store upload:
// [ ] flavor=prod and entry point main_prod.dart
// [ ] API base URL is api.example.com (printed in log)
// [ ] app name/icon are the store versions, no banner
// [ ] version/build number incremented, notes written
// [ ] staging smoke test passed on the same commit`,
          explanation: {
            ar: "مصفوفة موثقة بهويات متعايشة وعلامات بصرية وبيانات منفصلة وفحص إصدار صريح تمنع خطأ البيئة بتصميم النظام لا بانتباه الإنسان وحده.",
            en: "A documented matrix with coexisting identities, visual markers, separated data, and an explicit release check prevents environment errors by system design, not human attention alone.",
          },
        },
      },
      {
        title: {
          ar: "انقل سر خدمة خارجية من التطبيق إلى الخادم",
          en: "Move an external-service secret from the app to the server",
        },
        prompt: {
          ar: "تطبيق يستدعي خدمة ترجمة مدفوعة مباشرة بمفتاح كامل الصلاحيات مضمن في الشيفرة ومشفر محليًا. صمم النقل الآمن: واجهة خادمية وسيطة بمصادقة وتخويل وحدود استخدام، وخطة تدوير المفتاح المسرب، وتجربة تطبيق لا تتغير على المستخدم.",
          en: "An app calls a paid translation service directly with a full-permission key embedded in code and locally encrypted. Design the safe migration: an intermediary server API with authentication, authorization, and usage limits, a leaked-key rotation plan, and unchanged user experience.",
        },
        requirements: {
          ar: [
            "المفتاح المسرب يعد منشورًا ويدوّر فورًا من جهة الخدمة.",
            "واجهة خادمية وسيطة تتحقق من هوية المستخدم وحدود استخدامه قبل الاستدعاء.",
            "التطبيق لا يحمل أي سر ويخاطب واجهتك المصادقة فقط.",
            "حدود معدل وحصص تمنع إساءة استخدام حسابك المدفوع عبر الواجهة الوسيطة.",
          ],
          en: [
            "The leaked key is treated as published and rotated immediately at the service.",
            "An intermediary server API verifying user identity and usage limits before calling.",
            "The app carries no secret and talks only to your authenticated API.",
            "Rate limits and quotas preventing abuse of your paid account through the intermediary.",
          ],
        },
        hint: {
          ar: "فكر بوصفك مهاجمًا فك الحزمة: ما الذي تستطيع فعله بالمفتاح اليوم؟ كل قدرة في يدك يجب أن تنتقل خلف مصادقة خادمك وتخويله وحدوده.",
          en: "Think as an attacker who unpacked the bundle: what can you do with the key today? Every capability in your hands must move behind your server's authentication, authorization, and limits.",
        },
        solution: {
          language: "dart",
          code: `// Migration design:
//
// 1. ROTATE FIRST: the embedded key is published. Revoke
//    it at the translation service and issue a new key
//    that exists ONLY in server secret management.
//    Old app versions calling with the old key will fail;
//    that is preferable to funding strangers' usage.
//
// 2. Server intermediary (your API):
//    POST /api/v1/translate  {text, target_language}
//    - Authenticate the user (your normal auth).
//    - Authorize: plan/quota check per user.
//    - Rate limit per user and globally; cap text length.
//    - Call the paid service with the server-only key.
//    - Return only the translation; log usage, not text
//      content beyond what policy allows.
//
// 3. App change: replace the direct service call and the
//    embedded encrypted key with your API client call.
//    No secret ships; user experience is unchanged.
//
// 4. Verify: unpack the new release bundle and search
//    strings for keys; add a CI secret-scanning check so
//    a key can never be committed or shipped again.
//
// App-side sketch:
class TranslationClient {
  TranslationClient(this._api);

  final Future<Map<String, dynamic>> Function(
      String path, Map<String, dynamic> body) _api;

  Future<String> translate(String text, String target) async {
    final json = await _api('/api/v1/translate', {
      'text': text,
      'target_language': target,
    });
    return json['translated_text'] as String;
  }
}`,
          explanation: {
            ar: "تدوير فوري للمفتاح المنشور، ووسيط خادمي بمصادقة وتخويل وحدود يحمل السر وحده، وتطبيق بلا أسرار وفحص آلي يمنع التكرار؛ تجربة المستخدم ثابتة والأمن تغير جذريًا.",
            en: "Immediate rotation of the published key, a server intermediary with authentication, authorization, and limits holding the secret alone, a secret-free app, and automated scanning preventing recurrence; user experience constant, security transformed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البيئة حزمة منفصلة الخادم والبيانات والمفاتيح؛ لا اختبار على بيانات إنتاج حقيقية أبدًا مهما ضاق الوقت.",
      "النكهات تمنح هوية واسمًا وأيقونة لكل نسخة متعايشة، و`--dart-define` يحقن إعدادًا عامًا أخف، وكثيرًا ما يجمعان.",
      "لا سر في التطبيق أبدًا: كل مشحون قابل للفك والقراءة، والتعتيم تأخير لا حماية، والمسرب يدوّر فورًا.",
      "الإعداد العام يشحن، والسر الحقيقي يسكن خادمك وحده ويصل إليه التطبيق عبر واجهتك المصادقة والمخولة.",
      "أعلام الميزات إدارة مخاطرة بمالك وانتهاء وتنظيف، لا مفاتيح منسية تتراكم متاهة شروط في الشيفرة.",
    ],
    takeawaysEn: [
      "An environment is a bundle with separate server, data, and keys; never test on real production data however tight time is.",
      "Flavors give each coexisting build identity, name, and icon; --dart-define injects lighter public configuration; often they combine.",
      "No secret in the app ever: everything shipped is unpackable and readable, obfuscation is delay not protection, and leaked secrets rotate immediately.",
      "Public configuration ships; real secrets live on your server alone, reached via your authenticated, authorized API.",
      "Feature flags are risk management with owner, expiry, and cleanup, not forgotten switches accumulating into a condition maze.",
    ],
    glossary: [
      {
        term: "Flavor",
        definition: {
          ar: "إعداد بناء أصلي يمنح نسخة بيئة هوية تطبيق واسمًا وأيقونة مستقلة تتعايش مع نسخ أخرى.",
          en: "Native build configuration giving an environment build independent app identity, name, and icon coexisting with other builds.",
        },
      },
      {
        term: "Staging",
        definition: {
          ar: "بيئة تجريب تشبه الإنتاج بنية وإعدادًا لكن ببيانات وهمية ومستخدمين داخليين قبل الإطلاق الحقيقي.",
          en: "A trial environment resembling production in structure and configuration but with fake data and internal users before real launch.",
        },
      },
      {
        term: "--dart-define",
        definition: {
          ar: "حقن قيم إعداد عام وقت البناء تقرأ بثوابت بيئة في `Dart` وتصبح جزءًا من الحزمة الموزعة.",
          en: "Injecting public configuration values at build time, read as Dart environment constants and becoming part of the distributed bundle.",
        },
      },
      {
        term: "Feature Flag",
        definition: {
          ar: "مفتاح تحكم يشغّل ميزة أو يطفئها دون إصدار جديد، لإطلاق تدريجي وإطفاء طارئ عند الحوادث.",
          en: "A switch turning a feature on or off without a new release, for gradual rollout and emergency incident shutoff.",
        },
      },
      {
        term: "Publishable Key",
        definition: {
          ar: "مفتاح مصمم للعميل بصلاحيات مقيدة خادميًا يجوز شحنه، بخلاف مفتاح خادم كامل الصلاحيات.",
          en: "A client-designed key with server-restricted permissions that may ship, unlike a full-permission server key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-flavors-environments-demo.dart
// Pure Dart simulation: environment config resolution and
// a secret-placement audit.
// Run: dart run flutter-flavors-environments-demo.dart

class EnvConfig {
  const EnvConfig(this.name, this.apiBaseUrl, this.newReader);
  final String name;
  final String apiBaseUrl;
  final bool newReader;
}

EnvConfig resolveEnvironment(String raw) {
  switch (raw.trim().toLowerCase()) {
    case 'prod':
    case 'production':
      return const EnvConfig(
          'prod', 'https://api.example.com', false);
    case 'staging':
      return const EnvConfig(
          'staging', 'https://staging-api.example.com', true);
    case 'dev':
    case '':
      // Safe default: unknown input never resolves to prod.
      return const EnvConfig(
          'dev', 'https://dev-api.example.com', true);
    default:
      throw ArgumentError('unknown environment: \$raw');
  }
}

// Audit: what may ship inside the distributed bundle?
String placement(String valueKind) {
  const publicKinds = {
    'api_base_url',
    'publishable_key',
    'environment_name',
  };
  const secretKinds = {
    'server_api_key',
    'database_password',
    'signing_secret',
  };
  if (publicKinds.contains(valueKind)) {
    return 'may ship in app (public configuration)';
  }
  if (secretKinds.contains(valueKind)) {
    return 'SERVER ONLY - never in the app bundle';
  }
  return 'unknown kind: treat as secret until proven public';
}

void main() {
  for (final raw in ['dev', 'staging', 'prod', '']) {
    final config = resolveEnvironment(raw);
    print('input "\$raw" -> env=\${config.name} '
        'api=\${config.apiBaseUrl} '
        'newReader=\${config.newReader}');
  }
  try {
    resolveEnvironment('production-typo');
  } on ArgumentError catch (e) {
    print('rejected: \${e.message}');
  }

  for (final kind in [
    'api_base_url',
    'publishable_key',
    'server_api_key',
    'database_password',
    'mystery_token',
  ]) {
    print('\$kind -> \${placement(kind)}');
  }
}`,
    quiz: [
      {
        questionAr:
          "مطور يضع مفتاح خادم كامل الصلاحيات في `--dart-define` ظنًا أن حقن وقت البناء يخفيه عن مستخرجي الحزمة. ما الحكم الهندسي؟",
        questionEn:
          "A developer puts a full-permission server key in --dart-define, believing build-time injection hides it from bundle extractors. What is the engineering verdict?",
        optionsAr: [
          "آمن لأن القيمة لا تظهر في شيفرة المصدر",
          "آمن إن قصر اسم المفتاح",
          "آمن في بناء الإصدار فقط",
          "غير آمن إطلاقًا: المحقون جزء من الحزمة الموزعة القابلة للفك والقراءة؛ السر مكانه الخادم وحده ويدوّر فورًا إن شحن",
        ],
        optionsEn: [
          "Safe because the value does not appear in source code",
          "Safe if the key name is short",
          "Safe in release builds only",
          "Completely unsafe: injected values are part of the distributed, unpackable, readable bundle; the secret belongs on the server alone and rotates immediately if shipped",
        ],
        answer: 3,
        explanationAr:
          "`--dart-define` وسيلة إعداد عام لا خزنة أسرار؛ قيمته تسكن الحزمة كأي نص. السر الحقيقي لا يشحن أبدًا، وإن شحن عومل منشورًا ودوّر فورًا.",
        explanationEn:
          "--dart-define is a public-configuration mechanism, not a secret vault; its value lives in the bundle like any string. A real secret never ships, and if shipped is treated as published and rotated immediately.",
      },
      {
        questionAr:
          "فريق يحتاج نسخ تطوير وتجريب وإنتاج متعايشة على جهاز اختبار واحد بأسماء مميزة، وآخر يكتفي بتغيير عنوان خادم بين بناءات. ما الأداة لكل منهما؟",
        questionEn:
          "One team needs development, staging, and production builds coexisting on one test device with distinct names; another only changes a server address between builds. What is the tool for each?",
        optionsAr: [
          "نكهات أصلية بهوية واسم لكل بيئة للأول، و`--dart-define` لإعداد عام أخف للثاني، ويمكن الجمع بينهما",
          "كلاهما يحتاج عروض منصة",
          "كلاهما يبدل العنوان يدويًا قبل كل اختبار",
          "الأول قنوات منصة والثاني أعلام ميزات فقط",
        ],
        optionsEn: [
          "Native flavors with per-environment identity and name for the first, --dart-define for lighter public configuration for the second, and they can combine",
          "Both need platform views",
          "Both swap the address manually before each test",
          "The first needs platform channels and the second only feature flags",
        ],
        answer: 0,
        explanationAr:
          "التعايش والهوية المميزة قدرة النكهات الأصلية، وتغيير قيم إعداد عام قدرة حقن وقت البناء الأخف؛ الجمع بينهما نمط شائع ناضج.",
        explanationEn:
          "Coexistence and distinct identity are native flavors' capability; changing public configuration values is lighter build-time injection's; combining both is a common mature pattern.",
      },
      {
        questionAr:
          "ميزة جديدة خطرة نسبيًا يجب أن تصل تدريجيًا وتطفأ فورًا عند حادث دون انتظار مراجعة متجر. ما التصميم المنضبط؟",
        questionEn:
          "A relatively risky new feature must roll out gradually and switch off instantly during an incident without waiting for store review. What is the disciplined design?",
        optionsAr: [
          "إصدار متجر منفصل لكل نسبة إطلاق",
          "علم ميزة خادمي بنسبة إطلاق وعتبة إطفاء ومالك وانتهاء وتنظيف مجدول، وافتراضي آمن عند فشل الجلب ومسار إطفاء مختبر",
          "شرط ثابت في الشيفرة يغير بإصدار جديد كل مرة",
          "إخفاء الميزة خلف قائمة سرية في التطبيق",
        ],
        optionsEn: [
          "A separate store release for each rollout percentage",
          "A server-driven feature flag with rollout percentage, shutoff threshold, owner, expiry, scheduled cleanup, safe fetch-failure default, and a tested shutoff path",
          "A fixed condition in code changed by a new release each time",
          "Hiding the feature behind a secret menu in the app",
        ],
        answer: 1,
        explanationAr:
          "العلم الخادمي المنضبط يدير المخاطرة إطلاقًا وإطفاء دون إصدار، ومالكه وانتهاؤه وتنظيفه يمنعان تحوله دينًا منسيًا في الشيفرة.",
        explanationEn:
          "A disciplined server-driven flag manages risk in rollout and shutoff without a release, and its owner, expiry, and cleanup prevent it becoming forgotten code debt.",
      },
      {
        questionAr:
          "قبل رفع بناء للمتجر اكتشف الفريق أنه يشير إلى خادم التجريب ويحمل اسم نسخة التطوير. ما الإصلاح النظامي لا اللحظي فقط؟",
        questionEn:
          "Before store upload the team discovers the build points at the staging server and carries the development name. What is the systemic fix, not just the immediate one?",
        optionsAr: [
          "توبيخ من بنى النسخة والاكتفاء بذلك",
          "تغيير الاسم يدويًا في الحزمة النهائية",
          "مصفوفة بيئات موثقة وشريط بيئة ظاهر خارج الإنتاج وفحص إصدار صريح للخادم والاسم والهوية قبل كل رفع",
          "حذف بيئة التجريب نهائيًا",
        ],
        optionsEn: [
          "Scolding whoever built it and stopping there",
          "Manually renaming inside the final bundle",
          "A documented environment matrix, visible environment banner outside production, and an explicit release check of server, name, and identity before every upload",
          "Deleting the staging environment entirely",
        ],
        answer: 2,
        explanationAr:
          "خطأ بيئة يعالج بتصميم نظام يمنعه — توثيق وعلامات بصرية وفحص إصدار — لا بلوم فرد يبقى النظام بعده قادرًا على إنتاج الخطأ نفسه.",
        explanationEn:
          "An environment error is treated by designing a system that prevents it—documentation, visual markers, release checks—not by blaming an individual while the system remains able to produce the same error.",
      },
    ],
  },
];
