import type { CourseLesson } from "@/data/course-types";

export const reactNativeUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "react-native-store-release",
    titleAr:
      "إصدار المتاجر في `React Native`: تقديم `App Store` و`Google Play` وطرح مرحلي ومراقبة أعطال حية",
    titleEn:
      "Store release in React Native: App Store and Google Play submission, staged rollout, and live crash monitoring",
    summaryAr:
      "لحظة الحقيقة في حياة أي تطبيق هي اجتياز مراجعة المتجر والوصول لمستخدمين حقيقيين دون مفاجآت. يبني هذا الدرس مسار إصدار كاملًا للمتجرين: حسابات مطور ورسومها ومتطلباتها بصدق، وتوقيع وبناءات إنتاج من خط `EAS`، وقوائم متجر صادقة بلقطات من التطبيق الفعلي ووصف لا يعد بما لا يوجد، وتصنيفات عمرية وملصقات خصوصية `App Privacy` وقسم `Data Safety` مطابقة للسلوك، وإرشادات مراجعة شائعة الرفض من حساب تجريبي للمراجع إلى وظائف مكتملة وروابط عاملة، وطرح مرحلي في `Google Play` وإصدار مرحلي في `App Store` يحدان نطاق أي عطل، ومراقبة أعطال وأداء حية بـ`Sentry` أو ما يعادلها مع خرائط مصدر وتنبيهات، وانضباط ترقيم إصدارات وملاحظات إصدار صادقة. الإصدار الناجح ممل متوقع موثق، لأن كل مفاجأة فيه ثمنها مستخدمون. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "The moment of truth in any app's life is passing store review and reaching real users without surprises. This lesson builds a complete release path for both stores: developer accounts with their fees and requirements honestly, signing and production builds from the EAS pipeline, honest store listings with screenshots from the actual app and descriptions promising nothing absent, age ratings and App Privacy labels and Data Safety sections matching behavior, common review-guideline rejection causes from reviewer demo accounts to complete functionality and working links, staged rollout on Google Play and phased release on the App Store limiting any failure's blast radius, live crash and performance monitoring with Sentry or equivalent including source maps and alerts, and version-numbering discipline with honest release notes. A successful release is boring, predictable, and documented, because every surprise in it costs users.",
    duration: "130 دقيقة",
    source: "https://developer.apple.com/app-store/review/guidelines/",
    prerequisitesAr: [
      "إتمام الوحدة الأولى من هذه الدورة: تطبيق مكتمل الشاشات والتنقل جاهز لعرض مراجع.",
      "إتمام الوحدة الثانية: مصادقة وبيانات حقيقية، لأن حساب المراجع التجريبي وتصريحات البيانات يبنيان عليها.",
      "درسا الأذونات و`EAS` في هذه الوحدة: تصريحات خصوصية وملفات بناء إنتاج أساس التقديم.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course completed: an app with complete screens and navigation ready for reviewer inspection.",
      "Unit 2 completed: real authentication and data, because reviewer demo accounts and data declarations build on them.",
      "This unit's permissions and EAS lessons: privacy declarations and production build profiles underpin submission.",
    ],
    objectivesAr: [
      "تجهيز حسابي مطور وبناءي إنتاج موقعين ومسار تقديم كامل للمتجرين دون مفاجآت رسوم أو هوية.",
      "كتابة قائمة متجر صادقة وتصنيف عمري وملصقات خصوصية و`Data Safety` مطابقة للسلوك الفعلي.",
      "تجنب أسباب رفض مراجعة شائعة: حساب تجريبي، وظائف مكتملة، روابط عاملة، وصف دقيق.",
      "تنفيذ طرح مرحلي ومراقبة أعطال حية بتنبيهات وخرائط مصدر وقرار إيقاف أو توسع رقمي.",
      "انضباط ترقيم إصدارات وملاحظات إصدار ووثيقة إصدار تربط بناءً بشيفرة وبيئة وتصريحات.",
    ],
    objectivesEn: [
      "Prepare both developer accounts, signed production builds, and a complete submission path for both stores without fee or identity surprises.",
      "Write an honest store listing, age rating, privacy labels, and Data Safety matching actual behavior.",
      "Avoid common review rejection causes: demo account, complete functionality, working links, accurate description.",
      "Execute staged rollout and live crash monitoring with alerts, source maps, and numeric halt-or-expand decisions.",
      "Maintain version-numbering discipline, release notes, and a release document binding build to code, environment, and declarations.",
    ],
    explanationAr: [
      "بوابة المتجر تبدأ قبل أي بناء: **حساب مطور** `Apple` برسوم سنوية وتحقق هوية واتفاقيات وبيانات ضريبية وبنكية إن بعت شيئًا، وحساب `Google Play` برسوم تسجيل لمرة واحدة وتحقق هوية ومتطلبات اختبار مغلق للحسابات الشخصية الجديدة قبل إنتاج عام. خطط لهذه المتطلبات مبكرًا بأسابيع لا ليلة الإصدار، لأن تحقق هوية أو اختبارًا مغلقًا بمختبرين حقيقيين فترة معلنة لا يُختصر بضغط. وملكية الحسابات باسم كيانك أو شخصك بوعي قانوني وضريبي، وصلاحيات فريق بأدوار مقيدة ومصادقة ثنائية، لأن حساب متجر مخترق أو مملوك لموظف غادر أزمة وجودية لتطبيق منشور.",
      "قائمة المتجر وعد علني يفحصه مراجع ومستخدم: اسم ووصف ولقطات وفيديو اختياري من **التطبيق الفعلي** لا تصاميم خيالية، وكلمات مفتاحية صادقة بلا حشو علامات منافسين، وتصنيف عمري يطابق محتوى فعليًا، وروابط سياسة خصوصية ودعم عاملة ومحدثة. **ملصقات الخصوصية** في `App Store` وقسم `Data Safety` في `Google Play` تصريح قانوني عن بيانات تجمعها وتشاركها أنت ومكتباتك، ومطابقتها لبناء الإصدار بندًا بندًا عمل درس الأذونات الذي لا يتكرر اختصاره هنا. وصف يعد بميزة غير موجودة أو لقطة لشاشة لم تبنَ سبب رفض وخيانة ثقة، وقائمة صادقة دقيقة تبيع أقل اليوم وتصمد أطول.",
      "إرشادات المراجعة ليست ألغازًا بل قائمة أسباب رفض متكررة يمكن تجنبها منهجيًا: تطبيق ينهار أو وظيفة ناقصة أو روابط ميتة، وتسجيل دخول بلا **حساب تجريبي** يعمل للمراجع مع بيانات ممتلئة تشرح القيمة، وطلب أذونات أو بيانات بلا مبرر ظاهر، ودفع خارج منظومة المتجر لسلع رقمية حيث يُلزم، ومحتوى مستخدم بلا إبلاغ وحظر وإشراف، ووصف لا يطابق سلوكًا. ملاحظات مراجع واضحة تشرح حسابًا تجريبيًا وخطوات ميزات خاصة وأذونات ومبرراتها تختصر دورات رفض واستفسار. وإن رُفضت فاقرأ السبب بدقة ورد باحترام وإصلاح حقيقي أو شرح موثق، ولا تعيد تقديم الخلل نفسه أملًا بمراجع مختلف؛ سجل المراجعة يتذكر.",
      "القبول بداية الإصدار لا نهايته. **طرح مرحلي** في `Google Play` بنسب متدرجة و**إصدار مرحلي** في `App Store` على أيام يحدان نطاق عطل مفاجئ لشريحة صغيرة تستطيع إيقافها، مع مراقبة أعطال حية بـ`Sentry` أو معادل: تقارير أعطال بخرائط مصدر تربط انهيارًا بسطر شيفرة، ومعدل خلو من أعطال (`Crash-Free Rate`) بمحفزات إيقاف رقمية معلنة، وتنبيهات تصل مناوبًا حقيقيًا لا بريدًا مهملًا. ترقيم إصدار دلالي وملاحظات صادقة تشرح تغيرًا فعليًا، ووثيقة إصدار تربط بناءً بشيفرة موسومة وبيئة وتصريحات ونتائج طرح، تجعل كل إصدار قابلًا للتدقيق والإصلاح. تطبيق بلا مراقبة أعطال أعمى عن مستخدميه المنكسرين، وأول شكوى علنية ليست نظام مراقبة.",
    ],
    explanationEn: [
      "The store gate begins before any build: an Apple developer account with annual fees, identity verification, agreements, and tax and banking details if you sell anything, and a Google Play account with one-time registration fee, identity verification, and closed-testing requirements for new personal accounts before public production. Plan these requirements weeks early, not release night, because identity verification or closed testing with real testers for a declared period does not compress under pressure. Account ownership in your entity's or person's name with legal and tax awareness, and team permissions with restricted roles and two-factor authentication, because a compromised store account or one owned by a departed employee is an existential crisis for a published app.",
      "A store listing is a public promise a reviewer and user inspect: name, description, screenshots, and optional video from the **actual app**, not imaginary designs, honest keywords without stuffing competitor brands, an age rating matching actual content, and working updated privacy-policy and support links. **Privacy labels** in the App Store and the Data Safety section in Google Play are a legal declaration of data you and your libraries collect and share, and matching them to the release build item by item is the permissions lesson's work not to be shortcut here. A description promising an absent feature or a screenshot of an unbuilt screen is a rejection cause and trust betrayal, and an honest accurate listing sells less today and endures longer.",
      "Review guidelines are not riddles but a list of repeated rejection causes avoidable methodically: a crashing app, incomplete function, or dead links; sign-in without a working **demo account** for the reviewer with populated data explaining value; requesting permissions or data without apparent justification; payment outside the store system for digital goods where required; user content without reporting, blocking, and moderation; and description not matching behavior. Clear reviewer notes explaining demo account, special-feature steps, permissions, and their justifications shorten rejection and inquiry cycles. If rejected, read the reason precisely and respond with respect and real repair or documented explanation, never resubmitting the same flaw hoping for a different reviewer; review history remembers.",
      "Approval is the release's beginning, not its end. **Staged rollout** on Google Play by graduated percentages and **phased release** on the App Store over days limit a sudden failure's radius to a small segment you can halt, with live crash monitoring via Sentry or equivalent: crash reports with source maps binding a crash to a code line, crash-free rate with declared numeric halt triggers, and alerts reaching a real on-call person, not a neglected inbox. Semantic version numbering and honest notes explaining actual change, and a release document binding build to tagged code, environment, declarations, and rollout results, make every release auditable and repairable. An app without crash monitoring is blind to its broken users, and the first public complaint is not a monitoring system.",
    ],
    sections: [
      {
        title: {
          ar: "قائمة متجر وتصريحات صادقة: وعد يطابق بناءً",
          en: "Honest store listing and declarations: a promise matching a build",
        },
        paragraphs: {
          ar: [
            "ابنِ قائمة المتجر من التطبيق الفعلي حرفيًا: لقطات من بناء إنتاجي على أجهزة حقيقية أو محاكاة بأبعاد صحيحة تظهر شاشات موجودة ببيانات واقعية، ووصف يبدأ بقيمة واضحة ثم ميزات موجودة فعلًا، وكلمات مفتاحية يبحث بها مستخدمك لا أسماء منافسين، وتصنيف عمري إجاباته صادقة عن محتوى وميزات اجتماعية وشراء. روابط خصوصية ودعم تفتح صفحات حقيقية محدثة بلغة جمهورك، لأن رابطًا ميتًا سبب رفض تافه يكلف أيامًا. راجع القائمة بعين مراجع لا يعرفك: هل يفهم في دقيقة ماذا يفعل التطبيق، ولمن، ولماذا يطلب أذوناته وبياناته؟ غموض هنا يتحول استفسار مراجعة أو رفضًا.",
            "طابق تصريحات الخصوصية ببناء الإصدار لا بنيتك: جرد أذونات وبيانات ومكتبات من درس الأذونات يتحول بنود `App Privacy` و`Data Safety`، نوع بيان وغرض وربط هوية ومشاركة طرف ثالث وحذف عند الطلب. إن جمعت تحليلات معرفات فصرّح، وإن لم تجمع شيئًا فقلها بثقة بعد تحقق من مكتباتك. سياسة خصوصية منشورة تشرح بلغة بشرية ماذا تجمع ولماذا وكيف يحذف مستخدم بياناته ويتواصل، ومسار حذف حساب داخل التطبيق حيث يُلزم، لأن حسابًا يُنشأ داخل تطبيق يجب أن يُحذف من داخله لا بمراسلة غامضة. الصدق الموثق هنا حماية قانونية وثقة مستخدم في آن.",
          ],
          en: [
            "Build the store listing from the actual app literally: screenshots from a production build on real devices or correctly-sized simulation showing existing screens with realistic data, a description starting with clear value then actually-existing features, keywords your user searches rather than competitor names, and an age rating whose answers honestly cover content, social features, and purchases. Privacy and support links opening real updated pages in your audience's language, because a dead link is a trivial rejection cause costing days. Review the listing with eyes of a reviewer who does not know you: do they understand in a minute what the app does, for whom, and why it requests its permissions and data? Ambiguity here becomes a review inquiry or rejection.",
            "Match privacy declarations to the release build, not your intent: the permissions, data, and libraries inventory from the permissions lesson becomes App Privacy and Data Safety items—data type, purpose, identity linkage, third-party sharing, and deletion on request. If analytics collect identifiers, declare it; if you collect nothing, say so confidently after verifying your libraries. A published privacy policy explaining in human language what you collect, why, and how a user deletes data and contacts you, and an in-app account-deletion path where required, because an account created inside an app must be deletable from inside it, not by obscure correspondence. Documented honesty here is legal protection and user trust at once.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// docs/store-listing-checklist.ts — signed before submission.
export const listingChecklist = {
  screenshotsFromActualBuild: false,
  descriptionOnlyExistingFeatures: false,
  keywordsHonestNoCompetitorBrands: false,
  ageRatingAnswersTruthful: false,
  privacyPolicyLinkLive: false,
  supportLinkLive: false,
  appPrivacyMatchesBuildInventory: false,
  dataSafetyMatchesBuildInventory: false,
  accountDeletionInApp: false,
  demoAccountWorksWithPopulatedData: false,
  reviewerNotesExplainPermissions: false,
} as const;

export function listingProblems(
  checklist: Record<keyof typeof listingChecklist, boolean>,
): string[] {
  return Object.entries(checklist)
    .filter(([, done]) => !done)
    .map(([item]) => item);
}

// Rule: submission runs only when listingProblems is empty.
// A dead privacy link or fantasy screenshot is a rejection
// you scheduled yourself; the checklist unschedules it.`,
          explanation: {
            ar: "قائمة فحص قائمة متجر وتصريحات موقعة قبل تقديم، تمنع أسباب رفض تافهة كرابط ميت أو لقطة خيالية أو تصريح لا يطابق بناءً.",
            en: "A signed store-listing and declarations checklist before submission, preventing trivial rejection causes like dead links, fantasy screenshots, or declarations mismatching the build.",
          },
          expectedOutput:
            "Submission proceeds only with honest listing, live links, matching privacy declarations, working demo account, and reviewer notes complete.",
        },
        table: {
          title: {
            ar: "جدول قرار: عنصر قائمة وسبب رفضه الشائع",
            en: "Decision table: listing element and its common rejection cause",
          },
          headers: {
            ar: ["العنصر", "الصادق المطلوب", "سبب رفض شائع", "فحص قبل تقديم"],
            en: [
              "Element",
              "Required honesty",
              "Common rejection cause",
              "Pre-submission check",
            ],
          },
          rows: [
            {
              cellsAr: [
                "لقطات ووصف",
                "من بناء فعلي وميزات موجودة",
                "وعد بميزة غائبة أو شاشة خيالية",
                "مقارنة كل لقطة بشاشة حقيقية",
              ],
              cellsEn: [
                "Screenshots and description",
                "From actual build, existing features",
                "Promising absent feature or fantasy screen",
                "Compare each screenshot to a real screen",
              ],
            },
            {
              cellsAr: [
                "خصوصية وبيانات",
                "تصريح يطابق جرد بناء",
                "مكتبة تجمع غير مصرح بها",
                "مطابقة بند ببند من بيان إصدار",
              ],
              cellsEn: [
                "Privacy and data",
                "Declaration matching build inventory",
                "Undeclared collecting library",
                "Item-by-item match from release manifest",
              ],
            },
            {
              cellsAr: [
                "حساب مراجع",
                "تجريبي يعمل ببيانات ممتلئة",
                "دخول مستحيل أو حساب فارغ",
                "تجربة دخول المراجع بنفسك",
              ],
              cellsEn: [
                "Reviewer account",
                "Working demo with populated data",
                "Impossible sign-in or empty account",
                "Test reviewer sign-in yourself",
              ],
            },
            {
              cellsAr: [
                "روابط ودعم",
                "حية محدثة بلغة جمهور",
                "رابط خصوصية أو دعم ميت",
                "فتح كل رابط من جهاز نظيف",
              ],
              cellsEn: [
                "Links and support",
                "Live, updated, audience language",
                "Dead privacy or support link",
                "Open every link from a clean device",
              ],
            },
            {
              cellsAr: [
                "تصنيف عمري",
                "إجابات صادقة عن محتوى",
                "تصنيف أخف من محتوى فعلي",
                "مراجعة أسئلة تصنيف بصدق",
              ],
              cellsEn: [
                "Age rating",
                "Truthful content answers",
                "Rating lighter than actual content",
                "Review rating questions honestly",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حساب مراجع فارغ رفض مؤجل",
            en: "Warning: an empty reviewer account is a deferred rejection",
          },
          body: {
            ar: "مراجع يدخل حسابًا تجريبيًا فارغًا لا يرى قيمة ولا يستطيع فحص ميزات، فيرفض أو يستفسر دورة كاملة. املأ الحساب ببيانات واقعية تظهر كل ميزة جوهرية، واختبر دخوله بنفسك من بناء الإنتاج قبل تقديم.",
            en: "A reviewer entering an empty demo account sees no value and cannot inspect features, rejecting or inquiring a full cycle. Populate the account with realistic data showing every core feature, and test its sign-in yourself from the production build before submission.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة بلا مفاجآت: إرشادات تتحول بوابة فحص",
          en: "Review without surprises: guidelines turned into a checking gate",
        },
        paragraphs: {
          ar: [
            "حوّل إرشادات المراجعة قائمة فحص خاصة بتطبيقك قبل تقديم: وظائف مكتملة بلا أزرار ميتة أو شاشات «قريبًا» في مسارات جوهرية، ولا انهيار في مهام أساسية على أجهزة مدعومة، وحساب تجريبي وملاحظات مراجع، وأذونات مبررة بسياق ظاهر، ودفع سلع رقمية عبر منظومة متجر حيث يُلزم مع استعادة مشتريات، ومحتوى مستخدم بإبلاغ وحظر وإشراف وتصفية، وحذف حساب داخل تطبيق، وعدم تقليد علامة أو واجهة غيرك. كل بند يملكه شخص ويُفحص على بناء إنتاج لا نسخة تطوير، لأن مراجعًا يرى بناء الإنتاج وحده. اكتشاف بند ناقص داخليًا يكلف ساعة، واكتشافه برفض يكلف أيامًا وسمعة سجل.",
            "ملاحظات المراجع رسالة مهنية قصيرة: ماذا تغير في هذا الإصدار، وحساب تجريبي وخطوات وصول لميزات خلف دفع أو إذن أو موقع، ومبرر كل إذن حساس، وبيانات اختبار لأي تدفق خاص. لا تخفي ميزة ولا تطلب استثناء غامضًا؛ اشرح بصدق واختصر. وإن جاء رفض فتعامل منهجيًا: اقرأ بند الإرشاد المذكور، وأصلح جذريًا أو اشرح بتوثيق إن كان سوء فهم، وأعد تقديم برقم بناء جديد وملاحظة تشرح ما تغير. جدال عاطفي أو إعادة تقديم خلل نفسه يطيلان دورة ويضران سجل حسابك، بينما إصلاح موثق سريع يبني سجلًا يسهل إصدارات لاحقة.",
          ],
          en: [
            "Turn review guidelines into a checking list specific to your app before submission: complete functionality without dead buttons or 'coming soon' screens in core paths, no crashing in essential tasks on supported devices, demo account and reviewer notes, contextually justified permissions, digital-goods payment through the store system where required with purchase restoration, user content with reporting, blocking, moderation, and filtering, in-app account deletion, and no imitating another's brand or interface. Each item owned by a person and checked on the production build, not a development version, because a reviewer sees only the production build. Discovering a missing item internally costs an hour; discovering it by rejection costs days and record reputation.",
            "Reviewer notes are a short professional message: what changed in this release, demo account and steps reaching features behind payment, permission, or location, justification for each sensitive permission, and test data for any special flow. Hide no feature and request no vague exception; explain honestly and concisely. If rejection comes, handle methodically: read the cited guideline item, repair at the root or explain with documentation if misunderstanding, and resubmit with a new build number and a note explaining what changed. Emotional argument or resubmitting the same flaw lengthens the cycle and harms your account record, while fast documented repair builds a record easing later releases.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// docs/reviewer-notes.ts — template filled per submission.
export const reviewerNotesTemplate = [
  "What changed: [honest summary of this release]",
  "Demo account: [email] / [password] (populated data)",
  "Core flow to test: sign in -> open lesson -> complete quiz",
  "Permissions: camera scans lesson codes only, no photos",
  "  stored; approximate location suggests nearby groups,",
  "  manual city selection works without it.",
  "Purchases: [none / store IAP with restore button in",
  "  Settings > Subscription]",
  "Account deletion: Settings > Account > Delete account.",
  "User content: report + block on every post; moderation",
  "  queue reviewed daily.",
].join("\\n");

// Pre-submission gate (production build, real device):
// [ ] No dead buttons or coming-soon in core paths
// [ ] Demo sign-in tested by someone other than its creator
// [ ] Every permission justified in context and notes
// [ ] Privacy/support links live; declarations matched
// [ ] Crash-free smoke test: core tasks on oldest supported OS`,
          explanation: {
            ar: "قالب ملاحظات مراجع يشرح حسابًا وميزات وأذونات وحذفًا وإشرافًا، وبوابة فحص بناء إنتاج قبل تقديم تمنع رفضًا متوقعًا.",
            en: "A reviewer-notes template explaining account, features, permissions, deletion, and moderation, plus a production-build checking gate before submission preventing predictable rejection.",
          },
          expectedOutput:
            "Reviewer can sign in, reach every core feature, and understand each permission without an inquiry cycle.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر كباحث عن سبب رفض",
            en: "Tip: test as a rejection-cause hunter",
          },
          body: {
            ar: "قبل تقديم، امنح بناء الإنتاج لشخص لم يبنِ الميزة واطلب منه كسره: روابط ميتة، أزرار بلا فعل، دخول مستحيل، إذن غامض. كل عيب يجده داخليًا رفض متجر تجنبته بثمن ساعة فحص.",
            en: "Before submission, give the production build to someone who did not build the feature and ask them to break it: dead links, actionless buttons, impossible sign-in, obscure permission. Every flaw they find internally is a store rejection avoided for an hour of checking.",
          },
        },
      },
      {
        title: {
          ar: "طرح مرحلي ومراقبة أعطال: قبول بداية لا نهاية",
          en: "Staged rollout and crash monitoring: approval is a beginning, not an end",
        },
        paragraphs: {
          ar: [
            "بعد قبول، اطرح مرحليًا لا دفعة واحدة: نسبة صغيرة في `Google Play` تتوسع بمحفزات رقمية، وإصدار مرحلي على أيام في `App Store` تستطيع إيقافه، ومراقبة معدل خلو من أعطال ومؤشرات مهام جوهرية عند كل مرحلة. محفز إيقاف معلن مسبقًا، كتراجع خلو أعطال أكثر من نصف نقطة أو كسر مهمة جوهرية، يمنع نقاشًا مترددًا أثناء حادث. وإن أوقفت فأصلح بتحديث هوائي مشروع إن كان منطق `JavaScript` أو بناء جديد إن كان أصليًا، ثم أعد طرحًا مرحليًا من جديد لا قفزًا لنهاية. مستخدمون لم يصلهم إصدار معطوب بعد حماية تستحق صبر أيام.",
            "مراقبة أعطال بـ`Sentry` أو معادل تجهز قبل إصدار لا بعده: حزمة مراقبة ببيئة وإصدار موسومين، وخرائط مصدر مرفوعة تربط انهيارًا مضغوطًا بسطر شيفرة أصلي، وسياق مستخدم مجهول بلا بيانات حساسة، وتنبيهات بمعدل أعطال جديد تصل مناوبًا مسؤولًا، ولوحة تراجع عند كل مرحلة طرح. اختبر تقرير عطل تجريبيًا في بناء معاينة حتى تتأكد سلسلة كاملة من انهيار إلى تنبيه إلى سطر شيفرة، لأن مراقبة لم تُختبر قد تكون صامتة يوم تحتاجها. ووثيقة إصدار تربط بناءً وشيفرة وتصريحات ومراحل طرح ونتائج مراقبة تجعل كل إصدار درسًا للاحقه لا مغامرة منسية.",
          ],
          en: [
            "After approval, roll out staged, not all at once: a small Google Play percentage expanding by numeric triggers, and an App Store phased release over days you can pause, monitoring crash-free rate and core-task indicators at each stage. A pre-declared halt trigger, like crash-free regression over half a point or a broken core task, prevents hesitant debate during an incident. If you halt, repair by legitimate OTA if JavaScript logic or a new build if native, then restart staged rollout anew, never jumping to the end. Users not yet reached by a broken release are protection worth days of patience.",
            "Crash monitoring with Sentry or equivalent is equipped before release, not after: a monitoring package with tagged environment and release, uploaded source maps binding a minified crash to an original code line, anonymous user context without sensitive data, new-crash-rate alerts reaching a responsible on-call person, and a dashboard reviewed at each rollout stage. Test a trial crash report in a preview build until the full chain from crash to alert to code line is confirmed, because untested monitoring may be silent the day you need it. A release document binding build, code, declarations, rollout stages, and monitoring results makes each release a lesson for the next, not a forgotten adventure.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import * as Sentry from "@sentry/react-native";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  environment: process.env.APP_ENV ?? "production",
  // Release tag binds crashes to exact build + source maps
  // uploaded during the EAS production build.
  release: "sanad-academy@1.4.0+128",
  tracesSampleRate: 0.2,
  beforeSend(event) {
    // Never send sensitive user data in crash context.
    if (event.user) {
      delete event.user.email;
      delete event.user.ip_address;
    }
    return event;
  },
});

export default Sentry.wrap(function App() {
  return null; // real root component here
});

// Rollout gate (declared before release):
// stage 1: 5% Play / phased day 1, watch crash-free 24h
// halt trigger: crash-free drop > 0.5pt OR core task broken
// expand: 25% -> 50% -> 100% only while gate holds
// alert: new crash spike pages the named on-call person
// test: trial crash in preview build verified end to end`,
          explanation: {
            ar: "مراقبة أعطال موسومة بإصدار وبيئة مع تنقية بيانات حساسة وخرائط مصدر، وبوابة طرح مرحلي بمحفز إيقاف رقمي وتنبيه مناوب.",
            en: "Crash monitoring tagged by release and environment with sensitive-data scrubbing and source maps, plus a staged-rollout gate with numeric halt trigger and on-call alert.",
          },
          expectedOutput:
            "Crashes arrive with readable stack traces bound to the exact release; rollout halts automatically by declared numeric trigger.",
        },
        table: {
          title: {
            ar: "جدول قرار: مرحلة طرح ومحفز توسع أو إيقاف",
            en: "Decision table: rollout stage and expand-or-halt trigger",
          },
          headers: {
            ar: ["المرحلة", "النطاق", "مراقبة مطلوبة", "قرار"],
            en: ["Stage", "Scope", "Required monitoring", "Decision"],
          },
          rows: [
            {
              cellsAr: [
                "أولى",
                "5% أو يوم مرحلي أول",
                "خلو أعطال ومهام جوهرية 24 ساعة",
                "توسع إن ثبت المعدل",
              ],
              cellsEn: [
                "First",
                "5% or phased day one",
                "Crash-free and core tasks for 24h",
                "Expand if rate holds",
              ],
            },
            {
              cellsAr: [
                "وسطى",
                "25% ثم 50%",
                "أعطال جديدة وشكاوى دعم",
                "توسع مشروط بلا تراجع رقمي",
              ],
              cellsEn: [
                "Middle",
                "25% then 50%",
                "New crashes and support complaints",
                "Conditional expand without numeric regression",
              ],
            },
            {
              cellsAr: [
                "كاملة",
                "100%",
                "مراقبة أسبوع ولوحة إصدار",
                "إغلاق وثيقة إصدار بدروس",
              ],
              cellsEn: [
                "Full",
                "100%",
                "Week of monitoring, release dashboard",
                "Close release document with lessons",
              ],
            },
            {
              cellsAr: [
                "عطل",
                "أي مرحلة",
                "تراجع خلو أكثر من نصف نقطة",
                "إيقاف فوري وإصلاح وطرح جديد",
              ],
              cellsEn: [
                "Failure",
                "Any stage",
                "Crash-free drop over half a point",
                "Immediate halt, repair, fresh rollout",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ترقيم وملاحظات صادقة ذاكرة منتج",
            en: "Note: numbering and honest notes are product memory",
          },
          body: {
            ar: "رقم إصدار دلالي يشرح حجم تغير، وملاحظات تذكر إصلاحًا وميزة فعليين لا «تحسينات عامة» غامضة، ووثيقة تربط كل بناء بشيفرته وتصريحاته. بعد أشهر، هذه الذاكرة هي ما يجعل عطلًا قابلًا للتشخيص لا لغزًا أثريًا.",
            en: "A semantic version number explaining change size, notes naming actual fixes and features not vague 'general improvements', and a document binding each build to code and declarations. Months later, this memory is what makes a failure diagnosable, not an archaeological riddle.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تقديم بلا حساب مراجع يعمل",
          en: "Submitting without a working reviewer account",
        },
        body: {
          ar: "تطبيق خلف تسجيل دخول بلا حساب تجريبي ممتلئ يمنع مراجعًا من فحص أي ميزة، فيرفض أو يستفسر دورة كاملة. حساب يعمل وبيانات واقعية وملاحظات خطوات جزء من بناء الإصدار لا إضافة بعد رفض.",
          en: "An app behind sign-in without a populated demo account prevents a reviewer inspecting any feature, rejecting or inquiring a full cycle. A working account, realistic data, and step notes are part of the release build, not an addition after rejection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طرح كامل فوري بلا مراقبة أعطال",
          en: "Immediate full rollout without crash monitoring",
        },
        body: {
          ar: "إصدار لكل المستخدمين دفعة واحدة بلا `Sentry` أو معادل يجعل أول اكتشاف عطل شكوى علنية ونطاقه كاملًا. طرح مرحلي ومراقبة مختبرة ومحفز إيقاف رقمي يحولان حادثًا محتملًا إلى اكتشاف مبكر محدود.",
          en: "Releasing to all users at once without Sentry or equivalent makes first failure discovery a public complaint at full scope. Staged rollout, tested monitoring, and a numeric halt trigger turn a potential incident into early limited detection.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "بيانات حساسة في تقارير أعطال",
          en: "Sensitive data inside crash reports",
        },
        body: {
          ar: "سياق عطل يحمل بريدًا أو رموزًا أو محتوى مستخدم يحول أداة مراقبة إلى تسريب بيانات وخرق تصريح خصوصية. نقِّ سياقًا قبل إرسال، ووسم بيئة وإصدارًا فقط، وراجع عينات تقارير فعلية قبل إصدار عام.",
          en: "Crash context carrying email, tokens, or user content turns a monitoring tool into a data leak and privacy-declaration breach. Scrub context before sending, tag only environment and release, and review actual report samples before public release.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حزمة تقديم متجر كاملة وبوابة فحص",
          en: "Exercise 1: a complete store-submission package with checking gate",
        },
        prompt: {
          ar: "جهّز حزمة تقديم لتطبيقك أو مثال واقعي: قائمة صادقة بلقطات فعلية، وتصريحا خصوصية مطابقان لجرد بناء، وحساب مراجع ممتلئ، وملاحظات مراجع، وبوابة فحص موقعة يفحصها شخص غير منشئ الحزمة.",
          en: "Prepare a submission package for your app or a realistic example: honest listing with actual screenshots, both privacy declarations matching build inventory, a populated reviewer account, reviewer notes, and a signed checking gate inspected by someone other than its creator.",
        },
        requirements: {
          ar: [
            "كل لقطة ووصف يقابل شاشة وميزة موجودتين في بناء الإنتاج حرفيًا.",
            "تصريحا خصوصية مطابقان لجرد أذونات وبيانات ومكتبات بندًا بندًا.",
            "حساب مراجع مختبر دخوله من شخص آخر، وروابط خصوصية ودعم حية مؤكدة.",
          ],
          en: [
            "Every screenshot and description item corresponds literally to a screen and feature in the production build.",
            "Both privacy declarations match the permissions, data, and libraries inventory item by item.",
            "Reviewer account sign-in tested by another person, and privacy/support links confirmed live.",
          ],
        },
        hint: {
          ar: "اطلب من الفاحص الثاني أن يتصرف كمراجع غريب: دقيقة واحدة لفهم التطبيق من قائمته وحسابه التجريبي فقط.",
          en: "Ask the second checker to act as a stranger reviewer: one minute to understand the app from its listing and demo account only.",
        },
        solution: {
          language: "ts",
          code: `// docs/submission-package.ts — one package, two stores.
export const submissionPackage = {
  version: "1.4.0",
  buildNumber: 128,
  codeTag: "v1.4.0",
  listing: {
    screenshots: "production build, real devices, ar + en",
    description: "only features present in this build",
    keywords: "user search terms, no competitor brands",
    ageRating: "truthful content answers",
  },
  privacy: {
    appPrivacy: "matched to build inventory, item by item",
    dataSafety: "matched to build inventory, item by item",
    policyUrl: "live, updated, ar + en",
    accountDeletion: "in-app: Settings > Account > Delete",
  },
  reviewer: {
    demoAccount: "populated, sign-in tested by second person",
    notes: "changes, core flow, permission justifications",
  },
  gate: {
    checkedBy: "", // name, not the package creator
    problemsFound: [] as string[],
    signedOn: "",
  },
} as const;

// Rule: no submission while gate.problemsFound is non-empty
// or gate.checkedBy is the package creator.`,
          explanation: {
            ar: "حزمة تقديم واحدة تربط إصدارًا وقائمة وخصوصية ومراجعًا وبوابة فحص مستقلة، فلا يتسلل رفض متوقع إلى دورة مراجعة.",
            en: "One submission package binding version, listing, privacy, reviewer, and an independent checking gate, so no predictable rejection slips into a review cycle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة طرح مرحلي ومراقبة أعطال مختبرة",
          en: "Exercise 2: a staged-rollout and tested crash-monitoring plan",
        },
        prompt: {
          ar: "صمّم خطة طرح مرحلي لمتجرين بمحفزات توسع وإيقاف رقمية، وجهّز مراقبة أعطال بخرائط مصدر وتنقية بيانات حساسة، واختبر تقرير عطل تجريبيًا من بناء معاينة حتى تنبيه مناوب وسطر شيفرة مقروء.",
          en: "Design a staged-rollout plan for both stores with numeric expand and halt triggers, equip crash monitoring with source maps and sensitive-data scrubbing, and test a trial crash report from a preview build through on-call alert to a readable code line.",
        },
        requirements: {
          ar: [
            "مراحل ونسب وفترات مراقبة ومحفز إيقاف رقمي معلن قبل أي إصدار.",
            "مراقبة موسومة بإصدار وبيئة، وخرائط مصدر مرفوعة، وسياق منقّى من بيانات حساسة.",
            "عطل تجريبي مختبر فعليًا: تقرير يصل، وتنبيه يصل مناوبًا، وسطر شيفرة يُقرأ.",
          ],
          en: [
            "Stages, percentages, monitoring periods, and a numeric halt trigger declared before any release.",
            "Monitoring tagged by release and environment, source maps uploaded, context scrubbed of sensitive data.",
            "A trial crash actually tested: report arrives, alert reaches on-call, code line reads clearly.",
          ],
        },
        hint: {
          ar: "افحص عينة تقرير عطل حقيقية بعين خصوصية: أي بريد أو رمز أو محتوى مستخدم فيها يجب أن يختفي قبل إصدار عام.",
          en: "Inspect a real crash-report sample with privacy eyes: any email, token, or user content in it must vanish before public release.",
        },
        solution: {
          language: "ts",
          code: `// docs/rollout-plan.ts — declared before release, not
// negotiated during an incident.
export const rolloutPlan = {
  stages: [
    { scope: "5% Play / phased day 1", watchHours: 24 },
    { scope: "25%", watchHours: 24 },
    { scope: "50%", watchHours: 24 },
    { scope: "100%", watchHours: 24 * 7 },
  ],
  expandOnlyIf:
    "Crash-free rate within 0.5pt of previous release " +
    "and core tasks (login, lesson, payment) healthy.",
  haltTrigger:
    "Crash-free drop > 0.5pt OR any core task broken: " +
    "halt rollout immediately, repair, restart staging.",
  monitoring: {
    tool: "Sentry or equivalent, release + environment tagged",
    sourceMaps: "uploaded in production build, verified readable",
    scrubbing: "no email, tokens, or user content in context",
    alert: "new-crash spike pages named on-call person",
    rehearsal: "trial crash in preview verified end to end",
  },
  releaseDocument:
    "build, code tag, declarations, stage results, lessons",
} as const;`,
          explanation: {
            ar: "خطة طرح بمراحل ومحفزات رقمية ومراقبة مختبرة وتنقية خصوصية، معلنة قبل إصدار فلا تُفاوض أثناء حادث.",
            en: "A rollout plan with stages, numeric triggers, tested monitoring, and privacy scrubbing, declared before release so it is never negotiated during an incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حسابات متجر ورسوم وتحقق واختبار مغلق متطلبات تُخطط بأسابيع لا ليلة إصدار.",
      "قائمة وتصريحات خصوصية وعد صادق يطابق بناء إنتاج بندًا بندًا لا نية فريق.",
      "حساب مراجع ممتلئ وملاحظات واضحة وبوابة إرشادات تمنع أغلب رفض متوقع.",
      "طرح مرحلي ومراقبة أعطال مختبرة بمحفز إيقاف رقمي يحدان نطاق أي عطل مفاجئ.",
      "ترقيم وملاحظات ووثيقة إصدار ذاكرة منتج تجعل كل بناء قابلًا للتدقيق والإصلاح.",
    ],
    takeawaysEn: [
      "Store accounts, fees, verification, and closed testing are requirements planned weeks ahead, not release night.",
      "Listing and privacy declarations are an honest promise matching the production build item by item, not team intent.",
      "A populated reviewer account, clear notes, and a guidelines gate prevent most predictable rejection.",
      "Staged rollout and tested crash monitoring with a numeric halt trigger limit any sudden failure's radius.",
      "Numbering, notes, and a release document are product memory making every build auditable and repairable.",
    ],
    glossary: [
      {
        term: "Staged Rollout",
        definition: {
          ar: "طرح مرحلي: إصدار لنسبة مستخدمين متدرجة مع مراقبة وإيقاف عند عطل.",
          en: "Staged rollout: releasing to a graduated user percentage with monitoring and halt on failure.",
        },
      },
      {
        term: "Privacy Label",
        definition: {
          ar: "ملصق خصوصية: تصريح `App Store` عن بيانات مجمعة ومشاركة وربطها بالهوية.",
          en: "Privacy label: the App Store declaration of data collected and shared and its identity linkage.",
        },
      },
      {
        term: "Crash-Free Rate",
        definition: {
          ar: "معدل خلو من أعطال: نسبة جلسات أو مستخدمين بلا انهيار، مؤشر صحة إصدار رئيسي.",
          en: "Crash-free rate: percentage of sessions or users without a crash, a primary release-health indicator.",
        },
      },
      {
        term: "Source Map",
        definition: {
          ar: "خريطة مصدر: ربط شيفرة مضغوطة منشورة بسطورها الأصلية لقراءة تقارير أعطال.",
          en: "Source map: binding published minified code to its original lines for reading crash reports.",
        },
      },
      {
        term: "Demo Account",
        definition: {
          ar: "حساب تجريبي: حساب مراجع يعمل ببيانات ممتلئة يتيح فحص كل ميزة جوهرية.",
          en: "Demo account: a working reviewer account with populated data enabling inspection of every core feature.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-store-release-demo.js
// Plain-JS simulation of a staged-rollout release gate:
// expand only while crash-free rate holds.

function rolloutDecision(stage, crashFreeRate, baseline, coreTaskBroken) {
  const drop = baseline - crashFreeRate;
  if (coreTaskBroken) {
    return "HALT at " + stage + ": core task broken, repair and restart staging";
  }
  if (drop > 0.5) {
    return "HALT at " + stage + ": crash-free dropped " + drop.toFixed(2) +
      "pt (trigger 0.5pt)";
  }
  const next = { "5%": "25%", "25%": "50%", "50%": "100%", "100%": "monitor 7 days" };
  return "EXPAND " + stage + " -> " + next[stage] +
    " (crash-free " + crashFreeRate.toFixed(2) + "%, drop " + drop.toFixed(2) + "pt)";
}

const baseline = 99.8;
console.log(rolloutDecision("5%", 99.75, baseline, false));
console.log(rolloutDecision("25%", 99.7, baseline, false));
console.log(rolloutDecision("50%", 99.1, baseline, false));
console.log(rolloutDecision("25%", 99.9, baseline, true));
console.log(rolloutDecision("100%", 99.78, baseline, false));`,
    quiz: [
      {
        questionAr:
          "تطبيق خلف تسجيل دخول قُدّم للمراجعة بلا حساب تجريبي، فجاء رفض لتعذر فحص الوظائف. ما الإصلاح الكامل؟",
        questionEn:
          "An app behind sign-in was submitted without a demo account and rejected because functionality could not be inspected. What is the complete fix?",
        optionsAr: [
          "حساب تجريبي يعمل ببيانات ممتلئة تظهر كل ميزة جوهرية، وملاحظات مراجع بخطوات وصول ومبررات أذونات، واختبار دخوله من شخص آخر على بناء الإنتاج",
          "إزالة تسجيل الدخول من التطبيق نهائيًا",
          "كتابة «اتصلوا بنا للحصول على حساب» في ملاحظات المراجع",
          "إعادة التقديم نفسه أملًا بمراجع يقبل التخمين",
        ],
        optionsEn: [
          "A working demo account with populated data showing every core feature, reviewer notes with access steps and permission justifications, and sign-in tested by another person on the production build",
          "Remove sign-in from the app entirely",
          "Write 'contact us for an account' in reviewer notes",
          "Resubmit identically hoping for a reviewer who accepts guessing",
        ],
        answer: 0,
        explanationAr:
          "مراجع لا يستطيع الدخول لا يستطيع القبول. حساب ممتلئ وملاحظات واضحة وفحص مستقل يزيلون سبب الرفض جذريًا.",
        explanationEn:
          "A reviewer who cannot sign in cannot approve. A populated account, clear notes, and independent checking remove the rejection cause at its root.",
      },
      {
        questionAr:
          "بعد طرح مرحلي عند 25% تراجع معدل خلو الأعطال 0.9 نقطة عن إصدار سابق. ما القرار وفق منهج الدرس؟",
        questionEn:
          "After staged rollout at 25%, crash-free rate regressed 0.9 points versus the previous release. What is the decision per this lesson's method?",
        optionsAr: [
          "التوسع ل100% بسرعة حتى يصل إصلاح لاحق للجميع",
          "الانتظار أسبوعًا لعل المعدل يتحسن وحده",
          "إيقاف الطرح فورًا لأن التراجع تجاوز محفز نصف نقطة معلنًا، وإصلاح وطرح مرحلي جديد من البداية",
          "حذف تقارير الأعطال حتى يتحسن المعدل ظاهريًا",
        ],
        optionsEn: [
          "Expand to 100% quickly so a later fix reaches everyone",
          "Wait a week hoping the rate improves alone",
          "Halt rollout immediately because regression exceeded the declared half-point trigger, repair, and restart staged rollout from the beginning",
          "Delete crash reports so the rate improves apparently",
        ],
        answer: 2,
        explanationAr:
          "محفز رقمي معلن مسبقًا يمنع ترددًا أثناء حادث. إيقاف عند شريحة صغيرة حماية لبقية المستخدمين وفرصة إصلاح هادئة.",
        explanationEn:
          "A pre-declared numeric trigger prevents hesitation during an incident. Halting at a small segment protects remaining users and buys calm repair.",
      },
      {
        questionAr:
          "قائمة متجر تعرض لقطات ميزة لم تُبنَ بعد ووصفًا يعد بها «لجذب تنزيلات». ما الحكم المهني؟",
        questionEn:
          "A store listing shows screenshots of an unbuilt feature and a description promising it 'to attract downloads'. What is the professional judgment?",
        optionsAr: [
          "تسويق ذكي ما دامت الميزة مخططة",
          "مقبول إن حذفت الوعد بعد قبول مراجعة",
          "وعد كاذب سبب رفض وخيانة ثقة؛ قائمة صادقة من بناء فعلي وميزات موجودة فقط، والميزة تعلن عند وجودها",
          "مقبول بلقطات أصغر حجمًا",
        ],
        optionsEn: [
          "Smart marketing as long as the feature is planned",
          "Acceptable if you delete the promise after review approval",
          "A false promise, rejection cause and trust betrayal; an honest listing from the actual build with existing features only, announcing the feature when it exists",
          "Acceptable with smaller screenshots",
        ],
        answer: 1,
        explanationAr:
          "قائمة المتجر وعد يفحصه مراجع ومستخدم. صدقها شرط قبول وثقة، وميزة مستقبلية لا تبيع اليوم بثمن سمعة.",
        explanationEn:
          "A store listing is a promise reviewer and user inspect. Its honesty conditions approval and trust, and a future feature must not sell today at reputation's price.",
      },
      {
        questionAr:
          "فريق يصدر لكل المستخدمين دفعة واحدة بلا مراقبة أعطال، ويكتشف انهيارًا من شكاوى علنية بعد أيام. ما النقص البنيوي؟",
        questionEn:
          "A team releases to all users at once with no crash monitoring, discovering a crash from public complaints days later. What is the structural deficiency?",
        optionsAr: [
          "المستخدمون لم يبلغوا بسرعة كافية",
          "المتجر كان يجب أن يفحص كل انهيار مسبقًا",
          "غياب طرح مرحلي ومراقبة أعطال مختبرة بتنبيهات ومحفز إيقاف رقمي، فلا اكتشاف مبكر ولا حد لنطاق عطل",
          "رقم الإصدار لم يكن دلاليًا بما يكفي",
        ],
        optionsEn: [
          "Users did not report fast enough",
          "The store should have checked every crash in advance",
          "Absent staged rollout and tested crash monitoring with alerts and a numeric halt trigger, so no early detection and no limit on failure radius",
          "The version number was not semantic enough",
        ],
        answer: 3,
        explanationAr:
          "قبول متجر بداية إصدار لا نهايته. مرحلية ومراقبة مختبرة نظام اكتشاف وحد نطاق، وشكوى علنية ليست نظام مراقبة.",
        explanationEn:
          "Store approval is a release's beginning, not its end. Staging and tested monitoring are a detection and radius-limiting system, and a public complaint is not a monitoring system.",
      },
    ],
  },
  {
    slug: "react-native-accessibility-i18n-rtl",
    titleAr:
      "الوصول والتدويل واتجاه `RTL` في `React Native`: عربية أولًا بلا كسر قارئ شاشة ولا تخطيط",
    titleEn:
      "Accessibility, internationalization, and RTL in React Native: Arabic-first without breaking screen readers or layout",
    summaryAr:
      "تطبيق عربي يترجم نصوصه ويبقي تخطيطه يساريًا تطبيق نصف مترجم، وتطبيق جميل لا يستطيع قارئ شاشة عبوره تطبيق يستبعد مستخدمين حقيقيين. يجمع هذا الدرس ثلاثة انضباطات إنتاجية متشابكة: وصول كامل بتسميات وأدوار وحالات (`accessibilityLabel`/`Role`/`State`) وترتيب تركيز منطقي وأهداف لمس كافية وتباين وخط ديناميكي يصمد عند تكبير نظام، واختبار فعلي بـ`VoiceOver` و`TalkBack` على مهام كاملة لا فحص خصائص، وبنية تدويل (`i18n`) برسائل مفاتيح وصيغ جمع عربية صحيحة وأرقام وتواريخ محلية، واتجاه `RTL` كامل بـ`I18nManager` وخصائص بداية ونهاية (`start`/`end`) بدل يسار ويمين، وعكس أيقونات اتجاهية دون عكس ما لا ينعكس كشعارات وساعات، واختبار عربي وإنجليزي عند كل تغيير تخطيط. المعيار عربية أولًا: إن كُسر الاتجاه العربي فهو عطل إنتاج لا ملاحظة تجميلية. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "An Arabic app translating its texts while keeping left-to-right layout is half-translated, and a beautiful app a screen reader cannot traverse excludes real users. This lesson unites three intertwined production disciplines: complete accessibility with labels, roles, and states, logical focus order, sufficient touch targets, contrast, and dynamic type surviving system scaling, actually tested with VoiceOver and TalkBack on complete tasks not property inspection; internationalization architecture with message keys, correct Arabic plural forms, and localized numbers and dates; and full RTL direction with I18nManager and start/end properties instead of left/right, mirroring directional icons without mirroring what must not mirror like logos and clocks, testing Arabic and English at every layout change. The standard is Arabic-first: if Arabic direction breaks, it is a production bug, not a cosmetic note.",
    duration: "135 دقيقة",
    source: "https://reactnative.dev/docs/accessibility",
    prerequisitesAr: [
      "إتمام الوحدة الأولى من هذه الدورة: مكونات وتخطيط `Flexbox`، لأن اتجاه بداية ونهاية يبني عليه.",
      "إتمام الوحدة الثانية: حالة ونصوص وبيانات، لأن رسائل تدويل وحالات وصول تشتق منها.",
      "درس الحركة في هذه الوحدة: تقليل حركة وبدائل إيماءات جزء من وصول كامل هنا.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course completed: components and Flexbox layout, because start/end direction builds on it.",
      "Unit 2 completed: state, texts, and data, because i18n messages and accessibility states derive from them.",
      "This unit's animation lesson: reduced motion and gesture alternatives are part of complete accessibility here.",
    ],
    objectivesAr: [
      "تسمية عناصر تفاعلية بأدوار وحالات وتلميحات تجعل قارئ شاشة يفهم فعلًا ونتيجة لا شكلًا.",
      "اختبار مهام كاملة بـ`VoiceOver` و`TalkBack` وترتيب تركيز وأهداف لمس وتباين وخط ديناميكي.",
      "بناء تدويل برسائل مفاتيح وصيغ جمع عربية وأرقام وتواريخ محلية بلا نصوص مضمّنة متناثرة.",
      "تنفيذ `RTL` كامل بـ`I18nManager` و`start`/`end` وعكس أيقونات اتجاهية بوعي استثناءات.",
      "فرض بوابة جودة عربية أولًا: اختبار اتجاهين ولغتين عند كل تغيير تخطيط أو نص.",
    ],
    objectivesEn: [
      "Label interactive elements with roles, states, and hints making a screen reader understand action and result, not shape.",
      "Test complete tasks with VoiceOver and TalkBack, focus order, touch targets, contrast, and dynamic type.",
      "Build i18n with message keys, Arabic plural forms, and localized numbers and dates without scattered embedded texts.",
      "Implement full RTL with I18nManager and start/end, mirroring directional icons with aware exceptions.",
      "Enforce an Arabic-first quality gate: test both directions and languages at every layout or text change.",
    ],
    explanationAr: [
      "الوصول في `React Native` يبدأ من دلالة لا من زخرفة: كل عنصر تفاعلي يحتاج **تسمية** (`accessibilityLabel`) تقول ماذا يفعل، و**دورًا** (`accessibilityRole`) يقول ما هو (زر، رابط، مفتاح تبديل، عنوان)، و**حالة** (`accessibilityState`) تقول وضعه (محدد، معطل، موسع)، وتلميحًا عند غموض نتيجة. أيقونة حذف بلا تسمية عند قارئ شاشة «زر» مجهول، وزر بصري واضح قد يكون دلاليًا صامتًا تمامًا. عناصر زخرفية تخفى عن قارئ شاشة، ومجموعات مترابطة تجمع عنصر وصول واحدًا مفهومًا بدل خمسة أجزاء متناثرة، وترتيب تركيز يتبع منطق مهمة لا ترتيب رسم صدفي. الهدف مستخدم قارئ شاشة يكمل مهمة كاملة بثقة، لا خصائص مملوءة في شيفرة.",
      "أهداف لمس لا تقل عن حدود إرشادات منصة تقارب 44 إلى 48 نقطة، وتباين نص وخلفية يجتاز نسب وصول معلنة، وخط ديناميكي (`Dynamic Type`) يحترم تكبير نظام حتى أقصاه دون قص نص أو تداخل عناصر أو أزرار تنكسر. كثير تطبيقات تبدو سليمة بخط افتراضي وتنهار عند تكبير يحتاجه مستخدم ضعيف بصر فعليًا: تخطيط مرن يلتف ويتمدد، وحاويات بلا ارتفاعات جامدة تقص نصًا مكبرًا، واختبار عند أكبر مقياس خط قبل إصدار. وتقليل حركة وبدائل إيماءات من درس الحركة يكملان صورة وصول: لا وظيفة خلف سحبة فقط، ولا معلومة بلون فقط، ولا مهلة زمنية تعاقب بطء قراءة.",
      "تدويل ناضج بنية لا استبدال نصوص: رسائل بمفاتيح دلالية في ملفات لغة، ومتغيرات داخل رسالة لا تجميع قطع جمل بترتيب لغة واحدة، وصيغ جمع عربية كاملة لأن العربية ست صيغ عددية لا صيغتين إنجليزيتين، وأرقام وتواريخ وعملات بتنسيق محلي (`Intl`) يراعي أرقامًا عربية مشرقية أو غربية بحسب جمهور، واتجاه نص ثنائي الاتجاه (`Bidi`) يعالج أسماء إنجليزية داخل جمل عربية دون قلب ترتيب. نص مضمّن متناثر في مكونات دين ترجمة يتراكم حتى يستحيل إصدار لغة ثانية نظيفة. ابدأ بمفاتيح ورسائل من أول شاشة ولو بلغة واحدة، فبنية تدويل مبكرة رخيصة وترقيعها متأخرًا إعادة كتابة.",
      "اتجاه `RTL` تخطيط كامل لا محاذاة نص: `I18nManager` يقلب اتجاه واجهة، وخصائص `start`/`end` في هوامش وحشو ومواضع وحدود تتبع اتجاهًا تلقائيًا بدل `left`/`right` الجامدة، وصفوف `Flexbox` تنعكس بترتيب بداية منطقي، وأيقونات اتجاهية كأسهم تقدم ورجوع تنعكس بينما شعارات وساعات وأيقونات تشغيل وخرائط لا تنعكس لأن معناها فيزيائي لا اتجاهي. نصوص مختلطة وأرقام وهواتف تحتاج عزل اتجاه حتى لا تقفز علامات ترقيم. بوابة عربية أولًا: كل تغيير تخطيط يختبر عربيًا وإنجليزيًا، ولقطات مقارنة اتجاهين في مراجعة، وكسر `RTL` عطل يمنع إصدارًا كأي انهيار، لأن جمهورك العربي ليس ترجمة لاحقة بل أصل منتج.",
    ],
    explanationEn: [
      "Accessibility in React Native begins from semantics, not decoration: every interactive element needs a **label** (accessibilityLabel) saying what it does, a **role** (accessibilityRole) saying what it is (button, link, switch, header), a **state** (accessibilityState) saying its condition (selected, disabled, expanded), and a hint when outcome is unclear. A delete icon without a label is an unknown 'button' to a screen reader, and a visually clear button may be semantically completely silent. Decorative elements hide from screen readers, related groups combine into one understandable accessibility element instead of five scattered fragments, and focus order follows task logic, not accidental drawing order. The goal is a screen-reader user completing a whole task confidently, not properties filled in code.",
      "Touch targets no smaller than platform guideline bounds around 44 to 48 points, text-background contrast passing declared accessibility ratios, and dynamic type honoring system scaling to its maximum without clipping text, overlapping elements, or breaking buttons. Many apps look sound at default font and collapse at scaling a low-vision user actually needs: flexible layout wrapping and expanding, containers without rigid heights clipping enlarged text, and testing at the largest font scale before release. Reduced motion and gesture alternatives from the animation lesson complete the accessibility picture: no function behind a swipe only, no information by color alone, and no time limit punishing slow reading.",
      "Mature i18n is architecture, not text substitution: messages with semantic keys in language files, variables inside a message rather than assembling sentence fragments in one language's order, complete Arabic plural forms because Arabic has six number forms, not two English ones, numbers, dates, and currencies in local formatting (Intl) respecting Eastern or Western Arabic numerals per audience, and bidirectional text handling English names inside Arabic sentences without flipping order. Embedded text scattered in components is translation debt accumulating until a clean second language becomes impossible. Start with keys and messages from the first screen even in one language, because early i18n architecture is cheap and late patching is a rewrite.",
      "RTL direction is complete layout, not text alignment: I18nManager flips interface direction, start/end properties in margins, padding, positions, and borders follow direction automatically instead of rigid left/right, Flexbox rows reverse in logical start order, and directional icons like forward/back arrows mirror while logos, clocks, play icons, and maps do not mirror because their meaning is physical, not directional. Mixed texts, numbers, and phone numbers need direction isolation so punctuation does not jump. An Arabic-first gate: every layout change tested in Arabic and English, direction-comparison screenshots in review, and RTL breakage a release-blocking bug like any crash, because your Arabic audience is not a later translation but the product's origin.",
    ],
    sections: [
      {
        title: {
          ar: "دلالة قارئ شاشة: تسمية ودور وحالة لكل فعل",
          en: "Screen-reader semantics: label, role, and state for every action",
        },
        paragraphs: {
          ar: [
            "راجع كل عنصر تفاعلي بسؤال قارئ شاشة: ماذا أسمع، وهل أفهم الفعل ونتيجته وحالته؟ زر أيقونة يحتاج تسمية فعل محددة «حذف درس النحو» لا «حذف» عامة حين تتعدد عناصر، ومفتاح تبديل يحتاج دورًا وحالة تشغيل، وعنوان قسم يحتاج دور عنوان لتنقل سريع، وصورة محتوى تحتاج وصفًا وصورة زخرفية تخفى. مجموعات كصف درس بعنوان ومدة وتقدم تجمع عنصرًا واحدًا بتسمية مركبة وزر فتح واضح، بدل تركيزات متتالية على أجزاء لا فعل لها. وحالات ديناميكية كتحميل ونجاح وخطأ تعلن لقارئ شاشة (`accessibilityLiveRegion` أو إعلان وصول) حتى لا يتغير محتوى صامتًا خلف مستخدم لا يراه.",
            "اختبر بـ`VoiceOver` على `iOS` و`TalkBack` على `Android` مهام كاملة بعينين مغلقتين مجازيًا: تسجيل دخول، وفتح درس، وإتمام اختبار، وحذف عنصر مع تراجع. إيماءات قارئ شاشة وترتيب تركيز وسرعة إعلان تختلف بين منصتين، فنجاح واحدة لا يضمن الأخرى. سجل كل موضع صمت أو غموض أو ترتيب قافز عطلًا بدرجة عطل بصري، وأصلح دلالة لا تعليمات للمستخدم. فحص خصائص في شيفرة بداية، ومهمة مكتملة بقارئ شاشة هي الإثبات الوحيد الذي يهم مستخدمًا حقيقيًا.",
          ],
          en: [
            "Audit every interactive element with a screen-reader question: what do I hear, and do I understand action, result, and state? An icon button needs a specific action label 'Delete the grammar lesson', not generic 'Delete' when items multiply; a toggle needs role and on-state; a section title needs header role for quick navigation; a content image needs description and a decorative image hides. Groups like a lesson row with title, duration, and progress combine into one element with composite label and clear open action, instead of successive focuses on actionless fragments. Dynamic states like loading, success, and error announce to the screen reader (accessibilityLiveRegion or accessibility announcement) so content never changes silently behind a user who cannot see it.",
            "Test with VoiceOver on iOS and TalkBack on Android complete tasks with metaphorically closed eyes: sign in, open a lesson, complete a quiz, delete an item with undo. Screen-reader gestures, focus order, and announcement speed differ between platforms, so success on one guarantees nothing on the other. Record every silence, ambiguity, or jumping order as a bug of visual-bug severity, and repair semantics, not user instructions. Property inspection in code is a beginning; a task completed by screen reader is the only proof mattering to a real user.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Pressable, Switch, Text, View } from "react-native";

type LessonRowProps = {
  title: string;
  minutes: number;
  progress: number;
  onOpen: () => void;
  onDelete: () => void;
};

export function LessonRow({ title, minutes, progress, onOpen, onDelete }: LessonRowProps) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", padding: 12 }}>
      <Pressable
        onPress={onOpen}
        accessibilityRole="button"
        accessibilityLabel={"فتح درس " + title}
        accessibilityHint={"مدة الدرس " + minutes + " دقيقة، تقدمك " + progress + " بالمئة"}
        style={{ flex: 1, minHeight: 48, justifyContent: "center" }}
      >
        <Text>{title}</Text>
        <Text>{minutes} دقيقة</Text>
      </Pressable>
      <Pressable
        onPress={onDelete}
        accessibilityRole="button"
        accessibilityLabel={"حذف درس " + title}
        accessibilityHint="يمكن التراجع بعد الحذف"
        style={{ minWidth: 48, minHeight: 48, alignItems: "center", justifyContent: "center" }}
      >
        <Text>حذف</Text>
      </Pressable>
    </View>
  );
}

export function ReminderToggle({ enabled, onChange }: {
  enabled: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", padding: 12 }}>
      <Text style={{ flex: 1 }}>تذكير المراجعة اليومي</Text>
      <Switch
        value={enabled}
        onValueChange={onChange}
        accessibilityRole="switch"
        accessibilityLabel="تذكير المراجعة اليومي"
        accessibilityState={{ checked: enabled }}
      />
    </View>
  );
}`,
          explanation: {
            ar: "تسميات فعل محددة بالعنصر، وتلميحات نتيجة، وأهداف لمس 48 نقطة، ودور وحالة مفتاح تبديل، فمهمة قارئ شاشة مفهومة بلا رؤية.",
            en: "Item-specific action labels, outcome hints, 48-point touch targets, and switch role and state, so a screen-reader task is understandable without sight.",
          },
          expectedOutput:
            "VoiceOver/TalkBack announce specific lesson actions with duration and progress, delete with undo hint, and toggle state correctly.",
        },
        table: {
          title: {
            ar: "جدول قرار: عنصر ودلالته الوصولية المطلوبة",
            en: "Decision table: element and its required accessibility semantics",
          },
          headers: {
            ar: ["العنصر", "تسمية ودور", "حالة أو تلميح", "خطأ شائع"],
            en: ["Element", "Label and role", "State or hint", "Common error"],
          },
          rows: [
            {
              cellsAr: [
                "زر أيقونة حذف",
                "«حذف درس كذا» ودور زر",
                "تلميح تراجع إن وجد",
                "تسمية «زر» أو «أيقونة» صامتة",
              ],
              cellsEn: [
                "Delete icon button",
                "'Delete lesson X', button role",
                "Undo hint if present",
                "Silent 'button' or 'icon' label",
              ],
            },
            {
              cellsAr: [
                "مفتاح تبديل",
                "اسم إعداد ودور مفتاح",
                "حالة تشغيل أو إيقاف",
                "دور زر بلا حالة",
              ],
              cellsEn: [
                "Toggle switch",
                "Setting name, switch role",
                "Checked on/off state",
                "Button role without state",
              ],
            },
            {
              cellsAr: [
                "عنوان قسم",
                "نص عنوان ودور عنوان",
                "تنقل سريع بين أقسام",
                "نص عادي لا يقفز إليه قارئ",
              ],
              cellsEn: [
                "Section title",
                "Title text, header role",
                "Quick section navigation",
                "Plain text reader cannot jump to",
              ],
            },
            {
              cellsAr: [
                "صورة زخرفية",
                "مخفية عن قارئ شاشة",
                "لا إعلان ولا تركيز",
                "وصف «صورة» يشتت مهمة",
              ],
              cellsEn: [
                "Decorative image",
                "Hidden from screen reader",
                "No announcement or focus",
                "'Image' description distracting task",
              ],
            },
            {
              cellsAr: [
                "رسالة خطأ ديناميكية",
                "نص واضح معلن فورًا",
                "منطقة حية أو إعلان وصول",
                "تغير صامت لا يسمعه مستخدم",
              ],
              cellsEn: [
                "Dynamic error message",
                "Clear text announced immediately",
                "Live region or accessibility announcement",
                "Silent change user never hears",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لون وحده لا يحمل معلومة",
            en: "Warning: color alone carries no information",
          },
          body: {
            ar: "حالة نجاح خضراء وخطأ حمراء بلا نص أو أيقونة أو تسمية تستبعد عمى ألوان وقارئ شاشة معًا. كل معلومة لونية تحتاج قناة ثانية: نص صريح، أو شكل، أو تسمية وصول، فتصل المعلومة بكل حاسة متاحة.",
            en: "Green success and red error states without text, icon, or label exclude color blindness and screen readers together. Every color-carried information needs a second channel: explicit text, shape, or accessibility label, so information arrives through every available sense.",
          },
        },
      },
      {
        title: {
          ar: "تدويل عربي صحيح: رسائل وجمع وأرقام بلا تجميع جمل",
          en: "Correct Arabic i18n: messages, plurals, and numbers without sentence assembly",
        },
        paragraphs: {
          ar: [
            "ابنِ رسائل بمفاتيح دلالية ومتغيرات داخلية: رسالة ترحيب باسم وعدد دروس تصاغ كاملة في كل لغة بترتيبها الطبيعي، لا قطعًا تجمع بترتيب إنجليزي ثم تترجم كلماتها. صيغ جمع عربية ست تحتاج مكتبة رسائل تدعم فئات جمع (`Plural Categories`) لا شرط ثنائي «درس/دروس» يكسر عند درسين أو أحد عشر. أرقام وتواريخ وعملات عبر `Intl.NumberFormat` و`DateTimeFormat` بلغة ومحلية جمهور، مع قرار واعٍ بأرقام مشرقية أو غربية يثبت في منتج كامل لا يتقلب بين شاشات. واتجاه ثنائي يعزل أسماء وروابط إنجليزية داخل جمل عربية حتى لا تنقلب علامات وعناصر ترتيبها.",
            "لا نصوص مضمّنة في مكونات: كل نص ظاهر مفتاح رسالة، وفحص آلي أو مراجعة تمنع تسرب نص جديد بلا مفتاح. ترجمة احترافية تراعي سياقًا لا قاموسًا: كلمة «درس» و«حصة» و«وحدة» قرارات مصطلح تثبت في مسرد منتج، ونص زر قصير في إنجليزية قد يطول عربيًا فيكسر تخطيطًا جامدًا، فصمم حاويات مرنة واختبر أطول ترجمة متوقعة. لغة ثانية ليست مشروع ترجمة أخيرًا بل اختبار بنية من أول شاشة: إن احتاجت إضافة إنجليزية لمس كل مكون، فبنية تدويلك غائبة مهما كثرت ملفات لغة.",
          ],
          en: [
            "Build messages with semantic keys and internal variables: a welcome message with name and lesson count is composed completely in each language in its natural order, not fragments assembled in English order then word-translated. Arabic's six plural forms need a message library supporting plural categories, not a binary 'lesson/lessons' condition breaking at two or eleven. Numbers, dates, and currencies via Intl.NumberFormat and DateTimeFormat in audience language and locale, with a conscious Eastern or Western numeral decision fixed across the whole product, never flipping between screens. Bidirectional direction isolates English names and links inside Arabic sentences so punctuation and element order never invert.",
            "No embedded texts in components: every visible text is a message key, and automated checking or review prevents new text leaking without a key. Professional translation respects context, not dictionary: 'lesson', 'session', and 'unit' are terminology decisions fixed in a product glossary, and a short English button text may lengthen in Arabic breaking rigid layout, so design flexible containers and test the longest expected translation. A second language is not a final translation project but an architecture test from the first screen: if adding English requires touching every component, your i18n architecture is absent however many language files exist.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// messages.ts — semantic keys, full-sentence messages,
// Arabic plural categories handled by the message format.
export const messages = {
  ar: {
    "home.welcome": "أهلًا {name}، لديك {count, plural, =0 {لا دروس اليوم} one {درس واحد اليوم} two {درسان اليوم} few {# دروس اليوم} many {# درسًا اليوم} other {# درس اليوم}}",
    "lesson.open": "فتح درس {title}",
    "lesson.delete": "حذف درس {title}",
    "settings.reminder": "تذكير المراجعة اليومي",
  },
  en: {
    "home.welcome": "Welcome {name}, you have {count, plural, =0 {no lessons today} one {one lesson today} other {# lessons today}}",
    "lesson.open": "Open lesson {title}",
    "lesson.delete": "Delete lesson {title}",
    "settings.reminder": "Daily review reminder",
  },
} as const;

export type MessageKey = keyof (typeof messages)["ar"];

export function formatCount(value: number, locale: "ar-EG" | "en-US"): string {
  return new Intl.NumberFormat(locale).format(value);
}

export function formatLessonDate(date: Date, locale: "ar-EG" | "en-US"): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}
// Rules: no embedded UI text in components; every string is
// a key. Variables live inside full messages, never assembled
// fragments. Numeral system fixed per product decision.`,
          explanation: {
            ar: "مفاتيح دلالية ورسائل جمل كاملة بفئات جمع عربية ست، وتنسيق أرقام وتواريخ محلي، وقاعدة منع نصوص مضمّنة في مكونات.",
            en: "Semantic keys and full-sentence messages with six Arabic plural categories, localized number and date formatting, and a no-embedded-text rule for components.",
          },
          expectedOutput:
            "Counts render with grammatically correct Arabic plurals at 0, 1, 2, 5, and 20; numbers and dates follow locale consistently.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر أعدادًا تكسر جمعًا ساذجًا",
            en: "Tip: test numbers breaking naive plurals",
          },
          body: {
            ar: "جرّب 0 و1 و2 و3 و11 و100 في كل رسالة عددية عربية قبل إصدار. صيغة تبدو صحيحة عند خمسة قد تنهار عند اثنين أو أحد عشر، وخطأ نحوي في واجهة عربية يهدم ثقة جمهورك الأول فورًا.",
            en: "Try 0, 1, 2, 3, 11, and 100 in every Arabic numeric message before release. A form looking correct at five may collapse at two or eleven, and a grammar error in Arabic UI instantly destroys your primary audience's trust.",
          },
        },
      },
      {
        title: {
          ar: "`RTL` كامل: بداية ونهاية وعكس واعٍ وبوابة عربية أولًا",
          en: "Full RTL: start/end, aware mirroring, and an Arabic-first gate",
        },
        paragraphs: {
          ar: [
            "فعّل اتجاهًا من لغة مختارة عبر `I18nManager` مع إعادة تشغيل عند تبديل لغة حيث يتطلب نظام، وابنِ تخطيطًا بخصائص منطقية: `marginStart` و`paddingEnd` و`start` و`borderStartWidth` و`textAlign: 'auto'` حيث تناسب، بدل `left` و`right` التي تجمد اتجاهًا إنجليزيًا داخل واجهة عربية. صفوف `Flexbox` تنعكس تلقائيًا بترتيب بداية منطقي إن لم تفرض اتجاه صف جامدًا. أيقونات اتجاهية كرجوع وتقدم وفتح درج تنعكس، بينما شعار وساعة وزر تشغيل ورسم بياني زمني لا تنعكس لأن عكسها يكذب معناها الفيزيائي. قرار عكس لكل أيقونة موثق في نظام تصميم لا اجتهاد شاشة.",
            "اختبر اتجاهين عند كل تغيير: شاشة عربية كاملة بمهام حقيقية، وإنجليزية كاملة، وخط مكبر، وقارئ شاشة، ولقطات مقارنة في مراجعة شيفرة. أخطاء `RTL` الشائعة: هامش يسار جامد يلتصق بحافة خاطئة، وسهم رجوع يشير لاتجاه تقدم، ورقم هاتف تنقلب مقاطعه، وعلامة ترقيم تقفز أول جملة مختلطة. بوابة عربية أولًا تعني كسر اتجاه عربي يمنع إصدارًا كانهيار، ومسؤولية فحص لا تقع على مترجم أخير بل على كل من يلمس تخطيطًا. منتج جمهوره عربي يختبر عربيًا أولًا لا ترجمة بعد إنجليزية كاملة.",
          ],
          en: [
            "Enable direction from chosen language via I18nManager with restart on language switch where the system requires, and build layout with logical properties: marginStart, paddingEnd, start, borderStartWidth, and textAlign 'auto' where fitting, instead of left and right freezing English direction inside Arabic UI. Flexbox rows reverse automatically in logical start order unless you force a rigid row direction. Directional icons like back, forward, and drawer-open mirror, while logo, clock, play button, and time chart do not mirror because reversing them lies about physical meaning. A mirroring decision per icon documented in the design system, not screen-level improvisation.",
            "Test both directions at every change: a complete Arabic screen with real tasks, complete English, enlarged font, screen reader, and comparison screenshots in code review. Common RTL errors: a rigid left margin sticking to the wrong edge, a back arrow pointing toward forward, a phone number whose segments invert, and punctuation jumping to a mixed sentence's start. An Arabic-first gate means Arabic direction breakage blocks release like a crash, and checking responsibility falls not on a final translator but on everyone touching layout. A product whose audience is Arabic tests Arabic first, not as translation after complete English.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { I18nManager, Pressable, Text, View } from "react-native";

// Direction follows chosen language; switching language
// restarts the app where the platform requires it.
export function applyLanguage(language: "ar" | "en"): boolean {
  const shouldBeRTL = language === "ar";
  if (I18nManager.isRTL !== shouldBeRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(shouldBeRTL);
    return true; // caller restarts the app now
  }
  return false;
}

export function DirectionalRow({ title, onBack }: {
  title: string;
  onBack: () => void;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingStart: 16,
        paddingEnd: 16,
        marginStart: 12,
        borderStartWidth: 3,
      }}
    >
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="رجوع"
        style={{ minWidth: 48, minHeight: 48, justifyContent: "center" }}
      >
        {/* Directional arrow mirrors with layout direction. */}
        <Text style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}>
          {"<"}
        </Text>
      </Pressable>
      <Text style={{ flex: 1, textAlign: "auto" }}>{title}</Text>
      {/* Logo/clock/play icons never mirror: physical meaning. */}
    </View>
  );
}
// Gate: every layout change ships with ar + en screenshots,
// largest font scale, and a screen-reader task pass.`,
          explanation: {
            ar: "اتجاه من لغة مختارة، وخصائص بداية ونهاية منطقية، وسهم اتجاهي ينعكس بينما شعارات وساعات لا تنعكس، وبوابة لقطات اتجاهين.",
            en: "Direction from chosen language, logical start/end properties, a directional arrow mirroring while logos and clocks never do, and a two-direction screenshot gate.",
          },
          expectedOutput:
            "Arabic layout mirrors fully with correct back-arrow direction; English remains correct; physical icons never flip.",
        },
        table: {
          title: {
            ar: "جدول قرار: ما ينعكس في `RTL` وما لا ينعكس",
            en: "Decision table: what mirrors in RTL and what does not",
          },
          headers: {
            ar: ["العنصر", "ينعكس؟", "السبب", "خطأ شائع"],
            en: ["Element", "Mirror?", "Reason", "Common error"],
          },
          rows: [
            {
              cellsAr: [
                "سهم رجوع وتقدم",
                "نعم",
                "معنى اتجاهي يتبع بداية قراءة",
                "سهم يشير عكس فعل",
              ],
              cellsEn: [
                "Back/forward arrows",
                "Yes",
                "Directional meaning follows reading start",
                "Arrow pointing against action",
              ],
            },
            {
              cellsAr: [
                "هوامش وحشو ومواضع",
                "بخصائص `start`/`end`",
                "تخطيط منطقي يتبع اتجاهًا",
                "`left` جامد يلتصق بحافة خاطئة",
              ],
              cellsEn: [
                "Margins, padding, positions",
                "Via start/end properties",
                "Logical layout follows direction",
                "Rigid left sticking to wrong edge",
              ],
            },
            {
              cellsAr: [
                "شعار وساعة وزر تشغيل",
                "لا",
                "معنى فيزيائي لا اتجاهي",
                "عكس شامل أعمى لكل أيقونة",
              ],
              cellsEn: [
                "Logo, clock, play button",
                "No",
                "Physical, not directional, meaning",
                "Blind blanket mirroring of every icon",
              ],
            },
            {
              cellsAr: [
                "رسم بياني زمني",
                "بحذر موثق",
                "محور زمن اتفاق قراءة محلي",
                "عكس يكذب ترتيب بيانات",
              ],
              cellsEn: [
                "Time chart",
                "With documented care",
                "Time axis is a local reading convention",
                "Mirroring lying about data order",
              ],
            },
            {
              cellsAr: [
                "رقم هاتف وروابط",
                "عزل اتجاه لا عكس",
                "مقاطع تحفظ ترتيبها الأصلي",
                "مقاطع منقلبة وعلامات قافزة",
              ],
              cellsEn: [
                "Phone numbers and links",
                "Direction isolation, not mirroring",
                "Segments keep original order",
                "Inverted segments, jumping punctuation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خط مكبر اختبار إصدار لا فضول",
            en: "Note: enlarged font is a release test, not curiosity",
          },
          body: {
            ar: "عند أكبر مقياس خط نظام يجب أن تبقى مهام جوهرية مكتملة بلا قص أو تداخل أو أزرار هاربة. اختبر عربيًا وإنجليزيًا عند أقصى تكبير قبل إصدار، واجعل حاويات مرنة بلا ارتفاعات جامدة تقص نصًا يحتاجه مستخدم ضعيف بصر.",
            en: "At the largest system font scale, core tasks must remain completable without clipping, overlap, or escaping buttons. Test Arabic and English at maximum scaling before release, keeping containers flexible without rigid heights clipping text a low-vision user needs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أيقونات تفاعلية بلا تسميات وصول",
          en: "Interactive icons without accessibility labels",
        },
        body: {
          ar: "زر حذف أو إعدادات بأيقونة فقط صامت عند قارئ شاشة أو «زر» مجهول، فمهمة كاملة مستحيلة لمستخدم كفيف. كل فعل أيقوني تسمية محددة بالعنصر ودور وحالة، واختبار مهمة قارئ شاشة يثبتها لا فحص شيفرة.",
          en: "A delete or settings icon-only button is silent to a screen reader or an unknown 'button', making a whole task impossible for a blind user. Every icon action gets an item-specific label, role, and state, proven by a screen-reader task test, not code inspection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخطيط `left`/`right` جامد في واجهة عربية",
          en: "Rigid left/right layout inside Arabic UI",
        },
        body: {
          ar: "هوامش ومواضع يسار ويمين تجمد اتجاهًا إنجليزيًا فتلتصق عناصر بحواف خاطئة وتنكسر قراءة عربية. خصائص `start`/`end` منطقية في كل تخطيط، وفحص اتجاهين عند كل تغيير، وكسر `RTL` عطل مانع إصدار.",
          en: "Left/right margins and positions freeze English direction so elements stick to wrong edges and Arabic reading breaks. Logical start/end properties in all layout, two-direction checking at every change, and RTL breakage as a release-blocking bug.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "معلومة حساسة بلون أو حركة فقط",
          en: "Sensitive information by color or motion only",
        },
        body: {
          ar: "تنبيه أمني أحمر بلا نص، أو تأكيد حذف بحركة فقط، يستبعد عمى ألوان وقارئ شاشة وتقليل حركة في لحظة أخطر. كل معلومة أو فعل حساس قناة نصية ودلالية وبديل مرئي، فلا يفوت تحذير من يحتاجه أكثر.",
          en: "A red security alert without text, or delete confirmation by motion only, excludes color blindness, screen readers, and reduced motion at the most dangerous moment. Every sensitive information or action gets a textual, semantic channel and visible alternative, so no warning misses who needs it most.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مهمة قارئ شاشة كاملة على منصتين",
          en: "Exercise 1: a complete screen-reader task on both platforms",
        },
        prompt: {
          ar: "اختر مهمة جوهرية في تطبيقك ونفذها كاملة بـ`VoiceOver` و`TalkBack` دون نظر، وسجل كل صمت وغموض وترتيب قافز، ثم أصلح تسميات وأدوارًا وحالات وترتيب تركيز وأعد اختبار مهمة حتى تكتمل بثقة على منصتين.",
          en: "Choose a core task in your app and perform it completely with VoiceOver and TalkBack without looking, recording every silence, ambiguity, and jumping order, then fix labels, roles, states, and focus order and retest the task until it completes confidently on both platforms.",
        },
        requirements: {
          ar: [
            "مهمة كاملة من بداية لنهاية على منصتين، لا فحص شاشة واحدة أو خصائص شيفرة.",
            "كل عطل مسجل بموضعه وأثره على مهمة، وإصلاح دلالي لا تعليمات التفافية للمستخدم.",
            "إعادة اختبار بعد إصلاح تثبت إكمال مهمة وسماع حالات ديناميكية كنجاح وخطأ.",
          ],
          en: [
            "A complete task start to finish on both platforms, not one screen or code-property inspection.",
            "Every flaw recorded with location and task impact, repaired semantically, not with workaround user instructions.",
            "Retest after repair proving task completion and hearing dynamic states like success and error.",
          ],
        },
        hint: {
          ar: "إن سمعت «زر» بلا فعل أو قفز تركيز لعنصر زخرفي، فذلك عطل بدرجة انهيار بصري سجله وأصلحه قبل أي تجميل.",
          en: "If you hear 'button' without action or focus jumps to a decorative element, that is a visual-crash-severity bug; record and fix it before any polish.",
        },
        solution: {
          language: "tsx",
          code: `import { AccessibilityInfo, Pressable, Text, View } from "react-native";

// Announce dynamic outcomes so screen-reader users hear
// success/failure that sighted users merely see.
export function announceOutcome(message: string): void {
  AccessibilityInfo.announceForAccessibility(message);
}

export function QuizResult({ score, total, onRetry }: {
  score: number;
  total: number;
  onRetry: () => void;
}) {
  const summary = "نتيجتك " + score + " من " + total;
  return (
    <View style={{ padding: 20, gap: 16 }}>
      <Text accessibilityRole="header" style={{ fontSize: 22 }}>
        {summary}
      </Text>
      <Pressable
        onPress={() => {
          announceOutcome("بدأت محاولة جديدة");
          onRetry();
        }}
        accessibilityRole="button"
        accessibilityLabel="إعادة المحاولة"
        accessibilityHint="يبدأ الاختبار من جديد"
        style={{ minHeight: 48, justifyContent: "center" }}
      >
        <Text>إعادة المحاولة</Text>
      </Pressable>
    </View>
  );
}
// Task-test record template:
// task: ____  platform: VoiceOver / TalkBack
// silences/ambiguities found: ____
// semantic fixes applied: ____
// retest: task completed unaided? yes/no, time ____`,
          explanation: {
            ar: "إعلان نتائج ديناميكية ودور عنوان وتسمية فعل، وقالب سجل مهمة منصتين يجعل وصولًا إثبات مهمة لا ادعاء خصائص.",
            en: "Dynamic-outcome announcement, header role, and action label, plus a two-platform task record template making accessibility task proof, not property claims.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شاشة عربية أولًا باتجاهين وخط مكبر",
          en: "Exercise 2: an Arabic-first screen in both directions at enlarged font",
        },
        prompt: {
          ar: "ابنِ أو أصلح شاشة جوهرية بخصائص `start`/`end` ورسائل مفاتيح وصيغ جمع عربية، واختبرها عربيًا وإنجليزيًا عند أكبر خط نظام وقارئ شاشة، ووثق لقطات اتجاهين وقرارات عكس أيقونات واستثناءاتها.",
          en: "Build or repair a core screen with start/end properties, message keys, and Arabic plural forms, test it in Arabic and English at the largest system font with a screen reader, and document two-direction screenshots and icon-mirroring decisions with exceptions.",
        },
        requirements: {
          ar: [
            "لا `left`/`right` جامدة في تخطيط الشاشة، وأيقونات اتجاهية معكوسة وفيزيائية ثابتة.",
            "أعداد 0 و1 و2 و5 و20 بصيغ جمع عربية صحيحة وأرقام بتنسيق محلي ثابت.",
            "مهمة جوهرية تكتمل عند أكبر خط وباتجاهين وقارئ شاشة دون قص أو تداخل.",
          ],
          en: [
            "No rigid left/right in screen layout; directional icons mirrored, physical ones fixed.",
            "Counts 0, 1, 2, 5, and 20 in correct Arabic plural forms with consistent local number formatting.",
            "A core task completes at largest font, both directions, and screen reader without clipping or overlap.",
          ],
        },
        hint: {
          ar: "ابحث في شيفرة الشاشة عن `left` و`right` و`marginLeft` حرفيًا؛ كل نتيجة قرار اتجاه يحتاج تبريرًا أو تحويلًا لمنطقي.",
          en: "Search the screen code literally for left, right, and marginLeft; every hit is a direction decision needing justification or conversion to logical.",
        },
        solution: {
          language: "tsx",
          code: `import { I18nManager, Pressable, Text, View } from "react-native";

// Arabic-first row: logical start/end everywhere, flexible
// height for enlarged fonts, specific accessibility label.
export function CourseRow({ title, lessonsLabel, onOpen }: {
  title: string;
  lessonsLabel: string; // already plural-formatted message
  onOpen: () => void;
}) {
  return (
    <Pressable
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={"فتح " + title + "، " + lessonsLabel}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingStart: 16,
        paddingEnd: 16,
        paddingVertical: 14,
        marginStart: 12,
        marginEnd: 12,
        borderStartWidth: 3,
        minHeight: 56,
      }}
    >
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={{ textAlign: "auto", flexWrap: "wrap" }}>{title}</Text>
        <Text style={{ textAlign: "auto" }}>{lessonsLabel}</Text>
      </View>
      <Text
        style={{ transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }] }}
        accessibilityElementsHidden
        importantForAccessibility="no"
      >
        {">"}
      </Text>
    </Pressable>
  );
}
// Verification record: ar screenshot, en screenshot,
// largest font both, screen-reader task both,
// plural counts 0/1/2/5/20 checked, icon decisions noted.`,
          explanation: {
            ar: "صف منطقي الاتجاه مرن الارتفاع بتسمية مركبة وسهم زخرفي مخفي عن قارئ شاشة، وسجل تحقق اتجاهين وخط وجمع.",
            en: "A logical-direction flexible-height row with composite label and decorative arrow hidden from screen readers, plus a two-direction, font, and plural verification record.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل فعل تسمية محددة ودور وحالة، ومهمة قارئ شاشة مكتملة على منصتين هي إثبات وصول.",
      "أهداف لمس وتباين وخط ديناميكي أقصى اختبارات إصدار لا تجميل لاحق بعد شكوى.",
      "رسائل مفاتيح وجمل كاملة وصيغ جمع عربية ست وأرقام محلية بنية تدويل من أول شاشة.",
      "`start`/`end` منطقية وأيقونات اتجاهية تنعكس وفيزيائية لا تنعكس بقرار موثق.",
      "عربية أولًا بوابة جودة: كسر `RTL` عطل مانع إصدار وفحص اتجاهين عند كل تخطيط.",
    ],
    takeawaysEn: [
      "Every action gets a specific label, role, and state; a screen-reader task completed on both platforms proves accessibility.",
      "Touch targets, contrast, and maximum dynamic type are release tests, not later polish after complaints.",
      "Message keys, full sentences, six Arabic plural forms, and local numbers are i18n architecture from the first screen.",
      "Logical start/end, directional icons mirroring and physical ones not, by documented decision.",
      "Arabic-first is a quality gate: RTL breakage blocks release, with two-direction checking at every layout change.",
    ],
    glossary: [
      {
        term: "Accessibility Label",
        definition: {
          ar: "تسمية وصول: نص يسمعه قارئ شاشة يصف فعل عنصر أو محتواه تحديدًا.",
          en: "Accessibility label: text a screen reader speaks describing an element's action or content specifically.",
        },
      },
      {
        term: "Dynamic Type",
        definition: {
          ar: "خط ديناميكي: احترام مقياس خط نظام المستخدم حتى أقصاه دون كسر تخطيط.",
          en: "Dynamic type: honoring the user's system font scale to its maximum without breaking layout.",
        },
      },
      {
        term: "Plural Categories",
        definition: {
          ar: "فئات جمع: صيغ عددية لغوية، ست في العربية، تحدد صياغة رسالة بحسب عدد.",
          en: "Plural categories: linguistic number forms, six in Arabic, determining message wording by count.",
        },
      },
      {
        term: "RTL",
        definition: {
          ar: "اتجاه يمين لليسار: تخطيط كامل يبدأ من يمين بخصائص بداية ونهاية منطقية.",
          en: "RTL: right-to-left direction, complete layout starting from the right with logical start/end properties.",
        },
      },
      {
        term: "Bidirectional Text",
        definition: {
          ar: "نص ثنائي اتجاه: خلط عربي وإنجليزي وأرقام بترتيب عرض صحيح وعزل مقاطع.",
          en: "Bidirectional text: mixing Arabic, English, and numbers in correct display order with segment isolation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-accessibility-i18n-rtl-demo.js
// Plain-JS simulation of RTL mirroring decisions and
// Arabic plural-category selection.

function mirrorDecision(icon) {
  const directional = ["back-arrow", "forward-arrow", "drawer-open", "send"];
  const physical = ["logo", "clock", "play", "map-pin"];
  if (directional.includes(icon)) return icon + ": mirror in RTL";
  if (physical.includes(icon)) return icon + ": never mirror (physical meaning)";
  return icon + ": decide and document in design system";
}

function arabicPluralCategory(count) {
  if (count === 0) return "zero: لا دروس";
  if (count === 1) return "one: درس واحد";
  if (count === 2) return "two: درسان";
  const mod100 = count % 100;
  if (mod100 >= 3 && mod100 <= 10) return "few: " + count + " دروس";
  if (mod100 >= 11 && mod100 <= 99) return "many: " + count + " درسًا";
  return "other: " + count + " درس";
}

function startEdge(isRTL) {
  return isRTL ? "right (start in RTL)" : "left (start in LTR)";
}

for (const icon of ["back-arrow", "logo", "clock", "send", "play"]) {
  console.log(mirrorDecision(icon));
}
for (const count of [0, 1, 2, 5, 20, 100]) {
  console.log("count " + count + " -> " + arabicPluralCategory(count));
}
console.log("marginStart lands on: " + startEdge(true) + " / " + startEdge(false));`,
    quiz: [
      {
        questionAr:
          "زر حذف بأيقونة فقط يسمعه قارئ شاشة «زر» دون فعل أو عنصر. ما الإصلاح المهني الكامل؟",
        questionEn:
          "A delete icon-only button is heard by a screen reader as 'button' with no action or item. What is the complete professional fix?",
        optionsAr: [
          "تكبير أيقونة حتى تبدو أوضح بصريًا",
          "تسمية محددة «حذف درس كذا» ودور زر وتلميح تراجع وهدف لمس كافٍ، وإثبات بمهمة قارئ شاشة على منصتين",
          "إضافة نص «حذف» صغير جدًا تحت أيقونة",
          "إخفاء زر حذف عن قارئ شاشة حتى لا يربك",
        ],
        optionsEn: [
          "Enlarge the icon so it looks clearer visually",
          "A specific 'Delete lesson X' label, button role, undo hint, sufficient touch target, proven by a screen-reader task on both platforms",
          "Add tiny 'Delete' text under the icon",
          "Hide the delete button from screen readers to avoid confusion",
        ],
        answer: 1,
        explanationAr:
          "دلالة فعل محددة وهدف لمس ومهمة مكتملة إثبات وصول. إخفاء وظيفة أو تجميل بصري يستبعد مستخدمًا كفيفًا من مهمة جوهرية.",
        explanationEn:
          "Specific action semantics, touch target, and a completed task prove accessibility. Hiding function or visual polish excludes a blind user from a core task.",
      },
      {
        questionAr:
          "واجهة عربية تستخدم `marginLeft` وسهم رجوع لا ينعكس، فتلتصق عناصر بحواف خاطئة ويشير سهم عكس فعل. ما الجذر والعلاج؟",
        questionEn:
          "Arabic UI uses marginLeft and a non-mirroring back arrow, so elements stick to wrong edges and the arrow points against its action. What is the root and cure?",
        optionsAr: [
          "اللغة العربية صعبة التخطيط بطبيعتها",
          "زيادة هوامش حتى يبدو كسر مقصودًا",
          "فرض اتجاه إنجليزي على مستخدم عربي لتوحيد شيفرة",
          "ترجمة نصوص فقط دون تخطيط منطقي؛ خصائص `start`/`end` وعكس أيقونات اتجاهية وبوابة فحص اتجاهين عند كل تغيير",
        ],
        optionsEn: [
          "Arabic is naturally hard to lay out",
          "Increase margins until breakage looks intentional",
          "Force English direction on Arabic users to unify code",
          "Translating texts only without logical layout; start/end properties, mirroring directional icons, and a two-direction checking gate at every change",
        ],
        answer: 3,
        explanationAr:
          "`RTL` تخطيط منطقي كامل لا ترجمة نصوص. بداية ونهاية وعكس واعٍ وفحص عربي أولًا يمنع كسرًا بنيويًا.",
        explanationEn:
          "RTL is complete logical layout, not text translation. Start/end, aware mirroring, and Arabic-first checking prevent structural breakage.",
      },
      {
        questionAr:
          "رسالة عدد دروس عربية بصيغتين فقط تنهار نحويًا عند درسين وأحد عشر درسًا. ما البنية الصحيحة؟",
        questionEn:
          "An Arabic lesson-count message with only two forms breaks grammatically at two and eleven lessons. What is the correct architecture?",
        optionsAr: [
          "تجنب عرض أعداد عربيًا نهائيًا",
          "استخدام صيغة إنجليزية مع ترجمة كلماتها",
          "رسائل جمل كاملة بفئات جمع عربية ست في مكتبة رسائل، واختبار أعداد 0 و1 و2 و5 و20 قبل إصدار",
          "عرض رقم فقط بلا اسم معدود",
        ],
        optionsEn: [
          "Avoid showing counts in Arabic entirely",
          "Use the English form with its words translated",
          "Full-sentence messages with six Arabic plural categories in a message library, testing counts 0, 1, 2, 5, and 20 before release",
          "Show number only without a counted noun",
        ],
        answer: 2,
        explanationAr:
          "العربية ست فئات جمع لا ثنائية إنجليزية. رسائل كاملة بفئات واختبار أعداد كاسرة يحفظان نحو واجهة جمهورك الأول.",
        explanationEn:
          "Arabic has six plural categories, not English binarity. Full messages with categories and breaking-count tests preserve your primary audience's UI grammar.",
      },
      {
        questionAr:
          "عند أكبر خط نظام تنقص نصوص وتتداخل أزرار فتستحيل مهمة جوهرية لمستخدم ضعيف بصر. ما الحكم والعلاج؟",
        questionEn:
          "At the largest system font, texts clip and buttons overlap making a core task impossible for a low-vision user. What is the judgment and cure?",
        optionsAr: [
          "مقبول، لأن أغلب مستخدمين بخط افتراضي",
          "تقييد خط تطبيق بتجاهل إعداد نظام",
          "عطل وصول مانع إصدار: تخطيط مرن بلا ارتفاعات جامدة واختبار أقصى تكبير عربيًا وإنجليزيًا بمهمة كاملة قبل إصدار",
          "تصغير خط أساسي حتى يعوض تكبيرًا",
        ],
        optionsEn: [
          "Acceptable, because most users use default font",
          "Cap app font by ignoring system setting",
          "A release-blocking accessibility bug: flexible layout without rigid heights and maximum-scaling testing in Arabic and English with a complete task before release",
          "Shrink base font to compensate for scaling",
        ],
        answer: 0,
        explanationAr:
          "خط ديناميكي أقصى احتياج فعلي لا حالة نادرة. مرونة تخطيط واختبار مهمة عند أقصى تكبير شرط إصدار عربي أولًا.",
        explanationEn:
          "Maximum dynamic type is a real need, not a rare case. Layout flexibility and task testing at maximum scaling are an Arabic-first release condition.",
      },
    ],
  },
  {
    slug: "react-native-capstone-production-app",
    titleAr:
      "المشروع الختامي: تطبيق `React Native` إنتاجي بمعايير قبول قابلة للقياس وسلّم تقييم من مئة نقطة",
    titleEn:
      "Capstone: a production React Native app with measurable acceptance criteria and a hundred-point rubric",
    summaryAr:
      "مشروع ختامي يجمع دورة `React Native` كلها في نظام واحد متماسك: تطبيق إنتاجي بمصادقة آمنة بلا أسرار في حزمة، وبيانات تعمل دون اتصال وتزامن عند عودة شبكة، وتنقل وحالة منضبطين، وحركة وإيماءات على خيط واجهة، وأذونات بمسارات رفض كريمة، واختبارات وحدة ومكون وتكامل بتغطية مستهدفة معلنة، وميزانيات أداء مقاسة على جهاز مرجعي، ووصول واتجاه عربي كاملين بمهمة قارئ شاشة، وخط `EAS` يبني إصدارًا موقعًا ويطرح تحديثًا مرحليًا بمراقبة أعطال، وقائمة متجر صادقة. معايير قبول هنا أرقام وعتبات وأدلة يعيد مراجع فحصها، وسلّم موزون من مئة نقطة بأدلة مطلوبة وخصومات صريحة معلنة قبل تقييم على نمط مشروعي `Flutter` و`Node` الختاميين، وخاتمة صادقة بقرار مهني بين `React Native` و`Flutter` بحسب سياقك لا حماس قبلي. وكل ذلك بأمثلة أصلية حديثة وتمارين عملية وقياسات قابلة إعادة فحص تربط فهمًا نظريًا بقرار إنتاجي مسؤول في تطبيق حقيقي يخدم مستخدمين فعليين يوميًا بثقة واستمرارية مهنية كاملة.",
    summaryEn:
      "A capstone gathering the whole React Native course into one coherent system: a production app with secure authentication and no secrets in the bundle, data working offline and synchronizing when network returns, disciplined navigation and state, motion and gestures on the UI thread, permissions with graceful denial paths, unit, component, and integration tests at declared coverage targets, performance budgets measured on a reference device, complete accessibility and Arabic direction with a screen-reader task, an EAS pipeline building a signed release and rolling out updates staged with crash monitoring, and an honest store listing. Acceptance criteria here are numbers, thresholds, and evidence a reviewer re-checks, with a weighted hundred-point rubric, required evidence, and explicit deductions declared before grading, modeled on the Flutter and Node capstones, closing with an honest career decision between React Native and Flutter by your context, not tribal enthusiasm.",
    duration: "140 دقيقة",
    source: "https://reactnative.dev/docs/getting-started",
    prerequisitesAr: [
      "إتمام وحدات `React Native` الثلاث كلها: مكونات وتنقل وحالة وبيانات في الأوليين، وإنتاج كامل في هذه الوحدة.",
      "قدرة على تشغيل اختبارات وبناء `EAS` معاينة وإنتاج ومراقبة أعطال، لأن تقييمًا بأدلة قابلة لإعادة تشغيل لا عرض مرئي.",
      "حسابا متجر أو خطة صادقة لرسوم ومراجعة واختبار مغلق، أو بناء موقع جاهز ووثائق إصدار إن بقي نشر خطوة تالية معلنة.",
    ],
    prerequisitesEn: [
      "All three React Native units completed: components, navigation, state, and data in the first two; full production in this unit.",
      "Ability to run tests, EAS preview and production builds, and crash monitoring, because grading uses re-runnable evidence, not visual presentation.",
      "Both store accounts or an honest plan for fees, review, and closed testing, or a signed ready build and release documentation if publishing is a declared next step.",
    ],
    objectivesAr: [
      "بناء تطبيق متماسك بمعمارية طبقات وتنقل وحالة منضبطين لا حلول متناثرة لكل شاشة.",
      "دمج مصادقة آمنة وبيانات دون اتصال بمزامنة بلا فقدان أو تكرار وبلا سر خادم في حزمة.",
      "إثبات جودة باختبارات وتغطية مستهدفة وميزانيات أداء مقاسة وخط بناء أخضر قابل لإعادة تشغيل.",
      "إتمام وصول واتجاه عربي وأذونات وحركة بمعايير مهام حقيقية لا فحص خصائص.",
      "إصدار عبر `EAS` بطرح مرحلي ومراقبة أعطال وقائمة صادقة، وتقييم ذاتي بسلّم موزون قبل تسليم.",
    ],
    objectivesEn: [
      "Build a coherent app with layered architecture and disciplined navigation and state, not scattered per-screen solutions.",
      "Integrate secure authentication and offline data with synchronization without loss or duplication and no server secret in the bundle.",
      "Prove quality with tests, coverage targets, measured performance budgets, and a green re-runnable build pipeline.",
      "Complete accessibility, Arabic direction, permissions, and motion by real-task criteria, not property inspection.",
      "Release via EAS with staged rollout, crash monitoring, and honest listing, self-assessing with the weighted rubric before submission.",
    ],
    explanationAr: [
      "المشروع الختامي محاكاة مصغرة لهندسة تطبيق إنتاجي: نظام واحد تتسق فيه قرارات دورة كاملة، ولا يكفي مسار سعيد يعمل مرة على جهازك، بل يصمد أمام شبكة تنقطع ومستخدم يرفض إذنًا وخط عربي مكبر وقارئ شاشة ومراجع يسأل أين دليل. نطاق مقترح تطبيق مكتبة تعلم شخصية — حساب ودروس وتقدم وتنزيل دون اتصال وبحث وتذكير مراجعة ومسح رمز — أو نطاق مكافئ متفق عليه فيه مصادقة وبيانات شبكية وتخزين محلي وميزة إذن وحركة ذات معنى وقائمة طويلة. ألفة نطاق مقصودة: تقييم على جودة هندسة لا غرابة فكرة، وكل محور سلّم يقابل درسًا ترجع إليه عند تعثر.",
      "منتج أول معمارية وبيانات متماسكة: طبقات عرض وحالة ومجال وبيانات بحدود واضحة، وتنقل بمكدس وتبويبات وروابط عميقة حيث تناسب، وإدارة حالة واحدة مبررة تطبق باتساق، وواجهة برمجية حقيقية أو محاكاة موثقة عقد، وتخزين محلي يعرض آخر بيانات معروفة دون اتصال ويزامن عند عودة شبكة بلا فقدان أو تكرار مع حل تعارض موثق، ومصادقة برموز قصيرة وتحديث آمن في تخزين آمن منصة وبلا سر خادم في حزمة، وحذف حساب داخل تطبيق. أخطاء شبكة وخادم تترجم حالات واجهة تحميل وفراغ وخطأ قابل إعادة، لا شاشات بيضاء. بيئات تطوير ومعاينة وإنتاج منفصلة إعدادات وقنوات كما تعلمت، فلا اختبار على بيانات حقيقية ولا بناء متجر يشير لبيئة وهمية.",
      "منتج ثانٍ أدلة جودة لا ادعاءات: اختبارات وحدة لمنطق مجال وحالة وآلات حالات إذن وقرارات شحن، واختبارات مكون لشاشات جوهرية بحالاتها الأربع، واختبار تكامل واحد على الأقل لمهمة كاملة كدخول وفتح درس دون اتصال، وتغطية مستهدفة معلنة لمنطق حرج لا مطاردة نسبة شاملة تافهة، وكلها خضراء في خط أنابيب عند كل دفع مع فحص أنواع وتنسيق. ميزانيات أداء مقاسة بناء إصدار على جهاز مرجعي متوسط: زمن أول تفاعل، ومعدلا خيطين أثناء تمرير وحركة، وحجم تنزيل. بناء إنتاج موقع من `EAS` برقم إصدار وبناء متزايد ووسم شيفرة وملاحظات، وتحديث هوائي معاينة مجرب وتراجع متدرب عليه. عمل بلا دليل قابل إعادة تشغيل لا يأخذ نقاط محوره مهما بدا مقنعًا في عرض؛ قاعدة سلّم أولى وأقسى وأعدل.",
      "منتج ثالث جاهزية مستخدم ومتجر ومهنة: وصول كامل بمهمة قارئ شاشة منصتين وأهداف لمس وخط مكبر وتباين وتقليل حركة، واتجاه عربي كامل برسائل مفاتيح وصيغ جمع وبداية ونهاية، وأذونات سياقية ورفض رشيق وبدائل، وحركة خيط واجهة بميزانية إطار، وقائمة متجر صادقة وتصريحات خصوصية مطابقة وطرح مرحلي ومراقبة أعطال بتنبيهات. معايير قبول أرقام وعتبات وأدلة يعيد مراجع فحصها بأمر أو بناء أو تقرير، وسلّم يوزع مئة نقطة على محاور أولويات إنتاج حقيقية ويعلن خصومات أخطاء هيكلية قبل تقييم فتصلحها قبل تسليم. ابدأ بشريحة عمودية مكتملة — دخول وقائمة دروس من شبكة وتخزين واختبار وبناء معاينة — ثم وسّع فوق أساس مثبت، وخاتمة قرار `React Native` مقابل `Flutter` بسياق مهارات وسوق وفريق لا ولاء قبلي.",
    ],
    explanationEn: [
      "The capstone is a miniature simulation of production app engineering: one system where a whole course's decisions cohere, where a happy path working once on your machine is not enough, and where work withstands a dropping network, a user denying permission, enlarged Arabic font, a screen reader, and a reviewer asking where evidence is. Suggested domain is a personal learning-library app—account, lessons, progress, offline download, search, review reminder, and code scanning—or an equivalent agreed domain with authentication, network data, local storage, a permission feature, meaningful motion, and a long list. Domain familiarity is deliberate: grading targets engineering quality, not idea novelty, and every rubric axis maps to a lesson you return to when stuck.",
      "First product is coherent architecture and data: presentation, state, domain, and data layers with clear boundaries; navigation with stack, tabs, and deep links where fitting; one justified state approach applied consistently; a real API or contract-documented mock; local storage showing last known data offline and synchronizing when network returns without loss or duplication with documented conflict resolution; authentication with short tokens and secure refresh in platform secure storage and no server secret in the bundle; and in-app account deletion. Network and server errors translate into loading, empty, and retryable-error interface states, not white screens. Development, preview, and production environments have separated configuration and channels as you learned, so no testing on real data and no store build pointing at a fake environment.",
      "Second product is quality evidence, not claims: unit tests for domain logic, state, permission state machines, and shipping decisions; component tests for core screens in their four states; at least one integration test for a complete task like sign-in and opening a lesson offline; declared coverage targets for critical logic, not chasing a trivial overall percentage; all green in a pipeline on every push with type checking and formatting. Performance budgets measured in a release build on a mid-range reference device: time to interactive, both thread rates during scrolling and motion, and download size. A signed production build from EAS with version, increasing build number, code tag, and notes, plus a tried preview OTA update and rehearsed rollback. Work without re-runnable evidence earns no axis points however convincing in presentation; the rubric's first, harshest, fairest rule.",
      "Third product is user, store, and career readiness: complete accessibility with a two-platform screen-reader task, touch targets, enlarged font, contrast, and reduced motion; complete Arabic direction with message keys, plural forms, and start/end; contextual permissions with graceful denial and alternatives; UI-thread motion within frame budget; honest store listing, matching privacy declarations, staged rollout, and crash monitoring with alerts. Acceptance criteria are numbers, thresholds, and evidence a reviewer re-checks by command, build, or report, and the rubric distributes one hundred points over real production-priority axes, declaring structural-error deductions before grading so you fix them before submission. Start with one complete vertical slice—sign-in, a lesson list from network and storage, a test, and a preview build—then expand on a proven foundation, closing with a React Native versus Flutter decision by skills, market, and team context, not tribal loyalty.",
    ],
    sections: [
      {
        title: {
          ar: "مواصفة ومعايير قبول قابلة للقياس وإعادة فحص",
          en: "Specification and measurable, re-checkable acceptance criteria",
        },
        paragraphs: {
          ar: [
            "ثبّت مواصفة قبل شيفرة: نطاق ومستخدمون وثلاث مهام جوهرية على الأقل، وشاشات وبيانات ومصدر واجهة، وميزة إذن وميزة دون اتصال وحركة ذات معنى وقائمة طويلة، وبيئات ثلاث وإعداد كل منها. ارسم حدود طبقات: عرض لا يعرف شبكة، وحالة تنسق تحميل وبيانات وخطأ، ومستودعات تخفي مصدر شبكة أو تخزين خلف واجهة، ونماذج مجال بلا تفاصيل ترميز متسربة. كل مهمة جوهرية حالاتها الأربع مصممة قبل شاشتها، وكل شاشة تسميات وصول واتجاه عربي من أول بناء لا ترقيع أخير. مواصفة مكتوبة تمنع توسع نطاق صامتًا يأكل وقت جودة واختبار وإصدار.",
            "ابدأ بشريحة عمودية مكتملة قبل توسع: دخول وقائمة دروس تجلب وتخزن وتعرض دون اتصال، باختبار وحدة ومكون وبناء معاينة وخط أنابيب أخضر. شريحة تثبت طبقات مبكرًا تكشف صعوبات مصادقة وتخزين واختبار وبناء وهي رخيصة، بينما عشر شاشات هيكلية بلا بيانات حقيقية تنهار عند أول انقطاع. معايير قبول تالية أرقام وعتبات وأدلة يعيد مراجع فحصها دون ثقة بكلامك: تغطية منطق حرج، وميزانيات أداء جهاز مرجعي، ومهمة قارئ شاشة منصتين، وطرح مرحلي ومراقبة. جدول يربط كل معيار بعتبته ودليل تحققه صراحة، فلا منطقة رمادية عند تقييم.",
          ],
          en: [
            "Fix the specification before code: domain, users, at least three core tasks; screens, data, and API source; a permission feature, offline feature, meaningful motion, and a long list; and three environments with each configuration. Draw layer boundaries: presentation knowing no network, state coordinating loading, data, and error, repositories hiding network or storage source behind an interface, and domain models without leaking encoding details. Every core task has its four states designed before its screen, and every screen has accessibility labels and Arabic direction from first build, not final patching. A written specification prevents silent scope expansion eating quality, testing, and release time.",
            "Start with one complete vertical slice before expansion: sign-in and a lesson list fetched, stored, and shown offline, with unit and component tests, a preview build, and a green pipeline. A slice proving layers early exposes authentication, storage, testing, and build difficulties while cheap, whereas ten skeletal screens without real data collapse at first disconnection. Following acceptance criteria are numbers, thresholds, and evidence a reviewer re-checks without trusting your word: critical-logic coverage, reference-device performance budgets, a two-platform screen-reader task, staged rollout, and monitoring. The table ties each criterion explicitly to threshold and verification evidence, leaving no gray zone at grading.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// docs/capstone-spec.ts — fixed before code, graded as written.
export const capstoneSpec = {
  domain: "personal learning library (or agreed equivalent)",
  coreTasks: [
    "sign in securely; session survives restart; delete account in-app",
    "browse/search lessons from API; last known data offline; sync on reconnect",
    "open lesson, track progress, download offline, scan code by permission",
  ],
  architecture: "presentation -> state -> domain -> repositories",
  environments: ["development", "preview", "production"],
  verticalSliceFirst:
    "sign-in + lesson list (API + cache + offline) + tests + preview build",
  everyCoreScreen: ["loading", "data", "empty", "retryable error"],
  definitionOfDone: [
    "states designed", "semantics labeled", "RTL checked ar+en",
    "tests written", "pipeline green", "docs updated",
  ],
} as const;

// Acceptance thresholds (evidence re-checked by reviewer):
// tests: critical logic coverage >= 80%, core screens tested
//   in 4 states, >= 1 integration task, pipeline green
// performance: TTI <= 2000ms cold median, reference device;
//   scroll/motion UI+JS threads at refresh rate; size budget met
// accessibility: core task by VoiceOver AND TalkBack unaided;
//   largest font, reduced motion, 48pt targets pass
// release: signed EAS production build, staged rollout plan,
//   crash monitoring rehearsed, listing/declarations matched`,
          explanation: {
            ar: "مواصفة مثبتة بمهام وطبقات وشريحة عمودية وحالات أربع، وعتبات قبول رقمية لتغطية وأداء ووصول وإصدار يعيد مراجع فحصها.",
            en: "A fixed specification with tasks, layers, vertical slice, and four states, plus numeric acceptance thresholds for coverage, performance, accessibility, and release a reviewer re-checks.",
          },
          expectedOutput:
            "A reviewer can verify every threshold by command, build, report, or task performance without trusting presentation claims.",
        },
        table: {
          title: {
            ar: "جدول معايير قبول: عتبة ودليل تحقق",
            en: "Acceptance criteria table: threshold and verification evidence",
          },
          headers: {
            ar: ["المعيار", "العتبة", "دليل تحقق", "فشل يعني"],
            en: [
              "Criterion",
              "Threshold",
              "Verification evidence",
              "Failure means",
            ],
          },
          rows: [
            {
              cellsAr: [
                "مصادقة وأمن",
                "رموز آمنة وحذف حساب وبلا سر حزمة",
                "فحص حزمة مفكوكة ومسار حذف",
                "خصم هيكلي معلن",
              ],
              cellsEn: [
                "Authentication and security",
                "Secure tokens, account deletion, no bundle secret",
                "Unpacked-bundle inspection, deletion flow",
                "Declared structural deduction",
              ],
            },
            {
              cellsAr: [
                "دون اتصال ومزامنة",
                "آخر بيانات تعرض وتزامن بلا فقدان",
                "قطع شبكة وتعديل وعودة وفحص",
                "محور بيانات بلا نقاط كاملة",
              ],
              cellsEn: [
                "Offline and sync",
                "Last data shows, syncs without loss",
                "Disconnect, edit, reconnect, inspect",
                "Data axis without full points",
              ],
            },
            {
              cellsAr: [
                "اختبارات وتغطية",
                "منطق حرج 80% وتكامل مهمة",
                "تقرير تغطية وخط أنابيب أخضر",
                "أدلة جودة غير مقبولة",
              ],
              cellsEn: [
                "Tests and coverage",
                "Critical logic 80%, task integration",
                "Coverage report, green pipeline",
                "Quality evidence not accepted",
              ],
            },
            {
              cellsAr: [
                "أداء",
                "تفاعل ثانيتين وخيوط بمعدل تحديث",
                "قياس بارد وسيطي جهاز مرجعي",
                "ميزانية مخترقة بلا خطة إصلاح",
              ],
              cellsEn: [
                "Performance",
                "Interactive 2s, threads at refresh rate",
                "Cold median reference-device measurement",
                "Budget breached without repair plan",
              ],
            },
            {
              cellsAr: [
                "وصول وعربية",
                "مهمة قارئ منصتين وخط أقصى",
                "تنفيذ مهمة ولقطات اتجاهين",
                "جاهزية مستخدم ناقصة",
              ],
              cellsEn: [
                "Accessibility and Arabic",
                "Reader task both platforms, max font",
                "Task performance, two-direction screenshots",
                "Incomplete user readiness",
              ],
            },
            {
              cellsAr: [
                "إصدار ومتجر",
                "بناء موقع وطرح مرحلي ومراقبة",
                "سجل بناء ولوحة أعطال وقائمة",
                "إصدار غير قابل تدقيق",
              ],
              cellsEn: [
                "Release and store",
                "Signed build, staged rollout, monitoring",
                "Build log, crash dashboard, listing",
                "Unauditable release",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شريحة عمودية قبل توسع أفقي",
            en: "Warning: vertical slice before horizontal expansion",
          },
          body: {
            ar: "عشر شاشات هيكلية بلا مصادقة وبيانات واختبار وبناء أساس وهمي ينهار عند أول تكامل حقيقي. شريحة واحدة مكتملة عبر كل طبقات تثبت معمارية مبكرًا، ثم توسع فوق مثبت أسرع وأأمن من إعادة كتابة متأخرة.",
            en: "Ten skeletal screens without authentication, data, tests, and build are a fake foundation collapsing at first real integration. One complete slice through every layer proves architecture early, then expansion on proven ground is faster and safer than late rewriting.",
          },
        },
      },
      {
        title: {
          ar: "سلّم موزون مئة نقطة: أوزان وأدلة وخصومات صريحة",
          en: "Weighted hundred-point rubric: weights, evidence, and explicit deductions",
        },
        paragraphs: {
          ar: [
            "سلّم يوزع مئة نقطة على سبعة محاور أولويات إنتاج حقيقية: معمارية وتنقل وحالة 15، ومصادقة وأمن 10، وبيانات دون اتصال ومزامنة 15، واختبارات وجودة 15، وأداء وحركة 10، ووصول وعربية وأذونات 15، وإصدار `EAS` ومتجر ووثائق 20. لكل محور أدلة مطلوبة معلنة في جدول؛ عمل بلا دليل قابل إعادة تشغيل لا يأخذ نقاط محوره مهما بدا مقنعًا في عرض. خصومات صريحة لأخطاء هيكلية — سر خادم في حزمة، واختبار على بيانات إنتاج، وبناء متجر ببيئة وهمية، وغياب حالات خطأ، وادعاءات متجر كاذبة، وتحديث هوائي متجاوز مراجعة — معلنة قبل تقييم بقيم محددة فتصلحها قبل تسليم بدل مفاجأة درجة.",
            "قبل تسليم راجع عملك كخصم بسلّم نفسه: شغّل اختبارات وخط أنابيب من نسخة نظيفة، وافصل شبكة واختبر دون اتصال ومزامنة، وارفض كل إذن، وكبّر خط لأقصاه، وقلّب لغة عربيًا وإنجليزيًا، ونفّذ مهمة قارئ شاشة منصتين، وابحث في حزمة إصدار مفكوكة عن أسرار، وتحقق رقم بناء ووسم وملاحظات وتصريحات، وتدرّب تراجع تحديث على معاينة. وثّق كل نتيجة وإصلاح في ملف مراجعة ذاتية مرفق؛ مراجع يرى أدلة وخصومات أصلحتها بنفسك يثق ببقية عملك أكثر من عرض لامع بلا فحوص. جدول تالٍ سلّم كامل بأوزانه وأدلته وخصوماته.",
          ],
          en: [
            "The rubric distributes one hundred points over seven real production-priority axes: architecture, navigation, and state 15; authentication and security 10; offline data and synchronization 15; tests and quality 15; performance and motion 10; accessibility, Arabic, and permissions 15; and EAS release, store, and documentation 20. Each axis has required evidence declared in the table; work without re-runnable evidence earns no axis points however convincing in presentation. Explicit deductions for structural errors—a server secret in the bundle, testing on production data, a store build with fake environment, missing error states, false store claims, and a review-bypassing OTA update—are declared before grading at specified values so you fix them before submission instead of grade surprise.",
            "Before submission, review your work as a hostile reviewer with the same rubric: run tests and pipeline from a clean copy, disconnect network and test offline and sync, deny every permission, maximize font, flip language Arabic and English, perform a screen-reader task on both platforms, search the unpacked release bundle for secrets, verify build number, tag, notes, and declarations, and rehearse update rollback on preview. Document every result and fix in an attached self-review file; a reviewer seeing evidence and deductions you fixed yourself trusts the rest of your work more than a glossy presentation without checks. The following table is the complete rubric with weights, evidence, and deductions.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// Self-review checklist (rubric order, largest
// deductions first). Attach results to the submission.
export const selfReview = [
  "scan unpacked release bundle for secrets: none found",
  "confirm production environment in build log + info screen",
  "clean-copy pipeline: types, lint, tests, coverage green",
  "offline: disconnect, edit, reconnect, verify sync no loss",
  "deny camera/location/notifications: alternatives work",
  "largest font + reduced motion: core task completes",
  "Arabic and English screenshots compared, RTL intact",
  "VoiceOver and TalkBack core task unaided, both pass",
  "performance: cold TTI median + thread rates recorded",
  "preview OTA update + rollback rehearsed, time recorded",
  "listing, privacy declarations, demo account verified",
  "version, build number, code tag, release notes bound",
] as const;

// Scoring rule: axis points require attached evidence.
// A claim without a command, build, report, or task
// recording earns zero for that axis, however polished.`,
          explanation: {
            ar: "مراجعة خصم ذاتية بترتيب أكبر خصومات أولًا وأدلة قابلة إعادة تشغيل، فتحول مفاجآت تقييم إلى إصلاحات هادئة قبل تسليم.",
            en: "Hostile self-review ordered by largest deductions first with re-runnable evidence, turning grading surprises into quiet pre-submission fixes.",
          },
          expectedOutput:
            "An attached self-review with evidence per axis and structural deductions found and fixed before grading.",
        },
        table: {
          title: {
            ar: "سلّم تقييم: أوزان وأدلة وخصومات معلنة",
            en: "Capstone rubric: weights, evidence, and declared deductions",
          },
          headers: {
            ar: ["المحور والوزن", "أدلة مطلوبة", "خصومات صريحة معلنة"],
            en: [
              "Axis and weight",
              "Required evidence",
              "Declared explicit deductions",
            ],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وتنقل وحالة 15",
                "طبقات حدود وحالة واحدة وروابط عميقة مجربة",
                "حالة متناثرة لكل شاشة: حتى -8",
              ],
              cellsEn: [
                "Architecture, navigation, state 15",
                "Layer boundaries, one state approach, tested deep links",
                "Scattered per-screen state: up to -8",
              ],
            },
            {
              cellsAr: [
                "مصادقة وأمن 10",
                "رموز آمنة وحذف حساب وفحص حزمة",
                "سر خادم في حزمة: -15 وتصحيح إلزامي",
              ],
              cellsEn: [
                "Authentication and security 10",
                "Secure tokens, account deletion, bundle inspection",
                "Server secret in bundle: -15, mandatory repair",
              ],
            },
            {
              cellsAr: [
                "بيانات دون اتصال 15",
                "قطع شبكة ومزامنة بلا فقدان موثقة",
                "فقدان أو تكرار صامت: حتى -10",
              ],
              cellsEn: [
                "Offline data 15",
                "Documented disconnect and lossless sync",
                "Silent loss or duplication: up to -10",
              ],
            },
            {
              cellsAr: [
                "اختبارات وجودة 15",
                "تغطية حرجة 80% وتكامل وخط أخضر",
                "بلا اختبار تكامل أو خط أحمر: حتى -10",
              ],
              cellsEn: [
                "Tests and quality 15",
                "Critical coverage 80%, integration, green pipeline",
                "No integration test or red pipeline: up to -10",
              ],
            },
            {
              cellsAr: [
                "أداء وحركة 10",
                "ميزانيات جهاز مرجعي وخيوط مقاسة",
                "قياس تطوير أو محاكي فقط: حتى -6",
              ],
              cellsEn: [
                "Performance and motion 10",
                "Reference-device budgets, measured threads",
                "Dev or simulator measurement only: up to -6",
              ],
            },
            {
              cellsAr: [
                "وصول وعربية وأذونات 15",
                "مهمة قارئ منصتين واتجاهان ورفض أذونات",
                "كسر عربي أو مهمة قارئ فاشلة: حتى -10",
              ],
              cellsEn: [
                "Accessibility, Arabic, permissions 15",
                "Reader task both platforms, two directions, denial paths",
                "Broken Arabic or failed reader task: up to -10",
              ],
            },
            {
              cellsAr: [
                "إصدار ومتجر ووثائق 20",
                "بناء موقع وطرح ومراقبة وقائمة صادقة",
                "بيئة وهمية أو ادعاء كاذب أو تجاوز مراجعة: -15",
              ],
              cellsEn: [
                "Release, store, documentation 20",
                "Signed build, rollout, monitoring, honest listing",
                "Fake environment, false claim, or review bypass: -15",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خصومات معلنة قبل تقييم بلا مفاجآت بعده",
            en: "Security: deductions declared before grading, no surprises after",
          },
          body: {
            ar: "سر في حزمة أو اختبار على إنتاج أو ادعاء متجر كاذب أخطاء يعرف طالب ثمنها سلفًا من سلّم فيصلحها قبل تسليم بدل اكتشافها درجة. إعلان مسبق عدالة تقييم وأداة تعليم معًا: يجعل أولويات هندسة صريحة قابلة اتباع.",
            en: "A secret in the bundle, testing on production, or a false store claim are errors whose price students know in advance from the rubric, fixing them before submission instead of discovering them in the grade. Prior declaration is both grading fairness and a teaching tool: it makes engineering priorities explicit and followable.",
          },
        },
      },
      {
        title: {
          ar: "قرار مهني صادق: `React Native` أم `Flutter` لسياقك؟",
          en: "An honest career decision: React Native or Flutter for your context?",
        },
        paragraphs: {
          ar: [
            "بعد إتمام دورة كاملة، قرار إطار تالٍ لا يبنى ولاء قبليًا بل سياقًا: مهارات فريق حالية، وسوق عمل مستهدف، وطبيعة منتج، ونظام بيئي مكتبات، وأفق صيانة. `React Native` يتألق حيث فريق `React` و`TypeScript` وويب قائم يعيد استخدام مهارات ومنطق ومكونات مفاهيمية، وحيث واجهات أصلية المنصة ومكتبات `JavaScript` واسعة أولوية، وخبرة ويب تنتقل لجوال بسرعة. `Flutter` يتألق حيث فريق يبدأ من صفر جوال ويريد محرك رسم موحدًا وتحكم بكسل متسقًا عبر منصات ولغة `Dart` منضبطة وأداء رسم متوقعًا. كلا إطارين إنتاجي ناضج بشركات كبرى وتطبيقات ناجحة؛ ادعاء تفوق مطلق لأحدهما تسويق لا هندسة.",
            "قارن بعوامل قابلة فحص في سوقك: إعلانات وظائف مدينتك وعن بعد بمهاراتك، ورواتب وطلب فعلي لا منشورات حماسية، ومكتبات تحتاجها ميزات منتجك وحالة صيانتها في كل نظام، وحاجة وحدات أصلية مخصصة، وتجربة فريقك وسرعة توظيف، وخطة منتج ويب وسطح مكتب مرافقة. مشروعك الختامي نفسه دليل محفظة: تطبيق إنتاجي موثق بأدلة واختبارات وإصدار أقوى في مقابلة من قائمة تقنيات. ومهارات عابرة إطار — معمارية وحالة وبيانات دون اتصال واختبار وأداء ووصول و`RTL` وإصدار متجر — تنتقل معك لأي إطار تالٍ، فاستثمارك الحقيقي انضباط إنتاج لا حفظ واجهات مكتبة. اختر بسياق موثق وراجع قرارًا عند تغير سياق، لا عند كل موجة حماس.",
          ],
          en: [
            "After completing a full course, the next framework decision builds not on tribal loyalty but context: current team skills, target job market, product nature, library ecosystem, and maintenance horizon. React Native shines where an existing React, TypeScript, and web team reuses skills, logic, and conceptual components, where platform-native interfaces and the vast JavaScript library ecosystem are priorities, and web experience transfers to mobile quickly. Flutter shines where a team starts from zero mobile wanting a unified rendering engine, consistent pixel control across platforms, disciplined Dart language, and predictable rendering performance. Both frameworks are production-mature with major companies and successful apps; claiming absolute superiority for either is marketing, not engineering.",
            "Compare by checkable factors in your market: job postings in your city and remote matching your skills, actual salaries and demand not enthusiastic posts, libraries your product features need and their maintenance state in each ecosystem, custom native-module needs, team experience and hiring speed, and accompanying web and desktop product plans. Your capstone itself is portfolio evidence: a documented production app with evidence, tests, and release is stronger in an interview than a technology list. Framework-crossing skills—architecture, state, offline data, testing, performance, accessibility, RTL, and store release—transfer with you to any next framework, so your real investment is production discipline, not memorizing library APIs. Choose by documented context and revisit the decision when context changes, not at every enthusiasm wave.",
          ],
        },
        code: {
          language: "ts",
          snippet: `export type CareerContext = {
  teamHasReactTypeScript: boolean;
  teamStartsFromZeroMobile: boolean;
  needsPixelIdenticalUi: boolean;
  needsVastJsEcosystem: boolean;
  localMarketRnDemand: number; // 0..10 from real postings
  localMarketFlutterDemand: number;
};

export function frameworkGuidance(ctx: CareerContext): string {
  let rn = ctx.localMarketRnDemand;
  let flutter = ctx.localMarketFlutterDemand;
  if (ctx.teamHasReactTypeScript) rn += 3;
  if (ctx.needsVastJsEcosystem) rn += 2;
  if (ctx.teamStartsFromZeroMobile) flutter += 2;
  if (ctx.needsPixelIdenticalUi) flutter += 3;
  if (Math.abs(rn - flutter) <= 2) {
    return "Close call: build the same vertical slice in both, " +
      "measure team speed and library fit, then decide.";
  }
  return rn > flutter
    ? "React Native fits this context; revisit if context changes."
    : "Flutter fits this context; revisit if context changes.";
}
// Honest rule: both frameworks ship production apps at scale.
// Decide by team, market, product, and ecosystem evidence,
// never by tribal enthusiasm or a single benchmark post.`,
          explanation: {
            ar: "دالة إرشاد سياقية توزن فريقًا وسوقًا ومنتجًا ونظامًا بيئيًا، وتوصي بشريحة مقارنة عند تقارب بدل حسم قبلي.",
            en: "A contextual guidance function weighing team, market, product, and ecosystem, recommending a comparison slice when close instead of tribal verdict.",
          },
          expectedOutput:
            "Guidance follows documented context scores; close calls trigger a measured vertical-slice comparison in both frameworks.",
        },
        table: {
          title: {
            ar: "جدول قرار مهني: سياق وإطار أنسب غالبًا",
            en: "Career decision table: context and usually-fitting framework",
          },
          headers: {
            ar: ["السياق", "يميل إلى", "السبب", "تحقق قبل حسم"],
            en: ["Context", "Leans toward", "Reason", "Verify before deciding"],
          },
          rows: [
            {
              cellsAr: [
                "فريق `React` وويب قائم",
                "`React Native`",
                "مهارات ومنطق يعاد استخدامهما",
                "مكتبات جوال لازمة وصيانتها",
              ],
              cellsEn: [
                "Existing React and web team",
                "React Native",
                "Skills and logic reuse",
                "Needed mobile libraries and maintenance",
              ],
            },
            {
              cellsAr: [
                "بدء جوال من صفر",
                "`Flutter` غالبًا",
                "محرك موحد ولغة منضبطة واحدة",
                "سوق وظائف محلي فعلي",
              ],
              cellsEn: [
                "Starting mobile from zero",
                "Often Flutter",
                "Unified engine, one disciplined language",
                "Actual local job market",
              ],
            },
            {
              cellsAr: [
                "واجهة بكسل متطابقة منصات",
                "`Flutter`",
                "رسم ذاتي متسق عبر أجهزة",
                "حاجة إحساس أصلي منصة",
              ],
              cellsEn: [
                "Pixel-identical cross-platform UI",
                "Flutter",
                "Consistent self-rendering across devices",
                "Need for platform-native feel",
              ],
            },
            {
              cellsAr: [
                "نظام `JavaScript` بيئي واسع",
                "`React Native`",
                "مكتبات وخبرة ويب منتقلة",
                "جودة مكتبات جوال محددة",
              ],
              cellsEn: [
                "Vast JavaScript ecosystem need",
                "React Native",
                "Libraries and transferred web expertise",
                "Specific mobile library quality",
              ],
            },
            {
              cellsAr: [
                "سوق محلي يطلب أحدهما بوضوح",
                "المطلوب سوقيًا",
                "توظيف ودخل عامل حقيقي",
                "إعلانات ورواتب موثقة لا حماس",
              ],
              cellsEn: [
                "Local market clearly demands one",
                "The market-demanded one",
                "Hiring and income are real factors",
                "Documented postings and salaries, not enthusiasm",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: انضباط إنتاج ينتقل بين أطر",
            en: "Note: production discipline transfers between frameworks",
          },
          body: {
            ar: "معمارية وحالة وبيانات دون اتصال واختبار وأداء ووصول واتجاه عربي وإصدار متجر مهارات تعيش أطول من أي واجهة مكتبة. مشروع ختامي موثق بأدلة يثبتها في مقابلة أقوى من ادعاء إتقان إطار بلا منتج منشور أو قابل فحص.",
            en: "Architecture, state, offline data, testing, performance, accessibility, Arabic direction, and store release are skills outliving any library API. A documented capstone with evidence proves them in an interview stronger than claiming framework mastery without a published or inspectable product.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توسع نطاق يأكل جودة وإصدارًا",
          en: "Scope expansion eating quality and release",
        },
        body: {
          ar: "ميزات إضافية فوق أساس مهتز تزيد سطح عطل ولا ترفع درجة سلّم يزن أساسًا أولًا. حقق كل معيار قبول، ثم وسّع مرتبًا بأثر ومخاطرة، ووثق ما أُجل عمدًا بدل تركه نصف مكسور في تسليم.",
          en: "Extra features atop a shaky foundation increase failure surface without raising a rubric grade weighting foundation first. Meet every acceptance criterion, then expand ordered by impact and risk, documenting deliberate deferrals instead of leaving them half-broken in submission.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "سر خادم أو بيئة وهمية في بناء إنتاج",
          en: "A server secret or fake environment in a production build",
        },
        body: {
          ar: "عرض تقديمي لامع لا يمحو سرًا في حزمة قابلة فك أو بناء متجر يشير لتجريبية. افحص حزمة مفكوكة وإعداد إنتاج بنفسك قبل تسليم بترتيب أكبر خصومات، ووثق فحصًا وإصلاحًا في مراجعة ذاتية مرفقة.",
          en: "A glossy presentation erases neither a secret in an unpackable bundle nor a store build pointing at staging. Inspect the unpacked bundle and production configuration yourself before submission in largest-deduction order, documenting check and fix in an attached self-review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ادعاءات بلا أدلة قابلة إعادة تشغيل",
          en: "Claims without re-runnable evidence",
        },
        body: {
          ar: "«اختبارات ممتازة وأداء سريع ووصول كامل» بلا تقرير وقياس ومهمة قارئ ادعاءات لا نقاط. كل محور سلّم دليله أمر أو بناء أو تقرير أو تنفيذ مهمة يعيد مراجع فحصه، فاجمع أدلة أثناء بناء لا ليلة تسليم.",
          en: "'Excellent tests, fast performance, complete accessibility' without report, measurement, and reader task are claims, not points. Every rubric axis evidence is a command, build, report, or task performance a reviewer re-checks, so gather evidence during building, not submission night.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مراجعة خصم ذاتية بسلّم تقييم قبل تسليم",
          en: "Exercise 1: hostile self-review with the rubric before submission",
        },
        prompt: {
          ar: "راجع مشروعك الختامي كخصم بسلّم مئة نقطة: افحص حزمة عن أسرار، وافصل شبكة، وارفض أذونات، وكبّر خطًا، وقلّب لغة، ونفّذ مهمة قارئ، وشغّل كل شيء من نسخة نظيفة، ووثق نتيجة وإصلاحًا بترتيب أكبر خصومات أولًا.",
          en: "Review your capstone as a hostile reviewer with the hundred-point rubric: scan the bundle for secrets, disconnect network, deny permissions, maximize font, flip language, perform a reader task, run everything from a clean copy, and document result and fix in largest-deduction order.",
        },
        requirements: {
          ar: [
            "فحوص مرتبة أكبر خصومات أولًا: سر وبيئة ودون اتصال ووصول واتجاه.",
            "كل فحص بنتيجة وإصلاح أو قبول مخاطرة موثق، لا علامات صح بلا أدلة.",
            "درجة ذاتية بسلّم مع أدلة مرفقة لكل محور قبل أي تسليم خارجي.",
          ],
          en: [
            "Checks ordered largest deductions first: secret, environment, offline, accessibility, direction.",
            "Every check with result and fix or documented risk acceptance, not checkmarks without evidence.",
            "A self-score by rubric with attached evidence per axis before any external submission.",
          ],
        },
        hint: {
          ar: "ابدأ بما يكلف أكثر ويُفحص أسهل بنفسك: سر مشحون وبيئة خاطئة ودون اتصال مكسور، قبل تجميل أي شاشة.",
          en: "Start with what costs most and is easiest to check yourself: shipped secret, wrong environment, broken offline, before polishing any screen.",
        },
        solution: {
          language: "ts",
          code: `// docs/self-review.ts — hostile review, evidence attached.
export type AxisScore = {
  axis: string;
  weight: number;
  earned: number;
  evidence: string; // command, build, report, or task record
};

export const rubricAxes: AxisScore[] = [
  { axis: "architecture-navigation-state", weight: 15, earned: 0, evidence: "" },
  { axis: "authentication-security", weight: 10, earned: 0, evidence: "" },
  { axis: "offline-data-sync", weight: 15, earned: 0, evidence: "" },
  { axis: "tests-quality", weight: 15, earned: 0, evidence: "" },
  { axis: "performance-motion", weight: 10, earned: 0, evidence: "" },
  { axis: "accessibility-arabic-permissions", weight: 15, earned: 0, evidence: "" },
  { axis: "release-store-docs", weight: 20, earned: 0, evidence: "" },
];

export function totalScore(axes: AxisScore[]): number {
  return axes.reduce((sum, axis) => {
    // No evidence, no points: the rubric's first rule.
    return sum + (axis.evidence ? Math.min(axis.earned, axis.weight) : 0);
  }, 0);
}

export function weightCheck(axes: AxisScore[]): number {
  return axes.reduce((sum, axis) => sum + axis.weight, 0); // must be 100
}`,
          explanation: {
            ar: "سلّم قابل حساب بأوزان مئة وقاعدة لا دليل لا نقاط مبرمجة، فيراجع طالب نفسه كخصم قبل مراجع خارجي.",
            en: "A computable rubric with hundred weights and a programmed no-evidence-no-points rule, so students review themselves as hostile reviewers before an external one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرار إطار مهني موثق بسياق سوق وفريق",
          en: "Exercise 2: a documented framework career decision by market and team context",
        },
        prompt: {
          ar: "ابحث سوقك الفعلي وفريقك أو هدفك المهني ووثّق قرار تعمق تالٍ بين `React Native` و`Flutter`: إعلانات ومهارات ومكتبات لازمة وطبيعة منتج، وخطة شريحة مقارنة إن تقارب عاملان، بلا حماس قبلي أو معيار منشور وحيد.",
          en: "Research your actual market and team or career goal and document a next-deepening decision between React Native and Flutter: postings, skills, needed libraries, and product nature, with a comparison-slice plan if factors are close, without tribal enthusiasm or a single published benchmark.",
        },
        requirements: {
          ar: [
            "أدلة سوق حقيقية: إعلانات ومهارات مطلوبة في مدينتك أو عن بعد، لا انطباعات منشورات.",
            "عوامل فريق ومنتج ونظام بيئي موزونة صراحة، وقرار مشروط بتغير سياق.",
            "خطة محفظة: مشروع ختامي موثق أدلة يعرض انضباط إنتاج عابر إطار في مقابلة.",
          ],
          en: [
            "Real market evidence: postings and demanded skills in your city or remote, not post impressions.",
            "Team, product, and ecosystem factors explicitly weighted, with a decision conditional on context change.",
            "A portfolio plan: the documented capstone presenting framework-crossing production discipline in interviews.",
          ],
        },
        hint: {
          ar: "إن تقارب عاملان فابنِ شريحة عمودية نفسها بإطارين وقس سرعة فريق وملاءمة مكتبات، بدل جدال نظري لا يحسم.",
          en: "If factors are close, build the same vertical slice in both frameworks and measure team speed and library fit, instead of theoretical debate deciding nothing.",
        },
        solution: {
          language: "ts",
          code: `// docs/framework-decision.ts — context evidence, not loyalty.
export const frameworkDecision = {
  marketEvidence: {
    source: "real postings, city + remote, dated",
    reactNativeDemand: 0, // fill 0..10 from counted postings
    flutterDemand: 0,
    salarySignals: "documented ranges, not enthusiasm posts",
  },
  teamContext: {
    currentSkills: "React/TypeScript web, or zero mobile",
    hiringSpeed: "which skills can we hire or learn fastest",
  },
  productContext: {
    nativeFeelVsPixelIdentical: "declared product priority",
    neededLibraries: "maintenance state checked per ecosystem",
    webDesktopCompanions: "shared logic value assessed",
  },
  decision: "fill after evidence; conditional on context",
  revisitWhen: "team, market, or product context materially changes",
  portfolio:
    "capstone with tests, budgets, reader task, staged release: " +
    "production discipline evidence for any framework interview",
} as const;

// Rule: both frameworks ship at scale. A decision without
// market and team evidence is tribal, however confident.`,
          explanation: {
            ar: "وثيقة قرار بسوق وفريق ومنتج ومحفظة، مشروطة بتغير سياق، فتحول اختيار إطار من ولاء إلى هندسة مهنية قابلة مراجعة.",
            en: "A decision document with market, team, product, and portfolio, conditional on context change, turning framework choice from loyalty into reviewable career engineering.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شريحة عمودية مكتملة أولًا، ثم توسع فوق أساس مثبت بمعايير قبول رقمية وأدلة.",
      "سلّم مئة نقطة بأدلة مطلوبة وخصومات معلنة: لا دليل قابل إعادة تشغيل لا نقاط محور.",
      "مصادقة ودون اتصال واختبار وأداء ووصول وعربية وإصدار نظام واحد متسق لا ميزات متناثرة.",
      "مراجعة خصم ذاتية أكبر خصومات أولًا قبل تسليم تحول مفاجآت درجة إلى إصلاحات هادئة.",
      "قرار `React Native` و`Flutter` بسياق فريق وسوق ومنتج موثق، وانضباط إنتاج ينتقل بين أطر.",
    ],
    takeawaysEn: [
      "One complete vertical slice first, then expansion on a proven foundation with numeric acceptance criteria and evidence.",
      "A hundred-point rubric with required evidence and declared deductions: no re-runnable evidence, no axis points.",
      "Authentication, offline, testing, performance, accessibility, Arabic, and release are one coherent system, not scattered features.",
      "Hostile self-review in largest-deduction order before submission turns grade surprises into quiet fixes.",
      "The React Native versus Flutter decision follows documented team, market, and product context; production discipline transfers between frameworks.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول: عتبات رقمية وأدلة تحقق يعيد مراجع فحصها قبل اعتبار عمل مكتملًا.",
          en: "Acceptance criteria: numeric thresholds and verification evidence a reviewer re-checks before work counts complete.",
        },
      },
      {
        term: "Weighted Rubric",
        definition: {
          ar: "سلّم موزون: توزيع نقاط على محاور أولويات مع أدلة مطلوبة وخصومات معلنة مسبقًا.",
          en: "Weighted rubric: point distribution over priority axes with required evidence and pre-declared deductions.",
        },
      },
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة عمودية: مهمة مكتملة عبر كل طبقات تثبت معمارية قبل توسع أفقي.",
          en: "Vertical slice: a complete task through every layer proving architecture before horizontal expansion.",
        },
      },
      {
        term: "Coverage Target",
        definition: {
          ar: "هدف تغطية: نسبة اختبار معلنة لمنطق حرج لا مطاردة نسبة شاملة تافهة.",
          en: "Coverage target: a declared testing percentage for critical logic, not chasing a trivial overall percentage.",
        },
      },
      {
        term: "Self-Review",
        definition: {
          ar: "مراجعة ذاتية: فحص خصم بسلّم نفسه قبل تسليم مع توثيق نتيجة وإصلاح.",
          en: "Self-review: hostile checking with the same rubric before submission, documenting result and fix.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-capstone-production-app-demo.js
// Plain-JS capstone rubric calculator: weighted axes,
// no-evidence-no-points, explicit structural deductions.

const axes = [
  { name: "architecture-navigation-state", weight: 15, earned: 13, evidence: true },
  { name: "authentication-security", weight: 10, earned: 9, evidence: true },
  { name: "offline-data-sync", weight: 15, earned: 12, evidence: true },
  { name: "tests-quality", weight: 15, earned: 12, evidence: true },
  { name: "performance-motion", weight: 10, earned: 8, evidence: true },
  { name: "accessibility-arabic-permissions", weight: 15, earned: 13, evidence: true },
  { name: "release-store-docs", weight: 20, earned: 17, evidence: true },
];

const deductions = [
  { name: "server secret in bundle", points: 15, present: false },
  { name: "store build on staging environment", points: 15, present: false },
  { name: "false store claim", points: 15, present: false },
  { name: "missing error states", points: 8, present: false },
];

function score(axes, deductions) {
  const weightTotal = axes.reduce((sum, axis) => sum + axis.weight, 0);
  const earned = axes.reduce(
    (sum, axis) => sum + (axis.evidence ? Math.min(axis.earned, axis.weight) : 0),
    0,
  );
  const deducted = deductions
    .filter((d) => d.present)
    .reduce((sum, d) => sum + d.points, 0);
  return { weightTotal, earned, deducted, final: Math.max(0, earned - deducted) };
}

const result = score(axes, deductions);
console.log("rubric weights sum to " + result.weightTotal + " points");
for (const axis of axes) {
  console.log(axis.name + ": " + axis.earned + "/" + axis.weight +
    (axis.evidence ? " (evidence attached)" : " (NO evidence: 0 counted)"));
}
console.log("earned " + result.earned + ", deductions " + result.deducted +
  ", final score " + result.final + "/100");

const noEvidence = axes.map((axis, i) =>
  i === 3 ? { ...axis, evidence: false } : axis);
console.log("if tests axis lacked evidence, final would be " +
  score(noEvidence, deductions).final + "/100 (no evidence, no points)");`,
    quiz: [
      {
        questionAr:
          "مشروع ختامي بعشر شاشات جميلة لكن بلا مصادقة حقيقية أو دون اتصال أو اختبارات أو بناء إصدار. كيف يقيّمه سلّم الدرس؟",
        questionEn:
          "A capstone with ten beautiful screens but no real authentication, offline behavior, tests, or release build. How does this lesson's rubric grade it?",
        optionsAr: [
          "درجة عالية لجمال واجهة وعدد شاشات",
          "متوسطة، لأن ميزات لاحقة تعوض أساسًا",
          "منخفضة: محاور أساس وأدلة بلا نقاط مهما بدا عرض مقنعًا، لأن شريحة عمودية مكتملة تسبق توسعًا أفقيًا",
          "كاملة إن شرح طالب خططًا مستقبلية بثقة",
        ],
        optionsEn: [
          "High grade for interface beauty and screen count",
          "Medium, because later features compensate foundation",
          "Low: foundation and evidence axes earn no points however convincing the presentation, because a complete vertical slice precedes horizontal expansion",
          "Full marks if the student confidently explains future plans",
        ],
        answer: 2,
        explanationAr:
          "سلّم يزن هندسة إنتاج وأدلة لا عدد شاشات. أساس مفقود لا تعوضه زخرفة، وشريحة مكتملة أولًا قاعدة بناء وتقييم معًا.",
        explanationEn:
          "The rubric weights production engineering and evidence, not screen count. Missing foundation is not compensated by decoration, and a complete slice first is both building and grading rule.",
      },
      {
        questionAr:
          "طالب اكتشف في مراجعة ذاتية سر خادم في حزمة إصدار قبل تسليم وأصلحه ووثق فحصًا. ما أثر ذلك تقييميًا ومهنيًا؟",
        questionEn:
          "A student discovered a server secret in the release bundle during self-review before submission, repaired it, and documented the check. What is its grading and professional effect?",
        optionsAr: [
          "يتجنب خصمًا هيكليًا معلنًا ويثبت انضباط مراجعة خصم يثق به مراجع، لأن خصومات معلنة قبل تقييم لتصلح قبل تسليم",
          "يُخصم رغم إصلاح لأنه اعترف بخطأ",
          "لا أثر، لأن أسرار حزمة تفصيل صغير",
          "يجب إخفاء اكتشاف عن مراجع حتى لا ينتبه",
        ],
        optionsEn: [
          "Avoids a declared structural deduction and proves hostile-review discipline a reviewer trusts, because deductions are declared before grading to be fixed before submission",
          "Deducted despite repair because they admitted an error",
          "No effect, because bundle secrets are a small detail",
          "The discovery must be hidden from the reviewer so they do not notice",
        ],
        answer: 0,
        explanationAr:
          "إعلان خصومات مسبقًا أداة تعليم وعدالة: إصلاح قبل تسليم هو سلوك مطلوب نفسه، وتوثيقه دليل نضج إنتاج لا اعتراف يعاقب.",
        explanationEn:
          "Pre-declared deductions are a teaching and fairness tool: repair before submission is exactly the required behavior, and documenting it evidences production maturity, not a punishable confession.",
      },
      {
        questionAr:
          "فريق `React` وويب قائم بسوق يطلب `React Native` بوضوح يسأل أي إطار جوال يعمق. ما إرشاد صادق؟",
        questionEn:
          "An existing React and web team in a market clearly demanding React Native asks which mobile framework to deepen. What is honest guidance?",
        optionsAr: [
          "`Flutter` دائمًا لأنه أحدث حماسًا في منشورات",
          "لا فرق إطلاقًا فاختر عشوائيًا",
          "توقف عن جوال حتى يحسم جدال إطارات نهائيًا",
          "`React Native` يناسب سياقهم غالبًا لمهارات ومنطق يعاد استخدامهما وطلب سوق موثق، مع تحقق مكتبات لازمة ومراجعة قرار عند تغير سياق",
        ],
        optionsEn: [
          "Flutter always, because it is the newest enthusiasm in posts",
          "No difference at all, so choose randomly",
          "Stop mobile until the framework debate is settled forever",
          "React Native likely fits their context for reused skills and logic and documented market demand, verifying needed libraries and revisiting when context changes",
        ],
        answer: 3,
        explanationAr:
          "قرار إطار سياق فريق وسوق ومنتج ونظام بيئي، وكلا إطارين إنتاجي ناضج. حماس قبلي أو معيار وحيد لا يبني مسارًا مهنيًا.",
        explanationEn:
          "Framework choice is team, market, product, and ecosystem context, and both frameworks are production-mature. Tribal enthusiasm or a single benchmark builds no career path.",
      },
      {
        questionAr:
          "ادعاء «أداء سريع ووصول كامل واختبارات ممتازة» بلا قياس جهاز مرجعي أو مهمة قارئ أو تقرير تغطية. كيف يعامله سلّم؟",
        questionEn:
          "A claim of 'fast performance, complete accessibility, excellent tests' with no reference-device measurement, reader task, or coverage report. How does the rubric treat it?",
        optionsAr: [
          "نقاط كاملة لثقة عرض تقديمي",
          "لا نقاط محاور بلا أدلة قابلة إعادة فحص: قياس وتقرير ومهمة يعيد مراجع تحققها هي إثبات جودة وحيد",
          "نصف نقاط حسن نية",
          "نقاط إضافية لطموح معلن",
        ],
        optionsEn: [
          "Full points for presentation confidence",
          "No axis points without re-checkable evidence: measurement, report, and task a reviewer re-verifies are the only quality proof",
          "Half points for good intent",
          "Extra points for declared ambition",
        ],
        answer: 1,
        explanationAr:
          "قاعدة سلّم أولى لا دليل لا نقاط. أدلة أثناء بناء تجعل جودة قابلة تدقيق، وادعاء بلا فحص انطباع لا هندسة إنتاج.",
        explanationEn:
          "The rubric's first rule is no evidence, no points. Evidence gathered during building makes quality auditable; an unchecked claim is impression, not production engineering.",
      },
    ],
  },
];
