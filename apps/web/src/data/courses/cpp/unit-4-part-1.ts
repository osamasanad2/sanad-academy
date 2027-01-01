import type { CourseLesson } from "@/data/course-types";

export const cppUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "cpp-inheritance-polymorphism",
    titleAr:
      "الوراثة وتعدد الأشكال في C++: virtual وvtable والقطع والتجريد والتركيب",
    titleEn:
      "Inheritance and polymorphism in C++: virtual, vtable, slicing, abstraction, and composition",
    summaryAr:
      "استخدمت في درس الملكية حاوية `vector<unique_ptr<Shape>>` تستدعي `area()` على كل شكل دون أن تعرف نوعه، لكن الآلية نفسها لم تُدرَّس بعد. هذا الدرس يبنيها من الصفر: الوراثة (`Inheritance`) علاقة «هو نوع من»، والدالة الافتراضية (`virtual`) عقد إرسال وقت تشغيل، والصنف المجرّد (`Abstract Class`) واجهة لا تُبنى، والمدمّر الافتراضي شرط حذف آمن عبر القاعدة، والقطع (`Object Slicing`) فخ النسخ بالقيمة، وجدول الدوال الافتراضية (`vtable`) كيف يحدث الإرسال فعليًا وكلفته، ومتى تختار التركيب (`Composition`) أو القوالب بدل الوراثة أصلًا.",
    summaryEn:
      "In the ownership lesson you used a vector<unique_ptr<Shape>> calling area() on every shape without knowing its type, but the mechanism itself was never taught. This lesson builds it from zero: inheritance as an 'is-a' relation, virtual functions as a runtime-dispatch contract, abstract classes as interfaces that cannot be instantiated, the virtual destructor as the condition for safe deletion through a base, object slicing as the copy-by-value trap, the vtable as how dispatch actually happens and what it costs, and when to choose composition or templates instead of inheritance at all.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/virtual",
    prerequisitesAr: [
      "الأصناف وRAII وقاعدة الصفر من الوحدة الأولى، والملكية و`unique_ptr` من الوحدة الثانية.",
      "المراجع والمؤشرات والفرق بين النسخ بالقيمة والإحالة، لأن القطع يولد من هذا الفرق بالضبط.",
    ],
    prerequisitesEn: [
      "Classes, RAII, and the Rule of Zero from unit one, and ownership with unique_ptr from unit two.",
      "References, pointers, and the difference between copying by value and referring, because slicing is born exactly from that difference.",
    ],
    objectivesAr: [
      "تعريف الوراثة العامة (`public Inheritance`) كعلاقة «هو نوع من» وتمييزها عن التركيب «يملك» وعن إعادة استخدام الشيفرة.",
      "استخدام `virtual` و`override` و`final` لبناء واجهة مجرّدة، وشرح لماذا المدمّر الافتراضي إلزامي عند الحذف عبر مؤشر قاعدة.",
      "تفسير الإرسال الافتراضي داخليًا: مؤشر `vptr` وجدول `vtable` وكلفة الاستدعاء غير المباشر ومنع التضمين غالبًا.",
      "تشخيص القطع (`Slicing`) عند النسخ أو التمرير أو التخزين بالقيمة، وإصلاحه بالمرجع أو `unique_ptr`.",
      "اتخاذ قرار موثّق بين الوراثة والتركيب والقوالب و`std::variant` حسب انفتاح مجموعة الأنواع وكلفة الإرسال.",
    ],
    objectivesEn: [
      "Define public inheritance as an 'is-a' relation and distinguish it from composition ('has-a') and from code reuse.",
      "Use virtual, override, and final to build an abstract interface, and explain why a virtual destructor is mandatory when deleting through a base pointer.",
      "Explain virtual dispatch internally: the vptr, the vtable, the cost of the indirect call, and why inlining is usually prevented.",
      "Diagnose object slicing when copying, passing, or storing by value, and fix it with a reference or unique_ptr.",
      "Make a documented decision among inheritance, composition, templates, and std::variant based on type-set openness and dispatch cost.",
    ],
    explanationAr: [
      "**الوراثة** (`Inheritance`) في `C++` ليست أداة إعادة استخدام شيفرة أولًا، بل إعلان علاقة نوعية: `struct Circle : Shape` تعني «الدائرة شكل»، فيستطيع أي كود يقبل `Shape` أن يقبل `Circle` دون معرفتها. هذا هو مبدأ الاستبدال: المشتق يجب أن يفي بعقد القاعدة كاملًا، فإذا كسره — كأن يرمي استثناء لا ترميه القاعدة أو يغيّر معنى دالة — فالوراثة خاطئة مهما بدت مريحة. الوراثة العامة (`public`) وحدها تعلن هذه العلاقة للعالم؛ أما الوراثة الخاصة فهي تفصيل تنفيذ يشبه التركيب ونادرًا ما تحتاجها. ولاحظ أن الأعضاء الخاصة (`private`) في القاعدة تبقى خاصة حتى عن المشتق: المشتق يرث الواجهة لا حق كسر الثوابت، و`protected` منطقة وسطى تمنح المشتقات وصولًا محسوبًا يجب أن يبقى ضيقًا لأن كل عضو محمي هو عقد مع كل مشتق مستقبلي.",
      "**تعدد الأشكال** (`Polymorphism`) وقت التشغيل يولد من كلمة واحدة: `virtual`. الدالة الافتراضية تعني أن الاستدعاء عبر مرجع أو مؤشر قاعدة يختار تنفيذ النوع الفعلي للكائن وقت التشغيل، لا نوع المتغير وقت الترجمة. الدالة الافتراضية الصرفة (`= 0`) تجعل الصنف **مجرّدًا** (`Abstract`): لا يمكن بناء كائن منه، وكل مشتق ملزم بتنفيذها أو يبقى مجرّدًا بدوره — هكذا تُبنى الواجهات في `C++` إذ لا توجد كلمة `interface`. كلمة `override` في المشتق ليست زينة: تطلب من المترجم التحقق أنك تجاوز فعلًا دالة قاعدة مطابقة بالتوقيع، فتحول خطأ صامتًا (دالة جديدة تخفي القديمة بسبب اختلاف `const` مثلًا) إلى خطأ ترجمة. و`final` تغلق الباب: صنف أو دالة لا تجاوز بعدها، وهو وعد يساعد المترجم أحيانًا على إلغاء الإرسال الافتراضي كليًا.",
      "كيف يحدث الإرسال من الداخل؟ كل كائن من صنف فيه دوال افتراضية يحمل مؤشرًا خفيًا (`vptr`) إلى **جدول دوال افتراضية** (`vtable`) واحد لكل صنف، فيه عناوين التنفيذات الفعلية. الاستدعاء الافتراضي يقرأ المؤشر ثم العنوان ثم يقفز — قفزة غير مباشرة واحدة، رخيصة لكنها تمنع التضمين (`Inlining`) غالبًا لأن الهدف غير معروف وقت الترجمة، وتضيف مؤشرًا لحجم كل كائن. لهذا لا تجعل كل دالة افتراضية «احتياطًا»: الافتراضية عقد وكلفة. والنتيجة الأخطر عمليًا: **المدمّر الافتراضي**. إذا حذفت مشتقًا عبر مؤشر قاعدة ومدمّر القاعدة غير افتراضي، فالسلوك غير معرّف عمليًا لا يُستدعى مدمّر المشتق فتتسرب موارده. القاعدة الصارمة: أي صنف مصمم قاعدةً لتعدد الأشكال مدمّره افتراضي، وأي صنف ليس كذلك لا تحذف عبره أبدًا.",
      "الفخ الذي يميّز `C++` عن `Java` و`Python` هو **القطع** (`Object Slicing`): لأن دلالات القيمة تنسخ الكائن نفسه، فإسناد `Circle` إلى متغير `Shape` بالقيمة ينسخ جزء القاعدة فقط ويقطع الباقي، فيضيع النوع الفعلي بصمت. لهذا لا تُخزَّن الأشكال متعددة الأشكال بالقيمة أبدًا: مرجع أو مؤشر للملاحظة، و`unique_ptr<Shape>` للملكية كما في درس الملكية. وحين تحتاج النوع الفعلي صراحة — نادرًا، لأن كثرة الحاجة علامة تصميم معوج — يفحص `dynamic_cast` وقت التشغيل ويعيد مؤشرًا خاليًا عند الفشل بدل الانهيار. وأخيرًا الصدق التصميمي: الوراثة أثقل أدوات التجريد؛ التركيب أبسط وأكثر مرونة غالبًا، والقوالب إرسال وقت ترجمة بلا كلفة تشغيل حين تكون الأنواع معلومة، و`std::variant` مع `std::visit` حين تكون مجموعة الأنواع مغلقة ومعروفة. اختر أخف أداة تفي بالعقد.",
    ],
    explanationEn: [
      "**Inheritance** in C++ is not primarily a code-reuse tool; it declares a type relation: struct Circle : Shape means 'a circle is a shape', so any code accepting a Shape accepts a Circle without knowing it. This is the substitution principle: the derived class must honor the base contract completely, and if it breaks it—throwing where the base does not, or changing a function's meaning—the inheritance is wrong however convenient it looks. Only public inheritance declares this relation to the world; private inheritance is an implementation detail resembling composition and rarely needed. Note that private base members stay private even to the derived class: it inherits the interface, not a right to break invariants, and protected is a middle zone granting derived classes calculated access that must stay narrow, because every protected member is a contract with every future derived class.",
      "Runtime **polymorphism** is born from one word: virtual. A virtual function means a call through a base reference or pointer selects the implementation of the object's actual type at runtime, not the variable's type at compile time. A pure virtual function (= 0) makes the class **abstract**: no object of it can be built, and every derived class must implement it or stay abstract itself—this is how interfaces are built in C++, since there is no interface keyword. The override keyword in the derived class is not decoration: it asks the compiler to verify you truly override a base function with a matching signature, turning a silent bug (a new function hiding the old one over a const difference, say) into a compile error. And final closes the door: a class or function with no further overriding, a promise that sometimes lets the compiler remove virtual dispatch entirely.",
      "How does dispatch happen inside? Every object of a class with virtual functions carries a hidden pointer (vptr) to one **vtable** per class holding the actual implementation addresses. A virtual call reads the pointer, then the address, then jumps—one indirect jump, cheap, but it usually prevents inlining because the target is unknown at compile time, and it adds a pointer to every object's size. So do not make every function virtual 'just in case': virtual is a contract and a cost. The most dangerous practical consequence is the **virtual destructor**: deleting a derived object through a base pointer whose destructor is not virtual is undefined behavior; in practice the derived destructor never runs and its resources leak. The strict rule: any class designed as a polymorphic base has a virtual destructor, and through any other class you never delete.",
      "The trap distinguishing C++ from Java and Python is **object slicing**: because value semantics copy the object itself, assigning a Circle to a Shape variable by value copies only the base part and slices off the rest, silently losing the actual type. That is why polymorphic objects are never stored by value: a reference or pointer to observe, unique_ptr<Shape> to own, as in the ownership lesson. When you explicitly need the actual type—rarely, since needing it often signals a bent design—dynamic_cast checks at runtime and returns a null pointer on failure instead of crashing. Finally, design honesty: inheritance is the heaviest abstraction tool; composition is usually simpler and more flexible, templates are compile-time dispatch at zero runtime cost when types are known, and std::variant with std::visit fits when the type set is closed and known. Choose the lightest tool that honors the contract.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — شكلان وواجهة واحدة",
          en: "Start here: an easy example first—two shapes, one interface",
        },
        paragraphs: {
          ar: [
            "انسخ المثال وشغّله بـ `g++ -std=c++20 shapes.cpp -o shapes && ./shapes` قبل قراءة أي شرح داخلي. سترى أن حلقة واحدة تستدعي `area()` على دائرة ومربع دون أي شرط نوعي، لأن كل كائن يعرف تنفيذه بنفسه. غيّر نصف القطر إلى `1.0` ولاحظ أن المساحة تصبح قيمة `π` تقريبًا، ثم أضف شكلًا ثالثًا من عندك دون لمس الحلقة — هذه هي ثمرة تعدد الأشكال كلها في تجربة واحدة.",
          ],
          en: [
            "Copy the example and run it with g++ -std=c++20 shapes.cpp -o shapes && ./shapes before reading any internal explanation. One loop calls area() on a circle and a square with no type condition, because each object knows its own implementation. Change the radius to 1.0 and watch the area become roughly pi, then add a third shape of your own without touching the loop—that is the whole fruit of polymorphism in one experiment.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <memory>
#include <vector>
struct Shape {
  virtual ~Shape() = default;
  virtual double area() const = 0;
  virtual const char* name() const = 0;
};
struct Circle : Shape {
  double r; explicit Circle(double r_) : r(r_) {}
  double area() const override { return 3.14159 * r * r; }
  const char* name() const override { return "circle"; }
};
struct Square : Shape {
  double s; explicit Square(double s_) : s(s_) {}
  double area() const override { return s * s; }
  const char* name() const override { return "square"; }
};
int main() {
  std::vector<std::unique_ptr<Shape>> shapes;
  shapes.push_back(std::make_unique<Circle>(2.0));
  shapes.push_back(std::make_unique<Square>(3.0));
  for (const auto& sh : shapes)
    std::cout << sh->name() << " area=" << sh->area() << '\\n';
  const Shape& ref = *shapes[0];
  std::cout << "via base ref: " << ref.name() << '\\n';
  if (auto* c = dynamic_cast<Circle*>(shapes[0].get()))
    std::cout << "dynamic_cast ok, r=" << c->r << '\\n';
}`,
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-3) الترويسات: إخراج وملكية ذكية وحاوية. (4-8) `Shape` واجهة مجرّدة: مدمّر افتراضي للحذف الآمن عبر القاعدة، ودالتان صرفتان `= 0` لا تنفيذ لهما هنا. (9-13) `Circle : Shape` وراثة عامة تعني «الدائرة شكل»، و`override` يطلب تحقق المترجم أن التوقيع يطابق القاعدة. (14-18) `Square` بالمبدأ نفسه. (20-22) الحاوية تملك مؤشرات قاعدة فريدة، وكل عنصر كائن مشتق كامل في الكومة لا مقطوع. (23-24) الحلقة تستدعي عبر القاعدة فيختار كل كائن تنفيذه وقت التشغيل. (25-26) مرجع قاعدة يلاحظ الدائرة ويجيب باسمها الفعلي. (27-28) `dynamic_cast` يفحص النوع الفعلي بأمان ويعيد خاليًا لو لم يكن دائرة.",
            en: "Line by line: (1-3) headers for output, smart ownership, and the container. (4-8) Shape is an abstract interface: a virtual destructor for safe deletion through the base, and two pure functions (= 0) with no implementation here. (9-13) Circle : Shape is public inheritance meaning 'a circle is a shape', and override asks the compiler to verify the signature matches the base. (14-18) Square by the same principle. (20-22) the container owns unique base pointers, each element a complete derived object on the heap, never sliced. (23-24) the loop calls through the base and each object picks its implementation at runtime. (25-26) a base reference observes the circle and answers with its actual name. (27-28) dynamic_cast safely checks the actual type, returning null if it were not a circle.",
          },
          expectedOutput:
            "circle area=12.5664\nsquare area=9\nvia base ref: circle\ndynamic_cast ok, r=2",
        },
      },
      {
        title: {
          ar: "الداخل: vptr وvtable وكلفة الإرسال وترتيب البناء",
          en: "Inside: vptr, vtable, dispatch cost, and construction order",
        },
        paragraphs: {
          ar: [
            "كل كائن `Circle` في المثال يحمل أولًا مؤشرًا خفيًا إلى جدول `Circle`، فاستدعاء `sh->area()` يقرأ الجدول ويقفز إلى تنفيذ الدائرة. الكلفة قفزة غير مباشرة ومنع تضمين غالبًا ومؤشر إضافي في كل كائن؛ في حلقة ساخنة بملايين الاستدعاءات قد تهم، وفي كود واجهات عادي لا تُقاس. البناء يحدث من القاعدة إلى المشتق والهدم عكسه تمامًا، وأثناء بناء القاعدة يكون النوع الفعلي «قاعدة» فاستدعاء دالة افتراضية من باني القاعدة لا يصل تنفيذ المشتق أبدًا — فخ كلاسيكي: لا تستدعِ افتراضيًا من بانٍ أو مدمّر متوقعًا سلوك المشتق.",
            "الوراثة المتعددة موجودة في `C++` وتجلب مشكلة الماسة حين يرث صنفان قاعدة مشتركة ثم يجمعهما ثالث، فيتكرر جزء القاعدة؛ حلها الوراثة الافتراضية (`virtual` inheritance) التي توحّد النسخة. عمليًا: وراثة متعددة من واجهات مجرّدة صافية مقبولة وشائعة، ووراثة متعددة من أصناف ذات حالة وصفة تعقيد تجنّبها بالتركيب. و`final` على صنف أو دالة يغلق التجاوز ويمنح المترجم فرصة إلغاء الإرسال حين يثبت النوع الفعلي.",
          ],
          en: [
            "Every Circle object in the example first carries a hidden pointer to Circle's table, so sh->area() reads the table and jumps to the circle implementation. The cost is an indirect jump, usually no inlining, and an extra pointer per object; in a hot loop with millions of calls it can matter, in ordinary interface code it is unmeasurable. Construction runs base-to-derived and destruction exactly reverse, and during base construction the actual type is 'base', so calling a virtual function from a base constructor never reaches the derived implementation—a classic trap: never call virtually from a constructor or destructor expecting derived behavior.",
            "Multiple inheritance exists in C++ and brings the diamond problem when two classes inherit a shared base and a third joins them, duplicating the base part; virtual inheritance unifies the copy. In practice: multiple inheritance from pure abstract interfaces is acceptable and common, while multiple inheritance from stateful classes is a complexity recipe to avoid through composition. final on a class or function closes overriding and gives the compiler a chance to remove dispatch when it can prove the actual type.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مدمّر غير افتراضي مع حذف عبر القاعدة",
            en: "Warning: a non-virtual destructor with deletion through the base",
          },
          body: {
            ar: "حذف مشتق عبر `unique_ptr<Shape>` أو `delete` على مؤشر قاعدة مدمّرها غير افتراضي سلوك غير معرّف: مدمّر المشتق قد لا يعمل فتتسرب موارده بصمت. كل واجهة تعدد أشكال تبدأ بمدمّر افتراضي، بلا استثناء.",
            en: "Deleting a derived object through unique_ptr<Shape> or delete on a base pointer whose destructor is not virtual is undefined behavior: the derived destructor may never run and its resources leak silently. Every polymorphic interface starts with a virtual destructor, no exceptions.",
          },
        },
      },
      {
        title: {
          ar: "القطع عمليًا: أين يختبئ وأين لا يحدث",
          en: "Slicing in practice: where it hides and where it cannot happen",
        },
        paragraphs: {
          ar: [
            "يحدث القطع في ثلاثة مواضع: إسناد مشتق إلى متغير قاعدة بالقيمة، وتمريره إلى دالة تأخذ القاعدة بالقيمة، وتخزينه في `vector<Shape>` بالقيمة. في كلها يُنسخ جزء القاعدة ويضيع الباقي، وغالبًا بصمت لأن الشيفرة «تعمل» وتطبع قيم القاعدة. لا يحدث القطع عبر مرجع أو مؤشر أو `unique_ptr` لأن الكائن الكامل يعيش في مكانه ونحن نشير إليه فقط. ولاحظ أن الصنف المجرّد يحميك جزئيًا: `vector<Shape>` مستحيل لأن `Shape` لا تُبنى أصلًا، فتُجبر على المؤشرات — حجة إضافية لجعل الواجهات مجرّدة صرفة.",
            "حين تصمم واجهة: دوال افتراضية قليلة صغيرة، بيانات في المشتقات لا في القاعدة إلا المشترك الحقيقي، ولا دوال افتراضية «للاحتياط». وحين ترى `dynamic_cast` متكررًا في كل مكان فالتصميم يصرخ أن العملية الناقصة يجب أن تكون دالة افتراضية في الواجهة نفسها، لا فحص نوع عند كل مستدعٍ.",
          ],
          en: [
            "Slicing happens in three places: assigning a derived object to a base variable by value, passing it to a function taking the base by value, and storing it in a vector<Shape> by value. In each, only the base part is copied and the rest is lost, usually silently because the code 'works' and prints base values. Slicing cannot happen through a reference, pointer, or unique_ptr because the complete object lives in place and we merely point at it. Note the abstract class partly protects you: vector<Shape> is impossible because Shape cannot be built at all, forcing pointers—one more argument for making interfaces purely abstract.",
            "When designing an interface: few, small virtual functions; data in the derived classes, not the base, except the truly shared; and no virtual functions 'just in case'. When you see dynamic_cast repeated everywhere, the design is shouting that the missing operation should be a virtual function on the interface itself, not a type check at every caller.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: وراثة أم تركيب أم قوالب أم variant؟",
          en: "Decision table: inheritance, composition, templates, or variant?",
        },
        paragraphs: {
          ar: [
            "اسأل أولًا: هل مجموعة الأنواع مفتوحة لأنواع مستقبلية لا تعرفها اليوم، وهل تحتاج تجميعها مختلطة في حاوية واحدة وقت التشغيل؟ إن نعم فالوراثة. غير ذلك جرّب الأخف أولًا كما في الجدول.",
          ],
          en: [
            "Ask first: is the type set open to future types you do not know today, and must they mix in one container at runtime? If yes, inheritance. Otherwise try the lighter tool first, as in the table.",
          ],
        },
        table: {
          title: {
            ar: "اختيار آلية التجريد",
            en: "Choosing the abstraction mechanism",
          },
          headers: {
            ar: ["الحالة", "الأداة", "الكلفة والمقايضة"],
            en: ["Situation", "Tool", "Cost and trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "أنواع مستقبلية مجهولة تختلط في حاوية واحدة",
                "وراثة + `unique_ptr<Base>`",
                "إرسال وقت تشغيل وتخصيص كومة لكل كائن",
              ],
              cellsEn: [
                "Unknown future types mixing in one container",
                "Inheritance + unique_ptr<Base>",
                "Runtime dispatch and a heap allocation per object",
              ],
            },
            {
              cellsAr: [
                "مجموعة أنواع مغلقة معروفة كلها اليوم",
                "`std::variant` + `std::visit`",
                "لا كومة ولا افتراضي، لكن إضافة نوع تلمس كل زيارة",
              ],
              cellsEn: [
                "A closed type set, all known today",
                "std::variant + std::visit",
                "No heap, no virtual, but adding a type touches every visit",
              ],
            },
            {
              cellsAr: [
                "نوع واحد معلوم وقت الترجمة لكل استخدام",
                "قوالب ومفاهيم",
                "إرسال وقت ترجمة وتضمين كامل، وحجم شيفرة أكبر",
              ],
              cellsEn: [
                "One type known at compile time per use",
                "Templates and concepts",
                "Compile-time dispatch and full inlining, larger code size",
              ],
            },
            {
              cellsAr: [
                "إعادة استخدام سلوك دون علاقة «هو نوع من»",
                "تركيب: عضو مالك أو مرجع",
                "أبسط وأمرن، واجهة تمرير صريحة تكتبها بنفسك",
              ],
              cellsEn: [
                "Reusing behavior with no 'is-a' relation",
                "Composition: an owning member or reference",
                "Simplest and most flexible; you write the forwarding interface",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تخزين متعدد الأشكال بالقيمة فيقطع بصمت",
          en: "Storing polymorphic objects by value, slicing silently",
        },
        body: {
          ar: "`vector<Shape>` أو تمرير `Shape` بالقيمة ينسخ جزء القاعدة فقط. خزّن `unique_ptr<Shape>` ومرّر `const Shape&` للملاحظة.",
          en: "vector<Shape> or passing Shape by value copies only the base part. Store unique_ptr<Shape> and pass const Shape& to observe.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "واجهة بلا مدمّر افتراضي تُحذف عبرها مشتقات",
          en: "An interface without a virtual destructor deleting derived objects",
        },
        body: {
          ar: "سلوك غير معرّف وتسرب موارد المشتق. أول سطر في أي واجهة: `virtual ~Base() = default;`.",
          en: "Undefined behavior and leaked derived resources. The first line of any interface: virtual ~Base() = default;.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاوز بلا override فيخفي بدل أن يجاوز",
          en: "Overriding without override, hiding instead of overriding",
        },
        body: {
          ar: "اختلاف `const` أو نوع وسيط يصنع دالة جديدة لا تُستدعى افتراضيًا أبدًا وبصمت. `override` يحولها إلى خطأ ترجمة فوري.",
          en: "A const or parameter-type difference creates a new function never called virtually, silently. override turns it into an immediate compile error.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: واجهة إشعارات بقنوات متعددة",
          en: "Exercise 1: a notification interface with several channels",
        },
        prompt: {
          ar: "صمّم واجهة `Notifier` مجرّدة بدالة `send` صرفة ومدمّر افتراضي، ونفّذ قناتين على الأقل (بريد ورسالة نصية مثلًا تطبعان بدل الإرسال الحقيقي)، وخزّنهما في `vector<unique_ptr<Notifier>>` وأرسل رسالة واحدة عبر الكل دون أي فحص نوع.",
          en: "Design an abstract Notifier interface with a pure send function and a virtual destructor, implement at least two channels (email and SMS printing instead of really sending), store them in a vector<unique_ptr<Notifier>>, and send one message through all of them with no type check anywhere.",
        },
        requirements: {
          ar: [
            "كل تجاوز موسوم `override`، والواجهة لا تُبنى مباشرة.",
            "لا `dynamic_cast` ولا شرط نوعي في حلقة الإرسال.",
            "إضافة قناة ثالثة لا تلمس حلقة الإرسال إطلاقًا.",
          ],
          en: [
            "Every override is marked override, and the interface cannot be built directly.",
            "No dynamic_cast and no type condition in the sending loop.",
            "Adding a third channel does not touch the sending loop at all.",
          ],
        },
        hint: {
          ar: "انسخ هيكل مثال الأشكال وبدّل الأسماء: الواجهة عقد، والمشتقات تنفيذ، والحاوية مالكة.",
          en: "Copy the shapes example's skeleton and rename: the interface is the contract, derived classes implement, the container owns.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
struct Notifier {
  virtual ~Notifier() = default;
  virtual void send(const std::string& msg) const = 0;
};
struct Email : Notifier {
  void send(const std::string& msg) const override {
    std::cout << "email: " << msg << '\\n';
  }
};
struct Sms : Notifier {
  void send(const std::string& msg) const override {
    std::cout << "sms: " << msg << '\\n';
  }
};
int main() {
  std::vector<std::unique_ptr<Notifier>> channels;
  channels.push_back(std::make_unique<Email>());
  channels.push_back(std::make_unique<Sms>());
  for (const auto& ch : channels) ch->send("lesson published");
}`,
          explanation: {
            ar: "واجهة مجرّدة بمدمّر افتراضي، قناتان تجاوزان بـ`override`، وحلقة إرسال لا تعرف الأنواع الفعلية؛ قناة ثالثة تُضاف بسطر دفع واحد.",
            en: "An abstract interface with a virtual destructor, two channels overriding with override, and a sending loop ignorant of actual types; a third channel is one push line.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اصطد القطع وأصلحه",
          en: "Exercise 2: catch the slicing and fix it",
        },
        prompt: {
          ar: 'اكتب صنف قاعدة غير مجرّد `Animal` بدالة افتراضية `sound` تعيد `"..."` ومشتق `Cat` يجاوزها بـ`"meow"`. ثم أثبت القطع بثلاث طرق: إسناد بالقيمة، وتمرير بالقيمة، واطبع الناتج. بعدها أصلح التمرير بمرجع ثابت واطبع الفرق، واشرح بسطر لماذا اختلف الناتج.',
          en: 'Write a non-abstract base Animal with a virtual sound returning "..." and a derived Cat overriding it with "meow". Then prove slicing two ways—assignment by value and passing by value—and print the result. Fix the passing with a const reference, print the difference, and explain in one line why the output changed.',
        },
        requirements: {
          ar: [
            'المخرجات تظهر `"..."` في حالتي القطع و`"meow"` بعد الإصلاح.',
            "التعليق الشارح يسمّي القطع صراحة ويربطه بدلالات القيمة.",
          ],
          en: [
            'Output shows "..." in both slicing cases and "meow" after the fix.',
            "The explaining comment names slicing explicitly and ties it to value semantics.",
          ],
        },
        hint: {
          ar: "القاعدة غير المجرّدة هي ما يسمح بالقطع أصلًا؛ جرّب جعلها مجرّدة ولاحظ أن المترجم يمنع الإسناد بالقيمة.",
          en: "The non-abstract base is what allows slicing at all; try making it abstract and watch the compiler forbid the by-value assignment.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>
struct Animal {
  virtual ~Animal() = default;
  virtual std::string sound() const { return "..."; }
};
struct Cat : Animal {
  std::string sound() const override { return "meow"; }
};
void byValue(Animal a) { std::cout << "by value: " << a.sound() << '\\n'; }
void byRef(const Animal& a) { std::cout << "by ref: " << a.sound() << '\\n'; }
int main() {
  Cat cat;
  Animal sliced = cat;  // قطع: نُسخ جزء القاعدة فقط
  std::cout << "assigned: " << sliced.sound() << '\\n';
  byValue(cat);
  byRef(cat);
}`,
          explanation: {
            ar: "الإسناد والتمرير بالقيمة يقطعان `Cat` إلى `Animal` فيجيب صوت القاعدة، والمرجع الثابت يلاحظ الكائن الكامل فيجيب صوت المشتق.",
            en: "Assignment and passing by value slice Cat down to Animal so the base sound answers; the const reference observes the complete object so the derived sound answers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوراثة العامة علاقة «هو نوع من» بعقد استبدال كامل، لا اختصار إعادة استخدام.",
      "الواجهة في `C++` صنف مجرّد: مدمّر افتراضي ودوال صرفة، وكل تجاوز موسوم `override`.",
      "الإرسال الافتراضي قفزة عبر `vtable`: رخيصة، تمنع التضمين غالبًا، وتضيف مؤشرًا لكل كائن.",
      "القطع يسرق النوع الفعلي عند النسخ بالقيمة؛ الملكية بـ`unique_ptr` والملاحظة بمرجع.",
      "اختر أخف أداة: تركيب أولًا، ثم `variant` للمغلق، وقوالب للمعلوم ترجميًا، ووراثة للمفتوح.",
    ],
    takeawaysEn: [
      "Public inheritance is an 'is-a' relation with a full substitution contract, not a reuse shortcut.",
      "An interface in C++ is an abstract class: virtual destructor, pure functions, every override marked override.",
      "Virtual dispatch is a jump through the vtable: cheap, usually blocking inlining, adding a pointer per object.",
      "Slicing steals the actual type on copy by value; own with unique_ptr, observe by reference.",
      "Choose the lightest tool: composition first, then variant for closed sets, templates for compile-time-known, inheritance for open sets.",
    ],
    glossary: [
      {
        term: "Inheritance / Polymorphism",
        definition: {
          ar: "الوراثة إعلان «المشتق نوع من القاعدة»، وتعدد الأشكال اختيار تنفيذ النوع الفعلي وقت التشغيل عبر دوال افتراضية.",
          en: "Inheritance declares 'the derived is a kind of the base'; polymorphism selects the actual type's implementation at runtime via virtual functions.",
        },
      },
      {
        term: "Abstract Class / Pure Virtual",
        definition: {
          ar: "صنف فيه دالة افتراضية صرفة `= 0` فلا يُبنى، ويعمل واجهة تلزم المشتقات بتنفيذ العقد.",
          en: "A class with a pure virtual function (= 0) that cannot be instantiated and serves as an interface obliging derived classes to implement the contract.",
        },
      },
      {
        term: "vtable / vptr",
        definition: {
          ar: "جدول لكل صنف بعناوين تنفيذات الدوال الافتراضية، ومؤشر خفي في كل كائن يشير إليه فيقود الإرسال وقت التشغيل.",
          en: "A per-class table of virtual function implementation addresses, with a hidden pointer in each object pointing to it, driving runtime dispatch.",
        },
      },
      {
        term: "Object Slicing",
        definition: {
          ar: "نسخ مشتق إلى قاعدة بالقيمة فيُنسخ جزء القاعدة فقط ويضيع النوع الفعلي والبيانات المشتقة بصمت.",
          en: "Copying a derived object into a base by value so only the base part is copied and the actual type and derived data are silently lost.",
        },
      },
      {
        term: "Composition",
        definition: {
          ar: "بناء صنف من أعضاء يملكها («يملك») بدل وراثتها، أبسط وأمرن غالبًا من الوراثة لإعادة الاستخدام.",
          en: "Building a class from members it owns ('has-a') instead of inheriting them; usually simpler and more flexible than inheritance for reuse.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-inheritance-polymorphism-demo.cpp
// التشغيل: g++ -std=c++20 -Wall -Wextra demo.cpp -o demo && ./demo
#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>

struct Shape {
  virtual ~Shape() = default;                 // مدمّر افتراضي للحذف عبر القاعدة
  virtual double area() const = 0;            // تجريد: لا كائن Shape خام
  virtual std::string name() const = 0;
};
struct Square : Shape {
  explicit Square(double side) : side_(side) {}
  double area() const override { return side_ * side_; }
  std::string name() const override { return "square"; }
  double side_;
};
struct Circle : Shape {
  explicit Circle(double r) : r_(r) {}
  double area() const override { return 3.14159 * r_ * r_; }
  std::string name() const override { return "circle"; }
  double r_;
};

int main() {
  std::vector<std::unique_ptr<Shape>> shapes;  // تعدد أشكال عبر مؤشرات مالكة
  shapes.push_back(std::make_unique<Square>(3));
  shapes.push_back(std::make_unique<Circle>(1));
  for (const auto& s : shapes)
    std::cout << s->name() << " area=" << s->area() << "\\n";
  return 0;
}
// المخرج المتوقع:
// square area=9
// circle area=3.14159`,
    quiz: [
      {
        questionAr:
          "حاوية `vector<unique_ptr<Shape>>` تحذف عناصرها عند خروجها من النطاق، لكن مدمّرات المشتقات لا تعمل وتتسرب مواردها. ما السبب الأرجح؟",
        questionEn:
          "A vector<unique_ptr<Shape>> deletes its elements at scope exit, but derived destructors never run and their resources leak. What is the likeliest cause?",
        optionsAr: [
          "مدمّر `Shape` غير افتراضي، فالحذف عبر القاعدة سلوك غير معرّف لا يصل مدمّر المشتق",
          "`unique_ptr` لا يحذف أبدًا عبر مؤشر قاعدة",
          "الحاوية تحتاج `shared_ptr` لتعمل المدمّرات",
          "المشتقات يجب أن تعرّف مدمّرها `final`",
        ],
        optionsEn: [
          "Shape's destructor is not virtual, so deletion through the base is undefined behavior that never reaches the derived destructor",
          "unique_ptr never deletes through a base pointer",
          "The container needs shared_ptr for destructors to run",
          "Derived classes must declare their destructors final",
        ],
        answer: 0,
        explanationAr:
          "الحذف عبر قاعدة يتطلب مدمّرًا افتراضيًا في القاعدة ليُرسل إلى مدمّر النوع الفعلي؛ بدونه سلوك غير معرّف.",
        explanationEn:
          "Deletion through a base requires a virtual base destructor to dispatch to the actual type's destructor; without it, undefined behavior.",
      },
      {
        questionAr:
          "دالة تأخذ `Shape` بالقيمة وتستدعي `area()`، وتمرّر لها `Circle` فتطبع مساحة القاعدة لا الدائرة. ما الظاهرة والإصلاح؟",
        questionEn:
          "A function takes Shape by value and calls area(); you pass a Circle and it prints the base area, not the circle's. What is the phenomenon and the fix?",
        optionsAr: [
          "إخفاء دالة؛ الإصلاح إضافة `override`",
          "قطع (`Slicing`)؛ الإصلاح أخذ `const Shape&` لملاحظة الكائن الكامل",
          "مشكلة `vtable`؛ الإصلاح جعل `area` غير افتراضية",
          "نسخ عميق؛ الإصلاح `std::move` عند التمرير",
        ],
        optionsEn: [
          "Function hiding; fix by adding override",
          "Slicing; fix by taking const Shape& to observe the complete object",
          "A vtable problem; fix by making area non-virtual",
          "Deep copying; fix with std::move at the call",
        ],
        answer: 1,
        explanationAr:
          "التمرير بالقيمة ينسخ جزء القاعدة فقط فيضيع النوع الفعلي؛ المرجع يلاحظ الكائن الكامل فيعمل الإرسال الافتراضي.",
        explanationEn:
          "Passing by value copies only the base part, losing the actual type; a reference observes the complete object so virtual dispatch works.",
      },
      {
        questionAr:
          "مجموعة أنواع رسائل مغلقة ومعروفة كلها اليوم (نص، صورة، ملف) وتحتاج معالجتها دون تخصيص كومة. ما الأداة الأخف؟",
        questionEn:
          "A closed set of message types, all known today (text, image, file), must be handled without heap allocation. What is the lightest tool?",
        optionsAr: [
          "وراثة وواجهة مجرّدة و`unique_ptr` لكل رسالة",
          "`dynamic_cast` متسلسل على مؤشر قاعدة",
          "`std::variant` مع `std::visit`: لا كومة ولا إرسال افتراضي لمجموعة مغلقة",
          "قوالب بدالة لكل نوع واستدعاءات منفصلة يدويًا",
        ],
        optionsEn: [
          "Inheritance with an abstract interface and a unique_ptr per message",
          "Chained dynamic_cast on a base pointer",
          "std::variant with std::visit: no heap and no virtual dispatch for a closed set",
          "Templates with a function per type and manual separate calls",
        ],
        answer: 2,
        explanationAr:
          "المجموعة المغلقة المعروفة تناسب `variant` بالقيمة: أمان نوعي كامل بلا كومة ولا `vtable`.",
        explanationEn:
          "A known closed set fits variant by value: full type safety with no heap and no vtable.",
      },
      {
        questionAr:
          "مشتق يعرّف `double area() const` بينما القاعدة تعرّف `virtual double area()` بلا `const`، والاستدعاء عبر القاعدة لا يصل المشتق أبدًا. ما الذي كان سيمنع هذا بصمت؟",
        questionEn:
          "A derived class defines double area() const while the base declares virtual double area() without const, and calls through the base never reach the derived. What would have prevented this silence?",
        optionsAr: [
          "جعل الدالة `final` في المشتق",
          "إضافة مدمّر افتراضي للمشتق",
          "استخدام `dynamic_cast` عند كل استدعاء",
          "وسم التجاوز بـ`override` فيتحقق المترجم من مطابقة التوقيع ويخطئ فورًا",
        ],
        optionsEn: [
          "Marking the function final in the derived class",
          "Adding a virtual destructor to the derived class",
          "Using dynamic_cast at every call",
          "Marking the override with override so the compiler verifies the signature match and errors immediately",
        ],
        answer: 3,
        explanationAr:
          "`override` يطلب تحقق المترجم أن دالة قاعدة مطابقة موجودة؛ اختلاف `const` يجعلها إخفاءً لا تجاوزًا فيُرفض.",
        explanationEn:
          "override asks the compiler to verify a matching base function exists; the const difference makes it hiding, not overriding, so it is rejected.",
      },
    ],
  },
  {
    slug: "cpp-memory-model-atomics",
    titleAr:
      "نموذج الذاكرة والذرّيات في C++: سباق البيانات وترتيب الذاكرة وhappens-before",
    titleEn:
      "The C++ memory model and atomics: data races, memory ordering, and happens-before",
    summaryAr:
      "درس التزامن علّمك الخيوط والأقفال و`std::atomic` ونصحك بالبقاء على الترتيب الافتراضي، لكنه لم يشرح لماذا يعمل ذلك أصلًا. هذا الدرس يفتح نموذج الذاكرة (`Memory Model`): سباق البيانات (`Data Race`) سلوك غير معرّف لا «قيمة قديمة»، وعلاقة يحدث-قبل (`Happens-Before`) هي ما يجعل كتابة خيط مرئية لخيط آخر بضمان، وترتيبات الذاكرة (`memory_order`) من الأقوى `seq_cst` إلى `acquire/release` لنشر البيانات و`relaxed` للعدّادات الصرفة، ومتى يكون القفل أبسط وأصح من أي ذرّي ذكي.",
    summaryEn:
      "The concurrency lesson taught threads, locks, and std::atomic and advised staying on the default ordering, but never explained why that works at all. This lesson opens the memory model: a data race is undefined behavior, not a 'stale value'; the happens-before relation is what makes one thread's write guaranteed visible to another; memory orderings run from the strongest seq_cst through acquire/release for publishing data to relaxed for pure counters; and sometimes a lock is simpler and more correct than any clever atomic.",
    duration: "120 دقيقة",
    source: "https://en.cppreference.com/w/cpp/atomic/memory_order",
    prerequisitesAr: [
      "الخيوط و`jthread` والأقفال و`std::atomic` وسباق البيانات من درس التزامن في الوحدة الثالثة.",
      "السلوك غير المعرّف من الدرس الأول: لماذا «يعمل على جهازي» ليس دليل صحة.",
    ],
    prerequisitesEn: [
      "Threads, jthread, locks, std::atomic, and data races from the unit-three concurrency lesson.",
      "Undefined behavior from lesson one: why 'it works on my machine' is not evidence of correctness.",
    ],
    objectivesAr: [
      "تعريف سباق البيانات بدقة ولماذا هو سلوك غير معرّف يبطل البرنامج كله لا قيمة واحدة.",
      "شرح علاقة يحدث-قبل (`Happens-Before`) وكيف تنشئها الأقفال و`acquire/release` وبدء الخيط وضمّه.",
      "التمييز بين `seq_cst` و`acquire/release` و`relaxed` واختيار الأضعف الكافي ببرهان لا بذوق.",
      "نشر بيانات عادية بأمان عبر علم ذرّي `release/acquire` وشرح لماذا العلم العادي سباق.",
      "قرار موثّق بين قفل وذرّي: قيمة واحدة مستقلة أم علاقة بين قيم يجب أن تبقى متسقة.",
    ],
    objectivesEn: [
      "Define a data race precisely and why it is undefined behavior invalidating the whole program, not one value.",
      "Explain the happens-before relation and how locks, acquire/release, and thread start/join create it.",
      "Distinguish seq_cst, acquire/release, and relaxed, choosing the weakest sufficient ordering by proof, not taste.",
      "Publish ordinary data safely through a release/acquire atomic flag and explain why a plain flag is a race.",
      "Make a documented lock-versus-atomic decision: one independent value, or a relation between values that must stay consistent.",
    ],
    explanationAr: [
      "نموذج الذاكرة (`Memory Model`) هو عقد اللغة معك حول ما تراه الخيوط من كتابات بعضها. قاعدته الأولى صارمة: **سباق البيانات** (`Data Race`) — وصولان متزامنان لموقع ذاكرة واحد، أحدهما كتابة على الأقل، دون تنسيق — سلوك غير معرّف (`Undefined Behavior`)، لا «قد تقرأ قيمة قديمة». الفرق جوهري: المترجم والمعالج يعيدان ترتيب العمليات افتراضًا أن لا سباق، فبرنامج فيه سباق قد ينهار أو يحسب خطأ أو يعمل سنوات ثم يفشل بتحديث مترجم. لهذا لا يوجد «سباق حميد» في `C++`؛ كل مشاركة إما محمية بقفل، أو ذرّية، أو منشورة بعلاقة يحدث-قبل موثقة.",
      "**يحدث-قبل** (`Happens-Before`) هي العلاقة التي تجعل كتابة مرئية بضمان: إذا حدثت الكتابة قبل القراءة بهذه العلاقة، فالقراءة ترى الكتابة أو ما بعدها حتمًا. تنشأ العلاقة من مصادر معدودة: ترتيب البرنامج داخل خيط واحد، وفتح قفل ثم إغلاقه في خيط آخر، وبدء خيط (`jthread`) وضمّه عند موته، وكتابة ذرّية بـ`release` تقرؤها قراءة ذرّية بـ`acquire` على المتغير نفسه. كل ما تعلمته في درس التزامن — قفل يحمي بيانات، وضم خيط قبل قراءة نتيجته — كان بناءً لهذه العلاقة دون تسميتها. من يفهمها يستطيع إثبات صحة كود متزامن بدل تجربته حتى «يبدو أنه يعمل».",
      "ترتيبات الذاكرة (`memory_order`) درجات قوة لهذا العقد. الافتراضي `seq_cst` الأقوى: كل العمليات الذرّية تبدو بترتيب عالمي واحد، والاستدلال به كبرنامج متسلسل، وكلفته غالبًا مقبولة — ابقَ عليه ما لم تقس وتبرهن. `release` عند الكتابة و`acquire` عند القراءة زوج نشر: كل ما كتبه الخيط قبل `release` يصبح مرئيًا لمن قرأ القيمة بـ`acquire`، وهو نمط «جهّز البيانات ثم ارفع العلم» بلا قفل. `relaxed` يضمن ذرّية العملية وحدها بلا أي ترتيب حولها: صحيح لعدّاد إحصائي لا يحرس بيانات أخرى، وكارثي علمًا لنشر بيانات. و`acq_rel` للعمليات قراءة-تعديل-كتابة التي تنشر وتستقبل معًا. الترتيب الأضعف ليس «أسرع دائمًا» بل التزام إثبات أثقل؛ على معالجات كثيرة الفرق صفر وكلفة الخطأ سباق صامت.",
      "متى ذرّي ومتى قفل؟ الذرّي لقيمة واحدة مستقلة: عدّاد، علم إيقاف، حالة بسيطة. القفل لعلاقة بين قيم: رصيدان يجب أن يبقى مجموعهما ثابتًا، أو حاوية وعدّادها، أو أي ثابت (`Invariant`) يمتد عبر أكثر من موقع ذاكرة — لا ذرّي واحد يحرس علاقة. ولاحظ أن `std::atomic` على نوع كبير قد يتحول داخليًا إلى قفل خفي، وأن العمليات الذرّية على `shared_ptr` و`weak_ptr` لها صيغ خاصة. القاعدة العملية التي تختصر الدرس: قلّل المشاركة أولًا، واحمِ العلاقات بقفل، واستخدم ذرّيًا لقيمة واحدة بترتيب افتراضي، ولا تنزل لترتيب أضعف إلا بقياس وبرهان واختبار سباق (`TSan`) أخضر.",
    ],
    explanationEn: [
      "The memory model is the language's contract with you about what threads see of each other's writes. Its first rule is strict: a **data race**—two concurrent accesses to one memory location, at least one a write, without coordination—is undefined behavior, not 'you might read a stale value'. The difference is fundamental: compiler and processor reorder operations assuming no races, so a program with a race may crash, miscompute, or work for years then fail on a compiler upgrade. Hence there is no 'benign race' in C++; every sharing is either lock-protected, atomic, or published through a documented happens-before relation.",
      "**Happens-before** is the relation making a write guaranteed visible: if the write happens-before the read, the read certainly sees that write or a later one. The relation arises from a few sources: program order within one thread, unlocking a mutex then locking it in another thread, starting a thread (jthread) and joining it at its death, and a release atomic write read by an acquire atomic read on the same variable. Everything you learned in the concurrency lesson—a lock guarding data, joining a thread before reading its result—was building this relation without naming it. Whoever understands it can prove concurrent code correct instead of testing it until it 'seems to work'.",
      "Memory orderings (memory_order) are strength grades of this contract. The default seq_cst is strongest: all atomic operations appear in one global order, reasoning is like a sequential program, and its cost is usually acceptable—stay on it unless you measure and prove. release on a write with acquire on a read is a publishing pair: everything the thread wrote before the release becomes visible to whoever read the value with acquire, the 'prepare the data, then raise the flag' pattern without a lock. relaxed guarantees only the operation's own atomicity with no ordering around it: correct for a statistics counter guarding no other data, catastrophic as a data-publishing flag. acq_rel serves read-modify-write operations that publish and receive together. A weaker ordering is not 'always faster' but a heavier proof obligation; on many processors the difference is zero and the cost of error is a silent race.",
      "When atomic, when lock? An atomic for one independent value: a counter, a stop flag, a simple state. A lock for a relation between values: two balances whose sum must stay constant, a container and its count, any invariant spanning more than one memory location—no single atomic guards a relation. Note that std::atomic on a large type may internally become a hidden lock, and atomics on shared_ptr and weak_ptr have special forms. The practical rule compressing the lesson: reduce sharing first, guard relations with a lock, use an atomic for one value at the default ordering, and descend to a weaker ordering only with measurement, proof, and a green race test (TSan).",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّاد ذرّي ونشر آمن",
          en: "Start here: an easy example first—an atomic counter and safe publication",
        },
        paragraphs: {
          ar: [
            "شغّل المثال بـ `g++ -std=c++20 -pthread atomics.cpp -o atomics && ./atomics` وكرره مرات: العدّاد دائمًا `400000` بالضبط رغم أربعة خيوط تزيد معًا، والبيانات المنشورة دائمًا `42`. جرّب بنفسك كسره: اجعل العدّاد `long long` عاديًا وشغّل مرات ولاحظ نقصان المجموع عشوائيًا — هذا سباق البيانات بعينك، ثم أعد الذرّي. وغيّر علم النشر إلى `bool` عادي ولاحظ أنه «يعمل» غالبًا رغم أنه سباق غير معرّف؛ الفرق بين يعمل وصحيح هو درس اليوم كله.",
          ],
          en: [
            "Run the example with g++ -std=c++20 -pthread atomics.cpp -o atomics && ./atomics and repeat it: the counter is always exactly 400000 despite four threads incrementing together, and the published data is always 42. Break it yourself: make the counter a plain long long, run repeatedly, and watch the total fall short randomly—that is a data race with your own eyes—then restore the atomic. Change the publishing flag to a plain bool and note it usually 'works' although it is an undefined race; the difference between working and correct is today's whole lesson.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <atomic>
#include <iostream>
#include <thread>
#include <vector>
int main() {
  std::atomic<long long> counter{0};
  std::vector<std::jthread> pool;
  for (int t = 0; t < 4; ++t)
    pool.emplace_back([&] {
      for (int i = 0; i < 100000; ++i)
        counter.fetch_add(1, std::memory_order_relaxed);
    });
  pool.clear();
  std::cout << "counter=" << counter.load() << '\\n';
  int data = 0;
  std::atomic<bool> ready{false};
  std::jthread producer([&] {
    data = 42;
    ready.store(true, std::memory_order_release);
  });
  std::jthread consumer([&] {
    while (!ready.load(std::memory_order_acquire)) {}
    std::cout << "published data=" << data << '\\n';
  });
}`,
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-4) الترويسات: ذرّيات وإخراج وخيوط وحاوية. (6) عدّاد ذرّي يبدأ صفرًا. (7-12) أربعة خيوط `jthread` كل يزيد العدّاد مئة ألف مرة بـ`fetch_add` وترتيب `relaxed` لأن العدّاد لا يحرس بيانات أخرى فتكفي ذرّية العملية وحدها. (13) مسح الحاوية يضم الخيوط فينشئ يحدث-قبل قبل القراءة. (14) المجموع مضمون `400000` لأن كل زيادة ذرّية لا تضيع. (15-16) بيانات عادية وعلم ذرّي. (17-20) المنتج يكتب البيانات ثم يرفع العلم بـ`release` فينشر كل ما قبلها. (21-24) المستهلك ينتظر العلم بـ`acquire`، فإذا رآه رأى البيانات `42` بضمان يحدث-قبل لا بالحظ.",
            en: "Line by line: (1-4) headers for atomics, output, threads, and the container. (6) an atomic counter starting at zero. (7-12) four jthreads each incrementing the counter a hundred thousand times with fetch_add at relaxed ordering, because the counter guards no other data so the operation's atomicity alone suffices. (13) clearing the container joins the threads, creating happens-before before the read. (14) the total is guaranteed 400000 because no atomic increment is lost. (15-16) ordinary data and an atomic flag. (17-20) the producer writes the data then raises the flag with release, publishing everything before it. (21-24) the consumer waits on the flag with acquire; once it sees it, it sees data 42 by happens-before guarantee, not luck.",
          },
          expectedOutput: "counter=400000\npublished data=42",
        },
      },
      {
        title: {
          ar: "الداخل: إعادة الترتيب ولماذا العلم العادي سباق",
          en: "Inside: reordering and why a plain flag is a race",
        },
        paragraphs: {
          ar: [
            "المترجم والمعالج يعيدان ترتيب قراءات وكتابات الذاكرة العادية بحرية ما دام سلوك الخيط الواحد محفوظًا؛ لهذا قد تصل كتابة العلم العادي إلى خيط آخر قبل كتابة البيانات التي يفترض أن يحرسها، أو تُرفع قراءة البيانات قبل فحص العلم أصلًا. العلم العادي أيضًا سباق بذاته: كتابة وقراءة متزامنتان بلا تنسيق. زوج `release/acquire` يرسم حدًا لا تعبره إعادة الترتيب في الاتجاه الخطر، فيصبح النشر عقدًا لا أمنية. الأسوار (`atomic_thread_fence`) أداة أدق للحالات المتخصصة، لكنها أصعب إثباتًا؛ ابدأ دائمًا بترتيب على العملية نفسها.",
            "اختبر السباقات بأداة لا بعينك: بناء بمعقّم الخيوط (`-fsanitize=thread`) يشغّل كشف سباق وقت التشغيل ويشير إلى موقعي الوصول المتعارضين. اجعله جزءًا من اختبارات أي كود متزامن، مع اختبار ضغط بتكرار عالٍ، لأن السباق الذي لا يظهر في مئة تشغيلة قد يظهر في الإنتاج تحت حمل مختلف.",
          ],
          en: [
            "Compiler and processor freely reorder ordinary memory reads and writes as long as single-thread behavior is preserved; so a plain flag's write may reach another thread before the data write it supposedly guards, or the data read may be hoisted before the flag check entirely. The plain flag is also itself a race: a concurrent write and read with no coordination. The release/acquire pair draws a boundary reordering may not cross in the dangerous direction, making publication a contract, not a hope. Fences (atomic_thread_fence) are a finer tool for specialized cases but harder to prove; always start with ordering on the operation itself.",
            "Test races with a tool, not your eyes: a thread-sanitizer build (-fsanitize=thread) runs race detection at runtime and points at the two conflicting access sites. Make it part of any concurrent code's tests, with high-repetition stress runs, because a race absent in a hundred runs may appear in production under different load.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: سباق البيانات ثغرة لا خطأ حسابي فقط",
            en: "Security: a data race is a vulnerability, not only a miscalculation",
          },
          body: {
            ar: "سباق على طول مخزن أو علم تحقق قد يفتح تجاوز ذاكرة أو تجاوز فحص أمني تحت توقيت مهاجم. عامل كل سباق يرصده `TSan` كثغرة تُصلح وتُختبر، لا كتحذير يُسكَت.",
            en: "A race on a buffer length or a validation flag can open memory overrun or a security-check bypass under attacker timing. Treat every race TSan reports as a vulnerability to fix and test, not a warning to silence.",
          },
        },
      },
      {
        title: {
          ar: "جدول قرار: أي ترتيب ذاكرة لأي مشاركة؟",
          en: "Decision table: which memory ordering for which sharing?",
        },
        paragraphs: {
          ar: [
            "ابدأ من الأقوى وانزل فقط ببرهان مكتوب: ما البيانات التي يحرسها هذا الذرّي، ومن يقرؤها، وما علاقة يحدث-قبل التي تثبت الرؤية؟ إن لم تستطع كتابة البرهان فابقَ على الافتراضي أو القفل.",
          ],
          en: [
            "Start from the strongest and descend only with a written proof: what data does this atomic guard, who reads it, and what happens-before relation proves visibility? If you cannot write the proof, stay on the default or the lock.",
          ],
        },
        table: {
          title: {
            ar: "اختيار ترتيب الذاكرة",
            en: "Choosing a memory ordering",
          },
          headers: {
            ar: ["المشاركة", "الترتيب أو الأداة", "لماذا يكفي"],
            en: ["Sharing", "Ordering or tool", "Why it suffices"],
          },
          rows: [
            {
              cellsAr: [
                "علاقة بين قيم أو ثابت متعدد المواقع",
                "قفل `mutex` مع `lock_guard`",
                "الذرّي يحرس قيمة لا علاقة؛ القفل يبني يحدث-قبل كاملًا",
              ],
              cellsEn: [
                "A relation between values or a multi-location invariant",
                "A mutex with lock_guard",
                "An atomic guards a value, not a relation; the lock builds full happens-before",
              ],
            },
            {
              cellsAr: [
                "قيمة واحدة وحالة بسيطة دون برهان خاص",
                "`seq_cst` الافتراضي",
                "ترتيب عالمي واحد واستدلال متسلسل وكلفة مقبولة غالبًا",
              ],
              cellsEn: [
                "One value, simple state, no special proof",
                "The default seq_cst",
                "One global order, sequential reasoning, usually acceptable cost",
              ],
            },
            {
              cellsAr: [
                "نشر بيانات مجهزة بعلم جاهزية",
                "كتابة `release` وقراءة `acquire`",
                "كل ما قبل الرفع مرئي بضمان لمن رأى العلم",
              ],
              cellsEn: [
                "Publishing prepared data with a readiness flag",
                "release store, acquire load",
                "Everything before the raise is guaranteed visible to whoever saw the flag",
              ],
            },
            {
              cellsAr: [
                "عدّاد إحصائي لا يحرس شيئًا آخر",
                "`relaxed`",
                "ذرّية العملية وحدها هي كل المطلوب",
              ],
              cellsEn: [
                "A statistics counter guarding nothing else",
                "relaxed",
                "The operation's atomicity alone is all that is needed",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "علم bool عادي لنشر بيانات بين خيطين",
          en: "A plain bool flag publishing data between threads",
        },
        body: {
          ar: "سباق على العلم نفسه وإعادة ترتيب قد تقدّمه على البيانات. علم ذرّي بـ`release/acquire` أو قفل، ولا ثالث لهما.",
          en: "A race on the flag itself, and reordering may move it ahead of the data. An atomic flag with release/acquire, or a lock; there is no third option.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "relaxed في كل مكان طلبًا للسرعة دون قياس",
          en: "relaxed everywhere chasing speed without measurement",
        },
        body: {
          ar: "على معالجات كثيرة لا فرق أصلًا، وكلفة الخطأ سباق صامت. قِس أولًا، وبرهن، واختبر بـ`TSan`، وإلا ابقَ على `seq_cst`.",
          en: "On many processors there is no difference at all, and the cost of error is a silent race. Measure first, prove, test with TSan, or stay on seq_cst.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ذرّيان منفصلان لحماية علاقة واحدة",
          en: "Two separate atomics guarding one relation",
        },
        body: {
          ar: "رصيدان ذرّيان قد يُقرآن في لحظتين مختلفتين فينكسر ثبات المجموع. العلاقة يحرسها قفل واحد حول العمليتين معًا.",
          en: "Two atomic balances can be read at two different moments, breaking the constant sum. A relation is guarded by one lock around both operations together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّاد طلبات ذرّي ببرهان ترتيب",
          en: "Exercise 1: an atomic request counter with an ordering proof",
        },
        prompt: {
          ar: "حاكِ خادمًا: ثمانية خيوط كل يعالج خمسين ألف طلب ويزيد عدّاد طلبات ذرّيًا، ثم اطبع المجموع. اكتب تعليقًا من سطرين يبرهن لماذا يكفي `relaxed` هنا، ومتى كان سيصبح غير كافٍ.",
          en: "Simulate a server: eight threads each handling fifty thousand requests and incrementing an atomic request counter, then print the total. Write a two-line comment proving why relaxed suffices here, and when it would stop sufficing.",
        },
        requirements: {
          ar: [
            "المجموع المطبوع `400000` بالضبط في كل تشغيلة.",
            "التعليق يذكر أن العدّاد لا يحرس بيانات أخرى، وأن حراسته بيانات كانت تتطلب `release/acquire` أو قفلًا.",
          ],
          en: [
            "The printed total is exactly 400000 on every run.",
            "The comment states the counter guards no other data, and that guarding data would require release/acquire or a lock.",
          ],
        },
        hint: {
          ar: "انسخ نصف مثال الدرس الأول وبدّل الأعداد؛ البرهان أهم من الشيفرة هنا.",
          en: "Copy the first half of the lesson example and change the numbers; the proof matters more than the code here.",
        },
        solution: {
          language: "cpp",
          code: `#include <atomic>
#include <iostream>
#include <thread>
#include <vector>
int main() {
  // relaxed يكفي: العدّاد لا يحرس بيانات أخرى،
  // والمطلوب ذرّية الزيادة وحدها. لو حرس بيانات
  // لاحتاج release/acquire أو قفلًا.
  std::atomic<long long> requests{0};
  std::vector<std::jthread> workers;
  for (int t = 0; t < 8; ++t)
    workers.emplace_back([&] {
      for (int i = 0; i < 50000; ++i)
        requests.fetch_add(1, std::memory_order_relaxed);
    });
  workers.clear();
  std::cout << "requests=" << requests.load() << '\\n';
}`,
          explanation: {
            ar: "ثمانية خيوط في خمسين ألف زيادة ذرّية تعطي `400000` مضمونة، والتعليق يوثق حدود كفاية `relaxed`.",
            en: "Eight threads times fifty thousand atomic increments give a guaranteed 400000, and the comment documents the limits of relaxed sufficiency.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحويل بين رصيدين بقفل واحد",
          en: "Exercise 2: a transfer between two balances under one lock",
        },
        prompt: {
          ar: "رصيدان مجموعهما ثابت، وخيوط تنقل مبلغًا ذهابًا وإيابًا بينهما مرات كثيرة. نفّذ النقل بقفل واحد يحرس الرصيدين معًا، واطبع المجموع النهائي، واشرح لماذا رصيدان ذرّيان منفصلان لا يكفيان رغم ذرّية كل عملية.",
          en: "Two balances with a constant sum, and threads transferring an amount back and forth many times. Implement the transfer with one lock guarding both balances together, print the final sum, and explain why two separate atomic balances do not suffice despite each operation being atomic.",
        },
        requirements: {
          ar: [
            "المجموع النهائي يساوي الابتدائي بالضبط في كل تشغيلة.",
            "القفل يغطي الخصم والإضافة معًا داخل نطاق واحد بـ`lock_guard` أو `scoped_lock`.",
            "الشرح يسمّي الثابت (`Invariant`) علاقةً لا قيمة واحدة.",
          ],
          en: [
            "The final sum equals the initial sum exactly on every run.",
            "The lock covers debit and credit together in one scope via lock_guard or scoped_lock.",
            "The explanation names the invariant as a relation, not one value.",
          ],
        },
        hint: {
          ar: "الذرّي يجعل كل عملية غير قابلة للتجزئة، لكنه لا يجعل عمليتين عملية واحدة؛ القفل يفعل.",
          en: "An atomic makes each operation indivisible, but does not make two operations one; the lock does.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <mutex>
#include <thread>
#include <vector>
int main() {
  long long a = 100000, b = 100000;
  std::mutex m;
  auto transfer = [&](long long& from, long long& to) {
    for (int i = 0; i < 50000; ++i) {
      std::lock_guard<std::mutex> lock(m);
      from -= 1;
      to += 1;
    }
  };
  {
    std::jthread t1([&] { transfer(a, b); });
    std::jthread t2([&] { transfer(b, a); });
  }
  std::cout << "a=" << a << " b=" << b << " sum=" << a + b << '\\n';
}`,
          explanation: {
            ar: "قفل واحد يجعل الخصم والإضافة خطوة واحدة لا تُقاطع، فيبقى المجموع `200000`؛ ذرّيان منفصلان كانا سيتركان لحظة بين العمليتين ينكسر فيها الثابت لمن يقرأ.",
            en: "One lock makes debit and credit a single uninterruptible step, keeping the sum 200000; two separate atomics would leave a moment between operations where the invariant is broken for any reader.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سباق البيانات سلوك غير معرّف يبطل البرنامج، لا قيمة قديمة تُحتمل.",
      "يحدث-قبل هي ضمان الرؤية، وتنشأ من الأقفال و`release/acquire` وبدء الخيط وضمّه.",
      "`seq_cst` افتراضيًا، و`release/acquire` للنشر، و`relaxed` لعدّاد لا يحرس شيئًا.",
      "الذرّي لقيمة واحدة والقفل لعلاقة؛ لا ذرّي يحرس ثابتًا متعدد المواقع.",
      "كل كود متزامن يُختبر بـ`TSan` وضغط متكرر، لا بتشغيلة واحدة ناجحة.",
    ],
    takeawaysEn: [
      "A data race is undefined behavior invalidating the program, not a tolerable stale value.",
      "Happens-before is the visibility guarantee, arising from locks, release/acquire, and thread start/join.",
      "seq_cst by default, release/acquire for publication, relaxed for a counter guarding nothing.",
      "An atomic for one value, a lock for a relation; no atomic guards a multi-location invariant.",
      "All concurrent code is tested with TSan and repeated stress, not one successful run.",
    ],
    glossary: [
      {
        term: "Data Race",
        definition: {
          ar: "وصولان متزامنان لموقع واحد أحدهما كتابة دون تنسيق؛ سلوك غير معرّف يبطل ضمانات البرنامج كله.",
          en: "Two concurrent accesses to one location, one a write, without coordination; undefined behavior voiding the whole program's guarantees.",
        },
      },
      {
        term: "Happens-Before",
        definition: {
          ar: "علاقة ترتيب تجعل كتابة مرئية بضمان لقراءة لاحقة، تنشأ من قفل أو `release/acquire` أو بدء خيط وضمّه.",
          en: "An ordering relation making a write guaranteed visible to a later read, arising from a lock, release/acquire, or thread start/join.",
        },
      },
      {
        term: "memory_order",
        definition: {
          ar: "درجة قوة ترتيب العملية الذرّية: `seq_cst` الأقوى، ثم `acquire/release` للنشر، ثم `relaxed` للذرّية وحدها.",
          en: "The ordering strength of an atomic operation: seq_cst strongest, then acquire/release for publication, then relaxed for atomicity alone.",
        },
      },
      {
        term: "Atomic",
        definition: {
          ar: "عملية على قيمة واحدة غير قابلة للتجزئة ولا تتسابق بمعنى سباق البيانات، بترتيب ذاكرة يختاره المبرمج.",
          en: "An indivisible operation on one value that does not race in the data-race sense, with a programmer-chosen memory ordering.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-memory-model-atomics-demo.cpp
// التشغيل: g++ -std=c++20 -Wall -Wextra -pthread demo.cpp -o demo && ./demo
#include <atomic>
#include <iostream>
#include <thread>

int main() {
  std::atomic<bool> ready{false};
  int payload = 0;  // بيانات عادية يحميها ترتيب الذاكرة
  std::thread producer([&] {
    payload = 42;
    ready.store(true, std::memory_order_release);  // كل ما قبلها يظهر قبل العلم
  });
  std::thread consumer([&] {
    while (!ready.load(std::memory_order_acquire)) { /* انتظار */ }
    std::cout << "consumer sees payload=" << payload << "\\n";  // مضمون 42
  });
  producer.join();
  consumer.join();
  return 0;
}
// المخرج المتوقع:
// consumer sees payload=42`,
    quiz: [
      {
        questionAr:
          "خيط يكتب `data = 42` ثم `ready = true` بعلم `bool` عادي، وخيط آخر ينتظر العلم ثم يقرأ البيانات، ويعمل البرنامج في كل اختبار. ما الحكم المهني؟",
        questionEn:
          "A thread writes data = 42 then ready = true with a plain bool flag; another waits on the flag then reads the data, and the program works in every test. What is the professional verdict?",
        optionsAr: [
          "صحيح ما دام يعمل في الاختبارات كلها",
          "صحيح على معالجات x86 وخاطئ على غيرها فقط",
          "يحتاج `volatile` على العلم فيصبح آمنًا",
          "سباق بيانات وسلوك غير معرّف: العلم العادي يتسابق، وإعادة الترتيب قد تقدّمه على البيانات؛ يلزم علم ذرّي `release/acquire` أو قفل",
        ],
        optionsEn: [
          "Correct as long as it works in all tests",
          "Correct on x86 processors and wrong only elsewhere",
          "It needs volatile on the flag to become safe",
          "A data race and undefined behavior: the plain flag races, and reordering may move it ahead of the data; an atomic release/acquire flag or a lock is required",
        ],
        answer: 3,
        explanationAr:
          "العلم العادي وصول متزامن كتابة وقراءة بلا تنسيق فهو سباق، ولا علاقة يحدث-قبل تضمن رؤية البيانات؛ `volatile` لا يبني أيًا منهما.",
        explanationEn:
          "The plain flag is a concurrent write/read with no coordination, hence a race, and no happens-before guarantees data visibility; volatile builds neither.",
      },
      {
        questionAr:
          "عدّاد إحصائي ذرّي يزيد من خيوط كثيرة ولا يحرس أي بيانات أخرى، والمجموع يُقرأ بعد ضم الخيوط. أي ترتيب يكفي ببرهان؟",
        questionEn:
          "An atomic statistics counter incremented from many threads guards no other data, and the total is read after joining the threads. Which ordering suffices by proof?",
        optionsAr: [
          "`relaxed`: المطلوب ذرّية الزيادة وحدها، والضم يبني يحدث-قبل قبل القراءة النهائية",
          "`seq_cst` فقط، فالأضعف دائمًا خطأ",
          "`acquire` على كل زيادة",
          "لا ترتيب يكفي؛ يلزم قفل حول كل زيادة",
        ],
        optionsEn: [
          "relaxed: only the increment's atomicity is needed, and joining builds happens-before before the final read",
          "Only seq_cst; weaker is always wrong",
          "acquire on every increment",
          "No ordering suffices; a lock around every increment is required",
        ],
        answer: 0,
        explanationAr:
          "حين لا يحرس الذرّي بيانات أخرى تكفي ذرّية العملية، والقراءة بعد الضم مضمونة الرؤية بعلاقة الضم.",
        explanationEn:
          "When the atomic guards no other data, the operation's atomicity suffices, and reading after join is guaranteed visible by the join relation.",
      },
      {
        questionAr:
          "رصيدان ذرّيان منفصلان ينقل بينهما خيط بعمليتين ذرّيتين، وخيط مراقبة يقرأ مجموعهما فيراه ناقصًا لحظيًا. ما العلة والإصلاح؟",
        questionEn:
          "Two separate atomic balances are transferred between by two atomic operations, and a monitoring thread reading their sum sees it momentarily short. What is the flaw and the fix?",
        optionsAr: [
          "الذرّيات بطيئة؛ الإصلاح `relaxed`",
          "الثابت علاقة بين قيمتين لا تحرسها ذرّية كل عملية وحدها؛ الإصلاح قفل واحد حول النقل والقراءة معًا",
          "المجموع يحتاج `seq_cst` على القراءتين فقط",
          "المراقبة يجب أن تنام بين القراءتين",
        ],
        optionsEn: [
          "Atomics are slow; fix with relaxed",
          "The invariant is a relation between two values that each operation's atomicity alone does not guard; fix with one lock around transfer and reading together",
          "The sum needs seq_cst on the two reads only",
          "The monitor should sleep between the two reads",
        ],
        answer: 1,
        explanationAr:
          "بين الخصم والإضافة لحظة ينكسر فيها الثابت لمن يقرأ؛ القفل الواحد يجعل النقل خطوة واحدة والقراءة متسقة.",
        explanationEn:
          "Between debit and credit there is a moment where the invariant is broken for any reader; one lock makes the transfer a single step and the read consistent.",
      },
      {
        questionAr:
          "زميل يقترح تحويل كل ذرّيات المشروع إلى `relaxed` لأن «الأقوى أبطأ دائمًا». ما الرد المهني الأدق؟",
        questionEn:
          "A colleague proposes converting all the project's atomics to relaxed because 'stronger is always slower'. What is the most accurate professional reply?",
        optionsAr: [
          "موافقة فورية فالأداء أولًا",
          "رفض مطلق فالأضعف ممنوع دائمًا",
          "الفرق على معالجات كثيرة صفر، وكل نزول يحتاج قياسًا يثبت كلفة وبرهان صحة واختبار `TSan`؛ الافتراضي `seq_cst` حتى يثبت العكس",
          "التحويل إلى أقفال في كل مكان بدلًا من ذلك",
        ],
        optionsEn: [
          "Immediate agreement; performance first",
          "Absolute refusal; weaker is always forbidden",
          "On many processors the difference is zero, and each descent needs measurement proving cost, a correctness proof, and TSan testing; seq_cst stays default until proven otherwise",
          "Converting everything to locks instead",
        ],
        answer: 2,
        explanationAr:
          "الترتيب الأضعف التزام إثبات لا مكسب مضمون؛ القياس والبرهان والاختبار شروط النزول عن الافتراضي.",
        explanationEn:
          "A weaker ordering is a proof obligation, not a guaranteed gain; measurement, proof, and testing are the conditions for descending from the default.",
      },
    ],
  },
];
