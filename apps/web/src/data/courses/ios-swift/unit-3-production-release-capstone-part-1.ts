import type { CourseLesson } from "@/data/course-types";

export const iosUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "swiftui-animation-gestures-transitions",
    titleAr:
      "حركة SwiftUI وإيماءاتها وانتقالاتها (Animation, Gestures & Transitions): حياة بلا إزعاج",
    titleEn:
      "SwiftUI animation, gestures, and transitions: life without annoyance",
    summaryAr:
      "واجهة حية تشرح تغيرها: حركة ضمنية وصريحة withAnimation، وانتقالات دخول وخروج، وهوية متطابقة matchedGeometry بين شاشات، وإيماءات سحب وتكبير بأولوية مدروسة، واحترام تقليل حركة النظام، حتى تتحرك الواجهة لتفهم لا لتستعرض وتزعج.",
    summaryEn:
      "A living interface explaining its changes: implicit and explicit animation with withAnimation, entry and exit transitions, matched geometry identity between screens, drag and magnification gestures with considered priority, and respect for system Reduce Motion—so the interface moves to be understood, not to show off and annoy.",
    duration: "90 دقيقة",
    source: "https://developer.apple.com/documentation/swiftui/animation",
    prerequisitesAr: [
      "الدروس السابقة: حالة وقوائم وتنقل وإتاحة وتقليل حركة.",
      "معاينة حركة تحتاج تشغيل محاكي أو معاينة حية لا صورة ثابتة.",
    ],
    prerequisitesEn: [
      "Previous lessons: state, lists, navigation, accessibility, and Reduce Motion.",
      "Animation preview needs a running Simulator or live preview, not a still image.",
    ],
    objectivesAr: [
      "تحريك تغير حالة بحركة صريحة وضمنية بمنحنى مناسب.",
      "انتقال دخول وخروج عنصر مشروط بلا قفز تخطيط.",
      "هوية متطابقة تنقل عنصرًا بين موضعين بسلاسة.",
      "إيماءة سحب تحدث حالة وتعود بمرونة عند إفلات.",
      "احترام تقليل حركة واستبدال حركة كبيرة بتلاشٍ هادئ.",
    ],
    objectivesEn: [
      "Animate state change with explicit and implicit animation and a fitting curve.",
      "Transition a conditional element in and out without layout jumps.",
      "Matched geometry moving an element smoothly between positions.",
      "A drag gesture updating state and springing back on release.",
      "Respect Reduce Motion, replacing large movement with a calm fade.",
    ],
    explanationAr: [
      "الحركة في SwiftUI نتيجة تغير حالة: غيّر قيمة داخل withAnimation فيستنتج النظام إطارات بين قديم وجديد لخصائص قابلة للتحريك كموضع وحجم وشفافية ولون. حركة ضمنية بمعدِّل animation على قيمة تراقبها. منحنى نابض spring طبيعي لعناصر تفاعلية، وخطي أو سهل لتلاشٍ بسيط؛ مدة قصيرة تشرح ولا تؤخر مهمة.",
      "انتقال Transition يصف دخول عنصر مشروط وخروجه: انزلاق وتلاشٍ وتكبير مركبة. عنصر يظهر فجأة بلا انتقال يقفز بتخطيط جيرانه؛ انتقال مدروس يري من أين جاء وإلى أين ذهب. إزالة عنصر قائمة بحركة حذف تؤكد فعلًا قبل اختفاء نهائي.",
      "هوية متطابقة matchedGeometryEffect تربط عنصرين في موضعين أو شاشتين بمعرّف ومساحة أسماء، فيتحرك عنصر واحد بصريًا بينهما بدل اختفاء وظهور. صورة مصغرة تكبر لتفاصيل أشهر مثال. هوية مستقرة شرط، ومعرّفات متكررة تفسد حركة بغرابة.",
      "إيماءات Gesture سحب وتكبير وتدوير ونقر طويل تحدث حالة أثناءها وتنتهي بقرار عند إفلات: بطاقة تسحب ثم تعود نابضة أو تثبت بحسب مسافة. أولوية إيماءات متزامنة ومتسلسلة تحل تعارض سحب قائمة وسحب بطاقة. تقليل حركة نظام يستبدل انزلاقًا كبيرًا بتلاشٍ، فحركة تشرح لا تؤذي حساسية دهليزية.",
    ],
    explanationEn: [
      "Animation in SwiftUI results from state change: change a value inside withAnimation and the system interpolates frames between old and new for animatable properties like position, size, opacity, and color. Implicit animation via the animation modifier watches a value. A spring curve feels natural for interactive elements; linear or ease suits simple fades; short duration explains without delaying a task.",
      "A transition describes a conditional element's entry and exit: slide, fade, and scale composed. An element appearing suddenly without transition jumps its neighbors' layout; a considered transition shows where it came from and where it went. List-element removal animation confirms an action before final disappearance.",
      "Matched geometry effect links two elements in positions or screens by identifier and namespace, so one element visually moves between them instead of vanishing and appearing. A thumbnail growing into details is the famous example. Stable identity is required; duplicate identifiers corrupt animation strangely.",
      "Gestures—drag, magnification, rotation, long press—update state during them and end with a decision on release: a card drags then springs back or settles by distance. Simultaneous and sequenced gesture priority resolves list-scroll versus card-drag conflicts. System Reduce Motion replaces large sliding with fading, so movement explains without harming vestibular sensitivity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بطاقة تتكبر وتتلون بنقرة وحركة نابضة واحدة.",
            "شرح سطرًا سطرًا: (1) يعرف عرض بطاقة متحركة. (2) حالة توسع محلية تبدأ صغيرة. (3) body يصف البطاقة بحسب الحالة. (4) مستطيل مستدير الزوايا شكل البطاقة. (5) لون يشتق من حالة: أزرق موسع ورمادي صغير. (6) حجم يشتق من حالة: عرض أكبر عند توسع وارتفاع ثابت. (7) إيماءة نقر تستقبل لمس بطاقة. (8) withAnimation يعلن أن تغير حالة التالي متحرك بمنحنى نابض. (9) تبديل حالة توسع فيستنتج نظام إطارات حجم ولون بين حالتين. (10) يغلق كتلة حركة. (11) يغلق إيماءة نقر. (12) يغلق body. (13) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A card scaling and coloring on tap with one spring animation.",
            "Line by line: (1) Defines an animated-card view. (2) Local expanded state starting small. (3) body describes the card from state. (4) A rounded rectangle as the card shape. (5) Color derived from state: blue expanded, gray small. (6) Size derived from state: wider when expanded, fixed height. (7) A tap gesture receiving card touches. (8) withAnimation declares the next state change animated with a spring curve. (9) Toggling expansion, so the system interpolates size and color frames between states. (10) Closes the animation block. (11) Closes the tap gesture. (12) Closes body. (13) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "struct AnimatedCard: View {\n    @State private var expanded = false\n    var body: some View {\n        RoundedRectangle(cornerRadius: 16)\n            .fill(expanded ? .blue : .gray)\n            .frame(width: expanded ? 220 : 140, height: 100)\n            .onTapGesture {\n                withAnimation(.spring(duration: 0.4)) {\n                    expanded.toggle()\n                }\n            }\n    }\n}",
          explanation: {
            ar: "تغير حالة واحد داخل withAnimation يحرك حجمًا ولونًا معًا.",
            en: "One state change inside withAnimation animates size and color together.",
          },
          expectedOutput:
            "مستطيل رمادي صغير؛ نقره يكبره ويزرقه بحركة نابضة سلسة ونقره ثانية يعيده.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "انتقالات دخول وخروج (Entry and Exit Transitions)",
          en: "Entry and exit transitions",
        },
        paragraphs: {
          ar: [
            "رسالة نجاح مشروطة تدخل بانزلاق من أعلى وتلاشٍ وتخرج بتلاشٍ فقط بانتقال غير متماثل. موضعها في تخطيط يحجز أو يدفع جيرانًا بحركة مفهومة لا قفزة. حذف صف قائمة بحركة يؤكد عنصرًا محذوفًا قبل اختفاء وفرصة تراجع إن وجدت.",
            "انتقال بلا هوية مستقرة أو شرط متقلب بسرعة ينتج وميضًا. مدة انتقال قصيرة وهدف شرحي: من أين جاء عنصر وإلى أين ذهب. حركة كل عنصر في شاشة ضجيج بصري يخفي مهمًا.",
          ],
          en: [
            "A conditional success message enters sliding from top with fade and exits by fade alone via asymmetric transition. Its layout position reserves or pushes neighbors with understood movement, not a jump. List-row deletion animation confirms the deleted element before disappearance and an undo chance if present.",
            "A transition without stable identity or with rapidly flipping condition produces flicker. Short transition duration with an explanatory goal: where an element came from and where it went. Animating every element on a screen is visual noise hiding the important.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct SuccessBanner: View {\n    @State private var saved = false\n    var body: some View {\n        VStack {\n            if saved {\n                Label("تم الحفظ", systemImage: "checkmark.circle.fill")\n                    .transition(.move(edge: .top).combined(with: .opacity))\n            }\n            Button("حفظ") {\n                withAnimation { saved = true }\n            }\n        }\n    }\n}',
          explanation: {
            ar: "انتقال دخول يشرح مصدر رسالة بدل ظهور مفاجئ يقفز تخطيطًا.",
            en: "An entry transition explaining a message's source instead of sudden layout-jumping appearance.",
          },
          expectedOutput: "نقر حفظ ينزل رسالة نجاح من أعلى بتلاشٍ سلس فوق زر.",
        },
        table: {
          title: {
            ar: "قرار: أي حركة تناسب تغيرًا؟ (Choosing Animation)",
            en: "Decision: which animation fits a change?",
          },
          headers: {
            ar: ["التغير", "الحركة", "السبب"],
            en: ["Change", "Animation", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "حجم وموضع تفاعلي",
                "نابض قصير spring",
                "طبيعية فيزيائية لعنصر يلمس",
              ],
              cellsEn: [
                "Interactive size and position",
                "Short spring",
                "Physical naturalness for a touched element",
              ],
            },
            {
              cellsAr: [
                "ظهور رسالة",
                "انزلاق وتلاشٍ انتقال",
                "يشرح مصدر عنصر جديد",
              ],
              cellsEn: [
                "Message appearance",
                "Slide and fade transition",
                "Explains a new element's source",
              ],
            },
            {
              cellsAr: [
                "صورة لقائمة لتفاصيل",
                "هوية متطابقة matchedGeometry",
                "عنصر واحد يسافر بين شاشتين",
              ],
              cellsEn: [
                "List image to details",
                "Matched geometry",
                "One element traveling between screens",
              ],
            },
            {
              cellsAr: [
                "تقليل حركة مفعّل",
                "تلاشٍ هادئ بلا انزلاق كبير",
                "احترام حساسية دهليزية نظام",
              ],
              cellsEn: [
                "Reduce Motion on",
                "Calm fade without large sliding",
                "Respecting system vestibular sensitivity",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حركة بلا معنى ضجيج (Meaningless Motion Is Noise)",
            en: "Warning: meaningless motion is noise",
          },
          body: {
            ar: "كل عنصر يتحرك يعني لا شيء مهمًا يتحرك؛ حرك تغيرًا يحتاج شرح مصدر أو وجهة أو تأكيد فعل فقط.",
            en: "Every element moving means nothing important moves; animate only a change needing source, destination, or action confirmation explained.",
          },
        },
      },
      {
        title: {
          ar: "إيماءة سحب وقرار إفلات (Drag Gesture and Release Decision)",
          en: "Drag gesture and release decision",
        },
        paragraphs: {
          ar: [
            "بطاقة تسحب أفقيًا بإزاحة حالة مؤقتة، وعند إفلات تتجاوز عتبة تثبت إجراء أو تعود نابضة لموضعها. إزاحة مؤقتة منفصلة عن بيانات نموذج فلا تفسد مصدر حقيقة بحركة لم تكتمل. أولوية سحب بطاقة فوق تمرير قائمة تحل بإيماءة متزامنة مدروسة واتجاه سحب واضح.",
            "تقليل حركة يقرأ من بيئة ويستبدل انزلاقًا كبيرًا بتلاشٍ، واهتزاز لمسي خفيف يؤكد تجاوز عتبة دون صوت. إيماءة بلا بديل زر تستبعد من لا يستطيع سحبًا؛ كل فعل إيماءة له زر مكافئ متاح.",
          ],
          en: [
            "A card drags horizontally with temporary offset state; on release past a threshold it commits an action or springs back to place. Temporary offset is separate from model data, so an incomplete movement never corrupts the source of truth. Card-drag priority over list scrolling resolves with considered simultaneous gesture and clear drag direction.",
            "Reduce Motion reads from the environment and replaces large sliding with fading; light haptic feedback confirms threshold crossing without sound. A gesture without a button alternative excludes those who cannot drag; every gesture action has an accessible button equivalent.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct SwipeCard: View {\n    @State private var offset: CGFloat = 0\n    var onComplete: () -> Void\n    var body: some View {\n        Text("اسحب للإتمام")\n            .padding()\n            .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 12))\n            .offset(x: offset)\n            .gesture(\n                DragGesture()\n                    .onChanged { offset = $0.translation.width }\n                    .onEnded { value in\n                        if value.translation.width > 120 { onComplete() }\n                        withAnimation(.spring) { offset = 0 }\n                    }\n            )\n    }\n}',
          explanation: {
            ar: "إزاحة مؤقتة وقرار عتبة عند إفلات وعودة نابضة آمنة.",
            en: "Temporary offset, threshold decision on release, and safe spring return.",
          },
          expectedOutput:
            "بطاقة تتبع إصبعًا أفقيًا؛ تجاوز عتبة يتمم فعلًا وإفلات يعيدها نابضة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل إيماءة لها زر مكافئ (Every Gesture Needs a Button)",
            en: "Tip: every gesture needs a button equivalent",
          },
          body: {
            ar: "سحب لا يستطيعه كل مستخدم؛ زر واضح بنفس فعل يجعل ميزة متاحة لقارئ شاشة ويد محدودة حركة.",
            en: "Not every user can drag; a clear button with the same action makes the feature available to screen readers and limited hand movement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حركة طويلة تؤخر مهمة (Long Animation Delaying Tasks)",
          en: "Mistake: long animation delaying tasks",
        },
        body: {
          ar: "انتقال ثوانٍ يجعل تطبيقًا بطيئًا شعوريًا؛ مدة قصيرة تشرح تغيرًا ولا تحبس مستخدمًا منتظرًا.",
          en: "A seconds-long transition makes an app feel slow; short duration explains change without imprisoning a waiting user.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل تقليل حركة (Ignoring Reduce Motion)",
          en: "Mistake: ignoring Reduce Motion",
        },
        body: {
          ar: "انزلاق كبير يؤذي حساسية دهليزية؛ اقرأ بيئة نظام واستبدل حركة كبيرة بتلاشٍ هادئ.",
          en: "Large sliding harms vestibular sensitivity; read the system environment and replace large movement with calm fading.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيماءة بلا بديل متاح (Gesture Without Accessible Alternative)",
          en: "Mistake: gesture without accessible alternative",
        },
        body: {
          ar: "فعل سحب فقط يستبعد قارئ شاشة ويدًا محدودة؛ زر مكافئ واضح لكل فعل إيماءة مهم.",
          en: "A drag-only action excludes screen readers and limited hands; a clear equivalent button for every important gesture action.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّاد متحرك برقم",
          en: "Exercise: an animated number counter",
        },
        prompt: {
          ar: "عدّاد يزيد وينقص بزرين ورقمه يتحرك عدديًا بحركة ضمنية على قيمته، مع احترام تقليل حركة بتلاشٍ.",
          en: "A counter incrementing and decrementing by buttons, its number animating numerically via implicit animation on its value, respecting Reduce Motion with fading.",
        },
        requirements: {
          ar: ["حركة ضمنية مربوطة بقيمة عدّاد.", "بيئة تقليل حركة تقرأ وتطبق."],
          en: [
            "Implicit animation bound to the counter value.",
            "Reduce Motion environment read and applied.",
          ],
        },
        hint: {
          ar: "contentTransition numericText يحرك أرقامًا متغيرة.",
          en: "contentTransition numericText animates changing digits.",
        },
        solution: {
          language: "swift",
          code: 'struct AnimatedCounter: View {\n    @Environment(\\.accessibilityReduceMotion) private var reduceMotion\n    @State private var count = 0\n    var body: some View {\n        HStack {\n            Button("-") { count -= 1 }\n            Text("\\(count)")\n                .font(.largeTitle)\n                .contentTransition(.numericText())\n                .animation(reduceMotion ? .easeInOut(duration: 0.1) : .spring, value: count)\n            Button("+") { count += 1 }\n        }\n    }\n}',
          explanation: {
            ar: "رقم يتحرك عدديًا وحركة تخفف عند طلب نظام تقليلها.",
            en: "Digits animate numerically and motion softens when the system requests reduction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة قابلة للسحب بزر مكافئ",
          en: "Exercise: a draggable card with button equivalent",
        },
        prompt: {
          ar: "بطاقة مهمة تسحب لإتمام وزر إتمام واضح بنفس فعل وعودة نابضة عند إفلات دون عتبة.",
          en: "A task card dragging to complete with a clear complete button performing the same action and spring return on sub-threshold release.",
        },
        requirements: {
          ar: ["إزاحة مؤقتة منفصلة عن نموذج.", "زر مكافئ متاح لقارئ شاشة."],
          en: [
            "Temporary offset separate from the model.",
            "An equivalent button accessible to screen readers.",
          ],
        },
        hint: {
          ar: "فعل إتمام واحد يستدعيه سحب وزر معًا.",
          en: "One completion action called by both drag and button.",
        },
        solution: {
          language: "swift",
          code: 'struct TaskSwipeRow: View {\n    let title: String\n    var onComplete: () -> Void\n    @State private var offset: CGFloat = 0\n    var body: some View {\n        HStack {\n            Text(title).offset(x: offset)\n            Spacer()\n            Button("إتمام", action: onComplete)\n        }\n        .gesture(DragGesture().onChanged { offset = $0.translation.width }\n            .onEnded { value in\n                if value.translation.width > 120 { onComplete() }\n                withAnimation(.spring) { offset = 0 }\n            })\n    }\n}',
          explanation: {
            ar: "إيماءة وزر لفعل واحد فلا يستبعد مستخدم عن ميزة.",
            en: "Gesture and button for one action, excluding no user from the feature.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حركة نتيجة تغير حالة داخل withAnimation أو ضمنية على قيمة.",
      "انتقال يشرح مصدر عنصر مشروط ووجهته بلا قفز تخطيط.",
      "هوية متطابقة تسافر بعنصر واحد بين موضعين بهوية مستقرة.",
      "إيماءة بإزاحة مؤقتة وقرار عتبة عند إفلات وعودة نابضة.",
      "تقليل حركة وزر مكافئ يجعلان حركة وإيماءة للجميع.",
    ],
    takeawaysEn: [
      "Animation results from state change inside withAnimation or implicit on a value.",
      "A transition explains a conditional element's source and destination without layout jumps.",
      "Matched geometry travels one element between positions with stable identity.",
      "A gesture uses temporary offset, threshold decision on release, and spring return.",
      "Reduce Motion and an equivalent button make motion and gestures for everyone.",
    ],
    glossary: [
      {
        term: "الحركة (Animation)",
        definition: {
          ar: "إطارات مستنتجة بين حالتي واجهة قديمة وجديدة.",
          en: "Interpolated frames between old and new interface states.",
        },
      },
      {
        term: "الانتقال (Transition)",
        definition: {
          ar: "وصف دخول عنصر مشروط وخروجه بصريًا.",
          en: "A description of a conditional element's visual entry and exit.",
        },
      },
      {
        term: "هوية متطابقة (Matched Geometry)",
        definition: {
          ar: "ربط عنصرين بمعرّف ليتحركا كعنصر واحد.",
          en: "Linking two elements by identifier to move as one.",
        },
      },
      {
        term: "الإيماءة (Gesture)",
        definition: {
          ar: "لمس حركي كسحب وتكبير يحدث حالة وينتهي بقرار.",
          en: "Moving touch like drag and magnification updating state and ending in a decision.",
        },
      },
      {
        term: "تقليل حركة (Reduce Motion)",
        definition: {
          ar: "إعداد نظام يخفف حركة كبيرة لحساسية دهليزية.",
          en: "A system setting softening large motion for vestibular sensitivity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "struct AnimatedCard: View {\n    @State private var expanded = false\n    var body: some View {\n        RoundedRectangle(cornerRadius: 16)\n            .fill(expanded ? .blue : .gray)\n            .frame(width: expanded ? 220 : 140, height: 100)\n            .onTapGesture {\n                withAnimation(.spring(duration: 0.4)) {\n                    expanded.toggle()\n                }\n            }\n    }\n}",
    quiz: [
      {
        questionAr: "رسالة نجاح تظهر فجأة فتقفز أزرار أسفلها. الإصلاح الحركي؟",
        questionEn:
          "A success message appears suddenly, jumping buttons below it. The motion fix?",
        optionsAr: [
          "انتقال دخول انزلاق وتلاشٍ داخل withAnimation يشرح مصدرها",
          "رسالة أكبر",
          "إخفاء أزرار",
          "وميض رسالة",
        ],
        optionsEn: [
          "A slide-and-fade entry transition inside withAnimation explaining its source",
          "A bigger message",
          "Hiding buttons",
          "Flashing the message",
        ],
        answer: 0,
        explanationAr: "انتقال مدروس يحول قفزة تخطيط إلى حركة مفهومة المصدر.",
        explanationEn:
          "A considered transition turns a layout jump into understood-source movement.",
      },
      {
        questionAr: "مستخدم تقليل حركة يدوخ من انزلاق شاشات كبير. واجب تصميم؟",
        questionEn:
          "A Reduce Motion user gets dizzy from large screen sliding. Design duty?",
        optionsAr: [
          "حركة أسرع",
          "قراءة إعداد نظام واستبدال انزلاق كبير بتلاشٍ هادئ",
          "إلغاء واجهة متحركة للجميع قسرًا",
          "تجاهل إعداد نظام",
        ],
        optionsEn: [
          "Faster motion",
          "Read the system setting and replace large sliding with calm fading",
          "Forcibly removing all animated interface for everyone",
          "Ignoring the system setting",
        ],
        answer: 1,
        explanationAr:
          "احترام إعداد إتاحة نظام جزء من حركة مسؤولة لا خيار تجميلي.",
        explanationEn:
          "Respecting a system accessibility setting is part of responsible motion, not a cosmetic option.",
      },
      {
        questionAr:
          "إتمام مهمة بسحب فقط لا يصل إليه مستخدم قارئ شاشة. الإصلاح؟",
        questionEn:
          "Task completion by drag only is unreachable for a screen-reader user. The fix?",
        optionsAr: [
          "سحب أطول",
          "تعليمات صوتية فقط",
          "زر إتمام واضح مكافئ بنفس فعل بجانب إيماءة",
          "حذف إتمام",
        ],
        optionsEn: [
          "A longer drag",
          "Audio instructions only",
          "A clear equivalent complete button with the same action beside the gesture",
          "Removing completion",
        ],
        answer: 2,
        explanationAr: "كل فعل إيماءة مهم له بديل زر متاح لقنوات وصول أخرى.",
        explanationEn:
          "Every important gesture action has a button alternative for other access channels.",
      },
      {
        questionAr:
          "بطاقة تسحب فتتعدل بيانات نموذجها قبل قرار إفلات ثم تلغى حركة فتفسد بيانات. البنية؟",
        questionEn:
          "A dragging card mutates its model data before release decision, then cancelled movement corrupts data. The structure?",
        optionsAr: [
          "كتابة كل حركة إصبع في قاعدة",
          "منع سحب نهائيًا",
          "حذف بطاقة عند إلغاء",
          "إزاحة مؤقتة منفصلة وقرار عتبة عند إفلات يكتب نموذجًا مرة",
        ],
        optionsEn: [
          "Writing every finger movement to the database",
          "Banning dragging entirely",
          "Deleting the card on cancel",
          "Separate temporary offset with threshold decision on release writing the model once",
        ],
        answer: 3,
        explanationAr:
          "حركة لم تكتمل لا تلمس مصدر حقيقة؛ قرار إفلات وحده يكتب.",
        explanationEn:
          "Incomplete movement never touches the source of truth; only the release decision writes.",
      },
    ],
  },
  {
    slug: "ios-app-lifecycle-scenes-widgets-intents",
    titleAr:
      "دورة حياة تطبيق iOS ومشاهده وودجته ونواياه (Lifecycle, Scenes, Widgets & App Intents)",
    titleEn: "iOS app lifecycle, scenes, widgets, and app intents",
    summaryAr:
      "تطبيق يعيش داخل نظام: مشاهد ومراحل ScenePhase نشط وخلفية، وحفظ حالة عند انتقالات، وودجت WidgetKit يعرض معلومة بجدول زمني، ونوايا App Intents تصل تطبيقًا بـSiri واختصارات وبحث نظام، وروابط عميقة تفتح وجهة مقصودة، حتى يكون تطبيقك مواطن نظام لا جزيرة معزولة.",
    summaryEn:
      "An app living inside a system: scenes and ScenePhase active and background stages, state saving at transitions, a WidgetKit widget showing information on a timeline, App Intents connecting the app to Siri, Shortcuts, and system search, and deep links opening intended destinations—so your app is a system citizen, not an isolated island.",
    duration: "95 دقيقة",
    source: "https://developer.apple.com/documentation/widgetkit",
    prerequisitesAr: [
      "الدروس السابقة: مشهد WindowGroup وتنقل مبرمج وحفظ محلي.",
      "ودجت ونوايا تحتاج هدف امتداد إضافيًا في مشروع Xcode.",
    ],
    prerequisitesEn: [
      "Previous lessons: WindowGroup scene, programmatic navigation, and local persistence.",
      "Widgets and intents need an additional extension target in the Xcode project.",
    ],
    objectivesAr: [
      "قراءة مرحلة مشهد والتصرف عند خلفية وعودة نشاط.",
      "حفظ مسودة وحالة عند انتقال خلفية قبل تعليق نظام.",
      "بناء ودجت بجدول زمني وعائلة حجم ورابط عميق.",
      "تعريف نية تطبيق بوسائط تصل Siri واختصارات.",
      "معالجة رابط عميق لوجهة تنقل مقصودة بأمان.",
    ],
    objectivesEn: [
      "Read scene phase and act on backgrounding and returning active.",
      "Save drafts and state on background transition before system suspension.",
      "Build a widget with timeline, size family, and deep link.",
      "Define an app intent with parameters reaching Siri and Shortcuts.",
      "Handle a deep link to an intended navigation destination safely.",
    ],
    explanationAr: [
      "مشهد Scene وحدة عرض بدورة حياة: نشط يتفاعل، وغير نشط انتقال مؤقت كمكالمة، وخلفية غير مرئي قد يعلق نظام عمليته. ScenePhase بيئة تقرأ مرحلة وتتصرف: حفظ مسودة عند خلفية، وتحديث بيانات عند عودة نشاط، وإيقاف مؤقتات لا ترى. تطبيق يفترض حياة دائمة يفقد بيانات عند أول مكالمة.",
      "ودجت WidgetKit امتداد يعرض معلومة سريعة على شاشة رئيسية وقفل: مزود جدول زمني TimelineProvider يولد إدخالات مستقبلية يعرضها نظام بلا تشغيل تطبيق دائم، وعائلات أحجام صغيرة ومتوسطة وكبيرة، ونقر يفتح تطبيقًا برابط عميق لوجهة معلومة. ودجت لقطة معلومة لا تطبيق مصغر تفاعلي كامل.",
      "نوايا App Intents أفعال تطبيق معلنة لنظام: إضافة مهمة أو بدء تركيز بوسائط مسماة تصل Siri واختصارات وبحث Spotlight وزر إجراء. نية واحدة تعرف فعلًا ووسائطه ونتيجة، فتتعدد أسطح وصول بلا تكرار منطق. منطق فعل في خدمة مشتركة تستدعيها واجهة ونية معًا.",
      "رابط عميق URL يفتح وجهة: مخطط تطبيق أو رابط عالمي Universal Link بموقع موثق. معالجة آمنة تحقق مسارًا ووسائط قبل تنقل، فلا رابط خارجي يقود فعلًا حساسًا كحذف أو دفع دون تأكيد مستخدم داخل تطبيق.",
    ],
    explanationEn: [
      "A scene is a display unit with a lifecycle: active interacting, inactive in temporary transition like a call, and background invisible where the system may suspend its process. ScenePhase environment reads the phase and acts: saving a draft on background, refreshing data on return to active, stopping unseen timers. An app assuming permanent life loses data at the first call.",
      "A WidgetKit widget is an extension showing quick information on Home and Lock screens: a TimelineProvider generates future entries the system displays without running the app permanently, size families small, medium, and large, and tapping opens the app via deep link to the information's destination. A widget is an information snapshot, not a full interactive mini-app.",
      "App Intents are app actions declared to the system: adding a task or starting focus with named parameters reaching Siri, Shortcuts, Spotlight search, and the Action button. One intent defines an action, its parameters, and result, multiplying access surfaces without duplicating logic. Action logic lives in a shared service called by interface and intent alike.",
      "A deep-link URL opens a destination: an app scheme or a Universal Link with a verified website. Safe handling validates path and parameters before navigating, so no external link drives a sensitive action like deletion or payment without in-app user confirmation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حفظ مسودة عند ذهاب تطبيق لخلفية بقراءة مرحلة مشهد.",
            "شرح سطرًا سطرًا: (1) يعرف عرض مسودة نصية. (2) يقرأ مرحلة مشهد من بيئة: نشط أو غير نشط أو خلفية. (3) مسودة مربوطة بتخزين إعدادات فتبقى بعد إغلاق. (4) body يصف محررًا. (5) محرر نص متعدد أسطر مربوط بمسودة محفوظة. (6) حشوة حول محرر. (7) يراقب تغير مرحلة مشهد بقيمة قديمة وجديدة. (8) إن صارت مرحلة خلفية يتصرف قبل تعليق نظام محتمل. (9) يطبع تأكيد حفظ مسودة في هذا مثال تعليمي. (10) يغلق شرط خلفية. (11) يغلق مراقبة تغير. (12) يغلق body. (13) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "Saving a draft when the app backgrounds by reading scene phase.",
            "Line by line: (1) Defines a text-draft view. (2) Reads scene phase from the environment: active, inactive, or background. (3) A draft bound to settings storage, surviving closure. (4) body describes an editor. (5) A multi-line text editor bound to the saved draft. (6) Padding around the editor. (7) Watches scene-phase change with old and new values. (8) If the phase becomes background, acts before possible system suspension. (9) Prints draft-save confirmation in this teaching example. (10) Closes the background condition. (11) Closes the change watcher. (12) Closes body. (13) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct DraftView: View {\n    @Environment(\\.scenePhase) private var scenePhase\n    @AppStorage("draftText") private var draft = ""\n    var body: some View {\n        TextEditor(text: $draft)\n            .padding()\n            .onChange(of: scenePhase) { _, newPhase in\n                if newPhase == .background {\n                    print("حفظت المسودة قبل تعليق محتمل")\n                }\n            }\n    }\n}',
          explanation: {
            ar: "مرحلة مشهد تحفظ مسودة قبل أن يعلق نظام تطبيقًا خلفيًا.",
            en: "Scene phase saving a draft before the system suspends a background app.",
          },
          expectedOutput:
            "محرر مسودة محفوظة تلقائيًا؛ ذهاب تطبيق لخلفية يطبع تأكيد حفظ قبل تعليق محتمل.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "ودجت بجدول زمني (Widget with Timeline)",
          en: "A widget with a timeline",
        },
        paragraphs: {
          ar: [
            "مزود ودجت يولد إدخالًا حاليًا وإدخالات مستقبلية بمواعيد تحديث، ونظام يعرض أقرب إدخال ويطلب جدولًا جديدًا عند حاجة أو إعادة تحميل من تطبيق عند تغير بيانات مهم. عائلة حجم تحدد معلومة تعرض: صغير رقم واحد ومتوسط قائمة قصيرة. نقر ودجت رابط عميق لوجهة معلومته.",
            "بيانات ودجت مشتركة مع تطبيق بمجموعة تطبيق App Group حاوية مشتركة، لأن امتداد عملية منفصلة لا يقرأ ملفات تطبيق خاصة مباشرة. معلومة ودجت قديمة بلا جدول تحديث أو إعادة تحميل عند تغير مصدر تضلل مستخدمًا يثق بشاشة رئيسية.",
          ],
          en: [
            "A widget provider generates a current entry and future entries with update times; the system displays the nearest entry and requests a new timeline when needed or on app-triggered reload when important data changes. Size family decides displayed information: small one number, medium a short list. Widget tap deep-links to its information destination.",
            "Widget data shares with the app via an App Group shared container, because an extension is a separate process not reading private app files directly. Stale widget information without an update timeline or reload on source change misleads a user trusting the Home screen.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "import WidgetKit\n\nstruct TasksEntry: TimelineEntry {\n    let date: Date\n    let remaining: Int\n}\nstruct TasksProvider: TimelineProvider {\n    func placeholder(in context: Context) -> TasksEntry {\n        TasksEntry(date: .now, remaining: 3)\n    }\n    func getSnapshot(in context: Context, completion: @escaping (TasksEntry) -> Void) {\n        completion(TasksEntry(date: .now, remaining: 3))\n    }\n    func getTimeline(in context: Context, completion: @escaping (Timeline<TasksEntry>) -> Void) {\n        let entry = TasksEntry(date: .now, remaining: 3)\n        let next = Calendar.current.date(byAdding: .hour, value: 1, to: .now)!\n        completion(Timeline(entries: [entry], policy: .after(next)))\n    }\n}",
          explanation: {
            ar: "جدول زمني إدخالات مستقبلية نظام يعرضها بلا عملية تطبيق حية.",
            en: "A timeline of future entries the system displays without a live app process.",
          },
          expectedOutput:
            "مزود ودجت مهام بإدخال متبقٍ وجدول تحديث بعد ساعة يعرضه نظام بلا تطبيق دائم.",
        },
        table: {
          title: {
            ar: "قرار: أي سطح نظام يناسب فعلًا؟ (Choosing System Surfaces)",
            en: "Decision: which system surface fits an action?",
          },
          headers: {
            ar: ["السطح", "يناسب عندما", "مثال"],
            en: ["Surface", "Fits when", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "ودجت Widget",
                "معلومة سريعة تقرأ بلمحة وتفتح وجهة",
                "مهام متبقية اليوم",
              ],
              cellsEn: [
                "Widget",
                "Quick information read at a glance opening a destination",
                "Tasks remaining today",
              ],
            },
            {
              cellsAr: [
                "نية App Intent",
                "فعل ينفذ بصوت أو اختصار أو بحث",
                "أضف مهمة عبر Siri",
              ],
              cellsEn: [
                "App Intent",
                "An action performed by voice, shortcut, or search",
                "Add a task via Siri",
              ],
            },
            {
              cellsAr: [
                "رابط عميق Deep Link",
                "وصول خارجي لوجهة محددة داخل تطبيق",
                "إشعار يفتح تفاصيل مهمة",
              ],
              cellsEn: [
                "Deep Link",
                "External arrival at a specific in-app destination",
                "Notification opening task details",
              ],
            },
            {
              cellsAr: [
                "إشعار Notification",
                "حدث أو زمن يستحق مقاطعة مبررة",
                "تذكير مهمة في وقته",
              ],
              cellsEn: [
                "Notification",
                "An event or time deserving justified interruption",
                "A task reminder on time",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ودجت قديم يضلل (Stale Widget Misleads)",
            en: "Warning: a stale widget misleads",
          },
          body: {
            ar: "معلومة شاشة رئيسية قديمة بلا جدول تحديث أو إعادة تحميل عند تغير مصدر ثقة مكسورة؛ حدث جدولًا واطلب إعادة تحميل عند تغير مهم.",
            en: "Stale Home-screen information without an update timeline or reload on source change is broken trust; schedule updates and request reload on important change.",
          },
        },
      },
      {
        title: {
          ar: "نية تطبيق ورابط عميق آمن (App Intent and Safe Deep Link)",
          en: "App intent and safe deep link",
        },
        paragraphs: {
          ar: [
            "نية إضافة مهمة بوسيط عنوان تستدعي خدمة مهام مشتركة نفسها التي تستخدمها واجهة، فتظهر في Siri واختصارات وبحث بلا منطق مكرر. نتيجة نية تؤكد فعلًا بصوت أو حوار. وسائط نية تتحقق كمدخل مستخدم لا يوثق أعمى.",
            "رابط عميق يفك مسارًا ومعرّفًا ويتحقق وجود وجهة قبل إسناد مسار تنقل، وفعل حساس كحذف يطلب تأكيدًا داخل تطبيق مهما جاء رابطه. رابط عالمي بموقع موثق أصدق من مخطط مخصص قد ينتحله تطبيق آخر.",
          ],
          en: [
            "An add-task intent with a title parameter calls the same shared task service the interface uses, appearing in Siri, Shortcuts, and search without duplicated logic. The intent result confirms the action by voice or dialog. Intent parameters validate like user input, never blindly trusted.",
            "A deep link parses path and identifier and verifies destination existence before assigning a navigation path; a sensitive action like deletion demands in-app confirmation however its link arrived. A Universal Link with a verified website is truer than a custom scheme another app may impersonate.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import AppIntents\n\nstruct AddTaskIntent: AppIntent {\n    static var title: LocalizedStringResource = "إضافة مهمة"\n    @Parameter(title: "العنوان") var taskTitle: String\n    func perform() async throws -> some IntentResult {\n        guard !taskTitle.trimmingCharacters(in: .whitespaces).isEmpty else {\n            throw $taskTitle.needsValueError("ما عنوان المهمة؟")\n        }\n        await TaskService.shared.add(title: taskTitle)\n        return .result(dialog: "أضيفت مهمة \\(taskTitle)")\n    }\n}',
          explanation: {
            ar: "فعل تطبيق واحد يصل Siri واختصارات بمنطق خدمة مشترك لا مكرر.",
            en: "One app action reaching Siri and Shortcuts through shared service logic, not duplication.",
          },
          expectedOutput:
            "نية إضافة مهمة بوسيط عنوان وتحقق وخدمة مشتركة ونتيجة مؤكدة صوتيًا.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: منطق فعل في خدمة مشتركة (Action Logic in a Shared Service)",
            en: "Tip: action logic in a shared service",
          },
          body: {
            ar: "واجهة ونية وودجت تستدعي خدمة واحدة فلا تتباعد قواعد فعل واحد بأسطح متعددة.",
            en: "Interface, intent, and widget call one service, so one action's rules never diverge across surfaces.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض حياة تطبيق دائمة (Assuming Permanent App Life)",
          en: "Mistake: assuming permanent app life",
        },
        body: {
          ar: "خلفية قد تعلق عملية وتقتلها؛ احفظ مسودة وحالة عند انتقال خلفية واستعد عند عودة.",
          en: "Background may suspend and kill the process; save draft and state on background transition and restore on return.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ودجت بلا تحديث جدول (Widget Without Timeline Updates)",
          en: "Mistake: widget without timeline updates",
        },
        body: {
          ar: "معلومة قديمة على شاشة رئيسية تضلل بثقة؛ جدول مستقبلي وإعادة تحميل عند تغير مصدر مهم.",
          en: "Stale Home-screen information misleads with confidence; a future timeline and reload on important source change.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رابط عميق ينفذ حذفًا مباشرة (Deep Link Executing Deletion)",
          en: "Mistake: deep link executing deletion directly",
        },
        body: {
          ar: "رابط خارجي قد يرسل لضحية فيحذف بلا تأكيد؛ وجهة عرض فقط وفعل حساس بتأكيد داخل تطبيق.",
          en: "An external link may be sent to a victim deleting without confirmation; destination display only, sensitive action confirmed in-app.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حفظ واستعادة مسار تنقل",
          en: "Exercise: saving and restoring navigation path",
        },
        prompt: {
          ar: "احفظ معرّفات مسار تنقل عند خلفية واستعدها عند إقلاع، مع تجاهل معرّف وجهة لم تعد موجودة.",
          en: "Save navigation-path identifiers on background and restore them at launch, ignoring an identifier whose destination no longer exists.",
        },
        requirements: {
          ar: ["حفظ عند مرحلة خلفية فقط.", "تحقق وجود وجهة قبل استعادة."],
          en: [
            "Save only on background phase.",
            "Verify destination existence before restoring.",
          ],
        },
        hint: {
          ar: "معرّفات نصية بسيطة تحفظ وتفك لمسار عند إقلاع.",
          en: "Simple text identifiers save and decode into a path at launch.",
        },
        solution: {
          language: "swift",
          code: 'struct RestorableTasksView: View {\n    @Environment(\\.scenePhase) private var scenePhase\n    @AppStorage("savedPath") private var savedPath = ""\n    @State private var path: [String] = []\n    var body: some View {\n        NavigationStack(path: $path) {\n            List(["قراءة", "تمرين"], id: \\.self) { task in\n                NavigationLink(task, value: task)\n            }\n            .navigationDestination(for: String.self) { Text($0) }\n        }\n        .onAppear {\n            path = savedPath.split(separator: ",").map(String.init)\n                .filter { ["قراءة", "تمرين"].contains($0) }\n        }\n        .onChange(of: scenePhase) { _, phase in\n            if phase == .background { savedPath = path.joined(separator: ",") }\n        }\n    }\n}',
          explanation: {
            ar: "مسار يحفظ عند خلفية ويستعاد متحققًا عند إقلاع بلا وجهات شبح.",
            en: "A path saved on background and restored verified at launch with no ghost destinations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ودجت عدّاد بجدول",
          en: "Exercise: a counter widget with timeline",
        },
        prompt: {
          ar: "مزود ودجت يعرض مهام متبقية من حاوية مشتركة افتراضية وجدول تحديث منتصف ليل ونقر يفتح قائمة مهام برابط.",
          en: "A widget provider showing remaining tasks from a hypothetical shared container, a midnight update timeline, and tap opening the task list by link.",
        },
        requirements: {
          ar: ["إدخال حالي وسياسة تحديث مستقبلية.", "رابط ودجت لوجهة معلومة."],
          en: [
            "A current entry and future update policy.",
            "A widget link to the information destination.",
          ],
        },
        hint: {
          ar: "سياسة بعد منتصف ليل تعيد توليد جدول يوم جديد.",
          en: "An after-midnight policy regenerates a new day's timeline.",
        },
        solution: {
          language: "swift",
          code: 'struct RemainingEntry: TimelineEntry {\n    let date: Date\n    let remaining: Int\n}\nfunc nextMidnight() -> Date {\n    Calendar.current.nextDate(after: .now, matching: DateComponents(hour: 0), matchingPolicy: .nextTime)!\n}\n// في مزود الودجت: إدخال حالي وسياسة .after(nextMidnight())\n// وفي عرض الودجت: .widgetURL(URL(string: "sanad://tasks"))',
          explanation: {
            ar: "جدول يومي ورابط وجهة يجعلان ودجت معلومة حية قابلة لفتح مصدرها.",
            en: "A daily timeline and destination link make the widget live information opening its source.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشهد بمراحل نشط وخلفية يحفظ حالة قبل تعليق نظام محتمل.",
      "ودجت جدول زمني إدخالات مستقبلية بلا تطبيق حي دائم.",
      "نية تطبيق فعل معلن يصل Siri واختصارات بمنطق خدمة مشترك.",
      "رابط عميق يتحقق وجهة وفعل حساس بتأكيد داخل تطبيق.",
      "بيانات امتداد مشتركة بمجموعة تطبيق لا ملفات خاصة مباشرة.",
    ],
    takeawaysEn: [
      "A scene with active and background phases saves state before possible system suspension.",
      "A widget timeline holds future entries without a permanently live app.",
      "An app intent is a declared action reaching Siri and Shortcuts via shared service logic.",
      "A deep link verifies destination; sensitive action confirms in-app.",
      "Extension-shared data uses an App Group, not direct private files.",
    ],
    glossary: [
      {
        term: "المشهد (Scene)",
        definition: {
          ar: "وحدة عرض بدورة حياة نشط وخلفية.",
          en: "A display unit with active and background lifecycle.",
        },
      },
      {
        term: "مرحلة مشهد (ScenePhase)",
        definition: {
          ar: "حالة مشهد حالية تقرأ من بيئة عرض.",
          en: "Current scene state read from the view environment.",
        },
      },
      {
        term: "الودجت (Widget)",
        definition: {
          ar: "امتداد معلومة سريعة على شاشة رئيسية وقفل.",
          en: "A quick-information extension on Home and Lock screens.",
        },
      },
      {
        term: "الجدول الزمني (Timeline)",
        definition: {
          ar: "إدخالات ودجت مستقبلية يعرضها نظام بمواعيدها.",
          en: "Future widget entries the system displays at their times.",
        },
      },
      {
        term: "نية تطبيق (App Intent)",
        definition: {
          ar: "فعل تطبيق معلن لنظام بوسائط ونتيجة.",
          en: "An app action declared to the system with parameters and result.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct DraftView: View {\n    @Environment(\\.scenePhase) private var scenePhase\n    @AppStorage("draftText") private var draft = ""\n    var body: some View {\n        TextEditor(text: $draft)\n            .padding()\n            .onChange(of: scenePhase) { _, newPhase in\n                if newPhase == .background {\n                    print("حفظت المسودة قبل تعليق محتمل")\n                }\n            }\n    }\n}',
    quiz: [
      {
        questionAr:
          "مسودة تضيع عند مكالمة تذهب بتطبيق لخلفية ثم يقتل نظام عمليته. القاعدة؟",
        questionEn:
          "A draft is lost when a call backgrounds the app and the system kills its process. The rule?",
        optionsAr: [
          "افتراض حياة دائمة",
          "حفظ حالة عند انتقال خلفية بمرحلة مشهد قبل تعليق محتمل",
          "حفظ عند إغلاق يدوي فقط",
          "مسودة في ذاكرة فقط",
        ],
        optionsEn: [
          "Assume permanent life",
          "Save state on background transition via scene phase before possible suspension",
          "Save only on manual close",
          "Draft in memory only",
        ],
        answer: 1,
        explanationAr: "خلفية قد تعلق وتقتل؛ انتقالها لحظة حفظ واجبة.",
        explanationEn:
          "Background may suspend and kill; its transition is a mandatory save moment.",
      },
      {
        questionAr:
          "ودجت مهام يعرض عدد أمس بثقة على شاشة رئيسية. السبب البنيوي؟",
        questionEn:
          "A tasks widget confidently shows yesterday's count on the Home screen. Structural cause?",
        optionsAr: [
          "ودجت لا يتحدث أبدًا بطبيعته",
          "شاشة رئيسية تخزن صورة",
          "جدول تحديث غائب وإعادة تحميل لا تطلب عند تغير مصدر",
          "عدد مهام ثابت",
        ],
        optionsEn: [
          "Widgets never update by nature",
          "Home screen stores a picture",
          "Missing update timeline and no reload requested on source change",
          "Task count is fixed",
        ],
        answer: 2,
        explanationAr:
          "ودجت جدول مستقبلي وإعادة تحميل عند تغير مهم يبقيانه صادقًا.",
        explanationEn:
          "A future timeline and reload on important change keep a widget honest.",
      },
      {
        questionAr:
          "رابط خارجي يفتح تطبيقًا ويحذف مهمة فورًا بلا تأكيد. الحكم الأمني؟",
        questionEn:
          "An external link opens the app and deletes a task immediately without confirmation. Security judgment?",
        optionsAr: [
          "رابط سريع مريح",
          "حذف قابل لتراجع دائمًا",
          "رابط من صديق موثوق ضمنيًا",
          "رابط وجهة عرض فقط وفعل حساس بتأكيد داخل تطبيق",
        ],
        optionsEn: [
          "A fast convenient link",
          "Deletion is always undoable",
          "A link from a friend is implicitly trusted",
          "A link is destination display only; sensitive action confirms in-app",
        ],
        answer: 3,
        explanationAr: "روابط خارجية مدخل غير موثوق لا يقود فعلًا حساسًا مباشرة.",
        explanationEn:
          "External links are untrusted input never directly driving a sensitive action.",
      },
      {
        questionAr:
          "فعل إضافة مهمة مكرر منطقًا في واجهة وSiri واختصار فتتباعد قواعده. البنية؟",
        questionEn:
          "Add-task logic duplicated in interface, Siri, and Shortcut diverges in rules. The structure?",
        optionsAr: [
          "خدمة مشتركة واحدة تستدعيها كل أسطح ونية تعلن فعلًا",
          "نسخ رابعة موحدة يدويًا",
          "حذف Siri واختصارات",
          "قواعد مختلفة لكل سطح قصدًا",
        ],
        optionsEn: [
          "One shared service called by all surfaces, with an intent declaring the action",
          "A fourth manually unified copy",
          "Removing Siri and Shortcuts",
          "Deliberately different rules per surface",
        ],
        answer: 0,
        explanationAr: "منطق فعل واحد بأسطح متعددة يمنع تباعد قواعد صامتًا.",
        explanationEn:
          "One action logic across multiple surfaces prevents silent rule divergence.",
      },
    ],
  },
  {
    slug: "ios-security-privacy-permissions",
    titleAr:
      "أمن iOS وخصوصيته وأذوناته (Security, Privacy & Permissions): حماية مستخدم وبياناته",
    titleEn:
      "iOS security, privacy, and permissions: protecting users and their data",
    summaryAr:
      "تطبيق جدير بثقة: نقل مشفر ATS وشهادات، وأسرار Keychain لا كود، وتسجيل دخول Apple وبصمة Face ID محليًا، وأذونات سياقية بأقل وصول، وبيان خصوصية Privacy Manifest وتصريحات بيانات صادقة، وتقليل بيانات يجمعها تطبيق أصلًا، حتى تكون حماية مستخدم تصميمًا لا رد فعل لحادث.",
    summaryEn:
      "A trustworthy app: encrypted ATS transport and certificates, Keychain secrets never in code, Sign in with Apple and local Face ID, contextual least-access permissions, a Privacy Manifest and honest data declarations, and minimizing data the app collects at all—so user protection is design, not incident reaction.",
    duration: "100 دقيقة",
    source: "https://developer.apple.com/documentation/security",
    prerequisitesAr: [
      "الدروس السابقة: شبكات ورموز Keychain وأذونات سياقية وروابط عميقة آمنة.",
      "يفيد درس أمن تطبيقات ويب لمفاهيم مصادقة وجلسات عامة.",
    ],
    prerequisitesEn: [
      "Previous lessons: networking, Keychain tokens, contextual permissions, and safe deep links.",
      "The web application security lesson helps for general authentication and session concepts.",
    ],
    objectivesAr: [
      "فرض نقل مشفر ورفض استثناءات ATS غير مبررة.",
      "حفظ أسرار جلسة في Keychain وتدويرها وحذفها عند خروج.",
      "تسجيل دخول Apple وبصمة محلية بحدود كل منهما الصحيحة.",
      "أذونات سياقية بأقل وصول ووصف استخدام صادق.",
      "بيان خصوصية وتصريح بيانات يطابق سلوك تطبيق فعليًا.",
    ],
    objectivesEn: [
      "Enforce encrypted transport and refuse unjustified ATS exceptions.",
      "Store session secrets in Keychain, rotate them, and delete on sign-out.",
      "Sign in with Apple and local biometrics within each one's correct limits.",
      "Contextual least-access permissions with honest usage descriptions.",
      "A privacy manifest and data declaration matching actual app behavior.",
    ],
    explanationAr: [
      "أمان نقل التطبيق ATS يفرض HTTPS بتشفير حديث وشهادة صالحة، واستثناء نطاق غير مشفر يحتاج تبرير مراجعة قويًا ونادرًا ما يقبل. تثبيت شهادة Certificate Pinning لتطبيقات حساسة يحمي من شهادة مزورة بثمن صيانة تدوير شهادات؛ قرار مخاطرة لا زخرفة أمنية لكل تطبيق محتوى.",
      "أسرار جلسة في Keychain مشفرة، ومفاتيح خادم لا تصل تطبيقًا أصلًا لأن حزمة توزع وتستخرج. رمز وصول قصير عمر ورمز تجديد قابل إلغاء، وحذف عند خروج، ولا أسرار في سجلات أو لقطات معاينة أو تقارير انهيار. كلمة مرور مستخدم لا تحفظ في تطبيق؛ جلسة قابلة إلغاء هي المحفوظة.",
      "تسجيل دخول Apple يمنح هوية بلا كلمة مرور جديدة وبريدًا مخفيًا اختياريًا، وبصمة Face ID أو Touch ID تفتح قفلًا محليًا لبيانات جهاز لا تثبت هوية لخادم وحدها. خلط بصمة محلية بمصادقة خادم خطأ حدود: بصمة تسمح استخدام رمز محفوظ، وخادم يتحقق رمزًا وجلسة.",
      "خصوصية تصميم: اجمع أقل بيانات لمهمة، واطلب إذنًا سياقيًا بأقل وصول ووصف استخدام صادق بلغة مستخدم، وبيان خصوصية يعلن أنواع بيانات وسبب جمع وتتبع، وتصريح متجر يطابق سلوكًا فعليًا لا أمنية تسويقية. تتبع عبر تطبيقات يحتاج موافقة App Tracking Transparency صريحة ورفضها يحترم بلا عقاب تجربة.",
    ],
    explanationEn: [
      "App Transport Security enforces HTTPS with modern encryption and a valid certificate; an unencrypted-domain exception needs strong review justification and is rarely accepted. Certificate pinning for sensitive apps protects against forged certificates at the cost of certificate-rotation maintenance—a risk decision, not security decoration for every content app.",
      "Session secrets live in encrypted Keychain; server keys never reach the app at all because a bundle ships and gets extracted. Short-lived access token and revocable refresh token, deletion on sign-out, and no secrets in logs, preview screenshots, or crash reports. A user password is never stored in the app; a revocable session is what is stored.",
      "Sign in with Apple grants identity without a new password and optional hidden email; Face ID or Touch ID biometrics unlock a local device lock for data, not proving identity to a server alone. Confusing local biometrics with server authentication is a boundary error: biometrics permit using a stored token; the server verifies token and session.",
      "Privacy by design: collect the least data for a task, request contextual least-access permission with an honest usage description in user language, a privacy manifest declaring data types, collection reasons, and tracking, and a store declaration matching actual behavior, not marketing wishes. Cross-app tracking needs explicit App Tracking Transparency consent, and refusal is respected without experience punishment.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قفل بصمة محلي يفتح محتوى حساسًا بطلب نظام واحد.",
            "شرح سطرًا سطرًا: (1) يستورد إطار مصادقة محلية LocalAuthentication. (2) سطر فارغ. (3) دالة غير متزامنة تعيد منطقي نجاح فتح أو فشله. (4) سياق مصادقة محلية جديد لطلب واحد. (5) متغير خطأ اختياري يملؤه نظام عند تعذر بصمة. (6) يفحص إمكان تقييم سياسة بصمة جهاز قبل طلبها. (7) يعيد فشلًا هادئًا إن غابت بصمة أو لم تجهز. (8) يغلق فحص إمكان. (9) يطلب بصمة نظام منتظرًا نتيجة مستخدم. (10) سياسة بصمة مالك جهاز بلا رمز مرور بديل هنا. (11) سبب محلي يشرح لمستخدم لماذا تطلب بصمته الآن. (12) يغلق طلب بصمة ويعالج خطأه اختياريًا. (13) قيمة افتراضية فشل عند أي خطأ طلب. (14) يغلق دالة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A local biometric lock opening sensitive content with one system request.",
            "Line by line: (1) Imports the LocalAuthentication framework. (2) A blank line. (3) An async function returning Boolean unlock success or failure. (4) A fresh local-authentication context for one request. (5) An optional error variable the system fills when biometrics are unavailable. (6) Checks whether the device-biometrics policy can be evaluated before requesting. (7) Returns quiet failure if biometrics are absent or not set up. (8) Closes the availability check. (9) Requests system biometrics awaiting the user's result. (10) The device-owner biometrics policy with no passcode fallback here. (11) A localized reason explaining why biometrics are requested now. (12) Closes the biometric request, handling its error optionally. (13) A failure default on any request error. (14) Closes the function.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import LocalAuthentication\n\nfunc unlockWithBiometrics() async -> Bool {\n    let context = LAContext()\n    var error: NSError?\n    guard context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error) else {\n        return false\n    }\n    return (try? await context.evaluatePolicy(\n        .deviceOwnerAuthenticationWithBiometrics,\n        localizedReason: "افتح ملاحظاتك الخاصة"\n    )) ?? false\n}',
          explanation: {
            ar: "بصمة محلية تفتح قفل جهاز بسبب واضح ومسار فشل هادئ.",
            en: "Local biometrics opening a device lock with a clear reason and quiet failure path.",
          },
          expectedOutput:
            "طلب بصمة نظام بسبب واضح؛ نجاحها يفتح محتوى محليًا وفشلها يبقي قفلًا بلا انهيار.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "نقل مشفر وأسرار جلسة (Encrypted Transport and Session Secrets)",
          en: "Encrypted transport and session secrets",
        },
        paragraphs: {
          ar: [
            "طلبات HTTPS فقط بATS، ورمز وصول قصير في ترويسة مصادقة يقرأ من Keychain عند طلب ولا يسجل. انتهاء رمز يجدد برمز تجديد قابل إلغاء مرة واحدة أو يوجه دخولًا جديدًا. خادم يتحقق كل طلب حساس؛ تطبيق لا يقرر صلاحية وحده لأن حزمة تعدل على جهاز مخترق.",
            "بيانات حساسة على شاشة تخفى في مبدل تطبيقات بلقطة خصوصية، وحافظة لا تنسخ أسرارًا، وسجلات تشخيص تنقى رموزًا وبريدًا. أمن تطبيق طبقات نقل وتخزين وعرض وسجل لا قفل واحد.",
          ],
          en: [
            "HTTPS-only requests under ATS; a short access token in an auth header read from Keychain per request and never logged. Token expiry refreshes with a revocable refresh token once or routes to fresh sign-in. The server verifies every sensitive request; the app alone never decides authorization because a bundle can be modified on a compromised device.",
            "Sensitive on-screen data hides in the app switcher with a privacy snapshot, the clipboard never copies secrets, and diagnostic logs scrub tokens and email. App security is transport, storage, display, and logging layers, not one lock.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct SecureRequestFactory {\n    let tokenStore: TokenStore\n    func authorizedRequest(url: URL) throws -> URLRequest {\n        var request = URLRequest(url: url)\n        if let token = try tokenStore.read() {\n            request.setValue("Bearer \\(token)", forHTTPHeaderField: "Authorization")\n        }\n        return request\n    }\n}',
          explanation: {
            ar: "رمز يقرأ عند طلب من Keychain ولا يطبع ولا يخزن نصيًا.",
            en: "A token read per request from Keychain, never printed or stored as plain text.",
          },
          expectedOutput:
            "طلب HTTPS بترويسة مصادقة من مخزن آمن بلا سر في كود أو سجل.",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا السر أو البيان؟ (Where Secrets and Data Live)",
            en: "Decision: where does this secret or datum live?",
          },
          headers: {
            ar: ["البيان", "مكانه الصحيح", "لا يعيش في"],
            en: ["Datum", "Its correct place", "Never lives in"],
          },
          rows: [
            {
              cellsAr: [
                "رمز جلسة مستخدم",
                "Keychain مشفرة وحذف عند خروج",
                "UserDefaults أو ملف نصي أو سجل",
              ],
              cellsEn: [
                "User session token",
                "Encrypted Keychain, deleted on sign-out",
                "UserDefaults, text file, or log",
              ],
            },
            {
              cellsAr: [
                "مفتاح خادم سري",
                "خادم فقط لا يصل تطبيقًا",
                "حزمة تطبيق توزع وتستخرج",
              ],
              cellsEn: [
                "Server secret key",
                "Server only, never reaching the app",
                "An app bundle that ships and gets extracted",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور مستخدم",
                "لا تحفظ في تطبيق؛ جلسة قابلة إلغاء بدلًا",
                "أي مخزن تطبيق محلي",
              ],
              cellsEn: [
                "User password",
                "Never stored in the app; a revocable session instead",
                "Any local app store",
              ],
            },
            {
              cellsAr: [
                "بيان تتبع تسويقي",
                "موافقة شفافية تتبع صريحة أو لا جمع",
                "جمع صامت بلا موافقة وتصريح",
              ],
              cellsEn: [
                "Marketing tracking data",
                "Explicit tracking-transparency consent or no collection",
                "Silent collection without consent and declaration",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: تطبيق لا يقرر صلاحية وحده (App Never Decides Authorization Alone)",
            en: "Security: the app never decides authorization alone",
          },
          body: {
            ar: "حزمة على جهاز مستخدم تعدل وتفحص؛ خادم يتحقق هوية وصلاحية كل طلب حساس مهما ادعى تطبيق.",
            en: "A bundle on a user device can be modified and inspected; the server verifies identity and authorization on every sensitive request whatever the app claims.",
          },
        },
      },
      {
        title: {
          ar: "بيان خصوصية وتصريح صادق (Privacy Manifest and Honest Declaration)",
          en: "Privacy manifest and honest declaration",
        },
        paragraphs: {
          ar: [
            "بيان خصوصية يعلن أنواع بيانات تجمع وسببها وتتبعًا وواجهات نظام حساسة تستخدم، وتصريح متجر يطابقه وسلوك فعلي يطابقهما. مكتبات خارجية ببيانات خصوصية تراجع قبل دمج؛ SDK يجمع أكثر مما تعلن مسؤوليتك أمام مستخدم ومتجر معًا.",
            "تقليل بيانات أقوى حماية: موقع تقريبي بدل دقيق، واختيار صورة بدل مكتبة، وحساب ضيف بدل تسجيل إجباري لمحتوى عام. بيان لا يجمع أصلًا لا يسرب ولا يحتاج حماية ولا يشرح في مراجعة.",
          ],
          en: [
            "A privacy manifest declares data types collected, their reasons, tracking, and sensitive system APIs used; the store declaration matches it and actual behavior matches both. Third-party libraries' privacy manifests are reviewed before integration; an SDK collecting more than you declare is your responsibility before user and store alike.",
            "Data minimization is the strongest protection: approximate instead of precise location, photo picking instead of library, guest use instead of forced registration for public content. Data never collected cannot leak, needs no protection, and needs no review explanation.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct PrivacyChecklist {\n    let collectsLocation = false\n    let collectsEmail = true\n    let tracksAcrossApps = false\n    var declarationSummary: String {\n        "بريد لحساب فقط، لا موقع، لا تتبع عبر تطبيقات"\n    }\n}',
          explanation: {
            ar: "تصريح صادق يبدأ من تقليل جمع لا صياغة تسويقية.",
            en: "An honest declaration starts from minimized collection, not marketing wording.",
          },
          expectedOutput:
            "ملخص تصريح خصوصية يطابق جمعًا فعليًا معلنًا بلا تتبع أو موقع.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بيان لا يجمع لا يسرب (Uncollected Data Cannot Leak)",
            en: "Tip: uncollected data cannot leak",
          },
          body: {
            ar: "أقوى حماية خصوصية قرار منتج لا يجمع بيانًا لا تحتاجه مهمة، قبل أي تشفير وتصريح.",
            en: "The strongest privacy protection is a product decision not collecting data a task does not need, before any encryption and declaration.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح خادم في حزمة تطبيق (Server Key in App Bundle)",
          en: "Mistake: server key in app bundle",
        },
        body: {
          ar: "حزمة توزع وتستخرج فيصبح مفتاح عامًا؛ أسرار خادم في خادم ورمز مستخدم قصير في Keychain فقط.",
          en: "A bundle ships and gets extracted, making the key public; server secrets on the server, short user token in Keychain only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بصمة تثبت هوية لخادم وحدها (Biometrics as Server Identity)",
          en: "Mistake: biometrics as server identity alone",
        },
        body: {
          ar: "بصمة تفتح قفلًا محليًا لاستخدام رمز محفوظ؛ خادم يتحقق رمزًا وجلسة وصلاحية كل طلب حساس.",
          en: "Biometrics open a local lock to use a stored token; the server verifies token, session, and authorization per sensitive request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصريح خصوصية تسويقي كاذب (False Privacy Declaration)",
          en: "Mistake: false privacy declaration",
        },
        body: {
          ar: "تصريح لا يطابق SDK وسلوكًا فعليًا رفض متجر وكسر ثقة؛ راجع مكتبات وبيانًا وسلوكًا معًا قبل إصدار.",
          en: "A declaration mismatching SDKs and actual behavior means store rejection and broken trust; review libraries, manifest, and behavior together before release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق أسرار تطبيق",
          en: "Exercise: an app secrets audit",
        },
        prompt: {
          ar: "ابحث في مشروع افتراضي عن رموز في كود وسجلات وإعدادات، وصنف كل سر مكانه الصحيح وإجراء إصلاحه وتدويره.",
          en: "Search a hypothetical project for tokens in code, logs, and settings; classify each secret's correct place and its fix and rotation action.",
        },
        requirements: {
          ar: ["سر مكشوف يدوّر فورًا لا ينقل فقط.", "مكان صحيح لكل صنف سر."],
          en: [
            "An exposed secret rotates immediately, not merely moves.",
            "A correct place per secret class.",
          ],
        },
        hint: {
          ar: "نقل سر مكشوف دون تدوير يبقي نسخة مسربة صالحة.",
          en: "Moving an exposed secret without rotation leaves a leaked copy valid.",
        },
        solution: {
          language: "text",
          code: "مفتاح خادم في كود: حذف من تطبيق وتدوير في خادم فورًا\nرمز جلسة في UserDefaults: نقل Keychain وإلغاء جلسة قديمة\nرمز في سجل تشخيص: تنقية سجلات وتدوير رمز متأثر\nكلمة مرور محفوظة: حذف نهائي وجلسة قابلة إلغاء بدلًا",
          explanation: {
            ar: "تدقيق يصلح مكانًا ويدوّر مكشوفًا فلا تبقى نسخة مسربة صالحة.",
            en: "An audit fixing placement and rotating exposed secrets so no leaked copy stays valid.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قفل ملاحظات ببصمة",
          en: "Exercise: a biometric notes lock",
        },
        prompt: {
          ar: "شاشة ملاحظات مقفلة تفتح ببصمة محلية وسبب واضح ومسار فشل وزر قفل يدوي وإخفاء في مبدل تطبيقات.",
          en: "A locked notes screen opening with local biometrics, clear reason, failure path, manual lock button, and app-switcher hiding.",
        },
        requirements: {
          ar: [
            "بصمة قفل محلي لا مصادقة خادم.",
            "فشل بصمة يبقي قفلًا برسالة واضحة.",
          ],
          en: [
            "Biometrics as local lock, not server authentication.",
            "Biometric failure keeps the lock with a clear message.",
          ],
        },
        hint: {
          ar: "حالة قفل واحدة تقود عرض محتوى أو شاشة قفل.",
          en: "One lock state drives content or lock screen display.",
        },
        solution: {
          language: "swift",
          code: 'struct LockedNotesView: View {\n    @State private var unlocked = false\n    @State private var message = "الملاحظات مقفلة"\n    var body: some View {\n        VStack(spacing: 16) {\n            Text(unlocked ? "ملاحظات خاصة" : message)\n            if unlocked {\n                Button("قفل الآن") { unlocked = false }\n            } else {\n                Button("افتح بالبصمة") {\n                    Task {\n                        unlocked = await unlockWithBiometrics()\n                        if !unlocked { message = "تعذر الفتح، حاول مجددًا" }\n                    }\n                }\n            }\n        }\n    }\n}',
          explanation: {
            ar: "قفل محلي ببصمة وفشل هادئ وقفل يدوي فوري.",
            en: "A local biometric lock with quiet failure and instant manual locking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نقل HTTPS بATS واستثناء غير مشفر تبرير نادر قوي فقط.",
      "أسرار جلسة Keychain ومفاتيح خادم لا تصل تطبيقًا أبدًا.",
      "بصمة قفل محلي وتسجيل Apple هوية وخادم يتحقق صلاحية.",
      "أذونات سياقية أقل وصول ووصف استخدام صادق واضح.",
      "بيان خصوصية وتصريح يطابقان سلوكًا فعليًا ومكتبات مدمجة.",
    ],
    takeawaysEn: [
      "HTTPS transport under ATS; unencrypted exception only with rare strong justification.",
      "Session secrets in Keychain; server keys never reach the app.",
      "Biometrics are a local lock, Sign in with Apple is identity, and the server verifies authorization.",
      "Contextual least-access permissions with honest clear usage descriptions.",
      "Privacy manifest and declaration match actual behavior and integrated libraries.",
    ],
    glossary: [
      {
        term: "أمان النقل (App Transport Security)",
        definition: {
          ar: "فرض نظام نقل HTTPS مشفر حديث.",
          en: "System enforcement of modern encrypted HTTPS transport.",
        },
      },
      {
        term: "سلسلة مفاتيح (Keychain)",
        definition: {
          ar: "مخزن نظام مشفر لأسرار صغيرة.",
          en: "Encrypted system store for small secrets.",
        },
      },
      {
        term: "بصمة محلية (Local Biometrics)",
        definition: {
          ar: "فتح قفل جهاز بوجه أو إصبع لا هوية خادم.",
          en: "Unlocking a device lock by face or finger, not server identity.",
        },
      },
      {
        term: "بيان خصوصية (Privacy Manifest)",
        definition: {
          ar: "إعلان بيانات تجمع وسببها وتتبع وواجهات حساسة.",
          en: "Declaration of data collected, reasons, tracking, and sensitive APIs.",
        },
      },
      {
        term: "تقليل بيانات (Data Minimization)",
        definition: {
          ar: "جمع أقل بيانات تكفي مهمة معلنة فقط.",
          en: "Collecting only the least data sufficient for a declared task.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import LocalAuthentication\n\nfunc unlockWithBiometrics() async -> Bool {\n    let context = LAContext()\n    var error: NSError?\n    guard context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error) else {\n        return false\n    }\n    return (try? await context.evaluatePolicy(\n        .deviceOwnerAuthenticationWithBiometrics,\n        localizedReason: "افتح ملاحظاتك الخاصة"\n    )) ?? false\n}',
    quiz: [
      {
        questionAr:
          "مفتاح خادم مضمّن في تطبيق لتسهيل طلبات مباشرة. الحكم الأمني؟",
        questionEn:
          "A server key embedded in the app to ease direct requests. Security judgment?",
        optionsAr: [
          "آمن إن أخفي بتشويش اسم",
          "آمن إن كان طويلًا",
          "سر يوزع ويستخرج؛ مكانه خادم ورمز مستخدم قصير Keychain فقط",
          "يحتاج لون كود مختلفًا فقط",
        ],
        optionsEn: [
          "Safe if name-obfuscated",
          "Safe if long",
          "A secret that ships and gets extracted; its place is the server, with only a short user token in Keychain",
          "It only needs different code color",
        ],
        answer: 2,
        explanationAr: "حزمة موزعة ليست خزنة أسرار مهما أخفي سر داخلها.",
        explanationEn:
          "A distributed bundle is not a secret vault however hidden a secret inside it.",
      },
      {
        questionAr:
          "بصمة ناجحة تعامل كإثبات هوية لخادم دون تحقق جلسة. خطأ حدود؟",
        questionEn:
          "Successful biometrics treated as identity proof to a server without session verification. Boundary error?",
        optionsAr: [
          "بصمة أقوى من كل خادم",
          "خادم لا يتحقق أبدًا",
          "رمز لا يحتاج انتهاء",
          "بصمة قفل محلي لاستخدام رمز وخادم يتحقق رمزًا وصلاحية",
        ],
        optionsEn: [
          "Biometrics are stronger than any server",
          "Servers never verify",
          "Tokens need no expiry",
          "Biometrics are a local lock to use a token; the server verifies token and authorization",
        ],
        answer: 3,
        explanationAr:
          "قفل جهاز محلي ومصادقة خادم طبقتان مختلفتان لا تستبدل إحداهما أخرى.",
        explanationEn:
          "Local device lock and server authentication are different layers, neither replacing the other.",
      },
      {
        questionAr:
          "SDK تحليلات يجمع موقعًا دقيقًا وتصريح متجر يقول لا موقع. النتيجة المتوقعة؟",
        questionEn:
          "An analytics SDK collects precise location while the store declaration says no location. Expected result?",
        optionsAr: [
          "رفض مراجعة وكسر ثقة؛ بيان وسلوك ومكتبات تراجع معًا قبل إصدار",
          "لا أحد يفحص مكتبات",
          "تصريح تسويقي يكفي",
          "موقع SDK لا يحسب جمعًا",
        ],
        optionsEn: [
          "Review rejection and broken trust; manifest, behavior, and libraries are reviewed together before release",
          "Nobody checks libraries",
          "Marketing declaration suffices",
          "SDK location does not count as collection",
        ],
        answer: 0,
        explanationAr:
          "مسؤولية بيانات مكتبة مدمجة على تطبيق يدمجها أمام مستخدم ومتجر.",
        explanationEn:
          "Responsibility for an integrated library's data falls on the integrating app before user and store.",
      },
      {
        questionAr:
          "تطبيق محتوى عام يجبر تسجيلًا ويجمع موقعًا دقيقًا بلا مهمة. أقوى حماية خصوصية؟",
        questionEn:
          "A public-content app forces registration and collects precise location without a task. Strongest privacy protection?",
        optionsAr: [
          "تشفير موقع زائد فقط",
          "تقليل بيانات: ضيف بلا تسجيل ولا موقع لا تحتاجه مهمة",
          "تصريح أطول",
          "إذن موقع أبكر",
        ],
        optionsEn: [
          "Only encrypting excess location",
          "Data minimization: guest without registration and no location a task does not need",
          "A longer declaration",
          "Earlier location permission",
        ],
        answer: 1,
        explanationAr: "بيان لا يجمع أصلًا لا يسرب ولا يحتاج حماية أو تبريرًا.",
        explanationEn:
          "Data never collected cannot leak and needs neither protection nor justification.",
      },
    ],
  },
  {
    slug: "ios-performance-instruments-optimization",
    titleAr:
      "أداء iOS وأدوات Instruments وتحسينه (Performance & Instruments): قياس قبل تخمين",
    titleEn:
      "iOS performance, Instruments, and optimization: measure before guessing",
    summaryAr:
      "تطبيق سريع شعوريًا وفعليًا: إقلاع بارد سريع، وتمرير قائمة سلس بهويات ثابتة وصور مضبوطة، وذاكرة بلا تسرب دورات احتفاظ، وقياس Instruments بملفات زمن وذاكرة وتعليق، وتحسين مبني على دليل قياس لا تخمين، حتى يصمد تطبيق على أجهزة قديمة وبيانات كبيرة.",
    summaryEn:
      "An app fast in feeling and fact: fast cold launch, smooth list scrolling with stable identities and controlled images, memory without retain-cycle leaks, Instruments measurement of time, memory, and hangs, and optimization built on measurement evidence, not guessing—so the app holds up on old devices and large data.",
    duration: "100 دقيقة",
    source:
      "https://developer.apple.com/documentation/xcode/improving-your-app-s-performance",
    prerequisitesAr: [
      "الدروس السابقة: قوائم وصور وتزامن ونماذج عرض وحالة.",
      "قياس أداء حقيقي على جهاز قديم نسبيًا لا محاكي سريع فقط.",
    ],
    prerequisitesEn: [
      "Previous lessons: lists, images, concurrency, view models, and state.",
      "Real performance measurement on a relatively old device, not only a fast Simulator.",
    ],
    objectivesAr: [
      "قياس إقلاع وتمرير وذاكرة بأدوات Instruments قبل تحسين.",
      "تشخيص إعادة رسم زائدة وهوية قائمة غير مستقرة.",
      "ضبط صور قائمة حجمًا وتخزينًا وإلغاء جلب خارج شاشة.",
      "اكتشاف دورة احتفاظ تسرب ذاكرة وإصلاح مرجع ضعيف.",
      "تحسين واحد مبني على قياس قبل وبعد موثق.",
    ],
    objectivesEn: [
      "Measure launch, scrolling, and memory with Instruments before optimizing.",
      "Diagnose excess redraws and unstable list identity.",
      "Control list images by size, caching, and off-screen fetch cancellation.",
      "Discover a retain-cycle memory leak and fix with a weak reference.",
      "One optimization built on documented before-and-after measurement.",
    ],
    explanationAr: [
      "أداء يبدأ قياسًا لا تخمينًا: Instruments ملفات زمن معالج وذاكرة وتعليق وشبكة وطاقة على جهاز حقيقي بسيناريو معلن. إقلاع بارد يقاس حتى أول شاشة تفاعلية، وتمرير قائمة بمعدل إطارات وتعليقات، وذاكرة بنمو عبر تكرار مهمة. تحسين بلا قياس قبل وبعد ادعاء لا هندسة.",
      "SwiftUI أداء بهوية وحالة دقيقة: معرّفات ثابتة تمنع إعادة بناء صفوف، و@Observable بتتبع دقيق يرسم قارئي خاصية متغيرة فقط، وعروض صغيرة تعزل إعادة رسم. حساب ثقيل في body يعاد مع كل رسم؛ انقله نموذجًا أو ذاكرة محسوبة. قائمة كسولة تبني صفوفًا ظاهرة لا آلافًا مخفية.",
      "صور قائمة أكبر متهم تمرير: فك ترميز ضخم لصورة مصغرة، وجلب بلا تخزين مؤقت، وعمل لا يلغى عند خروج صف. حجم عرض مضبوط وتخزين ذاكرة وقرص وإلغاء مهمة صف ونائب ثابت إطار تجعل تمريرًا سلسًا. شبكة وبيانات كبيرة بصفحات لا دفعة واحدة تجمد فك ترميزها.",
      "ذاكرة تتسرب بدورات احتفاظ: إغلاق يلتقط صنفًا بقوة وصنف يملك إغلاقًا فلا يحرر أيهما. مرجع ضعيف weak في قائمة التقاط أو تفويض ضعيف يكسر دورة. رسم ذاكرة Instruments وفحص تسرب يريان نموًا عبر تكرار فتح شاشة وإغلاقها؛ ذاكرة لا تعود خط أساس تسرب محتمل.",
    ],
    explanationEn: [
      "Performance starts with measurement, not guessing: Instruments profiles CPU time, memory, hangs, network, and energy on a real device with a declared scenario. Cold launch measures to first interactive screen, list scrolling by frame rate and hangs, and memory by growth across repeated tasks. Optimization without before-and-after measurement is a claim, not engineering.",
      "SwiftUI performance comes from identity and precise state: stable identifiers prevent row rebuilding, @Observable precise tracking redraws only changed-property readers, and small views isolate redraws. Heavy calculation in body repeats every render; move it to a model or computed cache. A lazy list builds visible rows, not thousands hidden.",
      "List images are scrolling's biggest suspect: huge decoding for a thumbnail, fetching without caching, and work never cancelled when a row leaves. Controlled display size, memory and disk caching, row-task cancellation, and a fixed-frame placeholder make scrolling smooth. Network and large data paginate rather than one batch freezing its decoding.",
      "Memory leaks through retain cycles: a closure strongly captures a class and the class owns the closure, so neither frees. A weak reference in a capture list or weak delegate breaks the cycle. Instruments memory graph and leak checking show growth across repeated screen open and close; memory never returning to baseline signals a likely leak.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة كسولة بصفوف صغيرة وهويات ثابتة تمر بسلاسة.",
            "شرح سطرًا سطرًا: (1) يعرف عرض قائمة سلسة. (2) ألف عنصر أعداد ثابتة للتجربة. (3) body يصف تمريرًا. (4) ScrollView حاوية تمرير عمودي لمحتوى طويل. (5) LazyVStack عمود كسول يبني صفوفًا ظاهرة عند اقترابها فقط. (6) ForEach بهوية عدد ثابتة لكل عنصر فلا إعادة بناء عشوائية. (7) نص عنصر بسيط صغير مسؤولية صف واحدة. (8) إطار بعرض كامل ومحاذاة بداية ثابتة تخطيط. (9) يغلق ForEach. (10) يغلق عمود كسول. (11) حشوة حول قائمة. (12) يغلق تمرير. (13) يغلق body. (14) يغلق عرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A lazy list with small rows and stable identities scrolling smoothly.",
            "Line by line: (1) Defines a smooth-list view. (2) One thousand fixed number elements for the experiment. (3) body describes scrolling. (4) ScrollView, a vertical scrolling container for long content. (5) LazyVStack, a lazy column building rows only as they approach visibility. (6) ForEach with stable number identity per element, no random rebuilding. (7) Simple element text, one small row responsibility. (8) A full-width frame with leading alignment, stable layout. (9) Closes ForEach. (10) Closes the lazy column. (11) Padding around the list. (12) Closes scrolling. (13) Closes body. (14) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct SmoothListView: View {\n    let items = Array(1...1000)\n    var body: some View {\n        ScrollView {\n            LazyVStack(alignment: .leading, spacing: 12) {\n                ForEach(items, id: \\.self) { item in\n                    Text("عنصر \\(item)")\n                        .frame(maxWidth: .infinity, alignment: .leading)\n                }\n            }\n            .padding()\n        }\n    }\n}',
          explanation: {
            ar: "كسول وهوية ثابتة وصف صغير: أساس تمرير سلس قبل أي تحسين معقد.",
            en: "Lazy, stable identity, and small rows: the foundation of smooth scrolling before complex optimization.",
          },
          expectedOutput:
            "ألف عنصر بتمرير سلس لأن صفوفًا ظاهرة فقط تبنى عند حاجة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "قياس Instruments بسيناريو معلن (Instruments with Declared Scenario)",
          en: "Instruments measurement with a declared scenario",
        },
        paragraphs: {
          ar: [
            "سيناريو قياس معلن: إقلاع بارد لشاشة مهام، تمرير قائمة ألف عنصر بصور، فتح تفاصيل وإغلاقها عشر مرات. ملف زمن يري أثقل دوال، وذاكرة ترى نموًا لا يعود، وتعليق يري حجز خيط رئيسي. جهاز قديم وبيانات كبيرة واقع لا محاكي فارغ سريع.",
            "تحسين واحد كل مرة وقياس قبل وبعد بنفس سيناريو وجهاز. تغييرات متعددة معًا تخفي أيها نفع وأيها ضر. نتيجة موثقة برقم وسيناريو تبرر تعقيد تحسين أو ترفضه.",
          ],
          en: [
            "A declared measurement scenario: cold launch to a task screen, scrolling a thousand-item image list, opening and closing details ten times. A time profile shows heaviest functions, memory shows growth never returning, and hangs show main-thread blocking. An old device and large data are reality, not a fast empty Simulator.",
            "One optimization at a time with before-and-after measurement on the same scenario and device. Multiple changes together hide which helped and which harmed. A documented number and scenario justify an optimization's complexity or reject it.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct LaunchWork {\n    static func prepareFirstScreen() -> [String] {\n        // عمل خفيف فقط قبل أول شاشة: بيانات محلية صغيرة\n        ["قراءة", "تمرين", "مراجعة"]\n    }\n}\n// شبكة وصور كبيرة ومزامنة كاملة تؤجل لبعد أول شاشة تفاعلية',
          explanation: {
            ar: "أول شاشة سريعة بعمل ضروري فقط وثقيل مؤجل لا محذوف.",
            en: "A fast first screen with only necessary work; heavy work deferred, not deleted.",
          },
          expectedOutput:
            "إقلاع يعرض شاشة تفاعلية بعمل خفيف ويؤجل ثقيلًا لبعدها.",
        },
        table: {
          title: {
            ar: "قرار: أي متهم أداء أفحص أولًا؟ (Performance Suspects)",
            en: "Decision: which performance suspect do I check first?",
          },
          headers: {
            ar: ["العرض", "متهم أول", "قياس"],
            en: ["Symptom", "First suspect", "Measurement"],
          },
          rows: [
            {
              cellsAr: [
                "إقلاع بطيء",
                "عمل ثقيل قبل أول شاشة ومكتبات كثيرة",
                "زمن حتى شاشة تفاعلية على جهاز قديم",
              ],
              cellsEn: [
                "Slow launch",
                "Heavy work before first screen and many libraries",
                "Time to interactive screen on an old device",
              ],
            },
            {
              cellsAr: [
                "تمرير متقطع",
                "صور ضخمة بلا تخزين وحساب في body",
                "إطارات وتعليقات أثناء تمرير معلن",
              ],
              cellsEn: [
                "Stuttering scroll",
                "Huge uncached images and calculation in body",
                "Frames and hangs during declared scrolling",
              ],
            },
            {
              cellsAr: [
                "ذاكرة تنمو",
                "دورة احتفاظ أو مخزن بلا حد",
                "نمو عبر تكرار فتح وإغلاق شاشة",
              ],
              cellsEn: [
                "Growing memory",
                "Retain cycle or unbounded cache",
                "Growth across repeated screen open and close",
              ],
            },
            {
              cellsAr: [
                "بطارية تستنزف",
                "موقع دائم ومؤقتات وشبكة متكررة",
                "طاقة بسيناريو استخدام واقعي",
              ],
              cellsEn: [
                "Draining battery",
                "Always location, timers, repeated network",
                "Energy in a realistic usage scenario",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا قياس تخمين (Optimization Without Measurement)",
            en: "Warning: optimization without measurement is guessing",
          },
          body: {
            ar: "كود أسرع شعوريًا قد يعقد ويبطئ فعليًا؛ سيناريو وجهاز ورقم قبل وبعد شرط قبول تحسين.",
            en: "Code feeling faster may complicate and actually slow; scenario, device, and before-and-after numbers condition accepting an optimization.",
          },
        },
      },
      {
        title: {
          ar: "دورة احتفاظ ومرجع ضعيف (Retain Cycle and Weak Reference)",
          en: "Retain cycle and weak reference",
        },
        paragraphs: {
          ar: [
            "نموذج عرض يملك إغلاق تحديث يلتقطه بقوة فيحتفظ كل منهما بالآخر فلا يموت نموذج بعد إغلاق شاشة وتتراكم نسخ وذاكرة. قائمة التقاط weak self تكسر دورة مع فحص غياب ذات عند تنفيذ. تفويض delegate ضعيف دائمًا تقريبًا لأن مالكًا أعلى يملك مفوضًا.",
            "رسم ذاكرة يري كائنات حية بعد إغلاق شاشة ومسارات احتفاظها، فيحدد إغلاقًا أو تفويضًا قويًا سببًا. إصلاح مرجع واحد وإعادة سيناريو تكرار يثبت عودة ذاكرة لخط أساس.",
          ],
          en: [
            "A view model owns an update closure capturing it strongly, so each retains the other and the model never dies after screen closure; copies and memory accumulate. A weak self capture list breaks the cycle, checking self absence at execution. Delegates are almost always weak because a higher owner owns the delegate.",
            "The memory graph shows objects alive after screen closure and their retain paths, identifying a closure or strong delegate as cause. Fixing one reference and rerunning the repetition scenario proves memory returns to baseline.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'final class DetailViewModel {\n    var onUpdate: (() -> Void)?\n    var title = "تفاصيل"\n    func bind() {\n        onUpdate = { [weak self] in\n            guard let self else { return }\n            print(self.title)\n        }\n    }\n    deinit { print("حرر نموذج تفاصيل") }\n}',
          explanation: {
            ar: "قائمة التقاط ضعيفة تكسر دورة احتفاظ بين نموذج وإغلاقه.",
            en: "A weak capture list breaking the retain cycle between a model and its closure.",
          },
          expectedOutput:
            "إغلاق بمرجع ضعيف لا يمنع تحرير نموذج عند إغلاق شاشته فيطبع مدمره.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جهاز قديم وبيانات كبيرة في قياس (Old Device and Large Data)",
            en: "Tip: old device and large data in measurement",
          },
          body: {
            ar: "محاكي سريع بقائمة فارغة يخفي كل متهم أداء؛ قياس واقعي بأقدم جهاز مدعوم وبيانات مستخدم ثقيل.",
            en: "A fast Simulator with an empty list hides every performance suspect; realistic measurement uses the oldest supported device and heavy-user data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب ثقيل في body (Heavy Calculation in body)",
          en: "Mistake: heavy calculation in body",
        },
        body: {
          ar: "وصف عرض يعاد قراءته كثيرًا فيكرر حسابًا ثقيلًا؛ انقله نموذجًا أو نتيجة محسوبة مخزنة بتغير مصدر.",
          en: "View description re-reads often, repeating heavy calculation; move it to a model or cached computed result keyed by source change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صور قائمة بلا تخزين أو إلغاء (List Images Without Cache or Cancellation)",
          en: "Mistake: list images without cache or cancellation",
        },
        body: {
          ar: "جلب وفك ضخم متكرر عند تمرير يقطع إطارات؛ حجم مضبوط وتخزين وإلغاء صف خارج شاشة.",
          en: "Repeated huge fetch and decode during scrolling cuts frames; controlled size, caching, and off-screen row cancellation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إغلاق يلتقط ذاتًا بقوة دائمًا (Closure Always Capturing Self Strongly)",
          en: "Mistake: closure always capturing self strongly",
        },
        body: {
          ar: "نموذج يملك إغلاقًا يلتقطه بقوة دورة تسرب ذاكرة؛ مرجع ضعيف عند ملكية دائرية محتملة وفحص تحرير.",
          en: "A model owning a closure capturing it strongly is a memory-leak cycle; weak reference on possible circular ownership and release checking.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قياس تمرير قبل وبعد",
          en: "Exercise: scroll measurement before and after",
        },
        prompt: {
          ar: "قائمة صور ألف عنصر بلا تخزين تقاس إطاراتها، ثم تخزين وحجم مضبوط وإلغاء صف وتقاس بنفس سيناريو وجهاز وتوثق أرقام.",
          en: "A thousand-image list without caching measured for frames, then caching, controlled size, and row cancellation measured on the same scenario and device with documented numbers.",
        },
        requirements: {
          ar: [
            "سيناريو وجهاز ثابتان قبل وبعد.",
            "تحسين واحد أو حزمة معلنة بقياس.",
          ],
          en: [
            "Fixed scenario and device before and after.",
            "One optimization or a declared bundle, measured.",
          ],
        },
        hint: {
          ar: "وثق تعليقات وإطارات لا انطباع سرعة فقط.",
          en: "Document hangs and frames, not only speed impression.",
        },
        solution: {
          language: "text",
          code: "قبل: تمرير 1000 صورة، تعليقات متكررة وإعادة جلب عند عودة صف\nتحسين: تخزين ذاكرة وقرص وحجم عرض مضبوط وإلغاء جلب خارج شاشة\nبعد: نفس جهاز وسيناريو، تعليقات أقل وإطارات أثبت برقم موثق\nقرار: قبول تعقيد تخزين لأنه مثبت بقياس لا انطباع",
          explanation: {
            ar: "قياس قبل وبعد يبرر تعقيد تحسين أو يرفضه بدليل.",
            en: "Before-and-after measurement justifies optimization complexity or rejects it with evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كسر دورة احتفاظ",
          en: "Exercise: breaking a retain cycle",
        },
        prompt: {
          ar: "نموذج شاشة يملك إغلاق تحديث يلتقطه بقوة ويفحص تحريره بعد إغلاق، ثم مرجع ضعيف ويثبت مدمرًا يعمل.",
          en: "A screen model owning an update closure capturing it strongly, checking release after closure, then a weak reference proving the deinitializer runs.",
        },
        requirements: {
          ar: [
            "سيناريو فتح وإغلاق متكرر لذاكرة.",
            "مرجع ضعيف في قائمة التقاط.",
          ],
          en: [
            "Repeated open-close memory scenario.",
            "A weak reference in the capture list.",
          ],
        },
        hint: {
          ar: "مدمر يطبع عند تحرير فيثبت كسر دورة عمليًا.",
          en: "A deinitializer printing on release proves the cycle break practically.",
        },
        solution: {
          language: "swift",
          code: 'final class ScreenModel {\n    var refresh: (() -> Void)?\n    var count = 0\n    func bind() {\n        refresh = { [weak self] in\n            guard let self else { return }\n            self.count += 1\n        }\n    }\n    deinit { print("حررت شاشة وذاكرتها") }\n}\nvar model: ScreenModel? = ScreenModel()\nmodel?.bind()\nmodel = nil',
          explanation: {
            ar: "مرجع ضعيف يحرر نموذجًا عند إسقاط مالكه فيعمل مدمره فورًا.",
            en: "A weak reference frees the model when its owner drops it, running its deinitializer immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس Instruments بسيناريو وجهاز قبل أي تحسين وتخمين.",
      "هوية ثابتة وحالة دقيقة وعروض صغيرة أساس رسم سلس.",
      "صور قائمة بحجم وتخزين وإلغاء خارج شاشة تمرر بسلاسة.",
      "دورة احتفاظ تكسر بمرجع ضعيف ويثبت تحرير بتكرار سيناريو.",
      "تحسين واحد برقم قبل وبعد يبرر تعقيده أو يرفضه.",
    ],
    takeawaysEn: [
      "Instruments measurement with scenario and device before any optimization or guessing.",
      "Stable identity, precise state, and small views ground smooth rendering.",
      "List images with size, caching, and off-screen cancellation scroll smoothly.",
      "A retain cycle breaks with a weak reference, proven by repeated-scenario release.",
      "One optimization with before-and-after numbers justifies its complexity or rejects it.",
    ],
    glossary: [
      {
        term: "أدوات قياس (Instruments)",
        definition: {
          ar: "أدوات Xcode لزمن وذاكرة وتعليق وطاقة.",
          en: "Xcode tools for time, memory, hangs, and energy.",
        },
      },
      {
        term: "إقلاع بارد (Cold Launch)",
        definition: {
          ar: "بدء تطبيق من عملية ميتة حتى شاشة تفاعلية.",
          en: "Starting an app from a dead process to an interactive screen.",
        },
      },
      {
        term: "تعليق (Hang)",
        definition: {
          ar: "حجز خيط رئيسي يوقف استجابة واجهة مؤقتًا.",
          en: "Main-thread blocking temporarily stopping interface response.",
        },
      },
      {
        term: "دورة احتفاظ (Retain Cycle)",
        definition: {
          ar: "كائنات تحتفظ ببعضها فلا تحرر ذاكرتها.",
          en: "Objects retaining each other so their memory never frees.",
        },
      },
      {
        term: "مرجع ضعيف (Weak Reference)",
        definition: {
          ar: "مرجع لا يبقي كائنًا حيًا ويصبح غائبًا عند تحريره.",
          en: "A reference not keeping an object alive, becoming absent on release.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct SmoothListView: View {\n    let items = Array(1...1000)\n    var body: some View {\n        ScrollView {\n            LazyVStack(alignment: .leading, spacing: 12) {\n                ForEach(items, id: \\.self) { item in\n                    Text("عنصر \\(item)")\n                        .frame(maxWidth: .infinity, alignment: .leading)\n                }\n            }\n            .padding()\n        }\n    }\n}',
    quiz: [
      {
        questionAr:
          "تمرير قائمة صور يتقطع ومحاكي سريع بقائمة فارغة لا يظهر مشكلة. قياس صحيح؟",
        questionEn:
          "Image-list scrolling stutters while a fast Simulator with an empty list shows no problem. Correct measurement?",
        optionsAr: [
          "محاكي أسرع",
          "قائمة أصغر للقياس",
          "انطباع مطور وحده",
          "جهاز قديم مدعوم وبيانات كبيرة وسيناريو تمرير معلن بـInstruments",
        ],
        optionsEn: [
          "A faster Simulator",
          "A smaller list for measurement",
          "Developer impression alone",
          "Oldest supported device, large data, and a declared scrolling scenario in Instruments",
        ],
        answer: 3,
        explanationAr:
          "قياس واقعي بأسوأ جهاز وبيانات مدعومة يكشف متهم أداء حقيقيًا.",
        explanationEn:
          "Realistic measurement on the worst supported device and data reveals the true performance suspect.",
      },
      {
        questionAr:
          "ذاكرة تنمو كل فتح شاشة تفاصيل وإغلاقها ولا تعود. متهم أول؟",
        questionEn:
          "Memory grows on every detail-screen open and close, never returning. First suspect?",
        optionsAr: [
          "دورة احتفاظ إغلاق أو تفويض قوي يمنع تحرير نموذج",
          "شاشة كبيرة بصريًا فقط",
          "خط ضخم",
          "لون داكن",
        ],
        optionsEn: [
          "A retain cycle from a closure or strong delegate preventing model release",
          "Merely a visually large screen",
          "Huge text",
          "Dark color",
        ],
        answer: 0,
        explanationAr:
          "نمو عبر تكرار بلا عودة خط أساس علامة تسرب احتفاظ كلاسيكية.",
        explanationEn:
          "Growth across repetition without baseline return is the classic retain-leak sign.",
      },
      {
        questionAr: "تحسين معقد يدعى أسرع بلا رقم قبل وبعد. قبول هندسي؟",
        questionEn:
          "A complex optimization claimed faster with no before-and-after number. Engineering acceptance?",
        optionsAr: [
          "قبول بانطباع كاتب كود",
          "رفض حتى قياس سيناريو وجهاز ثابتين يبرر تعقيدًا",
          "قبول إن كان كودًا أقصر",
          "قبول إن عمل مرة",
        ],
        optionsEn: [
          "Accept on code author's impression",
          "Reject until fixed scenario and device measurement justifies complexity",
          "Accept if code is shorter",
          "Accept if it worked once",
        ],
        answer: 1,
        explanationAr: "تعقيد تحسين ثمن يدفع بدليل قياس لا ادعاء سرعة.",
        explanationEn:
          "Optimization complexity is a cost paid with measurement evidence, not speed claims.",
      },
      {
        questionAr:
          "حساب فرز ألف عنصر داخل body يعاد مع كل رسم فيقطع تمريرًا. الإصلاح؟",
        questionEn:
          "Sorting a thousand elements inside body repeats every render, cutting scrolling. The fix?",
        optionsAr: [
          "فرز أسرع داخل body نفسه",
          "إخفاء قائمة",
          "نقل حساب لنموذج أو نتيجة محسوبة تتغير بتغير مصدر فقط",
          "خط أصغر",
        ],
        optionsEn: [
          "Faster sorting inside body itself",
          "Hiding the list",
          "Move calculation to a model or computed result changing only with source",
          "Smaller font",
        ],
        answer: 2,
        explanationAr:
          "وصف عرض خفيف وحساب ثقيل عند تغير بيانات لا كل إطار رسم.",
        explanationEn:
          "Light view description and heavy calculation on data change, not every render frame.",
      },
    ],
  },
];
