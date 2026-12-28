import type { CourseLesson } from "@/data/course-types";

export const djangoUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "django-advanced-orm-relations-performance",
    titleAr:
      "ORM المتقدم: العلاقات والتجميع والتعليق وأداء الاستعلامات ومشكلة `N+1`",
    titleEn:
      "Advanced ORM: relations, aggregation, annotation, and N+1 performance",
    summaryAr:
      "من استعلامات الوحدة الأولى إلى `ORM` احترافي في Django 5.x: عبور العلاقات (`Relationship Lookups`) بعلامة الشرطتين `__` والعلاقات العكسية، كائنات `Q` و`F` للشروط المركبة والمقارنات والتحديثات الذرية، التجميع (`Aggregation`) بـ`aggregate` والتعليق (`Annotation`) بـ`annotate` مع `Count` و`Avg` و`Sum` وترشيح المجموعات، مشكلة `N+1` الشهيرة وتشخيصها وعلاجها بـ`select_related` للعلاقات الأمامية و`prefetch_related` للعكسية والكثيرة، وقياس الاستعلامات بـ`connection.queries` و`assertNumQueries` قبل أي تحسين.",
    summaryEn:
      "From Unit 1 queries to professional ORM in Django 5.x: traversing relations with double-underscore lookups and reverse relations; `Q` and `F` objects for compound conditions, comparisons, and atomic updates; aggregation with `aggregate` and annotation with `annotate` using `Count`, `Avg`, and `Sum` plus group filtering; the famous N+1 problem, diagnosing it and curing it with `select_related` for forward relations and `prefetch_related` for reverse and many-to-many ones; and measuring queries with `connection.queries` and `assertNumQueries` before optimizing anything.",
    duration: "120 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/db/queries/",
    prerequisitesAr: [
      "نماذج الوحدة الأولى وعلاقاتها: `ForeignKey` و`ManyToManyField` و`OneToOneField` والهجرات.",
      "استعلامات `filter` و`exclude` و`order_by` و`get_object_or_404` من درس `ORM` الأساسي.",
      "فهم أن كل استعلام قاعدة بيانات رحلة شبكية مكلفة نسبيًا، وأن عدد الاستعلامات يهم كسرعتها.",
    ],
    prerequisitesEn: [
      "Unit 1 models and relations: `ForeignKey`, `ManyToManyField`, `OneToOneField`, and migrations.",
      "`filter`, `exclude`, `order_by`, and `get_object_or_404` from the basic ORM lesson.",
      "Understanding that each database query is a relatively costly network round trip, and query count matters as much as query speed.",
    ],
    objectivesAr: [
      "عبور العلاقات أماميًا وعكسيًا ببحث الشرطتين `__` وبناء شروط عبر جداول مرتبطة دون `SQL` يدوي.",
      "استخدام `Q` للشروط المركبة بـ`OR` والنفي، و`F` لمقارنة الحقول والتحديثات الذرية بلا سباقات.",
      "حساب إحصاءات بـ`aggregate` وتعليق كل كائن بقيم محسوبة بـ`annotate` مع ترشيح وترتيب بها.",
      "تشخيص مشكلة `N+1` بعدّ الاستعلامات وعلاجها بـ`select_related` و`prefetch_related` في موضع كل منهما.",
      "قياس الأداء قبل التحسين وبعده بأدوات Django واختبارات `assertNumQueries` تمنع التراجع.",
    ],
    objectivesEn: [
      "Traverse relations forward and reverse with double-underscore lookups, building conditions across related tables without hand-written SQL.",
      "Use `Q` for compound OR/negated conditions and `F` for field comparisons and race-free atomic updates.",
      "Compute statistics with `aggregate` and annotate each object with computed values via `annotate`, filtering and ordering by them.",
      "Diagnose the N+1 problem by counting queries and cure it with `select_related` and `prefetch_related` each in its place.",
      "Measure performance before and after optimizing with Django tools and `assertNumQueries` tests preventing regressions.",
    ],
    explanationAr: [
      'قوة `ORM` الحقيقية تظهر عند عبور العلاقات: علامة الشرطتين السفليتين `__` تعبر من نموذج إلى مرتبطه في شرط واحد، فـ`Course.objects.filter(instructor__username="layla")` يولّد ربطًا (`JOIN`) بين جدولي الدورات والمستخدمين دون أن تكتب `SQL`، وتتسلسل العلامة عبر علاقات متعددة مثل `enrollments__student__email__endswith="@sanad.example"`. والاتجاه العكسي يعمل بالاسم نفسه: من المستخدم إلى دوراته عبر `related_name` أو الاسم الافتراضي `course_set`، وفي الشروط باسم النموذج الصغير. تنبيه دقيق: الترشيح عبر علاقة كثير-لكثير أو عكسية قد يكرر الكائن نفسه في النتائج إن طابقت عدة صفوف مرتبطة الشرط، وعلاج التكرار `distinct()` حين يكون غير مقصود. وكل هذا يبقى كسولًا (`Lazy`): بناء الاستعلام لا ينفّذه، والتنفيذ عند التكرار أو التقييم، ما يتيح تركيب الشروط تدريجيًا في دوال مساعدة نظيفة.',
      'حين لا تكفي وسائط `filter` المتزامنة بشرط `AND` ضمني، تأتي **كائنات `Q`**: `Q(title__icontains=q) | Q(description__icontains=q)` لشرط `OR`، و`~Q(...)` للنفي، وتركيبها بأقواس صريحة يبني منطقًا معقدًا مقروءًا، مع مزجها بوسائط عادية في الاستدعاء نفسه. و**كائنات `F`** تشير إلى قيمة حقل في قاعدة البيانات نفسها: مقارنة حقلين `filter(enrolled_count__gte=F("capacity"))` للدورات الممتلئة، وتحديث ذري `update(views=F("views") + 1)` يزيد العداد داخل قاعدة البيانات بلا قراءة وتعديل وحفظ في Python، فيختفي سباق التزامن (`Race Condition`) الذي يفقد زيادات حين يقرأ طلبان القيمة نفسها ويكتبانها. قاعدة عامة: ما تستطيع قاعدة البيانات حسابه أو مقارنته، لا تجلبه إلى Python لتحسبه بنفسك.',
      '**التجميع (`Aggregation`)** و**التعليق (`Annotation`)** وجهان لحساب قاعدة البيانات: `aggregate` يطوي مجموعة كاملة إلى قاموس قيم واحدة مثل متوسط الأسعار وعدد الدورات المنشورة، بينما `annotate` يلصق قيمة محسوبة بكل كائن في النتيجة مثل عدد طلاب كل دورة `annotate(student_count=Count("enrollments"))`، فتصبح القيمة قابلة للترشيح والترتيب في الاستعلام نفسه: الدورات ذات أكثر من مئة طالب مرتبة تنازليًا بالشعبية، في استعلام واحد بدل حلقة Python تستعلم لكل دورة. دوال التجميع `Count` و`Sum` و`Avg` و`Max` و`Min` تقبل `filter=Q(...)` لحساب مشروط مثل عدد التسجيلات المكتملة فقط، و`distinct=True` داخل `Count` عند عدّ عبر علاقات متعددة تكرر الصفوف. هذا هو الفرق بين كود يطلب البيانات وكود يطلب الإجابات.',
      "أشهر مرض أداء في تطبيقات Django هو **مشكلة `N+1`**: استعلام واحد يجلب قائمة دورات، ثم كل دورة تستعلم عن مدرّسها عند عرضه في القالب، فتصبح مئة دورة مئة استعلام وواحدًا، وتتدهور الصفحة خطيًا مع نمو البيانات بينما بدت سريعة في التطوير ببيانات قليلة. العلاج بحسب اتجاه العلاقة: **`select_related`** للعلاقات الأمامية (`ForeignKey` و`OneToOne`) يجلب المرتبط بربط `JOIN` في الاستعلام نفسه، و**`prefetch_related`** للعلاقات العكسية والكثير-لكثير يجلب المرتبطات باستعلام إضافي واحد لكل علاقة ثم يوزّعها في الذاكرة. وكلاهما يقبل تخصيصًا عبر `Prefetch` باستعلام مرشّح أو مرتب. المنهج الصحيح قياس قبل علاج: عدّ الاستعلامات بـ`connection.queries` في وضع التطوير أو `assertNumQueries` في الاختبارات، وحدد موضع الانفجار، ثم طبّق العلاج المناسب وقس ثانية؛ فالتحسين بالتخمين يضيف تعقيدًا بلا دليل، واختبار عدد استعلامات يحرس الصفحة من تراجع مستقبلي صامت.",
    ],
    explanationEn: [
      'The ORM\'s real power shows when traversing relations: the double underscore `__` crosses from a model to its relative in one condition, so `Course.objects.filter(instructor__username="layla")` generates a JOIN between the courses and users tables without you writing SQL, and it chains across multiple relations like `enrollments__student__email__endswith="@sanad.example"`. The reverse direction works by name too: from a user to their courses via `related_name` or the default `course_set`, and in conditions by the lowercase model name. A precise warning: filtering across many-to-many or reverse relations can duplicate the same object in results when several related rows match, and `distinct()` is the cure when duplication is unintended. All of this stays lazy: building a query does not execute it; execution happens on iteration or evaluation, letting you compose conditions gradually in clean helper functions.',
      'When `filter` keyword arguments with implicit AND are not enough, **`Q` objects** arrive: `Q(title__icontains=q) | Q(description__icontains=q)` for OR, `~Q(...)` for negation, composed with explicit parentheses into readable complex logic, mixable with plain arguments in the same call. **`F` objects** reference a field\'s value inside the database itself: comparing two fields with `filter(enrolled_count__gte=F("capacity"))` for full courses, and atomic updates with `update(views=F("views") + 1)` incrementing the counter inside the database without read-modify-save in Python, eliminating the race condition that loses increments when two requests read the same value and both write it back. The general rule: what the database can compute or compare, do not fetch into Python to compute yourself.',
      '**Aggregation** and **annotation** are two faces of database computation: `aggregate` folds a whole set into a dictionary of single values such as average price and published-course count, while `annotate` attaches a computed value to each object in the result, such as each course\'s student count via `annotate(student_count=Count("enrollments"))`, making that value filterable and orderable in the same query: courses with over a hundred students ordered by popularity descending, in one query instead of a Python loop querying per course. The aggregate functions `Count`, `Sum`, `Avg`, `Max`, and `Min` accept `filter=Q(...)` for conditional computation such as counting only completed enrollments, and `distinct=True` inside `Count` when counting across multiple relations that duplicate rows. This is the difference between code that fetches data and code that fetches answers.',
      "The most famous performance disease in Django applications is the **N+1 problem**: one query fetches a course list, then each course queries its instructor when rendered in the template, so a hundred courses become a hundred and one queries, and the page degrades linearly as data grows while looking fast in development with little data. The cure depends on relation direction: **`select_related`** for forward relations (`ForeignKey` and `OneToOne`) fetches the relative with a JOIN in the same query, and **`prefetch_related`** for reverse and many-to-many relations fetches relatives in one extra query per relation, distributing them in memory. Both accept customization via `Prefetch` with a filtered or ordered queryset. The correct method is measuring before curing: count queries with `connection.queries` in development or `assertNumQueries` in tests, locate the explosion, apply the fitting cure, and measure again; optimizing by guessing adds complexity without evidence, and a query-count test guards the page against silent future regression.",
    ],
    sections: [
      {
        title: {
          ar: "عبور العلاقات وكائنات `Q` و`F`",
          en: "Traversing relations and Q/F objects",
        },
        paragraphs: {
          ar: [
            "بحث الشرطتين يحوّل أسئلة منتج حقيقية إلى استعلامات مقروءة: دورات مدرّس بعينه، طلاب مسجلون في دورات منشورة، دورات بلا أي تسجيل عبر `enrollments__isnull=True`. لاحظ أن الشرط عبر علاقة عكسية يطابق الكائن إن وجد صف مرتبط واحد على الأقل يحققه، وأن نفي شرط عبر علاقة (`exclude`) له دلالة دقيقة قد تفاجئ: `exclude(enrollments__student=user)` يعني دورات لا يوجد فيها تسجيل لهذا الطالب، وهو غالبًا ما تريده، بينما نفي داخل `Q` مركبة قد يختلف؛ اختبر استعلامات النفي عبر العلاقات ببيانات حقيقية الشكل دائمًا.",
            "كائنات `Q` تبني بحثًا حقيقيًا: كلمة في العنوان أو الوصف، مع استبعاد المسودات، وترتيب بالأحدث. وكائنات `F` تحل مشكلتين صامتتين: مقارنة حقلين دون جلب البيانات، وتحديث عدادات دون سباقات. تذكّر أن تحديث `F` على كائن مفرد يترك قيمة الحقل في الذاكرة قديمة بعد الحفظ، فاستدعِ `refresh_from_db()` إن احتجت القيمة الجديدة فورًا، أو استخدم `update()` على مجموعة الاستعلام حين لا تحتاج الكائنات أصلًا فهو أسرع بلا إنشاء كائنات Python.",
          ],
          en: [
            "Double-underscore lookups turn real product questions into readable queries: a specific instructor's courses, students enrolled in published courses, courses with no enrollments via `enrollments__isnull=True`. Note that a condition across a reverse relation matches the object if at least one related row satisfies it, and negating across a relation (`exclude`) has precise semantics that can surprise: `exclude(enrollments__student=user)` means courses with no enrollment by this student—usually what you want—while negation inside compound `Q` can differ; always test negated cross-relation queries with realistically shaped data.",
            "`Q` objects build real search: a word in title or description, drafts excluded, ordered by newest. `F` objects solve two silent problems: comparing fields without fetching data, and updating counters without races. Remember that an `F` update on a single object leaves the in-memory field value stale after saving, so call `refresh_from_db()` if you need the new value immediately, or use `update()` on the queryset when you do not need the objects at all—it is faster with no Python objects created.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/queries.py - relation traversal, Q logic, F atomics
from django.db.models import F, Q

from .models import Course

# Forward traversal: JOIN generated for you, no hand-written SQL.
laylas = Course.objects.filter(instructor__username="layla")

# Reverse traversal: courses having at least one enrollment by this user.
mine = Course.objects.filter(enrollments__student__username="omar")

# Courses with zero enrollments (reverse relation is empty).
empty = Course.objects.filter(enrollments__isnull=True)

# Q objects: OR + negation, mixed with plain AND arguments.
def search_courses(term: str):
    return (
        Course.objects.filter(is_published=True)
        .filter(Q(title__icontains=term) | Q(description__icontains=term))
        .exclude(Q(title__istartswith="draft") | Q(instructor__is_active=False))
        .distinct()  # cross-relation matches can duplicate rows
        .order_by("-created_at")
    )

# F objects: compare two fields inside the database...
full_courses = Course.objects.filter(enrolled_count__gte=F("capacity"))

# ...and increment atomically: no read-modify-save race in Python.
Course.objects.filter(pk=5).update(views=F("views") + 1)`,
          explanation: {
            ar: "أسئلة منتج عبر جداول مرتبطة ومنطق مركب وتحديث ذري، كلها في استعلامات مقروءة تولّد `SQL` صحيحًا عنك.",
            en: "Product questions across related tables, compound logic, and atomic updates, all in readable queries generating correct SQL for you.",
          },
          expectedOutput: `>>> search_courses("django").count()
3
>>> [c.title for c in empty]
['Legacy PHP Basics']
>>> full_courses.values_list("title", flat=True)
<QuerySet ['Django Foundations']>
>>> Course.objects.get(pk=5).views  # incremented in the database
128`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التكرار الصامت عند الترشيح عبر العلاقات",
            en: "Warning: silent duplication when filtering across relations",
          },
          body: {
            ar: "دورة لها خمسة تسجيلات مطابقة لشرطك قد تظهر خمس مرات في النتائج لأن الربط ينتج صفًا لكل تطابق. إن رأيت عناصر مكررة في قائمة، فالسبب غالبًا ترشيح عبر علاقة عكسية أو كثيرة، والعلاج `distinct()` مع فهم سببه لا إضافته عشوائيًا في كل مكان.",
            en: "A course with five enrollments matching your condition can appear five times in results because the JOIN produces a row per match. If you see duplicated items in a list, the cause is usually filtering across a reverse or many relation, and the cure is `distinct()` with understanding, not sprinkling it everywhere.",
          },
        },
      },
      {
        title: {
          ar: "التجميع والتعليق: اطلب الإجابات لا البيانات",
          en: "Aggregation and annotation: fetch answers, not data",
        },
        paragraphs: {
          ar: [
            "لوحة إحصاءات تعرض عدد الدورات المنشورة ومتوسط أسعارها وعدد طلاب كل دورة وأشهر خمس دورات: بالحلقات اليدوية عشرات الاستعلامات، وبالتجميع والتعليق استعلامان. `aggregate` يطوي المجموعة كلها إلى قاموس واحد، و`annotate` يلصق بكل دورة عدد طلابها ومتوسط تقييمها في الاستعلام نفسه، ثم يرشّح ويرتّب بالقيم المحسوبة ذاتها. لاحظ `filter=Q(...)` داخل `Count` لحساب التسجيلات المكتملة فقط، و`distinct=True` حين يجمع التعليق عدّين عبر علاقتين مختلفتين فيتضاعف العدّ بضرب الصفوف إن نسيته.",
            "قاعدة ذهنية: كل مرة تكتب حلقة Python تستعلم داخلها عن عدد أو مجموع لكل كائن، توقف واسأل عن `annotate`. وكل مرة تجلب قائمة كاملة لتجمعها في Python، اسأل عن `aggregate`. قاعدة البيانات مصممة للحساب على مجموعات بفهارسها وخطط تنفيذها؛ جلب الصفوف إلى Python لحساب ما تستطيعه هي إهدار شبكة وذاكرة وزمن، ويتدهور مع نمو البيانات بينما يبقى استعلام التجميع ثابت الكلفة تقريبًا.",
          ],
          en: [
            "A stats dashboard showing published-course count, average price, students per course, and the five most popular courses: dozens of queries with manual loops, two with aggregation and annotation. `aggregate` folds the whole set into one dictionary, and `annotate` attaches each course's student count and average rating in the same query, then filters and orders by those computed values themselves. Note `filter=Q(...)` inside `Count` to count only completed enrollments, and `distinct=True` when an annotation combines counts across two different relations, where row multiplication inflates counts if forgotten.",
            "A mental rule: every time you write a Python loop querying a count or sum per object, stop and ask about `annotate`. Every time you fetch a whole list to total it in Python, ask about `aggregate`. The database is built for set computation with its indexes and execution plans; hauling rows into Python to compute what it can is wasted network, memory, and time, degrading as data grows while an aggregate query stays roughly constant-cost.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/stats.py - aggregation & annotation: answers in 2 queries
from django.db.models import Avg, Count, Q, Sum

from .models import Course

# aggregate: fold the whole set into one dict of single values.
summary = Course.objects.filter(is_published=True).aggregate(
    total_courses=Count("id"),
    avg_price=Avg("price"),
    total_views=Sum("views"),
)
# {'total_courses': 42, 'avg_price': Decimal('199.50'), 'total_views': 98123}

# annotate: attach computed values to EACH course, then filter/order by them.
popular = (
    Course.objects.filter(is_published=True)
    .annotate(
        student_count=Count("enrollments", distinct=True),
        completed_count=Count(
            "enrollments",
            filter=Q(enrollments__completed=True),
            distinct=True,
        ),
        avg_rating=Avg("reviews__rating"),
    )
    .filter(student_count__gte=100)
    .order_by("-student_count")[:5]
)

for course in popular:  # values already computed: zero extra queries
    print(course.title, course.student_count, course.avg_rating)

# The anti-pattern this replaces:
#   for course in Course.objects.all():
#       n = course.enrollments.count()   # one query PER course -> N+1`,
          explanation: {
            ar: "إحصاءات لوحة كاملة باستعلامين؛ لاحظ العدّ المشروط بـ`filter=Q` وحماية `distinct` من تضاعف الصفوف عبر علاقتين.",
            en: "A full dashboard's statistics in two queries; note conditional counting via `filter=Q` and `distinct` guarding against row multiplication across two relations.",
          },
          expectedOutput: `>>> summary
{'total_courses': 42, 'avg_price': Decimal('199.50'), 'total_views': 98123}
>>> [(c.title, c.student_count) for c in popular]
[('Django Foundations', 512), ('Python Basics', 430),
 ('Node.js APIs', 287), ('Vue Essentials', 154), ('Next.js Pro', 121)]`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رتّب ورشّح بالقيمة المعلّقة في الاستعلام نفسه",
            en: "Tip: order and filter by the annotated value in the same query",
          },
          body: {
            ar: "قيمة `annotate` ليست للعرض فقط؛ الترشيح والترتيب بها داخل قاعدة البيانات يعني أن الترقيم والحدّ (`[:5]`) يعملان على النتيجة الصحيحة، بينما الترتيب في Python بعد الجلب يجلب كل شيء ثم يرمي معظمه.",
            en: "An annotated value is not display-only; filtering and ordering by it inside the database means pagination and slicing (`[:5]`) work on the correct result, while sorting in Python after fetching hauls everything then discards most of it.",
          },
        },
      },
      {
        title: {
          ar: "مشكلة `N+1`: التشخيص والعلاج والحراسة بالاختبارات",
          en: "The N+1 problem: diagnosis, cure, and test guardrails",
        },
        paragraphs: {
          ar: [
            'تشخيص `N+1` يبدأ بعدّ الاستعلامات لا بالتخمين: في التطوير، `len(connection.queries)` قبل تنفيذ عرض وبعده يكشف الانفجار، وحزمة `django-debug-toolbar` تعرض كل استعلام وتكراره بصريًا. النمط المريض معروف: قائمة كائنات، وداخل الحلقة أو القالب وصول لعلاقة كل كائن — مدرّس الدورة، دروسها، عدد طلابها — فينطلق استعلام لكل كائن. العلاج بحسب الاتجاه: `select_related("instructor")` يربط المدرّس في استعلام القائمة نفسه لأنه علاقة أمامية، و`prefetch_related("lessons")` يجلب دروس كل الدورات باستعلام إضافي واحد يوزّعها على أصحابها لأنها علاقة عكسية، ويمكن تخصيص الجلب المسبق بـ`Prefetch` مرشّحًا أو مرتبًا أو حتى معلّقًا بقيم محسوبة.',
            "بعد العلاج قس ثانية وتأكد أن العدد صار ثابتًا لا ينمو مع حجم القائمة، ثم احرسه باختبار `assertNumQueries` يفشل إن عاد الانفجار بتعديل مستقبلي بريء في قالب أو عرض. وتذكّر حدود العلاج: `select_related` على علاقة كثيرة لا معنى له وسيتجاهله Django أو يرفضه بحسب الاتجاه، والجلب المسبق لعلاقة لن تستخدمها إهدار، وجلب أعمدة لا تحتاجها يعالجه `only()` و`defer()` بحذر شديد لأنهما قد يولّدان استعلامات كسولة لاحقة. الأداء هندسة قياس لا طقوس: قس، عالج السبب، قس، احرس باختبار.",
          ],
          en: [
            'Diagnosing N+1 starts by counting queries, not guessing: in development, `len(connection.queries)` before and after running a view reveals the explosion, and the `django-debug-toolbar` package shows every query and its repetition visually. The sick pattern is familiar: a list of objects, and inside the loop or template an access to each object\'s relation—the course\'s instructor, its lessons, its student count—firing one query per object. The cure follows direction: `select_related("instructor")` JOINs the instructor into the list query itself because it is a forward relation, and `prefetch_related("lessons")` fetches all courses\' lessons in one extra query distributed to their owners because it is reverse; prefetching can be customized with `Prefetch` carrying a filtered, ordered, or even annotated queryset.',
            "After the cure, measure again and confirm the count is now constant, not growing with list size, then guard it with an `assertNumQueries` test that fails if the explosion returns via an innocent future template or view change. Remember the cure's limits: `select_related` on a many relation is meaningless and Django ignores or rejects it by direction, prefetching a relation you will not use is waste, and fetching unneeded columns is addressed by `only()` and `defer()` with great care since they can spawn later lazy queries. Performance is measurement engineering, not ritual: measure, cure the cause, measure, guard with a test.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - curing N+1 by relation direction
from django.db.models import Prefetch
from django.views.generic import ListView

from .models import Course, Lesson


class CourseListView(ListView):
    model = Course
    context_object_name = "courses"
    paginate_by = 20

    def get_queryset(self):
        return (
            Course.objects.filter(is_published=True)
            # Forward FK: JOIN in the same query (1 query total).
            .select_related("instructor")
            # Reverse relation: one extra query for ALL lessons,
            # customized to published lessons in order.
            .prefetch_related(
                Prefetch(
                    "lessons",
                    queryset=Lesson.objects.filter(
                        is_published=True).order_by("position"),
                ),
                "tags",  # many-to-many: also one extra query
            )
            .order_by("-created_at")
        )


# Template can now use course.instructor, course.lessons.all,
# course.tags.all for every course with ZERO extra queries.
#
# Guard it forever with a query-count test:
#   from django.test import TestCase
#   class CourseListQueryTests(TestCase):
#       def test_list_query_count_is_constant(self):
#           with self.assertNumQueries(4):  # count + list + 2 prefetches
#               self.client.get("/courses/")
#
# Diagnose in development:
#   from django.db import connection
#   len(connection.queries)  # before/after; or django-debug-toolbar`,
          explanation: {
            ar: "علاج بحسب اتجاه العلاقة وحراسة باختبار عدد استعلامات؛ القائمة مهما كبرت تبقى استعلاماتها ثابتة العدد.",
            en: "Cure by relation direction and guard with a query-count test; however large the list grows, its query count stays constant.",
          },
          expectedOutput: `Before (20 courses, template touches instructor + lessons):
  1 list query + 20 instructor queries + 20 lesson queries = 41 queries
After select_related + prefetch_related:
  1 count + 1 list-with-instructor + 1 lessons + 1 tags = 4 queries
  (same 4 whether the page shows 20 courses or 200)`,
        },
        table: {
          title: {
            ar: "أدوات أداء `ORM`: أي أداة لأي مشكلة",
            en: "ORM performance tools: which tool for which problem",
          },
          headers: {
            ar: ["المشكلة", "الأداة", "كيف تعمل"],
            en: ["Problem", "Tool", "How it works"],
          },
          rows: [
            {
              cellsAr: [
                "استعلام لكل كائن عن علاقته الأمامية",
                "`select_related`",
                "ربط `JOIN` يجلب المرتبط في الاستعلام نفسه",
              ],
              cellsEn: [
                "One query per object for its forward relation",
                "`select_related`",
                "A JOIN fetching the relative in the same query",
              ],
            },
            {
              cellsAr: [
                "استعلام لكل كائن عن علاقته العكسية أو الكثيرة",
                "`prefetch_related`",
                "استعلام إضافي واحد لكل علاقة يوزَّع في الذاكرة",
              ],
              cellsEn: [
                "One query per object for reverse/many relations",
                "`prefetch_related`",
                "One extra query per relation, distributed in memory",
              ],
            },
            {
              cellsAr: [
                "حلقة تعدّ أو تجمع لكل كائن",
                "`annotate` مع `Count`/`Sum`",
                "حساب داخل قاعدة البيانات ملصق بكل كائن",
              ],
              cellsEn: [
                "A loop counting or summing per object",
                "`annotate` with `Count`/`Sum`",
                "Database computation attached to each object",
              ],
            },
            {
              cellsAr: [
                "جلب قائمة كاملة لجمعها في Python",
                "`aggregate`",
                "طيّ المجموعة كلها إلى قيم واحدة في قاعدة البيانات",
              ],
              cellsEn: [
                "Fetching a whole list to total it in Python",
                "`aggregate`",
                "Folding the whole set into single values in the database",
              ],
            },
            {
              cellsAr: [
                "سباق تحديث عداد بقراءة وتعديل وحفظ",
                "`F` مع `update`",
                "تحديث ذري داخل قاعدة البيانات بلا قراءة سابقة",
              ],
              cellsEn: [
                "Counter race from read-modify-save",
                "`F` with `update`",
                "Atomic in-database update with no prior read",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تحسّن ما لم تقسه",
            en: "Note: do not optimize what you have not measured",
          },
          body: {
            ar: "إضافة `select_related` و`prefetch_related` في كل استعلام احتياطًا قد تجلب بيانات لا تستخدمها وتبطئ ما كان سريعًا. قس عدد الاستعلامات وزمن الصفحة أولًا، عالج الانفجار المثبت فقط، ثم احرسه باختبار.",
            en: "Adding `select_related` and `prefetch_related` to every query just in case can fetch unused data and slow what was fast. Measure query count and page time first, cure only the proven explosion, then guard it with a test.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `select_related` لعلاقة عكسية أو كثيرة",
          en: "Using `select_related` for reverse or many relations",
        },
        body: {
          ar: "`select_related` للعلاقات الأمامية فقط (`ForeignKey` و`OneToOne`) لأنه ربط في الاستعلام نفسه؛ العكسية والكثير-لكثير علاجها `prefetch_related`. الخلط بينهما يعني بقاء `N+1` رغم ظنك أنك عالجته.",
          en: "`select_related` is for forward relations only (`ForeignKey`, `OneToOne`) because it JOINs within the same query; reverse and many-to-many relations are cured by `prefetch_related`. Confusing them leaves N+1 alive while you think you cured it.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسيان `distinct=True` في عدّ عبر علاقتين",
          en: "Forgetting `distinct=True` when counting across two relations",
        },
        body: {
          ar: "تعليق يعدّ التسجيلات والمراجعات معًا يضرب الصفوف في بعضها فيتضخم العدّان بصمت. عند عدّ عبر أكثر من علاقة في تعليق واحد، اجعل `distinct=True` عادة واختبر بأرقام معروفة.",
          en: "An annotation counting enrollments and reviews together multiplies rows against each other, silently inflating both counts. When counting across more than one relation in a single annotation, make `distinct=True` a habit and test with known numbers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحديث عداد بقراءة وتعديل وحفظ في Python",
          en: "Updating a counter by read-modify-save in Python",
        },
        body: {
          ar: '`course.views += 1; course.save()` يفقد زيادات حين يتزامن طلبان على القيمة نفسها، ويحفظ كل الحقول معرّضًا تعديلات متزامنة للضياع. العلاج `update(views=F("views") + 1)` ذريًا داخل قاعدة البيانات.',
          en: '`course.views += 1; course.save()` loses increments when two requests race on the same value, and saves every field, endangering concurrent edits. The cure is atomic `update(views=F("views") + 1)` inside the database.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "لوحة إحصاءات باستعلامين فقط",
          en: "A stats dashboard in exactly two queries",
        },
        prompt: {
          ar: "ابنِ عرض إحصاءات يعرض: إجمالي الدورات المنشورة ومتوسط أسعارها، وأشهر خمس دورات بعدد الطلاب مع متوسط تقييم كل منها وعدد تسجيلاتها المكتملة، بشرط ألا يتجاوز العرض كله استعلامين مهما نمت البيانات، مع اختبار يثبت ذلك.",
          en: "Build a stats view showing total published courses and their average price, plus the five most popular courses with student count, average rating, and completed-enrollment count each, in at most two queries however large the data grows, with a test proving it.",
        },
        requirements: {
          ar: [
            "`aggregate` للإجماليات و`annotate` لقيم كل دورة.",
            "عدّ مشروط للمكتمل و`distinct` حيث يلزم.",
            "اختبار `assertNumQueries` يحرس الحد الأقصى.",
          ],
          en: [
            "`aggregate` for totals and `annotate` for per-course values.",
            "Conditional counting for completed and `distinct` where needed.",
            "An `assertNumQueries` test guarding the ceiling.",
          ],
        },
        hint: {
          ar: 'الترتيب والحدّ بعد التعليق لا قبله: `annotate(...).order_by("-student_count")[:5]` يجعل قاعدة البيانات تختار الخمسة لا Python.',
          en: 'Order and slice after annotation, not before: `annotate(...).order_by("-student_count")[:5]` lets the database pick the five, not Python.',
        },
        solution: {
          language: "python",
          code: `# courses/views.py
from django.db.models import Avg, Count, Q
from django.shortcuts import render

from .models import Course


def stats_dashboard(request):
    published = Course.objects.filter(is_published=True)
    summary = published.aggregate(           # query 1
        total=Count("id"), avg_price=Avg("price"))
    popular = (                              # query 2
        published
        .annotate(
            student_count=Count("enrollments", distinct=True),
            completed_count=Count(
                "enrollments",
                filter=Q(enrollments__completed=True),
                distinct=True),
            avg_rating=Avg("reviews__rating"),
        )
        .order_by("-student_count")[:5]
    )
    return render(request, "courses/stats.html",
                  {"summary": summary, "popular": popular})


# courses/tests.py
#   def test_stats_query_ceiling(self):
#       with self.assertNumQueries(2):
#           self.client.get("/courses/stats/")`,
          explanation: {
            ar: "استعلامان ثابتان مهما نمت البيانات، واختبار يحرس السقف من أي تراجع مستقبلي في العرض أو القالب.",
            en: "Two constant queries however large the data grows, with a test guarding the ceiling against any future view or template regression.",
          },
        },
      },
      {
        title: {
          ar: "صيد `N+1` في صفحة قائمة حقيقية",
          en: "Hunting N+1 in a real list page",
        },
        prompt: {
          ar: "صفحة قائمة دورات تعرض لكل دورة مدرّسها ووسومها وعدد دروسها، وعدد استعلاماتها ينمو مع حجم الصفحة. شخّص بعدّ الاستعلامات، وعالج كل علاقة بأداتها الصحيحة، وأثبت باختبار أن العدد صار ثابتًا.",
          en: "A course list page shows each course's instructor, tags, and lesson count, and its query count grows with page size. Diagnose by counting queries, cure each relation with its correct tool, and prove with a test that the count is now constant.",
        },
        requirements: {
          ar: [
            "قياس قبل العلاج وبعده موثّق بالأرقام.",
            "`select_related` للمدرّس و`prefetch_related` للوسوم وتعليق لعدد الدروس.",
            "اختبار عدد استعلامات يمر بعد العلاج ويفشل قبله.",
          ],
          en: [
            "Before/after measurement documented with numbers.",
            "`select_related` for instructor, `prefetch_related` for tags, annotation for lesson count.",
            "A query-count test passing after the cure and failing before it.",
          ],
        },
        hint: {
          ar: 'عدد الدروس لا يحتاج جلب الدروس نفسها؛ `annotate(lesson_count=Count("lessons"))` أخف من جلب مسبق كامل إن كان العدد وحده المعروض.',
          en: 'Lesson count does not need the lessons themselves; `annotate(lesson_count=Count("lessons"))` is lighter than a full prefetch when only the count is displayed.',
        },
        solution: {
          language: "python",
          code: `# courses/views.py - measured cure, one tool per relation direction
from django.db.models import Count
from django.views.generic import ListView

from .models import Course


class CourseListView(ListView):
    model = Course
    context_object_name = "courses"
    paginate_by = 20

    def get_queryset(self):
        return (
            Course.objects.filter(is_published=True)
            .select_related("instructor")     # forward FK: JOIN
            .prefetch_related("tags")         # M2M: one extra query
            .annotate(lesson_count=Count("lessons"))  # count, not objects
            .order_by("-created_at")
        )


# Measured with connection.queries / assertNumQueries:
#   before: 1 + 20 instructors + 20 tags + 20 counts = 61 queries
#   after:  1 count + 1 list + 1 tags prefetch       = 3 queries
#
# courses/tests.py
#   def test_list_queries_constant(self):
#       with self.assertNumQueries(3):
#           self.client.get("/courses/")`,
          explanation: {
            ar: "كل علاقة بأداتها: ربط للأمامية، جلب مسبق للكثيرة، تعليق للعدد؛ والقياس والاختبار يحوّلان الإصلاح من ادعاء إلى دليل.",
            en: "Each relation with its tool: JOIN for forward, prefetch for many, annotation for the count; measurement and the test turn the fix from claim into evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشرطتان `__` تعبران العلاقات أماميًا وعكسيًا في شروط مقروءة تولّد الربط عنك، مع حذر من تكرار الصفوف.",
      "`Q` للمنطق المركب و`F` لمقارنة الحقول والتحديثات الذرية بلا سباقات تزامن.",
      "`aggregate` يطوي مجموعة إلى قيم، و`annotate` يلصق حسابًا بكل كائن قابلًا للترشيح والترتيب.",
      "`N+1` يُشخَّص بعدّ الاستعلامات ويُعالج بـ`select_related` أماميًا و`prefetch_related` عكسيًا وكثيرًا.",
      "قس قبل التحسين وبعده واحرس النتيجة باختبار `assertNumQueries`؛ الأداء قياس لا تخمين.",
    ],
    takeawaysEn: [
      "Double underscores traverse relations forward and reverse in readable conditions generating JOINs for you, with care for row duplication.",
      "`Q` for compound logic and `F` for field comparisons and race-free atomic updates.",
      "`aggregate` folds a set into values; `annotate` attaches a computation to each object, filterable and orderable.",
      "N+1 is diagnosed by counting queries and cured with `select_related` forward and `prefetch_related` reverse/many.",
      "Measure before and after optimizing and guard the result with an `assertNumQueries` test; performance is measurement, not guessing.",
    ],
    glossary: [
      {
        term: "N+1 Problem",
        definition: {
          ar: "انفجار استعلامات: استعلام للقائمة ثم استعلام لكل كائن عن علاقته، فينمو العدد مع حجم البيانات.",
          en: "Query explosion: one query for the list, then one per object for its relation, growing with data size.",
        },
      },
      {
        term: "Annotation",
        definition: {
          ar: "إلصاق قيمة محسوبة في قاعدة البيانات بكل كائن في النتيجة، قابلة للترشيح والترتيب بها.",
          en: "Attaching a database-computed value to each object in the result, filterable and orderable by it.",
        },
      },
      {
        term: "Aggregation",
        definition: {
          ar: "طيّ مجموعة كائنات كاملة إلى قيم واحدة كالعدد والمتوسط والمجموع داخل قاعدة البيانات.",
          en: "Folding a whole set of objects into single values such as count, average, and sum inside the database.",
        },
      },
      {
        term: "select_related",
        definition: {
          ar: "جلب العلاقات الأمامية بربط `JOIN` في الاستعلام نفسه، علاج `N+1` للمفاتيح الخارجية.",
          en: "Fetching forward relations with a JOIN in the same query, the N+1 cure for foreign keys.",
        },
      },
      {
        term: "prefetch_related",
        definition: {
          ar: "جلب العلاقات العكسية والكثيرة باستعلام إضافي واحد لكل علاقة يوزَّع على الكائنات في الذاكرة.",
          en: "Fetching reverse and many relations in one extra query per relation, distributed to objects in memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# n-plus-one-demo.py - counting queries: sick pattern vs cured pattern
# (pure-Python simulation with a query counter; no Django needed)

queries = 0


def run_query(description: str):
    global queries
    queries += 1
    return description


courses = [{"title": f"Course {i}", "instructor_id": i}
           for i in range(1, 21)]  # 20 courses on the page

# SICK pattern: 1 list query + 1 instructor query per course.
queries = 0
run_query("SELECT * FROM courses")                    # the list
for course in courses:
    run_query(f"SELECT * FROM users WHERE id={course['instructor_id']}")
print(f"N+1 pattern:       {queries} queries for {len(courses)} courses")

# CURED pattern: select_related JOINs instructors into the list query;
# prefetch_related adds ONE query for all tags. Count stays constant.
queries = 0
run_query("SELECT courses.*, users.* FROM courses "
          "JOIN users ON courses.instructor_id = users.id")
run_query("SELECT * FROM tags WHERE course_id IN (1..20)")
print(f"select+prefetch:   {queries} queries for {len(courses)} courses")

# Aggregation: one query folds the whole set into answers.
queries = 0
run_query("SELECT COUNT(*), AVG(price) FROM courses WHERE is_published")
print(f"aggregate summary: {queries} query for the whole dashboard")

# Output:
# N+1 pattern:       21 queries for 20 courses
# select+prefetch:   2 queries for 20 courses
# aggregate summary: 1 query for the whole dashboard`,
    quiz: [
      {
        questionAr:
          "صفحة قائمة فيها 50 دورة تنفّذ 51 استعلامًا، والزائد منها يجلب مدرّس كل دورة عند عرضه. ما التشخيص والعلاج؟",
        questionEn:
          "A list page with 50 courses executes 51 queries, the extra ones fetching each course's instructor at render time. What is the diagnosis and cure?",
        optionsAr: [
          'مشكلة `N+1` على علاقة أمامية؛ العلاج `select_related("instructor")` لربط المدرّس في استعلام القائمة نفسه فيصبح العدد ثابتًا',
          "قاعدة البيانات بطيئة؛ العلاج ترقية الخادم",
          'مشكلة `N+1`؛ العلاج `prefetch_related("instructor")` لأنه الأقوى دائمًا',
          "الترقيم معطّل؛ العلاج إلغاء ترقيم الصفحات",
        ],
        optionsEn: [
          'An N+1 problem on a forward relation; the cure is `select_related("instructor")` JOINing the instructor into the list query so the count becomes constant',
          "The database is slow; the cure is upgrading the server",
          'An N+1 problem; the cure is `prefetch_related("instructor")` because it is always stronger',
          "Pagination is broken; the cure is removing pagination",
        ],
        answer: 0,
        explanationAr:
          "المدرّس مفتاح خارجي أمامي فعلاجه الربط بـ`select_related`؛ `prefetch_related` للعكسية والكثيرة، وترقية الخادم لا تصلح انفجار عدد الاستعلامات.",
        explanationEn:
          "The instructor is a forward foreign key, so the cure is the JOIN via `select_related`; `prefetch_related` is for reverse/many relations, and a server upgrade does not fix query-count explosion.",
      },
      {
        questionAr:
          "تريد أشهر خمس دورات بعدد الطلاب مع عرض العدد بجانب كل دورة. ما الاستعلام الصحيح؟",
        questionEn:
          "You want the five most popular courses by student count, displaying the count beside each. What is the right query?",
        optionsAr: [
          "جلب كل الدورات ثم عدّ طلاب كل منها بحلقة Python وترتيبها وقصّ خمسة",
          "استعلام منفصل لكل دورة بعدّ تسجيلاتها ثم دمج النتائج",
          '`annotate(student_count=Count("enrollments"))` ثم `order_by("-student_count")[:5]` فيحسب ويرتّب ويحدّ داخل قاعدة البيانات باستعلام واحد',
          "`aggregate` بعدد الطلاب لكل دورة على حدة",
        ],
        optionsEn: [
          "Fetch all courses, count each one's students in a Python loop, sort, and slice five",
          "A separate query per course counting its enrollments, then merge results",
          '`annotate(student_count=Count("enrollments"))` then `order_by("-student_count")[:5]`, computing, ordering, and limiting inside the database in one query',
          "`aggregate` the student count for each course separately",
        ],
        answer: 2,
        explanationAr:
          "التعليق يلصق العدد بكل دورة ويتيح الترتيب والحدّ به في الاستعلام نفسه؛ الحلقات والاستعلامات المنفصلة `N+1` مقنّع، و`aggregate` يطوي مجموعة كاملة لا يعلّق كل كائن.",
        explanationEn:
          "Annotation attaches the count to each course and allows ordering and limiting by it in the same query; loops and separate queries are disguised N+1, and `aggregate` folds a whole set rather than annotating each object.",
      },
      {
        questionAr:
          "عداد مشاهدات يزيد بـ`course.views += 1` ثم `save()`، ولوحظ فقدان زيادات وقت الذروة. ما السبب والعلاج؟",
        questionEn:
          "A view counter increments via `course.views += 1` then `save()`, and lost increments are observed at peak time. What is the cause and cure?",
        optionsAr: [
          "قاعدة البيانات تحذف الزيادات عشوائيًا؛ العلاج نسخ احتياطي أكثر",
          'سباق تزامن: طلبان يقرآن القيمة نفسها ويكتبان القيمة نفسها بعد الزيادة فيضيع أحدهما؛ العلاج تحديث ذري `update(views=F("views") + 1)` داخل قاعدة البيانات',
          "العداد تجاوز حد نوعه؛ العلاج تغيير النوع إلى نص",
          "الحفظ يحتاج إعادة تشغيل الخادم ليظهر",
        ],
        optionsEn: [
          "The database randomly drops increments; the cure is more backups",
          'A race condition: two requests read the same value and both write the same incremented value, losing one; the cure is atomic `update(views=F("views") + 1)` inside the database',
          "The counter exceeded its type limit; the cure is changing the type to text",
          "Saving needs a server restart to take effect",
        ],
        answer: 1,
        explanationAr:
          "القراءة والتعديل والحفظ في Python نافذة سباق كلاسيكية؛ `F` ينقل الحساب إلى قاعدة البيانات ذريًا فيختفي السباق، ولا علاقة للنسخ الاحتياطي أو نوع الحقل بالمشكلة.",
        explanationEn:
          "Read-modify-save in Python is a classic race window; `F` moves the computation into the database atomically, eliminating the race, and backups or field type are unrelated.",
      },
      {
        questionAr:
          "تعليق يعدّ التسجيلات والمراجعات معًا أعطى أرقامًا أكبر بكثير من الحقيقة. ما السبب الأرجح؟",
        questionEn:
          "An annotation counting enrollments and reviews together produced numbers far larger than reality. What is the most likely cause?",
        optionsAr: [
          "البيانات نفسها مكررة في قاعدة البيانات حتمًا",
          "`Count` لا يعمل مع أكثر من علاقة أصلًا",
          "يجب استخدام `aggregate` بدل `annotate` دائمًا",
          "ضرب الصفوف: ربط علاقتين في استعلام واحد ينتج صفًا لكل تركيبة فيتضخم العدّان؛ العلاج `distinct=True` داخل كل `Count`",
        ],
        optionsEn: [
          "The data itself must be duplicated in the database",
          "`Count` cannot work with more than one relation at all",
          "`aggregate` should always replace `annotate`",
          "Row multiplication: JOINing two relations in one query produces a row per combination, inflating both counts; the cure is `distinct=True` inside each `Count`",
        ],
        answer: 3,
        explanationAr:
          "دورة بعشرة تسجيلات وخمس مراجعات تنتج خمسين صف ربط فيُعدّ كلٌّ مضروبًا في الآخر؛ `distinct` يعدّ الكائنات الفريدة فيصح الرقم، والبيانات ليست مكررة بالضرورة.",
        explanationEn:
          "A course with ten enrollments and five reviews produces fifty JOIN rows, counting each multiplied by the other; `distinct` counts unique objects and fixes the number, and the data is not necessarily duplicated.",
      },
    ],
  },
  {
    slug: "django-middleware-signals-caching",
    titleAr:
      "الوسائط والإشارات والتخزين المؤقت (`Middleware, Signals & Caching`)",
    titleEn: "Middleware, signals, and caching",
    summaryAr:
      "ثلاث آليات عرضية في Django 5.x تعمل حول العروض لا داخلها: كتابة وسيط (`Middleware`) مخصص بنمط المصنع الحديث لمهام مثل قياس الزمن وترويسات الأمان وتسجيل الطلبات مع فهم ترتيب الطبقات، الإشارات (`Signals`) مثل `post_save` و`user_logged_in` ومتى تكون فك ارتباط نظيفًا ومتى تتحول إلى منطق خفي يصعب تتبّعه، والتخزين المؤقت (`Caching`) بمستوياته: ذاكرة `Redis`، تخزين الصفحة الكاملة، أجزاء القوالب، وواجهة `cache` البرمجية، مع إبطال (`Invalidation`) واعٍ ومفاتيح ومهل مدروسة.",
    summaryEn:
      "Three cross-cutting mechanisms in Django 5.x that work around views, not inside them: writing custom middleware in the modern factory style for timing, security headers, and request logging, understanding layer order; signals such as `post_save` and `user_logged_in`, when they are clean decoupling and when they become hidden logic that is hard to trace; and caching at its levels—Redis memory, full-page cache, template fragments, and the programmatic `cache` API—with deliberate invalidation, keys, and timeouts.",
    duration: "125 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/http/middleware/",
    prerequisitesAr: [
      "دورة الطلب والاستجابة وترتيب `MIDDLEWARE` الافتراضي من دروس الوحدة الأولى.",
      "النماذج وحفظ الكائنات، والجلسات والمصادقة من دروس هذه الوحدة.",
      "فهم أن إعادة حساب نتيجة ثابتة أو جلبها من قاعدة البيانات لكل طلب كلفة يمكن تفاديها أحيانًا.",
    ],
    prerequisitesEn: [
      "The request/response cycle and default `MIDDLEWARE` order from Unit 1.",
      "Models and object saving, plus sessions and auth from this unit.",
      "Understanding that recomputing a stable result or fetching it from the database on every request is sometimes avoidable cost.",
    ],
    objectivesAr: [
      "كتابة وسيط مخصص بنمط المصنع الحديث يعترض الطلب والاستجابة ويقيس الزمن أو يضيف ترويسات.",
      "شرح ترتيب طبقات الوسائط أثره: الدخول من الأعلى إلى الأسفل والخروج بالعكس واعتماديات بين الطبقات.",
      "استخدام الإشارات المدمجة وتعريف مستقبِلاتها في `AppConfig.ready()` دون تسجيل مكرر.",
      "الحكم على متى تكون الإشارة فك ارتباط مشروعًا ومتى يكون الاستدعاء الصريح أو تجاوز `save()` أصح.",
      "تطبيق التخزين المؤقت بمستوياته مع مفاتيح ومهل وإبطال مدروس وقياس أثره قبل وبعد.",
    ],
    objectivesEn: [
      "Write custom middleware in the modern factory style intercepting request and response to time requests or add headers.",
      "Explain middleware layer ordering and its effect: inbound top-to-bottom, outbound reversed, with dependencies between layers.",
      "Use built-in signals and register receivers in `AppConfig.ready()` without duplicate registration.",
      "Judge when a signal is legitimate decoupling and when an explicit call or `save()` override is correct.",
      "Apply caching at its levels with deliberate keys, timeouts, and invalidation, measuring impact before and after.",
    ],
    explanationAr: [
      "**الوسائط (`Middleware`)** طبقات تعترض كل طلب واستجابة لمهام عرضية لا تخص عرضًا بعينه: الجلسات والمصادقة وحماية `CSRF` وترويسات الأمان التي تعرفها أصلًا من القائمة الافتراضية. كتابة وسيطك الخاص تتم بنمط المصنع الحديث: دالة تستقبل `get_response` وتعيد دالة وسيط تستقبل الطلب، تنفّذ منطقًا قبل تمريره إلى الطبقة التالية، ثم منطقًا على الاستجابة العائدة قبل إعادتها، وتستطيع إيقاف الطلب مبكرًا باستجابة جاهزة دون وصوله إلى العرض أصلًا. أمثلة مشروعة: قياس زمن الاستجابة وتسجيله، إضافة ترويسة تتبّع، فرض صيانة مجدولة، أو رفض طلبات من نطاقات محظورة. الترتيب في قائمة `MIDDLEWARE` سلوك لا زخرفة: الطلب يعبر من الأعلى إلى الأسفل والاستجابة تعود بالعكس، وبعض الطبقات تعتمد على سابقاتها — المصادقة تحتاج الجلسة قبلها — ووسيطك الذي يحتاج `request.user` يجب أن يأتي بعد `AuthenticationMiddleware` وإلا وجد مستخدمًا غير معرّف.",
      "**الإشارات (`Signals`)** آلية إشعار مفكوكة الارتباط: مرسِل يعلن حدثًا وقع، ومستقبِلات (`Receivers`) مسجلة تتصرف، دون أن يعرف أيٌّ منهما الآخر. إشارات مدمجة مفيدة: `post_save` و`pre_save` حول حفظ النماذج، و`post_delete` بعد الحذف، و`user_logged_in` و`user_logged_out` و`user_login_failed` من المصادقة، و`request_started` و`request_finished`. التسجيل الصحيح في منهج `ready()` داخل `AppConfig` لتطبيقك حتى تُسجّل المستقبِلات مرة واحدة عند إقلاع Django، مع `dispatch_uid` لمنع التسجيل المكرر عند إعادة التحميل. حالة الاستخدام النموذجية: إنشاء ملف شخصي تلقائيًا عند إنشاء مستخدم، أو إبطال ذاكرة مؤقتة عند تغيّر نموذج، أو تسجيل حدث دخول في سجل تدقيق.",
      "لكن الإشارات سلاح ذو حدين، وحكم استخدامها من علامات النضج الهندسي: منطق يحدث «سحريًا» عند الحفظ دون أن يظهر في كود الحفظ نفسه يصعب تتبّعه واختباره وترتيبه، ومستقبِل يفشل قد يكسر العملية الأصلية كلها، وسلاسل إشارات تطلق إشارات تتحول إلى متاهة. القاعدة العملية: إن كان المنطق جزءًا جوهريًا من عملية نموذجك أنت وتتحكم في مواضع استدعائها، فالاستدعاء الصريح أو تجاوز `save()` أو طبقة خدمة أوضح وأسهل اختبارًا؛ وإن كنت تتفاعل مع حدث من كود لا تملكه — نموذج مستخدم Django، أو تطبيق خارجي — أو تريد فك ارتباط تطبيقين لا يجب أن يعرف أحدهما الآخر، فالإشارة مشروعة. اسأل دائمًا: لو قرأ مطوّر جديد كود الحفظ، هل سيتوقع هذا الأثر الجانبي؟ إن كان الجواب لا، فاجعله صريحًا.",
      "**التخزين المؤقت (`Caching`)** يبدّل ذاكرة رخيصة بزمن حساب أو جلب متكرر: نتيجة ثابتة نسبيًا تُحسب مرة وتُقدَّم من الذاكرة لطلبات كثيرة. مستويات Django متدرجة: واجهة `cache` البرمجية (`cache.get` و`cache.set` بمهلة) لأي قيمة محسوبة، وتخزين أجزاء القوالب بوسم `{% cache %}` لقطعة صفحة مكلفة، ومزخرف `cache_page` لاستجابة عرض كاملة، وتخزين الموقع كله بوسيطين يحيطان بالقائمة. الخلفية (`Backend`) في التطوير ذاكرة محلية أو وهمية للاختبار، وفي الإنتاج `Redis` غالبًا عبر `django.core.cache.backends.redis.RedisCache` المدمج منذ Django 4. أصعب جزء ليس التخزين بل **الإبطال (`Invalidation`)**: بيانات قديمة تُقدَّم بثقة أخطر من بطء صادق، فصمّم مفاتيح وصفية تشمل معرّف الكائن وإصداره أو لغته، ومهلًا (`Timeout`) تناسب تغيّر البيانات، وإبطالًا صريحًا عند التعديل — وهنا تلتقي الإشارات بالتخزين المؤقت لقاءً مشروعًا — وقس الأثر قبل وبعد بدل التخمين.",
    ],
    explanationEn: [
      "**Middleware** layers intercept every request and response for cross-cutting concerns belonging to no single view: the sessions, authentication, CSRF protection, and security headers you already know from the default list. Writing your own uses the modern factory style: a function receiving `get_response` and returning a middleware callable that receives the request, runs logic before passing it to the next layer, then logic on the returning response before returning it, and may short-circuit the request with a ready response that never reaches the view. Legitimate examples: timing and logging responses, adding a tracing header, enforcing scheduled maintenance, or rejecting requests from blocked ranges. Order in the `MIDDLEWARE` list is behavior, not decoration: requests pass top to bottom and responses return in reverse, some layers depend on predecessors—authentication needs the session before it—and your middleware needing `request.user` must come after `AuthenticationMiddleware` or find no user defined.",
      "**Signals** are a decoupled notification mechanism: a sender announces an event occurred, and registered receivers act, neither knowing the other. Useful built-in signals: `post_save` and `pre_save` around model saving, `post_delete` after deletion, `user_logged_in`, `user_logged_out`, and `user_login_failed` from auth, and `request_started`/`request_finished`. Correct registration happens in your app config's `ready()` method so receivers register once at Django startup, with `dispatch_uid` preventing duplicate registration on reload. Typical uses: auto-creating a profile when a user is created, invalidating cache when a model changes, or recording a login event in an audit log.",
      "But signals are double-edged, and judging their use marks engineering maturity: logic happening 'magically' at save time without appearing in the saving code is hard to trace, test, and order; a failing receiver can break the whole original operation; and signal chains triggering signals become a maze. The practical rule: if the logic is an essential part of your own model's operation and you control its call sites, an explicit call, a `save()` override, or a service layer is clearer and easier to test; if you react to an event from code you do not own—Django's user model, a third-party app—or want to decouple two apps that should not know each other, a signal is legitimate. Always ask: if a new developer reads the saving code, would they expect this side effect? If not, make it explicit.",
      "**Caching** trades cheap memory for repeated computation or fetching time: a relatively stable result computed once and served from memory to many requests. Django's levels are graduated: the programmatic `cache` API (`cache.get` and `cache.set` with a timeout) for any computed value, template fragment caching with the `{% cache %}` tag for an expensive page piece, the `cache_page` decorator for a whole view response, and site-wide caching via two middleware wrapping the list. The backend in development is local memory or a dummy for tests; in production usually Redis via the built-in `django.core.cache.backends.redis.RedisCache` since Django 4. The hardest part is not storing but **invalidation**: stale data served confidently is more dangerous than honest slowness, so design descriptive keys including the object id and its version or language, timeouts matching data change rates, and explicit invalidation on edit—where signals legitimately meet caching—and measure impact before and after instead of guessing.",
    ],
    sections: [
      {
        title: {
          ar: "وسيط مخصص: قياس الزمن وترويسات وتسجيل",
          en: "Custom middleware: timing, headers, and logging",
        },
        paragraphs: {
          ar: [
            "وسيط قياس الزمن مثال تعليمي كامل: يلتقط لحظة وصول الطلب، يمرّره إلى بقية الطبقات والعرض عبر `get_response`، ثم يحسب المدة ويضيفها ترويسة `X-Response-Time` ويسجّلها إن تجاوزت عتبة. لاحظ البنية: منطق قبل التمرير ومنطق بعده، واستثناءات العرض تمرّ عبره طبيعيًا إن لم تعترضها. وإن احتجت اعتراض الاستثناءات نفسها فالمنهج الاختياري `process_exception` في الوسائط الأصنافية، واعتراض العرض قبل تنفيذه `process_view`، لكن ابدأ دائمًا بأبسط بنية تغطي الحاجة.",
            "موضع وسيطك في القائمة قرار تصميمي: قياس زمن يشمل كل الطبقات يوضع أولًا، ووسيط يحتاج المستخدم المصادَق يوضع بعد `AuthenticationMiddleware`، ووسيط صيانة يرفض الطلبات مبكرًا يوضع قبل الطبقات المكلفة. واختبر وسيطك كما تختبر أي كود: طلبات عبر عميل الاختبار تؤكد الترويسة والسلوك، وحالة إيقاف مبكر تؤكد أن العرض لم يُستدعَ أصلًا. وتذكّر أن الوسيط يعمل على كل طلب بلا استثناء، فكلفته تُدفع في كل صفحة؛ أبقِه خفيفًا ولا تستعلم قاعدة البيانات فيه إلا لضرورة مقاسة.",
          ],
          en: [
            "A timing middleware is a complete teaching example: capture the request's arrival moment, pass it through the remaining layers and view via `get_response`, then compute duration, add it as an `X-Response-Time` header, and log it if it exceeds a threshold. Note the structure: logic before passing and logic after, with view exceptions flowing through naturally if unintercepted. If you need to intercept exceptions themselves there is the optional `process_exception` hook in class-based middleware, and `process_view` to intercept before the view runs, but always start with the simplest structure covering the need.",
            "Your middleware's position in the list is a design decision: timing that includes all layers goes first, middleware needing the authenticated user goes after `AuthenticationMiddleware`, and maintenance middleware rejecting requests early goes before expensive layers. Test your middleware like any code: test-client requests asserting the header and behavior, and a short-circuit case asserting the view was never called. Remember middleware runs on every request without exception, so its cost is paid on every page; keep it light and never query the database in it without measured necessity.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/middleware.py - modern factory-style middleware
import logging
import time

logger = logging.getLogger(__name__)


def timing_middleware(get_response):
    """Measure every response; log slow ones for investigation."""

    def middleware(request):
        started = time.perf_counter()
        response = get_response(request)  # next layers + the view
        duration_ms = (time.perf_counter() - started) * 1000
        response["X-Response-Time-Ms"] = f"{duration_ms:.1f}"
        if duration_ms > 500:
            logger.warning("Slow response %s %s took %.0fms",
                           request.method, request.path, duration_ms)
        return response

    return middleware


def maintenance_middleware(get_response):
    """Short-circuit example: reject early, the view never runs."""

    def middleware(request):
        from django.conf import settings
        from django.http import HttpResponse

        if getattr(settings, "MAINTENANCE_MODE", False) \\
                and not request.path.startswith("/admin/"):
            return HttpResponse("Scheduled maintenance, back soon.",
                                status=503)
        return get_response(request)

    return middleware


# config/settings.py - order is behavior:
# MIDDLEWARE = [
#     "config.middleware.timing_middleware",       # outermost: times all
#     "django.middleware.security.SecurityMiddleware",
#     "django.contrib.sessions.middleware.SessionMiddleware",
#     "django.middleware.common.CommonMiddleware",
#     "django.middleware.csrf.CsrfViewMiddleware",
#     "django.contrib.auth.middleware.AuthenticationMiddleware",
#     # middleware needing request.user goes AFTER the line above
#     ...
# ]`,
          explanation: {
            ar: "وسيطا قياس وإيقاف مبكر بنمط المصنع، وموضع كل منهما في القائمة قرار مقصود لا ترتيب عشوائي.",
            en: "Timing and short-circuit middleware in factory style, each one's list position a deliberate decision, not random order.",
          },
          expectedOutput: `$ curl -i http://127.0.0.1:8000/courses/
HTTP/1.1 200 OK
X-Response-Time-Ms: 42.7
...
# Slow page in logs:
WARNING Slow response GET /courses/stats/ took 812ms
# With MAINTENANCE_MODE=True:
$ curl -i http://127.0.0.1:8000/courses/
HTTP/1.1 503 Service Unavailable
Scheduled maintenance, back soon.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الوسيط يعمل على كل طلب، فكلفته في كل صفحة",
            en: "Warning: middleware runs on every request, so its cost is on every page",
          },
          body: {
            ar: "استعلام قاعدة بيانات واحد داخل وسيط يعني استعلامًا إضافيًا في كل صفحة وكل طلب ملف ثابت يمرّ به. أبقِ الوسائط خفيفة، وادفع المنطق الثقيل إلى العروض أو المهام الخلفية، وقس أثر أي وسيط جديد قبل اعتماده.",
            en: "One database query inside middleware means an extra query on every page and every static request passing through it. Keep middleware light, push heavy logic to views or background tasks, and measure any new middleware's impact before adopting it.",
          },
        },
      },
      {
        title: {
          ar: "الإشارات: تسجيل صحيح وحكم استخدام ناضج",
          en: "Signals: correct registration and mature usage judgment",
        },
        paragraphs: {
          ar: [
            "مثال مشروع كلاسيكي: إنشاء ملف شخصي عند إنشاء مستخدم جديد، لأن نموذج المستخدم قد يكون مدمجًا لا تملك تعديل حفظه، ولأن تطبيق الملفات الشخصية يجب ألا يرتبط بكل موضع ينشئ مستخدمًا. المستقبِل يفحص `created` حتى لا يعمل عند كل حفظ لاحق، ويُسجَّل في `ready()` داخل إعداد تطبيقك مع `dispatch_uid` يمنع التكرار عند إعادة تحميل التطوير. ومثال ثانٍ: تسجيل أحداث الدخول والخروج وفشل الدخول في سجل تدقيق عبر إشارات المصادقة الجاهزة، دون لمس عروض الدخول إطلاقًا.",
            "في المقابل، منطق جوهري لنموذجك أنت — حساب سعر نهائي عند حفظ طلب، أو تحديث مخزون عند تأكيد شراء — مكانه طبقة خدمة صريحة تستدعيها العروض، لا إشارة خفية تفاجئ قارئ الكود وتتضاعف آثارها عند الحفظ الجماعي أو في الاختبارات. وانتبه أن `post_save` لا يعمل عند `bulk_create` ولا عند `update()` على مجموعة استعلام، فمنطق يعتمد عليه وحده سيفوته مسارات كاملة. الإشارة أداة فك ارتباط بين ما لا تملكه وما تملكه، لا بديل عن تصميم صريح داخل حدودك.",
          ],
          en: [
            "A classic legitimate example: creating a profile when a new user is created, because the user model may be built-in whose saving you cannot modify, and the profiles app should not couple to every place creating users. The receiver checks `created` so it runs only on creation, not every later save, and registers in your app config's `ready()` with a `dispatch_uid` preventing duplication on development reload. A second example: recording login, logout, and failed-login events in an audit log via the ready auth signals, without touching login views at all.",
            "Conversely, essential logic of your own model—computing a final price when an order saves, or updating stock on purchase confirmation—belongs in an explicit service layer your views call, not a hidden signal surprising code readers and multiplying effects during bulk saves or tests. Note that `post_save` does not fire on `bulk_create` or queryset `update()`, so logic relying on it alone misses whole paths. A signal is a decoupling tool between what you do not own and what you do, not a substitute for explicit design inside your own boundaries.",
          ],
        },
        code: {
          language: "python",
          snippet: `# accounts/signals.py - react to events from code we do not own
import logging

from django.conf import settings
from django.contrib.auth.signals import user_logged_in, user_login_failed
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Profile

logger = logging.getLogger(__name__)


@receiver(post_save, sender=settings.AUTH_USER_MODEL,
          dispatch_uid="accounts.create_profile")
def create_profile(sender, instance, created, **kwargs):
    if created:  # only on creation, not on every later save
        Profile.objects.get_or_create(user=instance)


@receiver(user_logged_in, dispatch_uid="accounts.audit_login")
def audit_login(sender, request, user, **kwargs):
    logger.info("login user=%s ip=%s", user.pk,
                request.META.get("REMOTE_ADDR"))


@receiver(user_login_failed, dispatch_uid="accounts.audit_login_failed")
def audit_login_failed(sender, credentials, request, **kwargs):
    # Never log the attempted password - username only.
    logger.warning("failed login username=%s",
                   credentials.get("username"))


# accounts/apps.py - register once at startup
#   class AccountsConfig(AppConfig):
#       name = "accounts"
#       def ready(self):
#           from . import signals  # noqa: F401  (registration side effect)
# And in settings: INSTALLED_APPS = ["accounts.apps.AccountsConfig", ...]`,
          explanation: {
            ar: "مستقبِلات مسجلة مرة واحدة في `ready()` مع `dispatch_uid`، وتسجيل تدقيق لا يلمس كلمات المرور أبدًا.",
            en: "Receivers registered once in `ready()` with `dispatch_uid`, and audit logging that never touches passwords.",
          },
          expectedOutput: `>>> user = User.objects.create_user(username="sara", password="...")
>>> user.profile  # auto-created by the signal
<Profile: sara>
>>> user.save()   # later save: created=False, no duplicate profile
>>> Profile.objects.filter(user=user).count()
1
# Audit log after a login and a failed attempt:
INFO login user=7 ip=127.0.0.1
WARNING failed login username=sara`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `post_save` لا يعمل مع الحفظ الجماعي",
            en: "Note: `post_save` does not fire on bulk operations",
          },
          body: {
            ar: "`bulk_create` و`update()` على مجموعة استعلام يتجاوزان إشارات الحفظ لأنهما عمليات قاعدة بيانات مباشرة بلا حفظ كائنات مفردة. منطق سلامة بيانات يعتمد على الإشارة وحدها سيفوته هذان المساران؛ ضع القواعد الجوهرية في قيود قاعدة البيانات وطبقات الخدمة.",
            en: "`bulk_create` and queryset `update()` bypass save signals because they are direct database operations without individual object saves. Data-integrity logic relying on the signal alone will miss those paths; put essential rules in database constraints and service layers.",
          },
        },
      },
      {
        title: {
          ar: "التخزين المؤقت: مستويات ومفاتيح وإبطال",
          en: "Caching: levels, keys, and invalidation",
        },
        paragraphs: {
          ar: [
            "ابدأ من الأضيق إلى الأوسع: واجهة `cache` البرمجية لقيمة محسوبة غالية مثل إحصاءات لوحة أو قائمة دورات شائعة، بمفتاح وصفي ومهلة تناسب تغيّر البيانات، ونمط «اجلب من الذاكرة فإن غاب احسب وخزّن». ثم أجزاء القوالب لقطعة مكلفة داخل صفحة ديناميكية، ثم `cache_page` لعرض عام ثابت المحتوى لكل الزوار — وحذر شديد: لا تخزّن صفحة فيها بيانات مستخدم بعينه بمفتاح عام فيراها غيره، وهي من أخطر أخطاء التخزين المؤقت تسريبًا للبيانات الشخصية. التخزين لكل مستخدم يحتاج مفتاحًا يحمل معرّفه أو `vary_on_cookie` بوعي كامل بكلفته.",
            "الإبطال هو التصميم الحقيقي: مهلة قصيرة للبيانات سريعة التغير، وإبطال صريح عند التعديل عبر حذف المفتاح في طبقة الخدمة أو إشارة `post_save` على النموذج المعني، ومفاتيح تحمل إصدارًا يزيد عند التغييرات البنيوية. الخلفية في الإنتاج `Redis` عبر الإعداد المدمج، وفي الاختبارات خلفية وهمية أو ذاكرة محلية حتى لا تتسرب حالة بين الاختبارات. وقس دائمًا: زمن الصفحة وعدد استعلاماتها قبل التخزين وبعده، ومعدل إصابة الذاكرة (`Cache Hit Rate`)؛ تخزين لا يُصاب إلا نادرًا تعقيد بلا فائدة.",
          ],
          en: [
            "Start narrowest to widest: the programmatic `cache` API for an expensive computed value such as dashboard statistics or a popular-courses list, with a descriptive key and a timeout matching data change rate, in the 'get from cache, else compute and store' pattern. Then template fragments for an expensive piece inside a dynamic page, then `cache_page` for a public view whose content is identical for all visitors—with severe caution: never cache a page containing one user's data under a general key for others to see, among the most dangerous caching errors for personal-data leakage. Per-user caching needs a key carrying their id or `vary_on_cookie` with full awareness of its cost.",
            "Invalidation is the real design: short timeouts for fast-changing data, explicit invalidation on edit by deleting the key in the service layer or via a `post_save` signal on the relevant model, and keys carrying a version bumped on structural changes. The production backend is Redis via the built-in setting; in tests a dummy or local-memory backend so state never leaks between tests. And always measure: page time and query count before and after caching, plus cache hit rate; a cache rarely hit is complexity without benefit.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - Redis cache in production, memory in dev
# CACHES = {
#     "default": {
#         "BACKEND": "django.core.cache.backends.redis.RedisCache",
#         "LOCATION": "redis://127.0.0.1:6379/1",
#     }
# }

# courses/services.py - programmatic cache: get, else compute + store
from django.core.cache import cache
from django.db.models import Count

from .models import Course

POPULAR_KEY = "courses:popular:v1"  # versioned, descriptive key


def popular_courses(limit: int = 5):
    cached = cache.get(POPULAR_KEY)
    if cached is not None:
        return cached  # served from memory: zero queries
    result = list(
        Course.objects.filter(is_published=True)
        .annotate(student_count=Count("enrollments"))
        .order_by("-student_count")[:limit]
        .values("id", "title", "student_count")
    )
    cache.set(POPULAR_KEY, result, timeout=300)  # 5 minutes
    return result


def invalidate_popular() -> None:
    cache.delete(POPULAR_KEY)  # call on course/enrollment changes


# Public page caching - ONLY for content identical for every visitor:
#   from django.views.decorators.cache import cache_page
#   @cache_page(60 * 15)
#   def course_catalog(request): ...   # no per-user data inside!
#
# Template fragment caching:
#   {% load cache %}
#   {% cache 600 sidebar_popular %} ... expensive fragment ... {% endcache %}`,
          explanation: {
            ar: "تخزين قيمة محسوبة بمفتاح موصوف مُصدَّر ومهلة وإبطال صريح؛ وتخزين صفحة كاملة للعام الثابت فقط لا لبيانات مستخدم.",
            en: "Caching a computed value with a descriptive versioned key, timeout, and explicit invalidation; full-page caching for public static content only, never user data.",
          },
          expectedOutput: `First call:  cache miss -> 1 aggregate query, result stored 300s
Next calls:  cache hit  -> 0 queries, served from Redis memory
After a course is published + invalidate_popular():
  next call recomputes fresh data, no stale catalog served`,
        },
        table: {
          title: {
            ar: "مستويات التخزين المؤقت: النطاق والمخاطرة والاستخدام",
            en: "Caching levels: scope, risk, and use",
          },
          headers: {
            ar: ["المستوى", "النطاق", "متى تستخدمه ومتى تحذر"],
            en: ["Level", "Scope", "When to use it and when to beware"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة `cache` البرمجية",
                "قيمة محسوبة واحدة",
                "إحصاءات وقوائم غالية؛ تحكم كامل بالمفتاح والإبطال",
              ],
              cellsEn: [
                "Programmatic `cache` API",
                "One computed value",
                "Expensive stats and lists; full key and invalidation control",
              ],
            },
            {
              cellsAr: [
                "جزء قالب `{% cache %}`",
                "قطعة من صفحة ديناميكية",
                "شريط جانبي مكلف داخل صفحة شخصية، بمفتاح يراعي المستخدم عند الحاجة",
              ],
              cellsEn: [
                "Template fragment `{% cache %}`",
                "A piece of a dynamic page",
                "Expensive sidebar inside a personal page, keyed per user when needed",
              ],
            },
            {
              cellsAr: [
                "`cache_page` لعرض",
                "استجابة عرض كاملة",
                "صفحات عامة متماثلة لكل الزوار فقط؛ خطر تسريب بيانات شخصية إن أسيء",
              ],
              cellsEn: [
                "`cache_page` on a view",
                "A whole view response",
                "Public pages identical for all visitors only; personal-data leak risk if misused",
              ],
            },
            {
              cellsAr: [
                "تخزين الموقع كله",
                "كل الصفحات بوسيطين",
                "مواقع محتوى عامة غالبًا؛ أخطر المستويات مع أي محتوى شخصي",
              ],
              cellsEn: [
                "Site-wide cache",
                "All pages via two middleware",
                "Mostly-public content sites; the riskiest level with any personal content",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا تخزّن بيانات مستخدم بمفتاح عام",
            en: "Security rule: never cache user data under a general key",
          },
          body: {
            ar: "صفحة «حسابي» مخزّنة بمفتاح عام تعني أن زائرًا لاحقًا قد يرى بيانات صاحبها. أي محتوى يختلف باختلاف المستخدم إما لا يُخزَّن، أو يُخزَّن بمفتاح يحمل معرّف المستخدم، أو بجزء قالب عام فقط. راجع كل `cache_page` بسؤال: هل المحتوى متماثل لكل الزوار فعلًا؟",
            en: "A 'my account' page cached under a general key means a later visitor may see its owner's data. Any content differing per user is either not cached, cached under a key carrying the user id, or cached only as a public fragment. Audit every `cache_page` with the question: is this content truly identical for all visitors?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وسيط يحتاج `request.user` موضوع قبل وسيط المصادقة",
          en: "Middleware needing `request.user` placed before auth middleware",
        },
        body: {
          ar: "`request.user` يضعه `AuthenticationMiddleware`؛ وسيط قبله يجده غير موجود فينهار أو يتصرف كمجهول دائمًا. رتّب قائمتك بوعي الاعتماديات واختبر وسيطك بمستخدم مسجل وزائر معًا.",
          en: "`request.user` is set by `AuthenticationMiddleware`; middleware before it finds it missing and crashes or always behaves as anonymous. Order your list with dependency awareness and test your middleware with both a logged-in user and a guest.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "منطق جوهري مخفي داخل إشارة `post_save`",
          en: "Essential logic hidden inside a `post_save` signal",
        },
        body: {
          ar: "أثر جانبي لا يظهر في كود الحفظ يفاجئ القارئ ويصعب اختباره ويفوته الحفظ الجماعي. اجعل منطق نموذجك صريحًا في طبقة خدمة، واحتفظ بالإشارات لفك الارتباط مع كود لا تملكه.",
          en: "A side effect invisible in the saving code surprises readers, resists testing, and is missed by bulk saves. Make your own model's logic explicit in a service layer, and reserve signals for decoupling from code you do not own.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تخزين صفحة شخصية بمفتاح عام",
          en: "Caching a personal page under a general key",
        },
        body: {
          ar: "`cache_page` على عرض فيه بيانات مستخدم يعني تقديم بيانات شخص لآخر من الذاكرة. المحتوى الشخصي لا يُخزَّن عامًا أبدًا؛ إما بمفتاح لكل مستخدم أو أجزاء عامة فقط، مع مراجعة كل تخزين صفحة كاملة.",
          en: "`cache_page` on a view containing user data means serving one person's data to another from memory. Personal content is never cached generally; either per-user keys or public fragments only, auditing every full-page cache.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسيط ترويسات أمان وتتبّع طلبات",
          en: "Security-headers and request-tracing middleware",
        },
        prompt: {
          ar: "اكتب وسيطًا يضيف ترويسة معرّف طلب فريد (`X-Request-ID`) لكل استجابة ويسجّل المنهج والمسار والحالة والمدة، وضعه في موضعه الصحيح من القائمة، واختبره بطلبات ناجحة ومرفوضة.",
          en: "Write middleware adding a unique request-id header (`X-Request-ID`) to every response and logging method, path, status, and duration; place it correctly in the list and test it with successful and rejected requests.",
        },
        requirements: {
          ar: [
            "معرّف فريد لكل طلب يظهر في الاستجابة والسجل معًا.",
            "لا تسجيل لبيانات حساسة: لا كلمات مرور ولا كوكيز جلسات.",
            "اختبارات تؤكد الترويسة على `200` و`404` معًا.",
          ],
          en: [
            "A unique id per request appearing in both response and log.",
            "No sensitive data logged: no passwords, no session cookies.",
            "Tests asserting the header on both 200 and 404 responses.",
          ],
        },
        hint: {
          ar: "`uuid.uuid4().hex` معرّف جاهز؛ احفظه على الطلب نفسه `request.request_id` لتستخدمه بقية الطبقات والعروض في سجلاتها.",
          en: "`uuid.uuid4().hex` is a ready id; store it on the request itself as `request.request_id` so later layers and views can use it in their logs.",
        },
        solution: {
          language: "python",
          code: `# config/middleware.py
import logging
import time
import uuid

logger = logging.getLogger("requests")


def request_id_middleware(get_response):
    def middleware(request):
        request.request_id = uuid.uuid4().hex
        started = time.perf_counter()
        response = get_response(request)
        duration_ms = (time.perf_counter() - started) * 1000
        response["X-Request-ID"] = request.request_id
        logger.info(
            "id=%s %s %s -> %s in %.0fms",
            request.request_id, request.method, request.path,
            response.status_code, duration_ms,
        )  # method/path/status only: never bodies, cookies, or passwords
        return response

    return middleware


# settings.MIDDLEWARE: place first so it wraps (and times) everything.
# Tests:
#   response = client.get("/courses/")
#   assert response.headers["X-Request-ID"]
#   response = client.get("/no-such-page/")
#   assert response.status_code == 404
#   assert response.headers["X-Request-ID"]  # present on errors too`,
          explanation: {
            ar: "معرّف تتبّع واحد يربط الاستجابة بسجلها، وموضع أول في القائمة ليشمل كل الطبقات، وتسجيل خالٍ من الحساسيات.",
            en: "One tracing id linking response to its log line, first position wrapping all layers, and logging free of sensitive data.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرة مؤقتة لقائمة شائعة مع إبطال بالإشارة",
          en: "Caching a popular list with signal invalidation",
        },
        prompt: {
          ar: "خزّن قائمة الدورات الشائعة في الذاكرة المؤقتة بمهلة خمس دقائق، وأبطلها تلقائيًا عند حفظ دورة أو تسجيل جديد عبر إشارة، وقس عدد الاستعلامات قبل وبعد، واختبر أن التعديل يظهر فورًا لا بعد المهلة.",
          en: "Cache the popular-courses list for five minutes, invalidate it automatically when a course or enrollment is saved via a signal, measure query counts before and after, and test that an edit appears immediately rather than after the timeout.",
        },
        requirements: {
          ar: [
            "مفتاح موصوف مُصدَّر ومهلة صريحة في الإعداد أو الاستدعاء.",
            "إبطال عند `post_save` للدورة والتسجيل معًا.",
            "اختبار: تعديل ثم طلب يعكس التعديل فورًا.",
          ],
          en: [
            "A descriptive versioned key and explicit timeout.",
            "Invalidation on `post_save` of both course and enrollment.",
            "A test: edit, then a request reflecting the edit immediately.",
          ],
        },
        hint: {
          ar: "في الاختبارات استخدم خلفية ذاكرة محلية وافرغها في `setUp` حتى لا تتسرب حالة بين الاختبارات فتخدعك النتائج.",
          en: "In tests use a local-memory backend and clear it in `setUp` so state never leaks between tests and deceives your results.",
        },
        solution: {
          language: "python",
          code: `# courses/services.py
from django.core.cache import cache
from django.db.models import Count

from .models import Course

POPULAR_KEY = "courses:popular:v1"


def popular_courses(limit: int = 5):
    cached = cache.get(POPULAR_KEY)
    if cached is not None:
        return cached
    result = list(
        Course.objects.filter(is_published=True)
        .annotate(student_count=Count("enrollments"))
        .order_by("-student_count")[:limit]
        .values("id", "title", "student_count")
    )
    cache.set(POPULAR_KEY, result, timeout=300)
    return result


# courses/signals.py - legitimate signal use: cache invalidation
# reacting to model changes from anywhere in the codebase.
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Course, Enrollment
from .services import POPULAR_KEY
from django.core.cache import cache


@receiver(post_save, sender=Course, dispatch_uid="courses.invalidate_popular")
@receiver(post_save, sender=Enrollment,
          dispatch_uid="enrollments.invalidate_popular")
def invalidate_popular(sender, **kwargs):
    cache.delete(POPULAR_KEY)


# Measured: first call 1 query, cached calls 0 queries,
# and after any course/enrollment save the next call is fresh.`,
          explanation: {
            ar: "إشارة في موضعها المشروع: إبطال ذاكرة عند تغيّر بيانات من أي موضع، فتجتمع السرعة والحداثة دون انتظار المهلة.",
            en: "A signal in its legitimate place: invalidating cache when data changes from anywhere, combining speed and freshness without waiting out the timeout.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوسائط طبقات حول كل طلب واستجابة، وترتيبها سلوك: دخول من الأعلى وخروج بالعكس واعتماديات بين الطبقات.",
      "الإشارات فك ارتباط مع كود لا تملكه، لا مكان لمنطق نموذجك الجوهري الذي يجب أن يبقى صريحًا.",
      "تسجيل المستقبِلات في `ready()` مع `dispatch_uid` مرة واحدة، وحذر من غياب الإشارة عن الحفظ الجماعي.",
      "التخزين المؤقت مستويات من قيمة واحدة إلى موقع كامل، وأصعب أجزائه الإبطال لا التخزين.",
      "لا بيانات مستخدم بمفتاح عام أبدًا، وقس أثر التخزين والوسائط قبل اعتمادها وبعده.",
    ],
    takeawaysEn: [
      "Middleware layers wrap every request and response, and their order is behavior: inbound top-down, outbound reversed, with inter-layer dependencies.",
      "Signals decouple from code you do not own; they are not the place for your model's essential logic, which must stay explicit.",
      "Register receivers once in `ready()` with `dispatch_uid`, and beware signals missing bulk saves.",
      "Caching levels run from one value to a whole site, and its hardest part is invalidation, not storing.",
      "Never cache user data under a general key, and measure middleware and caching impact before and after adopting them.",
    ],
    glossary: [
      {
        term: "Middleware",
        definition: {
          ar: "طبقة تعترض كل طلب واستجابة لمهام عرضية كالجلسات والأمان والقياس، بترتيب حاكم في القائمة.",
          en: "A layer intercepting every request and response for cross-cutting concerns like sessions, security, and timing, in governing list order.",
        },
      },
      {
        term: "Signal",
        definition: {
          ar: "آلية إشعار مفكوكة: مرسِل يعلن حدثًا ومستقبِلات مسجلة تتصرف دون معرفة متبادلة.",
          en: "A decoupled notification mechanism: a sender announces an event and registered receivers act without mutual knowledge.",
        },
      },
      {
        term: "Receiver",
        definition: {
          ar: "دالة مسجلة تستجيب لإشارة بعينها، تُسجَّل مرة واحدة في `ready()` مع `dispatch_uid`.",
          en: "A registered function responding to a specific signal, registered once in `ready()` with a `dispatch_uid`.",
        },
      },
      {
        term: "Cache Invalidation",
        definition: {
          ar: "إبطال قيمة مخزّنة عند تغيّر بياناتها الأصلية حتى لا تُقدَّم بيانات قديمة بثقة.",
          en: "Discarding a cached value when its underlying data changes so stale data is never served confidently.",
        },
      },
      {
        term: "Cache Hit Rate",
        definition: {
          ar: "نسبة الطلبات التي وجدت القيمة في الذاكرة المؤقتة؛ مقياس جدوى التخزين الحقيقية.",
          en: "The share of requests finding the value in cache; the measure of caching's real worth.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# middleware-cache-demo.py - onion layers + cache get-or-compute
# (pure-Python simulation; no Django needed to run this file)
import time


def timing_middleware(get_response):
    def middleware(request):
        started = time.perf_counter()
        response = get_response(request)
        response["headers"]["X-Response-Time-Ms"] = (
            f"{(time.perf_counter() - started) * 1000:.1f}")
        return response
    return middleware


def auth_middleware(get_response):
    def middleware(request):
        if request["path"].startswith("/my/") and not request.get("user"):
            return {"status": 302, "body": "to login", "headers": {}}
        return get_response(request)
    return middleware


def view(request):
    return {"status": 200, "body": f"hello {request.get('user')}",
            "headers": {}}


# Layers wrap like an onion: timing outermost, then auth, then view.
handler = timing_middleware(auth_middleware(view))
print(handler({"path": "/my/courses/", "user": None})["status"])
response = handler({"path": "/my/courses/", "user": "layla"})
print(response["status"], response["body"],
      "timed:", "X-Response-Time-Ms" in response["headers"])


# Cache: get-or-compute with explicit invalidation.
cache = {}
computations = 0


def popular_courses():
    global computations
    if "popular" not in cache:
        computations += 1
        cache["popular"] = ["Django", "Python"]  # expensive query stand-in
    return cache["popular"]


print(popular_courses(), popular_courses(), "computations:", computations)
cache.pop("popular")  # invalidation on data change
print(popular_courses(), "computations after invalidation:", computations)

# Output:
# 302
# 200 hello layla timed: True
# ['Django', 'Python'] ['Django', 'Python'] computations: 1
# ['Django', 'Python'] computations after invalidation: 2`,
    quiz: [
      {
        questionAr:
          "وسيط مخصص يقرأ `request.user` ليتخذ قرارًا، لكنه موضوع في أول قائمة `MIDDLEWARE` قبل وسيطي الجلسة والمصادقة، فيتصرف دائمًا كأن المستخدم مجهول. ما السبب والعلاج؟",
        questionEn:
          "Custom middleware reads `request.user` to decide, but sits first in the `MIDDLEWARE` list before session and auth middleware, so it always behaves as if the user were anonymous. What is the cause and cure?",
        optionsAr: [
          "الوسائط المخصصة لا تستطيع قراءة المستخدم أصلًا",
          "ترتيب القائمة سلوك: `request.user` يضعه `AuthenticationMiddleware` الذي لم يعمل بعد في موضعه الحالي؛ العلاج نقل الوسيط إلى ما بعد وسيط المصادقة",
          "يجب إعادة تشغيل الخادم بعد كل تعديل وسيط",
          "الجلسات معطلة في المشروع حتمًا",
        ],
        optionsEn: [
          "Custom middleware cannot read the user at all",
          "List order is behavior: `request.user` is set by `AuthenticationMiddleware`, which has not run yet at this position; the cure is moving the middleware after auth middleware",
          "The server must restart after every middleware edit",
          "Sessions are necessarily disabled in the project",
        ],
        answer: 1,
        explanationAr:
          "الطلب يعبر الطبقات من الأعلى إلى الأسفل، فما لم يعمل بعد لا أثر له؛ الوسائط المخصصة تقرأ المستخدم عاديًا بعد طبقة المصادقة، وإعادة التشغيل لا تصلح ترتيبًا خاطئًا.",
        explanationEn:
          "Requests pass layers top to bottom, so what has not run yet has no effect; custom middleware reads the user fine after the auth layer, and restarting does not fix wrong order.",
      },
      {
        questionAr:
          "منطق تحديث مخزون عند تأكيد طلب شراء وُضع داخل إشارة `post_save` على نموذج الطلب، ففاتته عمليات تحديث جماعية وفاجأ مطوّرين جددًا. ما الحكم الهندسي؟",
        questionEn:
          "Stock-update logic on order confirmation was placed in a `post_save` signal on the order model; bulk updates missed it and new developers were surprised. What is the engineering judgment?",
        optionsAr: [
          "الإشارات معطلة في Django ويجب تجنبها مطلقًا",
          "يجب إضافة إشارات أكثر لتغطية كل المسارات",
          "هذا منطق جوهري لنموذج تملكه، مكانه طبقة خدمة صريحة تستدعيها مواضع التأكيد، لا إشارة خفية تفوتها العمليات الجماعية؛ الإشارات لفك الارتباط مع كود لا تملكه",
          "المشكلة في تسمية الإشارة فقط",
        ],
        optionsEn: [
          "Signals are broken in Django and must be avoided entirely",
          "More signals should be added to cover every path",
          "This is essential logic of a model you own; it belongs in an explicit service layer called by confirmation sites, not a hidden signal bulk operations miss; signals are for decoupling from code you do not own",
          "The problem is only the signal's naming",
        ],
        answer: 2,
        explanationAr:
          "الإشارات أداة مشروعة في موضعها — ملف شخصي عند إنشاء مستخدم، إبطال ذاكرة — لكن المنطق الجوهري الصريح قابل للتتبّع والاختبار ويغطي كل المسارات.",
        explanationEn:
          "Signals are legitimate in their place—profile on user creation, cache invalidation—but essential explicit logic is traceable, testable, and covers every path.",
      },
      {
        questionAr:
          "صفحة «حسابي» خُزّنت بـ`cache_page` لتحسين الأداء، فبدأ مستخدمون يرون بيانات غيرهم. ما الخطأ والعلاج؟",
        questionEn:
          "A 'My account' page was cached with `cache_page` for performance, and users began seeing each other's data. What is the error and cure?",
        optionsAr: [
          "محتوى يختلف باختلاف المستخدم خُزّن بمفتاح عام فخدم أول نسخة للجميع؛ العلاج إلغاء تخزين الصفحة الشخصية أو مفتاح لكل مستخدم أو أجزاء عامة فقط، مع مراجعة كل تخزين كامل",
          "الذاكرة المؤقتة صغيرة؛ العلاج تكبيرها",
          "المهلة طويلة؛ العلاج تقصيرها إلى ثانية واحدة",
          "المتصفحات تخلط الكوكيز؛ العلاج تغيير المتصفح",
        ],
        optionsEn: [
          "Per-user content was cached under a general key, serving the first copy to everyone; the cure is removing personal-page caching, per-user keys, or public fragments only, auditing every full-page cache",
          "The cache is too small; the cure is enlarging it",
          "The timeout is long; the cure is shortening it to one second",
          "Browsers mix cookies; the cure is switching browsers",
        ],
        answer: 0,
        explanationAr:
          "تسريب بيانات شخصية عبر ذاكرة عامة من أخطر أخطاء التخزين؛ حجم الذاكرة والمهلة لا يصلحان مفتاحًا خاطئ النطاق، والمتصفح بريء هنا.",
        explanationEn:
          "Personal-data leakage through a general cache is among caching's most dangerous errors; cache size and timeout do not fix a wrongly scoped key, and the browser is innocent here.",
      },
      {
        questionAr:
          "قائمة دورات شائعة مخزّنة بمهلة ساعة، ونشر دورة جديدة لا يظهر فيها إلا بعد ساعة فيشتكي المحررون. ما التصميم الأصح؟",
        questionEn:
          "A popular-courses list is cached with a one-hour timeout, and a newly published course does not appear for an hour, angering editors. What is the sounder design?",
        optionsAr: [
          "إلغاء التخزين المؤقت نهائيًا من المشروع",
          "مهلة من ثانية واحدة تجمع السرعة والحداثة",
          "إخبار المحررين أن ينتظروا ساعة دائمًا",
          "إبطال صريح عند تغيّر البيانات: حذف مفتاح القائمة في طبقة الخدمة أو عبر إشارة `post_save` على الدورة، مع مهلة معقولة شبكة أمان لا آلية حداثة وحيدة",
        ],
        optionsEn: [
          "Removing caching from the project entirely",
          "A one-second timeout combining speed and freshness",
          "Telling editors to always wait an hour",
          "Explicit invalidation on data change: deleting the list key in the service layer or via a `post_save` signal on the course, with a reasonable timeout as safety net, not the sole freshness mechanism",
        ],
        answer: 3,
        explanationAr:
          "الإبطال عند التعديل يجمع سرعة الذاكرة وحداثة فورية؛ إلغاء التخزين يرمي فائدة مثبتة، ومهلة الثانية تخزين شكلي، وانتظار المحررين ليس تصميمًا.",
        explanationEn:
          "Invalidation on edit combines cache speed with immediate freshness; removing caching discards proven benefit, a one-second timeout is nominal caching, and making editors wait is not a design.",
      },
    ],
  },
  {
    slug: "django-security-hardening-unit-2-project",
    titleAr:
      "التحصين الأمني: `CSRF` و`XSS` وحقن `SQL` وخطف النقر وإعدادات الإنتاج الآمنة + مشروع الوحدة الثانية",
    titleEn:
      "Security hardening: CSRF, XSS, SQL injection, clickjacking, and secure production settings + Unit 2 project",
    summaryAr:
      "خاتمة الوحدة الثانية بمنظومة دفاع Django 5.x كاملة: حماية `CSRF` بالرموز والكوكيز ومتى يُستخدم `csrf_exempt` بحذر شديد، منع `XSS` بالهروب التلقائي في القوالب وخطورة `|safe` و`mark_safe`، منع حقن `SQL` بمعاملات `ORM` وخطورة `raw` و`extra` مع مدخلات غير معقّمة، حماية خطف النقر (`Clickjacking`) بترويسة `X-Frame-Options`، إعدادات إنتاج آمنة (`DEBUG=False` و`ALLOWED_HOSTS` و`HTTPS` وكوكيز آمنة و`HSTS`) يفحصها `manage.py check --deploy`، ثم مشروع وحدة متكامل يجمع المصادقة والصلاحيات والعروض الأصنافية والأداء والتحصين.",
    summaryEn:
      "Closing Unit 2 with Django 5.x's complete defense system: CSRF protection via tokens and cookies and when `csrf_exempt` is used with extreme caution; XSS prevention via template autoescaping and the danger of `|safe` and `mark_safe`; SQL injection prevention via ORM parameterization and the danger of `raw` and `extra` with unsanitized input; clickjacking protection via the `X-Frame-Options` header; secure production settings (`DEBUG=False`, `ALLOWED_HOSTS`, HTTPS, secure cookies, HSTS) verified by `manage.py check --deploy`; then a complete unit project combining auth, permissions, class-based views, performance, and hardening.",
    duration: "120 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/security/",
    prerequisitesAr: [
      "وحدة Django الثانية كاملة: المصادقة والجلسات والصلاحيات والعروض الأصنافية والوسائط.",
      "نماذج وقوالب الوحدة الأولى: `{% csrf_token %}` ورسم المتغيرات في القوالب.",
      "إعدادات البيئات والأسرار من درس الإعدادات: `SECRET_KEY` و`DEBUG` ومتغيرات البيئة.",
    ],
    prerequisitesEn: [
      "All of Django Unit 2: authentication, sessions, permissions, class-based views, and middleware.",
      "Unit 1 forms and templates: `{% csrf_token %}` and rendering variables in templates.",
      "Environment settings and secrets from the settings lesson: `SECRET_KEY`, `DEBUG`, and environment variables.",
    ],
    objectivesAr: [
      "شرح هجوم `CSRF` وآلية دفاع Django بالرمز والكوكي وفحص الأصل، وحدود `csrf_exempt` الآمنة.",
      "منع `XSS` بالهروب التلقائي وفهم متى يصبح `|safe` ثغرة وكيف تُعقَّم محتويات غنية عند الحاجة.",
      "منع حقن `SQL` بمعاملات `ORM` واستخدام `raw` بمعاملات مرتبطة لا بدمج نصي أبدًا.",
      "تفعيل حماية خطف النقر وترويسات الأمان عبر الوسائط والإعدادات المدمجة.",
      "ضبط إعدادات إنتاج آمنة والتحقق منها بـ`check --deploy`، وتجميع كل ذلك في مشروع الوحدة.",
    ],
    objectivesEn: [
      "Explain the CSRF attack and Django's token, cookie, and origin-check defense, plus the safe limits of `csrf_exempt`.",
      "Prevent XSS via autoescaping, understand when `|safe` becomes a hole, and how rich content is sanitized when needed.",
      "Prevent SQL injection via ORM parameterization and use `raw` with bound parameters, never string interpolation.",
      "Enable clickjacking protection and security headers via built-in middleware and settings.",
      "Configure secure production settings verified by `check --deploy`, and assemble everything in the unit project.",
    ],
    explanationAr: [
      "أمن Django ليس إضافة خارجية بل طبقات مدمجة تعمل افتراضيًا إن لم تعطّلها، وفهم كل طبقة يمنعك من هدمها بحسن نية. **هجوم تزوير الطلبات عبر المواقع (`CSRF`)**: موقع خبيث يجعل متصفح ضحية مسجلة الدخول عندك يرسل طلب `POST` إلى موقعك — تحويل مال أو تغيير بريد — مستغلًا أن المتصفح يرفق كوكيز الجلسة تلقائيًا. دفاع Django: كل نموذج `POST` يحمل رمزًا سريًا عشوائيًا عبر `{% csrf_token %}` مرتبطًا بجلسة المستخدم، ووسيط `CsrfViewMiddleware` يرفض أي `POST` بلا رمز مطابق بـ`403`، لأن الموقع الخبيث لا يستطيع قراءة الرمز من صفحتك بفضل سياسة الأصل نفسه (`Same-Origin Policy`)، مع فحص إضافي لترويسة الأصل على `HTTPS`. استثناء `csrf_exempt` مشروع فقط لواجهات برمجية تتحقق بآلية أخرى كرموز `API` لا بالكوكيز، وكل استخدام له يجب أن يكون موثّق السبب ومراجَعًا؛ أما تعطيل الوسيط كله فهدم للطبقة كاملة.",
      "**البرمجة عبر المواقع (`XSS`)**: مهاجم يحقن شيفرة `JavaScript` في محتوى يعرضه موقعك — تعليق أو اسم مستخدم — فتعمل في متصفحات الضحايا بصلاحيات جلستهم، تسرق بيانات أو تتصرف باسمهم. دفاع Django الأساسي **الهروب التلقائي (`Autoescaping`)** في القوالب: كل متغير يُرسم مهربًا من رموز `HTML` الخطرة فيتحول `<script>` المدخل إلى نص مرئي غير منفّذ. الثغرة تُفتح يدويًا حين تستخدم مرشح `|safe` أو دالة `mark_safe` على محتوى قادم من المستخدم ظنًا أنه «`HTML` مقصود»؛ القاعدة: لا `safe` إلا على محتوى أنتجته أنت أو عقّمته مكتبة تعقيم متخصصة مثل `bleach` بقائمة وسوم مسموحة ضيقة. ويكمل الدفاع كوكي جلسة `HttpOnly` الذي يمنع `JavaScript` من قراءة مفتاح الجلسة حتى لو نجح حقن ما، وسياسة أمان محتوى (`Content Security Policy`) كطبقة إضافية عند نضج المشروع.",
      '**حقن `SQL` (`SQL Injection`)**: مدخل مستخدم يُدمج نصيًا داخل استعلام فيغيّر منطق الاستعلام نفسه — تجاوز تسجيل دخول أو سحب جداول كاملة. دفاع Django أن `ORM` يبني الاستعلامات بمعاملات مرتبطة (`Parameterized Queries`): القيم تسافر منفصلة عن نص الاستعلام فلا تستطيع كسر بنيته مهما احتوت من علامات اقتباس أو كلمات محجوزة، ولهذا كل `filter` و`exclude` وبحث شرطتين آمن افتراضيًا. الخطر يعود حين تكتب `SQL` يدويًا: `Course.objects.raw(...)` و`extra(where=[...])` و`connection.cursor()` آمنة فقط إن مرّرت القيم معاملات مرتبطة بعلامات `%s` ووسائط منفصلة، وكارثية إن دمّجتها بتنسيق نصي `f"...{user_input}..."`. القاعدة بلا استثناء: لا دمج نصي لمدخل مستخدم داخل `SQL` أبدًا، وإن اضطررت لاستعلام يدوي فالمعاملات المرتبطة ومراجعة أمنية.',
      "طبقات أخيرة تكمل التحصين: **خطف النقر (`Clickjacking`)** يضع موقعك داخل إطار (`iframe`) شفاف على صفحة خبيثة فينقر الضحية أزرارك ظانًا أنه ينقر شيئًا آخر؛ دفاعه ترويسة `X-Frame-Options: DENY` أو `SAMEORIGIN` يضيفها `XFrameOptionsMiddleware` المدمج افتراضيًا. و**إعدادات الإنتاج الآمنة**: `DEBUG=False` حتمًا، و`ALLOWED_HOSTS` صريحة، و`SECRET_KEY` قوية من البيئة، وفرض `HTTPS` بـ`SECURE_SSL_REDIRECT` وكوكيز `SESSION_COOKIE_SECURE` و`CSRF_COOKIE_SECURE` وترويسة `Strict-Transport-Security` عبر `SECURE_HSTS_SECONDS` بعد التأكد من عمل `HTTPS`، و`SECURE_CONTENT_TYPE_NOSNIFF` وسياسة إحالة (`Referrer Policy`) محافظة. وأداة التحقق الجاهزة `python manage.py check --deploy` تفحص إعداداتك بقائمة تحذيرات أمنية رسمية؛ اجعلها نظيفة قبل كل نشر، واعتبر أي تحذير متبقٍّ قرارًا موثّقًا لا إهمالًا. مشروع الوحدة في القسم الأخير يجمع كل خيوط الوحدة في تطبيق واحد محصّن.",
    ],
    explanationEn: [
      "Django security is not an external add-on but built-in layers working by default unless you disable them, and understanding each layer stops you demolishing it with good intentions. **Cross-Site Request Forgery (CSRF)**: a malicious site makes a victim's browser, logged in at your site, send a POST request to your site—transferring money or changing an email—exploiting that the browser attaches session cookies automatically. Django's defense: every POST form carries a secret random token via `{% csrf_token %}` bound to the user's session, and `CsrfViewMiddleware` rejects any POST without a matching token with 403, because the malicious site cannot read the token from your page thanks to the same-origin policy, with an additional origin-header check on HTTPS. The `csrf_exempt` exception is legitimate only for APIs authenticating by another mechanism such as API tokens rather than cookies, and every use must be documented and reviewed; disabling the middleware entirely demolishes the whole layer.",
      "**Cross-Site Scripting (XSS)**: an attacker injects JavaScript into content your site displays—a comment or username—so it runs in victims' browsers with their session's privileges, stealing data or acting in their name. Django's core defense is **autoescaping** in templates: every variable renders escaped from dangerous HTML characters, turning an entered `<script>` into visible, non-executing text. The hole opens manually when you use the `|safe` filter or `mark_safe` on user-supplied content imagining it is 'intended HTML'; the rule: no `safe` except on content you produced yourself or sanitized with a specialized library such as `bleach` with a narrow allowed-tags list. The defense is completed by the `HttpOnly` session cookie preventing JavaScript from reading the session key even if some injection succeeds, and a Content Security Policy as an extra layer when the project matures.",
      "**SQL injection**: user input interpolated textually into a query changes the query's own logic—bypassing login or extracting whole tables. Django's defense is that the ORM builds queries with bound parameters: values travel separately from the query text and cannot break its structure whatever quotes or reserved words they contain, which is why every `filter`, `exclude`, and double-underscore lookup is safe by default. Danger returns when you write SQL manually: `Course.objects.raw(...)`, `extra(where=[...])`, and `connection.cursor()` are safe only if you pass values as bound parameters with `%s` placeholders and separate arguments, and catastrophic if you interpolate them with string formatting like `f\"...{user_input}...\"`. The exceptionless rule: never string-interpolate user input into SQL, and if manual SQL is unavoidable, bound parameters plus security review.",
      "Final layers complete the hardening: **clickjacking** places your site inside a transparent iframe on a malicious page so the victim clicks your buttons believing they click something else; its defense is the `X-Frame-Options: DENY` or `SAMEORIGIN` header added by the built-in `XFrameOptionsMiddleware` by default. And **secure production settings**: `DEBUG=False` without exception, explicit `ALLOWED_HOSTS`, a strong `SECRET_KEY` from the environment, forcing HTTPS with `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE` and `CSRF_COOKIE_SECURE` cookies, the `Strict-Transport-Security` header via `SECURE_HSTS_SECONDS` after confirming HTTPS works, `SECURE_CONTENT_TYPE_NOSNIFF`, and a conservative referrer policy. The ready verification tool `python manage.py check --deploy` audits your settings against an official security-warning list; make it clean before every deployment, and treat any remaining warning as a documented decision, not neglect. The unit project in the final section gathers all the unit's threads into one hardened application.",
    ],
    sections: [
      {
        title: {
          ar: "دفاعات الطبقات: `CSRF` و`XSS` وحقن `SQL` في الكود",
          en: "Layer defenses: CSRF, XSS, and SQL injection in code",
        },
        paragraphs: {
          ar: [
            "ثلاثة أمثلة متقابلة تلخص فلسفة الدفاع: نموذج `POST` برمز `CSRF` يرفض الطلبات المزورة، ومتغير قالب مهرب تلقائيًا يعطّل حقن الشيفرة، واستعلام `ORM` بمعاملات مرتبطة يعطّل حقن `SQL`. لاحظ النمط المشترك: الحماية افتراضية تعمل دون جهد منك، والثغرات تُفتح بأفعال يدوية صريحة — حذف الرمز، إضافة `|safe`، دمج نصي في استعلام — ولهذا مراجعة الكود الأمنية تبحث عن هذه الأفعال الثلاثة أولًا في أي تغيير. وطلبات `AJAX` من شيفرتك أنت ترسل الرمز ترويسة `X-CSRFToken` مقروءًا من الكوكي، فتعمل الحماية مع الواجهات التفاعلية دون تعطيلها.",
            "وإن احتجت محتوى غنيًا من المستخدم — تنسيق دروس بعناوين وروابط — فالطريق تعقيم بمكتبة متخصصة بقائمة بيضاء ضيقة للوسوم والسمات، ثم `mark_safe` على الناتج المعقّم فقط، مع اختبارات تحاول الحقن وتؤكد التعطيل. وإن احتجت استعلامًا يدويًا لأداء أو تعقيد، فالمعاملات المرتبطة دائمًا ومراجعة ثانية من عين أخرى. الأمان هنا ليس خوفًا بل انضباط حدود: كل مدخل مستخدم عدو محتمل حتى يعبر طبقة الدفاع المخصصة له.",
          ],
          en: [
            "Three paired examples summarize the defense philosophy: a POST form with a CSRF token rejecting forged requests, an autoescaped template variable neutralizing script injection, and an ORM query with bound parameters neutralizing SQL injection. Note the shared pattern: protection is default and effortless, and holes open through explicit manual acts—removing the token, adding `|safe`, string-interpolating a query—which is why security code review searches for these three acts first in any change. AJAX requests from your own code send the token as an `X-CSRFToken` header read from the cookie, so protection works with interactive frontends without disabling it.",
            "If you need rich user content—lesson formatting with headings and links—the path is sanitizing with a specialized library under a narrow whitelist of tags and attributes, then `mark_safe` on the sanitized output only, with tests attempting injection and asserting neutralization. If you need a manual query for performance or complexity, bound parameters always and a second pair of eyes. Security here is not fear but boundary discipline: every user input is a potential enemy until it crosses its dedicated defense layer.",
          ],
        },
        code: {
          language: "python",
          snippet: `# 1) CSRF: every POST form carries the token; middleware rejects forgeries.
# templates/courses/enroll.html
#   <form method="post" action="{% url 'course-enroll' course.pk %}">
#     {% csrf_token %}
#     <button type="submit">Enroll</button>
#   </form>
# A cross-site forged POST has no valid token -> 403 Forbidden.
# AJAX from your own JS sends it as a header instead:
#   fetch(url, {method: "POST",
#               headers: {"X-CSRFToken": getCookie("csrftoken")}})

# 2) XSS: autoescaping neutralizes injected markup by default.
# templates/courses/detail.html
#   <h1>{{ course.title }}</h1>            {# escaped: always safe #}
#   <div>{{ course.description }}</div>    {# escaped: always safe #}
#   <div>{{ comment.body|safe }}</div>     {# DANGER: user HTML executes! #}
# Rich text path: sanitize with a whitelist library first, then mark safe.
#   import bleach
#   clean = bleach.clean(raw, tags=["p", "strong", "a"],
#                        attributes={"a": ["href"]})

# 3) SQL injection: ORM parameters are bound, never interpolated.
from .models import Course

term = request.GET.get("q", "")
safe = Course.objects.filter(title__icontains=term)  # bound parameter

# Manual SQL only with bound parameters - NEVER string formatting:
#   Course.objects.raw(
#       "SELECT * FROM courses_course WHERE title LIKE %s",
#       [f"%{term}%"],            # value travels separately from SQL text
#   )
#   # CATASTROPHIC, never write this:
#   # Course.objects.raw(f"SELECT * FROM courses WHERE title = '{term}'")`,
          explanation: {
            ar: "ثلاث طبقات دفاع افتراضية وثلاثة أفعال يدوية تفتحها؛ مراجعة الأمان تبدأ بالبحث عن حذف الرمز و`|safe` والدمج النصي.",
            en: "Three default defense layers and three manual acts that open them; security review starts by searching for removed tokens, `|safe`, and string interpolation.",
          },
          expectedOutput: `Forged cross-site POST (no token)      -> 403 Forbidden
Comment body "<script>alert(1)</script>" rendered as visible text:
  &lt;script&gt;alert(1)&lt;/script&gt;   (never executes)
Search term "' OR '1'='1" via ORM filter:
  treated as a literal title search -> 0 results, no bypass`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة مراجعة: ابحث عن الأفعال الثلاثة التي تفتح الثغرات",
            en: "Review rule: search for the three acts that open holes",
          },
          body: {
            ar: "في أي تغيير يمس النماذج أو القوالب أو الاستعلامات، ابحث نصيًا عن `csrf_exempt` و`|safe` و`mark_safe` و`raw(` و`extra(` ودمج نصي داخل `SQL`. كل ظهور يحتاج تبريرًا موثّقًا واختبارًا، وغياب التبرير يعني رفض التغيير.",
            en: "In any change touching forms, templates, or queries, text-search for `csrf_exempt`, `|safe`, `mark_safe`, `raw(`, `extra(`, and string interpolation inside SQL. Every occurrence needs documented justification and a test; absence of justification means rejecting the change.",
          },
        },
      },
      {
        title: {
          ar: "إعدادات إنتاج آمنة وفحص النشر الرسمي",
          en: "Secure production settings and the official deploy check",
        },
        paragraphs: {
          ar: [
            "إعدادات الإنتاج الآمنة قائمة قصيرة حاسمة تُقرأ من البيئة وتُفعَّل كلها معًا: إيقاف التصحيح، نطاقات مسموحة صريحة، فرض `HTTPS` وتحويل غير المشفر إليه، كوكيز جلسة و`CSRF` مشفرة النقل فقط، ترويسة نقل صارم `HSTS` بعد التأكد من سلامة شهادة `HTTPS` لأنها تُلزم المتصفحات بالمشفر لاحقًا، ومنع تخمين نوع المحتوى، وسياسة إحالة محافظة لا تسرّب مسارات داخلية لمواقع خارجية. وسيط `SecurityMiddleware` في مقدمة القائمة يطبق كثيرًا من هذه الترويسات والتحويلات، ووسيط خطف النقر يضيف ترويسة الإطارات؛ تأكد من وجودهما وترتيبهما.",
            "أداة التحقق الرسمية `python manage.py check --deploy` تفحص هذه الإعدادات وغيرها وتصدر تحذيرات مرقمة (`security.W001` وما بعدها) لكل نقص. اجعلها جزءًا من خطوات النشر: تشغيلها بإعدادات الإنتاج الفعلية، ومعالجة كل تحذير أو توثيق سبب قبوله، وعدم النشر بتحذيرات مجهولة. وتذكّر أن الفحص يراجع الإعدادات لا منطق تطبيقك؛ صلاحياتك وعزل بياناتك ومراجعة الأفعال الثلاثة مسؤوليات تبقى عليك مهما نظف الفحص.",
          ],
          en: [
            "Secure production settings are a short decisive list read from the environment and enabled all together: debug off, explicit allowed hosts, forcing HTTPS and redirecting unencrypted traffic to it, session and CSRF cookies over encrypted transport only, the Strict Transport Security header after confirming the HTTPS certificate is sound because it binds browsers to encrypted connections thereafter, content-type sniffing prevention, and a conservative referrer policy leaking no internal paths to external sites. `SecurityMiddleware` at the list's front applies many of these headers and redirects, and the clickjacking middleware adds the framing header; verify both exist and their order.",
            "The official verification tool `python manage.py check --deploy` audits these settings and more, issuing numbered warnings (`security.W001` onwards) for each gap. Make it part of deployment steps: run it with actual production settings, fix every warning or document why it is accepted, and never deploy with unknown warnings. Remember the check reviews settings, not your application logic; your permissions, data isolation, and three-act review remain your responsibilities however clean the check.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - production hardening (values from environment)
import os

DEBUG = False  # never True in production: error pages leak internals
ALLOWED_HOSTS = os.environ["DJANGO_ALLOWED_HOSTS"].split(",")
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]  # long, random, per-env

# Force encrypted transport everywhere.
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True   # session cookie only over HTTPS
CSRF_COOKIE_SECURE = True      # CSRF cookie only over HTTPS
SECURE_HSTS_SECONDS = 31536000  # 1 year; enable after HTTPS proven
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True

# Browser hardening headers (applied by SecurityMiddleware).
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "same-origin"
# Clickjacking: XFrameOptionsMiddleware sends X-Frame-Options: DENY
# by default; relax only deliberately:
# X_FRAME_OPTIONS = "SAMEORIGIN"

# Behind a TLS-terminating reverse proxy, tell Django the original
# scheme was HTTPS (only when the proxy is trusted and strips spoofing):
# SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

# Verify before every deploy:
#   python manage.py check --deploy
#   -> System check identified no issues (0 silenced).`,
          explanation: {
            ar: "قائمة تحصين إنتاج كاملة من البيئة مع فحص رسمي يتحقق منها؛ كل تحذير متبقٍّ قرار موثّق لا إهمال صامت.",
            en: "A complete production hardening list from the environment with an official check verifying it; every remaining warning is a documented decision, not silent neglect.",
          },
          expectedOutput: `$ python manage.py check --deploy   # with weak settings
WARNINGS:
?: (security.W004) You have not set a value for SECURE_HSTS_SECONDS...
?: (security.W008) Your SECURE_SSL_REDIRECT setting is not set to True...
?: (security.W012) SESSION_COOKIE_SECURE is not set to True...
?: (security.W018) You should not have DEBUG set to True in deployment.

$ python manage.py check --deploy   # after hardening above
System check identified no issues (0 silenced).`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فعّل `HSTS` بعد إثبات `HTTPS` لا قبله",
            en: "Warning: enable HSTS after proving HTTPS, not before",
          },
          body: {
            ar: "ترويسة النقل الصارم تُلزم متصفحات الزوار بـ`HTTPS` لمدة المهلة؛ إن كانت شهادتك أو إعدادك معطوبًا حبست زوارك خارج موقعك حتى تنتهي المهلة. أثبت `HTTPS` سليمًا أولًا، ثم فعّل `HSTS` بمهلة قصيرة وارفعها تدريجيًا.",
            en: "The Strict Transport Security header binds visitors' browsers to HTTPS for the timeout duration; if your certificate or setup is broken, you lock visitors out until it expires. Prove HTTPS sound first, then enable HSTS with a short timeout and raise it gradually.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة الثانية: منصة دورات محصّنة متكاملة",
          en: "Unit 2 project: a complete hardened course platform",
        },
        paragraphs: {
          ar: [
            "مشروع الوحدة يجمع خيوطها كلها في تطبيق واحد: نموذج مستخدم مخصص من اليوم الأول، تسجيل ودخول وخروج وإعادة تعيين بالعروض الجاهزة وقوالب بهويتك، مجموعات أدوار بصلاحيات أقل امتياز وصلاحية نشر مخصصة، عروض أصنافية عامة بخلائط حماية وعزل ملكية في `get_queryset`، قائمة دورات بلا `N+1` وإحصاءات بتعليق وتجميع، وسيط قياس وتتبّع، ذاكرة مؤقتة لقائمة شائعة تُبطَل بالإشارة، وتحصين كامل يمرّ بفحص النشر نظيفًا. هذا ليس تمرينًا إضافيًا بل إثبات أن الطبقات تعمل معًا: مصادقة تجيب من أنت، وتفويض يجيب ما المسموح، وأداء يقاس، وأمان افتراضي لا يُهدم.",
            "ابنِ المشروع بترتيب الطبقات واختبر كل طبقة قبل التي فوقها: مستخدم وتجزئة، ثم جلسات وتدفقات، ثم أدوار وصلاحيات، ثم عروض وعزل، ثم أداء وقياس، ثم تحصين وفحص نشر. واكتب اختبارات للحالات العدائية لا السعيدة فقط: زائر يطلب صفحة محمية، طالب ينشر دورة، مدرّس يعدّل دورة غيره، طلب مزور بلا رمز، تعليق بحقن شيفرة، بحث بحقن `SQL`. مشروع يجتاز هذه الاختبارات جاهز أساسًا لوحدة واجهات برمجية ونشر لاحقة، ومنصة أكاديمية سند نفسها تبنى على هذه الطبقات بعينها.",
          ],
          en: [
            "The unit project gathers all its threads into one application: a custom user model from day one; registration, login, logout, and reset via ready-made views with your branded templates; role groups with least-privilege permissions and a custom publish permission; generic class-based views with protection mixins and ownership isolation in `get_queryset`; a course list without N+1 and statistics via annotation and aggregation; timing and tracing middleware; a cached popular list invalidated by signal; and full hardening passing the deploy check clean. This is not an extra exercise but proof the layers work together: authentication answering who you are, authorization answering what is allowed, performance measured, and default security undemolished.",
            "Build the project in layer order, testing each layer before the one above: user and hashing, then sessions and flows, then roles and permissions, then views and isolation, then performance and measurement, then hardening and deploy check. Write tests for adversarial cases, not only happy ones: a guest requesting a protected page, a student publishing a course, an instructor editing another's course, a forged token-less request, a comment with script injection, a search with SQL injection. A project passing these tests is a ready foundation for a later API and deployment unit, and Sanad Academy's own platform is built on these very layers.",
          ],
        },
        code: {
          language: "python",
          snippet: `# Unit 2 project blueprint - every layer from this unit, one app
#
# accounts/   custom User (AbstractUser) + display_name
#             RegistrationForm + register view (immediate login)
#             auth urls wired: login/logout/password_reset ready-made
#             signals: profile on create, audit login/failure
#             roles command: Editors / Moderators / Support groups
#
# courses/    Course + Lesson + Enrollment + Review models
#             Meta.permissions: publish_course, approve_comment
#             generic CBVs: List (select+prefetch, no N+1),
#               Detail (annotated counts), Create/Update/Delete
#               (LoginRequiredMixin + owner-scoped get_queryset)
#             PublishView: PermissionRequiredMixin
#             stats view: aggregate + annotate in 2 queries
#             popular list cached 300s, invalidated by post_save signal
#
# config/     timing + request-id middleware first in the list
#             production settings from env, check --deploy clean
#
# Adversarial test checklist (all must pass):
#   guest -> protected page            302 to login with next
#   student -> publish course          403 Forbidden
#   instructor -> edit other's course  404 Not Found
#   forged POST without CSRF token     403 Forbidden
#   comment "<script>...</script>"     rendered as inert text
#   search "' OR '1'='1"               literal search, no bypass
#   course list query count            constant (assertNumQueries)
#   python manage.py check --deploy    no issues`,
          explanation: {
            ar: "مخطط مشروع يجمع طبقات الوحدة كلها مع قائمة اختبارات عدائية تثبت أن الحماية والأداء يعملان فعلًا لا ادعاءً.",
            en: "A project blueprint gathering every unit layer with an adversarial test checklist proving protection and performance actually work, not merely claimed.",
          },
          expectedOutput: `$ python manage.py test
Ran 24 tests in 3.412s
OK
$ python manage.py check --deploy
System check identified no issues (0 silenced).`,
        },
        table: {
          title: {
            ar: "طبقات دفاع Django: الهجوم والدفاع الافتراضي وما يهدمه",
            en: "Django defense layers: the attack, the default defense, and what demolishes it",
          },
          headers: {
            ar: ["الهجوم", "الدفاع الافتراضي", "ما يهدمه يدويًا"],
            en: ["Attack", "Default defense", "What manually demolishes it"],
          },
          rows: [
            {
              cellsAr: [
                "`CSRF` تزوير طلبات",
                "رمز `{% csrf_token %}` ووسيط يرفض بلا رمز",
                "`csrf_exempt` بلا مبرر أو حذف الرمز من النموذج",
              ],
              cellsEn: [
                "CSRF request forgery",
                "`{% csrf_token %}` token and middleware rejecting token-less POSTs",
                "Unjustified `csrf_exempt` or removing the form token",
              ],
            },
            {
              cellsAr: [
                "`XSS` حقن شيفرة",
                "هروب تلقائي في القوالب وكوكي `HttpOnly`",
                "`|safe` أو `mark_safe` على محتوى مستخدم غير معقّم",
              ],
              cellsEn: [
                "XSS script injection",
                "Template autoescaping and HttpOnly cookie",
                "`|safe` or `mark_safe` on unsanitized user content",
              ],
            },
            {
              cellsAr: [
                "حقن `SQL`",
                "معاملات `ORM` المرتبطة منفصلة عن نص الاستعلام",
                "دمج نصي لمدخل مستخدم داخل `raw` أو `extra`",
              ],
              cellsEn: [
                "SQL injection",
                "ORM bound parameters separate from query text",
                "String-interpolating user input into `raw` or `extra`",
              ],
            },
            {
              cellsAr: [
                "خطف النقر",
                "ترويسة `X-Frame-Options` من وسيط مدمج",
                "حذف الوسيط أو إضعاف الترويسة بلا سبب",
              ],
              cellsEn: [
                "Clickjacking",
                "`X-Frame-Options` header from built-in middleware",
                "Removing the middleware or weakening the header without reason",
              ],
            },
            {
              cellsAr: [
                "تسريب إعدادات وجلوس غير مشفرة",
                "`DEBUG=False` وكوكيز آمنة و`HSTS` وفحص نشر",
                "نشر بتصحيح مفعّل أو تحذيرات فحص مهملة",
              ],
              cellsEn: [
                "Settings leakage and unencrypted sessions",
                "`DEBUG=False`, secure cookies, HSTS, deploy check",
                "Deploying with debug on or ignored check warnings",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأمان طبقات، وكل طبقة تفترض فشل أختها",
            en: "Tip: security is layers, each assuming its sister may fail",
          },
          body: {
            ar: "هروب القوالب وكوكي `HttpOnly` وسياسة المحتوى طبقات ضد `XSS` وحده؛ إن اخترقت واحدة حدّت الباقيات الضرر. صمّم دفاعك بعمق (`Defense in Depth`) ولا تعلّق أمانك كله على طبقة واحدة مهما وثقت بها.",
            en: "Template escaping, the HttpOnly cookie, and content policy are layers against XSS alone; if one is breached, the rest limit damage. Design defense in depth and never hang all your security on a single layer however much you trust it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تعطيل حماية `CSRF` لأنها «تزعج» التطوير",
          en: "Disabling CSRF protection because it 'annoys' development",
        },
        body: {
          ar: "حذف الرمز من نموذج أو وسم عرض بـ`csrf_exempt` لإسكات `403` يفتح باب تزوير الطلبات على حسابات مستخدميك. أصلح سبب الرفض — رمز مفقود أو ترويسة `AJAX` ناقصة — ولا تهدم الطبقة.",
          en: "Removing the token from a form or marking a view `csrf_exempt` to silence a 403 opens request forgery against your users' accounts. Fix the rejection's cause—a missing token or AJAX header—instead of demolishing the layer.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "`|safe` على محتوى مستخدم لعرض تنسيقه",
          en: "`|safe` on user content to show its formatting",
        },
        body: {
          ar: "أي محتوى كتبه مستخدم وعُرض بـ`|safe` دون تعقيم هو حقن شيفرة جاهز في متصفحات ضحاياك. عقّم بقائمة بيضاء ضيقة بمكتبة متخصصة أولًا، أو اعرض النص مهربًا كما هو افتراضيًا.",
          en: "Any user-written content rendered with `|safe` without sanitization is ready script injection into your victims' browsers. Sanitize first with a narrow whitelist via a specialized library, or render the text escaped as the default does.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "النشر بتحذيرات `check --deploy` مهملة",
          en: "Deploying with ignored `check --deploy` warnings",
        },
        body: {
          ar: "كل تحذير فحص نشر ثغرة إعدادات معروفة باسمها: تصحيح مفعّل أو كوكي غير آمن أو غياب `HSTS`. عالجها كلها أو وثّق قبول كل منها بسبب؛ النشر بتحذيرات مجهولة مقامرة ببيانات مستخدميك.",
          en: "Every deploy-check warning is a known settings hole by name: debug on, insecure cookie, missing HSTS. Fix them all or document accepting each with a reason; deploying with unknown warnings gambles with your users' data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تدقيق أمني شامل لمشروعك",
          en: "A complete security audit of your project",
        },
        prompt: {
          ar: "راجع مشروعك باحثًا عن الأفعال الثلاثة التي تفتح الثغرات (`csrf_exempt` و`|safe`/`mark_safe` ودمج نصي في `SQL`)، وشغّل فحص النشر بإعدادات إنتاج، وعالج كل نتيجة أو وثّق قبولها، ثم اكتب اختبارات عدائية للحالات التي وجدتها.",
          en: "Audit your project searching for the three hole-opening acts (`csrf_exempt`, `|safe`/`mark_safe`, string interpolation in SQL), run the deploy check with production settings, fix every finding or document accepting it, then write adversarial tests for the cases you found.",
        },
        requirements: {
          ar: [
            "بحث نصي موثّق عن الأنماط الخطرة ونتائجه.",
            "`check --deploy` نظيف أو تحذيرات موثقة القبول.",
            "اختبار عدائي واحد على الأقل لكل طبقة دفاع.",
          ],
          en: [
            "Documented text search for dangerous patterns and its results.",
            "Clean `check --deploy` or documented accepted warnings.",
            "At least one adversarial test per defense layer.",
          ],
        },
        hint: {
          ar: 'أمر بحث واحد يكفي بداية: `grep -rn "csrf_exempt\\||safe\\|mark_safe\\|\\.raw(\\|extra(" --include="*.py" --include="*.html" .` ثم راجع كل نتيجة بعينك.',
          en: 'One search command starts it: `grep -rn "csrf_exempt\\||safe\\|mark_safe\\|\\.raw(\\|extra(" --include="*.py" --include="*.html" .`, then review each result with your own eyes.',
        },
        solution: {
          language: "bash",
          code: `# 1) Hunt the three hole-opening acts across code and templates.
grep -rn "csrf_exempt\\||safe\\|mark_safe\\|\\.raw(\\|\\.extra(" \\
    --include="*.py" --include="*.html" .
# Every hit needs: documented justification + adversarial test,
# or removal. No justification -> remove it.

# 2) Audit production settings with the official check.
DJANGO_SETTINGS_MODULE=config.settings_prod \\
    python manage.py check --deploy
# Fix every warning, or document acceptance with a reason.

# 3) Adversarial tests to write (one per layer):
#   - POST without CSRF token            -> 403
#   - comment with <script> payload      -> rendered inert
#   - search with ' OR '1'='1            -> literal, no bypass
#   - response carries X-Frame-Options   -> DENY or SAMEORIGIN
#   - guest/student/other-owner matrix   -> 302 / 403 / 404
python manage.py test`,
          explanation: {
            ar: "تدقيق ببحث نصي وفحص رسمي واختبارات عدائية؛ ثلاث أدوات رخيصة تكشف معظم ثغرات الإعدادات والكود الشائعة.",
            en: "An audit via text search, official check, and adversarial tests; three cheap tools revealing most common settings and code holes.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: منصة دورات محصّنة",
          en: "Unit project: a hardened course platform",
        },
        prompt: {
          ar: "ابنِ منصة الدورات المتكاملة بمخطط قسم المشروع: مستخدم مخصص وتدفقات حسابات كاملة وأدوار وصلاحيات وعروض أصنافية معزولة الملكية وقائمة بلا `N+1` وإحصاءات مجمعة وذاكرة شائعة مبطلة بالإشارة ووسيط تتبّع وتحصين إنتاج، مع اختبارات عدائية وفحص نشر نظيف.",
          en: "Build the complete course platform per the project-section blueprint: custom user, full account flows, roles and permissions, owner-isolated class-based views, an N+1-free list, aggregated stats, signal-invalidated popular cache, tracing middleware, and production hardening, with adversarial tests and a clean deploy check.",
        },
        requirements: {
          ar: [
            "كل طبقات الوحدة حاضرة: مصادقة وتفويض وعروض وأداء ووسائط وإشارات وتخزين وتحصين.",
            "قائمة اختبارات عدائية كاملة تمر كلها.",
            "`check --deploy` نظيف بإعدادات إنتاج من البيئة.",
          ],
          en: [
            "Every unit layer present: auth, authorization, views, performance, middleware, signals, caching, hardening.",
            "The full adversarial test checklist passing.",
            "Clean `check --deploy` with production settings from the environment.",
          ],
        },
        hint: {
          ar: "ابنِ بترتيب الطبقات واختبر كل طبقة قبل التي فوقها؛ مشروع يُبنى دفعة واحدة يصعب تشخيص أعطاله، ومشروع طبقي يعرف أين كسره التعديل الأخير.",
          en: "Build in layer order, testing each layer before the next; a project built all at once is hard to diagnose, while a layered one knows where the last change broke it.",
        },
        solution: {
          language: "python",
          code: `# Build order (test each layer before stacking the next):
#
# Layer 1 - Identity:   custom User + AUTH_USER_MODEL before migrate,
#                       create_user hashing, password validators on.
# Layer 2 - Sessions:   auth urls wired, branded templates,
#                       registration with immediate login, reset flow
#                       verified via console email backend.
# Layer 3 - Roles:      publish_course permission, Editors /
#                       Moderators / Support groups via setup command.
# Layer 4 - Views:      generic CBVs + mixins, owner-scoped
#                       get_queryset, PublishView permission-gated.
# Layer 5 - Performance: list select+prefetch (assertNumQueries),
#                       stats aggregate+annotate in 2 queries,
#                       popular list cached + signal invalidation.
# Layer 6 - Cross-cutting: request-id/timing middleware first,
#                       profile + audit signals in ready().
# Layer 7 - Hardening:  DEBUG=False, ALLOWED_HOSTS, HTTPS + secure
#                       cookies + HSTS, check --deploy clean.
#
# Adversarial acceptance tests:
#   guest->protected 302 | student->publish 403 | other-owner 404
#   forged POST 403 | script comment inert | SQLi search literal
#   list queries constant | check --deploy: no issues
#
# $ python manage.py test && python manage.py check --deploy
# Ran 24 tests OK / System check identified no issues (0 silenced).`,
          explanation: {
            ar: "بناء طبقي مختبر يحوّل وحدة كاملة من المفاهيم إلى منصة تعمل وتقاوم؛ هذا الأساس الذي تبنى عليه وحدتا الواجهات البرمجية والنشر لاحقًا.",
            en: "Layered, tested construction turning a whole unit of concepts into a platform that works and resists; the foundation later API and deployment units build on.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمن Django طبقات افتراضية: رمز `CSRF` وهروب قوالب ومعاملات `ORM` وترويسة إطارات، والثغرات تُفتح يدويًا.",
      "ابحث في كل مراجعة عن `csrf_exempt` و`|safe` والدمج النصي في `SQL`؛ كل ظهور يحتاج تبريرًا واختبارًا.",
      "محتوى غني من المستخدم يُعقَّم بقائمة بيضاء ضيقة قبل أي `mark_safe`، واستعلام يدوي بمعاملات مرتبطة فقط.",
      "إنتاج آمن يعني `DEBUG=False` ونطاقات صريحة و`HTTPS` وكوكيز آمنة و`HSTS` بعد إثبات الشهادة.",
      "`check --deploy` نظيف قبل كل نشر، واختبارات عدائية تثبت أن الطبقات تعمل لا أنها موجودة فقط.",
    ],
    takeawaysEn: [
      "Django security is default layers: CSRF tokens, template escaping, ORM parameters, framing headers—and holes open manually.",
      "Search every review for `csrf_exempt`, `|safe`, and SQL string interpolation; every occurrence needs justification and a test.",
      "Rich user content is whitelist-sanitized before any `mark_safe`, and manual queries use bound parameters only.",
      "Secure production means `DEBUG=False`, explicit hosts, HTTPS, secure cookies, and HSTS after proving the certificate.",
      "Clean `check --deploy` before every deployment, and adversarial tests proving layers work, not merely exist.",
    ],
    glossary: [
      {
        term: "CSRF",
        definition: {
          ar: "تزوير طلبات عبر المواقع: موقع خبيث يرسل طلبًا بمتصفح ضحية مسجلة الدخول مستغلًا كوكيزها.",
          en: "Cross-Site Request Forgery: a malicious site sending a request via a logged-in victim's browser, exploiting its cookies.",
        },
      },
      {
        term: "XSS",
        definition: {
          ar: "برمجة عبر المواقع: حقن شيفرة `JavaScript` في محتوى معروض تعمل في متصفحات الضحايا بجلستهم.",
          en: "Cross-Site Scripting: injecting JavaScript into displayed content so it runs in victims' browsers with their session.",
        },
      },
      {
        term: "SQL Injection",
        definition: {
          ar: "دمج مدخل مستخدم نصيًا داخل استعلام فيغيّر منطق الاستعلام نفسه؛ يمنعه ربط المعاملات.",
          en: "Interpolating user input textually into a query, changing the query's own logic; prevented by bound parameters.",
        },
      },
      {
        term: "Clickjacking",
        definition: {
          ar: "وضع موقعك في إطار شفاف على صفحة خبيثة فينقر الضحية أزرارك دون علم؛ تمنعه ترويسة الإطارات.",
          en: "Placing your site in a transparent frame on a malicious page so victims click your buttons unknowingly; prevented by the framing header.",
        },
      },
      {
        term: "HSTS",
        definition: {
          ar: "ترويسة نقل صارم تُلزم المتصفحات بـ`HTTPS` لموقعك لمدة مهلة، تُفعَّل بعد إثبات سلامة الشهادة.",
          en: "Strict Transport Security header binding browsers to HTTPS for your site for a timeout, enabled after proving the certificate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# security-layers-demo.py - CSRF token, escaping, bound parameters
# (pure-Python simulation of Django's defenses; no Django needed)
import html
import secrets
import sqlite3

# 1) CSRF: form carries a secret token; forged cross-site POST lacks it.
session_token = secrets.token_urlsafe(32)


def handle_post(submitted_token: str | None) -> int:
    if submitted_token is None or not secrets.compare_digest(
            submitted_token, session_token):
        return 403  # CsrfViewMiddleware rejects the forgery
    return 200


print("legit form POST:  ", handle_post(session_token))
print("forged POST:      ", handle_post(None))
print("guessed token:    ", handle_post("attacker-guess"))

# 2) XSS: autoescaping turns injected markup into inert visible text.
comment = "<script>alert('stolen')</script>"
print("rendered comment: ", html.escape(comment))

# 3) SQL injection: bound parameters keep values out of query structure.
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE courses (title TEXT)")
db.executemany("INSERT INTO courses VALUES (?)",
               [("Django",), ("Python",)])
attack = "' OR '1'='1"
rows = db.execute(
    "SELECT title FROM courses WHERE title = ?", (attack,)).fetchall()
print("injection attempt rows:", rows)  # literal search: no bypass
rows = db.execute(
    "SELECT title FROM courses WHERE title = ?", ("Django",)).fetchall()
print("legit search rows:    ", rows)

# Output:
# legit form POST:   200
# forged POST:       403
# guessed token:     403
# rendered comment:  &lt;script&gt;alert(&#x27;stolen&#x27;)&lt;/script&gt;
# injection attempt rows: []
# legit search rows:     [('Django',)]`,
    quiz: [
      {
        questionAr:
          "نموذج تحويل أموال يعمل، لكن موقعًا خبيثًا نجح في إرسال طلب تحويل من متصفح ضحية مسجلة الدخول دون علمها. أي طبقة غائبة أو معطلة؟",
        questionEn:
          "A money-transfer form works, but a malicious site succeeded in sending a transfer request from a logged-in victim's browser without her knowledge. Which layer is missing or disabled?",
        optionsAr: [
          "هروب القوالب التلقائي",
          "حماية `CSRF`: النموذج بلا `{% csrf_token %}` أو العرض موسوم بـ`csrf_exempt` أو الوسيط محذوف، فمرّ الطلب المزور بلا رمز يتحقق منه",
          "ترويسة خطف النقر",
          "تجزئة كلمات المرور",
        ],
        optionsEn: [
          "Template autoescaping",
          "CSRF protection: the form lacks `{% csrf_token %}`, or the view is marked `csrf_exempt`, or the middleware is removed, so the forged request passed with no token verified",
          "The clickjacking header",
          "Password hashing",
        ],
        answer: 1,
        explanationAr:
          "هذا هجوم `CSRF` بنصّه: طلب مزور يستغل كوكي الجلسة، والرمز السري في النموذج هو ما لا يستطيع الموقع الخبيث معرفته؛ الهروب والإطارات والتجزئة طبقات لهجمات أخرى.",
        explanationEn:
          "This is textbook CSRF: a forged request exploiting the session cookie, and the form's secret token is what the malicious site cannot know; escaping, framing, and hashing are layers for other attacks.",
      },
      {
        questionAr:
          "تعليقات المستخدمين تُعرض بـ`{{ comment.body|safe }}` لعرض تنسيقهم، فبدأت نوافذ منبثقة تظهر لزوار الصفحة. ما التشخيص والعلاج؟",
        questionEn:
          "User comments render via `{{ comment.body|safe }}` to show their formatting, and popups began appearing for page visitors. What is the diagnosis and cure?",
        optionsAr: [
          "المتصفحات مصابة؛ العلاج تحديثها",
          "الذاكرة المؤقتة تقدّم نسخًا قديمة؛ العلاج إفراغها",
          "ثغرة `XSS` مخزّنة: `|safe` عطّل الهروب التلقائي فعملت شيفرة محقونة في التعليقات بمتصفحات الزوار؛ العلاج إزالة `|safe` أو تعقيم المحتوى بقائمة بيضاء ضيقة قبل عرضه",
          "حماية `CSRF` مفقودة من نموذج التعليق",
        ],
        optionsEn: [
          "Browsers are infected; the cure is updating them",
          "The cache serves stale copies; the cure is flushing it",
          "A stored XSS hole: `|safe` disabled autoescaping so script injected in comments runs in visitors' browsers; the cure is removing `|safe` or whitelist-sanitizing content before rendering",
          "CSRF protection is missing from the comment form",
        ],
        answer: 2,
        explanationAr:
          "محتوى مستخدم معروض كـ`HTML` خام هو تعريف `XSS` المخزّنة؛ التنسيق الغني يحتاج تعقيمًا متخصصًا لا ثقة عمياء، و`CSRF` والذاكرة والمتصفح ليست أطرافًا هنا.",
        explanationEn:
          "User content rendered as raw HTML is the definition of stored XSS; rich formatting needs specialized sanitization, not blind trust, and CSRF, cache, and browsers are not parties here.",
      },
      {
        questionAr:
          "بحث دورات مكتوب بـ`Course.objects.raw(f\"SELECT ... WHERE title = '{term}'\")` ومدخل `' OR '1'='1` أعاد كل الدورات. ما الخطأ والعلاج؟",
        questionEn:
          "Course search is written as `Course.objects.raw(f\"SELECT ... WHERE title = '{term}'\")` and the input `' OR '1'='1` returned all courses. What is the error and cure?",
        optionsAr: [
          "حقن `SQL` بالدمج النصي لمدخل المستخدم داخل الاستعلام؛ العلاج `ORM` بمعاملات مرتبطة `filter(title__icontains=term)` أو `raw` بعلامات `%s` ووسائط منفصلة، بلا دمج نصي أبدًا",
          "البيانات مكررة في الجدول؛ العلاج حذف المكرر",
          "البحث يحتاج فهرسًا؛ العلاج إضافة فهرس على العنوان",
          "المستخدم يجب أن يسجل الدخول قبل البحث",
        ],
        optionsEn: [
          "SQL injection via string-interpolating user input into the query; the cure is ORM bound parameters via `filter(title__icontains=term)` or `raw` with `%s` placeholders and separate arguments, never interpolation",
          "Data is duplicated in the table; the cure is deleting duplicates",
          "Search needs an index; the cure is indexing the title",
          "The user must log in before searching",
        ],
        answer: 0,
        explanationAr:
          "المدخل كسر بنية الاستعلام وغيّر منطقه لأن القيمة دُمجت نصًا؛ المعاملات المرتبطة تفصل القيمة عن بنية الاستعلام فيستحيل كسرها، والفهرس والدخول لا علاقة لهما.",
        explanationEn:
          "The input broke the query's structure and changed its logic because the value was interpolated as text; bound parameters separate value from query structure making breakage impossible, and indexes or login are irrelevant.",
      },
      {
        questionAr:
          "قبل نشر موقع إنتاج، شغّلت `check --deploy` فأصدر تحذيرات عن `DEBUG` وكوكيز غير آمنة وغياب `HSTS`. ما التصرف المهني؟",
        questionEn:
          "Before deploying a production site, you ran `check --deploy` and it warned about `DEBUG`, insecure cookies, and missing HSTS. What is the professional action?",
        optionsAr: [
          "النشر فورًا فالتحذيرات شكلية",
          "إسكات التحذيرات بإعداد `SILENCED_SYSTEM_CHECKS` دون معالجة",
          "تأجيل النشر أسبوعًا دون تغيير شيء",
          "معالجة كل تحذير في الإعدادات — `DEBUG=False` وكوكيز آمنة و`HTTPS` ثم `HSTS` — وإعادة الفحص حتى ينظف، أو توثيق قبول أي تحذير متبقٍّ بسبب صريح",
        ],
        optionsEn: [
          "Deploy immediately; warnings are cosmetic",
          "Silence the warnings via `SILENCED_SYSTEM_CHECKS` without fixing anything",
          "Postpone deployment a week without changing anything",
          "Fix every warning in settings—`DEBUG=False`, secure cookies, HTTPS then HSTS—and re-run until clean, or document accepting any remaining warning with an explicit reason",
        ],
        answer: 3,
        explanationAr:
          "تحذيرات فحص النشر ثغرات إعدادات معروفة بأسمائها، وإسكاتها دون معالجة يخفي الخطر لا يزيله؛ الفحص النظيف أو القبول الموثّق هو معيار النشر المهني.",
        explanationEn:
          "Deploy-check warnings are known settings holes by name, and silencing them without fixing hides danger rather than removing it; a clean check or documented acceptance is the professional deployment standard.",
      },
    ],
  },
];
