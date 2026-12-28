import type { CourseLesson } from "@/data/course-types";

export const javaUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "java-collections-framework",
    titleAr: "إطار عمل المجموعات في Java 21",
    titleEn: "Java 21 Collections Framework",
    summaryAr:
      "دراسة معمارية إطار عمل المجموعات في Java 21 (List وSet وQueue وDeque وMap)، وواجهات SequencedCollection وSequencedMap الجديدة، والفرق بين ArrayList وLinkedList وHashSet وTreeSet، وبنية HashMap الداخلية وعقد equals/hashCode، وتعقيد العمليات الزمني، والمجموعات غير القابلة للتعديل عبر List.of وMap.of.",
    summaryEn:
      "Explore the Java 21 Collections Framework architecture (List, Set, Queue, Deque, Map), the new SequencedCollection and SequencedMap interfaces, ArrayList vs LinkedList, HashSet vs TreeSet, HashMap internals and the equals/hashCode contract, Big-O complexity trade-offs, and unmodifiable factories with List.of and Map.of.",
    duration: "95 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم المصفوفات التقليدية، والصفوف (Classes)، والواجهات (Interfaces)، والوراثة في Java.",
      "إلمام بمفهوم إعادة تعريف الدالتين equals وhashCode وtoString في الصنف Object.",
      "معرفة أساسية بتحليل التعقيد الزمني (Big-O Notation).",
    ],
    prerequisitesEn: [
      "Solid understanding of Java arrays, classes, interfaces, and inheritance.",
      "Familiarity with overriding equals, hashCode, and toString from Object.",
      "Basic grasp of Big-O time complexity analysis.",
    ],
    objectivesAr: [
      "التمييز بين واجهات المجموعات الأساسية List وSet وQueue وDeque وMap، وتطبيق واجهات Java 21 التسلسلية SequencedCollection وSequencedMap.",
      "اختيار البنية الأنسب بين ArrayList وLinkedList، وبين HashSet وTreeSet، بناءً على خصائص الأداء والتعقيد الزمني.",
      "شرح آلية عمل HashMap داخليًا (Buckets، التصادمات، Treeification) وتطبيق عقد equals/hashCode بدقة.",
      "إنشاء مجموعات غير قابلة للتعديل باستخدام List.of وSet.of وMap.of وتجنب ثغرات تعديل المجموعات أو هجمات تصادم التجزئة.",
    ],
    objectivesEn: [
      "Distinguish core collection interfaces (List, Set, Queue, Deque, Map) and use Java 21's SequencedCollection and SequencedMap.",
      "Select appropriately between ArrayList and LinkedList, and between HashSet and TreeSet, based on Big-O complexity.",
      "Explain HashMap internals (buckets, collisions, treeification) and enforce the equals/hashCode contract correctly.",
      "Create unmodifiable collections with List.of, Set.of, and Map.of and defend against unintended mutation and hash-collision risks.",
    ],
    explanationAr: [
      "يوفّر إطار عمل المجموعات في Java (`java.util`) بنية موحّدة ومُختبرة لتمثيل تجمعات الكائنات وإدارتها بدلًا من إعادة اختراع هياكل البيانات يدويًا. ينقسم الإطار إلى هرميّتين متكاملتين: هرميّة `Collection<E>` التي تضم `List` و`Set` و`Queue` و`Deque`، وهرميّة `Map<K, V>` المستقلة المخصّصة لربط المفاتيح بالقيم.",
      "قدّم إصدار **Java 21 LTS** تحسينًا معماريًا طال انتظاره هو **المجموعات التسلسلية (Sequenced Collections)** من خلال الواجهات `SequencedCollection` و`SequencedSet` و`SequencedMap` (ميزة JEP 431). قبل Java 21، كان الوصول إلى أول أو آخر عنصر يتطلب طرقًا مختلفة باختلاف البنية (`list.get(0)`، `deque.getFirst()`، `sortedSet.first()`)؛ أما الآن فأصبحت `getFirst()` و`getLast()` و`reversed()` موحّدة ومتاحة مباشرة.",
      "يقوم الاختيار الهندسي الصحيح للبنية على نمط الاستخدام الفعلي لا على العادة. فبنية `ArrayList` تتفوق في القراءة العشوائية وكفاءة الذاكرة المؤقتة للمعالج (CPU Cache Locality) لأنها تستند إلى مصفوفة متجاورة، بينما توفر `Deque` مثل `ArrayDeque` أداءً فائقًا للصفوف والمكدسات مقارنة بـ `LinkedList` في معظم الحالات.",
      "تعتمد البنى القائمة على التجزئة مثل `HashMap` و`HashSet` على عقد رياضي صارم بين `hashCode()` و`equals(Object)`. أي إخلال بهذا العقد — أو استخدام مفاتيح قابلة للتغيير (Mutable Keys) — يؤدي إلى اختفاء البيانات منطقيًا داخل الجدول، وقد يفتح ثغرات أمنية أو أعطالًا صامتة يصعب تتبعها.",
    ],
    explanationEn: [
      "The Java Collections Framework (`java.util`) provides a unified, battle-tested architecture for storing and manipulating groups of objects rather than hand-rolling data structures. It splits into two complementary hierarchies: `Collection<E>` (encompassing `List`, `Set`, `Queue`, and `Deque`) and `Map<K, V>` for key-value associations.",
      "**Java 21 LTS** introduced a long-awaited architectural upgrade: **Sequenced Collections** via `SequencedCollection`, `SequencedSet`, and `SequencedMap` (JEP 431). Previously, accessing the first or last element required inconsistent APIs (`list.get(0)`, `deque.getFirst()`, `sortedSet.first()`); now `getFirst()`, `getLast()`, and `reversed()` provide a uniform contract.",
      "Choosing the right collection depends on access patterns and memory layout, not habit. `ArrayList` excels at random reads and CPU cache locality because it is backed by a contiguous array, whereas `ArrayDeque` typically outperforms `LinkedList` for both queues and stacks.",
      "Hash-based structures such as `HashMap` and `HashSet` rely strictly on the mathematical contract between `hashCode()` and `equals(Object)`. Violating this contract—or using mutable objects as keys—causes entries to become logically unreachable and introduces subtle bugs or denial-of-service risks.",
    ],
    sections: [
      {
        title: {
          ar: "الواجهات الأساسية والمجموعات التسلسلية في Java 21",
          en: "Core interfaces and Java 21 sequenced collections",
        },
        paragraphs: {
          ar: [
            "تمثّل `List` تسلسلًا مرتّبًا يسمح بالتكرار ويوفر وصولًا بالفهرس، بينما تمنع `Set` تكرار العناصر، وتنظّم `Queue` المعالجة وفق مبدأ FIFO، وتسمح `Deque` بالإضافة والحذف من الطرفين. في Java 21، ترث كل من `List` و`Deque` واجهة `SequencedCollection`، كما ترث `LinkedHashSet` و`SortedSet` واجهة `SequencedSet`، وترث `LinkedHashMap` و`SortedMap` واجهة `SequencedMap`.",
            "يُنصح دائمًا بالتعريف عبر نوع الواجهة (Program to an Interface) مثل `List<String>` بدلًا من `ArrayList<String>` في تواقيع الدوال والحقول، مما يسهّل تغيير التنفيذ لاحقًا دون كسر الشيفرة المستهلكة.",
          ],
          en: [
            "`List` models an ordered sequence allowing duplicates and index access; `Set` forbids duplicate elements; `Queue` enforces FIFO-style processing; and `Deque` supports insertion and removal at both ends. In Java 21, `List` and `Deque` extend `SequencedCollection`, `LinkedHashSet` and `SortedSet` extend `SequencedSet`, and `LinkedHashMap` and `SortedMap` extend `SequencedMap`.",
            "Always program to the interface (e.g., `List<String>` instead of `ArrayList<String>`) in fields and method signatures so the backing implementation can be swapped without breaking callers.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.SequencedMap;

public class SequencedDemo {
    public static void main(String[] args) {
        List<String> modules = new ArrayList<>(List.of("Intro", "Collections", "Streams"));
        System.out.println("First: " + modules.getFirst());
        System.out.println("Last: " + modules.getLast());
        System.out.println("Reversed view: " + modules.reversed());

        Deque<String> tasks = new ArrayDeque<>();
        tasks.addLast("Parse");
        tasks.addLast("Validate");
        tasks.addFirst("Authenticate");
        System.out.println("Next task: " + tasks.removeFirst());

        SequencedMap<String, Integer> scores = new LinkedHashMap<>();
        scores.put("Layla", 94);
        scores.put("Omar", 88);
        scores.putFirst("Amina", 98);
        System.out.println("Top entry: " + scores.firstEntry());
        System.out.println("Last entry: " + scores.lastEntry());
    }
}`,
          explanation: {
            ar: "يوضح المثال استخدام `getFirst()` و`getLast()` و`reversed()` على `List`، و`putFirst()` و`firstEntry()` على `SequencedMap` في Java 21، إلى جانب `ArrayDeque` كطابور مزدوج سريع.",
            en: "Demonstrates Java 21's `getFirst()`, `getLast()`, and `reversed()` on a `List`, `putFirst()` and `firstEntry()` on a `SequencedMap`, and `ArrayDeque` as a fast double-ended queue.",
          },
          expectedOutput: `First: Intro
Last: Streams
Reversed view: [Streams, Collections, Intro]
Next task: Authenticate
Top entry: Amina=98
Last entry: Omar=88`,
        },
      },
      {
        title: {
          ar: "مقارنة ArrayList وLinkedList وHashSet وTreeSet وتعقيدها الزمني",
          en: "Comparing ArrayList vs LinkedList, HashSet vs TreeSet, and Big-O complexity",
        },
        paragraphs: {
          ar: [
            "رغم أن `LinkedList` نظريًا تنفّذ الإضافة والحذف في البداية أو عند وجود مؤشر مسبق بزمن $O(1)$، فإنها في التطبيق العملي تستهلك ذاكرة أكبر (كائن `Node` ومرجعان لكل عنصر) وتفقد كفاءة الـ Cache بسبب تبعثر العقد في الذاكرة. لذلك تبقى `ArrayList` الخيار الافتراضي للقوائم العامة، و`ArrayDeque` للطوابير والمكدسات.",
            "أما بالنسبة للمجموعات الفريدة، فإن `HashSet` (المبنية فوق `HashMap`) تحقق بحثًا وإضافة بزمن متوسط $O(1)$ دون ضمان الترتيب، بينما تحافظ `TreeSet` (المبنية فوق شجرة حمراء-سوداء Red-Black Tree) على الترتيب الطبيعي أو ترتيب `Comparator` بزمن $O(\\log n)$ وتدعم استعلامات المدى مثل `subSet`.",
          ],
          en: [
            "Although `LinkedList` offers theoretical $O(1)$ insertion and removal at its ends or at a held iterator position, it incurs higher memory overhead (a `Node` object plus two references per element) and poor CPU cache locality. In practice, `ArrayList` is the default choice for general lists and `ArrayDeque` for queues and stacks.",
            "For unique sets, `HashSet` (backed by `HashMap`) achieves average $O(1)$ lookup and insertion with no ordering guarantees, whereas `TreeSet` (backed by a Red-Black Tree) maintains sorted order in $O(\\log n)$ and supports range queries such as `subSet`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة التعقيد الزمني (Big-O) لأشهر تطبيقات المجموعات",
            en: "Time Complexity (Big-O) Comparison of Core Collection Implementations",
          },
          headers: {
            ar: ["البنية", "الوصول بالفهرس / المفتاح", "الإضافة في النهاية", "الإضافة / الحذف في الوسط", "الترتيب"],
            en: ["Structure", "Index / Key Lookup", "Append / Put", "Middle Insert / Remove", "Ordering"],
          },
          rows: [
            {
              cellsAr: ["ArrayList", "O(1)", "O(1) مُهتَلك", "O(n)", "ترتيب الإدراج"],
              cellsEn: ["ArrayList", "O(1)", "O(1) amortized", "O(n)", "Insertion order"],
            },
            {
              cellsAr: ["LinkedList", "O(n)", "O(1)", "O(1) عند المؤشر", "ترتيب الإدراج"],
              cellsEn: ["LinkedList", "O(n)", "O(1)", "O(1) with iterator", "Insertion order"],
            },
            {
              cellsAr: ["ArrayDeque", "غير مدعوم", "O(1) مُهتَلك (الطرفان)", "غير مناسب", "ترتيب الإدراج"],
              cellsEn: ["ArrayDeque", "Not supported", "O(1) amortized (ends)", "Not suited", "Insertion order"],
            },
            {
              cellsAr: ["HashSet / HashMap", "O(1) متوسط", "O(1) متوسط", "O(1) متوسط", "غير مضمون"],
              cellsEn: ["HashSet / HashMap", "O(1) avg", "O(1) avg", "O(1) avg", "Unordered"],
            },
            {
              cellsAr: ["TreeSet / TreeMap", "O(log n)", "O(log n)", "O(log n)", "مرتّب"],
              cellsEn: ["TreeSet / TreeMap", "O(log n)", "O(log n)", "O(log n)", "Sorted"],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;

public class SetComparison {
    public static void main(String[] args) {
        List<String> rawTags = List.of("java", "streams", "generics", "java", "collections");

        Set<String> fastSet = new HashSet<>(rawTags);
        TreeSet<String> sortedSet = new TreeSet<>(rawTags);

        System.out.println("HashSet size: " + fastSet.size() + " -> contains 'java': " + fastSet.contains("java"));
        System.out.println("TreeSet sorted: " + sortedSet);
        System.out.println("Range [g, s): " + sortedSet.subSet("g", "s"));
    }
}`,
          explanation: {
            ar: "تُزيل كل من `HashSet` و`TreeSet` التكرار فورًا، لكن `TreeSet` تحفظ الترتيب الأبجدي وتتيح استخراج مدى فرعي باستخدام `subSet`.",
            en: "Both `HashSet` and `TreeSet` deduplicate immediately, while `TreeSet` preserves alphabetical order and supports range queries via `subSet`.",
          },
          expectedOutput: `HashSet size: 4 -> contains 'java': true
TreeSet sorted: [collections, generics, java, streams]
Range [g, s): [generics, java]`,
        },
      },
      {
        title: {
          ar: "البنية الداخلية لـ HashMap وعقد equals وhashCode",
          en: "HashMap internals and the equals/hashCode contract",
        },
        paragraphs: {
          ar: [
            "تخزّن `HashMap` المدخلات في مصفوفة من السلال (Buckets) بحجم افتراضي 16 ومعامل تحميل (`loadFactor`) يساوي 0.75. عند إدخال مفتاح، تُحسب قيمة `hashCode()` ثم تُخلط بتات التجزئة العُليا مع السُفلى لتقليل التصادمات، ويُحدَّد رقم السلة. إذا تجاوز عدد العناصر السعة × معامل التحميل، يتضاعف حجم الجدول (Rehashing).",
            "في حال حدوث تصادمات متكررة داخل سلة واحدة منذ Java 8 وحتى Java 21، وعندما يتجاوز عدد العقد `TREEIFY_THRESHOLD` (وهو 8) ويكون حجم الجدول 64 على الأقل، تحوّل `HashMap` القائمة المتصلة داخل تلك السلة إلى شجرة حمراء-سوداء (`TreeNode`)، ما يخفض أسوأ زمن بحث من $O(n)$ إلى $O(\\log n)$.",
            "يلزم عقد Java ما يلي: إذا كان `a.equals(b)` صحيحًا فيجب حتمًا أن يكون `a.hashCode() == b.hashCode()`. العكس غير إلزامي (قد يتساوى `hashCode` لكائنين مختلفين ويُسمى ذلك تصادمًا). استخدام `record` في Java 21 لتعريف المفاتيح يولّد تلقائيًا تنفيذًا سليمًا وغير قابل للتغيير لكل من `equals` و`hashCode`.",
          ],
          en: [
            "`HashMap` stores entries in an array of buckets (default capacity 16, default load factor 0.75). On insertion, the key's `hashCode()` is spread (mixing high bits into low bits) to pick a bucket index. When the entry count exceeds capacity × load factor, the table doubles and rehashes.",
            "When repeated collisions occur in a single bucket (since Java 8 through Java 21), once the bucket length exceeds `TREEIFY_THRESHOLD` (8) and the table capacity is at least 64, `HashMap` converts that bucket's linked list into a Red-Black Tree (`TreeNode`), bounding worst-case lookup from $O(n)$ to $O(\\log n)$.",
            "The Java contract mandates: if `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` must also be `true`. The converse is not required (equal hashes for unequal objects is a collision). Using a Java 21 `record` for composite keys automatically generates immutable, contract-compliant `equals` and `hashCode` implementations.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.HashMap;
import java.util.Map;

public class HashMapContractDemo {
    record CourseKey(String department, int number) {}

    public static void main(String[] args) {
        Map<CourseKey, String> catalog = new HashMap<>();
        catalog.put(new CourseKey("CS", 201), "Data Structures");
        catalog.put(new CourseKey("CS", 305), "Software Engineering");

        CourseKey lookup = new CourseKey("CS", 201);
        System.out.println("Found: " + catalog.get(lookup));
        System.out.println("Missing default: " + catalog.getOrDefault(
                new CourseKey("MATH", 101), "Not Offered"));
    }
}`,
          explanation: {
            ar: "تُستخدم `record CourseKey` كمفتاح مركّب غير قابل للتغيير في `HashMap`، فينجح البحث عبر كائن جديد له القيم نفسها تمامًا.",
            en: "`record CourseKey` acts as an immutable composite key in `HashMap`, allowing lookups with a freshly constructed instance carrying identical values.",
          },
          expectedOutput: `Found: Data Structures
Missing default: Not Offered`,
        },
      },
      {
        title: {
          ar: "المجموعات غير القابلة للتعديل والنسخ الدفاعي وأمن التجزئة",
          en: "Unmodifiable collections, defensive copying, and hash-collision security",
        },
        paragraphs: {
          ar: [
            "توفر الطرق المصنعية `List.of(...)` و`Set.of(...)` و`Map.of(...)` مجموعات غير قابلة للتعديل (Unmodifiable) خفيفة الوزن لا تسمح بالقيم `null` وترمي `UnsupportedOperationException` عند أي محاولة لتعديلها. كما توفر `List.copyOf` و`Set.copyOf` و`Map.copyOf` نسخًا دفاعية آمنة لا تتأثر بتعديلات المجموعة المصدرية لاحقًا.",
            "احرص على التمييز بين `Collections.unmodifiableList(source)` (التي تُنشئ **عرضًا** فقط يتغير إذا عُدّلت القائمة الأصلية `source`) وبين `List.copyOf(source)` (التي تُنشئ نسخة مستقلة غير قابلة للتغيير إذا كانت المصدرية قابلة للتعديل).",
          ],
          en: [
            "Factory methods `List.of(...)`, `Set.of(...)`, and `Map.of(...)` create compact unmodifiable collections that reject `null` elements and throw `UnsupportedOperationException` on mutation attempts. `List.copyOf`, `Set.copyOf`, and `Map.copyOf` perform safe defensive copying detached from subsequent mutations of the source collection.",
            "Distinguish carefully between `Collections.unmodifiableList(source)` (a read-only **view** that still reflects mutations to `source`) and `List.copyOf(source)` (an independent unmodifiable snapshot when `source` is mutable).",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class UnmodifiableDemo {
    public static void main(String[] args) {
        List<String> mutable = new ArrayList<>(List.of("READ", "WRITE"));
        List<String> snapshot = List.copyOf(mutable);
        mutable.add("ADMIN");

        System.out.println("Snapshot: " + snapshot);
        System.out.println("Mutable: " + mutable);

        Map<String, String> headers = Map.of(
                "Content-Type", "application/json",
                "Cache-Control", "no-store"
        );
        System.out.println("Header count: " + headers.size());
    }
}`,
          explanation: {
            ar: "تُظهر الشيفرة أن إضافة `ADMIN` إلى القائمة الأصلية لا تؤثر على `snapshot` المُنشأة عبر `List.copyOf`، كما تعرض إنشاء خريطة ثابتة عبر `Map.of`.",
            en: "Shows that mutating `mutable` after `List.copyOf` leaves `snapshot` unaffected, alongside constructing an immutable header map with `Map.of`.",
          },
          expectedOutput: `Snapshot: [READ, WRITE]
Mutable: [READ, WRITE, ADMIN]
Header count: 2`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "اعتبار أمني: هجمات تصادم التجزئة (HashDoS) وتعديل المفاتيح",
            en: "Security note: Hash-collision DoS (HashDoS) and mutable keys",
          },
          body: {
            ar: "عند قبول مفاتيح خارجية غير موثوقة لإدخالها في `HashMap`، يمكن للمهاجم إرسال عدد ضخم من المفاتيح المصمَّمة لتوليد تصادمات متعمدة (HashDoS) لإبطاء الخادم. تخفف Java 21 هذا الخطر عبر تحويل السلال المزدحمة إلى أشجار حمراء-سوداء ($O(\\log n)$) شريطة أن تكون المفاتيح `Comparable`، لذا تحقّق دائمًا من حجم المدخلات وحدودها، واستخدم `List.copyOf`/`Map.copyOf` لعزل المجموعات الداخلية عن التعديل غير المصرّح به.",
            en: "When untrusted external input becomes `HashMap` keys, an attacker can craft colliding keys (HashDoS) to degrade lookup performance. Java 21 mitigates this by treeifying crowded buckets to $O(\\log n)$ when keys are `Comparable`, so always enforce input size limits and use `List.copyOf`/`Map.copyOf` to isolate internal state from unauthorized mutation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل المجموعة أثناء المرور عليها بـ for-each",
          en: "Modifying a collection inside a for-each loop",
        },
        body: {
          ar: "استدعاء `list.remove(item)` داخل حلقة `for (var item : list)` يرمي `ConcurrentModificationException` لأن المكرّر السريع (Fail-Fast Iterator) يكتشف تغيّر بنية القائمة. استخدم `list.removeIf(...)` أو `Iterator.remove()` بدلًا من ذلك.",
          en: "Calling `list.remove(item)` inside `for (var item : list)` throws `ConcurrentModificationException` because the fail-fast iterator detects structural modification. Use `list.removeIf(...)` or `Iterator.remove()` instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إدخال مفاتيح قابلة للتغيير في HashMap أو HashSet",
          en: "Using mutable objects as HashMap or HashSet keys",
        },
        body: {
          ar: "إذا تغيّرت قيمة حقل يشارك في `hashCode()` بعد إدخال الكائن في `HashMap`، فسيبقى الكائن في السلة القديمة بينما تبحث عنه الخريطة في سلة جديدة، فيفشل `get()` و`containsKey()` صمتًا.",
          en: "If a field participating in `hashCode()` mutates after insertion into a `HashMap`, the entry stays in its original bucket while lookups probe the new bucket, causing `get()` and `containsKey()` to fail silently.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّاد تكرار الكلمات مرتّبًا تنازليًا",
          en: "Exercise 1: Word frequency counter sorted descending",
        },
        prompt: {
          ar: "اكتب دالة تستقبل قائمة من الكلمات وتعيد `SequencedMap<String, Integer>` يحتوي على عدد تكرار كل كلمة (مع توحيد حالة الأحرف إلى lowercase)، مرتّبة تنازليًا حسب التكرار ثم أبجديًا عند التساوي.",
          en: "Write a method that takes a list of words and returns a `SequencedMap<String, Integer>` containing case-insensitive word counts, ordered by frequency descending and then alphabetically on ties.",
        },
        requirements: {
          ar: [
            "استخدم `HashMap` للتجميع أولًا باستخدام `merge`.",
            "أعد `LinkedHashMap` (وهي `SequencedMap`) مرتّبة حسب المطلوب.",
            "ارفض القائمة الفارغة بإرجاع `LinkedHashMap` فارغة.",
          ],
          en: [
            "Aggregate counts in a `HashMap` using `merge`.",
            "Return a `LinkedHashMap` (a `SequencedMap`) in the requested order.",
            "Return an empty `LinkedHashMap` for an empty input list.",
          ],
        },
        hint: {
          ar: "بعد ملء `HashMap`، حوّل `entrySet()` إلى `List` ورتّبه باستخدام `Comparator` مخصّص ثم أدخل العناصر بالترتيب في `LinkedHashMap`.",
          en: "After populating the `HashMap`, copy `entrySet()` into a `List`, sort it with a custom `Comparator`, and insert entries in order into a `LinkedHashMap`.",
        },
        solution: {
          language: "java",
          code: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.SequencedMap;

public class WordFrequency {
    public static SequencedMap<String, Integer> countWords(List<String> words) {
        Map<String, Integer> counts = new HashMap<>();
        for (String w : words) {
            counts.merge(w.toLowerCase(Locale.ROOT), 1, Integer::sum);
        }
        List<Map.Entry<String, Integer>> entries = new ArrayList<>(counts.entrySet());
        entries.sort(Comparator.<Map.Entry<String, Integer>>comparingInt(Map.Entry::getValue)
                .reversed()
                .thenComparing(Map.Entry::getKey));

        SequencedMap<String, Integer> sorted = new LinkedHashMap<>();
        for (Map.Entry<String, Integer> entry : entries) {
            sorted.put(entry.getKey(), entry.getValue());
        }
        return sorted;
    }

    public static void main(String[] args) {
        System.out.println(countWords(List.of("Java", "map", "java", "List", "MAP", "java")));
    }
}`,
          explanation: {
            ar: "يُجمّع الحل التكرارات بزمن $O(n)$ عبر `merge`، ثم يرتّب المدخلات الفريدة بزمن $O(k \\log k)$ ويُخزنها في `LinkedHashMap` للحفاظ على الترتيب.",
            en: "Aggregates counts in $O(n)$ with `merge`, sorts the $k$ unique entries in $O(k \\log k)$, and stores them in a `LinkedHashMap` to preserve order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سجل آخر الصفحات المُزارة (History Buffer)",
          en: "Exercise 2: Bounded recent-pages history buffer",
        },
        prompt: {
          ar: "صمّم صفًا `RecentHistory` يستخدم `Deque<String>` لتخزين آخر `maxSize` رابط مُزار بحيث لا يتجاوز السجل الحد الأقصى، مع دالة `visit(String url)` ودالة `snapshot()` تعيد قائمة غير قابلة للتعديل من الأحدث إلى الأقدم.",
          en: "Design a `RecentHistory` class backed by a `Deque<String>` storing at most `maxSize` visited URLs, with `visit(String url)` and `snapshot()` returning an unmodifiable list ordered newest to oldest.",
        },
        requirements: {
          ar: [
            "إذا أُعيد زيارة رابط موجود بالفعل، انقله إلى المقدمة دون تكراره.",
            "احذف الأقدم عند تجاوز `maxSize`.",
            "أعد `List.copyOf` من `snapshot()` لمنع التعديل الخارجي.",
          ],
          en: [
            "If an already-present URL is visited again, move it to the front without duplicates.",
            "Evict the oldest URL when exceeding `maxSize`.",
            "Return `List.copyOf` from `snapshot()` to prevent external mutation.",
          ],
        },
        hint: {
          ar: "استخدم `history.remove(url)` ثم `history.addFirst(url)`، وإذا كان `history.size() > maxSize` استدعِ `history.removeLast()`.",
          en: "Call `history.remove(url)` then `history.addFirst(url)`, and if `history.size() > maxSize`, call `history.removeLast()`.",
        },
        solution: {
          language: "java",
          code: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.List;

public class RecentHistory {
    private final int maxSize;
    private final Deque<String> history = new ArrayDeque<>();

    public RecentHistory(int maxSize) {
        if (maxSize <= 0) {
            throw new IllegalArgumentException("maxSize must be positive");
        }
        this.maxSize = maxSize;
    }

    public void visit(String url) {
        history.remove(url);
        history.addFirst(url);
        if (history.size() > maxSize) {
            history.removeLast();
        }
    }

    public List<String> snapshot() {
        return List.copyOf(history);
    }

    public static void main(String[] args) {
        RecentHistory h = new RecentHistory(3);
        h.visit("/home");
        h.visit("/courses");
        h.visit("/java");
        h.visit("/home");
        h.visit("/streams");
        System.out.println(h.snapshot());
    }
}`,
          explanation: {
            ar: "تحافظ `ArrayDeque` على ترتيب الحداثة بوضوح، وتضمن `List.copyOf(history)` عدم قدرة المستهلك على كسر ثبات السجل الداخلي.",
            en: "`ArrayDeque` tracks recency cleanly, and `List.copyOf(history)` guarantees callers cannot mutate internal state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم الواجهات (`List`، `Set`، `Map`، `SequencedCollection`) في التواقيع البرمجية لتقليل الاقتران.",
      "`ArrayList` و`ArrayDeque` هما الخياران الافتراضيان في Java بفضل كفاءة الذاكرة المؤقتة للمعالج.",
      "احترم عقد `equals`/`hashCode` واستخدم كائنات غير قابلة للتغيير (مثل `record`) كمفاتيح لـ `HashMap`.",
      "استفد من `List.of` و`Map.of` و`List.copyOf` للنسخ الدفاعي وبناء واجهات برمجية آمنة.",
    ],
    takeawaysEn: [
      "Program to interfaces (`List`, `Set`, `Map`, `SequencedCollection`) to keep APIs decoupled.",
      "Default to `ArrayList` and `ArrayDeque` for superior memory footprint and cache locality.",
      "Strictly uphold the `equals`/`hashCode` contract and prefer immutable keys (such as `record`) in `HashMap`.",
      "Leverage `List.of`, `Map.of`, and `List.copyOf` for defensive copying and immutable API boundaries.",
    ],
    glossary: [
      {
        term: "SequencedCollection",
        definition: {
          ar: "واجهة جديدة في Java 21 توحّد عمليات الوصول والإضافة في الطرفين (`getFirst`، `getLast`، `reversed`) للمجموعات ذات الترتيب المعرّف.",
          en: "A Java 21 interface unifying endpoint access and reversal (`getFirst`, `getLast`, `reversed`) for collections with a defined encounter order.",
        },
      },
      {
        term: "Treeification",
        definition: {
          ar: "تحويل سلسلة متصادمة داخل سلة في `HashMap` إلى شجرة حمراء-سوداء لتخفيض أسوأ زمن بحث من $O(n)$ إلى $O(\\log n)$.",
          en: "Converting a heavily collided bucket chain in `HashMap` into a Red-Black Tree to bound worst-case lookup from $O(n)$ to $O(\\log n)$.",
        },
      },
      {
        term: "Fail-Fast Iterator",
        definition: {
          ar: "مكرّر يرمي `ConcurrentModificationException` فورًا إذا عُدّلت بنية المجموعة من خارجه أثناء المرور عليها.",
          en: "An iterator that throws `ConcurrentModificationException` if the underlying collection is structurally modified externally during iteration.",
        },
      },
      {
        term: "Defensive Copy",
        definition: {
          ar: "إنشاء نسخة مستقلة غير قابلة للتعديل مثل `List.copyOf` لمنع الشيفرة الخارجية من تعديل الحالة الداخلية.",
          en: "Creating an independent unmodifiable snapshot (e.g., `List.copyOf`) to protect internal state from external mutation.",
        },
      },
    ],
    code: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.SequencedMap;
import java.util.TreeSet;

public class CollectionsOverview {
    record StudentId(String dept, int seq) {}

    public static void main(String[] args) {
        List<String> modules = new ArrayList<>(List.of("Collections", "Generics", "Lambdas", "Streams"));
        System.out.println("First/Last: " + modules.getFirst() + " / " + modules.getLast());
        System.out.println("Reversed: " + modules.reversed());

        TreeSet<String> sorted = new TreeSet<>(modules);
        System.out.println("Sorted unique: " + sorted);

        Map<StudentId, String> directory = new HashMap<>();
        directory.put(new StudentId("CS", 101), "Amina");
        directory.put(new StudentId("CS", 102), "Omar");
        System.out.println("Lookup CS-101: " + directory.get(new StudentId("CS", 101)));

        SequencedMap<String, Integer> credits = new LinkedHashMap<>();
        credits.put("CS201", 4);
        credits.put("CS305", 3);
        System.out.println("Credits first entry: " + credits.firstEntry());
        System.out.println("Immutable copy: " + List.copyOf(modules));
    }
}`,
    quiz: [
      {
        questionAr: "أي دالة جديدة في Java 21 توحّد استرجاع آخر عنصر في `List` و`Deque` و`SortedSet`؟",
        questionEn: "Which Java 21 method uniformly retrieves the last element of a `List`, `Deque`, and `SortedSet`?",
        optionsAr: ["tail()", "getLast()", "end()", "peekFinal()"],
        optionsEn: ["tail()", "getLast()", "end()", "peekFinal()"],
        answer: 1,
        explanationAr: "أضافت واجهة `SequencedCollection` في Java 21 الدوال `getFirst()` و`getLast()` و`reversed()` لتوحيد التعامل مع المجموعات ذات الترتيب المعرّف.",
        explanationEn: "Java 21's `SequencedCollection` added `getFirst()`, `getLast()`, and `reversed()` to standardize ordered endpoint operations.",
      },
      {
        questionAr: "ما الفرق الرئيسي بين `Collections.unmodifiableList(src)` و`List.copyOf(src)`؟",
        questionEn: "What is the key difference between `Collections.unmodifiableList(src)` and `List.copyOf(src)`?",
        optionsAr: [
          "`List.copyOf` تسمح بالقيم `null` بينما الأولى ترفضها.",
          "`Collections.unmodifiableList` مجرد عرض يعكس تعديلات `src`، بينما `List.copyOf` تنسخ نسخة مستقلة عند كون `src` قابلة للتعديل.",
          "`List.copyOf` أبطأ دائمًا ولا تدعم القراءة العشوائية.",
          "لا يوجد أي فرق بينهما في السلوك.",
        ],
        optionsEn: [
          "`List.copyOf` allows `null` elements while the former rejects them.",
          "`Collections.unmodifiableList` is a view that reflects mutations to `src`, while `List.copyOf` creates an independent snapshot when `src` is mutable.",
          "`List.copyOf` does not support random index access.",
          "There is no behavioral difference between them.",
        ],
        answer: 1,
        explanationAr: "`Collections.unmodifiableList` تلفّ القائمة الأصلية ولا تمنع تعديلها من خلال المرجع الأصلي، أما `List.copyOf` فتضمن لقطة مستقلة ترفض `null`.",
        explanationEn: "`Collections.unmodifiableList` wraps the backing list so mutations through `src` leak through, whereas `List.copyOf` produces a detached snapshot rejecting `null`.",
      },
      {
        questionAr: "متى تقوم `HashMap` بتحويل سلة مزدحمة إلى شجرة حمراء-سوداء (Treeification)؟",
        questionEn: "When does `HashMap` treeify a heavily collided bucket into a Red-Black Tree?",
        optionsAr: [
          "عند وجود عنصرين فقط في نفس السلة.",
          "عندما يتجاوز عدد العقد في السلة 8 وتكون سعة الجدول 64 على الأقل.",
          "عند وصول معامل التحميل إلى 0.5.",
          "فقط عند استخدام `TreeMap` بدلًا من `HashMap`.",
        ],
        optionsEn: [
          "As soon as 2 elements collide in the same bucket.",
          "When a bucket exceeds 8 nodes and the table capacity is at least 64.",
          "Whenever the load factor reaches 0.5.",
          "Only when using `TreeMap` instead of `HashMap`.",
        ],
        answer: 1,
        explanationAr: "عندما تتجاوز السلة `TREEIFY_THRESHOLD` (8) وتكون السعة `MIN_TREEIFY_CAPACITY` (64) على الأقل، تتحول السلسلة إلى شجرة لتحسين أسوأ حالة بحث إلى $O(\\log n)$.",
        explanationEn: "Once a bucket exceeds `TREEIFY_THRESHOLD` (8) and capacity is at least `MIN_TREEIFY_CAPACITY` (64), it converts to a tree to bound worst-case lookups to $O(\\log n)$.",
      },
      {
        questionAr: "إذا كان `a.equals(b)` صحيحًا في Java، فما الذي يجب أن يتحقق حتمًا؟",
        questionEn: "If `a.equals(b)` returns `true` in Java, what must always hold?",
        optionsAr: [
          "`a == b` يجب أن يكون صحيحًا.",
          "`a.hashCode() == b.hashCode()` يجب أن يكون صحيحًا.",
          "`a.toString().equals(b.toString())` يجب أن يكون صحيحًا.",
          "يجب أن يكون `a` و`b` من نفس الفئة الفرعية حصريًا دون غيرها.",
        ],
        optionsEn: [
          "`a == b` must be `true`.",
          "`a.hashCode() == b.hashCode()` must be `true`.",
          "`a.toString().equals(b.toString())` must be `true`.",
          "`a` and `b` must have identical identity hash codes.",
        ],
        answer: 1,
        explanationAr: "يفرض عقد `Object` أن الكائنين المتساويين وفق `equals` يجب أن يعيدا نفس قيمة `hashCode()` حتى تعمل `HashMap` و`HashSet` بصورة صحيحة.",
        explanationEn: "The `Object` contract requires equal objects under `equals` to return the same `hashCode()` so hash-based collections function correctly.",
      },
    ],
  },
  {
    slug: "java-generics-type-erasure",
    titleAr: "الأنواع العامة ومسح الأنواع",
    titleEn: "Generics and Type Erasure",
    summaryAr:
      "فهم الأنواع العامة (Generics) في Java 21 لضمان سلامة الأنواع وقت الترجمة: الصفوف والدوال العامة، والحدود النوعية، والبدائل (Wildcards) وقاعدة PECS، وآلية مسح الأنواع (Type Erasure)، وتلوث الكومة (Heap Pollution) و@SafeVarargs، والقيود البنيوية للأنواع العامة.",
    summaryEn:
      "Master Java 21 Generics for compile-time type safety: generic classes and methods, bounded type parameters, wildcards and the PECS rule, type erasure mechanics, heap pollution and @SafeVarargs, and structural limitations of generics.",
    duration: "90 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/specs/jls/se21/html/jls-4.html#jls-4.5",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إلمام بالوراثة وتعدد الأشكال (Polymorphism) في Java.",
      "فهم إطار عمل المجموعات الأساسي (`List`، `Map`، `Collection`).",
      "القدرة على التمييز بين أخطاء وقت الترجمة (Compile Time) وأخطاء وقت التشغيل (Runtime).",
    ],
    prerequisitesEn: [
      "Solid grasp of inheritance and polymorphism in Java.",
      "Familiarity with basic collections (`List`, `Map`, `Collection`).",
      "Ability to distinguish compile-time errors from runtime exceptions.",
    ],
    objectivesAr: [
      "كتابة صفوف ودوال عامة قابلة لإعادة الاستخدام مع قيود نوعية مثل `<T extends Comparable<T>>`.",
      "تطبيق البدائل `? extends T` و`? super T` وفق قاعدة PECS (Producer Extends, Consumer Super).",
      "تفسير آلية مسح الأنواع (Type Erasure) وانعكاساتها على bytecode وتحميل الصفوف.",
      "تجنب تلوث الكومة (Heap Pollution) والتحويلات غير الآمنة، واستخدام `@SafeVarargs` عند الضرورة فقط.",
    ],
    objectivesEn: [
      "Author reusable generic classes and methods with bounded type parameters like `<T extends Comparable<T>>`.",
      "Apply `? extends T` and `? super T` wildcards accurately using the PECS rule.",
      "Explain type erasure mechanics and their bytecode implications.",
      "Prevent heap pollution and unsafe casts, applying `@SafeVarargs` only when provably safe.",
    ],
    explanationAr: [
      "جاءت **الأنواع العامة (Generics)** لحل مشكلتين جوهريتين في Java القديمة: تكرار التحويل اليدوي (Casting) وتأخير اكتشاف أخطاء النوع حتى لحظة التشغيل (`ClassCastException`). بفضل المعاملات النوعية مثل `List<String>`، يلتقط المترجم `javac` الأخطاء فورًا قبل تشغيل البرنامج.",
      "تتميّز الأنواع العامة في Java بأنها **غير متغايرة (Invariant)**؛ أي إن `List<Integer>` ليست نوعًا فرعيًا من `List<Number>` رغم أن `Integer` نوع فرعي من `Number`. يُعدّ هذا التصميم ضروريًا لمنع إدخال `Double` داخل قائمة مخصّصة للأعداد الصحيحة فقط. ولتحقيق المرونة الآمنة عند الحاجة، نستخدم **البدائل (Wildcards)** وقاعدة PECS.",
      "للحفاظ على التوافق الرجعي مع الشيفرة المكتوبة قبل Java 5، تنفّذ JVM الأنواع العامة عبر **مسح الأنواع (Type Erasure)**؛ أي أن المترجم يتحقق من الأنواع ثم يزيل المعاملات النوعية ويستبدلها بحدّها الأعلى (عادة `Object` أو `Comparable`) ويُدرج تحويلات ضمنية آمنة في bytecode الناتج.",
      "لهذا المسح نتائج عملية مهمة يجب على كل مهندس Java 21 استيعابها: لا يمكنك كتابة `new T()` أو `instanceof List<String>` وقت التشغيل، كما قد ينشأ ما يُعرف بـ **تلوث الكومة (Heap Pollution)** عند خلط الأنواع الخام (Raw Types) أو معاملات `varargs` العامة مع المجموعات.",
    ],
    explanationEn: [
      "**Generics** solve two historic flaws in pre-Java-5 code: repetitive manual casting and discovering type mismatches only at runtime via `ClassCastException`. With parameterized types like `List<String>`, `javac` catches violations statically before execution.",
      "Java generics are **invariant**: even though `Integer` extends `Number`, `List<Integer>` is *not* a subtype of `List<Number>`. This prevents callers from inserting a `Double` into a list that only holds integers. When API flexibility is needed, **wildcards** paired with the PECS rule provide type-safe variance.",
      "To preserve backwards compatibility with pre-Java-5 bytecode, Java implements generics via **type erasure**: the compiler enforces type constraints at compile time, strips type parameters, replaces them with their upper bound (usually `Object`), and inserts verified casts into the emitted bytecode.",
      "Type erasure has concrete runtime consequences: you cannot instantiate `new T()` or check `x instanceof List<String>`, and mixing raw types or generic `varargs` can cause **heap pollution**, undermining Java's static type guarantees.",
    ],
    sections: [
      {
        title: {
          ar: "الصفوف والدوال العامة والحدود النوعية (Bounds)",
          en: "Generic classes, methods, and bounded type parameters",
        },
        paragraphs: {
          ar: [
            "يمكنك تعريف معامل نوعي على مستوى الصف مثل `Box<T>` أو على مستوى الدالة مثل `<T extends Comparable<T>> T max(List<T> items)`. يفرض الحد الأعلى (`extends`) أن `T` يحقق واجهة أو يرث صفًا معينًا، مما يتيح استدعاء دوال مثل `compareTo` بأمان تام داخل الدالة.",
            "يدعم Java الحدود المتعددة عبر العامل `&`، مثل `<T extends Number & Comparable<T>>`، حيث يجب أن يأتي الصف (إن وُجد) أولًا تليه الواجهات.",
          ],
          en: [
            "You can declare a type parameter at the class level (`Box<T>`) or method level (`<T extends Comparable<T>> T max(List<T> items)`). An upper bound (`extends`) restricts `T` to subtypes of a class or interface so methods like `compareTo` can be called safely.",
            "Multiple bounds use `&`, such as `<T extends Number & Comparable<T>>`, where a class bound (if any) must appear first followed by interface bounds.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;

public class BoundsDemo {
    public record Pair<A, B>(A first, B second) {}

    public static <T extends Comparable<T>> T findMax(List<T> items) {
        if (items.isEmpty()) {
            throw new IllegalArgumentException("List must not be empty");
        }
        T best = items.getFirst();
        for (int i = 1; i < items.size(); i++) {
            T candidate = items.get(i);
            if (candidate.compareTo(best) > 0) {
                best = candidate;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Pair<String, Integer> entry = new Pair<>("Java", 21);
        System.out.println("Pair: " + entry);
        System.out.println("Max int: " + findMax(List.of(12, 42, 7, 19)));
        System.out.println("Max word: " + findMax(List.of("alpha", "gamma", "beta")));
    }
}`,
          explanation: {
            ar: "تعمل `findMax` مع أي نوع يطبّق `Comparable<T>` مثل `Integer` و`String`، مع ضمان التحقق من الأنواع وقت الترجمة.",
            en: "`findMax` works with any `Comparable<T>` type such as `Integer` or `String`, fully checked at compile time.",
          },
          expectedOutput: `Pair: Pair[first=Java, second=21]
Max int: 42
Max word: gamma`,
        },
      },
      {
        title: {
          ar: "البدائل (Wildcards) وقاعدة PECS",
          en: "Wildcards (? extends / ? super) and the PECS rule",
        },
        paragraphs: {
          ar: [
            "القاعدة الذهبية للتعامل مع البدائل في Java هي **PECS** (Producer Extends, Consumer Super): إذا كانت البنية **تُنتج** قيَمًا تقرأها دالتك فاستخدم `? extends T`، وإذا كانت **تستهلك** قيَمًا تكتبها دالتك فيها فاستخدم `? super T`، وإذا كانت تقرأ وتكتب معًا فاستخدم النوع الدقيق `T` دون بديل.",
            "يسمح `List<? extends Number>` بتمرير `List<Integer>` أو `List<Double>` للقراءة كـ `Number`، لكنه يمنع إضافة أي عنصر (باستثناء `null`) لأن المترجم لا يعرف النوع الفعلي الدقيق للقائمة. على العكس، يسمح `List<? super Integer>` بإضافة `Integer` بأمان، لكن القراءة منه تعيد `Object` فقط.",
          ],
          en: [
            "The golden rule for Java wildcards is **PECS** (Producer Extends, Consumer Super): use `? extends T` when a structure *produces* `T` values for you to read, `? super T` when it *consumes* `T` values that you write into it, and an exact `T` when it both reads and writes.",
            "`List<? extends Number>` accepts `List<Integer>` or `List<Double>` for reading as `Number`, while forbidding writes (except `null`) because the exact subtype is unknown. Conversely, `List<? super Integer>` safely accepts `Integer` writes, though reads yield only `Object`.",
          ],
        },
        table: {
          title: {
            ar: "ملخص قاعدة PECS لاستخدام البدائل",
            en: "PECS Wildcard Decision Guide",
          },
          headers: {
            ar: ["التوقيع", "الدور", "القراءة كـ", "الكتابة المسموحة"],
            en: ["Signature", "Role", "Read As", "Allowed Writes"],
          },
          rows: [
            {
              cellsAr: ["List<? extends T>", "مُنتِج (Producer)", "T", "null فقط"],
              cellsEn: ["List<? extends T>", "Producer", "T", "null only"],
            },
            {
              cellsAr: ["List<? super T>", "مُستهلِك (Consumer)", "Object", "T وأنواعه الفرعية"],
              cellsEn: ["List<? super T>", "Consumer", "Object", "T and subtypes"],
            },
            {
              cellsAr: ["List<T>", "مُنتِج ومُستهلِك", "T", "T وأنواعه الفرعية"],
              cellsEn: ["List<T>", "Both", "T", "T and subtypes"],
            },
            {
              cellsAr: ["List<?>", "غير معروف النوع", "Object", "null فقط"],
              cellsEn: ["List<?>", "Unbounded", "Object", "null only"],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.ArrayList;
import java.util.List;

public class PecsDemo {
    public static double sum(List<? extends Number> source) {
        double total = 0.0;
        for (Number n : source) {
            total += n.doubleValue();
        }
        return total;
    }

    public static <T> void copy(List<? extends T> from, List<? super T> to) {
        for (T item : from) {
            to.add(item);
        }
    }

    public static void main(String[] args) {
        List<Integer> ints = List.of(10, 20, 30);
        List<Number> numbers = new ArrayList<>();
        copy(ints, numbers);
        System.out.println("Copied numbers: " + numbers);
        System.out.println("Sum: " + sum(ints));
    }
}`,
          explanation: {
            ar: "تُظهر الدالة `copy` التطبيق الكلاسيكي لـ PECS: القائمة `from` مُنتِجة (`? extends T`) والقائمة `to` مُستهلِكة (`? super T`)، مما يسمح بنسخ `List<Integer>` إلى `List<Number>`.",
            en: "`copy` illustrates classic PECS: `from` produces (`? extends T`) and `to` consumes (`? super T`), allowing `List<Integer>` to be copied into `List<Number>`.",
          },
          expectedOutput: `Copied numbers: [10, 20, 30]
Sum: 60.0`,
        },
      },
      {
        title: {
          ar: "مسح الأنواع (Type Erasure) والقيود البنيوية",
          en: "Type erasure mechanics and generic limitations",
        },
        paragraphs: {
          ar: [
            "أثناء الترجمة، يُحوّل `javac` الصنف `List<String>` و`List<Integer>` إلى نفس الصنف الخام `List` في bytecode. إذا كان للمعامل النوعي حد أعلى مثل `T extends Comparable<T>`، يُستبدل بـ `Comparable` بدلًا من `Object`. هذا يعني أن `a.getClass() == b.getClass()` يعيد `true` حتى لو اختلف المعامل النوعي.",
            "بسبب مسح الأنواع، يمنع المترجم عدة أنماط برمجية: لا يمكنك إنشاء مصفوفة عامة (`new T[10]`) أو كائن (`new T()`)، ولا يمكنك استخدام معامل نوعي في `catch` أو مع الأنواع البدائية (`List<int>` غير صالحة؛ استخدم `List<Integer>`). لتجاوز حاجز إنشاء كائن وقت التشغيل، يُمرَّر `Class<T>` صراحةً (Type Token).",
          ],
          en: [
            "During compilation, `javac` erases both `List<String>` and `List<Integer>` to the raw `List` type in bytecode. If a type parameter declares an upper bound like `T extends Comparable<T>`, it erases to `Comparable` instead of `Object`. Consequently, `a.getClass() == b.getClass()` evaluates to `true`.",
            "Because of erasure, Java forbids `new T()`, `new T[10]`, generic exception subclasses, `instanceof List<String>`, and primitive type arguments (`List<int>` must be `List<Integer>`). When runtime type awareness is genuinely needed, pass an explicit `Class<T>` type token.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.ArrayList;
import java.util.List;

public class TypeErasureDemo {
    public static <T> List<T> filterByType(List<?> items, Class<T> type) {
        List<T> result = new ArrayList<>();
        for (Object item : items) {
            if (type.isInstance(item)) {
                result.add(type.cast(item));
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<String> strings = List.of("a", "b");
        List<Integer> ints = List.of(1, 2);
        System.out.println("Same runtime class: " + (strings.getClass() == ints.getClass()));

        List<Object> mixed = List.of("Java", 21, "LTS", 42);
        System.out.println("Strings only: " + filterByType(mixed, String.class));
    }
}`,
          explanation: {
            ar: "توضح الشيفرة أن `List<String>` و`List<Integer>` تتشاركان نفس الكلاس وقت التشغيل، وتستخدم `Class<T>` كرمز نوعي (Type Token) للتصفية الآمنة.",
            en: "Proves `List<String>` and `List<Integer>` share the same runtime class and shows safe runtime filtering using an explicit `Class<T>` type token.",
          },
          expectedOutput: `Same runtime class: true
Strings only: [Java, LTS]`,
        },
      },
      {
        title: {
          ar: "تلوث الكومة (Heap Pollution) و@SafeVarargs",
          en: "Heap pollution, raw types, and @SafeVarargs",
        },
        paragraphs: {
          ar: [
            "يحدث **تلوث الكومة (Heap Pollution)** عندما يشير متغير من نوع مُعامَل (مثل `List<String>`) إلى كائن لا يطابق ذلك النوع الفعلي وقت التشغيل (مثل قائمة تحتوي على `Integer`). ينشأ ذلك غالبًا بسبب الأنواع الخام (Raw Types) أو التحويلات غير المفحوصة (`@SuppressWarnings(\"unchecked\")`) أو إساءة استخدام معاملات `varargs` العامة.",
            "عند كتابة دالة `final` أو `static` أو `private` تقبل `T... args`، فإن Java تنشئ داخليًا مصفوفة `T[]`، ما يطلق تحذيرًا عن تلوث محتمل. إذا أثبتَّ أن الدالة **لا تكتب** أي شيء في المصفوفة **ولا تُسرّب** مرجع المصفوفة للخارج، يمكنك تزيينها بـ `@SafeVarargs`.",
          ],
          en: [
            "**Heap pollution** occurs when a variable of a parameterized type (like `List<String>`) refers to an object that does not actually hold that type at runtime (such as a list containing an `Integer`). It typically arises from raw types, unchecked casts, or misusing generic `varargs`.",
            "A `varargs` parameter `T... args` is backed by a runtime array. When a `static`, `final`, or `private` method only *reads* from `args` and never stores into or leaks the backing array reference, you may annotate it with `@SafeVarargs` to confirm safety to callers.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;

public class SafeVarargsDemo {
    @SafeVarargs
    public static <T> List<T> mergeToImmutable(List<? extends T>... lists) {
        return java.util.Arrays.stream(lists)
                .flatMap(List::stream)
                .toList();
    }

    public static void main(String[] args) {
        List<String> merged = mergeToImmutable(
                List.of("Java", "21"),
                List.of("Generics", "Erasure")
        );
        System.out.println("Merged: " + merged);
    }
}`,
          explanation: {
            ar: "الدالة `mergeToImmutable` لا تُعدّل مصفوفة `lists` ولا تُعيدها، بل تقرأ عناصرها وتبني قائمة جديدة غير قابلة للتعديل، مما يجعل `@SafeVarargs` مبرّرًا تمامًا.",
            en: "`mergeToImmutable` neither mutates nor escapes the `lists` array; it only reads elements into a fresh unmodifiable list, making `@SafeVarargs` sound.",
          },
          expectedOutput: `Merged: [Java, 21, Generics, Erasure]`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "اعتبار أمني: تجنّب التحويلات غير المفحوصة على البيانات الخارجية",
            en: "Security note: Avoid unchecked casts on untrusted inputs",
          },
          body: {
            ar: "كبت تحذيرات المترجم عبر `@SuppressWarnings(\"unchecked\")` دون تحقق فعلي من النوع قد يؤدي إلى `ClassCastException` في مسار بعيد عن نقطة الإدخال أو حتى ثغرات في منطق التحقق من الصلاحيات (Authorization). تحقّق دائمًا من الأنواع باستخدام `instanceof` أو `Class.cast` عند حدود النظام (مثل فك تسلسل JSON أو استقبال بيانات غير موثوقة).",
            en: "Suppressing compiler warnings with `@SuppressWarnings(\"unchecked\")` without verifying runtime types can trigger `ClassCastException` far from the source or undermine authorization invariants. Always validate types with `instanceof` or `Class.cast` at system boundaries (such as deserialization).",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن List<Integer> نوع فرعي من List<Number>",
          en: "Assuming List<Integer> is a subtype of List<Number>",
        },
        body: {
          ar: "الأنواع العامة في Java غير متغايرة (Invariant). إذا كانت دالتك تقبل `List<Number>` وترسل إليها `List<Integer>` فسيرفض المترجم ذلك. استخدم `List<? extends Number>` للقراءة فقط.",
          en: "Java generics are invariant. Passing a `List<Integer>` to a method expecting `List<Number>` fails to compile; declare `List<? extends Number>` when you only need to read.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام الأنواع الخام (Raw Types) في الشيفرة الحديثة",
          en: "Using raw types in modern code",
        },
        body: {
          ar: "تعريف `List items = new ArrayList();` يعطّل كل فحوص الأنواع العامة ويعيد أخطاء `ClassCastException` إلى وقت التشغيل. استخدم معامل النوع الدقيق أو البديل غير المحدود `List<?>` عند الحاجة.",
          en: "Declaring `List items = new ArrayList();` bypasses compile-time generic checking and reintroduces runtime `ClassCastException`s. Always specify a type argument or use `List<?>`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: البحث عن أصغر عنصر مع PECS",
          en: "Exercise 1: Generic minimum finder using PECS",
        },
        prompt: {
          ar: "اكتب دالة عامة `findMin` تقبل قائمة من أي نوع `T` ومقارنًا `Comparator<? super T>` وتُعيد أصغر عنصر في القائمة، مع رمي `NoSuchElementException` إذا كانت القائمة فارغة.",
          en: "Write a generic `findMin` method accepting `List<? extends T>` and `Comparator<? super T>` that returns the smallest element, throwing `NoSuchElementException` if the list is empty.",
        },
        requirements: {
          ar: [
            "طبّق قاعدة PECS على كلٍ من القائمة والمقارن.",
            "لا تستخدم أي تحويل غير مفحوص (Unchecked Cast).",
          ],
          en: [
            "Apply PECS to both the list and the comparator parameters.",
            "Avoid any unchecked casts.",
          ],
        },
        hint: {
          ar: "القائمة تُنتِج عناصر (`? extends T`) والمقارن يستهلكها (`? super T`).",
          en: "The list produces items (`? extends T`) and the comparator consumes them (`? super T`).",
        },
        solution: {
          language: "java",
          code: `import java.util.Comparator;
import java.util.List;
import java.util.NoSuchElementException;

public class GenericMin {
    public static <T> T findMin(List<? extends T> items, Comparator<? super T> comparator) {
        if (items.isEmpty()) {
            throw new NoSuchElementException("Empty list");
        }
        T min = items.getFirst();
        for (int i = 1; i < items.size(); i++) {
            T candidate = items.get(i);
            if (comparator.compare(candidate, min) < 0) {
                min = candidate;
            }
        }
        return min;
    }

    public static void main(String[] args) {
        List<String> names = List.of("Zayd", "Amina", "Omar");
        System.out.println("Min alpha: " + findMin(names, Comparator.naturalOrder()));
        System.out.println("Min length: " + findMin(names, Comparator.comparingInt(String::length)));
    }
}`,
          explanation: {
            ar: "يُتيح `Comparator<? super T>` تمرير مقارن معرّف على صنف أب مثل `Comparator<Object>` أو `Comparator<CharSequence>` عند مقارنة قائمة من `String`.",
            en: "`Comparator<? super T>` lets callers pass a comparator defined for a supertype (e.g., `Comparator<CharSequence>`) when inspecting a `List<String>`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صنف عام لتبديل وتخزين النتيجة `Result<T, E>`",
          en: "Exercise 2: Generic `Result<T, E>` wrapper type",
        },
        prompt: {
          ar: "أنشئ سجلًا عامًا (Generic Record) باسم `Result<T, E>` مع الدالتين المصنعيتين `ok(T value)` و`fail(E error)`، ودالة `isOk()`، ودالة `orElse(T fallback)`.",
          en: "Create a generic class/record `Result<T, E>` with factory methods `ok(T value)` and `fail(E error)`, `isOk()`, and `orElse(T fallback)`.",
        },
        requirements: {
          ar: [
            "ارفض أن تكون `value` و`error` كلاهما `null` أو كلاهما غير `null`.",
            "لا تستخدم أنواعًا خامة في التواقيع.",
          ],
          en: [
            "Reject states where both `value` and `error` are non-null.",
            "Avoid raw types in all signatures.",
          ],
        },
        hint: {
          ar: "يمكنك استخدام `boolean ok` بجانب `T value` و`E error` لتمثيل الحالة بدقة حتى لو أردت السماح بقيمة `null` مستقبلًا.",
          en: "Track an explicit `boolean ok` flag alongside `T value` and `E error` for unambiguous state representation.",
        },
        solution: {
          language: "java",
          code: `public record Result<T, E>(boolean isOk, T value, E error) {
    public Result {
        if (isOk && error != null) {
            throw new IllegalArgumentException("Ok result cannot have an error");
        }
        if (!isOk && value != null) {
            throw new IllegalArgumentException("Failure result cannot have a value");
        }
    }

    public static <T, E> Result<T, E> ok(T value) {
        return new Result<>(true, value, null);
    }

    public static <T, E> Result<T, E> fail(E error) {
        return new Result<>(false, null, error);
    }

    public T orElse(T fallback) {
        return isOk ? value : fallback;
    }

    public static void main(String[] args) {
        Result<Integer, String> good = Result.ok(42);
        Result<Integer, String> bad = Result.fail("Invalid number");
        System.out.println(good.orElse(0));
        System.out.println(bad.orElse(-1) + " (" + bad.error() + ")");
    }
}`,
          explanation: {
            ar: "يجمع `Result<T, E>` بين أمان الأنواع العامة وإيجاز `record` في Java 21 لتمثيل نتائج العمليات دون استثناءات غير ضرورية.",
            en: "`Result<T, E>` combines generic type safety with Java 21 record conciseness to model outcomes explicitly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأنواع العامة تمنع `ClassCastException` عبر فحص الأنواع وقت الترجمة وتلغي الحاجة للتحويل اليدوي.",
      "طبّق قاعدة PECS دائمًا: `? extends T` للمُنتِج و`? super T` للمُستهلِك.",
      "مسح الأنواع (Type Erasure) يزيل المعاملات النوعية في bytecode ويمنع `new T()` أو `instanceof List<String>`.",
      "لا تستخدم `@SafeVarargs` إلا عند التأكد من عدم الكتابة في مصفوفة `varargs` أو تسريبها.",
    ],
    takeawaysEn: [
      "Generics prevent `ClassCastException` via compile-time checks and eliminate manual casts.",
      "Apply PECS consistently: `? extends T` for producers, `? super T` for consumers.",
      "Type erasure strips type arguments in bytecode, preventing `new T()` and `instanceof List<String>`.",
      "Use `@SafeVarargs` only when a method neither writes to nor leaks its backing varargs array.",
    ],
    glossary: [
      {
        term: "Type Erasure",
        definition: {
          ar: "إزالة المترجم `javac` للمعاملات النوعية واستبدالها بحدها الأعلى لضمان التوافق مع JVM القديمة.",
          en: "The process by which `javac` strips generic type parameters and replaces them with their upper bounds in bytecode.",
        },
      },
      {
        term: "PECS",
        definition: {
          ar: "اختصار Producer Extends, Consumer Super لتحديد البديل الأنسب (`? extends` أم `? super`).",
          en: "Mnemonic for Producer Extends, Consumer Super guiding wildcard variance selection.",
        },
      },
      {
        term: "Heap Pollution",
        definition: {
          ar: "حالة يشير فيها متغير عام إلى كائن يحتوي عناصر من نوع مختلف فعليًا وقت التشغيل.",
          en: "A condition where a parameterized variable refers to an object that is not actually of that parameterized type at runtime.",
        },
      },
      {
        term: "Type Token",
        definition: {
          ar: "تمرير كائن `Class<T>` صراحةً للوصول إلى معلومات النوع بعد مسح الأنواع وقت التشغيل.",
          en: "Passing an explicit `Class<T>` argument to preserve runtime type checks after erasure.",
        },
      },
    ],
    code: `import java.util.ArrayList;
import java.util.List;

public class GenericsOverview {
    public static <T extends Comparable<T>> T maxOf(List<T> items) {
        T best = items.getFirst();
        for (T item : items) {
            if (item.compareTo(best) > 0) {
                best = item;
            }
        }
        return best;
    }

    public static <T> void copyAll(List<? extends T> src, List<? super T> dest) {
        for (T item : src) {
            dest.add(item);
        }
    }

    public static void main(String[] args) {
        List<Integer> scores = List.of(78, 95, 84);
        List<Number> archive = new ArrayList<>();
        copyAll(scores, archive);
        System.out.println("Archive: " + archive);
        System.out.println("Max score: " + maxOf(scores));
    }
}`,
    quiz: [
      {
        questionAr: "أي تصريح دالة يسمح بقراءة قائمة من `Integer` أو `Double` كأرقام `Number`؟",
        questionEn: "Which method parameter allows reading either `List<Integer>` or `List<Double>` as `Number` elements?",
        optionsAr: ["List<Number>", "List<? extends Number>", "List<? super Number>", "List<Object>"],
        optionsEn: ["List<Number>", "List<? extends Number>", "List<? super Number>", "List<Object>"],
        answer: 1,
        explanationAr: "بحسب قاعدة PECS، القائمة التي تُنتِج عناصر للقراءة تستخدم `? extends Number`.",
        explanationEn: "Under PECS, a producer collection supplying `Number` values uses `? extends Number`.",
      },
      {
        questionAr: "لماذا لا يُسمح بكتابة `if (obj instanceof List<String>)` في Java 21؟",
        questionEn: "Why is `if (obj instanceof List<String>)` disallowed in Java 21?",
        optionsAr: [
          "لأن `List` واجهة وليست صفًا.",
          "بسبب مسح الأنواع (Type Erasure)؛ إذ لا يحتفظ `obj` بنوع `String` وقت التشغيل.",
          "لأن `instanceof` لا يعمل مع المجموعات أبدًا.",
          "لأن `String` نوع بدائي.",
        ],
        optionsEn: [
          "Because `List` is an interface rather than a class.",
          "Because type erasure removes the `String` type argument at runtime.",
          "Because `instanceof` cannot inspect collections at all.",
          "Because `String` is a primitive type.",
        ],
        answer: 1,
        explanationAr: "بسبب مسح الأنواع، تعرف JVM فقط أن الكائن `List` ولا تملك معلومات المعامل النوعي `<String>` وقت التشغيل.",
        explanationEn: "After erasure, the JVM only sees raw `List`, not the parameterized type argument `<String>`.",
      },
      {
        questionAr: "متى يكون استخدام `@SafeVarargs` صحيحًا وآمنًا؟",
        questionEn: "When is annotating a method with `@SafeVarargs` sound?",
        optionsAr: [
          "في أي دالة عامة تقبل `varargs` لتجاهل التحذيرات.",
          "عندما تكون الدالة `static` أو `final` أو `private` ولا تكتب في مصفوفة `varargs` ولا تُسرّب مرجعها.",
          "فقط عندما تكون الدالة تُعيد `void`.",
          "عند استخدام أنواع خام داخل الدالة.",
        ],
        optionsEn: [
          "On any generic varargs method to silence compiler warnings.",
          "On a `static`, `final`, or `private` method that neither mutates nor leaks the backing varargs array.",
          "Only when the method returns `void`.",
          "Whenever raw types are used internally.",
        ],
        answer: 1,
        explanationAr: "تضمن الشروط أن الدالة لا تتسبب في تلوث الكومة ولا يمكن تجاوزها بإعادة تعريف غير آمن في صف فرعي.",
        explanationEn: "These conditions ensure no heap pollution occurs and no subclass can override the method unsafely.",
      },
      {
        questionAr: "ماذا يفعل المترجم بالمعامل النوعي في `<T extends Comparable<T>>` عند مسح الأنواع؟",
        questionEn: "What does `javac` erase `<T extends Comparable<T>>` to during type erasure?",
        optionsAr: ["Object", "Comparable", "String", "Void"],
        optionsEn: ["Object", "Comparable", "String", "Void"],
        answer: 1,
        explanationAr: "عند وجود حد أعلى (`extends Bound`) يُستبدل المعامل النوعي بهذا الحد بدلًا من `Object`.",
        explanationEn: "A bounded type parameter erases to its leftmost upper bound (`Comparable`) rather than `Object`.",
      },
    ],
  },
  {
    slug: "java-lambdas-functional-interfaces",
    titleAr: "التعبيرات اللامبدية والواجهات الوظيفية",
    titleEn: "Lambdas and Functional Interfaces",
    summaryAr:
      "فهم البرمجة الوظيفية في Java 21: الواجهات الوظيفية و@FunctionalInterface، والحزمة java.util.function (`Predicate` و`Function` و`Consumer` و`Supplier` و`BiFunction` و`UnaryOperator`)، ومراجع الدوال (`::`)، والتقاط المتغيرات ومفهوم effectively final، وتركيب الدوال باستخدام `andThen` و`compose`.",
    summaryEn:
      "Learn functional style in Java 21: `@FunctionalInterface`, standard `java.util.function` contracts (`Predicate`, `Function`, `Consumer`, `Supplier`, `BiFunction`, `UnaryOperator`), method references (`::`), variable capture and effectively final rules, and function composition with `andThen` and `compose`.",
    duration: "85 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/package-summary.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "فهم الواجهات (Interfaces) والأنواع العامة في Java.",
      "إلمام بالصفوف المجهولة (Anonymous Classes) وكيفية تمرير السلوك كمعامل.",
    ],
    prerequisitesEn: [
      "Understanding of Java interfaces and generics.",
      "Familiarity with anonymous inner classes and passing behavior as arguments.",
    ],
    objectivesAr: [
      "تعريف واجهة وظيفية مخصّصة محمية بالتعليمة `@FunctionalInterface`.",
      "اختيار الواجهة القياسية الأنسب من `java.util.function` (`Predicate`، `Function`، `Consumer`، `Supplier`، `BiFunction`، `UnaryOperator`).",
      "استخدام مراجع الدوال الأربعة (`::`) وتركيب الدوال والمرشّحات عبر `andThen` و`compose` و`and`/`or`/`negate`.",
      "تفسير شرط `effectively final` عند التقاط المتغيرات المحلية داخل التعبيرات اللامبدية.",
    ],
    objectivesEn: [
      "Define custom functional interfaces safeguarded with `@FunctionalInterface`.",
      "Choose the right standard interface from `java.util.function` (`Predicate`, `Function`, `Consumer`, `Supplier`, `BiFunction`, `UnaryOperator`).",
      "Apply method references (`::`) and compose functions and predicates with `andThen`, `compose`, `and`, `or`, and `negate`.",
      "Explain the `effectively final` rule for variable capture inside lambdas.",
    ],
    explanationAr: [
      "أتاحت **التعبيرات اللامبدية (Lambda Expressions)** في Java التعامل مع السلوك بوصفه قيمة يمكن تمريرها وتخزينها وتركيبها دون الإطالة النحوية للصفوف المجهولة. تعتمد كل لامبدا على **واجهة وظيفية (Functional Interface)**، أي واجهة تحتوي على دالة مجردة وحيدة (Single Abstract Method — SAM)، وتُوسم اختياريًا بـ `@FunctionalInterface` ليحميها المترجم من إضافة دالة مجردة ثانية عن طريق الخطأ.",
      "تضم الحزمة القياسية `java.util.function` أكثر من أربعين واجهة جاهزة تغطي معظم الاحتياجات، أبرزها: `Predicate<T>` للاختبار المنطقي، و`Function<T, R>` للتحويل، و`Consumer<T>` للاستهلاك، و`Supplier<T>` للتوليد، بالإضافة إلى `BiFunction` و`UnaryOperator`.",
      "عندما تكتفي اللامبدا باستدعاء دالة موجودة بالفعل دون منطق إضافي، تصبح **مراجع الدوال (Method References `::`)** أكثر وضوحًا وإيجازًا، كما تدعم `Function` و`Predicate` **تركيب الدوال** عبر `andThen` و`compose` و`and` لبناء قواعد عمل صغيرة مترابطة وسهلة الاختبار.",
      "تقنيًا، لا تُترجم اللامبدا إلى صف مجهول على القرص بل تستخدم تعليمة `invokedynamic` التي تتيح لـ JVM اختيار التمثيل الأمثل وقت التشغيل. ومع ذلك، يظل التقاط المتغيرات المحلية مقيدًا بكونها **`effectively final`** لمنع سباقات البيانات والأخطاء الدقيقة في البيئات المتعددة الخيوط.",
    ],
    explanationEn: [
      "**Lambda expressions** allow Java developers to pass, store, and compose behavior concisely without anonymous-class boilerplate. Every lambda targets a **functional interface**—an interface with exactly one abstract method (SAM), ideally guarded by `@FunctionalInterface` so `javac` rejects accidental extra abstract methods.",
      "The `java.util.function` package ships standard interfaces for nearly every shape of computation, centered on `Predicate<T>`, `Function<T, R>`, `Consumer<T>`, `Supplier<T>`, `BiFunction<T, U, R>`, and `UnaryOperator<T>`.",
      "Whenever a lambda merely delegates to an existing method, **method references (`::`)** make intent clearer and terser. Furthermore, `Function` and `Predicate` provide built-in combinators (`andThen`, `compose`, `and`, `or`, `negate`) to compose clean, testable pipelines.",
      "Under the hood, Java compiles lambdas with `invokedynamic` rather than generating anonymous `.class` files, letting the JVM optimize instantiation at runtime. Still, captured local variables must be **`effectively final`** to avoid confusing aliasing and concurrency bugs.",
    ],
    sections: [
      {
        title: {
          ar: "الواجهات الوظيفية القياسية في java.util.function",
          en: "Standard functional interfaces in java.util.function",
        },
        paragraphs: {
          ar: [
            "معرفة الأشكال القياسية في `java.util.function` تغنيك عن اختراع واجهات مكررة وتجعل شيفرتك متوافقة مباشرة مع `Streams` و`Optional` و`CompletableFuture`. تُعدّ `UnaryOperator<T>` حالة خاصة من `Function<T, T>` عندما يتطابق نوعا الإدخال والإخراج، كما تُعدّ `BiFunction<T, U, R>` نسخة ثنائية المدخلات.",
          ],
          en: [
            "Knowing the standard shapes in `java.util.function` avoids redundant custom interfaces and keeps your APIs directly compatible with `Streams`, `Optional`, and `CompletableFuture`. `UnaryOperator<T>` specializes `Function<T, T>` when input and output types match, while `BiFunction<T, U, R>` accepts two arguments.",
          ],
        },
        table: {
          title: {
            ar: "أهم الواجهات الوظيفية القياسية في Java 21",
            en: "Core Functional Interfaces in Java 21",
          },
          headers: {
            ar: ["الواجهة", "الدالة المجردة", "المدخلات → المخرج", "الاستخدام الشائع"],
            en: ["Interface", "Abstract Method", "Signature", "Typical Use"],
          },
          rows: [
            {
              cellsAr: ["Predicate<T>", "test(T)", "T → boolean", "التصفية والتحقق"],
              cellsEn: ["Predicate<T>", "test(T)", "T → boolean", "Filtering and validation"],
            },
            {
              cellsAr: ["Function<T, R>", "apply(T)", "T → R", "تحويل البيانات"],
              cellsEn: ["Function<T, R>", "apply(T)", "T → R", "Mapping/transforming"],
            },
            {
              cellsAr: ["Consumer<T>", "accept(T)", "T → void", "الطباعة أو الأثر الجانبي"],
              cellsEn: ["Consumer<T>", "accept(T)", "T → void", "Side effects/logging"],
            },
            {
              cellsAr: ["Supplier<T>", "get()", "() → T", "التوليد الكسول (Lazy)"],
              cellsEn: ["Supplier<T>", "get()", "() → T", "Lazy value creation"],
            },
            {
              cellsAr: ["BiFunction<T,U,R>", "apply(T, U)", "(T, U) → R", "دمج قيمتين"],
              cellsEn: ["BiFunction<T,U,R>", "apply(T, U)", "(T, U) → R", "Combining two inputs"],
            },
            {
              cellsAr: ["UnaryOperator<T>", "apply(T)", "T → T", "تحويل من نفس النوع"],
              cellsEn: ["UnaryOperator<T>", "apply(T)", "T → T", "Same-type transform"],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.function.BiFunction;
import java.util.function.Consumer;
import java.util.function.Predicate;
import java.util.function.Supplier;
import java.util.function.UnaryOperator;

public class FunctionalInterfacesDemo {
    public static void main(String[] args) {
        Predicate<String> nonBlank = s -> s != null && !s.isBlank();
        UnaryOperator<String> normalize = s -> s.trim().toUpperCase();
        BiFunction<String, Integer, String> badge = (name, level) -> name + " [L" + level + "]";
        Supplier<String> defaultUser = () -> "GUEST";
        Consumer<String> log = msg -> System.out.println(">> " + msg);

        String input = "  amina ";
        String name = nonBlank.test(input) ? normalize.apply(input) : defaultUser.get();
        log.accept(badge.apply(name, 2));
    }
}`,
          explanation: {
            ar: "يجمع المثال خمس واجهات وظيفية قياسية لبناء تدفق بسيط ينظّف اسم المستخدم ويطبعه دون إنشاء أي صف إضافي.",
            en: "Combines five standard functional interfaces to validate, normalize, format, and log a username concisely.",
          },
          expectedOutput: `>> AMINA [L2]`,
        },
      },
      {
        title: {
          ar: "تعريف @FunctionalInterface ومراجع الدوال (::)",
          en: "Custom @FunctionalInterface and method references (::)",
        },
        paragraphs: {
          ar: [
            "يمكن أن تحتوي الواجهة الوظيفية على دوال `default` و`static` ودوال موروثة من `Object` مثل `toString()`، طالما أن لديها دالة مجردة **واحدة فقط**. تُعدّ مراجع الدوال `::` أربعة أنواع: دالة ثابتة (`Integer::parseInt`)، دالة نسخة على كائن محدد (`out::println`)، دالة نسخة على كائن يُمرَّر كمعامل أول (`String::length`)، ومرجع بنّاء (`ArrayList::new`).",
          ],
          en: [
            "A functional interface may include `default`, `static`, and `Object`-matching methods as long as it declares **exactly one** abstract method. Method references (`::`) come in four forms: static (`Integer::parseInt`), bound instance (`out::println`), unbound instance (`String::length`), and constructor (`ArrayList::new`).",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;
import java.util.function.Function;

public class MethodReferencesDemo {
    @FunctionalInterface
    interface PriceFormatter {
        String format(double amount);

        default String withTag(String tag, double amount) {
            return tag + ": " + format(amount);
        }
    }

    public static void main(String[] args) {
        PriceFormatter usd = amount -> String.format("$%.2f", amount);
        System.out.println(usd.withTag("Total", 19.5));

        Function<String, Integer> parser = Integer::parseInt;
        List<String> raw = List.of("10", "20", "30");
        raw.stream().map(parser).forEach(System.out::println);
    }
}`,
          explanation: {
            ar: "يُظهر المثال تعريف `@FunctionalInterface` مع دالة `default`، واستخدام مرجع الدالة الثابتة `Integer::parseInt` ومرجع النسخة المرتبط `System.out::println`.",
            en: "Shows a custom `@FunctionalInterface` with a `default` method alongside static (`Integer::parseInt`) and bound instance (`System.out::println`) references.",
          },
          expectedOutput: `Total: $19.50
10
20
30`,
        },
      },
      {
        title: {
          ar: "التقاط المتغيرات ومفهوم Effectively Final",
          en: "Variable capture and effectively final rules",
        },
        paragraphs: {
          ar: [
            "يمكن للامبدا قراءة المتغيرات المحلية من النطاق المحيط بها بشرط أن تكون `final` أو **`effectively final`** (أي لا يُعاد إسناد قيمة لها بعد التهيئة). السبب أن المتغيرات المحلية تعيش على مكدس الدالة (Stack) الذي قد ينتهي قبل تنفيذ اللامبدا، فتقوم Java بنسخ قيمتها وتمنع تعديلها لتجنب تناقض النسخ.",
            "لاحظ الفرق المهم: يمكن للامبدا قراءة وتعديل حقول الكائن (`this.count`) لأنها تعيش على الكومة (Heap)، لكن لا يُنصح بذلك داخل تدفقات متوازية أو دوال يفترض أن تكون خالية من الآثار الجانبية (Pure Functions).",
          ],
          en: [
            "A lambda may capture local variables from its enclosing scope only if they are `final` or **`effectively final`** (never reassigned after initialization). Because locals live on a method's stack frame that may return before the lambda executes, Java captures their values and forbids mutation to prevent inconsistent copies.",
            "By contrast, instance fields (`this.count`) live on the heap and are writable—though mutating shared state inside lambdas breaks purity and introduces race conditions in parallel execution.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;
import java.util.function.Function;

public class VariableCaptureDemo {
    public static void main(String[] args) {
        double taxRate = 0.15; // نهائي فعليًا (effectively final)
        Function<Double, Double> withTax = price -> price * (1.0 + taxRate);

        List<Double> prices = List.of(100.0, 200.0);
        for (Double p : prices) {
            System.out.printf("%.2f -> %.2f%n", p, withTax.apply(p));
        }
    }
}`,
          explanation: {
            ar: "المتغير `taxRate` غير مسبوق بالكلمة المفتاحية `final` لكنه `effectively final` لأنه لم يُعدَّل بعد تهيئته، لذا ينجح التقاطه داخل اللامبدا.",
            en: "`taxRate` omits `final` but qualifies as `effectively final` because it is never reassigned, so the lambda captures it cleanly.",
          },
          expectedOutput: `100.00 -> 115.00
200.00 -> 230.00`,
        },
      },
      {
        title: {
          ar: "تركيب الدوال والمرشّحات بـ andThen وcompose",
          en: "Composing functions and predicates with andThen and compose",
        },
        paragraphs: {
          ar: [
            "تتيح `Function` بناء سلاسل تحويل قابلة للقراءة: **`f.andThen(g)`** تنفّذ `f` أولًا ثم تمرر النتيجة إلى `g` (`g(f(x))`)، بينما **`f.compose(g)`** تنفّذ `g` أولًا ثم `f` (`f(g(x))`). وبالمثل، تتيح `Predicate` الدمج المنطقي عبر `and` و`or` و`negate`.",
          ],
          en: [
            "`Function` supports readable pipelines: **`f.andThen(g)`** runs `f` first and passes the output to `g` (`g(f(x))`), while **`f.compose(g)`** runs `g` first and then `f` (`f(g(x))`). Similarly, `Predicate` composes boolean logic via `and`, `or`, and `negate`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.function.Function;
import java.util.function.Predicate;

public class CompositionDemo {
    public static void main(String[] args) {
        Function<String, String> trim = String::trim;
        Function<String, String> lower = String::toLowerCase;
        Function<String, String> slugify = trim.andThen(lower).andThen(s -> s.replace(" ", "-"));

        Function<Integer, Integer> doubleIt = n -> n * 2;
        Function<Integer, Integer> addOne = n -> n + 1;

        System.out.println("Slug: " + slugify.apply("  Java 21 LTS  "));
        System.out.println("andThen (3*2+1): " + doubleIt.andThen(addOne).apply(3));
        System.out.println("compose ((3+1)*2): " + doubleIt.compose(addOne).apply(3));

        Predicate<String> hasLength = s -> s.length() >= 4;
        Predicate<String> startsWithJ = s -> s.startsWith("j");
        System.out.println("Matches: " + hasLength.and(startsWithJ).test("java"));
    }
}`,
          explanation: {
            ar: "تُظهر المخرجات الفرق الدقيق بين ترتيب التنفيذ في `andThen` و`compose`، إلى جانب بناء سلسلة `slugify` من دوال صغيرة.",
            en: "Highlights the exact execution order difference between `andThen` and `compose`, plus building a reusable `slugify` pipeline from tiny functions.",
          },
          expectedOutput: `Slug: java-21-lts
andThen (3*2+1): 7
compose ((3+1)*2): 8
Matches: true`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "اعتبار أمني: احذر من تسريب الحالة الحساسة أو الاستثناءات داخل اللامبدا",
            en: "Security note: Avoid leaking sensitive state or swallowing exceptions in lambdas",
          },
          body: {
            ar: "عند تمرير لامبدا إلى مكتبات أو مسارات تسجيل (Logging) خارجية، لا تلتقط متغيرات تحتوي على أسرار أو كلمات مرور أو رموز وصول، واستفد من التقييم الكسول (`Supplier<String>`) لتأجيل بناء رسائل السجل المكلفة أو الحساسة حتى يتأكد تفعيل مستوى السجل المناسب.",
            en: "Never capture secrets, passwords, or tokens inside lambdas handed to external callbacks or loggers. Use lazy `Supplier<String>` wrappers for expensive log messages so formatting only occurs when the log level is active.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `andThen` و`compose`",
          en: "Confusing `andThen` and `compose` execution order",
        },
        body: {
          ar: "`f.andThen(g)` تنفّذ `f` ثم `g`، أما `f.compose(g)` فتنفّذ `g` ثم `f` كما في الرياضيات $(f \\circ g)(x) = f(g(x))$. اختر `andThen` عندما تريد قراءة التدفق من اليسار إلى اليمين.",
          en: "`f.andThen(g)` runs `f` then `g`, while `f.compose(g)` runs `g` then `f` matching math $(f \\circ g)(x) = f(g(x))$. Prefer `andThen` for left-to-right readability.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محاولة تعديل عدّاد محلي داخل لامبدا",
          en: "Trying to mutate a local counter inside a lambda",
        },
        body: {
          ar: "كتابة `int count = 0; list.forEach(x -> count++);` تفشل وقت الترجمة لأن `count` ليس `effectively final`. استخدم `stream().count()` أو `mapToInt(...).sum()` بدلًا من الآثار الجانبية.",
          en: "`int count = 0; list.forEach(x -> count++);` fails to compile because `count` is not `effectively final`. Prefer `stream().count()` or `mapToInt(...).sum()` over side effects.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط تحقق من كلمات المرور باستخدام Predicate",
          en: "Exercise 1: Password validator built with composed Predicates",
        },
        prompt: {
          ar: "اكتب دالة تعيد `Predicate<String>` يتحقق من أن كلمة المرور: طولها 12 حرفًا على الأقل، وتحتوي على رقم، وتحتوي على حرف كبير، ولا تحتوي على مسافات.",
          en: "Write a factory method returning a `Predicate<String>` ensuring a password is at least 12 characters long, contains a digit, contains an uppercase letter, and contains no whitespace.",
        },
        requirements: {
          ar: [
            "عرّف كل قاعدة كـ `Predicate<String>` مستقل ثم ادمجها بـ `and(...)`.",
            "تعامل بأمان مع القيمة `null`.",
          ],
          en: [
            "Define each rule as its own `Predicate<String>` and combine with `and(...)`.",
            "Handle `null` safely.",
          ],
        },
        hint: {
          ar: "ابدأ بـ `Predicate<String> notNull = Objects::nonNull;` واجعلها أول شرط في السلسلة.",
          en: "Start the chain with `Objects::nonNull` so later predicates never throw `NullPointerException`.",
        },
        solution: {
          language: "java",
          code: `import java.util.Objects;
import java.util.function.Predicate;

public class PasswordPolicy {
    public static Predicate<String> strongPassword() {
        Predicate<String> notNull = Objects::nonNull;
        Predicate<String> minLen = s -> s.length() >= 12;
        Predicate<String> hasDigit = s -> s.chars().anyMatch(Character::isDigit);
        Predicate<String> hasUpper = s -> s.chars().anyMatch(Character::isUpperCase);
        Predicate<String> noSpaces = s -> s.chars().noneMatch(Character::isWhitespace);

        return notNull.and(minLen).and(hasDigit).and(hasUpper).and(noSpaces);
    }

    public static void main(String[] args) {
        Predicate<String> policy = strongPassword();
        System.out.println("null: " + policy.test(null));
        System.out.println("short: " + policy.test("Ab1"));
        System.out.println("strong: " + policy.test("SanadJava2026"));
    }
}`,
          explanation: {
            ar: "بفضل التقييم القصير (`Short-Circuit`) في `Predicate.and`، إذا كانت القيمة `null` فلن تُستدعى الشروط التالية.",
            en: "Because `Predicate.and` short-circuits, `null` stops immediately before calling `.length()` or `.chars()`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة إعادة محاولة كسولة باستخدام Supplier",
          en: "Exercise 2: Lazy retry helper using Supplier",
        },
        prompt: {
          ar: "اكتب دالة عامة `retry(int maxAttempts, Supplier<T> action)` تُنفّذ `action` وتعيد النتيجة فور نجاحها، وإذا رمت `RuntimeException` تعيد المحاولة حتى `maxAttempts` ثم تعيد رمي آخر استثناء.",
          en: "Write a generic `retry(int maxAttempts, Supplier<T> action)` helper that executes `action`, retries on `RuntimeException` up to `maxAttempts`, and rethrows the last failure if all attempts fail.",
        },
        requirements: {
          ar: [
            "ارمِ `IllegalArgumentException` إذا كان `maxAttempts < 1`.",
            "استخدم `Supplier<T>` لتأجيل التنفيذ في كل محاولة.",
          ],
          en: [
            "Throw `IllegalArgumentException` if `maxAttempts < 1`.",
            "Use `Supplier<T>` so the action is evaluated lazily on each attempt.",
          ],
        },
        hint: {
          ar: "احتفظ بمتغير `RuntimeException lastError = null;` داخل حلقة `for`.",
          en: "Keep a `RuntimeException lastError = null;` variable inside the loop and throw it after exhaustion.",
        },
        solution: {
          language: "java",
          code: `import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Supplier;

public class RetryDemo {
    public static <T> T retry(int maxAttempts, Supplier<T> action) {
        if (maxAttempts < 1) {
            throw new IllegalArgumentException("maxAttempts must be >= 1");
        }
        RuntimeException last = null;
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return action.get();
            } catch (RuntimeException ex) {
                last = ex;
            }
        }
        throw last;
    }

    public static void main(String[] args) {
        AtomicInteger calls = new AtomicInteger();
        String result = retry(3, () -> {
            if (calls.incrementAndGet() < 3) {
                throw new IllegalStateException("Transient failure");
            }
            return "OK on attempt " + calls.get();
        });
        System.out.println(result);
    }
}`,
          explanation: {
            ar: "يوضح المثال استخدام `AtomicInteger` (وهو كائن `effectively final` حالته قابلة للتحديث بأمان) لعدّ المحاولات داخل اللامبدا.",
            en: "Uses an `effectively final` `AtomicInteger` to safely track attempts across retries inside the lambda.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `@FunctionalInterface` لحماية كل واجهة وظيفية مخصّصة من إضافة دوال مجردة عرضية.",
      "اختر الواجهة القياسية من `java.util.function` قبل التفكير في تعريف واجهة جديدة.",
      "مراجع الدوال `::` تجعل الشيفرة أوضح عند التفويض المباشر لدالة قائمة.",
      "ركّب السلوك المعقّد من دوال صغيرة باستخدام `andThen` و`compose` و`Predicate.and/or/negate`.",
    ],
    takeawaysEn: [
      "Guard custom functional interfaces with `@FunctionalInterface` so `javac` enforces the SAM contract.",
      "Reach for standard `java.util.function` types before inventing custom interfaces.",
      "Prefer method references (`::`) when a lambda only delegates directly to an existing method.",
      "Compose complex rules out of small pure functions using `andThen`, `compose`, and `Predicate` combinators.",
    ],
    glossary: [
      {
        term: "SAM (Single Abstract Method)",
        definition: {
          ar: "واجهة تحتوي على دالة مجردة وحيدة تمثّل هدف التعبير اللامبدي.",
          en: "An interface declaring exactly one abstract method, serving as the target type of a lambda.",
        },
      },
      {
        term: "Effectively Final",
        definition: {
          ar: "متغير محلي لم يُوسم بـ `final` لكنه لم يُعد إسناده بعد تهيئته، فيُسمح بالتقاطه في لامبدا.",
          en: "A local variable without the `final` keyword that is never reassigned, making it capturable by lambdas.",
        },
      },
      {
        term: "Method Reference",
        definition: {
          ar: "صيغة مختصرة باستخدام `::` للإشارة إلى دالة أو بنّاء قائم بدل كتابة لامبدا تفويضية.",
          en: "Shorthand `::` syntax referencing an existing method or constructor instead of a delegating lambda.",
        },
      },
      {
        term: "invokedynamic",
        definition: {
          ar: "تعليمة bytecode في JVM تتيح إنشاء وتخصيص كائنات اللامبدا بكفاءة وقت التشغيل.",
          en: "A JVM bytecode instruction used to bootstrap and optimize lambda creation dynamically at runtime.",
        },
      },
    ],
    code: `import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;

public class LambdasOverview {
    public static void main(String[] args) {
        Function<String, String> normalize = String::trim;
        Function<String, String> upper = String::toUpperCase;
        Function<String, String> pipeline = normalize.andThen(upper);

        Predicate<String> valid = s -> s.length() >= 4;

        List<String> topics = List.of("  java  ", "io", " lambdas ", "streams");
        topics.stream()
                .map(pipeline)
                .filter(valid)
                .forEach(System.out::println);
    }
}`,
    quiz: [
      {
        questionAr: "ما الغرض من التعليمة التوضيحية `@FunctionalInterface`؟",
        questionEn: "What is the purpose of the `@FunctionalInterface` annotation?",
        optionsAr: [
          "تحويل الدوال إلى دوال ثابتة تلقائيًا.",
          "التحقق وقت الترجمة من أن الواجهة تحتوي على دالة مجردة واحدة فقط.",
          "تمكين تشغيل الواجهة على خيط منفصل.",
          "إخفاء الدوال الافتراضية (`default`).",
        ],
        optionsEn: [
          "Automatically making all methods static.",
          "Ensuring at compile time that the interface declares exactly one abstract method.",
          "Running the interface on a background thread.",
          "Hiding default methods from callers.",
        ],
        answer: 1,
        explanationAr: "تضمن `@FunctionalInterface` إصدار خطأ ترجمة إذا أضيفت دالة مجردة ثانية إلى الواجهة عن طريق الخطأ.",
        explanationEn: "`@FunctionalInterface` causes a compile-time error if a second abstract method is accidentally added.",
      },
      {
        questionAr: "ما ناتج تنفيذ `f.compose(g).apply(3)` إذا كان `f = x -> x * 2` و`g = x -> x + 1`؟",
        questionEn: "What does `f.compose(g).apply(3)` return if `f = x -> x * 2` and `g = x -> x + 1`?",
        optionsAr: ["7", "8", "6", "9"],
        optionsEn: ["7", "8", "6", "9"],
        answer: 1,
        explanationAr: "`f.compose(g)` تنفّذ `g` أولًا (`3 + 1 = 4`) ثم تمرر النتيجة إلى `f` (`4 * 2 = 8`).",
        explanationEn: "`f.compose(g)` applies `g` first (`3 + 1 = 4`), then applies `f` (`4 * 2 = 8`).",
      },
      {
        questionAr: "أي واجهة قياسية في `java.util.function` تمثّل عملية تأخذ معاملًا واحدًا وتُعيد قيمة من نفس النوع؟",
        questionEn: "Which interface in `java.util.function` accepts one argument and returns a result of the same type?",
        optionsAr: ["Consumer<T>", "Supplier<T>", "UnaryOperator<T>", "Predicate<T>"],
        optionsEn: ["Consumer<T>", "Supplier<T>", "UnaryOperator<T>", "Predicate<T>"],
        answer: 2,
        explanationAr: "تمتد `UnaryOperator<T>` من `Function<T, T>` لتمثيل تحويلات من نفس النوع `T -> T`.",
        explanationEn: "`UnaryOperator<T>` extends `Function<T, T>` for same-type transformations.",
      },
      {
        questionAr: "لماذا يشترط Java أن يكون المتغير المحلي الملتقط داخل لامبدا `effectively final`؟",
        questionEn: "Why must a local variable captured by a lambda be `effectively final`?",
        optionsAr: [
          "لأن المترجم لا يدعم الأرقام الصحيحة داخل اللامبدا.",
          "لأن اللامبدا تلتقط نسخة من قيمة المتغير المحلي ولا تشارك إطار المكدس الخاص بالدالة الخارجية.",
          "لتحسين سرعة تلوين الشيفرة في المحرر.",
          "لأن الواجهات الوظيفية تمنع قراءة أي متغير.",
        ],
        optionsEn: [
          "Because compilers disallow integers inside lambdas.",
          "Because lambdas capture a copy of the local variable's value rather than sharing the enclosing stack frame.",
          "To speed up IDE syntax highlighting.",
          "Because functional interfaces forbid reading external values.",
        ],
        answer: 1,
        explanationAr: "قد تستمر اللامبدا في العمل بعد انتهاء الدالة الخارجية وزوال إطار المكدس، لذا تُنسخ القيمة ويُمنع تعديلها.",
        explanationEn: "A lambda may outlive the enclosing method's stack frame, so Java captures the value and forbids mutation to stay consistent.",
      },
    ],
  },
  {
    slug: "java-streams-api",
    titleAr: "واجهة التدفقات والتحليل التصريحي",
    titleEn: "The Streams API and Declarative Pipelines",
    summaryAr:
      "إتقان معالجة البيانات بأسلوب تصريحي في Java 21 باستخدام Streams API: التقييم الكسول (Lazy Evaluation)، والعمليات الوسيطة مقابل النهائية، و`map`/`flatMap`/`filter`/`sorted`/`distinct`، والمجمّعات (`Collectors.toList`/`toMap`/`groupingBy`/`partitioningBy`)، والتدفقات الأولية `IntStream`، ومزالق التدفقات المتوازية (`parallelStream`).",
    summaryEn:
      "Master declarative data processing in Java 21 with the Streams API: lazy evaluation, intermediate vs terminal operations, `map`/`flatMap`/`filter`/`sorted`/`distinct`, `Collectors` (`toList`, `toMap`, `groupingBy`, `partitioningBy`), primitive streams (`IntStream`), and parallel stream pitfalls.",
    duration: "85 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان التعبيرات اللامبدية والواجهات الوظيفية (`Predicate`، `Function`، `Consumer`).",
      "فهم إطار عمل المجموعات الأساسي (`List`، `Set`، `Map`).",
    ],
    prerequisitesEn: [
      "Comfort with lambda expressions and functional interfaces (`Predicate`, `Function`, `Consumer`).",
      "Familiarity with core collections (`List`, `Set`, `Map`).",
    ],
    objectivesAr: [
      "تمييز العمليات الوسيطة الكسولة (Intermediate) عن العمليات النهائية (Terminal) وتفسير التقييم الكسول.",
      "بناء خطوط معالجة واضحة باستخدام `filter` و`map` و`flatMap` و`distinct` و`sorted` و`toList`.",
      "تلخيص البيانات وتجميعها باستخدام `Collectors.toMap` و`groupingBy` و`partitioningBy` و`IntStream`.",
      "تجنب مزالق التدفقات المتوازية (`parallelStream`) مثل الحالة المشتركة وعمليات I/O الحاجزة.",
    ],
    objectivesEn: [
      "Distinguish lazy intermediate operations from eager terminal operations and trace lazy evaluation.",
      "Compose declarative pipelines with `filter`, `map`, `flatMap`, `distinct`, `sorted`, and `toList`.",
      "Summarize and group data using `Collectors.toMap`, `groupingBy`, `partitioningBy`, and `IntStream`.",
      "Recognize and avoid parallel stream pitfalls such as shared mutable state and blocking I/O.",
    ],
    explanationAr: [
      "توفّر **واجهة التدفقات (`java.util.stream`)** أسلوبًا تصريحيًا (Declarative) يعبّر عن **ماذا** تريد أن تحسب بدلًا من **كيف** تدير الفهارس والحلقات والمؤشرات. لا يُخزّن التدفق (`Stream`) البيانات في حد ذاته ولا يُعدّل المجموعة المصدرية، بل يمثّل خط أنابيب (Pipeline) يُستهلك مرة واحدة فقط.",
      "تعتمد التدفقات على **التقييم الكسول (Lazy Evaluation)**: لا تُنفَّذ أي عملية وسيطة (`filter`، `map`، `flatMap`، `sorted`، `distinct`) عند استدعائها، وإنما يُبنى وصف للمسار فقط. ولا يبدأ التنفيذ الفعلي إلا عند استدعاء **عملية نهائية** (`toList`، `collect`، `findFirst`، `count`، `reduce`).",
      "تتألق `Stream` في عمليات **التحويل والتجميع**: تُحوّل `flatMap` التراكيب المتداخلة (مثل قائمة من القوائم) إلى تدفق مسطّح واحد، بينما توفّر `Collectors` أدوات قوية لبناء الخرائط (`toMap`) وتجميع المجموعات (`groupingBy`) وتقسيمها إلى فرعين منطقيين (`partitioningBy`).",
      "لتحقيق أداء ممتاز مع الأعداد الأولية وتجنب تكلفة التغليف (Boxing/Unboxing)، وفّرت Java التدفقات الأولية `IntStream` و`LongStream` و`DoubleStream`. أما التدفقات المتوازية (`parallelStream`) فلا تُستخدم عشوائيًا، بل فقط للمعالجات الحسابية الكثيفة والخالية من الآثار الجانبية وعلى هياكل بيانات قابلة للتقسيم بكفاءة.",
    ],
    explanationEn: [
      "The **Streams API (`java.util.stream`)** enables a declarative style expressing *what* to compute rather than *how* to manage loops and indices. A `Stream` does not store elements or mutate its source collection; it represents a single-use computation pipeline.",
      "Streams rely on **lazy evaluation**: intermediate operations (`filter`, `map`, `flatMap`, `sorted`, `distinct`) do no work when called—they only record pipeline stages. Execution begins strictly when a **terminal operation** (`toList`, `collect`, `findFirst`, `count`, `reduce`) is invoked.",
      "Where streams truly shine is transformation and aggregation: `flatMap` flattens nested collections into a single stream, while `Collectors` provides expressive builders such as `toMap`, `groupingBy`, and `partitioningBy`.",
      "For numeric workloads, primitive streams (`IntStream`, `LongStream`, `DoubleStream`) eliminate boxing overhead. Conversely, `parallelStream()` is *not* a free speedup—reserve it for large, CPU-bound, stateless workloads backed by efficiently splittable sources.",
    ],
    sections: [
      {
        title: {
          ar: "التقييم الكسول: العمليات الوسيطة مقابل النهائية",
          en: "Lazy evaluation: intermediate vs terminal operations",
        },
        paragraphs: {
          ar: [
            "يمرّ كل عنصر في التدفق عموديًا عبر المراحل الوسيطة واحدةً تلو الأخرى (Fusion) بدل إنشاء قوائم وسيطة ضخمة في كل خطوة. لذلك إذا انتهى التدفق بعملية قاطعة (Short-Circuiting) مثل `findFirst()` أو `anyMatch()`، يتوقف عن فحص بقية العناصر فور إيجاد النتيجة المطلوبة.",
            "لاحظ أن إعادة استخدام نفس كائن `Stream` بعد تنفيذ عملية نهائية عليه يرمي `IllegalStateException`.",
          ],
          en: [
            "Elements flow vertically through fused intermediate stages instead of allocating a temporary list at every step. Consequently, short-circuiting terminal operations like `findFirst()` or `anyMatch()` stop pulling elements as soon as the answer is known.",
            "Reusing a `Stream` instance after a terminal operation has already run throws `IllegalStateException`.",
          ],
        },
        table: {
          title: {
            ar: "تصنيف أبرز عمليات التدفقات",
            en: "Classification of Common Stream Operations",
          },
          headers: {
            ar: ["النوع", "العمليات", "ملاحظة"],
            en: ["Category", "Operations", "Behavior"],
          },
          rows: [
            {
              cellsAr: ["وسيطة بلا حالة", "filter, map, flatMap, peek", "كسولة وتُدمج عموديًا"],
              cellsEn: ["Intermediate (stateless)", "filter, map, flatMap, peek", "Lazy, fused vertically"],
            },
            {
              cellsAr: ["وسيطة ذات حالة", "distinct, sorted, limit, skip", "قد تتطلب تخزين العناصر مؤقتًا"],
              cellsEn: ["Intermediate (stateful)", "distinct, sorted, limit, skip", "May buffer elements"],
            },
            {
              cellsAr: ["نهائية قاطعة", "findFirst, findAny, anyMatch, allMatch", "توقف المعالجة فور تحقق الشرط"],
              cellsEn: ["Terminal (short-circuit)", "findFirst, findAny, anyMatch, allMatch", "Stops early when decided"],
            },
            {
              cellsAr: ["نهائية تجميعية", "toList, collect, reduce, count, forEach", "تُطلق التنفيذ وتستهلك التدفق"],
              cellsEn: ["Terminal (consuming)", "toList, collect, reduce, count, forEach", "Triggers and closes stream"],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;
import java.util.Optional;

public class LazyStreamDemo {
    public static void main(String[] args) {
        List<String> courses = List.of("CSS", "HTML", "Java21", "JavaScript", "SQL");

        Optional<String> firstLong = courses.stream()
                .filter(c -> {
                    System.out.println("filter: " + c);
                    return c.length() > 4;
                })
                .map(c -> {
                    System.out.println("map: " + c);
                    return c.toUpperCase();
                })
                .findFirst();

        System.out.println("Result: " + firstLong.orElse("NONE"));
    }
}`,
          explanation: {
            ar: "يتوقف التدفق عند `Java21` مباشرةً بفضل `findFirst()` ولا يلمس `JavaScript` أو `SQL` أبدًا.",
            en: "Processing stops immediately after `Java21` matches thanks to `findFirst()`, never evaluating `JavaScript` or `SQL`.",
          },
          expectedOutput: `filter: CSS
filter: HTML
filter: Java21
map: Java21
Result: JAVA21`,
        },
      },
      {
        title: {
          ar: "تحويلات map وflatMap وsorted وdistinct",
          en: "Transforming with map, flatMap, sorted, and distinct",
        },
        paragraphs: {
          ar: [
            "تُحوّل `map` كل عنصر إلى عنصر واحد آخر (علاقة 1:1)، بينما تُحوّل `flatMap` كل عنصر إلى تدفق فرعي ثم تدمج كل التدفقات الفرعية في تدفق واحد مسطّح (علاقة 1:N). استخدم `Stream.toList()` المتاحة منذ Java 16 للحصول على قائمة غير قابلة للتعديل بإيجاز بدل `Collectors.toList()` عندما لا تحتاج لتعديل القائمة الناتجة.",
          ],
          en: [
            "`map` transforms each element into one element (1:1), whereas `flatMap` maps each element to a sub-stream and flattens all sub-streams into a single stream (1:N). Prefer `Stream.toList()` (available since Java 16) for a concise unmodifiable result when mutability is not required.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;

public class FlatMapDemo {
    record Enrollment(String student, List<String> tags) {}

    public static void main(String[] args) {
        List<Enrollment> enrollments = List.of(
                new Enrollment("Amina", List.of("java", "streams")),
                new Enrollment("Omar", List.of("generics", "java", "collections"))
        );

        List<String> uniqueTags = enrollments.stream()
                .flatMap(e -> e.tags().stream())
                .distinct()
                .sorted()
                .toList();

        System.out.println("Unique sorted tags: " + uniqueTags);
    }
}`,
          explanation: {
            ar: "تُسطّح `flatMap` قوائم الوسوم من كل تسجيل، ثم تزيل `distinct` التكرار وترتّبها `sorted` وتُنتج قائمة غير قابلة للتعديل عبر `toList()`.",
            en: "`flatMap` flattens every student's tag list, `distinct` deduplicates, `sorted` orders alphabetically, and `toList()` collects an unmodifiable list.",
          },
          expectedOutput: `Unique sorted tags: [collections, generics, java, streams]`,
        },
      },
      {
        title: {
          ar: "التجميع المتقدم عبر Collectors والتدفقات الأولية IntStream",
          en: "Advanced aggregation with Collectors and primitive IntStream",
        },
        paragraphs: {
          ar: [
            "توفر فئة `Collectors` مجمّعات قوية مثل `groupingBy` لتقسيم البيانات إلى خريطة حسب مفتاح معين، و`partitioningBy` لتقسيمها إلى فرعين (`true`/`false`)، و`toMap` التي تقبل دالة دمج (Merge Function) ثالثة لحل تعارض المفاتيح المكررة وتجنب `IllegalStateException`.",
            "أما العمليات الحسابية مثل `sum()` و`average()` و`summaryStatistics()` فتُنفَّذ بكفاءة قصوى عبر `IntStream` (أو `mapToInt`) دون إنشاء كائنات `Integer` مغلّفة.",
          ],
          en: [
            "`Collectors` supplies powerful aggregators: `groupingBy` buckets elements into a `Map` by classifier, `partitioningBy` splits into exactly two boolean buckets, and `toMap` accepts a third merge function to resolve duplicate keys without throwing `IllegalStateException`.",
            "Numeric aggregations such as `sum()`, `average()`, and `summaryStatistics()` run allocation-free via `IntStream` (`mapToInt`) instead of boxing every number into `Integer`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.IntSummaryStatistics;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class CollectorsDemo {
    record Student(String name, String track, int score) {}

    public static void main(String[] args) {
        List<Student> students = List.of(
                new Student("Amina", "Backend", 95),
                new Student("Omar", "Backend", 88),
                new Student("Layla", "Frontend", 92),
                new Student("Zayd", "Frontend", 74)
        );

        Map<String, List<String>> byTrack = students.stream()
                .collect(Collectors.groupingBy(
                        Student::track,
                        Collectors.mapping(Student::name, Collectors.toList())
                ));

        Map<Boolean, Long> passCounts = students.stream()
                .collect(Collectors.partitioningBy(s -> s.score() >= 85, Collectors.counting()));

        Map<String, Integer> bestPerTrack = students.stream()
                .collect(Collectors.toMap(Student::track, Student::score, Integer::max));

        IntSummaryStatistics stats = students.stream()
                .mapToInt(Student::score)
                .summaryStatistics();

        System.out.println("By track: " + byTrack);
        System.out.println("Pass >=85: " + passCounts);
        System.out.println("Best per track: " + bestPerTrack);
        System.out.println("Avg score: " + stats.getAverage());
    }
}`,
          explanation: {
            ar: "يوضح المثال `groupingBy` مع مجمّع فرعي، و`partitioningBy` للعدّ، و`toMap` مع دالة الدمج `Integer::max`، وحساب المتوسط عبر `IntStream`.",
            en: "Showcases `groupingBy` with a downstream collector, `partitioningBy` with counting, `toMap` with `Integer::max` conflict merging, and `IntSummaryStatistics`.",
          },
          expectedOutput: `By track: {Frontend=[Layla, Zayd], Backend=[Amina, Omar]}
Pass >=85: {false=1, true=3}
Best per track: {Frontend=92, Backend=95}
Avg score: 87.25`,
        },
      },
      {
        title: {
          ar: "مزالق التدفقات المتوازية (parallelStream) والأمان",
          en: "Parallel stream pitfalls and operational safety",
        },
        paragraphs: {
          ar: [
            "يستخدم `parallelStream()` مجمع الخيوط المشترك `ForkJoinPool.commonPool()` على مستوى JVM بأكملها. إذا شغّلت داخله عمليات I/O حاجزة (مثل استعلام قاعدة بيانات أو طلب HTTP)، فسيتعطّل المجمع المشترك ويؤثر على بقية أجزاء التطبيق. كما يؤدي التعديل على قائمة غير متزامنة مثل `ArrayList` داخل `forEach` متوازٍ إلى فقدان بيانات أو `ArrayIndexOutOfBoundsException`.",
            "احصر استخدام `parallelStream` في الحسابات النقية الكبيرة على مصفوفات أو `ArrayList` بعد قياس الأداء فعليًا (Benchmarking).",
          ],
          en: [
            "`parallelStream()` executes on the JVM-wide `ForkJoinPool.commonPool()`. Running blocking I/O (database calls, HTTP requests) inside a parallel stream starves that shared pool and degrades unrelated features. Likewise, mutating a non-thread-safe `ArrayList` inside parallel `forEach` corrupts data or throws `ArrayIndexOutOfBoundsException`.",
            "Reserve `parallelStream()` for large, pure, CPU-bound computations on splittable sources like arrays or `ArrayList`—and always benchmark before adopting it.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.stream.IntStream;

public class ParallelSafeDemo {
    public static void main(String[] args) {
        // اختزال نقي تجميعي بلا آثار جانبية
        long sumSquares = IntStream.rangeClosed(1, 1_000)
                .parallel()
                .mapToLong(n -> (long) n * n)
                .sum();

        System.out.println("Sum of squares (1..1000): " + sumSquares);
    }
}`,
          explanation: {
            ar: "المثال آمن تمامًا للتوازي لأنه يعتمد على نطاق رقمي قابل للتقسيم الفوري وعملية اختزال تجميعية خالية من الآثار الجانبية.",
            en: "This parallel pipeline is safe because it operates on an evenly splittable range with an associative, stateless reduction.",
          },
          expectedOutput: `Sum of squares (1..1000): 333833500`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "اعتبار أمني: استنزاف الموارد عبر التدفقات المتوازية والفرز غير المحدود",
            en: "Security note: Resource exhaustion via unbounded sorting and parallel pools",
          },
          body: {
            ar: "استدعاء `sorted()` أو `collect(toList())` على تدفق مبني من مدخلات مستخدم غير محدودة قد يستهلك ذاكرة JVM كاملة (`OutOfMemoryError`). كما أن تشغيل مهام خارجية حاجزة داخل `parallelStream()` يمكّن من استنزاف `ForkJoinPool.commonPool()` وتعطيل الخدمة. طبّق دائمًا حدودًا عليا (`limit`) وتحققًا من حجم المدخلات قبل المعالجة.",
            en: "Calling `sorted()` or `collect(toList())` on an unbounded user-driven stream can exhaust heap memory (`OutOfMemoryError`), and running blocking external work in `parallelStream()` starves `ForkJoinPool.commonPool()`. Always enforce explicit input bounds (`limit`) and keep parallel streams strictly CPU-bound.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رمي IllegalStateException عند تعارض المفاتيح في Collectors.toMap",
          en: "Duplicate-key IllegalStateException in Collectors.toMap",
        },
        body: {
          ar: "الصيغة الثنائية `Collectors.toMap(k, v)` تفشل فورًا إذا ظهر مفتاح مكرر. مرّر دالة دمج ثالثة مثل `(a, b) -> b` أو `Integer::sum` متى كان التكرار محتملًا.",
          en: "The two-argument `Collectors.toMap(k, v)` throws `IllegalStateException` on duplicate keys. Supply a merge function (e.g., `(a, b) -> b` or `Integer::sum`) whenever collisions are possible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة استخدام Stream بعد عملية نهائية",
          en: "Reusing a Stream after a terminal operation",
        },
        body: {
          ar: "التدفق كائن يُستهلك مرة واحدة فقط. إذا احتجت أكثر من عملية نهائية على نفس البيانات، احتفظ بالمجموعة المصدرية وأنشئ `collection.stream()` جديدًا لكل خط.",
          en: "Streams are single-use. If you need multiple terminal passes over the same data, keep the backing collection and open a fresh `stream()` each time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحليل المبيعات باستخدام groupingBy",
          en: "Exercise 1: Sales aggregation with groupingBy",
        },
        prompt: {
          ar: "لديك قائمة من السجلات `record Order(String category, double amount, boolean paid)`. احسب باستخدام Streams إجمالي المبالغ للمشتريات المدفوعة فقط مجمّعة حسب `category`.",
          en: "Given `record Order(String category, double amount, boolean paid)`, compute total revenue for paid orders grouped by `category` using Streams.",
        },
        requirements: {
          ar: [
            "صفِّ المشتريات المدفوعة فقط باستخدام `filter`.",
            "استخدم `Collectors.groupingBy` مع `Collectors.summingDouble`.",
          ],
          en: [
            "Filter strictly to paid orders.",
            "Use `Collectors.groupingBy` paired with `Collectors.summingDouble`.",
          ],
        },
        hint: {
          ar: "مرّر `Order::category` كمصنّف أول و`Collectors.summingDouble(Order::amount)` كمجمّع فرعي.",
          en: "Pass `Order::category` as the classifier and `Collectors.summingDouble(Order::amount)` as the downstream collector.",
        },
        solution: {
          language: "java",
          code: `import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class SalesSummary {
    record Order(String category, double amount, boolean paid) {}

    public static void main(String[] args) {
        List<Order> orders = List.of(
                new Order("Books", 35.0, true),
                new Order("Books", 20.0, false),
                new Order("Courses", 90.0, true),
                new Order("Books", 15.0, true),
                new Order("Courses", 60.0, true)
        );

        Map<String, Double> revenueByCategory = orders.stream()
                .filter(Order::paid)
                .collect(Collectors.groupingBy(
                        Order::category,
                        Collectors.summingDouble(Order::amount)
                ));

        System.out.println(revenueByCategory);
    }
}`,
          explanation: {
            ar: "يُنفّذ الحل التصفية والتجميع في مرور واحد واضح دون أي خرائط أو حلقات مؤقتة.",
            en: "Performs filtering and grouped summation cleanly in a single declarative pass.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: استخراج أعلى 3 درجات فريدة باستخدام IntStream",
          en: "Exercise 2: Top 3 unique scores with streams",
        },
        prompt: {
          ar: "اكتب دالة تستقبل `List<Integer>` وتعيد أعلى 3 درجات فريدة مرتّبة تنازليًا باستخدام Streams.",
          en: "Write a method taking a `List<Integer>` and returning the top 3 distinct scores sorted descending using Streams.",
        },
        requirements: {
          ar: [
            "استخدم `distinct()` و`sorted(Comparator.reverseOrder())` و`limit(3)`.",
            "أعد قائمة غير قابلة للتعديل عبر `toList()`.",
          ],
          en: [
            "Use `distinct()`, `sorted(Comparator.reverseOrder())`, and `limit(3)`.",
            "Return an unmodifiable list via `toList()`.",
          ],
        },
        hint: {
          ar: "تأكد من إزالة التكرار قبل `limit(3)` حتى لا تحتل الدرجة المكررة أكثر من مركز.",
          en: "Place `distinct()` before `limit(3)` so duplicates do not consume top-3 slots.",
        },
        solution: {
          language: "java",
          code: `import java.util.Comparator;
import java.util.List;

public class TopScores {
    public static List<Integer> topThree(List<Integer> scores) {
        return scores.stream()
                .distinct()
                .sorted(Comparator.reverseOrder())
                .limit(3)
                .toList();
    }

    public static void main(String[] args) {
        System.out.println(topThree(List.of(70, 95, 95, 88, 60, 92, 88)));
    }
}`,
          explanation: {
            ar: "يزيل `distinct()` التكرارات أولًا، ثم يرتّب القيم تنازليًا ويقتطع أعلى ثلاث درجات في قائمة غير قابلة للتعديل.",
            en: "`distinct()` deduplicates first, then reverse sorting and `limit(3)` emit the top three unique scores as an unmodifiable list.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التدفقات لا تُعدّل المجموعة المصدرية ولا تعمل إلا عند استدعاء عملية نهائية.",
      "استخدم `flatMap` لتسطيح الهياكل المتداخلة، و`toList()` لقائمة غير قابلة للتعديل بإيجاز.",
      "اعتمد `IntStream` و`mapToInt` للحسابات الرقمية لتجنب تكلفة التغليف (Boxing).",
      "لا تستخدم `parallelStream` مع عمليات I/O أو حالة مشتركة قابلة للتعديل.",
    ],
    takeawaysEn: [
      "Streams never mutate their source collection and execute lazily only on a terminal operation.",
      "Use `flatMap` to flatten nested structures and `toList()` for concise unmodifiable results.",
      "Prefer `IntStream` / `mapToInt` for numeric pipelines to avoid boxing overhead.",
      "Never run blocking I/O or mutate shared state inside `parallelStream()`.",
    ],
    glossary: [
      {
        term: "Lazy Evaluation",
        definition: {
          ar: "تأجيل تنفيذ العمليات الوسيطة في التدفق حتى استدعاء عملية نهائية.",
          en: "Deferring execution of intermediate stream stages until a terminal operation triggers the pipeline.",
        },
      },
      {
        term: "flatMap",
        definition: {
          ar: "عملية وسيطة تحوّل كل عنصر إلى تدفق فرعي وتدمج جميع التدفقات الفرعية في تدفق واحد.",
          en: "An intermediate operation that maps each element to a stream and flattens the resulting streams into one.",
        },
      },
      {
        term: "Collector",
        definition: {
          ar: "وصف قابل لإعادة الاستخدام لكيفية تجميع عناصر التدفق في بنية مثل `List` أو `Map` أو إحصائية.",
          en: "A reusable reduction specification describing how to accumulate stream elements into a container or summary.",
        },
      },
      {
        term: "Short-Circuiting",
        definition: {
          ar: "عملية تتوقف عن استهلاك بقية التدفق فور حسم النتيجة (مثل `findFirst` أو `anyMatch`).",
          en: "An operation that terminates pipeline evaluation early once the result is determined (e.g., `findFirst`, `anyMatch`).",
        },
      },
    ],
    code: `import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class StreamsOverview {
    record Course(String code, String track, int credits) {}

    public static void main(String[] args) {
        List<Course> courses = List.of(
                new Course("CS201", "Core", 4),
                new Course("CS210", "Core", 3),
                new Course("SEC301", "Security", 3),
                new Course("WEB205", "Web", 4)
        );

        Map<String, Integer> creditsByTrack = courses.stream()
                .collect(Collectors.groupingBy(
                        Course::track,
                        Collectors.summingInt(Course::credits)
                ));

        List<String> fourCreditCodes = courses.stream()
                .filter(c -> c.credits() == 4)
                .map(Course::code)
                .sorted()
                .toList();

        System.out.println("Credits by track: " + creditsByTrack);
        System.out.println("4-credit courses: " + fourCreditCodes);
    }
}`,
    quiz: [
      {
        questionAr: "متى يبدأ التنفيذ الفعلي للعمليات الوسيطة مثل `filter` و`map` في Java Stream؟",
        questionEn: "When do intermediate operations like `filter` and `map` actually execute?",
        optionsAr: [
          "فور استدعاء `filter(...)`.",
          "فقط عند استدعاء عملية نهائية (Terminal Operation) مثل `toList()` أو `count()`.",
          "عند انتهاء الدالة `main`.",
          "تعمل دائمًا في خلفية JVM فور إنشاء القائمة.",
        ],
        optionsEn: [
          "Immediately when `filter(...)` is called.",
          "Only when a terminal operation like `toList()` or `count()` is invoked.",
          "When `main` returns.",
          "Automatically in a background thread upon list creation.",
        ],
        answer: 1,
        explanationAr: "تعتمد التدفقات على التقييم الكسول؛ لا تُعالج العناصر إلا بعد استدعاء عملية نهائية.",
        explanationEn: "Streams are lazy: no elements are processed until a terminal operation triggers the pipeline.",
      },
      {
        questionAr: "أي عملية تُستخدم لتحويل `List<List<String>>` إلى تدفق واحد `Stream<String>`؟",
        questionEn: "Which operation converts a `List<List<String>>` into a single flattened `Stream<String>`?",
        optionsAr: ["map", "flatMap", "filter", "partitioningBy"],
        optionsEn: ["map", "flatMap", "filter", "partitioningBy"],
        answer: 1,
        explanationAr: "تقوم `flatMap` بتسطيح التدفقات الفرعية الناتجة عن كل عنصر في تدفق واحد متسلسل.",
        explanationEn: "`flatMap` flattens each inner stream into a single combined stream.",
      },
      {
        questionAr: "ما الذي يحدث عند استدعاء `Collectors.toMap(k, v)` مع وجود مفتاحين متكررين؟",
        questionEn: "What happens when two-argument `Collectors.toMap(k, v)` encounters duplicate keys?",
        optionsAr: [
          "يستبدل القيمة القديمة بالجديدة تلقائيًا.",
          "يتجاهل العنصر الثاني بصمت.",
          "يرمي `IllegalStateException` ما لم تمرَّر دالة دمج ثالثة.",
          "يدمج القيمتين في `List` تلقائيًا.",
        ],
        optionsEn: [
          "It silently overwrites the old value.",
          "It silently ignores the second entry.",
          "It throws `IllegalStateException` unless a merge function is provided.",
          "It wraps both values in a `List`.",
        ],
        answer: 2,
        explanationAr: "الصيغة الثنائية من `toMap` لا تفترض سياسة لحل التعارض، لذلك ترمي `IllegalStateException` عند التكرار.",
        explanationEn: "Without an explicit merge function, `toMap` refuses to guess how to resolve duplicate keys and throws `IllegalStateException`.",
      },
      {
        questionAr: "لماذا يُعدّ تنفيذ طلبات HTTP حاجزة داخل `parallelStream()` ممارسة خطيرة؟",
        questionEn: "Why is running blocking HTTP calls inside `parallelStream()` dangerous?",
        optionsAr: [
          "لأن `parallelStream` تمنع إنشاء كائنات `String`.",
          "لأنها تشغل وتستنزف مجمع `ForkJoinPool.commonPool()` المشترك على مستوى JVM.",
          "لأنها تحذف عناصر القائمة الأصلية.",
          "لأن Java لا تدعم الشبكات مع التدفقات.",
        ],
        optionsEn: [
          "Because `parallelStream` forbids creating `String` objects.",
          "Because it starves the JVM-wide `ForkJoinPool.commonPool()` shared by other parallel tasks.",
          "Because it mutates and deletes items from the source list.",
          "Because Java forbids networking classes inside lambdas.",
        ],
        answer: 1,
        explanationAr: "تتشارك جميع التدفقات المتوازية في نفس `commonPool`، لذا تؤدي عمليات I/O الحاجزة إلى تعطيل بقية المهام المتوازية في التطبيق.",
        explanationEn: "All parallel streams share `commonPool()`; blocking I/O ties up those worker threads and starves the entire JVM.",
      },
    ],
  },
];
