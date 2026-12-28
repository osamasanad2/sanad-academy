import type { CourseLesson } from "@/data/course-types";

export const databaseUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "storage-pages-records-buffer-pool",
    titleAr:
      "التخزين الداخلي (Storage Internals): صفحات (Pages) وسجلات (Records) وذاكرة مؤقتة (Buffer Pool)",
    titleEn: "Storage internals: pages, records, and the buffer pool",
    summaryAr:
      "كيف تعيش الصفوف على القرص فعلًا: صفحات ثابتة الحجم، سجلات متغيرة الطول، ملفات كومة ومرتبة، فهرس الصفحة الداخلي، وذاكرة مؤقتة تقرر ما يبقى في الذاكرة. فهم التخزين يفسر لماذا بعض الاستعلامات سريعة وأخرى تزحف.",
    summaryEn:
      "How rows actually live on disk: fixed-size pages, variable-length records, heap and sorted files, the in-page slot directory, and a buffer pool deciding what stays in memory. Understanding storage explains why some queries fly and others crawl.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/storage-page-layout.html",
    prerequisitesAr: [
      "مخطط العيادة المطبع وفهارس أساسية.",
      "فكرة الذاكرة والقرص وفرق سرعتهما.",
    ],
    prerequisitesEn: [
      "Normalized clinic schema and basic indexes.",
      "Memory versus disk and their speed difference.",
    ],
    objectivesAr: [
      "وصف الصفحة ودليل الخانات وسجل متغير الطول.",
      "مقارنة ملف الكومة والملف المرتب وكلفة عملياتهما.",
      "شرح الذاكرة المؤقتة وسياسات الإخلاء وصفحة متسخة.",
      "تقدير عدد الصفحات لجدول وكلفة مسح كامل.",
      "ربط التخزين بقرارات أنواع البيانات وحجم الصف.",
    ],
    objectivesEn: [
      "Describe a page, slot directory, and variable-length record.",
      "Compare heap and sorted files and operation costs.",
      "Explain buffer pool, eviction policies, and dirty pages.",
      "Estimate page count for a table and full-scan cost.",
      "Connect storage to data-type and row-size decisions.",
    ],
    explanationAr: [
      "وحدة القراءة والكتابة ليست الصف بل الصفحة (Page) عادة 4 أو 8 كيلوبايت: تطلب صفًا واحدًا فيقرأ النظام صفحته كاملة إلى الذاكرة. داخل الصفحة دليل خانات (Slot Directory) يشير لمواضع السجلات، فيتحرك السجل داخل الصفحة دون كسر إشارات الفهارس إليه برقم الخانة.",
      "السجل (Record) يخزن حقوله بترويسة صغيرة وخريطة فراغ (Null Bitmap) للأعمدة الفارغة، والنصوص الطويلة قد تفيض لصفحات خارجية. صف ضخم بأعمدة نصية كثيرة يعني صفوفًا أقل في الصفحة ومسحًا أبطأ، ولهذا حجم الصف قرار أداء لا ذوق.",
      "تنظيم الملفات: الكومة (Heap) إدخال سريع في أي مكان وبحث بمسح كامل، والمرتب (Sorted) بحث ثنائي سريع وإدخال مكلف لإعادة الترتيب، والفهرس يجمع أفضل العالمين غالبًا. أغلب الجداول كومات تعلوها فهارس تختار الصفحات المطلوبة فقط.",
      "الذاكرة المؤقتة (Buffer Pool) منطقة ذاكرة تحتفظ بالصفحات الساخنة، وسياسة إخلاء (Eviction) كالأقل استخدامًا حديثًا تقرر من يخرج عند الامتلاء. الصفحة المعدلة في الذاكرة متسخة (Dirty) يجب كتابتها قبل إخلائها أو عند نقطة حفظ، وربطها بسجل الاسترجاع يضمن عدم ضياع الالتزام.",
    ],
    explanationEn: [
      "The unit of reading and writing is not the row but the page, typically 4 or 8 kilobytes: request one row and the system reads its whole page into memory. Inside the page a slot directory points to record positions, so a record can move within the page without breaking index references by slot number.",
      "A record stores fields with a small header and a null bitmap for empty columns; long texts may overflow to external pages. A fat row with many text columns means fewer rows per page and slower scans, so row size is a performance decision, not taste.",
      "File organization: a heap inserts fast anywhere but searches by full scan; a sorted file searches by binary search but inserts expensively to maintain order; an index often combines the best of both. Most tables are heaps topped with indexes selecting only needed pages.",
      "The buffer pool is memory holding hot pages; an eviction policy like least-recently-used decides who leaves when full. A page modified in memory is dirty and must be written before eviction or at checkpoint, tied to the recovery log so commits are never lost.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح صفحة واحدة",
          en: "Anatomy of one page",
        },
        paragraphs: {
          ar: [
            "ترويسة صفحة، دليل خانات ينمو من الأمام، سجلات تنمو من الخلف، وفراغ في الوسط. امتلاء الوسط يعني صفحة جديدة وانقسامًا محتملًا في الفهارس الشجرية.",
            "حذف صف يترك فراغًا قابلًا لإعادة الاستخدام لا انكماشًا فوريًا للملف؛ لهذا جداول كثيرة الحذف والتحديث تنتفخ وتحتاج صيانة دورية كـVACUUM.",
          ],
          en: [
            "Page header, slot directory growing from the front, records growing from the back, free space in the middle. When the middle fills, a new page and possible B-tree split follow.",
            "Deleting a row leaves reusable space, not instant file shrinkage; hence delete- and update-heavy tables bloat and need periodic maintenance like VACUUM.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Page 8KB: [header][slot1 slot2 slot3 ... free space ... record3 record2 record1]\nRow reference = (page_id, slot_no)  e.g. (42, 3)",
          explanation: {
            ar: "صفحة بدليل خانات وسجلات تنمو من الطرفين.",
            en: "A page with slot directory and records growing from both ends.",
          },
          expectedOutput:
            "Indexes point to (page, slot), stable under in-page moves.",
        },
        table: {
          title: {
            ar: "قرار: تنظيم ملف لأي نمط؟",
            en: "Decision: file organization for which pattern?",
          },
          headers: {
            ar: ["النمط", "التنظيم", "السبب"],
            en: ["Pattern", "Organization", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "إدخال كثيف وبحث بمفتاح",
                "كومة + فهرس",
                "إدخال رخيص وبحث موجه",
              ],
              cellsEn: [
                "Heavy insert, key lookup",
                "Heap + index",
                "Cheap insert, directed search",
              ],
            },
            {
              cellsAr: [
                "قراءة مرتبة دائمًا بنطاق",
                "مرتب أو فهرس عنقودي",
                "النطاق صفحات متجاورة",
              ],
              cellsEn: [
                "Always ordered range reads",
                "Sorted or clustered index",
                "Range is adjacent pages",
              ],
            },
            {
              cellsAr: [
                "سجل نشاط إلحاقي فقط",
                "كومة إلحاقية",
                "لا بحث عشوائي ولا تحديث",
              ],
              cellsEn: [
                "Append-only activity log",
                "Append heap",
                "No random search or update",
              ],
            },
            {
              cellsAr: [
                "جدول صغير يُقرأ كاملًا",
                "كومة بلا فهرس",
                "المسح أرخص من الفهرس",
              ],
              cellsEn: [
                "Small table read whole",
                "Heap, no index",
                "Scan beats index",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القرص يقرأ صفحات لا صفوفًا",
            en: "Note: disk reads pages, not rows",
          },
          body: {
            ar: "استعلام يلمس صفًا في كل صفحة أبطأ بكثير من استعلام يلمس صفوفًا متجاورة في صفحات قليلة.",
            en: "A query touching one row per page is far slower than one touching adjacent rows in few pages.",
          },
        },
      },
      {
        title: {
          ar: "الذاكرة المؤقتة والصفحات الساخنة",
          en: "Buffer pool and hot pages",
        },
        paragraphs: {
          ar: [
            "جدول تخصصات صغير ومواعيد اليوم صفحات ساخنة تبقى في الذاكرة فتُقرأ بسرعة الذاكرة، بينما أرشيف سنوات يأتي من القرص. نسبة إصابة الذاكرة (Cache Hit Ratio) مؤشر صحة أول لأي قاعدة مشغولة.",
            "مسح تقرير ضخم قد يطرد الصفحات الساخنة من الذاكرة فيبطئ العمليات اليومية بعده؛ عزل التقارير الثقيلة أو تحديد ذاكرتها قرار تشغيلي معروف.",
          ],
          en: [
            "The small specialties table and today's appointments are hot pages staying in memory at memory speed, while years of archive come from disk. Cache hit ratio is a first health indicator for any busy database.",
            "A huge report scan can evict hot pages, slowing daily operations afterward; isolating heavy reports or capping their memory is a known operational decision.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- PostgreSQL: how much of this table is cached?\nSELECT relname, heap_blks_read, heap_blks_hit,\n       round(100.0 * heap_blks_hit / nullif(heap_blks_hit + heap_blks_read,0), 1) AS hit_pct\nFROM pg_statio_user_tables WHERE relname = 'appointments';",
          explanation: {
            ar: "نسبة إصابة ذاكرة جدول المواعيد من إحصائيات المحرك.",
            en: "Appointments cache hit ratio from engine statistics.",
          },
          expectedOutput: "High hit percentage means hot pages live in memory.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب نسبة الإصابة قبل شراء عتاد",
            en: "Tip: watch hit ratio before buying hardware",
          },
          body: {
            ar: "ذاكرة أكبر لصفحات ساخنة أرخص أثرًا من معالج أسرع لمسح قرصي دائم.",
            en: "More memory for hot pages beats a faster CPU for perpetual disk scanning.",
          },
        },
      },
      {
        title: {
          ar: "حجم الصف وأنواع البيانات",
          en: "Row size and data types",
        },
        paragraphs: {
          ar: [
            "رقم صحيح صغير بدل نص، وتاريخ حقيقي بدل سلسلة، ومعرف قصير بدل نص طويل مكرر في كل فهرس: قرارات تخزين تتراكم في كل صفحة وفهرس ونسخة احتياطية.",
            "أعمدة نصية ضخمة نادرًا ما تُقرأ مع الصف تثقل كل مسح؛ فصلها في جدول جانبي أو تخزين خارجي يبقي الصفوف الساخنة نحيفة.",
          ],
          en: [
            "A small integer instead of text, a real date instead of a string, a short ID instead of a long text repeated in every index: storage decisions compounding in every page, index, and backup.",
            "Huge text columns rarely read with the row burden every scan; separating them into a side table or external storage keeps hot rows slim.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Slim hot row: keys and small fields; bulky notes elsewhere\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nCREATE TABLE appointment_notes (\n  appointment_id INTEGER PRIMARY KEY, note TEXT NOT NULL);",
          explanation: {
            ar: "صف موعد نحيف وملاحظات ضخمة في جدول جانبي.",
            en: "Slim appointment row, bulky notes in a side table.",
          },
          expectedOutput: "Scans of appointments stay page-efficient.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الانتفاخ الصامت",
            en: "Warning: silent bloat",
          },
          body: {
            ar: "تحديثات وحذف كثيفان يتركان صفحات نصف فارغة فيبطأ كل شيء تدريجيًا؛ راقب الحجم وصن دوريًا.",
            en: "Heavy updates and deletes leave half-empty pages slowing everything gradually; monitor size and maintain periodically.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعمدة نصية عملاقة في جدول ساخن",
          en: "Mistake: giant text columns in a hot table",
        },
        body: {
          ar: "ملاحظات طويلة مع كل موعد تنفخ الصفحات وتبطئ مسح المواعيد اليومي؛ افصلها.",
          en: "Long notes with every appointment bloat pages and slow daily scans; separate them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل الانتفاخ بعد حذف جماعي",
          en: "Mistake: ignoring bloat after mass delete",
        },
        body: {
          ar: "الملف لا ينكمش وحده؛ صفحات فارغة تُمسح في كل استعلام حتى الصيانة.",
          en: "The file does not shrink itself; empty pages are scanned by every query until maintenance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير ضخم يطرد الصفحات الساخنة",
          en: "Mistake: huge report evicting hot pages",
        },
        body: {
          ar: "مسح أرشيف في ذروة العمل يبطئ الحجوزات بعده؛ جدوِله أو اعزله.",
          en: "Scanning archive at peak slows bookings afterward; schedule or isolate it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قدّر صفحات جدول",
          en: "Exercise: estimate table pages",
        },
        prompt: {
          ar: "جدول مواعيد مليون صف، متوسط الصف 100 بايت، الصفحة 8 كيلوبايت قابلة للاستخدام 8,000 بايت تقريبًا. كم صفًا في الصفحة وكم صفحة وكلفة مسح كامل بالصفحات؟",
          en: "Appointments table of one million rows, average row 100 bytes, page 8KB with about 8,000 usable bytes. Rows per page, page count, and full-scan cost in pages?",
        },
        requirements: {
          ar: ["إظهار الحساب لا النتيجة فقط."],
          en: ["Show the calculation, not just the result."],
        },
        hint: {
          ar: "اقسم القابل للاستخدام على حجم الصف.",
          en: "Divide usable bytes by row size.",
        },
        solution: {
          language: "text",
          code: "Rows per page = 8000 / 100 = 80\nPages = 1,000,000 / 80 = 12,500 pages\nFull scan reads 12,500 pages; an index lookup reads a handful.",
          explanation: {
            ar: "المسح الكامل كلفته صفحات الجدول كلها.",
            en: "Full scan costs every page of the table.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص بطء بعد حذف جماعي",
          en: "Exercise: diagnose slowness after mass delete",
        },
        prompt: {
          ar: "حذفت نصف صفوف جدول أرشيف فلم يتسارع المسح ولم ينقص حجم الملف. اشرح واقترح علاجًا آمنًا.",
          en: "You deleted half an archive table's rows yet scans did not speed up and file size did not drop. Explain and propose a safe remedy.",
        },
        requirements: {
          ar: ["ذكر الفراغ داخل الصفحات والصيانة."],
          en: ["Mention in-page free space and maintenance."],
        },
        hint: {
          ar: "الحذف يترك خانات فارغة لا صفحات محذوفة.",
          en: "Delete leaves empty slots, not removed pages.",
        },
        solution: {
          language: "text",
          code: "Deleted rows leave free space inside pages; scans still read every page.\nRemedy: VACUUM / rebuild during a quiet window, then monitor bloat;\nconsider partitioning archive by month for cheap drops.",
          explanation: {
            ar: "صيانة مجدولة وتقسيم أرشيفي يمنعان التكرار.",
            en: "Scheduled maintenance and archive partitioning prevent recurrence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصفحة وحدة القراءة؛ تجاور الصفوف المطلوبة سرعة.",
      "دليل الخانات يثبّت إشارات الفهارس داخل الصفحة.",
      "الكومة للإدخال والفهرس للبحث الموجه غالبًا.",
      "الذاكرة المؤقتة تحتفظ بالساخن وتطرد البارد بسياسة.",
      "حجم الصف والانتفاخ قرارا أداء يتراكمان.",
    ],
    takeawaysEn: [
      "The page is the read unit; adjacency of needed rows is speed.",
      "The slot directory stabilizes index references within a page.",
      "Heap for insertion, index for directed search, usually.",
      "The buffer pool keeps hot pages and evicts cold by policy.",
      "Row size and bloat are compounding performance decisions.",
    ],
    glossary: [
      {
        term: "Page",
        definition: {
          ar: "صفحة: وحدة قراءة وكتابة ثابتة الحجم.",
          en: "Fixed-size read/write unit.",
        },
      },
      {
        term: "Heap file",
        definition: {
          ar: "ملف كومة: إدخال في أي مكان بلا ترتيب.",
          en: "Insert anywhere, no order.",
        },
      },
      {
        term: "Buffer pool",
        definition: {
          ar: "ذاكرة مؤقتة للصفحات الساخنة.",
          en: "Memory cache for hot pages.",
        },
      },
      {
        term: "Dirty page",
        definition: {
          ar: "صفحة متسخة معدلة في الذاكرة لم تُكتب بعد.",
          en: "Page modified in memory, not yet written.",
        },
      },
      {
        term: "Bloat",
        definition: {
          ar: "انتفاخ: صفحات نصف فارغة من حذف وتحديث.",
          en: "Half-empty pages from deletes and updates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: slim appointment rows\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nINSERT INTO appointments VALUES (501,1,7,'2027-01-10 09:00','confirmed');\nSELECT COUNT(*) AS appointments FROM appointments;",
    quiz: [
      {
        questionAr: "تطلب صفًا واحدًا فيقرأ النظام 8 كيلوبايت. لماذا؟",
        questionEn: "You request one row and the system reads 8KB. Why?",
        optionsAr: [
          "الصف ضخم دائمًا",
          "الفهرس معطل",
          "الشبكة بطيئة",
          "الصفحة وحدة القراءة والكتابة",
        ],
        optionsEn: [
          "Rows are always huge",
          "Index is broken",
          "Network is slow",
          "The page is the read/write unit",
        ],
        answer: 3,
        explanationAr: "التخزين يتعامل بصفحات ثابتة الحجم لا بصفوف منفردة.",
        explanationEn:
          "Storage deals in fixed-size pages, not individual rows.",
      },
      {
        questionAr: "حذفت نصف الصفوف فبقي حجم الملف والمسح بطيئًا. السبب؟",
        questionEn:
          "Deleted half the rows; file size and slow scan remain. Cause?",
        optionsAr: [
          "فراغ داخل الصفحات وانتفاخ يحتاج صيانة",
          "الفهرس حذف الصفوف",
          "الذاكرة ممتلئة دائمًا",
          "الصفوف عادت",
        ],
        optionsEn: [
          "In-page free space and bloat needing maintenance",
          "Index deleted rows",
          "Memory always full",
          "Rows came back",
        ],
        answer: 0,
        explanationAr: "الحذف يحرر خانات لا صفحات؛ الصيانة تعيد التنظيم.",
        explanationEn:
          "Delete frees slots, not pages; maintenance reorganizes.",
      },
      {
        questionAr: "جدول تخصصات صغير يُقرأ بسرعة ذاكرة دائمًا. تفسيره؟",
        questionEn:
          "Small specialties table always reads at memory speed. Explanation?",
        optionsAr: [
          "لا صفحات له",
          "صفحاته ساخنة مقيمة في الذاكرة المؤقتة",
          "مضغوط دائمًا",
          "بلا فهرس فأسرع",
        ],
        optionsEn: [
          "It has no pages",
          "Its pages are hot, resident in the buffer pool",
          "Always compressed",
          "No index, so faster",
        ],
        answer: 1,
        explanationAr: "الصفحات كثيرة الاستخدام تبقى في الذاكرة المؤقتة.",
        explanationEn: "Frequently used pages stay in the buffer pool.",
      },
      {
        questionAr: "ملاحظات نصية ضخمة مع كل موعد تبطئ مسح المواعيد. العلاج؟",
        questionEn:
          "Huge text notes with every appointment slow appointment scans. Cure?",
        optionsAr: [
          "فهرس على النص الضخم",
          "حذف الملاحظات",
          "فصلها في جدول جانبي وإبقاء الصف الساخن نحيفًا",
          "تكبير الصفحة يدويًا",
        ],
        optionsEn: [
          "Index the huge text",
          "Delete notes",
          "Separate into a side table, keep hot row slim",
          "Manually enlarge pages",
        ],
        answer: 2,
        explanationAr: "صفوف أقل في الصفحة تعني صفحات أكثر لكل مسح.",
        explanationEn: "Fewer rows per page means more pages per scan.",
      },
    ],
  },
  {
    slug: "indexing-btree-hash-composite",
    titleAr:
      "الفهارس (Indexes): شجرة B+ (B+ Tree) والتجزئة (Hash) والمركبة (Composite) وكلفة الكتابة",
    titleEn: "Indexes: B+ trees, hash, composite indexes, and write cost",
    summaryAr:
      "الفهرس خريطة من قيمة إلى موضع صف: شجرة B+ للمدى والترتيب، تجزئة للمساواة، مركب بترتيب أعمدة حاسم، جزئي ومغطٍّ. وكل فهرس ضريبة على الكتابة والتخزين، فلا فهرس بلا سؤال يبرره وقياس يثبته.",
    summaryEn:
      "An index maps value to row location: B+ tree for ranges and order, hash for equality, composite with decisive column order, partial and covering. Every index taxes writes and storage, so no index without a justifying question and proving measurement.",
    duration: "70 دقيقة",
    source: "https://www.postgresql.org/docs/current/indexes.html",
    prerequisitesAr: [
      "الصفحات والكومة والذاكرة المؤقتة.",
      "استعلامات WHERE وORDER BY.",
    ],
    prerequisitesEn: [
      "Pages, heap, and buffer pool.",
      "WHERE and ORDER BY queries.",
    ],
    objectivesAr: [
      "شرح شجرة B+ ولماذا تناسب القرص والمدى.",
      "مقارنة فهرس التجزئة والشجرة بحسب السؤال.",
      "تصميم فهرس مركب بترتيب أعمدة صحيح.",
      "استخدام فهرس جزئي ومغطٍّ بوعي.",
      "حساب كلفة الفهرس على الكتابة والتخزين والصيانة.",
    ],
    objectivesEn: [
      "Explain B+ trees and why they suit disk and ranges.",
      "Compare hash and tree indexes by question.",
      "Design a composite index with correct column order.",
      "Use partial and covering indexes deliberately.",
      "Account index cost on writes, storage, and maintenance.",
    ],
    explanationAr: [
      "الفهرس (Index) بنية إضافية مرتبة تربط قيمة عمود بمواضع الصفوف، كفهرس كتاب يوجهك لصفحة بدل قراءة الكتاب كله. شجرة B+ (B+ Tree) عقدها صفحات، وعمقها صغير جدًا حتى لملايين الصفوف، وأوراقها مرتبطة متسلسلة فتخدم المساواة والمدى والترتيب والبحث بالبادئة.",
      "فهرس التجزئة (Hash Index) يحسب بصمة القيمة فيصل بمساواة مباشرة، لكنه أعمى عن المدى والترتيب: لا ينفع «مواعيد هذا الأسبوع مرتبة». اختر البنية بحسب شكل السؤال لا بحسب اسم أسرع.",
      "الفهرس المركب (Composite Index) على (doctor_id, starts_at) مرتب بالطبيب أولًا ثم الوقت، فيخدم «مواعيد طبيب في مدى» بامتياز ولا يخدم «كل مواعيد يوم» وحده بكفاءة. ترتيب الأعمدة هو التصميم، وقاعدة البادئة اليسرى (Leftmost Prefix) تحكم ما يستفيد.",
      "كل فهرس ضريبة: إدخال وتحديث وحذف أبطأ، تخزين إضافي، وصيانة وانتفاخ. فهرس جزئي (Partial) على المواعيد المؤكدة فقط أصغر وأسرع، ومغطٍّ (Covering) يحمل أعمدة إضافية فيجيب من الفهرس وحده. أضف بقياس قبل وبعد، واحذف الفهارس الميتة دوريًا.",
    ],
    explanationEn: [
      "An index is an extra ordered structure mapping a column value to row locations, like a book index pointing to a page instead of reading the whole book. A B+ tree's nodes are pages, its depth tiny even for millions of rows, and its leaves are linked in sequence, serving equality, ranges, ordering, and prefix search.",
      "A hash index fingerprints the value for direct equality lookup but is blind to ranges and order: useless for 'this week's appointments sorted'. Choose structure by question shape, not by a faster-sounding name.",
      "A composite index on (doctor_id, starts_at) sorts by doctor first then time, serving 'a doctor's appointments in a range' excellently and 'all appointments on a day' alone poorly. Column order is the design, and the leftmost-prefix rule governs what benefits.",
      "Every index is a tax: slower insert, update, delete, extra storage, maintenance and bloat. A partial index on confirmed appointments only is smaller and faster; a covering index carries extra columns answering from the index alone. Add with before/after measurement, and drop dead indexes periodically.",
    ],
    sections: [
      {
        title: {
          ar: "شجرة B+ على مواعيد طبيب",
          en: "B+ tree over a doctor's appointments",
        },
        paragraphs: {
          ar: [
            "جذر يوجّه بمفاتيح فاصلة إلى أوراق مرتبة بالطبيب والوقت، وعمق ثلاث صفحات يكفي ملايين المواعيد. بحث مدى يهبط لبدايته ثم يمشي الأوراق متسلسلة.",
            "إدخال في ورقة ممتلئة يقسمها ويصعّد مفتاحًا فاصلا، فتبقى الشجرة متوازنة وعمقها ثابتًا تقريبًا مع النمو.",
          ],
          en: [
            "A root routes by separator keys to leaves ordered by doctor and time; depth three pages suffices for millions of appointments. A range search descends to its start then walks leaves sequentially.",
            "Inserting into a full leaf splits it and promotes a separator key, keeping the tree balanced and depth nearly constant as it grows.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE INDEX idx_appointments_doctor_time\n  ON appointments (doctor_id, starts_at);\nSELECT id, starts_at, status FROM appointments\nWHERE doctor_id = 7\n  AND starts_at >= '2027-01-10' AND starts_at < '2027-01-17'\nORDER BY starts_at;",
          explanation: {
            ar: "فهرس مركب يخدم مساواة طبيب ومدى وقت وترتيبًا معًا.",
            en: "Composite index serving doctor equality, time range, and order together.",
          },
          expectedOutput: "Only the doctor's week, already sorted.",
        },
        table: {
          title: {
            ar: "قرار: أي فهرس لأي سؤال؟",
            en: "Decision: which index for which question?",
          },
          headers: {
            ar: ["السؤال", "الفهرس", "لماذا"],
            en: ["Question", "Index", "Why"],
          },
          rows: [
            {
              cellsAr: ["مساواة ومدى وترتيب", "B+ مركب", "أوراق مرتبة متسلسلة"],
              cellsEn: [
                "Equality, range, order",
                "Composite B+",
                "Ordered linked leaves",
              ],
            },
            {
              cellsAr: ["مساواة فقط بمفتاح ضخم", "تجزئة", "وصول مباشر بالبصمة"],
              cellsEn: [
                "Equality only, huge key",
                "Hash",
                "Direct fingerprint access",
              ],
            },
            {
              cellsAr: ["حالة نادرة مهمة", "جزئي", "صغير وساخن دائمًا"],
              cellsEn: [
                "Rare important status",
                "Partial",
                "Small and always hot",
              ],
            },
            {
              cellsAr: ["أعمدة قليلة تُقرأ معًا", "مغطٍّ", "جواب من الفهرس وحده"],
              cellsEn: [
                "Few columns read together",
                "Covering",
                "Answer from index alone",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المساواة قبل المدى في المركب",
            en: "Tip: equality before range in composites",
          },
          body: {
            ar: "أعمدة المساواة أولًا ثم عمود المدى والترتيب أخيرًا؛ عكسها يهدر قوة الفهرس.",
            en: "Equality columns first, then range and order last; reversing wastes index power.",
          },
        },
      },
      {
        title: {
          ar: "كلفة الفهرس الخفية",
          en: "The hidden cost of indexes",
        },
        paragraphs: {
          ar: [
            "جدول بعشرة فهارس يكتب كل صف عشر مرات في بنى مختلفة؛ إدخال جماعي يزحف وذاكرة تتشتت. فهارس مكررة ببادئات مشتركة وفهارس لا يستخدمها أحد دين صامت.",
            "راقب استخدام الفهارس بإحصائيات المحرك، واحذف الميت منها في نافذة صيانة، وقس أثر كل فهرس جديد على أهم استعلام وكتابة معًا.",
          ],
          en: [
            "A table with ten indexes writes each row ten times into different structures; bulk insert crawls and memory scatters. Duplicate indexes sharing prefixes and indexes nobody uses are silent debt.",
            "Monitor index usage via engine statistics, drop dead ones in a maintenance window, and measure each new index's effect on the key query and writes together.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- PostgreSQL: indexes never used since statistics reset\nSELECT relname, indexrelname, idx_scan\nFROM pg_stat_user_indexes\nWHERE idx_scan = 0 AND relname = 'appointments';",
          explanation: {
            ar: "فهارس صفرية الاستخدام مرشحة حذف بعد تحقق.",
            en: "Zero-use indexes are drop candidates after verification.",
          },
          expectedOutput: "Dead indexes tax writes for nothing.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فهرس لكل عمود ليس تصميمًا",
            en: "Warning: an index per column is not a design",
          },
          body: {
            ar: "الفهارس تتبع أسئلة حقيقية مقاسة؛ فهرس احتياطي لكل عمود يبطئ الكتابة ويضخم النسخ.",
            en: "Indexes follow real measured questions; a just-in-case index per column slows writes and bloats backups.",
          },
        },
      },
      {
        title: {
          ar: "جزئي ومغطٍّ: دقة جراحية",
          en: "Partial and covering: surgical precision",
        },
        paragraphs: {
          ar: [
            "مواعيد معلقة قليلة وسط ملايين مؤكدة: فهرس جزئي بشرط status='pending' صغير يبقى ساخنًا ويجيب قائمة الانتظار فورًا. شرط الفهرس يجب أن يطابق شرط الاستعلام ليُستخدم.",
            "فهرس مغطٍّ يضم status عمودًا إضافيًا فيجيب استعلام الطبيب والوقت والحالة دون لمس جدول المواعيد، مقابل حجم أكبر قليلًا.",
          ],
          en: [
            "Few pending appointments among millions confirmed: a partial index WHERE status='pending' stays small and hot, answering the waitlist instantly. The index predicate must match the query predicate to be used.",
            "A covering index including status answers doctor-time-status queries without touching the appointments table, at slightly larger size.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE INDEX idx_appointments_pending\n  ON appointments (starts_at) WHERE status = 'pending';\nCREATE INDEX idx_appointments_doctor_time_status\n  ON appointments (doctor_id, starts_at) INCLUDE (status);",
          explanation: {
            ar: "جزئي للمعلقة ومغطٍّ لحالة الموعد مع طبيبه ووقته.",
            en: "Partial for pending, covering for status with doctor and time.",
          },
          expectedOutput: "Waitlist and doctor schedule answered from indexes.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الفهرس الفريد قيد أيضًا",
            en: "Note: a unique index is also a constraint",
          },
          body: {
            ar: "فهرس فريد على (doctor_id, starts_at) يمنع حجزين للطبيب في الوقت نفسه بنيويًا، لا مجرد سرعة.",
            en: "A unique index on (doctor_id, starts_at) structurally prevents double-booking a doctor, not merely speed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب أعمدة مركب معكوس",
          en: "Mistake: reversed composite column order",
        },
        body: {
          ar: "فهرس (starts_at, doctor_id) لا يخدم مواعيد طبيب عبر كل الأوقات بكفاءة البادئة اليسرى.",
          en: "Index (starts_at, doctor_id) does not serve a doctor's appointments across all times with leftmost-prefix efficiency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دالة على عمود مفهرس",
          en: "Mistake: function on indexed column",
        },
        body: {
          ar: "WHERE DATE(starts_at)='...' يعمي فهرس starts_at؛ اكتب مدى وقت صريحًا بدلًا منه.",
          en: "WHERE DATE(starts_at)='...' blinds the starts_at index; write an explicit time range instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهارس ميتة متراكمة",
          en: "Mistake: accumulated dead indexes",
        },
        body: {
          ar: "كل فهرس منسي ضريبة كتابة يومية؛ راجع الاستخدام واحذف بثقة موثقة.",
          en: "Every forgotten index is a daily write tax; review usage and drop with documented confidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم فهرس قائمة انتظار",
          en: "Exercise: design a waitlist index",
        },
        prompt: {
          ar: "استعلام متكرر: مواعيد معلقة لتخصص معين مرتبة بوقت الطلب. صمم فهرسًا وبرر نوعه وترتيب أعمدته.",
          en: "Frequent query: pending appointments for a specialty ordered by request time. Design an index justifying type and column order.",
        },
        requirements: {
          ar: ["ذكر شرط جزئي أو سبب رفضه."],
          en: ["Mention partial predicate or why reject it."],
        },
        hint: {
          ar: "مساواة تخصص وحالة ثم ترتيب وقت.",
          en: "Specialty and status equality, then time order.",
        },
        solution: {
          language: "sql",
          code: "CREATE INDEX idx_waitlist ON appointments (specialty_id, requested_at)\nWHERE status = 'pending';\n-- equality specialty first, order by requested_at from leaves,\n-- partial keeps only the small pending subset hot.",
          explanation: {
            ar: "مركب جزئي يطابق شكل الاستعلام تمامًا.",
            en: "Partial composite matching the query shape exactly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح استعلامًا يعمي الفهرس",
          en: "Exercise: fix an index-blinding query",
        },
        prompt: {
          ar: "أعد كتابة WHERE DATE(starts_at) = '2027-01-10' بصيغة تستفيد فهرس starts_at، واشرح الفرق.",
          en: "Rewrite WHERE DATE(starts_at) = '2027-01-10' to benefit a starts_at index, and explain the difference.",
        },
        requirements: {
          ar: ["مدى نصف مفتوح بحدين."],
          en: ["Half-open range with two bounds."],
        },
        hint: {
          ar: "من بداية اليوم إلى بداية الغد.",
          en: "From day start to next day start.",
        },
        solution: {
          language: "sql",
          code: "WHERE starts_at >= '2027-01-10' AND starts_at < '2027-01-11'\n-- Raw column compared to constants: B+ range scan applies.\n-- DATE() wraps the column, so the index order no longer matches.",
          explanation: {
            ar: "عمود خام يقارن بثوابت فيعمل مسح المدى.",
            en: "Raw column versus constants enables range scan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شجرة B+ للمساواة والمدى والترتيب بعمق صغير ثابت.",
      "التجزئة مساواة فقط وأعمى عن المدى.",
      "ترتيب أعمدة المركب هو التصميم وقاعدة البادئة اليسرى تحكم.",
      "جزئي ومغطٍّ دقة جراحية لحالات محددة.",
      "كل فهرس ضريبة كتابة وتخزين تبررها أسئلة مقاسة.",
    ],
    takeawaysEn: [
      "B+ tree for equality, range, and order at small constant depth.",
      "Hash is equality-only and range-blind.",
      "Composite column order is the design; leftmost prefix governs.",
      "Partial and covering are surgical precision for specific cases.",
      "Every index taxes writes and storage, justified by measured questions.",
    ],
    glossary: [
      {
        term: "B+ tree",
        definition: {
          ar: "شجرة B+: فهرس مرتب بأوراق متسلسلة للمدى.",
          en: "Ordered index with linked leaves for ranges.",
        },
      },
      {
        term: "Hash index",
        definition: {
          ar: "فهرس تجزئة للمساواة المباشرة فقط.",
          en: "Index for direct equality only.",
        },
      },
      {
        term: "Composite index",
        definition: {
          ar: "فهرس مركب على أعمدة مرتبة الترتيب حاسم.",
          en: "Multi-column index where order is decisive.",
        },
      },
      {
        term: "Partial index",
        definition: {
          ar: "فهرس جزئي على صفوف بشرط فقط.",
          en: "Index over rows matching a predicate only.",
        },
      },
      {
        term: "Covering index",
        definition: {
          ar: "فهرس مغطٍّ يجيب دون لمس الجدول.",
          en: "Index answering without touching the table.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: composite index\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nCREATE INDEX idx_appointments_doctor_time ON appointments (doctor_id, starts_at);\nINSERT INTO appointments VALUES (501,1,7,'2027-01-10 09:00','confirmed');\nSELECT id, starts_at FROM appointments\nWHERE doctor_id=7 AND starts_at>='2027-01-10' ORDER BY starts_at;",
    quiz: [
      {
        questionAr: "مواعيد طبيب في أسبوع مرتبة بالوقت. الفهرس الأنسب؟",
        questionEn:
          "A doctor's appointments in a week ordered by time. Best index?",
        optionsAr: [
          "مركب B+ على (doctor_id, starts_at)",
          "تجزئة على starts_at",
          "فهرس على status فقط",
          "لا فهرس",
        ],
        optionsEn: [
          "Composite B+ on (doctor_id, starts_at)",
          "Hash on starts_at",
          "Index on status only",
          "No index",
        ],
        answer: 0,
        explanationAr: "مساواة ثم مدى وترتيب هو ملعب المركب الشجري.",
        explanationEn:
          "Equality then range and order is composite tree territory.",
      },
      {
        questionAr:
          "WHERE DATE(starts_at)='2027-01-10' بطيء رغم فهرس starts_at. العلاج؟",
        questionEn:
          "WHERE DATE(starts_at)='2027-01-10' is slow despite starts_at index. Cure?",
        optionsAr: [
          "فهرس ثانٍ على DATE",
          "مدى وقت صريح بعمود خام",
          "حذف الفهرس",
          "ORDER BY إضافي",
        ],
        optionsEn: [
          "Second index on DATE",
          "Explicit time range on raw column",
          "Drop the index",
          "Extra ORDER BY",
        ],
        answer: 1,
        explanationAr: "الدالة على العمود تعمي ترتيب الفهرس؛ المدى يستعيده.",
        explanationEn:
          "Function on column blinds index order; range restores it.",
      },
      {
        questionAr:
          "مواعيد معلقة قليلة وسط ملايين. فهرس قائمة الانتظار الأمثل؟",
        questionEn: "Few pending among millions. Optimal waitlist index?",
        optionsAr: [
          "كامل على كل الصفوف",
          "تجزئة على الاسم",
          "جزئي بشرط الحالة المعلقة",
          "لا فهرس أبدًا",
        ],
        optionsEn: [
          "Full over all rows",
          "Hash on name",
          "Partial with pending-status predicate",
          "Never an index",
        ],
        answer: 2,
        explanationAr: "الجزئي صغير ساخن يطابق الاستعلام تمامًا.",
        explanationEn: "Partial is small, hot, and matches the query exactly.",
      },
      {
        questionAr: "إدخال جماعي صار بطيئًا بعد إضافة فهارس كثيرة. التفسير؟",
        questionEn:
          "Bulk insert slowed after adding many indexes. Explanation?",
        optionsAr: [
          "القرص امتلأ حتمًا",
          "الفهارس تبطئ القراءة فقط",
          "الذاكرة ترفض الفهارس",
          "كل فهرس يُحدّث مع كل صف ضريبة كتابة",
        ],
        optionsEn: [
          "Disk surely full",
          "Indexes slow only reads",
          "Memory rejects indexes",
          "Every index updates per row: a write tax",
        ],
        answer: 3,
        explanationAr: "الفهرس بنية إضافية تُصان عند كل كتابة.",
        explanationEn:
          "An index is an extra structure maintained on every write.",
      },
    ],
  },
  {
    slug: "query-processing-optimization",
    titleAr:
      "معالجة الاستعلام وتحسينه (Query Processing & Optimization): خطط وإحصائيات وخوارزميات ربط (Join Algorithms)",
    titleEn:
      "Query processing and optimization: plans, statistics, and join algorithms",
    summaryAr:
      "من نص SQL إلى خطة تنفيذ: تحليل وإعادة كتابة وتقدير كلفة بإحصائيات واختيار خوارزميات ربط ومسح. قراءة EXPLAIN بوعي، وتشخيص خطة سيئة: تقدير صفوف خاطئ، مسح كامل، ربط غير مناسب، وفرز غالٍ.",
    summaryEn:
      "From SQL text to execution plan: parsing, rewriting, cost estimation with statistics, and choosing join and scan algorithms. Reading EXPLAIN deliberately and diagnosing a bad plan: wrong row estimates, full scans, unsuitable joins, expensive sorts.",
    duration: "70 دقيقة",
    source: "https://www.postgresql.org/docs/current/using-explain.html",
    prerequisitesAr: [
      "الفهارس الشجرية والمركبة وكلفتها.",
      "الجبر العلائقي وقوانين إعادة الكتابة.",
    ],
    prerequisitesEn: [
      "Tree and composite indexes and their cost.",
      "Relational algebra and rewrite laws.",
    ],
    objectivesAr: [
      "تتبع مراحل معالجة الاستعلام من النص إلى التنفيذ.",
      "قراءة خطة EXPLAIN وكلفة وصفوف مقدرة وفعلية.",
      "مقارنة ربط الحلقة المتداخلة والتجزئة والدمج.",
      "تشخيص تقدير إحصائيات خاطئ وعلاجه.",
      "إعادة كتابة استعلام لخطة أفضل بقياس.",
    ],
    objectivesEn: [
      "Trace query processing stages from text to execution.",
      "Read an EXPLAIN plan with cost and estimated versus actual rows.",
      "Compare nested-loop, hash, and merge joins.",
      "Diagnose wrong statistics estimates and their cure.",
      "Rewrite a query for a better plan, measured.",
    ],
    explanationAr: [
      "الاستعلام يمر بتحليل نحوي ودلالي، ثم إعادة كتابة جبريًا كدفع الاختيار مبكرًا، ثم توليد خطط مرشحة وتقدير كلفتها، ثم تنفيذ الأرخص تقديرًا. المحسّن (Optimizer) لا يضمن الأسرع فعلًا بل الأرخص بحسب نموذج كلفته وإحصائياته.",
      "الإحصائيات (Statistics) توزيعات قيم وأعداد مميزة وارتباطات يجمعها ANALYZE دوريًا. تقدير صفوف خاطئ بعامل مئة يقلب اختيار الربط والمسح رأسًا على عقب، فتكون الخطة كارثية رغم صحة الاستعلام والفهارس.",
      "خوارزميات الربط: الحلقة المتداخلة (Nested Loop) ممتازة لصفوف خارجية قليلة بفهرس داخلي، والتجزئة (Hash Join) تبني جدول بصمات للطرف الأصغر وتناسب أحجامًا متوسطة بلا فهرس، والدمج (Merge Join) يمشي طرفين مرتبين ويناسب الكبير المرتب أو المفهرس.",
      "EXPLAIN يعرض الخطة والتقديرات، وEXPLAIN ANALYZE ينفذ ويقيس الفعلي. قارن مقدرًا بفعلي عقدة عقدة: أول انحراف كبير هو مكان التحقيق، لا أغلى عقدة بالضرورة. قس قبل التغيير وبعده على بيانات واقعية الحجم.",
    ],
    explanationEn: [
      "A query passes syntactic and semantic analysis, algebraic rewriting like pushing selection early, candidate plan generation with cost estimation, then execution of the cheapest estimate. The optimizer guarantees not the truly fastest but the cheapest by its cost model and statistics.",
      "Statistics are value distributions, distinct counts, and correlations gathered periodically by ANALYZE. A row estimate wrong by a hundredfold flips join and scan choices upside down, making the plan disastrous despite correct query and indexes.",
      "Join algorithms: nested loop excels for few outer rows with an inner index; hash join builds a fingerprint table of the smaller side suiting medium sizes without indexes; merge join walks two sorted sides suiting large sorted or indexed inputs.",
      "EXPLAIN shows plan and estimates; EXPLAIN ANALYZE executes and measures actuals. Compare estimated versus actual node by node: the first large divergence is where to investigate, not necessarily the costliest node. Measure before and after on realistic data volume.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة خطة تنفيذ مواعيد طبيب",
          en: "Reading a doctor-appointments plan",
        },
        paragraphs: {
          ar: [
            "خطة سليمة: مسح فهرس مركب بصفوف مقدرة قريبة من الفعلية وبلا فرز لأن الفهرس مرتب. خطة مريضة: مسح كامل بملايين الصفوف وفرز غالٍ لتسليم عشرين صفًا.",
            "كلفة الخطة وحدات نسبية لا ملي ثانية؛ قارن خططًا ببعضها وبزمن فعلي مقاس، لا برقم كلفة مطلق.",
          ],
          en: [
            "Healthy plan: composite index scan with estimates near actuals and no sort because the index is ordered. Sick plan: full scan of millions and expensive sort to deliver twenty rows.",
            "Plan cost is relative units, not milliseconds; compare plans against each other and measured actual time, not an absolute cost number.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "EXPLAIN ANALYZE\nSELECT id, starts_at, status FROM appointments\nWHERE doctor_id = 7\n  AND starts_at >= '2027-01-10' AND starts_at < '2027-01-17'\nORDER BY starts_at;\n-- Healthy: Index Scan using idx_appointments_doctor_time\n-- rows estimated ~ actual, no Sort node",
          explanation: {
            ar: "خطة وقياس فعلي معًا لتشخيص دقيق.",
            en: "Plan plus actual measurement for precise diagnosis.",
          },
          expectedOutput: "Index scan, estimates near actuals, no sort.",
        },
        table: {
          title: {
            ar: "قرار: خوارزمية ربط لأي حجم؟",
            en: "Decision: join algorithm for which size?",
          },
          headers: {
            ar: ["الحالة", "الخوارزمية", "لماذا"],
            en: ["Case", "Algorithm", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صفوف خارجية قليلة وفهرس داخلي",
                "حلقة متداخلة",
                "بحث مفهرس لكل صف",
              ],
              cellsEn: [
                "Few outer rows, inner index",
                "Nested loop",
                "Indexed lookup per row",
              ],
            },
            {
              cellsAr: [
                "طرفان متوسطان بلا فهرس",
                "تجزئة",
                "بناء بصمات الأصغر ومسح الأكبر",
              ],
              cellsEn: [
                "Medium sides, no index",
                "Hash join",
                "Build smaller fingerprints, scan larger",
              ],
            },
            {
              cellsAr: ["طرفان كبيران مرتبان", "دمج", "مشي متزامن بلا بناء"],
              cellsEn: [
                "Large sorted sides",
                "Merge join",
                "Synchronized walk, no build",
              ],
            },
            {
              cellsAr: [
                "جدول صغير مع أي شيء",
                "حلقة أو تجزئة",
                "الصغير يُبنى أو يُمسح رخيصًا",
              ],
              cellsEn: [
                "Small table with anything",
                "Loop or hash",
                "Small side builds or scans cheaply",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أول انحراف تقدير هو المتهم",
            en: "Tip: first estimate divergence is the suspect",
          },
          body: {
            ar: "قارن مقدرًا بفعلي من الأوراق صعودًا؛ أول عقدة تكذب كثيرًا تفسد كل قرار فوقها.",
            en: "Compare estimated versus actual from leaves upward; the first node lying heavily corrupts every decision above it.",
          },
        },
      },
      {
        title: {
          ar: "إحصائيات قديمة وخطة كارثية",
          en: "Stale statistics and a disastrous plan",
        },
        paragraphs: {
          ar: [
            "جدول نما من ألف إلى مليون صف وإحصائياته قديمة: المحسّن يظن النتيجة عشرين صفًا فيختار حلقة متداخلة تنفذ مليون بحث مفهرس. ANALYZE محدث يصحح التقدير فيختار تجزئة أو مسحًا مناسبًا.",
            "ارتباط أعمدة لا تراه الإحصائيات البسيطة: تخصص ومدينة مرتبطان بقوة فيقدر المحسّن صفوفًا أقل بكثير من الواقع. إحصائيات متعددة الأعمدة أو إعادة صياغة تعالجها.",
          ],
          en: [
            "A table grew from a thousand to a million rows with stale statistics: the optimizer thinks twenty result rows and picks nested loop executing a million indexed lookups. Fresh ANALYZE corrects estimates, choosing hash or suitable scan.",
            "Column correlation invisible to simple statistics: specialty and city strongly correlate, so the optimizer estimates far fewer rows than reality. Multi-column statistics or reformulation address it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ANALYZE appointments;\nEXPLAIN ANALYZE\nSELECT status, COUNT(*) FROM appointments\nWHERE starts_at >= '2027-01-01'\nGROUP BY status;",
          explanation: {
            ar: "تحديث إحصائيات ثم قياس خطة التجميع.",
            en: "Refresh statistics then measure the aggregation plan.",
          },
          expectedOutput: "Estimates track actuals after ANALYZE.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحسّن على بيانات لعبة",
            en: "Warning: do not optimize on toy data",
          },
          body: {
            ar: "خطة مثالية على ألف صف قد تنهار على مليون؛ اختبر بحجم وتوزيع واقعيين.",
            en: "A plan perfect on a thousand rows may collapse at a million; test at realistic volume and distribution.",
          },
        },
      },
      {
        title: {
          ar: "إعادة كتابة لخطة أفضل",
          en: "Rewriting for a better plan",
        },
        paragraphs: {
          ar: [
            "شروط قابلة للفهرس، تجنب دوال على أعمدة، تقليل أعمدة وصفوف مبكرًا، وربط على مفاتيح مفهرسة: إعادة كتابة تحترم المحسّن بدل محاربته بتلميحات قسرية هشة.",
            "استعلام N+1 من تطبيق يرسل ألف استعلام صغير قد يهزم أي تحسين خطة؛ اجمعه ربطًا واحدًا أو دفعات. الخطة داخل القاعدة نصف الصورة وعدد الرحلات نصفها الآخر.",
          ],
          en: [
            "Index-friendly predicates, no functions on columns, early column and row reduction, joins on indexed keys: rewriting that respects the optimizer instead of fighting it with brittle forced hints.",
            "An application N+1 sending a thousand small queries can defeat any plan tuning; batch it into one join or chunks. The plan inside the database is half the picture; round trips are the other half.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Instead of 1000 queries (one per patient), one join:\nSELECT p.full_name, COUNT(a.id) AS visits\nFROM patients p\nLEFT JOIN appointments a ON a.patient_id = p.id\nGROUP BY p.id, p.full_name;",
          explanation: {
            ar: "ربط واحد مجمع بدل ألف رحلة استعلام.",
            en: "One aggregated join instead of a thousand query trips.",
          },
          expectedOutput: "One plan, one round trip, all counts.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المحسّن حليف لا خصم",
            en: "Note: the optimizer is an ally, not an enemy",
          },
          body: {
            ar: "أعطه إحصائيات صادقة وفهارس مطابقة للأسئلة وشروطًا نظيفة، ودعه يختار؛ القسر آخر الحلول.",
            en: "Give it honest statistics, question-matching indexes, and clean predicates, and let it choose; forcing is a last resort.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا EXPLAIN ANALYZE",
          en: "Mistake: tuning without EXPLAIN ANALYZE",
        },
        body: {
          ar: "تخمين مكان البطء يهدر فهارس ووقتًا؛ قس العقدة الكاذبة أولًا.",
          en: "Guessing the bottleneck wastes indexes and time; measure the lying node first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إحصائيات قديمة بعد نمو ضخم",
          en: "Mistake: stale statistics after huge growth",
        },
        body: {
          ar: "خطط مبنية على ماضٍ صغير تنهار في حاضر كبير؛ جدوِل ANALYZE بعد التحميلات.",
          en: "Plans built on a small past collapse in a large present; schedule ANALYZE after loads.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: N+1 من التطبيق",
          en: "Mistake: application N+1",
        },
        body: {
          ar: "ألف استعلام سريع منفردًا بطيء جماعيًا بالرحلات؛ اجمع أو ادفع دفعات.",
          en: "A thousand individually fast queries are collectively slow in trips; join or batch.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص خطة من وصفها",
          en: "Exercise: diagnose a plan from its description",
        },
        prompt: {
          ar: "خطة: مسح كامل لجدول مواعيد مليوني صف، تقدير نتيجة 20 صفًا وفعلي 200,000، ثم فرز غالٍ. حدد المتهم الأول والعلاج بالترتيب.",
          en: "Plan: full scan of two-million-row appointments, estimated 20 rows, actual 200,000, then expensive sort. Identify first suspect and remedy in order.",
        },
        requirements: {
          ar: ["ترتيب علاج: إحصائيات ثم فهرس ثم إعادة كتابة."],
          en: ["Remedy order: statistics, then index, then rewrite."],
        },
        hint: {
          ar: "انحراف التقدير بعامل عشرة آلاف يصرخ إحصائيات.",
          en: "A ten-thousandfold estimate divergence screams statistics.",
        },
        solution: {
          language: "text",
          code: "Suspect: stale/missing statistics (20 vs 200,000 estimate).\n1) ANALYZE appointments; re-measure.\n2) If still scanning, add composite index matching predicate+order.\n3) Rewrite predicates index-friendly; verify with EXPLAIN ANALYZE.",
          explanation: {
            ar: "قياس ثم إحصائيات ثم فهرس ثم تحقق.",
            en: "Measure, statistics, index, verify.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر خوارزمية ربط",
          en: "Exercise: choose a join algorithm",
        },
        prompt: {
          ar: "اختر وعلل: (أ) 5 مواعيد اليوم تربط بمرضى مفهرسين، (ب) مليون موعد بمليون فاتورة بلا فهرس مناسب، (ج) جدولان كبيران مرتبان بمفتاح الربط.",
          en: "Choose and justify: (a) 5 appointments today joining indexed patients, (b) a million appointments to a million invoices with no suitable index, (c) two large tables sorted by join key.",
        },
        requirements: {
          ar: ["تعليل بحجم وترتيب وفهرس."],
          en: ["Justify by size, order, and index."],
        },
        hint: {
          ar: "قليل مفهرس حلقة، متوسط بلا فهرس تجزئة، مرتب دمج.",
          en: "Few indexed loop, medium unindexed hash, sorted merge.",
        },
        solution: {
          language: "text",
          code: "a) Nested loop: 5 indexed lookups.\nb) Hash join: build smaller side fingerprints, scan other.\nc) Merge join: synchronized walk over sorted inputs.",
          explanation: {
            ar: "الحجم والترتيب والفهرس يقررون الخوارزمية.",
            en: "Size, order, and index decide the algorithm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحسّن يختار الأرخص تقديرًا لا الأسرع مضمونًا.",
      "إحصائيات صادقة أساس كل خطة سليمة.",
      "حلقة وتجزئة ودمج لكل منها حجم وترتيب يناسبها.",
      "أول انحراف تقدير في EXPLAIN ANALYZE هو التحقيق.",
      "عدد رحلات التطبيق نصف أداء الاستعلام.",
    ],
    takeawaysEn: [
      "The optimizer picks cheapest estimated, not guaranteed fastest.",
      "Honest statistics underlie every sound plan.",
      "Loop, hash, and merge each fit a size and order.",
      "First estimate divergence in EXPLAIN ANALYZE is the investigation.",
      "Application round trips are half of query performance.",
    ],
    glossary: [
      {
        term: "Optimizer",
        definition: {
          ar: "محسّن يختار خطة التنفيذ الأرخص تقديرًا.",
          en: "Chooses the cheapest estimated execution plan.",
        },
      },
      {
        term: "Statistics",
        definition: {
          ar: "إحصائيات توزيع قيم لتقدير الصفوف.",
          en: "Value distribution data for row estimation.",
        },
      },
      {
        term: "Hash join",
        definition: {
          ar: "ربط تجزئة ببناء بصمات الطرف الأصغر.",
          en: "Join building fingerprints of the smaller side.",
        },
      },
      {
        term: "Merge join",
        definition: {
          ar: "ربط دمج بمشي طرفين مرتبين.",
          en: "Join walking two sorted sides.",
        },
      },
      {
        term: "EXPLAIN ANALYZE",
        definition: {
          ar: "عرض خطة مع قياس تنفيذ فعلي.",
          en: "Plan display with actual execution measurement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: plan-friendly query\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nCREATE INDEX idx_appt_doctor_time ON appointments (doctor_id, starts_at);\nINSERT INTO appointments VALUES (501,1,7,'2027-01-10 09:00','confirmed');\nSELECT id, starts_at FROM appointments\nWHERE doctor_id=7 AND starts_at>='2027-01-10' AND starts_at<'2027-01-17'\nORDER BY starts_at;",
    quiz: [
      {
        questionAr: "تقدير 20 صفًا وفعلي 200,000 وخطة كارثية. المتهم الأول؟",
        questionEn:
          "Estimate 20 rows, actual 200,000, disastrous plan. First suspect?",
        optionsAr: [
          "اسم الجدول",
          "إحصائيات قديمة أو ناقصة",
          "ترتيب الأعمدة في SELECT",
          "لغة التطبيق",
        ],
        optionsEn: [
          "Table name",
          "Stale or missing statistics",
          "SELECT column order",
          "Application language",
        ],
        answer: 1,
        explanationAr: "تقدير كاذب يفسد اختيار المسح والربط فوقه.",
        explanationEn:
          "False estimates corrupt scan and join choices above them.",
      },
      {
        questionAr: "خمسة صفوف خارجية تربط بجدول مفهرس. الخوارزمية الطبيعية؟",
        questionEn:
          "Five outer rows joining an indexed table. Natural algorithm?",
        optionsAr: [
          "دمج بفرز كامل",
          "مسحان كاملان دائمًا",
          "حلقة متداخلة ببحث مفهرس",
          "حاصل ضرب",
        ],
        optionsEn: [
          "Merge with full sort",
          "Always two full scans",
          "Nested loop with indexed lookup",
          "Cartesian product",
        ],
        answer: 2,
        explanationAr: "بحث مفهرس لكل صف قليل أرخص من بناء أو فرز.",
        explanationEn: "Indexed lookup per few rows beats building or sorting.",
      },
      {
        questionAr: "EXPLAIN وحده لا يكفي للتشخيص لأنه؟",
        questionEn: "EXPLAIN alone is insufficient for diagnosis because?",
        optionsAr: [
          "لا يعرض خطة",
          "ينفذ حذفًا",
          "يحتاج فهرسًا",
          "يعرض تقديرات بلا قياس فعلي يقارن بها",
        ],
        optionsEn: [
          "Shows no plan",
          "Executes deletes",
          "Needs an index",
          "Shows estimates with no actuals to compare",
        ],
        answer: 3,
        explanationAr: "ANALYZE يضيف الفعلي فتظهر العقدة الكاذبة.",
        explanationEn: "ANALYZE adds actuals revealing the lying node.",
      },
      {
        questionAr: "تطبيق يرسل استعلامًا لكل مريض من ألف. المشكلة والعلاج؟",
        questionEn:
          "App sends one query per patient of a thousand. Problem and cure?",
        optionsAr: [
          "N+1 رحلات؛ ربط واحد أو دفعات",
          "فهرس مفقود حتمًا",
          "إحصائيات قديمة حتمًا",
          "لا مشكلة",
        ],
        optionsEn: [
          "N+1 round trips; one join or batches",
          "Certainly a missing index",
          "Certainly stale statistics",
          "No problem",
        ],
        answer: 0,
        explanationAr: "كلفة الرحلات تجمع ولو كان كل استعلام سريعًا.",
        explanationEn: "Trip costs accumulate even if each query is fast.",
      },
    ],
  },
  {
    slug: "transactions-acid-schedules",
    titleAr:
      "المعاملات (Transactions) وخصائص ACID وجداول التنفيذ وقابلية التسلسل (Serializability)",
    titleEn: "Transactions, ACID properties, schedules, and serializability",
    summaryAr:
      "حجز موعد ودفع فاتورة وحدة واحدة لا تتجزأ: ذرية واتساق وعزل وديمومة. جداول تنفيذ متداخلة، تعارضات قراءة وكتابة، وقابلية تسلسل بالتعارض ورسم الأسبقية، ولماذا التراجع ليس فشلًا بل حماية.",
    summaryEn:
      "Booking an appointment and paying its invoice as one indivisible unit: atomicity, consistency, isolation, durability. Interleaved schedules, read-write conflicts, conflict serializability and precedence graphs, and why rollback is protection, not failure.",
    duration: "65 دقيقة",
    source:
      "https://www.postgresql.org/docs/current/tutorial-transactions.html",
    prerequisitesAr: [
      "مخطط العيادة وقيوده وفهارسه.",
      "فكرة التزامن من درس نظام الإدارة.",
    ],
    prerequisitesEn: [
      "Clinic schema, constraints, and indexes.",
      "Concurrency idea from the DBMS lesson.",
    ],
    objectivesAr: [
      "تعريف المعاملة وحدودها الصحيحة في سيناريو عمل.",
      "شرح ACID بأمثلة عيادة ملموسة لكل خاصية.",
      "تحليل جدول تنفيذ وتحديد التعارضات.",
      "فحص قابلية التسلسل بالتعارض برسم أسبقية.",
      "استخدام BEGIN وCOMMIT وROLLBACK ونقاط الحفظ.",
    ],
    objectivesEn: [
      "Define a transaction and its correct boundaries in a business scenario.",
      "Explain ACID with concrete clinic examples per property.",
      "Analyze a schedule and identify conflicts.",
      "Check conflict serializability with a precedence graph.",
      "Use BEGIN, COMMIT, ROLLBACK, and savepoints.",
    ],
    explanationAr: [
      "المعاملة (Transaction) وحدة عمل منطقية: حجز موعد وخصم غرفة ودفع فاتورة إما كلها أو لا شيء. حدودها قرار عمل: قصيرة قدر الإمكان لحجز الموارد قليلًا، وكاملة بما يحفظ قاعدة العمل. معاملة طويلة مفتوحة أثناء انتظار مستخدم كارثة تزامن.",
      "خصائص ACID: الذرية (Atomicity) الكل أو لا شيء بالتراجع، والاتساق (Consistency) الانتقال من حالة صحيحة لأخرى بقيود القاعدة وقواعد العمل، والعزل (Isolation) معاملات متزامنة لا تفسد بعضها، والديمومة (Durability) ما التُزم يبقى بعد عطل بفضل سجل الاسترجاع.",
      "جدول التنفيذ (Schedule) ترتيب عمليات معاملات متداخلة. التعارض (Conflict) عمليتان على البيانات نفسها إحداهما كتابة على الأقل من معاملتين مختلفتين: قراءة-كتابة وكتابة-قراءة وكتابة-كتابة. ترتيب التعارضات يحدد أثر الجدول، وغير المتعارض يتبادل بحرية.",
      "قابلية التسلسل بالتعارض (Conflict Serializability): جدول مكافئ لتنفيذ متسلسل ما إذا كان رسم الأسبقية (Precedence Graph) بلا دورات. دورة تعني كل معاملة تنتظر أثر أخرى دائريًا فلا مكافئ متسلسل آمن. هذا هو معيار الصحة الذي تحققه آليات العزل عمليًا بدرجات.",
    ],
    explanationEn: [
      "A transaction is a logical unit of work: book appointment, reserve room, pay invoice—all or nothing. Its boundaries are a business decision: as short as possible to hold resources briefly, complete enough to preserve the business rule. A long transaction open while awaiting a user is a concurrency disaster.",
      "ACID properties: atomicity all-or-nothing via rollback; consistency moving from one correct state to another via constraints and business rules; isolation concurrent transactions not corrupting each other; durability committed work surviving failure thanks to the recovery log.",
      "A schedule is the ordering of interleaved transaction operations. A conflict is two operations on the same data, at least one a write, from different transactions: read-write, write-read, write-write. Conflict order determines schedule effect; non-conflicting operations swap freely.",
      "Conflict serializability: a schedule is equivalent to some serial execution iff its precedence graph is acyclic. A cycle means each transaction circularly depends on another's effect, so no safe serial equivalent exists. This is the correctness criterion isolation mechanisms achieve in degrees.",
    ],
    sections: [
      {
        title: {
          ar: "حجز ودفع كمعاملة واحدة",
          en: "Booking and payment as one transaction",
        },
        paragraphs: {
          ar: [
            "إدخال موعد ثم فاتورة ثم تأكيد: إن فشل الدفع تراجع الموعد، وإن نجح الكل التُزم دفعة واحدة. بلا معاملة يبقى موعد بلا فاتورة أو فاتورة بلا موعد عند أول عطل بين الخطوتين.",
            "نقاط الحفظ (Savepoints) تراجع جزئي داخل معاملة: حاول خصمًا اختياريًا وإن فشل تراجع له وحده وأكمل الحجز الأساسي.",
          ],
          en: [
            "Insert appointment, then invoice, then confirm: if payment fails the appointment rolls back; if all succeeds it commits at once. Without a transaction, a crash between steps leaves appointment without invoice or vice versa.",
            "Savepoints allow partial rollback inside a transaction: try an optional discount, and if it fails roll back only that and continue the core booking.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nINSERT INTO appointments (id, patient_id, doctor_id, starts_at, status)\nVALUES (502, 1, 7, '2027-01-17 09:00', 'confirmed');\nINSERT INTO invoices (id, appointment_id, issued_at)\nVALUES (9001, 502, '2027-01-17');\nCOMMIT;  -- both survive, or neither does",
          explanation: {
            ar: "موعد وفاتورته ذريًا: التزام واحد أو تراجع كامل.",
            en: "Appointment and invoice atomically: one commit or full rollback.",
          },
          expectedOutput: "Both rows appear together.",
        },
        table: {
          title: {
            ar: "قرار: حدود المعاملة",
            en: "Decision: transaction boundaries",
          },
          headers: {
            ar: ["السيناريو", "الحد الصحيح", "لماذا"],
            en: ["Scenario", "Correct boundary", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حجز ودفع",
                "معاملة واحدة قصيرة",
                "قاعدة عمل واحدة لا تتجزأ",
              ],
              cellsEn: [
                "Book and pay",
                "One short transaction",
                "One indivisible business rule",
              ],
            },
            {
              cellsAr: [
                "انتظار تأكيد مستخدم",
                "خارج المعاملة",
                "لا تحجز موارد أثناء التفكير",
              ],
              cellsEn: [
                "Awaiting user confirmation",
                "Outside transaction",
                "Do not hold resources while thinking",
              ],
            },
            {
              cellsAr: [
                "تقرير قراءة طويل",
                "معاملة قراءة أو لقطة",
                "اتساق دون حجب كتابة",
              ],
              cellsEn: [
                "Long read report",
                "Read transaction or snapshot",
                "Consistency without blocking writes",
              ],
            },
            {
              cellsAr: [
                "تحميل جماعي ضخم",
                "دفعات ملتزمة دوريًا",
                "تراجع كلي مكلف وذاكرة منتفخة",
              ],
              cellsEn: [
                "Huge bulk load",
                "Periodically committed batches",
                "Full rollback costly, memory bloated",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معاملة مفتوحة منسية",
            en: "Warning: forgotten open transaction",
          },
          body: {
            ar: "اتصال ترك معاملة مفتوحة يحجز أقفالًا ونسخًا قديمة ويعطل الصيانة؛ مهلات ومراقبة للمعاملات الطويلة.",
            en: "A connection leaving a transaction open holds locks and old versions and blocks maintenance; timeouts and long-transaction monitoring.",
          },
        },
      },
      {
        title: {
          ar: "تعارضات ورسم أسبقية",
          en: "Conflicts and precedence graph",
        },
        paragraphs: {
          ar: [
            "معاملتان: الأولى تقرأ مواعيد طبيب وتكتب حجزًا، والثانية تقرأ وتكتب أيضًا. تعارضات قراءة-كتابة باتجاهين تصنع دورة في رسم الأسبقية فالجدول غير قابل للتسلسل: كلاهما رأى الموعد خاليًا فحجزاه معًا.",
            "الحل عزل أقوى أو قيد فريد بنيوي على (doctor_id, starts_at) يجعل الثاني يفشل فيتراجع ويعيد المحاولة بوقت آخر. القيد حارس أخير لا يعتمد على حسن نية التطبيق.",
          ],
          en: [
            "Two transactions: first reads a doctor's appointments and writes a booking, second also reads and writes. Read-write conflicts both ways create a precedence-graph cycle, so the schedule is not serializable: both saw the slot free and both booked it.",
            "The cure is stronger isolation or a structural unique constraint on (doctor_id, starts_at) making the second fail, roll back, and retry another time. The constraint is a last guard independent of application goodwill.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "T1: R(slots) ............ W(booking A) COMMIT\nT2: ...... R(slots) W(booking B) COMMIT\nConflicts: T1.R -> T2.W  and  T2.R -> T1.W  => cycle T1 <-> T2\nNot conflict-serializable: double booking possible.",
          explanation: {
            ar: "دورة أسبقية تعني حجزًا مزدوجًا محتملًا.",
            en: "A precedence cycle means possible double booking.",
          },
          expectedOutput: "Cycle found: schedule unsafe.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قيد فريد قبل عزل معقد",
            en: "Tip: unique constraint before complex isolation",
          },
          body: {
            ar: "قاعدة «لا حجزين لطبيب في وقت» قيد بنيوي بسيط يغني عن مطاردة سباقات في الشيفرة.",
            en: "'No two bookings for a doctor at a time' is a simple structural constraint sparing race-chasing in code.",
          },
        },
      },
      {
        title: {
          ar: "التراجع حماية لا فشل",
          en: "Rollback is protection, not failure",
        },
        paragraphs: {
          ar: [
            "تراجع معاملة بسبب قيد أو جمود أو تعارض تسلسل نتيجة صحيحة مصممة: النظام رفض حالة فاسدة. على التطبيق إعادة محاولة آمنة بلا تكرار أثر، بمعرف طلب فريد أو فحص حالة.",
            "إعادة محاولة عمياء قد تحجز مرتين إن كان الالتزام نجح وضاع الرد؛ مفاتيح إلغاء تكرار (Idempotency Keys) تجعل إعادة الطلب نفسه آمنة.",
          ],
          en: [
            "A transaction rolling back due to constraint, deadlock, or serialization conflict is a correct designed outcome: the system refused a corrupt state. The application should retry safely without duplicating effect, via unique request ID or state check.",
            "Blind retry may double-book if commit succeeded but the response was lost; idempotency keys make retrying the same request safe.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nINSERT INTO appointments (id, patient_id, doctor_id, starts_at, status)\nVALUES (503, 2, 7, '2027-01-17 09:00', 'confirmed');\n-- unique (doctor_id, starts_at) violated if slot taken:\n-- ERROR -> ROLLBACK; application offers another time.\nROLLBACK;",
          explanation: {
            ar: "فشل قيد يتراجع بالمعاملة ويحمي الجدول.",
            en: "Constraint failure rolls back and protects the schedule.",
          },
          expectedOutput: "Slot remains single-booked.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الالتزام وعد ديمومة",
            en: "Note: commit is a durability promise",
          },
          body: {
            ar: "بعد COMMIT ناجح يجب أن تنجو البيانات من عطل كهرباء؛ إن لم تنجُ فالنظام كسر عقده.",
            en: "After successful COMMIT data must survive power failure; if not, the system broke its contract.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة طويلة أثناء انتظار مستخدم",
          en: "Mistake: long transaction while awaiting user",
        },
        body: {
          ar: "أقفال ونسخ قديمة محجوزة دقائق؛ اجمع المدخلات أولًا ثم معاملة قصيرة حاسمة.",
          en: "Locks and old versions held for minutes; collect input first, then a short decisive transaction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص ثم إدخال بلا قيد أو عزل",
          en: "Mistake: check-then-insert without constraint or isolation",
        },
        body: {
          ar: "سباق كلاسيكي: كلاهما يرى خاليًا فيحجز؛ قيد فريد أو عزل مناسب يحسم.",
          en: "Classic race: both see free and book; unique constraint or proper isolation decides.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة محاولة بلا إلغاء تكرار",
          en: "Mistake: retry without idempotency",
        },
        body: {
          ar: "التزام نجح ورد ضاع فإعادة عمياء تكرر الحجز والدفع؛ مفتاح طلب فريد يحمي.",
          en: "Commit succeeded, response lost, blind retry duplicates booking and payment; unique request key protects.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم أسبقية جدول",
          en: "Exercise: draw a schedule's precedence",
        },
        prompt: {
          ar: "جدول: T1 تقرأ X، T2 تكتب X وتلتزم، T1 تكتب Y، T2 تقرأ Y. حدد التعارضات وارسم الأسبقية واحكم على قابلية التسلسل.",
          en: "Schedule: T1 reads X, T2 writes X and commits, T1 writes Y, T2 reads Y. Identify conflicts, draw precedence, judge serializability.",
        },
        requirements: {
          ar: ["اتجاه كل سهم بتعارضه."],
          en: ["Each arrow direction with its conflict."],
        },
        hint: {
          ar: "سهم من الأسبق إلى اللاحق في التعارض.",
          en: "Arrow from earlier to later in each conflict.",
        },
        solution: {
          language: "text",
          code: "T1.R(X) -> T2.W(X): edge T1->T2\nT1.W(Y) -> T2.R(Y): edge T1->T2\nGraph: T1 -> T2 only, acyclic => conflict-serializable as T1 then T2.",
          explanation: {
            ar: "أسهم باتجاه واحد تعني مكافئًا متسلسلًا.",
            en: "One-direction edges mean a serial equivalent exists.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود معاملة تحويل",
          en: "Exercise: transfer transaction boundaries",
        },
        prompt: {
          ar: "تحويل مبلغ بين حسابين مع رسوم وإشعار بريدي. حدد ما داخل المعاملة وما خارجها وعلل.",
          en: "Transfer money between accounts with a fee and email notice. Decide what is inside the transaction and what is outside, with justification.",
        },
        requirements: {
          ar: ["معالجة فشل الإشعار بعد الالتزام."],
          en: ["Handle notice failure after commit."],
        },
        hint: {
          ar: "البريد لا يتراجع؛ المال يجب أن يتراجع معًا.",
          en: "Email cannot roll back; money must roll back together.",
        },
        solution: {
          language: "text",
          code: "Inside: debit, credit, fee, ledger rows (atomic money rule).\nOutside: email notice sent after COMMIT via outbox queue;\nif email fails, retry notice only, never the money.",
          explanation: {
            ar: "المال ذري والإشعار لاحق قابل لإعادة المحاولة.",
            en: "Money atomic, notice later and retryable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعاملة وحدة عمل قصيرة كاملة بقاعدة عمل واحدة.",
      "ACID عقد صحة: ذرية واتساق وعزل وديمومة.",
      "التعارضات تحدد أثر الجدول والدورة تنفي التسلسل الآمن.",
      "قيد فريد بنيوي يحسم سباقات الحجز.",
      "التراجع حماية وإعادة المحاولة تحتاج إلغاء تكرار.",
    ],
    takeawaysEn: [
      "A transaction is a short complete unit with one business rule.",
      "ACID is a correctness contract: atomicity, consistency, isolation, durability.",
      "Conflicts determine schedule effect; a cycle negates safe serializability.",
      "A structural unique constraint decides booking races.",
      "Rollback is protection; retry needs idempotency.",
    ],
    glossary: [
      {
        term: "Transaction",
        definition: {
          ar: "معاملة: وحدة عمل ذرية بقاعدة عمل.",
          en: "Atomic unit of work with a business rule.",
        },
      },
      {
        term: "ACID",
        definition: {
          ar: "ذرية واتساق وعزل وديمومة.",
          en: "Atomicity, consistency, isolation, durability.",
        },
      },
      {
        term: "Schedule",
        definition: {
          ar: "جدول تنفيذ عمليات معاملات متداخلة.",
          en: "Ordering of interleaved transaction operations.",
        },
      },
      {
        term: "Serializability",
        definition: {
          ar: "قابلية تسلسل: مكافئ لتنفيذ متسلسل آمن.",
          en: "Equivalence to a safe serial execution.",
        },
      },
      {
        term: "Idempotency key",
        definition: {
          ar: "مفتاح إلغاء تكرار يجعل إعادة الطلب آمنة.",
          en: "Key making request retry safe.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: atomic booking\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL,\n  UNIQUE (doctor_id, starts_at));\nCREATE TABLE invoices (\n  id INTEGER PRIMARY KEY, appointment_id INTEGER NOT NULL, issued_at TEXT NOT NULL);\nBEGIN;\nINSERT INTO appointments VALUES (502,1,7,'2027-01-17 09:00','confirmed');\nINSERT INTO invoices VALUES (9001,502,'2027-01-17');\nCOMMIT;\nSELECT COUNT(*) FROM appointments;",
    quiz: [
      {
        questionAr: "حجز نجح ودفع فشل فاختفى الحجز أيضًا. الخاصية؟",
        questionEn:
          "Booking succeeded, payment failed, booking vanished too. Property?",
        optionsAr: ["الديمومة", "التطبيع", "الذرية: الكل أو لا شيء", "الفهرسة"],
        optionsEn: [
          "Durability",
          "Normalization",
          "Atomicity: all or nothing",
          "Indexing",
        ],
        answer: 2,
        explanationAr: "وحدة العمل لا تتجزأ عند الفشل.",
        explanationEn: "The unit of work does not partially survive failure.",
      },
      {
        questionAr: "رسم أسبقية فيه دورة T1 وT2. الحكم؟",
        questionEn: "Precedence graph has a T1-T2 cycle. Verdict?",
        optionsAr: [
          "آمن دائمًا",
          "يحتاج فهرسًا فقط",
          "معاملة واحدة",
          "غير قابل للتسلسل بالتعارض",
        ],
        optionsEn: [
          "Always safe",
          "Needs only an index",
          "One transaction",
          "Not conflict-serializable",
        ],
        answer: 3,
        explanationAr: "الدورة تعني اعتمادًا دائريًا بلا مكافئ متسلسل.",
        explanationEn:
          "A cycle means circular dependence with no serial equivalent.",
      },
      {
        questionAr: "كلاهما رأى الموعد خاليًا فحجزاه. الحارس البنيوي؟",
        questionEn: "Both saw the slot free and booked it. Structural guard?",
        optionsAr: [
          "قيد فريد على الطبيب والوقت",
          "فحص إضافي في التطبيق فقط",
          "ترتيب عرض",
          "ذاكرة أكبر",
        ],
        optionsEn: [
          "Unique constraint on doctor and time",
          "Extra app check only",
          "Display order",
          "More memory",
        ],
        answer: 0,
        explanationAr: "القيد يحسم السباق مهما تزامنت الطلبات.",
        explanationEn:
          "The constraint decides the race however concurrent requests are.",
      },
      {
        questionAr: "التزام نجح وضاع الرد فأعاد التطبيق الطلب. الحماية؟",
        questionEn: "Commit succeeded, response lost, app retried. Protection?",
        optionsAr: [
          "إعادة أسرع",
          "مفتاح إلغاء تكرار للطلب",
          "معاملة أطول",
          "حذف القيد",
        ],
        optionsEn: [
          "Faster retry",
          "Idempotency key for the request",
          "Longer transaction",
          "Drop constraint",
        ],
        answer: 1,
        explanationAr: "المفتاح يجعل إعادة الطلب نفسه بلا أثر مكرر.",
        explanationEn: "The key makes retrying the same request effect-free.",
      },
    ],
  },
];
