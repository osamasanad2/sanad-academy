import type { CourseLesson } from "@/data/course-types";

export const djangoUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "django-models-migrations",
    titleAr: "النماذج والهجرات في Django",
    titleEn: "Models and migrations in Django",
    summaryAr:
      "تصميم طبقة البيانات بنماذج Django (`Models`): أنواع الحقول واختيارها الدقيق (`CharField` و`TextField` و`DecimalField` و`DateTimeField` وغيرها)، العلاقات (`ForeignKey` و`ManyToManyField` و`OneToOneField`) وسلوك الحذف (`on_delete`)، القيود والفهارس (`Constraints and Indexes`)، خيارات `Meta`، ودورة الهجرات (`Migrations`) من `makemigrations` إلى `migrate` بوصفها تاريخًا مُصدَّرًا لمخطط قاعدة البيانات يُراجَع ويُرفع إلى Git ولا يُحرَّر عشوائيًا.",
    summaryEn:
      "Designing the data layer with Django models: precise field-type selection (`CharField`, `TextField`, `DecimalField`, `DateTimeField`, and more), relationships (`ForeignKey`, `ManyToManyField`, `OneToOneField`) and deletion behavior (`on_delete`), constraints and indexes, `Meta` options, and the migrations cycle from `makemigrations` to `migrate` as versioned database-schema history that is reviewed, committed to Git, and never edited carelessly.",
    duration: "115 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/db/models/",
    prerequisitesAr: [
      "إنشاء تطبيق وتسجيله وفهم إعداد قاعدة البيانات من الدروس السابقة.",
      "أصناف Python وخصائصها ومنهج `__str__` من مسار Python.",
      "مفاهيم قواعد البيانات العلائقية: جدول وصف وعمود ومفتاح أساسي ومفتاح خارجي.",
    ],
    prerequisitesEn: [
      "Creating and registering an app and understanding database settings from previous lessons.",
      "Python classes, attributes, and the `__str__` method from the Python track.",
      "Relational database concepts: table, row, column, primary key, and foreign key.",
    ],
    objectivesAr: [
      "اختيار أنواع الحقول بدقة بحسب طبيعة البيانات وقيودها لا بحسب الراحة.",
      "نمذجة العلاقات الثلاث وسلوك `on_delete` بما يحمي سلامة البيانات عند الحذف.",
      "فرض قواعد سلامة في قاعدة البيانات نفسها بالقيود الفريدة وقيود الفحص والفهارس.",
      "إدارة دورة الهجرات: توليد ومراجعة وتطبيق وفهم ما يحدث عند تعارضها أو تعديلها.",
      "كتابة نموذج مقروء بـ`__str__` وخيارات `Meta` وترتيب افتراضي واعٍ.",
    ],
    objectivesEn: [
      "Choose field types precisely according to data nature and constraints, not convenience.",
      "Model the three relationship types and `on_delete` behavior protecting data integrity on deletion.",
      "Enforce integrity rules in the database itself with unique constraints, check constraints, and indexes.",
      "Manage the migrations cycle: generate, review, apply, and understand conflicts or edits.",
      "Write a readable model with `__str__`, `Meta` options, and deliberate default ordering.",
    ],
    explanationAr: [
      "النموذج (`Model`) في Django صنف Python يرث `models.Model`، وكل خاصية حقل فيه تقابل عمودًا في جدول، وكل كائن منه يقابل صفًا. لكن النموذج أكثر من مرآة للجدول: إنه **مكان قواعد سلامة البيانات**؛ فاختيار نوع الحقل قرار هندسي: `CharField` بنص محدود الطول للعناوين والأسماء مع `max_length` إلزامي يجبرك على التفكير في الحد، و`TextField` للنصوص الطويلة، و`SlugField` لمعرّفات الروابط، و`DecimalField` للأموال لأن `FloatField` يمثل الكسور العشرية تقريبيًا فيضيع سنتات، و`DateTimeField` بأوقات واعية بالمنطقة الزمنية، و`BooleanField` للحالات الثنائية الحقيقية لا لثلاث حالات متنكرة. وميّز بين `null` (غياب القيمة في قاعدة البيانات) و`blank` (غيابها في التحقق والنماذج)؛ خلطهما مصدر أخطاء صامتة، والقاعدة العملية: تجنّب `null` للنصوص واستخدم سلسلة فارغة افتراضية.",
      "العلاقات قلب النمذجة العلائقية: **`ForeignKey`** علاقة كثير-إلى-واحد (دروس كثيرة تنتمي لدورة واحدة) وتتطلب قرار `on_delete` صريحًا يحدد مصير الأبناء عند حذف الأب: `CASCADE` يحذفهم معه، و`PROTECT` يمنع الحذف أصلًا، و`SET_NULL` يفصلهم بقيمة فارغة تتطلب `null=True`. اختيار `CASCADE` افتراضيًا دون تفكير قد يمحو تاريخًا ماليًا بحذف مستخدم؛ فكّر في كل علاقة كقرار سلامة بيانات. **`ManyToManyField`** علاقة كثير-لكثير (طلاب ودورات) يديرها Django بجدول وسيط تلقائي، وحين تحتاج بيانات على العلاقة نفسها (تاريخ التسجيل وحالته) صمّم نموذجًا وسيطًا صريحًا بـ`through`. **`OneToOneField`** علاقة واحد-لواحد كملف شخصي لمستخدم. واسم العلاقة العكسية (`related_name`) يجعل الاستعلامات مقروءة: `course.lessons.all()` بدل اسم مولّد غامض.",
      "سلامة البيانات لا تُترك لحسن نية الكود؛ تُفرض في قاعدة البيانات نفسها بالقيود (`Constraints`): قيد فريد (`UniqueConstraint`) يمنع تسجيل طالب مرتين في الدورة نفسها حتى لو تجاوز كودان متزامنان فحص التطبيق، وقيد فحص (`CheckConstraint`) يمنع سعرًا سالبًا أو تاريخ نهاية قبل البداية، وفهارس (`Indexes`) تسرّع الاستعلامات المتكررة على أعمدة البحث والترتيب والعلاقات. الفرق جوهري: فحص في العرض يمنع مستخدمًا واحدًا في مسار واحد، وقيد في قاعدة البيانات يمنع كل المسارات وكل التزامنات وكل السكربتات المستقبلية. صمّم القيود كأن كودك سيُستبدل يومًا وتبقى البيانات.",
      "أما الهجرات (`Migrations`) فهي **تاريخ مُصدَّر لمخطط قاعدة البيانات**: حين تعدّل نموذجًا يولّد `makemigrations` ملف Python يصف التغيير (إنشاء جدول، إضافة عمود) ويربطه بسابقه في سلسلة، ويطبّقه `migrate` على قاعدة البيانات فعليًا. ملفات الهجرات شيفرة تُراجَع وتُرفع إلى Git كأي شيفرة، لأنها الطريق الوحيد لتصل قواعد بيانات زملائك والإنتاج إلى المخطط نفسه. راجع كل هجرة مولّدة قبل تطبيقها: هل أضافت عمودًا إلزاميًا بلا قيمة افتراضية إلى جدول ممتلئ؟ هل حذفت عمودًا فيه بيانات؟ وعند تعارض هجرات فرعين متوازيين يولّد Django هجرة دمج أو تطلب إعادة توليد؛ لا تحذف هجرة مطبّقة إنتاجيًا ولا تحرّرها، بل أضف هجرة جديدة تصحح المسار.",
    ],
    explanationEn: [
      "A Django model is a Python class inheriting `models.Model`; each field attribute maps to a table column and each instance to a row. But a model is more than a table mirror: it is **where data-integrity rules live**. Field-type choice is an engineering decision: `CharField` with bounded length for titles and names, its required `max_length` forcing you to think about the limit; `TextField` for long text; `SlugField` for URL identifiers; `DecimalField` for money because `FloatField` represents decimal fractions approximately and loses cents; `DateTimeField` with timezone-aware datetimes; and `BooleanField` for genuinely binary states, not three states in disguise. Distinguish `null` (absence in the database) from `blank` (absence in validation and forms); confusing them causes silent bugs, and the practical rule is to avoid `null` for text and default to an empty string.",
      "Relationships are the heart of relational modeling: **`ForeignKey`** is many-to-one (many lessons belong to one course) and requires an explicit `on_delete` decision for children's fate when the parent is deleted: `CASCADE` deletes them too, `PROTECT` forbids deletion entirely, and `SET_NULL` detaches them with an empty value requiring `null=True`. Defaulting to `CASCADE` unthinkingly can erase financial history by deleting a user; treat every relationship as a data-integrity decision. **`ManyToManyField`** is many-to-many (students and courses) managed through an automatic junction table; when the relationship itself needs data (enrollment date and status), design an explicit intermediate model with `through`. **`OneToOneField`** is one-to-one, like a user profile. And `related_name` makes reverse queries readable: `course.lessons.all()` instead of an opaque generated name.",
      "Data integrity is not left to code goodwill; it is enforced in the database itself with constraints: a `UniqueConstraint` prevents enrolling a student twice in the same course even if two concurrent code paths bypass application checks, a `CheckConstraint` forbids negative prices or an end date before the start, and indexes speed repeated queries on lookup, ordering, and relationship columns. The difference is fundamental: a check in a view guards one user on one path, while a database constraint guards every path, every concurrency, and every future script. Design constraints as if your code will one day be replaced and the data will remain.",
      "Migrations are **versioned history of the database schema**: when you change a model, `makemigrations` generates a Python file describing the change (create table, add column) linked to its predecessor in a chain, and `migrate` applies it to the database. Migration files are code—reviewed and committed to Git like any code—because they are the only way teammates' and production databases reach the same schema. Review every generated migration before applying: did it add a required column with no default to a populated table? Did it drop a column holding data? When parallel branches' migrations conflict, Django generates a merge migration or asks for regeneration; never delete or edit a migration applied in production—add a new migration correcting the path.",
    ],
    sections: [
      {
        title: {
          ar: "حقول دقيقة ونموذج مقروء من أول يوم",
          en: "Precise fields and a readable model from day one",
        },
        paragraphs: {
          ar: [
            "ابدأ النموذج بسؤال: ما البيانات؟ وما قيودها الحقيقية؟ عنوان الدورة نص محدود، ومعرّفها `slug` فريد للروابط، وملخصها نص طويل اختياري، وسعرها عشري دقيق لا يقل عن صفر، وحالة نشرها منطقية، وتوقيت إنشائها وتحديثها تلقائيان بـ`auto_now_add` و`auto_now`. لاحظ أن `auto_now_add` يضبط وقت الإنشاء مرة واحدة و`auto_now` يحدّث عند كل حفظ، وأنهما يجعلان الحقل غير قابل للتحرير في النماذج افتراضيًا. و`__str__` يعيد تمثيلًا مقروءًا يظهر في الإدارة وسجلات الأخطاء والصدفة التفاعلية؛ نموذج بلا `__str__` يعرض `Course object (3)` الغامض في كل مكان.",
            "خيارات `Meta` تضبط سلوك النموذج: `ordering` للترتيب الافتراضي (الأحدث أولًا مثلًا) مع وعي أن الترتيب الافتراضي يكلّف كل استعلام، و`verbose_name` و`verbose_name_plural` لأسماء مقروءة في الإدارة، و`constraints` و`indexes` لسلامة البيانات وأدائها. ولا تضع منطق عرض (تنسيق HTML) في النموذج؛ ضع فيه قواعد البيانات ومناهج مجال بسيطة مثل `is_free`، واترك التنسيق للقوالب والقرارات المعقدة للخدمات.",
          ],
          en: [
            "Start a model with questions: what is the data, and what are its real constraints? A course title is bounded text, its identifier a unique slug for URLs, its summary optional long text, its price an exact decimal not below zero, its published state boolean, and its creation/update timestamps automatic via `auto_now_add` and `auto_now`. Note that `auto_now_add` sets creation time once and `auto_now` updates on every save, and both make the field non-editable in forms by default. `__str__` returns a readable representation appearing in admin, error logs, and the interactive shell; a model without `__str__` shows the opaque `Course object (3)` everywhere.",
            "`Meta` options tune model behavior: `ordering` for default sort (newest first, for example), aware that default ordering costs every query; `verbose_name` and `verbose_name_plural` for readable admin names; and `constraints` and `indexes` for data integrity and performance. Do not put presentation logic (HTML formatting) in the model; put data rules and simple domain methods such as `is_free` there, leaving formatting to templates and complex decisions to services.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/models.py - precise fields, readable model, integrity in Meta
from django.db import models
from django.db.models import Q


class Course(models.Model):
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True)
    summary = models.TextField(blank=True, default="")
    # Money is Decimal, never float: float cannot represent 0.1 exactly.
    price = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "course"
        verbose_name_plural = "courses"
        constraints = [
            models.CheckConstraint(
                condition=Q(price__gte=0),
                name="course_price_non_negative",
            ),
        ]
        indexes = [
            models.Index(fields=["is_published", "-created_at"],
                         name="course_published_recent_idx"),
        ]

    def __str__(self) -> str:
        return self.title

    @property
    def is_free(self) -> bool:
        return self.price == 0`,
          explanation: {
            ar: "حقول بأنواع دقيقة (عشري للمال، `slug` فريد للروابط) وقيد فحص وفهرس في `Meta` وتمثيل مقروء بـ`__str__`.",
            en: "Precisely typed fields (decimal for money, unique slug for URLs), a check constraint and index in `Meta`, and a readable `__str__`.",
          },
          expectedOutput: `$ python manage.py makemigrations courses
Migrations for 'courses':
  courses/migrations/0001_initial.py
    + Create model Course
$ python manage.py migrate
  Applying courses.0001_initial... OK`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `FloatField` للأموال خطأ صامت مكلف",
            en: "Warning: `FloatField` for money is a silent expensive bug",
          },
          body: {
            ar: "الأعداد العائمة الثنائية لا تمثل `0.1` بدقة، فتتراكم فروق سنتات في الفواتير والتقارير. الأموال دائمًا `DecimalField` بدقة معلنة، والحسابات المالية بـ`Decimal` في Python لا بـ`float`.",
            en: "Binary floats cannot represent `0.1` exactly, so cent differences accumulate in invoices and reports. Money is always `DecimalField` with declared precision, and financial arithmetic uses Python `Decimal`, never `float`.",
          },
        },
      },
      {
        title: {
          ar: "العلاقات وسلوك الحذف والوسيط الصريح",
          en: "Relationships, deletion behavior, and the explicit intermediate",
        },
        paragraphs: {
          ar: [
            "كل `ForeignKey` قراران: إلى أي نموذج؟ وماذا يحدث عند حذف الأب؟ دروس الدورة تحذف معها منطقيًا (`CASCADE`) لأن درسًا بلا دورة لا معنى له، أما تسجيلات الطلاب وسجل المدفوعات فتستحق `PROTECT` أو أرشفة لا حذفًا متسلسلًا يمحو التاريخ. و`related_name` يسمّي الاتجاه العكسي بلغة المجال: `course.lessons` و`user.enrollments`. وانتبه أن حذف كائن في Django يجمع العلاقات المتسلسلة كلها قبل التنفيذ، فقد يحذف حذف واحد آلاف الصفوف المرتبطة؛ راجع شجرة العلاقات قبل أي حذف إنتاجي.",
            "حين تحمل العلاقة بياناتها الخاصة (تاريخ التسجيل وحالته ونتيجة الطالب) فالجدول الوسيط التلقائي لا يكفي؛ صمّم نموذج `Enrollment` صريحًا بمفتاحين خارجيين وحقول إضافية وقيد فريد على الزوج (طالب، دورة) يمنع التسجيل المكرر في قاعدة البيانات نفسها. هذا النمط (وسيط صريح بـ`through` أو نموذج مستقل تمامًا) هو ما تستخدمه الأنظمة الحقيقية، لأن العلاقات في الواقع نادرًا ما تكون مجرد ربط بلا خصائص.",
          ],
          en: [
            "Every `ForeignKey` is two decisions: to which model, and what happens when the parent is deleted? A course's lessons logically delete with it (`CASCADE`) because a lesson without a course is meaningless, while student enrollments and payment history deserve `PROTECT` or archiving, not a cascade erasing history. `related_name` names the reverse direction in domain language: `course.lessons` and `user.enrollments`. Beware that deleting an object in Django collects the whole cascade tree before executing, so one deletion can remove thousands of related rows; review the relationship tree before any production deletion.",
            "When a relationship carries its own data (enrollment date, status, student result), the automatic junction table is not enough; design an explicit `Enrollment` model with two foreign keys, extra fields, and a unique constraint on the (student, course) pair preventing duplicate enrollment in the database itself. This pattern—an explicit intermediate via `through` or a fully independent model—is what real systems use, because real relationships are rarely mere links without attributes.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/models.py (continued) - relationships as integrity decisions
from django.conf import settings
from django.db import models


class Lesson(models.Model):
    # Lessons are meaningless without their course: CASCADE is right here.
    course = models.ForeignKey(
        "Course", on_delete=models.CASCADE, related_name="lessons",
    )
    title = models.CharField(max_length=160)
    position = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["position"]
        constraints = [
            models.UniqueConstraint(
                fields=["course", "position"],
                name="unique_lesson_position_per_course",
            ),
        ]

    def __str__(self) -> str:
        return f"{self.course.title} - {self.title}"


class Enrollment(models.Model):
    # Explicit intermediate: the relationship itself has data.
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,  # never erase enrollment history by cascade
        related_name="enrollments",
    )
    course = models.ForeignKey(
        "Course", on_delete=models.PROTECT, related_name="enrollments",
    )
    enrolled_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["student", "course"],
                name="unique_enrollment_per_student_course",
            ),
        ]

    def __str__(self) -> str:
        return f"{self.student} -> {self.course.title}"`,
          explanation: {
            ar: "حذف متسلسل حيث لا معنى للابن وحده، وحماية حيث التاريخ مهم، ووسيط صريح بقيد فريد يمنع التسجيل المكرر بنيويًا.",
            en: "Cascade where the child is meaningless alone, protection where history matters, and an explicit intermediate with a unique constraint preventing duplicate enrollment structurally.",
          },
          expectedOutput: `$ python manage.py makemigrations courses
Migrations for 'courses':
  courses/migrations/0002_lesson_enrollment.py
    + Create model Lesson
    + Create model Enrollment
    + Create constraint unique_lesson_position_per_course on model lesson
    + Create constraint unique_enrollment_per_student_course on model enrollment`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "سلامة: راجع شجرة `CASCADE` قبل أي حذف إنتاجي",
            en: "Integrity: review the CASCADE tree before any production deletion",
          },
          body: {
            ar: "حذف مستخدم واحد قد يجرّ تسجيلاته ومدفوعاته وتعليقاته إن كانت العلاقات متسلسلة. صمّم `on_delete` لكل علاقة بقصد، وفضّل الأرشفة والتعطيل (`is_active=False`) على الحذف الفعلي لبيانات لها قيمة تاريخية أو مالية.",
            en: "Deleting one user can drag enrollments, payments, and comments if relationships cascade. Design each `on_delete` deliberately, and prefer archiving and deactivation (`is_active=False`) over physical deletion for data with historical or financial value.",
          },
        },
      },
      {
        title: {
          ar: "دورة الهجرات: توليد ومراجعة وتطبيق بلا مفاجآت",
          en: "The migrations cycle: generate, review, apply without surprises",
        },
        paragraphs: {
          ar: [
            "سير العمل القياسي ثلاث خطوات لا تُختصر: عدّل النموذج، ثم `makemigrations` لتوليد ملف الهجرة، ثم **راجع الملف المولّد**، ثم `migrate` للتطبيق. المراجعة ليست شكلية: إضافة حقل إلزامي بلا قيمة افتراضية إلى جدول فيه بيانات ستطلب منك قيمة لمرة واحدة أو تفشل، وحذف حقل يمحو عموده وبياناته نهائيًا، وإعادة تسمية حقل قد تُفهم حذفًا وإضافة إن لم ينتبه Django لقصدك فيسألك. سمِّ الهجرات أسماء وصفية عند الحاجة بـ`--name add_course_price` فتقرأ السلسلة كتاريخ مفهوم لا أرقامًا غامضة.",
            "ملفات الهجرات تُرفع إلى Git دائمًا، لأن مخطط قاعدة بيانات أي بيئة يجب أن يُبنى من السلسلة نفسها. عند عمل فرعين متوازيين على النموذج نفسه قد تتعارض الهجرات فيولّد Django هجرة دمج (`makemigrations --merge`) أو تعيد توليد هجرتك فوق أحدث سلسلة. والقاعدة الصارمة: هجرة طُبّقت في الإنتاج لا تُحرَّر ولا تُحذف أبدًا؛ أي تصحيح يكون بهجرة جديدة لاحقة، لأن تحرير الماضي يكسر تطابق السلسلة بين البيئات. الجدول التالي يلخّص قرارات الحقول والعلاقات الأكثر أثرًا.",
          ],
          en: [
            "The standard workflow is three unshortenable steps: change the model, run `makemigrations` to generate the migration file, **review the generated file**, then `migrate` to apply. Review is not ceremonial: adding a required field with no default to a populated table will demand a one-off value or fail, removing a field destroys its column and data permanently, and renaming a field may be read as remove-plus-add if Django cannot infer your intent and asks. Name migrations descriptively when useful with `--name add_course_price` so the chain reads as understandable history, not opaque numbers.",
            "Migration files are always committed to Git, because every environment's schema must be built from the same chain. When parallel branches touch the same model, migrations may conflict; Django generates a merge migration (`makemigrations --merge`) or you regenerate yours atop the latest chain. The strict rule: a migration applied in production is never edited or deleted; any correction is a new later migration, because rewriting the past breaks chain consistency between environments. The table below summarizes the highest-impact field and relationship decisions.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# The migrations cycle - three steps, never skip the review
# 1) Change the model in courses/models.py
# 2) Generate the migration file
python manage.py makemigrations courses --name add_course_price
# 3) REVIEW courses/migrations/0003_add_course_price.py before applying
#    - new required field without default on a populated table?
#    - a removed field destroying data?
#    - a rename misread as remove + add?
# 4) Apply it
python manage.py migrate courses

# Inspect state at any time:
python manage.py showmigrations courses
python manage.py sqlmigrate courses 0003   # see the actual SQL

# Parallel-branch conflict? Merge the chains, never delete applied files:
python manage.py makemigrations --merge`,
          explanation: {
            ar: "دورة الهجرات كاملة مع خطوة مراجعة إلزامية وأدوات فحص الحالة و`SQL` الفعلي قبل التطبيق الإنتاجي.",
            en: "The complete migrations cycle with a mandatory review step and tools to inspect state and actual SQL before production application.",
          },
          expectedOutput: `courses
 [X] 0001_initial
 [X] 0002_lesson_enrollment
 [X] 0003_add_course_price`,
        },
        table: {
          title: {
            ar: "قرارات نمذجة عالية الأثر",
            en: "High-impact modeling decisions",
          },
          headers: {
            ar: ["القرار", "الاختيار الصحيح غالبًا", "البديل الخطر"],
            en: ["Decision", "Usually-right choice", "Dangerous alternative"],
          },
          rows: [
            {
              cellsAr: [
                "تمثيل الأموال",
                "`DecimalField` بدقة معلنة",
                "`FloatField` بفروق سنتات صامتة",
              ],
              cellsEn: [
                "Representing money",
                "`DecimalField` with declared precision",
                "`FloatField` with silent cent differences",
              ],
            },
            {
              cellsAr: [
                "حذف أب له تاريخ مالي",
                "`PROTECT` أو أرشفة وتعطيل",
                "`CASCADE` يمحو التاريخ بحذف واحد",
              ],
              cellsEn: [
                "Deleting a parent with financial history",
                "`PROTECT`, or archiving and deactivation",
                "`CASCADE` erasing history in one deletion",
              ],
            },
            {
              cellsAr: [
                "منع تكرار تسجيل",
                "قيد فريد في قاعدة البيانات",
                "فحص في العرض ينهار أمام التزامن",
              ],
              cellsEn: [
                "Preventing duplicate enrollment",
                "Unique constraint in the database",
                "A view check that collapses under concurrency",
              ],
            },
            {
              cellsAr: [
                "نص اختياري فارغ",
                '`blank=True, default=""`',
                "`null=True` للنصوص فيتعدد تمثيل الفراغ",
              ],
              cellsEn: [
                "Optional empty text",
                '`blank=True, default=""`',
                "`null=True` for text, multiplying empty representations",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الهجرة المولّدة كأنها طلب دمج",
            en: "Tip: read the generated migration like a pull request",
          },
          body: {
            ar: "ملف الهجرة شيفرة ستنفّذ على بيانات حقيقية؛ دقيقتا مراجعة تكشفان حذف عمود غير مقصود أو قيمة افتراضية خاطئة قبل أن تصبحا حادث إنتاج. واستخدم `sqlmigrate` لترى `SQL` الفعلي عند الشك.",
            en: "A migration file is code that will run on real data; two minutes of review reveal an unintended column drop or wrong default before they become a production incident. Use `sqlmigrate` to see the actual SQL when in doubt.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل النموذج ونسيان توليد الهجرة أو رفعها إلى Git",
          en: "Changing a model and forgetting to generate or commit the migration",
        },
        body: {
          ar: "الكود الجديد يتوقع عمودًا غير موجود في قواعد بيانات الزملاء والإنتاج فينهار عند أول استعلام. الهجرة جزء من التغيير نفسه: توليد ومراجعة ورفع مع تعديل النموذج في الالتزام ذاته.",
          en: "New code expects a column missing from teammates' and production databases, crashing at the first query. The migration is part of the change itself: generate, review, and commit it with the model change in the same commit.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "`CASCADE` افتراضيًا على علاقات ذات تاريخ مهم",
          en: "Defaulting to `CASCADE` on relationships with important history",
        },
        body: {
          ar: "حذف مستخدم أو دورة قد يمحو تسجيلات ومدفوعات لا يمكن استعادتها. قرّر `on_delete` لكل علاقة بقصد، وفضّل `PROTECT` والأرشفة للبيانات التاريخية والمالية.",
          en: "Deleting a user or course can erase enrollments and payments irrecoverably. Decide each `on_delete` deliberately, preferring `PROTECT` and archiving for historical and financial data.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الاعتماد على فحص التطبيق وحده لمنع التكرار والفساد",
          en: "Relying on application checks alone to prevent duplicates and corruption",
        },
        body: {
          ar: "طلبان متزامنان قد يجتازان الفحص معًا فيُنشأ تكرار، وسكربت مستقبلي قد يتجاوز الفحص أصلًا. القيود في قاعدة البيانات تحرس كل المسارات والتزامنات.",
          en: "Two concurrent requests can both pass the check and create a duplicate, and a future script may bypass the check entirely. Database constraints guard every path and concurrency.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نموذج دورة ودروس بقيود سلامة",
          en: "Course and lesson models with integrity constraints",
        },
        prompt: {
          ar: "صمّم نموذجي `Course` و`Lesson`: دورة بعنوان و`slug` فريد وسعر عشري غير سالب وحالة نشر وتوقيتين تلقائيين، ودروس مرتبطة بها بحذف متسلسل وترتيب فريد داخل الدورة، مع `__str__` و`Meta`، ثم ولّد الهجرة وراجعها وطبّقها.",
          en: "Design `Course` and `Lesson` models: a course with title, unique slug, non-negative decimal price, published state, and automatic timestamps, and lessons related with cascade deletion and unique ordering within the course, with `__str__` and `Meta`, then generate, review, and apply the migration.",
        },
        requirements: {
          ar: [
            "`DecimalField` للسعر مع قيد فحص عدم السلبية و`slug` فريد.",
            "`ForeignKey` بـ`CASCADE` و`related_name` وقيد فريد على (دورة، ترتيب).",
            "هجرة مولّدة ومراجعة ومطبّقة وحالة `showmigrations` نظيفة.",
          ],
          en: [
            "`DecimalField` for price with a non-negative check constraint and unique slug.",
            "`ForeignKey` with `CASCADE`, `related_name`, and a unique constraint on (course, position).",
            "A generated, reviewed, applied migration with clean `showmigrations` state.",
          ],
        },
        hint: {
          ar: "قيد الفحص يحتاج `Q` من `django.db.models` واسمًا وصفيًا؛ والقيد الفريد المركّب يُعرّف في `Meta.constraints`.",
          en: "A check constraint needs `Q` from `django.db.models` and a descriptive name; the composite unique constraint is defined in `Meta.constraints`.",
        },
        solution: {
          language: "python",
          code: `# courses/models.py
from django.db import models
from django.db.models import Q


class Course(models.Model):
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True)
    price = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.CheckConstraint(condition=Q(price__gte=0),
                                   name="course_price_non_negative"),
        ]

    def __str__(self) -> str:
        return self.title


class Lesson(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE,
                               related_name="lessons")
    title = models.CharField(max_length=160)
    position = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ["position"]
        constraints = [
            models.UniqueConstraint(fields=["course", "position"],
                                    name="unique_lesson_position_per_course"),
        ]

    def __str__(self) -> str:
        return f"{self.course.title} - {self.title}"

# Then: makemigrations -> review the file -> migrate -> showmigrations`,
          explanation: {
            ar: "سلامة البيانات مفروضة في قاعدة البيانات نفسها: سعر غير سالب وترتيب دروس فريد وسlug لا يتكرر.",
            en: "Integrity enforced in the database itself: non-negative price, unique lesson ordering, and a non-repeating slug.",
          },
        },
      },
      {
        title: {
          ar: "وسيط تسجيل صريح يحمي التاريخ",
          en: "An explicit enrollment intermediate protecting history",
        },
        prompt: {
          ar: "صمّم نموذج `Enrollment` يربط الطالب بالدورة مع تاريخ تسجيل وحالة نشاط، بحيث لا يُحذف التاريخ بحذف متسلسل ولا يتكرر تسجيل الطالب في الدورة نفسها حتى تحت التزامن، واشرح قراري `on_delete` والقيد الفريد في تعليقات.",
          en: "Design an `Enrollment` model linking student and course with enrollment date and active state, so history is not cascade-deleted and a student cannot enroll twice in the same course even under concurrency, explaining the `on_delete` and unique-constraint decisions in comments.",
        },
        requirements: {
          ar: [
            "مفتاحان خارجيان بـ`PROTECT` و`related_name` وصفيان.",
            "قيد فريد على (طالب، دورة) في `Meta`.",
            "تعليقات تشرح لماذا لا يكفي فحص التطبيق وحده.",
          ],
          en: [
            "Two foreign keys with `PROTECT` and descriptive `related_name`s.",
            "A unique constraint on (student, course) in `Meta`.",
            "Comments explaining why an application check alone is insufficient.",
          ],
        },
        hint: {
          ar: "ارجع إلى نموذج المستخدم عبر `settings.AUTH_USER_MODEL` لا باستيراد `User` مباشرة حتى يصمد الكود أمام نموذج مستخدم مخصص.",
          en: "Reference the user model via `settings.AUTH_USER_MODEL`, not by importing `User` directly, so code survives a custom user model.",
        },
        solution: {
          language: "python",
          code: `# courses/models.py (continued)
from django.conf import settings
from django.db import models


class Enrollment(models.Model):
    # PROTECT: deleting a user/course must never silently erase the
    # enrollment (and billing) history. Archive/deactivate instead.
    student = models.ForeignKey(settings.AUTH_USER_MODEL,
                                on_delete=models.PROTECT,
                                related_name="enrollments")
    course = models.ForeignKey("Course", on_delete=models.PROTECT,
                               related_name="enrollments")
    enrolled_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        constraints = [
            # Database-level guard: two concurrent requests can both
            # pass an application check, but only one can pass this.
            models.UniqueConstraint(fields=["student", "course"],
                                    name="unique_enrollment_per_student_course"),
        ]

    def __str__(self) -> str:
        return f"{self.student} -> {self.course.title}"`,
          explanation: {
            ar: "تاريخ محمي من الحذف المتسلسل وتكرار ممنوع بنيويًا حتى تحت طلبات متزامنة.",
            en: "History protected from cascade deletion and duplication prevented structurally even under concurrent requests.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج مكان قواعد سلامة البيانات: أنواع حقول دقيقة، وعشري للأموال، وتمييز `null` عن `blank`.",
      "كل علاقة قرار حذف: `CASCADE` حيث لا معنى للابن وحده، و`PROTECT` والأرشفة حيث التاريخ مهم.",
      "القيود والفهارس في قاعدة البيانات تحرس كل المسارات والتزامنات، لا فحص عرض واحد.",
      "الهجرات تاريخ مُصدَّر للمخطط: توليد ومراجعة ورفع إلى Git مع تعديل النموذج، ولا تحرير لمطبّقة إنتاجيًا.",
      "علاقة تحمل بيانات تستحق وسيطًا صريحًا، و`related_name` يجعل الاستعلامات بلغة المجال.",
    ],
    takeawaysEn: [
      "The model is where integrity rules live: precise field types, decimal for money, and distinguishing `null` from `blank`.",
      "Every relationship is a deletion decision: `CASCADE` where the child is meaningless alone, `PROTECT` and archiving where history matters.",
      "Database constraints and indexes guard every path and concurrency, not one view check.",
      "Migrations are versioned schema history: generate, review, and commit with the model change, never editing production-applied ones.",
      "A relationship carrying data deserves an explicit intermediate, and `related_name` makes queries speak domain language.",
    ],
    glossary: [
      {
        term: "Migration",
        definition: {
          ar: "ملف يصف تغيير مخطط قاعدة البيانات ويربطه بسابقه، يُراجَع ويُرفع إلى Git ويُطبّق بـ`migrate`.",
          en: "A file describing a schema change linked to its predecessor, reviewed, committed to Git, and applied with `migrate`.",
        },
      },
      {
        term: "on_delete",
        definition: {
          ar: "سلوك مصير الصفوف المرتبطة عند حذف الأب: حذف متسلسل أو حماية أو فصل بقيمة فارغة.",
          en: "The fate of related rows when the parent is deleted: cascade, protect, or detach with null.",
        },
      },
      {
        term: "Constraint",
        definition: {
          ar: "قاعدة سلامة تفرضها قاعدة البيانات نفسها كالتفرد وفحص القيم، تحرس كل المسارات.",
          en: "An integrity rule enforced by the database itself, such as uniqueness and value checks, guarding every path.",
        },
      },
      {
        term: "related_name",
        definition: {
          ar: "اسم العلاقة العكسية بلغة المجال يجعل الاستعلامات مقروءة مثل `course.lessons`.",
          en: "The reverse-relationship name in domain language making queries readable, like `course.lessons`.",
        },
      },
      {
        term: "DecimalField",
        definition: {
          ar: "حقل عشري دقيق التمثيل للأموال، بخلاف `FloatField` التقريبي الذي يفقد سنتات.",
          en: "An exactly-representing decimal field for money, unlike approximate `FloatField` which loses cents.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-models-demo.py - integrity rules as executable checks
# (pure Python simulation of model constraints before any database)
from decimal import Decimal


class IntegrityError(Exception):
    pass


class Course:
    _slugs: set[str] = set()

    def __init__(self, title: str, slug: str, price: Decimal):
        if price < 0:  # CheckConstraint: course_price_non_negative
            raise IntegrityError("price must be >= 0")
        if slug in Course._slugs:  # unique slug
            raise IntegrityError(f"duplicate slug: {slug}")
        Course._slugs.add(slug)
        self.title, self.slug, self.price = title, slug, price

    def __str__(self) -> str:
        return self.title


class Enrollment:
    _pairs: set[tuple[str, str]] = set()

    def __init__(self, student: str, course: Course):
        pair = (student, course.slug)
        if pair in Enrollment._pairs:  # UniqueConstraint(student, course)
            raise IntegrityError("student already enrolled in this course")
        Enrollment._pairs.add(pair)
        self.student, self.course = student, course


django = Course("Django Basics", "django-basics", Decimal("49.99"))
print("created:", django, "| price:", django.price)
Enrollment("sara", django)
print("enrolled: sara ->", django.slug)

for label, action in [
    ("negative price", lambda: Course("Bad", "bad", Decimal("-1"))),
    ("duplicate slug", lambda: Course("Copy", "django-basics", Decimal("0"))),
    ("duplicate enrollment", lambda: Enrollment("sara", django)),
]:
    try:
        action()
        print(label, "-> ERROR: should have been rejected")
    except IntegrityError as exc:
        print(label, "-> rejected:", exc)

# Output:
# created: Django Basics | price: 49.99
# enrolled: sara -> django-basics
# negative price -> rejected: price must be >= 0
# duplicate slug -> rejected: duplicate slug: django-basics
# duplicate enrollment -> rejected: student already enrolled in this course`,
    quiz: [
      {
        questionAr:
          "طالب سجّل مرتين في الدورة نفسها رغم فحص في العرض يمنع التكرار، وحدث ذلك عند ضغط الزر مرتين بسرعة. ما الإصلاح الجذري؟",
        questionEn:
          "A student enrolled twice in the same course despite a view check preventing duplicates, happening on a fast double-click. What is the root fix?",
        optionsAr: [
          "تعطيل الزر بجافاسكربت بعد أول ضغطة فقط",
          "إضافة فحص ثانٍ في قالب الصفحة",
          "قيد فريد (`UniqueConstraint`) على (طالب، دورة) في قاعدة البيانات، لأن طلبين متزامنين قد يجتازان فحص التطبيق معًا ولا يجتازان القيد",
          "جعل التسجيل عبر `GET` حتى لا يتكرر",
        ],
        optionsEn: [
          "Only disable the button with JavaScript after the first click",
          "Add a second check in the page template",
          "A `UniqueConstraint` on (student, course) in the database, because two concurrent requests can both pass the application check but cannot both pass the constraint",
          "Make enrollment via GET so it does not repeat",
        ],
        answer: 2,
        explanationAr:
          "سباق التزامن يهزم فحوص التطبيق بنيويًا؛ القيد في قاعدة البيانات هو الحارس الوحيد لكل المسارات، وتعطيل الزر تحسين واجهة لا ضمان سلامة.",
        explanationEn:
          "Concurrency races structurally defeat application checks; the database constraint is the only guard for every path, and disabling the button is a UI improvement, not an integrity guarantee.",
      },
      {
        questionAr:
          "حذف مديرٌ مستخدمًا تجريبيًا فاختفت معه تسجيلات ومدفوعات حقيقية مرتبطة به. ما قرار النمذجة الخاطئ وما الصواب؟",
        questionEn:
          "An admin deleted a test user and real enrollments and payments linked to them vanished too. What modeling decision was wrong, and what is right?",
        optionsAr: [
          "الخطأ في لوحة الإدارة التي تسمح بالحذف أصلًا",
          "علاقات التاريخ المالي كانت `CASCADE` فجرّ الحذف كل المرتبط؛ الصواب `PROTECT` أو أرشفة وتعطيل لبيانات لها قيمة تاريخية ومالية",
          "يجب نسخ قاعدة البيانات قبل كل حذف فقط",
          "المستخدم التجريبي يجب ألا يملك تسجيلات",
        ],
        optionsEn: [
          "The fault is the admin allowing deletion at all",
          "Financial-history relationships were `CASCADE`, so deletion dragged everything related; the right choice is `PROTECT` or archiving/deactivation for data with historical and financial value",
          "Only back up the database before every deletion",
          "A test user must not own enrollments",
        ],
        answer: 1,
        explanationAr:
          "`on_delete` قرار سلامة بيانات لا قيمة افتراضية عابرة؛ النسخ الاحتياطي شبكة أخيرة لا تصميم، ومنع الحذف كليًا ليس دائمًا ممكنًا أو مرغوبًا.",
        explanationEn:
          "`on_delete` is a data-integrity decision, not a casual default; backups are a last net, not a design, and forbidding all deletion is not always possible or desirable.",
      },
      {
        questionAr:
          "عدّل مطوّر نموذجًا وأضاف حقلًا، ورفع الكود دون ملف هجرة، فانهار الإنتاج بخطأ عمود غير موجود. ما القاعدة المنتهكة؟",
        questionEn:
          "A developer changed a model, added a field, and committed code without a migration file, so production crashed with a missing-column error. What rule was violated?",
        optionsAr: [
          "الهجرة جزء من تغيير النموذج نفسه: توليد ومراجعة ورفع إلى Git في الالتزام ذاته حتى يصل مخطط كل بيئة إلى الحالة نفسها",
          "الهجرات اختيارية ما دام الكود صحيحًا",
          "يجب تعديل قاعدة إنتاج يدويًا قبل كل نشر",
          "الحقول الجديدة تضاف تلقائيًا عند أول استعلام",
        ],
        optionsEn: [
          "The migration is part of the model change itself: generate, review, and commit it in the same commit so every environment's schema reaches the same state",
          "Migrations are optional as long as code is correct",
          "Production database must be hand-edited before every deploy",
          "New fields are added automatically at first query",
        ],
        answer: 0,
        explanationAr:
          "لا آلية سحرية تزامن المخطط مع الكود؛ الهجرات هي الطريق الوحيد المضمون، والتعديل اليدوي الإنتاجي يكسر تطابق البيئات.",
        explanationEn:
          "No magic synchronizes schema with code; migrations are the only guaranteed path, and hand-editing production breaks environment consistency.",
      },
      {
        questionAr:
          "سعر دورة `19.99` يظهر في التقارير `19.989999` أحيانًا والحقل `FloatField`. ما السبب والإصلاح؟",
        questionEn:
          "A course price of `19.99` sometimes appears in reports as `19.989999` and the field is `FloatField`. What is the cause and fix?",
        optionsAr: [
          "قاعدة البيانات تفسد الأرقام عشوائيًا",
          "التقارير تحتاج تقريب عرض فقط وينتهي الأمر",
          "السعر يجب أن يخزن نصًا",
          "الأعداد العائمة الثنائية تمثل الكسور العشرية تقريبيًا؛ الأموال تكون `DecimalField` بدقة معلنة وحساباتها بـ`Decimal`",
        ],
        optionsEn: [
          "The database randomly corrupts numbers",
          "Reports only need display rounding and that ends it",
          "Price should be stored as text",
          "Binary floats represent decimal fractions approximately; money belongs in `DecimalField` with declared precision and `Decimal` arithmetic",
        ],
        answer: 3,
        explanationAr:
          "تقريب العرض يخفي العرض لا يصلح تراكم الفروق في الحسابات؛ النص يفقد العمليات والقيود الرقمية، والفساد العشوائي ليس تفسيرًا.",
        explanationEn:
          "Display rounding hides presentation without fixing accumulating arithmetic differences; text loses numeric operations and constraints, and random corruption is not an explanation.",
      },
    ],
  },
  {
    slug: "django-orm-queries-admin",
    titleAr: "استعلامات `ORM` ولوحة الإدارة في Django",
    titleEn: "ORM queries and the Django admin",
    summaryAr:
      "إتقان طبقة الاستعلام (`ORM`) باحتراف: `QuerySet` كسول التقييم (`Lazy Evaluation`) وقابل للتركيب، التصفية بـ`filter` و`exclude` وكائنات `Q` وعمليات بحث الحقول (`Field Lookups`)، الترتيب والتقطيع والعد والتجميع (`Aggregation`)، جلب العلاقات بكفاءة بـ`select_related` و`prefetch_related` وعلاج مشكلة `N+1`، الإنشاء والتحديث والحذف بأمان، ثم لوحة الإدارة (`Admin`) المولّدة من النماذج وتخصيصها بـ`ModelAdmin` دون تحويلها إلى واجهة مستخدم عامة.",
    summaryEn:
      "Mastering the ORM query layer professionally: lazy, composable QuerySets, filtering with `filter`, `exclude`, `Q` objects, and field lookups, ordering, slicing, counting, and aggregation, efficient relationship fetching with `select_related` and `prefetch_related` curing the N+1 problem, safe creation, update, and deletion, then the model-generated admin site customized with `ModelAdmin` without turning it into a public user interface.",
    duration: "115 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/db/queries/",
    prerequisitesAr: [
      "نماذج وعلاقات وقيود من الدرس السابق، بما فيها `related_name`.",
      "قوائم وقواميس Python وفهم التقييم الكسول بوصفه تأجيل التنفيذ حتى الحاجة.",
      "أساسيات `SQL` المفاهيمية: `SELECT` و`WHERE` و`JOIN` و`ORDER BY` و`LIMIT`.",
    ],
    prerequisitesEn: [
      "Models, relationships, and constraints from the previous lesson, including `related_name`.",
      "Python lists and dictionaries, and lazy evaluation as deferring execution until needed.",
      "Conceptual SQL basics: `SELECT`, `WHERE`, `JOIN`, `ORDER BY`, and `LIMIT`.",
    ],
    objectivesAr: [
      "بناء استعلامات `QuerySet` مركبة بالتصفية والاستبعاد وكائنات `Q` وعمليات بحث دقيقة.",
      "فهم التقييم الكسول ومتى يُنفّذ الاستعلام فعليًا ومتى يُعاد تنفيذه مكلفًا.",
      "علاج مشكلة `N+1` بـ`select_related` للعلاقات المفردة و`prefetch_related` للمتعددة.",
      "التجميع والتعليق (`annotate` و`aggregate`) لحساب العد والمجاميع داخل قاعدة البيانات.",
      "تخصيص لوحة الإدارة بـ`ModelAdmin` للبحث والتصفية والعرض دون كسر حدودها الأمنية.",
    ],
    objectivesEn: [
      "Build composable QuerySets with filtering, exclusion, `Q` objects, and precise lookups.",
      "Understand lazy evaluation: when a query actually executes and when it expensively re-executes.",
      "Cure the N+1 problem with `select_related` for single relations and `prefetch_related` for many relations.",
      "Use annotation and aggregation to compute counts and totals inside the database.",
      "Customize the admin with `ModelAdmin` for search, filtering, and display without breaking its security boundaries.",
    ],
    explanationAr: [
      'قلب `ORM` هو **`QuerySet`**: وصف استعلام قابل للتركيب لا نتيجة منفذة. حين تكتب `Course.objects.filter(is_published=True).order_by("-created_at")` لم تلمس قاعدة البيانات بعد؛ أنت تبني وصفًا يترجم إلى `SQL` عند التقييم فقط: التكرار في حلقة أو قالب، أو التحويل إلى قائمة، أو `len()`، أو فحص الحقيقة. هذا **التقييم الكسول (`Lazy Evaluation`)** قوة هائلة: تستطيع تمرير `QuerySet` بين الدوال وإضافة تصفيات بحسب الشروط وبناء استعلام نهائي واحد، بدل تنفيذ استعلامات وسيطة مهدرة. لكنه فخ أيضًا: إعادة تقييم `QuerySet` نفسه في حلقتين تنفّذ الاستعلام مرتين ما لم تحفظ النتائج في قائمة، وفحص `if queryset:` يجلب كل الصفوف بينما `exists()` يسأل قاعدة البيانات سؤال وجود رخيصًا. افهم متى يُنفّذ استعلامك كما تفهم ماذا يعيد.',
      "التصفية لغة دقيقة: `filter` للشروط المتزامنة (و)، و`exclude` للنفي، وكائنات `Q` للمنطق المركب (أو، ونفي مجموعات) الذي لا تعبّر عنه المعاملات وحدها. وعمليات بحث الحقول (`Field Lookups`) بعد الشرطتين السفليتين تضبط المقارنة: `__icontains` لبحث نصي غير حساس لحالة الأحرف، و`__gte` و`__lte` للنطاقات، و`__in` لقائمة قيم، و`__isnull` للفراغ، وعبور العلاقات بـ`course__slug` لتصفية الدروس بمعرّف دورتها في استعلام واحد بضم (`JOIN`) تلقائي. وكل قيمة تمر عبر `ORM` تُعامل كمعامل مربوط (`Parameterized`) لا كنص ملصق في `SQL`، فتغلق باب حقن `SQL` بنيويًا ما دمت لا تكتب `SQL` خامًا بدمج نصوص.",
      "أشهر مرض أداء في تطبيقات Django هو **مشكلة `N+1`**: استعلام واحد لجلب مئة دورة، ثم استعلام إضافي لكل دورة عند لمس علاقتها (دروسها أو مؤلفها) في القالب، فيصبح المجموع مئة وواحدًا. العلاج بحسب شكل العلاقة: **`select_related`** للعلاقات المفردة (`ForeignKey` و`OneToOne`) يجلب المرتبط بضم `JOIN` في الاستعلام نفسه، و**`prefetch_related`** للعلاقات المتعددة (`ManyToMany` والعكسية) ينفّذ استعلامًا ثانيًا مجمعًا ويربط النتائج في Python. القاعدة: كل علاقة ستلمسها في العرض أو القالب يجب أن تُجلب قصدًا بإحدى الأداتين، وعدد الاستعلامات يجب أن يبقى ثابتًا مهما نما عدد الصفوف. قس قبل أن تحسّن: شريط أدوات التصحيح أو `connection.queries` في التطوير يكشفان المرض فورًا.",
      "وللحسابات، ادفع العمل إلى قاعدة البيانات: `annotate` يضيف قيمة محسوبة لكل صف (عدد دروس كل دورة بـ`Count`)، و`aggregate` يحسب قيمة واحدة للمجموعة كلها (مجموع الإيرادات بـ`Sum`، والمتوسط بـ`Avg`)، فيعود إليك رقم واحد بدل جلب آلاف الصفوف وحسابها في Python. أما لوحة الإدارة (`Admin`) فهي واجهة داخلية مولّدة من نماذجك تمنح فريقك بحثًا وتصفية وتحريرًا فوريًا بتسجيل النموذج وتخصيص `ModelAdmin` (`list_display` و`search_fields` و`list_filter`)؛ قيمتها سرعة التشغيل الداخلي، وحدّها أنها ليست واجهة مستخدم عامة ولا بديلًا عن صفحات مصممة لعملائك، وصلاحياتها يجب أن تبقى مقصورة على فريق موثوق.",
    ],
    explanationEn: [
      'The heart of the ORM is the **QuerySet**: a composable query description, not an executed result. When you write `Course.objects.filter(is_published=True).order_by("-created_at")` you have not touched the database yet; you are building a description translated to SQL only at evaluation: iteration in a loop or template, conversion to a list, `len()`, or truthiness checks. This **lazy evaluation** is enormous power: you can pass a QuerySet between functions, add filters conditionally, and build one final query instead of executing wasteful intermediate ones. But it is also a trap: re-evaluating the same QuerySet in two loops executes the query twice unless you cache results in a list, and `if queryset:` fetches every row while `exists()` asks the database a cheap existence question. Understand when your query executes as well as what it returns.',
      "Filtering is a precise language: `filter` for simultaneous conditions (AND), `exclude` for negation, and `Q` objects for compound logic (OR, negated groups) that parameters alone cannot express. Field lookups after double underscores tune comparison: `__icontains` for case-insensitive text search, `__gte` and `__lte` for ranges, `__in` for value lists, `__isnull` for emptiness, and relationship traversal with `course__slug` to filter lessons by their course's slug in one query with an automatic JOIN. Every value passing through the ORM is treated as a bound parameter, never text glued into SQL, structurally closing SQL injection as long as you do not hand-write raw SQL with string concatenation.",
      "The most famous performance disease in Django apps is the **N+1 problem**: one query fetching a hundred courses, then an extra query per course when its relationship (lessons or author) is touched in the template, totaling a hundred and one. The cure depends on relationship shape: **`select_related`** for single relations (`ForeignKey`, `OneToOne`) fetches the related object with a JOIN in the same query, while **`prefetch_related`** for many relations (`ManyToMany`, reverse relations) runs one extra batched query and stitches results in Python. The rule: every relationship you will touch in view or template must be fetched deliberately with one of the two tools, and query count must stay constant as rows grow. Measure before optimizing: the debug toolbar or `connection.queries` in development reveals the disease immediately.",
      "For calculations, push work into the database: `annotate` adds a computed value per row (lesson count per course with `Count`), and `aggregate` computes one value for the whole set (revenue total with `Sum`, average with `Avg`), returning a single number instead of fetching thousands of rows to compute in Python. The admin site is an internal interface generated from your models giving your team instant search, filtering, and editing by registering the model and customizing `ModelAdmin` (`list_display`, `search_fields`, `list_filter`); its value is internal operational speed, and its limit is that it is not a public user interface nor a substitute for pages designed for your customers, with permissions kept to a trusted team.",
    ],
    sections: [
      {
        title: {
          ar: "تصفية مركبة وبحث دقيق وتقييم كسول واعٍ",
          en: "Composable filtering, precise lookups, and aware lazy evaluation",
        },
        paragraphs: {
          ar: [
            "ابنِ الاستعلام تدريجيًا: ابدأ بالمجموعة المنشورة، أضف بحثًا نصيًا عند وجوده، أضف نطاق سعر عند تحديده، ثم رتّب وقطّع. لأن `QuerySet` كسول، كل خطوة تعدّل الوصف فقط ولا تنفّذ شيئًا حتى يستهلك القالب النتائج، فيخرج استعلام `SQL` واحد محكم. واستخدم `Q` حين يحتاج المنطق «أو»: دورات مجانية أو مخفضة، وعنوان يحتوي كلمة أو ملخص يحتويها. وانتبه أن `exclude` مع علاقات متعددة له دلالات دقيقة قد تفاجئ؛ اختبر الاستعلامات المعقدة ببيانات حقيقية الشكل.",
            "عند الاستهلاك اختر الأداة الرخيصة الصحيحة: `exists()` لسؤال الوجود بدل جلب الصفوف، و`count()` للعد في قاعدة البيانات بدل `len()` التي تجلب كل شيء، و`first()` لأول نتيجة أو `None`، و`get()` لنتيجة وحيدة متوقعة مع معالجة غيابها وتعددها، و`get_object_or_404` في العروض. والتقطيع `[:20]` يترجم إلى `LIMIT` في قاعدة البيانات فلا تجلب ألف صف لتعرض عشرين. هذه القرارات الصغيرة هي الفرق بين صفحة تستجيب في أجزاء الثانية وصفحة تنهار تحت بيانات حقيقية.",
          ],
          en: [
            "Build the query gradually: start with the published set, add text search when present, add a price range when specified, then order and slice. Because QuerySets are lazy, each step only refines the description and executes nothing until the template consumes results, producing one tight SQL query. Use `Q` when logic needs OR: free or discounted courses, a title containing a word or a summary containing it. Beware that `exclude` across many-relations has subtle semantics that can surprise; test complex queries with realistically shaped data.",
            "At consumption, choose the cheap correct tool: `exists()` for existence instead of fetching rows, `count()` for database-side counting instead of `len()` fetching everything, `first()` for the first result or `None`, `get()` for an expected single result handling absence and multiplicity, and `get_object_or_404` in views. Slicing `[:20]` translates to a database `LIMIT`, so you never fetch a thousand rows to show twenty. These small decisions are the difference between a page responding in fractions of a second and one collapsing under real data.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/services.py - composable, lazy, one final SQL query
from decimal import Decimal

from django.db.models import Q, QuerySet

from .models import Course


def search_courses(query: str = "", max_price: Decimal | None = None,
                   free_only: bool = False) -> QuerySet[Course]:
    courses = Course.objects.filter(is_published=True)
    if query:
        courses = courses.filter(
            Q(title__icontains=query) | Q(summary__icontains=query)
        )
    if free_only:
        courses = courses.filter(price=0)
    elif max_price is not None:
        courses = courses.filter(price__lte=max_price)
    # Still lazy here: no SQL has run. Ordering + slice become
    # ORDER BY ... LIMIT 20 in the single executed query.
    return courses.order_by("-created_at")[:20]


def course_exists(slug: str) -> bool:
    # exists() asks a cheap existence question; bool(queryset) would
    # fetch every matching row just to answer yes/no.
    return Course.objects.filter(slug=slug, is_published=True).exists()


def published_count() -> int:
    return Course.objects.filter(is_published=True).count()  # COUNT in SQL`,
          explanation: {
            ar: "استعلام يُبنى على مراحل وينفّذ مرة واحدة عند الاستهلاك، مع أدوات رخيصة للوجود والعد بدل جلب الصفوف.",
            en: "A query built in stages executing once at consumption, with cheap existence and counting tools instead of fetching rows.",
          },
          expectedOutput: `>>> search_courses(query="django", max_price=Decimal("50"))
<QuerySet [<Course: Django Basics>, <Course: Django APIs>]>
# Exactly one SQL query ran, with WHERE + ORDER BY + LIMIT 20.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `len(queryset)` و`bool(queryset)` يجلبان كل الصفوف",
            en: "Warning: `len(queryset)` and `bool(queryset)` fetch every row",
          },
          body: {
            ar: "لسؤال «هل يوجد؟» استخدم `exists()`، وللعدد استخدم `count()`، فكلاهما يعمل داخل قاعدة البيانات. جلب آلاف الكائنات للإجابة عن نعم/لا أو رقم إهدار يتضخم مع نمو البيانات.",
            en: "For 'does it exist?' use `exists()`, and for a number use `count()`; both work inside the database. Fetching thousands of objects to answer yes/no or a number is waste that grows with data.",
          },
        },
      },
      {
        title: {
          ar: "علاج `N+1` وجلب العلاقات قصدًا",
          en: "Curing N+1 and fetching relationships deliberately",
        },
        paragraphs: {
          ar: [
            'شخّص المرض بعدّ الاستعلامات لا بالتخمين: صفحة قائمة تنفّذ استعلامًا واحدًا ثم استعلامًا لكل صف عند لمس علاقة هي `N+1` كلاسيكية. العلاج يطابق شكل العلاقة: دروس الدورة علاقة عكسية متعددة فتُجلب بـ`prefetch_related("lessons")` في استعلام ثانٍ مجمع، ومؤلف الدرس أو دورته علاقة مفردة فتُجلب بـ`select_related("course")` بضم في الاستعلام نفسه. وبعد العلاج يجب أن يثبت عدد الاستعلامات (اثنان أو ثلاثة) مهما كان عدد الصفوف عشرًا أو ألفًا؛ هذا الثبات هو اختبار النجاح الحقيقي.',
            "لا تفرط في الجلب المسبق أيضًا: جلب علاقات لن تلمسها إهدار ذاكرة ووقت. القاعدة أن تقرأ العرض والقالب وتعدد العلاقات الملموسة فعلًا ثم تجلبها قصدًا. وعند الحاجة لتصفية العلاقة المجلوبة أو ترتيبها استخدم `Prefetch` بكائن `QuerySet` مخصص بدل جلب كل شيء وتصفيته في Python. وقيّم النتيجة بعدّ الاستعلامات في الاختبارات (`assertNumQueries`) حتى لا يعود المرض مع تعديل قالب لاحق.",
          ],
          en: [
            'Diagnose by counting queries, not guessing: a list page executing one query then one per row when touching a relationship is classic N+1. The cure matches relationship shape: a course\'s lessons are a reverse many-relation fetched with `prefetch_related("lessons")` in one batched second query, while a lesson\'s course is a single relation fetched with `select_related("course")` via a JOIN in the same query. After the cure, query count must stay constant (two or three) whether rows number ten or a thousand; that constancy is the real success test.',
            "Do not over-fetch either: prefetching relationships you never touch wastes memory and time. The rule is to read the view and template, enumerate relationships actually touched, then fetch them deliberately. When the fetched relationship needs filtering or ordering, use `Prefetch` with a custom QuerySet instead of fetching everything and filtering in Python. Verify with query-count assertions in tests (`assertNumQueries`) so the disease does not return with a later template edit.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - relationships fetched deliberately, constant queries
from django.db.models import Count, Prefetch
from django.shortcuts import get_object_or_404, render

from .models import Course, Lesson


def course_list(request):
    # annotate: lesson count computed in SQL, not by touching relations.
    # prefetch_related: lessons for ALL courses in ONE extra query.
    courses = (
        Course.objects.filter(is_published=True)
        .annotate(lessons_count=Count("lessons"))
        .prefetch_related(
            Prefetch("lessons",
                     queryset=Lesson.objects.order_by("position"))
        )
        .order_by("-created_at")
    )
    # Template may now use course.lessons_count and course.lessons.all
    # with zero extra queries per course. Total: 2 queries, always.
    return render(request, "courses/list.html", {"courses": courses})


def lesson_detail(request, course_slug: str, lesson_id: int):
    # select_related: lesson + its course in ONE query via JOIN.
    lesson = get_object_or_404(
        Lesson.objects.select_related("course"),
        id=lesson_id, course__slug=course_slug,
    )
    return render(request, "courses/lesson.html", {"lesson": lesson})`,
          explanation: {
            ar: "علاقات متعددة تُجلب مجمعة ومفردة تُضم، وعدّ محسوب في `SQL`، فيثبت عدد الاستعلامات مهما نمت الصفوف.",
            en: "Many-relations batched, single relations joined, counts computed in SQL, so query count stays constant as rows grow.",
          },
          expectedOutput: `# Before: 1 + 100 queries for 100 courses (N+1)
# After:  2 queries total, for 10 courses or 1,000 alike`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثبّت عدد الاستعلامات في اختبار",
            en: "Tip: pin the query count in a test",
          },
          body: {
            ar: "استخدم `assertNumQueries` في اختبار صفحة القائمة حتى يفشل أي تعديل قالب يعيد `N+1` قبل وصوله إلى الإنتاج. الأداء الذي لا يحرسه اختبار يتراجع بصمت مع كل ميزة جديدة.",
            en: "Use `assertNumQueries` in a list-page test so any template change reintroducing N+1 fails before production. Performance unguarded by tests silently regresses with every new feature.",
          },
        },
      },
      {
        title: {
          ar: "تجميع وحساب في قاعدة البيانات وإدارة داخلية منتجة",
          en: "Aggregation in the database and a productive internal admin",
        },
        paragraphs: {
          ar: [
            "أسئلة الأعمال (كم دورة منشورة؟ ما مجموع الإيرادات؟ ما متوسط السعر؟) تجاب في قاعدة البيانات بـ`aggregate` فيعود رقم واحد، لا بجلب الصفوف وحسابها في Python. و`annotate` مع `Count` و`Sum` و`Avg` يضيف حسابًا لكل صف لعرضه في القوائم والتقارير. وانتبه لدلالات `Count` مع علاقات متعددة قد تضاعف العد بسبب الضم؛ عندها يلزم `distinct=True` أو إعادة صياغة الاستعلام. وكل حساب مالي يبقى عشريًا من قاعدة البيانات إلى العرض.",
            "لوحة الإدارة تُبنى بتسجيل النموذج وتخصيص `ModelAdmin`: أعمدة عرض وبحث وتصفية وترتيب وروابط علاقات، فيحصل الفريق على أداة تشغيل داخلية في دقائق. اضبط `list_display` لما يحتاجه المشغّل فعلًا، و`search_fields` لحقول البحث النصي، و`list_filter` للتصفيات الشائعة، و`readonly_fields` لحقول لا تُحرر يدويًا كالتوقيتات. وحدودها واضحة: صلاحيات لفريق موثوق فقط، وليست واجهة عملاء ولا بديلًا عن صفحات مصممة، ولا تُفتح للعامة أبدًا. الجدول التالي يلخّص اختيار أداة الاستعلام.",
          ],
          en: [
            "Business questions (how many published courses? total revenue? average price?) are answered in the database with `aggregate`, returning one number, not by fetching rows to compute in Python. `annotate` with `Count`, `Sum`, and `Avg` adds per-row computation for lists and reports. Mind `Count` semantics across many-relations, where joins can multiply counts; then `distinct=True` or query reformulation is needed. All financial computation stays decimal from database to display.",
            "The admin is built by registering the model and customizing `ModelAdmin`: display columns, search, filters, ordering, and relationship links, giving the team an internal operations tool in minutes. Set `list_display` to what operators actually need, `search_fields` for text search fields, `list_filter` for common filters, and `readonly_fields` for fields never hand-edited such as timestamps. Its boundaries are clear: permissions for a trusted team only, not a customer interface nor a substitute for designed pages, and never opened to the public. The table below summarizes query-tool choice.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/services.py - business answers computed in the database
from django.db.models import Avg, Count, Sum

from .models import Course, Enrollment


def catalog_stats() -> dict:
    # One aggregate query returns every headline number.
    return Course.objects.filter(is_published=True).aggregate(
        published=Count("id"),
        average_price=Avg("price"),
        total_catalog_value=Sum("price"),
    )


def top_courses(limit: int = 5):
    # Per-row annotation: active enrollments counted in SQL.
    return (
        Course.objects.filter(is_published=True)
        .annotate(active_enrollments=Count(
            "enrollments", filter=models_q_active()))
        .order_by("-active_enrollments")[:limit]
    )


def models_q_active():
    from django.db.models import Q
    return Q(enrollments__is_active=True)


# courses/admin.py - internal operations tool, trusted team only
from django.contrib import admin

from .models import Course, Enrollment, Lesson


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ["title", "slug", "price", "is_published", "created_at"]
    search_fields = ["title", "slug"]
    list_filter = ["is_published", "created_at"]
    prepopulated_fields = {"slug": ["title"]}
    readonly_fields = ["created_at", "updated_at"]


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ["title", "course", "position"]
    list_select_related = ["course"]  # admin lists suffer N+1 too
    ordering = ["course", "position"]


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ["student", "course", "enrolled_at", "is_active"]
    list_filter = ["is_active", "enrolled_at"]
    readonly_fields = ["enrolled_at"]`,
          explanation: {
            ar: "حسابات أعمال داخل قاعدة البيانات ولوحة إدارة مخصصة للتشغيل الداخلي مع علاج `N+1` في قوائمها أيضًا.",
            en: "Business computation inside the database and a customized admin for internal operations, with N+1 cured in its lists too.",
          },
          expectedOutput: `$ python manage.py shell -c "from courses.services import catalog_stats; print(catalog_stats())"
{'published': 11, 'average_price': Decimal('39.99'), 'total_catalog_value': Decimal('439.89')}`,
        },
        table: {
          title: {
            ar: "اختيار أداة الاستعلام الصحيحة",
            en: "Choosing the right query tool",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل يوجد صف مطابق؟",
                "`exists()`",
                "سؤال وجود رخيص داخل قاعدة البيانات",
              ],
              cellsEn: [
                "Does a matching row exist?",
                "`exists()`",
                "A cheap existence question inside the database",
              ],
            },
            {
              cellsAr: [
                "عدد الصفوف فقط",
                "`count()`",
                "عدّ في `SQL` دون جلب كائنات",
              ],
              cellsEn: [
                "Row count only",
                "`count()`",
                "Counting in SQL without fetching objects",
              ],
            },
            {
              cellsAr: [
                "علاقة مفردة لكل صف",
                "`select_related`",
                "ضم `JOIN` في الاستعلام نفسه",
              ],
              cellsEn: [
                "Single relation per row",
                "`select_related`",
                "A JOIN in the same query",
              ],
            },
            {
              cellsAr: [
                "علاقة متعددة لكل صف",
                "`prefetch_related`",
                "استعلام ثانٍ مجمع يربط في Python",
              ],
              cellsEn: [
                "Many relation per row",
                "`prefetch_related`",
                "One batched second query stitched in Python",
              ],
            },
            {
              cellsAr: [
                "مجموع أو متوسط مجموعة",
                "`aggregate`",
                "رقم واحد يعود من قاعدة البيانات",
              ],
              cellsEn: [
                "Set total or average",
                "`aggregate`",
                "One number returned from the database",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإدارة أداة فريق لا واجهة عملاء",
            en: "Note: the admin is a team tool, not a customer interface",
          },
          body: {
            ar: "لوحة الإدارة سريعة ومفيدة داخليًا، لكن تجربتها وصلاحياتها مصممة لموظفين موثوقين. لا تعرضها للعملاء ولا تمنح صلاحياتها إلا لمن يحتاجها فعلًا، وابنِ واجهات عامة مصممة لجمهورك.",
            en: "The admin is fast and useful internally, but its experience and permissions are designed for trusted staff. Do not expose it to customers or grant its permissions beyond genuine need; build designed public interfaces for your audience.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "لمس علاقات في القالب دون جلب مسبق فيولد `N+1`",
          en: "Touching relationships in templates without prefetching, breeding N+1",
        },
        body: {
          ar: "الصفحة تعمل ببيانات تجريبية صغيرة وتنهار أداءً مع بيانات حقيقية. عدّ العلاقات الملموسة في العرض والقالب واجلبها بـ`select_related` أو `prefetch_related` وثبّت العدد باختبار.",
          en: "The page works on small sample data and collapses in performance on real data. Enumerate relationships touched in view and template, fetch them with `select_related` or `prefetch_related`, and pin the count with a test.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استخدام `len()` وفحص الحقيقة على `QuerySet` كبير",
          en: "Using `len()` and truthiness on a large QuerySet",
        },
        body: {
          ar: "كلاهما يجلب كل الصفوف للإجابة عن عدد أو وجود. `count()` و`exists()` يعملان داخل قاعدة البيانات ويبقيان رخيصين مهما نمت البيانات.",
          en: "Both fetch every row to answer a count or existence question. `count()` and `exists()` work inside the database and stay cheap as data grows.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "كتابة `SQL` خام بدمج نصوص مستخدم",
          en: "Hand-writing raw SQL with concatenated user text",
        },
        body: {
          ar: "دمج إدخال المستخدم في نص `SQL` يفتح حقن `SQL` الذي يغلقه `ORM` بنيويًا بالمعاملات المربوطة. ابقَ داخل `ORM`، وإن اضطررت لخام فبمعاملات مربوطة دائمًا لا بدمج أبدًا.",
          en: "Concatenating user input into SQL text opens the SQL injection the ORM structurally closes with bound parameters. Stay inside the ORM, and if raw is unavoidable, always use bound parameters, never concatenation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صفحة قائمة بلا `N+1` وعدّ محسوب في `SQL`",
          en: "A list page without N+1 and SQL-computed counts",
        },
        prompt: {
          ar: "اكتب عرض قائمة دورات منشورة يعرض لكل دورة عدد دروسها وعناوين أول دروسها، بحيث يبقى عدد الاستعلامات ثابتًا مهما كان عدد الدورات، واشرح اختيار كل أداة جلب في تعليقات.",
          en: "Write a published-course list view showing each course's lesson count and first lesson titles, keeping query count constant regardless of course count, explaining each fetching-tool choice in comments.",
        },
        requirements: {
          ar: [
            "عدّ الدروس بـ`annotate` و`Count` داخل قاعدة البيانات.",
            "دروس كل الدورات بـ`prefetch_related` و`Prefetch` مرتبة بالموضع.",
            "تعليق يثبت أن العدد الكلي استعلامان مهما نمت الصفوف.",
          ],
          en: [
            "Lesson counts via `annotate` and `Count` inside the database.",
            "All courses' lessons via `prefetch_related` and ordered `Prefetch`.",
            "A comment establishing the total stays two queries as rows grow.",
          ],
        },
        hint: {
          ar: "العلاقة العكسية المتعددة لا ينفعها `select_related`؛ أداتها `prefetch_related` لأنها لا تُضم في صف واحد.",
          en: "A reverse many-relation cannot use `select_related`; its tool is `prefetch_related` because it cannot join into one row.",
        },
        solution: {
          language: "python",
          code: `# courses/views.py
from django.db.models import Count, Prefetch
from django.shortcuts import render

from .models import Course, Lesson


def course_list(request):
    courses = (
        Course.objects.filter(is_published=True)
        # Count computed in SQL: template reads course.lessons_count
        # without touching the relation per course.
        .annotate(lessons_count=Count("lessons"))
        # Reverse many-relation: one batched query for every course's
        # lessons, ordered by position, stitched in Python.
        .prefetch_related(
            Prefetch("lessons",
                     queryset=Lesson.objects.order_by("position"))
        )
        .order_by("-created_at")
    )
    # Total: 2 queries whether there are 10 courses or 1,000.
    return render(request, "courses/list.html", {"courses": courses})`,
          explanation: {
            ar: "عدد استعلامات ثابت بنيويًا: واحد للدورات مع العد وواحد مجمع للدروس كلها.",
            en: "Structurally constant query count: one for courses with counts, one batched for all lessons.",
          },
        },
      },
      {
        title: {
          ar: "تخصيص إدارة الدورات والتسجيلات",
          en: "Customizing course and enrollment admin",
        },
        prompt: {
          ar: "سجّل نموذجي `Course` و`Enrollment` في الإدارة بتخصيص يعرض الأعمدة المفيدة للمشغّل، وبحثًا نصيًا، وتصفيات شائعة، وحقولًا للقراءة فقط للتوقيتات، وتعبئة تلقائية للـ`slug` من العنوان، مع علاج `N+1` في قائمة التسجيلات.",
          en: "Register `Course` and `Enrollment` in the admin with customization showing operator-useful columns, text search, common filters, read-only timestamps, slug auto-population from title, and N+1 cured in the enrollment list.",
        },
        requirements: {
          ar: [
            "`list_display` و`search_fields` و`list_filter` ذات معنى تشغيلي.",
            "`prepopulated_fields` للـ`slug` و`readonly_fields` للتوقيتات.",
            "`list_select_related` لعلاقات قائمة التسجيلات.",
          ],
          en: [
            "Operationally meaningful `list_display`, `search_fields`, and `list_filter`.",
            "`prepopulated_fields` for slug and `readonly_fields` for timestamps.",
            "`list_select_related` for enrollment-list relationships.",
          ],
        },
        hint: {
          ar: "قوائم الإدارة تعاني `N+1` كأي قالب؛ `list_select_related` هو علاجها للعلاقات المفردة المعروضة.",
          en: "Admin lists suffer N+1 like any template; `list_select_related` is their cure for displayed single relations.",
        },
        solution: {
          language: "python",
          code: `# courses/admin.py
from django.contrib import admin

from .models import Course, Enrollment


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ["title", "slug", "price", "is_published", "created_at"]
    search_fields = ["title", "slug"]
    list_filter = ["is_published", "created_at"]
    prepopulated_fields = {"slug": ["title"]}
    readonly_fields = ["created_at", "updated_at"]


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ["student", "course", "enrolled_at", "is_active"]
    list_filter = ["is_active", "enrolled_at"]
    search_fields = ["student__username", "course__title"]
    # Student and course are single relations shown per row:
    # join them in the list query instead of querying per row.
    list_select_related = ["student", "course"]
    readonly_fields = ["enrolled_at"]`,
          explanation: {
            ar: "أداة تشغيل داخلية منتجة وآمنة الحدود، بأداء ثابت في قوائمها كصفحات الموقع تمامًا.",
            en: "A productive internal operations tool with safe boundaries and constant performance in its lists, just like site pages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`QuerySet` وصف كسول قابل للتركيب ينفّذ عند الاستهلاك فقط؛ افهم متى ينفّذ استعلامك.",
      "تصفية دقيقة بـ`filter` و`exclude` و`Q` وعمليات بحث، ومعاملات مربوطة تغلق حقن `SQL` بنيويًا.",
      "`N+1` يعالج بشكل العلاقة: `select_related` للمفردة و`prefetch_related` للمتعددة، وعدد ثابت يثبته اختبار.",
      "الحسابات في قاعدة البيانات بـ`annotate` و`aggregate`، وأسئلة الوجود والعد بـ`exists` و`count`.",
      "الإدارة أداة فريق موثوق مولّدة من النماذج، لا واجهة عملاء ولا بديل عن صفحات مصممة.",
    ],
    takeawaysEn: [
      "A QuerySet is a lazy, composable description executing only at consumption; understand when your query runs.",
      "Precise filtering with `filter`, `exclude`, `Q`, and lookups, with bound parameters structurally closing SQL injection.",
      "N+1 is cured by relationship shape: `select_related` for single, `prefetch_related` for many, with constant count pinned by a test.",
      "Computation in the database via `annotate` and `aggregate`; existence and counting via `exists` and `count`.",
      "The admin is a trusted-team tool generated from models, not a customer interface or a substitute for designed pages.",
    ],
    glossary: [
      {
        term: "QuerySet",
        definition: {
          ar: "وصف استعلام كسول قابل للتركيب يترجم إلى `SQL` عند الاستهلاك فقط.",
          en: "A lazy, composable query description translated to SQL only at consumption.",
        },
      },
      {
        term: "Lazy Evaluation",
        definition: {
          ar: "تأجيل تنفيذ الاستعلام حتى الحاجة الفعلية إلى النتائج، فيُبنى استعلام واحد محكم.",
          en: "Deferring query execution until results are actually needed, building one tight query.",
        },
      },
      {
        term: "N+1 Problem",
        definition: {
          ar: "استعلام أول ثم استعلام لكل صف عند لمس علاقة، فيتضخم العدد مع نمو الصفوف.",
          en: "One initial query plus one per row when touching a relationship, growing with row count.",
        },
      },
      {
        term: "select_related / prefetch_related",
        definition: {
          ar: "أداتا جلب العلاقات قصدًا: ضم للمفردة واستعلام مجمع للمتعددة.",
          en: "Deliberate relationship-fetching tools: a join for single relations, a batched query for many.",
        },
      },
      {
        term: "Aggregation",
        definition: {
          ar: "حساب قيم مجمعة كالعد والمجموع والمتوسط داخل قاعدة البيانات بدل Python.",
          en: "Computing set values such as count, sum, and average inside the database instead of Python.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-orm-demo.py - lazy composition + N+1 cure, simulated
# (pure Python: counts "queries" the way an ORM would issue them)
from dataclasses import dataclass


@dataclass
class Course:
    title: str
    published: bool
    lessons: list[str]


DB = [
    Course("Django Basics", True, ["MVT", "URLs", "Templates"]),
    Course("Node.js Backend", True, ["Event Loop", "Streams"]),
    Course("Draft Course", False, ["WIP"]),
]

queries = 0


def fetch_courses() -> list[Course]:
    global queries
    queries += 1  # ONE query for all courses (lessons prefetched)
    return [c for c in DB if c.published]


def fetch_lessons_naive(course: Course) -> list[str]:
    global queries
    queries += 1  # one query PER course: the N+1 disease
    return course.lessons


# Naive: 1 + N queries
queries = 0
for course in fetch_courses():
    print(course.title, "->", len(fetch_lessons_naive(course)), "lessons")
print("naive total queries:", queries)

# Prefetched: lessons arrived with the courses, zero extra queries
queries = 0
for course in fetch_courses():
    print(course.title, "->", len(course.lessons), "lessons")
print("prefetched total queries:", queries)
assert queries == 1

# Output:
# Django Basics -> 3 lessons
# Node.js Backend -> 2 lessons
# naive total queries: 3
# Django Basics -> 3 lessons
# Node.js Backend -> 2 lessons
# prefetched total queries: 1`,
    quiz: [
      {
        questionAr:
          "صفحة قائمة دورات تنفّذ 101 استعلام لعرض 100 دورة مع عدد دروس كل منها في القالب. ما التشخيص والعلاج؟",
        questionEn:
          "A course list page executes 101 queries to show 100 courses with each one's lesson count in the template. What is the diagnosis and cure?",
        optionsAr: [
          "قاعدة البيانات بطيئة ويجب ترقيتها فقط",
          "يجب تخزين الصفحة كاملة في الذاكرة إلى الأبد",
          "القوالب لا يجب أن تعرض أعدادًا",
          "مشكلة `N+1`: لمس علاقة الدروس لكل دورة يولّد استعلامًا لكل صف؛ العلاج عدّ بـ`annotate(Count)` وجلب الدروس بـ`prefetch_related` فيثبت العدد مهما نمت الصفوف",
        ],
        optionsEn: [
          "The database is slow and only needs upgrading",
          "The whole page must be cached in memory forever",
          "Templates must not display counts",
          "The N+1 problem: touching the lessons relation per course generates a query per row; the cure is counting with `annotate(Count)` and fetching lessons with `prefetch_related`, keeping count constant as rows grow",
        ],
        answer: 3,
        explanationAr:
          "نمط 1+N بصمة تشخيصية واضحة؛ ترقية العتاد أو التخزين الأبدي يخفيان المرض ولا يعالجانه، والعرض العددي مشروع تمامًا بأداة صحيحة.",
        explanationEn:
          "The 1+N pattern is a clear diagnostic fingerprint; hardware upgrades or eternal caching hide the disease without curing it, and displaying counts is fully legitimate with the right tool.",
      },
      {
        questionAr:
          "كود يفحص `if Course.objects.filter(slug=slug):` لمعرفة وجود دورة في جدول ضخم. ما المشكلة والبديل؟",
        questionEn:
          "Code checks `if Course.objects.filter(slug=slug):` to test course existence in a huge table. What is the problem and alternative?",
        optionsAr: [
          "لا مشكلة؛ فحص الحقيقة أسرع الطرق",
          "يجب استخدام `len()` بدل فحص الحقيقة",
          "فحص حقيقة `QuerySet` يجلب كل الصفوف المطابقة؛ البديل `exists()` الذي يسأل قاعدة البيانات سؤال وجود رخيصًا دون جلب كائنات",
          "التصفية بـ`slug` غير مدعومة",
        ],
        optionsEn: [
          "No problem; truthiness is the fastest way",
          "`len()` must replace truthiness",
          "QuerySet truthiness fetches every matching row; the alternative is `exists()`, asking the database a cheap existence question without fetching objects",
          "Filtering by slug is unsupported",
        ],
        answer: 2,
        explanationAr:
          "`len()` يعاني الجلب الكامل نفسه؛ أدوات الوجود والعد مصممة لتعمل داخل قاعدة البيانات وتبقى رخيصة مع النمو.",
        explanationEn:
          "`len()` suffers the same full fetch; existence and counting tools are designed to work inside the database and stay cheap as data grows.",
      },
      {
        questionAr:
          "بحث مستخدم يدخل نصًا يمر إلى `filter(title__icontains=query)`. هل الموقع معرّض لحقن `SQL` عبر هذا المسار؟",
        questionEn:
          "A user search text flows into `filter(title__icontains=query)`. Is the site exposed to SQL injection through this path?",
        optionsAr: [
          "نعم؛ أي إدخال مستخدم في استعلام يعني حقنًا",
          "لا؛ `ORM` يمرر القيم كمعاملات مربوطة لا كنص ملصق في `SQL`، فتُعامل كبيانات لا كشيفرة؛ الخطر يبدأ مع `SQL` خام مدمج النصوص",
          "الحماية تعتمد على طول نص البحث فقط",
          "الحقن ممكن فقط في قواعد `SQLite`",
        ],
        optionsEn: [
          "Yes; any user input in a query means injection",
          "No; the ORM passes values as bound parameters, not text glued into SQL, so they are treated as data, not code; danger begins with string-concatenated raw SQL",
          "Protection depends only on search-text length",
          "Injection is possible only in SQLite",
        ],
        answer: 1,
        explanationAr:
          "المعاملات المربوطة فصل بنيوي بين الشيفرة والبيانات في كل محركات قواعد البيانات المدعومة؛ الطول والمحرك لا يغيران هذا المبدأ.",
        explanationEn:
          "Bound parameters are a structural separation of code and data across all supported database engines; length and engine do not change this principle.",
      },
      {
        questionAr:
          "فريق يقترح فتح لوحة إدارة Django للعملاء كواجهة حساباتهم «لأنها جاهزة». ما التقييم الصحيح؟",
        questionEn:
          "A team proposes opening the Django admin to customers as their account interface 'because it is ready'. What is the correct assessment?",
        optionsAr: [
          "الإدارة أداة فريق موثوق بصلاحيات وتجربة داخلية؛ فتحها للعملاء يعرّض بيانات وصلاحيات خطرة، والصواب بناء واجهات عامة مصممة بصلاحيات مقصودة",
          "فكرة ممتازة توفر وقت بناء الواجهات",
          "يكفي تغيير ألوان الإدارة لتصبح واجهة عملاء",
          "الإدارة آمنة للعامة ما دام التسجيل مغلقًا",
        ],
        optionsEn: [
          "The admin is a trusted-team tool with internal permissions and experience; opening it to customers exposes dangerous data and permissions, and the right move is building designed public interfaces with intended permissions",
          "An excellent idea saving interface-building time",
          "Recoloring the admin suffices to make it a customer interface",
          "The admin is safe for the public as long as registration is closed",
        ],
        answer: 0,
        explanationAr:
          "جاهزية الأداة داخليًا لا تجعلها منتجًا عامًا؛ حدود الصلاحيات والتجربة والبيانات مختلفة جذريًا بين فريق موثوق وعملاء.",
        explanationEn:
          "An internal tool's readiness does not make it a public product; permission, experience, and data boundaries differ radically between a trusted team and customers.",
      },
    ],
  },
  {
    slug: "django-forms-validation-unit-1-project",
    titleAr: "النماذج والتحقق ومشروع الوحدة الأولى",
    titleEn: "Forms, validation, and the Unit 1 project",
    summaryAr:
      "إغلاق الوحدة بطبقة إدخال آمنة ومشروع متكامل: نماذج Django (`Forms`) و`ModelForm` المولّدة من النماذج، دورة التحقق (`Validation`) من الحقول إلى `clean_<field>` و`clean` الشامل، عرض الأخطاء بوصولية، حماية `CSRF` في كل نموذج `POST`، نمط العرض الكامل لمعالجة النموذج مع إعادة التوجيه بعد النجاح، ثم مشروع وحدة أولى يجمع المعمارية والإعدادات والروابط والقوالب والنماذج والاستعلامات والإدارة في تطبيق دورات صغير مكتمل.",
    summaryEn:
      "Closing the unit with a safe input layer and an integrated project: Django forms and model-generated `ModelForm`s, the validation cycle from fields to `clean_<field>` and form-wide `clean`, accessible error display, CSRF protection in every POST form, the complete form-handling view pattern with redirect after success, then a Unit 1 project combining architecture, settings, URLs, templates, models, queries, and admin into a small complete courses application.",
    duration: "120 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/forms/",
    prerequisitesAr: [
      "عروض وقوالب ونماذج واستعلامات من دروس الوحدة السابقة كلها.",
      "عناصر نماذج `HTML` ومنهج `POST` وحماية `CSRF` من درس القوالب.",
      "معالجة أخطاء Python والاستثناءات من مسار Python.",
    ],
    prerequisitesEn: [
      "Views, templates, models, and queries from all previous unit lessons.",
      "HTML form elements, the POST method, and CSRF protection from the templates lesson.",
      "Python error handling and exceptions from the Python track.",
    ],
    objectivesAr: [
      "بناء نماذج بـ`Form` و`ModelForm` واختيار الأنسب لكل حالة إدخال.",
      "كتابة تحقق متعدد المستويات: حقول و`clean_<field>` و`clean` شامل بين الحقول.",
      "معالجة النموذج في العرض بنمط كامل: عرض فارغ، ربط بالبيانات، تحقق، حفظ، إعادة توجيه.",
      "عرض أخطاء التحقق بوصولية ووضوح دون فقدان إدخال المستخدم عند الفشل.",
      "تجميع مشروع وحدة أولى متكامل يربط كل طبقات الوحدة في تطبيق واحد يعمل وموثّق.",
    ],
    objectivesEn: [
      "Build forms with `Form` and `ModelForm`, choosing the right one per input case.",
      "Write multi-level validation: fields, `clean_<field>`, and form-wide cross-field `clean`.",
      "Handle a form in a view with the complete pattern: blank display, data binding, validation, save, redirect.",
      "Display validation errors accessibly and clearly without losing user input on failure.",
      "Assemble an integrated Unit 1 project connecting every unit layer into one working, documented application.",
    ],
    explanationAr: [
      "النموذج (`Form`) في Django ليس مجرد رسم حقول `HTML`؛ إنه **عقد إدخال** يعرّف الحقول وأنواعها وقيودها، ويحوّل نصوص الطلب الخام إلى قيم Python مضبوطة الأنواع، ويتحقق منها، ويعرض الأخطاء، ويعيد تعبئة إدخال المستخدم عند الفشل حتى لا يضيع عمله. حين يقابل النموذج نموذج بيانات مباشرة، يولّد `ModelForm` الحقول من النموذج نفسه فيبقى تعريف البيانات مصدر حقيقة واحدًا، مع تحكم صريح بالحقول المعروضة (`fields`) لا فتح الكل بـ`__all__` الذي قد يسرّب حقولًا حساسة أضيفت لاحقًا إلى النموذج دون انتباه. وحين لا يقابل الإدخال نموذجًا (بحث، تواصل، تأكيد) فالنموذج العادي `Form` هو الأداة الصحيحة.",
      "التحقق (`Validation`) طبقات متتابعة: أولًا تحويل النوع وقيود الحقل (طول، صيغة بريد، قيمة دنيا)، ثم `clean_<field>()` لقاعدة خاصة بحقل واحد تعتمد على قيمته المنظفة، ثم `clean()` الشامل لقواعد بين الحقول (تاريخ نهاية بعد بداية، كلمتا مرور متطابقتان)، ثم قيود النموذج وقاعدة البيانات خطًا أخيرًا. كل طبقة ترفع `ValidationError` برسالة مفهومة للمستخدم لا بتتبّع استثناء. والقاعدة الأمنية الحاسمة: **التحقق في المتصفح تجربة استخدام، والتحقق على الخادم أمان**؛ أي قيد في `HTML` أو جافاسكربت يمكن تجاوزه بطلب مصنوع، فلا يثق الخادم أبدًا ببيانات لم يتحقق منها بنفسه، ولا بمعرّفات مخفية في النموذج يعدّلها المستخدم لتصل إلى بيانات غيره.",
      "نمط معالجة النموذج في العرض رقصة ثابتة من أربع خطوات: طلب `GET` يعرض نموذجًا فارغًا (أو معبّأ بقيم أولية)، وطلب `POST` يربط النموذج ببيانات الطلب (`Form(request.POST)`)، ثم `is_valid()` يشغّل طبقات التحقق كلها، فعند النجاح يُحفظ أو يُنفّذ الإجراء ثم **إعادة توجيه** إلى صفحة نتيجة (نمط `Post/Redirect/Get` من درس الروابط)، وعند الفشل يُعاد عرض القالب نفسه بالنموذج المرتبط حاملًا الأخطاء وإدخال المستخدم. وكل نموذج `POST` يحمل `{% csrf_token %}` وإلا رفضه الوسيط بـ`403`؛ الحماية ليست اختيارية ولا تُعطّل «لإصلاح» خطأ بل يُصلح سبب غياب الرمز. وعرض الأخطاء بجانب حقولها مع ربط وصولية (`aria-describedby` وتركيز أول خطأ) جزء من جودة المنتج لا زخرفة.",
      "مشروع هذه الوحدة يجمع الطبقات كلها في تطبيق دورات صغير لكنه حقيقي البنية: مشروع بإعدادات بيئة آمنة، تطبيق `courses` مسجل، روابط مسمّاة بمساحة اسم ومحوّلات دقيقة، قوالب بوراثة و`RTL` وهروب آمن، نماذج بقيود وفهارس وهجرات مراجعة، استعلامات بلا `N+1`، إدارة مخصصة للفريق، ونموذج إنشاء دورة أو تسجيل بتحقق كامل وحماية `CSRF`. قيمته ليست في حجمه بل في إثبات أنك تستطيع بناء شريحة عمودية كاملة (`Vertical Slice`) من قاعدة البيانات إلى المتصفح بانضباط كل طبقة؛ وهذا بالضبط ما ستعمّقه الوحدتان التاليتان بالمصادقة والجلسات وواجهات Django Ninja البرمجية والاختبار والأمان والنشر.",
    ],
    explanationEn: [
      "A Django form is not merely drawing HTML fields; it is an **input contract** defining fields, types, and constraints, converting raw request text into correctly typed Python values, validating them, displaying errors, and refilling user input on failure so their work is not lost. When the form maps directly to a data model, `ModelForm` generates fields from the model itself, keeping the data definition a single source of truth, with explicit control of exposed fields (`fields`) rather than opening everything with `__all__`, which can leak sensitive fields added to the model later unnoticed. When input maps to no model (search, contact, confirmation), the plain `Form` is the right tool.",
      "Validation is successive layers: first type conversion and field constraints (length, email format, minimum value), then `clean_<field>()` for a rule specific to one field based on its cleaned value, then form-wide `clean()` for cross-field rules (end date after start, matching passwords), then model and database constraints as the last line. Each layer raises `ValidationError` with a user-comprehensible message, not an exception traceback. The decisive security rule: **browser validation is user experience; server validation is security**. Any HTML or JavaScript constraint can be bypassed with a crafted request, so the server never trusts data it has not validated itself, nor hidden form identifiers a user can edit to reach someone else's data.",
      "Form handling in a view is a fixed four-step dance: a GET request displays a blank form (or one with initial values), a POST binds the form to request data (`Form(request.POST)`), then `is_valid()` runs all validation layers; on success you save or perform the action then **redirect** to a result page (the Post/Redirect/Get pattern from the routing lesson), and on failure you re-render the same template with the bound form carrying errors and user input. Every POST form carries `{% csrf_token %}` or middleware rejects it with 403; protection is not optional and is never disabled to 'fix' an error—the missing token's cause is fixed instead. Displaying errors beside their fields with accessibility wiring (`aria-describedby`, focusing the first error) is product quality, not decoration.",
      "This unit's project gathers all layers into a small but realistically structured courses application: a project with safe environment settings, a registered `courses` app, named namespaced routes with precise converters, templates with inheritance, RTL, and safe escaping, models with constraints, indexes, and reviewed migrations, queries without N+1, a customized team admin, and a course-creation or enrollment form with complete validation and CSRF protection. Its value is not its size but proving you can build a complete vertical slice from database to browser with discipline in every layer—exactly what the next two units deepen with authentication, sessions, Django Ninja APIs, testing, security, and deployment.",
    ],
    sections: [
      {
        title: {
          ar: "`ModelForm` وتحقق متعدد المستويات",
          en: "`ModelForm` and multi-level validation",
        },
        paragraphs: {
          ar: [
            'يولّد `ModelForm` حقوله من النموذج مع إعلان صريح للحقول المعروضة؛ لا تستخدم `fields = "__all__"` لأن حقلًا حساسًا يضاف لاحقًا إلى النموذج (صلاحية، حالة اعتماد) سيظهر في النموذج تلقائيًا فيعدّله المستخدم. خصّص التسميات والنصوص المساعدة والودجت (`Widgets`) عند الحاجة، وأضف تحقق حقل في `clean_slug` مثلًا لمنع كلمات محجوزة، وتحققًا شاملًا في `clean` لقواعد بين الحقول. وتذكّر أن قيم `cleaned_data` منظفة الأنواع: السعر `Decimal` والتاريخ كائن تاريخ، لا نصوص خام.',
            "رسائل الخطأ جزء من واجهة المستخدم: اكتبها بلغة واضحة تخبر المستخدم بما يصلحه، لا رموزًا داخلية. وارفع `ValidationError` من طبقة التحقق الصحيحة: خطأ حقل يظهر بجانبه، وخطأ شامل يظهر أعلى النموذج. ولا تكرر قيد قاعدة البيانات في النموذج بلا داعٍ؛ النموذج يقدّم تجربة مبكرة واضحة، والقيد يبقى الحارس الأخير أمام التزامن والمسارات الأخرى.",
          ],
          en: [
            '`ModelForm` generates fields from the model with explicit declaration of exposed fields; never use `fields = "__all__"`, because a sensitive field added later to the model (a permission, an approval state) would appear in the form automatically for users to edit. Customize labels, help text, and widgets when needed, add field validation in `clean_slug`, for example to forbid reserved words, and form-wide validation in `clean` for cross-field rules. Remember that `cleaned_data` values are type-cleaned: price is `Decimal`, dates are date objects, not raw text.',
            "Error messages are part of the user interface: write them in clear language telling the user what to fix, not internal codes. Raise `ValidationError` from the right validation layer: a field error appears beside its field, a form-wide error at the top. Do not needlessly duplicate a database constraint in the form; the form provides early clear experience, and the constraint remains the last guard against concurrency and other paths.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/forms.py - explicit fields, layered validation, clear messages
from django import forms

from .models import Course

RESERVED_SLUGS = {"new", "admin", "api", "login"}


class CourseForm(forms.ModelForm):
    class Meta:
        model = Course
        # Explicit allow-list. "__all__" would auto-expose any future
        # sensitive model field to user editing.
        fields = ["title", "slug", "summary", "price", "is_published"]
        labels = {"title": "عنوان الدورة", "price": "السعر"}
        help_texts = {"slug": "معرّف الرابط: حروف صغيرة وشرطات فقط."}

    def clean_slug(self) -> str:
        slug = self.cleaned_data["slug"].lower()
        if slug in RESERVED_SLUGS:
            raise forms.ValidationError("هذا المعرّف محجوز، اختر معرّفًا آخر.")
        return slug

    def clean(self) -> dict:
        cleaned = super().clean()
        price = cleaned.get("price")
        is_published = cleaned.get("is_published")
        # Cross-field rule: a published course needs a real summary.
        if is_published and not (cleaned.get("summary") or "").strip():
            self.add_error("summary",
                           "الدورة المنشورة تحتاج ملخصًا يعرّف بها.")
        if price is not None and price < 0:
            self.add_error("price", "السعر لا يمكن أن يكون سالبًا.")
        return cleaned`,
          explanation: {
            ar: "حقول معلنة صراحة وتحقق حقل وشامل برسائل واضحة، وقيم منظفة الأنواع تصل العرض جاهزة للحفظ.",
            en: "Explicitly declared fields, field-level and form-wide validation with clear messages, and type-cleaned values reaching the view ready to save.",
          },
          expectedOutput: `POST /courses/new/ with slug="admin"
-> form re-rendered with error beside slug: هذا المعرّف محجوز
POST /courses/new/ with valid data
-> 302 redirect to /courses/django-basics/`,
        },
        callout: {
          kind: "security",
          title: {
            ar: 'أمن: `fields = "__all__"` باب تسريب مستقبلي',
            en: 'Security: `fields = "__all__"` is a future leak door',
          },
          body: {
            ar: "حقل صلاحية أو حالة اعتماد يضاف غدًا إلى النموذج سيظهر تلقائيًا في نموذج المستخدم فيعدّله بنفسه. اعلن الحقول المعروضة صراحة دائمًا، وراجع القائمة عند كل تعديل نموذج.",
            en: "A permission or approval-state field added tomorrow to the model would automatically appear in the user form for self-editing. Always declare exposed fields explicitly, and review the list at every model change.",
          },
        },
      },
      {
        title: {
          ar: "نمط معالجة النموذج الكامل في العرض والقالب",
          en: "The complete form-handling pattern in view and template",
        },
        paragraphs: {
          ar: [
            "العرض يفرّع بحسب المنهج: `GET` نموذج فارغ، و`POST` نموذج مرتبط بالبيانات يتحقق منه؛ نجاح يعني حفظًا وإعادة توجيه ورسالة نجاح عبر إطار الرسائل (`Messages Framework`)، وفشل يعني إعادة عرض بالقالب نفسه مع الأخطاء والإدخال المحفوظ. لا تعيد توجيه عند الفشل وإلا ضاعت الأخطاء والإدخال، ولا تعرض قالب نجاح مباشرة بعد `POST` وإلا كرر التحديث الإرسال. هذا النمط ثابت في كل نماذج Django تقريبًا حتى تحفظه عضليًا.",
            "في القالب، ارسم الحقول بحلقة مع تسمياتها وأخطائها ونصوصها المساعدة، واربط الخطأ بالحقل وصوليًا، وضع `{% csrf_token %}` أول النموذج. تجنّب `{{ form.as_p }}` في منتج حقيقي إن احتجت تصميمًا ووصولية مضبوطين؛ ارسم الحقول صراحة أو بمكوّن قالب متكرر. وحافظ على إدخال المستخدم عند الفشل تلقائيًا عبر النموذج المرتبط؛ إعادة كتابة نموذج طويل بعد خطأ واحد تجربة سيئة تدفع المستخدم للترك.",
          ],
          en: [
            "The view branches by method: GET shows a blank form, POST binds a form to data and validates it; success means save, redirect, and a success message via the messages framework, while failure means re-rendering the same template with errors and preserved input. Never redirect on failure or errors and input are lost, and never render a success template directly after POST or refresh repeats submission. This pattern is constant across nearly all Django forms until it becomes muscle memory.",
            "In the template, render fields in a loop with their labels, errors, and help text, wiring errors to fields accessibly, and place `{% csrf_token %}` first in the form. Avoid `{{ form.as_p }}` in a real product when you need controlled design and accessibility; render fields explicitly or via a repeated template component. User input is preserved on failure automatically through the bound form; retyping a long form after one error is a bad experience that drives abandonment.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - the four-step form dance
from django.contrib import messages
from django.shortcuts import redirect, render
from django.urls import reverse

from .forms import CourseForm


def course_create(request):
    if request.method == "POST":
        form = CourseForm(request.POST)          # bind submitted data
        if form.is_valid():                       # all validation layers
            course = form.save()                  # cleaned, typed values
            messages.success(request, "تم إنشاء الدورة بنجاح.")
            # Post/Redirect/Get: refresh will not resubmit.
            return redirect(reverse("courses:detail",
                                    kwargs={"course_slug": course.slug}))
        # Invalid: fall through and re-render WITH errors + user input.
    else:
        form = CourseForm()                       # blank form for GET
    return render(request, "courses/form.html", {"form": form})


# courses/templates/courses/form.html (essence):
#   <form method="post" novalidate>
#     {% csrf_token %}
#     {% if form.non_field_errors %}{{ form.non_field_errors }}{% endif %}
#     {% for field in form %}
#       <div>
#         <label for="{{ field.id_for_label }}">{{ field.label }}</label>
#         {{ field }}
#         {% if field.help_text %}<small>{{ field.help_text }}</small>{% endif %}
#         {% for error in field.errors %}
#           <p role="alert">{{ error }}</p>
#         {% endfor %}
#       </div>
#     {% endfor %}
#     <button type="submit">حفظ الدورة</button>
#   </form>`,
          explanation: {
            ar: "رقصة النموذج الكاملة: ربط وتحقق وحفظ وإعادة توجيه عند النجاح، وإعادة عرض بالأخطاء والإدخال عند الفشل، ورمز `CSRF` دائمًا.",
            en: "The complete form dance: bind, validate, save, and redirect on success; re-render with errors and input on failure; CSRF token always.",
          },
          expectedOutput: `GET  /courses/new/ -> 200 blank form
POST /courses/new/ (invalid) -> 200 same form, errors shown, input kept
POST /courses/new/ (valid)   -> 302 to detail page, success message shown
POST /courses/new/ (no CSRF token) -> 403 Forbidden`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعيد التوجيه عند فشل التحقق",
            en: "Warning: never redirect on validation failure",
          },
          body: {
            ar: "إعادة التوجيه بعد `POST` فاشل تمحو الأخطاء وإدخال المستخدم فيبدأ من الصفر دون أن يعرف ما الخطأ. أعد عرض القالب نفسه بالنموذج المرتبط، واحتفظ بإعادة التوجيه للنجاح فقط.",
            en: "Redirecting after a failed POST erases errors and user input, restarting from zero without knowing what went wrong. Re-render the same template with the bound form, reserving redirect for success only.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة الأولى: شريحة عمودية متكاملة",
          en: "Unit 1 project: a complete vertical slice",
        },
        paragraphs: {
          ar: [
            "اجمع الطبقات في تطبيق دورات واحد مكتمل: إعدادات تقرأ الأسرار من البيئة، تطبيق مسجل ببنية واضحة، روابط مسمّاة بمساحة اسم ومحوّلات دقيقة وخاص قبل عام، قالب أساسي عربي `RTL` بوراثة وتضمين وملفات ثابتة، نماذج دورة ودرس وتسجيل بقيود وفهارس وهجرات مراجعة، قائمة بلا `N+1` وعدّ محسوب في `SQL`، إدارة مخصصة للفريق، ونموذج إنشاء بتحقق متعدد المستويات وحماية `CSRF` وإعادة توجيه بعد النجاح. كل طبقة تطبق قاعدة درسها، والمشروع كله يعمل من قاعدة البيانات إلى المتصفح.",
            "وثّق المشروع كمنتج لا كتمرين: ملف `README` بأوامر التشغيل من الصفر (بيئة افتراضية وتثبيت وهجرات وتشغيل)، و`.env.example` بلا أسرار، وقائمة تحقق يدوية (إنشاء دورة، تسجيل، بحث، إدارة، خطأ نموذج). واختبر الشريحة بنفسك: مسار مجهول يعيد `404` نظيفًا، ونموذج بلا رمز `CSRF` يعيد `403`، وتسجيل مكرر يرفضه القيد، وقائمة بعدد استعلامات ثابت. الجدول التالي خريطة المشروع طبقة طبقة ودرس كل منها.",
          ],
          en: [
            "Gather the layers into one complete courses application: settings reading secrets from the environment, a registered app with clear structure, named namespaced routes with precise converters and specific-before-general ordering, an Arabic RTL base template with inheritance, includes, and static files, course/lesson/enrollment models with constraints, indexes, and reviewed migrations, a list without N+1 and SQL-computed counts, a customized team admin, and a creation form with multi-level validation, CSRF protection, and redirect after success. Every layer applies its lesson's rule, and the whole project works from database to browser.",
            "Document the project as a product, not an exercise: a README with from-scratch run commands (virtual environment, install, migrations, run), a secret-free `.env.example`, and a manual checklist (create a course, enroll, search, admin, form error). Test the slice yourself: an unknown path returns a clean 404, a form without a CSRF token returns 403, duplicate enrollment is rejected by the constraint, and the list keeps a constant query count. The table below maps the project layer by layer to each lesson.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Unit 1 project - from-scratch runbook (README essence)
python3 -m venv .venv && source .venv/bin/activate
python -m pip install "Django>=5.1,<6.0"
cp .env.example .env        # fill DJANGO_SECRET_KEY locally, never commit .env
python manage.py migrate
python manage.py createsuperuser
python manage.py check
python manage.py runserver  # http://127.0.0.1:8000/courses/

# Manual acceptance checklist:
# [ ] GET /courses/ lists published courses, constant query count
# [ ] GET /courses/unknown/ -> clean 404
# [ ] POST /courses/new/ valid -> 302 to detail + success message
# [ ] POST /courses/new/ invalid -> errors shown, input preserved
# [ ] POST without CSRF token -> 403
# [ ] Duplicate enrollment -> rejected by database constraint
# [ ] /admin/ works for staff, search/filter functional`,
          explanation: {
            ar: "دليل تشغيل من الصفر وقائمة قبول يدوية تختبر كل طبقة: روابط ونماذج وحماية وقيود وإدارة.",
            en: "A from-scratch runbook and manual acceptance checklist testing every layer: routes, forms, protection, constraints, and admin.",
          },
          expectedOutput: `System check identified no issues (0 silenced).
Starting development server at http://127.0.0.1:8000/
GET /courses/ -> 200 | GET /courses/unknown/ -> 404
POST /courses/new/ (valid) -> 302 | (no CSRF token) -> 403`,
        },
        table: {
          title: {
            ar: "خريطة مشروع الوحدة طبقة طبقة",
            en: "Unit project map, layer by layer",
          },
          headers: {
            ar: ["الطبقة", "ما يُبنى", "درسها"],
            en: ["Layer", "What is built", "Its lesson"],
          },
          rows: [
            {
              cellsAr: [
                "إعدادات وبيئة",
                "أسرار من البيئة و`.env.example` وقاعدة بيانات قابلة للتبديل",
                "الدرس 2",
              ],
              cellsEn: [
                "Settings and environment",
                "Secrets from the environment, `.env.example`, switchable database",
                "Lesson 2",
              ],
            },
            {
              cellsAr: [
                "روابط وعروض",
                "أسماء ومساحة اسم ومحوّلات وعروض رقيقة",
                "الدرس 3",
              ],
              cellsEn: [
                "URLs and views",
                "Names, namespace, converters, thin views",
                "Lesson 3",
              ],
            },
            {
              cellsAr: [
                "قوالب وثابت",
                "وراثة و`RTL` وهروب آمن و`{% static %}`",
                "الدرس 4",
              ],
              cellsEn: [
                "Templates and static",
                "Inheritance, RTL, safe escaping, `{% static %}`",
                "Lesson 4",
              ],
            },
            {
              cellsAr: [
                "نماذج وهجرات",
                "قيود وفهارس وعلاقات بقرارات حذف واعية",
                "الدرس 5",
              ],
              cellsEn: [
                "Models and migrations",
                "Constraints, indexes, relationships with deliberate deletion decisions",
                "Lesson 5",
              ],
            },
            {
              cellsAr: [
                "استعلامات وإدارة",
                "بلا `N+1` وعدّ في `SQL` وإدارة فريق مخصصة",
                "الدرس 6",
              ],
              cellsEn: [
                "Queries and admin",
                "No N+1, SQL counts, customized team admin",
                "Lesson 6",
              ],
            },
            {
              cellsAr: [
                "نماذج إدخال",
                "تحقق متعدد المستويات و`CSRF` وإعادة توجيه بعد النجاح",
                "الدرس 7",
              ],
              cellsEn: [
                "Input forms",
                "Multi-level validation, CSRF, redirect after success",
                "Lesson 7",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المشروع الصغير المكتمل خير من الكبير المنقوص",
            en: "Tip: a small complete project beats a large incomplete one",
          },
          body: {
            ar: "شريحة عمودية واحدة تعمل من قاعدة البيانات إلى المتصفح بكل طبقاتها بانضباط تعلّمك أكثر من عشر ميزات نصف مبنية. أكمل القائمة اليدوية كلها قبل إضافة أي ميزة جديدة.",
            en: "One vertical slice working from database to browser with every layer disciplined teaches more than ten half-built features. Complete the whole manual checklist before adding any new feature.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "الثقة بتحقق المتصفح أو بمعرّفات مخفية في النموذج",
          en: "Trusting browser validation or hidden form identifiers",
        },
        body: {
          ar: "قيود `HTML` وجافاسكربت تُتجاوز بطلب مصنوع، والحقل المخفي يعدّله المستخدم ليصل إلى بيانات غيره. التحقق والصلاحية على الخادم دائمًا، والمعرّفات تُفحص ملكيتها لا تُصدّق.",
          en: "HTML and JavaScript constraints are bypassed with a crafted request, and hidden fields are edited by users to reach others' data. Validation and authorization live on the server always; identifiers are ownership-checked, never believed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حذف `{% csrf_token %}` أو تعطيل الوسيط «لإصلاح» `403`",
          en: "Deleting `{% csrf_token %}` or disabling middleware to 'fix' a 403",
        },
        body: {
          ar: "الرفض يعني أن الحماية تعمل؛ إزالتها تفتح كل نماذج الموقع لهجمات تزوير الطلبات. أصلح غياب الرمز في القالب وابقِ الوسيط في مكانه.",
          en: "Rejection means protection is working; removing it opens every site form to request-forgery attacks. Fix the missing token in the template and keep the middleware in place.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "عرض قالب نجاح مباشرة بعد `POST` دون إعادة توجيه",
          en: "Rendering a success template directly after POST without redirect",
        },
        body: {
          ar: "تحديث الصفحة يعيد إرسال النموذج فيتكرر الإنشاء أو التسجيل. نمط `Post/Redirect/Get` يجعل النتيجة صفحة `GET` آمنة قابلة للتحديث والمشاركة.",
          en: "Refreshing resubmits the form, duplicating creation or enrollment. Post/Redirect/Get makes the result a safe GET page, refreshable and shareable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نموذج إنشاء دورة بتحقق كامل",
          en: "A course-creation form with complete validation",
        },
        prompt: {
          ar: "ابنِ `CourseForm` بحقول معلنة صراحة وتحقق حقل يمنع `slug` محجوزًا وتحقق شامل يشترط ملخصًا للدورة المنشورة، وعرضًا يعالجه بنمط الخطوات الأربع، وقالبًا يعرض الأخطاء بجانب الحقول مع رمز `CSRF` وحفظ الإدخال عند الفشل.",
          en: "Build a `CourseForm` with explicitly declared fields, field validation forbidding reserved slugs, and form-wide validation requiring a summary for published courses, a view handling it with the four-step pattern, and a template showing errors beside fields with a CSRF token and preserved input on failure.",
        },
        requirements: {
          ar: [
            "حقول معلنة لا `__all__` ورسائل خطأ واضحة بلغة المستخدم.",
            "`clean_slug` و`clean` شامل وكلاهما يرفع أو يضيف أخطاء صحيحة الموضع.",
            "عرض يعيد التوجيه عند النجاح فقط ويعيد العرض بالأخطاء عند الفشل.",
          ],
          en: [
            "Declared fields, not `__all__`, with clear user-language error messages.",
            "`clean_slug` and form-wide `clean`, both raising or adding correctly placed errors.",
            "A view redirecting only on success and re-rendering with errors on failure.",
          ],
        },
        hint: {
          ar: "`add_error` في التحقق الشامل يربط الخطأ بحقله فيظهر بجانبه بدل أعلى النموذج.",
          en: "`add_error` in form-wide validation attaches the error to its field so it appears beside it instead of at the top.",
        },
        solution: {
          language: "python",
          code: `# courses/forms.py
from django import forms

from .models import Course

RESERVED_SLUGS = {"new", "admin", "api", "login"}


class CourseForm(forms.ModelForm):
    class Meta:
        model = Course
        fields = ["title", "slug", "summary", "price", "is_published"]

    def clean_slug(self) -> str:
        slug = self.cleaned_data["slug"].lower()
        if slug in RESERVED_SLUGS:
            raise forms.ValidationError("هذا المعرّف محجوز، اختر معرّفًا آخر.")
        return slug

    def clean(self) -> dict:
        cleaned = super().clean()
        if cleaned.get("is_published") and not (cleaned.get("summary") or "").strip():
            self.add_error("summary", "الدورة المنشورة تحتاج ملخصًا يعرّف بها.")
        return cleaned


# courses/views.py
from django.contrib import messages
from django.shortcuts import redirect, render
from django.urls import reverse

from .forms import CourseForm


def course_create(request):
    if request.method == "POST":
        form = CourseForm(request.POST)
        if form.is_valid():
            course = form.save()
            messages.success(request, "تم إنشاء الدورة بنجاح.")
            return redirect(reverse("courses:detail",
                                    kwargs={"course_slug": course.slug}))
    else:
        form = CourseForm()
    return render(request, "courses/form.html", {"form": form})`,
          explanation: {
            ar: "عقد إدخال كامل: حقول معلنة وتحقق طبقي ورسائل واضحة ونمط عرض يحفظ الإدخال ويعيد التوجيه عند النجاح فقط.",
            en: "A complete input contract: declared fields, layered validation, clear messages, and a view pattern preserving input and redirecting only on success.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: قائمة قبول وتوثيق تشغيل",
          en: "Unit project: acceptance checklist and run documentation",
        },
        prompt: {
          ar: "وثّق مشروع الوحدة في `README` بأوامر تشغيل من الصفر وقائمة قبول يدوية تختبر كل طبقة، ونفّذ القائمة فعليًا وسجّل نتيجة كل بند (روابط، نموذج صالح وفاسد، `CSRF`، قيد تكرار، إدارة، عدد استعلامات القائمة).",
          en: "Document the unit project in a README with from-scratch run commands and a manual acceptance checklist testing every layer, then actually execute the checklist recording each item's result (routes, valid and invalid form, CSRF, duplicate constraint, admin, list query count).",
        },
        requirements: {
          ar: [
            "أوامر تشغيل كاملة من بيئة افتراضية إلى خادم تطوير و`.env.example` بلا أسرار.",
            "قائمة قبول ببنود قابلة للتحقق الفعلي لا عبارات عامة.",
            "تسجيل نتيجة كل بند بما حدث فعلًا لا بما يُفترض.",
          ],
          en: [
            "Complete run commands from virtual environment to dev server and a secret-free `.env.example`.",
            "An acceptance checklist with actually verifiable items, not generalities.",
            "Each item's result recorded as what actually happened, not assumed.",
          ],
        },
        hint: {
          ar: "عدد استعلامات القائمة يُقاس بشريط أدوات التصحيح أو `connection.queries` في الصدفة أثناء التطوير.",
          en: "List query count is measured with the debug toolbar or `connection.queries` in the shell during development.",
        },
        solution: {
          language: "bash",
          code: `# README.md - Sanad Django Unit 1 project
# Run from scratch:
python3 -m venv .venv && source .venv/bin/activate
python -m pip install "Django>=5.1,<6.0"
cp .env.example .env   # set DJANGO_SECRET_KEY locally; never commit .env
python manage.py migrate
python manage.py createsuperuser
python manage.py check
python manage.py runserver

# Acceptance checklist (record actual results):
# [x] GET /courses/ -> 200, published courses, 2 queries total
# [x] GET /courses/unknown/ -> 404 clean page
# [x] POST /courses/new/ valid -> 302 detail + success message
# [x] POST /courses/new/ slug=admin -> 200, error beside slug, input kept
# [x] POST /courses/new/ without CSRF token -> 403
# [x] Duplicate enrollment -> IntegrityError from unique constraint
# [x] /admin/ staff login, course search + filter work
# [x] Comment with <script> renders as text, not executed`,
          explanation: {
            ar: "مشروع موثّق كمنتج وقائمة قبول منفذة فعليًا تثبت عمل كل طبقة من طبقات الوحدة.",
            en: "A project documented as a product with an actually executed acceptance checklist proving every unit layer works.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج عقد إدخال: حقول معلنة صراحة، وقيم منظفة الأنواع، وأخطاء واضحة تحفظ إدخال المستخدم.",
      "التحقق طبقات: حقل ثم `clean_<field>` ثم `clean` شامل ثم قيود قاعدة البيانات أخيرًا.",
      "تحقق المتصفح تجربة استخدام وتحقق الخادم أمان؛ لا ثقة ببيانات أو معرّفات لم تُفحص خادميًا.",
      "نمط المعالجة ثابت: ربط وتحقق وحفظ وإعادة توجيه عند النجاح، وإعادة عرض بالأخطاء عند الفشل، و`CSRF` دائمًا.",
      "مشروع الوحدة شريحة عمودية مكتملة من قاعدة البيانات إلى المتصفح، أساس الوحدتين التاليتين.",
    ],
    takeawaysEn: [
      "A form is an input contract: explicitly declared fields, type-cleaned values, clear errors preserving user input.",
      "Validation is layered: field, then `clean_<field>`, then form-wide `clean`, then database constraints last.",
      "Browser validation is user experience and server validation is security; never trust unchecked data or identifiers.",
      "The handling pattern is fixed: bind, validate, save, redirect on success; re-render with errors on failure; CSRF always.",
      "The unit project is a complete vertical slice from database to browser, the foundation for the next two units.",
    ],
    glossary: [
      {
        term: "ModelForm",
        definition: {
          ar: "نموذج تولّد حقوله من نموذج بيانات مع إعلان صريح للحقول المعروضة للمستخدم.",
          en: "A form whose fields are generated from a data model with explicit declaration of user-exposed fields.",
        },
      },
      {
        term: "cleaned_data",
        definition: {
          ar: "قيم النموذج بعد التحقق وتحويل الأنواع، جاهزة للاستخدام الآمن في العرض.",
          en: "Form values after validation and type conversion, ready for safe use in the view.",
        },
      },
      {
        term: "ValidationError",
        definition: {
          ar: "استثناء تحقق يحمل رسالة مفهومة للمستخدم تظهر بجانب الحقل أو أعلى النموذج.",
          en: "A validation exception carrying a user-comprehensible message shown beside the field or atop the form.",
        },
      },
      {
        term: "CSRF Token",
        definition: {
          ar: "رمز سري في كل نموذج `POST` يثبت أن الطلب جاء من موقعك لا من موقع مهاجم.",
          en: "A secret token in every POST form proving the request came from your site, not an attacker's.",
        },
      },
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة ميزة كاملة عبر كل الطبقات من قاعدة البيانات إلى المتصفح تعمل من الطرف إلى الطرف.",
          en: "A complete feature slice across every layer from database to browser, working end to end.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-forms-demo.py - layered validation, simulated end to end
# (pure Python: mirrors Form field -> clean_field -> clean -> save)
from decimal import Decimal, InvalidOperation

RESERVED_SLUGS = {"new", "admin", "api", "login"}


class CourseForm:
    def __init__(self, data: dict):
        self.data = data
        self.errors: dict[str, list[str]] = {}
        self.cleaned_data: dict = {}

    def add_error(self, field: str, message: str) -> None:
        self.errors.setdefault(field, []).append(message)

    def is_valid(self) -> bool:
        # Layer 1: field conversion + constraints
        title = (self.data.get("title") or "").strip()
        if not title:
            self.add_error("title", "العنوان مطلوب.")
        slug = (self.data.get("slug") or "").strip().lower()
        try:
            price = Decimal(str(self.data.get("price", "0")))
            if price < 0:
                self.add_error("price", "السعر لا يمكن أن يكون سالبًا.")
        except InvalidOperation:
            price = Decimal("0")
            self.add_error("price", "أدخل سعرًا رقميًا صحيحًا.")
        # Layer 2: clean_slug
        if slug in RESERVED_SLUGS:
            self.add_error("slug", "هذا المعرّف محجوز، اختر معرّفًا آخر.")
        # Layer 3: form-wide clean (cross-field rule)
        summary = (self.data.get("summary") or "").strip()
        if self.data.get("is_published") and not summary:
            self.add_error("summary", "الدورة المنشورة تحتاج ملخصًا.")
        self.cleaned_data = {"title": title, "slug": slug,
                             "price": price, "summary": summary}
        return not self.errors


valid = CourseForm({"title": "Django Basics", "slug": "django-basics",
                    "price": "49.99", "summary": "MVT to forms",
                    "is_published": True})
print("valid form:", valid.is_valid(), valid.cleaned_data)

invalid = CourseForm({"title": "", "slug": "admin", "price": "-5",
                      "summary": "", "is_published": True})
print("invalid form:", invalid.is_valid())
for field, messages in invalid.errors.items():
    print(" ", field, "->", messages)

# Output:
# valid form: True {'title': 'Django Basics', 'slug': 'django-basics', 'price': Decimal('49.99'), 'summary': 'MVT to forms'}
# invalid form: False
#   title -> ['العنوان مطلوب.']
#   price -> ['السعر لا يمكن أن يكون سالبًا.']
#   slug -> ['هذا المعرّف محجوز، اختر معرّفًا آخر.']
#   summary -> ['الدورة المنشورة تحتاج ملخصًا.']`,
    quiz: [
      {
        questionAr:
          'نموذج إنشاء دورة يستخدم `fields = "__all__"`، ثم أضاف الفريق حقل `is_approved` إلى النموذج. ما الخطر الذي ظهر دون أن يلمس أحد النموذج؟',
        questionEn:
          'A course-creation form uses `fields = "__all__"`, then the team adds an `is_approved` field to the model. What danger appeared without anyone touching the form?',
        optionsAr: [
          "لا خطر؛ الحقول الجديدة مخفية افتراضيًا",
          "النموذج سيتوقف عن العمل حتى يُحدّث",
          "حقل الاعتماد ظهر تلقائيًا في نموذج المستخدم فيستطيع اعتماد دورته بنفسه؛ الإصلاح إعلان الحقول المعروضة صراحة ومراجعتها عند كل تعديل نموذج",
          "الحقل الجديد يظهر في الإدارة فقط",
        ],
        optionsEn: [
          "No danger; new fields are hidden by default",
          "The form stops working until updated",
          "The approval field automatically appeared in the user form, letting users approve their own course; the fix is declaring exposed fields explicitly and reviewing them at every model change",
          "The new field appears only in the admin",
        ],
        answer: 2,
        explanationAr:
          "`__all__` يربط سطح الإدخال بشكل النموذج المتغير؛ الإعلان الصريح يجعل كل حقل معروض قرارًا واعيًا لا حادثًا مستقبليًا.",
        explanationEn:
          "`__all__` ties the input surface to the changing model shape; explicit declaration makes every exposed field a conscious decision, not a future accident.",
      },
      {
        questionAr:
          "قاعدة «تاريخ الانتهاء بعد تاريخ البدء» لا يمكن فحصها في حقل واحد. أين توضع في نموذج Django ولماذا؟",
        questionEn:
          "The rule 'end date after start date' cannot be checked in one field. Where does it belong in a Django form, and why?",
        optionsAr: [
          "في قالب الصفحة بجافاسكربت فقط",
          "في `clean()` الشامل لأنه يرى القيم المنظفة للحقلين معًا، مع إرفاق الخطأ بحقله عبر `add_error`؛ ويبقى قيد قاعدة البيانات حارسًا أخيرًا",
          "في `clean_start_date` لأنه الحقل الأول",
          "في وسيط `Middleware` قبل وصول الطلب",
        ],
        optionsEn: [
          "Only in the page template with JavaScript",
          "In form-wide `clean()` because it sees both fields' cleaned values together, attaching the error to its field via `add_error`; the database constraint remains the last guard",
          "In `clean_start_date` because it is the first field",
          "In middleware before the request arrives",
        ],
        answer: 1,
        explanationAr:
          "القواعد بين الحقول تحتاج رؤية شاملة بعد تنظيف كل حقل؛ تحقق المتصفح وحده يُتجاوز، وحقل واحد لا يرى قيمة الآخر بموثوقية.",
        explanationEn:
          "Cross-field rules need a whole-form view after each field is cleaned; browser-only validation is bypassable, and one field cannot reliably see the other's value.",
      },
      {
        questionAr:
          "بعد إرسال نموذج فاشل التحقق، أعاد العرض توجيهًا إلى صفحة النموذج فاختفت الأخطاء وإدخال المستخدم. ما النمط الصحيح؟",
        questionEn:
          "After a form fails validation, the view redirected to the form page and errors and user input vanished. What is the correct pattern?",
        optionsAr: [
          "إعادة عرض القالب نفسه بالنموذج المرتبط حاملًا الأخطاء والإدخال عند الفشل، وحصر إعادة التوجيه في النجاح (نمط `Post/Redirect/Get`)",
          "تخزين الأخطاء في كوكيز قبل التوجيه",
          "جعل النموذج يرسل بـ`GET` فتظهر القيم في الرابط",
          "تعطيل التحقق حتى لا يفشل النموذج",
        ],
        optionsEn: [
          "Re-render the same template with the bound form carrying errors and input on failure, reserving redirect for success (Post/Redirect/Get)",
          "Store errors in cookies before redirecting",
          "Make the form submit via GET so values appear in the URL",
          "Disable validation so the form never fails",
        ],
        answer: 0,
        explanationAr:
          "النموذج المرتبط هو حامل الأخطاء والإدخال؛ التوجيه يقطع هذه الحالة، وإرسال بيانات مغيّرة بـ`GET` يخالف دلالات HTTP وأمانها.",
        explanationEn:
          "The bound form carries errors and input; redirecting severs that state, and submitting state-changing data via GET violates HTTP semantics and safety.",
      },
      {
        questionAr:
          "نموذج تسجيل يعمل في المتصفح بتحقق جافاسكربت كامل، لكن طلبًا مصنوعًا بأداة خارجية أنشأ حسابًا ببيانات فاسدة. ما الدرس الهندسي؟",
        questionEn:
          "A registration form works in the browser with complete JavaScript validation, but a crafted external request created an account with corrupt data. What is the engineering lesson?",
        optionsAr: [
          "جافاسكربت يجب أن تكون أقوى",
          "حظر الأدوات الخارجية عن الموقع",
          "إخفاء رابط التسجيل عن محركات البحث",
          "تحقق المتصفح تجربة استخدام لا أمان؛ الخادم يجب أن يتحقق من كل إدخال بنفسه بنماذج وقيود قاعدة بيانات، لأن الطلبات لا تأتي من متصفحك بالضرورة",
        ],
        optionsEn: [
          "JavaScript must be stronger",
          "Block external tools from the site",
          "Hide the registration link from search engines",
          "Browser validation is user experience, not security; the server must validate every input itself with forms and database constraints, because requests do not necessarily come from your browser",
        ],
        answer: 3,
        explanationAr:
          "المهاجم لا يستخدم واجهتك أصلًا؛ حدود الثقة عند الخادم، وكل ما قبلها قابل للتجاوز بنيويًا.",
        explanationEn:
          "An attacker does not use your interface at all; the trust boundary is the server, and everything before it is structurally bypassable.",
      },
    ],
  },
];
