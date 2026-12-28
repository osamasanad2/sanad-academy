import type { CourseLesson } from "@/data/course-types";

export const iosUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "ios-media-photos-files-sharing",
    titleAr:
      "وسائط iOS والصور والملفات والمشاركة (Media, Photos, Files & Sharing): محتوى المستخدم بأمان",
    titleEn: "iOS media, photos, files, and sharing: user content safely",
    summaryAr:
      "التعامل مع محتوى مستخدم حقيقي: اختيار صور بـPhotosPicker بلا إذن مكتبة كامل، وعرض صور بعيدة بـAsyncImage وحالاتها، والتقاط كاميرا بإذن سياقي، واستيراد ملفات وتصديرها، وورقة مشاركة نظام، مع ضغط وتخزين مؤقت وخصوصية تحترم أن الصورة ملك صاحبها.",
    summaryEn:
      "Handling real user content: picking photos with PhotosPicker without full library permission, displaying remote images with AsyncImage and its states, camera capture with contextual permission, importing and exporting files, and the system share sheet—with compression, caching, and privacy respecting that a photo belongs to its owner.",
    duration: "95 دقيقة",
    source: "https://developer.apple.com/documentation/photokit",
    prerequisitesAr: [
      "الدروس السابقة: شبكات وصور بعيدة وحفظ ملفات وحالة عرض.",
      "اختبار كاميرا ومكتبة حقيقي يحتاج جهازًا لا محاكيًا فقط.",
    ],
    prerequisitesEn: [
      "Previous lessons: networking, remote images, file persistence, and presentation state.",
      "Real camera and library testing needs a device, not only the Simulator.",
    ],
    objectivesAr: [
      "اختيار صورة بـPhotosPicker وتحميل بياناتها بأمان.",
      "عرض صورة بعيدة بحالات تحميل ونجاح وفشل مصممة.",
      "طلب إذن كاميرا سياقيًا ومعالجة رفضه بمسار بديل.",
      "استيراد ملف وتصديره بمنتقيات نظام ونسخ آمن.",
      "مشاركة محتوى بورقة مشاركة نظام بلا بناء مخصص.",
    ],
    objectivesEn: [
      "Pick a photo with PhotosPicker and load its data safely.",
      "Display a remote image with designed loading, success, and failure states.",
      "Request camera permission contextually and handle denial with an alternative path.",
      "Import and export a file with system pickers and safe copying.",
      "Share content with the system share sheet without custom building.",
    ],
    explanationAr: [
      "PhotosPicker منتقي نظام يعمل خارج عملية التطبيق: المستخدم يختار صورة واحدة فيسلم التطبيق بياناتها فقط دون إذن مكتبة كامل. هذا نموذج خصوصية حديث: أقل وصول ممكن لمهمة محددة. عنصر مختار يحمل بيانات قابلة للتحميل async، وتحويلها لصورة وضغطها قبل رفع أو حفظ يمنع ملفات عملاقة.",
      "AsyncImage يعرض صورة بعيدة بمراحل: نائب أثناء تحميل، وصورة عند نجاح، وفشل مصمم عند خطأ. تخزين مؤقت للصور بذاكرة وقرص يمنع إعادة جلب عند تمرير قائمة، وحجم عرض مضبوط يمنع فك ترميز صورة ضخمة لصورة مصغرة. صورة بلا حالة فشل مصممة فراغ يكسر تخطيطًا.",
      "الكاميرا إذن حساس يطلب سياقيًا عند نقر زر تصوير لا عند إقلاع التطبيق، مع وصف استخدام في Info.plist يشرح بلغة واضحة. رفض الإذن مسار مصمم: شرح وزر إعدادات وبديل اختيار من مكتبة. طلب إذن بلا سياق يرفض غالبًا ويحرق فرصة واحدة مهمة.",
      "ملفات تستورد بمنتقي نظام fileImporter وتنسخ نسخًا آمنًا لمجلد التطبيق قبل معالجة، وتصدر بـfileExporter أو ورقة مشاركة ShareLink. مشاركة نظام تحترم تطبيقات المستخدم وإعداداته؛ بناء مشاركة مخصصة عبء صيانة وخصوصية بلا قيمة غالبًا.",
    ],
    explanationEn: [
      "PhotosPicker is a system picker running outside the app process: the user chooses one photo and the app receives only its data, without full library permission. This is the modern privacy model: least access for a specific task. A picked item carries asynchronously loadable data; converting and compressing it before upload or storage prevents giant files.",
      "AsyncImage displays a remote image in phases: placeholder while loading, image on success, designed failure on error. Memory and disk image caching prevents refetching while scrolling a list, and controlled display size prevents decoding a huge image for a thumbnail. An image without a designed failure state is a blank breaking layout.",
      "Camera is a sensitive permission requested contextually on tapping a capture button, not at app launch, with a usage description in Info.plist explaining in clear language. Denial is a designed path: explanation, settings button, and a library-pick alternative. A context-free permission request is usually denied and burns one important chance.",
      "Files import via the system fileImporter and copy safely into the app directory before processing; export via fileExporter or a ShareLink share sheet. System sharing respects the user's apps and settings; custom sharing is maintenance and privacy burden usually without value.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "منتقي صورة نظام: زر اختيار وصورة معروضة بعد الاختيار.",
            "شرح سطرًا سطرًا: (1) يستورد PhotosUI لمنتقي الصور النظامي. (2) سطر فارغ. (3) يعرف عرض اختيار صورة ملف شخصي. (4) حالة عنصر مختار اختياري يملكها العرض. (5) حالة صورة معروضة اختيارية تبدأ غائبة. (6) body يصف الواجهة. (7) عمود يجمع الصورة والزر بمسافة. (8) صورة اختيارية قابلة لتغيير الحجم بملاءمة وارتفاع مضبوط إن وجدت. (9) منتقي نظام مربوط بالاختيار ومقيد بالصور فقط. (10) يغلق العمود. (11) مهمة مربوطة بالاختيار تعيد التحميل عند تغيره وتلغي سابقتها. (12) يحمل بيانات العنصر المختار غير متزامنًا بأمان اختياري. (13) يحول البيانات إلى صورة نظام إن صلحت. (14) يضع الصورة في حالة العرض فتظهر. (15) يغلق الشرط. (16) يغلق المهمة. (17) يغلق body. (18) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A system photo picker: a choose button and the chosen photo displayed.",
            "Line by line: (1) Imports PhotosUI for the system photo picker. (2) A blank line. (3) Defines an avatar-picker view. (4) Optional picked-item state owned by the view. (5) Optional displayed-image state starting absent. (6) body describes the interface. (7) A column grouping image and button with spacing. (8) The optional image, resizable and fit-scaled at controlled height if present. (9) A system picker bound to the selection, restricted to images only. (10) Closes the column. (11) A task bound to the selection, reloading on change and cancelling its predecessor. (12) Loads the picked item's data asynchronously with optional safety. (13) Converts data to a system image if valid. (14) Puts the image into view state so it displays. (15) Closes the condition. (16) Closes the task. (17) Closes body. (18) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import PhotosUI\n\nstruct AvatarPickerView: View {\n    @State private var selection: PhotosPickerItem?\n    @State private var image: Image?\n    var body: some View {\n        VStack(spacing: 16) {\n            image?.resizable().scaledToFit().frame(height: 200)\n            PhotosPicker("اختر صورة", selection: $selection, matching: .images)\n        }\n        .task(id: selection) {\n            if let data = try? await selection?.loadTransferable(type: Data.self),\n               let uiImage = UIImage(data: data) {\n                image = Image(uiImage: uiImage)\n            }\n        }\n    }\n}',
          explanation: {
            ar: "اختيار صورة واحدة بأقل وصول ممكن وعرضها فور تحميلها.",
            en: "Picking one photo with least possible access and displaying it on load.",
          },
          expectedOutput:
            "زر «اختر صورة» يفتح مكتبة النظام، واختيار صورة يعرضها فوق الزر بارتفاع مضبوط.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "صور بعيدة بحالات وتخزين مؤقت (Remote Images, States, Caching)",
          en: "Remote images with states and caching",
        },
        paragraphs: {
          ar: [
            "AsyncImage بمراحل يعرض نائبًا وفشلًا مصممًا وحجمًا ثابت الإطار فلا يقفز التخطيط عند وصول الصورة. قائمة صور تحتاج تخزينًا مؤقتًا بذاكرة وقرص وإلغاء جلب عند خروج صف من الشاشة، وإلا أعيد جلب كل صورة عند كل تمرير واستهلكت شبكة وبطارية.",
            "ضغط صورة مختارة قبل رفع: تغيير أبعاد لحد معقول وجودة JPEG متوازنة يحولان ملف كاميرا عملاقًا إلى رفع سريع. بيانات موقع EXIF في صورة قد تسرب مكان صاحبها؛ إزالتها قبل مشاركة أو رفع خصوصية واجبة لا تحسين اختياري.",
          ],
          en: [
            "AsyncImage with phases shows a placeholder and designed failure in a fixed frame so layout never jumps when the image arrives. An image list needs memory and disk caching and fetch cancellation when a row leaves the screen, or every image refetches on every scroll, consuming network and battery.",
            "Compressing a picked photo before upload—resizing to a reasonable bound and balanced JPEG quality—turns a giant camera file into a fast upload. EXIF location data in a photo may leak its owner's place; stripping it before sharing or uploading is mandatory privacy, not optional polish.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct RemoteAvatar: View {\n    let url: URL\n    var body: some View {\n        AsyncImage(url: url) { phase in\n            switch phase {\n            case .success(let image):\n                image.resizable().scaledToFill()\n            case .failure:\n                Image(systemName: "person.crop.circle.badge.exclamationmark")\n            default:\n                ProgressView()\n            }\n        }\n        .frame(width: 64, height: 64)\n        .clipShape(Circle())\n    }\n}',
          explanation: {
            ar: "مراحل صورة بعيدة بإطار ثابت يمنع قفز التخطيط.",
            en: "Remote-image phases in a fixed frame preventing layout jumps.",
          },
          expectedOutput:
            "صورة ملف دائرية ثابتة الحجم: مؤشر أثناء تحميل ورمز فشل مصمم عند خطأ.",
        },
        table: {
          title: {
            ar: "قرار: أي وصول وسائط أطلب؟ (Media Access Decisions)",
            en: "Decision: what media access do I request?",
          },
          headers: {
            ar: ["الوصول", "يناسب عندما", "الخصوصية"],
            en: ["Access", "Fits when", "Privacy"],
          },
          rows: [
            {
              cellsAr: [
                "PhotosPicker منتقي",
                "اختيار صورة أو صور محددة لمهمة",
                "أقل وصول، بلا إذن مكتبة كامل",
              ],
              cellsEn: [
                "PhotosPicker",
                "Choosing specific photo(s) for a task",
                "Least access, no full library permission",
              ],
            },
            {
              cellsAr: [
                "إذن مكتبة كامل",
                "تصفح مكتبة داخل التطبيق كمنتج صور",
                "وصول واسع يحتاج تبريرًا قويًا",
              ],
              cellsEn: [
                "Full library permission",
                "Browsing the library in-app as a photo product",
                "Broad access needing strong justification",
              ],
            },
            {
              cellsAr: [
                "كاميرا سياقية",
                "تصوير عند نقر زر واضح",
                "وصف استخدام ورفض بمسار بديل",
              ],
              cellsEn: [
                "Contextual camera",
                "Capturing on tapping a clear button",
                "Usage description and denial with alternative",
              ],
            },
            {
              cellsAr: [
                "منتقي ملفات",
                "استيراد مستند يختاره المستخدم",
                "وصول ملف واحد مختار فقط",
              ],
              cellsEn: [
                "File picker",
                "Importing a user-chosen document",
                "Access to the one chosen file only",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "خصوصية: بيانات موقع الصورة تسرب صاحبها (Photo Location Leaks)",
            en: "Privacy: photo location data leaks its owner",
          },
          body: {
            ar: "صورة كاميرا تحمل إحداثيات EXIF قد تكشف منزل صاحبها عند رفع أو مشاركة؛ أزل بيانات الموقع قبل أي خروج من الجهاز.",
            en: "A camera photo carrying EXIF coordinates may reveal its owner's home on upload or sharing; strip location data before anything leaves the device.",
          },
        },
      },
      {
        title: {
          ar: "مشاركة نظام وملفات (System Sharing and Files)",
          en: "System sharing and files",
        },
        paragraphs: {
          ar: [
            "ShareLink يشارك نصًا أو رابطًا أو صورة بورقة نظام تحترم تطبيقات المستخدم. استيراد ملف ينسخ لمجلد تطبيق قبل معالجة لأن وصول المنتقي مؤقت ومقيد بنطاق أمني. تصدير يمنح المستخدم نسخته في مكان يختاره لا حبس بياناته داخل تطبيقك.",
            "أسماء ملفات آمنة وأنواع محتوى معلنة تمنع استيراد نوع غير متوقع ينهار معالجته. حجم ملف يفحص قبل قراءة كاملة في ذاكرة. محتوى مستخدم يعامل كمدخل غير موثوق دائمًا مهما بدا بريئًا.",
          ],
          en: [
            "ShareLink shares text, a link, or an image via a system sheet respecting the user's apps. File import copies into the app directory before processing because picker access is temporary and security-scoped. Export gives users their copy where they choose, not data imprisoned in your app.",
            "Safe file names and declared content types prevent importing an unexpected type that crashes processing. File size is checked before full in-memory reading. User content is always treated as untrusted input however innocent it looks.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct ShareLessonView: View {\n    let title: String\n    let url: URL\n    var body: some View {\n        ShareLink(item: url) {\n            Label("مشاركة \\(title)", systemImage: "square.and.arrow.up")\n        }\n    }\n}',
          explanation: {
            ar: "مشاركة نظام جاهزة بلا بناء مخصص ولا تتبع وجهات.",
            en: "Ready system sharing with no custom building and no destination tracking.",
          },
          expectedOutput:
            "زر مشاركة يفتح ورقة نظام برابط الدرس لتطبيقات المستخدم المفضلة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أقل وصول ممكن دائمًا (Least Access Always)",
            en: "Tip: least access always",
          },
          body: {
            ar: "منتقي صورة واحدة بدل مكتبة كاملة، وملف مختار بدل مجلد كامل؛ وصول أضيق ثقة أعلى ومراجعة متجر أسهل.",
            en: "One-photo picker instead of full library, a chosen file instead of a whole folder; narrower access means higher trust and easier store review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إذن كاميرا عند الإقلاع (Camera Permission at Launch)",
          en: "Mistake: camera permission at launch",
        },
        body: {
          ar: "طلب بلا سياق يرفض ويحرق فرصة؛ اطلب عند نقر زر تصوير مع وصف استخدام واضح وبديل رفض.",
          en: "A context-free request gets denied and burns the chance; ask on tapping capture with a clear usage description and denial alternative.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رفع صورة ببيانات موقعها (Uploading Photo Location)",
          en: "Mistake: uploading photo location",
        },
        body: {
          ar: "إحداثيات EXIF تسرب منزل صاحب الصورة؛ أزل بيانات الموقع وضغط قبل أي رفع أو مشاركة.",
          en: "EXIF coordinates leak the photo owner's home; strip location data and compress before any upload or sharing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة بعيدة بلا حالة فشل (Remote Image Without Failure State)",
          en: "Mistake: remote image without failure state",
        },
        body: {
          ar: "فراغ يكسر تخطيطًا ويحير مستخدمًا؛ نائب وفشل مصمم وإطار ثابت لكل صورة بعيدة.",
          en: "Blankness breaks layout and confuses users; placeholder, designed failure, and fixed frame for every remote image.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صورة ملف مضغوطة",
          en: "Exercise: a compressed profile photo",
        },
        prompt: {
          ar: "اختر صورة بمنتقي وحولها واعرضها دائرية واضغطها JPEG بجودة متوسطة واعرض حجمها قبل رفع مفترض.",
          en: "Pick a photo, convert and display it circularly, compress it as medium-quality JPEG, and show its size before a hypothetical upload.",
        },
        requirements: {
          ar: ["منتقي نظام بلا إذن مكتبة.", "حجم بيانات مضغوطة معروض."],
          en: [
            "System picker with no library permission.",
            "Compressed data size displayed.",
          ],
        },
        hint: {
          ar: "jpegData(compressionQuality:) يعيد بيانات اختيارية تعالج بأمان.",
          en: "jpegData(compressionQuality:) returns optional data handled safely.",
        },
        solution: {
          language: "swift",
          code: 'import PhotosUI\nstruct CompressedAvatarView: View {\n    @State private var selection: PhotosPickerItem?\n    @State private var sizeKB = 0\n    var body: some View {\n        VStack {\n            PhotosPicker("اختر صورة ملف", selection: $selection, matching: .images)\n            if sizeKB > 0 { Text("الحجم بعد الضغط: \\(sizeKB) كيلوبايت") }\n        }\n        .task(id: selection) {\n            guard let data = try? await selection?.loadTransferable(type: Data.self),\n                  let image = UIImage(data: data),\n                  let compressed = image.jpegData(compressionQuality: 0.7) else { return }\n            sizeKB = compressed.count / 1024\n        }\n    }\n}',
          explanation: {
            ar: "اختيار بأقل وصول وضغط قبل رفع وحجم معلن للمستخدم.",
            en: "Least-access picking, compression before upload, and a declared size for the user.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة صورة بعيدة كاملة الحالات",
          en: "Exercise: a remote-image card with full states",
        },
        prompt: {
          ar: "بطاقة بصورة بعيدة مراحلها كاملة وعنوان وزر مشاركة رابط، وإطار ثابت لا يقفز عند وصول الصورة.",
          en: "A card with a fully phased remote image, title, and link share button, in a fixed frame that never jumps on image arrival.",
        },
        requirements: {
          ar: ["مراحل نجاح وفشل وتحميل.", "ShareLink لرابط البطاقة."],
          en: [
            "Success, failure, and loading phases.",
            "ShareLink for the card link.",
          ],
        },
        hint: {
          ar: "إطار ثابت ونائب بنفس أبعاد الصورة النهائية.",
          en: "A fixed frame and placeholder at the final image's dimensions.",
        },
        solution: {
          language: "swift",
          code: 'struct LessonCard: View {\n    let title: String\n    let imageURL: URL\n    let lessonURL: URL\n    var body: some View {\n        VStack(alignment: .leading) {\n            AsyncImage(url: imageURL) { phase in\n                switch phase {\n                case .success(let image): image.resizable().scaledToFill()\n                case .failure: Image(systemName: "photo")\n                default: ProgressView()\n                }\n            }\n            .frame(height: 180).clipped()\n            HStack { Text(title).font(.headline); Spacer(); ShareLink(item: lessonURL) }\n        }\n    }\n}',
          explanation: {
            ar: "حالات صورة كاملة ومشاركة نظام في بطاقة ثابتة التخطيط.",
            en: "Full image states and system sharing in a layout-stable card.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PhotosPicker اختيار بأقل وصول بلا إذن مكتبة كامل.",
      "صورة بعيدة بمراحل نائب ونجاح وفشل وإطار ثابت.",
      "إذن كاميرا سياقي بوصف واضح ومسار رفض مصمم.",
      "ضغط وإزالة بيانات موقع قبل رفع أو مشاركة صورة.",
      "مشاركة وملفات بمنتقيات نظام تحترم اختيار المستخدم.",
    ],
    takeawaysEn: [
      "PhotosPicker chooses with least access and no full library permission.",
      "Remote images have placeholder, success, and failure phases in a fixed frame.",
      "Camera permission is contextual with a clear description and designed denial path.",
      "Compress and strip location data before uploading or sharing a photo.",
      "Sharing and files use system pickers respecting user choice.",
    ],
    glossary: [
      {
        term: "منتقي الصور (PhotosPicker)",
        definition: {
          ar: "منتقي نظام يسلم صورًا مختارة فقط.",
          en: "A system picker delivering only chosen photos.",
        },
      },
      {
        term: "أقل وصول (Least Access)",
        definition: {
          ar: "طلب أضيق صلاحية تكفي للمهمة.",
          en: "Requesting the narrowest permission sufficient for the task.",
        },
      },
      {
        term: "بيانات وصفية (EXIF Metadata)",
        definition: {
          ar: "بيانات داخل صورة كوقت وموقع الالتقاط.",
          en: "Data inside a photo like capture time and location.",
        },
      },
      {
        term: "ورقة مشاركة (Share Sheet)",
        definition: {
          ar: "واجهة نظام لإرسال محتوى لتطبيقات أخرى.",
          en: "System interface sending content to other apps.",
        },
      },
      {
        term: "تخزين مؤقت (Caching)",
        definition: {
          ar: "حفظ نسخ قريبة لتجنب إعادة جلب مكلفة.",
          en: "Keeping nearby copies to avoid costly refetching.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import PhotosUI\n\nstruct AvatarPickerView: View {\n    @State private var selection: PhotosPickerItem?\n    @State private var image: Image?\n    var body: some View {\n        VStack(spacing: 16) {\n            image?.resizable().scaledToFit().frame(height: 200)\n            PhotosPicker("اختر صورة", selection: $selection, matching: .images)\n        }\n        .task(id: selection) {\n            if let data = try? await selection?.loadTransferable(type: Data.self),\n               let uiImage = UIImage(data: data) {\n                image = Image(uiImage: uiImage)\n            }\n        }\n    }\n}',
    quiz: [
      {
        questionAr:
          "تطبيق يحتاج صورة ملف واحدة ويطلب إذن مكتبة كاملًا فيرفض المستخدمون. البديل الأنضج؟",
        questionEn:
          "An app needing one profile photo requests full library permission and users refuse. Most mature alternative?",
        optionsAr: [
          "PhotosPicker يسلم الصورة المختارة فقط بلا إذن مكتبة",
          "إلحاح متكرر بالإذن",
          "حذف صورة الملف",
          "طلب كاميرا بدلًا",
        ],
        optionsEn: [
          "PhotosPicker delivering only the chosen photo with no library permission",
          "Repeated permission nagging",
          "Removing profile photos",
          "Requesting camera instead",
        ],
        answer: 0,
        explanationAr: "أقل وصول لمهمة محددة يرفع قبولًا وثقة ومراجعة متجر.",
        explanationEn:
          "Least access for a specific task raises acceptance, trust, and store review.",
      },
      {
        questionAr:
          "صورة مرفوعة كشفت منزل صاحبها من بياناتها الداخلية. الوقاية الواجبة؟",
        questionEn:
          "An uploaded photo revealed its owner's home from internal data. Mandatory prevention?",
        optionsAr: [
          "رفع أسرع",
          "إزالة بيانات موقع EXIF وضغط قبل رفع أو مشاركة",
          "إخفاء الصورة بعد رفع",
          "تجاهل بيانات وصفية",
        ],
        optionsEn: [
          "Faster upload",
          "Strip EXIF location data and compress before upload or sharing",
          "Hiding the photo after upload",
          "Ignoring metadata",
        ],
        answer: 1,
        explanationAr: "بيانات موقع الصورة سر صاحبها لا يخرج من جهازه دون قصد.",
        explanationEn:
          "A photo's location data is its owner's secret, never leaving the device unintentionally.",
      },
      {
        questionAr:
          "قائمة صور تعيد جلب كل صورة عند كل تمرير وتستهلك شبكة. الإصلاح؟",
        questionEn:
          "An image list refetches every photo on each scroll, consuming network. The fix?",
        optionsAr: [
          "صور أكبر",
          "تمرير أبطأ قسرًا",
          "تخزين مؤقت بذاكرة وقرص وإلغاء جلب صفوف غادرت الشاشة",
          "حذف القائمة",
        ],
        optionsEn: [
          "Larger images",
          "Forcing slower scrolling",
          "Memory and disk caching with fetch cancellation for rows leaving the screen",
          "Removing the list",
        ],
        answer: 2,
        explanationAr: "تخزين قريب وإلغاء عمل لا يرى يوقفان هدر شبكة وبطارية.",
        explanationEn:
          "Nearby caching and cancelling unseen work stop network and battery waste.",
      },
      {
        questionAr:
          "إذن كاميرا يطلب عند إقلاع تطبيق قبل فهم المستخدم حاجته فيرفض نهائيًا. القاعدة؟",
        questionEn:
          "Camera permission requested at app launch before users understand its need gets permanently denied. The rule?",
        optionsAr: [
          "طلب أبكر عند تثبيت",
          "إخفاء سبب الطلب",
          "تكرار الطلب كل إقلاع",
          "طلب سياقي عند نقر زر تصوير بوصف واضح وبديل رفض",
        ],
        optionsEn: [
          "Asking earlier at install",
          "Hiding the request reason",
          "Repeating the request every launch",
          "Contextual request on tapping capture with clear description and denial alternative",
        ],
        answer: 3,
        explanationAr: "سياق واضح يرفع قبول إذن حساس ويحفظ فرصة واحدة مهمة.",
        explanationEn:
          "Clear context raises sensitive-permission acceptance and preserves one important chance.",
      },
    ],
  },
  {
    slug: "ios-maps-location-notifications",
    titleAr:
      "خرائط iOS والموقع والإشعارات (Maps, Location & Notifications): سياق الجهاز باحترام",
    titleEn:
      "iOS maps, location, and notifications: device context with respect",
    summaryAr:
      "سياق جهاز يخدم المستخدم لا يراقبه: خريطة SwiftUI بعلامات ومنطقة عرض، وموقع CoreLocation بإذن سياقي ودقة مناسبة ورفض مصمم، وإشعارات محلية مجدولة بإذن مبرر، وإشعارات دفع بلمحة معمارية، حتى يصل تذكير ومكان في وقتهما دون استنزاف بطارية أو ثقة.",
    summaryEn:
      "Device context serving the user, not surveilling them: a SwiftUI map with annotations and region, CoreLocation with contextual permission, fitting accuracy, and designed denial, scheduled local notifications with justified permission, and a push-notification architecture glimpse—so reminders and places arrive on time without draining battery or trust.",
    duration: "95 دقيقة",
    source: "https://developer.apple.com/documentation/mapkit",
    prerequisitesAr: [
      "الدروس السابقة: أذونات سياقية وحالة عرض ومهام غير متزامنة.",
      "اختبار موقع وإشعارات حقيقي يحتاج جهازًا وإعدادات نظام.",
    ],
    prerequisitesEn: [
      "Previous lessons: contextual permissions, presentation state, and async tasks.",
      "Real location and notification testing needs a device and system settings.",
    ],
    objectivesAr: [
      "عرض خريطة بمنطقة وعلامات أماكن قابلة للنقر.",
      "طلب إذن موقع سياقيًا بدقة مناسبة ومعالجة رفضه.",
      "جدولة إشعار محلي بمحتوى ومحفز زمني وإلغائه.",
      "شرح معمارية إشعار دفع ورمز جهاز دون أسرار في تطبيق.",
      "موازنة دقة موقع وبطارية وخصوصية بحسب مهمة.",
    ],
    objectivesEn: [
      "Display a map with a region and tappable place annotations.",
      "Request location permission contextually with fitting accuracy and denial handling.",
      "Schedule a local notification with content and time trigger, and cancel it.",
      "Explain push architecture and device tokens without secrets in the app.",
      "Balance location accuracy, battery, and privacy by task.",
    ],
    explanationAr: [
      "MapKit في SwiftUI خريطة Map بموضع كاميرا ومنطقة عرض وعلامات Annotation لأماكن بمعرّفات ثابتة. نقر علامة يعرض تفاصيل مكان، وبحث أماكن MKLocalSearch يجد عناوين قريبة. خريطة بلا إذن موقع تعرض أماكن عامة؛ موقع المستخدم طبقة إضافية بإذن لا شرط لعرض خريطة.",
      "CoreLocation إذن حساس: استخدام أثناء التطبيق WhenInUse أضيق من دائمًا Always، ودقة تقريبية تكفي طقسًا ومدينة بينما ملاحة تحتاج دقيقة. طلب سياقي عند نقر «قربي» بوصف استخدام واضح، ورفض بمسار بحث يدوي عن مدينة. موقع دائم بلا مهمة خلفية حقيقية رفض متجر وثقة مستخدم معًا.",
      "إشعار محلي يجدول داخل الجهاز بمحتوى عنوان ونص وصوت ومحفز زمني أو تقويمي، بلا خادم. إذن إشعارات يطلب عند قيمة واضحة كتفعيل تذكير لا عند إقلاع. إلغاء مجدول بمعرّف عند إتمام مهمة يمنع تذكيرًا بماض منته. إشعار بلا قيمة يطفئ إذنه المستخدم نهائيًا.",
      "إشعار دفع يمر بخادمك إلى خدمة Apple APNs برمز جهاز يسجل من التطبيق ويرسل لخادمك، ومفتاح إرسال سري في خادم لا تطبيق أبدًا. حمولة صغيرة وتنبيه يفتح وجهة عميقة بمسار تنقل مبرمج. تتبع موقع أو إشعارات تسويقية بلا موافقة صريحة كسر ثقة وقواعد متجر.",
    ],
    explanationEn: [
      "MapKit in SwiftUI is a Map with camera position, display region, and Annotations for places with stable identifiers. Tapping an annotation shows place details, and MKLocalSearch finds nearby addresses. A map without location permission shows public places; user location is an added permission layer, not a condition for showing a map.",
      "CoreLocation is a sensitive permission: WhenInUse is narrower than Always, and approximate accuracy suffices for weather and city while navigation needs precise. A contextual request on tapping 'near me' with a clear usage description, and denial with a manual city-search path. Always location without a real background task fails both store review and user trust.",
      "A local notification schedules on-device with title, body, sound, and a time or calendar trigger, no server needed. Notification permission is requested at clear value like enabling a reminder, not at launch. Cancelling a scheduled notification by identifier when a task completes prevents reminding about a finished past. A valueless notification gets its permission switched off permanently.",
      "Push notification flows from your server to Apple's APNs with a device token registered from the app and sent to your server; the sending key is a server secret, never in the app. A small payload, and tapping opens a deep destination via programmatic navigation path. Location tracking or marketing notifications without explicit consent breaks trust and store rules.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "خريطة بعلامة مكان واحدة ومنطقة عرض ثابتة بلا أي إذن.",
            "شرح سطرًا سطرًا: (1) يستورد MapKit للخرائط والعلامات. (2) سطر فارغ. (3) يعرف عرض خريطة مكان. (4) إحداثيات مركز ثابتة خط عرض وطول للقاهرة. (5) body يصف الخريطة. (6) خريطة بموضع ابتدائي منطقة إحداثيات حول المركز. (7) مركز المنطقة هو إحداثيات القاهرة. (8) مدى درجة صغير يقرب العرض لمستوى مدينة. (9) يغلق المنطقة والموضع. (10) علامة مكان باسم وإحداثيات تظهر على الخريطة. (11) يغلق محتوى الخريطة. (12) يغلق body. (13) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A map with one place annotation and a fixed region, with no permission at all.",
            "Line by line: (1) Imports MapKit for maps and annotations. (2) A blank line. (3) Defines a place-map view. (4) Fixed center coordinates, latitude and longitude for Cairo. (5) body describes the map. (6) A map with initial position as a coordinate region around the center. (7) The region center is Cairo's coordinates. (8) A small degree span zooming to city level. (9) Closes the region and position. (10) A place marker with name and coordinates shown on the map. (11) Closes map content. (12) Closes body. (13) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import MapKit\n\nstruct PlaceMapView: View {\n    let center = CLLocationCoordinate2D(latitude: 30.0444, longitude: 31.2357)\n    var body: some View {\n        Map(initialPosition: .region(MKCoordinateRegion(\n            center: center,\n            span: MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05)\n        ))) {\n            Marker("القاهرة", coordinate: center)\n        }\n    }\n}',
          explanation: {
            ar: "خريطة عاملة بعلامة بلا إذن موقع: مكان عام لا يحتاج موقع مستخدم.",
            en: "A working map with a marker and no location permission: a public place needs no user location.",
          },
          expectedOutput:
            "خريطة متمركزة على القاهرة بعلامة اسمها في المنتصف، قابلة للسحب والتكبير بلا إذن موقع.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "إذن موقع سياقي ودقة مناسبة (Contextual Location Permission)",
          en: "Contextual location permission and fitting accuracy",
        },
        paragraphs: {
          ar: [
            "زر «أماكن قربي» يطلب إذن أثناء الاستخدام بوصف يشرح فائدة فورية، ودقة تقريبية إن كفت مدينة وطقسًا. رفض يعرض بحث مدينة يدويًا فلا تنكسر المهمة. تغير إذن من إعدادات يقرأ عند عودة التطبيق فتتحدث الواجهة بلا إعادة تشغيل.",
            "تحديثات موقع مستمرة تستهلك بطارية؛ طلب موقع واحد أو تغييرات مهمة بحسب مهمة، وإيقاف عند إتمامها. موقع خلفي دائم مهمة ملاحة أو تتبع رياضي معلن بموافقة صريحة ومؤشر نظام ظاهر، لا افتراض صامت لتطبيق محتوى.",
          ],
          en: [
            "A 'places near me' button requests WhenInUse permission with a description explaining immediate benefit, and approximate accuracy if city and weather suffice. Denial shows manual city search so the task never breaks. Permission changes in Settings are read on app return, updating the interface without restart.",
            "Continuous location updates consume battery; request one location or significant changes by task, stopping on completion. Always background location is a navigation or declared fitness-tracking task with explicit consent and a visible system indicator, not a silent default for a content app.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "import CoreLocation\n\nfinal class LocationPermission: NSObject, CLLocationManagerDelegate {\n    private let manager = CLLocationManager()\n    var onStatus: ((CLAuthorizationStatus) -> Void)?\n    override init() {\n        super.init()\n        manager.delegate = self\n        manager.desiredAccuracy = kCLLocationAccuracyKilometer\n    }\n    func requestWhenInUse() { manager.requestWhenInUseAuthorization() }\n    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {\n        onStatus?(manager.authorizationStatus)\n    }\n}",
          explanation: {
            ar: "إذن ضيق ودقة على قدر مهمة ومسار رفض مصمم في الواجهة.",
            en: "Narrow permission and task-sized accuracy with a designed denial path in the interface.",
          },
          expectedOutput:
            "مدير موقع بدقة كيلومتر تقريبية وطلب أثناء استخدام وإشعار تغير إذن للواجهة.",
        },
        table: {
          title: {
            ar: "قرار: أي دقة وإذن موقع؟ (Location Accuracy Decisions)",
            en: "Decision: which location accuracy and permission?",
          },
          headers: {
            ar: ["المهمة", "الإذن والدقة", "السبب"],
            en: ["Task", "Permission and accuracy", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "طقس مدينة",
                "أثناء استخدام وتقريبية",
                "مدينة تكفي ولا حاجة لعنوان دقيق",
              ],
              cellsEn: [
                "City weather",
                "WhenInUse and approximate",
                "City suffices; no exact address needed",
              ],
            },
            {
              cellsAr: [
                "أماكن قريبة",
                "أثناء استخدام ومتوسطة",
                "ترتيب قرب لا ملاحة منعطفات",
              ],
              cellsEn: [
                "Nearby places",
                "WhenInUse and medium",
                "Proximity ranking, not turn navigation",
              ],
            },
            {
              cellsAr: [
                "ملاحة",
                "أثناء استخدام ودقيقة مؤقتًا",
                "منعطفات تحتاج دقة وتوقف بعد وصول",
              ],
              cellsEn: [
                "Navigation",
                "WhenInUse and precise temporarily",
                "Turns need precision; stop after arrival",
              ],
            },
            {
              cellsAr: [
                "تتبع رياضي خلفي",
                "دائمًا بموافقة صريحة ومؤشر ظاهر",
                "مهمة خلفية حقيقية معلنة فقط",
              ],
              cellsEn: [
                "Background fitness tracking",
                "Always with explicit consent and visible indicator",
                "Only a real declared background task",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "خصوصية: موقع دائم بلا مهمة كسر ثقة (Always Location Without a Task)",
            en: "Privacy: always location without a task breaks trust",
          },
          body: {
            ar: "إذن موقع دائم لتطبيق محتوى يرفض متجرًا ومستخدمًا؛ أضيق إذن ودقة تكفيان مهمة معلنة سياقيًا.",
            en: "Always location for a content app is rejected by store and user alike; the narrowest permission and accuracy suffice for a declared contextual task.",
          },
        },
      },
      {
        title: {
          ar: "إشعار محلي مجدول وملغي (Scheduled Local Notification)",
          en: "Scheduled and cancelled local notification",
        },
        paragraphs: {
          ar: [
            "تذكير مهمة يجدول بمحتوى عنوان ونص ومحفز بعد ساعة ومعرّف مهمة، وإتمامها يلغي مجدولها بنفس المعرّف. إذن إشعارات يطلب عند تفعيل تذكير أول بقيمة واضحة. إشعار يفتح مهمته بمسار تنقل عميق عند نقره لا شاشة رئيسية عامة.",
            "إشعارات دفع من خادم عبر APNs لحدث خارج جهاز كرسالة أو طلب، ومحلية لزمن يعرفه الجهاز كتذكير. خلطهما يبني خادمًا لتذكير بسيط أو يفشل إشعار حدث بلا خادم. اختيار القناة بحسب مصدر الحدث.",
          ],
          en: [
            "A task reminder schedules with title and body content, a one-hour trigger, and the task identifier; completing it cancels its schedule by the same identifier. Notification permission is requested when enabling a first reminder with clear value. A notification opens its task via deep navigation path on tap, not a generic home screen.",
            "Push notifications from a server via APNs serve off-device events like a message or order; local ones serve device-known times like reminders. Confusing them builds a server for a simple reminder or fails an event notification without a server. Channel choice follows the event source.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import UserNotifications\n\nfunc scheduleReminder(taskID: String, title: String) async throws {\n    let center = UNUserNotificationCenter.current()\n    let granted = try await center.requestAuthorization(options: [.alert, .sound])\n    guard granted else { return }\n    let content = UNMutableNotificationContent()\n    content.title = "تذكير بمهمة"\n    content.body = title\n    content.sound = .default\n    let trigger = UNTimeIntervalNotificationTrigger(timeInterval: 3600, repeats: false)\n    let request = UNNotificationRequest(identifier: taskID, content: content, trigger: trigger)\n    try await center.add(request)\n}\nfunc cancelReminder(taskID: String) {\n    UNUserNotificationCenter.current()\n        .removePendingNotificationRequests(withIdentifiers: [taskID])\n}',
          explanation: {
            ar: "إذن عند قيمة وجدولة بمعرّف وإلغاء عند إتمام.",
            en: "Permission at value, scheduling by identifier, and cancellation on completion.",
          },
          expectedOutput:
            "تذكير بعد ساعة بمعرّف مهمة يلغى عند إتمامها فلا يزعج بماض منته.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إشعار بلا قيمة يطفئ إذنه (Valueless Notifications Kill Permission)",
            en: "Tip: valueless notifications kill their permission",
          },
          body: {
            ar: "كل إشعار يسحب من رصيد ثقة؛ تذكير مطلوب في وقته يبنيها وتسويق متكرر ينهي الإذن نهائيًا.",
            en: "Every notification withdraws from a trust balance; a requested on-time reminder builds it, repeated marketing ends the permission permanently.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إذن موقع دائم افتراضيًا (Always Location by Default)",
          en: "Mistake: always location by default",
        },
        body: {
          ar: "أوسع إذن بلا مهمة خلفية يرفض متجرًا ومستخدمًا؛ أثناء استخدام ودقة على قدر مهمة سياقية.",
          en: "The widest permission without a background task is rejected by store and user; WhenInUse and task-sized accuracy, contextually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تذكير لا يلغى عند إتمام (Reminder Not Cancelled on Completion)",
          en: "Mistake: reminder not cancelled on completion",
        },
        body: {
          ar: "إشعار بمهمة منجزة إزعاج يفقد ثقة؛ جدولة وإلغاء بمعرّف المهمة نفسه عند إتمامها.",
          en: "Notifying about a completed task is trust-losing annoyance; schedule and cancel by the task's own identifier on completion.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح إرسال دفع في تطبيق (Push Key in the App)",
          en: "Mistake: push sending key in the app",
        },
        body: {
          ar: "سر إرسال APNs يوزع مع تطبيق ويستخرج؛ مكانه خادمك ورمز جهاز فقط يصعد من تطبيق.",
          en: "The APNs sending secret ships with the app and gets extracted; its place is your server, with only the device token rising from the app.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة أماكن قابلة للنقر",
          en: "Exercise: a tappable places map",
        },
        prompt: {
          ar: "خريطة بثلاث علامات أماكن Identifiable ونقر يعرض اسم مكان مختار أسفل خريطة بحالة اختيار.",
          en: "A map with three Identifiable place markers; tapping shows the selected place name below the map via selection state.",
        },
        requirements: {
          ar: ["علامات بمعرّفات ثابتة.", "حالة اختيار واحدة تعرض تفاصيل."],
          en: [
            "Markers with stable identifiers.",
            "One selection state showing details.",
          ],
        },
        hint: {
          ar: "Annotation بمحتوى زر يضع اختيارًا عند نقره.",
          en: "An Annotation with button content setting selection on tap.",
        },
        solution: {
          language: "swift",
          code: 'import MapKit\nstruct Place: Identifiable {\n    let id = UUID()\n    let name: String\n    let coordinate: CLLocationCoordinate2D\n}\nstruct PlacesMapView: View {\n    @State private var selected: Place?\n    let places = [\n        Place(name: "المتحف", coordinate: .init(latitude: 30.05, longitude: 31.24)),\n        Place(name: "المكتبة", coordinate: .init(latitude: 30.04, longitude: 31.23)),\n    ]\n    var body: some View {\n        VStack {\n            Map {\n                ForEach(places) { place in\n                    Annotation(place.name, coordinate: place.coordinate) {\n                        Button(place.name) { selected = place }\n                    }\n                }\n            }\n            Text(selected?.name ?? "اختر مكانًا")\n        }\n    }\n}',
          explanation: {
            ar: "علامات بهوية ثابتة واختيار واحد يعرض تفاصيل مكان.",
            en: "Stable-identity markers and one selection showing place details.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تذكير دراسة قابل للإلغاء",
          en: "Exercise: a cancellable study reminder",
        },
        prompt: {
          ar: "زر يجدول تذكير دراسة بعد ساعة بمعرّف درس وزر إتمام يلغيه، مع رسالة حالة بحسب إذن إشعارات.",
          en: "A button scheduling a study reminder in one hour by lesson identifier and a complete button cancelling it, with a status message by notification permission.",
        },
        requirements: {
          ar: ["جدولة وإلغاء بمعرّف واحد.", "رسالة واضحة عند رفض إذن."],
          en: [
            "Schedule and cancel by one identifier.",
            "A clear message on permission denial.",
          ],
        },
        hint: {
          ar: "أعد استخدام دوال جدولة وإلغاء الدرس نفسه.",
          en: "Reuse this lesson's schedule and cancel functions.",
        },
        solution: {
          language: "swift",
          code: 'struct StudyReminderView: View {\n    @State private var status = "لا تذكير مجدول"\n    var body: some View {\n        VStack(spacing: 12) {\n            Text(status)\n            Button("ذكّرني بعد ساعة") {\n                Task {\n                    try? await scheduleReminder(taskID: "lesson-1", title: "راجع درس SwiftUI")\n                    status = "مجدول بعد ساعة"\n                }\n            }\n            Button("أتممت الدرس") {\n                cancelReminder(taskID: "lesson-1")\n                status = "ألغي التذكير"\n            }\n        }\n    }\n}',
          explanation: {
            ar: "جدولة وإلغاء بمعرّف درس وحالة واجهة تعكس كل فعل.",
            en: "Scheduling and cancelling by lesson identifier with interface state reflecting each action.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خريطة أماكن عامة لا تحتاج إذن موقع مستخدم.",
      "إذن موقع سياقي ضيق ودقة على قدر مهمة ورفض ببديل.",
      "إشعار محلي لزمن يعرفه جهاز ودفع لحدث خارج جهاز.",
      "جدولة وإلغاء إشعار بمعرّف مهمة يمنع تذكير ماض منته.",
      "مفتاح إرسال دفع سر خادم لا يصل تطبيقًا أبدًا.",
    ],
    takeawaysEn: [
      "A public-places map needs no user location permission.",
      "Location permission is contextual, narrow, task-sized in accuracy, with a denial alternative.",
      "Local notifications for device-known times; push for off-device events.",
      "Scheduling and cancelling by task identifier prevents reminding about a finished past.",
      "The push sending key is a server secret never reaching the app.",
    ],
    glossary: [
      {
        term: "علامة خريطة (Annotation)",
        definition: {
          ar: "عنصر مكان معروض على خريطة بهوية وموضع.",
          en: "A place element shown on a map with identity and position.",
        },
      },
      {
        term: "إذن أثناء الاستخدام (WhenInUse Permission)",
        definition: {
          ar: "وصول موقع فقط أثناء استخدام تطبيق ظاهر.",
          en: "Location access only while the app is in use.",
        },
      },
      {
        term: "إشعار محلي (Local Notification)",
        definition: {
          ar: "تنبيه يجدوله جهاز بلا خادم.",
          en: "An alert scheduled by the device without a server.",
        },
      },
      {
        term: "إشعار دفع (Push Notification)",
        definition: {
          ar: "تنبيه يرسله خادم عبر خدمة Apple APNs.",
          en: "An alert a server sends via Apple's APNs service.",
        },
      },
      {
        term: "رمز جهاز (Device Token)",
        definition: {
          ar: "معرّف جهاز لإرسال دفع يصعد لخادمك.",
          en: "A device identifier for push, sent up to your server.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import MapKit\n\nstruct PlaceMapView: View {\n    let center = CLLocationCoordinate2D(latitude: 30.0444, longitude: 31.2357)\n    var body: some View {\n        Map(initialPosition: .region(MKCoordinateRegion(\n            center: center,\n            span: MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05)\n        ))) {\n            Marker("القاهرة", coordinate: center)\n        }\n    }\n}',
    quiz: [
      {
        questionAr:
          "تطبيق طقس يطلب موقعًا دائمًا دقيقًا فيرفضه مستخدمون ومتجر. الإصلاح؟",
        questionEn:
          "A weather app requests always precise location and users and store refuse. The fix?",
        optionsAr: [
          "إلحاح بالإذن الدائم",
          "أثناء استخدام ودقة تقريبية سياقية وبحث مدينة يدوي عند رفض",
          "إخفاء سبب طلب",
          "موقع بلا إذن",
        ],
        optionsEn: [
          "Insisting on always permission",
          "WhenInUse approximate contextual permission with manual city search on denial",
          "Hiding the request reason",
          "Location without permission",
        ],
        answer: 1,
        explanationAr: "مدينة طقس تكفيها دقة تقريبية ضيقة الإذن وبديل رفض.",
        explanationEn:
          "Weather city needs only approximate narrow permission and a denial alternative.",
      },
      {
        questionAr:
          "تذكير مهمة منجزة يصل بعد إتمامها بيوم فيزعج مستخدمًا. السبب البنيوي؟",
        questionEn:
          "A completed task's reminder arrives a day after completion, annoying the user. Structural cause?",
        optionsAr: [
          "إشعارات لا تلغى أبدًا",
          "ساعة جهاز خاطئة حتمًا",
          "جدولة بلا إلغاء بمعرّف مهمة عند إتمامها",
          "محتوى إشعار طويل",
        ],
        optionsEn: [
          "Notifications can never cancel",
          "The device clock must be wrong",
          "Scheduling without cancellation by task identifier on completion",
          "Notification content too long",
        ],
        answer: 2,
        explanationAr: "معرّف واحد للجدولة والإلغاء يربط تذكيرًا بحياة مهمته.",
        explanationEn:
          "One identifier for scheduling and cancelling binds a reminder to its task's life.",
      },
      {
        questionAr:
          "مفتاح إرسال دفع مضمّن في تطبيق ليرسل إشعارات مباشرة. الحكم الأمني؟",
        questionEn:
          "A push sending key embedded in the app to send notifications directly. Security judgment?",
        optionsAr: [
          "آمن لأنه مخفي في كود",
          "آمن إن كان طويلًا",
          "يحتاج تشفير اسم فقط",
          "سر يوزع ويستخرج؛ إرسال من خادم ورمز جهاز فقط يصعد من تطبيق",
        ],
        optionsEn: [
          "Safe because hidden in code",
          "Safe if long",
          "It only needs name obfuscation",
          "A secret that ships and gets extracted; sending from a server, only the device token rises from the app",
        ],
        answer: 3,
        explanationAr: "أسرار إرسال مكانها خادم لا حزمة توزع على أجهزة.",
        explanationEn:
          "Sending secrets belong on a server, not in a bundle distributed to devices.",
      },
      {
        questionAr: "تذكير دراسة بعد ساعة يبنى بخادم دفع كامل. ملاحظة معمارية؟",
        questionEn:
          "A study reminder in one hour built with a full push server. Architectural note?",
        optionsAr: [
          "زمن يعرفه جهاز فإشعار محلي يكفي بلا خادم",
          "خادم دائمًا أنضج",
          "محلي لا يجدول مستقبلًا",
          "دفع أرخص دائمًا",
        ],
        optionsEn: [
          "A device-known time needs only a local notification, no server",
          "A server is always more mature",
          "Local cannot schedule future",
          "Push is always cheaper",
        ],
        answer: 0,
        explanationAr:
          "قناة إشعار بحسب مصدر حدث: زمن جهاز محلي وحدث خارجي دفع.",
        explanationEn:
          "Notification channel follows event source: device time is local, external event is push.",
      },
    ],
  },
  {
    slug: "ios-accessibility-localization-rtl",
    titleAr:
      "إتاحة iOS وتعريبها واتجاهها (Accessibility, Localization & RTL): تطبيق للجميع بالعربية أولًا",
    titleEn:
      "iOS accessibility, localization, and RTL: an app for everyone, Arabic first",
    summaryAr:
      "تطبيق عربي أولًا يصل للجميع: VoiceOver بعناوين وتلميحات دلالية، وخط ديناميكي Dynamic Type يتكبر بلا كسر تخطيط، وتباين وأهداف لمس كافية، وكتالوجات نصوص String Catalogs للترجمة والجمع العربي، واتجاه RTL بمحاذاة دلالية وأيقونات تنعكس بوعي، حتى لا تكون العربية ترجمة لاحقة بل تصميمًا أصليًا.",
    summaryEn:
      "An Arabic-first app reaching everyone: VoiceOver with semantic labels and hints, Dynamic Type scaling without breaking layout, sufficient contrast and touch targets, String Catalogs for translation and Arabic plurals, and RTL direction with semantic alignment and consciously mirrored icons—so Arabic is native design, not an afterthought translation.",
    duration: "100 دقيقة",
    source: "https://developer.apple.com/documentation/accessibility",
    prerequisitesAr: [
      "الدروس السابقة: تخطيط دلالي ومعاينات عربية وخط كبير.",
      "اختبار VoiceOver حقيقي على جهاز بإيماءات قارئ شاشة.",
    ],
    prerequisitesEn: [
      "Previous lessons: semantic layout and Arabic large-text previews.",
      "Real VoiceOver testing on a device with screen-reader gestures.",
    ],
    objectivesAr: [
      "تسمية عناصر تفاعلية لـVoiceOver بعناوين وتلميحات وقيم.",
      "تخطيط يصمد لخط ديناميكي ضخم بلا قص أو فيض.",
      "فحص تباين وأهداف لمس وعدم اعتماد على لون وحده.",
      "ترجمة نصوص بكتالوجات وجمع عربي صحيح بصيغه.",
      "اتجاه RTL بمحاذاة دلالية وأيقونات تنعكس أو تثبت بوعي.",
    ],
    objectivesEn: [
      "Label interactive elements for VoiceOver with labels, hints, and values.",
      "Layout surviving huge Dynamic Type without clipping or overflow.",
      "Check contrast and touch targets without relying on color alone.",
      "Localize text with catalogs and correct Arabic plural forms.",
      "RTL direction with semantic alignment and consciously mirrored or fixed icons.",
    ],
    explanationAr: [
      "VoiceOver قارئ شاشة ينطق عناصر بترتيب منطقي: عنوان يسمي عنصرًا، وقيمة حالته، وتلميح نتيجة فعله، وسمة دور كزر أو رأس. زر أيقونة بلا عنوان ينطق غامضًا فيضيع مستخدم كفيف. تجميع عناصر بطاقة بعنصر إتاحة واحد يختصر تنقلًا، وترتيب قراءة يتبع معنى لا موضع بصري فقط.",
      "Dynamic Type خط نظام يتكبر بإعداد مستخدم حتى أحجام إتاحة ضخمة. تخطيط مرن يلتف نصه ويتمدد صفه ويتحول صف مزدحم لعمود عند خط ضخم، بدل قص وتقليص قسري. خطوط دلالية بأدوار عنوان ونص لا أرقام صلبة، ومعاينة خط ضخم عقد بصري لكل شاشة.",
      "تباين نص وخلفية كافٍ لقراءة ضعيفة نظر، وأهداف لمس لا تقل عن 44 نقطة، ومعلومة لا تنقل بلون وحده: خطأ بلون ونص ورمز معًا. حركة متحركة تحترم تقليل حركة نظام، ووميض لا يهدد حساسية. إتاحة ليست قائمة فحص أخيرة بل قرارات تصميم يومية.",
      "كتالوجات نصوص String Catalogs تجمع مفاتيح ترجمة وحالات جمع لكل لغة في ملف واحد يحرره مترجم. عربية جمع غنية: صفر وواحد واثنان وقليل وكثير، وصيغة جمع صحيحة تفرق تطبيقًا أصليًا من مترجم آليًا. أرقام وتواريخ وعملات تنسق بلغة مستخدم ومنطقته لا بصيغ ثابتة.",
      "اتجاه RTL بمحاذاة بداية ونهاية دلالية ينعكس تخطيط تلقائيًا، وأيقونات اتجاه كسهم رجوع تنعكس بينما ساعة وشعار ووسائط تشغيل تثبت. اختبار عربي بخط ضخم وداكن معًا أقسى معاينة وأصدقها لتطبيق عربي أولًا.",
    ],
    explanationEn: [
      "VoiceOver is a screen reader speaking elements in logical order: a label naming the element, a value for its state, a hint for its action result, and a trait role like button or header. An icon button without a label speaks ambiguously and loses a blind user. Grouping card elements into one accessibility element shortens navigation, and reading order follows meaning, not visual position alone.",
      "Dynamic Type is a system font scaling with user settings up to huge accessibility sizes. Flexible layout wraps text, grows rows, and turns a crowded row into a column at huge text, instead of clipping and forced shrinking. Semantic fonts by title and body roles, not hard numbers, and a huge-text preview as a visual contract for every screen.",
      "Sufficient text-background contrast for low vision, touch targets of at least 44 points, and information never carried by color alone: error by color, text, and symbol together. Animation respects system Reduce Motion, and flashing never threatens sensitivity. Accessibility is not a final checklist but daily design decisions.",
      "String Catalogs gather translation keys and plural cases per language in one translator-edited file. Arabic plurals are rich—zero, one, two, few, many—and correct plural form distinguishes a native app from machine translation. Numbers, dates, and currencies format by user language and region, not fixed patterns.",
      "RTL direction with semantic leading/trailing alignment mirrors layout automatically; directional icons like a back arrow mirror while clock, logo, and media playback stay fixed. Testing Arabic with huge text and dark together is the harshest and truest preview for an Arabic-first app.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "زر أيقونة مفضلة بعنوان VoiceOver وقيمة حالة واضحة.",
            "شرح سطرًا سطرًا: (1) يعرف عرض زر مفضلة. (2) حالة مفضلة محلية تبدأ غير مفعلة. (3) body يصف الزر. (4) زر بفعل تبديل عند نقره. (5) فعل الزر يبدل حالة المفضلة. (6) يغلق فعل الزر ويبدأ وسمه البصري. (7) رمز قلب ممتلئ عند تفعيل وفارغ عند إيقاف. (8) حجم خط عنوان يجعل الرمز واضحًا ويتكبر مع إعدادات. (9) إطار هدف لمس 44 نقطة حد أدنى مريح للإصبع. (10) يغلق وسم الزر. (11) عنوان إتاحة يسمي الزر لقارئ شاشة بدل اسم رمز غامض. (12) قيمة إتاحة تنطق حالة تفعيل حالية. (13) تلميح إتاحة يشرح نتيجة فعل قبل تنفيذه. (14) يغلق body. (15) يغلق العرض.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A favorite icon button with a VoiceOver label and clear state value.",
            "Line by line: (1) Defines a favorite-button view. (2) Local favorite state starting off. (3) body describes the button. (4) A button toggling on tap. (5) The button action toggles favorite state. (6) Closes the action and begins its visual label. (7) A filled heart symbol when on, empty when off. (8) Title font size making the symbol clear and scaling with settings. (9) A 44-point touch-target frame, the comfortable finger minimum. (10) Closes the button label. (11) An accessibility label naming the button for screen readers instead of an ambiguous symbol name. (12) An accessibility value speaking the current on/off state. (13) An accessibility hint explaining the action result before performing it. (14) Closes body. (15) Closes the view.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct FavoriteButton: View {\n    @State private var isFavorite = false\n    var body: some View {\n        Button {\n            isFavorite.toggle()\n        } label: {\n            Image(systemName: isFavorite ? "heart.fill" : "heart")\n                .font(.title)\n                .frame(width: 44, height: 44)\n        }\n        .accessibilityLabel("المفضلة")\n        .accessibilityValue(isFavorite ? "مفعلة" : "غير مفعلة")\n        .accessibilityHint("انقر مرتين للتبديل")\n    }\n}',
          explanation: {
            ar: "زر يرى ويلمس وينطق بوضوح: إتاحة مصممة لا مضافة أخيرًا.",
            en: "A button seen, touched, and spoken clearly: accessibility designed, not appended last.",
          },
          expectedOutput:
            "زر قلب بهدف لمس 44 نقطة؛ VoiceOver ينطق «المفضلة، غير مفعلة، زر، انقر مرتين للتبديل».",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "خط ديناميكي وتخطيط مرن (Dynamic Type and Flexible Layout)",
          en: "Dynamic Type and flexible layout",
        },
        paragraphs: {
          ar: [
            "صف عنوان وسعر يتحول عمودًا عند خط إتاحة ضخم بـViewThatFits أو شرط حجم خط بيئي، فلا يقص سعر ولا يفيض عنوان عربي طويل. نص يلتف بأسطر متعددة وصف يتمدد ارتفاعه. تقليص خط قسري minimumScaleFactor حل أخير محدود لا عادة تخفي كسر تخطيط.",
            "أهداف لمس وتباين يفحصان بأدوات إتاحة Xcode ومعاينات داكن وفاتح. لون دلالي يتقلب مع وضع وتباين معزز نظام، بينما لون صلب قد يختفي في داكن. معلومة خطأ بنص ورمز لا أحمر وحده.",
          ],
          en: [
            "A title-and-price row becomes a column at huge accessibility text via ViewThatFits or an environment text-size condition, so no price clips and no long Arabic title overflows. Text wraps across lines and rows grow in height. Forced font shrinking with minimumScaleFactor is a bounded last resort, not a habit hiding broken layout.",
            "Touch targets and contrast are checked with Xcode accessibility tools and dark/light previews. Semantic color flips with mode and system increased contrast, while a hard color may vanish in dark. Error information by text and symbol, not red alone.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "struct PriceRow: View {\n    let title: String\n    let price: String\n    var body: some View {\n        ViewThatFits {\n            HStack { Text(title); Spacer(); Text(price).bold() }\n            VStack(alignment: .leading) { Text(title); Text(price).bold() }\n        }\n    }\n}",
          explanation: {
            ar: "تخطيط يتكيف مع خط مستخدم بدل إجبار مستخدم على خط مصمم.",
            en: "Layout adapting to user text size instead of forcing the user into designer text size.",
          },
          expectedOutput:
            "صف عنوان وسعر أفقي بخط عادي وعمودي بخط ضخم بلا قص ولا فيض.",
        },
        table: {
          title: {
            ar: "قرار: كيف أجعل هذا العنصر متاحًا؟ (Making Elements Accessible)",
            en: "Decision: how do I make this element accessible?",
          },
          headers: {
            ar: ["العنصر", "إتاحة واجبة", "فحص"],
            en: ["Element", "Required accessibility", "Check"],
          },
          rows: [
            {
              cellsAr: [
                "زر أيقونة",
                "عنوان وقيمة حالة وتلميح وهدف 44",
                "VoiceOver ينطق اسمًا وفعلًا واضحين",
              ],
              cellsEn: [
                "Icon button",
                "Label, state value, hint, 44 target",
                "VoiceOver speaks a clear name and action",
              ],
            },
            {
              cellsAr: [
                "صورة محتوى",
                "وصف بديل يشرح معنى لا شكلًا فقط",
                "كفيف يفهم معلومة صورة",
              ],
              cellsEn: [
                "Content image",
                "Alternative description explaining meaning, not just shape",
                "A blind user understands the image information",
              ],
            },
            {
              cellsAr: [
                "صورة زخرفية",
                "إخفاء من إتاحة حتى لا تزحم تنقلًا",
                "قارئ يتجاوز زخرفة صامتًا",
              ],
              cellsEn: [
                "Decorative image",
                "Hidden from accessibility to avoid cluttering navigation",
                "Reader silently skips decoration",
              ],
            },
            {
              cellsAr: [
                "خطأ نموذج",
                "نص سبب ورمز ولون معًا وتركيز ينقل إليه",
                "خطأ يفهم بلا رؤية لون",
              ],
              cellsEn: [
                "Form error",
                "Reason text, symbol, and color together, focus moved to it",
                "Error understood without seeing color",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وصف صورة معنى لا شكل (Describe Meaning, Not Shape)",
            en: "Note: describe meaning, not shape",
          },
          body: {
            ar: "«رسم بياني مبيعات تصعد في رمضان» معلومة، و«خط أزرق منحني» شكل لا يفيد قرارًا؛ صف ما تعلمه الصورة.",
            en: "'Sales chart rising in Ramadan' is information; 'a curved blue line' is shape aiding no decision; describe what the image teaches.",
          },
        },
      },
      {
        title: {
          ar: "كتالوجات نصوص وجمع عربي واتجاه (String Catalogs, Arabic Plurals, Direction)",
          en: "String catalogs, Arabic plurals, and direction",
        },
        paragraphs: {
          ar: [
            "نص واجهة بمفتاح في كتالوج نصوص يترجم عربيًا وإنجليزيًا مع تعليق سياق للمترجم، وجمع بعدد يختار صيغة عربية صحيحة من صفر إلى كثير. نص ملصوق بمتغيرات يكسر ترتيب كلمات لغات مختلفة؛ استيفاء داخل مفتاح مترجم يحفظ ترتيب كل لغة.",
            "محاذاة بداية ونهاية وأيقونات اتجاه تنعكس بوعي، وأرقام وتواريخ تنسق بمنطقة مستخدم. معاينة عربية خط ضخم داكن لكل شاشة قبل إصدار، واختبار VoiceOver عربي على جهاز لأن ترتيب نطق لا يرى في معاينة صامتة.",
          ],
          en: [
            "Interface text by key in a string catalog translates Arabic and English with translator context comments, and count plurals choose the correct Arabic form from zero to many. Text concatenated with variables breaks word order across languages; interpolation inside a translated key preserves each language's order.",
            "Leading/trailing alignment and directional icons mirror consciously; numbers and dates format by user region. An Arabic huge-text dark preview for every screen before release, and Arabic VoiceOver testing on device because speaking order is invisible in a silent preview.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct LessonsCountView: View {\n    let count: Int\n    var body: some View {\n        Text("lessons.count \\(count)")\n            .font(.headline)\n    }\n}\n// في كتالوج النصوص: صيغ جمع عربية لصفر وواحد واثنين وقليل وكثير\n// وفي الإنجليزية: صيغتا مفرد وجمع فقط',
          explanation: {
            ar: "مفتاح مترجم بجمع لغوي صحيح بدل لصق نص وعدد بصيغة واحدة.",
            en: "A translated key with correct linguistic plurals instead of concatenating text and count in one form.",
          },
          expectedOutput:
            "عدد دروس يظهر بصيغة جمع عربية صحيحة بحسب قيمته ولغة واجهة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العربية أولًا في معاينة واختبار (Arabic First in Preview and Testing)",
            en: "Tip: Arabic first in preview and testing",
          },
          body: {
            ar: "شاشة تصمم عربيًا بخط ضخم وVoiceOver عربي ثم تترجم إنجليزيًا أنضج من عكس يلصق عربية أخيرًا.",
            en: "A screen designed in Arabic with huge text and Arabic VoiceOver, then translated to English, is more mature than the reverse appending Arabic last.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: زر أيقونة بلا عنوان إتاحة (Icon Button Without Label)",
          en: "Mistake: icon button without accessibility label",
        },
        body: {
          ar: "قارئ شاشة ينطق اسم رمز غامضًا فيضيع فعل؛ عنوان وقيمة وتلميح لكل عنصر تفاعلي بصري.",
          en: "A screen reader speaks an ambiguous symbol name and the action is lost; label, value, and hint for every visual interactive element.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط صلب يقص عند تكبير (Hard Font Clipping on Scale)",
          en: "Mistake: hard font clipping on scale",
        },
        body: {
          ar: "أحجام خط رقمية وإطارات صلبة تنكسر بخط إتاحة؛ خطوط دلالية وتخطيط مرن ومعاينة ضخمة.",
          en: "Numeric font sizes and hard frames break at accessibility text; semantic fonts, flexible layout, and huge preview.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع عربي بصيغة واحدة (One-Form Arabic Plural)",
          en: "Mistake: one-form Arabic plural",
        },
        body: {
          ar: "«5 درس» بصيغة مفرد خطأ لغوي يفضح ترجمة لاحقة؛ كتالوج نصوص بصيغ جمع عربية كاملة.",
          en: "A singular form for five lessons is a linguistic error exposing afterthought translation; string catalogs with full Arabic plural forms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة درس متاحة",
          en: "Exercise: an accessible lesson card",
        },
        prompt: {
          ar: "بطاقة عنوان ومدة وتقدم تجمع عنصر إتاحة واحدًا بعنوان منطوق كامل وهدف لمس كاف وخط ديناميكي.",
          en: "A card with title, duration, and progress grouped as one accessibility element with a complete spoken label, sufficient touch target, and Dynamic Type.",
        },
        requirements: {
          ar: [
            "تجميع إتاحة بعنصر واحد ووصف كامل.",
            "خطوط دلالية بلا أرقام صلبة.",
          ],
          en: [
            "Accessibility grouping into one element with full description.",
            "Semantic fonts with no hard numbers.",
          ],
        },
        hint: {
          ar: "accessibilityElement(children: .combine) يجمع أبناء بطاقة.",
          en: "accessibilityElement(children: .combine) groups card children.",
        },
        solution: {
          language: "swift",
          code: 'struct LessonCardView: View {\n    let title: String\n    let minutes: Int\n    let progress: Double\n    var body: some View {\n        VStack(alignment: .leading, spacing: 8) {\n            Text(title).font(.headline)\n            Text("\\(minutes) دقيقة").foregroundStyle(.secondary)\n            ProgressView(value: progress)\n        }\n        .padding()\n        .frame(minHeight: 44)\n        .accessibilityElement(children: .combine)\n        .accessibilityLabel("\\(title)، \\(minutes) دقيقة، تقدم \\(Int(progress * 100)) بالمئة")\n    }\n}',
          explanation: {
            ar: "بطاقة تنطق معلومة كاملة بوقفة قارئ واحدة وتلمس براحة.",
            en: "A card speaking complete information in one reader stop, touched comfortably.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صف إعداد عربي إنجليزي",
          en: "Exercise: an Arabic-English settings row",
        },
        prompt: {
          ar: "صف إعداد بمحاذاة دلالية وأيقونة اتجاه تنعكس ونص مفتاح كتالوج، يعاين عربيًا وإنجليزيًا بخط ضخم.",
          en: "A settings row with semantic alignment, a mirroring directional icon, and catalog-key text, previewed in Arabic and English at huge text.",
        },
        requirements: {
          ar: ["محاذاة بداية ونهاية لا يسار ويمين.", "معاينتا لغة بخط إتاحة."],
          en: [
            "Leading/trailing alignment, not left/right.",
            "Two language previews at accessibility text.",
          ],
        },
        hint: {
          ar: "سهم تقدم نظامي ينعكس مع اتجاه تلقائيًا.",
          en: "A system forward chevron mirrors with direction automatically.",
        },
        solution: {
          language: "swift",
          code: 'struct SettingsRowView: View {\n    var body: some View {\n        HStack {\n            Image(systemName: "bell")\n            Text("settings.notifications")\n            Spacer()\n            Image(systemName: "chevron.forward")\n                .foregroundStyle(.secondary)\n        }\n        .frame(minHeight: 44)\n    }\n}\n#Preview("عربي ضخم") {\n    SettingsRowView()\n        .environment(\\.locale, Locale(identifier: "ar"))\n        .environment(\\.dynamicTypeSize, .accessibility3)\n}',
          explanation: {
            ar: "صف ينعكس عربيًا بمحاذاة دلالية ويصمد خطًا ضخمًا في معاينة.",
            en: "A row mirroring in Arabic via semantic alignment, surviving huge text in preview.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VoiceOver بعنوان وقيمة وتلميح لكل عنصر تفاعلي بصري.",
      "خط ديناميكي ضخم يختبر تخطيطًا مرنًا بلا قص.",
      "تباين وهدف لمس 44 ومعلومة لا بلون وحده.",
      "كتالوجات نصوص بجمع عربي كامل وسياق مترجم.",
      "RTL بمحاذاة دلالية وأيقونات تنعكس أو تثبت بوعي.",
    ],
    takeawaysEn: [
      "VoiceOver label, value, and hint for every visual interactive element.",
      "Huge Dynamic Type tests flexible layout without clipping.",
      "Contrast, 44-point touch targets, and information never by color alone.",
      "String catalogs with full Arabic plurals and translator context.",
      "RTL via semantic alignment and consciously mirrored or fixed icons.",
    ],
    glossary: [
      {
        term: "الإتاحة (Accessibility)",
        definition: {
          ar: "وصول ذوي إعاقات مختلفة لاستخدام تطبيق كاملًا.",
          en: "People with different disabilities using an app fully.",
        },
      },
      {
        term: "قارئ شاشة (VoiceOver)",
        definition: {
          ar: "قارئ نظام ينطق عناصر واجهة ويفعلها بإيماءات.",
          en: "System reader speaking interface elements and activating them by gestures.",
        },
      },
      {
        term: "خط ديناميكي (Dynamic Type)",
        definition: {
          ar: "حجم خط نظام يتكبر بإعداد مستخدم.",
          en: "System font size scaling with user settings.",
        },
      },
      {
        term: "كتالوج نصوص (String Catalog)",
        definition: {
          ar: "ملف مفاتيح ترجمة وجمع لكل لغة.",
          en: "A file of translation keys and plurals per language.",
        },
      },
      {
        term: "اتجاه يمين ليسار (RTL)",
        definition: {
          ar: "تخطيط عربي يبدأ من يمين وينعكس دلاليًا.",
          en: "Arabic layout starting from the right, mirroring semantically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'struct FavoriteButton: View {\n    @State private var isFavorite = false\n    var body: some View {\n        Button {\n            isFavorite.toggle()\n        } label: {\n            Image(systemName: isFavorite ? "heart.fill" : "heart")\n                .font(.title)\n                .frame(width: 44, height: 44)\n        }\n        .accessibilityLabel("المفضلة")\n        .accessibilityValue(isFavorite ? "مفعلة" : "غير مفعلة")\n        .accessibilityHint("انقر مرتين للتبديل")\n    }\n}',
    quiz: [
      {
        questionAr:
          "زر قلب بلا عنوان ينطقه VoiceOver غامضًا فيضيع مستخدم كفيف. الإصلاح؟",
        questionEn:
          "A heart button without a label speaks ambiguously in VoiceOver, losing a blind user. The fix?",
        optionsAr: [
          "قلب أكبر فقط",
          "لون أفتح",
          "عنوان وقيمة حالة وتلميح إتاحة وهدف لمس كاف",
          "إخفاء زر من قارئ",
        ],
        optionsEn: [
          "Only a bigger heart",
          "A lighter color",
          "Accessibility label, state value, hint, and sufficient touch target",
          "Hiding the button from the reader",
        ],
        answer: 2,
        explanationAr: "عنصر بصري تفاعلي يحتاج اسمًا وحالة وفعلًا منطوقًا واضحًا.",
        explanationEn:
          "A visual interactive element needs a spoken name, state, and action clearly.",
      },
      {
        questionAr:
          "شاشة تنكسر قصًا وفيضًا عند خط إتاحة ضخم عربي. البنية الأقوى؟",
        questionEn:
          "A screen breaks with clipping and overflow at huge Arabic accessibility text. Stronger structure?",
        optionsAr: [
          "خط صلب أصغر للجميع",
          "منع تكبير خط",
          "قص نص زائد صامتًا",
          "خطوط دلالية وتخطيط مرن يتحول عمودًا ومعاينة ضخمة عقدًا",
        ],
        optionsEn: [
          "A smaller hard font for everyone",
          "Blocking text scaling",
          "Silently clipping extra text",
          "Semantic fonts and flexible layout turning to a column, with huge preview as contract",
        ],
        answer: 3,
        explanationAr: "تخطيط يتكيف مع خط مستخدم بدل إجبار مستخدم على خط مصمم.",
        explanationEn:
          "Layout adapts to user text instead of forcing the user into designer text.",
      },
      {
        questionAr:
          "عدد دروس يظهر بصيغة جمع عربية خاطئة لأعداد مختلفة. الأداة الصحيحة؟",
        questionEn:
          "Lesson counts show wrong Arabic plural forms for different numbers. Correct tool?",
        optionsAr: [
          "كتالوج نصوص بصيغ جمع عربية كاملة لكل حالة عدد",
          "صيغة واحدة لكل أعداد",
          "أرقام فقط بلا كلمة",
          "ترجمة آلية عند عرض",
        ],
        optionsEn: [
          "String catalogs with full Arabic plural forms per count case",
          "One form for all counts",
          "Numbers only without a word",
          "Machine translation at display",
        ],
        answer: 0,
        explanationAr: "جمع عربي غني يحتاج صيغ لغة كاملة في كتالوج مترجم.",
        explanationEn:
          "Rich Arabic plurals need full language forms in a translator catalog.",
      },
      {
        questionAr:
          "خطأ نموذج يشار إليه بأحمر فقط فيفوته ضعيف نظر ألوان. القاعدة؟",
        questionEn:
          "A form error indicated by red alone is missed by color-vision deficiency. The rule?",
        optionsAr: [
          "أحمر أفتح",
          "معلومة بنص سبب ورمز ولون معًا لا لون وحده",
          "وميض خطأ",
          "صوت فقط",
        ],
        optionsEn: [
          "Brighter red",
          "Information by reason text, symbol, and color together, never color alone",
          "Flashing the error",
          "Sound only",
        ],
        answer: 1,
        explanationAr: "قنوات معلومة متعددة تصل لمن لا يرى قناة واحدة.",
        explanationEn:
          "Multiple information channels reach those who cannot perceive one channel.",
      },
    ],
  },
  {
    slug: "ios-testing-xctest-swift-testing-ui",
    titleAr:
      "اختبارات iOS (Testing): وحدة وواجهة وبدائل تثبت الجودة قبل مستخدم",
    titleEn:
      "iOS testing: unit, interface, and doubles proving quality before users",
    summaryAr:
      "جودة مثبتة لا مدعاة: اختبارات وحدة Swift Testing وXCTest لمنطق نقي ونماذج عرض ببدائل خدمة، واختبارات واجهة UI Tests لمهام مستخدم كاملة بمعرّفات إتاحة، وتغطية ذات معنى لا رقم تجميلي، واختبارات تعمل في خط أنابيب عند كل تغيير، حتى يصل عطل لاختبار أحمر قبل مستخدم غاضب.",
    summaryEn:
      "Proven quality, not claimed: Swift Testing and XCTest unit tests for pure logic and view models with service doubles, UI tests for complete user tasks via accessibility identifiers, meaningful coverage rather than a cosmetic number, and tests running in a pipeline on every change—so a defect reaches a red test before an angry user.",
    duration: "100 دقائق",
    source: "https://developer.apple.com/documentation/testing",
    prerequisitesAr: [
      "الدروس السابقة: منطق نقي ونموذج عرض وخدمات خلف بروتوكولات وبدائل.",
      "اختبارات واجهة تحتاج محاكيًا ووقت تشغيل أطول من وحدة.",
    ],
    prerequisitesEn: [
      "Previous lessons: pure logic, view models, protocol services, and doubles.",
      "UI tests need a Simulator and longer runtime than unit tests.",
    ],
    objectivesAr: [
      "كتابة اختبار وحدة Swift Testing لمنطق نقي بحالات حدود.",
      "اختبار نموذج عرض ببديل خدمة نجاحًا وفشلًا وفراغًا.",
      "اختبار واجهة مهمة كاملة بمعرّفات إتاحة ثابتة.",
      "قراءة فشل اختبار وتشخيص سبب لا تعديل توقع أعمى.",
      "اختيار ما يختبر بوحدة وما يختبر بواجهة بتوازن هرم.",
    ],
    objectivesEn: [
      "Write a Swift Testing unit test for pure logic with boundary cases.",
      "Test a view model with a service double for success, failure, and empty.",
      "UI-test a complete task via stable accessibility identifiers.",
      "Read a test failure and diagnose cause, not blindly edit expectations.",
      "Choose what tests by unit versus interface with pyramid balance.",
    ],
    explanationAr: [
      "اختبار وحدة يفحص منطقًا صغيرًا بمدخلات معلومة ونتيجة متوقعة: خصم ومتوسط ناجحين وتصنيف خطأ. Swift Testing حديث بماكرو @Test وتأكيد #expect ووسائط حالات متعددة، وXCTest أقدم واسع في مشاريع قائمة. منطق نقي مستخرج من واجهة يختبر بسطر، ومنطق داخل body لا يختبر إلا بواجهة بطيئة هشة.",
      "نموذج عرض يختبر ببديل خدمة: نجاح ببيانات، وفشل بخطأ مصنف، وفراغ بقائمة خالية، فيؤكد حالة شاشة بعد فعل تحميل. لا شبكة حقيقية في اختبار وحدة: بطيئة ومتقلبة وتفشل لأسباب خارج كود. بديل ذاكرة حتمي سريع يعيد سيناريو معلنًا كل مرة.",
      "اختبار واجهة UI Test يقود تطبيقًا كاملًا كالمستخدم: يفتح شاشة وينقر زرًا بمعرّف إتاحة ثابت ويكتب نصًا ويؤكد ظهور نتيجة. قيمته مهام حرجة كاملة كدخول وشراء وإضافة مهمة، وثمنه بطء وهشاشة عند تغير واجهة. هرم اختبار: وحدات كثيرة سريعة، وتكامل متوسط، وواجهة قليلة حرجة.",
      "تغطية رقم يقيس أسطرًا منفذة لا صحة توقعات؛ اختبار بلا تأكيد ذي معنى يرفع رقمًا ويخفي عطلًا. فشل اختبار إشارة تشخيص: أعد إنتاجًا واقرأ توقعًا وفعليًا وحدد إن كان كود أم اختبار أم بيئة تغير. اختبارات تعمل آليًا عند كل دفع في خط أنابيب درس إنتاج لاحق.",
    ],
    explanationEn: [
      "A unit test checks small logic with known inputs and expected results: discount, passing average, error classification. Swift Testing is modern with @Test macro, #expect assertions, and parameterized cases; XCTest is older and widespread in existing projects. Pure logic extracted from the interface tests in one line; logic inside body tests only via slow fragile interface tests.",
      "A view model tests with a service double: success with data, failure with classified error, empty with an empty list, asserting screen state after a load action. No real network in unit tests: slow, flaky, failing for reasons outside code. A deterministic memory double returns a declared scenario every time.",
      "A UI test drives the whole app like a user: opens a screen, taps a button by stable accessibility identifier, types text, and asserts a result appears. Its value is complete critical tasks like sign-in, purchase, and adding a task; its cost is slowness and fragility when interface changes. The test pyramid: many fast units, medium integration, few critical interface tests.",
      "Coverage measures executed lines, not expectation correctness; a test without meaningful assertion raises a number and hides a defect. A test failure is a diagnostic signal: reproduce, read expected versus actual, and determine whether code, test, or environment changed. Tests run automatically on every push in the later production pipeline lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: An Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "اختبار خصم نقي بثلاث حالات: عادي وصفر وبلا خصم.",
            "شرح سطرًا سطرًا: (1) يستورد إطار اختبار Swift Testing الحديث. (2) يستورد وحدة التطبيق قابلة للاختبار للوصول لداخلها. (3) سطر فارغ. (4) اختبار معلّم بـ@Test يفحص تطبيق خصم. (5) تأكيد #expect أن مجموع مئة بخصم عشرة بالمئة تسعون. (6) يغلق الاختبار الأول. (7) اختبار غياب خصم يبقي مجموعًا كاملًا. (8) تأكيد أن خصمًا غائبًا لا يغير خمسين. (9) يغلق الاختبار الثاني. (10) اختبار سلة فارغة نتيجتها صفر مهما كان خصم. (11) تأكيد صفر سلة فارغة حالة حدود مهمة. (12) يغلق الاختبار الثالث.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال، وتوقّع النتيجة قبل التشغيل، ثم قارنها بالمخرجات المتوقعة.",
          ],
          en: [
            "A pure discount test in three cases: normal, zero, and no discount.",
            "Line by line: (1) Imports the modern Swift Testing framework. (2) Imports the app module as testable for internal access. (3) A blank line. (4) A @Test-marked test checking discount application. (5) An #expect assertion that one hundred with ten percent discount is ninety. (6) Closes the first test. (7) A no-discount test keeping the full total. (8) Asserting absent discount leaves fifty unchanged. (9) Closes the second test. (10) An empty-cart test resulting in zero whatever the discount. (11) Asserting empty-cart zero, an important boundary case. (12) Closes the third test.",
            "Try it: change exactly one value, predict the result before running, then compare with the expected output.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            "import Testing\n@testable import SanadApp\n\n@Test func discountAppliesPercent() {\n    #expect(cartTotal(items: [CartItem(price: 50, quantity: 2)], discountPercent: 10) == 90)\n}\n@Test func noDiscountKeepsTotal() {\n    #expect(cartTotal(items: [CartItem(price: 50, quantity: 1)], discountPercent: nil) == 50)\n}\n@Test func emptyCartIsZero() {\n    #expect(cartTotal(items: [], discountPercent: 20) == 0)\n}",
          explanation: {
            ar: "منطق نقي يثبت بثلاث حالات حدود في اختبارات سريعة حتمية.",
            en: "Pure logic proven in three boundary cases by fast deterministic tests.",
          },
          expectedOutput:
            "ثلاثة اختبارات خضراء: خصم يطبق وغيابه يبقي مجموعًا وسلة فارغة صفر.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict Before You Run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقع قبل التشغيل يحوّل المثال من قراءة سلبية إلى مهارة: إن خالفت النتيجة توقعك فهذا هو موضع التعلم الحقيقي.",
            en: "Predicting before running turns the example from passive reading into skill: when the result defies your prediction, that is where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "اختبار نموذج عرض ببديل خدمة (View Model Test with Double)",
          en: "View model test with a service double",
        },
        paragraphs: {
          ar: [
            "بديل خدمة يعيد سيناريو معلنًا: بيانات أو خطأ أو فراغ، ونموذج عرض يحمل فيؤكد اختبار حالة شاشة نهائية. اختبار غير متزامن ينتظر فعل تحميل بلا نوم زمني هش. بديل يسجل استدعاءات يؤكد أن إعادة محاولة استدعت خدمة فعلًا.",
            "لا شبكة ولا قرص ولا ساعة حقيقية في اختبار وحدة إن أمكن حقن بدائلها؛ حتمية وسرعة شرطا اختبار يعمل عند كل تغيير. اختبار متقلب ينجح ويفشل بلا تغيير كود يفقد ثقة فريق فيتجاهل أحمر حقيقيًا لاحقًا.",
          ],
          en: [
            "A service double returns a declared scenario—data, error, or empty—and the view model loads while the test asserts final screen state. An async test awaits the load action with no fragile time sleeping. A recording double asserts retry actually called the service.",
            "No network, disk, or real clock in unit tests when doubles can inject; determinism and speed are conditions for tests running on every change. A flaky test passing and failing without code change loses team trust, so a later real red gets ignored.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'struct StubBookService: BookServiceProtocol {\n    let result: Result<[String], Error>\n    func fetchBooks() async throws -> [String] { try result.get() }\n}\n@Test func loadFailureShowsErrorState() async {\n    let model = BooksViewModel(service: StubBookService(result: .failure(URLError(.notConnectedToInternet))))\n    await model.load()\n    if case .failed = model.state {\n        #expect(true)\n    } else {\n        Issue.record("توقعنا حالة خطأ")\n    }\n}',
          explanation: {
            ar: "بديل حتمي وسيناريو فشل معلن وحالة شاشة مؤكدة بلا شبكة حقيقية.",
            en: "A deterministic double, declared failure scenario, and asserted screen state with no real network.",
          },
          expectedOutput:
            "اختبار أخضر يؤكد أن فشل خدمة يضع شاشة في حالة خطأ لا محتوى فارغًا صامتًا.",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى اختبار؟ (Choosing Test Levels)",
            en: "Decision: which test level?",
          },
          headers: {
            ar: ["المستوى", "يفحص", "ثمنه"],
            en: ["Level", "It checks", "Its cost"],
          },
          rows: [
            {
              cellsAr: [
                "وحدة Unit",
                "منطق نقي وحساب وتصنيف وحالات حدود",
                "لا يثبت تركيب شاشة كاملة",
              ],
              cellsEn: [
                "Unit",
                "Pure logic, calculation, classification, boundaries",
                "Does not prove whole-screen assembly",
              ],
            },
            {
              cellsAr: [
                "نموذج عرض ببديل",
                "حالة شاشة بعد أفعال وسيناريوهات خدمة",
                "لا يثبت شبكة أو واجهة حقيقية",
              ],
              cellsEn: [
                "View model with double",
                "Screen state after actions and service scenarios",
                "Does not prove real network or interface",
              ],
            },
            {
              cellsAr: [
                "تكامل Integration",
                "خدمة حقيقية محلية وحفظ وترحيل",
                "أبطأ وبيئة أثقل إعدادًا",
              ],
              cellsEn: [
                "Integration",
                "Real local service, persistence, migration",
                "Slower with heavier environment setup",
              ],
            },
            {
              cellsAr: [
                "واجهة UI",
                "مهمة مستخدم كاملة حرجة من فتح لنتيجة",
                "بطيء وهش عند تغير واجهة",
              ],
              cellsEn: [
                "UI",
                "A complete critical user task from open to result",
                "Slow and fragile when interface changes",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار متقلب يفقد ثقة (Flaky Tests Lose Trust)",
            en: "Warning: flaky tests lose trust",
          },
          body: {
            ar: "اختبار ينجح ويفشل بلا تغيير كود يعلم فريقًا تجاهل أحمر؛ أصلح حتميته أو احذفه بوعي لا تتركه يصرخ كذبًا.",
            en: "A test passing and failing without code change teaches a team to ignore red; fix its determinism or consciously remove it—never leave it crying wolf.",
          },
        },
      },
      {
        title: {
          ar: "اختبار واجهة مهمة كاملة (UI Test for a Complete Task)",
          en: "UI test for a complete task",
        },
        paragraphs: {
          ar: [
            "اختبار واجهة يفتح تطبيقًا وينقر إضافة بمعرّف إتاحة ثابت ويكتب عنوان مهمة ويحفظ ويؤكد ظهورها في قائمة. معرّفات ثابتة لا تتغير بترجمة نص زر. انتظار ظهور عنصر بمهلة بدل نوم ثابت هش. مهام حرجة قليلة مختارة بعناية لا كل زر في تطبيق.",
            "لقطة شاشة عند فشل واجهة وسجل خطوات يسرعان تشخيصًا في خط أنابيب بعيد. اختبار واجهة يفشل بتغير نص تسويقي هش؛ معرّف دلالي ثابت يفصل اختبارًا عن صياغة عرض.",
          ],
          en: [
            "A UI test opens the app, taps add by stable accessibility identifier, types a task title, saves, and asserts it appears in the list. Stable identifiers do not change with button-text translation. Waiting for element appearance with a timeout instead of fragile fixed sleeping. Few carefully chosen critical tasks, not every button in the app.",
            "A screenshot on interface failure and a step log speed diagnosis in a remote pipeline. A UI test failing on marketing-text change is fragile; a stable semantic identifier separates the test from display wording.",
          ],
        },
        code: {
          language: "swift",
          snippet:
            'import XCTest\n\nfinal class AddTaskUITests: XCTestCase {\n    func testAddTaskAppearsInList() {\n        let app = XCUIApplication()\n        app.launch()\n        app.buttons["addTaskButton"].tap()\n        let field = app.textFields["taskTitleField"]\n        XCTAssertTrue(field.waitForExistence(timeout: 2))\n        field.tap()\n        field.typeText("مهمة اختبار")\n        app.buttons["saveTaskButton"].tap()\n        XCTAssertTrue(app.staticTexts["مهمة اختبار"].waitForExistence(timeout: 2))\n    }\n}',
          explanation: {
            ar: "معرّفات إتاحة ثابتة وانتظار ظهور بمهلة لا نوم ثابت هش.",
            en: "Stable accessibility identifiers and appearance waiting with timeout, not fragile fixed sleep.",
          },
          expectedOutput:
            "اختبار واجهة أخضر يضيف مهمة كالمستخدم ويؤكد ظهورها في قائمة.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر سلوكًا لا تنفيذًا داخليًا (Test Behavior, Not Internals)",
            en: "Tip: test behavior, not internals",
          },
          body: {
            ar: "اختبار يؤكد نتيجة وحالة ظاهرة يصمد لإعادة هيكلة، واختبار يفتش تفاصيل خاصة ينكسر بكل تحسين داخلي.",
            en: "A test asserting visible result and state survives refactoring; a test inspecting private details breaks on every internal improvement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة حقيقية في اختبار وحدة (Real Network in Unit Tests)",
          en: "Mistake: real network in unit tests",
        },
        body: {
          ar: "بطء وتقلب وفشل خارج كود يفسد حتمية؛ بديل خدمة معلن سيناريو في وحدة وتكامل منفصل للشبكة.",
          en: "Slowness, flakiness, and failure outside code ruin determinism; a declared-scenario service double in units, separate integration for network.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغطية رقم بلا تأكيدات (Coverage Without Assertions)",
          en: "Mistake: coverage without assertions",
        },
        body: {
          ar: "أسطر منفذة بلا توقعات ترفع رقمًا وتخفي عطلًا؛ تأكيد سلوك وحالات حدود قيمة اختبار حقيقية.",
          en: "Executed lines without expectations raise a number and hide defects; behavior assertions and boundary cases are a test's real value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار واجهة لكل زر (UI Test for Every Button)",
          en: "Mistake: UI test for every button",
        },
        body: {
          ar: "بطء وهشاشة يخنقان خط أنابيب؛ هرم وحدات كثيرة وواجهة مهام حرجة قليلة مختارة.",
          en: "Slowness and fragility choke the pipeline; a pyramid of many units and few chosen critical-task interface tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبارات متوسط ناجحين",
          en: "Exercise: passing-average tests",
        },
        prompt: {
          ar: "اختبارات Swift Testing لدالة متوسط ناجحين: كل ناجح وبعض راسب وكل راسب وقائمة فارغة وحد ستين بالضبط.",
          en: "Swift Testing tests for a passing-average function: all passing, some failing, all failing, empty list, and exactly-sixty boundary.",
        },
        requirements: {
          ar: ["حالة حد ستين ناجحة صراحة.", "قائمة فارغة صفر بلا انهيار قسمة."],
          en: [
            "Exactly sixty explicitly passing.",
            "Empty list zero with no division crash.",
          ],
        },
        hint: {
          ar: "وسائط حالات متعددة تختصر اختبارات متشابهة إن أردت.",
          en: "Parameterized cases shorten similar tests if desired.",
        },
        solution: {
          language: "swift",
          code: "import Testing\n@Test func passingAverageCases() {\n    #expect(passingAverage([80, 100]) == 90)\n    #expect(passingAverage([60, 40]) == 60)\n    #expect(passingAverage([10, 20]) == 0)\n    #expect(passingAverage([]) == 0)\n}",
          explanation: {
            ar: "حالات حدود وفراغ تثبت دالة قبل أن تصل شاشة مستخدم.",
            en: "Boundary and empty cases proving a function before it reaches a user screen.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار نموذج عرض نجاح وفراغ",
          en: "Exercise: view model success and empty tests",
        },
        prompt: {
          ar: "بديلا خدمة نجاح ببيانات وفراغ بقائمة خالية واختباران يؤكدان حالة محتوى وحالة فارغة بعد تحميل.",
          en: "Two service doubles—success with data and empty with an empty list—and two tests asserting content and empty states after loading.",
        },
        requirements: {
          ar: ["بديل حتمي بلا شبكة.", "تأكيد حالة شاشة لا تفاصيل داخلية."],
          en: [
            "A deterministic double with no network.",
            "Assert screen state, not internal details.",
          ],
        },
        hint: {
          ar: "سيناريو معلن لكل اختبار في بديله الخاص.",
          en: "A declared scenario per test in its own double.",
        },
        solution: {
          language: "swift",
          code: '@Test func loadSuccessShowsContent() async {\n    let model = BooksViewModel(service: StubBookService(result: .success(["كتاب"])))\n    await model.load()\n    if case .content(let items) = model.state {\n        #expect(items == ["كتاب"])\n    } else { Issue.record("توقعنا محتوى") }\n}\n@Test func loadEmptyShowsEmptyState() async {\n    let model = BooksViewModel(service: StubBookService(result: .success([])))\n    await model.load()\n    if case .empty = model.state { #expect(true) }\n    else { Issue.record("توقعنا فراغًا") }\n}',
          explanation: {
            ar: "سيناريوهان حتميان يثبتان وجهي شاشة قبل مستخدم حقيقي.",
            en: "Two deterministic scenarios proving two screen faces before a real user.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منطق نقي يختبر وحدة سريعة بحالات حدود وفراغ.",
      "نموذج عرض يختبر ببديل خدمة نجاحًا وفشلًا وفراغًا بلا شبكة.",
      "اختبار واجهة لمهام حرجة قليلة بمعرّفات إتاحة ثابتة.",
      "تغطية بلا تأكيدات رقم تجميلي لا جودة مثبتة.",
      "اختبار متقلب يصلح حتميته أو يحذف بوعي لا يترك صارخًا.",
    ],
    takeawaysEn: [
      "Pure logic unit-tests fast with boundary and empty cases.",
      "View models test with service doubles for success, failure, and empty—no network.",
      "UI tests cover few critical tasks via stable accessibility identifiers.",
      "Coverage without assertions is a cosmetic number, not proven quality.",
      "A flaky test gets its determinism fixed or conscious removal, never left crying wolf.",
    ],
    glossary: [
      {
        term: "اختبار وحدة (Unit Test)",
        definition: {
          ar: "فحص منطق صغير بمدخلات ونتيجة متوقعة.",
          en: "Checking small logic with inputs and expected result.",
        },
      },
      {
        term: "بديل خدمة (Service Double)",
        definition: {
          ar: "تنفيذ حتمي مبسط يحل محل خدمة حقيقية باختبار.",
          en: "A deterministic simplified implementation replacing a real service in tests.",
        },
      },
      {
        term: "اختبار واجهة (UI Test)",
        definition: {
          ar: "قيادة تطبيق كامل كالمستخدم لمهمة حرجة.",
          en: "Driving the whole app like a user through a critical task.",
        },
      },
      {
        term: "هرم الاختبار (Test Pyramid)",
        definition: {
          ar: "وحدات كثيرة وتكامل متوسط وواجهة قليلة.",
          en: "Many units, medium integration, few interface tests.",
        },
      },
      {
        term: "اختبار متقلب (Flaky Test)",
        definition: {
          ar: "اختبار ينجح ويفشل بلا تغيير كود.",
          en: "A test passing and failing without code change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import Testing\n@testable import SanadApp\n\n@Test func discountAppliesPercent() {\n    #expect(cartTotal(items: [CartItem(price: 50, quantity: 2)], discountPercent: 10) == 90)\n}\n@Test func noDiscountKeepsTotal() {\n    #expect(cartTotal(items: [CartItem(price: 50, quantity: 1)], discountPercent: nil) == 50)\n}\n@Test func emptyCartIsZero() {\n    #expect(cartTotal(items: [], discountPercent: 20) == 0)\n}",
    quiz: [
      {
        questionAr:
          "اختبار وحدة يجلب شبكة حقيقية فيفشل أحيانًا بلا تغيير كود. الإصلاح البنيوي؟",
        questionEn:
          "A unit test fetching real network sometimes fails without code change. Structural fix?",
        optionsAr: [
          "إعادة تشغيل حتى ينجح",
          "حذف تأكيدات",
          "نوم أطول قبل تأكيد",
          "بديل خدمة حتمي بسيناريو معلن وتكامل شبكة منفصل",
        ],
        optionsEn: [
          "Rerunning until it passes",
          "Deleting assertions",
          "Longer sleep before asserting",
          "A deterministic service double with declared scenario and separate network integration",
        ],
        answer: 3,
        explanationAr:
          "حتمية اختبار وحدة شرط ثقة؛ شبكة حقيقية مكانها تكامل منفصل.",
        explanationEn:
          "Unit-test determinism is a trust condition; real network belongs in separate integration.",
      },
      {
        questionAr:
          "تغطية تسعين بالمئة وعطل خصم يصل مستخدمًا لأن اختبارات بلا تأكيدات حدود. الدرس؟",
        questionEn:
          "Ninety percent coverage yet a discount defect reaches users because tests lack boundary assertions. The lesson?",
        optionsAr: [
          "تغطية أسطر لا صحة توقعات؛ تأكيد سلوك وحدود قيمة حقيقية",
          "تغطية مئة تحل كل شيء",
          "حذف اختبارات",
          "ألوان تقارير أجمل",
        ],
        optionsEn: [
          "Line coverage is not expectation correctness; behavior and boundary assertions are real value",
          "One hundred percent coverage solves everything",
          "Deleting tests",
          "Prettier report colors",
        ],
        answer: 0,
        explanationAr: "رقم تنفيذ بلا توقعات يخفي عطلًا خلف شعور جودة زائف.",
        explanationEn:
          "An execution number without expectations hides defects behind false quality feeling.",
      },
      {
        questionAr: "اختبار واجهة ينكسر كل تغيير نص زر تسويقي. الفصل الصحيح؟",
        questionEn:
          "A UI test breaks on every marketing button-text change. Correct separation?",
        optionsAr: [
          "تثبيت نصوص تسويق أبدًا",
          "معرّف إتاحة دلالي ثابت يفصل اختبارًا عن صياغة عرض",
          "حذف اختبار مهمة حرجة",
          "بحث بموضع شاشة",
        ],
        optionsEn: [
          "Freezing marketing text forever",
          "A stable semantic accessibility identifier separating test from display wording",
          "Deleting the critical-task test",
          "Searching by screen position",
        ],
        answer: 1,
        explanationAr: "معرّف ثابت يختبر سلوكًا لا صياغة تتغير بقرار منتج.",
        explanationEn:
          "A stable identifier tests behavior, not wording changing by product decision.",
      },
      {
        questionAr:
          "كل زر في تطبيق له اختبار واجهة فصار خط أنابيب بطيئًا هشًا. التوازن؟",
        questionEn:
          "Every button has a UI test, making the pipeline slow and fragile. The balance?",
        optionsAr: [
          "واجهة أكثر لكل حالة",
          "إلغاء اختبارات كلها",
          "هرم: وحدات كثيرة سريعة وواجهة مهام حرجة قليلة",
          "تشغيل اختبارات شهريًا فقط",
        ],
        optionsEn: [
          "More interface tests per case",
          "Cancelling all tests",
          "A pyramid: many fast units and few critical-task interface tests",
          "Running tests monthly only",
        ],
        answer: 2,
        explanationAr: "مستوى اختبار على قدر قيمة وثمن سرعة وهشاشة.",
        explanationEn:
          "Test level sized to value against speed and fragility cost.",
      },
    ],
  },
];
