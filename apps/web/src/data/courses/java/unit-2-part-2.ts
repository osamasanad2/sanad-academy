import type { CourseLesson } from "@/data/course-types";

export const javaUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "java-optional-null-safety",
    titleAr: "Optional والأمان ضد القيم الفارغة",
    titleEn: "Optional and Null Safety",
    summaryAr:
      "فهم دور النوع Optional في Java 21 لتمثيل غياب القيمة المرتجعة صراحةً، وإتقان إنشائه بـ of وofNullable وempty، وتحويله بـ map وflatMap وfilter، والتمييز الحاسم بين orElse وorElseGet، والتكامل مع Streams، وتجنّب الأنماط المضادة الشائعة.",
    summaryEn:
      "Master Java 21 Optional to model absent return values explicitly: creating instances with of, ofNullable, and empty; transforming safely with map, flatMap, and filter; distinguishing eager orElse from lazy orElseGet; integrating with Streams; and avoiding common anti-patterns.",
    duration: "50 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان أساسيات الأنواع المرجعية واستثناء NullPointerException في Java.",
      "معرفة مبدئية بتعبيرات Lambda والواجهات الوظيفية (Supplier وFunction وPredicate).",
      "فهم أساسيات واجهة Stream والعمليات الوسيطة مثل map وfilter.",
    ],
    prerequisitesEn: [
      "Solid grasp of reference types and NullPointerException in Java.",
      "Working familiarity with lambda expressions and functional interfaces (Supplier, Function, Predicate).",
      "Basic understanding of the Stream API and intermediate operations such as map and filter.",
    ],
    objectivesAr: [
      "إنشاء كائنات Optional بالطريقة المناسبة باستخدام Optional.of وOptional.ofNullable وOptional.empty.",
      "بناء سلاسل تحويل آمنة دون شروط if متداخلة باستخدام map وflatMap وfilter.",
      "التمييز الدقيق بين التقييم الفوري في orElse والتقييم الكسول في orElseGet وتجنّب الآثار الجانبية المكلفة.",
      "استخدام orElseThrow وifPresentOrElse ودالة stream() المضافة في Java 9 للتعامل النظيف مع القيم الاختيارية.",
      "رصد الأنماط المضادة مثل استخدام Optional كحقل في صنف أو كمعامل لدالة أو استدعاء get() دون تحقق.",
    ],
    objectivesEn: [
      "Construct Optional instances appropriately using Optional.of, Optional.ofNullable, and Optional.empty.",
      "Compose null-safe transformation pipelines without nested if-checks using map, flatMap, and filter.",
      "Distinguish eager evaluation in orElse from lazy evaluation in orElseGet to avoid hidden performance bugs.",
      "Apply orElseThrow, ifPresentOrElse, and Java 9+ stream() for clean consumer code.",
      "Identify and avoid anti-patterns such as Optional fields, Optional method parameters, and blind get() calls.",
    ],
    explanationAr: [
      "تاريخيًا، اعتمدت Java على المرجع `null` لتمثيل غياب الكائن، مما جعل من الصعب على المبرمج معرفة ما إذا كانت الدالة قد تُعيد قيمة فارغة أم لا بمجرد النظر إلى توقيعها. يؤدي إهمال فحص `null` في أي طبقة من التطبيق إلى استثناء `NullPointerException` في وقت التشغيل، وهو ما يُعد من أكثر أسباب تعطّل الخدمات شيوعًا.",
      "أُدخل الصنف `java.util.Optional<T>` منذ Java 8 واستمر تحسينه حتى Java 21 LTS ليكون حاوية صريحة تُعبّر في توقيع الدالة عن احتمال وجود قيمة أو غيابها. بدلًا من إعادة `null` بصمت، تُجبر الدالة المستدعيَ على التعامل الواعي مع حالتي الوجود والفراغ عبر واجهة وظيفية واضحة.",
      "من المهم إدراك الهدف التصميمي الدقيق لـ `Optional`: فهو مُصمّم بالأساس **كقيمة إرجاع للدوال** التي قد لا تجد نتيجة (مثل البحث في قاعدة بيانات أو قراءة إعداد غير موجود). ليس بديلًا عامًا عن كل مرجع قد يكون `null`، ولا يُنصح بتخزينه كحقل داخل الكائنات لأنه ليس قابلًا للتسلسل (`Serializable`) ويضيف عبئًا إضافيًا في الذاكرة.",
      "في الأنظمة الإنتاجية عالية الموثوقية، يُساعد استخدام `Optional` بشكل منضبط على تقليل الفروع الشرطية المتداخلة، وجعل مسارات الخطأ أو القيم البديلة مرئية وواضحة أثناء مراجعة الشيفرة، وتحسين قابلية الصيانة على المدى الطويل.",
    ],
    explanationEn: [
      "Historically, Java represented an absent object using the `null` reference, making it impossible to tell from a method signature alone whether a return value might be missing. Forgetting a null check anywhere along a call chain triggers a runtime `NullPointerException`, one of the most frequent sources of service outages.",
      "Introduced in Java 8 and refined through Java 21 LTS, `java.util.Optional<T>` is a single-value container that makes optionality explicit in a method's return type. Instead of silently returning `null`, the method signals callers to handle both presence and absence deliberately through a clean functional API.",
      "Understanding the design intent of `Optional` is essential: it is intended primarily as a **method return type** for lookups or computations that may yield no result. It is not a blanket replacement for every nullable variable, nor should it be stored as an instance field because `Optional` does not implement `Serializable` and adds unnecessary heap allocation overhead.",
      "When used with discipline in production systems, `Optional` eliminates deeply nested null checks, keeps fallback and error paths explicit during code review, and improves long-term maintainability across service boundaries.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء كائنات Optional: الفرق بين of وofNullable وempty",
          en: "Creating Optional instances: of, ofNullable, and empty",
        },
        paragraphs: {
          ar: [
            "يوفّر `Optional` ثلاث دوال مصنع ثابتة (Static Factory Methods) ولا يملك مُنشئًا عامًا. اختر الدالة بناءً على ما تعرفه عن القيمة المُمرَّرة: استخدم `Optional.of(value)` فقط عندما تضمن أن القيمة غير فارغة، وإلا فسترمي `NullPointerException` فورًا مما يُساعد على اكتشاف الخلل مبكرًا بدلًا من تمرير `null` صامت.",
            "استخدم `Optional.ofNullable(value)` عند التعامل مع قيمة قادمة من خارج نطاق سيطرتك مثل مكتبة خارجية أو نتيجة بحث قد تكون `null`. أما `Optional.empty()` فتُعيد نسخة فارغة جاهزة دون تخصيص كائن جديد في كل مرة.",
          ],
          en: [
            "`Optional` exposes three static factory methods and no public constructor. Choose the factory based on your certainty about the input: use `Optional.of(value)` only when `null` is a programming bug so it fails fast with `NullPointerException` instead of propagating corruption.",
            "Use `Optional.ofNullable(value)` when wrapping a value from an external API, map lookup, or nullable source. Use `Optional.empty()` to signal absence explicitly without allocating a new wrapper object.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.Map;
import java.util.Optional;

public class OptionalCreationDemo {
    public static void main(String[] args) {
        Map<String, String> config = Map.of("host", "db.sanad.local");

        Optional<String> knownHost = Optional.of("api.sanad.local");
        Optional<String> lookupHit = Optional.ofNullable(config.get("host"));
        Optional<String> lookupMiss = Optional.ofNullable(config.get("port"));
        Optional<String> explicitEmpty = Optional.empty();

        System.out.println("knownHost  = " + knownHost);
        System.out.println("lookupHit  = " + lookupHit);
        System.out.println("lookupMiss = " + lookupMiss);
        System.out.println("empty      = " + explicitEmpty.isEmpty());
    }
}`,
          explanation: {
            ar: "لاحظ أن `config.get(\"port\")` يُعيد `null`، لكن `Optional.ofNullable` حوّله بأمان إلى `Optional.empty` دون رمي استثناء.",
            en: "`config.get(\"port\")` returns `null`, and `Optional.ofNullable` safely converts it into `Optional.empty` without throwing.",
          },
          expectedOutput: `knownHost  = Optional[api.sanad.local]
lookupHit  = Optional[db.sanad.local]
lookupMiss = Optional.empty
empty      = true`,
        },
        table: {
          title: {
            ar: "مقارنة دوال إنشاء Optional",
            en: "Comparison of Optional factory methods",
          },
          headers: {
            ar: ["الدالة", "السلوك مع null", "متى تُستخدم"],
            en: ["Factory Method", "Behavior on null", "When to Use"],
          },
          rows: [
            {
              cellsAr: [
                "Optional.of(v)",
                "ترمي NullPointerException فورًا",
                "عندما يجب أن تكون القيمة موجودة حتمًا (فشل مبكر).",
              ],
              cellsEn: [
                "Optional.of(v)",
                "Throws NullPointerException immediately",
                "When non-null is a strict invariant (fail fast).",
              ],
            },
            {
              cellsAr: [
                "Optional.ofNullable(v)",
                "تُعيد Optional.empty()",
                "عند استقبال قيمة من خريطة أو API خارجي قد يُعيد null.",
              ],
              cellsEn: [
                "Optional.ofNullable(v)",
                "Returns Optional.empty()",
                "When wrapping a potentially null return value from an external source.",
              ],
            },
            {
              cellsAr: [
                "Optional.empty()",
                "لا تقبل معاملات",
                "لإرجاع غياب النتيجة بوضوح من دالة البحث أو التحقق.",
              ],
              cellsEn: [
                "Optional.empty()",
                "Takes no arguments",
                "When explicitly returning an absent result from a lookup.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التحويل الآمن: map وflatMap وfilter",
          en: "Safe transformation pipelines: map, flatMap, and filter",
        },
        paragraphs: {
          ar: [
            "القوة الحقيقية لـ `Optional` تظهر عند ربط العمليات دون كتابة سلسلة طويلة من `if (x != null)`. تُطبّق `map` دالة تحويل إذا كانت القيمة موجودة وتُعيد `Optional` جديدًا بالنتيجة؛ وإذا كانت الدالة نفسها تُعيد `null`، تقوم `map` تلقائيًا بتحويلها إلى `Optional.empty()`.",
            "أما عندما تُعيد دالة التحويل `Optional<U>` أصلًا، فإن استخدام `map` سيُنتج نوعًا متداخلًا مزعجًا `Optional<Optional<U>>`. هنا نستخدم `flatMap` لتسطيح النتيجة إلى `Optional<U>`. وتتيح `filter` إبقاء القيمة فقط إذا حققت شرطًا (`Predicate`)، وإلا تتحوّل إلى فراغ.",
          ],
          en: [
            "`Optional` shines when composing transformations without nested `if (x != null)` blocks. `map` applies a transforming function only when a value is present; if that function itself returns `null`, `map` cleanly produces `Optional.empty()`.",
            "When the transforming function already returns an `Optional<U>`, `map` would produce a nested `Optional<Optional<U>>`. Use `flatMap` to flatten it into a single `Optional<U>`. Add `filter` to retain the value only when it satisfies a `Predicate`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.Optional;

record Address(String city, String postalCode) {}
record Student(String name, Optional<Address> address) {}

public class OptionalPipelineDemo {
    public static void main(String[] args) {
        Student s1 = new Student("Amina", Optional.of(new Address("Sana'a", " 12345 ")));
        Student s2 = new Student("Omar", Optional.empty());

        System.out.println("s1 postal: " + extractValidPostal(s1));
        System.out.println("s2 postal: " + extractValidPostal(s2));
    }

    static Optional<String> extractValidPostal(Student student) {
        return Optional.ofNullable(student)
                .flatMap(Student::address)
                .map(Address::postalCode)
                .map(String::trim)
                .filter(code -> code.matches("\\\\d{5}"));
    }
}`,
          explanation: {
            ar: "نستخدم `flatMap(Student::address)` لأن `address()` يُعيد `Optional<Address>`، ثم نُطبّق `map` و`filter` للوصول إلى الرمز البريدي وتنظيفه والتحقق من صيغته.",
            en: "`flatMap(Student::address)` prevents double wrapping because `address()` returns `Optional<Address>`, followed by `map` and `filter` to normalize and validate the postal code.",
          },
          expectedOutput: `s1 postal: Optional[12345]
s2 postal: Optional.empty`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة ذهبية للاختيار بين map وflatMap",
            en: "Rule of thumb: map vs. flatMap",
          },
          body: {
            ar: "إذا كانت دالة التحويل تُعيد قيمة عادية مثل `String` فاستخدم `map`. أما إذا كانت تُعيد `Optional<String>` فاستخدم `flatMap` للحفاظ على بنية مسطّحة وسهلة القراءة.",
            en: "Use `map` when the mapper returns a plain value like `String`. Use `flatMap` when the mapper itself returns `Optional<String>` to keep the chain flat and readable.",
          },
        },
      },
      {
        title: {
          ar: "الاستخراج الذكي: orElse مقابل orElseGet والتقييم الكسول",
          en: "Unwrapping wisely: orElse vs. orElseGet and lazy evaluation",
        },
        paragraphs: {
          ar: [
            "أحد أكثر الأخطاء دقةً وتأثيرًا على الأداء في Java هو الخلط بين `orElse(defaultValue)` و`orElseGet(supplier)`. في `orElse`، يتم **تقييم الوسيط فورًا (Eager Evaluation)** حتى لو كانت القيمة موجودة بالفعل داخل `Optional`! فإذا كان الوسيط استدعاء دالة تستعلم من قاعدة بيانات أو تُنشئ كائنًا مكلفًا أو تُرسل رسالة، فسيُنفَّذ هذا الاستدعاء دائمًا دون داعٍ.",
            "في المقابل، تعتمد `orElseGet(() -> computeDefault())` على **التقييم الكسول (Lazy Evaluation)**، إذ لا تستدعي الـ `Supplier` إلا عندما يكون `Optional` فارغًا فعلًا. وعندما يكون غياب القيمة خطأً منطقيًا لا يجوز تجاهله، استخدم `orElseThrow(() -> new ...)`، أما إذا أردت تنفيذ إجراء جانبي فقط دون إرجاع قيمة فاستخدم `ifPresentOrElse`.",
          ],
          en: [
            "One of the most subtle performance bugs in Java is confusing `orElse(defaultValue)` with `orElseGet(supplier)`. In `orElse`, Java evaluates the argument **eagerly** even when the `Optional` already holds a value! If that argument queries a database, performs I/O, or allocates an expensive object, that work is wasted on every present case.",
            "By contrast, `orElseGet(() -> computeDefault())` is **lazy**: it invokes the `Supplier` strictly when the `Optional` is empty. When absence indicates a domain error, use `orElseThrow(...)`. When performing side effects without returning a value, prefer `ifPresentOrElse`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.NoSuchElementException;
import java.util.Optional;

public class OptionalUnwrapDemo {
    public static void main(String[] args) {
        Optional<String> cachedToken = Optional.of("tok_live_abc");

        System.out.println("--- orElse (eager) ---");
        String t1 = cachedToken.orElse(expensiveFallback());
        System.out.println("Result 1: " + t1);

        System.out.println("--- orElseGet (lazy) ---");
        String t2 = cachedToken.orElseGet(OptionalUnwrapDemo::expensiveFallback);
        System.out.println("Result 2: " + t2);

        Optional<String> missing = Optional.empty();
        missing.ifPresentOrElse(
                val -> System.out.println("Found: " + val),
                () -> System.out.println("No token available")
        );

        try {
            missing.orElseThrow(() -> new NoSuchElementException("Missing session token"));
        } catch (NoSuchElementException ex) {
            System.out.println("Caught: " + ex.getMessage());
        }
    }

    static String expensiveFallback() {
        System.out.println(">> expensiveFallback() executed!");
        return "tok_default";
    }
}`,
          explanation: {
            ar: "تُظهر المخرجات أن `expensiveFallback()` نُفّذت في `orElse` رغم وجود القيمة `tok_live_abc`، بينما لم تُنفّذ إطلاقًا في `orElseGet`.",
            en: "The output proves `expensiveFallback()` ran under `orElse` even though `tok_live_abc` was present, whereas `orElseGet` skipped it completely.",
          },
          expectedOutput: `--- orElse (eager) ---
>> expensiveFallback() executed!
Result 1: tok_live_abc
--- orElseGet (lazy) ---
Result 2: tok_live_abc
No token available
Caught: Missing session token`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن حدود البيانات: لا تثق بـ Optional.get() العمياء",
            en: "Boundary safety: never call blind Optional.get()",
          },
          body: {
            ar: "استدعاء `opt.get()` مباشرةً دون تحقق يُعيد نفس هشاشة `NullPointerException` لكن بصورة `NoSuchElementException` غير مفسَّرة. عند حدود النظام (مثل قراءة ترويسة مصادقة أو صلاحية مستخدم)، استخدم `orElseThrow` مع استثناء واضح السياق، أو تحقّق عبر `ifPresentOrElse` لفرض المسار الآمن افتراضيًا (Fail-Closed).",
            en: "Calling `opt.get()` blindly recreates the fragility of `NullPointerException` as an unexplained `NoSuchElementException`. At security boundaries (such as reading an auth token or role), always use `orElseThrow` with a contextual exception or `ifPresentOrElse` to enforce fail-closed defaults.",
          },
        },
      },
      {
        title: {
          ar: "التكامل مع Streams في Java 9+ والأنماط المضادة",
          en: "Java 9+ stream() integration and anti-patterns to avoid",
        },
        paragraphs: {
          ar: [
            "أضافت Java 9 الدالة `optional.stream()` التي تُحوّل `Optional<T>` إلى `Stream<T>` يحتوي إما على عنصر واحد أو صفر عناصر. هذا يُبسّط جدًا التعامل مع قوائم مثل `List<Optional<User>>`: بدلًا من كتابة `filter(Optional::isPresent).map(Optional::get)`، نكتب ببساطة `flatMap(Optional::stream)`.",
            "كما توفّر Java 9 الدالة `optional.or(() -> backupOptional)` التي تُعيد `Optional` بديلًا عند الفراغ مع الحفاظ على السلسلة الاختيارية دون فكّها مبكرًا. بالمقابل، يجب تجنّب الأنماط المضادة: لا تستخدم `Optional` كحقل داخل `class` أو `record`، ولا كمعامل لدالة (لأن ذلك يُجبر المستدعي على تغليف كل قيمة أو تمرير `null` لنفس `Optional`)، ولا تستخدم `Optional<List<T>>` بل أعد قائمة فارغة `List.of()` مباشرة.",
          ],
          en: [
            "Java 9 added `optional.stream()`, converting an `Optional<T>` into a zero- or one-element `Stream<T>`. This dramatically simplifies flattening a `List<Optional<User>>`: instead of `.filter(Optional::isPresent).map(Optional::get)`, write `.flatMap(Optional::stream)`.",
            "Java 9 also introduced `optional.or(() -> backupOptional)` for lazy fallback chaining while staying inside `Optional`. Equally important is avoiding anti-patterns: never use `Optional` as a class field or method parameter (which forces callers to wrap arguments and risks a `null` `Optional` itself), and never return `Optional<List<T>>`—return an empty `List.of()` instead.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;
import java.util.Optional;

public class OptionalStreamDemo {
    public static void main(String[] args) {
        List<Optional<String>> maybeEmails = List.of(
                Optional.of("ali@sanad.edu"),
                Optional.empty(),
                Optional.of("sara@sanad.edu"),
                Optional.empty()
        );

        List<String> validEmails = maybeEmails.stream()
                .flatMap(Optional::stream)
                .toList();

        System.out.println("Emails: " + validEmails);

        Optional<String> primary = Optional.empty();
        Optional<String> effective = primary
                .or(() -> Optional.of("support@sanad.edu"));
        System.out.println("Effective: " + effective.orElseThrow());
    }
}`,
          explanation: {
            ar: "الدالة `flatMap(Optional::stream)` تزيل كل العناصر الفارغة بأسلوب تصريحي آمن دون أي استدعاء لـ `get()`.",
            en: "`flatMap(Optional::stream)` cleanly discards all empty entries declaratively without a single call to `get()`.",
          },
          expectedOutput: `Emails: [ali@sanad.edu, sara@sanad.edu]
Effective: support@sanad.edu`,
        },
        table: {
          title: {
            ar: "ممارسات موصى بها مقابل أنماط مضادة مع Optional",
            en: "Recommended practices vs. Optional anti-patterns",
          },
          headers: {
            ar: ["الحالة", "النمط المضاد (تجنّبه)", "البديل الصحيح"],
            en: ["Scenario", "Anti-Pattern (Avoid)", "Recommended Alternative"],
          },
          rows: [
            {
              cellsAr: [
                "إرجاع مجموعة فارغة",
                "Optional<List<String>>",
                "أعد List.of() أو Collections.emptyList()",
              ],
              cellsEn: [
                "Empty collection return",
                "Optional<List<String>>",
                "Return List.of() or Collections.emptyList()",
              ],
            },
            {
              cellsAr: [
                "حقول الكائنات",
                "private Optional<String> phone;",
                "private String phone; مع دالة getter تُعيد Optional.ofNullable(phone)",
              ],
              cellsEn: [
                "Object fields",
                "private Optional<String> phone;",
                "private String phone; and getter returning Optional.ofNullable(phone)",
              ],
            },
            {
              cellsAr: [
                "معاملات الدوال",
                "void send(Optional<String> note)",
                "استخدم method overloading أو تحقّق من null صراحةً",
              ],
              cellsEn: [
                "Method parameters",
                "void send(Optional<String> note)",
                "Use method overloading or explicit null checks",
              ],
            },
            {
              cellsAr: [
                "قيمة بديلة مكلفة",
                "opt.orElse(queryDatabase())",
                "opt.orElseGet(() -> queryDatabase())",
              ],
              cellsEn: [
                "Expensive fallback",
                "opt.orElse(queryDatabase())",
                "opt.orElseGet(() -> queryDatabase())",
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
          ar: "إرجاع null من دالة توقيعها Optional<T>",
          en: "Returning null from a method declared to return Optional<T>",
        },
        body: {
          ar: "هذا يُدمّر الغرض الأساسي لـ `Optional` ويفاجئ المستدعي بـ `NullPointerException` عند استدعاء `.map()` أو `.orElse()`. أعد دائمًا `Optional.empty()` بدلًا من `null`.",
          en: "Returning `null` defeats the contract of `Optional` and crashes callers with `NullPointerException` on `.map()` or `.orElse()`. Always return `Optional.empty()` instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام Optional<Integer> في حلقات عالية الأداء",
          en: "Using boxed Optional<Integer> in tight loops",
        },
        body: {
          ar: "يُسبّب `Optional<Integer>` تغليفًا مزدوجًا (boxing + wrapper allocation) مما يضغط على جامع المهملات. للأنواع البدائية الحساسة للأداء، استخدم `OptionalInt` و`OptionalLong` و`OptionalDouble`.",
          en: "`Optional<Integer>` incurs both boxing and wrapper object allocations. For hot numeric paths, prefer `OptionalInt`, `OptionalLong`, and `OptionalDouble`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بحث آمن عن عنوان البريد الإلكتروني للطالب",
          en: "Exercise 1: Null-safe student email lookup",
        },
        prompt: {
          ar: "اكتب دالة `findNormalizedEmail(Map<String, Student> directory, String id)` تبحث عن الطالب بالمعرّف `id`، ثم تستخرج بريده الاختياري، وتنظّف المسافات، وتحوّله إلى أحرف صغيرة، وتتحقق من احتوائه على `@`، وتُعيد `Optional<String>`.",
          en: "Write `findNormalizedEmail(Map<String, Student> directory, String id)` that looks up a student by `id`, extracts their optional email, trims whitespace, lowercases it, validates that it contains `@`, and returns `Optional<String>`.",
        },
        requirements: {
          ar: [
            "لا تستخدم أي شرط `if (x != null)` صريح.",
            "استخدم `Optional.ofNullable` و`flatMap` و`map` و`filter`.",
            "تأكد من عدم حدوث استثناء إذا كان `directory` أو `id` يساوي `null`.",
          ],
          en: [
            "Do not use explicit `if (x != null)` statements.",
            "Use `Optional.ofNullable`, `flatMap`, `map`, and `filter`.",
            "Handle `null` directory or `id` without throwing an exception.",
          ],
        },
        hint: {
          ar: "ابدأ بـ `Optional.ofNullable(directory)` ثم `filter` للتأكد من `id != null` أو استخدام `map(d -> id == null ? null : d.get(id))`.",
          en: "Start with `Optional.ofNullable(directory)` and handle a `null` `id` inside `filter` or `map` before calling `d.get(id)`.",
        },
        solution: {
          language: "java",
          code: `import java.util.Locale;
import java.util.Map;
import java.util.Optional;

record StudentProfile(String name, Optional<String> email) {}

public class EmailLookupExercise {
    static Optional<String> findNormalizedEmail(Map<String, StudentProfile> directory, String id) {
        return Optional.ofNullable(directory)
                .filter(d -> id != null)
                .map(d -> d.get(id))
                .flatMap(StudentProfile::email)
                .map(String::trim)
                .map(s -> s.toLowerCase(Locale.ROOT))
                .filter(s -> s.contains("@") && s.length() >= 5);
    }

    public static void main(String[] args) {
        Map<String, StudentProfile> db = Map.of(
                "S1", new StudentProfile("Laila", Optional.of("  Laila@Sanad.EDU ")),
                "S2", new StudentProfile("Zaid", Optional.of("invalid-email")),
                "S3", new StudentProfile("Mona", Optional.empty())
        );

        System.out.println("S1 -> " + findNormalizedEmail(db, "S1"));
        System.out.println("S2 -> " + findNormalizedEmail(db, "S2"));
        System.out.println("S3 -> " + findNormalizedEmail(db, "S3"));
        System.out.println("null -> " + findNormalizedEmail(null, "S1"));
    }
}`,
          explanation: {
            ar: "يتدفق البحث عبر سلسلة وظيفية واحدة تعالج غياب الخريطة أو المعرّف أو الطالب أو البريد دون أي استثناء `NullPointerException`.",
            en: "The lookup flows through a single functional pipeline that safely handles missing maps, IDs, students, and invalid emails.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دمج نتائج اختيارية واستخدام تقييم كسول",
          en: "Exercise 2: Flattening optionals with lazy fallback",
        },
        prompt: {
          ar: "لديك قائمة من نتائج البحث `List<Optional<Integer>>` عن درجات الطلاب. احسب أول درجة ناجحة (>= 60)، وإذا لم توجد فأعد درجة احتياطية من دالة `fetchDefaultScore()` دون استدعائها إذا كانت النتيجة موجودة.",
          en: "Given a `List<Optional<Integer>>` of quiz lookup results, return the first passing score (>= 60). If none exists, compute a fallback from `fetchDefaultScore()` without calling it when a passing score is found.",
        },
        requirements: {
          ar: [
            "استخدم `flatMap(Optional::stream)` في Java 9+.",
            "استخدم `orElseGet` لضمان عدم استدعاء الدالة الاحتياطية عند وجود نتيجة.",
            "أضف حالة اختبار ثانية عندما لا توجد درجة ناجحة للتأكد من عمل الدالة الاحتياطية.",
          ],
          en: [
            "Use `flatMap(Optional::stream)` from Java 9+.",
            "Use `orElseGet` so the fallback is skipped when a passing score exists.",
            "Include a second test case with no passing score to verify fallback execution.",
          ],
        },
        hint: {
          ar: "بعد `flatMap(Optional::stream)` استخدم `.filter(s -> s >= 60).findFirst()` ثم `.orElseGet(...)`.",
          en: "Chain `.filter(s -> s >= 60).findFirst()` after `flatMap(Optional::stream)`, then finish with `.orElseGet(...)`.",
        },
        solution: {
          language: "java",
          code: `import java.util.List;
import java.util.Optional;

public class FirstPassingScoreExercise {
    static int firstPassingOrDefault(List<Optional<Integer>> scores) {
        return scores.stream()
                .flatMap(Optional::stream)
                .filter(score -> score >= 60)
                .findFirst()
                .orElseGet(FirstPassingScoreExercise::fetchDefaultScore);
    }

    static int fetchDefaultScore() {
        System.out.println(">> fetchDefaultScore() called");
        return 50;
    }

    public static void main(String[] args) {
        List<Optional<Integer>> caseA = List.of(Optional.empty(), Optional.of(45), Optional.of(82));
        List<Optional<Integer>> caseB = List.of(Optional.empty(), Optional.of(40), Optional.of(55));

        System.out.println("Case A: " + firstPassingOrDefault(caseA));
        System.out.println("Case B: " + firstPassingOrDefault(caseB));
    }
}`,
          explanation: {
            ar: "في الحالة A يُرجع البرنامج `82` دون طباعة رسالة الدالة الاحتياطية، بينما في الحالة B تُستدعى الدالة الاحتياطية فقط عند غياب أي درجة ناجحة.",
            en: "Case A returns `82` without invoking the fallback; Case B invokes it strictly because no passing score was present.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Optional<T>` صراحةً كقيمة إرجاع للدوال التي قد لا تجد نتيجة، وتجنّب إرجاع `null` منها.",
      "اختر `Optional.of` للقيم المضمونة، و`Optional.ofNullable` للحدود الخارجية، و`Optional.empty` للتعبير الصريح عن الغياب.",
      "يفضّل دائمًا `orElseGet` على `orElse` عندما يتضمن البديل عملية حسابية أو استدعاء دالة لتجنّب التقييم الفوري المكلف.",
      "استخدم `flatMap(Optional::stream)` لتفكيك قوائم `Optional` بطريقة حديثة ونظيفة.",
      "تجنّب الأنماط المضادة: لا تستخدم `Optional` كحقل في صنف أو كمعامل لدالة أو كغلاف لقائمة.",
    ],
    takeawaysEn: [
      "Use `Optional<T>` as a method return type to represent absent results explicitly, and never return `null` for an `Optional`.",
      "Use `Optional.of` for guaranteed non-null invariants, `Optional.ofNullable` at nullable boundaries, and `Optional.empty` for explicit absence.",
      "Prefer lazy `orElseGet` over eager `orElse` whenever computing the fallback performs work or side effects.",
      "Use `flatMap(Optional::stream)` (Java 9+) to cleanly unwrap collections of optionals without `get()`.",
      "Avoid anti-patterns: do not use `Optional` as instance fields, method parameters, or wrappers around collections.",
    ],
    glossary: [
      {
        term: "Optional<T>",
        definition: {
          ar: "صنف حاوٍ في حزمة `java.util` قد يحتوي قيمة غير فارغة واحدة أو يكون فارغًا لتمثيل غياب النتيجة صراحةً.",
          en: "A container class in `java.util` that holds either a single non-null value or nothing, modeling absent return values explicitly.",
        },
      },
      {
        term: "Lazy Evaluation (التقييم الكسول)",
        definition: {
          ar: "استراتيجية تؤجّل تنفيذ التعبير أو الدالة إلى لحظة الحاجة الفعلية إلى نتيجتها، كما في `orElseGet`.",
          en: "An evaluation strategy that delays computing a fallback until its value is actually needed, as in `orElseGet`.",
        },
      },
      {
        term: "flatMap",
        definition: {
          ar: "عملية تحويل تُسطّح البنية المتداخلة `Optional<Optional<U>>` إلى `Optional<U>` واحد.",
          en: "A transformation operation that flattens a nested `Optional<Optional<U>>` into a single `Optional<U>`.",
        },
      },
      {
        term: "Fail-Closed",
        definition: {
          ar: "مبدأ أمني يعني رفض العملية أو إرجاع حالة مقيدة آمنة عند غياب بيانات التحقق أو الصلاحية.",
          en: "A security principle where missing validation or authorization data defaults to denying access safely.",
        },
      },
      {
        term: "OptionalInt",
        definition: {
          ar: "نسخة مخصّصة من `Optional` للنوع البدائي `int` لتجنّب تكلفة التغليف (boxing).",
          en: "A primitive specialization of `Optional` for `int` values that avoids boxing overhead.",
        },
      },
    ],
    code: `import java.util.List;
import java.util.Map;
import java.util.Optional;

record Course(String code, String title, Optional<String> prerequisite) {}

public class OptionalLessonMain {
    public static void main(String[] args) {
        Map<String, Course> catalog = Map.of(
                "CS101", new Course("CS101", "Intro to Java", Optional.empty()),
                "CS201", new Course("CS201", "Core APIs", Optional.of("CS101"))
        );

        String prereq = Optional.ofNullable(catalog.get("CS201"))
                .flatMap(Course::prerequisite)
                .map(String::toUpperCase)
                .orElseGet(() -> "NONE");

        System.out.println("CS201 prerequisite: " + prereq);

        List<String> allPrereqs = catalog.values().stream()
                .map(Course::prerequisite)
                .flatMap(Optional::stream)
                .toList();

        System.out.println("Defined prerequisites: " + allPrereqs);
    }
}`,
    quiz: [
      {
        questionAr:
          "ما السلوك الصحيح عند استدعاء Optional.of(null) في Java 21؟",
        questionEn:
          "What happens when you call Optional.of(null) in Java 21?",
        optionsAr: [
          "يُعيد Optional.empty() دون أخطاء.",
          "يرمي NullPointerException فورًا.",
          "يرمي IllegalArgumentException عند الاستخراج.",
          "يُنشئ Optional يحتوي النص \"null\".",
        ],
        optionsEn: [
          "It returns Optional.empty() silently.",
          "It throws NullPointerException immediately.",
          "It throws IllegalArgumentException when unwrapped.",
          "It creates an Optional containing the string \"null\".",
        ],
        answer: 1,
        explanationAr:
          "الدالة Optional.of تتطلب قيمة غير فارغة وترمي NullPointerException فورًا إذا مرّرت لها null؛ بينما Optional.ofNullable هي التي تُعيد Optional.empty().",
        explanationEn:
          "Optional.of requires a non-null argument and fails fast with NullPointerException; use Optional.ofNullable when null should become Optional.empty().",
      },
      {
        questionAr:
          "لديك Optional<String> opt = Optional.of(\"OK\"). ما الفرق بين opt.orElse(load()) وopt.orElseGet(() -> load())؟",
        questionEn:
          "Given Optional<String> opt = Optional.of(\"OK\"), what is the difference between opt.orElse(load()) and opt.orElseGet(() -> load())?",
        optionsAr: [
          "لا يوجد أي فرق في التنفيذ أو الأداء.",
          "orElseGet تستدعي load() دائمًا بينما orElse لا تستدعيها.",
          "orElse تستدعي load() فورًا حتى لو كانت القيمة موجودة، بينما orElseGet تتجاهلها.",
          "orElse تعمل فقط مع القيم النصية بينما orElseGet للأرقام فقط.",
        ],
        optionsEn: [
          "There is no difference in execution or performance.",
          "orElseGet always calls load(), while orElse skips it.",
          "orElse evaluates load() eagerly even when a value is present, while orElseGet skips it.",
          "orElse works only for strings while orElseGet is numeric only.",
        ],
        answer: 2,
        explanationAr:
          "في Java تُقيّم وسائط الدالة قبل استدعائها، لذا تُنفّذ load() دائمًا مع orElse. أما orElseGet فتستلم Supplier وتستدعيه كسولًا عند الفراغ فقط.",
        explanationEn:
          "Java evaluates method arguments before invocation, so orElse always calls load(). orElseGet takes a Supplier and invokes it lazily only when empty.",
      },
      {
        questionAr:
          "متى نفضّل استخدام flatMap بدلًا من map على كائن Optional؟",
        questionEn:
          "When should you prefer flatMap over map on an Optional?",
        optionsAr: [
          "عندما يكون Optional فارغًا فقط.",
          "عندما تُعيد دالة التحويل نفسها Optional<U> لمنع تداخل Optional<Optional<U>>.",
          "عندما تريد تحويل Optional إلى مصفوفة بدائية.",
          "عندما تريد رمي استثناء عند غياب القيمة.",
        ],
        optionsEn: [
          "Only when the Optional is empty.",
          "When the mapping function itself returns Optional<U>, avoiding Optional<Optional<U>>.",
          "When converting an Optional into a primitive array.",
          "When throwing an exception on an empty Optional.",
        ],
        answer: 1,
        explanationAr:
          "تُسطّح flatMap النتيجة عندما يُعيد المحوّل Optional آخر، بينما تُبقي map النتيجة متداخلة.",
        explanationEn:
          "flatMap flattens a mapper that already returns an Optional, preventing double-wrapped Optional<Optional<U>> types.",
      },
      {
        questionAr:
          "أيّ من الاستخدامات التالية يُعدّ نمطًا مضادًا (Anti-pattern) عند العمل مع Optional؟",
        questionEn:
          "Which of the following is considered an anti-pattern when using Optional?",
        optionsAr: [
          "استخدام Optional كقيمة إرجاع لدالة بحث قد لا تجد عنصرًا.",
          "استخدام flatMap(Optional::stream) لتصفية قائمة من Optional.",
          "تخزين Optional كحقل داخل صنف أو تمريره كمعامل لدالة.",
          "استخدام orElseThrow مع استثناء واضح عند غياب قيمة حرجة.",
        ],
        optionsEn: [
          "Using Optional as the return type of a lookup method.",
          "Using flatMap(Optional::stream) to unwrap a list of Optionals.",
          "Storing Optional as a class field or passing it as a method parameter.",
          "Using orElseThrow with a contextual exception for critical missing data.",
        ],
        answer: 2,
        explanationAr:
          "Optional غير قابل للتسلسل ومصمّم لقيم الإرجاع فقط؛ تخزينه كحقل أو تمريره كمعامل يزيد التعقيد والتخصيصات دون فائدة حقيقية.",
        explanationEn:
          "Optional is not Serializable and was designed for return types; storing it in fields or accepting it as parameters adds overhead and clutter.",
      },
    ],
  },
  {
    slug: "java-io-nio-files-serialization",
    titleAr: "الإدخال والإخراج وNIO.2 وأمن الملفات",
    titleEn: "I/O, NIO.2, and File Security",
    summaryAr:
      "التعامل الحديث والآمن مع نظام الملفات في Java 21 باستخدام Path وFiles وtry-with-resources، والقراءة والكتابة المخزّنة بترميز UTF-8 الصريح، وتصفّح المجلدات بـ Files.walk وFiles.lines، والدفاع ضد ثغرة Path Traversal، وتجنّب فك التسلسل الأصلي غير الآمن.",
    summaryEn:
      "Work with the filesystem safely in Java 21 using Path, Files, and try-with-resources; perform buffered I/O with explicit UTF-8 charset; stream trees with Files.walk and Files.lines; prevent path traversal attacks with normalize() and startsWith(); and avoid unsafe native Java deserialization.",
    duration: "60 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم الاستثناءات المراقبة (Checked Exceptions) مثل IOException.",
      "إلمام بأساسيات واجهة Stream وإغلاق الموارد في Java.",
      "معرفة مبسّطة ببنية المسارات النسبية والمطلقة في أنظمة التشغيل (.. و/).",
    ],
    prerequisitesEn: [
      "Understanding of checked exceptions such as IOException.",
      "Familiarity with Java Streams and resource cleanup.",
      "Basic knowledge of relative and absolute filesystem paths (.. and /).",
    ],
    objectivesAr: [
      "إنشاء المسارات ومعالجتها بطريقة مستقلة عن نظام التشغيل باستخدام Path.of وFiles.",
      "استخدام try-with-resources لضمان إغلاق القنوات والمقابس وتدفقات الملفات حتى عند حدوث استثناء.",
      "تطبيق القراءة والكتابة المخزّنة (Buffered) مع تحديد StandardCharsets.UTF_8 صراحةً دائمًا.",
      "استخدام Files.walk وFiles.lines بكفاءة دون تسريب مقابض الملفات (File Descriptors).",
      "حماية التطبيق من هجمات Path Traversal باستخدام toAbsolutePath().normalize() وstartsWith()، وتبرير تجنّب ObjectInputStream على البيانات غير الموثوقة.",
    ],
    objectivesEn: [
      "Construct and inspect OS-independent paths using Path.of and the Files utility class.",
      "Guarantee deterministic resource cleanup with try-with-resources even when exceptions occur.",
      "Perform buffered reading and writing with an explicit StandardCharsets.UTF_8 charset.",
      "Traverse directory trees and stream file lines safely with Files.walk and Files.lines without leaking file descriptors.",
      "Defend against path traversal using toAbsolutePath().normalize() + startsWith(), and avoid unsafe native Java deserialization in favor of JSON/safe DTOs.",
    ],
    explanationAr: [
      "مقارنةً بالصنف القديم `java.io.File` الذي يعاني من قصور في رسائل الخطأ وضعف دعم الروابط الرمزية، قدّمت منصة Java واجهة **NIO.2** (`java.nio.file`) بوصفها المعيار الحديث للتعامل مع الملفات. يفصل هذا التصميم بوضوح بين تمثيل المسار (`Path`) وتنفيذ العمليات الفعلية عليه (`Files`).",
      "كل عملية إدخال وإخراج مع نظام الملفات تستهلك موارد من نظام التشغيل تُعرف بمقابض الملفات (File Descriptors). إذا لم يُغلق التدفق أو المورد عند حدوث خطأ، تتسرّب هذه المقابض حتى يعجز الخادم عن فتح ملفات جديدة. لهذا تُعدّ عبارة `try-with-resources` (مع أي صنف يطبّق `AutoCloseable`) إلزاميةً في الشيفرة الحديثة.",
      "يُعدّ نظام الملفات من أخطر أسطح الهجوم في تطبيقات الويب والخدمات الخلفية. فقد يستغل مهاجم اسم ملف مُرسل من المستخدم مثل `../../etc/passwd` للوصول إلى ملفات خارج المجلد المسموح (ثغرة **Path Traversal**)، أو يستفيد من تفاوت الترميز النصي لإفساد البيانات.",
      "أخيرًا، تُشكّل عملية فك التسلسل الأصلي في Java (`ObjectInputStream`) مصدرًا تاريخيًا لثغرات تنفيذ الشيفرة عن بُعد (RCE) عبر سلاسل الأدوات (Gadget Chains). لذلك تعتمد الأنظمة الحديثة على صيغ بيانات نصية أو مهيكلة غير تنفيذية مثل **JSON** مع كائنات نقل بيانات آمنة (`record` / DTOs) وتحقق صارم من الحقول.",
    ],
    explanationEn: [
      "Compared to the legacy `java.io.File` API—with weak error reporting and poor symlink handling—**NIO.2** (`java.nio.file`) is the modern Java standard for filesystem work. It cleanly separates path representation (`Path`) from filesystem operations (`Files`).",
      "Every open file stream holds a scarce operating system file descriptor. Failing to close resources on an exception path leaks descriptors until the process can no longer open files or sockets. Using `try-with-resources` on every `AutoCloseable` resource is therefore mandatory in modern Java.",
      "The filesystem is also a high-risk security boundary. Unvalidated user-supplied filenames containing `../../` can escape an intended directory (**Path Traversal**), and omitting an explicit charset can silently corrupt multilingual text across platforms.",
      "Finally, native Java deserialization (`ObjectInputStream`) has a well-documented history of remote code execution vulnerabilities via gadget chains. Modern systems avoid deserializing untrusted Java streams altogether, choosing declarative data formats such as **JSON** mapped into validated, immutable DTOs or Java `record` types.",
    ],
    sections: [
      {
        title: {
          ar: "أساسيات Path وFiles وترميز UTF-8 الصريح",
          en: "Path, Files, and explicit UTF-8 buffered I/O",
        },
        paragraphs: {
          ar: [
            "يُنشأ المسار عبر `Path.of(...)` الذي يتكيّف تلقائيًا مع فاصل المجلدات في النظام (`/` على Linux/macOS و`\\` على Windows). وعند قراءة أو كتابة الملفات الصغيرة دفعةً واحدة، يمكنك استخدام `Files.writeString` و`Files.readString` مع تمرير `StandardCharsets.UTF_8` دائمًا.",
            "أما للملفات الكبيرة أو السجلات المستمرة، فتجنّب تحميل الملف كاملًا في الذاكرة؛ واستخدم بدلًا من ذلك `Files.newBufferedWriter` و`Files.newBufferedReader` داخل `try-with-resources` لمعالجة المحتوى سطرًا بسطر بأقل استهلاك للذاكرة.",
          ],
          en: [
            "Create paths using `Path.of(...)`, which handles platform separators automatically. For small configuration or text files, `Files.writeString` and `Files.readString` are concise—just pass `StandardCharsets.UTF_8` explicitly every time.",
            "For large logs or data files, avoid loading the entire file into heap memory. Use `Files.newBufferedWriter` and `Files.newBufferedReader` inside `try-with-resources` to stream content line by line with bounded memory usage.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class NioBufferedDemo {
    public static void main(String[] args) throws IOException {
        Path tempDir = Files.createTempDirectory("sanad-io-");
        Path file = tempDir.resolve("greeting.txt");

        try (BufferedWriter writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {
            writer.write("مرحبًا من Sanad Academy");
            writer.newLine();
            writer.write("Java 21 NIO.2 with explicit UTF-8");
        }

        try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
            String line;
            int lineNo = 1;
            while ((line = reader.readLine()) != null) {
                System.out.println(lineNo++ + ": " + line);
            }
        } finally {
            Files.deleteIfExists(file);
            Files.deleteIfExists(tempDir);
        }
    }
}`,
          explanation: {
            ar: "كل من `BufferedWriter` و`BufferedReader` يُفتح داخل `try-with-resources` فيُغلق تلقائيًا عند انتهاء الكتلة أو حدوث خطأ، مع ترميز `StandardCharsets.UTF_8` الصريح للنصوص العربية والإنجليزية.",
            en: "Both `BufferedWriter` and `BufferedReader` are managed by `try-with-resources` so descriptors close deterministically, and `StandardCharsets.UTF_8` guarantees consistent multilingual encoding.",
          },
          expectedOutput: `1: مرحبًا من Sanad Academy
2: Java 21 NIO.2 with explicit UTF-8`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "UTF-8 افتراضي منذ Java 18 لكن التحديد الصريح أفضل",
            en: "UTF-8 became default in Java 18, yet explicit beats implicit",
          },
          body: {
            ar: "رغم أن JEP 400 جعلت UTF-8 الترميز الافتراضي في Java 18+، فإن تحديد `StandardCharsets.UTF_8` صراحةً يجعل نيتك واضحة ويحمي الشيفرة إذا شُغّلت على إصدارات أقدم أو مع متغير بيئة مخصّص `file.encoding`.",
            en: "Although JEP 400 made UTF-8 the default charset in Java 18+, passing `StandardCharsets.UTF_8` explicitly documents intent and protects against custom `file.encoding` JVM overrides or older runtimes.",
          },
        },
      },
      {
        title: {
          ar: "تصفّح الملفات والأسطر بكفاءة عبر Files.walk وFiles.lines",
          en: "Streaming directories and lines with Files.walk and Files.lines",
        },
        paragraphs: {
          ar: [
            "تُعيد الدالتان `Files.walk(startDir)` و`Files.lines(file, charset)` تدفقًا كسولًا (`Stream<Path>` و`Stream<String>`). بخلاف `Stream` المأخوذ من `List`، فإن التدفقات العائدة من `Files` **تمتلك مقبض ملف مفتوحًا في نظام التشغيل**.",
            "لهذا السبب، **يجب دائمًا** وضع `Files.walk` و`Files.lines` داخل `try-with-resources` لإغلاق التدفق فور الانتهاء منه. كما يُنصح بتمرير `maxDepth` لـ `Files.walk` لتفادي مسح شجرة مجلدات عميقة جدًا قد تُنهك الخادم.",
          ],
          en: [
            "`Files.walk(startDir)` and `Files.lines(file, charset)` return lazy streams (`Stream<Path>` and `Stream<String>`). Unlike collection-backed streams, streams returned by `Files` **hold open OS directory or file handles**.",
            "You must **always** wrap `Files.walk` and `Files.lines` in `try-with-resources` so those handles are released promptly. Passing a `maxDepth` argument to `Files.walk` also prevents runaway traversal on deeply nested trees.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;

public class NioStreamDemo {
    public static void main(String[] args) throws IOException {
        Path root = Files.createTempDirectory("sanad-tree-");
        Path logFile = root.resolve("app.log");
        Files.writeString(logFile, "INFO started\nERROR timeout\nINFO ok\nERROR retry\n", StandardCharsets.UTF_8);

        try (Stream<Path> paths = Files.walk(root, 2)) {
            List<String> files = paths
                    .filter(Files::isRegularFile)
                    .map(p -> root.relativize(p).toString())
                    .sorted()
                    .toList();
            System.out.println("Files: " + files);
        }

        try (Stream<String> lines = Files.lines(logFile, StandardCharsets.UTF_8)) {
            long errors = lines.filter(line -> line.startsWith("ERROR")).count();
            System.out.println("ERROR lines: " + errors);
        } finally {
            Files.deleteIfExists(logFile);
            Files.deleteIfExists(root);
        }
    }
}`,
          explanation: {
            ar: "تم إغلاق كل من `paths` و`lines` تلقائيًا بواسطة `try-with-resources` رغم أن كليهما من النوع `Stream`.",
            en: "Both `paths` and `lines` are closed automatically by `try-with-resources` because `Stream` extends `AutoCloseable`.",
          },
          expectedOutput: `Files: [app.log]
ERROR lines: 2`,
        },
      },
      {
        title: {
          ar: "الدفاع ضد ثغرة اجتياز المسار (Path Traversal)",
          en: "Defending against Path Traversal attacks",
        },
        paragraphs: {
          ar: [
            "عندما يقبل خادمك اسم ملف من المستخدم (مثل طلب تنزيل تقرير أو حفظ مرفق)، لا تدمج السلسلة النصية مباشرةً مع المجلد الأساسي دون تحقق. قد يُرسل مهاجم مسارًا مثل `../../secret/keys.txt` فيقوم `baseDir.resolve(userInput)` بالخروج خارج المجلد المسموح.",
            "الحل القياسي الآمن في Java يتكون من ثلاث خطوات: (1) تحويل المجلد الأساسي إلى مسار مطلق ومُطبّع عبر `baseDir.toAbsolutePath().normalize()`، (2) دمج مُدخل المستخدم ثم تطبيعه عبر `base.resolve(userInput).normalize()` لإزالة أي `..` أو `.`، (3) التحقق بـ `resolved.startsWith(base)` (وليس `String.startsWith` النصي الذي يُمكن خداعه بمجلد مشابه الاسم مثل `/data/uploads_private` مقابل `/data/uploads`).",
          ],
          en: [
            "Whenever a server accepts a filename from a user (such as downloading a report or saving an upload), never trust raw string concatenation or unchecked `resolve()`. An attacker sending `../../secret/keys.txt` can escape the intended base directory.",
            "The standard defense in Java has three steps: (1) compute `Path base = baseDir.toAbsolutePath().normalize()`, (2) compute `Path target = base.resolve(userInput).normalize()` to collapse any `..` or `.` segments, and (3) enforce `target.startsWith(base)` using `Path.startsWith`—not `String.startsWith`, which can be bypassed by sibling prefixes like `/data/uploads_private` vs. `/data/uploads`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.nio.file.Path;

public class SafePathDemo {
    static Path resolveSafely(Path baseDir, String userInput) {
        if (userInput == null || userInput.isBlank() || userInput.contains("\\0")) {
            throw new IllegalArgumentException("Invalid file name");
        }
        Path base = baseDir.toAbsolutePath().normalize();
        Path resolved = base.resolve(userInput).normalize();
        if (!resolved.startsWith(base) || resolved.equals(base)) {
            throw new SecurityException("Path traversal blocked: " + userInput);
        }
        return resolved;
    }

    public static void main(String[] args) {
        Path uploads = Path.of("/srv/sanad/uploads");
        System.out.println("Safe: " + resolveSafely(uploads, "reports/2026.pdf"));

        for (String attempt : new String[]{"../../etc/passwd", "../uploads_secret/key.pem"}) {
            try {
                resolveSafely(uploads, attempt);
            } catch (SecurityException ex) {
                System.out.println("Blocked -> " + ex.getMessage());
            }
        }
    }
}`,
          explanation: {
            ar: "لاحظ كيف تصدّى `Path.startsWith(base)` حتى للهجوم المخادع `../uploads_secret/key.pem` لأن المقارنة تتم على مستوى مقاطع المسار (Path segments) لا الأحرف.",
            en: "`Path.startsWith(base)` blocks even the tricky sibling-directory prefix `../uploads_secret/key.pem` because it compares path segments, not raw string prefixes.",
          },
          expectedOutput: `Safe: /srv/sanad/uploads/reports/2026.pdf
Blocked -> Path traversal blocked: ../../etc/passwd
Blocked -> Path traversal blocked: ../uploads_secret/key.pem`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: Path Traversal والروابط الرمزية (Symlinks)",
            en: "Security callout: Path Traversal and symbolic links",
          },
          body: {
            ar: "استخدم دائمًا `normalize()` مع `Path.startsWith()` للتحقق المنطقي قبل أي عملية قراءة أو كتابة. وإذا كان المجلد قد يحتوي روابط رمزية (symlinks) أنشأها مستخدمون، فاستدعِ `toRealPath()` أيضًا لحلّ الروابط على القرص والتحقق من الوجهة الحقيقية داخل المجلد الأساسي.",
            en: "Always pair `normalize()` with `Path.startsWith()` before touching disk. If untrusted users can create symbolic links inside the base directory, also verify `toRealPath()` on existing files to confirm the resolved real target remains inside `baseDir`.",
          },
        },
      },
      {
        title: {
          ar: "تجنّب فك التسلسل الأصلي غير الآمن (Unsafe Deserialization)",
          en: "Avoiding unsafe native Java deserialization",
        },
        paragraphs: {
          ar: [
            "يسمح `ObjectInputStream.readObject()` بتحويل بايتات ثنائية إلى كائنات Java مباشرةً، لكنه أثناء ذلك يُنشئ أصنافًا موجودة على الـ classpath ويُنفّذ دوالها الخاصة مثل `readObject` تلقائيًا قبل أن يتحقق تطبيقك من نوع الكائن. هذا هو جذر ثغرات فك التسلسل غير الآمن التي قد تؤدي إلى **تنفيذ شيفرة عن بُعد (RCE)**.",
            "لذلك فإن القاعدة الأمنية الصارمة في Java 21 هي: **لا تقم أبدًا بفك تسلسل بيانات غير موثوقة باستخدام `ObjectInputStream`**. استخدم بدلًا من ذلك صيغ تبادل بيانات غير تنفيذية مثل **JSON** مع كائنات نقل بيانات آمنة (`record` / DTO) وتحقّق من صحة كل حقل بعد القراءة. وإذا اضطررت تاريخيًا لقراءة تيار Java داخلي موثوق، فقيّده بصرامة عبر `ObjectInputFilter` (JEP 290/415).",
          ],
          en: [
            "`ObjectInputStream.readObject()` reconstructs arbitrary Java object graphs from bytes and executes class hooks such as `readObject` **before** your application can inspect the resulting type. Attackers exploit this via gadget chains on the classpath to achieve **Remote Code Execution (RCE)**.",
            "The non-negotiable rule in Java 21 is: **never deserialize untrusted data with `ObjectInputStream`**. Use declarative, non-executable formats such as **JSON** mapped into validated `record` DTOs instead. Only when maintaining legacy internal systems should you constrain `ObjectInputStream` with a strict allowlist `ObjectInputFilter`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة بين التسلسل الأصلي في Java والبدائل الآمنة",
            en: "Comparison: native Java serialization vs. safe alternatives",
          },
          headers: {
            ar: ["الأسلوب", "مستوى الأمان", "التوصية في المشاريع الجديدة"],
            en: ["Approach", "Security Posture", "Recommendation for New Projects"],
          },
          rows: [
            {
              cellsAr: [
                "ObjectInputStream (غير مقيّد)",
                "خطر حرج (RCE عبر Gadget Chains)",
                "ممنوع تمامًا للبيانات الخارجية أو الشبكية.",
              ],
              cellsEn: [
                "ObjectInputStream (unfiltered)",
                "Critical risk (RCE via gadget chains)",
                "Strictly prohibited for untrusted or network data.",
              ],
            },
            {
              cellsAr: [
                "JSON + Record/DTO متحقق منه",
                "آمن (بيانات فقط بلا تنفيذ)",
                "الخيار الافتراضي الموصى به لواجهات API والملفات.",
              ],
              cellsEn: [
                "JSON + validated Record/DTO",
                "Safe (data-only, no code execution)",
                "Recommended default for APIs and file persistence.",
              ],
            },
            {
              cellsAr: [
                "ObjectInputFilter (Allowlist)",
                "متوسط (دفاع بالعمق فقط)",
                "للأنظمة القديمة التي يتعذّر ترحيلها فورًا فقط.",
              ],
              cellsEn: [
                "ObjectInputFilter (allowlist)",
                "Moderate (defense-in-depth)",
                "Only for legacy internal systems pending migration.",
              ],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.Objects;

// Safe DTO representing data parsed from JSON instead of ObjectInputStream
record ExportRequest(String reportName, int year) {
    ExportRequest {
        Objects.requireNonNull(reportName, "reportName is required");
        if (!reportName.matches("[a-zA-Z0-9_-]{1,40}")) {
            throw new IllegalArgumentException("Unsafe reportName: " + reportName);
        }
        if (year < 2000 || year > 2100) {
            throw new IllegalArgumentException("Invalid year: " + year);
        }
    }
}

public class SafeDtoDemo {
    public static void main(String[] args) {
        ExportRequest valid = new ExportRequest("grades_q1", 2026);
        System.out.println("Accepted DTO: " + valid);

        try {
            new ExportRequest("../../etc/passwd", 2026);
        } catch (IllegalArgumentException ex) {
            System.out.println("Rejected input: " + ex.getMessage());
        }
    }
}`,
          explanation: {
            ar: "المُنشئ المدمج (Compact Constructor) في `record` يضمن التحقق الفوري من القيم القادمة من صيغة بيانات آمنة مثل JSON قبل أن تدخل منطق التطبيق.",
            en: "The compact constructor of a `record` validates fields parsed from safe data formats like JSON before they ever enter business logic.",
          },
          expectedOutput: `Accepted DTO: ExportRequest[reportName=grades_q1, year=2026]
Rejected input: Unsafe reportName: ../../etc/passwd`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية غير قابلة للتفاوض",
            en: "Non-negotiable deserialization rule",
          },
          body: {
            ar: "لا تستقبل تيارات `ObjectInputStream` من الشبكة أو من ملفات يرفعها المستخدمون أو من ملفات تعريف الارتباط (Cookies). اعتمد على JSON مع قوائم حقول صارمة وتحقق في المُنشئ.",
            en: "Never pass network payloads, user-uploaded files, or cookies to `ObjectInputStream`. Prefer strict JSON schemas mapped to validated DTOs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان try-with-resources حول Files.walk أو Files.lines",
          en: "Forgetting try-with-resources around Files.walk or Files.lines",
        },
        body: {
          ar: "يظن كثير من المبتدئين أن `Stream` لا يحتاج إغلاقًا أبدًا. في الواقع، التدفقات الناتجة من `Files` تفتح موارد من نظام التشغيل وتسرّب File Descriptors إذا لم تُغلق عبر `try-with-resources`.",
          en: "Many developers assume streams never need closing. Streams returned by `Files` hold open OS descriptors and leak resources unless wrapped in `try-with-resources`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام String.startsWith بدلًا من Path.startsWith للتحقق من المسار",
          en: "Using String.startsWith instead of Path.startsWith",
        },
        body: {
          ar: "المقارنة النصية `\"/var/data_secret/a\".startsWith(\"/var/data\")` تُعيد `true` خطأً! استخدم دائمًا `Path.startsWith(Path)` لأنها تقارن المقاطع الفعلية للمسار.",
          en: "The string check `\"/var/data_secret/a\".startsWith(\"/var/data\")` falsely returns `true`! Always use `Path.startsWith(Path)` so comparison operates on path segments.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محلّل مسارات آمن لخدمة تحميل ملفات",
          en: "Exercise 1: Safe path resolver for a file download service",
        },
        prompt: {
          ar: "اكتب دالة `resolveDownload(Path root, String requested)` تمنع أي اجتياز مسار (Path Traversal)، وترفض الملفات التي لا تنتهي بامتداد `.txt`، وتتأكد أن المسار النهائي ملف عادي موجود داخل `root`.",
          en: "Write `resolveDownload(Path root, String requested)` that blocks path traversal, accepts only `.txt` files, and ensures the target is an existing regular file inside `root`.",
        },
        requirements: {
          ar: [
            "استخدم `toAbsolutePath().normalize()` و`Path.startsWith`.",
            "ارمِ `SecurityException` عند محاولة الخروج عن `root`.",
            "اختبر المسار الشرعي ومسار `../` ومسارًا بامتداد `.sh`.",
          ],
          en: [
            "Use `toAbsolutePath().normalize()` and `Path.startsWith`.",
            "Throw `SecurityException` on escape attempts outside `root`.",
            "Test a valid file, a `../` traversal attempt, and a disallowed `.sh` extension.",
          ],
        },
        hint: {
          ar: "افحص `resolved.startsWith(base)` أولًا، ثم افحص الامتداد بـ `resolved.getFileName().toString().endsWith(\".txt\")` ثم `Files.isRegularFile(resolved)`.",
          en: "Check `resolved.startsWith(base)` first, then validate the `.txt` suffix and `Files.isRegularFile(resolved)`.",
        },
        solution: {
          language: "java",
          code: `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class SafeDownloadExercise {
    static Path resolveDownload(Path root, String requested) {
        if (requested == null || requested.isBlank() || requested.contains("\\0")) {
            throw new IllegalArgumentException("Invalid path");
        }
        Path base = root.toAbsolutePath().normalize();
        Path resolved = base.resolve(requested).normalize();
        if (!resolved.startsWith(base) || resolved.equals(base)) {
            throw new SecurityException("Traversal blocked: " + requested);
        }
        if (!resolved.getFileName().toString().endsWith(".txt")) {
            throw new IllegalArgumentException("Only .txt files allowed");
        }
        if (!Files.isRegularFile(resolved)) {
            throw new IllegalArgumentException("File does not exist");
        }
        return resolved;
    }

    public static void main(String[] args) throws IOException {
        Path root = Files.createTempDirectory("sanad-dl-");
        Path ok = root.resolve("notes.txt");
        Files.writeString(ok, "Lesson notes", StandardCharsets.UTF_8);

        try {
            System.out.println("Allowed: " + resolveDownload(root, "notes.txt").getFileName());
            try { resolveDownload(root, "../secret.txt"); }
            catch (SecurityException e) { System.out.println("Blocked: " + e.getMessage()); }
            try { resolveDownload(root, "run.sh"); }
            catch (IllegalArgumentException e) { System.out.println("Rejected: " + e.getMessage()); }
        } finally {
            Files.deleteIfExists(ok);
            Files.deleteIfExists(root);
        }
    }
}`,
          explanation: {
            ar: "يجمع الحل بين التحقق البنيوي من المسار (`normalize` + `startsWith`) وقائمة بيضاء للامتداد (`.txt`) والتأكد من كون الهدف ملفًا عاديًا.",
            en: "The solution layers canonical path containment (`normalize` + `startsWith`), an extension allowlist (`.txt`), and a regular-file check.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قراءة سجلّات وتجميع إحصائيات بترميز UTF-8",
          en: "Exercise 2: Streaming UTF-8 log aggregation",
        },
        prompt: {
          ar: "اكتب دالة `countByLevel(Path logFile)` تقرأ ملف سجلّات نصيًا بترميز `UTF-8` باستخدام `Files.lines` داخل `try-with-resources`، وتُعيد `Map<String, Long>` تحسب عدد الأسطر لكل مستوى (`INFO`، `WARN`، `ERROR`).",
          en: "Write `countByLevel(Path logFile)` that streams a UTF-8 log file using `Files.lines` inside `try-with-resources` and returns a `Map<String, Long>` counting entries per level (`INFO`, `WARN`, `ERROR`).",
        },
        requirements: {
          ar: [
            "تحديد `StandardCharsets.UTF_8` صراحةً.",
            "استخدام `try-with-resources` لإغلاق `Stream<String>`.",
            "تجاهل الأسطر الفارغة.",
          ],
          en: [
            "Specify `StandardCharsets.UTF_8` explicitly.",
            "Wrap `Stream<String>` in `try-with-resources`.",
            "Skip blank lines.",
          ],
        },
        hint: {
          ar: "استخدم `Collectors.groupingBy(line -> line.split(\" \")[0], Collectors.counting())`.",
          en: "Use `Collectors.groupingBy(line -> line.split(\" \")[0], Collectors.counting())`.",
        },
        solution: {
          language: "java",
          code: `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class LogCounterExercise {
    static Map<String, Long> countByLevel(Path logFile) throws IOException {
        try (Stream<String> lines = Files.lines(logFile, StandardCharsets.UTF_8)) {
            return lines
                    .filter(line -> !line.isBlank())
                    .map(line -> line.split(" ", 2)[0])
                    .collect(Collectors.groupingBy(level -> level, TreeMap::new, Collectors.counting()));
        }
    }

    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("sanad-log-", ".log");
        Files.writeString(file, "INFO boot\nWARN cache miss\nERROR timeout\n\nINFO ready\n", StandardCharsets.UTF_8);
        try {
            System.out.println(countByLevel(file));
        } finally {
            Files.deleteIfExists(file);
        }
    }
}`,
          explanation: {
            ar: "تُعالج `Files.lines` الملف كسولًا سطرًا بسطر وتُغلق مقبض الملف تلقائيًا عند الخروج من `try-with-resources`، مع ترتيب المفاتيح في `TreeMap` لسهولة العرض.",
            en: "`Files.lines` streams lines lazily and releases the descriptor on exit from `try-with-resources`, storing counts in a sorted `TreeMap`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم واجهة NIO.2 الحديثة (`Path` و`Files`) بدلًا من الصنف القديم `java.io.File`.",
      "ضَع دائمًا الموارد بما فيها `Files.walk` و`Files.lines` داخل `try-with-resources` لمنع تسريب مقابض الملفات.",
      "مرّر `StandardCharsets.UTF_8` صراحةً في كل عملية قراءة أو كتابة نصية.",
      "احمِ التطبيق من Path Traversal باستخدام `toAbsolutePath().normalize()` متبوعًا بـ `Path.startsWith(base)`.",
      "لا تقم بفك تسلسل تيارات Java الأصلية (`ObjectInputStream`) من مصادر غير موثوقة؛ استخدم JSON وDTOs متحقَّقًا منها.",
    ],
    takeawaysEn: [
      "Prefer modern NIO.2 (`Path` and `Files`) over the legacy `java.io.File` API.",
      "Always wrap I/O resources—including `Files.walk` and `Files.lines`—in `try-with-resources` to prevent descriptor leaks.",
      "Pass `StandardCharsets.UTF_8` explicitly on every text read and write operation.",
      "Defend against path traversal using `toAbsolutePath().normalize()` followed by `Path.startsWith(base)`.",
      "Never deserialize untrusted Java streams with `ObjectInputStream`; use JSON and validated DTOs instead.",
    ],
    glossary: [
      {
        term: "NIO.2",
        definition: {
          ar: "واجهة الملفات الحديثة في Java (`java.nio.file`) التي تقدّم `Path` و`Files` ودعم التدفقات والروابط الرمزية.",
          en: "Java's modern filesystem API (`java.nio.file`) providing `Path`, `Files`, stream traversal, and symlink support.",
        },
      },
      {
        term: "try-with-resources",
        definition: {
          ar: "بنية نحوية تُغلق تلقائيًا كل مورد يطبّق `AutoCloseable` عند انتهاء الكتلة أو وقوع استثناء.",
          en: "A language construct that automatically closes any `AutoCloseable` resource when exiting the block, normally or via exception.",
        },
      },
      {
        term: "Path Traversal",
        definition: {
          ar: "ثغرة أمنية يستغل فيها المهاجم رموزًا مثل `../` للوصول إلى ملفات خارج المجلد المسموح.",
          en: "A vulnerability where attacker-controlled segments like `../` escape an intended base directory to access unauthorized files.",
        },
      },
      {
        term: "Unsafe Deserialization",
        definition: {
          ar: "فك تسلسل بيانات ثنائية غير موثوقة عبر `ObjectInputStream` مما قد يؤدي إلى تنفيذ شيفرة عن بُعد (RCE).",
          en: "Deserializing untrusted binary data via `ObjectInputStream`, risking remote code execution through gadget chains.",
        },
      },
      {
        term: "Charset (UTF-8)",
        definition: {
          ar: "ترميز قياسي يحوّل الأحرف (بما فيها العربية) إلى بايتات والعكس بطريقة موحّدة عبر الأنظمة.",
          en: "A standard character encoding mapping Unicode text (including Arabic) to bytes consistently across platforms.",
        },
      },
    ],
    code: `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class NioSecurityMain {
    static Path safeResolve(Path baseDir, String relativeName) {
        Path base = baseDir.toAbsolutePath().normalize();
        Path target = base.resolve(relativeName).normalize();
        if (!target.startsWith(base) || target.equals(base)) {
            throw new SecurityException("Blocked path: " + relativeName);
        }
        return target;
    }

    public static void main(String[] args) throws IOException {
        Path workspace = Files.createTempDirectory("sanad-nio-");
        Path doc = safeResolve(workspace, "lesson.txt");
        Files.writeString(doc, "UTF-8: أمن الملفات في Java 21\\nLine 2", StandardCharsets.UTF_8);

        try (Stream<String> lines = Files.lines(doc, StandardCharsets.UTF_8)) {
            lines.forEach(System.out::println);
        } finally {
            Files.deleteIfExists(doc);
            Files.deleteIfExists(workspace);
        }
    }
}`,
    quiz: [
      {
        questionAr:
          "لماذا يجب وضع استدعاء Files.lines(path, StandardCharsets.UTF_8) داخل try-with-resources؟",
        questionEn:
          "Why must Files.lines(path, StandardCharsets.UTF_8) be wrapped in try-with-resources?",
        optionsAr: [
          "لأن الدالة لا تعمل دون وجود كتلة try-with-resources في المترجم.",
          "لأن التدفق الناتج يحتفظ بمقبض ملف مفتوح في نظام التشغيل ويجب إغلاقه لمنع تسريب الموارد.",
          "لتسريع قراءة الملف بمقدار الضعف تلقائيًا.",
          "لتفعيل الترميز UTF-8 أثناء القراءة.",
        ],
        optionsEn: [
          "Because the compiler refuses to compile Files.lines otherwise.",
          "Because the returned Stream holds an open OS file descriptor that must be closed to avoid leaks.",
          "To automatically double file reading speed.",
          "To activate UTF-8 decoding.",
        ],
        answer: 1,
        explanationAr:
          "بخلاف Streams القادمة من List، فإن تدفقات Files تفتح مقبض ملف فعليًا ويجب إغلاقها فور الانتهاء عبر try-with-resources.",
        explanationEn:
          "Unlike collection streams, Streams from Files hold open OS handles and leak descriptors unless closed via try-with-resources.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لمنع ثغرة Path Traversal عند دمج baseDir مع اسم ملف userInput؟",
        questionEn:
          "What is the proper way to defend against path traversal when combining baseDir with userInput?",
        optionsAr: [
          "دمج السلسلتين نصيًا وفحص !result.contains(\"..\") فقط.",
          "استدعاء toAbsolutePath().normalize() ثم التحقق بـ resolved.startsWith(base) على مستوى Path.",
          "تحويل الاسم إلى أحرف صغيرة فقط قبل القراءة.",
          "استخدام String.startsWith على المسار النسبي.",
        ],
        optionsEn: [
          "Concatenate strings and only check !result.contains(\"..\").",
          "Normalize both with toAbsolutePath().normalize() and verify resolved.startsWith(base) using Path.startsWith.",
          "Lowercase the filename before opening it.",
          "Call String.startsWith on the relative path.",
        ],
        answer: 1,
        explanationAr:
          "التطبيع بـ normalize() يزيل مقاطع .. ثم تقارن Path.startsWith(base) مقاطع المسار بدقة لمنع الخروج أو خداع البادئة النصية.",
        explanationEn:
          "Normalizing collapses traversal segments and Path.startsWith compares actual path segments, preventing escapes and sibling-prefix bypasses.",
      },
      {
        questionAr:
          "لماذا يُعدّ استخدام ObjectInputStream لقراءة بيانات غير موثوقة خطرًا أمنيًا جسيمًا؟",
        questionEn:
          "Why is using ObjectInputStream on untrusted data a severe security risk?",
        optionsAr: [
          "لأنه لا يدعم ترميز UTF-8.",
          "لأنه بطيء في قراءة الأعداد الصحيحة فقط.",
          "لأنه قد يُنشئ أصنافًا اعتباطية ويُنفّذ دوال readObject قبل التحقق، مما يسمح بتنفيذ شيفرة عن بُعد (RCE).",
          "لأنه يحذف الملفات الأصلية بعد القراءة.",
        ],
        optionsEn: [
          "Because it does not support UTF-8.",
          "Because it is only slow for reading integers.",
          "Because it can instantiate arbitrary classes and invoke readObject hooks before validation, enabling RCE.",
          "Because it deletes source files after reading.",
        ],
        answer: 2,
        explanationAr:
          "فك التسلسل الأصلي غير المقيّد يُمكّن المهاجمين من تشغيل Gadget Chains موجودة على الـ classpath قبل وصول البيانات إلى كودك.",
        explanationEn:
          "Unfiltered native deserialization lets attackers trigger classpath gadget chains before application code ever validates the object type.",
      },
      {
        questionAr:
          "ما أفضل بديل لنقل البيانات بين الخادم والعميل أو حفظها في ملفات بدلًا من ObjectInputStream؟",
        questionEn:
          "What is the recommended alternative to ObjectInputStream for exchanging or storing structured data?",
        optionsAr: [
          "استخدام JSON مع كائنات نقل بيانات آمنة (record / DTO) والتحقق من الحقول.",
          "إخفاء بايتات ObjectInputStream باستخدام Base64.",
          "إزالة فحوص الإدخال لتسريع عملية القراءة.",
          "حفظ البيانات في متغير static مشترك.",
        ],
        optionsEn: [
          "Using JSON mapped to validated record/DTO types.",
          "Encoding ObjectInputStream bytes in Base64.",
          "Removing input validation to speed up parsing.",
          "Storing raw payloads in a shared static field.",
        ],
        answer: 0,
        explanationAr:
          "الصيغ التصريحية غير التنفيذية مثل JSON مع التحقق من قيم DTOs تُزيل سطح هجوم سلاسل الأدوات تمامًا. أما Base64 فهو ترميز لا حماية.",
        explanationEn:
          "Data-only formats like JSON paired with validated DTOs eliminate gadget-chain execution; Base64 is merely encoding, not security.",
      },
    ],
  },
  {
    slug: "java-datetime-api-localization",
    titleAr: "واجهة التاريخ والوقت java.time والتوطين",
    titleEn: "The java.time API and Localization",
    summaryAr:
      "إتقان حزمة java.time غير القابلة للتغيير في Java 21، والتمييز بين LocalDate وLocalTime وLocalDateTime وInstant وZonedDateTime وOffsetDateTime، والفرق بين Duration وPeriod، وتنسيق التواريخ بـ DateTimeFormatter، وتفادي فخاخ التوقيت الصيفي DST، وتخزين الطوابع الزمنية بتوقيت UTC.",
    summaryEn:
      "Master Java 21's immutable java.time API: choosing accurately among LocalDate, LocalTime, LocalDateTime, Instant, ZonedDateTime, and OffsetDateTime; distinguishing Duration from Period; formatting with DateTimeFormatter; avoiding DST pitfalls; and storing UTC timestamps formatted per user Locale and ZoneId.",
    duration: "55 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/package-summary.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم مفهوم الكائنات غير القابلة للتغيير (Immutability) في Java.",
      "إلمام مبدئي بفكرة المناطق الزمنية والتوقيت العالمي المنسّق (UTC).",
      "معرفة أساسية بالأنواع الرقمية والاستثناءات وقت التشغيل.",
    ],
    prerequisitesEn: [
      "Understanding of immutable objects in Java.",
      "Basic familiarity with time zones and Coordinated Universal Time (UTC).",
      "General comfort with numeric types and runtime exceptions.",
    ],
    objectivesAr: [
      "اختيار النوع الزمني الأنسب لكل حالة عمل بين LocalDate وLocalTime وLocalDateTime وInstant وOffsetDateTime وZonedDateTime.",
      "التمييز الدقيق بين Duration (الوقت الآلي الدقيق) وPeriod (الوحدات التقويمية مثل الأيام والشهور والسنوات).",
      "تنسيق وتحليل التواريخ بأمان عبر خيوط متعددة باستخدام DateTimeFormatter وLocale.",
      "تفسير مخاطر التوقيت الصيفي (DST) عند حدوث الفجوات والتداخلات الزمنية.",
      "تطبيق أفضل ممارسات الأنظمة الموزعة: تخزين الطوابع الزمنية بـ UTC (Instant) وتحويلها للعرض حسب ZoneId وLocale المستخدم.",
    ],
    objectivesEn: [
      "Select the right temporal type among LocalDate, LocalTime, LocalDateTime, Instant, OffsetDateTime, and ZonedDateTime.",
      "Distinguish machine-based Duration from calendar-based Period.",
      "Format and parse dates thread-safely using DateTimeFormatter and Locale.",
      "Explain daylight saving time (DST) gap and overlap pitfalls.",
      "Follow distributed-system best practice: store UTC timestamps (Instant) and render per user ZoneId and Locale.",
    ],
    explanationAr: [
      "عانت الأصناف القديمة `java.util.Date` و`SimpleDateFormat` من مشكلات تصميمية مزمنة: فهي قابلة للتغيير، وغير آمنة مع الخيوط المتعددة (`Thread-unsafe`)، وتبدأ الشهور فيها من الصفر (`0` = يناير). أصلحت حزمة **`java.time`** (المستلهمة من JSR-310) كل هذه العيوب جذريًا: جميع أصنافها **غير قابلة للتغيير وآمنة بين الخيوط** وتفصل بوضوح بين الزمن الآلي والتقويمي والمحلي.",
      "يكمن المفتاح الحقيقي لإتقان `java.time` في اختيار النوع الدقيق لكل حقل: فموعد ميلاد أو تاريخ عطلة وطنية هو `LocalDate` لأنه لا يعتمد على منطقة زمنية، بينما وقت تسجيل الدخول أو معاملة بنكية هو **`Instant`** لأنه لحظة مطلقة على خط الزمن العالمي UTC.",
      "في التطبيقات متعددة المناطق الزمنية، قد يؤدي تجاهل التوقيت الصيفي (`DST`) إلى حسابات خاطئة في الفوترة أو جدولة المهام: ففي يوم التحوّل الصيفي قد «تختفي» ساعة كاملة (Gap)، وفي يوم التحوّل الشتوي قد تتكرّر ساعة واحدة مرتين (Overlap). يُساعد `ZonedDateTime` في تطبيق قواعد المنطقة الزمنية بدقة.",
      "القاعدة الذهبية في الأنظمة الإنتاجية هي: **احفظ دائمًا بـ UTC (`Instant` أو `OffsetDateTime`)، واعرض للمستخدم بتوقيته ولغته (`ZoneId` + `Locale`)**. هذا يحفظ سلامة السجلات وترتيب الأحداث الزمنية عبر جميع الخوادم والدول.",
    ],
    explanationEn: [
      "Legacy `java.util.Date` and `SimpleDateFormat` suffered from notorious design flaws: mutability, lack of thread safety, and zero-based months. The modern **`java.time`** API (JSR-310) fixes all of these: every core type is **immutable, thread-safe**, and explicitly distinguishes machine time, calendar dates, and zone-aware instants.",
      "Mastering `java.time` starts with picking the exact type for each domain concept. A birthday or holiday belongs in `LocalDate` (no time zone), whereas a login audit event or financial transaction belongs in **`Instant`** (an unambiguous point on the UTC timeline).",
      "In global applications, ignoring Daylight Saving Time (`DST`) breaks billing cycles and cron schedules: spring-forward transitions create missing hours (**gaps**), while fall-back transitions create ambiguous repeated hours (**overlaps**). `ZonedDateTime` models regional zone rules cleanly.",
      "The golden rule for production architectures is simple: **persist and compare timestamps in UTC (`Instant`), and convert to the user's `ZoneId` and `Locale` strictly at the presentation layer**.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار النوع الزمني الصحيح في java.time",
          en: "Choosing the right temporal type in java.time",
        },
        paragraphs: {
          ar: [
            "يُخطئ الكثيرون باستخدام `LocalDateTime` لكل شيء؛ لكن `LocalDateTime` لا يحتوي أي معلومة عن المنطقة الزمنية، لذا لا يُمكنه تحديد لحظة فريدة على خط الزمن العالمي! لا تستخدمه إلا لتمثيل موعد محلي مجرّد مثل «ساعة افتتاح المتجر 09:00».",
            "أما `OffsetDateTime` فيحمل إزاحة ثابتة عن UTC (مثل `+03:00`)، وهو ممتاز لبروتوكولات JSON وREST. بينما يحمل `ZonedDateTime` معرّف المنطقة الزمنية الكامل (مثل `Asia/Riyadh` أو `Europe/London`) بما في ذلك قواعد التوقيت الصيفي المتغيّرة.",
          ],
          en: [
            "A common mistake is using `LocalDateTime` everywhere. Because `LocalDateTime` has no zone or offset, it cannot pinpoint an unambiguous instant on the global timeline. Reserve it for abstract wall-clock values such as 'store opens at 09:00'.",
            "`OffsetDateTime` carries a fixed UTC offset (e.g. `+03:00`), ideal for wire formats like JSON/REST and ISO-8601 logs. `ZonedDateTime` attaches a full IANA `ZoneId` (e.g. `Asia/Riyadh` or `Europe/London`) so DST rules are applied accurately.",
          ],
        },
        table: {
          title: {
            ar: "دليل اختيار أصناف java.time",
            en: "Quick guide to java.time types",
          },
          headers: {
            ar: ["الصنف", "ما يمثّله", "مثال عملي"],
            en: ["Type", "What It Models", "Practical Example"],
          },
          rows: [
            {
              cellsAr: [
                "LocalDate",
                "تاريخ بدون وقت وبدون منطقة",
                "تاريخ الميلاد، موعد انتهاء اشتراك",
              ],
              cellsEn: [
                "LocalDate",
                "Date without time or zone",
                "Birthday, holiday, subscription end date",
              ],
            },
            {
              cellsAr: [
                "LocalTime",
                "وقت يومي بدون تاريخ وبدون منطقة",
                "ساعة بدء المحاضرة 08:30",
              ],
              cellsEn: [
                "LocalTime",
                "Time of day without date or zone",
                "Daily lecture start 08:30",
              ],
            },
            {
              cellsAr: [
                "Instant",
                "لحظة مطلقة بتوقيت UTC",
                "سجلات التدقيق، الطوابع الزمنية في قاعدة البيانات",
              ],
              cellsEn: [
                "Instant",
                "Absolute UTC timeline point",
                "Audit logs, database timestamps",
              ],
            },
            {
              cellsAr: [
                "OffsetDateTime",
                "تاريخ ووقت مع إزاحة ثابتة عن UTC",
                "تبادل التواريخ عبر APIs بصيغة ISO-8601",
              ],
              cellsEn: [
                "OffsetDateTime",
                "Date/time with fixed UTC offset",
                "ISO-8601 REST API payloads",
              ],
            },
            {
              cellsAr: [
                "ZonedDateTime",
                "تاريخ ووقت مع قواعد المنطقة الزمنية وDST",
                "جدولة اجتماعات ومواعيد طيران عبر دول مختلفة",
              ],
              cellsEn: [
                "ZonedDateTime",
                "Date/time with full ZoneId & DST rules",
                "Scheduling meetings or flights across regions",
              ],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;

public class TemporalTypesDemo {
    public static void main(String[] args) {
        LocalDate birthday = LocalDate.of(2002, 5, 14);
        LocalTime openTime = LocalTime.of(9, 0);
        Instant nowUtc = Instant.parse("2026-12-22T18:00:00Z");
        OffsetDateTime apiTime = nowUtc.atOffset(ZoneOffset.ofHours(3));
        ZonedDateTime adenTime = nowUtc.atZone(ZoneId.of("Asia/Aden"));
        ZonedDateTime londonTime = nowUtc.atZone(ZoneId.of("Europe/London"));

        System.out.println("LocalDate : " + birthday);
        System.out.println("LocalTime : " + openTime);
        System.out.println("Instant   : " + nowUtc);
        System.out.println("Offset +3 : " + apiTime);
        System.out.println("Aden      : " + adenTime);
        System.out.println("London    : " + londonTime);
    }
}`,
          explanation: {
            ar: "نفس اللحظة `Instant` تمثل وقتًا محليًا مختلفًا في عدن ولندن دون أي تعديل على القيمة الأصلية المخزّنة بـ UTC.",
            en: "The exact same `Instant` renders accurately in Aden and London without mutating the underlying UTC value.",
          },
          expectedOutput: `LocalDate : 2002-05-14
LocalTime : 09:00
Instant   : 2026-12-22T18:00:00Z
Offset +3 : 2026-12-22T21:00+03:00
Aden      : 2026-12-22T21:00+03:00[Asia/Aden]
London    : 2026-12-22T18:00Z[Europe/London]`,
        },
      },
      {
        title: {
          ar: "الفرق بين Duration وPeriod",
          en: "Machine time vs. calendar time: Duration vs. Period",
        },
        paragraphs: {
          ar: [
            "يُمثّل **`Duration`** فترة زمنية آلية مقيسة بالثواني والنانوثانية (ساعات، دقائق، ثوانٍ). استخدمه لقياس زمن تنفيذ دالة، أو مهلة انتهاء الجلسة (Session TTL)، أو الفرق بين `Instant` و`Instant`.",
            "أما **`Period`** فيُمثّل فترة تقويمية مقيسة بالسنوات والشهور والأيام. إضافة `Period.ofDays(1)` إلى `ZonedDateTime` في يوم تحوّل توقيت صيفي تُبقي **نفس الساعة المحلية** (قد تكون 23 أو 25 ساعة فعلية)، بينما إضافة `Duration.ofHours(24)` تضيف 24 ساعة آلية بالضبط.",
          ],
          en: [
            "**`Duration`** measures exact machine-elapsed time in seconds and nanoseconds (hours, minutes, seconds). Use it for request timeouts, session TTLs, or differences between two `Instant` values.",
            "**`Period`** measures human calendar amounts in years, months, and days. Adding `Period.ofDays(1)` to a `ZonedDateTime` across a DST boundary preserves the **same wall-clock hour** (which might be 23 or 25 physical hours), whereas `Duration.ofHours(24)` always advances exactly 24 physical hours.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;

public class DurationVsPeriodDemo {
    public static void main(String[] args) {
        Instant start = Instant.parse("2026-12-22T10:00:00Z");
        Instant end = Instant.parse("2026-12-22T10:45:30Z");
        Duration elapsed = Duration.between(start, end);
        System.out.println("Duration: " + elapsed.toMinutes() + "m " + elapsed.toSecondsPart() + "s");

        LocalDate enrolled = LocalDate.of(2026, 9, 1);
        LocalDate graduation = LocalDate.of(2030, 6, 15);
        Period studySpan = Period.between(enrolled, graduation);
        System.out.println("Period  : " + studySpan.getYears() + "y "
                + studySpan.getMonths() + "m " + studySpan.getDays() + "d");

        System.out.println("Next month: " + enrolled.plus(Period.ofMonths(1)));
    }
}`,
          explanation: {
            ar: "لاحظ أن `Period` يعالج طول الشهور المتفاوت تلقائيًا، بينما `Duration` يوفر دوال `toMinutes()` و`toSecondsPart()` في Java 9+.",
            en: "`Period` respects variable month lengths naturally, while `Duration` provides convenient Java 9+ part accessors like `toSecondsPart()`.",
          },
          expectedOutput: `Duration: 45m 30s
Period  : 3y 9m 14d
Next month: 2026-10-01`,
        },
      },
      {
        title: {
          ar: "فخاخ التوقيت الصيفي (DST) عند الجدولة",
          en: "Daylight Saving Time (DST) pitfalls in scheduling",
        },
        paragraphs: {
          ar: [
            "في المناطق التي تطبّق التوقيت الصيفي مثل `Europe/London` أو `America/New_York`، تقع لحظتان خطيرتان سنويًا: **الفجوة (Spring-forward Gap)** حيث تقفز الساعة مباشرةً من 01:59 إلى 03:00 (فلا توجد الساعة 02:30 أصلًا)، و**التداخل (Fall-back Overlap)** حيث تتكرر الساعة 01:30 مرتين.",
            "عند بناء `ZonedDateTime` في ساعة مفقودة، يُزيحها Java تلقائيًا للأمام إلى `03:30` حتى تبقى صالحة. وعند إضافة يوم عبر `Period.ofDays(1)` تبقى الساعة المحلية متسقة مع توقع المستخدم، بخلاف `Duration.ofHours(24)` التي قد تُزيح موعد الاجتماع ساعةً كاملة!",
          ],
          en: [
            "In DST-observing zones such as `Europe/London` or `America/New_York`, two tricky transitions occur each year: a **spring-forward gap** where clocks jump from 01:59 straight to 03:00 (so 02:30 never existed), and a **fall-back overlap** where 01:30 happens twice.",
            "When you construct a `ZonedDateTime` inside a gap, `java.time` shifts it forward to keep the instant valid. Adding `Period.ofDays(1)` preserves the human wall-clock appointment hour across DST, whereas `Duration.ofHours(24)` can silently shift a meeting by one hour.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.Period;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class DstPitfallDemo {
    public static void main(String[] args) {
        ZoneId ny = ZoneId.of("America/New_York");

        // Spring-forward gap: 2026-03-08 clocks jump 02:00 -> 03:00
        ZonedDateTime beforeGap = ZonedDateTime.of(LocalDate.of(2026, 3, 7), LocalTime.of(9, 0), ny);
        ZonedDateTime plusPeriod = beforeGap.plus(Period.ofDays(1));
        ZonedDateTime plusDuration = beforeGap.plus(Duration.ofHours(24));

        System.out.println("Before DST     : " + beforeGap);
        System.out.println("plus 1 day     : " + plusPeriod);
        System.out.println("plus 24 hours  : " + plusDuration);

        // Non-existent wall time 02:30 is adjusted forward to 03:30
        ZonedDateTime gapAdjusted = ZonedDateTime.of(LocalDate.of(2026, 3, 8), LocalTime.of(2, 30), ny);
        System.out.println("Gap 02:30 ->   : " + gapAdjusted);
    }
}`,
          explanation: {
            ar: "إضافة `Period.ofDays(1)` حافظت على الموعد الساعة `09:00` صباحًا، بينما إضافة `Duration.ofHours(24)` أزاحت الموعد إلى `10:00` صباحًا بسبب أن ذلك اليوم احتوى 23 ساعة فقط!",
            en: "Adding `Period.ofDays(1)` kept the meeting at `09:00`, whereas `Duration.ofHours(24)` shifted it to `10:00` because that calendar day was only 23 hours long.",
          },
          expectedOutput: `Before DST     : 2026-03-07T09:00-05:00[America/New_York]
plus 1 day     : 2026-03-08T09:00-04:00[America/New_York]
plus 24 hours  : 2026-03-08T10:00-04:00[America/New_York]
Gap 02:30 ->   : 2026-03-08T03:30-04:00[America/New_York]`,
        },
      },
      {
        title: {
          ar: "التنسيق والتوطين عبر DateTimeFormatter وLocale",
          en: "Thread-safe formatting and localization with DateTimeFormatter",
        },
        paragraphs: {
          ar: [
            "على عكس `SimpleDateFormat` القديم الخطر في البيئات متعددة الخيوط، يُعد **`DateTimeFormatter`** غير قابل للتغيير وآمنًا تمامًا للمشاركة كـ `private static final` بين جميع الطلبات في الخادم. لتخزين أو تبادل التواريخ تقنيًا، اعتمد الثابت القياسي `DateTimeFormatter.ISO_INSTANT` أو `ISO_OFFSET_DATE_TIME`.",
            "أما عند العرض للمستخدم النهائي، فاستخدم `DateTimeFormatter.ofLocalizedDateTime(FormatStyle.MEDIUM).withLocale(locale)` بعد تحويل `Instant` إلى `ZonedDateTime` الخاص بالمنطقة الزمنية للمستخدم (`ZoneId`).",
          ],
          en: [
            "Unlike thread-unsafe `SimpleDateFormat`, **`DateTimeFormatter`** is immutable and safe to share as a `private static final` constant across server threads. For machine-to-machine serialization, use standard constants such as `DateTimeFormatter.ISO_INSTANT` or `ISO_OFFSET_DATE_TIME`.",
            "For human-facing UIs, convert the stored UTC `Instant` to the user's `ZoneId` and format with `DateTimeFormatter.ofLocalizedDateTime(FormatStyle.MEDIUM).withLocale(locale)`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.time.format.ResolverStyle;
import java.util.Locale;

public class LocalizationFormatterDemo {
    private static final DateTimeFormatter STRICT_DATE =
            DateTimeFormatter.ofPattern("uuuu-MM-dd").withResolverStyle(ResolverStyle.STRICT);

    public static void main(String[] args) {
        Instant storedUtc = Instant.parse("2026-12-22T18:30:00Z");

        DateTimeFormatter enFmt = DateTimeFormatter.ofLocalizedDateTime(FormatStyle.MEDIUM)
                .withLocale(Locale.US);
        DateTimeFormatter arFmt = DateTimeFormatter.ofLocalizedDateTime(FormatStyle.MEDIUM)
                .withLocale(Locale.forLanguageTag("ar-YE"));

        System.out.println("UTC ISO : " + DateTimeFormatter.ISO_INSTANT.format(storedUtc));
        System.out.println("EN (NY) : " + storedUtc.atZone(ZoneId.of("America/New_York")).format(enFmt));
        System.out.println("AR (YE) : " + storedUtc.atZone(ZoneId.of("Asia/Aden")).format(arFmt));

        LocalDate valid = LocalDate.parse("2026-02-28", STRICT_DATE);
        System.out.println("Parsed  : " + valid);
    }
}`,
          explanation: {
            ar: "نستخدم الحرف `uuuu` مع `ResolverStyle.STRICT` (لا `yyyy`) لضمان رفض تواريخ غير صالحة مثل `2026-02-30` بدلًا من تعديلها بصمت إلى `2026-02-28`.",
            en: "Pairing `uuuu` with `ResolverStyle.STRICT` ensures invalid calendar inputs like `2026-02-30` are rejected instead of silently rolling back to `2026-02-28`.",
          },
          expectedOutput: `UTC ISO : 2026-12-22T18:30:00Z
EN (NY) : Dec 22, 2026, 1:30:00 PM
AR (YE) : 22‏/12‏/2026، 9:30:00 م
Parsed  : 2026-02-28`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "سلامة السجلات والتحقق الصارم من التواريخ",
            en: "Audit-log integrity and strict date parsing",
          },
          body: {
            ar: "تخزين سجلات التدقيق الأمنية باستخدام `LocalDateTime.now()` يُنتج طوابع زمنية غامضة لا يُمكن ترتيبها بدقة عند تغيّر التوقيت الصيفي أو تعدد الخوادم. احفظ السجلات دائمًا بصيغة UTC (`Instant.now()`)، وفعّل `ResolverStyle.STRICT` عند تحليل تواريخ حساسة من المستخدمين مثل تاريخ انتهاء الهوية أو الدفع.",
            en: "Writing security audit logs with `LocalDateTime.now()` produces ambiguous timestamps that cannot be ordered reliably across DST transitions or multi-region servers. Always store audit events as UTC `Instant.now()`, and use `ResolverStyle.STRICT` when parsing user-supplied dates such as expiry or billing inputs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على المنطقة الزمنية الافتراضية للنظام (ZoneId.systemDefault())",
          en: "Relying implicitly on ZoneId.systemDefault()",
        },
        body: {
          ar: "عند نقل التطبيق من جهاز المطور إلى حاوية Docker (التي تعمل غالبًا بتوقيت UTC) تتغير نتائج `LocalDate.now()` و`LocalDateTime.now()` فجأة! مرّر `ZoneId` أو `Clock` صراحةً دائمًا.",
          en: "Moving an app from a developer laptop to a Docker container (usually UTC) silently changes `LocalDate.now()` and `LocalDateTime.now()`. Always pass an explicit `ZoneId` or `Clock`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان عدم قابلية التغيير (Immutability) وتجاهل القيمة المعادة",
          en: "Ignoring the return value of immutable java.time methods",
        },
        body: {
          ar: "استدعاء `date.plusDays(5);` دون تعيين النتيجة إلى متغير لا يُغيّر الكائن `date` إطلاقًا. اكتب دائمًا `date = date.plusDays(5);`.",
          en: "Calling `date.plusDays(5);` without assigning the result leaves `date` unchanged. Always write `date = date.plusDays(5);`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل طابع زمني UTC لعدة مستخدمين",
          en: "Exercise 1: Rendering a UTC timestamp for multiple users",
        },
        prompt: {
          ar: "لديك وقت بداية اختبار محفوظ بتوقيت UTC (`Instant`). اكتب دالة `formatForZone(Instant instant, String zoneId, Locale locale)` تُحوّل اللحظة وتُنسقها بشكل مقروء، ثم اعرضها لمستخدم في `Asia/Aden` وآخر في `America/New_York`.",
          en: "Given an exam start time stored as a UTC `Instant`, write `formatForZone(Instant instant, String zoneId, Locale locale)` to convert and format it cleanly for users in `Asia/Aden` and `America/New_York`.",
        },
        requirements: {
          ar: [
            "عدم تعديل القيمة الأصلية `Instant`.",
            "استخدام `DateTimeFormatter.ofLocalizedDateTime` مع `Locale`.",
            "استخدام `ZoneId.of(...)` صراحةً دون الاعتماد على المنطقة الافتراضية.",
          ],
          en: [
            "Keep the stored `Instant` untouched.",
            "Use `DateTimeFormatter.ofLocalizedDateTime` with `Locale`.",
            "Use explicit `ZoneId.of(...)` rather than the system default zone.",
          ],
        },
        hint: {
          ar: "حوّل `instant.atZone(ZoneId.of(zoneId))` ثم استدعِ `.format(formatter)`.",
          en: "Call `instant.atZone(ZoneId.of(zoneId)).format(formatter)`.",
        },
        solution: {
          language: "java",
          code: `import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class MultiZoneExamExercise {
    static String formatForZone(Instant instant, String zoneId, Locale locale) {
        DateTimeFormatter fmt = DateTimeFormatter
                .ofLocalizedDateTime(FormatStyle.MEDIUM)
                .withLocale(locale);
        return instant.atZone(ZoneId.of(zoneId)).format(fmt);
    }

    public static void main(String[] args) {
        Instant examStart = Instant.parse("2026-12-25T15:00:00Z");
        System.out.println("Aden (AR): " + formatForZone(examStart, "Asia/Aden", Locale.forLanguageTag("ar-YE")));
        System.out.println("NY   (EN): " + formatForZone(examStart, "America/New_York", Locale.US));
    }
}`,
          explanation: {
            ar: "نُخزّن وقت الاختبار مرة واحدة كـ `Instant` بتوقيت UTC ثم نعرضه ديناميكيًا وفق منطقة ولغة كل طالب.",
            en: "The exam timestamp is stored once as a UTC `Instant` and rendered dynamically per student zone and locale.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حساب انتهاء الجلسة والأيام المتبقية للتسليم",
          en: "Exercise 2: Session TTL (Duration) and deadline countdown (Period)",
        },
        prompt: {
          ar: "اكتب برنامجًا يحسب وقت انتهاء جلسة مستخدم بعد `45` دقيقة باستخدام `Duration` مع `Instant`، ويحسب عدد الأشهر والأيام المتبقية حتى موعد تسليم مشروع (`LocalDate`) باستخدام `Period`.",
          en: "Write a program that computes a session expiry 45 minutes from a given `Instant` using `Duration`, and computes the calendar months and days remaining until a project deadline (`LocalDate`) using `Period`.",
        },
        requirements: {
          ar: [
            "استخدم `Duration.ofMinutes(45)` مع `Instant`.",
            "استخدم `Period.between` مع `LocalDate`.",
            "اطبع رسالة واضحة توضح ما إذا كان موعد التسليم قد فات أم لا.",
          ],
          en: [
            "Use `Duration.ofMinutes(45)` with `Instant`.",
            "Use `Period.between` with `LocalDate`.",
            "Print a clear message indicating whether the deadline has passed.",
          ],
        },
        hint: {
          ar: "استخدم `deadline.isBefore(today)` للتحقق من تجاوز الموعد.",
          en: "Check `deadline.isBefore(today)` to detect overdue deadlines.",
        },
        solution: {
          language: "java",
          code: `import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;

public class ExpiryAndDeadlineExercise {
    public static void main(String[] args) {
        Instant loginAt = Instant.parse("2026-12-22T20:00:00Z");
        Instant expiresAt = loginAt.plus(Duration.ofMinutes(45));
        System.out.println("Session expires at: " + expiresAt);

        LocalDate today = LocalDate.of(2026, 12, 22);
        LocalDate deadline = LocalDate.of(2027, 2, 10);

        if (deadline.isBefore(today)) {
            System.out.println("Project is overdue!");
        } else {
            Period remaining = Period.between(today, deadline);
            System.out.println("Remaining: " + remaining.getMonths() + " months, " + remaining.getDays() + " days");
        }
    }
}`,
          explanation: {
            ar: "نستخدم `Duration` للزمن الدقيق (صلاحية الجلسة) و`Period` للفارق التقويمي (الأشهر والأيام المتبقية لموعد التسليم).",
            en: "`Duration` fits exact session timeouts while `Period` fits calendar-based countdowns.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جميع أصناف `java.time` غير قابلة للتغيير وآمنة مع الخيوط المتعددة، فتجنّب `Date` و`SimpleDateFormat` القديمين.",
      "اختر النوع بدقة: `Instant` للزمن العالمي UTC، `LocalDate` للتاريخ المجرد، `ZonedDateTime` للجدولة المرتبطة بقواعد DST.",
      "استخدم `Duration` للمدد الآلية الدقيقة (ثوانٍ/دقائق/ساعات) و`Period` للمدد التقويمية (أيام/شهور/سنوات).",
      "احفظ دائمًا الطوابع الزمنية بتوقيت UTC وحوّلها عند العرض حسب `ZoneId` و`Locale` المستخدم.",
      "استخدم `DateTimeFormatter` مع `ResolverStyle.STRICT` (و`uuuu`) لرفض التواريخ المستحيلة مثل 30 فبراير.",
    ],
    takeawaysEn: [
      "All `java.time` types are immutable and thread-safe; avoid legacy `Date` and `SimpleDateFormat`.",
      "Pick types intentionally: `Instant` for UTC timestamps, `LocalDate` for calendar dates, `ZonedDateTime` for DST-aware scheduling.",
      "Use `Duration` for machine-elapsed time and `Period` for calendar-based intervals.",
      "Store and compare timestamps in UTC, converting to user `ZoneId` and `Locale` only for display.",
      "Pair `DateTimeFormatter` with `ResolverStyle.STRICT` (and `uuuu`) to reject impossible dates like February 30.",
    ],
    glossary: [
      {
        term: "Instant",
        definition: {
          ar: "لحظة مطلقة على خط الزمن العالمي UTC، تُعدّ النوع القياسي لتخزين الطوابع الزمنية.",
          en: "An instantaneous point on the UTC timeline; the standard type for storing timestamps.",
        },
      },
      {
        term: "ZonedDateTime",
        definition: {
          ar: "تاريخ ووقت مرتبط بمعرّف منطقة زمنية (`ZoneId`) وقواعد التوقيت الصيفي (DST).",
          en: "A date-time paired with an IANA `ZoneId` and its Daylight Saving Time rules.",
        },
      },
      {
        term: "Duration vs Period",
        definition: {
          ar: "`Duration` يقيس زمنًا آليًا (ثوانٍ/نانو)، بينما `Period` يقيس فرقًا تقويميًا (سنوات/شهور/أيام).",
          en: "`Duration` measures machine time (seconds/nanos), while `Period` measures calendar time (years/months/days).",
        },
      },
      {
        term: "DST (Daylight Saving Time)",
        definition: {
          ar: "التوقيت الصيفي الذي يقدّم أو يؤخّر الساعة المحلية ساعة واحدة سنويًا مما يخلق فجوات وتداخلات زمنية.",
          en: "Seasonal clock shifts that create spring-forward missing hours (gaps) and fall-back repeated hours (overlaps).",
        },
      },
      {
        term: "DateTimeFormatter",
        definition: {
          ar: "مُنسّق ومحلّل تواريخ غير قابل للتغيير وآمن بين الخيوط ويدعم التوطين عبر `Locale`.",
          en: "An immutable, thread-safe formatter and parser supporting `Locale`-aware localization.",
        },
      },
    ],
    code: `import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class DateTimeLessonMain {
    public static void main(String[] args) {
        Instant eventUtc = Instant.parse("2026-12-22T18:00:00Z");
        Instant reminderUtc = eventUtc.minus(Duration.ofMinutes(30));

        DateTimeFormatter arFmt = DateTimeFormatter.ofLocalizedDateTime(FormatStyle.MEDIUM)
                .withLocale(Locale.forLanguageTag("ar-YE"));
        DateTimeFormatter enFmt = DateTimeFormatter.ofLocalizedDateTime(FormatStyle.MEDIUM)
                .withLocale(Locale.US);

        System.out.println("Stored UTC   : " + DateTimeFormatter.ISO_INSTANT.format(eventUtc));
        System.out.println("Reminder UTC : " + DateTimeFormatter.ISO_INSTANT.format(reminderUtc));
        System.out.println("Aden (AR)    : " + eventUtc.atZone(ZoneId.of("Asia/Aden")).format(arFmt));
        System.out.println("London (EN)  : " + eventUtc.atZone(ZoneId.of("Europe/London")).format(enFmt));

        Period span = Period.between(LocalDate.of(2026, 12, 22), LocalDate.of(2027, 1, 15));
        System.out.println("Countdown    : " + span.getDays() + " days");
    }
}`,
    quiz: [
      {
        questionAr:
          "أيّ صنف من حزمة java.time هو الأنسب لتخزين طوابع التدقيق الأمني (Audit Logs) في قاعدة البيانات؟",
        questionEn:
          "Which java.time type is best suited for storing security audit-log timestamps in a database?",
        optionsAr: [
          "LocalDate",
          "LocalDateTime",
          "Instant (بتوقيت UTC)",
          "LocalTime",
        ],
        optionsEn: [
          "LocalDate",
          "LocalDateTime",
          "Instant (in UTC)",
          "LocalTime",
        ],
        answer: 2,
        explanationAr:
          "يمثل Instant لحظة مطلقة لا لبس فيها على خط الزمن UTC، مما يضمن ترتيب الأحداث بدقة عبر الخوادم وتغيّرات DST.",
        explanationEn:
          "Instant captures an unambiguous UTC point on the timeline, preserving accurate event ordering across regions and DST changes.",
      },
      {
        questionAr:
          "في يوم التحوّل الصيفي (23 ساعة فقط)، ما الفرق بين adding Period.ofDays(1) وadding Duration.ofHours(24) إلى ZonedDateTime الساعة 09:00؟",
        questionEn:
          "On a 23-hour spring-forward DST day, how does adding Period.ofDays(1) differ from Duration.ofHours(24) to a 09:00 ZonedDateTime?",
        optionsAr: [
          "كلاهما يُعيد 09:00 في اليوم التالي دائمًا.",
          "Period.ofDays(1) يُحافظ على 09:00 في اليوم التالي، بينما Duration.ofHours(24) يُزيحه إلى 10:00.",
          "Duration.ofHours(24) يرمي استثناء DateTimeException دائمًا.",
          "Period.ofDays(1) يُغيّر المنطقة الزمنية إلى UTC.",
        ],
        optionsEn: [
          "Both always yield 09:00 the next day.",
          "Period.ofDays(1) keeps 09:00 the next day, while Duration.ofHours(24) shifts it to 10:00.",
          "Duration.ofHours(24) always throws DateTimeException.",
          "Period.ofDays(1) resets the zone to UTC.",
        ],
        answer: 1,
        explanationAr:
          "Period يتعامل مع مفهوم اليوم التقويمي فيحافظ على الساعة المحلية، بينما Duration يضيف 24 ساعة آلية بالضبط.",
        explanationEn:
          "Period respects calendar days (preserving wall-clock time), whereas Duration adds exactly 24 physical hours.",
      },
      {
        questionAr:
          "لماذا يتفوّق DateTimeFormatter على SimpleDateFormat القديم في تطبيقات الويب؟",
        questionEn:
          "Why is DateTimeFormatter superior to legacy SimpleDateFormat in web applications?",
        optionsAr: [
          "لأنه غير قابل للتغيير وآمن مع الخيوط المتعددة (Thread-safe).",
          "لأنه قابل للتعديل أثناء التشغيل من أي خيط.",
          "لأنه يبدأ ترقيم الشهور من الصفر.",
          "لأنه لا يحتاج إلى Locale عند التنسيق.",
        ],
        optionsEn: [
          "Because it is immutable and thread-safe.",
          "Because any thread can mutate its pattern safely at runtime.",
          "Because it uses zero-based months.",
          "Because it ignores Locale when formatting.",
        ],
        answer: 0,
        explanationAr:
          "DateTimeFormatter غير قابل للتغيير لذا يُمكن مشاركته كـ static final بين جميع الطلبات بأمان، عكس SimpleDateFormat الذي يُفسد النتائج تحت التزامن.",
        explanationEn:
          "DateTimeFormatter is immutable and safely shareable across concurrent requests, unlike SimpleDateFormat.",
      },
      {
        questionAr:
          "ما أفضل نمط لتبادل التواريخ وعرضها في تطبيق يخدم مستخدمين من دول ومناطق زمنية مختلفة؟",
        questionEn:
          "What is the best practice for storing and displaying timestamps in an application serving users across multiple time zones?",
        optionsAr: [
          "التخزين بالتوقيت المحلي لخادم التطوير وعرضه كما هو.",
          "التخزين بتوقيت UTC (Instant) والتحويل للعرض حسب ZoneId وLocale المستخدم.",
          "تخزين التاريخ كسلسلة نصية غير موحّدة مثل \"22/12/26\".",
          "استخدام LocalDateTime.now() دون منطقة زمنية.",
        ],
        optionsEn: [
          "Store in the developer machine's local zone and render as-is.",
          "Store in UTC (Instant) and convert on display using the user's ZoneId and Locale.",
          "Persist unstandardized strings like \"22/12/26\".",
          "Use LocalDateTime.now() without any time zone.",
        ],
        answer: 1,
        explanationAr:
          "التخزين بـ UTC يحافظ على الاتساق العالمي والترتيب، والتحويل عند العرض يقدّم تجربة محلية واضحة لكل مستخدم.",
        explanationEn:
          "Persisting in UTC ensures global consistency and ordering, while converting at display time respects each user's zone and locale.",
      },
    ],
  },
];
