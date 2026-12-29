import type { CourseLesson } from "@/data/course-types";

export const androidKotlinUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "mvvm-udf-viewmodel-stateflow",
    titleAr: "معمارية MVVM وتدفق أحادي الاتجاه (UDF) وViewModel وStateFlow",
    titleEn:
      "MVVM architecture, unidirectional data flow, ViewModel, and StateFlow",
    summaryAr:
      "شاشة إنتاجية لا تعيش منطقها في مكوّن واجهة: ViewModel يملك حالة الشاشة وينجو من التدوير، وStateFlow ينشر حالة واحدة متماسكة، وأحداث تصعد من الواجهة وبيانات تنزل إليها. هذا الدرس يبني طبقة عرض (UI Layer) نظيفة قابلة للاختبار: حالة شاشة واحدة، أحداث معلنة، وآثار جانبية لمرة واحدة منفصلة عن الحالة.",
    summaryEn:
      "A production screen does not live its logic in a UI component: ViewModel owns screen state and survives rotation, StateFlow publishes one coherent state, events flow up from UI and data flows down. This lesson builds a clean testable UI layer: one screen state, declared events, and one-time side effects separated from state.",
    duration: "90 دقيقة",
    source:
      "https://developer.android.com/topic/libraries/architecture/viewmodel",
    prerequisitesAr: [
      "الوحدة الأولى: Compose وحالة وتنقل ومشروع وحدة.",
      "أصناف مختومة وحالات شاشة من درس Kotlin.",
    ],
    prerequisitesEn: [
      "Unit one: Compose, state, navigation, and unit project.",
      "Sealed classes and screen states from the Kotlin lesson.",
    ],
    objectivesAr: [
      "رسم طبقات المعمارية الموصى بها: واجهة ومجال وبيانات وحدود كل طبقة.",
      "بناء ViewModel بحالة شاشة واحدة StateFlow وأحداث معلنة من الواجهة.",
      "التمييز بين حالة دائمة وأثر جانبي لمرة واحدة كرسالة أو تنقل.",
      "حفظ معرفات أساسية بـSavedStateHandle لنجاة قتل العملية.",
      "اختبار ViewModel بلا واجهة بتدفقات وهمية وحالات متوقعة.",
    ],
    objectivesEn: [
      "Draw recommended architecture layers: UI, domain, data, and each boundary.",
      "Build a ViewModel with one StateFlow screen state and declared UI events.",
      "Distinguish durable state from one-time side effects like message or navigation.",
      "Keep key identifiers in SavedStateHandle to survive process death.",
      "Test a ViewModel without UI using fake flows and expected states.",
    ],
    explanationAr: [
      "المعمارية الموصى بها طبقات: طبقة واجهة (شاشات Compose وViewModel لكل شاشة)، وطبقة بيانات (مستودعات ومصادر شبكة وقاعدة)، وطبقة مجال اختيارية لحالات استخدام معقدة تتكرر. الواجهة تعتمد على البيانات لا العكس، والمستودع واجهة واحدة لمصدر حقيقة. هذا الفصل يجعل كل طبقة قابلة للاختبار والاستبدال: شاشة بمستودع وهمي، ومستودع بقاعدة ذاكرة.",
      "ViewModel يعيش أطول من الشاشة: ينجو من تغيير الإعدادات فيحفظ حالة الشاشة وعملًا جاريًا، ويموت عند مغادرة الوجهة نهائيًا فيلغي نطاقه (viewModelScope) أعماله. حالة الشاشة صنف بيانات واحد في StateFlow خاص قابل للتعديل داخليًا وعام للقراءة فقط، والواجهة تجمعه بوعي دورة حياة (collectAsStateWithLifecycle) فلا تجمع وهي مخفية. أحداث الواجهة دوال معلنة في ViewModel لا تعديل حالة مباشر من المكونات.",
      "الأثر الجانبي لمرة واحدة (رسالة عابرة، تنقل بعد حفظ) ليس حالة: لو كان في StateFlow لأعيد عرضه عند كل تدوير. قناة أحداث (Channel أو SharedFlow بلا إعادة) تنقله مرة، والواجهة تستهلكه في LaunchedEffect. التمييز بين «ما الشاشة عليه الآن» حالة، و«ما حدث للتو» أثر، يمنع رسائل شبحية وتنقلات مكررة كلاسيكية.",
      "SavedStateHandle داخل ViewModel يحفظ معرفات صغيرة تنجو من قتل العملية، فيعيد ViewModel بناء حالته بجلب البيانات من المستودع عند العودة. واختبار ViewModel بلا واجهة: مستودع وهمي بتدفقات مضبوطة، أحداث مرسلة، وحالات متوقعة متسلسلة؛ منطق شاشة مختبر بلا محاكي أسرع وأصدق من نقرات يدوية.",
    ],
    explanationEn: [
      "Recommended architecture is layered: UI layer (Compose screens and a ViewModel per screen), data layer (repositories and network/database sources), and an optional domain layer for complex repeated use cases. UI depends on data, not the reverse; the repository is one interface to a source of truth. This separation makes each layer testable and replaceable: a screen with a fake repository, a repository with an in-memory database.",
      "ViewModel outlives the screen: it survives configuration change preserving screen state and ongoing work, and dies when the destination is finally left, cancelling its viewModelScope work. Screen state is one data class in a StateFlow privately mutable and publicly read-only; UI collects it lifecycle-aware (collectAsStateWithLifecycle) so it does not collect while hidden. UI events are declared ViewModel functions, not direct state mutation from components.",
      "A one-time side effect (transient message, navigation after save) is not state: in StateFlow it would redisplay on every rotation. An event channel (Channel or non-replaying SharedFlow) delivers it once; UI consumes it in LaunchedEffect. Distinguishing 'what the screen is now' (state) from 'what just happened' (effect) prevents classic ghost messages and duplicate navigations.",
      "SavedStateHandle inside ViewModel keeps small identifiers surviving process death, so the ViewModel rebuilds state by fetching from the repository on return. Testing a ViewModel without UI: a fake repository with controlled flows, sent events, and expected state sequences; screen logic tested without an emulator is faster and more honest than manual taps.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الطبقات، هذا ViewModel عدّاد بحالة واحدة: الشاشة تعرض وترسل حدثًا فقط. دوّر الجهاز ولاحظ بقاء العدد.",
          ],
          en: [
            "Before layers, here is a counter ViewModel with one state: the screen displays and sends an event only. Rotate and watch the count persist.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'class CounterViewModel : ViewModel() {\n    private val _state = MutableStateFlow(0)\n    val state: StateFlow<Int> = _state.asStateFlow()\n    fun onTap() { _state.update { it + 1 } }\n}\n\n@Composable\nfun CounterScreen(vm: CounterViewModel = viewModel()) {\n    val count by vm.state.collectAsStateWithLifecycle()\n    Button(onClick = vm::onTap) { Text("نقرات: $count") }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `CounterViewModel : ViewModel()` مالك حالة يعيش أطول من الشاشة وينجو من التدوير. (2) `MutableStateFlow(0)` حالة خاصة قابلة للتعديل داخل ViewModel فقط. (3) `state: StateFlow<Int>` نسخة عامة للقراءة فقط؛ الواجهة لا تعدّل مباشرة. (4) `onTap()` حدث معلن يحدّث الحالة ذريًا بـupdate. (5) `collectAsStateWithLifecycle()` الشاشة تجمع الحالة بوعي دورة حياة فتتوقف مخفية. (6) `Button(onClick = vm::onTap)` حدث يصعد وبيانات تنزل: تدفق أحادي كامل. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `CounterViewModel : ViewModel()` is a state owner outliving the screen and surviving rotation. (2) `MutableStateFlow(0)` is private mutable state inside the ViewModel only. (3) `state: StateFlow<Int>` is the public read-only version; UI never mutates directly. (4) `onTap()` is a declared event updating state atomically with update. (5) `collectAsStateWithLifecycle()` collects lifecycle-aware, stopping while hidden. (6) `Button(onClick = vm::onTap)`: event up, data down—complete unidirectional flow. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "عداد يبقى بعد التدوير لأن حالته في ViewModel",
        },
      },
      {
        title: {
          ar: "حالة شاشة واحدة وأحداث وآثار لمرة واحدة",
          en: "One screen state, events, and one-time effects",
        },
        paragraphs: {
          ar: [
            "حالة شاشة واحدة صنف بيانات يجمع التحميل والبيانات والخطأ واختيارات المستخدم، فلا تتضارب أعلام متناثرة (isLoading وerror وdata بتركيبات مستحيلة). التحديث بـcopy من الحالة الحالية ذريًا عبر update. والواجهة دالة نقية من الحالة: لكل تركيبة حالة رسم محدد قابل للمعاينة والاختبار بلقطات.",
            "آثار لمرة واحدة بقناة منفصلة: نجاح حفظ يعرض رسالة وينتقل مرة، وفشل يعرض خطأ مرة. لو وضعت الرسالة في الحالة لعادت بعد التدوير شبحًا. قناة أحداث بلا إعادة تشغيل مع استهلاك واعٍ بدورة الحياة هي النمط القياسي، وبديلها حالة أثر تُستهلك وتُصفّر صراحة عند العرض.",
          ],
          en: [
            "One screen-state data class gathers loading, data, error, and user selections, so scattered flags never form impossible combinations (isLoading, error, data). Updates use copy from current state atomically via update. UI is a pure function of state: each state combination has a defined drawing, previewable and snapshot-testable.",
            "One-time effects use a separate channel: save success shows a message and navigates once; failure shows an error once. Putting the message in state would resurrect it after rotation as a ghost. A non-replaying event channel consumed lifecycle-aware is the standard pattern; the alternative is an effect state explicitly consumed and cleared on display.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "data class LessonsUiState(\n    val loading: Boolean = true,\n    val lessons: List<LessonUi> = emptyList(),\n    val error: String? = null,\n)\n\nsealed interface LessonsEffect {\n    data class ShowMessage(val text: String) : LessonsEffect\n    data object NavigateHome : LessonsEffect\n}",
          explanation: {
            ar: "حالة واحدة متماسكة للرسم، وآثار مختومة منفصلة لما يحدث مرة واحدة؛ الخلط بينهما مصدر رسائل شبحية.",
            en: "One coherent state for drawing, separate sealed effects for what happens once; mixing them sources ghost messages.",
          },
          expectedOutput: "شاشة ترسم من حالة واحدة ورسائل لا تتكرر بالتدوير",
        },
        table: {
          title: {
            ar: "قرار: حالة أم أثر؟",
            en: "Decision: state or effect?",
          },
          headers: {
            ar: ["الشيء", "النوع", "لماذا"],
            en: ["Thing", "Kind", "Why"],
          },
          rows: [
            {
              cellsAr: ["قائمة دروس معروضة", "حالة", "ما الشاشة عليه الآن"],
              cellsEn: [
                "Displayed lesson list",
                "State",
                "What the screen is now",
              ],
            },
            {
              cellsAr: [
                "رسالة «تم الحفظ»",
                "أثر مرة واحدة",
                "حدث للتو لا يتكرر بالتدوير",
              ],
              cellsEn: [
                "'Saved' message",
                "One-time effect",
                "Just happened; must not repeat on rotation",
              ],
            },
            {
              cellsAr: ["نص بحث مكتوب", "حالة", "يبقى ويُستعاد"],
              cellsEn: ["Typed search text", "State", "Persists and restores"],
            },
            {
              cellsAr: [
                "تنقل بعد نجاح",
                "أثر مرة واحدة",
                "إجراء لحظي لا وصف شاشة",
              ],
              cellsEn: [
                "Navigate after success",
                "One-time effect",
                "Momentary action, not screen description",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رسالة في الحالة شبح بعد التدوير",
            en: "Warning: a message in state is a ghost after rotation",
          },
          body: {
            ar: "حالة تُعاد قراءتها عند كل إعادة إنشاء؛ رسالة نجاح فيها تظهر مجددًا بعد كل تدوير حتى تُصفّر يدويًا.",
            en: "State is re-read on every recreation; a success message inside it reappears after each rotation until manually cleared.",
          },
        },
      },
      {
        title: {
          ar: "حدود الطبقات واختبار ViewModel",
          en: "Layer boundaries and ViewModel testing",
        },
        paragraphs: {
          ar: [
            "ViewModel يعتمد على واجهة مستودع لا تنفيذ شبكة أو قاعدة مباشرة، فيُستبدل بوهمي في الاختبار والمعاينة. طبقة المجال (Use Cases) تُضاف عند منطق معقد يتكرر بين شاشات أو يدمج مستودعات، لا كطقس لكل عملية بسيطة. قاعدة حدود: الواجهة لا تعرف JSON ولا SQL، والبيانات لا تعرف Compose ولا ألوانًا.",
            "اختبار ViewModel: مستودع وهمي يبث حالات مضبوطة، إرسال أحداث، وتأكيد تسلسل حالات الشاشة والآثار. اختبارات سريعة على JVM بلا محاكي تغطي منطق الشاشة كله، واختبارات واجهة قليلة تثبت الربط البصري. هذا التوزيع هرم اختبار عملي ستعمقه في درس الاختبارات.",
          ],
          en: [
            "ViewModel depends on a repository interface, not direct network or database implementation, so it swaps with a fake in tests and previews. The domain layer (use cases) is added for complex logic repeated across screens or merging repositories, not as ritual for every simple operation. Boundary rule: UI knows no JSON or SQL; data knows no Compose or colors.",
            "ViewModel testing: a fake repository emitting controlled states, sending events, asserting screen-state and effect sequences. Fast JVM tests without an emulator cover all screen logic; few UI tests prove visual wiring. This distribution is a practical test pyramid deepened in the testing lesson.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "class LessonsViewModel(\n    private val repo: LessonRepository\n) : ViewModel() {\n    val state: StateFlow<LessonsUiState> = repo.lessons()\n        .map { LessonsUiState(loading = false, lessons = it) }\n        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000),\n            LessonsUiState())\n}",
          explanation: {
            ar: "حالة مشتقة من تدفق المستودع بـstateIn واشتراك واعٍ بالمشتركين؛ لا نسخ يدوي ولا تجميع بلا مستمع.",
            en: "State derived from the repository flow via stateIn with subscriber-aware sharing; no manual copying or collecting without listeners.",
          },
          expectedOutput: "حالة شاشة تتبع بيانات المستودع تلقائيًا",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: WhileSubscribed بمهلة قصيرة",
            en: "Tip: WhileSubscribed with a short timeout",
          },
          body: {
            ar: "مهلة خمس ثوانٍ تبقي التدفق حيًا عبر تدوير سريع دون إبقاء عمل بلا شاشة إلى الأبد.",
            en: "A five-second timeout keeps the flow alive across quick rotation without keeping work screenless forever.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق شاشة داخل مكوّن واجهة",
          en: "Mistake: screen logic inside a UI component",
        },
        body: {
          ar: "مكوّن يجلب ويحسب ويقرر لا يُختبر ويموت بالتدوير؛ ViewModel مالك منطق وحالة.",
          en: "A component fetching, computing, and deciding is untestable and dies on rotation; ViewModel owns logic and state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلام حالة متناثرة بتركيبات مستحيلة",
          en: "Mistake: scattered state flags with impossible combinations",
        },
        body: {
          ar: "تحميل وخطأ وبيانات معًا بلا معنى؛ حالة شاشة واحدة متماسكة تمنع التركيبات المستحيلة.",
          en: "Loading, error, and data together meaninglessly; one coherent screen state prevents impossible combinations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع تدفق بلا وعي دورة حياة",
          en: "Mistake: collecting a flow without lifecycle awareness",
        },
        body: {
          ar: "تجميع وشاشة مخفية يهدر عملًا وقد يحدّث واجهة ميتة؛ collectAsStateWithLifecycle دائمًا.",
          en: "Collecting while hidden wastes work and may update a dead UI; always collectAsStateWithLifecycle.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ViewModel قائمة بحالة واحدة",
          en: "Exercise: list ViewModel with one state",
        },
        prompt: {
          ar: "ابنِ ViewModel قائمة دروس من مستودع وهمي بحالة تحميل وبيانات وخطأ، وشاشة ترسم كل حالة.",
          en: "Build a lesson-list ViewModel from a fake repository with loading/data/error state and a screen drawing each state.",
        },
        requirements: {
          ar: [
            "حالة شاشة واحدة لا أعلام متناثرة.",
            "أثر رسالة منفصل لا يتكرر بالتدوير.",
          ],
          en: [
            "One screen state, no scattered flags.",
            "Separate message effect not repeating on rotation.",
          ],
        },
        hint: {
          ar: "StateFlow خاص وعام للقراءة، وأحداث دوال معلنة.",
          en: "Private StateFlow, public read-only, events as declared functions.",
        },
        solution: {
          language: "kotlin",
          code: "class LessonsViewModel(private val repo: LessonRepository) : ViewModel() {\n    private val _state = MutableStateFlow(LessonsUiState())\n    val state = _state.asStateFlow()\n    init {\n        viewModelScope.launch {\n            repo.lessons().collect { lessons ->\n                _state.update { it.copy(loading = false, lessons = lessons) }\n            }\n        }\n    }\n}",
          explanation: {
            ar: "حالة واحدة تحدّث ذريًا من تدفق المستودع داخل نطاق ViewModel.",
            en: "One state updated atomically from the repository flow inside ViewModel scope.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار ViewModel بوهمي",
          en: "Exercise: ViewModel test with a fake",
        },
        prompt: {
          ar: "اكتب اختبار JVM لمستودع وهمي يبث قائمة ثم خطأ، وأكّد تسلسل حالات الشاشة المتوقع.",
          en: "Write a JVM test with a fake repository emitting a list then an error; assert the expected screen-state sequence.",
        },
        requirements: {
          ar: [
            "اختبار يعمل بلا محاكي.",
            "حالات تحميل ونجاح وخطأ مؤكدة بالترتيب.",
          ],
          en: [
            "Test runs without an emulator.",
            "Loading, success, and error states asserted in order.",
          ],
        },
        hint: {
          ar: "تدفق وهمي مضبوط بـMutableStateFlow في الاختبار.",
          en: "A controlled fake flow with MutableStateFlow in the test.",
        },
        solution: {
          language: "kotlin",
          code: "class FakeRepo : LessonRepository {\n    val flow = MutableStateFlow<List<LessonUi>>(emptyList())\n    override fun lessons() = flow\n}\n// في الاختبار: غيّر flow وأكّد حالة ViewModel بعد كل تغيير",
          explanation: {
            ar: "وهمي بتدفق مضبوط يجعل منطق الشاشة قابلًا لاختبار حتمي سريع.",
            en: "A fake with a controlled flow makes screen logic deterministically and quickly testable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقات واجهة وبيانات ومجال اختياري بحدود اعتماد واضحة.",
      "ViewModel يملك حالة شاشة واحدة وينجو من التدوير ويموت بمغادرة الوجهة.",
      "أحداث تصعد وبيانات تنزل؛ حالة للرسم وأثر منفصل لمرة واحدة.",
      "تجميع واعٍ بدورة الحياة وSavedStateHandle للمعرفات الصغيرة.",
      "ViewModel يعتمد واجهة مستودع فيُختبر بوهمي بلا محاكي.",
    ],
    takeawaysEn: [
      "UI, data, and optional domain layers with clear dependency boundaries.",
      "ViewModel owns one screen state, survives rotation, dies leaving the destination.",
      "Events up, data down; state for drawing, separate effect for once.",
      "Lifecycle-aware collection and SavedStateHandle for small identifiers.",
      "ViewModel depends on a repository interface, testable with a fake, no emulator.",
    ],
    glossary: [
      {
        term: "نموذج العرض (ViewModel)",
        definition: {
          ar: "مالك حالة شاشة ومنطقها يعيش أطول منها.",
          en: "Screen state/logic owner outliving the screen.",
        },
      },
      {
        term: "تدفق الحالة (StateFlow)",
        definition: {
          ar: "تدفق بقيمة حالية دائمًا ينشر تحديثات الحالة.",
          en: "A flow always holding a current value, publishing state updates.",
        },
      },
      {
        term: "تدفق أحادي الاتجاه (UDF)",
        definition: {
          ar: "أحداث تصعد وبيانات تنزل لمصدر حقيقة واحد.",
          en: "Events up, data down, to one source of truth.",
        },
      },
      {
        term: "الأثر الجانبي لمرة واحدة (One-Time Effect)",
        definition: {
          ar: "رسالة أو تنقل يحدث مرة لا حالة دائمة.",
          en: "A message or navigation happening once, not durable state.",
        },
      },
      {
        term: "المستودع (Repository)",
        definition: {
          ar: "واجهة واحدة لمصدر بيانات وحقيقة التطبيق.",
          en: "One interface to a data source and app truth.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "data class LessonsUiState(\n    val loading: Boolean = true,\n    val lessons: List<LessonUi> = emptyList(),\n    val error: String? = null,\n)\n\nsealed interface LessonsEffect {\n    data class ShowMessage(val text: String) : LessonsEffect\n    data object NavigateHome : LessonsEffect\n}",
    quiz: [
      {
        questionAr: "رسالة «تم الحفظ» تظهر مجددًا بعد كل تدوير. سبب وعلاج؟",
        questionEn:
          "A 'Saved' message reappears after every rotation. Cause and cure?",
        optionsAr: [
          "الرسالة في حالة الشاشة؛ انقلها لقناة أثر لمرة واحدة",
          "التدوير يعيد إرسال الحفظ للخادم",
          "الشاشة تحتاج قفل تدوير",
          "الرسالة يجب أن تبقى دائمًا",
        ],
        optionsEn: [
          "The message is in screen state; move it to a one-time effect channel",
          "Rotation resends the save to the server",
          "The screen needs rotation lock",
          "The message must stay forever",
        ],
        answer: 0,
        explanationAr: "الحالة تُقرأ عند إعادة الإنشاء؛ الأثر يُستهلك مرة.",
        explanationEn:
          "State is re-read on recreation; an effect is consumed once.",
      },
      {
        questionAr:
          "شاشة تجلب شبكة وتحسب وترسم في مكوّن واحد وتموت بالتدوير. إعادة هيكلة؟",
        questionEn:
          "A screen fetches, computes, and draws in one component and dies on rotation. Restructure?",
        optionsAr: [
          "نسخ المنطق في كل مكوّن ابن",
          "ViewModel يملك حالة ومنطقًا والمكوّن يرسم ويرسل أحداثًا",
          "متغيرات عامة لحالة الشاشة",
          "إعادة جلب عند كل إعادة رسم",
        ],
        optionsEn: [
          "Copy logic into every child component",
          "ViewModel owns state/logic; the component draws and sends events",
          "Global variables for screen state",
          "Refetch on every redraw",
        ],
        answer: 1,
        explanationAr: "فصل طبقة عرض: منطق في ViewModel ورسم نقي في الواجهة.",
        explanationEn:
          "UI-layer separation: logic in ViewModel, pure drawing in UI.",
      },
      {
        questionAr:
          "أعلام isLoading وerror وdata تظهر معًا بتركيبة مستحيلة. علاج نموذجة؟",
        questionEn:
          "isLoading, error, and data flags appear together impossibly. Modeling cure?",
        optionsAr: [
          "أعلام أكثر للتحكم بالتركيبات",
          "تجاهل التركيبات النادرة",
          "حالة شاشة واحدة متماسكة أو مختومة تمنع التركيبات المستحيلة",
          "رسم كل شيء دائمًا معًا",
        ],
        optionsEn: [
          "More flags to control combinations",
          "Ignore rare combinations",
          "One coherent or sealed screen state preventing impossible combinations",
          "Always draw everything together",
        ],
        answer: 2,
        explanationAr: "النموذج الصحيح يجعل المستحيل غير قابل للتمثيل.",
        explanationEn: "Correct modeling makes the impossible unrepresentable.",
      },
      {
        questionAr: "تجميع StateFlow يستمر وشاشة مخفية في الخلفية. إصلاح؟",
        questionEn:
          "StateFlow collection continues while the screen is hidden in background. Fix?",
        optionsAr: [
          "إلغاء التدفق نهائيًا عند أول إخفاء",
          "تجميع أسرع لتعويض الهدر",
          "إبقاء الشاشة مضيئة دائمًا",
          "collectAsStateWithLifecycle لوعي دورة الحياة",
        ],
        optionsEn: [
          "Cancel the flow permanently at first hide",
          "Collect faster to compensate waste",
          "Keep the screen always lit",
          "collectAsStateWithLifecycle for lifecycle awareness",
        ],
        answer: 3,
        explanationAr: "التجميع الواعي يتوقف مخفيًا ويستأنف ظاهرًا.",
        explanationEn:
          "Lifecycle-aware collection stops hidden and resumes visible.",
      },
    ],
  },
  {
    slug: "coroutines-flow-structured-concurrency",
    titleAr:
      "الكوروتينات (Coroutines) والتدفقات (Flow) والتزامن المهيكل (Structured Concurrency)",
    titleEn: "Coroutines, Flow, and structured concurrency",
    summaryAr:
      "عمل أندرويد غير متزامن بطبيعته: شبكة وقاعدة وملفات لا يجب أن تجمّد الواجهة. الكوروتينات تكتب غير المتزامن بصياغة متزامنة الشكل، والتزامن المهيكل يربط عمر كل عمل بنطاق مالكه فيُلغى تلقائيًا، وFlow ينشر قيمًا متعددة عبر الزمن لحالة وبيانات حية. هذا الدرس يمنع تسرب أعمال وإلغاءات منسية وأخطاء خيوط كلاسيكية.",
    summaryEn:
      "Android work is inherently asynchronous: network, database, and files must not freeze UI. Coroutines write async code in synchronous-looking syntax, structured concurrency ties each job's lifetime to its owner's scope for automatic cancellation, and Flow publishes multiple values over time for live state and data. This lesson prevents leaked work, forgotten cancellation, and classic threading bugs.",
    duration: "95 دقيقة",
    source: "https://developer.android.com/kotlin/coroutines",
    prerequisitesAr: [
      "درس MVVM وViewModel وStateFlow.",
      "دوال Kotlin ولامبدا من درس الأساسيات.",
    ],
    prerequisitesEn: [
      "The MVVM, ViewModel, and StateFlow lesson.",
      "Kotlin functions and lambdas from the essentials lesson.",
    ],
    objectivesAr: [
      "كتابة دوال معلقة (suspend) ونداؤها من نطاقات صحيحة دون حجب خيط الواجهة.",
      "اختيار المرسلات (Dispatchers): Main وIO وDefault بحسب طبيعة العمل.",
      "تطبيق التزامن المهيكل: نطاقات وأبناء وإلغاء تعاوني ومعالجة استثناءات.",
      "استخدام Flow وStateFlow وSharedFlow وتحويلاتها ومشغلاتها الأساسية.",
      "تجنب GlobalScope وتسرب أعمال وإلغاءات تبتلع CancellationException.",
    ],
    objectivesEn: [
      "Write suspend functions and call them from correct scopes without blocking the UI thread.",
      "Choose dispatchers Main, IO, and Default by work nature.",
      "Apply structured concurrency: scopes, children, cooperative cancellation, and exception handling.",
      "Use Flow, StateFlow, SharedFlow, and their core transforms and operators.",
      "Avoid GlobalScope, leaked work, and swallowing CancellationException.",
    ],
    explanationAr: [
      "الدالة المعلقة (suspend) تستطيع التوقف دون حجب خيط: تنتظر شبكة أو قاعدة فيتحرر خيط الواجهة للرسم واللمس، وتستأنف عند وصول النتيجة بصياغة تبدو متسلسلة. الكوروتينة عمل خفيف يطلقه نطاق (Scope) كـviewModelScope أو lifecycleScope، ومرسل (Dispatcher) يقرر خيط التنفيذ: Main للواجهة، وIO للشبكة والملفات والقاعدة، وDefault لحساب كثيف على المعالج.",
      "التزامن المهيكل (Structured Concurrency) قانون العمر: كل كوروتينة ابنة نطاق، وإلغاء الأب يلغي أبناءه، وخطأ ابن ينتشر للأب، ولا عمل يتيم يتسرب بعد موت شاشته. GlobalScope يكسر القانون فيطلق عملًا بلا مالك يلغي أو يراقب؛ تجنبه في شيفرة تطبيق. الإلغاء تعاوني: نقاط تعليق تفحصه، وحلقات حساب طويلة يجب أن تفحص isActive أو تستدعي ensureActive، وابتلاع CancellationException في catch عام يكسر الإلغاء فيجب إعادة رميه دائمًا.",
      "Flow تدفق بارد لقيم متعددة عبر الزمن: لا يعمل حتى يُجمّع، وكل مجمّع يشغّل مصدره. StateFlow تدفق ساخن بقيمة حالية لحالة الشاشة، وSharedFlow لأحداث بلا قيمة حالية. تحويلات map وfilter وcombine وflatMapLatest تبني خطوط بيانات تعبيرية، وflatMapLatest تحديدًا يلغي بحثًا سابقًا عند كتابة حرف جديد فيمنع نتائج قديمة تتجاوز حديثة.",
      "معالجة الأخطاء في التزامن المهيكل: استثناء في launch ينتشر للأب وقد ينهي النطاق، وفي async يُحفظ حتى await. مشرف (SupervisorJob) يعزل فشل ابن عن إخوته حيث يلزم. القاعدة العملية: أعمال شاشة في viewModelScope، وأعمال واجهة لحظية في lifecycleScope، ولا نطاق مخترع بلا مالك وعمر واضحين.",
    ],
    explanationEn: [
      "A suspend function can pause without blocking a thread: it waits for network or database freeing the UI thread for drawing and touch, resuming when the result arrives in seemingly sequential syntax. A coroutine is lightweight work launched by a scope like viewModelScope or lifecycleScope; a dispatcher decides the execution thread: Main for UI, IO for network/files/database, Default for CPU-heavy computation.",
      "Structured concurrency is the lifetime law: every coroutine is a scope's child, cancelling the parent cancels children, a child's error propagates to the parent, and no orphan work leaks after its screen dies. GlobalScope breaks the law launching ownerless work nobody cancels or watches; avoid it in app code. Cancellation is cooperative: suspension points check it, long compute loops must check isActive or call ensureActive, and swallowing CancellationException in a general catch breaks cancellation—it must always be rethrown.",
      "Flow is a cold stream of multiple values over time: it does not run until collected, and each collector runs its source. StateFlow is a hot flow with a current value for screen state; SharedFlow is for events without a current value. Transforms map, filter, combine, and flatMapLatest build declarative data pipelines; flatMapLatest specifically cancels a previous search on a new keystroke, preventing stale results overtaking fresh ones.",
      "Error handling in structured concurrency: an exception in launch propagates to the parent and may end the scope; in async it is held until await. A SupervisorJob isolates a child's failure from siblings where needed. Practical rule: screen work in viewModelScope, momentary UI work in lifecycleScope, and no invented scope without a clear owner and lifetime.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل النظرية، هذه دالة معلقة تنتظر ثانية دون تجميد الشاشة ثم تعيد تحية. لاحظ أن الواجهة تبقى مستجيبة أثناء الانتظار.",
          ],
          en: [
            "Before theory, here is a suspend function waiting a second without freezing the screen, then returning a greeting. Notice the UI stays responsive while waiting.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'suspend fun loadGreeting(): String {\n    delay(1_000) // انتظار بلا حجب خيط\n    return "مرحبًا من الشبكة"\n}\n\nclass HomeViewModel : ViewModel() {\n    fun load() {\n        viewModelScope.launch {\n            val text = loadGreeting()\n            println(text)\n        }\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `suspend fun loadGreeting()` دالة تستطيع التوقف والاستئناف دون حجب خيط. (2) `delay(1_000)` انتظار ثانية يحرر الخيط للواجهة بدل تجميده كـThread.sleep. (3) `return` يعيد التحية بعد الانتظار كدالة عادية الشكل. (4) `viewModelScope.launch` يطلق كوروتينة ابنة نطاق ViewModel تُلغى بمغادرة الشاشة. (5) `val text = loadGreeting()` نداء معلق بصياغة متسلسلة مقروءة بلا ردود نداء متداخلة. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `suspend fun loadGreeting()` can pause and resume without blocking a thread. (2) `delay(1_000)` waits a second freeing the thread for UI instead of freezing it like Thread.sleep. (3) `return` gives the greeting after waiting, in ordinary function shape. (4) `viewModelScope.launch` launches a coroutine child of the ViewModel scope, cancelled when leaving the screen. (5) `val text = loadGreeting()` is a suspend call in readable sequential syntax without nested callbacks. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput:
            "بعد ثانية: مرحبًا من الشبكة، والواجهة مستجيبة طوال الانتظار",
        },
      },
      {
        title: {
          ar: "مرسلات ونطاقات وإلغاء تعاوني",
          en: "Dispatchers, scopes, and cooperative cancellation",
        },
        paragraphs: {
          ar: [
            "المرسل قرار خيط: Main يرسم ويلمس فقط، وIO مجمع خيوط واسع لانتظار شبكة وقاعدة وملفات، وDefault بعدد أنوية المعالج لحساب كثيف كمعالجة صورة أو فرز ضخم. withContext يبدّل المرسل داخل كوروتينة ويعود تلقائيًا. حجب Main بعمل ثقيل يسبب إطارات ساقطة ثم ANR «التطبيق لا يستجيب» إن طال.",
            "الإلغاء تعاوني: delay ونداءات معلقة قياسية تستجيب له، وحلقة حساب بلا تعليق تتجاهله حتى تفحص isActive. catch عام يبتلع CancellationException فيحوّل إلغاءً مقصودًا إلى عمل يستمر شبحًا؛ أعد رميه دائمًا أو امسك استثناءات محددة. وموارد تُغلق في finally أو use لتنظيف مضمون عند الإلغاء.",
          ],
          en: [
            "Dispatcher is a thread decision: Main only draws and touches, IO is a wide thread pool for waiting on network/database/files, Default is CPU-core-sized for heavy computation like image processing or huge sorting. withContext switches dispatcher inside a coroutine and returns automatically. Blocking Main with heavy work causes dropped frames then ANR 'app not responding' if prolonged.",
            "Cancellation is cooperative: delay and standard suspend calls respond to it; a compute loop without suspension ignores it until checking isActive. A general catch swallowing CancellationException turns intended cancellation into ghost work continuing; always rethrow it or catch specific exceptions. Resources close in finally or use for guaranteed cleanup on cancellation.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "suspend fun loadLessons(): List<LessonUi> =\n    withContext(Dispatchers.IO) {\n        // شبكة وقاعدة هنا بعيدًا عن خيط الواجهة\n        api.fetchLessons().map { it.toUi() }\n    }",
          explanation: {
            ar: "withContext(IO) ينقل الانتظار لخيوط إدخال/إخراج ويعيد النتيجة لسياق النداء؛ الواجهة لا تتجمد لحظة.",
            en: "withContext(IO) moves waiting to IO threads and returns the result to the calling context; UI never freezes.",
          },
          expectedOutput: "قائمة دروس محملة دون تجميد واجهة",
        },
        table: {
          title: {
            ar: "قرار: مرسل بحسب العمل",
            en: "Decision: dispatcher by work",
          },
          headers: {
            ar: ["العمل", "المرسل", "مثال"],
            en: ["Work", "Dispatcher", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "رسم ولمس وحالة واجهة",
                "Main",
                "تحديث StateFlow للشاشة",
              ],
              cellsEn: [
                "Drawing, touch, UI state",
                "Main",
                "Updating screen StateFlow",
              ],
            },
            {
              cellsAr: [
                "شبكة وقاعدة وملفات",
                "IO",
                "Retrofit وRoom وقراءة ملف",
              ],
              cellsEn: [
                "Network, database, files",
                "IO",
                "Retrofit, Room, file reading",
              ],
            },
            {
              cellsAr: ["حساب كثيف معالج", "Default", "فرز ضخم ومعالجة صورة"],
              cellsEn: [
                "CPU-heavy computation",
                "Default",
                "Huge sorting, image processing",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: GlobalScope عمل يتيم بلا مالك",
            en: "Warning: GlobalScope is ownerless orphan work",
          },
          body: {
            ar: "عمل بلا نطاق مالك لا يُلغى بموت شاشة ولا تُراقب أخطاؤه؛ كل عمل له مالك وعمر معلنان.",
            en: "Work without an owning scope is not cancelled on screen death nor are its errors watched; every job has a declared owner and lifetime.",
          },
        },
      },
      {
        title: {
          ar: "Flow خطوط بيانات: بحث يلغي سابقه",
          en: "Flow data pipelines: search cancelling its predecessor",
        },
        paragraphs: {
          ar: [
            "بحث فوري مثال Flow الكلاسيكي: نص بحث تدفق، debounce ينتظر توقف الكتابة، وdistinctUntilChanged يمنع تكرار القيمة نفسها، وflatMapLatest يلغي طلب البحث السابق عند حرف جديد فلا تصل نتائج قديمة بعد حديثة. خط بيانات تعبيري واحد يحل محل مؤقتات وأعلام إلغاء يدوية هشة.",
            "combine يدمج تدفقين عند تغير أيٍّ منهما (قائمة ومرشح مثلًا)، وcatch يحوّل خطأ مصدر إلى حالة خطأ شاشة، وflowOn ينقل عمل المصدر لمرسل IO بينما التجميع على Main. مشغلات قليلة متقنة تغطي أغلب خطوط بيانات التطبيقات الحقيقية.",
          ],
          en: [
            "Instant search is the classic Flow example: search text is a flow, debounce waits for typing to pause, distinctUntilChanged prevents repeating the same value, and flatMapLatest cancels the previous search request on a new character so stale results never arrive after fresh ones. One declarative pipeline replaces fragile manual timers and cancellation flags.",
            "combine merges two flows when either changes (list and filter, say), catch turns a source error into a screen error state, and flowOn moves source work to IO while collection stays on Main. A few mastered operators cover most real app data pipelines.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "val results: StateFlow<List<LessonUi>> = query\n    .debounce(300)\n    .distinctUntilChanged()\n    .flatMapLatest { q -> repo.search(q) }\n    .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000),\n        emptyList())",
          explanation: {
            ar: "خط بحث كامل: انتظار توقف كتابة، منع تكرار، إلغاء بحث سابق، ونشر نتيجة كحالة شاشة.",
            en: "A complete search pipeline: typing-pause wait, dedup, previous-search cancellation, and publishing results as screen state.",
          },
          expectedOutput: "نتائج بحث حديثة دائمًا بلا سباق طلبات قديمة",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: flatMapLatest للبحث وflatMapConcat للترتيب الصارم",
            en: "Tip: flatMapLatest for search, flatMapConcat for strict order",
          },
          body: {
            ar: "اختيار مشغل التسطيح قرار دلالي: أحدث فقط للبحث، وترتيب كامل لمعالجة يجب أن تكتمل كلها.",
            en: "Flattening operator choice is semantic: latest-only for search, full order for processing that must all complete.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمل ثقيل على خيط الواجهة Main",
          en: "Mistake: heavy work on the Main UI thread",
        },
        body: {
          ar: "إطارات ساقطة ثم ANR؛ شبكة وقاعدة على IO وحساب كثيف على Default.",
          en: "Dropped frames then ANR; network/database on IO, heavy compute on Default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ابتلاع CancellationException",
          en: "Mistake: swallowing CancellationException",
        },
        body: {
          ar: "إلغاء مقصود يتحول عملًا شبحًا يستمر؛ أعد رميه دائمًا وامسك استثناءات محددة.",
          en: "Intended cancellation becomes ghost work continuing; always rethrow it and catch specific exceptions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: GlobalScope لعمل شاشة",
          en: "Mistake: GlobalScope for screen work",
        },
        body: {
          ar: "عمل يتيم لا يموت بموت شاشته ويسرب موارد وأخطاء؛ viewModelScope مالك واضح.",
          en: "Orphan work does not die with its screen, leaking resources and errors; viewModelScope is a clear owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحميل متوازٍ بنتيجتين",
          en: "Exercise: parallel loading of two results",
        },
        prompt: {
          ar: "حمّل ملف مستخدم ودروسه بالتوازي بـasync وawait داخل coroutineScope، وعرضهما معًا أو خطأ واحدًا مفهومًا.",
          en: "Load a user profile and their lessons in parallel with async/await inside coroutineScope; show both or one understandable error.",
        },
        requirements: {
          ar: [
            "التحميلان متوازيان لا متسلسلان.",
            "فشل أحدهما لا يترك عملًا يتيمًا.",
          ],
          en: [
            "Both loads are parallel, not sequential.",
            "Failure of one leaves no orphan work.",
          ],
        },
        hint: {
          ar: "async داخل coroutineScope يربط العمر والأخطاء بالأب.",
          en: "async inside coroutineScope ties lifetime and errors to the parent.",
        },
        solution: {
          language: "kotlin",
          code: "suspend fun loadHome(): HomeData = coroutineScope {\n    val profile = async { api.profile() }\n    val lessons = async { api.lessons() }\n    HomeData(profile.await(), lessons.await())\n}",
          explanation: {
            ar: "توازٍ مهيكل: نتيجتان معًا وعمر مرتبط بالأب إلغاءً وخطأً.",
            en: "Structured parallelism: two results together, lifetime tied to the parent in cancellation and error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط بحث Flow كامل",
          en: "Exercise: complete Flow search pipeline",
        },
        prompt: {
          ar: "ابنِ بحثًا فوريًا بـdebounce وdistinctUntilChanged وflatMapLatest، واختبر كتابة سريعة لا تعرض نتائج قديمة.",
          en: "Build instant search with debounce, distinctUntilChanged, and flatMapLatest; test fast typing never showing stale results.",
        },
        requirements: {
          ar: ["طلب سابق يُلغى عند حرف جديد.", "لا نتيجة قديمة تتجاوز حديثة."],
          en: [
            "Previous request cancels on a new character.",
            "No stale result overtakes a fresh one.",
          ],
        },
        hint: {
          ar: "flatMapLatest قلب خط البحث الصحيح.",
          en: "flatMapLatest is the heart of a correct search pipeline.",
        },
        solution: {
          language: "kotlin",
          code: "val results = queryFlow\n    .debounce(250)\n    .distinctUntilChanged()\n    .flatMapLatest { repo.search(it) }",
          explanation: {
            ar: "ثلاثة مشغلات تحل محل مؤقتات وأعلام إلغاء يدوية.",
            en: "Three operators replace manual timers and cancellation flags.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دالة معلقة تنتظر دون حجب خيط وبصياغة متسلسلة مقروءة.",
      "مرسل بحسب العمل: Main واجهة وIO انتظار وDefault حساب.",
      "تزامن مهيكل: كل عمل ابن نطاق يُلغى وينتشر خطؤه بمالكه.",
      "إلغاء تعاوني يُفحص ولا يُبتلع CancellationException أبدًا.",
      "Flow خطوط بيانات تعبيرية وflatMapLatest يلغي بحثًا سابقًا.",
    ],
    takeawaysEn: [
      "A suspend function waits without blocking a thread, in readable sequential syntax.",
      "Dispatcher by work: Main UI, IO waiting, Default computation.",
      "Structured concurrency: every job is a scope child cancelled and error-propagated by its owner.",
      "Cancellation is cooperative, checked, and CancellationException never swallowed.",
      "Flow is declarative data pipelines; flatMapLatest cancels previous search.",
    ],
    glossary: [
      {
        term: "الدالة المعلقة (Suspend Function)",
        definition: {
          ar: "دالة تتوقف وتستأنف دون حجب خيط.",
          en: "A function pausing and resuming without blocking a thread.",
        },
      },
      {
        term: "المرسل (Dispatcher)",
        definition: {
          ar: "يقرر خيط تنفيذ الكوروتينة بحسب العمل.",
          en: "Decides coroutine execution thread by work type.",
        },
      },
      {
        term: "التزامن المهيكل (Structured Concurrency)",
        definition: {
          ar: "ربط عمر كل عمل بنطاق مالكه إلغاءً وخطأً.",
          en: "Tying each job's lifetime to its owning scope in cancellation and error.",
        },
      },
      {
        term: "التدفق (Flow)",
        definition: {
          ar: "قيم متعددة عبر الزمن تُجمّع عند الحاجة.",
          en: "Multiple values over time, collected on demand.",
        },
      },
      {
        term: "الإلغاء التعاوني (Cooperative Cancellation)",
        definition: {
          ar: "عمل يفحص إلغاءه ويتوقف بنظافة.",
          en: "Work checking its cancellation and stopping cleanly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "suspend fun loadLessons(): List<LessonUi> =\n    withContext(Dispatchers.IO) {\n        // شبكة وقاعدة هنا بعيدًا عن خيط الواجهة\n        api.fetchLessons().map { it.toUi() }\n    }",
    quiz: [
      {
        questionAr: "شبكة على خيط Main جمّدت الواجهة وظهر ANR. علاج؟",
        questionEn: "Network on Main froze UI and ANR appeared. Cure?",
        optionsAr: [
          "خيط واجهة أسرع بإعدادات",
          "عمل الانتظار على Dispatchers.IO بدالة معلقة",
          "تجاهل ANR لأنه نادر",
          "حجب أطول حتى تصل النتيجة",
        ],
        optionsEn: [
          "A faster UI thread via settings",
          "Waiting work on Dispatchers.IO with a suspend function",
          "Ignore ANR as rare",
          "Block longer until the result arrives",
        ],
        answer: 1,
        explanationAr: "Main للرسم واللمس فقط؛ الانتظار على IO.",
        explanationEn: "Main is for drawing/touch only; waiting on IO.",
      },
      {
        questionAr: "بحث سريع يعرض نتائج حرف قديم بعد حديث. مشغل علاج؟",
        questionEn:
          "Fast search shows old-character results after fresh ones. Operator cure?",
        optionsAr: [
          "تأخير عرض كل النتائج ثانية",
          "حذف البحث الفوري نهائيًا",
          "flatMapLatest يلغي طلب البحث السابق عند حرف جديد",
          "طلبات متسلسلة بلا إلغاء دائمًا",
        ],
        optionsEn: [
          "Delay displaying all results a second",
          "Delete instant search entirely",
          "flatMapLatest cancelling the previous search on a new character",
          "Sequential requests without cancellation always",
        ],
        answer: 2,
        explanationAr: "أحدث بحث وحده يهم؛ السابق يُلغى هيكليًا.",
        explanationEn:
          "Only the latest search matters; previous cancels structurally.",
      },
      {
        questionAr:
          "catch عام ابتلع CancellationException فاستمر عمل شاشة ميتة. قاعدة؟",
        questionEn:
          "A general catch swallowed CancellationException and dead-screen work continued. Rule?",
        optionsAr: [
          "ابتلاع كل الاستثناءات لاستقرار ظاهري",
          "إلغاء الإلغاء في التطبيق كله",
          "GlobalScope حتى لا يُلغى العمل",
          "إعادة رمي CancellationException دائمًا وامساك استثناءات محددة",
        ],
        optionsEn: [
          "Swallow all exceptions for apparent stability",
          "Disable cancellation app-wide",
          "GlobalScope so work never cancels",
          "Always rethrow CancellationException; catch specific exceptions",
        ],
        answer: 3,
        explanationAr: "الإلغاء إشارة عمر لا خطأ يُخفى.",
        explanationEn:
          "Cancellation is a lifetime signal, not an error to hide.",
      },
      {
        questionAr:
          "عمل شاشة في GlobalScope استمر بعد مغادرتها وسرب موارد. مالك صحيح؟",
        questionEn:
          "Screen work in GlobalScope continued after leaving and leaked resources. Correct owner?",
        optionsAr: [
          "viewModelScope يُلغى بمغادرة الوجهة نهائيًا",
          "نطاق مخترع بلا عمر معلن",
          "خيط جديد يدوي لكل عمل",
          "لا مالك؛ النظام ينظف دائمًا",
        ],
        optionsEn: [
          "viewModelScope, cancelled when finally leaving the destination",
          "An invented scope with no declared lifetime",
          "A manual new thread per job",
          "No owner; the system always cleans up",
        ],
        answer: 0,
        explanationAr: "تزامن مهيكل: مالك وعمر واضحان لكل عمل.",
        explanationEn:
          "Structured concurrency: a clear owner and lifetime per job.",
      },
    ],
  },
  {
    slug: "networking-retrofit-okhttp-json",
    titleAr: "الشبكات بـRetrofit وOkHttp وJSON: عميل API إنتاجي",
    titleEn:
      "Networking with Retrofit, OkHttp, and JSON: a production API client",
    summaryAr:
      "تطبيق متصل يحتاج عميل شبكة منضبطًا: Retrofit يعرّف API كواجهة Kotlin، وOkHttp يدير الاتصال والاعتراضات والتخزين المؤقت، وتسلسل JSON آمن النوع يحوّل الردود لنماذج. هذا الدرس يبني طبقة شبكة بمعايير إنتاج: مهلات وإعادة محاولة مدروسة، أخطاء مصنفة، مصادقة برمز، وسجلات لا تسرب أسرارًا.",
    summaryEn:
      "A connected app needs a disciplined network client: Retrofit defines the API as a Kotlin interface, OkHttp manages connections, interceptors, and caching, and type-safe JSON serialization converts responses to models. This lesson builds a production network layer: considered timeouts and retries, classified errors, token authentication, and logs that never leak secrets.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/training/volley",
    prerequisitesAr: [
      "درس الكوروتينات والتدفقات والتزامن المهيكل.",
      "مفاهيم REST وJSON الأساسية من كورس REST/OpenAPI أو خبرة ويب.",
    ],
    prerequisitesEn: [
      "The coroutines, Flow, and structured concurrency lesson.",
      "Basic REST and JSON concepts from the REST/OpenAPI course or web experience.",
    ],
    objectivesAr: [
      "تعريف API بـRetrofit دوال معلقة ونماذج JSON مسلسلة آمنة النوع.",
      "ضبط OkHttp: مهلات واعتراضات مصادقة وسجل آمن وتخزين مؤقت.",
      "تصنيف أخطاء الشبكة: اتصال وHTTP وتسلسل وأعمال، ورسائل مستخدم مناسبة.",
      "إعادة محاولة بتراجع أسي للطلبات الآمنة فقط دون تكرار دفع أو إنشاء.",
      "فصل نماذج الشبكة (DTO) عن نماذج المجال والواجهة بتحويل صريح.",
    ],
    objectivesEn: [
      "Define an API with Retrofit suspend functions and type-safe serialized JSON models.",
      "Configure OkHttp: timeouts, auth/logging interceptors, and caching.",
      "Classify network errors: connectivity, HTTP, serialization, and business, with fitting user messages.",
      "Retry with exponential backoff for safe requests only, without duplicating payment or creation.",
      "Separate network DTOs from domain/UI models with explicit mapping.",
    ],
    explanationAr: [
      "Retrofit يحوّل واجهة Kotlin معلنة بوسوم HTTP إلى عميل شبكة: دالة معلقة لكل نقطة نهاية، معاملات مسار واستعلام وجسم بأنواع، ورد مسلسل إلى نموذج بيانات. OkHttp تحتها يدير مجمع اتصالات ومهلات واعتراضات (Interceptors) تضيف ترويسات مصادقة وتسجل طلبات وردودًا. تسلسل Kotlinx Serialization أو Moshi يحوّل JSON لنماذج آمنة النوع ويرفض حقولًا ناقصة أو أنواعًا خاطئة عند الحدود لا في عمق الواجهة.",
      "نماذج نقل البيانات (DTO) شكل الخادم كما هو، ونماذج المجال والواجهة شكل تطبيقك؛ تحويل صريح بينهما يعزل تغييرات API عن شاشاتك ويمنع تسرب حقول خادم حساسة أو زائدة للواجهة. حقل خادم جديد لا يكسر تطبيقك إن تجاهلت المجهول بوعي، وحقل محذوف يظهر خطأ تسلسل مصنفًا لا انهيارًا غامضًا.",
      "أخطاء الشبكة طبقات: لا اتصال أو مهلة، وحالة HTTP (401 مصادقة، 404 غير موجود، 429 حد معدل، 500 خادم)، وتسلسل رغم نجاح HTTP، وخطأ أعمال داخل رد ناجح شكليًا. لكل طبقة رسالة وإجراء: إعادة محاولة، تسجيل دخول، انتظار، أو إبلاغ. إعادة المحاولة بتراجع أسي (Exponential Backoff) مع اهتزاز عشوائي للطلبات الآمنة القابلة للتكرار (GET) فقط؛ إعادة POST دفع أو إنشاء بلا مفتاح عدم تكرار (Idempotency Key) قد تكرر العملية مرتين.",
      "أمن الشبكة أساسه HTTPS دائمًا مع رفض نص واضح (Cleartext) في الإنتاج، ورمز مصادقة قصير العمر في ترويسة يضيفها معترض، وتجديد رمز عند 401 بآلية واحدة لا سباق طلبات. سجلات شبكة في التطوير فقط وبتنقيح ترويسات Authorization والبيانات الحساسة؛ سجل إنتاجي مسرب أسوأ من لا سجل. وتثبيت شهادة (Certificate Pinning) قرار مخاطرة تشغيلية يحتاج خطة تدوير قبل اعتماده.",
    ],
    explanationEn: [
      "Retrofit turns a Kotlin interface annotated with HTTP tags into a network client: a suspend function per endpoint, typed path/query/body parameters, and a response serialized to a data model. OkHttp beneath manages connection pooling, timeouts, and interceptors adding auth headers and logging requests/responses. Kotlinx Serialization or Moshi converts JSON to type-safe models, rejecting missing fields or wrong types at the boundary, not deep in UI.",
      "Data transfer objects (DTOs) are the server's shape as-is; domain/UI models are your app's shape; explicit mapping between them isolates API changes from screens and prevents sensitive or excess server fields leaking to UI. A new server field does not break your app if you consciously ignore unknowns; a removed field surfaces as a classified serialization error, not a mysterious crash.",
      "Network errors are layered: no connectivity or timeout; HTTP status (401 auth, 404 missing, 429 rate limit, 500 server); serialization despite HTTP success; and business error inside a formally successful response. Each layer has a message and action: retry, sign in, wait, or report. Retry with exponential backoff and jitter for safe repeatable requests (GET) only; retrying a payment or creation POST without an idempotency key may duplicate the operation.",
      "Network security rests on HTTPS always with cleartext rejected in production, a short-lived auth token in a header added by an interceptor, and token refresh on 401 through one mechanism, not a request race. Network logs in development only, redacting Authorization headers and sensitive data; a leaking production log is worse than none. Certificate pinning is an operational-risk decision needing a rotation plan before adoption.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الاعتراضات والأخطاء، هذا أصغر عميل API: واجهة Retrofit بدالة واحدة تجلب دروسًا. لاحظ أن النداء دالة معلقة عادية الشكل.",
          ],
          en: [
            "Before interceptors and errors, here is the smallest API client: a Retrofit interface with one function fetching lessons. Notice the call looks like an ordinary suspend function.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Serializable\ndata class LessonDto(val id: Int, val title: String)\n\ninterface LessonApi {\n    @GET("lessons")\n    suspend fun lessons(): List<LessonDto>\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `@Serializable data class LessonDto` نموذج JSON بمعرف وعنوان آمني النوع. (2) `interface LessonApi` تعريف API كواجهة Kotlin لا شيفرة اتصال يدوية. (3) `@GET("lessons")` وسم يعلن طريقة HTTP ومسار نقطة النهاية. (4) `suspend fun lessons()` دالة معلقة تنتظر الشبكة دون حجب واجهة. (5) `List<LessonDto>` رد مسلسل تلقائيًا لقائمة نماذج عند نجاح النداء. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `@Serializable data class LessonDto` is a JSON model with type-safe ID and title. (2) `interface LessonApi` defines the API as a Kotlin interface, not manual connection code. (3) `@GET("lessons")` declares the HTTP method and endpoint path. (4) `suspend fun lessons()` waits for network without blocking UI. (5) `List<LessonDto>` is the response auto-serialized to a model list on success. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "نداء lessons() يعيد قائمة دروس مسلسلة من JSON",
        },
      },
      {
        title: {
          ar: "OkHttp باعتراضات ومهلات وسجل آمن",
          en: "OkHttp with interceptors, timeouts, and safe logging",
        },
        paragraphs: {
          ar: [
            "معترض مصادقة يضيف ترويسة Authorization برمز حالي لكل طلب، ومعترض سجل في بناء التطوير فقط بتنقيح الترويسات الحساسة، ومهلات اتصال وقراءة وكتابة مضبوطة بقيم واقعية لا افتراضية منسية. ترتيب الاعتراضات مهم: سجل بعد مصادقة يرى الترويسة فيجب تنقيحها، وسجل قبلها لا يراها. تخزين OkHttp المؤقت يحترم ترويسات Cache-Control من الخادم فيقلل طلبات متكررة.",
            "تجديد الرمز عند 401 بآلية Authenticator واحدة تنسق طلبات متزامنة فلا تتسابق على تجديدات متعددة، وفشل التجديد يحوّل لتسجيل دخول لا حلقة إعادة لا نهائية. رمز وصول قصير العمر ورمز تحديث محمي بتخزين آمن في درس الأمن.",
          ],
          en: [
            "An auth interceptor adds an Authorization header with the current token per request; a logging interceptor exists in debug builds only, redacting sensitive headers; connect/read/write timeouts are set to realistic values, not forgotten defaults. Interceptor order matters: logging after auth sees the header and must redact it; logging before does not. OkHttp caching respects server Cache-Control headers, reducing repeated requests.",
            "Token refresh on 401 uses one Authenticator mechanism coordinating concurrent requests so they do not race multiple refreshes; refresh failure routes to sign-in, not an infinite retry loop. Short-lived access token and refresh token in secure storage come in the security lesson.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val client = OkHttpClient.Builder()\n    .connectTimeout(10, TimeUnit.SECONDS)\n    .readTimeout(20, TimeUnit.SECONDS)\n    .addInterceptor { chain ->\n        val request = chain.request().newBuilder()\n            .header("Authorization", "Bearer ${tokenStore.token()}")\n            .build()\n        chain.proceed(request)\n    }\n    .build()',
          explanation: {
            ar: "معترض واحد يضيف رمز المصادقة لكل طلب ومهلات صريحة؛ لا ترويسات مبعثرة في كل نداء ولا انتظار بلا حد.",
            en: "One interceptor adds the auth token to every request with explicit timeouts; no headers scattered per call, no unbounded waiting.",
          },
          expectedOutput: "طلبات مصادقة بمهلات محددة من عميل واحد",
        },
        table: {
          title: {
            ar: "قرار: خطأ شبكة وإجراؤه",
            en: "Decision: network error and its action",
          },
          headers: {
            ar: ["الخطأ", "المعنى", "الإجراء"],
            en: ["Error", "Meaning", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "لا اتصال/مهلة",
                "شبكة غائبة أو بطيئة",
                "رسالة وإعادة محاولة آمنة",
              ],
              cellsEn: [
                "No connectivity/timeout",
                "Network absent or slow",
                "Message and safe retry",
              ],
            },
            {
              cellsAr: ["401", "رمز منتهٍ أو مرفوض", "تجديد رمز أو تسجيل دخول"],
              cellsEn: [
                "401",
                "Token expired or rejected",
                "Refresh token or sign in",
              ],
            },
            {
              cellsAr: [
                "404",
                "كائن غير موجود",
                "شاشة غير موجود لا إعادة محاولة",
              ],
              cellsEn: ["404", "Object missing", "Not-found screen, no retry"],
            },
            {
              cellsAr: ["429", "حد معدل", "انتظار بتراجع واحترام Retry-After"],
              cellsEn: [
                "429",
                "Rate limit",
                "Backoff wait respecting Retry-After",
              ],
            },
            {
              cellsAr: ["500", "خطأ خادم", "رسالة عامة وإعادة لاحقة آمنة"],
              cellsEn: [
                "500",
                "Server error",
                "General message, safe later retry",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سجل شبكة إنتاجي مسرب أسرار",
            en: "Security: production network logs leak secrets",
          },
          body: {
            ar: "ترويسات Authorization وبيانات شخصية في سجلات تُقرأ بأدوات وتتسرب لتقارير؛ سجل تطوير فقط بتنقيح صارم.",
            en: "Authorization headers and personal data in logs are tool-readable and leak to reports; debug-only logging with strict redaction.",
          },
        },
      },
      {
        title: {
          ar: "إعادة محاولة آمنة وتصنيف أخطاء للمستخدم",
          en: "Safe retries and user-facing error classification",
        },
        paragraphs: {
          ar: [
            "إعادة محاولة تلقائية لطلبات GET عند مهلة أو 500 بتراجع أسي وحد محاولات، ولا إعادة تلقائية لإنشاء أو دفع بلا مفتاح عدم تكرار يضمن الخادم به تنفيذًا واحدًا. حد معدل 429 يحترم ترويسة Retry-After بدل إغراق الخادم. وكل إعادة محاولة قابلة للإلغاء مع مغادرة الشاشة عبر تزامن مهيكل.",
            "رسالة المستخدم تصنف لا تفضح: «لا اتصال، حاول مجددًا» لا تتبع مكدس ولا عنوان خادم داخلي. تفاصيل تقنية لسجل تطوير وتقرير أعطال منقح، وسبب قابل للفعل للمستخدم. خطأ أعمال من الخادم (رصيد غير كافٍ) رسالته من عقد API مترجمة لا نص خادم خام يعرض كما هو.",
          ],
          en: [
            "Automatic retry for GET requests on timeout or 500 with exponential backoff and an attempt cap; no automatic retry for creation or payment without an idempotency key guaranteeing single server execution. Rate limit 429 respects Retry-After instead of flooding the server. Every retry is cancellable on leaving the screen via structured concurrency.",
            "User messages classify without exposing: 'No connection, try again', not a stack trace or internal server address. Technical detail goes to debug logs and redacted crash reports; an actionable cause goes to the user. A server business error (insufficient balance) message comes from the API contract translated, not raw server text displayed as-is.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "suspend fun <T> retryGet(times: Int = 3, block: suspend () -> T): T {\n    var delayMs = 500L\n    repeat(times - 1) {\n        try { return block() } catch (e: IOException) {\n            delay(delayMs); delayMs *= 2\n        }\n    }\n    return block()\n}",
          explanation: {
            ar: "إعادة محاولة بتراجع أسي لأخطاء اتصال في طلبات آمنة؛ CancellationException لا يُمسك هنا فيمر إلغاء الشاشة سليمًا.",
            en: "Exponential-backoff retry for connectivity errors in safe requests; CancellationException is not caught here, so screen cancellation passes cleanly.",
          },
          expectedOutput: "طلب GET ينجح بعد محاولة أو يفشل برسالة مصنفة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة POST دفع قد تخصم مرتين",
            en: "Warning: retrying a payment POST may charge twice",
          },
          body: {
            ar: "طلب غير قابل للتكرار الآمن بلا مفتاح عدم تكرار لا يُعاد تلقائيًا مهما بدا الفشل عابرًا.",
            en: "A non-idempotent request without an idempotency key is never auto-retried, however transient the failure looks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: HTTP نص واضح أو سجل إنتاجي بأسرار",
          en: "Mistake: cleartext HTTP or production logs with secrets",
        },
        body: {
          ar: "شبكة مفتوحة تقرأ وتعدّل، وسجل مسرب يفضح رموزًا؛ HTTPS دائمًا وسجل تطوير منقح.",
          en: "Open network reads and modifies; leaking logs expose tokens. HTTPS always, redacted debug logging.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة محاولة عمياء لكل طلب",
          en: "Mistake: blind retry for every request",
        },
        body: {
          ar: "إنشاء ودفع مكرران وحد معدل متفاقم؛ إعادة للآمن القابل للتكرار بتراجع وحد فقط.",
          en: "Duplicated creation/payment and worsened rate limits; retry only safe repeatable requests with backoff and cap.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نماذج خادم DTO في الواجهة مباشرة",
          en: "Mistake: server DTO models directly in UI",
        },
        body: {
          ar: "تغيير API يكسر شاشات وحقول حساسة تتسرب؛ تحويل صريح لنماذج مجال وواجهة.",
          en: "API changes break screens and sensitive fields leak; explicit mapping to domain/UI models.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عميل API دروس كامل",
          en: "Exercise: complete lessons API client",
        },
        prompt: {
          ar: "ابنِ Retrofit وOkHttp باعتراض مصادقة ومهلات ونماذج DTO وتحويل لنموذج واجهة، واعرض قائمة أو خطأ مصنفًا.",
          en: "Build Retrofit/OkHttp with auth interceptor, timeouts, DTOs mapped to UI models; show a list or classified error.",
        },
        requirements: {
          ar: [
            "لا ترويسة مصادقة مبعثرة في النداءات.",
            "خطأ اتصال و401 و500 رسائل مختلفة مناسبة.",
          ],
          en: [
            "No auth header scattered across calls.",
            "Connectivity, 401, and 500 errors have different fitting messages.",
          ],
        },
        hint: {
          ar: "معترض واحد للمصادقة وتصنيف أخطاء عند حدود المستودع.",
          en: "One auth interceptor; error classification at the repository boundary.",
        },
        solution: {
          language: "kotlin",
          code: 'interface LessonApi {\n    @GET("lessons") suspend fun lessons(): List<LessonDto>\n    @GET("lessons/{id}") suspend fun lesson(@Path("id") id: Int): LessonDto\n}\n\nfun LessonDto.toUi() = LessonUi(id, title, done = false)',
          explanation: {
            ar: "واجهة API معلنة وتحويل DTO لنموذج واجهة عند الحدود.",
            en: "Declared API interface and DTO-to-UI mapping at the boundary.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إعادة محاولة آمنة مختبرة",
          en: "Exercise: tested safe retry",
        },
        prompt: {
          ar: "اكتب إعادة محاولة بتراجع لطلب GET واختبرها بخادم وهمي يفشل مرتين ثم ينجح، وبطلب POST لا يُعاد.",
          en: "Write backoff retry for a GET and test with a fake server failing twice then succeeding, and a POST that is not retried.",
        },
        requirements: {
          ar: [
            "نجاح بعد محاولتين بتراجع متزايد.",
            "POST بلا مفتاح عدم تكرار لا يُعاد تلقائيًا.",
          ],
          en: [
            "Success after two attempts with growing backoff.",
            "POST without idempotency key is not auto-retried.",
          ],
        },
        hint: {
          ar: "MockWebServer يحاكي ردود خادم مضبوطة في الاختبار.",
          en: "MockWebServer simulates controlled server responses in tests.",
        },
        solution: {
          language: "kotlin",
          code: "// اختبار: خادم وهمي يرد 500 ثم 500 ثم 200\n// تأكيد: نتيجة ناجحة وثلاثة طلبات مسجلة فقط",
          explanation: {
            ar: "خادم وهمي مضبوط يثبت سلوك إعادة المحاولة حتميًا.",
            en: "A controlled fake server proves retry behavior deterministically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Retrofit واجهة API معلنة وOkHttp اتصال واعتراضات ومهلات.",
      "DTO شكل خادم يتحول صراحة لنماذج مجال وواجهة عند الحدود.",
      "أخطاء مصنفة طبقات لكلٍّ رسالة وإجراء مناسب.",
      "إعادة محاولة بتراجع للآمن القابل للتكرار فقط وبمفتاح عدم تكرار لغيره.",
      "HTTPS دائمًا وسجل تطوير منقح ورمز قصير العمر بمعترض واحد.",
    ],
    takeawaysEn: [
      "Retrofit is a declared API interface; OkHttp is connection, interceptors, timeouts.",
      "DTO is server shape explicitly mapped to domain/UI models at the boundary.",
      "Errors classified in layers, each with fitting message and action.",
      "Backoff retry for safe repeatable requests only; idempotency key for others.",
      "HTTPS always, redacted debug logging, short-lived token via one interceptor.",
    ],
    glossary: [
      {
        term: "المعترض (Interceptor)",
        definition: {
          ar: "حلقة تعالج كل طلب ورد: مصادقة وسجل ومهلات.",
          en: "A link processing every request/response: auth, logging, timeouts.",
        },
      },
      {
        term: "نموذج نقل البيانات (DTO)",
        definition: {
          ar: "شكل بيانات الخادم كما يصل قبل التحويل.",
          en: "Server data shape as it arrives before mapping.",
        },
      },
      {
        term: "التراجع الأسي (Exponential Backoff)",
        definition: {
          ar: "انتظار متضاعف بين محاولات إعادة طلب.",
          en: "Doubling wait between request retry attempts.",
        },
      },
      {
        term: "مفتاح عدم التكرار (Idempotency Key)",
        definition: {
          ar: "معرف يضمن تنفيذ طلب واحد مرة رغم إعادته.",
          en: "An identifier guaranteeing single execution despite retry.",
        },
      },
      {
        term: "حد المعدل (Rate Limit)",
        definition: {
          ar: "سقف طلبات بزمن يفرضه الخادم بحالة 429.",
          en: "A server request-rate ceiling enforced with 429.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'val client = OkHttpClient.Builder()\n    .connectTimeout(10, TimeUnit.SECONDS)\n    .readTimeout(20, TimeUnit.SECONDS)\n    .addInterceptor { chain ->\n        val request = chain.request().newBuilder()\n            .header("Authorization", "Bearer ${tokenStore.token()}")\n            .build()\n        chain.proceed(request)\n    }\n    .build()',
    quiz: [
      {
        questionAr:
          "طلب دفع POST فشل بمهلة فأعاده التطبيق تلقائيًا وخصم مرتين. قاعدة منتهكة؟",
        questionEn:
          "A payment POST timed out, the app auto-retried, and charged twice. Violated rule?",
        optionsAr: [
          "الدفع يجب أن يكون GET دائمًا",
          "المهلة تعني فشلًا مؤكدًا دائمًا",
          "لا إعادة تلقائية لغير القابل للتكرار بلا مفتاح عدم تكرار",
          "إعادة المحاولة ممنوعة لكل الطلبات",
        ],
        optionsEn: [
          "Payment must always be GET",
          "Timeout always means certain failure",
          "No auto-retry for non-idempotent requests without an idempotency key",
          "Retry is forbidden for all requests",
        ],
        answer: 2,
        explanationAr:
          "مهلة قد تعني نجاح خادم لم يصل رده؛ التكرار يحتاج ضمان عدم تكرار.",
        explanationEn:
          "Timeout may mean server success whose response never arrived; repetition needs idempotency guarantee.",
      },
      {
        questionAr: "رمز مصادقة ظهر في سجلات إنتاج مقروءة. سبب وإصلاح؟",
        questionEn:
          "An auth token appeared in readable production logs. Cause and fix?",
        optionsAr: [
          "الرمز طويل جدًا فظهر",
          "HTTPS يطبع الرموز تلقائيًا",
          "المستخدم شارك سجلاته عمدًا حتمًا",
          "معترض سجل إنتاجي بلا تنقيح؛ سجل تطوير فقط بتنقيح ترويسات حساسة",
        ],
        optionsEn: [
          "The token is too long so it showed",
          "HTTPS prints tokens automatically",
          "The user certainly shared logs deliberately",
          "Production logging interceptor without redaction; debug-only logging redacting sensitive headers",
        ],
        answer: 3,
        explanationAr: "سجلات الشبكة أسرار محتملة؛ تنقيح وبناء تطوير فقط.",
        explanationEn:
          "Network logs are potential secrets; redaction and debug builds only.",
      },
      {
        questionAr:
          "حقل خادم جديد كسر شاشات لأن DTO مستخدم في الواجهة مباشرة. علاج معماري؟",
        questionEn:
          "A new server field broke screens because DTOs are used directly in UI. Architectural cure?",
        optionsAr: [
          "تحويل DTO صراحة لنماذج مجال وواجهة عند حدود المستودع",
          "منع الخادم من التطور نهائيًا",
          "نسخ DTO في كل شاشة",
          "تجاهل كل حقول الخادم دائمًا",
        ],
        optionsEn: [
          "Explicitly map DTOs to domain/UI models at the repository boundary",
          "Freeze server evolution forever",
          "Copy DTOs into every screen",
          "Always ignore all server fields",
        ],
        answer: 0,
        explanationAr: "حدود تحويل تعزل تغيير API عن الشاشات.",
        explanationEn: "Mapping boundaries isolate API change from screens.",
      },
      {
        questionAr:
          "رد 429 مع Retry-After والتطبيق يعيد فورًا بإغراق. سلوك صحيح؟",
        questionEn:
          "A 429 with Retry-After and the app retries immediately flooding. Correct behavior?",
        optionsAr: [
          "إعادة أسرع لتجاوز الحد",
          "انتظار المدة المعلنة بتراجع قبل إعادة آمنة",
          "طلبات متوازية أكثر",
          "تجاهل 429 واعتباره نجاحًا",
        ],
        optionsEn: [
          "Retry faster to beat the limit",
          "Wait the declared duration with backoff before safe retry",
          "More parallel requests",
          "Ignore 429 and treat as success",
        ],
        answer: 1,
        explanationAr: "حد المعدل إشارة انتظار صريحة من الخادم.",
        explanationEn: "Rate limit is an explicit wait signal from the server.",
      },
    ],
  },
  {
    slug: "room-database-entities-dao-migrations",
    titleAr:
      "قاعدة Room: كيانات (Entities) وDAO وترحيلات (Migrations) وتدفقات حية",
    titleEn: "Room database: entities, DAOs, migrations, and live flows",
    summaryAr:
      "بيانات محلية دائمة بلا SQL هش: Room طبقة فوق SQLite بكيانات معلنة وDAO استعلامات يفحصها المترجم وترحيلات إصدارات تحفظ بيانات المستخدم عند التحديث. هذا الدرس يبني قاعدة إنتاجية: مخطط مدروس، علاقات ومفاتيح، تدفقات حية للواجهة، ومعاملات، وترحيل مختبر لا حذف مدمر.",
    summaryEn:
      "Durable local data without fragile SQL: Room is a layer over SQLite with declared entities, compiler-checked DAO queries, and version migrations preserving user data on update. This lesson builds a production database: considered schema, relations and keys, live flows to UI, transactions, and tested migration instead of destructive deletion.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/training/data-storage/room",
    prerequisitesAr: [
      "درس الشبكات وDTO وتحويل النماذج.",
      "أساسيات SQL من كورس SQL أو خبرة قواعد بيانات.",
    ],
    prerequisitesEn: [
      "The networking, DTO, and model-mapping lesson.",
      "SQL basics from the SQL course or database experience.",
    ],
    objectivesAr: [
      "تعريف كيانات Room بمفاتيح أساسية وفهارس وعلاقات مدروسة.",
      "كتابة DAO بإدخال وتحديث وحذف واستعلامات تدفق حية يفحصها المترجم.",
      "استخدام معاملات لعمليات متعددة ذرية لا تترك حالة نصفية.",
      "كتابة ترحيل إصدار واختباره ببيانات قديمة دون حذف مدمر.",
      "التمييز بين قاعدة محلية مصدر حقيقة وذاكرة مؤقتة لبيانات خادم.",
    ],
    objectivesEn: [
      "Define Room entities with primary keys, indices, and considered relations.",
      "Write DAOs with insert/update/delete and compiler-checked live-flow queries.",
      "Use transactions for atomic multi-step operations leaving no half state.",
      "Write a version migration and test it with old data without destructive deletion.",
      "Distinguish a local database as source of truth from a server-data cache.",
    ],
    explanationAr: [
      "Room يولّد شيفرة SQLite من إعلانات Kotlin: كيان (Entity) صنف بيانات بجدول ومفتاح أساسي، وDAO واجهة استعلامات بوسوم يفحص المترجم SQL فيها وقت الترجمة فتظهر أخطاء أسماء الأعمدة قبل التشغيل. قاعدة البيانات صنف مجرد يجمع الكيانات وDAO وإصدار مخطط. كل عمليات القاعدة خارج خيط الواجهة بدوال معلقة أو تدفقات.",
      "استعلام DAO يعيد Flow فيبث قائمة جديدة عند كل تغيير جدول، فتتحدث الواجهة تلقائيًا عند إدخال أو تحديث دون إعادة جلب يدوية. هذا يجعل القاعدة مصدر حقيقة محليًا حيًا: شبكة تكتب فيها، وواجهة تقرأ منها، فيعمل التطبيق دون اتصال بآخر بيانات ويتزامن عند عودة الشبكة، وهو أساس نمط دون اتصال أولًا في درس لاحق.",
      "المعاملة (Transaction) تجمع عمليات تنجح كلها أو تفشل كلها: خصم وإضافة، أو حذف وإعادة إدخال مزامنة. بلا معاملة انقطاع منتصف العملية يترك حالة نصفية فاسدة. علاقات بين جداول بمفاتيح أجنبية وفهارس على أعمدة بحث متكرر، واستعلامات علاقات بـ@Relation أو JOIN صريح بحسب الحاجة والأداء.",
      "ترحيل المخطط (Migration) عند تغيير بنية الجداول بين إصدارات التطبيق: كتابة SQL تحويل يحفظ بيانات المستخدم واختباره بقاعدة إصدار قديم حقيقية. الحذف المدمر (Destructive Migration) يمحو بيانات مستخدم عند تحديث وهو مقبول في تطوير مبكر فقط لا إنتاج. تصدير المخطط (Schema Export) لملفات إصدارات يجعل الترحيلات قابلة للمراجعة والاختبار الآلي.",
    ],
    explanationEn: [
      "Room generates SQLite code from Kotlin declarations: an entity is a data class with table and primary key; a DAO is a query interface with annotations whose SQL the compiler checks at compile time, surfacing column-name errors before runtime. The database is an abstract class gathering entities, DAOs, and schema version. All database work runs off the UI thread via suspend functions or flows.",
      "A DAO query returning Flow emits a new list on every table change, so UI updates automatically on insert or update without manual refetch. This makes the database a live local source of truth: network writes into it, UI reads from it, so the app works offline with latest data and syncs when network returns—the foundation of the offline-first pattern in a later lesson.",
      "A transaction groups operations succeeding or failing together: debit and credit, or delete and reinsert sync. Without a transaction, interruption mid-operation leaves corrupt half state. Relations between tables use foreign keys and indices on frequently searched columns; relation queries use @Relation or explicit JOIN by need and performance.",
      "Schema migration on table-structure change between app versions: write conversion SQL preserving user data and test it with a real old-version database. Destructive migration erases user data on update, acceptable only in early development, never production. Schema export to version files makes migrations reviewable and automatically testable.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل العلاقات والترحيلات، هذا أصغر جدول Room: كيان درس وDAO إدخال وقراءة حية. لاحظ أن الاستعلام يفحصه المترجم.",
          ],
          en: [
            "Before relations and migrations, here is the smallest Room table: a lesson entity and a DAO with insert and live read. Notice the compiler checks the query.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Entity(tableName = "lessons")\ndata class LessonEntity(\n    @PrimaryKey val id: Int,\n    val title: String,\n    val done: Boolean,\n)\n\n@Dao\ninterface LessonDao {\n    @Query("SELECT * FROM lessons ORDER BY id")\n    fun observeAll(): Flow<List<LessonEntity>>\n\n    @Insert(onConflict = OnConflictStrategy.REPLACE)\n    suspend fun upsert(lesson: LessonEntity)\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `@Entity(tableName = "lessons")` صنف بيانات يصبح جدول قاعدة باسم lessons. (2) `@PrimaryKey val id` مفتاح أساسي فريد لكل صف درس. (3) `@Dao interface LessonDao` واجهة عمليات قاعدة يولّد Room تنفيذها. (4) `@Query("SELECT ...")` استعلام SQL يفحصه المترجم وقت الترجمة. (5) `Flow<List<LessonEntity>>` تدفق حي يبث قائمة جديدة عند كل تغيير جدول. (6) `@Insert(REPLACE)` إدخال أو استبدال عند تعارض مفتاح، بدالة معلقة خارج خيط الواجهة. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `@Entity(tableName = "lessons")` makes a data class a database table named lessons. (2) `@PrimaryKey val id` is each lesson row\'s unique primary key. (3) `@Dao interface LessonDao` is a database-operations interface Room implements. (4) `@Query("SELECT ...")` is SQL the compiler checks at compile time. (5) `Flow<List<LessonEntity>>` is a live flow emitting a new list on every table change. (6) `@Insert(REPLACE)` inserts or replaces on key conflict, as a suspend function off the UI thread. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "جدول دروس يبث قائمته حية للواجهة عند كل تغيير",
        },
      },
      {
        title: {
          ar: "علاقات وفهارس ومعاملات ذرية",
          en: "Relations, indices, and atomic transactions",
        },
        paragraphs: {
          ar: [
            "علاقة درس بمهام أو مستخدم بدروس تُنمذج بمفتاح أجنبي وفهرس على عمود الربط، واستعلام JOIN أو @Relation يجمعهما. فهرس على عمود بحث وترتيب متكرر يسرّع استعلامًا بطيئًا بكلفة كتابة وحجم إضافيين؛ فهرسة كل عمود إفراط. قيّد البيانات بقيود قاعدة (NOT NULL وفريد ومفتاح أجنبي) لا بثقة شيفرة وحدها.",
            "معاملة مزامنة تحذف قديمًا وتدخل جديدًا ذريًا فلا ترى الواجهة قائمة فارغة لحظية ولا حالة نصفية عند انقطاع. Room يعلّم دالة معاملة بوسم أو withTransaction في مستودع. كل عملية متعددة الخطوات يجب أن تنجح أو تفشل معًا مرشحة معاملة صريحة.",
          ],
          en: [
            "A lesson-to-tasks or user-to-lessons relation is modeled with a foreign key and an index on the join column; a JOIN query or @Relation gathers them. An index on a frequently searched/sorted column speeds a slow query at write and size cost; indexing every column is excess. Constrain data with database constraints (NOT NULL, unique, foreign key), not code trust alone.",
            "A sync transaction deletes old and inserts new atomically, so UI never sees a momentarily empty list or half state on interruption. Room marks a transaction function by annotation or withTransaction in a repository. Every multi-step operation that must succeed or fail together is an explicit transaction candidate.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Dao\ninterface LessonDao {\n    @Transaction\n    suspend fun replaceAll(lessons: List<LessonEntity>) {\n        deleteAll()\n        insertAll(lessons)\n    }\n    @Query("DELETE FROM lessons") suspend fun deleteAll()\n    @Insert suspend fun insertAll(lessons: List<LessonEntity>)\n}',
          explanation: {
            ar: "حذف وإدخال في معاملة واحدة: الواجهة ترى قبل أو بعد فقط، لا فراغًا لحظيًا ولا نصف مزامنة عند انقطاع.",
            en: "Delete and insert in one transaction: UI sees before or after only, no momentary blank or half-sync on interruption.",
          },
          expectedOutput: "استبدال قائمة ذري بلا حالة وسيطة مرئية",
        },
        table: {
          title: {
            ar: "قرار: تخزين محلي بحسب طبيعة البيانات",
            en: "Decision: local storage by data nature",
          },
          headers: {
            ar: ["البيانات", "الأداة", "مثال"],
            en: ["Data", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "سجلات علائقية واستعلامات",
                "Room / SQLite",
                "دروس ومهام وعلاقات",
              ],
              cellsEn: [
                "Relational records and queries",
                "Room / SQLite",
                "Lessons, tasks, relations",
              ],
            },
            {
              cellsAr: [
                "إعدادات مفتاح-قيمة صغيرة",
                "DataStore",
                "سمة ولغة وآخر موضع",
              ],
              cellsEn: [
                "Small key-value settings",
                "DataStore",
                "Theme, language, last position",
              ],
            },
            {
              cellsAr: ["ملفات كبيرة", "ملفات تطبيق", "صور ومستندات محملة"],
              cellsEn: [
                "Large files",
                "App files",
                "Downloaded images and documents",
              ],
            },
            {
              cellsAr: [
                "أسرار ورموز",
                "Keystore + تخزين مشفر",
                "درس الأمن لاحقًا",
              ],
              cellsEn: [
                "Secrets and tokens",
                "Keystore + encrypted storage",
                "Security lesson later",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فهرس لاستعلام بطيء مثبت لا تخمين",
            en: "Tip: index for a proven slow query, not a guess",
          },
          body: {
            ar: "قس استعلامًا بطيئًا بخطة تنفيذ قبل فهرسة؛ كل فهرس كلفة كتابة وحجم يدفعها كل إدخال.",
            en: "Measure a slow query with its execution plan before indexing; every index is write/size cost paid per insert.",
          },
        },
      },
      {
        title: {
          ar: "ترحيل مخطط يحفظ بيانات المستخدم",
          en: "Schema migration preserving user data",
        },
        paragraphs: {
          ar: [
            "إضافة عمود أو جدول أو تغيير نوع بين إصدارين يحتاج ترحيلًا: SQL يحوّل المخطط القديم لحديث مع حفظ الصفوف، ومسجل في بناء قاعدة البيانات، ومختبر بقاعدة إصدار قديم ممتلئة بيانات واقعية. ترحيل تلقائي (AutoMigration) يكفي لتغييرات بسيطة كإضافة عمود بقيمة افتراضية، ويدوي لما يحتاج تحويل بيانات معقدًا.",
            "تصدير مخطط كل إصدار لملف JSON في المستودع يجعل مراجعة تغيير قاعدة كمراجعة شيفرة، واختبار ترحيل آلي يفتح قاعدة قديمة ويرحّل ويتحقق من بيانات. حذف مدمر في إنتاج يعني مستخدمًا يفقد بياناته عند تحديث تطبيقك؛ خطأ لا يُغتفر بسهولة.",
          ],
          en: [
            "Adding a column/table or changing a type between versions needs migration: SQL converting old schema to new preserving rows, registered in database building, and tested with a filled old-version database. AutoMigration suffices for simple changes like adding a column with a default; manual migration for complex data conversion.",
            "Exporting each version's schema to a JSON file in the repository makes database-change review like code review; an automated migration test opens an old database, migrates, and verifies data. Destructive migration in production means a user losing data on updating your app—an error not easily forgiven.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val MIGRATION_1_2 = object : Migration(1, 2) {\n    override fun migrate(db: SupportSQLiteDatabase) {\n        db.execSQL(\n            "ALTER TABLE lessons ADD COLUMN done INTEGER NOT NULL DEFAULT 0"\n        )\n    }\n}',
          explanation: {
            ar: "ترحيل يضيف عمود إنجاز بقيمة افتراضية ويحفظ كل صفوف المستخدم؛ لا حذف جدول ولا فقد بيانات عند التحديث.",
            en: "A migration adding a done column with a default, preserving all user rows; no table deletion, no data loss on update.",
          },
          expectedOutput: "تحديث تطبيق بعمود جديد وبيانات مستخدم سليمة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف مدمر في إنتاج فقد بيانات مستخدم",
            en: "Warning: destructive migration in production is user data loss",
          },
          body: {
            ar: "fallbackToDestructiveMigration مريح في تطوير مبكر وكارثي بعد إطلاق؛ رحّل واختبر كل تغيير مخطط.",
            en: "fallbackToDestructiveMigration is convenient early and catastrophic after launch; migrate and test every schema change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف مدمر عند تحديث إنتاجي",
          en: "Mistake: destructive migration on a production update",
        },
        body: {
          ar: "مستخدم يفقد بياناته بلا إنذار؛ ترحيل مكتوب ومختبر ببيانات إصدار قديم.",
          en: "A user loses data without warning; a written migration tested with old-version data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمليات قاعدة على خيط الواجهة",
          en: "Mistake: database work on the UI thread",
        },
        body: {
          ar: "تجميد وإطارات ساقطة؛ دوال معلقة وتدفقات خارج Main دائمًا.",
          en: "Freezing and dropped frames; suspend functions and flows off Main always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزامنة متعددة الخطوات بلا معاملة",
          en: "Mistake: multi-step sync without a transaction",
        },
        body: {
          ar: "انقطاع منتصفها يترك حالة نصفية تراها الواجهة؛ معاملة ذرية لكل نجاح أو فشل معًا.",
          en: "Mid-operation interruption leaves half state UI sees; an atomic transaction for succeed-or-fail-together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قاعدة مهام بعلاقة وفهرس",
          en: "Exercise: task database with relation and index",
        },
        prompt: {
          ar: "ابنِ كياني قائمة ومهمة بعلاقة مفتاح أجنبي وفهرس بحث، وDAO تدفق حي ومعاملة استبدال مزامنة.",
          en: "Build list and task entities with a foreign-key relation and search index, a live-flow DAO, and a sync-replace transaction.",
        },
        requirements: {
          ar: [
            "استعلامات يفحصها المترجم بلا أخطاء.",
            "استبدال مزامنة ذري بلا فراغ لحظي.",
          ],
          en: [
            "Compiler-checked queries without errors.",
            "Atomic sync replace with no momentary blank.",
          ],
        },
        hint: {
          ar: "فهرس على عمود ربط وبحث متكرر فقط.",
          en: "Index only on join and frequently searched columns.",
        },
        solution: {
          language: "kotlin",
          code: '@Entity(tableName = "tasks",\n    foreignKeys = [ForeignKey(entity = TaskListEntity::class,\n        parentColumns = ["id"], childColumns = ["listId"],\n        onDelete = ForeignKey.CASCADE)],\n    indices = [Index("listId")])\ndata class TaskEntity(@PrimaryKey val id: Long, val listId: Long, val title: String)',
          explanation: {
            ar: "علاقة بمفتاح أجنبي وحذف متسلسل وفهرس ربط مدروس.",
            en: "A relation with foreign key, cascading delete, and a considered join index.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترحيل إصدار مختبر",
          en: "Exercise: tested version migration",
        },
        prompt: {
          ar: "أضف عمود أولوية لجدول مهام بترحيل من إصدار 1 إلى 2 واختبار يفتح قاعدة قديمة ممتلئة ويتحقق من الحفظ.",
          en: "Add a priority column to a tasks table via migration 1-to-2 with a test opening a filled old database and verifying preservation.",
        },
        requirements: {
          ar: ["بيانات قديمة سليمة بعد الترحيل.", "مخطط إصدارين مصدّر ومراجع."],
          en: [
            "Old data intact after migration.",
            "Both version schemas exported and reviewed.",
          ],
        },
        hint: {
          ar: "MigrationTestHelper يفتح قاعدة إصدار قديم ويرحّلها في اختبار.",
          en: "MigrationTestHelper opens an old-version database and migrates it in a test.",
        },
        solution: {
          language: "kotlin",
          code: 'val MIGRATION_1_2 = object : Migration(1, 2) {\n    override fun migrate(db: SupportSQLiteDatabase) {\n        db.execSQL("ALTER TABLE tasks ADD COLUMN priority INTEGER NOT NULL DEFAULT 0")\n    }\n}',
          explanation: {
            ar: "ترحيل عمود بقيمة افتراضية يحفظ صفوف المستخدم كلها.",
            en: "A column migration with a default preserving all user rows.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Room كيانات وDAO يفحص المترجم SQL فيها قبل التشغيل.",
      "استعلام Flow حي يجعل القاعدة مصدر حقيقة محليًا تتحدث منه الواجهة.",
      "معاملة ذرية لكل عملية متعددة تنجح أو تفشل معًا.",
      "ترحيل مخطط مكتوب ومختبر يحفظ بيانات مستخدم عند التحديث.",
      "حذف مدمر تطوير مبكر فقط لا إنتاج أبدًا.",
    ],
    takeawaysEn: [
      "Room entities and DAOs whose SQL the compiler checks before runtime.",
      "A live Flow query makes the database a local source of truth UI updates from.",
      "An atomic transaction for every multi-step succeed-or-fail-together operation.",
      "Written, tested schema migration preserves user data on update.",
      "Destructive migration is early development only, never production.",
    ],
    glossary: [
      {
        term: "الكيان (Entity)",
        definition: {
          ar: "صنف بيانات يصبح جدول قاعدة بمفتاح أساسي.",
          en: "A data class becoming a database table with a primary key.",
        },
      },
      {
        term: "كائن الوصول للبيانات (DAO)",
        definition: {
          ar: "واجهة استعلامات قاعدة يولّد Room تنفيذها.",
          en: "A database query interface Room implements.",
        },
      },
      {
        term: "الترحيل (Migration)",
        definition: {
          ar: "تحويل مخطط قاعدة بين إصدارين بحفظ البيانات.",
          en: "Converting database schema between versions preserving data.",
        },
      },
      {
        term: "المعاملة (Transaction)",
        definition: {
          ar: "عمليات تنجح كلها أو تفشل كلها ذريًا.",
          en: "Operations succeeding or failing together atomically.",
        },
      },
      {
        term: "المفتاح الأجنبي (Foreign Key)",
        definition: {
          ar: "ربط صف بجدول آخر بقيود سلامة مرجعية.",
          en: "Linking a row to another table with referential integrity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Dao\ninterface LessonDao {\n    @Transaction\n    suspend fun replaceAll(lessons: List<LessonEntity>) {\n        deleteAll()\n        insertAll(lessons)\n    }\n    @Query("DELETE FROM lessons") suspend fun deleteAll()\n    @Insert suspend fun insertAll(lessons: List<LessonEntity>)\n}',
    quiz: [
      {
        questionAr:
          "تحديث تطبيق حذف بيانات مستخدمين لأن مخططًا تغير بلا ترحيل. قاعدة منتهكة؟",
        questionEn:
          "An app update deleted user data because schema changed without migration. Violated rule?",
        optionsAr: [
          "المستخدم يجب أن ينسخ بياناته يدويًا",
          "المخطط لا يتغير أبدًا بعد إطلاق",
          "حذف البيانات عند كل تحديث طبيعي",
          "ترحيل مكتوب ومختبر ببيانات قديمة؛ لا حذف مدمر في إنتاج",
        ],
        optionsEn: [
          "Users must copy data manually",
          "Schema never changes after launch",
          "Deleting data per update is normal",
          "Written migration tested with old data; no destructive migration in production",
        ],
        answer: 3,
        explanationAr: "بيانات المستخدم أمانة تحديث؛ ترحيل يحفظها ويُختبر.",
        explanationEn:
          "User data is an update trust; migration preserves and is tested.",
      },
      {
        questionAr:
          "واجهة لا تتحدث عند إدخال صف جديد حتى إعادة فتح الشاشة. نمط أفضل؟",
        questionEn:
          "UI does not update on new row insert until reopening the screen. Better pattern?",
        optionsAr: [
          "استعلام DAO يعيد Flow حيًا يبث عند كل تغيير جدول",
          "إعادة جلب يدوية كل ثانية بمؤقت",
          "إعادة إنشاء الشاشة عند كل إدخال",
          "نسخ القائمة في متغير عام",
        ],
        optionsEn: [
          "DAO query returning a live Flow emitting on every table change",
          "Manual refetch every second by timer",
          "Recreate the screen per insert",
          "Copy the list into a global variable",
        ],
        answer: 0,
        explanationAr: "قاعدة مصدر حقيقة حي تبث تغييراتها للواجهة.",
        explanationEn: "A live source-of-truth database emits changes to UI.",
      },
      {
        questionAr:
          "مزامنة حذفت قديمًا وانقطعت قبل إدخال جديد ففرغت القائمة. علاج؟",
        questionEn:
          "Sync deleted old data and interrupted before inserting new, emptying the list. Cure?",
        optionsAr: [
          "حذف أبطأ حتى لا ينقطع",
          "حذف وإدخال في معاملة ذرية واحدة",
          "إدخال مكرر بلا حذف دائمًا",
          "إخفاء القائمة أثناء المزامنة فقط",
        ],
        optionsEn: [
          "Delete slower so it does not interrupt",
          "Delete and insert in one atomic transaction",
          "Duplicate insert without deletion always",
          "Only hide the list during sync",
        ],
        answer: 1,
        explanationAr: "ذرية المعاملة تمنع حالة نصفية مرئية أو دائمة.",
        explanationEn:
          "Transaction atomicity prevents visible or durable half state.",
      },
      {
        questionAr:
          "استعلام بحث بطيء على عمود بلا فهرس في جدول ضخم. خطوة مدروسة؟",
        questionEn:
          "A slow search query on an unindexed column in a huge table. Considered step?",
        optionsAr: [
          "فهرسة كل أعمدة الجدول فورًا",
          "حذف نصف الصفوف لتسريع البحث",
          "قياس خطة تنفيذ ثم فهرس على عمود البحث المتكرر",
          "بحث في الذاكرة بعد تحميل الكل دائمًا",
        ],
        optionsEn: [
          "Index every table column immediately",
          "Delete half the rows to speed search",
          "Measure the execution plan, then index the frequently searched column",
          "Always search in memory after loading all",
        ],
        answer: 2,
        explanationAr: "فهرس لاستعلام بطيء مثبت بكلفة محسوبة.",
        explanationEn: "An index for a proven slow query at calculated cost.",
      },
    ],
  },
];
