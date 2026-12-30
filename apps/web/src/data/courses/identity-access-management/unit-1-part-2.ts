import type { CourseLesson } from "@/data/course-types";

export const iamUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "iam-fido2-passkeys-phishing-resistant",
    titleAr:
      "FIDO2 ومفاتيح المرور (FIDO2 & Passkeys): مصادقة مقاومة للتصيد بالمفاتيح العامة",
    titleEn: "FIDO2 and passkeys: phishing-resistant public-key authentication",
    summaryAr:
      "WebAuthn وCTAP ومفاتيح عامة لكل موقع: لماذا لا تُصاد passkeys، التسجيل والدخول بتحدٍّ وتوقيع، المزامنة مقابل مفاتيح أمان مربوطة بالجهاز، والاستعادة والاعتماد المؤسسي.",
    summaryEn:
      "WebAuthn, CTAP, and per-site public keys: why passkeys cannot be phished, registration and sign-in via challenge and signature, synced versus device-bound security keys, recovery, and enterprise adoption.",
    duration: "85 دقيقة",
    source: "https://fidoalliance.org/passkeys/",
    prerequisitesAr: [
      "متطلب سابق: درس MFA",
      "متصفح حديث وهاتف أو مفتاح أمان للتجربة على حساب تجريبي",
    ],
    prerequisitesEn: [
      "Prerequisite: MFA lesson",
      "modern browser and phone or security key to try on a test account",
    ],
    objectivesAr: [
      "شرح زوج المفاتيح العام والخاص لكل موقع",
      "تتبع تسجيل WebAuthn ودخوله بتحدٍّ وتوقيع",
      "تفسير مقاومة التصيد بربط الأصل",
      "المقارنة بين passkey مزامنة ومفتاح أمان مربوط",
      "خطة استعادة واعتماد تدريجي مؤسسي",
    ],
    objectivesEn: [
      "Explain per-site public/private key pairs",
      "trace WebAuthn registration and sign-in via challenge and signature",
      "explain phishing resistance through origin binding",
      "compare synced passkeys with device-bound security keys",
      "plan recovery and gradual enterprise adoption",
    ],
    explanationAr: [
      "في FIDO2 لا يوجد سر مشترك يسرق: جهازك يولّد زوج مفاتيح لكل موقع، الخاص يبقى في الجهاز محميًا ببصمة أو PIN، والعام يخزن عند الموقع. تسرب قاعدة الموقع يكشف مفاتيح عامة لا تصلح للدخول. هذا قلب نموذج كلمة المرور رأسًا على عقب.",
      "WebAuthn واجهة المتصفح، وCTAP بروتوكول التواصل مع مفتاح أمان خارجي USB أو NFC. عند الدخول يرسل الموقع تحدّيًا عشوائيًا (Challenge) فيوقّعه الجهاز بالمفتاح الخاص بعد تحقق المستخدم محليًا، ويتحقق الموقع بالتوقيع والمفتاح العام. لا رمز يُكتب ولا سر يعبر الشبكة.",
      "مقاومة التصيد من ربط الأصل (Origin Binding): المفتاح مسجل لنطاق الموقع الحقيقي، فصفحة تصيد بنطاق مشابه لا تستطيع طلب توقيع صالح للموقع الأصلي، حتى لو خدعت المستخدم بصريًا. لا شيء يمكن نسخه ولصقه في المكان الخطأ.",
      "Passkeys مفاتيح FIDO قابلة للمزامنة عبر حساب المنصة (Apple أو Google أو مدير كلمات مرور) لسهولة الاستعادة، بينما مفاتيح الأمان المؤسسية مربوطة بالجهاز ولا تغادره أبدًا لضمان أعلى. الاختيار بحسب المخاطر: عملاء ومزامنة، مديرون ومفاتيح مربوطة مع نسخة احتياطية مسجلة.",
    ],
    explanationEn: [
      "In FIDO2 there is no shared secret to steal: your device generates a key pair per site, the private key stays on-device protected by fingerprint or PIN, the public key is stored at the site. A site database leak exposes public keys useless for sign-in. This turns the password model upside down.",
      "WebAuthn is the browser API; CTAP is the protocol to an external USB or NFC security key. At sign-in the site sends a random challenge, the device signs it with the private key after local user verification, and the site verifies with the public key. No typed code, no secret crosses the network.",
      "Phishing resistance comes from origin binding: the key is registered to the real site domain, so a lookalike phishing page cannot obtain a signature valid for the real site even if it fools the user visually. Nothing can be copied and pasted into the wrong place.",
      "Passkeys are FIDO credentials synced via a platform account (Apple, Google, or a password manager) for easy recovery, while enterprise security keys are device-bound and never leave the key for higher assurance. Choose by risk: customers with sync, admins with bound keys plus a registered backup.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تسجل passkey وتدخل بها",
          en: "Start here: easy scenario — Sara registers a passkey and signs in",
        },
        paragraphs: {
          ar: [
            "(1) في إعدادات حسابها التجريبي تختار سارة إنشاء مفتاح مرور فيطلب المتصفح بصمتها.",
            "(2) يولّد هاتفها زوج مفاتيح خاصًا بهذا الموقع وحده ويرسل المفتاح العام فقط ليخزن مع حسابها.",
            "(3) تسجل الخروج ثم الدخول: يرسل الموقع تحديًا عشوائيًا.",
            "(4) تؤكد سارة ببصمتها فيوقّع الهاتف التحدي بالمفتاح الخاص الذي لا يغادر الجهاز.",
            "(5) يتحقق الموقع من التوقيع بالمفتاح العام فيدخلها؛ لا كلمة كُتبت ولا رمز نُقل، وصفحة تصيد مشابهة كانت ستفشل لأن نطاقها مختلف.",
          ],
          en: [
            "(1) In her test account settings Sara chooses create a passkey; the browser asks for her fingerprint.",
            "(2) Her phone generates a key pair for this site alone and sends only the public key to store with her account.",
            "(3) She signs out and back in: the site sends a random challenge.",
            "(4) Sara confirms with fingerprint and the phone signs the challenge with the private key that never leaves the device.",
            "(5) The site verifies the signature with the public key and lets her in; no password typed, no code relayed, and a lookalike phishing page would fail because its domain differs.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Registration (simplified WebAuthn)\nconst cred = await navigator.credentials.create({ publicKey: {\n  challenge, rp: { id: 'portal.lab.example', name: 'Lab Portal' },\n  user: { id: userId, name: 'sara.lab', displayName: 'Sara' },\n  pubKeyCredParams: [{ type: 'public-key', alg: -7 }],\n  authenticatorSelection: { userVerification: 'required' } }});\n// send cred.response (public key + attestation) to server",
          explanation: {
            ar: "إنشاء اعتماد WebAuthn: تحدي ونطاق موقع وتحقق مستخدم إلزامي.",
            en: "WebAuthn credential creation: challenge, site domain, required user verification.",
          },
          expectedOutput: "credential created · public key stored server-side",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "الاعتماد والاستعادة بلا كسر الأمان",
          en: "Adoption and recovery without breaking security",
        },
        paragraphs: {
          ar: [
            "الانتقال التدريجي: اعرض passkey بعد دخول ناجح، أبقِ كلمة مرور وMFA بديلًا مؤقتًا، ثم اشترط مقاومة تصيد للحسابات المميزة وألغِ العوامل الضعيفة عنها. قس نسبة التبني وفشل الدخول ولا تفترض أن الجميع يملك أجهزة حديثة؛ مفاتيح USB رخيصة تسد الفجوة.",
            "الاستعادة هي الاختبار الحقيقي: passkey مزامنة تستعاد بحساب المنصة فيصبح أمان ذلك الحساب حاسمًا؛ مفتاح مربوط يفقد فيحتاج مفتاحًا احتياطيًا مسجلًا مسبقًا أو تحقق هوية صارمًا. لا تجعل رابط بريد وحده يعيد تعيين كل شيء وإلا عدت لنقطة الضعف الأولى.",
          ],
          en: [
            "Gradual migration: offer a passkey after successful sign-in, keep password plus MFA as temporary fallback, then require phishing resistance for privileged accounts and remove weak factors from them. Measure adoption and sign-in failure and do not assume everyone has modern devices; cheap USB keys fill the gap.",
            "Recovery is the real test: synced passkeys recover via the platform account, making that account's security critical; a lost bound key needs a pre-registered backup key or strict identity proofing. Never let an email link alone reset everything or you are back to the original weak point.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي اعتماد مقاوم للتصيد؟",
            en: "Decision table: which phishing-resistant credential?",
          },
          headers: {
            ar: ["الخيار", "يناسب", "المقايضة"],
            en: ["Option", "Fits", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Passkey مزامنة هاتف",
                "عملاء وموظفون عمومًا",
                "أمان حساب المزامنة حاسم",
              ],
              cellsEn: [
                "Synced phone passkey",
                "Customers and general staff",
                "Sync account security is critical",
              ],
            },
            {
              cellsAr: [
                "مفتاح أمان مربوط USB/NFC",
                "مديرون وحسابات مميزة",
                "فقدان يحتاج احتياطيًا مسجلًا",
              ],
              cellsEn: [
                "Device-bound USB/NFC key",
                "Admins and privileged accounts",
                "Loss needs a registered backup",
              ],
            },
            {
              cellsAr: [
                "بطاقة ذكية PIV/CAC",
                "جهات حكومية ومؤسسات صارمة",
                "بنية إصدار وإدارة شهادات",
              ],
              cellsEn: [
                "Smart card PIV/CAC",
                "Government and strict enterprises",
                "Issuance and certificate infrastructure",
              ],
            },
            {
              cellsAr: [
                "TOTP كمرحلة انتقالية",
                "من لا جهاز حديث له",
                "قابل للتصيد الفوري",
              ],
              cellsEn: [
                "TOTP as transition",
                "Those without modern devices",
                "Phishable in real time",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار البصمة ترسل للخادم",
          en: "Pitfall: thinking the fingerprint is sent to the server",
        },
        body: {
          ar: "البصمة تفتح المفتاح محليًا؛ الخادم يرى توقيعًا ومفتاحًا عامًا فقط.",
          en: "The fingerprint unlocks the key locally; the server sees only a signature and public key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: passkey واحدة بلا بديل",
          en: "Pitfall: one passkey with no fallback",
        },
        body: {
          ar: "فقدان الجهاز يقفل الحساب؛ سجل اعتمادًا ثانيًا أو رموز استعادة قبل الحاجة.",
          en: "Device loss locks the account; register a second credential or recovery codes before need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إبقاء SMS للمديرين مع passkey",
          en: "Pitfall: keeping SMS for admins alongside passkey",
        },
        body: {
          ar: "المهاجم يختار أضعف طريق؛ ألغِ العوامل الضعيفة عن الحسابات المميزة.",
          en: "Attackers choose the weakest path; remove weak factors from privileged accounts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سجل passkey تجريبية",
          en: "Exercise 1: register a test passkey",
        },
        prompt: {
          ar: "على حساب تجريبي يدعم passkeys سجل مفتاحًا وادخل به ووثق الخطوات.",
          en: "On a test account supporting passkeys, register one, sign in with it, and document the steps.",
        },
        requirements: {
          ar: ["تسجيل ودخول موثقان", "ملاحظة ربط النطاق", "بديل استعادة مسجل"],
          en: [
            "Registration and sign-in documented",
            "origin-binding note",
            "recovery fallback registered",
          ],
        },
        hint: {
          ar: "لاحظ أنك لم تكتب سرًا في أي مرحلة.",
          en: "Notice you never typed a secret at any stage.",
        },
        solution: {
          language: "text",
          code: "passkey created for lab site, sign-in via fingerprint,\nno password or code entered",
          explanation: {
            ar: "غياب السر المنقول هو جوهر مقاومة التصيد.",
            en: "Absence of a transmitted secret is the core of phishing resistance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة تبنٍّ",
          en: "Exercise 2: adoption plan",
        },
        prompt: {
          ar: "صمم خطة انتقال شركة 200 موظف إلى passkeys بمراحل ومقاييس ومعالجة من لا جهاز حديث له.",
          en: "Design a 200-employee passkey migration plan with phases, metrics, and handling for those without modern devices.",
        },
        requirements: {
          ar: [
            "ثلاث مراحل",
            "مقياسا تبنٍّ وفشل",
            "مفاتيح USB للفجوة",
            "إلغاء SMS عن المميزين",
          ],
          en: [
            "Three phases",
            "adoption and failure metrics",
            "USB keys for the gap",
            "SMS removed for privileged",
          ],
        },
        hint: {
          ar: "ابدأ بالمميزين حيث الخطر أعلى.",
          en: "Start with privileged accounts where risk is highest.",
        },
        solution: {
          language: "text",
          code: "phase1 admins keys, phase2 staff passkeys,\nphase3 customers; measure adoption + lockouts",
          explanation: {
            ar: "التدرج بالمخاطر لا دفعة واحدة للجميع.",
            en: "Graduate by risk, not one big bang for everyone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا سر مشترك: مفتاح خاص بالجهاز وعام عند الموقع",
      "ربط الأصل يقتل التصيد",
      "المزامنة للراحة والمربوط للضمان الأعلى",
      "ألغِ العوامل الضعيفة عن المميزين",
      "الاستعادة تصمم قبل الفقدان",
    ],
    takeawaysEn: [
      "No shared secret: private key on device, public at site",
      "origin binding kills phishing",
      "sync for convenience, bound for highest assurance",
      "remove weak factors from privileged accounts",
      "design recovery before loss",
    ],
    glossary: [
      {
        term: "WebAuthn",
        termAr: "واجهة مصادقة الويب",
        definition: {
          ar: "واجهة متصفح قياسية لإنشاء اعتمادات FIDO واستخدامها.",
          en: "Standard browser API for creating and using FIDO credentials.",
        },
      },
      {
        term: "Passkey",
        termAr: "مفتاح المرور",
        definition: {
          ar: "اعتماد FIDO قابل للمزامنة عبر حساب منصة أو مدير كلمات مرور.",
          en: "FIDO credential syncable via platform account or password manager.",
        },
      },
      {
        term: "Origin Binding",
        termAr: "ربط الأصل",
        definition: {
          ar: "ربط الاعتماد تشفيريًا بنطاق الموقع الحقيقي ضد التصيد.",
          en: "Cryptographically binding the credential to the real site domain against phishing.",
        },
      },
      {
        term: "Attestation",
        termAr: "الإثبات",
        definition: {
          ar: "بيان من الجهاز عن نوعه عند التسجيل لسياسات مؤسسية.",
          en: "Device statement about its type at registration for enterprise policy.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Registration (simplified WebAuthn)\nconst cred = await navigator.credentials.create({ publicKey: {\n  challenge, rp: { id: 'portal.lab.example', name: 'Lab Portal' },\n  user: { id: userId, name: 'sara.lab', displayName: 'Sara' },\n  pubKeyCredParams: [{ type: 'public-key', alg: -7 }],\n  authenticatorSelection: { userVerification: 'required' } }});\n// send cred.response (public key + attestation) to server",
    quiz: [
      {
        questionAr: "لماذا لا تصلح passkey في صفحة تصيد مشابهة؟",
        questionEn: "Why does a passkey fail on a lookalike phishing page?",
        optionsAr: [
          "مرتبطة تشفيريًا بنطاق الموقع الحقيقي",
          "لأن البصمة تختلف",
          "لأن الصفحة أبطأ",
          "لأن الرمز ينتهي",
        ],
        optionsEn: [
          "Cryptographically bound to the real site domain",
          "Fingerprint differs",
          "page is slower",
          "code expires",
        ],
        answer: 0,
        explanationAr: "ربط الأصل يجعل التوقيع غير صالح لغير النطاق.",
        explanationEn:
          "Origin binding makes signatures invalid for other domains.",
      },
      {
        questionAr: "ماذا يخزن الموقع عند تسجيل passkey؟",
        questionEn: "What does the site store at passkey registration?",
        optionsAr: [
          "المفتاح الخاص",
          "المفتاح العام فقط",
          "البصمة",
          "كلمة المرور مشفرة",
        ],
        optionsEn: [
          "Private key",
          "Only the public key",
          "fingerprint",
          "encrypted password",
        ],
        answer: 1,
        explanationAr: "الخاص لا يغادر الجهاز أبدًا.",
        explanationEn: "The private key never leaves the device.",
      },
      {
        questionAr: "تسرب قاعدة مفاتيح عامة يعني:",
        questionEn: "A public-key database leak means:",
        optionsAr: [
          "كل الحسابات مكشوفة",
          "يجب تغيير البصمات",
          "لا اعتماد قابل للاستخدام في الدخول",
          "المفاتيح الخاصة تسربت",
        ],
        optionsEn: [
          "All accounts exposed",
          "fingerprints must change",
          "No usable sign-in credential leaked",
          "private keys leaked",
        ],
        answer: 2,
        explanationAr: "العام للتحقق فقط لا للتوقيع.",
        explanationEn: "Public keys verify only; they cannot sign.",
      },
      {
        questionAr: "للحسابات المميزة الأفضل:",
        questionEn: "For privileged accounts the best is:",
        optionsAr: [
          "SMS مع كلمة طويلة",
          "TOTP فقط",
          "أسئلة أمان",
          "مفتاح أمان مربوط مع احتياطي مسجل وإلغاء SMS",
        ],
        optionsEn: [
          "SMS with long password",
          "TOTP only",
          "security questions",
          "Device-bound security key with registered backup, SMS removed",
        ],
        answer: 3,
        explanationAr: "أضعف طريق متاح يحدد الأمان الفعلي.",
        explanationEn: "The weakest available path sets actual security.",
      },
    ],
  },
  {
    slug: "iam-sso-sessions-federation",
    titleAr:
      "الدخول الموحد والجلسات (SSO, Sessions & Federation): دخول واحد لتطبيقات كثيرة بأمان",
    titleEn:
      "Single sign-on, sessions, and federation: one sign-in for many apps, safely",
    summaryAr:
      "كيف يعمل SSO عند مزوّد هوية مركزي، جلسات المتصفح والكوكيز وسماتها الآمنة، رموز الجلسة وسرقتها ودفاعها، تسجيل الخروج الموحد وحدوده، والاتحاد بين منظمات.",
    summaryEn:
      "How SSO works at a central identity provider, browser sessions and cookie attributes, session token theft and defense, single logout and its limits, and federation between organizations.",
    duration: "85 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
    prerequisitesAr: [
      "متطلب سابق: دروس المصادقة وMFA",
      "فهم أساسي للكوكيز مفيد",
    ],
    prerequisitesEn: [
      "Prerequisite: authentication and MFA lessons",
      "basic cookies help",
    ],
    objectivesAr: [
      "شرح تدفق SSO بين تطبيق ومزوّد هوية",
      "ضبط كوكيز جلسة بسمات آمنة",
      "شرح سرقة جلسة ودفاعاتها",
      "فهم حدود تسجيل الخروج الموحد",
      "التمييز بين SSO داخل منظمة واتحاد بين منظمات",
    ],
    objectivesEn: [
      "Explain the SSO flow between app and identity provider",
      "configure session cookies with secure attributes",
      "explain session hijacking and defenses",
      "understand single logout limits",
      "distinguish intra-organization SSO from cross-organization federation",
    ],
    explanationAr: [
      "الدخول الموحد (Single Sign-On) يعني مصادقة واحدة عند مزوّد الهوية تفتح تطبيقات كثيرة دون إعادة كلمة المرور لكل تطبيق. التطبيق لا يرى كلمتك أبدًا؛ يثق بإثبات موقع من المزوّد. فائدة أمنية: سياسة MFA وقفل مركزية، وتعطيل حساب واحد يقطع الكل.",
      "الجلسة (Session) حالة بعد المصادقة يحملها كوكي (Cookie) بمعرّف عشوائي طويل أو رمز موقع. سمات الكوكي الآمنة: HttpOnly لمنع قراءة JavaScript، Secure للإرسال عبر HTTPS فقط، SameSite للحد من إرساله عبر مواقع، ومدة انتهاء معقولة وتجديد عند تغير الامتياز.",
      "سرقة الجلسة (Session Hijacking) تتجاوز MFA لأن المهاجم يستخدم إثبات ما بعد المصادقة. دفاعها: ربط الجلسة بجهاز وسياق، مدد قصيرة للحسابات المميزة، كشف تغير عنوان أو جهاز مفاجئ، وإبطال فوري عند الاشتباه أو تغيير كلمة المرور. سرقة كوكي عبر XSS تعالج بـHttpOnly ومنع XSS أصلًا.",
      "تسجيل الخروج الموحد (Single Logout) أصعب مما يبدو: كل تطبيق له جلسته، وإشعار الكل موثوقًا غير مضمون خاصة مع تطبيقات مغلقة. خطط لإبطال مركزي ورموز قصيرة العمر بدل افتراض خروج كامل فوري. الاتحاد (Federation) توسيع الثقة لمنظمات أخرى: موظفو شريك يدخلون بحسابات منظمتهم وفق اتفاق ثقة وسمات متفق عليها.",
    ],
    explanationEn: [
      "Single sign-on means one authentication at the identity provider opens many apps without retyping passwords. Apps never see your password; they trust signed proof from the provider. Security benefit: central MFA and lockout policy, and disabling one account cuts everything.",
      "A session is post-authentication state carried by a cookie with a long random ID or a signed token. Secure cookie attributes: HttpOnly blocking JavaScript reads, Secure sending only over HTTPS, SameSite limiting cross-site sending, sane expiry, and renewal on privilege change.",
      "Session hijacking bypasses MFA because the attacker uses post-authentication proof. Defenses: bind sessions to device and context, short lifetimes for privileged accounts, detect sudden address or device changes, and revoke immediately on suspicion or password change. Cookie theft via XSS is countered by HttpOnly and preventing XSS itself.",
      "Single logout is harder than it looks: each app has its own session and reliably notifying all is not guaranteed, especially closed apps. Plan central revocation and short-lived tokens instead of assuming instant complete logout. Federation extends trust to other organizations: partner staff sign in with their own organization's accounts under a trust agreement with agreed attributes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تفتح ثلاثة تطبيقات بدخول واحد",
          en: "Start here: easy scenario — Sara opens three apps with one sign-in",
        },
        paragraphs: {
          ar: [
            "(1) تفتح سارة بريد الشركة فيحوّلها إلى مزوّد الهوية حيث تدخل بكلمة مرور وpasskey مرة واحدة.",
            "(2) ينشئ المزوّد جلسة مركزية ويعيدها إلى البريد بإثبات موقع، فيفتح البريد جلسته الخاصة.",
            "(3) تفتح نظام الطلبات فيحوّلها للمزوّد الذي يرى جلسته المركزية صالحة فيصدر إثباتًا فورًا دون طلب كلمة مرور.",
            "(4) تفتح نظام الرواتب الحساس فيطلب المزوّد تحققًا إضافيًا رغم الجلسة: تصعيد مصادقة (Step-Up) بحسب حساسية التطبيق.",
            "(5) عند مغادرة سارة الشركة يعطّل المسؤول حسابها المركزي فتُرفض جلسات جديدة، وتُبطل الجلسات القائمة بسياسة إبطال مركزية.",
          ],
          en: [
            "(1) Sara opens company mail, which redirects her to the identity provider where she signs in once with password and passkey.",
            "(2) The provider creates a central session and returns her to mail with signed proof; mail opens its own session.",
            "(3) She opens the orders system, which redirects to the provider; seeing a valid central session it issues proof immediately without asking for a password.",
            "(4) She opens sensitive payroll and the provider demands extra verification despite the session: step-up authentication by app sensitivity.",
            "(5) When Sara leaves the company, disabling her central account blocks new sessions, and existing ones are revoked by central revocation policy.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Set-Cookie: session=9f2...random...c41; HttpOnly; Secure;\n  SameSite=Lax; Path=/; Max-Age=28800\nGET orders.lab.example -> 302 idp (session valid) -> 200, no password\nGET payroll.lab.example -> step-up MFA required",
          explanation: {
            ar: "كوكي جلسة بسمات آمنة ودخول موحد مع تصعيد للحساس.",
            en: "Session cookie with secure attributes, SSO with step-up for sensitive apps.",
          },
          expectedOutput:
            "3 apps opened · 1 password entry · 1 step-up challenge",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "مدد الجلسات والتصعيد والإبطال",
          en: "Session lifetimes, step-up, and revocation",
        },
        paragraphs: {
          ar: [
            "مدة الجلسة مقايضة راحة ومخاطر: تطبيقات عادية ساعات، مميزة دقائق مع إعادة تحقق قبل أفعال حساسة كتغيير حساب بنكي أو منح صلاحية. التصعيد (Step-Up) يطلب عاملًا أقوى عند الفعل لا عند الدخول فقط، فيحمي حتى جلسة مسروقة من أخطر الأفعال.",
            "الإبطال الفوري قدرة يجب تصميمها: قائمة جلسات لكل مستخدم يراها وينهيها، إبطال عند تغيير كلمة المرور أو العوامل، وإشارات خطر من المزوّد للتطبيقات. رمز لا يمكن إبطاله حتى انتهائه تصميم ناقص للحسابات الحساسة.",
          ],
          en: [
            "Session duration trades convenience against risk: ordinary apps hours, privileged minutes with re-verification before sensitive actions like changing bank details or granting permissions. Step-up demands a stronger factor at action time, not only sign-in, protecting even a stolen session from the most dangerous actions.",
            "Instant revocation must be designed in: a per-user session list they can view and end, revocation on password or factor change, and risk signals from provider to apps. A token that cannot be revoked until expiry is an incomplete design for sensitive accounts.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: إعداد جلسة بحسب الحساسية",
            en: "Decision table: session settings by sensitivity",
          },
          headers: {
            ar: ["التطبيق", "المدة", "إضافي"],
            en: ["Application", "Lifetime", "Extra"],
          },
          rows: [
            {
              cellsAr: ["بريد وطلبات عادية", "ساعات عمل", "كوكي آمن وربط جهاز"],
              cellsEn: [
                "Mail and ordinary orders",
                "Work hours",
                "Secure cookie, device binding",
              ],
            },
            {
              cellsAr: ["رواتب ودفعات", "دقائق", "تصعيد MFA قبل كل فعل حساس"],
              cellsEn: [
                "Payroll and payments",
                "Minutes",
                "Step-up MFA before each sensitive action",
              ],
            },
            {
              cellsAr: [
                "لوحة مدير عام",
                "قصيرة جدًا",
                "passkey وإبطال فوري عند الخطر",
              ],
              cellsEn: [
                "Global admin console",
                "Very short",
                "Passkey and instant risk revocation",
              ],
            },
            {
              cellsAr: [
                "جهاز مشترك عام",
                "جلسة متصفح فقط",
                "لا تذكّر ولا بقاء بعد الإغلاق",
              ],
              cellsEn: [
                "Shared public device",
                "Browser session only",
                "No remember-me, nothing after close",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كوكي بلا HttpOnly وSecure",
          en: "Pitfall: cookie without HttpOnly and Secure",
        },
        body: {
          ar: "XSS يسرق الجلسة وHTTP يكشفها؛ السمات الثلاث أساسية لا اختيارية.",
          en: "XSS steals the session and HTTP exposes it; the three attributes are basic, not optional.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جلسة مدير لأيام",
          en: "Pitfall: admin session lasting days",
        },
        body: {
          ar: "سرقة واحدة تمنح أيام امتياز؛ مدد قصيرة وتصعيد عند الفعل.",
          en: "One theft grants days of privilege; short lifetimes and step-up at action time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض خروج موحد كامل",
          en: "Pitfall: assuming complete single logout",
        },
        body: {
          ar: "تطبيقات مغلقة قد تحتفظ بجلسات؛ رموز قصيرة وإبطال مركزي هو الضمان.",
          en: "Closed apps may keep sessions; short tokens and central revocation are the guarantee.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: افحص كوكيزك التجريبية",
          en: "Exercise 1: inspect your test cookies",
        },
        prompt: {
          ar: "في متصفحك افحص كوكي جلسة حسابك التجريبي ووثق سماته وقارنها بالقائمة الآمنة.",
          en: "In your browser inspect your test account session cookie, document its attributes, and compare with the secure list.",
        },
        requirements: {
          ar: ["سمات موثقة", "فجوات محددة", "حكم نهائي"],
          en: ["Attributes documented", "gaps identified", "final verdict"],
        },
        hint: {
          ar: "أدوات المطور ثم التخزين أو التطبيق.",
          en: "Developer tools, then Storage or Application.",
        },
        solution: {
          language: "text",
          code: "session cookie: HttpOnly yes, Secure yes,\nSameSite Lax, Max-Age 8h -> acceptable",
          explanation: {
            ar: "ما لا تراه لا تستطيع تأمينه.",
            en: "What you cannot see you cannot secure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سياسة جلسات",
          en: "Exercise 2: session policy",
        },
        prompt: {
          ar: "اكتب سياسة مدد وتصعيد وإبطال لثلاثة تطبيقات متفاوتة الحساسية.",
          en: "Write lifetime, step-up, and revocation policy for three apps of differing sensitivity.",
        },
        requirements: {
          ar: ["مدة لكل تطبيق", "أفعال تصعيد", "محفزات إبطال"],
          en: ["Lifetime per app", "step-up actions", "revocation triggers"],
        },
        hint: {
          ar: "الحساسية تحدد المدة لا عادة واحدة للكل.",
          en: "Sensitivity sets lifetime, not one habit for all.",
        },
        solution: {
          language: "text",
          code: "mail 8h, payroll 15m + step-up on payment,\nadmin 30m + passkey, revoke on password change",
          explanation: {
            ar: "سياسة متدرجة تحمي دون خنق اليومي.",
            en: "Tiered policy protects without suffocating daily work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SSO مصادقة مركزية وإثبات موقع للتطبيقات",
      "كوكي آمن HttpOnly وSecure وSameSite",
      "سرقة الجلسة تتجاوز MFA فقصّر واربط وأبطل",
      "التصعيد عند الفعل الحساس",
      "الخروج الموحد غير مضمون فصمم إبطالًا",
    ],
    takeawaysEn: [
      "SSO is central authentication with signed proof to apps",
      "secure cookies HttpOnly, Secure, SameSite",
      "session theft bypasses MFA so shorten, bind, revoke",
      "step up at sensitive actions",
      "single logout is not guaranteed, design revocation",
    ],
    glossary: [
      {
        term: "Single Sign-On (SSO)",
        termAr: "الدخول الموحد",
        definition: {
          ar: "مصادقة واحدة عند مزوّد تفتح تطبيقات كثيرة.",
          en: "One authentication at a provider opening many apps.",
        },
      },
      {
        term: "Federation",
        termAr: "الاتحاد",
        definition: {
          ar: "ثقة هوية بين منظمات يدخل كل طرف بحسابات منظمته.",
          en: "Identity trust between organizations, each signing in with home accounts.",
        },
      },
      {
        term: "Step-Up Authentication",
        termAr: "تصعيد المصادقة",
        definition: {
          ar: "طلب عامل أقوى عند فعل حساس رغم جلسة صالحة.",
          en: "Demanding a stronger factor for a sensitive action despite a valid session.",
        },
      },
      {
        term: "Session Hijacking",
        termAr: "سرقة الجلسة",
        definition: {
          ar: "استخدام إثبات جلسة مسروق للانتحال بعد المصادقة.",
          en: "Using stolen session proof to impersonate after authentication.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Set-Cookie: session=9f2...random...c41; HttpOnly; Secure;\n  SameSite=Lax; Path=/; Max-Age=28800\nGET orders.lab.example -> 302 idp (session valid) -> 200, no password\nGET payroll.lab.example -> step-up MFA required",
    quiz: [
      {
        questionAr: "فائدة SSO الأمنية المركزية:",
        questionEn: "Central security benefit of SSO:",
        optionsAr: [
          "سياسة MFA واحدة وتعطيل حساب يقطع كل التطبيقات",
          "كلمات مرور أطول تلقائيًا",
          "لا جلسات بعدها",
          "إلغاء التفويض",
        ],
        optionsEn: [
          "One MFA policy and disabling one account cuts all apps",
          "Automatically longer passwords",
          "no sessions after",
          "authorization removed",
        ],
        answer: 0,
        explanationAr: "المركزية توحد السياسة والإيقاف.",
        explanationEn: "Centralization unifies policy and cut-off.",
      },
      {
        questionAr: "سمة HttpOnly تمنع:",
        questionEn: "HttpOnly prevents:",
        optionsAr: [
          "إرسال الكوكي عبر HTTPS",
          "قراءة JavaScript لكوكي الجلسة",
          "انتهاء الجلسة",
          "تسجيل الخروج",
        ],
        optionsEn: [
          "Sending over HTTPS",
          "JavaScript reading the session cookie",
          "session expiry",
          "logout",
        ],
        answer: 1,
        explanationAr: "تحد من سرقة الجلسة عبر XSS.",
        explanationEn: "It limits session theft via XSS.",
      },
      {
        questionAr: "سرقة جلسة خطيرة لأنها:",
        questionEn: "Session theft is dangerous because it:",
        optionsAr: [
          "تكشف كلمة المرور دائمًا",
          "تغير البصمة",
          "تتجاوز MFA باستخدام إثبات ما بعد المصادقة",
          "تلغي الحساب",
        ],
        optionsEn: [
          "Always reveals password",
          "changes fingerprint",
          "Bypasses MFA using post-authentication proof",
          "deletes account",
        ],
        answer: 2,
        explanationAr: "المهاجم يبدأ من حيث انتهت المصادقة.",
        explanationEn: "The attacker starts where authentication ended.",
      },
      {
        questionAr: "قبل تحويل دفعة كبيرة رغم جلسة صالحة نطلب:",
        questionEn:
          "Before a large payment despite a valid session we require:",
        optionsAr: [
          "تغيير كلمة المرور",
          "تسجيل خروج كامل",
          "كوكي جديد فقط",
          "تصعيد مصادقة بعامل قوي",
        ],
        optionsEn: [
          "Password change",
          "full logout",
          "just a new cookie",
          "Step-up authentication with a strong factor",
        ],
        answer: 3,
        explanationAr: "حماية الفعل الحساس نفسه لا الدخول فقط.",
        explanationEn: "Protect the sensitive action itself, not only sign-in.",
      },
    ],
  },
  {
    slug: "iam-authorization-models-rbac-abac-rebac",
    titleAr:
      "نماذج التفويض RBAC وABAC وReBAC: أدوار وسمات وعلاقات مقارنة عملية",
    titleEn:
      "Authorization models RBAC, ABAC, and ReBAC: roles, attributes, and relationships compared",
    summaryAr:
      "مقارنة عملية بين التحكم بالأدوار والسمات والعلاقات، انفجار الأدوار، سياسات ككود، اختبار قرارات التفويض، واختيار النموذج بحسب شكل منتجك لا الموضة.",
    summaryEn:
      "Practical comparison of role-, attribute-, and relationship-based access control, role explosion, policy as code, testing authorization decisions, and choosing by product shape, not fashion.",
    duration: "85 دقيقة",
    source: "https://csrc.nist.gov/projects/role-based-access-control",
    prerequisitesAr: [
      "متطلب سابق: درس مفاهيم الهوية والتفويض",
      "مثال منتج تعرفه",
    ],
    prerequisitesEn: [
      "Prerequisite: identity and authorization concepts lesson",
      "a product example you know",
    ],
    objectivesAr: [
      "تصميم أدوار وصلاحيات RBAC دون انفجار أدوار",
      "كتابة سياسة ABAC بسمات وسياق",
      "شرح ReBAC وعلاقات المشاركة",
      "اختبار قرارات سماح ورفض آليًا",
      "اختيار نموذج أو هجين بمبرر",
    ],
    objectivesEn: [
      "Design RBAC roles and permissions without role explosion",
      "write an ABAC policy with attributes and context",
      "explain ReBAC and sharing relationships",
      "test allow and deny decisions automatically",
      "choose a model or hybrid with justification",
    ],
    explanationAr: [
      "RBAC يمنح الصلاحيات لأدوار (Roles) وتسند الأدوار لمستخدمين: محاسب يقرأ الفواتير ويصدرها. بسيط وقابل للتدقيق ويناسب وظائف مستقرة. ضعفه انفجار الأدوار حين تتراكم استثناءات لكل فريق ومنطقة ومشروع حتى تصبح الأدوار آلافًا لا تُراجع.",
      "ABAC يقرر بسمات (Attributes): سمات مستخدم ومورد وبيئة، مثل قسم المالية وملف سري وساعة عمل وجهاز مدار. تعبيري وسياقي ويناسب قواعد معقدة، لكن سياساته أصعب فهمًا واختبارًا وتحتاج حوكمة صارمة ومحاكاة قبل النشر.",
      "ReBAC يقرر بعلاقات (Relationships) بين مستخدم وموارد: مالك مستند ومحرر مجلد وعضو فريق يرث وصول مشروع. طبيعي لمنتجات المشاركة والتعاون كما في مستندات مشتركة، ويحتاج محرك علاقات يجيب بسرعة هل تربط سارة بهذا الملف علاقة تحرير عبر مجلد أب؟",
      "الواقع هجين غالبًا: RBAC للوظائف، ABAC لسياق الخطر والجهاز والوقت، ReBAC لمشاركة الموارد. ومهما النموذج: رفض افتراضي (Default Deny)، صلاحيات ذرية واضحة الأسماء، فصل مهام، واختبارات قرار آلية ترافق كل تغيير سياسة.",
    ],
    explanationEn: [
      "RBAC grants permissions to roles and assigns roles to users: an accountant reads and issues invoices. Simple, auditable, fits stable jobs. Its weakness is role explosion as exceptions per team, region, and project accumulate into thousands of unreviewable roles.",
      "ABAC decides by attributes of user, resource, and environment: finance department, secret file, business hours, managed device. Expressive and contextual for complex rules, but policies are harder to understand and test and need strict governance and pre-release simulation.",
      "ReBAC decides by relationships between users and resources: document owner, folder editor, team member inheriting project access. Natural for sharing and collaboration products like shared documents, needing a relationship engine answering fast whether Sara relates to this file as editor via a parent folder.",
      "Reality is usually hybrid: RBAC for jobs, ABAC for risk, device, and time context, ReBAC for resource sharing. Whatever the model: default deny, atomic clearly named permissions, separation of duties, and automated decision tests accompanying every policy change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — من يفتح فاتورة العميل؟",
          en: "Start here: easy scenario — who may open the customer invoice?",
        },
        paragraphs: {
          ar: [
            "(1) سارة محاسبة في فرع الرياض تطلب فاتورة عميل من فرعها: دور المحاسب يسمح بقراءة الفواتير.",
            "(2) تطلب فاتورة فرع آخر: سمة الفرع في ABAC ترفض رغم الدور نفسه.",
            "(3) يشارك مديرها مجلد مشروع خاص معها بعلاقة محرر: ReBAC يسمح بملفات المجلد فقط.",
            "(4) تطلب حذف فاتورة معتمدة: لا دور ولا سمة ولا علاقة تمنح الحذف، فيعمل الرفض الافتراضي.",
            "(5) كل قرار يسجل بسببه: سماح بالدور، رفض بالفرع، سماح بالعلاقة، رفض افتراضي؛ التدقيق يفهم لماذا.",
          ],
          en: [
            "(1) Sara, an accountant in the Riyadh branch, requests an invoice from her branch: the accountant role allows reading invoices.",
            "(2) She requests another branch's invoice: the branch attribute in ABAC denies despite the same role.",
            "(3) Her manager shares a private project folder with her as editor: ReBAC allows that folder's files only.",
            "(4) She requests deleting an approved invoice: no role, attribute, or relationship grants delete, so default deny applies.",
            "(5) Each decision logs its reason: allow by role, deny by branch, allow by relationship, default deny; audit understands why.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "allow if role=accountant and invoice.branch == user.branch\nallow if user is editor of invoice.folder (ReBAC)\ndeny otherwise (default deny)\ndecision log: sara.lab read inv-1042 ALLOW role+branch",
          explanation: {
            ar: "سياسة هجينة: دور وفرع وعلاقة ورفض افتراضي مع سبب مسجل.",
            en: "Hybrid policy: role, branch, relationship, default deny with logged reason.",
          },
          expectedOutput:
            "ALLOW inv-1042 · DENY other-branch · DENY delete (default)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "سياسات ككود واختبار القرارات",
          en: "Policy as code and decision testing",
        },
        paragraphs: {
          ar: [
            "عامل السياسة كشيفرة: مستودع ومراجعة واختبارات وإصدارات ومحاكاة أثر قبل النشر على قرارات تاريخية. محركات مثل Open Policy Agent تفصل قرار التفويض عن منطق التطبيق فتتوحد القواعد وتُختبر مستقلة. تغيير سياسة بلا اختبار قرار مغامرة إنتاجية.",
            "فصل المهام (Separation of Duties) قاعدة فوق النماذج: من ينشئ دفعة لا يعتمدها، ومن يمنح صلاحية لا يمنحها لنفسه. صممها كقيود تعارض تمنع اجتماع أدوار خطيرة في شخص واحد، وراجعها في مراجعات الوصول.",
          ],
          en: [
            "Treat policy as code: repository, review, tests, versions, and impact simulation on historical decisions before release. Engines like Open Policy Agent separate authorization decisions from app logic so rules unify and test independently. Policy change without decision tests is a production gamble.",
            "Separation of duties sits above models: who creates a payment cannot approve it, who grants permissions cannot grant to themselves. Design it as conflict constraints preventing dangerous role combinations in one person, and review it in access reviews.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي نموذج تفويض؟",
            en: "Decision table: which authorization model?",
          },
          headers: {
            ar: ["الحالة", "النموذج", "لماذا"],
            en: ["Situation", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وظائف مستقرة وصلاحيات واضحة",
                "RBAC",
                "بسيط وقابل للتدقيق",
              ],
              cellsEn: [
                "Stable jobs, clear permissions",
                "RBAC",
                "Simple and auditable",
              ],
            },
            {
              cellsAr: [
                "قواعد سياق: فرع ووقت وجهاز وخطر",
                "ABAC",
                "سمات تعبر عن السياق",
              ],
              cellsEn: [
                "Context rules: branch, time, device, risk",
                "ABAC",
                "Attributes express context",
              ],
            },
            {
              cellsAr: [
                "مشاركة ملفات ومشاريع ووراثة مجلدات",
                "ReBAC",
                "علاقات طبيعية للمشاركة",
              ],
              cellsEn: [
                "File and project sharing, folder inheritance",
                "ReBAC",
                "Relationships fit sharing naturally",
              ],
            },
            {
              cellsAr: ["منتج مؤسسي كامل", "هجين", "كل نموذج لما يتقنه"],
              cellsEn: [
                "Full enterprise product",
                "Hybrid",
                "Each model for what it does best",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دور لكل استثناء",
          en: "Pitfall: a role per exception",
        },
        body: {
          ar: "انفجار أدوار لا يراجع؛ سمات أو علاقات للاستثناءات السياقية.",
          en: "Unreviewable role explosion; use attributes or relationships for contextual exceptions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات واسعة مثل admin لكل شيء",
          en: "Pitfall: broad permissions like admin for everything",
        },
        body: {
          ar: "صلاحيات ذرية مسماة بالفعل والمورد تسمح بأقل امتياز وتدقيق.",
          en: "Atomic permissions named by action and resource enable least privilege and audit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سماح افتراضي عند غياب قاعدة",
          en: "Pitfall: default allow when no rule matches",
        },
        body: {
          ar: "غياب قاعدة يجب أن يعني رفضًا؛ السماح صريح دائمًا.",
          en: "No matching rule must mean deny; allow is always explicit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صمم أدوار متجر",
          en: "Exercise 1: design store roles",
        },
        prompt: {
          ar: "صمم RBAC لمتجر: مالك ومحاسب ودعم ومستودع، بصلاحيات ذرية وفصل مهام.",
          en: "Design RBAC for a store: owner, accountant, support, warehouse, with atomic permissions and separation of duties.",
        },
        requirements: {
          ar: ["مصفوفة دور وصلاحية", "تعارض ممنوع واحد", "رفض افتراضي معلن"],
          en: [
            "Role-permission matrix",
            "one forbidden conflict",
            "declared default deny",
          ],
        },
        hint: {
          ar: "سمِّ الصلاحية فعلًا وموردًا مثل invoice.refund.",
          en: "Name permissions as action and resource, like invoice.refund.",
        },
        solution: {
          language: "text",
          code: "accountant: invoice.read, invoice.issue\nsupport: order.read (no refund)\nconflict: payment.create + payment.approve forbidden",
          explanation: {
            ar: "المصفوفة تكشف الفجوات قبل التنفيذ.",
            en: "The matrix reveals gaps before implementation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبر قرارات",
          en: "Exercise 2: test decisions",
        },
        prompt: {
          ar: "اكتب عشر حالات اختبار قرار سماح ورفض لسياسة هجينة ونتائجها المتوقعة.",
          en: "Write ten allow and deny decision test cases for a hybrid policy with expected results.",
        },
        requirements: {
          ar: ["خمس سماح وخمس رفض", "سبب لكل قرار", "حالة حدودية واحدة"],
          en: ["Five allow, five deny", "reason per decision", "one edge case"],
        },
        hint: {
          ar: "اختبر الرفض بقدر السماح؛ الثغرات في الرفض الناقص.",
          en: "Test denies as much as allows; holes live in missing denies.",
        },
        solution: {
          language: "text",
          code: "sara accountant same branch read -> ALLOW\nsara accountant other branch read -> DENY branch\nsara editor folder file edit -> ALLOW relation",
          explanation: {
            ar: "اختبارات القرار عقد السياسة القابل للتنفيذ.",
            en: "Decision tests are the executable policy contract.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RBAC للوظائف وABAC للسياق وReBAC للمشاركة",
      "رفض افتراضي وصلاحيات ذرية",
      "سياسة ككود باختبارات قرار",
      "فصل مهام فوق كل نموذج",
      "سجل سبب كل قرار",
    ],
    takeawaysEn: [
      "RBAC for jobs, ABAC for context, ReBAC for sharing",
      "default deny and atomic permissions",
      "policy as code with decision tests",
      "separation of duties above every model",
      "log every decision reason",
    ],
    glossary: [
      {
        term: "RBAC",
        termAr: "التحكم بالأدوار",
        definition: {
          ar: "صلاحيات تمنح لأدوار تسند لمستخدمين بحسب وظائفهم.",
          en: "Permissions granted to roles assigned to users by job.",
        },
      },
      {
        term: "ABAC",
        termAr: "التحكم بالسمات",
        definition: {
          ar: "قرار بسمات مستخدم ومورد وبيئة وسياق.",
          en: "Decision by user, resource, environment, and context attributes.",
        },
      },
      {
        term: "ReBAC",
        termAr: "التحكم بالعلاقات",
        definition: {
          ar: "قرار بعلاقات مستخدم بالموارد كمالك أو محرر مجلد.",
          en: "Decision by user-resource relationships like owner or folder editor.",
        },
      },
      {
        term: "Separation of Duties",
        termAr: "فصل المهام",
        definition: {
          ar: "منع اجتماع أفعال خطيرة متكاملة في شخص واحد.",
          en: "Preventing complementary dangerous actions in one person.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "allow if role=accountant and invoice.branch == user.branch\nallow if user is editor of invoice.folder (ReBAC)\ndeny otherwise (default deny)\ndecision log: sara.lab read inv-1042 ALLOW role+branch",
    quiz: [
      {
        questionAr: "منتج مشاركة مستندات بمجلدات موروثة يناسبه أساسًا:",
        questionEn:
          "A document-sharing product with inherited folders mainly fits:",
        optionsAr: ["ReBAC بالعلاقات", "RBAC وحده", "كلمات مرور أطول", "SMS"],
        optionsEn: [
          "ReBAC relationships",
          "RBAC alone",
          "longer passwords",
          "SMS",
        ],
        answer: 0,
        explanationAr: "الملكية والتحرير علاقات لا وظائف.",
        explanationEn: "Ownership and editing are relationships, not jobs.",
      },
      {
        questionAr: "انفجار الأدوار يحدث حين:",
        questionEn: "Role explosion happens when:",
        optionsAr: [
          "الأدوار قليلة",
          "يُنشأ دور لكل استثناء سياقي",
          "الصلاحيات ذرية",
          "الرفض افتراضي",
        ],
        optionsEn: [
          "Roles are few",
          "A role is created for every contextual exception",
          "permissions atomic",
          "default deny",
        ],
        answer: 1,
        explanationAr: "الاستثناءات مكانها سمات أو علاقات.",
        explanationEn: "Exceptions belong in attributes or relationships.",
      },
      {
        questionAr: "غياب قاعدة مطابقة يجب أن يعني:",
        questionEn: "No matching rule must mean:",
        optionsAr: ["سماح مؤقت", "سؤال المدير", "رفض افتراضي", "سماح للقراءة"],
        optionsEn: [
          "Temporary allow",
          "ask manager",
          "Default deny",
          "allow read",
        ],
        answer: 2,
        explanationAr: "السماح صريح فقط.",
        explanationEn: "Allow is explicit only.",
      },
      {
        questionAr: "من ينشئ دفعة لا يعتمدها مثال على:",
        questionEn: "Creator cannot approve a payment exemplifies:",
        optionsAr: ["أقل امتياز فقط", "MFA", "ربط الأصل", "فصل المهام"],
        optionsEn: [
          "Least privilege only",
          "MFA",
          "origin binding",
          "Separation of duties",
        ],
        answer: 3,
        explanationAr: "منع اجتماع فعلين خطيرين في شخص.",
        explanationEn: "Preventing two dangerous actions in one person.",
      },
    ],
  },
];
