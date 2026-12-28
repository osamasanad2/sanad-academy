import type { CourseLesson } from "@/data/course-types";

export const reactNativeUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "react-native-animations-reanimated-gestures",
    titleAr:
      "الحركة والإيماءات في `React Native`: `Reanimated` وخيوط العمل و`Gesture Handler` بمعدل ستين إطارًا",
    titleEn:
      "Animation and gestures in React Native: Reanimated worklets, Gesture Handler, and sixty-frame discipline",
    summaryAr:
      "تفتح الوحدة الثالثة باب الإنتاج الحقيقي، وتبدأ بأكثر ما يميز تطبيقًا يبدو أصليًا عن تطبيق يبدو ملفوفًا في متصفح: الحركة. ندرس لماذا تختنق الحركة المبنية على خيط `JavaScript` وحده حين ينشغل بجلب بيانات أو إعادة تصيير، وكيف تنقل مكتبة `Reanimated` منطق الحركة إلى خيط الواجهة عبر خيوط عمل (`Worklets`) وقيم مشتركة (`Shared Values`) لا تمر بحالة `React` أصلًا. نبني سحبًا وإفلاتًا بـ`Gesture Handler` يتبع الإصبع لحظة بلحظة ثم يستقر بنابض فيزيائي (`Spring`)، ونضيف حركات تخطيط (`Layout Animations`) لدخول العناصر وخروجها وإعادة ترتيبها، ونفرض انضباط الستين إطارًا بقياس زمن الإطار لا بالانطباع، ونحترم تفضيل تقليل الحركة (`Reduced Motion`) بوصفه متطلب وصول لا زخرفة اختيارية، لأن حركة جميلة تستبعد مستخدمًا حركة فاشلة مهنيًا. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "Unit 3 opens the door to real production, starting with what most separates an app that feels native from one that feels wrapped in a browser: motion. We study why animation driven only by the JavaScript thread chokes when that thread is busy fetching data or re-rendering, and how Reanimated moves animation logic onto the UI thread through worklets and shared values that never pass through React state. We build drag-and-drop with Gesture Handler that follows the finger moment by moment then settles with a physical spring, add layout animations for elements entering, exiting, and reordering, enforce sixty-frame discipline by measuring frame time rather than trusting impressions, and honor the reduced-motion preference as an accessibility requirement rather than optional decoration, because beautiful motion that excludes a user is professionally failed motion.",
    duration: "130 دقيقة",
    source: "https://docs.swmansion.com/react-native-reanimated/",
    prerequisitesAr: [
      "إتمام الوحدة الأولى من هذه الدورة: مكونات `React Native` الأساسية والتخطيط بـ`Flexbox` والتنقل بين الشاشات.",
      "إتمام الوحدة الثانية: إدارة الحالة وجلب البيانات والتخزين المحلي، لأن ازدحام خيط `JavaScript` بها هو سبب درس اليوم.",
      "قاعدة `React` و`TypeScript` من الدورات السابقة: الخطافات (`Hooks`) والمراجع (`Refs`) وأنواع الخصائص الصارمة.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course completed: core React Native components, Flexbox layout, and navigation between screens.",
      "Unit 2 completed: state management, data fetching, and local storage, because their load on the JavaScript thread motivates today's lesson.",
      "A React and TypeScript base from earlier courses: hooks, refs, and strict prop types.",
    ],
    objectivesAr: [
      "شرح نموذج الخيوط: خيط `JavaScript` وخيط الواجهة، ولماذا تتجمد حركة الأول وتستمر حركة الثاني.",
      "بناء حركة بـ`useSharedValue` و`useAnimatedStyle` و`withSpring` و`withTiming` دون أي إعادة تصيير.",
      "ربط إيماءة سحب من `Gesture Handler` بقيمة مشتركة مع عتبات إفلات واستقرار نابضي ورد فعل لمسي.",
      "استخدام حركات التخطيط (`entering`/`exiting`/`layout`) لقوائم تتغير بلا قفزات بصرية.",
      "قياس زمن الإطار واحترام `Reduced Motion` وتحويل الحركة إلى انتقال فوري عند طلبه.",
    ],
    objectivesEn: [
      "Explain the threading model: the JavaScript thread and the UI thread, and why motion on the first freezes while the second continues.",
      "Build animation with useSharedValue, useAnimatedStyle, withSpring, and withTiming with zero re-renders.",
      "Bind a Gesture Handler pan gesture to a shared value with release thresholds, spring settling, and haptic feedback.",
      "Use layout animations (entering/exiting/layout) for lists that change without visual jumps.",
      "Measure frame time and honor reduced motion by turning animation into an instant transition when requested.",
    ],
    explanationAr: [
      "كل تطبيق `React Native` يعيش على خيطين رئيسيين على الأقل: **خيط `JavaScript`** الذي ينفذ منطقك وحالة `React` وجلب البيانات، و**خيط الواجهة** (`UI Thread`) الأصلي الذي يرسم الشاشة ويستقبل اللمس بمعدل تحديث الجهاز. حين تبني حركة بتحديث حالة `React` كل إطار، أو بـ`Animated` القديمة دون محرك أصلي، تصبح الحركة رهينة ازدحام خيط `JavaScript`: طلب شبكة يفك ترميز `JSON` كبيرًا، أو قائمة تعيد التصيير، فيتأخر إطار أو عشرة، وترى العين تقطيعًا فوريًا لأنها حساسة لانتظام الحركة أكثر من سرعتها. ميزانية الإطار عند ستين هرتز هي **16.7 ميلي ثانية** فقط، وعند 120 هرتز نصفها؛ أي عمل أطول على خيط الرسم يعني إطارًا ساقطًا مهما كانت شيفرتك «صحيحة» منطقيًا.",
      "حل `Reanimated` معماري لا تجميلي: **خيوط العمل** (`Worklets`) دوال `JavaScript` صغيرة يترجمها محول `Babel` لتعمل على خيط الواجهة نفسه، و**القيم المشتركة** (`Shared Values`) خلايا ذاكرة يقرأها خيط الواجهة ويكتبها دون عبور الجسر أو إيقاظ `React`. حين تكتب `offset.value = withSpring(0)` فأنت لا تحدّث حالة؛ أنت تسلّم محرك حركة أصليًا هدفًا ومعاملات فيزيائية، فيحسب كل إطار بنفسه حتى لو كان خيط `JavaScript` مشغولًا تمامًا. و`useAnimatedStyle` خيط عمل يعيد حساب النمط من القيم المشتركة كل إطار. القاعدة الذهبية: **ما يتحرك كل إطار لا يمر بحالة `React`**؛ الحالة للقرارات المنفصلة (فتح/إغلاق، اختيار) والقيم المشتركة للقيم المستمرة (موضع، شفافية، مقياس).",
      "الإيماءات النصف الثاني من الإحساس الأصلي. مكتبة `Gesture Handler` تستبدل نظام اللمس الافتراضي بمُعرِّفات أصلية (`Native Recognizers`) تعمل على خيط الواجهة، فتصل أحداث السحب (`Pan`) والقرص (`Pinch`) والنقر المزدوج دون انتظار خيط `JavaScript`، وتتنافس وتتعاون بقواعد صريحة (`simultaneousWithExternalGesture` وغيرها) بدل سباقات عشوائية داخل قائمة قابلة للتمرير. النمط الاحترافي: الإيماءة تكتب مباشرة في قيمة مشتركة أثناء الحركة، وعند الإفلات يقرر خيط عمل — بناء على الموضع والسرعة (`velocity`) — الهدف النهائي ويشغّل نابضًا، ويستدعي `runOnJS` فقط عند الحاجة الحقيقية لتنفيذ منطق `React` كتأكيد حذف أو تنقل. كل عبور إلى خيط `JavaScript` أثناء الإيماءة تكلفة ومخاطرة تقطيع، فاجعله عند نقاط القرار لا عند كل بكسل.",
      "يبقى انضباطان يفرقان المحترف. الأول **القياس**: فعّل مراقب الأداء وشريط الإطارات أثناء حركة حقيقية على جهاز حقيقي متوسط، لا محاكي سريع، وراقب خيطي الواجهة و`JavaScript` معًا لتعرف أيهما يسقط الإطارات؛ حركة تبدو ناعمة على هاتفك الرائد قد تتقطع على جهاز مستخدمك الفعلي. الثاني **تقليل الحركة**: أنظمة التشغيل تعرض تفضيل `Reduce Motion` لمستخدمين تصيبهم الحركة الكبيرة بالدوار أو التشتت، و`Reanimated` يعرضه عبر `useReducedMotion`؛ عند تفعيله استبدل الانزلاقات والنوابض بانتقالات فورية أو تلاشٍ قصير، مع بقاء كل وظيفة متاحة. وأضف حركات التخطيط لدخول عناصر القائمة وخروجها وإعادة ترتيبها بحيث يفهم المستخدم ما تغير بدل قفزات صامتة، لكن بلا إفراط: حركة لا تشرح تغييرًا ولا تؤكد فعلًا ضجيج بصري يستهلك بطارية وميزانية إطارات.",
    ],
    explanationEn: [
      "Every React Native app lives on at least two main threads: the **JavaScript thread** running your logic, React state, and data fetching, and the native **UI thread** drawing the screen and receiving touches at the device refresh rate. When you animate by updating React state every frame, or with legacy Animated without the native driver, motion becomes hostage to JavaScript-thread congestion: a network request decoding large JSON, or a list re-rendering, delays one frame or ten, and the eye sees instant stutter because it is sensitive to motion regularity more than speed. The frame budget at sixty hertz is only **16.7 milliseconds**, half that at 120 hertz; any longer work on the drawing thread means a dropped frame however logically 'correct' your code is.",
      "Reanimated's solution is architectural, not cosmetic: **worklets** are small JavaScript functions its Babel plugin compiles to run on the UI thread itself, and **shared values** are memory cells the UI thread reads and writes without crossing the bridge or waking React. When you write offset.value = withSpring(0) you are not updating state; you hand a native animation engine a target and physical parameters, and it computes every frame itself even if the JavaScript thread is fully busy. useAnimatedStyle is a worklet recomputing style from shared values each frame. The golden rule: **whatever moves every frame never passes through React state**; state is for discrete decisions (open/closed, selection) and shared values for continuous quantities (position, opacity, scale).",
      "Gestures are the second half of native feel. Gesture Handler replaces the default touch system with native recognizers running on the UI thread, so pan, pinch, and double-tap events arrive without waiting for the JavaScript thread, and they compete and cooperate by explicit rules (simultaneousWithExternalGesture and friends) instead of random races inside a scrollable list. The professional pattern: the gesture writes directly into a shared value during movement, and on release a worklet decides—based on position and velocity—the final target and starts a spring, calling runOnJS only when React logic truly must run, such as confirming a deletion or navigating. Every crossing to the JavaScript thread during a gesture is cost and stutter risk, so place it at decision points, not at every pixel.",
      "Two disciplines remain that separate the professional. The first is **measurement**: enable the performance monitor and frame bar during real motion on a real mid-range device, not a fast simulator, and watch both UI and JavaScript threads to learn which drops frames; motion smooth on your flagship phone may stutter on your actual user's device. The second is **reduced motion**: operating systems expose a Reduce Motion preference for users whom large motion makes dizzy or distracted, and Reanimated exposes it via useReducedMotion; when active, replace slides and springs with instant transitions or a short fade, keeping every function available. Add layout animations for list items entering, exiting, and reordering so users understand what changed instead of silent jumps, but without excess: motion that explains no change and confirms no action is visual noise spending battery and frame budget.",
    ],
    sections: [
      {
        title: {
          ar: "قيم مشتركة ونوابض: حركة لا تعرف حالة `React`",
          en: "Shared values and springs: motion that knows no React state",
        },
        paragraphs: {
          ar: [
            "ابنِ بطاقة تنزلق وتتلاشى عند الضغط. القيمة المشتركة `progress` تحمل رقمًا من صفر إلى واحد، و`useAnimatedStyle` يشتق منها الإزاحة والشفافية والمقياس بـ`interpolate`، والضغط يسلّمها `withSpring` أو `withTiming`. لاحظ غياب `useState` تمامًا: لا إعادة تصيير واحدة أثناء الحركة، لأن النمط يُحسب على خيط الواجهة. اختيار المحرك قرار إحساس: `withTiming` لمدة ومنحنى تخفيف (`Easing`) يناسب التلاشي والانتقالات المجدولة، و`withSpring` بصلابة وتخميد (`stiffness`/`damping`) يناسب ما يتبع إصبعًا أو يستقر فيزيائيًا لأنه يرث السرعة الحالية فلا يقفز عند المقاطعة. جرّب مقاطعة الحركة بضغط ثانٍ أثناءها: النابض يعيد الاستهداف بسلاسة من موضعه وسرعته الحاليين، وهي علامة الإحساس الأصلي الأولى.",
            "احترم تقليل الحركة في البنية نفسها لا كرقعة لاحقة: اقرأ `useReducedMotion`، فإن كان مفعلًا اجعل الهدف يصل فورًا أو بتلاشٍ قصير جدًا دون إزاحة مكانية. وانتبه لقواعد خيوط العمل: الدالة المعلمة بـ`'worklet'` أو داخل `useAnimatedStyle` لا تستطيع استدعاء دوال `JavaScript` عادية أو قراءة حالة `React` متغيرة؛ ما تحتاجه مرّره قيمًا مشتركة أو ثوابت ملتقطة. أخطاء «حاولت استدعاء دالة غير خيط عمل» ليست إزعاجًا بل حارس حدود الخيوط يمنعك من تسريب عمل بطيء إلى خيط الرسم. الجدول يقارن أدوات الحركة المتاحة ومتى تختار كلًا منها بوعي.",
          ],
          en: [
            "Build a card that slides and fades on press. A shared value progress holds a number from zero to one, useAnimatedStyle derives translation, opacity, and scale from it with interpolate, and the press hands it withSpring or withTiming. Note the complete absence of useState: not one re-render during motion, because style is computed on the UI thread. Engine choice is a feel decision: withTiming with duration and easing suits fades and scheduled transitions, while withSpring with stiffness and damping suits what follows a finger or settles physically because it inherits current velocity and does not jump when interrupted. Try interrupting mid-motion with a second press: the spring retargets smoothly from current position and velocity, the first sign of native feel.",
            "Honor reduced motion in the structure itself, not as a later patch: read useReducedMotion, and if active let the target arrive instantly or with a very short fade and no spatial displacement. Mind worklet rules: a function marked 'worklet' or inside useAnimatedStyle cannot call ordinary JavaScript functions or read changing React state; pass what it needs as shared values or captured constants. 'Tried to call a non-worklet function' errors are not annoyance but the thread-boundary guard stopping you leaking slow work onto the drawing thread. The table compares the available motion tools and when to choose each deliberately.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Pressable, Text } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export function SlideCard() {
  const progress = useSharedValue(0);
  const reduceMotion = useReducedMotion();

  const style = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0.4, 1]),
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [24, 0]) },
      { scale: interpolate(progress.value, [0, 1], [0.97, 1]) },
    ],
  }));

  const toggle = () => {
    const target = progress.value > 0.5 ? 0 : 1;
    progress.value = reduceMotion
      ? withTiming(target, { duration: 60 })
      : withSpring(target, { stiffness: 180, damping: 22 });
  };

  return (
    <Pressable onPress={toggle} accessibilityRole="button">
      <Animated.View style={[{ padding: 16, borderRadius: 12 }, style]}>
        <Text>اضغط لتحريك البطاقة</Text>
      </Animated.View>
    </Pressable>
  );
}`,
          explanation: {
            ar: "قيمة مشتركة واحدة تقود ثلاث خصائص بـ`interpolate`، ونابض يعيد الاستهداف عند المقاطعة، ومسار فوري تقريبًا عند تفعيل تقليل الحركة، بلا إعادة تصيير واحدة.",
            en: "One shared value drives three properties via interpolate, a spring retargets on interruption, and a near-instant path serves reduced motion, with zero re-renders.",
          },
          expectedOutput:
            "Pressing slides/fades/scales the card smoothly on the UI thread even while JS is busy; with Reduce Motion on, it changes almost instantly.",
        },
        table: {
          title: {
            ar: "جدول قرار: أداة الحركة المناسبة لكل موقف",
            en: "Decision table: the right motion tool per situation",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "استقرار بعد سحب أو إفلات",
                "`withSpring`",
                "يرث السرعة ويقاطَع بسلاسة",
                "تخميد منخفض يعني اهتزازًا مزعجًا",
              ],
              cellsEn: [
                "Settling after drag/release",
                "withSpring",
                "Inherits velocity, interrupts smoothly",
                "Low damping means annoying oscillation",
              ],
            },
            {
              cellsAr: [
                "تلاشٍ أو انتقال مجدول",
                "`withTiming` + `Easing`",
                "مدة متوقعة تناسب التسلسل",
                "يقاطَع بقفزة إن لم يُدار",
              ],
              cellsEn: [
                "Fade or scheduled transition",
                "withTiming + Easing",
                "Predictable duration fits sequencing",
                "Interrupts with a jump if unmanaged",
              ],
            },
            {
              cellsAr: [
                "عنصر يدخل قائمة أو يخرج",
                "`entering`/`exiting`",
                "يشرح التغير دون شيفرة يدوية",
                "إفراطه في قوائم طويلة يكلف إطارات",
              ],
              cellsEn: [
                "Item entering/leaving a list",
                "entering/exiting",
                "Explains change without manual code",
                "Excess in long lists costs frames",
              ],
            },
            {
              cellsAr: [
                "إعادة ترتيب عناصر",
                "`layout` (`LinearTransition`)",
                "حركة تلقائية للمواضع الجديدة",
                "تعارض مع قياسات يدوية للارتفاع",
              ],
              cellsEn: [
                "Items reordering",
                "layout (LinearTransition)",
                "Automatic motion to new positions",
                "Conflicts with manual height measurement",
              ],
            },
            {
              cellsAr: [
                "تفضيل تقليل حركة مفعّل",
                "فوري أو تلاشٍ قصير",
                "وصول واحترام لا خيار تجميلي",
                "إخفاء وظيفة بدل تبسيط حركتها",
              ],
              cellsEn: [
                "Reduced motion enabled",
                "Instant or short fade",
                "Accessibility, not cosmetic choice",
                "Hiding function instead of simplifying motion",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقرأ قيمة مشتركة أثناء التصيير",
            en: "Warning: never read a shared value during render",
          },
          body: {
            ar: "قراءة `progress.value` في جسم المكون تعطيك لقطة قديمة لا تُحدّث الواجهة وتكسر نموذج الخيوط. القيم المشتركة تُقرأ داخل خيوط العمل والأنماط المتحركة فقط؛ إن احتجت قرار `React` عند نهاية حركة فاستخدم رد نداء الإكمال مع `runOnJS` مرة واحدة عند النهاية.",
            en: "Reading progress.value in the component body gives a stale snapshot that never updates UI and breaks the threading model. Shared values are read inside worklets and animated styles only; if you need a React decision at motion end, use the completion callback with runOnJS once at the end.",
          },
        },
      },
      {
        title: {
          ar: "سحب وإفلات بـ`Gesture Handler`: الإصبع يقود والنابض يحسم",
          en: "Drag and drop with Gesture Handler: the finger leads, the spring decides",
        },
        paragraphs: {
          ar: [
            "نمط «اسحب لحذف» أو «اسحب لإغلاق ورقة سفلية» هو اختبار الإحساس الأصلي الأشهر. البنية: قيمة مشتركة للإزاحة، وإيماءة `Gesture.Pan()` تكتب فيها أثناء `onUpdate` مباشرة على خيط الواجهة، وعند `onEnd` يقرر خيط عمل بناء على **الموضع والسرعة معًا**: سحبة قصيرة سريعة باتجاه الإغلاق يجب أن تغلق رغم قصر مسافتها، وسحبة طويلة بطيئة تعود إن لم تتجاوز العتبة. تجاهل السرعة يجعل الحركة تبدو لزجة غبية مهما نعمت الإطارات. وعند تجاوز عتبة قرار أثناء السحب، رد فعل لمسي خفيف (`Haptics`) يخبر الإصبع أن الإفلات الآن سيحسم، فيتعلم المستخدم العتبة بجسده لا بعينه.",
            "انتبه لصراعات الإيماءات: بطاقة قابلة للسحب أفقيًا داخل قائمة تمرير عمودية تحتاج قيد اتجاه (`activeOffsetX`/`failOffsetY`) حتى لا تسرق التمرير العمودي ولا تُسرق منه. وغلّف جذر التطبيق بـ`GestureHandlerRootView` مرة واحدة، واستخدم `GestureDetector` الحديث بدل المكونات القديمة. وأخيرًا لا تجعل الإيماءة الطريق الوحيد: كل فعل سحب يحتاج بديلًا مرئيًا بزر أو قائمة، لأن مستخدم قارئ الشاشة أو التحكم بالمفاتيح لا «يسحب»؛ الحركة تحسين لمسار موجود لا بوابة وحيدة لوظيفة، وستعود هذه القاعدة في درس الوصول آخر الوحدة.",
          ],
          en: [
            "The 'swipe to delete' or 'drag to dismiss a bottom sheet' pattern is the most famous native-feel test. The structure: a shared value for offset, a Gesture.Pan() writing into it during onUpdate directly on the UI thread, and on onEnd a worklet deciding from **position and velocity together**: a short fast flick toward dismissal should dismiss despite short distance, and a long slow drag returns if it never crossed the threshold. Ignoring velocity makes motion feel sticky and dumb however smooth the frames. When crossing a decision threshold mid-drag, light haptic feedback tells the finger that releasing now will commit, so the user learns the threshold with their body, not their eyes.",
            "Mind gesture conflicts: a horizontally draggable card inside a vertically scrolling list needs direction constraints (activeOffsetX/failOffsetY) so it neither steals vertical scrolling nor is stolen by it. Wrap the app root in GestureHandlerRootView once, and use the modern GestureDetector instead of legacy components. Finally, never make the gesture the only path: every swipe action needs a visible alternative via button or menu, because a screen-reader or switch-control user does not 'swipe'; motion enhances an existing path, never gates a function alone, a rule returning in this unit's accessibility lesson.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const DISMISS_X = 120;
const FLICK_VELOCITY = 800;

export function SwipeRow({ onDismiss }: { onDismiss: () => void }) {
  const offsetX = useSharedValue(0);

  const pan = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .failOffsetY([-10, 10])
    .onUpdate((event) => {
      offsetX.value = event.translationX;
    })
    .onEnd((event) => {
      const shouldDismiss =
        Math.abs(event.translationX) > DISMISS_X ||
        Math.abs(event.velocityX) > FLICK_VELOCITY;
      if (shouldDismiss) {
        offsetX.value = withSpring(
          Math.sign(event.translationX || event.velocityX) * 400,
          { stiffness: 220, damping: 26 },
          (finished) => {
            if (finished) runOnJS(onDismiss)();
          },
        );
      } else {
        offsetX.value = withSpring(0, { stiffness: 220, damping: 26 });
      }
    });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[{ padding: 16 }, style]}>
        <Text>اسحب أفقيًا للإغلاق، أو استخدم زر الإغلاق</Text>
      </Animated.View>
    </GestureDetector>
  );
}`,
          explanation: {
            ar: "الإيماءة تكتب في قيمة مشتركة على خيط الواجهة، والقرار عند الإفلات يجمع الموضع والسرعة، و`runOnJS` يعبر مرة واحدة عند إكمال النابض لا عند كل بكسل.",
            en: "The gesture writes a shared value on the UI thread, the release decision combines position and velocity, and runOnJS crosses once at spring completion, not per pixel.",
          },
          expectedOutput:
            "The row tracks the finger 1:1, a fast flick dismisses, a short slow drag springs back, and vertical scrolling is never stolen.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العتبة تُحسّ قبل أن تُرى",
            en: "Tip: a threshold is felt before it is seen",
          },
          body: {
            ar: "حين يتجاوز السحب عتبة الحسم، غيّر لون الخلفية تدريجيًا وأطلق رد فعل لمسيًا واحدًا عند العبور لا متكررًا. المستخدم يتعلم «من هنا الإفلات يحسم» بإصبعه، فتقل الإفلاتات الخاطئة وتزيد الثقة بالحركة كلها.",
            en: "When a drag crosses the commit threshold, shift background color progressively and fire one haptic at crossing, not repeatedly. The user learns 'from here release commits' through their finger, reducing mistaken releases and increasing trust in the whole motion.",
          },
        },
      },
      {
        title: {
          ar: "انضباط الستين إطارًا: قياس لا انطباع",
          en: "Sixty-frame discipline: measurement, not impression",
        },
        paragraphs: {
          ar: [
            "ميزانية الإطار حساب صارم: عند 60 هرتز لديك 16.7 ميلي ثانية لخيط الواجهة و16.7 لخيط `JavaScript` بالتوازي، وأي تجاوز يسقط إطارًا تراه العين تقطيعًا. أسباب السقوط الشائعة في الحركة: تحريك خصائص تخطيط (`width`/`height`/`top`) تجبر إعادة حساب تخطيط كل إطار بدل خصائص تركيب رخيصة (`transform`/`opacity`)، وظلال وحدود مستديرة معقدة على عناصر متحركة كبيرة، وصور ضخمة تُفك ترميزها أثناء الحركة، وخيوط عمل تستدعي حسابات ثقيلة أو تقرأ قيمًا كثيرة. القاعدة: **حرّك `transform` و`opacity` فقط** ما أمكن، وصغّر الصور لحجم عرضها، واجعل خيط العمل حسابًا صغيرًا نقيًا.",
            "القياس الصحيح: جهاز حقيقي متوسط المواصفات، بناء إصدار أو قريب منه لا وضع تطوير مثقل، مراقب أداء يعرض معدلي خيطي الواجهة و`JavaScript`، وسيناريو حركة واقعي مكرر: تمرير قائمة طويلة أثناء تحميل صور، وفتح ورقة سفلية أثناء جلب بيانات. سجّل أرقامًا قبل الإصلاح وبعده؛ «يبدو أنعم» ليست نتيجة. وإن سقط خيط `JavaScript` وحده بقيت حركة `Reanimated` ناعمة لكن الاستجابة للمس القرارات تتأخر، وإن سقط خيط الواجهة تقطعت الحركة نفسها، والتشخيص يختلف تمامًا بين الحالتين، فلا تعالج قبل أن تعرف أي خيط يختنق ولماذا.",
          ],
          en: [
            "The frame budget is strict arithmetic: at 60 hertz you have 16.7 milliseconds for the UI thread and 16.7 for the JavaScript thread in parallel, and any overrun drops a frame the eye sees as stutter. Common motion-drop causes: animating layout properties (width/height/top) forcing layout recomputation every frame instead of cheap compositing properties (transform/opacity), complex shadows and rounded corners on large moving elements, huge images decoding during motion, and worklets calling heavy computation or reading many values. The rule: **animate transform and opacity only** where possible, resize images to display size, and keep worklets small pure computations.",
            "Correct measurement: a real mid-range device, a release or near-release build not a burdened dev mode, a performance monitor showing both UI and JavaScript thread rates, and a repeated realistic motion scenario: scrolling a long list while images load, opening a bottom sheet while data fetches. Record numbers before and after a fix; 'feels smoother' is not a result. If only the JavaScript thread drops, Reanimated motion stays smooth but decision-touch response lags; if the UI thread drops, motion itself stutters, and diagnosis differs completely between the cases, so never treat before knowing which thread chokes and why.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import Animated, { FadeInDown, FadeOut, LinearTransition } from "react-native-reanimated";
import { FlatList, Text } from "react-native";

type Lesson = { id: string; title: string };

// Layout animations explain list changes; transform/opacity
// only, so the UI thread composites instead of re-laying out.
export function LessonList({ lessons }: { lessons: Lesson[] }) {
  return (
    <FlatList
      data={lessons}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <Animated.View
          entering={FadeInDown.delay(Math.min(index, 8) * 40).duration(240)}
          exiting={FadeOut.duration(160)}
          layout={LinearTransition.springify().damping(24)}
          style={{ padding: 14 }}
        >
          <Text>{item.title}</Text>
        </Animated.View>
      )}
    />
  );
}

// Frame-budget checklist before shipping any animation:
// 1. Only transform/opacity animated? No width/height/top.
// 2. Worklet is small pure math, no JS-thread calls per frame.
// 3. Images sized to display box, decoded before motion.
// 4. Measured on a mid-range device, release build,
//    UI + JS thread rates recorded before/after.`,
          explanation: {
            ar: "حركات دخول متدرجة بسقف تأخير حتى لا تنتظر القائمة الطويلة، وخروج سريع، وانتقال تخطيط نابضي، وقائمة فحص ميزانية إطار مكتوبة بجانب الشيفرة.",
            en: "Staggered entering with a delay cap so long lists never wait, fast exiting, a springy layout transition, and a frame-budget checklist written beside the code.",
          },
          expectedOutput:
            "Items fade/slide in with a capped stagger, removals fade out while siblings glide to new positions, and scrolling stays at refresh rate.",
        },
        table: {
          title: {
            ar: "جدول تشخيص: أي خيط يسقط الإطارات؟",
            en: "Diagnosis table: which thread drops frames?",
          },
          headers: {
            ar: [
              "العرض المقاس",
              "الخيط المختنق",
              "السبب المرجح",
              "الإصلاح الأول",
            ],
            en: [
              "Measured symptom",
              "Choked thread",
              "Likely cause",
              "First fix",
            ],
          },
          rows: [
            {
              cellsAr: [
                "الحركة ناعمة واللمس متأخر",
                "`JavaScript`",
                "فك `JSON` أو إعادة تصيير ثقيلة",
                "نقل العمل أو تجزئته وتقليل التصيير",
              ],
              cellsEn: [
                "Motion smooth, touch laggy",
                "JavaScript",
                "JSON decoding or heavy re-render",
                "Move/split work, reduce rendering",
              ],
            },
            {
              cellsAr: [
                "الحركة نفسها تتقطع",
                "الواجهة",
                "تحريك تخطيط أو ظلال معقدة",
                "`transform`/`opacity` فقط وتبسيط الرسم",
              ],
              cellsEn: [
                "Motion itself stutters",
                "UI",
                "Layout animation or complex shadows",
                "Transform/opacity only, simplify drawing",
              ],
            },
            {
              cellsAr: [
                "تقطيع عند ظهور صور",
                "الواجهة غالبًا",
                "فك ترميز صور ضخمة أثناء الحركة",
                "تصغير الصور لحجم العرض مسبقًا",
              ],
              cellsEn: [
                "Stutter as images appear",
                "Mostly UI",
                "Decoding huge images during motion",
                "Resize images to display size ahead",
              ],
            },
            {
              cellsAr: [
                "تقطيع أول فتح فقط",
                "`JavaScript`",
                "تهيئة مكتبات وحساب أولي",
                "تأجيل غير الضروري لما بعد أول إطار",
              ],
              cellsEn: [
                "Stutter only on first open",
                "JavaScript",
                "Library init and first computation",
                "Defer non-essentials past first frame",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 120 هرتز يضاعف الصرامة",
            en: "Note: 120 hertz doubles the strictness",
          },
          body: {
            ar: "الأجهزة ذات شاشات 120 هرتز تمنح 8.3 ميلي ثانية فقط للإطار، فحركة «مقبولة» عند ستين قد تتقطع هناك بوضوح أكبر لأن التوقع أعلى. قس على أعلى معدل متاح لجمهورك، واجعل ميزانيتك للأصعب لا للأسهل.",
            en: "Devices with 120-hertz screens allow only 8.3 milliseconds per frame, so motion 'acceptable' at sixty may stutter more visibly there because expectations are higher. Measure at the highest rate your audience has, and budget for the hardest case, not the easiest.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حركة بحالة `React` كل إطار",
          en: "Animating with React state every frame",
        },
        body: {
          ar: "‏`setState` داخل حدث تمرير أو مؤقت لإنتاج حركة يعيد تصيير الشجرة ستين مرة في الثانية ويختنق عند أول ازدحام. انقل القيمة المستمرة إلى قيمة مشتركة وخيط عمل، واترك الحالة للقرارات المنفصلة فقط.",
          en: "setState inside a scroll event or timer to produce motion re-renders the tree sixty times a second and chokes at first congestion. Move the continuous value to a shared value and worklet, leaving state for discrete decisions only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحريك أبعاد التخطيط بدل التحويل",
          en: "Animating layout dimensions instead of transform",
        },
        body: {
          ar: "تحريك `width` و`height` و`top` يجبر إعادة تخطيط ورسم كل إطار، بينما `transform: scale/translate` و`opacity` تركيب رخيص على معالج الرسوم. صمّم الحركة من البداية على الخصائص الرخيصة ولو تطلبت حساب مقياس بدل عرض.",
          en: "Animating width, height, and top forces relayout and repaint every frame, while transform scale/translate and opacity are cheap GPU compositing. Design motion on cheap properties from the start, even if that means computing scale instead of width.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إيماءة وحيدة لوظيفة حساسة",
          en: "A lone gesture for a sensitive function",
        },
        body: {
          ar: "حذف بسحبة فقط دون تأكيد أو تراجع يجمع خطأ إصبع عابرًا مع استبعاد مستخدمي الوصول. كل إيماءة مدمرة تحتاج عتبة واضحة وتراجعًا فوريًا وبديلًا مرئيًا، وإلا فهي مخاطرة بيانات لا تحسين تجربة.",
          en: "Delete by swipe only, with no confirmation or undo, combines a stray finger error with excluding accessibility users. Every destructive gesture needs a clear threshold, immediate undo, and a visible alternative, or it is a data risk, not a UX improvement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ورقة سفلية تُسحب وتستقر بنابض",
          en: "Exercise 1: a draggable bottom sheet settling with a spring",
        },
        prompt: {
          ar: "ابنِ ورقة سفلية بثلاث نقاط استقرار (مغلقة، نصف، كاملة) تُسحب عموديًا وتستقر عند أقرب نقطة مع مراعاة سرعة الإفلات، وتحترم تقليل الحركة بانتقال فوري بين النقاط عبر أزرار بديلة.",
          en: "Build a bottom sheet with three snap points (closed, half, full) dragged vertically and settling at the nearest point considering release velocity, honoring reduced motion with instant transitions via alternative buttons.",
        },
        requirements: {
          ar: [
            "الإزاحة قيمة مشتركة واحدة، ولا `setState` أثناء السحب إطلاقًا.",
            "قرار الاستقرار يجمع الموضع والسرعة: قذفة سريعة تتجاوز نقطة قريبة.",
            "أزرار بديلة تصل للنقاط الثلاث، ومسار فوري عند تقليل الحركة.",
          ],
          en: [
            "Offset is one shared value, with no setState during dragging at all.",
            "The snap decision combines position and velocity: a fast flick passes a near point.",
            "Alternative buttons reach all three points, with an instant path under reduced motion.",
          ],
        },
        hint: {
          ar: "احسب موضعًا متوقعًا بإضافة السرعة مضروبة في زمن قصير إلى الموضع الحالي، ثم اختر أقرب نقطة استقرار إليه.",
          en: "Compute a projected position by adding velocity times a short horizon to current position, then choose the nearest snap point to it.",
        },
        solution: {
          language: "tsx",
          code: `import { Button, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const SNAPS = [520, 280, 60]; // closed, half, full (translateY)

export function BottomSheet() {
  const y = useSharedValue(SNAPS[1]);
  const startY = useSharedValue(SNAPS[1]);
  const reduceMotion = useReducedMotion();

  const settle = (target: number) => {
    y.value = reduceMotion
      ? withTiming(target, { duration: 60 })
      : withSpring(target, { stiffness: 200, damping: 26 });
  };

  const pan = Gesture.Pan()
    .onStart(() => {
      startY.value = y.value;
    })
    .onUpdate((event) => {
      y.value = Math.max(SNAPS[2], startY.value + event.translationY);
    })
    .onEnd((event) => {
      const projected = y.value + event.velocityY * 0.18;
      let nearest = SNAPS[0];
      for (const snap of SNAPS) {
        if (Math.abs(snap - projected) < Math.abs(nearest - projected)) {
          nearest = snap;
        }
      }
      y.value = withSpring(nearest, { stiffness: 200, damping: 26 });
    });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }],
  }));

  return (
    <View>
      <GestureDetector gesture={pan}>
        <Animated.View style={[{ height: 560, padding: 16 }, style]}>
          <Button title="إغلاق" onPress={() => settle(SNAPS[0])} />
          <Button title="نصف" onPress={() => settle(SNAPS[1])} />
          <Button title="كاملة" onPress={() => settle(SNAPS[2])} />
        </Animated.View>
      </GestureDetector>
    </View>
  );
}`,
          explanation: {
            ar: "موضع متوقع بالسرعة يختار نقطة الاستقرار، والأزرار بديل كامل للإيماءة، وتقليل الحركة يحوّل النابض إلى انتقال شبه فوري.",
            en: "Velocity-projected position chooses the snap point, buttons fully replace the gesture, and reduced motion turns the spring into a near-instant transition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قائمة حية بحركات تخطيط وقياس إطارات",
          en: "Exercise 2: a live list with layout animations and frame measurement",
        },
        prompt: {
          ar: "ابنِ قائمة مهام تُضاف وتُحذف وتُعاد ترتيبها بحركات دخول وخروج وتخطيط، ثم قس معدلي خيطي الواجهة و`JavaScript` على جهاز حقيقي أثناء عمليات متتالية وسجّل الأرقام قبل أي تحسين وبعده.",
          en: "Build a task list that adds, removes, and reorders with entering, exiting, and layout animations, then measure UI and JavaScript thread rates on a real device during repeated operations and record numbers before and after any optimization.",
        },
        requirements: {
          ar: [
            "مفاتيح ثابتة بالهوية لا بالمؤشر، حتى تتبع الحركة العنصر الصحيح.",
            "تأخير دخول متدرج بسقف، حتى لا تنتظر عناصر بعيدة في قائمة طويلة.",
            "تقرير قياس مكتوب: الجهاز، نوع البناء، المعدلان، وأسوأ تقطيع ملاحظ.",
          ],
          en: [
            "Stable identity keys, not index keys, so motion tracks the right item.",
            "Capped stagger delay, so far items in a long list never wait.",
            "A written measurement report: device, build type, both rates, worst observed stutter.",
          ],
        },
        hint: {
          ar: "إن تقطعت الحركة عند الحذف المتتالي، افحص أولًا هل تتحرك خصائص تخطيط أو ظلال معقدة قبل لوم المكتبة.",
          en: "If motion stutters on repeated deletion, first check whether layout properties or complex shadows are animating before blaming the library.",
        },
        solution: {
          language: "tsx",
          code: `import { useState } from "react";
import { Button, FlatList, Text, View } from "react-native";
import Animated, {
  FadeInDown,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";

type Task = { id: string; title: string };
let nextId = 4;

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "مراجعة الدرس" },
    { id: "2", title: "حل التمرين" },
    { id: "3", title: "قياس الإطارات" },
  ]);

  const add = () =>
    setTasks((prev) => [
      { id: String(nextId++), title: "مهمة جديدة" },
      ...prev,
    ]);
  const remove = (id: string) =>
    setTasks((prev) => prev.filter((task) => task.id !== id));

  return (
    <View>
      <Button title="إضافة" onPress={add} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeInDown.delay(Math.min(index, 6) * 40).duration(220)}
            exiting={FadeOut.duration(150)}
            layout={LinearTransition.springify().damping(24)}
            style={{ flexDirection: "row", padding: 12 }}
          >
            <Text style={{ flex: 1 }}>{item.title}</Text>
            <Button title="حذف" onPress={() => remove(item.id)} />
          </Animated.View>
        )}
      />
    </View>
  );
}
// Measurement report template (fill on a real device):
// device: ____  build: release  UI fps: __  JS fps: __
// worst stutter during: add/remove x10, observed: ____`,
          explanation: {
            ar: "هوية ثابتة لكل مهمة تجعل حركات التخطيط تتبع العنصر لا موضعه، وقالب تقرير القياس يجعل «ناعم» رقمًا قابلًا للمقارنة.",
            en: "Stable identity per task makes layout animations track the item, not its position, and the measurement template turns 'smooth' into a comparable number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ما يتحرك كل إطار لا يمر بحالة `React`: قيم مشتركة وخيوط عمل على خيط الواجهة.",
      "النابض يرث السرعة ويقاطَع بسلاسة، والتوقيت للانتقالات المجدولة المتوقعة المدة.",
      "قرار الإفلات يجمع الموضع والسرعة، وعبور خيط `JavaScript` عند القرار لا كل بكسل.",
      "حرّك `transform` و`opacity` فقط، وقس خيطي الواجهة و`JavaScript` على جهاز حقيقي متوسط.",
      "تقليل الحركة متطلب وصول: انتقال فوري مع بقاء كل وظيفة وبديل مرئي لكل إيماءة.",
    ],
    takeawaysEn: [
      "Whatever moves every frame never passes through React state: shared values and worklets on the UI thread.",
      "Springs inherit velocity and interrupt smoothly; timing serves scheduled, predictable-duration transitions.",
      "Release decisions combine position and velocity, crossing to the JavaScript thread at decisions, not per pixel.",
      "Animate transform and opacity only, and measure both UI and JavaScript threads on a real mid-range device.",
      "Reduced motion is an accessibility requirement: instant transition with every function kept and a visible alternative per gesture.",
    ],
    glossary: [
      {
        term: "Worklet",
        definition: {
          ar: "خيط عمل: دالة `JavaScript` صغيرة تترجم لتعمل على خيط الواجهة نفسه ضمن حدود صارمة.",
          en: "Worklet: a small JavaScript function compiled to run on the UI thread itself under strict limits.",
        },
      },
      {
        term: "Shared Value",
        definition: {
          ar: "قيمة مشتركة: خلية ذاكرة يقرأها خيط الواجهة ويكتبها دون حالة `React` أو عبور جسر.",
          en: "Shared value: a memory cell the UI thread reads and writes without React state or bridge crossing.",
        },
      },
      {
        term: "Frame Budget",
        definition: {
          ar: "ميزانية الإطار: زمن متاح لكل إطار، 16.7 ميلي ثانية عند 60 هرتز ونصفها عند 120.",
          en: "Frame budget: time available per frame, 16.7 milliseconds at 60 hertz and half at 120.",
        },
      },
      {
        term: "Layout Animation",
        definition: {
          ar: "حركة تخطيط: دخول وخروج وإعادة ترتيب تلقائية للعناصر عند تغير التخطيط.",
          en: "Layout animation: automatic entering, exiting, and reordering of elements when layout changes.",
        },
      },
      {
        term: "Reduced Motion",
        definition: {
          ar: "تقليل الحركة: تفضيل نظام يطلب استبدال الحركة الكبيرة بانتقالات فورية أو تلاشٍ قصير.",
          en: "Reduced motion: a system preference asking to replace large motion with instant transitions or short fades.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-animations-reanimated-gestures-demo.js
// Plain-JS simulation of a spring integrator like withSpring:
// semi-implicit Euler at 60fps toward a target, with velocity.

function simulateSpring(options) {
  const stiffness = options.stiffness;
  const damping = options.damping;
  const mass = options.mass || 1;
  const dt = 1 / 60;
  let position = options.from;
  let velocity = options.velocity || 0;
  const target = options.target;
  let frames = 0;
  let peak = position;
  while (frames < 600) {
    const springForce = -stiffness * (position - target);
    const dampingForce = -damping * velocity;
    const acceleration = (springForce + dampingForce) / mass;
    velocity += acceleration * dt;
    position += velocity * dt;
    frames += 1;
    if (Math.abs(position) > Math.abs(peak)) peak = position;
    if (Math.abs(position - target) < 0.5 && Math.abs(velocity) < 5) break;
  }
  return { frames, seconds: frames / 60, peak, final: position };
}

const gentle = simulateSpring({ from: 0, target: 300, stiffness: 120, damping: 20 });
const bouncy = simulateSpring({ from: 0, target: 300, stiffness: 180, damping: 10 });
const flick = simulateSpring({ from: 120, target: 0, velocity: -900, stiffness: 220, damping: 26 });

console.log("gentle spring settles in " + gentle.frames + " frames (" + gentle.seconds.toFixed(2) + "s), peak " + gentle.peak.toFixed(1));
console.log("bouncy spring overshoots to peak " + bouncy.peak.toFixed(1) + " before settling in " + bouncy.frames + " frames");
console.log("flick-back from 120px at -900px/s settles in " + flick.frames + " frames at " + flick.final.toFixed(1));
console.log("frame budget at 60Hz: " + (1000 / 60).toFixed(1) + "ms, at 120Hz: " + (1000 / 120).toFixed(1) + "ms");`,
    quiz: [
      {
        questionAr:
          "حركة ورقة سفلية تتقطع كلما جلب التطبيق بيانات في الخلفية، رغم أنها تعمل بـ`setState` داخل حدث سحب. ما التشخيص والإصلاح الأصح؟",
        questionEn:
          "A bottom-sheet animation stutters whenever the app fetches data in the background, and it is driven by setState inside a drag event. What is the soundest diagnosis and fix?",
        optionsAr: [
          "الحركة على خيط `JavaScript` المزدحم بالجلب؛ انقل الإزاحة إلى قيمة مشتركة وخيط عمل في `Reanimated` لتعمل على خيط الواجهة",
          "الجهاز ضعيف؛ اطلب من المستخدمين إغلاق التطبيقات الأخرى",
          "زد مدة الحركة حتى يبدو التقطيع مقصودًا",
          "انقل جلب البيانات إلى خيط الواجهة حتى يتزامن مع الحركة",
        ],
        optionsEn: [
          "Motion lives on the JavaScript thread congested by fetching; move offset to a Reanimated shared value and worklet on the UI thread",
          "The device is weak; ask users to close other apps",
          "Lengthen the animation so stutter looks intentional",
          "Move data fetching onto the UI thread so it syncs with motion",
        ],
        answer: 0,
        explanationAr:
          "حالة `React` كل إطار تربط الحركة بازدحام خيط `JavaScript`. القيمة المشتركة وخيط العمل ينقلان الحساب لخيط الواجهة فتستمر الحركة مهما انشغل المنطق.",
        explanationEn:
          "React state per frame ties motion to JavaScript-thread congestion. A shared value and worklet move computation to the UI thread so motion continues however busy logic gets.",
      },
      {
        questionAr:
          "مستخدم يقذف بطاقة سريعًا لمسافة قصيرة متوقعًا إغلاقها، لكنها تعود دائمًا لأن العتبة مسافة فقط. ما التعديل المهني؟",
        questionEn:
          "A user flicks a card fast over a short distance expecting dismissal, but it always returns because the threshold is distance only. What is the professional adjustment?",
        optionsAr: [
          "خفض عتبة المسافة إلى النصف",
          "قرار الإفلات يجمع الموضع والسرعة: تجاوز أيٍّ منهما عتبته يحسم، مع نابض يرث سرعة الإفلات",
          "إلغاء السحب واستبدال زر به",
          "إضافة تأخير قبل عودة البطاقة حتى يبدو القرار مدروسًا",
        ],
        optionsEn: [
          "Halve the distance threshold",
          "The release decision combines position and velocity: crossing either threshold commits, with a spring inheriting release velocity",
          "Remove dragging and replace it with a button",
          "Add a delay before the card returns so the decision looks considered",
        ],
        answer: 1,
        explanationAr:
          "الإحساس الأصلي يقرأ نية القذفة من السرعة لا المسافة وحدها. جمع المعيارين مع نابض وارث للسرعة يجعل الحركة تستجيب لليد لا لقاعدة جامدة.",
        explanationEn:
          "Native feel reads flick intent from velocity, not distance alone. Combining both criteria with a velocity-inheriting spring makes motion answer the hand, not a rigid rule.",
      },
      {
        questionAr:
          "مراقب الأداء يظهر خيط الواجهة عند 60 إطارًا وخيط `JavaScript` عند 25 أثناء تمرير قائمة، والحركة ناعمة لكن الضغط متأخر الاستجابة. أين المشكلة؟",
        questionEn:
          "The performance monitor shows the UI thread at 60fps and the JavaScript thread at 25 during list scrolling; motion is smooth but taps respond late. Where is the problem?",
        optionsAr: [
          "خيط الواجهة، لأن 60 رقم منخفض",
          "لا مشكلة ما دامت الحركة ناعمة",
          "خيط `JavaScript`: إعادة تصيير أو حساب ثقيل أثناء التمرير يؤخر معالجة اللمس رغم نعومة الرسم",
          "الشاشة، ويجب خفض معدل تحديثها",
        ],
        optionsEn: [
          "The UI thread, because 60 is a low number",
          "No problem as long as motion is smooth",
          "The JavaScript thread: heavy re-rendering or computation during scroll delays touch handling despite smooth drawing",
          "The screen, whose refresh rate should be lowered",
        ],
        answer: 2,
        explanationAr:
          "الخيطان مستقلان: رسم ناعم مع منطق مختنق يعني استجابة متأخرة. التشخيص بالخيط يوجه الإصلاح لتقليل التصيير والحساب لا لتغيير الحركة.",
        explanationEn:
          "The threads are independent: smooth drawing with choked logic means late response. Thread-level diagnosis directs the fix to reducing rendering and computation, not changing motion.",
      },
      {
        questionAr:
          "مستخدم فعّل تقليل الحركة في نظامه واشتكى أن تطبيقك «يتجاهله» بانزلاقات كبيرة. ما الاستجابة الصحيحة مهنيًا؟",
        questionEn:
          "A user enabled Reduce Motion in their system and complains your app 'ignores it' with large slides. What is the professionally correct response?",
        optionsAr: [
          "شرح أن الحركة جزء من هوية العلامة ولا يمكن تغييرها",
          "تقليل سرعة الانزلاق إلى النصف فقط",
          "إخفاء الشاشات المتحركة عن هذا المستخدم",
          "قراءة التفضيل بـ`useReducedMotion` واستبدال الانزلاقات بانتقالات فورية أو تلاشٍ قصير مع بقاء كل وظيفة وبديل مرئي لكل إيماءة",
        ],
        optionsEn: [
          "Explain motion is part of brand identity and cannot change",
          "Only halve the slide speed",
          "Hide animated screens from this user",
          "Read the preference with useReducedMotion and replace slides with instant transitions or short fades, keeping every function and a visible alternative per gesture",
        ],
        answer: 3,
        explanationAr:
          "تقليل الحركة متطلب وصول طبي لبعض المستخدمين، لا تفضيل ذوقي. احترامه يبسّط الحركة ولا يحذف وظيفة، وهو جزء من جودة الإنتاج لا إضافة لاحقة.",
        explanationEn:
          "Reduced motion is a medical accessibility requirement for some users, not a taste preference. Honoring it simplifies motion without deleting function, part of production quality, not a later add-on.",
      },
    ],
  },
  {
    slug: "react-native-permissions-camera-location",
    titleAr:
      "الأذونات والكاميرا والموقع في `React Native`: تجربة طلب تحترم الرفض وخصوصية تصمد أمام مراجعة المتجر",
    titleEn:
      "Permissions, camera, and location in React Native: request UX that respects denial and privacy that survives store review",
    summaryAr:
      "لا شيء يدمر ثقة مستخدم جديد أسرع من نافذة إذن تقفز في وجهه عند أول فتح دون سياق، ولا شيء يرفض تطبيقك في المراجعة أسرع من إذن لا تستطيع تبريره. يبني هذا الدرس نموذجًا ذهنيًا كاملًا للأذونات بوصفها آلة حالات (`State Machine`) لا قيمة منطقية: لم يُطلب بعد، وممنوح، ومرفوض قابل لإعادة الطلب، ومرفوض نهائيًا لا يفتحه إلا إعدادات النظام، ومقيد بسياسات. نطبق على `expo-camera` و`expo-location` و`expo-notifications` بطلب سياقي يشرح القيمة قبل نافذة النظام، ومسارات تعافٍ كريمة عند الرفض تبقي التطبيق مفيدًا، ونصوص أغراض (`Purpose Strings`) صادقة ومحددة، وبيانات خصوصية (`Privacy Manifests`) وتصريحات متجر مطابقة للسلوك الفعلي، لأن الخصوصية هنا هندسة وتجربة وامتثال في آن واحد. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "Nothing destroys a new user's trust faster than a permission dialog jumping in their face at first launch without context, and nothing gets your app rejected in review faster than a permission you cannot justify. This lesson builds a complete mental model of permissions as a state machine, not a boolean: undetermined, granted, denied but askable again, permanently denied so only system settings can reopen it, and restricted by policy. We apply it to expo-camera, expo-location, and expo-notifications with contextual requests explaining value before the system dialog, graceful denial-recovery paths keeping the app useful, honest specific purpose strings, and privacy manifests and store declarations matching actual behavior, because privacy here is engineering, experience, and compliance at once. Every pattern is tested against denial, permanent block, and store review before it counts as production ready.",
    duration: "140 دقيقة",
    source: "https://docs.expo.dev/versions/latest/sdk/camera/",
    prerequisitesAr: [
      "إتمام الوحدة الأولى من هذه الدورة: المكونات والتخطيط والتنقل، لأن شاشات الشرح المسبق والتعافي تُبنى بها.",
      "إتمام الوحدة الثانية: إدارة الحالة والتخزين المحلي، لحفظ حالة الإذن وسياق طلبه عبر الجلسات.",
      "قاعدة `React` و`TypeScript`: خطافات التأثير والحالات المميزة (`Discriminated Unions`) لنمذجة آلة الحالات.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course completed: components, layout, and navigation, because pre-permission and recovery screens are built with them.",
      "Unit 2 completed: state management and local storage, for persisting permission state and request context across sessions.",
      "A React and TypeScript base: effect hooks and discriminated unions for modeling the state machine.",
    ],
    objectivesAr: [
      "نمذجة الإذن آلة حالات كاملة والتعامل مع كل حالة بواجهة مناسبة لا بفرعين فقط.",
      "تصميم طلب سياقي: شرح قيمة قبل نافذة النظام، وتوقيت عند الحاجة الفعلية لا عند الإقلاع.",
      "تنفيذ كاميرا وموقع وإشعارات بـ`Expo` مع بدائل مفيدة عند الرفض ومسار إعدادات عند الحظر النهائي.",
      "كتابة نصوص أغراض وبيانات خصوصية وتصريحات متجر صادقة مطابقة للسلوك الفعلي.",
      "تجنب أسباب رفض المراجعة الشائعة: أذونات زائدة، وطلبات مضللة، وبيانات بلا مبرر.",
    ],
    objectivesEn: [
      "Model permission as a complete state machine and handle each state with fitting UI, not just two branches.",
      "Design contextual requests: value explanation before the system dialog, timed at real need, not at launch.",
      "Implement camera, location, and notifications with Expo, with useful denial alternatives and a settings path on permanent block.",
      "Write purpose strings, privacy manifests, and store declarations honestly matching actual behavior.",
      "Avoid common review-rejection causes: excess permissions, misleading requests, and unjustified data.",
    ],
    explanationAr: [
      "الخطأ الجذري في التعامل مع الأذونات اختزالها في قيمة منطقية «مسموح/ممنوع». الواقع **آلة حالات**: `undetermined` لم يُطلب بعد فتستطيع الطلب، و`granted` ممنوح، و`denied` مع `canAskAgain` مرفوض لكن النظام يسمح بإعادة الطلب، و`denied` دونها محظور نهائيًا فلا نافذة ستظهر مهما طلبت والطريق الوحيد إعدادات النظام، وحالات مقيدة بسياسات أبوية أو مؤسسية. كل حالة تحتاج واجهة مختلفة: شرح وطلب، أو استخدام مباشر، أو إعادة شرح بقيمة أوضح، أو زر يفتح الإعدادات مع شرح خطوات، أو بديل كامل بلا الميزة. شيفرة تفرع على منطقي واحد ستطلب في لحظة صامتة لا تظهر فيها نافذة، فيظن المستخدم أن زرّك معطل، أو ستعرض شرحًا لمستخدم منح الإذن أصلًا.",
      "قاعدة التجربة الأولى: **لا تطلب عند الإقلاع أبدًا**. نافذة نظام بلا سياق تُرفض غريزيًا، والرفض المبكر قد يصبح نهائيًا فيحرق فرصتك الوحيدة. النمط الاحترافي طلب سياقي على ثلاث خطوات: المستخدم يلمس فعلًا يحتاج الإذن (زر «مسح رمز»)، فتظهر شاشة شرح مسبق (`Pre-Permission Screen`) من تصميمك تشرح بجملة صادقة ماذا ستفعل بالكاميرا وماذا لن تفعل، ثم عند موافقته تظهر نافذة النظام فيقبل بوعي. الشرح المسبق ليس حيلة إقناع؛ إن رفض فيه لا تحرق طلب النظام أصلًا وتبقى فرصتك محفوظة لوقت يقتنع فيه. وقس معدلات القبول قبل الشرح وبعده، فهي مقياس ثقة حقيقي لا رقم تجميلي.",
      "لكل إذن حساسيته. **الكاميرا** (`expo-camera`) تحتاج نص غرض محددًا في إعدادات `Expo` يترجم إلى `Info.plist` وبيان `Android`، وبديلًا عند الرفض كإدخال يدوي للرمز. **الموقع** (`expo-location`) درجات: دقة تقريبية تكفي أغلب الميزات وتُمنح أسرع، وموقع أثناء الاستخدام يختلف جذريًا عن موقع دائم في الخلفية الذي يثير مراجعة صارمة ويحتاج مبررًا قويًا وتصريحًا خاصًا في المتجرين؛ اطلب أدنى درجة تحقق الميزة. **الإشعارات** (`expo-notifications`) إذنها في `iOS` طلب صريح وفي `Android` الحديث أيضًا، وطلبها قبل أن يفهم المستخدم قيمتها يضمن رفضًا دائمًا يخسرك قناة تواصل كاملة؛ اطلبها بعد أول قيمة محققة، كإتمام درس، مع شرح نوع الإشعارات وتكرارها بصدق.",
      "الخصوصية امتثال موثق لا نية حسنة. **نصوص الأغراض** يجب أن تكون محددة وصادقة: «نستخدم الكاميرا لمسح رمز الدرس فقط ولا نحفظ صورًا» تصمد، و«لتحسين تجربتك» تُرفض. **بيان الخصوصية** (`Privacy Manifest`) في `iOS` يعلن واجهات حساسة وبيانات تجمعها مكتباتك، وتصريحات `App Privacy` في `App Store` وقسم `Data Safety` في `Google Play` يجب أن تطابق سلوكك الفعلي وسلوك حزم الطرف الثالث التي تضمّنها، لأن المراجع والأنظمة الآلية يقارنون التصريح بالشيفرة. اطلب أذونات أقل مما تظن أنك تحتاج: كل إذن في بيانك سؤال مراجعة محتمل وعبء ثقة عند المستخدم، وحذف إذن غير مستخدم من مكتبة مضمّنة عبر إعدادات `Expo` عمل احترافي لا تفصيل. القاعدة الجامعة: **بيانات لا تجمعها لا تحتاج حمايتها ولا تبريرها ولا تخسر بسببها مراجعة**.",
    ],
    explanationEn: [
      "The root error in permission handling is reducing it to a boolean 'allowed/forbidden'. Reality is a **state machine**: undetermined not yet asked so you may request, granted, denied with canAskAgain refused but the system permits re-asking, denied without it permanently blocked so no dialog will appear however often you request and the only path is system settings, plus states restricted by parental or enterprise policy. Each state needs different UI: explain and request, use directly, re-explain with clearer value, a button opening settings with step guidance, or a full alternative without the feature. Code branching on one boolean will request into silence where no dialog appears, making users think your button is broken, or show explanations to users who already granted.",
      "The first experience rule: **never request at launch**. A context-free system dialog is refused instinctively, and early refusal may become permanent, burning your only chance. The professional pattern is a contextual request in three steps: the user taps an action needing the permission ('Scan code' button), a pre-permission screen of your design explains in one honest sentence what you will and will not do with the camera, then on their agreement the system dialog appears and they accept knowingly. The pre-screen is not a persuasion trick; if they refuse there you never burn the system request and your chance survives for when they are convinced. Measure acceptance rates before and after the explanation; they are a real trust metric, not a cosmetic number.",
      "Each permission has its sensitivity. **Camera** (expo-camera) needs a specific purpose string in Expo config translating to Info.plist and the Android manifest, plus a denial alternative like manual code entry. **Location** (expo-location) comes in grades: approximate accuracy suffices for most features and is granted faster, while when-in-use differs radically from always-on background location, which triggers strict review and needs strong justification and special declarations in both stores; request the lowest grade achieving the feature. **Notifications** (expo-notifications) require explicit request on iOS and modern Android alike, and asking before users understand their value guarantees permanent refusal losing you a whole communication channel; request after first realized value, such as completing a lesson, honestly explaining notification types and frequency.",
      "Privacy is documented compliance, not good intent. **Purpose strings** must be specific and honest: 'We use the camera only to scan the lesson code and store no photos' survives, while 'to improve your experience' gets rejected. The iOS **privacy manifest** declares sensitive APIs and data your libraries collect, and App Privacy declarations in the App Store plus the Data Safety section in Google Play must match your actual behavior and that of third-party packages you bundle, because reviewers and automated systems compare declaration against code. Request fewer permissions than you think you need: every permission in your manifest is a potential review question and a trust burden on the user, and removing an unused permission from a bundled library via Expo config is professional work, not a detail. The unifying rule: **data you do not collect needs no protection, no justification, and loses you no review**.",
    ],
    sections: [
      {
        title: {
          ar: "آلة حالات الإذن: واجهة لكل حالة لا فرعان",
          en: "The permission state machine: UI for every state, not two branches",
        },
        paragraphs: {
          ar: [
            "نمذج حالة الإذن نوعًا مميزًا في `TypeScript` واشتق الواجهة منه بدالة نقية قابلة للاختبار. الحالات الخمس عمليًا: غير محدد يعرض شرحًا وزر طلب، وممنوح يعرض الميزة، ومرفوض قابل لإعادة الطلب يعرض شرح قيمة أوضح وزر محاولة ثانية بلا إلحاح، ومحظور نهائيًا يعرض شرح خطوات وزر فتح إعدادات النظام، ومقيد يعرض بديلًا كاملًا بلا ميزة. لاحظ أن «إعادة الطلب» ليست زرًا يضغطه المستخدم عبثًا: إن كان `canAskAgain` خاطئًا فطلب النظام صامت لا نافذة فيه، وعرض زر «امنح الإذن» حينها كذب واجهة يهدم الثقة. الدالة النقية التالية تفصل القرار عن العرض فتُختبر كل حالة دون جهاز.",
            "احفظ سياقًا خفيفًا محليًا: هل رأى المستخدم الشرح المسبق؟ ومتى رفض آخر مرة؟ فلا تعيد إزعاجه كل فتح؛ إعادة عرض شرح بعد أسبوع أو عند لمسه الميزة مجددًا احترام، وإلحاح كل جلسة دفع نحو الحظر النهائي وحذف التطبيق. وعند عودة المستخدم من إعدادات النظام أعد قراءة الحالة عند تركيز الشاشة (`useFocusEffect`) لأن المنح حدث خارج تطبيقك؛ واجهة لا تتحدث بعد منح يدوي تجعل المستخدم يظن أن المنح لم ينفع. هذه التفاصيل الصغيرة هي الفرق بين إذن «يعمل» وتجربة إذن ناضجة.",
          ],
          en: [
            "Model permission state as a discriminated TypeScript type and derive UI from it with a pure testable function. The five practical states: undetermined shows explanation and request button, granted shows the feature, denied-but-askable shows clearer value explanation and a retry button without nagging, permanently blocked shows step guidance and an open-system-settings button, and restricted shows a full alternative without the feature. Note 're-request' is not a button users press in vain: if canAskAgain is false the system request is silent with no dialog, and showing a 'Grant permission' button then is interface lying that destroys trust. The pure function below separates decision from rendering so every state is testable without a device.",
            "Persist light context locally: has the user seen the pre-explanation? When did they last refuse? So you do not nag every launch; re-showing explanation after a week or when they touch the feature again is respect, while nagging every session pushes toward permanent block and uninstall. When the user returns from system settings, re-read state on screen focus (useFocusEffect) because the grant happened outside your app; UI not updating after a manual grant makes users think granting did nothing. These small details separate a permission that 'works' from a mature permission experience.",
          ],
        },
        code: {
          language: "ts",
          snippet: `export type PermissionState =
  | { kind: "undetermined" }
  | { kind: "granted" }
  | { kind: "denied-askable"; refusals: number }
  | { kind: "blocked" }
  | { kind: "restricted" };

export type PermissionUi =
  | { screen: "explain-and-request" }
  | { screen: "feature" }
  | { screen: "re-explain"; showRetry: boolean }
  | { screen: "open-settings"; steps: string[] }
  | { screen: "alternative-only" };

export function permissionUi(state: PermissionState): PermissionUi {
  switch (state.kind) {
    case "undetermined":
      return { screen: "explain-and-request" };
    case "granted":
      return { screen: "feature" };
    case "denied-askable":
      // After two refusals stop pushing; keep the alternative.
      return { screen: "re-explain", showRetry: state.refusals < 2 };
    case "blocked":
      return {
        screen: "open-settings",
        steps: ["افتح الإعدادات", "اختر التطبيق", "فعّل الإذن ثم عد"],
      };
    case "restricted":
      return { screen: "alternative-only" };
  }
}`,
          explanation: {
            ar: "نوع مميز ودالة نقية شاملة: كل حالة لها شاشة، والمحظور نهائيًا لا يعرض زر طلب صامت بل خطوات إعدادات، والإلحاح يتوقف بعد رفضين.",
            en: "A discriminated type and exhaustive pure function: every state has a screen, permanent block shows settings steps not a silent request button, and nagging stops after two refusals.",
          },
          expectedOutput:
            "Each of the five states maps to exactly one honest screen; blocked users get settings steps, never a dead request button.",
        },
        table: {
          title: {
            ar: "جدول قرار: حالة الإذن وواجهتها الصادقة",
            en: "Decision table: permission state and its honest UI",
          },
          headers: {
            ar: ["الحالة", "نافذة نظام؟", "الواجهة", "الممنوع"],
            en: ["State", "System dialog?", "UI", "Forbidden"],
          },
          rows: [
            {
              cellsAr: [
                "غير محدد",
                "نعم عند الطلب",
                "شرح مسبق ثم طلب سياقي",
                "الطلب عند الإقلاع بلا سياق",
              ],
              cellsEn: [
                "Undetermined",
                "Yes on request",
                "Pre-explanation then contextual request",
                "Requesting at launch without context",
              ],
            },
            {
              cellsAr: [
                "ممنوح",
                "لا حاجة",
                "الميزة مباشرة",
                "إعادة شرح أو طلب زائد",
              ],
              cellsEn: [
                "Granted",
                "Not needed",
                "The feature directly",
                "Redundant explanation or request",
              ],
            },
            {
              cellsAr: [
                "مرفوض قابل لإعادة الطلب",
                "نعم",
                "قيمة أوضح وبديل مفيد",
                "إلحاح كل جلسة",
              ],
              cellsEn: [
                "Denied, askable",
                "Yes",
                "Clearer value plus useful alternative",
                "Nagging every session",
              ],
            },
            {
              cellsAr: [
                "محظور نهائيًا",
                "لا، صامت",
                "خطوات وزر إعدادات النظام",
                "زر «امنح» لا يفعل شيئًا",
              ],
              cellsEn: [
                "Permanently blocked",
                "No, silent",
                "Steps plus system-settings button",
                "A 'Grant' button doing nothing",
              ],
            },
            {
              cellsAr: [
                "مقيد بسياسة",
                "لا",
                "بديل كامل بلا الميزة",
                "محاولة تجاوز القيد",
              ],
              cellsEn: [
                "Policy-restricted",
                "No",
                "Full alternative without feature",
                "Trying to bypass the restriction",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: طلب صامت يبدو زرًا معطلًا",
            en: "Warning: a silent request looks like a broken button",
          },
          body: {
            ar: "حين يكون الإذن محظورًا نهائيًا وزرّك يستدعي طلب النظام، لا يحدث شيء مرئي إطلاقًا. المستخدم لا يعرف آلة الحالات؛ يعرف أن زرّك ميت. افحص `canAskAgain` دائمًا وحوّل الواجهة لمسار الإعدادات بدل الطلب الصامت.",
            en: "When permission is permanently blocked and your button calls the system request, nothing visible happens at all. Users do not know state machines; they know your button is dead. Always check canAskAgain and switch UI to the settings path instead of a silent request.",
          },
        },
      },
      {
        title: {
          ar: "كاميرا وموقع وإشعارات: أدنى درجة تحقق الميزة",
          en: "Camera, location, notifications: the lowest grade achieving the feature",
        },
        paragraphs: {
          ar: [
            "طبّق النمط على ثلاث ميزات حقيقية. مسح رمز درس بالكاميرا: شرح مسبق، وطلب عند اللمس، وبديل إدخال يدوي يعمل دائمًا حتى بلا إذن، فلا يصبح الرفض طريقًا مسدودًا. موقع لاقتراح مجموعات دراسة قريبة: دقة تقريبية أثناء الاستخدام فقط، لأن المدينة تكفي ولا حاجة لإحداثيات دقيقة ولا تتبع خلفي؛ كل درجة أعلى تكلفة ثقة ومراجعة بلا قيمة إضافية. إشعارات تذكير بالمراجعة: طلب بعد إتمام أول درس مع شرح «تذكير واحد يوميًا بموعد تختاره، وإيقافه من الإعدادات»، فالقيمة مفهومة والتكرار معلوم. لاحظ الخيط الجامع: **البديل عند الرفض جزء من تصميم الميزة** لا رقعة بعد شكوى، وميزة تنهار كليًا عند رفض إذن واحد ميزة مصممة ناقصة.",
            "في إعدادات `Expo` (`app.json` أو `app.config.ts`) عرّف إضافات (`Plugins`) الحزم بنصوص أغراض محددة لكل منصة، واحذف أذونات تضيفها مكتبات ولا تستخدمها عبر `blockedPermissions` في `Android` وإعدادات الإضافات. راجع بيان البناء النهائي فعليًا لا افتراضًا: إذن موقع دقيق تسرب من مكتبة تحليلات قد يرفض مراجعتك أو يفاجئ مستخدمك في صفحة المتجر. وعلى `Android` انتبه أن بعض الأذونات تُمنح عند التثبيت وأخرى وقت التشغيل، وعلى `iOS` أن نص الغرض يظهر حرفيًا في نافذة النظام، فاكتبه بلغة المستخدم وبجملة واحدة صادقة لا بلغة قانونية مراوغة.",
          ],
          en: [
            "Apply the pattern to three real features. Scanning a lesson code with camera: pre-explanation, request on tap, and a manual-entry alternative always working even without permission, so refusal is never a dead end. Location for suggesting nearby study groups: approximate accuracy, when-in-use only, because city suffices with no need for precise coordinates or background tracking; every higher grade costs trust and review with no added value. Review-reminder notifications: request after completing the first lesson explaining 'one reminder daily at a time you choose, disable in settings', so value is understood and frequency known. Note the common thread: **the denial alternative is part of feature design**, not a patch after complaints, and a feature collapsing entirely on one refused permission is an incompletely designed feature.",
            "In Expo config (app.json or app.config.ts) define package plugins with specific purpose strings per platform, and remove permissions libraries add that you do not use via blockedPermissions on Android and plugin settings. Inspect the final build manifest actually, not by assumption: a precise-location permission leaked from an analytics library can reject your review or surprise users on your store page. On Android note some permissions grant at install and others at runtime, and on iOS the purpose string appears literally in the system dialog, so write it in the user's language in one honest sentence, not evasive legalese.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Button, Linking, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";

export function ScanLessonCode({ onCode }: { onCode: (code: string) => void }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [explained, setExplained] = useState(false);

  if (!permission) return <Text>جارٍ التحقق من الإذن...</Text>;

  if (permission.granted) {
    return (
      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={({ data }) => onCode(data)}
      />
    );
  }

  if (!explained) {
    return (
      <View style={{ padding: 20, gap: 12 }}>
        <Text>نستخدم الكاميرا لمسح رمز الدرس فقط، ولا نحفظ أي صور.</Text>
        <Button title="متابعة" onPress={() => setExplained(true)} />
        <Button title="إدخال الرمز يدويًا" onPress={() => onCode("manual")} />
      </View>
    );
  }

  if (!permission.canAskAgain) {
    return (
      <View style={{ padding: 20, gap: 12 }}>
        <Text>الكاميرا محظورة لهذا التطبيق. فعّلها من إعدادات النظام ثم عد.</Text>
        <Button title="فتح الإعدادات" onPress={() => Linking.openSettings()} />
        <Button title="إدخال الرمز يدويًا" onPress={() => onCode("manual")} />
      </View>
    );
  }

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Button title="منح إذن الكاميرا" onPress={requestPermission} />
      <Button title="إدخال الرمز يدويًا" onPress={() => onCode("manual")} />
    </View>
  );
}`,
          explanation: {
            ar: "شرح مسبق قبل نافذة النظام، وبديل يدوي حاضر في كل حالة رفض، ومسار إعدادات عند الحظر النهائي بدل زر طلب صامت.",
            en: "Pre-explanation before the system dialog, a manual alternative present in every denial state, and a settings path on permanent block instead of a silent request button.",
          },
          expectedOutput:
            "Users see why before the system dialog, can always type the code manually, and blocked users get a working settings path.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الشرح المسبق يحفظ طلب النظام",
            en: "Tip: the pre-explanation preserves the system request",
          },
          body: {
            ar: "رفض داخل شاشتك التفسيرية لا يحرق طلب نظام قد يصبح نهائيًا؛ تستطيع إعادة الشرح لاحقًا بقيمة أوضح. أما رفض نافذة النظام فقد يغلق الباب. لهذا الشرح المسبق حماية لفرصتك واحترام لقرار المستخدم معًا.",
            en: "Refusal inside your explanatory screen does not burn a system request that may become permanent; you can re-explain later with clearer value. Refusing the system dialog may close the door. The pre-explanation thus protects your chance and respects the user's decision together.",
          },
        },
      },
      {
        title: {
          ar: "خصوصية تصمد أمام المراجعة: تصريح يطابق سلوكًا",
          en: "Privacy that survives review: declaration matching behavior",
        },
        paragraphs: {
          ar: [
            "مراجع المتجر يقارن ثلاثة أشياء: ما تطلبه شيفرتك وبيانك، وما تصرح به في نماذج الخصوصية، وما يراه في التطبيق فعليًا. أي فجوة بينها سبب رفض أو استفسار يؤخر إصدارك أسابيع. أسباب الرفض الشائعة في هذا الباب: إذن موقع دائم لميزة تعمل أثناء الاستخدام، ونص غرض غامض، وجمع بيانات عبر مكتبة طرف ثالث غير مصرح بها، وطلب إذن قبل أي قيمة أو بضغط مضلل كزر «متابعة» يخفي طلبًا. العلاج منهجي: جرد أذونات وبيانات فعلي من بناء الإصدار، ومطابقته بنماذج `App Privacy` و`Data Safety` بندًا بندًا، وحذف كل ما لا يبرر، وتوثيق مبرر كل إذن باقٍ بجملة تستطيع قولها لمراجع ومستخدم معًا دون تردد.",
            "بيان الخصوصية (`Privacy Manifest`) في `iOS` يمتد لمكتباتك: حزم تستخدم واجهات حساسة كتخزين تفضيلات أو طوابع ملفات تحتاج إعلان أسباب معتمدة، وحزم تجمع بيانات تحتاج إعلان أنواعها وربطها بالهوية وتتبعها. في مشروع `Expo` تدير الإضافات كثيرًا من هذا، لكن مسؤولية المطابقة النهائية عليك لا على المكتبة. وقاعدة ذهبية أخيرة: **قلّل الجمع أصلًا**؛ موقع تقريبي يغني عن دقيق، ومعالجة على الجهاز تغني عن إرسال صور لخادم، وإحصاء مجهول مجمع يغني عن تتبع فردي. كل بيان لا تجمعه تبسيط لهندستك ومراجعتك وثقة مستخدمك في ضربة واحدة، وهو أقوى موقف خصوصية ممكن لأنه بنيوي لا وعدي.",
          ],
          en: [
            "A store reviewer compares three things: what your code and manifest request, what you declare in privacy forms, and what they actually see in the app. Any gap among them is a rejection or inquiry delaying your release weeks. Common rejection causes here: always-on location for a when-in-use feature, a vague purpose string, data collection via an undeclared third-party library, and requesting permission before any value or with misleading pressure like a 'Continue' button hiding a request. The cure is methodical: inventory actual permissions and data from the release build, match it item by item against App Privacy and Data Safety forms, delete everything unjustified, and document each remaining permission's justification in a sentence you can say to reviewer and user alike without hesitation.",
            "The iOS privacy manifest extends to your libraries: packages using sensitive APIs like preference storage or file timestamps need approved-reason declarations, and packages collecting data need declaring its types, identity linkage, and tracking. In an Expo project plugins manage much of this, but final matching responsibility is yours, not the library's. A final golden rule: **reduce collection itself**; approximate location replaces precise, on-device processing replaces sending photos to a server, anonymous aggregated statistics replace individual tracking. Every datum you do not collect simplifies your engineering, your review, and user trust in one stroke, the strongest possible privacy position because it is structural, not promissory.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// app.config.ts (excerpt): specific purpose strings,
// unused library permissions explicitly blocked.
export default {
  expo: {
    name: "Sanad Academy",
    ios: {
      infoPlist: {
        NSCameraUsageDescription:
          "نستخدم الكاميرا لمسح رمز الدرس فقط، ولا نحفظ أي صور.",
        NSLocationWhenInUseUsageDescription:
          "نستخدم موقعك التقريبي لاقتراح مجموعات دراسة قريبة من مدينتك.",
      },
    },
    android: {
      permissions: ["CAMERA", "ACCESS_COARSE_LOCATION", "POST_NOTIFICATIONS"],
      blockedPermissions: [
        "ACCESS_FINE_LOCATION",
        "ACCESS_BACKGROUND_LOCATION",
        "RECORD_AUDIO",
      ],
    },
    plugins: [
      ["expo-camera", { cameraPermission: "مسح رمز الدرس فقط دون حفظ صور." }],
      ["expo-location", { locationWhenInUsePermission: "اقتراح مجموعات قريبة بمدينتك." }],
      "expo-notifications",
    ],
  },
};
// Review checklist before submission:
// 1. Manifest permissions == declared privacy forms, item by item.
// 2. Every purpose string specific, honest, user-language.
// 3. No background location, no precise location, no audio:
//    blocked explicitly so libraries cannot re-add them.
// 4. Denial alternatives tested for camera/location/notifications.`,
          explanation: {
            ar: "نصوص أغراض محددة بلغة المستخدم، وأذونات دنيا معلنة، وحظر صريح لما قد تضيفه المكتبات، وقائمة مطابقة قبل التقديم.",
            en: "Specific user-language purpose strings, minimal declared permissions, explicit blocking of what libraries might add, and a matching checklist before submission.",
          },
          expectedOutput:
            "The release manifest contains only justified permissions, purpose strings read honestly in the system dialog, and privacy forms match item by item.",
        },
        table: {
          title: {
            ar: "جدول قرار: درجة الإذن مقابل قيمة الميزة",
            en: "Decision table: permission grade versus feature value",
          },
          headers: {
            ar: ["الميزة", "الدرجة الكافية", "الدرجة المفرطة", "ثمن الإفراط"],
            en: [
              "Feature",
              "Sufficient grade",
              "Excessive grade",
              "Price of excess",
            ],
          },
          rows: [
            {
              cellsAr: [
                "مجموعات قريبة",
                "موقع تقريبي أثناء الاستخدام",
                "دقيق دائم في الخلفية",
                "مراجعة صارمة ورفض مستخدم",
              ],
              cellsEn: [
                "Nearby groups",
                "Approximate, when-in-use",
                "Precise, always background",
                "Strict review and user refusal",
              ],
            },
            {
              cellsAr: [
                "مسح رمز درس",
                "كاميرا عند اللمس فقط",
                "كاميرا وميكروفون ومكتبة صور",
                "أسئلة مراجعة بلا قيمة",
              ],
              cellsEn: [
                "Scan lesson code",
                "Camera on tap only",
                "Camera, microphone, photo library",
                "Review questions with no value",
              ],
            },
            {
              cellsAr: [
                "تذكير مراجعة",
                "إشعار بعد أول قيمة محققة",
                "طلب عند أول إقلاع",
                "رفض دائم يخسر القناة",
              ],
              cellsEn: [
                "Review reminder",
                "Notification after first realized value",
                "Request at first launch",
                "Permanent refusal losing the channel",
              ],
            },
            {
              cellsAr: [
                "إحصاء استخدام",
                "مجمع مجهول على الجهاز",
                "تتبع فردي عبر تطبيقات",
                "تصريح تتبع وموافقات إضافية",
              ],
              cellsEn: [
                "Usage statistics",
                "Aggregated anonymous on-device",
                "Individual cross-app tracking",
                "Tracking declaration and extra consents",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: إذن مكتبة طرف ثالث مسؤوليتك أنت",
            en: "Security: a third-party library's permission is your responsibility",
          },
          body: {
            ar: "المراجع والمستخدم يريان تطبيقك لا مكتباتك. إذن تسرب من حزمة تحليلات أو إعلانات يظهر باسمك في صفحة المتجر وبيانك. اجرد بيان بناء الإصدار فعليًا، واحظر ما لا تستخدمه صراحة، ولا تضف مكتبة قبل قراءة أذوناتها وبياناتها.",
            en: "Reviewer and user see your app, not your libraries. A permission leaked from an analytics or ads package appears under your name on the store page and manifest. Inventory the release build manifest actually, block what you do not use explicitly, and never add a library before reading its permissions and data practices.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "طلب كل الأذونات عند أول إقلاع",
          en: "Requesting all permissions at first launch",
        },
        body: {
          ar: "سلسلة نوافذ بلا سياق تُرفض كلها غريزيًا وقد تُحظر نهائيًا، فتخسر ميزاتك قبل أن يرى المستخدم قيمة واحدة. اطلب كل إذن عند لمس ميزته مع شرح مسبق، ووزع الطلبات على رحلة الاستخدام لا على لحظة التثبيت.",
          en: "A chain of context-free dialogs gets refused instinctively and may be permanently blocked, losing your features before the user sees one value. Request each permission when its feature is touched with a pre-explanation, distributing requests across the usage journey, not the install moment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ميزة تنهار كليًا عند رفض إذن",
          en: "A feature collapsing entirely on permission denial",
        },
        body: {
          ar: "شاشة فارغة أو زر ميت عند الرفض يعاقب قرارًا مشروعًا ويدفع لحذف التطبيق. صمّم بديلًا مفيدًا لكل ميزة إذن: إدخال يدوي، واختيار مدينة يدوي، وتذكير داخل التطبيق، فتبقى القيمة ولو نقصت الراحة.",
          en: "An empty screen or dead button on denial punishes a legitimate decision and pushes uninstall. Design a useful alternative per permission feature: manual entry, manual city choice, in-app reminder, so value remains even if convenience drops.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تصريح خصوصية لا يطابق السلوك",
          en: "A privacy declaration not matching behavior",
        },
        body: {
          ar: "إعلان «لا نجمع بيانات» بينما مكتبة تحليلات ترسل معرفات، أو نص غرض يعد بعدم الحفظ بينما ترفع صورًا لخادم، خيانة ثقة وسبب رفض وحذف لاحق. طابق التصريح بالبناء الفعلي بندًا بندًا قبل كل تقديم، وقلّل الجمع حتى يسهل الصدق.",
          en: "Declaring 'we collect no data' while an analytics library sends identifiers, or a purpose string promising no storage while uploading photos to a server, is a trust betrayal and cause for rejection and later removal. Match declaration to actual build item by item before every submission, and reduce collection until honesty is easy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تدفق موقع تقريبي ببديل يدوي كامل",
          en: "Exercise 1: approximate-location flow with a full manual alternative",
        },
        prompt: {
          ar: "ابنِ شاشة اقتراح مجموعات دراسة قريبة تطلب موقعًا تقريبيًا أثناء الاستخدام بعد شرح مسبق، وتعرض اختيار مدينة يدويًا مكافئًا عند أي رفض أو حظر، دون طلب موقع دقيق أو خلفي إطلاقًا.",
          en: "Build a nearby study-group suggestion screen requesting approximate when-in-use location after a pre-explanation, offering equivalent manual city selection on any denial or block, never requesting precise or background location.",
        },
        requirements: {
          ar: [
            "شرح مسبق يذكر التقريب وعدم التتبع الخلفي صراحة قبل نافذة النظام.",
            "حالات الإذن الخمس كلها لها واجهة، والمحظور يعرض خطوات إعدادات وبديلًا يدويًا.",
            "اختيار المدينة اليدوي يعطي النتيجة نفسها، فلا عقوبة وظيفية على الرفض.",
          ],
          en: [
            "Pre-explanation explicitly stating approximation and no background tracking before the system dialog.",
            "All five permission states have UI, and blocked shows settings steps plus manual alternative.",
            "Manual city selection yields the same result, so no functional penalty for refusal.",
          ],
        },
        hint: {
          ar: "استخدم خطاف أذونات الموقع الأمامي من `expo-location` وافحص `canAskAgain` قبل عرض أي زر طلب.",
          en: "Use the foreground-location permission hook from expo-location and check canAskAgain before showing any request button.",
        },
        solution: {
          language: "tsx",
          code: `import { Button, Linking, Text, View } from "react-native";
import * as Location from "expo-location";
import { useState } from "react";

const CITIES = ["القاهرة", "الرياض", "عمّان", "الدار البيضاء"];

export function NearbyGroups({ onCity }: { onCity: (city: string) => void }) {
  const [permission, requestPermission] =
    Location.useForegroundPermissions();
  const [explained, setExplained] = useState(false);

  const manualPicker = (
    <View style={{ gap: 8 }}>
      <Text>أو اختر مدينتك يدويًا:</Text>
      {CITIES.map((city) => (
        <Button key={city} title={city} onPress={() => onCity(city)} />
      ))}
    </View>
  );

  if (!permission) return <Text>جارٍ التحقق...</Text>;

  if (permission.granted) {
    return (
      <View style={{ padding: 20, gap: 12 }}>
        <Text>سنقترح مجموعات قرب مدينتك بموقع تقريبي فقط.</Text>
        <Button
          title="استخدام موقعي التقريبي"
          onPress={async () => {
            const pos = await Location.getCurrentPositionAsync({
              accuracy: Location.Accuracy.Low,
            });
            onCity("near:" + pos.coords.latitude.toFixed(1));
          }}
        />
        {manualPicker}
      </View>
    );
  }

  if (!explained) {
    return (
      <View style={{ padding: 20, gap: 12 }}>
        <Text>
          نستخدم موقعك التقريبي أثناء استخدام التطبيق فقط لاقتراح مجموعات
          قريبة، دون تتبع في الخلفية ودون إحداثيات دقيقة.
        </Text>
        <Button title="متابعة" onPress={() => setExplained(true)} />
        {manualPicker}
      </View>
    );
  }

  if (!permission.canAskAgain) {
    return (
      <View style={{ padding: 20, gap: 12 }}>
        <Text>الموقع محظور لهذا التطبيق. فعّله من الإعدادات أو اختر مدينتك.</Text>
        <Button title="فتح الإعدادات" onPress={() => Linking.openSettings()} />
        {manualPicker}
      </View>
    );
  }

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Button title="منح إذن الموقع التقريبي" onPress={requestPermission} />
      {manualPicker}
    </View>
  );
}`,
          explanation: {
            ar: "دقة منخفضة مقصودة، وشرح يصرح بالتقريب وغياب التتبع، وبديل يدوي مكافئ في كل حالة، فالرفض قرار محترم لا عقوبة.",
            en: "Deliberately low accuracy, explanation declaring approximation and no tracking, and an equivalent manual alternative in every state, so refusal is a respected decision, not a penalty.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جرد أذونات وبيانات قبل تقديم للمتجر",
          en: "Exercise 2: a permission and data inventory before store submission",
        },
        prompt: {
          ar: "اجرد تطبيقًا تبنيه أو مثالًا واقعيًا: كل إذن في بيان بناء الإصدار، ومصدره (شيفرتك أم مكتبة)، ومبرره بجملة، وبند تصريح الخصوصية المقابل، ثم احذف أو احظر كل ما لا يبرر ووثّق القرارات.",
          en: "Inventory an app you build or a realistic example: every permission in the release build manifest, its source (your code or a library), its one-sentence justification, and the matching privacy-declaration item, then delete or block everything unjustified and document decisions.",
        },
        requirements: {
          ar: [
            "الجرد من بناء إصدار فعلي أو بيانه، لا من ذاكرة ما تظن أنك طلبته.",
            "كل إذن باقٍ له مبرر جملة واحدة تصمد أمام مراجع ومستخدم معًا.",
            "كل إذن محذوف أو محظور موثق بسبب وطريقة حظر صريحة في الإعدادات.",
          ],
          en: [
            "Inventory from an actual release build or its manifest, not memory of what you think you requested.",
            "Every remaining permission has a one-sentence justification surviving reviewer and user alike.",
            "Every deleted or blocked permission is documented with reason and explicit blocking method in config.",
          ],
        },
        hint: {
          ar: "ابحث في مخرجات البناء عن بيان `Android` المدمج وقائمة `Info.plist`، وقارنهما بقائمة مكتباتك واحدة واحدة لتعرف مصدر كل إذن غريب.",
          en: "Search build output for the merged Android manifest and Info.plist keys, comparing them against your library list one by one to find each strange permission's source.",
        },
        solution: {
          language: "ts",
          code: `// docs/permission-inventory.ts — living inventory, reviewed
// before every store submission against the release build.
export const permissionInventory = [
  {
    permission: "CAMERA",
    source: "expo-camera (our scan feature)",
    justification: "Scan the lesson code on tap; no photos stored.",
    declaration: "App Privacy: no data collected via camera.",
    decision: "keep",
  },
  {
    permission: "ACCESS_COARSE_LOCATION",
    source: "expo-location (nearby groups)",
    justification: "Approximate city-level suggestions, when-in-use.",
    declaration: "Data Safety: approximate location, not shared.",
    decision: "keep",
  },
  {
    permission: "ACCESS_FINE_LOCATION",
    source: "transitive analytics library",
    justification: "None. City level suffices for every feature.",
    declaration: "Would force precise-location declaration.",
    decision: "block via blockedPermissions",
  },
  {
    permission: "RECORD_AUDIO",
    source: "expo-camera default plugin options",
    justification: "None. We scan codes, never record audio.",
    declaration: "Would alarm users and reviewers alike.",
    decision: "block via blockedPermissions + plugin option",
  },
  {
    permission: "POST_NOTIFICATIONS",
    source: "expo-notifications (review reminders)",
    justification: "One daily reminder at a user-chosen time.",
    declaration: "Requested only after first completed lesson.",
    decision: "keep, contextual request only",
  },
] as const;

// Submission gate: build fails review prep if any entry
// lacks justification or declaration mapping.
export function inventoryProblems(): string[] {
  return permissionInventory
    .filter((entry) => !entry.justification || !entry.declaration)
    .map((entry) => entry.permission);
}`,
          explanation: {
            ar: "جرد حي يربط كل إذن بمصدره ومبرره وبند تصريحه وقراره، وبوابة تفحص اكتماله قبل أي تقديم للمتجر.",
            en: "A living inventory tying each permission to source, justification, declaration item, and decision, with a gate checking completeness before any store submission.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإذن آلة حالات لا منطقي: غير محدد وممنوح ومرفوض قابل ومحظور نهائيًا ومقيد، ولكل واجهته.",
      "لا طلب عند الإقلاع: شرح مسبق سياقي عند لمس الميزة يحفظ طلب النظام ويبني الثقة.",
      "اطلب أدنى درجة تحقق الميزة: تقريبي لا دقيق، وأثناء الاستخدام لا دائم، وعند الحاجة لا مقدمًا.",
      "البديل عند الرفض جزء من تصميم الميزة، والمحظور نهائيًا طريقه إعدادات النظام لا زر صامت.",
      "تصريح الخصوصية يطابق بناء الإصدار بندًا بندًا، وبيانات لا تجمعها لا تحتاج تبريرها أصلًا.",
    ],
    takeawaysEn: [
      "Permission is a state machine, not a boolean: undetermined, granted, denied-askable, blocked, restricted, each with its UI.",
      "No request at launch: a contextual pre-explanation at feature touch preserves the system request and builds trust.",
      "Request the lowest grade achieving the feature: approximate not precise, when-in-use not always, at need not in advance.",
      "The denial alternative is part of feature design, and permanent block's path is system settings, not a silent button.",
      "Privacy declaration matches the release build item by item, and data you never collect needs no justification at all.",
    ],
    glossary: [
      {
        term: "Permission State Machine",
        definition: {
          ar: "آلة حالات الإذن: نموذج حالاته الكاملة من غير محدد إلى محظور نهائيًا ولكل واجهتها.",
          en: "Permission state machine: the full model of its states from undetermined to permanently blocked, each with its UI.",
        },
      },
      {
        term: "Purpose String",
        definition: {
          ar: "نص الغرض: جملة تظهر في نافذة نظام `iOS` تشرح سبب طلب الإذن ويجب أن تكون محددة صادقة.",
          en: "Purpose string: the sentence shown in the iOS system dialog explaining why permission is requested; must be specific and honest.",
        },
      },
      {
        term: "Privacy Manifest",
        definition: {
          ar: "بيان الخصوصية: إعلان `iOS` عن واجهات حساسة وبيانات تجمعها التطبيق ومكتباته وأسبابها.",
          en: "Privacy manifest: the iOS declaration of sensitive APIs and data the app and its libraries collect, with reasons.",
        },
      },
      {
        term: "Can Ask Again",
        definition: {
          ar: "قابلية إعادة الطلب: هل يسمح النظام بنافذة طلب جديدة أم الحظر نهائي ولا طريق إلا الإعدادات.",
          en: "Can ask again: whether the system allows a new request dialog or the block is permanent with settings as the only path.",
        },
      },
      {
        term: "Data Safety",
        definition: {
          ar: "سلامة البيانات: قسم تصريح `Google Play` عن البيانات المجمعة والمشاركة وممارسات حمايتها.",
          en: "Data Safety: the Google Play declaration section on data collected and shared and its protection practices.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-permissions-camera-location-demo.js
// Plain-JS simulation of the permission state machine and
// the honest UI decision for each state.

function nextState(state, event) {
  if (state === "undetermined" && event === "grant") return "granted";
  if (state === "undetermined" && event === "deny") return "denied-askable";
  if (state === "denied-askable" && event === "grant") return "granted";
  if (state === "denied-askable" && event === "deny") return "blocked";
  if (state === "blocked" && event === "grant-in-settings") return "granted";
  if (state === "granted" && event === "revoke-in-settings") return "blocked";
  return state;
}

function uiFor(state) {
  const table = {
    "undetermined": "explain value, then contextual system request",
    "granted": "show the feature directly",
    "denied-askable": "clearer value + useful alternative, retry allowed",
    "blocked": "settings steps + alternative; NEVER a silent request button",
    "restricted": "full alternative without the feature",
  };
  return table[state];
}

let state = "undetermined";
const journey = ["deny", "deny", "grant-in-settings", "revoke-in-settings"];
console.log("start: " + state + " -> " + uiFor(state));
for (const event of journey) {
  state = nextState(state, event);
  console.log("after " + event + ": " + state + " -> " + uiFor(state));
}
console.log("restricted -> " + uiFor("restricted"));`,
    quiz: [
      {
        questionAr:
          "تطبيق يطلب الكاميرا والموقع والإشعارات فور أول إقلاع، فيرفضها أغلب المستخدمين وبعضها يُحظر نهائيًا. ما إعادة التصميم الصحيحة؟",
        questionEn:
          "An app requests camera, location, and notifications at first launch; most users refuse and some become permanently blocked. What is the correct redesign?",
        optionsAr: [
          "طلبها بترتيب مختلف عند الإقلاع",
          "طلب سياقي لكل إذن عند لمس ميزته مع شرح مسبق لقيمته وبديل مفيد عند الرفض",
          "إخفاء زر الرفض بصريًا حتى يقبل المستخدم",
          "طلبها كلها في نافذة واحدة مخصصة قبل نوافذ النظام",
        ],
        optionsEn: [
          "Request them in a different order at launch",
          "A contextual request per permission at feature touch, with pre-explanation of value and a useful denial alternative",
          "Visually hide the refusal option so users accept",
          "Request them all in one custom dialog before system dialogs",
        ],
        answer: 1,
        explanationAr:
          "السياق والقيمة المفهومة يرفعان القبول ويحفظان طلب النظام من الحظر النهائي. الإخفاء والضغط مضللان ومخالفان لإرشادات المراجعة.",
        explanationEn:
          "Context and understood value raise acceptance and preserve the system request from permanent block. Hiding and pressure are misleading and violate review guidelines.",
      },
      {
        questionAr:
          "زر «منح إذن الموقع» لا يفعل شيئًا مرئيًا عند مستخدم رفض مرتين سابقًا. ما السبب المرجح والإصلاح؟",
        questionEn:
          "A 'Grant location permission' button does nothing visible for a user who refused twice before. What is the likely cause and fix?",
        optionsAr: [
          "الزر معطل بسبب خطأ تصيير؛ أعد بناء الشاشة",
          "المستخدم يحتاج إعادة تشغيل الهاتف",
          "الإذن محظور نهائيًا و`canAskAgain` خاطئة فالطلب صامت؛ اعرض خطوات وزر فتح إعدادات النظام مع بديل يدوي",
          "زد حجم الزر حتى يلاحظه النظام",
        ],
        optionsEn: [
          "The button is broken by a render bug; rebuild the screen",
          "The user needs to restart the phone",
          "Permission is permanently blocked and canAskAgain is false so the request is silent; show steps and an open-system-settings button with a manual alternative",
          "Enlarge the button so the system notices it",
        ],
        answer: 2,
        explanationAr:
          "بعد حظر نهائي لا نافذة نظام ستظهر مهما طلبت. الواجهة الصادقة تعترف بالحالة وتقود للإعدادات أو البديل بدل زر ميت.",
        explanationEn:
          "After permanent block no system dialog will appear however often you request. Honest UI acknowledges the state and leads to settings or the alternative instead of a dead button.",
      },
      {
        questionAr:
          "ميزة «مجموعات قريبة» تحتاج مدينة المستخدم فقط، لكن التطبيق يطلب موقعًا دقيقًا دائمًا في الخلفية. ما الحكم المهني؟",
        questionEn:
          "A 'nearby groups' feature needs only the user's city, but the app requests precise always-on background location. What is the professional judgment?",
        optionsAr: [
          "صحيح، لأن الدقة الأعلى دائمًا أفضل تجربة",
          "مقبول إن كان نص الغرض طويلًا بما يكفي",
          "مطلوب لاجتياز مراجعة المتجر",
          "إفراط خطير: موقع تقريبي أثناء الاستخدام يكفي، والدائم الدقيق يثير مراجعة صارمة ورفض مستخدمين بلا قيمة إضافية",
        ],
        optionsEn: [
          "Correct, because higher accuracy is always better experience",
          "Acceptable if the purpose string is long enough",
          "Required to pass store review",
          "Dangerous excess: approximate when-in-use suffices, while precise always-on triggers strict review and user refusal with no added value",
        ],
        answer: 3,
        explanationAr:
          "أدنى درجة تحقق الميزة قاعدة ثقة وامتثال. كل درجة أعلى تكلفة مراجعة وقبول بلا مقابل وظيفي هنا.",
        explanationEn:
          "The lowest grade achieving the feature is a trust and compliance rule. Every higher grade costs review and acceptance with no functional return here.",
      },
      {
        questionAr:
          "تصريح خصوصيتك يقول «لا نجمع بيانات» لكن مكتبة تحليلات مضمّنة ترسل معرفات جهاز لخادمها. ما الموقف الصحيح قبل التقديم؟",
        questionEn:
          "Your privacy declaration says 'we collect no data' but a bundled analytics library sends device identifiers to its server. What is the correct stance before submission?",
        optionsAr: [
          "التصريح كاذب بمسؤوليتك: إما إزالة المكتبة أو تصريح جمعها بدقة في نماذج الخصوصية وبيانها، بعد جرد بناء الإصدار فعليًا",
          "لا مشكلة، لأن الجمع فعل المكتبة لا فعلك",
          "غيّر اسم المكتبة في التوثيق حتى لا يلاحظ المراجع",
          "قدّم الآن وصحح التصريح بعد القبول",
        ],
        optionsEn: [
          "The declaration is false under your responsibility: either remove the library or declare its collection accurately in privacy forms and manifest, after inventorying the actual release build",
          "No problem, because collection is the library's act, not yours",
          "Rename the library in documentation so the reviewer does not notice",
          "Submit now and correct the declaration after approval",
        ],
        answer: 0,
        explanationAr:
          "المراجع والمستخدم يحاسبان التطبيق لا مكتباته. مطابقة التصريح بالسلوك الفعلي شرط قبول وثقة، وتقليل الجمع يجعل الصدق سهلًا.",
        explanationEn:
          "Reviewer and user hold the app accountable, not its libraries. Matching declaration to actual behavior is a condition of approval and trust, and reducing collection makes honesty easy.",
      },
    ],
  },
  {
    slug: "react-native-performance-hermes-profiling",
    titleAr:
      "أداء `React Native` و`Hermes` والتنميط: زمن إقلاع وقوائم وصور تُقاس بالأرقام لا بالانطباع",
    titleEn:
      "React Native performance, Hermes, and profiling: startup, lists, and images measured in numbers, not impressions",
    summaryAr:
      "الأداء في تطبيقات الجوال ليس تحسينًا لاحقًا بل ميزة منتج: ثانية إقلاع إضافية تخسر مستخدمين، وقائمة تتقطع تخسر ثقة، وحزمة ضخمة تخسر تنزيلات على شبكات بطيئة. يبني هذا الدرس منهجية قياس كاملة: محرك `Hermes` وبصمته المترجمة مسبقًا (`Bytecode`) وأثره في زمن الإقلاع والذاكرة، وقياس زمن أول تفاعل (`TTI`) على أجهزة حقيقية متوسطة، وتشخيص اختناق خيط `JavaScript` مقابل خيط الواجهة، وانضباط إعادة التصيير بمذكرة ومفاتيح ثابتة وفصل مكونات، وأداء القوائم الطويلة والصور بأحجام عرضها، وأدوات التنميط (`Profiling`) من مراقب الأداء إلى `React DevTools` وأدوات المنصة، وحجم الحزمة وتقسيمها وتأجيل ما لا يلزم أول شاشة. القاعدة الحاكمة: لا تحسين بلا قياس قبل وبعد على جهاز يشبه جهاز مستخدمك. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "Performance in mobile apps is not a later optimization but a product feature: an extra startup second loses users, a stuttering list loses trust, and a huge bundle loses downloads on slow networks. This lesson builds a complete measurement methodology: the Hermes engine with its precompiled bytecode and its effect on startup time and memory, measuring time to interactive (TTI) on real mid-range devices, diagnosing JavaScript-thread versus UI-thread bottlenecks, re-render discipline with memoization, stable keys, and component splitting, long-list and image performance at display sizes, profiling tools from the performance monitor to React DevTools and platform instruments, and bundle size with splitting and deferring whatever the first screen does not need. The governing rule: no optimization without before-and-after measurement on a device resembling your user's.",
    duration: "140 دقيقة",
    source: "https://reactnative.dev/docs/performance",
    prerequisitesAr: [
      "إتمام الوحدة الأولى من هذه الدورة: المكونات والقوائم والتخطيط، لأن اختناقاتها موضوع القياس هنا.",
      "إتمام الوحدة الثانية: إدارة الحالة وجلب البيانات، لأن إعادة التصيير والجلب أثقل مصادر البطء.",
      "درس الحركة في هذه الوحدة: نموذج الخيوط وميزانية الإطار أساس تشخيص الأداء كله.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course completed: components, lists, and layout, because their bottlenecks are the measurement subject here.",
      "Unit 2 completed: state management and data fetching, because re-rendering and fetching are the heaviest slowness sources.",
      "This unit's animation lesson: the threading model and frame budget underpin all performance diagnosis.",
    ],
    objectivesAr: [
      "شرح أثر `Hermes` والبصمة المترجمة مسبقًا في زمن الإقلاع واستهلاك الذاكرة وحجم التطبيق.",
      "قياس زمن أول تفاعل (`TTI`) ومعدلات إطارات الخيطين على جهاز حقيقي متوسط وبناء إصدار.",
      "تشخيص إعادة تصيير زائدة وإصلاحها بمذكرة وفصل مكونات ومفاتيح ثابتة دون إفراط مذكرة.",
      "ضبط قوائم طويلة وصور: نوافذ عرض وأحجام مصغرة وتخزين مؤقت يمنع تقطيع التمرير.",
      "استخدام أدوات تنميط لتحديد عنق زجاجة حقيقي وتقليل حجم الحزمة وتأجيل غير الضروري.",
    ],
    objectivesEn: [
      "Explain Hermes and precompiled bytecode effects on startup time, memory use, and app size.",
      "Measure time to interactive and both threads' frame rates on a real mid-range device with a release build.",
      "Diagnose excess re-rendering and fix it with memoization, component splitting, and stable keys without memo excess.",
      "Tune long lists and images: render windows, resized dimensions, and caching preventing scroll stutter.",
      "Use profiling tools to find a real bottleneck and reduce bundle size, deferring the non-essential.",
    ],
    explanationAr: [
      "محرك `Hermes` هو محرك `JavaScript` صممته `Meta` خصيصًا لـ`React Native` وهو الافتراضي حديثًا، وفكرته المركزية نقل عمل الترجمة من جهاز المستخدم إلى وقت البناء: شيفرتك تُترجم مسبقًا إلى بصمة (`Bytecode`) مضغوطة تُحمّل وتُنفذ مباشرة، بدل تحليل مصدر `JavaScript` وتجميعه عند كل إقلاع كما في محركات المتصفحات. المكاسب العملية: **زمن إقلاع أسرع** خاصة على أجهزة متوسطة، و**ذاكرة أقل** لأن لا مترجم تجميع فوري ضخمًا يعيش في العملية، و**حجم تطبيق أصغر** غالبًا. الثمن وعيٌ بأن بعض ميزات لغة متقدمة أو مكتبات تعتمد تجميعًا وقت تشغيل قد تتصرف مختلفًا، وأن تصحيح الأخطاء يمر بأدوات `Hermes` وخرائط مصدر. القاعدة: فعّله دائمًا ما لم يمنعك سبب مقاس موثق، وقس أثره على جهازك المستهدف لا على وثائق تسويقية.",
      "زمن الإقلاع رحلة مراحل: عملية نظام، وتهيئة أصلية، وتحميل بصمة، وتنفيذ شيفرة أولية، وأول تصيير، ثم **زمن أول تفاعل** (`TTI`) حين يستطيع المستخدم فعلًا لمس شيء يستجيب. شاشة بداية جميلة تخفي بطئًا لا تصلحه؛ المستخدم يحكم على «فتح التطبيق» بلحظة التفاعل لا بلحظة الشعار. أثقل أسباب بطء الإقلاع: استيرادات ثقيلة في مسار الدخول تسحب مكتبات كل الشاشات، وتهيئات متزامنة عند الإقلاع (تحليلات، إعدادات بعيدة، قواعد بيانات) تنتظر بعضها، وشيفرة أولية تحسب وتفك ترميز قبل أول إطار. العلاج تأجيل منهجي: أول شاشة تحتاج أقل ما يمكن، وكل ما عداها يُحمّل كسولًا (`Lazy Loading`) أو بعد أول تفاعل، وقياس كل مرحلة بأدوات المنصة حتى تعرف أي مرحلة تأكل الثواني بدل تخمين.",
      "أثناء الاستخدام، عدوك إعادة تصيير زائدة وحساب على الخيط الخاطئ. كل تحديث حالة يعيد تصيير شجرة فرعية؛ إن كانت حالة بحث في مكون أب يعيد تصيير قائمة ألف عنصر عند كل حرف، فالمشكلة بنية لا سرعة جهاز. أدوات الانضباط: فصل المكونات بحيث تعيش الحالة المتغيرة سريعًا في أصغر شجرة ممكنة، ومذكرة (`React.memo`) لمكونات نقية مكلفة بخصائص مستقرة، و`useCallback`/`useMemo` فقط حيث تثبت القياسات فائدة لأن المذكرة نفسها تكلفة مقارنة وذاكرة، ومفاتيح قائمة ثابتة بالهوية حتى لا يعاد بناء عناصر لم تتغير. والقوائم الطويلة تحتاج نوافذ عرض (`Virtualization`) عبر `FlatList` مضبوطة أو بدائل أسرع، وعناصر خفيفة بلا حسابات ثقيلة أو صور ضخمة، وارتفاعات معلومة حيث أمكن حتى لا يقفز التخطيط أثناء التمرير.",
      "الصور قاتل صامت للأداء: صورة كاميرا بأبعاد آلاف البكسلات تُعرض في مربع صغير تستهلك ذاكرة فك ترميز هائلة وتقطع التمرير عند ظهورها. صغّر على الخادم أو شبكة توصيل لحجم العرض الفعلي مضروبًا في كثافة الشاشة، واستخدم مكتبة صور بتخزين مؤقت قرصي وذاكري وأولويات تحميل، وبدائل مكانية (`Placeholders`) بأبعاد نهائية حتى لا يقفز التخطيط. وحجم الحزمة وجه آخر: كل مكتبة تضيفها وزن تنزيل وإقلاع وذاكرة، فاسأل عن حجمها وصيانتها وبدائلها، وحلّل الحزمة بأدوات تحليل لترى أثقل مساهماتها، واحذف مكتبات كاملة تستعمل منها دالة واحدة. المنهجية الجامعة دورة صارمة: **قس، حدد عنقًا واحدًا، أصلح، قس مجددًا، وثّق**؛ تحسين بلا قياس قبل وبعد على جهاز متوسط حقيقي تخمين متنكر في زي هندسة.",
    ],
    explanationEn: [
      "The Hermes engine is the JavaScript engine Meta designed specifically for React Native and the modern default, its central idea moving compilation work from the user's device to build time: your code is precompiled to compact bytecode loaded and executed directly, instead of parsing JavaScript source and compiling it at every launch as browser engines do. Practical gains: **faster startup** especially on mid-range devices, **less memory** because no huge just-in-time compiler lives in the process, and often **smaller app size**. The price is awareness that some advanced language features or libraries relying on runtime compilation may behave differently, and debugging passes through Hermes tooling and source maps. The rule: always enable it unless a measured documented reason prevents you, and measure its effect on your target device, not marketing documents.",
      "Startup time is a staged journey: system process, native initialization, bytecode loading, initial code execution, first render, then **time to interactive** when the user can actually touch something responding. A beautiful splash screen hides slowness without fixing it; users judge 'app opened' by the interaction moment, not the logo moment. Heaviest startup-slowness causes: heavy imports in the entry path dragging every screen's libraries, synchronous launch initializations (analytics, remote config, databases) waiting on each other, and initial code computing and decoding before the first frame. The cure is methodical deferral: the first screen needs as little as possible, everything else loads lazily or after first interaction, and each stage is measured with platform tools so you know which stage eats the seconds instead of guessing.",
      "During use, your enemy is excess re-rendering and computation on the wrong thread. Every state update re-renders a subtree; if search state in a parent re-renders a thousand-item list per keystroke, the problem is structure, not device speed. Discipline tools: split components so fast-changing state lives in the smallest possible tree, memoization (React.memo) for expensive pure components with stable props, useCallback/useMemo only where measurement proves benefit because memoization itself costs comparison and memory, and stable identity list keys so unchanged items are not rebuilt. Long lists need virtualization via tuned FlatList or faster alternatives, light items without heavy computation or huge images, and known heights where possible so layout does not jump during scrolling.",
      "Images are a silent performance killer: a camera photo thousands of pixels wide displayed in a small square consumes huge decode memory and stutters scrolling when it appears. Resize on server or CDN to actual display size times screen density, use an image library with disk and memory caching and loading priorities, and placeholders at final dimensions so layout never jumps. Bundle size is another face: every library you add is download, startup, and memory weight, so ask its size, maintenance, and alternatives, analyze the bundle with analysis tools to see its heaviest contributors, and delete whole libraries you use one function from. The unifying methodology is a strict cycle: **measure, identify one bottleneck, fix, measure again, document**; optimization without before-and-after measurement on a real mid-range device is guessing disguised as engineering.",
    ],
    sections: [
      {
        title: {
          ar: "إقلاع سريع: `Hermes` وتأجيل كل ما لا تحتاجه أول شاشة",
          en: "Fast startup: Hermes and deferring everything the first screen does not need",
        },
        paragraphs: {
          ar: [
            "راجع مسار دخول تطبيقك بعين الإقلاع: ما يُستورد في ملف الجذر يُحمّل ويُنفذ قبل أول إطار مهما كانت الشاشة المعروضة. مكتبة خرائط لشاشة إعدادات، ومحرر نصوص لشاشة نادرة، وتهيئة تحليلات متزامنة تنتظر شبكة، كلها ضرائب إقلاع يدفعها كل مستخدم كل مرة مقابل ميزات قد لا يفتحها أبدًا. النمط الصحيح: جذر خفيف يعرض أول شاشة بأقل اعتماديات، وشاشات ثقيلة تُستورد كسولًا عند التنقل إليها، وتهيئات غير حرجة تُجدول بعد أول تفاعل بـ`InteractionManager` أو مؤقت قصير، وشاشة بداية أصلية تُخفى عند جاهزية محتوى حقيقي لا بعد زمن ثابت. مع `Hermes` تُترجم الشيفرة بصمة مسبقًا، لكن بصمة مكتبات لا تحتاجها أول شاشة ما تزال تحميلًا وتنفيذًا مهدرًا.",
            "قس الإقلاع قياسًا باردًا صادقًا: اقتل العملية، وشغّل من أيقونة، وسجّل زمن أول تفاعل، وكرر خمس مرات وخذ الوسيط لا الأسرع، على جهاز متوسط يمثل جمهورك وبناء إصدار لا تطوير. أدوات المنصة (`Android Studio Profiler` و`Xcode Instruments`) تفصل مراحل أصلية و`JavaScript`، ومراقب الأداء يعرض معدلات الخيوط، وسجلات توقيت بسيطة حول مراحل تهيئتك تكشف أثقل خطوة. ضع ميزانية إقلاع مكتوبة، كثانيتين لأول تفاعل على جهاز مرجعي محدد، وراقبها مع كل إصدار؛ الأداء الذي لا ميزانية له يتدهور صامتًا مكتبة بعد مكتبة حتى يشتكي المستخدمون.",
          ],
          en: [
            "Audit your app's entry path with startup eyes: whatever the root file imports loads and executes before the first frame regardless of displayed screen. A maps library for a settings screen, a text editor for a rare screen, synchronous analytics initialization waiting on network—all startup taxes every user pays every time for features they may never open. The correct pattern: a light root showing the first screen with minimal dependencies, heavy screens imported lazily on navigation to them, non-critical initializations scheduled after first interaction via InteractionManager or a short timer, and a native splash hidden when real content is ready, not after a fixed duration. With Hermes code precompiles to bytecode, but bytecode of libraries the first screen does not need is still wasted loading and execution.",
            "Measure startup honestly cold: kill the process, launch from icon, record time to interactive, repeat five times taking the median not the fastest, on a mid-range device representing your audience with a release build, not development. Platform tools (Android Studio Profiler, Xcode Instruments) separate native and JavaScript stages, the performance monitor shows thread rates, and simple timing logs around your initialization stages reveal the heaviest step. Set a written startup budget, like two seconds to interactive on a specified reference device, and watch it every release; performance without a budget degrades silently library by library until users complain.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { lazy, Suspense, useEffect } from "react";
import { ActivityIndicator, InteractionManager, View } from "react-native";

// Heavy rare screens load lazily, never in the entry path.
const MapScreen = lazy(() => import("./MapScreen"));
const EditorScreen = lazy(() => import("./EditorScreen"));

export function DeferredInit() {
  useEffect(() => {
    // Non-critical init waits until after first interaction,
    // so it never taxes time-to-interactive.
    const task = InteractionManager.runAfterInteractions(() => {
      void import("./analytics").then((m) => m.initAnalytics());
      void import("./remoteConfig").then((m) => m.refreshConfig());
    });
    return () => task.cancel();
  }, []);
  return null;
}

export function HeavyRoute({ route }: { route: "map" | "editor" }) {
  return (
    <Suspense
      fallback={
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator />
        </View>
      }
    >
      {route === "map" ? <MapScreen /> : <EditorScreen />}
    </Suspense>
  );
}
// Startup budget (write yours, measure cold, median of 5):
// reference device: mid-range Android, release build, Hermes on
// time-to-interactive budget: <= 2000ms; splash hides on
// real content ready, never on a fixed timer.`,
          explanation: {
            ar: "شاشات ثقيلة كسولة الاستيراد، وتهيئات غير حرجة بعد أول تفاعل، وميزانية إقلاع مكتوبة بجهاز مرجعي وقياس بارد وسيطي.",
            en: "Heavy screens lazily imported, non-critical init after first interaction, and a written startup budget with reference device and cold median measurement.",
          },
          expectedOutput:
            "First screen becomes interactive without loading map/editor/analytics code; those load on demand or after interaction.",
        },
        table: {
          title: {
            ar: "جدول قرار: أين يعيش كل عمل عند الإقلاع؟",
            en: "Decision table: where does each launch task live?",
          },
          headers: {
            ar: ["العمل", "موضعه الصحيح", "السبب", "ثمن الخطأ"],
            en: ["Task", "Correct place", "Reason", "Price of error"],
          },
          rows: [
            {
              cellsAr: [
                "عرض أول شاشة ومحتواها الأساسي",
                "مسار الدخول فورًا",
                "هو زمن التفاعل نفسه",
                "شاشة فارغة تنتظر زخارف",
              ],
              cellsEn: [
                "First screen and core content",
                "Entry path immediately",
                "It is time-to-interactive itself",
                "Empty screen waiting on decoration",
              ],
            },
            {
              cellsAr: [
                "شاشة ثقيلة نادرة",
                "استيراد كسول عند التنقل",
                "أغلب الجلسات لا تفتحها",
                "ضريبة إقلاع على كل مستخدم",
              ],
              cellsEn: [
                "Heavy rare screen",
                "Lazy import on navigation",
                "Most sessions never open it",
                "Startup tax on every user",
              ],
            },
            {
              cellsAr: [
                "تحليلات وإعدادات بعيدة",
                "بعد أول تفاعل",
                "قيمتها لا تسبق الاستخدام",
                "شبكة تؤخر أول إطار",
              ],
              cellsEn: [
                "Analytics and remote config",
                "After first interaction",
                "Their value does not precede use",
                "Network delaying first frame",
              ],
            },
            {
              cellsAr: [
                "جلسة مستخدم محفوظة",
                "قراءة خفيفة متوازية",
                "تقرر أول شاشة معروضة",
                "وميض شاشة دخول لمسجل",
              ],
              cellsEn: [
                "Saved user session",
                "Light parallel read",
                "Decides first displayed screen",
                "Login-screen flash for signed-in user",
              ],
            },
            {
              cellsAr: [
                "فهرسة أو مزامنة كبيرة",
                "خلفية مجدولة مقسمة",
                "عمل طويل لا يراه المستخدم",
                "تجمد إقلاع وذاكرة منفوخة",
              ],
              cellsEn: [
                "Large indexing or sync",
                "Scheduled chunked background",
                "Long work user never sees",
                "Frozen startup, bloated memory",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قياس التطوير يكذب دائمًا",
            en: "Warning: development-mode measurement always lies",
          },
          body: {
            ar: "وضع التطوير يحمل أدوات تصحيح وفحوصًا إضافية ولا يمثل بناء الإصدار، والمحاكي على حاسوب قوي لا يمثل هاتف مستخدم متوسط. كل رقم أداء تعلنه أو تقارن به يجب أن يأتي من بناء إصدار على جهاز حقيقي مرجعي، وإلا فهو وهم مطمئن.",
            en: "Development mode carries debugging tools and extra checks and does not represent a release build, and a simulator on a powerful computer does not represent a mid-range user phone. Every performance number you declare or compare must come from a release build on a real reference device, or it is comforting illusion.",
          },
        },
      },
      {
        title: {
          ar: "إعادة تصيير منضبطة: حالة صغيرة الشجرة ومذكرة بمبرر مقاس",
          en: "Disciplined re-rendering: small-tree state and measurement-justified memoization",
        },
        paragraphs: {
          ar: [
            "أشهر بطء تفاعلي: كتابة في حقل بحث تعيد تصيير شاشة كاملة بقائمتها. السبب بنيوي: حالة النص تعيش في أب القائمة، فكل حرف يعيد تصيير الأب وأبناءه. الإصلاح الأول ليس مذكرة بل **نقل الحالة لأسفل**: حقل البحث مكون يملك نصه ويبلّغ النتائج المفلترة فقط، أو فصل رأس الشاشة عن قائمتها بحيث لا يشاركا شجرة إعادة تصيير. المذكرة (`React.memo`) طبقة ثانية لمكونات مكلفة نقية: صف قائمة معقد بخصائص مستقرة يتخطى إعادة تصيير لم يتغير فيها شيء. لكن مذكرة بخصائص جديدة كل مرة، كدالة سهمية أو كائن مضمّن، مقارنة خاسرة دائمًا: تدفع ثمن المقارنة وتعيد التصيير معًا، فاستقر الخصائص بـ`useCallback` أو ارفع الثوابت خارج المكون.",
            "استخدم منمّط `React DevTools` (`Profiler`) لترى أي مكونات أعادت التصيير وكم استغرقت ولماذا، بدل رش مذكرة على كل مكون أملًا. قاعدة عملية: مذكرة حيث يثبت التنميط تكلفة، وفصل حيث تثبت البنية تسرب حالة، ولا شيء حيث التصيير رخيص أصلًا لأن شيفرة مذكرة زائدة تعقيد صيانة بلا عائد. وانتبه لمصادر إعادة تصيير خفية: سياق (`Context`) واسع تتغير قيمته فيعيد تصيير كل مستهلكيه، وحالة عامة يقرأها مكونات كثيرة وتتغير سريعًا. قسّم السياقات بحسب تردد التغير، واشترك في شرائح حالة ضيقة بدل مخزن كامل، فتتقلص شجرة إعادة التصيير بنيويًا لا بترقيع.",
          ],
          en: [
            "The most famous interactive slowness: typing in a search field re-renders a whole screen with its list. The cause is structural: text state lives in the list's parent, so every keystroke re-renders parent and children. The first fix is not memoization but **moving state down**: the search field is a component owning its text and reporting only filtered results, or splitting screen header from its list so they share no re-render tree. Memoization (React.memo) is a second layer for expensive pure components: a complex list row with stable props skips re-rendering when nothing changed. But memo with new props every time, like an inline arrow function or object, is an always-losing comparison: you pay comparison cost and re-render anyway, so stabilize props with useCallback or lift constants outside the component.",
            "Use the React DevTools Profiler to see which components re-rendered, how long they took, and why, instead of spraying memo on every component hopefully. A practical rule: memo where profiling proves cost, split where structure proves state leakage, and nothing where rendering is already cheap, because excess memo code is maintenance complexity without return. Watch hidden re-render sources: a broad Context whose value changes re-rendering all consumers, and global state read by many components changing rapidly. Split contexts by change frequency and subscribe to narrow state slices instead of a whole store, shrinking the re-render tree structurally, not by patching.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { memo, useCallback, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";

type Lesson = { id: string; title: string; minutes: number };

// Expensive pure row: memo pays only with stable props.
const LessonRow = memo(function LessonRow({
  lesson,
  onOpen,
}: {
  lesson: Lesson;
  onOpen: (id: string) => void;
}) {
  return (
    <Pressable onPress={() => onOpen(lesson.id)} style={{ padding: 14 }}>
      <Text>{lesson.title}</Text>
      <Text>{lesson.minutes} دقيقة</Text>
    </Pressable>
  );
});

// Search text state lives in its own small tree, so typing
// never re-renders the list below it.
function SearchBox({ onQuery }: { onQuery: (q: string) => void }) {
  const [text, setText] = useState("");
  return (
    <TextInput
      value={text}
      placeholder="ابحث في الدروس"
      onChangeText={(value) => {
        setText(value);
        onQuery(value);
      }}
      style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}
    />
  );
}

export function LessonBrowser({ lessons }: { lessons: Lesson[] }) {
  const [query, setQuery] = useState("");
  const visible = lessons.filter((l) => l.title.includes(query));
  const open = useCallback((id: string) => {
    console.log("open", id);
  }, []);
  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <SearchBox onQuery={setQuery} />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LessonRow lesson={item} onOpen={open} />}
      />
    </View>
  );
}`,
          explanation: {
            ar: "حالة بحث في شجرة صغيرة، وصف مذكّر بخصائص مستقرة ودالة ثابتة بـ`useCallback`، ومفاتيح هوية، فالكتابة لا تعيد بناء القائمة عبثًا.",
            en: "Search state in a small tree, a memoized row with stable props and a useCallback-stable handler, and identity keys, so typing never rebuilds the list in vain.",
          },
          expectedOutput:
            "Typing re-renders only the search box and changed rows; Profiler shows list rows skipping renders with unchanged props.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المذكرة دواء بجرعة مقاسة",
            en: "Tip: memoization is medicine at a measured dose",
          },
          body: {
            ar: "كل `memo` و`useMemo` مقارنة وذاكرة وتعقيد قراءة. أضفها حيث يريك المنمّط تكلفة حقيقية، واحذفها حيث لا فرق مقاس. شيفرة سريعة بلا مذكرة زائدة أفضل من شيفرة معقدة تدعي السرعة.",
            en: "Every memo and useMemo is comparison, memory, and reading complexity. Add them where the profiler shows real cost, remove them where no measured difference exists. Fast code without excess memo beats complex code claiming speed.",
          },
        },
      },
      {
        title: {
          ar: "قوائم وصور وحزمة: أثقل ثلاثة أوزان في تطبيق حقيقي",
          en: "Lists, images, and bundle: the three heaviest weights in a real app",
        },
        paragraphs: {
          ar: [
            "قائمة طويلة ناعمة معادلة عناصر خفيفة ونوافذ عرض مضبوطة. `FlatList` يعرض نافذة حول المرئي ويعيد تدوير الخلايا، لكن إعداداته الافتراضية قد لا تناسب عناصر ثقيلة: اضبط `windowSize` و`maxToRenderPerBatch` و`initialNumToRender` بقياس تمرير فعلي، ووفّر `getItemLayout` عند ارتفاعات ثابتة فيتخطى قياسات، واجعل الصف خفيفًا بلا حسابات أو استعلامات أو صور ضخمة، ومفاتيح هوية ثابتة حتى يعاد استخدام الخلايا صح. إن بقي التقطيع بعد الضبط فبدائل قائمة أسرع مبنية على إعادة تدوير أعمق خيار مشروع، لكن بعد قياس يثبت أن القائمة هي العنق لا صورها أو صفوفها الثقيلة. ولا تضع قائمة افتراضية داخل تمرير عمودي آخر فينهار التافتراض كله وتُبنى كل العناصر دفعة واحدة.",
            "الصور والحزمة وزن يُدار عند المصدر. اطلب من الخادم أو شبكة التوصيل صورة بحجم عرضها الفعلي، واستخدم مكتبة صور بتخزين مؤقت وبدائل مكانية بأبعاد نهائية وأولوية للمرئي أولًا، وراقب ذاكرة فك الترميز في قائمة صور طويلة على جهاز متوسط. وحلّل حجم الحزمة دوريًا: أثقل المكتبات غالبًا مفاجأة، كاملة الاستيراد من أجل دالة، أو بيانات مضمّنة ضخمة، أو خطوط بكل أوزانها. احذف وقلّص واستبدل بأخف، ووثّق ميزانية حجم تنزيل كما وثّقت ميزانية إقلاع. الجدول يربط كل عرض بأثقل سبب مرجح وإصلاحه الأول، فتبدأ من الأثقل لا من الأسهل.",
          ],
          en: [
            "A smooth long list is an equation of light items and tuned render windows. FlatList renders a window around the visible and recycles cells, but its defaults may not suit heavy items: tune windowSize, maxToRenderPerBatch, and initialNumToRender by measured real scrolling, provide getItemLayout at fixed heights to skip measurement, keep rows light without computation, queries, or huge images, and use stable identity keys so cells reuse correctly. If stutter remains after tuning, faster list alternatives built on deeper recycling are a legitimate option, but after measurement proves the list is the bottleneck, not its images or heavy rows. Never nest a virtualized list inside another vertical scroll, collapsing virtualization entirely and building every item at once.",
            "Images and bundle are weight managed at the source. Request from server or CDN an image at its actual display size, use an image library with caching, final-dimension placeholders, and visible-first priority, and watch decode memory in a long image list on a mid-range device. Analyze bundle size periodically: the heaviest libraries are often a surprise, fully imported for one function, or huge embedded data, or fonts in every weight. Delete, shrink, and replace with lighter, documenting a download-size budget as you documented a startup budget. The table ties each symptom to its likeliest heaviest cause and first fix, so you start from the heaviest, not the easiest.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { FlatList, Text, View } from "react-native";
import { Image } from "expo-image";

type CourseCard = { id: string; title: string; coverUrl: string };

const ROW_HEIGHT = 96;

// Server/CDN serves cover sized to display box x density,
// never the original multi-megapixel upload.
function coverUri(url: string): string {
  return url + "?w=240&h=180&fit=crop&format=webp";
}

export function CourseList({ courses }: { courses: CourseCard[] }) {
  return (
    <FlatList
      data={courses}
      keyExtractor={(item) => item.id}
      getItemLayout={(_, index) => ({
        length: ROW_HEIGHT,
        offset: ROW_HEIGHT * index,
        index,
      })}
      windowSize={7}
      maxToRenderPerBatch={8}
      initialNumToRender={10}
      removeClippedSubviews
      renderItem={({ item }) => (
        <View style={{ height: ROW_HEIGHT, flexDirection: "row", padding: 12, gap: 12 }}>
          <Image
            source={{ uri: coverUri(item.coverUrl) }}
            style={{ width: 80, height: 60, borderRadius: 8 }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={120}
          />
          <Text style={{ flex: 1 }}>{item.title}</Text>
        </View>
      )}
    />
  );
}
// Bundle discipline, checked per release:
// - analyze bundle, list top 10 contributors by size
// - delete libraries used for one function; write the function
// - fonts: only weights actually rendered
// - download-size budget documented beside startup budget`,
          explanation: {
            ar: "ارتفاع ثابت مع `getItemLayout`، ونوافذ عرض مضبوطة، وصور بحجم عرضها مخزنة مؤقتًا، وانضباط حزمة موثق بجانب الشيفرة.",
            en: "Fixed height with getItemLayout, tuned render windows, display-sized cached images, and bundle discipline documented beside the code.",
          },
          expectedOutput:
            "Fast scrolling through hundreds of cards without blank flashes or layout jumps; images arrive sized and cached.",
        },
        table: {
          title: {
            ar: "جدول تشخيص: العرض وأثقل سبب وإصلاحه الأول",
            en: "Diagnosis table: symptom, heaviest cause, first fix",
          },
          headers: {
            ar: ["العرض", "أثقل سبب مرجح", "قياس التأكيد", "الإصلاح الأول"],
            en: [
              "Symptom",
              "Likeliest heaviest cause",
              "Confirming measurement",
              "First fix",
            ],
          },
          rows: [
            {
              cellsAr: [
                "إقلاع بطيء لثوانٍ",
                "استيرادات وتهيئات مسار دخول",
                "توقيت مراحل بارد وسيطي",
                "كسول وتأجيل بعد أول تفاعل",
              ],
              cellsEn: [
                "Seconds-slow startup",
                "Entry-path imports and init",
                "Cold median stage timings",
                "Lazy-load and defer past first interaction",
              ],
            },
            {
              cellsAr: [
                "كتابة بحث متأخرة",
                "حالة أب تعيد تصيير قائمة",
                "منمّط `React` لشجرة التصيير",
                "نقل حالة لأسفل وفصل مكونات",
              ],
              cellsEn: [
                "Laggy search typing",
                "Parent state re-rendering list",
                "React Profiler render tree",
                "Move state down, split components",
              ],
            },
            {
              cellsAr: [
                "تمر قائمة متقطع",
                "صفوف ثقيلة أو صور ضخمة",
                "معدلا خيطين أثناء تمرير",
                "صف خفيف وصور بحجم عرضها",
              ],
              cellsEn: [
                "Stuttering list scroll",
                "Heavy rows or huge images",
                "Both thread rates while scrolling",
                "Light rows, display-sized images",
              ],
            },
            {
              cellsAr: [
                "ذاكرة تنمو وتنهار",
                "فك ترميز صور وتسرب اشتراكات",
                "منمّط ذاكرة منصة",
                "تصغير صور وتنظيف تأثيرات",
              ],
              cellsEn: [
                "Growing memory, crashes",
                "Image decoding, leaked subscriptions",
                "Platform memory profiler",
                "Resize images, clean up effects",
              ],
            },
            {
              cellsAr: [
                "تنزيل ضخم بطيء",
                "مكتبات كاملة لاستعمال جزئي",
                "تحليل حزمة بأثقل مساهمين",
                "حذف واستبدال بأخف وتقليص خطوط",
              ],
              cellsEn: [
                "Huge slow download",
                "Whole libraries for partial use",
                "Bundle analysis, top contributors",
                "Delete, replace lighter, trim fonts",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: جهاز مستخدمك هو المرجع",
            en: "Note: your user's device is the reference",
          },
          body: {
            ar: "إن كان جمهورك على أجهزة متوسطة وشبكات بطيئة، فهاتفك الرائد وشبكة مكتبك يكذبان عليك يوميًا. احتفظ بجهاز مرجعي متوسط رخيص للقياس، واختبر على شبكة مقيدة، واجعل ميزانياتك لهذا الواقع لا لظروفك المريحة.",
            en: "If your audience is on mid-range devices and slow networks, your flagship phone and office network lie to you daily. Keep a cheap mid-range reference device for measurement, test on throttled network, and set budgets for that reality, not your comfortable conditions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحسين بلا قياس قبل وبعد",
          en: "Optimization without before-and-after measurement",
        },
        body: {
          ar: "رش مذكرة وتغيير إعدادات قائمة وحذف مكتبات دفعة واحدة ثم إعلان «أسرع» تخمين لا هندسة، وقد يبطئ ما ظننته تسريعًا. غيّر عنقًا واحدًا مقاسًا، وقارن أرقامًا على الجهاز المرجعي نفسه، ووثّق النتيجة ولو كانت «لا فرق».",
          en: "Spraying memo, changing list settings, and deleting libraries at once then declaring 'faster' is guessing, not engineering, and may slow what you thought you sped up. Change one measured bottleneck, compare numbers on the same reference device, and document the result even if it is 'no difference'.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قائمة افتراضية داخل تمرير آخر",
          en: "A virtualized list nested inside another scroll",
        },
        body: {
          ar: "وضع `FlatList` عمودية داخل `ScrollView` عمودية يلغي نوافذ العرض فتُبنى كل العناصر دفعة واحدة وتنهار الذاكرة والإقلاع مع نمو البيانات. اجعل القائمة هي الممرر الرئيسي ورأسها `ListHeaderComponent`، أو أعد تصميم الشاشة حول ممرر واحد.",
          en: "Placing a vertical FlatList inside a vertical ScrollView cancels render windows so every item builds at once, collapsing memory and startup as data grows. Make the list the main scroller with ListHeaderComponent as its header, or redesign the screen around one scroller.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مكتبة ضخمة غير مدققة لأجل دالة",
          en: "A huge unaudited library for one function",
        },
        body: {
          ar: "كل مكتبة وزن حزمة وذاكرة وسطح أذونات وبيانات وسلسلة توريد. استيراد حزمة عملاقة لدالة تنسيق تاريخ يضخم تنزيلك ويعرضك لثغراتها وأذوناتها. اكتب الدالة الصغيرة بنفسك أو اختر بديلًا خفيفًا مدققًا، وراجع حجم وصيانة كل إضافة قبل اعتمادها.",
          en: "Every library is bundle weight, memory, permission and data surface, and supply chain. Importing a giant package for a date-formatting function bloats your download and exposes you to its vulnerabilities and permissions. Write the small function yourself or choose a light audited alternative, reviewing size and maintenance of every addition before adopting it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قياس إقلاع وتأجيل تهيئات ثقيلة",
          en: "Exercise 1: measure startup and defer heavy initialization",
        },
        prompt: {
          ar: "قس زمن أول تفاعل تطبيقك أو مثال واقعي قياسًا باردًا وسيطيًا على جهاز متوسط، وحدد أثقل ثلاث تهيئات أو استيرادات في مسار الدخول، ثم أجّل أو كسّل ما لا تحتاجه أول شاشة وأعد القياس ووثّق الفرق.",
          en: "Measure your app's or a realistic example's cold median time-to-interactive on a mid-range device, identify the three heaviest initializations or imports in the entry path, then defer or lazy-load what the first screen does not need, re-measure, and document the difference.",
        },
        requirements: {
          ar: [
            "قياس بارد خمس مرات بوسيط، بناء إصدار، جهاز مرجعي مذكور بالاسم والمواصفات.",
            "كل تأجيل مبرر بأن أول شاشة لا تحتاجه، مع بقاء وظيفته تعمل عند الحاجة.",
            "تقرير قبل وبعد بالأرقام، وميزانية إقلاع مكتوبة تراقب في إصدارات لاحقة.",
          ],
          en: [
            "Cold measurement five times with median, release build, reference device named with specs.",
            "Each deferral justified by the first screen not needing it, with its function still working when needed.",
            "Before-and-after report in numbers, and a written startup budget watched in later releases.",
          ],
        },
        hint: {
          ar: "سجّل طوابع زمنية حول كل تهيئة في مسار الدخول أولًا؛ أثقل خطوة غالبًا ليست حيث تتوقع.",
          en: "Log timestamps around each entry-path initialization first; the heaviest step is often not where you expect.",
        },
        solution: {
          language: "ts",
          code: `// startup-timing.ts — stage marks, reported in dev and
// sampled in production builds for budget tracking.
const marks = new Map<string, number>();
const origin = Date.now();

export function mark(stage: string): void {
  marks.set(stage, Date.now() - origin);
}

export function startupReport(): string {
  const lines: string[] = [];
  let previous = 0;
  for (const [stage, at] of marks) {
    lines.push(stage + ": +" + (at - previous) + "ms (total " + at + "ms)");
    previous = at;
  }
  return lines.join("\\n");
}

// Usage in entry path:
//   mark("entry-start");
//   ...light root render only...
//   mark("first-frame");
//   InteractionManager.runAfterInteractions(() => {
//     mark("deferred-init-start");
//     void initAnalyticsAndConfig().then(() => mark("deferred-init-done"));
//   });
//
// Report template (cold, median of 5, release build):
// device: ____  Hermes: on
// before: TTI ____ms  heaviest stages: ____
// after deferral: TTI ____ms  budget: <= 2000ms  verdict: ____`,
          explanation: {
            ar: "علامات مراحل بسيطة تكشف أثقل خطوة إقلاع، وقالب تقرير بارد وسيطي يجعل التأجيل نتيجة مقاسة لا ادعاء.",
            en: "Simple stage marks reveal the heaviest startup step, and a cold median report template makes deferral a measured result, not a claim.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تنميط قائمة متقطعة وإصلاح عنقها الحقيقي",
          en: "Exercise 2: profile a stuttering list and fix its real bottleneck",
        },
        prompt: {
          ar: "ابنِ أو خذ قائمة طويلة بصور وصفوف معقدة تتقطع عند التمرير، ونمّطها بمراقب الأداء ومنمّط `React` لتحديد هل العنق خيط واجهة أم `JavaScript` أم صور، ثم أصلح السبب الأثقل وحده وأعد القياس.",
          en: "Build or take a long list with images and complex rows that stutters on scroll, profile it with the performance monitor and React Profiler to determine whether the bottleneck is UI thread, JavaScript thread, or images, then fix only the heaviest cause and re-measure.",
        },
        requirements: {
          ar: [
            "تشخيص بالخيط موثق بأرقام معدلات قبل الإصلاح، لا انطباع تقطيع عام.",
            "إصلاح واحد أثقل في كل مرة: صف أخف، أو صور مصغرة، أو حالة منقولة لأسفل.",
            "قياس بعدي بالسيناريو والجهاز نفسيهما وتوثيق فرق أو غيابه بصدق.",
          ],
          en: [
            "Thread-level diagnosis documented with rate numbers before the fix, not a general stutter impression.",
            "One heaviest fix at a time: lighter row, resized images, or state moved down.",
            "After-measurement with the same scenario and device, documenting the difference or its absence honestly.",
          ],
        },
        hint: {
          ar: "إن سقط خيط الواجهة وحده فابحث في رسم وصور وظلال، وإن سقط `JavaScript` فابحث في إعادة تصيير وحساب صفوف.",
          en: "If only the UI thread drops, search drawing, images, and shadows; if JavaScript drops, search re-rendering and row computation.",
        },
        solution: {
          language: "tsx",
          code: `import { memo, useCallback } from "react";
import { FlatList, Text, View } from "react-native";
import { Image } from "expo-image";

type Item = { id: string; title: string; thumbUrl: string };
const ROW = 72;

// Diagnosis record (fill before touching code):
// scenario: fast scroll 500 items, release build, device ____
// before: UI fps __  JS fps __  worst symptom: ____
// verdict: image decode (UI) / row render (JS) / both
// fix applied (one only): display-sized thumbs + light row
// after:  UI fps __  JS fps __  difference: ____

const Row = memo(function Row({ item }: { item: Item }) {
  return (
    <View style={{ height: ROW, flexDirection: "row", padding: 10, gap: 10 }}>
      <Image
        source={{ uri: item.thumbUrl + "?w=160&h=160&fit=crop&format=webp" }}
        style={{ width: 52, height: 52, borderRadius: 8 }}
        cachePolicy="memory-disk"
        contentFit="cover"
      />
      <Text style={{ flex: 1 }}>{item.title}</Text>
    </View>
  );
});

export function FastList({ items }: { items: Item[] }) {
  const renderItem = useCallback(
    ({ item }: { item: Item }) => <Row item={item} />,
    [],
  );
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      getItemLayout={(_, index) => ({
        length: ROW,
        offset: ROW * index,
        index,
      })}
      windowSize={7}
      maxToRenderPerBatch={8}
      removeClippedSubviews
    />
  );
}`,
          explanation: {
            ar: "سجل تشخيص قبل الشيفرة يفرض عنقًا واحدًا مقاسًا، وصف مذكّر خفيف بصور مصغرة وارتفاع ثابت يعالج أثقل سببين معًا بعد إثباتهما.",
            en: "A diagnosis record before code forces one measured bottleneck, and a light memoized row with resized images and fixed height treats the two heaviest causes after proving them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Hermes` ينقل الترجمة لوقت البناء: إقلاع أسرع وذاكرة أقل، فعّله وقس أثره على جهازك المرجعي.",
      "زمن أول تفاعل هو حكم المستخدم، وأول شاشة تحتاج أقل ما يمكن وكل عداها كسول أو مؤجل.",
      "حالة متغيرة سريعًا تعيش في أصغر شجرة، والمذكرة بجرعة يثبتها المنمّط لا رشًا احتياطيًا.",
      "قوائم خفيفة الصفوف ثابتة المفاتيح، وصور بحجم عرضها، وحزمة محللة بميزانية حجم مكتوبة.",
      "دورة الأداء صارمة: قس، حدد عنقًا واحدًا، أصلح، قس مجددًا، وثّق على جهاز متوسط حقيقي.",
    ],
    takeawaysEn: [
      "Hermes moves compilation to build time: faster startup, less memory; enable it and measure effect on your reference device.",
      "Time to interactive is the user's verdict; the first screen needs as little as possible and everything else is lazy or deferred.",
      "Fast-changing state lives in the smallest tree, and memoization is dosed by profiler proof, not sprayed precautionarily.",
      "Light-row lists with stable keys, display-sized images, and an analyzed bundle with a written size budget.",
      "The performance cycle is strict: measure, identify one bottleneck, fix, measure again, document on a real mid-range device.",
    ],
    glossary: [
      {
        term: "Hermes",
        definition: {
          ar: "محرك `JavaScript` من `Meta` لـ`React Native` يترجم الشيفرة بصمة مسبقًا لإقلاع أسرع وذاكرة أقل.",
          en: "Meta's JavaScript engine for React Native, precompiling code to bytecode for faster startup and less memory.",
        },
      },
      {
        term: "Time To Interactive",
        definition: {
          ar: "زمن أول تفاعل: من لمس الأيقونة حتى يستطيع المستخدم فعلًا التفاعل مع محتوى يستجيب.",
          en: "Time to interactive: from icon tap until the user can actually interact with responding content.",
        },
      },
      {
        term: "Virtualization",
        definition: {
          ar: "الافتراض: عرض نافذة عناصر حول المرئي فقط وإعادة تدوير خلايا بدل بناء قائمة كاملة.",
          en: "Virtualization: rendering only a window of items around the visible and recycling cells instead of building a full list.",
        },
      },
      {
        term: "Profiling",
        definition: {
          ar: "التنميط: قياس أين يذهب زمن الخيوط والتصيير والذاكرة بأدوات متخصصة بدل التخمين.",
          en: "Profiling: measuring where thread, render, and memory time goes with specialized tools instead of guessing.",
        },
      },
      {
        term: "Bundle Size",
        definition: {
          ar: "حجم الحزمة: وزن شيفرة `JavaScript` ومكتباتها المنزلة والمحملة عند الإقلاع.",
          en: "Bundle size: the weight of JavaScript code and its libraries downloaded and loaded at startup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-performance-hermes-profiling-demo.js
// Plain-JS frame-budget profiler simulation: given per-frame
// JS-thread and UI-thread work, report dropped frames at 60Hz.

const FRAME_BUDGET_MS = 1000 / 60;

function profileScenario(name, frames) {
  let dropped = 0;
  let worstJs = 0;
  let worstUi = 0;
  let jsBound = 0;
  let uiBound = 0;
  for (const frame of frames) {
    worstJs = Math.max(worstJs, frame.js);
    worstUi = Math.max(worstUi, frame.ui);
    const jsOver = frame.js > FRAME_BUDGET_MS;
    const uiOver = frame.ui > FRAME_BUDGET_MS;
    if (jsOver || uiOver) dropped += 1;
    if (jsOver && !uiOver) jsBound += 1;
    if (uiOver && !jsOver) uiBound += 1;
  }
  const fps = Math.round(60 * (1 - dropped / frames.length));
  console.log(name + ": effective " + fps + "fps, dropped " + dropped + "/" + frames.length +
    " frames, worst JS " + worstJs.toFixed(1) + "ms, worst UI " + worstUi.toFixed(1) + "ms");
  if (jsBound > uiBound) console.log("  verdict: JS-thread bound -> reduce re-renders/computation");
  else if (uiBound > jsBound) console.log("  verdict: UI-thread bound -> simplify drawing/images");
  else console.log("  verdict: within budget or evenly bound");
  return { fps, dropped };
}

function makeFrames(count, jsBase, jsSpikeEvery, jsSpike, uiBase) {
  const frames = [];
  for (let i = 0; i < count; i += 1) {
    frames.push({
      js: i % jsSpikeEvery === 0 ? jsSpike : jsBase,
      ui: uiBase,
    });
  }
  return frames;
}

profileScenario("heavy list rows", makeFrames(120, 6, 4, 28, 5));
profileScenario("after memo + light rows", makeFrames(120, 5, 30, 14, 5));
profileScenario("huge images decoding", makeFrames(120, 5, 1000, 5, 24));
console.log("frame budget at 60Hz: " + FRAME_BUDGET_MS.toFixed(1) + "ms per thread");`,
    quiz: [
      {
        questionAr:
          "إقلاع تطبيق يستغرق أربع ثوانٍ لأول تفاعل على جهاز متوسط، ومسار دخوله يستورد مكتبات خرائط ومحرر ويهيئ تحليلات متزامنة. ما خطة الإصلاح المنهجية؟",
        questionEn:
          "An app takes four seconds to interactive on a mid-range device, and its entry path imports maps and editor libraries and synchronously initializes analytics. What is the methodical fix plan?",
        optionsAr: [
          "شاشة بداية أطول وأجمل تخفي الانتظار",
          "قياس مراحل الإقلاع باردًا، ثم استيراد الشاشات الثقيلة كسولًا وتأجيل التهيئات غير الحرجة بعد أول تفاعل، وإعادة القياس بميزانية مكتوبة",
          "حذف ميزتي الخرائط والمحرر نهائيًا",
          "طلب ترقية أجهزة المستخدمين في وصف المتجر",
        ],
        optionsEn: [
          "A longer, prettier splash screen hiding the wait",
          "Measure cold startup stages, then lazy-import heavy screens and defer non-critical init past first interaction, re-measuring against a written budget",
          "Delete the maps and editor features entirely",
          "Ask users to upgrade devices in the store description",
        ],
        answer: 2,
        explanationAr:
          "أول شاشة تدفع ضريبة ميزات لا تحتاجها. القياس المرحلي يحدد الأثقل، والكسول والتأجيل ينقلانه خارج زمن التفاعل دون حذف وظيفة.",
        explanationEn:
          "The first screen pays tax for features it does not need. Stage measurement finds the heaviest, and lazy-loading plus deferral move it outside time-to-interactive without deleting function.",
      },
      {
        questionAr:
          "الكتابة في بحث تعيد تصيير قائمة ألف عنصر عند كل حرف رغم أن النتائج لا تتغير غالبًا. ما الإصلاح البنيوي الأول؟",
        questionEn:
          "Typing in search re-renders a thousand-item list per keystroke though results rarely change. What is the first structural fix?",
        optionsAr: [
          "مذكرة كل مكون في التطبيق احتياطيًا",
          "تقليل عدد العناصر المعروضة إلى عشرة دائمًا",
          "نقل حالة نص البحث لأسفل في مكون صغير منفصل عن القائمة، ثم مذكرة صفوف مكلفة بخصائص مستقرة حيث يثبت المنمّط",
          "إلغاء البحث الفوري واستبدال زر به",
        ],
        optionsEn: [
          "Memoize every component in the app precautionarily",
          "Always reduce displayed items to ten",
          "Move search-text state down into a small component separate from the list, then memoize expensive rows with stable props where the profiler proves it",
          "Remove instant search and replace it with a button",
        ],
        answer: 3,
        explanationAr:
          "تسرب حالة سريعة التغير لشجرة كبيرة هو الجذر. تصغير شجرة الحالة يصلح بنيويًا، والمذكرة طبقة مقاسة بعدها لا رش شامل.",
        explanationEn:
          "Fast-changing state leaking into a large tree is the root. Shrinking the state tree fixes structurally, and memoization is a measured layer after, not a blanket spray.",
      },
      {
        questionAr:
          "قائمة صور تتقطع عند التمرير وخيط الواجهة يسقط إطارات بينما خيط `JavaScript` مرتاح، والصور أصلية بأبعاد كاميرا كاملة تعرض مصغرة. ما التشخيص والإصلاح؟",
        questionEn:
          "An image list stutters on scroll with the UI thread dropping frames while the JavaScript thread is comfortable, and images are full camera-size shown as thumbnails. What is the diagnosis and fix?",
        optionsAr: [
          "فك ترميز صور ضخمة على خيط الواجهة؛ اطلب صورًا بحجم عرضها من الخادم مع تخزين مؤقت وبدائل بأبعاد نهائية",
          "خيط `JavaScript` يحتاج مذكرة إضافية",
          "الشاشة معدل تحديثها منخفض بطبيعتها",
          "القائمة تحتاج عناصر أكثر في كل دفعة تصيير",
        ],
        optionsEn: [
          "Decoding huge images on the UI thread; request display-sized images from the server with caching and final-dimension placeholders",
          "The JavaScript thread needs more memoization",
          "The screen naturally has a low refresh rate",
          "The list needs more items per render batch",
        ],
        answer: 0,
        explanationAr:
          "صورة آلاف البكسلات في مربع صغير ذاكرة وفك ترميز مهدر يخنق الرسم. التصغير عند المصدر لحجم العرض أثقل إصلاح وأبسطه.",
        explanationEn:
          "A thousands-of-pixels image in a small square is wasted memory and decoding choking drawing. Resizing at the source to display size is the heaviest and simplest fix.",
      },
      {
        questionAr:
          "فريق يعلن «حسّنا الأداء» بعد تغييرات كثيرة دفعة واحدة دون أرقام قبل وبعد على جهاز مرجعي. ما الحكم المهني؟",
        questionEn:
          "A team declares 'we improved performance' after many simultaneous changes with no before-and-after numbers on a reference device. What is the professional judgment?",
        optionsAr: [
          "مقبول إن بدا التطبيق أسرع على هاتف المطور الرائد",
          "لا إثبات: الأداء يقاس بعنق واحد كل مرة وأرقام قبل وبعد ببناء إصدار على جهاز متوسط يمثل المستخدمين، وإلا فهو انطباع قد يخفي تراجعًا",
          "مقبول إن لم يشتك مستخدم بعد",
          "يكفي قياس وضع التطوير على محاكي سريع",
        ],
        optionsEn: [
          "Acceptable if the app feels faster on the developer's flagship phone",
          "Unproven: performance is measured one bottleneck at a time with before-and-after numbers in a release build on a mid-range device representing users, or it is an impression possibly hiding regression",
          "Acceptable if no user has complained yet",
          "Development-mode measurement on a fast simulator suffices",
        ],
        answer: 1,
        explanationAr:
          "بلا قياس مضبوط لا تعرف أي تغيير نفع وأيها ضر. المنهجية الصارمة تحمي من تحسينات وهمية وتراجعات صامتة.",
        explanationEn:
          "Without controlled measurement you cannot know which change helped and which harmed. Strict methodology protects against illusory optimizations and silent regressions.",
      },
    ],
  },
  {
    slug: "react-native-eas-build-ota-updates",
    titleAr:
      "بناء `EAS` وتحديثات `OTA` في `React Native`: ملفات بناء وقنوات إصدار وتراجع آمن بلا كسر متجر",
    titleEn:
      "EAS Build and OTA updates in React Native: build profiles, release channels, and safe rollback without breaking the store",
    summaryAr:
      "بين شيفرة تعمل على جهازك وبناء يصل مستخدمين حقيقيين هوة هندسية كاملة: توقيع وشهادات وملفات تعريف وبيئات وقنوات تحديث وسياسات متجر. يبني هذا الدرس خط إصدار ناضجًا بخدمات `Expo` التطبيقية (`EAS`): ملفات بناء (`Build Profiles`) للتطوير والمعاينة والإنتاج ببيئات منفصلة، وإدارة بيانات اعتماد (`Credentials`) دون أسرار في المستودع، وبناءات داخلية للاختبار قبل المتجر، ثم تحديثات هوائية (`EAS Update`) بقنوات وفروع وإصدارات تشغيل (`runtimeVersion`) منضبطة تمنع وصول شيفرة إلى بناء أصلي لا يناسبها، وطرح تدريجي وتراجع فوري عند عطل، وحدود صريحة لما تستطيع التحديثات الهوائية شحنه وما لا تستطيع، وصدق كامل مع سياسات المتجرين حتى لا تتحول سرعة الإصلاح إلى سبب حذف. الهدف إصدار ممل متوقع آمن، لأن الإثارة في الإصدار علامة خطر. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "Between code working on your machine and a build reaching real users lies a complete engineering chasm: signing, certificates, profiles, environments, update channels, and store policies. This lesson builds a mature release pipeline with Expo Application Services (EAS): build profiles for development, preview, and production with separated environments, credentials management without secrets in the repository, internal builds for testing before the store, then over-the-air updates (EAS Update) with channels, branches, and disciplined runtime versions preventing code reaching an incompatible native build, gradual rollout and instant rollback on failure, explicit limits on what OTA can and cannot ship, and complete honesty with both stores' policies so repair speed never becomes a removal cause. The goal is a boring, predictable, safe release, because excitement in releasing is a danger sign.",
    duration: "75 دقيقة",
    source: "https://docs.expo.dev/eas-update/introduction/",
    prerequisitesAr: [
      "إتمام الوحدة الأولى من هذه الدورة: بنية مشروع `Expo` وإعداداته وشاشاته الأساسية.",
      "إتمام الوحدة الثانية: بيئات وبيانات وواجهات برمجية، لأن فصل بيئات البناء يبني عليها.",
      "دروس هذه الوحدة السابقة: أذونات وخصوصية وأداء، لأن البناء الإنتاجي يجمعها كلها.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course completed: Expo project structure, configuration, and core screens.",
      "Unit 2 completed: environments, data, and APIs, because build-environment separation builds on them.",
      "This unit's earlier lessons: permissions, privacy, and performance, because the production build gathers them all.",
    ],
    objectivesAr: [
      "تعريف ملفات بناء تطوير ومعاينة وإنتاج ببيئات وقنوات تحديث منفصلة لا تتسرب لبعضها.",
      "إدارة بيانات اعتماد توقيع بأمان دون أسرار في المستودع ومع خطة استرداد موثقة.",
      "نشر تحديثات هوائية بقنوات وفروع و`runtimeVersion` منضبطة وطرح تدريجي وتراجع فوري.",
      "التمييز الحاسم بين ما يشحنه تحديث هوائي وما يتطلب بناء متجر جديدًا كاملًا.",
      "الالتزام الصادق بسياسات المتجرين في التحديثات دون تجاوز مراجعة أو تغيير وظيفة خفي.",
    ],
    objectivesEn: [
      "Define development, preview, and production build profiles with separated environments and update channels that never leak into each other.",
      "Manage signing credentials securely without repository secrets and with a documented recovery plan.",
      "Publish OTA updates with disciplined channels, branches, and runtime versions, gradual rollout, and instant rollback.",
      "Distinguish decisively what an OTA update ships from what requires a complete new store build.",
      "Comply honestly with both stores' update policies without bypassing review or hiding function changes.",
    ],
    explanationAr: [
      "خدمات `EAS` تحل مشكلة بناء أصلي دون امتلاك كل بيئة محليًا: **ملفات البناء** (`eas.json`) تعرّف وصفات مسماة — تطوير بعميل تطوير (`Development Build`) وأدوات تصحيح، ومعاينة بتوزيع داخلي لاختبار فريق وعميل، وإنتاج بتوقيع متجر وبيئة حقيقية — وكل ملف يربط متغيرات بيئة وقناة تحديث وتوزيعًا. الانضباط الجوهري فصل البيئات فصلًا لا يقبل التسرب: بناء معاينة يشير لواجهة تجريبية، وبناء إنتاج لا يعرف إلا الحقيقية، ومتغيرات تُحقن وقت البناء من إعدادات آمنة لا تُكتب في شيفرة. بناء متجر يشير لبيئة تجريبية أو مفاتيح اختبار كارثة إصدار كلاسيكية يمنعها ملف بناء صحيح ومراجعة إعدادات قبل كل تقديم.",
      "**بيانات الاعتماد** (`Credentials`) توقيع يثبت هوية تطبيقك للمتجر والجهاز: شهادات وملفات تعريف `iOS` ومفتاح توقيع `Android` الذي إن فقدته ولم يكن مدبرًا عبر المتجر فقدت القدرة على تحديث تطبيقك المنشور أصلًا. دع `EAS` يديرها مشفرة افتراضيًا ما لم سبب قوي، ولا تضع مفاتيح أو كلمات سر في مستودع أبدًا، ووثّق من يملك حسابات المتجر والبناء وكيف يسترد الوصول إن غاب شخص. أسرار الإصدار أصول شركة لا ملفات شخصية على حاسوب مطور واحد. واختبر بناءات داخلية على أجهزة حقيقية قبل المتجر دائمًا: بناء معاينة يصل فريقك برابط أو توزيع داخلي يكشف أعطال بيئة وتوقيع وإعدادات وهي رخيصة، بدل اكتشافها في مراجعة متجر أو عند مستخدمين.",
      "تحديثات `EAS Update` الهوائية تشحن حزمة `JavaScript` وأصولًا إلى بناءات مثبتة دون مراجعة متجر، وهي قوة إصلاح عظيمة ومسؤولية مقابلة. مفاهيمها الحاكمة: **قناة** (`Channel`) وجهة بناءات مسماة كإنتاج ومعاينة، و**فرع** (`Branch`) خط تحديثات يُربط بقناة، و**إصدار تشغيل** (`runtimeVersion`) بصمة توافق أصلي يجب أن يطابقها التحديث حتى لا تصل شيفرة تحتاج وحدة أصلية جديدة إلى بناء قديم لا يملكها فينهار. انضباط `runtimeVersion` أخطر تفصيل في الدرس: كل تغيير أصلي — مكتبة بوحدة أصلية، إذن جديد، إعداد أصلي — يعني إصدار تشغيل جديدًا وبناء متجر، وتحديث هوائي لأي بناء أقدم منه ممنوع بنيويًا لا تحذيريًا. استخدم سياسة بصمة تلقائية حيث تناسب حتى لا تنسى رفع الإصدار يدويًا.",
      "حدود الصدق واضحة: تحديث هوائي يشحن منطق `JavaScript` ونصوصًا وصورًا وإصلاحات، ولا يشحن وحدات أصلية ولا أذونات ولا تغيير هوية تطبيق، وسياسات المتجرين تسمح بإصلاحات وتعديلات ضمن وظيفة معلنة وتمنع تغيير طبيعة التطبيق خفيًا أو تجاوز مراجعة لوظائف جديدة جوهرية. طرح تدريجي بنسبة مستخدمين ومراقبة أعطال ثم توسع، وتراجع (`Rollback`) فوري بإعادة نشر تحديث سابق سليم أو توجيه القناة لفرع آمن، خطتا نجاة يجب اختبارهما قبل الحاجة لا اختراعهما أثناء حادث. وكل تحديث هوائي إصدار كامل: ملاحظات، واختبار على بناء معاينة أولًا، ومراقبة بعد النشر، لأن مستخدمًا انهار تطبيقه بتحديث صامت لا يفرق بينه وبين بناء متجر معطوب.",
    ],
    explanationEn: [
      "EAS services solve native building without owning every environment locally: **build profiles** (eas.json) define named recipes—development with a development build and debugging tools, preview with internal distribution for team and client testing, production with store signing and real environment—and each profile binds environment variables, update channel, and distribution. The essential discipline is environment separation admitting no leakage: a preview build points at a staging API, a production build knows only the real one, and variables inject at build time from secure configuration, never written in code. A store build pointing at staging or test keys is a classic release disaster prevented by a correct build profile and configuration review before every submission.",
      "**Credentials** are signing proving your app's identity to store and device: iOS certificates and provisioning profiles, and the Android signing key which, if lost without store management, loses your ability to update your published app at all. Let EAS manage them encrypted by default absent strong reason, never place keys or passwords in a repository, and document who owns store and build accounts and how access recovers if a person leaves. Release secrets are company assets, not personal files on one developer's computer. Always test internal builds on real devices before the store: a preview build reaching your team by link or internal distribution exposes environment, signing, and configuration failures while cheap, instead of discovering them in store review or at users.",
      "EAS Update OTA ships a JavaScript bundle and assets to installed builds without store review, a great repair power with matching responsibility. Its governing concepts: a **channel** is a named build destination like production and preview, a **branch** is an update line linked to a channel, and a **runtime version** is a native-compatibility fingerprint an update must match so code needing a new native module never reaches an old build lacking it and crashes. Runtime-version discipline is the lesson's most dangerous detail: every native change—a library with a native module, a new permission, native configuration—means a new runtime version and store build, and an OTA update to any older build is structurally forbidden, not merely warned against. Use an automatic fingerprint policy where fitting so you never forget bumping the version manually.",
      "Honesty limits are clear: an OTA update ships JavaScript logic, texts, images, and fixes, and does not ship native modules, permissions, or app identity changes, and both stores' policies allow fixes and adjustments within declared function while forbidding secretly changing the app's nature or bypassing review for substantial new functionality. Gradual rollout by user percentage with crash monitoring then expansion, and instant rollback by republishing a previous sound update or pointing the channel to a safe branch, are rescue plans to test before need, not invent during an incident. Every OTA update is a full release: notes, testing on a preview build first, and monitoring after publishing, because a user whose app crashed from a silent update does not distinguish it from a broken store build.",
    ],
    sections: [
      {
        title: {
          ar: "ملفات بناء وبيئات منفصلة: وصفة إصدار لا ارتجال",
          en: "Build profiles and separated environments: a release recipe, not improvisation",
        },
        paragraphs: {
          ar: [
            "عرّف ثلاثة ملفات على الأقل في `eas.json` واربط كلًا ببيئته وقناته. تطوير: عميل تطوير بتوزيع داخلي وتصحيح مفعّل وواجهة تجريبية. معاينة: بناء شبه إنتاجي بتوزيع داخلي وقناة تحديث معاينة وبيئة تجريبية، يختبره فريق وعميل على أجهزة حقيقية. إنتاج: توقيع متجر وبيئة حقيقية وقناة إنتاج وزيادة رقم بناء تلقائية. متغيرات البيئة تُعرّف في إعدادات `EAS` الآمنة بحسب البيئة وتُقرأ في إعداد تطبيق ديناميكي، فلا مفاتيح في مستودع ولا تبديل يدوي قبل بناء ينسى مرة فيشحن بيئة خاطئة. راجع ملف البناء كما تراجع شيفرة دفع: خطأ سطر واحد هنا يصل كل مستخدم.",
            "رقم الإصدار الظاهر للمستخدم ورقم البناء الداخلي نظامان: الأول دلالي يشرح تغيرًا، والثاني متزايد دائمًا يقبله المتجر ولا يقبل تكراره. أتمت زيادة رقم البناء في ملف الإنتاج حتى لا يرفض تقديم بسبب رقم مكرر اكتشفته بعد انتظار. ووسم شيفرة كل بناء إنتاجي في نظام النسخ بربطه برقم إصداره، حتى تستطيع بعد شهر إعادة إنتاج بناء معين أو معرفة شيفرته الدقيقة عند عطل. إصدار لا تستطيع ربطه بشيفرة وبيئة وإعدادات محددة إصدار لا تستطيع إصلاحه بثقة.",
          ],
          en: [
            "Define at least three profiles in eas.json, binding each to its environment and channel. Development: development client, internal distribution, debugging enabled, staging API. Preview: near-production build, internal distribution, preview update channel, staging environment, tested by team and client on real devices. Production: store signing, real environment, production channel, automatic build-number increment. Environment variables live in secure EAS configuration per environment and are read in dynamic app config, so no keys in the repository and no manual pre-build switching forgotten once shipping the wrong environment. Review the build file as you review payment code: one line's error here reaches every user.",
            "User-visible version number and internal build number are two systems: the first semantic explaining change, the second always increasing, accepted by the store and never repeatable. Automate build-number increment in the production profile so no submission rejects for a duplicate number discovered after waiting. Tag each production build's code in version control bound to its version number, so a month later you can reproduce a specific build or know its exact code during a failure. A release you cannot bind to specific code, environment, and configuration is a release you cannot repair confidently.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// eas.json — three profiles, separated environments/channels.
export const easProfiles = {
  cli: { version: ">= 12.0.0", appVersionSource: "remote" },
  build: {
    development: {
      developmentClient: true,
      distribution: "internal",
      channel: "development",
      env: { APP_ENV: "development" },
    },
    preview: {
      distribution: "internal",
      channel: "preview",
      env: { APP_ENV: "staging" },
      android: { buildType: "apk" },
    },
    production: {
      autoIncrement: true,
      channel: "production",
      env: { APP_ENV: "production" },
      android: { buildType: "app-bundle" },
    },
  },
  submit: {
    production: {},
  },
};
// Environment values (API URLs, public keys) live in secure
// EAS environment configuration per APP_ENV, injected at
// build time. No secrets in repo, no manual switching.
// Release gate before production build:
// 1. APP_ENV=production verified in build log.
// 2. Version bumped, code tagged, release notes written.
// 3. Preview build of same commit tested on real devices.`,
          explanation: {
            ar: "ثلاث وصفات بناء ببيئات وقنوات منفصلة وزيادة بناء تلقائية للإنتاج، وبوابة تحقق قبل بناء المتجر تمنع تسرب بيئة خاطئة.",
            en: "Three build recipes with separated environments and channels and automatic production increment, plus a pre-store verification gate preventing wrong-environment leakage.",
          },
          expectedOutput:
            "Development, preview, and production builds each carry their own environment and update channel; production build numbers never repeat.",
        },
        table: {
          title: {
            ar: "جدول قرار: ملف البناء المناسب لكل غرض",
            en: "Decision table: the right build profile per purpose",
          },
          headers: {
            ar: ["الغرض", "الملف", "البيئة والقناة", "التوزيع"],
            en: [
              "Purpose",
              "Profile",
              "Environment and channel",
              "Distribution",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تطوير يومي وتصحيح",
                "`development`",
                "تطوير وقناة تطوير",
                "داخلي بعميل تطوير",
              ],
              cellsEn: [
                "Daily development and debugging",
                "development",
                "Development, development channel",
                "Internal with dev client",
              ],
            },
            {
              cellsAr: [
                "اختبار فريق وعميل حقيقي",
                "`preview`",
                "تجريبية وقناة معاينة",
                "داخلي برابط أو مجموعة",
              ],
              cellsEn: [
                "Real team/client testing",
                "preview",
                "Staging, preview channel",
                "Internal by link or group",
              ],
            },
            {
              cellsAr: [
                "تقديم متجر لمستخدمين",
                "`production`",
                "حقيقية وقناة إنتاج",
                "متجر بتوقيع رسمي",
              ],
              cellsEn: [
                "Store submission to users",
                "production",
                "Production, production channel",
                "Store with official signing",
              ],
            },
            {
              cellsAr: [
                "تجربة تحديث هوائي",
                "معاينة أولًا دائمًا",
                "قناة معاينة قبل إنتاج",
                "داخلي ثم طرح تدريجي",
              ],
              cellsEn: [
                "Trying an OTA update",
                "Preview first, always",
                "Preview channel before production",
                "Internal, then gradual rollout",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بناء إنتاج ببيئة تجريبية كارثة صامتة",
            en: "Warning: a production build with staging environment is a silent disaster",
          },
          body: {
            ar: "التطبيق يعمل ويجتاز مراجعة شكلية ثم يكتشف مستخدمون حقيقيون بيانات تجريبية أو مفاتيح اختبار. تحقق من بيئة البناء في سجل البناء وشاشة معلومات داخلية قبل كل تقديم، واجعل الفحص بوابة مكتوبة لا ذاكرة مطور.",
            en: "The app works and passes superficial review, then real users discover staging data or test keys. Verify build environment in the build log and an internal info screen before every submission, making the check a written gate, not developer memory.",
          },
        },
      },
      {
        title: {
          ar: "قنوات وفروع و`runtimeVersion`: توافق أصلي لا يقبل المجازفة",
          en: "Channels, branches, and runtimeVersion: native compatibility admitting no gamble",
        },
        paragraphs: {
          ar: [
            "اربط كل ملف بناء بقناته عند البناء، واربط فروع تحديث بالقنوات عند النشر: فرع معاينة لقناة معاينة يختبر كل تحديث أولًا، وفرع إنتاج لقناة إنتاج لا يصله إلا ما نجح في المعاينة. هذا الفصل يمنع تحديثًا تجريبيًا من الوصول لمستخدمي متجر بضغطة خاطئة، وهو خطأ يحدث فعلًا حين تكون القنوات أسماء متقاربة بلا حماية. سمِّ القنوات بوضوح، وقيّد صلاحية نشر إنتاج بأشخاص محددين، واجعل نشر إنتاج خطوة مراجعة لا أمرًا عابرًا في طرفية مطور متعب آخر الليل.",
            "إصدار التشغيل (`runtimeVersion`) عقد توافق: تحديث هوائي لا يصل إلا بناءات تطابق إصدار تشغيله. سياسة البصمة (`Fingerprint`) تحسبه من مكونات أصلية تلقائيًا فتتغير عند أي تغيير أصلي، وهي أأمن من رقم يدوي يُنسى رفعه فيصل تحديث يحتاج وحدة أصلية جديدة لبناء قديم فينهار عند كل فتح. إن استخدمت سياسة يدوية فاجعل رفع الإصدار بند بوابة إصدار موثقًا عند إضافة أي مكتبة أصلية أو إذن أو إعداد أصلي. واختبر سيناريو عدم التطابق عمدًا على بناء معاينة قديم: يجب أن يتجاهل التحديث غير المتوافق بهدوء لا أن ينهار، لأن مستخدمين كثرًا يحتفظون ببناءات قديمة أشهرًا.",
          ],
          en: [
            "Bind each build profile to its channel at build time, and link update branches to channels at publishing: a preview branch to the preview channel testing every update first, and a production branch to the production channel receiving only what succeeded in preview. This separation prevents an experimental update reaching store users by a wrong keystroke, an error that truly happens when channel names are similar without protection. Name channels clearly, restrict production publishing permission to specified people, and make production publishing a reviewed step, not a casual command in a tired developer's terminal late at night.",
            "Runtime version is a compatibility contract: an OTA update reaches only builds matching its runtime version. The fingerprint policy computes it from native components automatically, changing on any native change, safer than a manual number forgotten to bump so an update needing a new native module reaches an old build and crashes on every open. If you use a manual policy, make bumping a documented release-gate item when adding any native library, permission, or native configuration. Deliberately test the mismatch scenario on an old preview build: it must quietly ignore the incompatible update, not crash, because many users keep old builds for months.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// app.config.ts (excerpt): fingerprint runtime version so
// any native change automatically starts a new OTA line.
export default {
  expo: {
    name: "Sanad Academy",
    slug: "sanad-academy",
    version: "1.4.0",
    runtimeVersion: { policy: "fingerprint" },
    updates: {
      url: "https://u.expo.dev/PROJECT_ID",
      // Check on launch, apply on next restart by default:
      // never yank a running session into new code mid-task.
      checkAutomatically: "ON_LOAD",
      fallbackToCacheTimeout: 0,
    },
    extra: {
      eas: { projectId: "PROJECT_ID" },
    },
  },
};
// Publishing discipline (documented, reviewed):
// 1. eas update --branch preview --message "fix: ..."
// 2. Test on preview builds (current + one old runtime).
// 3. Promote same update to production branch gradually.
// 4. Monitor crashes; rollback = republish previous update
//    or repoint channel to the last known-good branch.
// Native change? New runtime version + store build. Always.`,
          explanation: {
            ar: "بصمة إصدار تشغيل تلقائية، وتحديث يطبق عند إعادة تشغيل لا وسط مهمة، وانضباط نشر معاينة قبل إنتاج مع خطة تراجع مكتوبة.",
            en: "Automatic fingerprint runtime version, updates applying on restart not mid-task, and preview-before-production publishing discipline with a written rollback plan.",
          },
          expectedOutput:
            "Native changes automatically start a new update line; old builds ignore incompatible updates quietly instead of crashing.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: صلاحية نشر إنتاج صلاحية إصدار كاملة",
            en: "Security: production publishing permission is full release permission",
          },
          body: {
            ar: "من يستطيع نشر تحديث هوائي لقناة إنتاج يستطيع تغيير سلوك تطبيق كل مستخدميك فورًا بلا مراجعة متجر. قيّد الصلاحية، وفعّل مصادقة ثنائية لحسابات البناء والمتجر، وراجع سجل النشر دوريًا كما تراجع صلاحيات خادم إنتاج.",
            en: "Whoever can publish an OTA update to the production channel can change your app's behavior for all users instantly without store review. Restrict the permission, enable two-factor authentication on build and store accounts, and audit publishing logs periodically as you audit production server permissions.",
          },
        },
      },
      {
        title: {
          ar: "طرح تدريجي وتراجع وحدود صدق مع المتجر",
          en: "Gradual rollout, rollback, and honesty limits with the store",
        },
        paragraphs: {
          ar: [
            "لا تنشر تحديثًا هوائيًا لكل المستخدمين دفعة واحدة مهما بدا إصلاحًا بسيطًا؛ شيفرة لم تمر بمراجعة متجر تحتاج حذرًا أكبر لا أقل. اطرح نسبة صغيرة أولًا حيث تدعم أدواتك، وراقب أعطالًا ومؤشرات أساسية فترة معلنة، ثم وسّع تدريجيًا. إن ظهر عطل فالتراجع قرار دقائق: إعادة نشر تحديث سابق سليم أو توجيه قناة لفرع معروف السلامة، مع إدراك أن مستخدمًا حمّل تحديثًا معطوبًا قد يحتاج تحديث إصلاح يصل جهازه فعلًا، فاختبر مسار التراجع على معاينة قبل أي حادث حقيقي. خطة تراجع غير مختبرة أمل لا خطة.",
            "حدود ما يشحنه تحديث هوائي صريحة ويجب أن يعرفها كل فريقك: منطق `JavaScript` ونصوص وصور وإعدادات بعيدة نعم؛ وحدة أصلية جديدة أو إذن أو تغيير اسم أو أيقونة أو وظيفة جوهرية تغير طبيعة التطبيق لا، بل بناء متجر ومراجعة. سياسات المتجرين تسمح بإصلاحات وتحسينات ضمن وظيفة معلنة وتمنع تجاوز المراجعة بمحتوى أو سلوك خفي، وتجاوزها يعرض تطبيقك وحسابك للحذف. الصدق هنا ليس بطئًا؛ إصلاح سريع مشروع خلال دقائق أفضل من حذف تطبيق كامل بسبب تحديث متجاوز. الجدول يفصل قرار الشحن لكل نوع تغيير بلا منطقة رمادية.",
          ],
          en: [
            "Never publish an OTA update to all users at once however simple the fix seems; code that passed no store review needs more caution, not less. Roll out to a small percentage first where your tooling supports it, monitor crashes and core indicators for a declared period, then expand gradually. If failure appears, rollback is a minutes decision: republish a previous sound update or point the channel to a known-good branch, realizing a user who downloaded a broken update may need a repair update actually reaching their device, so test the rollback path on preview before any real incident. An untested rollback plan is hope, not a plan.",
            "Limits on what OTA ships are explicit and your whole team must know them: JavaScript logic, texts, images, and remote configuration yes; a new native module, permission, name or icon change, or substantial function changing the app's nature no—instead a store build and review. Both stores' policies allow fixes and improvements within declared function and forbid bypassing review with hidden content or behavior, and violating them exposes your app and account to removal. Honesty here is not slowness; a legitimate fast fix within minutes beats losing a whole app over a bypassing update. The table separates the shipping decision per change type with no gray zone.",
          ],
        },
        code: {
          language: "ts",
          snippet: `export type ChangeKind =
  | "js-logic-fix"
  | "text-or-image"
  | "remote-config"
  | "native-module"
  | "new-permission"
  | "app-identity"
  | "new-core-feature";

export type ShipDecision =
  | { route: "ota"; note: string }
  | { route: "store-build"; note: string };

export function shipDecision(change: ChangeKind): ShipDecision {
  switch (change) {
    case "js-logic-fix":
    case "text-or-image":
    case "remote-config":
      return {
        route: "ota",
        note: "Preview first, gradual rollout, monitor, rollback ready.",
      };
    case "native-module":
    case "new-permission":
    case "app-identity":
    case "new-core-feature":
      return {
        route: "store-build",
        note: "New runtime version, store review, honest listing update.",
      };
  }
}

// Rollout gate example:
// stage 1: preview channel, team devices, 1 day
// stage 2: production 10%, crash rate watched 24h
// stage 3: 50%, then 100% only while crash-free rate holds
// rollback trigger: crash-free drop > 0.5pt or core-flow break
// rollback action: republish last known-good update immediately`,
          explanation: {
            ar: "دالة قرار شحن شاملة تفصل هوائيًا عن بناء متجر بلا منطقة رمادية، وبوابة طرح تدريجي بمحفز تراجع رقمي معلن مسبقًا.",
            en: "An exhaustive shipping-decision function separating OTA from store build with no gray zone, and a gradual-rollout gate with a pre-declared numeric rollback trigger.",
          },
          expectedOutput:
            "Every change type maps to exactly one honest route; rollout expands only while crash-free rate holds, rollback triggers are numeric.",
        },
        table: {
          title: {
            ar: "جدول قرار: تحديث هوائي أم بناء متجر؟",
            en: "Decision table: OTA update or store build?",
          },
          headers: {
            ar: ["التغيير", "الطريق", "السبب", "المخاطرة إن أخطأت"],
            en: ["Change", "Route", "Reason", "Risk if wrong"],
          },
          rows: [
            {
              cellsAr: [
                "إصلاح منطق `JavaScript`",
                "هوائي تدريجي",
                "ضمن وظيفة معلنة ومتوافق أصليًا",
                "عطل واسع بلا مراجعة إن بلا تدريج",
              ],
              cellsEn: [
                "JavaScript logic fix",
                "Gradual OTA",
                "Within declared function, native-compatible",
                "Wide failure without review if ungradual",
              ],
            },
            {
              cellsAr: [
                "نص أو صورة أو إعداد بعيد",
                "هوائي تدريجي",
                "أصول وحزمة فقط",
                "محتوى مضلل يخالف سياسة",
              ],
              cellsEn: [
                "Text, image, remote config",
                "Gradual OTA",
                "Assets and bundle only",
                "Misleading content violating policy",
              ],
            },
            {
              cellsAr: [
                "مكتبة بوحدة أصلية",
                "بناء متجر",
                "إصدار تشغيل جديد حتمًا",
                "انهيار بناءات قديمة عند الفتح",
              ],
              cellsEn: [
                "Library with native module",
                "Store build",
                "New runtime version necessarily",
                "Old builds crashing on open",
              ],
            },
            {
              cellsAr: [
                "إذن أو هوية تطبيق",
                "بناء متجر",
                "بيان ومراجعة وتصريح خصوصية",
                "رفض أو حذف لمخالفة تصريح",
              ],
              cellsEn: [
                "Permission or app identity",
                "Store build",
                "Manifest, review, privacy declaration",
                "Rejection or removal for declaration breach",
              ],
            },
            {
              cellsAr: [
                "وظيفة جوهرية جديدة",
                "بناء متجر",
                "تغير طبيعة معلنة يحتاج مراجعة",
                "تجاوز مراجعة يعرض الحساب للحذف",
              ],
              cellsEn: [
                "Substantial new function",
                "Store build",
                "Declared-nature change needs review",
                "Review bypass exposing account to removal",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل تحديث هوائي إصدار كامل",
            en: "Note: every OTA update is a full release",
          },
          body: {
            ar: "ملاحظات واختبار معاينة وطرح تدريجي ومراقبة وتراجع جاهز ليست بيروقراطية حول تحديث «صغير»؛ هي ما يجعل سرعة الهوائي آمنة. مستخدم انهار تطبيقه بتحديث صامت لا يعرف ولا يهتم أنه لم يمر بمتجر.",
            en: "Notes, preview testing, gradual rollout, monitoring, and ready rollback are not bureaucracy around a 'small' update; they are what makes OTA speed safe. A user whose app crashed from a silent update neither knows nor cares it bypassed no store.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحديث هوائي لبناء أصلي غير متوافق",
          en: "An OTA update to an incompatible native build",
        },
        body: {
          ar: "نسيان رفع `runtimeVersion` بعد إضافة مكتبة أصلية يرسل شيفرة تحتاج وحدة غائبة إلى بناءات قديمة فتنهار عند الفتح لشريحة كاملة. استخدم سياسة بصمة تلقائية أو بوابة رفع موثقة، واختبر بناءً قديمًا قبل كل نشر إنتاج.",
          en: "Forgetting to bump runtimeVersion after adding a native library sends code needing an absent module to old builds, crashing on open for a whole segment. Use automatic fingerprint policy or a documented bump gate, and test an old build before every production publish.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أسرار توقيع في مستودع أو حاسوب واحد",
          en: "Signing secrets in a repository or one computer",
        },
        body: {
          ar: "مفتاح توقيع مسرب يعني تطبيقًا مزيفًا بهويتك، ومفتاح مفقود بلا إدارة متجر يعني عجزًا عن تحديث تطبيقك المنشور. إدارة مشفرة عبر `EAS` والمتجر، وصلاحيات مقيدة بمصادقة ثنائية، وتوثيق مالك واسترداد، ولا أسرار في شيفرة أبدًا.",
          en: "A leaked signing key means a fake app with your identity, and a lost key without store management means inability to update your published app. Encrypted management via EAS and the store, restricted permissions with two-factor authentication, documented ownership and recovery, and never secrets in code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نشر إنتاج مباشر بلا معاينة أو تدريج",
          en: "Direct production publishing without preview or gradual rollout",
        },
        body: {
          ar: "تحديث هوائي لكل المستخدمين دفعة واحدة يحول خطأ صغيرًا إلى حادث شامل بلا فرصة تراجع مبكر. معاينة أولًا، ونسبة صغيرة، ومراقبة أعطال، وتوسع مشروط، وتراجع مختبر، هي ثمن سرعة الهوائي الآمنة.",
          en: "An OTA update to all users at once turns a small error into a total incident with no early rollback chance. Preview first, small percentage, crash monitoring, conditional expansion, and tested rollback are the price of safe OTA speed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط بناء ثلاثي البيئات وبوابة تحقق",
          en: "Exercise 1: a three-environment build pipeline with verification gate",
        },
        prompt: {
          ar: "عرّف ملفات بناء تطوير ومعاينة وإنتاج ببيئات وقنوات منفصلة ومتغيرات آمنة، وابنِ معاينة واختبرها على جهاز حقيقي، واكتب بوابة تحقق قبل إنتاج تمنع تسرب بيئة أو رقم بناء مكررًا أو شيفرة غير موسومة.",
          en: "Define development, preview, and production build profiles with separated environments, channels, and secure variables, build preview and test it on a real device, and write a pre-production verification gate preventing environment leakage, duplicate build numbers, or untagged code.",
        },
        requirements: {
          ar: [
            "كل ملف مرتبط ببيئة وقناة صراحة، ولا متغيرات سرية في مستودع إطلاقًا.",
            "بناء معاينة مختبر على جهاز حقيقي ببيئة تجريبية مؤكدة من سجل البناء.",
            "بوابة مكتوبة: بيئة، رقم إصدار وبناء، وسم شيفرة، ملاحظات إصدار، قبل أي بناء إنتاج.",
          ],
          en: [
            "Each profile explicitly bound to environment and channel, with no secret variables in the repository at all.",
            "Preview build tested on a real device with staging environment confirmed from the build log.",
            "A written gate: environment, version and build numbers, code tag, release notes, before any production build.",
          ],
        },
        hint: {
          ar: "اعرض بيئة البناء ورقم إصداره في شاشة معلومات داخلية مخفية، فيستطيع أي مختبر تأكيد ما بين يديه دون تخمين.",
          en: "Show build environment and version in a hidden internal info screen, so any tester can confirm what they hold without guessing.",
        },
        solution: {
          language: "ts",
          code: `// release-gate.ts — checked and signed before production build.
export type ReleaseGate = {
  environmentConfirmedProduction: boolean;
  versionBumped: boolean;
  buildNumberAutoIncrement: boolean;
  codeTagged: boolean;
  previewTestedOnRealDevice: boolean;
  releaseNotesWritten: boolean;
  privacyDeclarationsMatched: boolean;
};

export function gateProblems(gate: ReleaseGate): string[] {
  const labels: Record<keyof ReleaseGate, string> = {
    environmentConfirmedProduction: "بيئة إنتاج غير مؤكدة من سجل البناء",
    versionBumped: "رقم إصدار غير مرفوع",
    buildNumberAutoIncrement: "زيادة رقم بناء غير مفعلة",
    codeTagged: "شيفرة غير موسومة برقم الإصدار",
    previewTestedOnRealDevice: "معاينة غير مختبرة على جهاز حقيقي",
    releaseNotesWritten: "ملاحظات إصدار غير مكتوبة",
    privacyDeclarationsMatched: "تصريحات خصوصية غير مطابقة للبناء",
  };
  return (Object.keys(labels) as (keyof ReleaseGate)[])
    .filter((key) => !gate[key])
    .map((key) => labels[key]);
}

// Rule: production build command runs only when
// gateProblems(gate) is empty and a second person reviewed it.`,
          explanation: {
            ar: "بوابة إصدار مكتوبة قابلة للفحص تمنع أخطاء بيئة ورقم ووسم وخصوصية قبل أن تصل بناء متجر، بمراجعة شخص ثانٍ.",
            en: "A written checkable release gate preventing environment, number, tag, and privacy errors before they reach a store build, with second-person review.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محاكاة حادث تحديث هوائي وتراجع مختبر",
          en: "Exercise 2: simulate an OTA incident and tested rollback",
        },
        prompt: {
          ar: "انشر تحديثًا هوائيًا لقناة معاينة، ثم محاكِ عطلًا فيه وتدرّب على التراجع بإعادة نشر تحديث سابق سليم، وقس زمن التراجع الكلي ووثّق خطواته بحيث ينفذها أي عضو فريق تحت ضغط حادث حقيقي.",
          en: "Publish an OTA update to the preview channel, then simulate a failure in it and practice rollback by republishing a previous sound update, measuring total rollback time and documenting steps so any team member can execute under real incident pressure.",
        },
        requirements: {
          ar: [
            "تحديث معاينة منشور ومؤكد وصوله لبناء معاينة حقيقي قبل محاكاة العطل.",
            "تراجع منفذ فعليًا لا موصوفًا فقط، بزمن كلي مقاس من قرار إلى تأكيد إصلاح.",
            "وثيقة حادث قصيرة: محفز تراجع رقمي، خطوات، صلاحيات لازمة، وطريقة تأكيد.",
          ],
          en: [
            "Preview update published and confirmed reaching a real preview build before simulating failure.",
            "Rollback actually executed, not merely described, with total time measured from decision to confirmed repair.",
            "A short incident document: numeric rollback trigger, steps, required permissions, and confirmation method.",
          ],
        },
        hint: {
          ar: "احتفظ دائمًا بمعرف آخر تحديث سليم معروف لقناة إنتاج في وثيقة الإصدار، فلا تبحث عنه أثناء حادث.",
          en: "Always keep the last known-good update identifier for the production channel in the release document, so you never search for it during an incident.",
        },
        solution: {
          language: "ts",
          code: `// docs/ota-incident-runbook.ts — tested on preview channel.
export const otaRunbook = {
  trigger:
    "Crash-free rate drops > 0.5pt within rollout window, " +
    "or a core flow (login, lesson open, payment) breaks.",
  steps: [
    "1. Announce incident + freeze further OTA publishing.",
    "2. Identify last known-good update id from release doc.",
    "3. Republish known-good update to the affected branch.",
    "4. Confirm on a real device: force restart, verify version.",
    "5. Watch crash-free rate recover for the declared window.",
    "6. Post-incident note: cause, blast radius, prevention.",
  ],
  permissions:
    "Production channel publish: named release owners only, " +
    "two-factor authentication required, log reviewed weekly.",
  confirmation:
    "Real-device check + crash dashboard recovery, never " +
    "publish-command success alone.",
  rehearsal: {
    previewRollbackMinutes: 0, // fill from actual rehearsal
    lastRehearsedOn: "", // date; repeat quarterly
  },
} as const;

// Rule: an untested rollback plan is hope, not a plan.
// Rehearse on preview quarterly and after team changes.`,
          explanation: {
            ar: "دليل حادث بمحفز رقمي وخطوات وصلاحيات وتأكيد جهاز حقيقي، وتدريب معاينة دوري بزمن مقاس لا افتراض جاهزية.",
            en: "An incident runbook with numeric trigger, steps, permissions, and real-device confirmation, plus periodic preview rehearsal with measured time, not assumed readiness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ملفات بناء تطوير ومعاينة وإنتاج ببيئات وقنوات منفصلة، ولا أسرار أو تبديل يدوي في مسار إصدار.",
      "بيانات اعتماد توقيع أصول شركة مدارة مشفرة بصلاحيات مقيدة وخطة استرداد موثقة.",
      "`runtimeVersion` عقد توافق أصلي: تغيير أصلي يعني إصدار تشغيل جديدًا وبناء متجر دائمًا.",
      "تحديث هوائي إصدار كامل: معاينة وتدريج ومراقبة وتراجع مختبر ومحفز رقمي معلن مسبقًا.",
      "صدق سياسات المتجر حدود قوة الهوائي: إصلاح ضمن وظيفة معلنة نعم، وتجاوز مراجعة خفي لا.",
    ],
    takeawaysEn: [
      "Development, preview, and production profiles with separated environments and channels, no secrets or manual switching in the release path.",
      "Signing credentials are company assets, encrypted-managed with restricted permissions and a documented recovery plan.",
      "Runtime version is a native compatibility contract: native change means new runtime version and store build, always.",
      "An OTA update is a full release: preview, gradual rollout, monitoring, tested rollback, and a pre-declared numeric trigger.",
      "Store-policy honesty bounds OTA power: fixes within declared function yes, hidden review bypass no.",
    ],
    glossary: [
      {
        term: "Build Profile",
        definition: {
          ar: "ملف بناء: وصفة مسماة في `eas.json` تربط بيئة وقناة وتوزيعًا وإعدادات بناء.",
          en: "Build profile: a named recipe in eas.json binding environment, channel, distribution, and build settings.",
        },
      },
      {
        term: "Credentials",
        definition: {
          ar: "بيانات اعتماد: شهادات ومفاتيح توقيع تثبت هوية التطبيق للمتجر والجهاز.",
          en: "Credentials: signing certificates and keys proving app identity to store and device.",
        },
      },
      {
        term: "OTA Update",
        definition: {
          ar: "تحديث هوائي: شحن حزمة `JavaScript` وأصول لبناءات مثبتة دون مراجعة متجر.",
          en: "OTA update: shipping a JavaScript bundle and assets to installed builds without store review.",
        },
      },
      {
        term: "Runtime Version",
        definition: {
          ar: "إصدار تشغيل: بصمة توافق أصلي لا يصل تحديث هوائي إلا بناءات تطابقها.",
          en: "Runtime version: a native-compatibility fingerprint; OTA updates reach only matching builds.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "تراجع: إعادة نشر تحديث سابق سليم أو توجيه قناة لفرع آمن عند عطل إصدار.",
          en: "Rollback: republishing a previous sound update or pointing a channel to a safe branch on release failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-eas-build-ota-updates-demo.js
// Plain-JS simulation of the OTA shipping decision:
// compatibility first, then gradual rollout gate.

function decideUpdate(update, build) {
  if (update.runtimeVersion !== build.runtimeVersion) {
    return "skip: incompatible runtime " + update.runtimeVersion +
      " vs build " + build.runtimeVersion + " (needs store build)";
  }
  if (update.needsNativeModule && !build.hasNativeModule) {
    return "skip: native module absent on this build";
  }
  return "deliver to channel " + build.channel;
}

function rolloutStage(percent, crashFreeRate, baseline) {
  const drop = baseline - crashFreeRate;
  if (drop > 0.5) return "ROLLBACK: crash-free dropped " + drop.toFixed(2) + "pt";
  if (percent < 10) return "hold at " + percent + "%, monitor 24h";
  if (percent < 50) return "expand to 50%, keep monitoring";
  if (percent < 100) return "expand to 100%";
  return "fully rolled out, keep watching 7 days";
}

const update = { runtimeVersion: "fp-abc123", needsNativeModule: false };
const currentBuild = { runtimeVersion: "fp-abc123", hasNativeModule: true, channel: "production" };
const oldBuild = { runtimeVersion: "fp-old999", hasNativeModule: false, channel: "production" };

console.log("current build: " + decideUpdate(update, currentBuild));
console.log("old build: " + decideUpdate(update, oldBuild));
console.log("stage 10% healthy: " + rolloutStage(10, 99.7, 99.8));
console.log("stage 50% healthy: " + rolloutStage(50, 99.75, 99.8));
console.log("stage 10% crashing: " + rolloutStage(10, 98.9, 99.8));`,
    quiz: [
      {
        questionAr:
          "أضفت مكتبة بوحدة أصلية ونشرت تحديثًا هوائيًا لقناة إنتاج دون رفع `runtimeVersion`، فانهار التطبيق عند فتح بناءات قديمة. ما الجذر والمنع المستقبلي؟",
        questionEn:
          "You added a library with a native module and published an OTA update to production without bumping runtimeVersion, crashing old builds on open. What is the root and future prevention?",
        optionsAr: [
          "المكتبة معيبة؛ احذفها وينتهي الأمر",
          "المستخدمون يجب أن يحدثوا من المتجر أسرع",
          "شيفرة تحتاج وحدة أصلية وصلت بناءً لا يملكها؛ سياسة بصمة تلقائية أو بوابة رفع موثقة واختبار بناء قديم قبل نشر إنتاج",
          "زد نسبة الطرح حتى يصل الإصلاح أسرع",
        ],
        optionsEn: [
          "The library is defective; delete it and done",
          "Users should update from the store faster",
          "Code needing a native module reached a build lacking it; automatic fingerprint policy or documented bump gate plus old-build testing before production publish",
          "Increase rollout percentage so the fix arrives faster",
        ],
        answer: 3,
        explanationAr:
          "إصدار التشغيل عقد توافق أصلي كسره النشر. البصمة التلقائية تجعل التغير الأصلي يبدأ خط تحديث جديدًا بنيويًا لا بذاكرة مطور.",
        explanationEn:
          "Runtime version is a native compatibility contract the publish broke. Automatic fingerprinting makes native change start a new update line structurally, not by developer memory.",
      },
      {
        questionAr:
          "بناء إنتاج وصل المتجر مشيرًا لبيئة تجريبية بمفاتيح اختبار. ما الانضباط الذي يمنع تكراره؟",
        questionEn:
          "A production build reached the store pointing at staging with test keys. What discipline prevents recurrence?",
        optionsAr: [
          "ملفات بناء ببيئات مربوطة صراحة ومتغيرات آمنة محقونة وقت بناء، وبوابة تحقق من بيئة سجل البناء بمراجعة ثانية قبل تقديم",
          "تذكير المطورين بالانتباه أكثر قبل البناء",
          "تسمية ملفات البناء بأسماء أطول",
          "بناء إنتاج من حاسوب المدير فقط",
        ],
        optionsEn: [
          "Build profiles with explicitly bound environments and secure build-time injected variables, plus a build-log environment verification gate with second review before submission",
          "Reminding developers to pay more attention before building",
          "Naming build profiles with longer names",
          "Building production only from the manager's computer",
        ],
        answer: 0,
        explanationAr:
          "تبديل يدوي للبيئة خطأ ينتظر حدوثه. ربط بنيوي في ملف البناء وبوابة تحقق موثقة ينقلان المنع من ذاكرة بشر إلى نظام.",
        explanationEn:
          "Manual environment switching is an error waiting to happen. Structural binding in the build profile and a documented verification gate move prevention from human memory to system.",
      },
      {
        questionAr:
          "تحديث هوائي إصلاحي نُشر لكل المستخدمين دفعة واحدة فسبب انهيارًا واسعًا بلا خطة تراجع مختبرة. ما المنهج الصحيح مستقبلًا؟",
        questionEn:
          "A repair OTA update published to all users at once caused wide crashing with no tested rollback plan. What is the correct future method?",
        optionsAr: [
          "التوقف عن التحديثات الهوائية نهائيًا",
          "معاينة أولًا، وطرح تدريجي بنسب ومراقبة أعطال، ومحفز تراجع رقمي معلن، وتراجع مختبر على معاينة قبل أي حادث",
          "نشر إصلاحات أسرع حتى تسبق الشكاوى",
          "إخفاء رقم الإصدار عن المستخدمين",
        ],
        optionsEn: [
          "Stop OTA updates entirely",
          "Preview first, gradual percentage rollout with crash monitoring, a declared numeric rollback trigger, and rollback rehearsed on preview before any incident",
          "Publish fixes faster to outrun complaints",
          "Hide the version number from users",
        ],
        answer: 1,
        explanationAr:
          "سرعة الهوائي آمنة فقط بانضباط إصدار كامل. تدريج ومراقبة وتراجع مختبر يحول حادثًا شاملًا إلى اكتشاف مبكر محدود.",
        explanationEn:
          "OTA speed is safe only with full release discipline. Gradual rollout, monitoring, and rehearsed rollback turn a total incident into early limited detection.",
      },
      {
        questionAr:
          "فريق يقترح شحن وظيفة جوهرية جديدة تغير طبيعة التطبيق عبر تحديث هوائي لتجاوز مراجعة متجر بطيئة. ما الحكم؟",
        questionEn:
          "A team proposes shipping a substantial new function changing the app's nature via OTA update to bypass slow store review. What is the judgment?",
        optionsAr: [
          "ذكاء مشروع ما دامت الشيفرة `JavaScript` فقط",
          "مقبول إن لم يلاحظ المراجع",
          "ممنوع وخطير: سياسات المتجرين تمنع تجاوز المراجعة بتغيير طبيعة خفي، ويعرض التطبيق والحساب للحذف؛ بناء متجر ومراجعة صادقة هو الطريق",
          "مقبول بنسبة طرح صغيرة أولًا",
        ],
        optionsEn: [
          "Legitimate cleverness as long as code is JavaScript only",
          "Acceptable if the reviewer does not notice",
          "Forbidden and dangerous: both stores' policies forbid bypassing review with hidden nature change, exposing app and account to removal; store build and honest review is the path",
          "Acceptable with a small rollout percentage first",
        ],
        answer: 2,
        explanationAr:
          "الهوائي لإصلاح وتحسين ضمن وظيفة معلنة، لا بوابة خلفية لوظيفة جوهرية. ثمن التجاوز المحتمل حذف كامل يفوق أي سرعة مكسب.",
        explanationEn:
          "OTA serves fixes and improvements within declared function, not a back door for substantial function. The potential removal price exceeds any speed gain.",
      },
    ],
  },
];
