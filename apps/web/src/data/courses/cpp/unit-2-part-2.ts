import type { CourseLesson } from "@/data/course-types";

export const cppUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "cpp-templates-concepts",
    titleAr:
      "القوالب والمفاهيم: قوالب دوال وأصناف واستنتاج وتخصص وقيود `C++20`",
    titleEn:
      "Templates and concepts: function and class templates, deduction, specialization, and C++20 constraints",
    summaryAr:
      "كل ما استخدمته في هذه الوحدة كان قالبًا: `vector<T>` و`unique_ptr<T>` و`sort` بلامدا، والمكتبة القياسية نفسها مكتبة قوالب. القالب (`Template`) وصفة يولّد منها المترجم كودًا متخصصًا لكل نوع تستخدمه فعليًا، فيجمع عمومية الكود الواحد وأداء الكود المكتوب يدويًا لكل نوع دون كلفة تشغيل. في هذا الدرس نكتب قوالب دوال وأصناف، ونفهم استنتاج وسائط القالب (`Deduction`) وحدوده، والتخصص (`Specialization`) الكامل والجزئي تمهيدًا، ثم مفاهيم `C++20` (`Concepts`) وقيودها التي تعلن متطلبات النوع صراحة فتحوّل أخطاء قالبية مرعبة من مئات الأسطر إلى رسالة واضحة: النوع لا يحقق المفهوم المطلوب. ونختم بمهارة قراءة أخطاء القوالب: ابدأ من أول سطر وحدد القيد أو العملية المفقودة بدل قراءة السيل كله. وستوظف قالبًا مقيدًا بمفهوم في مشروع الوحدة لعدّ السجلات بحسب مفاتيح متعددة بمنطق واحد، فترى قيمة القيود في كود حقيقي لا أمثلة معزولة.",
    summaryEn:
      "Everything you used in this unit was a template: vector<T>, unique_ptr<T>, sort with a lambda—and the standard library itself is a template library. A template is a recipe from which the compiler generates specialized code for each type you actually use, combining one codebase's generality with hand-written-per-type performance at zero runtime cost. In this lesson we write function and class templates, understand template argument deduction and its limits, meet full and partial specialization, then C++20 concepts and constraints declaring type requirements explicitly, turning terrifying hundred-line template errors into a clear message: the type does not satisfy the required concept. We finish with the skill of reading template errors: start from the first line and identify the missing constraint or operation instead of reading the whole flood.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/constraints",
    prerequisitesAr: [
      "استخدام حاويات ومؤشرات ذكية قالبية من دروس الوحدة، ولامدا بمعاملات `auto` من درس الخوارزميات.",
      "أصناف ودوال عادية وتحميل زائد (`Overloading`)، وفكرة أن النوع قد لا يدعم عملية كالجمع أو المقارنة.",
      "الإحالة الكاملة تمهيدًا من درس النقل: مرجع الإحالة `T&&` في القوالب و`std::forward`.",
    ],
    prerequisitesEn: [
      "Using templated containers and smart pointers from this unit, and lambdas with auto parameters from the algorithms lesson.",
      "Ordinary classes, functions and overloading, and that a type may not support an operation like addition or comparison.",
      "Perfect forwarding in preview from the move lesson: forwarding references T&& in templates and std::forward.",
    ],
    objectivesAr: [
      "كتابة قالب دالة وقالب صنف واستخدامهما بأنواع متعددة مع فهم التوليد لكل نوع مستخدم فعليًا.",
      "التنبؤ باستنتاج وسائط القالب ومتى يفشل أو يستنتج نوعًا غير مقصود كمرجع أو `const`.",
      "استخدام التخصص الكامل والجزئي تمهيدًا لحالات نوعية خاصة دون كسر واجهة القالب العام.",
      "تقييد القوالب بمفاهيم `C++20` جاهزة ومخصصة لتوثيق المتطلبات والحصول على أخطاء واضحة مبكرة.",
      "قراءة خطأ قالبي منهجيًا: أول سطر، والقيد أو العملية المفقودة، وموضع الاستدعاء في كودك.",
    ],
    objectivesEn: [
      "Write a function template and a class template and use them with multiple types, understanding generation per actually used type.",
      "Predict template argument deduction and when it fails or deduces an unintended type such as a reference or const.",
      "Use full and partial specialization in preview for special type cases without breaking the general template interface.",
      "Constrain templates with ready and custom C++20 concepts to document requirements and get clear early errors.",
      "Read a template error methodically: first line, the missing constraint or operation, and the call site in your code.",
    ],
    explanationAr: [
      "القالب وصفة وقت ترجمة لا كود تشغيل: `template <class T> T maximum(T a, T b)` لا يولّد شيئًا وحده، وحين تناديه بأعداد صحيحة يولّد المترجم نسخة `int`، وبسلاسل نسخة `string`، وكل نسخة كود عادي سريع بلا إحالة افتراضية ولا فحص نوع وقت تشغيل. هذا هو تعدد الأشكال وقت الترجمة (`Compile-Time Polymorphism`) مقابل تعدد أشكال الواجهات الافتراضية وقت التشغيل من درس الملكية: القالب حين تُعرف الأنواع عند الترجمة وتريد أداءً أقصى وعمومية، والافتراضي حين يقرر التشغيل النوع الفعلي من بيانات خارجية. الثمن معروف: كود القوالب يعيش غالبًا في ملفات ترويسة (`Headers`) لأن المترجم يحتاج الوصفة عند كل استخدام، وزمن ترجمة أطول، وحجم ثنائي أكبر بتعدد النسخ، ورسائل خطأ تاريخيًا مرعبة خففتها المفاهيم.",
      "استنتاج وسائط القالب (`Deduction`) يخمن `T` من وسائط النداء: `maximum(3, 7)` يستنتج `int`، و`maximum(3, 7.5)` يفشل لتعارض `int` و`double` ما لم تحدد النوع صراحة `maximum<double>(3, 7.5)` أو تجعل المعاملات نوعين مستقلين. قواعد دقيقة تحكم الاستنتاج: معامل `T` بالقيمة يسقط `const` والمرجع فيستنتج نوعًا نظيفًا، ومعامل `T&` يحفظ `const`، ومعامل الإحالة `T&&` يستنتج مرجعًا من `lvalue` وقيمة من `rvalue` كما رأيت في الإحالة الكاملة. واستنتاج وسائط صنف (`CTAD`) منذ `C++17` يخمن نوع حاوية من منشئها: `vector v{1,2,3}` يستنتج `vector<int>`، و`pair p{1, 'x'}` يستنتج نوعيه. حين يفاجئك سلوك قالبي اسأل أولًا: ماذا استُنتج `T` فعلًا؟ نصف ألغاز القوالب إجابته هناك.",
      "التخصص (`Specialization`) استثناء نوعي من الوصفة العامة: تخصص كامل لنوع بعينه كمعالجة `bool` أو سلسلة `C`، وتخصص جزئي لنمط أنواع كمؤشرات `T*` أو حاويات `vector<T>`. المكتبة تستخدمه في `hash` لأنواعك وسمات الأنواع (`Type Traits`)، وستستخدمه نادرًا في كود التطبيق لكنك تقرؤه في المكتبات ورسائل الخطأ. حذار تخصص قالب دالة؛ الممارسة المفضلة تحميل زائد عادي أو تخصص صنف مساعد، لأن تخصص الدوال يتفاعل مع الاستنتاج بطرق مفاجئة. وقاعدة تصميم: واجهة القالب العامة عقد واحد لكل الأنواع، والتخصص يحسّن التنفيذ دون تغيير المعنى الظاهر، وإلا فاجأت مستخدمين بسلوك مختلف لنوع واحد خلسة.",
      "مفاهيم `C++20` (`Concepts`) قيود مسماة على معاملات القالب تعلن ما يجب أن يدعمه النوع: `template <std::integral T>` يقبل الأعداد الصحيحة فقط، و`std::sortable` و`std::ranges::range` و`std::invocable` من المكتبة، ومفهومك الخاص يعرّف بتعبير `requires` يفحص عمليات مطلوبة كأن يدعم النوع الجمع والمقارنة وإخراجًا لتيار. المكسب ثلاثي: توثيق متطلبات في التوقيع نفسه بدل تعليق، وخطأ ترجمة مبكر واضح يقول إن النوع لا يحقق المفهوم بدل فشل عميق داخل جسم القالب، واختيار تحميل زائد بحسب القيود الأقوى. قبل المفاهيم كانت تقنية `SFINAE` تحقق بعض هذا بتشفير مرعب؛ اليوم اكتب القيد مقروءًا. صمّم مفهومك بأضيق متطلبات كافية لعملياتك فعلًا، فالقيد الأوسع من اللازم يرفض أنواعًا صالحة، والأضيق يعيد أخطاء العمق القديمة.",
    ],
    explanationEn: [
      "A template is a compile-time recipe, not runtime code: template <class T> T maximum(T a, T b) generates nothing alone, and when called with integers the compiler generates an int version, with strings a string version, each ordinary fast code with no virtual dispatch or runtime type checking. This is compile-time polymorphism versus the runtime virtual-interface polymorphism from the ownership lesson: templates when types are known at compilation and you want maximum performance and generality, virtual when runtime data decides the actual type. The price is known: template code usually lives in headers because the compiler needs the recipe at each use, longer compile times, larger binaries from multiple versions, and historically terrifying error messages that concepts have softened.",
      'Template argument deduction guesses T from call arguments: maximum(3, 7) deduces int, and maximum(3, 7.5) fails on conflicting int and double unless you specify the type explicitly maximum<double>(3, 7.5) or make parameters two independent types. Precise rules govern deduction: a by-value T parameter drops const and reference, deducing a clean type; a T& parameter preserves const; a forwarding T&& deduces a reference from an lvalue and a value from an rvalue as you saw in perfect forwarding. Class template argument deduction since C++17 guesses a container\'s type from its constructor: vector v{1,2,3} deduces vector<int>, and pair p{1, "x"} deduces both types. When template behavior surprises you ask first: what was T actually deduced as? Half of template mysteries are answered there.',
      "Specialization is a type-specific exception to the general recipe: full specialization for one exact type like handling bool or a C string, partial specialization for a pattern of types like pointers T* or containers vector<T>. The library uses it in hash for your types and in type traits, and you will use it rarely in application code but read it in libraries and error messages. Beware specializing function templates; preferred practice is ordinary overloading or specializing a helper class, because function specialization interacts with deduction surprisingly. A design rule: the general template interface is one contract for all types, and specialization improves implementation without changing visible meaning, lest you surprise users with secretly different behavior for one type.",
      "C++20 concepts are named constraints on template parameters declaring what a type must support: template <std::integral T> accepts only integral types; std::sortable, std::ranges::range and std::invocable come from the library; and your own concept is defined with a requires expression checking needed operations, such as supporting addition, comparison, and stream output. The gain is triple: requirements documented in the signature itself instead of a comment, an early clear compile error saying the type does not satisfy the concept instead of deep failure inside the template body, and overload selection by stronger constraints. Before concepts, the SFINAE technique achieved some of this in terrifying encoding; today write the constraint readably. Design your concept with the narrowest requirements sufficient for your actual operations: an over-wide constraint rejects valid types, an over-narrow one restores the old deep errors.",
    ],
    sections: [
      {
        title: {
          ar: "قالب دالة وصنف: وصفة واحدة وأنواع متعددة",
          en: "Function and class templates: one recipe, many types",
        },
        paragraphs: {
          ar: [
            "المثال يجمع قالب دالة يستنتج نوعه وقالب صنف `Box<T>` يخزّن قيمة من أي نوع وينقلها. لاحظ أن عمليات القالب تفرض متطلبات ضمنية: `maximum` يحتاج `operator<`، و`Box` يحتاج نقلًا أو نسخًا بحسب الاستخدام، ونوع لا يدعم العملية يفشل عند التوليد لا عند تعريف القالب. لهذا قد يترجم قالبك بنجاح شهورًا ثم ينفجر مع أول نوع جديد يكشف متطلبًا خفيًا؛ المفاهيم في القسم التالي تعلن هذه المتطلبات مقدمًا. ولاحظ `typename` قبل نوع تابع لمعامل قالب كـ`typename T::value_type` حين تخبر المترجم أن الاسم نوع لا عضو ساكن، وهي نقطة قراءة متكررة في كود المكتبات.",
            "صمّم قالبك بواجهة صغيرة ومتطلبات قليلة: كل عملية تطلبها من `T` تضيّق الأنواع المقبولة. قالب يعمل بـ`<` فقط أوسع من قالب يطلب جمعًا وطباعة ومقارنة معًا. وفضّل تمرير `const T&` للقراءة و`T` بالقيمة حين ستخزّن وتنقل كما تعلمت، ومرجع إحالة مع `forward` حين تمرّر لمنشئ آخر. وقوالب الأصناف ذات معاملات غير نوعية (`Non-Type Parameters`) كـ`array<T, N>` و`Buffer<N>` تدمج قيمة وقت ترجمة في النوع نفسه، فتختلف `array<int,3>` و`array<int,4>` نوعيًا ويمنع المترجم خلطهما، وهي قوة لسلامة الأحجام والوحدات.",
          ],
          en: [
            "The example combines a function template deducing its type and a class template Box<T> storing a value of any type and moving it. Notice template operations impose implicit requirements: maximum needs operator<, Box needs move or copy per use, and a type lacking the operation fails at generation, not at template definition. Hence your template may compile for months then explode with the first new type exposing a hidden requirement; concepts in the next section declare these requirements ahead. Note typename before a type dependent on a template parameter, as in typename T::value_type, telling the compiler the name is a type not a static member—a recurring reading point in library code.",
            "Design your template with a small interface and few requirements: every operation demanded of T narrows accepted types. A template working with < alone is wider than one demanding addition, printing and comparison together. Prefer const T& for reading, T by value when storing and moving as you learned, and a forwarding reference with forward when passing to another constructor. Class templates with non-type parameters like array<T,N> and Buffer<N> embed a compile-time value in the type itself, so array<int,3> and array<int,4> differ type-wise and the compiler prevents mixing them—power for size and unit safety.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <utility>
template <class T>
const T& maximum(const T& a, const T& b) {
  return a < b ? b : a;                 // requires operator<
}
template <class T>
class Box {
 public:
  explicit Box(T value) : value_(std::move(value)) {}
  const T& get() const { return value_; }
  T take() { return std::move(value_); }
 private:
  T value_;
};
int main() {
  std::cout << maximum(3, 7) << ' ' << maximum(2.5, 1.5) << '\\n';
  std::cout << maximum(std::string("cpp"), std::string("stl")) << '\\n';
  Box<std::string> box("sanad");
  Box deduced(42);                      // CTAD: Box<int>
  std::cout << box.get() << ' ' << deduced.get() << '\\n';
}`,
          explanation: {
            ar: "وصفة واحدة تولّد نسخًا لأعداد وعشريات وسلاسل، وصنف قالب يخزّن أي نوع مع استنتاج نوعه من المنشئ منذ `C++17`.",
            en: "One recipe generates versions for integers, doubles and strings, and a class template stores any type with its type deduced from the constructor since C++17.",
          },
          expectedOutput: "7 2.5\nstl\nsanad 42",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القالب لا يولّد إلا ما يُستخدم",
            en: "Note: a template generates only what is used",
          },
          body: {
            ar: "دالة عضو قالبية لا تُستدعى لا تُولَّد ولا تُفحص عملياتها على نوعك؛ قد يخفي صنفك خطأ في عضو غير مستخدم حتى أول استدعاء. اختبر أعضاء قوالبك بأنواع حقيقية مبكرًا.",
            en: "A templated member function never called is never generated nor are its operations checked on your type; your class may hide a bug in an unused member until first call. Test template members with real types early.",
          },
        },
      },
      {
        title: {
          ar: "المفاهيم والقيود: متطلبات معلنة وأخطاء واضحة",
          en: "Concepts and constraints: declared requirements and clear errors",
        },
        paragraphs: {
          ar: [
            "المفهوم المخصص في المثال يعلن أن النوع قابل للجمع والمقارنة، فيقبل الأعداد ويرفض سلسلة لا تجمع بمعنى حسابي مقصود أو صنفًا بلا عمليات، ورسالة الخطأ عند الرفض تسمّي المفهوم والعملية المفقودة عند موضع النداء لا داخل جسم القالب بعد مئات الأسطر. مفاهيم المكتبة في `<concepts>` و`<ranges>` و`<iterator>` تغطي الشائع: `integral` و`floating_point` و`copyable` و`movable` و`sortable` و`range`، فابدأ بها قبل كتابة مفهومك. وصيغ التقييد متعددة متكافئة: معامل مقيد `template <std::integral T>`، أو `requires` بعد المعاملات، أو معامل `auto` مقيد في دالة عادية الشكل، اختر أوضحها لفريقك والتزمها.",
            "القيود تغيّر اختيار التحميل الزائد أيضًا: نسختان من دالة إحداهما مقيدة بمفهوم أقوى تُختار حين يحققه النوع، فيمكنك معالجة مدى مرتب بخوارزمية لوغاريتمية وغير مرتب بخطية بواجهة واحدة. لكن الإفراط في المفاهيم الدقيقة يجزّئ واجهتك ويصعّب الاستخدام؛ قيّد بالمتطلبات التي تستخدمها عملياتك فعلًا لا بصورة النوع المثالية في ذهنك. واختبر مفهومك بأنواع تقبله وأخرى ترفضه عمدًا بـ`static_assert` على تحققه وعدمه، فالمفهوم عقد يستحق اختبارًا كأي واجهة. وحين يرفض مفهوم نوعًا توقعته مقبولًا اقرأ رسالة القيد الفرعي الفاشل؛ غالبًا عملية واحدة مفقودة أو `const` في موضع غير متوقع.",
          ],
          en: [
            "The custom concept in the example declares a type addable and comparable, accepting numbers and rejecting a string without intended arithmetic addition or a class lacking operations, and the rejection error names the concept and missing operation at the call site, not inside the template body hundreds of lines later. Library concepts in <concepts>, <ranges> and <iterator> cover the common: integral, floating_point, copyable, movable, sortable, range—start with them before writing your own. Constraint syntaxes are equivalent: a constrained parameter template <std::integral T>, a requires clause after parameters, or a constrained auto parameter in ordinary-looking function form; choose your team's clearest and keep to it.",
            "Constraints also change overload selection: two function versions, one constrained by a stronger concept, select the stronger when the type satisfies it, letting you handle a sorted range logarithmically and unsorted linearly behind one interface. But excessive fine-grained concepts fragment your interface and hinder use; constrain by requirements your operations actually use, not your mental ideal type portrait. Test your concept with types accepting and deliberately rejecting it via static_assert on satisfaction and its negation; a concept is a contract deserving tests like any interface. When a concept rejects a type you expected accepted, read the failing sub-constraint message; usually one missing operation or a const in an unexpected place.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <concepts>
#include <iostream>
#include <string>
template <class T>
concept Addable = requires(T a, T b) {
  { a + b } -> std::convertible_to<T>;
  { a < b } -> std::convertible_to<bool>;
};
template <Addable T>
T clampAdd(T a, T b, T limit) {
  T sum = a + b;
  return sum < limit ? sum : limit;
}
template <std::integral T>
T twice(T x) { return x + x; }
int main() {
  std::cout << clampAdd(30, 25, 50) << ' ' << clampAdd(1.5, 2.5, 10.0)
            << ' ' << twice(21) << '\\n';
  static_assert(Addable<int>);
  struct NoOps {};
  static_assert(!Addable<NoOps>);  // rejected by name, at the constraint
}`,
          explanation: {
            ar: "مفهوم مخصص يعلن الجمع والمقارنة في التوقيع، ومفهوم مكتبة للأعداد الصحيحة؛ الرفض يحدث عند النداء برسالة تسمّي القيد الفاشل.",
            en: "A custom concept declares addition and comparison in the signature, plus a library concept for integers; rejection happens at the call with a message naming the failed constraint.",
          },
          expectedOutput: "50 4 42",
        },
        table: {
          title: {
            ar: "جدول قرار: قالب أم افتراضي أم تحميل زائد؟",
            en: "Decision table: template, virtual, or overload?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "كلفة", "مثال"],
            en: ["Situation", "Tool", "Cost", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "أنواع معروفة وقت الترجمة وأداء أقصى",
                "قالب مقيد بمفهوم",
                "ترجمة أطول وحجم أكبر",
                "حاوية، خوارزمية، `Box<T>`",
              ],
              cellsEn: [
                "Types known at compile time, max performance",
                "Concept-constrained template",
                "Longer compile, larger binary",
                "Container, algorithm, Box<T>",
              ],
            },
            {
              cellsAr: [
                "النوع يقرره التشغيل من بيانات خارجية",
                "واجهة افتراضية و`unique_ptr`",
                "إحالة افتراضية وتخصيص",
                "أشكال، إضافات، معالجات ملفات",
              ],
              cellsEn: [
                "Runtime data decides the type",
                "Virtual interface + unique_ptr",
                "Virtual dispatch, allocation",
                "Shapes, plugins, file handlers",
              ],
            },
            {
              cellsAr: [
                "أنواع قليلة معروفة وسلوك مختلف لكل منها",
                "تحميل زائد عادي",
                "تكرار محدود صريح",
                "طباعة عدد وسلسلة وتاريخ",
              ],
              cellsEn: [
                "Few known types, different behavior each",
                "Ordinary overloading",
                "Bounded explicit duplication",
                "Printing number, string, date",
              ],
            },
            {
              cellsAr: [
                "حالة نوعية خاصة داخل وصفة عامة",
                "تخصص صنف مساعد",
                "تعقيد قراءة إضافي",
                "`hash` لنوعك، سمات أنواع",
              ],
              cellsEn: [
                "Special type case inside a general recipe",
                "Helper class specialization",
                "Extra reading complexity",
                "hash for your type, type traits",
              ],
            },
            {
              cellsAr: [
                "قيمة ثابتة جزء من هوية النوع",
                "معامل غير نوعي",
                "أنواع أكثر مولّدة",
                "`array<T,N>`، أبعاد مصفوفة",
              ],
              cellsEn: [
                "Constant value part of type identity",
                "Non-type parameter",
                "More generated types",
                "array<T,N>, matrix dimensions",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مثال `static_assert` تعليمي لا عقد نهائي",
            en: "Warning: the static_assert example is illustrative, not a final contract",
          },
          body: {
            ar: "بعض الأنواع قد تحقق عمليات مفهوم شكليًا بمعنى مختلف عن قصدك، كجمع السلاسل لصقًا لا حسابًا. المفهوم يفحص وجود العمليات وأنواع نتائجها، والمعنى الدلالي مسؤولية توثيقك واختباراتك.",
            en: "Some types may formally satisfy a concept's operations with different meaning than intended, like string addition concatenating rather than computing. A concept checks operation existence and result types; semantic meaning is your documentation and tests' responsibility.",
          },
        },
      },
      {
        title: {
          ar: "قراءة أخطاء القوالب وتخصص `hash` عمليًا",
          en: "Reading template errors and specializing hash in practice",
        },
        paragraphs: {
          ar: [
            "منهج قراءة خطأ قالبي من ثلاث خطوات: اقرأ أول سطر خطأ فقط وتجاهل السيل مؤقتًا، حدّد هل الفشل قيد مفهوم لم يتحقق أم عملية مفقودة داخل توليد أم استنتاج متعارض، ثم اقفز لموضع الاستدعاء في كودك المذكور في سلسلة «required from» أو «in instantiation of». أغلب الأخطاء تنحصر في: نوع لا يدعم عملية مطلوبة، `const` يمنع تعديلًا، استنتاج متعارض بين وسيطين، أو مكرر من فئة أضعف مما تطلب الخوارزمية. إصلاحها يبدأ من التوقيع والقيد لا من عمق المكتبة. وفعّل رسائل مفاهيم مترجمك الحديثة واقرأ القيد الفرعي الفاشل تحديدًا؛ هو يسمّي العملية الناقصة غالبًا بصيغة `requires` نفسها التي كتبتها.",
            "تخصص `std::hash` لنوعك هو التخصص الذي ستكتبه فعلًا: لاستخدام صنفك مفتاحًا في `unordered_map` عرّف تخصصًا كاملًا في فضاء `std` يعيد تجزئة متسقة مع المساواة، بدمج تجزئات الأعضاء بعناية لا بجمع ساذج يصطدم كثيرًا. وتذكّر عقد الدرس السابق: مفتاحان متساويان تجزئة واحدة حتمًا، وتجزئة جيدة توزّع القيم فلا تتكدس في دلاء قليلة. بديل حديث منذ `C++20` تعريف `operator==` افتراضيًا بمقارنة الأعضاء تلقائيًا وتوفير تجزئة مخصصة، أو استخدام `map` المرتبة إن كان `operator<` أسهل وأصدق لمعنى نوعك. اختر بحسب العملية الطبيعية لنوعك: ترتيب أم تجزئة.",
          ],
          en: [
            "A three-step method for reading a template error: read only the first error line and ignore the flood temporarily; determine whether failure is an unsatisfied concept constraint, a missing operation inside instantiation, or conflicting deduction; then jump to the call site in your code named in the 'required from' or 'in instantiation of' chain. Most errors reduce to: a type lacking a required operation, const preventing mutation, conflicting deduction between two arguments, or an iterator of weaker category than the algorithm demands. Fixing starts at the signature and constraint, not library depths. Enable your modern compiler's concept diagnostics and read the specific failing sub-constraint; it usually names the missing operation in the very requires form you wrote.",
            "Specializing std::hash for your type is the specialization you will actually write: to use your class as an unordered_map key, define a full specialization in namespace std returning a hash consistent with equality, combining member hashes carefully rather than a naive sum colliding often. Remember the previous lesson's contract: equal keys necessarily one hash, and a good hash distributes values so they do not pile into few buckets. A modern alternative since C++20 is defaulting operator== to compare members automatically plus providing a custom hash, or using ordered map if operator< is easier and truer to your type's meaning. Choose by your type's natural operation: ordering or hashing.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstddef>
#include <functional>
#include <iostream>
#include <string>
#include <unordered_map>
struct Point {
  int x;
  int y;
  bool operator==(const Point&) const = default;   // C++20
};
template <>
struct std::hash<Point> {                          // full specialization
  std::size_t operator()(const Point& p) const noexcept {
    std::size_t hx = std::hash<int>{}(p.x);
    std::size_t hy = std::hash<int>{}(p.y);
    return hx ^ (hy + 0x9e3779b9 + (hx << 6) + (hx >> 2));
  }
};
int main() {
  std::unordered_map<Point, std::string> labels;
  labels[{1, 2}] = "start";
  labels[{3, 4}] = "end";
  std::cout << labels.at({1, 2}) << ' ' << labels.size() << '\\n';
}`,
          explanation: {
            ar: "مساواة افتراضية تقارن الأعضاء وتخصص تجزئة كامل متسق معها، فيصبح صنفك مفتاح خريطة مجزأة شرعيًا.",
            en: "Defaulted equality comparing members plus a full hash specialization consistent with it, making your class a legitimate hashed-map key.",
          },
          expectedOutput: "start 2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ أول سطر خطأ فقط أولًا",
            en: "Tip: read only the first error line first",
          },
          body: {
            ar: "سيل أخطاء القوالب تابع لأول فشل غالبًا؛ أصلح القيد أو العملية أو الاستنتاج في أول سطر وأعد الترجمة قبل قراءة الباقي، فمعظم السيل يختفي معه.",
            en: "The flood of template errors usually follows the first failure; fix the constraint, operation or deduction in the first line and recompile before reading the rest—most of the flood vanishes with it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متطلبات خفية بلا مفاهيم تنفجر مع نوع جديد",
          en: "Hidden requirements without concepts exploding on a new type",
        },
        body: {
          ar: "قالب يطلب عمليات ضمنيًا يفشل عميقًا داخل جسمه مع أول نوع ناقص. أعلن المتطلبات بمفهوم في التوقيع فيصبح الرفض مبكرًا واضحًا وموثّقًا.",
          en: "A template implicitly demanding operations fails deep inside its body with the first deficient type. Declare requirements with a concept in the signature so rejection is early, clear and documented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخصص قالب دالة بدل تحميل زائد",
          en: "Specializing a function template instead of overloading",
        },
        body: {
          ar: "تخصص الدوال يتفاعل مع الاستنتاج والتحميل بطرق مفاجئة قد لا تُختار كما تتوقع. فضّل تحميلًا عاديًا للحالة الخاصة أو تخصص صنف مساعد.",
          en: "Function specialization interacts with deduction and overloading surprisingly and may not be selected as expected. Prefer an ordinary overload for the special case or a helper class specialization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفهوم أوسع أو أضيق من العمليات الفعلية",
          en: "A concept wider or narrower than actual operations",
        },
        body: {
          ar: "قيد مفرط يرفض أنواعًا صالحة ويجزّئ الواجهة، وقيد ناقص يعيد أخطاء العمق القديمة. قيّد بما تستخدمه عملياتك فعلًا واختبر القبول والرفض بـ`static_assert`.",
          en: "An excessive constraint rejects valid types and fragments the interface; a deficient one restores old deep errors. Constrain by what your operations actually use and test acceptance and rejection with static_assert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قالب `clamp` مقيد بمفهوم",
          en: "Exercise 1: a concept-constrained clamp template",
        },
        prompt: {
          ar: "اكتب قالب `clampValue` يعيد قيمة محصورة بين حدين لأي نوع قابل للمقارنة، مقيدًا بمفهوم مكتبة أو مخصص، واختبره بأعداد وعشريات وسلاسل، وأثبت رفض نوع بلا مقارنة برسالة قيد واضحة أو `static_assert`.",
          en: "Write a clampValue template returning a value bounded between two limits for any comparable type, constrained by a library or custom concept, test it with integers, doubles and strings, and prove rejection of a non-comparable type via a clear constraint message or static_assert.",
        },
        requirements: {
          ar: [
            "قيد معلن في التوقيع لا متطلب خفي داخل الجسم.",
            "اختبارات حدود: دون الحد وفوقه وداخله وعلى الحد نفسه.",
            "نوع رافض موثّق بتعليق أو `static_assert` على عدم تحقق المفهوم.",
          ],
          en: [
            "A constraint declared in the signature, not a hidden requirement in the body.",
            "Boundary tests: below, above, inside, and exactly on the limit.",
            "A rejecting type documented by comment or static_assert on concept non-satisfaction.",
          ],
        },
        hint: {
          ar: "مفهوم `std::totally_ordered` من `<concepts>` يغطي المقارنات الكاملة؛ جرّبه قبل كتابة مفهومك الخاص وقارن وضوح رسالة الرفض.",
          en: "The std::totally_ordered concept from <concepts> covers full comparisons; try it before writing your own and compare rejection message clarity.",
        },
        solution: {
          language: "cpp",
          code: `#include <concepts>
#include <iostream>
#include <string>
template <std::totally_ordered T>
T clampValue(const T& value, const T& low, const T& high) {
  if (value < low) return low;
  if (high < value) return high;
  return value;
}
struct NoCompare { int x; };
static_assert(!std::totally_ordered<NoCompare>);
int main() {
  std::cout << clampValue(5, 1, 10) << ' ' << clampValue(-3, 1, 10)
            << ' ' << clampValue(99, 1, 10) << ' ' << clampValue(10, 1, 10)
            << '\\n';
  std::cout << clampValue(2.5, 0.0, 2.0) << ' '
            << clampValue(std::string("m"), std::string("a"),
                          std::string("f")) << '\\n';
}`,
          explanation: {
            ar: "قيد مكتبة يعلن المقارنة الكاملة في التوقيع، وحدود مختبرة، ونوع بلا مقارنة مرفوض تعاقديًا قبل أي توليد عميق.",
            en: "A library constraint declares total ordering in the signature, boundaries are tested, and a non-comparable type is contractually rejected before any deep instantiation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مفتاح خريطة مجزأة لصنفك",
          en: "Exercise 2: a hashed-map key for your class",
        },
        prompt: {
          ar: "اجعل صنف `CourseId` فيه رمز نصي ورقم مفتاحًا في `unordered_map` بمساواة افتراضية وتخصص `hash` متسق، واختبر أن مفتاحين متساويين يصلان للقيمة نفسها وأن إدخال مكرر يستبدل لا يضاعف.",
          en: "Make a CourseId class with a string code and a number a key in unordered_map with defaulted equality and a consistent hash specialization, and test that equal keys reach the same value and duplicate insertion replaces rather than duplicates.",
        },
        requirements: {
          ar: [
            "`operator==` افتراضي وتخصص `std::hash` كامل في فضاء `std`.",
            "دمج تجزئة العضوين بلا جمع ساذج كثير التصادم.",
            "اختبار مساواة وصول واستبدال عند إعادة إدخال المفتاح نفسه.",
          ],
          en: [
            "Defaulted operator== and a full std::hash specialization in namespace std.",
            "Member hashes combined without a collision-prone naive sum.",
            "Tests for equal-key access and replacement on reinserting the same key.",
          ],
        },
        hint: {
          ar: "العقد الحتمي: متساويان يعني تجزئة واحدة؛ إن كسرته ضاعت القيم في دلاء مختلفة وبدت الخريطة تنسى مفاتيحها.",
          en: "The necessary contract: equal means one hash; break it and values are lost in different buckets, the map seeming to forget its keys.",
        },
        solution: {
          language: "cpp",
          code: `#include <cstddef>
#include <functional>
#include <iostream>
#include <string>
#include <unordered_map>
struct CourseId {
  std::string code;
  int number;
  bool operator==(const CourseId&) const = default;
};
template <>
struct std::hash<CourseId> {
  std::size_t operator()(const CourseId& id) const noexcept {
    std::size_t hc = std::hash<std::string>{}(id.code);
    std::size_t hn = std::hash<int>{}(id.number);
    return hc ^ (hn + 0x9e3779b9 + (hc << 6) + (hc >> 2));
  }
};
int main() {
  std::unordered_map<CourseId, std::string> titles;
  titles[{"cpp", 2}] = "ownership";
  titles[{"cpp", 2}] = "templates";       // same key: replaces
  std::cout << titles.at({"cpp", 2}) << ' ' << titles.size() << '\\n';
}`,
          explanation: {
            ar: "مساواة وتجزئة متسقتان تجعلان المفتاحين المتساويين عنوانًا واحدًا في الخريطة، فالاستبدال يحدث والحجم يبقى واحدًا.",
            en: "Consistent equality and hashing make equal keys one address in the map, so replacement happens and size stays one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القالب وصفة وقت ترجمة تولّد نسخة متخصصة لكل نوع مستخدم، بأداء كود يدوي وبلا كلفة تشغيل، وثمنه ترويسات وترجمة أطول.",
      "الاستنتاج يخمن `T` من النداء بقواعد دقيقة للمرجع و`const` والإحالة؛ أول سؤال عند لغز قالبي: ماذا استُنتج فعلًا؟",
      "التخصص استثناء نوعي يحسّن التنفيذ دون تغيير العقد، وتخصص `hash` هو ما ستكتبه فعلًا، لا تخصص دوال.",
      "المفاهيم قيود مسماة تعلن متطلبات النوع في التوقيع فتوثّق وترفض مبكرًا برسالة واضحة وتوجّه التحميل الزائد.",
      "اقرأ خطأ القالب من أول سطر: قيد فاشل أو عملية مفقودة أو استنتاج متعارض، ثم موضع ندائك في السلسلة.",
    ],
    takeawaysEn: [
      "A template is a compile-time recipe generating a specialized version per used type, with hand-written performance and no runtime cost; its price is headers and longer compilation.",
      "Deduction guesses T from the call under precise reference, const and forwarding rules; the first question at a template mystery: what was actually deduced?",
      "Specialization is a type exception improving implementation without changing the contract, and hash specialization is what you will actually write, not function specialization.",
      "Concepts are named constraints declaring type requirements in the signature, documenting, rejecting early with clear messages, and guiding overloads.",
      "Read a template error from its first line: failed constraint, missing operation, or conflicting deduction, then your call site in the chain.",
    ],
    glossary: [
      {
        term: "Template instantiation",
        definition: {
          ar: "توليد القالب: إنشاء المترجم نسخة كود متخصصة من الوصفة لنوع مستخدم فعليًا، وقت الترجمة وبلا كلفة تشغيل.",
          en: "Template instantiation: the compiler generating a specialized code version from the recipe for an actually used type, at compile time with no runtime cost.",
        },
      },
      {
        term: "Deduction",
        definition: {
          ar: "الاستنتاج: تخمين المترجم وسائط القالب من وسائط النداء أو المنشئ بقواعد دقيقة للمرجع و`const` والإحالة.",
          en: "Deduction: the compiler guessing template arguments from call or constructor arguments under precise reference, const and forwarding rules.",
        },
      },
      {
        term: "Specialization",
        definition: {
          ar: "التخصص: تنفيذ خاص لنوع بعينه كليًا أو لنمط أنواع جزئيًا داخل وصفة عامة، دون تغيير عقد الواجهة الظاهر.",
          en: "Specialization: a special implementation for one exact type fully or a type pattern partially inside a general recipe, without changing the visible interface contract.",
        },
      },
      {
        term: "Concept / Constraint",
        definition: {
          ar: "المفهوم والقيد: متطلب مسمى على معامل قالب يعلن عمليات النوع اللازمة، فيوثّق التوقيع ويرفض غير المحقق مبكرًا بوضوح.",
          en: "Concept/constraint: a named requirement on a template parameter declaring needed type operations, documenting the signature and rejecting non-satisfying types early and clearly.",
        },
      },
      {
        term: "CTAD",
        definition: {
          ar: "استنتاج وسائط قالب صنف: تخمين نوع حاوية من منشئها منذ `C++17` كـ`vector v{1,2,3}` يستنتج `vector<int>`.",
          en: "Class template argument deduction: guessing a container's type from its constructor since C++17, as vector v{1,2,3} deduces vector<int>.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-templates-concepts-demo.js
// Simulates template instantiation per type and concept checking.
// Run: node cpp-templates-concepts-demo.js
const instantiated = new Set();
function maximum(typeName, a, b) {
  const key = "maximum<" + typeName + ">";
  if (!instantiated.has(key)) {
    instantiated.add(key);
    console.log("compiler generates", key);
  }
  return a < b ? b : a; // requires operator< on the type
}
console.log(maximum("int", 3, 7));
console.log(maximum("double", 2.5, 1.5));
console.log(maximum("int", 10, 4), "(reuses generated int version)");
console.log(maximum("string", "cpp", "stl"));
// Concept check: declare requirements, reject early with a clear name.
function satisfiesAddable(value) {
  return typeof value === "number";
}
function clampAdd(a, b, limit) {
  if (!satisfiesAddable(a) || !satisfiesAddable(b)) {
    throw new Error("constraint failed: Addable<T> not satisfied");
  }
  const sum = a + b;
  return sum < limit ? sum : limit;
}
console.log("clampAdd:", clampAdd(30, 25, 50));
try {
  clampAdd("x", "y", 10);
} catch (e) {
  console.log("rejected at call site:", e.message);
}
console.log("versions generated:", Array.from(instantiated).join(", "));
console.log("rule: constrain by the operations you actually use");`,
    quiz: [
      {
        questionAr:
          "`maximum(3, 7.5)` لقالب `template <class T> T maximum(T a, T b)` دون تحديد نوع. النتيجة؟",
        questionEn:
          "maximum(3, 7.5) for template <class T> T maximum(T a, T b) with no explicit type. The result?",
        optionsAr: [
          "فشل استنتاج لتعارض `int` و`double` على `T` نفسه؛ حدّد `maximum<double>` أو اجعل نوعين مستقلين",
          "يستنتج `double` تلقائيًا كأوسع نوع",
          "يستنتج `int` ويقتطع الكسر بصمت",
          "يولّد نسختين ويربطهما وقت التشغيل",
        ],
        optionsEn: [
          "Deduction failure from conflicting int and double for the same T; specify maximum<double> or use two independent types",
          "Deduces double automatically as the wider type",
          "Deduces int and silently truncates the fraction",
          "Generates two versions and links them at runtime",
        ],
        answer: 0,
        explanationAr:
          "الاستنتاج لا يختار ترقية بين متعارضين على معامل واحد. التحديد الصريح أو نوعان مستقلان مع نوع إرجاع محسوب هما الحل.",
        explanationEn:
          "Deduction does not choose a promotion between conflicts on one parameter. Explicit specification or two independent types with a computed return type are the fix.",
      },
      {
        questionAr:
          "ماذا يكسبك تقييد قالب بمفهوم `C++20` مقارنة بمتطلبات ضمنية داخل جسمه؟",
        questionEn:
          "What does constraining a template with a C++20 concept gain over implicit requirements inside its body?",
        optionsAr: [
          "أداء تشغيل أسرع للنسخة المولّدة",
          "توثيق متطلبات في التوقيع ورفض مبكر واضح عند النداء يسمّي القيد الفاشل، بدل فشل عميق داخل الجسم",
          "إلغاء الحاجة لملفات الترويسة",
          "تحويل القالب إلى تعدد أشكال وقت تشغيل",
        ],
        optionsEn: [
          "Faster runtime performance of the generated version",
          "Requirements documented in the signature and early clear rejection at the call naming the failed constraint, instead of deep failure inside the body",
          "Eliminating the need for headers",
          "Turning the template into runtime polymorphism",
        ],
        answer: 1,
        explanationAr:
          "المفهوم عقد معلن يفحص قبل التوليد العميق. الأداء نفسه لأن النسخة المولّدة كود عادي في الحالتين.",
        explanationEn:
          "A concept is a declared contract checked before deep instantiation. Performance is identical because the generated version is ordinary code either way.",
      },
      {
        questionAr:
          "لجعل صنفك مفتاحًا في `unordered_map` ما العقد الحتمي بين المساواة والتجزئة؟",
        questionEn:
          "To make your class an unordered_map key, what is the necessary contract between equality and hashing?",
        optionsAr: [
          "التجزئة يجب أن تكون فريدة لكل مفتاح ممكن",
          "المساواة يجب أن تقارن التجزئة فقط",
          "مفتاحان متساويان يجب أن يعطيا التجزئة نفسها حتمًا، وإلا ضاعت القيم في دلاء مختلفة",
          "لا علاقة بينهما؛ الخريطة تصلح أي تعارض",
        ],
        optionsEn: [
          "The hash must be unique for every possible key",
          "Equality must compare only the hash",
          "Equal keys must necessarily give the same hash, or values are lost in different buckets",
          "No relation between them; the map repairs any conflict",
        ],
        answer: 2,
        explanationAr:
          "البحث يذهب لدلو التجزئة أولًا ثم يقارن المساواة داخله. متساويان بتجزئتين مختلفتين لا يلتقيان أبدًا فتضيع القيمة.",
        explanationEn:
          "Lookup goes to the hash bucket first, then compares equality inside it. Equal keys with different hashes never meet, so the value is lost.",
      },
      {
        questionAr: "خطأ قالبي من مئات الأسطر. أين تبدأ القراءة منهجيًا؟",
        questionEn:
          "A template error of hundreds of lines. Where do you start reading methodically?",
        optionsAr: [
          "من آخر سطر لأنه الخلاصة",
          "من عمق ملفات المكتبة المذكورة",
          "تقرأ السيل كاملًا بالترتيب",
          "أول سطر خطأ: قيد فاشل أو عملية مفقودة أو استنتاج متعارض، ثم موضع ندائك في سلسلة التوليد",
        ],
        optionsEn: [
          "From the last line as the summary",
          "From the depths of the mentioned library files",
          "Read the whole flood in order",
          "The first error line: failed constraint, missing operation, or conflicting deduction, then your call site in the instantiation chain",
        ],
        answer: 3,
        explanationAr:
          "معظم السيل تابع لأول فشل. إصلاح القيد أو العملية أو الاستنتاج في أول سطر وإعادة الترجمة يزيلان أغلبه.",
        explanationEn:
          "Most of the flood follows the first failure. Fixing the constraint, operation or deduction in the first line and recompiling removes most of it.",
      },
    ],
  },
  {
    slug: "cpp-exceptions-error-handling",
    titleAr:
      "الاستثناءات ومعالجة الأخطاء: فك المكدس و`noexcept` و`optional` و`expected`",
    titleEn:
      "Exceptions and error handling: stack unwinding, noexcept, optional, and expected",
    summaryAr:
      "الملف غير موجود، والشبكة انقطعت، والمدخل فاسد، والذاكرة نفدت: الأخطاء جزء من البرنامج لا استثناء من تصميمه، والسؤال كيف تنتقل معلومة الفشل من موضعه إلى من يستطيع التصرف دون تسريب موارد أو ابتلاع صامت. في هذا الدرس نبني نموذج استثناءات `C++`: رمي (`Throw`) والتقاط (`Catch`) وفك مكدس (`Stack Unwinding`) يدمّر الكائنات المحلية بترتيب عكسي فيجعل `RAII` شبكة الأمان، وأنواع استثناءات قياسية ومخصصة ترث `std::exception`. ونفهم `noexcept` عقدًا ينهي البرنامج عند انتهاكه وأساس عمليات نقل الحاويات، وضمانات الأمان عند الاستثناء (`Exception Safety Guarantees`) بمستوياتها. ونقارن ببدائل قيمية: `std::optional` لغياب متوقع و`std::expected` منذ `C++23` لقيمة أو خطأ موصوف، ونختم بمنهج قرار: متى استثناء ومتى رمز خطأ ومتى قيمة اختيارية، بحسب توقع الفشل وبعد المعالج وكلفة المسار السعيد. وستطبق هذا المنهج في مشروع الوحدة: سطر فاسد يعالج محليًا، وملف مفقود عند الإقلاع يوقف بوضوح، فلا هشاشة ولا ابتلاع صامت.",
    summaryEn:
      "The file is missing, the network dropped, input is corrupt, memory ran out: errors are part of the program, not an exception to its design, and the question is how failure information travels from its site to whoever can act without leaking resources or silent swallowing. In this lesson we build C++'s exception model: throw, catch, and stack unwinding destroying locals in reverse order, making RAII the safety net, with standard and custom exception types inheriting std::exception. We understand noexcept as a contract terminating the program when violated and the foundation of container moves, and exception safety guarantees at their levels. We compare value alternatives: std::optional for expected absence and std::expected since C++23 for a value or a described error, finishing with a decision method—exception, error code, or optional value—by failure expectedness, handler distance, and happy-path cost.",
    duration: "130 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/exceptions",
    prerequisitesAr: [
      "الملكية و`RAII` وقاعدة الصفر من درس المؤشرات الذكية: المدمّرات الحتمية هي ما يجعل الاستثناءات آمنة.",
      "عمليات النقل و`noexcept` من درس النقل وعلاقتها بنمو الحاويات دون نسخ.",
      "دوال تعيد قيمًا وحاويات وقراءة ملفات أساسية من الوحدة الأولى، وفكرة فشل عملية قد لا تنجح.",
    ],
    prerequisitesEn: [
      "Ownership, RAII and the Rule of Zero from the smart-pointers lesson: deterministic destructors are what make exceptions safe.",
      "Move operations and noexcept from the move lesson and their relation to container growth without copying.",
      "Functions returning values, containers, and basic file reading from unit one, and that an operation may fail.",
    ],
    objectivesAr: [
      "رمي والتقاط استثناءات بأنواع قياسية ومخصصة ترث `std::exception`، بالمرجع لا بالقيمة تجنبًا للتقطيع.",
      "تتبع فك المكدس وتدمير المحليات بترتيب عكسي، وتصميم كود آمن بـ`RAII` بلا تسريب عند أي رمي.",
      "استخدام `noexcept` عقدًا صادقًا في عمليات النقل والمدمّرات، وفهم إنهاء البرنامج عند انتهاكه.",
      "تصنيف ضمان أمان دالتك عند الاستثناء: أساسي أو قوي أو لا رمي، وكتابة كود يحقق المستوى المعلن.",
      "الاختيار بين استثناء و`optional` و`expected` ورمز خطأ بمنهج: توقع الفشل وبعد المعالج وكلفة المسار السعيد.",
    ],
    objectivesEn: [
      "Throw and catch standard and custom exceptions inheriting std::exception, by reference not value to avoid slicing.",
      "Trace stack unwinding destroying locals in reverse order, and design RAII-safe code with no leak on any throw.",
      "Use noexcept as an honest contract in move operations and destructors, understanding program termination on violation.",
      "Classify your function's exception safety guarantee—basic, strong, or no-throw—and write code achieving the declared level.",
      "Choose between exception, optional, expected and error code by method: failure expectedness, handler distance, happy-path cost.",
    ],
    explanationAr: [
      "الاستثناء آلية نقل تحكم غير محلية: `throw` في عمق استدعاءات يفك المكدس (`Stack Unwinding`) إطارًا إطارًا، مدمّرًا الكائنات المحلية بترتيب عكسي لإنشائها، حتى يجد `catch` مطابقًا لنوعه فيستأنف التنفيذ عنده. أثناء الفك لا تُنفّذ أسطر عادية بين الرمي والالتقاط، ولهذا أي مورد يدوي بلا مالك `RAII` يتسرب: مؤشر خام لم يُحذف، قفل لم يُفتح، ملف لم يُغلق. أما أعضاء `unique_ptr` و`lock_guard` و`fstream` فتدمّر حتميًا أثناء الفك فيتحرر كل شيء. هذه هي العلاقة الجوهرية: **الاستثناءات آمنة بقدر ما كودك `RAII`**، ودرس الملكية الأول كان في الحقيقة درس أمان استثناءات متنكرًا. والتقط دائمًا بالمرجع `catch (const std::exception& e)` فتتجنب نسخًا وتقطيعًا (`Slicing`) يفقد نوع المشتق ورسالته، ورتّب الالتقاط من الأخص إلى الأعم.",
      "أنواع الاستثناءات القياسية في `<stdexcept>` ترث `std::exception` ذا `what()` رسالة وصفية: `invalid_argument` لوسيط منطقي فاسد، و`out_of_range` لفهرس خارج حدود، و`runtime_error` لفشل تشغيل كملف مفقود، و`bad_alloc` لنفاد ذاكرة. صنفك المخصص يرث الأنسب منها ويضيف سياقًا منظمًا كرمز ومسار ملف، لا رسالة فقط، فيستطيع المعالج التصرف برمجيًا لا بتحليل نص. ارمِ بالقيمة والتقط بالمرجع، ولا ترمِ أعدادًا أو سلاسل خامًا بلا نوع. ولا تبتلع استثناء بصمت `catch (...) {}` إلا عند حدّ ترجمة مقصود كواجهة مكتبة أو حلقة خيط تسجّل وتكمل، فالابتلاع الصامت يحوّل خطأ قابلًا للتشخيص إلى فساد صامت لاحق. وعند إعادة الرمي بعد تسجيل استخدم `throw;` وحده فيحفظ النوع الأصلي، لا `throw e;` الذي يقطّع وينسخ.",
      "`noexcept` وعد تعاقدي أن الدالة لن ترمي، وإن رمَت انتهاكًا استدعي `std::terminate` وأنهي البرنامج فورًا بلا فك مكدس مضمون. لهذا لا تعلنه إلا حيث تستطيع الوفاء يقينًا: مدمّرات وعمليات نقل وتبديل (`swap`) وعمليات بسيطة على أنواع رخيصة. قيمته ليست توثيقية فقط: الحاويات تنقل عناصرها عند النمو فقط إن كان النقل `noexcept` وإلا نسخت حفاظًا على الضمان القوي، والمترجم يولّد كودًا أخف حول وعد لا رمي. وضمانات الأمان مستويات: لا رمي (`No-throw`) تنجح الدالة دائمًا، وقوي (`Strong`) تنجح أو تترك الحالة كما كانت تمامًا كمعاملة، وأساسي (`Basic`) تترك الكائنات صالحة قابلة للتدمير والاستخدام دون تسريب وإن تغيرت قيمها. صمّم واجهاتك بضمان معلن في ذهنك على الأقل، وحقق القوي بنمط انسخ وبدّل (`Copy-and-Swap`) حين يهم.",
      "ليس كل فشل استثناءًا. `std::optional<T>` قيمة أو غياب متوقع بلا سبب: بحث لم يجد، إعداد اختياري غائب، ويُفحص بـ`has_value` أو سياق منطقي ويُستخرج بـ`value_or` افتراضيًا آمنًا، بينما `*opt` على فارغ سلوك غير معرّف و`value()` يرمي. و`std::expected<T,E>` منذ `C++23` قيمة أو خطأ موصوف بنوع `E` ينتقل كقيمة عادية في التوقيع، فيجبر المتصل على فحصه ولا يفك مكدسًا، مناسبًا لفشل متوقع متكرر في مسار ساخن أو واجهة بلا استثناءات. ورموز الأخطاء العارية أضعفها لأن تجاهلها سهل صامت. منهج القرار: فشل استثنائي نادر ومعالجه بعيد طبقات؟ استثناء. غياب متوقع بلا سبب؟ `optional`. فشل متوقع بسبب يجب أن يراه المتصل فورًا؟ `expected`. داخل مدمّر أو عملية نقل أو حدّ واجهة `C`؟ لا رمي أبدًا، ترجم الخطأ لقيمة أو سجّل وأنهِ بوعي.",
    ],
    explanationEn: [
      "An exception is a non-local control transfer mechanism: throw deep in a call chain unwinds the stack frame by frame, destroying local objects in reverse construction order, until a catch matching its type is found and execution resumes there. During unwinding no ordinary lines between throw and catch execute, so any manual resource without an RAII owner leaks: a raw pointer never deleted, a lock never released, a file never closed. But unique_ptr, lock_guard and fstream members destruct deterministically during unwinding, releasing everything. This is the essential relation: **exceptions are as safe as your code is RAII**, and the first ownership lesson was really an exception-safety lesson in disguise. Always catch by reference, catch (const std::exception& e), avoiding copy and slicing that lose the derived type and its message, and order catches from most specific to most general.",
      "Standard exception types in <stdexcept> inherit std::exception with a descriptive what() message: invalid_argument for a logically bad argument, out_of_range for an index beyond bounds, runtime_error for runtime failure like a missing file, bad_alloc for memory exhaustion. Your custom class inherits the most fitting and adds structured context like a code and file path, not just a message, so the handler can act programmatically rather than parse text. Throw by value and catch by reference; never throw bare numbers or raw strings without a type. Never swallow an exception silently with catch (...) {} except at a deliberate translation boundary like a library interface or thread loop that logs and continues, because silent swallowing turns a diagnosable error into later silent corruption. When rethrowing after logging use bare throw; preserving the original type, not throw e; which slices and copies.",
      "noexcept is a contractual promise the function will not throw, and if it does in violation std::terminate is called and the program ends immediately with no guaranteed unwinding. So declare it only where you can certainly keep it: destructors, move operations, swap, and simple operations on cheap types. Its value is not merely documentary: containers move elements on growth only if the move is noexcept, otherwise they copy to preserve the strong guarantee, and the compiler generates leaner code around a no-throw promise. Safety guarantees come in levels: no-throw, the function always succeeds; strong, it succeeds or leaves state exactly as before, like a transaction; basic, it leaves objects valid, destructible and usable without leaks though values changed. Design interfaces with a declared guarantee at least in mind, achieving strong via copy-and-swap when it matters.",
      "Not every failure is an exception. std::optional<T> is a value or expected absence without a reason: a search that found nothing, an absent optional setting, tested with has_value or boolean context and extracted safely with value_or default, while *opt on empty is undefined behavior and value() throws. std::expected<T,E> since C++23 is a value or a described error of type E travelling as an ordinary value in the signature, forcing the caller to check it with no stack unwinding, suited to expected frequent failure on a hot path or a no-exceptions interface. Bare error codes are weakest because ignoring them is silently easy. The decision method: rare exceptional failure with a handler layers away? Exception. Expected absence without a reason? optional. Expected failure with a cause the caller must see immediately? expected. Inside a destructor, move operation, or C interface boundary? Never throw; translate the error to a value or log and terminate consciously.",
    ],
    sections: [
      {
        title: {
          ar: "رمي والتقاط وفك مكدس آمن بـ`RAII`",
          en: "Throw, catch, and RAII-safe stack unwinding",
        },
        paragraphs: {
          ar: [
            "تتبّع المثال: دالة عميقة ترمي، فتُدمَّر المحليات المالكة بترتيب عكسي أثناء الفك، ويلتقط المعالج بالمرجع النوع الأخص أولًا. لاحظ أن سطر ما بعد النداء الرامي لا يُنفّذ، وأن التنفيذ يستأنف بعد كتلة `catch` لا عند موضع الرمي؛ الاستثناء ليس عودة خطأ بل قفزة لمعالج. صمّم معالجك حيث يستطيع التصرف فعلًا: إعادة محاولة، قيمة بديلة، رسالة مستخدم، إنهاء نظيف، لا حيث يلتقط لمجرد الإسكات. وكل طبقة وسيطة لا تضيف سياقًا أو تنظيفًا يجب ألا تلتقط أصلًا؛ دع الاستثناء يصعد لمن يملك القرار، وأضف سياقًا عند حدود الطبقات بإعادة رمي نوع أغنى مع حفظ الأصل سببًا متسلسلًا إن احتجت.",
            "استثناء مخصص جيد يحمل سياقًا منظمًا: مسار ملف ورمز نظام ورقم سطر إدخال، فيتصرف المعالج برمجيًا ويعرض رسالة بشرية من `what()`. ولا ترمِ من مدمّر أبدًا خصوصًا أثناء فك مكدس جارٍ، فاستثناء ثانٍ أثناء الفك يستدعي `terminate` فورًا؛ المدمّرات `noexcept` ضمنيًا منذ `C++11` لهذا السبب. وعمليات قد تفشل داخل مدمّر كإغلاق ملف تُبتلع وتُسجّل داخله بوعي أو تُعرّض بدالة `close` صريحة ترمي قبل التدمير. كذلك منشئ يرمي يعني كائنًا لم يكتمل فلا يُستدعى مدمّره، لكن أعضاءه المكتملين يُدمَّرون؛ لهذا ابنِ المنشئ من أعضاء `RAII` فيتنظف جزئي الإنشاء تلقائيًا بلا كود تنظيف يدوي.",
          ],
          en: [
            "Trace the example: a deep function throws, owning locals destruct in reverse order during unwinding, and the handler catches the most specific type first by reference. Notice the line after the throwing call does not execute, and execution resumes after the catch block, not at the throw site; an exception is not an error return but a jump to a handler. Design your handler where it can actually act: retry, substitute value, user message, clean termination—not where it merely silences. Every intermediate layer adding no context or cleanup should not catch at all; let the exception rise to whoever owns the decision, adding context at layer boundaries by rethrowing a richer type preserving the original as a chained cause if needed.",
            "A good custom exception carries structured context: file path, system code, input line number, so the handler acts programmatically and displays a human message from what(). Never throw from a destructor, especially during ongoing unwinding, because a second exception during unwinding calls terminate immediately; destructors are implicitly noexcept since C++11 for this reason. Operations that may fail inside a destructor, like closing a file, are consciously swallowed and logged inside it or exposed via an explicit close function that throws before destruction. Likewise a throwing constructor means an incomplete object whose destructor is not called, but its completed members are destroyed; so build constructors from RAII members and partial construction cleans itself with no manual cleanup code.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <fstream>
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
struct FileError : std::runtime_error {
  std::string path;
  explicit FileError(std::string p)
      : std::runtime_error("cannot open " + p), path(std::move(p)) {}
};
std::string readFirstLine(const std::string& path) {
  std::ifstream in(path);                 // RAII: closes on any exit
  if (!in) throw FileError(path);
  std::string line;
  std::getline(in, line);
  return line;
}
int main() {
  auto guard = std::make_unique<std::string>("owned");  // freed on unwind
  try {
    std::cout << readFirstLine("missing.txt") << '\\n';
    std::cout << "never reached\\n";
  } catch (const FileError& e) {          // most specific first, by ref
    std::cout << "handled: " << e.what() << " path=" << e.path << '\\n';
  } catch (const std::exception& e) {
    std::cout << "other: " << e.what() << '\\n';
  }
  std::cout << "guard still alive: " << *guard << '\\n';
}`,
          explanation: {
            ar: "استثناء مخصص بسياق منظم يُلتقط بالمرجع من الأخص، وموارد `RAII` تتحرر أثناء فك المكدس دون أي تنظيف يدوي.",
            en: "A custom exception with structured context caught by reference most-specific-first, and RAII resources released during unwinding with no manual cleanup.",
          },
          expectedOutput:
            "handled: cannot open missing.txt path=missing.txt\nguard still alive: owned",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: لا تبتلع استثناء بصمت",
            en: "Security: never swallow an exception silently",
          },
          body: {
            ar: "`catch (...) {}` يحوّل فشلًا مشخصًا إلى فساد صامت يظهر لاحقًا بعيدًا عن سببه. التقط حيث تتصرف أو تسجّل بسياق وتعيد الرمي، وعند حدود ترجمة مقصودة فقط وثّق سبب الابتلاع.",
            en: "catch (...) {} turns a diagnosed failure into silent corruption appearing later far from its cause. Catch where you act, or log with context and rethrow; only at deliberate translation boundaries, documenting why swallowing is right.",
          },
        },
      },
      {
        title: {
          ar: "`optional` و`expected`: فشل كقيمة في التوقيع",
          en: "optional and expected: failure as a value in the signature",
        },
        paragraphs: {
          ar: [
            "حين يكون الغياب أو الفشل نتيجة متوقعة عادية، إعلانه في نوع الإرجاع أصدق من استثناء: `optional` يقول قد لا توجد قيمة، و`expected` يقول قيمة أو خطأ موصوف بسبب. المتصل مجبر بصريًا على الفحص، والمسار السعيد بلا كلفة فك مكدس، والتسلسل بعمليات أحادية (`and_then` و`transform` على `optional` منذ `C++23`) يركّب خطوات قد تغيب دون تفرع متداخل. لكن لا تبالغ: تحويل كل فشل نادر بعيد المعالج إلى `expected` يلوّث كل توقيع وسيط بتمرير يدوي للخطأ طبقة طبقة، وهو ما وُجدت الاستثناءات لتجنبه. اسأل: هل المتصل المباشر هو من يقرر؟ قيمة. هل القرار طبقات أعلى والفشل نادر؟ استثناء.",
            "استخرج `optional` بأمان: `value_or` لافتراضي، وفحص سياق منطقي قبل `*`، وتجنّب `value()` إلا حيث الغياب خطأ برمجي يستحق رميًا. ومع `expected` افحص `has_value` أو السياق، واقرأ `error()` عند الفشل، وأعد `std::unexpected` من دالتك عند الخطأ. وانتبه أن `optional` مرجع غير موجود؛ لغياب كائن مراقب استخدم مؤشرًا خامًا مراقبًا أو `weak_ptr` بحسب العمر كما في درس الملكية. و`expected<void,E>` يعبّر عن نجاح بلا قيمة أو خطأ، بديل نظيف عن `bool` ورمز خطأ منفصل ينسى المتصل فحصه.",
          ],
          en: [
            "When absence or failure is an ordinary expected outcome, declaring it in the return type is truer than an exception: optional says there may be no value, expected says a value or an error described with a cause. The caller is visually forced to check, the happy path pays no unwinding cost, and monadic chaining (and_then and transform on optional since C++23) composes possibly-absent steps without nested branching. But do not overdo it: converting every rare failure with a distant handler into expected pollutes every intermediate signature with manual error forwarding layer by layer, exactly what exceptions exist to avoid. Ask: does the immediate caller decide? Value. Is the decision layers above and failure rare? Exception.",
            "Extract optional safely: value_or for a default, boolean-context check before *, and avoid value() except where absence is a programming error deserving a throw. With expected, check has_value or context, read error() on failure, and return std::unexpected from your function on error. Mind that there is no optional reference; for an absent observed object use a raw observer pointer or weak_ptr per lifetime as in the ownership lesson. expected<void,E> expresses success without a value or an error, a clean alternative to bool plus a separate error code the caller forgets to check.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <expected>  // C++23: build with -std=c++23 (not c++20)
#include <iostream>
#include <optional>
#include <string>
#include <unordered_map>
std::optional<std::string> findName(
    const std::unordered_map<int, std::string>& users, int id) {
  auto it = users.find(id);
  if (it == users.end()) return std::nullopt;    // expected absence
  return it->second;
}
std::expected<int, std::string> parsePort(const std::string& text) {
  try {
    int port = std::stoi(text);
    if (port < 1 || port > 65535) return std::unexpected("port out of range");
    return port;
  } catch (const std::exception&) {
    return std::unexpected("not a number: " + text);
  }
}
int main() {
  std::unordered_map<int, std::string> users{{1, "sara"}};
  std::cout << findName(users, 1).value_or("guest") << ' '
            << findName(users, 9).value_or("guest") << '\\n';
  auto good = parsePort("8080");
  auto bad = parsePort("99999");
  std::cout << good.value() << ' ' << bad.error() << '\\n';
}`,
          explanation: {
            ar: "غياب متوقع بـ`optional` وافتراضي آمن، وفشل موصوف السبب بـ`expected` يفحصه المتصل فورًا دون فك مكدس.",
            en: "Expected absence via optional with a safe default, and cause-described failure via expected checked immediately by the caller with no unwinding.",
          },
          expectedOutput: "sara guest\n8080 port out of range",
        },
        table: {
          title: {
            ar: "جدول قرار: استثناء أم قيمة خطأ؟",
            en: "Decision table: exception or error value?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا", "مثال"],
            en: ["Situation", "Tool", "Why", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "فشل نادر ومعالجه طبقات أعلى",
                "استثناء مخصص",
                "لا تلوث تواقيع وسيطة، فك آمن بـ`RAII`",
                "ملف إعدادات مفقود عند الإقلاع",
              ],
              cellsEn: [
                "Rare failure, handler layers above",
                "Custom exception",
                "No intermediate signature pollution, RAII-safe unwind",
                "Missing config file at startup",
              ],
            },
            {
              cellsAr: [
                "غياب متوقع بلا سبب يهم",
                "`std::optional<T>`",
                "الغياب في النوع، فحص فوري رخيص",
                "بحث لم يجد، إعداد اختياري",
              ],
              cellsEn: [
                "Expected absence, no cause matters",
                "std::optional<T>",
                "Absence in the type, cheap immediate check",
                "Search found nothing, optional setting",
              ],
            },
            {
              cellsAr: [
                "فشل متوقع بسبب يراه المتصل فورًا",
                "`std::expected<T,E>`",
                "خطأ موصوف في التوقيع بلا فك مكدس",
                "تحليل مدخل، تحقق نموذج",
              ],
              cellsEn: [
                "Expected failure, caller sees cause now",
                "std::expected<T,E>",
                "Described error in signature, no unwinding",
                "Input parsing, form validation",
              ],
            },
            {
              cellsAr: [
                "داخل مدمّر أو نقل أو حدّ واجهة `C`",
                "لا رمي: قيمة أو تسجيل",
                "رمي هنا ينهي البرنامج أو يكسر العقد",
                "إغلاق ملف، عملية نقل حاوية",
              ],
              cellsEn: [
                "Inside destructor, move, or C boundary",
                "No throw: value or log",
                "Throwing here terminates or breaks contract",
                "File close, container move operation",
              ],
            },
            {
              cellsAr: [
                "خطأ برمجي: وسيط مستحيل منطقيًا",
                "استثناء أو تأكيد تطوير",
                "ليس نتيجة تشغيل بل عيب كود يجب كشفه",
                "فهرس سالب، حدان معكوسان",
              ],
              cellsEn: [
                "Programming error: logically impossible argument",
                "Exception or dev assertion",
                "Not a runtime outcome but a code defect to expose",
                "Negative index, inverted bounds",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: من يقرر يحدد الأداة",
            en: "Tip: who decides determines the tool",
          },
          body: {
            ar: "إن كان المتصل المباشر صاحب قرار الفشل فأعده قيمة `optional` أو `expected`، وإن كان القرار طبقات أعلى والفشل نادرًا فارمِ استثناء ودع الوسطاء نظيفين.",
            en: "If the immediate caller owns the failure decision, return it as an optional or expected value; if the decision is layers above and failure is rare, throw and keep intermediaries clean.",
          },
        },
      },
      {
        title: {
          ar: "ضمانات الأمان و`noexcept` بصدق",
          en: "Safety guarantees and honest noexcept",
        },
        paragraphs: {
          ar: [
            "نمط انسخ وبدّل يحقق الضمان القوي لإسناد صنفك: ابنِ نسخة كاملة من المصدر في مؤقت قد يرمي بأمان دون لمس الأصل، ثم بدّل (`swap`) بعملية `noexcept` فتصبح الحالة الجديدة ذرية الظهور. إن فشل البناء بقي الأصل كما كان تمامًا، وهو سلوك معاملة تثق به الحاويات والمتصلون. كلفته نسخة إضافية قد لا تحتاجها كل واجهة؛ الضمان الأساسي كافٍ لكثير من العمليات الداخلية ما دامت الكائنات صالحة وبلا تسريب. المهم أن تعرف أي ضمان تقدمه كل دالة مهمة وتوثّقه، لا أن تدّعي القوي وتسلم أساسيًا ينكسر عند أول `bad_alloc` في اختبار ضغط.",
            "راجع `noexcept` في كودك كعقود: كل إعلان كاذب قنبلة إنهاء، وكل غياب حيث يصح يكلف نسخ حاويات وكودًا أثقل. المدمّرات وعمليات النقل والتبديل والدوال على أنواع رخيصة بلا تخصيص مرشحة طبيعية، ودالة تخصص ذاكرة أو تستدعي كودًا قد يرمي ليست كذلك مهما تمنيت. و`noexcept` مشروط بصيغة `noexcept(noexcept(expr))` في القوالب يعلن الوعد بقدر ما يعد به النوع الفعلي، وهو نمط مكتبة تراه في الحاويات. واختبر مسارات الفشل عمدًا: مدخل فاسد وملف مفقود وتخصيص ضخم، وتأكد أن الموارد تحررت والحالة صالحة والرسالة مفهومة، فمسار الخطأ كود إنتاجي لا زخرفة.",
          ],
          en: [
            "The copy-and-swap pattern achieves the strong guarantee for your class's assignment: build a complete copy of the source in a temporary that may throw safely without touching the original, then swap with a noexcept operation so the new state appears atomically. If building fails the original remains exactly as it was—transaction behavior containers and callers trust. Its cost is an extra copy not every interface needs; the basic guarantee suffices for many internal operations as long as objects stay valid with no leaks. What matters is knowing which guarantee each important function offers and documenting it, not claiming strong and delivering basic that breaks at the first bad_alloc under stress testing.",
            "Audit noexcept in your code as contracts: every false declaration is a termination bomb, and every absence where it holds costs container copies and heavier code. Destructors, move operations, swap, and functions on cheap types without allocation are natural candidates; a function allocating memory or calling code that may throw is not, however much you wish. Conditional noexcept in the form noexcept(noexcept(expr)) in templates declares the promise exactly as far as the actual type promises, a library pattern seen in containers. Test failure paths deliberately: corrupt input, missing file, huge allocation, verifying resources released, state valid, and message understandable—error paths are production code, not decoration.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
class Playlist {
 public:
  explicit Playlist(std::vector<std::string> songs)
      : songs_(std::move(songs)) {}
  Playlist(const Playlist&) = default;
  Playlist& operator=(Playlist other) noexcept {  // copy-and-swap:
    swap(other);                                   // strong guarantee
    return *this;
  }
  Playlist(Playlist&&) noexcept = default;
  Playlist& operator=(Playlist&&) noexcept = default;
  void swap(Playlist& other) noexcept { songs_.swap(other.songs_); }
  std::size_t size() const { return songs_.size(); }
 private:
  std::vector<std::string> songs_;
};
int main() {
  Playlist a(std::vector<std::string>{"one", "two"});
  Playlist b(std::vector<std::string>{"three"});
  b = a;                       // copy built first; swap cannot throw
  Playlist c = std::move(a);   // noexcept move: containers trust this
  std::cout << b.size() << ' ' << c.size() << '\\n';
}`,
          explanation: {
            ar: "إسناد بانسخ وبدّل يحقق الضمان القوي، ونقل وتبديل `noexcept` صادقان تثق بهما الحاويات فتنقل بدل النسخ.",
            en: "Copy-and-swap assignment achieves the strong guarantee, and honest noexcept move and swap are trusted by containers to move instead of copy.",
          },
          expectedOutput: "2 2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `noexcept` كاذب ينهي البرنامج",
            en: "Warning: a false noexcept terminates the program",
          },
          body: {
            ar: "إن رمَت دالة معلنة `noexcept` استدعي `terminate` فورًا بلا معالج ولا فك مضمون. لا تعلنه إلا حيث الوفاء يقيني: مدمّرات ونقل وتبديل وعمليات رخيصة بلا تخصيص.",
            en: "If a noexcept-declared function throws, terminate is called immediately with no handler and no guaranteed unwinding. Declare it only where keeping it is certain: destructors, moves, swap, and cheap allocation-free operations.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "التقاط بالقيمة أو ترتيب من الأعم إلى الأخص",
          en: "Catching by value or ordering general before specific",
        },
        body: {
          ar: "الالتقاط بالقيمة يقطّع النوع المشتق ويفقد سياقه، والتقاط الأساس أولًا يحجب المشتق فلا يصل معالجه أبدًا. التقط بالمرجع من الأخص إلى الأعم دائمًا.",
          en: "Catching by value slices the derived type and loses its context, and catching the base first shadows the derived so its handler never runs. Always catch by reference, most specific to most general.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "رمي من مدمّر أو ابتلاع صامت شامل",
          en: "Throwing from a destructor or blanket silent swallowing",
        },
        body: {
          ar: "رمي أثناء فك مكدس جارٍ ينهي البرنامج، وابتلاع `catch (...) {}` يخفي الفشل حتى فساد لاحق. المدمّرات لا ترمي، والالتقاط حيث تصرف أو تسجيل وإعادة رمي بسياق.",
          en: "Throwing during ongoing unwinding terminates the program, and catch (...) {} hides failure until later corruption. Destructors do not throw; catch where you act, or log with context and rethrow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استثناء لكل غياب متوقع أو `expected` لكل فشل نادر",
          en: "An exception for every expected absence, or expected for every rare failure",
        },
        body: {
          ar: "الأول يجعل التحكم العادي قفزات مكلفة مخفية، والثاني يلوّث كل توقيع وسيط بتمرير خطأ يدوي. من يقرر وبعد المعالج وتوقع الفشل تحدد الأداة.",
          en: "The first makes ordinary control flow costly hidden jumps; the second pollutes every intermediate signature with manual error forwarding. Who decides, handler distance, and failure expectedness determine the tool.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محمّل إعدادات بضمان قوي",
          en: "Exercise 1: a config loader with the strong guarantee",
        },
        prompt: {
          ar: "دالة تحدّث إعدادات قائمة من نص مدخل قد يكون فاسدًا في أي سطر. نفّذها بحيث يبقى الإعداد القديم سليمًا تمامًا عند أي فشل، ويرمى استثناء مخصص برقم السطر الفاسد، واختبر نجاحًا وفشلًا في المنتصف.",
          en: "A function updates existing settings from input text that may be corrupt on any line. Implement it so old settings remain fully intact on any failure, a custom exception carries the corrupt line number, and test success plus mid-input failure.",
        },
        requirements: {
          ar: [
            "بناء حالة جديدة كاملة في مؤقت ثم تبديل `noexcept`، لا تعديل تدريجي للأصل.",
            "استثناء مخصص برقم سطر وسياق، يُلتقط بالمرجع في الاختبار.",
            "إثبات بقاء الإعداد القديم بعد فشل في سطر أوسط لا أول سطر فقط.",
          ],
          en: [
            "Build the complete new state in a temporary then noexcept-swap; no incremental mutation of the original.",
            "A custom exception with line number and context, caught by reference in the test.",
            "Proof old settings survive failure on a middle line, not only the first.",
          ],
        },
        hint: {
          ar: "الضمان القوي يولد من ترتيب العمليات: كل ما قد يرمي يحدث على المؤقت، وكل ما يمس الأصل لا يرمي. راجع أي سطر يخالف هذا التقسيم.",
          en: "The strong guarantee is born from operation ordering: everything that may throw happens on the temporary; everything touching the original cannot throw. Audit any line violating this split.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <map>
#include <sstream>
#include <stdexcept>
#include <string>
struct ConfigError : std::runtime_error {
  int line;
  ConfigError(int l, const std::string& text)
      : std::runtime_error("bad config line " + std::to_string(l) +
                           ": " + text),
        line(l) {}
};
using Config = std::map<std::string, std::string>;
void loadInto(Config& target, const std::string& text) {
  Config fresh;                              // build on temporary
  std::istringstream in(text);
  std::string row;
  int lineNo = 0;
  while (std::getline(in, row)) {
    ++lineNo;
    auto eq = row.find('=');
    if (eq == std::string::npos) throw ConfigError(lineNo, row);
    fresh[row.substr(0, eq)] = row.substr(eq + 1);
  }
  target.swap(fresh);                        // noexcept commit point
}
int main() {
  Config cfg{{"theme", "dark"}};
  try {
    loadInto(cfg, "lang=ar\\nbroken-line\\ntheme=light\\n");
  } catch (const ConfigError& e) {
    std::cout << e.what() << '\\n';
  }
  std::cout << "theme still " << cfg.at("theme") << '\\n';  // strong guarantee
  loadInto(cfg, "lang=ar\\ntheme=light\\n");
  std::cout << "theme now " << cfg.at("theme") << '\\n';
}`,
          explanation: {
            ar: "كل الرمي المحتمل على مؤقت، ونقطة الالتزام تبديل لا يرمي؛ الفشل في المنتصف يترك الأصل سليمًا والاستثناء يحمل رقم السطر.",
            en: "All potential throwing happens on a temporary and the commit point is a non-throwing swap; mid-input failure leaves the original intact and the exception carries the line number.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أعد تصميم واجهة أخطاء",
          en: "Exercise 2: redesign an error interface",
        },
        prompt: {
          ar: "واجهة بحث مستخدم تعيد مؤشرًا خامًا فارغًا عند الغياب وترمي عند غياب عادي، وتحليل عمر يرمي لمدخل متوقع الفساد. أعد تصميمهما بـ`optional` و`expected` مع تبرير، واكتب متصليهما بفحص آمن دون ابتلاع أو تدلٍّ.",
          en: "A user-lookup interface returns a null raw pointer on absence and throws on ordinary absence, and an age parser throws on expected-corrupt input. Redesign both with optional and expected with justification, writing callers with safe checks and no swallowing or dangling.",
        },
        requirements: {
          ar: [
            "بحث يعيد `optional` بقيمة مالكة لا مرجعًا متدليًا محتملًا.",
            "تحليل يعيد `expected` بسبب خطأ وصفي يفحصه المتصل فورًا.",
            "تبرير مكتوب لماذا لا استثناء في الحالتين ومتى يتغير الحكم.",
          ],
          en: [
            "Lookup returns optional with an owning value, not a potentially dangling reference.",
            "Parsing returns expected with a descriptive error cause checked immediately by the caller.",
            "Written justification for no exception in both cases and when the verdict would change.",
          ],
        },
        hint: {
          ar: "اسأل من يقرر: المتصل المباشر هنا يقرر الغياب والفساد فورًا، فالفشل قيمة في التوقيع لا قفزة لمعالج بعيد.",
          en: "Ask who decides: the immediate caller here decides absence and corruption at once, so failure is a value in the signature, not a jump to a distant handler.",
        },
        solution: {
          language: "cpp",
          code: `#include <expected>  // C++23: build with -std=c++23 (not c++20)
#include <iostream>
#include <optional>
#include <string>
#include <unordered_map>
std::optional<std::string> findUser(
    const std::unordered_map<int, std::string>& users, int id) {
  auto it = users.find(id);
  if (it == users.end()) return std::nullopt;
  return it->second;                          // owning copy, no dangling
}
std::expected<int, std::string> parseAge(const std::string& text) {
  try {
    int age = std::stoi(text);
    if (age < 0 || age > 150) return std::unexpected("age out of range");
    return age;
  } catch (const std::exception&) {
    return std::unexpected("not a number: " + text);
  }
}
int main() {
  std::unordered_map<int, std::string> users{{1, "sara"}};
  std::cout << findUser(users, 2).value_or("guest") << '\\n';
  auto age = parseAge("abc");
  if (!age) std::cout << "rejected: " << age.error() << '\\n';
  std::cout << "age " << parseAge("30").value() << '\\n';
}`,
          explanation: {
            ar: "غياب متوقع قيمة اختيارية مالكة، وفساد متوقع خطأ موصوف في التوقيع؛ المتصل يفحص فورًا ولا قفزة ولا مؤشر متدلٍّ.",
            en: "Expected absence as an owning optional value and expected corruption as a described error in the signature; the caller checks immediately with no jump and no dangling pointer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستثناء قفزة لمعالج تفك المكدس مدمّرة المحليات عكسيًا؛ أمانه بقدر `RAII` في كودك، فالملكية أساسه.",
      "ارمِ بالقيمة والتقط بالمرجع من الأخص للأعم، واستثناء مخصص بسياق منظم، ولا ابتلاع صامت ولا رمي من مدمّر.",
      "`noexcept` عقد إنهاء عند انتهاكه، يعلن حيث الوفاء يقيني كالنقل والتبديل والمدمّرات فتثق به الحاويات.",
      "ضمانات الأمان لا رمي وقوي وأساسي؛ انسخ وبدّل يحقق القوي ببناء مؤقت قد يرمي وتبديل لا يرمي.",
      "غياب متوقع `optional` وفشل موصوف فوري `expected` وفشل نادر بعيد المعالج استثناء؛ من يقرر يحدد الأداة.",
    ],
    takeawaysEn: [
      "An exception jumps to a handler, unwinding the stack and destroying locals in reverse; its safety equals your code's RAII, so ownership is its foundation.",
      "Throw by value, catch by reference most-specific-first, custom exceptions with structured context, no silent swallowing, no throwing from destructors.",
      "noexcept is a termination contract on violation, declared where keeping it is certain—moves, swap, destructors—so containers trust it.",
      "Safety guarantees are no-throw, strong, and basic; copy-and-swap achieves strong via a possibly-throwing temporary build and non-throwing swap.",
      "Expected absence is optional, immediate described failure is expected, rare distant-handler failure is an exception; who decides determines the tool.",
    ],
    glossary: [
      {
        term: "Stack unwinding",
        definition: {
          ar: "فك المكدس: تدمير الكائنات المحلية بترتيب عكسي إطارًا إطارًا أثناء صعود استثناء نحو معالجه، فيحرر `RAII` كل مورد.",
          en: "Stack unwinding: destroying local objects in reverse order frame by frame as an exception rises toward its handler, so RAII releases every resource.",
        },
      },
      {
        term: "noexcept",
        definition: {
          ar: "وعد تعاقدي بعدم الرمي؛ انتهاكه يستدعي `terminate` فورًا، وصدقه في النقل يجعل الحاويات تنقل بدل النسخ.",
          en: "A contractual no-throw promise; violating it calls terminate immediately, and its truth in moves makes containers move instead of copy.",
        },
      },
      {
        term: "Strong guarantee",
        definition: {
          ar: "الضمان القوي: تنجح العملية أو تترك الحالة كما كانت تمامًا، ويحقق غالبًا ببناء مؤقت قد يرمي ثم تبديل لا يرمي.",
          en: "Strong guarantee: an operation succeeds or leaves state exactly as before, usually achieved by a possibly-throwing temporary build then non-throwing swap.",
        },
      },
      {
        term: "std::optional",
        definition: {
          ar: "قيمة أو غياب متوقع بلا سبب في نوع الإرجاع، يفحص ويستخرج بأمان بـ`value_or` بدل مؤشر فارغ أو استثناء عادي.",
          en: "A value or expected absence without a cause in the return type, checked and extracted safely with value_or instead of a null pointer or ordinary exception.",
        },
      },
      {
        term: "std::expected",
        definition: {
          ar: "قيمة أو خطأ موصوف بنوع سبب منذ `C++23` ينتقل في التوقيع فيفحصه المتصل فورًا دون فك مكدس.",
          en: "A value or an error described by a cause type since C++23, travelling in the signature for immediate caller checking with no unwinding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-exceptions-error-handling-demo.js
// Simulates stack unwinding with RAII cleanup, optional, expected.
// Run: node cpp-exceptions-error-handling-demo.js
function makeGuard(name) {
  return { released: false, release: function () {
    if (!this.released) { this.released = true;
      console.log("RAII released:", name); } } };
}
function readConfig(path) {
  const file = makeGuard("file:" + path);
  const lock = makeGuard("lock");
  try {
    if (path === "missing.txt") {
      const err = new Error("cannot open " + path);
      err.path = path; // structured context, like a custom exception
      throw err;
    }
    return "theme=dark";
  } finally { lock.release(); file.release(); } // reverse-order unwind
}
try {
  console.log(readConfig("missing.txt"));
  console.log("never reached");
} catch (e) {
  console.log("handled:", e.message, "| path:", e.path);
}
function findUser(users, id) { return id in users ? users[id] : null; }
function parsePort(text) {
  const port = Number(text);
  if (!Number.isInteger(port)) return { error: "not a number: " + text };
  if (port < 1 || port > 65535) return { error: "port out of range" };
  return { value: port };
}
console.log("guest fallback:", findUser({ 1: "sara" }, 9) || "guest");
console.log("port ok:", parsePort("8080").value,
            "| port bad:", parsePort("99999").error);
console.log("rule: rare+distant=exception, expected=value in signature");`,
    quiz: [
      {
        questionAr:
          "دالة عميقة ترمي استثناء ووسطاء لا يلتقطون. ماذا يحدث للكائنات المحلية المالكة في الإطارات الوسيطة؟",
        questionEn:
          "A deep function throws and intermediaries do not catch. What happens to owning local objects in intermediate frames?",
        optionsAr: [
          "تتسرب لأن أسطر التنظيف بعد النداء لا تُنفّذ",
          "تُدمَّر بترتيب عكسي أثناء فك المكدس فيحرر `RAII` مواردها حتميًا قبل وصول المعالج",
          "تبقى حية حتى نهاية البرنامج",
          "تُدمَّر بترتيب إنشائها نفسه",
        ],
        optionsEn: [
          "They leak because cleanup lines after the call do not execute",
          "They are destroyed in reverse order during unwinding, so RAII releases their resources deterministically before the handler",
          "They stay alive until program end",
          "They are destroyed in their construction order",
        ],
        answer: 1,
        explanationAr:
          "فك المكدس يدمّر المحليات عكسيًا إطارًا إطارًا. لهذا أمان الاستثناءات يساوي انضباط `RAII` والملكية في الكود.",
        explanationEn:
          "Unwinding destroys locals in reverse, frame by frame. Hence exception safety equals RAII and ownership discipline in the code.",
      },
      {
        questionAr: "لماذا تعلن عمليات النقل `noexcept`، وما ثمن إعلان كاذب؟",
        questionEn:
          "Why declare move operations noexcept, and what is a false declaration's price?",
        optionsAr: [
          "توثيق فقط بلا أثر، والكذب بلا ثمن",
          "لمنع النسخ نهائيًا، والكذب خطأ ترجمة",
          "الحاويات تنقل عند النمو فقط إن كان النقل `noexcept` وإلا نسخت؛ وإن رمى فعلًا استدعي `terminate` وأنهي البرنامج",
          "لتسريع الرمي نفسه عند حدوثه",
        ],
        optionsEn: [
          "Documentation only with no effect, and lying is free",
          "To forbid copying entirely, and lying is a compile error",
          "Containers move on growth only if the move is noexcept, otherwise they copy; and if it actually throws, terminate ends the program",
          "To speed up throwing itself when it happens",
        ],
        answer: 2,
        explanationAr:
          "`noexcept` عقد يثق به المترجم والحاويات. صدقه مكسب أداء وضمان، وكذبه إنهاء فوري بلا معالج.",
        explanationEn:
          "noexcept is a contract the compiler and containers trust. Its truth gains performance and guarantees; its falsehood is immediate termination with no handler.",
      },
      {
        questionAr:
          "بحث مستخدم قد يغيب عادة والمتصل المباشر يقرر بديلًا فورًا. الأداة الأنسب؟",
        questionEn:
          "A user lookup may ordinarily be absent and the immediate caller decides a fallback at once. The fittest tool?",
        optionsAr: [
          "استثناء لكل غياب",
          "مؤشر خام فارغ يفحصه المتصل",
          "رمز خطأ عام بلا نوع",
          "`std::optional` بقيمة مالكة: الغياب المتوقع في النوع وفحص فوري آمن بـ`value_or`",
        ],
        optionsEn: [
          "An exception for every absence",
          "A null raw pointer for the caller to check",
          "A bare untyped error code",
          "std::optional with an owning value: expected absence in the type and safe immediate checking via value_or",
        ],
        answer: 3,
        explanationAr:
          "من يقرر هو المتصل المباشر والغياب متوقع، فالفشل قيمة في التوقيع لا قفزة استثناء ولا مؤشر متدلٍّ محتمل.",
        explanationEn:
          "The immediate caller decides and absence is expected, so failure is a value in the signature, not an exception jump or a potentially dangling pointer.",
      },
      {
        questionAr:
          "إسناد يبني نسخة كاملة في مؤقت قد يرمي ثم يبدّل `noexcept` مع الأصل. أي ضمان يحقق؟",
        questionEn:
          "Assignment builds a complete copy in a possibly-throwing temporary, then noexcept-swaps with the original. Which guarantee?",
        optionsAr: [
          "القوي: ينجح أو يترك الأصل كما كان تمامًا لأن كل الرمي حدث على المؤقت قبل نقطة الالتزام",
          "الأساسي فقط لأن نسخًا حدث",
          "لا ضمان لأن استثناء قد يحدث أصلًا",
          "لا رمي لأن التبديل لا يرمي",
        ],
        optionsEn: [
          "Strong: succeeds or leaves the original exactly as before, because all throwing happened on the temporary before the commit point",
          "Basic only because copying occurred",
          "No guarantee because an exception may occur at all",
          "No-throw because swap does not throw",
        ],
        answer: 0,
        explanationAr:
          "انسخ وبدّل هو وصفة الضمان القوي الكلاسيكية: رمي محتمل على المؤقت، والتزام ذري الظهور بتبديل لا يرمي.",
        explanationEn:
          "Copy-and-swap is the classic strong-guarantee recipe: potential throwing on the temporary, atomic-looking commit via non-throwing swap.",
      },
    ],
  },
  {
    slug: "cpp-unit-2-project",
    titleAr:
      "مشروع الوحدة: محلل سجلات نصي بـ`STL` والملكية والقوالب ومعايير قبول",
    titleEn:
      "Unit project: a text log analyzer with STL, ownership, templates, and acceptance criteria",
    summaryAr:
      "مشروع الوحدة يجمع كل ما بنيته: ملكية صريحة بمؤشرات ذكية، ونقل بلا نسخ زائد، وحاويات مختارة بمبرر، وخوارزميات ولامدا وعروض نطاقات، وقوالب مقيدة بمفاهيم، ومعالجة أخطاء بقيم واستثناءات في مواضعها الصحيحة. ستبني أداة سطر أوامر (`CLI`) لتحليل ملفات سجلات نصية (`Log Analyzer`): تقرأ ملفًا أو أكثر، تحلّل كل سطر إلى طابع زمني ومستوى ورسالة، تعدّ بحسب المستوى والمصدر، تستخرج أكثر الرسائل تكرارًا وأبطأ العمليات، وتصفّي بحسب مستوى وبحث نصي، وتطبع تقريرًا مرتبًا أو تصدّره. المشروع مقسم مراحل بمعايير قبول (`Acceptance Criteria`) قابلة للاختبار لكل مرحلة، من هيكل يترجم ويعمل إلى تقرير كامل مختبر بملفات عينة وحالات فشل، بحيث تنهي الوحدة ببرنامج حقيقي تملك قراراته وتستطيع شرح كل اختيار فيه. وهو بوابتك العملية للوحدة التالية، لأن عضلات الملكية والحاويات والخوارزميات والقوالب والأخطاء سترافقك في كل برنامج `C++` حقيقي تبنيه بعد ذلك.",
    summaryEn:
      "The unit project integrates everything you built: explicit ownership with smart pointers, moves without excess copies, containers chosen with justification, algorithms, lambdas and range views, concept-constrained templates, and error handling with values and exceptions in their right places. You will build a command-line log analyzer tool: reading one or more files, parsing each line into timestamp, level and message, counting by level and source, extracting the most frequent messages and slowest operations, filtering by level and text search, and printing or exporting a sorted report. The project is split into stages with testable acceptance criteria per stage, from a compiling working skeleton to a complete report tested with sample files and failure cases, so you finish the unit with a real program whose decisions you own and can explain every choice in.",
    duration: "180 دقيقة",
    source: "https://en.cppreference.com/w/cpp/filesystem",
    prerequisitesAr: [
      "دروس الوحدة الستة كلها: ملكية ونقل وحاويات وخوارزميات وقوالب ومفاهيم ومعالجة أخطاء.",
      "قراءة ملفات نصية سطرًا سطرًا ومعاملات سطر أوامر `argc`/`argv` من الوحدة الأولى.",
      "ترجمة برنامج متعدد الملفات بأداة بناء بسيطة وتشغيله على ملفات عينة من صنعك.",
    ],
    prerequisitesEn: [
      "All six unit lessons: ownership, moves, containers, algorithms, templates, concepts, and error handling.",
      "Reading text files line by line and argc/argv command-line arguments from unit one.",
      "Compiling a multi-file program with a simple build tool and running it on sample files you create.",
    ],
    objectivesAr: [
      "تصميم برنامج كامل بملكية صريحة: من يملك الإدخالات والتقرير، ومراقبون بمراجع وعروض بلا تدلٍّ.",
      "اختيار حاويات بمبرر مكتوب: متجه إدخالات وخريطة عدّ مجزأة ومرتبة تقرير، مع قواعد إبطال مراعاة.",
      "معالجة بيانات بخوارزميات وعروض كسولة ولامدا ملتقطة بالنسخ ومقارنات صارمة بمفاتيح حاسمة.",
      "كتابة قالب عدّ أو تجميع مقيد بمفهوم يعمل على أنواع مفاتيح متعددة دون تكرار منطق.",
      "معالجة أخطاء بمنهج: `expected` لتحليل سطر، واستثناء لملف إقلاع مفقود، واختبارات قبول لكل مرحلة.",
    ],
    objectivesEn: [
      "Design a complete program with explicit ownership: who owns entries and report, observers by reference and views without dangling.",
      "Choose containers with written justification: entry vector, hashed counting map, ordered report map, respecting invalidation rules.",
      "Process data with algorithms, lazy views, copy-capturing lambdas, and strict comparators with decisive keys.",
      "Write a concept-constrained counting or aggregation template working over multiple key types without duplicated logic.",
      "Handle errors by method: expected for line parsing, exception for a missing startup file, and acceptance tests per stage.",
    ],
    explanationAr: [
      "مواصفة المشروع: أداة `log-analyzer` تأخذ مسارات ملفات سجل وخيارات تصفية من سطر الأوامر، كل سطر بصيغة طابع زمني ومستوى (`DEBUG`/`INFO`/`WARN`/`ERROR`) ومصدر ورسالة، وقد تتضمن مدة عملية اختيارية. تخرج الأداة تقريرًا: إجمالي الأسطر والصالح والفاسد، عدّ بحسب المستوى والمصدر، أكثر خمس رسائل تكرارًا، أبطأ خمس عمليات إن وجدت مدة، وقائمة مصفاة بمستوى أدنى أو بحث نصي عند الطلب. ملفات عينة تصنعها بنفسك بأسطر صالحة وفاسدة وحدودية هي عقد اختبارك. صمم قبل الكود بثلاثة أسئلة الوحدة: من يملك ماذا؟ الإدخالات المحللة يملكها `vector<LogEntry>` بالقيمة، والتقرير قيم مشتقة، ولا مؤشر ذكي إلا حيث ملكية متعددة الأشكال أو عمر ممتد حقيقي، فالمشروع يختبر ضبط الملكية لا استعراضها. ما العملية المهيمنة؟ مرور وعدّ وفرز تقرير صغير. من يقرر الفشل؟ سطر فاسد قرار محلي، وملف مفقود قرار إقلاع.",
      "بنية البرنامج طبقات صغيرة واضحة الملكية والاعتماد: محلل سطر (`Parser`) دالة نقية تعيد `expected<LogEntry, ParseError>` بلا حالة، ومجمّع (`Aggregator`) يستهلك إدخالات ويبني عدّادات بخريطة مجزأة لمفاتيح نصية ومرتبة حيث يلزم عرض مرتب، ومرشحات عروض نطاقات للتصفية والبحث، وكاتب تقرير (`Reporter`) يرتب ويطبع بمقارنات صارمة ومفاتيح حاسمة عند التساوي. قالب تجميع عام مقيد بمفهوم يعدّ بحسب مفتاح مستخرج بلامدا، فيعمل للمستوى والمصدر والرسالة بمنطق واحد. كل طبقة تختبر وحدها بمدخلات مصنوعة قبل ربطها، فإذا انكسر شيء عرفت طبقته. واجهات الطبقات بمراجع مراقبة وقيم منقولة، ولا حالة عامة مخفية، ولا مؤشر خام مخزّن عبر تعديل حاوية.",
      "مراحل التنفيذ بمعايير قبول لا بتمنيات: مرحلة هيكل يترجم ويقرأ ملفًا ويطبع عدّ أسطر، ومرحلة تحليل يصنف صالحًا وفاسدًا دون انهيار، ومرحلة تجميع وعدّ وفرز تقرير، ومرحلة تصفية وبحث وخيارات سطر أوامر، ومرحلة صلابة بملفات كبيرة وفارغة ومفقودة وأسطر حدّية. كل مرحلة تنتهي باختبار قبول مكتوب قبل كودها: مدخل معروف ومخرج متوقع وحالة فشل. التزم بترتيب المراحل ولا تقفز للزخرفة؛ برنامج صغير يعمل ويتوسع خير من تصميم كامل لا يترجم. واحفظ تقدمك بلقطات `Git` عند كل مرحلة مقبولة كما تعلمت في دورة `Git`، فالمشروع نفسه تطبيق لعادة اللقطات الصغيرة.",
      "معايير الجودة التي يراجع بها مشروعك هي دروس الوحدة نفسها قائمة فحص: لا `new`/`delete` مكشوف، لا نسخ خفية في حلقات المرور، حاويات مبررة في تعليق تصميم قصير، مقارنات صارمة، التقاط بالنسخ في لامدا مخزّنة أو معادة، عروض لا تعيش بعد مصدرها، أخطاء بقيم حيث القرار محلي واستثناء حيث الإقلاع، و`noexcept` صادق في النقل. وقياس أداء بسيط على ملف مولّد كبير يتحقق أن العدّ والمرور خطيان عمليًا لا تربيعيان خفيين بحلقة بحث داخل حلقة. أنهي بتقرير مشروع قصير: قرارات ملكية وحاويات وأخطاء، وما تعلمته، وما ستغيره لو كبرت البيانات مئة ضعف، فالشرح جزء من الهندسة لا ملحق بها.",
    ],
    explanationEn: [
      "Project specification: a log-analyzer tool taking log file paths and filter options from the command line, each line formatted as timestamp, level (DEBUG/INFO/WARN/ERROR), source and message, possibly with an optional operation duration. The tool outputs a report: total, valid and corrupt lines; counts by level and source; the five most frequent messages; the five slowest operations if durations exist; and a filtered list by minimum level or text search on request. Sample files you create yourself with valid, corrupt and boundary lines are your test contract. Design before code with the unit's three questions: who owns what? Parsed entries are owned by vector<LogEntry> by value, the report is derived values, and no smart pointer appears except for genuine polymorphic or extended lifetime—the project tests ownership discipline, not its display. What is the dominant operation? Traversal, counting, and sorting a small report. Who decides failure? A corrupt line is a local decision; a missing file is a startup decision.",
      "Program structure is small layers with clear ownership and dependencies: a line parser, a pure function returning expected<LogEntry, ParseError> with no state; an aggregator consuming entries and building counters with a hashed map for text keys and ordered where sorted display is needed; range-view filters for filtering and search; and a reporter sorting and printing with strict comparators and decisive keys on ties. A generic concept-constrained aggregation template counts by a lambda-extracted key, serving level, source and message with one logic. Each layer is tested alone with fabricated inputs before wiring, so when something breaks you know its layer. Layer interfaces use observing references and moved values, no hidden global state, and no raw pointer stored across container mutation.",
      "Implementation stages carry acceptance criteria, not wishes: a skeleton stage compiling, reading a file and printing line counts; a parsing stage classifying valid and corrupt without crashing; an aggregation stage counting and sorting the report; a filtering stage with search and command-line options; and a hardening stage with large, empty and missing files and boundary lines. Each stage ends with an acceptance test written before its code: known input, expected output, and a failure case. Keep stage order and do not jump to decoration; a small working program that grows beats a complete design that does not compile. Save progress with Git snapshots at each accepted stage as you learned in the Git course—the project itself applies the small-snapshot habit.",
      "The quality criteria reviewing your project are the unit's lessons themselves as a checklist: no exposed new/delete, no hidden copies in traversal loops, containers justified in a short design comment, strict comparators, copy capture in stored or returned lambdas, views not outliving their source, errors as values where the decision is local and exceptions where startup, honest noexcept in moves. A simple performance measurement on a large generated file verifies counting and traversal are practically linear, not hidden quadratic with a search loop inside a loop. Finish with a short project report: ownership, container and error decisions, what you learned, and what you would change if data grew a hundredfold—explanation is part of engineering, not an appendix to it.",
    ],
    sections: [
      {
        title: {
          ar: "المرحلتان 1–2: هيكل ومحلل سطر بـ`expected`",
          en: "Stages 1–2: skeleton and a line parser with expected",
        },
        paragraphs: {
          ar: [
            "معيار قبول الهيكل: البرنامج يترجم بتحذيرات مفعلة، يأخذ مسار ملف من سطر الأوامر، يطبع عدّ الأسطر، وملف مفقود ينهي برسالة واضحة ورمز خروج غير صفري لا انهيار. محلل السطر دالة نقية تعيد `expected` لأن فساد سطر فشل متوقع قراره محلي: عدّه فاسدًا وواصل، لا استثناء يوقف تحليل ملف كامل لسطر واحد. عرّف صيغة السطر بدقة في وثيقة مشروعك قبل التحليل: فواصل وحقول إلزامية واختيارية ومستويات مقبولة، وكل انحراف خطأ تحليل موصوف لا تخمين متسامح يخفي فساد بيانات. واختبر المحلل وحده بأسطر مصنوعة: صالح كامل، ناقص حقل، مستوى مجهول، مدة فاسدة، سطر فارغ.",
            "ملكية الإدخالات بالقيمة في `vector` مع `reserve` تقريبي عند معرفة حجم ملف، ونقل الإدخال المحلل إلى الحاوية بـ`push_back(std::move(entry))` أو بناء في المكان. لا تخزّن مراجع أسطر خام من مخزن قراءة يعاد استخدامه؛ الإدخال يملك سلاسله فيعيش مستقلًا عن مخزن السطر. وعدّ الفاسد مع الاحتفاظ بأمثلة أولى قليلة ورقم سطرها لتقرير مفيد، لا كل الأسطر الفاسدة في ذاكرة بلا حد. هذه قرارات صغيرة مبكرة تمنع إعادة تصميم مؤلمة لاحقًا حين تكبر الملفات.",
          ],
          en: [
            "Skeleton acceptance criterion: the program compiles with warnings enabled, takes a file path from the command line, prints line count, and a missing file ends with a clear message and non-zero exit code, not a crash. The line parser is a pure function returning expected because line corruption is expected failure with a local decision: count it corrupt and continue, not an exception halting a whole file's analysis for one line. Define the line format precisely in your project document before parsing: separators, required and optional fields, accepted levels, and every deviation a described parse error, not tolerant guessing hiding data corruption. Test the parser alone with fabricated lines: fully valid, missing field, unknown level, corrupt duration, empty line.",
            "Entries are owned by value in a vector with approximate reserve when file size is known, moving the parsed entry into the container with push_back(std::move(entry)) or building in place. Store no references to raw lines from a reused read buffer; the entry owns its strings, living independently of the line buffer. Count corrupt lines retaining a few first examples with line numbers for a useful report, not every corrupt line in unbounded memory. These small early decisions prevent painful redesign later when files grow.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <expected>  // C++23: build with -std=c++23 (not c++20)
#include <iostream>
#include <sstream>
#include <string>
struct LogEntry {
  std::string timestamp;
  std::string level;
  std::string source;
  std::string message;
};
std::expected<LogEntry, std::string> parseLine(const std::string& line) {
  std::istringstream in(line);
  LogEntry e;
  if (!(in >> e.timestamp >> e.level >> e.source))
    return std::unexpected("missing fields: " + line);
  if (e.level != "DEBUG" && e.level != "INFO" &&
      e.level != "WARN" && e.level != "ERROR")
    return std::unexpected("unknown level: " + e.level);
  std::getline(in, e.message);
  if (!e.message.empty() && e.message[0] == ' ') e.message.erase(0, 1);
  if (e.message.empty()) return std::unexpected("empty message");
  return e;
}
int main() {
  auto ok = parseLine("2026-12-27T01:00:00 INFO api started ok");
  auto bad = parseLine("broken line");
  std::cout << ok.value().level << ':' << ok.value().message << '\\n';
  std::cout << "rejected: " << bad.error() << '\\n';
}`,
          explanation: {
            ar: "محلل نقي يعيد إدخالًا مالكًا سلاسله أو خطأ موصوفًا؛ فساد سطر قرار محلي لا يوقف تحليل الملف كله.",
            en: "A pure parser returns an entry owning its strings or a described error; line corruption is a local decision not halting whole-file analysis.",
          },
          expectedOutput:
            "INFO:started ok\nrejected: missing fields: broken line",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صيغة سطر موثقة قبل محلل",
            en: "Note: a documented line format before a parser",
          },
          body: {
            ar: "اكتب صيغة السجل وحقوله الإلزامية والاختيارية في وثيقة المشروع أولًا؛ المحلل ينفذ عقدًا مكتوبًا، وكل انحراف عنه خطأ موصوف لا تخمين متسامح.",
            en: "Write the log format and its required and optional fields in the project document first; the parser implements a written contract, and every deviation is a described error, not tolerant guessing.",
          },
        },
      },
      {
        title: {
          ar: "المرحلتان 3–4: تجميع قالب وتصفية عروض وتقرير مرتب",
          en: "Stages 3–4: template aggregation, view filtering, sorted report",
        },
        paragraphs: {
          ar: [
            "قالب عدّ عام مقيد بمفهوم مفتاح قابل للتجزئة والمساواة يعدّ بحسب مستخرج لامدا، فيخدم المستوى والمصدر والرسالة بمنطق واحد مختبر. العدّ بخريطة مجزأة لبحث نقطي كثيف، ثم تحويل ناتج صغير إلى متجه أزواج وفرزه بمقارن صارم: عدّ تنازلي ثم مفتاح تصاعدي حاسم عند التساوي، فتقرير ثابت قابل للمقارنة في الاختبارات. معيار قبول التجميع: ملف عينة معروف العدّ يطابق التقرير تمامًا، وتساوي عدّات يخرج بترتيب مفتاح حاسم لا بترتيب تجزئة عشوائي. وأكثر خمسة تقطع بعد الفرز بـ`take` أو حدود متجه آمنة عند أقل من خمسة.",
            "التصفية والبحث عروض كسولة على متجه الإدخالات: مستوى أدنى بترتيب شدة معرّف بخريطة مستوى إلى رتبة، وبحث نصي جزئي في الرسالة والمصدر، وخيارات سطر أوامر تحلل بعناية وترفض مجهولًا برسالة استخدام. معيار قبولها: مرشحات معروفة على عينة معروفة تخرج قائمة متوقعة، وخيار مجهول يفشل بوضوح، وتصفية بلا نتائج تقرير فارغ نظيف لا انهيار. العرض يعيش أثناء طباعة فورية فقط؛ إن خزّنت ناتج تصفية لاستخدام لاحق جسّده قيمًا أو فهارس، لا عرضًا على متجه قد يتعدل أو يموت.",
          ],
          en: [
            "A generic counting template constrained by a hashable-and-equatable key concept counts by a lambda extractor, serving level, source and message with one tested logic. Counting uses a hashed map for dense point lookup, then converts the small result to a vector of pairs sorted by a strict comparator: count descending, then key ascending decisive on ties, giving a stable report comparable in tests. Aggregation acceptance criterion: a sample file of known counts matches the report exactly, and tied counts emerge in decisive key order, not random hash order. Top five cuts after sorting with take or safe vector bounds when fewer than five exist.",
            "Filtering and search are lazy views over the entry vector: minimum level via a severity rank map, substring search in message and source, and command-line options parsed carefully rejecting unknowns with a usage message. Their acceptance criterion: known filters on a known sample produce the expected list, an unknown option fails clearly, and filtering with no results yields a clean empty report, not a crash. A view lives only during immediate printing; if storing a filter result for later use, materialize values or indices, not a view over a vector that may mutate or die.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <concepts>
#include <iostream>
#include <ranges>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>
struct LogEntry { std::string level; std::string source; std::string message; };
template <class Key, class Extract>
  requires std::invocable<Extract, const LogEntry&>
std::vector<std::pair<Key, int>> countBy(
    const std::vector<LogEntry>& entries, Extract extract) {
  std::unordered_map<Key, int> counts;
  for (const auto& e : entries) counts[extract(e)]++;
  std::vector<std::pair<Key, int>> result(counts.begin(), counts.end());
  std::ranges::sort(result, [](const auto& a, const auto& b) {
    if (a.second != b.second) return a.second > b.second;  // strict
    return a.first < b.first;                              // tie-break
  });
  return result;
}
int main() {
  std::vector<LogEntry> entries{{"INFO", "api", "started"},
                                {"ERROR", "api", "timeout"},
                                {"INFO", "db", "ready"},
                                {"ERROR", "db", "timeout"}};
  for (const auto& [level, n] :
       countBy<std::string>(entries, [](const LogEntry& e) { return e.level; }))
    std::cout << level << ':' << n << ' ';
  std::cout << '\\n';
  auto errors = entries | std::views::filter(
      [](const LogEntry& e) { return e.level == "ERROR"; });
  for (const auto& e : errors) std::cout << e.source << ':' << e.message << ' ';
  std::cout << '\\n';
}`,
          explanation: {
            ar: "قالب عدّ مقيد بمستخرج مفتاح يخدم أي حقل، وفرز صارم بمفتاح حاسم، وتصفية عرض كسولة للطباعة الفورية.",
            en: "A key-extractor-constrained counting template serving any field, strict sorting with a decisive key, and lazy view filtering for immediate printing.",
          },
          expectedOutput: `ERROR:2 INFO:2 
api:timeout db:timeout `,
        },
        table: {
          title: {
            ar: "معايير قبول المراحل: مدخل ومخرج وفشل",
            en: "Stage acceptance criteria: input, output, failure",
          },
          headers: {
            ar: ["المرحلة", "مدخل اختبار", "مخرج متوقع", "حالة فشل"],
            en: ["Stage", "Test input", "Expected output", "Failure case"],
          },
          rows: [
            {
              cellsAr: [
                "1 هيكل وقراءة",
                "ملف عينة معروف الأسطر",
                "عدّ أسطر صحيح ورمز خروج صفر",
                "ملف مفقود: رسالة وخروج غير صفري",
              ],
              cellsEn: [
                "1 Skeleton and reading",
                "Sample file of known lines",
                "Correct line count, exit zero",
                "Missing file: message, non-zero exit",
              ],
            },
            {
              cellsAr: [
                "2 تحليل سطر",
                "أسطر صالحة وفاسدة مصنوعة",
                "تصنيف صحيح وعدّ فاسد بأمثلة",
                "سطر فارغ ومستوى مجهول بلا انهيار",
              ],
              cellsEn: [
                "2 Line parsing",
                "Fabricated valid and corrupt lines",
                "Correct classification, corrupt count with examples",
                "Empty line and unknown level, no crash",
              ],
            },
            {
              cellsAr: [
                "3 تجميع وتقرير",
                "عينة بعدّات وتساويات معروفة",
                "تقرير مطابق وترتيب حاسم عند التساوي",
                "أقل من خمس رسائل: قطع آمن",
              ],
              cellsEn: [
                "3 Aggregation and report",
                "Sample with known counts and ties",
                "Matching report, decisive tie order",
                "Fewer than five messages: safe cut",
              ],
            },
            {
              cellsAr: [
                "4 تصفية وخيارات",
                "مرشح مستوى وبحث على عينة",
                "قائمة متوقعة تمامًا",
                "خيار مجهول وتصفية فارغة نظيفة",
              ],
              cellsEn: [
                "4 Filtering and options",
                "Level filter and search on sample",
                "Exactly the expected list",
                "Unknown option; clean empty filter result",
              ],
            },
            {
              cellsAr: [
                "5 صلابة وأداء",
                "ملف مولّد كبير وفارغ وحدّي",
                "زمن خطي عملي وذاكرة معقولة",
                "أسطر عملاقة وحقول حدّية بلا تسريب",
              ],
              cellsEn: [
                "5 Hardening and performance",
                "Large generated, empty, boundary files",
                "Practically linear time, sane memory",
                "Giant lines and boundary fields, no leak",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبار قبول مكتوب قبل كود مرحلته",
            en: "Tip: an acceptance test written before its stage's code",
          },
          body: {
            ar: "مدخل معروف ومخرج متوقع وحالة فشل لكل مرحلة قبل تنفيذها يحول التقدم من انطباع إلى دليل، ويكشف انحراف المواصفة مبكرًا رخيصًا.",
            en: "Known input, expected output and a failure case per stage before implementing it turns progress from impression into evidence, exposing specification drift early and cheaply.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 5: صلابة وقياس وتقرير مشروع",
          en: "Stage 5: hardening, measurement, and project report",
        },
        paragraphs: {
          ar: [
            "الصلابة اختبار حدود لا زخرفة أخيرة: ملف فارغ تقرير أصفار نظيف، ملف كله فاسد عدّ فاسد كامل بلا انهيار، سطر عملاق لا يفيض مخزنًا ثابتًا لأنك تقرأ بـ`getline` إلى `string` نامية، مدة سالبة أو غير رقمية خطأ تحليل موصوف، وملفات متعددة تجمّع بعدّات مشتركة وترتيب إدخال موثّق. وقياس أداء على ملف مولّد بمئة ألف سطر يتحقق خطية عملية: زمن يتضاعف تقريبًا مع الحجم لا يتربع، وذاكرة بحدود الإدخالات المحفوظة؛ إن احتفظت بكل الإدخالات للتصفية فذاكرة خطية مقبولة موثقة، وإن جمّعت متدفقًا دون حفظ فذاكرة عدّادات فقط وتصفية تحتاج مرورًا ثانيًا، قرار موثّق بمقايضته.",
            "تقرير المشروع الختامي صفحة واحدة صادقة: قرارات ملكية وحاويات وأخطاء بمبرراتها، معايير قبول محققة وأخرى مؤجلة بوعي، قياس أداء برقمه وبياناته، وما يتغير لو كبرت البيانات مئة ضعف أو صارت متدفقة لا ملفات. راجع قائمة فحص الوحدة على كودك سطرًا سطرًا قبل التسليم: ملكية وخفي نسخ ومقارن والتقاط وعرض وعمر وخطأ و`noexcept`. مشروع يشرح قراراته ويختبر حدوده أقوى مهنيًا من مشروع أكبر صامت، وهو بوابتك لوحدة تالية تبني على هذه العضلات لا تعيد تعلمها.",
          ],
          en: [
            "Hardening is boundary testing, not final decoration: an empty file yields a clean zero report, an all-corrupt file a full corrupt count with no crash, a giant line overflows no fixed buffer because you read with getline into a growing string, negative or non-numeric duration is a described parse error, and multiple files aggregate with shared counts and documented entry order. Performance measurement on a generated hundred-thousand-line file verifies practical linearity: time roughly doubles with size rather than quadrupling, memory bounded by retained entries; if you retain all entries for filtering, documented linear memory is acceptable, and if you aggregate streaming without retention, memory is counters only and filtering needs a second pass—a documented decision with its tradeoff.",
            "The closing project report is one honest page: ownership, container and error decisions with justifications, acceptance criteria met and others consciously deferred, a performance measurement with its number and data, and what changes if data grows a hundredfold or becomes streaming rather than files. Review the unit checklist over your code line by line before delivery: ownership, hidden copies, comparator, capture, view lifetime, errors, noexcept. A project explaining its decisions and testing its boundaries is professionally stronger than a larger silent one, and it is your gate to a next unit building on these muscles rather than relearning them.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <chrono>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
struct LogEntry { std::string level; std::string message; };
int main() {
  std::vector<LogEntry> entries;
  entries.reserve(100000);
  const char* levels[] = {"DEBUG", "INFO", "WARN", "ERROR"};
  for (int i = 0; i < 100000; ++i)
    entries.push_back({levels[i % 4], "msg" + std::to_string(i % 50)});
  auto start = std::chrono::steady_clock::now();
  std::unordered_map<std::string, int> byLevel;
  byLevel.reserve(16);
  for (const auto& e : entries) byLevel[e.level]++;   // linear counting
  auto elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(
      std::chrono::steady_clock::now() - start);
  std::cout << "entries=" << entries.size()
            << " ERROR=" << byLevel.at("ERROR")
            << " count_ms=" << elapsed.count() << '\\n';
  std::cout << "empty-file and all-corrupt cases: report zeros, no crash\\n";
}`,
          explanation: {
            ar: "توليد مئة ألف إدخال وعدّ خطي مقاس بالزمن؛ الصلابة تثبت بالأرقام وحالات الحدود لا بالانطباع.",
            en: "Generating a hundred thousand entries and timing linear counting; hardening is proven by numbers and boundary cases, not impression.",
          },
          expectedOutput:
            "entries=100000 ERROR=25000 count_ms=<small, machine-dependent>\nempty-file and all-corrupt cases: report zeros, no crash",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقفز للزخرفة قبل قبول الأساس",
            en: "Warning: do not jump to decoration before the core is accepted",
          },
          body: {
            ar: "ألوان وتصدير متعدد وصيغ إضافية قبل تحليل وتجميع مختبرين تبني على رمل. كل مرحلة تقبل باختبارها أولًا، والزخرفة آخر مرحلة إن بقي وقت وطاقة.",
            en: "Colors, multiple exports and extra formats before tested parsing and aggregation build on sand. Each stage is accepted by its test first; decoration is the last stage if time and energy remain.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استعراض مؤشرات ذكية حيث تكفي القيمة",
          en: "Displaying smart pointers where a value suffices",
        },
        body: {
          ar: "إدخالات يملكها متجه بالقيمة أبسط وأسرع من `unique_ptr` لكل سطر بلا تعدد أشكال أو عمر ممتد. الملكية الصريحة تعني أبسط مالك صحيح، لا أكثر الأدوات ظهورًا.",
          en: "Entries owned by a vector by value are simpler and faster than a unique_ptr per line with no polymorphism or extended lifetime. Explicit ownership means the simplest correct owner, not the most visible tools.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقرير بترتيب تجزئة غير حاسم عند التساوي",
          en: "A report in non-decisive hash order on ties",
        },
        body: {
          ar: "عدّات متساوية بلا مفتاح ثانٍ تخرج بترتيب تجزئة يتغير بين تشغيلات وبيانات فينكسر اختبار المقارنة وثقة القارئ. مقارن صارم بمفتاح حاسم دائمًا في التقارير.",
          en: "Tied counts without a second key emerge in hash order varying across runs and data, breaking comparison tests and reader trust. Always a strict comparator with a decisive key in reports.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استثناء يوقف ملفًا كاملًا لسطر فاسد واحد",
          en: "An exception halting a whole file for one corrupt line",
        },
        body: {
          ar: "فساد سطر فشل متوقع قراره محلي يعدّ ويواصل بـ`expected`، بينما ملف مفقود عند الإقلاع استثناء أو خروج واضح. خلط المستويين يجعل الأداة هشة أمام بيانات حقيقية قذرة.",
          en: "Line corruption is expected failure with a local count-and-continue decision via expected, while a missing startup file is an exception or clear exit. Mixing the levels makes the tool fragile before real dirty data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نفّذ المراحل بمعايير قبولها",
          en: "Exercise 1: implement the stages with their acceptance criteria",
        },
        prompt: {
          ar: "نفّذ محلل السجلات كاملًا في خمس مراحل مرتبة، لكل مرحلة اختبار قبول مكتوب قبل كودها وملف عينة معروف، والتزم بلقطة `Git` عند قبول كل مرحلة. سلّم برنامجًا يترجم بلا تحذيرات ويجتاز اختباراتك كلها.",
          en: "Implement the log analyzer fully in five ordered stages, each with an acceptance test written before its code and a known sample file, committing a Git snapshot at each stage's acceptance. Deliver a program compiling without warnings and passing all your tests.",
        },
        requirements: {
          ar: [
            "خمس مراحل بالترتيب: هيكل وتحليل وتجميع وتصفية وصلابة، بلا قفز للزخرفة.",
            "اختبار قبول لكل مرحلة: مدخل معروف ومخرج متوقع وحالة فشل.",
            "لقطة `Git` عند كل مرحلة مقبولة ورسالة تصف معيار قبولها المحقق.",
          ],
          en: [
            "Five stages in order: skeleton, parsing, aggregation, filtering, hardening, with no jump to decoration.",
            "An acceptance test per stage: known input, expected output, and a failure case.",
            "A Git snapshot at each accepted stage with a message describing its met acceptance criterion.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر برنامج يترجم ويقرأ ويطبع عدًّا، ثم أضف طبقة واحدة مقبولة في كل مرة؛ كل مرحلة تعمل وحدها قبل أن تبني عليها التالية.",
          en: "Start with the smallest program that compiles, reads and prints a count, then add one accepted layer at a time; each stage works alone before the next builds on it.",
        },
        solution: {
          language: "cpp",
          code: `// log-analyzer: stage-accepted skeleton of the full project.
// Build: g++ -std=c++23 -Wall -Wextra -O2 main.cpp -o log-analyzer
#include <expected>  // C++23: build with -std=c++23 (not c++20)
#include <fstream>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
struct LogEntry { std::string level; std::string source; std::string message; };
std::expected<LogEntry, std::string> parseLine(const std::string& line) {
  std::size_t p1 = line.find(' ');
  std::size_t p2 = p1 == std::string::npos ? p1 : line.find(' ', p1 + 1);
  std::size_t p3 = p2 == std::string::npos ? p2 : line.find(' ', p2 + 1);
  if (p3 == std::string::npos) return std::unexpected("missing fields");
  LogEntry e{line.substr(p1 + 1, p2 - p1 - 1),
             line.substr(p2 + 1, p3 - p2 - 1), line.substr(p3 + 1)};
  if (e.level != "DEBUG" && e.level != "INFO" &&
      e.level != "WARN" && e.level != "ERROR")
    return std::unexpected("unknown level");
  return e;
}
int main(int argc, char* argv[]) {
  if (argc < 2) { std::cerr << "usage: log-analyzer <file>\\n"; return 2; }
  std::ifstream in(argv[1]);
  if (!in) { std::cerr << "cannot open " << argv[1] << '\\n'; return 1; }
  std::vector<LogEntry> entries;
  std::string line;
  int corrupt = 0;
  while (std::getline(in, line)) {
    if (auto e = parseLine(line)) entries.push_back(std::move(*e));
    else ++corrupt;                       // local decision: count, continue
  }
  std::unordered_map<std::string, int> byLevel;
  for (const auto& e : entries) byLevel[e.level]++;
  std::cout << "valid=" << entries.size() << " corrupt=" << corrupt << '\\n';
  for (const auto& level : {"DEBUG", "INFO", "WARN", "ERROR"})
    std::cout << level << ':' << byLevel[level] << ' ';
  std::cout << '\\n';
}`,
          explanation: {
            ar: "هيكل عامل يجمع قراءة وتحليلًا بـ`expected` وعدًّا مجزأً وتقريرًا مرتب المستويات، قاعدة تقبل مرحليًا ثم تتوسع تصفية وصلابة.",
            en: "A working skeleton combining reading, expected parsing, hashed counting and a level-ordered report—a base accepted stage by stage, then extended with filtering and hardening.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقرير مشروع ومراجعة قائمة فحص",
          en: "Exercise 2: project report and checklist review",
        },
        prompt: {
          ar: "اكتب تقرير مشروع صفحة واحدة وراجع كودك بقائمة فحص الوحدة: ملكية وحاويات ومقارنات والتقاط وعروض وأخطاء و`noexcept` وقياس أداء. وثّق قرارًا واحدًا على الأقل غيرته المراجعة وسبب تغييره.",
          en: "Write a one-page project report and review your code against the unit checklist: ownership, containers, comparators, capture, views, errors, noexcept, and performance measurement. Document at least one decision the review changed and why.",
        },
        requirements: {
          ar: [
            "قرارات ملكية وحاويات وأخطاء بمبرراتها لا بأسمائها فقط.",
            "قياس أداء برقم وحجم بيانات وطريقة توليد قابلة لإعادة الإنتاج.",
            "قرار مغيّر بالمراجعة موثّق قبل وبعد وسبب، ومعيار قبول مؤجل بوعي إن وجد.",
          ],
          en: [
            "Ownership, container and error decisions with justifications, not names only.",
            "A performance measurement with number, data size, and reproducible generation method.",
            "A review-changed decision documented before/after with reason, and any consciously deferred acceptance criterion.",
          ],
        },
        hint: {
          ar: "راجع كودك بعين مراجع غريب يبحث عن نسخ خفية ومراجع متدلية ومقارنات غير حاسمة؛ كل ما تجده وتصلحه مادة تقريرك الأقوى.",
          en: "Review your code with a stranger reviewer's eye hunting hidden copies, dangling references and non-decisive comparators; everything you find and fix is your report's strongest material.",
        },
        solution: {
          language: "cpp",
          code: `// Project report (template to fill with your real numbers):
//
// Ownership: vector<LogEntry> owns entries by value; report values are
//   derived; no smart pointer needed (no polymorphism/extended life).
// Containers: unordered_map for counting (dense point lookup),
//   vector of pairs sorted for the report (decisive tie-break key).
// Errors: expected per corrupt line (local decision), clear exit for
//   a missing startup file (startup decision), no silent swallowing.
// Performance: 100000 generated lines, counting measured in ms,
//   roughly linear when doubling input (record your numbers here).
// Review change: report ties originally followed hash order;
//   added key tie-break so output is stable and testable.
// Deferred: streaming aggregation without retaining entries,
//   accepted consciously until files outgrow memory.
#include <iostream>
int main() {
  std::cout << "report written; checklist reviewed; decisions owned\\n";
}`,
          explanation: {
            ar: "قالب تقرير يوثق قرارات ومبررات وقياسًا وقرارًا غيّرته المراجعة، فيصبح الشرح جزءًا من تسليم المشروع لا ملحقًا اختياريًا.",
            en: "A report template documenting decisions, justifications, measurement, and a review-changed decision, making explanation part of project delivery, not an optional appendix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع كامل يختبر ضبط الأدوات لا استعراضها: قيمة حيث تكفي، ومؤشر ذكي حيث ملكية حقيقية ممتدة أو متعددة الأشكال.",
      "مراحل بمعايير قبول مكتوبة قبل كودها واختبارات مدخل ومخرج وفشل، ولقطة `Git` عند قبول كل مرحلة.",
      "عدّ مجزأ وفرز تقرير بمقارن صارم حاسم، وتصفية عروض كسولة للطباعة الفورية وتجسيد عند التخزين.",
      "سطر فاسد `expected` محلي وملف مفقود قرار إقلاع؛ خلط مستويات الخطأ يجعل الأداة هشة أمام بيانات حقيقية.",
      "تقرير مشروع يوثق قرارات وقياسًا ومراجعة قائمة فحص، فشرح الهندسة جزء من الهندسة وبوابة الوحدة التالية.",
    ],
    takeawaysEn: [
      "A complete project tests tool discipline, not display: value where sufficient, smart pointer where genuine extended or polymorphic ownership exists.",
      "Stages with acceptance criteria written before code, input/output/failure tests, and a Git snapshot at each stage's acceptance.",
      "Hashed counting, report sorting with a strict decisive comparator, lazy view filtering for immediate printing and materialization for storage.",
      "A corrupt line is a local expected, a missing file a startup decision; mixing error levels makes the tool fragile before real data.",
      "A project report documenting decisions, measurement and checklist review—explaining engineering is part of engineering and the next unit's gate.",
    ],
    glossary: [
      {
        term: "Acceptance criteria",
        definition: {
          ar: "معايير قبول: مدخل معروف ومخرج متوقع وحالة فشل مكتوبة قبل كود مرحلة، تحوّل التقدم من انطباع إلى دليل قابل للاختبار.",
          en: "Acceptance criteria: known input, expected output and a failure case written before a stage's code, turning progress from impression into testable evidence.",
        },
      },
      {
        term: "LogEntry",
        definition: {
          ar: "إدخال سجل: قيمة مالكة سلاسلها لطابع ومستوى ومصدر ورسالة، تخزّن بالقيمة في متجه يعيش مستقلًا عن مخزن قراءة السطر.",
          en: "LogEntry: a value owning its timestamp, level, source and message strings, stored by value in a vector living independently of the line read buffer.",
        },
      },
      {
        term: "Aggregator",
        definition: {
          ar: "المجمّع: طبقة تستهلك إدخالات وتبني عدّادات بحسب مفاتيح، بقالب عام مقيد يخدم المستوى والمصدر والرسالة بمنطق واحد.",
          en: "Aggregator: a layer consuming entries and building counters by keys, with a constrained generic template serving level, source and message in one logic.",
        },
      },
      {
        term: "Hardening",
        definition: {
          ar: "الصلابة: اختبار حدود بملفات فارغة وفاسدة وعملاقة وحدّية وقياس أداء، يثبت سلوكًا نظيفًا خارج العينة السعيدة.",
          en: "Hardening: boundary testing with empty, corrupt, giant and edge files plus performance measurement, proving clean behavior beyond the happy sample.",
        },
      },
      {
        term: "Streaming aggregation",
        definition: {
          ar: "تجميع متدفق: عدّ أثناء القراءة دون الاحتفاظ بكل الإدخالات، ذاكرة عدّادات فقط مقابل تصفية تحتاج مرورًا ثانيًا.",
          en: "Streaming aggregation: counting during reading without retaining all entries, counters-only memory in exchange for filtering needing a second pass.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-unit-2-project-demo.js
// Mini log analyzer: expected-style parse, hashed counting, filtering,
// decisive-tie report. Run: node cpp-unit-2-project-demo.js
const lines = [
  "2026-12-27T01:00:00 INFO api started ok",
  "2026-12-27T01:01:00 ERROR api timeout",
  "broken line",
  "2026-12-27T01:02:00 INFO db ready",
  "2026-12-27T01:03:00 ERROR db timeout",
  "2026-12-27T01:04:00 WARN api slow query",
];
const LEVELS = ["DEBUG", "INFO", "WARN", "ERROR"];
function parseLine(line) {
  const parts = line.split(" ");
  if (parts.length < 4) return { error: "missing fields" };
  const entry = { ts: parts[0], level: parts[1], source: parts[2],
                  message: parts.slice(3).join(" ") };
  if (!LEVELS.includes(entry.level)) return { error: "unknown level" };
  return { value: entry };
}
const entries = []; let corrupt = 0;
for (const line of lines) {
  const r = parseLine(line);
  if (r.value) entries.push(r.value); else corrupt++;
}
console.log("valid=" + entries.length + " corrupt=" + corrupt);
function countBy(extract) {
  const counts = new Map();
  for (const e of entries)
    counts.set(extract(e), (counts.get(extract(e)) || 0) + 1);
  return Array.from(counts.entries()).sort(function (a, b) {
    if (a[1] !== b[1]) return b[1] - a[1]; // count descending, strict
    return a[0] < b[0] ? -1 : 1;           // decisive tie-break
  });
}
const show = pairs => pairs.map(p => p[0] + ":" + p[1]).join(" ");
console.log("by level:", show(countBy(e => e.level)));
console.log("by message:", show(countBy(e => e.message)));
console.log("errors:", entries.filter(e => e.level === "ERROR")
  .map(e => e.source + ":" + e.message).join(" "));
console.log("acceptance: known sample, expected report, corrupt counted");`,
    quiz: [
      {
        questionAr:
          "إدخالات سجل محللة بلا تعدد أشكال ولا عمر ممتد عن التقرير. تخزينها الصحيح؟",
        questionEn:
          "Parsed log entries with no polymorphism and no lifetime beyond the report. Their correct storage?",
        optionsAr: [
          "`unique_ptr` لكل إدخال استعراضًا للملكية",
          "`shared_ptr` لكل إدخال احتياطًا",
          "`vector<LogEntry>` بالقيمة: أبسط مالك صحيح وأسرع مرور، بلا تخصيص لكل سطر",
          "مؤشرات خام إلى مخزن أسطر القراءة",
        ],
        optionsEn: [
          "unique_ptr per entry to display ownership",
          "shared_ptr per entry just in case",
          "vector<LogEntry> by value: simplest correct owner and fastest traversal, no allocation per line",
          "Raw pointers into the line read buffer",
        ],
        answer: 2,
        explanationAr:
          "الملكية الصريحة أبسط مالك صحيح. مؤشر ذكي بلا مبرر كلفة وتعقيد، ومؤشر خام لمخزن يعاد استخدامه تدلٍّ مؤكد.",
        explanationEn:
          "Explicit ownership is the simplest correct owner. An unjustified smart pointer is cost and complexity; a raw pointer into a reused buffer is certain dangling.",
      },
      {
        questionAr:
          "سطر فاسد واحد في ملف مئة ألف سطر. معالجة الخطأ الصحيحة في المحلل؟",
        questionEn:
          "One corrupt line in a hundred-thousand-line file. Correct error handling in the analyzer?",
        optionsAr: [
          "استثناء يوقف التحليل كله فورًا",
          "ابتلاع صامت دون عدّ",
          "إنهاء البرنامج برسالة عامة",
          "`expected` محلي: عدّه فاسدًا مع مثال ورقم سطر وواصل تحليل الباقي",
        ],
        optionsEn: [
          "An exception halting the whole analysis immediately",
          "Silent swallowing without counting",
          "Terminating the program with a generic message",
          "A local expected: count it corrupt with example and line number, and continue analyzing the rest",
        ],
        answer: 3,
        explanationAr:
          "فساد سطر فشل متوقع قراره محلي. الاستثناء أو الخروج لملف مفقود عند الإقلاع، لا لبيانات قذرة عادية.",
        explanationEn:
          "Line corruption is expected failure with a local decision. Exception or exit belongs to a missing startup file, not ordinary dirty data.",
      },
      {
        questionAr:
          "تقرير أكثر الرسائل تكرارًا فيه تساوي عدّات، وخرج بترتيب مختلف بين تشغيلين. السبب والإصلاح؟",
        questionEn:
          "A most-frequent-messages report has tied counts and emerged in different order across two runs. Cause and fix?",
        optionsAr: [
          "ترتيب تجزئة الخريطة غير حاسم عند التساوي؛ أضف مفتاحًا ثانيًا حاسمًا في مقارن صارم لثبات التقرير",
          "الخريطة المجزأة معطوبة ويجب حذفها",
          "الفرز يحتاج `<=` ليثبت التساوي",
          "أعد التشغيل حتى يستقر الترتيب",
        ],
        optionsEn: [
          "Hash-map order is non-decisive on ties; add a decisive second key in a strict comparator for report stability",
          "The hashed map is broken and must be removed",
          "Sorting needs <= to stabilize ties",
          "Rerun until the order stabilizes",
        ],
        answer: 0,
        explanationAr:
          "العدّ مجزأ والفرز تقريري بمقارن صارم: عدّ تنازلي ثم مفتاح تصاعدي. `<=` يكسر عقد الفرز ولا يثبّت شيئًا.",
        explanationEn:
          "Counting is hashed and report sorting uses a strict comparator: count descending, then key ascending. <= breaks the sort contract and stabilizes nothing.",
      },
      {
        questionAr:
          "معيار قبول مرحلة تجميع مكتوب قبل كودها. أي صيغة تحقق الغرض؟",
        questionEn:
          "An aggregation-stage acceptance criterion written before its code. Which form fulfills the purpose?",
        optionsAr: [
          "التجميع يعمل بشكل جيد عمومًا",
          "ملف عينة بعدّات وتساويات معروفة يطابق تقريره المتوقع تمامًا، وأقل من خمس رسائل يقطع بأمان",
          "الكود يترجم دون أخطاء",
          "التقرير يبدو معقولًا عند النظر",
        ],
        optionsEn: [
          "Aggregation works well in general",
          "A sample file with known counts and ties matches its expected report exactly, and fewer than five messages cuts safely",
          "The code compiles without errors",
          "The report looks reasonable at a glance",
        ],
        answer: 1,
        explanationAr:
          "معيار القبول مدخل معروف ومخرج متوقع وحالة حدّية قابلة للفحص، لا انطباع ولا مجرد ترجمة ناجحة.",
        explanationEn:
          "An acceptance criterion is known input, expected output and a checkable boundary case—not an impression or mere successful compilation.",
      },
    ],
  },
];
