import type { CourseLesson } from "@/data/course-types";

export const androidKotlinUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "permissions-privacy-intents-sharing",
    titleAr: "الأذونات (Permissions) والخصوصية ومشاركة المحتوى بأقل وصول",
    titleEn: "Permissions, privacy, and content sharing with least access",
    summaryAr:
      "أذونات أندرويد عقد ثقة: اطلب أقل وصول عند الحاجة مع شرح، واستخدم منتقيات نظام بدل أذونات واسعة، واحترم رفضًا ورفضًا دائمًا بمسارات بديلة محترمة. هذا الدرس يبني تجربة أذونات إنتاجية: إذن وقت تشغيل بعقد نتيجة، وصول مقيد لصور وملفات، ومشاركة محتوى بنوايا دون كشف بيانات زائدة.",
    summaryEn:
      "Android permissions are a trust contract: request least access at need with explanation, use system pickers instead of wide permissions, and respect denial and permanent denial with respectable fallback paths. This lesson builds a production permission experience: runtime permission via result contract, scoped photo/file access, and content sharing via intents without exposing excess data.",
    duration: "80 دقيقة",
    source: "https://developer.android.com/training/permissions/requesting",
    prerequisitesAr: [
      "وحدتا الأساس والمعمارية والبيانات.",
      "نوايا وروابط عميقة من درس التنقل.",
    ],
    prerequisitesEn: [
      "Foundations and architecture/data units.",
      "Intents and deep links from the navigation lesson.",
    ],
    objectivesAr: [
      "طلب إذن وقت تشغيل بعقد نتيجة وشرح سياقي قبل حوار نظام.",
      "استخدام منتقي صور وملفات نظام بدل أذونات تخزين ووسائط واسعة.",
      "التعامل مع رفض ورفض دائم ببديل وظيفي ومسار إعدادات محترم.",
      "تطبيق أقل وصول: إذن دقيق مؤقت وبيانات دنيا لغرض معلن.",
      "مشاركة محتوى بنوايا وURI محتوى دون بيانات حساسة زائدة.",
    ],
    objectivesEn: [
      "Request runtime permission via result contract with contextual rationale before the system dialog.",
      "Use system photo/file pickers instead of wide storage/media permissions.",
      "Handle denial and permanent denial with a functional fallback and respectable settings path.",
      "Apply least access: precise temporary permission and minimal data for a declared purpose.",
      "Share content via intents and content URI without excess sensitive data.",
    ],
    explanationAr: [
      "أذونات خطرة (كاميرا وموقع وميكروفون وإشعارات) تُطلب وقت تشغيل عند الحاجة لا عند أول فتح تطبيق: شرح سياقي قصير لماذا، ثم حوار نظام بعقد نتيجة، ثم مسار نجاح أو بديل عند رفض. طلب كل الأذونات مقدمًا يرعب مستخدمًا ويرفضه متجر وسياسات خصوصية. إذن ممنوح قد يُسحب لاحقًا من إعدادات، وشيفرة تتحقق عند كل استخدام لا تفترض بقاءه.",
      "منتقيات نظام تلغي أذونات واسعة: منتقي صور يمنح وصولًا لصور مختارة فقط بلا إذن مكتبة كاملة، ومنتقي ملفات يمنح ملفًا مختارًا، ونية كاميرا تلتقط بصورة تطبيق كاميرا نظام بلا إذن كاميرا لتطبيقك إن لم تحتج معاينة مدمجة. أقل وصول تصميم منتج: غرض ضيق يتحقق بأداة نظام ضيقة بدل إذن شامل دائم.",
      "رفض أول يشرح فائدة ويعيد طلبًا عند فعل مستخدم صريح، ورفض دائم (لا تسأل مجددًا) يوجه لإعدادات تطبيق بشرح وزر واضح لا حوار متكرر مزعج. بديل وظيفي عند غياب إذن: موقع تقريبي أو يدوي بدل دقيق، ورفع ملف بدل كاميرا، وإشعارات داخل تطبيق بدل دفع. احترام رفض ثقة منتج لا عائق تجاوز.",
      "خصوصية بيانات تبدأ بجمع أدنى لغرض معلن وحذف عند انتهاء حاجة، وسياسة خصوصية صادقة تطابق شيفرة ومتجرًا. مشاركة محتوى بنية وURI محتوى وإذن مؤقت لوجهة مختارة، وبلا بيانات وصفية حساسة في ملف مشترك كمواقع صور. معرفات إعلانية وتتبع بموافقة وسياسات متجر صارمة خارج نطاق إذن تقني وحده.",
    ],
    explanationEn: [
      "Dangerous permissions (camera, location, microphone, notifications) are requested at runtime at need, not on first app open: a short contextual rationale, then the system dialog via result contract, then a success path or fallback on denial. Requesting all permissions upfront scares users and fails store and privacy policies. A granted permission may later be revoked in settings; code checks at each use, never assuming permanence.",
      "System pickers eliminate wide permissions: the photo picker grants access to selected photos only without full-library permission; the file picker grants a chosen file; a camera intent captures via the system camera app without camera permission for your app if you need no embedded preview. Least access is product design: a narrow purpose achieved by a narrow system tool instead of a permanent blanket permission.",
      "First denial explains benefit and re-requests on explicit user action; permanent denial (don't ask again) routes to app settings with explanation and a clear button, not a repeated annoying dialog. A functional fallback without permission: approximate or manual location instead of precise, file upload instead of camera, in-app notices instead of push. Respecting denial is product trust, not an obstacle to bypass.",
      "Data privacy starts with minimal collection for a declared purpose and deletion when need ends, with an honest privacy policy matching code and store listing. Share content via intent and content URI with temporary permission to a chosen destination, without sensitive metadata in a shared file like photo locations. Advertising identifiers and tracking require consent and strict store policies beyond a technical permission alone.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل سياسات الخصوصية، هذا طلب إذن إشعارات بعقد نتيجة حديث عند ضغط زر. لاحظ الشرح قبل حوار النظام.",
          ],
          en: [
            "Before privacy policies, here is a notification permission request via a modern result contract on button tap. Notice the rationale before the system dialog.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun NotificationPermission() {\n    val launcher = rememberLauncherForActivityResult(\n        ActivityResultContracts.RequestPermission()\n    ) { granted ->\n        println(if (granted) "إشعارات مفعلة" else "بديل داخل التطبيق")\n    }\n    Button(onClick = {\n        launcher.launch(Manifest.permission.POST_NOTIFICATIONS)\n    }) { Text("فعّل إشعارات الدروس") }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `rememberLauncherForActivityResult` مسجل عقد نتيجة ينجو من إعادة إنشاء شاشة. (2) `RequestPermission()` عقد طلب إذن واحد بنتيجة Boolean واضحة. (3) `granted ->` معالج نتيجة: نجاح يفعّل ورفض يعرض بديلًا محترمًا. (4) `launcher.launch(POST_NOTIFICATIONS)` طلب عند فعل مستخدم وسياق مفهوم لا أول فتح. (5) `Button` نص يشرح فائدة الإذن قبل حوار نظام المفاجئ. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `rememberLauncherForActivityResult` registers a result contract surviving screen recreation. (2) `RequestPermission()` is a single-permission contract with a clear Boolean result. (3) `granted ->` handles the result: success enables, denial shows a respectable fallback. (4) `launcher.launch(POST_NOTIFICATIONS)` requests on user action with understood context, not first open. (5) `Button` text explains the permission benefit before the surprising system dialog. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "حوار إذن إشعارات عند ضغط زر بسياق واضح",
        },
      },
      {
        title: {
          ar: "منتقيات نظام بدل أذونات واسعة",
          en: "System pickers instead of wide permissions",
        },
        paragraphs: {
          ar: [
            "منتقي صور نظام يعرض مكتبة مستخدم في واجهة نظام ويعيد URI صور مختارة فقط؛ تطبيقك لا يرى بقية مكتبة ولا يحتاج إذن وسائط. منتقي مستندات يعيد ملفًا مختارًا بإذن قراءة دائم اختياري. نية التقاط صورة تستخدم كاميرا نظام وتعيد صورة بلا إذن كاميرا، بينما معاينة مدمجة وتحكم عدسة يحتاجان CameraX وإذن كاميرا في درس عتاد تالٍ.",
            "كل إذن واسع تتجنبه بمنتقي يقلل رفض مستخدم ومراجعة متجر وسطح تسرب بيانات. سؤال تصميم قبل أي إذن: هل أداة نظام ضيقة تحقق الغرض؟ إن نعم فهي الخيار المهني الافتراضي.",
          ],
          en: [
            "The system photo picker shows the user's library in system UI and returns URIs of selected photos only; your app sees no rest of the library and needs no media permission. The document picker returns a chosen file with optional persistent read permission. A capture intent uses the system camera and returns a photo without camera permission, while embedded preview and lens control need CameraX and camera permission in a later hardware lesson.",
            "Every wide permission avoided via a picker reduces user denial, store review friction, and data-leak surface. A design question before any permission: does a narrow system tool achieve the purpose? If yes, it is the professional default.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun PhotoPicker(onPicked: (Uri?) -> Unit) {\n    val launcher = rememberLauncherForActivityResult(\n        ActivityResultContracts.PickVisualMedia()\n    ) { uri -> onPicked(uri) }\n    Button(onClick = {\n        launcher.launch(PickVisualMediaRequest(\n            ActivityResultContracts.PickVisualMedia.ImageOnly))\n    }) { Text("اختر صورة") }\n}',
          explanation: {
            ar: "منتقي صور نظام يعيد صورة مختارة فقط بلا إذن مكتبة كاملة؛ أقل وصول لغرض ضيق.",
            en: "The system photo picker returns only a selected photo without full-library permission; least access for a narrow purpose.",
          },
          expectedOutput: "منتقي صور نظام بلا إذن وسائط واسع",
        },
        table: {
          title: {
            ar: "قرار: إذن أم منتقي نظام؟",
            en: "Decision: permission or system picker?",
          },
          headers: {
            ar: ["الغرض", "الأداة", "لماذا"],
            en: ["Purpose", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "اختيار صور قليلة",
                "منتقي صور",
                "وصول مختار فقط بلا إذن",
              ],
              cellsEn: [
                "Choosing few photos",
                "Photo picker",
                "Selected-only access, no permission",
              ],
            },
            {
              cellsAr: ["اختيار مستند", "منتقي ملفات", "ملف مختار بإذن ضيق"],
              cellsEn: [
                "Choosing a document",
                "File picker",
                "Chosen file with narrow permission",
              ],
            },
            {
              cellsAr: [
                "لقطة بسيطة",
                "نية كاميرا نظام",
                "بلا إذن كاميرا لتطبيقك",
              ],
              cellsEn: [
                "Simple snapshot",
                "System camera intent",
                "No camera permission for your app",
              ],
            },
            {
              cellsAr: [
                "معاينة كاميرا مدمجة",
                "إذن كاميرا + CameraX",
                "تحكم عدسة وتجربة مخصصة",
              ],
              cellsEn: [
                "Embedded camera preview",
                "Camera permission + CameraX",
                "Lens control and custom experience",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اشرح فائدة قبل حوار نظام",
            en: "Tip: explain benefit before the system dialog",
          },
          body: {
            ar: "حوار نظام مفاجئ بلا سياق يُرفض؛ جملة فائدة عند فعل مستخدم ترفع قبولًا وثقة معًا.",
            en: "A surprising system dialog without context gets denied; a benefit sentence at user action raises acceptance and trust together.",
          },
        },
      },
      {
        title: {
          ar: "رفض ورفض دائم وبدائل محترمة",
          en: "Denial, permanent denial, and respectable fallbacks",
        },
        paragraphs: {
          ar: [
            "حالة إذن ثلاث: ممنوح، وقابل لطلب مع شرح، ومرفوض دائمًا لا يظهر حوارًا. شيفرة تفرع بصدق: ممنوح ينفّذ، وقابل يشرح ويطلب عند فعل، ودائم يوجه لإعدادات تطبيق بزر واضح وبديل وظيفي يعمل الآن. إعادة طلب قسرية متكررة عند كل فتح شاشة إزعاج يفقد ثقة ويرفضه مراجعو متجر.",
            "بديل وظيفي يحفظ قيمة منتج بلا إذن: إدخال مدينة يدويًا بدل موقع، ورفع صورة بدل كاميرا، وتنبيه داخل تطبيق بدل إشعار دفع. منتج يحترم رفضًا ويبقى مفيدًا يكسب إذنًا لاحقًا بثقة أكثر من إلحاح.",
          ],
          en: [
            "Permission state is threefold: granted, requestable with rationale, and permanently denied showing no dialog. Code branches honestly: granted executes; requestable explains and requests on action; permanent routes to app settings with a clear button and a functional fallback working now. Repeated forced re-requests per screen open are annoyance losing trust and failing store reviewers.",
            "A functional fallback preserves product value without permission: manual city entry instead of location, photo upload instead of camera, in-app notice instead of push. A product respecting denial and staying useful earns later permission through trust more than nagging.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'fun openAppSettings(context: Context) {\n    val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {\n        data = Uri.fromParts("package", context.packageName, null)\n    }\n    context.startActivity(intent)\n}',
          explanation: {
            ar: "مسار إعدادات تطبيق لرفض دائم بشرح وزر صريح من مستخدم، لا حوار إذن متكرر بلا نتيجة.",
            en: "An app-settings path for permanent denial with explanation and explicit user button, not a repeated permission dialog without result.",
          },
          expectedOutput: "زر إعدادات واضح عند رفض دائم مع بديل يعمل",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إذن مسحوب لاحقًا حالة طبيعية",
            en: "Warning: a later-revoked permission is a normal state",
          },
          body: {
            ar: "مستخدم يسحب إذنًا من إعدادات في أي وقت؛ تحقق عند كل استخدام وتعامل مع غيابه بلا انهيار.",
            en: "A user revokes a permission in settings anytime; check at each use and handle absence without crashing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلب كل أذونات عند أول فتح",
          en: "Mistake: requesting all permissions on first open",
        },
        body: {
          ar: "رعب ورفض جماعي ومراجعة متجر؛ إذن عند حاجة وسياق وفائدة معلنة.",
          en: "Fear, mass denial, and store review issues; permission at need with context and declared benefit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إذن مكتبة كاملة لاختيار صورة واحدة",
          en: "Mistake: full-library permission to choose one photo",
        },
        body: {
          ar: "وصول واسع لغرض ضيق؛ منتقي صور نظام بمختار فقط.",
          en: "Wide access for a narrow purpose; system photo picker with selected only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إلحاح حوار إذن عند كل شاشة بعد رفض دائم",
          en: "Mistake: nagging permission dialog per screen after permanent denial",
        },
        body: {
          ar: "حوار لن يظهر وثقة تُفقد؛ بديل وظيفي ومسار إعدادات بزر صريح.",
          en: "A dialog that will not show and trust lost; functional fallback and settings path by explicit button.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إذن إشعارات بسياق وبديل",
          en: "Exercise: notification permission with context and fallback",
        },
        prompt: {
          ar: "اطلب إذن إشعارات عند تفعيل تنبيهات دروس بشرح وبديل داخل تطبيق عند رفض ومسار إعدادات لرفض دائم.",
          en: "Request notification permission when enabling lesson alerts with rationale, in-app fallback on denial, and settings path for permanent denial.",
        },
        requirements: {
          ar: ["لا طلب عند أول فتح تطبيق.", "رفض يبقي منتجًا مفيدًا ببديل."],
          en: [
            "No request on first app open.",
            "Denial keeps the product useful with a fallback.",
          ],
        },
        hint: {
          ar: "عقد نتيجة إذن وشرح فائدة عند فعل مستخدم.",
          en: "Permission result contract and benefit rationale at user action.",
        },
        solution: {
          language: "kotlin",
          code: "val launcher = rememberLauncherForActivityResult(\n    ActivityResultContracts.RequestPermission()\n) { granted -> if (!granted) showInAppNotice() }",
          explanation: {
            ar: "رفض إذن يتحول بديلًا داخل تطبيق لا طريقًا مسدودًا.",
            en: "Permission denial becomes an in-app fallback, not a dead end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: منتقي صورة بلا إذن وسائط",
          en: "Exercise: photo picker without media permission",
        },
        prompt: {
          ar: "اختر صورة ملف شخصي بمنتقي نظام واعرضها، وتحقق أن مانيفست تطبيقك بلا إذن وسائط واسع.",
          en: "Choose a profile photo via the system picker and display it; verify your manifest has no wide media permission.",
        },
        requirements: {
          ar: [
            "صورة مختارة تظهر بلا طلب إذن مكتبة.",
            "مانيفست خالٍ من إذن وسائط واسع.",
          ],
          en: [
            "Selected photo shows without a library permission request.",
            "Manifest free of wide media permission.",
          ],
        },
        hint: {
          ar: "PickVisualMedia عقد منتقي نظام حديث.",
          en: "PickVisualMedia is the modern system-picker contract.",
        },
        solution: {
          language: "kotlin",
          code: "val picker = rememberLauncherForActivityResult(\n    ActivityResultContracts.PickVisualMedia()\n) { uri -> profilePhoto = uri }",
          explanation: {
            ar: "منتقي نظام يعيد مختارًا فقط بأقل وصول ممكن.",
            en: "The system picker returns selected only with least possible access.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إذن عند حاجة وسياق وفائدة لا عند أول فتح تطبيق.",
      "منتقي نظام ضيق يلغي أذونات واسعة لغرض محدود.",
      "رفض ورفض دائم ببديل وظيفي ومسار إعدادات محترم.",
      "إذن ممنوح قد يُسحب؛ تحقق عند كل استخدام بلا افتراض بقاء.",
      "أقل بيانات لغرض معلن ومشاركة بإذن مؤقت ضيق.",
    ],
    takeawaysEn: [
      "Permission at need, context, and benefit—not first app open.",
      "A narrow system picker eliminates wide permissions for a limited purpose.",
      "Denial and permanent denial with functional fallback and respectable settings path.",
      "A granted permission may be revoked; check at each use without assuming permanence.",
      "Minimal data for a declared purpose; sharing with narrow temporary permission.",
    ],
    glossary: [
      {
        term: "إذن وقت التشغيل (Runtime Permission)",
        definition: {
          ar: "إذن خطر يطلبه مستخدم عند حاجة بحوار نظام.",
          en: "A dangerous permission requested from the user at need via system dialog.",
        },
      },
      {
        term: "منتقي الصور (Photo Picker)",
        definition: {
          ar: "واجهة نظام تمنح صورًا مختارة فقط بلا إذن مكتبة.",
          en: "System UI granting selected photos only without library permission.",
        },
      },
      {
        term: "أقل وصول (Least Access)",
        definition: {
          ar: "أضيق إذن وبيانات لغرض معلن محدد.",
          en: "Narrowest permission and data for a declared specific purpose.",
        },
      },
      {
        term: "الرفض الدائم (Permanent Denial)",
        definition: {
          ar: "رفض لا يظهر بعده حوار إذن ويحتاج إعدادات.",
          en: "Denial after which no permission dialog shows; settings needed.",
        },
      },
      {
        term: "التخزين المقيد (Scoped Storage)",
        definition: {
          ar: "حدود وصول لملفات مشتركة بمنتقيات ضيقة.",
          en: "Shared-file access limits via narrow pickers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Composable\nfun PhotoPicker(onPicked: (Uri?) -> Unit) {\n    val launcher = rememberLauncherForActivityResult(\n        ActivityResultContracts.PickVisualMedia()\n    ) { uri -> onPicked(uri) }\n    Button(onClick = {\n        launcher.launch(PickVisualMediaRequest(\n            ActivityResultContracts.PickVisualMedia.ImageOnly))\n    }) { Text("اختر صورة") }\n}',
    quiz: [
      {
        questionAr:
          "اختيار صورة ملف شخصي واحدة يطلب إذن مكتبة كاملة فيرفض مستخدمون. بديل مهني؟",
        questionEn:
          "Choosing one profile photo requests full-library permission and users deny. Professional alternative?",
        optionsAr: [
          "منتقي صور نظام يمنح مختارة فقط بلا إذن واسع",
          "شرح أطول لإقناع بإذن واسع",
          "طلب إذن عند أول فتح قبل سياق",
          "حذف صورة ملف من منتج",
        ],
        optionsEn: [
          "System photo picker granting selected only without wide permission",
          "Longer explanation persuading wide permission",
          "Request permission on first open before context",
          "Delete profile photo from the product",
        ],
        answer: 0,
        explanationAr: "أداة نظام ضيقة لغرض ضيق أقل وصولًا وثقة أعلى.",
        explanationEn:
          "A narrow system tool for a narrow purpose: least access, higher trust.",
      },
      {
        questionAr:
          "رفض دائم لإذن موقع وحوار لا يظهر والتطبيق يلح كل شاشة. مسار محترم؟",
        questionEn:
          "Permanent location denial, no dialog shows, and the app nags per screen. Respectable path?",
        optionsAr: [
          "حوار طلب متكرر حتى يقبل",
          "بديل يدوي يعمل وزر إعدادات بشرح عند فعل مستخدم",
          "إخفاء ميزة موقع نهائيًا بلا بديل",
          "موقع تقريبي سرًا بلا إذن",
        ],
        optionsEn: [
          "Repeated request dialog until acceptance",
          "Working manual fallback and a settings button with explanation on user action",
          "Hide the location feature entirely without fallback",
          "Secret approximate location without permission",
        ],
        answer: 1,
        explanationAr: "احترام رفض وبديل مفيد ومسار إعدادات صريح.",
        explanationEn:
          "Respect denial, useful fallback, explicit settings path.",
      },
      {
        questionAr:
          "إذن كاميرا ممنوح سُحب من إعدادات والتطبيق انهار عند استخدام. قاعدة؟",
        questionEn:
          "Granted camera permission was revoked in settings and the app crashed on use. Rule?",
        optionsAr: [
          "إذن ممنوح يبقى أبديًا بضمان نظام",
          "منع مستخدم من إعدادات جهاز",
          "تحقق إذن عند كل استخدام وتعامل مع غيابه ببديل",
          "انهيار مقبول عند سحب إذن",
        ],
        optionsEn: [
          "Granted permission stays forever by system guarantee",
          "Block users from device settings",
          "Check permission at each use and handle absence with a fallback",
          "Crash is acceptable on permission revocation",
        ],
        answer: 2,
        explanationAr: "سحب إذن حالة طبيعية يجب أن يصمد لها منتج.",
        explanationEn:
          "Permission revocation is a normal state a product must survive.",
      },
      {
        questionAr: "طلب كل أذونات عند أول فتح قبل رؤية قيمة منتج. أثر متوقع؟",
        questionEn:
          "Requesting all permissions on first open before seeing product value. Expected effect?",
        optionsAr: [
          "قبول أعلى لأن سياقًا أوضح",
          "لا أثر لتوقيت طلب إذن",
          "متجر يفضل أذونات مقدمة دائمًا",
          "رفض جماعي وثقة منخفضة ومراجعة متجر أصعب",
        ],
        optionsEn: [
          "Higher acceptance because context is clearer",
          "Permission timing has no effect",
          "The store always prefers upfront permissions",
          "Mass denial, low trust, and harder store review",
        ],
        answer: 3,
        explanationAr: "إذن عند حاجة وفائدة معلنة أعلى قبولًا وثقة.",
        explanationEn:
          "Permission at need with declared benefit earns higher acceptance and trust.",
      },
    ],
  },
  {
    slug: "notifications-background-services-fcm",
    titleAr: "الإشعارات (Notifications) والعمل الخلفي والخدمات وFCM",
    titleEn: "Notifications, background work, services, and FCM",
    summaryAr:
      "تطبيق يصل لمستخدمه باحترام ويعمل خلفيًا بلا استنزاف: إشعارات بقنوات وأهمية مدروسة، وFirebase Cloud Messaging لدفع خادم، وWorkManager لعمل مؤجل مضمون، وخدمة أمامية لعمل طويل مرئي فقط. هذا الدرس يميز أدوات خلفية أندرويد الحديثة وقيود بطاريتها حتى لا يقتلك نظام أو يغضبك مستخدم.",
    summaryEn:
      "An app reaching its user respectfully and working in background without draining: notifications with considered channels and importance, Firebase Cloud Messaging for server push, WorkManager for guaranteed deferred work, and a foreground service only for long visible work. This lesson distinguishes modern Android background tools and battery limits so neither system nor user kills you.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/develop/ui/views/notifications",
    prerequisitesAr: [
      "درس الأذونات والخصوصية وإذن إشعارات.",
      "مزامنة WorkManager من درس دون اتصال أولًا.",
    ],
    prerequisitesEn: [
      "The permissions/privacy lesson and notification permission.",
      "WorkManager sync from the offline-first lesson.",
    ],
    objectivesAr: [
      "بناء إشعارات بقنوات وأهمية وإجراءات وروابط عميقة آمنة.",
      "تمييز إشعار محلي مجدول عن دفع FCM خادم وحالات بيانات وإشعار.",
      "اختيار أداة خلفية: WorkManager أو خدمة أمامية أو عمل فوري بحسب ضمان ورؤية.",
      "احترام قيود بطارية وخمول وحدود خدمة أمامية بأنواع معلنة.",
      "قياس إشعارات بقبول وفتح وإلغاء اشتراك دون إزعاج يفقد ثقة.",
    ],
    objectivesEn: [
      "Build notifications with channels, importance, actions, and safe deep links.",
      "Distinguish scheduled local notifications from server FCM push and data/notification payloads.",
      "Choose a background tool: WorkManager, foreground service, or immediate work by guarantee and visibility.",
      "Respect battery, idle, and foreground-service limits with declared types.",
      "Measure notifications by opt-in, open, and opt-out without trust-losing annoyance.",
    ],
    explanationAr: [
      "إشعار أندرويد يمر بقناة (Notification Channel) يتحكم مستخدم بأهميتها وصوتها لكل نوع: رسائل عاجلة قناة عالية، وتذكيرات دروس قناة عادية، وتسويق قناة منخفضة يستطيع إسكاتها دون قتل إشعارات مهمة. إذن إشعارات وقت تشغيل في أندرويد 13+ بوابة أولى. إشعار جيد عنوان واضح وإجراء واحد ورابط عميق لشاشة محددة وبيانات دنيا لا حساسة على شاشة قفل.",
      "Firebase Cloud Messaging قناة دفع خادم لجهاز برمز تسجيل: رسالة إشعار يعرضها نظام عند خلفية، ورسالة بيانات يعالجها تطبيق ليبني إشعارًا أو يزامن صامتًا بحدود نظام. رمز جهاز يتجدد ويُحفظ على خادمك مرتبطًا بمستخدم، وموضوعات (Topics) لبث جماعي. دفع عالي أولوية لما يحتاج فورية حقيقية فقط؛ إساءة أولوية يقيدها نظام ويضر تسليم رسائل مهمة لاحقًا.",
      "أدوات خلفية بحسب ضمان ورؤية: عمل فوري قصير كوروتينة شاشة، وعمل مؤجل مضمون WorkManager بشروط وتراجع لمزامنة ورفع، وخدمة أمامية (Foreground Service) لعمل طويل يراه مستخدم ويتحكم به كتشغيل موسيقى أو تتبع رحلة أو رفع كبير، بإشعار دائم ونوع خدمة معلن وقيود بدء من خلفية. خدمة خلفية صامتة طويلة بلا رؤية يقيدها نظام حديث ويقتلها؛ تصميم حول قيود لا محاربتها.",
      "بطارية وخمول (Doze) وقيود تطبيق في انتظار (App Standby) تؤجل عملًا خلفيًا غير عاجل لحماية جهاز مستخدم. احترامها بشروط عمل وتراجع وتجميع مزامنة بدل إيقاظات متكررة. إشعارات مقاسة بقبول وفتح وإلغاء: إزعاج متكرر يلغي إذنًا كاملًا فيفقد قناة وصول حرجة لرسائل مهمة حقًا.",
    ],
    explanationEn: [
      "An Android notification passes through a channel whose importance and sound the user controls per type: urgent messages a high channel, lesson reminders a normal channel, marketing a low channel they can silence without killing important notifications. Runtime notification permission on Android 13+ is the first gate. A good notification has a clear title, one action, a deep link to a specific screen, and minimal non-sensitive lock-screen data.",
      "Firebase Cloud Messaging is a server-push channel to a device by registration token: a notification message the system displays in background, and a data message the app processes to build a notification or sync silently within system limits. A device token refreshes and is stored on your server tied to a user; topics serve group broadcast. High-priority push only for genuine immediacy; priority abuse is system-throttled and harms later important delivery.",
      "Background tools by guarantee and visibility: immediate short work in a screen coroutine; guaranteed deferred work in WorkManager with constraints and backoff for sync/upload; and a foreground service for long work the user sees and controls, like music playback, trip tracking, or large upload, with a persistent notification, declared service type, and background-start limits. A long silent background service without visibility is restricted and killed by modern systems; design around limits, not against them.",
      "Battery, Doze, and App Standby defer non-urgent background work to protect the user's device. Respect them with work constraints, backoff, and batched sync instead of repeated wakeups. Notifications are measured by opt-in, open, and opt-out: repeated annoyance revokes the whole permission, losing a critical channel for truly important messages.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل FCM والخدمات، هذا إشعار محلي بسيط بقناة تذكير دروس. لاحظ أن القناة تسبق الإشعار وأن النقر يفتح التطبيق.",
          ],
          en: [
            "Before FCM and services, here is a simple local notification on a lesson-reminder channel. Notice the channel precedes the notification and tapping opens the app.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'fun showLessonReminder(context: Context) {\n    val channel = NotificationChannel(\n        "lessons", "تذكيرات الدروس", NotificationManager.IMPORTANCE_DEFAULT)\n    val manager = context.getSystemService(NotificationManager::class.java)\n    manager.createNotificationChannel(channel)\n    val notification = NotificationCompat.Builder(context, "lessons")\n        .setSmallIcon(R.drawable.ic_notification)\n        .setContentTitle("درس اليوم جاهز")\n        .setContentText("أكمل درس Kotlin التالي")\n        .setAutoCancel(true)\n        .build()\n    manager.notify(1001, notification)\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `NotificationChannel("lessons", ...)` قناة تذكيرات يتحكم مستخدم بأهميتها وصوتها. (2) `IMPORTANCE_DEFAULT` أهمية عادية تظهر وتنبه دون إلحاح عاجل. (3) `createNotificationChannel` إنشاء قناة مرة قبل أول إشعار عليها. (4) `NotificationCompat.Builder` بانٍ إشعار بعنوان ونص وأيقونة صغيرة مطلوبة. (5) `setAutoCancel(true)` نقر إشعار يزيله من درج إشعارات. (6) `manager.notify(1001, ...)` نشر إشعار بمعرف يستبدل سابقًا بالمعرف نفسه. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `NotificationChannel("lessons", ...)` is a reminder channel whose importance/sound the user controls. (2) `IMPORTANCE_DEFAULT` is normal importance showing and alerting without urgent insistence. (3) `createNotificationChannel` creates the channel once before its first notification. (4) `NotificationCompat.Builder` builds a notification with title, text, and required small icon. (5) `setAutoCancel(true)` removes the notification from the shade on tap. (6) `manager.notify(1001, ...)` posts with an ID replacing a previous same-ID notification. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "إشعار تذكير درس بقناة يتحكم بها مستخدم",
        },
      },
      {
        title: {
          ar: "FCM: رسالة إشعار وبيانات ورمز جهاز",
          en: "FCM: notification/data messages and device token",
        },
        paragraphs: {
          ar: [
            "رسالة إشعار FCM يعرضها نظام عند تطبيق في خلفية بعنوان ونص خادم، ورسالة بيانات تصل شيفرة تطبيقك لتبني إشعارًا مخصصًا أو تزامنًا صامتًا بحدود أولوية وبطارية. بيانات حساسة لا في حمولة دفع تمر بخادم وسيط وشاشة قفل؛ معرف كائن فقط وتطبيق يجلب تفاصيل مصادقة. رمز جهاز يتجدد عند إعادة تثبيت أو تحديث فيُرفع لخادمك ويُحذف عند تسجيل خروج.",
            "موضوعات FCM لبث غير شخصي كإعلان صيانة، ورمز فردي لرسالة مستخدم محددة. أولوية عالية لرسالة تحتاج فورية كرمز تحقق أو مكالمة، وعادية لتذكير ومزامنة. قياس تسليم وفتح وإلغاء يضبط تردد محتوى قبل فقد إذن كامل.",
          ],
          en: [
            "An FCM notification message is displayed by the system in background with server title/text; a data message reaches your app code to build a custom notification or sync silently within priority/battery limits. Sensitive data never rides a push payload through an intermediary server and lock screen; only an object ID, with the app fetching authenticated details. A device token refreshes on reinstall/update, uploads to your server, and deletes on sign-out.",
            "FCM topics serve impersonal broadcast like maintenance announcements; individual tokens serve a specific user message. High priority for messages needing immediacy like a verification code or call; normal for reminders and sync. Measuring delivery, open, and opt-out tunes frequency/content before losing the whole permission.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'class AppMessagingService : FirebaseMessagingService() {\n    override fun onNewToken(token: String) {\n        // ارفع رمزًا لخادمك مرتبطًا بمستخدم مسجل\n        uploadToken(token)\n    }\n    override fun onMessageReceived(message: RemoteMessage) {\n        val lessonId = message.data["lessonId"]\n        if (lessonId != null) showLessonNotification(lessonId)\n    }\n}',
          explanation: {
            ar: "خدمة FCM تستقبل رمزًا متجددًا ورسائل بيانات بمعرف درس فقط؛ تفاصيل حساسة تُجلب مصادقة لا تسافر في دفع.",
            en: "An FCM service receiving refreshed tokens and data messages with a lesson ID only; sensitive details are fetched authenticated, not traveling in push.",
          },
          expectedOutput: "دفع خادم يفتح درسًا محددًا بلا بيانات حساسة في حمولة",
        },
        table: {
          title: {
            ar: "قرار: أداة خلفية بحسب ضمان ورؤية",
            en: "Decision: background tool by guarantee and visibility",
          },
          headers: {
            ar: ["العمل", "الأداة", "لماذا"],
            en: ["Work", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قصير فوري بشاشة",
                "كوروتينة ViewModel",
                "عمر شاشة وإلغاء بمغادرة",
              ],
              cellsEn: [
                "Short immediate on screen",
                "ViewModel coroutine",
                "Screen lifetime, cancel on leave",
              ],
            },
            {
              cellsAr: [
                "مزامنة ورفع مؤجل مضمون",
                "WorkManager",
                "شروط وتراجع ونجاة إعادة تشغيل",
              ],
              cellsEn: [
                "Guaranteed deferred sync/upload",
                "WorkManager",
                "Constraints, backoff, restart survival",
              ],
            },
            {
              cellsAr: [
                "موسيقى وتتبع ورفع طويل مرئي",
                "خدمة أمامية",
                "إشعار دائم وتحكم مستخدم",
              ],
              cellsEn: [
                "Music, tracking, long visible upload",
                "Foreground service",
                "Persistent notification, user control",
              ],
            },
            {
              cellsAr: [
                "تنبيه خادم فوري",
                "FCM",
                "دفع برمز جهاز وأولوية مدروسة",
              ],
              cellsEn: [
                "Immediate server alert",
                "FCM",
                "Push by device token, considered priority",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: حمولة دفع ليست قناة أسرار",
            en: "Security: a push payload is not a secrets channel",
          },
          body: {
            ar: "معرف كائن فقط في دفع وتفاصيل مصادقة من خادمك؛ شاشة قفل ووسيط دفع لا يحملان بيانات حساسة.",
            en: "Only an object ID in push, authenticated details from your server; lock screen and push intermediary carry no sensitive data.",
          },
        },
      },
      {
        title: {
          ar: "خدمة أمامية وقيود بطارية باحترام",
          en: "Foreground service and battery limits respected",
        },
        paragraphs: {
          ar: [
            "خدمة أمامية لعمل طويل مرئي: إشعار دائم يشرح عملًا وزر إيقاف، ونوع خدمة معلن (وسائط، موقع، مزامنة بيانات) وإذن بحسب نوع، وبدء من واجهة غالبًا لا خلفية صامتة. تشغيل موسيقى وتتبع رحلة ورفع ملف كبير أمثلة مشروعة؛ مزامنة صامتة طويلة بلا رؤية مكانها WorkManager لا خدمة أمامية متنكرة.",
            "خمول Doze يؤجل شبكة وعملًا غير عاجل عند سكون جهاز، وقيود انتظار تطبيق تحد عمل تطبيقات نادرًا ما تُستخدم. تجميع مزامنة وشروط وتراجع يحترمان بطارية فيكافئ نظام عملك بموثوقية. محاولة الالتفاف بإيقاظات متكررة تستنزف بطارية وتُقيّد أكثر.",
          ],
          en: [
            "A foreground service serves long visible work: a persistent notification explaining the work with a stop button, a declared service type (media, location, data sync) with matching permission, and starting mostly from UI, not silent background. Music playback, trip tracking, and large file upload are legitimate examples; long silent sync without visibility belongs in WorkManager, not a disguised foreground service.",
            "Doze defers network and non-urgent work when the device is idle; App Standby limits rarely used apps' work. Batched sync, constraints, and backoff respect battery so the system rewards your work with reliability. Circumvention attempts with repeated wakeups drain battery and get restricted further.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '// خدمة أمامية لرفع كبير مرئي بإشعار وتحكم مستخدم\nval notification = NotificationCompat.Builder(this, "uploads")\n    .setContentTitle("جارٍ رفع الملف")\n    .setProgress(100, progress, false)\n    .addAction(0, "إيقاف", stopPendingIntent)\n    .build()\nstartForeground(UPLOAD_ID, notification,\n    ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)',
          explanation: {
            ar: "إشعار دائم بتقدم وزر إيقاف ونوع خدمة معلن؛ عمل طويل مرئي بتحكم مستخدم لا خلفية صامتة متنكرة.",
            en: "A persistent notification with progress, stop button, and declared service type; long visible work under user control, not disguised silent background.",
          },
          expectedOutput: "رفع كبير مرئي بإشعار تقدم وتحكم إيقاف",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خدمة أمامية لمزامنة صامتة إساءة يقيدها نظام",
            en: "Warning: a foreground service for silent sync is abuse the system restricts",
          },
          body: {
            ar: "إشعار دائم بلا قيمة مرئية لمستخدم يغضبه ويراجعه متجر؛ WorkManager لمؤجل صامت مضمون.",
            en: "A persistent notification without visible user value angers users and draws store review; WorkManager for guaranteed silent deferred work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قناة إشعارات واحدة لكل شيء",
          en: "Mistake: one notification channel for everything",
        },
        body: {
          ar: "مستخدم يسكت تسويقًا فيقتل رسائل عاجلة؛ قنوات بأنواع وأهمية منفصلة.",
          en: "A user silences marketing and kills urgent messages; channels by type and importance.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بيانات حساسة في حمولة دفع وشاشة قفل",
          en: "Mistake: sensitive data in push payload and lock screen",
        },
        body: {
          ar: "معرف كائن فقط وتفاصيل مصادقة؛ دفع وسيط وشاشة قفل ليسا خزنة أسرار.",
          en: "Object ID only and authenticated details; push intermediary and lock screen are not a secrets vault.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمة خلفية صامتة طويلة بلا رؤية",
          en: "Mistake: long silent background service without visibility",
        },
        body: {
          ar: "نظام حديث يقيدها ويقتلها وبطارية تستنزف؛ WorkManager لمؤجل وخدمة أمامية لمرئي فقط.",
          en: "Modern systems restrict and kill it, draining battery; WorkManager for deferred, foreground service for visible only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إشعارات بقنوات وروابط عميقة",
          en: "Exercise: notifications with channels and deep links",
        },
        prompt: {
          ar: "ابنِ قناتي تذكير ورسائل بأهمية مختلفة وإشعارًا برابط عميق لدرس وإجراء إنجاز، واختبر إسكات قناة واحدة.",
          en: "Build reminder and message channels with different importance and a notification deep-linking to a lesson with a done action; test silencing one channel.",
        },
        requirements: {
          ar: [
            "إسكات تذكيرات لا يقتل رسائل عاجلة.",
            "نقر إشعار يفتح درسًا محددًا لا رئيسية عامة.",
          ],
          en: [
            "Silencing reminders does not kill urgent messages.",
            "Notification tap opens a specific lesson, not generic home.",
          ],
        },
        hint: {
          ar: "PendingIntent برابط عميق آمن النوع لوجهة تفاصيل.",
          en: "A PendingIntent with a type-safe deep link to the detail destination.",
        },
        solution: {
          language: "kotlin",
          code: 'val intent = Intent(Intent.ACTION_VIEW,\n    Uri.parse("https://example.com/lessons/7"))\nval pending = PendingIntent.getActivity(\n    context, 7, intent,\n    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)',
          explanation: {
            ar: "نية معلقة ثابتة برابط درس محدد وإذن ضيق لا قابل لتعديل خارجي.",
            en: "An immutable pending intent with a specific lesson link, narrow and not externally mutable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار أداة خلفية بسيناريوهات",
          en: "Exercise: choosing background tools by scenario",
        },
        prompt: {
          ar: "صنّف أعمالًا: مزامنة ليلية ورفع فيديو كبير وتشغيل صوت وتنبيه خادم، واختر أداة لكلٍّ بمبرر ضمان ورؤية وبطارية.",
          en: "Classify work: nightly sync, large video upload, audio playback, and server alert; choose a tool per item justified by guarantee, visibility, and battery.",
        },
        requirements: {
          ar: [
            "كل عمل أداة بمبرر ضمان ورؤية.",
            "لا خدمة أمامية لعمل صامت مؤجل.",
          ],
          en: [
            "Each work item has a tool justified by guarantee and visibility.",
            "No foreground service for silent deferred work.",
          ],
        },
        hint: {
          ar: "WorkManager مؤجل مضمون وخدمة أمامية مرئي طويل وFCM دفع خادم.",
          en: "WorkManager guaranteed deferred, foreground service long visible, FCM server push.",
        },
        solution: {
          language: "kotlin",
          code: 'val choices = mapOf(\n    "nightly sync" to "WorkManager",\n    "large upload" to "Foreground Service",\n    "audio playback" to "Foreground Service",\n    "server alert" to "FCM",\n)',
          explanation: {
            ar: "خريطة قرار أدوات خلفية بضمان ورؤية لا عادة قديمة.",
            en: "A background-tool decision map by guarantee and visibility, not old habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قنوات إشعارات بأنواع وأهمية يتحكم بها مستخدم منفصلة.",
      "FCM دفع خادم بمعرف فقط وتفاصيل مصادقة وأولوية مدروسة.",
      "WorkManager مؤجل مضمون وخدمة أمامية لطويل مرئي فقط.",
      "بطارية وخمول قيود تصميم تحترم بشروط وتراجع وتجميع.",
      "إشعارات مقاسة بقبول وفتح وإلغاء قبل فقد إذن كامل بإزعاج.",
    ],
    takeawaysEn: [
      "Notification channels by type and importance, user-controlled separately.",
      "FCM server push with ID only, authenticated details, considered priority.",
      "WorkManager guaranteed deferred; foreground service for long visible only.",
      "Battery and Doze are design limits respected with constraints, backoff, batching.",
      "Notifications measured by opt-in/open/opt-out before annoyance loses the whole permission.",
    ],
    glossary: [
      {
        term: "قناة الإشعارات (Notification Channel)",
        definition: {
          ar: "نوع إشعارات بأهمية وصوت يتحكم بهما مستخدم.",
          en: "A notification type whose importance/sound the user controls.",
        },
      },
      {
        term: "الخدمة الأمامية (Foreground Service)",
        definition: {
          ar: "عمل طويل مرئي بإشعار دائم وتحكم مستخدم.",
          en: "Long visible work with a persistent notification and user control.",
        },
      },
      {
        term: "رسائل Firebase السحابية (FCM)",
        definition: {
          ar: "قناة دفع خادم لجهاز برمز تسجيل.",
          en: "A server-push channel to a device by registration token.",
        },
      },
      {
        term: "الخمول (Doze)",
        definition: {
          ar: "تأجيل نظام عملًا خلفيًا عند سكون جهاز لحماية بطارية.",
          en: "System deferring background work on idle device to protect battery.",
        },
      },
      {
        term: "رمز الجهاز (Device Token)",
        definition: {
          ar: "معرف دفع متجدد يربط خادمًا بجهاز مستخدم.",
          en: "A refreshing push identifier tying a server to a user device.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'class AppMessagingService : FirebaseMessagingService() {\n    override fun onNewToken(token: String) {\n        // ارفع رمزًا لخادمك مرتبطًا بمستخدم مسجل\n        uploadToken(token)\n    }\n    override fun onMessageReceived(message: RemoteMessage) {\n        val lessonId = message.data["lessonId"]\n        if (lessonId != null) showLessonNotification(lessonId)\n    }\n}',
    quiz: [
      {
        questionAr:
          "مستخدم أسكت إشعارات تسويق فماتت رسائل عاجلة لأن قناة واحدة. علاج؟",
        questionEn:
          "A user silenced marketing notifications and urgent messages died because of one channel. Cure?",
        optionsAr: [
          "إشعارات أعلى صوتًا دائمًا",
          "قنوات منفصلة بأنواع وأهمية لكل غرض",
          "منع مستخدم من إسكات قناة",
          "حذف إشعارات عاجلة من منتج",
        ],
        optionsEn: [
          "Always louder notifications",
          "Separate channels by type and importance per purpose",
          "Block users from silencing channels",
          "Delete urgent notifications from the product",
        ],
        answer: 1,
        explanationAr: "قنوات تفصل تحكم مستخدم بحسب قيمة إشعار.",
        explanationEn: "Channels separate user control by notification value.",
      },
      {
        questionAr:
          "مزامنة صامتة طويلة بخدمة أمامية وإشعار دائم بلا قيمة مرئية. أداة صحيحة؟",
        questionEn:
          "Long silent sync via foreground service and persistent notification without visible value. Correct tool?",
        optionsAr: [
          "خدمة خلفية صامتة أطول",
          "إيقاظ جهاز كل دقيقة قسرًا",
          "WorkManager مؤجل مضمون بشروط وتراجع",
          "إشعار دائم أجمل فقط",
        ],
        optionsEn: [
          "Longer silent background service",
          "Force-wake the device every minute",
          "WorkManager guaranteed deferred with constraints and backoff",
          "Only a prettier persistent notification",
        ],
        answer: 2,
        explanationAr: "مرئي طويل لخدمة أمامية وصامت مؤجل لWorkManager.",
        explanationEn:
          "Long visible for foreground service; silent deferred for WorkManager.",
      },
      {
        questionAr: "حمولة دفع تحمل نص رسالة حساسة تظهر شاشة قفل. تصميم آمن؟",
        questionEn:
          "A push payload carries sensitive message text shown on the lock screen. Safe design?",
        optionsAr: [
          "تشفير نص بمفتاح في حمولة نفسها",
          "إخفاء إشعار بعد عرضه",
          "دفع بلا إشعار مرئي دائمًا لكل شيء",
          "معرف كائن فقط وتفاصيل تجلب مصادقة داخل تطبيق",
        ],
        optionsEn: [
          "Encrypt text with a key in the same payload",
          "Hide the notification after showing it",
          "Always data-only push for everything",
          "Object ID only; details fetched authenticated inside the app",
        ],
        answer: 3,
        explanationAr: "دفع وشاشة قفل ليسا قناة أسرار.",
        explanationEn: "Push and lock screen are not a secrets channel.",
      },
      {
        questionAr:
          "كل رسائل FCM بأولوية عالية لتذكيرات عادية فتدهور تسليم عاجل. قاعدة؟",
        questionEn:
          "All FCM messages high priority for ordinary reminders degraded urgent delivery. Rule?",
        optionsAr: [
          "أولوية عالية لفورية حقيقية فقط وعادية لغيرها",
          "أولوية أعلى دائمًا أسرع بلا ثمن",
          "حذف FCM واستخدام مؤقتات محلية لكل شيء",
          "رسائل أكثر تعوض تدهور تسليم",
        ],
        optionsEn: [
          "High priority only for genuine immediacy; normal otherwise",
          "Higher priority always faster at no cost",
          "Delete FCM and use local timers for everything",
          "More messages compensate delivery degradation",
        ],
        answer: 0,
        explanationAr: "إساءة أولوية يقيدها نظام وتضر مهمًا لاحقًا.",
        explanationEn:
          "Priority abuse is system-throttled and harms later important messages.",
      },
    ],
  },
  {
    slug: "camera-media-location-sensors",
    titleAr: "الكاميرا بـCameraX والوسائط بـMedia3 والموقع والحساسات",
    titleEn: "Camera with CameraX, media with Media3, location, and sensors",
    summaryAr:
      "عتاد هاتف غني يحتاج تجريدًا يحمي من اختلاف مصنعين: CameraX لمعاينة والتقاط وتحليل صور، وMedia3 لتشغيل صوت وفيديو بخلفية وتحكم نظام، وموقع مدمج بدقة وطاقة مدروستين، وحساسات بلا استنزاف بطارية. هذا الدرس يبني ميزات عتاد إنتاجية بأذونات أقل ودورة حياة صحيحة وتجربة بديلة عند غياب عتاد.",
    summaryEn:
      "Rich phone hardware needs abstraction shielding manufacturer differences: CameraX for preview, capture, and image analysis; Media3 for audio/video playback with background and system controls; fused location with considered accuracy and energy; and sensors without battery drain. This lesson builds production hardware features with least permissions, correct lifecycle, and fallback when hardware is absent.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/training/camerax",
    prerequisitesAr: [
      "درس الأذونات والخصوصية ومنتقيات نظام.",
      "خدمات وإشعارات وخلفية من درس سابق.",
    ],
    prerequisitesEn: [
      "The permissions/privacy lesson and system pickers.",
      "Services, notifications, and background from the previous lesson.",
    ],
    objectivesAr: [
      "بناء معاينة والتقاط CameraX مرتبطين بدورة حياة شاشة.",
      "تحليل صور حية بضغط خلفي وبلا حجب معاينة أو تسرب إطارات.",
      "تشغيل وسائط Media3 بخلفية وتحكم إشعار وجلسة وسائط نظام.",
      "طلب موقع بدقة مناسبة لغرض وطاقة ومقدمة/خلفية بحدود خصوصية.",
      "قراءة حساسات بمعدل مناسب وإلغاء تسجيل عند مغادرة شاشة.",
    ],
    objectivesEn: [
      "Build CameraX preview and capture bound to screen lifecycle.",
      "Analyze live images with backpressure without blocking preview or leaking frames.",
      "Play Media3 media with background, notification controls, and system media session.",
      "Request location with purpose-fitting accuracy, energy, and foreground/background privacy limits.",
      "Read sensors at a fitting rate, unregistering when leaving the screen.",
    ],
    explanationAr: [
      "CameraX طبقة تجريد فوق Camera2 تخفي اختلاف مصنعين وأجهزة: حالات استخدام (Use Cases) معاينة والتقاط صورة وتحليل صورة وفيديو تُربط بدورة حياة مالك فتبدأ وتتوقف مع شاشة تلقائيًا. إذن كاميرا عند معاينة مدمجة فقط؛ لقطة بسيطة بنية نظام بلا إذن كما سبق. اختيار عدسة أمامية وخلفية ونسبة أبعاد وفلاش قدرات تُفحص لا تُفترض في كل جهاز.",
      "تحليل صورة حية لباركود أو وجه أو مستند يعالج إطارات بضغط خلفي (Backpressure): استراتيجية إبقاء أحدث إطار فقط عند بطء تحليل فلا تتراكم إطارات قديمة وتتأخر نتيجة. كل إطار صورة يجب إغلاقه بعد تحليل وإلا توقفت معاينة بتسرب مخازن. تحليل على خيط خلفي ونتائج لحالة شاشة بلا حجب رسم.",
      "Media3 مشغل وسائط حديث بصوت وفيديو وقوائم وبث تكيفي، وجلسة وسائط (Media Session) تربطه بتحكم نظام وإشعار وسماعات وأزرار عتاد، وخدمة أمامية لتشغيل خلفي طويل مرئي. حالة تشغيل وموضع وسرعة وترجمة مصدر حقيقة مشغل واحد لا متغيرات واجهة متضاربة. تحميل وسائط دون اتصال بإدارة تنزيلات ومساحة وتراخيص محتوى.",
      "موقع مدمج (Fused Location) يوازن GPS وشبكة وحساسات بدقة وطاقة بحسب طلب: دقة عالية لملاحة لحظية بكلفة بطارية، ومتوازنة لتقريب مدينة، ومنخفضة لخلفية نادرة. موقع خلفي إذن منفصل صارم ومراجعة متجر وغرض معلن؛ أغلب تطبيقات تكفيها مقدمة عند استخدام. حساسات حركة واتجاه وضوء بمعدل عينات مناسب لغرض وإلغاء تسجيل عند إخفاء شاشة حتى لا تستنزف بطارية صامتة.",
    ],
    explanationEn: [
      "CameraX is an abstraction over Camera2 hiding manufacturer/device differences: preview, image capture, image analysis, and video use cases bind to an owner lifecycle, starting and stopping with the screen automatically. Camera permission only for embedded preview; a simple snapshot via system intent needs none, as before. Front/back lens, aspect ratio, and flash are capabilities to check, not assume on every device.",
      "Live image analysis for barcode, face, or document processes frames with backpressure: a keep-only-latest strategy when analysis is slow so stale frames do not accumulate and delay results. Every image frame must close after analysis or preview stalls from buffer leaks. Analysis runs on a background thread, results going to screen state without blocking drawing.",
      "Media3 is the modern media player for audio/video, playlists, and adaptive streaming; a media session ties it to system controls, notification, headphones, and hardware buttons, with a foreground service for long background playback. Playback state, position, speed, and captions have one player source of truth, not conflicting UI variables. Offline media download needs download management, space, and content licensing.",
      "Fused location balances GPS, network, and sensors by requested accuracy/energy: high accuracy for momentary navigation at battery cost, balanced for city approximation, low for rare background. Background location is a separate strict permission with store review and declared purpose; most apps need foreground-while-in-use only. Motion, orientation, and light sensors use a purpose-fitting sample rate and unregister when the screen hides, lest they silently drain battery.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل تحليل ووسائط، هذه معاينة كاميرا CameraX مرتبطة بدورة حياة شاشة. لاحظ أن ربط دورة الحياة يبدأ ويوقف تلقائيًا.",
          ],
          en: [
            "Before analysis and media, here is a CameraX preview bound to screen lifecycle. Notice lifecycle binding starts and stops automatically.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "@Composable\nfun CameraPreview() {\n    val context = LocalContext.current\n    val lifecycleOwner = LocalLifecycleOwner.current\n    AndroidView(factory = { ctx ->\n        val previewView = PreviewView(ctx)\n        val cameraProviderFuture = ProcessCameraProvider.getInstance(ctx)\n        cameraProviderFuture.addListener({\n            val provider = cameraProviderFuture.get()\n            val preview = Preview.Builder().build().also {\n                it.surfaceProvider = previewView.surfaceProvider\n            }\n            provider.bindToLifecycle(\n                lifecycleOwner, CameraSelector.DEFAULT_BACK_CAMERA, preview)\n        }, ContextCompat.getMainExecutor(ctx))\n        previewView\n    })\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `CameraPreview` مكوّن Compose يستضيف معاينة كاميرا تقليدية بجسر AndroidView. (2) `LocalLifecycleOwner` مالك دورة حياة شاشة لربط كاميرا ببدء وإيقاف تلقائيين. (3) `PreviewView` سطح عرض معاينة كاميرا من CameraX. (4) `ProcessCameraProvider` مدير كاميرات جهاز يهيأ غير متزامن. (5) `Preview.Builder` حالة استخدام معاينة بسطح عرض مرتبط. (6) `bindToLifecycle` ربط معاينة بعدسة خلفية ودورة حياة فتتوقف كاميرا بمغادرة شاشة. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `CameraPreview` is a Compose component hosting a legacy camera preview via AndroidView bridge. (2) `LocalLifecycleOwner` is the screen lifecycle owner binding camera start/stop automatically. (3) `PreviewView` is CameraX's camera preview surface. (4) `ProcessCameraProvider` is the device camera manager initializing asynchronously. (5) `Preview.Builder` is a preview use case with a bound surface provider. (6) `bindToLifecycle` binds preview to back lens and lifecycle so the camera stops leaving the screen. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "معاينة كاميرا حية تتوقف تلقائيًا بمغادرة الشاشة",
        },
      },
      {
        title: {
          ar: "تحليل صورة بضغط خلفي وإغلاق إطارات",
          en: "Image analysis with backpressure and frame closing",
        },
        paragraphs: {
          ar: [
            "محلل صورة يستقبل إطارات بمعدل كاميرا؛ تحليل بطيء بلا ضغط خلفي يراكم إطارات قديمة فتظهر نتيجة باركود غادر الشاشة. استراتيجية إبقاء أحدث فقط تسقط قديمًا عند انشغال محلل، وتحليل على منفذ خلفي، وكل إطار يُغلق في finally مهما حدث. نتيجة تحليل حالة شاشة تحدّث بلا حجب معاينة.",
            "قدرات جهاز تختلف: عدسات وفلاش ودقة تحليل ونسبة أبعاد تُفحص وتُختار بدائل محترمة. اختبار كاميرا على أجهزة مصنعين متعددين ضرورة لأن تجريدًا يقلل اختلافًا لا يلغيه تمامًا في عتاد غريب.",
          ],
          en: [
            "An image analyzer receives frames at camera rate; slow analysis without backpressure accumulates stale frames so a barcode result appears after leaving the screen. A keep-only-latest strategy drops stale frames while the analyzer is busy; analysis runs on a background executor; every frame closes in finally whatever happens. Analysis results update screen state without blocking preview.",
            "Device capabilities vary: lenses, flash, analysis resolution, and aspect ratio are checked with respectable fallbacks chosen. Camera testing on multiple manufacturers' devices is necessary because abstraction reduces difference without wholly eliminating it on exotic hardware.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "val analysis = ImageAnalysis.Builder()\n    .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)\n    .build()\nanalysis.setAnalyzer(cameraExecutor) { imageProxy ->\n    try {\n        val result = scanBarcode(imageProxy)\n        onResult(result)\n    } finally {\n        imageProxy.close() // إغلاق إطار دائمًا وإلا توقفت معاينة\n    }\n}",
          explanation: {
            ar: "ضغط خلفي بأحدث إطار فقط وإغلاق مضمون في finally؛ تحليل حي سريع بلا تسرب مخازن أو نتائج قديمة.",
            en: "Backpressure with latest frame only and guaranteed closing in finally; fast live analysis without buffer leaks or stale results.",
          },
          expectedOutput: "مسح باركود حي بنتيجة حديثة ومعاينة سلسة",
        },
      },
      {
        title: {
          ar: "Media3 وموقع وحساسات بطاقة مدروسة",
          en: "Media3, location, and sensors with considered energy",
        },
        paragraphs: {
          ar: [
            "مشغل Media3 بجلسة وسائط يظهر تحكمًا في إشعار وشاشة قفل وسماعات، وخدمة أمامية لتشغيل خلفي طويل. موضع وحالة تشغيل من مشغل نفسه لحالة شاشة، واستئناف بعد مقاطعة مكالمة أو سماعة بتركيز صوت (Audio Focus) محترم لا صراع تطبيقات صوت. بث تكيفي يبدل جودة بحسب شبكة وذاكرة مؤقتة مضبوطة.",
            "موقع بدقة لغرض: ملاحة عالية لحظية، وتقريب متوازن، وخلفية نادرة منخفضة بإذن صارم. حساسات بمعدل عينات أدنى يكفي غرضًا وإلغاء تسجيل عند إخفاء. طاقة بطارية قرار تصميم في كل عتاد: دقة ومعدل ومدة بقدر حاجة معلنة لا أقصى ممكن دائمًا.",
          ],
          en: [
            "A Media3 player with a media session shows controls in notification, lock screen, and headphones, with a foreground service for long background playback. Position and playback state come from the player itself to screen state; resume after call/headphone interruption respects audio focus rather than fighting other audio apps. Adaptive streaming switches quality by network with tuned buffering.",
            "Location accuracy by purpose: high momentary navigation, balanced approximation, rare low background with strict permission. Sensors at the lowest sample rate suiting purpose, unregistering on hide. Battery energy is a design decision in all hardware: accuracy, rate, and duration by declared need, not always maximum possible.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "val locationRequest = LocationRequest.Builder(\n    Priority.PRIORITY_BALANCED_POWER_ACCURACY, 10_000)\n    .setMinUpdateIntervalMillis(5_000)\n    .build()\n// دقة متوازنة كل عشر ثوانٍ لتقريب مدينة لا ملاحة لحظية",
          explanation: {
            ar: "طلب موقع متوازن طاقة ودقة بفاصل مدروس؛ أقصى دقة لحظية لملاحة فقط بكلفة بطارية معلنة.",
            en: "A balanced power/accuracy location request at a considered interval; maximum momentary accuracy for navigation only at declared battery cost.",
          },
          expectedOutput: "موقع تقريبي موفر بطارية لغرض مدينة",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطار تحليل لا يُغلق فتتوقف معاينة",
          en: "Mistake: analysis frame never closed, preview stalls",
        },
        body: {
          ar: "مخازن صور تتسرب حتى جمود؛ إغلاق إطار في finally دائمًا مهما كانت نتيجة.",
          en: "Image buffers leak to a freeze; always close the frame in finally whatever the result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة موقع قصوى دائمة لغرض تقريبي",
          en: "Mistake: permanent maximum location accuracy for an approximate purpose",
        },
        body: {
          ar: "بطارية تستنزف وخصوصية تتسع بلا قيمة؛ دقة ومعدل بقدر غرض معلن.",
          en: "Battery drains and privacy widens without value; accuracy and rate by declared purpose.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساس مسجل بعد مغادرة شاشة",
          en: "Mistake: sensor still registered after leaving the screen",
        },
        body: {
          ar: "استنزاف صامت وبيانات بلا مستهلك؛ إلغاء تسجيل مرتبط بدورة حياة دائمًا.",
          en: "Silent drain and data without a consumer; unregistering tied to lifecycle always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ماسح باركود CameraX",
          en: "Exercise: CameraX barcode scanner",
        },
        prompt: {
          ar: "ابنِ معاينة وتحليل باركود بضغط خلفي وإغلاق إطارات وبديل إدخال يدوي عند رفض إذن كاميرا.",
          en: "Build preview and barcode analysis with backpressure, frame closing, and manual-entry fallback on camera-permission denial.",
        },
        requirements: {
          ar: [
            "نتيجة حديثة لا إطارات قديمة متراكمة.",
            "رفض إذن يبقي إدخالًا يدويًا مفيدًا.",
          ],
          en: [
            "Fresh results, no accumulated stale frames.",
            "Permission denial keeps useful manual entry.",
          ],
        },
        hint: {
          ar: "STRATEGY_KEEP_ONLY_LATEST وإغلاق إطار في finally.",
          en: "STRATEGY_KEEP_ONLY_LATEST and frame closing in finally.",
        },
        solution: {
          language: "kotlin",
          code: "analysis.setAnalyzer(executor) { proxy ->\n    try { onBarcode(scan(proxy)) } finally { proxy.close() }\n}",
          explanation: {
            ar: "تحليل خلفي بإغلاق مضمون وضغط أحدث إطار فقط.",
            en: "Background analysis with guaranteed closing and latest-frame backpressure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشغل صوت Media3 بخلفية",
          en: "Exercise: Media3 audio player with background",
        },
        prompt: {
          ar: "شغّل صوتًا بجلسة وسائط وإشعار تحكم وخدمة أمامية وتركيز صوت، واختبر مقاطعة وسماعة وشاشة قفل.",
          en: "Play audio with a media session, control notification, foreground service, and audio focus; test interruption, headphones, and lock screen.",
        },
        requirements: {
          ar: [
            "تحكم نظام وإشعار يعملان خلفيًا.",
            "مقاطعة صوت توقف وتستأنف باحترام تركيز.",
          ],
          en: [
            "System and notification controls work in background.",
            "Audio interruption pauses and resumes respecting focus.",
          ],
        },
        hint: {
          ar: "جلسة وسائط مصدر تحكم نظام واحد لا أزرار واجهة فقط.",
          en: "A media session is the one system-control source, not UI buttons only.",
        },
        solution: {
          language: "kotlin",
          code: "val player = ExoPlayer.Builder(context).build()\nval session = MediaSession.Builder(context, player).build()\nplayer.setMediaItem(MediaItem.fromUri(audioUri))\nplayer.prepare()\nplayer.play()",
          explanation: {
            ar: "مشغل وجلسة وسائط يربطان تشغيلًا بتحكم نظام وإشعار.",
            en: "Player and media session tie playback to system controls and notification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CameraX حالات استخدام مرتبطة بدورة حياة تخفي اختلاف مصنعين.",
      "تحليل حي بضغط أحدث إطار وإغلاق مضمون لكل إطار.",
      "Media3 جلسة وسائط وخدمة أمامية لتشغيل خلفي طويل مرئي.",
      "موقع وحساسات بدقة ومعدل ومدة بقدر غرض وطاقة معلنة.",
      "قدرات عتاد تُفحص وبديل محترم عند غياب أو رفض إذن.",
    ],
    takeawaysEn: [
      "CameraX use cases bound to lifecycle hide manufacturer differences.",
      "Live analysis with latest-frame backpressure and guaranteed frame closing.",
      "Media3 media session and foreground service for long visible background playback.",
      "Location and sensors with accuracy, rate, and duration by declared purpose and energy.",
      "Hardware capabilities are checked with a respectable fallback on absence or denial.",
    ],
    glossary: [
      {
        term: "حالة استخدام كاميرا (Camera Use Case)",
        definition: {
          ar: "معاينة أو التقاط أو تحليل مرتبط بدورة حياة.",
          en: "Preview, capture, or analysis bound to lifecycle.",
        },
      },
      {
        term: "الضغط الخلفي (Backpressure)",
        definition: {
          ar: "إسقاط إطارات قديمة عند بطء تحليل لإبقاء أحدث.",
          en: "Dropping stale frames when analysis is slow, keeping latest.",
        },
      },
      {
        term: "جلسة الوسائط (Media Session)",
        definition: {
          ar: "ربط مشغل بتحكم نظام وإشعار وسماعات.",
          en: "Tying a player to system controls, notification, and headphones.",
        },
      },
      {
        term: "الموقع المدمج (Fused Location)",
        definition: {
          ar: "توازن GPS وشبكة وحساسات بدقة وطاقة مطلوبة.",
          en: "Balancing GPS, network, and sensors by requested accuracy/energy.",
        },
      },
      {
        term: "تركيز الصوت (Audio Focus)",
        definition: {
          ar: "تنسيق تشغيل صوت بين تطبيقات ومقاطعات.",
          en: "Coordinating audio playback among apps and interruptions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "val analysis = ImageAnalysis.Builder()\n    .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)\n    .build()\nanalysis.setAnalyzer(cameraExecutor) { imageProxy ->\n    try {\n        val result = scanBarcode(imageProxy)\n        onResult(result)\n    } finally {\n        imageProxy.close() // إغلاق إطار دائمًا وإلا توقفت معاينة\n    }\n}",
    quiz: [
      {
        questionAr: "معاينة كاميرا تجمدت بعد تحليل باركود طويل. سبب أرجح؟",
        questionEn:
          "Camera preview froze after long barcode analysis. Likeliest cause?",
        optionsAr: [
          "عدسة كاميرا تحتاج تنظيفًا برمجيًا",
          "باركود كبير جدًا على جهاز",
          "إطارات صورة لا تُغلق فتتسرب مخازن وتتوقف معاينة",
          "إذن كاميرا انتهى أثناء تحليل",
        ],
        optionsEn: [
          "Camera lens needs software cleaning",
          "Barcode too large for the device",
          "Image frames never closed, buffers leak and preview stalls",
          "Camera permission expired during analysis",
        ],
        answer: 2,
        explanationAr: "كل إطار تحليل يُغلق في finally مهما حدث.",
        explanationEn:
          "Every analysis frame closes in finally whatever happens.",
      },
      {
        questionAr:
          "نتيجة مسح قديمة تصل بعد تحريك كاميرا لباركود آخر. استراتيجية علاج؟",
        questionEn:
          "A stale scan result arrives after moving camera to another barcode. Strategy cure?",
        optionsAr: [
          "تحليل كل إطار بترتيب صارم دائمًا",
          "إبطاء كاميرا لسرعة تحليل",
          "حذف تحليل حي نهائيًا",
          "ضغط خلفي بإبقاء أحدث إطار فقط عند بطء تحليل",
        ],
        optionsEn: [
          "Analyze every frame in strict order always",
          "Slow the camera to analysis speed",
          "Delete live analysis entirely",
          "Backpressure keeping only the latest frame when analysis is slow",
        ],
        answer: 3,
        explanationAr: "أحدث إطار وحده يهم مسحًا حيًا.",
        explanationEn: "Only the latest frame matters for live scanning.",
      },
      {
        questionAr:
          "تطبيق مدينة يطلب موقعًا دقيقًا لحظيًا دائمًا فيستنزف بطارية. ضبط مهني؟",
        questionEn:
          "A city app requests permanent precise momentary location draining battery. Professional tuning?",
        optionsAr: [
          "دقة متوازنة وفاصل مدروس لغرض تقريب لا ملاحة",
          "دقة قصوى أطول لتعويض بطارية",
          "موقع خلفي دائم بإذن أوسع",
          "GPS وحده بلا شبكة دائمًا",
        ],
        optionsEn: [
          "Balanced accuracy and considered interval for approximation, not navigation",
          "Longer maximum accuracy to compensate battery",
          "Permanent background location with wider permission",
          "GPS alone without network always",
        ],
        answer: 0,
        explanationAr: "دقة ومعدل بقدر غرض وطاقة معلنة.",
        explanationEn: "Accuracy and rate by purpose and declared energy.",
      },
      {
        questionAr:
          "تشغيل صوت خلفي بلا جلسة وسائط فلا تحكم شاشة قفل أو سماعة. مكوّن ناقص؟",
        questionEn:
          "Background audio without a media session has no lock-screen or headphone control. Missing component?",
        optionsAr: [
          "زر تشغيل أكبر في واجهة",
          "جلسة وسائط تربط مشغلًا بتحكم نظام وإشعار",
          "إشعار عادي بلا إجراءات",
          "خدمة خلفية صامتة أطول",
        ],
        optionsEn: [
          "A bigger play button in UI",
          "A media session tying the player to system controls and notification",
          "A plain notification without actions",
          "A longer silent background service",
        ],
        answer: 1,
        explanationAr: "جلسة وسائط عقد تحكم نظام لمشغل.",
        explanationEn:
          "A media session is the system-control contract for a player.",
      },
    ],
  },
  {
    slug: "android-security-keystore-network-play-integrity",
    titleAr: "أمن أندرويد: Keystore وتشفير وشبكة وPlay Integrity",
    titleEn:
      "Android security: Keystore, encryption, network, and Play Integrity",
    summaryAr:
      "تطبيق يحمل حسابات وبيانات يحتاج أمنًا بطبقات: صندوق رمل نظام، ومفاتيح Keystore عتادية، وتخزين مشفر، وHTTPS صارم، وتصدير مكونات ضيق، وتعتيم شيفرة وPlay Integrity ضد عبث. هذا الدرس يبني نموذج تهديد عمليًا بلا وهم أمن مطلق: سر خادم لا يخزن في تطبيق، ومفتاح لا يغادر عتادًا، وتحقق خادم لا يثق بعميل.",
    summaryEn:
      "An app carrying accounts and data needs layered security: system sandbox, hardware-backed Keystore keys, encrypted storage, strict HTTPS, narrow component exporting, code obfuscation, and Play Integrity against tampering. This lesson builds a practical threat model without absolute-security illusion: server secrets never stored in an app, keys never leaving hardware, and server validation never trusting the client.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/training/articles/keystore",
    prerequisitesAr: [
      "دروس أذونات وشبكات وDataStore ومشاركة ملفات.",
      "مفاهيم تشفير أساسية من كورس أمن أو خبرة عامة.",
    ],
    prerequisitesEn: [
      "Permissions, networking, DataStore, and file-sharing lessons.",
      "Basic cryptography concepts from a security course or general experience.",
    ],
    objectivesAr: [
      "رسم نموذج تهديد تطبيق: جهاز مروّت وشبكة معادية وتطبيق خبيث وعبث حزمة.",
      "حفظ رموز وأسرار محلية بتخزين مشفر ومفتاح Android Keystore.",
      "فرض HTTPS ورفض نص واضح وضبط تثبيت شهادة بقرار تشغيلي مدروس.",
      "تضييق مكونات مصدرة وروابط عميقة ومدخلات خارجية غير موثوقة.",
      "استخدام تعتيم R8 وPlay Integrity بحدودهما دون وهم حماية مطلقة.",
    ],
    objectivesEn: [
      "Draw an app threat model: rooted device, hostile network, malicious app, and package tampering.",
      "Store local tokens/secrets with encrypted storage and an Android Keystore key.",
      "Enforce HTTPS, reject cleartext, and decide certificate pinning with operational consideration.",
      "Narrow exported components, deep links, and untrusted external inputs.",
      "Use R8 obfuscation and Play Integrity within their limits without absolute-protection illusion.",
    ],
    explanationAr: [
      "نموذج تهديد أندرويد طبقات: صندوق رمل يعزل تطبيقًا عن غيره بهوية وملفات خاصة، لكن جهازًا مروّتًا أو مخترقًا يكسر افتراضات محلية، وشبكة معادية تراقب نصًا واضحًا، وتطبيقًا خبيثًا يستدعي مكونات مصدرة، وحزمة معبوثًا بها تُعاد توقيعها. أمن عميل يرفع كلفة هجوم ويحمي بيانات عابرة، ولا يجعل سر خادم آمنًا داخل تطبيق يوزع لملايين أجهزة تُفكك حزمته.",
      "Android Keystore يولّد مفاتيح تشفير داخل عتاد آمن غالبًا فلا تغادر مادة مفتاح خاصة جهازًا ولا تظهر في ذاكرة تطبيق. تخزين مشفر لرموز وبيانات حساسة محلية بمفتاح Keystore، وفتح بقفل شاشة أو بصمة عند حساسية عالية. مفتاح تشفير مكتوب في شيفرة أو ملف إعدادات سر مكشوف عند فك حزمة؛ مفتاح Keystore وحده تصميم صحيح.",
      "شبكة آمنة HTTPS دائمًا ورفض نص واضح في إنتاج بإعداد أمن شبكة، وشهادات نظام موثوقة افتراضيًا. تثبيت شهادة (Pinning) يضيق ثقة لشهادة خادمك ضد سلطة شهادات مخترقة لكنه يكسر تطبيقًا عند تدوير شهادة بلا خطة بديلة؛ قرار تشغيلي بمفاتيح احتياطية وتحديث عن بعد أو تجنب مدروس. تحقق خادم من كل طلب وصلاحية؛ عميل معبوث به لا يثق به خادم أبدًا.",
      "تعتيم R8 يصغّر ويشوّش أسماء شيفرة فيصعب قراءة حزمة مفككة لكنه لا يخفي سرًا مضمنًا. Play Integrity يمنح خادمك إشارة سلامة جهاز وحزمة وتثبيت متجر لقرارات مخاطرة، لا ضمانًا مطلقًا ولا بديل تحقق خادم. مكونات مصدرة ضيقة وروابط عميقة متحقق منها ومدخلات خارجية غير موثوقة تكمل طبقات دفاع عمق.",
    ],
    explanationEn: [
      "The Android threat model is layered: a sandbox isolates an app from others by identity and private files, but a rooted or compromised device breaks local assumptions, a hostile network watches cleartext, a malicious app invokes exported components, and a tampered package is re-signed. Client security raises attack cost and protects transient data; it never makes a server secret safe inside an app distributed to millions of devices whose package decompiles.",
      "Android Keystore generates encryption keys inside secure hardware usually, so private key material never leaves the device nor appears in app memory. Encrypted storage for local tokens and sensitive data uses a Keystore key, optionally gated by screen lock or biometrics at high sensitivity. An encryption key written in code or a config file is an exposed secret on package decompilation; a Keystore key alone is correct design.",
      "Secure network is HTTPS always with cleartext rejected in production via network security config, and system-trusted certificates by default. Certificate pinning narrows trust to your server certificate against a compromised certificate authority, but breaks the app on certificate rotation without a fallback plan; an operational decision with backup pins and remote update, or considered avoidance. The server validates every request and permission; a tampered client is never trusted by the server.",
      "R8 obfuscation shrinks and scrambles code names, making a decompiled package harder to read but never hiding an embedded secret. Play Integrity gives your server a device/package/store-install integrity signal for risk decisions, not an absolute guarantee or a substitute for server validation. Narrow exported components, validated deep links, and untrusted external inputs complete defense-in-depth layers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل نموذج التهديد، هذا مفتاح Keystore يولّد داخل عتاد آمن ولا يغادره. لاحظ أن شيفرتك تطلب عملية تشفير ولا ترى مفتاحًا.",
          ],
          en: [
            "Before the threat model, here is a Keystore key generated inside secure hardware and never leaving it. Notice your code requests an encryption operation and never sees a key.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'val keyGenerator = KeyGenerator.getInstance(\n    KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")\nkeyGenerator.init(\n    KeyGenParameterSpec.Builder(\n        "app_secret_key",\n        KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)\n        .setBlockModes(KeyProperties.BLOCK_MODE_GCM)\n        .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)\n        .build())\nkeyGenerator.generateKey() // مفتاح داخل Keystore لا في شيفرة',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `KeyGenerator.getInstance(AES, "AndroidKeyStore")` مولد مفتاح تشفير متماثل داخل Keystore نظام. (2) `KeyGenParameterSpec.Builder("app_secret_key", ...)` مواصفة مفتاح باسم وغرض تشفير وفك. (3) `PURPOSE_ENCRYPT or DECRYPT` غرض مقيد بعمليتين لا استخدام حر لأي شيء. (4) `BLOCK_MODE_GCM` نمط تشفير موثق يحمي سرية وسلامة معًا. (5) `generateKey()` توليد مفتاح داخل عتاد آمن غالبًا؛ مادته لا تظهر لشيفرتك. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.',
            en: 'Line by line: (1) `KeyGenerator.getInstance(AES, "AndroidKeyStore")` is a symmetric key generator inside the system Keystore. (2) `KeyGenParameterSpec.Builder("app_secret_key", ...)` specifies a named key with encrypt/decrypt purpose. (3) `PURPOSE_ENCRYPT or DECRYPT` restricts purpose to two operations, not free use for anything. (4) `BLOCK_MODE_GCM` is authenticated encryption protecting confidentiality and integrity together. (5) `generateKey()` generates the key inside secure hardware usually; its material never appears to your code. Try changing one value in the example and observe the difference yourself before continuing.',
          },
          expectedOutput: "مفتاح تشفير عتادي جاهز لتشفير رموز محلية",
        },
      },
      {
        title: {
          ar: "تخزين مشفر ورموز بلا أسرار في حزمة",
          en: "Encrypted storage and tokens without secrets in the package",
        },
        paragraphs: {
          ar: [
            "رمز وصول قصير العمر في ذاكرة أو تخزين مشفر، ورمز تحديث في تخزين مشفر بمفتاح Keystore وربما قفل بصمة لبيانات عالية حساسية. سر خادم أو مفتاح API خاص لا يوضع في تطبيق أبدًا؛ خادم وسيط يملكه وعميل يطلب عبر مصادقة مستخدم. مفتاح API عام مقيد ببصمة توقيع وحزمة وخدمة محددة استثناء مضبوط لا سرًا حقيقيًا.",
            "نسخ احتياطي سحابي ونقل جهاز قد يحملان بيانات حساسة لأماكن جديدة؛ استثناء ملفات حساسة من نسخ احتياطي أو تشفيرها بمفتاح لا ينتقل. حذف بيانات عند تسجيل خروج وإلغاء رموز خادم يكمل دورة حياة سر محلي.",
          ],
          en: [
            "A short-lived access token in memory or encrypted storage; a refresh token in encrypted storage with a Keystore key, possibly biometric-gated for high-sensitivity data. A server secret or private API key never goes in an app; an intermediary server owns it and the client requests via user authentication. A public API key restricted by signing fingerprint, package, and specific service is a controlled exception, not a real secret.",
            "Cloud backup and device transfer may carry sensitive data to new places; exclude sensitive files from backup or encrypt them with a non-transferring key. Deleting data on sign-out and revoking server tokens completes a local secret's lifecycle.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '// رمز تحديث في تخزين مشفر بمفتاح Keystore\n// لا مفتاح تشفير في شيفرة ولا رمز في DataStore عادي\nval encryptedPrefs = EncryptedSharedPreferences.create(\n    context, "secure_prefs",\n    MasterKey.Builder(context)\n        .setKeyScheme(MasterKey.KeyScheme.AES256_GCM).build(),\n    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,\n    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM)',
          explanation: {
            ar: "تخزين مشفر بمفتاح رئيسي Keystore لرموز حساسة؛ فك حزمة لا يكشف مفتاحًا ولا رموزًا نصية.",
            en: "Encrypted storage with a Keystore master key for sensitive tokens; package decompilation reveals neither key nor plaintext tokens.",
          },
          expectedOutput: "رموز محلية مشفرة بمفتاح عتادي لا في شيفرة",
        },
        table: {
          title: {
            ar: "قرار: سر بحسب مكان حفظه",
            en: "Decision: secret by storage place",
          },
          headers: {
            ar: ["السر", "المكان", "لماذا"],
            en: ["Secret", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مفتاح خادم خاص",
                "خادم وسيط فقط",
                "حزمة تطبيق تُفكك دائمًا",
              ],
              cellsEn: [
                "Private server key",
                "Intermediary server only",
                "App package always decompiles",
              ],
            },
            {
              cellsAr: [
                "رمز تحديث مستخدم",
                "تخزين مشفر Keystore",
                "حساسية محلية بعمر طويل",
              ],
              cellsEn: [
                "User refresh token",
                "Keystore encrypted storage",
                "Long-lived local sensitivity",
              ],
            },
            {
              cellsAr: [
                "مفتاح API عام مقيد",
                "حزمة بقيود بصمة وخدمة",
                "ليس سرًا حقيقيًا بقيود صارمة",
              ],
              cellsEn: [
                "Restricted public API key",
                "Package with fingerprint/service restrictions",
                "Not a real secret under strict restrictions",
              ],
            },
            {
              cellsAr: [
                "إعداد سمة ولغة",
                "DataStore عادي",
                "غير حساس بلا تشفير زائد",
              ],
              cellsEn: [
                "Theme/language setting",
                "Plain DataStore",
                "Non-sensitive, no excess encryption",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سر في حزمة تطبيق منشور لا سر",
            en: "Security: a secret in an app package is published, not secret",
          },
          body: {
            ar: "أي نص أو مفتاح مضمن يقرأ بفك حزمة؛ تعتيم يصعب قراءة ولا يخفي سرًا عن مصمم.",
            en: "Any embedded text or key reads via package decompilation; obfuscation hinders reading but hides no secret from a determined attacker.",
          },
        },
      },
      {
        title: {
          ar: "Play Integrity وتعتيم وحدود ثقة عميل",
          en: "Play Integrity, obfuscation, and client-trust limits",
        },
        paragraphs: {
          ar: [
            "Play Integrity رمز سلامة يتحقق منه خادمك: حزمة أصلية وتثبيت متجر وجهاز غير معبوث به بدرجات. قرار مخاطرة خادم: سماح أو تحقق إضافي أو رفض لعمليات حساسة، مع مسار بديل لأجهزة شرعية بلا خدمات Google. إشارة سلامة ليست مصادقة مستخدم ولا تفويض عملية؛ خادم يتحقق هوية وصلاحية دائمًا.",
            "R8 تعتيم وتصغير وتقليص موارد في بناء إصدار مع قواعد إبقاء لنماذج تسلسل وانعكاس، وملف تعيين (Mapping) محفوظ لفك تتبعات أعطال إنتاج. اختبار بناء إصدار معتم فعليًا قبل نشر لأن قواعد إبقاء ناقصة تكسر تسلسلًا صامتًا لا يظهر في بناء تطوير.",
          ],
          en: [
            "Play Integrity is an integrity token your server verifies: genuine package, store install, and untampered device in degrees. A server risk decision: allow, step-up verification, or refuse sensitive operations, with a fallback path for legitimate devices without Google services. An integrity signal is neither user authentication nor operation authorization; the server always validates identity and permission.",
            "R8 obfuscates, shrinks, and resource-shrinks release builds with keep rules for serialization/reflection models, and a saved mapping file to deobfuscate production crash traces. Actually test the obfuscated release build before publishing because missing keep rules silently break serialization invisible in debug builds.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "// بناء إصدار: تعتيم وتصغير مع قواعد إبقاء مختبرة\n// build.gradle.kts\n// release { isMinifyEnabled = true; isShrinkResources = true }\n// Play Integrity: رمز سلامة يتحقق منه خادم لقرار مخاطرة",
          explanation: {
            ar: "تعتيم إصدار وPlay Integrity طبقتا رفع كلفة عبث؛ تحقق خادم هوية وصلاحية يبقى أساس ثقة.",
            en: "Release obfuscation and Play Integrity are tamper-cost-raising layers; server identity/permission validation remains the trust foundation.",
          },
          expectedOutput: "حزمة إصدار معتمة وإشارة سلامة لقرار خادم",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عميل موثوق وهم معماري",
            en: "Warning: a trusted client is an architectural illusion",
          },
          body: {
            ar: "طلب من تطبيق قد يكون معبوثًا أو محاكيًا؛ خادم يتحقق هوية وصلاحية وبيانات كل طلب بلا استثناء.",
            en: "A request from an app may be tampered or emulated; the server validates identity, permission, and data on every request without exception.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح خادم خاص مضمن في تطبيق",
          en: "Mistake: private server key embedded in an app",
        },
        body: {
          ar: "فك حزمة ينشره لمهاجم؛ خادم وسيط يملك سرًا وعميل يصادق مستخدمًا.",
          en: "Package decompilation publishes it to an attacker; an intermediary server owns the secret, client authenticates a user.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نص واضح HTTP أو تثبيت شهادة بلا خطة تدوير",
          en: "Mistake: cleartext HTTP or certificate pinning without a rotation plan",
        },
        body: {
          ar: "شبكة معادية تقرأ نصًا، وتدوير شهادة يكسر تثبيتًا أعمى؛ HTTPS وخطة بديلة مدروسة.",
          en: "A hostile network reads cleartext; certificate rotation breaks blind pinning. HTTPS with a considered fallback plan.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة خادم ببيانات عميل بلا تحقق",
          en: "Mistake: server trusting client data without validation",
        },
        body: {
          ar: "عميل معبوث يرسل سعرًا أو صلاحية مزورة؛ خادم يتحقق كل طلب وبيانات.",
          en: "A tampered client sends forged price or permission; the server validates every request and data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تخزين رمز مشفر بـKeystore",
          en: "Exercise: encrypted token storage with Keystore",
        },
        prompt: {
          ar: "احفظ رمز تحديث وهميًا بتخزين مشفر ومفتاح Keystore، واحذفه عند تسجيل خروج، وتحقق غيابه نصيًا من ملفات تطبيق.",
          en: "Store a fake refresh token in encrypted storage with a Keystore key, delete it on sign-out, and verify its plaintext absence from app files.",
        },
        requirements: {
          ar: [
            "لا رمز نصي في ملفات أو سجلات.",
            "حذف خروج يمحو رمزًا محليًا ويلغيه خادميًا تصميمًا.",
          ],
          en: [
            "No plaintext token in files or logs.",
            "Sign-out deletion erases the local token and revokes it server-side by design.",
          ],
        },
        hint: {
          ar: "مفتاح Keystore وتخزين مشفر لا مفتاح في شيفرة.",
          en: "Keystore key and encrypted storage, no key in code.",
        },
        solution: {
          language: "kotlin",
          code: "fun clearSession(context: Context) {\n    encryptedPrefs(context).edit().clear().apply()\n    // وإلغاء رمز تحديث على خادم بطلب مصادق\n}",
          explanation: {
            ar: "تسجيل خروج يمحو سرًا محليًا ويلغي صلاحيته خادميًا.",
            en: "Sign-out erases the local secret and revokes its server validity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج تهديد تطبيق دروس",
          en: "Exercise: lessons app threat model",
        },
        prompt: {
          ar: "ارسم تهديدات جهاز مروّت وشبكة معادية وتطبيق خبيث وحزمة معبوثة، وطبقة دفاع وحدود كلٍّ بصدق.",
          en: "Draw threats from rooted device, hostile network, malicious app, and tampered package, with a defense layer and honest limits for each.",
        },
        requirements: {
          ar: [
            "كل تهديد طبقة دفاع وحدودها معلنة.",
            "لا ادعاء أمن مطلق أو سر في عميل.",
          ],
          en: [
            "Each threat has a defense layer with declared limits.",
            "No absolute-security claim or secret in the client.",
          ],
        },
        hint: {
          ar: "دفاع عمق طبقات لا أداة سحرية واحدة.",
          en: "Defense in depth layers, not one magic tool.",
        },
        solution: {
          language: "kotlin",
          code: 'val threats = mapOf(\n    "rooted device" to "Keystore + server validation",\n    "hostile network" to "HTTPS, no cleartext",\n    "malicious app" to "narrow exported components",\n    "tampered package" to "R8 + Play Integrity signal",\n)',
          explanation: {
            ar: "خريطة تهديد بطبقة دفاع لكلٍّ وحدود صادقة.",
            en: "A threat map with a defense layer per threat and honest limits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج تهديد طبقات بحدود صادقة لا وهم أمن مطلق.",
      "سر خادم لا في تطبيق أبدًا؛ مفتاح Keystore عتادي لأسرار محلية.",
      "HTTPS دائمًا وتثبيت شهادة بقرار تشغيلي وخطة تدوير.",
      "مكونات مصدرة ضيقة ومدخلات خارجية غير موثوقة متحقق منها.",
      "R8 وPlay Integrity يرفعان كلفة عبث وخادم يتحقق دائمًا.",
    ],
    takeawaysEn: [
      "A layered threat model with honest limits, no absolute-security illusion.",
      "Server secrets never in an app; hardware Keystore keys for local secrets.",
      "HTTPS always; certificate pinning as an operational decision with rotation plan.",
      "Narrow exported components and validated untrusted external inputs.",
      "R8 and Play Integrity raise tamper cost; the server always validates.",
    ],
    glossary: [
      {
        term: "مخزن المفاتيح (Android Keystore)",
        definition: {
          ar: "مفاتيح تشفير عتادية لا تغادر جهازًا.",
          en: "Hardware encryption keys never leaving the device.",
        },
      },
      {
        term: "التخزين المشفر (Encrypted Storage)",
        definition: {
          ar: "بيانات محلية مشفرة بمفتاح Keystore.",
          en: "Local data encrypted with a Keystore key.",
        },
      },
      {
        term: "تثبيت الشهادة (Certificate Pinning)",
        definition: {
          ar: "تضييق ثقة شبكة لشهادة خادم محددة.",
          en: "Narrowing network trust to a specific server certificate.",
        },
      },
      {
        term: "سلامة Play (Play Integrity)",
        definition: {
          ar: "إشارة سلامة جهاز وحزمة لقرار مخاطرة خادم.",
          en: "Device/package integrity signal for server risk decisions.",
        },
      },
      {
        term: "التعتيم (Obfuscation)",
        definition: {
          ar: "تشويش أسماء شيفرة يصعب قراءة حزمة مفككة.",
          en: "Scrambling code names hindering decompiled package reading.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// رمز تحديث في تخزين مشفر بمفتاح Keystore\n// لا مفتاح تشفير في شيفرة ولا رمز في DataStore عادي\nval encryptedPrefs = EncryptedSharedPreferences.create(\n    context, "secure_prefs",\n    MasterKey.Builder(context)\n        .setKeyScheme(MasterKey.KeyScheme.AES256_GCM).build(),\n    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,\n    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM)',
    quiz: [
      {
        questionAr:
          "مفتاح API خادم خاص مضمن في تطبيق وظهر بفك حزمة. تصميم صحيح؟",
        questionEn:
          "A private server API key embedded in an app appeared via decompilation. Correct design?",
        optionsAr: [
          "تعتيم أقوى يخفي مفتاحًا تمامًا",
          "تقسيم مفتاح نصوصًا في شيفرة",
          "مفتاح أطول يصعب نسخه",
          "سر على خادم وسيط وعميل يطلب بمصادقة مستخدم",
        ],
        optionsEn: [
          "Stronger obfuscation hides a key completely",
          "Split the key into code strings",
          "A longer key is harder to copy",
          "Secret on an intermediary server; client requests with user authentication",
        ],
        answer: 3,
        explanationAr: "حزمة موزعة تُفكك؛ سر حقيقي لا يسافر لعميل.",
        explanationEn:
          "A distributed package decompiles; a real secret never travels to the client.",
      },
      {
        questionAr: "رمز تحديث في DataStore عادي ظهر بنسخة احتياطية. حفظ صحيح؟",
        questionEn:
          "A refresh token in plain DataStore appeared in a backup. Correct storage?",
        optionsAr: [
          "تخزين مشفر بمفتاح Keystore واستثناء نسخ حساس",
          "اسم مفتاح غامض في DataStore",
          "تشفير بمفتاح مكتوب في شيفرة",
          "حذف نسخ احتياطي جهاز كله",
        ],
        optionsEn: [
          "Encrypted storage with a Keystore key and sensitive-backup exclusion",
          "An obscure key name in DataStore",
          "Encryption with a key written in code",
          "Delete the whole device backup",
        ],
        answer: 0,
        explanationAr: "سر محلي طويل عمر يحتاج مفتاحًا عتاديًا لا ملف إعدادات.",
        explanationEn:
          "A long-lived local secret needs a hardware key, not a settings file.",
      },
      {
        questionAr: "خادم يثق بسعر أرسله تطبيق فعبث عميل بسعر شراء. قاعدة؟",
        questionEn:
          "A server trusts a price sent by an app and a tampered client forged a purchase price. Rule?",
        optionsAr: [
          "تعتيم تطبيق يمنع عبث سعر تمامًا",
          "خادم يتحقق هوية وصلاحية وبيانات كل طلب بلا ثقة عميل",
          "Play Integrity وحده يغني عن تحقق خادم",
          "سعر عميل أسرع فيُعتمد دائمًا",
        ],
        optionsEn: [
          "App obfuscation wholly prevents price tampering",
          "Server validates identity, permission, and data on every request without client trust",
          "Play Integrity alone replaces server validation",
          "Client price is faster so always adopt it",
        ],
        answer: 1,
        explanationAr: "عميل بيئة مهاجم محتملة؛ خادم مصدر قرار موثوق.",
        explanationEn:
          "The client is a potential attacker environment; the server is the trusted decision source.",
      },
      {
        questionAr:
          "تثبيت شهادة بلا خطة تدوير كسر تطبيقًا عند تجديد شهادة خادم. درس تشغيلي؟",
        questionEn:
          "Certificate pinning without a rotation plan broke the app on server certificate renewal. Operational lesson?",
        optionsAr: [
          "تثبيت شهادة ممنوع مطلقًا دائمًا",
          "شهادة خادم لا تتجدد أبدًا",
          "تثبيت بقرار مخاطرة ومفاتيح احتياطية وخطة تحديث أو تجنب مدروس",
          "نص واضح يتجنب مشكلة شهادات",
        ],
        optionsEn: [
          "Certificate pinning is absolutely always forbidden",
          "Server certificates never renew",
          "Pinning as a risk decision with backup pins and an update plan, or considered avoidance",
          "Cleartext avoids certificate problems",
        ],
        answer: 2,
        explanationAr: "أمن شبكة قرار تشغيلي بعمر شهادات وتدويرها.",
        explanationEn:
          "Network security is an operational decision across certificate lifetimes and rotation.",
      },
    ],
  },
];
