import type { CourseLesson } from "@/data/course-types";

export const javaUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "java-oop-classes-encapsulation",
    titleAr: "الأصناف والكائنات والتغليف والثبات",
    titleEn: "Classes, objects, encapsulation, and immutability",
    summaryAr:
      "دراسة تصميم الأصناف والكائنات في Java 21 LTS: تعريف الحقول والمنشئات وسلسلة الاستدعاء عبر this()، وضبط الوصول باستخدام private وpackage-private وprotected وpublic، وحماية الثوابت عبر دوال الوصول والتعديل والنسخ الدفاعي، والتمييز بين أعضاء static وأعضاء النسخة، وبناء كائنات ثابتة بحقول final، والالتزام الصارم بعقد equals وhashCode وtoString.",
    summaryEn:
      "Designing classes and objects in Java 21 LTS: fields, constructors, constructor chaining with this(), access control with private, package-private, protected, and public, enforcing invariants through getters, setters, and defensive copying, static vs. instance members, immutability with final fields, and upholding the equals, hashCode, and toString contract.",
    duration: "100 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html",
    prerequisitesAr: [
      "إتقان أنواع البيانات الأساسية والمرجعية والمتغيرات وتراكيب التحكم في Java 21.",
      "معرفة أساسيات تعريف الدوال (`methods`) وتمرير المعاملات والقيم المرجعة.",
    ],
    prerequisitesEn: [
      "Proficiency with Java 21 primitive and reference types, variables, and control flow.",
      "Basic familiarity with defining methods, parameter passing, and return values.",
    ],
    objectivesAr: [
      "تصميم أصناف متماسكة تحمي حالتها الداخلية عبر `private` وتفرض ثوابت المجال داخل المنشئات ودوال التعديل.",
      "تطبيق سلسلة المنشئات بـ `this()` وتفسير الفرق العملي بين جميع مستويات الوصول الأربعة في Java.",
      "التمييز الدقيق بين الأعضاء الثابتة (`static`) وأعضاء النسخة (`instance`)، واستخدام `final` و`defensive copying` لبناء كائنات ثابتة (`immutable`).",
      "تطبيق عقد `equals()` و`hashCode()` و`toString()` بما يضمن السلوك الصحيح داخل مجموعات `HashSet` و`HashMap`.",
    ],
    objectivesEn: [
      "Design cohesive classes that protect internal state with `private` fields and enforce domain invariants in constructors and mutators.",
      "Apply constructor chaining via `this()` and explain the practical scope of all four Java access modifiers.",
      "Distinguish `static` from instance members, and combine `final` fields with defensive copying to build immutable objects.",
      "Implement the `equals()`, `hashCode()`, and `toString()` contract correctly for reliable behavior in `HashSet` and `HashMap`.",
    ],
    explanationAr: [
      "في البرمجة الكائنية (`OOP`) داخل Java، يمثّل الصنف (`class`) مخططًا هندسيًا يجمع البيانات (الحقول `fields`) مع السلوكيات التي تعمل عليها (الدوال `methods`) داخل وحدة واحدة متماسكة. وعند تنفيذ التعبير `new` يخصّص مشغّل `JVM` مساحة في الذاكرة الكومية (`heap`) لإنشاء كائن (`object`) أو نسخة (`instance`) مستقلّة بحالتها الخاصة، بينما تُهيّأ هذه الحالة عبر المنشئ (`constructor`) قبل أن يصبح الكائن قابلًا للاستخدام من بقية النظام.",
      "يقوم التغليف (`encapsulation`) على إخفاء التمثيل الداخلي للكائن عن المستهلكين الخارجيين، ثم توفير واجهة عامة منضبطة تحافظ على ثوابت المجال (`invariants`). فلو كان رصيد الحساب البنكي حقلًا عامًا (`public`)، لتمكن أي جزء من البرنامج من تعيين قيمة سالبة أو تجاوز قواعد التدقيق. أما عند جعل الحقل `private` والتحقق من كل قيمة داخل المنشئ ودالة التعديل (`setter`)، يصبح الصنف نفسه هو الضامن الوحيد لصحة بياناته.",
      "توفّر Java أربعة مستويات للتحكم في الوصول تتيح تطبيق مبدأ أقل امتياز (`principle of least privilege`): `private` داخل الصنف نفسه فقط، و`package-private` (الافتراضي دون كلمة مفتاحية) داخل الحزمة نفسها، و`protected` داخل الحزمة أو في الأصناف الفرعية عبر الوراثة، و`public` لأي شيفرة. وتبدأ الممارسة الأكاديمية السليمة بجعل كل عضو بأضيق نطاق ممكن ثم توسيعه فقط عند وجود حاجة تصميمية واضحة.",
      "يتجاوز الثبات (`immutability`) مجرد إخفاء الحقول؛ فالكائن الثابت لا تتغير حالته مطلقًا بعد إنشائه، مما يجعله آمنًا تلقائيًا للاستخدام في البيئات متعددة الخيوط (`thread-safe`)، وسهل التتبع عند التنقيح، وموثوقًا كمفتاح في خرائط التجزئة (`HashMap`). ولتحقيق ثبات حقيقي مع حقول قابلة للتعديل مثل `List` أو `Date` أو المصفوفات، لا تكفي كلمة `final` وحدها؛ بل يجب إجراء نسخ دفاعي (`defensive copying`) عند الاستقبال وعند الإرجاع.",
    ],
    explanationEn: [
      "In Java object-oriented programming, a `class` acts as a blueprint combining state (`fields`) and behavior (`methods`) into one cohesive unit. When you invoke `new`, the JVM allocates memory on the heap for an `object` (an `instance`) with its own state, and executes a `constructor` to establish a valid initial state before any caller can interact with it.",
      "Encapsulation hides an object's internal representation behind a controlled public API that enforces domain invariants. If a bank balance field were `public`, any caller could assign a negative value or bypass audit rules. Making fields `private` and validating inputs in constructors and setters ensures the class remains the single source of truth for its own validity.",
      "Java provides four access levels to support the principle of least privilege: `private` (declaring class only), `package-private` (the default with no modifier, same package only), `protected` (same package plus subclasses), and `public` (anywhere). Good engineering starts with the narrowest visibility and widens it only when a clear design contract demands it.",
      "Immutability goes further than hiding fields: an immutable object cannot change state after construction, making it inherently thread-safe, easier to reason about, and safe as a `HashMap` key. Marking a field `final` prevents reassigning the reference, not mutating the referenced object—so mutable inputs such as arrays, `Date`, or `List` require defensive copying on both ingress and egress.",
    ],
    sections: [
      {
        title: {
          ar: "بنية الصنف والمنشئات وسلسلة الاستدعاء بـ `this()`",
          en: "Class anatomy, constructors, and chaining with `this()`",
        },
        paragraphs: {
          ar: [
            "يحتوي الصنف عادةً على حقول خاصة تمثّل الحالة، ومنشئ واحد أو أكثر لتهيئتها، ودوال تعبّر عن العمليات المسموح بها. وعند وجود أكثر من منشئ (Constructor Overloading)، تُستخدم سلسلة الاستدعاء `this(...)` كأول تعليمة داخل المنشئ الثانوي لتفويض التهيئة والتحقق إلى المنشئ الأساسي، مما يمنع تكرار منطق الفحص ويضمن اتساق الثوابت في جميع المسارات.",
            "يُلاحظ أن `this` يشير إلى الكائن الحالي قيد التنفيذ، ويُستخدم أيضًا لفك الغموض عندما يشترك معامل المنشئ أو الدالة مع اسم الحقل (مثل `this.id = id`). وإذا لم يكتب المبرمج أي منشئ، تولّد Java منشئًا افتراضيًا بلا معاملات؛ أما بمجرد تعريف منشئ مخصّص واحد، فيتوقف المترجم عن توليد المنشئ الافتراضي تلقائيًا.",
          ],
          en: [
            "A well-structured class declares private fields for state, one or more constructors for initialization, and methods representing valid operations. When overloading constructors, chain secondary constructors to a single canonical constructor using `this(...)` as the very first statement. This eliminates duplicated validation logic and guarantees consistent invariants across every construction path.",
            "The `this` reference points to the current instance and resolves shadowing when a parameter shares the same name as a field (e.g., `this.id = id`). Java synthesizes a no-argument default constructor only if no constructors are explicitly declared; defining any custom constructor suppresses the default one.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class CourseAccount {
    private final String studentId;
    private String track;
    private double balance;

    public CourseAccount(String studentId) {
        this(studentId, "CORE", 0.0);
    }

    public CourseAccount(String studentId, String track, double initialBalance) {
        if (studentId == null || studentId.isBlank()) {
            throw new IllegalArgumentException("studentId must not be blank");
        }
        if (track == null || track.isBlank()) {
            throw new IllegalArgumentException("track must not be blank");
        }
        if (initialBalance < 0.0) {
            throw new IllegalArgumentException("initialBalance cannot be negative");
        }
        this.studentId = studentId.strip();
        this.track = track.strip().toUpperCase();
        this.balance = initialBalance;
    }

    public void deposit(double amount) {
        if (amount <= 0.0) {
            throw new IllegalArgumentException("deposit must be positive");
        }
        this.balance += amount;
    }

    public String getStudentId() { return studentId; }
    public String getTrack() { return track; }
    public double getBalance() { return balance; }

    public static void main(String[] args) {
        CourseAccount a = new CourseAccount("SA-101");
        a.deposit(150.0);
        System.out.println(a.getStudentId() + " [" + a.getTrack() + "]: " + a.getBalance());
    }
}`,
          explanation: {
            ar: "يفوّض المنشئ الأول التهيئة إلى المنشئ الأساسي عبر `this(...)`، فتمر جميع الكائنات بنقطة تحقق واحدة قبل تعيين الحقول.",
            en: "The convenience constructor delegates via `this(...)` to the canonical constructor, ensuring every instance passes a single validation gate.",
          },
          expectedOutput: "SA-101 [CORE]: 150.0",
        },
      },
      {
        title: {
          ar: "معدّلات الوصول ومستويات الرؤية الأربعة",
          en: "Access modifiers and Java's four visibility levels",
        },
        paragraphs: {
          ar: [
            "يضبط نظام الوصول في Java الحدود المعمارية بين الأصناف والحزم (`packages`). والحقل غير المسبوق بمعدّل لا يكون `public` بل `package-private`، وهو مفيد للتعاون الداخلي بين أصناف الحزمة الواحدة مع إخفاء التفاصيل عن بقية الوحدات.",
            "يُفضَّل تجنّب كشف الحقول بوصفها `protected` في المكتبات العامة لأن أي صنف فرعي خارج الحزمة سيتمكن من تعديلها وكسر ثوابت الصنف الأب. بدلًا من ذلك، أبقِ الحقول `private` وقدّم دوال مساعدة `protected` عند الحاجة إلى نقاط امتداد مضبوطة.",
          ],
          en: [
            "Java's access control enforces architectural boundaries between classes and packages. Omitting an explicit modifier yields `package-private` visibility—not `public`—which supports cohesive collaboration inside a package while hiding implementation details from outside callers.",
            "Avoid exposing mutable fields as `protected` in shared APIs, because subclasses in other packages can mutate them directly and violate superclass invariants. Keep fields `private` and provide controlled `protected` helper methods only when extension points are intentionally designed.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة نطاقات الوصول الأربعة في Java",
            en: "Comparison of Java's four access levels",
          },
          headers: {
            ar: ["المعدّل", "نفس الصنف", "نفس الحزمة", "صنف فرعي (حزمة أخرى)", "أي مكان"],
            en: ["Modifier", "Same class", "Same package", "Subclass (other pkg)", "World"],
          },
          rows: [
            {
              cellsAr: ["`private`", "نعم", "لا", "لا", "لا"],
              cellsEn: ["`private`", "Yes", "No", "No", "No"],
            },
            {
              cellsAr: ["`package-private` (الافتراضي)", "نعم", "نعم", "لا", "لا"],
              cellsEn: ["`package-private` (default)", "Yes", "Yes", "No", "No"],
            },
            {
              cellsAr: ["`protected`", "نعم", "نعم", "نعم", "لا"],
              cellsEn: ["`protected`", "Yes", "Yes", "Yes", "No"],
            },
            {
              cellsAr: ["`public`", "نعم", "نعم", "نعم", "نعم"],
              cellsEn: ["`public`", "Yes", "Yes", "Yes", "Yes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأعضاء الثابتة `static` مقابل أعضاء النسخة (`instance`)",
          en: "`static` members vs. instance members",
        },
        paragraphs: {
          ar: [
            "يرتبط العضو الثابت (`static`) بالصنف نفسه وليس بأي كائن بعينه، وتوجد نسخة واحدة منه في الذاكرة يتشاركها الجميع (مثل الثوابت `public static final` ودوال المصنع `static factory methods` وعدادات الأنظمة). أما عضو النسخة فيُخصَّص لكل كائن على حدة ويصف حالته الفريدة.",
            "لا تستطيع الدالة `static` الوصول مباشرةً إلى الحقول أو الدوال غير الثابتة أو إلى `this` لأنها قد تُستدعى دون وجود أي كائن أصلًا. ويجب استدعاء الأعضاء الثابتة عبر اسم الصنف (`ClassName.member`) لا عبر مرجع كائن لتوضيح النية ومنع اللبس.",
          ],
          en: [
            "A `static` member belongs to the class itself rather than any individual instance, so only one copy exists (ideal for `public static final` constants, static factory methods, or stateless helpers). Instance members belong to each allocated object and capture its distinct state.",
            "Because a `static` method can execute without any instance, it cannot access instance fields, instance methods, or `this` directly. Always qualify static accesses with the class name (`ClassName.member`) rather than an instance reference to keep ownership unambiguous.",
          ],
        },
        code: {
          language: "java",
          snippet: `public final class EnrollmentId {
    public static final String PREFIX = "ENR";
    private static int nextSequence = 1000;

    private final String value;

    private EnrollmentId(String value) {
        this.value = value;
    }

    public static EnrollmentId generate() {
        int current = nextSequence++;
        return new EnrollmentId(PREFIX + "-" + current);
    }

    public String value() {
        return value;
    }

    public static void main(String[] args) {
        EnrollmentId first = EnrollmentId.generate();
        EnrollmentId second = EnrollmentId.generate();
        System.out.println(first.value() + ", " + second.value());
    }
}`,
          explanation: {
            ar: "تولّد الدالة الثابتة `generate()` معرّفات متسلسلة عبر عدّاد مشترك، بينما يخزّن كل كائن قيمته الخاصة في الحقل النهائي `value`. في البرامج متعددة الخيوط يُستبدل العدّاد بـ `AtomicInteger`.",
            en: "The static factory `generate()` issues sequential IDs via a shared counter, while each instance stores its own `final` value. In multithreaded code, use `AtomicInteger` instead of a plain `int`.",
          },
          expectedOutput: "ENR-1000, ENR-1001",
        },
      },
      {
        title: {
          ar: "الثبات (`immutability`) وحقول `final` والنسخ الدفاعي",
          en: "Immutability, `final` fields, and defensive copying",
        },
        paragraphs: {
          ar: [
            "يجعل المعدّل `final` الحقل غير قابل لإعادة التعيين بعد اكتمال المنشئ، ويجعل الصنف غير قابل للوراثة عند وضعه على رأس الصنف (`public final class`). غير أن `final` لا يجمّد محتوى الكائنات القابلة للتعديل مثل `ArrayList` أو المصفوفات؛ فإذا خزّنت مرجع قائمة مرّرها المستدعي مباشرةً، يستطيع المستدعي تعديل القائمة لاحقًا واختراق ثبات الكائن من الخارج.",
            "الحل هو النسخ الدفاعي (`defensive copying`): إنشاء نسخة مستقلة غير قابلة للتعديل مثل `List.copyOf(items)` أو `Arrays.copyOf(...)` عند دخول البيانات إلى المنشئ، وإرجاع نسخة أو عرض للقراءة فقط عند استدعاء دالة الوصول (`getter`). ويُغلق هذا الأسلوب ثغرة أمنية ومنطقية شائعة تُعرف بـ Representation Exposure.",
          ],
          en: [
            "Declaring a field `final` prevents reassigning its reference after construction, and declaring a class `final` prevents subclassing from breaking immutability guarantees. However, `final` does not freeze the contents of a mutable object such as an `ArrayList` or array: if you store the caller's reference directly, the caller can mutate it later and silently corrupt your object.",
            "Defend against representation exposure with defensive copying: create an independent unmodifiable copy such as `List.copyOf(items)` or `Arrays.copyOf(...)` in the constructor, and return unmodifiable views or copies from getters.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.ArrayList;
import java.util.List;

public final class Transcript {
    private final String studentId;
    private final List<String> completedCourses;

    public Transcript(String studentId, List<String> courses) {
        if (studentId == null || studentId.isBlank()) {
            throw new IllegalArgumentException("studentId is required");
        }
        // نسخة دفاعية غير قابلة للتعديل تمنع التغيير من الخارج
        this.studentId = studentId;
        this.completedCourses = List.copyOf(courses);
    }

    public String studentId() {
        return studentId;
    }

    public List<String> completedCourses() {
        return completedCourses; // غير قابلة للتعديل أصلًا
    }

    public static void main(String[] args) {
        List<String> source = new ArrayList<>(List.of("CS101", "JAVA201"));
        Transcript t = new Transcript("SA-204", source);
        source.add("TAMPERED");
        System.out.println(t.completedCourses());
    }
}`,
          explanation: {
            ar: "تنسخ `List.copyOf(courses)` العناصر إلى قائمة غير قابلة للتعديل وترفض العناصر `null`، لذا لا يتأثر الكائن `Transcript` بتعديل القائمة المصدر لاحقًا.",
            en: "`List.copyOf(courses)` snapshots elements into an unmodifiable list (and rejects `null` elements), so mutating `source` afterward leaves `Transcript` untouched.",
          },
          expectedOutput: "[CS101, JAVA201]",
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: النسخ الدفاعي يمنع تسريب الحالة الداخلية",
            en: "Security note: Defensive copying prevents state tampering",
          },
          body: {
            ar: "في كائنات الأذونات والسياسات الأمنية (مثل قائمة الأدوار `roles` أو نطاقات الوصول `scopes`)، فإن إعادة القائمة الداخلية القابلة للتعديل مباشرةً تمكّن مستدعيًا غير موثوق من استدعاء `getRoles().add(\"ADMIN\")` وتجاوز الفحوصات. استخدم دائمًا `List.copyOf()` أو نسخًا دفاعيًا للمصفوفات `clone()` / `Arrays.copyOf()`.",
            en: "In authorization and policy objects (such as user `roles` or access `scopes`), returning a mutable backing list lets untrusted code call `getRoles().add(\"ADMIN\")` and bypass checks. Always copy defensively via `List.copyOf()` or `Arrays.copyOf()`.",
          },
        },
      },
      {
        title: {
          ar: "عقد `equals()` و`hashCode()` و`toString()`",
          en: "The `equals()`, `hashCode()`, and `toString()` contract",
        },
        paragraphs: {
          ar: [
            "ترث جميع الأصناف في Java من `java.lang.Object`، وتعتمد النسخة الافتراضية من `equals()` على تطابق المرجع (`==`) فقط. وعندما نريد مساواة منطقية مبنية على القيم (مثل تساوي كائني `Money` إذا تطابق المبلغ والعملة)، يجب إعادة تعريف `equals()` بما يحقق خصائصها الرياضية: الانعكاسية (`x.equals(x)`)، والتماثل، والتعدّي، والاتساق، وإرجاع `false` عند المقارنة مع `null`.",
            "القاعدة الذهبية الملزمة في Java هي: كلما أعدت تعريف `equals()` وجب إعادة تعريف `hashCode()` بحيث ينتج عن أي كائنين متساويين القيمة الرقمية نفسها. فكسر هذا العقد يجعل `HashSet` و`HashMap` تفشل في العثور على الكائنات رغم تساويها. كما يُستحسن إعادة تعريف `toString()` لإرجاع تمثيل واضح ومفيد للتنقيح دون تضمين أي أسرار أو كلمات مرور.",
          ],
          en: [
            "Every Java class inherits from `java.lang.Object`, whose default `equals()` checks reference identity (`==`). For value equality (e.g., two `Money` objects with the same amount and currency), override `equals()` so it is reflexive, symmetric, transitive, consistent, and returns `false` for `null`.",
            "The mandatory Java contract states that if two objects are equal according to `equals()`, they must produce the exact same `hashCode()`. Violating this breaks `HashSet`, `HashMap`, and `distinct()` lookups. Override `toString()` for clear debugging output—and never include secrets, tokens, or passwords in it.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.Objects;
import java.util.Set;

public final class CourseCode {
    private final String department;
    private final int number;

    public CourseCode(String department, int number) {
        if (department == null || department.isBlank() || number <= 0) {
            throw new IllegalArgumentException("Invalid course code");
        }
        this.department = department.strip().toUpperCase();
        this.number = number;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof CourseCode other)) return false;
        return number == other.number && department.equals(other.department);
    }

    @Override
    public int hashCode() {
        return Objects.hash(department, number);
    }

    @Override
    public String toString() {
        return department + "-" + number;
    }

    public static void main(String[] args) {
        Set<CourseCode> catalog = Set.of(new CourseCode("cs", 101));
        CourseCode lookup = new CourseCode("CS", 101);
        System.out.println(lookup + " found=" + catalog.contains(lookup));
    }
}`,
          explanation: {
            ar: "باستخدام مطابقة النمط `instanceof CourseCode other` و`Objects.hash(...)`، يتعرف `Set.contains()` على النسخة الجديدة لأن `equals()` و`hashCode()` متسقان.",
            en: "Using pattern matching `instanceof CourseCode other` and `Objects.hash(...)`, `Set.contains()` finds the equal instance because `equals()` and `hashCode()` stay aligned.",
          },
          expectedOutput: "CS-101 found=true",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعادة تعريف `equals()` دون `hashCode()`",
          en: "Overriding `equals()` without `hashCode()`",
        },
        body: {
          ar: "إذا عرّفت `equals()` وتركت `hashCode()` الموروث من `Object`، فسيحصل كائنان متساويان على رمزي تجزئة مختلفين، مما يسبّب إدخالات مكرّرة في `HashSet` وفشل البحث في `HashMap` دون أي خطأ وقت الترجمة.",
          en: "Overriding `equals()` while keeping `Object.hashCode()` assigns different hash buckets to equal instances, silently causing duplicates in `HashSet` and failed lookups in `HashMap`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتبار `final` مرادفًا للثبات الكامل",
          en: "Confusing `final` references with deep immutability",
        },
        body: {
          ar: "الكلمة `final` على حقل مثل `private final List<String> tags` تمنع فقط توجيه المتغير إلى قائمة جديدة، لكنها لا تمنع `tags.add(...)`. احمِ الحالة دائمًا بـ `List.copyOf()` أو النسخ الدفاعي.",
          en: "Marking `private final List<String> tags` only stops reassignment of the reference; it does not stop `tags.add(...)`. Always combine `final` with unmodifiable copies.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تصميم صنف ثابت `BookCopy` مع نسخ دفاعي",
          en: "Design an immutable `BookCopy` class with defensive copying",
        },
        prompt: {
          ar: "أنشئ صنفًا ثابتًا يمثّل نسخة كتاب في مكتبة الجامعة بحيث يضمن صحة المعرّف والعنوان وقائمة الوسوم ويطبّق عقد `Object` بالكامل.",
          en: "Create an immutable class representing a library book copy that validates its ISBN, title, and tags list and implements the full `Object` contract.",
        },
        requirements: {
          ar: [
            "اجعل الصنف `final` وجميع حقوله `private final`.",
            "تحقق من أن `isbn` و`title` غير فارغين وارمِ `IllegalArgumentException` عند المخالفة.",
            "انسخ قائمة `tags` دفاعيًا باستخدام `List.copyOf()`.",
            "أعد تعريف `equals()` و`hashCode()` و`toString()`.",
          ],
          en: [
            "Declare the class `final` and all fields `private final`.",
            "Validate that `isbn` and `title` are non-blank, throwing `IllegalArgumentException` otherwise.",
            "Defensively copy `tags` using `List.copyOf()`.",
            "Override `equals()`, `hashCode()`, and `toString()`.",
          ],
        },
        hint: {
          ar: "استخدم `Objects.hash(isbn, title, tags)` واحرص على تنظيف النصوص عبر `strip()` قبل تخزينها.",
          en: "Use `Objects.hash(isbn, title, tags)` and normalize strings with `strip()` before storing them.",
        },
        solution: {
          language: "java",
          code: `import java.util.List;
import java.util.Objects;

public final class BookCopy {
    private final String isbn;
    private final String title;
    private final List<String> tags;

    public BookCopy(String isbn, String title, List<String> tags) {
        if (isbn == null || isbn.isBlank()) {
            throw new IllegalArgumentException("isbn must not be blank");
        }
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("title must not be blank");
        }
        this.isbn = isbn.strip();
        this.title = title.strip();
        this.tags = List.copyOf(tags);
    }

    public String getIsbn() { return isbn; }
    public String getTitle() { return title; }
    public List<String> getTags() { return tags; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof BookCopy other)) return false;
        return isbn.equals(other.isbn)
                && title.equals(other.title)
                && tags.equals(other.tags);
    }

    @Override
    public int hashCode() {
        return Objects.hash(isbn, title, tags);
    }

    @Override
    public String toString() {
        return "BookCopy{isbn='" + isbn + "', title='" + title + "', tags=" + tags + "}";
    }
}`,
          explanation: {
            ar: "يحقق الصنف ثباتًا كاملًا ويمنع أي تعديل خارجي على `tags` ويضمن توافق المساواة والتجزئة.",
            en: "The class is deeply immutable, prevents external mutation of `tags`, and keeps equality and hashing consistent.",
          },
        },
      },
      {
        title: {
          ar: "سلسلة المنشئات وحماية الثوابت في `LabQuota`",
          en: "Constructor chaining and invariants in `LabQuota`",
        },
        prompt: {
          ar: "صمّم الصنف `LabQuota` لتتبّع عدد ساعات المختبر المستخدمة مقابل الحد الأقصى المسموح به للطالب.",
          en: "Design a `LabQuota` class that tracks used lab hours against a student's maximum allowed quota.",
        },
        requirements: {
          ar: [
            "وفّر منشئًا ثانويًا يقبل `maxHours` فقط ويفوّض عبر `this(maxHours, 0)`.",
            "تحقق من أن `maxHours > 0` و`0 <= usedHours <= maxHours`.",
            "أضف دالة `consume(int hours)` ترفض القيم غير الموجبة أو التي تتجاوز الرصيد المتبقي.",
            "أضف دالة `remaining()` ترجع الساعات المتبقية.",
          ],
          en: [
            "Provide a convenience constructor taking only `maxHours` and chaining via `this(maxHours, 0)`.",
            "Validate `maxHours > 0` and `0 <= usedHours <= maxHours`.",
            "Add `consume(int hours)` rejecting non-positive amounts or amounts exceeding remaining quota.",
            "Add `remaining()` returning remaining hours.",
          ],
        },
        hint: {
          ar: "اجعل `usedHours` خاصًا (`private`) ولا تضف له `setUsedHours` مباشرًا؛ اجعل كل تعديل يمر عبر `consume()`.",
          en: "Keep `usedHours` private with no raw setter so all changes flow through `consume()`.",
        },
        solution: {
          language: "java",
          code: `public class LabQuota {
    private final int maxHours;
    private int usedHours;

    public LabQuota(int maxHours) {
        this(maxHours, 0);
    }

    public LabQuota(int maxHours, int usedHours) {
        if (maxHours <= 0) {
            throw new IllegalArgumentException("maxHours must be positive");
        }
        if (usedHours < 0 || usedHours > maxHours) {
            throw new IllegalArgumentException("usedHours out of range");
        }
        this.maxHours = maxHours;
        this.usedHours = usedHours;
    }

    public void consume(int hours) {
        if (hours <= 0 || hours > remaining()) {
            throw new IllegalArgumentException("Invalid hours to consume: " + hours);
        }
        this.usedHours += hours;
    }

    public int remaining() {
        return maxHours - usedHours;
    }

    public int getMaxHours() { return maxHours; }
    public int getUsedHours() { return usedHours; }
}`,
          explanation: {
            ar: "إخفاء `usedHours` وتوجيه التعديل عبر `consume()` يضمن بقاء الثابت `0 <= usedHours <= maxHours` صحيحًا طوال عمر الكائن.",
            en: "Hiding `usedHours` and routing updates through `consume()` guarantees `0 <= usedHours <= maxHours` always holds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التغليف يحمي ثوابت المجال عبر حقول `private` ومنطق تحقق موحّد داخل المنشئ الأساسي ودوال التعديل.",
      "تمنع سلسلة المنشئات بـ `this(...)` تكرار شيفرة التهيئة وتجعل كل كائن يولد في حالة صالحة.",
      "الأعضاء `static` تنتمي إلى الصنف نفسه، ولا يمكنها الوصول مباشرةً إلى `this` أو حالة النسخة.",
      "لا يحقّق `final` وحده الثبات مع الحقول القابلة للتعديل؛ استخدم النسخ الدفاعي مثل `List.copyOf()`.",
      "كل إعادة تعريف لـ `equals()` يجب أن يصاحبها تعريف متسق لـ `hashCode()`، مع `toString()` خالٍ من الأسرار.",
    ],
    takeawaysEn: [
      "Encapsulation protects invariants with `private` fields and centralized validation in the canonical constructor and mutators.",
      "Constructor chaining with `this(...)` removes duplicated setup logic and keeps every instance valid from birth.",
      "`static` members belong to the class and cannot access `this` or instance state directly.",
      "`final` alone does not guarantee deep immutability; apply defensive copying such as `List.copyOf()`.",
      "Every `equals()` override requires a matching `hashCode()` override, plus a secret-free `toString()`.",
    ],
    glossary: [
      {
        term: "Invariant",
        definition: {
          ar: "شرط منطقي يجب أن يظل صحيحًا طوال عمر الكائن (مثل عدم كون الرصيد سالبًا).",
          en: "A condition that must remain true throughout an object's lifetime (e.g., balance >= 0).",
        },
      },
      {
        term: "Encapsulation",
        definition: {
          ar: "إخفاء الحالة الداخلية للصنف والتحكم في الوصول إليها عبر واجهة عامة منضبطة.",
          en: "Hiding a class's internal state and exposing controlled operations through a public API.",
        },
      },
      {
        term: "Defensive Copying",
        definition: {
          ar: "نسخ الكائنات القابلة للتعديل عند الاستقبال أو الإرجاع لمنع تعديل الحالة الداخلية من الخارج.",
          en: "Copying mutable objects on input or output to prevent callers from mutating internal state.",
        },
      },
      {
        term: "Constructor Chaining",
        definition: {
          ar: "استدعاء منشئ آخر داخل الصنف نفسه عبر `this(...)` لتوحيد التهيئة والتحقق.",
          en: "Calling another constructor in the same class via `this(...)` to centralize initialization and validation.",
        },
      },
      {
        term: "Representation Exposure",
        definition: {
          ar: "ثغرة تصميمية تحدث عند تسريب مرجع مباشر لحقل داخلي قابل للتعديل خارج الصنف.",
          en: "A flaw where a class exposes a direct reference to a mutable internal field to external callers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import java.util.List;
import java.util.Objects;

public final class StudentCard {
    private static final String ACADEMY = "Sanad Academy";
    private final String id;
    private final String name;
    private final List<String> skills;

    public StudentCard(String id, String name) {
        this(id, name, List.of());
    }

    public StudentCard(String id, String name, List<String> skills) {
        if (id == null || id.isBlank() || name == null || name.isBlank()) {
            throw new IllegalArgumentException("id and name are required");
        }
        this.id = id.strip();
        this.name = name.strip();
        this.skills = List.copyOf(skills);
    }

    public String id() { return id; }
    public String name() { return name; }
    public List<String> skills() { return skills; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof StudentCard other)) return false;
        return id.equals(other.id) && name.equals(other.name) && skills.equals(other.skills);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, name, skills);
    }

    @Override
    public String toString() {
        return ACADEMY + " | " + id + " - " + name + " " + skills;
    }

    public static void main(String[] args) {
        StudentCard card = new StudentCard("SA-01", "Amina", List.of("Java", "SQL"));
        System.out.println(card);
    }
}`,
    quiz: [
      {
        questionAr: "أي مستوى وصول يسمح بالوصول إلى العضو من الأصناف الموجودة في الحزمة نفسها فقط دون الأصناف الفرعية في حزم أخرى؟",
        questionEn: "Which access level grants access only to classes in the same package, excluding subclasses in other packages?",
        optionsAr: ["`private`", "`package-private` (دون معدّل)", "`protected`", "`public`"],
        optionsEn: ["`private`", "`package-private` (default)", "`protected`", "`public`"],
        answer: 1,
        explanationAr: "المستوى الافتراضي `package-private` يقتصر على الحزمة نفسها فقط، بينما يمتد `protected` ليشمل الأصناف الفرعية خارج الحزمة.",
        explanationEn: "The default `package-private` modifier restricts visibility to the same package, whereas `protected` also opens access to subclasses in other packages.",
      },
      {
        questionAr: "ما الذي يحدث عند إعادة تعريف `equals()` في صنف وتجاهل إعادة تعريف `hashCode()`؟",
        questionEn: "What happens if you override `equals()` without overriding `hashCode()`?",
        optionsAr: [
          "يرفض المترجم ترجمة الصنف",
          "تعمل `HashMap` و`HashSet` بصورة أسرع",
          "قد يفشل `HashSet` و`HashMap` في مطابقة كائنات متساوية منطقيًا",
          "تُستدعى دالة `toString()` بدلًا منها",
        ],
        optionsEn: [
          "The compiler refuses to compile the class",
          "`HashMap` and `HashSet` run faster",
          "`HashSet` and `HashMap` may fail to locate logically equal objects",
          "`toString()` is invoked instead",
        ],
        answer: 2,
        explanationAr: "يرتبط `HashSet` و`HashMap` بتوزيع العناصر وفق `hashCode()`؛ فإن اختلف الرمز لكائنين متساويين فلن يجدهما البحث.",
        explanationEn: "Hash-based collections bucket objects by `hashCode()`; equal objects with different hash codes break lookups and deduplication.",
      },
      {
        questionAr: "لماذا لا تكفي كلمة `final` وحدها لجعل حقل `List<String> tags` ثابتًا (`immutable`)؟",
        questionEn: "Why is `final` alone insufficient to make a `List<String> tags` field immutable?",
        optionsAr: [
          "لأن `final` تعمل مع الأنواع الأساسية فقط",
          "لأنها تمنع إعادة تعيين المرجع فقط ولا تمنع تعديل عناصر القائمة",
          "لأن JVM تتجاهل `final` في زمن التشغيل",
          "لأن `List` نوع غير متاح مع `private`",
        ],
        optionsEn: [
          "`final` only works on primitive types",
          "It prevents reassigning the reference, not mutating the list contents",
          "The JVM ignores `final` at runtime",
          "`List` cannot be declared `private`",
        ],
        answer: 1,
        explanationAr: "تمنع `final` تغيير المرجع نفسه، لذا يلزم إنشاء نسخة غير قابلة للتعديل عبر `List.copyOf()` لمنع تعديل العناصر.",
        explanationEn: "`final` freezes only the reference variable; defensive unmodifiable copying with `List.copyOf()` is required to freeze contents.",
      },
      {
        questionAr: "أين يجب أن يظهر الاستدعاء `this(...)` عند استخدام سلسلة المنشئات؟",
        questionEn: "Where must a `this(...)` call appear when chaining constructors?",
        optionsAr: [
          "في آخر سطر من المنشئ",
          "داخل جملة `if` للتحقق أولًا",
          "كأول تعليمة داخل جسم المنشئ",
          "بعد تعيين جميع الحقول `final`",
        ],
        optionsEn: [
          "On the last line of the constructor",
          "Inside an `if` guard",
          "As the very first statement in the constructor body",
          "After all `final` fields are assigned",
        ],
        answer: 2,
        explanationAr: "تُلزم Java بأن يكون استدعاء `this(...)` (أو `super(...)`) هو التعليمة الأولى في المنشئ لضمان تهيئة واحدة متسقة.",
        explanationEn: "Java requires `this(...)` (or `super(...)`) to be the first statement in a constructor so initialization follows a single valid path.",
      },
    ],
  },
  {
    slug: "java-inheritance-interfaces-sealed",
    titleAr: "الوراثة وتعدد الأشكال والواجهات والأنواع المختومة",
    titleEn: "Inheritance, polymorphism, interfaces, and sealed types",
    summaryAr:
      "فهم آليات التوسّع والتجريد في Java 21 LTS: الوراثة بـ extends والاستدعاء super وإعادة التعريف @Override والإرسال الديناميكي، والمقارنة بين الأصناف المجردة والواجهات، واستخدام دوال default وstatic في الواجهات، وتفضيل التركيب على الوراثة، وتصميم هرميات مغلقة باستخدام sealed وpermits مع switch الشاملة.",
    summaryEn:
      "Mastering abstraction and extensibility in Java 21 LTS: inheritance with extends, super, @Override, and dynamic dispatch, abstract classes vs. interfaces, default and static interface methods, favoring composition over inheritance, and modeling closed hierarchies with sealed/permits and exhaustive switch.",
    duration: "95 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/language/sealed-classes-and-interfaces.html",
    prerequisitesAr: [
      "فهم الأصناف والمنشئات ومعدّلات الوصول والتغليف من الدرس السابق.",
      "معرفة أساسيات عبارات `switch` الحديثة في Java 21.",
    ],
    prerequisitesEn: [
      "Understanding classes, constructors, access modifiers, and encapsulation from the previous lesson.",
      "Familiarity with modern Java 21 `switch` expressions.",
    ],
    objectivesAr: [
      "تطبيق الوراثة بـ `extends` و`super` و`@Override` وتفسير آلية الإرسال الديناميكي (`dynamic dispatch`) في زمن التشغيل.",
      "اختيار الواجهة (`interface`) أو الصنف المجرد (`abstract class`) بناءً على علاقة المجال والحاجة إلى الحالة المشتركة.",
      "توضيح متى يُفضَّل التركيب (`composition`) على الوراثة لتقليل الترابط الهش بين الأصناف.",
      "بناء هرمية أنواع مختومة باستخدام `sealed` و`permits` واستثمارها مع مطابقة الأنماط الشاملة في `switch` دون الحاجة إلى `default`.",
    ],
    objectivesEn: [
      "Use `extends`, `super`, and `@Override` correctly and explain how runtime dynamic dispatch resolves calls.",
      "Choose between an `interface` and an `abstract class` based on domain modeling and shared state needs.",
      "Recognize when composition should replace inheritance to avoid fragile hierarchies.",
      "Design closed hierarchies with `sealed` and `permits` and consume them with exhaustive pattern-matching `switch` expressions.",
    ],
    explanationAr: [
      "تتيح الوراثة (`inheritance`) لصنف فرعي إعادة استخدام وتخصيص سلوك صنف أب عبر الكلمة `extends` لتمثيل علاقة حقيقية من نوع «هو نوع من» (`is-a`). وعندما يُشار إلى كائن فرعي باستخدام مرجع من نوع الأب، يختار مشغّل `JVM` في زمن التشغيل النسخة الفعلية من الدالة وفق النوع الحقيقي للكائن، وهي الآلية المعروفة بتعدّد الأشكال (`polymorphism`) والإرسال الديناميكي (`dynamic dispatch`).",
      "ورغم قوة الوراثة، فإن المبالغة فيها تنتج هرميات عميقة وهشّة تجعل أي تغيير في الصنف الأب يكسر الأصناف الفرعية بطرق غير متوقعة. لذلك تنصح هندسة البرمجيات بمبدأ «فضّل التركيب على الوراثة» (`composition over inheritance`): بدل أن يرث الصنف سلوكًا لا يمثّل هويته، يحتفظ بمرجع إلى مكوّن مساعد (`has-a`) ويفوّض إليه العمل عبر واجهة واضحة.",
      "تُعرّف الواجهة (`interface`) عقدًا سلوكيًا يمكن لعدة أصناف غير مرتبطة تطبيقه عبر `implements` (وتدعم Java الوراثة المتعددة للواجهات لا للأصناف). ومنذ Java 8 أصبح بالإمكان إضافة دوال `default` لتطوير الواجهات دون كسر التطبيقات القديمة، ودوال `static` مساعدة مرتبطة بالواجهة نفسها. في المقابل، يُستخدم الصنف المجرد (`abstract class`) عندما تتشارك عدة أصناف فرعية حالةً داخلية (`fields`) ومنشئًا مشتركًا.",
      "جاءت الأصناف والواجهات المختومة (`sealed classes and interfaces`، قياسية منذ Java 17 ومُكتملة مع مطابقة الأنماط في Java 21) لملء فجوة مهمة: نمذجة مجموعة مغلقة ومعروفة مسبقًا من الأنواع الفرعية. وعند التصريح بـ `sealed interface PaymentMethod permits Card, BankTransfer, Voucher`، يتحقق المترجم من أن كل عبارة `switch` تغطي جميع الحالات الممكنة، فلا تفوت حالة جديدة أبدًا عند تطوير النظام.",
    ],
    explanationEn: [
      "Inheritance lets a subclass reuse and specialize a superclass via `extends` when modeling a true `is-a` relationship. When a subclass instance is referenced through a superclass type, the JVM selects the overridden method based on the object's actual runtime type—a mechanism called polymorphism and dynamic dispatch.",
      "Overusing inheritance creates deep, fragile hierarchies where changing a base class inadvertently breaks subclasses. Well-structured Java favors composition over inheritance: rather than inheriting behavior unrelated to identity, hold a reference to a collaborator (`has-a`) and delegate to it behind a clean interface.",
      "An `interface` defines a behavioral contract that unrelated classes can fulfill via `implements` (Java supports multiple interface inheritance, but single class inheritance). Interfaces may also define `default` methods for backward-compatible evolution and `static` helper methods. Choose an `abstract class` when subclasses genuinely share instance fields and constructor logic.",
      "Sealed classes and interfaces (standard in Java 17 and paired with exhaustive pattern matching in Java 21) let you model a fixed, known set of subtypes. With `sealed interface PaymentMethod permits Card, BankTransfer, Voucher`, the compiler enforces exhaustive `switch` expressions—turning forgotten cases into compile-time errors instead of runtime surprises.",
    ],
    sections: [
      {
        title: {
          ar: "الوراثة بـ `extends` و`super` و`@Override` والإرسال الديناميكي",
          en: "Inheritance with `extends`, `super`, `@Override`, and dynamic dispatch",
        },
        paragraphs: {
          ar: [
            "يبدأ منشئ الصنف الفرعي باستدعاء `super(...)` لتهيئة الجزء الموروث من الصنف الأب قبل تهيئة حقول الابن. وعند إعادة تعريف دالة، يجب وضع التعليق التوضيحي `@Override` دائمًا؛ لأنه يطلب من المترجم التحقق من تطابق التوقيع بدقة، مما يحميك من إنشاء دالة زائدة (`overload`) بالخطأ نتيجة خطأ إملائي.",
            "أثناء التنفيذ، يُربَط استدعاء الدوال غير الثابتة وغير الخاصة (`virtual methods`) بالنوع الفعلي للكائن في الذاكرة لا بنوع المتغير المعلن. هذا يسمح بكتابة دوال تستقبل النوع الأب وتعمل بسلاسة مع أي نوع فرعي يُضاف مستقبلًا.",
          ],
          en: [
            "A subclass constructor invokes `super(...)` to initialize inherited state before setting its own fields. Always annotate overridden methods with `@Override` so the compiler verifies the exact signature and prevents accidental overloading from typos.",
            "At runtime, non-static, non-private instance method calls bind dynamically to the actual object type on the heap rather than the declared reference type. This enables callers to program against the supertype while remaining open to new subtypes.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;

class Notification {
    private final String recipient;

    Notification(String recipient) {
        this.recipient = recipient;
    }

    String recipient() { return recipient; }

    String format() {
        return "To " + recipient + ": generic notice";
    }
}

class EmailNotification extends Notification {
    private final String subject;

    EmailNotification(String recipient, String subject) {
        super(recipient);
        this.subject = subject;
    }

    @Override
    String format() {
        return "EMAIL to " + recipient() + " | Subject: " + subject;
    }
}

public class DispatchDemo {
    public static void main(String[] args) {
        List<Notification> queue = List.of(
            new Notification("student@sanad.edu"),
            new EmailNotification("amina@sanad.edu", "Welcome")
        );
        for (Notification n : queue) {
            System.out.println(n.format()); // إرسال ديناميكي (dynamic dispatch)
        }
    }
}`,
          explanation: {
            ar: "رغم أن المتغير `n` من النوع `Notification`، يختار `JVM` في التكرار الثاني نسخة `EmailNotification.format()` تلقائيًا.",
            en: "Even though `n` is typed as `Notification`, the JVM dynamically invokes `EmailNotification.format()` for the second element.",
          },
          expectedOutput:
            "To student@sanad.edu: generic notice\nEMAIL to amina@sanad.edu | Subject: Welcome",
        },
      },
      {
        title: {
          ar: "الأصناف المجردة مقابل الواجهات ودوال `default`/`static`",
          en: "Abstract classes vs. interfaces and `default`/`static` methods",
        },
        paragraphs: {
          ar: [
            "يمكن للصنف الواحد أن يطبق عدة واجهات (`implements A, B`) لكنه يرث من صنف أب واحد فقط (`extends Base`). وتسمح دوال `default` بإضافة سلوك اختياري مشترك إلى الواجهة، كما تتيح دوال `static` تجميع أدوات الإنشاء أو التحقق المرتبطة بالواجهة. ومع ذلك، لا يمكن للواجهات تخزين حقول حالة غير ثابتة (`instance fields`) أو تعريف منشئات.",
            "إذا كان تعارض اسمي بين دالتي `default` موروثتين من واجهتين مختلفتين، يُجبر المترجم الصنف المُطبِّق على إعادة تعريف الدالة بنفسه لحسم التعارض صراحةً، ويمكنه استدعاء إحداهما عبر `InterfaceName.super.method()`.",
          ],
          en: [
            "A class may implement multiple interfaces (`implements A, B`) but extend only one superclass. `default` methods provide optional shared behavior for backward-compatible evolution, and `static` methods host interface-level helpers. However, interfaces cannot hold mutable instance state or constructors.",
            "If two implemented interfaces provide conflicting `default` methods with the same signature, the compiler forces the implementing class to override the method and disambiguate explicitly (optionally calling `InterfaceName.super.method()`).",
          ],
        },
        table: {
          title: {
            ar: "متى تستخدم الصنف المجرد ومتى تستخدم الواجهة؟",
            en: "When to choose an abstract class vs. an interface",
          },
          headers: {
            ar: ["المعيار", "الصنف المجرد (`abstract class`)", "الواجهة (`interface`)"],
            en: ["Criterion", "Abstract class", "Interface"],
          },
          rows: [
            {
              cellsAr: ["الوراثة المتعددة", "صنف أب واحد فقط", "واجهات متعددة مسموحة"],
              cellsEn: ["Multiple inheritance", "Single superclass only", "Multiple interfaces allowed"],
            },
            {
              cellsAr: ["حالة النسخة (`fields`)", "نعم (حقول عادية وخاصة)", "لا (فقط ثوابت `public static final`)"],
              cellsEn: ["Instance state", "Yes (any access level)", "No (`public static final` constants only)"],
            },
            {
              cellsAr: ["المنشئات", "نعم", "لا"],
              cellsEn: ["Constructors", "Yes", "No"],
            },
            {
              cellsAr: ["الاستخدام الأمثل", "مشاركة حالة ومنطق أساسي بين أنواع متقاربة", "تعريف عقد سلوكي بين أصناف متنوعة"],
              cellsEn: ["Best fit", "Shared base state and logic among close subtypes", "Behavioral contract across unrelated classes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "تفضيل التركيب على الوراثة (`Composition over Inheritance`)",
          en: "Favoring composition over inheritance",
        },
        paragraphs: {
          ar: [
            "تقع أخطاء تصميمية شائعة عندما يرث صنف مثل `CourseReportService` من `ArrayList` أو `PdfWriter` لمجرد إعادة استخدام بعض الدوال. في هذه الحالة ينكشف كل API الخاص بالصنف الأب للمستخدمين، ويصعب استبدال أداة التصدير لاحقًا أو اختبار الصنف بمعزل عن تبعياته.",
            "باستخدام التركيب (`composition`)، يعتمد الصنف على واجهة مثل `ReportExporter` تُمرَّر له عبر المنشئ (حقن التبعية `Dependency Injection`). ويمكن تبديل التنفيذ من PDF إلى CSV أو إلى بديل تجريبي في الاختبارات دون لمس شيفرة الخدمة نفسها.",
          ],
          en: [
            "A classic anti-pattern is extending a utility or collection class (such as `ArrayList` or `PdfWriter`) solely to reuse helper methods. Doing so leaks the entire superclass API to callers and locks the class to a single implementation.",
            "With composition, the service accepts a collaborators' interface (such as `ReportExporter`) through its constructor. You can swap PDF for CSV—or inject a fake exporter in unit tests—without modifying the service itself.",
          ],
        },
        code: {
          language: "java",
          snippet: `interface ReportExporter {
    String export(String title, int rowCount);

    default String header(String title) {
        return "=== " + title + " ===";
    }

    static ReportExporter plainText() {
        return (title, rows) -> "[TXT] " + title + " (" + rows + " rows)";
    }
}

public class CourseReportService {
    private final ReportExporter exporter;

    public CourseReportService(ReportExporter exporter) {
        this.exporter = exporter;
    }

    public String generate(String courseName, int enrolled) {
        return exporter.header(courseName) + "\n" + exporter.export(courseName, enrolled);
    }

    public static void main(String[] args) {
        CourseReportService svc = new CourseReportService(ReportExporter.plainText());
        System.out.println(svc.generate("Java 21 Core", 42));
    }
}`,
          explanation: {
            ar: "يوضح المثال تعاون دوال `default` و`static` في الواجهة مع مبدأ التركيب: الخدمة لا ترث `ReportExporter` بل تستخدمه كحقل خاص.",
            en: "This example pairs interface `default` and `static` methods with composition: the service holds a `ReportExporter` instead of extending it.",
          },
          expectedOutput: "=== Java 21 Core ===\n[TXT] Java 21 Core (42 rows)",
        },
      },
      {
        title: {
          ar: "الأنواع المختومة (`sealed` / `permits`) مع `switch` الشاملة",
          en: "Sealed hierarchies (`sealed` / `permits`) with exhaustive `switch`",
        },
        paragraphs: {
          ar: [
            "يقيّد المعدّل `sealed` الأصناف أو الواجهات المسموح لها بالوراثة أو التطبيق عبر قائمة صريحة تلي الكلمة `permits`. ويجب أن يصرّح كل نوع فرعي مسموح به بأحد ثلاثة معدّلات: `final` (لإغلاق الفرع)، أو `sealed` (لمتابعة التقييد بقائمة أخرى)، أو `non-sealed` (لإعادة فتح الفرع للوراثة الحرة).",
            "في Java 21 LTS، عندما تدمج واجهة مختومة مع تعبير `switch` لمطابقة الأنماط (`pattern matching for switch`)، يتحقق المترجم تلقائيًا من تغطية جميع الأنواع المسموح بها دون الحاجة إلى فرع `default`. هذه الميزة تمنع ثغرة منطقية شهيرة عند إضافة نوع جديد لاحقًا، إذ يوقف المترجم البناء مباشرةً حتى تعالج الحالة الجديدة في جميع المواضع.",
          ],
          en: [
            "The `sealed` modifier restricts which classes or interfaces may extend or implement a type using an explicit `permits` list. Every permitted subtype must declare itself `final` (closed), `sealed` (further restricted), or `non-sealed` (open again to arbitrary subclassing).",
            "In Java 21 LTS, combining a sealed hierarchy with pattern matching in a `switch` expression lets the compiler prove exhaustiveness without a `default` branch. If a teammate later adds a new permitted subtype, every unhandled `switch` becomes a compile-time error instead of a silent bug.",
          ],
        },
        code: {
          language: "java",
          snippet: `public sealed interface PaymentResult
        permits PaymentResult.Approved, PaymentResult.Declined, PaymentResult.Pending {

    record Approved(String receiptId) implements PaymentResult {}
    record Declined(String reasonCode) implements PaymentResult {}
    record Pending(int retryAfterSeconds) implements PaymentResult {}

    static String userMessage(PaymentResult result) {
        return switch (result) {
            case Approved(var id) -> "Payment approved: " + id;
            case Declined(var code) -> "Payment declined (" + code + ")";
            case Pending(var secs) -> "Processing, retry in " + secs + "s";
        };
    }

    static void main(String[] args) {
        System.out.println(userMessage(new Approved("RCP-900")));
        System.out.println(userMessage(new Declined("INSUFFICIENT_FUNDS")));
    }
}`,
          explanation: {
            ar: "لاحظ غياب `default`: بما أن `PaymentResult` مختومة والأنواع الفرعية الثلاثة مغطاة بالكامل عبر تفكيك السجلات (`record patterns`)، يقبل المترجم التعبير بوصفه شاملًا.",
            en: "Notice there is no `default` branch: because `PaymentResult` is sealed and all three permitted records are handled via record patterns, the compiler guarantees exhaustiveness.",
          },
          expectedOutput: "Payment approved: RCP-900\nPayment declined (INSUFFICIENT_FUNDS)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: الأنواع المختومة تمنع التجاوز غير المصرّح به",
            en: "Security note: Sealed hierarchies prevent untrusted extensions",
          },
          body: {
            ar: "عند نمذجة سياسات المصادقة أو نتائج الدفع أو الأوامر الحساسة، تمنع `sealed` أي شيفرة خارجية من إنشاء صنف فرعي خبيث وتمريره عبر الواجهة العامة لتخطّي فحوصات الأمان، كما يضمن `switch` الشامل عدم سقوط أي حالة دون معالجة صريحة.",
            en: "When modeling authentication policies, payment outcomes, or sensitive commands, `sealed` types stop external code from slipping in unauthorized subtypes, and exhaustive `switch` ensures no branch fails open silently.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إضافة فرع `default` يخفي أخطاء التوسّع في `sealed`",
          en: "Adding a `default` branch that defeats exhaustiveness",
        },
        body: {
          ar: "إذا أضفت `default` في عبارة `switch` على نوع مختوم `sealed`، فإنك تعطّل تحذير المترجم عند إضافة نوع فرعي جديد مستقبلًا، فتُعالج الحالة الجديدة بصمت بدلًا من اكتشافها فورًا وقت الترجمة.",
          en: "Adding a catch-all `default` branch on a sealed type silences the compiler when new permitted subtypes are added later, hiding missing cases until runtime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء دالة قابلة لإعادة التعريف داخل منشئ الصنف الأب",
          en: "Calling an overridable method from a superclass constructor",
        },
        body: {
          ar: "إذا استدعى منشئ الصنف الأب دالةً غير `final` أو غير `private` وأعاد الابن تعريفها، فستُنفّذ نسخة الابن قبل أن تُهيّأ حقوله الخاصة، مما يسبّب قيمًا صفرية أو `NullPointerException` غير متوقعة.",
          en: "If a superclass constructor calls an overridable method, the subclass override executes before subclass fields are initialized, producing default zero/null values or `NullPointerException`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نمذجة أشكال هندسية باستخدام `sealed interface`",
          en: "Model geometric shapes with a `sealed interface`",
        },
        prompt: {
          ar: "أنشئ هرمية مختومة `Shape` تسمح فقط بـ `Circle` و`Rectangle` واحسب المساحة باستخدام تعبير `switch` شامل دون `default`.",
          en: "Create a sealed hierarchy `Shape` permitting only `Circle` and `Rectangle`, and compute area via an exhaustive `switch` without `default`.",
        },
        requirements: {
          ar: [
            "عرّف `sealed interface Shape permits Circle, Rectangle`.",
            "استخدم `record Circle(double radius)` و`record Rectangle(double width, double height)` مع تحقق من القيم الموجبة.",
            "اكتب دالة `static double area(Shape s)` باستخدام مطابقة أنماط شاملة.",
          ],
          en: [
            "Declare `sealed interface Shape permits Circle, Rectangle`.",
            "Define `record Circle(double radius)` and `record Rectangle(double width, double height)` rejecting non-positive dimensions.",
            "Implement `static double area(Shape s)` with exhaustive pattern matching.",
          ],
        },
        hint: {
          ar: "استفد من تفكيك السجل في الحالات مثل `case Circle(var r) -> Math.PI * r * r;`.",
          en: "Use record patterns such as `case Circle(var r) -> Math.PI * r * r;`.",
        },
        solution: {
          language: "java",
          code: `public sealed interface Shape permits Shape.Circle, Shape.Rectangle {
    record Circle(double radius) implements Shape {
        public Circle {
            if (radius <= 0) throw new IllegalArgumentException("radius must be > 0");
        }
    }

    record Rectangle(double width, double height) implements Shape {
        public Rectangle {
            if (width <= 0 || height <= 0) {
                throw new IllegalArgumentException("dimensions must be > 0");
            }
        }
    }

    static double area(Shape shape) {
        return switch (shape) {
            case Circle(var r) -> Math.PI * r * r;
            case Rectangle(var w, var h) -> w * h;
        };
    }
}`,
          explanation: {
            ar: "تحمي المنشئات المدمجة الثوابت وتضمن `sealed` شمولية `switch` دون `default`.",
            en: "Compact constructors validate invariants and the sealed hierarchy lets `switch` stay exhaustive without `default`.",
          },
        },
      },
      {
        title: {
          ar: "تحويل وراثة غير سليمة إلى تركيب (`Composition`)",
          en: "Refactor brittle inheritance into composition",
        },
        prompt: {
          ar: "لديك خدمة إشعارات تحتاج إلى إرسال رسائل عبر قناة قابلة للاستبدال (SMS أو Email). طبّق ذلك باستخدام واجهة `MessageSender` والتركيب.",
          en: "An alert service must dispatch messages over a swappable channel (SMS or Email). Implement it using a `MessageSender` interface and composition.",
        },
        requirements: {
          ar: [
            "عرّف الواجهة `MessageSender` بدالة `void send(String to, String body)`.",
            "قدّم تطبيقين: `SmsSender` و`EmailSender`.",
            "أنشئ الصنف `AlertService` الذي يستقبل `MessageSender` في المنشئ ويعيد التوجيه إليه.",
          ],
          en: [
            "Define `MessageSender` with `void send(String to, String body)`.",
            "Provide `SmsSender` and `EmailSender` implementations.",
            "Create `AlertService` accepting `MessageSender` in its constructor and delegating to it.",
          ],
        },
        hint: {
          ar: "تحقق من أن `MessageSender` ليس `null` باستخدام `Objects.requireNonNull` داخل منشئ `AlertService`.",
          en: "Validate non-null injection in `AlertService` with `Objects.requireNonNull`.",
        },
        solution: {
          language: "java",
          code: `import java.util.Objects;

interface MessageSender {
    void send(String to, String body);
}

class SmsSender implements MessageSender {
    @Override
    public void send(String to, String body) {
        System.out.println("[SMS -> " + to + "] " + body);
    }
}

class EmailSender implements MessageSender {
    @Override
    public void send(String to, String body) {
        System.out.println("[EMAIL -> " + to + "] " + body);
    }
}

public class AlertService {
    private final MessageSender sender;

    public AlertService(MessageSender sender) {
        this.sender = Objects.requireNonNull(sender, "sender is required");
    }

    public void notifyLogin(String recipient) {
        sender.send(recipient, "New sign-in detected");
    }
}`,
          explanation: {
            ar: "تستقل `AlertService` تمامًا عن تفاصيل الإرسال ويمكن اختبارها أو تبديل قناتها في أي وقت.",
            en: "`AlertService` stays decoupled from transport details and supports easy testing and channel swapping.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `@Override` دائمًا ليضمن المترجم تطابق التوقيع ويمنع أخطاء التحميل الزائد غير المقصودة.",
      "اختر `interface` لتعريف العقود السلوكية المتعددة، و`abstract class` عند مشاركة حقول حالة ومنشئات.",
      "تفضيل التركيب (`has-a`) على الوراثة (`is-a`) يقلّل الترابط ويسهّل الاختبار والتوسّع.",
      "تمكّن الأنواع المختومة (`sealed` / `permits`) من نمذجة هرميات مغلقة وتفعيل `switch` الشاملة في Java 21.",
      "لا تضف فرع `default` على نوع مختوم إذا كنت تريد أن ينبّهك المترجم عند إضافة حالة جديدة.",
    ],
    takeawaysEn: [
      "Always mark overrides with `@Override` so the compiler verifies signatures and prevents accidental overloads.",
      "Choose `interface` for behavioral contracts and `abstract class` for shared instance state and constructors.",
      "Prefer composition (`has-a`) over inheritance (`is-a`) for looser coupling and easier testing.",
      "`sealed` / `permits` models closed type hierarchies that pair naturally with exhaustive Java 21 `switch`.",
      "Omit `default` on sealed switches so future subtypes trigger compile-time reminders.",
    ],
    glossary: [
      {
        term: "Dynamic Dispatch",
        definition: {
          ar: "آلية اختيار تنفيذ الدالة المعاد تعريفها في زمن التشغيل بناءً على النوع الفعلي للكائن لا المرجع.",
          en: "Runtime selection of an overridden method implementation based on the object's actual type.",
        },
      },
      {
        term: "Composition",
        definition: {
          ar: "تجميع كائنات داخل صنف آخر عبر حقول مرجعية وتفويض العمل إليها بدل الوراثة منها.",
          en: "Building classes by holding references to collaborators and delegating behavior rather than inheriting.",
        },
      },
      {
        term: "Sealed Hierarchy",
        definition: {
          ar: "عائلة أصناف أو واجهات محددة ومغلقة صراحةً باستخدام `sealed` و`permits`.",
          en: "A closed family of classes or interfaces explicitly restricted with `sealed` and `permits`.",
        },
      },
      {
        term: "Exhaustive Switch",
        definition: {
          ar: "عبارة `switch` يتحقق المترجم من أنها تعالج جميع القيم أو الأنواع الفرعية الممكنة دون `default`.",
          en: "A `switch` expression verified by the compiler to handle every possible subtype or constant.",
        },
      },
      {
        term: "Default Method",
        definition: {
          ar: "دالة مزودة بتنفيذ افتراضي داخل واجهة لتوسيعها دون كسر الأصناف القديمة التي تطبقها.",
          en: "An interface method with a body allowing API evolution without breaking existing implementors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `public sealed interface GradeOutcome
        permits GradeOutcome.Passed, GradeOutcome.Retake {

    record Passed(int score) implements GradeOutcome {
        public Passed {
            if (score < 60 || score > 100) throw new IllegalArgumentException("Invalid pass score");
        }
    }

    record Retake(int score, String feedback) implements GradeOutcome {
        public Retake {
            if (score < 0 || score >= 60) throw new IllegalArgumentException("Invalid retake score");
        }
    }

    static String summary(GradeOutcome outcome) {
        return switch (outcome) {
            case Passed(var score) -> "PASS (" + score + "/100)";
            case Retake(var score, var msg) -> "RETAKE (" + score + "/100) - " + msg;
        };
    }

    static void main(String[] args) {
        System.out.println(summary(new Passed(88)));
        System.out.println(summary(new Retake(48, "Review unit 1")));
    }
}`,
    quiz: [
      {
        questionAr: "ما المعدّلات المسموح بها لأي صنف فرعي مدرج داخل قائمة `permits` لواجهة مختومة `sealed`؟",
        questionEn: "Which modifiers are allowed on a direct subtype listed in a `sealed` type's `permits` clause?",
        optionsAr: [
          "`abstract` أو `public` فقط",
          "`final` أو `sealed` أو `non-sealed`",
          "`static` أو `private` فقط",
          "لا يُطلب أي معدّل خاص",
        ],
        optionsEn: [
          "`abstract` or `public` only",
          "`final`, `sealed`, or `non-sealed`",
          "`static` or `private` only",
          "No special modifier is required",
        ],
        answer: 1,
        explanationAr: "تفرض Java أن يحدد كل نوع فرعي مسموح به مصيره في الهرمية صراحةً عبر `final` أو `sealed` أو `non-sealed`.",
        explanationEn: "Java requires every permitted subtype to declare itself explicitly as `final`, `sealed`, or `non-sealed`.",
      },
      {
        questionAr: "أي خيار يميّز الصنف المجرد (`abstract class`) عن الواجهة (`interface`) في Java؟",
        questionEn: "Which capability distinguishes an `abstract class` from an `interface` in Java?",
        optionsAr: [
          "دعم الدوال الثابتة `static`",
          "إمكانية تعريف حقول حالة غير ثابتة ومنشئات",
          "القدرة على تطبيق أكثر من واحد داخل الصنف نفسه",
          "إمكانية استخدام `default`",
        ],
        optionsEn: [
          "Support for `static` methods",
          "Declaring non-static instance fields and constructors",
          "Implementing more than one in the same class",
          "Declaring `default` methods",
        ],
        answer: 1,
        explanationAr: "يمكن للصنف المجرد الاحتفاظ بحالة مشتركة (`instance fields`) ومنشئات، بينما لا تدعم الواجهة ذلك.",
        explanationEn: "An abstract class can hold mutable instance fields and constructors; interfaces cannot.",
      },
      {
        questionAr: "ما الغرض الأساسي من وضع `@Override` فوق دالة معاد تعريفها؟",
        questionEn: "What is the primary purpose of annotating a method with `@Override`?",
        optionsAr: [
          "تحسين سرعة التنفيذ داخل JVM",
          "إلزام المترجم بالتحقق من تطابق توقيع الدالة مع الصنف الأب أو الواجهة",
          "جعل الدالة `static` تلقائيًا",
          "إخفاء الدالة عن الأصناف الفرعية",
        ],
        optionsEn: [
          "Speeding up execution in the JVM",
          "Making the compiler verify that the method signature matches a supertype method",
          "Automatically making the method `static`",
          "Hiding the method from subclasses",
        ],
        answer: 1,
        explanationAr: "يكشف `@Override` فورًا أي خطأ إملائي في اسم الدالة أو معاملاتها بدلًا من إنشاء `overload` خاطئ.",
        explanationEn: "`@Override` catches signature mismatches at compile time instead of silently creating an unintended overload.",
      },
      {
        questionAr: "ما الميزة التي يمنحها تعبير `switch` الشامل مع الأنواع المختومة (`sealed`) دون استخدام `default`؟",
        questionEn: "What benefit does an exhaustive `switch` over a `sealed` hierarchy provide when omitting `default`?",
        optionsAr: [
          "يلغي الحاجة إلى `equals()`",
          "يُظهر خطأ ترجمة فور إضافة نوع فرعي جديد غير معالَج",
          "يسمح بتجاهل الاستثناءات المفحوصة",
          "يجبر جميع الأنواع الفرعية أن تكون `non-sealed`",
        ],
        optionsEn: [
          "It removes the need for `equals()`",
          "It triggers a compile-time error if a new permitted subtype is left unhandled",
          "It lets callers ignore checked exceptions",
          "It forces all subtypes to be `non-sealed`",
        ],
        answer: 1,
        explanationAr: "عدم وجود `default` يجعل المترجم حارسًا للشمولية في جميع مواضع `switch` عند تطوير الهرمية.",
        explanationEn: "Omitting `default` lets the compiler flag every unhandled branch whenever the sealed hierarchy grows.",
      },
    ],
  },
  {
    slug: "java-records-enums-exceptions",
    titleAr: "السجلات والتعدادات والاستثناءات وإدارة الموارد",
    titleEn: "Records, enums, exceptions, and resource management",
    summaryAr:
      "استخدام ميزات النمذجة والسلامة الحديثة في Java 21 LTS: السجلات (`record`) والمنشئات المدمجة للتحقق من الثوابت، والتعدادات الغنية (`enum`) المزوّدة بحقول ودوال، والتمييز بين الاستثناءات المفحوصة وغير المفحوصة وبناء استثناءات مجال مخصّصة، وإدارة الموارد بأمان عبر `try-with-resources` و`AutoCloseable`، وتجنّب ابتلاع الاستثناءات أو تسريب تفاصيل التتبّع للمستخدمين.",
    summaryEn:
      "Leveraging modern modeling and reliability features in Java 21 LTS: `record` classes with compact validating constructors, rich `enum` types with fields and methods, checked vs. unchecked exceptions and custom domain exceptions, deterministic cleanup via `try-with-resources` and `AutoCloseable`, and never swallowing exceptions or leaking stack traces.",
    duration: "95 دقيقة",
    source: "https://docs.oracle.com/en/java/javase/21/language/records.html",
    prerequisitesAr: [
      "فهم الأصناف والثبات (`immutability`) وعقد `equals`/`hashCode`/`toString`.",
      "معرفة الواجهات والتراكيب الشرطية الأساسية في Java.",
    ],
    prerequisitesEn: [
      "Understanding classes, immutability, and the `equals`/`hashCode`/`toString` contract.",
      "Familiarity with Java interfaces and basic control flow.",
    ],
    objectivesAr: [
      "بناء كائنات نقل بيانات ثابتة ومختصرة باستخدام `record` وفرض التحقق داخل المنشئ المدمج (`compact constructor`).",
      "تصميم تعدادات `enum` غنية بالسلوك تحمل حقولًا نهائية ودوال مجال بدلًا من الثوابت النصية أو الرقمية الهشّة.",
      "التمييز بين الاستثناءات المفحوصة (`checked`) وغير المفحوصة (`unchecked`) وتصميم استثناءات مجال معبّرة.",
      "تطبيق `try-with-resources` مع `AutoCloseable` لإغلاق الموارد تلقائيًا ومعالجة الأخطاء دون ابتلاعها أو تسريب `stack trace`.",
    ],
    objectivesEn: [
      "Model concise immutable data carriers with `record` and validate invariants in compact constructors.",
      "Design rich `enum` types carrying final fields and domain methods instead of fragile string or integer constants.",
      "Distinguish checked from unchecked exceptions and create expressive domain-specific exception types.",
      "Use `try-with-resources` with `AutoCloseable` for safe cleanup while never swallowing exceptions or leaking stack traces.",
    ],
    explanationAr: [
      "تُزيل السجلات (`record`، قياسية منذ Java 16) مئات الأسطر الروتينية عند نمذجة حوامل البيانات الثابتة (`data carriers`). فبكتابة سطر واحد مثل `record Point(int x, int y) {}`، يولّد المترجم تلقائيًا حقولًا `private final`، ومنشئًا أساسيًا، ودوال وصول باسم المكونات (`x()`, `y()`)، وتنفيذًا صحيحًا لـ `equals()` و`hashCode()` و`toString()`. كما يتيح المنشئ المدمج (`compact constructor`) فرض التحقق أو تطبيع المدخلات والنسخ الدفاعي دون إعادة كتابة التعيينات.",
      "التعداد (`enum`) في Java هو صنف كامل القوة يمثّل مجموعة ثابتة ومحدودة من الثوابت الآمنة نوعيًا (`type-safe constants`). ويمكن تزويد كل ثابت في الـ `enum` بحقول نهائية ومنشئ خاص ودوال سلوك، مما يستبدل سلاسل `if-else` المتناثرة أو الرموز النصية المعرّضة للأخطاء الإملائية (مثل `\"HIGH\"` مقابل `\"HGIH\"`) بنموذج واضح يتحقق منه المترجم.",
      "تمثّل الاستثناءات (`exceptions`) المسار الموحّد لمعالجة الأعطال في Java. الاستثناءات المفحوصة (`checked`، ترث من `Exception` دون `RuntimeException`) تجبر المستدعي على معالجتها أو التصريح بها بـ `throws`، وتناسب أعطال البيئة المتوقعة القابلة للتعافي مثل فشل قراءة ملف. أما الاستثناءات غير المفحوصة (`unchecked`، ترث من `RuntimeException`) فتمثّل أخطاء برمجية أو مخالفات ثوابت مثل `IllegalArgumentException`.",
      "يجب دائمًا إغلاق الموارد الخارجية (الملفات، الاتصالات، المقابس) حتى عند حدوث خطأ؛ وتوفّر بنية `try-with-resources` ضمانًا حتميًا بإغلاق كل مورد يطبّق `AutoCloseable` تلقائيًا بترتيب عكسي لفتحه. وعلى الصعيد الأمني، يُمنع منعًا باتًا ابتلاع الاستثناء بـ `catch` فارغ، أو عرض `stack trace` الخام للمستخدم النهائي بما يكشف بنية الخادم أو مسارات الملفات الداخلية.",
    ],
    explanationEn: [
      "Records (standard since Java 16) remove boilerplate when modeling immutable data carriers. Declaring `record Point(int x, int y) {}` instructs the compiler to synthesize `private final` fields, a canonical constructor, accessor methods (`x()`, `y()`), and consistent `equals()`, `hashCode()`, and `toString()`. A compact constructor lets you validate, normalize, and defensively copy inputs without repeating field assignments.",
      "In Java, an `enum` is a full-fledged class representing a fixed set of type-safe constants. Enum constants can carry `final` fields, a private constructor, and domain methods—replacing fragile magic strings or integer codes with compiler-checked values.",
      "Exceptions provide Java's structured error-handling model. Checked exceptions (subclasses of `Exception` other than `RuntimeException`) must be caught or declared with `throws`, fitting recoverable external conditions like missing files. Unchecked exceptions (subclasses of `RuntimeException`) represent contract violations or programming errors such as `IllegalArgumentException`.",
      "External resources (files, sockets, database connections) must always be released even when failures occur. `try-with-resources` deterministically closes every `AutoCloseable` resource in reverse declaration order. From a security standpoint, never swallow exceptions with empty `catch` blocks and never expose raw stack traces or sensitive internals to end users.",
    ],
    sections: [
      {
        title: {
          ar: "السجلات (`record`) والمنشئ المدمج (`compact constructor`)",
          en: "Records and compact constructors",
        },
        paragraphs: {
          ar: [
            "كل سجل (`record`) هو صنف `final` ضمنيًا يرث من `java.lang.Record`؛ لذلك لا يمكنه أن يرث من صنف آخر، لكنه يستطيع تطبيق أي عدد من الواجهات (بما في ذلك الواجهات المختومة `sealed`). وتُحذف أسماء `get` في دوال الوصول المولّدة (`email()` بدلًا من `getEmail()`).",
            "يتيح المنشئ المدمج كتابة التحقق مباشرةً دون تكرار قائمة المعاملات أو جملة `this.field = field`. وإذا عدّلت معاملًا مثل `email = email.strip().toLowerCase()` داخل المنشئ المدمج، يخزّن المترجم القيمة المطبّعة تلقائيًا في الحقل النهائي. كما يجب تطبيق النسخ الدفاعي للقوائم داخل المنشئ المدمج لأن `record` لا ينسخ محتوى المجموعات تلقائيًا.",
          ],
          en: [
            "Every `record` is implicitly `final` and extends `java.lang.Record`, so it cannot extend another class, though it can implement interfaces (including `sealed` interfaces). Generated accessors match the component names directly (`email()` rather than `getEmail()`).",
            "A compact constructor omits the parameter list and explicit `this.field = field` assignments. Reassigning a parameter inside it (e.g., `email = email.strip().toLowerCase()`) automatically stores the normalized value. Always apply defensive copying inside the compact constructor for mutable components like `List`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;

public record CourseBadge(String code, String title, List<String> tags) {
    public CourseBadge {
        if (code == null || code.isBlank()) {
            throw new IllegalArgumentException("code must not be blank");
        }
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("title must not be blank");
        }
        code = code.strip().toUpperCase();
        title = title.strip();
        tags = List.copyOf(tags); // نسخة دفاعية ثابتة
    }

    public static void main(String[] args) {
        CourseBadge badge = new CourseBadge(" jv-21 ", "Java LTS", List.of("OOP", "Sealed"));
        System.out.println(badge);
    }
}`,
          explanation: {
            ar: "يطبع السجل تمثيلًا واضحًا تلقائيًا دون كتابة `toString()`، وتكون قائمة `tags` محمية ضد التعديل الخارجي بفضل `List.copyOf`.",
            en: "The record prints a clean representation automatically, and `tags` is shielded against external mutation via `List.copyOf`.",
          },
          expectedOutput: "CourseBadge[code=JV-21, title=Java LTS, tags=[OOP, Sealed]]",
        },
      },
      {
        title: {
          ar: "التعدادات الغنية (`enum`) بحقول ودوال",
          en: "Rich `enum` types with fields and methods",
        },
        paragraphs: {
          ar: [
            "كل ثابت في `enum` هو نسخة وحيدة (`singleton`) من نوع التعداد تُنشأ عند تحميل الصنف. ومنشئات الـ `enum` تكون دائمًا `private` (صراحةً أو ضمنيًا) لمنع إنشاء قيم غير مصرح بها في زمن التشغيل.",
            "يتيح ربط البيانات والسلوك داخل الـ `enum` إزالة سلاسل الشروط المكرّرة في التطبيق؛ مثل ربط كل مستوى أولوية بزمن استجابة SLA ورسالة وصفية ثابتة، كما يمكن مقارنة ثوابت الـ `enum` بأمان تام باستخدام `==`.",
          ],
          en: [
            "Each `enum` constant is a singleton instance initialized when the enum class loads. Enum constructors are implicitly `private`, guaranteeing no extra values can be fabricated at runtime.",
            "Attaching final fields and helper methods to an enum eliminates scattered conditionals—such as storing an SLA duration alongside each priority level. Enum constants can also be compared safely using `==`.",
          ],
        },
        code: {
          language: "java",
          snippet: `public enum TicketPriority {
    LOW(72, "Standard queue"),
    MEDIUM(24, "Same-day review"),
    HIGH(4, "Urgent response");

    private final int slaHours;
    private final String label;

    TicketPriority(int slaHours, String label) {
        this.slaHours = slaHours;
        this.label = label;
    }

    public int slaHours() { return slaHours; }
    public String label() { return label; }
    public boolean isUrgent() { return this == HIGH; }

    public static void main(String[] args) {
        TicketPriority p = TicketPriority.HIGH;
        System.out.println(p + ": " + p.slaHours() + "h, urgent=" + p.isUrgent());
    }
}`,
          explanation: {
            ar: "تُحفظ قواعد SLA داخل التعداد نفسه، مما يمنع تضاربها بين وحدات النظام المختلفة.",
            en: "Keeping SLA metadata inside `TicketPriority` prevents drift across different modules.",
          },
          expectedOutput: "HIGH: 4h, urgent=true",
        },
      },
      {
        title: {
          ar: "الاستثناءات المفحوصة وغير المفحوصة واستثناءات المجال",
          en: "Checked vs. unchecked exceptions and custom domain exceptions",
        },
        paragraphs: {
          ar: [
            "ينبغي عدم استخدام الاستثناءات للتحكم في التدفق العادي للبرنامج (مثل التحقق الروتيني من عدم وجود عنصر). بدلًا من ذلك، تُخصّص الاستثناءات للحالات الاستثنائية غير المتوقعة أو انتهاك العقود. وتساعد الاستثناءات المخصّصة بأسماء واضحة من المجال (مثل `InsufficientQuotaException`) طبقة العرض على تقديم رسالة دقيقة ومفيدة للمستخدم.",
            "عند التقاط استثناء تقني منخفض المستوى (مثل `SQLException` أو `IOException`) وتحويله إلى استثناء مجال أعلى، مرّر الاستثناء الأصلي بوصفه سببًا (`cause`) عبر `super(message, cause)` ليظل السجل التقني الكامل محفوظًا للمطوّرين دون فقدان السياق.",
          ],
          en: [
            "Avoid using exceptions for normal control flow. Reserve them for exceptional failures or violated contracts. Domain-specific exceptions (such as `InsufficientQuotaException`) give callers a clear, semantic signal they can map to user-friendly responses.",
            "When wrapping a low-level technical exception (like `IOException` or `SQLException`) into a domain exception, always pass the original exception as the `cause` via `super(message, cause)` so diagnostic context is preserved for server logs.",
          ],
        },
        table: {
          title: {
            ar: "المقارنة بين الاستثناءات المفحوصة وغير المفحوصة",
            en: "Checked vs. unchecked exceptions",
          },
          headers: {
            ar: ["الخاصية", "مفحوصة (`Checked`)", "غير مفحوصة (`Unchecked`)"],
            en: ["Aspect", "Checked", "Unchecked"],
          },
          rows: [
            {
              cellsAr: ["الفئة الأساسية", "`Exception` (عدا `RuntimeException`)", "`RuntimeException`"],
              cellsEn: ["Superclass", "`Exception` (excluding `RuntimeException`)", "`RuntimeException`"],
            },
            {
              cellsAr: ["فحص المترجم", "إلزامي (`try-catch` أو `throws`)", "غير إلزامي وقت الترجمة"],
              cellsEn: ["Compiler check", "Mandatory (`try-catch` or `throws`)", "Not enforced at compile time"],
            },
            {
              cellsAr: ["متى تُستخدم؟", "حالة متوقعة وقابلة للتعافي (مثل فقدان ملف)", "خطأ برمجي أو خرق عقد (مثل معامل غير صالح)"],
              cellsEn: ["When to use", "Recoverable external condition (e.g., missing file)", "Contract violation or bug (e.g., invalid argument)"],
            },
            {
              cellsAr: ["أمثلة قياسية", "`IOException`, `TimeoutException`", "`IllegalArgumentException`, `NullPointerException`"],
              cellsEn: ["Standard examples", "`IOException`, `TimeoutException`", "`IllegalArgumentException`, `NullPointerException`"],
            },
          ],
        },
      },
      {
        title: {
          ar: "إدارة الموارد بأمان: `try-with-resources` و`AutoCloseable`",
          en: "Safe resource management: `try-with-resources` and `AutoCloseable`",
        },
        paragraphs: {
          ar: [
            "كانت الكتلة القديمة `try-catch-finally` تتطلب كتابة إغلاق يدوي معقد قد يخفي الاستثناء الأصلي إذا فشل `close()` نفسه. منذ Java 7، تحل بنية `try-with-resources` هذه المشكلة بالكامل لكل مورد يطبّق الواجهة `AutoCloseable` (أو `Closeable`): فهي تغلق الموارد تلقائيًا بترتيب عكسي لإنشائها، وتحفظ أي استثناء ثانوي داخل `getSuppressed()` دون ضياع الاستثناء الأساسي.",
            "إذا كتبت صنفًا يفتح اتصالًا أو جلسةً أو مؤقتًا يحتاج إلى تحرير، نفّذ الواجهة `AutoCloseable` واجعل دالة `close()` آمنة وقابلة للتكرار (`idempotent`) بحيث لا يتضرر البرنامج لو استُدعيت مرتين.",
          ],
          en: [
            "Legacy `try-catch-finally` cleanup was verbose and error-prone—an exception thrown inside `close()` could mask the original failure. `try-with-resources` solves this for every `AutoCloseable` (or `Closeable`) resource: resources close automatically in reverse declaration order, and secondary close exceptions are attached as suppressed exceptions (`getSuppressed()`).",
            "When authoring a class that owns a handle, connection, or session, implement `AutoCloseable` and make `close()` idempotent so repeated closes are harmless.",
          ],
        },
        code: {
          language: "java",
          snippet: `class SessionHandle implements AutoCloseable {
    private final String name;

    SessionHandle(String name) {
        this.name = name;
        System.out.println("Opened: " + name);
    }

    String read() {
        return "data-from-" + name;
    }

    @Override
    public void close() {
        System.out.println("Closed: " + name);
    }
}

public class ResourceDemo {
    public static void main(String[] args) {
        try (SessionHandle s1 = new SessionHandle("primary");
             SessionHandle s2 = new SessionHandle("cache")) {
            System.out.println(s1.read() + " / " + s2.read());
        }
    }
}`,
          explanation: {
            ar: "لاحظ أن المورد `cache` يُغلق قبل `primary` (ترتيب LIFO العكسي)، ويحدث الإغلاق حتميًا حتى لو وقع استثناء داخل جسم `try`.",
            en: "`cache` closes before `primary` (reverse LIFO order), and cleanup still executes deterministically even if an exception is thrown inside `try`.",
          },
          expectedOutput:
            "Opened: primary\nOpened: cache\ndata-from-primary / data-from-cache\nClosed: cache\nClosed: primary",
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: لا تبتلع الاستثناءات ولا تسرّب `stack trace`",
            en: "Security note: Never swallow exceptions or leak stack traces",
          },
          body: {
            ar: "ابتلاع الاستثناء داخل `catch (Exception e) {}` يخفي الأعطال والاختراقات الأمنية ويترك التطبيق في حالة غير متسقة. بالمقابل، فإن إرجاع `e.getMessage()` الخام أو `stack trace` إلى المستخدم يسرّب مسارات الخادم واستعلامات SQL أو أسماء المكتبات. سجّل التفاصيل الكاملة في سجل الخادم الآمن (دون كلمات مرور أو رموز سرية)، وأعد للمستخدم رسالة عامة ومفهومة مع معرّف مرجعي للحادثة.",
            en: "Swallowing exceptions in an empty `catch (Exception e) {}` masks failures and security events. Conversely, returning raw stack traces or internal messages leaks server paths, SQL details, and library versions. Log full details securely on the server (redacting secrets/tokens) and return a safe, generic error message with a correlation ID to the user.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `catch (Exception e) {}` الفارغة",
          en: "Empty `catch (Exception e) {}` blocks",
        },
        body: {
          ar: "إسكات جميع الاستثناءات يجعل اكتشاف السبب الجذري مستحيلًا ويمكّن الأخطاء الأمنية أو فقدان البيانات من الاستمرار دون أثر. عالج فقط الاستثناء الذي يمكنك التعافي منه فعلًا أو أعد رميه بسياق مناسب.",
          en: "Silencing exceptions hides root causes and lets data corruption or security issues persist unnoticed. Catch only exceptions you can meaningfully handle, or rethrow with context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان النسخ الدفاعي داخل `record`",
          en: "Forgetting defensive copying inside a `record`",
        },
        body: {
          ar: "السجلات (`record`) توفر ثباتًا سطحيًا فقط (`shallow immutability`). إذا كان أحد مكونات السجل `List` أو مصفوفة ولم تنسخه داخل المنشئ المدمج بـ `List.copyOf()`، فسيظل قابلاً للتعديل من الخارج.",
          en: "Records are only shallowly immutable. If a component is a `List` or array and you omit `List.copyOf()` or array copying in the compact constructor, external code can still mutate it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء سجل `UserRegistration` مع التحقق والتطبيع",
          en: "Build a validated `UserRegistration` record",
        },
        prompt: {
          ar: "أنشئ سجلًا `UserRegistration(String email, String fullName, List<String> interests)` يطبّع البريد الإلكتروني ويضمن صحة المدخلات ونسخ الاهتمامات دفاعيًا.",
          en: "Create a `UserRegistration(String email, String fullName, List<String> interests)` record that normalizes email, validates inputs, and defensively copies interests.",
        },
        requirements: {
          ar: [
            "ارمِ `IllegalArgumentException` إذا كان البريد فارغًا أو لا يحتوي على `@`.",
            "حوّل البريد إلى أحرف صغيرة بعد `strip()`.",
            "تأكد من أن `fullName` غير فارغ وانسخ `interests` باستخدام `List.copyOf()`.",
          ],
          en: [
            "Throw `IllegalArgumentException` if `email` is blank or missing `@`.",
            "Normalize `email` with `strip().toLowerCase()`.",
            "Ensure `fullName` is non-blank and copy `interests` via `List.copyOf()`.",
          ],
        },
        hint: {
          ar: "لا تنسَ أن تعيد إسناد القيم المطبّعة إلى معاملات المنشئ المدمج مباشرةً دون `this.`.",
          en: "Reassign normalized values directly to parameter names in the compact constructor without `this.`.",
        },
        solution: {
          language: "java",
          code: `import java.util.List;

public record UserRegistration(String email, String fullName, List<String> interests) {
    public UserRegistration {
        if (email == null || email.isBlank() || !email.contains("@")) {
            throw new IllegalArgumentException("Valid email is required");
        }
        if (fullName == null || fullName.isBlank()) {
            throw new IllegalArgumentException("fullName is required");
        }
        email = email.strip().toLowerCase();
        fullName = fullName.strip();
        interests = List.copyOf(interests);
    }
}`,
          explanation: {
            ar: "تضمن قواعد المنشئ المدمج دخول البيانات نظيفة وثابتة إلى بقية طبقات النظام.",
            en: "The compact constructor guarantees clean, immutable data across the rest of the application.",
          },
        },
      },
      {
        title: {
          ar: "استثناء مجال مخصّص و`try-with-resources`",
          en: "Custom domain exception with `try-with-resources`",
        },
        prompt: {
          ar: "عرّف استثناء المجال `InvalidConfigException` (غير مفحوص) واستخدم `AutoCloseable` لمحاكاة قارئ إعدادات يغلق تلقائيًا عند الفشل.",
          en: "Define an unchecked `InvalidConfigException` and simulate an `AutoCloseable` config reader that closes automatically even on failure.",
        },
        requirements: {
          ar: [
            "اجعل `InvalidConfigException` يرث من `RuntimeException` مع منشئين: رسالة، ورسالة مع `cause`.",
            "أنشئ `ConfigReader implements AutoCloseable` يرمي الاستثناء إذا كان المفتاح مفقودًا.",
            "أظهر في `main` استخدام `try-with-resources` مع رسالة آمنة للمستخدم.",
          ],
          en: [
            "Extend `RuntimeException` for `InvalidConfigException` with `(String)` and `(String, Throwable)` constructors.",
            "Create `ConfigReader implements AutoCloseable` throwing the exception on a missing key.",
            "Demonstrate `try-with-resources` in `main` returning a safe user-facing message.",
          ],
        },
        hint: {
          ar: "اجعل `close()` تطبع تأكيد الإغلاق ليتضح عمل `try-with-resources` حتى مع وقوع الاستثناء.",
          en: "Have `close()` print a confirmation line so you can verify cleanup runs even when throwing.",
        },
        solution: {
          language: "java",
          code: `class InvalidConfigException extends RuntimeException {
    InvalidConfigException(String message) {
        super(message);
    }

    InvalidConfigException(String message, Throwable cause) {
        super(message, cause);
    }
}

class ConfigReader implements AutoCloseable {
    String requireKey(String key) {
        if ("MISSING".equals(key)) {
            throw new InvalidConfigException("Required configuration missing");
        }
        return "value";
    }

    @Override
    public void close() {
        System.out.println("ConfigReader closed");
    }
}

public class SafeConfigApp {
    public static void main(String[] args) {
        try (ConfigReader reader = new ConfigReader()) {
            System.out.println(reader.requireKey("MISSING"));
        } catch (InvalidConfigException ex) {
            System.out.println("Configuration error; contact support.");
        }
    }
}`,
          explanation: {
            ar: "يُغلق المورد `ConfigReader` تلقائيًا قبل الدخول إلى `catch`، ولا يُكشف للمستخدم إلا رسالة آمنة ومختصرة.",
            en: "`ConfigReader` closes automatically before entering `catch`, and only a safe summary message is shown.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `record` لحوامل البيانات الثابتة، وطبّق التحقق والنسخ الدفاعي داخل المنشئ المدمج.",
      "توفر `enum` ثوابت آمنة نوعيًا قادرة على حمل حقول ودوال تغني عن السلاسل النصية الهشّة.",
      "ميّز بين الاستثناءات المفحوصة وغير المفحوصة، واحتفظ بـ `cause` عند تغليف الأخطاء التقنية.",
      "أغلق جميع موارد `AutoCloseable` عبر `try-with-resources` لضمان التحرير الحتمي بالترتيب العكسي.",
      "لا تبتلع الاستثناءات ولا تكشف `stack trace` الخام أو الأسرار للمستخدمين النهائيين.",
    ],
    takeawaysEn: [
      "Use `record` for immutable data carriers, validating and defensively copying inside the compact constructor.",
      "Use rich `enum` types with fields and methods instead of fragile magic strings or ints.",
      "Separate checked from unchecked exceptions and preserve `cause` when wrapping low-level errors.",
      "Manage `AutoCloseable` resources with `try-with-resources` for deterministic reverse-order cleanup.",
      "Never swallow exceptions or leak raw stack traces or secrets to end users.",
    ],
    glossary: [
      {
        term: "Compact Constructor",
        definition: {
          ar: "منشئ مختصر داخل `record` يُكتب دون قائمة معاملات للتحقق من الثوابت أو تطبيع القيم قبل التخزين.",
          en: "A parameter-list-free constructor inside a `record` used for validation, normalization, and defensive copying.",
        },
      },
      {
        term: "Checked Exception",
        definition: {
          ar: "استثناء يجبر المترجم المستدعي على معالجته بـ `try-catch` أو التصريح به عبر `throws`.",
          en: "An exception the compiler requires callers to either catch or declare with `throws`.",
        },
      },
      {
        term: "AutoCloseable",
        definition: {
          ar: "واجهة قياسية تعرّف الدالة `close()` ليتم تحرير المورد تلقائيًا داخل `try-with-resources`.",
          en: "Standard interface defining `close()` so resources integrate with `try-with-resources`.",
        },
      },
      {
        term: "Suppressed Exception",
        definition: {
          ar: "استثناء ثانوي يُلقى أثناء إغلاق مورد تلقائيًا ويُرفق بالاستثناء الأساسي دون أن يخفيه.",
          en: "A secondary exception thrown during automatic resource cleanup, attached to the primary exception.",
        },
      },
      {
        term: "Idempotent",
        definition: {
          ar: "خاصية عملية يمكن استدعاؤها أكثر من مرة دون إحداث أثر جانبي إضافي أو خطأ.",
          en: "Property of an operation that can safely be invoked multiple times with the same effect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import java.util.List;

public class RecordsEnumsExceptionsDemo {
    enum Role {
        STUDENT(1),
        INSTRUCTOR(2);

        private final int level;
        Role(int level) { this.level = level; }
        int level() { return level; }
    }

    record Profile(String name, Role role, List<String> tags) {
        Profile {
            if (name == null || name.isBlank()) {
                throw new IllegalArgumentException("name required");
            }
            name = name.strip();
            tags = List.copyOf(tags);
        }
    }

    static class AuditLog implements AutoCloseable {
        void write(String entry) { System.out.println("AUDIT: " + entry); }
        @Override public void close() { System.out.println("AUDIT CLOSED"); }
    }

    public static void main(String[] args) {
        try (AuditLog log = new AuditLog()) {
            Profile p = new Profile("  Tariq ", Role.STUDENT, List.of("Java21"));
            log.write(p.name() + " level=" + p.role().level() + " tags=" + p.tags());
        }
    }
}`,
    quiz: [
      {
        questionAr: "أي جملة صحيحة حول الأصناف المعرّفة بـ `record` في Java 21؟",
        questionEn: "Which statement is true about Java 21 `record` classes?",
        optionsAr: [
          "يمكن للسجل أن يرث من صنف عادي آخر عبر `extends`",
          "يولّد المترجم دوال وصول باسم `getX()` تلقائيًا",
          "السجل `final` ضمنيًا ويمكنه تطبيق واجهات مثل `implements`",
          "تُنشأ حقوله بوصفها `public` وقابلة للتعديل",
        ],
        optionsEn: [
          "A record can extend another concrete class with `extends`",
          "The compiler generates `getX()`-prefixed accessors automatically",
          "A record is implicitly `final` and can implement interfaces",
          "Its fields are generated as mutable `public` fields",
        ],
        answer: 2,
        explanationAr: "يرث كل `record` من `java.lang.Record` وهو `final` ضمنيًا، لكن يمكنه تطبيق الواجهات وتكون دوال الوصول باسم المكون نفسه.",
        explanationEn: "Every `record` implicitly extends `java.lang.Record` and is `final`, may implement interfaces, and uses component-named accessors.",
      },
      {
        questionAr: "ما الواجهة التي يجب أن يطبّقها مورد ليُستخدم داخل `try-with-resources`؟",
        questionEn: "Which interface must a resource implement to be used in `try-with-resources`?",
        optionsAr: ["`Serializable`", "`Comparable`", "`AutoCloseable`", "`Cloneable`"],
        optionsEn: ["`Serializable`", "`Comparable`", "`AutoCloseable`", "`Cloneable`"],
        answer: 2,
        explanationAr: "تعمل بنية `try-with-resources` مع أي نوع يطبّق `AutoCloseable` (أو الواجهة الفرعية `Closeable`).",
        explanationEn: "`try-with-resources` works with any type implementing `AutoCloseable` (including `Closeable`).",
      },
      {
        questionAr: "ماذا يحدث لاستثناء يحدث أثناء استدعاء `close()` تلقائيًا إذا كان هناك استثناء أساسي داخل كتلة `try`؟",
        questionEn: "What happens if `close()` throws while a primary exception was already thrown inside `try-with-resources`?",
        optionsAr: [
          "يضيع الاستثناء الأساسي تمامًا",
          "يُرفق الاستثناء الثانوي بالاستثناء الأساسي بوصفه `suppressed`",
          "تتجاهل JVM كلا الاستثناءين",
          "يتحول كلاهما إلى `NullPointerException`",
        ],
        optionsEn: [
          "The primary exception is completely lost",
          "The close exception is attached to the primary exception as suppressed",
          "The JVM ignores both exceptions",
          "Both are converted into a `NullPointerException`",
        ],
        answer: 1,
        explanationAr: "تحافظ `try-with-resources` على الاستثناء الأساسي وتخزّن استثناءات الإغلاق داخل `getSuppressed()`.",
        explanationEn: "`try-with-resources` preserves the primary exception and attaches close failures via `getSuppressed()`.",
      },
      {
        questionAr: "ما التصرف الأمني الصحيح عند وقوع استثناء غير متوقع في خادم الإنتاج؟",
        questionEn: "What is the secure way to handle an unexpected exception on a production server?",
        optionsAr: [
          "إرجاع `stack trace` كامل للمستخدم ليساعد في الحل",
          "ابتلاع الاستثناء بـ `catch` فارغ حتى لا يرى المستخدم خطأً",
          "تسجيل التفاصيل الكاملة بأمان على الخادم دون أسرار وإرجاع رسالة عامة للمستخدم",
          "تضمين كلمة مرور قاعدة البيانات في رسالة الخطأ",
        ],
        optionsEn: [
          "Return the full stack trace to the user",
          "Swallow the exception in an empty `catch` block",
          "Log sanitized details securely on the server and return a safe generic message",
          "Include the database password in the error message",
        ],
        answer: 2,
        explanationAr: "يحمي ذلك البنية الداخلية والأسرار من التسريب، مع إبقاء القدرة على التشخيص عبر السجلات الآمنة.",
        explanationEn: "This protects internal architecture and secrets from exposure while preserving server-side diagnosability.",
      },
    ],
  },
];
