import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * UI/UX Design lesson simulations: one interactive per lesson,
 * keyed by `${courseSlug}/${lessonSlug}` like the main registry.
 */
export const uiUxInteractives: Record<string, LessonInteractive> = {
  "ui-ux-design/ui-vs-ux-design-thinking": {
    title: {
      ar: "محاكاة: رحلة مستخدم من الحاجة إلى العودة (User Journey Simulation)",
      en: "Simulation: a user journey from need to return",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع مستخدمًا يشتري هدية: كل محطة لحظة تجربة، وانقر أي محطة لترى دور الواجهة فيها وما قد يفسدها.",
      en: "Play the simulation and follow a user buying a gift: each station is an experience moment; click any station to see the UI's role and what could ruin it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحاجة (Need)",
          en: "Need",
        },
        role: {
          ar: "لماذا جاء؟",
          en: "Why did they come?",
        },
        detail: {
          ar: "يصل المستخدم بهدف: هدية لصديق قبل الجمعة. التجربة تبدأ قبل فتح التطبيق: سمعة وإعلان وتوقع.",
          en: "The user arrives with a goal: a gift for a friend by Friday. Experience starts before opening the app: reputation, ads, expectation.",
        },
        examples: ["Goal", "Context", "Expectation"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الاكتشاف (Discover)",
          en: "Discover",
        },
        role: {
          ar: "هل يجد ما يريد؟",
          en: "Can they find it?",
        },
        detail: {
          ar: "بحث وتصنيفات وفلاتر. واجهة واضحة التسلسل تجعل الاكتشاف ثواني؛ فوضى بصرية تجعله مغادرة.",
          en: "Search, categories, filters. Clear hierarchy makes discovery seconds; visual chaos makes it an exit.",
        },
        examples: ["Search", "Filters", "Categories"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "القرار (Decide)",
          en: "Decide",
        },
        role: {
          ar: "هل يثق؟",
          en: "Do they trust?",
        },
        detail: {
          ar: "صور ومراجعات وسعر نهائي شامل الشحن. مفاجأة رسوم عند الدفع أشهر قاتل للثقة والتحويل.",
          en: "Photos, reviews, final price including shipping. Surprise fees at checkout are the famous killer of trust and conversion.",
        },
        examples: ["Reviews", "Total price", "Returns"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإنجاز (Complete)",
          en: "Complete",
        },
        role: {
          ar: "هل أتمّ بسهولة؟",
          en: "Did they finish easily?",
        },
        detail: {
          ar: "دفع بخطوات قليلة وتأكيد واضح برقم طلب وموعد توصيل. هنا تتحول التجربة إلى ذكرى.",
          en: "Few-step payment and clear confirmation with order number and delivery date. Here experience becomes memory.",
        },
        examples: ["Checkout", "Confirmation", "Tracking"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "العودة (Return)",
          en: "Return",
        },
        role: {
          ar: "هل يرجع؟",
          en: "Will they return?",
        },
        detail: {
          ar: "تتبع صادق وتوصيل في الموعد ودعم سريع عند المشكلة. العودة والترشيح ثمرة التجربة كلها لا الواجهة وحدها.",
          en: "Honest tracking, on-time delivery, fast support when problems arise. Return and recommendation are the fruit of the whole experience, not UI alone.",
        },
        examples: ["Tracking", "Support", "Loyalty"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحاجة (Need)",
          en: "1 · Need",
        },
        body: {
          ar: "يدخل المستخدم بهدف وسياق وضغط وقت؛ كل شاشة بعدها تُقاس ضد هذا الهدف.",
          en: "The user enters with a goal, context, and time pressure; every later screen is judged against that goal.",
        },
        nodeIndex: 0,
        payload: "Goal: gift by Friday →",
      },
      {
        title: {
          ar: "2 · الاكتشاف (Discover)",
          en: "2 · Discover",
        },
        body: {
          ar: "يبحث ويفلتر؛ كل نتيجة غير ذات صلة تستهلك صبره المحدود.",
          en: "They search and filter; every irrelevant result spends their limited patience.",
        },
        nodeIndex: 1,
        payload: "Search → 12 results",
      },
      {
        title: {
          ar: "3 · القرار (Decide)",
          en: "3 · Decide",
        },
        body: {
          ar: "يقارن ويتحقق من السعر الكلي وسياسة الإرجاع قبل الالتزام.",
          en: "They compare and verify total price and return policy before committing.",
        },
        nodeIndex: 2,
        payload: "Price incl. shipping ✓",
      },
      {
        title: {
          ar: "4 · الإنجاز (Complete)",
          en: "4 · Complete",
        },
        body: {
          ar: "يدفع ويتلقى تأكيدًا فوريًا يطمئنه أن الهدية ستصل في موعدها.",
          en: "They pay and get instant confirmation the gift arrives on time.",
        },
        nodeIndex: 3,
        payload: "Order #1234 placed ✓",
      },
      {
        title: {
          ar: "5 · العودة (Return)",
          en: "5 · Return",
        },
        body: {
          ar: "تصل الهدية في موعدها؛ يرشح المتجر لصديقه ويعود عند الحاجة التالية.",
          en: "The gift arrives on time; they recommend the store and return next need.",
        },
        nodeIndex: 4,
        payload: "Delivered · ★★★★★",
      },
    ],
  },
  "ui-ux-design/user-research-interviews-surveys": {
    title: {
      ar: "محاكاة: رحلة بحث من السؤال إلى الرؤية (Research Simulation)",
      en: "Simulation: a research journey from question to insight",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع دراسة هجر الدفع: كل محطة خطوة بحث، وانقر أي محطة لترى مخرجها وخطأها الشهير.",
      en: "Play the simulation and follow a checkout-abandonment study: each station is a research step; click any station for its output and famous mistake.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "السؤال (Question)",
          en: "Question",
        },
        role: {
          ar: "ما القرار؟",
          en: "What decision?",
        },
        detail: {
          ar: "سؤال بحثي مربوط بقرار: لماذا يهجر الجدد الدفع، لنقرر إعادة تصميمه أم لا. سؤال بلا قرار فضول مكلف.",
          en: "A research question tied to a decision: why newcomers abandon checkout, to decide on redesign. A question without a decision is expensive curiosity.",
        },
        examples: ["Decision", "Scope", "Hypothesis"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "التجنيد (Recruit)",
          en: "Recruit",
        },
        role: {
          ar: "من يمثل؟",
          en: "Who represents?",
        },
        detail: {
          ar: "مشاركون بسلوك فعلي: هجروا دفعًا في آخر أسبوعين، لا أصدقاء الفريق ولا عشاق المنتج.",
          en: "Participants with real behavior: abandoned checkout in the last two weeks, not team friends or product fans.",
        },
        examples: ["Screener", "Segment", "Consent"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الجمع (Collect)",
          en: "Collect",
        },
        role: {
          ar: "ماذا حدث فعلًا؟",
          en: "What actually happened?",
        },
        detail: {
          ar: "مقابلات عن آخر هجر، وتحليلات قمع تحدد الخطوة النازفة. قول وفعل معًا.",
          en: "Interviews about the last abandonment, plus funnel analytics locating the bleeding step. Say and do together.",
        },
        examples: ["Interviews", "Funnel", "Quotes"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "التحليل (Analyze)",
          en: "Analyze",
        },
        role: {
          ar: "ما النمط؟",
          en: "What is the pattern?",
        },
        detail: {
          ar: "ترميز الاقتباسات وتجميعها موضوعات: رسوم مفاجئة، إجبار حساب، بطء. الشدة قبل التكرار.",
          en: "Coding quotes into themes: surprise fees, forced account, slowness. Severity before frequency.",
        },
        examples: ["Coding", "Themes", "Severity"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الرؤية (Insight)",
          en: "Insight",
        },
        role: {
          ar: "ما القرار الآن؟",
          en: "What decision now?",
        },
        detail: {
          ar: "رؤية قابلة للتصميم: إظهار السعر النهائي مبكرًا وخيار ضيف، ثم قياس الهجر قبل وبعد.",
          en: "A designable insight: show final price early and offer guest checkout, then measure abandonment before/after.",
        },
        examples: ["Recommendation", "Metric", "Retest"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السؤال (Question)",
          en: "1 · Question",
        },
        body: {
          ar: "يُصاغ السؤال والفرضية قبل أي جمع بيانات.",
          en: "Question and hypothesis are framed before any data collection.",
        },
        nodeIndex: 0,
        payload: "RQ: why abandon? →",
      },
      {
        title: {
          ar: "2 · التجنيد (Recruit)",
          en: "2 · Recruit",
        },
        body: {
          ar: "يُفرز المرشحون بسلوكهم وتؤخذ موافقتهم المستنيرة.",
          en: "Candidates are screened by behavior and give informed consent.",
        },
        nodeIndex: 1,
        payload: "6 participants ✓",
      },
      {
        title: {
          ar: "3 · الجمع (Collect)",
          en: "3 · Collect",
        },
        body: {
          ar: "تُجمع القصص والأرقام في الأسبوع نفسه للمقارنة.",
          en: "Stories and numbers are collected the same week for comparison.",
        },
        nodeIndex: 2,
        payload: "Funnel: -40% at fees",
      },
      {
        title: {
          ar: "4 · التحليل (Analyze)",
          en: "4 · Analyze",
        },
        body: {
          ar: "تظهر الرسوم المفاجئة في 5 من 6 مقابلات وبأشد إحباط.",
          en: "Surprise fees appear in 5 of 6 interviews with peak frustration.",
        },
        nodeIndex: 3,
        payload: "Theme: hidden fees",
      },
      {
        title: {
          ar: "5 · الرؤية (Insight)",
          en: "5 · Insight",
        },
        body: {
          ar: "تتحول الرؤية إلى تغيير مقاس لا تقرير يُنسى.",
          en: "The insight becomes a measured change, not a forgotten report.",
        },
        nodeIndex: 4,
        payload: "Redesign + measure ✓",
      },
    ],
  },
  "ui-ux-design/personas-empathy-journey-maps": {
    title: {
      ar: "محاكاة: رحلة سارة لحجز موعد عيادة (Journey Simulation)",
      en: "Simulation: Sara's clinic-booking journey",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع سارة من الحاجة إلى المتابعة: كل محطة مرحلة رحلة بمشاعرها، وانقر أي محطة لنقطة ألمها وفرصتها.",
      en: "Play the simulation and follow Sara from need to follow-up: each station is a journey stage with feelings; click any station for its pain point and opportunity.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الاكتشاف (Discover)",
          en: "Discover",
        },
        role: {
          ar: "تبحث عن عيادة",
          en: "Searching for a clinic",
        },
        detail: {
          ar: "تبحث في المترو بيد واحدة. نتائج بلا مسافة أو تقييم تجعل الاختيار تخمينًا.",
          en: "Searching in the metro one-handed. Results without distance or rating make choice a guess.",
        },
        examples: ["Search", "Ratings", "Distance"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الحجز (Book)",
          en: "Book",
        },
        role: {
          ar: "نموذج طويل",
          en: "Long form",
        },
        detail: {
          ar: "نموذج 12 حقلًا يفقد بياناته عند انقطاع الإشارة: أشد انخفاض عاطفي في الرحلة.",
          en: "A 12-field form losing data when signal drops: the journey's deepest emotional dip.",
        },
        examples: ["Form", "Autosave", "Signal"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الدفع (Pay)",
          en: "Pay",
        },
        role: {
          ar: "رسوم مفاجئة",
          en: "Surprise fees",
        },
        detail: {
          ar: "رسوم خدمة تظهر أخيرًا تهز الثقة رغم صغرها؛ الشفافية المبكرة كانت ستمنع الغضب.",
          en: "A service fee appearing last shakes trust despite its size; early transparency would prevent anger.",
        },
        examples: ["Total price", "Fees", "Trust"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الزيارة (Visit)",
          en: "Visit",
        },
        role: {
          ar: "تجربة سلسة",
          en: "Smooth visit",
        },
        detail: {
          ar: "رمز حجز واضح وتذكير قبل الموعد واستقبال يعرف اسمها: ذروة الرحلة العاطفية.",
          en: "Clear booking code, pre-visit reminder, reception knowing her name: the emotional peak.",
        },
        examples: ["Booking code", "Reminder", "Check-in"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "المتابعة (Follow-up)",
          en: "Follow-up",
        },
        role: {
          ar: "نسيان الدواء",
          en: "Forgotten medication",
        },
        detail: {
          ar: "لا تذكير بالدواء أو الموعد التالي؛ فرصة ولاء ضائعة بعد تجربة جيدة.",
          en: "No medication or next-appointment reminder; a lost loyalty opportunity after a good experience.",
        },
        examples: ["Reminders", "Refill", "Loyalty"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاكتشاف (Discover)",
          en: "1 · Discover",
        },
        body: {
          ar: "تقارن عيادات قريبة بتقييمات ومواعيد متاحة ظاهرة.",
          en: "She compares nearby clinics with visible ratings and availability.",
        },
        nodeIndex: 0,
        payload: "3 clinics nearby →",
      },
      {
        title: {
          ar: "2 · الحجز (Book)",
          en: "2 · Book",
        },
        body: {
          ar: "تعيد إدخال بياناتها مرتين وتفكر في الاتصال هاتفيًا بدلًا من ذلك.",
          en: "She re-enters data twice and considers phoning instead.",
        },
        nodeIndex: 1,
        payload: "Form reset ✗",
      },
      {
        title: {
          ar: "3 · الدفع (Pay)",
          en: "3 · Pay",
        },
        body: {
          ar: "تتردد قبل التأكيد وتفتح تبويب مقارنة أسعار.",
          en: "She hesitates before confirming and opens a price-comparison tab.",
        },
        nodeIndex: 2,
        payload: "Total +15% ?!",
      },
      {
        title: {
          ar: "4 · الزيارة (Visit)",
          en: "4 · Visit",
        },
        body: {
          ar: "تصل وتدخل بلا انتظار وبلا أسئلة مكررة.",
          en: "She arrives and checks in without waiting or repeated questions.",
        },
        nodeIndex: 3,
        payload: "Checked in ✓",
      },
      {
        title: {
          ar: "5 · المتابعة (Follow-up)",
          en: "5 · Follow-up",
        },
        body: {
          ar: "تنسى جرعة وتعيد الحجز من الصفر بعد شهر.",
          en: "She misses a dose and rebooks from scratch a month later.",
        },
        nodeIndex: 4,
        payload: "No reminder …",
      },
    ],
  },
  "ui-ux-design/problem-definition-jtbd-value": {
    title: {
      ar: "محاكاة: من ألم إلى وعد مقاس (Problem-to-Promise Simulation)",
      en: "Simulation: from pain to measured promise",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع تحويل شكوى حجز إلى عرض قيمة: كل محطة خطوة تعريف، وانقر أي محطة لمعيار جودتها.",
      en: "Play the simulation and follow a booking complaint becoming a value proposition: each station is a definition step; click any station for its quality criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الألم (Pain)",
          en: "Pain",
        },
        role: {
          ar: "ما الشكوى؟",
          en: "What is the complaint?",
        },
        detail: {
          ar: "شكاوى متكررة: انتظار مكالمة طويل وتأجيل رعاية أطفال. الألم الخام مادة التعريف لا التعريف نفسه.",
          en: "Repeated complaints: long call waits and postponed child care. Raw pain is definition material, not the definition.",
        },
        examples: ["Complaints", "Data", "Stories"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "التعريف (Define)",
          en: "Define",
        },
        role: {
          ar: "لمن ولماذا؟",
          en: "For whom and why?",
        },
        detail: {
          ar: "بيان مشكلة بمستخدم وسياق وعائق وأثر يحسم أولويات المزايا عند التعارض.",
          en: "A problem statement with user, context, obstacle, impact settling feature priorities under conflict.",
        },
        examples: ["User", "Context", "Impact"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الوظيفة (Job)",
          en: "Job",
        },
        role: {
          ar: "ما التقدم؟",
          en: "What progress?",
        },
        detail: {
          ar: "وظيفة بأبعادها: حجز سريع، شعور سيطرة، صورة أم قادرة. المنافس مكالمة أو تأجيل.",
          en: "A job with dimensions: fast booking, feeling of control, image of a capable mother. Competitor: call or postponement.",
        },
        examples: ["Functional", "Emotional", "Social"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الوعد (Promise)",
          en: "Promise",
        },
        role: {
          ar: "ما عرض القيمة؟",
          en: "What is the value proposition?",
        },
        detail: {
          ar: "وعد بجملة واحدة: حجز في دقيقتين بلا مكالمة مع تذكير. قابل للترديد والقياس والوفاء.",
          en: "A one-sentence promise: book in two minutes, no call, with reminders. Repeatable, measurable, keepable.",
        },
        examples: ["Promise", "Proof", "Alternative"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "القياس (Measure)",
          en: "Measure",
        },
        role: {
          ar: "كيف نعرف النجاح؟",
          en: "How do we know success?",
        },
        detail: {
          ar: "خط أساس وأهداف وحراسة: إتمام وزمن وعدم حضور ورضا، تُقاس قبل وبعد.",
          en: "Baseline, targets, guardrails: completion, time, no-show, satisfaction, measured before and after.",
        },
        examples: ["Baseline", "Targets", "Guardrails"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الألم (Pain)",
          en: "1 · Pain",
        },
        body: {
          ar: "تُجمع الشكاوى والأرقام: 42% إتمام حجز فقط.",
          en: "Complaints and numbers gather: only 42% booking completion.",
        },
        nodeIndex: 0,
        payload: "Completion 42% →",
      },
      {
        title: {
          ar: "2 · التعريف (Define)",
          en: "2 · Define",
        },
        body: {
          ar: "يُصاغ البيان ويختبر بقدرته على ترتيب ميزتين.",
          en: "The statement is phrased and tested by ranking two features.",
        },
        nodeIndex: 1,
        payload: "Statement v1 ✓",
      },
      {
        title: {
          ar: "3 · الوظيفة (Job)",
          en: "3 · Job",
        },
        body: {
          ar: "تُكتب الوظيفة بصيغة عندما/أريد/حتى بلا اسم منتج.",
          en: "The job is written when/I want/so, with no product name.",
        },
        nodeIndex: 2,
        payload: "JTBD ✓",
      },
      {
        title: {
          ar: "4 · الوعد (Promise)",
          en: "4 · Promise",
        },
        body: {
          ar: "يُختبر الوعد بترديد مستخدمين له بعد سماعه مرة.",
          en: "The promise is tested by users repeating it after one hearing.",
        },
        nodeIndex: 3,
        payload: "2-min booking ✓",
      },
      {
        title: {
          ar: "5 · القياس (Measure)",
          en: "5 · Measure",
        },
        body: {
          ar: "تُعلن الأهداف قبل التصميم حتى لا تُروى أي نتيجة نجاحًا.",
          en: "Targets are declared before design so any result is not narrated as success.",
        },
        nodeIndex: 4,
        payload: "42% → 70% target",
      },
    ],
  },
  "ui-ux-design/information-architecture-navigation": {
    title: {
      ar: "محاكاة: رحلة إيجاد إلغاء موعد (Findability Simulation)",
      en: "Simulation: finding how to cancel an appointment",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع مستخدمًا يلغي موعدًا: كل محطة خطوة تنقل، وانقر أي محطة لترى ما يجعلها واضحة أو مربكة.",
      en: "Play the simulation and follow a user canceling an appointment: each station is a navigation step; click any station for what makes it clear or confusing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الدخول (Enter)",
          en: "Enter",
        },
        role: {
          ar: "أين أنا؟",
          en: "Where am I?",
        },
        detail: {
          ar: "شاشة رئيسية بتنقل واضح: احجز، مواعيدي، نتائج، رسائل. المستخدم يتعرف على النطاق فورًا.",
          en: "Home screen with clear navigation: Book, Appointments, Results, Messages. The user grasps scope instantly.",
        },
        examples: ["Home", "Nav", "Scope"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "القسم (Section)",
          en: "Section",
        },
        role: {
          ar: "هل هذا مكانه؟",
          en: "Is this the place?",
        },
        detail: {
          ar: "«مواعيدي» تسمية مهمة يتوقع محتواها؛ «حسابي» الغامضة كانت ستخفي الموعد.",
          en: "'My appointments' is a task label whose content is predictable; vague 'My account' would hide the appointment.",
        },
        examples: ["Label", "Prediction", "Trust"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "العنصر (Item)",
          en: "Item",
        },
        role: {
          ar: "أي موعد؟",
          en: "Which appointment?",
        },
        detail: {
          ar: "قائمة مواعيد قادمة بتواريخ واضحة وأقربها أولًا، وكل موعد بطاقة قابلة للنقر.",
          en: "Upcoming appointments list with clear dates, nearest first, each a tappable card.",
        },
        examples: ["List", "Dates", "Cards"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإجراء (Action)",
          en: "Action",
        },
        role: {
          ar: "كيف ألغي؟",
          en: "How do I cancel?",
        },
        detail: {
          ar: "داخل الموعد إجراءات معلنة: إعادة جدولة، إلغاء، اتجاهات. لا قائمة مخفية بنقاط غامضة.",
          en: "Inside the appointment, declared actions: reschedule, cancel, directions. No hidden vague-dot menu.",
        },
        examples: ["Cancel", "Reschedule", "Directions"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "التأكيد (Confirm)",
          en: "Confirm",
        },
        role: {
          ar: "هل تم فعلًا؟",
          en: "Did it really happen?",
        },
        detail: {
          ar: "تأكيد بعواقب واضحة وزر تراجع ورسالة نجاح برقم مرجعي. الإيجاد ينتهي بيقين.",
          en: "Confirmation with clear consequences, undo button, and success message with reference number. Finding ends in certainty.",
        },
        examples: ["Confirm", "Undo", "Receipt"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الدخول (Enter)",
          en: "1 · Enter",
        },
        body: {
          ar: "يفتح التطبيق ويرى «مواعيدي» في التنقل الرئيسي.",
          en: "They open the app and see 'My appointments' in primary navigation.",
        },
        nodeIndex: 0,
        payload: "Home →",
      },
      {
        title: {
          ar: "2 · القسم (Section)",
          en: "2 · Section",
        },
        body: {
          ar: "ينقر «مواعيدي» بثقة دون تخمين أو بحث.",
          en: "They tap 'My appointments' confidently, no guessing or search.",
        },
        nodeIndex: 1,
        payload: "My appointments →",
      },
      {
        title: {
          ar: "3 · العنصر (Item)",
          en: "3 · Item",
        },
        body: {
          ar: "يجد موعد الغد في أعلى القائمة وينقره.",
          en: "They find tomorrow's appointment atop the list and tap it.",
        },
        nodeIndex: 2,
        payload: "Tomorrow 10:00 →",
      },
      {
        title: {
          ar: "4 · الإجراء (Action)",
          en: "4 · Action",
        },
        body: {
          ar: "يرى «إلغاء الموعد» نصًا صريحًا لا أيقونة ملغزة.",
          en: "They see 'Cancel appointment' as explicit text, not a cryptic icon.",
        },
        nodeIndex: 3,
        payload: "Cancel →",
      },
      {
        title: {
          ar: "5 · التأكيد (Confirm)",
          en: "5 · Confirm",
        },
        body: {
          ar: "يؤكد الإلغاء ويتلقى إثباتًا فوريًا قابلًا للحفظ.",
          en: "They confirm cancellation and get instant savable proof.",
        },
        nodeIndex: 4,
        payload: "Cancelled ✓ #A91",
      },
    ],
  },
  "ui-ux-design/user-flows-task-flows": {
    title: {
      ar: "محاكاة: تدفق حجز بمسارات فشل (Flow Simulation)",
      en: "Simulation: a booking flow with failure paths",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع حجزًا يصطدم بعوائق: كل محطة قرار في التدفق، وانقر أي محطة لمسار عودتها الآمن.",
      en: "Play the simulation and follow a booking hitting obstacles: each station is a flow decision; click any station for its safe return path.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الدخول العميق (Deep Link)",
          en: "Deep Link",
        },
        role: {
          ar: "من إشعار",
          en: "From a notification",
        },
        detail: {
          ar: "تصل سارة من إشعار تذكير مباشرة لاختيار وقت، بلا مرور بالرئيسية. الشاشة تشرح سياقها بنفسها.",
          en: "Sara arrives from a reminder notification straight to time-picking, bypassing home. The screen explains its own context.",
        },
        examples: ["Notification", "Context", "Title"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الموعد ممتلئ (Slot Full)",
          en: "Slot Full",
        },
        role: {
          ar: "قرار توفر",
          en: "Availability decision",
        },
        detail: {
          ar: "الموعد المختار حُجز للتو من غيرها. بدائل قريبة تعرض فورًا بدل رسالة فشل مسدودة.",
          en: "The chosen slot was just taken by someone else. Nearby alternatives show instantly instead of a dead-end failure.",
        },
        examples: ["Alternatives", "Waitlist", "Notify"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "خطأ إدخال (Input Error)",
          en: "Input Error",
        },
        role: {
          ar: "تحقق فوري",
          en: "Inline validation",
        },
        detail: {
          ar: "رقم هاتف ناقص يعلم في مكانه بلغة بشرية مع مثال صيغة، وبقية البيانات محفوظة.",
          en: "An incomplete phone number is flagged inline in human language with a format example; other data preserved.",
        },
        examples: ["Inline error", "Example", "Preserved"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "انقطاع الدفع (Payment Drop)",
          en: "Payment Drop",
        },
        role: {
          ar: "شبكة تسقط",
          en: "Network drops",
        },
        detail: {
          ar: "ينقطع الاتصال أثناء الدفع: مسودة محفوظة وحالة «نتحقق من الدفع» تمنع خصمًا مزدوجًا وقلقًا.",
          en: "Connection drops during payment: draft saved and a 'verifying payment' state prevents double charge and anxiety.",
        },
        examples: ["Draft", "Verify", "No double charge"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "النجاح (Success)",
          en: "Success",
        },
        role: {
          ar: "يقين وخطوة تالية",
          en: "Certainty and next step",
        },
        detail: {
          ar: "تأكيد برقم حجز وتذكير مجدول وزر إضافة للتقويم وتراجع خلال دقائق.",
          en: "Confirmation with booking number, scheduled reminder, add-to-calendar button, and minutes-long undo.",
        },
        examples: ["Confirmation", "Reminder", "Undo"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الدخول العميق (Deep Link)",
          en: "1 · Deep Link",
        },
        body: {
          ar: "تفتح الإشعار فترى اسم العيادة والطبيب والهدف فورًا.",
          en: "She opens the notification and sees clinic, doctor, and goal instantly.",
        },
        nodeIndex: 0,
        payload: "Reminder → Pick time",
      },
      {
        title: {
          ar: "2 · الموعد ممتلئ (Slot Full)",
          en: "2 · Slot Full",
        },
        body: {
          ar: "تختار موعدًا بعد ساعة من البدائل المعروضة.",
          en: "She picks a slot one hour later from shown alternatives.",
        },
        nodeIndex: 1,
        payload: "Full → alternatives",
      },
      {
        title: {
          ar: "3 · خطأ إدخال (Input Error)",
          en: "3 · Input Error",
        },
        body: {
          ar: "تصحح الرقم دون إعادة إدخال أي حقل آخر.",
          en: "She fixes the number without re-entering any other field.",
        },
        nodeIndex: 2,
        payload: "Fix phone →",
      },
      {
        title: {
          ar: "4 · انقطاع الدفع (Payment Drop)",
          en: "4 · Payment Drop",
        },
        body: {
          ar: "تعود الشبكة فيظهر تأكيد واحد واضح لا خصمان.",
          en: "Network returns; one clear confirmation appears, not two charges.",
        },
        nodeIndex: 3,
        payload: "Verifying… ✓",
      },
      {
        title: {
          ar: "5 · النجاح (Success)",
          en: "5 · Success",
        },
        body: {
          ar: "تغلق التطبيق واثقة أن موعدها محفوظ ومذكر.",
          en: "She closes the app confident her appointment is saved and reminded.",
        },
        nodeIndex: 4,
        payload: "Booked ✓ #B77",
      },
    ],
  },
  "ui-ux-design/wireframing-low-fidelity": {
    title: {
      ar: "محاكاة: من ورقة إلى إطار موثق (Wireframing Simulation)",
      en: "Simulation: from paper to annotated frame",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع شاشة حجز تولد: كل محطة مرحلة إطار، وانقر أي محطة لمعيار انتقالها للتالية.",
      en: "Play the simulation and follow a booking screen being born: each station is a framing stage; click any station for its gate to the next.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الأولوية (Priority)",
          en: "Priority",
        },
        role: {
          ar: "ما الأهم؟",
          en: "What matters most?",
        },
        detail: {
          ar: "ترتيب محتوى بمهمة المستخدم: اختيار وقت وإجراء تأكيد أولًا، تفاصيل ثانوية لاحقًا.",
          en: "Ranking content by user task: time-picking and confirm action first, secondary details later.",
        },
        examples: ["Task", "Primary action", "Defer"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الورق (Paper)",
          en: "Paper",
        },
        role: {
          ar: "بدائل سريعة",
          en: "Fast alternatives",
        },
        detail: {
          ar: "ستة تخطيطات ورقية في دقائق تكسر التثبيت على أول فكرة وتولد خيارات جريئة.",
          en: "Six paper layouts in minutes break fixation on the first idea and generate bold options.",
        },
        examples: ["Crazy 6s", "Delete", "Choose"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الإطار الرقمي (Digital Frame)",
          en: "Digital Frame",
        },
        role: {
          ar: "نصوص حقيقية",
          en: "Real text",
        },
        detail: {
          ar: "كتل رمادية في Figma بعناوين وأزرار حقيقية عربية وإنجليزية بأطول صياغة واقعية.",
          en: "Gray blocks in Figma with real Arabic/English headings and buttons at longest realistic wording.",
        },
        examples: ["Figma", "Real text", "AR/EN"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "التعليقات (Annotations)",
          en: "Annotations",
        },
        role: {
          ar: "سلوك موثق",
          en: "Documented behavior",
        },
        detail: {
          ar: "تعليقات مرقمة: وجهات وقواعد تحقق وحالات فراغ وخطأ وانقطاع لكل عنصر تفاعلي.",
          en: "Numbered annotations: destinations, validation rules, empty/error/offline states per interactive element.",
        },
        examples: ["Rules", "States", "Failure"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الاختبار (Test)",
          en: "Test",
        },
        role: {
          ar: "هيكل يصمد؟",
          en: "Does structure hold?",
        },
        detail: {
          ar: "مستخدمون ينفذون مهام على إطار قابل للنقر بسيط قبل أي لون؛ إصلاح هيكل بالرمادي ساعة.",
          en: "Users perform tasks on a simple clickable frame before any color; fixing structure in gray takes an hour.",
        },
        examples: ["Tasks", "Findability", "Fix cheap"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأولوية (Priority)",
          en: "1 · Priority",
        },
        body: {
          ar: "تُكتب مهمة الشاشة بجملة وإجراءها الرئيسي الواحد.",
          en: "The screen's task is written in one sentence with its one primary action.",
        },
        nodeIndex: 0,
        payload: "Task: book in 2 min",
      },
      {
        title: {
          ar: "2 · الورق (Paper)",
          en: "2 · Paper",
        },
        body: {
          ar: "يُختار تخطيط بحث أولًا بدليل سلوك وصول المستخدمين.",
          en: "A search-first layout is chosen by user-arrival behavior evidence.",
        },
        nodeIndex: 1,
        payload: "6 sketches → 1",
      },
      {
        title: {
          ar: "3 · الإطار الرقمي (Digital Frame)",
          en: "3 · Digital Frame",
        },
        body: {
          ar: "يظهر أن زرًا إنجليزيًا طويلًا يحتاج سطرين فيعدل التخطيط مبكرًا.",
          en: "A long English button needs two lines; layout adjusts early.",
        },
        nodeIndex: 2,
        payload: "Frame v1 ✓",
      },
      {
        title: {
          ar: "4 · التعليقات (Annotations)",
          en: "4 · Annotations",
        },
        body: {
          ar: "يصبح الإطار عقدًا يبنى ويختبر بلا اجتماع شرح.",
          en: "The frame becomes a contract buildable and testable without explanation meetings.",
        },
        nodeIndex: 3,
        payload: "9 annotations ✓",
      },
      {
        title: {
          ar: "5 · الاختبار (Test)",
          en: "5 · Test",
        },
        body: {
          ar: "ينجح 5 من 6 في الحجز؛ تعثر واحد يعيد تسمية زر.",
          en: "Five of six book successfully; one stumble relabels a button.",
        },
        nodeIndex: 4,
        payload: "5/6 success ✓",
      },
    ],
  },
  "ui-ux-design/visual-hierarchy-gestalt": {
    title: {
      ar: "محاكاة: مسح عين لشاشة حجز (Eye-Scan Simulation)",
      en: "Simulation: an eye scan of a booking screen",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع عين مستخدم عربي تمسح شاشة: كل محطة نقطة تثبيت، وانقر أي محطة لأداة التسلسل التي جذبتها.",
      en: "Play the simulation and follow an Arabic user's eye scanning a screen: each station is a fixation point; click any station for the hierarchy tool that attracted it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "العنوان (Title)",
          en: "Title",
        },
        role: {
          ar: "حجم ووزن",
          en: "Size and weight",
        },
        detail: {
          ar: "أكبر نص وأثقله في أعلى بداية القراءة: «احجز موعدك» يجيب ما هذه الشاشة فورًا.",
          en: "Largest, heaviest text at reading start: 'Book your appointment' answers what this screen is instantly.",
        },
        examples: ["28px", "Bold", "Top-right RTL"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "المواعيد (Slots)",
          en: "Slots",
        },
        role: {
          ar: "تشابه وتجميع",
          en: "Similarity and grouping",
        },
        detail: {
          ar: "شبكة مواعيد متشابهة الشكل تجمعها العين خيارات من نوع واحد، والمختار بلون مميز.",
          en: "A grid of similarly shaped slots the eye groups as one option type, selected one in distinct color.",
        },
        examples: ["Grid", "Similarity", "Selected state"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "السعر (Price)",
          en: "Price",
        },
        role: {
          ar: "مساحة وتباين",
          en: "Space and contrast",
        },
        detail: {
          ar: "سعر نهائي محاط بمساحة بيضاء ووزن متوسط: يرى قبل القرار بلا صراخ بصري.",
          en: "Final price surrounded by white space, medium weight: seen before decision without visual shouting.",
        },
        examples: ["White space", "Weight", "Trust"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإجراء الرئيسي (Primary CTA)",
          en: "Primary CTA",
        },
        role: {
          ar: "لون مشبع وحيد",
          en: "Single saturated color",
        },
        detail: {
          ar: "زر تأكيد ممتلئ بلون مشبع وحيد في الشاشة ومساحة حوله: الخطوة التالية بلا بحث.",
          en: "Filled confirm button in the screen's single saturated color with space around: next step without searching.",
        },
        examples: ["Saturated", "Full width", "Space"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الثانويات (Secondary)",
          en: "Secondary",
        },
        role: {
          ar: "إخفات مقصود",
          en: "Deliberate dimming",
        },
        detail: {
          ar: "روابط إلغاء ومساعدة صغيرة رمادية أسفل: موجودة لمن يحتاجها، صامتة لمن لا.",
          en: "Small gray cancel/help links below: present for who needs them, silent for who does not.",
        },
        examples: ["Gray", "Small", "Below"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · العنوان (Title)",
          en: "1 · Title",
        },
        body: {
          ar: "تثبت العين على العنوان أولًا بفضل حجم ووزن وموضع.",
          en: "The eye fixates on the title first thanks to size, weight, position.",
        },
        nodeIndex: 0,
        payload: "Title →",
      },
      {
        title: {
          ar: "2 · المواعيد (Slots)",
          en: "2 · Slots",
        },
        body: {
          ar: "تمسح العين المواعيد مجموعة واحدة وتختار بلا قراءة كل زر.",
          en: "The eye scans slots as one group and chooses without reading each button.",
        },
        nodeIndex: 1,
        payload: "Slots grid →",
      },
      {
        title: {
          ar: "3 · السعر (Price)",
          en: "3 · Price",
        },
        body: {
          ar: "تتحقق العين من السعر الكلي قبل الالتزام.",
          en: "The eye verifies total price before committing.",
        },
        nodeIndex: 2,
        payload: "Total: 150 ✓",
      },
      {
        title: {
          ar: "4 · الإجراء الرئيسي (Primary CTA)",
          en: "4 · Primary CTA",
        },
        body: {
          ar: "تنجذب العين للزر كهدف أخير طبيعي للمسح.",
          en: "The eye is drawn to the button as the scan's natural final target.",
        },
        nodeIndex: 3,
        payload: "Confirm →",
      },
      {
        title: {
          ar: "5 · الثانويات (Secondary)",
          en: "5 · Secondary",
        },
        body: {
          ar: "تتجاهل العين الثانويات أثناء المهمة وتجدها عند الحاجة.",
          en: "The eye ignores secondaries during the task and finds them when needed.",
        },
        nodeIndex: 4,
        payload: "Help · Cancel",
      },
    ],
  },
  "ui-ux-design/typography-color-systems": {
    title: {
      ar: "محاكاة: نص يولد مقروءًا في وضعين (Typography & Color Simulation)",
      en: "Simulation: text born readable in two modes",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع فقرة عربية من خط خام إلى نظام: كل محطة قرار طباعي أو لوني، وانقر أي محطة لمعيارها الرقمي.",
      en: "Play the simulation and follow an Arabic paragraph from raw font to system: each station is a type or color decision; click any station for its numeric criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الخط (Font)",
          en: "Font",
        },
        role: {
          ar: "عربي مقروء",
          en: "Readable Arabic",
        },
        detail: {
          ar: "خط واجهة عربي مجرب بنقاط واضحة واتصال سليم، موائم لخط لاتيني للأرقام والمصطلحات.",
          en: "A proven Arabic UI font with clear dots and sound connections, paired with Latin for numerals and terms.",
        },
        examples: ["IBM Plex Sans Arabic", "BiDi", "Numerals"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "المقياس (Scale)",
          en: "Scale",
        },
        role: {
          ar: "مستويات متناسبة",
          en: "Proportional levels",
        },
        detail: {
          ar: "أحجام بنسبة 1.25 من أساس 16 وارتفاع سطر عربي 1.75 وطول سطر مضبوط العرض.",
          en: "Sizes at 1.25 ratio from base 16, Arabic line height 1.75, controlled line length.",
        },
        examples: ["16 base", "1.25 ratio", "45-75 chars"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الأدوار (Roles)",
          en: "Roles",
        },
        role: {
          ar: "دلالية لا لونية",
          en: "Semantic, not chromatic",
        },
        detail: {
          ar: "ألوان بأدوار رئيسي وسطح ونص وخطر وحالاتها، تستخدمها كل الشاشات بمتغيرات.",
          en: "Colors by primary/surface/text/danger roles and states, used by all screens via variables.",
        },
        examples: ["Primary", "Surface", "Danger"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "التباين (Contrast)",
          en: "Contrast",
        },
        role: {
          ar: "AA محسوب",
          en: "Computed AA",
        },
        detail: {
          ar: "كل زوج نص وخلفية يحسب: جسم 16.4 ورئيسي 6.1، ورمادي أنيق فاشل يرفض قبل البناء.",
          en: "Every text/background pair computed: body 16.4, primary 6.1; failing elegant gray rejected before build.",
        },
        examples: ["4.5:1 text", "3:1 large", "Tool-checked"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الداكن (Dark)",
          en: "Dark",
        },
        role: {
          ar: "مصمم لا معكوس",
          en: "Designed, not inverted",
        },
        detail: {
          ar: "أدوار داكنة مخصصة: سطح رمادي عميق ورئيسي أقل تشبعًا وتباين معاد حسابه وأيقونات مختبرة.",
          en: "Dedicated dark roles: deep gray surface, less saturated primary, recomputed contrast, tested icons.",
        },
        examples: ["#161b22", "Less saturation", "Retested"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الخط (Font)",
          en: "1 · Font",
        },
        body: {
          ar: "يختبر نص مختلط عربي وإنجليزي وأرقام فلا تنقلب الجمل.",
          en: "Mixed Arabic/English/numeral text is tested; sentences do not flip.",
        },
        nodeIndex: 0,
        payload: "Font pair ✓",
      },
      {
        title: {
          ar: "2 · المقياس (Scale)",
          en: "2 · Scale",
        },
        body: {
          ar: "تقرأ فقرة طويلة على هاتف دون إجهاد أو ضياع سطر.",
          en: "A long paragraph reads on phone without strain or line loss.",
        },
        nodeIndex: 1,
        payload: "Body 16/1.75",
      },
      {
        title: {
          ar: "3 · الأدوار (Roles)",
          en: "3 · Roles",
        },
        body: {
          ar: "تتغير سمة العلامة بتبديل متغيرات فقط لا مطاردة شاشات.",
          en: "Brand theme changes by swapping variables only, not hunting screens.",
        },
        nodeIndex: 2,
        payload: "8 roles ✓",
      },
      {
        title: {
          ar: "4 · التباين (Contrast)",
          en: "4 · Contrast",
        },
        body: {
          ar: "يرفض رمادي #999 على أبيض رغم أناقته في العرض.",
          en: "Gray #999 on white is rejected despite presentation elegance.",
        },
        nodeIndex: 3,
        payload: "AA ✓",
      },
      {
        title: {
          ar: "5 · الداكن (Dark)",
          en: "5 · Dark",
        },
        body: {
          ar: "يبدل الوضع فتبقى المقروئية والهوية بلا توهج أو اختفاء.",
          en: "Mode switches; readability and identity remain without glow or disappearance.",
        },
        nodeIndex: 4,
        payload: "Dark AA ✓",
      },
    ],
  },
  "ui-ux-design/layout-grid-spacing-responsive": {
    title: {
      ar: "محاكاة: شاشة تتمدد وتنكمش (Responsive Simulation)",
      en: "Simulation: a screen stretching and shrinking",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع شاشة بطاقات عبر عروض: كل محطة عرض ونقطة تحول، وانقر أي محطة لسلوك عناصرها.",
      en: "Play the simulation and follow a cards screen across widths: each station is a width and breakpoint; click any station for element behavior.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "هاتف ضيق (Narrow Phone)",
          en: "Narrow Phone",
        },
        role: {
          ar: "عمود واحد",
          en: "One column",
        },
        detail: {
          ar: "عرض 360: بطاقات مكدسة وتنقل سفلي وإجراء رئيسي بعرض كامل في متناول إبهام.",
          en: "Width 360: stacked cards, bottom navigation, full-width primary action within thumb reach.",
        },
        examples: ["360px", "1 column", "Bottom nav"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "هاتف واسع (Wide Phone)",
          en: "Wide Phone",
        },
        role: {
          ar: "بداية اتساع",
          en: "Widening begins",
        },
        detail: {
          ar: "عرض 600: عمودا بطاقات لأن سطرًا واحدًا صار أطول من مقروئية مريحة.",
          en: "Width 600: two card columns because one line grew beyond comfortable readability.",
        },
        examples: ["600px", "2 columns", "Gutter 16"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "لوحي (Tablet)",
          en: "Tablet",
        },
        role: {
          ar: "تنقل علوي",
          en: "Top navigation",
        },
        detail: {
          ar: "عرض 768: تنقل علوي يظهر وشريط سفلي يختفي وجدول يبقى جدولًا بأعمدة أساسية.",
          en: "Width 768: top navigation appears, bottom bar hides, table stays table with core columns.",
        },
        examples: ["768px", "Top nav", "Table"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "مكتبي (Desktop)",
          en: "Desktop",
        },
        role: {
          ar: "تنقل جانبي",
          en: "Side navigation",
        },
        detail: {
          ar: "عرض 1280: تنقل جانبي وثلاثة أعمدة وحاوية 1200 تتمركز بهوامش نامية.",
          en: "Width 1280: side navigation, three columns, 1200 container centered with growing margins.",
        },
        examples: ["1280px", "Side nav", "Max 1200"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "انعكاس اتجاه (Direction Flip)",
          en: "Direction Flip",
        },
        role: {
          ar: "عربي وإنجليزي",
          en: "Arabic and English",
        },
        detail: {
          ar: "تبديل لغة ينعكس التخطيط بخصائص منطقية: تنقل جانبي ينتقل وأسهم تنعكس وشعار يثبت.",
          en: "Language switch mirrors layout via logical properties: side nav moves, arrows mirror, logo stays.",
        },
        examples: ["RTL", "LTR", "Logical props"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هاتف ضيق (Narrow Phone)",
          en: "1 · Narrow Phone",
        },
        body: {
          ar: "يتصفح بيد واحدة وأولوية مهمة عمودية واضحة.",
          en: "They browse one-handed with clear vertical task priority.",
        },
        nodeIndex: 0,
        payload: "360 → 1 col",
      },
      {
        title: {
          ar: "2 · هاتف واسع (Wide Phone)",
          en: "2 · Wide Phone",
        },
        body: {
          ar: "تتوزع البطاقات عمودين بمسافات من السلم نفسه.",
          en: "Cards distribute in two columns with same-scale spacing.",
        },
        nodeIndex: 1,
        payload: "600 → 2 col",
      },
      {
        title: {
          ar: "3 · لوحي (Tablet)",
          en: "3 · Tablet",
        },
        body: {
          ar: "يتنقل بأقسام ظاهرة كلها دون قائمة مخفية.",
          en: "They navigate with all sections visible, no hidden menu.",
        },
        nodeIndex: 2,
        payload: "768 → top nav",
      },
      {
        title: {
          ar: "4 · مكتبي (Desktop)",
          en: "4 · Desktop",
        },
        body: {
          ar: "يعمل بمساحة واسعة دون أسطر قراءة ممتدة بلا حد.",
          en: "They work in wide space without unbounded reading lines.",
        },
        nodeIndex: 3,
        payload: "1280 → 3 col",
      },
      {
        title: {
          ar: "5 · انعكاس اتجاه (Direction Flip)",
          en: "5 · Direction Flip",
        },
        body: {
          ar: "يقرأ إنجليزيًا بتخطيط مألوف لا نسخة مرتجلة.",
          en: "They read English in a familiar layout, not an improvised copy.",
        },
        nodeIndex: 4,
        payload: "RTL ⇄ LTR",
      },
    ],
  },
  "ui-ux-design/design-systems-components-figma": {
    title: {
      ar: "محاكاة: زر يولد مكونًا نظاميًا (Component Simulation)",
      en: "Simulation: a button born as a system component",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع زرًا من مستطيل مرتجل إلى مكون مكتبة: كل محطة نضج، وانقر أي محطة لمعيار قبولها.",
      en: "Play the simulation and follow a button from improvised rectangle to library component: each station is a maturity step; click any station for its acceptance criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "مستطيل مرتجل (Improvised)",
          en: "Improvised",
        },
        role: {
          ar: "قيم مبعثرة",
          en: "Scattered values",
        },
        detail: {
          ar: "زر مرسوم بقيم لون وحجم مباشرة في شاشة واحدة؛ كل شاشة تالية ترسم قريبًا مختلفًا.",
          en: "A button drawn with direct color/size values on one screen; each next screen draws a different cousin.",
        },
        examples: ["Raw values", "One screen", "Drift"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "رموز (Tokens)",
          en: "Tokens",
        },
        role: {
          ar: "قرارات مسماة",
          en: "Named decisions",
        },
        detail: {
          ar: "لون ومسافة ونصف قطر وخط تصبح رموزًا دلالية بقيم فاتح وداكن مصدرًا واحدًا.",
          en: "Color, spacing, radius, type become semantic tokens with light/dark values, one source.",
        },
        examples: ["color-primary", "space-md", "radius-button"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "مكون ومتغيرات (Variants)",
          en: "Variants",
        },
        role: {
          ar: "مصفوفة صور",
          en: "Form matrix",
        },
        detail: {
          ar: "نوع وحجم وحالة مصفوفة متغيرات بخصائص نص وأيقونة وتخطيط تلقائي يتمدد بعربية طويلة.",
          en: "Type/size/state variant matrix with text/icon properties and Auto Layout stretching with long Arabic.",
        },
        examples: ["3 types", "3 sizes", "6 states"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "توثيق (Documentation)",
          en: "Documentation",
        },
        role: {
          ar: "غرض وممنوعات",
          en: "Purpose and don'ts",
        },
        detail: {
          ar: "صفحة توثيق بغرض واستعمال وممنوعات ووصول ومقابل كود بنفس الخصائص.",
          en: "Documentation page with purpose, usage, don'ts, accessibility, and code counterpart with same properties.",
        },
        examples: ["Use / Don't", "A11y", "Code props"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "مكتبة وإصدار (Library Release)",
          en: "Library Release",
        },
        role: {
          ar: "حوكمة وثقة",
          en: "Governance and trust",
        },
        detail: {
          ar: "ينشر مكون في مكتبة مشتركة بإصدار معلن وتغييرات موثقة وقياس تبنٍ عبر شاشات.",
          en: "Component publishes to shared library with announced version, documented changes, adoption measured across screens.",
        },
        examples: ["Version", "Changelog", "Adoption"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مستطيل مرتجل (Improvised)",
          en: "1 · Improvised",
        },
        body: {
          ar: "تظهر خمسة أزرار مختلفة قليلًا في خمس شاشات.",
          en: "Five slightly different buttons appear across five screens.",
        },
        nodeIndex: 0,
        payload: "5 buttons?!",
      },
      {
        title: {
          ar: "2 · رموز (Tokens)",
          en: "2 · Tokens",
        },
        body: {
          ar: "يبدل وضع داكن قيم رموز فيتحدث زر بلا لمس شاشات.",
          en: "Dark mode swaps token values; button updates without touching screens.",
        },
        nodeIndex: 1,
        payload: "Tokens ✓",
      },
      {
        title: {
          ar: "3 · مكون ومتغيرات (Variants)",
          en: "3 · Variants",
        },
        body: {
          ar: "يختار مصمم خصائص بدل رسم زر جديد كل مرة.",
          en: "Designers pick properties instead of drawing a new button each time.",
        },
        nodeIndex: 2,
        payload: "54 variants",
      },
      {
        title: {
          ar: "4 · توثيق (Documentation)",
          en: "4 · Documentation",
        },
        body: {
          ar: "يجد مطور ومصمم إجابة واحدة لأسئلة استعمال زر.",
          en: "Developer and designer find one answer to button-usage questions.",
        },
        nodeIndex: 3,
        payload: "Docs ✓",
      },
      {
        title: {
          ar: "5 · مكتبة وإصدار (Library Release)",
          en: "5 · Library Release",
        },
        body: {
          ar: "تستبدل شاشات أزرارها المرتجلة بنسخ مكون موحدة.",
          en: "Screens replace improvised buttons with unified component instances.",
        },
        nodeIndex: 4,
        payload: "Adoption 92%",
      },
    ],
  },
  "ui-ux-design/interaction-design-microinteractions": {
    title: {
      ar: "محاكاة: نقرة ترد عليها الواجهة (Interaction Simulation)",
      en: "Simulation: a tap the interface answers",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع حجزًا من نقر إلى تأكيد: كل محطة تغذية راجعة، وانقر أي محطة لزمنها وهدفها.",
      en: "Play the simulation and follow a booking from tap to confirmation: each station is feedback; click any station for its timing and purpose.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الدالة (Signifier)",
          en: "Signifier",
        },
        role: {
          ar: "يبدو قابل نقر",
          en: "Looks tappable",
        },
        detail: {
          ar: "زر ممتلئ بحشوة وظل ونص فعل واضح يعلن ضغطًا قبل أي تفاعل.",
          en: "A filled button with padding, shadow, and clear verb text announces pressing before any interaction.",
        },
        examples: ["Filled", "Verb label", "44px"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الضغط (Press)",
          en: "Press",
        },
        role: {
          ar: "صدى فوري",
          en: "Instant echo",
        },
        detail: {
          ar: "حالة مضغوطة لحظية تحت 100ms تخبر أن نقرة وصلت وتمنع تكرارها قلقًا.",
          en: "An instant pressed state under 100ms reports the tap arrived, preventing anxious repetition.",
        },
        examples: ["<100ms", "Pressed state", "No double tap"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "المعالجة (Processing)",
          en: "Processing",
        },
        role: {
          ar: "تقدم محدد",
          en: "Determinate progress",
        },
        detail: {
          ar: "دوّار في زر ونص «جارٍ تأكيد الحجز...» وتعطيل نقر مزدوج مع بقاء سياق شاشة.",
          en: "Spinner in button, 'Confirming booking…' text, double-tap disabled, screen context preserved.",
        },
        examples: ["Spinner", "Label", "Disabled"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "النجاح (Success)",
          en: "Success",
        },
        role: {
          ar: "تأكيد وخطوة تالية",
          en: "Confirmation and next step",
        },
        detail: {
          ar: "حركة قصيرة وعلامة صح ورقم حجز وزر تقويم؛ نجاح يشرح ويوجه لا يحتفل فقط.",
          en: "Short motion, checkmark, booking number, calendar button; success explains and guides, not only celebrates.",
        },
        examples: ["Checkmark", "Reference", "Next step"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "التراجع (Undo)",
          en: "Undo",
        },
        role: {
          ar: "شبكة أمان",
          en: "Safety net",
        },
        detail: {
          ar: "شريط «تم الحجز — تراجع» ثوانٍ يحمي من نقرة خاطئة بلا حوار تأكيد مزعج مسبق.",
          en: "A 'Booked — Undo' bar for seconds protects against wrong taps without an annoying pre-confirmation dialog.",
        },
        examples: ["Undo bar", "8 seconds", "No dialog"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الدالة (Signifier)",
          en: "1 · Signifier",
        },
        body: {
          ar: "ترى العين إجراء رئيسيًا وتتوقع نتيجته بلا تخمين.",
          en: "The eye sees the primary action and predicts its result without guessing.",
        },
        nodeIndex: 0,
        payload: "Confirm booking →",
      },
      {
        title: {
          ar: "2 · الضغط (Press)",
          en: "2 · Press",
        },
        body: {
          ar: "يتغير لون زر وموضعه مليمترًا فيشعر مستخدم بلمس حقيقي.",
          en: "Button color and position shift a millimeter; user feels real touch.",
        },
        nodeIndex: 1,
        payload: "Pressed ✓",
      },
      {
        title: {
          ar: "3 · المعالجة (Processing)",
          en: "3 · Processing",
        },
        body: {
          ar: "ينتظر مستخدم مطمئنًا يعرف ما يحدث وكم تقريبًا.",
          en: "User waits reassured, knowing what happens and roughly how long.",
        },
        nodeIndex: 2,
        payload: "Confirming…",
      },
      {
        title: {
          ar: "4 · النجاح (Success)",
          en: "4 · Success",
        },
        body: {
          ar: "يعرف مستخدم يقينًا أن حجز تم وما خطوته التالية.",
          en: "User knows certainly booking completed and their next step.",
        },
        nodeIndex: 3,
        payload: "Booked ✓ #B77",
      },
      {
        title: {
          ar: "5 · التراجع (Undo)",
          en: "5 · Undo",
        },
        body: {
          ar: "يغلق مستخدم واثقًا أن خطأ قابل عكس بلا عقاب.",
          en: "User closes confident errors are reversible without punishment.",
        },
        nodeIndex: 4,
        payload: "Undo available",
      },
    ],
  },
  "ui-ux-design/prototyping-figma-interactive": {
    title: {
      ar: "محاكاة: نموذج يختبر قبل كود (Prototype Simulation)",
      en: "Simulation: a prototype tested before code",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع نموذج حجز من ربط إلى إصلاح: كل محطة خطوة نمذجة، وانقر أي محطة لمعيار نجاحها.",
      en: "Play the simulation and follow a booking prototype from linking to fix: each station is a prototyping step; click any station for its success criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الربط (Linking)",
          en: "Linking",
        },
        role: {
          ar: "شاشات تتصل",
          en: "Screens connect",
        },
        detail: {
          ar: "شاشات إطار مربوطة بأسهم نقر ونقطة بداية مهمة ومسارات فشل وتراكب فلاتر.",
          en: "Wireframe screens linked by tap arrows, a task starting point, failure paths, and a filter overlay.",
        },
        examples: ["Flows", "Overlays", "Failure paths"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الديناميكية (Dynamics)",
          en: "Dynamics",
        },
        role: {
          ar: "متغيرات وشروط",
          en: "Variables and conditions",
        },
        detail: {
          ar: "متغير موعد مختار يفعّل تأكيدًا ويعرض ملخصًا؛ سلة تعد عناصر عند إضافة.",
          en: "Chosen-slot variable enables confirmation and shows summary; cart counts items on add.",
        },
        examples: ["Variables", "Conditions", "States"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "المشاركة (Sharing)",
          en: "Sharing",
        },
        role: {
          ar: "رابط جهاز صحيح",
          en: "Correct-device link",
        },
        detail: {
          ar: "رابط نموذج بملء شاشة هاتف وبلا واجهة أداة يصل مجربين أينما كانوا.",
          en: "Fullscreen phone prototype link without tool UI reaches testers anywhere.",
        },
        examples: ["Link", "Fullscreen", "Device frame"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الاختبار (Testing)",
          en: "Testing",
        },
        role: {
          ar: "مهام وصمت",
          en: "Tasks and silence",
        },
        detail: {
          ar: "مهمة مكتوبة وخمسة مجربين وتفكير بصوت عالٍ ومراقب صامت يسجل تعثرًا واقتباسات.",
          en: "Written task, five testers, think-aloud, silent observer recording stumbles and quotes.",
        },
        examples: ["5 testers", "Success rate", "Quotes"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الإصلاح (Fix)",
          en: "Fix",
        },
        role: {
          ar: "أرخص من كود",
          en: "Cheaper than code",
        },
        detail: {
          ar: "إجراء رئيسي مثبت أسفل شاشة يعاد اختباره فينجح خمسة بزمن أقل قبل سطر كود واحد.",
          en: "Sticky footer primary action retested; five succeed faster before a single line of code.",
        },
        examples: ["Sticky CTA", "Retest", "5/5"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الربط (Linking)",
          en: "1 · Linking",
        },
        body: {
          ar: "ينقر مصمم التدفق كاملًا بلا عنصر ميت محير.",
          en: "Designer taps the full flow with no confusing dead element.",
        },
        nodeIndex: 0,
        payload: "Flow linked ✓",
      },
      {
        title: {
          ar: "2 · الديناميكية (Dynamics)",
          en: "2 · Dynamics",
        },
        body: {
          ar: "تتغير شاشة بحسب اختيار مجرب واقعيًا بلا كود.",
          en: "Screen changes by tester choice realistically without code.",
        },
        nodeIndex: 1,
        payload: "State works ✓",
      },
      {
        title: {
          ar: "3 · المشاركة (Sharing)",
          en: "3 · Sharing",
        },
        body: {
          ar: "يفتح مجرب نموذجًا كأنه تطبيق على هاتفه.",
          en: "Tester opens the prototype as if an app on their phone.",
        },
        nodeIndex: 2,
        payload: "Link shared",
      },
      {
        title: {
          ar: "4 · الاختبار (Testing)",
          en: "4 · Testing",
        },
        body: {
          ar: "يتعثر ثلاثة عند تأكيد أسفل طية فينكشف عائق أشد.",
          en: "Three stumble at below-fold confirmation; worst obstacle revealed.",
        },
        nodeIndex: 3,
        payload: "3/5 success",
      },
      {
        title: {
          ar: "5 · الإصلاح (Fix)",
          en: "5 · Fix",
        },
        body: {
          ar: "يثبت إصلاح مقاس قيمة نموذج مبكر لفريق كامل.",
          en: "A measured fix proves early-prototype value to the whole team.",
        },
        nodeIndex: 4,
        payload: "5/5 · 41s ✓",
      },
    ],
  },
  "ui-ux-design/accessibility-inclusive-design": {
    title: {
      ar: "محاكاة: مهمة بقارئ شاشة ولوحة مفاتيح (Accessibility Simulation)",
      en: "Simulation: a task by screen reader and keyboard",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع حجزًا بلا فأرة ولا نظر: كل محطة دلالة أو تركيز، وانقر أي محطة لمعيار WCAG الذي تحققه.",
      en: "Play the simulation and follow a booking without mouse or sight: each station is semantics or focus; click any station for its WCAG criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التخطي (Skip Link)",
          en: "Skip Link",
        },
        role: {
          ar: "تجاوز تنقل متكرر",
          en: "Bypass repeated navigation",
        },
        detail: {
          ar: "رابط تخطٍّ أول Tab يقفز لمحتوى رئيسي بدل عبور عشرين رابط تنقل كل صفحة.",
          en: "A skip link on first Tab jumps to main content instead of crossing twenty nav links every page.",
        },
        examples: ["Skip link", "Main landmark", "Tab order"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "العناوين (Headings)",
          en: "Headings",
        },
        role: {
          ar: "خريطة سمعية",
          en: "Audio map",
        },
        detail: {
          ar: "عناوين هرمية مرتبة يتنقل بها قارئ شاشة كفهرس: احجز، اختر وقتًا، أكد.",
          en: "Ordered heading hierarchy a screen reader navigates like an index: Book, Pick time, Confirm.",
        },
        examples: ["H1-H3", "Landmarks", "Reading order"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "الحقول (Fields)",
          en: "Fields",
        },
        role: {
          ar: "تسميات مرتبطة",
          en: "Associated labels",
        },
        detail: {
          ar: "كل حقل بتسمية مرتبطة وتلميح وخطأ موصوف برمجيًا ينطق عند تركيز وخطأ.",
          en: "Every field with associated label, hint, and programmatically described error spoken on focus and error.",
        },
        examples: ["Label", "Hint", "Error describedby"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "المواعيد (Slots)",
          en: "Slots",
        },
        role: {
          ar: "أزرار مسماة وحالة",
          en: "Named buttons and state",
        },
        detail: {
          ar: "أزرار مواعيد بأسماء كاملة «الثلاثاء 10 صباحًا» وحالة مختار معلنة وهدف لمس وتركيز واضح.",
          en: "Slot buttons with full names 'Tuesday 10 AM,' announced selected state, touch target, clear focus.",
        },
        examples: ["aria-pressed", "44px", "Focus ring"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "التأكيد (Confirmation)",
          en: "Confirmation",
        },
        role: {
          ar: "إعلان حي",
          en: "Live announcement",
        },
        detail: {
          ar: "نجاح يعلن بـaria-live برقم حجز دون نقل تركيز قسرًا، وتراجع يصل بلوحة.",
          en: "Success announced via aria-live with booking number without forcibly moving focus; undo keyboard-reachable.",
        },
        examples: ["aria-live", "Reference", "Undo reachable"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التخطي (Skip Link)",
          en: "1 · Skip Link",
        },
        body: {
          ar: "يصل مستخدم لوحة لمهمة في نقرتين لا عشرين.",
          en: "Keyboard user reaches the task in two stops, not twenty.",
        },
        nodeIndex: 0,
        payload: "Skip to booking →",
      },
      {
        title: {
          ar: "2 · العناوين (Headings)",
          en: "2 · Headings",
        },
        body: {
          ar: "يسمع مستخدم بنية صفحة ويقفز لقسم مطلوب مباشرة.",
          en: "User hears page structure and jumps straight to needed section.",
        },
        nodeIndex: 1,
        payload: "Headings list →",
      },
      {
        title: {
          ar: "3 · الحقول (Fields)",
          en: "3 · Fields",
        },
        body: {
          ar: "يعرف مستخدم ما يدخل وأين أخطأ وكيف يصلح بلا نظر.",
          en: "User knows what to enter, where they erred, and how to fix, without sight.",
        },
        nodeIndex: 2,
        payload: "Phone: 11 digits",
      },
      {
        title: {
          ar: "4 · المواعيد (Slots)",
          en: "4 · Slots",
        },
        body: {
          ar: "يختار مستخدم موعدًا بثقة سمعية ولمسية ولوحة.",
          en: "User chooses a slot with auditory, touch, and keyboard confidence.",
        },
        nodeIndex: 3,
        payload: "Tue 10:00 selected",
      },
      {
        title: {
          ar: "5 · التأكيد (Confirmation)",
          en: "5 · Confirmation",
        },
        body: {
          ar: "يسمع مستخدم يقين نجاح ويستطيع تراجعًا إن أخطأ.",
          en: "User hears success certainty and can undo if mistaken.",
        },
        nodeIndex: 4,
        payload: "Booked ✓ announced",
      },
    ],
  },
  "ui-ux-design/usability-testing": {
    title: {
      ar: "محاكاة: جلسة اختبار حجز (Usability Test Simulation)",
      en: "Simulation: a booking test session",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع مجربة تنجز مهمة حجز: كل محطة لحظة جلسة، وانقر أي محطة لما يسجله مراقب.",
      en: "Play the simulation and follow a tester completing a booking task: each station is a session moment; click any station for what the observer records.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الترحيب (Welcome)",
          en: "Welcome",
        },
        role: {
          ar: "منتج يختبر لا شخص",
          en: "Product tested, not person",
        },
        detail: {
          ar: "طمأنة وفكرة بصوت عالٍ ومهمة سيناريو بلا أسماء عناصر تلمح حلًا.",
          en: "Reassurance, think-aloud, and a scenario task naming no solution-hinting elements.",
        },
        examples: ["No wrong answers", "Think aloud", "Scenario"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "الاستكشاف (Explore)",
          en: "Explore",
        },
        role: {
          ar: "نموذج ذهني يظهر",
          en: "Mental model appears",
        },
        detail: {
          ar: "تمسح شاشة وتتوقع أقسامًا بصوت عالٍ؛ توقعات خاطئة تكشف تسميات غامضة.",
          en: "She scans the screen predicting sections aloud; wrong predictions reveal vague labels.",
        },
        examples: ["Expectations", "Labels", "Scan path"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التعثر (Stumble)",
          en: "Stumble",
        },
        role: {
          ar: "صمت منضبط",
          en: "Disciplined silence",
        },
        detail: {
          ar: "تختار موعدًا ولا تجد تأكيدًا أسفل طية؛ مشرف يصمت عشر ثوانٍ ويسجل زمنًا واقتباسًا.",
          en: "She picks a slot and cannot find confirmation below the fold; moderator stays silent ten seconds, recording time and quote.",
        },
        examples: ["10s silence", "Quote", "Error count"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الإتمام الجزئي (Partial)",
          en: "Partial",
        },
        role: {
          ar: "مساعدة تسجل",
          en: "Help recorded",
        },
        detail: {
          ar: "بعد توقف كامل تلميح محايد يساعدها؛ مهمة تسجل نجاحًا جزئيًا لا كاملًا.",
          en: "After total stop, a neutral hint helps her; task records partial, not full, success.",
        },
        examples: ["Neutral hint", "Partial success", "Time"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "التحليل (Analysis)",
          en: "Analysis",
        },
        role: {
          ar: "شدة وإصلاح وإعادة",
          en: "Severity, fix, retest",
        },
        detail: {
          ar: "مشكلة كارثية بتكرار 3 من 5 تصلح بزر مثبت وتختبر بمجربين جدد فتنجح كلها.",
          en: "A catastrophic problem recurring in 3 of 5 is fixed with a sticky button and retested fresh; all succeed.",
        },
        examples: ["Severity", "Fix", "Retest 5/5"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الترحيب (Welcome)",
          en: "1 · Welcome",
        },
        body: {
          ar: "تفهم مجربة أنها تساعد بتعثرها لا تفشل به.",
          en: "Tester understands her stumbles help; she does not fail by them.",
        },
        nodeIndex: 0,
        payload: "Task given →",
      },
      {
        title: {
          ar: "2 · الاستكشاف (Explore)",
          en: "2 · Explore",
        },
        body: {
          ar: "تسجل مراقبة توقعًا: «مواعيدي هنا للسابق فقط».",
          en: "Observer records a prediction: 'My appointments is only for past ones.'",
        },
        nodeIndex: 1,
        payload: "Expectation noted",
      },
      {
        title: {
          ar: "3 · التعثر (Stumble)",
          en: "3 · Stumble",
        },
        body: {
          ar: "تقول: «ظننت اختيار وقت أنهى الحجز» فينكشف عائق كارثي.",
          en: "She says 'I thought picking a time finished booking,' revealing a catastrophic barrier.",
        },
        nodeIndex: 2,
        payload: "Stumble recorded",
      },
      {
        title: {
          ar: "4 · الإتمام الجزئي (Partial)",
          en: "4 · Partial",
        },
        body: {
          ar: "تكمل حجزًا لكن بمساعدة، فلا يخفى عائق خلف نجاح.",
          en: "She completes booking with help, so the barrier is not hidden behind success.",
        },
        nodeIndex: 3,
        payload: "Partial ✓",
      },
      {
        title: {
          ar: "5 · التحليل (Analysis)",
          en: "5 · Analysis",
        },
        body: {
          ar: "تتحول ملاحظة جلسة إلى تحسن مقاس قبل إطلاق.",
          en: "A session observation becomes measured improvement before launch.",
        },
        nodeIndex: 4,
        payload: "60% → 100%",
      },
    ],
  },
  "ui-ux-design/heuristic-evaluation-design-critique": {
    title: {
      ar: "محاكاة: فحص خبير لتدفق حجز (Heuristic Simulation)",
      en: "Simulation: expert inspection of a booking flow",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع مراجعين يفحصون تدفقًا: كل محطة مبدأ منتهك، وانقر أي محطة لدليله وشدته.",
      en: "Play the simulation and follow reviewers inspecting a flow: each station is a violated heuristic; click any station for evidence and severity.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "حالة صامتة (Silent Status)",
          en: "Silent Status",
        },
        role: {
          ar: "لا تغذية إرسال",
          en: "No submit feedback",
        },
        detail: {
          ar: "نقر تأكيد بلا حالة معالجة ثلاث ثوانٍ ينتهك رؤية حالة نظام ويدفع نقرًا مكررًا.",
          en: "Tapping confirm with no processing state for three seconds violates system-status visibility and drives repeat taps.",
        },
        examples: ["Status", "Feedback", "Spinner"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "مصطلح غامض (Jargon)",
          en: "Jargon",
        },
        role: {
          ar: "لغة شركة",
          en: "Company language",
        },
        detail: {
          ar: "«Slot» و«Resource» مصطلحات داخلية تنتهك مطابقة عالم حقيقي بلغة مستخدم.",
          en: "'Slot' and 'Resource' internal terms violate real-world match in user language.",
        },
        examples: ["Real world", "Labels", "User words"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "لا تراجع (No Undo)",
          en: "No Undo",
        },
        role: {
          ar: "تحكم مفقود",
          en: "Missing control",
        },
        detail: {
          ar: "إلغاء موعد نهائي بلا تراجع أو تأكيد عواقب ينتهك تحكمًا وحرية مستخدم.",
          en: "Final appointment cancellation with no undo or consequence confirmation violates user control and freedom.",
        },
        examples: ["Control", "Undo", "Exit"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "تاريخ ماضٍ (Past Date)",
          en: "Past Date",
        },
        role: {
          ar: "وقاية غائبة",
          en: "Absent prevention",
        },
        detail: {
          ar: "اختيار تاريخ أمس ممكن ثم خطأ عند إرسال ينتهك وقاية أخطاء قبل رسالتها.",
          en: "Selecting yesterday is possible, then erroring on submit violates error prevention before its message.",
        },
        examples: ["Prevention", "Constraints", "Inline"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "تجميع وترتيب (Merge & Rank)",
          en: "Merge & Rank",
        },
        role: {
          ar: "شدة تحسم",
          en: "Severity decides",
        },
        detail: {
          ar: "مراجعون مستقلون يجمعون مكررات ويرتبون كارثيًا وكبيرًا قبل اختبار مستخدمين.",
          en: "Independent reviewers merge duplicates and rank catastrophic and major before user testing.",
        },
        examples: ["Independent", "Severity", "Dedupe"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حالة صامتة (Silent Status)",
          en: "1 · Silent Status",
        },
        body: {
          ar: "يسجل مراجع انتهاكًا بدليل زمن وشاشة دفع.",
          en: "Reviewer records a violation with timing and payment-screen evidence.",
        },
        nodeIndex: 0,
        payload: "Status ✗ major",
      },
      {
        title: {
          ar: "2 · مصطلح غامض (Jargon)",
          en: "2 · Jargon",
        },
        body: {
          ar: "يقترح مراجع «موعد» و«طبيب» من مقابلات مستخدمين.",
          en: "Reviewer suggests 'appointment' and 'doctor' from user interviews.",
        },
        nodeIndex: 1,
        payload: "Jargon ✗ minor",
      },
      {
        title: {
          ar: "3 · لا تراجع (No Undo)",
          en: "3 · No Undo",
        },
        body: {
          ar: "يصنف انتهاكًا كبيرًا لفعل لا رجعة فيه بلا شبكة.",
          en: "Classified major for an irreversible action without a safety net.",
        },
        nodeIndex: 2,
        payload: "Control ✗ major",
      },
      {
        title: {
          ar: "4 · تاريخ ماضٍ (Past Date)",
          en: "4 · Past Date",
        },
        body: {
          ar: "يقترح تعطيل ماضٍ وتحققًا فوريًا أثناء اختيار.",
          en: "Suggests disabling past dates and inline validation while choosing.",
        },
        nodeIndex: 3,
        payload: "Prevention ✗ major",
      },
      {
        title: {
          ar: "5 · تجميع وترتيب (Merge & Rank)",
          en: "5 · Merge & Rank",
        },
        body: {
          ar: "يخرج تقرير مشاكل مرتبة بإصلاحات ومالكين لا آراء.",
          en: "A ranked problem report with fixes and owners emerges, not opinions.",
        },
        nodeIndex: 4,
        payload: "Report ✓",
      },
    ],
  },
  "ui-ux-design/ux-metrics-ab-testing-heart": {
    title: {
      ar: "محاكاة: تجربة زر مثبت من فرضية لقرار (A/B Simulation)",
      en: "Simulation: a sticky-button experiment from hypothesis to decision",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع اختبار A/B: كل محطة خطوة تجربة، وانقر أي محطة لمعيار انضباطها.",
      en: "Play the simulation and follow an A/B test: each station is an experiment step; click any station for its discipline criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الفرضية (Hypothesis)",
          en: "Hypothesis",
        },
        role: {
          ar: "تغيير واحد معلن",
          en: "One declared change",
        },
        detail: {
          ar: "زر تأكيد مثبت أسفل يرفع إتمام حجز لأنه يرى دائمًا؛ مقياس نجاح وحراسة معلنان قبل بدء.",
          en: "Sticky footer confirm raises booking completion because always visible; success and guardrail metrics declared before starting.",
        },
        examples: ["Hypothesis", "Success metric", "Guardrails"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "التوزيع (Randomization)",
          en: "Randomization",
        },
        role: {
          ar: "عشوائية عادلة",
          en: "Fair randomness",
        },
        detail: {
          ar: "مستخدمون يوزعون عشوائيًا نسختين بلا تمييز وصول أو أمان أو سعر خفي.",
          en: "Users randomly assigned two versions with no hidden access, safety, or price discrimination.",
        },
        examples: ["50/50", "Ethical", "No deception"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "التشغيل (Run)",
          en: "Run",
        },
        role: {
          ar: "مدة كاملة",
          en: "Full duration",
        },
        detail: {
          ar: "أسبوعان كاملان يغطيان أيام عمل وعطلة؛ لا إيقاف عند دلالة مبكرة جميلة في يوم ثالث.",
          en: "Two full weeks cover workdays and weekends; no stopping at pretty early significance on day three.",
        },
        examples: ["2 weeks", "Sample met", "No peeking stop"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "التحليل (Analysis)",
          en: "Analysis",
        },
        role: {
          ar: "دلالة وأثر عملي",
          en: "Significance and practical effect",
        },
        detail: {
          ar: "إتمام B أعلى خمس نقاط بدلالة وحراسة شكاوى ورضا ثابتة؛ أثر عملي يستحق تعميمًا.",
          en: "B completion five points higher with significance and stable complaint/satisfaction guardrails; practical effect worth rolling out.",
        },
        examples: ["z=2.47", "Guardrails stable", "Effect size"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "تعميم وتوثيق",
          en: "Roll out and document",
        },
        detail: {
          ar: "تعمم نسخة فائزة وتوثق فرضية ونتيجة وحراسة؛ نتيجة سلبية مستقبلًا توثق بالصراحة نفسها.",
          en: "Winning version rolls out; hypothesis, result, and guardrails documented; future negative results documented with same honesty.",
        },
        examples: ["Roll out", "Document", "Learn"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفرضية (Hypothesis)",
          en: "1 · Hypothesis",
        },
        body: {
          ar: "تكتب فرضية وقرارات فوز وخسارة وتعادل سلفًا.",
          en: "Hypothesis and win/lose/tie decisions are written beforehand.",
        },
        nodeIndex: 0,
        payload: "H: +5pts completion",
      },
      {
        title: {
          ar: "2 · التوزيع (Randomization)",
          en: "2 · Randomization",
        },
        body: {
          ar: "تتساوى شرائح نسختين في جهاز ومصدر تقريبًا.",
          en: "Version segments balance across device and source approximately.",
        },
        nodeIndex: 1,
        payload: "A 1000 / B 1000",
      },
      {
        title: {
          ar: "3 · التشغيل (Run)",
          en: "3 · Run",
        },
        body: {
          ar: "تستمر تجربة رغم تقدم B مبكرًا حتى عينة ومدة معلنتين.",
          en: "Experiment continues despite early B lead until declared sample and duration.",
        },
        nodeIndex: 2,
        payload: "Running… day 14",
      },
      {
        title: {
          ar: "4 · التحليل (Analysis)",
          en: "4 · Analysis",
        },
        body: {
          ar: "يتحقق فريق من تقسيمات جهاز فلا قصة معاكسة مخفية.",
          en: "Team checks device segments; no hidden opposing story.",
        },
        nodeIndex: 3,
        payload: "B +5pts ✓",
      },
      {
        title: {
          ar: "5 · القرار (Decision)",
          en: "5 · Decision",
        },
        body: {
          ar: "يصبح مقياس شمالي أعلى بثقة محروسة لا خداع.",
          en: "North Star rises with guarded trust, not deception.",
        },
        nodeIndex: 4,
        payload: "Shipped ✓",
      },
    ],
  },
  "ui-ux-design/mobile-web-platform-guidelines": {
    title: {
      ar: "محاكاة: مهمة واحدة على هاتف وويب (Platform Simulation)",
      en: "Simulation: one task on phone and web",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع حجزًا بسياقين: كل محطة منصة، وانقر أي محطة لتوقعها التصميمي.",
      en: "Play the simulation and follow a booking in two contexts: each station is a platform; click any station for its design expectation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "هاتف ماشيًا (Phone Walking)",
          en: "Phone Walking",
        },
        role: {
          ar: "يد وإبهام",
          en: "Hand and thumb",
        },
        detail: {
          ar: "مستخدم يمشي بيد واحدة وإضاءة شمس؛ إجراء رئيسي سفلي كبير وتباين عالٍ ونص واضح.",
          en: "User walking one-handed in sunlight; large lower primary action, high contrast, clear text.",
        },
        examples: ["Thumb zone", "44px", "Contrast"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "انقطاع (Interruption)",
          en: "Interruption",
        },
        role: {
          ar: "مكالمة واردة",
          en: "Incoming call",
        },
        detail: {
          ar: "مكالمة تقطع حجزًا؛ مسودة محفوظة وموعد مختار يبقى عند عودة بعد دقائق.",
          en: "A call interrupts booking; draft saved and chosen slot remains on return minutes later.",
        },
        examples: ["Autosave", "Resume", "State"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "أندرويد Material (Android)",
          en: "Android Material",
        },
        role: {
          ar: "توقع مألوف",
          en: "Familiar expectation",
        },
        detail: {
          ar: "تنقل سفلي وزر عائم وشريط تطبيق بأنماط Material يعرفها مستخدم من تطبيقاته.",
          en: "Bottom navigation, floating button, and app bar in Material patterns the user knows from their apps.",
        },
        examples: ["Bottom nav", "FAB", "App bar"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "آبل HIG (iOS)",
          en: "iOS HIG",
        },
        role: {
          ar: "إيماءة رجوع",
          en: "Back gesture",
        },
        detail: {
          ar: "شريط تبويب وتنقل هرمي وإيماءة حافة رجوع بأنماط HIG متوقعة على آيفون.",
          en: "Tab bar, hierarchical navigation, and edge-swipe back in expected HIG patterns on iPhone.",
        },
        examples: ["Tab bar", "Edge back", "Sheets"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "ويب مكتبي (Desktop Web)",
          en: "Desktop Web",
        },
        role: {
          ar: "روابط ولوحة",
          en: "Links and keyboard",
        },
        detail: {
          ar: "رابط عميق يشارك مع عائلة وعودة متصفح صادقة واختصارات لوحة وتمرير تلميحي.",
          en: "Deep link shared with family, honest browser back, keyboard shortcuts, hinting hover.",
        },
        examples: ["Deep link", "Back works", "Shortcuts"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هاتف ماشيًا (Phone Walking)",
          en: "1 · Phone Walking",
        },
        body: {
          ar: "يختار موعدًا ويؤكد بإبهام دون تغيير قبضة.",
          en: "They pick a slot and confirm by thumb without changing grip.",
        },
        nodeIndex: 0,
        payload: "Thumb confirm →",
      },
      {
        title: {
          ar: "2 · انقطاع (Interruption)",
          en: "2 · Interruption",
        },
        body: {
          ar: "يعود فيكمل من حيث توقف لا من صفر.",
          en: "They return and continue where they stopped, not from zero.",
        },
        nodeIndex: 1,
        payload: "Resume ✓",
      },
      {
        title: {
          ar: "3 · أندرويد Material (Android)",
          en: "3 · Android Material",
        },
        body: {
          ar: "يتنقل بلا تعلم جديد لأن منصة علمته سابقًا.",
          en: "They navigate with no new learning because the platform taught them before.",
        },
        nodeIndex: 2,
        payload: "Material ✓",
      },
      {
        title: {
          ar: "4 · آبل HIG (iOS)",
          en: "4 · iOS HIG",
        },
        body: {
          ar: "يرجع بإيماءة حافة معتادة فتعمل كما يتوقع.",
          en: "They go back with a habitual edge gesture and it works as expected.",
        },
        nodeIndex: 3,
        payload: "HIG ✓",
      },
      {
        title: {
          ar: "5 · ويب مكتبي (Desktop Web)",
          en: "5 · Desktop Web",
        },
        body: {
          ar: "تفتح زوجته رابط موعد نفسه وتؤكد حضورها.",
          en: "His spouse opens the same appointment link and confirms attendance.",
        },
        nodeIndex: 4,
        payload: "Shared link ✓",
      },
    ],
  },
  "ui-ux-design/design-handoff-dev-collaboration": {
    title: {
      ar: "محاكاة: تصميم يعبر لبناء بلا فقد (Handoff Simulation)",
      en: "Simulation: design crossing to build without loss",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع شاشة حجز من إطار إلى إنتاج: كل محطة تسليم، وانقر أي محطة لمعيار عبورها.",
      en: "Play the simulation and follow a booking screen from wireframe to production: each station is a handoff step; click any station for its crossing criterion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "مراجعة مبكرة (Early Review)",
          en: "Early Review",
        },
        role: {
          ar: "جدوى وكلفة",
          en: "Feasibility and cost",
        },
        detail: {
          ar: "مطور يراجع تدفقًا ونموذجًا فيكشف قيد بيانات وبديلًا أرخص بقيمة نفسها قبل شاشات نهائية.",
          en: "A developer reviews flow and prototype, revealing a data constraint and cheaper same-value alternative before final screens.",
        },
        examples: ["Feasibility", "Data limits", "Alternatives"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "حزمة كاملة (Full Package)",
          en: "Full Package",
        },
        role: {
          ar: "حالات ورموز",
          en: "States and tokens",
        },
        detail: {
          ar: "شاشات بحالات خمس ورموز وتفاعلات ومحتوى طويل ووصول واتجاهين وإصدار معلن.",
          en: "Screens with five states, tokens, interactions, long content, accessibility, both directions, declared version.",
        },
        examples: ["5 states", "Tokens", "RTL/LTR"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "بناء بمكونات (Component Build)",
          en: "Component Build",
        },
        role: {
          ar: "خصائص تقابل كودًا",
          en: "Properties matching code",
        },
        detail: {
          ar: "زر variant وsize وstate في Figma يقابل props كود ورموز مصدر واحد تولد طرفين.",
          en: "Button variant/size/state in Figma matches code props; one-source tokens generate both sides.",
        },
        examples: ["Props match", "Shared tokens", "No pixel measuring"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "مراجعة بناء (Design QA)",
          en: "Design QA",
        },
        role: {
          ar: "مقارنة منهجية",
          en: "Systematic comparison",
        },
        detail: {
          ar: "مقارنة على جهاز واتجاهين وحالات تكشف تأكيدًا مخفيًا وتركيزًا غائبًا بأولويات P0 وP1.",
          en: "Comparison on device, both directions, and states reveals hidden confirmation and absent focus at P0/P1 priorities.",
        },
        examples: ["P0/P1 notes", "Evidence", "Owners"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "إطلاق وقرار موثق (Launch)",
          en: "Launch",
        },
        role: {
          ar: "بلا مفاجآت",
          en: "No surprises",
        },
        detail: {
          ar: "إطلاق بناء مطابق وأسئلة قليلة وقرارات موثقة بسبب ودليل لفريق مستقبلي.",
          en: "Faithful build launch, few questions, decisions documented with reason and evidence for future teams.",
        },
        examples: ["Faithful build", "Decision doc", "Calm launch"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مراجعة مبكرة (Early Review)",
          en: "1 · Early Review",
        },
        body: {
          ar: "يعدل تصميم مبكرًا بلا ضغط إعادة بناء متأخرة.",
          en: "Design adjusts early without late-rebuild pressure.",
        },
        nodeIndex: 0,
        payload: "Feasible ✓",
      },
      {
        title: {
          ar: "2 · حزمة كاملة (Full Package)",
          en: "2 · Full Package",
        },
        body: {
          ar: "يجد مطور جواب كل سؤال متوقع في حزمة أو قناة سريعة.",
          en: "Developer finds every expected answer in package or fast channel.",
        },
        nodeIndex: 1,
        payload: "Package v1.2",
      },
      {
        title: {
          ar: "3 · بناء بمكونات (Component Build)",
          en: "3 · Component Build",
        },
        body: {
          ar: "يبنى مكون مرة ويعاد استعماله باتساق شاشات.",
          en: "Component builds once and reuses consistently across screens.",
        },
        nodeIndex: 2,
        payload: "Built ✓",
      },
      {
        title: {
          ar: "4 · مراجعة بناء (Design QA)",
          en: "4 · Design QA",
        },
        body: {
          ar: "تصلح ملاحظات وظيفية قبل تجميلية بكسل.",
          en: "Functional notes fix before cosmetic pixels.",
        },
        nodeIndex: 3,
        payload: "QA notes → fix",
      },
      {
        title: {
          ar: "5 · إطلاق وقرار موثق (Launch)",
          en: "5 · Launch",
        },
        body: {
          ar: "يقاس نجاح تسليم ببناء مطابق لا جمال ملف.",
          en: "Handoff success measures by faithful build, not file beauty.",
        },
        nodeIndex: 4,
        payload: "Shipped ✓",
      },
    ],
  },
  "ui-ux-design/ux-portfolio-case-study-career": {
    title: {
      ar: "محاكاة: دراسة حالة تقنع توظيفًا (Portfolio Simulation)",
      en: "Simulation: a case study persuading hiring",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع قارئ توظيف في دراسة حالة: كل محطة سؤال يبحث عن جوابه، وانقر أي محطة لدليله.",
      en: "Play the simulation and follow a hiring reader through a case study: each station is a question they seek answered; click any station for its evidence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "النتيجة (Result)",
          en: "Result",
        },
        role: {
          ar: "لماذا أقرأ؟",
          en: "Why read?",
        },
        detail: {
          ar: "فقرة افتتاح بمشكلة فشل حجز ونتيجة إتمام مقاسة تجذب قارئًا مشغولًا لإكمال.",
          en: "Opening paragraph with booking-failure problem and measured completion result hooks a busy reader to continue.",
        },
        examples: ["Problem", "Result", "One paragraph"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "البحث (Research)",
          en: "Research",
        },
        role: {
          ar: "دليل لا ادعاء",
          en: "Evidence, not claim",
        },
        detail: {
          ar: "اقتباسات وخريطة رحلة ومقاييس خط أساس تثبت فهم مستخدم قبل حل.",
          en: "Quotes, journey map, and baseline metrics prove user understanding before solution.",
        },
        examples: ["Quotes", "Journey", "Baseline"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "البدائل (Alternatives)",
          en: "Alternatives",
        },
        role: {
          ar: "تفكير ومقايضات",
          en: "Thinking and trade-offs",
        },
        detail: {
          ar: "إطارات وبدائل مرفوضة بأسباب تظهر تفكيرًا لا أول فكرة منفذة.",
          en: "Wireframes and rejected alternatives with reasons show thinking, not first idea executed.",
        },
        examples: ["Wireframes", "Rejected options", "Reasons"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "الاختبار (Testing)",
          en: "Testing",
        },
        role: {
          ar: "فشل وإصلاح",
          en: "Failure and fix",
        },
        detail: {
          ar: "اختبار خمسة يكشف عائقًا كارثيًا وإصلاح يعاد اختباره بنجاح كامل واقتباسات.",
          en: "Five-user test reveals a catastrophic barrier; fix retests with full success and quotes.",
        },
        examples: ["5 users", "Fix", "Retest"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "الدروس (Lessons)",
          en: "Lessons",
        },
        role: {
          ar: "نضج وصدق",
          en: "Maturity and honesty",
        },
        detail: {
          ar: "دور حقيقي وقيود ودروس مستفادة وما سيفعل مختلفًا يبني ثقة توظيف.",
          en: "Real role, constraints, lessons learned, and what they would do differently build hiring trust.",
        },
        examples: ["Real role", "Constraints", "Lessons"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النتيجة (Result)",
          en: "1 · Result",
        },
        body: {
          ar: "يرى قارئ أثرًا وسياقًا في ثلاثين ثانية.",
          en: "Reader sees impact and context in thirty seconds.",
        },
        nodeIndex: 0,
        payload: "60% → 100%",
      },
      {
        title: {
          ar: "2 · البحث (Research)",
          en: "2 · Research",
        },
        body: {
          ar: "يثق قارئ أن قرارات لاحقة مبنية على دليل.",
          en: "Reader trusts later decisions are evidence-based.",
        },
        nodeIndex: 1,
        payload: "Evidence ✓",
      },
      {
        title: {
          ar: "3 · البدائل (Alternatives)",
          en: "3 · Alternatives",
        },
        body: {
          ar: "يرى قارئ حكم تصميم ومقايضات واعية.",
          en: "Reader sees design judgment and conscious trade-offs.",
        },
        nodeIndex: 2,
        payload: "3 options weighed",
      },
      {
        title: {
          ar: "4 · الاختبار (Testing)",
          en: "4 · Testing",
        },
        body: {
          ar: "يقتنع قارئ أن مصممًا يتعلم من سلوك لا يدافع ذوقًا.",
          en: "Reader is convinced the designer learns from behavior, not defends taste.",
        },
        nodeIndex: 3,
        payload: "Retest 5/5",
      },
      {
        title: {
          ar: "5 · الدروس (Lessons)",
          en: "5 · Lessons",
        },
        body: {
          ar: "يدعو قارئ مصممًا لمقابلة بأسئلة عميقة جاهزة.",
          en: "Reader invites the designer to interview with deep questions ready.",
        },
        nodeIndex: 4,
        payload: "Interview →",
      },
    ],
  },
  "ui-ux-design/ui-ux-capstone-redesign": {
    title: {
      ar: "محاكاة: مشروع ختامي من بحث لشهادة (Capstone Simulation)",
      en: "Simulation: a capstone from research to certificate",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع إعادة تصميم حجز كاملة: كل محطة مرحلة روبرك، وانقر أي محطة لدليل نقاطها.",
      en: "Play the simulation and follow a complete booking redesign: each station is a rubric stage; click any station for its points evidence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "بحث وتعريف (Research)",
          en: "Research",
        },
        role: {
          ar: "15 نقطة بدليل",
          en: "15 points with evidence",
        },
        detail: {
          ar: "ست مقابلات وقمع حالي وشخصية ورحلة وبيان مشكلة ووظائف وخط أساس إتمام 42%.",
          en: "Six interviews, current funnel, persona, journey, problem statement, jobs, and 42% completion baseline.",
        },
        examples: ["Interviews", "Persona", "Baseline"],
        hue: 265,
      },
      {
        id: "stage-2",
        label: {
          ar: "هيكلة وتدفقات (Structure)",
          en: "Structure",
        },
        role: {
          ar: "15 نقطة",
          en: "15 points",
        },
        detail: {
          ar: "خريطة موقع مختبرة شجرة وتدفقات نجاح وفشل وحالات خمس وإطارات بدائل.",
          en: "Tree-tested sitemap, success/failure flows, five states, and alternative wireframes.",
        },
        examples: ["IA", "Flows", "Wireframes"],
        hue: 230,
      },
      {
        id: "stage-3",
        label: {
          ar: "نظام بصري (Visual System)",
          en: "Visual System",
        },
        role: {
          ar: "20 نقطة",
          en: "20 points",
        },
        detail: {
          ar: "تسلسل وطباعة عربية وألوان أدوار وشبكة ورموز ومكونات متغيرات وحالات واتجاهان وداكن.",
          en: "Hierarchy, Arabic typography, role colors, grid, tokens, variant/state components, both directions, dark mode.",
        },
        examples: ["Tokens", "Components", "RTL/LTR"],
        hue: 195,
      },
      {
        id: "stage-4",
        label: {
          ar: "نموذج واختبار (Prototype & Test)",
          en: "Prototype & Test",
        },
        role: {
          ar: "35 نقطة",
          en: "35 points",
        },
        detail: {
          ar: "نموذج مربوط يختبر بخمسة مجربين وإرشادي ووصول AA؛ عائق كارثي يصلح ويعاد فينجح الكل.",
          en: "Linked prototype tested by five testers, heuristic review, and AA access audit; catastrophic barrier fixed and retested with all succeeding.",
        },
        examples: ["Prototype", "5 testers", "AA audit"],
        hue: 160,
      },
      {
        id: "stage-5",
        label: {
          ar: "تسليم ودراسة حالة (Handoff & Case)",
          en: "Handoff & Case",
        },
        role: {
          ar: "15 نقطة وشهادة",
          en: "15 points and certificate",
        },
        detail: {
          ar: "حزمة تسليم ودراسة حالة قصة قرارات وأثر ودروس وروبرك ذاتي بدليل لكل نقطة.",
          en: "Handoff package and case study as decision story with impact, lessons, and self-rubric evidence per point.",
        },
        examples: ["Handoff", "Case study", "Rubric 100"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بحث وتعريف (Research)",
          en: "1 · Research",
        },
        body: {
          ar: "تثبت مشكلة حقيقية قبل أي شاشة جديدة.",
          en: "A real problem is proven before any new screen.",
        },
        nodeIndex: 0,
        payload: "Research ✓ 15",
      },
      {
        title: {
          ar: "2 · هيكلة وتدفقات (Structure)",
          en: "2 · Structure",
        },
        body: {
          ar: "يجد مستخدمون مهام أساسية بنسبة 85% في اختبار شجرة.",
          en: "Users find core tasks at 85% in tree testing.",
        },
        nodeIndex: 1,
        payload: "Structure ✓ 15",
      },
      {
        title: {
          ar: "3 · نظام بصري (Visual System)",
          en: "3 · Visual System",
        },
        body: {
          ar: "تبدو شاشات منتجًا واحدًا متسقًا وصوليًا.",
          en: "Screens look like one consistent, accessible product.",
        },
        nodeIndex: 2,
        payload: "System ✓ 20",
      },
      {
        title: {
          ar: "4 · نموذج واختبار (Prototype & Test)",
          en: "4 · Prototype & Test",
        },
        body: {
          ar: "يرتفع نجاح مهمة من 60% إلى 100% بإصلاح مقاس.",
          en: "Task success rises from 60% to 100% by measured fix.",
        },
        nodeIndex: 3,
        payload: "Test ✓ 35",
      },
      {
        title: {
          ar: "5 · تسليم ودراسة حالة (Handoff & Case)",
          en: "5 · Handoff & Case",
        },
        body: {
          ar: "يقدم مشروع بثقة وصدق ويجتاز بوابات وامتحانًا لشهادة.",
          en: "Project presents confidently and honestly, passing gates and exam for certificate.",
        },
        nodeIndex: 4,
        payload: "Capstone ✓ 100",
      },
    ],
  },
};
