import type { CourseLesson } from "@/data/course-types";

export const androidKotlinUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "datastore-files-preferences",
    titleAr: "DataStore والملفات والإعدادات (DataStore, Files & Preferences)",
    titleEn: "DataStore, files, and preferences",
    summaryAr:
      "ليست كل بيانات جدولًا: إعدادات صغيرة في DataStore آمن النوع وتدفقي، وملفات كبيرة في تخزين تطبيق خاص أو مشترك بأذونات مدروسة. هذا الدرس يختار مكان كل بيانات بوعي: Preferences DataStore وProto DataStore، وملفات داخلية وخارجية، ومشاركة ملفات بـFileProvider دون كشف مسارات أو صلاحيات زائدة.",
    summaryEn:
      "Not all data is a table: small settings in type-safe flow-based DataStore, large files in private or shared storage with considered permissions. This lesson chooses each data's home consciously: Preferences and Proto DataStore, internal and external files, and file sharing via FileProvider without exposing paths or excess permissions.",
    duration: "80 دقيقة",
    source:
      "https://developer.android.com/topic/libraries/architecture/datastore",
    prerequisitesAr: [
      "درس Room وقاعدة البيانات المحلية.",
      "تدفقات Flow من درس الكوروتينات.",
    ],
    prerequisitesEn: [
      "The Room local database lesson.",
      "Flow from the coroutines lesson.",
    ],
    objectivesAr: [
      "استخدام Preferences DataStore لإعدادات مفتاح-قيمة بتدفق وكتابة معلقة آمنة.",
      "التمييز بين Preferences وProto DataStore ومتى يستحق مخطط صارم كلفته.",
      "حفظ ملفات في تخزين داخلي خاص وخارجي خاص ومشترك بحدود كلٍّ.",
      "مشاركة ملف بـFileProvider وURI محتوى بإذن مؤقت ضيق.",
      "ترحيل إعدادات SharedPreferences قديمة إلى DataStore دون فقد قيم.",
    ],
    objectivesEn: [
      "Use Preferences DataStore for key-value settings with flow and safe suspend writes.",
      "Distinguish Preferences from Proto DataStore and when a strict schema earns its cost.",
      "Store files in internal private, external private, and shared storage with each boundary.",
      "Share a file via FileProvider and content URI with narrow temporary permission.",
      "Migrate legacy SharedPreferences settings to DataStore without losing values.",
    ],
    explanationAr: [
      "DataStore بديل SharedPreferences الحديث: قراءة تدفق Flow يبث عند كل تغيير، وكتابة معلقة ذرية بمعاملة تحرير، وأخطاء معالجة صريحة بدل قيم افتراضية صامتة. Preferences DataStore مفاتيح بأنواع بدائية لإعدادات بسيطة كسمة ولغة، وProto DataStore مخطط صارم بأنواع مركبة لبيانات إعدادات غنية تستحق تعريف مخطط وتوليد شيفرة. نسخة DataStore واحدة لكل ملف في العملية كلها؛ إنشاء نسخ متعددة خطأ يفسد اتساقًا.",
      "تخزين الملفات طبقات خصوصية: داخلي خاص لا يراه تطبيق آخر ويُحذف بإلغاء التثبيت، وخارجي خاص بمجلد تطبيق على تخزين مشترك يُحذف أيضًا بإلغاء التثبيت ولا يحتاج إذنًا حديثًا، ومشترك (صور ومستندات في مكتبات النظام) يبقى بعد إلغاء التثبيت ويخضع لتخزين مقيد (Scoped Storage) ووسائط نظام. اختيار الطبقة قرار خصوصية وبقاء لا مجرد مسار ملف.",
      "مشاركة ملف لتطبيق آخر بـFileProvider: URI محتوى (Content URI) بإذن قراءة مؤقت للوجهة المختارة فقط، بدل كشف مسار ملف خام يفشل مع تخزين مقيد أو منح صلاحية واسعة. إعلان مزود في المانيفست بمسارات ملفات محددة ضيقة، ومنح إذن URI في نية المشاركة، وإلغاء ضمني بانتهاء العملية المستقبلة.",
      "ترحيل SharedPreferences إلى DataStore بمهاجر مدمج يقرأ قيمًا قديمة مرة ويكتبها DataStore ثم يحذف القديم، فيحفظ إعدادات مستخدم عند تحديث. وبيانات حساسة كرموز لا مكانها DataStore عادي؛ تخزين مشفر بمفتاح Keystore في درس الأمن، وDataStore للإعدادات غير الحساسة.",
    ],
    explanationEn: [
      "DataStore is the modern SharedPreferences replacement: Flow reading emitting on every change, atomic suspend writes in an edit transaction, and explicit error handling instead of silent defaults. Preferences DataStore uses primitive-typed keys for simple settings like theme and language; Proto DataStore uses a strict schema with composite types for rich settings data earning schema definition and code generation. One DataStore instance per file per process; multiple instances are a consistency-breaking error.",
      "File storage is privacy layers: internal private unseen by other apps and deleted on uninstall; external private in an app folder on shared storage, also deleted on uninstall and needing no modern permission; and shared (images/documents in system libraries) surviving uninstall under scoped storage and system media rules. Layer choice is a privacy and persistence decision, not merely a file path.",
      "Sharing a file to another app uses FileProvider: a content URI with temporary read permission for the chosen destination only, instead of exposing a raw file path failing under scoped storage or granting wide access. Declare the provider in the manifest with narrow file paths, grant URI permission in the share intent, and let it revoke implicitly when the receiving process ends.",
      "Migrating SharedPreferences to DataStore uses a built-in migrator reading old values once, writing them to DataStore, then deleting the old, preserving user settings on update. Sensitive data like tokens does not belong in plain DataStore; encrypted storage with a Keystore key comes in the security lesson—DataStore is for non-sensitive settings.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الطبقات، هذا إعداد سمة محفوظ في DataStore يبث قيمته للواجهة حية. بدّل السمة وأعد تشغيل التطبيق ولاحظ بقاءها.",
          ],
          en: [
            "Before layers, here is a theme setting stored in DataStore emitting its value live to UI. Toggle the theme, restart the app, and watch it persist.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val Context.dataStore by preferencesDataStore(name = "settings")\nval DARK_KEY = booleanPreferencesKey("dark_mode")\n\nsuspend fun setDark(context: Context, dark: Boolean) {\n    context.dataStore.edit { it[DARK_KEY] = dark }\n}\n\nfun darkFlow(context: Context): Flow<Boolean> =\n    context.dataStore.data.map { it[DARK_KEY] ?: false }',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `preferencesDataStore(name = "settings")` نسخة DataStore واحدة لملف إعدادات. (2) `booleanPreferencesKey("dark_mode")` مفتاح إعداد بنوع Boolean صريح. (3) `dataStore.edit { ... }` كتابة ذرية معلقة بمعاملة تحرير آمنة من التزامن. (4) `dataStore.data.map { ... }` تدفق يبث قيمة السمة عند كل تغيير للواجهة. (5) `?: false` قيمة افتراضية عند غياب الإعداد أول تشغيل. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `preferencesDataStore(name = "settings")` is one DataStore instance for a settings file. (2) `booleanPreferencesKey("dark_mode")` is a setting key with explicit Boolean type. (3) `dataStore.edit { ... }` is an atomic suspend write in a concurrency-safe edit transaction. (4) `dataStore.data.map { ... }` is a flow emitting the theme value to UI on every change. (5) `?: false` is the default when the setting is absent on first run. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "سمة ليلية محفوظة تبقى بعد إعادة تشغيل التطبيق",
        },
      },
      {
        title: {
          ar: "Preferences أم Proto؟ مخطط صارم بكلفة",
          en: "Preferences or Proto? A strict schema at a cost",
        },
        paragraphs: {
          ar: [
            "Preferences DataStore مفاتيح بدائية سريعة البدء لإعدادات قليلة بسيطة، لكن أسماء مفاتيح نصية وأنواعًا متفرقة تتضخم بلا مخطط شامل. Proto DataStore مخطط Protocol Buffers بأنواع مركبة وقيم افتراضية وترحيل مخطط صريح، يستحق كلفته عند إعدادات غنية متداخلة أو بيانات صغيرة حرجة الاتساق. القاعدة: ابدأ Preferences لبساطة، وانتقل Proto عندما يصبح شكل البيانات نفسه عقدًا.",
            "معالجة أخطاء DataStore: ملف تالف يرمي IOException في التدفق؛ catch يحوله لقيم افتراضية مع تسجيل، بدل انهيار شاشة إعدادات. وكتابة متزامنة من أماكن متعددة آمنة بمعاملة edit التسلسلية.",
          ],
          en: [
            "Preferences DataStore uses primitive keys, quick to start for few simple settings, but text key names and scattered types bloat without a unifying schema. Proto DataStore uses a Protocol Buffers schema with composite types, defaults, and explicit schema migration, earning its cost for rich nested settings or small consistency-critical data. Rule: start Preferences for simplicity; move to Proto when data shape itself becomes a contract.",
            "DataStore error handling: a corrupt file throws IOException in the flow; catch converts it to defaults with logging instead of crashing a settings screen. Concurrent writes from multiple places are safe via the serial edit transaction.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "val settingsFlow: Flow<Settings> = context.dataStore.data\n    .catch { e ->\n        if (e is IOException) emit(emptyPreferences()) else throw e\n    }\n    .map { prefs -> Settings(dark = prefs[DARK_KEY] ?: false) }",
          explanation: {
            ar: "خطأ ملف تالف يتحول لإعدادات افتراضية بدل انهيار؛ أخطاء أخرى تنتشر بصدق لا تُبتلع.",
            en: "A corrupt-file error becomes default settings instead of a crash; other errors propagate honestly, not swallowed.",
          },
          expectedOutput: "إعدادات تعمل بقيم افتراضية عند تلف ملف بدل انهيار",
        },
        table: {
          title: {
            ar: "قرار: مكان بيانات بحسب طبيعتها",
            en: "Decision: data home by nature",
          },
          headers: {
            ar: ["البيانات", "المكان", "لماذا"],
            en: ["Data", "Home", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سمة ولغة وإعدادات صغيرة",
                "Preferences DataStore",
                "مفاتيح بسيطة وتدفق حي",
              ],
              cellsEn: [
                "Theme, language, small settings",
                "Preferences DataStore",
                "Simple keys, live flow",
              ],
            },
            {
              cellsAr: [
                "إعدادات مركبة حرجة شكل",
                "Proto DataStore",
                "مخطط صارم وترحيل صريح",
              ],
              cellsEn: [
                "Composite shape-critical settings",
                "Proto DataStore",
                "Strict schema, explicit migration",
              ],
            },
            {
              cellsAr: ["سجلات علائقية", "Room", "استعلامات وعلاقات ومعاملات"],
              cellsEn: [
                "Relational records",
                "Room",
                "Queries, relations, transactions",
              ],
            },
            {
              cellsAr: [
                "صور ومستندات كبيرة",
                "ملفات تطبيق/مشتركة",
                "حجم وبقاء وخصوصية بطبقة",
              ],
              cellsEn: [
                "Large images/documents",
                "App/shared files",
                "Size, persistence, privacy by layer",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسختا DataStore لملف واحد تفسدان اتساقًا",
            en: "Warning: two DataStore instances for one file break consistency",
          },
          body: {
            ar: "نسخة واحدة لكل ملف في العملية؛ إنشاء متكرر عند كل شاشة خطأ كلاسيكي يرمي أو يضارب كتابات.",
            en: "One instance per file per process; recreating per screen is a classic error throwing or conflicting writes.",
          },
        },
      },
      {
        title: {
          ar: "ملفات بطبقات خصوصية ومشاركة آمنة",
          en: "Files in privacy layers and safe sharing",
        },
        paragraphs: {
          ar: [
            "ملف داخلي خاص لبيانات تطبيق لا يراها غيره، وخارجي خاص لملفات كبيرة خاصة بالتطبيق كتحميلات مؤقتة، ومشترك عبر MediaStore لصور ومستندات يملكها المستخدم وتبقى بعد إلغاء تثبيت. تخزين مقيد حديث يمنع مسح تخزين كامل بإذن واسع؛ اطلب وصولًا ضيقًا لملف يختاره المستخدم بمنتقي نظام بدل إذن تخزين شامل.",
            "مشاركة ملف بـFileProvider وURI محتوى وإذن مؤقت للوجهة، ومسارات مزود ضيقة في XML لا جذر تخزين كامل. كشف مسار خام يفشل أمنيًا ووظيفيًا مع تخزين مقيد، ومنح إذن واسع يعرض ملفاتك كلها لتطبيق مستقبل.",
          ],
          en: [
            "Internal private files for app data no one else sees; external private for large app-specific files like temporary downloads; shared via MediaStore for user-owned images/documents surviving uninstall. Modern scoped storage prevents full-storage scanning with a wide permission; request narrow access to a user-picked file via the system picker instead of blanket storage permission.",
            "Share a file via FileProvider, content URI, and temporary permission to the destination, with narrow provider paths in XML, not the whole storage root. Exposing a raw path fails security-wise and functionally under scoped storage; granting wide permission exposes all your files to the receiving app.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'fun shareFile(context: Context, file: File) {\n    val uri = FileProvider.getUriForFile(\n        context, "${context.packageName}.fileprovider", file)\n    val intent = Intent(Intent.ACTION_SEND).apply {\n        type = "application/pdf"\n        putExtra(Intent.EXTRA_STREAM, uri)\n        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)\n    }\n    context.startActivity(Intent.createChooser(intent, "شارك الملف"))\n}',
          explanation: {
            ar: "URI محتوى بإذن قراءة مؤقت لوجهة مختارة فقط؛ لا مسار خام مكشوف ولا صلاحية تخزين واسعة.",
            en: "A content URI with temporary read permission to the chosen destination only; no raw path exposed, no wide storage permission.",
          },
          expectedOutput: "ورقة مشاركة ملف بإذن ضيق مؤقت",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مسارات FileProvider ضيقة دائمًا",
            en: "Security: FileProvider paths always narrow",
          },
          body: {
            ar: "إعلان جذر تخزين كامل في مسارات المزود يعرض ملفات تطبيقك كلها لأي مستقبل URI؛ حدد مجلد مشاركة واحدًا.",
            en: "Declaring the whole storage root in provider paths exposes all app files to any URI receiver; specify one share folder.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعدادات في Room أو سجلات في DataStore",
          en: "Mistake: settings in Room or records in DataStore",
        },
        body: {
          ar: "أداة لكل طبيعة بيانات: مفاتيح صغيرة DataStore وسجلات علائقية Room وملفات كبيرة ملفات.",
          en: "A tool per data nature: small keys DataStore, relational records Room, large files as files.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رموز وأسرار في DataStore عادي",
          en: "Mistake: tokens and secrets in plain DataStore",
        },
        body: {
          ar: "ملف إعدادات غير مشفر يقرأ على جهاز مروّت أو نسخة احتياطية؛ أسرار بتخزين مشفر وKeystore.",
          en: "An unencrypted settings file is readable on a rooted device or backup; secrets need encrypted storage and Keystore.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إذن تخزين واسع لملف واحد يختاره المستخدم",
          en: "Mistake: wide storage permission for one user-picked file",
        },
        body: {
          ar: "منتقي نظام يمنح وصولًا ضيقًا لملف مختار بلا إذن شامل يرعب المستخدم ويرفضه المتجر.",
          en: "The system picker grants narrow access to a chosen file without a blanket permission scaring users and failing store review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعدادات سمة ولغة بـDataStore",
          en: "Exercise: theme and language settings with DataStore",
        },
        prompt: {
          ar: "احفظ سمة ولغة في Preferences DataStore واعرضهما حيين في شاشة إعدادات، مع قيمة افتراضية وخطأ ملف معالج.",
          en: "Store theme and language in Preferences DataStore, showing them live in a settings screen with defaults and handled file error.",
        },
        requirements: {
          ar: [
            "تغيير إعداد ينعكس فورًا ويبقى بعد إعادة تشغيل.",
            "ملف تالف لا ينهار الشاشة.",
          ],
          en: [
            "Setting change reflects instantly and persists after restart.",
            "A corrupt file does not crash the screen.",
          ],
        },
        hint: {
          ar: "نسخة DataStore واحدة ومفاتيح بأنواع صريحة.",
          en: "One DataStore instance and explicitly typed keys.",
        },
        solution: {
          language: "kotlin",
          code: 'val THEME_KEY = stringPreferencesKey("theme")\nval LANG_KEY = stringPreferencesKey("language")\n\nsuspend fun saveSettings(context: Context, theme: String, lang: String) {\n    context.dataStore.edit { it[THEME_KEY] = theme; it[LANG_KEY] = lang }\n}',
          explanation: {
            ar: "كتابة ذرية واحدة لإعدادين معًا بمعاملة edit.",
            en: "One atomic write for two settings in an edit transaction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشاركة ملف آمنة",
          en: "Exercise: safe file sharing",
        },
        prompt: {
          ar: "أنشئ ملف تقرير في تخزين داخلي وشاركه بـFileProvider ومسارات ضيقة وإذن مؤقت، واختبر وجهة مستقبلة.",
          en: "Create a report file in internal storage and share it via FileProvider with narrow paths and temporary permission; test a receiving destination.",
        },
        requirements: {
          ar: [
            "لا مسار خام في نية المشاركة.",
            "مسارات مزود مجلد مشاركة واحد فقط.",
          ],
          en: [
            "No raw path in the share intent.",
            "Provider paths cover one share folder only.",
          ],
        },
        hint: {
          ar: "URI محتوى وإذن قراءة مؤقت للوجهة المختارة.",
          en: "Content URI and temporary read permission to the chosen destination.",
        },
        solution: {
          language: "xml",
          code: '<!-- res/xml/file_paths.xml -->\n<paths>\n    <files-path name="shared" path="shared/" />\n</paths>',
          explanation: {
            ar: "مسار مزود ضيق لمجلد مشاركة واحد لا جذر تخزين كامل.",
            en: "A narrow provider path for one share folder, not the whole storage root.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DataStore إعدادات بتدفق وكتابة ذرية ونسخة واحدة لكل ملف.",
      "Preferences لبساطة وProto لمخطط مركب حرج الشكل.",
      "ملفات بطبقات خصوصية وبقاء: داخلي وخارجي خاص ومشترك مقيد.",
      "مشاركة ملف بـFileProvider وURI محتوى وإذن مؤقت ضيق.",
      "أسرار ليست في DataStore عادي؛ تخزين مشفر وKeystore لها.",
    ],
    takeawaysEn: [
      "DataStore settings with flow, atomic writes, and one instance per file.",
      "Preferences for simplicity; Proto for shape-critical composite schema.",
      "Files in privacy/persistence layers: internal, external private, scoped shared.",
      "Share files via FileProvider, content URI, and narrow temporary permission.",
      "Secrets never in plain DataStore; encrypted storage and Keystore for them.",
    ],
    glossary: [
      {
        term: "مخزن البيانات (DataStore)",
        definition: {
          ar: "إعدادات بتدفق وكتابة معلقة ذرية بديل SharedPreferences.",
          en: "Settings with flow and atomic suspend writes replacing SharedPreferences.",
        },
      },
      {
        term: "التخزين المقيد (Scoped Storage)",
        definition: {
          ar: "حدود وصول تطبيقات لملفات مشتركة بلا إذن واسع.",
          en: "App access limits to shared files without wide permission.",
        },
      },
      {
        term: "مزود الملفات (FileProvider)",
        definition: {
          ar: "يشارك ملفًا بـURI محتوى وإذن مؤقت ضيق.",
          en: "Shares a file via content URI and narrow temporary permission.",
        },
      },
      {
        term: "URI المحتوى (Content URI)",
        definition: {
          ar: "عنوان مورد عبر مزود لا مسار ملف خام.",
          en: "A resource address via a provider, not a raw file path.",
        },
      },
      {
        term: "المهاجر (Migrator)",
        definition: {
          ar: "ينقل إعدادات قديمة لصيغة جديدة مرة بحفظ قيم.",
          en: "Moves old settings to a new format once, preserving values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "val settingsFlow: Flow<Settings> = context.dataStore.data\n    .catch { e ->\n        if (e is IOException) emit(emptyPreferences()) else throw e\n    }\n    .map { prefs -> Settings(dark = prefs[DARK_KEY] ?: false) }",
    quiz: [
      {
        questionAr: "سمة ولغة صغيرتان تحتاجان حفظًا حيًا بسيطًا. أداة مناسبة؟",
        questionEn:
          "Small theme and language settings need simple live persistence. Fitting tool?",
        optionsAr: [
          "Preferences DataStore بمفاتيح أنواع صريحة وتدفق",
          "جدول Room بعلاقات معقدة",
          "ملف نصي خام بلا تزامن",
          "متغيرات عامة في الذاكرة فقط",
        ],
        optionsEn: [
          "Preferences DataStore with explicitly typed keys and flow",
          "A Room table with complex relations",
          "A raw text file without synchronization",
          "Global variables in memory only",
        ],
        answer: 0,
        explanationAr: "إعدادات مفتاح-قيمة صغيرة مجال DataStore الطبيعي.",
        explanationEn:
          "Small key-value settings are DataStore's natural domain.",
      },
      {
        questionAr:
          "رمز جلسة محفوظ في DataStore عادي وظهر في نسخة احتياطية. علاج؟",
        questionEn:
          "A session token in plain DataStore appeared in a backup. Cure?",
        optionsAr: [
          "اسم مفتاح أطول يخفيه",
          "تخزين مشفر بمفتاح Keystore لا إعدادات عادية",
          "حذف النسخ الاحتياطي من الجهاز",
          "تشفير يدوي بمفتاح في الشيفرة",
        ],
        optionsEn: [
          "A longer key name hiding it",
          "Encrypted storage with a Keystore key, not plain settings",
          "Deleting device backups",
          "Manual encryption with a key in code",
        ],
        answer: 1,
        explanationAr: "أسرار تحتاج حماية مفتاح عتادي لا ملف إعدادات.",
        explanationEn:
          "Secrets need hardware-backed key protection, not a settings file.",
      },
      {
        questionAr: "مشاركة PDF بمسار ملف خام فشلت على أجهزة حديثة. جسر صحيح؟",
        questionEn:
          "Sharing a PDF by raw file path failed on modern devices. Correct bridge?",
        optionsAr: [
          "إذن تخزين واسع لكل المستخدمين",
          "نسخ الملف لجذر تخزين عام",
          "FileProvider بـURI محتوى وإذن قراءة مؤقت",
          "إرسال مسار كنص ليفتحه المستقبل",
        ],
        optionsEn: [
          "Wide storage permission for all users",
          "Copy the file to public storage root",
          "FileProvider with content URI and temporary read permission",
          "Send the path as text for the receiver to open",
        ],
        answer: 2,
        explanationAr: "تخزين مقيد يفرض URI محتوى بإذن ضيق.",
        explanationEn:
          "Scoped storage mandates content URI with narrow permission.",
      },
      {
        questionAr: "نسختا DataStore لملف إعدادات واحد تتصارعان كتابات. قاعدة؟",
        questionEn:
          "Two DataStore instances for one settings file conflict writes. Rule?",
        optionsAr: [
          "نسخة لكل شاشة أسرع دائمًا",
          "نسخة لكل مفتاح إعداد",
          "حذف ملف عند كل تعارض",
          "نسخة واحدة لكل ملف في العملية كلها",
        ],
        optionsEn: [
          "An instance per screen is always faster",
          "An instance per setting key",
          "Delete the file on every conflict",
          "One instance per file per whole process",
        ],
        answer: 3,
        explanationAr: "وحدة النسخة شرط اتساق DataStore.",
        explanationEn:
          "Single instance is a DataStore consistency requirement.",
      },
    ],
  },
  {
    slug: "repository-offline-first-workmanager-sync",
    titleAr: "المستودع ودون اتصال أولًا (Offline-First) ومزامنة WorkManager",
    titleEn: "Repository, offline-first, and WorkManager sync",
    summaryAr:
      "تطبيق محترف يعمل في نفق وطائرة وشبكة متقطعة: قاعدة محلية مصدر حقيقة، وشبكة تحدّثها، ومزامنة خلفية مضمونة بـWorkManager بشروط وتراجع. هذا الدرس يبني مستودعًا دون اتصال أولًا: قراءة محلية فورية، كتابة محلية بانتظار مزامنة، تعارضات محسومة بسياسة معلنة، وعمل خلفي يحترم بطارية وشبكة.",
    summaryEn:
      "A professional app works in tunnels, planes, and flaky networks: a local database as source of truth, network updating it, and guaranteed background sync via WorkManager with constraints and backoff. This lesson builds an offline-first repository: instant local reads, local writes awaiting sync, conflicts resolved by declared policy, and background work respecting battery and network.",
    duration: "95 دقيقة",
    source:
      "https://developer.android.com/topic/architecture/data-layer/offline-first",
    prerequisitesAr: [
      "دروس Room والشبكات وDataStore.",
      "كوروتينات وتزامن مهيكل وتدفقات.",
    ],
    prerequisitesEn: [
      "Room, networking, and DataStore lessons.",
      "Coroutines, structured concurrency, and flows.",
    ],
    objectivesAr: [
      "بناء مستودع دون اتصال أولًا: قاعدة مصدر حقيقة وشبكة تحدّثها لا الواجهة مباشرة.",
      "نمذجة حالة مزامنة لكل سجل: نظيف وبانتظار ومتعارض وفاشل.",
      "جدولة مزامنة WorkManager بشروط شبكة وتراجع وسياسة عمل فريد.",
      "حسم تعارضات محلي/خادم بسياسة معلنة: خادم يفوز أو أحدث أو دمج حقول.",
      "عرض حالة اتصال ومزامنة للمستخدم بصدق دون إخفاء بيانات قديمة.",
    ],
    objectivesEn: [
      "Build an offline-first repository: database as source of truth, network updating it, not UI directly.",
      "Model per-record sync state: clean, pending, conflicted, and failed.",
      "Schedule WorkManager sync with network constraints, backoff, and unique-work policy.",
      "Resolve local/server conflicts by declared policy: server wins, latest wins, or field merge.",
      "Show connectivity and sync state honestly without hiding stale data.",
    ],
    explanationAr: [
      "دون اتصال أولًا (Offline-First) قلب تدفق البيانات التقليدي: الواجهة تقرأ قاعدة محلية دائمًا فتظهر فورًا بآخر بيانات، والشبكة تحدّث القاعدة في الخلفية فتبث القاعدة تحديثًا حيًا للواجهة. كتابة مستخدم تُحفظ محليًا فورًا بحالة بانتظار مزامنة وتُرفع عند عودة شبكة. النتيجة تطبيق سريع صادق في كل ظروف اتصال، لا شاشات تحميل وفراغ عند أول نفق.",
      "حالة مزامنة لكل سجل أو عملية: نظيف متزامن، وبانتظار رفع، ومتعارض عُدّل محليًا وخادميًا، وفاشل يحتاج إعادة أو تدخلًا. طابور عمليات صادرة (Outbox) يحفظ نيات كتابة بترتيبها ومعرفات عدم تكرار، فيُعاد تشغيله بعد قتل عملية أو إعادة تشغيل جهاز دون فقد أو تكرار. حذف محلي علامة قبر (Tombstone) حتى يؤكد خادم الحذف لا اختفاء صامت يعود بالمزامنة.",
      "WorkManager عمل خلفي مضمون مؤجل: يجدول مزامنة بشروط (شبكة متصلة، شحن، خمول) وتراجع عند فشل، وينجو من إعادة تشغيل جهاز، ويحترم قيود بطارية نظام. عمل فريد (Unique Work) يمنع مزامنات متوازية متضاربة بسياسة إبقاء أو استبدال. عمل فوري قصير في كوروتينة شاشة، وعمل مضمون مؤجل في WorkManager، وخدمة أمامية لعمل طويل مرئي للمستخدم في درس الخلفية.",
      "تعارضات حتمية عند تحرير دون اتصال من جهازين: سياسة معلنة تحسمها: خادم يفوز لبيانات مرجعية، وأحدث زمنيًا لملاحظات شخصية، ودمج حقول لملف بعناصر مستقلة، وتدخل مستخدم لبيانات حرجة. سياسة صامتة عشوائية تفقد بيانات بلا أثر؛ سياسة موثقة مختبرة تحفظ ثقة. وعرض قدم البيانات وحالة مزامنة للمستخدم صدق منتج لا اعتراف ضعف.",
    ],
    explanationEn: [
      "Offline-first inverts traditional data flow: UI always reads the local database, appearing instantly with latest data; network updates the database in background, and the database emits live updates to UI. A user write saves locally immediately as pending-sync and uploads when network returns. The result is a fast honest app in all connectivity conditions, not loading screens and blanks at the first tunnel.",
      "Per-record or per-operation sync state: clean synced, pending upload, conflicted edited locally and on server, failed needing retry or intervention. An outbox queue stores write intents in order with idempotency IDs, replaying after process death or device restart without loss or duplication. Local deletion is a tombstone until the server confirms deletion, not a silent disappearance resurrecting on sync.",
      "WorkManager is guaranteed deferrable background work: it schedules sync with constraints (connected network, charging, idle) and failure backoff, survives device restart, and respects system battery limits. Unique work prevents conflicting parallel syncs with keep or replace policy. Immediate short work in a screen coroutine, guaranteed deferred work in WorkManager, and a foreground service for long user-visible work in the background lesson.",
      "Conflicts are inevitable editing offline from two devices: a declared policy resolves them—server wins for reference data, latest-timestamp for personal notes, field merge for profiles with independent items, user intervention for critical data. A silent random policy loses data without trace; a documented tested policy preserves trust. Showing data age and sync state to users is product honesty, not an admission of weakness.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الطوابير والتعارضات، هذا مستودع يقرأ قاعدة محلية فورًا ويحدّثها من شبكة في الخلفية. اقطع الشبكة ولاحظ بقاء البيانات.",
          ],
          en: [
            "Before queues and conflicts, here is a repository reading the local database instantly and updating it from network in background. Cut the network and watch data remain.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "class LessonRepository(\n    private val dao: LessonDao,\n    private val api: LessonApi,\n) {\n    fun lessons(): Flow<List<LessonEntity>> = dao.observeAll()\n\n    suspend fun refresh() {\n        val remote = api.lessons()\n        dao.replaceAll(remote.map { it.toEntity() })\n    }\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `LessonRepository(dao, api)` مستودع يجمع قاعدة محلية وشبكة خلف واجهة واحدة. (2) `lessons(): Flow` قراءة واجهة من قاعدة محلية فورًا بلا انتظار شبكة. (3) `refresh()` تحديث خلفي يجلب من شبكة عند توفرها. (4) `api.lessons()` نداء شبكة معلق قد يفشل دون مساس بالبيانات المحلية المعروضة. (5) `dao.replaceAll(...)` كتابة ذرية في قاعدة فتبث تدفقها تحديثًا حيًا للواجهة. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `LessonRepository(dao, api)` gathers local database and network behind one interface. (2) `lessons(): Flow` is UI reading from the local database instantly without waiting for network. (3) `refresh()` is background update fetching from network when available. (4) `api.lessons()` is a suspend network call that may fail without touching displayed local data. (5) `dao.replaceAll(...)` writes atomically to the database, whose flow emits a live UI update. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "قائمة فورية من قاعدة محلية تتحدث عند وصول شبكة",
        },
      },
      {
        title: {
          ar: "طابور صادر وحالة مزامنة لكل سجل",
          en: "Outbox queue and per-record sync state",
        },
        paragraphs: {
          ar: [
            "كتابة دون اتصال تُحفظ محليًا فورًا مع عملية صادرة في طابور Outbox: نوع عملية ومعرف سجل وحمولة ومفتاح عدم تكرار وحالة محاولات. مزامنة ترفع العمليات بترتيبها وتؤكد كلًا فتحذفه من الطابور وتعلّم السجل نظيفًا. قتل عملية أو إعادة تشغيل لا يفقد نية كتابة لأن الطابور في قاعدة دائمة لا ذاكرة.",
            "حذف علامة قبر تخفي السجل محليًا وتبقيه حتى تأكيد خادم، فلا تعيده مزامنة قادمة من خادم لم يعلم بعد. وفشل رفع متكرر بحالة فاشلة ورسالة وإعادة يدوية بدل حلقة صامتة تستنزف بطارية.",
          ],
          en: [
            "An offline write saves locally immediately with an outbox operation: operation type, record ID, payload, idempotency key, and attempt state. Sync uploads operations in order, confirming each, deleting it from the queue, and marking the record clean. Process death or restart loses no write intent because the queue is in a durable database, not memory.",
            "Deletion is a tombstone hiding the record locally and keeping it until server confirmation, so a coming sync from an uninformed server does not resurrect it. Repeated upload failure gets a failed state, message, and manual retry instead of a silent battery-draining loop.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Entity(tableName = "outbox")\ndata class OutboxEntity(\n    @PrimaryKey val operationId: String, // مفتاح عدم تكرار\n    val recordId: Int,\n    val type: String, // CREATE / UPDATE / DELETE\n    val payloadJson: String,\n    val attempts: Int = 0,\n)',
          explanation: {
            ar: "عملية صادرة دائمة بمفتاح عدم تكرار: إعادة رفع بعد انقطاع لا تكرر إنشاء على الخادم.",
            en: "A durable outbox operation with an idempotency key: re-upload after interruption does not duplicate creation on the server.",
          },
          expectedOutput: "كتابة دون اتصال محفوظة نيةً تنتظر رفعًا آمنًا",
        },
        table: {
          title: {
            ar: "قرار: سياسة تعارض بحسب البيانات",
            en: "Decision: conflict policy by data",
          },
          headers: {
            ar: ["البيانات", "السياسة", "لماذا"],
            en: ["Data", "Policy", "Why"],
          },
          rows: [
            {
              cellsAr: ["مرجعية خادم (أسعار)", "خادم يفوز", "مصدر حقيقة خارجي"],
              cellsEn: [
                "Server reference (prices)",
                "Server wins",
                "External source of truth",
              ],
            },
            {
              cellsAr: [
                "ملاحظات شخصية",
                "أحدث زمنيًا يفوز",
                "تحرير أخير قصد أخير غالبًا",
              ],
              cellsEn: [
                "Personal notes",
                "Latest timestamp wins",
                "Last edit is usually last intent",
              ],
            },
            {
              cellsAr: [
                "ملف بحقول مستقلة",
                "دمج حقول",
                "تعديلات لا تتصادم فعلًا",
              ],
              cellsEn: [
                "Profile with independent fields",
                "Field merge",
                "Edits do not truly collide",
              ],
            },
            {
              cellsAr: [
                "بيانات حرجة مالية",
                "تدخل مستخدم",
                "فقد صامت غير مقبول",
              ],
              cellsEn: [
                "Critical financial data",
                "User intervention",
                "Silent loss unacceptable",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف محلي صامت يعود بالمزامنة",
            en: "Warning: silent local deletion resurrects on sync",
          },
          body: {
            ar: "سجل محذوف محليًا بلا علامة قبر يعيده خادم لم يعلم بالحذف؛ قبر حتى تأكيد خادم دائمًا.",
            en: "A locally deleted record without a tombstone is restored by a server unaware of deletion; tombstone until server confirmation always.",
          },
        },
      },
      {
        title: {
          ar: "WorkManager بشروط وتراجع وعمل فريد",
          en: "WorkManager with constraints, backoff, and unique work",
        },
        paragraphs: {
          ar: [
            "عامل مزامنة (CoroutineWorker) يرفع طابورًا صادرًا ويجلب تحديثات، ويعيد نجاحًا أو إعادة محاولة أو فشلًا نهائيًا بحسب خطأ: شبكة عابرة إعادة بتراجع، وبيانات فاسدة فشل نهائي برسالة. شروط شبكة متصلة تمنع محاولات محكوم عليها، وتراجع أسي يباعد محاولات عند خادم متعثر.",
            "عمل فريد باسم مزامنة بسياسة إبقاء يمنع نسخًا متوازية تتضارب على طابور واحد، واستبدال عند طلب مزامنة فورية أحدث. جدولة دورية بحد أدنى زمني نظامي لمزامنة خلفية، وفورية عند عودة اتصال أو كتابة محلية مهمة. بطارية مستخدم أمانة: شروط وتراجع وعمل فريد احترام لها.",
          ],
          en: [
            "A sync worker (CoroutineWorker) uploads the outbox and fetches updates, returning success, retry, or permanent failure by error: transient network retries with backoff; corrupt data fails permanently with a message. Connected-network constraints prevent doomed attempts; exponential backoff spaces attempts against a struggling server.",
            "Unique work named sync with keep policy prevents parallel copies conflicting on one queue; replace when a fresher immediate sync is requested. Periodic scheduling with a system minimum interval for background sync, and immediate on connectivity return or important local write. User battery is a trust: constraints, backoff, and unique work respect it.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val syncRequest = OneTimeWorkRequestBuilder<SyncWorker>()\n    .setConstraints(Constraints.Builder()\n        .setRequiredNetworkType(NetworkType.CONNECTED)\n        .build())\n    .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 30, TimeUnit.SECONDS)\n    .build()\nWorkManager.getInstance(context).enqueueUniqueWork(\n    "sync", ExistingWorkPolicy.KEEP, syncRequest)',
          explanation: {
            ar: "مزامنة مشروطة بشبكة وبتراجع أسي وعمل فريد يمنع تضارب نسخ متوازية على طابور واحد.",
            en: "Sync constrained to network with exponential backoff and unique work preventing parallel-copy conflict on one queue.",
          },
          expectedOutput: "مزامنة مضمونة عند عودة شبكة بلا نسخ متضاربة",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد محاولة العابر وافشل النهائي بصدق",
            en: "Tip: retry the transient, fail the permanent honestly",
          },
          body: {
            ar: "مهلة شبكة إعادة بتراجع، وبيانات فاسدة أو رفض أعمال فشل نهائي برسالة؛ خلطهما حلقة بطارية أو فقد صامت.",
            en: "Network timeout retries with backoff; corrupt data or business rejection fails permanently with a message. Mixing them is a battery loop or silent loss.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة تقرأ شبكة مباشرة وتفرغ دون اتصال",
          en: "Mistake: UI reading network directly, emptying offline",
        },
        body: {
          ar: "نفق واحد يفرغ تطبيقًا؛ قاعدة محلية مصدر حقيقة وشبكة تحدّثها خلفيًا.",
          en: "One tunnel empties an app; local database is source of truth, network updates it in background.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزامنات متوازية تتضارب على طابور",
          en: "Mistake: parallel syncs conflicting on one queue",
        },
        body: {
          ar: "نسخ متزامنة تكرر رفعًا وتفسد حالة؛ عمل فريد بسياسة معلنة دائمًا.",
          en: "Concurrent copies duplicate uploads and corrupt state; unique work with declared policy always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعارض يُحسم صامتًا عشوائيًا",
          en: "Mistake: conflict resolved silently at random",
        },
        body: {
          ar: "بيانات تضيع بلا أثر أو تفسير؛ سياسة موثقة مختبرة بحسب طبيعة بيانات.",
          en: "Data vanishes without trace or explanation; a documented tested policy by data nature.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مستودع دروس دون اتصال أولًا",
          en: "Exercise: offline-first lessons repository",
        },
        prompt: {
          ar: "ابنِ مستودعًا يقرأ Room فورًا ويحدّث من شبكة خلفيًا ويعرض قدم بيانات وحالة مزامنة، واختبر وضع طيران.",
          en: "Build a repository reading Room instantly, updating from network in background, showing data age and sync state; test in airplane mode.",
        },
        requirements: {
          ar: ["بيانات تظهر فورًا دون شبكة.", "حالة مزامنة صادقة لا فراغ محيّر."],
          en: [
            "Data appears instantly without network.",
            "Honest sync state, no confusing blank.",
          ],
        },
        hint: {
          ar: "واجهة تقرأ قاعدة وشبكة تكتب قاعدة فقط.",
          en: "UI reads database; network writes database only.",
        },
        solution: {
          language: "kotlin",
          code: "class LessonRepository(private val dao: LessonDao, private val api: LessonApi) {\n    val lessons = dao.observeAll()\n    suspend fun refresh(): Result<Unit> = runCatching {\n        dao.replaceAll(api.lessons().map { it.toEntity() })\n    }\n}",
          explanation: {
            ar: "قراءة محلية حية وتحديث شبكة يفشل دون مساس بالمعروض.",
            en: "Live local reading; network update failing without touching displayed data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مزامنة WorkManager بطابور صادر",
          en: "Exercise: WorkManager sync with outbox",
        },
        prompt: {
          ar: "جدول مزامنة فريدة مشروطة بشبكة ترفع طابور عمليات بتراجع، واختبر كتابة دون اتصال ثم عودة شبكة.",
          en: "Schedule unique network-constrained sync uploading an operation queue with backoff; test offline write then network return.",
        },
        requirements: {
          ar: [
            "كتابة دون اتصال تُرفع مرة واحدة عند عودة شبكة.",
            "لا مزامنتان متوازيتان على طابور واحد.",
          ],
          en: [
            "Offline write uploads exactly once when network returns.",
            "No two parallel syncs on one queue.",
          ],
        },
        hint: {
          ar: "عمل فريد ومفتاح عدم تكرار لكل عملية صادرة.",
          en: "Unique work and an idempotency key per outbox operation.",
        },
        solution: {
          language: "kotlin",
          code: "class SyncWorker(ctx: Context, params: WorkerParameters) :\n    CoroutineWorker(ctx, params) {\n    override suspend fun doWork(): Result =\n        try { syncOutbox(); Result.success() }\n        catch (e: IOException) { Result.retry() }\n}",
          explanation: {
            ar: "عامل يعيد محاولة عابر شبكة وينجح عند اكتمال رفع طابور.",
            en: "A worker retrying transient network and succeeding on queue upload completion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة محلية مصدر حقيقة واجهة، وشبكة تحدّثها في الخلفية.",
      "كتابة دون اتصال محلية فورًا بطابور صادر دائم ومفتاح عدم تكرار.",
      "حذف علامة قبر حتى تأكيد خادم لا اختفاء صامت.",
      "WorkManager مزامنة مضمونة بشروط وتراجع وعمل فريد.",
      "تعارض بسياسة معلنة مختبرة وحالة مزامنة صادقة للمستخدم.",
    ],
    takeawaysEn: [
      "Local database is UI source of truth; network updates it in background.",
      "Offline writes save locally instantly with a durable outbox and idempotency key.",
      "Deletion is a tombstone until server confirmation, not silent disappearance.",
      "WorkManager guaranteed sync with constraints, backoff, and unique work.",
      "Conflicts by declared tested policy and honest sync state for users.",
    ],
    glossary: [
      {
        term: "دون اتصال أولًا (Offline-First)",
        definition: {
          ar: "قاعدة محلية مصدر حقيقة وشبكة تحدّثها خلفيًا.",
          en: "Local database as source of truth, network updating it in background.",
        },
      },
      {
        term: "الطابور الصادر (Outbox)",
        definition: {
          ar: "عمليات كتابة دائمة تنتظر رفعًا بترتيبها.",
          en: "Durable write operations awaiting ordered upload.",
        },
      },
      {
        term: "علامة القبر (Tombstone)",
        definition: {
          ar: "حذف محلي محفوظ حتى تأكيد خادم.",
          en: "Local deletion kept until server confirmation.",
        },
      },
      {
        term: "العمل الفريد (Unique Work)",
        definition: {
          ar: "جدولة تمنع نسخ عمل متوازية متضاربة.",
          en: "Scheduling preventing conflicting parallel work copies.",
        },
      },
      {
        term: "شرط العمل (Work Constraint)",
        definition: {
          ar: "متطلب شبكة أو شحن لبدء عمل خلفي.",
          en: "Network or charging requirement to start background work.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Entity(tableName = "outbox")\ndata class OutboxEntity(\n    @PrimaryKey val operationId: String, // مفتاح عدم تكرار\n    val recordId: Int,\n    val type: String, // CREATE / UPDATE / DELETE\n    val payloadJson: String,\n    val attempts: Int = 0,\n)',
    quiz: [
      {
        questionAr:
          "تطبيق يفرغ تمامًا في نفق بلا شبكة رغم بيانات أمس. معمارية علاج؟",
        questionEn:
          "An app empties completely in a tunnel despite yesterday's data. Architectural cure?",
        optionsAr: [
          "شاشة تحميل أطول في النفق",
          "دون اتصال أولًا: واجهة تقرأ قاعدة محلية وشبكة تحدّثها",
          "منع استخدام التطبيق دون شبكة",
          "نسخ بيانات في متغيرات عامة",
        ],
        optionsEn: [
          "Longer loading screen in tunnels",
          "Offline-first: UI reads local database, network updates it",
          "Forbid app use without network",
          "Copy data into global variables",
        ],
        answer: 1,
        explanationAr: "مصدر حقيقة محلي يجعل الاتصال تحسينًا لا شرط حياة.",
        explanationEn:
          "A local source of truth makes connectivity an enhancement, not a life condition.",
      },
      {
        questionAr: "سجل محذوف دون اتصال عاد بعد مزامنة. سبب وعلاج؟",
        questionEn:
          "An offline-deleted record returned after sync. Cause and cure?",
        optionsAr: [
          "الخادم يعيد المحذوف عمدًا دائمًا",
          "الحذف ممنوع دون اتصال نهائيًا",
          "حذف صامت بلا علامة قبر؛ قبر حتى تأكيد خادم",
          "القاعدة تحتاج حذفًا مدمرًا",
        ],
        optionsEn: [
          "The server always resurrects deletions deliberately",
          "Deletion is forbidden offline entirely",
          "Silent deletion without tombstone; tombstone until server confirmation",
          "The database needs destructive migration",
        ],
        answer: 2,
        explanationAr: "نية حذف يجب أن تسافر للخادم كعملية صادرة.",
        explanationEn:
          "Deletion intent must travel to the server as an outbox operation.",
      },
      {
        questionAr: "مزامنتان متوازيتان رفعتا عملية مرتين. ضمانتان؟",
        questionEn:
          "Two parallel syncs uploaded an operation twice. Two guarantees?",
        optionsAr: [
          "مزامنة أسرع تتجاوز الأخرى",
          "حذف طابور بعد كل محاولة",
          "شبكة أقوى تمنع التكرار",
          "عمل فريد ومفتاح عدم تكرار لكل عملية صادرة",
        ],
        optionsEn: [
          "Faster sync overtaking the other",
          "Delete the queue after each attempt",
          "Stronger network prevents duplication",
          "Unique work and an idempotency key per outbox operation",
        ],
        answer: 3,
        explanationAr: "وحدة جدولة وعدم تكرار خادم يمنعان ازدواجًا.",
        explanationEn:
          "Scheduling uniqueness and server idempotency prevent duplication.",
      },
      {
        questionAr: "تحرير ملاحظة من جهازين دون اتصال تعارض. حسم مهني؟",
        questionEn:
          "Note editing from two offline devices conflicted. Professional resolution?",
        optionsAr: [
          "سياسة معلنة مختبرة كأحدث زمنيًا مع أثر قابل للتفسير",
          "أول واصل يفوز صامتًا دائمًا بلا توثيق",
          "حذف النسختين عند تعارض",
          "منع تحرير دون اتصال نهائيًا",
        ],
        optionsEn: [
          "Declared tested policy like latest-timestamp with explainable trace",
          "First arrival silently wins always undocumented",
          "Delete both versions on conflict",
          "Forbid offline editing entirely",
        ],
        answer: 0,
        explanationAr: "تعارض حتمي يحتاج سياسة موثقة لا عشوائية صامتة.",
        explanationEn:
          "Inevitable conflict needs a documented policy, not silent randomness.",
      },
    ],
  },
  {
    slug: "dependency-injection-hilt-modularization",
    titleAr:
      "حقن التبعيات بـHilt (Dependency Injection) وتقسيم الوحدات (Modularization)",
    titleEn: "Dependency injection with Hilt and modularization",
    summaryAr:
      "تطبيق يكبر يحتاج تجميع تبعيات منضبطًا لا إنشاءات متناثرة: حقن تبعيات يمرر مستودعات وخدمات لمن يحتاجها بنطاقات عمر واضحة، وHilt يولّد التجميع بفحص ترجمة، ووحدات Gradle تقسم مشروعًا ضخمًا لبناء متوازٍ وحدود معمارية مفروضة. هذا الدرس يبني هيكل تطبيق قابل للنمو والاختبار بلا خدمة موقع عالمية هشة.",
    summaryEn:
      "A growing app needs disciplined dependency assembly, not scattered construction: dependency injection passes repositories and services to consumers with clear lifetimes, Hilt generates assembly with compile-time checking, and Gradle modules split a huge project for parallel builds and enforced architecture boundaries. This lesson builds a growth- and test-ready app structure without a fragile global service locator.",
    duration: "85 دقيقة",
    source:
      "https://developer.android.com/training/dependency-injection/hilt-android",
    prerequisitesAr: [
      "دروس معمارية MVVM ومستودع دون اتصال أولًا.",
      "واجهات Kotlin وأصناف من درس الأساسيات.",
    ],
    prerequisitesEn: [
      "MVVM architecture and offline-first repository lessons.",
      "Kotlin interfaces and classes from the essentials lesson.",
    ],
    objectivesAr: [
      "شرح حقن تبعيات مقابل إنشاء داخلي وموقع خدمة عالمي وآثار اختبار.",
      "بناء رسم Hilt: تطبيق ونشاط وViewModel ووحدات توفير وربط واجهات.",
      "اختيار نطاقات عمر: Singleton ونشاط وViewModel بحسب طبيعة تبعية.",
      "استبدال تبعيات بوهميات في اختبارات دون لمس شيفرة إنتاج.",
      "تقسيم مشروع لوحدات Gradle بحدود طبقات وبناء متوازٍ مدروس.",
    ],
    objectivesEn: [
      "Explain dependency injection versus internal construction and global service locator, with test effects.",
      "Build a Hilt graph: application, activity, ViewModel, provider modules, and interface bindings.",
      "Choose lifetimes: Singleton, activity, and ViewModel by dependency nature.",
      "Replace dependencies with fakes in tests without touching production code.",
      "Split a project into Gradle modules with layer boundaries and considered parallel builds.",
    ],
    explanationAr: [
      "حقن التبعيات (Dependency Injection) تمرير ما يحتاجه صنف من خارجه عبر منشئه بدل إنشائه داخليًا أو جلبه من موقع خدمة عالمي. ViewModel يستقبل مستودعًا واجهة فيُختبر بوهمي، ومستودع يستقبل DAO وAPI فيُستبدل مصدراه. إنشاء داخلي يربط صنفًا بتنفيذ محدد وشبكة حقيقية في كل اختبار، وموقع خدمة عالمي يخفي تبعيات حقيقية فتنهار اختبارات بترتيب إعداد غامض.",
      "Hilt إطار حقن فوق Dagger يولّد رسم تجميع بفحص ترجمة: تطبيق موسوم، وأنشطة وشظايا نقاط دخول، وViewModel محقون، ووحدات (Modules) توفر ما لا يُنشأ بمنشئ كقاعدة بيانات وعميل شبكة، وربط واجهة بتنفيذها. خطأ تبعية مفقودة يظهر وقت ترجمة لا انهيار تشغيل عند مستخدم. حقن منشئ افتراضي، وحقن حقول لنقاط دخول إطار فقط.",
      "نطاقات العمر (Scopes) قرار ذاكرة واتساق: Singleton لعميل شبكة وقاعدة ومستودع واحد طوال عملية، ونطاق نشاط لما يموت بموت شاشة، وViewModel لما يعيش عمر وجهة. تبعية قصيرة العمر محتجزة في Singleton تتسرب ذاكرة شاشة، وتبعية ثقيلة تُنشأ لكل شاشة تهدر موارد وتضارب حالة. كل تبعية عمر معلن مبرر.",
      "تقسيم وحدات Gradle عند نمو مشروع: وحدات ميزات وبيانات وتصميم مشترك بحدود اعتماد مفروضة بالمترجم، وبناء متوازٍ وتخزين مؤقت أسرع، وفرق تعمل بلا تصادم. تقسيم مبكر مفرط لمشروع صغير كلفة إعداد بلا عائد؛ قاعدة عملية: وحدة تطبيق واحدة حتى يؤلم زمن بناء أو حدود طبقات، ثم تقسيم بميزات وطبقات واضحة لا بكل صنف.",
    ],
    explanationEn: [
      "Dependency injection passes what a class needs from outside via its constructor instead of constructing it internally or fetching from a global service locator. A ViewModel receives a repository interface and tests with a fake; a repository receives DAO and API with replaceable sources. Internal construction couples a class to a specific implementation and real network in every test; a global service locator hides real dependencies so tests collapse on mysterious setup order.",
      "Hilt is an injection framework over Dagger generating an assembly graph with compile-time checking: annotated application, activities/fragments as entry points, injected ViewModels, modules providing what constructors cannot create like database and network client, and interface-to-implementation bindings. A missing dependency error appears at compile time, not a runtime crash for users. Constructor injection by default; field injection only for framework entry points.",
      "Scopes are a memory and consistency decision: Singleton for one network client, database, and repository per process; activity scope for what dies with a screen; ViewModel scope for destination lifetime. A short-lived dependency retained in a Singleton leaks screen memory; a heavy dependency created per screen wastes resources and conflicts state. Every dependency has a declared justified lifetime.",
      "Gradle modularization as a project grows: feature, data, and shared-design modules with compiler-enforced dependency boundaries, parallel builds and faster caching, and teams working without collision. Excessive early splitting of a small project is setup cost without return; practical rule: one app module until build time or layer boundaries hurt, then split by clear features and layers, not per class.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل Hilt، هذا حقن يدوي بسيط: ViewModel يستقبل مستودعًا من منشئه. لاحظ سهولة استبداله بوهمي في اختبار.",
          ],
          en: [
            "Before Hilt, here is simple manual injection: a ViewModel receiving a repository via its constructor. Notice how easily a fake replaces it in tests.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "class LessonsViewModel(\n    private val repo: LessonRepository\n) : ViewModel() {\n    val lessons = repo.lessons()\n}\n\n// إنتاج: مستودع حقيقي بقاعدة وشبكة\n// اختبار: مستودع وهمي ببيانات مضبوطة\nval vm = LessonsViewModel(FakeLessonRepository())",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `LessonsViewModel(repo)` تبعية تمر عبر المنشئ معلنة لا مخفية. (2) `repo: LessonRepository` واجهة لا تنفيذ محدد فيرتبط ViewModel بعقد فقط. (3) `repo.lessons()` استخدام تبعية محقونة بلا إنشاء داخلي أو موقع عالمي. (4) تعليق الإنتاج والاختبار يوضح استبدال تنفيذ بلا لمس ViewModel. (5) `FakeLessonRepository()` وهمي اختبار ببيانات مضبوطة حتمية. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `LessonsViewModel(repo)` passes a dependency via constructor, declared not hidden. (2) `repo: LessonRepository` is an interface, not a specific implementation; ViewModel binds to a contract only. (3) `repo.lessons()` uses the injected dependency without internal construction or a global locator. (4) The production/test comment shows swapping implementation without touching the ViewModel. (5) `FakeLessonRepository()` is a test fake with deterministic controlled data. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "ViewModel واحد يعمل بإنتاج واختبار بتبعية مستبدلة",
        },
      },
      {
        title: {
          ar: "رسم Hilt: وحدات توفير وربط واجهات",
          en: "Hilt graph: provider modules and interface bindings",
        },
        paragraphs: {
          ar: [
            "ما له منشئ محقون يبنيه Hilt تلقائيًا، وما يحتاج بناءً خاصًا كقاعدة Room وعميل OkHttp توفره وحدة بوسم Provides ونطاق Singleton. ربط واجهة مستودع بتنفيذها بوسم Binds في وحدة مجردة. نقاط دخول AndroidEntryPoint للنشاط والشظية، وHiltViewModel لViewModel محقون يستقبله Compose تلقائيًا.",
            "رسم تبعيات يفحصه المترجم: دورة تبعيات أو مفقود أو نطاق متضارب أخطاء ترجمة واضحة العنوان. مؤهلات (Qualifiers) تميز تنفيذين لنوع واحد كعميل شبكة مصادق وآخر عام. لا تفرط وحدات لكل صنف؛ وحدة لكل مجال تجميع متماسك.",
          ],
          en: [
            "What has an injected constructor Hilt builds automatically; what needs special construction like Room database and OkHttp client is provided by a module with Provides and Singleton scope. Binding a repository interface to its implementation uses Binds in an abstract module. AndroidEntryPoint for activity/fragment entry points; HiltViewModel for an injected ViewModel Compose receives automatically.",
            "The dependency graph is compiler-checked: a dependency cycle, missing binding, or conflicting scope are compile errors with clear addresses. Qualifiers distinguish two implementations of one type, like authenticated versus public network clients. Do not over-module per class; one module per coherent assembly domain.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Module\n@InstallIn(SingletonComponent::class)\nobject DataModule {\n    @Provides @Singleton\n    fun database(@ApplicationContext ctx: Context): AppDatabase =\n        Room.databaseBuilder(ctx, AppDatabase::class.java, "app.db")\n            .addMigrations(MIGRATION_1_2).build()\n\n    @Provides @Singleton\n    fun lessonDao(db: AppDatabase): LessonDao = db.lessonDao()\n}',
          explanation: {
            ar: "وحدة توفر قاعدة وDAO بنطاق Singleton واحد طوال عملية؛ كل مستهلك يستقبل النسخة نفسها المتسقة.",
            en: "A module providing database and DAO in one Singleton scope per process; every consumer receives the same consistent instance.",
          },
          expectedOutput: "قاعدة واحدة محقونة لكل مستهلكيها باتساق",
        },
        table: {
          title: {
            ar: "قرار: نطاق عمر تبعية",
            en: "Decision: dependency lifetime scope",
          },
          headers: {
            ar: ["التبعية", "النطاق", "لماذا"],
            en: ["Dependency", "Scope", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عميل شبكة وقاعدة ومستودع",
                "Singleton عملية",
                "نسخة واحدة متسقة ثقيلة",
              ],
              cellsEn: [
                "Network client, database, repository",
                "Process Singleton",
                "One consistent heavy instance",
              ],
            },
            {
              cellsAr: [
                "حالة شاشة ومنطقها",
                "ViewModel وجهة",
                "يموت بمغادرة وجهة نهائيًا",
              ],
              cellsEn: [
                "Screen state and logic",
                "Destination ViewModel",
                "Dies finally leaving destination",
              ],
            },
            {
              cellsAr: ["مساعد عرض نشاط", "نطاق نشاط", "يموت بموت شاشته"],
              cellsEn: [
                "Activity display helper",
                "Activity scope",
                "Dies with its screen",
              ],
            },
            {
              cellsAr: ["كائن قيمة خفيف", "بلا نطاق", "ينشأ عند كل طلب رخيصًا"],
              cellsEn: [
                "Lightweight value object",
                "Unscoped",
                "Created per request cheaply",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: Singleton يحتجز شاشة يتسرب ذاكرة",
            en: "Warning: a Singleton retaining a screen leaks memory",
          },
          body: {
            ar: "تبعية عمر عملية تحمل مرجع نشاط أو عرض تمنع جمع شاشة ميتة؛ نطاقات قصيرة لما يرتبط بشاشة.",
            en: "A process-lifetime dependency holding an activity/view reference prevents collecting a dead screen; short scopes for screen-bound things.",
          },
        },
      },
      {
        title: {
          ar: "وحدات Gradle بحدود مفروضة عند الحاجة",
          en: "Gradle modules with enforced boundaries when needed",
        },
        paragraphs: {
          ar: [
            "وحدة ميزة تعتمد تصميمًا مشتركًا وواجهات بيانات لا تنفيذ ميزة أخرى، ووحدة بيانات تخفي Room وRetrofit خلف مستودعات، ووحدة تطبيق تجمع الكل. مترجم Gradle يفرض حدودًا فلا تتسرب طبقة لطبقة بلا اعتماد معلن. بناء متوازٍ وتخزين وحدات لم تتغير يسرعان مشروعًا ضخمًا وفرقًا متوازية.",
            "كلفة تقسيم إعداد واعتماديات وإصدارات مكتبات موحدة بكتالوج إصدارات. مشروع صغير بوحدة واحدة وحدود حزم منضبطة أسرع تطويرًا؛ قسّم عندما يؤلم زمن بناء أو تصادم فرق أو حدود طبقات تنتهك بلا رادع مترجم.",
          ],
          en: [
            "A feature module depends on shared design and data interfaces, not another feature's implementation; a data module hides Room and Retrofit behind repositories; an app module assembles all. The Gradle compiler enforces boundaries so layers do not leak without declared dependency. Parallel builds and caching unchanged modules speed a huge project and parallel teams.",
            "Splitting cost is setup, dependencies, and unified library versions via a version catalog. A small project with one module and disciplined package boundaries develops faster; split when build time, team collision, or layer-boundary violations without compiler deterrent hurt.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '// settings.gradle.kts\ninclude(":app", ":feature:lessons", ":core:data", ":core:design")\n\n// feature:lessons يعتمد core:data وcore:design\n// لا يعتمد تنفيذ ميزة أخرى ولا Room مباشرة',
          explanation: {
            ar: "خريطة وحدات بحدود اعتماد معلنة؛ مترجم يمنع تسرب طبقة لتنفيذ ميزة أخرى خفية.",
            en: "A module map with declared dependency boundaries; the compiler prevents a layer secretly leaking into another feature's implementation.",
          },
          expectedOutput: "مشروع مقسم بحدود مفروضة وبناء متوازٍ",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قسّم عند ألم مثبت لا حماس معماري",
            en: "Tip: split on proven pain, not architectural enthusiasm",
          },
          body: {
            ar: "زمن بناء وتصادم فرق وانتهاك حدود أسباب تقسيم؛ مشروع صغير بوحدة منضبطة أسرع وصولًا لمنتج.",
            en: "Build time, team collision, and boundary violations are split reasons; a small disciplined single module reaches product faster.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موقع خدمة عالمي يخفي تبعيات",
          en: "Mistake: global service locator hiding dependencies",
        },
        body: {
          ar: "صنف يبدو بلا تبعيات وينهار اختباره بترتيب إعداد غامض؛ حقن منشئ معلن دائمًا.",
          en: "A class looks dependency-free and its test collapses on mysterious setup order; declared constructor injection always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Singleton يحتجز مرجع شاشة",
          en: "Mistake: Singleton retaining a screen reference",
        },
        body: {
          ar: "ذاكرة شاشة ميتة لا تُجمع طوال عملية؛ نطاق عمر بحسب طبيعة تبعية.",
          en: "Dead screen memory never collects per process; lifetime scope by dependency nature.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم وحدات مفرط لمشروع صغير",
          en: "Mistake: excessive modularization of a small project",
        },
        body: {
          ar: "كلفة إعداد واعتماديات بلا عائد بناء أو حدود؛ وحدة منضبطة حتى يؤلم سبب مثبت.",
          en: "Setup and dependency cost without build/boundary return; one disciplined module until a proven reason hurts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حقن Hilt لشاشة دروس",
          en: "Exercise: Hilt injection for a lessons screen",
        },
        prompt: {
          ar: "حوّل تجميعًا يدويًا لHilt: وحدة بيانات Singleton وربط مستودع وViewModel محقون وشاشة تستقبله.",
          en: "Convert manual assembly to Hilt: Singleton data module, repository binding, injected ViewModel, and a screen receiving it.",
        },
        requirements: {
          ar: [
            "خطأ تبعية مفقودة يظهر ترجمة لا تشغيلًا.",
            "قاعدة وعميل شبكة نسخة Singleton واحدة.",
          ],
          en: [
            "Missing dependency error appears at compile time, not runtime.",
            "Database and network client are one Singleton instance.",
          ],
        },
        hint: {
          ar: "Provides لما يُبنى خاصًا وBinds لربط واجهة بتنفيذ.",
          en: "Provides for specially built things; Binds for interface-to-implementation.",
        },
        solution: {
          language: "kotlin",
          code: "@HiltViewModel\nclass LessonsViewModel @Inject constructor(\n    private val repo: LessonRepository\n) : ViewModel()",
          explanation: {
            ar: "ViewModel محقون بمنشئ يبنيه Hilt ويمرره Compose تلقائيًا.",
            en: "A constructor-injected ViewModel Hilt builds and Compose receives automatically.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استبدال تبعية في اختبار",
          en: "Exercise: replacing a dependency in a test",
        },
        prompt: {
          ar: "اختبر ViewModel بمستودع وهمي عبر حقن منشئ دون Hilt، ثم اختبار تكامل Hilt بوحدة اختبار تستبدل شبكة بوهمي.",
          en: "Test a ViewModel with a fake repository via constructor injection without Hilt, then a Hilt integration test with a test module replacing network with a fake.",
        },
        requirements: {
          ar: [
            "اختبار وحدة سريع بلا رسم Hilt كامل.",
            "اختبار تكامل لا يلمس شبكة حقيقية.",
          ],
          en: [
            "Fast unit test without a full Hilt graph.",
            "Integration test touches no real network.",
          ],
        },
        hint: {
          ar: "حقن منشئ يجعل أغلب اختبارات بلا إطار حقن أصلًا.",
          en: "Constructor injection makes most tests need no injection framework at all.",
        },
        solution: {
          language: "kotlin",
          code: "val vm = LessonsViewModel(FakeLessonRepository(listOf(lesson1)))\n// تأكيد حالة شاشة ببيانات وهمية مضبوطة حتميًا",
          explanation: {
            ar: "وهمي منشئ مباشر أسرع اختبار منطق شاشة وأصدقه.",
            en: "A direct constructor fake is the fastest, most honest screen-logic test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حقن منشئ معلن يفصل عقدًا عن تنفيذ ويفتح اختبارًا بوهمي.",
      "Hilt رسم تجميع يفحصه مترجم ووحدات توفير وربط واجهات.",
      "نطاق عمر تبعية قرار ذاكرة واتساق معلن مبرر.",
      "Singleton لا يحتجز شاشة أبدًا؛ قصير العمر لنطاق قصير.",
      "وحدات Gradle عند ألم بناء وحدود مثبت لا حماس مبكر.",
    ],
    takeawaysEn: [
      "Declared constructor injection separates contract from implementation and opens fake testing.",
      "Hilt is a compiler-checked assembly graph with provider modules and interface bindings.",
      "Dependency lifetime scope is a declared justified memory/consistency decision.",
      "A Singleton never retains a screen; short-lived things get short scopes.",
      "Gradle modules on proven build/boundary pain, not early enthusiasm.",
    ],
    glossary: [
      {
        term: "حقن التبعيات (Dependency Injection)",
        definition: {
          ar: "تمرير احتياجات صنف من خارجه عبر منشئه.",
          en: "Passing a class's needs from outside via its constructor.",
        },
      },
      {
        term: "رسم التبعيات (Dependency Graph)",
        definition: {
          ar: "خريطة تبعيات يبنيها إطار حقن ويفحصها مترجم.",
          en: "A dependency map an injection framework builds and compiler checks.",
        },
      },
      {
        term: "النطاق (Scope)",
        definition: {
          ar: "عمر نسخة تبعية: عملية أو نشاط أو وجهة.",
          en: "A dependency instance lifetime: process, activity, or destination.",
        },
      },
      {
        term: "وحدة التوفير (Provider Module)",
        definition: {
          ar: "تعليمات بناء تبعيات لا تُنشأ بمنشئ بسيط.",
          en: "Instructions building dependencies not created by simple constructor.",
        },
      },
      {
        term: "المؤهل (Qualifier)",
        definition: {
          ar: "يميز تنفيذين لنوع تبعية واحد.",
          en: "Distinguishes two implementations of one dependency type.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Module\n@InstallIn(SingletonComponent::class)\nobject DataModule {\n    @Provides @Singleton\n    fun database(@ApplicationContext ctx: Context): AppDatabase =\n        Room.databaseBuilder(ctx, AppDatabase::class.java, "app.db")\n            .addMigrations(MIGRATION_1_2).build()\n\n    @Provides @Singleton\n    fun lessonDao(db: AppDatabase): LessonDao = db.lessonDao()\n}',
    quiz: [
      {
        questionAr:
          "صنف يجلب مستودعه من موقع عالمي واختباره ينهار بترتيب إعداد. علاج؟",
        questionEn:
          "A class fetches its repository from a global locator and its test collapses on setup order. Cure?",
        optionsAr: [
          "موقع عالمي أكبر بكل التبعيات",
          "حذف اختبارات صنف صعب",
          "حقن منشئ بواجهة مستودع معلنة تستبدل بوهمي",
          "شبكة حقيقية في كل اختبار",
        ],
        optionsEn: [
          "A bigger global locator with all dependencies",
          "Delete tests for a hard class",
          "Constructor injection with a declared repository interface replaceable by a fake",
          "Real network in every test",
        ],
        answer: 2,
        explanationAr: "تبعيات معلنة في منشئ قابلة لاستبدال واختبار حتمي.",
        explanationEn:
          "Declared constructor dependencies are replaceable and deterministically testable.",
      },
      {
        questionAr: "Singleton يحتجز مرجع نشاط فتتسرب شاشات ميتة. خطأ نطاق؟",
        questionEn:
          "A Singleton retains an activity reference leaking dead screens. Scope error?",
        optionsAr: [
          "Singleton ممنوع مطلقًا في أندرويد",
          "النشاط يجب أن يعيش طوال عملية",
          "ذاكرة لا تُجمع أبدًا بتصميم",
          "تبعية شاشة قصيرة العمر في نطاق عملية طويل",
        ],
        optionsEn: [
          "Singleton is absolutely forbidden on Android",
          "Activity must live per process",
          "Memory never collects by design",
          "A short-lived screen dependency in a long process scope",
        ],
        answer: 3,
        explanationAr: "عمر تبعية يطابق طبيعتها وشاشتها.",
        explanationEn: "Dependency lifetime matches its nature and screen.",
      },
      {
        questionAr:
          "تبعية مفقودة اكتُشفت انهيار تشغيل عند مستخدم في تجميع يدوي. ميزة Hilt؟",
        questionEn:
          "A missing dependency was discovered as a user runtime crash in manual assembly. Hilt advantage?",
        optionsAr: [
          "رسم يفحصه مترجم فيظهر خطأ وقت ترجمة",
          "Hilt يخفي كل أخطاء تبعيات",
          "لا أخطاء تبعيات في أي تجميع",
          "انهيار تشغيل أسرع تشخيصًا دائمًا",
        ],
        optionsEn: [
          "Compiler-checked graph surfacing the error at compile time",
          "Hilt hides all dependency errors",
          "No dependency errors in any assembly",
          "Runtime crash is always faster to diagnose",
        ],
        answer: 0,
        explanationAr: "فحص ترجمة ينقل اكتشاف خطأ من مستخدم لمطور.",
        explanationEn:
          "Compile checking moves error discovery from user to developer.",
      },
      {
        questionAr: "مشروع صغير قُسم عشرين وحدة فتباطأ تطويره بلا عائد. قاعدة؟",
        questionEn:
          "A small project split into twenty modules slowed development without return. Rule?",
        optionsAr: [
          "وحدات أكثر دائمًا أسرع",
          "تقسيم عند ألم بناء وحدود مثبت لا حماس معماري مبكر",
          "وحدة واحدة ممنوعة في إنتاج",
          "كل صنف وحدة مستقلة مثاليًا",
        ],
        optionsEn: [
          "More modules always faster",
          "Split on proven build/boundary pain, not early architectural enthusiasm",
          "One module is forbidden in production",
          "Every class its own module ideally",
        ],
        answer: 1,
        explanationAr: "كلفة تقسيم تحتاج عائد بناء أو حدود أو فرق مثبتًا.",
        explanationEn:
          "Splitting cost needs proven build, boundary, or team return.",
      },
    ],
  },
  {
    slug: "testing-unit-ui-instrumented-unit-project",
    titleAr:
      "الاختبارات: وحدوية (Unit) وواجهة Compose ومجهزة (Instrumented) ومشروع الوحدة",
    titleEn:
      "Testing: unit, Compose UI, and instrumented tests, and the unit project",
    summaryAr:
      "ثقة إصدار لا تأتي من نقرات يدوية: هرم اختبارات بقاعدة وحدوية سريعة كثيرة، واختبارات واجهة Compose تثبت تفاعلًا، واختبارات مجهزة قليلة على جهاز لمسارات حرجة. هذا الدرس يبني استراتيجية اختبار عملية ببيانات وهمية وحتمية، ويختم وحدة المعمارية والبيانات بمشروع تطبيق دروس دون اتصال أولًا مختبر.",
    summaryEn:
      "Release confidence does not come from manual taps: a test pyramid with many fast unit tests, Compose UI tests proving interaction, and few instrumented on-device tests for critical paths. This lesson builds a practical deterministic testing strategy with fakes, and closes the architecture/data unit with a tested offline-first lessons app project.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/training/testing",
    prerequisitesAr: [
      "دروس وحدة المعمارية والبيانات كلها حتى حقن التبعيات.",
      "ViewModel ومستودع وRoom وشبكة بواجهات قابلة لوهمي.",
    ],
    prerequisitesEn: [
      "All architecture/data unit lessons through dependency injection.",
      "ViewModel, repository, Room, and network with fakeable interfaces.",
    ],
    objectivesAr: [
      "رسم هرم اختبارات وتوزيع جهد بحسب سرعة وثقة وكلفة صيانة.",
      "كتابة اختبارات وحدوية لمنطق وViewModel ومستودع بوهميات حتمية.",
      "كتابة اختبارات واجهة Compose بمعنى دلالي لا إحداثيات هشة.",
      "استخدام اختبارات مجهزة لقاعدة وترحيل ومسارات جهاز حرجة قليلة.",
      "إنجاز مشروع وحدة: تطبيق دروس دون اتصال أولًا بمزامنة واختبارات هرمية.",
    ],
    objectivesEn: [
      "Draw a test pyramid distributing effort by speed, confidence, and maintenance cost.",
      "Write unit tests for logic, ViewModel, and repository with deterministic fakes.",
      "Write Compose UI tests by semantics, not fragile coordinates.",
      "Use instrumented tests for database, migration, and few critical device paths.",
      "Complete the unit project: an offline-first lessons app with sync and pyramid tests.",
    ],
    explanationAr: [
      "هرم الاختبارات توزيع جهد: قاعدة واسعة اختبارات وحدوية سريعة على JVM لمنطق نقي وViewModel ومستودع بوهميات، وطبقة وسطى اختبارات واجهة Compose وتكامل مكونات، وقمة ضيقة اختبارات مجهزة على جهاز أو محاكي لمسارات حرجة كاملة. قلب الهرم باختبارات جهاز بطيئة لكل منطق يجعل مجموعة اختبارات هشة بطيئة تُهمل، وإهمالها يفقد ثقة إصدار.",
      "اختبار وحدوي حتمي: بيانات وهمية مضبوطة، زمن وهمي لمؤقتات وتراجع، ولا شبكة أو قرص حقيقي، وتأكيد حالة أو نتيجة واحدة واضحة لكل اختبار. اختبار كوروتينات بمجدول اختبار يتحكم بزمن افتراضي فلا انتظار حقيقي. وهميات بسيطة مكتوبة يدويًا غالبًا أوضح من أطر محاكاة سحرية لعقود صغيرة.",
      "اختبار واجهة Compose يبحث بمعنى دلالي (نص، وصف محتوى، دور) لا إحداثيات بكسل، وينقر ويكتب ويؤكد ظهور حالة. دلالات جيدة للاختبار هي نفسها إتاحة جيدة لقارئ شاشة؛ اختبار يجبرك على وصف محتوى أيقونة يحسن منتجًا لضعاف بصر. لقطات شاشة اختبارية (Screenshot Tests) تثبت مظهرًا وسمة وRTL بتغيرات مرئية مقصودة فقط.",
      "اختبارات مجهزة على جهاز لقاعدة Room حقيقية وترحيل مخطط وأذونات ومسار شراء أو تسجيل حرج، قليلة مركزة لأنها أبطأ وأهش. مشروع الوحدة يجمع الكل: تطبيق دروس يقرأ Room، يحدّث شبكة وهمية أو حقيقية، يكتب دون اتصال بطابور، يزامن WorkManager، ويُختبر هرميًا من منطق حتى مسار جهاز واحد.",
    ],
    explanationEn: [
      "The test pyramid distributes effort: a wide base of fast JVM unit tests for pure logic, ViewModel, and repository with fakes; a middle layer of Compose UI and component integration tests; and a narrow top of instrumented on-device/emulator tests for complete critical paths. Inverting the pyramid with slow device tests for all logic makes a fragile slow suite that gets neglected, and neglecting it loses release confidence.",
      "A deterministic unit test: controlled fake data, fake time for timers and backoff, no real network or disk, and one clear state/result assertion per test. Coroutine testing with a test scheduler controls virtual time so no real waiting occurs. Simple hand-written fakes are often clearer than magical mocking frameworks for small contracts.",
      "Compose UI tests find by semantics (text, content description, role), not pixel coordinates, then tap, type, and assert state appearance. Good test semantics are the same as good screen-reader accessibility; a test forcing you to describe an icon improves the product for low vision. Screenshot tests pin appearance, theme, and RTL to intended visual changes only.",
      "Instrumented on-device tests cover real Room database, schema migration, permissions, and a critical purchase or signup path—few and focused because they are slower and more fragile. The unit project combines all: a lessons app reading Room, updating from fake or real network, writing offline with an outbox, syncing via WorkManager, tested pyramidally from logic to one device path.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الهرم، هذا اختبار وحدوي صغير لدالة تحقق بريد: مدخل ونتيجة متوقعة بلا جهاز. شغّله ولاحظ سرعته.",
          ],
          en: [
            "Before the pyramid, here is a small unit test for an email validation function: input and expected result without a device. Run it and notice its speed.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'class ValidationTest {\n    @Test\n    fun `email without at sign is invalid`() {\n        val errors = validate(email = "mona", password = "secret123")\n        assertEquals("بريد غير صحيح", errors["email"])\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `class ValidationTest` مجموعة اختبارات وحدوية تعمل على JVM بلا جهاز. (2) `@Test` وسم يعلن دالة اختبار يشغّلها إطار الاختبار. (3) اسم اختبار وصفي بجملة يشرح سلوكًا متوقعًا عند فشل. (4) `validate(...)` نداء منطق نقي بمدخل مضبوط حتمي. (5) `assertEquals` تأكيد نتيجة متوقعة؛ فشل يسمي فرقًا واضحًا. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `class ValidationTest` is a unit-test suite running on JVM without a device. (2) `@Test` marks a test function the test framework runs. (3) A descriptive sentence test name explains expected behavior on failure. (4) `validate(...)` calls pure logic with controlled deterministic input. (5) `assertEquals` asserts an expected result; failure names a clear difference. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "اختبار ناجح في أجزاء ثانية بلا محاكي",
        },
      },
      {
        title: {
          ar: "اختبار ViewModel وكوروتينات بزمن افتراضي",
          en: "Testing ViewModel and coroutines with virtual time",
        },
        paragraphs: {
          ar: [
            "ViewModel بمستودع وهمي تدفق مضبوط: غيّر تدفقًا وأكّد حالة شاشة، أرسل حدثًا وأكّد أثرًا، وكل ذلك بمجدول اختبار يقدّم زمنًا افتراضيًا لمهلات وتراجع وdebounce بلا انتظار حقيقي. اختبار بحث debounce بزمن افتراضي حتمي سريع بدل نوم ثوانٍ هش في مجموعة اختبارات.",
            "تأكيد تسلسل حالات بتدفق مجمّع في اختبار يكشف حالات وسيطة منسية كتحميل لا ينتهي. وهمي بسيط بعقود صغيرة أوضح من محاكاة سحرية؛ محاكاة لما لا تملكه كخدمات خارجية عند حدود فقط.",
          ],
          en: [
            "A ViewModel with a fake repository's controlled flow: change the flow and assert screen state; send an event and assert an effect—all with a test scheduler advancing virtual time for timeouts, backoff, and debounce without real waiting. Testing debounce search with virtual time is deterministic and fast instead of fragile seconds of sleep in a suite.",
            "Asserting state sequences via a collected flow in tests reveals forgotten intermediate states like loading never ending. Simple fakes for small contracts are clearer than magical mocks; mock what you do not own, like external services, at boundaries only.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Test\nfun `search debounces and shows latest results`() = runTest {\n    val repo = FakeLessonRepository()\n    val vm = LessonsViewModel(repo)\n    vm.onQueryChange("kot")\n    advanceTimeBy(300) // زمن افتراضي بلا انتظار حقيقي\n    assertEquals(listOf("Kotlin"), vm.state.value.lessons.map { it.title })\n}',
          explanation: {
            ar: "runTest ومجدول افتراضي يختبران debounce وبحثًا حتميًا بسرعة، بلا نوم حقيقي أو شبكة.",
            en: "runTest and a virtual scheduler test debounce and search deterministically and fast, with no real sleep or network.",
          },
          expectedOutput: "اختبار بحث ناجح بزمن افتراضي فوري",
        },
        table: {
          title: {
            ar: "قرار: طبقة اختبار بحسب سؤال",
            en: "Decision: test layer by question",
          },
          headers: {
            ar: ["السؤال", "الطبقة", "مثال"],
            en: ["Question", "Layer", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "منطق وحالة صحيحان؟",
                "وحدوي JVM",
                "تحقق وViewModel ومستودع وهمي",
              ],
              cellsEn: [
                "Logic and state correct?",
                "JVM unit",
                "Validation, ViewModel, fake repository",
              ],
            },
            {
              cellsAr: [
                "واجهة تستجيب وترسم حالة؟",
                "Compose UI",
                "نقر وكتابة وظهور خطأ",
              ],
              cellsEn: [
                "UI responds and draws state?",
                "Compose UI",
                "Tap, type, error appearance",
              ],
            },
            {
              cellsAr: [
                "مظهر وسمة وRTL سليمة؟",
                "لقطة شاشة",
                "فاتح وليلي وعربي وخط كبير",
              ],
              cellsEn: [
                "Appearance, theme, RTL sound?",
                "Screenshot",
                "Light, dark, Arabic, large font",
              ],
            },
            {
              cellsAr: [
                "جهاز وقاعدة وترحيل حقيقي؟",
                "مجهز قليل",
                "Room وترحيل ومسار حرج",
              ],
              cellsEn: [
                "Real device, database, migration?",
                "Few instrumented",
                "Room, migration, critical path",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبار فاشل يجب أن يسمي سببًا واحدًا",
            en: "Tip: a failing test must name one cause",
          },
          body: {
            ar: "تأكيدات كثيرة متشابكة في اختبار واحد تجعل فشلًا لغزًا؛ اختبار لسلوك واحد باسم وصفي.",
            en: "Many entangled assertions in one test make failure a riddle; one test per behavior with a descriptive name.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: دروس دون اتصال أولًا مختبرة هرميًا",
          en: "Unit project: offline-first lessons tested pyramidally",
        },
        paragraphs: {
          ar: [
            "المشروع: قائمة دروس من Room، تحديث شبكة بمستودع، كتابة إنجاز دون اتصال بطابور صادر، مزامنة WorkManager فريدة، وحقن Hilt. اختبارات: وحدوية لتحقق وViewModel ومستودع وهمي، واجهة Compose لقائمة ونموذج وحالة فارغة، لقطات فاتح وليلي وRTL، ومجهز واحد لترحيل قاعدة ومسار كتابة دون اتصال حتى مزامنة.",
            "معيار إنجاز قائمة تحقق: وضع طيران كتابة ثم عودة شبكة رفع مرة واحدة، تدوير أثناء تحميل، خطأ شبكة ببيانات محلية باقية، وترحيل قاعدة ببيانات قديمة. مشروع يصمد لهذه القائمة أساس وحدة إنتاج تالية بثقة.",
          ],
          en: [
            "The project: a lessons list from Room, network update via repository, offline completion write with outbox, unique WorkManager sync, and Hilt injection. Tests: unit for validation, ViewModel, and fake repository; Compose UI for list, form, and empty state; screenshots light/dark/RTL; and one instrumented test for database migration and offline-write-to-sync path.",
            "Completion checklist: airplane-mode write then network return uploading exactly once, rotation during loading, network error with local data remaining, and database migration with old data. A project surviving this list is a confident foundation for the production unit next.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "// هرم اختبار المشروع:\n// وحدوي: تحقق + ViewModel + مستودع وهمي (كثير سريع)\n// واجهة: قائمة + نموذج + فارغ (متوسط)\n// لقطات: فاتح + ليلي + RTL\n// مجهز: ترحيل قاعدة + كتابة دون اتصال حتى مزامنة (قليل)",
          explanation: {
            ar: "توزيع اختبار هرمي صريح في مشروع الوحدة؛ كل طبقة تجيب سؤالًا مختلفًا بسرعة وكلفة مناسبتين.",
            en: "Explicit pyramid test distribution in the unit project; each layer answers a different question at fitting speed and cost.",
          },
          expectedOutput: "مشروع دون اتصال أولًا بثقة اختبار هرمية",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تغطية نسبة بلا سلوك حرج وهم",
            en: "Warning: coverage percentage without critical behavior is illusion",
          },
          body: {
            ar: "نسبة تغطية عالية باختبارات تافهة لا تثبت مسار دفع أو مزامنة؛ اختبر سلوكًا حرجًا وحدود خطأ أولًا.",
            en: "High coverage from trivial tests proves no payment or sync path; test critical behavior and error boundaries first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: هرم مقلوب باختبارات جهاز لكل منطق",
          en: "Mistake: inverted pyramid with device tests for all logic",
        },
        body: {
          ar: "مجموعة بطيئة هشة تُهمل فتفقد ثقة؛ وحدوي كثير سريع ومجهز قليل حرج.",
          en: "A slow fragile suite gets neglected, losing confidence; many fast unit, few critical instrumented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار واجهة بإحداثيات بكسل هشة",
          en: "Mistake: UI test by fragile pixel coordinates",
        },
        body: {
          ar: "تغير تخطيط يكسر اختبارًا بلا تغير سلوك؛ بحث دلالي بنص ودور ووصف.",
          en: "Layout change breaks a test without behavior change; semantic find by text, role, and description.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة وزمن حقيقيان في اختبار وحدوي",
          en: "Mistake: real network and time in a unit test",
        },
        body: {
          ar: "اختبار متقلب بطيء يفشل بلا تغيير شيفرة؛ وهميات وزمن افتراضي حتمي.",
          en: "A flaky slow test failing without code change; fakes and deterministic virtual time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبارات ViewModel هرمية",
          en: "Exercise: pyramid ViewModel tests",
        },
        prompt: {
          ar: "اكتب اختبارات وحدوية لحالات تحميل ونجاح وخطأ وأثر رسالة في ViewModel دروس بمستودع وهمي وزمن افتراضي.",
          en: "Write unit tests for loading, success, error, and message effect in a lessons ViewModel with a fake repository and virtual time.",
        },
        requirements: {
          ar: [
            "كل اختبار سلوك واحد باسم وصفي.",
            "لا شبكة أو نوم حقيقي في مجموعة.",
          ],
          en: [
            "Each test one behavior with a descriptive name.",
            "No real network or sleep in the suite.",
          ],
        },
        hint: {
          ar: "تدفق وهمي مضبوط ومجدول اختبار زمن افتراضي.",
          en: "Controlled fake flow and a virtual-time test scheduler.",
        },
        solution: {
          language: "kotlin",
          code: "@Test\nfun `network error keeps local lessons and shows message`() = runTest {\n    val repo = FakeLessonRepository(local = listOf(lesson1), failRefresh = true)\n    val vm = LessonsViewModel(repo)\n    vm.refresh()\n    assertEquals(1, vm.state.value.lessons.size)\n}",
          explanation: {
            ar: "خطأ شبكة لا يمحو بيانات محلية؛ سلوك دون اتصال أولًا مثبت باختبار.",
            en: "Network error does not erase local data; offline-first behavior proven by test.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار واجهة Compose دلالي",
          en: "Exercise: semantic Compose UI test",
        },
        prompt: {
          ar: "اختبر نموذج بريد: كتابة خاطئة تظهر رسالة، وصحيحة تفعّل زر إرسال، ببحث نصي ودلالي فقط.",
          en: "Test an email form: bad typing shows a message, good typing enables submit, using text/semantic find only.",
        },
        requirements: {
          ar: ["لا إحداثيات بكسل في اختبار.", "رسالة خطأ وزر مؤكدان دلاليًا."],
          en: [
            "No pixel coordinates in the test.",
            "Error message and button asserted semantically.",
          ],
        },
        hint: {
          ar: "onNodeWithText وassertIsEnabled أدوات دلالية أساسية.",
          en: "onNodeWithText and assertIsEnabled are core semantic tools.",
        },
        solution: {
          language: "kotlin",
          code: '@Test\nfun emailForm_showsErrorAndEnablesSubmit() {\n    composeRule.setContent { EmailForm() }\n    composeRule.onNodeWithText("البريد الإلكتروني")\n        .performTextInput("mona")\n    composeRule.onNodeWithText("بريد غير صحيح").assertIsDisplayed()\n}',
          explanation: {
            ar: "بحث دلالي بنص يثبت سلوك نموذج ويحسن إتاحة معًا.",
            en: "Semantic text find proves form behavior and improves accessibility together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هرم اختبارات: وحدوي كثير سريع وواجهة متوسط ومجهز قليل حرج.",
      "اختبار حتمي بوهميات وزمن افتراضي بلا شبكة أو نوم حقيقي.",
      "واجهة Compose تُختبر دلاليًا بنص ودور لا إحداثيات هشة.",
      "لقطات تثبت مظهرًا وسمة وRTL ومجهز يثبت قاعدة وترحيلًا ومسارًا حرجًا.",
      "مشروع وحدة دون اتصال أولًا بقائمة تحقق طيران وتدوير وخطأ وترحيل.",
    ],
    takeawaysEn: [
      "Test pyramid: many fast unit, medium UI, few critical instrumented.",
      "Deterministic tests with fakes and virtual time, no real network or sleep.",
      "Compose UI tested semantically by text and role, not fragile coordinates.",
      "Screenshots pin appearance/theme/RTL; instrumented proves database, migration, critical path.",
      "Offline-first unit project with airplane, rotation, error, and migration checklist.",
    ],
    glossary: [
      {
        term: "هرم الاختبارات (Test Pyramid)",
        definition: {
          ar: "توزيع جهد اختبار بحسب سرعة وثقة وكلفة.",
          en: "Test effort distribution by speed, confidence, and cost.",
        },
      },
      {
        term: "الوهمي (Fake)",
        definition: {
          ar: "تنفيذ اختبار بسيط مضبوط لعقد تبعية.",
          en: "A simple controlled test implementation of a dependency contract.",
        },
      },
      {
        term: "الدلالات (Semantics)",
        definition: {
          ar: "وصف معنى عناصر واجهة لقارئ شاشة واختبار.",
          en: "Meaning description of UI elements for screen reader and tests.",
        },
      },
      {
        term: "الاختبار المجهز (Instrumented Test)",
        definition: {
          ar: "اختبار يعمل على جهاز أو محاكي حقيقي.",
          en: "A test running on a real device or emulator.",
        },
      },
      {
        term: "الزمن الافتراضي (Virtual Time)",
        definition: {
          ar: "زمن اختبار متحكم به بلا انتظار حقيقي.",
          en: "Controlled test time without real waiting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Test\nfun `search debounces and shows latest results`() = runTest {\n    val repo = FakeLessonRepository()\n    val vm = LessonsViewModel(repo)\n    vm.onQueryChange("kot")\n    advanceTimeBy(300) // زمن افتراضي بلا انتظار حقيقي\n    assertEquals(listOf("Kotlin"), vm.state.value.lessons.map { it.title })\n}',
    quiz: [
      {
        questionAr:
          "مجموعة اختبارات جهاز بطيئة لكل منطق تُهمل وتفقد ثقة إصدار. علاج هرمي؟",
        questionEn:
          "A slow device-test suite for all logic is neglected, losing release confidence. Pyramid cure?",
        optionsAr: [
          "اختبارات جهاز أكثر لكل سطر",
          "حذف اختبارات والاعتماد على نقر يدوي",
          "اختبار واحد شامل لكل شيء",
          "وحدوي سريع كثير لمنطق ومجهز قليل لمسارات حرجة",
        ],
        optionsEn: [
          "More device tests per line",
          "Delete tests and rely on manual tapping",
          "One mega-test for everything",
          "Many fast unit tests for logic, few instrumented for critical paths",
        ],
        answer: 3,
        explanationAr: "سرعة وثقة وكلفة توزع جهد هرم صحيح.",
        explanationEn:
          "Speed, confidence, and cost distribute a correct pyramid.",
      },
      {
        questionAr: "اختبار واجهة ينكسر عند تغير حشو رغم سلوك سليم. سبب وعلاج؟",
        questionEn:
          "A UI test breaks on padding change despite sound behavior. Cause and cure?",
        optionsAr: [
          "إحداثيات بكسل هشة؛ بحث دلالي بنص ودور ووصف",
          "حشو يجب ألا يتغير أبدًا",
          "اختبارات واجهة ممنوعة في Compose",
          "لقطة شاشة لكل نقرة",
        ],
        optionsEn: [
          "Fragile pixel coordinates; semantic find by text, role, and description",
          "Padding must never change",
          "UI tests are forbidden in Compose",
          "A screenshot per tap",
        ],
        answer: 0,
        explanationAr: "دلالات تختبر معنى وسلوكًا لا مواضع رسم.",
        explanationEn:
          "Semantics test meaning and behavior, not drawing positions.",
      },
      {
        questionAr: "اختبار debounce ينام ثوانٍ حقيقية ويتقلب في CI. علاج حتمي؟",
        questionEn:
          "A debounce test sleeps real seconds and flakes in CI. Deterministic cure?",
        optionsAr: [
          "نوم أطول لاستقرار ظاهري",
          "مجدول اختبار بزمن افتراضي يقدّم وقتًا بلا انتظار",
          "حذف اختبار بحث فوري",
          "شبكة حقيقية أسرع في CI",
        ],
        optionsEn: [
          "Longer sleep for apparent stability",
          "Test scheduler with virtual time advancing without waiting",
          "Delete the instant-search test",
          "Real network faster in CI",
        ],
        answer: 1,
        explanationAr: "زمن افتراضي يجعل مؤقتات حتمية سريعة.",
        explanationEn: "Virtual time makes timers deterministic and fast.",
      },
      {
        questionAr:
          "تغطية 95% باختبارات تافهة ومسار مزامنة غير مختبر ينكسر إنتاجيًا. درس؟",
        questionEn:
          "95% coverage from trivial tests and an untested sync path breaks in production. Lesson?",
        optionsAr: [
          "تغطية 100% هدف وحيد دائمًا",
          "حذف اختبارات تافهة كلها فورًا",
          "اختبر سلوكًا حرجًا وحدود خطأ لا نسبة تغطية وحدها",
          "مزامنة لا تُختبر أبدًا",
        ],
        optionsEn: [
          "100% coverage is always the sole goal",
          "Delete all trivial tests immediately",
          "Test critical behavior and error boundaries, not coverage percentage alone",
          "Sync is never tested",
        ],
        answer: 2,
        explanationAr: "قيمة اختبار بسلوك حرج يثبته لا أسطر يلمسها.",
        explanationEn:
          "Test value is critical behavior proven, not lines touched.",
      },
    ],
  },
];
