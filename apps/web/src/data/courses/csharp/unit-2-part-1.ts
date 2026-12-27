import type { CourseLesson } from "@/data/course-types";

export const csharpUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "csharp-classes-records-structs",
    titleAr:
      "الأصناف والخصائص الحديثة في `C#`: `init` و`required`، و`record` مع `with`، و`struct` مع `readonly`، والمنشئات الأساسية `Primary Constructors`",
    titleEn:
      "Classes and modern properties in C#: init and required, records with with-expressions, readonly structs, and primary constructors",
    summaryAr:
      "الوحدة الثانية تبدأ من سؤال تصميم يومي: كيف نمثّل كائنًا في `C# 12/13` على `.NET 8/9` بحيث يكون صحيحًا منذ لحظة إنشائه، ولا يتحول إلى كيس خصائص قابلة للعبث؟ ندرس الأصناف (`Classes`) والخصائص (`Properties`) بأدواتها الحديثة: `init` للتعيين وقت الإنشاء فقط، و`required` لإجبار المستدعي على تقديم قيم أساسية، ثم `record` للبيانات ذات المساواة بالقيمة والنسخ غير المدمّر بتعبير `with`، و`struct` و`readonly struct` للقيم الصغيرة بلا تخصيص على الكومة، والمنشئات الأساسية (`Primary Constructors`) التي تختصر التعريف دون إخفاء الالتزامات. الهدف ليس حفظ الصياغة، بل قرار مهني: متى تختار كل أداة، وما ثمنها في المساواة والنسخ والأداء وقابلية الصيانة.",
    summaryEn:
      "Unit two starts from a daily design question: how do we model an object in C# 12/13 on .NET 8/9 so it is valid from the moment of creation and never degrades into a bag of mutable properties? We study classes and properties with their modern tools: init for assignment only at creation time, required to force callers to supply essential values, then records for data with value equality and non-destructive copying via with-expressions, structs and readonly structs for small values without heap allocation, and primary constructors that shorten declarations without hiding obligations. The goal is not memorizing syntax but a professional decision: when to choose each tool, and what it costs in equality, copying, performance, and maintainability.",
    duration: "70 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record",
    prerequisitesAr: [
      "إتمام الوحدة الأولى: الأنواع والقيم والمراجع (`Value`/`Reference Types`)، والتحكم بالتدفق، والدوال، والتعامل الأساسي مع `dotnet` CLI وبناء مشروع `console`.",
      "فهم أن متغير الصنف يحمل مرجعًا لكائن على الكومة (`Heap`)، بينما متغير `struct` يحمل القيمة نفسها؛ سنبني على هذا الفرق طوال الدرس.",
      "راحة مع صياغة مهيئ الكائن (`Object Initializer`) و`Console.WriteLine` والسلاسل المُقحمة (`String Interpolation`) من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Unit one completed: types, value versus reference types, control flow, methods, and basic dotnet CLI use building a console project.",
      "Understanding that a class variable holds a reference to a heap object while a struct variable holds the value itself; we build on this difference throughout.",
      "Comfort with object initializers, Console.WriteLine, and string interpolation from earlier lessons.",
    ],
    objectivesAr: [
      "تصميم صنف بخصائص `init` و`required` بحيث يستحيل إنشاء كائن ناقص أو تعديله بعد الإنشاء دون قصد.",
      "استخدام `record` للبيانات وشرح مساواته بالقيمة (`Value Equality`) وتعبير `with` للنسخ المعدّل غير المدمّر.",
      "اختيار `struct` و`readonly struct` للقيم الصغيرة قصيرة العمر، والتنبؤ بكلفة النسخ عند التمرير.",
      "كتابة منشئ أساسي (`Primary Constructor`) لصنف و`record` وفهم أن معلماته متاحة في جسم النوع كله.",
      "اتخاذ قرار موثق بين `class` و`record` و`struct` بناء على الهوية والمساواة والحجم والعمر.",
    ],
    objectivesEn: [
      "Design a class with init and required properties so an incomplete object cannot be created or mutated after creation by accident.",
      "Use records for data and explain their value equality and the with-expression for non-destructive modified copies.",
      "Choose struct and readonly struct for small short-lived values and predict copying cost when passing them.",
      "Write primary constructors for classes and records and understand their parameters are in scope across the type body.",
      "Make a documented decision between class, record, and struct based on identity, equality, size, and lifetime.",
    ],
    explanationAr: [
      "الصنف (`Class`) في `C#` هو قالب كائنات ذات هوية: كائنان بقيم متطابقة يظلان كائنين مختلفين ما لم تعرّف مساواة خاصة، والمتغير يحمل مرجعًا لا الكائن نفسه. المشكلة التاريخية في تصميم الأصناف كانت الخصائص العامة القابلة للتعيين (`{ get; set; }`) في كل مكان: يستطيع أي مستدعٍ إنشاء كائن ناقص ثم تعديله في أي لحظة، فتتوزع مسؤولية صحة الحالة على كل موقع استخدام. أدوات `C#` الحديثة تعيد الانضباط: `init` تسمح بالتعيين وقت الإنشاء فقط — في المنشئ أو مهيئ الكائن — ثم تجعل الخاصية للقراءة فقط عمليًا، و`required` (منذ `C# 11`) تجبر المستدعي على تعيين الخاصية في المهيئ وإلا خطأ ترجمة، فلا يولد كائن ناقص أصلًا. الجمع بينهما يعطيك كائنًا غير قابل للتعديل (`Immutable`) بلا منشئ طويل بمعلمات كثيرة، مع أسماء خصائص واضحة عند موقع الإنشاء. وحين تحتاج تحققًا (`Validation`) حقيقيًا — مجال قيم، أو علاقة بين خاصيتين — يبقى المنشئ الصريح مع حقول خاصة هو الأداة الصحيحة، لأن `required` تضمن الحضور لا الصحة.",
      "أما `record` فهو صنف متخصص في البيانات: يولّد المترجم مساواة بالقيمة (`Equals` و`GetHashCode`) تقارن كل الخصائص، و`ToString` مقروءًا، وتفكيكًا (`Deconstruction`)، وتعبير `with` الذي ينسخ الكائن مع تعديل خصائص محددة دون لمس الأصل. الصياغة المختصرة `record Point(int X, int Y);` تعلن خصائص `init` عامة ومنشئًا أساسيًا في سطر واحد، وهي مثالية لرسائل ونقل بيانات (`DTO`) ونتائج دوال وقيم مجال لا هوية لها. لكن انتبه لثلاث دقائق: المساواة تشمل نوع الـ`record` نفسه فلا يساوي مشتقٌّ قاعدتَه حتى لو تطابقت القيم، والخصائص المرجعية تُقارن بمساواتها هي لا بنسخ عميق، و`with` نسخ سطحي (`Shallow Copy`) يشارك الكائنات الداخلية. وهناك `record struct` حين تريد مساواة القيمة مع دلالات `struct`، وخصائصه قابلة للتعيين افتراضيًا ما لم تضف `readonly`.",
      "في المقابل `struct` نوع قيمة: يُنسخ عند الإسناد والتمرير، ويعيش غالبًا على المكدّس أو مضمّنًا داخل كائن آخر، فلا تخصيص كومة ولا ضغط على جامع القمامة (`GC`). هذا يجعله ممتازًا لقيم صغيرة مكتملة المعنى مثل إحداثيات أو مبلغ بعملة أو مدى زمني، وخطيرًا حين يكبر أو يُعدَّل: نسخ بنية كبيرة في كل تمرير مكلف، وتعديل نسخة لا يلمس الأصل فيفاجئ من يتوقع دلالات مرجع. القاعدة المهنية أن تكون الـ`struct` صغيرة وغير قابلة للتعديل، و`readonly struct` تفرض ذلك ترجميًا: كل الحقول للقراءة فقط وكل الأعضاء لا تعدّل الحالة، فيستطيع المترجم تجنب نسخ دفاعية (`Defensive Copies`) عند استدعاء أعضائها على قيم `readonly`. وحين تمرر `struct` كبيرًا نسبيًا لدالة للقراءة فقط، استخدم `in` أو `ref readonly` لتجنب النسخ مع ضمان عدم التعديل.",
      "المنشئات الأساسية (`Primary Constructors`، منذ `C# 12` للأصناف والبنى) تضع معلمات المنشئ بعد اسم النوع مباشرة، وتصبح المعلمات متاحة في جسم النوع كله لتهيئة الحقول والخصائص. في `record` تتحول المعلمات تلقائيًا إلى خصائص عامة، أما في `class` فلا: هي مجرد معلمات ملتقطة (`Captured`) قد يخزنها المترجم في حقول مخفية إن استُخدمت داخل دوال، وهذا مصدر مفاجآت إن ظننتها خصائص. الاستخدام الرشيد: حقن تبعيات (`Dependency Injection`) في خدمات، وتهيئة خصائص `required` أو حقول `readonly` من المعلمات، مع تحقق فوري في مهيئات الخصائص عند الحاجة. وخلاصة الدرس قرار من ثلاث خطوات: هل للكائن هوية وسلوك وحالة تتغير؟ إذن `class`. هل هو بيانات تُقارن بقيمها وتُنسخ بتعديل؟ إذن `record`. هل هو قيمة صغيرة مكتملة بلا هوية؟ إذن `readonly struct` أو `record struct`. من يتقن هذا القرار يكتب نماذج مجال (`Domain Models`) آمنة ومقروءة من أول مرة.",
    ],
    explanationEn: [
      "A class in C# is a template for objects with identity: two objects with identical values remain different objects unless you define custom equality, and the variable holds a reference, not the object itself. The historical problem in class design was public settable properties ({ get; set; }) everywhere: any caller could create an incomplete object and mutate it at any moment, scattering responsibility for valid state across every call site. Modern C# tools restore discipline: init allows assignment only at creation time—in the constructor or object initializer—then makes the property effectively read-only, and required (since C# 11) forces the caller to set the property in the initializer or face a compile error, so an incomplete object is never born. Combining them gives you an immutable object without a long many-parameter constructor, with clear property names at the creation site. When you need real validation—a value range or a relationship between two properties—an explicit constructor with private fields remains the right tool, because required guarantees presence, not correctness.",
      "A record is a class specialized for data: the compiler generates value equality (Equals and GetHashCode) comparing all properties, a readable ToString, deconstruction, and the with-expression that copies the object with selected properties changed without touching the original. The compact syntax record Point(int X, int Y); declares public init properties and a primary constructor in one line, ideal for messages, data transfer objects (DTOs), function results, and domain values with no identity. Mind three subtleties: equality includes the record type itself, so a derived record never equals its base even with identical values; reference properties are compared by their own equality, not deep-copied; and with is a shallow copy that shares inner objects. There is also record struct when you want value equality with struct semantics, and its properties are settable by default unless you add readonly.",
      "A struct, by contrast, is a value type: it is copied on assignment and passing, and usually lives on the stack or embedded inside another object, so no heap allocation and no garbage-collector pressure. That makes it excellent for small complete-meaning values such as coordinates, a money amount, or a time range, and dangerous when it grows or is mutated: copying a large struct on every pass is expensive, and mutating a copy never touches the original, surprising anyone expecting reference semantics. The professional rule is that a struct should be small and immutable, and readonly struct enforces that at compile time: all fields are read-only and all members cannot mutate state, letting the compiler avoid defensive copies when calling members on readonly values. When passing a relatively large struct to a method for reading only, use in or ref readonly to avoid the copy while guaranteeing no mutation.",
      "Primary constructors (since C# 12 for classes and structs) place constructor parameters right after the type name, and the parameters are in scope across the whole type body for initializing fields and properties. In a record the parameters automatically become public properties; in a class they do not: they are merely captured parameters the compiler may store in hidden fields if used inside methods, a source of surprises if you assume they are properties. Sensible uses: dependency injection in services, and initializing required properties or readonly fields from parameters, with immediate validation in property initializers when needed. The lesson's summary is a three-step decision: does the object have identity, behavior, and changing state? Then class. Is it data compared by its values and copied with modifications? Then record. Is it a small complete value with no identity? Then readonly struct or record struct. Mastering this decision lets you write safe, readable domain models the first time.",
    ],
    sections: [
      {
        title: {
          ar: "صنف لا يولد ناقصًا: `required` و`init` معًا",
          en: "A class that is never born incomplete: required and init together",
        },
        paragraphs: {
          ar: [
            "تخيل نموذج طلب شراء (`Order`) في متجر: رقم وعميل ومبلغ، وأي طلب بلا عميل أو بمبلغ سالب يجب ألا يوجد أصلًا. بالخصائص القابلة للتعيين يستطيع أي كود إنشاء `new Order()` فارغ ثم نسيان تعيين العميل، فينهار البرنامج بعيدًا عن موقع الخطأ. مع `required` يرفض المترجم الإنشاء الناقص فورًا، ومع `init` يستحيل تعديل الطلب بعد إنشائه من الخارج، فتصبح حالة الكائن ثابتة وقابلة للثقة في كل مكان يصل إليه. هذه ليست زخرفة صياغية؛ إنها نقل فحص كامل من وقت التشغيل والاختبارات إلى وقت الترجمة مجانًا.",
            "لكن `required` تضمن الحضور لا الصحة: مبلغ `-50` حاضر لكنه فاسد. لذلك نضيف تحققًا في مهيئ الخاصية عبر حقل داعم (`Backing Field`) أو في منشئ صريح، أو نستخدم نمط `field` الحديث بحذر حسب إصدار اللغة. القاعدة العملية: `required`+`init` للبيانات البسيطة الواضحة، ومنشئ صريح مع حقول خاصة حين توجد قواعد تحقق مترابطة أو إنشاء عبر دالة مصنع (`Factory Method`) تسمي حالات الإنشاء. ولاحظ أن `required` تعمل مع الوراثة أيضًا: الخصائص المطلوبة في القاعدة يجب تعيينها عند إنشاء المشتق.",
          ],
          en: [
            "Imagine a purchase order model in a shop: an id, a customer, and an amount, where an order without a customer or with a negative amount must not exist at all. With settable properties any code can create an empty new Order() and forget the customer, crashing far from the mistake. With required the compiler rejects the incomplete creation immediately, and with init the order cannot be mutated from outside after creation, so object state is stable and trustworthy everywhere it travels. This is not syntactic decoration; it moves an entire check from runtime and tests to compile time for free.",
            "But required guarantees presence, not correctness: an amount of -50 is present yet invalid. So we add validation in a property initializer via a backing field or in an explicit constructor, or use the modern field pattern carefully depending on language version. The practical rule: required plus init for simple clear data, and an explicit constructor with private fields when validation rules interrelate or creation goes through a factory method naming creation cases. Note required also works with inheritance: required base properties must be set when creating a derived type.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed class Order
{
    public required int Id { get; init; }
    public required string Customer { get; init; }

    private readonly decimal _amount;
    public required decimal Amount
    {
        get => _amount;
        init => _amount = value >= 0
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value));
    }
}

var order = new Order { Id = 7, Customer = "Layla", Amount = 249.90m };
Console.WriteLine($"Order {order.Id} for {order.Customer}: {order.Amount}");
// var bad = new Order { Id = 8 };          // compile error: required missing
// order.Amount = 10m;                      // compile error: init only`,
          explanation: {
            ar: "المترجم يمنع الإنشاء الناقص والتعديل اللاحق، والتحقق في `init` يمنع القيمة الفاسدة؛ ثلاث طبقات حماية بلا شيفرة فحص متناثرة.",
            en: "The compiler blocks incomplete creation and later mutation, and validation in init blocks invalid values; three protection layers with no scattered checking code.",
          },
          expectedOutput: "Order 7 for Layla: 249.90",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل الافتراضي `init` لا `set`",
            en: "Tip: make init the default, not set",
          },
          body: {
            ar: "كل خاصية عامة بـ`set` دعوة مفتوحة لتعديل الحالة من أي مكان. ابدأ بـ`init` أو `get` فقط، ولا تفتح `set` إلا لحالة تتغير فعلًا وبقواعد واضحة داخل الصنف.",
            en: "Every public set property is an open invitation to mutate state from anywhere. Start with init or get only, and open set only for state that genuinely changes under clear rules inside the class.",
          },
        },
      },
      {
        title: {
          ar: "`record` للبيانات: مساواة بالقيمة ونسخ بـ`with`",
          en: "Records for data: value equality and copying with with",
        },
        paragraphs: {
          ar: [
            "حين تمثل البيانات — عنوان شحن، نتيجة بحث، رسالة حدث — فأنت لا تهتم بهوية الكائن بل بقيمه: عنوانان بنفس المدينة والشارع والرمز متساويان لأغراض العمل، وتعديل المدينة يعني عنوانًا جديدًا لا تغيير القديم الذي قد يكون مستخدمًا في طلبات سابقة. `record` يعطيك هذا كله مولّدًا: مساواة تقارن كل الخصائص، و`GetHashCode` متسق معها يصلح مفاتيح قواميس، و`ToString` يعرض القيم، وتعبير `with` ينسخ مع تعديلات محددة. كتابة هذا يدويًا في صنف عادي مملة وعرضة لأخطاء عدم الاتساق بين `Equals` و`GetHashCode`.",
            "انتبه لحدود التوليد: المساواة سطحية للخصائص المرجعية، فإذا احتوى الـ`record` قائمة (`List`) قورنت بمرجعها لا بعناصرها، وفاجأت كثيرين. الحل استخدام مجموعات غير قابلة للتعديل ذات مساواة قيمة أو تخزين قيم بدائية. كذلك `with` نسخ سطحي يشارك الكائنات الداخلية، فتعديل قائمة داخلية يظهر في النسختين. وأخيرًا لا تجعل `record` كيانًا ذا هوية في قاعدة بيانات (`Entity`) لمجرد الاختصار؛ الكيانات تُقارن بمعرفها وتتغير حالتها، وهذا عكس روح `record` تمامًا.",
          ],
          en: [
            "When you model data—a shipping address, a search result, an event message—you care not about object identity but values: two addresses with the same city, street, and code are equal for business purposes, and changing the city means a new address, not mutating the old one possibly used by earlier orders. A record gives you all of this generated: equality comparing every property, a consistent GetHashCode fit for dictionary keys, a ToString showing values, and the with-expression copying with selected changes. Writing this by hand in a plain class is tedious and prone to inconsistency between Equals and GetHashCode.",
            "Mind the generation limits: equality is shallow for reference properties, so if a record contains a List it is compared by reference, not elements, surprising many. The fix is immutable collections with value equality or storing primitive values. Likewise with is a shallow copy sharing inner objects, so mutating an inner list shows in both copies. Finally, do not make a database entity a record just for brevity; entities compare by identifier and change state, the exact opposite of a record's spirit.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public record Address(string City, string Street, string PostalCode);

var home = new Address("Cairo", "Tahrir St", "11511");
var same = new Address("Cairo", "Tahrir St", "11511");
var moved = home with { City = "Giza" };

Console.WriteLine(home == same);    // True: value equality
Console.WriteLine(ReferenceEquals(home, same)); // False: distinct objects
Console.WriteLine(moved);           // Address { City = Giza, ... }
Console.WriteLine(home.City);       // Cairo: original untouched`,
          explanation: {
            ar: "كائنان مختلفان متساويان بالقيم، و`with` أنتج نسخة معدلة دون لمس الأصل؛ هذا هو عقد البيانات غير القابلة للتعديل.",
            en: "Two distinct objects are equal by values, and with produced a modified copy without touching the original; this is the immutable-data contract.",
          },
          expectedOutput:
            "True, False, Address { City = Giza, Street = Tahrir St, PostalCode = 11511 }, Cairo",
        },
        table: {
          title: {
            ar: "جدول قرار: `class` أم `record` أم `struct`؟",
            en: "Decision table: class, record, or struct?",
          },
          headers: {
            ar: [
              "السؤال الحاسم",
              "`class`",
              "`record`",
              "`struct` / `readonly struct`",
            ],
            en: [
              "Decisive question",
              "class",
              "record",
              "struct / readonly struct",
            ],
          },
          rows: [
            {
              cellsAr: [
                "هل للكائن هوية مستقلة عن قيمه؟",
                "نعم: كيان يتغير ويُتتبع بمعرفه",
                "لا: القيم هي المعنى كله",
                "لا: قيمة مكتملة بلا هوية",
              ],
              cellsEn: [
                "Does the object have identity beyond its values?",
                "Yes: an entity that changes and is tracked by id",
                "No: the values are the whole meaning",
                "No: a complete value with no identity",
              ],
            },
            {
              cellsAr: [
                "المساواة الافتراضية",
                "بالمرجع ما لم تعرّفها",
                "بالقيمة مولّدة تلقائيًا",
                "بالقيمة (انعكاس بطيء افتراضيًا)",
              ],
              cellsEn: [
                "Default equality",
                "By reference unless you define it",
                "By value, generated automatically",
                "By value (slow reflection by default)",
              ],
            },
            {
              cellsAr: [
                "النسخ والتعديل",
                "مرجع مشترك؛ التعديل يظهر للجميع",
                "`with` لنسخة معدلة؛ الأصل ثابت",
                "نسخ عند الإسناد؛ عدّل النسخة بحرية",
              ],
              cellsEn: [
                "Copying and mutation",
                "Shared reference; mutation visible to all",
                "with for a modified copy; original fixed",
                "Copied on assignment; mutate the copy freely",
              ],
            },
            {
              cellsAr: [
                "الكلفة والحجم المناسب",
                "تخصيص كومة؛ أي حجم",
                "تخصيص كومة؛ بيانات متوسطة",
                "بلا تخصيص؛ صغير فقط (قاعدة ≤ 16 بايت تقريبًا)",
              ],
              cellsEn: [
                "Cost and suitable size",
                "Heap allocation; any size",
                "Heap allocation; medium data",
                "No allocation; small only (roughly ≤16 bytes rule)",
              ],
            },
            {
              cellsAr: [
                "مثال نموذجي",
                "`Order`، خدمة، اتصال",
                "`Address`، رسالة، `DTO`",
                "`Point`، `Money`، مدى زمني",
              ],
              cellsEn: [
                "Typical example",
                "Order, a service, a connection",
                "Address, a message, a DTO",
                "Point, Money, a time range",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قائمة داخل `record` تكسر توقع المساواة",
            en: "Warning: a list inside a record breaks equality expectations",
          },
          body: {
            ar: "`List<T>` تُقارن بمرجعها، فـ`record`ان بقوائم متطابقة العناصر غير متساويين. استخدم `ImmutableArray<T>` بحذر أو قارن يدويًا، أو خزّن قيمًا بدائية.",
            en: "List<T> compares by reference, so two records with identical-element lists are unequal. Use ImmutableArray<T> carefully, compare manually, or store primitive values.",
          },
        },
      },
      {
        title: {
          ar: "`readonly struct` والمنشئات الأساسية بلا مفاجآت",
          en: "readonly struct and primary constructors without surprises",
        },
        paragraphs: {
          ar: [
            "قيمة مثل `Money` — مبلغ وعملة — يجب أن تكون صغيرة وغير قابلة للتعديل وذات معنى مكتمل: جمع مبلغين بعملتين مختلفتين خطأ يجب أن يظهر فورًا، وتعديل مبلغ بعد إنشائه لا معنى له. `readonly struct` يفرض عدم التعديل ترجميًا ويمنع النسخ الدفاعية الخفية، و`record struct` يضيف مساواة قيمة مولّدة سريعة بدل انعكاس `ValueType.Equals` البطيء. أضف عوامل (`Operators`) بحذر ووثّقها، واجعل `default` قيمة صالحة أو احمِ منها، لأن أي `struct` له قيمة افتراضية صفرية لا يستطيع المنشئ منعها دائمًا.",
            "المنشئ الأساسي في `class` يختصر حقن التبعيات: معلماته متاحة في الجسم كله لتهيئة الحقول واستخدامها في الدوال. لكن تذكّر الفرق الجوهري عن `record`: لا خصائص عامة مولّدة، والمعلمة الملتقطة داخل دالة تتحول لحقل مخفي قد يبقي كائنًا حيًا أطول مما تتوقع. عيّن المعلمات إلى حقول `private readonly` صريحة حين تريد وضوح العمر والملكية، وتحقق من `null` فورًا في التهيئة. بهذا تحصل على اختصار المنشئ الأساسي دون غموضه.",
          ],
          en: [
            "A value such as Money—an amount and a currency—should be small, immutable, and complete in meaning: adding amounts in different currencies is an error that must surface immediately, and mutating an amount after creation is meaningless. readonly struct enforces immutability at compile time and prevents hidden defensive copies, and record struct adds fast generated value equality instead of slow ValueType.Equals reflection. Add operators carefully and document them, and make default a valid value or guard against it, because every struct has a zero default value a constructor cannot always prevent.",
            "A primary constructor in a class shortens dependency injection: its parameters are in scope across the body to initialize fields and use in methods. But remember the essential difference from record: no generated public properties, and a parameter captured inside a method becomes a hidden field that may keep an object alive longer than you expect. Assign parameters to explicit private readonly fields when you want clear lifetime and ownership, and null-check immediately during initialization. That gives you the primary constructor's brevity without its ambiguity.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public readonly record struct Money(decimal Amount, string Currency)
{
    public static Money operator +(Money a, Money b) =>
        a.Currency == b.Currency
            ? new Money(a.Amount + b.Amount, a.Currency)
            : throw new InvalidOperationException("Currency mismatch");
}

public sealed class PricePrinter(string currency)
{
    private readonly string _currency = currency
        ?? throw new ArgumentNullException(nameof(currency));
    public void Print(Money m) =>
        Console.WriteLine($"{m.Amount:0.00} {_currency}");
}

var total = new Money(120m, "EGP") + new Money(30m, "EGP");
new PricePrinter("EGP").Print(total);   // 150.00 EGP`,
          explanation: {
            ar: "`Money` قيمة صغيرة غير قابلة للتعديل بمساواة مولّدة وعامل جمع محمي، والمنشئ الأساسي حقن العملة مع تحقق فوري وحقل صريح.",
            en: "Money is a small immutable value with generated equality and a guarded addition operator, and the primary constructor injected the currency with immediate validation and an explicit field.",
          },
          expectedOutput: "150.00 EGP",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قيمة `default` للـ`struct` لا يمكن منعها",
            en: "Note: a struct's default value cannot be prevented",
          },
          body: {
            ar: "`default(Money)` مبلغ صفر وعملة `null` رغم منشئك. صمّم بحيث تكون القيمة الصفرية صالحة، أو تحقق عند الاستخدام، ولا تفترض أن المنشئ مرّ دائمًا.",
            en: "default(Money) is a zero amount with null currency despite your constructor. Design so the zero value is valid, or validate at use, and never assume the constructor always ran.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: خصائص `set` عامة في كل نموذج",
          en: "Pitfall: public set properties in every model",
        },
        body: {
          ar: "النموذج القابل للعبث من أي مكان يستحيل ضمان صحته، وتتحول كل دالة تستقبله إلى مشتبه بها. الافتراضي `init` أو `get`، و`set` استثناء مبرر داخل حدود الصنف.",
          en: "A model mutable from anywhere can never be guaranteed valid, and every method receiving it becomes a suspect. Default to init or get, with set a justified exception inside the class boundary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `record` لكيان قاعدة بيانات ذي هوية",
          en: "Pitfall: record for a database entity with identity",
        },
        body: {
          ar: "الكيان يتغير ويُقارن بمعرفه، و`record` يقارن بكل القيم وينسخ بـ`with` فيكسر تتبع `EF Core` وتوقعات الهوية. الكيانات `class`، والبيانات المنقولة `record`.",
          en: "An entity changes and compares by identifier, while a record compares by all values and copies with with, breaking EF Core tracking and identity expectations. Entities are classes; transferred data are records.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: قبول قيم بلا تحقق لأنها `required`",
          en: "Security pitfall: accepting values unchecked because they are required",
        },
        body: {
          ar: "`required` تضمن الحضور لا السلامة: سلسلة ضخمة أو مبلغ سالب أو مسار ملف خبيث كلها «حاضرة». تحقق من المجال والطول والصيغة عند حدود الإدخال دائمًا.",
          en: "required guarantees presence, not safety: a huge string, a negative amount, or a malicious file path are all 'present'. Always validate range, length, and format at input boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نموذج مستخدم لا يولد ناقصًا ولا يتعدل",
          en: "Exercise 1: a user model never born incomplete or mutated",
        },
        prompt: {
          ar: "صمّم صنف `UserProfile` بخصائص `required` و`init`: معرف واسم وبريد، مع تحقق أن البريد يحتوي `@` وأن الاسم غير فارغ، وخاصية محسوبة `DisplayName`. أثبت أن الإنشاء الناقص والتعديل اللاحق خطآ ترجمة بتعليقهما، وأن البريد الفاسد يرمي استثناء وقت الإنشاء.",
          en: "Design a UserProfile class with required and init properties: id, name, and email, validating the email contains @ and the name is non-empty, plus a computed DisplayName. Prove incomplete creation and later mutation are compile errors by commenting them, and that an invalid email throws at creation.",
        },
        requirements: {
          ar: [
            "كل الخصائص الأساسية `required` و`init`، ولا `set` عامة إطلاقًا.",
            "التحقق داخل `init` بحقول داعمة، ورسائل استثناء واضحة باسم المعلمة.",
            "عرض إنشاء صحيح وطباعة `DisplayName`، وتعليق محاولتي الخطأ مع شرح.",
          ],
          en: [
            "All essential properties are required and init, with no public set at all.",
            "Validation inside init via backing fields, with clear exception messages naming the parameter.",
            "Show valid creation printing DisplayName, and comment both error attempts with explanations.",
          ],
        },
        hint: {
          ar: "الحقل الداعم مع `init` يتيح التحقق قبل التخزين؛ و`string.IsNullOrWhiteSpace` للاسم، وفحص `@` بسيط للبريد في هذا التمرين.",
          en: "A backing field with init lets you validate before storing; use string.IsNullOrWhiteSpace for the name and a simple @ check for email here.",
        },
        solution: {
          language: "csharp",
          code: `public sealed class UserProfile
{
    public required int Id { get; init; }

    private readonly string _name = "";
    public required string Name
    {
        get => _name;
        init => _name = string.IsNullOrWhiteSpace(value)
            ? throw new ArgumentException("Name required", nameof(value))
            : value.Trim();
    }

    private readonly string _email = "";
    public required string Email
    {
        get => _email;
        init => _email = value.Contains('@')
            ? value
            : throw new ArgumentException("Invalid email", nameof(value));
    }

    public string DisplayName => $"{Name} <{Email}>";
}

var user = new UserProfile { Id = 1, Name = " Omar ", Email = "omar@sanad.dev" };
Console.WriteLine(user.DisplayName);
// var bad = new UserProfile { Id = 2 };   // compile error: required
// user.Name = "X";                        // compile error: init only`,
          explanation: {
            ar: "الحضور مضمون ترجميًا، والصحة مضمونة بتحقق `init`، والحالة ثابتة بعد الإنشاء؛ النموذج يحمي نفسه بدل الاعتماد على انضباط المستدعين.",
            en: "Presence is guaranteed at compile time, correctness by init validation, and state is fixed after creation; the model protects itself instead of relying on caller discipline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: `record` و`struct` في سيناريو واحد",
          en: "Exercise 2: record and struct in one scenario",
        },
        prompt: {
          ar: "عرّف `record Shipment(string Code, Address Destination, Money Cost)` مستخدمًا `Address` و`Money` من الدرس، وأنشئ شحنة ثم نسخة معدلة الوجهة بـ`with`، وأثبت بالخرج مساواة القيمة للعنوانين، وثبات الأصل، وأن جمع `Money` بعملتين مختلفتين يرمي استثناء.",
          en: "Define record Shipment(string Code, Address Destination, Money Cost) using Address and Money from the lesson, create a shipment then a with-copy with a changed destination, and prove by output address value equality, original immutability, and that adding Money in different currencies throws.",
        },
        requirements: {
          ar: [
            "استخدام `with` لتعديل الوجهة فقط، وطباعة الأصل والنسخة معًا.",
            "إثبات `==` بين عنوانين متطابقي القيم و`ReferenceEquals` بينهما.",
            "محاولة جمع عملتين مختلفتين داخل `try` وطباعة رسالة الاستثناء.",
          ],
          en: [
            "Use with to change only the destination, printing original and copy together.",
            "Prove == between two value-identical addresses and ReferenceEquals between them.",
            "Attempt adding different currencies inside try and print the exception message.",
          ],
        },
        hint: {
          ar: "`with` ينسخ سطحيًا: `Money` قيمة فتُنسخ، و`Address` مرجع يُشارك ما لم تستبدله في النسخة كما ستفعل.",
          en: "with copies shallowly: Money is a value so it copies, Address is a reference shared unless you replace it in the copy as you will.",
        },
        solution: {
          language: "csharp",
          code: `public record Address(string City, string Street, string PostalCode);
public readonly record struct Money(decimal Amount, string Currency)
{
    public static Money operator +(Money a, Money b) =>
        a.Currency == b.Currency
            ? new Money(a.Amount + b.Amount, a.Currency)
            : throw new InvalidOperationException("Currency mismatch");
}
public record Shipment(string Code, Address Destination, Money Cost);

var cairo = new Address("Cairo", "Tahrir St", "11511");
var shipment = new Shipment("S-1", cairo, new Money(80m, "EGP"));
var rerouted = shipment with { Destination = cairo with { City = "Giza" } };

Console.WriteLine(shipment.Destination.City);  // Cairo (original fixed)
Console.WriteLine(rerouted.Destination.City);  // Giza
Console.WriteLine(cairo == new Address("Cairo", "Tahrir St", "11511")); // True
try { _ = new Money(1m, "EGP") + new Money(1m, "USD"); }
catch (InvalidOperationException ex) { Console.WriteLine(ex.Message); }`,
          explanation: {
            ar: "البيانات (`Shipment`/`Address`) `record` بمساواة قيمة ونسخ آمن، والقيمة الصغيرة (`Money`) `readonly record struct` بحماية عملة؛ كل أداة في موضعها.",
            en: "Data (Shipment/Address) are records with value equality and safe copying, and the small value (Money) is a readonly record struct with currency protection; each tool in its place.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`init` تعيين وقت الإنشاء فقط، و`required` حضور إجباري ترجميًا؛ معًا كائن لا يولد ناقصًا ولا يتعدل لاحقًا.",
      "`required` تضمن الحضور لا الصحة؛ التحقق من القيم واجب في `init` أو المنشئ عند الحدود.",
      "`record` للبيانات: مساواة بالقيمة و`with` لنسخ معدلة، مع حذر من القوائم الداخلية والنسخ السطحي.",
      "`readonly struct` و`record struct` لقيم صغيرة مكتملة بلا تخصيص كومة، مع الانتباه لقيمة `default`.",
      "المنشئ الأساسي يختصر الحقن والتهيئة، لكنه في `class` لا يولّد خصائص؛ عيّن لحقول صريحة للوضوح.",
    ],
    takeawaysEn: [
      "init means assignment only at creation, required means compile-time mandatory presence; together an object is never born incomplete or mutated later.",
      "required guarantees presence, not correctness; value validation belongs in init or the constructor at boundaries.",
      "Records are for data: value equality and with for modified copies, with care for inner lists and shallow copying.",
      "readonly struct and record struct suit small complete values without heap allocation, minding the default value.",
      "Primary constructors shorten injection and initialization, but in a class they generate no properties; assign to explicit fields for clarity.",
    ],
    glossary: [
      {
        term: "init accessor",
        definition: {
          ar: "معيّن خاصية يعمل وقت إنشاء الكائن فقط (منشئ أو مهيئ) ثم تصبح الخاصية للقراءة فقط.",
          en: "A property setter usable only at object creation (constructor or initializer), after which the property is read-only.",
        },
      },
      {
        term: "required member",
        definition: {
          ar: "عضو يجب على المستدعي تعيينه في مهيئ الكائن وإلا خطأ ترجمة، منذ `C# 11`.",
          en: "A member the caller must set in the object initializer or face a compile error, since C# 11.",
        },
      },
      {
        term: "record",
        definition: {
          ar: "نوع بيانات بمساواة قيمة مولّدة و`ToString` وتفكيك وتعبير `with` للنسخ المعدل.",
          en: "A data type with generated value equality, ToString, deconstruction, and the with-expression for modified copies.",
        },
      },
      {
        term: "readonly struct",
        definition: {
          ar: "بنية قيمة غير قابلة للتعديل ترجميًا، تمنع النسخ الدفاعية وتناسب القيم الصغيرة.",
          en: "An immutable value type enforced at compile time, preventing defensive copies and suiting small values.",
        },
      },
      {
        term: "Primary constructor",
        definition: {
          ar: "معلمات منشئ بعد اسم النوع مباشرة، متاحة في جسم النوع كله؛ تولّد خصائص في `record` فقط.",
          en: "Constructor parameters right after the type name, in scope across the type body; they generate properties only in records.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-classes-records-structs-demo.js
// Simulates init/required discipline, record value equality + with,
// and struct copy semantics.

// required + init: creation validates presence; object is frozen after.
function createOrder(fields) {
  for (const key of ["id", "customer", "amount"]) {
    if (!(key in fields)) throw new Error("required missing: " + key);
  }
  if (fields.amount < 0) throw new Error("amount must be >= 0");
  return Object.freeze({ ...fields }); // init-only ~ frozen
}
const order = createOrder({ id: 7, customer: "Layla", amount: 249.9 });
console.log("order:", order.id, order.customer, order.amount);
try { createOrder({ id: 8 }); } catch (e) { console.log("blocked:", e.message); }

// record: value equality and with-copy (non-destructive).
function addressEquals(a, b) {
  return a.city === b.city && a.street === b.street && a.postal === b.postal;
}
const home = Object.freeze({ city: "Cairo", street: "Tahrir St", postal: "11511" });
const same = { city: "Cairo", street: "Tahrir St", postal: "11511" };
const moved = { ...home, city: "Giza" }; // with { City = "Giza" }
console.log("value equal:", addressEquals(home, same), "| same object:", home === same);
console.log("moved city:", moved.city, "| original city:", home.city);

// struct: assignment copies the value; mutation stays local.
let moneyA = { amount: 120, currency: "EGP" };
let moneyB = { ...moneyA }; // value copy
moneyB.amount = 999;
console.log("struct copy independent:", moneyA.amount === 120, moneyB.amount);

// Decision helper from the lesson table.
function chooseKind(hasIdentity, isData, isSmallValue) {
  if (hasIdentity) return "class";
  if (isSmallValue) return "readonly struct / record struct";
  if (isData) return "record";
  return "class";
}
console.log("Order ->", chooseKind(true, false, false));
console.log("Address ->", chooseKind(false, true, false));
console.log("Money ->", chooseKind(false, true, true));`,
    quiz: [
      {
        questionAr:
          "فريق عرّف `record Order(int Id, List<Item> Items)` ثم فوجئ أن طلبين بنفس العناصر غير متساويين بـ`==`. ما السبب والإصلاح؟",
        questionEn:
          "A team defined record Order(int Id, List<Item> Items) and was surprised two orders with identical items are unequal with ==. Cause and fix?",
        optionsAr: [
          "المساواة في `record` بالمرجع دائمًا؛ لا إصلاح",
          "`List<T>` تُقارن بمرجعها لا بعناصرها؛ استخدم مجموعة بمساواة قيمة أو قارن يدويًا أو أعد التصميم",
          "يجب إضافة `required` للقائمة",
          "المشكلة أن `Id` يجب أن يكون `string`",
        ],
        optionsEn: [
          "Record equality is always by reference; no fix",
          "List<T> compares by reference, not elements; use a value-equality collection, compare manually, or redesign",
          "The list needs required",
          "The problem is Id should be a string",
        ],
        answer: 1,
        explanationAr:
          "مساواة `record` المولّدة تقارن كل خاصية بمساواتها هي، و`List<T>` مساواتها مرجعية، فتختلف النتيجة عن توقع القيمة.",
        explanationEn:
          "Generated record equality compares each property by its own equality, and List<T> equality is referential, so the result differs from value expectations.",
      },
      {
        questionAr:
          "مطور كتب `class Service(ILogger logger)` ثم حاول قراءة `service.logger` من الخارج متوقعًا خاصية عامة. ماذا يحدث ولماذا؟",
        questionEn:
          "A developer wrote class Service(ILogger logger) then tried reading service.logger externally expecting a public property. What happens and why?",
        optionsAr: [
          "يعمل؛ المنشئ الأساسي يولّد خصائص دائمًا",
          "يعمل فقط داخل نفس التجميع (`Assembly`)",
          "خطأ ترجمة؛ معلمات المنشئ الأساسي في `class` لا تولّد خصائص، عكس `record`",
          "يعمل لكنه يرجع `null` دائمًا",
        ],
        optionsEn: [
          "It works; primary constructors always generate properties",
          "It works only inside the same assembly",
          "Compile error; primary-constructor parameters in a class generate no properties, unlike record",
          "It works but always returns null",
        ],
        answer: 2,
        explanationAr:
          "توليد الخصائص من معلمات المنشئ الأساسي خاص بـ`record`؛ في `class` هي معلمات ملتقطة للتهيئة والاستخدام الداخلي فقط.",
        explanationEn:
          "Generating properties from primary-constructor parameters is record-only; in a class they are captured parameters for initialization and internal use.",
      },
      {
        questionAr:
          "نموذج `Money` مبلغ وعملة يُمرر آلاف المرات في حلقة حساب. ما الاختيار الأفضل ولماذا؟",
        questionEn:
          "A Money model (amount and currency) is passed thousands of times in a computation loop. Best choice and why?",
        optionsAr: [
          "`class` بخصائص `set` لسهولة التعديل",
          "`record` عادي لمساواة القيمة",
          "قائمة `decimal` وعملة منفصلة",
          "`readonly record struct`؛ قيمة صغيرة بلا تخصيص كومة وبمساواة مولّدة وعدم تعديل مفروض",
        ],
        optionsEn: [
          "A class with set properties for easy mutation",
          "A plain record for value equality",
          "A decimal list and separate currency",
          "readonly record struct; a small value with no heap allocation, generated equality, and enforced immutability",
        ],
        answer: 3,
        explanationAr:
          "قيمة صغيرة مكتملة المعنى مكانها `struct` غير قابل للتعديل: لا ضغط `GC` ولا تعديل مفاجئ، والنسخ رخيص لحجمها.",
        explanationEn:
          "A small complete-meaning value belongs in an immutable struct: no GC pressure, no surprise mutation, and copying is cheap at its size.",
      },
      {
        questionAr:
          "كائن بخصائص `required` و`init` أُنشئ بنجاح لكن بمبلغ `-500`. أين الخلل في التصميم؟",
        questionEn:
          "An object with required and init properties was created successfully but with amount -500. Where is the design flaw?",
        optionsAr: [
          "الخلل غياب تحقق قيمة في `init` أو المنشئ؛ `required` تضمن الحضور فقط لا الصحة",
          "لا خلل؛ `required` تتحقق من المجال تلقائيًا",
          "يجب استخدام `struct` بدل `class`",
          "يجب جعل الخاصية `set` ليُصحح لاحقًا",
        ],
        optionsEn: [
          "Missing value validation in init or the constructor; required guarantees presence only, not correctness",
          "No flaw; required validates range automatically",
          "Use struct instead of class",
          "Make the property set so it can be fixed later",
        ],
        answer: 0,
        explanationAr:
          "الحضور والصحة ضمانان مختلفان: الأول ترجمي بـ`required`، والثاني تحقق صريح عند حدود الإنشاء.",
        explanationEn:
          "Presence and correctness are different guarantees: the first is compile-time via required, the second explicit validation at creation boundaries.",
      },
    ],
  },
  {
    slug: "csharp-inheritance-interfaces-polymorphism",
    titleAr:
      "الوراثة والواجهات وتعدد الأشكال في `C#`: `abstract` و`virtual` و`override`، وطرق الواجهة الافتراضية، والتركيب مقابل الوراثة، و`sealed`",
    titleEn:
      "Inheritance, interfaces, and polymorphism in C#: abstract, virtual and override, default interface methods, composition versus inheritance, and sealed",
    summaryAr:
      "تعدد الأشكال (`Polymorphism`) هو أن تتعامل مع عائلة أنواع بعقد واحد وتترك كل نوع ينفذ سلوكه، وهو قلب التصميم كائني التوجه في `C#`. ندرس الوراثة (`Inheritance`) من صنف قاعدة، والواجهات (`Interfaces`) كعقود قدرات قابلة للتركيب، وطرق الواجهة الافتراضية (`Default Interface Methods`) منذ `C# 8`، وكلمات `abstract` و`virtual` و`override` و`sealed` التي تحدد بدقة ما يمكن تجاوزه وما لا يمكن، ثم القرار الأهم عمليًا: التركيب (`Composition`) مقابل الوراثة، ولماذا «فضّل التركيب» قاعدة مهنية لا شعار. كل ذلك بأمثلة دفع وإشعارات واقعية، وأخطاء شائعة مثل `new` المخفية وإخفاء الأعضاء وكسر مبدأ الاستبدال (`Liskov Substitution`).",
    summaryEn:
      "Polymorphism means treating a family of types through one contract while each type implements its own behavior, the heart of object-oriented design in C#. We study inheritance from a base class, interfaces as composable capability contracts, default interface methods since C# 8, and the keywords abstract, virtual, override, and sealed that precisely define what may be overridden and what may not, then the most practical decision: composition versus inheritance, and why 'prefer composition' is a professional rule, not a slogan. All with realistic payment and notification examples, and common mistakes such as hiding members with new and breaking the Liskov substitution principle.",
    duration: "70 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance",
    prerequisitesAr: [
      "الدرس السابق: الأصناف والخصائص و`record` و`struct`، والفرق بين الهوية والقيمة.",
      "فهم الدوال والخصائص و`override` الأساسي لطريقة `ToString` من الوحدة الأولى.",
      "إلمام بفكرة العقد (`Contract`): ما يعد به النوع مستدعيه من سلوك دون كشف تنفيذه.",
    ],
    prerequisitesEn: [
      "Previous lesson: classes, properties, records and structs, and identity versus value.",
      "Understanding methods, properties, and basic ToString overriding from unit one.",
      "Familiarity with the contract idea: what behavior a type promises callers without revealing implementation.",
    ],
    objectivesAr: [
      "بناء هرم وراثة سليم بـ`abstract` و`virtual` و`override` وشرح الإرسال الديناميكي (`Dynamic Dispatch`).",
      "تعريف واجهات قدرات صغيرة وتركيبها على صنف واحد، واستخدام طرق الواجهة الافتراضية بحذر.",
      "التمييز بين `override` و`new` وإخفاء الأعضاء، والتنبؤ بأي تنفيذ سيُستدعى حسب نوع المرجع.",
      "اختيار التركيب أو الوراثة بقاعدة «علاقة هو» مقابل «علاقة يملك» مع تبرير مكتوب.",
      "استخدام `sealed` لحماية تصميم مكتمل ومنع وراثة غير مقصودة، وذكر فوائده أداءً ووضوحًا.",
    ],
    objectivesEn: [
      "Build a sound inheritance hierarchy with abstract, virtual, and override, explaining dynamic dispatch.",
      "Define small capability interfaces, compose several on one class, and use default interface methods carefully.",
      "Distinguish override from new and member hiding, predicting which implementation runs by reference type.",
      "Choose composition or inheritance by the is-a versus has-a rule with written justification.",
      "Use sealed to protect a finished design from unintended inheritance, citing performance and clarity benefits.",
    ],
    explanationAr: [
      "الوراثة في `C#` أحادية للصنف: كل صنف يرث صنف قاعدة واحدًا، وكل الأنواع ترث في النهاية `object`. العضو `virtual` في القاعدة يعلن أن المشتقات قد تستبدل سلوكه بـ`override`، وعند الاستدعاء عبر مرجع قاعدة يُختار تنفيذ النوع الفعلي للكائن وقت التشغيل، وهذا هو الإرسال الديناميكي الذي يجعل شيفرة عامة تتعامل مع عائلة كاملة دون فحص أنواع. العضو `abstract` أشد: لا تنفيذ له في القاعدة، والصنف نفسه `abstract` لا يُنشأ مباشرة، وكل مشتق ملموس مجبر على التنفيذ، فيتحول العقد إلى التزام ترجمي. أما `sealed` فيغلق الباب: صنف لا يُورث، أو تجاوز لا يُتجاوز بعده، وهو قرار تصميم يقول «هذا السلوك نهائي» ويمنح المترجم ووقت التشغيل فرص تحسين مثل إلغاء الإرسال الافتراضي (`Devirtualization`). القاعدة الذهبية: اجعل الأعضاء غير افتراضية افتراضيًا، وافتح `virtual` فقط حيث صممت نقطة تمديد مقصودة وموثقة، لأن كل `virtual` التزام صيانة تجاه مشتقات مستقبلية لا تعرفها.",
      "الواجهة (`Interface`) عقد قدرة بلا حالة: تعلن ما يستطيع النوع فعله دون أن تقول كيف أو ماذا يخزن، ويستطيع الصنف تنفيذ واجهات كثيرة معًا، فتتركب القدرات كقطع: `IDisposable` للإغلاق، و`IComparable<T>` للترتيب، وواجهاتك الخاصة للدفع والإشعار. منذ `C# 8` تستطيع الواجهة تقديم تنفيذ افتراضي لطريقة (`Default Interface Method`)، ما يسمح بإضافة أعضاء لواجهة منشورة دون كسر منفذيها، لكنه لا يضيف حالة ولا حقولًا، والإفراط فيه يحوّل الواجهة إلى صنف قاعدة مقنّع. التنفيذ الصريح (`Explicit Implementation`) يخفي العضو خلف الواجهة فيُستدعى عبرها فقط، مفيد عند تعارض أسماء أو لفرض الاستخدام عبر العقد. صمّم واجهات صغيرة مركزة على قدرة واحدة — مبدأ فصل الواجهات (`Interface Segregation`) — بدل واجهة ضخمة تجبر المنفذين على طرق لا يحتاجونها ويرمون `NotImplementedException`، وهو كسر صريح للعقد.",
      "أخطر أخطاء هذا الباب ثلاثة. أولها استخدام `new` لإخفاء عضو قاعدة بدل `override`: عندها يختار نوع المرجع التنفيذ لا نوع الكائن، فيتصرف الكائن نفسه بشكلين حسب كيف تنظر إليه، وهو مصدر أعطال صامتة؛ `new` مشروعة نادرًا ويجب أن تكون مقصودة وموثقة. ثانيها كسر مبدأ الاستبدال (`Liskov Substitution Principle`): مشتق يرفض ما تقبله القاعدة، أو يرمي استثناءات جديدة، أو يضعف ضمانات الناتج، فينهار افتراض كل شيفرة تتعامل مع القاعدة؛ مثال المربع والمستطيل الكلاسيكي. ثالثها وراثة لمجرد إعادة استخدام شيفرة: ترث صنفًا ضخمًا لتأخذ دالتين فترتبط بكل حالته وسلوكه وتكسر التغليف. العلاج التركيب: احتوِ كائنًا مساعدًا ووفّض إليه، فتعيد الاستخدام دون ادعاء علاقة «هو» كاذبة.",
      "قرار التركيب مقابل الوراثة يختصر بسؤالين: هل العلاقة «هو نوع من» دائمًا وبكل الضمانات؟ وهل أحتاج تعدد أشكال عبر القاعدة فعلًا؟ إن نعم فالوراثة أو الواجهة، وإن كانت العلاقة «يملك» أو «يستخدم» فالتركيب. عمليًا أغلب التصاميم الحديثة: واجهات للعقود والقدرات، وتركيب للتنفيذ وإعادة الاستخدام، ووراثة ضحلة محدودة لعائلات حقيقية مستقرة مثل أنواع أحداث أو أشكال هندسية، مع `sealed` للأوراق النهائية. هذا المزيج يعطيك قابلية اختبار عالية — تستبدل التبعيات بواجهات وهمية (`Fakes`) في الاختبارات — ومرونة تغيير دون كسر مشتقات، وهو ما سنستثمره في مشروع الوحدة وفي دروس `ASP.NET Core` لاحقًا حيث حقن التبعيات مبني كله على الواجهات.",
    ],
    explanationEn: [
      "Inheritance in C# is single for classes: each class inherits one base class, and all types ultimately inherit object. A virtual member in the base declares derived types may replace its behavior with override, and when called through a base reference the actual object's implementation is chosen at runtime; this dynamic dispatch lets general code handle a whole family without type checks. An abstract member is stricter: no implementation in the base, the class itself is abstract and cannot be instantiated directly, and every concrete derived type must implement it, turning the contract into a compile-time obligation. sealed closes the door: a class that cannot be inherited, or an override that cannot be overridden further, a design decision saying 'this behavior is final' that also gives compiler and runtime optimization chances such as devirtualization. The golden rule: make members non-virtual by default, opening virtual only where you designed an intentional documented extension point, because every virtual is a maintenance commitment to future derived types you do not know.",
      "An interface is a capability contract without state: it declares what a type can do without saying how or what it stores, and a class can implement many interfaces at once, composing capabilities like pieces: IDisposable for cleanup, IComparable<T> for ordering, and your own interfaces for payment and notification. Since C# 8 an interface can provide a default method implementation, allowing members to be added to a published interface without breaking implementers, but it adds no state or fields, and overusing it turns the interface into a disguised base class. Explicit implementation hides the member behind the interface so it is callable only through it, useful for name collisions or forcing use via the contract. Design small interfaces focused on one capability—the interface segregation principle—instead of a huge interface forcing implementers into methods they do not need and throwing NotImplementedException, an explicit contract breach.",
      "The three most dangerous mistakes here: first, using new to hide a base member instead of override; then the reference type chooses the implementation, not the object type, so the same object behaves two ways depending how you look at it, a source of silent bugs; new is rarely legitimate and must be intentional and documented. Second, breaking the Liskov substitution principle: a derived type rejecting what the base accepts, throwing new exceptions, or weakening output guarantees, collapsing every assumption of code handling the base; the classic square-and-rectangle example. Third, inheriting merely to reuse code: inheriting a huge class to take two methods, coupling yourself to all its state and behavior and breaking encapsulation. The cure is composition: contain a helper object and delegate to it, reusing without claiming a false is-a relationship.",
      "The composition-versus-inheritance decision reduces to two questions: is the relationship always 'is a kind of' with all guarantees? And do I truly need polymorphism through the base? If yes, inheritance or an interface; if the relationship is 'has' or 'uses', composition. In practice most modern designs use interfaces for contracts and capabilities, composition for implementation and reuse, and shallow limited inheritance for genuinely stable families such as event types or geometric shapes, with sealed on final leaves. This mix gives high testability—you substitute dependencies with fakes in tests—and change flexibility without breaking derived types, which we will exploit in the unit project and later ASP.NET Core lessons where dependency injection is built entirely on interfaces.",
    ],
    sections: [
      {
        title: {
          ar: "عائلة أشكال: `abstract` و`override` وإرسال ديناميكي",
          en: "A shape family: abstract, override, and dynamic dispatch",
        },
        paragraphs: {
          ar: [
            "لنبنِ عائلة أشكال هندسية: قاعدة مجردة `Shape` تعد بمساحة واسم، وكل شكل ملموس يحسب مساحته بطريقته. شيفرة المستدعي تتعامل مع `Shape` فقط — قائمة مختلطة، مجموع مساحات — دون أن تعرف الأنواع الفعلية أو تفحصها، وكل إضافة شكل جديد لا تلمس شيفرة المجموع. هذا هو تعدد الأشكال وهو يعمل: عقد واحد، تنفيذات متعددة، اختيار وقت التشغيل حسب الكائن الفعلي. ولاحظ أن القاعدة تقدم سلوكًا مشتركًا ملموسًا (`Describe`) يستخدم العضو المجرد، وهو نمط القالب (`Template Method`) الشائع.",
            "أضف `sealed` على الشكل النهائي الذي لا تريد وراثته، ولاحظ الفرق لو استخدمت `new` بدل `override` في مشتق: الاستدعاء عبر مرجع `Shape` سيتجاهل تنفيذ المشتق تمامًا ويستدعي القاعدة، فيحسب مساحة خاطئة بصمت. المترجم يحذرك عند إخفاء عضو دون `new` صريحة، فلا تتجاهل التحذير أبدًا؛ إما `override` مقصود أو إعادة تسمية. واجعل القاعدة تحمي ثوابتها: خصائص `init` أو حقول خاصة، فلا يستطيع مشتق كسر حالة القاعدة من الخارج.",
          ],
          en: [
            "Let us build a geometric shape family: an abstract Shape base promising an area and a name, each concrete shape computing its area its own way. Caller code deals only with Shape—a mixed list, a total area—without knowing or checking actual types, and adding a new shape never touches the totalling code. This is polymorphism at work: one contract, many implementations, runtime selection by the actual object. Note the base provides shared concrete behavior (Describe) using the abstract member, the common template method pattern.",
            "Add sealed to a final shape you do not want inherited, and notice the difference if you used new instead of override in a derived type: calling through a Shape reference would ignore the derived implementation entirely and call the base, silently computing a wrong area. The compiler warns when hiding a member without explicit new, so never ignore that warning; either intentional override or rename. And let the base protect its invariants: init properties or private fields, so no derived type can break base state from outside.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public abstract class Shape
{
    public abstract string Name { get; }
    public abstract double Area();
    public string Describe() => $"{Name}: area = {Area():0.00}";
}

public sealed class Circle(double radius) : Shape
{
    public override string Name => "Circle";
    public override double Area() => Math.PI * radius * radius;
}

public sealed class Rectangle(double width, double height) : Shape
{
    public override string Name => "Rectangle";
    public override double Area() => width * height;
}

List<Shape> shapes = [new Circle(2), new Rectangle(3, 4)];
foreach (var shape in shapes) Console.WriteLine(shape.Describe());
Console.WriteLine($"Total: {shapes.Sum(s => s.Area()):0.00}");`,
          explanation: {
            ar: "المستدعي يعرف `Shape` فقط، وكل كائن ينفذ مساحته؛ إضافة شكل جديد لا تعدّل شيفرة العرض أو المجموع إطلاقًا.",
            en: "The caller knows only Shape, and each object computes its own area; adding a new shape modifies neither display nor totalling code.",
          },
          expectedOutput:
            "Circle: area = 12.57, Rectangle: area = 12.00, Total: 24.57",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `new` تخفي ولا تجاوز",
            en: "Warning: new hides, it does not override",
          },
          body: {
            ar: "عضو بـ`new` يُختار حسب نوع المرجع لا الكائن، فيتغير السلوك بتغير زاوية النظر. إن أردت تعدد أشكال فـ`override`، وإن أردت عضوًا جديدًا فاسم جديد.",
            en: "A new member is chosen by reference type, not object type, so behavior changes with viewpoint. For polymorphism use override; for a new member use a new name.",
          },
        },
      },
      {
        title: {
          ar: "واجهات قدرات تتركب: دفع وإشعار وتدقيق",
          en: "Composable capability interfaces: payment, notification, auditing",
        },
        paragraphs: {
          ar: [
            "في نظام متجر، قدرات الدفع والإشعار والتدقيق تتقاطع بلا هرم واحد: بوابة دفع تشعّر وتدقق، وخدمة بريد تشعّر فقط، وسجل تدقيق يدقق فقط. الوراثة الأحادية تعجز عن هذا التقاطع، والواجهات تحله: كل قدرة عقد صغير، وكل صنف يركّب ما يحتاجه. المستدعي يعتمد على الواجهة لا التنفيذ، فيستطيع الاختبار استبدال بوابة حقيقية بوهمية تسجل الاستدعاءات، ويستطيع الإنتاج تبديل المزود دون لمس منطق الطلب. هذه هي البنية التي يقوم عليها حقن التبعيات في `.NET` كله.",
            "طريقة الواجهة الافتراضية تضيف سلوكًا مشتقًا من أعضاء العقد — مثل إشعار بصيغة موحدة — دون كسر المنفذين القدامى، لكنها بلا حالة فلا تخزن شيئًا، وإن احتجت حالة مشتركة فصنف قاعدة أو تركيب مساعد. احذر أيضًا واجهة ضخمة تجمع كل شيء: منفذ مجبر على طرق لا تعنيه سيرمي استثناءات ويكسر العقد؛ قسّم حسب القدرة ودع التركيب يجمع. وسمِّ الواجهات بأسماء قدرات واضحة تبدأ غالبًا بـ`I` حسب اصطلاح `.NET`.",
          ],
          en: [
            "In a shop system, payment, notification, and auditing capabilities intersect with no single hierarchy: a payment gateway notifies and audits, an email service only notifies, an audit log only audits. Single inheritance cannot express this intersection; interfaces solve it: each capability a small contract, each class composing what it needs. Callers depend on the interface, not the implementation, so tests can substitute a real gateway with a fake recording calls, and production can swap providers without touching order logic. This is the structure all .NET dependency injection stands on.",
            "A default interface method adds behavior derived from contract members—such as a uniformly formatted notification—without breaking old implementers, but it has no state and stores nothing; if you need shared state, use a base class or a composed helper. Also beware a huge interface gathering everything: an implementer forced into irrelevant methods will throw exceptions and break the contract; split by capability and let composition combine. Name interfaces as clear capabilities, conventionally starting with I in .NET.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public interface INotifier
{
    void Notify(string message);
    // Default interface method: derived behavior, no state.
    void NotifyOrder(int orderId) => Notify($"Order {orderId} confirmed");
}

public interface IAuditor { void Audit(string action); }

public sealed class EmailNotifier : INotifier, IAuditor
{
    public void Notify(string message) => Console.WriteLine($"[email] {message}");
    public void Audit(string action) => Console.WriteLine($"[audit] {action}");
}

INotifier notifier = new EmailNotifier();
notifier.NotifyOrder(42);            // default method -> Notify
((IAuditor)notifier).Audit("order-42-created");`,
          explanation: {
            ar: "صنف واحد ركّب قدرتين، والمستدعي تعامل مع كل عقد على حدة، والطريقة الافتراضية أضافت سلوكًا دون حالة أو كسر منفذين.",
            en: "One class composed two capabilities, the caller dealt with each contract separately, and the default method added behavior without state or breaking implementers.",
          },
          expectedOutput:
            "[email] Order 42 confirmed, then [audit] order-42-created",
        },
        table: {
          title: {
            ar: "جدول قرار: وراثة أم واجهة أم تركيب؟",
            en: "Decision table: inheritance, interface, or composition?",
          },
          headers: {
            ar: ["السؤال", "وراثة صنف", "واجهة", "تركيب"],
            en: ["Question", "Class inheritance", "Interface", "Composition"],
          },
          rows: [
            {
              cellsAr: [
                "طبيعة العلاقة",
                "«هو نوع من» دائمًا",
                "«يستطيع أن» قدرة",
                "«يملك/يستخدم» مساعدًا",
              ],
              cellsEn: [
                "Relationship nature",
                "Always 'is a kind of'",
                "'Can do' capability",
                "'Has/uses' a helper",
              ],
            },
            {
              cellsAr: [
                "الحالة المشتركة",
                "نعم: حقول وسلوك قاعدة",
                "لا حالة؛ تنفيذ افتراضي فقط",
                "حالة داخل المكوّن المحتوى",
              ],
              cellsEn: [
                "Shared state",
                "Yes: base fields and behavior",
                "No state; default implementation only",
                "State inside the contained component",
              ],
            },
            {
              cellsAr: [
                "عدد ما يمكن جمعه",
                "قاعدة واحدة فقط",
                "واجهات كثيرة معًا",
                "مكونات كثيرة معًا",
              ],
              cellsEn: [
                "How many combine",
                "One base only",
                "Many interfaces together",
                "Many components together",
              ],
            },
            {
              cellsAr: [
                "قابلية الاختبار والتبديل",
                "أصعب؛ ارتباط بالقاعدة",
                "ممتازة؛ بدائل وهمية سهلة",
                "ممتازة؛ بدّل المكوّن بحقنه",
              ],
              cellsEn: [
                "Testability and swapping",
                "Harder; coupled to base",
                "Excellent; easy fakes",
                "Excellent; swap the injected component",
              ],
            },
            {
              cellsAr: [
                "مثال",
                "`Circle : Shape`",
                "`INotifier`، `IDisposable`",
                "خدمة طلب تملك بوابة دفع",
              ],
              cellsEn: [
                "Example",
                "Circle : Shape",
                "INotifier, IDisposable",
                "Order service has a payment gateway",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعتمد على الواجهة لا التنفيذ",
            en: "Tip: depend on the interface, not the implementation",
          },
          body: {
            ar: "كل معلمة أو حقل من نوع واجهة هو نقطة تبديل واختبار مجانية؛ وكل اعتماد على صنف ملموس قفل يصعب فتحه لاحقًا.",
            en: "Every parameter or field typed as an interface is a free swapping and testing point; every dependency on a concrete class is a lock hard to open later.",
          },
        },
      },
      {
        title: {
          ar: "التركيب عمليًا و`sealed` لحماية النهائي",
          en: "Composition in practice and sealed protecting the final",
        },
        paragraphs: {
          ar: [
            "خدمة الطلبات لا «هي» بوابة دفع ولا «هي» مُشعِر؛ هي تستخدمهما. بالتركيب تحقن الواجهتين في المنشئ الأساسي وتفوّض، فيصبح منطق الطلب مستقلًا عن المزودين وقابلًا للاختبار ببدائل وهمية تسجل ما حدث دون شبكة أو بريد حقيقي. لو ورثت الخدمة من بوابة دفع لأخذت كل حالتها وقيودها ولاستحال تبديل المزود أو اختبارها معزولة. التركيب أيضًا يسمح بتغيير السلوك وقت التشغيل بتبديل المكوّن، بينما الوراثة تثبّت العلاقة وقت الترجمة.",
            "و`sealed` يكمل الصورة من الطرف الآخر: حين يكتمل تصميم صنف ولا تقصد تمديده — خدمة نهائية، شكل نهائي، `record` بيانات — أغلقه بـ`sealed` فتمنع وراثة تكسر ثوابته، وتوضح نيتك لقارئ الشيفرة، وتمنح وقت التشغيل فرصة إلغاء الإرسال الافتراضي. أغلب الأصناف في شيفرة تطبيق حديثة يجب أن تكون `sealed` أو `abstract` مقصودة؛ الصنف المفتوح للوراثة بلا تصميم تمديد دعوة لارتباطات هشة. استثناء معروف: أطر تطلب وراثة أو وكلاء (`Proxies`) كما في بعض استخدامات `EF Core`، فاتبع وثائقها حينها.",
          ],
          en: [
            "An order service is not a payment gateway nor a notifier; it uses both. With composition you inject both interfaces in the primary constructor and delegate, making order logic independent of providers and testable with fakes recording what happened without real network or email. Had the service inherited a payment gateway it would take all its state and constraints, making provider swapping and isolated testing impossible. Composition also allows changing behavior at runtime by swapping the component, while inheritance fixes the relationship at compile time.",
            "sealed completes the picture from the other end: when a class design is complete and you do not intend extension—a final service, a final shape, a data record—close it with sealed, preventing inheritance that breaks its invariants, clarifying intent to code readers, and giving the runtime devirtualization chances. Most classes in modern application code should be sealed or intentionally abstract; a class open to inheritance without an extension design invites fragile couplings. A known exception: frameworks requiring inheritance or proxies, as in some EF Core uses; follow their documentation then.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public interface IPaymentGateway { bool Charge(decimal amount); }
public interface INotifier { void Notify(string message); }

public sealed class FakeGateway : IPaymentGateway
{
    public bool Charge(decimal amount)
    {
        Console.WriteLine($"charged {amount:0.00}");
        return true;
    }
}
public sealed class ConsoleNotifier : INotifier
{
    public void Notify(string m) => Console.WriteLine($"[notify] {m}");
}

// Composition: the service HAS a gateway and a notifier.
public sealed class OrderService(IPaymentGateway gateway, INotifier notifier)
{
    public void PlaceOrder(int id, decimal amount)
    {
        if (gateway.Charge(amount))
            notifier.Notify($"Order {id} placed");
    }
}

new OrderService(new FakeGateway(), new ConsoleNotifier())
    .PlaceOrder(42, 249.90m);`,
          explanation: {
            ar: "الخدمة مركّبة من قدرتين محقونتين ومغلقة بـ`sealed`؛ تبديل المزود أو اختباره لا يلمس منطق الطلب.",
            en: "The service is composed of two injected capabilities and closed with sealed; swapping providers or testing never touches order logic.",
          },
          expectedOutput: "charged 249.90, then [notify] Order 42 placed",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `sealed` افتراضي صحي لا تشدد",
            en: "Note: sealed is a healthy default, not strictness",
          },
          body: {
            ar: "أغلق ما اكتمل، وافتح `abstract`/`virtual` فقط كنقاط تمديد مصممة وموثقة؛ هكذا تقرأ النية من التوقيع نفسه.",
            en: "Close what is complete, and open abstract/virtual only as designed documented extension points; intent then reads from the signature itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: وراثة لإعادة استخدام دالتين",
          en: "Pitfall: inheriting to reuse two methods",
        },
        body: {
          ar: "ترث كل حالة القاعدة وقيودها وتدّعي علاقة «هو» كاذبة تكسر الاستبدال. احتوِ مساعدًا ووفّض إليه بالتركيب.",
          en: "You inherit all base state and constraints and claim a false is-a relationship breaking substitution. Contain a helper and delegate via composition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مشتق يكسر وعود القاعدة",
          en: "Pitfall: a derived type breaking base promises",
        },
        body: {
          ar: "رفض مدخلات تقبلها القاعدة أو رمي استثناءات جديدة يكسر مبدأ الاستبدال ويفاجئ كل مستدعٍ. قوِّ الضمانات أو لا ترث.",
          en: "Rejecting inputs the base accepts or throwing new exceptions breaks Liskov substitution and surprises every caller. Strengthen guarantees or do not inherit.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: واجهة ضخمة بطرق ترمي `NotImplementedException`",
          en: "Security pitfall: a huge interface with methods throwing NotImplementedException",
        },
        body: {
          ar: "منفذ مجبر على طرق لا تعنيه قد يترك فحص صلاحية غير منفذ فيمر طلب غير مصرح. قسّم الواجهات حسب القدرة ولا تترك عقدًا نصف منفذ.",
          en: "An implementer forced into irrelevant methods may leave a permission check unimplemented, letting an unauthorized request pass. Split interfaces by capability and never leave a half-implemented contract.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عائلة وسائل دفع بواجهة واحدة",
          en: "Exercise 1: a payment-method family behind one interface",
        },
        prompt: {
          ar: "عرّف واجهة `IPaymentMethod` بطريقة `Pay(decimal)` وطريقة افتراضية `PayWithReceipt` تطبع إيصالًا، ونفّذها في `CardPayment` و`CashPayment` مغلقين بـ`sealed`، ثم عالج قائمة مختلطة عبر الواجهة فقط دون أي فحص نوع.",
          en: "Define an IPaymentMethod interface with Pay(decimal) and a default PayWithReceipt printing a receipt, implement it in sealed CardPayment and CashPayment, then process a mixed list through the interface only with no type checks.",
        },
        requirements: {
          ar: [
            "الطريقة الافتراضية في الواجهة تستخدم `Pay` فقط ولا حالة فيها.",
            "المنفذان `sealed`، والمعالجة عبر `List<IPaymentMethod>` حصرًا.",
            "لا `is` ولا تحويل نوع في شيفرة المعالجة.",
          ],
          en: [
            "The default interface method uses only Pay and holds no state.",
            "Both implementers are sealed, and processing goes through List<IPaymentMethod> only.",
            "No is checks or casts in processing code.",
          ],
        },
        hint: {
          ar: "الطريقة الافتراضية تُستدعى عبر مرجع الواجهة؛ إن عرّفها المنفذ أيضًا غلب تنفيذه.",
          en: "The default method is called through an interface reference; if the implementer also defines it, its implementation wins.",
        },
        solution: {
          language: "csharp",
          code: `public interface IPaymentMethod
{
    string Name { get; }
    bool Pay(decimal amount);
    void PayWithReceipt(decimal amount)
    {
        if (Pay(amount))
            Console.WriteLine($"Receipt: {amount:0.00} via {Name}");
    }
}

public sealed class CardPayment : IPaymentMethod
{
    public string Name => "Card";
    public bool Pay(decimal amount) => amount <= 10_000m;
}
public sealed class CashPayment : IPaymentMethod
{
    public string Name => "Cash";
    public bool Pay(decimal amount) => true;
}

List<IPaymentMethod> methods = [new CardPayment(), new CashPayment()];
foreach (var method in methods) method.PayWithReceipt(150m);`,
          explanation: {
            ar: "عقد قدرة واحد وطريقة افتراضية مشتقة ومنفذان مغلقان؛ المعالجة العامة لا تعرف الأنواع ولا تحتاج معرفتها.",
            en: "One capability contract, a derived default method, and two sealed implementers; general processing neither knows nor needs the types.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح إخفاء `new` وكسر الاستبدال",
          en: "Exercise 2: fix new hiding and a substitution break",
        },
        prompt: {
          ar: "لديك قاعدة `Bird` بطريقة `virtual Fly()` ومشتق `Penguin` يخفيها بـ`new` ويرمي استثناء. اشرح لماذا هذا تصميم مكسور من وجهين، ثم أعد التصميم بواجهة قدرة `IFlyable` بحيث لا يدّعي البطريق الطيران أصلًا، وأثبت بالخرج معالجة قائمة طيور مختلطة بأمان.",
          en: "You have a Bird base with virtual Fly() and a Penguin derived hiding it with new and throwing. Explain why this design is broken in two ways, then redesign with an IFlyable capability interface so penguins never claim flight, proving by output safe processing of a mixed bird list.",
        },
        requirements: {
          ar: [
            "شرح وجهي الكسر: إخفاء `new` يغير السلوك بنوع المرجع، ورمي الاستثناء يكسر الاستبدال.",
            "التصميم الجديد: `Bird` بلا طيران، و`IFlyable` قدرة منفصلة ينفذها من يطير فقط.",
            "معالجة قائمة مختلطة: من ينفذ `IFlyable` يطير، وغيره يُتخطى بأمان دون استثناء.",
          ],
          en: [
            "Explain both breaks: new hiding changes behavior by reference type, and throwing breaks substitution.",
            "New design: Bird without flight, IFlyable as a separate capability implemented only by flyers.",
            "Process a mixed list: IFlyable implementers fly, others are safely skipped with no exception.",
          ],
        },
        hint: {
          ar: "فحص القدرة `if (bird is IFlyable flyer)` مشروع هنا لأنه فحص قدرة اختيارية، لا فحص نوع لتعويض تعدد أشكال مكسور.",
          en: "The capability check if (bird is IFlyable flyer) is legitimate here because it tests an optional capability, not a type check compensating broken polymorphism.",
        },
        solution: {
          language: "csharp",
          code: `// Broken: Penguin hides Fly with new (reference type decides)
// and throws (breaks Liskov substitution for Bird callers).
public abstract class Bird { public abstract string Name { get; } }
public interface IFlyable { void Fly(); }

public sealed class Eagle : Bird, IFlyable
{
    public override string Name => "Eagle";
    public void Fly() => Console.WriteLine("Eagle soars");
}
public sealed class Penguin : Bird
{
    public override string Name => "Penguin";
    // No Fly at all: the capability is simply absent.
}

List<Bird> birds = [new Eagle(), new Penguin()];
foreach (var bird in birds)
{
    Console.WriteLine(bird.Name);
    if (bird is IFlyable flyer) flyer.Fly();
}`,
          explanation: {
            ar: "القدرة الاختيارية واجهة منفصلة، فلا إخفاء ولا استثناء ولا وعد كاذب؛ كل نوع يعلن ما يستطيع فعلًا.",
            en: "The optional capability is a separate interface, so no hiding, no exception, no false promise; each type declares what it can actually do.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعدد الأشكال: عقد واحد في القاعدة أو الواجهة، وتنفيذ يختاره الكائن الفعلي وقت التشغيل.",
      "`abstract` التزام ترجمي، و`virtual` نقطة تمديد مقصودة، و`sealed` إغلاق نهائي؛ افتح بحذر وأغلق بثقة.",
      "الواجهات عقود قدرات صغيرة تتركب، وطرقها الافتراضية بلا حالة ولا تكسر المنفذين.",
      "`new` تخفي ولا تجاوز، وكسر الاستبدال يهدم ثقة كل مستدعٍ للقاعدة.",
      "فضّل التركيب والواجهات، واحصر الوراثة في عائلات «هو نوع من» حقيقية مستقرة.",
    ],
    takeawaysEn: [
      "Polymorphism: one contract in the base or interface, implementation chosen by the actual object at runtime.",
      "abstract is a compile-time obligation, virtual an intentional extension point, sealed a final closure; open carefully, close confidently.",
      "Interfaces are small composable capability contracts, and their default methods hold no state and break no implementers.",
      "new hides rather than overrides, and breaking substitution destroys every base caller's trust.",
      "Prefer composition and interfaces, reserving inheritance for genuine stable is-a families.",
    ],
    glossary: [
      {
        term: "Polymorphism",
        definition: {
          ar: "تعامل شيفرة عامة مع عائلة أنواع عبر عقد واحد، واختيار التنفيذ حسب الكائن الفعلي وقت التشغيل.",
          en: "General code handling a family of types through one contract, with implementation chosen by the actual object at runtime.",
        },
      },
      {
        term: "Abstract member",
        definition: {
          ar: "عضو بلا تنفيذ في قاعدة مجردة، يجبر كل مشتق ملموس على تنفيذه ترجميًا.",
          en: "A member with no implementation in an abstract base, forcing every concrete derived type to implement it at compile time.",
        },
      },
      {
        term: "Default interface method",
        definition: {
          ar: "تنفيذ افتراضي داخل واجهة منذ `C# 8`، بلا حالة، يسمح بتوسيع الواجهة دون كسر منفذيها.",
          en: "A default implementation inside an interface since C# 8, without state, allowing interface evolution without breaking implementers.",
        },
      },
      {
        term: "Composition",
        definition: {
          ar: "بناء سلوك باحتواء مكونات وتفويضها بدل وراثتها؛ علاقة «يملك/يستخدم» لا «هو».",
          en: "Building behavior by containing and delegating to components instead of inheriting them; a has/uses relationship, not is-a.",
        },
      },
      {
        term: "sealed",
        definition: {
          ar: "إغلاق صنف عن الوراثة أو تجاوز عن مزيد من التجاوز، حماية للثوابت وتوضيح للنية.",
          en: "Closing a class to inheritance or an override to further overriding, protecting invariants and clarifying intent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-inheritance-interfaces-polymorphism-demo.js
// Simulates dynamic dispatch, capability interfaces, and composition.

// Abstract base + overrides: dispatch by actual object.
class Shape {
  name() { throw new Error("abstract"); }
  area() { throw new Error("abstract"); }
  describe() { return this.name() + ": area = " + this.area().toFixed(2); }
}
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  name() { return "Circle"; }
  area() { return Math.PI * this.r * this.r; }
}
class Rectangle extends Shape {
  constructor(w, h) { super(); this.w = w; this.h = h; }
  name() { return "Rectangle"; }
  area() { return this.w * this.h; }
}
const shapes = [new Circle(2), new Rectangle(3, 4)];
let total = 0;
for (const s of shapes) { console.log(s.describe()); total += s.area(); }
console.log("Total:", total.toFixed(2));

// Capability interfaces: optional abilities checked explicitly.
const eagle = { name: "Eagle", fly: () => console.log("Eagle soars") };
const penguin = { name: "Penguin" }; // no fly capability claimed
for (const bird of [eagle, penguin]) {
  console.log(bird.name);
  if (typeof bird.fly === "function") bird.fly();
}

// Composition: service HAS gateway + notifier (injected, swappable).
function makeOrderService(gateway, notifier) {
  return {
    placeOrder(id, amount) {
      if (gateway.charge(amount)) notifier.notify("Order " + id + " placed");
    },
  };
}
const fakeGateway = { charge: (a) => { console.log("charged", a.toFixed(2)); return true; } };
const consoleNotifier = { notify: (m) => console.log("[notify]", m) };
makeOrderService(fakeGateway, consoleNotifier).placeOrder(42, 249.9);

// Decision helper: is-a vs can-do vs has-a.
function choose(relation) {
  return { "is-a": "inheritance", "can-do": "interface", "has-a": "composition" }[relation];
}
console.log("Circle/Shape ->", choose("is-a"));
console.log("Notifier ->", choose("can-do"));
console.log("OrderService/Gateway ->", choose("has-a"));`,
    quiz: [
      {
        questionAr:
          "قاعدة `Shape` فيها `virtual Area()` ومشتق عرّف `new double Area()`، واستدعيت عبر مرجع `Shape`. أي تنفيذ يعمل ولماذا؟",
        questionEn:
          "Base Shape has virtual Area() and a derived type defines new double Area(); you call through a Shape reference. Which implementation runs and why?",
        optionsAr: [
          "تنفيذ المشتق؛ الأحدث يغلب دائمًا",
          "تنفيذ القاعدة؛ `new` تخفي ولا تجاوز، فيختار نوع المرجع التنفيذ",
          "خطأ وقت تشغيل لتعارض العضوين",
          "تنفيذ المشتق فقط إن كان `sealed`",
        ],
        optionsEn: [
          "The derived implementation; newest always wins",
          "The base implementation; new hides rather than overrides, so reference type chooses",
          "Runtime error from member conflict",
          "The derived implementation only if sealed",
        ],
        answer: 1,
        explanationAr:
          "الإخفاء بـ`new` يقطع سلسلة التجاوز الافتراضي، فيُختار العضو حسب نوع المرجع المعلن لا نوع الكائن الفعلي.",
        explanationEn:
          "Hiding with new breaks the virtual override chain, so the member is chosen by declared reference type, not actual object type.",
      },
      {
        questionAr:
          "تحتاج إضافة طريقة مساعدة لواجهة منشورة يستخدمها منفذون كثيرون دون كسرهم. ما الأداة وحدّها؟",
        questionEn:
          "You need to add a helper method to a published interface used by many implementers without breaking them. Tool and its limit?",
        optionsAr: [
          "طريقة افتراضية في الواجهة؛ بلا حالة ولا حقول",
          "حقل خاص في الواجهة يخزن الحالة",
          "جعل الواجهة صنفًا مجردًا فورًا",
          "إضافة الطريقة وإجبار الجميع على التنفيذ",
        ],
        optionsEn: [
          "A default interface method; no state or fields",
          "A private field in the interface storing state",
          "Turning the interface into an abstract class immediately",
          "Adding the method and forcing everyone to implement it",
        ],
        answer: 0,
        explanationAr:
          "الطرق الافتراضية منذ `C# 8` توسّع الواجهة بسلوك مشتق من عقدها دون كسر المنفذين، لكنها لا تحمل حالة.",
        explanationEn:
          "Default methods since C# 8 extend an interface with behavior derived from its contract without breaking implementers, but carry no state.",
      },
      {
        questionAr:
          "خدمة طلبات ورثت من `PaymentGateway` لتأخذ طريقة الشحن، فصعب اختبارها وتبديل المزود. ما التشخيص والإصلاح؟",
        questionEn:
          "An order service inherited PaymentGateway to reuse its charge method, making testing and provider swapping hard. Diagnosis and fix?",
        optionsAr: [
          "الوراثة صحيحة؛ أضف `sealed` فقط",
          "المشكلة غياب `virtual`؛ أضفها للشحن",
          "وراثة لإعادة استخدام لا علاقة «هو»؛ أصلح بالتركيب وحقن واجهة بوابة",
          "المشكلة أن البوابة يجب أن تكون `struct`",
        ],
        optionsEn: [
          "Inheritance is fine; just add sealed",
          "Missing virtual; add it to charge",
          "Inheritance for reuse, not is-a; fix with composition injecting a gateway interface",
          "The gateway should be a struct",
        ],
        answer: 2,
        explanationAr:
          "الخدمة تستخدم البوابة ولا هي بوابة؛ التركيب مع واجهة محقونة يعيد الاستخدام مع قابلية اختبار وتبديل.",
        explanationEn:
          "The service uses a gateway, it is not one; composition with an injected interface reuses while restoring testability and swapping.",
      },
      {
        questionAr: "متى يكون `sealed` على صنف خدمة قرارًا صائبًا؟",
        questionEn: "When is sealed on a service class the right decision?",
        optionsAr: [
          "دائمًا ممنوع لأنه يمنع الاختبار",
          "فقط للأصناف الصغيرة جدًا",
          "حين يحتوي الصنف طرقًا افتراضية كثيرة",
          "حين اكتمل التصميم ولا نقطة تمديد مقصودة؛ يحمي الثوابت ويوضح النية وقد يلغي الإرسال الافتراضي",
        ],
        optionsEn: [
          "Never; it prevents testing",
          "Only for very small classes",
          "When the class has many virtual methods",
          "When the design is complete with no intended extension point; it protects invariants, clarifies intent, and may devirtualize",
        ],
        answer: 3,
        explanationAr:
          "الإغلاق الافتراضي لما اكتمل، والفتح فقط لنقاط تمديد مصممة؛ الاختبار يتم عبر الواجهات المحقونة لا وراثة الخدمة.",
        explanationEn:
          "Close by default what is complete, opening only designed extension points; testing happens via injected interfaces, not inheriting the service.",
      },
    ],
  },
  {
    slug: "csharp-generics-delegates-events",
    titleAr:
      "الأنواع العامة والمفوَّضات والأحداث في `C#`: قيود `Generics`، و`Func` و`Action`، ولامبدا، و`event` مع `EventHandler` بأمان",
    titleEn:
      "Generics, delegates, and events in C#: generic constraints, Func and Action, lambdas, and safe events with EventHandler",
    summaryAr:
      "ثلاث أدوات تجعل شيفرة `C#` قابلة لإعادة الاستخدام دون فقدان أمان الأنواع: الأنواع العامة (`Generics`) التي تكتب خوارزمية أو حاوية مرة واحدة لكل الأنواع مع قيود (`Constraints`) تعلن ما تحتاجه من النوع، والمفوَّضات (`Delegates`) التي تعامل الدوال كقيم تُمرر وتُركّب — بصيغها الجاهزة `Func` و`Action` وتعبيرات لامبدا (`Lambda`) — والأحداث (`Events`) التي تنشر إشعارات لمشتركين دون كشف قائمة الاشتراك أو السماح بإطلاق الحدث من الخارج. ندرس أيضًا التباين (`Variance`) بلمحة، والتقاط المتغيرات في اللامبدا ومفاجآته، وتسرب الذاكرة عبر اشتراكات أحداث لا تُلغى، وهي أخطاء إنتاج حقيقية لا تمارين نظرية.",
    summaryEn:
      "Three tools make C# code reusable without losing type safety: generics, writing an algorithm or container once for all types with constraints declaring what you need from the type; delegates, treating functions as values that are passed and composed—via ready-made Func and Action and lambda expressions; and events, publishing notifications to subscribers without exposing the subscription list or letting outsiders raise the event. We also cover variance briefly, variable capture in lambdas and its surprises, and memory leaks through event subscriptions never removed—real production bugs, not theoretical exercises.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/generics",
    prerequisitesAr: [
      "الدرس السابق: الواجهات والتركيب، لأن قيود `Generics` غالبًا واجهات قدرات.",
      "استخدام `List<T>` و`Dictionary<K,V>` من الوحدة الأولى ولو كاستخدام فقط.",
      "فهم الدوال كوحدات سلوك، وفكرة رد النداء (`Callback`) من أي لغة سابقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: interfaces and composition, because generic constraints are usually capability interfaces.",
      "Using List<T> and Dictionary<K,V> from unit one, even if only as a consumer.",
      "Understanding methods as behavior units and the callback idea from any prior language.",
    ],
    objectivesAr: [
      "كتابة صنف وطريقة عامين (`Generic`) بقيود `where` دقيقة: واجهة، و`class`/`struct`، و`new()`، و`notnull`.",
      "استخدام `Func<T,TResult>` و`Action<T>` ولامبدا لتمرير سلوك بدل تكرار خوارزميات شبه متطابقة.",
      "شرح التقاط المتغيرات (`Closure Capture`) والتنبؤ بقيمة متغير ملتقط تغيّر بعد إنشاء اللامبدا.",
      "تعريف حدث بـ`EventHandler<TEventArgs>` وإطلاقه بأمان مع نسخ المفوَّض وفحص `null`.",
      "تشخيص تسرب اشتراك حدث لا يُلغى وإصلاحه بإلغاء الاشتراك أو نمط عمر واضح.",
    ],
    objectivesEn: [
      "Write generic classes and methods with precise where constraints: interface, class/struct, new(), and notnull.",
      "Use Func<T,TResult>, Action<T>, and lambdas to pass behavior instead of duplicating near-identical algorithms.",
      "Explain closure capture and predict the value of a captured variable changed after lambda creation.",
      "Define an event with EventHandler<TEventArgs> and raise it safely by copying the delegate and null-checking.",
      "Diagnose a never-removed event subscription leak and fix it with unsubscription or a clear lifetime pattern.",
    ],
    explanationAr: [
      "قبل `Generics` كانت الحاويات العامة تخزن `object` فيضيع أمان الأنواع ويحدث تحويل (`Casting`) وتغليف قيم (`Boxing`) مكلف، أو تُكتب نسخة لكل نوع فتتضاعف الصيانة. النوع العام `List<T>` أو طريقتك `Swap<T>` تكتب مرة واحدة ويولّد وقت التشغيل تنفيذًا متخصصًا لكل نوع فعلي، خاصة لأنواع القيم فلا تغليف. القيود (`Constraints`) هي عقدك مع النوع المجهول: `where T : IComparable<T>` يعني أستطيع المقارنة، و`where T : class` يعني مرجع يقبل `null`، و`where T : struct` قيمة، و`where T : new()` منشئ بلا معلمات، و`where T : notnull` غير قابل للعدم. القيد الأضيق الصحيح يوثق حاجتك ويمنحك أعضاء النوع دون تحويل، والقيد الزائد يقيد المستدعين بلا سبب. والتباين (`Variance`): `IEnumerable<out T>` منتج آمن للتحويل لأعلى، و`Action<in T>` مستهلك آمن للتحويل لأسفل، وستقابله في واجهات المكتبة أكثر مما تكتبه بنفسك.",
      "المفوَّض (`Delegate`) نوع يمثل توقيع دالة: متغير يحمل دالة أو سلسلة دوال تُستدعى كوحدة. بدل تعريف مفوَّضات خاصة لكل توقيع، توفر المكتبة `Func<...>` للدوال ذات الناتج و`Action<...>` لذات الأثر الجانبي و`Predicate<T>` للفحص، وتعبير لامبدا `x => x * 2` يبني الدالة في موقع الاستخدام مختصرًا. بهذا تتحول الخوارزميات إلى قوالب سلوك: فرز بمقارن يمرره المستدعي، وتصفية بشرط، وإعادة محاولة بعملية تمررها. اللامبدا تلتقط متغيرات محيطها (`Closure`) بالمرجع لا بالقيمة: إن تغير المتغير بعد إنشاء اللامبدا رأت القيمة الجديدة، وهو مصدر مفاجأة كلاسيكي في الحلقات — رغم أن `foreach` الحديثة تنشئ متغيرًا جديدًا كل تكرار فأصلحت أشهر صوره — وفي تأجيل التنفيذ حيث تُستدعى اللامبدا بعد انتهاء السياق الذي أنشأها. افهم الالتقاط كإطالة عمر متغيرات داخل كائن مخفي، فيتضح كل شيء: العمر والأداء والمفاجآت.",
      "الحدث (`Event`) مفوَّض مقيد الانضباط: من الخارج تستطيع الاشتراك `+=` وإلغاءه `-=` فقط، ولا تستطيع إطلاق الحدث ولا مسح مشتركي غيرك ولا استبدال القائمة، لأن الإطلاق حق الناشر وحده. النمط القياسي `event EventHandler<TEventArgs>` حيث `sender` مصدر الحدث ووسائط تحمل البيانات، وطريقة محمية `OnXxx` تطلق بأمان: انسخ المفوَّض لمتغير محلي ثم افحص `null` ثم استدعِ، حتى لا ينهار الإطلاق إن ألغى مشترك اشتراكه بين الفحص والاستدعاء في خيط آخر. أحداث `C#` متزامنة افتراضيًا: المشتركون يعملون على خيط الناشر وبترتيب الاشتراك، ومشترك بطيء أو رامٍ لاستثناء يؤثر في الباقين، فلا تضع عملًا ثقيلًا أو غير موثوق في معالج حدث دون عزل.",
      "الوجه المظلم للأحداث هو العمر: الناشر يحتفظ بمرجع لمعالج المشترك، فإذا عاش الناشر طويلًا — خدمة ثابتة أو نافذة رئيسية — وبقي الاشتراك، لم يستطع جامع القمامة تحرير المشترك ولو اختفى من الواجهة، فيتسرب كائنات وتعمل معالجات شبحية مكررة. القاعدة: من اشترك يلغي اشتراكه عند انتهاء عمره (`IDisposable` غالبًا)، أو صمّم عمرًا مشتركًا واضحًا ينتهي معًا. وبدائل حديثة حسب الحاجة: `IObservable<T>` لتدفقات غنية، وقنوات (`Channels`) لطوابير منتج/مستهلك، وردود نداء صريحة حين يكون المشترك واحدًا معروفًا فلا حاجة لآلية حدث كاملة. اختيار آلية الإشعار قرار عمر واقتران قبل أن يكون قرار صياغة.",
    ],
    explanationEn: [
      "Before generics, general containers stored object, losing type safety and causing casting and expensive boxing, or a copy was written per type multiplying maintenance. A generic type List<T> or your method Swap<T> is written once and the runtime generates a specialized implementation per actual type, especially for value types so no boxing. Constraints are your contract with the unknown type: where T : IComparable<T> means I can compare, where T : class means a reference accepting null, where T : struct a value, where T : new() a parameterless constructor, where T : notnull non-nullable. The narrowest correct constraint documents your need and grants type members without casting, while an excessive constraint restricts callers for no reason. Variance: IEnumerable<out T> is a producer safe to convert upward, Action<in T> a consumer safe to convert downward, and you will meet it in library interfaces more than write it yourself.",
      "A delegate is a type representing a method signature: a variable holding a method or chain of methods invoked as a unit. Instead of defining custom delegates per signature, the library provides Func<...> for value-returning functions, Action<...> for side-effect ones, and Predicate<T> for tests, and a lambda expression x => x * 2 builds the function at the call site concisely. Algorithms thus become behavior templates: sorting with a caller-supplied comparer, filtering by a condition, retrying an operation you pass in. A lambda captures surrounding variables by reference, not value: if the variable changes after lambda creation it sees the new value, a classic surprise in loops—though modern foreach creates a fresh variable per iteration fixing its most famous form—and in deferred execution where the lambda runs after its creating context ended. Understand capture as extending variables' lifetime inside a hidden object, and everything clarifies: lifetime, performance, and surprises.",
      "An event is a disciplined delegate: from outside you may only subscribe += and unsubscribe -=, and cannot raise the event, clear others' subscribers, or replace the list, because raising is the publisher's right alone. The standard pattern is event EventHandler<TEventArgs> where sender is the source and args carry data, and a protected OnXxx method raises safely: copy the delegate to a local, null-check, then invoke, so raising does not crash if a subscriber unsubscribes between check and invocation on another thread. C# events are synchronous by default: subscribers run on the publisher's thread in subscription order, and a slow or throwing subscriber affects the rest, so do not put heavy or untrusted work in an event handler without isolation.",
      "The dark side of events is lifetime: the publisher holds a reference to the subscriber's handler, so if the publisher lives long—a static service or main window—and the subscription remains, the garbage collector cannot free the subscriber even if it vanished from the UI, leaking objects and running duplicate ghost handlers. The rule: whoever subscribes unsubscribes at end of life (often IDisposable), or design a clear shared lifetime ending together. Modern alternatives by need: IObservable<T> for rich streams, Channels for producer/consumer queues, and explicit callbacks when there is one known subscriber needing no full event machinery. Choosing a notification mechanism is a lifetime and coupling decision before a syntax decision.",
    ],
    sections: [
      {
        title: {
          ar: "مستودع عام بقيود دقيقة لا بتحويلات",
          en: "A generic repository with precise constraints, not casts",
        },
        paragraphs: {
          ar: [
            "لنبنِ مستودعًا (`Repository`) عامًا لأي كيان له معرف: القيد `where T : IEntity` يمنحنا `Id` دون تحويل، و`where T : class` يضمن مرجعًا، فتعمل الشيفرة نفسها لمنتجات وعملاء وطلبات بأمان أنواع كامل. لاحظ ما لا نقيده: لا نشترط منشئًا ولا واجهات إضافية لا نحتاجها، لأن كل قيد زائد باب مغلق في وجه مستدعٍ مشروع. وطريقة عامة مستقلة مثل `Max<T>` بقيد `IComparable<T>` تعيد استخدام خوارزمية واحدة لكل الأنواع القابلة للمقارنة، من أعداد إلى تواريخ إلى `Money` إن نفذ المقارنة.",
            "قارن هذا ببديل `object` القديم: كل استرجاع تحويل قد ينهار وقت التشغيل، وكل قيمة تُغلّف على الكومة. مع `Generics` الخطأ خطأ ترجمة في موقع الاستخدام، والأداء متخصص لكل نوع قيمة. وحين تحتاج قيمة افتراضية للنوع المجهول استخدم `default(T)` أو `default`، وتذكّر أنها `null` للمراجع وصفرية للقيم، فصمّم واجهتك بحيث تكون القيمة الافتراضية مفهومة أو امنعها بقيد `notnull` وفحص صريح.",
          ],
          en: [
            "Let us build a generic repository for any entity with an id: the constraint where T : IEntity grants Id without casting, and where T : class guarantees a reference, so the same code serves products, customers, and orders with full type safety. Notice what we do not constrain: no constructor or extra interfaces we do not need, because every excess constraint is a door closed to a legitimate caller. An independent generic method such as Max<T> constrained to IComparable<T> reuses one algorithm for all comparable types, from numbers to dates to Money if it implements comparison.",
            "Compare the old object alternative: every retrieval a cast that may crash at runtime, every value boxed on the heap. With generics the error is a compile error at the call site, and performance is specialized per value type. When you need a default for the unknown type use default(T) or default, remembering it is null for references and zero-like for values, so design your interface so the default is meaningful or prevent it with notnull and explicit checks.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public interface IEntity { int Id { get; } }

public sealed class Repository<T> where T : class, IEntity
{
    private readonly Dictionary<int, T> _items = new();
    public void Add(T item) => _items[item.Id] = item;
    public T? Find(int id) =>
        _items.TryGetValue(id, out var item) ? item : null;
    public int Count => _items.Count;
}

public sealed record Product(int Id, string Name) : IEntity;

var products = new Repository<Product>();
products.Add(new Product(1, "Keyboard"));
products.Add(new Product(2, "Mouse"));
Console.WriteLine(products.Find(2)?.Name);   // Mouse
Console.WriteLine(products.Count);           // 2

static T Max<T>(T a, T b) where T : IComparable<T> =>
    a.CompareTo(b) >= 0 ? a : b;
Console.WriteLine(Max(7, 12));               // 12`,
          explanation: {
            ar: "قيدان فقط بقدر الحاجة منحت أمان أنواع ووصولًا لـ`Id` بلا تحويل، والخوارزمية نفسها تعمل لكل كيان وكل قابل للمقارنة.",
            en: "Only two constraints, exactly as needed, granted type safety and Id access without casts, and the same algorithm serves every entity and comparable type.",
          },
          expectedOutput: "Mouse, 2, 12",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: القيد الأضيق الصحيح توثيق",
            en: "Tip: the narrowest correct constraint is documentation",
          },
          body: {
            ar: "اقرأ قيود أي طريقة عامة كعقد: ما تحتاجه فعلًا من النوع. قيد زائد يقيد المستدعين، وقيد ناقص يجبرك على تحويلات خطرة.",
            en: "Read any generic method's constraints as a contract: what it truly needs from the type. Excess constraints restrict callers; missing ones force dangerous casts.",
          },
        },
      },
      {
        title: {
          ar: "سلوك كقيمة: `Func` و`Action` ولامبدا والالتقاط",
          en: "Behavior as a value: Func, Action, lambdas, and capture",
        },
        paragraphs: {
          ar: [
            "حين تتكرر خوارزمية باختلاف خطوة واحدة — تصفية بشرط مختلف، تحويل بصيغة مختلفة، إعادة محاولة لعملية مختلفة — مرّر الخطوة كدالة بدل نسخ الخوارزمية. `Func<T,bool>` شرط، و`Func<T,TResult>` تحويل، و`Action<T>` أثر جانبي، واللامبدا تكتبها في موقعها مقروءة. هذا هو أساس `LINQ` كله في الدرس التالي: طرق عامة تأخذ لامبدا وتصف ماذا تريد لا كيف تنفذه. وتركيب الدوال ممكن: دالة تأخذ دالة وترجع دالة مغلفة بسجل أو قياس زمن، وهو نمط المزخرف (`Decorator`) الوظيفي.",
            "الالتقاط هو الثمن الخفي: اللامبدا التي تستخدم متغيرًا محليًا تطيل عمره داخل كائن مخفي، وترى قيمته الحالية لا قيمة لحظة الإنشاء. في حلقة `for` كل اللامبدا تشارك متغير العداد نفسه فترى قيمته النهائية، بينما `foreach` تنشئ متغيرًا لكل تكرار. وحين تؤجل تنفيذ اللامبدا — تخزنها لحدث لاحق — اسأل: ما المتغيرات الملتقطة، وهل ما زالت صالحة عند التنفيذ، وهل أطالت عمر كائنات كبيرة؟ نسخ القيمة لمتغير محلي جديد قبل الالتقاط علاج بسيط حين تريد لقطة ثابتة.",
          ],
          en: [
            "When an algorithm repeats with one differing step—filtering by a different condition, transforming by a different formula, retrying a different operation—pass the step as a function instead of copying the algorithm. Func<T,bool> is a condition, Func<T,TResult> a transformation, Action<T> a side effect, and the lambda writes it readably in place. This is the foundation of all LINQ next lesson: general methods taking lambdas describing what you want, not how. Function composition is possible too: a function taking a function and returning one wrapped with logging or timing, the functional decorator pattern.",
            "Capture is the hidden price: a lambda using a local variable extends its lifetime inside a hidden object and sees its current value, not the creation-time value. In a for loop all lambdas share the same counter variable and see its final value, while foreach creates a variable per iteration. When deferring lambda execution—storing it for a later event—ask: which variables are captured, are they still valid at execution, and did they extend large objects' lifetimes? Copying the value to a new local before capture is a simple cure when you want a fixed snapshot.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `static List<T> Filter<T>(IEnumerable<T> source, Func<T, bool> predicate)
{
    var result = new List<T>();
    foreach (var item in source)
        if (predicate(item)) result.Add(item);
    return result;
}

var scores = new List<int> { 55, 72, 91, 64, 88 };
var passed = Filter(scores, s => s >= 60);
Console.WriteLine(string.Join(",", passed));   // 72,91,64,88

// Capture: the lambda sees the variable's CURRENT value.
var threshold = 60;
Func<int, bool> isHigh = s => s >= threshold;
threshold = 90;
Console.WriteLine(isHigh(72));   // False: threshold is now 90

Action<string> log = msg => Console.WriteLine($"[log] {msg}");
log("filtering done");`,
          explanation: {
            ar: "خوارزمية تصفية واحدة بشرط يمرره المستدعي، والالتقاط بالمرجع جعل تغيير العتبة بعد إنشاء اللامبدا مؤثرًا في نتيجتها.",
            en: "One filtering algorithm with a caller-supplied condition, and capture by reference made changing the threshold after lambda creation affect its result.",
          },
          expectedOutput: "72,91,64,88, then False, then [log] filtering done",
        },
        table: {
          title: {
            ar: "جدول قرار: أي مفوَّض جاهز أستخدم؟",
            en: "Decision table: which ready-made delegate?",
          },
          headers: {
            ar: ["الحاجة", "النوع", "مثال توقيع", "ملاحظة"],
            en: ["Need", "Type", "Signature example", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "تحويل قيمة إلى قيمة",
                "`Func<T,TResult>`",
                "`Func<int,string>`",
                "آخر معلمة نوع هي الناتج دائمًا",
              ],
              cellsEn: [
                "Transform a value",
                "Func<T,TResult>",
                "Func<int,string>",
                "Last type parameter is always the result",
              ],
            },
            {
              cellsAr: [
                "أثر جانبي بلا ناتج",
                "`Action<T>`",
                "`Action<string>`",
                "تسجيل، إشعار، تحديث واجهة",
              ],
              cellsEn: [
                "Side effect, no result",
                "Action<T>",
                "Action<string>",
                "Logging, notifying, updating UI",
              ],
            },
            {
              cellsAr: [
                "فحص شرط على عنصر",
                "`Func<T,bool>` أو `Predicate<T>`",
                "`Func<int,bool>`",
                "`LINQ` يستخدم `Func` غالبًا",
              ],
              cellsEn: [
                "Test a condition on an item",
                "Func<T,bool> or Predicate<T>",
                "Func<int,bool>",
                "LINQ mostly uses Func",
              ],
            },
            {
              cellsAr: [
                "مقارنة عنصرين للفرز",
                "`Comparison<T>`",
                "`Comparison<Product>`",
                "يرجع سالبًا/صفرًا/موجبًا",
              ],
              cellsEn: [
                "Compare two items for sorting",
                "Comparison<T>",
                "Comparison<Product>",
                "Returns negative/zero/positive",
              ],
            },
            {
              cellsAr: [
                "إشعار مشتركين متعددين",
                "`event EventHandler<T>`",
                "`EventHandler<OrderArgs>`",
                "انضباط اشتراك وإطلاق للناشر فقط",
              ],
              cellsEn: [
                "Notify many subscribers",
                "event EventHandler<T>",
                "EventHandler<OrderArgs>",
                "Subscription discipline, publisher-only raising",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الالتقاط في حلقة `for` فخ كلاسيكي",
            en: "Warning: capture in a for loop is a classic trap",
          },
          body: {
            ar: "لامبدا داخل `for` تشارك العداد نفسه فترى قيمته النهائية كلها. انسخ `var copy = i;` داخل التكرار والتقط النسخة، أو استخدم `foreach`.",
            en: "Lambdas inside a for share the same counter and all see its final value. Copy var copy = i; inside the iteration and capture the copy, or use foreach.",
          },
        },
      },
      {
        title: {
          ar: "حدث منضبط بـ`EventHandler<T>` وعمر اشتراك واضح",
          en: "A disciplined event with EventHandler<T> and clear subscription lifetime",
        },
        paragraphs: {
          ar: [
            "لنبنِ مخزونًا يطلق حدث نفاد: الناشر يعرّف `event EventHandler<StockEventArgs>`، والمشتركون يسجلون معالجات، والإطلاق عبر طريقة محمية تنسخ المفوَّض وتفحص العدم. من الخارج لا أحد يستطيع إطلاق الحدث زورًا أو مسح مشتركين آخرين، وهذا الانضباط هو فرق الحدث عن حقل مفوَّض عام مكشوف. وسائط الحدث `record` صغير يحمل البيانات، و`sender` يحدد المصدر عند اشتراك معالج واحد في ناشرين متعددين.",
            "والعمر نصف التصميم: المشترك الذي ينتهي دوره يلغي اشتراكه `-=` بنفس المعالج، وإلا بقي حيًا بمرجع الناشر وتسرب وعمل شبحيًا. اجعل إلغاء الاشتراك جزءًا من `Dispose` أو إغلاق الشاشة، واختبره: أطلق الحدث بعد الإلغاء وتأكد صمت المعالج. وتذكّر التزامن: معالج بطيء يؤخر الناشر وبقية المشتركين، فانقل العمل الثقيل لخلفية أو قناة بدل حبس خيط الإطلاق، وهو جسر لدرس `async` القادم.",
          ],
          en: [
            "Let us build inventory raising a stock-out event: the publisher defines event EventHandler<StockEventArgs>, subscribers register handlers, and raising goes through a protected method copying the delegate and null-checking. From outside nobody can falsely raise the event or clear other subscribers; this discipline is the difference between an event and an exposed public delegate field. Event args are a small record carrying data, and sender identifies the source when one handler subscribes to many publishers.",
            "Lifetime is half the design: a subscriber whose role ends unsubscribes -= with the same handler, or it stays alive via the publisher's reference, leaking and running ghostly. Make unsubscription part of Dispose or screen closing, and test it: raise after unsubscribing and confirm the handler is silent. Remember synchrony: a slow handler delays the publisher and other subscribers, so move heavy work to background or a channel instead of blocking the raising thread, a bridge to the coming async lesson.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed record StockEventArgs(string Sku, int Remaining);

public sealed class Inventory
{
    public event EventHandler<StockEventArgs>? StockLow;

    public void Sell(string sku, int remaining)
    {
        Console.WriteLine($"sold {sku}, remaining {remaining}");
        if (remaining <= 2) OnStockLow(new StockEventArgs(sku, remaining));
    }

    protected virtual void OnStockLow(StockEventArgs e)
    {
        var handler = StockLow;          // copy: thread-safe snapshot
        handler?.Invoke(this, e);        // null-safe raise
    }
}

var inventory = new Inventory();
EventHandler<StockEventArgs> alert = (_, e) =>
    Console.WriteLine($"ALERT: {e.Sku} down to {e.Remaining}");
inventory.StockLow += alert;
inventory.Sell("KB-1", 2);       // raises the event
inventory.StockLow -= alert;     // unsubscribe: lifetime ends cleanly
inventory.Sell("KB-1", 1);       // no alert now`,
          explanation: {
            ar: "إطلاق آمن بنسخ المفوَّض وفحص العدم، واشتراك يلغى صراحة فينتهي عمر المعالج دون تسرب أو أشباح.",
            en: "Safe raising by copying the delegate and null-checking, and an explicitly removed subscription ending handler lifetime without leaks or ghosts.",
          },
          expectedOutput:
            "sold KB-1, remaining 2, ALERT: KB-1 down to 2, sold KB-1, remaining 1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: حقل مفوَّض عام ليس حدثًا",
            en: "Security note: a public delegate field is not an event",
          },
          body: {
            ar: "حقل `public Action? Changed;` يستطيع أي كود إطلاقه أو مسح مشتركيه أو استبداله. كلمة `event` تمنح الاشتراك فقط وتحفظ الإطلاق للناشر.",
            en: "A public Action? Changed; field can be raised, cleared, or replaced by any code. The event keyword grants subscription only and reserves raising to the publisher.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: قيود زائدة تخنق المستدعين",
          en: "Pitfall: excess constraints strangling callers",
        },
        body: {
          ar: "قيد لا تستخدم أعضاءه باب مغلق بلا سبب، ويجبر المستدعين على تكييف أنواعهم. قيّد بقدر ما تستدعي فعلًا فقط.",
          en: "A constraint whose members you never use is a door closed for no reason, forcing callers to adapt their types. Constrain only to what you actually call.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اشتراك حدث لا يُلغى في ناشر طويل العمر",
          en: "Pitfall: a never-removed subscription on a long-lived publisher",
        },
        body: {
          ar: "الناشر يبقي المشترك حيًا فيتسرب ويعمل شبحيًا مكررًا بعد اختفائه من الواجهة. ألغِ الاشتراك في `Dispose` أو الإغلاق دائمًا.",
          en: "The publisher keeps the subscriber alive, leaking it and running ghost duplicates after it vanishes from the UI. Always unsubscribe in Dispose or closing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: معالج حدث ثقيل أو رامٍ للاستثناءات",
          en: "Pitfall: a heavy or throwing event handler",
        },
        body: {
          ar: "الأحداث متزامنة على خيط الناشر؛ بطء أو استثناء معالج يؤخر أو يمنع بقية المشتركين. اعزل العمل الثقيل وعالج أخطاءك داخل المعالج.",
          en: "Events are synchronous on the publisher's thread; a slow or throwing handler delays or blocks other subscribers. Isolate heavy work and handle your errors inside the handler.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: طريقة عامة آمنة لأكبر عنصر بمفتاح",
          en: "Exercise 1: a safe generic max-by-key method",
        },
        prompt: {
          ar: "اكتب طريقة عامة `MaxBy<T,TKey>` تأخذ مصدرًا ودالة مفتاح `Func<T,TKey>` بقيد `IComparable<TKey>` وترجع العنصر صاحب أكبر مفتاح، مع رمي استثناء واضح لمصدر فارغ. طبّقها على منتجات بالسعر وعلى سلاسل بالطول.",
          en: "Write a generic MaxBy<T,TKey> method taking a source and a key function Func<T,TKey> constrained to IComparable<TKey>, returning the item with the largest key and throwing clearly for an empty source. Apply it to products by price and strings by length.",
        },
        requirements: {
          ar: [
            "قيود دقيقة: لا قيد على `T` نفسه، وقيد مقارنة على `TKey` فقط.",
            "مصدر فارغ يرمي `InvalidOperationException` برسالة واضحة، لا يرجع `null` صامتًا.",
            "تطبيقان مختلفا الأنواع يثبتان إعادة الاستخدام دون تحويلات.",
          ],
          en: [
            "Precise constraints: none on T itself, comparison constraint on TKey only.",
            "Empty source throws InvalidOperationException with a clear message, never a silent null.",
            "Two differently-typed applications prove reuse without casts.",
          ],
        },
        hint: {
          ar: "تتبع أفضل عنصر وأفضل مفتاح معًا لتجنب استدعاء دالة المفتاح مرتين لكل عنصر.",
          en: "Track best item and best key together to avoid calling the key function twice per item.",
        },
        solution: {
          language: "csharp",
          code: `static T MaxBy<T, TKey>(IEnumerable<T> source, Func<T, TKey> key)
    where TKey : IComparable<TKey>
{
    using var e = source.GetEnumerator();
    if (!e.MoveNext())
        throw new InvalidOperationException("Source is empty");
    var best = e.Current;
    var bestKey = key(best);
    while (e.MoveNext())
    {
        var k = key(e.Current);
        if (k.CompareTo(bestKey) > 0) { best = e.Current; bestKey = k; }
    }
    return best;
}

var products = new[] { ("Mouse", 25m), ("Keyboard", 80m), ("Monitor", 300m) };
Console.WriteLine(MaxBy(products, p => p.Item2).Item1);        // Monitor
Console.WriteLine(MaxBy(new[] { "a", "sanad", "cs" }, s => s.Length)); // sanad`,
          explanation: {
            ar: "قيد واحد بقدر الحاجة ودالة مفتاح من المستدعي؛ خوارزمية واحدة آمنة الأنواع لمنتجات وسلاسل وأي نوع آخر.",
            en: "One constraint as needed and a caller-supplied key function; one type-safe algorithm for products, strings, and anything else.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حدث طلب مع إلغاء اشتراك مُختبَر",
          en: "Exercise 2: an order event with tested unsubscription",
        },
        prompt: {
          ar: "ابنِ صنف `OrderProcessor` يطلق `event EventHandler<OrderEventArgs>` عند إتمام طلب، واشترك بمعالجين (تسجيل وإشعار)، ثم ألغِ اشتراك الإشعار وأثبت بالخرج أنه صمت بينما التسجيل مستمر، واشرح لماذا لا يستطيع كود خارجي إطلاق الحدث.",
          en: "Build an OrderProcessor class raising event EventHandler<OrderEventArgs> when an order completes, subscribe two handlers (logging and notification), then unsubscribe the notification handler and prove by output it went silent while logging continues, explaining why outside code cannot raise the event.",
        },
        requirements: {
          ar: [
            "وسائط حدث `record` تحمل معرف الطلب والمبلغ، والإطلاق بنسخ المفوَّض وفحص العدم.",
            "معالجان مشتركان، وإلغاء واحد منهما بنفس مرجع المعالج.",
            "شرح في تعليق: `event` تمنح الخارج الاشتراك فقط، والإطلاق حق الناشر وحده.",
          ],
          en: [
            "Event args record carrying order id and amount, raised by copying the delegate and null-checking.",
            "Two subscribed handlers, one unsubscribed with the same handler reference.",
            "Comment explaining: event grants outsiders subscription only; raising is the publisher's right alone.",
          ],
        },
        hint: {
          ar: "خزّن المعالج في متغير لتستطيع إلغاءه؛ لامبدا مجهولة عند الاشتراك لا يمكن إلغاؤها لاحقًا.",
          en: "Store the handler in a variable so you can unsubscribe it; an anonymous lambda at subscription cannot be removed later.",
        },
        solution: {
          language: "csharp",
          code: `public sealed record OrderEventArgs(int OrderId, decimal Amount);

public sealed class OrderProcessor
{
    // Outside code can subscribe/unsubscribe ONLY; raising is ours alone.
    public event EventHandler<OrderEventArgs>? OrderCompleted;

    public void Complete(int orderId, decimal amount)
    {
        var handler = OrderCompleted;
        handler?.Invoke(this, new OrderEventArgs(orderId, amount));
    }
}

var processor = new OrderProcessor();
EventHandler<OrderEventArgs> log = (_, e) =>
    Console.WriteLine($"[log] order {e.OrderId}: {e.Amount:0.00}");
EventHandler<OrderEventArgs> notify = (_, e) =>
    Console.WriteLine($"[notify] order {e.OrderId} done");
processor.OrderCompleted += log;
processor.OrderCompleted += notify;
processor.Complete(1, 100m);     // both handlers run
processor.OrderCompleted -= notify;
processor.Complete(2, 200m);     // only logging remains`,
          explanation: {
            ar: "حدث منضبط بمعالجين وعمر اشتراك مُدار صراحة؛ الإلغاء أسكت الإشعار دون لمس التسجيل أو الناشر.",
            en: "A disciplined event with two handlers and explicitly managed subscription lifetime; unsubscribing silenced notification without touching logging or the publisher.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Generics` إعادة استخدام بأمان أنواع وأداء متخصص، والقيود عقد دقيق بقدر الحاجة فقط.",
      "`Func` و`Action` ولامبدا تجعل السلوك قيمة تمرر وتركّب، وهي أساس `LINQ`.",
      "الالتقاط بالمرجع يطيل عمر المتغيرات ويرى قيمتها الحالية؛ انتبه للحلقات والتأجيل.",
      "`event` اشتراك للخارج وإطلاق للناشر فقط، بنمط `EventHandler<T>` وإطلاق آمن بنسخ وفحص.",
      "من اشترك يلغي اشتراكه؛ ناشر طويل العمر مع اشتراك منسي تسرب وأشباح.",
    ],
    takeawaysEn: [
      "Generics give reuse with type safety and specialized performance; constraints are a precise contract, only as needed.",
      "Func, Action, and lambdas make behavior a passable, composable value, the foundation of LINQ.",
      "Capture by reference extends variable lifetimes and sees current values; mind loops and deferral.",
      "event means subscription for outsiders and raising for the publisher only, via EventHandler<T> and safe copy-and-check raising.",
      "Whoever subscribes unsubscribes; a long-lived publisher with a forgotten subscription means leaks and ghosts.",
    ],
    glossary: [
      {
        term: "Generics",
        definition: {
          ar: "أنواع وطرق بمعلمات نوع `T` تكتب مرة وتتخصص لكل نوع فعلي بأمان ترجمي وأداء بلا تغليف.",
          en: "Types and methods with type parameters T written once and specialized per actual type with compile-time safety and no boxing.",
        },
      },
      {
        term: "Constraint",
        definition: {
          ar: "شرط `where` على معلمة النوع يعلن ما تحتاجه منها: واجهة أو صنف أو قيمة أو منشئ.",
          en: "A where condition on a type parameter declaring what you need from it: interface, class, value, or constructor.",
        },
      },
      {
        term: "Delegate",
        definition: {
          ar: "نوع يمثل توقيع دالة، يحمل دالة أو سلسلة دوال تُستدعى كوحدة؛ جاهزاته `Func` و`Action`.",
          en: "A type representing a method signature, holding a method or chain invoked as a unit; ready-mades are Func and Action.",
        },
      },
      {
        term: "Closure capture",
        definition: {
          ar: "التقاط لامبدا متغيرات محيطها بالمرجع وإطالة عمرها داخل كائن مخفي، فترى قيمتها الحالية.",
          en: "A lambda capturing surrounding variables by reference and extending their lifetime in a hidden object, seeing current values.",
        },
      },
      {
        term: "Event",
        definition: {
          ar: "مفوَّض منضبط: اشتراك وإلغاء للخارج، وإطلاق للناشر وحده، بنمط `EventHandler<TEventArgs>`.",
          en: "A disciplined delegate: subscribe/unsubscribe for outsiders, raising for the publisher alone, via EventHandler<TEventArgs>.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-generics-delegates-events-demo.js
// Simulates generics (one algorithm, many types), Func/Action lambdas
// with closure capture, and disciplined events with unsubscription.

// Generic algorithm: works for any comparable key.
function maxBy(source, key) {
  if (source.length === 0) throw new Error("Source is empty");
  let best = source[0], bestKey = key(best);
  for (const item of source.slice(1)) {
    const k = key(item);
    if (k > bestKey) { best = item; bestKey = k; }
  }
  return best;
}
const products = [["Mouse", 25], ["Keyboard", 80], ["Monitor", 300]];
console.log("priciest:", maxBy(products, (p) => p[1])[0]);
console.log("longest:", maxBy(["a", "sanad", "cs"], (s) => s.length));

// Func predicate + closure capture by reference.
function filter(source, predicate) {
  const out = [];
  for (const item of source) if (predicate(item)) out.push(item);
  return out;
}
console.log("passed:", filter([55, 72, 91, 64, 88], (s) => s >= 60).join(","));
let threshold = 60;
const isHigh = (s) => s >= threshold; // captures the variable
threshold = 90;
console.log("isHigh(72) after threshold=90:", isHigh(72));

// Event: subscribe/unsubscribe outside, raise only inside publisher.
class Inventory {
  constructor() { this.handlers = []; }
  subscribe(h) { this.handlers.push(h); }
  unsubscribe(h) { this.handlers = this.handlers.filter((x) => x !== h); }
  sell(sku, remaining) {
    console.log("sold", sku, "remaining", remaining);
    if (remaining <= 2) {
      for (const h of [...this.handlers]) h({ sku, remaining });
    }
  }
}
const inventory = new Inventory();
const alert = (e) => console.log("ALERT:", e.sku, "down to", e.remaining);
inventory.subscribe(alert);
inventory.sell("KB-1", 2);
inventory.unsubscribe(alert); // lifetime ends: no leak, no ghosts
inventory.sell("KB-1", 1);
console.log("handlers after unsubscribe:", inventory.handlers.length);`,
    quiz: [
      {
        questionAr:
          "طريقة `Max<T>` تحتاج فقط مقارنة العناصر. ما القيد الصحيح ولماذا؟",
        questionEn:
          "A Max<T> method needs only to compare items. Correct constraint and why?",
        optionsAr: [
          "`where T : class, new()` لأمان إضافي",
          "`where T : IComparable<T>`؛ بقدر الحاجة تمامًا فيقبل كل قابل للمقارنة",
          "بلا قيود واستخدم تحويلًا لـ`IComparable` وقت التشغيل",
          "`where T : struct` لأن الأعداد قيم",
        ],
        optionsEn: [
          "where T : class, new() for extra safety",
          "where T : IComparable<T>; exactly as needed, accepting every comparable type",
          "No constraints and cast to IComparable at runtime",
          "where T : struct because numbers are values",
        ],
        answer: 1,
        explanationAr:
          "القيد عقد الحاجة: المقارنة فقط، فلا نغلق الباب على أنواع مرجعية قابلة للمقارنة ولا نلجأ لتحويلات خطرة.",
        explanationEn:
          "The constraint is the need contract: comparison only, so we neither close the door on comparable reference types nor resort to risky casts.",
      },
      {
        questionAr:
          "أنشأت لامبدا تلتقط `threshold=60` ثم غيّرت المتغير إلى `90` قبل استدعائها على `72`. النتيجة ولماذا؟",
        questionEn:
          "You created a lambda capturing threshold=60 then changed the variable to 90 before calling it on 72. Result and why?",
        optionsAr: [
          "`true`؛ اللامبدا لقطت قيمة `60` عند الإنشاء",
          "خطأ ترجمة؛ لا يجوز تغيير متغير ملتقط",
          "`false`؛ الالتقاط بالمرجع فيرى القيمة الحالية `90`",
          "`true` فقط داخل نفس الدالة",
        ],
        optionsEn: [
          "true; the lambda snapshotted 60 at creation",
          "Compile error; captured variables cannot change",
          "false; capture is by reference so it sees current value 90",
          "true only inside the same method",
        ],
        answer: 2,
        explanationAr:
          "الالتقاط يطيل عمر المتغير نفسه داخل كائن مخفي، فأي تغيير لاحق يظهر عند تنفيذ اللامبدا.",
        explanationEn:
          "Capture extends the variable itself inside a hidden object, so any later change shows when the lambda executes.",
      },
      {
        questionAr:
          "شاشة اشتركت في حدث خدمة ثابتة طويلة العمر ولم تلغِ الاشتراك عند إغلاقها، فتكررت المعالجات مع كل فتح. التشخيص؟",
        questionEn:
          "A screen subscribed to a long-lived static service event and never unsubscribed on close, so handlers duplicated each opening. Diagnosis?",
        optionsAr: [
          "جامع القمامة معطّل؛ أعد تشغيل التطبيق",
          "الحدث يحتاج `sealed`",
          "المشكلة في `EventHandler` نفسه؛ استبدله بحقل مفوَّض عام",
          "تسرب اشتراك: الناشر يبقي الشاشات حية؛ ألغِ الاشتراك عند الإغلاق أو `Dispose`",
        ],
        optionsEn: [
          "The garbage collector is broken; restart the app",
          "The event needs sealed",
          "EventHandler itself is the problem; replace with a public delegate field",
          "Subscription leak: the publisher keeps screens alive; unsubscribe on close or Dispose",
        ],
        answer: 3,
        explanationAr:
          "مرجع الناشر للمعالج يمنع تحرير المشترك، فتتراكم نسخ شبحية؛ إلغاء الاشتراك جزء من عمر المشترك.",
        explanationEn:
          "The publisher's handler reference prevents freeing the subscriber, accumulating ghost copies; unsubscribing is part of subscriber lifetime.",
      },
      {
        questionAr:
          "لماذا لا يستطيع كود خارجي إطلاق حدث `public event EventHandler? Changed;` أو مسح مشتركيه؟",
        questionEn:
          "Why can outside code not raise public event EventHandler? Changed; or clear its subscribers?",
        optionsAr: [
          "كلمة `event` تمنح الخارج الاشتراك وإلغاءه فقط، وتحفظ الإطلاق والقائمة للناشر",
          "لأنه `private` ضمنيًا",
          "لأن `EventHandler` نوع خاص بالمكتبة",
          "يستطيع لكن بتحويل نوع فقط",
        ],
        optionsEn: [
          "The event keyword grants outsiders subscribe/unsubscribe only, reserving raising and the list to the publisher",
          "Because it is implicitly private",
          "Because EventHandler is a library-internal type",
          "It can, but only via a cast",
        ],
        answer: 0,
        explanationAr:
          "انضباط الحدث هو فرقه عن حقل مفوَّض عام مكشوف يستطيع أي كود إطلاقه أو استبداله.",
        explanationEn:
          "Event discipline is its difference from an exposed public delegate field any code could raise or replace.",
      },
    ],
  },
  {
    slug: "csharp-linq-deep-dive",
    titleAr:
      "تعمق `LINQ` في `C#`: صياغتا الطرق والاستعلام، والتنفيذ المؤجل، و`IEnumerable` مقابل `IQueryable`، و`GroupBy` و`Join`، وأخطاء أداء منها `N+1`",
    titleEn:
      "LINQ deep dive in C#: method and query syntax, deferred execution, IEnumerable versus IQueryable, GroupBy and Join, and performance pitfalls including N+1",
    summaryAr:
      "`LINQ` يحوّل الاستعلام عن البيانات إلى شيفرة مقروءة مأمونة الأنواع: تصفية وتحويل وترتيب وتجميع وربط بسلسلة طرق أو صياغة استعلام تشبه `SQL`. لكن سهولته تخفي ثلاث حقائق حاسمة: التنفيذ المؤجل (`Deferred Execution`) يعني أن الاستعلام وصف لا نتيجة حتى تعدّده، والفرق بين `IEnumerable` الذي ينفذ في الذاكرة و`IQueryable` الذي يترجم تعبيرك إلى `SQL` عند مزود مثل `EF Core`، وأخطاء أداء صامتة مثل التعداد المتكرر واستعلام `N+1` الذي يحوّل صفحة واحدة إلى مئات الاستعلامات. نتقن `Where` و`Select` و`GroupBy` و`Join` و`OrderBy`، ونقرأ الاستعلام كخطة تنفيذ لا كسحر، ونقيس قبل أن نحسّن.",
    summaryEn:
      "LINQ turns querying data into readable type-safe code: filtering, transforming, ordering, grouping, and joining via method chains or SQL-like query syntax. But its ease hides three decisive truths: deferred execution means a query is a description, not a result, until enumerated; the difference between IEnumerable executing in memory and IQueryable translating your expression to SQL at a provider such as EF Core; and silent performance pitfalls like repeated enumeration and the N+1 query turning one page into hundreds of queries. We master Where, Select, GroupBy, Join, and OrderBy, reading a query as an execution plan, not magic, and measuring before optimizing.",
    duration: "80 دقيقة",
    source: "https://learn.microsoft.com/en-us/dotnet/csharp/linq/",
    prerequisitesAr: [
      "الدرس السابق: `Func` ولامبدا والالتقاط، لأن كل عملية `LINQ` تأخذ لامبدا تقريبًا.",
      "التعامل مع `List<T>` وحلقة `foreach` وفكرة التعداد (`Enumeration`) عنصرًا عنصرًا.",
      "لمحة عن قواعد البيانات و`SQL` مفيدة لقسم `IQueryable` و`N+1`، لكنها ليست شرطًا صارمًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: Func, lambdas, and capture, because nearly every LINQ operator takes a lambda.",
      "Working with List<T>, foreach, and enumerating element by element.",
      "A glimpse of databases and SQL helps for IQueryable and N+1, but is not a strict requirement.",
    ],
    objectivesAr: [
      "كتابة استعلامات بصياغة الطرق (`Method Syntax`) وصياغة الاستعلام (`Query Syntax`) واختيار الأوضح لكل حالة.",
      "شرح التنفيذ المؤجل والتنبؤ بمتى يعمل الاستعلام فعلًا وكم مرة، ومتى تجسّده بـ`ToList`.",
      "التمييز بين `IEnumerable` و`IQueryable` وتبعات ترجمة التعبير إلى `SQL` أو تنفيذه في الذاكرة.",
      "استخدام `GroupBy` و`Join` و`SelectMany` لبناء تقارير مجمعة ومرتبطة دون حلقات يدوية متداخلة.",
      "تشخيص التعداد المتكرر واستعلام `N+1` وإصلاحهما بالتجسيد المبكر والتحميل المسبق (`Include`) أو إسقاط واحد.",
    ],
    objectivesEn: [
      "Write queries in method syntax and query syntax, choosing the clearer for each case.",
      "Explain deferred execution and predict when a query actually runs and how many times, and when to materialize with ToList.",
      "Distinguish IEnumerable from IQueryable and the consequences of translating to SQL versus executing in memory.",
      "Use GroupBy, Join, and SelectMany to build grouped, joined reports without manual nested loops.",
      "Diagnose repeated enumeration and N+1 queries, fixing them with early materialization, eager loading (Include), or a single projection.",
    ],
    explanationAr: [
      "`LINQ` طبقة طرق امتداد (`Extension Methods`) على `IEnumerable<T>` تصف تحويلات متسلسلة: `Where` تصفي بشرط، و`Select` تحوّل كل عنصر، و`OrderBy` ترتب، و`Take` تقتطع، وكلها تأخذ لامبدا من الدرس السابق. صياغة الطرق سلسلة استدعاءات، وصياغة الاستعلام (`from ... where ... select`) تُترجم ترجميًا إلى السلسلة نفسها، فالفرق قراءة لا قدرة إلا عمليات بلا مقابل استعلامي مثل `Count` و`Take`. اختر صياغة الاستعلام حين يكثر الربط والتجميع والمتغيرات الوسيطة (`let`)، وصياغة الطرق للسلاسل القصيرة والعمليات الطرفية، ولا تخلط بلا سبب في استعلام واحد. الأهم أن تقرأ السلسلة كخط إنتاج: كل مرحلة تستقبل تسلسلًا وتصدر تسلسلًا، حتى عملية طرفية مثل `ToList` أو `Count` أو `First` تسحب النتيجة فعليًا.",
      "التنفيذ المؤجل قلب `LINQ` ومصدر أكثر مفاجآته: بناء الاستعلام لا ينفذ شيئًا؛ التنفيذ يحدث عند التعداد — `foreach` أو `ToList` أو `Count` — ويتكرر كاملًا مع كل تعداد جديد. فإذا عدّلت المصدر بين بناء الاستعلام وتعداده رأيت البيانات الجديدة، وإذا عدّدت استعلامًا مكلفًا ثلاث مرات دفعت كلفته ثلاثًا، وإذا كان المصدر استعلام قاعدة بيانات أطلقت ثلاث جولات شبكية. التجسيد (`Materialization`) بـ`ToList()` أو `ToArray()` يثبّت لقطة في الذاكرة مرة واحدة، وهو الصواب حين تعيد الاستخدام أو تحتاج ثباتًا، والخطأ حين تجسّد مبكرًا فتسحب كل البيانات ثم تصفي في الذاكرة. بعض العمليات فورية بطبيعتها (`Count` و`Any` و`First` و`Sum`) وبعضها مؤجل، و`Any` تتوقف عند أول تطابق بينما `Count() > 0` تعدّ الكل، فرق أداء بسيط الصياغة عميق الأثر على مصادر كبيرة.",
      "الفرق بين `IEnumerable<T>` و`IQueryable<T>` فرق مكان تنفيذ: الأول لامبدا مندوب ينفذ في ذاكرة عمليتك على عناصر موجودة، والثاني شجرة تعبير (`Expression Tree`) يفحصها مزود مثل `EF Core` ويترجمها إلى `SQL` ينفذ في قاعدة البيانات قرب البيانات. لذلك شرط على `IQueryable` قد يترجم لعمود مفهرس فيرجع صفوفًا قليلة، بينما تحويله مبكرًا إلى `IEnumerable` يسحب الجدول كله لذاكرتك ثم يصفي. وبالمقابل ليس كل تعبير `C#` قابلًا للترجمة: استدعاء دالة خاصة داخل `Where` على `IQueryable` قد يرمي استثناء ترجمة أو يقيّم في الذاكرة بصمت حسب المزود والإصدار. القاعدة: ابقَ على `IQueryable` حتى تضيّق البيانات وتسقط ما تحتاجه فقط (`Select`)، ثم جسّد مرة واحدة، وراجع `SQL` المولّد في التطوير كما تراجع أي شيفرة إنتاجية.",
      "التجميع والربط يكملان صندوق الأدوات: `GroupBy` يجمع بمفتاح فينتج مجموعات بمفتاح وعناصر تطبق عليها مجمعات (`Count` و`Sum` و`Average`)، و`Join` يربط تسلسلين بمفاتيح متطابقة كربط `SQL` داخلي، و`GroupJoin` مع `DefaultIfEmpty` يحاكي الربط الأيسر، و`SelectMany` يفلطح تسلسلات متداخلة — طلبات وعناصرها — في تسلسل واحد. أخطاء الأداء الشهيرة: تعداد متكرر لاستعلام مؤجل، وتجسيد مبكر يسحب كل شيء، وفرز أو تجميع على بيانات ضخمة في الذاكرة كان يجب دفعه لقاعدة البيانات، والأشهر `N+1`: استعلام يجلب `N` طلبًا ثم استعلام إضافي لكل طلب لجلب عميله، فيتحول عرض صفحة إلى مئات الجولات. علاج `N+1` تحميل مسبق (`Include` في `EF Core`) أو إسقاط واحد (`Select`) يجلب الحقول المطلوبة بضربة واحدة، وقياس بعدد الاستعلامات لا بالإحساس.",
    ],
    explanationEn: [
      "LINQ is a layer of extension methods on IEnumerable<T> describing chained transformations: Where filters by condition, Select transforms each item, OrderBy sorts, Take slices, all taking lambdas from the previous lesson. Method syntax is a call chain; query syntax (from ... where ... select) compiles to the same chain, so the difference is readability, not power, except operators with no query counterpart such as Count and Take. Choose query syntax when joins, grouping, and intermediate variables (let) abound, method syntax for short chains and terminal operators, and do not mix without reason in one query. Most importantly read the chain as a production line: each stage receives a sequence and emits a sequence, until a terminal operator such as ToList, Count, or First actually pulls the result.",
      "Deferred execution is LINQ's heart and source of most surprises: building a query executes nothing; execution happens at enumeration—foreach, ToList, or Count—and repeats fully with each new enumeration. Modify the source between building and enumerating and you see new data; enumerate an expensive query three times and you pay three times; if the source is a database query you launch three network round trips. Materializing with ToList() or ToArray() fixes a snapshot in memory once, right when you reuse or need stability, wrong when you materialize early pulling all data then filtering in memory. Some operators are immediate by nature (Count, Any, First, Sum) and some deferred, and Any stops at the first match while Count() > 0 counts everything, a small-syntax, deep-impact difference on large sources.",
      "The IEnumerable<T> versus IQueryable<T> difference is execution place: the former is a delegate lambda executing in your process memory on existing items, the latter an expression tree a provider such as EF Core inspects and translates to SQL executing in the database near the data. So a condition on IQueryable may translate to an indexed column returning few rows, while converting early to IEnumerable pulls the whole table into memory then filters. Conversely not every C# expression is translatable: calling a custom method inside Where on IQueryable may throw a translation exception or silently evaluate in memory depending on provider and version. The rule: stay on IQueryable until you narrow data and project only what you need (Select), then materialize once, and review generated SQL in development like any production code.",
      "Grouping and joining complete the toolbox: GroupBy groups by a key producing groups with key and items for aggregates (Count, Sum, Average), Join links two sequences on matching keys like a SQL inner join, GroupJoin with DefaultIfEmpty emulates a left join, and SelectMany flattens nested sequences—orders and their items—into one. Famous performance pitfalls: repeated enumeration of a deferred query, early materialization pulling everything, sorting or grouping huge data in memory that should be pushed to the database, and most famous N+1: one query fetching N orders then an extra query per order for its customer, turning a page view into hundreds of round trips. The N+1 cure is eager loading (Include in EF Core) or a single projection (Select) fetching needed fields in one strike, measured by query count, not feeling.",
    ],
    sections: [
      {
        title: {
          ar: "صياغتان لاستعلام واحد وتنفيذ مؤجل بيدك",
          en: "Two syntaxes for one query and deferred execution in your hands",
        },
        paragraphs: {
          ar: [
            "لنستعلم عن منتجات متاحة مرتبة بالسعر بصياغتي الطرق والاستعلام معًا، ونثبت أنهما النتيجة نفسها، ثم نرى التنفيذ المؤجل عيانًا: نبني الاستعلام، نضيف منتجًا للمصدر، ثم نعدّد فيظهر المنتج الجديد لأن الاستعلام وصف يعاد تنفيذه عند التعداد لا لقطة لحظة البناء. من يفهم هذا لا يفاجأ بتغير نتائج ولا يدفع كلفة تعدادات متكررة دون قصد، ويعرف متى يجسّد بـ`ToList` ليثبّت لقطة ويدفع مرة واحدة.",
            "لاحظ العمليات الطرفية: `Count` و`Any` و`FirstOrDefault` تنفذ فورًا وتسحب بقدر حاجتها؛ `Any` تتوقف عند أول تطابق فهي فحص وجود رخيص، و`First` ترمي إن فرغ التسلسل بينما `FirstOrDefault` ترجع افتراضيًا يجب فحصه. و`Single` تعد بتفرد العنصر وترمي إن تعدد، وهي توثيق افتراض في الشيفرة لا مجرد جلب. اختيار العملية الطرفية الدقيقة جزء من صحة الاستعلام لا ذوقه.",
          ],
          en: [
            "Let us query available products ordered by price in both method and query syntax, proving identical results, then see deferred execution concretely: build the query, add a product to the source, then enumerate and the new product appears because a query is a description re-executed at enumeration, not a build-time snapshot. Whoever understands this is never surprised by changing results, never pays repeated enumeration costs unintentionally, and knows when to materialize with ToList to fix a snapshot and pay once.",
            "Note terminal operators: Count, Any, and FirstOrDefault execute immediately pulling as needed; Any stops at the first match making it a cheap existence check, and First throws on empty while FirstOrDefault returns a default you must check. Single promises uniqueness and throws if many, documenting an assumption in code, not merely fetching. Choosing the precise terminal operator is part of query correctness, not taste.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed record Product(string Name, decimal Price, bool InStock);

var products = new List<Product>
{
    new("Mouse", 25m, true), new("Keyboard", 80m, true),
    new("Monitor", 300m, false), new("Cable", 10m, true),
};

// Method syntax
var cheapMethod = products
    .Where(p => p.InStock && p.Price < 100m)
    .OrderBy(p => p.Price)
    .Select(p => p.Name);

// Query syntax: compiles to the same chain
var cheapQuery =
    from p in products
    where p.InStock && p.Price < 100m
    orderby p.Price
    select p.Name;

Console.WriteLine(string.Join(",", cheapMethod)); // Cable,Mouse,Keyboard

// Deferred: source changes AFTER building are seen at enumeration.
products.Add(new Product("Adapter", 5m, true));
Console.WriteLine(string.Join(",", cheapQuery));  // Adapter,Cable,Mouse,Keyboard

var snapshot = cheapMethod.ToList();  // materialize once, fixed now
products.Add(new Product("Hub", 15m, true));
Console.WriteLine(snapshot.Count);    // 4, unchanged by later adds`,
          explanation: {
            ar: "الصياغتان سلسلة واحدة، والاستعلام المؤجل رأى الإضافة، واللقطة المجسّدة ثبتت؛ ثلاث حقائق تحكم كل استخدام `LINQ`.",
            en: "Both syntaxes are one chain, the deferred query saw the addition, and the materialized snapshot stayed fixed; three truths governing all LINQ use.",
          },
          expectedOutput:
            "Cable,Mouse,Keyboard, then Adapter,Cable,Mouse,Keyboard, then 4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعداد الاستعلام المؤجل مرتين يدفع مرتين",
            en: "Warning: enumerating a deferred query twice pays twice",
          },
          body: {
            ar: "`query.Count()` ثم `foreach` على الاستعلام نفسه تنفيذان كاملان، وقد يكونان جولتي قاعدة بيانات. جسّد بـ`ToList` مرة إن أعدت الاستخدام.",
            en: "query.Count() then foreach over the same query are two full executions, possibly two database round trips. Materialize with ToList once if reusing.",
          },
        },
      },
      {
        title: {
          ar: "تجميع وربط: تقارير بلا حلقات متداخلة",
          en: "Grouping and joining: reports without nested loops",
        },
        paragraphs: {
          ar: [
            "تقرير مبيعات حسب الفئة وربط طلبات بعملائها مهام يومية كانت تُكتب بحلقات وقواميس يدوية عرضة للأخطاء. `GroupBy` يجمع بمفتاح ثم تطبق مجمعات على كل مجموعة في إسقاط واحد مقروء، و`Join` يربط بمفاتيح معلنة صراحة فيقرأ كنية عمل لا كميكانيكا فهارس. صياغة الاستعلام تتألق هنا خاصة مع `join` و`group ... into` ومتغيرات وسيطة، بينما تبقى صياغة الطرق أوضح للمجمعات الطرفية؛ اختر لكل استعلام ما يقرأ كجملة عمل.",
            "انتبه لترتيب العمليات وأثره: صفِّ قبل التجميع لتقليل العمل، ورتّب بعد التجميع على الناتج لا قبله بلا سبب، واعلم أن `GroupBy` على مصدر ضخم في الذاكرة يبني مجموعات كاملة بينما دفعه لقاعدة البيانات عبر `IQueryable` يجمع قرب البيانات. و`SelectMany` صديقك لتفلطح عناصر الطلبات قبل تجميعها حسب المنتج، بدل حلقة داخل حلقة تخفي النية وتضاعف فرص الخطأ.",
          ],
          en: [
            "A sales-by-category report and joining orders to customers are daily tasks once written with manual loops and dictionaries prone to error. GroupBy groups by key then aggregates apply per group in one readable projection, and Join links on explicitly declared keys reading as business intent, not index mechanics. Query syntax shines here especially with join, group ... into, and intermediate variables, while method syntax stays clearer for terminal aggregates; choose per query whatever reads as a business sentence.",
            "Mind operator order and effect: filter before grouping to reduce work, sort after grouping on the result not before without reason, and know GroupBy on a huge in-memory source builds full groups while pushing it to the database via IQueryable aggregates near the data. SelectMany is your friend flattening order items before grouping by product, instead of a loop inside a loop hiding intent and multiplying error chances.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed record Sale(string Category, decimal Amount);
public sealed record Customer(int Id, string Name);
public sealed record Order(int Id, int CustomerId, decimal Total);

var sales = new List<Sale>
{
    new("Books", 40m), new("Games", 120m),
    new("Books", 60m), new("Games", 30m),
};
var byCategory = sales
    .GroupBy(s => s.Category)
    .Select(g => new { Category = g.Key, Total = g.Sum(s => s.Amount),
                       Count = g.Count() })
    .OrderByDescending(r => r.Total);
foreach (var row in byCategory)
    Console.WriteLine($"{row.Category}: {row.Total:0} ({row.Count})");

var customers = new List<Customer> { new(1, "Layla"), new(2, "Omar") };
var orders = new List<Order> { new(10, 1, 250m), new(11, 2, 90m) };
var joined = orders.Join(customers,
    o => o.CustomerId, c => c.Id,
    (o, c) => $"{c.Name} order {o.Id}: {o.Total:0}");
Console.WriteLine(string.Join(" | ", joined));`,
          explanation: {
            ar: "تجميع بمجمعات وربط بمفاتيح معلنة في إسقاطات مقروءة؛ لا قواميس يدوية ولا حلقات متداخلة تخفي نية التقرير.",
            en: "Grouping with aggregates and joining on declared keys in readable projections; no manual dictionaries or nested loops hiding report intent.",
          },
          expectedOutput:
            "Games: 150 (2), Books: 100 (2), then Layla order 10: 250 | Omar order 11: 90",
        },
        table: {
          title: {
            ar: "جدول قرار: `IEnumerable` أم `IQueryable` ومتى أجسّد؟",
            en: "Decision table: IEnumerable or IQueryable, and when to materialize?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "أين ينفذ", "السبب"],
            en: ["Situation", "Choice", "Where it executes", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تصفية جدول قاعدة بيانات كبير",
                "`IQueryable` حتى النهاية",
                "`SQL` في قاعدة البيانات",
                "التصفية قرب البيانات بفهارسها",
              ],
              cellsEn: [
                "Filtering a large database table",
                "IQueryable to the end",
                "SQL in the database",
                "Filtering near data with its indexes",
              ],
            },
            {
              cellsAr: [
                "بيانات موجودة أصلًا في الذاكرة",
                "`IEnumerable`",
                "عملية التطبيق",
                "لا مزود ترجمة ولا حاجة له",
              ],
              cellsEn: [
                "Data already in memory",
                "IEnumerable",
                "Application process",
                "No translation provider, none needed",
              ],
            },
            {
              cellsAr: [
                "نتيجة ستعاد قراءتها مرات",
                "`ToList()` مرة واحدة",
                "لقطة في الذاكرة",
                "دفع واحد وثبات ضد تغير المصدر",
              ],
              cellsEn: [
                "Result read repeatedly",
                "ToList() once",
                "Snapshot in memory",
                "Pay once, stable against source changes",
              ],
            },
            {
              cellsAr: [
                "فحص وجود فقط",
                "`Any()` لا `Count() > 0`",
                "يتوقف عند أول تطابق",
                "لا عدّ كامل لمعرفة الوجود",
              ],
              cellsEn: [
                "Existence check only",
                "Any(), not Count() > 0",
                "Stops at first match",
                "No full counting to know existence",
              ],
            },
            {
              cellsAr: [
                "حقول قليلة من كيان كبير",
                "`Select` إسقاط قبل التجسيد",
                "أعمدة مطلوبة فقط",
                "لا سحب أعمدة وعلاقات لا تحتاجها",
              ],
              cellsEn: [
                "Few fields from a large entity",
                "Select projection before materializing",
                "Only needed columns",
                "No pulling unneeded columns and relations",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع `SQL` المولّد كما تراجع شيفرتك",
            en: "Tip: review generated SQL like your own code",
          },
          body: {
            ar: "فعّل تسجيل `EF Core` في التطوير واقرأ الاستعلامات وعددها؛ `LINQ` مقروء لا يعني `SQL` كفؤًا تلقائيًا.",
            en: "Enable EF Core logging in development and read queries and their count; readable LINQ does not automatically mean efficient SQL.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص `N+1` وإصلاحه بإسقاط واحد",
          en: "Diagnosing N+1 and fixing it with a single projection",
        },
        paragraphs: {
          ar: [
            "سيناريو الإنتاج الكلاسيكي: صفحة تعرض مئة طلب مع اسم عميل كل طلب، فتجلب الطلبات باستعلام، ثم عند عرض كل طلب يطلق التحميل الكسول (`Lazy Loading`) أو حلقة يدوية استعلام عميل منفصلًا، فيصبح المجموع مئة وواحد استعلامًا وبطئًا يتفاقم مع النمو. العلامة التشخيصية عدد استعلامات يتناسب مع عدد الصفوف، ويظهر في سجل `EF Core` أو أداة قياس (`Profiler`) لا في شيفرة `LINQ` المقروءة نفسها. من لا يقيس عدد الاستعلامات لن يرى المشكلة حتى يشكو المستخدمون.",
            "العلاج بحسب الحاجة: `Include` لتحميل العلاقة مسبقًا مع الكيانات إن احتجت الكيانات كاملة، أو إسقاط `Select` واحد يجلب حقول العرض فقط بضربة `JOIN` واحدة وهو غالبًا الأكفأ للقراءة، أو تجميع معرفات وجلب دفعة واحدة. المثال التالي يحاكي العدّ في الذاكرة: حلقة بحث لكل طلب مقابل قاموس يبنى مرة أو ربط واحد، والفرق في عدد العمليات هو الدرس. القاعدة الذهبية: استعلاماتك يجب أن يكون عددها ثابتًا لا دالة في عدد الصفوف.",
          ],
          en: [
            "The classic production scenario: a page shows a hundred orders with each customer's name, fetching orders in one query, then lazy loading or a manual loop fires a separate customer query per order, totaling a hundred and one queries and slowness worsening with growth. The diagnostic sign is query count proportional to row count, visible in EF Core logs or a profiler, not in the readable LINQ itself. Whoever does not measure query count will not see the problem until users complain.",
            "The cure by need: Include to eager-load the relation with entities if you need full entities, or a single Select projection fetching display fields in one JOIN strike, usually most efficient for reading, or batching ids in one fetch. The example simulates counting in memory: a lookup loop per order versus a dictionary built once or one join, and the operation-count difference is the lesson. The golden rule: your query count must be constant, not a function of row count.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `public sealed record Customer(int Id, string Name);
public sealed record Order(int Id, int CustomerId);

var customers = Enumerable.Range(1, 100)
    .Select(i => new Customer(i, $"Customer{i}")).ToList();
var orders = Enumerable.Range(1, 100)
    .Select(i => new Order(i, i)).ToList();

// N+1 simulation: one "query" (scan) per order.
var lookups = 0;
foreach (var order in orders)
{
    lookups++;
    _ = customers.First(c => c.Id == order.CustomerId);
}
Console.WriteLine($"N+1 lookups: {lookups}");        // 100

// Fix: one join / one projection, constant work.
var rows = orders.Join(customers,
    o => o.CustomerId, c => c.Id,
    (o, c) => new { o.Id, CustomerName = c.Name }).ToList();
Console.WriteLine($"joined rows: {rows.Count}, first: {rows[0].CustomerName}");
// In EF Core the same fix is: db.Orders
//   .Select(o => new { o.Id, CustomerName = o.Customer.Name }).ToList()
// or db.Orders.Include(o => o.Customer) when full entities are needed.`,
          explanation: {
            ar: "مئة بحث منفصل مقابل ربط واحد ثابت الكلفة؛ في `EF Core` العلاج نفسه إسقاط `Select` أو `Include` وقياس عدد الاستعلامات.",
            en: "A hundred separate lookups versus one constant-cost join; in EF Core the same cure is a Select projection or Include, measuring query count.",
          },
          expectedOutput:
            "N+1 lookups: 100, then joined rows: 100, first: Customer1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه: إسقاط الحقول المطلوبة فقط حماية أيضًا",
            en: "Note: projecting only needed fields is also protection",
          },
          body: {
            ar: "جلب كيان كامل لعرض اسم قد يسحب أعمدة حساسة إلى الذاكرة والسجلات. إسقاط `Select` الدقيق أداء وأمان معًا.",
            en: "Fetching a full entity to display a name may pull sensitive columns into memory and logs. Precise Select projection is performance and safety together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تعديل المصدر أثناء تعداد استعلامه",
          en: "Pitfall: modifying the source while enumerating its query",
        },
        body: {
          ar: "إضافة عناصر لقائمة أثناء `foreach` على استعلام منها يرمي استثناء تعديل مجموعة. جسّد بـ`ToList` قبل التعديل أو اجمع التغييرات وطبقها بعد التعداد.",
          en: "Adding items to a list during foreach over a query from it throws a collection-modified exception. Materialize with ToList before modifying, or collect changes and apply after enumeration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `Count() > 0` لفحص الوجود",
          en: "Pitfall: Count() > 0 for existence checks",
        },
        body: {
          ar: "العدّ يمر على الكل بينما `Any()` تتوقف عند أول تطابق؛ على مصدر قاعدة بيانات الفرق جولة أثقل بلا سبب. استخدم `Any` للوجود و`Count` للعدد فعلًا.",
          en: "Counting scans everything while Any() stops at first match; on a database source that is a heavier round trip for no reason. Use Any for existence, Count for actual numbers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تحويل `IQueryable` إلى `IEnumerable` مبكرًا",
          en: "Pitfall: converting IQueryable to IEnumerable early",
        },
        body: {
          ar: "`AsEnumerable()` أو `ToList()` قبل التصفية يسحب الجدول كله لذاكرتك. صفِّ وأسقط على `IQueryable` أولًا، ثم جسّد النتيجة الضيقة مرة واحدة.",
          en: "AsEnumerable() or ToList() before filtering pulls the whole table into memory. Filter and project on IQueryable first, then materialize the narrow result once.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقرير مبيعات مجمع ومرتب",
          en: "Exercise 1: a grouped, ordered sales report",
        },
        prompt: {
          ar: "لديك قائمة مبيعات بفئة ومنتج ومبلغ وكمية. ابنِ تقريرًا بصياغة الاستعلام يجمع حسب الفئة فيحسب إجمالي المبلغ وعدد العمليات ومتوسط المبلغ، مرتبًا تنازليًا بالإجمالي، مع تصفية المبيعات الصفرية قبل التجميع، وجسّد النتيجة واطبعها.",
          en: "Given sales with category, product, amount, and quantity, build a query-syntax report grouping by category computing total amount, operation count, and average amount, ordered descending by total, filtering zero sales before grouping, materializing and printing the result.",
        },
        requirements: {
          ar: [
            "صياغة استعلام مع `group ... into` وتصفية قبل التجميع.",
            "مجمعات ثلاثة: مجموع وعدد ومتوسط، وترتيب تنازلي بالمجموع.",
            "تجسيد واحد بـ`ToList` وطباعة كل صف بتنسيق واضح.",
          ],
          en: [
            "Query syntax with group ... into and filtering before grouping.",
            "Three aggregates: sum, count, and average, ordered descending by sum.",
            "One materialization with ToList and clear formatted printing per row.",
          ],
        },
        hint: {
          ar: "في صياغة الاستعلام: `group s by s.Category into g` ثم `select` بمجمعات على `g`، والترتيب بعد التجميع على الناتج.",
          en: "In query syntax: group s by s.Category into g then select with aggregates on g, ordering after grouping on the result.",
        },
        solution: {
          language: "csharp",
          code: `public sealed record Sale(string Category, string Product,
                          decimal Amount, int Quantity);

var sales = new List<Sale>
{
    new("Books", "C# Guide", 40m, 1), new("Games", "RPG", 120m, 1),
    new("Books", "LINQ Deep", 60m, 2), new("Games", "Puzzle", 0m, 1),
    new("Games", "Racer", 30m, 1),
};

var report = (from s in sales
              where s.Amount > 0
              group s by s.Category into g
              select new
              {
                  Category = g.Key,
                  Total = g.Sum(x => x.Amount),
                  Ops = g.Count(),
                  Avg = g.Average(x => x.Amount),
              })
             .OrderByDescending(r => r.Total)
             .ToList();

foreach (var row in report)
    Console.WriteLine(
        $"{row.Category}: total={row.Total:0} ops={row.Ops} avg={row.Avg:0.00}");`,
          explanation: {
            ar: "تصفية قبل التجميع تقلل العمل، ومجمعات على المجموعة، وترتيب على الناتج، وتجسيد واحد؛ تقرير مقروء كجملة عمل.",
            en: "Filtering before grouping reduces work, aggregates run on the group, ordering on the result, one materialization; a report reading as a business sentence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح تعدادًا متكررًا و`N+1` معًا",
          en: "Exercise 2: fix repeated enumeration and N+1 together",
        },
        prompt: {
          ar: "شيفرة تعرض طلبات مع أسماء عملائها: تبني استعلامًا مؤجلًا ثم تستدعي `Count()` و`foreach` عليه، وداخل الحلقة تبحث عن عميل كل طلب بمسح منفصل. أعد كتابتها بربط واحد وتجسيد واحد، واشرح في تعليقات أين كان الهدر مرتين وكيف أزاله الإصلاح.",
          en: "Code displays orders with customer names: it builds a deferred query then calls Count() and foreach on it, and inside the loop scans for each order's customer separately. Rewrite with one join and one materialization, explaining in comments where the double waste was and how the fix removed it.",
        },
        requirements: {
          ar: [
            "ربط واحد `Join` أو إسقاط يعادل `Include`، بلا بحث داخل حلقة إطلاقًا.",
            "تجسيد واحد، والعدد من القائمة المجسّدة لا من إعادة تعداد استعلام.",
            "تعليقات تشرح هدر التعداد المتكرر وهدر `N+1` وكيف أزيل كل منهما.",
          ],
          en: [
            "One Join or an Include-equivalent projection, with no lookup inside a loop at all.",
            "One materialization, count taken from the materialized list, not re-enumerating a query.",
            "Comments explaining repeated-enumeration waste and N+1 waste and how each was removed.",
          ],
        },
        hint: {
          ar: "القائمة المجسّدة لها `Count` خاصية فورية؛ الاستعلام المؤجل `Count()` طريقة تعيد التنفيذ كاملًا.",
          en: "A materialized list has an instant Count property; a deferred query's Count() method re-executes fully.",
        },
        solution: {
          language: "csharp",
          code: `public sealed record Customer(int Id, string Name);
public sealed record Order(int Id, int CustomerId, decimal Total);

var customers = new List<Customer> { new(1, "Layla"), new(2, "Omar") };
var orders = new List<Order> { new(10, 1, 250m), new(11, 2, 90m) };

// BEFORE (wasteful): deferred query enumerated twice (Count + foreach),
// plus a separate customer scan per order (N+1 shape).
// AFTER: one join, one materialization, constant work.
var rows = orders
    .Join(customers, o => o.CustomerId, c => c.Id,
          (o, c) => new { o.Id, CustomerName = c.Name, o.Total })
    .ToList();                       // materialize ONCE

Console.WriteLine($"orders: {rows.Count}");   // property, no re-execution
foreach (var row in rows)
    Console.WriteLine($"{row.CustomerName} order {row.Id}: {row.Total:0}");
// In EF Core: db.Orders.Select(o => new { o.Id,
//   CustomerName = o.Customer.Name, o.Total }).ToList()`,
          explanation: {
            ar: "ربط واحد وتجسيد واحد أزالا تنفيذين مكررين وبحثًا لكل صف؛ عدد العمليات ثابت مهما كبرت الصفوف.",
            en: "One join and one materialization removed duplicate executions and per-row lookups; operation count stays constant as rows grow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`LINQ` سلسلة تحويلات بلامبدا؛ صياغتا الطرق والاستعلام وجهان لتنفيذ واحد، اختر الأوضح.",
      "التنفيذ مؤجل حتى التعداد ويتكرر معه؛ جسّد بـ`ToList` مرة حين تعيد الاستخدام أو تريد لقطة.",
      "`IQueryable` يترجم لـ`SQL` قرب البيانات، و`IEnumerable` ينفذ في ذاكرتك؛ لا تحوّل مبكرًا.",
      "`GroupBy` و`Join` و`SelectMany` تقارير وربط وتفلطح بلا حلقات يدوية متداخلة.",
      "`N+1` عدد استعلامات بدالة الصفوف؛ علاجه إسقاط واحد أو `Include` وقياس العدد دائمًا.",
    ],
    takeawaysEn: [
      "LINQ is a lambda-driven transformation chain; method and query syntax are two faces of one execution, choose the clearer.",
      "Execution is deferred until enumeration and repeats with it; materialize with ToList once when reusing or wanting a snapshot.",
      "IQueryable translates to SQL near the data, IEnumerable executes in your memory; do not convert early.",
      "GroupBy, Join, and SelectMany give reports, joining, and flattening without manual nested loops.",
      "N+1 is query count as a function of rows; cure it with one projection or Include, always measuring the count.",
    ],
    glossary: [
      {
        term: "Deferred execution",
        definition: {
          ar: "بناء الاستعلام لا ينفذه؛ التنفيذ عند التعداد ويتكرر مع كل تعداد جديد.",
          en: "Building a query does not execute it; execution happens at enumeration and repeats with each new enumeration.",
        },
      },
      {
        term: "Materialization",
        definition: {
          ar: "تجسيد الاستعلام بلقطة في الذاكرة بـ`ToList` أو `ToArray`، دفعًا واحدًا وثباتًا.",
          en: "Fixing a query into an in-memory snapshot with ToList or ToArray, paying once with stability.",
        },
      },
      {
        term: "IQueryable<T>",
        definition: {
          ar: "استعلام شجرة تعبير يترجمه مزود مثل `EF Core` إلى `SQL` ينفذ قرب البيانات.",
          en: "An expression-tree query a provider such as EF Core translates to SQL executing near the data.",
        },
      },
      {
        term: "GroupBy / Join",
        definition: {
          ar: "تجميع بمفتاح لمجمعات، وربط تسلسلين بمفاتيح متطابقة كربط `SQL`.",
          en: "Grouping by key for aggregates, and linking two sequences on matching keys like a SQL join.",
        },
      },
      {
        term: "N+1 query",
        definition: {
          ar: "استعلام أول ثم استعلام إضافي لكل صف، فيتناسب العدد مع الصفوف؛ علاجه إسقاط أو تحميل مسبق.",
          en: "One initial query plus an extra per row, count proportional to rows; cured by projection or eager loading.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-linq-deep-dive-demo.js
// Simulates deferred execution, materialization, grouping/joining,
// and the N+1 pattern versus one join.

const products = [
  { name: "Mouse", price: 25, inStock: true },
  { name: "Keyboard", price: 80, inStock: true },
  { name: "Monitor", price: 300, inStock: false },
  { name: "Cable", price: 10, inStock: true },
];

// Deferred query: a function describing work, run at enumeration.
function cheapQuery(source) {
  return () => source
    .filter((p) => p.inStock && p.price < 100)
    .sort((a, b) => a.price - b.price)
    .map((p) => p.name);
}
const query = cheapQuery(products);
console.log("first enumeration:", query().join(","));
products.push({ name: "Adapter", price: 5, inStock: true });
console.log("after source change:", query().join(",")); // sees new data
const snapshot = query(); // materialize once
products.push({ name: "Hub", price: 15, inStock: true });
console.log("snapshot fixed at:", snapshot.length);

// GroupBy + aggregates.
const sales = [
  { category: "Books", amount: 40 }, { category: "Games", amount: 120 },
  { category: "Books", amount: 60 }, { category: "Games", amount: 30 },
];
const groups = new Map();
for (const s of sales) {
  if (!groups.has(s.category)) groups.set(s.category, []);
  groups.get(s.category).push(s.amount);
}
for (const [cat, amounts] of groups) {
  const total = amounts.reduce((a, b) => a + b, 0);
  console.log(cat + ": total=" + total + " count=" + amounts.length);
}

// N+1 versus one join (dictionary built once).
const customers = new Map([[1, "Layla"], [2, "Omar"]]);
const orders = [{ id: 10, customerId: 1 }, { id: 11, customerId: 2 }];
let lookups = 0;
for (const o of orders) { lookups++; customers.get(o.customerId); }
console.log("per-order lookups:", lookups);
const joined = orders.map((o) => customers.get(o.customerId) + " order " + o.id);
console.log("joined once:", joined.join(" | "));`,
    quiz: [
      {
        questionAr:
          "بنيت استعلام `Where` على قائمة، ثم أضفت عنصرًا مطابقًا، ثم عدّدت الاستعلام. هل يظهر العنصر ولماذا؟",
        questionEn:
          "You built a Where query over a list, added a matching item, then enumerated. Does the item appear and why?",
        optionsAr: [
          "لا؛ الاستعلام لقطة لحظة البناء",
          "نعم؛ التنفيذ مؤجل حتى التعداد فيقرأ المصدر الحالي",
          "يظهر فقط بعد `ToList` ثانية",
          "يرمي استثناء تعديل مجموعة",
        ],
        optionsEn: [
          "No; the query is a build-time snapshot",
          "Yes; execution is deferred until enumeration, reading the current source",
          "Only after a second ToList",
          "It throws a collection-modified exception",
        ],
        answer: 1,
        explanationAr:
          "الاستعلام وصف لا نتيجة؛ التنفيذ عند التعداد على المصدر كما هو حينها، والتجسيد وحده يثبّت لقطة.",
        explanationEn:
          "A query is a description, not a result; execution at enumeration reads the source as it then is, and only materialization fixes a snapshot.",
      },
      {
        questionAr:
          "استعلام `EF Core` على `IQueryable` أضفت له `AsEnumerable()` قبل `Where` على عمود مفهرس. ما الأثر؟",
        questionEn:
          "An EF Core IQueryable query got AsEnumerable() added before Where on an indexed column. Effect?",
        optionsAr: [
          "أسرع؛ التصفية في الذاكرة دائمًا أسرع",
          "لا أثر؛ الصياغتان متكافئتان أداءً",
          "يسحب الجدول كله لذاكرة التطبيق ثم يصفي، بدل ترجمة الشرط لـ`SQL` مفهرس",
          "يرمي استثناء ترجمة فورًا",
        ],
        optionsEn: [
          "Faster; in-memory filtering is always faster",
          "No effect; both perform identically",
          "Pulls the whole table into app memory then filters, instead of translating the condition to indexed SQL",
          "Throws a translation exception immediately",
        ],
        answer: 2,
        explanationAr:
          "التحويل المبكر يقطع ترجمة المزود، فتنتقل البيانات كلها إليك بدل انتقال النتيجة الضيقة فقط.",
        explanationEn:
          "Early conversion cuts provider translation, so all data travels to you instead of only the narrow result.",
      },
      {
        questionAr:
          "صفحة تعرض 100 طلب مع اسم العميل وتطلق 101 استعلام. التشخيص والعلاج الأفضل للقراءة؟",
        questionEn:
          "A page shows 100 orders with customer name and fires 101 queries. Diagnosis and best read-side cure?",
        optionsAr: [
          "`N+1`؛ إسقاط `Select` واحد بحقول العرض أو `Include`، وقياس عدد الاستعلامات",
          "بطء شبكة؛ زد المهلة",
          "ذاكرة ممتلئة؛ أعد التشغيل دوريًا",
          "الفرز مفقود؛ أضف `OrderBy`",
        ],
        optionsEn: [
          "N+1; one Select projection of display fields or Include, measuring query count",
          "Network slowness; raise the timeout",
          "Memory full; restart periodically",
          "Missing sorting; add OrderBy",
        ],
        answer: 0,
        explanationAr:
          "عدد استعلامات بدالة الصفوف بصمة `N+1`؛ الربط أو التحميل المسبق يجعله ثابتًا مهما كبرت الصفوف.",
        explanationEn:
          "Query count as a function of rows is the N+1 fingerprint; joining or eager loading makes it constant as rows grow.",
      },
      {
        questionAr: "تحتاج فقط معرفة هل يوجد طلب غير مدفوع. أي صياغة ولماذا؟",
        questionEn:
          "You only need to know whether an unpaid order exists. Which form and why?",
        optionsAr: [
          "`Count() > 0`؛ العدّ أدق",
          "`ToList().Count > 0`؛ التجسيد أأمن",
          "`First()`؛ ترجع العنصر نفسه",
          "`Any()`؛ تتوقف عند أول تطابق دون عدّ الكل",
        ],
        optionsEn: [
          "Count() > 0; counting is more accurate",
          "ToList().Count > 0; materializing is safer",
          "First(); returns the item itself",
          "Any(); stops at first match without counting all",
        ],
        answer: 3,
        explanationAr:
          "فحص الوجود لا يحتاج العدد؛ `Any` تسحب بقدر الحاجة، وعلى قاعدة بيانات تترجم لوجود رخيص.",
        explanationEn:
          "Existence needs no count; Any pulls only as needed, and on a database translates to a cheap existence check.",
      },
    ],
  },
];
