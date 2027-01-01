import type { CourseLesson } from "@/data/course-types";

export const tauriUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "tauri-mobile-ios-android",
    titleAr:
      "الجوال `iOS` و`Android`: المشروع نفسه بقيود متاجر وصلاحيات ودورة حياة مختلفة",
    titleEn:
      "Mobile iOS and Android: the same project under different store, permission, and lifecycle constraints",
    summaryAr:
      "وعد `Tauri 2` الكبير مشروع واحد لخمس منصات، والجوال اختباره الحقيقي: غلاف أصلي يستدعي نواتك كمكتبة، واجهة متجاوبة لمناطق آمنة ولمس، صلاحيات نظام جوال ومراجعة متاجر، وبناء بأدوات `Xcode` و`Android Studio`. نهيئ `Android` و`iOS`، ونكيّف الواجهة والأوامر والإضافات لقيود الجوال، ونفهم ما ينتقل كما هو وما يجب إعادة تصميمه بصدق بدل وعد «يعمل في كل مكان» الساذج.",
    summaryEn:
      "Tauri 2's big promise is one project for five platforms, and mobile is its real test: a native shell invoking your core as a library, a responsive UI for safe areas and touch, mobile OS permissions and store review, and building with Xcode and Android Studio tooling. We initialize Android and iOS, adapt UI, commands, and plugins to mobile constraints, and understand what transfers as-is and what must honestly be redesigned instead of a naive 'works everywhere' promise.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/start/prerequisites/#mobile",
    prerequisitesAr: [
      "تطبيق سطح مكتب يعمل ومغلّف؛ وفصل `lib.rs` عن `main.rs` من درس الإعداد يثمر هنا.",
      "جهاز أو محاكي جوال، و`Xcode` لـ`iOS` على `macOS` و`Android Studio` لـ`Android`.",
      "توقعات صادقة: جوال ليس سطح مكتب صغيرًا؛ لمس ودورة حياة ومتاجر مختلفة جوهريًا.",
    ],
    prerequisitesEn: [
      "A working bundled desktop app; and the lib.rs/main.rs split from the setup lesson paying off here.",
      "A mobile device or emulator, Xcode for iOS on macOS and Android Studio for Android.",
      "Honest expectations: mobile is not small desktop; touch, lifecycle, and stores differ fundamentally.",
    ],
    objectivesAr: [
      "تهيئة مشروعي `Android` و`iOS` وتشغيل التطبيق على محاكي وجهاز.",
      "تكييف واجهة لمناطق آمنة ولمس وأحجام شاشات جوال متنوعة.",
      "تعامل مع صلاحيات جوال ودورة حياة تعليق واستئناف بلا فقدان حالة.",
      "تقييم دعم إضافاتك على الجوال واستبدال ما لا يدعمه ببدائل صادقة.",
      "خطة متاجر: حسابات ومراجعة وخصوصية وبيانات وصفية من البداية.",
    ],
    objectivesEn: [
      "Initialize Android and iOS projects and run the app on emulator and device.",
      "Adapt the UI for safe areas, touch, and varied mobile screen sizes.",
      "Handle mobile permissions and suspend/resume lifecycle without losing state.",
      "Evaluate your plugins' mobile support and replace unsupported ones with honest alternatives.",
      "A store plan: accounts, review, privacy, and metadata from the start.",
    ],
    explanationAr: [
      "تهيئة الجوال تولّد مشروعين أصليين في `src-tauri/gen/android` و`gen/apple`: غلافا `Kotlin/Swift` يستدعيان نواتك `Rust` كمكتبة، ولهذا عاش منطقك في `lib.rs` منذ اليوم الأول. أوامر `tauri android init/dev/build` و`tauri ios init/dev/build` تدير الرحلة، لكن أدوات المنصة إلزامية: `Android SDK/NDK` عبر `Android Studio`، و`Xcode` كامل على `macOS` لـ`iOS` بلا بديل. من لا يملك `macOS` لا يبني `iOS` محليًا؛ `CI` سحابي بأنظمة `macOS` حل معروف بكلفة تحسب.",
      "واجهة سطح مكتب مصغرة على جوال تجربة فاشلة: أهداف لمس صغيرة، محتوى تحت نتوء وشريط نظام، تمرير وقوائم سياقية بلا فأرة. تكييف حقيقي يعني مناطق آمنة (`safe-area-inset`) في `CSS`، أهداف لمس سخية، تنقّل سفلي أو درج بدل قوائم علوية، وحالات تحميل وشبكة متقطعة طبيعية على الجوال. اختبر على أحجام شاشات حقيقية متنوعة ومحاكيات، لا نافذة متصفح ضيقة فقط.",
      "دورة حياة الجوال عدوانية بلا رحمة: تطبيق يُعلَّق في الخلفية ويُقتل لذاكرة ويُستأنف بعد ساعات، وشبكة تختفي وتعود، وصلاحيات كاميرا وموقع وملفات تُطلب وتُرفض وتُلغى من إعدادات النظام. حالة مهمة تُحفظ عند كل تغيير لا عند إغلاق مفترض، وعمل خلفي طويل مقيد بسياسات نظام صارمة لا تتجاوزها بحيل. صمّم للتعليق والقتل والاستئناف كأحداث طبيعية يومية لا استثناءات.",
      "ليست كل إضافة سطح مكتب تعمل على الجوال، وليست كل قدرة جوال متاحة بلا مبرر متجر: راجع دعم كل إضافة لمنصاتك، واستبدل ما لا يدعم ببديل جوال أصيل أو ميزة مخففة معلنة. ومراجعة المتاجر بوابة منتج: حسابات مطور، سياسة خصوصية صادقة، تبرير كل صلاحية، بيانات وصفية ولقطات، ورفض محتمل يحتاج ردًا وتعديلًا. خطط للمتجر من أول يوم جوال لا بعد اكتمال البناء.",
    ],
    explanationEn: [
      "Mobile initialization generates two native projects in src-tauri/gen/android and gen/apple: Kotlin/Swift shells invoking your Rust core as a library, which is why your logic lived in lib.rs from day one. tauri android init/dev/build and tauri ios init/dev/build manage the journey, but platform tooling is mandatory: Android SDK/NDK via Android Studio, and full Xcode on macOS for iOS with no alternative. Whoever lacks macOS does not build iOS locally; cloud CI with macOS runners is a known solution at counted cost.",
      "A shrunk desktop UI on mobile is a failed experience: small touch targets, content under notch and system bars, scrolling and context menus without a mouse. Real adaptation means safe-area-inset in CSS, generous touch targets, bottom or drawer navigation instead of top menus, and loading and intermittent-network states natural on mobile. Test on varied real screen sizes and emulators, not only a narrow browser window.",
      "Mobile lifecycle is ruthlessly aggressive: an app is suspended in background, killed for memory, resumed hours later; network vanishes and returns; camera, location, and file permissions are requested, refused, and revoked from system settings. Important state is saved on every change, not at an assumed close, and long background work is constrained by strict OS policies you do not bypass with tricks. Design for suspension, killing, and resumption as natural daily events, not exceptions.",
      "Not every desktop plugin works on mobile, and not every mobile capability is available without store justification: review each plugin's platform support, and replace unsupported ones with a native mobile alternative or a declared reduced feature. Store review is a product gate: developer accounts, an honest privacy policy, justification per permission, metadata and screenshots, and possible rejection needing response and revision. Plan for the store from the first mobile day, not after building completes.",
    ],
    sections: [
      {
        title: {
          ar: "تهيئة وتشغيل جوال بأدوات منصته",
          en: "Initializing and running mobile with platform tooling",
        },
        paragraphs: {
          ar: [
            "تهيئة تولّد غلافين أصليين يراجعان ككود مشروع لا صناديق سوداء؛ إعدادات أذونات وبيانات وصفية جوال تعيش فيهما جزئيًا. شغّل على محاكي أولًا ثم جهاز حقيقي؛ أداء ولمس وصلاحيات جهاز فعلي تختلف عن محاكي متفائل.",
            "أهداف `Rust` جوال تُثبَّت عبر `rustup` لأهداف `Android/iOS`؛ نقص هدف يظهر خطأ بناء واضحًا يُصلح بتثبيته لا بتخمين.",
          ],
          en: [
            "Initialization generates two native shells reviewed as project code, not black boxes; mobile permission and metadata settings partly live in them. Run on an emulator first, then a real device; real-device performance, touch, and permissions differ from an optimistic emulator.",
            "Mobile Rust targets install via rustup for Android/iOS targets; a missing target shows a clear build error fixed by installing it, not guessing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Android: Android Studio + SDK/NDK مثبتان أولًا\npnpm tauri android init\npnpm tauri android dev        # محاكي أو جهاز متصل\n\n# iOS: Xcode كامل على macOS مطلوب، بلا بديل\npnpm tauri ios init\npnpm tauri ios dev            # simulator or connected device",
          explanation: {
            ar: "تهيئة وتشغيل بأدوات كل منصة؛ غلاف أصلي يستدعي نواة مكتبة واحدة.",
            en: "Initialize and run with each platform's tooling; a native shell invoking one library core.",
          },
          expectedOutput: "app running on emulator",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا `iOS` بلا `macOS` وأدواته",
            en: "Note: no iOS without macOS and its tooling",
          },
          body: {
            ar: "بناء `iOS` وتوقيعه ونشره يتطلب `Xcode` على `macOS` أو `CI` سحابيًا بأنظمته. خطط كلفة ووصولًا قبل وعد بمنصة `iOS`.",
            en: "Building, signing, and publishing iOS requires Xcode on macOS or cloud CI with its runners. Plan cost and access before promising an iOS platform.",
          },
        },
      },
      {
        title: {
          ar: "واجهة جوال: مناطق آمنة ولمس وتنقّل",
          en: "Mobile UI: safe areas, touch, and navigation",
        },
        paragraphs: {
          ar: [
            "حشوة مناطق آمنة في `CSS` تحمي المحتوى من نتوء وأشرطة نظام، وأهداف لمس لا تقل عن إصبع حقيقي، وتنقّل يصل إليه إبهام. جرّب تطبيقك بيد واحدة على جهاز حقيقي ماشيًا؛ اختبار مكتب هادئ يكذب عن تجربة جوال.",
            "شبكة متقطعة حالة طبيعية: تحميل ومهلات وإعادة محاولة وحالة دون اتصال صادقة جزء من واجهة جوال لا تحسين لاحق.",
          ],
          en: [
            "Safe-area padding in CSS protects content from notch and system bars, touch targets no smaller than a real finger, and navigation reachable by thumb. Try your app one-handed on a real device while walking; calm desk testing lies about mobile experience.",
            "Intermittent network is a natural state: loading, timeouts, retry, and honest offline state are part of mobile UI, not later polish.",
          ],
        },
        code: {
          language: "css",
          snippet:
            "/* Respect notch / system bars on mobile */\n.app-shell {\n  padding-top: env(safe-area-inset-top);\n  padding-bottom: env(safe-area-inset-bottom);\n  padding-left: env(safe-area-inset-left);\n  padding-right: env(safe-area-inset-right);\n}\n.touch-target { min-height: 48px; min-width: 48px; }",
          expectedOutput: "واجهة الجوال لا تختفي تحت النتوء أو أشرطة النظام\nوكل هدف لمس لا يقل عن 48×48px",
          explanation: {
            ar: "مناطق آمنة وأهداف لمس سخية؛ واجهة جوال مصممة لإصبع ونتوء لا لفأرة.",
            en: "Safe areas and generous touch targets; a mobile UI designed for finger and notch, not mouse.",
          },
        },
        table: {
          title: {
            ar: "ما ينتقل كما هو وما يعاد تصميمه",
            en: "What transfers as-is and what is redesigned",
          },
          headers: {
            ar: ["العنصر", "ينتقل؟", "التكييف المطلوب", "حذر"],
            en: ["Element", "Transfers?", "Adaptation required", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "أوامر نواة وحالة وتخزين",
                "غالبًا كما هو",
                "فحص أداء وذاكرة جهاز",
                "عمل خلفي طويل مقيد نظامًا",
              ],
              cellsEn: [
                "Core commands, state, storage",
                "Mostly as-is",
                "Device performance and memory check",
                "Long background work OS-constrained",
              ],
            },
            {
              cellsAr: [
                "واجهة وتنقّل",
                "لا كما هو",
                "مناطق آمنة ولمس وتنقّل إبهام",
                "سطح مكتب مصغر تجربة فاشلة",
              ],
              cellsEn: [
                "UI and navigation",
                "Not as-is",
                "Safe areas, touch, thumb navigation",
                "Shrunk desktop is a failed experience",
              ],
            },
            {
              cellsAr: [
                "إضافات رسمية",
                "بعضها",
                "مراجعة دعم منصة كل إضافة",
                "افتراض دعم جوال شامل",
              ],
              cellsEn: [
                "Official plugins",
                "Some",
                "Review each plugin's platform support",
                "Assuming universal mobile support",
              ],
            },
            {
              cellsAr: [
                "توزيع وتحديث",
                "لا كما هو",
                "متاجر ومراجعة وخصوصية",
                "محدّث سطح مكتب لا يعمل بمتجر",
              ],
              cellsEn: [
                "Distribution and updates",
                "Not as-is",
                "Stores, review, privacy",
                "Desktop updater does not work in stores",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر بيد واحدة على جهاز حقيقي",
            en: "Tip: test one-handed on a real device",
          },
          body: {
            ar: "محاكي بمؤشر فأرة يخفي صغر أهداف وبعد تنقّل. جهاز حقيقي وإبهام واحد اختبار صدق لا يعوَّض.",
            en: "An emulator with a mouse pointer hides small targets and distant navigation. A real device and one thumb are an irreplaceable honesty test.",
          },
        },
      },
      {
        title: {
          ar: "صلاحيات ومتاجر وخصوصية من البداية",
          en: "Permissions, stores, and privacy from the start",
        },
        paragraphs: {
          ar: [
            "كل صلاحية جوال تبرير منتج ومراجعة متجر: لماذا كاميرا؟ لماذا موقع؟ لماذا إشعارات؟ اطلب عند حاجة مفهومة، واشرح قبل طلب نظام، واحترم رفضًا بميزة مخففة تعمل. سياسة خصوصية صادقة تصف بيانات تُجمع ووجهتها؛ غموضها رفض متجر وريبة مستخدم معًا.",
            "تحديثات جوال عبر المتجر لا محدّث سطح مكتب؛ إيقاع مراجعة ونشر مختلف يخطط له جدول منتجك.",
          ],
          en: [
            "Every mobile permission is product justification and store review: why camera? why location? why notifications? Request at an understandable need, explain before the system prompt, and respect refusal with a working reduced feature. An honest privacy policy describes data collected and its destination; its vagueness means store rejection and user suspicion together.",
            "Mobile updates go through the store, not the desktop updater; a different review and publishing rhythm your product schedule plans for.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة جاهزية متجر (من يوم واحد، لا بعد بناء):\n# - Developer accounts (Apple / Google) + fees + lead time\n# - Privacy policy: data collected, purpose, destination — honest\n# - Permission justifications: camera/location/notifications why\n# - Metadata, screenshots per device class, support contact\n# - Rejection plan: respond, revise, resubmit without panic",
          expectedOutput: "قائمة جاهزية موثقة: حسابات متاجر وسياسة خصوصية\nوتبرير كل صلاحية ولقطات لكل فئة جهاز وخطة رفض",
          explanation: {
            ar: "جاهزية متجر من اليوم الأول: حسابات وخصوصية وتبريرات وخطة رفض هادئة.",
            en: "Store readiness from day one: accounts, privacy, justifications, and a calm rejection plan.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رفض متجر احتمال طبيعي يُدار لا يُفاجأ به",
            en: "Warning: store rejection is a natural possibility managed, not surprised by",
          },
          body: {
            ar: "رفض أول تقديم شائع لأسباب خصوصية أو صلاحيات أو بيانات وصفية. رد مهني وتعديل وإعادة تقديم جزء من خطة نشر واقعية.",
            en: "First-submission rejection is common for privacy, permission, or metadata reasons. Professional response, revision, and resubmission are part of a realistic publishing plan.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: واجهة سطح مكتب مصغرة على جوال",
          en: "Trap: a shrunk desktop UI on mobile",
        },
        body: {
          ar: "أهداف لمس صغيرة وتنقّل علوي ومحتوى تحت نتوء تجربة فاشلة. مناطق آمنة ولمس سخي وتنقّل إبهام تصميمًا لا تصغيرًا.",
          en: "Small touch targets, top navigation, and content under notch are a failed experience. Safe areas, generous touch, and thumb navigation by design, not shrinking.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: افتراض كل إضافة تعمل على الجوال",
          en: "Trap: assuming every plugin works on mobile",
        },
        body: {
          ar: "دعم منصات يختلف بإضافة؛ افتراض شامل ينكسر عند بناء جوال. راجع دعم كل إضافة واستبدل أو خفف بوعي معلن.",
          en: "Platform support differs per plugin; universal assumption breaks at mobile build. Review each plugin's support and replace or reduce consciously and declared.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: حالة تُحفظ عند إغلاق مفترض على جوال",
          en: "Trap: state saved at an assumed close on mobile",
        },
        body: {
          ar: "تطبيق جوال يُعلَّق ويُقتل بلا إغلاق نظيف. حفظ عند كل تغيير مهم ودورة حياة مصممة للتعليق والقتل والاستئناف.",
          en: "A mobile app is suspended and killed without clean closing. Save on every important change and design lifecycle for suspension, killing, and resumption.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شغّل تطبيقك على محاكي وجهاز جوال",
          en: "Exercise 1: run your app on a mobile emulator and device",
        },
        prompt: {
          ar: "هيّئ منصة جوال واحدة على الأقل، شغّل تطبيقك على محاكي ثم جهاز حقيقي، ووثّق فروق أداء ولمس وصلاحيات لاحظتها فعلًا.",
          en: "Initialize at least one mobile platform, run your app on an emulator then a real device, and document performance, touch, and permission differences you actually observed.",
        },
        requirements: {
          ar: [
            "تهيئة وتشغيل ناجحان بأدوات منصة رسمية.",
            "تجربة جهاز حقيقي بيد واحدة موثقة الملاحظات.",
            "قائمة تكييفات واجهة مطلوبة بأولوية واضحة.",
          ],
          en: [
            "Successful initialization and run with official platform tooling.",
            "One-handed real-device experience with documented observations.",
            "A required UI adaptation list with clear priority.",
          ],
        },
        hint: {
          ar: "ابدأ بمنصة تملك أدواتها فعلًا؛ وعد منصة بلا أدوات بناء وهم توزيع.",
          en: "Start with a platform whose tooling you actually own; promising a platform without build tooling is distribution illusion.",
        },
        solution: {
          language: "bash",
          code: "pnpm tauri android init && pnpm tauri android dev\n# ثم: جهاز حقيقي، يد واحدة، اختبار مشي.\n# Document: touch targets, safe areas, lifecycle, permissions.",
          explanation: {
            ar: "تشغيل محاكي وجهاز وملاحظات صدق؛ جوال يُختبر كجوال لا كنافذة ضيقة.",
            en: "Emulator and device runs with honest observations; mobile tested as mobile, not a narrow window.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة متجر وصلاحيات وخصوصية لتطبيقك",
          en: "Exercise 2: a store, permissions, and privacy plan for your app",
        },
        prompt: {
          ar: "اكتب خطة نشر جوال: حسابات وكلفة ووقت، كل صلاحية وتبريرها وبديل رفضها، وسياسة خصوصية ببيانات تُجمع ووجهتها، وخطة رفض متجر.",
          en: "Write a mobile publishing plan: accounts, cost, and time; every permission with justification and refusal alternative; a privacy policy with data collected and destination; and a store-rejection plan.",
        },
        requirements: {
          ar: [
            "كل صلاحية بتبرير منتج وبديل عند رفضها.",
            "خصوصية صادقة ببيانات ووجهة مذكورتين صراحة.",
            "حسابات وكلفة ووقت مراجعة في جدول واقعي.",
          ],
          en: [
            "Every permission with product justification and a refusal alternative.",
            "Honest privacy with data and destination stated explicitly.",
            "Accounts, cost, and review time in a realistic schedule.",
          ],
        },
        hint: {
          ar: "ابحث متطلبات متجر اليوم من مصادر رسمية؛ قواعد مراجعة تتغير باستمرار.",
          en: "Research today's store requirements from official sources; review rules change continuously.",
        },
        solution: {
          language: "text",
          code: "Accounts: Apple/Google developer, fees + lead time planned.\nPermissions: notifications (sync done) — refusal = silent sync.\nPrivacy: notes stay on device; no analytics; export user-chosen.\nRejection plan: read reason, revise, resubmit calmly.",
          explanation: {
            ar: "خطة متجر واقعية من البداية؛ نشر جوال مشروع منتج لا خطوة أخيرة.",
            en: "A realistic store plan from the start; mobile publishing is a product project, not a final step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع واحد خمس منصات بنواة مكتبة وغلافين أصليين، وأدوات منصة إلزامية لكل جوال.",
      "واجهة جوال بمناطق آمنة ولمس سخي وتنقّل إبهام؛ سطح مكتب مصغر فاشل.",
      "دورة حياة تعليق وقتل واستئناف طبيعية؛ حفظ عند كل تغيير مهم.",
      "دعم إضافات يراجع بمنصة، وصلاحيات بتبرير وبديل رفض محترم.",
      "متاجر وخصوصية ومراجعة خطة من اليوم الأول لا مفاجأة بعد البناء.",
    ],
    takeawaysEn: [
      "One project, five platforms, with a library core and two native shells, and mandatory platform tooling per mobile OS.",
      "Mobile UI with safe areas, generous touch, and thumb navigation; shrunk desktop fails.",
      "Suspension, killing, and resumption lifecycle is natural; save on every important change.",
      "Plugin support reviewed per platform, permissions justified with a respectful refusal alternative.",
      "Stores, privacy, and review planned from day one, not a surprise after building.",
    ],
    glossary: [
      {
        term: "Safe area",
        definition: {
          ar: "منطقة آمنة بعيدة عن نتوء وأشرطة نظام يعرض فيها المحتوى دون حجب على الجوال.",
          en: "The area clear of notch and system bars where content displays unobscured on mobile.",
        },
      },
      {
        term: "gen/android · gen/apple",
        definition: {
          ar: "مجلدا مشروعي غلاف أصلي مولدين يستدعيان نواة `Rust` كمكتبة على الجوال.",
          en: "The generated native-shell project folders invoking the Rust core as a library on mobile.",
        },
      },
      {
        term: "Store review",
        definition: {
          ar: "مراجعة متجر لصلاحيات وخصوصية وبيانات وصفية قبل نشر تطبيق جوال للمستخدمين.",
          en: "Store review of permissions, privacy, and metadata before publishing a mobile app to users.",
        },
      },
      {
        term: "Lifecycle suspension",
        definition: {
          ar: "تعليق نظام لتطبيق جوال في الخلفية وقد يقتله لذاكرة ثم يستأنفه لاحقًا.",
          en: "OS suspension of a mobile app in background, possibly killing it for memory and resuming later.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-mobile-ios-android-demo.rs — اختلاف قيود المنصات
// التشغيل: rustc demo.rs -o demo && ./demo
fn main() {
    let platforms = [
        ("desktop", "windows, menus, tray, sidecar"),
        ("android", "permissions at runtime, store review"),
        ("ios", "sandbox, notarization, store review"),
    ];
    for (platform, constraints) in platforms {
        println!("{platform}: {constraints}");
    }
    println!("same Rust core, different platform rules");
}
// المخرج المتوقع:
// desktop: windows, menus, tray, sidecar
// android: permissions at runtime, store review
// ios: sandbox, notarization, store review
// same Rust core, different platform rules`,
    quiz: [
      {
        questionAr:
          "تطبيق جوال فقد مسودة بعد تعليقه وقتله في الخلفية. ما عطل التصميم؟",
        questionEn:
          "A mobile app lost a draft after background suspension and killing. What is the design fault?",
        optionsAr: [
          "المستخدم أغلق التطبيق عمدًا",
          "حفظ عند إغلاق مفترض بدل كل تغيير مهم؛ دورة جوال لا تضمن إغلاقًا نظيفًا",
          "المحاكي أسرع من الجهاز",
          "الواجهة تحتاج ألوانًا أفتح",
        ],
        optionsEn: [
          "The user deliberately closed the app",
          "Saving at an assumed close instead of every important change; mobile lifecycle guarantees no clean closing",
          "The emulator is faster than the device",
          "The UI needs lighter colors",
        ],
        answer: 1,
        explanationAr:
          "تعليق وقتل واستئناف أحداث طبيعية؛ الحفظ الفوري وحده يحمي العمل.",
        explanationEn:
          "Suspension, killing, and resumption are natural events; immediate saving alone protects work.",
      },
      {
        questionAr:
          "واجهة سطح مكتب كما هي على جوال بأهداف لمس صغيرة وتنقّل علوي. ما الحكم؟",
        questionEn:
          "A desktop UI as-is on mobile with small touch targets and top navigation. What is the verdict?",
        optionsAr: [
          "كفاءة لأن الكود واحد",
          "مقبولة إن عملت تقنيًا",
          "تجربة فاشلة تحتاج إعادة تصميم مناطق آمنة ولمس وتنقّل إبهام",
          "أفضل لأنها مألوفة لمستخدمي سطح مكتب",
        ],
        optionsEn: [
          "Efficient because the code is one",
          "Acceptable if it technically works",
          "A failed experience needing redesign for safe areas, touch, and thumb navigation",
          "Better because familiar to desktop users",
        ],
        answer: 2,
        explanationAr:
          "مشروع واحد لا يعني واجهة واحدة حرفيًا؛ تكييف جوال تصميم حقيقي.",
        explanationEn:
          "One project does not mean literally one UI; mobile adaptation is real design.",
      },
      {
        questionAr:
          "إضافة سطح مكتب أساسية لا تدعم الجوال اكتشفتها عند بناء `Android`. ما الدرس؟",
        questionEn:
          "A core desktop plugin without mobile support discovered at Android build. What is the lesson?",
        optionsAr: [
          "إلغاء منصة الجوال دائمًا",
          "إخفاء الميزة بصمت على الجوال",
          "افتراض دعم مستقبلي قريب",
          "مراجعة دعم منصة كل إضافة مبكرًا واستبدال أو تخفيف معلن قبل البناء",
        ],
        optionsEn: [
          "Cancel the mobile platform permanently",
          "Silently hide the feature on mobile",
          "Assume near-future support",
          "Review each plugin's platform support early and replace or declared-reduce before building",
        ],
        answer: 3,
        explanationAr:
          "دعم منصات قرار اعتماد مبكر؛ اكتشاف متأخر يعيد تصميم منتج تحت ضغط.",
        explanationEn:
          "Platform support is an early adoption decision; late discovery redesigns a product under pressure.",
      },
      {
        questionAr:
          "صلاحية موقع يطلبها تطبيق ملاحظات بلا مبرر منتج واضح. ما الأثر المتوقع؟",
        questionEn:
          "A location permission requested by a notes app with no clear product justification. Expected effect?",
        optionsAr: [
          "رفض مستخدم وريبة ومراجعة متجر متشككة؛ كل صلاحية بتبرير وبديل رفض",
          "ثقة أكبر لشمول الصلاحيات",
          "لا أثر إن عمل التطبيق",
          "قبول متجر أسرع",
        ],
        optionsEn: [
          "User refusal, suspicion, and skeptical store review; every permission needs justification and a refusal alternative",
          "Greater trust for comprehensive permissions",
          "No effect if the app works",
          "Faster store acceptance",
        ],
        answer: 0,
        explanationAr:
          "صلاحيات جوال وعود خصوصية؛ بلا مبرر تتحول عبء ثقة ومراجعة.",
        explanationEn:
          "Mobile permissions are privacy promises; unjustified, they become trust and review burden.",
      },
    ],
  },
  {
    slug: "tauri-performance-size",
    titleAr: "الأداء والحجم: قياس حقيقي وتحسين نواة وواجهة بلا أرقام تسويقية",
    titleEn:
      "Performance and size: real measurement and core/UI optimization without marketing numbers",
    summaryAr:
      "صغر `Tauri` وسرعته وعدان معماريان يجب إثباتهما في تطبيقك لا ترديدهما. نقيس حجم مثبّت وزمن إقلاع وذاكرة بمنهج قابل للتكرار، ونضبط ملف إصدار `Rust` (`LTO` وتجريد رموز ومستوى تحسين)، ونخفف واجهة وأصولًا منتفخة، ونعالج عنق زجاجة مقاسًا لا متخيلًا. أداء يُقاس ويُوثق قبل/بعد هو ما يميز منتجًا محترفًا عن عرض شرائح.",
    summaryEn:
      "Tauri's smallness and speed are architectural promises to prove in your app, not repeat. We measure installer size, startup time, and memory with a repeatable method, tune the Rust release profile (LTO, symbol stripping, optimization level), slim a bloated UI and assets, and treat a measured bottleneck, not an imagined one. Performance measured and documented before/after is what distinguishes a professional product from a slide deck.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/concept/size/",
    prerequisitesAr: [
      "مثبّت يعمل من دروس التغليف؛ واستعداد لقياس قبل أي تحسين.",
      "فهم ملفات بناء `Rust` إصدارًا وتطويرًا من كورس `Rust`.",
      "أدوات قياس نظام بسيطة: حجم ملف ومدير مهام وزمن إقلاع بساعة توقيت صادقة.",
    ],
    prerequisitesEn: [
      "A working installer from bundling lessons; and readiness to measure before any optimization.",
      "Understanding Rust release versus dev build profiles from the Rust course.",
      "Simple system measurement tools: file size, task manager, and startup time with an honest stopwatch.",
    ],
    objectivesAr: [
      "قياس حجم مثبّت وزمن إقلاع وذاكرة بمنهج موثق قابل للتكرار.",
      "ضبط ملف إصدار `Rust` لحجم وأداء بتوازن زمن بناء مقبول.",
      "تخفيف أصول واجهة واعتماديات منتفخة بأثر مقاس لا حذف عشوائي.",
      "تشخيص إقلاع بطيء: تهيئة نواة ثقيلة أو أصول واجهة ضخمة أو عمل متزامن.",
      "توثيق قبل/بعد لكل تحسين ورفض تحسين بلا قياس يثبته.",
    ],
    objectivesEn: [
      "Measure installer size, startup time, and memory with a documented repeatable method.",
      "Tune the Rust release profile for size and performance with acceptable build-time balance.",
      "Slim bloated UI assets and dependencies with measured effect, not random deletion.",
      "Diagnose slow startup: heavy core initialization, huge UI assets, or synchronous work.",
      "Document before/after per optimization and refuse optimization without proving measurement.",
    ],
    explanationAr: [
      "القياس منهج لا انطباع: حجم مثبّت كل منصة، زمن من نقرة أيقونة إلى واجهة قابلة للاستخدام على جهاز متوسط لا جهاز تطويرك القوي، وذاكرة بعد إقلاع وبعد عمل نموذجي. كرر القياس مرات وخذ وسيطًا، ووثّق بيئة القياس وإصدار التطبيق. رقم بلا منهج تسويق، ورقم بمنهج هندسة تقارن بها إصداراتك وتكشف تراجعًا قبل مستخدميك.",
      'ملف إصدار `Rust` رافعات حجم وأداء معروفة: تحسين رابط عبر الوحدات (`lto = true`)، وحدة ترجمة واحدة (`codegen-units = 1`)، تجريد رموز (`strip = true`)، مستوى تحسين للحجم (`opt-level = "s"` أو `"z"`) عند أولوية حجم، وإجهاض عند ذعر (`panic = "abort"`) بحذر أثره في معالجة الأخطاء. كل رافعة كلفة زمن بناء أو تصحيح؛ قِس أثرها في تطبيقك واختر توازنًا موثقًا لا نسخ إعدادات من منشور.',
      "واجهة منتفخة تلتهم ميزة نواة صغيرة: مكتبات واجهة ضخمة لميزة صغيرة، صور وخطوط غير مضغوطة، كود ميت يُشحن، وأصول مكررة. حلّل حزمة الواجهة بأدوات بنائها، واضغط صورًا وخطوطًا، وقسّم كودًا كسولًا لشاشات نادرة، واحذف اعتماديات لا تستخدمها فعلًا. مثبّت صغير نواة وواجهة معًا؛ إهمال أحدهما يلغي وعد الآخر.",
      "إقلاع بطيء تشخيصه بمراحل: زمن نظام لفتح ثنائي، تهيئة نواة (قاعدة وملفات وشبكة متزامنة)، تحميل أصول واجهة ورسم أول. هيّئ ثقيلًا كسولًا أو خلفيًا مع واجهة تظهر سريعًا بحالة تحميل صادقة، وأجّل ما لا تحتاجه الشاشة الأولى. مستخدم يرى نافذة تستجيب فورًا يغفر تحميلًا خلفيًا؛ شاشة بيضاء صامتة ثواني حكم فشل مهما كان العمل خلفها ذكيًا.",
    ],
    explanationEn: [
      "Measurement is method, not impression: installer size per platform, time from icon click to usable UI on a mid-range device, not your powerful dev machine, and memory after startup and after typical work. Repeat measurements and take a median, documenting measurement environment and app version. A number without method is marketing; a number with method is engineering you compare releases by and catch regressions before users.",
      'The Rust release profile has known size/performance levers: link-time optimization (lto = true), single codegen unit (codegen-units = 1), symbol stripping (strip = true), size optimization level (opt-level = "s" or "z") when size prioritizes, and panic abort with care for its error-handling effect. Every lever costs build time or debuggability; measure its effect in your app and choose a documented balance, not copied settings from a post.',
      "A bloated UI devours a small core's advantage: huge UI libraries for a small feature, uncompressed images and fonts, shipped dead code, duplicated assets. Analyze the UI bundle with its build tools, compress images and fonts, lazy-split code for rare screens, and remove truly unused dependencies. A small installer is core and UI together; neglecting either cancels the other's promise.",
      "Slow startup is diagnosed in stages: OS time opening the binary, core initialization (database, files, synchronous network), UI asset loading and first paint. Initialize heavy things lazily or in background with a UI appearing fast in an honest loading state, and defer what the first screen does not need. A user seeing a responsive window instantly forgives background loading; a silent white screen for seconds is a failure verdict however smart the work behind it.",
    ],
    sections: [
      {
        title: {
          ar: "منهج قياس موثق قبل أي تحسين",
          en: "A documented measurement method before any optimization",
        },
        paragraphs: {
          ar: [
            "جدول قياس ببيئة وإصدار ووسيط تكرارات؛ يقارن إصدارات ويكشف تراجعًا. بلا خط أساس مقاس، كل «تحسين» ادعاء لا يمكن إثباته أو نفيه.",
            "جهاز متوسط أو ضعيف للقياس الحقيقي؛ جهاز تطوير قوي يخفي بطئًا يعيشه أغلب مستخدميك.",
          ],
          en: [
            "A measurement table with environment, version, and repetition median; it compares releases and reveals regressions. Without a measured baseline, every 'optimization' is a claim neither provable nor refutable.",
            "A mid-range or weak device for real measurement; a powerful dev machine hides slowness most users live with.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بروتوكول قياس (وثّق بيئة + نسخة):\n# - Installer size per platform (MB, exact file)\n# - Startup: icon click -> usable UI, 5 runs, median, mid device\n# - Memory: after startup + after typical workflow (task manager)\n# - Record in repo: docs/perf.md with date + version + method",
          expectedOutput: "docs/perf.md فيه: حجم المثبّت لكل منصة،\nوسيط بدء التشغيل من 5 محاولات، والذاكرة قبل/بعد سير عمل نموذجي",
          explanation: {
            ar: "بروتوكول قياس مكتوب بوسيط وبيئة؛ أرقام هندسة تقارن لا تسويق يُردد.",
            en: "A written measurement protocol with median and environment; engineering numbers compared, not marketing repeated.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قِس على جهاز مستخدميك لا جهازك",
            en: "Note: measure on your users' device, not yours",
          },
          body: {
            ar: "معالج وذاكرة وقرص تطوير قوي يخفي تراجعًا يعيشه جهاز متوسط. قياس صادق ببيئة واقعية أو لا قياس.",
            en: "A strong dev CPU, memory, and disk hide regressions a mid device lives with. Honest measurement in a realistic environment or no measurement.",
          },
        },
      },
      {
        title: {
          ar: "ضبط ملف إصدار `Rust` بتوازن موثق",
          en: "Tuning the Rust release profile with documented balance",
        },
        paragraphs: {
          ar: [
            "رافعات حجم معروفة تطبق وتُقاس واحدة واحدة أو حزمة موثقة الأثر؛ زمن بناء أطول كلفة مقبولة لإصدار لا لكل تطوير يومي. ملف إصدار منفصل عن تطوير سريع يحفظ دورة عملك اليومية.",
            '`panic = "abort"` يصغّر لكنه يغيّر سلوك انهيار؛ اعتمده بفهم أثره في أخطائك واختباراتك لا نسخًا أعمى.',
          ],
          en: [
            "Known size levers applied and measured one by one or as a documented-effect bundle; longer build time is acceptable cost for a release, not daily development. A release profile separate from fast development preserves your daily loop.",
            'panic = "abort" shrinks but changes crash behavior; adopt it understanding its effect on your errors and tests, not blind copying.',
          ],
        },
        code: {
          language: "toml",
          snippet:
            '# src-tauri/Cargo.toml\n[profile.release]\nlto = true            # تحسين وقت ربط عبر crates\ncodegen-units = 1     # تحسين أفضل، بناء أبطأ\nstrip = true          # أزل رموزًا من ثنائي\nopt-level = "s"       # حسّن لحجم (قس مقابل "3" لسرعة)\n# panic = "abort"     # smaller, but changes crash behavior — decide consciously',
          expectedOutput: "$ pnpm tauri build\nثنائي أصغر (LTO + strip + opt-level=s) مقابل بناء أبطأ\n(تُقاس النتيجة في docs/perf.md قبل اعتمادها)",
          explanation: {
            ar: "رافعات حجم موثقة الكلفة؛ تقاس في تطبيقك وتوازن بزمن بناء وتصحيح.",
            en: "Size levers with documented cost; measured in your app and balanced against build and debug time.",
          },
        },
        table: {
          title: {
            ar: "عنق زجاجة أداء وتشخيصه وعلاجه",
            en: "Performance bottleneck, diagnosis, and treatment",
          },
          headers: {
            ar: ["العرض", "سبب أرجح", "قياس", "علاج"],
            en: ["Symptom", "Likeliest cause", "Measurement", "Treatment"],
          },
          rows: [
            {
              cellsAr: [
                "مثبّت ضخم",
                "أصول واجهة أو اعتماديات منتفخة",
                "تحليل حزمة وحجم أقسام",
                "ضغط وحذف وتقسيم كسول",
              ],
              cellsEn: [
                "Huge installer",
                "Bloated UI assets or dependencies",
                "Bundle analysis and section sizes",
                "Compress, remove, lazy-split",
              ],
            },
            {
              cellsAr: [
                "إقلاع أبيض طويل",
                "تهيئة نواة متزامنة ثقيلة",
                "زمن مراحل إقلاع منفصلة",
                "تهيئة كسولة وخلفية بواجهة سريعة",
              ],
              cellsEn: [
                "Long white startup",
                "Heavy synchronous core init",
                "Separate startup stage times",
                "Lazy/background init with fast UI",
              ],
            },
            {
              cellsAr: [
                "ذاكرة تنمو بلا حد",
                "مستمعون أو ذاكرات مؤقتة مسرّبة",
                "ذاكرة عبر زمن عمل طويل",
                "تنظيف مستمعين وحدود ذاكرة مؤقتة",
              ],
              cellsEn: [
                "Memory growing unboundedly",
                "Leaked listeners or caches",
                "Memory over long work time",
                "Listener cleanup and cache limits",
              ],
            },
            {
              cellsAr: [
                "واجهة ترتجف بعمل نواة",
                "أمر متزامن بطيء أو أحداث مغرقة",
                "زمن أوامر ومعدل أحداث",
                "`async` وخنق تقدم وتجميع استدعاءات",
              ],
              cellsEn: [
                "UI jitter during core work",
                "Slow sync command or flooding events",
                "Command times and event rate",
                "Async, progress throttling, call batching",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر رافعة وقِس، لا كل شيء دفعة",
            en: "Tip: change one lever and measure, not everything at once",
          },
          body: {
            ar: "تغييرات متزامنة تخفي أيها نفع وأيها ضر. رافعة واحدة وقياس قبل/بعد موثق منهج تحسين حقيقي.",
            en: "Simultaneous changes hide which helped and which harmed. One lever with documented before/after measurement is real optimization method.",
          },
        },
      },
      {
        title: {
          ar: "تخفيف واجهة وأصول بأثر مقاس",
          en: "Slimming UI and assets with measured effect",
        },
        paragraphs: {
          ar: [
            "تحليل حزمة واجهة يكشف مكتبة ضخمة لميزة صغيرة وصورًا غير مضغوطة وكودًا ميتًا؛ علاج كل بند يقاس بحجم مثبّت وزمن إقلاع قبل/بعد. حذف اعتماد واجهة واحد قد يصغّر أكثر من كل رافعات نواة مجتمعة؛ انظر حيث الحجم فعلًا لا حيث الاعتياد.",
            "خطوط مقصوصة لمجموعات أحرف مستخدمة وصور بصيغ حديثة مضغوطة مكاسب سهلة غالبًا بلا أي أثر تجربة.",
          ],
          en: [
            "UI bundle analysis reveals a huge library for a small feature, uncompressed images, and dead code; each item's treatment is measured by installer size and startup before/after. Removing one UI dependency may shrink more than all core levers combined; look where size actually is, not where habit points.",
            "Fonts subset to used character sets and images in modern compressed formats are often easy gains with zero experience cost.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حلّل قبل حذف:\npnpm build            # افحص أحجام أصول dist\n# أكبر أصول أولًا: مكتبات؟ صور؟ خطوط؟ كود ميت؟\n# عالج بندًا واحدًا -> أعد بناء مثبت -> قس حجمًا + بدء\n# Document before/after in docs/perf.md",
          expectedOutput: "$ pnpm build\nتظهر أحجام أصول dist؛ أكبر بند يُعالج أولًا\nثم يُعاد بناء المثبّت ويُقاس الحجم والبدء قبل/بعد",
          explanation: {
            ar: "تحليل حزمة وعلاج بند وقياس أثر؛ تخفيف هندسي لا حذف عشوائي.",
            en: "Bundle analysis, one-item treatment, effect measurement; engineering slimming, not random deletion.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحسين بلا قياس قبل/بعد ادعاء",
            en: "Warning: optimization without before/after measurement is a claim",
          },
          body: {
            ar: "تغيير لم يقس أثره قد يضر حجمًا أو زمن بناء أو سلوك انهيار بصمت. وثّق قياس كل تحسين أو لا تعتمده.",
            en: "A change whose effect was not measured may silently harm size, build time, or crash behavior. Document every optimization's measurement or do not adopt it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: أرقام حجم تسويقية بلا منهج قياس",
          en: "Trap: marketing size numbers without measurement method",
        },
        body: {
          ar: "رقم مثبّت بلا منصة وبيئة وإصدار لا يقارن ولا يثبت. منهج موثق ووسيط تكرارات وجهاز واقعي.",
          en: "An installer number without platform, environment, and version neither compares nor proves. Documented method, repetition median, realistic device.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: نسخ إعدادات ملف إصدار بلا قياس أثرها",
          en: "Trap: copying release-profile settings without measuring effect",
        },
        body: {
          ar: "رافعات قد تطيل بناء وتغيّر انهيارًا بلا مكسب في تطبيقك. غيّر وقِس ووثّق توازنًا خاصًا بك.",
          en: "Levers may lengthen builds and change crashing with no gain in your app. Change, measure, and document your own balance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تهيئة ثقيلة متزامنة قبل أول رسم",
          en: "Trap: heavy synchronous initialization before first paint",
        },
        body: {
          ar: "شاشة بيضاء صامتة حكم فشل مستخدم مهما ذكى العمل خلفها. واجهة سريعة بحالة تحميل وتهيئة كسولة خلفية.",
          en: "A silent white screen is a user failure verdict however smart the work behind it. Fast UI with loading state and lazy background initialization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط أساس أداء موثق لتطبيقك",
          en: "Exercise 1: a documented performance baseline for your app",
        },
        prompt: {
          ar: "قِس حجم مثبّت وزمن إقلاع وذاكرة ببروتوكول الدرس على بيئة واقعية، ووثّق منهجًا ونتائج ووسيطًا في ملف أداء بالمستودع.",
          en: "Measure installer size, startup time, and memory by the lesson protocol on a realistic environment, documenting method, results, and median in a repo performance file.",
        },
        requirements: {
          ar: [
            "بيئة وإصدار ومنهج مذكورة صراحة مع الأرقام.",
            "زمن إقلاع وسيط تكرارات لا قياس وحيد متفائل.",
            "ذاكرة بعد إقلاع وبعد عمل نموذجي معًا.",
          ],
          en: [
            "Environment, version, and method stated explicitly with the numbers.",
            "Startup time as a repetition median, not one optimistic measurement.",
            "Memory after startup and after typical work together.",
          ],
        },
        hint: {
          ar: "جهاز متوسط إن أمكن، أو قيود موارد محاكاة موثقة إن لم يمكن.",
          en: "A mid-range device if possible, or documented simulated resource limits if not.",
        },
        solution: {
          language: "text",
          code: "# docs/perf.md\nVersion 0.2.0, mid laptop, 5 runs median:\nInstaller: 8.4 MB (NSIS) | Startup: 1.2s to usable UI\nMemory: 95 MB after start, 140 MB after typical workflow",
          explanation: {
            ar: "خط أساس بمنهج يقارن إصدارات ويكشف تراجعًا قبل مستخدمين.",
            en: "A method baseline comparing releases and revealing regressions before users.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحسين واحد مقاس قبل/بعد موثق",
          en: "Exercise 2: one optimization measured and documented before/after",
        },
        prompt: {
          ar: "اختر عنق زجاجة من خط أساسك، طبّق علاجًا واحدًا (رافعة ملف إصدار أو تخفيف أصل أو تهيئة كسولة)، وقِس أثره ووثّقه أو ارفضه إن لم ينفع.",
          en: "Choose a bottleneck from your baseline, apply one treatment (release-profile lever, asset slimming, or lazy initialization), measure its effect, and document it or reject it if unhelpful.",
        },
        requirements: {
          ar: [
            "علاج واحد معزول الأثر قابل للقياس.",
            "قبل/بعد بأرقام ومنهج القياس نفسه.",
            "قرار اعتماد أو رفض مبرر بالقياس لا بالانطباع.",
          ],
          en: [
            "One isolated-effect treatment measurable on its own.",
            "Before/after with numbers and the same measurement method.",
            "Adopt-or-reject decision justified by measurement, not impression.",
          ],
        },
        hint: {
          ar: "أكبر بند حجم أو أبطأ مرحلة إقلاع أولًا؛ أثر واضح يقاس بسهولة.",
          en: "Largest size item or slowest startup stage first; clear effect measures easily.",
        },
        solution: {
          language: "text",
          code: "Before: installer 14.2 MB. Removed unused UI library + compressed\nhero image. After: 8.4 MB, startup unchanged. Adopted, documented.\nBuild time unchanged; no behavior change; tests green.",
          explanation: {
            ar: "تحسين مثبت برقم وموثق بمنهج؛ هندسة أداء لا انطباع سرعة.",
            en: "Optimization proven by number and documented by method; performance engineering, not speed impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حجم وسرعة وعدان يثبتان بقياس منهجي على جهاز واقعي لا يرددان تسويقيًا.",
      "ملف إصدار `Rust` رافعات حجم بكلفة بناء وتصحيح توازن وتوثق بقياس.",
      "واجهة منتفخة تلتهم ميزة نواة صغيرة؛ حلّل حزمة وخفف حيث الحجم فعلًا.",
      "إقلاع سريع بواجهة تستجيب وتهيئة كسولة خلفية، لا شاشة بيضاء صامتة.",
      "كل تحسين قبل/بعد موثق أو مرفوض؛ بلا قياس لا اعتماد.",
    ],
    takeawaysEn: [
      "Size and speed are promises proven by methodical measurement on a realistic device, not repeated as marketing.",
      "The Rust release profile has size levers with build/debug cost, balanced and documented by measurement.",
      "A bloated UI devours a small core's advantage; analyze the bundle and slim where size actually is.",
      "Fast startup with a responsive UI and lazy background initialization, not a silent white screen.",
      "Every optimization documented before/after or rejected; without measurement, no adoption.",
    ],
    glossary: [
      {
        term: "LTO",
        definition: {
          ar: "تحسين وقت ربط عبر وحدات ترجمة يصغّر ويسرّع ثنائيًا بكلفة زمن بناء أطول.",
          en: "Link-time optimization across compilation units shrinking and speeding the binary at longer build-time cost.",
        },
      },
      {
        term: "Strip",
        definition: {
          ar: "تجريد رموز تصحيح من ثنائي إصدار يصغّر حجمه دون أثر تشغيل مستخدم.",
          en: "Removing debug symbols from a release binary, shrinking it without user runtime effect.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس أداء مقاس بمنهج موثق يقارن إصدارات ويكشف تراجعًا مبكرًا.",
          en: "A method-documented measured performance baseline comparing releases and revealing early regressions.",
        },
      },
      {
        term: "Bundle analysis",
        definition: {
          ar: "تحليل حزمة واجهة لمعرفة مكتبات وأصول تستهلك حجمًا فعليًا قبل تخفيفها.",
          en: "Analyzing the UI bundle to know which libraries and assets actually consume size before slimming.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-performance-size-demo.rs — قياس حجم الحمولة
// التشغيل: rustc -O demo.rs -o demo && ./demo
fn main() {
    let assets = [("index.html", 4_096usize), ("app.js", 180_000), ("style.css", 24_000)];
    let total: usize = assets.iter().map(|(_, size)| size).sum();
    for (name, size) in assets {
        println!("{name}: {size} bytes");
    }
    println!("total frontend assets: {total} bytes");
    println!("measure on device; marketing numbers lie");
}
// المخرج المتوقع:
// index.html: 4096 bytes
// app.js: 180000 bytes
// style.css: 24000 bytes
// total frontend assets: 208096 bytes
// measure on device; marketing numbers lie`,
    quiz: [
      {
        questionAr: "مثبّتك 40 ميغابايت رغم نواة صغيرة. أين تنظر أولًا ولماذا؟",
        questionEn:
          "Your installer is 40MB despite a small core. Where do you look first and why?",
        optionsAr: [
          "رافعات ملف إصدار نواة فقط",
          "اسم المنتج وطوله",
          "تحليل حزمة واجهة وأصولها؛ مكتبات وصور وخطوط منتفخة تلتهم ميزة النواة",
          "عدد النوافذ في التطبيق",
        ],
        optionsEn: [
          "Core release-profile levers only",
          "Product name and its length",
          "UI bundle and asset analysis; bloated libraries, images, and fonts devour the core advantage",
          "Number of windows in the app",
        ],
        answer: 2,
        explanationAr:
          "الحجم حيث الأصول فعلًا؛ قياس أقسام يحدد علاجًا لا اعتياد يخمنه.",
        explanationEn:
          "Size lives where assets actually are; section measurement identifies treatment, habit does not guess it.",
      },
      {
        questionAr:
          "إقلاع شاشة بيضاء أربع ثوانٍ قبل أي استجابة. ما التشخيص والعلاج الأرجح؟",
        questionEn:
          "Four seconds of white screen before any response. Likeliest diagnosis and treatment?",
        optionsAr: [
          "أيقونة تطبيق كبيرة",
          "اسم معرّف طويل",
          "عدد أوامر مسجلة كثير بذاته",
          "تهيئة نواة متزامنة ثقيلة قبل رسم؛ واجهة سريعة بحالة تحميل وتهيئة كسولة خلفية",
        ],
        optionsEn: [
          "A large app icon",
          "A long identifier name",
          "Many registered commands by itself",
          "Heavy synchronous core initialization before paint; fast UI with loading state and lazy background initialization",
        ],
        answer: 3,
        explanationAr:
          "مستخدم يحكم على أول استجابة؛ عمل ذكي خلف بياض صامت فشل تجربة.",
        explanationEn:
          "Users judge first response; smart work behind silent whiteness is experience failure.",
      },
      {
        questionAr:
          "نسخت إعدادات ملف إصدار من منشور فطال البناء ولم يتغير الحجم. ما الدرس؟",
        questionEn:
          "You copied release-profile settings from a post; builds lengthened and size did not change. What is the lesson?",
        optionsAr: [
          "رافعات تقاس في تطبيقك واحدة واحدة وتوثق؛ نسخ بلا قياس كلفة بلا مكسب",
          "الإعدادات تحتاج نسخًا أدق",
          "الحجم لا يتغير أبدًا بأي إعداد",
          "البناء الطويل دليل جودة دائمًا",
        ],
        optionsEn: [
          "Levers are measured in your app one by one and documented; copying without measurement is cost without gain",
          "Settings need more exact copying",
          "Size never changes with any setting",
          "Long builds always prove quality",
        ],
        answer: 0,
        explanationAr:
          "تحسين هندسة قياس خاص بتطبيقك، لا تعويذة إعدادات منقولة.",
        explanationEn:
          "Optimization is measurement engineering specific to your app, not a copied settings spell.",
      },
      {
        questionAr:
          "قياس إقلاع على جهاز تطوير قوي 0.4 ثانية ومستخدمون يشتكون بطئًا. ما الخطأ؟",
        questionEn:
          "Startup measured 0.4s on a powerful dev machine while users complain of slowness. What is the error?",
        optionsAr: [
          "المستخدمون يبالغون دائمًا",
          "بيئة قياس غير واقعية تخفي بطئًا يعيشه جهاز متوسط؛ قِس ببيئة مستخدميك",
          "زمن إقلاع لا يقاس أصلًا",
          "جهاز قوي يبطئ قياسًا",
        ],
        optionsEn: [
          "Users always exaggerate",
          "An unrealistic measurement environment hiding slowness a mid device lives with; measure in your users' environment",
          "Startup time cannot be measured at all",
          "A powerful machine slows measurement",
        ],
        answer: 1,
        explanationAr:
          "منهج قياس ببيئة واقعية شرط صدق رقم؛ غيره تسويق ذاتي مضلل.",
        explanationEn:
          "Realistic-environment measurement method is a number's honesty condition; otherwise self-marketing misleads.",
      },
    ],
  },
  {
    slug: "tauri-testing-debugging",
    titleAr:
      "الاختبار والتصحيح: منطق نواة مختبر وواجهة بمحاكاة `IPC` وأعطال تُشخَّص لا تُخمن",
    titleEn:
      "Testing and debugging: tested core logic, interface withIPC fake, and faults diagnosed not guessed",
    summaryAr:
      "تطبيق سطح مكتب بلا اختبارات ينهار عند مستخدمين بطرق لم ترها على جهازك. نبني هرم اختبار عمليًا: وحدات منطق `Rust` نقية بـ`cargo test`، واجهة بمحاكاة `IPC` عبر `mockIPC`، اختبارات تكامل أوامر وصلاحيات رفض، وتصحيح منهجي بسجلات وأدوات مطور وتقارير أعطال. جودة تُبنى باختبارات تعمل في `CI` قبل كل إصدار، لا بأمل أن يعمل عند الغرباء كما عمل عندك.",
    summaryEn:
      "A desktop app without tests crashes for users in ways you never saw on your machine. We build a practical test pyramid: pure Rust logic units with cargo test, UI with IPC mocking via mockIPC, command integration and permission-denial tests, and methodical debugging with logs, devtools, and crash reports. Quality is built by tests running in CI before every release, not by hoping it works for strangers as it worked for you.",
    duration: "95 دقيقة",
    source: "https://v2.tauri.app/develop/tests/",
    prerequisitesAr: [
      "تطبيق كامل بأوامر وصلاحيات وتخزين؛ ومنطق قابل للفصل عن إطار `Tauri` للاختبار.",
      "أساسيات اختبار وحدات من كورسات اللغات؛ وتطبيقها هنا على نواة وواجهة وجسر.",
      "استعداد لتشغيل اختبارات في `CI` بوابة إصدار لا زينة مستودع.",
    ],
    prerequisitesEn: [
      "A complete app with commands, permissions, and storage; and logic separable from the Tauri framework for testing.",
      "Unit-testing basics from language courses; applying them here to core, UI, and bridge.",
      "Readiness to run tests in CI as a release gate, not repo decoration.",
    ],
    objectivesAr: [
      "فصل منطق نقي عن أوامر `Tauri` واختباره بوحدات `cargo test` سريعة.",
      "اختبار واجهة بمحاكاة `IPC` وحالات نجاح وخطأ ورفض صلاحية.",
      "اختبار تكامل أوامر وصلاحيات ونطاقات برفض مختبر كما نجاح مختبر.",
      "تصحيح منهجي بسجلات وأدوات مطور وإعادة إنتاج موثقة لا تخمين عشوائي.",
      "بوابة `CI` اختبارات تمنع إصدارًا أحمر من الوصول لمستخدمين.",
    ],
    objectivesEn: [
      "Separate pure logic from Tauri commands and test it with fast cargo test units.",
      "Test the interface withIPC fake and success, error, and permission-denial cases.",
      "Integration-test commands, permissions, and scopes with tested denial as tested success.",
      "Debug methodically with logs, devtools, and documented reproduction, not random guessing.",
      "A CI test gate preventing a red release from reaching users.",
    ],
    explanationAr: [
      "أسرع اختبار وأصدقه منطق نقي منفصل: دوال تحقق وحساب وتحويل لا تعرف `Tauri` ولا واجهة، تختبرها وحدات `cargo test` بميلي ثوانٍ ومدخلات حدية وعدائية. أوامرك غلاف رقيق حول هذا المنطق: فك وسائط، استدعاء منطق، ترجمة خطأ. من يخلط منطقًا بإطار في كل أمر يجعل اختباره بطيئًا هشًا فيتوقف عن كتابته؛ فصل نظيف يجعل الاختبار عادة سهلة.",
      "واجهة تختبر بمحاكاة جسر: `mockIPC` من `@tauri-apps/api/mocks` يعترض استدعاءات أوامر بردّود معدة، فتختبر حالات تحميل ونجاح وخطأ مكتوب ورفض صلاحية بلا تشغيل نواة حقيقية. محاكاة صادقة تحاكي عقدك الفعلي بأنواعه وأخطائه؛ محاكاة متفائلة تنجح دائمًا تخفي كسر عقد حتى إنتاج. حدّث المحاكاة مع كل تغيير عقد كما تحدّث غلاف `api.ts`.",
      "اختبارات تكامل وصلاحيات تحمي حدودًا: أمر بمدخل عدائي يُرفض، مسار خارج نطاق يُمنع، نافذة معاينة بلا صلاحية ملفات تفشل طلبها كما صُمم. رفض مختبر ضمان حماية تعمل؛ نجاح وحده مختبر افتراض. واختبار نهاية لنهاية (`WebDriver` عبر `tauri-driver` على منصات مدعومة) لتدفقات حرجة قليلة، بوعي حدوده على `macOS` وكلفة صيانته؛ هرم بلا قمة ثقيلة هشة.",
      "تصحيح منهجي يبدأ بإعادة إنتاج موثقة: خطوات وبيئة وإصدار ومتوقع مقابل فعلي، ثم سجلات نواة وواجهة بمستويات، وأدوات مطور نافذة لأخطاء واجهة وشبكة، وتقارير انهيار بلا بيانات حساسة. عطل لا يُعاد إنتاجه لا يُصلح بثقة؛ إصلاح بلا اختبار يمنع عودته دين يتكرر. كل عطل إنتاجي يتحول اختبارًا في مجموعتك قبل إغلاقه، فتتراكم حماية حقيقية لا ذاكرة فريق هشة.",
    ],
    explanationEn: [
      "The fastest, truest test is separated pure logic: validation, calculation, and transformation functions knowing neither Tauri nor UI, tested by cargo test units in milliseconds with boundary and adversarial inputs. Your commands are a thin wrapper around this logic: unpack arguments, call logic, translate errors. Whoever mixes logic with framework in every command makes testing slow and fragile and stops writing it; clean separation makes testing an easy habit.",
      "The UI tests with a mocked bridge: mockIPC from @tauri-apps/api/mocks intercepts command calls with prepared replies, testing loading, success, typed-error, and permission-denial states without running a real core. Honest mocking mimics your actual contract with its types and errors; optimistic always-succeeding mocking hides contract breakage until production. Update mocks with every contract change as you update the api.ts wrapper.",
      "Integration and permission tests protect boundaries: a command with adversarial input is rejected, an out-of-scope path is denied, a preview window without file permission fails its request as designed. Tested denial is guarantee protection works; tested success alone is assumption. End-to-end testing (WebDriver via tauri-driver on supported platforms) for few critical flows, aware of its macOS limits and maintenance cost; a pyramid without a heavy fragile top.",
      "Methodical debugging starts with documented reproduction: steps, environment, version, expected versus actual, then core and UI logs with levels, window devtools for UI and network errors, and crash reports without sensitive data. A fault not reproduced is not confidently fixed; a fix without a test preventing its return is recurring debt. Every production fault becomes a test in your suite before closing it, accumulating real protection, not fragile team memory.",
    ],
    sections: [
      {
        title: {
          ar: "منطق نقي مختبر بوحدات سريعة",
          en: "Pure logic tested with fast units",
        },
        paragraphs: {
          ar: [
            "دالة تحقق عنوان ملاحظة لا تعرف `Tauri`؛ اختباراتها حدية وعدائية وسريعة. أمر الإنشاء غلاف يستدعيها ويترجم خطأها؛ كسر منطق يُكشف بميلي ثوانٍ في `CI` لا عند مستخدم.",
            "سمِّ اختبارات بسلوك متوقع لا بدالة فقط؛ فشل اختبار يقرأ كجملة مواصفة مكسورة يسرّع تشخيصًا.",
          ],
          en: [
            "A note-title validation function knows no Tauri; its tests are boundary, adversarial, and fast. The create command is a wrapper calling it and translating its error; logic breakage is caught in milliseconds in CI, not at a user.",
            "Name tests by expected behavior, not just function; a failing test reading as a broken specification sentence speeds diagnosis.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'pub fn validate_title(title: &str) -> Result<String, String> {\n    let trimmed = title.trim();\n    if trimmed.is_empty() { return Err("title is required".into()); }\n    if trimmed.chars().count() > 120 {\n        return Err("title is too long".into());\n    }\n    Ok(trimmed.to_string())\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn rejects_empty_and_whitespace_titles() {\n        assert!(validate_title("").is_err());\n        assert!(validate_title("   ").is_err());\n    }\n    #[test]\n    fn trims_and_accepts_normal_title() {\n        assert_eq!(validate_title("  Ideas ").unwrap(), "Ideas");\n    }\n}',
          explanation: {
            ar: "منطق نقي واختبارات حدية سريعة؛ أوامر غلاف رقيق حوله لا منطق مخلوط بإطار.",
            en: "Pure logic and fast boundary tests; commands a thin wrapper around it, not logic mixed with framework.",
          },
          expectedOutput: "2 passed",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فصل منطق يجعل اختبارًا عادة",
            en: "Note: separating logic makes testing a habit",
          },
          body: {
            ar: "اختبار سريع سهل يُكتب دائمًا؛ اختبار بطيء هش يُهجر. معمارية قابلة للاختبار قرار جودة يومي.",
            en: "A fast easy test is always written; a slow fragile one is abandoned. Testable architecture is a daily quality decision.",
          },
        },
      },
      {
        title: {
          ar: "واجهة بمحاكاة `IPC` صادقة الحالات",
          en: "UI with honest-state IPC mocking",
        },
        paragraphs: {
          ar: [
            "محاكاة ترد نجاحًا وخطأ مكتوبًا ورفض صلاحية بسيناريوهات منفصلة، فتختبر واجهتك حالاتها الصادقة كلها بلا نواة. محاكاة تنجح دائمًا شهادة زور تخفي كسر عقد حتى إنتاج.",
            "حدّث محاكاة مع تغيير عقد أمر؛ محاكاة قديمة تختبر تطبيقًا لم يعد موجودًا.",
          ],
          en: [
            "Mocking replying success, typed error, and permission denial in separate scenarios, so your UI tests all its honest states without a core. Always-succeeding mocking is false testimony hiding contract breakage until production.",
            "Update mocks with command contract changes; stale mocking tests an app that no longer exists.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { mockIPC } from "@tauri-apps/api/mocks";\n\n// سيناريو نجاح\nmockIPC((cmd) => {\n  if (cmd === "list_notes") return [{ id: 1, title: "Ideas", body: "..." }];\n  throw new Error(`unexpected command ${cmd}`);\n});\n\n// سيناريو خطأ (اختبار منفصل): خطأ قلب مكتوب النوع\nmockIPC((cmd) => {\n  if (cmd === "create_note") {\n    throw { kind: "InvalidInput", message: "title is required" };\n  }\n});',
          expectedOutput: "invoke('list_notes') في الاختبار ← [{ id: 1, title: \"Ideas\", body: \"...\" }]\ninvoke('create_note') ← خطأ { kind: \"InvalidInput\", message: \"title is required\" }",
          explanation: {
            ar: "محاكاة عقد بأنواع وأخطاء حقيقية؛ واجهة تختبر نجاحًا وفشلًا ورفضًا بصدق.",
            en: "Contract mocking with real types and errors; UI testing success, failure, and denial honestly.",
          },
        },
        table: {
          title: {
            ar: "هرم اختبار تطبيق سطح مكتب عملي",
            en: "A practical desktop-app test pyramid",
          },
          headers: {
            ar: ["الطبقة", "تختبر", "سرعة وكلفة", "مثال"],
            en: ["Layer", "Tests", "Speed and cost", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "وحدات منطق نقي",
                "تحقق وحساب وتحويل",
                "ميلي ثوانٍ، كثيرة",
                "عنوان فارغ مرفوض",
              ],
              cellsEn: [
                "Pure logic units",
                "Validation, calculation, transformation",
                "Milliseconds, many",
                "Empty title rejected",
              ],
            },
            {
              cellsAr: [
                "واجهة بمحاكاة `IPC`",
                "حالات عرض وخطأ ورفض",
                "سريعة، متوسطة",
                "قائمة فارغة وخطأ مكتوب",
              ],
              cellsEn: [
                "UI with mocked IPC",
                "Display, error, denial states",
                "Fast, medium",
                "Empty list and typed error",
              ],
            },
            {
              cellsAr: [
                "تكامل أوامر وصلاحيات",
                "حدود ونطاقات ورفض فعلي",
                "أبطأ، قليلة مركزة",
                "مسار خارج نطاق ممنوع",
              ],
              cellsEn: [
                "Command/permission integration",
                "Boundaries, scopes, real denial",
                "Slower, few focused",
                "Out-of-scope path denied",
              ],
            },
            {
              cellsAr: [
                "نهاية لنهاية",
                "تدفقات حرجة كاملة",
                "بطيئة هشة، نادرة",
                "إنشاء وحفظ وإعادة فتح",
              ],
              cellsEn: [
                "End-to-end",
                "Complete critical flows",
                "Slow fragile, rare",
                "Create, save, reopen",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر حالات فشل واجهة أولًا",
            en: "Tip: test UI failure states first",
          },
          body: {
            ar: "نجاح يعرضه كل مطور؛ خطأ ورفض وتحميل وفارغ حالات تكشف صدق واجهة أو كذبها على مستخدم.",
            en: "Success is shown by every developer; error, denial, loading, and empty states reveal a UI's honesty or lying to users.",
          },
        },
      },
      {
        title: {
          ar: "تصحيح منهجي وإعادة إنتاج موثقة",
          en: "Methodical debugging and documented reproduction",
        },
        paragraphs: {
          ar: [
            "تقرير عطل قابل عمل: إصدار ومنصة وخطوات ومتوقع وفعلي وسجلات ذات صلة بلا بيانات حساسة. إعادة إنتاج أولًا، فرضية واحدة، تغيير واحد، اختبار يمنع عودة. تخمين متعدد التغييرات قد يخفي عطلًا ويصنع آخر بصمت.",
            "سجلات بمستويات وسياق عملية لا نصوص مبهمة؛ سجل إنتاج بلا أسرار أو محتوى مستخدم حساس أبدًا.",
          ],
          en: [
            "An actionable bug report: version, platform, steps, expected, actual, and relevant logs without sensitive data. Reproduce first, one hypothesis, one change, a test preventing return. Multi-change guessing may hide one fault and silently create another.",
            "Logs with levels and operation context, not vague texts; production logs never with secrets or sensitive user content.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بروتوكول تصحيح:\n# 1. Reproduce: version + platform + steps + expected vs actual\n# 2. Logs: core (RUST_LOG) + UI devtools console/network\n# 3. One hypothesis, one change, verify reproduction fixed\n# 4. Add regression test before closing the bug\ncargo test            # وحدات منطق قلب\npnpm test             # واجهة بـIPC وهمي\n# CI gate: both must pass before any release",
          explanation: {
            ar: "إعادة إنتاج وفرضية وتغيير واختبار عودة؛ تصحيح منهجي يتراكم حماية.",
            en: "Reproduce, hypothesis, change, regression test; methodical debugging accumulating protection.",
          },
          expectedOutput: "all tests passed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إصلاح بلا اختبار عودة دين متكرر",
            en: "Warning: a fix without a regression test is recurring debt",
          },
          body: {
            ar: "عطل أُصلح بلا اختبار يعود بصمت في إعادة هيكلة لاحقة. كل عطل إنتاجي اختبار جديد قبل إغلاقه قاعدة لا استثناء.",
            en: "A fault fixed without a test silently returns in later refactoring. Every production fault becomes a new test before closing, a rule without exception.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: منطق مخلوط بإطار في كل أمر",
          en: "Trap: logic mixed with framework in every command",
        },
        body: {
          ar: "اختبار بطيء هش يُهجر فتنعدم حماية. منطق نقي منفصل وأوامر غلاف رقيق عادة جودة أساسية.",
          en: "Slow fragile testing is abandoned and protection vanishes. Separated pure logic and thin-wrapper commands are a basic quality habit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: محاكاة `IPC` تنجح دائمًا",
          en: "Trap: IPC mocking that always succeeds",
        },
        body: {
          ar: "شهادة زور تخفي كسر عقد وحالات خطأ حتى إنتاج. محاكاة صادقة بنجاح وخطأ ورفض بأنواع عقد فعلي.",
          en: "False testimony hiding contract breakage and error states until production. Honest mocking with success, error, and denial in actual contract types.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تصحيح بتخمين متعدد التغييرات",
          en: "Trap: debugging by multi-change guessing",
        },
        body: {
          ar: "تغييرات متزامنة تخفي سببًا وتصنع أعطالًا جديدة. إعادة إنتاج وفرضية واحدة وتغيير واحد واختبار عودة.",
          en: "Simultaneous changes hide causes and create new faults. Reproduce, one hypothesis, one change, regression test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هرم اختبار مصغر لتطبيقك",
          en: "Exercise 1: a miniature test pyramid for your app",
        },
        prompt: {
          ar: "اكتب وحدات منطق نقي ثلاثة، واختبار واجهة بمحاكاة نجاح وخطأ، واختبار رفض صلاحية أو نطاق، وشغّلها كلها بأمر واحد موثق.",
          en: "Write three pure-logic units, a UI test with success and error mocking, and a permission or scope denial test, running them all with one documented command.",
        },
        requirements: {
          ar: [
            "منطق نقي منفصل مختبر بمدخلات حدية وعدائية.",
            "واجهة بحالات نجاح وخطأ مكتوب عبر محاكاة صادقة.",
            "رفض فعلي مختبر كما نجاح مختبر.",
          ],
          en: [
            "Separated pure logic tested with boundary and adversarial inputs.",
            "UI with success and typed-error states via honest mocking.",
            "Real denial tested as success is tested.",
          ],
        },
        hint: {
          ar: "ابدأ بمنطق تحقق موجود في أوامرك وافصله دالة نقية أولًا.",
          en: "Start with existing validation logic in your commands and separate it into a pure function first.",
        },
        solution: {
          language: "bash",
          code: "cargo test   # وحدات منطق نقية: تحقق، مسارات، حسابات\npnpm test    # واجهة: mockIPC نجاح + خطأ مكتوب النوع + حالات رفض\n# Document one command running the whole pyramid in README",
          explanation: {
            ar: "هرم مصغر يعمل كله بأمر موثق؛ حماية حقيقية لا اختبارات زينة.",
            en: "A miniature pyramid running entirely with a documented command; real protection, not decorative tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عطل موثق من إعادة إنتاج إلى اختبار عودة",
          en: "Exercise 2: a documented fault from reproduction to regression test",
        },
        prompt: {
          ar: "اختر عطلًا حقيقيًا أو مزروعًا، وثّق إعادة إنتاجه، شخّص بفرضية واحدة، أصلح بتغيير واحد، وأضف اختبارًا يمنع عودته قبل إغلاقه.",
          en: "Choose a real or planted fault, document its reproduction, diagnose with one hypothesis, fix with one change, and add a test preventing its return before closing it.",
        },
        requirements: {
          ar: [
            "إعادة إنتاج بخطوات وبيئة ومتوقع وفعلي.",
            "إصلاح معزول مبرر بفرضية مشخّصة لا تخمين.",
            "اختبار عودة يفشل قبل إصلاح وينجح بعده.",
          ],
          en: [
            "Reproduction with steps, environment, expected, and actual.",
            "An isolated fix justified by a diagnosed hypothesis, not guessing.",
            "A regression test failing before the fix and passing after.",
          ],
        },
        hint: {
          ar: "ازرع عطل تحقق بسيطًا إن لم يوجد حقيقي؛ المنهج هو المهارة المقصودة.",
          en: "Plant a simple validation fault if no real one exists; the method is the intended skill.",
        },
        solution: {
          language: "text",
          code: "Bug: empty title accepted. Repro: create note, title='   '.\nHypothesis: validation trims after emptiness check (wrong order).\nFix: trim first, then check. Regression test added, red->green.",
          explanation: {
            ar: "منهج تصحيح كامل موثق؛ عطل يتحول حماية دائمة لا ذكرى فريق.",
            en: "A complete documented debugging method; a fault becomes permanent protection, not team memory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منطق نقي منفصل يختبر بوحدات سريعة، وأوامر غلاف رقيق حوله.",
      "واجهة بمحاكاة `IPC` صادقة تنجح وتخطئ وترفض بأنواع عقد فعلي.",
      "رفض صلاحية ونطاق مختبر كما نجاح؛ حماية مثبتة لا مفترضة.",
      "تصحيح بإعادة إنتاج وفرضية وتغيير واختبار عودة يتراكم حماية.",
      "بوابة `CI` اختبارات تمنع إصدارًا أحمر من مستخدمين حقيقيين.",
    ],
    takeawaysEn: [
      "Separated pure logic tests with fast units, commands a thin wrapper around it.",
      "UI with honest IPC mocking succeeding, erroring, and denying in actual contract types.",
      "Permission and scope denial tested as success; protection proven, not assumed.",
      "Debugging by reproduction, hypothesis, change, and regression test accumulating protection.",
      "A CI test gate preventing a red release from reaching real users.",
    ],
    glossary: [
      {
        term: "mockIPC",
        definition: {
          ar: "محاكاة جسر في اختبارات واجهة تعترض أوامر بردّود معدة نجاحًا وخطأ ورفضًا.",
          en: "Bridge mocking in UI tests intercepting commands with prepared success, error, and denial replies.",
        },
      },
      {
        term: "Regression test",
        definition: {
          ar: "اختبار عودة يثبت إصلاح عطل ويمنع رجوعه بصمت في تغييرات لاحقة.",
          en: "A test proving a fault fix and preventing its silent return in later changes.",
        },
      },
      {
        term: "Test pyramid",
        definition: {
          ar: "هرم اختبار: وحدات سريعة كثيرة وتكامل مركز ونهاية لنهاية نادرة لتدفقات حرجة.",
          en: "Many fast units, focused integration, and rare end-to-end for critical flows.",
        },
      },
      {
        term: "tauri-driver",
        definition: {
          ar: "مشغّل `WebDriver` لاختبارات نهاية لنهاية على منصات مدعومة بحدود معروفة.",
          en: "The WebDriver driver for end-to-end tests on supported platforms with known limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-testing-debugging-demo.rs — اختبار منطق النواة بلا نافذة
// التشغيل: rustc demo.rs -o demo && ./demo
fn add_note_title(title: &str) -> Result<String, String> {
    if title.trim().is_empty() {
        Err("title is required".into())
    } else {
        Ok(title.trim().to_string())
    }
}

fn main() {
    assert_eq!(add_note_title("  ideas  ").unwrap(), "ideas");
    assert!(add_note_title("   ").is_err());
    println!("core logic tests passed: 2");
    println!("in Cargo these live in #[cfg(test)] and run with cargo test");
}
// المخرج المتوقع:
// core logic tests passed: 2
// in Cargo these live in #[cfg(test)] and run with cargo test`,
    quiz: [
      {
        questionAr:
          "منطق تحقق مخلوط بأمر `Tauri` وحالة واجهة في دالة واحدة واختباره مؤلم. ما إعادة الهيكلة؟",
        questionEn:
          "Validation logic mixed with a Tauri command and UI state in one function, testing it painful. What refactoring?",
        optionsAr: [
          "حذف الاختبارات والاعتماد على تجربة يدوية",
          "نسخ المنطق في الواجهة لاختباره هناك",
          "اختبار نهاية لنهاية لكل حالة تحقق",
          "فصل منطق نقي يختبر بوحدات سريعة وأمر غلاف رقيق يستدعيه ويترجم خطأه",
        ],
        optionsEn: [
          "Delete tests and rely on manual trying",
          "Copy logic into the UI to test it there",
          "End-to-end testing for every validation case",
          "Separate pure logic tested with fast units and a thin-wrapper command calling it and translating its error",
        ],
        answer: 3,
        explanationAr:
          "معمارية قابلة للاختبار تجعل حماية عادة سهلة لا عبئًا يُهجر.",
        explanationEn:
          "Testable architecture makes protection an easy habit, not an abandoned burden.",
      },
      {
        questionAr:
          "محاكاة `IPC` تنجح دائمًا فتمر اختبارات واجهة وينكسر إنتاج عند أول خطأ نواة. ما العطل؟",
        questionEn:
          "IPC mocking always succeeds, UI tests pass, and production breaks at the first core error. What is the fault?",
        optionsAr: [
          "محاكاة متفائلة كاذبة؛ محاكاة صادقة بنجاح وخطأ مكتوب ورفض بأنواع عقد فعلي",
          "الواجهة تحتاج ألوان خطأ أفتح",
          "النواة يجب ألا تخطئ أبدًا",
          "الاختبارات كثيرة أكثر من اللازم",
        ],
        optionsEn: [
          "False optimistic mocking; honest mocking with success, typed error, and denial in actual contract types",
          "The UI needs lighter error colors",
          "The core must never error",
          "Tests are too many",
        ],
        answer: 0,
        explanationAr:
          "محاكاة تختبر عقدًا حقيقيًا بحالاته كلها أو تخفي كسره حتى مستخدمين.",
        explanationEn:
          "Mocking tests a real contract in all its states or hides its breakage until users.",
      },
      {
        questionAr:
          "عطل إنتاجي أُصلح بسرعة بلا اختبار، ثم عاد بعد إعادة هيكلة. ما القاعدة المنتهكة؟",
        questionEn:
          "A production fault was quickly fixed without a test, then returned after refactoring. What rule was violated?",
        optionsAr: [
          "إصلاح سريع يكفي دائمًا",
          "كل عطل اختبار عودة قبل إغلاقه يفشل قبل إصلاح وينجح بعده",
          "إعادة هيكلة ممنوعة بعد إصلاح",
          "اختبارات تكتب قبل منتج فقط",
        ],
        optionsEn: [
          "A fast fix always suffices",
          "Every fault gets a regression test before closing, failing before the fix and passing after",
          "Refactoring is banned after a fix",
          "Tests are written only before a product",
        ],
        answer: 1,
        explanationAr:
          "اختبار عودة يحوّل عطلًا إلى حماية دائمة؛ بدونه ذاكرة فريق هشة.",
        explanationEn:
          "A regression test turns a fault into permanent protection; without it, fragile team memory.",
      },
      {
        questionAr:
          "صلاحية رفض لم تُختبر أبدًا ونجاحها مختبر جيدًا. ما الحكم الأمني؟",
        questionEn:
          "A permission denial never tested while its success is well tested. What is the security verdict?",
        optionsAr: [
          "كافٍ لأن نجاحًا يعمل يعني رفضًا يعمل",
          "رفض لا يختبر لأنه خطأ",
          "حماية مفترضة لا مثبتة؛ رفض مختبر ضمان عمل حدّ أمني",
          "يُختبر عند أول حادث فقط",
        ],
        optionsEn: [
          "Sufficient because working success means working denial",
          "Denial is not tested because it is an error",
          "Assumed, not proven, protection; tested denial guarantees a security boundary works",
          "Tested only at the first incident",
        ],
        answer: 2,
        explanationAr:
          "حدود أمنية تثبت باختبار منعها كما سماحها، وإلا فهي ادعاء.",
        explanationEn:
          "Security boundaries are proven by testing their denial as their allowance, otherwise they are claims.",
      },
    ],
  },
  {
    slug: "tauri-capstone-project",
    titleAr:
      "المشروع الختامي: منتج سطح مكتب/جوال كامل بسلّم التقييم 100 نقطة وشهادة إتمام",
    titleEn:
      "Capstone project: a complete desktop/mobile product with a 100-point rubric and completion certificate",
    summaryAr:
      "ذروة الكورس: منتج حقيقي من اختيارك يبنى بمعمارية `Tauri 2` كاملة — نواة `Rust` بأوامر ضيقة وحالة آمنة، واجهة متجاوبة، إضافات وصلاحيات مدققة، بيانات دائمة، مثبّتات موقعة، تحديثات آمنة أو خطة متجر، واختبارات بوابة `CI`. يُقيَّم بسلّم التقييم 100 نقطة صريح، وبوابات وحدات 60%، وشهادة إتمام عند اجتيازه. هذا ليس تمرينًا أخيرًا؛ هو ملف أعمال يثبت قدرتك على شحن منتج سطح مكتب/جوال محترف من فكرة إلى مستخدم غريب.",
    summaryEn:
      "The course summit: a real product of your choice built with complete Tauri 2 architecture—a Rust core with narrow commands and safe state, responsive UI, audited plugins and permissions, durable data, signed installers, safe updates or a store plan, and CI-gated tests. It is assessed by an explicit 100-point rubric, 60% unit gates, and a completion certificate on passing. This is not a final exercise; it is a portfolio proving your ability to ship a professional desktop/mobile product from idea to stranger user.",
    duration: "600 دقيقة",
    source: "https://v2.tauri.app/",
    prerequisitesAr: [
      "الكورس كاملًا: وحدات ثلاث ببوابات 60% ومشروعا وحدة موثقان بمعايير قبول.",
      "منتج ذو قيمة حقيقية لمستخدم محدد، لا نسخ مشروع درس بألوان مختلفة.",
      "خطة توزيع واقعية: منصات مستهدفة وتوقيع وتحديث أو متجر بكلفة ووقت محسوبين.",
    ],
    prerequisitesEn: [
      "The complete course: three units with 60% gates and two unit projects documented by acceptance criteria.",
      "A product with real value for a specific user, not a lesson project copy in different colors.",
      "A realistic distribution plan: target platforms, signing, and updates or store with counted cost and time.",
    ],
    objectivesAr: [
      "تعريف منتج ومستخدم وقيمة وحدود نطاق قابلة للشحن لا قائمة أمنيات.",
      "بناء معمارية كاملة: أوامر ضيقة وحالة آمنة وصلاحيات مدققة وبيانات دائمة.",
      "شحن مثبّتات موقعة أو خطة متجر منفذة باختبار غريب على جهاز نظيف.",
      "اختبارات هرم وبوابة `CI` ووثائق سطح هجوم وأداء مقاس.",
      "تقييم ذاتي بسلّم التقييم 100 نقطة بأدلة قابلة للفحص لا انطباعات.",
    ],
    objectivesEn: [
      "Define a product, user, value, and shippable scope boundaries, not a wish list.",
      "Build complete architecture: narrow commands, safe state, audited permissions, durable data.",
      "Ship signed installers or an executed store plan with stranger testing on a clean machine.",
      "Pyramid tests, a CI gate, and attack-surface and measured-performance documents.",
      "Self-assess by the 100-point rubric with inspectable evidence, not impressions.",
    ],
    explanationAr: [
      "اختر منتجًا صغيرًا حقيقيًا: أداة مطور، منظم شخصي، عميل خدمة، معالج ملفات متخصص — قيمة واضحة لمستخدم تسميه، ونطاق يُشحن في أسابيع لا سنوات. عرّف ما لن يفعله منتجك صراحة؛ حدود نطاق معلنة تحمي إصدارًا أول من تضخم ميزات لا ينتهي. معايير قبول مكتوبة قبل بناء، ووثيقة سطح هجوم من أول قدرة نظام، وخطة توزيع بمنصات وتوقيع وكلفة من أول أسبوع.",
      "المعمارية تجمع الكورس كله بلا استعراض: أوامر ضيقة مُتحقق منها، حالة مدارة آمنة، أحداث وقنوات بمواطنها، إضافات مبررة بصلاحيات أقل امتياز ونطاقات ضيقة، تخزين بشكل بيانات صحيح وكتابة ذرية أو ترحيلات منضبطة، واجهة صادقة الحالات متجاوبة لمنصاتها. كل قرار معماري موثق بسبب؛ مراجع غريب يفهم لماذا بُني هكذا دون سؤالك.",
      "الشحن اختبار الحقيقة: مثبّتات منصات مستهدفة موقعة وموثقة حيث يلزم، تحديثات موقعة أو نشر متجر بخطة مراجعة، اختبار غريب على جهاز نظيف بترقية وبيانات باقية، وملاحظات إصدار بلغة مستخدم. منتج لا يصل مستخدمًا غريبًا بثقة لم يكتمل مهما اكتمل كوده؛ ذروة الكورس شحن لا كتابة.",
      "سلّم التقييم 100 نقطة يوزع تقييمًا صريحًا: منتج وقيمة ونطاق، معمارية وأوامر وحالة، أمان وصلاحيات مدققة، بيانات دائمة واسترداد، واجهة وتجربة منصات، تغليف وتوقيع وتوزيع، تحديث أو متجر، اختبارات وبوابة `CI`، أداء وحجم مقاسان، توثيق وعرض. أدلة لكل بند: روابط ووثائق وقياسات واختبارات تعمل. اجتياز بوابات وحدات 60% وسلّم التقييم ختامي بمستوى محترف يمنح شهادة إتمام الكورس وملف أعمال يثبت مهارة شحن حقيقية.",
    ],
    explanationEn: [
      "Choose a small real product: a developer tool, personal organizer, service client, specialized file processor—clear value for a user you name, and scope shippable in weeks, not years. Define explicitly what your product will not do; declared scope boundaries protect a first release from endless feature bloat. Acceptance criteria written before building, an attack-surface document from the first system capability, and a distribution plan with platforms, signing, and cost from the first week.",
      "The architecture assembles the whole course without showmanship: narrow validated commands, safe managed state, events and channels in their homes, justified plugins with least-privilege permissions and narrow scopes, storage in correct data shape with atomic writing or disciplined migrations, and an honest-state UI responsive to its platforms. Every architectural decision documented with a reason; a stranger reviewer understands why it was built this way without asking you.",
      "Shipping is the truth test: target-platform installers signed and notarized where required, signed updates or store publishing with a review plan, stranger testing on a clean machine with upgrade and surviving data, and release notes in user language. A product not reaching a stranger user trustworthily is incomplete however complete its code; the course summit is shipping, not writing.",
      "The 100-point rubric distributes explicit assessment: product, value, and scope; architecture, commands, and state; audited security and permissions; durable data and recovery; UI and platform experience; bundling, signing, and distribution; updates or store; tests and CI gate; measured performance and size; documentation and presentation. Evidence per item: links, documents, measurements, and working tests. Passing 60% unit gates and the capstone rubric at professional level grants the course completion certificate and a portfolio proving real shipping skill.",
    ],
    sections: [
      {
        title: {
          ar: "تعريف منتج قابل للشحن بحدود صريحة",
          en: "Defining a shippable product with explicit boundaries",
        },
        paragraphs: {
          ar: [
            "وثيقة منتج صفحة واحدة: مستخدم وقيمة ومشكلة ونطاق إصدار أول وما لن يُبنى ومنصات مستهدفة ومعايير قبول. صفحة صادقة تمنع شهور تضخم وتجعل كل قرار لاحق قابلًا للحكم بمعيار قيمة.",
            "منتج صغير مشحون لمستخدمين حقيقيين يتفوق ملف أعمال على منتج ضخم غير مكتمل في مستودع خاص.",
          ],
          en: [
            "A one-page product document: user, value, problem, first-release scope, what will not be built, target platforms, and acceptance criteria. An honest page prevents months of bloat and makes every later decision judgeable by a value criterion.",
            "A small product shipped to real users beats, as a portfolio, a huge unfinished product in a private repo.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# منتج: سند تركيز — بومودورو + ملاحظات مهام لمطورين\nUser: solo developers losing focus context between sessions\nValue: timer + notes survive restart; tray + notification, offline-first\nV1 scope: sessions, notes, settings, signed installers Win/macOS/Linux\nNOT in v1: accounts, cloud sync, mobile, team features\nAcceptance: stranger installs, completes session, data survives upgrade",
          expectedOutput: "تعريف منتج من صفحة: Sanad Focus لمطورين منفردين\nنطاق V1 وحدوده (لا حسابات/مزامنة/جوال) ومعيار قبول قابل للفحص",
          explanation: {
            ar: "منتج ومستخدم وقيمة وحدود ومعايير قبول في صفحة؛ نطاق يُشحن لا أمنيات تتضخم.",
            en: "Product, user, value, boundaries, and acceptance criteria on one page; shippable scope, not bloating wishes.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ما لن تبنيه قرار منتج",
            en: "Note: what you will not build is a product decision",
          },
          body: {
            ar: "حدود نطاق معلنة تحمي إصدارًا أول وتجعل رفض ميزات مغرية قرارًا موثقًا لا صراعًا متكررًا.",
            en: "Declared scope boundaries protect a first release and make refusing tempting features a documented decision, not a recurring struggle.",
          },
        },
      },
      {
        title: {
          ar: "معمارية وشحن بأدلة قابلة للفحص",
          en: "Architecture and shipping with inspectable evidence",
        },
        paragraphs: {
          ar: [
            "كل ادعاء سلّم التقييم بدليل: أوامر مسجلة مقروءة، ملفات صلاحيات مدققة، اختبارات تعمل في `CI`، مثبّتات موقعة مجربة كغريب، قياسات أداء بمنهج، ووثائق سطح هجوم وتوزيع. عرض ختامي يمشي بمراجع من مشكلة مستخدم إلى منتج مشحون بأدلة لا بشرائح وعود.",
            "حدود معروفة معلنة بصدق في عرضك؛ نضج مهني يعرف ما لم يُبنَ ولماذا ومتى قد يُبنى.",
          ],
          en: [
            "Every rubric claim with evidence: readable registered commands, audited capability files, tests running in CI, signed installers stranger-tested, method performance measurements, and attack-surface and distribution documents. A final presentation walks a reviewer from user problem to shipped product with evidence, not promise slides.",
            "Known limits declared honestly in your presentation; professional maturity knowing what was not built, why, and when it might be.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حزمة دليل لمراجعة مشروع ختامي:\n# - README: product, user, scope, install, architecture decisions\n# - docs/attack-surface.md + docs/perf.md (measured, method)\n# - CI: tests + matrix release draft, all green\n# - Signed installers tested on clean machine (upgrade + data)\n# - Demo: stranger flow from download to core value in minutes",
          expectedOutput: "حزمة أدلة: README وdocs/attack-surface.md وdocs/perf.md\nوCI أخضر ومثبّتات موقّعة مختبرة على جهاز نظيف",
          explanation: {
            ar: "حزمة أدلة كاملة لمراجعة ختامية؛ ادعاءات مثبتة بفحص لا انطباعات عرض.",
            en: "A complete evidence bundle for final review; claims proven by inspection, not presentation impressions.",
          },
        },
        table: {
          title: {
            ar: "سلّم التقييم المشروع الختامي 100 نقطة",
            en: "Capstone project rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل نجاح", "فشل شائع"],
            en: ["Item", "Points", "Success evidence", "Common failure"],
          },
          rows: [
            {
              cellsAr: [
                "منتج وقيمة ونطاق",
                "10",
                "وثيقة منتج ومعايير قبول محققة",
                "ميزات بلا مستخدم محدد",
              ],
              cellsEn: [
                "Product, value, scope",
                "10",
                "Product document and met acceptance criteria",
                "Features with no specific user",
              ],
            },
            {
              cellsAr: [
                "معمارية وأوامر وحالة",
                "15",
                "أوامر ضيقة وحالة آمنة موثقة القرارات",
                "أوامر واسعة ومنطق مخلوط بواجهة",
              ],
              cellsEn: [
                "Architecture, commands, state",
                "15",
                "Narrow commands, safe state, documented decisions",
                "Broad commands, logic mixed into UI",
              ],
            },
            {
              cellsAr: [
                "أمان وصلاحيات مدققة",
                "15",
                "وثيقة سطح هجوم وأسوأ أثر محصور",
                "صلاحيات واسعة بلا مبرر",
              ],
              cellsEn: [
                "Audited security and permissions",
                "15",
                "Attack-surface document, confined worst impact",
                "Broad unjustified permissions",
              ],
            },
            {
              cellsAr: [
                "بيانات دائمة واسترداد وتصدير",
                "10",
                "حفظ ذري/ترحيلات وترقية ببيانات باقية",
                "فقدان عند انهيار أو ترقية",
              ],
              cellsEn: [
                "Durable data, recovery, export",
                "10",
                "Atomic saving/migrations, upgrade with surviving data",
                "Loss on crash or upgrade",
              ],
            },
            {
              cellsAr: [
                "واجهة وتجربة منصات",
                "10",
                "حالات صادقة وتجاوب منصات مستهدفة",
                "واجهة مصغرة أو أخطاء مخفية",
              ],
              cellsEn: [
                "UI and platform experience",
                "10",
                "Honest states, target-platform responsiveness",
                "Shrunk UI or hidden errors",
              ],
            },
            {
              cellsAr: [
                "تغليف وتوقيع وتوزيع",
                "15",
                "مثبّتات موقعة مختبرة كغريب نظيف",
                "مثبّت غير موقّع أو غير مختبر",
              ],
              cellsEn: [
                "Bundling, signing, distribution",
                "15",
                "Signed installers stranger-tested clean",
                "Unsigned or untested installer",
              ],
            },
            {
              cellsAr: [
                "تحديثات آمنة أو متجر",
                "10",
                "محدّث موقّع مثبت أو نشر متجر بخطة",
                "لا طريق تحديث آمن",
              ],
              cellsEn: [
                "Safe updates or store",
                "10",
                "Proven signed updater or store publishing plan",
                "No safe update path",
              ],
            },
            {
              cellsAr: [
                "اختبارات وبوابة `CI` وأداء مقاس",
                "10",
                "هرم اختبار أخضر وقياسات بمنهج",
                "اختبارات زينة وأرقام تسويق",
              ],
              cellsEn: [
                "Tests, CI gate, measured performance",
                "10",
                "Green test pyramid and method measurements",
                "Decorative tests and marketing numbers",
              ],
            },
            {
              cellsAr: [
                "توثيق وعرض وحدود معروفة",
                "5",
                "`README` وعرض مشكلة لقيمة مشحونة",
                "ادعاءات بلا أدلة قابلة فحص",
              ],
              cellsEn: [
                "Documentation, presentation, known limits",
                "5",
                "README and problem-to-shipped-value presentation",
                "Claims without inspectable evidence",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عرض من مشكلة مستخدم لا من تقنية",
            en: "Tip: present from user problem, not technology",
          },
          body: {
            ar: "ابدأ بمستخدم ومشكلة وقيمة مشحونة، ثم معمارية خدمتّها؛ تقنية بلا قيمة مستخدم استعراض لا منتج.",
            en: "Start with user, problem, and shipped value, then architecture serving it; technology without user value is showmanship, not product.",
          },
        },
      },
      {
        title: {
          ar: "شهادة وخطوة تالية مهنية",
          en: "Certificate and professional next step",
        },
        paragraphs: {
          ar: [
            "اجتياز بوابات وحدات 60% وسلّم التقييم ختامي بمستوى محترف يمنح شهادة إتمام كورس `Tauri` في المنصة، وملف أعمالك الحقيقي منتج مشحون بوثائقه وأدلته. خطوة تالية طبيعية: مستخدمون حقيقيون وملاحظاتهم، إصدار إصلاح وتحسين بإيقاع منضبط، ثم تعمق اختياري في منصة أو مجال منتجك.",
            "شهادة بلا منتج مشحون ورقة؛ منتج مشحون بلا شهادة مهارة مثبتة. اجمعهما بعمل حقيقي موثق الأدلة.",
          ],
          en: [
            "Passing 60% unit gates and the capstone rubric at professional level grants the Tauri course completion certificate on the platform, and your real portfolio is a shipped product with its documents and evidence. A natural next step: real users and their feedback, a fix-and-improve release rhythm with discipline, then optional depth in your product's platform or domain.",
            "A certificate without a shipped product is paper; a shipped product without a certificate is proven skill. Combine both with real evidence-documented work.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Completion path:\n- Unit gates: 60%+ in each unit's quizzes (platform-enforced)\n- Capstone rubric: 100 points, evidence per item, professional level\n- Certificate: Tauri course completion on Sanad Academy\n- Portfolio: shipped product + docs + measurements + CI history",
          expectedOutput: "إتمام كل وحدة ≥60% + مشروع ختامي بسلّم 100 نقطة\n← شهادة إتمام Tauri وملف أعمال بمنتج مشحون وقياسات وCI",
          explanation: {
            ar: "بوابات وسلّم التقييم وشهادة وملف أعمال؛ إتمام مثبت بمنتج مشحون لا بحضور دروس.",
            en: "Gates, rubric, certificate, and portfolio; completion proven by a shipped product, not lesson attendance.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: منتج ضخم غير مشحون لا ينجح ختاميًا",
            en: "Warning: a huge unshipped product does not pass the capstone",
          },
          body: {
            ar: "نطاق صغير مشحون موقّع مختبر يتفوق سلّم التقييم على طموح واسع بلا مثبّت يصل غريبًا. اشحن صغيرًا كاملًا ثم وسّع بإصدارات.",
            en: "Small shipped signed tested scope beats, on the rubric, broad ambition with no installer reaching a stranger. Ship small and complete, then widen by releases.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: نطاق يتضخم حتى لا يُشحن أبدًا",
          en: "Trap: scope bloating until nothing ships",
        },
        body: {
          ar: "ميزات مغرية بلا حدود معلنة تقتل إصدارًا أول. وثيقة منتج وحدود صريحة ومعايير قبول تحمي شحنًا حقيقيًا.",
          en: "Tempting features without declared boundaries kill a first release. A product document, explicit boundaries, and acceptance criteria protect real shipping.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: شحن بصلاحيات واسعة لسرعة إنجاز",
          en: "Security trap: shipping with broad permissions for speed",
        },
        body: {
          ar: "سلّم التقييم أمان يفشل مشروعًا واسع السطح مهما اكتملت ميزاته. أقل امتياز مدقق شرط شحن لا تحسين لاحق.",
          en: "The security rubric fails a broad-surface project however complete its features. Audited least privilege is a shipping condition, not later polish.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: ادعاءات عرض بلا أدلة قابلة فحص",
          en: "Trap: presentation claims without inspectable evidence",
        },
        body: {
          ar: "أرقام ووعود بلا وثائق وقياسات واختبارات تعمل لا تنجح سلّم تقييم. كل بند بدليل يفحصه مراجع غريب.",
          en: "Numbers and promises without documents, measurements, and working tests do not pass a rubric. Every item with evidence a stranger reviewer inspects.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وثيقة منتج ومعايير قبول قبل أي كود ختامي",
          en: "Exercise 1: product document and acceptance criteria before any capstone code",
        },
        prompt: {
          ar: "اكتب وثيقة منتج صفحة واحدة: مستخدم وقيمة ونطاق أول وما لن يُبنى ومنصات ومعايير قبول قابلة تحقق، وراجعها بصدق نطاق يُشحن.",
          en: "Write a one-page product document: user, value, first scope, what will not be built, platforms, and verifiable acceptance criteria, reviewing it for honest shippable scope.",
        },
        requirements: {
          ar: [
            "مستخدم محدد وقيمة بجملة واحدة واضحة.",
            "حدود نطاق صريحة بما لن يُبنى في إصدار أول.",
            "معايير قبول قابلة فحص غريب لا انطباعات.",
          ],
          en: [
            "A specific user and value in one clear sentence.",
            "Explicit scope boundaries of what will not be built in release one.",
            "Acceptance criteria a stranger can verify, not impressions.",
          ],
        },
        hint: {
          ar: "إن لم تستطع شرح قيمة منتجك بجملة لمستخدم مسمى، فالنطاق لم ينضج بعد.",
          en: "If you cannot explain your product's value in one sentence to a named user, scope is not mature yet.",
        },
        solution: {
          language: "text",
          code: "Product / User / Value / V1 scope / NOT in v1 /\nPlatforms + distribution / Acceptance criteria (verifiable) /\nAttack-surface start / Signing+update/store plan + cost",
          explanation: {
            ar: "وثيقة صفحة تحكم مشروعًا كاملًا؛ قرارات لاحقة تُحكم بمعيار قيمة معلن.",
            en: "A one-page document governing a whole project; later decisions judged by a declared value criterion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقييم ذاتي بسلّم التقييم 100 بأدلة لكل بند",
          en: "Exercise 2: self-assessment by the 100-point rubric with evidence per item",
        },
        prompt: {
          ar: "قيّم مشروعك بندًا بندًا بسلّم التقييم الدرس، واربط كل نقطة مدعاة بدليل قابل فحص، ووثّق فجوات وخطة إغلاقها قبل ادعاء إتمام.",
          en: "Assess your project item by item with the lesson rubric, tie every claimed point to inspectable evidence, and document gaps with a closing plan before claiming completion.",
        },
        requirements: {
          ar: [
            "نقاط كل بند بدليل رابط أو وثيقة أو قياس أو اختبار.",
            "فجوات صريحة بلا تجميل وخطة إغلاق مرتبة.",
            "حكم إتمام أو عدمه بصدق سلّم التقييم لا حماس.",
          ],
          en: [
            "Every item's points with link, document, measurement, or test evidence.",
            "Explicit gaps without cosmeticizing and an ordered closing plan.",
            "A completion verdict by rubric honesty, not enthusiasm.",
          ],
        },
        hint: {
          ar: "راجع كغريب متشكك: ادعاء بلا دليل صفر نقاط حتى يثبت.",
          en: "Review as a skeptical stranger: a claim without evidence is zero points until proven.",
        },
        solution: {
          language: "text",
          code: "Product 9/10 (doc+ criteria) | Architecture 13/15 (commands/state)\nSecurity 14/15 (attack-surface doc) | Data 9/10 (atomic+upgrade test)\nUI 8/10 | Bundling/signing 13/15 | Updates 8/10 | Tests/perf 9/10\nDocs 5/5 => Total 88/100, gaps listed with closing plan.",
          explanation: {
            ar: "تقييم بأدلة وفجوات معلنة؛ شهادة تستحق بعمل مثبت لا ادعاء إتمام.",
            en: "Evidence-based assessment with declared gaps; a certificate earned by proven work, not completion claims.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منتج صغير حقيقي مشحون يتفوق طموحًا واسعًا غير مكتمل في سلّم التقييم وملف أعمال.",
      "معمارية كاملة بأوامر ضيقة وصلاحيات مدققة وبيانات دائمة وواجهة صادقة.",
      "شحن موقّع مختبر كغريب بتحديث آمن أو متجر هو ذروة الكورس الحقيقية.",
      "سلّم التقييم 100 نقطة بأدلة قابلة فحص لكل بند، وبوابات وحدات 60% قبل شهادة.",
      "شهادة إتمام وملف أعمال منتج مشحون بداية ممارسة مهنية لا نهايتها.",
    ],
    takeawaysEn: [
      "A small real shipped product beats broad unfinished ambition on rubric and portfolio.",
      "Complete architecture with narrow commands, audited permissions, durable data, and honest UI.",
      "Signed stranger-tested shipping with safe updates or store is the course's real summit.",
      "A 100-point rubric with inspectable evidence per item, and 60% unit gates before the certificate.",
      "Completion certificate and shipped-product portfolio are a professional practice beginning, not its end.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع يثبت مهارات كورس كاملة بمنتج مشحون قابل تقييم بسلّم التقييم صريح.",
          en: "A comprehensive final project proving complete course skills with a shipped product assessable by explicit rubric.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم التقييم: معايير تقييم موزعة نقاطًا بأدلة نجاح وفشل شائع لكل بند.",
          en: "Assessment criteria distributing points with success evidence and common failure per item.",
        },
      },
      {
        term: "Certificate",
        definition: {
          ar: "شهادة إتمام منصة عند اجتياز بوابات وحدات وسلّم التقييم ختامي بمستوى محترف.",
          en: "Platform completion certificate on passing unit gates and capstone rubric at professional level.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "ملف أعمال بأدلة منتج مشحون ووثائق وقياسات واختبارات تثبت مهارة حقيقية.",
          en: "A portfolio with shipped-product evidence, documents, measurements, and tests proving real skill.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// tauri-capstone-project-demo.rs — نواة المنتج الختامي
// التشغيل: rustc demo.rs -o demo && ./demo
struct App {
    notes: Vec<String>,
    theme: String,
}
impl App {
    fn new() -> Self {
        App { notes: vec![], theme: "dark".into() }
    }
    fn add_note(&mut self, title: &str) -> Result<usize, String> {
        if title.trim().is_empty() {
            return Err("title is required".into());
        }
        self.notes.push(title.trim().to_string());
        Ok(self.notes.len())
    }
}

fn main() {
    let mut app = App::new();
    println!("notes after add: {:?}", app.add_note("first note"));
    println!("theme: {}", app.theme);
    println!("empty title: {:?}", app.add_note("  "));
}
// المخرج المتوقع:
// notes after add: Ok(1)
// theme: dark
// empty title: Err("title is required")`,
    quiz: [
      {
        questionAr:
          "منتج ختامي ضخم الميزات بلا مثبّت موقّع يصل مستخدمًا غريبًا. ما حكم سلّم التقييم؟",
        questionEn:
          "A capstone product huge in features with no signed installer reaching a stranger user. What is the rubric verdict?",
        optionsAr: [
          "غير مكتمل شحنًا؛ نطاق صغير مشحون موقّع مختبر يتفوقه تقييمًا وملف أعمال",
          "ممتاز لطموح ميزاته وحده",
          "ينجح إن كان كوده طويلًا",
          "يُقيَّم بنية الشحن مستقبلًا",
        ],
        optionsEn: [
          "Incomplete in shipping; small shipped signed tested scope beats it in assessment and portfolio",
          "Excellent for feature ambition alone",
          "Passes if its code is long",
          "Assessed by future shipping intention",
        ],
        answer: 0,
        explanationAr: "ذروة الكورس شحن حقيقي؛ طموح بلا مثبّت وعد لا منتج.",
        explanationEn:
          "The course summit is real shipping; ambition without an installer is a promise, not a product.",
      },
      {
        questionAr:
          "بند أمان سلّم التقييم بصلاحيات واسعة ووثيقة سطح هجوم غائبة. ما النتيجة؟",
        questionEn:
          "A rubric security item with broad permissions and no attack-surface document. What is the result?",
        optionsAr: [
          "نجاح لأن ميزات تعمل",
          "فشل بند أمان مهما اكتملت ميزات؛ أقل امتياز مدقق شرط شحن",
          "نقاط كاملة لسرعة إنجاز",
          "يُعوَّض بجمال واجهة",
        ],
        optionsEn: [
          "Success because features work",
          "Security item failure however complete the features; audited least privilege is a shipping condition",
          "Full points for delivery speed",
          "Compensated by UI beauty",
        ],
        answer: 1,
        explanationAr: "أمان مدقق جزء منتج محترف لا طبقة اختيارية بعد ميزات.",
        explanationEn:
          "Audited security is part of a professional product, not an optional layer after features.",
      },
      {
        questionAr:
          "ادعاء أداء ممتاز في عرض ختامي بلا قياس منهج أو أرقام قبل/بعد. ما قيمته وفق سلّم التقييم؟",
        questionEn:
          "An excellent-performance claim in a final presentation without method measurement or before/after numbers. Its rubric value?",
        optionsAr: [
          "نقاط كاملة لثقة عرض",
          "نصف نقاط لحسن نية",
          "صفر حتى يثبت بدليل قياس قابل فحص؛ ادعاء بلا دليل لا نقاط له",
          "يُقبل إن بدا التطبيق سريعًا",
        ],
        optionsEn: [
          "Full points for presentation confidence",
          "Half points for good intention",
          "Zero until proven with inspectable measurement evidence; a claim without evidence earns no points",
          "Accepted if the app looks fast",
        ],
        answer: 2,
        explanationAr: "سلّم التقييم أدلة لا انطباعات؛ قياس منهج وحده يثبت أداء.",
        explanationEn:
          "The rubric is evidence, not impressions; method measurement alone proves performance.",
      },
      {
        questionAr:
          "اجتزت بوابات وحدات وسلّم التقييم ختامي بمنتج مشحون موثق. ما الخطوة المهنية التالية؟",
        questionEn:
          "You passed unit gates and capstone rubric with a documented shipped product. What is the next professional step?",
        optionsAr: [
          "إيقاف منتج عند شهادة",
          "حذف وثائق واختبارات لبداية جديدة",
          "ادعاء خبرة منصات لم تشحنها",
          "شهادة إتمام وملف أعمال، ثم مستخدمون حقيقيون وإصدارات إصلاح وتحسين منضبطة",
        ],
        optionsEn: [
          "Stop the product at the certificate",
          "Delete documents and tests for a fresh start",
          "Claim expertise in platforms you never shipped",
          "Completion certificate and portfolio, then real users and disciplined fix-and-improve releases",
        ],
        answer: 3,
        explanationAr:
          "شهادة بداية ممارسة؛ منتج حي بمستخدمين وإيقاع إصدار يبني خبرة حقيقية.",
        explanationEn:
          "The certificate begins practice; a living product with users and release rhythm builds real expertise.",
      },
    ],
  },
];
