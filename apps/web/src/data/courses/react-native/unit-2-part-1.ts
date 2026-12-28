import type { CourseLesson } from "@/data/course-types";

export const reactNativeUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "react-native-state-management-decision",
    titleAr:
      "قرار إدارة الحالة في `React Native`: المحلية وحالة الخادم والعالمية بين `Context` و`Zustand` و`Redux Toolkit` و`TanStack Query`",
    titleEn:
      "The state management decision in React Native: local, server and global state across Context, Zustand, Redux Toolkit and TanStack Query",
    summaryAr:
      "أكثر قرارات `React Native` إهدارًا للوقت هو اختيار مكتبة حالة قبل تصنيف الحالة نفسها، فتتحول كل قيمة عابرة إلى مخزن عالمي ضخم يصعب تتبعه واختباره. يبني هذا الدرس إطار قرار عمليًا يبدأ من سؤال الملكية: هل الحالة محلية لمكون واحد، أم حالة خادم يملكها `API` بعيد وتحتاج تخزينًا مؤقتًا وإبطالًا، أم حالة عميل عالمية مشتركة فعلًا بين شاشات بعيدة؟ نقارن بصدق بين `Context` المدمج و`Zustand` الخفيف و`Redux Toolkit` المنضبط و`TanStack Query` المتخصص في بيانات الخادم، من حيث إعادة التصيير والاختبار والأدوات ومنحنى التعلم وحجم الفريق. ونرسم قائمة صريحة بما لا يدخل المخزن العالمي أبدًا: نصوص النماذج المؤقتة، وحالات التحميل لكل طلب، وبيانات الخادم المنسوخة، والقيم المشتقة القابلة للحساب. الناتج معمارية حالة صغيرة مفهومة تنمو مع التطبيق دون إعادة كتابة مؤلمة عند أول تعقيد حقيقي.",
    summaryEn:
      "The most wasteful state decision in React Native is choosing a state library before classifying the state itself, so every passing value lands in a giant global store that is hard to trace and test. This lesson builds a practical decision framework starting from ownership: is the state local to one component, server state owned by a remote API needing caching and invalidation, or genuinely shared client state across distant screens? We honestly compare built-in Context, lightweight Zustand, disciplined Redux Toolkit and TanStack Query specialized for server data, across re-renders, testing, tooling, learning curve and team size. We draw an explicit list of what never enters the global store: temporary form text, per-request loading flags, copied server data, and derivable computed values. The result is a small, understandable state architecture that grows with the app without a painful rewrite at the first real complexity.",
    duration: "130 دقيقة",
    source: "https://reactnative.dev/docs/state",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: المكونات والخطافات (`Hooks`) والأنواع الصارمة شرط قبل أي قرار حالة في `React Native`.",
      "إتمام الوحدة الأولى من هذه الدورة: بيئة `Expo` والمكونات الأساسية والتنقل، حتى تكون أمثلة الشاشات مألوفة.",
      "يُنصح بدرس `REST`/`OpenAPI` قبل دروس البيانات التالية؛ هنا يكفي فهم أن الخادم يملك بياناته وأن العميل يعرض نسخة منها.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: components, hooks and strict types are prerequisites for any state decision in React Native.",
      "Unit 1 of this course completed: the Expo environment, core components and navigation, so screen examples feel familiar.",
      "The REST/OpenAPI lesson is recommended before the coming data lessons; here it suffices to know the server owns its data and the client shows a copy.",
    ],
    objectivesAr: [
      "تصنيف أي قطعة حالة إلى محلية أو حالة خادم أو عالمية بسؤال الملكية والعمر والمشاركة، قبل ذكر أي مكتبة.",
      "الاختيار المبرر بين `Context` و`Zustand` و`Redux Toolkit` و`TanStack Query` بناء على إعادة التصيير والاختبار وحجم الفريق.",
      "تطبيق محددات (`Selectors`) ضيقة تمنع إعادة تصيير الشاشات عند تغير قيم لا تقرأها.",
      "كتابة مخزن `Zustand` مكتوب الأنواع بأفعال صريحة، ومخزن `Redux Toolkit` بشريحة (`Slice`) عند الحاجة للانضباط.",
      "رفض إدخال بيانات الخادم المنسوخة والقيم المشتقة وحالات النماذج المؤقتة إلى المخزن العالمي مع تعليل الرفض.",
    ],
    objectivesEn: [
      "Classify any piece of state as local, server or global using ownership, lifetime and sharing, before naming any library.",
      "Choose justifiably between Context, Zustand, Redux Toolkit and TanStack Query based on re-renders, testing and team size.",
      "Apply narrow selectors that stop screens re-rendering when values they do not read change.",
      "Write a typed Zustand store with explicit actions, and a Redux Toolkit slice when discipline is required.",
      "Refuse copied server data, derived values and temporary form state entry into the global store, with reasons.",
    ],
    explanationAr: [
      "تبدأ كل مشاكل الحالة من خلط ثلاثة أنواع مختلفة جوهريًا تحت اسم واحد. **الحالة المحلية** (`Local State`) تعيش وتموت مع مكون أو شاشة: نص بحث يُكتب الآن، وتبويب مفتوح، وموضع تمرير. **حالة الخادم** (`Server State`) يملكها مصدر بعيد: قائمة الدروس وملف المستخدم وطلباته؛ نسختك منها قديمة لحظة وصولها، وتحتاج تخزينًا مؤقتًا وإعادة جلب وإبطالًا ومعالجة تعارض، وهي مشكلة مزامنة لا مشكلة تخزين. **الحالة العالمية للعميل** (`Global Client State`) قليلة فعلًا: جلسة المستخدم، وتفضيلات المظهر واللغة، وسلة شراء تعبر شاشات بعيدة. حين تضع الأنواع الثلاثة في مخزن واحد، ترث كل قطعة أسوأ خصائص غيرها: بيانات الخادم تصبح نسخة يدوية بلا إبطال، ونص النموذج يعيد تصيير التطبيق كله، والجلسة تختلط بضجيج الواجهة. التصنيف أولًا ليس تنظيرًا؛ إنه ما يحدد الأداة والاختبار وعمر القيمة.",
      "أداة `Context` المدمجة في `React` آلية **توزيع** لا مكتبة حالة: تمرر قيمة عبر الشجرة دون حفر خصائص (`Prop Drilling`)، لكن كل مستهلك يعيد التصيير عند تغير أي جزء من القيمة ما لم تقسم السياقات وتثبّت القيم بـ`useMemo` بعناية. هي ممتازة للقيم شبه الثابتة كالمظهر واللغة وعميل الاستعلامات، ومؤلمة كقاعدة بيانات تطبيق متغيرة كل ثانية. أما `Zustand` فيقدم مخزنًا خارج الشجرة بخطاف ومحددات (`Selectors`): يقرأ المكون الشريحة التي يحتاجها فقط، فلا يعيد التصيير إلا عند تغيرها، وبواجهة صغيرة تناسب أغلب التطبيقات المتوسطة. و`Redux Toolkit` يضيف انضباطًا معماريًا: شرائح (`Slices`) وأفعال مسماة ومخفضات نقية (`Reducers`) وأدوات تتبع زمني (`DevTools`) وبرمجيات وسيطة، بثمن شيفرة أكثر ومنحنى تعلم؛ يبرر نفسه في الفرق الكبيرة والتدفقات المعقدة القابلة للتدقيق، لا في تطبيق من خمس شاشات.",
      "أما `TanStack Query` فليس منافسًا لهؤلاء أصلًا، بل طبقة مختلفة: يدير **حالة الخادم** بمفاتيح استعلام (`Query Keys`) وتخزين مؤقت واعٍ بالقدم (`Staleness`) وإعادة محاولة وإلغاء وتحديث متفائل (`Optimistic Updates`). الخطأ الأشهر في تطبيقات `React Native` هو جلب البيانات بـ`fetch` ثم نسخها إلى `Redux` أو `Zustand` مع أعلام تحميل وخطأ يدوية لكل شاشة؛ عندها تملك نسختين من الحقيقة ولا تعرف أيهما أحدث. القاعدة الصارمة: **بيانات الخادم تبقى في ذاكرة الاستعلامات، والمخزن العالمي يحتفظ فقط بما يملكه العميل**. إن احتجت معرف الدرس المختار عالميًا فاحفظ المعرف وحده واقرأ الدرس من الاستعلام، لا تنسخ الدرس كاملًا. بهذا الفصل يتقلص المخزن العالمي إلى حجمه الحقيقي الصغير، وتختفي فئات كاملة من أخطاء عدم التزامن.",
      "يبقى سؤال ما لا يدخل المخزن العالمي أبدًا، وهو أهم من سؤال ما يدخله. لا تدخل **القيم المشتقة** (`Derived Values`) القابلة للحساب من غيرها، كالمجموع من عناصر السلة أو عدد غير المقروء من القائمة، لأن تخزينها يخلق نسختين تتناقضان؛ احسبها بمحدد أو `useMemo`. لا تدخل حالة النماذج المؤقتة وحالة فتح النوافذ ومواضع التمرير، فهي محلية قصيرة العمر. لا تدخل مراجع المكونات ومتحكمات الرسوم المتحركة، فليست بيانات قابلة للتسلسل. ولا تدخل الأسرار والرموز في مخزن عادي محفوظ على القرص، فمكانها التخزين الآمن كما في درس المصادقة. ومن جاء من `Flutter` سيعرف النقاش نفسه بأسماء أخرى: `setState` محليًا، و`Riverpod` أو `Bloc` عالميًا، لكن الفارق الصادق أن منظومة `React` تفصل حالة الخادم بأداة متخصصة ناضجة، فلا تكرر عادة نسخ كل شيء إلى مخزن واحد.",
    ],
    explanationEn: [
      "Every state problem starts by mixing three fundamentally different kinds under one name. **Local state** lives and dies with a component or screen: search text being typed, an open tab, a scroll position. **Server state** is owned by a remote source: the lesson list, the user profile, their orders; your copy is stale the moment it arrives and needs caching, refetching, invalidation and conflict handling—it is a synchronization problem, not a storage problem. **Global client state** is genuinely small: the user session, theme and language preferences, a cart crossing distant screens. Put all three in one store and each piece inherits the worst properties of the others: server data becomes a manual copy with no invalidation, form text re-renders the whole app, and the session drowns in UI noise. Classification first is not theory; it decides the tool, the test and the value lifetime.",
      "React built-in Context is a **distribution** mechanism, not a state library: it passes a value through the tree without prop drilling, but every consumer re-renders when any part of the value changes unless you split contexts and stabilize values with useMemo carefully. It is excellent for near-constant values like theme, language and the query client, and painful as an app database changing every second. Zustand offers a store outside the tree with a hook and selectors: a component reads only the slice it needs and re-renders only when that slice changes, with a small API fitting most medium apps. Redux Toolkit adds architectural discipline: slices, named actions, pure reducers, time-travel DevTools and middleware, at the price of more code and a learning curve; it justifies itself in large teams and complex auditable flows, not in a five-screen app.",
      "TanStack Query is not a competitor to these at all, but a different layer: it manages **server state** with query keys, staleness-aware caching, retries, cancellation and optimistic updates. The most common React Native mistake is fetching data then copying it into Redux or Zustand with manual loading and error flags per screen; then you own two versions of the truth and know neither is fresher. The strict rule: **server data stays in the query cache, and the global store keeps only what the client owns**. If you need the selected lesson id globally, store the id alone and read the lesson from the query; do not copy the whole lesson. With this separation the global store shrinks to its true small size, and whole categories of desynchronization bugs disappear.",
      "There remains what never enters the global store, which matters more than what does. Never store **derived values** computable from others, like a cart total from its items or an unread count from the list, because storing them creates two copies that contradict; compute them with a selector or useMemo. Never store temporary form state, modal openness or scroll positions; they are short-lived and local. Never store component references or animation controllers; they are not serializable data. And never store secrets or tokens in an ordinary persisted store; they belong in secure storage, as the auth lesson shows. Those coming from Flutter know this same debate under other names—setState locally, Riverpod or Bloc globally—but the honest difference is that the React ecosystem separates server state with a mature specialized tool, so do not repeat the habit of copying everything into one store.",
    ],
    sections: [
      {
        title: {
          ar: "إطار القرار: ثلاثة أسئلة قبل اسم أي مكتبة",
          en: "The decision framework: three questions before naming any library",
        },
        paragraphs: {
          ar: [
            "قبل فتح صفحة أي مكتبة، مرّر كل قطعة حالة على ثلاثة أسئلة. **من يملكها؟** إن كان الخادم فهي حالة خادم مهما بدت بسيطة، ومكانها ذاكرة الاستعلامات. **كم تعيش؟** إن ماتت بموت الشاشة فهي محلية ولو احتاجها مكونان أخوان، فارفعها إلى أقرب أب مشترك (`Lifting State Up`) لا إلى مخزن عالمي. **من يقرأها؟** إن قرأتها شاشات بعيدة لا يجمعها أب قريب، وتغيرها يجب أن ينعكس فورًا في كل مكان، فهي مرشحة عالمية. لاحظ أن «أحتاجها في مكانين» لا تعني عالمية؛ أغلب المشاركة محلية النطاق، والمخزن العالمي آخر ملاذ لا أوله، لأن كل قيمة عالمية تكلفة: إعادة تصيير محتملة، واختبار أوسع، وسؤال دائم عن متى تُصفّر عند تسجيل الخروج أو تبديل الحساب.",
            "طبّق الإطار على تطبيق تعليمي نموذجي: نص البحث محلي في شاشة الكتالوج، وقائمة الدروس حالة خادم بمفتاح استعلام، ومعرف الدرس الحالي قد يكون معامل تنقل (`Route Param`) لا حالة أصلًا، والمظهر واللغة عالميان صغيران، وجلسة المستخدم عالمية لكن رموزها في تخزين آمن، وتقدم الدرس حالة خادم تُحدّث بتفاؤل. لاحظ كم تقلصت «الحالة العالمية» إلى قيمتين أو ثلاث؛ هذا هو الحجم الصحي. حين ينتفخ المخزن إلى عشرات الشرائح، فالسبب غالبًا نسخ حالة خادم أو رفع حالة محلية بلا داعٍ، لا تعقيد التطبيق الحقيقي. المثال التالي يريك مخزن `Zustand` صغيرًا بهذا الانضباط: تفضيلات فقط، بمحددات ضيقة عند القراءة.",
          ],
          en: [
            "Before opening any library page, pass each piece of state through three questions. **Who owns it?** If the server does, it is server state however simple it looks, and its home is the query cache. **How long does it live?** If it dies with the screen it is local even if two sibling components need it; lift it to the nearest common parent, not to a global store. **Who reads it?** If distant screens with no near common parent read it, and changes must reflect everywhere instantly, it is a global candidate. Note that 'I need it in two places' does not mean global; most sharing is local in scope, and the global store is a last resort, not a first one, because every global value costs: potential re-renders, wider testing, and a permanent question of when to reset it on logout or account switch.",
            "Apply the framework to a typical learning app: search text is local to the catalog screen, the lesson list is server state under a query key, the current lesson id may be a route param rather than state at all, theme and language are small globals, the user session is global but its tokens live in secure storage, and lesson progress is server state updated optimistically. Notice how 'global state' shrank to two or three values; that is the healthy size. When a store swells to dozens of slices, the cause is usually copied server state or needlessly lifted local state, not real app complexity. The next example shows a small Zustand store with this discipline: preferences only, read through narrow selectors.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { create } from "zustand";

type PreferencesState = {
  theme: "light" | "dark";
  locale: "ar" | "en";
  toggleTheme: () => void;
  setLocale: (locale: "ar" | "en") => void;
};

// Global client state only: no server data, no form text.
export const usePreferences = create<PreferencesState>()((set) => ({
  theme: "light",
  locale: "ar",
  toggleTheme: () =>
    set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
  setLocale: (locale) => set({ locale }),
}));

// Narrow selectors: this header re-renders only when theme changes,
// not when locale changes.
export function useTheme() {
  return usePreferences((s) => s.theme);
}`,
          explanation: {
            ar: "مخزن عالمي صغير مقصودًا: تفضيلات يملكها العميل فقط، وأفعال مسماة، وقراءة بمحدد ضيق تمنع إعادة التصيير غير اللازمة.",
            en: "A deliberately small global store: client-owned preferences only, named actions, and narrow-selector reads preventing needless re-renders.",
          },
          expectedOutput: `Header re-renders on theme toggle only; locale change does not touch it.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب تصنيف الحالة قبل الشيفرة",
            en: "Tip: write the state classification before the code",
          },
          body: {
            ar: "في مراجعة أي ميزة، اطلب جدولًا صغيرًا: كل قيمة، ومالكها، وعمرها، وقارئوها. إن لم يستطع صاحب الميزة ملء الجدول، فالمشكلة في التصميم لا في اختيار المكتبة، وأي مكتبة ستخفي المشكلة مؤقتًا ثم تضخمها.",
            en: "In any feature review, ask for a small table: each value, its owner, lifetime and readers. If the feature owner cannot fill it, the problem is design, not library choice, and any library will hide it briefly then amplify it.",
          },
        },
      },
      {
        title: {
          ar: "`Context` و`Zustand` و`Redux Toolkit`: مقارنة صادقة بلا تسويق",
          en: "Context, Zustand and Redux Toolkit: an honest comparison without marketing",
        },
        paragraphs: {
          ar: [
            "الفروق الحقيقية بين الثلاثة ليست في «القوة» بل في نموذج إعادة التصيير والانضباط المفروض. `Context` يعيد تصيير كل مستهلك عند تغير القيمة، فيصلح للقيم نادرة التغير، ويتحول إلى عنق زجاجة إن وضعت فيه حالة تتغير مع كل ضغطة. `Zustand` يفصل القراءة بمحددات، فتتغير إعادة التصيير بقدر الشريحة المقروءة، لكنه لا يفرض بنية: فريق غير منضبط سيصنع مخزنًا عملاقًا بأفعال مبعثرة، فالانضباط اتفاق فريق لا ضمان أداة. `Redux Toolkit` يفرض البنية: كل تغيير فعل مسمى يمر بمخفض نقي، فيصبح التتبع والتدقيق وإعادة الإنتاج ممكنة، لكنك تدفع شيفرة وسيطة لكل ميزة صغيرة. اسأل عن حجم الفريق وعمر التطبيق وحاجة التدقيق، لا عن شهرة المكتبة في المقالات.",
            "من زاوية الاختبار: مخفضات `Redux` النقية تُختبر كدوال عادية بلا تصيير، ومخازن `Zustand` تُختبر باستدعاء الأفعال وقراءة الحالة مباشرة، و`Context` يحتاج تصيير شجرة بمزود (`Provider`) في كل اختبار. ومن زاوية الحفظ على القرص (`Persistence`): كلها تحتاج طبقة إضافية، والحفظ الأعمى للمخزن كله خطأ شائع يجمّد نسخًا قديمة من البيانات ويصعّب الترحيل بين إصدارات التطبيق؛ احفظ فقط ما يجب أن ينجو من إعادة التشغيل، وبإصدار مخطط واضح. الجدول التالي يلخص القرار، والمثال بعده يريك شريحة `Redux Toolkit` صغيرة لتقارن حجم الشيفرة بنفسك لا بالسمعة.",
          ],
          en: [
            "The real differences between the three are not 'power' but the re-render model and enforced discipline. Context re-renders every consumer when the value changes, suiting rarely changing values and becoming a bottleneck if you put state changing on every keystroke in it. Zustand separates reads with selectors, so re-renders match the slice read, but it enforces no structure: an undisciplined team will build a giant store with scattered actions, so discipline is a team agreement, not a tool guarantee. Redux Toolkit enforces structure: every change is a named action through a pure reducer, making tracing, auditing and reproduction possible, but you pay boilerplate for every small feature. Ask about team size, app lifetime and audit needs, not library fame in articles.",
            "From a testing angle: Redux pure reducers test as plain functions with no rendering, Zustand stores test by calling actions and reading state directly, and Context needs rendering a tree with a Provider in every test. From persistence: all need an extra layer, and blindly persisting the whole store is a common error freezing stale data copies and complicating migration between app versions; persist only what must survive restart, with a clear schema version. The table summarizes the decision, and the following example shows a small Redux Toolkit slice so you compare code size yourself, not by reputation.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type SessionState = { userId: string | null; role: "learner" | "admin" | null };
const initialState: SessionState = { userId: null, role: null };

// Every change is a named, auditable action through a pure reducer.
export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    signedIn(state, action: PayloadAction<{ userId: string; role: "learner" | "admin" }>) {
      state.userId = action.payload.userId;
      state.role = action.payload.role;
    },
    signedOut(state) {
      state.userId = null;
      state.role = null;
    },
  },
});

export const { signedIn, signedOut } = sessionSlice.actions;`,
          explanation: {
            ar: "شريحة جلسة بأفعال مسماة ومخفضات نقية؛ لاحظ أن الرموز نفسها ليست هنا، فمكانها التخزين الآمن، وهنا معرف ودور فقط.",
            en: "A session slice with named actions and pure reducers; note the tokens themselves are absent—they belong in secure storage, here only id and role.",
          },
          expectedOutput: `dispatch(signedIn(...)) is traceable in DevTools with before/after state.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة حالة عميل لأي وضع؟",
            en: "Decision table: which client-state tool for which situation?",
          },
          headers: {
            ar: ["الوضع", "الأداة", "المكسب", "الثمن أو الحد"],
            en: ["Situation", "Tool", "Gain", "Price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "قيم شبه ثابتة: مظهر، لغة، عميل استعلامات",
                "`Context`",
                "بلا تبعيات، مدمج في `React`",
                "يعيد تصيير كل مستهلك عند التغير",
              ],
              cellsEn: [
                "Near-constant values: theme, language, query client",
                "Context",
                "No dependencies, built into React",
                "Re-renders every consumer on change",
              ],
            },
            {
              cellsAr: [
                "حالة عميل مشتركة متوسطة، فريق صغير",
                "`Zustand` بمحددات",
                "واجهة صغيرة وإعادة تصيير دقيقة",
                "لا بنية مفروضة؛ الانضباط اتفاق فريق",
              ],
              cellsEn: [
                "Medium shared client state, small team",
                "Zustand with selectors",
                "Small API, precise re-renders",
                "No enforced structure; discipline is a team agreement",
              ],
            },
            {
              cellsAr: [
                "تدفقات معقدة، تدقيق، فريق كبير",
                "`Redux Toolkit`",
                "أفعال مسماة وتتبع زمني ومخفضات نقية",
                "شيفرة وسيطة ومنحنى تعلم",
              ],
              cellsEn: [
                "Complex flows, auditing, large team",
                "Redux Toolkit",
                "Named actions, time-travel, pure reducers",
                "Boilerplate and learning curve",
              ],
            },
            {
              cellsAr: [
                "بيانات يملكها خادم بعيد",
                "`TanStack Query`",
                "تخزين مؤقت وإبطال وإعادة محاولة جاهزة",
                "ليس مخزن عميل؛ لا تضع فيه تفضيلات",
              ],
              cellsEn: [
                "Data owned by a remote server",
                "TanStack Query",
                "Caching, invalidation, retries built in",
                "Not a client store; keep preferences out",
              ],
            },
            {
              cellsAr: [
                "نص نموذج أو تبويب أو تمرير",
                "حالة محلية `useState`",
                "أبسط عمر وأوضح مالك",
                "لا يشارك بعيدًا، وهذا مقصود",
              ],
              cellsEn: [
                "Form text, tab or scroll",
                "Local useState",
                "Simplest lifetime, clearest owner",
                "Does not share far, by design",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحفظ المخزن كله على القرص",
            en: "Warning: do not persist the whole store to disk",
          },
          body: {
            ar: "حفظ المخزن العالمي كاملًا يجمّد بيانات خادم قديمة وأعلام تحميل عالقة وحالات جلسة منتهية، ويحوّل كل تحديث تطبيق إلى مشكلة ترحيل. احفظ قائمة بيضاء صريحة صغيرة، وبمفتاح إصدار، وتجاهل الباقي عند الإقلاع.",
            en: "Persisting the whole global store freezes stale server data, stuck loading flags and expired session states, turning every app update into a migration problem. Persist a small explicit allowlist, with a version key, and ignore the rest at startup.",
          },
        },
      },
      {
        title: {
          ar: "ما لا يدخل المخزن: القيم المشتقة ونسخ الخادم وحالات الواجهة العابرة",
          en: "What never enters the store: derived values, server copies and passing UI state",
        },
        paragraphs: {
          ar: [
            "القيمة المشتقة المخزنة قنبلة تزامن مؤجلة: خزّن مجموع السلة بجانب عناصرها، وسيأتي مسار يعدّل العناصر وينسى المجموع، فيعرض التطبيق رقمًا كاذبًا بثقة. القاعدة أن **مصدر الحقيقة واحد**: خزّن العناصر واحسب المجموع بمحدد، خزّن القائمة واحسب العدد، خزّن تاريخ الميلاد واحسب العمر. الحساب الرخيص يُعاد، والحساب الغالي يُخزّن مؤقتًا بـ`useMemo` أو محدد مذكّر (`Memoized Selector`)، لكنه لا يصبح حالة مستقلة أبدًا. وينطبق المنطق على نسخ الخادم: معرف مختار في المخزن مقبول، وكائن الدرس كاملًا منسوخًا مرفوض، لأن الاستعلام سيحدّث نسخته وتبقى نسختك قديمة تعرض سعرًا أو عنوانًا من الماضي.",
            "أما حالات الواجهة العابرة فرفعها عالميًا يلوث كل شاشة: نافذة مفتوحة في شاشة لا تعني شيئًا لأخرى، وموضع تمرير قائمة لا يقرأه أحد غيرها، وحالة تحميل زر محلي. الاستثناءات الحقيقية قليلة ومعلنة: تنبيه عام (`Toast`) يعبر الشاشات، أو شريط تقدم رفع ملف يستمر أثناء التنقل. وحين تشك، اسأل: إن أغلق المستخدم الشاشة وعاد، هل يجب أن يجد القيمة كما هي؟ إن كان الجواب لا، فهي ليست عالمية. المثال التالي يجمع الانضباط كله في مخزن سلة: عناصر فقط، ومجموع محسوب، ومعرفات لا كائنات خادم منسوخة.",
          ],
          en: [
            "A stored derived value is a delayed synchronization bomb: store the cart total beside its items, and some path will edit items and forget the total, so the app confidently shows a false number. The rule is **one source of truth**: store items and compute the total with a selector, store the list and compute the count, store the birth date and compute the age. Cheap computation repeats, expensive computation is memoized with useMemo or a memoized selector, but it never becomes independent state. The same logic applies to server copies: a selected id in the store is acceptable, a copied whole lesson object is not, because the query will refresh its copy while yours stays old, showing a price or title from the past.",
            "Lifting passing UI state globally pollutes every screen: a modal open on one screen means nothing to another, a list scroll position is read by nobody else, a button loading flag is local. Real exceptions are few and declared: a global toast crossing screens, or an upload progress bar continuing during navigation. When in doubt ask: if the user closes the screen and returns, must they find the value as it was? If no, it is not global. The next example gathers the whole discipline into a cart store: items only, a computed total, and ids rather than copied server objects.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { create } from "zustand";

type CartItem = { courseId: string; priceCents: number };
type CartState = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (courseId: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()((set) => ({
  items: [],
  add: (item) =>
    set((s) => ({ items: [...s.items.filter((i) => i.courseId !== item.courseId), item] })),
  remove: (courseId) =>
    set((s) => ({ items: s.items.filter((i) => i.courseId !== courseId) })),
  clear: () => set({ items: [] }),
}));

// Derived, never stored: one source of truth (items).
export function useCartTotalCents() {
  return useCart((s) => s.items.reduce((sum, i) => sum + i.priceCents, 0));
}`,
          explanation: {
            ar: "العناصر وحدها حالة؛ المجموع محسوب بمحدد فلا يتناقض أبدًا، والمعرفات تشير لبيانات الخادم دون نسخها.",
            en: "Items alone are state; the total is selector-computed so it can never contradict, and ids reference server data without copying it.",
          },
          expectedOutput: `Adding or removing an item updates the total everywhere, with no sync code.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة لمن جاء من `Flutter`",
            en: "Note for those coming from Flutter",
          },
          body: {
            ar: "النقاش مألوف: `setState` محليًا و`Riverpod`/`Bloc` عالميًا. الفارق الصادق أن `TanStack Query` يفصل حالة الخادم بأداة متخصصة، فلا تنقل عادة نسخ بيانات `API` إلى مخزن عالمي؛ هنا تبقى في ذاكرة الاستعلامات بمفاتيح وإبطال.",
            en: "The debate is familiar: setState locally, Riverpod/Bloc globally. The honest difference is TanStack Query separating server state with a specialized tool, so do not transfer the habit of copying API data into a global store; here it stays in the query cache with keys and invalidation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسخ بيانات الخادم إلى المخزن العالمي",
          en: "Copying server data into the global store",
        },
        body: {
          ar: "جلب القائمة ثم نسخها إلى `Zustand` مع أعلام تحميل يدوية يخلق نسختين من الحقيقة بلا إبطال. اترك البيانات في `TanStack Query`، واحفظ في المخزن المعرفات والتفضيلات فقط.",
          en: "Fetching a list then copying it into Zustand with manual loading flags creates two truths with no invalidation. Leave data in TanStack Query; store only ids and preferences globally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سياق واحد عملاق يعيد تصيير التطبيق",
          en: "One giant context re-rendering the app",
        },
        body: {
          ar: "وضع كل حالة التطبيق في `Context` واحد يعني إعادة تصيير كل مستهلك عند أي تغيير، ومنها الكتابة في حقل بحث. قسّم السياقات بحسب معدل التغير، أو انتقل لمخزن بمحددات للحالة المتغيرة كثيرًا.",
          en: "Putting all app state in one Context re-renders every consumer on any change, including typing in a search field. Split contexts by change rate, or move frequently changing state to a selector store.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "رموز وأسرار داخل مخزن محفوظ عادي",
          en: "Tokens and secrets inside an ordinary persisted store",
        },
        body: {
          ar: "المخزن المحفوظ على القرص نص واضح يمكن قراءته من نسخة احتياطية أو جهاز مخترق. الرموز مكانها `SecureStore` و`Keychain`/`Keystore` كما في درس المصادقة، لا مخزن تفضيلات.",
          en: "A persisted store is plaintext readable from a backup or compromised device. Tokens belong in SecureStore and Keychain/Keystore as in the auth lesson, not a preferences store.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصنيف حالة تطبيق توصيل",
          en: "Exercise 1: classify a delivery app state",
        },
        prompt: {
          ar: "صنّف في شيفرة `TypeScript` ثماني قيم من تطبيق توصيل إلى محلية أو خادم أو عالمية، مع سبب لكل تصنيف، ثم اكتب مخزن `Zustand` للعالمية فقط.",
          en: "In TypeScript code classify eight values from a delivery app as local, server or global, with a reason each, then write a Zustand store for the global ones only.",
        },
        requirements: {
          ar: [
            "القيم: نص بحث، قائمة مطاعم، سلة، مظهر، حالة طلب، تبويب مفتوح، عنوان مختار، مجموع السلة.",
            "المجموع يجب أن يكون محسوبًا لا مخزنًا، وقائمة المطاعم وحالة الطلب حالتا خادم.",
            "المخزن العالمي يحتوي فقط ما يملكه العميل ويعبر شاشات بعيدة.",
          ],
          en: [
            "Values: search text, restaurant list, cart, theme, order status, open tab, selected address, cart total.",
            "The total must be computed not stored; restaurant list and order status are server state.",
            "The global store holds only client-owned values crossing distant screens.",
          ],
        },
        hint: {
          ar: "اسأل عن كل قيمة: من يملكها؟ كم تعيش؟ من يقرأها؟ واكتب الإجابة تعليقًا قبل التصنيف.",
          en: "For each value ask: who owns it, how long does it live, who reads it? Write the answer as a comment before classifying.",
        },
        solution: {
          language: "tsx",
          code: `// search text: local (dies with screen)
// restaurant list, order status: server (API owns, cache+invalidate)
// cart items, theme, selected address id: global client
// open tab: local. cart total: derived, never stored.
import { create } from "zustand";

type Item = { dishId: string; priceCents: number };
type State = {
  items: Item[];
  theme: "light" | "dark";
  addressId: string | null;
  add: (i: Item) => void;
};
export const useDelivery = create<State>()((set) => ({
  items: [],
  theme: "light",
  addressId: null,
  add: (i) => set((s) => ({ items: [...s.items, i] })),
}));
export const useTotal = () =>
  useDelivery((s) => s.items.reduce((a, i) => a + i.priceCents, 0));`,
          explanation: {
            ar: "التصنيف مكتوب قبل الشيفرة، والمخزن صغير مقصودًا، والمجموع محسوب فلا يتناقض مع العناصر أبدًا.",
            en: "Classification written before code, the store deliberately small, and the total computed so it never contradicts items.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح إعادة تصيير شاملة",
          en: "Exercise 2: fix app-wide re-renders",
        },
        prompt: {
          ar: "تطبيق يضع حالة الكتابة والمظهر والجلسة في `Context` واحد فيعيد تصيير كل الشاشات مع كل حرف. أعد التصميم واشرح أين تذهب كل قيمة ولماذا.",
          en: "An app puts typing state, theme and session in one Context, re-rendering every screen per keystroke. Redesign it and explain where each value goes and why.",
        },
        requirements: {
          ar: [
            "نص الكتابة يعود محليًا إلى شاشة البحث.",
            "المظهر يبقى سياقًا نادر التغير أو مخزنًا بمحددات.",
            "الجلسة معرف ودور فقط، والرموز في تخزين آمن.",
          ],
          en: [
            "Typing text returns local to the search screen.",
            "Theme stays a rarely changing context or a selector store.",
            "Session is id and role only; tokens in secure storage.",
          ],
        },
        hint: {
          ar: "قسّم بحسب معدل التغير والملكية، لا بحسب اسم الشاشة التي ظهرت فيها القيمة أول مرة.",
          en: "Split by change rate and ownership, not by the screen where the value first appeared.",
        },
        solution: {
          language: "tsx",
          code: `import { useState } from "react";
import { create } from "zustand";

// Typing: local to the search screen.
export function SearchScreen() {
  const [query, setQuery] = useState("");
  return null; // render list filtered by query (server data via query cache)
}

// Theme + session identity: small global store, narrow selectors.
type AppState = { theme: "light" | "dark"; userId: string | null };
export const useApp = create<AppState>()(() => ({ theme: "light", userId: null }));
export const useTheme = () => useApp((s) => s.theme);
// Tokens never enter this store: SecureStore owns them.`,
          explanation: {
            ar: "فصل معدل التغير يوقف إعادة التصيير الشاملة، وفصل الملكية يبقي الرموز خارج المخزن العادي.",
            en: "Separating change rates stops app-wide re-renders, and separating ownership keeps tokens out of the ordinary store.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف قبل أن تختار: محلية، أم حالة خادم، أم عالمية للعميل، بسؤال الملكية والعمر والقارئين.",
      "بيانات الخادم في `TanStack Query` بمفاتيح وإبطال، لا منسوخة إلى مخزن عالمي بأعلام يدوية.",
      "`Context` للتوزيع نادر التغير، و`Zustand` لحالة عميل متوسطة بمحددات، و`Redux Toolkit` لانضباط وتدقيق فرق كبيرة.",
      "القيم المشتقة تُحسب ولا تُخزن، ومصدر الحقيقة واحد دائمًا.",
      "المخزن العالمي الصحي صغير: تفضيلات وجلسة ومعرفات، لا نماذج مؤقتة ولا أسرار ولا نسخ خادم.",
    ],
    takeawaysEn: [
      "Classify before choosing: local, server, or global client, by ownership, lifetime and readers.",
      "Server data lives in TanStack Query with keys and invalidation, not copied into a global store with manual flags.",
      "Context for rarely changing distribution, Zustand for medium client state with selectors, Redux Toolkit for large-team discipline and auditing.",
      "Derived values are computed, never stored; one source of truth always.",
      "A healthy global store is small: preferences, session and ids—no temporary forms, secrets or server copies.",
    ],
    glossary: [
      {
        term: "Server State",
        definition: {
          ar: "حالة خادم: بيانات يملكها مصدر بعيد، نسخة العميل منها تحتاج تخزينًا مؤقتًا وإبطالًا ومزامنة.",
          en: "Server state: data owned by a remote source; the client copy needs caching, invalidation and synchronization.",
        },
      },
      {
        term: "Selector",
        definition: {
          ar: "محدد: دالة تقرأ شريحة من المخزن، فلا يعيد المكون التصيير إلا عند تغير تلك الشريحة.",
          en: "Selector: a function reading a store slice, so the component re-renders only when that slice changes.",
        },
      },
      {
        term: "Derived Value",
        definition: {
          ar: "قيمة مشتقة: تُحسب من قيم أخرى كالمجموع من العناصر، ولا تُخزن مستقلة أبدًا.",
          en: "Derived value: computed from other values like a total from items, never stored independently.",
        },
      },
      {
        term: "Prop Drilling",
        definition: {
          ar: "حفر الخصائص: تمرير قيمة عبر مكونات وسيطة لا تحتاجها للوصول إلى مستهلك بعيد.",
          en: "Prop drilling: passing a value through intermediate components that do not need it to reach a distant consumer.",
        },
      },
      {
        term: "Reducer",
        definition: {
          ar: "مخفض: دالة نقية تحسب الحالة التالية من الحالية وفعل مسمى، أساس انضباط `Redux`.",
          en: "Reducer: a pure function computing next state from current state and a named action, the basis of Redux discipline.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-state-management-decision-demo.js
// Plain JS simulation: a tiny selector store + derived values.
// Shows that subscribers wake only when their slice changes.

function createStore(initial) {
  let state = { ...initial };
  const listeners = new Set();
  return {
    getState: () => state,
    setState(patch) {
      const prev = state;
      state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
      for (const l of listeners) l(state, prev);
    },
    subscribe(selector, onChange) {
      let current = selector(state);
      const listener = (next) => {
        const selected = selector(next);
        if (!Object.is(selected, current)) {
          current = selected;
          onChange(selected);
        }
      };
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

const store = createStore({ theme: "light", locale: "ar", items: [] });
store.subscribe((s) => s.theme, (t) => console.log("header re-renders, theme =", t));
store.subscribe(
  (s) => s.items.reduce((sum, i) => sum + i.priceCents, 0),
  (total) => console.log("cart badge re-renders, total =", total),
);

console.log("change locale (nobody subscribed to it):");
store.setState({ locale: "en" });
console.log("toggle theme:");
store.setState({ theme: "dark" });
console.log("add item (derived total recomputed, never stored):");
store.setState((s) => ({ items: [...s.items, { courseId: "rn", priceCents: 4900 }] }));
console.log("final state keys:", Object.keys(store.getState()).join(", "));
console.log("note: no total key exists in state; it is always derived.");`,
    quiz: [
      {
        questionAr:
          "شاشة قائمة دروس تجلب البيانات ثم تنسخها إلى مخزن عالمي مع علمي تحميل وخطأ يدويين، وبدأت الشاشات تعرض أسعارًا قديمة. ما التشخيص والإصلاح الأصح؟",
        questionEn:
          "A lesson list screen fetches data then copies it into a global store with manual loading/error flags, and screens started showing stale prices. What is the soundest diagnosis and fix?",
        optionsAr: [
          "البيانات حالة خادم نُسخت يدويًا بلا إبطال؛ انقلها إلى `TanStack Query` بمفاتيح استعلام واترك في المخزن المعرفات فقط",
          "المخزن صغير؛ كبّره بشرائح أكثر حتى تتسع النسخ",
          "المشكلة في `fetch`؛ استبدله بمكتبة أخرى وابقِ النسخ",
          "أضف مؤقتًا يعيد النسخ كل دقيقة لتبقى الأسعار حديثة",
        ],
        optionsEn: [
          "The data is server state copied manually with no invalidation; move it to TanStack Query with query keys and keep only ids in the store",
          "The store is small; enlarge it with more slices to fit copies",
          "The problem is fetch; swap the library and keep copying",
          "Add a timer re-copying every minute to keep prices fresh",
        ],
        answer: 0,
        explanationAr:
          "الأسعار القديمة عرض لنسخة يدوية بلا إبطال. حالة الخادم تحتاج ذاكرة استعلامات تعرف القدم والإبطال، والمخزن العالمي للمعرفات والتفضيلات فقط.",
        explanationEn:
          "Stale prices are a symptom of a manual copy with no invalidation. Server state needs a query cache aware of staleness and invalidation; the global store keeps ids and preferences only.",
      },
      {
        questionAr:
          "كل حرف يُكتب في حقل بحث يعيد تصيير شاشات لا علاقة لها بالبحث. الحالة كلها في `Context` واحد. ما السبب الجذري؟",
        questionEn:
          "Every character typed in a search field re-renders unrelated screens. All state sits in one Context. What is the root cause?",
        optionsAr: [
          "`React Native` بطيء بطبيعته ولا حل",
          "قيمة السياق تتغير مع كل حرف فيعيد كل مستهلك التصيير؛ نص البحث محلي، والسياق للقيم نادرة التغير أو مخزن بمحددات",
          "حقل البحث يحتاج تأخيرًا (`Debounce`) فقط",
          "الشاشات كثيرة؛ احذف بعضها",
        ],
        optionsEn: [
          "React Native is inherently slow, no fix",
          "The context value changes per keystroke so every consumer re-renders; search text is local, context is for rare changes or use a selector store",
          "The search field only needs debounce",
          "Too many screens; delete some",
        ],
        answer: 1,
        explanationAr:
          "إعادة التصيير الشاملة نتيجة نموذج `Context`: تغير القيمة يوقظ كل مستهلك. الحل تصنيفي: النص محلي، والعالمي النادر في سياق أو مخزن بمحددات ضيقة.",
        explanationEn:
          "App-wide re-renders follow the Context model: a value change wakes every consumer. The fix is classification: text local, rare globals in context or a narrow-selector store.",
      },
      {
        questionAr:
          "فريق كبير يبني تطبيقًا ماليًا يحتاج تدقيق كل تغيير حالة وإعادة إنتاج الأخطاء من سجل أفعال. أي اختيار مبرر أكثر؟",
        questionEn:
          "A large team builds a finance app needing audit of every state change and bug reproduction from an action log. Which choice is most justified?",
        optionsAr: [
          "`Context` واحد لكل شيء لبساطته",
          "حالة محلية في كل شاشة بلا مشاركة",
          "`Redux Toolkit` بأفعال مسماة ومخفضات نقية وأدوات تتبع، مع بقاء بيانات الخادم في ذاكرة الاستعلامات",
          "`Zustand` بلا أي اتفاق بنية",
        ],
        optionsEn: [
          "One Context for everything for simplicity",
          "Local state per screen with no sharing",
          "Redux Toolkit with named actions, pure reducers and tracing tools, keeping server data in the query cache",
          "Zustand with no structural agreement",
        ],
        answer: 2,
        explanationAr:
          "حاجة التدقيق وإعادة الإنتاج هي بالضبط ما يبرر ثمن `Redux Toolkit`: كل تغيير فعل مسمى قابل للتتبع. وبيانات الخادم تبقى خارج المخزن رغم ذلك.",
        explanationEn:
          "Audit and reproduction needs are exactly what justify Redux Toolkit cost: every change a named traceable action. Server data still stays out of the store.",
      },
      {
        questionAr:
          "سلة تخزن العناصر والمجموع معًا، وظهر مجموع لا يطابق العناصر بعد حذف من شاشة ثانية. ما القاعدة المنتهكة؟",
        questionEn:
          "A cart stores items and total together, and a total mismatching items appeared after removal from a second screen. Which rule was violated?",
        optionsAr: [
          "المخزن يجب أن يحفظ على القرص دائمًا",
          "الحذف يجب أن يكون من شاشة واحدة فقط",
          "المجموع يحتاج نسخة ثالثة للتحقق",
          "القيم المشتقة لا تُخزن؛ المجموع يُحسب بمحدد من العناصر مصدر الحقيقة الواحد",
        ],
        optionsEn: [
          "The store must always persist to disk",
          "Removal must happen from one screen only",
          "The total needs a third copy for verification",
          "Derived values are not stored; the total is selector-computed from items, the single source of truth",
        ],
        answer: 3,
        explanationAr:
          "تخزين المشتق يخلق مصدرَي حقيقة يتناقضان عند أول مسار ينسى التحديث. احسب المجموع دائمًا من العناصر.",
        explanationEn:
          "Storing the derived creates two truths contradicting at the first path forgetting an update. Always compute the total from items.",
      },
    ],
  },
  {
    slug: "react-native-async-networking-data-fetching",
    titleAr:
      "الشبكة وجلب البيانات في `React Native`: `fetch` و`TanStack Query` والتخزين المؤقت والإلغاء والترقيم اللانهائي",
    titleEn:
      "Networking and data fetching in React Native: fetch, TanStack Query, caching, cancellation and infinite pagination",
    summaryAr:
      "شاشة بيانات محترفة لا تعني طلبًا ناجحًا فقط، بل سلوكًا صادقًا في كل الحالات: تحميل أول، وبيانات قديمة تُعرض أثناء التحديث، وخطأ شبكة قابل لإعادة المحاولة، وفراغ حقيقي، وترقيم لا يكرر ولا يفقد عناصر. يبني هذا الدرس طبقة شبكة كاملة في `React Native` مع `Expo` و`TypeScript`: عميل `fetch` مكتوب الأنواع يعالج الأخطاء بتصنيف واضح، و`TanStack Query` بمفاتيح استعلام مصممة كعقد، وزمن قدم (`Stale Time`) مضبوط بحسب طبيعة البيانات لا بالعادة، وإعادة محاولة بتراجع أسي للأخطاء العابرة فقط، وإلغاء طلبات عند مغادرة الشاشة أو تغير البحث، واستعلامات لانهائية (`Infinite Queries`) بترقيم مؤشر (`Cursor`) آمن. ونفرق بصدق بين `fetch` و`axios`، ونرسم حالات الواجهة الأربع التي يجب أن يراها المستخدم بدل دوّارة تحميل أبدية أو شاشة بيضاء صامتة عند أول انقطاع. وكل قرار فيها مبرر بسلوك مستخدم حقيقي على شبكة جوال متقلبة لا بمثال مثالي في بيئة تطوير مستقرة.",
    summaryEn:
      "A professional data screen is not just a successful request, but honest behavior in every state: first load, stale data shown while refreshing, a retryable network error, genuine emptiness, and pagination that neither duplicates nor loses items. This lesson builds a complete networking layer in React Native with Expo and TypeScript: a typed fetch client classifying errors clearly, TanStack Query with query keys designed as a contract, stale time tuned to data nature rather than habit, exponential-backoff retries for transient errors only, request cancellation when leaving a screen or changing search, and infinite queries with safe cursor pagination. We honestly distinguish fetch from axios, and draw the four UI states users must see instead of an eternal spinner or a silent blank screen at the first disconnect.",
    duration: "125 دقيقة",
    source: "https://tanstack.com/query/latest/docs/framework/react/overview",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: الخطافات والوعود (`Promises`) والأنواع الصارمة أساس كل شيفرة شبكة هنا.",
      "إتمام الوحدة الأولى ودرس قرار إدارة الحالة من هذه الوحدة: بيانات الخادم حالة خادم لا نسخ في مخزن عالمي.",
      "يُنصح بشدة بدرس `REST`/`OpenAPI` قبل هذا الدرس: حالات `HTTP` وعقود `API` والترقيم تُستخدم هنا بلا إعادة شرح.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: hooks, promises and strict types underpin all networking code here.",
      "Unit 1 and the state-management decision lesson of this unit completed: server data is server state, not copies in a global store.",
      "The REST/OpenAPI lesson is strongly recommended before this one: HTTP statuses, API contracts and pagination are used without re-explanation.",
    ],
    objectivesAr: [
      "كتابة عميل `fetch` مكتوب الأنواع يصنف أخطاء الشبكة و`HTTP` والتحليل إلى أنواع مميزة قابلة للمعالجة.",
      "تصميم مفاتيح استعلام (`Query Keys`) هرمية تتيح إبطالًا دقيقًا بلا مسح الذاكرة كلها.",
      "ضبط زمن القدم وإعادة المحاولة بتراجع أسي بحسب طبيعة البيانات ونوع الخطأ، لا بقيم افتراضية عمياء.",
      "إلغاء الطلبات الزائدة عند تغير البحث أو مغادرة الشاشة باستخدام `AbortSignal`.",
      "بناء قائمة لانهائية بترقيم مؤشر مع حالات تحميل وخطأ وفراغ ونهاية صادقة في الواجهة.",
    ],
    objectivesEn: [
      "Write a typed fetch client classifying network, HTTP and parse errors into distinct handleable types.",
      "Design hierarchical query keys enabling precise invalidation without wiping the whole cache.",
      "Tune stale time and exponential-backoff retries by data nature and error kind, not blind defaults.",
      "Cancel redundant requests on search change or screen exit using AbortSignal.",
      "Build an infinite list with cursor pagination and honest loading, error, empty and end states in the UI.",
    ],
    explanationAr: [
      "تبدأ طبقة الشبكة الناضجة من تصنيف الأخطاء، لأن كل خطأ يستحق سلوكًا مختلفًا. **خطأ شبكة** (انقطاع، مهلة) عابر غالبًا ويستحق إعادة محاولة وتراجعًا. **خطأ `HTTP`** يحمل حكم الخادم: ‏`401` يعني جلسة منتهية تذهب لتجديد الرمز أو تسجيل الدخول، و`404` يعني غير موجود لا يُعاد، و`422` يعني مدخلات مرفوضة تُعرض للمستخدم، و`5xx` عطل خادم قد يزول. **خطأ تحليل** (`Parse Error`) يعني أن العقد انكسر: وصل `HTML` بدل `JSON` أو تغير شكل الحقول، وإعادة المحاولة عبث والتسجيل واجب. عميل `fetch` الذي يرمي سلسلة نصية واحدة لكل هذا يجعل الواجهة عمياء. اكتب عميلًا صغيرًا مكتوب الأنواع يعيد أو يرمي أخطاء مميزة (`Discriminated Errors`) تحمل الحالة والرسالة، وتحقق من شكل الاستجابة عند الحدود قبل أن تثق بها بقية الشيفرة، فالأنواع في `TypeScript` وعود وقت ترجمة لا ضمان وقت تشغيل.",
      "أما `TanStack Query` فيدير دورة حياة حالة الخادم: مفتاح استعلام يعرّف البيانات، وذاكرة مؤقتة تعرض القديم فورًا أثناء جلب الجديد (`Stale-While-Revalidate`)، وزمن قدم (`Stale Time`) يقرر متى تصبح البيانات «قديمة تستحق إعادة جلب»، وزمن احتفاظ (`GC Time`) يقرر متى تُنسى من الذاكرة. ضبط زمن القدم قرار منتج لا رقم سحري: كتالوج دروس يتغير يوميًا يحتمل دقائق، ورصيد محفظة يحتاج ثوانٍ أو إعادة جلب عند التركيز، وقائمة إشعارات بينهما. مفاتيح الاستعلام عقد تصميم: هرمية من العام إلى الخاص مثل `['lessons', courseId, { filter }]` تتيح إبطال كل دروس مقرر واحد دون لمس غيرها، بينما مفتاح نصي مسطح واحد يجعل الإبطال إما شاملًا مكلفًا أو ناقصًا يعرض قديمًا. وكل متغير يغير النتيجة يجب أن يكون في المفتاح، وإلا عرضت ذاكرة بحث سابق نتائج بحث جديد.",
      "إعادة المحاولة والإلغاء وجهان لاحترام الشبكة والمستخدم. أعد المحاولة فقط للأخطاء العابرة (شبكة و`5xx` و`429` مع احترام `Retry-After`)، بتراجع أسي مع اهتزاز عشوائي (`Jitter`) حتى لا تتوافق أجهزة آلاف المستخدمين في موجة واحدة على خادم يتعافى. لا تعِد أخطاء العميل `4xx`، فتكرار طلب مرفوض لا يصلحه ويستهلك بطارية وبيانات. والإلغاء (`Cancellation`) عبر `AbortSignal` يوقف طلب بحث تجاوزه حرف جديد، وطلب شاشة غادرها المستخدم، فيوفر عرض النطاق ويمنع سباقات تصل فيها استجابة قديمة بعد جديدة فتكتب فوقها. `TanStack Query` يمرر إشارة إلغاء لدالة الجلب، ومهمتك تمريرها إلى `fetch` فعلًا؛ إشارة لا تصل إلى الطلب لا تلغي شيئًا، وهذا خطأ صامت شائع.",
      "واجهة البيانات الصادقة تعرض أربع حالات مميزة لا حالة واحدة ملتبسة. **تحميل أول** بلا بيانات: هيكل عظمي (`Skeleton`) بشكل المحتوى القادم لا دوّارة وسط شاشة فارغة. **بيانات مع تحديث جارٍ**: اعرض القديم مع مؤشر تحديث خفيف، لا تمسح الشاشة عند كل إعادة جلب. **خطأ**: رسالة بلغة المستخدم وسبب مفهوم وزر إعادة محاولة، مع تمييز انقطاع الشبكة عن خطأ الخادم. **فراغ**: حالة مصممة تشرح لماذا لا شيء هنا وما الخطوة التالية، لا قائمة بيضاء تبدو عطلًا. والترقيم اللانهائي يضيف حالة خامسة: نهاية القائمة. ترقيم المؤشر (`Cursor Pagination`) أأمن من الإزاحة (`Offset`) حين تتغير البيانات أثناء التصفح، فلا تتكرر عناصر ولا تختفي. ومن جاء من `Flutter` يعرف `FutureBuilder` وحالاته؛ الفارق أن ذاكرة الاستعلامات هنا تفصل الجلب عن الشاشة، فتعود لشاشة زرتها فتجد بياناتها فورًا لا دوّارة جديدة.",
    ],
    explanationEn: [
      "A mature networking layer starts by classifying errors, because each deserves different behavior. A **network error** (disconnect, timeout) is usually transient and deserves retry with backoff. An **HTTP error** carries the server verdict: 401 means an expired session heading to token refresh or login, 404 means not found and is not retried, 422 means rejected input shown to the user, and 5xx is a server fault that may pass. A **parse error** means the contract broke: HTML arrived instead of JSON or field shapes changed; retrying is futile and logging is mandatory. A fetch client throwing one string for all this blinds the UI. Write a small typed client returning or throwing discriminated errors carrying status and message, and validate response shape at the boundary before the rest of the code trusts it, since TypeScript types are compile-time promises, not runtime guarantees.",
      "TanStack Query manages the server-state lifecycle: a query key identifying the data, a cache showing stale data instantly while fetching fresh (stale-while-revalidate), stale time deciding when data becomes 'old enough to refetch', and garbage-collection time deciding when it is forgotten. Stale time is a product decision, not a magic number: a lesson catalog changing daily tolerates minutes, a wallet balance needs seconds or refetch on focus, notifications sit between. Query keys are a design contract: hierarchical from general to specific like ['lessons', courseId, { filter }] enabling invalidation of one course lessons without touching others, while one flat string key makes invalidation either costly-total or incomplete showing stale. Every variable changing the result must be in the key, or a previous search cache will show for a new search.",
      "Retries and cancellation are two faces of respecting network and user. Retry only transient errors (network, 5xx, and 429 honoring Retry-After), with exponential backoff plus jitter so thousands of devices do not synchronize into one wave against a recovering server. Never retry client 4xx errors; repeating a rejected request fixes nothing and burns battery and data. Cancellation via AbortSignal stops a search request superseded by a new character and a request from a screen the user left, saving bandwidth and preventing races where an old response arrives after a new one and overwrites it. TanStack Query passes a cancellation signal to your fetch function; your job is forwarding it into fetch itself. A signal never reaching the request cancels nothing, a common silent bug.",
      "An honest data UI shows four distinct states, not one ambiguous one. **First load** with no data: a skeleton shaped like coming content, not a spinner on a blank screen. **Data with refresh running**: show the old with a light refreshing indicator; do not blank the screen on every refetch. **Error**: a message in user language, an understandable cause and a retry button, distinguishing disconnect from server error. **Empty**: a designed state explaining why nothing is here and the next step, not a white list looking like a fault. Infinite pagination adds a fifth: end of list. Cursor pagination is safer than offset when data changes while browsing, so items neither duplicate nor vanish. Those from Flutter know FutureBuilder and its states; the difference is the query cache separating fetching from screen, so returning to a visited screen finds its data instantly, not a new spinner.",
    ],
    sections: [
      {
        title: {
          ar: "عميل `fetch` مكتوب الأنواع: أخطاء مميزة وتحقق عند الحدود",
          en: "A typed fetch client: discriminated errors and boundary validation",
        },
        paragraphs: {
          ar: [
            "الفرق بين `fetch` و`axios` اليوم أصغر مما توحي المقالات القديمة: `fetch` مدمج في `React Native`، يدعم الإلغاء بـ`AbortController`، ولا يضيف حجمًا. `axios` يمنح اعتراضات (`Interceptors`) جاهزة وتحويل `JSON` تلقائيًا ورميًا عند حالات الخطأ، بثمن تبعية وحجم. كثير من الفرق تبني عميلًا صغيرًا فوق `fetch` وتكسب التحكم الكامل. الأهم من الاختيار هو العقد: دالة واحدة تضيف ترويسات المصادقة واللغة، ومهلة زمنية، وتصنيف أخطاء، وتحقق شكل. لاحظ أن `fetch` لا يرمي عند `404` أو `500`؛ ينجح الوعد مع استجابة غير ناجحة، ونسيان فحص `response.ok` هو أشهر خطأ شبكة للمبتدئين، فيمرر جسم خطأ بوصفه بيانات ناجحة حتى ينهار العرض بعيدًا عن السبب.",
            "التحقق عند الحدود يحمي بقية التطبيق: استجابة `API` بيانات غير موثوقة مهما وثقت بالخادم، لأن إصدارات الخادم تتغير والوسطاء يتدخلون. تحقق خفيف من الحقول الحرجة أو مكتبة مخطط (`Schema`) عند الحدود مرة واحدة، ثم اعمل بأنواع صارمة داخليًا بلا فحوص متكررة في كل شاشة. ورسائل الخطأ للمستخدم تُبنى من التصنيف لا من نص الخادم الخام: رسالة الخادم قد تكون تقنية أو بلغة أخرى أو تكشف تفاصيل داخلية. سجّل التفاصيل تقنيًا، واعرض للمستخدم سببًا مفهومًا وفعلًا تاليًا واضحًا. المثال يبني هذا العميل كاملًا في أسطر قليلة.",
          ],
          en: [
            "The fetch versus axios difference today is smaller than old articles suggest: fetch is built into React Native, supports AbortController cancellation, and adds no size. Axios gives ready interceptors, automatic JSON transform and throwing on error statuses, at the price of a dependency and size. Many teams build a small client over fetch and gain full control. More important than the choice is the contract: one function adding auth and language headers, a timeout, error classification and shape validation. Note fetch does not throw on 404 or 500; the promise resolves with a non-ok response, and forgetting to check response.ok is the most famous beginner networking bug, passing an error body as successful data until rendering crashes far from the cause.",
            "Boundary validation protects the rest of the app: an API response is untrusted data however much you trust the server, because server versions change and intermediaries intervene. Light validation of critical fields or a schema library at the boundary once, then work with strict types internally without repeated checks per screen. User error messages are built from classification, not raw server text: server messages may be technical, in another language, or leak internals. Log details technically; show the user an understandable cause and a clear next action. The example builds this client completely in a few lines.",
          ],
        },
        code: {
          language: "ts",
          snippet: `export type ApiError =
  | { kind: "network"; message: string }
  | { kind: "http"; status: number; message: string }
  | { kind: "parse"; message: string };

const BASE_URL = "https://api.sanad.example/v1";

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(BASE_URL + path, {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") throw e; // caller cancelled
    throw { kind: "network", message: "No connection" } satisfies ApiError;
  }
  if (!response.ok) {
    throw { kind: "http", status: response.status, message: response.statusText } satisfies ApiError;
  }
  try {
    return (await response.json()) as T; // validate shape here in real code
  } catch {
    throw { kind: "parse", message: "Malformed response" } satisfies ApiError;
  }
}`,
          explanation: {
            ar: "ثلاثة أنواع خطأ مميزة، وفحص `response.ok` صريح، وإلغاء يمر بلا تحويل، وإشارة إلغاء تصل إلى `fetch` فعلًا.",
            en: "Three discriminated error kinds, explicit response.ok check, cancellation passing through unconverted, and a signal actually reaching fetch.",
          },
          expectedOutput: `Network, HTTP and parse failures arrive as distinct kinds the UI can handle differently.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `fetch` لا يرمي عند `500`",
            en: "Warning: fetch does not throw on 500",
          },
          body: {
            ar: "وعد `fetch` ينجح مع أي استجابة `HTTP` حتى الخطأ؛ يرفض فقط عند فشل الشبكة أو الإلغاء. بلا فحص `response.ok` ستعامل جسم الخطأ بياناتٍ، وينهار العرض بعيدًا عن السبب الحقيقي.",
            en: "The fetch promise resolves for any HTTP response including errors; it rejects only on network failure or cancellation. Without checking response.ok you treat an error body as data, and rendering crashes far from the real cause.",
          },
        },
      },
      {
        title: {
          ar: "`TanStack Query`: مفاتيح وقدم وإعادة محاولة مضبوطة بالقرار لا بالعادة",
          en: "TanStack Query: keys, staleness and retries tuned by decision, not habit",
        },
        paragraphs: {
          ar: [
            "مفتاح الاستعلام هوية البيانات في الذاكرة، وتصميمه يقرر دقة الإبطال لاحقًا. اجعله مصفوفة هرمية: نوع المورد، ثم المعرف، ثم المرشحات كائنًا مستقرًا. كل متغير يغير النتيجة داخل المفتاح: معرف مقرر، ونص بحث، وصفحة، ولغة إن تغيرت الاستجابة بها. إغفال متغير يعني عرض بيانات غيره بثقة، وهو خطأ يصعب تتبعه لأنه يظهر «أحيانًا» بحسب ترتيب الزيارات. والإبطال بعد تعديل (`Mutation`) يكون بالمفتاح أو بادئته: بعد إتمام درس أبطل تقدم المقرر وقائمته، لا ذاكرة التطبيق كلها، فإعادة جلب كل شيء عقوبة شبكة وبطارية على المستخدم.",
            "زمن القدم وإعادة المحاولة قراران لكل مورد. كتالوج شبه ثابت: قدم بالدقائق وإعادة محاولة مرتين. بيانات حية كحالة طلب: قدم بالثواني وإعادة جلب عند عودة التركيز للشاشة. وإعادة المحاولة الافتراضية ثلاث مرات بتراجع أسي تناسب العابر، لكنها تؤخر ظهور خطأ حقيقي؛ لطلب تفاعلي ينتظره المستخدم قد تقللها، ولجلب خلفي تزيده. الأهم: لا تعِد أخطاء `4xx`، فالطلب المرفوض سيُرفض ثانية. مرّر دالة إعادة محاولة تفحص نوع الخطأ المصنف من عميلك، فيتكامل التصنيف مع السياسة. الجدول يلخص الضبط بحسب طبيعة البيانات.",
          ],
          en: [
            "The query key is the data identity in cache, and its design decides invalidation precision later. Make it a hierarchical array: resource type, then id, then filters as a stable object. Every variable changing the result belongs in the key: course id, search text, page, and language if the response varies by it. Omitting a variable means confidently showing another query data, a bug hard to trace because it appears 'sometimes' depending on visit order. Invalidation after a mutation uses the key or its prefix: after completing a lesson invalidate that course progress and list, not the whole app cache; refetching everything is a network and battery punishment for the user.",
            "Stale time and retries are per-resource decisions. A near-static catalog: minutes of staleness, two retries. Live data like order status: seconds of staleness, refetch when the screen regains focus. Default three retries with exponential backoff suits the transient, but delays showing a real error; for an interactive request the user awaits you may reduce it, for background fetch increase it. Most importantly: never retry 4xx errors; a rejected request will be rejected again. Pass a retry function inspecting your client classified error kind, so classification integrates with policy. The table summarizes tuning by data nature.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useQuery } from "@tanstack/react-query";
import { apiGet, type ApiError } from "./api";

type Lesson = { id: string; title: string; minutes: number };

export function useLessons(courseId: string, query: string) {
  return useQuery<Lesson[], ApiError>({
    // Hierarchical key: every result-changing variable included.
    queryKey: ["lessons", courseId, { query }],
    queryFn: ({ signal }) =>
      apiGet<Lesson[]>(\`/courses/\${courseId}/lessons?q=\${encodeURIComponent(query)}\`, signal),
    staleTime: 5 * 60_000, // catalog changes slowly: 5 minutes fresh
    retry: (failureCount, error) => {
      if (error.kind === "http" && error.status < 500) return false; // never retry 4xx
      return failureCount < 3; // transient only, exponential backoff by default
    },
  });
}`,
          explanation: {
            ar: "مفتاح هرمي شامل المتغيرات، وإشارة إلغاء ممررة، وقدم مضبوط لطبيعة الكتالوج، وإعادة محاولة ترفض أخطاء العميل.",
            en: "Hierarchical key including all variables, forwarded cancellation signal, staleness tuned to catalog nature, retries refusing client errors.",
          },
          expectedOutput: `Revisiting the screen within 5 minutes shows cached lessons instantly, no spinner.`,
        },
        table: {
          title: {
            ar: "جدول قرار: ضبط القدم والمحاولة بحسب طبيعة البيانات",
            en: "Decision table: staleness and retry tuning by data nature",
          },
          headers: {
            ar: [
              "طبيعة البيانات",
              "زمن القدم",
              "إعادة المحاولة",
              "إعادة الجلب",
            ],
            en: ["Data nature", "Stale time", "Retries", "Refetch"],
          },
          rows: [
            {
              cellsAr: [
                "كتالوج شبه ثابت",
                "دقائق (5–30)",
                "2–3 للعابر",
                "عند الإبطال بعد تعديل",
              ],
              cellsEn: [
                "Near-static catalog",
                "Minutes (5-30)",
                "2-3 transient",
                "On invalidation after mutation",
              ],
            },
            {
              cellsAr: [
                "ملف مستخدم",
                "دقيقة تقريبًا",
                "2",
                "عند التركيز وبعد تعديل الملف",
              ],
              cellsEn: [
                "User profile",
                "About a minute",
                "2",
                "On focus and after profile edit",
              ],
            },
            {
              cellsAr: [
                "حالة طلب حية",
                "ثوانٍ (5–15)",
                "3 بتراجع أسي",
                "عند التركيز ودوريًا بحذر",
              ],
              cellsEn: [
                "Live order status",
                "Seconds (5-15)",
                "3 with backoff",
                "On focus, cautiously periodic",
              ],
            },
            {
              cellsAr: [
                "رصيد مالي",
                "0–ثوانٍ قليلة",
                "1–2",
                "قبل كل عملية حساسة",
              ],
              cellsEn: [
                "Financial balance",
                "0 to few seconds",
                "1-2",
                "Before every sensitive operation",
              ],
            },
            {
              cellsAr: [
                "بحث أثناء الكتابة",
                "ثوانٍ مع إلغاء",
                "0–1",
                "عند تغير النص بعد تأخير قصير",
              ],
              cellsEn: [
                "Search while typing",
                "Seconds with cancellation",
                "0-1",
                "On text change after short debounce",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المفتاح عقد، راجعه كعقد",
            en: "Tip: the key is a contract, review it as one",
          },
          body: {
            ar: "في مراجعة الشيفرة اسأل عن كل استعلام: هل المفتاح يحمل كل متغير يغير النتيجة؟ وهل بادئته تسمح بإبطال دقيق بعد التعديل؟ خطأ المفتاح لا يظهر في اختبار واحد، بل في ترتيب زيارات حقيقي.",
            en: "In code review ask of every query: does the key carry every result-changing variable? Does its prefix allow precise invalidation after mutation? A key bug hides in single tests and appears in real visit order.",
          },
        },
      },
      {
        title: {
          ar: "الترقيم اللانهائي وحالات الواجهة الأربع بلا دوّارة أبدية",
          en: "Infinite pagination and the four UI states without an eternal spinner",
        },
        paragraphs: {
          ar: [
            "القائمة اللانهائية استعلام صفحات متسلسلة: كل صفحة تحمل عناصر ومؤشر الصفحة التالية أو غيابه علامة نهاية. `useInfiniteQuery` يجمع الصفحات في ذاكرة واحدة بمفتاح واحد، ويطلب التالية عند اقتراب التمرير من النهاية. ترقيم المؤشر (`Cursor`) يثبّت موضعك بقيمة عنصر أخير، فإدخال عناصر جديدة في الأعلى لا يزيح صفحاتك ولا يكررها، بينما ترقيم الإزاحة (`Offset`) ينزلق مع كل إدخال. وحارس التكرار واجب: لا تطلب صفحة تالية أثناء جلب جارٍ أو بعد بلوغ النهاية، وإلا أغرقت الخادم بطلبات مكررة عند كل حدث تمرير. وذيّل القائمة يعرض حالته بصدق: جارٍ تحميل المزيد، أو نهاية القائمة، أو خطأ مع إعادة محاولة للصفحة وحدها لا للقائمة كلها.",
            "حالات الواجهة تُبنى من أعلام الاستعلام بترتيب أولوية واضح: إن وُجدت بيانات اعرضها دائمًا، وأضف مؤشر تحديث إن كان جلب خلفي جارٍ، ولا تستبدلها بخطأ عابر إلا إن فشل تحديثها وبقيت قديمة مع تنبيه. إن لم توجد بيانات: تحميل أول بهيكل عظمي، أو خطأ برسالة وزر، أو فراغ مصمم. الخلط الشائع عرض دوّارة عند كل إعادة جلب فيومض المحتوى ويختفي موضع التمرير، أو عرض خطأ ملء الشاشة فوق بيانات صالحة لمجرد فشل تحديث خلفي. البيانات القديمة المعروضة مع تنبيه خفيف أفضل من شاشة خطأ، ما لم تكن حساسة كرصيد مالي يجب أن يعلن قدمه صراحة.",
          ],
          en: [
            "An infinite list is a query of sequential pages: each page carries items and a next-page cursor, or its absence marking the end. useInfiniteQuery gathers pages in one cache under one key and requests the next as scrolling nears the end. Cursor pagination anchors your position to a last-item value, so inserting new items at the top does not shift or duplicate your pages, while offset pagination slides with every insertion. A duplicate guard is mandatory: never request a next page while a fetch runs or after reaching the end, or you flood the server with repeated requests on every scroll event. The list footer shows its state honestly: loading more, end of list, or an error with retry for that page alone, not the whole list.",
            "UI states are built from query flags in clear priority order: if data exists always show it, add a refreshing indicator if a background fetch runs, and do not replace it with a transient error unless refresh failed and data stayed stale with a notice. If no data: first-load skeleton, or error with message and button, or designed empty. The common confusion is showing a spinner on every refetch so content flickers and scroll position vanishes, or a full-screen error over valid data merely because a background refresh failed. Old data shown with a light notice beats an error screen, unless it is sensitive like a financial balance that must declare its staleness explicitly.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useInfiniteQuery } from "@tanstack/react-query";
import { apiGet } from "./api";

type Page = { items: { id: string; title: string }[]; nextCursor: string | null };

export function useLessonFeed(courseId: string) {
  return useInfiniteQuery({
    queryKey: ["lesson-feed", courseId],
    initialPageParam: null as string | null,
    queryFn: ({ pageParam, signal }) =>
      apiGet<Page>(
        \`/courses/\${courseId}/feed\` + (pageParam ? \`?cursor=\${pageParam}\` : ""),
        signal,
      ),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    staleTime: 60_000,
  });
}

// In the screen: onEndReached={() => { if (hasNextPage && !isFetchingNextPage) fetchNextPage(); }}
// Footer: isFetchingNextPage -> loading more; !hasNextPage -> end; error -> retry page.`,
          explanation: {
            ar: "صفحات بمؤشر ثابت، ونهاية معلنة بغياب المؤشر، وحارس يمنع طلبات مكررة أثناء الجلب أو بعد النهاية.",
            en: "Cursor-anchored pages, end declared by absent cursor, and a guard preventing duplicate requests during fetch or after the end.",
          },
          expectedOutput: `Scrolling loads pages without duplicates; footer honestly shows loading, end or retry.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القديم المعروض أفضل من الفراغ",
            en: "Note: shown stale beats blank",
          },
          body: {
            ar: "عند فشل تحديث خلفي وبقاء بيانات صالحة، اعرضها مع تنبيه خفيف بدل شاشة خطأ كاملة. الاستثناء البيانات الحساسة كالأرصدة: أعلن قدمها صراحة ولا تقدّمها بوصفها حديثة.",
            en: "When a background refresh fails and valid data remains, show it with a light notice instead of a full error screen. The exception is sensitive data like balances: declare its staleness explicitly, never present it as fresh.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان فحص `response.ok`",
          en: "Forgetting to check response.ok",
        },
        body: {
          ar: "‏`fetch` ينجح مع `500`؛ بلا فحص يمر جسم الخطأ بياناتٍ وينهار العرض بعيدًا عن السبب. افحص الحالة قبل تحليل الجسم دائمًا في عميلك المركزي.",
          en: "fetch resolves on 500; unchecked, the error body passes as data and rendering crashes far from the cause. Always check status before parsing the body in your central client.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفتاح استعلام ينقصه متغير",
          en: "A query key missing a variable",
        },
        body: {
          ar: "بحث بلا نص البحث في المفتاح يعرض نتائج بحث سابق بثقة. كل متغير يغير النتيجة داخل المفتاح، وراجع المفاتيح في مراجعة الشيفرة كعقود.",
          en: "Search without the search text in its key confidently shows a previous search results. Every result-changing variable belongs in the key; review keys as contracts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة محاولة أخطاء العميل",
          en: "Retrying client errors",
        },
        body: {
          ar: "إعادة طلب `422` أو `404` ثلاث مرات لا تصلحه، وتؤخر رسالة الخطأ وتستهلك بطارية. أعد العابر فقط: شبكة و`5xx` و`429` باحترام `Retry-After`.",
          en: "Retrying a 422 or 404 three times fixes nothing, delays the error message and burns battery. Retry transient only: network, 5xx, and 429 honoring Retry-After.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بحث ملغي السباق",
          en: "Exercise 1: race-proof search",
        },
        prompt: {
          ar: "ابنِ خطاف بحث يلغي طلب النص السابق عند كتابة حرف جديد، ولا يعرض نتيجة قديمة فوق جديدة أبدًا.",
          en: "Build a search hook cancelling the previous text request when a new character is typed, never showing an old result over a new one.",
        },
        requirements: {
          ar: [
            "نص البحث داخل مفتاح الاستعلام.",
            "إشارة الإلغاء تمر إلى `fetch` فعلًا.",
            "لا إعادة محاولة لأخطاء `4xx`.",
          ],
          en: [
            "Search text inside the query key.",
            "Cancellation signal actually forwarded to fetch.",
            "No retries for 4xx errors.",
          ],
        },
        hint: {
          ar: "دالة الجلب تستقبل إشارة من `TanStack Query`؛ مهمتك تمريرها لعميلك لا إنشاء متحكم جديد.",
          en: "The query function receives a signal from TanStack Query; forward it to your client instead of creating a new controller.",
        },
        solution: {
          language: "tsx",
          code: `import { useQuery } from "@tanstack/react-query";
import { apiGet, type ApiError } from "./api";

type Result = { id: string; title: string };

export function useSearch(query: string) {
  return useQuery<Result[], ApiError>({
    queryKey: ["search", query],
    enabled: query.trim().length >= 2,
    queryFn: ({ signal }) =>
      apiGet<Result[]>(\`/search?q=\${encodeURIComponent(query)}\`, signal),
    staleTime: 30_000,
    retry: (count, error) =>
      !(error.kind === "http" && error.status < 500) && count < 2,
  });
}`,
          explanation: {
            ar: "المفتاح يفصل نتائج كل نص، والإشارة تلغي الطلب المتجاوَز، فلا سباق ولا نتيجة قديمة فوق جديدة.",
            en: "The key separates each text results and the signal cancels the superseded request, so no race and no old result over new.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حالات شاشة صادقة",
          en: "Exercise 2: honest screen states",
        },
        prompt: {
          ar: "اكتب مكوّن عرض يميز التحميل الأول والبيانات مع تحديث والخطأ بلا بيانات والفراغ، من أعلام استعلام واحد.",
          en: "Write a display component distinguishing first load, data with refresh, error without data, and empty, from one query flags.",
        },
        requirements: {
          ar: [
            "البيانات الموجودة لا تختفي عند تحديث خلفي أو خطئه.",
            "الخطأ بلا بيانات يعرض رسالة وزر إعادة محاولة.",
            "الفراغ حالة مصممة لا قائمة بيضاء.",
          ],
          en: [
            "Existing data never disappears on background refresh or its failure.",
            "Error without data shows a message and retry button.",
            "Empty is a designed state, not a white list.",
          ],
        },
        hint: {
          ar: "رتّب الفحوص بالأولوية: بيانات أولًا، ثم تحميل أول، ثم خطأ، ثم فراغ.",
          en: "Order checks by priority: data first, then first load, then error, then empty.",
        },
        solution: {
          language: "tsx",
          code: `import { ActivityIndicator, Button, Text, View } from "react-native";

type Props = {
  data?: string[];
  isPending: boolean;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
};

export function LessonListState(p: Props) {
  if (p.data && p.data.length > 0) {
    return (
      <View>
        {p.isFetching ? <Text>Refreshing...</Text> : null}
        {p.data.map((t) => <Text key={t}>{t}</Text>)}
      </View>
    );
  }
  if (p.isPending) return <ActivityIndicator accessibilityLabel="Loading" />;
  if (p.isError) {
    return (
      <View>
        <Text>Could not load. Check your connection.</Text>
        <Button title="Retry" onPress={p.refetch} />
      </View>
    );
  }
  return <Text>No lessons yet. Check back soon.</Text>;
}`,
          explanation: {
            ar: "أولوية البيانات الموجودة تمنع الوميض والاختفاء، وكل حالة بلا بيانات لها عرض مصمم وفعل تالٍ واضح.",
            en: "Priority for existing data prevents flicker and disappearance, and every no-data state has a designed display and clear next action.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف الأخطاء: شبكة عابرة، و`HTTP` بحكم الخادم، وتحليل منكسر العقد؛ ولكلٍّ سلوك مختلف.",
      "مفتاح الاستعلام عقد هرمي يحمل كل متغير يغير النتيجة، ويتيح إبطالًا دقيقًا بعد التعديل.",
      "زمن القدم قرار منتج بحسب طبيعة البيانات، لا رقم افتراضي واحد لكل الموارد.",
      "أعد المحاولة للعابر فقط بتراجع أسي واهتزاز، وألغِ المتجاوَز بإشارة تصل إلى `fetch` فعلًا.",
      "اعرض أربع حالات صادقة: تحميل أول، وبيانات مع تحديث، وخطأ قابل لإعادة، وفراغ مصمم.",
    ],
    takeawaysEn: [
      "Classify errors: transient network, HTTP server verdict, broken-contract parse; each behaves differently.",
      "The query key is a hierarchical contract carrying every result-changing variable, enabling precise invalidation after mutation.",
      "Stale time is a product decision by data nature, not one default number for all resources.",
      "Retry transient only with exponential backoff and jitter; cancel superseded work with a signal actually reaching fetch.",
      "Show four honest states: first load, data with refresh, retryable error, designed empty.",
    ],
    glossary: [
      {
        term: "Stale Time",
        definition: {
          ar: "زمن القدم: مدة اعتبار البيانات حديثة قبل أن تستحق إعادة جلب عند الحاجة.",
          en: "Stale time: how long data counts as fresh before deserving a refetch when needed.",
        },
      },
      {
        term: "Query Key",
        definition: {
          ar: "مفتاح استعلام: هوية البيانات في الذاكرة المؤقتة، هرمي ويحمل كل متغير مؤثر.",
          en: "Query key: the data identity in cache, hierarchical and carrying every influential variable.",
        },
      },
      {
        term: "Exponential Backoff",
        definition: {
          ar: "تراجع أسي: تأخير إعادة المحاولة بمضاعفات متزايدة مع اهتزاز عشوائي لتخفيف الضغط.",
          en: "Exponential backoff: retry delay growing by multipliers with random jitter to ease pressure.",
        },
      },
      {
        term: "AbortSignal",
        definition: {
          ar: "إشارة إلغاء: آلية إيقاف طلب جارٍ عند تجاوزه أو مغادرة شاشته.",
          en: "AbortSignal: the mechanism stopping an in-flight request when superseded or its screen is left.",
        },
      },
      {
        term: "Cursor Pagination",
        definition: {
          ar: "ترقيم مؤشر: تثبيت موضع الصفحة بقيمة عنصر أخير فلا تتكرر العناصر مع الإدخالات.",
          en: "Cursor pagination: anchoring page position to a last-item value so insertions cause no duplicates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-async-networking-data-fetching-demo.js
// Plain JS simulation: query cache staleness + retry with backoff.

const cache = new Map();
let clock = 0; // seconds, simulated
let serverCalls = 0;

async function fakeFetch(key, failTimes) {
  serverCalls++;
  if (failTimes > 0) throw { kind: "network" };
  return { key, fetchedAt: clock, items: ["lesson-a", "lesson-b"] };
}

async function query(key, staleTime, failTimes = 0) {
  const hit = cache.get(key);
  if (hit && clock - hit.fetchedAt < staleTime) {
    console.log(\`t=\${clock}s cache HIT (fresh), no network\`);
    return hit.data;
  }
  let attempt = 0;
  while (true) {
    try {
      const data = await fakeFetch(key, failTimes - attempt);
      cache.set(key, { data, fetchedAt: clock });
      console.log(\`t=\${clock}s fetched from network, cached\`);
      return data;
    } catch (e) {
      attempt++;
      if (attempt > 3) throw e;
      const delay = Math.min(2 ** attempt, 8);
      console.log(\`t=\${clock}s transient failure, retry \${attempt} after \${delay}s backoff\`);
      clock += delay;
    }
  }
}

await query("lessons:rn", 300);
clock += 60;
await query("lessons:rn", 300);
clock += 400;
await query("lessons:rn", 300, 2);
console.log("total server calls:", serverCalls);
console.log("lesson: fresh cache skips network; stale refetches; transient errors back off.");`,
    quiz: [
      {
        questionAr:
          "بحث يعرض نتائج نص سابق عند الكتابة بسرعة، ومفتاح الاستعلام ثابت «search» لكل النصوص. ما السبب والإصلاح؟",
        questionEn:
          "Search shows a previous text results when typing fast, and the query key is a constant 'search' for all texts. Cause and fix?",
        optionsAr: [
          "الخادم بطيء؛ أضف مؤقت انتظار أطول",
          "المفتاح لا يحمل نص البحث فتتشارك النصوص ذاكرة واحدة؛ ضع النص في المفتاح ومرّر إشارة الإلغاء",
          "الذاكرة المؤقتة يجب حذفها كليًا من التطبيق",
          "أعد المحاولة أكثر حتى تستقر النتيجة",
        ],
        optionsEn: [
          "Server is slow; add a longer wait timer",
          "The key omits the search text so texts share one cache; put text in the key and forward the cancellation signal",
          "Cache must be removed from the app entirely",
          "Retry more until the result stabilizes",
        ],
        answer: 1,
        explanationAr:
          "مفتاح بلا متغير مؤثر يعني هوية واحدة لبيانات مختلفة. النص في المفتاح يفصل النتائج، والإلغاء يوقف الطلب المتجاوَز.",
        explanationEn:
          "A key without the influential variable means one identity for different data. Text in the key separates results; cancellation stops the superseded request.",
      },
      {
        questionAr:
          "طلب إنشاء يرد `422` لمدخلات مرفوضة، والتطبيق يعيده ثلاث مرات قبل عرض الخطأ بعد ثوانٍ. ما التقييم؟",
        questionEn:
          "A create request returns 422 for rejected input, and the app retries it three times before showing the error seconds later. Assessment?",
        optionsAr: [
          "صحيح؛ الإعادة قد تنجح مع الوقت",
          "زد المحاولات إلى خمس لضمان النجاح",
          "أخطاء العميل `4xx` لا تُعاد؛ اعرض رسالة المدخلات فورًا وأعد العابر فقط",
          "المشكلة في زمن القدم لا المحاولة",
        ],
        optionsEn: [
          "Correct; retrying may succeed over time",
          "Raise retries to five to guarantee success",
          "Client 4xx errors are not retried; show the input message immediately and retry transient only",
          "The problem is stale time, not retries",
        ],
        answer: 2,
        explanationAr:
          "طلب مرفوض لمدخلاته سيُرفض ثانية؛ الإعادة تؤخر الرسالة وتهدر بطارية. إعادة المحاولة للشبكة و`5xx` و`429` فقط.",
        explanationEn:
          "A request rejected for its input will be rejected again; retrying delays the message and wastes battery. Retries are for network, 5xx and 429 only.",
      },
      {
        questionAr:
          "قائمة لانهائية بترقيم إزاحة تكرر عناصر كلما أُدخل عنصر جديد في الأعلى أثناء التصفح. ما الإصلاح الجذري؟",
        questionEn:
          "An offset-paginated infinite list duplicates items whenever a new item is inserted at the top while browsing. Root fix?",
        optionsAr: [
          "إخفاء التكرار في الواجهة بتصفية المعرفات فقط والاكتفاء",
          "تحميل القائمة كلها مرة واحدة دائمًا",
          "منع الإدخال أثناء تصفح أي مستخدم",
          "ترقيم مؤشر يثبّت الموضع بقيمة عنصر أخير فلا تنزلق الصفحات مع الإدخالات",
        ],
        optionsEn: [
          "Hide duplicates in UI by filtering ids only and stop there",
          "Always load the whole list at once",
          "Block insertions while any user browses",
          "Cursor pagination anchoring position to a last-item value so pages do not slide with insertions",
        ],
        answer: 3,
        explanationAr:
          "الإزاحة موضع عددي ينزلق مع الإدخال؛ المؤشر قيمة ثابتة. تصفية المعرفات تخفي العرض ولا تصلح فقدان عناصر أخرى.",
        explanationEn:
          "Offset is a numeric position sliding with insertions; a cursor is a stable value. Id filtering hides the symptom and does not fix lost items.",
      },
      {
        questionAr:
          "شاشة تعرض دوّارة تحميل عند كل عودة إليها رغم جلب بياناتها قبل دقيقة، وتومض عند كل تحديث خلفي. ما التصميم الأصح؟",
        questionEn:
          "A screen shows a loading spinner on every return despite fetching its data a minute ago, and flickers on every background refresh. Soundest design?",
        optionsAr: [
          "اعرض البيانات المخزنة فورًا مع مؤشر تحديث خفيف، واضبط قدمًا يناسب طبيعة البيانات، ولا دوّارة إلا للتحميل الأول",
          "احذف الذاكرة المؤقتة حتى تكون البيانات حديثة دائمًا",
          "زد زمن القدم إلى يوم كامل لكل الموارد",
          "أخفِ الشاشة أثناء أي جلب",
        ],
        optionsEn: [
          "Show cached data instantly with a light refresh indicator, tune staleness to data nature, spinner only for first load",
          "Delete the cache so data is always fresh",
          "Raise stale time to a full day for all resources",
          "Hide the screen during any fetch",
        ],
        answer: 0,
        explanationAr:
          "الذاكرة المؤقتة وُجدت لهذا: عرض فوري وتحديث خلفي هادئ. الدوّارة للتحميل الأول بلا بيانات فقط.",
        explanationEn:
          "The cache exists for this: instant display and quiet background refresh. Spinner only for first load with no data.",
      },
    ],
  },
  {
    slug: "react-native-storage-mmkv-sqlite",
    titleAr:
      "التخزين المحلي في `React Native`: القرار بين `AsyncStorage` و`MMKV` و`SQLite` والمخططات والترحيلات وما لا يُحفظ مكشوفًا",
    titleEn:
      "Local storage in React Native: choosing AsyncStorage, MMKV and SQLite, schemas, migrations, and what never sits unencrypted",
    summaryAr:
      "اختيار التخزين المحلي قرار معماري يظهر ثمنه متأخرًا: تفضيلات بسيطة في قاعدة بيانات علائقية مبالغة، وآلاف السجلات القابلة للبحث في مخزن مفاتيح وقيم كارثة أداء واستعلام. يقارن هذا الدرس بصدق بين `AsyncStorage` البسيط غير المتزامن، و`MMKV` السريع المتزامن المناسب للتفضيلات والحالة الصغيرة، و`SQLite` عبر `expo-sqlite` للبيانات العلائقية والاستعلامات والفهارس والمعاملات. نبني مخططًا (`Schema`) بإصدارات وترحيلات (`Migrations`) آمنة لا تفقد بيانات مستخدم عند تحديث التطبيق، ونضبط الفهارس والمعاملات الذرية، ونرسم خطًا أحمر واضحًا لما لا يُحفظ مكشوفًا أبدًا: الرموز وكلمات المرور وبيانات الدفع والبيانات الصحية، ومكانها التخزين الآمن أو عدم الحفظ أصلًا. ونعالج حدود الحجم والنسخ الاحتياطي وسلوك مسح البيانات، حتى تختار أبسط أداة تكفي اليوم دون أن تحبس نفسك غدًا. وكل اختيار فيها مربوط بسلوك حقيقي على جهاز مستخدم وبياناته عبر تحديثات متتالية لا بذوق شخصي أو موضة عابرة.",
    summaryEn:
      "Local storage choice is an architectural decision whose price appears late: simple preferences in a relational database are overkill, and thousands of searchable records in a key-value store are a performance and query disaster. This lesson honestly compares simple async AsyncStorage, fast synchronous MMKV suited to preferences and small state, and SQLite via expo-sqlite for relational data, queries, indexes and transactions. We build a versioned schema with safe migrations that never lose user data on app update, tune indexes and atomic transactions, and draw a clear red line for what never sits unencrypted: tokens, passwords, payment data and health data, whose place is secure storage or not being stored at all. We cover size limits, backups and data-clearing behavior, so you choose the simplest tool sufficient today without trapping yourself tomorrow.",
    duration: "120 دقيقة",
    source: "https://docs.expo.dev/versions/latest/sdk/sqlite/",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: الأنواع الصارمة والوعود أساس واجهات التخزين غير المتزامنة هنا.",
      "إتمام الوحدة الأولى ودرسَي الحالة والشبكة من هذه الوحدة: ما يُخزن محليًا يرتبط بتصنيف الحالة وذاكرة الاستعلامات.",
      "يُنصح بدرس `REST`/`OpenAPI` قبل دروس البيانات؛ هنا يكفي فهم أن الخادم مصدر حقيقة لبياناته وأن المحلي نسخة أو حالة عميل.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: strict types and promises underpin the async storage APIs here.",
      "Unit 1 plus the state and networking lessons of this unit completed: what stores locally ties to state classification and the query cache.",
      "The REST/OpenAPI lesson is recommended before data lessons; here it suffices that the server is source of truth for its data and local is a copy or client state.",
    ],
    objectivesAr: [
      "الاختيار المبرر بين `AsyncStorage` و`MMKV` و`SQLite` بحسب شكل البيانات وحجمها واستعلاماتها.",
      "كتابة مخطط `SQLite` بمفاتيح وفهارس وقيود، واستعلامات ممعلمة (`Parameterized`) آمنة من الحقن.",
      "تنفيذ ترحيلات إصدارية آمنة تحفظ بيانات المستخدم عبر تحديثات التطبيق وتُختبر قبل النشر.",
      "استخدام المعاملات (`Transactions`) لجعل العمليات متعددة الخطوات ذرية لا نصف منجزة.",
      "تصنيف ما لا يُحفظ مكشوفًا أبدًا وتوجيهه للتخزين الآمن أو عدم الحفظ، مع تعليل كل قرار.",
    ],
    objectivesEn: [
      "Choose justifiably between AsyncStorage, MMKV and SQLite by data shape, size and queries.",
      "Write a SQLite schema with keys, indexes and constraints, and injection-safe parameterized queries.",
      "Implement safe versioned migrations preserving user data across app updates, tested before release.",
      "Use transactions to make multi-step operations atomic, never half-done.",
      "Classify what never sits unencrypted and route it to secure storage or no storage, justifying each decision.",
    ],
    explanationAr: [
      "شكل البيانات يختار الأداة، لا شهرتها. **مفاتيح وقيم صغيرة** كالمظهر واللغة وآخر شاشة وعلَم إتمام التعريف: مخزن مفاتيح وقيم يكفي ويزيد. **سجلات كثيرة بعلاقات واستعلامات** كدروس محملة وملاحظات قابلة للبحث ورسائل محادثة وطلبات معلقة للمزامنة: قاعدة علائقية بفهارس ومعاملات. الخطأ في الاتجاهين مكلف: `SQLite` لتفضيلين يعني مخططًا وترحيلات بلا مقابل، و`AsyncStorage` لآلاف السجلات يعني تحميل سلسلة `JSON` عملاقة وتحليلها في الذاكرة عند كل قراءة وبحث خطي بطيء وكتابة الكل عند تعديل عنصر واحد. اسأل: كم سجلًا؟ هل أبحث وأرتب وأرشّح؟ هل توجد علاقات؟ هل يجب أن تنجح خطوات معًا أو تفشل معًا؟ إجاباتها ترسم الأداة بوضوح.",
      "‏`AsyncStorage` واجهة مفاتيح وقيم غير متزامنة بسيطة، قيمها نصوص، مناسبة لبداية سريعة وحجم صغير، لكنها بطيئة نسبيًا وغير متزامنة في كل قراءة، فلا تصلح لقيمة تحتاجها أول شاشة قبل أول تصيير. `MMKV` مخزن مفاتيح وقيم متزامن سريع جدًا مبني على ملفات ممثلة في الذاكرة (`Memory-Mapped`)، يقرأ التفضيلات فورًا عند الإقلاع، ويدعم أنواعًا أساسية وتشفيرًا اختياريًا بمفتاح تديره أنت، وهو اختيار شائع لحالة عميل صغيرة محفوظة. `SQLite` عبر `expo-sqlite` قاعدة علائقية كاملة: جداول وفهارس واستعلامات `SQL` ومعاملات وقيود سلامة، بثمن تصميم مخطط وترحيلات. لاحظ أن السرعة وحدها لا تحسم: أسرع مخزن مفاتيح لا يعطيك استعلام «ملاحظات هذا المقرر مرتبة بالتاريخ» إلا بتحميل الكل وفرزه يدويًا.",
      "المخطط عقد طويل العمر، والترحيلات (`Migrations`) هي كيفية تغييره دون فقدان بيانات مستخدمين حقيقيين. رقّم إصدار المخطط، واكتب ترحيلًا صريحًا لكل قفزة: إضافة عمود بقيمة افتراضية، وإنشاء جدول، وفهرس جديد. نفّذ الترحيلات داخل معاملة عند الإقلاع قبل أي قراءة، واختبرها على قاعدة بالإصدار القديم مملوءة بيانات واقعية، لا على قاعدة فارغة فقط؛ أغلب كوارث الترحيل تظهر مع بيانات قديمة لا مع الفراغ. وتجنب الترحيل المدمر (`DROP TABLE`) إلا بنسخ البيانات والتحقق من عدد الصفوف. وقاعدة ذهبية: **لا تحذف بيانات مستخدم لا تستطيع استرجاعها من الخادم**؛ إن كانت النسخة المحلية وحيدة، فالترحيل عملية جراحية تُختبر كذلك.",
      "خط الأمان الأحمر: التخزين العادي نص واضح على القرص، يقرأه من يملك الجهاز أو نسخته الاحتياطية. لا تحفظ مكشوفًا **رموز الوصول والتجديد**، ولا كلمات المرور أبدًا بأي شكل، ولا بيانات بطاقات الدفع، ولا بيانات صحية أو مالية حساسة، ولا مفاتيح تشفير بجانب البيانات المشفرة بها. الرموز مكانها `SecureStore` المدعوم بـ`Keychain` و`Keystore` كما في الدرس التالي، وكلمات المرور لا تغادر نموذج الدخول إلى القرص أصلًا، وبيانات الدفع عند مزود دفع معتمد. وحتى البيانات العادية قلّلها: احفظ ما تحتاجه الوظيفة، وامسح عند تسجيل الخروج ما يخص الحساب، وفكّر في النسخ الاحتياطي السحابي الذي قد ينقل قاعدتك لأجهزة أخرى. من جاء من `Flutter` يعرف الثالوث نفسه: `SharedPreferences` و`Hive` و`Drift`/`sqflite`؛ المنطق واحد والأسماء مختلفة.",
    ],
    explanationEn: [
      "Data shape chooses the tool, not fame. **Small key-values** like theme, language, last screen and onboarding-done flag: a key-value store suffices and more. **Many records with relations and queries** like downloaded lessons, searchable notes, chat messages and pending sync orders: a relational database with indexes and transactions. Error in both directions costs: SQLite for two preferences means schema and migrations with no return, and AsyncStorage for thousands of records means loading a giant JSON string, parsing it in memory per read, slow linear search, and rewriting everything to edit one item. Ask: how many records? Do I search, sort, filter? Are there relations? Must steps succeed or fail together? The answers draw the tool clearly.",
      "AsyncStorage is a simple async key-value API with string values, suited to a quick start and small size, but relatively slow and async on every read, so it does not suit a value the first screen needs before first render. MMKV is a very fast synchronous key-value store built on memory-mapped files, reading preferences instantly at startup, supporting basic types and optional encryption with a key you manage; a common choice for small persisted client state. SQLite via expo-sqlite is a full relational database: tables, indexes, SQL queries, transactions and integrity constraints, at the price of schema design and migrations. Note speed alone does not decide: the fastest key-value store cannot answer 'notes for this course ordered by date' except by loading all and sorting manually.",
      "The schema is a long-lived contract, and migrations are how you change it without losing real user data. Version the schema and write an explicit migration per step: add a column with a default, create a table, add an index. Run migrations inside a transaction at startup before any read, and test them on an old-version database filled with realistic data, not only an empty one; most migration disasters appear with old data, not emptiness. Avoid destructive migration (DROP TABLE) except by copying data and verifying row counts. A golden rule: **never delete user data you cannot restore from the server**; if the local copy is the only one, migration is surgery and is tested as such.",
      "The security red line: ordinary storage is plaintext on disk, readable by whoever owns the device or its backup. Never store unencrypted **access and refresh tokens**, never passwords in any form, no payment card data, no sensitive health or financial data, and no encryption keys beside the data they encrypt. Tokens belong in SecureStore backed by Keychain and Keystore as in the next lesson, passwords never leave the login form to disk at all, and payment data sits with a certified payment provider. Even ordinary data, minimize it: store what the feature needs, clear account data on logout, and consider cloud backup possibly moving your database to other devices. Those from Flutter know the same trio: SharedPreferences, Hive and Drift/sqflite; the logic is one, names differ.",
    ],
    sections: [
      {
        title: {
          ar: "`MMKV` للتفضيلات: قراءة متزامنة عند الإقلاع بلا وميض مظهر",
          en: "MMKV for preferences: synchronous read at startup with no theme flash",
        },
        paragraphs: {
          ar: [
            "قيمة تحتاجها أول شاشة، كالمظهر واللغة، يجب أن تكون جاهزة قبل أول تصيير وإلا ومض التطبيق بمظهر ثم قفز لآخر. القراءة غير المتزامنة تعني إما شاشة انتظار أو وميضًا، بينما قراءة `MMKV` المتزامنة تعطي القيمة فورًا في أول تصيير. لكن التزامن سلاح ذو حدين: عمليات كبيرة متزامنة تجمّد خيط الواجهة، فالمخزن المتزامن للقيم الصغيرة فقط، لا لسلاسل `JSON` عملاقة. وغلّف الوصول بدوال مكتوبة الأنواع بمفاتيح ثابتة معلنة في مكان واحد، فلا تتشتت سلاسل المفاتيح النصية في الشاشات وتتصادم أو تُكتب خطأ بصمت. وكل مفتاح له قيمة افتراضية معلنة عند غيابه، لأن أول تشغيل حالة طبيعية لا خطأ.",
            "حفظ حالة مخزن عالمي صغير في `MMKV` نمط شائع: تفضيلات وجلسة تعريفية بلا رموز. احفظ قائمة بيضاء صريحة لا المخزن كله، وبمفتاح إصدار يسمح بتجاهل شكل قديم عند تحديث التطبيق بدل انهيار التحليل. وانتبه أن تشفير `MMKV` الاختياري يحتاج مفتاحًا تديره؛ إن حفظت المفتاح بجانب البيانات في التطبيق نفسه فالتشفير زخرفة لا حماية، والمفتاح الجاد يأتي من تخزين آمن. للبيانات الحساسة فعلًا لا تخترع تشفيرك: `SecureStore` هو الأداة المصممة لذلك. المثال يريك غلاف تفضيلات مكتوب الأنواع بقراءة متزامنة.",
          ],
          en: [
            "A value the first screen needs, like theme and language, must be ready before first render or the app flashes one theme then jumps to another. Async reading means either a waiting screen or a flash, while synchronous MMKV reading gives the value instantly in first render. But synchrony is double-edged: large synchronous operations freeze the UI thread, so the synchronous store is for small values only, not giant JSON strings. Wrap access in typed functions with constant keys declared in one place, so key strings do not scatter across screens colliding or silently misspelling. Every key has a declared default when absent, because first run is a normal state, not an error.",
            "Persisting a small global store in MMKV is a common pattern: preferences and session identity without tokens. Persist an explicit allowlist, not the whole store, with a version key allowing ignoring an old shape on app update instead of a parse crash. Note optional MMKV encryption needs a key you manage; storing the key beside the data in the same app makes encryption decoration, not protection, and a serious key comes from secure storage. For genuinely sensitive data do not invent your encryption: SecureStore is the tool designed for it. The example shows a typed preferences wrapper with synchronous reads.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { MMKV } from "react-native-mmkv";

const storage = new MMKV({ id: "preferences" });

// Typed wrapper: keys declared once, defaults explicit.
export const preferences = {
  getTheme(): "light" | "dark" {
    return storage.getString("theme") === "dark" ? "dark" : "light";
  },
  setTheme(theme: "light" | "dark") {
    storage.set("theme", theme);
  },
  getLocale(): "ar" | "en" {
    return storage.getString("locale") === "en" ? "en" : "ar";
  },
  setLocale(locale: "ar" | "en") {
    storage.set("locale", locale);
  },
  clearAccountData() {
    storage.delete("lastCourseId"); // on logout: account-scoped keys go
  },
};

// Synchronous: first render already knows the theme, no flash.
const initialTheme = preferences.getTheme();`,
          explanation: {
            ar: "مفاتيح معلنة مرة واحدة وقيم افتراضية صريحة وقراءة متزامنة تمنع وميض المظهر، ومسح بيانات الحساب عند الخروج.",
            en: "Keys declared once, explicit defaults, synchronous read preventing theme flash, and account data cleared on logout.",
          },
          expectedOutput: `App starts directly in the saved theme and language, no flash, no waiting screen.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المتزامن للصغير فقط",
            en: "Tip: synchronous is for small values only",
          },
          body: {
            ar: "قراءة متزامنة لقيمة صغيرة نعمة عند الإقلاع، ولسلسلة عملاقة تجميد للواجهة. إن كبرت البيانات أو احتاجت بحثًا، فمكانها `SQLite` غير المتزامن بفهارس، لا مخزن مفاتيح أسرع.",
            en: "A synchronous read of a small value is a startup blessing; of a giant string, a UI freeze. If data grows or needs search, its place is async indexed SQLite, not a faster key-value store.",
          },
        },
      },
      {
        title: {
          ar: "`SQLite` للسجلات: مخطط وفهارس واستعلامات ممعلمة ومعاملات",
          en: "SQLite for records: schema, indexes, parameterized queries and transactions",
        },
        paragraphs: {
          ar: [
            "حين توجد سجلات وعلاقات واستعلامات، صمّم المخطط كعقد: جداول بمفاتيح أولية مستقرة، وأعمدة بأنواع وقيود (`NOT NULL` و`UNIQUE` ومفاتيح أجنبية)، وفهارس على أعمدة البحث والترتيب والربط. الفهرس يحوّل بحثًا خطيًا في آلاف الصفوف إلى قفزة مباشرة، بثمن مساحة وكتابة أبطأ قليلًا؛ ضعه حيث تستعلم فعلًا لا على كل عمود. والاستعلامات **ممعلمة** دائمًا (`?` مع قيم منفصلة) لا سلاسل مبنية بدمج مدخلات المستخدم، فالحقن (`SQL Injection`) ممكن محليًا أيضًا حين تأتي القيم من محتوى مزامَن أو روابط عميقة. وعرّف أنواع الصفوف في `TypeScript` وحوّل عند حدود القراءة مرة واحدة.",
            "المعاملات (`Transactions`) تجعل الخطوات المتعددة ذرية: إدخال طلب وعناصره وخصم مخزون ينجح كله أو يتراجع كله، فلا طلب بلا عناصر عند انقطاع بطارية منتصف العملية. وهي أيضًا أسرع بكثير لإدخالات جماعية من آلاف العمليات المنفصلة. وانتبه لحدود عملية: قاعدة محلية ليست خادمًا، فلا تزامن ولا نسخ احتياطي مضمون؛ بيانات لا يمكن استرجاعها من الخادم تحتاج خطة نسخ أو مزامنة صريحة. والجدول التالي يلخص قرار الأداة، والمثال بعده مخطط ملاحظات بفهرس واستعلام ممعلم ومعاملة.",
          ],
          en: [
            "When records, relations and queries exist, design the schema as a contract: tables with stable primary keys, typed constrained columns (NOT NULL, UNIQUE, foreign keys), and indexes on search, sort and join columns. An index turns linear search across thousands of rows into a direct jump, at the price of space and slightly slower writes; place it where you actually query, not on every column. Queries are always **parameterized** (? with separate values), never strings built by concatenating user input, since SQL injection is possible locally too when values come from synced content or deep links. Define row types in TypeScript and convert once at the read boundary.",
            "Transactions make multi-step work atomic: inserting an order, its items and a stock deduction succeeds wholly or rolls back wholly, so no order without items when battery dies mid-operation. They are also far faster for bulk inserts than thousands of separate operations. Mind practical limits: a local database is not a server, with no sync and no guaranteed backup; data unrestorable from the server needs an explicit backup or sync plan. The table summarizes the tool decision, and the following example is a notes schema with index, parameterized query and transaction.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("sanad.db");

export async function initNotes() {
  await db.execAsync(\`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY NOT NULL,
      course_id TEXT NOT NULL,
      body TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_notes_course
      ON notes (course_id, updated_at DESC);
  \`);
}

export async function notesForCourse(courseId: string) {
  // Parameterized: user input never becomes SQL text.
  return db.getAllAsync<{ id: string; body: string }>(
    "SELECT id, body FROM notes WHERE course_id = ? ORDER BY updated_at DESC",
    [courseId],
  );
}

export async function saveNote(id: string, courseId: string, body: string) {
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      "INSERT INTO notes (id, course_id, body, updated_at) VALUES (?, ?, ?, ?) " +
        "ON CONFLICT(id) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at",
      [id, courseId, body, Date.now()],
    );
  });
}`,
          explanation: {
            ar: "مخطط بقيود وفهرس مركب لاستعلام فعلي، واستعلام ممعلم ضد الحقن، وكتابة ذرية داخل معاملة.",
            en: "Constrained schema with a composite index for a real query, parameterized query against injection, atomic write in a transaction.",
          },
          expectedOutput: `Notes for a course return indexed and ordered; a failed write leaves no partial row.`,
        },
        table: {
          title: {
            ar: "جدول قرار: أي تخزين محلي لأي شكل بيانات؟",
            en: "Decision table: which local storage for which data shape?",
          },
          headers: {
            ar: ["شكل البيانات", "الأداة", "المكسب", "الثمن أو الحد"],
            en: ["Data shape", "Tool", "Gain", "Price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "تفضيلات صغيرة عند الإقلاع",
                "`MMKV`",
                "قراءة متزامنة فورية بلا وميض",
                "للقيم الصغيرة فقط، نص واضح افتراضيًا",
              ],
              cellsEn: [
                "Small preferences at startup",
                "MMKV",
                "Instant synchronous read, no flash",
                "Small values only, plaintext by default",
              ],
            },
            {
              cellsAr: [
                "قيم بسيطة غير عاجلة",
                "`AsyncStorage`",
                "بساطة وبلا تبعيات ثقيلة",
                "بطيء وغير متزامن، نصوص فقط",
              ],
              cellsEn: [
                "Simple non-urgent values",
                "AsyncStorage",
                "Simplicity, no heavy dependency",
                "Slow, async, strings only",
              ],
            },
            {
              cellsAr: [
                "سجلات وعلاقات وبحث وترتيب",
                "`SQLite` (`expo-sqlite`)",
                "فهارس ومعاملات واستعلامات قوية",
                "مخطط وترحيلات يجب صيانتها",
              ],
              cellsEn: [
                "Records, relations, search, sorting",
                "SQLite (expo-sqlite)",
                "Indexes, transactions, powerful queries",
                "Schema and migrations to maintain",
              ],
            },
            {
              cellsAr: [
                "رموز وأسرار",
                "`SecureStore`",
                "`Keychain`/`Keystore` بتصميم أمني",
                "حجم صغير، ليس قاعدة بيانات",
              ],
              cellsEn: [
                "Tokens and secrets",
                "SecureStore",
                "Keychain/Keystore by security design",
                "Small size, not a database",
              ],
            },
            {
              cellsAr: [
                "كلمات مرور وبطاقات دفع",
                "لا تُحفظ أصلًا",
                "لا سطح هجوم محلي",
                "عند مزود معتمد أو لا شيء",
              ],
              cellsEn: [
                "Passwords and payment cards",
                "Never stored",
                "No local attack surface",
                "With a certified provider or nothing",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الاستعلام الممعلم دائمًا",
            en: "Security: always parameterized queries",
          },
          body: {
            ar: "بناء `SQL` بدمج نصوص المستخدم يفتح حقنًا حتى محليًا، خاصة مع محتوى مزامَن أو روابط عميقة. مرّر القيم معاملات منفصلة `?` دائمًا، بلا استثناء «هذا النص آمن».",
            en: "Building SQL by concatenating user text opens injection even locally, especially with synced content or deep links. Always pass values as separate ? parameters, with no 'this text is safe' exception.",
          },
        },
      },
      {
        title: {
          ar: "الترحيلات الآمنة وخط ما لا يُحفظ مكشوفًا",
          en: "Safe migrations and the never-unencrypted line",
        },
        paragraphs: {
          ar: [
            "ترحيل آمن يبدأ برقم إصدار مخزّن، وخطوات صريحة مرقمة تنفذ بالترتيب داخل معاملة قبل أي قراءة تطبيق. إضافة عمود بقيمة افتراضية آمنة، وإعادة تسمية أو تغيير نوع يحتاج جدولًا جديدًا ونسخًا وتحقق عدد صفوف ثم تبديلًا. اختبر كل ترحيل على قاعدة قديمة مملوءة بيانات واقعية تشبه مستخدمًا حقيقيًا: صفوف كثيرة، وقيم فارغة، ونصوص عربية طويلة. وانشر الترحيل مع إصدار التطبيق الذي يحتاجه فقط، واحتفظ بقدرة قراءة الشكل القديم إن اضطررت للتراجع. أسوأ ترحيل هو الصامت الذي يمسح ويعيد الإنشاء «لأنه أبسط»؛ بساطته تظهر في التطوير وثمنه بيانات مستخدمين لا تعود.",
            "وخط الأمان يرافق كل قرار تخزين: اسأل عن كل قيمة «إن قُرئت من نسخة احتياطية، ما الضرر؟» الرموز وكلمات المرور وبيانات الدفع والصحية والمالية الحساسة لا مكان لها مكشوفة. وحتى البيانات العادية لها عمر: امسح بيانات الحساب عند تسجيل الخروج، ولا تحفظ محتوى خادم حساسًا بلا انتهاء، وقلّل ما تجمعه أصلًا فأأمن بيانات هي غير الموجودة. وفكّر في أذونات النسخ الاحتياطي: قاعدة تُنسخ سحابيًا قد تنقل بيانات حساب لجهاز آخر. المثال يريك ترحيلًا إصداريًا صريحًا داخل معاملة.",
          ],
          en: [
            "A safe migration starts with a stored version number and explicit numbered steps executed in order inside a transaction before any app read. Adding a column with a default is safe; renaming or changing a type needs a new table, copying, row-count verification, then swapping. Test every migration on an old database filled with realistic data resembling a real user: many rows, empty values, long Arabic text. Ship the migration only with the app version needing it, and keep ability to read the old shape if rollback is forced. The worst migration is the silent wipe-and-recreate 'because it is simpler'; its simplicity shows in development and its price is user data that never returns.",
            "The security line accompanies every storage decision: ask of each value 'if read from a backup, what is the harm?' Tokens, passwords, payment, health and sensitive financial data have no unencrypted place. Even ordinary data has a lifetime: clear account data on logout, do not store sensitive server content without expiry, and minimize collection in the first place—the safest data is nonexistent data. Consider backup permissions: a cloud-backed-up database may move account data to another device. The example shows an explicit versioned migration inside a transaction.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("sanad.db");
const CURRENT_VERSION = 3;

const migrations: Record<number, string> = {
  1: \`CREATE TABLE IF NOT EXISTS notes (
        id TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL);\`,
  2: \`ALTER TABLE notes ADD COLUMN course_id TEXT NOT NULL DEFAULT '';
      CREATE INDEX IF NOT EXISTS idx_notes_course ON notes (course_id);\`,
  3: \`ALTER TABLE notes ADD COLUMN updated_at INTEGER NOT NULL DEFAULT 0;\`,
};

export async function migrate() {
  const row = await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version");
  let version = row?.user_version ?? 0;
  await db.withTransactionAsync(async () => {
    while (version < CURRENT_VERSION) {
      version += 1;
      await db.execAsync(migrations[version]);
      await db.execAsync(\`PRAGMA user_version = \${version}\`);
    }
  });
}`,
          explanation: {
            ar: "إصدار مخزّن وخطوات مرقمة داخل معاملة واحدة؛ فشل أي خطوة يتراجع بالكل فلا قاعدة نصف مرحّلة.",
            en: "Stored version and numbered steps inside one transaction; any step failure rolls back all, so no half-migrated database.",
          },
          expectedOutput: `Old installs upgrade step by step with data intact; fresh installs run all steps once.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تمسح وتعيد الإنشاء",
            en: "Warning: never wipe and recreate",
          },
          body: {
            ar: "حذف الجداول عند تغير المخطط «للبساطة» يدمر بيانات مستخدمين حقيقيين صامتًا. اكتب ترحيلًا صريحًا واختبره على بيانات قديمة واقعية قبل أي نشر.",
            en: "Dropping tables on schema change 'for simplicity' silently destroys real user data. Write an explicit migration and test it on realistic old data before any release.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "آلاف السجلات في مخزن مفاتيح وقيم",
          en: "Thousands of records in a key-value store",
        },
        body: {
          ar: "سلسلة `JSON` عملاقة تُحلّل كل قراءة وتُكتب كلها عند تعديل عنصر، وبحث خطي بطيء. السجلات القابلة للبحث والترتيب مكانها `SQLite` بفهارس.",
          en: "A giant JSON string parsed per read and rewritten whole per edit, with slow linear search. Searchable, sortable records belong in indexed SQLite.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "رمز تجديد في `AsyncStorage` أو `MMKV` عادي",
          en: "Refresh token in plain AsyncStorage or MMKV",
        },
        body: {
          ar: "نص واضح على القرص يقرأ من نسخة احتياطية أو جهاز مخترق فيمنح جلسة كاملة. الرموز في `SecureStore` فقط، كما في درس المصادقة التالي.",
          en: "Plaintext on disk readable from a backup or compromised device grants a full session. Tokens live in SecureStore only, as in the next auth lesson.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ترحيل مختبر على قاعدة فارغة فقط",
          en: "Migration tested only on an empty database",
        },
        body: {
          ar: "الفراغ يخفي كوارث البيانات القديمة: قيم فارغة ونصوص طويلة وصفوف كثيرة. اختبر على قاعدة إصدار قديم مملوءة بيانات واقعية قبل النشر.",
          en: "Emptiness hides old-data disasters: nulls, long texts, many rows. Test on a filled old-version database with realistic data before release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختيار تخزين لميزات تطبيق تعليمي",
          en: "Exercise 1: storage choices for a learning app",
        },
        prompt: {
          ar: "عيّن أداة تخزين لكل من: مظهر، دروس محملة قابلة للبحث، رمز تجديد، آخر موضع في درس، كلمة مرور. علّل كل تعيين بسطر.",
          en: "Assign a storage tool to each: theme, searchable downloaded lessons, refresh token, last lesson position, password. Justify each in one line.",
        },
        requirements: {
          ar: [
            "المظهر قراءة متزامنة عند الإقلاع.",
            "الدروس سجلات بحث وترتيب بفهارس.",
            "الرمز وكلمة المرور لا يذهبان لتخزين عادي أبدًا.",
          ],
          en: [
            "Theme read synchronously at startup.",
            "Lessons are searchable, sortable indexed records.",
            "Token and password never go to ordinary storage.",
          ],
        },
        hint: {
          ar: "اسأل عن الشكل والحجم والاستعلام والسرية، بهذا الترتيب، لكل قيمة.",
          en: "Ask about shape, size, query and secrecy, in that order, for each value.",
        },
        solution: {
          language: "ts",
          code: `// theme -> MMKV (small, synchronous at startup, no flash)
// downloaded lessons -> SQLite (records, search, sort, indexes)
// refresh token -> SecureStore (Keychain/Keystore, never plaintext)
// last position -> MMKV or AsyncStorage (small client value)
// password -> never stored anywhere on device
import { MMKV } from "react-native-mmkv";
const prefs = new MMKV({ id: "preferences" });
export const savePosition = (lessonId: string, seconds: number) =>
  prefs.set(\`position:\${lessonId}\`, seconds);
export const loadPosition = (lessonId: string) =>
  prefs.getNumber(\`position:\${lessonId}\`) ?? 0;`,
          explanation: {
            ar: "كل أداة بحسب شكل بياناتها وسريتها، وكلمة المرور بلا مكان على الجهاز أصلًا وهو القرار الأأمن.",
            en: "Each tool by data shape and secrecy, and the password has no place on device at all—the safest decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ترحيل يضيف عمودًا دون فقدان",
          en: "Exercise 2: a migration adding a column without loss",
        },
        prompt: {
          ar: "جدول ملاحظات بإصدار 1 يحتاج عمود مفضلة. اكتب ترحيل إصدار 2 آمنًا واختبار تحقق بعدد الصفوف.",
          en: "A notes table at version 1 needs a favorite column. Write a safe version-2 migration and a row-count verification check.",
        },
        requirements: {
          ar: [
            "الترحيل داخل معاملة مع تحديث رقم الإصدار.",
            "قيمة افتراضية آمنة للصفوف القديمة.",
            "تحقق أن عدد الصفوف قبل وبعد متساوٍ.",
          ],
          en: [
            "Migration inside a transaction with version update.",
            "Safe default for old rows.",
            "Verify row count before and after are equal.",
          ],
        },
        hint: {
          ar: "إضافة عمود بقيمة افتراضية من أأمن الترحيلات؛ الخطر في الحذف وإعادة الإنشاء.",
          en: "Adding a column with a default is among the safest migrations; danger lives in drop-and-recreate.",
        },
        solution: {
          language: "ts",
          code: `import * as SQLite from "expo-sqlite";
const db = SQLite.openDatabaseSync("sanad.db");

export async function migrateToV2() {
  const before = await db.getFirstAsync<{ c: number }>(
    "SELECT COUNT(*) AS c FROM notes",
  );
  await db.withTransactionAsync(async () => {
    await db.execAsync(
      "ALTER TABLE notes ADD COLUMN favorite INTEGER NOT NULL DEFAULT 0",
    );
    await db.execAsync("PRAGMA user_version = 2");
  });
  const after = await db.getFirstAsync<{ c: number }>(
    "SELECT COUNT(*) AS c FROM notes",
  );
  if (before?.c !== after?.c) throw new Error("Row count changed in migration");
}`,
          explanation: {
            ar: "معاملة ذرية وقيمة افتراضية للقديم وتحقق عددي يجعل فقدان الصفوف مستحيلًا بصمت.",
            en: "Atomic transaction, default for old rows and numeric verification make silent row loss impossible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شكل البيانات يختار الأداة: مفاتيح صغيرة، أم سجلات بحث وعلاقات، أم أسرار.",
      "`MMKV` لقراءة تفضيلات متزامنة عند الإقلاع، و`SQLite` للسجلات بفهارس ومعاملات، و`AsyncStorage` للبسيط غير العاجل.",
      "المخطط عقد مرقّم، والترحيلات خطوات صريحة داخل معاملة مختبرة على بيانات قديمة واقعية.",
      "استعلامات ممعلمة دائمًا، ومعاملات لكل عملية متعددة الخطوات يجب أن تنجح أو تفشل معًا.",
      "الرموز في تخزين آمن، وكلمات المرور وبطاقات الدفع لا تُحفظ على الجهاز أصلًا.",
    ],
    takeawaysEn: [
      "Data shape chooses the tool: small keys, searchable related records, or secrets.",
      "MMKV for synchronous preference reads at startup, SQLite for indexed transactional records, AsyncStorage for simple non-urgent values.",
      "The schema is a versioned contract; migrations are explicit transactional steps tested on realistic old data.",
      "Parameterized queries always, and transactions for every multi-step operation that must succeed or fail together.",
      "Tokens in secure storage; passwords and payment cards never stored on device at all.",
    ],
    glossary: [
      {
        term: "Key-Value Store",
        definition: {
          ar: "مخزن مفاتيح وقيم: حفظ بسيط بمفتاح نصي وقيمة، بلا علاقات أو استعلامات غنية.",
          en: "Key-value store: simple storage by string key and value, without relations or rich queries.",
        },
      },
      {
        term: "Migration",
        definition: {
          ar: "ترحيل: خطوة صريحة مرقمة تغير المخطط مع الحفاظ على بيانات المستخدمين القائمة.",
          en: "Migration: an explicit numbered step changing the schema while preserving existing user data.",
        },
      },
      {
        term: "Index",
        definition: {
          ar: "فهرس: بنية تسرّع البحث والترتيب على أعمدة مختارة بثمن مساحة وكتابة.",
          en: "Index: a structure speeding search and sorting on chosen columns at space and write cost.",
        },
      },
      {
        term: "Transaction",
        definition: {
          ar: "معاملة: مجموعة عمليات تنجح كلها أو تتراجع كلها، فلا حالة نصف منجزة.",
          en: "Transaction: a set of operations succeeding wholly or rolling back wholly, never half-done.",
        },
      },
      {
        term: "Parameterized Query",
        definition: {
          ar: "استعلام ممعلم: قيم تمرر منفصلة عن نص `SQL` فتمنع الحقن.",
          en: "Parameterized query: values passed separately from SQL text, preventing injection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-storage-mmkv-sqlite-demo.js
// Plain JS simulation: key-value preferences + indexed record lookup + migration.

const prefs = new Map(); // MMKV-like: synchronous small values
prefs.set("theme", "dark");
console.log("startup theme (sync, no flash):", prefs.get("theme") ?? "light");

// SQLite-like: records with an index by courseId.
let notes = [
  { id: "n1", courseId: "rn", body: "selectors", updatedAt: 3 },
  { id: "n2", courseId: "flutter", body: "widgets", updatedAt: 2 },
  { id: "n3", courseId: "rn", body: "cursors", updatedAt: 5 },
];
const index = new Map();
for (const n of notes) {
  if (!index.has(n.courseId)) index.set(n.courseId, []);
  index.get(n.courseId).push(n);
}
const rnNotes = [...index.get("rn")].sort((a, b) => b.updatedAt - a.updatedAt);
console.log("indexed lookup rn:", rnNotes.map((n) => n.body).join(", "));

// Migration v1 -> v2: add favorite with default, verify row count.
const before = notes.length;
notes = notes.map((n) => ({ favorite: 0, ...n }));
console.log("migration rows before/after:", before, notes.length, "preserved:", before === notes.length);
console.log("secret check: refresh token -> SecureStore, never this plaintext store.");`,
    quiz: [
      {
        questionAr:
          "تطبيق يحفظ 8000 رسالة محادثة قابلة للبحث في `AsyncStorage` كسلسلة `JSON` واحدة، والبحث يتجمد. ما التشخيص والإصلاح؟",
        questionEn:
          "An app stores 8000 searchable chat messages in AsyncStorage as one JSON string, and search freezes. Diagnosis and fix?",
        optionsAr: [
          "السلسلة تحتاج ضغطًا فقط وتبقى كما هي",
          "المشكلة في حجم الشاشة لا التخزين",
          "سجلات بحث وترتيب في مخزن مفاتيح؛ انقلها إلى `SQLite` بفهارس واستعلامات ممعلمة",
          "احذف الرسائل القديمة تلقائيًا بلا إخبار",
        ],
        optionsEn: [
          "The string only needs compression, keep as is",
          "The problem is screen size, not storage",
          "Searchable sortable records in a key-value store; move to SQLite with indexes and parameterized queries",
          "Auto-delete old messages without telling",
        ],
        answer: 2,
        explanationAr:
          "تحليل سلسلة عملاقة وبحث خطي عند كل قراءة هو الثمن المتوقع. السجلات مكانها قاعدة علائقية مفهرسة.",
        explanationEn:
          "Parsing a giant string with linear search per read is the expected price. Records belong in an indexed relational database.",
      },
      {
        questionAr:
          "مظهر التطبيق يومض فاتحًا ثم يقفز داكنًا عند كل إقلاع لأن قراءته غير متزامنة. ما الحل الأنسب؟",
        questionEn:
          "App theme flashes light then jumps dark at every startup because its read is async. Most fitting solution?",
        optionsAr: [
          "إخفاء التطبيق ثانية عند الإقلاع دائمًا",
          "حفظ المظهر في قاعدة `SQLite` علائقية كاملة",
          "إلغاء المظهر الداكن من التطبيق",
          "قراءة متزامنة من `MMKV` قبل أول تصيير، فالمظهر قيمة صغيرة عند الإقلاع",
        ],
        optionsEn: [
          "Always hide the app for a second at startup",
          "Store theme in a full relational SQLite database",
          "Remove dark theme from the app",
          "Synchronous MMKV read before first render; theme is a small startup value",
        ],
        answer: 3,
        explanationAr:
          "قيمة صغيرة تحتاجها أول شاشة هي حالة `MMKV` النموذجية: قراءة فورية بلا وميض وبلا مبالغة علائقية.",
        explanationEn:
          "A small value the first screen needs is the textbook MMKV case: instant read, no flash, no relational overkill.",
      },
      {
        questionAr:
          "تحديث تطبيق غيّر المخطط بحذف الجداول وإعادة إنشائها، ففقد مستخدمون ملاحظاتهم المحلية الوحيدة. ما القاعدة المنتهكة؟",
        questionEn:
          "An app update changed the schema by dropping and recreating tables, so users lost their only-copy local notes. Which rule was violated?",
        optionsAr: [
          "الترحيلات خطوات صريحة مرقمة داخل معاملة مختبرة على بيانات قديمة، ولا حذف لبيانات لا تُسترجع من خادم",
          "المخطط لا يتغير أبدًا بعد أول نشر",
          "الملاحظات يجب أن تكون على الخادم فقط دائمًا",
          "الحذف مقبول إن كان التحديث كبيرًا",
        ],
        optionsEn: [
          "Migrations are explicit numbered transactional steps tested on old data; never delete data unrestorable from a server",
          "Schema never changes after first release",
          "Notes must always be server-only",
          "Deletion is acceptable if the update is large",
        ],
        answer: 0,
        explanationAr:
          "المخطط يتغير طبيعيًا، لكن بترحيل يحفظ البيانات ويُختبر على قديم واقعي. الحذف وإعادة الإنشاء بساطة تطوير بثمن بيانات مستخدمين.",
        explanationEn:
          "Schemas change naturally, but via data-preserving migration tested on realistic old data. Drop-and-recreate is development simplicity paid in user data.",
      },
      {
        questionAr:
          "مطور يحفظ رمز التجديد في `MMKV` عادي «لأنه سريع ومشفر اختياريًا» دون إدارة مفتاح. ما التقييم الأمني؟",
        questionEn:
          "A developer stores the refresh token in plain MMKV 'because it is fast and optionally encrypted' without key management. Security assessment?",
        optionsAr: [
          "مقبول؛ السرعة تعني الأمان",
          "الرمز نص واضح على القرص يمنح جلسة كاملة لمن يقرأه؛ مكانه `SecureStore` بـ`Keychain`/`Keystore`",
          "مقبول إن كان اسم المفتاح غامضًا",
          "المشكلة فقط في حجم الرمز",
        ],
        optionsEn: [
          "Acceptable; speed means security",
          "The token is plaintext on disk granting a full session to any reader; its place is SecureStore with Keychain/Keystore",
          "Acceptable if the key name is obscure",
          "The only problem is token size",
        ],
        answer: 1,
        explanationAr:
          "تشفير بلا مفتاح مدار من تخزين آمن زخرفة. الرموز أسرار مكانها أداة مصممة أمنيًا لا مخزن تفضيلات سريع.",
        explanationEn:
          "Encryption without a securely managed key is decoration. Tokens are secrets belonging in a security-designed tool, not a fast preferences store.",
      },
    ],
  },
  {
    slug: "react-native-auth-flows-secure-storage",
    titleAr:
      "تدفقات المصادقة في `React Native`: دورة حياة الرمز والتخزين الآمن وتدوير التجديد والبصمة والتنقل المحمي",
    titleEn:
      "Auth flows in React Native: token lifecycle, secure storage, refresh rotation, biometrics and protected navigation",
    summaryAr:
      "مصادقة الجوال ليست شاشة دخول، بل دورة حياة كاملة للرمز: إصدار قصير العمر، وحفظ في تخزين آمن مدعوم بـ`Keychain` و`Keystore`، وتجديد دوّار يكشف السرقة، وفتح بالبصمة يحرر مفتاحًا لا يخزن كلمة مرور، وتنقل محمي لا يعرض شاشات خاصة لحظة واحدة لغير المسجل، وخروج نظيف يمسح كل أثر للحساب. يبني هذا الدرس التدفق كاملًا في `React Native` مع `Expo`: عميل شبكة يجدد الرمز مرة واحدة عند موجة طلبات `401` متزامنة دون سباق، وتمييز صادق بين رمز الوصول ورمز التجديد ومدد صلاحيتهما، وحدود `expo-secure-store` وحجمها وسلوكها عند إعادة التثبيت، وفتح بيومتري بـ`expo-local-authentication` بوصفه راحة لا بديل مصادقة خادم، وحارس تنقل بحالات جلسة صريحة. الهدف جلسة آمنة لا تزعج المستخدم الشرعي ولا تمنح سارق جهاز أو نسخة احتياطية مفاتيح الحساب. وكل خطوة فيها مختبرة على جهاز حقيقي وسلوك منصة فعلي عند الحذف وإعادة التثبيت لا على افتراضات محاكي مثالية.",
    summaryEn:
      "Mobile auth is not a login screen but a complete token lifecycle: short-lived issuance, storage in secure storage backed by Keychain and Keystore, rotating refresh that detects theft, biometric unlock releasing a key rather than storing a password, protected navigation never showing private screens for one moment to a signed-out user, and clean logout erasing every account trace. This lesson builds the full flow in React Native with Expo: a network client refreshing the token once under a wave of concurrent 401s without a race, an honest distinction between access and refresh tokens and their lifetimes, expo-secure-store limits, size and reinstall behavior, biometric unlock via expo-local-authentication as convenience not a server-auth substitute, and a navigation guard with explicit session states. The goal is a secure session that neither annoys the legitimate user nor hands a device or backup thief the account keys.",
    duration: "120 دقيقة",
    source: "https://docs.expo.dev/versions/latest/sdk/securestore/",
    prerequisitesAr: [
      "إتمام `React` و`TypeScript` أولًا: الخطافات والوعود والأنواع الصارمة أساس تدفقات الجلسة هنا.",
      "إتمام الوحدة الأولى ودروس الحالة والشبكة والتخزين من هذه الوحدة: الرموز أسرار لا تدخل مخزنًا عاديًا أبدًا.",
      "يُنصح بدرس `REST`/`OpenAPI` قبل هذا الدرس: حالات `401` وعقود التجديد تُستخدم هنا بلا إعادة شرح.",
    ],
    prerequisitesEn: [
      "React and TypeScript completed first: hooks, promises and strict types underpin session flows here.",
      "Unit 1 plus state, networking and storage lessons of this unit completed: tokens are secrets never entering an ordinary store.",
      "The REST/OpenAPI lesson is recommended before this one: 401 statuses and refresh contracts are used without re-explanation.",
    ],
    objectivesAr: [
      "التمييز بين رمز الوصول قصير العمر ورمز التجديد الدوّار ومدد صلاحيتهما ومخاطر سرقة كلٍّ منهما.",
      "حفظ الرموز في `expo-secure-store` بوعي بحدوده، لا في مخزن عادي أو حالة عالمية محفوظة.",
      "تنفيذ تجديد وحيد عند موجة `401` متزامنة يمنع سباق التجديد وإبطال الرموز المتبادل.",
      "بناء فتح بيومتري يحرر جلسة محفوظة بأمان دون تخزين كلمة مرور أو ادعاء مصادقة خادم.",
      "حماية التنقل بحالات جلسة صريحة وتنفيذ خروج نظيف يمسح الرموز وذاكرة الاستعلامات وبيانات الحساب.",
    ],
    objectivesEn: [
      "Distinguish short-lived access tokens from rotating refresh tokens, their lifetimes and theft risks.",
      "Store tokens in expo-secure-store aware of its limits, not in an ordinary store or persisted global state.",
      "Implement single-flight refresh under a concurrent 401 wave preventing refresh races and mutual invalidation.",
      "Build biometric unlock releasing a securely stored session without storing a password or claiming server authentication.",
      "Protect navigation with explicit session states and perform clean logout clearing tokens, query cache and account data.",
    ],
    explanationAr: [
      "رمزان لا رمز واحد هو قلب مصادقة الجوال الحديثة. **رمز الوصول** (`Access Token`) قصير العمر بدقائق، يرافق كل طلب، وسرقته ضرر محدود بزمنه القصير. **رمز التجديد** (`Refresh Token`) طويل العمر بأيام أو أسابيع، لا يرسل إلا لنقطة تجديد واحدة، وسرقته جلسة كاملة، لذا مكانه التخزين الآمن وحده ومعاملته ككلمة مرور. **تدوير التجديد** (`Refresh Rotation`) يجعل كل تجديد يصدر رمز تجديد جديدًا ويبطل القديم؛ فإن ظهر القديم ثانية فذلك دليل سرقة أو نسخ، فيبطل الخادم عائلة الرموز كلها ويجبر دخولًا جديدًا. مدد الصلاحية موازنة أمن وراحة: وصول بدقائق وتجديد بأسابيع مع تدوير نمط شائع، وتطبيقات مالية تقصّر كليهما وتطلب إعادة مصادقة قبل عمليات حساسة.",
      "التخزين الآمن في `Expo` هو `expo-secure-store` المدعوم بـ`Keychain` على `iOS` و`Keystore` على `Android`: قيم صغيرة مشفرة بمفاتيح نظام لا يقرأها تطبيق آخر ولا نسخة احتياطية عادية. حدوده جزء من التصميم: حجم قيمة صغير (نحو كيلوبايتين تاريخيًا على بعض المنصات) فهو للرموز لا للبيانات، وسلوك إعادة التثبيت يختلف بين المنصتين فقد تبقى قيم `Keychain` بعد حذف التطبيق على `iOS`، فيجب التحقق من صلاحية الجلسة عند الإقلاع لا افتراضها. ولا تحفظ كلمة المرور أبدًا بأي تشفير من اختراعك؛ بعد الدخول الأول الرمز وحده يكفي. ولا تسجّل الرموز في سجلات أو تقارير أخطاء، فالسجل المسرب جلسة مسربة.",
      "أخطر لحظة تقنية هي موجة `401` المتزامنة: تنتهي صلاحية رمز الوصول فتفشل خمسة طلبات معًا، وإن جدّد كلٌّ منها مستقلًا أبطل التدوير رموز بعضها وخرج المستخدم قسرًا. الحل **تجديد وحيد** (`Single-Flight Refresh`): أول فشل يبدأ وعد تجديد واحدًا مشتركًا، وبقية الطلبات تنتظر الوعد نفسه ثم تعيد المحاولة مرة واحدة بالرمز الجديد. وإن فشل التجديد نفسه فالجلسة انتهت فعلًا: امسح الرموز وانتقل للدخول برسالة صادقة لا حلقة إعادة لا نهائية. وإعادة محاولة الطلب الأصلي مرة واحدة فقط، فطلب يرد `401` بعد تجديد ناجح مشكلة صلاحيات لا صلاحية رمز. هذا النمط يبنى في عميل الشبكة المركزي مرة واحدة لا في كل شاشة.",
      "الفتح البيومتري (`Biometric Unlock`) راحة محلية لا مصادقة خادم: بصمة أو وجه يحرر الوصول لرمز محفوظ في تخزين آمن مقيد بالبيومترية، فلا يكتب المستخدم كلمة مروره كل إقلاع. هو لا يثبت للخادم شيئًا، ولا يغني عن جلسة صالحة، ويحتاج بديلًا عند فشل البصمة أو تغيرها، وحذرًا عند إضافة بصمة جديدة للجهاز قد تعني يدًا أخرى. والتنقل المحمي حالات جلسة صريحة: جارٍ التحقق، ومسجل، وغير مسجل؛ أثناء التحقق شاشة انتظار محايدة لا وميض شاشة خاصة ثم قفز للدخول. والخروج النظيف عملية كاملة: إبطال عند الخادم إن أمكن، ومسح رموز آمنة، ومسح ذاكرة استعلامات الحساب، ومسح مفاتيح حساب محلية، وإعادة ضبط التنقل لجذر الدخول فلا عودة بزر الرجوع لشاشات خاصة.",
    ],
    explanationEn: [
      "Two tokens, not one, are the heart of modern mobile auth. The **access token** is short-lived in minutes, accompanies every request, and its theft is damage limited by its short life. The **refresh token** is long-lived in days or weeks, sent only to one refresh endpoint, and its theft is a full session, so its place is secure storage alone, treated like a password. **Refresh rotation** makes each refresh issue a new refresh token and invalidate the old; if the old appears again that signals theft or copying, so the server invalidates the whole token family and forces fresh login. Lifetimes balance security and comfort: minutes of access and weeks of rotating refresh is a common pattern, while finance apps shorten both and demand re-authentication before sensitive operations.",
      "Secure storage in Expo is expo-secure-store backed by Keychain on iOS and Keystore on Android: small values encrypted with system keys no other app or ordinary backup reads. Its limits are part of the design: small value size (around two kilobytes historically on some platforms) so it is for tokens not data, and reinstall behavior differs by platform—Keychain values may survive app deletion on iOS—so verify session validity at startup rather than assuming it. Never store the password under any home-invented encryption; after first login the token alone suffices. And never log tokens in logs or error reports; a leaked log is a leaked session.",
      "The most dangerous technical moment is the concurrent 401 wave: the access token expires and five requests fail together, and if each refreshes independently rotation invalidates their tokens mutually and the user is force-logged-out. The solution is **single-flight refresh**: the first failure starts one shared refresh promise, other requests await the same promise then retry once with the new token. If refresh itself fails the session truly ended: clear tokens and go to login with an honest message, not an infinite retry loop. Retry the original request once only; a request returning 401 after successful refresh is a permission problem, not token validity. This pattern is built once in the central network client, not per screen.",
      "Biometric unlock is local convenience, not server authentication: fingerprint or face releases access to a token held in biometrics-gated secure storage, so the user does not type a password each startup. It proves nothing to the server, does not replace a valid session, needs a fallback when biometrics fail or change, and caution when a new fingerprint is added to the device possibly meaning another hand. Protected navigation uses explicit session states: checking, signed in, signed out; during checking a neutral waiting screen, not a flash of a private screen then a jump to login. Clean logout is a complete operation: server revocation if possible, clearing secure tokens, clearing the account query cache, clearing local account keys, and resetting navigation to the login root so back-button cannot return to private screens.",
    ],
    sections: [
      {
        title: {
          ar: "حفظ الرموز آمنًا: `SecureStore` بحدوده المعلنة",
          en: "Storing tokens securely: SecureStore with its declared limits",
        },
        paragraphs: {
          ar: [
            "غلّف التخزين الآمن بدوال جلسة مكتوبة الأنواع: حفظ زوج رموز، وقراءته، ومسحه، بمفاتيح ثابتة في مكان واحد. لا تضع الرمز في حالة عالمية محفوظة على القرص، ولا في متغيرات تُسجّل، ولا في روابط أو معلمات تنقل تظهر في سجلات. رمز الوصول قد يعيش في ذاكرة التطبيق فقط ويُجدّد عند الإقلاع من رمز التجديد المحفوظ، فيقل سطح التعرض؛ وإن حفظته آمنًا فبعمره القصير أصلًا. وتحقق عند الإقلاع من صلاحية الجلسة بطلب خفيف أو فك انتهاء الرمز، لأن بقاء قيمة في `Keychain` بعد إعادة تثبيت لا يعني جلسة صالحة، وعرض شاشات خاصة برمز ميت ثم أخطاء متسلسلة تجربة سيئة وأمن مرتبك.",
            "حدود الحجم والسلوك تختلف بالمنصة والإصدار، فعامل التخزين الآمن كخزنة صغيرة: رموز ومعرف جلسة فقط، لا ملف مستخدم ولا بيانات تطبيق. واختبر على جهاز حقيقي سلوك الحذف وإعادة التثبيت وتغير البصمة، فالمحاكي لا يمثل `Keychain` و`Keystore` بأمانة كاملة. وإن فشلت قراءة آمنة لسبب نظامي، عاملها كغياب جلسة واذهب للدخول بهدوء لا انهيار. المثال يبني غلاف جلسة كاملًا بهذا الانضباط.",
          ],
          en: [
            "Wrap secure storage in typed session functions: save a token pair, read it, clear it, with constant keys in one place. Never put a token in persisted global state, logged variables, or links and navigation params appearing in logs. The access token may live only in app memory and refresh at startup from the stored refresh token, shrinking exposure; if you store it securely its life is short anyway. Verify session validity at startup with a light request or token expiry decode, because a value surviving in Keychain after reinstall does not mean a valid session, and showing private screens with a dead token then cascading errors is bad experience and confused security.",
            "Size limits and behavior vary by platform and version, so treat secure storage as a small vault: tokens and session id only, no user profile or app data. Test on a real device the behavior of deletion, reinstall and biometric change; simulators do not faithfully represent Keychain and Keystore. If a secure read fails for a system reason, treat it as no session and go quietly to login, not a crash. The example builds a complete session wrapper with this discipline.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import * as SecureStore from "expo-secure-store";

const REFRESH_KEY = "session.refreshToken";
const ACCESS_KEY = "session.accessToken";

export type TokenPair = { accessToken: string; refreshToken: string };

export async function saveTokens(pair: TokenPair) {
  await SecureStore.setItemAsync(ACCESS_KEY, pair.accessToken);
  await SecureStore.setItemAsync(REFRESH_KEY, pair.refreshToken);
}

export async function loadTokens(): Promise<TokenPair | null> {
  try {
    const [accessToken, refreshToken] = await Promise.all([
      SecureStore.getItemAsync(ACCESS_KEY),
      SecureStore.getItemAsync(REFRESH_KEY),
    ]);
    if (!accessToken || !refreshToken) return null;
    return { accessToken, refreshToken };
  } catch {
    return null; // system failure = no session, go to login quietly
  }
}

export async function clearTokens() {
  await SecureStore.deleteItemAsync(ACCESS_KEY);
  await SecureStore.deleteItemAsync(REFRESH_KEY);
}`,
          explanation: {
            ar: "خزنة صغيرة للرموز فقط بمفاتيح ثابتة، وفشل قراءة نظامي يعني غياب جلسة بهدوء لا انهيار تطبيق.",
            en: "A small vault for tokens only with constant keys; a system read failure means no session quietly, not an app crash.",
          },
          expectedOutput: `Tokens survive restart in Keychain/Keystore and never appear in ordinary storage or logs.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا كلمة مرور على القرص أبدًا",
            en: "Security: never a password on disk",
          },
          body: {
            ar: "لا تحفظ كلمة المرور بأي تشفير من اختراعك لتسجيل دخول تلقائي. بعد الدخول الأول يكفي رمز تجديد دوّار في تخزين آمن؛ كلمة المرور تغادر نموذج الدخول إلى الخادم فقط.",
            en: "Never store the password under home-invented encryption for auto-login. After first login a rotating refresh token in secure storage suffices; the password leaves the login form only to the server.",
          },
        },
      },
      {
        title: {
          ar: "تجديد وحيد عند موجة `401`: سباق واحد يُمنع مرة واحدة",
          en: "Single-flight refresh under a 401 wave: one race prevented once",
        },
        paragraphs: {
          ar: [
            "عميل الشبكة المركزي يملك منطق التجديد كله: يرفق رمز الوصول، وعند `401` يبدأ أو ينتظر وعد تجديد مشتركًا واحدًا، ثم يعيد الطلب الأصلي مرة واحدة بالرمز الجديد. التدوير يجعل هذا الانضباط إلزاميًا لا تحسينًا: تجديدان متوازيان برمز التجديد نفسه يعني أحدهما يستخدم رمزًا أبطله الآخر، فيفسر الخادم ذلك سرقة محتملة ويبطل العائلة كلها. وطلبات تصل أثناء التجديد تنتظر نتيجته بدل إرسالها برمز ميت معروف. وإن فشل التجديد، تُمسح الجلسة مرة واحدة وتُعلن حالة غير مسجل، فلا خمس رسائل خطأ ولا حلقات.",
            "تفاصيل تحسم الجودة: لا تجدّد لطلب الدخول نفسه إن رد `401` فذلك بيانات اعتماد خاطئة، ولا تعِد طلبًا غير آمن التكرار (`POST` إنشاء) تلقائيًا دون مفتاح عدم تكرار (`Idempotency Key`) فقد تنشئ طلبين. وسجّل أحداث التجديد تقنيًا بلا رموز: نجح، فشل، أُبطلت عائلة. واختبر الموجة صراحة: خمسة طلبات متوازية برمز منتهٍ يجب أن تنتج تجديدًا واحدًا وخمس إعادة ناجحة. الجدول يلخص دورة حياة الرمز، والمثال هيكل التجديد الوحيد.",
          ],
          en: [
            "The central network client owns all refresh logic: attaches the access token, on 401 starts or awaits one shared refresh promise, then retries the original request once with the new token. Rotation makes this discipline mandatory, not an optimization: two parallel refreshes with the same refresh token mean one uses a token the other invalidated, so the server reads possible theft and invalidates the whole family. Requests arriving during refresh await its result instead of sending with a known-dead token. If refresh fails, the session clears once and signed-out state is declared—no five error messages, no loops.",
            "Details decide quality: never refresh for the login request itself returning 401, that is wrong credentials; never auto-retry a non-idempotent request (create POST) without an idempotency key or you may create two orders. Log refresh events technically without tokens: succeeded, failed, family revoked. Test the wave explicitly: five parallel requests with an expired token must produce one refresh and five successful retries. The table summarizes the token lifecycle, and the example is the single-flight skeleton.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { loadTokens, saveTokens, clearTokens } from "./session";

let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const tokens = await loadTokens();
  if (!tokens) throw new Error("no-session");
  const res = await fetch("https://api.sanad.example/v1/auth/refresh", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: tokens.refreshToken }),
  });
  if (!res.ok) {
    await clearTokens(); // session truly ended
    throw new Error("session-expired");
  }
  const pair = (await res.json()) as { accessToken: string; refreshToken: string };
  await saveTokens(pair); // rotation: old refresh token is now invalid
  return pair.accessToken;
}

// Single-flight: concurrent 401s share ONE refresh promise.
export function refreshOnce(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}`,
          explanation: {
            ar: "وعد تجديد مشترك واحد يمنع سباق التدوير، وفشل التجديد يمسح الجلسة مرة واحدة بصدق.",
            en: "One shared refresh promise prevents the rotation race; refresh failure clears the session once, honestly.",
          },
          expectedOutput: `Five parallel 401s trigger exactly one refresh; all five retry with the new token.`,
        },
        table: {
          title: {
            ar: "جدول قرار: دورة حياة الرمز وأين يعيش",
            en: "Decision table: token lifecycle and where it lives",
          },
          headers: {
            ar: ["العنصر", "العمر", "المكان", "عند السرقة"],
            en: ["Element", "Lifetime", "Place", "If stolen"],
          },
          rows: [
            {
              cellsAr: [
                "رمز الوصول",
                "دقائق",
                "ذاكرة أو تخزين آمن",
                "ضرر محدود بانتهائه القريب",
              ],
              cellsEn: [
                "Access token",
                "Minutes",
                "Memory or secure storage",
                "Damage limited by near expiry",
              ],
            },
            {
              cellsAr: [
                "رمز التجديد الدوّار",
                "أيام–أسابيع",
                "`SecureStore` فقط",
                "إبطال العائلة عند ظهور قديم",
              ],
              cellsEn: [
                "Rotating refresh token",
                "Days-weeks",
                "SecureStore only",
                "Family revoked when old reappears",
              ],
            },
            {
              cellsAr: [
                "كلمة المرور",
                "لا تُحفظ",
                "نموذج الدخول فقط",
                "لا سطح محلي أصلًا",
              ],
              cellsEn: [
                "Password",
                "Never stored",
                "Login form only",
                "No local surface at all",
              ],
            },
            {
              cellsAr: [
                "فتح بيومتري",
                "محلي",
                "يحرر رمزًا محفوظًا",
                "لا يثبت شيئًا للخادم",
              ],
              cellsEn: [
                "Biometric unlock",
                "Local",
                "Releases a stored token",
                "Proves nothing to the server",
              ],
            },
            {
              cellsAr: [
                "بيانات الحساب المخزنة",
                "حتى الخروج",
                "ذاكرة استعلامات ومحلي",
                "تُمسح عند الخروج النظيف",
              ],
              cellsEn: [
                "Cached account data",
                "Until logout",
                "Query cache and local",
                "Cleared on clean logout",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجديدان متوازيان قد يبدوان سرقة",
            en: "Warning: two parallel refreshes can look like theft",
          },
          body: {
            ar: "مع تدوير التجديد، استخدام رمز أبطله تجديد موازٍ إشارة سرقة عند خادم مصمم جيدًا، فيبطل العائلة ويخرج المستخدم. التجديد الوحيد المشترك ليس تحسين أداء بل شرط صحة.",
            en: "With refresh rotation, using a token invalidated by a parallel refresh is a theft signal to a well-designed server, revoking the family and logging the user out. Shared single-flight refresh is a correctness condition, not a performance tweak.",
          },
        },
      },
      {
        title: {
          ar: "بصمة وتنقل محمي وخروج نظيف: تجربة آمنة بلا وميض ولا بقايا",
          en: "Biometrics, protected navigation and clean logout: secure experience without flash or residue",
        },
        paragraphs: {
          ar: [
            "الفتح البيومتري يبدأ بفحص توفر العتاد والتسجيل، ثم طلب تحقق محلي، وعند نجاحه قراءة جلسة محفوظة آمنًا. اعرضه خيارًا يفعّله المستخدم لا فرضًا، ووفر بديل كلمة مرور دائمًا، وعامل تغير بصمات الجهاز بحذر: أنظمة التشغيل قد تبطل مفاتيح مقيدة بالبيومترية عند إضافة بصمة، وهذا سلوك أمني صحيح يجب أن يستقبله التطبيق بدخول عادي لا انهيار. ولا تقدّم البصمة للمستخدم بوصفها «تسجيل دخول للخادم»؛ هي فتح قفل محلي لجلسة قائمة، وإن انتهت الجلسة عند الخادم فالبصمة لا تحييها.",
            "التنقل المحمي آلة حالات جلسة: تحقق أولي بشاشة انتظار محايدة، ثم جذر مسجل أو جذر دخول، ولا شاشات خاصة في شجرة غير المسجل أصلًا لا مخفية فقط. روابط عميقة لشاشة خاصة أثناء غياب جلسة تُحفظ وجهتها وتُستأنف بعد الدخول إن كانت آمنة. والخروج النظيف تسلسل كامل: إبطال خادم إن أمكن دون تعليق الواجهة، ومسح رموز، ومسح ذاكرة استعلامات، ومسح مفاتيح حساب محلية، وإعادة ضبط تنقل. اختبر الخروج ثم زر الرجوع، والخروج ثم حساب آخر على الجهاز نفسه: لا بيانات حساب سابق تظهر للحالي أبدًا.",
          ],
          en: [
            "Biometric unlock starts by checking hardware availability and enrollment, then a local verification prompt, and on success reading the securely stored session. Offer it as a user-enabled option, not a mandate, always provide a password fallback, and treat device biometric changes cautiously: operating systems may invalidate biometrics-gated keys when a fingerprint is added, correct security behavior the app must receive with ordinary login, not a crash. Never present biometrics to the user as 'logging in to the server'; it is local unlocking of an existing session, and if the session ended server-side biometrics cannot revive it.",
            "Protected navigation is a session state machine: initial checking with a neutral waiting screen, then a signed-in root or login root, with private screens absent from the signed-out tree entirely, not merely hidden. Deep links to a private screen without a session save their destination and resume after login if safe. Clean logout is a full sequence: server revocation if possible without hanging the UI, token clearing, query cache clearing, local account key clearing, and navigation reset. Test logout then back button, and logout then a different account on the same device: previous account data must never appear to the current one.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import * as LocalAuthentication from "expo-local-authentication";

export async function unlockWithBiometrics(): Promise<boolean> {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  const enrolled = await LocalAuthentication.isEnrolledAsync();
  if (!hasHardware || !enrolled) return false; // fall back to password login
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Unlock Sanad Academy",
    fallbackLabel: "Use password",
    cancelLabel: "Cancel",
  });
  return result.success; // local unlock only; server session must still be valid
}

// Session states drive navigation roots, never hidden private screens:
// "checking" -> neutral splash, "signedIn" -> app root, "signedOut" -> login root.
// Logout: revoke -> clearTokens -> queryClient.clear() -> clear account keys -> reset nav.`,
          explanation: {
            ar: "فحص عتاد وتسجيل قبل الطلب، وبديل كلمة مرور دائم، وحالات جلسة تقود جذور التنقل لا إخفاء شاشات.",
            en: "Hardware and enrollment checked before prompting, password fallback always, session states driving navigation roots rather than hiding screens.",
          },
          expectedOutput: `Biometric success opens the existing session; failure or change falls back to password login.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البصمة قفل محلي لا مصادقة خادم",
            en: "Note: biometrics are a local lock, not server auth",
          },
          body: {
            ar: "البصمة تثبت حضور صاحب الجهاز محليًا وتحرر جلسة محفوظة؛ الخادم لا يراها ولا يثق بها. جلسة منتهية عند الخادم تحتاج دخولًا حقيقيًا مهما نجحت البصمة.",
            en: "Biometrics prove device-owner presence locally and release a stored session; the server never sees or trusts them. A server-expired session needs real login however well biometrics succeed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "رمز تجديد في مخزن عادي أو سجلات",
          en: "Refresh token in ordinary storage or logs",
        },
        body: {
          ar: "نص واضح أو سجل مسرب يعني جلسة كاملة طويلة العمر. الرموز في `SecureStore` فقط، ولا تظهر في سجلات أو تقارير أخطاء أو روابط.",
          en: "Plaintext or a leaked log means a full long-lived session. Tokens in SecureStore only, never in logs, error reports or links.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجديد مستقل لكل طلب `401`",
          en: "Independent refresh per 401 request",
        },
        body: {
          ar: "موجة طلبات منتهية تجدد متوازية فيبطل التدوير رموزها ويخرج المستخدم. تجديد وحيد مشترك، وإعادة أصلية مرة واحدة.",
          en: "A wave of expired requests refreshing in parallel lets rotation invalidate their tokens and log the user out. One shared refresh, one original retry.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خروج يترك ذاكرة حساب سابق",
          en: "Logout leaving previous account cache",
        },
        body: {
          ar: "مسح الرموز وحده يترك بيانات حساب في ذاكرة الاستعلامات تظهر للحساب التالي على الجهاز نفسه. خروج نظيف يمسح كل شيء ويعيد ضبط التنقل.",
          en: "Clearing tokens alone leaves account data in the query cache showing to the next account on the same device. Clean logout clears everything and resets navigation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: موجة `401` بتجديد واحد",
          en: "Exercise 1: a 401 wave with one refresh",
        },
        prompt: {
          ar: "اكتب عميل طلب يعيد المحاولة مرة بعد تجديد وحيد مشترك، ولا يجدّد لطلب الدخول نفسه.",
          en: "Write a request client retrying once after shared single-flight refresh, never refreshing for the login request itself.",
        },
        requirements: {
          ar: [
            "طلبات متزامنة تشارك وعد تجديد واحدًا.",
            "إعادة أصلية مرة واحدة فقط بعد نجاح التجديد.",
            "فشل التجديد يمسح الجلسة ويعلن انتهاءها.",
          ],
          en: [
            "Concurrent requests share one refresh promise.",
            "Original retry once only after successful refresh.",
            "Refresh failure clears the session and declares it ended.",
          ],
        },
        hint: {
          ar: "متغير وعد واحد على مستوى الوحدة، يُصفّر عند انتهائه بنجاح أو فشل.",
          en: "One module-level promise variable, reset when it settles in success or failure.",
        },
        solution: {
          language: "ts",
          code: `import { refreshOnce } from "./refresh";

export async function authedFetch(path: string, init: RequestInit, accessToken: string) {
  const send = (token: string) =>
    fetch("https://api.sanad.example/v1" + path, {
      ...init,
      headers: { ...(init.headers ?? {}), Authorization: \`Bearer \${token}\` },
    });
  let res = await send(accessToken);
  if (res.status === 401 && !path.startsWith("/auth/login")) {
    const fresh = await refreshOnce(); // shared across concurrent 401s
    res = await send(fresh); // retry original exactly once
  }
  return res;
}`,
          explanation: {
            ar: "التجديد المشترك يمنع سباق التدوير، والإعادة الواحدة تمنع الحلقات، واستثناء الدخول يمنع تجديد بيانات اعتماد خاطئة.",
            en: "Shared refresh prevents the rotation race, single retry prevents loops, and the login exception prevents refreshing wrong credentials.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خروج نظيف كامل",
          en: "Exercise 2: complete clean logout",
        },
        prompt: {
          ar: "اكتب دالة خروج تمسح الرموز وذاكرة الاستعلامات ومفاتيح الحساب المحلية، وتعيد حالة الجلسة لغير مسجل.",
          en: "Write a logout function clearing tokens, query cache and local account keys, returning session state to signed out.",
        },
        requirements: {
          ar: [
            "إبطال خادم محاوَل دون تعليق الواجهة عند فشله.",
            "مسح رموز آمنة وذاكرة استعلامات ومفاتيح حساب.",
            "لا بيانات حساب سابق تبقى لحساب تالٍ.",
          ],
          en: [
            "Server revocation attempted without hanging UI on failure.",
            "Clear secure tokens, query cache and account keys.",
            "No previous account data remains for a next account.",
          ],
        },
        hint: {
          ar: "رتّب الخطوات بحيث ينجح المسح المحلي حتى لو فشلت الشبكة.",
          en: "Order steps so local clearing succeeds even if the network fails.",
        },
        solution: {
          language: "ts",
          code: `import { clearTokens, loadTokens } from "./session";

type Deps = {
  queryClient: { clear: () => void };
  clearAccountKeys: () => void;
  setSession: (s: "signedOut") => void;
};

export async function logout(deps: Deps) {
  try {
    const tokens = await loadTokens();
    if (tokens) {
      await fetch("https://api.sanad.example/v1/auth/logout", {
        method: "POST",
        headers: { Authorization: \`Bearer \${tokens.accessToken}\` },
      });
    }
  } catch {
    // Network failure must not block local cleanup.
  }
  await clearTokens();
  deps.queryClient.clear();
  deps.clearAccountKeys();
  deps.setSession("signedOut"); // navigation root resets to login
}`,
          explanation: {
            ar: "المسح المحلي مضمون رغم فشل الشبكة، وحالة الجلسة تعيد التنقل لجذر الدخول فلا عودة لشاشات خاصة.",
            en: "Local clearing is guaranteed despite network failure, and session state resets navigation to the login root with no return to private screens.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رمزان: وصول قصير العمر لكل طلب، وتجديد دوّار طويل في تخزين آمن فقط.",
      "تدوير التجديد يكشف السرقة بإبطال العائلة عند ظهور رمز قديم ثانية.",
      "موجة `401` تحتاج تجديدًا وحيدًا مشتركًا وإعادة أصلية مرة واحدة، لا سباق تجديدات.",
      "البصمة قفل محلي يحرر جلسة قائمة، لا مصادقة خادم ولا بديل جلسة صالحة.",
      "خروج نظيف يمسح رموزًا وذاكرة وبيانات حساب ويعيد ضبط التنقل، بلا بقايا لحساب تالٍ.",
    ],
    takeawaysEn: [
      "Two tokens: short-lived access per request, long rotating refresh in secure storage only.",
      "Refresh rotation detects theft by revoking the family when an old token reappears.",
      "A 401 wave needs one shared refresh and one original retry, not a refresh race.",
      "Biometrics are a local lock releasing an existing session, not server auth or a valid-session substitute.",
      "Clean logout clears tokens, cache and account data and resets navigation, with no residue for a next account.",
    ],
    glossary: [
      {
        term: "Access Token",
        definition: {
          ar: "رمز وصول: قصير العمر يرافق كل طلب، سرقته محدودة الضرر بانتهائه القريب.",
          en: "Access token: short-lived, accompanies every request; theft damage limited by near expiry.",
        },
      },
      {
        term: "Refresh Rotation",
        definition: {
          ar: "تدوير التجديد: كل تجديد يصدر رمز تجديد جديدًا ويبطل القديم، وظهور القديم إشارة سرقة.",
          en: "Refresh rotation: each refresh issues a new refresh token invalidating the old; old reappearing signals theft.",
        },
      },
      {
        term: "Single-Flight Refresh",
        definition: {
          ar: "تجديد وحيد: طلبات متزامنة تشارك وعد تجديد واحدًا فلا سباق ولا إبطال متبادل.",
          en: "Single-flight refresh: concurrent requests share one refresh promise, no race or mutual invalidation.",
        },
      },
      {
        term: "SecureStore",
        definition: {
          ar: "تخزين آمن: قيم صغيرة مشفرة بـ`Keychain`/`Keystore` للرموز والأسرار فقط.",
          en: "SecureStore: small values encrypted by Keychain/Keystore, for tokens and secrets only.",
        },
      },
      {
        term: "Biometric Unlock",
        definition: {
          ar: "فتح بيومتري: بصمة أو وجه يحرر جلسة محفوظة محليًا، لا يثبت شيئًا للخادم.",
          en: "Biometric unlock: fingerprint or face releasing a locally stored session, proving nothing to the server.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-auth-flows-secure-storage-demo.js
// Plain JS simulation: single-flight refresh under a 401 wave + rotation.

let refreshToken = "refresh-v1";
let accessToken = "access-expired";
let refreshCalls = 0;
let refreshPromise = null;

async function doRefresh(presented) {
  refreshCalls++;
  await new Promise((r) => setTimeout(r, 10));
  if (presented !== refreshToken) {
    console.log("ALERT: old refresh token reused -> family revoked");
    refreshToken = null;
    throw new Error("family-revoked");
  }
  refreshToken = "refresh-v2"; // rotation: v1 now invalid
  accessToken = "access-fresh";
  return accessToken;
}

function refreshOnce() {
  if (!refreshPromise) {
    const presented = refreshToken;
    refreshPromise = doRefresh(presented).finally(() => (refreshPromise = null));
  }
  return refreshPromise;
}

async function request(name) {
  if (accessToken === "access-expired") {
    console.log(name + ": 401, joining shared refresh");
    await refreshOnce();
  }
  console.log(name + ": retry ok with", accessToken);
}

await Promise.all([request("lessons"), request("profile"), request("orders"), request("notes"), request("feed")]);
console.log("refresh calls for 5 concurrent 401s:", refreshCalls);
try {
  await doRefresh("refresh-v1"); // stolen old token replayed
} catch (e) {
  console.log("replay result:", e.message);
}
console.log("lesson: one refresh, rotation invalidates old, replay revokes family.");`,
    quiz: [
      {
        questionAr:
          "خمسة طلبات متوازية ردت `401` فجدّد كلٌّ مستقلًا، وخرج المستخدم قسرًا رغم جلسة صالحة. ما السبب والإصلاح؟",
        questionEn:
          "Five parallel requests returned 401, each refreshed independently, and the user was force-logged-out despite a valid session. Cause and fix?",
        optionsAr: [
          "الخادم ضعيف؛ قلّل الطلبات المتوازية دائمًا",
          "رمز الوصول قصير؛ اجعله بلا انتهاء",
          "أعد تسجيل الدخول عند كل `401`",
          "تدوير التجديد أبطل رموز التجديدات المتوازية فبدت سرقة؛ تجديد وحيد مشترك وإعادة أصلية مرة واحدة",
        ],
        optionsEn: [
          "Server is weak; always reduce parallel requests",
          "Access token is short; make it never expire",
          "Re-login on every 401",
          "Rotation invalidated parallel refresh tokens so it looked like theft; one shared refresh and one original retry",
        ],
        answer: 3,
        explanationAr:
          "التجديدات المتوازية برمز واحد يبطل بعضها بعضًا مع التدوير. وعد تجديد مشترك واحد يحل الموجة كلها.",
        explanationEn:
          "Parallel refreshes with one token invalidate each other under rotation. One shared refresh promise resolves the whole wave.",
      },
      {
        questionAr:
          "أين يعيش رمز التجديد طويل العمر، ولماذا لا يكفي مخزن تفضيلات سريع؟",
        questionEn:
          "Where does the long-lived refresh token live, and why is a fast preferences store not enough?",
        optionsAr: [
          "في `SecureStore` بـ`Keychain`/`Keystore`؛ المخزن العادي نص واضح يمنح جلسة كاملة لمن يقرأه",
          "في حالة عالمية محفوظة لسرعة القراءة",
          "في رابط عميق يصل إليه التطبيق",
          "في سجلات التطبيق لسهولة التتبع",
        ],
        optionsEn: [
          "In SecureStore with Keychain/Keystore; ordinary storage is plaintext granting a full session to any reader",
          "In persisted global state for read speed",
          "In a deep link the app can reach",
          "In app logs for easy tracing",
        ],
        answer: 0,
        explanationAr:
          "رمز التجديد مفتاح جلسة طويل؛ مكانه خزنة نظام مشفرة، وسرعة القراءة لا تعوض كشفه نصًا واضحًا.",
        explanationEn:
          "The refresh token is a long session key; its place is the system encrypted vault, and read speed does not compensate plaintext exposure.",
      },
      {
        questionAr:
          "مستخدم فعّل البصمة ثم انتهت جلسته عند الخادم، ويتوقع أن تفتح البصمة حسابه. ما التوضيح الصحيح تصميميًا؟",
        questionEn:
          "A user enabled biometrics, then their server session expired, and they expect biometrics to open the account. Correct design clarification?",
        optionsAr: [
          "البصمة تسجل دخولًا للخادم دائمًا",
          "البصمة قفل محلي يحرر جلسة قائمة؛ جلسة منتهية تحتاج دخولًا حقيقيًا، والبصمة راحة لا مصادقة خادم",
          "احفظ كلمة المرور مشفرة باختراعك لتعمل البصمة دائمًا",
          "ألغِ البصمة من التطبيق كليًا",
        ],
        optionsEn: [
          "Biometrics always log in to the server",
          "Biometrics are a local lock releasing an existing session; an expired session needs real login, biometrics are convenience not server auth",
          "Store the password under home-invented encryption so biometrics always work",
          "Remove biometrics from the app entirely",
        ],
        answer: 1,
        explanationAr:
          "الخادم لا يرى البصمة ولا يثق بها؛ هي تفتح قفلًا محليًا فقط. انتهاء الجلسة يعني دخولًا حقيقيًا جديدًا.",
        explanationEn:
          "The server never sees or trusts biometrics; they open a local lock only. Session expiry means fresh real login.",
      },
      {
        questionAr:
          "بعد خروج مستخدم ودخول آخر على الجهاز نفسه ظهرت دروس الأول للحساب الثاني. ما النقص في الخروج؟",
        questionEn:
          "After one user logged out and another logged in on the same device, the first lessons appeared to the second account. What was missing in logout?",
        optionsAr: [
          "لم يُغلق التطبيق بالقوة",
          "الحساب الثاني يجب أن يشارك بيانات الأول",
          "مسح الرموز وحده لا يكفي؛ خروج نظيف يمسح ذاكرة الاستعلامات ومفاتيح الحساب ويعيد ضبط التنقل",
          "المشكلة في سرعة الشبكة",
        ],
        optionsEn: [
          "The app was not force-closed",
          "The second account should share the first data",
          "Clearing tokens alone is insufficient; clean logout clears query cache and account keys and resets navigation",
          "The problem is network speed",
        ],
        answer: 2,
        explanationAr:
          "بيانات الحساب تعيش في الذاكرة والتخزين المحلي لا في الرموز وحدها. الخروج عملية مسح كاملة وإعادة ضبط، وإلا تسربت بين الحسابات.",
        explanationEn:
          "Account data lives in cache and local storage beyond tokens. Logout is complete clearing plus reset, or it leaks between accounts.",
      },
    ],
  },
];
