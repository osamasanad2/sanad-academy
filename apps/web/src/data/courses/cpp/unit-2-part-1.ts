import type { CourseLesson } from "@/data/course-types";

export const cppUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "cpp-ownership-smart-pointers",
    titleAr:
      "الملكية والمؤشرات الذكية: `unique_ptr` و`shared_ptr` و`weak_ptr` وقاعدة الصفر والخمسة",
    titleEn:
      "Ownership and smart pointers: unique_ptr, shared_ptr, weak_ptr, and the Rule of Zero/Five",
    summaryAr:
      "في الوحدة الأولى كتبت كائنات تعيش على المكدس (`Stack`) وتموت بنهاية نطاقها، لكن البرامج الحقيقية تحتاج كائنات تعيش أطول من دالة واحدة: عقدة في شجرة، جلسة مستخدم، مورد ملف أو اتصال. السؤال المركزي في `C++` الحديثة ليس «كيف أخصّص ذاكرة؟» بل «من يملك هذا الكائن، ومن يحرّره، ومتى؟». نبني هنا نموذج ملكية (`Ownership Model`) صريحًا: مالك وحيد بـ`std::unique_ptr` هو الافتراضي، وملكية مشتركة بـ`std::shared_ptr` استثناء مبرر، ومراقبة بلا ملكية بـ`std::weak_ptr` تكسر الدورات، ومؤشرات خام (`Raw Pointers`) ومراجع للمراقبة فقط لا للحذف أبدًا. نستخدم `make_unique` و`make_shared`، ونقرأ عدّاد المراجع، ونفهم لماذا تتسرب دورة `shared_ptr` رغم العدّ، ونختم بقاعدة الصفر (`Rule of Zero`) وقاعدة الخمسة (`Rule of Five`) اللتين تجعلان أصنافك آمنة دون إدارة يدوية. وستطبق هذا النموذج في كل درس لاحق من الوحدة، من نقل الملكية والحاويات إلى مشروع محلل السجلات الختامي الذي يجمع القرارات كلها في برنامج واحد قابل للاختبار والشرح والمراجعة.",
    summaryEn:
      "In unit one you wrote objects that live on the stack and die at the end of their scope, but real programs need objects that outlive a single function: a tree node, a user session, a file or connection resource. The central question in modern C++ is not 'how do I allocate memory?' but 'who owns this object, who releases it, and when?' Here we build an explicit ownership model: single ownership with std::unique_ptr is the default, shared ownership with std::shared_ptr is a justified exception, non-owning observation with std::weak_ptr breaks cycles, and raw pointers and references are for observing only, never deleting. We use make_unique and make_shared, read the reference count, understand why a shared_ptr cycle leaks despite counting, and finish with the Rule of Zero and Rule of Five that keep your classes safe without manual management.",
    duration: "130 دقيقة",
    source: "https://en.cppreference.com/w/cpp/memory/unique_ptr",
    prerequisitesAr: [
      "وحدة `C++` الأولى: الأصناف والمنشئات والمدمّرات (`Constructors`/`Destructors`) ونطاق المتغيرات وعمرها (`Lifetime`).",
      "المؤشرات والمراجع الأساسية: `*` و`&` و`nullptr`، وفكرة التخصيص على الكومة (`Heap`) مقابل المكدس.",
      "راحة مع قوالب بسيطة عند الاستخدام مثل `std::vector<T>`، دون الحاجة لكتابة قوالبك بعد.",
    ],
    prerequisitesEn: [
      "C++ unit one: classes, constructors and destructors, variable scope and lifetime.",
      "Basic pointers and references: *, &, nullptr, and heap versus stack allocation.",
      "Comfort using simple templates such as std::vector<T>, without writing your own templates yet.",
    ],
    objectivesAr: [
      "صياغة سؤال الملكية لأي مورد: من المالك، ومتى ينتهي عمره، ومن يحرّره عند كل مسار خروج.",
      "استخدام `unique_ptr` مالكًا افتراضيًا ونقل ملكيته بـ`std::move` دون نسخ، وإنشاؤه بـ`make_unique`.",
      "تبرير `shared_ptr` عند ملكية مشتركة حقيقية فقط، وقراءة `use_count` وفهم كلفة العدّ الذري.",
      "كسر دورات الملكية بـ`weak_ptr` وفحصها بـ`lock()` قبل الاستخدام، وتمييز المراقب من المالك في التواقيع.",
      "تطبيق قاعدة الصفر افتراضيًا، ومعرفة متى تفرض قاعدة الخمسة نفسها عند إدارة مورد خام مباشرة.",
    ],
    objectivesEn: [
      "State the ownership question for any resource: who owns it, when its lifetime ends, and who releases it on every exit path.",
      "Use unique_ptr as the default owner, transfer it with std::move without copying, and create it with make_unique.",
      "Justify shared_ptr only for genuinely shared ownership, read use_count, and understand atomic counting cost.",
      "Break ownership cycles with weak_ptr, check it with lock() before use, and distinguish observers from owners in signatures.",
      "Apply the Rule of Zero by default, and know when the Rule of Five is forced by directly managing a raw resource.",
    ],
    explanationAr: [
      "كل تسرب ذاكرة وكل استخدام بعد التحرير (`Use-After-Free`) وكل حذف مزدوج (`Double Delete`) في `C++` هو في العمق إجابة غامضة عن سؤال الملكية. حين تكتب `new Session()` وتخزّن المؤشر الخام في ثلاثة أماكن، لا يعرف أيٌّ منها هل هو المسؤول عن `delete`، فيحذف الجميع أو لا أحد. النموذج الحديث يقلب المسؤولية: **الملكية خاصية للنوع نفسه لا تعليق في التوثيق**. نوع المتغير يعلن إن كان مالكًا وحيدًا أو شريكًا في الملكية أو مجرد مراقب، والمدمّر (`Destructor`) يحرّر المورد حتميًا عند نهاية النطاق مهما كان مسار الخروج: عودة طبيعية أو استثناء أو خروج مبكر. هذا هو `RAII` الذي رأيته في الوحدة الأولى مع الملفات والحاويات، ممتدًا الآن إلى أي كائن على الكومة: اربط عمر المورد بعمر كائن مالك على المكدس، ودع النطاق يقرر التحرير بدل ذاكرتك.",
      "المالك الافتراضي هو `std::unique_ptr<T>`: مؤشر ذكي بحجم مؤشر خام تقريبًا، لا يُنسخ أبدًا، ويُحرّر كائنه عند موته. عدم القابلية للنسخ ليست إزعاجًا بل هي الضمان نفسه: يستحيل أن يملك اثنان الكائن نفسه، فلا حذف مزدوج. نقل الملكية صريح بـ`std::move` فيصبح المصدر فارغًا (`nullptr`) ويعرف القارئ أن الملكية انتقلت. أنشئه بـ`std::make_unique<T>(args)` لا بـ`new` مكشوف، فتحصل على أمان استثناءات أفضل وسطر واحد لا يسرّب إن فشل شيء في المنتصف. ومتى تحتاجه أصلًا؟ حين يجب أن يعيش الكائن أطول من نطاق منشئه، أو يكون متعدد الأشكال عبر واجهة أساسية (`Polymorphism`)، أو اختياري الوجود، أو كبيرًا لا تريد نسخه. غير ذلك، كائن عادي بالقيمة (`Value`) على المكدس أبسط وأسرع، ولا مؤشر ذكي لمجرد العادة.",
      "أما `std::shared_ptr<T>` فيملك الكائن جماعيًا: كتلة تحكم (`Control Block`) فيها عدّاد مراجع، وكل نسخة تزيد العدّ وكل موت ينقصه، وعند الصفر يُحرَّر الكائن. هذه قوة حقيقية حين لا يوجد مالك طبيعي واحد: عقدة يشار إليها من ذاكرة مؤقتة ومن طلبات جارية معًا، ويموت الكائن حين ينتهي آخر مستخدم أيًّا كان ترتيبهم. لكن الكلفة حقيقية أيضًا: تخصيص كتلة التحكم، وعدّ ذري (`Atomic`) آمن بين الخيوط يكلف أكثر من مؤشر خام، والأخطر أن الملكية المشتركة تخفي سؤال «من يملك؟» بدل إجابته، فتتحول إلى تصميم ضبابي يعيش فيه كل شيء للأبد. القاعدة المهنية: ابدأ بـ`unique_ptr` دائمًا، واصعد إلى `shared_ptr` فقط حين تستطيع تسمية مالكين حقيقيين متعددين لا يعرف أحدهما متى ينتهي الآخر. وأنشئه بـ`make_shared` فيجمع الكائن وكتلة التحكم في تخصيص واحد.",
      "نقطة ضعف العدّ المرجعي هي الدورة (`Cycle`): أب يملك ابنًا بـ`shared_ptr` والابن يشير عودة إلى أبيه بـ`shared_ptr`، فلا يصل العدّان إلى الصفر أبدًا ويتسرب الاثنان بصمت رغم أن لا أحد خارجهما يستخدمهما. الحل `std::weak_ptr<T>`: مراقب لا يزيد العدّ، يراقب كائنًا يملكه آخرون، وقبل استخدامه تستدعي `lock()` فتحصل على `shared_ptr` مؤقت إن كان حيًا أو فارغ إن مات. بهذا تنكسر الدورة: اتجاه الملكية واحد، والعودة مراقبة. وتعمّم الفكرة على التواقيع كلها: دالة تأخذ `T&` أو `T*` خامًا تقول «أراقب فقط، لا أملك ولا أحرّر، وعلى المتصل إبقاء الكائن حيًا أثناء النداء»، ودالة تأخذ `unique_ptr<T>` بالقيمة تقول «أستلم الملكية»، ودالة تأخذ `shared_ptr<T>` تقول «أشارك في الملكية وسأحتفظ بنسخة». حين تقرأ التواقيع بهذه اللغة يصبح عمر كل كائن في برنامجك قابلًا للتتبع بعينك.",
    ],
    explanationEn: [
      "Every memory leak, use-after-free and double delete in C++ is at root an ambiguous answer to the ownership question. When you write new Session() and store the raw pointer in three places, none of them knows whether it is responsible for delete, so everyone deletes or no one does. The modern model inverts the responsibility: **ownership is a property of the type itself, not a comment in documentation**. A variable's type declares whether it is sole owner, co-owner, or mere observer, and the destructor releases the resource deterministically at scope exit whatever the path: normal return, exception, or early exit. This is the RAII you met in unit one with files and containers, now extended to any heap object: bind the resource's lifetime to an owning stack object's lifetime, and let scope decide release instead of your memory.",
      "The default owner is std::unique_ptr<T>: a smart pointer roughly the size of a raw pointer, never copyable, releasing its object when it dies. Non-copyability is not an annoyance but the guarantee itself: two owners of the same object are impossible, so no double delete. Transfer is explicit with std::move, leaving the source null and telling the reader ownership moved. Create it with std::make_unique<T>(args), not exposed new, for better exception safety and one line that cannot leak if something fails midway. When do you need it at all? When the object must outlive its creator's scope, be polymorphic through a base interface, be optionally present, or be large and uncopyable. Otherwise a plain value object on the stack is simpler and faster; no smart pointer by habit.",
      "std::shared_ptr<T> owns collectively: a control block holds a reference count, each copy increments it and each death decrements it, and at zero the object is released. That is real power when no single natural owner exists: a node referenced by a cache and by in-flight requests together, dying when the last user finishes whatever their order. But the cost is real too: control-block allocation, thread-safe atomic counting pricier than a raw pointer, and most dangerously shared ownership can hide the 'who owns?' question instead of answering it, decaying into a foggy design where everything lives forever. The professional rule: start with unique_ptr always, and climb to shared_ptr only when you can name genuinely multiple owners who do not know when each other finishes. Create it with make_shared so object and control block share one allocation.",
      "Reference counting's weakness is the cycle: a parent owns a child via shared_ptr and the child points back to the parent via shared_ptr, so neither count ever reaches zero and both leak silently though nobody outside uses them. The fix is std::weak_ptr<T>: an observer that does not raise the count, watching an object others own; before use you call lock(), receiving a temporary shared_ptr if it lives or an empty one if it died. The cycle breaks: ownership flows one way, the back-reference observes. Generalize this to all signatures: a function taking T& or raw T* says 'I only observe, I neither own nor release, and the caller must keep it alive during the call'; taking unique_ptr<T> by value says 'I take ownership'; taking shared_ptr<T> says 'I co-own and will keep a copy'. Reading signatures in this language makes every object's lifetime in your program traceable by eye.",
    ],
    sections: [
      {
        title: {
          ar: "`unique_ptr` عمليًا: إنشاء ونقل وتعدد أشكال بلا `new` مكشوف",
          en: "unique_ptr in practice: creation, transfer, and polymorphism with no exposed new",
        },
        paragraphs: {
          ar: [
            "لاحظ في المثال أن `new` لا يظهر أبدًا: `make_unique` ينشئ ويملك في خطوة واحدة. تمرير الملكية إلى دالة يكون بـ`std::move` عند النداء، وبعدها المصدر فارغ فأي استخدام له خطأ منطقي يجب أن يلفت نظرك في المراجعة. وإن أرادت الدالة المراقبة فقط مرّر `*ptr` مرجعًا أو `ptr.get()` مؤشرًا خامًا، وبهذا يبقى المالك واحدًا واضحًا في مكان واحد. النمط الأشهر للاستخدام هو المصنع (`Factory`) الذي يعيد `unique_ptr<Shape>` بينما النوع الفعلي دائرة أو مستطيل؛ المتصل يملك عبر الواجهة الأساسية والمدمّر الافتراضي (`Virtual Destructor`) في الأساس يضمن تحرير النوع المشتق كاملًا. غياب المدمّر الافتراضي هنا خطأ كلاسيكي يحرّر جزء الأساس فقط.",
            "حاويات من `unique_ptr` هي طريقة امتلاك مجموعة متعددة الأشكال: `vector<unique_ptr<Shape>>` يملك كل عنصر، ونمو الحاوية ينقل المؤشرات لا الكائنات، فتبقى عناوين الكائنات ثابتة ومراجع المراقبين صالحة. وإعادة ترتيب العناصر أو حذف عنصر يحرّره فورًا وحتميًا. قارن هذا بـ`vector<Shape*>` خام: من يحذف عند مسح الحاوية؟ لا أحد يعرف. وقارن بـ`vector<Shape>` بالقيمة: تقطيع (`Slicing`) يفقد الجزء المشتق. لهذا الثلاثي — قيمة، أو `unique_ptr`، أو `shared_ptr` عند التبرير — هو قائمة خيارات الملكية الكاملة في `C++` الحديثة تقريبًا، والمؤشر الخام ليس خيار ملكية أبدًا بل أداة مراقبة أو توافق مع واجهات قديمة.",
          ],
          en: [
            "Notice new never appears: make_unique creates and owns in one step. Handing ownership to a function uses std::move at the call, after which the source is null so any use of it is a logic error review should catch. If the function only observes, pass *ptr as a reference or ptr.get() as a raw pointer, keeping one clear owner in one place. The most common pattern is a factory returning unique_ptr<Shape> while the actual type is a circle or rectangle; the caller owns through the base interface and a virtual destructor in the base guarantees the derived part is fully released. A missing virtual destructor here is the classic bug that releases only the base slice.",
            "Containers of unique_ptr are how you own a polymorphic collection: vector<unique_ptr<Shape>> owns each element, and container growth moves pointers not objects, so object addresses stay stable and observer references remain valid. Reordering or erasing an element releases it immediately and deterministically. Compare raw vector<Shape*>: who deletes when the container clears? Nobody knows. Compare vector<Shape> by value: slicing loses the derived part. So the trio—value, unique_ptr, or shared_ptr when justified—is nearly the complete ownership menu in modern C++, and a raw pointer is never an ownership option, only an observation tool or legacy-interface adapter.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <memory>
#include <utility>
#include <vector>
struct Shape {
  virtual ~Shape() = default;              // required for base ownership
  virtual double area() const = 0;
};
struct Circle : Shape {
  double r;
  explicit Circle(double radius) : r(radius) {}
  double area() const override { return 3.14159 * r * r; }
};
std::unique_ptr<Shape> makeShape() {       // factory hands over ownership
  return std::make_unique<Circle>(2.0);
}
void observe(const Shape& s) {             // observes only, never owns
  std::cout << "area=" << s.area() << '\\n';
}
int main() {
  std::vector<std::unique_ptr<Shape>> shapes;
  shapes.push_back(makeShape());
  shapes.push_back(std::make_unique<Circle>(1.0));
  for (const auto& s : shapes) observe(*s);
  auto mine = std::move(shapes[0]);        // ownership moves out
  std::cout << std::boolalpha << "slot empty: " << (shapes[0] == nullptr)
            << ", mine area=" << mine->area() << '\\n';
}  // mine and shapes release everything here, deterministically`,
          explanation: {
            ar: "مصنع يعيد ملكية، وحاوية تملك عناصر متعددة الأشكال، ودالة تراقب بمرجع، ونقل صريح يفرغ المصدر؛ لا `new` ولا `delete` في أي مكان.",
            en: "A factory returns ownership, a container owns polymorphic elements, a function observes by reference, and an explicit move empties the source; no new or delete anywhere.",
          },
          expectedOutput:
            "area=12.5664\narea=3.14159\nslot empty: true, mine area=12.5664",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنشئ مالكين من مؤشر خام واحد",
            en: "Warning: never create two owners from one raw pointer",
          },
          body: {
            ar: "كتابة `unique_ptr<T> a(p); unique_ptr<T> b(p);` أو `shared_ptr` ثانٍ من `get()` تعني حذفًا مزدوجًا مؤكدًا. المالك يُنشأ مرة واحدة عند الولادة بـ`make_unique`/`make_shared`، وبعدها تنتقل الملكية أو تُشارك بالنسخ من المالك نفسه لا من المؤشر الخام.",
            en: "Writing unique_ptr<T> a(p); unique_ptr<T> b(p); or a second shared_ptr from get() means certain double delete. The owner is created once at birth via make_unique/make_shared; afterwards ownership moves or is shared by copying the owner itself, never from the raw pointer.",
          },
        },
      },
      {
        title: {
          ar: "`shared_ptr` و`weak_ptr`: ملكية مشتركة مبررة ودورة مكسورة",
          en: "shared_ptr and weak_ptr: justified shared ownership and a broken cycle",
        },
        paragraphs: {
          ar: [
            "المثال يبني شجرة عقد: الأب يملك أبناءه بـ`shared_ptr` لأن ذاكرة مؤقتة خارجية قد تحتفظ بعقدة بعد حذفها من الشجرة، والابن يشير إلى أبيه بـ`weak_ptr` لأنه لا يملكه. جرّب ذهنيًا العكس: لو كان مؤشر الأب `shared_ptr` لتشكّلت دورة وتسربت الشجرة كلها عند خروج الجذر من النطاق، دون أي تحذير من المترجم. و`lock()` عند الحاجة إلى الأب يعيد `shared_ptr` مؤقتًا يبقيه حيًا أثناء الاستخدام حتى لو مات المالك الأصلي في منتصف العملية، أو فارغًا فتتعامل مع غيابه بوعي. هذا النمط — ملكية للأسفل ومراقبة للأعلى — هو شكل أغلب هياكل البيانات الصحيحة: قوائم وشجرات ورسوم واجهات.",
            "انتبه لحدود الأمان بين الخيوط: عدّاد `shared_ptr` نفسه آمن ذريًا، فنسخ المؤشرات وموتها من خيوط مختلفة لا يفسد العدّ، لكن الكائن المُشار إليه ليس محميًا؛ كتابة خيطين في الكائن نفسه سباق بيانات (`Data Race`) يحتاج قفلًا أو تصميمًا آخر. و`use_count` أداة تشخيص في الاختبارات والتصحيح، لا منطق برنامج يعتمد عليه، لأن قيمته في بيئة متعددة الخيوط لقطة لحظية قد تتغير فورًا. وأخيرًا `enable_shared_from_this` حين يحتاج كائن أن يمنح شركاء جددًا ملكية مشتركة في نفسه من داخله، بدل إنشاء `shared_ptr` ثانٍ من `this` الخام وهو الحذف المزدوج بعينه.",
          ],
          en: [
            "The example builds a node tree: the parent owns children via shared_ptr because an external cache may retain a node after removal from the tree, and the child points to its parent via weak_ptr because it does not own it. Try the reverse mentally: if the parent pointer were shared_ptr a cycle forms and the whole tree leaks when the root leaves scope, with no compiler warning. lock() when the parent is needed returns a temporary shared_ptr keeping it alive during use even if the original owner dies mid-operation, or empty so you handle absence consciously. This pattern—ownership downward, observation upward—is the shape of most correct data structures: lists, trees, and UI graphs.",
            "Mind the thread-safety boundary: shared_ptr's count itself is atomic-safe, so copying and destroying pointers from different threads cannot corrupt the count, but the pointee is not protected; two threads writing the same object is a data race needing a lock or another design. use_count is a diagnostic tool for tests and debugging, not program logic to depend on, since in multithreaded code it is an instant snapshot that may change immediately. Finally, enable_shared_from_this serves when an object must grant new co-owners shared ownership of itself from inside, instead of creating a second shared_ptr from raw this, which is double delete itself.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
struct Node {
  std::string name;
  std::vector<std::shared_ptr<Node>> children;  // owns downward
  std::weak_ptr<Node> parent;                   // observes upward: no cycle
  explicit Node(std::string n) : name(std::move(n)) {}
  ~Node() { std::cout << "destroyed " << name << '\\n'; }
};
int main() {
  auto root = std::make_shared<Node>("root");
  auto child = std::make_shared<Node>("child");
  child->parent = root;
  root->children.push_back(child);
  std::cout << "root owners: " << root.use_count() << '\\n';  // 1: weak adds none
  if (auto p = child->parent.lock()) {
    std::cout << "child sees parent " << p->name << '\\n';
  }
  child.reset();
  root.reset();  // count reaches zero: both destroyed, nothing leaks
  std::cout << "done\\n";
}`,
          explanation: {
            ar: "ملكية للأسفل بـ`shared_ptr` ومراقبة للأعلى بـ`weak_ptr`؛ العدّ لا يزيد بالمراقبة، وعند موت آخر مالك تُدمَّر العقدتان حتميًا.",
            en: "Ownership downward via shared_ptr, observation upward via weak_ptr; observing adds no count, and when the last owner dies both nodes are destroyed deterministically.",
          },
          expectedOutput:
            "root owners: 1\nchild sees parent root\ndestroyed root\ndestroyed child\ndone",
        },
        table: {
          title: {
            ar: "جدول قرار: أي نوع ملكية تختار؟",
            en: "Decision table: which ownership type do you choose?",
          },
          headers: {
            ar: ["الحالة", "النوع", "كلفة", "مثال"],
            en: ["Situation", "Type", "Cost", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "عمر مرتبط بنطاق واضح",
                "قيمة `T` على المكدس",
                "الأرخص، بلا تخصيص",
                "نقطة، إعدادات، سلسلة محلية",
              ],
              cellsEn: [
                "Lifetime tied to a clear scope",
                "Value T on the stack",
                "Cheapest, no allocation",
                "A point, settings, a local string",
              ],
            },
            {
              cellsAr: [
                "مالك واحد وكائن يعيش أطول أو متعدد الأشكال",
                "`unique_ptr<T>`",
                "بحجم مؤشر، بلا عدّ",
                "عقدة شجرة، شكل من مصنع",
              ],
              cellsEn: [
                "One owner, object outlives scope or is polymorphic",
                "unique_ptr<T>",
                "Pointer-sized, no counting",
                "A tree node, a factory shape",
              ],
            },
            {
              cellsAr: [
                "مالكون حقيقيون متعددون بلا ترتيب موت معروف",
                "`shared_ptr<T>`",
                "كتلة تحكم وعدّ ذري",
                "جلسة في ذاكرة وطلبات جارية",
              ],
              cellsEn: [
                "Genuinely multiple owners, unknown death order",
                "shared_ptr<T>",
                "Control block, atomic count",
                "A session in cache and in-flight requests",
              ],
            },
            {
              cellsAr: [
                "مراقبة كائن يملكه آخرون وقد يموت قبلك",
                "`weak_ptr<T>` مع `lock()`",
                "كتلة تحكم بلا إبقاء حيًا",
                "ابن يشير إلى أبيه، ذاكرة مؤقتة",
              ],
              cellsEn: [
                "Observing an object others own that may die first",
                "weak_ptr<T> with lock()",
                "Control block, keeps nothing alive",
                "Child to parent, a cache entry",
              ],
            },
            {
              cellsAr: [
                "استخدام مؤقت أثناء نداء واحد",
                "`T&` أو `T*` خام مراقب",
                "صفر كلفة، صفر ضمان عمر",
                "معامل دالة رسم أو حساب",
              ],
              cellsEn: [
                "Temporary use during one call",
                "T& or raw T* observer",
                "Zero cost, zero lifetime guarantee",
                "A draw or compute function parameter",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ التواقيع لغة ملكية",
            en: "Tip: read signatures as an ownership language",
          },
          body: {
            ar: "معامل `unique_ptr<T>` بالقيمة يعني استلام ملكية، و`shared_ptr<T>` يعني مشاركة واحتفاظًا، و`const T&` يعني مراقبة أثناء النداء فقط. إن لم تستطع شرح ملكية كل معامل في دالتك بجملة واحدة، فالتصميم يحتاج إعادة نظر قبل الكود.",
            en: "A unique_ptr<T> by value means taking ownership, shared_ptr<T> means co-owning and retaining, const T& means observing during the call only. If you cannot explain each parameter's ownership in one sentence, the design needs rethinking before the code.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة الصفر والخمسة: أصناف آمنة دون إدارة يدوية",
          en: "Rule of Zero and Rule of Five: safe classes without manual management",
        },
        paragraphs: {
          ar: [
            "قاعدة الصفر (`Rule of Zero`) تقول: لا تكتب أيًّا من الدوال الخاصة الخمس — المدمّر، منشئ النسخ، إسناد النسخ، منشئ النقل، إسناد النقل — بل ابنِ صنفك من أعضاء يديرون أنفسهم: `string` و`vector` و`unique_ptr` و`shared_ptr`. عندها يولّد المترجم نسخًا ونقلًا ومدمّرًا صحيحين تلقائيًا من الأعضاء، ولا يوجد مورد خام تنساه. أغلب أصناف التطبيقات يجب أن تكون هكذا؛ صنف جلسة فيه `string` و`vector<unique_ptr<...>>` آمن بالكامل دون سطر إدارة واحد. وإن احتجت منع النسخ لأن عضوك `unique_ptr`، فالمنع يأتي تلقائيًا من العضو، وتعلن النقل صراحة بـ`= default` إن أردته. الصفر ليس كسلًا بل تفويض الإدارة لمن كتبها واختبرها قبلك.",
            "قاعدة الخمسة (`Rule of Five`) تظهر حين تدير موردًا خامًا مباشرة: مقبض نظام تشغيل، ذاكرة `new[]`، اتصال مكتبة C. عندها كتابة المدمّر وحده خطأ، لأن النسخ الافتراضي ينسخ المقبض فيحرّره مالكان. إما أن تعرّف الخمسة كلها بمعانٍ صحيحة، أو تحذف النسخ وتعرّف النقل والمدمّر، وهو الغالب. والحل الأذكى غالبًا تغليف المورد مرة واحدة في صنف صغير بقاعدة الخمسة، ثم بناء كل ما فوقه بقاعدة الصفر. ولاحظ التفاعل مع درس النقل التالي: إعلان المدمّر وحده يمنع توليد عمليات النقل تلقائيًا فيتحول النقل إلى نسخ صامت مكلف، وهو سبب شائع لبطء لا يظهر في أي تحذير. راجع أصنافك: كل صنف إما صفر أو خمسة، ولا منطقة وسطى آمنة.",
          ],
          en: [
            "The Rule of Zero says: write none of the five special functions—destructor, copy constructor, copy assignment, move constructor, move assignment—but build your class from members that manage themselves: string, vector, unique_ptr, shared_ptr. The compiler then generates correct copy, move and destructor from the members, and no raw resource exists to forget. Most application classes should be this way; a session class holding a string and a vector<unique_ptr<...>> is fully safe with zero management lines. If copying must be forbidden because a member is unique_ptr, the ban comes automatically from the member, and you declare moves explicitly with = default if wanted. Zero is not laziness but delegating management to those who wrote and tested it before you.",
            "The Rule of Five appears when you manage a raw resource directly: an OS handle, new[] memory, a C library connection. Then writing only the destructor is a bug, because default copying copies the handle so two owners release it. Either define all five with correct semantics, or delete copying and define moves plus destructor, the common case. The smarter solution is usually wrapping the resource once in a small Rule-of-Five class, then building everything above it under Rule of Zero. Note the interaction with the next lesson on moves: declaring a destructor alone suppresses automatic move generation, turning moves into silent expensive copies, a common cause of slowness no warning shows. Audit your classes: each is either zero or five; there is no safe middle ground.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>
// Rule of Zero: members manage themselves, compiler generates the rest.
struct Session {
  std::string user;
  std::vector<std::unique_ptr<std::string>> notes;
  // No destructor, no copy/move written by hand.
  // Copying is auto-deleted (unique_ptr member); moving works.
};
// Rule of Five wrapper: the one place a raw resource is managed.
class Buffer {
 public:
  explicit Buffer(std::size_t n) : data_(new char[n]), size_(n) {}
  ~Buffer() { delete[] data_; }
  Buffer(const Buffer&) = delete;             // no copying a raw owner
  Buffer& operator=(const Buffer&) = delete;
  Buffer(Buffer&& other) noexcept
      : data_(std::exchange(other.data_, nullptr)),
        size_(std::exchange(other.size_, 0)) {}
  Buffer& operator=(Buffer&& other) noexcept {
    if (this != &other) {
      delete[] data_;
      data_ = std::exchange(other.data_, nullptr);
      size_ = std::exchange(other.size_, 0);
    }
    return *this;
  }
  std::size_t size() const { return size_; }
 private:
  char* data_;
  std::size_t size_;
};
int main() {
  Session s{"sara", {}};
  s.notes.push_back(std::make_unique<std::string>("first"));
  Session moved = std::move(s);
  Buffer b(1024);
  Buffer b2 = std::move(b);
  std::cout << moved.user << " notes=" << moved.notes.size()
            << " buffer=" << b2.size() << " old=" << b.size() << '\\n';
}`,
          explanation: {
            ar: "صنف بقاعدة الصفر آمن بأعضائه، وغلاف صغير واحد بقاعدة الخمسة يدير المورد الخام وينقل ملكيته تاركًا المصدر فارغًا آمنًا للتدمير.",
            en: "A Rule-of-Zero class safe through its members, and one small Rule-of-Five wrapper managing the raw resource, moving ownership and leaving the source empty but safely destructible.",
          },
          expectedOutput: "sara notes=1 buffer=1024 old=0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `= default` و`= delete` إعلان نية",
            en: "Note: = default and = delete declare intent",
          },
          body: {
            ar: "حين تريد عملية مولّدة أو ممنوعة اكتبها صراحة في الصنف؛ القارئ والمترجم يعرفان قصدك، وأي تغيير لاحق في الأعضاء يكشف كسر النية فورًا بدل تغيير سلوك صامت.",
            en: "When you want an operation generated or forbidden, write it explicitly in the class; reader and compiler know your intent, and a later member change exposes broken intent immediately instead of silently changing behavior.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اللجوء إلى `shared_ptr` هربًا من قرار الملكية",
          en: "Reaching for shared_ptr to escape the ownership decision",
        },
        body: {
          ar: "حين لا تعرف من يملك فتجعل الجميع مالكين، تحصل على عمر غير قابل للتنبؤ ودورات محتملة وكلفة عدّ في كل مكان. صمّم المالك الواحد أولًا، وشارك فقط عند تسمية مالكين حقيقيين.",
          en: "When unsure who owns and making everyone an owner, you get unpredictable lifetimes, possible cycles, and counting cost everywhere. Design the single owner first; share only when naming genuine co-owners.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين مؤشر خام أو مرجع إلى كائن قد يموت",
          en: "Storing a raw pointer or reference to an object that may die",
        },
        body: {
          ar: "المراقب الخام لا يعرف موت هدفه؛ تخزينه عضوًا في صنف يعيش أطول من الهدف وصفة استخدام بعد تحرير. للمراقبة طويلة العمر استخدم `weak_ptr` مع `lock()`، أو أعد تصميم العمر بحيث يموت المراقب أولًا حتميًا.",
          en: "A raw observer cannot know its target died; storing it in a longer-lived class is a use-after-free recipe. For long-lived observation use weak_ptr with lock(), or redesign lifetimes so the observer provably dies first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "`new` و`delete` مكشوفان في كود التطبيق",
          en: "Exposed new and delete in application code",
        },
        body: {
          ar: "كل `new` مكشوف سؤال ملكية بلا إجابة نوعية، وكل مسار استثناء بينه وبين `delete` تسرب محتمل. اجعل `make_unique` و`make_shared` والحاويات هي الطرق الوحيدة للولادة، واحصر الخام داخل غلاف مورد واحد مراجع بعناية.",
          en: "Every exposed new is an ownership question with no type-level answer, and every exception path between it and delete is a potential leak. Make make_unique, make_shared and containers the only birth routes, confining raw handling inside one carefully reviewed resource wrapper.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعادة تصميم ملكية قائمة مهام",
          en: "Exercise 1: redesign a task list's ownership",
        },
        prompt: {
          ar: "لديك `vector<Task*>` خام تُنشأ عناصره بـ`new` في أماكن متفرقة ولا أحد يحذفها عند المسح. أعد التصميم بملكية صريحة: القائمة تملك المهام، ودالة عرض تراقب فقط، وحذف مهمة يحرّرها فورًا، دون أي `new`/`delete` مكشوف.",
          en: "You have a raw vector<Task*> whose elements are created with new in scattered places and nobody deletes on clear. Redesign with explicit ownership: the list owns tasks, a display function only observes, and erasing a task releases it immediately, with no exposed new/delete.",
        },
        requirements: {
          ar: [
            "الحاوية `vector<unique_ptr<Task>>` والإنشاء بـ`make_unique` فقط.",
            "دالة العرض تأخذ `const Task&` ولا تخزّن أي مؤشر.",
            "أثبت بمدمّر يطبع اسم المهمة أن الحذف من الحاوية ونهاية النطاق يحرّران كل مهمة مرة واحدة بالضبط.",
          ],
          en: [
            "The container is vector<unique_ptr<Task>> and creation uses make_unique only.",
            "The display function takes const Task& and stores no pointer.",
            "Prove with a printing destructor that erasing and scope exit release each task exactly once.",
          ],
        },
        hint: {
          ar: "الحذف من `vector<unique_ptr<...>>` يدمّر العنصر المحذوف تلقائيًا؛ لا تحتاج أي خطوة تحرير يدوية قبل `erase`.",
          en: "Erasing from vector<unique_ptr<...>> destroys the erased element automatically; no manual release step is needed before erase.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
struct Task {
  std::string title;
  explicit Task(std::string t) : title(std::move(t)) {}
  ~Task() { std::cout << "released " << title << '\\n'; }
};
void show(const Task& t) { std::cout << "- " << t.title << '\\n'; }
int main() {
  std::vector<std::unique_ptr<Task>> tasks;
  tasks.push_back(std::make_unique<Task>("write"));
  tasks.push_back(std::make_unique<Task>("test"));
  for (const auto& t : tasks) show(*t);
  tasks.erase(tasks.begin());  // releases "write" immediately
  std::cout << "remaining " << tasks.size() << '\\n';
}  // releases "test" here`,
          explanation: {
            ar: "الملكية في نوع الحاوية نفسه؛ العرض مراقبة بمرجع، والحذف ونهاية النطاق يحرّران حتميًا مرة واحدة لكل مهمة.",
            en: "Ownership lives in the container type itself; display observes by reference, and erase plus scope exit release deterministically, once per task.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اكسر الدورة واشرح التسرب",
          en: "Exercise 2: break the cycle and explain the leak",
        },
        prompt: {
          ar: "صنفان `Author` و`Book` يشير كل منهما إلى الآخر بـ`shared_ptr`، فلا تُدمَّر الكائنات أبدًا. أعد الإنتاج أولًا بمدمّرات مطبوعة تثبت التسرب، ثم اكسر الدورة بالاتجاه الصحيح وأثبت التدمير الكامل.",
          en: "Classes Author and Book point at each other with shared_ptr, so objects are never destroyed. First reproduce with printing destructors proving the leak, then break the cycle in the correct direction and prove full destruction.",
        },
        requirements: {
          ar: [
            "نسخة التسرب: مدمّرات لا تُطبع بعد خروج النطاق، مع تفسير عدّ المراجع لكل كائن.",
            "النسخة المصححة: اتجاه ملكية واحد و`weak_ptr` في اتجاه العودة مع `lock()` عند الاستخدام.",
            "تبرير مكتوب لأي الاتجاهين هو الملكية الحقيقية في هذا المجال ولماذا.",
          ],
          en: [
            "Leaking version: destructors never print after scope exit, with reference-count explanation per object.",
            "Fixed version: one ownership direction and weak_ptr on the way back, with lock() at use.",
            "A written justification of which direction is true ownership in this domain and why.",
          ],
        },
        hint: {
          ar: "اسأل: إن مات المؤلف هل يجب أن يموت كتابه معه، أم يعيش في مكتبة؟ إجابتك تحدد اتجاه الملكية، والاتجاه الآخر مراقبة.",
          en: "Ask: if the author dies, must the book die too, or live on in a library? Your answer sets the ownership direction; the other way is observation.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
struct Author {
  std::string name;
  std::vector<std::shared_ptr<struct Book>> books;  // author owns books
  ~Author() { std::cout << "author gone\\n"; }
};
struct Book {
  std::string title;
  std::weak_ptr<Author> author;  // observes: breaks the cycle
  ~Book() { std::cout << "book gone\\n"; }
};
int main() {
  auto author = std::make_shared<Author>();
  author->name = "Sara";
  auto book = std::make_shared<Book>();
  book->title = "Modern C++";
  book->author = author;
  author->books.push_back(book);
  if (auto a = book->author.lock())
    std::cout << book->title << " by " << a->name << '\\n';
  book.reset();
  author.reset();  // counts reach zero: both destructors print
  std::cout << "no leak\\n";
}`,
          explanation: {
            ar: "المؤلف يملك كتبه والكتاب يراقب مؤلفه؛ لا دورة عدّ، فعند موت آخر مالك خارجي تُدمَّر الكائنات كلها. لو كان الاتجاهان `shared_ptr` لبقي العدّان واحدًا للأبد.",
            en: "The author owns books and the book observes its author; no counting cycle, so when the last external owner dies everything is destroyed. With shared_ptr both ways both counts would stay at one forever.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الملكية خاصية للنوع: `unique_ptr` مالك وحيد افتراضي، و`shared_ptr` مشاركة مبررة، و`weak_ptr` مراقبة، والخام مراقبة مؤقتة فقط.",
      "أنشئ بـ`make_unique` و`make_shared`، وانقل الملكية بـ`std::move` صراحة، ولا تنشئ مالكين أبدًا من مؤشر خام واحد.",
      "دورة `shared_ptr` تتسرب بصمت؛ اكسرها بـ`weak_ptr` في اتجاه العودة وافحص بـ`lock()` قبل الاستخدام.",
      "تواقيع الدوال لغة ملكية: قيمة `unique_ptr` استلام، و`shared_ptr` مشاركة، ومرجع أو خام مراقبة أثناء النداء.",
      "قاعدة الصفر افتراضيًا بأعضاء يديرون أنفسهم، وقاعدة الخمسة داخل غلاف صغير واحد عند إدارة مورد خام مباشرة.",
    ],
    takeawaysEn: [
      "Ownership is a type property: unique_ptr the default sole owner, shared_ptr justified sharing, weak_ptr observation, raw only temporary observation.",
      "Create with make_unique and make_shared, transfer explicitly with std::move, and never create two owners from one raw pointer.",
      "A shared_ptr cycle leaks silently; break it with weak_ptr on the back-reference and check lock() before use.",
      "Function signatures are an ownership language: unique_ptr by value takes, shared_ptr co-owns, reference or raw observes during the call.",
      "Rule of Zero by default with self-managing members; Rule of Five inside one small wrapper when managing a raw resource directly.",
    ],
    glossary: [
      {
        term: "Ownership",
        definition: {
          ar: "الملكية: مسؤولية تحرير مورد عند انتهاء عمره، معلنة في نوع المتغير المالك لا في تعليق أو اتفاق شفهي.",
          en: "Ownership: responsibility for releasing a resource at end of lifetime, declared in the owning variable's type, not in a comment or verbal agreement.",
        },
      },
      {
        term: "unique_ptr",
        definition: {
          ar: "مؤشر ذكي مالك وحيد لا يُنسخ، يحرّر كائنه عند موته، وتنتقل ملكيته صراحة بـ`std::move`.",
          en: "A sole-owning, non-copyable smart pointer that releases its object on death; ownership transfers explicitly via std::move.",
        },
      },
      {
        term: "shared_ptr / Control Block",
        definition: {
          ar: "ملكية مشتركة بعدّاد مراجع في كتلة تحكم؛ يُحرَّر الكائن عند وصول العدّ إلى الصفر، والعدّ آمن بين الخيوط دون حماية الكائن نفسه.",
          en: "Shared ownership via a reference count in a control block; the object is released at zero, and counting is thread-safe without protecting the object itself.",
        },
      },
      {
        term: "weak_ptr",
        definition: {
          ar: "مراقب لا يزيد عدّ المراجع ولا يبقي الكائن حيًا؛ `lock()` يعيد `shared_ptr` مؤقتًا إن كان حيًا أو فارغًا إن مات.",
          en: "An observer that neither raises the count nor keeps the object alive; lock() returns a temporary shared_ptr if alive, empty if dead.",
        },
      },
      {
        term: "Rule of Zero / Five",
        definition: {
          ar: "الصفر: لا دوال خاصة يدوية وأعضاء يديرون أنفسهم. الخمسة: عند إدارة مورد خام عرّف أو احذف المدمّر والنسخ والنقل كلها بوعي.",
          en: "Zero: no hand-written special functions, self-managing members. Five: when managing a raw resource, consciously define or delete destructor, copy and move operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-ownership-smart-pointers-demo.js
// Simulates unique_ptr transfer, shared_ptr counting, weak_ptr cycles.
// Run: node cpp-ownership-smart-pointers-demo.js
function makeUnique(name) {
  return { target: { name: name, alive: true },
    reset: function () { if (this.target) { this.target.alive = false; this.target = null; } } };
}
function moveUnique(src) {
  const dst = makeUnique(null); dst.target = src.target; src.target = null;
  return dst; // moved-from source is empty, like nullptr
}
let a = makeUnique("session");
let b = moveUnique(a);
console.log("after move, a empty:", a.target === null, "| b owns:", b.target.name);
b.reset();
console.log("after b.reset(), session released exactly once");
function makeShared(name) {
  const block = { name: name, count: 1, alive: true };
  function handle() {
    return { block: block,
      copy: function () { block.count++; return handle(); },
      reset: function () { if (--block.count === 0) { block.alive = false;
        console.log("destroyed " + block.name + " (count reached 0)"); } },
      weak: function () { return { lock: function () {
        return block.alive ? block.name : null; } }; } };
  }
  return handle();
}
const root = makeShared("root");
const child = makeShared("child");
const parentWeak = root.weak(); // observes upward: no cycle, no count
console.log("root count (weak adds none):", root.block.count);
console.log("child locks parent:", parentWeak.lock());
const cacheCopy = child.copy(); // genuine co-owner
child.reset();
console.log("child alive while cache holds it:", cacheCopy.block.alive);
cacheCopy.reset(); root.reset();
console.log("parent lock after death:", parentWeak.lock());
console.log("ownership down, observation up, no leak");`,
    quiz: [
      {
        questionAr:
          "دالة تستلم `std::unique_ptr<Session>` بالقيمة. ماذا يعلن هذا التوقيع عن الملكية، وكيف يناديها المتصل؟",
        questionEn:
          "A function takes std::unique_ptr<Session> by value. What does this signature declare about ownership, and how does the caller call it?",
        optionsAr: [
          "الدالة تستلم الملكية كاملة، ويناديها المتصل بـ`std::move` فيصبح مؤشره فارغًا بعد النداء",
          "الدالة تراقب فقط ويبقى المتصل مالكًا",
          "الدالة تشارك الملكية مع المتصل بعدّاد مراجع",
          "الدالة تنسخ الجلسة نسخة مستقلة تلقائيًا",
        ],
        optionsEn: [
          "The function takes full ownership, and the caller calls with std::move, leaving its pointer empty afterwards",
          "The function only observes and the caller stays owner",
          "The function shares ownership with the caller via a reference count",
          "The function automatically copies the session independently",
        ],
        answer: 0,
        explanationAr:
          "`unique_ptr` لا يُنسخ، فتمريره بالقيمة نقل ملكية صريح. لو أرادت الدالة المراقبة لأخذت مرجعًا أو مؤشرًا خامًا.",
        explanationEn:
          "unique_ptr cannot be copied, so passing by value is explicit ownership transfer. For observation the function would take a reference or raw pointer.",
      },
      {
        questionAr:
          "شجرة عقد كل ابن فيها يشير إلى أبيه بـ`shared_ptr` والأب يملك أبناءه بـ`shared_ptr`. الجذر خرج من النطاق. ماذا يحدث؟",
        questionEn:
          "A node tree where each child points to its parent with shared_ptr and the parent owns children with shared_ptr. The root leaves scope. What happens?",
        optionsAr: [
          "تُدمَّر الشجرة كلها لأن الجذر مات",
          "تتسرب الشجرة كلها: دورة عدّ تبقي كل عدّاد فوق الصفر رغم غياب أي مالك خارجي",
          "يُدمَّر الأب ويبقى الأبناء أحياء بأمان",
          "المترجم يرفض الكود لوجود دورة",
        ],
        optionsEn: [
          "The whole tree is destroyed because the root died",
          "The whole tree leaks: a counting cycle keeps every count above zero despite no external owner",
          "The parent is destroyed and children stay safely alive",
          "The compiler rejects the code for containing a cycle",
        ],
        answer: 1,
        explanationAr:
          "العدّ المرجعي لا يكشف الدورات. الحل `weak_ptr` في اتجاه العودة إلى الأب، فتنكسر الدورة ويصل العدّ إلى الصفر.",
        explanationEn:
          "Reference counting cannot detect cycles. The fix is weak_ptr on the back-reference to the parent, breaking the cycle so counts reach zero.",
      },
      {
        questionAr:
          "صنف فيه `std::string` و`std::vector<std::unique_ptr<Task>>` ولا دوال خاصة مكتوبة يدويًا. ما حكم نسخه ونقله وتدميره؟",
        questionEn:
          "A class holds std::string and std::vector<std::unique_ptr<Task>> with no hand-written special functions. What is true of its copy, move and destruction?",
        optionsAr: [
          "يُنسخ بعمق تلقائيًا بما فيه المهام",
          "يتسرب لأن لا مدمّر مكتوبًا",
          "قاعدة الصفر: النسخ محذوف تلقائيًا بسبب `unique_ptr`، والنقل والتدمير مولّدان صحيحان من الأعضاء",
          "يجب كتابة الخمسة كلها قبل أي استخدام",
        ],
        optionsEn: [
          "It deep-copies automatically including the tasks",
          "It leaks because no destructor is written",
          "Rule of Zero: copying is auto-deleted due to unique_ptr, and move plus destruction are correctly generated from members",
          "All five must be written before any use",
        ],
        answer: 2,
        explanationAr:
          "الأعضاء يديرون أنفسهم، فيولّد المترجم السلوك الصحيح. هذا هو التصميم الافتراضي لأصناف التطبيقات.",
        explanationEn:
          "Members manage themselves, so the compiler generates correct behavior. This is the default design for application classes.",
      },
      {
        questionAr:
          "متى يكون `shared_ptr` الاختيار الصحيح لا هروبًا من قرار الملكية؟",
        questionEn:
          "When is shared_ptr the correct choice rather than an escape from the ownership decision?",
        optionsAr: [
          "كلما كان الكائن كبيرًا",
          "حين لا تريد التفكير في العمر أصلًا",
          "حين تمرر كائنًا إلى دالة للمراقبة المؤقتة",
          "حين توجد مالكون حقيقيون متعددون لا يعرف أحدهم متى ينتهي الآخر، ويموت الكائن عند آخرهم",
        ],
        optionsEn: [
          "Whenever the object is large",
          "When you do not want to think about lifetime at all",
          "When passing an object to a function for temporary observation",
          "When genuinely multiple owners exist who do not know when each other finishes, and the object dies with the last",
        ],
        answer: 3,
        explanationAr:
          "المشاركة مبررة بمالكين حقيقيين متعددين فقط. الحجم وحده يعالجه `unique_ptr`، والمراقبة المؤقتة يعالجها مرجع.",
        explanationEn:
          "Sharing is justified only by genuinely multiple owners. Size alone is handled by unique_ptr, temporary observation by a reference.",
      },
    ],
  },
  {
    slug: "cpp-move-semantics",
    titleAr:
      "دلالات النقل: `lvalue` و`rvalue` و`std::move` وحذف النسخ والإحالة الكاملة",
    titleEn:
      "Move semantics: lvalues and rvalues, std::move, copy elision, and perfect forwarding",
    summaryAr:
      "حين تعيد دالة `std::string` كبيرة أو تمرّر `std::vector` إلى حاوية، هل تُنسخ البيانات كلها عنصرًا عنصرًا؟ في `C++` قبل النقل كان الجواب غالبًا نعم، وكانت النسخ الخفية تكلفة صامتة في كل واجهة. دلالات النقل (`Move Semantics`) تضيف فكرة بسيطة عميقة: الكائن المؤقت الذي سيموت فورًا يمكن سرقة موارده بدل نسخها، لأن لا أحد سيحتاجه بعدها. نميّز هنا بين `lvalue` له اسم وعنوان مستقر و`rvalue` مؤقت عابر، ونكتب منشئ نقل وإسناد نقل (`Move Constructor`/`Move Assignment`) يتركان المصدر صالحًا فارغًا، ونفهم أن `std::move` نفسه لا ينقل شيئًا بل يحوّل النوع فقط. ونغطي حذف النسخ (`Copy Elision`) المضمون في `C++17`، ومتى يكون `return std::move(x)` ضررًا، والإحالة الكاملة (`Perfect Forwarding`) تمهيدًا، ومتى يساعد النقل ومتى لا يغيّر شيئًا أو يؤذي. وسترى أثر ذلك مباشرة في الحاويات والخوارزميات ومشروع الوحدة، حيث يفرق نقل واحد صحيح بين برنامج سريع ونسخ خفية مكلفة تتكرر صامتة في كل عملية معالجة بيانات.",
    summaryEn:
      "When a function returns a large std::string or you pass a std::vector into a container, is all the data copied element by element? In pre-move C++ the answer was often yes, and hidden copies were a silent cost in every interface. Move semantics adds one simple, deep idea: a temporary object about to die can have its resources stolen instead of copied, because nobody will need it afterwards. Here we distinguish an lvalue, with a name and stable address, from a transient rvalue temporary, write a move constructor and move assignment that leave the source valid but empty, and understand that std::move itself moves nothing—it only casts the type. We cover guaranteed copy elision in C++17, when return std::move(x) harms, an introduction to perfect forwarding, and when moving helps, changes nothing, or hurts.",
    duration: "130 دقيقة",
    source: "https://en.cppreference.com/w/cpp/utility/move",
    prerequisitesAr: [
      "الدرس السابق: الملكية و`unique_ptr` وقاعدة الصفر والخمسة، فالنقل هو آلية انتقال الملكية نفسها.",
      "المراجع والمنشئات وإسناد النسخ من الوحدة الأولى، وفكرة أن `string` و`vector` يملكان ذاكرة على الكومة.",
      "تمرير المعاملات بالقيمة والمرجع و`const&`، وملاحظة أن إعادة قيمة من دالة شيء عادي في كودك.",
    ],
    prerequisitesEn: [
      "The previous lesson: ownership, unique_ptr, and the Rule of Zero/Five—moving is the very mechanism of ownership transfer.",
      "References, constructors and copy assignment from unit one, and that string and vector own heap memory.",
      "Passing parameters by value, reference and const&, and returning values from functions as normal practice.",
    ],
    objectivesAr: [
      "تصنيف أي تعبير `lvalue` أو `rvalue` والتنبؤ هل سيُنسخ أم يُنقل عند التهيئة والإسناد.",
      "شرح أن `std::move` تحويل نوع (`Cast`) إلى مرجع `rvalue`، وأن النقل الفعلي يقوم به منشئ أو إسناد النقل.",
      "كتابة عمليات نقل صحيحة تسرق المورد وتترك المصدر صالحًا قابلًا للتدمير وإعادة الإسناد، مع `noexcept`.",
      "الاعتماد على حذف النسخ المضمون وإعادة القيم بثقة دون `return std::move` الذي يعطّل التحسين.",
      "الحكم متى يساعد النقل ومتى يكون بلا أثر أو ضررًا: الأنواع الرخيصة و`const` والأصناف بلا عمليات نقل.",
    ],
    objectivesEn: [
      "Classify any expression as lvalue or rvalue and predict whether initialization or assignment copies or moves.",
      "Explain that std::move is a cast to an rvalue reference, and the actual transfer is done by the move constructor or assignment.",
      "Write correct move operations that steal the resource, leave the source valid for destruction and reassignment, with noexcept.",
      "Rely on guaranteed copy elision and return values confidently without return std::move disabling optimization.",
      "Judge when moving helps, does nothing, or hurts: cheap types, const objects, and classes lacking move operations.",
    ],
    explanationAr: [
      "ابدأ بالتصنيف الذي يحكم كل شيء: **`lvalue`** تعبير له هوية مستقرة، اسم تستطيع أخذ عنوانه ويعيش بعد التعبير الحالي، مثل متغير `name` أو `v[0]` أو `*ptr`. و**`rvalue`** قيمة مؤقتة عابرة ستموت بنهاية التعبير الكامل، مثل ناتج `makeName()` أو `a + b` أو الحرفي `42`. الفرق ليس في النوع بل في فئة القيمة (`Value Category`)، وهو إعلان عن المستقبل: الـ`lvalue` سيُستخدم لاحقًا فلا يجوز إفراغه، والـ`rvalue` ميت قريبًا فموارده غنيمة مشروعة. لهذا حين تهيّئ `string b = a;` حيث `a` متغير مسمى يحدث نسخ كامل للبيانات، وحين تهيّئ `string b = makeName();` يحدث نقل: مؤشر البيانات الداخلي ينتقل من المؤقت إلى `b` بكلفة ثابتة مهما طالت السلسلة. النقل إذن ليس تحسينًا سحريًا بل استغلال منهجي لمعلومة «هذا الكائن لن يُحتاج بعد الآن».",
      "أما `std::move(x)` فأكثر اسم مضلل في المكتبة: **لا ينقل شيئًا إطلاقًا**، بل يحوّل `x` نوعيًا إلى مرجع `rvalue` (`T&&`) فيعلن للمترجم «عامل هذا الـ`lvalue` كمؤقت، أسمح بسرقة موارده». النقل الفعلي يقوم به منشئ النقل أو إسناد النقل للنوع إن وُجد، وإلا وقع نسخ عادي بصمت. بعد النقل يبقى المصدر في حالة صالحة غير محددة القيمة (`Valid but Unspecified`): يجوز تدميره وإسناد قيمة جديدة إليه، ولا يجوز افتراض محتواه. لأنواع المكتبة مثل `string` و`vector` و`unique_ptr` المصدر المنقول منه فارغ عمليًا غالبًا، لكن العقد المضمون هو الصلاحية لا الفراغ إلا حيث يوثّق النوع ذلك كما في `unique_ptr`. والقاعدة العملية: بعد `std::move(x)` لا تستخدم `x` إلا لإعادة إسناده أو تركه يموت، وأي قراءة له رائحة خطأ في المراجعة.",
      "كتابة عمليات النقل لصنف يدير موردًا خامًا تتبع وصفة ثابتة: منشئ النقل يسرق المؤشر والحجم من المصدر ويصفّر المصدر، وإسناد النقل يحرّر موردك الحالي أولًا ثم يسرق ويصفّر، مع فحص الإسناد الذاتي. وعلّمها `noexcept` دائمًا إن أمكن، لأن الحاويات مثل `vector` عند النمو تختار النقل فقط إن كان لا يرمي استثناء، وإلا نسخت حفاظًا على ضمان الأمان القوي؛ منشئ نقل بلا `noexcept` قد يعني نسخًا صامتًا في كل نمو حاوية. لكن تذكّر قاعدة الصفر: أغلب أصنافك لا تحتاج كتابة نقل أصلًا لأن أعضاءها `string` و`vector` و`unique_ptr` تنقل نفسها والمترجم يولّد نقل صنفك منها. تكتب النقل يدويًا فقط داخل غلاف المورد الخام نفسه. وانتبه للمزالق التوليدية: إعلان مدمّر أو عملية نسخ يمنع توليد النقل تلقائيًا فيتحول كل نقل مقصود إلى نسخ، وإعلان عملية نقل يحذف النسخ تلقائيًا وهو غالبًا ما تريده لمالك وحيد.",
      "فوق النقل طبقة أجمل: حذف النسخ (`Copy Elision`). حين تعيد دالة قيمة مؤقتة أو تهيّئ كائنًا من مؤقت من النوع نفسه، يبني المترجم الكائن مباشرة في مكانه النهائي دون نسخ ولا نقل أصلًا، ومنذ `C++17` هذا مضمون لغويًا في حالات المؤقتات لا مجرد تحسين اختياري. وإعادة متغير محلي مسمى (`return result;`) تسمح بتحسين `NRVO` فيبنيه المترجم في ذاكرة المتصل مباشرة غالبًا. لهذا **`return std::move(result);` خطأ شائع يؤذي**: يحوّل المحلي إلى `rvalue` فيمنع `NRVO` ويفرض نقلًا فعليًا أغلى من لا شيء. أعد القيم ببساطة وثق بالمترجم. وأخيرًا الإحالة الكاملة تمهيدًا: قالب يأخذ `T&&` مع استنتاج النوع هو مرجع إحالة (`Forwarding Reference`) يلتقط `lvalue` و`rvalue` معًا، و`std::forward<T>` يعيد تمريره بفئته الأصلية إلى منشئ آخر، وهي آلية `make_unique` و`emplace_back` في تمرير وسائطك دون نسخ زائد؛ تعمّقها في درس القوالب.",
    ],
    explanationEn: [
      "Start with the classification governing everything: an **lvalue** is an expression with stable identity, a name whose address you can take and which lives beyond the current expression, like variable name, v[0], or *ptr. An **rvalue** is a transient temporary dying at the end of the full expression, like the result of makeName(), a + b, or the literal 42. The difference is not type but value category, a declaration about the future: the lvalue will be used later so it must not be emptied, the rvalue is about to die so its resources are legitimate spoils. Hence initializing string b = a; with named a copies all data, while string b = makeName(); moves: the internal data pointer transfers from temporary to b at constant cost however long the string. Moving is thus no magic optimization but systematic exploitation of the information 'this object will not be needed again'.",
      "std::move(x) is the library's most misleading name: **it moves nothing at all**, but casts x to an rvalue reference (T&&), announcing to the compiler 'treat this lvalue as a temporary; I permit stealing its resources'. The actual transfer is performed by the type's move constructor or move assignment if one exists, otherwise an ordinary copy silently happens. After a move the source remains valid but unspecified: it may be destroyed and assigned a new value, but its content must not be assumed. For library types like string, vector and unique_ptr the moved-from source is usually empty in practice, but the guaranteed contract is validity, not emptiness, except where the type documents it as unique_ptr does. The practical rule: after std::move(x), use x only to reassign it or let it die; any read of it smells of a bug in review.",
      "Writing move operations for a class managing a raw resource follows a fixed recipe: the move constructor steals pointer and size from the source and nulls the source; move assignment releases your current resource first, then steals and nulls, with a self-assignment check. Mark them noexcept whenever possible, because containers like vector growth choose moving only if it cannot throw, otherwise they copy to preserve the strong safety guarantee; a move constructor without noexcept can mean silent copying at every container growth. But remember the Rule of Zero: most classes need no hand-written moves because members string, vector and unique_ptr move themselves and the compiler generates your class's moves from them. You write moves manually only inside the raw-resource wrapper itself. Mind the generation traps: declaring a destructor or copy operation suppresses automatic move generation, turning every intended move into a copy, and declaring a move operation auto-deletes copying, usually what a sole owner wants.",
      "Above moving sits a prettier layer: copy elision. When a function returns a temporary or you initialize an object from a same-type temporary, the compiler builds the object directly in its final place with no copy and no move at all, and since C++17 this is language-guaranteed for temporaries, not an optional optimization. Returning a named local (return result;) allows NRVO, usually building it directly in the caller's memory. Hence **return std::move(result); is a common harmful mistake**: it casts the local to rvalue, preventing NRVO and forcing an actual move pricier than nothing. Return values plainly and trust the compiler. Finally, perfect forwarding in preview: a template taking T&& with deduced type is a forwarding reference capturing both lvalues and rvalues, and std::forward<T> passes it onward in its original category to another constructor—the mechanism by which make_unique and emplace_back forward your arguments without extra copies; its depth comes in the templates lesson.",
    ],
    sections: [
      {
        title: {
          ar: "نسخ أم نقل؟ قراءة فئة القيمة في كود حقيقي",
          en: "Copy or move? Reading value category in real code",
        },
        paragraphs: {
          ar: [
            "تتبّع المثال سطرًا سطرًا وتنبأ قبل التشغيل: تهيئة من متغير مسمى تنسخ، وتهيئة من ناتج دالة تنقل أو تُحذف، و`push_back` لمتغير مسمى ينسخ إلى الحاوية بينما `push_back(std::move(x))` ينقل ويفرغ `x`، و`emplace_back` يبني العنصر في مكانه من الوسائط مباشرة. لاحظ أن الدالة التي تأخذ معاملًا بالقيمة (`void sink(string s)`) تصبح واجهة ذكية مع النقل: المتصل بمتغير ينسخ مرة، والمتصل بمؤقت أو `std::move` ينقل، وداخل الدالة تنقل المعامل إلى عضوك. هذا نمط «خذ بالقيمة وانقل» (`Pass by Value and Move`) لمعاملات ستخزّنها، ويغني عن نسختين من الدالة للمرجعين.",
            "في المقابل معامل `const string&` لا ينقل أبدًا مهما فعلت، لأن `std::move` على `const` ينتج `const T&&` فيختار المترجم منشئ النسخ؛ النقل سرقة وتعديل للمصدر، و`const` يمنعه منطقيًا. هذه من أكثر خيبات الأداء صمتًا: عضو `const` في صنفك أو معامل `const` تظن أنك تنقله وهو ينسخ. كذلك الأنواع الرخيصة كالأعداد والمؤشرات والهياكل الصغيرة بلا موارد كومة: نقلها نسخها نفسه، و`std::move` عليها زخرفة بلا أثر. اسأل دائمًا: هل لهذا النوع مورد مكلف النسخ رخيص السرقة؟ إن لا، فالنقل لا يغيّر شيئًا.",
          ],
          en: [
            "Trace the example line by line and predict before running: initialization from a named variable copies, from a function result moves or is elided, push_back of a named variable copies into the container while push_back(std::move(x)) moves and empties x, and emplace_back builds the element in place directly from arguments. Notice a function taking a parameter by value (void sink(string s)) becomes a smart interface with moves: a caller with a variable copies once, a caller with a temporary or std::move moves, and inside you move the parameter into your member. This pass-by-value-and-move pattern serves parameters you will store, replacing two overloads for the two reference kinds.",
            "Conversely a const string& parameter never moves whatever you do, because std::move on const yields const T&& and the compiler selects the copy constructor; moving is stealing and modifying the source, which const logically forbids. This is among the most silent performance disappointments: a const member in your class or a const parameter you believe you move while it copies. Likewise cheap types—numbers, pointers, small structs with no heap resource: moving them is copying them, and std::move on them is decoration without effect. Always ask: does this type hold a resource expensive to copy and cheap to steal? If not, moving changes nothing.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
struct Tracer {
  std::string name;
  explicit Tracer(std::string n) : name(std::move(n)) {}
  Tracer(const Tracer& o) : name(o.name) { std::cout << "copy " << name << '\\n'; }
  Tracer(Tracer&& o) noexcept : name(std::move(o.name)) {
    std::cout << "move " << name << '\\n';
  }
};
int main() {
  Tracer a("a");
  Tracer b = a;                 // lvalue -> copy
  Tracer c = std::move(a);      // cast to rvalue -> move, a now unspecified
  std::vector<Tracer> v;
  v.reserve(4);
  v.push_back(b);               // copies b into the vector
  v.push_back(std::move(c));    // moves c into the vector
  v.emplace_back("d");          // built in place: neither copy nor move
  std::cout << "size=" << v.size() << '\\n';
}`,
          explanation: {
            ar: "نفس النوع ينسخ من `lvalue` وينقل من `rvalue` أو `std::move`، و`emplace_back` يتجاوز الاثنين ببناء العنصر في مكانه.",
            en: "The same type copies from an lvalue and moves from an rvalue or std::move, while emplace_back bypasses both by building the element in place.",
          },
          expectedOutput: "copy a\nmove a\ncopy a\nmove a\nsize=3",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `std::move` على `const` ينسخ بصمت",
            en: "Warning: std::move on const silently copies",
          },
          body: {
            ar: "النقل يحتاج تعديل المصدر، فأي `const` على الكائن أو العضو أو المعامل يحوّل النقل المقصود إلى نسخ دون أي تحذير. راجع أعضاء `const` في أصنافك القابلة للنقل خصوصًا.",
            en: "Moving must modify the source, so any const on the object, member or parameter turns the intended move into a copy with no warning. Audit const members in your movable classes especially.",
          },
        },
      },
      {
        title: {
          ar: "حذف النسخ وإعادة القيم بثقة: لا `return std::move`",
          en: "Copy elision and returning values confidently: no return std::move",
        },
        paragraphs: {
          ar: [
            "أعد `vector` أو `string` أو صنفك الكبير من دالة بالقيمة دون قلق: المؤقت المعاد يُبنى في مكان المتصل مباشرة بحذف مضمون، والمتغير المحلي المسمى يستفيد من `NRVO` غالبًا، وفي أسوأ حال يحدث نقل رخيص لا نسخ. هذه الضمانات هي ما جعل واجهات `C++` الحديثة تعيد القيم بدل معاملات إخراج بالمؤشرات؛ الكود يصبح أبسط والأداء لا يعاقبك. و`return std::move(local)` يعطّل `NRVO` لأنه يحوّل المحلي إلى تعبير `rvalue` لا متغيرًا مسمى، فيفرض منشئ نقل كان يمكن تجنبه كليًا. الاستثناء الوحيد حين تعيد عضوًا أو معاملًا لا محليًا، فهناك `std::move` على معامل بالقيمة سيموت بنهاية الدالة نقلٌ مشروع.",
            "تنبيه دقيق: حذف النسخ المضمون يعني أن منشئ النسخ أو النقل قد لا يُستدعى أصلًا حتى لو كان له أثر جانبي كطباعة، فلا تبنِ منطقًا على استدعائهما. وبالمقابل حين ترى في تتبع أداء نسخًا غير متوقعة ابحث عن المشتبهين المعتادين: معامل بلا مرجع في حلقة، إعادة عضو بـ`return member_;` تنسخ، تخزين في حاوية دون `reserve` يعيد تخصيص وينسخ إن غاب `noexcept`، أو صنف أعلن مدمّرًا ففقد النقل. أدواتك: منشئات تتبع في الاختبار كما في المثال، وتحذيرات المترجم، وقراءة فئات القيم بعينك قبل أي قياس.",
          ],
          en: [
            "Return a vector, string, or your large class from a function by value without worry: a returned temporary is built directly in the caller's place by guaranteed elision, a named local usually benefits from NRVO, and in the worst case a cheap move happens, not a copy. These guarantees are what let modern C++ interfaces return values instead of pointer out-parameters; code gets simpler and performance does not punish you. return std::move(local) disables NRVO because it turns the local into an rvalue expression rather than a named variable, forcing a move constructor that could have been avoided entirely. The sole exception is returning a member or parameter rather than a local, where std::move on a by-value parameter dying at function end is legitimate.",
            "A precise caution: guaranteed elision means copy or move constructors may not be called at all even if they have side effects like printing, so never build logic on their invocation. Conversely, when a performance trace shows unexpected copies, hunt the usual suspects: a parameter without reference in a loop, returning a member with return member_; copying, storing into a container without reserve reallocating and copying if noexcept is missing, or a class that declared a destructor and lost its moves. Your tools: tracing constructors in tests as in the example, compiler warnings, and reading value categories by eye before any measurement.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
std::vector<std::string> loadNames() {
  std::vector<std::string> result;      // named local
  result.emplace_back("sara");
  result.emplace_back("sanad");
  return result;                        // NRVO / move: no copy, no std::move
}
struct Holder {
  std::string value;
  explicit Holder(std::string v) : value(std::move(v)) {}  // sink + move
};
int main() {
  auto names = loadNames();             // built in place, guaranteed elision
  Holder h(std::string("temporary"));   // temporary moves into parameter
  std::string kept = "kept";
  Holder h2(kept);                      // lvalue copies once, then moves in
  std::cout << names.size() << ' ' << h.value << ' ' << h2.value
            << ' ' << kept << '\\n';
}`,
          explanation: {
            ar: "إعادة حاوية بالقيمة بلا نسخ، ونمط «خذ بالقيمة وانقل» ينسخ من `lvalue` مرة وينقل من المؤقت، و`kept` يبقى سليمًا لأنه لم يُنقل.",
            en: "Returning a container by value with no copy, and pass-by-value-and-move copies once from an lvalue and moves from a temporary, while kept stays intact because it was never moved.",
          },
          expectedOutput: "2 temporary kept kept",
        },
        table: {
          title: {
            ar: "جدول قرار: متى يساعد النقل ومتى يؤذي أو لا يغيّر؟",
            en: "Decision table: when does moving help, hurt, or change nothing?",
          },
          headers: {
            ar: ["الحالة", "الأثر", "التصرف الصحيح"],
            en: ["Situation", "Effect", "Correct action"],
          },
          rows: [
            {
              cellsAr: [
                "مؤقت أو مصدر لن يُستخدم، نوع يملك مورد كومة",
                "يساعد كثيرًا: سرقة بكلفة ثابتة",
                "انقل بـ`std::move` أو اترك المؤقت ينقل تلقائيًا",
              ],
              cellsEn: [
                "Temporary or dead source, type owns a heap resource",
                "Helps greatly: constant-cost steal",
                "Move with std::move or let the temporary move automatically",
              ],
            },
            {
              cellsAr: [
                "إعادة متغير محلي مسمى من دالة",
                "`std::move` يؤذي: يعطّل `NRVO`",
                "`return result;` ببساطة",
              ],
              cellsEn: [
                "Returning a named local from a function",
                "std::move hurts: disables NRVO",
                "Plain return result;",
              ],
            },
            {
              cellsAr: [
                "كائن أو عضو أو معامل `const`",
                "لا نقل: نسخ صامت",
                "أزل `const` إن كانت السرقة مقصودة وآمنة",
              ],
              cellsEn: [
                "const object, member or parameter",
                "No move: silent copy",
                "Remove const if stealing is intended and safe",
              ],
            },
            {
              cellsAr: [
                "نوع رخيص بلا مورد: عدد، مؤشر، هيكل صغير",
                "لا يغيّر شيئًا: النقل هو النسخ",
                "انسخ ببساطة، لا زخرفة `std::move`",
              ],
              cellsEn: [
                "Cheap type, no resource: number, pointer, small struct",
                "Changes nothing: move is copy",
                "Just copy; no std::move decoration",
              ],
            },
            {
              cellsAr: [
                "استخدام المصدر بعد نقله منه",
                "يؤذي: قيمة غير محددة وخطأ منطقي",
                "أعد إسناده أولًا أو لا تقرأه أبدًا",
              ],
              cellsEn: [
                "Using the source after moving from it",
                "Hurts: unspecified value, logic bug",
                "Reassign it first, or never read it",
              ],
            },
            {
              cellsAr: [
                "نمو `vector` لعناصر نقلها بلا `noexcept`",
                "نسخ صامت عند كل إعادة تخصيص",
                "علّم عمليات النقل `noexcept`",
              ],
              cellsEn: [
                "vector growth of elements whose move lacks noexcept",
                "Silent copies at every reallocation",
                "Mark move operations noexcept",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد القيم ولا تخف النسخ",
            en: "Tip: return values and do not fear copies",
          },
          body: {
            ar: "حذف النسخ والنقل معًا جعلا إعادة القيم الكبيرة رخيصة وآمنة. تخلَّ عن معاملات الإخراج بالمؤشرات إلا لسبب واجهة خارجية، واكتب `return result;` نظيفة.",
            en: "Elision plus moves made returning large values cheap and safe. Abandon pointer out-parameters except for external-interface reasons, and write a clean return result;.",
          },
        },
      },
      {
        title: {
          ar: "الإحالة الكاملة تمهيدًا: `T&&` في القوالب و`std::forward`",
          en: "Perfect forwarding in preview: T&& in templates and std::forward",
        },
        paragraphs: {
          ar: [
            "حين تكتب قالبًا يمرّر وسيطًا إلى منشئ آخر، تواجه معضلة: إن أخذت المعامل بـ`T&` رفض المؤقتات، وإن أخذته بـ`T&&` عاديًا صار داخل الدالة `lvalue` مسمى فنسخ عند التمرير رغم أن المتصل مرّر مؤقتًا. الحل مرجع الإحالة: في قالب يُستنتج فيه `T`، المعامل `T&&` يلتقط `lvalue` فيستنتج `T` مرجعًا، ويلتقط `rvalue` فيستنتج `T` قيمة، ثم `std::forward<T>(arg)` يعيد الوسيط بفئته الأصلية تمامًا إلى الوجهة. بهذا تبني `make_unique` و`emplace_back` و`make_shared` كائناتها من وسائطك دون نسخة زائدة واحدة، وبنفس فئة القيمة التي قصدتها. القاعدة الذهبية: معامل الإحالة لا يُستخدم إلا ممرَّرًا بـ`std::forward` مرة واحدة، ولا يُخزَّن ولا يُقرأ بعد التمرير.",
            "لا تخلط بين `T&&` القالبية و`T&&` العادية: في دالة غير قالبية `void f(string&&)` مرجع `rvalue` صريح يقبل المؤقتات فقط، وفي قالب `template<class T> void f(T&&)` مرجع إحالة يقبل كل شيء. الخلط بينهما مصدر أخطاء استنتاج محيّرة، وتمييزهما بسؤال واحد: هل `T` مستنتج من النداء؟ إن نعم فإحالة. وستحتاج هذا في درس القوالب والمفاهيم حين تبني مصانع وحاوياتك الخاصة، وفي مشروع الوحدة حين تمرّر وسائط بناء إلى عناصر حاوية. الآن يكفي أن تقرأ `forward` في كود المكتبة وتفهم وعدها: فئة القيمة التي دخلت هي التي تصل.",
          ],
          en: [
            "When writing a template that passes an argument to another constructor, you face a dilemma: taking the parameter as T& rejects temporaries, and taking it as plain T&& makes it a named lvalue inside the function, copying onward even though the caller passed a temporary. The solution is the forwarding reference: in a template where T is deduced, a T&& parameter captures an lvalue by deducing T as a reference, and an rvalue by deducing T as a value, then std::forward<T>(arg) passes the argument onward in exactly its original category. This is how make_unique, emplace_back and make_shared build objects from your arguments without one extra copy, in the value category you intended. The golden rule: a forwarding parameter is used only by forwarding it once with std::forward, never stored or read after forwarding.",
            "Do not confuse template T&& with plain T&&: in a non-template function void f(string&&) is an explicit rvalue reference accepting only temporaries, while in a template template<class T> void f(T&&) is a forwarding reference accepting everything. Confusing them breeds baffling deduction errors; distinguish with one question: is T deduced from the call? If yes, it forwards. You will need this in the templates and concepts lesson when building your own factories and containers, and in the unit project when forwarding construction arguments into container elements. For now it suffices to read forward in library code and understand its promise: the value category that entered is the one that arrives.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
struct Job {
  std::string title;
  explicit Job(std::string t) : title(std::move(t)) {
    std::cout << "built " << title << '\\n';
  }
};
template <class T, class... Args>
T make(Args&&... args) {                    // forwarding references
  return T(std::forward<Args>(args)...);    // categories preserved
}
int main() {
  std::string kept = "kept-job";
  auto a = make<Job>(kept);                 // lvalue: copies into Job
  auto b = make<Job>(std::string("temp"));  // rvalue: moves into Job
  std::vector<Job> jobs;
  jobs.emplace_back("in-place");            // same idea inside containers
  std::cout << a.title << ' ' << b.title << ' ' << kept << '\\n';
}`,
          explanation: {
            ar: "مصنع قالب يمرّر الوسائط بفئاتها الأصلية: الـ`lvalue` ينسخ ويبقى سليمًا، والمؤقت ينقل، و`emplace_back` يبني في المكان.",
            en: "A template factory forwards arguments in their original categories: the lvalue copies and stays intact, the temporary moves, and emplace_back builds in place.",
          },
          expectedOutput:
            "built kept-job\nbuilt temp\nbuilt in-place\nkept-job temp kept-job",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مرّر مرة واحدة فقط",
            en: "Note: forward exactly once",
          },
          body: {
            ar: "تمرير وسيط الإحالة مرتين قد ينقل منه في الأولى ويقرأ مفرغًا في الثانية. صمّم الدالة بحيث يصل كل معامل إحالة إلى وجهة واحدة بـ`std::forward` ولا يُلمس بعدها.",
            en: "Forwarding a forwarding argument twice may move from it in the first and read it emptied in the second. Design so each forwarding parameter reaches exactly one destination via std::forward and is untouched afterwards.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قراءة كائن بعد النقل منه",
          en: "Reading an object after moving from it",
        },
        body: {
          ar: "المصدر المنقول منه صالح للتدمير وإعادة الإسناد فقط، وقيمته غير محددة. أي قراءة أو افتراض فراغه دون توثيق النوع خطأ منطقي قد يعمل اليوم وينكسر مع تنفيذ مكتبة آخر.",
          en: "A moved-from source is valid only for destruction and reassignment; its value is unspecified. Any read, or assuming emptiness without the type documenting it, is a logic bug that may work today and break with another library implementation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "`return std::move(local)` تعطيلًا للتحسين",
          en: "return std::move(local) disabling optimization",
        },
        body: {
          ar: "يمنع `NRVO` ويفرض نقلًا كان يمكن أن يكون لا شيء. أعد المحلي المسمى ببساطة، واحتفظ بـ`std::move` لإعادة معامل أو عضو سيموت أو تنتقل ملكيته قصدًا.",
          en: "It prevents NRVO and forces a move that could have been nothing. Return the named local plainly, reserving std::move for returning a parameter or member that dies or intentionally transfers ownership.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "صنف فقد النقل بإعلان مدمّر أو نسخ",
          en: "A class that lost its moves by declaring a destructor or copy",
        },
        body: {
          ar: "إعلان أي عملية خاصة قد يمنع توليد النقل فيتحول كل نقل إلى نسخ صامت مكلف، خصوصًا داخل الحاويات. راجع أصنافك بقاعدة الصفر، أو عرّف العمليات كلها وعلّم النقل `noexcept`.",
          en: "Declaring any special operation can suppress move generation, turning every move into a silent expensive copy, especially inside containers. Audit classes under the Rule of Zero, or define all operations and mark moves noexcept.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنبأ ثم تحقق بمنشئات تتبع",
          en: "Exercise 1: predict, then verify with tracing constructors",
        },
        prompt: {
          ar: "اكتب صنف `Tracer` يطبع في النسخ والنقل، ثم سلسلة عمليات: تهيئة من متغير، من مؤقت، `push_back` بمتغير وبـ`std::move`، إعادة من دالة، وتمرير `const&` مع `std::move`. تنبأ بكل سطر مخرجات قبل التشغيل وفسّر كل مفاجأة.",
          en: "Write a Tracer class printing in copy and move, then a chain of operations: initialization from a variable, from a temporary, push_back with a variable and with std::move, returning from a function, and passing const& with std::move. Predict every output line before running and explain each surprise.",
        },
        requirements: {
          ar: [
            "تنبؤ مكتوب قبل التشغيل لكل عملية: نسخ أم نقل أم حذف.",
            "حالة `const` تثبت النسخ الصامت رغم `std::move`.",
            "إعادة محلي مسمى دون `std::move` مع ملاحظة غياب النسخ والنقل أو حدوث نقل واحد فقط.",
          ],
          en: [
            "A written prediction before running for each operation: copy, move, or elision.",
            "A const case proving silent copy despite std::move.",
            "Returning a named local without std::move, noting absence of copy/move or at most one move.",
          ],
        },
        hint: {
          ar: "احجز سعة الحاوية بـ`reserve` أولًا، وإلا أضاف نموّها عمليات نقل أو نسخ تلوّث تتبعك وتخفي الدرس المقصود.",
          en: "Reserve container capacity first, or its growth adds moves or copies polluting your trace and hiding the intended lesson.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
struct Tracer {
  std::string name;
  explicit Tracer(std::string n) : name(std::move(n)) {}
  Tracer(const Tracer& o) : name(o.name) { std::cout << "copy\\n"; }
  Tracer(Tracer&& o) noexcept : name(std::move(o.name)) { std::cout << "move\\n"; }
};
Tracer make() { Tracer local("local"); return local; }  // NRVO: often silent
int main() {
  Tracer a("a");
  Tracer b = a;                    // copy: lvalue
  Tracer c = Tracer("temp");       // elision: neither prints
  const Tracer d("d");
  Tracer e = std::move(d);         // copy: const blocks moving
  std::vector<Tracer> v;
  v.reserve(2);
  v.push_back(b);                  // copy
  v.push_back(std::move(c));       // move
  Tracer f = make();               // elision/NRVO: silent or one move
  std::cout << "done " << v.size() << '\\n';
}`,
          explanation: {
            ar: "النسخ من `lvalue` و`const`، والنقل من `std::move` غير `const`، والحذف مع المؤقتات وإعادة المحلي؛ التنبؤ قبل التشغيل هو التمرين الحقيقي.",
            en: "Copy from lvalue and const, move from non-const std::move, elision with temporaries and local return; predicting before running is the real exercise.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عمليات نقل لغلاف مورد",
          en: "Exercise 2: move operations for a resource wrapper",
        },
        prompt: {
          ar: "لصنف `Buffer` من الدرس السابق أكمل إسناد النقل مع فحص الإسناد الذاتي وتحرير المورد الحالي، وأثبت باختبارات: النقل يفرغ المصدر، والإسناد فوق مورد قائم لا يسرّب، والإسناد الذاتي بالنقل لا يدمّر البيانات.",
          en: "For the Buffer class from the previous lesson, complete move assignment with self-assignment check and release of the current resource, and prove with tests: moving empties the source, assigning over an existing resource does not leak, and self-move-assignment does not destroy the data.",
        },
        requirements: {
          ar: [
            "عمليات النقل `noexcept` والمصدر بعدها حجم صفر ومؤشر فارغ.",
            "إسناد نقل فوق `Buffer` ممتلئ يحرّر القديم مرة واحدة بالضبط.",
            "اختبار إسناد ذاتي عبر مرجع مستعار يثبت بقاء البيانات أو توثيق أن العقد يمنعه صراحة.",
          ],
          en: [
            "Move operations are noexcept and the source afterwards has size zero and a null pointer.",
            "Move-assigning over a full Buffer releases the old one exactly once.",
            "A self-assignment test through an alias reference proves data survives, or the contract explicitly forbids it.",
          ],
        },
        hint: {
          ar: "نمط `std::exchange` يسرق ويصفّر في تعبير واحد، وفحص `this != &other` في أول إسناد النقل يحسم الإسناد الذاتي قبل أي تحرير.",
          en: "The std::exchange pattern steals and nulls in one expression, and checking this != &other first in move assignment settles self-assignment before any release.",
        },
        solution: {
          language: "cpp",
          code: `#include <cassert>
#include <cstddef>
#include <utility>
class Buffer {
 public:
  explicit Buffer(std::size_t n) : data_(new char[n]), size_(n) {}
  ~Buffer() { delete[] data_; }
  Buffer(const Buffer&) = delete;
  Buffer& operator=(const Buffer&) = delete;
  Buffer(Buffer&& o) noexcept
      : data_(std::exchange(o.data_, nullptr)),
        size_(std::exchange(o.size_, 0)) {}
  Buffer& operator=(Buffer&& o) noexcept {
    if (this != &o) {                 // self-move guard
      delete[] data_;                 // release current exactly once
      data_ = std::exchange(o.data_, nullptr);
      size_ = std::exchange(o.size_, 0);
    }
    return *this;
  }
  std::size_t size() const { return size_; }
 private:
  char* data_;
  std::size_t size_;
};
int main() {
  Buffer a(64);
  Buffer b = std::move(a);
  assert(a.size() == 0 && b.size() == 64);
  Buffer c(8);
  c = std::move(b);                   // frees c's 8 bytes, steals 64
  assert(b.size() == 0 && c.size() == 64);
  Buffer& alias = c;
  c = std::move(alias);               // self-move: data survives
  assert(c.size() == 64);
}`,
          explanation: {
            ar: "سرقة وتصفير بـ`exchange`، وتحرير الحالي قبل السرقة، وحارس إسناد ذاتي؛ المصدر فارغ صالح والهدف مالك وحيد في كل خطوة.",
            en: "Steal-and-null via exchange, release current before stealing, and a self-assignment guard; the source is empty-but-valid and the target sole owner at every step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`lvalue` له هوية ومستقبل فلا يُفرَّغ، و`rvalue` مؤقت ميت قريبًا فموارده قابلة للسرقة؛ فئة القيمة تحكم النسخ والنقل.",
      "`std::move` تحويل نوع فقط لا ينقل شيئًا؛ النقل الفعلي منشئ أو إسناد نقل، وغيابهما يعني نسخًا صامتًا.",
      "المصدر المنقول منه صالح للتدمير وإعادة الإسناد فقط؛ لا تقرأه ولا تفترض فراغه إلا بتوثيق النوع.",
      "حذف النسخ و`NRVO` يجعلان إعادة القيم رخيصة؛ `return std::move(local)` يعطّل التحسين فتجنّبه.",
      "علّم النقل `noexcept` لتنقل الحاويات بدل النسخ، وتذكّر أن `const` يمنع النقل وأن الأنواع الرخيصة لا تستفيد منه.",
    ],
    takeawaysEn: [
      "An lvalue has identity and a future so it must not be emptied; an rvalue is a dying temporary whose resources may be stolen; value category governs copy versus move.",
      "std::move is only a cast and moves nothing; the actual transfer is the move constructor or assignment, and their absence means silent copy.",
      "A moved-from source is valid only for destruction and reassignment; do not read it or assume emptiness without the type documenting it.",
      "Elision and NRVO make returning values cheap; return std::move(local) disables the optimization, so avoid it.",
      "Mark moves noexcept so containers move instead of copy, and remember const blocks moving while cheap types gain nothing from it.",
    ],
    glossary: [
      {
        term: "lvalue / rvalue",
        definition: {
          ar: "فئتا قيمة: `lvalue` تعبير بهوية مستقرة يعيش بعد التعبير، و`rvalue` مؤقت عابر يموت بنهاية التعبير الكامل فتُسرق موارده.",
          en: "Value categories: an lvalue has stable identity living beyond the expression; an rvalue is a transient temporary dying at full-expression end, so its resources may be stolen.",
        },
      },
      {
        term: "std::move",
        definition: {
          ar: "تحويل نوع إلى مرجع `rvalue` يعلن السماح بسرقة الموارد؛ لا ينقل بنفسه شيئًا، والنقل يقوم به منشئ أو إسناد النقل.",
          en: "A cast to an rvalue reference declaring permission to steal resources; it moves nothing itself—the move constructor or assignment does the transfer.",
        },
      },
      {
        term: "Moved-from state",
        definition: {
          ar: "حالة المصدر بعد النقل: صالح للتدمير وإعادة الإسناد، قيمته غير محددة ما لم يوثّق النوع فراغه كما يفعل `unique_ptr`.",
          en: "The source's state after moving: valid for destruction and reassignment, value unspecified unless the type documents emptiness as unique_ptr does.",
        },
      },
      {
        term: "Copy elision / NRVO",
        definition: {
          ar: "بناء الكائن مباشرة في مكانه النهائي دون نسخ أو نقل؛ مضمون للمؤقتات منذ `C++17`، و`NRVO` صورته للمتغير المحلي المسمى المعاد.",
          en: "Building the object directly in its final place with no copy or move; guaranteed for temporaries since C++17, with NRVO its form for a returned named local.",
        },
      },
      {
        term: "Perfect forwarding",
        definition: {
          ar: "تمرير وسيط قالب بفئة قيمته الأصلية عبر مرجع إحالة `T&&` و`std::forward<T>`، فلا نسخة زائدة ولا فقدان لنية النقل.",
          en: "Passing a template argument in its original value category via a forwarding reference T&& and std::forward<T>, with no extra copy and no lost move intent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-move-semantics-demo.js
// Simulates copy vs move: copying duplicates the buffer, moving
// steals the reference and empties the source.
// Run: node cpp-move-semantics-demo.js
let copies = 0;
let moves = 0;
function makeBuffer(name, size) {
  return { name: name, data: new Array(size).fill(1) };
}
function copyBuffer(src) {
  copies++;
  return { name: src.name, data: src.data.slice() }; // duplicates data
}
function moveBuffer(src) {
  moves++;
  const dst = { name: src.name, data: src.data };    // steals reference
  src.data = null;                                   // source emptied
  src.name = "(moved-from)";
  return dst;
}
// std::move itself moves nothing; it only marks permission.
function stdMove(x) { return { permission: "steal", target: x }; }
const a = makeBuffer("a", 100000);
const b = copyBuffer(a);                 // lvalue: copy
console.log("after copy, a intact:", a.data.length, "copies:", copies);
const marked = stdMove(a);
console.log("std::move alone changed a?", a.data !== null,
            "| it only granted:", marked.permission);
const c = moveBuffer(marked.target);     // move constructor does the work
console.log("after move, a data:", a.data, "| c size:", c.data.length);
console.log("moves:", moves, "| cost was O(1), not O(size)");
// Returning a named local: elision means neither copy nor move.
function loadNames() {
  const result = ["sara", "sanad"];
  return result; // NRVO: built in the caller's place
}
console.log("returned:", loadNames().join(","),
            "| copies still", copies, "moves still", moves);
console.log("rule: copy lvalues you keep, move what is about to die");`,
    quiz: [
      {
        questionAr: "ماذا يفعل `std::move(x)` بنفسه لحظة تنفيذه؟",
        questionEn:
          "What does std::move(x) itself do at the moment it executes?",
        optionsAr: [
          "ينقل بيانات `x` إلى الهدف ويفرغه فورًا",
          "لا شيء سوى تحويل نوع `x` إلى مرجع `rvalue`؛ النقل الفعلي يقوم به منشئ أو إسناد نقل الهدف إن وُجد",
          "يحذف `x` من الذاكرة",
          "ينسخ `x` نسخة عميقة آمنة",
        ],
        optionsEn: [
          "Moves x's data into the target and empties it immediately",
          "Nothing but cast x to an rvalue reference; the actual transfer is done by the target's move constructor or assignment if one exists",
          "Deletes x from memory",
          "Deep-copies x safely",
        ],
        answer: 1,
        explanationAr:
          "الاسم مضلل: `std::move` إعلان سماح بالسرقة، وغياب عمليات نقل في النوع يعني وقوع نسخ عادي رغم وجوده.",
        explanationEn:
          "The name misleads: std::move declares permission to steal, and absent move operations in the type an ordinary copy happens despite it.",
      },
      {
        questionAr:
          "دالة تعيد `std::vector` محليًا مسمى. أي صيغة إعادة هي الصحيحة أداءً؟",
        questionEn:
          "A function returns a named local std::vector. Which return form is performance-correct?",
        optionsAr: [
          "`return std::move(result);` دائمًا لتجنب النسخ",
          "إعادة مؤشر إلى المحلي",
          "`return result;` ببساطة؛ `NRVO` أو النقل يجعلانها بلا نسخ، و`std::move` يعطّل `NRVO`",
          "نسخ العناصر يدويًا إلى معامل إخراج",
        ],
        optionsEn: [
          "return std::move(result); always, to avoid copying",
          "Returning a pointer to the local",
          "Plain return result;; NRVO or moving makes it copy-free, and std::move disables NRVO",
          "Manually copying elements into an out-parameter",
        ],
        answer: 2,
        explanationAr:
          "المحلي المسمى مرشح `NRVO` فيُبنى في مكان المتصل. تحويله بـ`std::move` يفرض نقلًا كان يمكن أن يكون لا شيء.",
        explanationEn:
          "A named local is an NRVO candidate built in the caller's place. Casting with std::move forces a move that could have been nothing.",
      },
      {
        questionAr:
          "عضو `const std::string name;` في صنف، ومنشئ نقل ينقله بـ`std::move(other.name)`. ماذا يحدث فعليًا؟",
        questionEn:
          "A class has a const std::string name; member, and its move constructor moves it via std::move(other.name). What actually happens?",
        optionsAr: [
          "نقل سريع لأن `std::move` موجود",
          "خطأ ترجمة لأن النقل من `const` ممنوع",
          "يُفرَّغ مصدر `const` قسرًا",
          "نسخ صامت: `std::move` على `const` يعطي `const T&&` فيختار المترجم منشئ النسخ",
        ],
        optionsEn: [
          "A fast move because std::move is present",
          "A compile error because moving from const is forbidden",
          "The const source is forcibly emptied",
          "A silent copy: std::move on const yields const T&&, so the compiler selects the copy constructor",
        ],
        answer: 3,
        explanationAr:
          "النقل سرقة تعدّل المصدر، و`const` يمنع التعديل فيقع النسخ دون تحذير. أعضاء `const` عدو خفي لعمليات النقل.",
        explanationEn:
          "Moving steals and modifies the source; const forbids modification, so copying happens without warning. const members are a hidden enemy of move operations.",
      },
      {
        questionAr:
          "بعد `auto b = std::move(a);` لنوع مكتبة عادي، ما الاستخدامات المشروعة لـ`a`؟",
        questionEn:
          "After auto b = std::move(a); for an ordinary library type, what uses of a are legitimate?",
        optionsAr: [
          "تدميره بنهاية النطاق أو إسناد قيمة جديدة إليه؛ قيمته الحالية غير محددة فلا تُقرأ",
          "قراءته بحرية لأنه لم يتغير",
          "افتراض أنه فارغ تمامًا في كل الأنواع",
          "لا يجوز لمسه حتى بإعادة الإسناد",
        ],
        optionsEn: [
          "Destroying it at scope exit or assigning it a new value; its current value is unspecified and must not be read",
          "Reading it freely because it did not change",
          "Assuming it is completely empty for every type",
          "It must not be touched even by reassignment",
        ],
        answer: 0,
        explanationAr:
          "العقد المضمون: صالح غير محدد القيمة. الفراغ موثّق لأنواع بعينها مثل `unique_ptr` لا قاعدة عامة.",
        explanationEn:
          "The guaranteed contract is valid-but-unspecified. Emptiness is documented for specific types like unique_ptr, not a general rule.",
      },
    ],
  },
  {
    slug: "cpp-stl-containers",
    titleAr:
      "حاويات `STL`: `vector` و`deque` و`list` و`map` و`unordered_map` و`set` وإبطال المكررات",
    titleEn:
      "STL containers: vector, deque, list, map, unordered_map, set, and iterator invalidation",
    summaryAr:
      "اختيار الحاوية قرار تصميم لا ذوق: يحدد كلفة كل عملية، وثبات العناوين والمكررات (`Iterators`)، وترتيب المرور، واستهلاك الذاكرة. في هذا الدرس نبني خريطة حاويات المكتبة القياسية كاملة: متسلسلات `vector` و`deque` و`list` و`array`، وترابطية مرتبة `map` و`set`، وترابطية مجزأة `unordered_map` و`unordered_set`، مع جدول تعقيد (`Complexity`) لكل عملية أساسية. القاعدة الذهبية أن `vector` هو الافتراضي حتى يثبت عكس ذلك بقياس أو متطلب واضح، لأن تجاور الذاكرة (`Contiguity`) يخدم ذاكرة المعالج المؤقتة أكثر مما تخدمه التعقيدات النظرية. ونفصّل قواعد إبطال المكررات (`Iterator Invalidation`) لكل حاوية لأنها مصدر أخطاء صامتة قاتلة، ونختم بمنهج اختيار عملي: اسأل عن نمط الوصول والإدخال والترتيب وثبات المراجع قبل تسمية الحاوية. وستطبق منهج الاختيار هذا في مشروع الوحدة عند عدّ السجلات وفرز التقرير، وتراجع قرارك بقياس فعلي على بيانات واقعية لا بانطباع نظري وحده أبدًا.",
    summaryEn:
      "Choosing a container is a design decision, not taste: it determines every operation's cost, the stability of addresses and iterators, traversal order, and memory use. In this lesson we build the complete map of standard library containers: sequences vector, deque, list and array; ordered associatives map and set; hashed associatives unordered_map and unordered_set—with a complexity table for every core operation. The golden rule is that vector is the default until measurement or a clear requirement proves otherwise, because memory contiguity serves the CPU cache better than theoretical complexities serve you. We detail iterator invalidation rules per container because they are a source of silent, deadly bugs, and finish with a practical selection method: ask about access pattern, insertion, ordering, and reference stability before naming the container.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/container",
    prerequisitesAr: [
      "الملكية والنقل من الدرسين السابقين: الحاويات تملك عناصرها وتنقلها عند النمو إن كان النقل `noexcept`.",
      "استخدام أساسي لـ`vector` و`string` والمكررات `begin`/`end` وحلقات `range-for` من الوحدة الأولى.",
      "فكرة التعقيد `O(1)` و`O(n)` و`O(log n)` بمعناها العملي: كيف تنمو الكلفة مع حجم البيانات.",
    ],
    prerequisitesEn: [
      "Ownership and moves from the previous two lessons: containers own their elements and move them on growth when moves are noexcept.",
      "Basic use of vector, string, begin/end iterators and range-for loops from unit one.",
      "The idea of O(1), O(n) and O(log n) complexity in practical terms: how cost grows with data size.",
    ],
    objectivesAr: [
      "اختيار حاوية بمبرر: نمط الوصول والإدخال والحذف والترتيب وثبات المراجع، لا بالعادة أو التخمين.",
      "قراءة جدول التعقيد لكل حاوية وتوقع كلفة العمليات عند نمو البيانات من ألف إلى مليون عنصر.",
      "تطبيق قواعد إبطال المكررات والمراجع والمؤشرات لكل حاوية وتجنب استخدام مبطل بعد تعديل.",
      "التمييز بين `map` المرتبة و`unordered_map` المجزأة: ترتيب ومدى مقابل سرعة متوسطة وذاكرة وتجزئة.",
      "استخدام `reserve` و`emplace` وتجنب النسخ الزائد، وقياس الأداء قبل استبدال `vector` الافتراضي.",
    ],
    objectivesEn: [
      "Choose a container with justification: access, insertion, erasure, ordering and reference-stability patterns, not habit or guessing.",
      "Read each container's complexity table and predict operation costs as data grows from a thousand to a million elements.",
      "Apply iterator, reference and pointer invalidation rules per container and avoid using invalidated handles after mutation.",
      "Distinguish ordered map from hashed unordered_map: ordering and ranges versus average speed, memory and hashing.",
      "Use reserve and emplace, avoid excess copies, and measure before replacing the default vector.",
    ],
    explanationAr: [
      "ابدأ من الفيزياء لا من النظرية: المعالج الحديث يقرأ الذاكرة في خطوط مؤقتة (`Cache Lines`)، فالعناصر المتجاورة في `vector` تُجلب معًا ويُمرّ عليها بسرعة مذهلة، بينما عقد `list` المبعثرة على الكومة تسبب فشل ذاكرة مؤقتة (`Cache Miss`) عند كل قفزة. لهذا **`vector` هو الافتراضي المهني** لمعظم البيانات: وصول عشوائي `O(1)`، وإضافة في النهاية `O(1)` مستهلَكة (`Amortized`)، ومرور خطي سريع، وذاكرة مدمجة. عيوبه معروفة ومحدودة: إدخال أو حذف في المنتصف `O(n)` لنقل ما بعده، ونمو يتجاوز السعة يعيد التخصيص فيبطل كل المكررات والمراجع والمؤشرات. و`reserve` حين تعرف الحجم التقريبي يلغي إعادة التخصيص والنسخ أو النقل المصاحب. أما `array<T,N>` فهو `vector` ثابت الحجم على المكدس بلا تخصيص، مثالي لأحجام معروفة وقت الترجمة كإحداثيات وألوان ومصفوفات صغيرة.",
      "المتسلسلات الأخرى تحل مشاكل محددة. `deque` كتل متجاورة متسلسلة تمنح إضافة وحذفًا `O(1)` من الطرفين ووصولًا عشوائيًا، فهي طابورك الافتراضي وذاكرة نوافذ منزلقة، لكن عناصرها ليست متجاورة كليًا فلا مؤشر `data()` واحد. و`list` قائمة مزدوجة الربط: إدخال وحذف `O(1)` عند مكرر معروف وثبات كامل للمكررات والمراجع مهما عدّلت، لكن كل عنصر تخصيص منفصل وعبء مؤشرين، والمرور بطيء بالذاكرة المؤقتة، والبحث خطي دائمًا. المفارقة العملية أن إدخال `vector` في المنتصف بنقل عناصر متجاورة سريع بالذاكرة المؤقتة غالبًا أسرع من إدخال `list` النظري `O(1)` بعد بحث خطي للموضع. لا تختار `list` إلا لثبات المراجع مع تعديلات كثيرة عند مواضع معروفة، وقِس قبل أن تصدق التعقيد وحده. و`forward_list` أحادية الربط أخف حين يكفي اتجاه واحد.",
      "الحاويات الترابطية تجيب سؤال البحث بمفتاح. `map` و`set` شجرة متوازنة مرتبة بالمفتاح: بحث وإدخال وحذف `O(log n)`، ومرور مرتب دائمًا، وعمليات مدى (`lower_bound` و`upper_bound`) وأقرب مفتاح، ومكررات ثابتة عند التعديل إلا المحذوف. اخترها حين يهم الترتيب أو المدى أو أسوأ حالة مضمونة. و`unordered_map` و`unordered_set` جدول تجزئة (`Hash Table`): بحث وإدخال `O(1)` متوسطًا، لكن بلا ترتيب مرور، وذاكرة أكبر، وكلفة تجزئة للمفاتيح الطويلة، وأسوأ حالة `O(n)` عند تصادمات سيئة أو هجوم تجزئة. اخترها للبحث النقطي الكثيف بمفاتيح جيدة التجزئة، واضبط `reserve` و`max_load_factor` عند الحجم الكبير. وتذكّر أن `operator[]` في الخريطتين يُدخل قيمة افتراضية عند غياب المفتاح، فاستخدم `find` أو `contains` للفحص دون إدخال، و`at` للوصول الذي يرمي عند الغياب.",
      "إبطال المكررات (`Iterator Invalidation`) هو الثمن الخفي لكل تعديل: مكرر أو مرجع أو مؤشر كان يشير إلى عنصر يصبح استخدامه سلوكًا غير معرّف (`Undefined Behavior`) بعد عملية تبطله، دون أي خطأ ترجمة وربما دون انهيار فوري. القواعد باختصار: `vector` و`string` يبطلان الكل عند إعادة التخصيص، وما بعد موضع الإدخال أو الحذف دونها. `deque` يبطل المكررات عند الإدخال في الطرفين لكن المراجع تبقى، ويبطل الكل عند الإدخال في المنتصف. `list` والحاويات الترابطية والمجزأة عند الإدخال لا تبطل شيئًا، وعند الحذف تبطل المحذوف فقط، لكن إعادة تجزئة `unordered_map` تبطل المكررات دون المراجع. النمط الآمن أثناء المرور مع الحذف: `it = container.erase(it)` لأن `erase` يعيد مكرر ما بعد المحذوف منذ `C++17` في الحاويات الترابطية وقبلها في المتسلسلات. وكل مرجع مخزّن عبر تعديل محتمل رائحة خطر في المراجعة.",
    ],
    explanationEn: [
      "Start from physics, not theory: the modern CPU reads memory in cache lines, so contiguous elements in a vector are fetched together and traversed blazingly fast, while list nodes scattered on the heap cause a cache miss at every hop. Hence **vector is the professional default** for most data: O(1) random access, amortized O(1) append, fast linear traversal, compact memory. Its flaws are known and bounded: insertion or erasure in the middle is O(n) shifting what follows, and growth beyond capacity reallocates, invalidating all iterators, references and pointers. reserve, when you know the approximate size, eliminates reallocation and its accompanying copies or moves. array<T,N> is a fixed-size vector on the stack with no allocation, ideal for compile-time-known sizes like coordinates, colors and small matrices.",
      "The other sequences solve specific problems. deque is a chain of contiguous blocks giving O(1) push and pop at both ends plus random access, making it your default queue and sliding-window store, but elements are not fully contiguous so no single data() pointer exists. list is a doubly linked list: O(1) insertion and erasure at a known iterator and complete iterator/reference stability under any mutation, but each element is a separate allocation with two-pointer overhead, traversal is cache-slow, and search is always linear. The practical paradox is that vector middle insertion shifting contiguous elements cache-fast often beats list's theoretical O(1) insertion after a linear search for the position. Choose list only for reference stability with many mutations at known positions, and measure before trusting complexity alone. forward_list is the lighter singly linked option when one direction suffices.",
      "Associative containers answer key lookup. map and set are balanced trees ordered by key: O(log n) search, insertion and erasure, always-ordered traversal, range operations (lower_bound, upper_bound) and nearest key, with iterators stable under mutation except the erased. Choose them when order, ranges, or guaranteed worst case matter. unordered_map and unordered_set are hash tables: average O(1) search and insertion, but no traversal order, larger memory, hashing cost for long keys, and O(n) worst case under bad collisions or hash attacks. Choose them for dense point lookup with well-hashing keys, tuning reserve and max_load_factor at large sizes. Remember operator[] on both maps inserts a default value when the key is absent, so use find or contains to test without inserting, and at for access that throws on absence.",
      "Iterator invalidation is the hidden price of every mutation: an iterator, reference or pointer that pointed to an element becomes undefined behavior to use after an operation invalidating it, with no compile error and perhaps no immediate crash. The rules in brief: vector and string invalidate everything on reallocation, and everything at or after the insertion/erasure point without it. deque invalidates iterators on end insertion but references survive, and invalidates everything on middle insertion. list, associative and hashed containers invalidate nothing on insertion and only the erased on erasure, though unordered_map rehashing invalidates iterators but not references. The safe erase-while-iterating pattern is it = container.erase(it), since erase returns the iterator following the erased one—in sequences always, in associatives since C++17. Any reference stored across a possible mutation is a danger smell in review.",
    ],
    sections: [
      {
        title: {
          ar: "`vector` بعمق: سعة ونمو و`reserve` وإبطال عند إعادة التخصيص",
          en: "vector in depth: capacity, growth, reserve, and invalidation on reallocation",
        },
        paragraphs: {
          ar: [
            "ميّز بين `size` عدد العناصر و`capacity` الذاكرة المحجوزة: الإضافة ضمن السعة رخيصة ولا تبطل إلا مكرر النهاية، وتجاوزها يخصص كتلة أكبر غالبًا بضعف الحجم وينقل العناصر إليها ويحرّر القديمة، فيبطل كل شيء كان يشير إلى القديمة. لهذا مرجع إلى عنصر قبل `push_back` قد يتدلى بعدها بصمت إن حدث نمو. الحلول مرتبة: `reserve` مسبقًا حين تعرف الحجم، أو تخزين فهارس بدل مراجع ومكررات عبر التعديلات، أو اختيار حاوية ثابتة المراجع إن كان الثبات متطلبًا حقيقيًا. ولاحظ تفاعل النقل: نمو `vector` ينقل العناصر إن كان نقلها `noexcept` وإلا نسخها، فعمليات نقل صنفك تؤثر مباشرة في كلفة كل حاوية تحمله.",
            "`emplace_back` يبني العنصر في مكانه من وسائط المنشئ فيتجنب مؤقتًا ونقله، وهو مفضل حين تبني عنصرًا جديدًا، بينما `push_back` أنسب حين لديك كائن جاهز تنقله أو تنسخه قصدًا. وحذف عناصر بشرط له نمط `erase-remove` الكلاسيكي أو `std::erase_if` منذ `C++20` في سطر واحد آمن. وتقليص السعة بـ`shrink_to_fit` طلب غير ملزم قد يعيد التخصيص ويبطل، فلا تستخدمه إلا بعد حذف كبير وحاجة ذاكرة مثبتة. وأخيرًا `vector<bool>` تخصص مضغوط بالبتات لا يعيد مراجع حقيقية؛ تجنّبه واستخدم `vector<char>` أو `deque<bool>` أو `vector<uint8_t>` حين تحتاج مراجع عناصر.",
          ],
          en: [
            "Distinguish size, the element count, from capacity, the reserved memory: appending within capacity is cheap and invalidates only the end iterator, while exceeding it allocates a larger block, often double, moves elements there and frees the old, invalidating everything that pointed into the old. Hence a reference to an element before push_back may dangle silently after it if growth occurred. Solutions in order: reserve ahead when size is known, store indices instead of references and iterators across mutations, or choose a reference-stable container if stability is a real requirement. Note the move interaction: vector growth moves elements if their move is noexcept and copies otherwise, so your class's move operations directly affect every container holding it.",
            "emplace_back builds the element in place from constructor arguments, avoiding a temporary and its move, preferred when constructing a new element, while push_back suits an existing object you intentionally move or copy. Erasing by predicate has the classic erase-remove pattern or std::erase_if since C++20 in one safe line. Shrinking capacity with shrink_to_fit is a non-binding request that may reallocate and invalidate, so use it only after a large erasure with proven memory need. Finally vector<bool> is a bit-packed specialization returning no true references; avoid it, using vector<char>, deque<bool> or vector<uint8_t> when element references are needed.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <iostream>
#include <vector>
int main() {
  std::vector<int> v;
  v.reserve(100);                 // one allocation, no reallocation below 100
  for (int i = 0; i < 10; ++i) v.push_back(i);
  std::cout << "size=" << v.size() << " capacity>=" << v.capacity() << '\\n';
  int& ref = v[0];
  v.push_back(99);                // within capacity: ref stays valid
  std::cout << "ref still " << ref << '\\n';
  std::erase_if(v, [](int x) { return x % 2 == 0; });  // C++20, safe pattern
  for (int x : v) std::cout << x << ' ';
  std::cout << "\\nsize=" << v.size() << '\\n';
}`,
          explanation: {
            ar: "`reserve` يمنع إعادة التخصيص فيبقى المرجع صالحًا، و`erase_if` يحذف بشرط بأمان دون إدارة مكررات يدوية معرضة للإبطال.",
            en: "reserve prevents reallocation so the reference stays valid, and erase_if erases by predicate safely without manual iterator management prone to invalidation.",
          },
          expectedOutput:
            "size=10 capacity>=100\nref still 0\n1 3 5 7 9 99 \nsize=6",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرجع قبل `push_back` قد يتدلى بعدها",
            en: "Warning: a reference taken before push_back may dangle after it",
          },
          body: {
            ar: "إن تجاوزت الإضافة السعة حدثت إعادة تخصيص وبطل كل مرجع ومكرر ومؤشر سابق. احجز بـ`reserve` أو خزّن فهرسًا وأعد اشتقاق المرجع بعد التعديل.",
            en: "If the append exceeds capacity, reallocation invalidates every prior reference, iterator and pointer. Reserve ahead, or store an index and re-derive the reference after mutation.",
          },
        },
      },
      {
        title: {
          ar: "`map` مقابل `unordered_map`: ترتيب ومدى أم بحث نقطي سريع؟",
          en: "map versus unordered_map: order and ranges, or fast point lookup?",
        },
        paragraphs: {
          ar: [
            "قرار الخريطة سؤالان: هل تحتاج مرورًا مرتبًا أو عمليات مدى أو أقرب مفتاح؟ إن نعم فـ`map` بلا منازع، وتعقيدها اللوغاريتمي المضمون وأسوأ حالة آمنة. هل بحثك نقطي كثيف بمفتاح دقيق فقط وبيانات كبيرة؟ عندها `unordered_map` أسرع متوسطًا غالبًا، بشرط دالة تجزئة جيدة للمفتاح؛ الأنواع القياسية كالأعداد والسلاسل مجهزة، وأصنافك تحتاج تخصص `std::hash` متسقًا مع المساواة: مفتاحان متساويان يجب أن يتجزآ بنفس القيمة حتمًا. وانتبه أن مرور `unordered_map` بلا ترتيب وقد يتغير بعد إدخالات وإعادة تجزئة، فلا تبنِ مخرجات أو اختبارات على ترتيبه؛ رتّب المفاتيح عند العرض إن لزم.",
            "أخطاء الخرائط الشائعة عملية لا نظرية: `counts[word]++` مقصود ومفيد لأنه يدخل صفرًا ثم يزيد، لكن `if (m[key])` فحصًا يدخل المفتاح بقيمة افتراضية ويلوّث الخريطة؛ استخدم `contains` منذ `C++20` أو `find`. وتعديل مفتاح عنصر داخل `set` أو مفتاح `map` ممنوع لأنه يكسر الترتيب أو التجزئة؛ احذف وأعد الإدخال أو استخدم `extract` منذ `C++17` لنقل العقدة. وعند إدخال قد يصطدم بمفتاح قائم استخدم `try_emplace` أو `insert_or_assign` بحسب قصدك: الاحتفاظ بالقديم أم استبداله، وعبّر عن القصد في الاسم بدل فحص يدوي متفرع.",
          ],
          en: [
            "The map decision is two questions: do you need ordered traversal, range operations, or nearest key? If yes, map uncontested, with guaranteed logarithmic complexity and safe worst case. Is your lookup dense point lookup by exact key only over large data? Then unordered_map is usually faster on average, provided a good hash for the key; standard types like numbers and strings are equipped, and your classes need a std::hash specialization consistent with equality: equal keys must hash identically, necessarily. Mind that unordered_map traversal is unordered and may change after insertions and rehashing, so build no output or tests on its order; sort keys for display if needed.",
            "Common map bugs are practical, not theoretical: counts[word]++ is intentional and useful because it inserts zero then increments, but if (m[key]) as a test inserts the key with a default value and pollutes the map; use contains since C++20 or find. Mutating an element key inside set or a map key is forbidden because it breaks ordering or hashing; erase and reinsert, or use extract since C++17 to move the node. When inserting may collide with an existing key use try_emplace or insert_or_assign according to intent—keep old or replace—and express intent in the name instead of manual branching checks.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
#include <vector>
int main() {
  std::vector<std::string> words{"cpp", "stl", "cpp", "map", "stl", "cpp"};
  std::unordered_map<std::string, int> counts;
  counts.reserve(64);
  for (const auto& w : words) counts[w]++;        // insert-or-increment
  std::cout << "cpp=" << counts.at("cpp") << '\\n';
  std::cout << std::boolalpha << "has rust: " << counts.contains("rust")
            << " size=" << counts.size() << '\\n';  // contains inserts nothing
  std::map<std::string, int> ordered(counts.begin(), counts.end());
  for (const auto& [word, n] : ordered)           // sorted traversal
    std::cout << word << ':' << n << ' ';
  std::cout << "\\nfirst >= 'd': " << ordered.lower_bound("d")->first << '\\n';
}`,
          explanation: {
            ar: "عدّ سريع بتجزئة، وفحص بـ`contains` دون إدخال ملوث، ثم نسخة مرتبة للعرض وبحث مدى بـ`lower_bound` لا توفره المجزأة.",
            en: "Fast hashed counting, contains testing without polluting insertion, then an ordered copy for display and lower_bound range search the hashed map cannot offer.",
          },
          expectedOutput:
            "cpp=3\nhas rust: false size=3\ncpp:3 map:1 stl:2 \nfirst >= 'd': map",
        },
        table: {
          title: {
            ar: "جدول تعقيد وقرار: الحاويات الأساسية",
            en: "Complexity and decision table: the core containers",
          },
          headers: {
            ar: [
              "الحاوية",
              "وصول/بحث",
              "إدخال/حذف",
              "إبطال عند التعديل",
              "اخترها حين",
            ],
            en: [
              "Container",
              "Access/search",
              "Insert/erase",
              "Invalidation",
              "Choose when",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`vector`",
                "فهرس `O(1)`، بحث `O(n)`",
                "نهاية `O(1)` مستهلَكة، منتصف `O(n)`",
                "الكل عند إعادة التخصيص",
                "الافتراضي: مرور ووصول عشوائي",
              ],
              cellsEn: [
                "vector",
                "Index O(1), search O(n)",
                "End amortized O(1), middle O(n)",
                "Everything on reallocation",
                "Default: traversal, random access",
              ],
            },
            {
              cellsAr: [
                "`deque`",
                "فهرس `O(1)`",
                "طرفان `O(1)`، منتصف `O(n)`",
                "مكررات عند الطرفين، الكل بالمنتصف",
                "طابور ونافذة منزلقة",
              ],
              cellsEn: [
                "deque",
                "Index O(1)",
                "Ends O(1), middle O(n)",
                "Iterators at ends, all in middle",
                "Queue, sliding window",
              ],
            },
            {
              cellsAr: [
                "`list`",
                "بحث `O(n)` فقط",
                "`O(1)` عند مكرر معروف",
                "المحذوف فقط",
                "ثبات مراجع وتعديل عند مواضع معروفة",
              ],
              cellsEn: [
                "list",
                "Search O(n) only",
                "O(1) at a known iterator",
                "Only the erased",
                "Reference stability, known-position edits",
              ],
            },
            {
              cellsAr: [
                "`map` / `set`",
                "بحث `O(log n)` مرتب",
                "`O(log n)`",
                "المحذوف فقط",
                "ترتيب ومدى وأقرب مفتاح",
              ],
              cellsEn: [
                "map / set",
                "Ordered search O(log n)",
                "O(log n)",
                "Only the erased",
                "Order, ranges, nearest key",
              ],
            },
            {
              cellsAr: [
                "`unordered_map` / `set`",
                "بحث `O(1)` متوسط",
                "`O(1)` متوسط، أسوأ `O(n)`",
                "مكررات عند إعادة التجزئة",
                "بحث نقطي كثيف بلا ترتيب",
              ],
              cellsEn: [
                "unordered_map / set",
                "Average search O(1)",
                "Average O(1), worst O(n)",
                "Iterators on rehash",
                "Dense point lookup, no order",
              ],
            },
            {
              cellsAr: [
                "`array<T,N>`",
                "فهرس `O(1)`",
                "حجم ثابت وقت الترجمة",
                "لا تعديل حجم أصلًا",
                "حجم معروف صغير بلا تخصيص",
              ],
              cellsEn: [
                "array<T,N>",
                "Index O(1)",
                "Compile-time fixed size",
                "No size mutation at all",
                "Known small size, no allocation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `contains` للفحص و`[]` للإدخال المقصود",
            en: "Tip: contains to test, [] for intentional insertion",
          },
          body: {
            ar: "`m[key]` في سياق فحص يدخل قيمة افتراضية ويلوّث الحجم والمرور. اجعل كل `[]` إعلان إدخال مقصود كما في العدّ، وكل فحص بـ`contains` أو `find`.",
            en: "m[key] in a testing context inserts a default value and pollutes size and traversal. Make every [] a declaration of intentional insertion as in counting, and every test contains or find.",
          },
        },
      },
      {
        title: {
          ar: "منهج الاختيار وحذف أثناء المرور بأمان",
          en: "The selection method and safe erasure while iterating",
        },
        paragraphs: {
          ar: [
            "منهج اختيار عملي من أربعة أسئلة بالترتيب: هل تحتاج بحثًا بمفتاح؟ عندها خريطة أو مجموعة، مرتبة إن لزم ترتيب أو مدى ومجزأة إن كان بحثًا نقطيًا كثيفًا. هل تحتاج وصولًا بالفهرس أو مرورًا سريعًا متكررًا؟ عندها `vector` أو `deque` إن كان الدفع والحذف من الطرفين جوهر العمل. هل تحتاج ثبات مراجع ومكررات عبر تعديلات عند مواضع معروفة؟ عندها `list` أو ترابطية، أو `vector<unique_ptr<T>>` يجمع تجاور المؤشرات وثبات الكائنات. هل الحجم ثابت معروف؟ `array`. إن لم يجب سؤال بحسم فـ`vector`، وقِس ببيانات واقعية قبل أي استبدال؛ حدس التعقيد يخطئ أمام الذاكرة المؤقتة بانتظام محرج.",
            "الحذف أثناء المرور هو المكان الذي تتحول فيه قواعد الإبطال إلى كود يومي. النمط العام الآمن: مكرر يدوي و`it = erase(it)` عند الحذف و`++it` عند الإبقاء، أو أدوات جاهزة `erase_if` للمتسلسلات والترابطية منذ `C++20`. الخطأ الكلاسيكي حذف داخل `range-for` أو استخدام مكرر بعد `erase` دون أخذ المعاد، أو الاحتفاظ بمرجع عنصر عبر إدخال في `vector`. وتذكّر أن الحذف من `vector` في المنتصف ينقل ما بعده فيبطل مراجعهم حتى دون إعادة تخصيص. اكتب الحذف بأداة مكتبة كلما أمكن؛ كل حلقة حذف يدوية دعوة لخطأ إبطال ينتظر بيانات حقيقية ليظهر.",
          ],
          en: [
            "A practical selection method of four questions in order: do you need key lookup? Then a map or set, ordered if order or ranges are needed, hashed if dense point lookup. Do you need index access or frequent fast traversal? Then vector, or deque if pushing and popping at both ends is the essence. Do you need reference and iterator stability across mutations at known positions? Then list or an associative container, or vector<unique_ptr<T>> combining pointer contiguity with object stability. Is the size fixed and known? array. If no question decides decisively, vector—and measure with realistic data before any replacement; complexity intuition errs against the cache with embarrassing regularity.",
            "Erasure while iterating is where invalidation rules become daily code. The general safe pattern: a manual iterator with it = erase(it) on erasure and ++it on keeping, or ready tools erase_if for sequences and associatives since C++20. The classic bug is erasing inside range-for, using an iterator after erase without taking the returned one, or holding an element reference across a vector insertion. Remember erasing from a vector's middle shifts what follows, invalidating their references even without reallocation. Write erasure with a library tool whenever possible; every hand-written erase loop invites an invalidation bug waiting for real data to appear.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <map>
#include <string>
#include <vector>
int main() {
  std::map<std::string, int> scores{
      {"sara", 90}, {"nour", 40}, {"sanad", 75}, {"omar", 30}};
  // Safe manual pattern: erase returns the next iterator.
  for (auto it = scores.begin(); it != scores.end();) {
    if (it->second < 50) it = scores.erase(it);
    else ++it;
  }
  for (const auto& [name, score] : scores)
    std::cout << name << ':' << score << ' ';
  std::cout << '\\n';
  std::vector<int> ids{1, 2, 3, 4, 5};
  std::erase_if(ids, [](int id) { return id % 2 == 1; });
  std::cout << "kept " << ids.size() << " ids\\n";
}`,
          explanation: {
            ar: "حذف أثناء مرور بمكرر معاد من `erase` في خريطة مرتبة، وأداة `erase_if` الجاهزة في متجه؛ لا مكرر مبطل يُستخدم أبدًا.",
            en: "Erase-while-iterating with the iterator returned by erase in an ordered map, and the ready erase_if tool on a vector; no invalidated iterator is ever used.",
          },
          expectedOutput: "sanad:75 sara:90 \nkept 2 ids",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `vector<unique_ptr<T>>` ثبات بلا `list`",
            en: "Note: vector<unique_ptr<T>> gives stability without list",
          },
          body: {
            ar: "حين تحتاج ثبات عناوين الكائنات ومرورًا سريعًا معًا، خزّن مؤشرات مالكة في `vector`: النمو ينقل المؤشرات لا الكائنات، فتبقى مراجع المراقبين صالحة وتبقى الحاوية متجاورة.",
            en: "When you need object-address stability and fast traversal together, store owning pointers in a vector: growth moves pointers not objects, so observer references stay valid and the container stays contiguous.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختيار `list` أو خريطة مجزأة بالحدس النظري",
          en: "Choosing list or a hashed map by theoretical intuition",
        },
        body: {
          ar: "تعقيد `O(1)` على الورق قد يخسر أمام تجاور `vector` وذاكرة المعالج المؤقتة في بياناتك الفعلية. ابدأ بالافتراضي، وقِس بحجم واقعي، واستبدل بدليل لا بانطباع.",
          en: "O(1) on paper can lose to vector contiguity and CPU cache on your actual data. Start with the default, measure at realistic size, and replace on evidence, not impression.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين مراجع ومكررات عبر تعديلات مبطلة",
          en: "Storing references and iterators across invalidating mutations",
        },
        body: {
          ar: "مرجع عنصر `vector` عبر `push_back`، ومكرر عبر إعادة تجزئة، ومرجع عبر حذف منتصف: كلها سلوك غير معرّف صامت. خزّن فهارس أو مفاتيح وأعد الاشتقاق، أو اختر حاوية ثابتة قصدًا.",
          en: "A vector element reference across push_back, an iterator across rehashing, a reference across middle erasure: all silent undefined behavior. Store indices or keys and re-derive, or deliberately choose a stable container.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص وجود بمشغل `[]` يلوّث الخريطة",
          en: "Testing existence with operator[] polluting the map",
        },
        body: {
          ar: "`if (m[key])` يدخل المفتاح بقيمة افتراضية فيتغير الحجم والمرور وربما منطق لاحق يعتمد عليهما. الفحص بـ`contains` أو `find`، و`[]` للإدخال المقصود فقط.",
          en: "if (m[key]) inserts the key with a default value, changing size, traversal, and possibly later logic depending on them. Test with contains or find; reserve [] for intentional insertion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختيار حاوية مبرر لثلاثة سيناريوهات",
          en: "Exercise 1: justified container choice for three scenarios",
        },
        prompt: {
          ar: "اختر ونفّذ حاوية لكل سيناريو مع تبرير تعقيد وإبطال: مهام تُعرض مرتبة بالإدخال وتُحذف من المنتصف نادرًا، جلسات تُبحث بمعرّف نصي ملايين المرات، ولوحة صدارة تحتاج أعلى عشرة ومدى نقاط.",
          en: "Choose and implement a container for each scenario with complexity and invalidation justification: tasks displayed in insertion order and rarely erased from the middle; sessions looked up by string id millions of times; a leaderboard needing top ten and score ranges.",
        },
        requirements: {
          ar: [
            "تبرير مكتوب لكل اختيار: عملية مهيمنة وتعقيدها وقاعدة إبطال مؤثرة.",
            "تنفيذ عمليات جوهرية لكل سيناريو: إضافة وبحث أو عرض وحذف.",
            "ذكر شرط واحد يقلب كل اختيار إلى حاوية أخرى لو تغير.",
          ],
          en: [
            "Written justification per choice: dominant operation, its complexity, and the relevant invalidation rule.",
            "Core operations implemented per scenario: add, lookup or display, erase.",
            "One condition stated that would flip each choice to another container if it changed.",
          ],
        },
        hint: {
          ar: "المهام مرور وترتيب إدخال، والجلسات بحث نقطي، والصدارة ترتيب ومدى؛ كل سيناريو يصرخ بحاويته إن سألت عن العملية المهيمنة أولًا.",
          en: "Tasks are traversal plus insertion order, sessions are point lookup, the leaderboard is order plus ranges; each scenario shouts its container if you ask about the dominant operation first.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
#include <vector>
struct Task { std::string title; bool done; };
int main() {
  // Tasks: traversal + insertion order -> vector (default).
  std::vector<Task> tasks{{"write", false}, {"test", true}};
  std::erase_if(tasks, [](const Task& t) { return t.done; });
  // Sessions: dense point lookup by id -> unordered_map.
  std::unordered_map<std::string, std::string> sessions;
  sessions.reserve(1024);
  sessions["s-1"] = "sara";
  std::cout << sessions.at("s-1") << '\\n';
  // Leaderboard: order + ranges -> map keyed by score.
  std::map<int, std::string, std::greater<int>> board{
      {90, "sara"}, {75, "sanad"}, {60, "nour"}};
  for (const auto& [score, name] : board)
    std::cout << name << ':' << score << ' ';
  std::cout << "\\ntasks left " << tasks.size() << '\\n';
}`,
          explanation: {
            ar: "متجه للمرور وترتيب الإدخال، ومجزأة للبحث النقطي الكثيف، ومرتبة تنازليًا للصدارة والمدى؛ العملية المهيمنة قررت في كل مرة.",
            en: "Vector for traversal and insertion order, hashed for dense point lookup, descending ordered map for leaderboard and ranges; the dominant operation decided each time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صيد إبطال مكرر وإصلاحه",
          en: "Exercise 2: hunt an iterator invalidation and fix it",
        },
        prompt: {
          ar: "كود يحتفظ بمرجع إلى عنصر `vector` ثم يضيف عناصر كثيرة ثم يقرأ المرجع، وحلقة تحذف عناصر زوجية بمكرر لا يأخذ قيمة `erase` المعادة. اشرح لماذا كلاهما سلوك غير معرّف، وأصلحهما بنمطين آمنين مختلفين.",
          en: "Code holds a reference to a vector element, appends many elements, then reads the reference; and a loop erases even elements with an iterator ignoring erase's returned value. Explain why both are undefined behavior and fix each with a different safe pattern.",
        },
        requirements: {
          ar: [
            "تفسير إعادة التخصيص وإبطال المرجع، ولماذا قد يبدو الكود عاملًا في اختبار صغير.",
            "إصلاح المرجع بـ`reserve` أو فهرس معاد اشتقاقه، مع تبرير الاختيار.",
            "إصلاح الحذف بـ`erase_if` أو نمط `it = erase(it)`، وإثبات الناتج الصحيح.",
          ],
          en: [
            "Explanation of reallocation invalidating the reference, and why the code may appear to work in a small test.",
            "Reference fixed via reserve or a re-derived index, with justification.",
            "Erasure fixed via erase_if or the it = erase(it) pattern, proving correct output.",
          ],
        },
        hint: {
          ar: "السلوك غير المعرف لا يعني انهيارًا حتميًا؛ قد يقرأ ذاكرة قديمة لم تُستبدل بعد فيبدو صحيحًا حتى يتغير الحجم أو التنفيذ.",
          en: "Undefined behavior does not mean certain crash; it may read old memory not yet reused and look correct until size or implementation changes.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <vector>
int main() {
  std::vector<int> v;
  v.reserve(1000);              // fix 1: no reallocation, refs stay valid
  v.push_back(42);
  const std::size_t index = 0;  // or store an index and re-derive
  for (int i = 0; i < 500; ++i) v.push_back(i);
  std::cout << "first=" << v[index] << '\\n';   // re-derived after mutation
  std::vector<int> nums{1, 2, 3, 4, 5, 6};
  std::erase_if(nums, [](int x) { return x % 2 == 0; });  // fix 2
  for (int x : nums) std::cout << x << ' ';
  std::cout << '\\n';
}`,
          explanation: {
            ar: "حجز مسبق يمنع إعادة التخصيص وفهرس يعاد اشتقاقه بعد التعديل، وحذف بأداة مكتبة لا تدير مكررات يدويًا؛ لا مرجع ولا مكرر مبطل يُلمس.",
            en: "Advance reserve prevents reallocation and an index is re-derived after mutation; erasure uses a library tool with no manual iterators; no invalidated handle is touched.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`vector` هو الافتراضي لتجاوره وذاكرة المعالج المؤقتة؛ استبدله بمتطلب واضح وقياس لا بحدس تعقيد نظري.",
      "مرتبة `map`/`set` للترتيب والمدى بضمان لوغاريتمي، ومجزأة `unordered_map` للبحث النقطي الكثيف بلا ترتيب مرور.",
      "إبطال المكررات والمراجع ثمن التعديل الخفي: إعادة تخصيص `vector` تبطل الكل، والحذف يبطل المحذوف وما بعده في المتسلسلات.",
      "احذف أثناء المرور بـ`it = erase(it)` أو `erase_if`، وافحص الخرائط بـ`contains` لا بـ`[]` الملوث.",
      "اسأل عن العملية المهيمنة والترتيب وثبات المراجع قبل تسمية الحاوية، واحجز بـ`reserve` حين تعرف الحجم.",
    ],
    takeawaysEn: [
      "vector is the default for contiguity and CPU cache; replace it on clear requirement and measurement, not theoretical complexity intuition.",
      "Ordered map/set for order and ranges with logarithmic guarantee; hashed unordered_map for dense point lookup with no traversal order.",
      "Iterator and reference invalidation is mutation's hidden price: vector reallocation invalidates everything; erasure invalidates the erased and beyond in sequences.",
      "Erase while iterating with it = erase(it) or erase_if, and test maps with contains, not polluting [].",
      "Ask about the dominant operation, ordering and reference stability before naming a container, and reserve when size is known.",
    ],
    glossary: [
      {
        term: "Contiguity",
        definition: {
          ar: "التجاور: عناصر متلاصقة في الذاكرة كـ`vector`، تُجلب معًا في خطوط الذاكرة المؤقتة فيكون المرور سريعًا جدًا.",
          en: "Contiguity: elements adjacent in memory as in vector, fetched together in cache lines so traversal is very fast.",
        },
      },
      {
        term: "Amortized complexity",
        definition: {
          ar: "التعقيد المستهلَك: كلفة متوسطة عبر سلسلة عمليات، كإضافة `vector` في النهاية `O(1)` رغم إعادة تخصيص نادرة مكلفة.",
          en: "Amortized complexity: average cost across a sequence of operations, like vector append O(1) despite rare expensive reallocation.",
        },
      },
      {
        term: "Iterator invalidation",
        definition: {
          ar: "إبطال المكرر: تعديل يجعل مكررًا أو مرجعًا أو مؤشرًا سابقًا غير صالح، واستخدامه سلوك غير معرّف دون تحذير ترجمة.",
          en: "Iterator invalidation: a mutation making a prior iterator, reference or pointer invalid; using it is undefined behavior with no compile warning.",
        },
      },
      {
        term: "Hash table",
        definition: {
          ar: "جدول تجزئة: بحث متوسط `O(1)` بدالة تجزئة للمفتاح، بلا ترتيب مرور وأسوأ حالة `O(n)` عند تصادمات سيئة.",
          en: "Hash table: average O(1) lookup via a key hash function, with no traversal order and O(n) worst case under bad collisions.",
        },
      },
      {
        term: "Capacity vs size",
        definition: {
          ar: "السعة ذاكرة محجوزة والحجم عدد عناصر فعلي؛ تجاوز السعة في `vector` يعيد التخصيص ويبطل كل المراجع والمكررات.",
          en: "Capacity is reserved memory and size the actual element count; exceeding capacity in vector reallocates and invalidates all references and iterators.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-stl-containers-demo.js
// Simulates vector growth/reallocation invalidation, map ordering,
// and hash-map point lookup. Run: node cpp-stl-containers-demo.js
function makeVector() {
  return {
    data: [], capacity: 0, generation: 0,
    reserve: function (n) { if (n > this.capacity) this.capacity = n; },
    push: function (x) {
      if (this.data.length === this.capacity) {
        this.capacity = this.capacity === 0 ? 1 : this.capacity * 2;
        this.generation++; // reallocation: old iterators invalidated
        console.log("reallocated, capacity=" + this.capacity +
                    ", generation=" + this.generation);
      }
      this.data.push(x);
    },
    iterator: function (i) {
      const gen = this.generation;
      const self = this;
      return { valid: function () { return gen === self.generation; },
               value: function () { return self.data[i]; } };
    },
  };
}
const v = makeVector();
v.push(10);
const it = v.iterator(0);
console.log("iterator valid before growth:", it.valid());
v.push(20); v.push(30); // forces reallocation
console.log("iterator valid after growth:", it.valid(),
            "(using it now would be undefined behavior in C++)");
const reserved = makeVector();
reserved.reserve(100);
const it2 = reserved.iterator(0);
for (let i = 0; i < 50; i++) reserved.push(i);
console.log("with reserve, iterator still valid:", it2.valid());
// map: ordered traversal. unordered_map: point lookup, no order.
const ordered = new Map([["cpp", 3], ["map", 1], ["stl", 2]]);
console.log("ordered keys:", Array.from(ordered.keys()).sort().join(","));
console.log("point lookup cpp:", ordered.get("cpp"),
            "| contains rust:", ordered.has("rust"));
console.log("rule: vector by default, map for order, hash for lookup");`,
    quiz: [
      {
        questionAr:
          "بيانات تُمرّ عليها كاملة مرارًا وتُضاف في النهاية وتُقرأ بالفهرس، بلا بحث بمفتاح. الحاوية الافتراضية الصحيحة؟",
        questionEn:
          "Data is fully traversed repeatedly, appended at the end, and read by index, with no key lookup. The correct default container?",
        optionsAr: [
          "`list` لأن إدخالها `O(1)` نظريًا",
          "`unordered_map` لأن بحثها `O(1)`",
          "`vector` لتجاوره وذاكرة المعالج المؤقتة ووصوله العشوائي وإضافته المستهلَكة",
          "`map` لأنها مرتبة دائمًا",
        ],
        optionsEn: [
          "list because its insertion is theoretically O(1)",
          "unordered_map because its lookup is O(1)",
          "vector for contiguity, CPU cache, random access and amortized append",
          "map because it is always ordered",
        ],
        answer: 2,
        explanationAr:
          "العملية المهيمنة مرور ووصول فهرسي، وهي قوة `vector` الفيزيائية. لا بحث بمفتاح فلا خريطة، ولا تعديل منتصف معروف فلا `list`.",
        explanationEn:
          "The dominant operations are traversal and index access, vector's physical strength. No key lookup means no map; no known-position middle edits means no list.",
      },
      {
        questionAr:
          "مرجع إلى `v[0]` أُخذ ثم نُفّذت إضافات تجاوزت سعة `vector`، ثم قُرئ المرجع وبدت القيمة صحيحة في الاختبار. الحكم؟",
        questionEn:
          "A reference to v[0] is taken, appends exceed the vector's capacity, then the reference is read and looks correct in the test. Verdict?",
        optionsAr: [
          "صحيح ما دامت القيمة ظهرت سليمة",
          "خطأ فقط إن انهار البرنامج",
          "صحيح لأن `vector` يحدّث المراجع تلقائيًا",
          "سلوك غير معرّف: إعادة التخصيص أبطلت المرجع، وصحته الظاهرة صدفة ذاكرة قديمة لم تُستبدل",
        ],
        optionsEn: [
          "Correct as long as the value appeared intact",
          "Wrong only if the program crashes",
          "Correct because vector updates references automatically",
          "Undefined behavior: reallocation invalidated the reference, and its apparent correctness is old memory not yet reused",
        ],
        answer: 3,
        explanationAr:
          "الإبطال لا يعني انهيارًا حتميًا بل فقدان أي ضمان. الحل `reserve` مسبق أو فهرس يعاد اشتقاقه بعد التعديل.",
        explanationEn:
          "Invalidation does not mean certain crash but loss of all guarantee. The fix is advance reserve or an index re-derived after mutation.",
      },
      {
        questionAr:
          "لوحة صدارة تحتاج مرورًا مرتبًا بالنقاط وعمليات مدى «من 50 إلى 80» وأقرب نتيجة لنقطة معينة. الاختيار؟",
        questionEn:
          "A leaderboard needs score-ordered traversal, range queries 'from 50 to 80', and nearest result to a given score. The choice?",
        optionsAr: [
          "`map` مرتبة: ترتيب ومدى و`lower_bound` بتعقيد لوغاريتمي مضمون",
          "`unordered_map`: بحثها النقطي أسرع متوسطًا",
          "`vector` غير مرتبة مع بحث خطي لكل سؤال",
          "`list` لأن حذفها عند مكرر `O(1)`",
        ],
        optionsEn: [
          "Ordered map: order, ranges and lower_bound with guaranteed logarithmic complexity",
          "unordered_map: its point lookup is faster on average",
          "Unsorted vector with linear search per query",
          "list because erasure at an iterator is O(1)",
        ],
        answer: 0,
        explanationAr:
          "الترتيب والمدى والأقرب عمليات شجرة مرتبة بامتياز؛ المجزأة لا تعرف ترتيبًا ولا مدى مهما سرعت بحثها النقطي.",
        explanationEn:
          "Order, ranges and nearest are ordered-tree operations par excellence; the hashed map knows no order or range however fast its point lookup.",
      },
      {
        questionAr:
          "ماذا يفعل `if (counts[word])` حين لا يوجد `word` في `unordered_map`؟",
        questionEn:
          "What does if (counts[word]) do when word is absent from an unordered_map?",
        optionsAr: [
          "يرمي استثناء غياب مفتاح",
          "يدخل `word` بقيمة افتراضية صفر فيلوّث الخريطة، ثم يقيّم الشرط خطأ",
          "يعيد `false` دون أي أثر جانبي",
          "خطأ ترجمة لأن المفتاح غير موجود",
        ],
        optionsEn: [
          "Throws a missing-key exception",
          "Inserts word with default value zero, polluting the map, then evaluates the condition false",
          "Returns false with no side effect",
          "A compile error because the key does not exist",
        ],
        answer: 1,
        explanationAr:
          "مشغل `[]` إدخال مقصود بطبيعته. الفحص الصحيح `contains` أو `find` دون أثر جانبي.",
        explanationEn:
          "operator[] is insertion by nature. The correct test is contains or find with no side effect.",
      },
    ],
  },
  {
    slug: "cpp-algorithms-lambdas",
    titleAr:
      "خوارزميات `STL` واللامدا: `sort` و`find` و`transform` و`accumulate` ونطاقات `C++20`",
    titleEn:
      "STL algorithms and lambdas: sort, find, transform, accumulate, and C++20 ranges",
    summaryAr:
      "الحاويات تخزّن البيانات والخوارزميات تعالجها، وفصل الاثنين بالمكررات هو فكرة `STL` الأصلية: خوارزمية واحدة تعمل على أي حاوية تمنح المكررات المناسبة. في هذا الدرس نستبدل الحلقات اليدوية المعرضة لأخطاء الحدود بخوارزميات مكتبة `<algorithm>` و`<numeric>`: فرز وبحث وتحويل وتجميع وتصفية، مع لامدا (`Lambda`) تلتقط سياقها بالنسخ أو المرجع وتعبّر عن الشرط في موضعه. نتعلم قراءة تعقيد كل خوارزمية ومتطلبات مكرراتها، وفخ المقارن (`Comparator`) الذي يخالف الترتيب الضعيف الصارم (`Strict Weak Ordering`) فينتج سلوكًا غير معرّف، والتقاط مرجع يتدلى بعد موت صاحبه. ونختم بنطاقات `C++20` (`Ranges`) وعروضها (`Views`) الكسولة القابلة للتركيب بأنبوب `|`، التي تجعل خطوط معالجة البيانات مقروءة كجملة واحدة دون نسخ وسيطة. وستستخدم هذه الأدوات في مشروع الوحدة لتصفية السجلات وعدّها وفرز تقريرها، فتتحول المعالجة من حلقات متشابكة إلى خطوط واضحة القصد قابلة للاختبار والمراجعة.",
    summaryEn:
      "Containers store data and algorithms process it; separating the two via iterators is STL's founding idea: one algorithm works on any container granting suitable iterators. In this lesson we replace hand-written loops prone to boundary bugs with <algorithm> and <numeric> library algorithms—sorting, searching, transforming, accumulating, filtering—with lambdas capturing context by copy or reference and expressing the predicate in place. We learn to read each algorithm's complexity and iterator requirements, the comparator trap violating strict weak ordering and producing undefined behavior, and reference captures dangling after their owner dies. We finish with C++20 ranges and their lazy, pipe-composable views, which make data-processing pipelines readable as one sentence without intermediate copies. You will use these tools in the unit project to filter, count and sort log reports, turning processing from tangled loops into clear, testable, reviewable pipelines whose intent a reader grasps at once.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/algorithm",
    prerequisitesAr: [
      "حاويات الدرس السابق ومكرراتها وقواعد إبطالها، خصوصًا `vector` ومرور `begin`/`end`.",
      "دوال عادية وتمريرها، وفكرة شرط (`Predicate`) يعيد `bool` لكل عنصر.",
      "الملكية والعمر من درس المؤشرات الذكية: اللامدا الملتقطة بمرجع تراقب ولا تملك، كالمؤشر الخام تمامًا.",
    ],
    prerequisitesEn: [
      "The previous lesson's containers, iterators and invalidation rules, especially vector and begin/end traversal.",
      "Ordinary functions and passing them, and the idea of a predicate returning bool per element.",
      "Ownership and lifetime from the smart-pointers lesson: a reference-capturing lambda observes and does not own, exactly like a raw pointer.",
    ],
    objectivesAr: [
      "استبدال حلقات يدوية بخوارزميات `sort` و`find_if` و`transform` و`accumulate` و`count_if` بتعقيد معلوم.",
      "كتابة لامدا بالتقاط صحيح: نسخ للقيم الصغيرة المستقلة ومرجع لما يجب أن يعيش أطول من اللامدا حتميًا.",
      "كتابة مقارن فرز يحقق الترتيب الضعيف الصارم وتجنب `<=` والمقارنات غير المتعدية المسببة لسلوك غير معرّف.",
      "التمييز بين خوارزميات تعدّل في المكان وأخرى تنسخ إلى وجهة، وحجز وجهة `transform` قبل الكتابة فيها.",
      "تركيب خط معالجة بعروض نطاقات `C++20` الكسولة وفهم متى تُقيَّم ومتى تحتاج تجسيدًا في حاوية.",
    ],
    objectivesEn: [
      "Replace hand loops with sort, find_if, transform, accumulate and count_if algorithms of known complexity.",
      "Write lambdas with correct capture: copy for small independent values, reference only for what provably outlives the lambda.",
      "Write a sort comparator satisfying strict weak ordering, avoiding <= and non-transitive comparisons causing undefined behavior.",
      "Distinguish in-place algorithms from copying-to-destination ones, and size a transform destination before writing into it.",
      "Compose a pipeline with lazy C++20 range views and understand when they evaluate and when materialization into a container is needed.",
    ],
    explanationAr: [
      "فكرة `STL` التأسيسية فصل الخوارزمية عن الحاوية بالمكررات: `std::sort` لا يعرف `vector` بل زوج مكررات وصول عشوائي، فيعمل على `vector` و`deque` و`array` ومصفوفة خام سواء. ثمن هذا العموم أن الخوارزمية لا تستطيع تغيير حجم الحاوية؛ هي تعيد ترتيب عناصر وتكتب فوقها وتعيد مكررات، والحذف الفعلي خطوة حاوية لاحقة كما في نمط `erase-remove`. مكسبه أن كل خوارزمية مختبرة ومحسّنة وذات تعقيد موثّق: `sort` بتعقيد `O(n log n)` و`find` خطي و`binary_search` لوغاريتمي على مدى مرتب و`accumulate` خطي. حين تكتب حلقة يدوية للبحث أو العدّ أو التحويل فأنت تعيد اختراع خوارزمية موجودة وتخفي قصدك عن القارئ؛ اسم الخوارزمية وثيقة نية: `count_if` يقول ماذا، والحلقة تقول كيف وتترك لماذا للتخمين.",
      "اللامدا دالة مجهولة في موضع الاستخدام تلتقط متغيرات محيطها: `[threshold](int x) { return x > threshold; }`. الالتقاط بالنسخ `[threshold]` أو `[=]` ينسخ القيمة داخل كائن اللامدا فتعيش مستقلة آمنة، والالتقاط بالمرجع `[&threshold]` أو `[&]` يراقب الأصل فترى تعديلاته وتتدلى إن مات قبل استدعائها. القاعدة: التقط بالنسخ افتراضيًا خصوصًا إن خزّنت اللامدا أو مرّرتها لعمل غير متزامن، والتقط بالمرجع فقط لاستخدام فوري داخل النطاق نفسه حيث العمر مضمون بصريًا. و`mutable` تسمح بتعديل الملتقط بالنسخ داخل اللامدا كعدّاد خاص، ومعاملات `auto` تجعلها قالبية عامة منذ `C++14`. اللامدا كائن صنف مولّد له عامل نداء، فيمكن تخزينها وتمريرها وإرجاعها كأي قيمة، ونوعها فريد لكل تعبير فلا تُسمّى إلا بـ`auto` أو `std::function` بكلفة إحالة افتراضية.",
      "المقارن (`Comparator`) أخطر معامل في المكتبة: عقد رياضي اسمه الترتيب الضعيف الصارم (`Strict Weak Ordering`) يفرض أن `comp(a,a)` خطأ دائمًا، وأن العلاقة متعدية، وأن التكافؤ متعدٍّ. كتابة `return a.score <= b.score;` تنتهك الشرط الأول لأن العنصر يصبح أصغر من نفسه، فينتج سلوك غير معرّف قد يكون فرزًا خاطئًا أو انهيارًا أو تجاوز ذاكرة بحسب التنفيذ والبيانات. المقارن الصحيح يجيب سؤالًا واحدًا: هل `a` يسبق `b` حتمًا؟ بـ`<` صارمة، وعند تساوي المفتاح الأول انتقل لمفتاح ثانٍ حاسم كالاسم أو المعرّف لثبات الناتج. واحذر مقارنات الأعداد العشرية بـ`NaN` فهي تكسر التعدي، ومقارنًا يعتمد على حالة متغيرة أثناء الفرز. و`stable_sort` يحفظ ترتيب المتكافئين الأصلي بكلفة إضافية حين يهم، بينما `sort` لا يعد بذلك.",
      "نطاقات `C++20` (`Ranges`) تنقل الخوارزميات من أزواج مكررات إلى مدى كامل: `std::ranges::sort(v)` بدل `sort(v.begin(), v.end())`، مع فحص قيود وقت الترجمة يمنع تمرير مدى غير مناسب برسالة أوضح. والعروض (`Views`) في `std::views` خطوط كسولة قابلة للتركيب: `v | views::filter(pred) | views::transform(f) | views::take(5)` لا ينسخ ولا يعالج شيئًا عند التركيب، بل يقيّم عنصرًا عنصرًا عند المرور، فيتوقف `take` مبكرًا ولا تُحسب بقية العناصر. الكسل قوة وخطر معًا: عرض على حاوية ماتت يتدلى كمرجع، ومرور مزدوج يعيد الحساب، وتعديل المصدر أثناء المرور إبطال كالمعتاد. حين تحتاج الناتج مرارًا أو مرتبًا أو مخزّنًا جسّده في حاوية بحلقة أو `ranges::to` منذ `C++23`. اكتب خطوط المعالجة عروضًا مقروءة، وجسّد عند حدود التخزين والعمر.",
    ],
    explanationEn: [
      "STL's founding idea separates algorithm from container via iterators: std::sort knows no vector, only a pair of random-access iterators, so it works on vector, deque, array and raw arrays alike. The price of this generality is that an algorithm cannot change a container's size; it rearranges elements, writes over them and returns iterators, with actual erasure a later container step as in erase-remove. The gain is every algorithm tested, optimized, and documented in complexity: sort O(n log n), find linear, binary_search logarithmic on a sorted range, accumulate linear. Writing a hand loop to search, count or transform reinvents an existing algorithm and hides intent from the reader; the algorithm's name documents what, while a loop says how and leaves why to guessing.",
      "A lambda is an anonymous function at the use site capturing its surrounding variables: [threshold](int x) { return x > threshold; }. Capture by copy, [threshold] or [=], copies the value into the lambda object so it lives independently and safely; capture by reference, [&threshold] or [&], observes the original, seeing its mutations and dangling if it dies before invocation. The rule: capture by copy by default, especially if storing the lambda or passing it to asynchronous work; capture by reference only for immediate use within the same scope where lifetime is visually guaranteed. mutable permits modifying copy-captured state inside the lambda, like a private counter, and auto parameters make it generic since C++14. A lambda is a generated class object with a call operator, so it can be stored, passed and returned like any value; its type is unique per expression, nameable only via auto or std::function at virtual-dispatch cost.",
      "The comparator is the library's most dangerous parameter: a mathematical contract called strict weak ordering requiring comp(a,a) always false, the relation transitive, and equivalence transitive. Writing return a.score <= b.score; violates the first condition because an element becomes less than itself, producing undefined behavior that may be wrong sorting, a crash, or memory overrun depending on implementation and data. A correct comparator answers one question: does a strictly precede b? With strict <, and on first-key ties moving to a decisive second key like name or id for stable output. Beware floating-point comparisons with NaN breaking transitivity, and comparators depending on state mutating during the sort. stable_sort preserves original order of equivalents at extra cost when it matters; sort promises no such thing.",
      "C++20 ranges move algorithms from iterator pairs to whole ranges: std::ranges::sort(v) instead of sort(v.begin(), v.end()), with compile-time constraint checking rejecting unsuitable ranges with clearer messages. Views in std::views are lazy composable pipelines: v | views::filter(pred) | views::transform(f) | views::take(5) copies and processes nothing at composition, evaluating element by element on traversal, so take stops early and remaining elements are never computed. Laziness is power and danger together: a view over a dead container dangles like a reference, double traversal recomputes, and mutating the source during traversal invalidates as usual. When you need the result repeatedly, sorted, or stored, materialize it into a container with a loop or ranges::to since C++23. Write processing pipelines as readable views, and materialize at storage and lifetime boundaries.",
    ],
    sections: [
      {
        title: {
          ar: "الأساسيات: فرز وبحث وتحويل وتجميع بلا حلقات يدوية",
          en: "The essentials: sort, search, transform and accumulate without hand loops",
        },
        paragraphs: {
          ar: [
            "لاحظ أن كل عملية في المثال اسمها يشرحها: فرز بمقارن، بحث بشرط يعيد مكررًا يُفحص ضد `end`، تحويل إلى وجهة محجوزة الحجم مسبقًا، تجميع بقيمة ابتدائية تحدد نوع المجموع. فخ `transform` الشهير الكتابة في وجهة فارغة بمكرر بدايتها دون حجز، وهو تجاوز ذاكرة؛ إما وجهة بحجم المصدر أو `back_inserter` يدفع عناصر جديدة. وفخ `accumulate` أن القيمة الابتدائية `0` تجعل المجموع `int` فيفيض مع قيم كبيرة أو يقتطع كسورًا عشرية؛ ابدأ بـ`0.0` أو `0LL` بحسب النوع المقصود. و`find_if` يعيد أول مطابق فقط، بينما `count_if` يعدّ الكل و`any_of`/`all_of`/`none_of` تجيب أسئلة منطقية بتوقف مبكر.",
            "اختر الخوارزمية بتعقيدها لا بألفتها: بحث خطي في بيانات غير مرتبة صغيرة مقبول، لكن بحثًا متكررًا في بيانات كبيرة يستدعي فرزًا مرة و`binary_search` أو `lower_bound` لوغاريتميًا كل مرة، أو حاوية ترابطية من الدرس السابق. و`partial_sort` أو `nth_element` حين تحتاج أعلى عناصر قليلة فقط دون فرز كامل، و`min_element`/`max_element` لطرف واحد بمرور خطي. قراءة وثيقة كل خوارزمية في `cppreference` عادة مهنية: متطلبات المكرر والتعقيد وضمانات الاستثناء والإبطال كلها هناك، وأسماء الخوارزميات قاموس يجب أن يسكن ذهنك بدل إعادة اختراع حلقاته.",
          ],
          en: [
            "Notice every operation in the example is explained by its name: sort with a comparator, search by predicate returning an iterator checked against end, transform into a pre-sized destination, accumulate with an initial value fixing the sum's type. The famous transform trap is writing into an empty destination via its begin iterator without sizing—memory overrun; either size the destination like the source or use back_inserter pushing new elements. The accumulate trap is initial value 0 making the sum int, overflowing with large values or truncating fractions; start with 0.0 or 0LL per intended type. find_if returns only the first match, while count_if counts all and any_of/all_of/none_of answer logical questions with early exit.",
            "Choose algorithms by complexity, not familiarity: linear search in small unsorted data is fine, but repeated search in large data calls for sorting once plus logarithmic binary_search or lower_bound each time, or an associative container from the previous lesson. partial_sort or nth_element serve when only a few top elements are needed without full sorting, and min_element/max_element one extreme in a linear pass. Reading each algorithm's cppreference documentation is a professional habit: iterator requirements, complexity, exception and invalidation guarantees are all there, and algorithm names are a vocabulary to inhabit your mind instead of reinventing their loops.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
struct Student { std::string name; int score; };
int main() {
  std::vector<Student> cls{{"sara", 90}, {"nour", 55}, {"sanad", 75}};
  std::ranges::sort(cls, [](const Student& a, const Student& b) {
    return a.score > b.score;              // strict: never <= or >=
  });
  auto it = std::ranges::find_if(cls, [](const Student& s) {
    return s.score < 60;
  });
  if (it != cls.end()) std::cout << "needs help: " << it->name << '\\n';
  std::vector<std::string> names(cls.size());   // destination pre-sized
  std::ranges::transform(cls, names.begin(),
                         [](const Student& s) { return s.name; });
  int total = std::accumulate(cls.begin(), cls.end(), 0,
      [](int sum, const Student& s) { return sum + s.score; });
  std::cout << "top=" << names[0] << " total=" << total << '\\n';
}`,
          explanation: {
            ar: "فرز تنازلي بمقارن صارم، وبحث شرطي يفحص `end`، وتحويل لوجهة محجوزة، وتجميع بقيمة ابتدائية صحيحة النوع؛ لا حلقة يدوية واحدة.",
            en: "Descending sort with a strict comparator, predicate search checking end, transform into a sized destination, and accumulation with a correctly typed initial value; not one hand loop.",
          },
          expectedOutput: "needs help: nour\ntop=sara total=220",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وجهة `transform` يجب أن تتسع أو تدفع",
            en: "Warning: a transform destination must be sized or push",
          },
          body: {
            ar: "الخوارزمية تكتب عبر المكرر ولا تعرف حجم الحاوية؛ وجهة فارغة بمكرر بداية تجاوز ذاكرة. احجز الحجم مسبقًا أو استخدم `std::back_inserter`.",
            en: "The algorithm writes through the iterator and knows no container size; an empty destination via its begin iterator is memory overrun. Pre-size it or use std::back_inserter.",
          },
        },
      },
      {
        title: {
          ar: "الالتقاط والمقارن: فخان صامتان",
          en: "Capture and comparator: two silent traps",
        },
        paragraphs: {
          ar: [
            "الالتقاط بالمرجع في لامدا مخزّنة أو معادة هو مؤشر خام متخفٍّ: دالة تعيد لامدا تلتقط معاملها المحلي بالمرجع تعيد قنبلة متدلية تنفجر عند أول استدعاء بعد موت الإطار. التقط بالنسخ كل ما تحتاجه اللامدا لتعيش مستقلة، وخصوصًا عند التخزين في حاوية أو التمرير لخيط أو رد نداء (`Callback`) لاحق. والالتقاط الشامل `[&]` في كود طويل يخفي أي المتغيرات تعتمد عليها اللامدا وأعمارها؛ سمِّ الملتقطات صراحة في المراجعات الجادة. وانتبه أن التقاط `this` في عضو صنف يلتقط المؤشر لا الكائن، فلامدا مخزّنة تعيش بعد موت الكائن تتدلى رغم أن الالتقاط بدا بالنسخ؛ التقط نسخة من البيانات اللازمة أو `shared_ptr` للكائن إن كان مشترك الملكية قصدًا.",
            "المقارن الصحيح عقد رياضي: صارم ومتعدٍّ ومتسق طوال الفرز. اختبر مقارنك بثلاثة أسئلة: هل `comp(x,x)` خطأ دائمًا؟ هل إن سبق أ ب وسبق ب ج سبق أ ج حتمًا؟ هل التكافؤ عند تساوي المفاتيح متعدٍّ؟ مقارن يقرأ ساعة أو عشوائية أو حالة متغيرة يكسر الاتساق، ومقارن أعداد عشرية مع `NaN` يكسر التعدي لأن كل مقارنات `NaN` خطأ. عند تساوي المفتاح الأول أضف مفتاحًا ثانيًا حاسمًا بدل إعادة `false` للاتجاهين بلا تمييز إن كان ثبات الناتج يهم اختباراتك. وتذكّر أن الفرز بمقارن معيب سلوك غير معرّف لا مجرد ترتيب خاطئ؛ قد يتجاوز حدود الذاكرة في تنفيذات حقيقية، فهو خطأ أمني لا تجميلي.",
          ],
          en: [
            "Reference capture in a stored or returned lambda is a disguised raw pointer: a function returning a lambda capturing its local parameter by reference returns a dangling bomb exploding at first call after the frame dies. Capture by copy everything the lambda needs to live independently, especially when storing in a container or passing to a thread or later callback. Blanket [&] capture in long code hides which variables the lambda depends on and their lifetimes; name captures explicitly in serious review. Mind that capturing this in a class member captures the pointer, not the object, so a stored lambda outliving the object dangles though capture looked by copy; capture copies of needed data, or a shared_ptr to the object if co-ownership is intended.",
            "A correct comparator is a mathematical contract: strict, transitive, and consistent throughout the sort. Test yours with three questions: is comp(x,x) always false? If a precedes b and b precedes c, does a necessarily precede c? Is equivalence on key ties transitive? A comparator reading a clock, randomness, or mutating state breaks consistency, and floating-point comparison with NaN breaks transitivity because all NaN comparisons are false. On first-key ties add a decisive second key instead of returning false both ways indistinguishably if output stability matters to your tests. Remember sorting with a defective comparator is undefined behavior, not merely wrong order; it can overrun memory in real implementations, making it a security bug, not a cosmetic one.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>
struct Student { std::string name; int score; };
// Returns a lambda that owns its threshold by copy: safe to store.
std::function<bool(const Student&)> atLeast(int threshold) {
  return [threshold](const Student& s) { return s.score >= threshold; };
}
int main() {
  std::vector<Student> cls{{"sara", 90}, {"nour", 90}, {"sanad", 75}};
  auto passing = atLeast(80);              // threshold copied, lives inside
  std::cout << "passing: "
            << std::ranges::count_if(cls, passing) << '\\n';
  std::ranges::sort(cls, [](const Student& a, const Student& b) {
    if (a.score != b.score) return a.score > b.score;  // strict primary
    return a.name < b.name;                            // decisive tie-break
  });
  for (const auto& s : cls) std::cout << s.name << ':' << s.score << ' ';
  std::cout << '\\n';
}`,
          explanation: {
            ar: "لامدا معادة تلتقط عتبتها بالنسخ فتعيش آمنة بعد موت إطار منشئها، ومقارن صارم بمفتاح ثانٍ حاسم عند تساوي النقاط.",
            en: "A returned lambda captures its threshold by copy, living safely after its creator frame dies, and a strict comparator with a decisive second key on score ties.",
          },
          expectedOutput: `passing: 2
nour:90 sara:90 sanad:75 `,
        },
        table: {
          title: {
            ar: "جدول قرار: أي خوارزمية لأي قصد؟",
            en: "Decision table: which algorithm for which intent?",
          },
          headers: {
            ar: ["القصد", "الخوارزمية", "التعقيد", "تنبيه"],
            en: ["Intent", "Algorithm", "Complexity", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب كامل",
                "`sort` / `stable_sort`",
                "`O(n log n)`",
                "مقارن صارم؛ الثبات عند الحاجة فقط",
              ],
              cellsEn: [
                "Full ordering",
                "sort / stable_sort",
                "O(n log n)",
                "Strict comparator; stability only when needed",
              ],
            },
            {
              cellsAr: [
                "أول مطابق أو عدّ مطابقين",
                "`find_if` / `count_if`",
                "`O(n)`، بحث يتوقف مبكرًا",
                "افحص المكرر ضد `end` دائمًا",
              ],
              cellsEn: [
                "First match or count matches",
                "find_if / count_if",
                "O(n), search exits early",
                "Always check the iterator against end",
              ],
            },
            {
              cellsAr: [
                "تحويل كل عنصر لقيمة جديدة",
                "`transform`",
                "`O(n)`",
                "وجهة محجوزة أو `back_inserter`",
              ],
              cellsEn: [
                "Map each element to a new value",
                "transform",
                "O(n)",
                "Sized destination or back_inserter",
              ],
            },
            {
              cellsAr: [
                "طيّ الكل في قيمة واحدة",
                "`accumulate` / `reduce`",
                "`O(n)`",
                "نوع القيمة الابتدائية يحدد نوع المجموع",
              ],
              cellsEn: [
                "Fold all into one value",
                "accumulate / reduce",
                "O(n)",
                "Initial value type fixes the sum type",
              ],
            },
            {
              cellsAr: [
                "بحث متكرر في بيانات مرتبة",
                "`binary_search` / `lower_bound`",
                "`O(log n)`",
                "المدى يجب أن يكون مرتبًا بالمقارن نفسه",
              ],
              cellsEn: [
                "Repeated search in sorted data",
                "binary_search / lower_bound",
                "O(log n)",
                "Range must be sorted by the same comparator",
              ],
            },
            {
              cellsAr: [
                "أعلى عناصر قليلة فقط",
                "`partial_sort` / `nth_element`",
                "أقل من فرز كامل",
                "ما بعد الحد غير مرتب ولا يهم",
              ],
              cellsEn: [
                "Only a few top elements",
                "partial_sort / nth_element",
                "Less than full sort",
                "Beyond the cut is unordered, irrelevant",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: مقارن معيب سلوك غير معرّف لا ترتيب خاطئ",
            en: "Security: a defective comparator is undefined behavior, not wrong order",
          },
          body: {
            ar: "`<=` في مقارن أو علاقة غير متعدية قد تجعل تنفيذ الفرز يتجاوز حدود الذاكرة. عامل عقد الترتيب الضعيف الصارم كعقد أمني، وراجع كل مقارن بأسئلة الصرامة والتعدي والتكافؤ.",
            en: "<= in a comparator or a non-transitive relation can make sort implementations overrun memory bounds. Treat the strict weak ordering contract as a security contract, reviewing every comparator for strictness, transitivity and equivalence.",
          },
        },
      },
      {
        title: {
          ar: "عروض النطاقات: خطوط معالجة كسولة مقروءة",
          en: "Range views: readable lazy processing pipelines",
        },
        paragraphs: {
          ar: [
            "خط العروض يقرأ كجملة: خذ الطلاب، صفِّ الناجحين، حوّل إلى أسماء، خذ أول ثلاثة. لا نسخ وسيطة ولا حلقات ولا متغيرات مؤقتة، والتقييم كسول عنصرًا عنصرًا عند المرور، فـ`take(3)` يوقف العمل بعد ثالث ناتج حتى لو كان المصدر مليونًا. قارن بنسخ متسلسلة بحاويات وسيطة تخصّص وتنسخ في كل مرحلة. العروض تتألق في التحويلات والتصفيات والتقطيع (`take`/`drop`) والفهرسة (`enumerate` منذ `C++23`) والربط (`zip`)، وتجعل قصد المعالجة ظاهرًا في سطر واحد يراجعه القارئ دفعة واحدة بدل تتبع حلقة بمتغيرات حالة.",
            "لكن الكسل يعني أن العرض وصفة لا ناتج: مرور ثانٍ يعيد الحساب كله، ومصدر مات أو تغيّر حجمه يبطل العرض، وشرط مكلف يعاد تقييمه عند كل مرور. جسّد في حاوية حين تحتاج الناتج مرارًا أو مرتبًا أو مستقل العمر عن المصدر، واترك العرض حين تمر مرة واحدة فورية. وانتبه أن بعض العروض تحتاج مكررات أمامية فلا تعمل على مدى إدخال أحادي المرور، وأن تركيب عروض كثيرة قد ينتج رسائل خطأ قالبية طويلة عند كسر قيد؛ اقرأ أول سطر خطأ وحدد القيد المخالف. القاعدة: عروض للمعالجة العابرة، وحاويات للملكية والتخزين، وحدّ واضح بينهما في كودك.",
          ],
          en: [
            "A view pipeline reads as a sentence: take students, filter passing, transform to names, take first three. No intermediate copies, loops, or temporary variables, and evaluation is lazy element by element on traversal, so take(3) stops work after the third result even if the source is a million. Compare chained copies through intermediate containers allocating and copying at each stage. Views shine at transforms, filters, slicing (take/drop), indexing (enumerate since C++23) and zipping, making processing intent visible in one line a reader reviews at once instead of tracing a loop with state variables.",
            "But laziness means a view is a recipe, not a result: a second traversal recomputes everything, a source that died or changed size invalidates the view, and an expensive predicate re-evaluates per traversal. Materialize into a container when you need the result repeatedly, sorted, or lifetime-independent of the source; leave it a view for one immediate pass. Mind that some views need forward iterators and fail on single-pass input ranges, and composing many views can yield long template error messages when a constraint breaks; read the first error line and identify the violated constraint. The rule: views for transient processing, containers for ownership and storage, with a clear boundary between them in your code.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <ranges>
#include <string>
#include <vector>
struct Student { std::string name; int score; };
int main() {
  std::vector<Student> cls{{"sara", 90}, {"nour", 55},
                           {"sanad", 75}, {"omar", 95}, {"laila", 88}};
  // Lazy pipeline: nothing computed until traversal, take stops early.
  auto topNames = cls
      | std::views::filter([](const Student& s) { return s.score >= 80; })
      | std::views::transform([](const Student& s) { return s.name; })
      | std::views::take(2);
  for (const auto& name : topNames) std::cout << name << ' ';
  std::cout << '\\n';
  // Materialize when the result must outlive or be reused.
  std::vector<std::string> stored;
  for (const auto& s : cls | std::views::filter(
           [](const Student& s) { return s.score >= 80; }))
    stored.push_back(s.name);
  std::cout << "stored passing: " << stored.size() << '\\n';
}`,
          explanation: {
            ar: "خط كسول يصفّي ويحوّل ويأخذ أول اثنين دون نسخ وسيطة، وتجسيد صريح في حاوية حين يجب أن يعيش الناتج مستقلًا.",
            en: "A lazy pipeline filters, transforms and takes two with no intermediate copies, plus explicit materialization into a container when the result must live independently.",
          },
          expectedOutput: "sara omar \nstored passing: 3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العرض وصفة لا ناتج",
            en: "Note: a view is a recipe, not a result",
          },
          body: {
            ar: "كل مرور على عرض يعيد تنفيذ خطه، ومصدره يجب أن يبقى حيًا ثابتًا طوال المرور. إن احتجت الناتج مرتين أو بعد موت المصدر فجسّده في حاوية فورًا.",
            en: "Every traversal of a view re-executes its pipeline, and its source must stay alive and stable throughout. If you need the result twice or after the source dies, materialize it into a container immediately.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "مقارن بـ`<=` أو علاقة غير متعدية",
          en: "A comparator using <= or a non-transitive relation",
        },
        body: {
          ar: "ينتهك الترتيب الضعيف الصارم فيصبح الفرز سلوكًا غير معرّف قد يتجاوز الذاكرة. المقارن يجيب «هل يسبق حتمًا؟» بـ`<` صارمة ومفتاح ثانٍ حاسم عند التساوي.",
          en: "It violates strict weak ordering, making sort undefined behavior that may overrun memory. A comparator answers 'does it strictly precede?' with strict < and a decisive second key on ties.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التقاط بالمرجع في لامدا مخزّنة أو معادة",
          en: "Reference capture in a stored or returned lambda",
        },
        body: {
          ar: "المرجع الملتقط يتدلى بموت صاحبه، والانفجار عند استدعاء لاحق بعيد عن موضع الخطأ. التقط بالنسخ ما تحتاجه اللامدا لتعيش مستقلة، وسمِّ الملتقطات صراحة.",
          en: "The captured reference dangles when its owner dies, exploding at a later call far from the bug site. Capture by copy what the lambda needs to live independently, and name captures explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الكتابة في وجهة `transform` غير محجوزة",
          en: "Writing into an unsized transform destination",
        },
        body: {
          ar: "الخوارزمية تكتب عبر مكرر ولا توسّع الحاوية؛ وجهة فارغة تجاوز ذاكرة صامت. احجز الحجم أو استخدم `back_inserter`، وراجع نوع قيمة `accumulate` الابتدائية بالمثل.",
          en: "The algorithm writes through an iterator and does not grow the container; an empty destination is silent memory overrun. Size it or use back_inserter, and likewise check accumulate's initial value type.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقرير مبيعات بخوارزميات وعروض",
          en: "Exercise 1: a sales report with algorithms and views",
        },
        prompt: {
          ar: "من قائمة طلبات فيها منتج وكمية وسعر، احسب إجمالي الإيراد، وعدّ الطلبات فوق عتبة، واستخرج أسماء منتجات الطلبات الكبيرة مرتبة تنازليًا بالإيراد، دون أي حلقة يدوية إلا للعرض أو التجسيد.",
          en: "From a list of orders with product, quantity and price, compute total revenue, count orders above a threshold, and extract product names of large orders sorted descending by revenue, with no hand loops except display or materialization.",
        },
        requirements: {
          ar: [
            "`accumulate` بقيمة ابتدائية عشرية صحيحة النوع لإجمالي الإيراد.",
            "`count_if` بلامدا تلتقط العتبة بالنسخ.",
            "خط عروض تصفية وتحويل يجسَّد في حاوية ثم يُفرز بمقارن صارم أو يُفرز المصدر قبل الخط بتبرير.",
          ],
          en: [
            "accumulate with a correctly typed floating initial value for total revenue.",
            "count_if with a lambda capturing the threshold by copy.",
            "A filter-transform view pipeline materialized into a container then sorted with a strict comparator, or the source sorted before the pipeline with justification.",
          ],
        },
        hint: {
          ar: "الفرز يحتاج حاوية مادية قابلة لإعادة الترتيب؛ العرض الكسول وحده لا يُفرز في مكانه، فجسّد ثم افرز أو افرز المصدر أولًا.",
          en: "Sorting needs a material container that can be rearranged; a lazy view alone does not sort in place, so materialize then sort, or sort the source first.",
        },
        solution: {
          language: "cpp",
          code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>
struct Order { std::string product; int qty; double price; };
int main() {
  std::vector<Order> orders{{"book", 2, 30.0}, {"pen", 10, 2.0},
                            {"desk", 1, 120.0}, {"lamp", 3, 25.0}};
  double revenue = std::accumulate(orders.begin(), orders.end(), 0.0,
      [](double sum, const Order& o) { return sum + o.qty * o.price; });
  const double threshold = 50.0;
  auto big = std::ranges::count_if(orders, [threshold](const Order& o) {
    return o.qty * o.price > threshold;
  });
  std::vector<Order> large;
  for (const auto& o : orders | std::views::filter(
           [threshold](const Order& o) { return o.qty * o.price > threshold; }))
    large.push_back(o);
  std::ranges::sort(large, [](const Order& a, const Order& b) {
    return a.qty * a.price > b.qty * b.price;
  });
  std::cout << "revenue=" << revenue << " big=" << big << '\\n';
  for (const auto& o : large) std::cout << o.product << ' ';
  std::cout << '\\n';
}`,
          explanation: {
            ar: "تجميع عشري صحيح النوع، وعدّ بعتبة ملتقطة بالنسخ، وعرض تصفية يجسَّد ثم يُفرز بمقارن صارم؛ كل قصد له خوارزميته المسماة.",
            en: "Correctly typed floating accumulation, counting with a copy-captured threshold, and a filter view materialized then sorted with a strict comparator; every intent has its named algorithm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح مقارنًا والتقاطًا معيبين",
          en: "Exercise 2: fix a defective comparator and capture",
        },
        prompt: {
          ar: "كود يفرز طلابًا بمقارن يعيد `a.score <= b.score`، ودالة تعيد لامدا تلتقط معاملها المحلي بالمرجع ثم تُستدعى بعد خروج الدالة. اشرح خطر كل منهما بدقة وأصلحهما مع إثبات ناتج صحيح وثابت.",
          en: "Code sorts students with a comparator returning a.score <= b.score, and a function returns a lambda capturing its local parameter by reference, called after the function exits. Explain each danger precisely and fix both, proving correct stable output.",
        },
        requirements: {
          ar: [
            "تفسير انتهاك الترتيب الضعيف الصارم ولماذا الناتج سلوك غير معرّف لا ترتيب خاطئ فقط.",
            "مقارن مصحح صارم بمفتاح ثانٍ عند تساوي النقاط.",
            "التقاط بالنسخ يجعل اللامدا المعادة آمنة بعد موت إطار منشئها، مع اختبار استدعاء لاحق.",
          ],
          en: [
            "Explanation of the strict weak ordering violation and why the result is undefined behavior, not merely wrong order.",
            "A corrected strict comparator with a second key on score ties.",
            "Capture by copy making the returned lambda safe after its creator frame dies, with a later-call test.",
          ],
        },
        hint: {
          ar: "اسأل المقارن عن العنصر مع نفسه: `comp(x,x)` يجب أن يكون خطأ دائمًا، و`<=` يجعله صوابًا فينهار العقد كله من أول سؤال.",
          en: "Ask the comparator about an element against itself: comp(x,x) must always be false, and <= makes it true, collapsing the whole contract at the first question.",
        },
        solution: {
          language: "cpp",
          code: `#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>
struct Student { std::string name; int score; };
std::function<bool(const Student&)> atLeast(int threshold) {
  return [threshold](const Student& s) {  // by copy: no dangling
    return s.score >= threshold;
  };
}
int main() {
  std::vector<Student> cls{{"nour", 90}, {"sara", 90}, {"sanad", 70}};
  std::ranges::sort(cls, [](const Student& a, const Student& b) {
    if (a.score != b.score) return a.score > b.score;  // strict
    return a.name < b.name;                            // tie-break
  });
  auto passing = atLeast(80);
  for (const auto& s : cls)
    std::cout << s.name << (passing(s) ? " pass " : " fail ");
  std::cout << '\\n';
}`,
          explanation: {
            ar: "مقارن صارم لا يجعل العنصر أصغر من نفسه ومفتاح ثانٍ يثبّت الناتج، والتقاط بالنسخ يحرر اللامدا من عمر إطار منشئها.",
            en: "A strict comparator never making an element less than itself with a second key stabilizing output, and copy capture freeing the lambda from its creator frame's lifetime.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اسم الخوارزمية وثيقة نية وتعقيد موثّق؛ الحلقة اليدوية للبحث والعدّ والتحويل إعادة اختراع تخفي القصد.",
      "التقط بالنسخ افتراضيًا في اللامدا، وبالمرجع فقط لاستخدام فوري مضمون العمر داخل النطاق نفسه.",
      "المقارن عقد ترتيب ضعيف صارم: `comp(x,x)` خطأ دائمًا وتعدٍّ كامل، و`<=` سلوك غير معرّف قد يتجاوز الذاكرة.",
      "وجهة `transform` تُحجز أو تدفع بـ`back_inserter`، ونوع قيمة `accumulate` الابتدائية يحدد نوع المجموع.",
      "عروض النطاقات خطوط كسولة مقروءة للمعالجة العابرة، وتجسَّد في حاوية عند التكرار أو الفرز أو استقلال العمر.",
    ],
    takeawaysEn: [
      "An algorithm's name documents intent with documented complexity; a hand loop for search, count or transform reinvents and hides intent.",
      "Capture by copy by default in lambdas; by reference only for immediate use with guaranteed lifetime inside the same scope.",
      "A comparator is a strict weak ordering contract: comp(x,x) always false and fully transitive; <= is undefined behavior that may overrun memory.",
      "A transform destination is sized or pushes via back_inserter, and accumulate's initial value type fixes the sum type.",
      "Range views are readable lazy pipelines for transient processing, materialized into a container for reuse, sorting, or lifetime independence.",
    ],
    glossary: [
      {
        term: "Predicate",
        definition: {
          ar: "شرط: دالة أو لامدا تعيد `bool` لكل عنصر، تقود خوارزميات البحث والعدّ والتصفية دون تعديل العناصر.",
          en: "Predicate: a function or lambda returning bool per element, driving search, count and filter algorithms without mutating elements.",
        },
      },
      {
        term: "Lambda capture",
        definition: {
          ar: "التقاط اللامدا: نسخ متغيرات المحيط داخل كائنها أو مراقبتها بالمرجع؛ النسخ مستقل العمر والمرجع يتدلى بموت صاحبه.",
          en: "Lambda capture: copying surrounding variables into its object or observing them by reference; copy is lifetime-independent, reference dangles when its owner dies.",
        },
      },
      {
        term: "Strict weak ordering",
        definition: {
          ar: "الترتيب الضعيف الصارم: عقد المقارن بأن لا عنصر يسبق نفسه وأن العلاقة والتكافؤ متعديان، وانتهاكه سلوك غير معرّف.",
          en: "Strict weak ordering: the comparator contract that no element precedes itself and relation and equivalence are transitive; violating it is undefined behavior.",
        },
      },
      {
        term: "Range view",
        definition: {
          ar: "عرض نطاق: خط معالجة كسول قابل للتركيب بأنبوب `|` يقيّم عنصرًا عنصرًا عند المرور دون نسخ وسيطة.",
          en: "Range view: a lazy pipe-composable processing pipeline evaluating element by element on traversal with no intermediate copies.",
        },
      },
      {
        term: "back_inserter",
        definition: {
          ar: "مكرر إخراج يدفع عناصر جديدة في نهاية حاوية عند الكتابة عبره، فيجعل وجهة `transform` تنمو بدل تجاوز ذاكرة فارغة.",
          en: "An output iterator pushing new elements at a container's end when written through, making a transform destination grow instead of overrunning empty memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-algorithms-lambdas-demo.js
// Simulates STL algorithms with lambdas and a lazy view pipeline.
// Run: node cpp-algorithms-lambdas-demo.js
const students = [
  { name: "sara", score: 90 },
  { name: "nour", score: 55 },
  { name: "sanad", score: 75 },
  { name: "omar", score: 95 },
];
// sort with a strict comparator (never <= : comp(x,x) must be false)
const sorted = students.slice().sort(function (a, b) {
  if (a.score !== b.score) return b.score - a.score;
  return a.name < b.name ? -1 : 1;
});
console.log("sorted:", sorted.map(function (s) { return s.name; }).join(","));
// find_if / count_if / accumulate with capturing lambdas
const threshold = 80;
const passing = students.filter(function (s) { return s.score >= threshold; });
console.log("passing count:", passing.length);
const total = students.reduce(function (sum, s) { return sum + s.score; }, 0);
console.log("total:", total, "average:", total / students.length);
// Lazy view pipeline: filter | transform | take(2), evaluated on pull.
function* pipeline(source) {
  let taken = 0;
  for (const s of source) {
    console.log("evaluating", s.name);
    if (s.score >= threshold) {
      yield s.name;
      if (++taken === 2) return; // take(2) stops the whole pipeline
    }
  }
}
console.log("top passing:", Array.from(pipeline(students)).join(","));
console.log("note: omar was never evaluated; laziness stopped early");
console.log("rule: name the algorithm, capture by copy, compare strictly");`,
    quiz: [
      {
        questionAr: "مقارن فرز يعيد `a.score <= b.score`. ما الحكم الدقيق؟",
        questionEn:
          "A sort comparator returns a.score <= b.score. The precise verdict?",
        optionsAr: [
          "صحيح ويرتب تصاعديًا بثبات",
          "بطيء فقط لكنه آمن",
          "يفرز تنازليًا بدل تصاعدي",
          "ينتهك الترتيب الضعيف الصارم لأن `comp(x,x)` صواب، فالفرز سلوك غير معرّف قد يتجاوز الذاكرة",
        ],
        optionsEn: [
          "Correct, sorting ascending stably",
          "Merely slow but safe",
          "Sorts descending instead of ascending",
          "Violates strict weak ordering because comp(x,x) is true, making sort undefined behavior that may overrun memory",
        ],
        answer: 3,
        explanationAr:
          "المقارن يجيب هل يسبق حتمًا بـ`<` صارمة. `<=` يجعل العنصر أصغر من نفسه فينهار عقد الفرز كله.",
        explanationEn:
          "A comparator answers strict precedence with <. <= makes an element less than itself, collapsing the whole sort contract.",
      },
      {
        questionAr:
          "دالة تعيد لامدا تلتقط معاملها المحلي بالمرجع، وتُستدعى اللامدا بعد خروج الدالة. ما المشكلة والإصلاح؟",
        questionEn:
          "A function returns a lambda capturing its local parameter by reference, and the lambda is called after the function exits. Problem and fix?",
        optionsAr: [
          "المرجع الملتقط متدلٍّ بعد موت الإطار وسلوك غير معرّف؛ الإصلاح الالتقاط بالنسخ لتعيش القيمة داخل اللامدا",
          "لا مشكلة؛ اللامدا تطيل عمر المحلي تلقائيًا",
          "المشكلة أداء فقط؛ الإصلاح `mutable`",
          "خطأ ترجمة حتمي يمنع الكود أصلًا",
        ],
        optionsEn: [
          "The captured reference dangles after the frame dies—undefined behavior; fix by capturing by copy so the value lives inside the lambda",
          "No problem; the lambda automatically extends the local's lifetime",
          "Performance only; fix with mutable",
          "A certain compile error preventing the code entirely",
        ],
        answer: 0,
        explanationAr:
          "الالتقاط بالمرجع مراقبة بلا ملكية كالمؤشر الخام. اللامدا المخزّنة أو المعادة تلتقط بالنسخ ما تحتاجه لتعيش مستقلة.",
        explanationEn:
          "Reference capture is observation without ownership, like a raw pointer. A stored or returned lambda captures by copy what it needs to live independently.",
      },
      {
        questionAr:
          "خط عروض `filter | transform | take(2)` على مليون عنصر، مررت عليه مرة واحدة. كم عنصرًا يُقيَّم تقريبًا؟",
        questionEn:
          "A filter | transform | take(2) view pipeline over a million elements, traversed once. Roughly how many elements are evaluated?",
        optionsAr: [
          "المليون كلها عند تركيب الخط",
          "حتى ثاني ناتج مطابق فقط؛ التقييم كسول و`take` يوقف الخط مبكرًا",
          "لا شيء حتى تجسّده في حاوية حتمًا",
          "النصف في المتوسط دائمًا",
        ],
        optionsEn: [
          "All million at pipeline composition",
          "Only until the second matching result; evaluation is lazy and take stops the pipeline early",
          "Nothing until necessarily materialized into a container",
          "Always half on average",
        ],
        answer: 1,
        explanationAr:
          "العروض وصفات كسولة تقيّم عند السحب عنصرًا عنصرًا. لكن مرورًا ثانيًا يعيد الحساب، فجسّد عند التكرار.",
        explanationEn:
          "Views are lazy recipes evaluating on pull, element by element. But a second traversal recomputes, so materialize on reuse.",
      },
      {
        questionAr:
          "`transform` إلى `vector` وجهة فارغة عبر `dest.begin()` دون حجز. ما النتيجة؟",
        questionEn:
          "transform into an empty vector destination via dest.begin() without sizing. The result?",
        optionsAr: [
          "الحاوية تنمو تلقائيًا مع كل كتابة",
          "خطأ ترجمة لأن الوجهة فارغة",
          "تجاوز ذاكرة وسلوك غير معرّف؛ الخوارزمية تكتب عبر المكرر ولا توسّع حاوية",
          "لا يُكتب شيء بأمان",
        ],
        optionsEn: [
          "The container grows automatically with each write",
          "A compile error because the destination is empty",
          "Memory overrun and undefined behavior; the algorithm writes through the iterator and grows no container",
          "Nothing is written, safely",
        ],
        answer: 2,
        explanationAr:
          "الخوارزميات لا تعرف الحاويات ولا أحجامها. احجز وجهة بحجم المصدر أو استخدم `back_inserter` ليدفع عناصر جديدة.",
        explanationEn:
          "Algorithms know no containers or their sizes. Size the destination like the source or use back_inserter to push new elements.",
      },
    ],
  },
];
