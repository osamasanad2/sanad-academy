import type { CourseLesson } from "@/data/course-types";

export const reactNativeUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "react-native-mental-model-new-architecture",
    titleAr:
      "النموذج الذهني لـ`React Native`: لا `DOM` هنا، بل عروض أصلية و`New Architecture` بـ`Fabric` و`JSI` و`Hermes`",
    titleEn:
      "The React Native mental model: no DOM here, but native views and the New Architecture with Fabric, JSI and Hermes",
    summaryAr:
      "مدخل دورة `React Native` في المسار الموجّه، وموضعها صريح منذ الدرس الأول: تأتي بعد دورتي `React` و`TypeScript`، وتفترض أساسيات `JavaScript` من متغيرات ودوال ومصفوفات ووعود، لأننا لن نعيد تعليم `React` بل سننقلها إلى بيئة مختلفة جذريًا. هنا لا يوجد `DOM` ولا عناصر `HTML` ولا `CSS` كاملة، بل مكوّنات `React` تصف عروضًا أصلية حقيقية (`UIView` في `iOS` و`View` في `Android`) يرسمها نظام التشغيل نفسه. نفهم خيوط التنفيذ (`JS Thread` و`UI Thread`)، ومحرك `Hermes`، والبنية الجديدة (`New Architecture`) الافتراضية منذ الإصدار `0.76`: ‏`Fabric` للرسم المتزامن، و`TurboModules` للوحدات الأصلية الكسولة، و`JSI` للنداءات المباشرة دون جسر `JSON` قديم. ونقارن بصدق مع دورة `Flutter` التي ترسم بمحركها الخاص، لنعرف ما ينتقل من خبرة الويب وما يجب نسيانه، ونبني خريطة ذهنية تفسّر أغلب أخطاء الأداء والسلوك قبل وقوعها.",
    summaryEn:
      "The entry to the React Native course in the guided path, with its placement explicit from lesson one: it comes after the React and TypeScript courses and assumes JavaScript fundamentals—variables, functions, arrays and promises—because we will not reteach React but transplant it into a radically different environment. There is no DOM, no HTML elements and no full CSS here; React components describe real native views (UIView on iOS, View on Android) that the operating system itself draws. We understand the execution threads (JS thread and UI thread), the Hermes engine, and the New Architecture that is default since version 0.76: Fabric for concurrent rendering, TurboModules for lazy native modules, and JSI for direct calls without the old JSON bridge. We compare honestly with the Flutter course, which paints with its own engine, to know what transfers from web experience and what must be unlearned, building a mental map that explains most performance and behavior bugs before they happen.",
    duration: "135 دقيقة",
    source: "https://reactnative.dev/docs/the-new-architecture/landing-page",
    prerequisitesAr: [
      "موضع الدورة في المسار الموجّه: بعد دورتي `React` و`TypeScript`؛ نفترض المكوّنات والخطافات (`Hooks`) والحالة والخصائص المكتوبة الأنواع معرفةً جاهزة لا نعيد شرحها.",
      "أساسيات `JavaScript` مفترضة: الدوال السهمية، وتفكيك المصفوفات والكائنات، و`map`/`filter`، والوعود (`Promises`) مع `async`/`await`.",
      "لا خبرة جوال سابقة مطلوبة؛ لكن من درس دورة `Flutter` سيجد مقارنة صريحة في هذا الدرس بين الرسم بمحرك خاص والعروض الأصلية، دون تكرار محتواها.",
    ],
    prerequisitesEn: [
      "Course placement in the guided path: after the React and TypeScript courses; components, hooks, state and typed props are assumed ready knowledge we do not reteach.",
      "JavaScript fundamentals assumed: arrow functions, destructuring arrays and objects, map/filter, and promises with async/await.",
      "No prior mobile experience required; but learners from the Flutter course will find an explicit comparison here between painting with a custom engine and native views, without duplicating its content.",
    ],
    objectivesAr: [
      "شرح لماذا لا يوجد `DOM` في `React Native`، وكيف تتحول شجرة مكوّنات `React` إلى عروض أصلية يرسمها نظام التشغيل.",
      "التمييز بين خيط `JavaScript` وخيط الواجهة (`UI Thread`)، وتشخيص التجميد الناتج عن حجب أيٍّ منهما.",
      "وصف أدوار `Fabric` و`TurboModules` و`JSI` و`Hermes` في `New Architecture` وما حلّته مقارنة بالجسر القديم (`Bridge`).",
      "الحكم على ما ينتقل من خبرة `React` على الويب (الخطافات والحالة والتركيب) وما لا ينتقل (`HTML` و`CSS` الكاملة وأحداث المتصفح).",
      "مقارنة `React Native` مع `Flutter` بصدق: عروض أصلية مقابل محرك رسم خاص، وأثر ذلك في المظهر والأداء والصيانة.",
    ],
    objectivesEn: [
      "Explain why there is no DOM in React Native, and how a React component tree becomes native views the operating system draws.",
      "Distinguish the JavaScript thread from the UI thread, and diagnose freezes caused by blocking either one.",
      "Describe the roles of Fabric, TurboModules, JSI and Hermes in the New Architecture and what they fixed versus the old Bridge.",
      "Judge what transfers from web React experience (hooks, state, composition) and what does not (HTML, full CSS, browser events).",
      "Compare React Native with Flutter honestly: native views versus a custom painting engine, and the effect on look, performance and maintenance.",
    ],
    explanationAr: [
      "أول ما يجب أن ينهار في ذهن مطوّر الويب هو افتراض المتصفح. في `React` على الويب، مكوّناتك تصف عناصر `DOM` يرسمها محرك المتصفح ويطبّق عليها `CSS` كاملة بأحداث فأرة ولوحة مفاتيح وروابط. في `React Native` لا يوجد أيٌّ من ذلك: مكوّن `<View>` ليس `<div>` متنكرًا، بل طلب إنشاء عرض أصلي حقيقي — `UIView` في `iOS` و`android.view.View` في `Android` — ومكوّن `<Text>` يصبح عنصر نص أصليًا بقياس خطوط النظام واتجاهاته. النتيجة مزدوجة: تطبيقك يرث مظهر المنصة وسلوكها وإمكانية وصولها مجانًا تقريبًا، لكنه يرث أيضًا فروق المنصتين وحدودهما؛ زرٌّ يبدو طبيعيًا في `iOS` قد يختلف ظلّه وتموّجه (`Ripple`) في `Android`، ولا توجد خاصية `CSS` سحرية توحّدهما. **أنت تكتب `React`، لكنك تستهدف نظامي تشغيل لا متصفحًا**، وكل قرار لاحق في هذه الدورة يتفرع من هذه الجملة.",
      "ثاني ركيزة هي الخيوط. شيفرة `JavaScript` تعمل على خيطها الخاص (`JS Thread`) داخل محرك `Hermes` المُحسَّن للجوال: يبدأ بسرعة لأنه ينفّذ شيفرة بايت (`Bytecode`) مُجمّعة مسبقًا بدل تحليل المصدر عند كل إقلاع، ويستهلك ذاكرة أقل. أما اللمس والرسم والتمرير فيعيشان على خيط الواجهة الرئيسي (`UI Thread`) الذي يملكه نظام التشغيل. حين تضغط زرًا، يصل الحدث إلى خيط `JavaScript`، فيعيد `React` حساب الشجرة، ثم تُرسل التغييرات إلى الجانب الأصلي لتُطبّق على العروض. إن حجبت خيط `JavaScript` بحساب ثقيل متزامن تجمّدت الاستجابة للمس وإن ظل التمرير الأصلي سلسًا، وإن أغرقت خيط الواجهة بتحديثات مفرطة تقطّع الرسم نفسه. تشخيص «التطبيق بطيء» يبدأ دائمًا بسؤال: **أي خيط محجوب، وبماذا؟** لا بتخمينات عن مكتبات أسرع.",
      "البنية القديمة كانت تصل العالمين بجسر (`Bridge`): رسائل `JSON` غير متزامنة تُجمّع وتُسلسل بين `JavaScript` والأصلي، فكل نداء يعبر حدودًا مكلفة ولا يمكن أن يكون متزامنًا، وقياس عنصر أو قراءة موضعه فورًا كان مستحيلًا عمليًا. **البنية الجديدة** (`New Architecture`)، الافتراضية منذ `React Native 0.76`، أعادت بناء هذا الوصل: ‏`JSI` (`JavaScript Interface`) طبقة `C++` خفيفة تتيح لـ`JavaScript` الاحتفاظ بمراجع مباشرة لكائنات أصلية ونداءها متزامنًا دون تسلسل؛ و`Fabric` نظام الرسم الجديد الذي يبني شجرة ظل (`Shadow Tree`) بـ`C++` ويشاركها بين الخيوط، فيدعم أولويات الرسم والقياس المتزامن وتكاملًا أعمق مع `React 18` وميزاته المتزامنة؛ و`TurboModules` وحدات أصلية تُحمّل كسولًا عند أول استخدام وتُعرّف بمواصفات مكتوبة الأنواع تولّد واجهاتها. عمليًا لن تكتب `C++` في هذه الوحدة، لكنك ستشعر بالأثر: إقلاع أسرع، وتمرير أثقل بلا تقطيع، ومكتبات حديثة تشترط البنية الجديدة أصلًا.",
      "ما الذي ينتقل إذن من خبرتك؟ كل ما هو `React` خالص ينتقل كاملًا: المكوّنات الدالية، والخطافات (`useState` و`useEffect` و`useMemo`)، ورفع الحالة، والتركيب (`Composition`)، و`TypeScript` بصرامته، وأدوات مثل `npm` و`ESLint` واختبارات الوحدة لمنطقك. وما لا ينتقل: عناصر `HTML` ودلالاتها، و`CSS` بشلالها ومحدداتها ووراثتها، و`window` و`document` و`localStorage`، ونموذج التنقل بالروابط كما تعرفه. والمقارنة الصادقة مع `Flutter` — دورة الجوال الأخرى في المسار — أن `Flutter` يرسم كل بكسل بمحركه الخاص (`Impeller`) ولغة `Dart`، فيمنحك تطابقًا بصريًا شبه كامل بين المنصتين وتحكمًا مطلقًا بالرسم، بثمن مظهر أقل «أصالة» أحيانًا وحجم تطبيق أكبر. أما `React Native` فيستعير عروض المنصة نفسها، فيبدو أصليًا ويستفيد من تحسينات النظام، بثمن فروق منصات يجب اختبارها ومكتبات جسرية لميزات الجهاز. لا فائز مطلقًا؛ هناك ملاءمة لفريق يعرف `React` أصلًا — وهذا غالبًا أنت.",
    ],
    explanationEn: [
      "The first thing that must collapse in a web developer's mind is the browser assumption. In web React, your components describe DOM elements that the browser engine paints, applying full CSS with mouse, keyboard and link events. In React Native none of that exists: a <View> component is not a disguised <div> but a request to create a real native view—UIView on iOS and android.view.View on Android—and <Text> becomes a native text element with the system's font metrics and directions. The result is double-edged: your app inherits the platform's look, behavior and accessibility almost for free, but also inherits both platforms' differences and limits; a button natural on iOS may differ in shadow and ripple on Android, and no magic CSS property unifies them. **You write React, but you target two operating systems, not a browser**, and every later decision in this course branches from that sentence.",
      "The second pillar is threads. Your JavaScript runs on its own JS thread inside Hermes, an engine optimized for mobile: it starts fast because it executes precompiled bytecode instead of parsing source at every launch, and it uses less memory. Touch, painting and scrolling live on the main UI thread owned by the operating system. When you tap a button, the event reaches the JS thread, React recomputes the tree, and changes are sent to the native side to apply to views. Block the JS thread with heavy synchronous computation and touch response freezes even while native scrolling stays smooth; flood the UI thread with excessive updates and painting itself stutters. Diagnosing 'the app is slow' always starts with the question: **which thread is blocked, and by what?**—not with guesses about faster libraries.",
      "The old architecture connected the two worlds with a Bridge: asynchronous JSON messages batched and serialized between JavaScript and native, so every call crossed an expensive boundary, could never be synchronous, and measuring an element or reading its position immediately was practically impossible. The **New Architecture**, default since React Native 0.76, rebuilt this connection: JSI (JavaScript Interface) is a lightweight C++ layer letting JavaScript hold direct references to native objects and call them synchronously without serialization; Fabric is the new rendering system building a C++ shadow tree shared across threads, supporting render priorities, synchronous measurement and deeper integration with React 18 concurrent features; and TurboModules are native modules loaded lazily on first use, defined by typed specifications that generate their interfaces. Practically you will not write C++ in this unit, but you will feel the effect: faster startup, heavier scrolling without stutter, and modern libraries that simply require the New Architecture.",
      "So what transfers from your experience? Everything that is pure React transfers whole: function components, hooks (useState, useEffect, useMemo), lifting state, composition, strict TypeScript, and tools like npm, ESLint and unit tests for your logic. What does not transfer: HTML elements and their semantics, CSS with its cascade, selectors and inheritance, window, document and localStorage, and the link-based navigation model as you know it. The honest comparison with Flutter—the other mobile course in the path—is that Flutter paints every pixel with its own engine (Impeller) and the Dart language, giving near-complete visual parity between platforms and absolute painting control, at the price of a sometimes less 'native' feel and a larger app. React Native borrows the platform's own views, so it looks native and benefits from system improvements, at the price of platform differences you must test and bridged libraries for device features. There is no absolute winner; there is fit for a team that already knows React—and that is probably you.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما React Native؟",
            "en": "From zero, no background 1: what is React Native?"
          },
          "paragraphs": {
            "ar": [
              "بناء تطبيقات هاتف حقيقية بـJavaScript وReact من كود واحد لأندرويد وآيفون.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات React Native خطوة بخطوة",
            "en": "From zero 2: set up React Native tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Node.js ثم أنشئ مشروعًا بـ npx create-expo-app my-app ثم npx expo start، وثبّت تطبيق Expo Go على هاتفك لمسح الرمز. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في React Native",
            "en": "From zero 3: your first practical success in React Native"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص الشاشة في App.tsx إلى Hello, World! واحفظ وشاهده على هاتفك فورًا.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: JavaScript ثم React ثم مكوّنات React Native والتخطيط ثم التنقل والبيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "من شجرة `React` إلى عروض أصلية: ماذا يحدث عند كل إعادة رسم؟",
          en: "From React tree to native views: what happens on every re-render?",
        },
        paragraphs: {
          ar: [
            "حين تتغير حالة مكوّن، يعيد `React` تشغيل دالتك فينتج وصفًا جديدًا للشجرة، ثم يقارنه بالوصف السابق (`Reconciliation`) ليحسب الحد الأدنى من التغييرات: إنشاء عرض، أو حذف آخر، أو تحديث خاصية. هذه التغييرات تعبر إلى الجانب الأصلي حيث تُطبّق على عروض حقيقية، ويحسب محرك التخطيط (`Yoga`، وهو تنفيذ `Flexbox` بـ`C++`) المواضع والأحجام قبل أن يرسم نظام التشغيل. لاحظ غياب أي خطوة «متصفح»: لا تحليل `HTML`، ولا شلال أنماط، ولا إعادة تدفق صفحة. ولاحظ أيضًا أن مكوّناتك الوسيطة — بطاقة درس، شريط تقدم — لا وجود لها أصليًا؛ هي تجريدات `React` فقط، وما يصل إلى الشاشة هو فقط العروض المضيفة (`Host Components`) مثل `View` و`Text` و`Image`. فهم هذا يفسّر لماذا لا تستطيع تمرير خاصية `style` إلى مكوّنك الخاص وتتوقع أثرًا ما لم تمرّرها بنفسك إلى عرض مضيف داخله.",
            "المثال التالي مكوّن عدّاد دروس مكتمل يبدو مألوفًا لأي مطوّر `React`، لكن اقرأه بعين المنصة: ‏`Pressable` منطقة لمس أصلية بحالات ضغط، و`Text` وحده من يحمل النص (وضع سلسلة مباشرة داخل `View` خطأ يصرخ به `React Native`)، ولا يوجد حدث `onClick` بل `onPress`. الأنواع صريحة لأن `TypeScript` الصارم هو افتراض الدورة كلها، وخاصية إمكانية الوصول (`accessibilityLabel`) ليست زينة بل ما سيقرأه قارئ الشاشة الأصلي (`VoiceOver`/`TalkBack`) لأن العرض الأصلي يعرّف نفسه للنظام. هذه هي النقلة: نفس نموذج `React` الذهني، لكن كل ورقة في الشجرة كائن نظام تشغيل له سلوكه وحدوده.",
          ],
          en: [
            "When a component's state changes, React reruns your function producing a new tree description, then diffs it against the previous one (reconciliation) to compute the minimum changes: create a view, delete another, update a prop. These changes cross to the native side where they apply to real views, and the layout engine (Yoga, a C++ Flexbox implementation) computes positions and sizes before the operating system paints. Note the absence of any 'browser' step: no HTML parsing, no style cascade, no page reflow. Note too that your intermediate components—lesson card, progress bar—do not exist natively; they are React abstractions only, and what reaches the screen is only host components such as View, Text and Image. Understanding this explains why passing a style prop to your own component does nothing unless you forward it yourself to a host view inside.",
            "The following complete lesson-counter component looks familiar to any React developer, but read it with platform eyes: Pressable is a native touch area with pressed states, Text alone carries strings (placing a raw string inside View is an error React Native shouts about), and there is no onClick event, only onPress. Types are explicit because strict TypeScript is the whole course's assumption, and accessibilityLabel is not decoration but what the native screen reader (VoiceOver/TalkBack) will speak, because the native view introduces itself to the system. That is the transplant: the same React mental model, but every leaf in the tree is an operating-system object with its own behavior and limits.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type LessonCounterProps = {
  title: string;
  totalLessons: number;
};

export function LessonCounter({ title, totalLessons }: LessonCounterProps) {
  const [done, setDone] = useState(0);
  const remaining = totalLessons - done;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>
        {done} of {totalLessons} lessons done
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Mark one more lesson as done"
        disabled={remaining === 0}
        onPress={() => setDone((value) => Math.min(value + 1, totalLessons))}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          remaining === 0 && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>
          {remaining === 0 ? "Course complete" : "Mark lesson done"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 8, borderRadius: 12, backgroundColor: "#f4f6fb" },
  title: { fontSize: 18, fontWeight: "700", color: "#14213d" },
  meta: { fontSize: 14, color: "#4a5568" },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#2563eb",
  },
  buttonPressed: { opacity: 0.85 },
  buttonDisabled: { backgroundColor: "#94a3b8" },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});`,
          explanation: {
            ar: "نموذج `React` مألوف — حالة وخصائص مكتوبة وتركيب — لكن الأوراق عروض أصلية: `View` حاوية، و`Text` وحده للنص، و`Pressable` للمس مع دور ووصف لقارئ الشاشة.",
            en: "A familiar React model—state, typed props, composition—but the leaves are native views: View as container, Text alone for strings, Pressable for touch with a screen-reader role and label.",
          },
          expectedOutput:
            "A native card on iOS and Android showing the title, a done count, and a 48dp button; tapping increments the count until it disables at completion.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: النص العاري داخل `View` ينهار",
            en: "Warning: raw text inside View crashes",
          },
          body: {
            ar: "على الويب تضع النص داخل أي عنصر؛ هنا كل سلسلة يجب أن تعيش داخل `<Text>`. خطأ «Text strings must be rendered within a <Text> component» هو أول ما يصدم القادمين من الويب، وسببه أن `View` عرض أصلي لا يعرف رسم الحروف أصلًا.",
            en: "On the web you put text inside any element; here every string must live inside <Text>. The error 'Text strings must be rendered within a <Text> component' is the first shock for web arrivals, because View is a native view that cannot draw glyphs at all.",
          },
        },
      },
      {
        title: {
          ar: "الخيوط و`Hermes`: تشخيص التجميد بسؤال «أي خيط؟»",
          en: "Threads and Hermes: diagnosing freezes by asking 'which thread?'",
        },
        paragraphs: {
          ar: [
            "تخيّل قائمة طويلة تتمرير بسلاسة لكن زر الإعجاب لا يستجيب إلا بعد ثانية: التمرير يعيش على خيط الواجهة الأصلي فيستمر، بينما خيط `JavaScript` محجوب بحساب متزامن — تحليل `JSON` ضخم، أو فرز آلاف العناصر داخل معالج حدث، أو حلقة لا تنتهي — فلا يعالج لمستك ولا يعيد الرسم. والعكس: واجهة تتقطع أثناء التمرير رغم خفة منطقك قد تعني صورًا ضخمة تُفكّ على خيط الواجهة أو تحديثات حالة متلاحقة تعيد رسم شاشة كاملة كل إطار. الأدوات العملية: قسّم الحساب الثقيل أو انقله لخلفية، وقلّل ما يعاد رسمه بالتذكير (`Memoization`) حيث يثبت القياس الحاجة، واستخدم رسومًا متحركة يقودها الجانب الأصلي (`useNativeDriver` تاريخيًا، ومكتبات حديثة تعمل على خيط الواجهة) حتى لا تعتمد السلاسة على فراغ خيط `JavaScript`.",
            "أما `Hermes` فهو المحرك الافتراضي الذي ينفّذ شيفرتك: يُجمّع `JavaScript` إلى شيفرة بايت وقت البناء، فيقصر زمن الإقلاع البارد ويقلّ استهلاك الذاكرة مقارنة بمحركات متصفح عامة، ويدعم أدوات تنقيح حديثة عبر بروتوكول `Chrome DevTools`. حدوده التي يجب معرفتها: لا تجميع فوري (`JIT`) بالمعنى المتصفحي في أغلب التوزيعات، فالأداء الخام للحلقات الحسابية الطويلة أقل من `V8` على سطح المكتب؛ وميزات لغة حديثة جدًا قد تتأخر عنه قليلًا. الترجمة العملية: لا تضع حسابًا ثقيلًا متزامنًا على خيط `JavaScript` وتتوقع معجزة محرك؛ صمّم بحيث يبقى الخيط خفيفًا وسريع الاستجابة، واترك العمل الثقيل للجانب الأصلي أو لخيوط عاملة عند الحاجة الحقيقية.",
          ],
          en: [
            "Imagine a long list scrolling smoothly while the like button responds only after a second: scrolling lives on the native UI thread so it continues, while the JS thread is blocked by synchronous computation—parsing huge JSON, sorting thousands of items inside an event handler, or an endless loop—so it neither processes your tap nor re-renders. Conversely, a UI stuttering during scroll despite light logic may mean huge images decoding on the UI thread or rapid state updates re-rendering a whole screen every frame. Practical tools: chunk heavy computation or move it to the background, reduce re-renders with memoization where measurement proves the need, and use animations driven by the native side (historically useNativeDriver, and modern libraries running on the UI thread) so smoothness does not depend on a free JS thread.",
            "Hermes is the default engine executing your code: it compiles JavaScript to bytecode at build time, shortening cold-start time and reducing memory versus general browser engines, and supports modern debugging via the Chrome DevTools protocol. Its limits to know: no browser-style JIT in most distributions, so raw performance of long computational loops is below desktop V8; and very new language features may lag slightly. The practical translation: do not park heavy synchronous computation on the JS thread expecting an engine miracle; design so the thread stays light and responsive, and leave heavy work to the native side or worker threads when truly needed.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";

type Lesson = { id: string; title: string; minutes: number };

// عمل ثقيل يُقسّم بعيدًا عن معالج النقر فيبقى خيط JS
// حرًا للرد على اللمسات بين القطع.
async function totalMinutesChunked(lessons: Lesson[]): Promise<number> {
  let total = 0;
  for (let i = 0; i < lessons.length; i += 500) {
    const slice = lessons.slice(i, i + 500);
    total += slice.reduce((sum, lesson) => sum + lesson.minutes, 0);
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  return total;
}

export function CourseStats({ lessons }: { lessons: Lesson[] }) {
  const [label, setLabel] = useState("Compute total time");
  const count = useMemo(() => lessons.length, [lessons]);

  async function onPress() {
    setLabel("Computing...");
    const total = await totalMinutesChunked(lessons);
    setLabel(count + " lessons, " + total + " minutes total");
  }

  return (
    <View>
      <Pressable accessibilityRole="button" onPress={onPress}>
        <Text>{label}</Text>
      </Pressable>
    </View>
  );
}`,
          explanation: {
            ar: "الحساب مقسّم إلى دفعات بينها تنازل عن الخيط (`setTimeout 0`)، فتظل اللمسات تُعالج أثناء الحساب بدل تجميد الواجهة حتى انتهائه.",
            en: "Computation is chunked with yields between batches (setTimeout 0), so taps keep being processed during the work instead of the UI freezing until it finishes.",
          },
          expectedOutput:
            "Tapping shows Computing... while the screen stays responsive, then the final totals label.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قِس قبل أن تُحسّن",
            en: "Tip: measure before optimizing",
          },
          body: {
            ar: "فعّل مراقب الأداء (`Perf Monitor`) من قائمة المطوّر وراقب معدّل إطارات خيطي `JS` والواجهة منفصلين أثناء إعادة إنتاج البطء. الرقم الذي ينهار يخبرك أين تبحث؛ التحسين الأعمى بمكتبات جديدة يضيف وزنًا ولا يعالج الحجب الحقيقي.",
            en: "Enable the Perf Monitor from the developer menu and watch JS and UI frame rates separately while reproducing slowness. The number that collapses tells you where to look; blind optimization with new libraries adds weight without fixing the real blockage.",
          },
        },
      },
      {
        title: {
          ar: "`New Architecture` والمقارنة الصادقة مع `Flutter`",
          en: "The New Architecture and the honest Flutter comparison",
        },
        paragraphs: {
          ar: [
            "ما الذي يعنيه لك `Fabric` و`TurboModules` و`JSI` كمطوّر تطبيق لا يكتب `C++`؟ ثلاثة أشياء ملموسة. أولًا، مكتبات المجتمع الحديثة — التنقل، والرسوم المتحركة، والقوائم فائقة الأداء — تُبنى الآن على البنية الجديدة وتفترضها، فالبقاء على القديمة يعني التخلف عن الصيانة. ثانيًا، القياس المتزامن والتكامل مع أولويات `React` المتزامنة يجعلان تفاعلات مثل التمرير مع تحديثات حالة أقل تقطيعًا. ثالثًا، الوحدات الأصلية الكسولة تعني أن ميزة جهاز لا تستخدمها لا تكلّف إقلاعك شيئًا تقريبًا. وحين تختار مكتبة خارجية اسأل صراحة: هل تدعم البنية الجديدة؟ وهل صيانتها حية؟ فالمكتبة المهجورة على الجسر القديم دَين ستسدده عند أول ترقية إصدار.",
            "والجدول التالي يقارن بصدق مع `Flutter` كما درسته أو ستدرسه في دورته، لا ليُعلن فائزًا بل ليضع اختيارك على أساس. لاحظ أن المقارنة ليست «أسرع مقابل أبطأ» بسذاجة؛ كلاهما يصل إلى أداء ممتاز حين يُبنى بانضباط، والفروق الحقيقية في نموذج الرسم واللغة والمظهر الأصلي وحجم التطبيق ومهارات فريقك. إن كان فريقك `React` و`TypeScript` أصلًا وتريد مظهرًا أصليًا ومشاركة منطق مع الويب، فـ`React Native` اختيار طبيعي. إن أردت تطابقًا بصريًا مطلقًا وتحكمًا كاملًا بالرسم ولا تمانع لغة جديدة، فـ`Flutter` منافس جدي. الدورة التي بين يديك تفترض أنك اخترت الأول وتريد إتقانه لا الدفاع عنه.",
          ],
          en: [
            "What do Fabric, TurboModules and JSI mean for you as an app developer who writes no C++? Three tangible things. First, modern community libraries—navigation, animation, high-performance lists—are now built on the New Architecture and assume it, so staying on the old one means falling behind on maintenance. Second, synchronous measurement and integration with React concurrent priorities make interactions like scrolling with state updates less stuttery. Third, lazy native modules mean a device feature you never use costs your startup almost nothing. When choosing an external library ask explicitly: does it support the New Architecture, and is its maintenance alive? An abandoned library on the old bridge is debt you will repay at the first version upgrade.",
            "The following table compares honestly with Flutter as you studied or will study it in its course—not to declare a winner but to ground your choice. Note the comparison is not naively 'faster versus slower'; both reach excellent performance when built with discipline, and the real differences are rendering model, language, native feel, app size and your team's skills. If your team is already React and TypeScript and you want a native look plus logic sharing with the web, React Native is the natural choice. If you want absolute visual parity and full painting control and do not mind a new language, Flutter is a serious rival. This course assumes you chose the former and want to master it, not defend it.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// فحص وقت التشغيل أي معمارية يعمل بها بناء،
// مفيد حين مكتبة تتصرف مختلفًا عبر البناءات.
import { Platform } from "react-native";

// Fabric يعرض علامة عامة على المعمارية الجديدة.
declare const global: { nativeFabricUIManager?: unknown };

export function architectureLabel(): string {
  const fabric = global.nativeFabricUIManager != null;
  return (
    Platform.OS +
    " / " +
    (fabric ? "New Architecture (Fabric)" : "Legacy architecture")
  );
}

// مثال استخدام في شاشة تشخيص:
// architectureLabel() -> "ios / New Architecture (Fabric)"`,
          explanation: {
            ar: "فحص بسيط لوجود مدير `Fabric` يخبرك أي بنية يعمل عليها البناء الحالي، مفيد عند تشخيص اختلاف سلوك مكتبة بين بناءين.",
            en: "A simple check for the Fabric manager tells you which architecture the current build runs, useful when diagnosing a library behaving differently across builds.",
          },
          expectedOutput:
            "On a current Expo or React Native 0.76+ build: ios / New Architecture (Fabric) or the Android equivalent.",
        },
        table: {
          title: {
            ar: "جدول مقارنة: `React Native` مقابل `Flutter` بصدق",
            en: "Comparison table: React Native vs Flutter, honestly",
          },
          headers: {
            ar: ["البعد", "`React Native`", "`Flutter`", "أثر القرار"],
            en: ["Dimension", "React Native", "Flutter", "Decision impact"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج الرسم",
                "عروض أصلية يرسمها نظام التشغيل",
                "محرك خاص (`Impeller`) يرسم كل بكسل",
                "مظهر أصلي مقابل تطابق بصري",
              ],
              cellsEn: [
                "Rendering model",
                "Native views drawn by the OS",
                "Own engine (Impeller) paints every pixel",
                "Native feel vs visual parity",
              ],
            },
            {
              cellsAr: [
                "اللغة والمهارات",
                "`TypeScript` وخبرة `React` تنتقل",
                "`Dart` جديدة على أغلب الفرق",
                "سرعة بدء فريق الويب",
              ],
              cellsEn: [
                "Language and skills",
                "TypeScript and React experience transfer",
                "Dart is new to most teams",
                "Web team ramp-up speed",
              ],
            },
            {
              cellsAr: [
                "فروق المنصات",
                "حقيقية ويجب اختبارها في كل شاشة",
                "شبه معدومة بصريًا افتراضيًا",
                "كلفة اختبار مقابل كلفة محاكاة",
              ],
              cellsEn: [
                "Platform differences",
                "Real; must be tested on every screen",
                "Nearly none visually by default",
                "Testing cost vs emulation cost",
              ],
            },
            {
              cellsAr: [
                "ميزات الجهاز",
                "وحدات أصلية ومكتبات جسرية",
                "قنوات منصة (`Platform Channels`) وإضافات",
                "كلاهما يحتاج جسرًا عند الحواف",
              ],
              cellsEn: [
                "Device features",
                "Native modules and bridged libraries",
                "Platform channels and plugins",
                "Both need a bridge at the edges",
              ],
            },
            {
              cellsAr: [
                "حجم التطبيق وإقلاعه",
                "أصغر عادة مع `Hermes`",
                "أكبر بسبب المحرك المضمّن",
                "مهم في أسواق الشبكات الضعيفة",
              ],
              cellsEn: [
                "App size and startup",
                "Usually smaller with Hermes",
                "Larger due to the embedded engine",
                "Matters in weak-network markets",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البنية الجديدة هي الافتراضي لا خيارًا تجريبيًا",
            en: "Note: the New Architecture is the default, not an experiment",
          },
          body: {
            ar: "منذ `React Native 0.76` تُنشأ المشاريع الجديدة بالبنية الجديدة مفعّلة، والمكتبات الحديثة تفترضها. تعلّمها بوصفها الواقع الحالي، ولا تبنِ قرارات على مقالات قديمة تصف الجسر وكأنه الحاضر.",
            en: "Since React Native 0.76 new projects are created with the New Architecture enabled, and modern libraries assume it. Learn it as current reality, and do not base decisions on old articles describing the Bridge as the present.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراض أن `View` هي `div` وأن الأنماط `CSS` كاملة",
          en: "Assuming View is a div and styles are full CSS",
        },
        body: {
          ar: "لا محددات، لا شلال، لا وراثة أنماط إلا داخل `Text`، وخصائص كثيرة من `CSS` غير موجودة أو مختلفة المعنى. من يكتب أنماط ويب وينتظر سلوك متصفح سيضيع ساعات؛ الدرس الرابع يبني نموذج `Flexbox` الصحيح من الصفر.",
          en: "No selectors, no cascade, no style inheritance except inside Text, and many CSS properties absent or differently meant. Writing web styles expecting browser behavior wastes hours; lesson four builds the correct Flexbox model from zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حجب خيط `JavaScript` بحساب متزامن ثقيل",
          en: "Blocking the JS thread with heavy synchronous work",
        },
        body: {
          ar: "فرز أو تحليل أو تشفير متزامن داخل معالج لمس يجمّد الاستجابة وإن بدا التمرير سلسًا، فيظن المستخدم أن الزر مكسور. قسّم العمل، أو انقله لخلفية، وأظهر حالة تحميل صادقة بدل واجهة صامتة.",
          en: "Synchronous sorting, parsing or encryption inside a tap handler freezes responsiveness even while scrolling looks smooth, so users think the button is broken. Chunk the work, move it to the background, and show an honest loading state instead of a silent UI.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اعتبار حزمة `JavaScript` سرية",
          en: "Treating the JavaScript bundle as secret",
        },
        body: {
          ar: "شيفرة `JavaScript` داخل التطبيق قابلة للاستخراج والقراءة؛ أي مفتاح `API` سري أو منطق ترخيص حساس داخلها مكشوف. الأسرار تعيش على خادمك، والتطبيق يحمل فقط مفاتيح عامة مقيدة النطاق، وكل تحقق مهم يعاد على الخادم.",
          en: "JavaScript code inside the app can be extracted and read; any secret API key or sensitive licensing logic inside it is exposed. Secrets live on your server, the app carries only scoped public keys, and every important check is repeated server-side.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة درس أصلية بلا أي أثر ويب",
          en: "Exercise 1: a native lesson card with no web traces",
        },
        prompt: {
          ar: "اكتب مكوّن بطاقة درس مكتوب الأنواع يعرض عنوانًا ومدة وحالة إكمال، وزرًا يبدّل الإكمال، دون أي عنصر `HTML` أو خاصية ويب، ومع وصف إمكانية وصول كامل.",
          en: "Write a typed lesson-card component showing a title, duration and completion state, with a button toggling completion, using no HTML element or web property, with full accessibility labeling.",
        },
        requirements: {
          ar: [
            "النصوص كلها داخل `Text`، واللمس عبر `Pressable` مع `accessibilityRole` و`accessibilityLabel` و`accessibilityState`.",
            "الخصائص مكتوبة بـ`TypeScript` صارم، والحالة مرفوعة للأب عبر رد نداء لا محلية مخفية.",
            "ارتفاع منطقة اللمس `48` على الأقل، وحالة ضغط مرئية عبر دالة نمط `pressed`.",
          ],
          en: [
            "All strings inside Text, touch via Pressable with accessibilityRole, accessibilityLabel and accessibilityState.",
            "Props typed in strict TypeScript, state lifted to the parent via callback, not hidden locally.",
            "Touch target at least 48 high, with a visible pressed state via the pressed style function.",
          ],
        },
        hint: {
          ar: "فكّر في البطاقة كدالة نقية: مدخلات من الخصائص، ومخرج بصري، وحدث واحد يصعد للأب؛ تمامًا كما في `React` الويب لكن بأوراق أصلية.",
          en: "Think of the card as a pure function: inputs from props, visual output, one event rising to the parent; exactly like web React but with native leaves.",
        },
        solution: {
          language: "tsx",
          code: `import { Pressable, StyleSheet, Text, View } from "react-native";

type LessonCardProps = {
  title: string;
  minutes: number;
  completed: boolean;
  onToggle: () => void;
};

export function LessonCard({ title, minutes, completed, onToggle }: LessonCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>{minutes} minutes</Text>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={title}
        accessibilityState={{ checked: completed }}
        onPress={onToggle}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
      >
        <Text style={styles.toggleText}>
          {completed ? "Completed" : "Mark complete"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 6, borderRadius: 12, backgroundColor: "#ffffff" },
  title: { fontSize: 17, fontWeight: "700", color: "#14213d" },
  meta: { fontSize: 14, color: "#4a5568" },
  toggle: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#e8eefc",
  },
  pressed: { opacity: 0.8 },
  toggleText: { fontSize: 15, fontWeight: "600", color: "#1d4ed8" },
});`,
          explanation: {
            ar: "بطاقة نقية مرفوعة الحالة، أوراقها أصلية كلها، ودورها لقراء الشاشة خانة اختيار بحالة معلنة، ومنطقة لمسها مريحة ومرئية الضغط.",
            en: "A pure card with lifted state, all-native leaves, a checkbox role with announced state for screen readers, and a comfortable touch target with visible press feedback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص تجميد بفرضية خيط قابلة للاختبار",
          en: "Exercise 2: diagnosing a freeze with a testable thread hypothesis",
        },
        prompt: {
          ar: "شاشة قائمة تتمرير بسلاسة لكن أزرارها تستجيب بعد ثانية عند فتحها. اكتب خطة تشخيص من ثلاث خطوات تثبت أي خيط محجوب، ثم إصلاحًا برمجيًا يزيل الحجب دون تغيير السلوك الظاهر.",
          en: "A list screen scrolls smoothly but its buttons respond a second late when it opens. Write a three-step diagnosis plan proving which thread is blocked, then a code fix removing the block without changing visible behavior.",
        },
        requirements: {
          ar: [
            "استخدم مراقب الأداء لمقارنة معدّل إطارات خيطي `JS` والواجهة أثناء إعادة الإنتاج.",
            "حدّد العمل المتزامن الثقيل المرجح عند الفتح وبرّر لماذا يجمّد اللمس لا التمرير.",
            "الإصلاح يقسّم العمل أو يؤجله بعد أول رسم، مع حالة تحميل صادقة إن لزم.",
          ],
          en: [
            "Use the Perf Monitor to compare JS and UI frame rates while reproducing.",
            "Identify the likely heavy synchronous work at open and justify why it freezes taps, not scrolling.",
            "The fix chunks the work or defers it past first paint, with an honest loading state if needed.",
          ],
        },
        hint: {
          ar: "سلاسة التمرير مع موت اللمس بصمة كلاسيكية لحجب خيط `JavaScript`؛ ابحث عما يعمل متزامنًا في أول رسم أو في `useEffect` الافتتاحي.",
          en: "Smooth scrolling with dead taps is the classic fingerprint of a blocked JS thread; look for what runs synchronously in first render or the opening useEffect.",
        },
        solution: {
          language: "tsx",
          code: `import { useEffect, useState } from "react";
import { InteractionManager, Text, View } from "react-native";

type Report = { title: string; score: number };

// تشخيص: مراقب الأداء يعرض UI fps سليمًا، JS fps منهارًا
// عند الفتح -> بناء تقرير تزامني يحظر خيط JS.
// إصلاح: أجّل العمل الثقيل حتى تستقر التفاعلات، قسّمه،
// واعرض عنصرًا نائبًا صادقًا في الأثناء.
export function ReportScreen({ raw }: { raw: string }) {
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      const parsed = JSON.parse(raw) as Report;
      setReport(parsed);
    });
    return () => task.cancel();
  }, [raw]);

  if (report === null) {
    return (
      <View>
        <Text>Preparing report...</Text>
      </View>
    );
  }
  return (
    <View>
      <Text>{report.title}</Text>
      <Text>Score: {report.score}</Text>
    </View>
  );
}`,
          explanation: {
            ar: "التشخيص يفصل الخيطين بالقياس، والإصلاح يؤجل العمل الثقيل لما بعد استقرار التفاعلات مع بديل تحميل صادق، فتستجيب الأزرار فورًا.",
            en: "The diagnosis separates the threads by measurement, and the fix defers heavy work until interactions settle with an honest loading placeholder, so buttons respond immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا `DOM` ولا `HTML` ولا `CSS` كاملة: مكوّنات `React` تصف عروضًا أصلية يرسمها نظام التشغيل بمظهره وسلوكه.",
      "خيط `JavaScript` داخل `Hermes` وخيط الواجهة الأصلي عالمان منفصلان؛ تشخيص البطء يبدأ بسؤال أيهما محجوب.",
      "`New Architecture` منذ `0.76`: ‏`JSI` نداءات مباشرة، و`Fabric` رسم حديث، و`TurboModules` وحدات كسولة مكتوبة الأنواع.",
      "ينتقل من الويب نموذج `React` و`TypeScript` كاملًا، ولا تنتقل عناصر المتصفح ولا شلال الأنماط ولا `window`.",
      "مقابل `Flutter` صاحب محرك الرسم الخاص، يراهن `React Native` على العروض الأصلية ومهارات فريق `React` القائمة.",
    ],
    takeawaysEn: [
      "No DOM, HTML or full CSS: React components describe native views the operating system draws with its own look and behavior.",
      "The JS thread inside Hermes and the native UI thread are separate worlds; diagnosing slowness starts by asking which is blocked.",
      "New Architecture since 0.76: JSI direct calls, Fabric modern rendering, TurboModules lazy typed modules.",
      "The React and TypeScript model transfers whole from the web; browser elements, the style cascade and window do not.",
      "Against Flutter with its own painting engine, React Native bets on native views and an existing React team's skills.",
    ],
    glossary: [
      {
        term: "Host Component",
        definition: {
          ar: "مكوّن مضيف: ورقة الشجرة التي تقابل عرضًا أصليًا حقيقيًا مثل `View` و`Text`، بخلاف مكوّناتك الوسيطة التي لا وجود أصلي لها.",
          en: "Host component: a tree leaf corresponding to a real native view such as View or Text, unlike your intermediate components which have no native existence.",
        },
      },
      {
        term: "Hermes",
        definition: {
          ar: "محرك `JavaScript` الافتراضي في `React Native`، ينفّذ شيفرة بايت مُجمّعة مسبقًا لإقلاع أسرع وذاكرة أقل على الجوال.",
          en: "The default JavaScript engine in React Native, executing precompiled bytecode for faster startup and lower memory on mobile.",
        },
      },
      {
        term: "JSI",
        definition: {
          ar: "واجهة `JavaScript` بـ`C++` تتيح مراجع ونداءات مباشرة متزامنة للكائنات الأصلية دون تسلسل `JSON` عبر جسر.",
          en: "A C++ JavaScript interface enabling direct synchronous references and calls to native objects without JSON serialization over a bridge.",
        },
      },
      {
        term: "Fabric",
        definition: {
          ar: "نظام الرسم في البنية الجديدة، يبني شجرة ظل بـ`C++` مشتركة بين الخيوط ويدعم القياس المتزامن وأولويات الرسم.",
          en: "The New Architecture rendering system, building a C++ shadow tree shared across threads with synchronous measurement and render priorities.",
        },
      },
      {
        term: "TurboModules",
        definition: {
          ar: "وحدات أصلية تُحمّل كسولًا عند أول استخدام وتُعرّف بمواصفات مكتوبة الأنواع تولّد واجهاتها تلقائيًا.",
          en: "Native modules loaded lazily on first use, defined by typed specifications that generate their interfaces automatically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-mental-model-new-architecture-demo.js
// يحاكي المصالحة: React يفرّق الأوصاف، تغييرات عرض مضيف فقط تعبر للأصلي.

const hostTypes = new Set(["View", "Text", "Image", "Pressable"]);

function flatten(node, path, out) {
  if (node == null) return;
  if (hostTypes.has(node.type)) {
    out.set(path, { type: node.type, props: node.props });
  }
  (node.children || []).forEach((child, i) =>
    flatten(child, path + "/" + node.type + "[" + i + "]", out)
  );
}

function diff(prev, next) {
  const a = new Map(); const b = new Map();
  flatten(prev, "", a); flatten(next, "", b);
  const ops = [];
  for (const [path, view] of b) {
    if (!a.has(path)) ops.push("CREATE " + view.type + " at " + path);
    else if (JSON.stringify(a.get(path).props) !== JSON.stringify(view.props))
      ops.push("UPDATE " + view.type + " at " + path + " props=" + JSON.stringify(view.props));
  }
  for (const [path, view] of a) if (!b.has(path)) ops.push("DELETE " + view.type + " at " + path);
  return ops;
}

const card = (done) => ({
  type: "LessonCard", // مكوّن وسيط: بلا وجود أصلي
  children: [
    { type: "View", props: { padding: 16 }, children: [
      { type: "Text", props: { text: "Mental model" } },
      { type: "Text", props: { text: done + " of 7 done" } },
      { type: "Pressable", props: { disabled: done === 7 } },
    ]},
  ],
});

console.log("First render (mount):");
diff(null, card(0)).forEach((op) => console.log("  " + op));
console.log("State change done 0 -> 1 (only the changed host view crosses):");
diff(card(0), card(1)).forEach((op) => console.log("  " + op));
console.log("No DOM was involved: leaves are native View/Text/Pressable objects.");`,
    quiz: [
      {
        questionAr:
          "مطوّر ويب كتب `<View>مرحبًا</View>` فانهار التطبيق. ما التفسير والإصلاح الأصح؟",
        questionEn:
          "A web developer wrote <View>Hello</View> and the app crashed. What is the correct explanation and fix?",
        optionsAr: [
          "النص يجب أن يعيش داخل `<Text>` لأن `View` عرض أصلي لا يرسم الحروف؛ الإصلاح `<View><Text>مرحبًا</Text></View>`",
          "المشكلة في ترميز العربية؛ استبدل النص بالإنجليزية",
          "`View` يحتاج خاصية `style` فيها `fontSize` ليرسم النص",
          "استخدم `<div>` بدل `View` لأنها تقبل النص مباشرة",
        ],
        optionsEn: [
          "Text must live inside <Text> because View is a native view that cannot draw glyphs; fix with <View><Text>Hello</Text></View>",
          "The problem is Arabic encoding; replace the text with English",
          "View needs a fontSize in its style to draw text",
          "Use <div> instead of View because it accepts text directly",
        ],
        answer: 0,
        explanationAr:
          "لا `DOM` هنا؛ كل ورقة عرض أصلي له قدراته، و`View` حاوية تخطيط لا ترسم نصًا. النص مكانه `Text` وحده.",
        explanationEn:
          "There is no DOM here; every leaf is a native view with its own capabilities, and View is a layout container that draws no text. Strings belong in Text alone.",
      },
      {
        questionAr:
          "قائمة تتمرير بسلاسة تامة لكن لمس أزرارها يتأخر ثانية بعد كل بحث. ما التشخيص الأرجح والخطوة الأولى؟",
        questionEn:
          "A list scrolls perfectly smoothly but tapping its buttons lags a second after every search. What is the likeliest diagnosis and first step?",
        optionsAr: [
          "خيط الواجهة محجوب بالصور؛ صغّر الصور فورًا",
          "خيط `JavaScript` محجوب بحساب بحث متزامن بينما التمرير الأصلي حر؛ قِس معدّل إطارات الخيطين بمراقب الأداء ثم قسّم الحساب أو أجّله",
          "المحرك `Hermes` بطيء بطبيعته؛ استبدله بمحرك متصفح",
          "الذاكرة ممتلئة؛ أعد تشغيل التطبيق عند كل بحث",
        ],
        optionsEn: [
          "The UI thread is blocked by images; shrink images immediately",
          "The JS thread is blocked by synchronous search computation while native scrolling stays free; measure both frame rates with the Perf Monitor, then chunk or defer the work",
          "Hermes is inherently slow; replace it with a browser engine",
          "Memory is full; restart the app on every search",
        ],
        answer: 1,
        explanationAr:
          "سلاسة التمرير مع موت اللمس بصمة حجب خيط `JavaScript`: التمرير أصلي، أما معالجة اللمس وإعادة الرسم فتنتظران الخيط المحجوب. القياس أولًا ثم تقسيم العمل.",
        explanationEn:
          "Smooth scrolling with dead taps is the fingerprint of a blocked JS thread: scrolling is native, while tap handling and re-render wait on the blocked thread. Measure first, then chunk the work.",
      },
      {
        questionAr:
          "فريق `React` ويب يختار بين `React Native` و`Flutter` لتطبيق يريد مظهرًا أصليًا ومشاركة منطق مع موقعه. أي حجة حاسمة لصالح `React Native` هنا؟",
        questionEn:
          "A web React team chooses between React Native and Flutter for an app wanting a native look and logic sharing with its site. Which argument is decisive for React Native here?",
        optionsAr: [
          "يرسم كل بكسل بمحركه الخاص فيتطابق المظهر بين المنصتين",
          "لا يحتاج أي مكتبات خارجية لميزات الجهاز أبدًا",
          "مهارات `React` و`TypeScript` والمنطق المشترك تنتقل، والعروض الأصلية تمنح مظهر المنصة وإمكانية وصولها",
          "حجم تطبيقه دائمًا أصغر من أي بديل مهما أضفت من مكتبات",
        ],
        optionsEn: [
          "It paints every pixel with its own engine so appearance matches across platforms",
          "It never needs external libraries for device features",
          "React and TypeScript skills plus shared logic transfer, and native views give the platform look and accessibility",
          "Its app size is always smaller than any alternative regardless of libraries added",
        ],
        answer: 2,
        explanationAr:
          "الرسم الخاص والتطابق البصري حجة `Flutter` لا `React Native`. قوة الأخير لفريق ويب هي انتقال المهارات والمنطق والمظهر الأصلي، مع قبول فروق المنصات ومكتبات الجسر.",
        explanationEn:
          "Custom painting and visual parity are Flutter's argument, not React Native's. The latter's strength for a web team is transferred skills and logic plus native look, accepting platform differences and bridged libraries.",
      },
      {
        questionAr:
          "مكتبة خرائط قديمة تعمل عبر الجسر ولا تدعم البنية الجديدة، ومشروعك على `React Native 0.79`. ما القرار الأسلم؟",
        questionEn:
          "An old maps library works over the Bridge and does not support the New Architecture, and your project is on React Native 0.79. What is the safest decision?",
        optionsAr: [
          "عطّل البنية الجديدة في المشروع كله من أجل هذه المكتبة",
          "انسخ شيفرة المكتبة وعدّلها بنفسك دون فهم `C++`",
          "تجاهل الأمر؛ الجسر سيبقى مدعومًا للأبد بلا كلفة",
          "ابحث عن بديل مصان يدعم البنية الجديدة أو غلّف الحاجة بوحدة أصلية حديثة، ولا ترهن المشروع كله لمكتبة مهجورة",
        ],
        optionsEn: [
          "Disable the New Architecture project-wide for this library",
          "Copy the library code and modify it yourself without understanding C++",
          "Ignore it; the Bridge will stay supported forever at no cost",
          "Find a maintained alternative supporting the New Architecture or wrap the need in a modern native module; do not mortgage the whole project to an abandoned library",
        ],
        answer: 3,
        explanationAr:
          "البنية الجديدة هي الافتراضي والمستقبل؛ تعطيلها لمكتبة واحدة يجمّد ترقياتك كلها. البديل المصان أو التغليف الحديث يحصران الكلفة في موضعها.",
        explanationEn:
          "The New Architecture is the default and the future; disabling it for one library freezes all your upgrades. A maintained alternative or a modern wrapper confines the cost to its place.",
      },
    ],
  },
  {
    slug: "react-native-expo-vs-bare-workflow",
    titleAr:
      "`Expo` مقابل سير العمل العاري (`Bare Workflow`): قرار البنية الذي يحدد سرعة تطويرك لسنوات",
    titleEn:
      "Expo vs the bare workflow: the infrastructure decision that sets your development speed for years",
    summaryAr:
      "قبل أول شاشة يأتي قرار يصعب التراجع عنه لاحقًا بلا كلفة: هل تبني بـ`Expo` أم بسير العمل العاري (`Bare Workflow`) مباشرة على `React Native CLI`؟ الدرس يفكك الالتباس الشائع بين ثلاثة أشياء مختلفة: مكتبات `Expo SDK` لميزات الجهاز، وأدوات البناء والتحديث (`EAS Build` و`EAS Update`)، وتطبيق `Expo Go` للتجربة السريعة بحدوده الصارمة. نفهم سير العمل المُدار (`Managed Workflow`) حيث تُولّد مجلدات `ios` و`android` من إعدادات وإضافات إعداد (`Config Plugins`) بدل تحريرها يدويًا، ومتى يكفي `Expo Go` ومتى تحتاج بناء تطوير (`Development Build`) خاصًا بتطبيقك، ومتى يكون `prebuild` أو الخروج الكامل إلى العاري قرارًا مبررًا لا رد فعل. الهدف قرار واعٍ بمعايير مكتوبة: ميزات أصلية مطلوبة، وخبرة فريق، وسرعة إصدار، وكلفة صيانة الترقيات، لا انطباعات من مقالات قديمة تصف `Expo` كما كان قبل سنوات.",
    summaryEn:
      "Before the first screen comes a decision that is costly to reverse later: build with Expo, or with the bare workflow directly on the React Native CLI? This lesson untangles the common confusion between three different things: the Expo SDK libraries for device features, the build and update tooling (EAS Build and EAS Update), and the Expo Go app for quick trials with its strict limits. We understand the managed workflow where ios and android folders are generated from configuration and config plugins instead of edited by hand, when Expo Go suffices and when you need a development build specific to your app, and when prebuild or a full move to bare is a justified decision rather than a reaction. The goal is a deliberate decision with written criteria: required native features, team experience, release speed, and upgrade maintenance cost—not impressions from old articles describing Expo as it was years ago.",
    duration: "135 دقيقة",
    source: "https://docs.expo.dev/workflow/overview/",
    prerequisitesAr: [
      "درس النموذج الذهني السابق: تعرف أن التطبيق عروض أصلية وأن ميزات الجهاز تحتاج وحدات أصلية، وهو أصل هذا القرار كله.",
      "إلمام بـ`npm` وملف `package.json` وسطر الأوامر الأساسي؛ سنقرأ إعدادات مشروع حقيقية لا نشرح الأدوات من الصفر.",
      "حساب `Expo` مجاني اختياري للتجربة، ولا حاجة لجهاز `Mac` أو حسابات متاجر في هذه الوحدة.",
    ],
    prerequisitesEn: [
      "The previous mental-model lesson: you know the app is native views and device features need native modules, which is the root of this whole decision.",
      "Familiarity with npm, package.json and basic command line; we read real project configuration rather than explaining tools from zero.",
      "A free Expo account is optional for experimenting, and no Mac or store accounts are needed in this unit.",
    ],
    objectivesAr: [
      "التمييز بين `Expo SDK` و`EAS` و`Expo Go` بوصفها ثلاث طبقات مختلفة لا منتجًا واحدًا.",
      "شرح سير العمل المُدار: توليد المشاريع الأصلية من `app.json` وإضافات الإعداد (`Config Plugins`) بدل تحريرها يدويًا.",
      "الحكم متى يكفي `Expo Go`، ومتى يلزم بناء تطوير (`Development Build`)، ومتى يبرَّر `prebuild` أو العاري الكامل.",
      "استخدام `EAS Build` و`EAS Update` بفهم حدودهما: ما يصل بتحديث هوائي وما يحتاج بناءً وإصدار متجر جديدين.",
      "اتخاذ قرار بنية مكتوب المعايير لمشروع حقيقي والدفاع عنه أمام فريق متردد.",
    ],
    objectivesEn: [
      "Distinguish Expo SDK, EAS and Expo Go as three different layers, not one product.",
      "Explain the managed workflow: generating native projects from app.json and config plugins instead of hand-editing them.",
      "Judge when Expo Go suffices, when a development build is required, and when prebuild or full bare is justified.",
      "Use EAS Build and EAS Update understanding their limits: what ships over-the-air and what needs a new build and store release.",
      "Make a written-criteria infrastructure decision for a real project and defend it to a hesitant team.",
    ],
    explanationAr: [
      "أكثر سوء فهم يطارد `Expo` أنه «إطار للمبتدئين ستضطر لتركه حين يكبر تطبيقك». هذا كان أقرب للصواب قبل سنوات، أما اليوم فالصورة مختلفة: ‏`Expo` منظومة أدوات ومكتبات فوق `React Native` نفسه لا بديل عنه، تستخدمها تطبيقات إنتاجية كبيرة، والخروج منها ممكن دائمًا لأن مشروعك في النهاية مشروع `React Native` قياسي. فكّك الاسم إلى ثلاث طبقات. **مكتبات `Expo SDK`**: حزم مكتوبة الأنواع لميزات الجهاز — كاميرا، وموقع، وإشعارات، وتخزين آمن — بواجهات موحدة تخفي فروق المنصتين. **أدوات `EAS`** (`Expo Application Services`): بناء سحابي (`EAS Build`) ينتج ملفات `Android` و`iOS` دون جهازك المحلي، وتحديث هوائي (`EAS Update`) يدفع إصلاحات `JavaScript` دون مراجعة متجر، وإرسال للمتاجر (`EAS Submit`). **تطبيق `Expo Go`**: حاوية جاهزة من المتجر تشغّل شيفرتك فورًا أثناء التعلم والتجربة، بحدود صارمة سنفصّلها. خلط الطبقات الثلاث هو مصدر أغلب القرارات الخاطئة.",
      "قلب سير العمل المُدار (`Managed Workflow`) فكرة واحدة: **المشاريع الأصلية ناتج توليد لا مصدر تحرير**. بدل أن تملك مجلدي `ios` و`android` وتحرر ملفات `Gradle` و`Xcode` يدويًا وتتحمل دمجها عند كل ترقية، تصف تطبيقك في `app.json`/`app.config.ts` — الاسم، والمعرّف، والأيقونة، والأذونات، والإضافات — ثم يولّد أمر `npx expo prebuild` المشروعين الأصليين من هذا الوصف. وحين تحتاج تعديلًا أصليًا — إذن خاص، أو إعداد مكتبة، أو ربط خدمة — تكتبه **إضافة إعداد** (`Config Plugin`): دالة `JavaScript` تعدّل الملفات المولّدة برمجيًا أثناء التوليد، فتبقى قابلة لإعادة التوليد والترقية بدل تعديل يدوي يضيع أو يتعارض. كثير من مكتبات المجتمع تشحن إضافاتها جاهزة، فتثبيت مكتبة أصلية يصبح تثبيت حزمة وإضافة سطر إعداد، لا جلسة تحرير ملفات بناء مرعبة. المقابل الصادق: أنت تثق بطبقة توليد إضافية، وتشخيص مشكلة توليد نادرة يتطلب فهم ما ولّدته لا ما كتبته فقط.",
      "أما `Expo Go` فهو أسرع بداية ممكنة وأضيقها: تطبيق واحد من المتجر يضم مجموعة ثابتة من الوحدات الأصلية، يشغّل أي مشروع متوافق بمسح رمز، دون بناء أي شيء. حدوده بنيوية لا تعسفية: لا يستطيع تشغيل شيفرة أصلية مخصصة لم تُبنَ داخله — مكتبة دفع خاصة، أو وحدة `Bluetooth` من المجتمع، أو إعدادات إذن خاصة بتطبيقك — ولا يمثل بيئة إنتاجك بدقة في الإشعارات والروابط العميقة وسلوك الإقلاع. لذلك القاعدة الحديثة: ‏`Expo Go` للتعلم والنماذج الأولى والتحقق السريع من فكرة، و**بناء التطوير** (`Development Build`) — نسخة من تطبيقك أنت بمكتباتك وإعداداتك، تُبنى مرة بـ`EAS Build` أو محليًا ثم تستقبل شيفرة `JavaScript` الحية كـ`Expo Go` تمامًا — هو بيئة العمل اليومية لأي تطبيق جاد. من يبقَ في `Expo Go` حتى يقترب الإطلاق يكتشف متأخرًا أن نصف مكتباته لا تعمل فيه، فيدفع كلفة الانتقال تحت ضغط الموعد.",
      "ومتى يكون العاري (`Bare Workflow`) — ملكية كاملة لمجلدات أصلية تحررها بيدك — هو الصواب؟ حين تحتاج شيفرة أصلية عميقة ومستمرة: تعديلات محرك رسم، أو تكامل `SDK` مغلق بلا إضافة إعداد، أو فريق أصلي يملك `Swift`/`Kotlin` ويريد تحكمًا مطلقًا بملفات البناء، أو قيود مؤسسية تمنع خدمات سحابية. حتى عندها لست مضطرًا لهجر كل `Expo`: تستطيع استخدام مكتبات `SDK` و`EAS` داخل مشروع عارٍ، فالقرارات متدرجة لا ثنائية. والترقيات هي حيث تظهر الكلفة الحقيقية: في المُدار، ترقية إصدار `Expo SDK` تعني غالبًا تحديث حزم وإعادة توليد واختبار؛ في العاري، دمج تغييرات قالب `React Native` الجديد في ملفاتك المعدّلة يدويًا عمل دقيق يتكرر كل إصدار. **اختر بناءً على ميزاتك الأصلية وفريقك وسرعة إصدارك، واكتب المعايير**؛ فالقرار الموثق يُراجَع بسهولة، والانطباع الموروث يُدفع ثمنه صيانةً لسنوات.",
    ],
    explanationEn: [
      "The most persistent misunderstanding haunting Expo is that it is 'a beginner framework you must leave when your app grows'. That was closer to true years ago; today the picture differs: Expo is a tooling and library ecosystem on top of React Native itself, not a replacement, used by large production apps, and leaving is always possible because your project is ultimately a standard React Native project. Unpack the name into three layers. **Expo SDK libraries**: typed packages for device features—camera, location, notifications, secure storage—with unified APIs hiding platform differences. **EAS tooling** (Expo Application Services): cloud builds (EAS Build) producing Android and iOS binaries without your local machine, over-the-air updates (EAS Update) pushing JavaScript fixes without store review, and store submission (EAS Submit). **The Expo Go app**: a ready container from the store running your code instantly while learning and prototyping, with strict limits we will detail. Confusing the three layers is the source of most wrong decisions.",
      "The heart of the managed workflow is one idea: **native projects are generated output, not edited source**. Instead of owning ios and android folders, hand-editing Gradle and Xcode files and bearing their merge at every upgrade, you describe your app in app.json/app.config.ts—name, identifier, icon, permissions, plugins—then npx expo prebuild generates both native projects from that description. When you need a native change—a special permission, library setup, service wiring—you write it as a **config plugin**: a JavaScript function modifying the generated files programmatically during generation, staying regenerable and upgradeable instead of a manual edit that gets lost or conflicts. Many community libraries ship their plugins ready, so installing a native library becomes installing a package plus one config line, not a frightening build-file editing session. The honest price: you trust an extra generation layer, and diagnosing a rare generation problem requires understanding what it generated, not only what you wrote.",
      "Expo Go is the fastest possible start and the narrowest: one store app containing a fixed set of native modules, running any compatible project by scanning a code, building nothing. Its limits are structural, not arbitrary: it cannot run custom native code not built into it—a private payments library, a community Bluetooth module, or your app's special permission setup—and it does not faithfully represent your production environment in notifications, deep links and startup behavior. Hence the modern rule: Expo Go for learning, first prototypes and quick idea validation, and a **development build**—a build of your own app with your libraries and configuration, built once via EAS Build or locally, then receiving live JavaScript exactly like Expo Go—is the daily environment for any serious app. Whoever stays in Expo Go until near launch discovers late that half their libraries do not run in it, paying the migration cost under deadline pressure.",
      "When is bare—full ownership of native folders you edit by hand—the right call? When you need deep, continuous native code: rendering-engine modifications, a closed SDK integration with no config plugin, a native team owning Swift/Kotlin wanting absolute build-file control, or institutional constraints forbidding cloud services. Even then you need not abandon all of Expo: you can use SDK libraries and EAS inside a bare project, so decisions are graduated, not binary. Upgrades are where the real cost shows: in managed, an Expo SDK upgrade usually means updating packages, regenerating and testing; in bare, merging the new React Native template changes into your hand-modified files is delicate work repeated every release. **Choose based on your native features, team and release speed, and write the criteria down**; a documented decision is easy to revisit, while an inherited impression is paid for in years of maintenance.",
    ],
    sections: [
      {
        title: {
          ar: "وصف التطبيق بدل تحريره: `app.config.ts` وإضافات الإعداد",
          en: "Describing the app instead of editing it: app.config.ts and config plugins",
        },
        paragraphs: {
          ar: [
            "انظر إلى ملف الإعداد التالي بوصفه مصدر الحقيقة الوحيد لهوية تطبيقك الأصلية: الاسم والمعرّفان والأيقونة ومخطط الروابط العميقة والأذونات والإضافات. كل ما في مجلدي `ios` و`android` المولّدين مشتق من هذا الوصف ومن الحزم المثبتة، فإذا حذفت المجلدين وأعدت التوليد حصلت على النتيجة نفسها — وهذه قابلية إعادة الإنتاج هي ما يجعل الترقيات ومراجعات الشيفرة نظيفة: تراجع تغيير سطر إعداد لا آلاف أسطر ملفات بناء مولّدة. استخدام `app.config.ts` بدل `JSON` يمنحك أنواعًا ومنطقًا شرطيًا بحسب البيئة، كمعرّف مختلف لبناء التطوير حتى يتعايش مع نسخة المتجر على الجهاز نفسه.",
            "إضافة الإعداد (`Config Plugin`) هي صمام الأمان الذي يجعل المُدار عمليًا لا سجنًا: مكتبة تحتاج إذن كاميرا بنص مخصص، أو خدمة خرائط تحتاج مفتاحًا في ملف أصلي، تشحن إضافتها فتضيف اسمها لقائمة `plugins` مع خياراتها، ويطبّق التوليد التعديلات برمجيًا كل مرة. وحين لا توجد إضافة جاهزة تستطيع كتابة واحدة محلية صغيرة تعدّل ملفًا مولّدًا بعينه. القاعدة الذهبية: **لا تحرر ملفًا مولّدًا بيدك أبدًا**؛ إما عبّر عن التغيير في الإعداد أو في إضافة، وإلا سيختفي تعديلك عند أول إعادة توليد وستطارد شبحًا. من يلتزم بهذه القاعدة يحصد وعد المُدار كاملًا، ومن يكسرها مرة يعيش أسوأ العالمين.",
          ],
          en: [
            "Look at the following config file as the single source of truth for your app's native identity: name, both identifiers, icon, deep-link scheme, permissions and plugins. Everything in the generated ios and android folders derives from this description and the installed packages, so deleting both folders and regenerating yields the same result—and this reproducibility is what makes upgrades and code review clean: you review a one-line config change, not thousands of lines of generated build files. Using app.config.ts instead of JSON gives you types and environment-conditional logic, such as a different identifier for the development build so it coexists with the store version on the same device.",
            "The config plugin is the safety valve making managed practical rather than a prison: a library needing a camera permission with custom text, or a maps service needing a key in a native file, ships its plugin, you add its name to the plugins list with options, and generation applies the modifications programmatically every time. When no ready plugin exists you can write a small local one modifying a specific generated file. The golden rule: **never hand-edit a generated file**; express the change in config or in a plugin, or your edit vanishes at the first regeneration and you chase a ghost. Whoever keeps this rule harvests the full managed promise; whoever breaks it once lives in the worst of both worlds.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// app.config.ts - مصدر وحيد للهوية الأصلية.
import type { ExpoConfig } from "expo/config";

const isDev = process.env.APP_VARIANT === "development";

const config: ExpoConfig = {
  name: isDev ? "Sanad Lessons (Dev)" : "Sanad Lessons",
  slug: "sanad-lessons",
  scheme: "sanadlessons",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  ios: {
    bundleIdentifier: isDev
      ? "com.sanad.lessons.dev"
      : "com.sanad.lessons",
    supportsTablet: true,
  },
  android: {
    package: isDev ? "com.sanad.lessons.dev" : "com.sanad.lessons",
    adaptiveIcon: { foregroundImage: "./assets/adaptive-icon.png" },
  },
  plugins: [
    "expo-router",
    [
      "expo-image-picker",
      { photosPermission: "Allow Sanad Lessons to attach lesson photos." },
    ],
    "expo-secure-store",
  ],
  extra: { eas: { projectId: "replace-with-your-project-id" } },
};

export default config;`,
          explanation: {
            ar: "هوية أصلية كاملة موصوفة لا محررة: معرّفات منفصلة لبيئة التطوير، ومخطط روابط عميقة، وإضافات تحمل أذوناتها بنصوص مخصصة عند التوليد.",
            en: "Complete native identity described, not edited: separate development identifiers, a deep-link scheme, and plugins carrying their permissions with custom text at generation time.",
          },
          expectedOutput:
            "npx expo prebuild generates ios/ and android/ matching this description; deleting and regenerating reproduces them identically.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعديل يدوي واحد في ملف مولّد يفسد العقد",
            en: "Warning: one manual edit in a generated file breaks the contract",
          },
          body: {
            ar: "إن عدّلت `AndroidManifest.xml` المولّد بيدك ولم توثّق التعديل في إضافة إعداد، سيختفي عند أول `prebuild` نظيف — غالبًا على جهاز زميل أو في بناء `EAS` — وسيبدو العطل عشوائيًا. عبّر عن كل تعديل أصلي في الإعداد أو إضافة، دائمًا.",
            en: "If you hand-edit the generated AndroidManifest.xml without capturing the change in a config plugin, it vanishes at the first clean prebuild—usually on a teammate's machine or in an EAS build—and the failure looks random. Express every native change in config or a plugin, always.",
          },
        },
      },
      {
        title: {
          ar: "`Expo Go` وبناء التطوير و`EAS`: حدود كل أداة بصراحة",
          en: "Expo Go, development builds and EAS: each tool's limits, frankly",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك تتعلم هذا الأسبوع: تثبّت `Expo Go`، تنشئ مشروعًا، تمسح الرمز، فتعمل شاشتك على هاتفك خلال دقائق بلا `Xcode` ولا `Android Studio`. هذا سحر حقيقي للبداية والنماذج. لكن ما إن تحتاج مكتبة أصلية خارج مجموعة `Expo Go` الثابتة — وسيحدث في أي تطبيق جاد — حتى تصطدم بجدار بنيوي: الحاوية لا تحتوي شيفرة مكتبتك ولا تستطيع تحميلها. الحل ليس ترك `Expo` بل بناء **بناء تطوير** خاص بك: أمر `EAS Build` واحد ينتج تطبيقًا بمعرّفك ومكتباتك وإعداداتك، تثبّته مرة، ثم يعمل كـ`Expo Go` تمامًا في استقبال شيفرة `JavaScript` الحية وإعادة التحميل السريع. من تلك اللحظة بيئتك تمثل إنتاجك بصدق: أذوناتك، وروابطك العميقة، وإشعاراتك، كلها كما سيراها المستخدم.",
            "أما `EAS Update` فيدفع تحديثات `JavaScript` والأصول هوائيًا دون مراجعة متجر، وهو منقذ لإصلاح عطل نصي أو منطقي بعد الإطلاق. حدوده يجب أن تُحفظ: لا يستطيع إضافة شيفرة أصلية أو مكتبة أصلية جديدة أو إذن جديد؛ تلك تحتاج بناءً جديدًا وإصدار متجر. وسياسات المتاجر تسمح بإصلاحات وتعديلات ضمن روح التطبيق المعلنة، لا بتحويله إلى تطبيق آخر خلسة. صمّم إصداراتك بوعي الطبقتين: ما هو `JavaScript` خالص قابل للدفع السريع، وما هو أصلي ينتظر دورة بناء ومراجعة. واربط كل تحديث هوائي ببناء متوافق عبر `runtimeVersion` حتى لا يصل تحديث يحتاج مكتبة أصلية إلى بناء قديم لا يحتويها فينهار عند الإقلاع.",
          ],
          en: [
            "Imagine learning this week: install Expo Go, create a project, scan the code, and your screen runs on your phone within minutes, no Xcode or Android Studio. That is real magic for beginnings and prototypes. But the moment you need a native library outside Expo Go's fixed set—and it will happen in any serious app—you hit a structural wall: the container does not contain your library's code and cannot load it. The solution is not leaving Expo but making your own **development build**: one EAS Build command produces an app with your identifier, libraries and configuration; install it once, then it behaves exactly like Expo Go in receiving live JavaScript and fast refresh. From that moment your environment honestly represents production: your permissions, deep links and notifications, all as users will see them.",
            "EAS Update pushes JavaScript and asset updates over the air without store review, a lifesaver for fixing a text or logic bug after launch. Its limits must be memorized: it cannot add native code, a new native library or a new permission; those need a new build and store release. Store policies allow fixes and adjustments within the app's declared spirit, not secretly turning it into a different app. Design releases aware of the two layers: pure JavaScript ships fast, native changes wait for a build-and-review cycle. And tie each over-the-air update to a compatible build via runtimeVersion so an update needing a native library never reaches an old build lacking it and crashes at startup.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// eas.json (معروض كبيانات مكتوبة النوع) - ملفات بناء لكل غرض.
export const easProfiles = {
  development: {
    developmentClient: true, // بناء تطويرك الخاص، JS حي
    distribution: "internal",
    android: { buildType: "apk" },
  },
  preview: {
    distribution: "internal", // مختبرون، شبيه إنتاج
    channel: "preview",
  },
  production: {
    autoIncrement: true,
    channel: "production", // قناة هدف EAS Update
  },
} as const;

// أوامر يمكّنها هذا:
//   eas build --profile development --platform android
//   eas build --profile production --platform all
//   eas update --channel production --message "Fix lesson count"`,
          explanation: {
            ar: "ملفات بناء بثلاثة أغراض منفصلة: تطوير حي، ومعاينة للمختبرين، وإنتاج بقناة تحديث هوائي خاصة، فلا تختلط البيئات ولا تصل إصلاحات تجريبية للمستخدمين.",
            en: "Build profiles for three separate purposes: live development, tester preview, and production with its own update channel, so environments never mix and experimental fixes never reach users.",
          },
          expectedOutput:
            "A development APK installs once and then loads live JavaScript; production builds go to stores and receive only production-channel updates.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التحديث الهوائي قناة نشر كاملة",
            en: "Security: over-the-air update is a full release channel",
          },
          body: {
            ar: "من يملك دفع تحديث هوائي يملك تغيير سلوك تطبيقك على أجهزة المستخدمين دون مراجعة متجر. احمِ حساب `Expo` بمصادقة ثنائية، وقيّد صلاحيات النشر في الفريق، وراجع كل تحديث كإصدار حقيقي لا كتعديل عابر.",
            en: "Whoever can push an over-the-air update can change your app's behavior on user devices without store review. Protect the Expo account with two-factor authentication, restrict publish permissions in the team, and review every update as a real release, not a casual tweak.",
          },
        },
      },
      {
        title: {
          ar: "جدول القرار: أي سير عمل لأي مشروع؟",
          en: "The decision table: which workflow for which project?",
        },
        paragraphs: {
          ar: [
            "القرار الناضج يبدأ من جرد ميزاتك الأصلية لا من تفضيلاتك العاطفية. اسأل: هل كل ميزة جهاز أحتاجها موجودة في `Expo SDK` أو مكتبة مجتمع لها إضافة إعداد مصانة؟ هل لدي فريق أصلي يريد ملكية ملفات البناء فعلًا أم أن ذلك عبء لا مالك له؟ ما سرعة الإصدار المطلوبة، وهل بناء سحابي يحل غياب `Mac` في فريقك؟ هل توجد قيود مؤسسية أو قانونية على خدمات سحابية أو تحديث هوائي؟ إجابات مكتوبة على هذه الأسئلة تنتج القرار غالبًا بنفسها. والجدول التالي يلخص المواضع الأربعة على الطيف من الأخف إلى الأثقل، مع كلفة كل موضع الصريحة؛ لاحظ أن الانتقال يمينًا ممكن دائمًا لاحقًا، بينما البدء بأثقل مما تحتاج يدفعك كلفة صيانة من اليوم الأول بلا مقابل.",
            "وخطأ شائع يستحق التحذير: اختيار العاري «احتياطًا للمستقبل» دون حاجة حالية، فيتحمل فريق صغير دمج ترقيات القالب وتحرير ملفات بناء لا يفهمها، ويبطأ كل إصدار، بينما الحاجة المتخيلة قد لا تأتي أبدًا أو تأتي بعد سنتين حين يكون الانتقال عندها مبررًا ومدروسًا. العكس أيضًا خطأ: البقاء في `Expo Go` وحده حتى أسبوع الإطلاق. القاعدة العملية لهذه الدورة ولكل تطبيق جاد تبدأه: **ابدأ مُدارًا ببناء تطوير خاص منذ أول مكتبة أصلية، وانتقل يمينًا فقط حين تسمّي حاجة أصلية محددة لا تستطيع الإضافات تلبيتها**. بهذا تشتري سرعة اليوم دون رهن الغد، لأن باب الخروج مفتوح وموثق رسميًا لا ثغرة تهريب.",
          ],
          en: [
            "The mature decision starts from an inventory of your native features, not emotional preferences. Ask: is every device feature I need in the Expo SDK or a community library with a maintained config plugin? Do I have a native team truly wanting build-file ownership, or is that an ownerless burden? What release speed is required, and does cloud building solve a missing Mac in your team? Are there institutional or legal constraints on cloud services or over-the-air updates? Written answers to these questions usually produce the decision by themselves. The table summarizes four positions on the spectrum from lightest to heaviest, with each position's explicit cost; note moving right is always possible later, while starting heavier than needed charges you maintenance from day one with nothing in return.",
            "A common error deserves warning: choosing bare 'just in case for the future' with no current need, so a small team bears template-upgrade merges and edits build files it does not understand, slowing every release, while the imagined need may never come or arrives in two years when migrating then is justified and studied. The opposite is also an error: staying in Expo Go alone until launch week. The practical rule for this course and every serious app you start: **start managed with your own development build from the first native library, and move right only when you can name a specific native need plugins cannot meet**. That buys today's speed without mortgaging tomorrow, because the exit door is open and officially documented, not a smuggling hole.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// قرار معايير مكتوبة، مرمّز ليستطيع الفريق إعادة زيارته.
type ProjectFacts = {
  needsCustomNativeCode: boolean;
  hasNativeTeam: boolean;
  allLibrariesHavePlugins: boolean;
  cloudBuildsAllowed: boolean;
  learningOrPrototype: boolean;
};

export function recommendWorkflow(facts: ProjectFacts): string {
  if (facts.learningOrPrototype) return "Expo Go for now";
  if (facts.needsCustomNativeCode && facts.hasNativeTeam)
    return "Bare workflow (Expo libraries still usable)";
  if (!facts.allLibrariesHavePlugins)
    return "Managed + write or find config plugins first";
  if (!facts.cloudBuildsAllowed)
    return "Managed with local builds (prebuild + Xcode/Gradle)";
  return "Managed + development build + EAS";
}`,
          explanation: {
            ar: "قرار مشفّر بمعايير صريحة: نموذج أولي، أو شيفرة أصلية بفريقها، أو إضافات ناقصة، أو قيود سحابية، وإلا المُدار الكامل ببناء تطوير.",
            en: "A decision encoded with explicit criteria: prototype, custom native code with its team, missing plugins, cloud constraints, otherwise full managed with a development build.",
          },
          expectedOutput:
            "For a typical product team with plugin-backed libraries: Managed + development build + EAS.",
        },
        table: {
          title: {
            ar: "جدول قرار: مواضع الطيف الأربعة وكلفتها",
            en: "Decision table: four spectrum positions and their costs",
          },
          headers: {
            ar: ["الموضع", "يناسب", "المكسب", "الكلفة أو الحد"],
            en: ["Position", "Fits", "Gain", "Cost or limit"],
          },
          rows: [
            {
              cellsAr: [
                "`Expo Go` فقط",
                "تعلم ونماذج أولى سريعة",
                "تشغيل فوري بلا أي بناء",
                "مكتبات أصلية ثابتة فقط، لا يمثل الإنتاج",
              ],
              cellsEn: [
                "Expo Go only",
                "Learning and quick prototypes",
                "Instant run with zero builds",
                "Fixed native libraries only; not production-like",
              ],
            },
            {
              cellsAr: [
                "مُدار + بناء تطوير",
                "أغلب تطبيقات المنتجات الجادة",
                "بيئة صادقة، ترقيات نظيفة، `EAS` كامل",
                "ثقة بطبقة توليد وإضافات إعداد",
              ],
              cellsEn: [
                "Managed + development build",
                "Most serious product apps",
                "Honest environment, clean upgrades, full EAS",
                "Trust in a generation and plugin layer",
              ],
            },
            {
              cellsAr: [
                "`prebuild` مع تحرير محدود",
                "حاجة أصلية محددة بلا إضافة جاهزة",
                "تحكم موضعي مع بقاء التوليد أساسًا",
                "انضباط صارم لتوثيق كل تعديل في إضافة",
              ],
              cellsEn: [
                "Prebuild with limited editing",
                "A specific native need without a ready plugin",
                "Local control while generation stays the base",
                "Strict discipline capturing every edit in a plugin",
              ],
            },
            {
              cellsAr: [
                "عاري كامل (`Bare`)",
                "شيفرة أصلية عميقة وفريق أصلي مالك",
                "تحكم مطلق بملفات البناء والشيفرة",
                "دمج ترقيات القالب وصيانة بناء مستمرة",
              ],
              cellsEn: [
                "Full bare",
                "Deep native code with an owning native team",
                "Absolute control of build files and code",
                "Template-upgrade merges and ongoing build maintenance",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب قرارك في ملف المشروع",
            en: "Tip: write your decision in the project repo",
          },
          body: {
            ar: "وثّق في `README` أو سجل قرارات (`ADR`) لماذا اخترت سير العمل هذا وما الشرط الذي سيجعلك تراجعه. بعد سنة، حين يسأل عضو جديد «لماذا لسنا عاريين؟»، تجيب الوثيقة بالمعايير لا بالذاكرة المتآكلة.",
            en: "Document in the README or an ADR why you chose this workflow and what condition would make you revisit it. A year later, when a new member asks 'why are we not bare?', the document answers with criteria, not eroded memory.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "البقاء في `Expo Go` حتى أسبوع الإطلاق",
          en: "Staying in Expo Go until launch week",
        },
        body: {
          ar: "مكتبات أصلية وإشعارات وروابط عميقة قد لا تعمل أو تختلف في `Expo Go` عن إنتاجك. انتقل لبناء تطوير خاص منذ أول مكتبة أصلية، حتى تكون بيئة اختبارك صادقة طوال المشروع لا مفاجأة أخيرة.",
          en: "Native libraries, notifications and deep links may not work or may differ in Expo Go versus your production. Move to your own development build from the first native library, so your test environment stays honest throughout, not a final surprise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقع أن التحديث الهوائي يضيف مكتبات أصلية",
          en: "Expecting over-the-air updates to add native libraries",
        },
        body: {
          ar: "`EAS Update` يدفع `JavaScript` وأصولًا فقط؛ مكتبة أصلية أو إذن جديد يحتاج بناءً وإصدار متجر. من يعد فريقه بإصلاح هوائي لميزة أصلية يكتشف الحد أمام المستخدمين، فصمّم الإصدارات بطبقتيها من البداية.",
          en: "EAS Update pushes only JavaScript and assets; a native library or new permission needs a build and store release. Promising your team an over-the-air fix for a native feature discovers the limit in front of users, so design releases in their two layers from the start.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اختيار العاري احتياطًا دون حاجة مسماة",
          en: "Choosing bare just in case, with no named need",
        },
        body: {
          ar: "ملكية ملفات البناء كلفة صيانة فورية مقابل حاجة مستقبلية متخيلة. ابدأ مُدارًا وانتقل حين تسمّي حاجة أصلية محددة تعجز عنها الإضافات؛ باب الخروج موثق ومفتوح دائمًا.",
          en: "Owning build files is an immediate maintenance cost against an imagined future need. Start managed and move when you can name a specific native need plugins cannot meet; the exit door is documented and always open.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قرار بنية مكتوب لتطبيق حقيقي",
          en: "Exercise 1: a written infrastructure decision for a real app",
        },
        prompt: {
          ar: "تطبيق تعليمي يحتاج إشعارات وكاميرا لرفع صور الواجب وتخزينًا آمنًا، فريقه مطوّرا `React` بلا `Mac`، وإطلاقه بعد ثلاثة أشهر. اكتب قرار سير عمل بمعايير صريحة وشرط مراجعة.",
          en: "An education app needs notifications, camera for homework photos and secure storage; its team is two React developers with no Mac, launching in three months. Write a workflow decision with explicit criteria and a review condition.",
        },
        requirements: {
          ar: [
            "جرد الميزات الأصلية والتحقق أن لكلٍّ مكتبة `SDK` أو إضافة إعداد مصانة.",
            "معالجة غياب `Mac` صراحة: بناء سحابي أو بديل محلي مبرر.",
            "شرط مراجعة مسمى يبرر الانتقال نحو العاري مستقبلًا إن تحقق.",
          ],
          en: [
            "Inventory native features and verify each has an SDK library or maintained config plugin.",
            "Address the missing Mac explicitly: cloud builds or a justified local alternative.",
            "A named review condition justifying a future move toward bare if it materializes.",
          ],
        },
        hint: {
          ar: "الإشعارات والكاميرا والتخزين الآمن كلها في `Expo SDK`؛ ركّز قرارك على بيئة التطوير والبناء والترقيات لا على خوف عام من «القيود».",
          en: "Notifications, camera and secure storage are all in the Expo SDK; focus your decision on development environment, builds and upgrades, not a generic fear of 'limitations'.",
        },
        solution: {
          language: "ts",
          code: `// ADR: قرار سير عمل لتطبيق الواجبات.
// حقائق: إشعارات + كاميرا + تخزين آمن كلها في
// Expo SDK بإضافات إعدادات. فريق: مطورا React، بلا Mac.
// موعد: 3 أشهر. لا كود أصلي مخصص محدد.
export const decision = {
  workflow: "Managed + development build + EAS Build/Update",
  reasons: [
    "All native features covered by SDK libraries and plugins",
    "EAS Build removes the missing-Mac blocker for iOS",
    "Generated native projects keep SDK upgrades cheap",
    "OTA updates fix JS bugs without store review delays",
  ],
  reviewCondition:
    "Revisit toward bare only if a required native SDK ships " +
    "without a config plugin and cannot be wrapped in one.",
  firstSteps: [
    "Create Expo project, configure app.config.ts identifiers",
    "Install SDK libraries, add their plugins, run prebuild",
    "Build a development build via EAS and install on devices",
  ],
} as const;`,
          explanation: {
            ar: "قرار مبني على جرد ميزات وقيود فريق حقيقية، ببيئة تطوير صادقة منذ البداية وشرط مراجعة واحد مسمى بدل خوف مستقبلي عام.",
            en: "A decision built on a feature inventory and real team constraints, with an honest development environment from the start and one named review condition instead of generic future fear.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة إصدار بطبقتين — هوائي وأصلي",
          en: "Exercise 2: a two-layer release plan—over-the-air and native",
        },
        prompt: {
          ar: "بعد الإطلاق ظهرت ثلاثة مطالب: إصلاح نص خاطئ، وإضافة مكتبة مسح رموز أصلية، وتعديل منطق حساب التقدم. صنّف كل مطلب لقناة نشره الصحيحة مع حماية التوافق.",
          en: "After launch three demands appear: fix wrong text, add a native barcode-scanning library, and change progress-calculation logic. Classify each demand to its correct release channel with compatibility protection.",
        },
        requirements: {
          ar: [
            "النص والمنطق الخالص عبر `EAS Update` لقناة الإنتاج بعد اختبار على قناة معاينة.",
            "مكتبة المسح الأصلية عبر بناء جديد وإصدار متجر، لا تحديث هوائي.",
            "ربط التحديثات بـ`runtimeVersion` حتى لا تصل شيفرة تحتاج مكتبة جديدة لبناء قديم.",
          ],
          en: [
            "Text and pure logic via EAS Update to the production channel after preview-channel testing.",
            "The native scanning library via a new build and store release, not an over-the-air update.",
            "Tie updates to runtimeVersion so code needing the new library never reaches an old build.",
          ],
        },
        hint: {
          ar: "اسأل عن كل مطلب: هل يغيّر شيفرة أصلية أو أذونات؟ إن لا، فهو هوائي؛ إن نعم، فهو بناء ومتجر مهما بدا صغيرًا.",
          en: "Ask of each demand: does it change native code or permissions? If no, it is over-the-air; if yes, it is build and store however small it looks.",
        },
        solution: {
          language: "ts",
          code: `type Change = {
  title: string;
  touchesNativeCode: boolean;
  touchesPermissions: boolean;
};

export function releaseChannel(change: Change): string {
  if (change.touchesNativeCode || change.touchesPermissions) {
    return "New EAS build + store release (bump runtimeVersion)";
  }
  return "EAS Update: preview channel, test, then production";
}

export const plan: Change[] = [
  { title: "Fix wrong lesson text", touchesNativeCode: false, touchesPermissions: false },
  { title: "Add barcode scanning library", touchesNativeCode: true, touchesPermissions: true },
  { title: "Fix progress calculation", touchesNativeCode: false, touchesPermissions: false },
];

// plan.map(releaseChannel) ->
// [OTA, build+store, OTA]؛ كود OTA يستخدم الماسح يُشحن
// فقط بعد وصول بناء runtimeVersion الجديد للمستخدمين.`,
          explanation: {
            ar: "تصنيف بسؤال واحد حاسم عن الشيفرة الأصلية والأذونات، مع فصل نسخ التشغيل حتى لا تنهار أبنية قديمة بتحديث يحتاج مكتبة لم تصلها.",
            en: "Classification by one decisive question about native code and permissions, with runtime versions separated so old builds never crash on an update needing a library they lack.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Expo` ثلاث طبقات: مكتبات `SDK` لميزات الجهاز، وأدوات `EAS` للبناء والتحديث، و`Expo Go` للتجربة السريعة المحدودة.",
      "المُدار يعني مشاريع أصلية مولّدة من إعداد وإضافات إعداد، لا ملفات بناء تحررها وتدمجها عند كل ترقية.",
      "`Expo Go` للتعلم والنماذج، وبناء التطوير الخاص بيئة العمل الصادقة لأي تطبيق جاد منذ أول مكتبة أصلية.",
      "التحديث الهوائي يدفع `JavaScript` فقط؛ الشيفرة الأصلية والأذونات تحتاج بناءً وإصدار متجر دائمًا.",
      "ابدأ مُدارًا وانتقل نحو العاري فقط بحاجة أصلية مسماة تعجز عنها الإضافات، ووثّق القرار ومعاييره.",
    ],
    takeawaysEn: [
      "Expo is three layers: SDK libraries for device features, EAS tooling for builds and updates, and Expo Go for limited quick trials.",
      "Managed means native projects generated from config and config plugins, not build files you edit and merge at every upgrade.",
      "Expo Go is for learning and prototypes; your own development build is the honest work environment for any serious app from the first native library.",
      "Over-the-air updates push JavaScript only; native code and permissions always need a build and store release.",
      "Start managed and move toward bare only for a named native need plugins cannot meet, documenting the decision and its criteria.",
    ],
    glossary: [
      {
        term: "Managed Workflow",
        definition: {
          ar: "سير عمل مُدار: المشاريع الأصلية تُولّد من إعدادات وإضافات إعداد بدل تحريرها يدويًا وملكيتها في المستودع.",
          en: "Managed workflow: native projects are generated from configuration and config plugins instead of hand-edited and owned in the repo.",
        },
      },
      {
        term: "Config Plugin",
        definition: {
          ar: "إضافة إعداد: دالة تعدّل الملفات الأصلية المولّدة برمجيًا أثناء `prebuild`، فتبقى التعديلات قابلة لإعادة التوليد والترقية.",
          en: "Config plugin: a function modifying generated native files programmatically during prebuild, keeping changes regenerable and upgradeable.",
        },
      },
      {
        term: "Development Build",
        definition: {
          ar: "بناء تطوير: نسخة من تطبيقك بمكتباته وإعداداته تُثبّت مرة ثم تستقبل شيفرة `JavaScript` الحية كـ`Expo Go`.",
          en: "Development build: a build of your own app with its libraries and configuration, installed once then receiving live JavaScript like Expo Go.",
        },
      },
      {
        term: "EAS Update",
        definition: {
          ar: "تحديث هوائي يدفع شيفرة `JavaScript` والأصول دون مراجعة متجر، ولا يستطيع إضافة شيفرة أصلية أو أذونات.",
          en: "Over-the-air update pushing JavaScript code and assets without store review; it cannot add native code or permissions.",
        },
      },
      {
        term: "Bare Workflow",
        definition: {
          ar: "سير عمل عارٍ: ملكية كاملة لمجلدات `ios` و`android` وتحرير يدوي لملفات البناء، بتحكم مطلق وكلفة صيانة أعلى.",
          en: "Bare workflow: full ownership of ios and android folders with hand-edited build files, absolute control at higher maintenance cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-expo-vs-bare-workflow-demo.js
// يقيّم مشروعًا مقابل معايير مكتوبة ويوصي بسير عمل.

function recommend(facts) {
  const reasons = [];
  if (facts.prototype) return { workflow: "Expo Go", reasons: ["learning/prototype only"] };
  let managedScore = 0;
  if (facts.allLibrariesHavePlugins) { managedScore += 3; reasons.push("all native features have plugins (+3)"); }
  if (!facts.hasMac && facts.cloudAllowed) { managedScore += 2; reasons.push("EAS Build removes missing Mac (+2)"); }
  if (!facts.hasNativeTeam) { managedScore += 2; reasons.push("no native team to own build files (+2)"); }
  if (facts.needsCustomNativeCode) { managedScore -= 4; reasons.push("deep custom native code (-4)"); }
  if (!facts.cloudAllowed) { managedScore -= 1; reasons.push("cloud builds restricted, use local builds (-1)"); }
  const workflow = managedScore >= 2
    ? "Managed + development build + EAS"
    : "Bare workflow (Expo libraries still usable)";
  return { workflow, managedScore, reasons };
}

const homeworkApp = {
  prototype: false, allLibrariesHavePlugins: true, hasMac: false,
  cloudAllowed: true, hasNativeTeam: false, needsCustomNativeCode: false,
};
const engineApp = {
  prototype: false, allLibrariesHavePlugins: false, hasMac: true,
  cloudAllowed: true, hasNativeTeam: true, needsCustomNativeCode: true,
};

for (const [name, facts] of [["Homework app", homeworkApp], ["Custom engine app", engineApp]]) {
  const result = recommend(facts);
  console.log(name + " -> " + result.workflow + " (score " + result.managedScore + ")");
  result.reasons.forEach((r) => console.log("  " + r));
}`,
    quiz: [
      {
        questionAr:
          "تطبيقك يعمل في `Expo Go` لكن مكتبة دفع أصلية جديدة لا تعمل فيه إطلاقًا. ما الخطوة الصحيحة؟",
        questionEn:
          "Your app runs in Expo Go but a new native payments library does not work in it at all. What is the correct step?",
        optionsAr: [
          "ترك `Expo` نهائيًا والانتقال للعاري فورًا",
          "إعادة تثبيت `Expo Go` حتى يتعرف على المكتبة",
          "بناء بناء تطوير خاص بتطبيقك يضم المكتبة، والاستمرار مُدارًا مع شيفرة حية",
          "استبدال مكتبة الدفع بحل `JavaScript` خالص مهما كانت المخاطر",
        ],
        optionsEn: [
          "Leave Expo entirely and go bare immediately",
          "Reinstall Expo Go so it recognizes the library",
          "Make a development build of your own app containing the library, staying managed with live code",
          "Replace the payments library with a pure JavaScript solution whatever the risks",
        ],
        answer: 2,
        explanationAr:
          "حدّ `Expo Go` بنيوي: حاوية ثابتة لا تحتوي مكتبتك. بناء التطوير الخاص هو البيئة الجادة الطبيعية داخل المُدار، لا سبب لهجر المنظومة.",
        explanationEn:
          "Expo Go's limit is structural: a fixed container lacking your library. Your own development build is the natural serious environment inside managed, not a reason to abandon the ecosystem.",
      },
      {
        questionAr:
          "زميل عدّل ملف `AndroidManifest.xml` المولّد يدويًا لإضافة إذن، وعمل عنده. ما الخطر ولماذا؟",
        questionEn:
          "A teammate hand-edited the generated AndroidManifest.xml to add a permission, and it worked for them. What is the danger and why?",
        optionsAr: [
          "لا خطر؛ الملفات المولّدة ملكك تحررها كما تشاء",
          "سيختفي التعديل عند أول `prebuild` نظيف أو بناء `EAS`، فيظهر العطل عند غيره؛ الصواب تعبيره في إعداد أو إضافة إعداد",
          "الخطر أن يصبح التطبيق أبطأ بسبب الإذن الإضافي",
          "سيُرفض التطبيق من المتجر لأن الملف عُدّل يدويًا",
        ],
        optionsEn: [
          "No danger; generated files are yours to edit freely",
          "The edit vanishes at the first clean prebuild or EAS build, so the failure appears for others; correctly express it in config or a config plugin",
          "The danger is the app becoming slower due to the extra permission",
          "The store will reject the app because the file was hand-edited",
        ],
        answer: 1,
        explanationAr:
          "عقد المُدار أن المولّد مشتق من الإعداد؛ التعديل اليدوي غير الموثق يضيع عند إعادة التوليد ويخلق اختلافًا بين الأجهزة. الإضافة تجعله قابلًا لإعادة الإنتاج.",
        explanationEn:
          "The managed contract is that generated output derives from config; an uncaptured manual edit is lost on regeneration and creates machine differences. A plugin makes it reproducible.",
      },
      {
        questionAr:
          "بعد الإطلاق تحتاج إصلاح منطق حساب وإضافة إذن موقع جديد. كيف يُنشران؟",
        questionEn:
          "After launch you need a calculation-logic fix and a new location permission. How does each ship?",
        optionsAr: [
          "كلاهما بتحديث هوائي واحد سريع",
          "كلاهما ببناء ومتجر لأن أي تغيير بعد الإطلاق يحتاج مراجعة",
          "المنطق ببناء جديد والإذن بتحديث هوائي",
          "المنطق الخالص بتحديث هوائي بعد اختبار قناة معاينة، والإذن الجديد ببناء وإصدار متجر مع نسخة تشغيل جديدة",
        ],
        optionsEn: [
          "Both in one quick over-the-air update",
          "Both via build and store because any post-launch change needs review",
          "Logic via new build, permission via over-the-air update",
          "Pure logic via over-the-air update after preview-channel testing; the new permission via build and store release with a new runtime version",
        ],
        answer: 3,
        explanationAr:
          "التحديث الهوائي يدفع `JavaScript` فقط؛ الأذونات والشيفرة الأصلية تحتاج بناءً ومراجعة. فصل الطبقتين ونسخ التشغيل يمنع انهيار الأبنية القديمة.",
        explanationEn:
          "Over-the-air pushes JavaScript only; permissions and native code need a build and review. Separating layers and runtime versions prevents old builds crashing.",
      },
      {
        questionAr:
          "فريق صغير بلا خبرة أصلية يختار العاري «احتياطًا لأي حاجة مستقبلية». ما التقييم الأصدق؟",
        questionEn:
          "A small team with no native experience chooses bare 'just in case for any future need'. What is the most honest assessment?",
        optionsAr: [
          "يدفع كلفة صيانة ودمج ترقيات فورية مقابل حاجة متخيلة؛ الأفضل مُدار ببناء تطوير والانتقال عند حاجة مسماة تعجز عنها الإضافات",
          "قرار حكيم دائمًا لأن التحكم المطلق لا كلفة له",
          "العاري أسرع تطويرًا للفرق الصغيرة بلا خبرة أصلية",
          "المُدار يمنع الانتقال للعاري لاحقًا منعًا نهائيًا",
        ],
        optionsEn: [
          "It pays immediate maintenance and upgrade-merge costs for an imagined need; better managed with a development build, moving when a named need defeats plugins",
          "Always wise because absolute control has no cost",
          "Bare is faster development for small teams without native experience",
          "Managed permanently forbids moving to bare later",
        ],
        answer: 0,
        explanationAr:
          "باب الخروج من المُدار مفتوح وموثق، فشراء التحكم المطلق قبل الحاجة إهدار. القرار بمعايير حالية وشرط مراجعة مسمى يحفظ السرعة والخيار معًا.",
        explanationEn:
          "The exit from managed is open and documented, so buying absolute control before the need is waste. Deciding on current criteria with a named review condition preserves both speed and option.",
      },
    ],
  },
  {
    slug: "react-native-core-components",
    titleAr:
      "المكوّنات الأساسية (`Core Components`): `View` و`Text` و`Image` و`Pressable` و`ScrollView` و`SafeArea` بوعي منصات وإمكانية وصول",
    titleEn:
      "Core components: View, Text, Image, Pressable, ScrollView and SafeArea with platform and accessibility awareness",
    summaryAr:
      "مفردات الواجهة الأولى في `React Native` قليلة عمدًا: ‏`View` للحاويات والتخطيط، و`Text` وحده للنصوص المتداخلة القابلة للوراثة الأسلوبية، و`Image` للصور المحلية والشبكية بأبعاد يجب حجزها، و`Pressable` لمناطق اللمس بحالاتها وإمكانية وصولها، و`ScrollView` للتمرير البسيط الذي يرسم كل أبنائه دفعة واحدة، ومناطق الأمان (`SafeArea`) التي تحمي محتواك من النتوءات وأشرطة النظام. الدرس يبني إتقانًا عمليًا لكل مكوّن: خصائصه الحاسمة، وفروق سلوكه بين `iOS` و`Android`، وأخطاؤه الشائعة عند القادمين من الويب، وخصائص إمكانية الوصول (`accessibilityRole` و`accessibilityLabel` و`accessibilityState`) بوصفها جزءًا من تعريف المكوّن لا زينة لاحقة. بنهايته تبني شاشة بطاقة كاملة قابلة للمس والقراءة بقارئ شاشة على المنصتين، وتعرف متى تتجاوز هذه الأساسيات إلى قوائم افتراضية ومكوّنات مجتمع متخصصة في الدروس اللاحقة، مع عادة اختبار كل شاشة على المنصتين وبقارئ شاشة منذ أول يوم لا عند اقتراب الإطلاق.",
    summaryEn:
      "React Native's first UI vocabulary is deliberately small: View for containers and layout, Text alone for nestable strings with style inheritance, Image for local and network pictures whose dimensions must be reserved, Pressable for touch areas with their states and accessibility, ScrollView for simple scrolling that renders all its children at once, and safe areas protecting your content from notches and system bars. This lesson builds practical mastery of each component: its decisive props, behavior differences between iOS and Android, common errors from web arrivals, and accessibility props (accessibilityRole, accessibilityLabel, accessibilityState) as part of a component's definition, not later decoration. By its end you build a complete card screen tappable and readable by screen reader on both platforms, and know when to move beyond these basics to virtualized lists and specialized community components in later lessons.",
    duration: "130 دقيقة",
    source: "https://reactnative.dev/docs/components-and-apis",
    prerequisitesAr: [
      "الدرسان السابقان: النموذج الذهني للعروض الأصلية، وقرار `Expo` وسير العمل الذي ستشغّل عليه أمثلتك.",
      "مكوّنات `React` الدالية والخصائص المكتوبة بـ`TypeScript` من دورتيهما؛ هنا تطبّقها على أوراق أصلية لا عناصر ويب.",
      "جهاز أو محاكٍ واحد على الأقل للتجربة باللمس، وقارئ شاشة مفعّل مرة واحدة على الأقل لتسمع ما تبنيه.",
    ],
    prerequisitesEn: [
      "The two previous lessons: the native-views mental model, and the Expo workflow decision you will run examples on.",
      "React function components and TypeScript-typed props from their courses; here you apply them to native leaves, not web elements.",
      "At least one device or simulator for touch experimentation, and a screen reader enabled at least once to hear what you build.",
    ],
    objectivesAr: [
      "استخدام `View` و`Text` و`Image` و`Pressable` و`ScrollView` كلٌّ في دوره، بخصائصها الحاسمة لا بحفظ قوائمها كاملة.",
      "تجنّب أخطاء الويب المنقولة: نص عارٍ خارج `Text`، وصورة شبكية بلا أبعاد، ولمس بلا حالة ضغط أو وصف وصول.",
      "تطبيق مناطق الأمان (`SafeArea`) بحيث لا يختفي محتوى تحت نتوء أو شريط نظام على أي جهاز.",
      "تعريف إمكانية الوصول لكل عنصر تفاعلي: دور ووصف وحالة، ومنطقة لمس لا تقل عن `44`–`48` نقطة.",
      "الحكم متى يكفي `ScrollView` ومتى يصبح رسم كل الأبناء دفعة واحدة خطر أداء يستدعي قائمة افتراضية.",
    ],
    objectivesEn: [
      "Use View, Text, Image, Pressable and ScrollView each in its role, by their decisive props rather than memorizing full lists.",
      "Avoid transplanted web errors: raw text outside Text, network images without dimensions, touch without pressed state or accessibility label.",
      "Apply safe areas so no content hides under a notch or system bar on any device.",
      "Define accessibility for every interactive element: role, label and state, with a touch target of at least 44–48 points.",
      "Judge when ScrollView suffices and when rendering all children at once becomes a performance risk demanding a virtualized list.",
    ],
    explanationAr: [
      "ابدأ بـ`View`: حاوية التخطيط الأساسية، تقابل `UIView` و`android.view.View`، لا ترسم نصًا ولا تستجيب للمس بذاتها، لكنها تحمل الخلفية والحدود والظل والتحويلات وترتيب الأبناء بـ`Flexbox`. كل شاشة شجرة `View` متداخلة في جوهرها. أما `Text` فهو وحده صاحب الحروف: يعرض سلاسل، ويتداخل داخل نفسه لتنسيق أجزاء من جملة بأنماط مختلفة، وهو المكان الوحيد الذي تعمل فيه وراثة الأنماط — نص داخلي يرث لون أبيه وحجمه ما لم يغيّرهما — لأن النص الأصلي الواحد يُرسم كتلة واحدة. خصائصه الحاسمة: ‏`numberOfLines` لقصّ العناوين الطويلة بعلامة حذف، و`ellipsizeMode` لموضع القص، و`selectable` حين يجب أن ينسخ المستخدم النص. ونصيحة بنيوية: عرّف مكوّنات نص دلالية خاصة بك — عنوان، متن، تسمية — بأنماط موحدة، بدل نثر أحجام خطوط عشوائية في كل شاشة تتفكك عند أول إعادة تصميم.",
      "الصورة (`Image`) تبدو بسيطة وتخفي فخين. الأول الأبعاد: صورة محلية مستوردة يعرف النظام أبعادها من الملف، أما صورة شبكية (`source={{ uri }}`) فلا يعرف حجمها قبل التحميل، فإن لم تحجز لها عرضًا وارتفاعًا أو نسبة أبعاد (`aspectRatio`) قفز التخطيط حولها عند وصولها واهتزت الشاشة تحت إصبع المستخدم. الثاني الأداء والذاكرة: صورة بعرض أربعة آلاف بكسل تُعرض في بطاقة صغيرة تُفكّ كاملة في الذاكرة إن لم تطلب من الخادم نسخة مصغرة، فاطلب مقاس العرض من خدمة الصور أو استخدم مكتبة صور حديثة مثل `expo-image` بالتخزين المؤقت والتحميل التدريجي. وخاصية `resizeMode` (`cover` و`contain` و`stretch`) تحدد كيف تملأ الصورة إطارها، و`accessibilityLabel` يصفها لقارئ الشاشة أو يخفيها إن كانت زخرفية بحتة — صورة زخرفية تُقرأ بصوت عالٍ ضجيج يعاقب مستخدمي إمكانية الوصول.",
      "اللمس مملكته `Pressable`: منطقة تفاعل تعرف حالات الضغط والتعطيل والتركيز، وتمنحك دالة نمط تستقبل `pressed` فتغيّر المظهر أثناء اللمس، وخاصية `hitSlop` توسّع منطقة اللمس دون تكبير المرئي، و`android_ripple` لتموّج `Android` الأصلي. هو البديل الحديث عن عائلة `TouchableOpacity` و`Button` المحدود، فاستخدمه افتراضيًا. لكن `Pressable` بلا تعريف وصول زرٌّ أعمى: أضف دائمًا `accessibilityRole` (`button` أو `checkbox` أو `link`)، و`accessibilityLabel` يصف الفعل لا الشكل، و`accessibilityState` للحالات كالتعطيل والتحديد، واجعل منطقة اللمس `44` نقطة على الأقل في `iOS` و`48` في `Android` وفق إرشادات المنصتين. **إمكانية الوصول ليست مرحلة لاحقة**؛ مكوّن تفاعلي بلا دور ووصف ناقص التعريف كدالة بلا أنواع في مشروع صارم، وستدفع كلفة إصلاحه مضاعفة إن أجّلته.",
      "أخيرًا التمرير والأمان. ‏`ScrollView` حاوية تمرير بسيطة ترسم **كل** أبنائها فورًا مهما كثروا؛ ممتازة لشاشة إعدادات أو مقال أو نموذج من عشرات العناصر، وكارثة لقائمة ألف عنصر لأنها تبني ألف عرض أصلي في الذاكرة دفعة واحدة — هناك تأتي القوائم الافتراضية في الدرس الخامس. خصائصها الحاسمة: `horizontal` للتمرير الأفقي، و`contentContainerStyle` لأنماط المحتوى الداخلي لا الحاوية، و`keyboardShouldPersistTaps` حتى لا تبتلع أول لمسة لإغلاق لوحة المفاتيح في النماذج. ومناطق الأمان: الهواتف الحديثة بنتوءات وجزر وكاميرات مثقوبة وأشرطة إيماءات، فمحتوى يبدأ من أعلى الشاشة حرفيًا قد يختفي تحت النتوء. الحل الحديث مكتبة `react-native-safe-area-context` بمكوّن `SafeAreaView` أو خطاف `useSafeAreaInsets` يعطيك الحواف الآمنة أرقامًا تطبّقها كحشوة حيث تشاء، وهو أدق من `SafeAreaView` المدمج القديم المحدود بـ`iOS`. صمّم كل شاشة واعية بحوافها من أول سطر.",
    ],
    explanationEn: [
      "Start with View: the basic layout container, corresponding to UIView and android.view.View, drawing no text and answering no touch by itself, but carrying background, borders, shadow, transforms and Flexbox arrangement of children. Every screen is essentially a nested View tree. Text alone owns glyphs: it displays strings, nests inside itself to format parts of a sentence differently, and is the only place style inheritance works—inner text inherits its parent's color and size unless overridden—because one native text draws as a single block. Its decisive props: numberOfLines to truncate long titles with an ellipsis, ellipsizeMode for truncation position, and selectable when users must copy text. A structural tip: define your own semantic text components—heading, body, caption—with unified styles, instead of scattering random font sizes across screens that fall apart at the first redesign.",
      "Image looks simple and hides two traps. First, dimensions: a locally imported image's size is known from the file, but a network image (source={{ uri }}) has unknown size before loading, so unless you reserve width and height or an aspectRatio, layout jumps around it on arrival and the screen shakes under the user's finger. Second, performance and memory: a four-thousand-pixel-wide image shown in a small card decodes fully in memory unless you request a resized version from the server, so ask the image service for display size or use a modern image library like expo-image with caching and progressive loading. The resizeMode prop (cover, contain, stretch) decides how the image fills its frame, and accessibilityLabel describes it to the screen reader or hides it if purely decorative—a decorative image read aloud is noise punishing accessibility users.",
      "Touch is Pressable's kingdom: an interaction area knowing pressed, disabled and focused states, giving you a style function receiving pressed to change appearance during touch, hitSlop to expand the touch area without enlarging the visual, and android_ripple for Android's native ripple. It is the modern replacement for the TouchableOpacity family and the limited Button, so use it by default. But a Pressable without accessibility definition is a blind button: always add accessibilityRole (button, checkbox or link), an accessibilityLabel describing the action not the shape, accessibilityState for states like disabled and checked, and make the touch target at least 44 points on iOS and 48 on Android per platform guidelines. **Accessibility is not a later phase**; an interactive component without role and label is incompletely defined like an untyped function in a strict project, and retrofitting it costs multiples.",
      "Finally scrolling and safety. ScrollView is a simple scroll container rendering **all** its children immediately however many; excellent for a settings screen, article or form of dozens of elements, and a disaster for a thousand-item list because it builds a thousand native views in memory at once—virtualized lists arrive in lesson five. Its decisive props: horizontal for sideways scrolling, contentContainerStyle for inner content styles rather than the container, and keyboardShouldPersistTaps so the first tap is not swallowed closing the keyboard in forms. And safe areas: modern phones have notches, islands, punch-hole cameras and gesture bars, so content starting literally at the screen top may hide under the notch. The modern solution is react-native-safe-area-context with its SafeAreaView component or useSafeAreaInsets hook giving safe edges as numbers you apply as padding where you wish, more precise than the old built-in SafeAreaView limited to iOS. Design every screen aware of its edges from the first line.",
    ],
    sections: [
      {
        title: {
          ar: "بطاقة كاملة بالمكوّنات الخمسة ومنطقة أمان",
          en: "A complete card with the five components and a safe area",
        },
        paragraphs: {
          ar: [
            "المثال التالي يجمع الدرس كله في شاشة واحدة: منطقة أمان تحمي الأعلى، و`ScrollView` لمحتوى قصير معروف العدد، وبطاقة فيها صورة شبكية محجوزة الأبعاد بنسبة أبعاد، ونصوص متداخلة الوراثة، وزر `Pressable` كامل تعريف الوصول. اقرأه بوصفه قالب شاشاتك الأولى: كل قرار فيه مقصود. الصورة بنسبة `16/9` لا تقفز، والعنوان مقصوص بسطرين كحد أقصى حتى لا تكسر عناوين طويلة التخطيط، والزر بارتفاع `48` وحالة ضغط مرئية وتموّج `Android`، ووصفه لقارئ الشاشة يصف الفعل والنتيجة لا كلمة «زر» المجردة. لاحظ أيضًا أن الأنماط كلها في `StyleSheet.create` أسفل المكوّن، عادة سنرسّخها في الدرس التالي، وأن لا سلسلة نصية واحدة تعيش خارج `Text`.",
            "جرّب المثال على المنصتين ولاحظ الفروق الصادقة: ظل البطاقة في `iOS` مقابل ارتفاع `elevation` في `Android`، وتموّج اللمس الأصلي مقابل خفض العتامة، وخطوط النظام المختلفة. هذه الفروق ليست عيوبًا تخفيها بل طبيعة العروض الأصلية التي اخترتها في الدرس الأول؛ مهمتك أن يبدو التطبيق طبيعيًا على كل منصة لا متطابقًا قسرًا. وحين تشغّل قارئ الشاشة وتتنقل بالمسح، يجب أن تسمع ترتيبًا منطقيًا: العنوان، ثم الوصف، ثم الزر بفعله وحالته. إن سمعت ضجيجًا أو عناصر صامتة، فالتعريف ناقص مهما بدت الشاشة جميلة للعين المبصرة.",
          ],
          en: [
            "The following example gathers the whole lesson in one screen: a safe area protecting the top, a ScrollView for short known-count content, and a card with a dimension-reserved network image via aspect ratio, nested inheriting text, and a Pressable button with complete accessibility definition. Read it as your first screens' template: every decision is deliberate. The 16/9 image never jumps, the title truncates at two lines so long titles cannot break layout, the button is 48 high with visible pressed state and Android ripple, and its screen-reader label describes action and result, not the bare word 'button'. Note too that all styles live in StyleSheet.create below the component—a habit lesson four cements—and not one string lives outside Text.",
            "Run the example on both platforms and observe honest differences: card shadow on iOS versus elevation on Android, native touch ripple versus opacity dip, different system fonts. These differences are not flaws to hide but the nature of native views you chose in lesson one; your job is an app feeling natural on each platform, not forcibly identical. When you enable the screen reader and swipe through, you should hear a logical order: title, description, then the button with its action and state. If you hear noise or silent elements, the definition is incomplete however beautiful the screen looks to a sighted eye.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CourseCardProps = {
  title: string;
  lessonsDone: number;
  lessonsTotal: number;
  coverUri: string;
  onContinue: () => void;
};

export function CourseScreen(props: CourseCardProps) {
  const { title, lessonsDone, lessonsTotal, coverUri, onContinue } = props;
  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Image
            source={{ uri: coverUri }}
            style={styles.cover}
            resizeMode="cover"
            accessibilityLabel={"Cover image for " + title}
          />
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <Text style={styles.meta}>
            Progress: <Text style={styles.metaStrong}>{lessonsDone}</Text>
            {" of " + lessonsTotal + " lessons"}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={"Continue " + title}
            onPress={onContinue}
            android_ripple={{ color: "#1e40af" }}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonText}>Continue learning</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  content: { padding: 16, gap: 16 },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    elevation: 3,
    shadowColor: "#0f172a",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  cover: { width: "100%", aspectRatio: 16 / 9, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: "700", color: "#14213d" },
  meta: { fontSize: 15, color: "#475569" },
  metaStrong: { fontWeight: "700", color: "#14213d" },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#2563eb",
  },
  pressed: { opacity: 0.85 },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});`,
          explanation: {
            ar: "شاشة آمنة الحواف قابلة للتمرير القصير، بطاقتها بصورة محجوزة النسبة ونص متداخل الوراثة وزر لمس كامل الوصول والتموّج والضغط المرئي.",
            en: "A safe-edged screen with short scrolling; its card has an aspect-reserved image, nested inheriting text, and a touch button with full accessibility, ripple and visible press.",
          },
          expectedOutput:
            "A card clear of notch and gesture bar on both platforms; screen reader announces title, progress, then a Continue button.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر بقارئ الشاشة من أول شاشة",
            en: "Tip: test with a screen reader from the first screen",
          },
          body: {
            ar: "فعّل `VoiceOver` أو `TalkBack` خمس دقائق أسبوعيًا وتنقّل في شاشاتك بالمسح فقط. ستكتشف أزرارًا صامتة وترتيب قراءة عبثيًا وصورًا زخرفية صاخبة، وهي عيوب لا تراها العين أبدًا وتصلّحها بسطر خاصية واحد حين تُكتشف مبكرًا.",
            en: "Enable VoiceOver or TalkBack for five minutes weekly and swipe through your screens. You will discover silent buttons, absurd reading order and noisy decorative images—flaws the eye never sees, each fixed by one prop line when caught early.",
          },
        },
      },
      {
        title: {
          ar: "فروق المنصات التي ستصادفها فعلًا وكيف تتعامل معها",
          en: "Platform differences you will actually meet and how to handle them",
        },
        paragraphs: {
          ar: [
            "العروض الأصلية تعني فروقًا أصلية، وأشهرها عمليًا أربعة. الظل: ‏`iOS` يفهم خصائص `shadow*`، و`Android` يفهم `elevation` ويتجاهل الظل غالبًا، فعرّف الاثنين معًا كما في المثال السابق. التموّج: ‏`Android` يتوقع تموّجًا عند اللمس (`android_ripple`)، و`iOS` يتوقع تغير عتامة أو لون، و`Pressable` يمنحك الاثنين. الخطوط: خط نظام كل منصة مختلف، وأوزان الخطوط المخصصة تحتاج ملفات لكل وزن وتسجيلًا صحيحًا وإلا سقطت لافتراضي صامت. مناطق الأمان والأشرطة: نتوءات وجزر في جهة، وكاميرات مثقوبة وأشرطة إيماءات متنوعة في أخرى، و`safe-area-context` يوحّد التعامل أرقامًا. القاعدة: **اختبر على المنصتين من أول أسبوع**، فاكتشاف فرق في شاشة واحدة رخيص، واكتشافه في أربعين شاشة قبل الإطلاق كارثة جدولة.",
            "وحين تحتاج سلوكًا مختلفًا فعلًا، أدواتك مرتبة من الأخف: خاصية `Platform.OS` لشرط صغير داخل مكوّن، و`Platform.select` لاختيار قيمة بحسب المنصة، وملفات بلاحقة منصة (`Card.ios.tsx` و`Card.android.tsx`) حين يختلف مكوّن كامل، يختار المجمّع (`Metro`) المناسب تلقائيًا. لا تفرّع شيفرتك كلها بلا داعٍ؛ أغلب الشاشات مشتركة، والتفرع الزائد يضاعف الصيانة والاختبار. اسأل أولًا: هل الفرق حقيقي يلاحظه مستخدم المنصة ويتوقعه، أم تفضيل ذوقي عندي؟ الأول يُحترم، والثاني يُوحّد. بهذا الميزان تبدو أصليًا دون أن تبني تطبيقين متنكرين في مستودع واحد.",
          ],
          en: [
            "Native views mean native differences, and the practically famous ones are four. Shadow: iOS understands shadow* props, Android understands elevation and mostly ignores shadow, so define both together as in the previous example. Ripple: Android expects touch ripple (android_ripple), iOS expects opacity or color change, and Pressable gives you both. Fonts: each platform's system font differs, and custom font weights need a file per weight registered correctly or they silently fall back to default. Safe areas and bars: notches and islands on one side, punch-hole cameras and varied gesture bars on the other, with safe-area-context unifying handling as numbers. The rule: **test on both platforms from week one**; discovering a difference on one screen is cheap, discovering it across forty screens before launch is a scheduling disaster.",
            "When you truly need different behavior, your tools order from lightest: Platform.OS for a small condition inside a component, Platform.select to pick a value per platform, and platform-suffixed files (Card.ios.tsx and Card.android.tsx) when a whole component differs, with the Metro bundler choosing automatically. Do not fork all your code needlessly; most screens are shared, and excess forking doubles maintenance and testing. Ask first: is the difference real, noticed and expected by that platform's users, or my taste preference? Respect the first, unify the second. With that balance you look native without building two apps disguised in one repository.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Platform, Pressable, StyleSheet, Text } from "react-native";

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, disabled }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled === true }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: "#1e40af" }}
      style={({ pressed }) => [
        styles.button,
        pressed && Platform.OS === "ios" && styles.pressedIos,
        disabled === true && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Platform.select({ ios: 48, android: 52, default: 48 }),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Platform.select({ ios: 12, android: 10, default: 12 }),
    backgroundColor: "#2563eb",
    paddingHorizontal: 20,
  },
  pressedIos: { opacity: 0.85 },
  disabled: { backgroundColor: "#94a3b8" },
  label: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});`,
          explanation: {
            ar: "زر واحد يحترم المنصتين: تموّج لـ`Android`، وعتامة ضغط لـ`iOS`، وأبعاد مختارة بـ`Platform.select`، وحالة تعطيل معلنة لقارئ الشاشة.",
            en: "One button respecting both platforms: ripple for Android, press opacity for iOS, dimensions chosen via Platform.select, and disabled state announced to screen readers.",
          },
          expectedOutput:
            "Native-feeling press feedback on each platform from a single shared component, with disabled state spoken correctly.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `Button` المدمج محدود عمدًا",
            en: "Note: the built-in Button is deliberately limited",
          },
          body: {
            ar: "مكوّن `Button` الأساسي مظهره أصلي لكن تخصيصه شبه معدوم ولا يقبل أبناء أو أنماطًا غنية. استخدمه للنماذج السريعة فقط، وابنِ أزرار منتجك بـ`Pressable` حتى تملك الحالات وإمكانية الوصول والمظهر معًا.",
            en: "The basic Button component looks native but is almost uncustomizable and accepts no children or rich styles. Use it for quick prototypes only, and build product buttons with Pressable so you own states, accessibility and appearance together.",
          },
        },
      },
      {
        title: {
          ar: "متى يكفي `ScrollView` ومتى يخونك؟",
          en: "When does ScrollView suffice and when does it betray you?",
        },
        paragraphs: {
          ar: [
            "قاعدة القرار بسيطة وحاسمة: ‏`ScrollView` يرسم كل أبنائه فورًا، فهو مناسب حين تعرف العدد مسبقًا وهو صغير — شاشة إعدادات، نموذج، مقال، صفحة تفاصيل — وخطير حين العدد مجهول أو كبير أو قادم من خادم بلا سقف. ألف بطاقة في `ScrollView` تعني ألف شجرة عروض أصلية تُبنى عند الفتح وتسكن الذاكرة، فإقلاع بطيء وتمرير متقطع وربما قتل نظام للعملية على أجهزة ضعيفة. القوائم الافتراضية (`FlatList` وأخواتها، درس خامس كامل) ترسم فقط ما يظهر على الشاشة وتعيد تدوير الخلايا، فتتحمل آلاف العناصر. الخطأ الشائع أن تبدأ بـ`ScrollView` لأنه أسهل ثم تنمو القائمة بصمت حتى تنهار الشاشة في الإنتاج؛ اسأل من أول يوم: ما أقصى عدد واقعي هنا، ومن يتحكم به؟",
            "وحين يكون `ScrollView` هو الصواب، أتقن تفاصيله: أنماط المحتوى في `contentContainerStyle` لا `style`، وحشوة سفلية تراعي شريط الإيماءات ولوحة المفاتيح، و`keyboardShouldPersistTaps` بقيمة `handled` في النماذج حتى تعمل الأزرار من أول لمسة واللوحة مفتوحة، و`refreshControl` للسحب للتحديث حين يناسب المحتوى. وتذكّر أن تمريرًا عموديًا داخل تمرير عمودي آخر وصفة صراع إيماءات؛ صمّم الشاشة بمحور تمرير رئيسي واحد، واجعل الأقسام الأفقية (`horizontal`) استثناءً واعيًا كصف بطاقات. الجدول التالي يلخص قرار المكوّن بحسب شكل المحتوى، وهو مرجعك السريع قبل بناء أي شاشة جديدة في هذه الوحدة وما بعدها.",
          ],
          en: [
            "The decision rule is simple and decisive: ScrollView renders all its children immediately, so it suits known small counts—a settings screen, form, article, details page—and is dangerous when count is unknown, large or server-fed without a ceiling. A thousand cards in a ScrollView means a thousand native view trees built at open and resident in memory: slow startup, stuttery scrolling, possibly the system killing the process on weak devices. Virtualized lists (FlatList and siblings, a full lesson five) render only what is on screen and recycle cells, bearing thousands of items. The common error is starting with ScrollView because it is easier, then the list silently grows until the screen collapses in production; ask from day one: what is the realistic maximum count here, and who controls it?",
            "When ScrollView is right, master its details: content styles in contentContainerStyle not style, bottom padding respecting the gesture bar and keyboard, keyboardShouldPersistTaps set to handled in forms so buttons work on first tap with the keyboard open, and refreshControl for pull-to-refresh when content suits it. Remember vertical scrolling inside another vertical scroll is a gesture-conflict recipe; design the screen with one main scroll axis, making horizontal sections a conscious exception like a card row. The table summarizes component choice by content shape, your quick reference before building any new screen in this unit and beyond.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

type SettingsSection = { id: string; title: string; body: string };

export function SettingsScreen({ sections }: { sections: SettingsSection[] }) {
  const [refreshing, setRefreshing] = useState(false);

  async function onRefresh() {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setRefreshing(false);
  }

  // عدد معروف صغير: ScrollView الأداة الصحيحة هنا.
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {sections.map((section) => (
        <View key={section.id} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionBody}>{section.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  section: { backgroundColor: "#ffffff", borderRadius: 14, padding: 16, gap: 6 },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: "#14213d" },
  sectionBody: { fontSize: 15, lineHeight: 22, color: "#475569" },
});`,
          explanation: {
            ar: "أقسام إعدادات معدودة معروفة: تمرير بسيط بأنماط محتوى صحيحة، وسحب للتحديث، ولمسات لا تبتلعها لوحة المفاتيح.",
            en: "Counted known settings sections: simple scrolling with correct content styles, pull-to-refresh, and taps not swallowed by the keyboard.",
          },
          expectedOutput:
            "Smooth settings scrolling with pull-to-refresh; if sections grew to hundreds from a server, this must migrate to FlatList.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي مكوّن لأي شكل محتوى؟",
            en: "Decision table: which component for which content shape?",
          },
          headers: {
            ar: ["شكل المحتوى", "المكوّن", "السبب", "تحذير"],
            en: ["Content shape", "Component", "Reason", "Warning"],
          },
          rows: [
            {
              cellsAr: [
                "نص أو جملة منسقة جزئيًا",
                "`Text` متداخل",
                "وراثة أنماط ورسم كتلة واحدة",
                "لا نص عاريًا خارج `Text` أبدًا",
              ],
              cellsEn: [
                "Text or partially formatted sentence",
                "Nested Text",
                "Style inheritance, one-block drawing",
                "Never raw text outside Text",
              ],
            },
            {
              cellsAr: [
                "فعل لمسي رئيسي أو ثانوي",
                "`Pressable`",
                "حالات ضغط وتعطيل ووصول كامل",
                "منطقة لمس `44`–`48` على الأقل",
              ],
              cellsEn: [
                "Primary or secondary touch action",
                "Pressable",
                "Pressed/disabled states, full accessibility",
                "Touch target at least 44–48",
              ],
            },
            {
              cellsAr: [
                "صورة شبكية في بطاقة",
                "`Image` بنسبة أبعاد محجوزة",
                "لا قفز تخطيط عند التحميل",
                "اطلب مقاس العرض لا الأصل الضخم",
              ],
              cellsEn: [
                "Network image in a card",
                "Image with reserved aspect ratio",
                "No layout jump on load",
                "Request display size, not the huge original",
              ],
            },
            {
              cellsAr: [
                "محتوى قصير معروف العدد",
                "`ScrollView`",
                "بساطة وتحكم كامل بالتخطيط",
                "يرسم كل الأبناء فورًا مهما كثروا",
              ],
              cellsEn: [
                "Short known-count content",
                "ScrollView",
                "Simplicity and full layout control",
                "Renders all children immediately, however many",
              ],
            },
            {
              cellsAr: [
                "قائمة طويلة أو خادمية بلا سقف",
                "`FlatList` (الدرس الخامس)",
                "افتراضية ترسم الظاهر فقط وتدوّر",
                "لا تبدأ بـ`ScrollView` وتنتظر النمو",
              ],
              cellsEn: [
                "Long or uncapped server list",
                "FlatList (lesson five)",
                "Virtualization renders visible only, recycles",
                "Do not start with ScrollView awaiting growth",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تمرير داخل تمرير على المحور نفسه",
            en: "Warning: scrolling inside scrolling on the same axis",
          },
          body: {
            ar: "‏`ScrollView` عمودي داخل آخر عمودي يتصارع على الإيماءة فيتجمد أحدهما أو يقفز. اجعل للشاشة محور تمرير رئيسيًا واحدًا، واستخدم الأقسام الأفقية أو القوائم بأقسام (`SectionList`) بدل التعشيش المتصارع.",
            en: "A vertical ScrollView inside another vertical one fights over the gesture, freezing or jumping. Give the screen one main scroll axis, and use horizontal sections or SectionList instead of conflicting nesting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "صورة شبكية بلا أبعاد محجوزة تقفز بالتخطيط",
          en: "Network image without reserved dimensions jumps the layout",
        },
        body: {
          ar: "صورة بلا عرض وارتفاع أو `aspectRatio` تبدأ بارتفاع صفر ثم تدفع المحتوى عند تحميلها، فيتحرك الزر تحت إصبع المستخدم. احجز المساحة دائمًا، واعرض خلفية نائبة حتى تصل الصورة.",
          en: "An image without width/height or aspectRatio starts at zero height then shoves content when it loads, moving the button under the user's finger. Always reserve space, with a placeholder background until the image arrives.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "منطقة لمس صغيرة أو صامتة لقارئ الشاشة",
          en: "Touch target too small or silent to screen readers",
        },
        body: {
          ar: "أيقونة بلا وصف وبحجم `24` نقطة فشل مزدوج: إصبع يخطئها وقارئ شاشة يجهلها. كبّر المنطقة بـ`hitSlop` أو حشوة حتى `44`–`48`، وأضف دورًا ووصف فعل وحالة لكل عنصر تفاعلي.",
          en: "An icon without a label at 24 points is a double failure: fingers miss it and screen readers ignore it. Enlarge via hitSlop or padding to 44–48, and add role, action label and state to every interactive element.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "محتوى يختفي تحت النتوء أو شريط الإيماءات",
          en: "Content hiding under the notch or gesture bar",
        },
        body: {
          ar: "شاشة بلا مناطق أمان قد تبدو سليمة على محاكيك وتختفي عناوينها أو أزرارها السفلية على أجهزة حقيقية متنوعة. طبّق `safe-area-context` من أول شاشة، واختبر على جهاز بنتوء وآخر بلا.",
          en: "A screen without safe areas may look fine on your simulator while its titles or bottom buttons hide on varied real devices. Apply safe-area-context from the first screen, and test on a notched and a notchless device.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة درس كاملة الوصول على المنصتين",
          en: "Exercise 1: a lesson card with complete accessibility on both platforms",
        },
        prompt: {
          ar: "ابنِ بطاقة درس فيها صورة غلاف شبكية وعنوان طويل محتمل وسطر تقدم وزر إكمال قابل للتبديل، بحيث تعمل باللمس وقارئ الشاشة على `iOS` و`Android` دون قفز تخطيط.",
          en: "Build a lesson card with a network cover image, a potentially long title, a progress line and a toggleable completion button, working by touch and screen reader on iOS and Android without layout jump.",
        },
        requirements: {
          ar: [
            "الصورة بنسبة أبعاد محجوزة ووصف وصول أو إخفاء زخرفي مبرر.",
            "العنوان مقصوص بسطرين، والتقدم نص متداخل الوراثة لا سلاسل مبعثرة.",
            "الزر `Pressable` بدور وحالة معلنة ومنطقة لمس `48` وتموّج `Android` وعتامة `iOS`.",
          ],
          en: [
            "Image with reserved aspect ratio and an accessibility label or justified decorative hiding.",
            "Title truncated at two lines; progress as nested inheriting text, not scattered strings.",
            "Button as Pressable with role, announced state, 48 touch target, Android ripple and iOS opacity.",
          ],
        },
        hint: {
          ar: "ابدأ من قالب القسم الأول وعدّل الدلالات: زر الإكمال خانة اختيار بحالة `checked` لا زر عادي، لأن قارئ الشاشة يجب أن يعلن الحالة لا الفعل فقط.",
          en: "Start from the first section's template and adjust semantics: the completion toggle is a checkbox with checked state, not a plain button, because the screen reader must announce state, not only action.",
        },
        solution: {
          language: "tsx",
          code: `import { Image, Platform, Pressable, StyleSheet, Text, View } from "react-native";

type LessonCardProps = {
  title: string;
  coverUri: string;
  done: number;
  total: number;
  completed: boolean;
  onToggle: () => void;
};

export function LessonCard(props: LessonCardProps) {
  const { title, coverUri, done, total, completed, onToggle } = props;
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: coverUri }}
        style={styles.cover}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
        accessibilityLabel={"Cover for " + title}
      />
      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>
      <Text style={styles.meta}>
        <Text style={styles.metaStrong}>{done}</Text>
        {" of " + total + " exercises done"}
      </Text>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={title}
        accessibilityState={{ checked: completed }}
        onPress={onToggle}
        android_ripple={{ color: "#bfdbfe" }}
        style={({ pressed }) => [
          styles.toggle,
          pressed && Platform.OS === "ios" && styles.pressed,
        ]}
      >
        <Text style={styles.toggleText}>
          {completed ? "Completed" : "Mark complete"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    elevation: 3,
    shadowColor: "#0f172a",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  cover: { width: "100%", aspectRatio: 16 / 9, borderRadius: 12, backgroundColor: "#e2e8f0" },
  title: { fontSize: 18, fontWeight: "700", color: "#14213d" },
  meta: { fontSize: 15, color: "#475569" },
  metaStrong: { fontWeight: "700", color: "#14213d" },
  toggle: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#e8eefc",
  },
  pressed: { opacity: 0.8 },
  toggleText: { fontSize: 15, fontWeight: "600", color: "#1d4ed8" },
});`,
          explanation: {
            ar: "بطاقة محجوزة الصورة مقصوصة العنوان متداخلة النص، وزرها خانة اختيار معلنة الحالة بلمس مريح وسلوك أصلي على كل منصة.",
            en: "A card with reserved image, truncated title and nested text; its toggle is a checkbox with announced state, comfortable touch and native behavior per platform.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تدقيق إمكانية وصول لشاشة قائمة",
          en: "Exercise 2: accessibility audit of an existing screen",
        },
        prompt: {
          ar: "شاشة فيها أيقونة إغلاق صغيرة بلا وصف، وصورة زخرفية تُقرأ بصوت عالٍ، وزر معطّل يبدو مفعّلًا لقارئ الشاشة. اكتب الإصلاحات الثلاثة شيفرةً وبرّر كلًا.",
          en: "A screen has a small unlabeled close icon, a decorative image read aloud, and a disabled button that sounds enabled to the screen reader. Write the three fixes as code and justify each.",
        },
        requirements: {
          ar: [
            "أيقونة الإغلاق: دور زر ووصف فعل و`hitSlop` يكبّر اللمس دون تكبير الرسم.",
            "الصورة الزخرفية: إخفاء من شجرة الوصول حتى لا تضجّ على مستخدمي قارئ الشاشة.",
            "الزر المعطّل: `accessibilityState` يعلن التعطيل ومظهر بصري مطابق للحالة.",
          ],
          en: [
            "Close icon: button role, action label and hitSlop enlarging touch without enlarging the drawing.",
            "Decorative image: hidden from the accessibility tree so it does not noise screen-reader users.",
            "Disabled button: accessibilityState announcing disabled, with visual appearance matching the state.",
          ],
        },
        hint: {
          ar: "فكّر في شجرة الوصول كواجهة موازية كاملة: كل ما يراه المبصر يجب أن يسمعه قارئ الشاشة بمعناه، وكل ما لا معنى له يجب ألا يُسمع أصلًا.",
          en: "Think of the accessibility tree as a complete parallel interface: everything sighted users see, screen readers must hear with its meaning, and everything meaningless must not be heard at all.",
        },
        solution: {
          language: "tsx",
          code: `import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type HeaderProps = {
  onClose: () => void;
  canSave: boolean;
  onSave: () => void;
};

export function SheetHeader({ onClose, canSave, onSave }: HeaderProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close"
        hitSlop={12}
        onPress={onClose}
        style={styles.iconButton}
      >
        <Text style={styles.iconText}>×</Text>
      </Pressable>
      <Image
        source={require("./decorative-wave.png")}
        style={styles.decoration}
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Save changes"
        accessibilityState={{ disabled: !canSave }}
        disabled={!canSave}
        onPress={onSave}
        style={[styles.save, !canSave && styles.saveDisabled]}
      >
        <Text style={styles.saveText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12 },
  iconButton: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  iconText: { fontSize: 22, color: "#14213d" },
  decoration: { width: 80, height: 24 },
  save: {
    minHeight: 48,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#2563eb",
  },
  saveDisabled: { backgroundColor: "#94a3b8" },
  saveText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});`,
          explanation: {
            ar: "إغلاق موصوف موسّع اللمس، وزخرفة مخفية من شجرة الوصول، وحفظ معطّل معلن الحالة ومطابق المظهر؛ الواجهتان البصرية والسمعية متسقتان أخيرًا.",
            en: "A labeled close with expanded touch, decoration hidden from the accessibility tree, and a disabled save with announced state matching its look; visual and auditory interfaces finally agree.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`View` حاوية تخطيط لا ترسم نصًا، و`Text` وحده صاحب الحروف ووراثة الأنماط والتداخل التنسيقي.",
      "الصورة الشبكية بلا أبعاد محجوزة تقفز بالتخطيط؛ احجز النسبة واطلب مقاس العرض واصفها أو اخفِ زخرفتها.",
      "`Pressable` هو اللمس الحديث: حالات ضغط وتموّج و`hitSlop`، ولا يكتمل بلا دور ووصف وحالة وصول.",
      "`ScrollView` للمحتوى القصير المعروف العدد فقط؛ القوائم الطويلة للافتراضية في الدرس الخامس.",
      "مناطق الأمان وفروق المنصتين جزء من تعريف الشاشة من أول سطر، والاختبار على المنصتين وبقارئ شاشة عادة لا مرحلة.",
    ],
    takeawaysEn: [
      "View is a layout container drawing no text; Text alone owns glyphs, style inheritance and formatting nesting.",
      "A network image without reserved dimensions jumps layout; reserve the ratio, request display size, label it or hide its decoration.",
      "Pressable is modern touch: pressed states, ripple and hitSlop, incomplete without accessibility role, label and state.",
      "ScrollView only for short known-count content; long lists belong to virtualization in lesson five.",
      "Safe areas and platform differences are part of a screen's definition from line one; testing both platforms and a screen reader is a habit, not a phase.",
    ],
    glossary: [
      {
        term: "Pressable",
        definition: {
          ar: "منطقة لمس حديثة بحالات ضغط وتعطيل وتركيز ودالة نمط وتموّج `Android`، بديل عائلة `Touchable` القديمة.",
          en: "Modern touch area with pressed, disabled and focused states, a style function and Android ripple, replacing the old Touchable family.",
        },
      },
      {
        term: "Safe Area",
        definition: {
          ar: "منطقة أمان: حواف الشاشة الخالية من النتوءات والأشرطة، تُقاس بـ`safe-area-context` وتُطبّق حشوةً لحماية المحتوى.",
          en: "Safe area: screen edges free of notches and bars, measured by safe-area-context and applied as padding to protect content.",
        },
      },
      {
        term: "accessibilityRole",
        definition: {
          ar: "دور الوصول: تعريف العنصر لقارئ الشاشة بوصفه زرًا أو خانة اختيار أو رابطًا، فيُعلن بسلوكه المتوقع.",
          en: "Accessibility role: defining an element to screen readers as a button, checkbox or link, so it is announced with its expected behavior.",
        },
      },
      {
        term: "hitSlop",
        definition: {
          ar: "توسيع منطقة اللمس حول عنصر صغير دون تكبير رسمه، حتى تبلغ الحد المريح `44`–`48` نقطة.",
          en: "Expanding the touch area around a small element without enlarging its drawing, reaching the comfortable 44–48 point minimum.",
        },
      },
      {
        term: "resizeMode",
        definition: {
          ar: "وضع تغيير حجم الصورة داخل إطارها: `cover` يملأ ويقص، و`contain` يُظهر كاملة، و`stretch` يمدّد مشوّهًا.",
          en: "How an image fits its frame: cover fills and crops, contain shows it whole, stretch distorts it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-core-components-demo.js
// يدقّق وصف شاشة لقواعد إمكانية وصول وتخطيط.

const MIN_TOUCH = 48;

function audit(elements) {
  const issues = [];
  for (const el of elements) {
    if (el.type === "Pressable") {
      if (!el.accessibilityRole) issues.push(el.name + ": missing accessibilityRole");
      if (!el.accessibilityLabel) issues.push(el.name + ": missing accessibilityLabel");
      const size = Math.max(el.height || 0, 0) + 2 * (el.hitSlop || 0);
      if (size < MIN_TOUCH) issues.push(el.name + ": touch target " + size + " < " + MIN_TOUCH);
      if (el.disabled && !(el.accessibilityState && el.accessibilityState.disabled))
        issues.push(el.name + ": disabled not announced in accessibilityState");
    }
    if (el.type === "Image" && el.network && !el.aspectRatio && !el.height)
      issues.push(el.name + ": network image without reserved dimensions (layout jump)");
    if (el.type === "Image" && el.decorative && el.accessible !== false)
      issues.push(el.name + ": decorative image will be read aloud");
    if (el.type === "ScrollView" && el.childCount > 100)
      issues.push(el.name + ": ScrollView with " + el.childCount + " children renders all at once; use FlatList");
  }
  return issues;
}

const screen = [
  { type: "Pressable", name: "CloseIcon", height: 32, hitSlop: 0 },
  { type: "Image", name: "Cover", network: true, aspectRatio: 16 / 9 },
  { type: "Image", name: "WaveDecoration", decorative: true, accessible: true },
  { type: "Pressable", name: "SaveButton", height: 48, accessibilityRole: "button",
    accessibilityLabel: "Save changes", disabled: true },
  { type: "ScrollView", name: "LessonList", childCount: 850 },
];

const issues = audit(screen);
console.log("Accessibility/layout audit found " + issues.length + " issues:");
issues.forEach((issue) => console.log("  - " + issue));
console.log("Fix each at the component definition, not as a later phase.");`,
    quiz: [
      {
        questionAr:
          "بطاقة فيها صورة شبكية بلا أبعاد، وعند تحميلها يقفز زر الشراء تحت إصبع المستخدم فيضغط خطأً. ما الإصلاح الجذري؟",
        questionEn:
          "A card has a network image without dimensions; on load the buy button jumps under the user's finger causing a wrong tap. What is the root fix?",
        optionsAr: [
          "تأخير ظهور الزر ثانية حتى تستقر الصورة",
          "حجز مساحة الصورة بعرض ونسبة أبعاد (`aspectRatio`) وخلفية نائبة قبل التحميل، فلا يتحرك التخطيط أصلًا",
          "تصغير الصورة على الخادم فقط دون حجز مساحة",
          "إخفاء البطاقة كلها حتى تكتمل كل الصور",
        ],
        optionsEn: [
          "Delay showing the button one second until the image settles",
          "Reserve the image space with width and aspectRatio plus a placeholder background before loading, so layout never moves",
          "Only shrink the image on the server without reserving space",
          "Hide the whole card until all images complete",
        ],
        answer: 1,
        explanationAr:
          "القفز سببه ارتفاع صفر قبل التحميل؛ حجز المساحة يلغي الحركة من أصلها. التأخير والإخفاء يعالجان العرض ويعاقبان المستخدم، والتصغير وحده لا يحجز شيئًا.",
        explanationEn:
          "The jump comes from zero height before loading; reserving space eliminates the movement at its root. Delaying and hiding treat symptoms and punish users, and shrinking alone reserves nothing.",
      },
      {
        questionAr:
          "أيقونة إغلاق بحجم `28` نقطة بلا وصف، يخطئها المستخدمون ولا يسمعها قارئ الشاشة. ما الإصلاح الكامل؟",
        questionEn:
          "A 28-point close icon without a label is missed by users and unheard by screen readers. What is the complete fix?",
        optionsAr: [
          "تكبير رسم الأيقونة إلى `48` حتى لو شوه التصميم",
          "إضافة نص «إغلاق» مرئي بجانبها فقط",
          "دور زر ووصف فعل «إغلاق» و`hitSlop` يوسّع اللمس إلى `48` دون تكبير الرسم",
          "جعلها تستجيب للضغط المطوّل بدل اللمس العادي",
        ],
        optionsEn: [
          "Enlarge the icon drawing to 48 even if it ruins the design",
          "Only add visible 'Close' text beside it",
          "Button role, action label 'Close', and hitSlop expanding touch to 48 without enlarging the drawing",
          "Make it respond to long-press instead of normal tap",
        ],
        answer: 2,
        explanationAr:
          "المشكلتان مختلفتان: منطقة لمس صغيرة تُحل بـ`hitSlop`، وصمت سمعي يُحل بالدور والوصف. تكبير الرسم وحده يبقي الصمت، والنص المرئي وحده يبقي صغر اللمس.",
        explanationEn:
          "Two distinct problems: small touch area solved by hitSlop, auditory silence solved by role and label. Enlarging the drawing alone keeps the silence; visible text alone keeps the small target.",
      },
      {
        questionAr:
          "شاشة تعرض `900` درس من خادم داخل `ScrollView` فتفتح ببطء وتتقطع. ما التشخيص والقرار؟",
        questionEn:
          "A screen shows 900 server lessons inside a ScrollView, opening slowly and stuttering. What is the diagnosis and decision?",
        optionsAr: [
          "`ScrollView` يرسم كل الأبناء التسعمائة فورًا في الذاكرة؛ انقل لقائمة افتراضية (`FlatList`) ترسم الظاهر وتدوّر الخلايا",
          "الخادم بطيء؛ أضف مؤشر تحميل أطول",
          "الصور كبيرة؛ احذفها من البطاقات نهائيًا",
          "`Hermes` لا يتحمل القوائم؛ غيّر المحرك",
        ],
        optionsEn: [
          "ScrollView renders all nine hundred children immediately in memory; move to a virtualized list (FlatList) rendering visible items and recycling cells",
          "The server is slow; add a longer loading indicator",
          "Images are large; remove them from cards entirely",
          "Hermes cannot handle lists; change the engine",
        ],
        answer: 0,
        explanationAr:
          "عدد غير محدود داخل تمرير بسيط وصفة انهيار أداء معروفة. الافتراضية هي الحل البنيوي، وبقية الخيارات تعالج أعراضًا أو تلوم مكونات بريئة.",
        explanationEn:
          "An unbounded count inside simple scrolling is a known performance-collapse recipe. Virtualization is the structural fix; the other options treat symptoms or blame innocent components.",
      },
      {
        questionAr:
          "عنوان شاشة يختفي جزئيًا تحت نتوء بعض الهواتف ويظهر سليمًا على محاكيك. ما الممارسة الصحيحة؟",
        questionEn:
          "A screen title partially hides under some phones' notch while looking fine on your simulator. What is the correct practice?",
        optionsAr: [
          "إضافة حشوة علوية ثابتة كبيرة لكل الشاشات احتياطًا",
          "تجاهل الأمر ما دام محاكيك سليمًا",
          "تقليل حجم خط العنوان حتى يظهر",
          "تطبيق مناطق الأمان بـ`react-native-safe-area-context` بحيث تُقاس الحواف لكل جهاز وتُطبّق حشوة دقيقة، مع اختبار جهاز بنتوء وآخر بلا",
        ],
        optionsEn: [
          "Add large fixed top padding to all screens just in case",
          "Ignore it as long as your simulator looks fine",
          "Shrink the title font until it appears",
          "Apply safe areas with react-native-safe-area-context so edges are measured per device with precise padding, testing notched and notchless devices",
        ],
        answer: 3,
        explanationAr:
          "حواف الأجهزة متنوعة ولا تُخمن برقم ثابت يهدر مساحة أجهزة بلا نتوء. القياس الفعلي لكل جهاز هو الحل، والاختبار على تنوع حقيقي يكشفه مبكرًا.",
        explanationEn:
          "Device edges vary and cannot be guessed with a fixed number wasting space on notchless devices. Per-device measurement is the fix, and testing on real variety reveals it early.",
      },
    ],
  },
  {
    slug: "react-native-stylesheet-flexbox-layout",
    titleAr:
      "`StyleSheet` وتخطيط `Flexbox`: عمود افتراضي، ولا شلال ولا وراثة، واستجابة واتجاه `RTL` بخصائص `start` و`end`",
    titleEn:
      "StyleSheet and Flexbox layout: column by default, no cascade or inheritance, responsiveness and RTL with start/end",
    summaryAr:
      "تخطيط `React Native` هو `Flexbox` يعرفه مطوّر الويب ظاهريًا ويختلف عنه في نقاط حاسمة تقلب النتائج: الاتجاه الافتراضي عمودي (`column`) لا أفقي، وكل عنصر حاوية مرنة افتراضيًا، ولا شلال أنماط ولا محددات ولا وراثة إلا داخل `Text`، والوحدات نقاط مستقلة الكثافة لا بكسلات `CSS`، ونسب مئوية و`flex` يوزعان مساحة شاشة متغيرة لا صفحة ثابتة. الدرس يبني النموذج الصحيح كاملًا: ‏`StyleSheet.create` وأنواعه ومصفوفات الأنماط الشرطية، ومحاور `Flexbox` ومحاذاتها وفجواتها (`gap`)، وقياس الشاشة بـ`useWindowDimensions` للاستجابة الحقيقية عند التدوير وتعدد الأحجام، وخصائص البداية والنهاية (`start`/`end`) التي تجعل تخطيطك يعمل في العربية `RTL` والإنجليزية `LTR` من شيفرة واحدة دون فروع اتجاه متناثرة. بنهايته تصمم شاشات تتكيف مع هاتف صغير ولوحي واتجاهين، وتشخّص لماذا انكمش عنصر أو تمدد أو اختفى بثقة المحرك لا بالتخمين العشوائي المتكرر.",
    summaryEn:
      "React Native layout is Flexbox a web developer seemingly knows, differing in decisive points that flip results: the default direction is column not row, every element is a flex container by default, there is no style cascade, selectors or inheritance except inside Text, units are density-independent points not CSS pixels, and percentages plus flex distribute a changing screen rather than a fixed page. This lesson builds the correct model completely: StyleSheet.create with its types and conditional style arrays, Flexbox axes, alignment and gap, measuring the screen with useWindowDimensions for true responsiveness across rotation and sizes, and start/end properties making your layout work in Arabic RTL and English LTR from one codebase without scattered direction branches. By its end you design screens adapting to a small phone, a tablet and both directions, and diagnose why an element shrank, stretched or vanished with engine confidence, not guessing.",
    duration: "125 دقيقة",
    source: "https://reactnative.dev/docs/flexbox",
    prerequisitesAr: [
      "درس المكوّنات الأساسية: تعرف `View` و`Text` و`Pressable` وأدوارها، وهنا ترتّبها وتقيسها.",
      "معرفة `Flexbox` على الويب مفيدة لكنها فخ جزئي؛ سنبني على المفاهيم ونصحح الافتراضات المختلفة صراحة.",
      "استعداد للتجربة على عرضين مختلفين على الأقل وباتجاهي `RTL` و`LTR`، فالاستجابة تُرى ولا تُقرأ فقط.",
    ],
    prerequisitesEn: [
      "The core-components lesson: you know View, Text and Pressable and their roles; here you arrange and size them.",
      "Web Flexbox knowledge helps but is a partial trap; we build on the concepts while explicitly correcting differing defaults.",
      "Willingness to experiment on at least two widths and in both RTL and LTR, because responsiveness is seen, not only read.",
    ],
    objectivesAr: [
      "كتابة أنماط بـ`StyleSheet.create` مكتوبة الأنواع، وتركيبها بمصفوفات شرطية دون أنماط مبعثرة مجهولة.",
      "إتقان محاور `Flexbox`: اتجاه عمودي افتراضي، و`justifyContent` و`alignItems` و`flex` و`gap`، وتشخيص الانكماش والتمدد.",
      "تمييز غياب الشلال والوراثة: تمرير الأنماط صراحة للمكوّنات، ووراثة `Text` وحدها الاستثناء.",
      "بناء تخطيط مستجيب بـ`useWindowDimensions` يتكيف مع التدوير وأحجام الهواتف واللوحيات.",
      "استخدام خصائص `start`/`end` المنطقية ليعمل التخطيط نفسه في العربية `RTL` والإنجليزية دون فروع اتجاه.",
    ],
    objectivesEn: [
      "Write typed styles with StyleSheet.create and compose them in conditional arrays without scattered anonymous styles.",
      "Master Flexbox axes: column default direction, justifyContent, alignItems, flex and gap, diagnosing shrink and stretch.",
      "Recognize absent cascade and inheritance: passing styles explicitly to components, with Text inheritance the sole exception.",
      "Build responsive layout with useWindowDimensions adapting to rotation, phone sizes and tablets.",
      "Use logical start/end properties so the same layout works in Arabic RTL and English without direction branches.",
    ],
    explanationAr: [
      "أول اختلاف يقلب كل شيء: ‏`flexDirection` الافتراضي هنا `column` لا `row` كما على الويب، لأن شاشات الجوال عمودية والمحتوى يتدفق نزولًا. وكل `View` حاوية مرنة افتراضيًا دون إعلان `display: flex`، و`alignItems` الافتراضي `stretch` يمدّ الأبناء عبر المحور المتقاطع، و`flexShrink` و`flexGrow` بسلوك يجب فهمه لا افتراضه من المتصفح. المحوران يتبادلان المعنى مع الاتجاه: في عمود، ‏`justifyContent` يوزع عموديًا و`alignItems` يحاذي أفقيًا، وفي صف ينعكسان. من يحفظ «justify أفقي دائمًا» من الويب سيحاذي خطأ كل مرة يغيّر فيها الاتجاه. **فكّر بالمحور الرئيسي لا بالاتجاهات المطلقة**، وستقرأ أي تخطيط وتتنبأ بنتيجته قبل تشغيله، وهذا هو الفرق بين من يجرّب قيمًا عشوائية ومن يهندس شاشة.",
      "ثاني اختلاف: لا شلال (`Cascade`) ولا محددات ولا وراثة. النمط كائن `JavaScript` يلتصق بعنصر واحد، ولا يرث ابنٌ لون أبيه أو خطه — إلا داخل `Text` حيث النص الواحد كتلة واحدة ترث أجزاؤها. نتيجة عملية حاسمة: مكوّنك الخاص لا يقبل `style` سحريًا؛ إن أردت أن يخصّص الأب مظهر بطاقتك، عرّف خاصية `style` في أنواعك ومرّرها بنفسك إلى `View` الجذر وادمجها بمصفوفة أنماط حيث اللاحق يغلب السابق. و`StyleSheet.create` ليس تجميلًا: يتحقق من أسماء الخصائص وقت التطوير، ويجمّد الأنماط ويعيد استخدامها بدل إنشاء كائنات جديدة كل رسم، ويمنحك أنواعًا صارمة تكشف الخطأ الإملائي في اسم خاصية قبل التشغيل. الأنماط المضمّنة (`inline`) مقبولة لقيم محسوبة ديناميكيًا حقًا، أما الثابتة فمكانها `StyleSheet` أسفل المكوّن، عادة تجعل مراجعة الشاشة قراءة بنية ثم مظهر منفصلين.",
      "الوحدات نقاط مستقلة الكثافة (`dp`/`pt`): الرقم `16` يعني الحجم البصري نفسه تقريبًا على شاشات مختلفة الكثافة، ويحوّله النظام لبكسلات فعلية. لا توجد وحدات `em` أو `rem` أو `vw`؛ النسب المئوية نسب من الأب، و`flex: 1` يعني «خذ المساحة المتبقية على المحور الرئيسي» وهو أداة التوزيع الأهم: شريط سفلي ثابت ومحتوى يتمدد بينه وبين العنوان. الفجوات الحديثة `gap` و`rowGap` و`columnGap` تنهي عصر هوامش الأبناء المتقابلة المتعبة، فاستخدمها افتراضيًا. وانتبه لفخ الاختفاء الأشهر: عنصر بـ`flex: 1` داخل أب بلا ارتفاع محدد أو داخل `ScrollView` قد ينكمش لصفر، لأن «المساحة المتبقية» غير معرفة حين الأب نفسه يتمدد بمحتواه. تشخيص «أين اختفى عنصري؟» يبدأ دائمًا بسؤال: من يملك الحجم هنا، الأب أم الابن أم المحتوى؟",
      "الاستجابة واتجاه اللغة وجهان لعملة التكيف. ‏`useWindowDimensions` خطاف يعيد عرض النافذة وارتفاعها ويعيد رسم مكوّنك عند التدوير أو تغيير الحجم، بخلاف `Dimensions.get` الثابت لحظة النداء الذي يجمّد قيمًا قديمة — فضّل الخطاف دائمًا داخل المكوّنات. به تبني نقاط تحول (`Breakpoints`) واعية: عمود واحد على هاتف، وعمودان على لوحي، وحد أقصى لعرض المحتوى حتى لا تتمدد الأسطر بلا قراءة. أما `RTL` فالعربية لغتنا الأولى في هذه المنصة: خصائص منطقية مثل `marginStart` و`paddingEnd` و`start` و`end` تتبع اتجاه القراءة تلقائيًا، بينما `marginLeft` فيزيائية ثابتة تكسر التخطيط العربي. و`flexDirection: row` ينعكس تلقائيًا في `RTL` فيبدأ من اليمين، وهو الصواب غالبًا، لكن أيقونات الاتجاه كسهم رجوع تحتاج قلبًا واعيًا. **اكتب منطقيًا من أول سطر**، وستحصل على لغتين من تخطيط واحد بدل صيانة فرعين.",
    ],
    explanationEn: [
      "The first difference flips everything: flexDirection defaults to column here, not row as on the web, because phone screens are portrait and content flows downward. Every View is a flex container by default without declaring display: flex, alignItems defaults to stretch extending children across the cross axis, and flexShrink/flexGrow behave in ways to understand, not assume from the browser. The axes swap meaning with direction: in a column, justifyContent distributes vertically and alignItems aligns horizontally; in a row they invert. Whoever memorized 'justify is always horizontal' from the web misaligns every time direction changes. **Think in main axis, not absolute directions**, and you will read any layout and predict its result before running it—the difference between trying random values and engineering a screen.",
      "The second difference: no cascade, selectors or inheritance. A style is a JavaScript object attached to one element, and a child does not inherit its parent's color or font—except inside Text, where one text block's parts inherit. A decisive practical consequence: your own component accepts no magic style; if a parent should customize your card's appearance, define a style prop in your types, forward it yourself to the root View, and merge via a style array where later wins over earlier. StyleSheet.create is not cosmetics: it validates property names in development, freezes and reuses styles instead of creating new objects every render, and gives strict types catching a misspelled property before runtime. Inline styles are acceptable for truly dynamic computed values; static ones belong in a StyleSheet below the component, a habit making screen review read structure then appearance separately.",
      "Units are density-independent points (dp/pt): the number 16 means roughly the same visual size across screen densities, converted by the system to physical pixels. There are no em, rem or vw units; percentages are of the parent, and flex: 1 means 'take the remaining space on the main axis'—the most important distribution tool: a fixed bottom bar with content stretching between it and the header. Modern gap, rowGap and columnGap end the era of fiddly opposing child margins, so use them by default. Beware the most famous disappearance trap: an element with flex: 1 inside a parent without defined height, or inside a ScrollView, may shrink to zero, because 'remaining space' is undefined when the parent itself stretches with content. Diagnosing 'where did my element go?' always starts with: who owns size here—parent, child or content?",
      "Responsiveness and language direction are two faces of adaptation. useWindowDimensions is a hook returning window width and height and re-rendering your component on rotation or resize, unlike Dimensions.get frozen at call time—always prefer the hook inside components. With it you build conscious breakpoints: one column on a phone, two on a tablet, and a maximum content width so lines do not stretch unreadably. As for RTL, Arabic is this platform's first language: logical properties like marginStart, paddingEnd, start and end follow reading direction automatically, while marginLeft is fixed physical and breaks Arabic layout. flexDirection: row reverses automatically in RTL starting from the right, usually correct, but directional icons like a back arrow need conscious flipping. **Write logically from line one**, and you get two languages from one layout instead of maintaining two branches.",
    ],
    sections: [
      {
        title: {
          ar: "محاور `Flexbox` عمليًا: شاشة بعنوان ومحتوى متمدد وشريط سفلي",
          en: "Flexbox axes in practice: header, stretching content and bottom bar",
        },
        paragraphs: {
          ar: [
            "هيكل الشاشة الأشهر في التطبيقات: عنوان ثابت أعلى، ومحتوى يأخذ كل المساحة الوسطى، وزر إجراء ثابت أسفل فوق منطقة الأمان. هذا الهيكل درس محاور كامل في ثلاثة أسطر: الجذر عمود بـ`flex: 1` يملأ الشاشة، والمحتوى بـ`flex: 1` يبتلع المتبقي فيدفع الشريط للأسفل مهما كان طول المحتوى، وصف الأزرار أفقي بـ`flexDirection: row` وفجوة `gap` وتوزيع `justifyContent`. لاحظ غياب أي ارتفاعات محسوبة يدويًا أو مواضع مطلقة؛ التخطيط المرن يصف علاقات لا إحداثيات، فيتكيف مع أي شاشة. وحين يفيض المحتوى عن المساحة، يصبح المحتوى نفسه قابلًا للتمرير أو قائمة، بينما يبقى العنوان والشريط ثابتين — قرار بنيوي تتخذه بوعي لا يحدث صدفة.",
            "داخل البطاقات يتكرر النمط بمقياس أصغر: صف فيه أيقونة ثابتة الحجم ونص يتمدد بـ`flex: 1` وسهم نهاية، فيأخذ النص كل ما يتبقى ويُقصّ بسطر واحد عند الحاجة بدل دفع السهم خارج الشاشة. هنا يظهر دور `flexShrink` و`minWidth: 0` أحيانًا لسماح النص بالانكماش والقص بدل الفيض. القاعدة التشخيصية الذهبية: كل عنصر في صف إما ثابت الحجم بقرار، أو متمدد بـ`flex` بقرار، ولا عنصر بلا قرار يترك مصيره لافتراضات المحرك. راجع أي تخطيط مكسور بهذا السؤال وستجد العنصر اليتيم الذي لم يقرر أحد حجمه فقرره المحرك ضدك.",
          ],
          en: [
            "The most famous app screen structure: fixed header on top, content taking all middle space, and an action button fixed at the bottom above the safe area. This structure is a complete axes lesson in three lines: the root is a column with flex: 1 filling the screen, content with flex: 1 swallows the remainder pushing the bar down whatever the content length, and the button row is horizontal with flexDirection: row, gap and justifyContent distribution. Note the absence of hand-computed heights or absolute positions; flex layout describes relationships, not coordinates, adapting to any screen. When content overflows the space, the content itself becomes scrollable or a list while header and bar stay fixed—a structural decision you make consciously, not by accident.",
            "Inside cards the pattern repeats at smaller scale: a row with a fixed-size icon, text stretching with flex: 1, and an end chevron, so text takes all that remains and truncates to one line when needed instead of pushing the chevron off-screen. Here flexShrink and sometimes minWidth: 0 allow text to shrink and truncate rather than overflow. The golden diagnostic rule: every element in a row is either fixed-size by decision or stretching by flex decision, with no element undecided leaving its fate to engine defaults. Review any broken layout with that question and you will find the orphan element nobody sized, so the engine sized it against you.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type LessonRowProps = {
  title: string;
  minutes: number;
  onPress: () => void;
};

export function LessonRow({ title, minutes, onPress }: LessonRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{minutes}m</Text>
      </View>
      <Text style={styles.rowTitle} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

export function UnitScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <Text style={styles.header}>Unit 1: Foundations</Text>
      <View style={styles.content}>
        <LessonRow title="Mental model and New Architecture" minutes={65} onPress={() => {}} />
        <LessonRow title="Expo vs bare workflow" minutes={60} onPress={() => {}} />
        <LessonRow title="Core components" minutes={65} onPress={() => {}} />
      </View>
      <View style={styles.footer}>
        <Pressable accessibilityRole="button" style={styles.primary}>
          <Text style={styles.primaryText}>Continue unit</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  header: { fontSize: 22, fontWeight: "700", color: "#14213d", padding: 16 },
  content: { flex: 1, paddingHorizontal: 16, gap: 12 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 56,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  pressed: { opacity: 0.85 },
  badge: {
    width: 52,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e8eefc",
  },
  badgeText: { fontSize: 13, fontWeight: "700", color: "#1d4ed8" },
  rowTitle: { flex: 1, fontSize: 16, color: "#14213d" },
  chevron: { fontSize: 22, color: "#94a3b8" },
  footer: { padding: 16 },
  primary: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563eb",
  },
  primaryText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
});`,
          explanation: {
            ar: "هيكل شاشة مرن بلا إحداثيات: محتوى متمدد يدفع الشريط السفلي، وصفوف فيها ثابت ومتمدد بقرار، وفجوات `gap` بدل هوامش متقابلة.",
            en: "A flexible screen structure without coordinates: stretching content pushes the bottom bar, rows mix fixed and stretching by decision, and gap replaces opposing margins.",
          },
          expectedOutput:
            "Header fixed, rows at top of stretching content, Continue button pinned above the safe area on any screen height.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `flex: 1` داخل أب بلا حجم يختفي",
            en: "Warning: flex: 1 inside a sizeless parent vanishes",
          },
          body: {
            ar: "عنصر متمدد داخل حاوية تتمدد بمحتواها أو داخل `ScrollView` قد ينكمش لصفر لأن المتبقي غير معرف. اسأل دائمًا: من يملك الحجم هنا؟ وامنح الأب حجمًا أو المحتوى ارتفاعًا أدنى صريحًا.",
            en: "A stretching element inside a content-sized container or a ScrollView may shrink to zero because the remainder is undefined. Always ask who owns size here, and give the parent a size or the content an explicit minimum height.",
          },
        },
      },
      {
        title: {
          ar: "استجابة حقيقية بـ`useWindowDimensions` ونقاط تحول واعية",
          en: "True responsiveness with useWindowDimensions and conscious breakpoints",
        },
        paragraphs: {
          ar: [
            "هواتف اليوم من عرض يقارب `320` نقطة لأصغرها إلى لوحيات تتجاوز `1000`، وبينهما التدوير يقلب العرض والارتفاع لحظيًا. تخطيط برقم ثابت واحد إما يفيض على الصغير أو يضيع على الكبير. ‏`useWindowDimensions` يعطيك القياس الحي ويعيد الرسم عند تغيره، فتبني قرارات: شبكة عمودين فوق عرض معين وعمود واحد تحته، وحشوة أكبر على اللوحي، وحد أقصى لعرض عمود القراءة متمركزًا حتى لا تمتد الأسطر العربية أو الإنجليزية بلا نهاية متعبة للعين. لاحظ أن نقطة التحول قرار تصميم تختبره بمحتواك الحقيقي لا رقم سحري من مقال؛ بطاقة ضيقة قد تحتمل عمودين أبكر من بطاقة غنية بالصور والنصوص.",
            "واحذر فخين. الأول استخدام `Dimensions.get` داخل مكوّن فيجمّد قياسًا قديمًا بعد التدوير، بينما الخطاف يحدّث تلقائيًا؛ احصر `Dimensions` في شيفرة خارج المكوّنات إن اضطررت. الثاني بناء تخطيطين منفصلين كاملين للهاتف واللوحي يتضاعف صيانتهما؛ الأفضل مكوّنات واحدة بقرارات قياس موضعية: عدد أعمدة، وحشوة، وحد عرض. والجدول التالي يلخص قرارات الاستجابة بحسب العرض، والمثال يطبّقها شبكة بطاقات تتكيف دون أي مكتبة خارجية، لأن `Flexbox` مع قياس حي يكفي أغلب الشاشات الحقيقية.",
          ],
          en: [
            "Today's phones range from about 320 points wide for the smallest to tablets exceeding 1000, with rotation flipping width and height instantly between. A layout with one fixed number either overflows the small or wastes the large. useWindowDimensions gives live measurement and re-renders on change, so you build decisions: a two-column grid above a certain width and one below, larger padding on tablet, and a maximum centered reading-column width so Arabic or English lines never stretch eye-tiringly forever. Note a breakpoint is a design decision you test with your real content, not a magic number from an article; a narrow card may bear two columns earlier than an image-and-text-rich card.",
            "Beware two traps. First, using Dimensions.get inside a component freezing a stale measurement after rotation, while the hook updates automatically; confine Dimensions to non-component code if forced. Second, building two complete separate layouts for phone and tablet doubling their maintenance; better one set of components with local sizing decisions: column count, padding, max width. The table summarizes responsiveness decisions by width, and the example applies them as an adaptive card grid with no external library, because Flexbox with live measurement suffices for most real screens.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

type Course = { id: string; title: string; lessons: number };

export function CourseGrid({ courses }: { courses: Course[] }) {
  const { width } = useWindowDimensions();
  const columns = width >= 720 ? 3 : width >= 480 ? 2 : 1;
  const gap = 12;
  const padding = width >= 720 ? 24 : 16;
  const cardWidth = (Math.min(width, 1100) - padding * 2 - gap * (columns - 1)) / columns;

  return (
    <View style={[styles.grid, { padding, gap }]}>
      {courses.map((course) => (
        <View key={course.id} style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.cardMeta}>{course.lessons} lessons</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "center",
    width: "100%",
    maxWidth: 1100,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    gap: 6,
    minHeight: 96,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#14213d" },
  cardMeta: { fontSize: 14, color: "#475569" },
});`,
          explanation: {
            ar: "شبكة تقرأ العرض الحي فتختار الأعمدة والحشوة وعرض البطاقة، بحد أقصى متمركز، وتعيد الرسم عند التدوير دون قياسات مجمدة.",
            en: "A grid reading live width to choose columns, padding and card width, with a centered maximum, re-rendering on rotation without frozen measurements.",
          },
          expectedOutput:
            "One column on a small phone, two on a large phone or small tablet, three on a wide tablet; rotating reflows instantly.",
        },
        table: {
          title: {
            ar: "جدول قرار: استجابة بحسب عرض النافذة",
            en: "Decision table: responsiveness by window width",
          },
          headers: {
            ar: ["العرض التقريبي", "الأعمدة", "الحشوة", "ملاحظة تصميم"],
            en: ["Approximate width", "Columns", "Padding", "Design note"],
          },
          rows: [
            {
              cellsAr: [
                "أقل من `480` (هاتف)",
                "عمود واحد",
                "`16`",
                "بطاقة كاملة العرض، لمس مريح",
              ],
              cellsEn: [
                "Under 480 (phone)",
                "One column",
                "16",
                "Full-width card, comfortable touch",
              ],
            },
            {
              cellsAr: [
                "`480`–`719` (هاتف كبير/أفقي)",
                "عمودان",
                "`16`",
                "تحقق أن النص لا ينكسر بعنف",
              ],
              cellsEn: [
                "480–719 (large/landscape phone)",
                "Two columns",
                "16",
                "Verify text does not break violently",
              ],
            },
            {
              cellsAr: [
                "`720` فأكثر (لوحي)",
                "ثلاثة أعمدة",
                "`24`",
                "حد أقصى للعرض متمركزًا للقراءة",
              ],
              cellsEn: [
                "720 and above (tablet)",
                "Three columns",
                "24",
                "Centered maximum width for reading",
              ],
            },
            {
              cellsAr: [
                "أي عرض مع تدوير",
                "يعاد الحساب حيًا",
                "بحسب الجديد",
                "`useWindowDimensions` لا قياس مجمد",
              ],
              cellsEn: [
                "Any width with rotation",
                "Recomputed live",
                "Per new size",
                "useWindowDimensions, not frozen measurement",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر أضيق عرض وأوسعه قبل الإطلاق",
            en: "Tip: test the narrowest and widest widths before launch",
          },
          body: {
            ar: "شغّل شاشاتك على أصغر هاتف تدعمه وأكبر لوحي، ودوّر كلًّا منهما. الفيض والقص والفراغات العملاقة تظهر عند الأطراف لا عند مقاس محاكيك المفضل، وإصلاحها مبكرًا قرار قياس واحد لا إعادة تصميم.",
            en: "Run your screens on the smallest phone you support and the largest tablet, rotating each. Overflow, truncation and giant voids appear at the extremes, not at your favorite simulator size, and fixing early is one sizing decision, not a redesign.",
          },
        },
      },
      {
        title: {
          ar: "اتجاه `RTL` بخصائص منطقية: تخطيط واحد للعربية والإنجليزية",
          en: "RTL direction with logical properties: one layout for Arabic and English",
        },
        paragraphs: {
          ar: [
            "حين يكون اتجاه التطبيق `RTL` — بضبط `I18nManager` أو لغة النظام — ينعكس صف `row` تلقائيًا فيبدأ أول عنصر من اليمين، وتنعكس الخصائص المنطقية: ‏`marginStart` تعني يمينًا في العربية ويسارًا في الإنجليزية، و`paddingEnd` عكسها، و`start`/`end` للمواضع المطلقة كذلك. أما `marginLeft` و`left` فيزيائيتان لا تنعكسان، فكل استخدام لهما في تخطيط قابل للترجمة قنبلة اتجاه مؤجلة. القاعدة العملية في منصة عربية أولًا: **ممنوع الخصائص الفيزيائية في التخطيط العام** إلا لسبب فيزيائي حقيقي كموضع شارة على صورة بعينها، ووثّق السبب. و`textAlign` الافتراضي يتبع الاتجاه، فلا تثبّته يسارًا إلا لقيم لاتينية الاتجاه كأرقام أو شيفرة داخل نص عربي.",
            "ما لا ينعكس تلقائيًا يحتاج وعيًا: أيقونات الاتجاه كسهم الرجوع والتقدم يجب أن تنقلب معنويًا — رجوع في العربية يشير يمينًا — إما بأيقونة معكوسة أو تحويل `scaleX: -1` مشروط بالاتجاه، بينما أيقونات محايدة كقلب أو نجمة لا تنقلب. والرسوم البيانية والخرائط والشيفرة البرمجية تبقى `LTR` بطبيعتها داخل واجهة عربية، فاعزل اتجاهها صراحة. واختبر الاتجاهين فعليًا بتبديل لغة التطبيق لا بتخيل النتيجة؛ نصف أخطاء `RTL` عناصر فيزيائية تسللت في مراجعة شيفرة لم يسأل فيها أحد: هل هذه الخاصية منطقية أم فيزيائية؟ اجعل السؤال عادة مراجعة ثابتة في فريقك.",
          ],
          en: [
            "When the app direction is RTL—via I18nManager or system language—a row reverses automatically so the first element starts from the right, and logical properties mirror: marginStart means right in Arabic and left in English, paddingEnd its opposite, and start/end for absolute positions likewise. marginLeft and left are physical and do not mirror, so every use in translatable layout is a delayed direction bomb. The practical rule on an Arabic-first platform: **no physical properties in general layout** except for a truly physical reason like a badge position on a specific image, documenting the reason. Default textAlign follows direction, so fix it left only for Latin-direction values like numbers or code inside Arabic text.",
            "What does not mirror automatically needs awareness: directional icons like back and forward arrows must flip semantically—back in Arabic points right—via a mirrored icon or a direction-conditional scaleX: -1 transform, while neutral icons like a heart or star do not flip. Charts, maps and program code stay LTR by nature inside an Arabic interface, so isolate their direction explicitly. Test both directions actually by switching app language, not imagining the result; half of RTL bugs are physical properties that slipped through a code review where nobody asked: is this property logical or physical? Make that question a fixed review habit in your team.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { I18nManager, Pressable, StyleSheet, Text, View } from "react-native";

type NavRowProps = {
  title: string;
  subtitle: string;
  onPress: () => void;
};

export function NavRow({ title, subtitle, onPress }: NavRowProps) {
  const isRTL = I18nManager.isRTL;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.dot} />
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      <Text style={[styles.chevron, isRTL && styles.chevronRtl]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 64,
    paddingStart: 16,
    paddingEnd: 12,
    marginStart: 16,
    marginEnd: 16,
    backgroundColor: "#ffffff",
    borderRadius: 14,
  },
  pressed: { opacity: 0.85 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#2563eb" },
  texts: { flex: 1, gap: 2 },
  title: { fontSize: 16, fontWeight: "700", color: "#14213d" },
  subtitle: { fontSize: 14, color: "#475569" },
  chevron: { fontSize: 24, color: "#94a3b8" },
  chevronRtl: { transform: [{ scaleX: -1 }] },
});`,
          explanation: {
            ar: "صف ينعكس وحده في العربية: حشوة وهوامش منطقية `start`/`end`، ونص متمدد، وسهم اتجاه ينقلب معنويًا بـ`scaleX` عند `RTL` فقط.",
            en: "A row mirroring itself in Arabic: logical start/end padding and margins, stretching text, and a directional chevron flipping semantically via scaleX only in RTL.",
          },
          expectedOutput:
            "In English the dot starts left and chevron points right; in Arabic the row mirrors and the chevron points left, same code.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الشيفرة والأرقام تبقى `LTR` داخل العربية",
            en: "Note: code and numbers stay LTR inside Arabic",
          },
          body: {
            ar: "مقتطفات الشيفرة والروابط والمعادلات اتجاهها يساري بطبيعتها؛ اعزلها بـ`direction: ltr` على حاويتها حتى لا تتبعثر أقواسها وعواملها داخل واجهة عربية، بينما يبقى النص المحيط منطقي الاتجاه.",
            en: "Code snippets, URLs and formulas are left-directional by nature; isolate them with direction: ltr on their container so brackets and operators do not scatter inside an Arabic interface, while surrounding text stays logically directed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراضات ويب: صف افتراضي ووراثة وشلال",
          en: "Web assumptions: row default, inheritance and cascade",
        },
        body: {
          ar: "الاتجاه الافتراضي عمود، ولا ابن يرث لون أبيه خارج `Text`، ولا محدد يصل لعناصر بعيدة. من يبني بعقلية متصفح يحاذي خطأ ويطارد أنماطًا لا تصل؛ فكّر بمحور رئيسي وأنماط صريحة لكل عنصر.",
          en: "Default direction is column, no child inherits parent color outside Text, and no selector reaches distant elements. Building with a browser mindset misaligns and chases styles that never arrive; think main axis and explicit styles per element.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خصائص فيزيائية تكسر التخطيط العربي",
          en: "Physical properties breaking Arabic layout",
        },
        body: {
          ar: "كل `marginLeft` أو `left` في تخطيط عام يثبّت جهة فيزيائية تنكسر في `RTL`. استخدم `start`/`end` المنطقية افتراضيًا، واحصر الفيزيائي في أسباب موثقة كشارة على صورة محددة.",
          en: "Every marginLeft or left in general layout fixes a physical side that breaks in RTL. Use logical start/end by default, confining physical properties to documented reasons like a badge on a specific image.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قياس مجمد بـ`Dimensions.get` داخل مكوّن",
          en: "Frozen measurement via Dimensions.get inside a component",
        },
        body: {
          ar: "قيمة تُقرأ مرة عند أول رسم تصبح كاذبة بعد التدوير أو تغيير حجم النافذة، فيفيض التخطيط أو يضيع. استخدم `useWindowDimensions` داخل المكوّنات لقياس حي يعيد الرسم تلقائيًا.",
          en: "A value read once at first render becomes false after rotation or window resize, overflowing or wasting layout. Use useWindowDimensions inside components for live measurement that re-renders automatically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هيكل شاشة مرن بلا إحداثيات",
          en: "Exercise 1: a flexible screen structure without coordinates",
        },
        prompt: {
          ar: "ابنِ شاشة فيها عنوان ثابت ومحتوى أوسط متمدد وزرا إجراء سفليان جنبًا لجنب، بحيث يعمل الهيكل على أي ارتفاع شاشة وباتجاهي اللغة دون مواضع مطلقة.",
          en: "Build a screen with a fixed header, stretching middle content and two side-by-side bottom action buttons, working at any screen height and in both language directions without absolute positions.",
        },
        requirements: {
          ar: [
            "الجذر عمود `flex: 1` والمحتوى متمدد يدفع الشريط السفلي لمنطقة الأمان.",
            "زرا الإجراء في صف بفجوة `gap` ونسب تمدد مدروسة لا عرضين ثابتين.",
            "خصائص منطقية فقط، فتنعكس الشاشة في العربية دون فرع شيفرة.",
          ],
          en: [
            "Root column flex: 1 with stretching content pushing the bottom bar to the safe area.",
            "Two action buttons in a row with gap and considered flex ratios, not fixed widths.",
            "Logical properties only, so the screen mirrors in Arabic with no code branch.",
          ],
        },
        hint: {
          ar: "صف العلاقات لا الأرقام: ما الثابت، وما المتمدد، وما نسبة كل زر من الصف؟ إن أجبت، كتب المحرك بقية التخطيط عنك على كل جهاز.",
          en: "Describe relationships, not numbers: what is fixed, what stretches, what share of the row each button takes? Answer those and the engine writes the rest of the layout for every device.",
        },
        solution: {
          language: "tsx",
          code: `import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  title: string;
  body: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmScreen({ title, body, onCancel, onConfirm }: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <Text style={styles.header}>{title}</Text>
      <View style={styles.content}>
        <Text style={styles.body}>{body}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cancel"
          onPress={onCancel}
          style={[styles.button, styles.cancel]}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Confirm"
          onPress={onConfirm}
          style={[styles.button, styles.confirm]}
        >
          <Text style={styles.confirmText}>Confirm</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  header: { fontSize: 22, fontWeight: "700", color: "#14213d", padding: 16 },
  content: { flex: 1, paddingStart: 16, paddingEnd: 16 },
  body: { fontSize: 16, lineHeight: 24, color: "#334155" },
  actions: { flexDirection: "row", gap: 12, padding: 16 },
  button: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },
  cancel: { flex: 1, backgroundColor: "#e2e8f0" },
  confirm: { flex: 2, backgroundColor: "#2563eb" },
  cancelText: { fontSize: 16, fontWeight: "600", color: "#334155" },
  confirmText: { fontSize: 16, fontWeight: "700", color: "#ffffff" },
});`,
          explanation: {
            ar: "هيكل علاقات خالص: محتوى متمدد وزرا نسبة `1:2` بفجوة، وخصائص منطقية تعكس الشاشة عربيًا، بلا رقم ارتفاع شاشة واحد.",
            en: "A pure relationships structure: stretching content, buttons in 1:2 ratio with gap, and logical properties mirroring the screen in Arabic, with no screen-height number anywhere.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص عنصر مختفٍ وإصلاحه",
          en: "Exercise 2: diagnosing a vanished element and fixing it",
        },
        prompt: {
          ar: "خريطة داخل بطاقة بـ`flex: 1` تظهر بارتفاع صفر داخل `ScrollView`، ونص عنوان طويل يدفع أيقونة نهاية خارج الشاشة. شخّص السببين واكتب الإصلاحين.",
          en: "A map inside a card with flex: 1 shows at zero height inside a ScrollView, and a long title pushes an end icon off-screen. Diagnose both causes and write both fixes.",
        },
        requirements: {
          ar: [
            "الخريطة: ارتفاع صريح أو نسبة أبعاد لأن المتبقي داخل التمرير غير معرف.",
            "العنوان: تمدد `flex: 1` مع قص سطر واحد حتى ينكمش بدل دفع الأيقونة.",
            "تبرير بسؤال «من يملك الحجم؟» لكل عنصر في التخطيطين.",
          ],
          en: [
            "Map: explicit height or aspect ratio because the remainder inside scrolling is undefined.",
            "Title: flex: 1 stretch with one-line truncation so it shrinks instead of pushing the icon.",
            "Justification via 'who owns size?' for every element in both layouts.",
          ],
        },
        hint: {
          ar: "داخل `ScrollView` المحور الرئيسي مفتوح بلا سقف، فلا معنى لـ«المساحة المتبقية»؛ وفي الصف، العنصر بلا قرار حجم يفيض على حساب جيرانه.",
          en: "Inside a ScrollView the main axis is open-ended, so 'remaining space' is meaningless; and in a row, an element with no sizing decision overflows at its neighbors' expense.",
        },
        solution: {
          language: "tsx",
          code: `import { StyleSheet, Text, View } from "react-native";

type PlaceCardProps = {
  name: string;
  // عنصر نائب خريطة يقف مكان عرض خريطة أصلي.
};

export function PlaceCard({ name }: PlaceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.pin}>📍</Text>
      </View>
      <View style={styles.map}>
        <Text style={styles.mapLabel}>Map area</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  // العنوان يملك المساحة المرنة ويقتطع؛ الدبوس يبقى ثابتًا.
  title: { flex: 1, fontSize: 17, fontWeight: "700", color: "#14213d" },
  pin: { fontSize: 18 },
  // داخل ScrollView لا ارتفاع متبقٍ للانثناء فيه،
  // فالخريطة تملك نسبة أبعاد صريحة بدلًا.
  map: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 12,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
  },
  mapLabel: { fontSize: 15, color: "#1e40af", fontWeight: "600" },
});`,
          explanation: {
            ar: "الخريطة تملك حجمها بنسبة أبعاد صريحة داخل تمرير مفتوح، والعنوان يملك المرونة ويُقصّ، والأيقونة ثابتة؛ كل عنصر له مالك حجم مسمى.",
            en: "The map owns its size via explicit aspect ratio inside open scrolling, the title owns flexibility and truncates, and the icon stays fixed; every element has a named size owner.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاتجاه الافتراضي عمود وكل `View` حاوية مرنة؛ فكّر بالمحور الرئيسي لا باتجاهات الويب المحفوظة.",
      "لا شلال ولا وراثة خارج `Text`: الأنماط كائنات صريحة بـ`StyleSheet.create` تمرَّر وتُدمج بمصفوفات.",
      "`flex: 1` يعني المساحة المتبقية على المحور الرئيسي، ويختفي داخل أب بلا حجم أو تمرير مفتوح.",
      "الاستجابة قياس حي بـ`useWindowDimensions` ونقاط تحول مختبرة بالمحتوى، لا أرقام ثابتة ولا قياس مجمد.",
      "خصائص `start`/`end` المنطقية تجعل تخطيطًا واحدًا يعمل عربيًا `RTL` وإنجليزيًا، والفيزيائي استثناء موثق.",
    ],
    takeawaysEn: [
      "Default direction is column and every View is a flex container; think main axis, not memorized web directions.",
      "No cascade or inheritance outside Text: styles are explicit StyleSheet.create objects passed and merged in arrays.",
      "flex: 1 means remaining space on the main axis, and vanishes inside a sizeless parent or open scrolling.",
      "Responsiveness is live measurement via useWindowDimensions with content-tested breakpoints, not fixed numbers or frozen measurement.",
      "Logical start/end properties make one layout work in Arabic RTL and English; physical properties are a documented exception.",
    ],
    glossary: [
      {
        term: "Main Axis",
        definition: {
          ar: "المحور الرئيسي: اتجاه تدفق الأبناء بحسب `flexDirection`، وعليه يوزع `justifyContent` وتعمل قيم `flex`.",
          en: "Main axis: the direction children flow per flexDirection, along which justifyContent distributes and flex values act.",
        },
      },
      {
        term: "StyleSheet.create",
        definition: {
          ar: "تعريف أنماط ثابتة مكتوبة الأنواع تُتحقق أسماؤها وتُعاد استخدامها بدل كائنات جديدة كل رسم.",
          en: "Defining static typed styles whose names are validated and reused instead of new objects every render.",
        },
      },
      {
        term: "Density-independent Point",
        definition: {
          ar: "نقطة مستقلة الكثافة: وحدة الحجم في `React Native` تمنح الحجم البصري نفسه تقريبًا عبر كثافات الشاشات.",
          en: "Density-independent point: React Native's size unit giving roughly the same visual size across screen densities.",
        },
      },
      {
        term: "Logical Properties",
        definition: {
          ar: "خصائص منطقية مثل `marginStart` و`paddingEnd` تتبع اتجاه القراءة فتنعكس بين `RTL` و`LTR` تلقائيًا.",
          en: "Logical properties like marginStart and paddingEnd following reading direction, mirroring automatically between RTL and LTR.",
        },
      },
      {
        term: "Breakpoint",
        definition: {
          ar: "نقطة تحول: عرض نافذة يتغير عنده قرار التخطيط كعدد الأعمدة، يُختار ويُختبر بالمحتوى الحقيقي.",
          en: "Breakpoint: a window width where a layout decision like column count changes, chosen and tested with real content.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-stylesheet-flexbox-layout-demo.js
// يحاكي حلّال عمود/صف flex زائد عكس بداية/نهاية RTL.

function solveColumn(containerHeight, children) {
  const fixed = children.filter((c) => !c.flex).reduce((s, c) => s + c.height, 0);
  const gaps = 12 * (children.length - 1);
  const remaining = Math.max(containerHeight - fixed - gaps, 0);
  const totalFlex = children.reduce((s, c) => s + (c.flex || 0), 0);
  let y = 0;
  return children.map((child) => {
    const height = child.flex ? (remaining * child.flex) / totalFlex : child.height;
    const box = { name: child.name, y, height: Math.round(height) };
    y += height + 12;
    return box;
  });
}

const screen = solveColumn(800, [
  { name: "Header", height: 64 },
  { name: "Content", flex: 1 },
  { name: "FooterBar", height: 84 },
]);
console.log("Column layout in 800pt screen (gap 12):");
screen.forEach((b) => console.log("  " + b.name + ": y=" + b.y + " height=" + b.height));

function rowPositions(width, items, direction) {
  const totalFlex = items.reduce((s, i) => s + (i.flex || 0), 0);
  const fixed = items.filter((i) => !i.flex).reduce((s, i) => s + i.width, 0);
  const remaining = width - fixed - 12 * (items.length - 1);
  let cursor = 0;
  return items.map((item) => {
    const w = item.flex ? (remaining * item.flex) / totalFlex : item.width;
    const start = cursor;
    cursor += w + 12;
    const x = direction === "RTL" ? width - start - w : start;
    return { name: item.name, x: Math.round(x), width: Math.round(w) };
  });
}

const row = [
  { name: "Badge", width: 52 },
  { name: "Title", flex: 1 },
  { name: "Chevron", width: 24 },
];
console.log("Row 360pt LTR:", JSON.stringify(rowPositions(360, row, "LTR")));
console.log("Row 360pt RTL (mirrored, same code):", JSON.stringify(rowPositions(360, row, "RTL")));`,
    quiz: [
      {
        questionAr:
          "مطوّر ويب وضع ثلاثة أزرار داخل `View` متوقعًا صفًا أفقيًا فظهرت عمودًا. ما التفسير والإصلاح؟",
        questionEn:
          "A web developer placed three buttons inside a View expecting a horizontal row; they appeared as a column. What is the explanation and fix?",
        optionsAr: [
          "المتصفح غائب فلا يعمل `Flexbox` أصلًا؛ استخدم مواضع مطلقة",
          "الأزرار تحتاج عرضًا ثابتًا لتصطف أفقيًا",
          "`flexDirection` الافتراضي في `React Native` هو `column` عكس الويب؛ أضف `flexDirection: row` مع `gap` ومحاذاة واعية بالمحور الرئيسي",
          "أضف `display: flex` حتى تبدأ الحاوية العمل",
        ],
        optionsEn: [
          "The browser is absent so Flexbox does not work at all; use absolute positions",
          "Buttons need fixed width to line up horizontally",
          "flexDirection defaults to column in React Native, opposite the web; add flexDirection: row with gap and main-axis-aware alignment",
          "Add display: flex so the container starts working",
        ],
        answer: 2,
        explanationAr:
          "كل `View` حاوية مرنة أصلًا واتجاهها الافتراضي عمودي لطبيعة شاشات الجوال. الإصلاح إعلان الاتجاه صراحة والتفكير بالمحور الرئيسي لا بعادات المتصفح.",
        explanationEn:
          "Every View is already a flex container with column default for portrait phone screens. The fix declares direction explicitly and thinks in main axis, not browser habits.",
      },
      {
        questionAr:
          "خريطة بـ`flex: 1` داخل بطاقة في `ScrollView` تظهر بارتفاع صفر. ما السبب والحل؟",
        questionEn:
          "A map with flex: 1 inside a card in a ScrollView shows at zero height. What is the cause and solution?",
        optionsAr: [
          "داخل التمرير المحور الرئيسي مفتوح فلا «مساحة متبقية» يتمدد فيها؛ امنح الخريطة ارتفاعًا صريحًا أو `aspectRatio`",
          "الخريطة تحتاج `zIndex` أعلى لتظهر",
          "`flex` لا يعمل إلا على النصوص",
          "أعد تشغيل التطبيق حتى يحسب المحرك الارتفاع",
        ],
        optionsEn: [
          "Inside scrolling the main axis is open-ended so there is no remaining space to stretch into; give the map an explicit height or aspectRatio",
          "The map needs a higher zIndex to appear",
          "flex works only on text",
          "Restart the app so the engine computes the height",
        ],
        answer: 0,
        explanationAr:
          "سؤال «من يملك الحجم؟» يكشفها: لا أب محدود الارتفاع ولا محتوى داخلي، فالتمدد إلى لا شيء. الحجم الصريح أو النسبة يجعل الخريطة مالكة حجمها.",
        explanationEn:
          "Asking 'who owns size?' reveals it: no height-bounded parent and no inner content, so stretching into nothing. Explicit size or ratio makes the map own its size.",
      },
      {
        questionAr:
          "واجهة عربية فيها بطاقات بهامش `marginLeft: 16` تبدو ملتصقة بالحافة الخاطئة. ما الممارسة الصحيحة؟",
        questionEn:
          "An Arabic interface has cards with marginLeft: 16 sticking to the wrong edge. What is the correct practice?",
        optionsAr: [
          "إضافة `marginRight` مساوٍ لتعويض الاتجاهين معًا",
          "استخدام خصائص منطقية `marginStart`/`marginEnd` تتبع اتجاه القراءة وتنعكس تلقائيًا بين العربية والإنجليزية",
          "فرع شيفرة منفصل لكل لغة بقيم فيزيائية معكوسة",
          "إلغاء الهوامش كلها والاعتماد على الحشوة فقط",
        ],
        optionsEn: [
          "Add an equal marginRight to compensate both directions",
          "Use logical marginStart/marginEnd following reading direction and mirroring automatically between Arabic and English",
          "A separate code branch per language with mirrored physical values",
          "Remove all margins and rely on padding only",
        ],
        answer: 1,
        explanationAr:
          "الفيزيائي يثبّت جهة تنكسر عند انعكاس الاتجاه، والمنطقي يعبّر عن نية القراءة فينعكس وحده. فروع اللغة تضاعف الصيانة لحل تحله خاصية واحدة.",
        explanationEn:
          "Physical fixes a side that breaks when direction mirrors; logical expresses reading intent and mirrors itself. Language branches double maintenance for what one property solves.",
      },
      {
        questionAr:
          "شبكة بطاقات محسوبة العرض بـ`Dimensions.get` عند أول رسم تفيض بعد تدوير الجهاز. ما الإصلاح الجذري؟",
        questionEn:
          "A card grid sized via Dimensions.get at first render overflows after rotating the device. What is the root fix?",
        optionsAr: [
          "منع التدوير في التطبيق كله حتى لا يتغير العرض",
          "إعادة حساب العرض عند كل لمسة",
          "تثبيت عرض البطاقة برقم صغير يناسب كل الاتجاهات",
          "استخدام خطاف `useWindowDimensions` لقياس حي يعيد الرسم عند التدوير وتغيير الحجم، مع نقاط تحول للأعمدة",
        ],
        optionsEn: [
          "Lock rotation app-wide so width never changes",
          "Recalculate width on every tap",
          "Fix card width to a small number fitting all orientations",
          "Use the useWindowDimensions hook for live measurement re-rendering on rotation and resize, with column breakpoints",
        ],
        answer: 3,
        explanationAr:
          "القياس المجمد يكذب بعد أول تغير حجم؛ الخطاف الحي هو الأداة المصممة لهذا. منع التدوير أو تصغير كل شيء يعاقب المستخدم بدل إصلاح القياس.",
        explanationEn:
          "Frozen measurement lies after the first size change; the live hook is the tool designed for this. Locking rotation or shrinking everything punishes users instead of fixing measurement.",
      },
    ],
  },
];
