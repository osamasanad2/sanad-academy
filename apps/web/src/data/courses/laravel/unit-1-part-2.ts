import type { CourseLesson } from "@/data/course-types";

export const laravelUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "laravel-eloquent-relations-eager-loading",
    titleAr: "علاقات `Eloquent` والتحميل المسبق: من `hasMany` إلى قتل `N+1`",
    titleEn:
      "Eloquent relations and eager loading: from hasMany to killing N+1",
    summaryAr:
      "العلاقات قلب `Eloquent`: واحد لواحد وواحد لكثير وكثير لكثير بجدول وسيط ومتعدد الأشكال (`Polymorphic`)، تُعرّف دوالًا في النموذج وتُستعلم كخصائص أو منشئات استعلام. الخطر الأشهر أداءً هو `N+1`: استعلام قائمة ثم استعلام لكل عنصر لعلاقته، يعالجه التحميل المسبق (`Eager Loading`) بـ`with()`. نبني هنا علاقات مدونة كاملة: مؤلف ومقالات وتعليقات ووسوم وصور متعددة الأشكال، وعدّادات وتجميعات بلا تحميل زائد، وكشف `N+1` بأدوات التطوير.",
    summaryEn:
      "Relations are Eloquent's heart: one-to-one, one-to-many, many-to-many with a pivot table, and polymorphic, defined as model methods and queried as properties or query builders. The most famous performance danger is N+1: one list query then a query per item for its relation, cured by eager loading with with(). Here we build complete blog relations: author, posts, comments, tags, polymorphic images, counters and aggregates without over-loading, and N+1 detection with dev tools.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/eloquent-relationships",
    prerequisitesAr: [
      "الدرس السابق: نماذج وهجرات ومفاتيح أجنبية.",
      "فكرة `JOIN` وجدول وسيط من `SQL`.",
      "قياس أداء أساسي: عدد استعلامات الصفحة.",
    ],
    prerequisitesEn: [
      "Previous lesson: models, migrations, foreign keys.",
      "The JOIN idea and pivot tables from SQL.",
      "Basic performance measurement: queries per page.",
    ],
    objectivesAr: [
      "تعريف علاقات `hasMany`/`belongsTo`/`belongsToMany` ووسيطة ببيانات إضافية.",
      "علاقات متعددة الأشكال لتعليقات وصور على أنواع متعددة.",
      "تحميل مسبق بـ`with` وقيود وعدّادات `withCount` بلا `N+1`.",
      "إنشاء وربط وفصل عبر العلاقات بسلامة معاملات.",
      "كشف `N+1` ومنع التحميل الكسول في التطوير.",
    ],
    objectivesEn: [
      "Define hasMany/belongsTo/belongsToMany relations and pivots with extra data.",
      "Polymorphic relations for comments and images across types.",
      "Eager load with with, constraints, and withCount counters without N+1.",
      "Create, attach, and detach through relations with transaction safety.",
      "Detect N+1 and prevent lazy loading in development.",
    ],
    explanationAr: [
      "العلاقة دالة في النموذج تعيد كائن علاقة: `author()` تعيد `belongsTo`، و`posts()` تعيد `hasMany`. الوصول كخاصية (`$post->author`) يجلب ويخزّن مؤقتًا في الكائن، والوصول كدالة (`$user->posts()->where(...)`) يعيد منشئ استعلام مقيدًا بالعلاقة. كثير لكثير (`belongsToMany`) يحتاج جدولًا وسيطًا (`post_tag`) قد يحمل بيانات إضافية (`pivot`) كترتيب أو تاريخ ربط. الاتفاقيات تسمي المفاتيح والجداول، والصراحة عند مخالفتها توثيق لا عيب.",
      "متعدد الأشكال (`Polymorphic`) يتيح علاقة واحدة لأنواع متعددة: تعليقات على مقالات وفيديوهات بجدول واحد فيه `commentable_type` و`commentable_id`، وصور لأي نموذج بـ`morphMany`. قوي ومرن، لكنه يفقد قيد مفتاح أجنبي حقيقيًا على مستوى قاعدة البيانات، فسلامته مسؤولية الشيفرة والاختبارات. استخدمه حين التعدد حقيقي، لا هربًا من تصميم جداول واضحة.",
      "`N+1` أشهر مرض أداء في `ORM`: قائمة عشرين مقالًا باستعلام، ثم مؤلف كل مقال باستعلام، فأحد وعشرون استعلامًا لصفحة واحدة، ويتضاعف مع النمو. التحميل المسبق `Post::with('author', 'tags')` يجلب العلاقات باستعلامات مجمعة قليلة مهما كبرت القائمة. `withCount('comments')` يضيف عدّادًا دون تحميل التعليقات، وقيود داخل `with` تصفّي العلاقة المحملة. القاعدة: كل علاقة تعرضها القائمة تُحمّل مسبقًا، وكل عدّاد بـ`withCount` لا بـ`count` على مجموعة محملة.",
      "الكتابة عبر العلاقات تحفظ المفاتيح تلقائيًا: `$user->posts()->create(...)` يملأ `author_id`، و`attach`/`sync`/`detach` تدير الوسيط، و`sync` يطابق مجموعة وسوم نهائية بفرق محسوب. العمليات متعددة الخطوات تُغلّف بمعاملة (`DB::transaction`) فتنجح كلها أو تتراجع. وفي التطوير فعّل منع التحميل الكسول (`Model::preventLazyLoading`) فيصرخ أي `N+1` مبكرًا بدل تسلله للإنتاج، وراقب الاستعلامات بـ`Telescope` أو شريط تصحيح.",
    ],
    explanationEn: [
      "A relation is a model method returning a relation object: author() returns belongsTo, posts() returns hasMany. Property access ($post->author) fetches and caches on the object; method access ($user->posts()->where(...)) returns a query builder constrained by the relation. Many-to-many (belongsToMany) needs a pivot table (post_tag) that may carry extra data (pivot) like ordering or attach date. Conventions name keys and tables; explicitness when deviating is documentation, not a flaw.",
      "Polymorphic relations let one relation serve many types: comments on posts and videos in one table with commentable_type and commentable_id, images for any model via morphMany. Powerful and flexible, but it loses a true foreign-key constraint at the database level, so its integrity is code and tests' responsibility. Use it when multiplicity is real, not to escape clear table design.",
      "N+1 is the ORM's most famous performance disease: a list of twenty posts in one query, then each post's author in its own query—twenty-one queries for one page, multiplying with growth. Eager loading Post::with('author', 'tags') fetches relations in a few batched queries however large the list. withCount('comments') adds a counter without loading comments, and constraints inside with filter the loaded relation. The rule: every relation a list displays is eager-loaded, every counter uses withCount, not count on a loaded collection.",
      "Writing through relations fills keys automatically: $user->posts()->create(...) sets author_id, attach/sync/detach manage the pivot, and sync matches a final tag set with computed diff. Multi-step operations wrap in a transaction (DB::transaction) succeeding or rolling back together. In development enable lazy-loading prevention (Model::preventLazyLoading) so any N+1 screams early instead of sneaking to production, and watch queries with Telescope or a debug bar.",
    ],
    sections: [
      {
        title: { ar: "علاقات مدونة كاملة", en: "Complete blog relations" },
        paragraphs: {
          ar: [
            "نموذجان يعلنان الاتجاهين ووسومًا وسيطة ببيانات إضافية. لاحظ أنواع الإرجاع المعلنة: توثيق وفحص ثابت وأدوات أذكى.",
            "الوصول كخاصية للعرض، وكدالة للاستعلام المقيد أو الإنشاء عبر العلاقة.",
          ],
          en: [
            "Two models declare both directions and pivot tags with extra data. Note declared return types: documentation, static analysis, and smarter tooling.",
            "Property access for display, method access for constrained queries or creating through the relation.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\nuse Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;\nuse Illuminate\\Database\\Eloquent\\Relations\\BelongsToMany;\nuse Illuminate\\Database\\Eloquent\\Relations\\HasMany;\n\nfinal class Post extends Model\n{\n    public function author(): BelongsTo\n    {\n        return $this->belongsTo(User::class, 'author_id');\n    }\n\n    public function comments(): HasMany\n    {\n        return $this->hasMany(Comment::class)->latest();\n    }\n\n    public function tags(): BelongsToMany\n    {\n        return $this->belongsToMany(Tag::class)\n            ->withPivot('sort_order')->withTimestamps();\n    }\n}\n\n// In User: public function posts(): HasMany { return $this->hasMany(Post::class, 'author_id'); }",
          explanation: {
            ar: "مثال عملي: علاقات مدونة كاملة",
            en: "Practical example: Complete blog relations",
          },
          expectedOutput:
            "$post->author->name; $user->posts()->published()->count()",
        },
        table: {
          title: {
            ar: "قرار: أي علاقة لهذا الشكل؟",
            en: "Decision: which relation for this shape?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مقال له مؤلف واحد، مؤلف له مقالات",
                "`belongsTo` + `hasMany`",
                "مفتاح أجنبي في جدول المقالات",
              ],
              cellsEn: [
                "A post has one author, author many posts",
                "belongsTo + hasMany",
                "Foreign key on the posts table",
              ],
            },
            {
              cellsAr: [
                "مقالات ووسوم متبادلة",
                "`belongsToMany` بوسيط",
                "جدول وسيط بمفتاحين",
              ],
              cellsEn: [
                "Posts and tags mutually",
                "belongsToMany with pivot",
                "Pivot table with two keys",
              ],
            },
            {
              cellsAr: [
                "تعليقات على مقالات وفيديوهات",
                "متعدد أشكال `morphMany`",
                "جدول واحد لأنواع متعددة",
              ],
              cellsEn: [
                "Comments on posts and videos",
                "Polymorphic morphMany",
                "One table for many types",
              ],
            },
            {
              cellsAr: [
                "مستخدم له ملف شخصي واحد",
                "`hasOne` + `belongsTo`",
                "مفتاح فريد في جدول الملف",
              ],
              cellsEn: [
                "A user has one profile",
                "hasOne + belongsTo",
                "Unique key on the profile table",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العلاقة المقيدة في تعريفها",
            en: "Tip: constrain the relation in its definition",
          },
          body: {
            ar: "ترتيب تعليقات أحدث أولًا داخل تعريف العلاقة يوحّد كل الاستخدامات؛ لا تكرر `latest()` في كل متحكم.",
            en: "Ordering comments newest-first inside the relation definition unifies every use; do not repeat latest() in each controller.",
          },
        },
      },
      {
        title: {
          ar: "قتل `N+1` بالتحميل المسبق والعدّادات",
          en: "Killing N+1 with eager loading and counters",
        },
        paragraphs: {
          ar: [
            "قائمة تعرض مؤلفًا ووسومًا وعدد تعليقات: ثلاثة تحميلات مجمعة وعدّاد، مهما كان حجم الصفحة. قارن بعدد الاستعلامات قبل وبعد في أداة تصحيح.",
            "قيود داخل `with` تحمّل أحدث تعليقين فقط لكل مقال بدل كل التعليقات.",
          ],
          en: [
            "A list showing author, tags, and comment count: three batched loads and a counter, whatever the page size. Compare query counts before and after in a debug tool.",
            "Constraints inside with load only the latest two comments per post instead of all comments.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// متحكم: صفحة واحدة، استعلامات قليلة بغض نظر حجم\n$posts = Post::published()\n    ->with([\n        'author:id,name',\n        'tags:id,name,slug',\n        'comments' => fn ($q) => $q->latest()->limit(2),\n    ])\n    ->withCount('comments')\n    ->latest('published_at')\n    ->paginate(10);\n\n// In Blade: $post->author->name, $post->comments_count — no extra queries",
          explanation: {
            ar: "مثال عملي: قتل `N+1` بالتحميل المسبق والعدّادات",
            en: "Practical example: Killing N+1 with eager loading and counters",
          },
          expectedOutput: "~5 queries for the page instead of 1 + 3*10",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحميل أعمدة جزئي يحتاج المفاتيح",
            en: "Warning: partial column loading needs the keys",
          },
          body: {
            ar: "`with('author:id,name')` بلا مفتاح الربط يكسر المطابقة فيعود المؤلف خاليًا؛ ضمّن المفاتيح دائمًا في التحميل الجزئي.",
            en: "with('author:id,name') without the linking key breaks matching and the author returns null; always include keys in partial loads.",
          },
        },
      },
      {
        title: {
          ar: "كتابة عبر العلاقات بمعاملة",
          en: "Writing through relations in a transaction",
        },
        paragraphs: {
          ar: [
            "إنشاء مقال ومزامنة وسومه خطوتان يجب أن تنجحا معًا؛ المعاملة تضمن لا مقال بلا وسومه عند فشل ثانٍ.",
            "`sync` يطابق المجموعة النهائية: يضيف الجديد ويحذف الغائب ويبقي المشترك، مثالي لنموذج تحرير وسوم.",
          ],
          en: [
            "Creating a post and syncing its tags are two steps that must succeed together; the transaction guarantees no post without its tags on second failure.",
            "sync matches the final set: adds new, removes absent, keeps shared—ideal for a tag edit form.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\nuse Illuminate\\Support\\Facades\\DB;\n\n$post = DB::transaction(function () use ($request) {\n    $post = $request->user()->posts()->create($request->validated());\n    $post->tags()->sync($request->validated('tag_ids', []));\n    return $post;\n});",
          explanation: {
            ar: "مثال عملي: كتابة عبر العلاقات بمعاملة",
            en: "Practical example: Writing through relations in a transaction",
          },
          expectedOutput: "Post + pivot rows committed together or not at all",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: امنع الكسول في التطوير فقط",
            en: "Note: prevent lazy loading only in development",
          },
          body: {
            ar: "`Model::preventLazyLoading(! app()->isProduction())` يكشف `N+1` أثناء التطوير والاختبار دون كسر الإنتاج باستثناءات مفاجئة.",
            en: "Model::preventLazyLoading(! app()->isProduction()) exposes N+1 during development and tests without breaking production with surprise exceptions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: علاقة في حلقة عرض بلا تحميل مسبق",
          en: "Mistake: a relation in a render loop without eager loading",
        },
        body: {
          ar: "كل عنصر يستعلم علاقته فيتضاعف `N+1` مع النمو؛ حمّل مسبقًا كل ما تعرضه القائمة.",
          en: "Each item queries its relation and N+1 multiplies with growth; eager-load everything the list displays.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ مجموعة محملة بدل `withCount`",
          en: "Mistake: counting a loaded collection instead of withCount",
        },
        body: {
          ar: "تحميل ألف تعليق لعدّها هدر ذاكرة واستعلام؛ العدّاد في قاعدة البيانات أرخص بكثير.",
          en: "Loading a thousand comments to count them wastes memory and query; a database counter is far cheaper.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متعدد أشكال هربًا من تصميم",
          en: "Mistake: polymorphic as an escape from design",
        },
        body: {
          ar: "تفقد قيد المفتاح الأجنبي وسلامة مرجعية؛ استخدمه لتعدد حقيقي فقط ووثّق مسؤولية السلامة.",
          en: "You lose the foreign-key constraint and referential integrity; use it only for real multiplicity and document integrity duty.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسوم بترتيب وسيط",
          en: "Exercise: tags with pivot ordering",
        },
        prompt: {
          ar: "أضف `sort_order` للوسيط، وزامن وسومًا بترتيب، واعرضها مرتبة عبر العلاقة.",
          en: "Add sort_order to the pivot, sync tags with order, and display them ordered through the relation.",
        },
        requirements: {
          ar: [
            "بيانات وسيط تُقرأ بـ`$tag->pivot->sort_order`.",
            "ترتيب معلن في تعريف العلاقة.",
          ],
          en: [
            "Pivot data read via $tag->pivot->sort_order.",
            "Ordering declared in the relation definition.",
          ],
        },
        hint: {
          ar: "`syncWithPivotValues` أو مصفوفة ربط بقيم لكل وسم.",
          en: "syncWithPivotValues or an attach array with per-tag values.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function tags(): BelongsToMany\n{\n    return $this->belongsToMany(Tag::class)\n        ->withPivot('sort_order')\n        ->orderByPivot('sort_order');\n}\n\n$post->tags()->sync([\n    $phpTag->id => ['sort_order' => 1],\n    $laravelTag->id => ['sort_order' => 2],\n]);",
          explanation: {
            ar: "ترتيب عرض مقصود لا صدفة إدخال.",
            en: "Intentional display order, not insertion accident.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صيد `N+1` وإصلاحه",
          en: "Exercise: hunt and fix an N+1",
        },
        prompt: {
          ar: "فعّل منع التحميل الكسول، وافتح قائمة مقالات، وأصلح كل استثناء بتحميل مسبق حتى تصمت الصفحة.",
          en: "Enable lazy-loading prevention, open a قائمة منشورات, and fix each exception with eager loading until the page is silent.",
        },
        requirements: {
          ar: [
            "منع كسول في التطوير والاختبار فقط.",
            "تقرير: عدد استعلامات قبل وبعد.",
          ],
          en: [
            "Lazy prevention in development and tests only.",
            "A report: query count before and after.",
          ],
        },
        hint: {
          ar: "الاستثناء يسمي العلاقة المذنبة؛ أضفها إلى `with` في الاستعلام الأصلي.",
          en: "The exception names the guilty relation; add it to with in the original query.",
        },
        solution: {
          language: "php",
          code: "<?php\n// AppServiceProvider::boot()\nuse Illuminate\\Database\\Eloquent\\Model;\n\nModel::preventLazyLoading(! app()->isProduction());\n\n// Then fix lists: Post::with('author', 'tags')->withCount('comments')->paginate(10);",
          explanation: {
            ar: "`N+1` يصبح خطأ تطوير صاخبًا لا بطء إنتاج صامتًا.",
            en: "N+1 becomes a loud development error, not silent production slowness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العلاقات دوال معلنة الأنواع؛ خاصية للعرض ودالة للاستعلام.",
      "كثير لكثير بوسيط قد يحمل بيانات، ومتعدد الأشكال لتعدد حقيقي.",
      "`N+1` يُقتل بالتحميل المسبق والعدّادات لا بزيادة الخادم.",
      "الكتابة عبر العلاقات تملأ المفاتيح، والمعاملة تضمن الذرية.",
      "منع التحميل الكسول في التطوير يكشف المرض مبكرًا.",
    ],
    takeawaysEn: [
      "Relations are typed methods; property for display, method for querying.",
      "Many-to-many pivots may carry data; polymorphic is for real multiplicity.",
      "N+1 is killed by eager loading and counters, not a bigger server.",
      "Writing through relations fills keys; transactions guarantee atomicity.",
      "Lazy-loading prevention in development exposes the disease early.",
    ],
    glossary: [
      {
        term: "Eager Loading",
        definition: {
          ar: "تحميل علاقات قائمة باستعلامات مجمعة قليلة مسبقًا.",
          en: "Loading a list's relations in a few batched queries upfront.",
        },
      },
      {
        term: "N+1 Problem",
        definition: {
          ar: "استعلام قائمة ثم استعلام لكل عنصر لعلاقته.",
          en: "One list query then a query per item for its relation.",
        },
      },
      {
        term: "Pivot Table",
        definition: {
          ar: "جدول وسيط يربط كثيرًا بكثير وقد يحمل بيانات إضافية.",
          en: "An intermediate table linking many-to-many, possibly with extra data.",
        },
      },
      {
        term: "Polymorphic Relation",
        definition: {
          ar: "علاقة واحدة تخدم أنواع نماذج متعددة بجدول واحد.",
          en: "One relation serving many model types in a single table.",
        },
      },
      {
        term: "Lazy Loading",
        definition: {
          ar: "جلب العلاقة عند أول وصول لها، مصدر `N+1` في الحلقات.",
          en: "Fetching a relation on first access, the N+1 source in loops.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '<?php\ndeclare(strict_types=1);\n\n// محاكاة PHP نقية: أعداد استعلام N+1 مقابل تحميل متلهف.\n$posts = range(1, 20);\n\n$lazyQueries = 1;                 // قائمة منشورات\nforeach ($posts as $post) {\n    $lazyQueries++;               // مؤلف لكل منشور\n}\n\n$eagerQueries = 2;                // منشورات + مؤلفون مجمعون بـIN (...)\n\necho "Lazy loading : {$lazyQueries} queries for 20 posts", PHP_EOL;\necho "Eager loading: {$eagerQueries} queries for 20 posts", PHP_EOL;\necho \'withCount adds 1 aggregate query, not 20 loads.\', PHP_EOL;',
    quiz: [
      {
        questionAr:
          "قائمة 20 مقالًا تعرض المؤلف فصارت 21 استعلامًا. التشخيص والعلاج؟",
        questionEn:
          "A 20-post list showing authors became 21 queries. Diagnosis and cure?",
        optionsAr: [
          "`N+1`؛ حمّل المؤلف مسبقًا بـ`with('author')`",
          "قاعدة بطيئة؛ رقّها",
          "كاش `Blade`؛ امسحه",
          "ترقيم ناقص؛ أضفه فقط",
        ],
        optionsEn: [
          "N+1; eager-load author with with('author')",
          "Slow database; upgrade it",
          "Blade cache; clear it",
          "Missing pagination; only add it",
        ],
        answer: 0,
        explanationAr: "استعلام مجمع واحد بدل استعلام لكل عنصر.",
        explanationEn: "One batched query instead of one per item.",
      },
      {
        questionAr:
          "تعليقات على مقالات وفيديوهات ودروس بجدول واحد. العلاقة المناسبة وتحذيرها؟",
        questionEn:
          "Comments on posts, videos, and lessons in one table. The fitting relation and its warning?",
        optionsAr: [
          "`hasMany` عادية بلا تحذير",
          "متعدد أشكال؛ بلا قيد مفتاح أجنبي فالسلامة مسؤولية الشيفرة",
          "كثير لكثير بوسيط",
          "لا علاقة، انسخ التعليقات",
        ],
        optionsEn: [
          "Plain hasMany, no warning",
          "Polymorphic; no FK constraint, integrity is code's duty",
          "Many-to-many with pivot",
          "No relation, copy comments",
        ],
        answer: 1,
        explanationAr: "التعدد الحقيقي مبرر متعدد الأشكال مع ثمنه المعلن.",
        explanationEn:
          "Real multiplicity justifies polymorphic with its declared price.",
      },
      {
        questionAr:
          "عرض عدد تعليقات كل مقال في قائمة دون تحميل التعليقات. الأداة؟",
        questionEn:
          "Showing each post's comment count in a list without loading comments. The tool?",
        optionsAr: [
          "`$post->comments->count()` في الحلقة",
          "استعلام يدوي لكل مقال",
          "`withCount('comments')` في الاستعلام",
          "عمود عدّاد بلا تحديث",
        ],
        optionsEn: [
          "$post->comments->count() in the loop",
          "A manual query per post",
          "withCount('comments') in the query",
          "A counter column never updated",
        ],
        answer: 2,
        explanationAr: "تجميع في قاعدة البيانات أرخص من تحميل وعدّ.",
        explanationEn: "Database aggregation beats loading and counting.",
      },
      {
        questionAr:
          "نموذج تحرير وسوم يجب أن يطابق المجموعة المختارة نهائيًا. العملية؟",
        questionEn:
          "A tag edit form must match the finally selected set. The operation?",
        optionsAr: [
          "`attach` فقط فيتراكم القديم",
          "حذف كل الوسوم وإعادة إنشائها",
          "`detach` الكل دائمًا",
          "`sync` يضيف ويحذف ويبقي بالفرق",
        ],
        optionsEn: [
          "attach only, old ones accumulate",
          "Delete all tags and recreate",
          "Always detach all",
          "sync adds, removes, and keeps by diff",
        ],
        answer: 3,
        explanationAr: "`sync` مصمم لمطابقة مجموعة نهائية.",
        explanationEn: "sync is designed to match a final set.",
      },
    ],
  },
  {
    slug: "laravel-validation-forms-requests",
    titleAr: "التحقق والنماذج وطلبات النموذج: مدخلات لا تُصدَّق أبدًا",
    titleEn: "Validation, forms, and form requests: input is never trusted",
    summaryAr:
      "التحقق في `Laravel` طبقة خادمية صارمة: قواعد معلنة لكل حقل، ورسائل عربية/إنجليزية، وإعادة توجيه بأخطاء وقيم قديمة عند الفشل، وبيانات متحقق منها فقط تصل النموذج. طلبات النموذج (`Form Requests`) تنقل التحقق والتخويل من المتحكم إلى كلاس مخصص قابل لإعادة الاستخدام والاختبار. نبني هنا تحقق مقال كامل: قواعد نصية ومصفوفات وملفات وتواريخ، وقواعد مخصصة وشرطية، وتنظيف مدخلات، وفرق التحقق عن التطهير والتخويل.",
    summaryEn:
      "Validation in Laravel is a strict server-side layer: declared rules per field, Arabic/English messages, redirect back with errors and old input on failure, and only validated data reaching the model. Form requests move validation and authorization from the controller into a dedicated reusable, testable class. Here we build complete post validation: string, array, file, and date rules, custom and conditional rules, input preparation, and the difference between validation, sanitization, and authorization.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/validation",
    prerequisitesAr: [
      "نماذج `Blade` و`@csrf` و`old()` و`@error` من درس القوالب.",
      "إسناد جماعي وقائمة بيضاء من درس `Eloquent`.",
      "مبدأ: تحقق العميل راحة، تحقق الخادم أمان.",
    ],
    prerequisitesEn: [
      "Blade forms, @csrf, old(), @error from the templates lesson.",
      "Mass assignment and whitelists from the Eloquent lesson.",
      "The principle: client validation is convenience, server validation is security.",
    ],
    objectivesAr: [
      "قواعد تحقق للحقول النصية والرقمية والمصفوفات والملفات والتواريخ.",
      "طلب نموذج بالتخويل والتحقق وتحضير المدخلات ورسائل مخصصة.",
      "قواعد شرطية ومخصصة وكائنات قواعد قابلة لإعادة الاستخدام.",
      "بيانات متحقق منها فقط إلى النموذج، وأخطاء وقيم قديمة للعرض.",
      "رسائل تحقق عربية كاملة عبر ملفات اللغة.",
    ],
    objectivesEn: [
      "Validation rules for string, numeric, array, file, and date fields.",
      "A form request with authorization, validation, input preparation, and custom messages.",
      "Conditional and custom rules and reusable rule objects.",
      "Only validated data to the model; errors and old input for display.",
      "Complete Arabic validation messages via language files.",
    ],
    explanationAr: [
      "كل مدخل من متصفح أو `API` ادعاء لا حقيقة: نوعه وطوله ووجوده وعلاقاته تُفحص على الخادم بقواعد معلنة. `$request->validate([...])` عند الفشل يعيد توجيهًا تلقائيًا بأخطاء وقيم قديمة لطلبات الويب، واستجابة `422 JSON` لطلبات `API`، وعند النجاح يعيد مصفوفة المتحقق منه فقط — وهي وحدها ما يمر للإسناد الجماعي. تحقق `HTML5` و`JavaScript` راحة تجربة، يتجاوزه أي مهاجم بطلب مباشر.",
      "طلب النموذج (`Form Request`) كلاس لكل عملية إدخال: `authorize()` يقرر حق المستخدم، و`rules()` تعلن القواعد، و`prepareForValidation()` ينظّف ويحوّل قبل الفحص (قص مسافات، توحيد حالة)، و`messages()` تخصص الرسائل. المتحكم يستقبله مكتوب النوع فيصله متحققًا مخوّلًا، فيبقى رشيقًا. فصل التخويل عن التحقق مهم: `403` لمن لا حق له، و`422` لمن أخطأ الإدخال، وخلطهما يربك التجربة والأمان.",
      "القواعد غنية: `required|string|max:255`، و`unique:posts,slug` مع تجاهل الحالي عند التحديث، و`exists:tags,id` لعلاقات، ومصفوفات `tag_ids.*` لكل عنصر، وملفات `image|max:2048|mimes:jpg,png`، وتواريخ `after:today`، وشرطية `required_if` و`prohibited_unless`. قواعد مخصصة كائنات (`Rule` objects) لقوانين مجال كحظر كلمات أو فحص `slug` عربي، قابلة للاختبار وإعادة الاستخدام عبر النماذج.",
      "التحقق ليس تطهيرًا ولا تخويلًا: التحقق يرفض غير الصالح، والتطهير يحوّل (قص، توحيد)، والتخويل يقرر الحق. رسائل الأخطاء تُترجم بملفات لغة `lang/ar/validation.php` فتصل عربية كاملة بأسماء حقول مفهومة (`attributes`). ولا تعرض أخطاء داخلية أو قواعد حساسة للمستخدم؛ رسالة واضحة آمنة، وتفاصيل في السجلات.",
    ],
    explanationEn: [
      "Every input from browser or API is a claim, not a fact: its type, length, existence, and relations are checked server-side by declared rules. $request->validate([...]) on failure auto-redirects with errors and old input for web requests, and returns 422 JSON for API requests; on success it returns only the validated array—the only thing passed to mass assignment. HTML5/JavaScript validation is experience convenience, bypassed by any attacker with a direct request.",
      "A form request is a class per input operation: authorize() decides the user's right, rules() declares rules, prepareForValidation() cleans and converts before checking (trimming, normalizing case), and messages() customizes messages. The controller receives it typed, arriving validated and authorized, staying slim. Separating authorization from validation matters: 403 for no right, 422 for bad input; mixing them confuses experience and security.",
      "Rules are rich: required|string|max:255, unique:posts,slug ignoring current on update, exists:tags,id for relations, arrays tag_ids.* per element, files image|max:2048|mimes:jpg,png, dates after:today, conditionals required_if and prohibited_unless. Custom rule objects encode domain laws like banned words or Arabic slug checks, testable and reusable across forms.",
      "Validation is neither sanitization nor authorization: validation rejects the invalid, sanitization converts (trim, normalize), authorization decides rights. Error messages localize via lang/ar/validation.php arriving fully Arabic with understandable field names (attributes). Never expose internal errors or sensitive rules to users; a clear safe message, details in logs.",
    ],
    sections: [
      {
        title: {
          ar: "طلب نموذج مقال كامل",
          en: "A complete post form request",
        },
        paragraphs: {
          ar: [
            "تخويل وتحضير وقواعد ورسائل في كلاس واحد مقروء. لاحظ `unique` مع تجاهل المقال الحالي عند التحديث عبر ربط المسار.",
            "المتحكم يستقبل الطلب متحققًا ويمرر `validated()` فقط للنموذج.",
          ],
          en: [
            "Authorization, preparation, rules, and messages in one readable class. Note unique ignoring the current post on update via route binding.",
            "The controller receives the request validated and passes only validated() to the model.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Http\\Requests;\n\nuse Illuminate\\Foundation\\Http\\FormRequest;\nuse Illuminate\\Validation\\Rule;\n\nfinal class StorePostRequest extends FormRequest\n{\n    public function authorize(): bool\n    {\n        return $this->user()?->can('create', Post::class) ?? false;\n    }\n\n    protected function prepareForValidation(): void\n    {\n        $this->merge([\n            'slug' => str($this->input('slug', ''))->trim()->lower()->value(),\n        ]);\n    }\n\n    public function rules(): array\n    {\n        return [\n            'title' => ['required', 'string', 'max:255'],\n            'slug' => ['required', 'string', 'max:255',\n                Rule::unique('posts', 'slug')->ignore($this->route('post'))],\n            'body' => ['required', 'string', 'min:50'],\n            'status' => ['required', Rule::enum(PostStatus::class)],\n            'published_at' => ['nullable', 'date', 'after_or_equal:today'],\n            'tag_ids' => ['array', 'max:10'],\n            'tag_ids.*' => ['integer', 'exists:tags,id'],\n            'cover' => ['nullable', 'image', 'mimes:jpg,png,webp', 'max:2048'],\n        ];\n    }\n}",
          explanation: {
            ar: "مثال عملي: طلب نموذج مقال كامل",
            en: "Practical example: A complete post form request",
          },
          expectedOutput:
            "Invalid input -> redirect back with Arabic errors + old values",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا الفحص؟",
            en: "Decision: where does this check live?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حقل مطلوب وطول أقصى",
                "قاعدة تحقق في طلب النموذج",
                "رفض `422` برسالة واضحة",
              ],
              cellsEn: [
                "Required field, max length",
                "Validation rule in the form request",
                "422 rejection with a clear message",
              ],
            },
            {
              cellsAr: [
                "قص مسافات وتوحيد حالة بريد",
                "`prepareForValidation`",
                "تحويل قبل الفحص لا بعده",
              ],
              cellsEn: [
                "Trimming and email case normalization",
                "prepareForValidation",
                "Convert before checking, not after",
              ],
            },
            {
              cellsAr: [
                "مستخدم يعدّل مقال غيره",
                "`authorize` أو `Policy` بـ`403`",
                "حق لا صيغة إدخال",
              ],
              cellsEn: [
                "User editing another's post",
                "authorize or Policy with 403",
                "A right, not input format",
              ],
            },
            {
              cellsAr: [
                "بريد فريد تحت سباق طلبات",
                "قاعدة `unique` + قيد قاعدة بيانات",
                "القاعدة تجربة، القيد سلامة",
              ],
              cellsEn: [
                "Unique email under request races",
                "unique rule + database constraint",
                "Rule for experience, constraint for integrity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `validated()` عقد الأمان",
            en: "Note: validated() is the safety contract",
          },
          body: {
            ar: "مرّر `validated()` فقط للإسناد الجماعي؛ `$request->all()` يعيد فتح باب الحقول الملغومة الذي أغلقه التحقق.",
            en: "Pass only validated() to mass assignment; $request->all() reopens the crafted-fields door validation closed.",
          },
        },
      },
      {
        title: { ar: "قاعدة مخصصة كائنًا", en: "A custom rule object" },
        paragraphs: {
          ar: [
            "قانون مجال — حظر روابط في عنوان — يصبح كائن قاعدة مختبرًا وحده ويعاد استخدامه في إنشاء وتحديث و`API`.",
            "رسالة الفشل عربية/إنجليزية عبر ملفات اللغة أو داخل القاعدة حسب نظام ترجمة مشروعك.",
          ],
          en: [
            "A domain law—no links in titles—becomes a rule object tested alone and reused in create, update, and API.",
            "The failure message is Arabic/English via language files or inside the rule, per your project's localization system.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Rules;\n\nuse Closure;\nuse Illuminate\\Contracts\\Validation\\ValidationRule;\n\nfinal class NoLinks implements ValidationRule\n{\n    public function validate(string $attribute, mixed $value, Closure $fail): void\n    {\n        if (is_string($value) && preg_match('/https?:\\/\\/|www\\./i', $value)) {\n            $fail('The :attribute must not contain links.');\n        }\n    }\n}\n\n// usage: 'title' => ['required', 'string', 'max:255', new NoLinks],",
          explanation: {
            ar: "مثال عملي: قاعدة مخصصة كائنًا",
            en: "Practical example: A custom rule object",
          },
          expectedOutput: "Title with a URL -> 422 with a clear message",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أسماء حقول عربية في الرسائل",
            en: "Tip: Arabic field names in messages",
          },
          body: {
            ar: "عرّف `attributes` في ملف لغة التحقق فتقرأ الرسالة «حقل العنوان مطلوب» لا اسم عمود برمجي.",
            en: "Define attributes in the validation language file so messages read naturally, not as programmer column names.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء وقيم قديمة في العرض",
          en: "Errors and old input in the view",
        },
        paragraphs: {
          ar: [
            "عند فشل التحقق يعيد `Laravel` التوجيه بحقيبة أخطاء وقيم قديمة في الجلسة؛ القالب يعرضهما بمكون الحقل الموحّد من درس `Blade`.",
            "لطلبات `API` الاستجابة `422` بـ`JSON` أخطاء لكل حقل، يستهلكها عميل الواجهة بنفس العقد.",
          ],
          en: [
            "On validation failure Laravel redirects back with an error bag and old input in session; the template renders them via the unified field component from the Blade lesson.",
            "For API requests the response is 422 JSON with per-field errors, consumed by the frontend client under the same contract.",
          ],
        },
        code: {
          language: "blade",
          snippet:
            '@if ($errors->any())\n    <div class="alert">\n        <ul>\n            @foreach ($errors->all() as $error)\n                <li>{{ $error }}</li>\n            @endforeach\n        </ul>\n    </div>\n@endif\n\n<x-text-field name="title" label="Title" :value="old(\'title\')" />',
          explanation: {
            ar: "مثال عملي: أخطاء وقيم قديمة في العرض",
            en: "Practical example: Errors and old input in the view",
          },
          expectedOutput:
            "Form redisplays with Arabic errors and preserved input",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا تثق بتحقق المتصفح أبدًا",
            en: "Security: never trust browser validation",
          },
          body: {
            ar: "أي قاعدة في `HTML` أو `JavaScript` يتجاوزها طلب مباشر؛ الخادم وحده الحكم، والمتصفح راحة تجربة فقط.",
            en: "Any HTML or JavaScript rule is bypassed by a direct request; the server alone judges, the browser is experience convenience only.",
          },
        },
      },
      {
        title: {
          ar: "تجربة بيدك: اكسر النموذج بثلاث طرق وشاهد رد الخادم",
          en: "Try it yourself: break the form three ways and watch the server respond",
        },
        paragraphs: {
          ar: [
            "التحقق يُفهم عندما تراه يرفض. جرّب ثلاث هجمات صغيرة على نموذج إنشاء مقال: أولًا اترك العنوان فارغًا واضغط إرسال، ستعود للصفحة نفسها مع رسالة عربية تحت الحقل وقيمك القديمة محفوظة في بقية الحقول، لأن Laravel يخزّن الأخطاء والقيم في الجلسة لطلب واحد. ثانيًا أرسل نفس الطلب بأداة خارج المتصفح كـcurl متجاوزًا تحقق HTML5 تمامًا؛ ستجد الرد 422 مع أخطاء JSON لكل حقل، وهذا يثبت أن تحقق المتصفح راحة للمستخدم الصادق فقط، بينما حارس البوابة الحقيقي على الخادم. ثالثًا حاول إرسال حقل إضافي غير معلن مثل is_admin=1؛ لن يصل إلى النموذج لأن validated() يعيد الحقول المعلنة في القواعد فقط، فتُقطع محاولة تصعيد الصلاحية بصمت.",
            "الآن اقرأ الكود سطرًا سطرًا: القاعدة required تعني أن الحقل يجب أن يوجد وألا يكون فارغًا، وstring تعني نصًا لا مصفوفة، وmax:255 حد أقصى للطول يحمي قاعدة البيانات والعرض معًا. قاعدة unique:posts,slug تعني ألا يتكرر الرابط المختصر بين المقالات، وعند التحديث نضيف تجاهل المقال الحالي حتى لا يرفض حفظه دون تغيير. أما tag_ids.* فتعني طبّق القاعدة على كل عنصر داخل المصفوفة لا على المصفوفة نفسها. اكتب اختبارًا صغيرًا لكل قاعدة ترفض ولكل قاعدة تقبل؛ قاعدة بلا اختبار رفض قد تكون ميتة وأنت تظنها تحميك.",
          ],
          en: [
            "Validation is understood when you watch it refuse. Try three small attacks on the create-post form: first leave the title empty and submit; you return to the same page with an Arabic message under the field and your old values preserved elsewhere, because Laravel stores errors and input in the session for one request. Second, send the same request with a tool outside the browser such as curl, bypassing HTML5 validation entirely; the response is 422 with JSON errors per field, proving browser validation is only comfort for honest users while the real gatekeeper sits on the server. Third, send an extra undeclared field such as is_admin=1; it never reaches the model because validated() returns only fields declared in the rules, silently cutting off the privilege-escalation attempt.",
            "Now read the code line by line: required means the field must exist and be non-empty, string means text not an array, and max:255 caps length protecting both database and display. The rule unique:posts,slug means the slug must not repeat across posts, and on update we ignore the current post so saving it unchanged is not rejected. And tag_ids.* means apply the rule to each element inside the array, not the array itself. Write a small test for each rule rejecting and each rule accepting; a rule with no rejection test may be dead while you believe it protects you.",
          ],
        },
        code: {
          language: "php",
          snippet: "<?php\n// StorePostRequest::rules()\nreturn [\n    'title'   => ['required', 'string', 'max:255'],\n    'slug'    => ['required', 'string', 'max:255',\n                  Rule::unique('posts', 'slug')->ignore($this->route('post'))],\n    'body'    => ['required', 'string', 'min:50'],\n    'tag_ids' => ['array'],\n    'tag_ids.*' => ['integer', 'exists:tags,id'],\n];\n// Controller: Post::create($request->validated());",
          explanation: {
            ar: "كل حقل له قواعد معلنة، وunique تتجاهل المقال الحالي عند التحديث، وtag_ids.* تتحقق من كل وسم على حدة، ولا يمر للنموذج إلا ما خرج من validated().",
            en: "Every field has declared rules, unique ignores the current post on update, tag_ids.* validates each tag individually, and only validated() output reaches the model.",
          },
          expectedOutput: "empty title (browser) -> back with Arabic error + old values\ncurl without title -> 422 {\"errors\":{\"title\":[\"...\"]}}\nPOST with is_admin=1 -> field silently dropped, post created as normal",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تمرير كل الطلب للنموذج",
          en: "Mistake: passing the whole request to the model",
        },
        body: {
          ar: "`create($request->all())` بعد تحقق يهدر التحقق ويفتح إسنادًا ملغومًا؛ `validated()` فقط.",
          en: "create($request->all()) after validation wastes it and opens crafted assignment; validated() only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط التخويل بالتحقق",
          en: "Mistake: mixing authorization with validation",
        },
        body: {
          ar: "من لا حق له يستحق `403` لا رسالة حقل؛ افصل `authorize`/`Policy` عن `rules`.",
          en: "No right deserves 403, not a field message; separate authorize/Policy from rules.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: `unique` بلا تجاهل الحالي عند التحديث",
          en: "Mistake: unique without ignoring current on update",
        },
        body: {
          ar: "حفظ مقال دون تغيير `slug` يفشل بزعم التكرار مع نفسه؛ `ignore` النموذج الحالي.",
          en: "Saving a post without changing slug fails as duplicate of itself; ignore the current model.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طلب تسجيل صارم",
          en: "Exercise: a strict registration request",
        },
        prompt: {
          ar: "اكتب طلب نموذج تسجيل: اسم وبريد فريد وكلمة مرور مؤكدة قوية وشروط مقبولة.",
          en: "Write a registration form request: name, unique email, strong confirmed password, accepted terms.",
        },
        requirements: {
          ar: [
            "قاعدة كلمة مرور `Password::min(12)->mixedCase()->numbers()`.",
            "بريد موحّد الحالة قبل الفحص.",
          ],
          en: [
            "Password rule Password::min(12)->mixedCase()->numbers().",
            "Email case-normalized before checking.",
          ],
        },
        hint: {
          ar: "`confirmed` يطابق حقل التأكيد، و`accepted` للشروط.",
          en: "confirmed matches the confirmation field; accepted for terms.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function rules(): array\n{\n    return [\n        'name' => ['required', 'string', 'max:100'],\n        'email' => ['required', 'email', 'max:255', 'unique:users,email'],\n        'password' => ['required', 'confirmed',\n            Password::min(12)->mixedCase()->numbers()->symbols()],\n        'terms' => ['accepted'],\n    ];\n}",
          explanation: {
            ar: "تسجيل بمعايير كلمة مرور حديثة ورسائل واضحة.",
            en: "Registration with modern password standards and clear messages.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقق مصفوفة عناصر طلب",
          en: "Exercise: validating order line items",
        },
        prompt: {
          ar: "تحقق من مصفوفة عناصر: كل عنصر منتج موجود وكمية موجبة، وبحد أقصى لعدد العناصر.",
          en: "Validate a line-items array: each item an existing product and positive quantity, with a max item count.",
        },
        requirements: {
          ar: [
            "قواعد متداخلة `items.*.product_id` و`items.*.quantity`.",
            "رفض مصفوفة فارغة أو مفرطة.",
          ],
          en: [
            "Nested rules items.*.product_id and items.*.quantity.",
            "Reject empty or excessive arrays.",
          ],
        },
        hint: {
          ar: "النجمة تطبق القاعدة على كل عنصر، والرسائل تشير لموضعه.",
          en: "The wildcard applies the rule per element; messages point to its position.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function rules(): array\n{\n    return [\n        'items' => ['required', 'array', 'min:1', 'max:50'],\n        'items.*.product_id' => ['required', 'integer', 'exists:products,id'],\n        'items.*.quantity' => ['required', 'integer', 'min:1', 'max:999'],\n    ];\n}",
          explanation: {
            ar: "مدخلات مركبة مضبوطة بلا حلقات تحقق يدوية.",
            en: "Compound input controlled without manual validation loops.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخادم وحده حكم المدخلات؛ المتصفح راحة تجربة فقط.",
      "طلب النموذج يجمع تخويلًا وتحضيرًا وقواعد ورسائل في كلاس واحد.",
      "`validated()` فقط يصل الإسناد الجماعي أبدًا.",
      "قواعد شرطية ومخصصة ومصفوفات وملفات تغطي مدخلات حقيقية.",
      "رسائل عربية بأسماء حقول مفهومة جزء من الجودة.",
    ],
    takeawaysEn: [
      "The server alone judges input; the browser is experience convenience only.",
      "A form request gathers authorization, preparation, rules, and messages in one class.",
      "Only validated() ever reaches mass assignment.",
      "Conditional, custom, array, and file rules cover real input.",
      "Arabic messages with understandable field names are part of quality.",
    ],
    glossary: [
      {
        term: "Form Request",
        definition: {
          ar: "كلاس طلب يغلّف تخويل عملية إدخال وتحققها وتحضيرها.",
          en: "A request class wrapping an input operation's authorization, validation, and preparation.",
        },
      },
      {
        term: "Validation Rule",
        definition: {
          ar: "قاعدة فحص معلنة لحقل: وجود ونوع وطول وعلاقة وشرط.",
          en: "A declared check for a field: presence, type, length, relation, condition.",
        },
      },
      {
        term: "Old Input",
        definition: {
          ar: "قيم النموذج المحفوظة في الجلسة لإعادة عرضها بعد فشل تحقق.",
          en: "Form values kept in session to redisplay after validation failure.",
        },
      },
      {
        term: "Error Bag",
        definition: {
          ar: "حقيبة أخطاء التحقق لكل حقل تعرض في القالب أو `JSON`.",
          en: "The per-field validation error bag rendered in template or JSON.",
        },
      },
      {
        term: "Sanitization",
        definition: {
          ar: "تحويل مدخلات لشكل قياسي قبل الفحص، كقص وتوحيد حالة.",
          en: "Converting input to a standard shape before checking, like trim and case normalization.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي لقواعد تحقق Laravel.\nfunction validate(array $data, array $rules): array\n{\n    $errors = [];\n    foreach ($rules as $field => $checks) {\n        foreach ($checks as $check) {\n            $value = $data[$field] ?? null;\n            if ($check === 'required' && ($value === null || $value === '')) {\n                $errors[$field][] = \"{$field} is required\";\n            }\n            if (str_starts_with($check, 'max:') && is_string($value)\n                && mb_strlen($value) > (int) substr($check, 4)) {\n                $errors[$field][] = \"{$field} is too long\";\n            }\n            if ($check === 'email' && $value !== null\n                && filter_var($value, FILTER_VALIDATE_EMAIL) === false) {\n                $errors[$field][] = \"{$field} must be a valid email\";\n            }\n        }\n    }\n    return $errors;\n}\n\n$errors = validate(\n    ['title' => '', 'email' => 'not-an-email'],\n    ['title' => ['required', 'max:255'], 'email' => ['required', 'email']],\n);\nforeach ($errors as $field => $messages) {\n    echo $field, ': ', implode('; ', $messages), PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "نموذج يتحقق في المتصفح فقط، ومهاجم أرسل طلبًا مباشرًا ببيانات فاسدة فحُفظت. الدرس؟",
        questionEn:
          "A form validates only in the browser; an attacker sent a direct request with corrupt data and it saved. The lesson?",
        optionsAr: [
          "أضف تحقق `JavaScript` أكثر",
          "تحقق الخادم إلزامي؛ المتصفح راحة تجربة يتجاوزها طلب مباشر",
          "أخفِ النموذج عن المهاجمين",
          "عطّل `API`",
        ],
        optionsEn: [
          "Add more JavaScript validation",
          "Server validation is mandatory; browser checks are convenience bypassed directly",
          "Hide the form from attackers",
          "Disable the API",
        ],
        answer: 1,
        explanationAr: "الخادم وحده الحكم على المدخلات.",
        explanationEn: "The server alone judges input.",
      },
      {
        questionAr:
          "بعد تحقق ناجح مرّر المطوّر `$request->all()` للإنشاء فعُيّن حقل حساس ملغوم. العلاج؟",
        questionEn:
          "After successful validation the developer passed $request->all() to create and a crafted sensitive field was set. The cure?",
        optionsAr: [
          "احذف التحقق",
          "أعد تسمية الحقل الحساس",
          "مرّر `validated()` فقط",
          "فعّل كاش المسارات",
        ],
        optionsEn: [
          "Remove validation",
          "Rename the sensitive field",
          "Pass only validated()",
          "Enable route cache",
        ],
        answer: 2,
        explanationAr: "المتحقق منه وحده عقد الأمان للإسناد.",
        explanationEn:
          "Validated data alone is the assignment safety contract.",
      },
      {
        questionAr:
          "مستخدم بلا حق يعدّل مقال غيره ببيانات صيغتها سليمة. الاستجابة الصحيحة؟",
        questionEn:
          "A user with no right edits another's post with well-formed data. The correct response?",
        optionsAr: [
          "`422` خطأ حقل",
          "نجاح صامت",
          "`404` دائمًا",
          "`403` تخويل مرفوض",
        ],
        optionsEn: [
          "422 field error",
          "Silent success",
          "Always 404",
          "403 authorization denied",
        ],
        answer: 3,
        explanationAr: "الحق تخويل، الصيغة تحقق؛ لا تخلطهما.",
        explanationEn:
          "Rights are authorization, format is validation; never mix them.",
      },
      {
        questionAr: "تحديث مقال دون تغيير `slug` يفشل «مكرر». السبب والعلاج؟",
        questionEn:
          "Updating a post without changing slug fails as duplicate. Cause and cure?",
        optionsAr: [
          "قاعدة `unique` بلا تجاهل الحالي؛ أضف `ignore` النموذج",
          "احذف قاعدة `unique` نهائيًا",
          "غيّر `slug` كل حفظ",
          "عطّل الفهرس الفريد",
        ],
        optionsEn: [
          "unique rule without ignoring current; add ignore for the model",
          "Remove the unique rule entirely",
          "Change slug on every save",
          "Disable the unique index",
        ],
        answer: 0,
        explanationAr: "التفرد يستثني صاحب القيمة الحالي عند التحديث.",
        explanationEn: "Uniqueness excludes the current owner on update.",
      },
    ],
  },
  {
    slug: "laravel-unit-1-project",
    titleAr:
      "مشروع الوحدة الأولى: مدونة `Laravel` كاملة بـ`CRUD` وعلاقات وتحقق",
    titleEn:
      "Unit 1 project: a complete Laravel blog with CRUD, relations, and validation",
    summaryAr:
      "مشروع الوحدة الأولى يجمع الأساسيات في منتج حقيقي: مدونة بمقالات وتعليقات ووسوم، ومسارات موارد وربط `slug`، وقوالب `Blade` بمكونات وتخطيط، وهجرات وعلاقات وتحميل مسبق بلا `N+1`، وطلبات نموذج بتحقق عربي، ومصانع وبذور لبيانات عرض فورية. معايير قبول صريحة وبوابة وحدة 60% قبل الانتقال للمصادقة و`API` والطوابير في الوحدة الثانية.",
    summaryEn:
      "The unit 1 project gathers the foundations into a real product: a blog with posts, comments, and tags, resource routes with slug binding, Blade templates with components and layout, migrations, relations, and eager loading without N+1, form requests with Arabic validation, and factories and seeders for instant demo data. Explicit acceptance criteria and a 60% unit gate before moving to authentication, API, and queues in unit two.",
    duration: "120 دقيقة",
    source: "https://laravel.com/docs/11.x",
    prerequisitesAr: [
      "دروس الوحدة الأولى الستة كاملة.",
      "مشروع `Laravel` محلي يعمل بقاعدة `SQLite` أو `MySQL`.",
      "لا مصادقة بعد؛ المؤلف بذرة ثابتة مؤقتًا حتى الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "All six unit 1 lessons complete.",
      "A local Laravel project running with SQLite or MySQL.",
      "No auth yet; the author is a fixed seed until unit two.",
    ],
    objectivesAr: [
      "بناء مدونة `CRUD` كاملة بمسارات موارد وربط `slug`.",
      "علاقات مؤلف وتعليقات ووسوم بتحميل مسبق وعدّادات.",
      "قوالب `Blade` بمكونات ونماذج بأخطاء وقيم قديمة عربية.",
      "طلبات نموذج بتحقق كامل وبيانات متحقق منها فقط.",
      "بذور عرض ومعايير قبول وبوابة وحدة 60%.",
    ],
    objectivesEn: [
      "Build a complete CRUD blog with resource routes and slug binding.",
      "Author, comment, and tag relations with eager loading and counters.",
      "Blade templates with components and forms with Arabic errors and old input.",
      "Form requests with complete validation and validated data only.",
      "Demo seeders, acceptance criteria, and the 60% unit gate.",
    ],
    explanationAr: [
      "المدونة مختبر الأساسيات الكلاسيكي لأنه يلمس كل طبقة: مخطط وعلاقات، توجيه ومتحكمات، قوالب ونماذج، تحقق ورسائل. ابنِ بترتيب الطبقات: هجرات ونماذج وعلاقات ومصانع أولًا فتملك بيانات، ثم مسارات ومتحكمات وطلبات نموذج، ثم قوالب ومكونات، وأخيرًا بذور عرض وفحص استعلامات. كل خطوة تعمل وتُفحص قبل التالية؛ مشروع يبنى دفعة واحدة يصعب تصحيحه.",
      "معايير القبول صريحة: قائمة مقالات منشورة مرقّمة بمؤلف ووسوم وعدد تعليقات بلا `N+1`، وصفحة مقال بـ`slug` وتعليقاته، وإنشاء وتحرير وحذف ناعم بتحقق عربي وقيم قديمة، وبحث عنوان، وبذرة تولّد مؤلفًا وعشرة مقالات ووسومًا. لا مصادقة في هذه الوحدة عمدًا؛ المؤلف ثابت من البذرة، والوحدة الثانية تستبدله بمستخدم مسجل وصلاحيات ملكية.",
      "جودة المشروع تُقاس بما لا يظهر: عدد استعلامات القائمة ثابت مع نمو البيانات، وكل رابط مولّد بالاسم، وكل مخرج مهرب، وكل إسناد من `validated()`، وهجرات قابلة للتراجع، وبذرة تعيد بناء العرض من الصفر. هذه العادات هي الفرق بين تمرين ومنتج، وبوابة الوحدة 60% تتحقق من فهمها قبل البناء عليها.",
      "عرض المشروع جزء منه: `README` بتشغيل وبذرة ولقطات وقرارات معمارية وحدود صريحة (لا مصادقة بعد). معرض أعمالك يبدأ هنا؛ مشروع صغير متقن موثّق أقوى مهنيًا من مشروع ضخم نصف مكسور.",
    ],
    explanationEn: [
      "The blog is the classic foundations lab because it touches every layer: schema and relations, routing and controllers, templates and forms, validation and messages. Build in layer order: migrations, models, relations, and factories first so you have data, then routes, controllers, and form requests, then templates and components, finally demo seeders and query inspection. Each step works and is checked before the next; a project built in one lump is hard to debug.",
      "Acceptance criteria are explicit: a paginated published-قائمة منشورات with author, tags, and comment counts without N+1, a post page by slug with its comments, create/edit/soft-delete with Arabic validation and old input, title search, and a seeder generating an author, ten posts, and tags. No authentication in this unit deliberately; the author is fixed from seed, and unit two replaces it with a logged-in user and ownership policies.",
      "Project quality is measured by what does not show: list query count constant as data grows, every link name-generated, every output escaped, every assignment from validated(), reversible migrations, and a seeder rebuilding the demo from zero. These habits are the difference between an exercise and a product, and the 60% unit gate verifies understanding them before building on top.",
      "Presenting the project is part of it: a README with setup, seeding, screenshots, architectural decisions, and explicit limits (no auth yet). Your portfolio starts here; a small polished documented project is professionally stronger than a huge half-broken one.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل المشروع بطبقات",
          en: "The project structure in layers",
        },
        paragraphs: {
          ar: [
            "رسم الطبقات قبل الشيفرة يمنع تسرب المسؤوليات: قاعدة ونماذج، مسارات ومتحكمات وطلبات، قوالب ومكونات. كل ملف يعرف مكانه قبل كتابته.",
            "المؤلف الثابت مؤقت ومعلن؛ لا تبنِ وهم مصادقة، الوحدة الثانية تبنيها حقيقية.",
          ],
          en: [
            "Drawing layers before code prevents responsibility leaks: database and models, routes, controllers and requests, templates and components. Every file knows its place before being written.",
            "The fixed author is temporary and declared; do not build fake auth, unit two builds it real.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "php artisan make:model Post -mfsc   # نموذج ومصنع وباذر ومتحكم\nphp artisan make:model Comment -mf\nphp artisan make:model Tag -mf\nphp artisan make:request StorePostRequest\nphp artisan make:component Layout\nphp artisan migrate:fresh --seed",
          explanation: {
            ar: "مثال عملي: هيكل المشروع بطبقات",
            en: "Practical example: The project structure in layers",
          },
          expectedOutput:
            "Models, factories, requests, and seeded demo data ready",
        },
        table: {
          title: {
            ar: "معايير قبول مشروع الوحدة الأولى",
            en: "Unit 1 project acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "الحكم", "الدليل"],
            en: ["Criterion", "Verdict", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة منشورة مرقّمة بلا `N+1`",
                "إلزامي",
                "عدد استعلامات ثابت في أداة تصحيح",
              ],
              cellsEn: [
                "Paginated published list, no N+1",
                "Required",
                "Constant query count in a debug tool",
              ],
            },
            {
              cellsAr: [
                "`CRUD` بتحقق عربي وقيم قديمة",
                "إلزامي",
                "فشل تحقق يعيد النموذج بأخطاء عربية",
              ],
              cellsEn: [
                "CRUD with Arabic validation and old input",
                "Required",
                "Failed validation redisplays with Arabic errors",
              ],
            },
            {
              cellsAr: [
                "روابط `slug` مولّدة بالاسم",
                "إلزامي",
                "لا مسار مكتوب يدويًا في قالب",
              ],
              cellsEn: [
                "Slug links generated by name",
                "Required",
                "No hand-written path in any template",
              ],
            },
            {
              cellsAr: [
                "بذرة عرض من الصفر",
                "إلزامي",
                "`migrate:fresh --seed` يعيد البناء",
              ],
              cellsEn: [
                "Demo seeder from zero",
                "Required",
                "migrate:fresh --seed rebuilds it",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابنِ طبقة وافحصها قبل التالية",
            en: "Tip: build a layer and check it before the next",
          },
          body: {
            ar: "بيانات بذرة أولًا تعني قوالب تُبنى على محتوى حقيقي لا فراغ، وأخطاء تُعزل في طبقتها.",
            en: "Seed data first means templates built on real content, not emptiness, and errors isolated to their layer.",
          },
        },
      },
      {
        title: {
          ar: "متحكم القائمة والعرض بلا `N+1`",
          en: "List and show controllers without N+1",
        },
        paragraphs: {
          ar: [
            "استعلام القائمة عقد أداء: تحميل مسبق وعدّاد وترقيم وبحث اختياري في أسطر معدودة مقروءة.",
            "صفحة المقال تحمّل تعليقاتها بمؤلفيها مسبقًا فلا استعلام لكل تعليق.",
          ],
          en: [
            "The list query is a performance contract: eager loading, counter, pagination, and optional search in a few readable lines.",
            "The post page eager-loads comments with their authors, so no query per comment.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\npublic function index(Request $request): View\n{\n    $posts = Post::published()\n        ->with(['author:id,name', 'tags:id,name,slug'])\n        ->withCount('comments')\n        ->search($request->query('q'))\n        ->latest('published_at')\n        ->paginate(10)->withQueryString();\n\n    return view('posts.index', compact('posts'));\n}\n\npublic function show(Post $post): View\n{\n    abort_unless($post->status === PostStatus::Published, 404);\n    $post->load(['author', 'tags', 'comments.author']);\n\n    return view('posts.show', compact('post'));\n}",
          explanation: {
            ar: "مثال عملي: متحكم القائمة والعرض بلا `N+1`",
            en: "Practical example: List and show controllers without N+1",
          },
          expectedOutput: "List and post pages with constant query counts",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مسودة لا تُعرض برابط مباشر",
            en: "Warning: a draft must not render by direct link",
          },
          body: {
            ar: "ربط `slug` يجلب المسودة أيضًا؛ فحص الحالة المنشورة في العرض أو نطاق ربط يمنع تسرب غير المنشور.",
            en: "Slug binding fetches drafts too; a published-status check in show or a binding scope prevents unpublished leaks.",
          },
        },
      },
      {
        title: {
          ar: "إنشاء بمعاملة ووسوم",
          en: "Creation with transaction and tags",
        },
        paragraphs: {
          ar: [
            "إنشاء المقال ومزامنة وسومه ذريًا، ورسالة حالة عربية، وإعادة توجيه لصفحة المقال بالاسم.",
            "المؤلف الثابت من البذرة حتى مصادقة الوحدة الثانية، معلن في الشيفرة والتوثيق.",
          ],
          en: [
            "Post creation and tag sync atomically, an Arabic status flash, and redirect to the post page by name.",
            "The fixed seeded author until unit two auth, declared in code and docs.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\npublic function store(StorePostRequest $request): RedirectResponse\n{\n    $post = DB::transaction(function () use ($request) {\n        $post = Post::create([\n            ...$request->safe()->except('tag_ids'),\n            'author_id' => User::firstOrFail()->id, // مؤلف مبذور، وحدة 2 تستبدل\n        ]);\n        $post->tags()->sync($request->validated('tag_ids', []));\n        return $post;\n    });\n\n    return redirect()->route('posts.show', $post)\n        ->with('status', 'تم نشر المقال بنجاح.');\n}",
          explanation: {
            ar: "مثال عملي: إنشاء بمعاملة ووسوم",
            en: "Practical example: Creation with transaction and tags",
          },
          expectedOutput: "302 to the new post with an Arabic success flash",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة قبل الوحدة الثانية",
            en: "Note: the unit gate before unit two",
          },
          body: {
            ar: "اجتز اختبار الوحدة ببوابة 60% وراجع أخطاءك؛ المصادقة و`API` يبنيان على هذه الأساسيات مباشرة.",
            en: "Pass the unit exam at the 60% gate and review mistakes; auth and API build directly on these foundations.",
          },
        },
      },
      {
        title: {
          ar: "يوم التسليم: فحص المدونة كأنك مستخدم غريب",
          en: "Delivery day: auditing the blog as a stranger would",
        },
        paragraphs: {
          ar: [
            "قبل اعتبار مشروع الوحدة منتهيًا، تصرّف كغريب لا يعرف شيفرتك. امسح قاعدة البيانات وأعد بناءها بأمر واحد migrate:fresh --seed، فإذا احتاج المشروع خطوات يدوية غير موثقة فهو غير قابل للتسليم. افتح صفحة القائمة وعدّ الاستعلامات في شريط التصحيح أو السجل، ثم ضاعف المقالات من عشرة إلى مئة وأعد العدّ؛ الرقم الثابت يعني أن التحميل المسبق يعمل، والرقم المتنامي يعني مشكلة N+1 تسللت، أي استعلام إضافي لكل مقال لجلبه مؤلفه ووسومه. جرّب البحث بكلمة غير موجودة وتأكد أن حالة فراغ مفهومة تظهر لا صفحة مكسورة، وافتح رابط مقال محذوف ناعمًا وتأكد أن الرد 404 لا خطأ خادم.",
            "ثم اكتب في README ثلاث فقرات قصيرة فقط: كيف يُشغَّل المشروع من استنساخ نظيف، وما القرارات الثلاثة التي اتخذتها ولماذا (مثل ربط المقال بـslug بدل الرقم، والحذف الناعم بدل النهائي)، وما حدوده الصريحة وأهمها غياب المصادقة حتى الوحدة الثانية. هذه الصراحة ليست ضعفًا؛ المراجع المحترف يثق بمن يعرف حدود عمله. أخيرًا صوّر لقطتين: القائمة وصفحة مقال، وضعهما في README، لأن أول ما يراه صاحب عمل هو الصورة لا الشيفرة. مشروع صغير يمر بهذا الفحص كاملًا أقوى في معرض أعمالك من مشروع ضخم ينهار عند أول إعادة بناء.",
          ],
          en: [
            "Before calling the unit project done, act as a stranger who does not know your code. Wipe the database and rebuild it with one command, migrate:fresh --seed; if the project needs undocumented manual steps, it is not deliverable. Open the list page and count queries in the debug bar or log, then grow posts from ten to a hundred and count again; a constant number means eager loading works, a growing number means an N+1 problem crept in, one extra query per post for its author and tags. Search for a word that does not exist and confirm a clear empty state appears, not a broken page, and open a soft-deleted post's URL and confirm the response is 404, not a server error.",
            "Then write just three short paragraphs in the README: how to run the project from a clean clone, the three decisions you made and why (such as binding posts by slug instead of id, and soft delete instead of permanent), and its explicit limits, chiefly no authentication until unit two. This honesty is not weakness; a professional reviewer trusts someone who knows their work's limits. Finally take two screenshots, the list and a post page, and put them in the README, because the first thing an employer sees is the picture, not the code. A small project passing this whole audit is stronger in your portfolio than a huge one collapsing at the first rebuild.",
          ],
        },
        code: {
          language: "bash",
          snippet: "php artisan migrate:fresh --seed   # rebuild from zero, one command\nphp artisan route:list --name=posts  # every blog route, named\n# open /posts with 10 posts, note query count; seed 100, recount\nphp artisan tinker --execute=\"echo App\\\\Models\\\\Post::count();\"",
          explanation: {
            ar: "إعادة البناء بأمر واحد تثبت قابلية التسليم، وقائمة المسارات المسماة تثبت أن كل رابط مولّد بالاسم، ومقارنة عدد الاستعلامات قبل التكبير وبعده تكشف N+1 إن وُجدت.",
            en: "One-command rebuild proves deliverability, the named route list proves every link is generated by name, and comparing query counts before and after scaling exposes any N+1.",
          },
          expectedOutput: "migrate:fresh --seed -> tables rebuilt, 1 author, 10 posts, tags\n/posts with 10 posts -> 4 queries; with 100 posts -> still 4 queries\ndeleted post URL -> 404",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء كل الطبقات دفعة واحدة",
          en: "Mistake: building all layers at once",
        },
        body: {
          ar: "خطأ واحد يختبئ في خمس طبقات؛ طبقة تعمل وتُفحص ثم التالية.",
          en: "One error hides in five layers; a working checked layer, then the next.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: عرض مسودات برابط مباشر",
          en: "Mistake: rendering drafts by direct link",
        },
        body: {
          ar: "الربط يجلب أي حالة؛ افحص منشورًا في العرض أو قيّد الربط بنطاق.",
          en: "Binding fetches any status; check published in show or constrain binding by scope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة بلا فحص استعلامات",
          en: "Mistake: a list without query inspection",
        },
        body: {
          ar: "`N+1` صامت حتى يكبر المحتوى؛ قِس عدد الاستعلامات ببيانات بذرة كبيرة.",
          en: "N+1 is silent until content grows; measure query count with large seed data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث وتصفية وسوم",
          en: "Exercise: search and tag filtering",
        },
        prompt: {
          ar: "أضف تصفية بوسم من رابط الوسم، مع بحث عنوان، وحافظ على الترقيم وسلسلة الاستعلام.",
          en: "Add tag filtering from a tag link plus title search, preserving pagination and query string.",
        },
        requirements: {
          ar: [
            "نطاق `tagged` في النموذج لا شرط في المتحكم.",
            "حالة فارغة عربية عند لا نتائج.",
          ],
          en: [
            "A tagged scope on the model, not a controller condition.",
            "An Arabic empty state when no results.",
          ],
        },
        hint: {
          ar: "`whereHas('tags', ...)` يصفّي بوجود علاقة مطابقة.",
          en: "whereHas('tags', ...) filters by a matching relation's existence.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function scopeTagged(Builder $query, ?string $slug): Builder\n{\n    return $query->when($slug, fn (Builder $q) => $q->whereHas(\n        'tags', fn (Builder $t) => $t->where('slug', $slug)\n    ));\n}",
          explanation: {
            ar: "تصفية علاقات نظيفة قابلة للتركيب مع البحث.",
            en: "Clean relation filtering composable with search.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توثيق مشروع معرض أعمال",
          en: "Exercise: portfolio project documentation",
        },
        prompt: {
          ar: "اكتب `README` بتشغيل وبذرة وقرارات وحدود ولقطات، كأن قارئه صاحب عمل.",
          en: "Write a README with setup, seeding, decisions, limits, and screenshots, as if its reader were an employer.",
        },
        requirements: {
          ar: [
            "أوامر تشغيل من استنساخ نظيف مجربة.",
            "حدود صريحة: لا مصادقة بعد، قادمة في الوحدة الثانية.",
          ],
          en: [
            "Setup commands tested from a clean clone.",
            "Explicit limits: no auth yet, coming in unit two.",
          ],
        },
        hint: {
          ar: "جرّب تعليماتك بنفسك من مجلد نظيف قبل نشرها.",
          en: "Test your own instructions from a clean folder before publishing.",
        },
        solution: {
          language: "markdown",
          code: "# مدونة سند (مشروع وحدة Laravel 1)\nSetup: composer install && cp .env.example .env && php artisan key:generate\n       php artisan migrate:fresh --seed && php artisan serve\nDecisions: slug binding, eager loading (no N+1), form requests, Arabic validation.\nLimits: no authentication yet (unit 2), fixed seeded author.",
          explanation: {
            ar: "مشروع يُشغّل ويُقيّم في دقائق من أي قارئ.",
            en: "A project any reader runs and evaluates in minutes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المدونة تجمع طبقات الأساسيات في منتج واحد قابل للعرض.",
      "معايير قبول صريحة: أداء وتحقق وروابط وبذرة من الصفر.",
      "المسودة لا تتسرب برابط مباشر، والقائمة بلا `N+1`.",
      "توثيق صادق بالحدود جزء من جودة المشروع المهنية.",
      "بوابة 60% قبل مصادقة و`API` الوحدة الثانية.",
    ],
    takeawaysEn: [
      "The blog gathers foundation layers into one presentable product.",
      "Explicit acceptance criteria: performance, validation, links, seeder from zero.",
      "Drafts never leak by direct link; the list has no N+1.",
      "Honest documentation of limits is part of professional project quality.",
      "The 60% gate before unit two's auth and API.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط صريحة قابلة للفحص لاعتبار المشروع مكتملًا.",
          en: "Explicit checkable conditions for considering the project complete.",
        },
      },
      {
        term: "Unit Gate",
        definition: {
          ar: "بوابة اجتياز وحدة بحد أدنى 60% قبل التقدم.",
          en: "A unit pass gate at a 60% minimum before advancing.",
        },
      },
      {
        term: "Demo Seeder",
        definition: {
          ar: "بذرة تولّد بيانات عرض واقعية من الصفر.",
          en: "A seeder generating realistic demo data from zero.",
        },
      },
      {
        term: "Layered Build",
        definition: {
          ar: "بناء طبقة طبقة مع فحص كل طبقة قبل التالية.",
          en: "Building layer by layer, checking each before the next.",
        },
      },
      {
        term: "Portfolio Project",
        definition: {
          ar: "مشروع موثّق يعرض مهارة وقرارات لصاحب عمل.",
          en: "A documented project showing skill and decisions to an employer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// محاكاة قائمة قبول PHP نقية لمشروع مدونة.\n$checks = [\n    'paginated published list, no N+1' => true,\n    'CRUD with Arabic validation + old input' => true,\n    'slug links generated by name' => true,\n    'drafts hidden from direct links' => true,\n    'seeder rebuilds demo from zero' => true,\n];\n\n$passed = count(array_filter($checks));\nforeach ($checks as $name => $ok) {\n    echo ($ok ? '[x] ' : '[ ] '), $name, PHP_EOL;\n}\nprintf(\"Acceptance: %d/%d (%.0f%%) — unit gate is 60%%\\n\",\n    $passed, count($checks), $passed / count($checks) * 100);",
    quiz: [
      {
        questionAr:
          "مسودة مقال ظهرت لمن خمّن رابط `slug` رغم غيابها عن القائمة. الثغرة والعلاج؟",
        questionEn:
          "A draft post appeared to whoever guessed its slug link despite absence from the list. The hole and cure?",
        optionsAr: [
          "أخفِ الرابط أكثر",
          "غيّر `slug` يوميًا",
          "الربط يجلب أي حالة؛ افحص منشورًا في العرض أو قيّد الربط",
          "عطّل البحث",
        ],
        optionsEn: [
          "Hide the link more",
          "Change slug daily",
          "Binding fetches any status; check published in show or constrain binding",
          "Disable search",
        ],
        answer: 2,
        explanationAr: "غياب القائمة لا يحمي صفحة مباشرة.",
        explanationEn: "Absence from the list does not protect a direct page.",
      },
      {
        questionAr: "قائمة المشروع تعمل بعشرة مقالات وتبطؤ بشدة بألف. أول فحص؟",
        questionEn:
          "The project list works with ten posts and crawls with a thousand. First check?",
        optionsAr: [
          "لون التصميم",
          "إصدار `Blade`",
          "اسم قاعدة البيانات",
          "عدد استعلامات الصفحة بحثًا عن `N+1`",
        ],
        optionsEn: [
          "Design color",
          "Blade version",
          "Database name",
          "Page query count hunting N+1",
        ],
        answer: 3,
        explanationAr:
          "الأداء المتدهور مع الحجم بصمة `N+1` أو غياب ترقيم/فهرس.",
        explanationEn:
          "Performance degrading with size is the fingerprint of N+1 or missing pagination/index.",
      },
      {
        questionAr: "ترتيب بناء مشروع طبقي سليم؟",
        questionEn: "The sound layered project build order?",
        optionsAr: [
          "هجرات ونماذج وبذور، ثم متحكمات وطلبات، ثم قوالب",
          "قوالب ثم تخمين بيانات",
          "كل شيء في ملف واحد ثم تقسيم",
          "نشر أولًا ثم بناء",
        ],
        optionsEn: [
          "Migrations, models, seeders, then controllers and requests, then templates",
          "Templates then guessing data",
          "Everything in one file then split",
          "Deploy first, build later",
        ],
        answer: 0,
        explanationAr: "بيانات حقيقية أولًا تعزل الأخطاء في طبقاتها.",
        explanationEn: "Real data first isolates errors in their layers.",
      },
      {
        questionAr: "ما الذي يجعل مشروع الوحدة معرض أعمال لا تمرينًا؟",
        questionEn:
          "What makes the unit project a portfolio piece, not an exercise?",
        optionsAr: [
          "حجم الشيفرة فقط",
          "معايير قبول مفحوصة وتوثيق تشغيل وقرارات وحدود صادقة",
          "ألوان كثيرة",
          "إخفاء الحدود",
        ],
        optionsEn: [
          "Code size only",
          "Checked acceptance criteria and docs with setup, decisions, honest limits",
          "Many colors",
          "Hiding limits",
        ],
        answer: 1,
        explanationAr: "الإتقان الموثّق الصادق يقنع أصحاب العمل.",
        explanationEn: "Documented honest polish convinces employers.",
      },
    ],
  },
];
