import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "mobile-cloud-forensics-overview",
    titleAr:
      "جنائيات الجوال والسحابة (Mobile & Cloud Forensics): نظرة عملية وحدود",
    titleEn: "Mobile and Cloud Forensics: Practical Overview and Limits",
    summaryAr:
      "الهاتف حاسوب مقفل مشفر في جيب، والسحابة حاسوب غيرك بتصريح وعقد. نظرة عملية على استخراج جوال منطقي ومادي، ونسخ احتياطية، وبيانات سحابية وطلبات مزود، وحدود تشفير وقانون وخصوصية لا تتجاوزها مهارة تقنية.",
    summaryEn:
      "A phone is a locked encrypted computer in a pocket; the cloud is someone else's computer under authorization and contract. A practical overview of logical/physical mobile extraction, backups, cloud data and provider requests, and encryption, legal, and privacy limits no technical skill overrides.",
    duration: "75 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/101/r1/upd1/final",
    prerequisitesAr: [
      "تطاير وحيازة وتصريح وحدود نسبة فعل لشخص.",
      "استخدام هاتف وسحابة يومي؛ الاستخراج من الصفر.",
    ],
    prerequisitesEn: [
      "Volatility, custody, authorization, and person-attribution limits.",
      "Everyday phone/cloud use; extraction from zero.",
    ],
    objectivesAr: [
      "التمييز بين استخراج جوال منطقي ومادي ونسخة احتياطية.",
      "التعامل مع هاتف مقفل ومشفر بلا تجريب رمز أو عبث.",
      "فهم مصادر سحابية: حساب ومزامنة وسجلات مزود ونسخ.",
      "طلب بيانات مزود بقنوات قانونية وتصريح ونطاق ضيق.",
      "توثيق حدود تشفير وتطبيقات وخصوصية في كل استنتاج.",
    ],
    objectivesEn: [
      "Distinguish logical, physical mobile extraction, and backup.",
      "Handle a locked encrypted phone without PIN guessing or tampering.",
      "Understand cloud sources: account, sync, provider logs, backups.",
      "Request provider data through legal channels, authorization, narrow scope.",
      "Document encryption, app, and privacy limits in every conclusion.",
    ],
    explanationAr: [
      "هاتف حديث مشفر افتراضيًا ومقفل برمز أو بصمة، وتطبيقاته معزولة بصناديق (Sandbox: عزل كل تطبيق ببياناته). استخراج منطقي (Logical Extraction) يأخذ ما يتيحه نظام/تطبيق عبر واجهات ونسخ احتياطية: رسائل وصور وجهات وملفات متاحة، بلا محذوف عميق غالبًا. استخراج مادي (Physical Extraction) صورة أعمق لذاكرة تخزين قد تشمل محذوفًا، ويصعب جدًا مع تشفير وقفل حديثين وأجهزة محدثة، وأدوات متخصصة كـCellebrite وGrayKey في مختبرات مختصة بتصريح قضائي غالبًا. نسخة احتياطية حاسوب أو سحابة قد تكون أغنى وأسهل قانونيًا بتصريح مالكها.",
      "هاتف مقفل عند الاستلام: صوّر حالته وشاشته إن ظهرت، أبقِه مشحونًا، اعزل إشارة بحقيبة فاراداي عند إجراء مختص، ولا تجرب رمزًا ولا بصمة ولا توصله بحاسوبك عشوائيًا؛ محاولات فاشلة قد تؤخر أو تمسح، وتوصيل قد يزامن أو يعدل. حالة «مفتوح غير مقفل» هشة وثمينة: قرار فوري موثق مع جهة مختصة لحفظ جلسة وبيانات متطايرة ضمن تصريح. تطبيقات محادثة مشفرة طرفًا لطرف (End-to-End Encryption: محتوى يقرأه الطرفان فقط) قد لا تترك محتوى خادم، وآثار جهاز ونسخ احتياطية تحكم المتاح.",
      "سحابة (Cloud) بيانات على خوادم مزود: بريد وملفات وصور ونسخ هاتف وسجلات دخول ومشاركة ومواقع. وصول بتصريح مالك حساب أو طلب قانوني لمزود عبر قنواته، بنطاق حساب وفترة وموضوع ضيق، لا ببيانات اعتماد وجدتها في دليل ولا بثغرة. مزامنة تعني حذفًا أو تعديلًا ينتشر لأجهزة، ونسخ إصدارات وسلة سحابية وسجلات مشاركة قد تستعيد قصة. أوقات مزود ومناطقه وسياسات احتفاظه توثق، وطلب حفظ مبكر قبل انتهاء احتفاظ. خصوصية أشد: حساب عائلي/عمل مشترك يخلط أشخاصًا، ونسبة فعل تحتاج تقاطع جهاز وجلسة وحضور.",
    ],
    explanationEn: [
      "A modern phone is encrypted by default, locked by PIN or biometrics, apps isolated in sandboxes (each app confined to its data). Logical extraction takes what the OS/app exposes via interfaces and backups: messages, photos, contacts, available files, usually without deep deleted data. Physical extraction is a deeper storage-memory image possibly including deleted data, very hard with modern encryption/locking and updated devices; specialized tools like Cellebrite and GrayKey in competent labs, usually under judicial authorization. A computer or cloud backup may be richer and legally easier with owner authorization.",
      "Locked phone on receipt: photograph state and screen if visible, keep charged, isolate signal in a Faraday bag under competent procedure, never guess PIN or try biometrics or plug into your computer randomly; failed attempts may delay or wipe, and connecting may sync or modify. 'On and unlocked' is fragile and precious: immediate documented decision with competent authority to preserve session and volatile data within authorization. End-to-end encrypted chat apps (only endpoints read content) may leave no server content; device artifacts and backups govern availability.",
      "Cloud is data on provider servers: email, files, photos, phone backups, logon/sharing/location logs. Access by account-owner authorization or legal provider request through its channels, narrow account/period/topic scope — never with credentials found in evidence or via a vulnerability. Sync means deletion or edits propagate to devices; version history, cloud trash, and sharing logs may restore a story. Provider times, zones, and retention policies are documented, with early preservation request before retention ends. Privacy is sharper: shared family/work accounts mix people, and person attribution needs device, session, and attendance intersection.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قرار هاتف مقفل وخريطة مصادر سحابية",
          en: "From zero: locked-phone decision and cloud source map",
        },
        paragraphs: {
          ar: [
            "مثال قرار تعليمي: هاتف مقفل مشفر بلا تصريح فتح. (1) أسئلة حالة وتصريح وشحن وإشارة. (2) إجراء حفظ لا تجريب. غيّر الحالة لمفتوح غير مقفل ولاحظ تغير الإلحاح والقرار الموثق مع مختص. المهارة هنا ضبط نفس منهجي قبل أداة.",
            "خريطة مصادر سحابية لقضية: حساب، أجهزة متزامنة، نسخ احتياطية، سجلات دخول ومشاركة، احتفاظ مزود. ارسمها قبل طلب أي بيانات، بنطاق ضيق لكل مصدر.",
          ],
          en: [
            "A teaching decision example: locked encrypted phone, no unlock authorization. (1) State, authorization, charge, signal questions. (2) Preservation procedure, no guessing. Change state to on-and-unlocked and notice urgency and documented competent-authority decision change. Skill here is methodological self-control before any tool.",
            "Cloud source map for a case: account, synced devices, backups, logon/sharing logs, provider retention. Draw it before requesting any data, narrow scope per source.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قرار هاتف مقفل تعليمي\nstate={'locked':True,'unlock_authorization':False,'charged':True}\nif state['locked'] and not state['unlock_authorization']:\n    print('preserve: photograph, charge, Faraday isolation, competent authority')\n    print('never guess PIN or try biometrics')\nelse:\n    print('documented urgent preservation decision with authority')",
          explanation: {
            ar: "منطق حفظ بسيط يمنع كارثة تجريب رمز؛ في واقع تضيف حيازة وتصريح نطاق وحالة شاشة وشبكة ووقت جهاز.",
            en: "Simple preservation logic prevents PIN-guessing disaster; in reality add custody, scope authorization, screen/network state, and device time.",
          },
          expectedOutput:
            "preserve: photograph, charge, Faraday isolation, competent authority\nnever guess PIN or try biometrics",
        },
      },
      {
        title: {
          ar: "استخراج بدرجات وحدود تشفير",
          en: "Extraction degrees and encryption limits",
        },
        paragraphs: {
          ar: [
            "درجات استخراج تتصاعد عمقًا وصعوبة وقانونية: يدوي موثق لشاشة مفتوحة بتصريح، منطقي عبر واجهات ونسخ، نظام ملفات أعمق، مادي ذاكرة خام. كل درجة أعلى تحتاج أداة وخبرة وتصريحًا أوضح، ونتائجها تفسر بحدود تطبيق وتشفير وحذف. وعد «فتح أي هاتف» تسويق لا مهنة؛ جهاز محدث مقفل برمز قوي قد لا يفتح بأدوات اليوم، وتقريرك الصادق بالحد أفضل من عبث يمسح دليلًا.",
            "بيانات وصفية جوال غنية: مواقع صور، أوقات تطبيقات، شبكات Wi-Fi، بلوتوث مقترن، صحة وحركة. حساسيتها قصوى؛ نطاق ضيق ووصول أقل وتقرير لازم فقط، وبدائل نسبة لشخص حامل جهاز دائمًا.",
          ],
          en: [
            "Extraction degrees ascend in depth, difficulty, and legality: documented manual for an unlocked screen with authorization, logical via interfaces/backups, deeper file system, physical raw memory. Each higher degree needs clearer tool, expertise, and authorization, and results are interpreted within app/encryption/deletion limits. 'Unlock any phone' promises are marketing, not profession; an updated phone with strong PIN may not open with today's tools, and your honest limit report beats tampering that wipes evidence.",
            "Mobile metadata is rich: photo locations, app times, Wi-Fi networks, paired Bluetooth, health and movement. Sensitivity is maximal; narrow scope, least access, report only necessary, and always alternative attribution to the device carrier.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مصدر جوال/سحابة وحدّه",
            en: "Decision: mobile/cloud source and its limit",
          },
          headers: {
            ar: ["المصدر", "يقدم", "حدّه"],
            en: ["Source", "Provides", "Limit"],
          },
          rows: [
            {
              cellsAr: [
                "استخراج منطقي",
                "رسائل وصور وملفات متاحة",
                "محذوف عميق غالبًا غائب",
              ],
              cellsEn: [
                "Logical extraction",
                "Available messages, photos, files",
                "Deep deleted usually absent",
              ],
            },
            {
              cellsAr: [
                "نسخة احتياطية",
                "لقطة غنية بتاريخ نسخ",
                "قديمة أو مشفرة بكلمة مرور",
              ],
              cellsEn: [
                "Backup",
                "Rich snapshot at backup date",
                "Old or password-encrypted",
              ],
            },
            {
              cellsAr: [
                "استخراج مادي متخصص",
                "أعمق، ربما محذوف",
                "تشفير وقفل حديثان قد يمنعان",
              ],
              cellsEn: [
                "Specialist physical extraction",
                "Deeper, possibly deleted",
                "Modern encryption/lock may prevent",
              ],
            },
            {
              cellsAr: [
                "سجلات مزود سحابة",
                "دخول ومشاركة ونسخ إصدارات",
                "طلب قانوني واحتفاظ ومنطقة زمنية",
              ],
              cellsEn: [
                "Cloud provider logs",
                "Logon, sharing, versions",
                "Legal request, retention, time zone",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "طلب مزود ونطاق ضيق وحفظ مبكر",
          en: "Provider request, narrow scope, early preservation",
        },
        paragraphs: {
          ar: [
            "طلب بيانات مزود وثيقة قانونية لا رسالة فضول: جهة مختصة، حساب محدد، فترة، أنواع بيانات مرتبطة بواقعة، وسبب. اطلب حفظًا عاجلًا إن احتفاظ يقترب، وتابع استلامًا وبصمات ملفات مزود وسلسلة حيازة من لحظة وصولها. بيانات مزود بصيغ خاصة تحتاج أدوات تحليل ووثائق صيغة؛ احفظ أصلها كما وصل وحلل نسخة.",
            "حساب عمل يملكه صاحب عمل وحساب شخصي لموظف حدود قانونية مختلفة ببلد وعقد وسياسة؛ استشر مختصًا قانونيًا ولا تقرر وحدك. مهارة تقنية لا توسع حقًا.",
          ],
          en: [
            "A provider data request is a legal document, not a curiosity message: competent authority, specific account, period, data types tied to a fact, and reason. Request urgent preservation if retention nears, and track receipt, provider-file hashes, and custody from arrival. Provider data in special formats needs analysis tools and format documentation; preserve original as received, analyze a copy.",
            "An employer-owned work account and an employee's personal account have different legal limits by country, contract, and policy; consult a legal specialist, never decide alone. Technical skill does not widen a right.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# خريطة مصادر سحابية تعليمية بنطاق ضيق\nsources=[('account logs','logon/share','30d retention?'),\n('cloud drive','versions/trash','case period only'),\n('phone backup','snapshot','owner authorization')]\nfor s,what,scope in sources: print(s,'|',what,'|',scope)",
          explanation: {
            ar: "خريطة بثلاثة مصادر ونطاق واحتفاظ لكل منها قبل أي طلب؛ طلب واسع بلا خريطة صيد خصوصية لا تحقيق مركز.",
            en: "A three-source map with scope and retention each before any request; a wide request without a map is privacy fishing, not focused investigation.",
          },
          expectedOutput:
            "account logs | logon/share | 30d retention?\ncloud drive | versions/trash | case period only\nphone backup | snapshot | owner authorization",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا تجرب رمزًا ولا تستخدم بيانات اعتماد وجدتها",
            en: "Safety: never guess a PIN or use found credentials",
          },
          body: {
            ar: "تجريب رمز قد يمسح هاتفًا، وبيانات اعتماد في دليل لا تجيز دخول حساب سحابي. حفظ وتصريح مختص وقنوات قانونية هي الطريق الوحيد.",
            en: "PIN guessing can wipe a phone, and credentials in evidence do not authorize cloud account entry. Preservation, competent authorization, and legal channels are the only path.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجريب رمز أو بصمة هاتف مقفل",
          en: "Mistake: guessing PIN or trying biometrics on locked phone",
        },
        body: {
          ar: "تأخير أو مسح وكارثة دليل وخصوصية. حفظ وشحن وعزل ومختص.",
          en: "Delay or wipe, evidence and privacy disaster. Preserve, charge, isolate, competent authority.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دخول سحابة ببيانات اعتماد من دليل",
          en: "Mistake: entering cloud with credentials from evidence",
        },
        body: {
          ar: "تجاوز تصريح حتى لو كلمة مرور صحيحة. مالك أو طلب قانوني فقط.",
          en: "Exceeds authorization even if password is correct. Owner or legal request only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وعد فتح أي هاتف أو استرجاع أي محذوف",
          en: "Mistake: promising any phone unlock or deleted recovery",
        },
        body: {
          ar: "تشفير حديث حدود صلبة. تقرير حد صادق أفضل من عبث مدمر.",
          en: "Modern encryption is a hard limit. Honest limit report beats destructive tampering.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إجراء استلام هاتف مقفل",
          en: "Exercise: locked-phone intake procedure",
        },
        prompt: {
          ar: "اكتب إجراء استلام هاتف مقفل تجريبي: توثيق حالة، شحن، عزل، حيازة، تصريح، ممنوعات، وخطوة مختص تالية.",
          en: "Write a practice locked-phone intake procedure: state documentation, charging, isolation, custody, authorization, prohibitions, and next competent step.",
        },
        requirements: {
          ar: [
            "ممنوعات صريحة: رمز وبصمة وتوصيل عشوائي.",
            "حيازة وحالة وشحن وإشارة موثقة.",
          ],
          en: [
            "Explicit prohibitions: PIN, biometrics, random plugging.",
            "Custody, state, charge, signal documented.",
          ],
        },
        hint: {
          ar: "ابدأ تصويرًا وملصقًا قبل أي لمس وظيفي للجهاز.",
          en: "Start photographing and labeling before any functional touching.",
        },
        solution: {
          language: "bash",
          code: "cat > phone-intake.txt <<'EOF'\nPhotograph state/screen, label, custody log\nKeep charged, Faraday isolation per procedure\nNEVER guess PIN/biometrics or plug randomly\nNext: competent authority + authorization scope\nEOF\ncat phone-intake.txt",
          explanation: {
            ar: "إجراء حفظ منضبط يحمي دليلًا قد لا يفتح اليوم لكنه لا يدمر بيدك.",
            en: "Disciplined preservation protects evidence that may not open today but is not destroyed by your hand.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة سحابة بنطاق ضيق",
          en: "Exercise: narrow-scope cloud map",
        },
        prompt: {
          ar: "قضية ملف مشارك سحابيًا تجريبية: ارسم مصادر حساب ونسخ وسجلات، لكل مصدر فترة ونوع بيانات وسبب وقناة تصريح واحتفاظ.",
          en: "Practice cloud-shared file case: map account, backup, and log sources, each with period, data type, reason, authorization channel, and retention.",
        },
        requirements: {
          ar: [
            "نطاق فترة وموضوع ضيق لكل مصدر.",
            "قناة قانونية وحفظ مبكر مذكوران.",
          ],
          en: [
            "Narrow period/topic scope per source.",
            "Legal channel and early preservation stated.",
          ],
        },
        hint: {
          ar: "سجل مشاركة وإصدارات ملف قبل محتوى حساب كامل.",
          en: "Sharing log and file versions before full account content.",
        },
        solution: {
          language: "bash",
          code: "cat > cloud-map.txt <<'EOF'\nDrive sharing log | case week | owner/legal request | retention?\nFile versions/trash | file ID only | preservation first\nLogon logs | account + window | provider channel\nEOF\ncat cloud-map.txt",
          explanation: {
            ar: "خريطة ضيقة تحقق واقعة دون صيد حياة رقمية كاملة.",
            en: "A narrow map investigates a fact without fishing a whole digital life.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جوال مشفر مقفل: حفظ وشحن وعزل، لا تجريب رمز أبدًا.",
      "منطقي ونسخة احتياطية غالبًا، ومادي متخصص بحدود تشفير.",
      "سحابة بتصريح مالك أو طلب قانوني ونطاق ضيق وحفظ مبكر.",
      "بيانات اعتماد وجدتها لا تجيز دخولًا، ومهارة لا توسع حقًا.",
      "بيانات جوال وصفية حساسة قصوى ونسبة شخص بتقاطع.",
    ],
    takeawaysEn: [
      "Locked encrypted phone: preserve, charge, isolate; never guess PIN.",
      "Logical/backup usually; specialist physical within encryption limits.",
      "Cloud by owner authorization or legal request, narrow scope, early preservation.",
      "Found credentials never authorize entry; skill does not widen rights.",
      "Mobile metadata is maximally sensitive; person attribution by intersection.",
    ],
    glossary: [
      {
        term: "Logical Extraction",
        termAr: "الاستخراج المنطقي",
        definition: {
          ar: "أخذ بيانات جوال متاحة عبر واجهات ونسخ احتياطية.",
          en: "Taking available phone data via interfaces and backups.",
        },
      },
      {
        term: "Physical Extraction",
        termAr: "الاستخراج المادي",
        definition: {
          ar: "صورة أعمق لذاكرة تخزين جوال قد تشمل محذوفًا.",
          en: "Deeper phone storage image possibly including deleted data.",
        },
      },
      {
        term: "Sandbox",
        termAr: "صندوق العزل",
        definition: {
          ar: "عزل كل تطبيق جوال ببياناته عن غيره.",
          en: "Isolating each phone app with its own data.",
        },
      },
      {
        term: "End-to-End Encryption",
        termAr: "تشفير طرف لطرف",
        definition: {
          ar: "محتوى يقرأه طرفا محادثة فقط لا خادم وسيط.",
          en: "Content only conversation endpoints read, not intermediary server.",
        },
      },
      {
        term: "Provider Request",
        termAr: "طلب المزود",
        definition: {
          ar: "طلب قانوني مختص لبيانات حساب سحابي بنطاق محدد.",
          en: "Competent legal request for cloud account data, defined scope.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# جوال مقفل: حفظ لا تجريب؛ سحابة: تصريح لا بيانات اعتماد وجدتها\nprint('preserve, narrow scope, legal channel')",
    quiz: [
      {
        questionAr: "هاتف مقفل مشفر استلمته بلا تصريح فتح. أول إجراء؟",
        questionEn:
          "Locked encrypted phone received, no unlock authorization. First procedure?",
        optionsAr: [
          "تجريب رموز شائعة وبصمة صاحب الجهاز بسرعة",
          "توصيله بحاسوبك ومزامنته لترى محتواه",
          "إطفاؤه وتركه أسابيع حتى تتوفر أداة فتح",
          "توثيق وشحن وعزل إشارة وحيازة وجهة مختصة",
        ],
        optionsEn: [
          "Guess common PINs and try owner's biometrics quickly",
          "Plug into your computer and sync to see content",
          "Power off and leave weeks until an unlock tool arrives",
          "Document, charge, isolate signal, custody, competent authority",
        ],
        answer: 3,
        explanationAr: "حفظ منضبط يحمي دليلًا وخصوصية؛ تجريب قد يمسح ويدمر.",
        explanationEn:
          "Disciplined preservation protects evidence and privacy; guessing can wipe and destroy.",
      },
      {
        questionAr: "وجدت كلمة مرور سحابة في ملف دليل مصرح. دخول الحساب؟",
        questionEn:
          "Found cloud password in authorized evidence file. Enter account?",
        optionsAr: [
          "ممنوع؛ تصريح مالك أو طلب قانوني قناة وحيدة",
          "مسموح لأن كلمة المرور صحيحة ووجدتها قانونيًا",
          "مسموح لقراءة سريعة دون تغيير أي بيانات",
          "مسموح إن أخبرت فريقك قبل الدخول مباشرة",
        ],
        optionsEn: [
          "Forbidden; owner authorization or legal request is the only channel",
          "Allowed because password is correct and lawfully found",
          "Allowed for quick read without changing data",
          "Allowed if you tell your team right before entering",
        ],
        answer: 0,
        explanationAr:
          "حيازة بيانات اعتماد لا تساوي إذن استخدامها؛ حق لا تصنعه مهارة.",
        explanationEn:
          "Possessing credentials is not permission to use them; skill does not create a right.",
      },
      {
        questionAr: "استخراج منطقي لم يظهر محادثة محذوفة. استنتاج حذر؟",
        questionEn:
          "Logical extraction shows no deleted chat. Cautious conclusion?",
        optionsAr: [
          "المحادثة لم توجد أبدًا على الهاتف قطعًا ونهائيًا",
          "صاحب الهاتف مسح كل شيء عمدًا حتمًا بلا شك",
          "الاستخراج فاسد وترفض كل بياناته الأخرى فورًا بوصفه قاعدة نهائية لا تقبل فحصًا مضادًا",
          "حد درجة استخراج وتشفير تطبيق؛ غياب لا ينفي وجودًا سابقًا",
        ],
        optionsEn: [
          "Chat certainly never existed on phone, finally",
          "Owner certainly deliberately wiped everything, no doubt",
          "Extraction is corrupt; reject all its other data immediately as a final rule that admits no challenge or counter-check",
          "Extraction-degree and app-encryption limit; absence does not deny prior existence",
        ],
        answer: 3,
        explanationAr: "منطقي يأخذ متاحًا غالبًا؛ محذوف عميق وتشفير حدود معلنة.",
        explanationEn:
          "Logical takes available data usually; deep deleted and encryption are declared limits.",
      },
      {
        questionAr: "طلب سحابة واسع لحساب كامل سنوات بلا واقعة محددة. تقييم؟",
        questionEn:
          "Wide cloud request for whole account, years, no specific fact. Assessment?",
        optionsAr: [
          "تحقيق شامل ممتاز لأن بيانات أكثر تعني حقيقة أكثر دائمًا",
          "مقبول إن كان المحقق حسن النية وفضوليًا مهنيًا",
          "صيد خصوصية؛ نطاق حساب وفترة وموضوع مرتبط بواقعة واجب",
          "واجب في كل قضية قبل أي خريطة مصادر أو تصريح",
        ],
        optionsEn: [
          "Excellent thorough investigation; more data always means more truth",
          "Acceptable if investigator is well-intentioned and professionally curious",
          "Privacy fishing; account/period/topic scope tied to a fact is required",
          "Required in every case before any source map or authorization",
        ],
        answer: 2,
        explanationAr: "نطاق ضيق مرتبط بواقعة يحمي خصوصية ويقوي قانونية نتيجة.",
        explanationEn:
          "Narrow fact-tied scope protects privacy and strengthens result legality.",
      },
    ],
  },
  {
    slug: "anti-forensics-awareness-defense",
    titleAr: "الوعي بضد-الجنائيات (Anti-Forensics) والدفاع عنه",
    titleEn: "Anti-Forensics Awareness and Defense",
    summaryAr:
      "خصمك قد يمسح ويخفي ويعبث بالأوقات ويشفر. درس دفاعي: تتعرف أساليب ضد-الجنائيات من زاوية كشفها لا تنفيذها، وآثارها الجانبية التي تفضحها، وبناء دفاع مؤسسي: سجلات مركزية ونسخ وسياسات وسرعة استجابة.",
    summaryEn:
      "Your adversary may wipe, hide, tamper with times, and encrypt. A defensive lesson: recognize anti-forensics techniques from the detection side, not execution, the side traces that betray them, and build organizational defense: central logs, backups, policies, and response speed.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/tactics/TA0005/",
    prerequisitesAr: [
      "آثار وسجلات وخط زمني وحدود غياب أثر.",
      "درس دفاعي كشفًا ووقاية، لا تعليم إخفاء أو مسح.",
    ],
    prerequisitesEn: [
      "Artifacts, logs, timeline, and absence-of-artifact limits.",
      "A defensive detection/prevention lesson, not hiding/wiping instruction.",
    ],
    objectivesAr: [
      "تصنيف ضد-جنائيات: مسح وإخفاء وعبث وتشفير وتضليل.",
      "كشف آثار جانبية: أدوات مسح وفجوات واختلاف أوقات ومساحات مصفرة.",
      "التمييز بين خصوصية مشروعة وإخفاء مرتبط بواقعة.",
      "بناء دفاع: سجلات مركزية ونسخ وسياسات احتفاظ وسرعة حفظ.",
      "صياغة استنتاج عبث بفرضيات بديلة وأدلة متقاطعة.",
    ],
    objectivesEn: [
      "Classify anti-forensics: wiping, hiding, tampering, encryption, misdirection.",
      "Detect side traces: wiping tools, gaps, time divergence, zeroed areas.",
      "Distinguish legitimate privacy from incident-linked concealment.",
      "Build defense: central logs, backups, retention policies, preservation speed.",
      "Phrase tampering conclusions with alternatives and intersecting evidence.",
    ],
    explanationAr: [
      "ضد-الجنائيات (Anti-Forensics) أي فعل يقصد إحباط جمع دليل أو تحليله: مسح ملفات وسجلات ومساحة حرة، إخفاء بيانات داخل ملفات أو أقسام مخفية، عبث أوقات، تشفير أو حاويات مخفية، استخدام أنظمة حية لا تترك قرصًا، وتضليل بزرع آثار كاذبة. هذا الدرس دفاعي: نتعلم التعرف والكشف والوقاية، لا خطوات تنفيذ إخفاء أو مسح. وكل أسلوب تقريبًا يترك أثرًا جانبيًا: أداة مسح نُفذت فتركت Prefetch، سجل مسح فترك حدث 1102، أوقات عُبثت فاختلفت مجموعتا $MFT، مساحة صُفرت بنمط غير طبيعي، فجوة زمنية بلا تفسير نظامي.",
      "تمييز حاسم: خصوصية مشروعة حق، كتشفير قرص ومسح دوري وتصفح خاص بسياسة معلنة قبل أي واقعة. إخفاء مرتبط بواقعة يبدأ بعد علم بتحقيق أو تزامنًا مع فعل مشتبه وباستهداف أدلة بعينها. التوقيت والاستهداف والسياق يميزون، لا مجرد وجود أداة خصوصية. اتهام شخص لاستخدامه تشفيرًا شرعيًا ظلم وخطأ مهني؛ سؤالك: ما الذي تغير بعد الواقعة، وما الذي استهدف، وما تفسيره الرسمي؟",
      "دفاع مؤسسي يسبق الحادث: سجلات مركزية SIEM خارج جهاز قد يمسح، نسخ احتياطية وإصدارات ملفات، سياسات احتفاظ وحفظ قانوني سريع، تدقيق مفعل لأحداث حساسة، صلاحيات أقل تمنع مسح سجلات، وسرعة استجابة تلتقط ذاكرة وشبكة قبل تنظيف. محقق وحده بعد مسح شامل يقاتل رمادًا؛ منظومة حفظ مصممة سلفًا تجعل ضد-الجنائيات أصعب وأوضح أثرًا. وفي تقريرك: عبث استنتاج يحتاج تقاطعًا وبدائل منفية، لا انطباع نظافة مريبة.",
    ],
    explanationEn: [
      "Anti-forensics is any act intended to frustrate evidence collection or analysis: wiping files, logs, and free space; hiding data inside files or hidden partitions; time tampering; encryption or hidden containers; live systems leaving no disk; misdirection by planting false artifacts. This lesson is defensive: we learn recognition, detection, and prevention, not execution steps for hiding or wiping. Nearly every technique leaves a side trace: a wiping tool executed leaving Prefetch, a log cleared leaving event 1102, times tampered diverging $MFT time sets, free space zeroed in an unnatural pattern, a time gap without system explanation.",
      "A crucial distinction: legitimate privacy is a right — disk encryption, routine wiping, private browsing under a declared policy before any incident. Incident-linked concealment begins after knowledge of an investigation or synchronized with a suspected act, targeting specific evidence. Timing, targeting, and context distinguish, not mere presence of a privacy tool. Accusing someone for using legitimate encryption is injustice and professional error; your question: what changed after the incident, what was targeted, and what is its official explanation?",
      "Organizational defense precedes the incident: central SIEM logs outside a wipeable machine, backups and file versions, retention and rapid legal-hold policies, auditing enabled for sensitive events, least privilege preventing log clearing, and response speed capturing memory and network before cleanup. A lone investigator after thorough wiping fights ashes; a pre-designed preservation system makes anti-forensics harder and more visibly traced. In your report: tampering is a conclusion needing intersection and excluded alternatives, not an impression of suspicious cleanliness.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: آثار جانبية تفضح تنظيفًا",
          en: "From zero: side traces betraying cleanup",
        },
        paragraphs: {
          ar: [
            "بيانات تعليمية: Prefetch أداة مسح، حدث مسح سجل، فجوة زمنية، اختلاف أوقات ملف. (1) ترتيب. (2) فرضيات: صيانة شرعية مجدولة أم تنظيف مرتبط بواقعة؟ (3) أدلة تمييز: طلب تغيير، سياسة، توقيت علم بتحقيق. نظافة وحدها لا تدين؛ توقيت واستهداف وسياق يبنون أو يهدمون.",
            "على صورة حقيقية ابحث آثار أدوات مسح/خصوصية بتنفيذ وأوقات، وفجوات سجلات، ومساحات مصفرة غير طبيعية، واختلاف أوقات، وقارن بسياسات وطلبات رسمية قبل أي وصف عبث.",
          ],
          en: [
            "Teaching data: wiping-tool Prefetch, log-clear event, time gap, file-time divergence. (1) Order them. (2) Hypotheses: scheduled legitimate maintenance or incident-linked cleanup? (3) Distinguishing evidence: change request, policy, timing of investigation knowledge. Cleanliness alone does not convict; timing, targeting, and context build or demolish.",
            "On a real image search wiping/privacy tool execution and times, log gaps, unnatural zeroed areas, and time divergence, and compare with policies and official requests before any tampering description.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# آثار جانبية تعليمية لتنظيف محتمل\ntraces=[('22:01','Prefetch','wiping tool ran'),('22:03','Event 1102','security log cleared'),\n('22:05','Timeline','3h gap begins'),('22:10','$MFT','time sets diverge')]\nfor t,s,w in sorted(traces): print(t,s,w)\nprint('distinguish: maintenance ticket? policy? investigation knowledge timing?')",
          explanation: {
            ar: "أربعة آثار جانبية متسلسلة تثير سؤال تنظيف قويًا، وطلب صيانة رسمي سابق قد يفسرها كلها. تقاطع سياق يميز.",
            en: "Four sequential side traces raise a strong cleanup question, and a prior official maintenance ticket may explain them all. Context intersection distinguishes.",
          },
          expectedOutput:
            "22:01 Prefetch wiping tool ran\n22:03 Event 1102 security log cleared\n22:05 Timeline 3h gap begins\n22:10 $MFT time sets diverge\ndistinguish: maintenance ticket? policy? investigation knowledge timing?",
        },
      },
      {
        title: {
          ar: "دفاع مؤسسي قبل الحادث",
          en: "Organizational defense before the incident",
        },
        paragraphs: {
          ar: [
            "أقوى ضد لضد-الجنائيات نسخ دليل خارج متناول من قد يمسحه: سجلات ترسل مركزيًا لحظيًا، نسخ ملفات بإصدارات، صور أنظمة دورية، وسياسات احتفاظ معلنة وحفظ قانوني يفعل بسرعة عند واقعة. صلاحيات أقل تمنع مستخدمًا عاديًا من مسح سجلات نظام، وتدقيق أحداث حساسة يجعل محاولة نفسها مسجلة. سرعة استجابة تلتقط ذاكرة وشبكة وسحابة قبل احتفاظ ينتهي أو تنظيف يكتمل.",
            "تدريب موظفين وسياسة استخدام مقبول واضحة يميزان خصوصية مشروعة من إخفاء مخالف، ويحميان أبرياء من اتهام أدوات شرعية. دفاع تقني بلا سياسة عادلة قد يتحول مراقبة ظالمة؛ توازن قانوني وأخلاقي جزء تصميم.",
          ],
          en: [
            "The strongest counter to anti-forensics is copying evidence beyond reach of whoever might wipe it: logs forwarded centrally in real time, file backups with versions, periodic system images, declared retention policies, and legal hold activated fast on incident. Least privilege prevents ordinary users clearing system logs, and sensitive-event auditing records the attempt itself. Response speed captures memory, network, and cloud before retention ends or cleanup completes.",
            "Employee training and a clear acceptable-use policy distinguish legitimate privacy from violating concealment and protect innocents from legitimate-tool accusations. Technical defense without fair policy can become unjust surveillance; legal/ethical balance is part of design.",
          ],
        },
        table: {
          title: {
            ar: "قرار: إشارة ضد-جنائيات وتقاطعها الدفاعي",
            en: "Decision: anti-forensics signal and defensive intersection",
          },
          headers: {
            ar: ["الإشارة", "أثر جانبي يبحث", "بديل بريء يختبر"],
            en: [
              "Signal",
              "Side trace to seek",
              "Innocent alternative to test",
            ],
          },
          rows: [
            {
              cellsAr: [
                "سجل ممسوح",
                "حدث 1102 وSIEM مركزي",
                "صيانة/أرشفة مجدولة موثقة",
              ],
              cellsEn: [
                "Cleared log",
                "Event 1102 and central SIEM",
                "Documented scheduled maintenance/archival",
              ],
            },
            {
              cellsAr: [
                "أوقات ملف غريبة",
                "اختلاف مجموعتي $MFT",
                "نسخ/استعادة/ساعة جهاز",
              ],
              cellsEn: [
                "Strange file times",
                "$MFT time-set divergence",
                "Copy/restore/device clock",
              ],
            },
            {
              cellsAr: [
                "مساحة مصفرة واسعة",
                "Prefetch أداة مسح وتوقيتها",
                "تجهيز جهاز لموظف جديد بسياسة",
              ],
              cellsEn: [
                "Wide zeroed space",
                "Wiping-tool Prefetch and timing",
                "Device provisioning for new employee by policy",
              ],
            },
            {
              cellsAr: [
                "تشفير/خصوصية",
                "توقيت تفعيل واستهداف",
                "حق خصوصية وسياسة معلنة سابقة",
              ],
              cellsEn: [
                "Encryption/privacy",
                "Activation timing and targeting",
                "Privacy right and prior declared policy",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صياغة عبث بلا ظلم",
          en: "Phrasing tampering without injustice",
        },
        paragraphs: {
          ar: [
            "صياغة سليمة: «بعد علم موثق بتحقيق في وقت كذا، نُفذت أداة مسح ومسح سجل واستهدفت مجلدات قضية، بلا طلب صيانة مقابل؛ تتسق الآثار مع تنظيف مرتبط بالواقعة، ويبقى فاعل لوحة مفاتيح ونية نهائية لتقاطع حضور وسياق». لاحظ طبقات: توقيت واستهداف وغياب تفسير رسمي قبل وصف، وحدود باقية معلنة.",
            "إن وجد تفسير رسمي سابق وسياسة معلنة، اكتبه بقوة نفسها وبرئ الأداة. مصداقيتك في تبرئة بريء تساوي كشف مذنب، ومحكمة تثق بمحقق ينصف.",
          ],
          en: [
            "Sound phrasing: 'After documented investigation knowledge at time X, a wiping tool executed, a log cleared, and case folders were targeted, with no matching maintenance request; artifacts are consistent with incident-linked cleanup, while keyboard actor and final intent remain for attendance/context intersection.' Note layers: timing, targeting, and absent official explanation before description, with remaining limits declared.",
            "If a prior official explanation and declared policy exist, write them with equal force and exonerate the tool. Your credibility in clearing an innocent equals exposing a guilty party, and courts trust a fair investigator.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تقييم إشارة عبث بأسئلة تمييز\nqs={'after_investigation_knowledge':True,'targeted_case_data':True,\n    'official_maintenance':False,'declared_policy':False}\nscore=sum([qs['after_investigation_knowledge'],qs['targeted_case_data'],\n           not qs['official_maintenance'],not qs['declared_policy']])\nprint('cleanup-consistency signals',score,'/4 - still needs actor/intent intersection')",
          explanation: {
            ar: "أربع إشارات اتساق تنظيف لا تساوي إدانة شخص؛ نموذج أسئلة يمنع قفزًا من نظافة مريبة لحكم نهائي.",
            en: "Four cleanup-consistency signals do not equal person conviction; a question model prevents jumping from suspicious cleanliness to final verdict.",
          },
          expectedOutput:
            "cleanup-consistency signals 4 /4 - still needs actor/intent intersection",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملحوظة دفاعية: هذا درس كشف ووقاية لا تنفيذ",
            en: "Defensive note: detection and prevention, not execution",
          },
          body: {
            ar: "نتعلم التعرف على آثار مسح وإخفاء وعبث وبناء دفاع مؤسسي، لا خطوات تنفيذها. استخدام هذه المعرفة لإخفاء دليل أو تضليل تحقيق مخالفة قانونية وأخلاقية.",
            en: "We learn recognizing wiping/hiding/tampering traces and building organizational defense, not execution steps. Using this knowledge to hide evidence or mislead an investigation is a legal and ethical violation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أداة خصوصية تساوي إخفاء مذنب",
          en: "Mistake: privacy tool equals guilty concealment",
        },
        body: {
          ar: "توقيت واستهداف وسياسة سابقة تميز حقًا من تنظيف واقعة. لا تتهم أداة شرعية.",
          en: "Timing, targeting, and prior policy distinguish right from incident cleanup. Never accuse a legitimate tool.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نظافة جهاز وحدها دليل عبث",
          en: "Mistake: device cleanliness alone proves tampering",
        },
        body: {
          ar: "جهاز جديد أو صيانة أو سياسة تفسر. آثار جانبية وتوقيت وسياق يلزم.",
          en: "New device, maintenance, or policy explains. Side traces, timing, and context required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دفاع بلا سياسة عادلة وخصوصية",
          en: "Mistake: defense without fair policy and privacy",
        },
        body: {
          ar: "مراقبة ظالمة تدمر ثقة وقانونية. توازن معلن ووصول أقل ونطاق ضيق.",
          en: "Unjust surveillance destroys trust and legality. Declared balance, least access, narrow scope.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة دفاع مؤسسي مختصرة",
          en: "Exercise: mini organizational defense plan",
        },
        prompt: {
          ar: "لشركة تجريبية صغيرة: خطة ضد ضد-جنائيات بسجلات مركزية ونسخ وسياسات وصلاحيات وسرعة حفظ، بتوازن خصوصية معلن.",
          en: "For a small practice company: an anti-anti-forensics plan with central logs, backups, policies, permissions, and preservation speed, with declared privacy balance.",
        },
        requirements: {
          ar: ["خمس طبقات دفاع على الأقل.", "توازن خصوصية وسياسة معلنة صريح."],
          en: [
            "At least five defense layers.",
            "Explicit privacy balance and declared policy.",
          ],
        },
        hint: {
          ar: "انسخ دليلًا خارج جهاز، قلّل صلاحية، فعّل تدقيقًا، احفظ بسرعة.",
          en: "Copy evidence off-device, reduce privilege, enable auditing, preserve fast.",
        },
        solution: {
          language: "bash",
          code: "cat > defense.txt <<'EOF'\nCentral SIEM log forwarding + retention policy\nFile versions/backups + periodic images\nLeast privilege + sensitive-event auditing\nLegal hold fast activation + response capture playbook\nDeclared privacy/acceptable-use policy\nEOF\ncat defense.txt",
          explanation: {
            ar: "دفاع طبقي يجعل مسحًا محليًا غير كافٍ وأثره أوضح، بلا مراقبة ظالمة.",
            en: "Layered defense makes local wiping insufficient and its trace clearer, without unjust surveillance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنظيف أم صيانة؟",
          en: "Exercise: cleanup or maintenance?",
        },
        prompt: {
          ar: "آثار درس جانبية مع طلب صيانة سابق مرة وبدونه مرة: اكتب استنتاجين مختلفين مبررين وحدود كل منهما.",
          en: "Lesson side traces with a prior maintenance ticket once and without once: write two different justified conclusions and each one's limits.",
        },
        requirements: {
          ar: [
            "استنتاجان يختلفان بسياق لا بانحياز.",
            "حدود فاعل ونية في الحالتين.",
          ],
          en: [
            "Two conclusions differing by context, not bias.",
            "Actor/intent limits in both cases.",
          ],
        },
        hint: {
          ar: "توقيت علم بتحقيق واستهداف وطلب رسمي مفاتيح تمييز.",
          en: "Investigation-knowledge timing, targeting, and official ticket are distinction keys.",
        },
        solution: {
          language: "bash",
          code: "cat > cleanup.txt <<'EOF'\nWith prior ticket+policy: consistent with scheduled maintenance\nWithout, after investigation knowledge, case folders targeted:\nconsistent with incident-linked cleanup; actor/intent still intersect\nEOF\ncat cleanup.txt",
          explanation: {
            ar: "آثار واحدة وسياقان واستنتاجان؛ هذا هو التحقيق العلمي المنصف.",
            en: "Same traces, two contexts, two conclusions; that is fair scientific investigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ضد-جنائيات مسح وإخفاء وعبث وتشفير وتضليل، نكشفها دفاعيًا.",
      "كل أسلوب يترك أثرًا جانبيًا: أداة وفجوة واختلاف وتصفير.",
      "خصوصية مشروعة حق؛ توقيت واستهداف يميزان تنظيف واقعة.",
      "دفاع سجلات مركزية ونسخ وصلاحيات وحفظ سريع وسياسة عادلة.",
      "عبث استنتاج متقاطع ببدائل منفية وحدود معلنة.",
    ],
    takeawaysEn: [
      "Anti-forensics: wiping, hiding, tampering, encryption, misdirection — detected defensively.",
      "Every technique leaves a side trace: tool, gap, divergence, zeroing.",
      "Legitimate privacy is a right; timing and targeting distinguish incident cleanup.",
      "Defense: central logs, backups, privilege, fast preservation, fair policy.",
      "Tampering is an intersected conclusion with alternatives excluded and limits declared.",
    ],
    glossary: [
      {
        term: "Anti-Forensics",
        termAr: "ضد-الجنائيات",
        definition: {
          ar: "أفعال تقصد إحباط جمع دليل أو تحليله، نكشفها دفاعيًا.",
          en: "Acts intended to frustrate evidence collection/analysis, detected defensively.",
        },
      },
      {
        term: "Side Trace",
        termAr: "الأثر الجانبي",
        definition: {
          ar: "بقايا يتركها أسلوب إخفاء نفسه كأداة أو فجوة أو اختلاف.",
          en: "Remnants a concealment technique itself leaves: tool, gap, divergence.",
        },
      },
      {
        term: "Legitimate Privacy",
        termAr: "الخصوصية المشروعة",
        definition: {
          ar: "تشفير ومسح دوري بسياسة معلنة قبل واقعة، حق لا إدانة.",
          en: "Encryption/routine wiping under declared pre-incident policy; a right, not guilt.",
        },
      },
      {
        term: "Legal Hold",
        termAr: "الحفظ القانوني",
        definition: {
          ar: "وقف حذف بيانات قضية بسرعة عند واقعة أو تحقيق.",
          en: "Rapidly stopping case-data deletion on incident/investigation.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "أقل صلاحية",
        definition: {
          ar: "منح كل حساب أقل صلاحيات لازمة فقط لعمله.",
          en: "Granting each account only minimum permissions its work needs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# كشف دفاعي: أثر جانبي + توقيت + استهداف + سياق رسمي\nprint('cleanliness alone never convicts')",
    quiz: [
      {
        questionAr: "أداة تشفير شرعية بسياسة شركة معلنة قبل واقعة. تقييم سليم؟",
        questionEn:
          "Legitimate encryption tool under declared company policy before incident. Sound assessment?",
        optionsAr: [
          "إخفاء مذنب مؤكد لأن التشفير يمنع المحقق دائمًا حتى لو ناقضته مصادر مستقلة متعددة موثقة",
          "خصوصية مشروعة لا إدانة؛ توقيت واستهداف يميزان تنظيفًا",
          "دليل عبث قاطع يستوجب اتهام مستخدمها فورًا",
          "سبب كافٍ لرفض كل أدلة الجهاز الأخرى",
        ],
        optionsEn: [
          "Certain guilty concealment because encryption blocks investigators even if multiple documented independent sources contradict it",
          "Legitimate privacy, not guilt; timing/targeting distinguish cleanup",
          "Conclusive tampering proof requiring immediate user accusation",
          "Sufficient reason to reject all other device evidence",
        ],
        answer: 1,
        explanationAr:
          "حق خصوصية وسياسة سابقة يبرئان أداة؛ تنظيف واقعة يحتاج توقيتًا واستهدافًا.",
        explanationEn:
          "Privacy right and prior policy exonerate a tool; incident cleanup needs timing and targeting.",
      },
      {
        questionAr:
          "مسح سجل وأداة مسح بعد علم بتحقيق واستهداف مجلدات قضية بلا صيانة. وصف؟",
        questionEn:
          "Log clear and wiping tool after investigation knowledge, targeting case folders, no maintenance. Description?",
        optionsAr: [
          "صيانة شرعية مؤكدة لأن أدوات مسح تباع قانونيًا اعتمادًا على الانطباع وحده دون دليل موثق",
          "متسق مع تنظيف مرتبط بواقعة، وفاعل ونية بتقاطع إضافي",
          "إدانة شخص بعينه نهائيًا دون حضور أو سياق",
          "لا قيمة للآثار لأن الدليل الأصلي مسح وانتهى",
        ],
        optionsEn: [
          "Certainly legitimate maintenance because wiping tools sell lawfully relying on impression alone without documented evidence",
          "Consistent with incident-linked cleanup; actor/intent by further intersection",
          "Final conviction of a specific person without attendance/context",
          "Traces are worthless because original evidence was wiped, end",
        ],
        answer: 1,
        explanationAr:
          "توقيت واستهداف وغياب تفسير رسمي يبنون اتساق تنظيف بحدود فاعل ونية.",
        explanationEn:
          "Timing, targeting, and absent official explanation build cleanup consistency with actor/intent limits.",
      },
      {
        questionAr: "أقوى دفاع مؤسسي ضد مسح محلي؟",
        questionEn: "Strongest organizational defense against local wiping?",
        optionsAr: [
          "منع كل تشفير وخصوصية على كل أجهزة الموظفين",
          "شراء أداة مسح أقوى من أداة المهاجم المحتملة",
          "سجلات ونسخ مركزية خارج جهاز وصلاحيات أقل وحفظ سريع",
          "إطفاء كل الأجهزة عند أول شك دون توثيق مهما كانت الظروف والأدلة المتقاطعة الأخرى",
        ],
        optionsEn: [
          "Ban all encryption and privacy on all employee devices",
          "Buy a stronger wiping tool than a possible attacker",
          "Central off-device logs/backups, least privilege, fast preservation",
          "Power off all machines at first suspicion without documentation whatever the circumstances and other intersecting evidence",
        ],
        answer: 2,
        explanationAr:
          "نسخ دليل خارج متناول ماسحه يجعل تنظيفًا محليًا ناقصًا وواضح الأثر.",
        explanationEn:
          "Copying evidence beyond a wiper's reach makes local cleanup incomplete and visibly traced.",
      },
      {
        questionAr: "جهاز نظيف جدًا بلا آثار مشبوهة. استنتاج عبث؟",
        questionEn:
          "Very clean device, no suspicious traces. Tampering conclusion?",
        optionsAr: [
          "نعم قطعًا؛ النظافة المفرطة إدانة بذاتها دائمًا",
          "لا؛ جهاز جديد وصيانة وسياسة بدائل تحتاج آثارًا جانبية وسياقًا",
          "نعم إن كان صاحبه يعرف الحاسوب جيدًا فقط",
          "لا قيمة لأي تحقيق لأن النظافة تنفي كل واقعة",
        ],
        optionsEn: [
          "Yes conclusively; excessive cleanliness is guilt by itself always",
          "No; new device, maintenance, and policy are alternatives needing side traces/context",
          "Yes if its owner merely knows computers well",
          "No investigation value because cleanliness denies every incident",
        ],
        answer: 1,
        explanationAr:
          "نظافة وحدها لا تدين؛ أثر جانبي وتوقيت واستهداف وسياق يبنون عبثًا.",
        explanationEn:
          "Cleanliness alone never convicts; side trace, timing, targeting, and context build tampering.",
      },
    ],
  },
];
