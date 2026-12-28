import type { CourseLesson } from "@/data/course-types";

export const iosUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "swiftui-architecture-mvvm-dependencies",
    titleAr:
      "معمارية SwiftUI ونمط MVVM والاعتماديات (Architecture, MVVM & Dependencies): فصل المسؤوليات",
    titleEn:
      "SwiftUI architecture, MVVM, and dependencies: separating responsibilities",
    summaryAr:
      "تنظيم تطبيق يكبر: عرض يصف، ونموذج عرض (ViewModel) @Observable يحمل حالة الشاشة ومنطقها، وخدمات (Services) للشبكة والحفظ خلف بروتوكولات، وحقن اعتماديات (Dependency Injection) ببدائل اختبار، وهيكل ملفات يقرأ كخريطة، حتى لا تتحول الشاشة الأولى الناجحة إلى كتلة لا تختبر ولا تصان.",
    summaryEn:
      "Organizing a growing app: a view that describes, an @Observable view model holding screen state and logic, services for network and storage behind protocols, dependency injection with test doubles, and a folder structure reading as a map—so the first successful screen never becomes an untestable, unmaintainable blob.",
    duration: "100 دقيقة",
    source:
      "https://developer.apple.com/documentation/swiftui/state-and-data-flow",
    prerequisitesAr: [
      "الوحدة الأولى كاملة: عروض وحالة ونموذج مشترك وقوائم وتنقل.",
      "نفترض تطبيق مهام الوحدة الأولى نقطة انطلاق لإعادة التنظيم.",
    ],
    prerequisitesEn: [
      "The full first unit: views, state, shared models, lists, and navigation.",
      "We assume the first unit's task app as the reorganization starting point.",
    ],
    objectivesAr: [
      "فصل عرض ونموذج عرض وخدمة بمسؤوليات معلنة لكل طبقة.",
      "بناء نموذج عرض @Observable بحالة تحميل تعدادية وأفعال واضحة.",
      "تعريف خدمة خلف بروتوكول وحقنها في نموذج العرض.",
      "استبدال خدمة حقيقية ببديل اختبار دون تغيير الشاشة.",
      "تنظيم ملفات بميزات وطبقات تقرأ كخريطة تطبيق.",
    ],
    objectivesEn: [
      "Separate view, view model, and service with declared responsibilities per layer.",
      "Build an @Observable view model with enum loading state and clear actions.",
      "Define a service behind a protocol and inject it into the view model.",
      "Swap a real service for a test double without changing the screen.",
      "Organize files by features and layers reading as an app map.",
    ],
    explanationAr: [
      "MVVM في SwiftUI تقسيم مسؤوليات لا طقس ملفات: العرض يصف الواجهة ويرسل أحداثًا، ونموذج العرض (ViewModel) يملك حالة الشاشة ويترجم الأحداث إلى أفعال وينسق الخدمات، والنموذج والخدمات ينفذان العمل الحقيقي كشبكة وحفظ. عرض يحسب ويجلب ويحفظ ويرسم معًا يصعب اختباره وتغييره؛ فصل الطبقات يجعل كل جزء يفحص وحده.",
      "نموذج عرض @Observable بحالة تعدادية واحدة: تحميل أو محتوى أو خطأ، وأفعال مسماة load وretry وtoggle. العرض switch على الحالة فيرسم كل وجه. لا أعلام منطقية متعارضة ولا منطق شبكة في body. نموذج العرض يملكه العرض الجذري للشاشة بـ@State فيعيش بعمرها ويموت بموتها.",
      "الخدمة خلف بروتوكول تعني أن نموذج العرض يعتمد قدرة لا تنفيذًا: بروتوكول TaskService يجلب ويحفظ، وتنفيذ حقيقي للشبكة وبديل ذاكرة للاختبار والمعاينة. حقن الاعتماديات (Dependency Injection) تمرير الخدمة من الخارج بدل إنشائها مخفية داخل نموذج العرض، فيتبدل التنفيذ دون لمس الشاشة.",
      "هيكل الملفات خريطة: مجلد لكل ميزة فيه عروضها ونموذج عرضها، ومجلد مشترك للنماذج والخدمات. معمارية أثقل كمنسقين وحالات استخدام تضاف عند ألم مثبت لا استباقيًا؛ تطبيق صغير بطبقات خفيفة واضحة أنضج من كاتدرائية أنماط فارغة.",
    ],
    explanationEn: [
      "MVVM in SwiftUI is a division of responsibilities, not a file ritual: the view describes the interface and sends events, the view model owns screen state, translates events into actions, and coordinates services, and models and services do real work like networking and storage. A view that calculates, fetches, saves, and draws together is hard to test and change; separating layers lets each part be checked alone.",
      "An @Observable view model with one enum state—loading, content, or error—and named actions load, retry, and toggle. The view switches over state and draws each face. No conflicting Boolean flags and no network logic in body. The screen's root view owns the view model with @State, so it lives and dies with the screen.",
      "A service behind a protocol means the view model depends on a capability, not an implementation: a TaskService protocol fetches and saves, with a real network implementation and an in-memory double for tests and previews. Dependency injection passes the service from outside instead of creating it hidden inside the view model, so implementations swap without touching the screen.",
      "Folder structure is a map: a folder per feature with its views and view model, and a shared folder for models and services. Heavier architecture like coordinators and use cases is added on proven pain, not preemptively; a small app with clear light layers is more mature than a cathedral of empty patterns.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "شاشة مهام بنموذج عرض صغير: حالة وأفعال خارج العرض.",
            "شرح سطرًا سطرًا: (1) يستورد إطار المراقبة Observation. (2) سطر فارغ. (3) @Observable يجعل خصائص الصنف مراقبة تعيد رسم قارئيها. (4) صنف نموذج عرض نهائي لا يورث. (5) حالة الشاشة: قائمة مهام تبدأ فارغة. (6) فعل إضافة مسمى يعدّل الحالة في موضع واحد. (7) يغلق نموذج العرض. (8) عرض الشاشة يصف فقط ولا يملك منطقًا. (9) يمتلك العرض نموذج عرضه بـ@State فيعيش بعمر الشاشة. (10) body يصف الواجهة من حالة النموذج. (11) عمود يجمع القائمة والزر. (12) قائمة تقرأ مهام النموذج وتعرضها. (13) زر يرسل حدث إضافة للنموذج ولا يعدّل قائمة بنفسه. (14) يغلق العمود. (15) يغلق body. (16) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A task screen with a small view model: state and actions outside the view.",
            "Line by line: (1) Imports the Observation framework. (2) A blank line. (3) @Observable makes the class's properties observed, redrawing their readers. (4) A final view-model class, not subclassed. (5) Screen state: a task list starting empty. (6) A named add action mutating state in one place. (7) Closes the view model. (8) The screen view only describes; it owns no logic. (9) The view owns its view model with @State, living for the screen's lifetime. (10) body describes the interface from model state. (11) A column grouping list and button. (12) A list reading the model's tasks and displaying them. (13) A button sending an add event to the model, not mutating a list itself. (14) Closes the column. (15) Closes body. (16) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import Observation\n\n@Observable\nfinal class TasksViewModel {\n    var tasks: [String] = []\n    func add(_ title: String) { tasks.append(title) }\n}\nstruct TasksView: View {\n    @State private var model = TasksViewModel()\n    var body: some View {\n        VStack {\n            List(model.tasks, id: \\.self) { Text($0) }\n            Button("إضافة مهمة") { model.add("مهمة جديدة") }\n        }\n    }\n}',
          explanation: {
            ar: "عرض يصف ونموذج عرض يملك الحالة والفعل: فصل مسؤوليات في صورة مصغرة.",
            en: "A view describing and a view model owning state and action: separated responsibilities in miniature.",
          },
          expectedOutput:
            "قائمة فارغة وزر إضافة؛ كل نقرة تضيف «مهمة جديدة» للقائمة فورًا.",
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
          ar: "خدمة خلف بروتوكول وحقنها (Service Protocol and Injection)",
          en: "Service protocol and injection",
        },
        paragraphs: {
          ar: [
            "بروتوكول خدمة يعلن الجلب والحفظ، ونموذج العرض يستقبله في مهيئه. تنفيذ ذاكرة للمعاينة والاختبار يعيد بيانات ثابتة فورًا، وتنفيذ شبكة للإنتاج. الشاشة لا تعرف أيهما يعمل، فتتطور الخدمة وتختبر الشاشة بمعزل عن الشبكة الحقيقية.",
            "حقن من الجذر يجعل تركيب التطبيق في موضع واحد: نقطة الدخول تنشئ الخدمات الحقيقية وتمررها. بدائل الاختبار تحقن في الاختبار والمعاينة فقط. اعتماد مخفي منشأ داخل نموذج العرض يكسر هذا كله لأنه لا يستبدل.",
          ],
          en: [
            "A service protocol declares fetching and saving, and the view model receives it in its initializer. An in-memory implementation for previews and tests returns fixed data instantly; a network implementation serves production. The screen knows neither, so the service evolves and the screen tests isolated from the real network.",
            "Injection from the root makes app composition one place: the entry point creates real services and passes them down. Test doubles inject only in tests and previews. A hidden dependency created inside the view model breaks all of this because it cannot be swapped.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'protocol TaskService {\n    func fetchTasks() async throws -> [String]\n}\nstruct MemoryTaskService: TaskService {\n    func fetchTasks() async throws -> [String] { ["قراءة", "تمرين"] }\n}\n@Observable\nfinal class TasksViewModel {\n    var tasks: [String] = []\n    private let service: TaskService\n    init(service: TaskService) { self.service = service }\n    func load() async { tasks = (try? await service.fetchTasks()) ?? [] }\n}',
          explanation: {
            ar: "اعتماد على قدرة بروتوكول لا تنفيذ بعينه، فيتبدل التنفيذ بحرية.",
            en: "Depending on a protocol capability, not a concrete implementation, so implementations swap freely.",
          },
          expectedOutput:
            "نموذج عرض يجلب من خدمة محقونة؛ بديل الذاكرة يعيد مهمتين فورًا في المعاينة.",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا المنطق؟ (Where Logic Lives)",
            en: "Decision: where does this logic live?",
          },
          headers: {
            ar: ["الطبقة", "مسؤوليتها", "مثال"],
            en: ["Layer", "Its responsibility", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "View عرض",
                "وصف واجهة وإرسال أحداث فقط",
                "زر وقائمة وعنوان",
              ],
              cellsEn: [
                "View",
                "Describing interface and sending events only",
                "Button, list, title",
              ],
            },
            {
              cellsAr: [
                "ViewModel نموذج عرض",
                "حالة شاشة وأفعال وتنسيق خدمات",
                "تحميل وإعادة وحذف مهمة",
              ],
              cellsEn: [
                "ViewModel",
                "Screen state, actions, coordinating services",
                "Load, retry, delete a task",
              ],
            },
            {
              cellsAr: [
                "Service خدمة",
                "عمل خارجي شبكة أو حفظ أو ملفات",
                "جلب مهام من واجهة برمجية",
              ],
              cellsEn: [
                "Service",
                "External work: network, storage, files",
                "Fetching tasks from an API",
              ],
            },
            {
              cellsAr: [
                "Model نموذج",
                "بيانات وقواعد مجال نقية",
                "مهمة وسعر نهائي محسوب",
              ],
              cellsEn: [
                "Model",
                "Data and pure domain rules",
                "Task and computed final price",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نموذج عرض يعرف كل شيء (God View Model)",
            en: "Warning: the god view model",
          },
          body: {
            ar: "نموذج عرض يجلب ويحفظ وينسق ملاحة ويحسب أسعارًا صار كتلة جديدة؛ قسم بحسب مسؤولية وخدمات خلف بروتوكولات.",
            en: "A view model fetching, saving, coordinating navigation, and pricing becomes a new blob; split by responsibility with services behind protocols.",
          },
        },
      },
      {
        title: {
          ar: "حالة شاشة تعدادية وأفعال (Enum Screen State and Actions)",
          en: "Enum screen state and actions",
        },
        paragraphs: {
          ar: [
            "حالة تعدادية واحدة بنموذج العرض والعرض switch عليها: تحميل بمؤشر، محتوى بقائمة، خطأ برسالة وزر إعادة. فعل retry يستدعي load نفسه فلا مساران متباعدان. حالة فارغة حالة رابعة صريحة عند قائمة خالية بلا خطأ.",
            "أفعال نموذج العرض واجهته العامة: load وadd وdelete وretry بأسماء مجال لا أسماء أزرار. العرض يرسل نية المستخدم والنموذج يقرر التنفيذ، فتختبر الأفعال دون واجهة وتتغير الواجهة دون لمس المنطق.",
          ],
          en: [
            "One enum state in the view model and the view switching over it: loading with a spinner, content with a list, error with a message and retry button. The retry action calls the same load, so no diverging paths. An empty state is an explicit fourth case for an empty list without error.",
            "The view model's actions are its public interface: load, add, delete, retry—domain names, not button names. The view sends user intent and the model decides execution, so actions test without interface and the interface changes without touching logic.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'enum ScreenState {\n    case loading\n    case content([String])\n    case empty\n    case failed(String)\n}\nstruct StateView: View {\n    let state: ScreenState\n    var body: some View {\n        switch state {\n        case .loading: ProgressView("جارٍ التحميل")\n        case .content(let items): List(items, id: \\.self) { Text($0) }\n        case .empty: ContentUnavailableView("لا مهام", systemImage: "checklist")\n        case .failed(let message): Text("خطأ: \\(message)")\n        }\n    }\n}',
          explanation: {
            ar: "حالة واحدة تعدادية ترسم كل وجه بلا مزيج مستحيل.",
            en: "One enum state drawing every face with no impossible mixture.",
          },
          expectedOutput:
            "أربعة وجوه شاشة بحسب الحالة: مؤشر أو قائمة أو فراغ مصمم أو رسالة خطأ.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: معمارية على قدر الألم (Architecture Sized to Pain)",
            en: "Tip: architecture sized to the pain",
          },
          body: {
            ar: "طبقات خفيفة واضحة لتطبيق صغير، وأنماط أثقل عند ألم مثبت في اختبار أو تغيير، لا استيراد كاتدرائية من اليوم الأول.",
            en: "Light clear layers for a small app, heavier patterns on proven pain in testing or change—not importing a cathedral on day one.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق شبكة في body (Network Logic in body)",
          en: "Mistake: network logic in body",
        },
        body: {
          ar: "جلب داخل وصف العرض يتكرر مع إعادة الرسم ويصعب اختباره؛ أفعال نموذج عرض ومهام حياة واضحة مكانه.",
          en: "Fetching inside view description repeats with redraws and resists testing; view-model actions and lifecycle tasks are its place.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد مخفي منشأ داخليًا (Hidden Internal Dependency)",
          en: "Mistake: hidden internally created dependency",
        },
        body: {
          ar: "خدمة تنشأ داخل نموذج العرض لا تستبدل ببديل اختبار؛ احقنها من الخارج عبر المهيئ.",
          en: "A service created inside the view model cannot swap for a test double; inject it from outside via the initializer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملفات بلا خريطة (Files Without a Map)",
          en: "Mistake: files without a map",
        },
        body: {
          ar: "عروض ونماذج وخدمات مخلوطة في مجلد واحد تخفي حدود المسؤولية؛ مجلد ميزة لكل شاشة وخدمات مشتركة منفصلة.",
          en: "Views, models, and services mixed in one folder hide responsibility boundaries; a feature folder per screen and separate shared services.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج عرض منتجات بخدمة ذاكرة",
          en: "Exercise: products view model with memory service",
        },
        prompt: {
          ar: "بروتوكول خدمة منتجات وبديل ذاكرة ونموذج عرض بحالة تعدادية وفعل تحميل، وعرض يرسم الحالات.",
          en: "A product service protocol, memory double, view model with enum state and load action, and a view drawing the states.",
        },
        requirements: {
          ar: ["حقن الخدمة في مهيئ نموذج العرض.", "حالة فارغة صريحة."],
          en: [
            "Inject the service in the view model's initializer.",
            "An explicit empty state.",
          ],
        },
        hint: {
          ar: "load يضع تحميلًا ثم محتوى أو فراغًا أو خطأ.",
          en: "load sets loading, then content, empty, or error.",
        },
        solution: {
          language: "swift",
          code: 'protocol ProductService { func fetch() async throws -> [String] }\nstruct MemoryProductService: ProductService {\n    func fetch() async throws -> [String] { ["كتاب", "قلم"] }\n}\n@Observable final class ProductsViewModel {\n    var state: ScreenState = .loading\n    private let service: ProductService\n    init(service: ProductService) { self.service = service }\n    func load() async {\n        state = .loading\n        do {\n            let items = try await service.fetch()\n            state = items.isEmpty ? .empty : .content(items)\n        } catch { state = .failed("تعذر التحميل") }\n    }\n}',
          explanation: {
            ar: "خدمة محقونة وحالة تعدادية وفعل تحميل واحد قابل للاختبار ببديل.",
            en: "An injected service, enum state, and one load action testable with a double.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فصل منطق سلة",
          en: "Exercise: separating cart logic",
        },
        prompt: {
          ar: "انقل حساب مجموع وخصم من عرض سلة إلى نموذج مجال نقي ودالة، واترك العرض يقرأ النتيجة فقط.",
          en: "Move total and discount calculation from a cart view into a pure domain model and function, leaving the view reading the result only.",
        },
        requirements: {
          ar: ["دالة نقية بوسائط صريحة قابلة لاختبار سطر.", "العرض بلا حساب."],
          en: [
            "A pure function with explicit arguments, one-line testable.",
            "The view contains no calculation.",
          ],
        },
        hint: {
          ar: "الخصم نسبة اختيارية تعالج بصفر افتراضي.",
          en: "The discount is an optional percent handled with zero default.",
        },
        solution: {
          language: "swift",
          code: "struct CartItem { let price: Double; let quantity: Int }\nfunc cartTotal(items: [CartItem], discountPercent: Double?) -> Double {\n    let subtotal = items.reduce(0) { $0 + $1.price * Double($1.quantity) }\n    return subtotal * (1 - (discountPercent ?? 0) / 100)\n}\nprint(cartTotal(items: [CartItem(price: 50, quantity: 2)], discountPercent: 10))",
          explanation: {
            ar: "منطق نقي خارج الواجهة يختبر ويعاد استخدامه في دفع وفاتورة.",
            en: "Pure logic outside the interface, testable and reusable in checkout and invoice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العرض يصف ويرسل أحداثًا، ونموذج العرض يملك حالة الشاشة وأفعالها.",
      "الخدمات خلف بروتوكولات تحقن من الخارج وتستبدل ببدائل اختبار.",
      "حالة شاشة تعدادية واحدة ترسم كل وجه بلا مزيج مستحيل.",
      "هيكل ملفات بميزات يقرأ كخريطة وحدود مسؤولية.",
      "معمارية على قدر الألم المثبت لا كاتدرائية استباقية.",
    ],
    takeawaysEn: [
      "The view describes and sends events; the view model owns screen state and actions.",
      "Services behind protocols inject from outside and swap for test doubles.",
      "One enum screen state draws every face with no impossible mixture.",
      "Feature-based folders read as a map of responsibility boundaries.",
      "Architecture sized to proven pain, not a preemptive cathedral.",
    ],
    glossary: [
      {
        term: "نموذج العرض (ViewModel)",
        definition: {
          ar: "مالك حالة الشاشة وأفعالها ومنسق خدماتها.",
          en: "Owner of screen state and actions, coordinator of its services.",
        },
      },
      {
        term: "حقن الاعتماديات (Dependency Injection)",
        definition: {
          ar: "تمرير الخدمات من الخارج بدل إنشائها مخفية.",
          en: "Passing services from outside instead of creating them hidden.",
        },
      },
      {
        term: "بديل اختبار (Test Double)",
        definition: {
          ar: "تنفيذ مبسط يحل محل خدمة حقيقية في الاختبار.",
          en: "A simplified implementation replacing a real service in tests.",
        },
      },
      {
        term: "فصل المسؤوليات (Separation of Concerns)",
        definition: {
          ar: "لكل طبقة مسؤولية واحدة معلنة.",
          en: "Each layer holding one declared responsibility.",
        },
      },
      {
        term: "تركيب التطبيق (App Composition)",
        definition: {
          ar: "تجميع الخدمات الحقيقية في موضع جذري واحد.",
          en: "Assembling real services in one root place.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import Observation\n\n@Observable\nfinal class TasksViewModel {\n    var tasks: [String] = []\n    func add(_ title: String) { tasks.append(title) }\n}\nstruct TasksView: View {\n    @State private var model = TasksViewModel()\n    var body: some View {\n        VStack {\n            List(model.tasks, id: \\.self) { Text($0) }\n            Button("إضافة مهمة") { model.add("مهمة جديدة") }\n        }\n    }\n}',
    quiz: [
      {
        questionAr:
          "شاشة تجلب شبكة وتحسب وتحفظ داخل body ولا تختبر. الإصلاح المعماري؟",
        questionEn:
          "A screen fetches, calculates, and saves inside body and cannot be tested. Architectural fix?",
        optionsAr: [
          "نموذج عرض يملك حالة وأفعالًا وخدمة محقونة خلف بروتوكول",
          "نسخ الشاشة لاختبارها",
          "تعليقات أكثر في body",
          "متغيرات عالمية",
        ],
        optionsEn: [
          "A view model owning state and actions with an injected protocol service",
          "Copying the screen to test it",
          "More comments in body",
          "Global variables",
        ],
        answer: 0,
        explanationAr:
          "فصل الطبقات وحقن الخدمة يجعل المنطق يختبر ببديل دون واجهة.",
        explanationEn:
          "Layer separation and service injection make logic testable with a double, without interface.",
      },
      {
        questionAr: "معاينة شاشة تحتاج بيانات فورية بلا شبكة. الحل الأنضج؟",
        questionEn:
          "A screen preview needs instant data without network. Most mature solution?",
        optionsAr: [
          "شبكة حقيقية في المعاينة",
          "بديل خدمة ذاكرة يحقن في المعاينة",
          "حذف المعاينة",
          "بيانات وهمية داخل العرض نفسه",
        ],
        optionsEn: [
          "Real network in the preview",
          "An in-memory service double injected in the preview",
          "Deleting the preview",
          "Fake data inside the view itself",
        ],
        answer: 1,
        explanationAr: "الحقن يبدل التنفيذ بحسب السياق دون لمس الشاشة.",
        explanationEn:
          "Injection swaps implementation by context without touching the screen.",
      },
      {
        questionAr: "حالة شاشة بعلمي تحميل وخطأ تعرض وجهين معًا. البنية الأقوى؟",
        questionEn:
          "Screen state with loading and error flags shows two faces together. Stronger structure?",
        optionsAr: [
          "علم ثالث للفصل",
          "مؤقت إخفاء",
          "تعداد حالة واحد وswitch شامل في العرض",
          "تجاهل الوجه الزائد",
        ],
        optionsEn: [
          "A third separating flag",
          "A hiding timer",
          "One state enum and exhaustive switch in the view",
          "Ignoring the extra face",
        ],
        answer: 2,
        explanationAr: "التعداد يلغي المزيج المستحيل من النوع نفسه.",
        explanationEn:
          "The enum eliminates the impossible mixture in the type itself.",
      },
      {
        questionAr:
          "تطبيق صغير بشاشتين يستورد منسقين وحالات استخدام ومستودعات فارغة. الحكم؟",
        questionEn:
          "A small two-screen app imports coordinators, use cases, and empty repositories. Judgment?",
        optionsAr: [
          "مثالي دائمًا",
          "ينقصه طبقات أكثر",
          "الملفات الكثيرة هدف بذاته",
          "معمارية أثقل من الألم؛ طبقات خفيفة واضحة أنضج هنا",
        ],
        optionsEn: [
          "Always ideal",
          "It needs more layers",
          "Many files are a goal in themselves",
          "Architecture heavier than the pain; clear light layers are more mature here",
        ],
        answer: 3,
        explanationAr:
          "الأنماط تضاف عند ألم مثبت في اختبار أو تغيير لا استباقيًا.",
        explanationEn:
          "Patterns are added on proven pain in testing or change, not preemptively.",
      },
    ],
  },
  {
    slug: "swift-concurrency-async-await-actors",
    titleAr:
      "تزامن Swift الحديث (Swift Concurrency): async/await والمهام والممثلون بأمان",
    titleEn: "Modern Swift concurrency: async/await, tasks, and actors safely",
    summaryAr:
      "برمجة غير متزامنة بلا جحيم إغلاقات: دوال async وانتظار await، ومهام Task وإلغاؤها، وعزل الخيط الرئيسي @MainActor لواجهة آمنة، وممثلون Actors لحماية حالة مشتركة من سباقات البيانات (Data Races)، وقابلية إرسال Sendable، حتى يجلب تطبيقك ويحسب دون تجميد شاشة أو فساد بيانات.",
    summaryEn:
      "Asynchronous programming without closure hell: async functions and await, tasks and cancellation, @MainActor isolation for a safe interface, actors protecting shared state from data races, and Sendable—so your app fetches and computes without freezing the screen or corrupting data.",
    duration: "105 دقائق",
    source:
      "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency",
    prerequisitesAr: [
      "الدروس السابقة: دوال وإغلاقات ونموذج عرض وخدمات خلف بروتوكولات.",
      "نفترض معرفة أن الشبكة والقرص بطيئان نسبة للمعالج.",
    ],
    prerequisitesEn: [
      "Previous lessons: functions, closures, view models, and protocol services.",
      "We assume knowing network and disk are slow relative to the processor.",
    ],
    objectivesAr: [
      "كتابة دالة async واستدعاؤها بـawait ومعالجة خطئها.",
      "إطلاق مهمة Task وإلغاؤها عند اختفاء الشاشة.",
      "حماية تحديثات الواجهة بـ@MainActor وفهم عزلها.",
      "بناء ممثل Actor يحمي حالة مشتركة من سباقات البيانات.",
      "قراءة تحذيرات Sendable وإصلاح مشاركة غير آمنة.",
    ],
    objectivesEn: [
      "Write an async function, call it with await, and handle its error.",
      "Launch a Task and cancel it when the screen disappears.",
      "Protect interface updates with @MainActor and understand its isolation.",
      "Build an actor protecting shared state from data races.",
      "Read Sendable warnings and fix unsafe sharing.",
    ],
    explanationAr: [
      "الدالة async قد تتوقف منتظرة دون حجز خيط: شبكة أو قرص أو مؤقت. await علامة نقطة توقف محتملة يقرأها المبرمج فيعرف أين قد يتغير العالم أثناء الانتظار. الكود يقرأ متسلسلًا من الأعلى كأنه متزامن، بينما النظام يستغل الانتظار لعمل آخر، فلا تجميد واجهة ولا إغلاقات متعششة.",
      "Task وحدة عمل غير متزامنة تطلق من سياق متزامن كزر أو ظهور شاشة، ومعدِّل .task في SwiftUI يربط عمرها بظهور العرض فيلغيها عند اختفائه. الإلغاء تعاوني: المهمة تفحص Task.isCancelled أو نقاط await ترمي CancellationError. عمل لا يفحص الإلغاء يكمل عبثًا بعد موت شاشته.",
      "@MainActor عزل على الخيط الرئيسي حيث تعيش الواجهة: نموذج عرض معلّم به يحدّث حالته بأمان من أي مهمة. تحديث واجهة من خيط خلفي سلوك غير معرف يظهر أعطالًا متقطعة. القاعدة: حساب وجلب في الخلفية، ونشر نتيجة للواجهة على الرئيسي.",
      "الممثل (Actor) صنف يعزل حالته المتغيرة: وصول خارجي لخصائصه وطرقه بـawait وينفذ واحدًا واحدًا فلا سباق بيانات. مخزن ذاكرة مؤقتة ومدير اتصال مرشحان. Sendable عقد أن قيمة آمنة العبور بين مهام: بنى ثابتة آمنة، وأصناف متغيرة مشتركة خطر يحذر منه المترجم في وضع Swift 6 الصارم.",
    ],
    explanationEn: [
      "An async function may suspend waiting without holding a thread: network, disk, or timer. await marks a possible suspension point the programmer reads, knowing where the world may change during the wait. Code reads sequentially top-down as if synchronous, while the system uses the wait for other work—no frozen interface, no nested closures.",
      "A Task is a unit of asynchronous work launched from a synchronous context like a button or screen appearance, and SwiftUI's .task modifier binds its lifetime to the view's appearance, cancelling on disappearance. Cancellation is cooperative: the task checks Task.isCancelled or await points throw CancellationError. Work never checking cancellation completes pointlessly after its screen dies.",
      "@MainActor is isolation on the main thread where the interface lives: a view model marked with it updates state safely from any task. Updating interface from a background thread is undefined behavior appearing as intermittent glitches. The rule: compute and fetch in the background, publish results to the interface on the main actor.",
      "An actor is a class isolating its mutable state: external access to its properties and methods uses await and executes one at a time, so no data race. A cache store and connection manager are candidates. Sendable is a contract that a value safely crosses between tasks: immutable structs are safe; shared mutable classes are a danger the compiler warns about in strict Swift 6 mode.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جلب وهمي بمؤقت: دالة async تنتظر ثم تعيد اسمًا.",
            "شرح سطرًا سطرًا: (1) تعريف دالة غير متزامنة async تعيد نصًا بعد انتظار محتمل. (2) ينام ثانية دون حجز خيط؛ await نقطة توقف، وtry? يتجاهل خطأ إلغاء النوم. (3) يعيد الاسم بعد الاستيقاظ. (4) يغلق الدالة. (5) يطلق مهمة Task من سياق متزامن لتشغيل كود غير متزامن. (6) يطبع بدء الجلب فورًا. (7) ينتظر نتيجة الدالة عند await دون تجميد الواجهة. (8) يطبع الاسم الواصل. (9) يغلق المهمة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A mock fetch with a timer: an async function waits, then returns a name.",
            "Line by line: (1) Defines an async function returning text after a possible wait. (2) Sleeps one second without holding a thread; await is the suspension point and try? ignores sleep cancellation error. (3) Returns the name after waking. (4) Closes the function. (5) Launches a Task from synchronous context to run asynchronous code. (6) Prints fetch start immediately. (7) Awaits the function's result without freezing the interface. (8) Prints the arrived name. (9) Closes the task.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'func fetchName() async -> String {\n    try? await Task.sleep(for: .seconds(1))\n    return "سارة"\n}\nTask {\n    print("جارٍ الجلب")\n    let name = await fetchName()\n    print("وصل: \\(name)")\n}',
          explanation: {
            ar: "انتظار مقروء متسلسلًا بلا تجميد ولا إغلاقات متعششة.",
            en: "A readable sequential wait with no freezing and no nested closures.",
          },
          expectedOutput: "جارٍ الجلب\nوصل: سارة",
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
          ar: "الإلغاء وعمر المهمة (Cancellation and Task Lifetime)",
          en: "Cancellation and task lifetime",
        },
        paragraphs: {
          ar: [
            "مهمة بحث تلغى عند كتابة حرف جديد أو اختفاء الشاشة: .task(id:) يعيد تشغيل المهمة عند تغير معرّف ويلغي سابقتها. داخل العمل الطويل افحص الإلغاء دوريًا أو اعتمد نقاط await رامية. نتيجة مهمة ملغاة لا تنشر على شاشة ميتة أو بحث قديم.",
            "مهام منظمة بمجموعة مهام TaskGroup تجلب عناصر متوازية وتجمع نتائجها بترتيب أو بلا ترتيب معلن. توازٍ بلا حد يغرق خادمًا أو بطارية؛ حدد التزامن بحسب العمل. async let لعدد ثابت معروف من العمليات المتوازية.",
          ],
          en: [
            "A search task cancels on a new keystroke or screen disappearance: .task(id:) reruns the task when the identifier changes and cancels the previous. Inside long work check cancellation periodically or rely on throwing await points. A cancelled task's result never publishes to a dead screen or stale search.",
            "Structured tasks with TaskGroup fetch items in parallel and collect results in declared or arrival order. Unbounded parallelism floods a server or battery; bound concurrency by the work. async let serves a fixed known count of parallel operations.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct SearchView: View {\n    @State private var query = ""\n    @State private var results: [String] = []\n    var body: some View {\n        List(results, id: \\.self) { Text($0) }\n            .searchable(text: $query)\n            .task(id: query) {\n                try? await Task.sleep(for: .milliseconds(300))\n                guard !Task.isCancelled else { return }\n                results = query.isEmpty ? [] : ["نتيجة عن \\(query)"]\n            }\n    }\n}',
          explanation: {
            ar: "تأجيل وفحص إلغاء يمنعان نتائج قديمة تتجاوز الأحدث.",
            en: "Debouncing and cancellation checks prevent stale results overtaking the newest.",
          },
          expectedOutput:
            "كتابة بحث تنتظر 300 مللي ثانية وتلغي بحث الحرف السابق قبل عرض نتيجة.",
        },
        table: {
          title: {
            ar: "قرار: أي أداة تزامن؟ (Choosing Concurrency Tools)",
            en: "Decision: which concurrency tool?",
          },
          headers: {
            ar: ["الأداة", "تناسب عندما", "احذر"],
            en: ["Tool", "Fits when", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "async/await",
                "عمل متسلسل منتظر شبكة أو قرص",
                "العالم يتغير عند كل await",
              ],
              cellsEn: [
                "async/await",
                "Sequential waiting work: network or disk",
                "The world changes at every await",
              ],
            },
            {
              cellsAr: [
                "Task / .task",
                "إطلاق من حدث وربط بعمر شاشة",
                "إلغاء تعاوني يحتاج فحصًا",
              ],
              cellsEn: [
                "Task / .task",
                "Launching from an event, bound to screen lifetime",
                "Cooperative cancellation needs checking",
              ],
            },
            {
              cellsAr: [
                "@MainActor",
                "حالة واجهة ونموذج عرض ينشر للشاشة",
                "عمل ثقيل عليه يجمد الواجهة",
              ],
              cellsEn: [
                "@MainActor",
                "Interface state and view models publishing to screen",
                "Heavy work on it freezes the interface",
              ],
            },
            {
              cellsAr: [
                "Actor ممثل",
                "حالة مشتركة متغيرة من مهام كثيرة",
                "وصول خارجي منتظر بـawait دائمًا",
              ],
              cellsEn: [
                "Actor",
                "Shared mutable state from many tasks",
                "External access always awaits",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: العالم يتغير عند await (The World Changes at await)",
            en: "Warning: the world changes at await",
          },
          body: {
            ar: "حالة قرأتها قبل انتظار قد تتغير بعده بمهمة أخرى؛ أعد فحص الشروط بعد كل await حساس.",
            en: "State read before a wait may change after it via another task; recheck conditions after every sensitive await.",
          },
        },
      },
      {
        title: {
          ar: "ممثل يحمي مخزنًا مشتركًا (Actor Protecting a Shared Cache)",
          en: "An actor protecting a shared cache",
        },
        paragraphs: {
          ar: [
            "مخزن صور ذاكرة مؤقتة تصل إليه مهام كثيرة: ممثل يعزل قاموسه فينفذ قراءة وكتابة واحدة واحدًا بلا أقفال يدوية. وصول خارجي بـawait يعلن الانتظار المحتمل في التوقيع. قيم مخزنة Sendable كبنى وبيانات آمنة العبور.",
            "الممثل لا يجعل كل شيء آمنًا سحريًا: إعادة دخول عند await داخله قد تغير الحالة بين فحص وكتابة، فيعاد الفحص بعد الانتظار. عزل بلا تفكير في نقاط التوقف نصف حماية.",
          ],
          en: [
            "An image cache reached by many tasks: an actor isolates its dictionary, executing reads and writes one at a time without manual locks. External access with await declares possible waiting in the signature. Stored values are Sendable, like structs and data, safe to cross.",
            "An actor does not magically make everything safe: reentrancy at an internal await may change state between check and write, so recheck after waiting. Isolation without thinking about suspension points is half protection.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'actor ImageCache {\n    private var store: [String: Data] = [:]\n    func image(for key: String) -> Data? { store[key] }\n    func insert(_ data: Data, for key: String) { store[key] = data }\n}\nlet cache = ImageCache()\nTask {\n    await cache.insert(Data([1, 2, 3]), for: "avatar")\n    print(await cache.image(for: "avatar")?.count ?? 0)\n}',
          explanation: {
            ar: "ممثل يعزل قاموسه ووصول خارجي منتظر يمنع سباق البيانات.",
            en: "An actor isolating its dictionary with awaited external access preventing data races.",
          },
          expectedOutput: "3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: واجهة على الرئيسي وحساب في الخلفية (UI on Main, Work in Background)",
            en: "Tip: UI on main, work in background",
          },
          body: {
            ar: "نموذج عرض @MainActor ينشر الحالة، وخدمات تجلب وتحسب بعيدًا عنه ثم تسلم النتيجة.",
            en: "A @MainActor view model publishes state; services fetch and compute away from it, then hand over results.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حجز الخيط الرئيسي بعمل ثقيل (Blocking the Main Thread)",
          en: "Mistake: blocking the main thread",
        },
        body: {
          ar: "فك ترميز صور ضخمة أو حساب طويل على الرئيسي يجمد اللمس والرسم؛ انقله لخلفية وانشر النتيجة فقط.",
          en: "Decoding huge images or long computation on main freezes touch and drawing; move it to background and publish only the result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهمة لا تفحص إلغاءها (Task Never Checking Cancellation)",
          en: "Mistake: a task never checking cancellation",
        },
        body: {
          ar: "بحث قديم يكمل وينشر فوق نتيجة أحدث؛ افحص isCancelled قبل النشر واعتمد نقاط await رامية.",
          en: "A stale search completes and publishes over a newer result; check isCancelled before publishing and rely on throwing await points.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حالة مشتركة بلا عزل (Shared State Without Isolation)",
          en: "Mistake: shared state without isolation",
        },
        body: {
          ar: "قاموس يعدل من مهام متوازية سباق بيانات يفسد أو ينهار عشوائيًا؛ ممثل يعزله أو قفل منضبط.",
          en: "A dictionary mutated from parallel tasks is a data race corrupting or crashing randomly; an actor isolates it, or a disciplined lock.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جلب متوازٍ محدود",
          en: "Exercise: bounded parallel fetch",
        },
        prompt: {
          ar: "اجلب ثلاثة أسماء بدوال async متوازية بـasync let واجمعها بترتيب معلن، مع معالجة خطأ واحدة.",
          en: "Fetch three names with parallel async functions via async let and collect them in declared order, with one error handling.",
        },
        requirements: {
          ar: [
            "async let لكل جلب ثم await للجمع.",
            "ترتيب النتائج كما أعلن لا كما وصل.",
          ],
          en: [
            "async let per fetch, then await to collect.",
            "Result order as declared, not as arrived.",
          ],
        },
        hint: {
          ar: "ابدأ العمليات قبل انتظار أي منها.",
          en: "Start operations before awaiting any of them.",
        },
        solution: {
          language: "swift",
          code: 'func fetch(_ id: Int) async -> String {\n    try? await Task.sleep(for: .milliseconds(100 * id))\n    return "عنصر \\(id)"\n}\nTask {\n    async let first = fetch(1)\n    async let second = fetch(2)\n    async let third = fetch(3)\n    print(await [first, second, third])\n}',
          explanation: {
            ar: "توازٍ معلن العدد ونتائج مرتبة رغم اختلاف زمن الوصول.",
            en: "Declared-count parallelism with ordered results despite differing arrival times.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّاد ممثل آمن",
          en: "Exercise: a safe actor counter",
        },
        prompt: {
          ar: "ممثل عدّاد بزيادة وقراءة، ومهام متوازية تزيده مئة مرة، ونتيجة نهائية دقيقة بلا سباق.",
          en: "An actor counter with increment and read; parallel tasks increment it a hundred times with an exact final result and no race.",
        },
        requirements: {
          ar: ["حالة خاصة داخل الممثل فقط.", "وصول خارجي بـawait."],
          en: [
            "Private state inside the actor only.",
            "External access with await.",
          ],
        },
        hint: {
          ar: "مجموعة مهام تطلق الزيادات وتجمع اكتمالها.",
          en: "A task group launches increments and collects completion.",
        },
        solution: {
          language: "swift",
          code: "actor Counter {\n    private var value = 0\n    func increment() { value += 1 }\n    func current() -> Int { value }\n}\nlet counter = Counter()\nTask {\n    await withTaskGroup(of: Void.self) { group in\n        for _ in 1...100 { group.addTask { await counter.increment() } }\n    }\n    print(await counter.current())\n}",
          explanation: {
            ar: "عزل الممثل يجعل مئة زيادة متوازية نتيجة دقيقة واحدة.",
            en: "Actor isolation makes a hundred parallel increments one exact result.",
          },
        },
      },
    ],
    takeawaysAr: [
      "async/await انتظار مقروء متسلسلًا بلا حجز خيط ولا تجميد.",
      "Task عمرها يربط بالشاشة وإلغاؤها تعاوني يفحص قبل النشر.",
      "@MainActor يعزل حالة الواجهة على الخيط الرئيسي.",
      "الممثل يعزل حالة مشتركة فيمنع سباق البيانات بلا أقفال يدوية.",
      "العالم يتغير عند كل await فأعد فحص الشروط الحساسة بعده.",
    ],
    takeawaysEn: [
      "async/await is readable sequential waiting without holding a thread or freezing.",
      "Task lifetime binds to the screen; cancellation is cooperative and checked before publishing.",
      "@MainActor isolates interface state on the main thread.",
      "An actor isolates shared state, preventing data races without manual locks.",
      "The world changes at every await; recheck sensitive conditions after it.",
    ],
    glossary: [
      {
        term: "غير متزامن (Asynchronous)",
        definition: {
          ar: "عمل قد ينتظر دون حجز خيط التنفيذ.",
          en: "Work that may wait without holding an execution thread.",
        },
      },
      {
        term: "المهمة (Task)",
        definition: {
          ar: "وحدة عمل غير متزامنة قابلة للإلغاء.",
          en: "A unit of asynchronous, cancellable work.",
        },
      },
      {
        term: "الممثل (Actor)",
        definition: {
          ar: "نوع يعزل حالته المتغيرة عن الوصول المتزامن.",
          en: "A type isolating its mutable state from concurrent access.",
        },
      },
      {
        term: "سباق البيانات (Data Race)",
        definition: {
          ar: "وصول متزامن غير منضبط لذاكرة مشتركة متغيرة.",
          en: "Undisciplined concurrent access to shared mutable memory.",
        },
      },
      {
        term: "قابل للإرسال (Sendable)",
        definition: {
          ar: "قيمة آمنة العبور بين مهام متزامنة.",
          en: "A value safe to cross between concurrent tasks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'func fetchName() async -> String {\n    try? await Task.sleep(for: .seconds(1))\n    return "سارة"\n}\nTask {\n    print("جارٍ الجلب")\n    let name = await fetchName()\n    print("وصل: \\(name)")\n}',
    quiz: [
      {
        questionAr:
          "بحث قديم ينشر نتيجته فوق بحث أحدث عند الكتابة السريعة. الإصلاح الأقوى؟",
        questionEn:
          "A stale search publishes over a newer one during fast typing. Strongest fix?",
        optionsAr: [
          "تأخير الشاشة كلها",
          "مهمة مربوطة بمعرّف الاستعلام تلغي سابقتها وفحص إلغاء قبل النشر",
          "حذف البحث الحي",
          "نشر النتيجتين معًا",
        ],
        optionsEn: [
          "Delaying the whole screen",
          "A task bound to the query identifier cancelling its predecessor, with cancellation checked before publishing",
          "Removing live search",
          "Publishing both results together",
        ],
        answer: 1,
        explanationAr:
          "ربط العمر بالمعرّف وفحص الإلغاء يمنعان نتيجة قديمة من التجاوز.",
        explanationEn:
          "Binding lifetime to the identifier and checking cancellation prevent stale results overtaking.",
      },
      {
        questionAr:
          "واجهة تتجمد أثناء فك ترميز صور كبيرة على الخيط الرئيسي. القاعدة المنتهكة؟",
        questionEn:
          "The interface freezes while decoding large images on the main thread. The violated rule?",
        optionsAr: [
          "صور أصغر دائمًا",
          "إلغاء الصور",
          "حساب ثقيل في الخلفية ونشر نتيجة فقط على الرئيسي",
          "خيط رئيسي أسرع",
        ],
        optionsEn: [
          "Always smaller images",
          "Removing images",
          "Heavy computation in the background, publishing only results on main",
          "A faster main thread",
        ],
        answer: 2,
        explanationAr: "الرئيسي للرسم واللمس؛ العمل الثقيل بعيد عنه.",
        explanationEn:
          "Main is for drawing and touch; heavy work belongs away from it.",
      },
      {
        questionAr:
          "قاموس مخزن مؤقت يعدل من مهام متوازية وينهار عشوائيًا. البنية الأنسب؟",
        questionEn:
          "A cache dictionary mutated from parallel tasks crashes randomly. Best structure?",
        optionsAr: [
          "متغير عالمي أوسع",
          "تجاهل الانهيار النادر",
          "نسخة لكل مهمة بلا دمج",
          "ممثل Actor يعزل القاموس ووصول منتظر",
        ],
        optionsEn: [
          "A wider global variable",
          "Ignoring the rare crash",
          "A copy per task with no merging",
          "An actor isolating the dictionary with awaited access",
        ],
        answer: 3,
        explanationAr:
          "عزل الممثل ينفذ الوصول واحدًا واحدًا فيلغي سباق البيانات.",
        explanationEn:
          "Actor isolation executes access one at a time, eliminating the data race.",
      },
      {
        questionAr:
          "قرأت رصيدًا ثم انتظرت شبكة ثم خصمت بناء على القراءة القديمة. الخطر؟",
        questionEn:
          "You read a balance, awaited the network, then deducted based on the old reading. The danger?",
        optionsAr: [
          "العالم تغير عند await فالشرط يحتاج إعادة فحص بعده",
          "await يحفظ العالم ثابتًا",
          "الشبكة لا تغير أرصدة",
          "الخصم دائمًا آمن",
        ],
        optionsEn: [
          "The world changed at await, so the condition needs rechecking after it",
          "await freezes the world",
          "Networks never change balances",
          "Deduction is always safe",
        ],
        answer: 0,
        explanationAr: "نقطة التوقف فرصة تغير بمهمة أخرى؛ أعد الفحص قبل الفعل.",
        explanationEn:
          "A suspension point is a chance for another task to change things; recheck before acting.",
      },
    ],
  },
  {
    slug: "ios-networking-urlsession-codable",
    titleAr:
      "شبكات iOS بـURLSession وCodable: جلب بيانات حقيقية بأخطاء معالجة (Networking & Codable)",
    titleEn:
      "iOS networking with URLSession and Codable: fetching real data with handled errors",
    summaryAr:
      "الاتصال بواجهات REST من التطبيق: بناء طلب URLRequest بترويسات ومصادقة، وجلب async بـURLSession، وفك JSON بـCodable وCodingKeys وتواريخ، وفحص حالة HTTP وأخطاء مصنفة، وحالات تحميل وخطأ وإعادة في نموذج العرض، حتى تصل بيانات خادم حقيقية إلى قائمة بأمان ووضوح عند الفشل.",
    summaryEn:
      "Talking to REST APIs from the app: building URLRequest with headers and authentication, async fetching with URLSession, decoding JSON with Codable, CodingKeys, and dates, checking HTTP status with classified errors, and loading, error, and retry states in the view model—until real server data reaches a list safely and clearly on failure.",
    duration: "105 دقائق",
    source: "https://developer.apple.com/documentation/foundation/urlsession",
    prerequisitesAr: [
      "الدروس السابقة: تزامن async وخدمات خلف بروتوكولات وحالة شاشة تعدادية.",
      "يفيد كورس REST وOpenAPI لفهم عقود الواجهات وحالات HTTP.",
    ],
    prerequisitesEn: [
      "Previous lessons: async concurrency, protocol services, and enum screen state.",
      "The REST and OpenAPI course helps for API contracts and HTTP status codes.",
    ],
    objectivesAr: [
      "بناء URL وطلب بترويسات وطريقة وجسم عند الحاجة.",
      "جلب بيانات async بـURLSession وفحص حالة HTTP قبل الفك.",
      "فك JSON إلى نماذج Codable بمفاتيح وتواريخ مضبوطة.",
      "تصنيف أخطاء شبكة وحالة وفك برسائل مستخدم واضحة.",
      "ربط الجلب بحالة تحميل وخطأ وإعادة في نموذج العرض.",
    ],
    objectivesEn: [
      "Build a URL and request with headers, method, and body when needed.",
      "Fetch async with URLSession and check HTTP status before decoding.",
      "Decode JSON into Codable models with controlled keys and dates.",
      "Classify network, status, and decoding errors with clear user messages.",
      "Bind fetching to loading, error, and retry states in the view model.",
    ],
    explanationAr: [
      "URLSession نظام الشبكة في Foundation: جلسة مشتركة للطلبات البسيطة وجلسات مهيأة لمهلات وتخزين مؤقت وملفات. الطلب URLRequest يحمل عنوانًا وطريقة GET أو POST وترويسات كقبول JSON ومصادقة Bearer وجسمًا مرمزًا. بناء العنوان بمكونات URLComponents ووسائط استعلام يمنع أخطاء ترميز النصوص العربية والمسافات.",
      "الجلب الحديث async: data(for:) يعيد بيانات واستجابة أو يرمي خطأ نقل. الاستجابة تفحص كـHTTPURLResponse وحالتها: نجاح 2xx يفك، و401 مصادقة، و404 غياب، و5xx خادم. فك جسم خطأ كأنه بيانات نجاح يخفي السبب الحقيقي؛ افحص الحالة أولًا دائمًا.",
      "Codable عقد ترميز وفك: بنية بخصائص مطابقة لمفاتيح JSON تفك بسطر JSONDecoder، وCodingKeys تربط أسماء Swift بأسماء خادم مختلفة كـsnake_case، واستراتيجية مفاتيح تحولها تلقائيًا، واستراتيجية تاريخ تفك ISO8601. حقول اختيارية لما قد يغيب، وحقول صارمة لما يجب وجوده فينكشف تغير عقد الخادم خطأ فك واضحًا لا بيانات فاسدة صامتة.",
      "خدمة شبكة خلف بروتوكول تخفي URLSession عن نموذج العرض، وأخطاء مصنفة تعدادًا تترجم لرسائل مستخدم: لا اتصال، خادم، بيانات غير متوقعة. مهلة زمنية وإلغاء عند اختفاء الشاشة وإعادة محاولة يدوية بزر، لا إعادة تلقائية عمياء تكرر طلبات كتابة غير آمنة التكرار.",
    ],
    explanationEn: [
      "URLSession is Foundation's networking system: a shared session for simple requests and configured sessions for timeouts, caching, and files. A URLRequest carries a URL, a GET or POST method, headers such as JSON acceptance and Bearer authentication, and an encoded body. Building URLs with URLComponents and query items prevents encoding errors with Arabic text and spaces.",
      "Modern fetching is async: data(for:) returns data and a response or throws a transport error. The response is checked as HTTPURLResponse with its status: 2xx success decodes, 401 is authentication, 404 absence, 5xx server. Decoding an error body as success data hides the real cause; always check status first.",
      "Codable is an encode-decode contract: a struct whose properties match JSON keys decodes in one JSONDecoder line; CodingKeys map Swift names to differing server names like snake_case, a key strategy converts automatically, and a date strategy decodes ISO8601. Optional fields for what may be absent, strict fields for what must exist, so a changed server contract surfaces as a clear decoding error, not silent corrupt data.",
      "A network service behind a protocol hides URLSession from the view model, and classified enum errors translate to user messages: no connection, server, unexpected data. A timeout, cancellation when the screen disappears, and manual retry by button—not blind automatic retries repeating non-idempotent writes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "فك JSON محلي أولًا: نموذج Codable ومفكك في أربعة أسطر قبل أي شبكة.",
            "شرح سطرًا سطرًا: (1) يستورد Foundation لأنواع البيانات والمفكك. (2) سطر فارغ. (3) بنية كتاب تلتزم Decodable فتفك من JSON. (4) خاصية عنوان نصية تطابق مفتاح title. (5) خاصية صفحات عددية تطابق مفتاح pages. (6) يغلق البنية. (7) نص JSON يحول إلى Data بترميز UTF-8 كما يصل من الشبكة. (8) مفكك JSON يحول البيانات إلى Book أو يرمي خطأ عند اختلاف الشكل. (9) يطبع العنوان والصفحات المفكوكة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "Decoding local JSON first: a Codable model and decoder in four lines before any network.",
            "Line by line: (1) Imports Foundation for data types and the decoder. (2) A blank line. (3) A Book struct conforming to Decodable, decoding from JSON. (4) A title String property matching the title key. (5) A pages Int property matching the pages key. (6) Closes the struct. (7) JSON text converted to Data in UTF-8, as it arrives from the network. (8) A JSON decoder converting data into Book or throwing on shape mismatch. (9) Prints the decoded title and pages.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import Foundation\n\nstruct Book: Decodable {\n    let title: String\n    let pages: Int\n}\nlet json = Data("{\\"title\\":\\"سند\\",\\"pages\\":120}".utf8)\nlet book = try JSONDecoder().decode(Book.self, from: json)\nprint(book.title, book.pages)',
          explanation: {
            ar: "عقد فك صريح: شكل JSON ونموذج Swift متطابقان أو خطأ واضح.",
            en: "An explicit decoding contract: JSON shape and Swift model match, or a clear error.",
          },
          expectedOutput: "سند 120",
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
          ar: "طلب شبكة كامل بفحص حالة (Full Request with Status Check)",
          en: "A full network request with status check",
        },
        paragraphs: {
          ar: [
            "خدمة تجلب كتبًا: عنوان مركب بمكونات، طلب بترويسة قبول، جلب منتظر، فحص حالة، فك بمفاتيح محولة من snake_case. كل خطوة ترمي خطأ مصنفًا يعرف نموذج العرض ترجمته. رمز مصادقة يقرأ من مخزن آمن لا يكتب في الكود، وسيأتي Keychain في درس الحفظ.",
            "POST يرمز جسمًا بـJSONEncoder ويضبط نوع محتوى application/json. طلبات كتابة تحتاج عدم تكرار آمن أو تأكيد نتيجة قبل إعادة، لأن انقطاعًا بعد تنفيذ الخادم وقبل وصول الرد يجعل الإعادة العمياء تكرارًا فعليًا.",
          ],
          en: [
            "A service fetching books: a component-built URL, a request with an accept header, awaited fetch, status check, and decoding with snake_case key conversion. Each step throws a classified error the view model translates. An auth token reads from secure storage, never written in code—Keychain comes in the persistence lesson.",
            "POST encodes a body with JSONEncoder and sets application/json content type. Write requests need idempotency or result confirmation before retry, because a drop after server execution but before response arrival makes blind retry an actual duplicate.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct BookService {\n    func fetchBooks() async throws -> [Book] {\n        var components = URLComponents(string: "https://api.example.com/books")!\n        components.queryItems = [URLQueryItem(name: "lang", value: "ar")]\n        var request = URLRequest(url: components.url!)\n        request.setValue("application/json", forHTTPHeaderField: "Accept")\n        let (data, response) = try await URLSession.shared.data(for: request)\n        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {\n            throw URLError(.badServerResponse)\n        }\n        let decoder = JSONDecoder()\n        decoder.keyDecodingStrategy = .convertFromSnakeCase\n        return try decoder.decode([Book].self, from: data)\n    }\n}',
          explanation: {
            ar: "عنوان مركب وفحص حالة قبل فك ومفاتيح محولة تلقائيًا.",
            en: "A component URL, status check before decoding, and automatic key conversion.",
          },
          expectedOutput:
            "قائمة كتب مفكوكة من استجابة ناجحة، أو خطأ مصنف عند حالة غير 200.",
        },
        table: {
          title: {
            ar: "قرار: كيف أعالج هذا الفشل؟ (Handling Failures)",
            en: "Decision: how do I handle this failure?",
          },
          headers: {
            ar: ["الفشل", "معناه", "تصرف الواجهة"],
            en: ["Failure", "Its meaning", "Interface behavior"],
          },
          rows: [
            {
              cellsAr: [
                "لا اتصال URLError",
                "شبكة مقطوعة أو مهلة",
                "رسالة اتصال وزر إعادة ومحتوى مخزن إن وجد",
              ],
              cellsEn: [
                "No connection URLError",
                "Network down or timeout",
                "Connection message, retry button, cached content if any",
              ],
            },
            {
              cellsAr: [
                "401 مصادقة",
                "جلسة منتهية أو رمز مرفوض",
                "توجيه تسجيل دخول لا إعادة عمياء",
              ],
              cellsEn: [
                "401 authentication",
                "Expired session or rejected token",
                "Route to sign-in, not blind retry",
              ],
            },
            {
              cellsAr: [
                "404 غياب",
                "مورد غير موجود",
                "حالة فارغة أو رجوع برسالة واضحة",
              ],
              cellsEn: [
                "404 absence",
                "Resource does not exist",
                "Empty state or back with a clear message",
              ],
            },
            {
              cellsAr: [
                "خطأ فك DecodingError",
                "عقد خادم تغير أو بيانات فاسدة",
                "رسالة بيانات غير متوقعة وتسجيل تشخيصي",
              ],
              cellsEn: [
                "DecodingError",
                "Server contract changed or corrupt data",
                "Unexpected-data message and diagnostic logging",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: افحص الحالة قبل الفك (Check Status Before Decoding)",
            en: "Warning: check status before decoding",
          },
          body: {
            ar: "جسم خطأ 500 قد يكون JSON صالحًا بشكل مختلف؛ فكه كنجاح يخفي عطل الخادم خلف خطأ فك مضلل.",
            en: "A 500 error body may be valid JSON of a different shape; decoding it as success hides the server fault behind a misleading decoding error.",
          },
        },
      },
      {
        title: {
          ar: "ربط الجلب بحالة الشاشة (Binding Fetch to Screen State)",
          en: "Binding fetch to screen state",
        },
        paragraphs: {
          ar: [
            "نموذج عرض يجلب في فعل load: حالة تحميل، ثم محتوى أو فارغ أو خطأ برسالة مصنفة، وزر إعادة يستدعي الفعل نفسه. .task عند ظهور الشاشة و.refreshable للسحب للتحديث. إلغاء عند الاختفاء يمنع نشر نتيجة على شاشة ميتة.",
            "صور بعيدة بـAsyncImage تعرض عنصرًا نائبًا أثناء التحميل وفشلًا مصممًا عند الخطأ، وتخزين مؤقت للصور في درس الوسائط. بيانات قائمة تصل تدريجيًا بصفحات Pagination عند اقتراب النهاية لا دفعة عملاقة واحدة.",
          ],
          en: [
            "A view model fetching in a load action: loading state, then content, empty, or error with a classified message, and a retry button calling the same action. .task on screen appearance and .refreshable for pull-to-refresh. Cancellation on disappearance prevents publishing to a dead screen.",
            "Remote images via AsyncImage show a placeholder while loading and a designed failure on error, with image caching in the media lesson. List data arrives gradually by pagination near the end, not one giant batch.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct BooksView: View {\n    @State private var model = BooksViewModel(service: BookService())\n    var body: some View {\n        Group {\n            switch model.state {\n            case .loading: ProgressView("جارٍ التحميل")\n            case .content(let books): List(books) { Text($0.title) }\n            case .empty: ContentUnavailableView("لا كتب", systemImage: "book")\n            case .failed(let message):\n                VStack { Text(message); Button("إعادة") { Task { await model.load() } } }\n            }\n        }\n        .task { await model.load() }\n    }\n}',
          explanation: {
            ar: "حالة تعدادية تربط جلب الشبكة بوجه شاشة لكل نتيجة.",
            en: "Enum state binding network fetch to a screen face per outcome.",
          },
          expectedOutput:
            "شاشة كتب بأربعة وجوه حالة وجلب عند الظهور وزر إعادة عند الخطأ.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسالة خطأ تشرح وتصرف (Error Messages That Explain and Act)",
            en: "Tip: error messages that explain and act",
          },
          body: {
            ar: "«حدث خطأ» وحده لا يساعد؛ سبب مفهوم وزر إعادة أو تسجيل دخول بحسب التصنيف يحول الفشل إلى مسار.",
            en: "'Something went wrong' alone does not help; an understandable cause plus retry or sign-in by classification turns failure into a path.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فك قسري لعنوان URL (Force-Unwrapped URL)",
          en: "Mistake: force-unwrapped URL",
        },
        body: {
          ar: "عنوان مركب بنص مستخدم قد يفشل تركيبه؛ URLComponents وفحص اختياري يمنعان انهيار إدخال.",
          en: "A URL composed with user text may fail to build; URLComponents and optional checking prevent input crashes.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رمز مصادقة في الكود (Auth Token in Code)",
          en: "Mistake: auth token in code",
        },
        body: {
          ar: "سر مكتوب في مصدر يوزع مع التطبيق ويستخرج؛ رموز المستخدم في Keychain ومفاتيح خادم لا تصل التطبيق أصلًا.",
          en: "A secret written in source ships with the app and gets extracted; user tokens belong in Keychain and server keys never reach the app.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تلقائية لطلب كتابة (Automatic Write Retry)",
          en: "Mistake: automatic write retry",
        },
        body: {
          ar: "إعادة POST بعد انقطاع قد تكرر طلبًا نفذه الخادم؛ عدم تكرار آمن أو تأكيد نتيجة قبل الإعادة.",
          en: "Retrying POST after a drop may duplicate a request the server executed; idempotency or result confirmation precedes retry.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خدمة طقس مصنفة الأخطاء",
          en: "Exercise: weather service with classified errors",
        },
        prompt: {
          ar: "خدمة تجلب طقس مدينة بوسيط استعلام وتفك نموذجًا وتفحص حالة وترمي أخطاء مصنفة تعدادًا بثلاثة أنواع.",
          en: "A service fetching city weather with a query parameter, decoding a model, checking status, and throwing a three-case classified error enum.",
        },
        requirements: {
          ar: [
            "URLComponents لوسيط المدينة العربية.",
            "تعداد خطأ: شبكة وحالة وفك.",
          ],
          en: [
            "URLComponents for the Arabic city parameter.",
            "An error enum: network, status, decoding.",
          ],
        },
        hint: {
          ar: "حوّل كل مصدر فشل لحالة تعداد عند حد الخدمة.",
          en: "Convert each failure source to an enum case at the service boundary.",
        },
        solution: {
          language: "swift",
          code: 'enum ServiceError: Error { case network, status(Int), decoding }\nstruct Weather: Decodable { let city: String; let temperature: Double }\nstruct WeatherService {\n    func fetch(city: String) async throws -> Weather {\n        var c = URLComponents(string: "https://api.example.com/weather")!\n        c.queryItems = [URLQueryItem(name: "city", value: city)]\n        let (data, response): (Data, URLResponse)\n        do { (data, response) = try await URLSession.shared.data(from: c.url!) }\n        catch { throw ServiceError.network }\n        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {\n            throw ServiceError.status((response as? HTTPURLResponse)?.statusCode ?? -1)\n        }\n        do { return try JSONDecoder().decode(Weather.self, from: data) }\n        catch { throw ServiceError.decoding }\n    }\n}',
          explanation: {
            ar: "تصنيف عند حد الخدمة يجعل رسائل الواجهة دقيقة بلا تسريب تفاصيل نقل.",
            en: "Classification at the service boundary makes interface messages precise without leaking transport details.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إرسال مهمة POST",
          en: "Exercise: posting a task",
        },
        prompt: {
          ar: "دالة ترسل مهمة عنوانًا JSON إلى واجهة وتفحص حالة إنشاء 201 وتعيد المهمة المفكوكة من الرد.",
          en: "A function posting a task title as JSON to an API, checking 201 creation status, and returning the decoded task from the response.",
        },
        requirements: {
          ar: ["طريقة POST ونوع محتوى JSON.", "جسم مرمز بـJSONEncoder."],
          en: [
            "POST method and JSON content type.",
            "Body encoded with JSONEncoder.",
          ],
        },
        hint: {
          ar: "نموذج إرسال Encodable ونموذج رد Decodable قد يختلفان.",
          en: "The send model is Encodable and the response model Decodable; they may differ.",
        },
        solution: {
          language: "swift",
          code: 'struct NewTask: Encodable { let title: String }\nstruct CreatedTask: Decodable, Identifiable { let id: Int; let title: String }\nfunc createTask(title: String) async throws -> CreatedTask {\n    var request = URLRequest(url: URL(string: "https://api.example.com/tasks")!)\n    request.httpMethod = "POST"\n    request.setValue("application/json", forHTTPHeaderField: "Content-Type")\n    request.httpBody = try JSONEncoder().encode(NewTask(title: title))\n    let (data, response) = try await URLSession.shared.data(for: request)\n    guard (response as? HTTPURLResponse)?.statusCode == 201 else {\n        throw URLError(.badServerResponse)\n    }\n    return try JSONDecoder().decode(CreatedTask.self, from: data)\n}',
          explanation: {
            ar: "إرسال مرمز وفحص حالة إنشاء وفك رد بمعرّف خادم.",
            en: "Encoded sending, creation-status check, and response decoding with a server id.",
          },
        },
      },
    ],
    takeawaysAr: [
      "URLComponents يبني عناوين آمنة الترميز بوسائط استعلام.",
      "افحص حالة HTTP قبل فك الجسم دائمًا.",
      "Codable عقد شكل صارم يكشف تغير الخادم خطأ فك واضحًا.",
      "أخطاء مصنفة عند حد الخدمة تترجم رسائل وتصرفات واجهة.",
      "حالة شاشة تعدادية تربط جلبًا بتحميل ومحتوى وفراغ وخطأ وإعادة.",
    ],
    takeawaysEn: [
      "URLComponents builds safely encoded URLs with query items.",
      "Always check HTTP status before decoding the body.",
      "Codable is a strict shape contract surfacing server changes as clear decoding errors.",
      "Classified errors at the service boundary translate to interface messages and actions.",
      "Enum screen state binds fetching to loading, content, empty, error, and retry.",
    ],
    glossary: [
      {
        term: "جلسة العنوان (URLSession)",
        definition: {
          ar: "نظام Foundation لطلبات الشبكة والملفات.",
          en: "Foundation's system for network and file requests.",
        },
      },
      {
        term: "قابل للترميز (Codable)",
        definition: {
          ar: "عقد تحويل بين نماذج Swift وJSON ونحوه.",
          en: "A conversion contract between Swift models and JSON-like formats.",
        },
      },
      {
        term: "حالة HTTP (HTTP Status)",
        definition: {
          ar: "رمز نتيجة الطلب كنجاح أو مصادقة أو خادم.",
          en: "The request result code: success, authentication, server, and so on.",
        },
      },
      {
        term: "ترويسة (Header)",
        definition: {
          ar: "بيانات وصفية مرافقة للطلب أو الرد.",
          en: "Metadata accompanying a request or response.",
        },
      },
      {
        term: "عدم التكرار (Idempotency)",
        definition: {
          ar: "تكرار الطلب يعطي أثر مرة واحدة.",
          en: "Repeating a request has the effect of once.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import Foundation\n\nstruct Book: Decodable {\n    let title: String\n    let pages: Int\n}\nlet json = Data("{\\"title\\":\\"سند\\",\\"pages\\":120}".utf8)\nlet book = try JSONDecoder().decode(Book.self, from: json)\nprint(book.title, book.pages)',
    quiz: [
      {
        questionAr:
          "استجابة 500 بجسم JSON صالح فككتها كقائمة كتب فظهر خطأ فك مضلل. القاعدة المنتهكة؟",
        questionEn:
          "A 500 response with valid JSON decoded as a book list produced a misleading decoding error. The violated rule?",
        optionsAr: [
          "JSON لا يستخدم في الأخطاء",
          "القوائم لا تفك",
          "فحص حالة HTTP قبل فك الجسم",
          "الخادم لا يرسل 500",
        ],
        optionsEn: [
          "JSON is not used in errors",
          "Lists do not decode",
          "Check HTTP status before decoding the body",
          "Servers never send 500",
        ],
        answer: 2,
        explanationAr: "الحالة تقرر معنى الجسم؛ فك خطأ كنجاح يخفي السبب.",
        explanationEn:
          "Status decides the body's meaning; decoding an error as success hides the cause.",
      },
      {
        questionAr:
          "حقل خادم تغير اسمه فصار الفك يرمي خطأ واضحًا بدل بيانات ناقصة صامتة. هذا؟",
        questionEn:
          "A server field renamed, so decoding now throws clearly instead of silent missing data. This is?",
        optionsAr: [
          "خلل يجب إخفاؤه باختياريات كلها",
          "سبب لحذف النموذج",
          "دليل شبكة مقطوعة",
          "صرامة عقد Codable تحمي من فساد صامت",
        ],
        optionsEn: [
          "A flaw to hide by making everything optional",
          "A reason to delete the model",
          "Proof the network is down",
          "Codable contract strictness protecting against silent corruption",
        ],
        answer: 3,
        explanationAr:
          "خطأ فك ظاهر عند تغير العقد أرحم من بيانات فاسدة تتسرب للواجهة.",
        explanationEn:
          "A visible decoding error on contract change beats corrupt data leaking into the interface.",
      },
      {
        questionAr:
          "طلب دفع انقطع بعد تنفيذ الخادم وقبل وصول الرد فأعدته تلقائيًا فتكرر الدفع. الدرس؟",
        questionEn:
          "A payment request dropped after server execution before the response, auto-retried, and charged twice. The lesson?",
        optionsAr: [
          "طلبات كتابة تحتاج عدم تكرار آمن أو تأكيد نتيجة قبل إعادة",
          "إعادة أسرع تحل",
          "الدفع لا ينقطع",
          "تجاهل التكرار",
        ],
        optionsEn: [
          "Write requests need idempotency or result confirmation before retry",
          "Faster retry solves it",
          "Payments never drop",
          "Ignore duplication",
        ],
        answer: 0,
        explanationAr: "انقطاع بعد التنفيذ يجعل الإعادة العمياء تكرارًا فعليًا.",
        explanationEn:
          "A drop after execution makes blind retry an actual duplicate.",
      },
      {
        questionAr:
          "مدينة عربية بمسافات في عنوان طلب يبنى بنص ملصوق فينهار أو يفسد. الأداة الصحيحة؟",
        questionEn:
          "An Arabic city with spaces in a request URL built by string concatenation crashes or corrupts. Correct tool?",
        optionsAr: [
          "لصق أسرع",
          "URLComponents بوسائط استعلام مرمزة تلقائيًا",
          "حذف العربية من الطلب",
          "فك قسري أوسع",
        ],
        optionsEn: [
          "Faster concatenation",
          "URLComponents with automatically encoded query items",
          "Removing Arabic from the request",
          "Wider force unwrapping",
        ],
        answer: 1,
        explanationAr: "مكونات العنوان ترمز القيم بأمان بدل لصق نصي هش.",
        explanationEn:
          "URL components encode values safely instead of fragile string concatenation.",
      },
    ],
  },
  {
    slug: "ios-persistence-swiftdata-keychain",
    titleAr:
      "حفظ بيانات iOS المحلي (Persistence): SwiftData والإعدادات وسلسلة المفاتيح",
    titleEn: "iOS local persistence: SwiftData, settings, and Keychain",
    summaryAr:
      "بيانات تبقى بعد إغلاق التطبيق: SwiftData بنماذج @Model واستعلام @Query وعلاقات وترحيل، وإعدادات خفيفة UserDefaults و@AppStorage، وأسرار في Keychain لا في ملفات عادية، وملفات في مجلد مستندات، مع اختيار مخزن بحسب حساسية البيانات وحجمها واستعلامها.",
    summaryEn:
      "Data surviving app closure: SwiftData with @Model models, @Query fetching, relationships, and migration; light settings in UserDefaults and @AppStorage; secrets in Keychain, never plain files; and files in the documents directory—choosing a store by data sensitivity, size, and querying needs.",
    duration: "105 دقائق",
    source: "https://developer.apple.com/documentation/swiftdata",
    prerequisitesAr: [
      "الدروس السابقة: نماذج بنى وأصناف وشبكات ورموز مصادقة تحتاج مخزنًا آمنًا.",
      "نفترض iOS 17 فأحدث لـSwiftData الحديث.",
    ],
    prerequisitesEn: [
      "Previous lessons: struct and class models, networking, and auth tokens needing secure storage.",
      "We assume iOS 17+ for modern SwiftData.",
    ],
    objectivesAr: [
      "تعريف نموذج SwiftData وحقن حاويته في التطبيق.",
      "استعلام عناصر بـ@Query وفرزها وتصفيتها وحذفها.",
      "حفظ إعداد خفيف بـ@AppStorage وUserDefaults بحدوده.",
      "حفظ رمز سري في Keychain وقراءته وحذفه بأمان.",
      "اختيار مخزن بحسب حساسية وحجم واستعلام وعلاقات.",
    ],
    objectivesEn: [
      "Define a SwiftData model and inject its container into the app.",
      "Query elements with @Query, sorting, filtering, and deleting them.",
      "Store a light setting with @AppStorage and UserDefaults within their limits.",
      "Store a secret token in Keychain, read it, and delete it safely.",
      "Choose a store by sensitivity, size, querying, and relationships.",
    ],
    explanationAr: [
      "SwiftData إطار حفظ حديث فوق قاعدة بيانات: نموذج @Model صنف بخصائص محفوظة، وحاوية ModelContainer تحقن في مشهد التطبيق، وسياق ModelContext يدخل ويحذف ويحفظ، واستعلام @Query في العرض يجلب مرتبًا مصفى ويحدث الواجهة عند تغير البيانات. علاقات بين نماذج وترحيل مخطط عند تطور النموذج جزء من صيانة طويلة لا تفصيل لاحق.",
      "UserDefaults مخزن مفاتيح لقيم صغيرة: إعداد لغة ومفتاح إشعارات وعلم إكمال تعريف. @AppStorage يربطه بحالة عرض مباشرة. ليس قاعدة بيانات ولا مخزن أسرار ولا مكان قوائم كبيرة؛ إساءة استخدامه تبطئ إقلاعًا وتسرب أسرارًا في نسخ احتياطية غير محمية كفاية.",
      "Keychain مخزن نظام مشفر للأسرار الصغيرة: رموز مصادقة ومفاتيح. وصوله بواجهة SecItem إضافة وقراءة وحذفًا، وغالبًا يغلف بخدمة صغيرة مختبرة. رمز في UserDefaults أو ملف نصي سر مكشوف لأي نسخ أو فحص جهاز. كلمات مرور مستخدم لا تحفظ في التطبيق أصلًا؛ رمز جلسة قابل للإلغاء هو المحفوظ.",
      "ملفات كبيرة كصور ومستندات في مجلد مستندات التطبيق بعناوين ملفات، وقاعدة البيانات تحمل مراجعها لا بايتاتها الضخمة. اختيار المخزن قرار حساسية وحجم واستعلام: إعداد صغير، سر، نموذج علائقي، ملف. مخزن واحد لكل شيء علامة تصميم لم يفكر في البيانات.",
    ],
    explanationEn: [
      "SwiftData is a modern persistence framework over a database: an @Model class with stored properties, a ModelContainer injected into the app scene, a ModelContext inserting, deleting, and saving, and @Query in a view fetching sorted and filtered, updating the interface when data changes. Relationships between models and schema migration as models evolve are long-term maintenance, not an afterthought.",
      "UserDefaults is a key-value store for small values: language setting, notifications toggle, onboarding-completed flag. @AppStorage binds it directly to view state. It is not a database, not a secret store, and not a place for large lists; misusing it slows launch and leaks secrets into insufficiently protected backups.",
      "Keychain is the system's encrypted store for small secrets: auth tokens and keys. Access is via SecItem add, read, and delete, usually wrapped in a small tested service. A token in UserDefaults or a text file is an exposed secret to any copy or device inspection. User passwords are never stored in the app at all; a revocable session token is what is stored.",
      "Large files like images and documents live in the app's documents directory by file URL, with the database holding references, not their huge bytes. Store choice is a sensitivity, size, and query decision: small setting, secret, relational model, file. One store for everything signals a design that never thought about its data.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "إعداد لغة محفوظ بربط مباشر: اختيار يبقى بعد إغلاق التطبيق.",
            "شرح سطرًا سطرًا: (1) يعرف عرض إعداد لغة. (2) @AppStorage يربط متغيرًا بمفتاح UserDefaults فيحفظ كل تغيير ويقرأ عند الإقلاع. (3) body يصف الواجهة. (4) Picker اختيار مربوط مباشرة بقيمة الإعداد المحفوظة. (5) خيار عربية بوسم ar يخزن عند اختياره. (6) خيار إنجليزية بوسم en يخزن عند اختياره. (7) يغلق الاختيارات. (8) نمط مجزأ يعرض الخيارين جنبًا لجنب. (9) حشوة حول المحتوى. (10) يغلق body. (11) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A saved language setting with direct binding: a choice surviving app closure.",
            "Line by line: (1) Defines a language-setting view. (2) @AppStorage binds a variable to a UserDefaults key, saving every change and reading at launch. (3) body describes the interface. (4) A Picker bound directly to the stored setting value. (5) An Arabic option tagged ar, stored when chosen. (6) An English option tagged en, stored when chosen. (7) Closes the options. (8) Segmented style showing both options side by side. (9) Padding around the content. (10) Closes body. (11) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct LanguageSettingView: View {\n    @AppStorage("appLanguage") private var language = "ar"\n    var body: some View {\n        Picker("اللغة", selection: $language) {\n            Text("العربية").tag("ar")\n            Text("English").tag("en")\n        }\n        .pickerStyle(.segmented)\n        .padding()\n    }\n}',
          explanation: {
            ar: "إعداد صغير محفوظ بربط واحد بلا كود حفظ يدوي.",
            en: "A small setting persisted with one binding and no manual save code.",
          },
          expectedOutput:
            "مجزأ اختيار لغة عربية/إنجليزية؛ إغلاق التطبيق وإعادة فتحه يبقي الاختيار كما تركته.",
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
          ar: "SwiftData: نموذج واستعلام وحذف (SwiftData Model, Query, Delete)",
          en: "SwiftData model, query, and delete",
        },
        paragraphs: {
          ar: [
            "نموذج مهمة @Model بعنوان وإنجاز وتاريخ إنشاء، وحاوية تحقن في مشهد التطبيق بـmodelContainer. عرض يستعلم @Query مرتبًا بتاريخ الإنشاء ويعرض قائمة، وسياق بيئة يدخل مهمة ويحذف بالسحب. حفظ تلقائي غالبًا وحفظ صريح عند نقاط حساسة.",
            "علاقات كقائمة تحتوي مهام تعلن بعلاقة عكسية وقاعدة حذف متسلسل أو إبطال. ترحيل مخطط عند إضافة خاصية أو تغيير نوع يخطط قبل إصدار يكسر بيانات مستخدمين قائمين؛ اختبار ترحيل ببيانات إصدار سابق واجب إنتاجي.",
          ],
          en: [
            "A task @Model with title, completion, and creation date, and a container injected into the app scene with modelContainer. A view queries with @Query sorted by creation date and shows a list; an environment context inserts tasks and deletes by swipe. Saving is mostly automatic, explicit at sensitive points.",
            "Relationships like a list containing tasks declare an inverse and a cascade or nullify delete rule. Schema migration when adding a property or changing a type is planned before a release breaks existing users' data; migration testing with previous-version data is a production duty.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "import SwiftData\n\n@Model\nfinal class TaskRecord {\n    var title: String\n    var isDone: Bool\n    var createdAt: Date\n    init(title: String) {\n        self.title = title\n        self.isDone = false\n        self.createdAt = .now\n    }\n}\nstruct SavedTasksView: View {\n    @Environment(\\.modelContext) private var context\n    @Query(sort: \\TaskRecord.createdAt) private var tasks: [TaskRecord]\n    var body: some View {\n        List(tasks) { task in\n            Text(task.title)\n        }\n    }\n}",
          explanation: {
            ar: "نموذج محفوظ واستعلام حي يحدث القائمة عند تغير البيانات.",
            en: "A persisted model and live query updating the list when data changes.",
          },
          expectedOutput:
            "قائمة مهام محفوظة مرتبة بتاريخ إنشاء تبقى بعد إغلاق التطبيق وإعادة فتحه.",
        },
        table: {
          title: {
            ar: "قرار: أين تحفظ هذه البيانات؟ (Choosing a Store)",
            en: "Decision: where do I store this data?",
          },
          headers: {
            ar: ["المخزن", "يناسب عندما", "لا يناسب"],
            en: ["Store", "Fits when", "Does not fit"],
          },
          rows: [
            {
              cellsAr: [
                "UserDefaults / AppStorage",
                "إعداد صغير كاللغة ومفتاح إشعارات",
                "أسرار أو قوائم كبيرة أو علاقات",
              ],
              cellsEn: [
                "UserDefaults / AppStorage",
                "A small setting like language or notifications toggle",
                "Secrets, large lists, or relationships",
              ],
            },
            {
              cellsAr: [
                "Keychain سلسلة مفاتيح",
                "رمز جلسة أو مفتاح صغير سري",
                "بيانات كبيرة أو استعلام معقد",
              ],
              cellsEn: [
                "Keychain",
                "A session token or small secret key",
                "Large data or complex querying",
              ],
            },
            {
              cellsAr: [
                "SwiftData",
                "نماذج علائقية تستعلم وتفرز وتصفى",
                "إعداد واحد بسيط أو ملف ضخم",
              ],
              cellsEn: [
                "SwiftData",
                "Relational models queried, sorted, and filtered",
                "One simple setting or a huge file",
              ],
            },
            {
              cellsAr: [
                "ملفات مستندات",
                "صور ومستندات ووسائط كبيرة بمراجع",
                "بحث علائقي داخل المحتوى",
              ],
              cellsEn: [
                "Document files",
                "Large images, documents, and media by reference",
                "Relational search inside content",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سر في UserDefaults سر مكشوف (Secrets in UserDefaults Are Exposed)",
            en: "Security: secrets in UserDefaults are exposed",
          },
          body: {
            ar: "إعدادات التطبيق تنسخ وتفحص بسهولة نسبية؛ رموز المصادقة في Keychain المشفرة وحدها.",
            en: "App settings are relatively easy to copy and inspect; auth tokens belong only in the encrypted Keychain.",
          },
        },
      },
      {
        title: {
          ar: "Keychain بخدمة مغلفة (Keychain Behind a Service)",
          en: "Keychain behind a wrapping service",
        },
        paragraphs: {
          ar: [
            "خدمة Keychain صغيرة بواجهة حفظ وقراءة وحذف لرمز جلسة تخفي تفاصيل SecItem وسمات الوصول. مستوى وصول بعد فتح الجهاز يوازن أمانًا وتوفرًا خلفيًا. حذف عند تسجيل خروج واجب، ورمز منته يعالج بتجديد أو دخول جديد لا محاولات صامتة لا نهائية.",
            "اختبار خدمة أسرار ببديل ذاكرة في اختبارات وحدة، وتنفيذ حقيقي يفحص على جهاز. بيانات حساسة لا تسجل في سجلات ولا تظهر في لقطات شاشة معاينة. خصوصية الحفظ جزء من درس الأمن والخصوصية لاحقًا.",
          ],
          en: [
            "A small Keychain service with save, read, and delete for a session token hides SecItem details and access attributes. An after-first-unlock access level balances security and background availability. Deletion on sign-out is mandatory, and an expired token is handled by refresh or fresh sign-in, not endless silent attempts.",
            "Secret-service testing uses a memory double in unit tests; the real implementation is checked on device. Sensitive data is never logged nor shown in preview screenshots. Storage privacy is part of the later security and privacy lesson.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "protocol TokenStore {\n    func save(token: String) throws\n    func read() throws -> String?\n    func delete() throws\n}\nstruct MemoryTokenStore: TokenStore {\n    private var box: [String] = []\n    func save(token: String) throws {}\n    func read() throws -> String? { box.first }\n    func delete() throws {}\n}",
          explanation: {
            ar: "سر خلف واجهة صغيرة قابلة للاستبدال والاختبار بلا تسريب تفاصيل نظام.",
            en: "A secret behind a small swappable, testable interface without leaking system details.",
          },
          expectedOutput:
            "واجهة مخزن رمز بثلاث عمليات يغلف تنفيذ Keychain الحقيقي خلفها ويستبدل بذاكرة في الاختبار.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطط ترحيل النموذج قبل أول إصدار (Plan Migration Before First Release)",
            en: "Tip: plan model migration before first release",
          },
          body: {
            ar: "بيانات مستخدمين حقيقيين لا ترحل نفسها؛ تغيير مخطط بلا خطة ترحيل واختبار ببيانات سابقة مخاطرة فقدان.",
            en: "Real users' data does not migrate itself; a schema change without a migration plan and previous-data test risks loss.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: رمز مصادقة في UserDefaults (Token in UserDefaults)",
          en: "Mistake: token in UserDefaults",
        },
        body: {
          ar: "إعدادات مكشوفة نسبيًا للنسخ والفحص؛ الأسرار في Keychain المشفرة وحدها مع حذف عند خروج.",
          en: "Settings are relatively exposed to copying and inspection; secrets belong only in encrypted Keychain with deletion on sign-out.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة كبيرة في UserDefaults (Large List in UserDefaults)",
          en: "Mistake: large list in UserDefaults",
        },
        body: {
          ar: "مخزن إعدادات يحمل عند إقلاع ويبطئه؛ نماذج تستعلم مكانها SwiftData وملفات للوسائط.",
          en: "A settings store loads at launch and slows it; queried models belong in SwiftData and media in files.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير نموذج بلا ترحيل (Model Change Without Migration)",
          en: "Mistake: model change without migration",
        },
        body: {
          ar: "إضافة خاصية إجبارية بلا خطة قد تفشل فتح بيانات قائمة؛ ترحيل مخطط واختبار ببيانات إصدار سابق.",
          en: "Adding a required property without a plan may fail opening existing data; planned migration tested with previous-version data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مهام SwiftData كاملة",
          en: "Exercise: complete SwiftData tasks",
        },
        prompt: {
          ar: "نموذج مهمة وحاوية مشهد وقائمة استعلام مرتبة وإضافة بزر وحذف بالسحب وتبديل إنجاز بالنقر.",
          en: "A task model, scene container, sorted query list, add by button, swipe delete, and tap-to-toggle completion.",
        },
        requirements: {
          ar: ["سياق بيئة للإدخال والحذف.", "استعلام مرتب بتاريخ إنشاء."],
          en: [
            "Environment context for insert and delete.",
            "Query sorted by creation date.",
          ],
        },
        hint: {
          ar: "تبديل إنجاز يعدّل النموذج المحفوظ نفسه فينعكس ويحفظ.",
          en: "Toggling completion mutates the persisted model itself, reflecting and saving.",
        },
        solution: {
          language: "swift",
          code: 'struct TasksScreen: View {\n    @Environment(\\.modelContext) private var context\n    @Query(sort: \\TaskRecord.createdAt) private var tasks: [TaskRecord]\n    var body: some View {\n        NavigationStack {\n            List {\n                ForEach(tasks) { task in\n                    Button(task.isDone ? "✓ \\(task.title)" : task.title) {\n                        task.isDone.toggle()\n                    }\n                }\n                .onDelete { offsets in\n                    for index in offsets { context.delete(tasks[index]) }\n                }\n            }\n            .toolbar {\n                Button("إضافة") { context.insert(TaskRecord(title: "مهمة جديدة")) }\n            }\n        }\n    }\n}',
          explanation: {
            ar: "إدخال وحذف وتبديل على نماذج محفوظة واستعلام حي يعكس كل تغيير.",
            en: "Insert, delete, and toggle on persisted models with a live query reflecting every change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار مخزن لبيانات تطبيق",
          en: "Exercise: choosing stores for app data",
        },
        prompt: {
          ar: "صنف بيانات تطبيق تعلم: لغة واجهة، رمز جلسة، دروس محملة، صورة ملف، تقدم دروس علائقي؛ وبرر مخزن كل منها.",
          en: "Classify learning-app data: interface language, session token, downloaded lessons, profile image, relational lesson progress; justify each store.",
        },
        requirements: {
          ar: ["مخزن لكل بيان بحساسية وحجم واستعلام.", "تبرير سطر لكل اختيار."],
          en: [
            "A store per datum by sensitivity, size, and querying.",
            "One-line justification per choice.",
          ],
        },
        hint: {
          ar: "سر صغير وملف كبير ونموذج علائقي وإعداد خفيف أربعة مخازن مختلفة.",
          en: "Small secret, large file, relational model, and light setting are four different stores.",
        },
        solution: {
          language: "text",
          code: "لغة الواجهة: AppStorage - إعداد صغير غير سري\nرمز الجلسة: Keychain - سر صغير مشفر\nدروس محملة: ملفات مستندات - محتوى كبير بمراجع\nصورة الملف: ملف مستندات - بايتات كبيرة لا قاعدة\nتقدم الدروس: SwiftData - نماذج علائقية تستعلم وتفرز",
          explanation: {
            ar: "تصنيف بحساسية وحجم واستعلام يضع كل بيان في مخزنه الطبيعي.",
            en: "Classification by sensitivity, size, and querying puts each datum in its natural store.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SwiftData نماذج علائقية باستعلام حي وعلاقات وترحيل مخطط.",
      "UserDefaults وAppStorage لإعدادات صغيرة غير سرية فقط.",
      "Keychain المشفرة وحدها لرموز الجلسة والأسرار الصغيرة.",
      "ملفات كبيرة في مستندات بمراجع لا بايتات في قاعدة.",
      "اختيار المخزن قرار حساسية وحجم واستعلام لا عادة واحدة.",
    ],
    takeawaysEn: [
      "SwiftData gives relational models with live query, relationships, and planned migration.",
      "UserDefaults and AppStorage are for small non-secret settings only.",
      "Encrypted Keychain alone holds session tokens and small secrets.",
      "Large files live in documents by reference, not bytes in a database.",
      "Store choice is a sensitivity, size, and query decision, not one habit.",
    ],
    glossary: [
      {
        term: "الحفظ المحلي (Persistence)",
        definition: {
          ar: "بقاء البيانات بعد إغلاق التطبيق وإعادة فتحه.",
          en: "Data surviving app closure and reopening.",
        },
      },
      {
        term: "الحاوية (ModelContainer)",
        definition: {
          ar: "مخزن SwiftData المحقون في مشهد التطبيق.",
          en: "The SwiftData store injected into the app scene.",
        },
      },
      {
        term: "الاستعلام (Query)",
        definition: {
          ar: "جلب نماذج محفوظة مرتبة ومصفاة تحدث الواجهة.",
          en: "Fetching persisted models sorted and filtered, updating the interface.",
        },
      },
      {
        term: "سلسلة المفاتيح (Keychain)",
        definition: {
          ar: "مخزن نظام مشفر للأسرار الصغيرة.",
          en: "The system's encrypted store for small secrets.",
        },
      },
      {
        term: "ترحيل المخطط (Schema Migration)",
        definition: {
          ar: "تحويل بيانات محفوظة لشكل نموذج جديد بأمان.",
          en: "Safely converting persisted data to a new model shape.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct LanguageSettingView: View {\n    @AppStorage("appLanguage") private var language = "ar"\n    var body: some View {\n        Picker("اللغة", selection: $language) {\n            Text("العربية").tag("ar")\n            Text("English").tag("en")\n        }\n        .pickerStyle(.segmented)\n        .padding()\n    }\n}',
    quiz: [
      {
        questionAr: "رمز جلسة يحفظ في UserDefaults لسهولته. الحكم الأمني؟",
        questionEn:
          "A session token stored in UserDefaults for convenience. Security judgment?",
        optionsAr: [
          "آمن لأنه داخل التطبيق",
          "آمن إن كان قصيرًا",
          "يحتاج لونًا مختلفًا فقط",
          "سر مكشوف نسبيًا؛ مكانه Keychain المشفرة مع حذف عند خروج",
        ],
        optionsEn: [
          "Safe because it is inside the app",
          "Safe if short",
          "It only needs a different color",
          "A relatively exposed secret; its place is encrypted Keychain with deletion on sign-out",
        ],
        answer: 3,
        explanationAr: "إعدادات تنسخ وتفحص؛ الأسرار لمخزن مشفر مخصص.",
        explanationEn:
          "Settings get copied and inspected; secrets belong in a dedicated encrypted store.",
      },
      {
        questionAr: "تقدم دروس علائقي يستعلم ويفرز ويصفى. المخزن الأنسب؟",
        questionEn:
          "Relational lesson progress queried, sorted, and filtered. Best store?",
        optionsAr: [
          "SwiftData بنماذج وعلاقات واستعلام",
          "UserDefaults بقائمة نصوص",
          "Keychain",
          "ملف صورة",
        ],
        optionsEn: [
          "SwiftData with models, relationships, and query",
          "UserDefaults with a text list",
          "Keychain",
          "An image file",
        ],
        answer: 0,
        explanationAr:
          "استعلام وعلاقات وفرز هي وظيفة قاعدة نماذج لا مخزن إعدادات.",
        explanationEn:
          "Querying, relationships, and sorting are a model database's job, not a settings store.",
      },
      {
        questionAr:
          "إصدار جديد يضيف خاصية إجبارية لنموذج محفوظ بلا ترحيل فيفشل فتح بيانات قائمة. الدرس؟",
        questionEn:
          "A new release adds a required property to a persisted model without migration and existing data fails to open. The lesson?",
        optionsAr: [
          "حذف بيانات المستخدمين حل مقبول",
          "ترحيل مخطط مختبر ببيانات إصدار سابق قبل الإصدار",
          "نماذج لا تتغير أبدًا",
          "تجاهل مستخدمين قائمين",
        ],
        optionsEn: [
          "Deleting user data is an acceptable solution",
          "Planned migration tested with previous-version data before release",
          "Models never change",
          "Ignore existing users",
        ],
        answer: 1,
        explanationAr:
          "بيانات حقيقية قائمة مسؤولية ترحيل مختبر لا مفاجأة إصدار.",
        explanationEn:
          "Existing real data is a tested-migration responsibility, not a release surprise.",
      },
      {
        questionAr:
          "صورة ملف ضخمة تخزن بايتاتها في قاعدة بيانات فتثقل استعلاماتها. الإصلاح؟",
        questionEn:
          "A huge profile image stored as bytes in the database burdens its queries. The fix?",
        optionsAr: [
          "ضغط القاعدة كلها",
          "حذف الصورة",
          "ملف في مستندات وقاعدة تحمل مرجعه فقط",
          "نسخ الصورة مرتين",
        ],
        optionsEn: [
          "Compressing the whole database",
          "Deleting the image",
          "A file in documents with the database holding only its reference",
          "Copying the image twice",
        ],
        answer: 2,
        explanationAr: "بايتات كبيرة لملفات ومراجع خفيفة لقاعدة تستعلم بسرعة.",
        explanationEn:
          "Large bytes belong in files; light references keep database queries fast.",
      },
    ],
  },
];
