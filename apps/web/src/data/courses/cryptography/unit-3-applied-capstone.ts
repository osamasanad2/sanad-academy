import type { CourseLesson } from "@/data/course-types";

export const cryptographyUnit3Lessons: CourseLesson[] = [
  {
    slug: "pki-certificates-tls",
    titleAr: "الشهادات وPKI وبروتوكول TLS: من يثق بمن على الإنترنت؟",
    titleEn: "Certificates, PKI, and TLS: who trusts whom on the internet?",
    summaryAr: "كيف يعرف متصفحك أن البنك هو البنك: شهادات X.509 وسلاسل الثقة وسلطات التصديق، ومصافحة TLS 1.3 خطوة خطوة، وأخطاء الشهادات القاتلة.",
    summaryEn: "How your browser knows the bank is the bank: X.509 certificates, chains of trust, certificate authorities, the TLS 1.3 handshake step by step, and fatal certificate mistakes.",
    duration: "70 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8446",
    prerequisitesAr: [
      "التوقيعات الرقمية وتبادل المفاتيح.",
    ],
    prerequisitesEn: [
      "Digital signatures and key exchange.",
    ],
    objectivesAr: [
      "شرح شهادة X.509 ومحتوياتها وسلسلة الثقة.",
      "تتبع مصافحة TLS 1.3: تبادل ومصادقة ومفاتيح جلسة.",
      "التحقق من شهادة موقع بـOpenSSL وقراءة حقولها.",
      "شرح إلغاء الشهادات وانتهائها وأتمتة التجديد.",
      "تجنب تعطيل التحقق من الشهادات في الشيفرة.",
    ],
    objectivesEn: [
      "Explain X.509 certificates, contents, and chain of trust.",
      "Trace the TLS 1.3 handshake: exchange, authentication, session keys.",
      "Inspect a site certificate with OpenSSL and read its fields.",
      "Explain revocation, expiry, and automated renewal.",
      "Avoid disabling certificate verification in code.",
    ],
    explanationAr: [
      "الشهادة الرقمية (Certificate) بطاقة هوية موقعة تربط مفتاحًا عامًا باسم نطاق (Domain) وفترة صلاحية. توقّعها سلطة تصديق (Certificate Authority) يثق بها متصفحك مسبقًا، فيتحقق المتصفح من التوقيع والسلسلة حتى جذر موثوق (Root CA) دون أن يعرف الموقع من قبل.",
      "هذه البنية كلها تسمى البنية التحتية للمفاتيح العامة (PKI): سلطات جذر ووسيطة، وإصدار بعد إثبات ملكية النطاق، وإلغاء (Revocation) عند تسريب مفتاح، وقوائم شفافية شهادات (Certificate Transparency) علنية تكشف الإصدار الخاطئ.",
      "مصافحة TLS 1.3 باختصار: العميل يعرض قدراته وقيمة X25519 مؤقتة، الخادم يرد بقيمته وشهادته وتوقيع على المصافحة بمفتاحه الخاص، الطرفان يشتقان مفاتيح جلسة AEAD عبر HKDF. من تلك اللحظة كل البيانات مشفرة موثّقة بسرية أمامية.",
      "أخطاء قاتلة متكررة: تعطيل التحقق من الشهادة في التطبيق (verify=False) يفتح رجلًا في المنتصف كاملًا، وشهادة منتهية توقف الخدمة، ومفتاح خاص مسرب ينتحل النطاق حتى الإلغاء. الأتمتة بشهادات قصيرة العمر وتجديد تلقائي هي العلاج الحديث.",
    ],
    explanationEn: [
      "A digital certificate is a signed ID card binding a public key to a domain name and validity period. A certificate authority (CA) your browser already trusts signs it, so the browser verifies signature and chain up to a trusted root CA without knowing the site beforehand.",
      "This whole structure is public key infrastructure (PKI): root and intermediate authorities, issuance after domain-ownership proof, revocation on key leak, and public certificate transparency logs exposing mis-issuance.",
      "TLS 1.3 handshake in brief: client offers capabilities and an ephemeral X25519 value; server replies with its value, certificate, and a signature over the handshake with its private key; both derive AEAD session keys via HKDF. From then on all data is authenticated-encrypted with forward secrecy.",
      "Recurring fatal mistakes: disabling certificate verification in apps (verify=False) opens full man-in-the-middle; expired certificates stop service; leaked private keys impersonate the domain until revocation. Automation with short-lived certificates and auto-renewal is the modern cure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جرّب هذا المثال الصغير أولًا قبل أي نظرية، وغيّر قيمة واحدة ثم لاحظ الفرق. الشرح سطرًا سطرًا:",
            "(1) openssl s_client يفتح اتصال TLS بموقع example.com على المنفذ 443.",
            "(2) -servername يرسل اسم النطاق المطلوب SNI ليختار الخادم الشهادة الصحيحة.",
            "(3) نمرر الشهادة إلى openssl x509 لقراءتها دون إخراجها كاملة.",
            "(4) -subject -issuer -dates تعرض صاحب الشهادة وسلطة إصدارها وفترة صلاحيتها.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) openssl s_client opens a TLS connection to example.com on port 443.",
            "(2) -servername sends the requested domain (SNI) so the server picks the right certificate.",
            "(3) Pipe the certificate to openssl x509 to read it without dumping it fully.",
            "(4) -subject -issuer -dates show the certificate owner, issuing authority, and validity period.",
          ],
        },
        code: {
          language: "bash",
          snippet: "openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates",
          explanation: {
            ar: "المُصدِر والتواريخ تتغير مع التجديد؛ الثابت أن الشهادة موقعة وتربط النطاق بمفتاح عام.",
            en: "Issuer and dates change on renewal; constant is a signed certificate binding domain to public key.",
          },
          expectedOutput: "subject=CN = example.com\nissuer=C = US, O = DigiCert Inc, CN = DigiCert Global G2 TLS RSA SHA256 2020 CA1\nnotBefore=... notAfter=...",
        },
      },
      {
        title: {
          ar: "سلسلة الثقة من الجذر إلى موقعك",
          en: "Chain of trust from root to your site",
        },
        paragraphs: {
          ar: [
            "متصفحك يحمل مخزن جذور موثوقة (Trust Store) بمئات سلطات الجذر. موقعك يقدم شهادته وشهادات وسيطة، والمتصفح يتحقق توقيعًا فوق توقيع حتى جذر في مخزنه، مع فحص الاسم والصلاحية والإلغاء. حلقة مفقودة أو منتهية تعني تحذيرًا أو رفضًا.",
            "شهادات Let's Encrypt المجانية المؤتمتة جعلت HTTPS افتراضيًا للجميع؛ لا عذر اليوم لموقع بلا TLS.",
          ],
          en: [
            "Your browser carries a trust store with hundreds of root authorities. Your site presents its certificate plus intermediates; the browser verifies signature over signature up to a root in its store, checking name, validity, and revocation. A missing or expired link means warning or rejection.",
            "Free automated Let's Encrypt certificates made HTTPS the default for everyone; no excuse today for a site without TLS.",
          ],
        },
        code: {
          language: "bash",
          snippet: "openssl x509 -in cert.pem -noout -text | head -20",
          explanation: {
            ar: "قراءة شهادة محلية كاملة الحقول للفحص والتعلم.",
            en: "Reading a local certificate's full fields for inspection and learning.",
          },
          expectedOutput: "Certificate:\n    Data:\n        Version: 3 (0x2)\n        Serial Number: ...",
        },
      },
      {
        title: {
          ar: "ماذا يحمي TLS وماذا لا يحمي؟",
          en: "What TLS protects and what it does not",
        },
        paragraphs: {
          ar: [
            "TLS يحمي البيانات في الطريق بين المتصفح والخادم: سرية وسلامة ومصادقة خادم. لا يحمي خادمًا مخترقًا، ولا يثبت أن الموقع صادق المحتوى، ولا يخفي اسم النطاق المزار عن مراقب الشبكة غالبًا.",
            "قفل المتصفح يعني قناة آمنة لهذا النطاق، لا أن النطاق جدير بثقتك المالية. فرّق دائمًا بين أمان القناة وأمان الطرف.",
          ],
          en: [
            "TLS protects data in transit between browser and server: confidentiality, integrity, server authentication. It does not protect a hacked server, prove a site's content honest, or usually hide the visited domain name from network observers.",
            "The browser lock means a secure channel to this domain, not that the domain deserves your financial trust. Always separate channel security from party trustworthiness.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "فحص شهادة: ماذا تتحقق؟",
          en: "Certificate check: what is verified?",
        },
        headers: {
          ar: [
            "الفحص",
            "السؤال",
            "عند الفشل",
          ],
          en: [
            "Check",
            "Question",
            "On failure",
          ],
        },
        rows: [
          {
            cellsAr: [
              "السلسلة",
              "توقيعات حتى جذر موثوق؟",
              "رفض الاتصال",
            ],
            cellsEn: [
              "Chain",
              "Signatures up to a trusted root?",
              "Reject connection",
            ],
          },
          {
            cellsAr: [
              "الاسم",
              "النطاق في الشهادة يطابق المطلوب؟",
              "تحذير/رفض",
            ],
            cellsEn: [
              "Name",
              "Does certificate domain match?",
              "Warn/reject",
            ],
          },
          {
            cellsAr: [
              "الصلاحية",
              "ضمن فترة notBefore/notAfter؟",
              "رفض",
            ],
            cellsEn: [
              "Validity",
              "Within notBefore/notAfter?",
              "Reject",
            ],
          },
          {
            cellsAr: [
              "الإلغاء",
              "لم تُلغَ بعد تسريب؟",
              "رفض",
            ],
            cellsEn: [
              "Revocation",
              "Not revoked after a leak?",
              "Reject",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: verify=False في الشيفرة",
          en: "Mistake: verify=False in code",
        },
        body: {
          ar: "يلغي مصادقة الخادم فيفتح رجلًا في المنتصف كاملًا؛ أصلح الشهادة لا التحقق.",
          en: "Removes server authentication, opening full man-in-the-middle; fix the certificate, not verification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة تنتهي بلا تجديد مؤتمت",
          en: "Mistake: certificate expiring without automated renewal",
        },
        body: {
          ar: "انتهاء واحد يوقف الخدمة للجميع؛ شهادات قصيرة وتجديد تلقائي ومراقبة.",
          en: "One expiry stops service for everyone; short-lived certs, auto-renewal, monitoring.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تجاهل تحذير شهادة في المتصفح",
          en: "Mistake: clicking through browser certificate warnings",
        },
        body: {
          ar: "التحذير يعني هوية غير مثبتة؛ لا تدخل كلمات مرور بعده أبدًا.",
          en: "The warning means unproven identity; never enter passwords after it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: افحص شهادة موقع",
          en: "Exercise: inspect a site certificate",
        },
        prompt: {
          ar: "افحص شهادة موقع تثق به بـOpenSSL وسجّل المُصدِر وفترة الصلاحية والاسم.",
          en: "Inspect a trusted site's certificate with OpenSSL; record issuer, validity, and name.",
        },
        requirements: {
          ar: [
            "استخدم أمر الدرس مع تغيير النطاق.",
          ],
          en: [
            "Use the lesson command with a changed domain.",
          ],
        },
        hint: {
          ar: "subject وissuer وdates تكفي للبداية.",
          en: "subject, issuer, and dates suffice to start.",
        },
      },
      {
        title: {
          ar: "تمرين: ارسم مصافحة TLS",
          en: "Exercise: draw the TLS handshake",
        },
        prompt: {
          ar: "ارسم أو اكتب خطوات TLS 1.3 الأربع: عرض العميل، رد الخادم وشهادته، توقيع المصافحة، مفاتيح AEAD.",
          en: "Draw or write TLS 1.3's four steps: client offer, server reply and certificate, handshake signature, AEAD keys.",
        },
        requirements: {
          ar: [
            "اذكر X25519 المؤقت والسرية الأمامية.",
          ],
          en: [
            "Mention ephemeral X25519 and forward secrecy.",
          ],
        },
        hint: {
          ar: "أين تثبت هوية الخادم تحديدًا؟",
          en: "Exactly where is server identity proven?",
        },
      },
    ],
    takeawaysAr: [
      "الشهادة تربط مفتاحًا عامًا بنطاق بتوقيع سلطة موثوقة.",
      "TLS 1.3: X25519 مؤقت وشهادة ومفاتيح AEAD.",
      "لا تعطّل التحقق من الشهادات أبدًا.",
      "القفل أمان قناة لا أمان محتوى أو طرف.",
    ],
    takeawaysEn: [
      "Certificates bind a public key to a domain via a trusted authority's signature.",
      "TLS 1.3: ephemeral X25519, certificate, AEAD keys.",
      "Never disable certificate verification.",
      "The lock is channel security, not content or party trust.",
    ],
    glossary: [
      {
        term: "Certificate",
        termAr: "الشهادة الرقمية",
        definition: {
          ar: "بطاقة موقعة تربط مفتاحًا عامًا باسم وصلاحية.",
          en: "A signed card binding a public key to a name and validity.",
        },
      },
      {
        term: "Certificate Authority",
        termAr: "سلطة التصديق",
        definition: {
          ar: "جهة موثوقة توقّع الشهادات بعد إثبات الملكية.",
          en: "A trusted party signing certificates after ownership proof.",
        },
      },
      {
        term: "PKI",
        termAr: "البنية التحتية للمفاتيح العامة",
        definition: {
          ar: "منظومة السلطات والشهادات والإلغاء والثقة.",
          en: "The system of authorities, certificates, revocation, and trust.",
        },
      },
      {
        term: "TLS",
        termAr: "أمن طبقة النقل",
        definition: {
          ar: "بروتوكول القناة المشفرة الموثّقة على الإنترنت.",
          en: "The internet's authenticated encrypted channel protocol.",
        },
      },
    ],
    code: "# فحص شهادة موقع من الطرفية\n# openssl s_client -connect example.com:443 -servername example.com </dev/null\n# ثم اقرأ subject وissuer وdates وسلسلة الثقة",
    quiz: [
      {
        questionAr: "الشهادة الرقمية تربط:",
        questionEn: "A digital certificate binds:",
        optionsAr: [
          "مفتاحًا عامًا باسم نطاق بتوقيع سلطة موثوقة",
          "كلمة مرور بمستخدم",
          "ملفًا ببصمة",
          "عنوان IP بموقع جغرافي",
        ],
        optionsEn: [
          "A public key to a domain via a trusted authority's signature",
          "A password to a user",
          "A file to a hash",
          "An IP address to a location",
        ],
        answer: 0,
        explanationAr: "هوية موقعة للمفتاح العام.",
        explanationEn: "A signed identity for the public key.",
      },
      {
        questionAr: "مصافحة TLS 1.3 تستخدم للسرية الأمامية:",
        questionEn: "TLS 1.3 uses for forward secrecy:",
        optionsAr: [
          "مفتاح RSA ثابتًا",
          "تبادل X25519 مؤقتًا لكل جلسة",
          "كلمة مرور مشتركة",
          "شهادة منتهية",
        ],
        optionsEn: [
          "A static RSA key",
          "Ephemeral X25519 exchange per session",
          "A shared password",
          "An expired certificate",
        ],
        answer: 1,
        explanationAr: "مفاتيح جلسة مؤقتة محذوفة بعد الجلسة.",
        explanationEn: "Ephemeral session keys deleted after the session.",
      },
      {
        questionAr: "verify=False في شيفرة الاتصال يعني:",
        questionEn: "verify=False in connection code means:",
        optionsAr: [
          "تسريع آمن",
          "تشفير أقوى",
          "إلغاء مصادقة الخادم وفتح رجل في المنتصف",
          "تجديد شهادة تلقائي",
        ],
        optionsEn: [
          "Safe speedup",
          "Stronger encryption",
          "Removing server authentication, opening man-in-the-middle",
          "Automatic certificate renewal",
        ],
        answer: 2,
        explanationAr: "أخطر اختصار في شيفرة الشبكات.",
        explanationEn: "The most dangerous shortcut in network code.",
      },
      {
        questionAr: "قفل المتصفح يثبت:",
        questionEn: "The browser lock proves:",
        optionsAr: [
          "أن الموقع صادق ماليًا",
          "أن جهازك آمن",
          "أن البيانات لا تُخزن",
          "قناة آمنة لهذا النطاق، لا صدق محتواه",
        ],
        optionsEn: [
          "The site is financially honest",
          "Your device is safe",
          "Data is not stored",
          "A secure channel to this domain, not honest content",
        ],
        answer: 3,
        explanationAr: "أمان قناة لا أمان طرف.",
        explanationEn: "Channel security, not party trust.",
      },
    ],
  },
  {
    slug: "password-storage-jwt-tokens",
    titleAr: "تخزين كلمات المرور (Password Storage) ورموز JWT والجلسات",
    titleEn: "Password storage, JWT tokens, and sessions",
    summaryAr: "لا تخزن كلمة مرور أبدًا كما هي: Argon2id بملح، وسياسات حديثة، ورموز JWT ببنيتها وأخطائها، وجلسات آمنة بملفات تعريف ارتباط محمية.",
    summaryEn: "Never store a password as-is: Argon2id with salt, modern policies, JWT structure and pitfalls, and secure sessions with protected cookies.",
    duration: "65 دقيقة",
    source: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
    prerequisitesAr: [
      "اشتقاق المفاتيح والملح وHMAC.",
    ],
    prerequisitesEn: [
      "Key derivation, salt, and HMAC.",
    ],
    objectivesAr: [
      "تخزين كلمات المرور بـArgon2id أو bcrypt بملح فريد.",
      "شرح بنية JWT: ترويسة وحمولة وتوقيع Base64url.",
      "التحقق من JWT بأمان: خوارزمية ثابتة وانتهاء وجمهور.",
      "تصميم جلسات بملفات تعريف ارتباط HttpOnly وSecure وSameSite.",
      "تجنب أخطاء alg=none وتسريب الأسرار في الحمولة.",
    ],
    objectivesEn: [
      "Store passwords with Argon2id or bcrypt and unique salt.",
      "Explain JWT structure: header, payload, Base64url signature.",
      "Verify JWTs safely: fixed algorithm, expiry, audience.",
      "Design sessions with HttpOnly, Secure, SameSite cookies.",
      "Avoid alg=none and secret leakage in payloads.",
    ],
    explanationAr: [
      "كلمة المرور لا تُخزن أبدًا نصًا ولا مشفرة قابلة للفك ولا ببصمة سريعة؛ تُخزن ناتج دالة بطيئة مملّحة: Argon2id أولًا ثم bcrypt أو scrypt أو PBKDF2 بتكرارات عالية. عند الدخول يعاد الحساب ويُقارن بثبات زمني، فتسريب قاعدة البيانات لا يعطي كلمات المرور مباشرة.",
      "سياسة حديثة: طول قبل تعقيد شكلي، فحص ضد كلمات مسربة معروفة، لا انتهاء دوري قسري بلا سبب، ومصادقة ثنائية (MFA) لأن كلمة المرور وحدها عامل واحد قد يُسرق أو يُصاد اجتماعيًا.",
      "رمز JWT ثلاث قطع Base64url مفصولة بنقاط: ترويسة (Header) فيها الخوارزمية، وحمولة (Payload) فيها ادعاءات (Claims) كالمستخدم والانتهاء، وتوقيع (Signature) بـHMAC أو مفتاح خاص. الحمولة مقروءة لأي شخص فلا أسرار فيها؛ التوقيع يمنع العبث لا القراءة.",
      "أخطاء JWT القاتلة: قبول alg=none بلا توقيع، والتحقق بمفتاح يختاره المهاجم من الترويسة، ونسيان فحص الانتهاء والجمهور، وعمر طويل بلا إلغاء. الجلسات التقليدية بملف تعريف ارتباط (Cookie) عشوائي HttpOnly وSecure وSameSite تبقى خيارًا ممتازًا لكثير من التطبيقات.",
    ],
    explanationEn: [
      "Passwords are never stored as text, reversibly encrypted, or fast-hashed; they are stored as slow salted function output: Argon2id first, then bcrypt, scrypt, or high-iteration PBKDF2. At login, recompute and compare in constant time, so a database leak does not directly give passwords.",
      "Modern policy: length before theatrical complexity, screening against known leaked passwords, no forced periodic expiry without cause, and multi-factor authentication (MFA) because a password alone is one stealable, phishable factor.",
      "A JWT is three Base64url parts separated by dots: header with the algorithm, payload with claims like user and expiry, and a signature via HMAC or private key. The payload is readable by anyone, so no secrets inside; the signature prevents tampering, not reading.",
      "Fatal JWT mistakes: accepting alg=none unsigned, verifying with an attacker-chosen key from the header, forgetting expiry and audience checks, and long lifetimes without revocation. Traditional sessions with a random HttpOnly, Secure, SameSite cookie remain an excellent choice for many apps.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جرّب هذا المثال الصغير أولًا قبل أي نظرية، وغيّر قيمة واحدة ثم لاحظ الفرق. الشرح سطرًا سطرًا:",
            "(1) نستورد hashlib.",
            "(2) scrypt دالة بطيئة مستهلكة للذاكرة تشتق من كلمة المرور.",
            "(3) الملح تعليمي ثابت هنا؛ الإنتاج ملح عشوائي فريد لكل مستخدم ويُخزن مع الناتج.",
            "(4) n وr وp معاملات كلفة تبطئ التخمين وتصعّب التوازي.",
            "(5) نطبع الناتج المخزن سداسيًا؛ كلمة المرور نفسها لا تظهر.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import hashlib.",
            "(2) scrypt is a slow memory-hard function deriving from the password.",
            "(3) Salt is a fixed teaching value; production uses a random unique salt per user stored with the output.",
            "(4) n, r, p are cost parameters slowing guessing and hindering parallelism.",
            "(5) Print the stored output in hex; the password itself never appears.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hashlib\nstored = hashlib.scrypt(b'password', salt=b'salt1234', n=16384, r=8, p=1, dklen=32)\nprint(stored.hex())",
          explanation: {
            ar: "في الإنتاج Argon2id بمكتبة معروفة ومعاملات حديثة، وهذا مثال scrypt قياسي للمبدأ.",
            en: "In production use Argon2id via a known library with modern parameters; this scrypt example teaches the principle.",
          },
          expectedOutput: "7370ddd37fe9ddf2a8b6b954e71be244d006838fd7d30191576d5639e49741c3",
        },
      },
      {
        title: {
          ar: "فك JWT بيدك",
          en: "Decoding a JWT by hand",
        },
        paragraphs: {
          ar: [
            "انسخ أي JWT وافصل قطعه الثلاث وفك أول قطعتين Base64url وستقرأ JSON واضحًا. هذه التجربة وحدها تثبت أن JWT ليس تشفيرًا وأن الحمولة علنية، فلا تضع فيها أسرارًا أو بيانات حساسة.",
            "التحقق الصحيح: خوارزمية متوقعة ثابتة في شيفرتك، مفتاح موثوق، فحص توقيع ثم انتهاء وجمهور ومُصدِر، ورفض فوري عند أي فشل.",
          ],
          en: [
            "Copy any JWT, split its three parts, Base64url-decode the first two, and you read plain JSON. This experiment alone proves JWT is not encryption and the payload is public—put no secrets or sensitive data inside.",
            "Correct verification: fixed expected algorithm in your code, trusted key, signature check then expiry, audience, and issuer, immediate rejection on any failure.",
          ],
        },
        code: {
          language: "python",
          snippet: "import base64\npart = 'eyJzdWIiOiJ1MSIsImV4cCI6MTg5MzQ1NjAwMH0'\nprint(base64.urlsafe_b64decode(part + '=='))",
          explanation: {
            ar: "حمولة JWT تُقرأ فورًا بلا مفتاح: ليست سرية.",
            en: "A JWT payload reads instantly with no key: it is not secret.",
          },
          expectedOutput: "b'{\"sub\":\"u1\",\"exp\":1893456000}'",
        },
      },
      {
        title: {
          ar: "جلسة أم JWT؟",
          en: "Session or JWT?",
        },
        paragraphs: {
          ar: [
            "جلسة خادمية برمز عشوائي في Cookie محمي: إلغاء فوري وتحكم كامل، وتحتاج تخزين جلسات. JWT بلا حالة خادمية: مناسب لواجهات موزعة، لكن إلغاءه قبل انتهائه صعب فيحتاج عمرًا قصيرًا ورموز تحديث مدروسة.",
            "لا تختر JWT لمجرد الحداثة؛ اختر حسب الإلغاء والتوزيع وحدود الثقة.",
          ],
          en: [
            "Server sessions with a random token in a protected cookie: instant revocation and full control, needing session storage. Stateless JWT suits distributed APIs, but revoking before expiry is hard, needing short lifetimes and careful refresh tokens.",
            "Do not choose JWT for fashion; choose by revocation, distribution, and trust boundaries.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تخزين دخول آمن: قائمة فحص",
          en: "Secure login storage checklist",
        },
        headers: {
          ar: [
            "العنصر",
            "الصحيح",
            "الممنوع",
          ],
          en: [
            "Element",
            "Correct",
            "Forbidden",
          ],
        },
        rows: [
          {
            cellsAr: [
              "كلمة المرور",
              "Argon2id بملح فريد",
              "نص أو MD5 أو تشفير قابل للفك",
            ],
            cellsEn: [
              "Password",
              "Argon2id, unique salt",
              "Text, MD5, or reversible encryption",
            ],
          },
          {
            cellsAr: [
              "رمز الجلسة",
              "عشوائي 32 بايتًا HttpOnly Secure",
              "متسلسل متوقع أو في localStorage بلا حماية",
            ],
            cellsEn: [
              "Session token",
              "Random 32 bytes, HttpOnly Secure",
              "Predictable sequence or unprotected storage",
            ],
          },
          {
            cellsAr: [
              "JWT",
              "خوارزمية ثابتة وانتهاء قصير",
              "alg=none أو عمر طويل بلا إلغاء",
            ],
            cellsEn: [
              "JWT",
              "Fixed algorithm, short expiry",
              "alg=none or long life without revocation",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: بصمة سريعة أو تشفير قابل للفك لكلمات المرور",
          en: "Mistake: fast hash or reversible encryption for passwords",
        },
        body: {
          ar: "التخمين مليارات في الثانية أو مفتاح واحد يكشف الكل؛ Argon2id بملح.",
          en: "Billions of guesses per second, or one key reveals all; Argon2id with salt.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قبول alg=none أو خوارزمية من الترويسة",
          en: "Mistake: accepting alg=none or header-chosen algorithms",
        },
        body: {
          ar: "المهاجم يختار بلا توقيع؛ ثبّت الخوارزمية المتوقعة في شيفرتك.",
          en: "Attackers choose unsigned; fix the expected algorithm in your code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار داخل حمولة JWT",
          en: "Mistake: secrets inside JWT payload",
        },
        body: {
          ar: "الحمولة Base64url مقروءة للجميع؛ التوقيع ضد العبث لا القراءة.",
          en: "Payload is Base64url readable by all; signature stops tampering, not reading.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: افحص JWT",
          en: "Exercise: inspect a JWT",
        },
        prompt: {
          ar: "فك ترويسة وحمولة JWT تجريبي من الدرس واكتب الادعاءات وانتهاءه.",
          en: "Decode a sample JWT header and payload from the lesson; write its claims and expiry.",
        },
        requirements: {
          ar: [
            "لا تستخدم رموزًا حقيقية من حساباتك.",
          ],
          en: [
            "Do not use real tokens from your accounts.",
          ],
        },
        hint: {
          ar: "Base64url مع إكمال الحشو = عند الحاجة.",
          en: "Base64url, adding = padding when needed.",
        },
      },
      {
        title: {
          ar: "تمرين: صمم دخولًا آمنًا",
          en: "Exercise: design secure login",
        },
        prompt: {
          ar: "صمم تخزين كلمات مرور وجلسة لتطبيق ويب: دالة وملح وCookie وعمر وإلغاء.",
          en: "Design password storage and sessions for a web app: function, salt, cookie, lifetime, revocation.",
        },
        requirements: {
          ar: [
            "Argon2id وHttpOnly وSecure وSameSite.",
          ],
          en: [
            "Argon2id, HttpOnly, Secure, SameSite.",
          ],
        },
        hint: {
          ar: "ماذا يحدث عند تسريب قاعدة البيانات؟",
          en: "What happens on a database leak?",
        },
      },
    ],
    takeawaysAr: [
      "كلمات المرور Argon2id بملح، لا نص ولا بصمة سريعة.",
      "حمولة JWT علنية والتوقيع ضد العبث فقط.",
      "ثبّت خوارزمية التحقق وافحص الانتهاء دائمًا.",
      "جلسات Cookie محمية خيار ممتاز غالبًا.",
    ],
    takeawaysEn: [
      "Passwords: Argon2id with salt, never text or fast hash.",
      "JWT payload is public; signature stops tampering only.",
      "Fix the verification algorithm and always check expiry.",
      "Protected cookie sessions are often an excellent choice.",
    ],
    glossary: [
      {
        term: "Argon2id",
        termAr: "أرغون2",
        definition: {
          ar: "دالة كلمات مرور بطيئة مستهلكة للذاكرة، المفضلة حديثًا.",
          en: "Slow memory-hard password function, the modern favorite.",
        },
      },
      {
        term: "JWT",
        termAr: "رمز ويب JSON",
        definition: {
          ar: "رمز ثلاثي القطع: ترويسة وحمولة وتوقيع.",
          en: "Three-part token: header, payload, signature.",
        },
      },
      {
        term: "Claims",
        termAr: "الادعاءات",
        definition: {
          ar: "بيانات الحمولة كالمستخدم والانتهاء والجمهور.",
          en: "Payload data like user, expiry, and audience.",
        },
      },
      {
        term: "HttpOnly Cookie",
        termAr: "ملف تعريف ارتباط محمي",
        definition: {
          ar: "Cookie لا تقرأه JavaScript فيقل خطر سرقته بـXSS.",
          en: "A cookie JavaScript cannot read, reducing XSS theft risk.",
        },
      },
    ],
    code: "import hashlib, secrets, hmac\n# تخزين تعليمي بـscrypt وملح عشوائي فريد\nsalt = secrets.token_bytes(16)\nstored = hashlib.scrypt(b'user password', salt=salt, n=16384, r=8, p=1)\nprint(len(salt), len(stored))",
    quiz: [
      {
        questionAr: "تخزين كلمات المرور الصحيح:",
        questionEn: "Correct password storage:",
        optionsAr: [
          "SHA-256 سريعة",
          "Argon2id بملح عشوائي فريد",
          "تشفير AES قابل للفك",
          "Base64",
        ],
        optionsEn: [
          "Fast SHA-256",
          "Argon2id with unique random salt",
          "Reversible AES encryption",
          "Base64",
        ],
        answer: 1,
        explanationAr: "بطء وذاكرة وملح ضد التخمين والجداول.",
        explanationEn: "Slowness, memory, and salt against guessing and tables.",
      },
      {
        questionAr: "حمولة JWT:",
        questionEn: "A JWT payload is:",
        optionsAr: [
          "مشفرة سرية",
          "مخفية بالمفتاح",
          "مقروءة لأي شخص، التوقيع ضد العبث فقط",
          "مضغوطة لا تُقرأ",
        ],
        optionsEn: [
          "Secretly encrypted",
          "Hidden by the key",
          "Readable by anyone; signature stops tampering only",
          "Compressed unreadable",
        ],
        answer: 2,
        explanationAr: "Base64url ترميز لا تشفير.",
        explanationEn: "Base64url is encoding, not encryption.",
      },
      {
        questionAr: "alg=none في JWT يعني:",
        questionEn: "alg=none in a JWT means:",
        optionsAr: [
          "أقوى توقيع",
          "تشفير كامل",
          "انتهاء فوري",
          "بلا توقيع ويجب رفضه دائمًا",
        ],
        optionsEn: [
          "Strongest signature",
          "Full encryption",
          "Instant expiry",
          "Unsigned and must always be rejected",
        ],
        answer: 3,
        explanationAr: "قبولها يلغي المصادقة كلها.",
        explanationEn: "Accepting it removes all authentication.",
      },
      {
        questionAr: "Cookie جلسة آمن يجمع:",
        questionEn: "A secure session cookie combines:",
        optionsAr: [
          "HttpOnly وSecure وSameSite وعشوائية عالية",
          "اسمًا قصيرًا فقط",
          "عمرًا أبديًا",
          "قيمة متسلسلة",
        ],
        optionsEn: [
          "HttpOnly, Secure, SameSite, high randomness",
          "Only a short name",
          "Eternal lifetime",
          "Sequential value",
        ],
        answer: 0,
        explanationAr: "حماية من XSS والشبكة وCSRF والتخمين.",
        explanationEn: "Protection from XSS, network, CSRF, and guessing.",
      },
    ],
  },
  {
    slug: "e2e-messaging-signal-double-ratchet",
    titleAr: "التشفير من الطرف إلى الطرف (E2EE) وبروتوكول Signal والسقاطة المزدوجة",
    titleEn: "End-to-end encryption, the Signal protocol, and the double ratchet",
    summaryAr: "محادثة لا يقرأها حتى الخادم: مفاتيح هوية وحزم مفاتيح مسبقة، وسقاطة مزدوجة (Double Ratchet) تجدد المفاتيح كل رسالة، والتحقق من أرقام الأمان.",
    summaryEn: "A chat even the server cannot read: identity keys and prekey bundles, the double ratchet renewing keys every message, and safety-number verification.",
    duration: "65 دقيقة",
    source: "https://signal.org/docs/specifications/doubleratchet/",
    prerequisitesAr: [
      "تبادل المفاتيح وAEAD والتوقيعات.",
    ],
    prerequisitesEn: [
      "Key exchange, AEAD, and signatures.",
    ],
    objectivesAr: [
      "تعريف E2EE وحدودها: محتوى محمي وبيانات وصفية مكشوفة جزئيًا.",
      "شرح بدء جلسة Signal بحزم مفاتيح مسبقة (Prekeys).",
      "شرح السقاطة المزدوجة وتجدد مفاتيح كل رسالة.",
      "التحقق من أرقام الأمان (Safety Numbers) ضد الانتحال.",
      "التمييز بين تشفير نقل وتشفير طرف إلى طرف.",
    ],
    objectivesEn: [
      "Define E2EE and its limits: protected content, partially exposed metadata.",
      "Explain Signal session setup with prekey bundles.",
      "Explain the double ratchet and per-message key renewal.",
      "Verify safety numbers against impersonation.",
      "Distinguish transport encryption from end-to-end.",
    ],
    explanationAr: [
      "التشفير من الطرف إلى الطرف (End-to-End Encryption) يعني أن الرسالة تُشفّر على جهاز المرسل ولا تُفك إلا على جهاز المستقبل؛ الخادم ينقل مشفرًا لا يستطيع قراءته. يختلف عن تشفير النقل TLS حيث يفك الخادم ويقرأ ثم يعيد التشفير.",
      "بدء جلسة Signal دون اتصال الطرف الآخر: كل مستخدم ينشر حزمة مفاتيح مسبقة (Prekey Bundle) موقعة بمفتاح هويته، فيشتق المرسل سرًا مشتركًا من عدة تبادلات X25519 مجمعة (X3DH) ويبدأ المحادثة فورًا حتى لو كان المستقبل نائمًا.",
      "السقاطة المزدوجة (Double Ratchet) تجدد مفاتيح الرسائل باستمرار: سقاطة تبادل مفاتيح مع كل رد، وسقاطة بصمات داخل كل اتجاه، فكل رسالة بمفتاحها الخاص يُحذف بعدها. تسريب مفتاح رسالة لا يكشف ما قبلها ولا ما بعدها عمليًا، وهو أمان أمامي وخلفي معًا.",
      "حدود E2EE: البيانات الوصفية (من ومتى وحجم) قد تبقى عند الخادم، وجهاز مخترق يقرأ كل شيء، ونسخ احتياطية غير مشفرة تفرغ الحماية. وأرقام الأمان (Safety Numbers) بصمة مفاتيح هوية الطرفين تتحققان منها بقناة خارجية ضد انتحال الخادم لمفتاح.",
    ],
    explanationEn: [
      "End-to-end encryption means a message is encrypted on the sender's device and decrypted only on the recipient's; the server relays ciphertext it cannot read. It differs from TLS transport encryption, where the server decrypts, reads, and re-encrypts.",
      "Starting a Signal session while the other side is offline: each user publishes a prekey bundle signed by their identity key; the sender derives a shared secret from several combined X25519 exchanges (X3DH) and starts instantly even if the recipient is asleep.",
      "The double ratchet continually renews message keys: a key-exchange ratchet with each reply and a hash ratchet within each direction, so every message has its own key deleted afterward. Leaking one message key reveals neither past nor future practically—forward and post-compromise security together.",
      "E2EE limits: metadata (who, when, size) may remain at the server, a compromised device reads everything, and unencrypted backups empty the protection. Safety numbers fingerprint both identity keys, verified out-of-band against server key impersonation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جرّب هذا المثال الصغير أولًا قبل أي نظرية، وغيّر قيمة واحدة ثم لاحظ الفرق. الشرح سطرًا سطرًا:",
            "(1) نستورد X25519 لتبادل المفاتيح.",
            "(2) نستورد HKDF لاشتقاق مفاتيح الرسائل.",
            "(3) نستورد دوال البصمة SHA-256.",
            "(4) مفتاح مؤقت للطرف الأول.",
            "(5) مفتاح مؤقت للطرف الثاني.",
            "(6) سر مشترك يُشتق دون إرساله، كما في قلب Signal.",
            "(7) HKDF يحوّله لمفتاح رسالة بسياق واضح.",
            "(8) نطبع طولي السر والمفتاح: 32 بايتًا لكل.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import X25519 for key exchange.",
            "(2) Import HKDF for deriving message keys.",
            "(3) Import SHA-256 hash functions.",
            "(4) Ephemeral key for the first party.",
            "(5) Ephemeral key for the second party.",
            "(6) Shared secret derived without sending, as in Signal's heart.",
            "(7) HKDF turns it into a message key with a clear context.",
            "(8) Print shared and key lengths: 32 bytes each.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey\nfrom cryptography.hazmat.primitives.kdf.hkdf import HKDF\nfrom cryptography.hazmat.primitives import hashes\na = X25519PrivateKey.generate()\nb = X25519PrivateKey.generate()\nshared = a.exchange(b.public_key())\nkey = HKDF(hashes.SHA256(), 32, None, b'message-key').derive(shared)\nprint(len(shared), len(key))",
          explanation: {
            ar: "نواة مبسطة: Signal الحقيقي يضيف حزم مفاتيح مسبقة وسقاطة مزدوجة وتوقيعات هوية.",
            en: "A simplified core: real Signal adds prekey bundles, double ratchet, and identity signatures.",
          },
          expectedOutput: "32 32",
        },
      },
      {
        title: {
          ar: "سقاطة مزدوجة بلغة بسيطة",
          en: "The double ratchet in plain words",
        },
        paragraphs: {
          ar: [
            "تخيل دفتر مفاتيح تُنتزع صفحته بعد كل رسالة وتُحرق: مفتاح رسالة اليوم لا يفتح رسالة الأمس ولا الغد. ومع كل رد من الطرف الآخر يتبادل الطرفان مفاتيح جديدة فيتجدد الدفتر كله، فيتعافى الأمان حتى بعد تسريب مؤقت.",
            "لهذا لا يكفي مفتاح محادثة ثابت واحد لسنوات؛ التجدد المستمر هو جوهر المراسلة الحديثة الآمنة.",
          ],
          en: [
            "Imagine a key notebook whose page is torn out and burned after each message: today's key opens neither yesterday's nor tomorrow's message. With each reply, both sides exchange fresh keys renewing the whole notebook, so security heals even after a temporary leak.",
            "Hence one static chat key for years is not enough; continual renewal is the heart of modern secure messaging.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hashlib\nkey = b'session-key'\nfor i in range(3):\n    key = hashlib.sha256(key + b'ratchet').digest()\n    print(i, key.hex()[:12])",
          explanation: {
            ar: "سقاطة بصمات تعليمية: كل خطوة مفتاح جديد لا يعود للخلف.",
            en: "Teaching hash ratchet: each step a new key, never going back.",
          },
          expectedOutput: "0 <12 hex>\n1 <12 hex>\n2 <12 hex>",
        },
      },
      {
        title: {
          ar: "تحقق أرقام الأمان",
          en: "Verifying safety numbers",
        },
        paragraphs: {
          ar: [
            "عند تغيّر رقم أمان محادثة حساسة توقف وتحقق بقناة خارجية: مكالمة صوتية تعرف صوتها أو لقاء. التغيّر قد يعني هاتفًا جديدًا بريئًا أو انتحال مفتاح خبيثًا، والتحقق وحده يفرّق.",
            "تجاهل تحذيرات تغيّر المفاتيح يفرغ E2EE من مصادقة الهوية ويبقي سرية ضد متنصت فقط.",
          ],
          en: [
            "When a sensitive chat's safety number changes, stop and verify out-of-band: a voice call you recognize or in person. Change may mean an innocent new phone or malicious key impersonation; only verification distinguishes.",
            "Ignoring key-change warnings empties E2EE of identity authentication, leaving only secrecy against listeners.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تشفير نقل أم طرف إلى طرف؟",
          en: "Transport or end-to-end?",
        },
        headers: {
          ar: [
            "الخاصية",
            "TLS نقل",
            "E2EE Signal",
          ],
          en: [
            "Property",
            "TLS transport",
            "Signal E2EE",
          ],
        },
        rows: [
          {
            cellsAr: [
              "الخادم يقرأ المحتوى؟",
              "نعم بعد الفك عنده",
              "لا، مشفر فقط",
            ],
            cellsEn: [
              "Server reads content?",
              "Yes, after decrypting there",
              "No, ciphertext only",
            ],
          },
          {
            cellsAr: [
              "تسريب خادم يكشف",
              "محتوى مخزن وقنوات",
              "مشفر وبيانات وصفية",
            ],
            cellsEn: [
              "Server leak exposes",
              "Stored content and channels",
              "Ciphertext and metadata",
            ],
          },
          {
            cellsAr: [
              "مفاتيح الرسائل",
              "جلسة TLS واحدة",
              "متجددة كل رسالة",
            ],
            cellsEn: [
              "Message keys",
              "One TLS session",
              "Renewed per message",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار E2EE حماية كاملة لكل شيء",
          en: "Mistake: treating E2EE as total protection",
        },
        body: {
          ar: "بيانات وصفية وجهاز مخترق ونسخ احتياطية مكشوفة تبقى مخاطر.",
          en: "Metadata, compromised devices, and exposed backups remain risks.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تجاهل تغيّر رقم الأمان",
          en: "Mistake: ignoring safety-number changes",
        },
        body: {
          ar: "قد يكون انتحال مفتاح؛ تحقق بقناة خارجية قبل متابعة الحساس.",
          en: "It may be key impersonation; verify out-of-band before continuing sensitive chat.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح محادثة ثابت لسنوات",
          en: "Mistake: one static chat key for years",
        },
        body: {
          ar: "تسريب واحد يكشف التاريخ كله؛ تجدد سقاطي كل رسالة.",
          en: "One leak exposes all history; ratchet renewal per message.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن نموذجين",
          en: "Exercise: compare two models",
        },
        prompt: {
          ar: "قارن بريدًا بـTLS فقط ومحادثة Signal E2EE من حيث قراءة الخادم وتسريبه والبيانات الوصفية.",
          en: "Compare TLS-only email and Signal E2EE chat on server reading, server leak, and metadata.",
        },
        requirements: {
          ar: [
            "جدول من ثلاثة صفوف.",
          ],
          en: [
            "A three-row table.",
          ],
        },
        hint: {
          ar: "من يملك مفاتيح الفك في كل نموذج؟",
          en: "Who holds decryption keys in each model?",
        },
      },
      {
        title: {
          ar: "تمرين: تحقق أمان",
          en: "Exercise: safety verification",
        },
        prompt: {
          ar: "اكتب خطوات التحقق من رقم أمان محادثة حساسة بعد تغيّره.",
          en: "Write steps to verify a sensitive chat's safety number after it changes.",
        },
        requirements: {
          ar: [
            "قناة خارجية موثوقة وتوقف عن الحساس قبلها.",
          ],
          en: [
            "Trusted out-of-band channel; pause sensitive content before it.",
          ],
        },
        hint: {
          ar: "صوت تعرفه أو لقاء مباشر.",
          en: "A recognized voice or in-person meeting.",
        },
      },
    ],
    takeawaysAr: [
      "E2EE: الخادم ينقل مشفرًا لا يقرأه.",
      "حزم مفاتيح مسبقة تبدأ جلسات دون اتصال الطرف.",
      "سقاطة مزدوجة: مفتاح جديد كل رسالة.",
      "أرقام الأمان تثبت الهوية بقناة خارجية.",
    ],
    takeawaysEn: [
      "E2EE: the server relays ciphertext it cannot read.",
      "Prekey bundles start sessions while the peer is offline.",
      "Double ratchet: a fresh key every message.",
      "Safety numbers prove identity out-of-band.",
    ],
    glossary: [
      {
        term: "E2EE",
        termAr: "التشفير من الطرف إلى الطرف",
        definition: {
          ar: "تشفير على جهاز المرسل وفك على جهاز المستقبل فقط.",
          en: "Encryption on sender's device, decryption only on recipient's.",
        },
      },
      {
        term: "Prekey Bundle",
        termAr: "حزمة المفاتيح المسبقة",
        definition: {
          ar: "مفاتيح عامة موقعة منشورة لبدء جلسة دون اتصال.",
          en: "Signed published public keys to start a session offline.",
        },
      },
      {
        term: "Double Ratchet",
        termAr: "السقاطة المزدوجة",
        definition: {
          ar: "تجدد مفاتيح الرسائل بتبادل وبصمات مستمرين.",
          en: "Continual message-key renewal via exchange and hashing.",
        },
      },
      {
        term: "Safety Number",
        termAr: "رقم الأمان",
        definition: {
          ar: "بصمة مفاتيح هوية الطرفين للتحقق الخارجي.",
          en: "Fingerprint of both identity keys for out-of-band verification.",
        },
      },
    ],
    code: "# نواة E2EE تعليمية: تبادل ثم اشتقاق ثم AEAD لكل رسالة\n# X25519 ephemeral -> HKDF(context) -> AES-GCM message key\n# Signal الحقيقي: X3DH + Double Ratchet + مفاتيح هوية موقعة",
    quiz: [
      {
        questionAr: "E2EE يعني أن الخادم:",
        questionEn: "E2EE means the server:",
        optionsAr: [
          "يقرأ ثم يعيد التشفير",
          "يحتفظ بالمفاتيح الخاصة",
          "ينقل مشفرًا لا يستطيع قراءته",
          "يرى المحتوى والبيانات الوصفية",
        ],
        optionsEn: [
          "Reads then re-encrypts",
          "Holds private keys",
          "Relays ciphertext it cannot read",
          "Sees content and metadata",
        ],
        answer: 2,
        explanationAr: "الفك على جهاز المستقبل فقط.",
        explanationEn: "Decryption only on the recipient's device.",
      },
      {
        questionAr: "السقاطة المزدوجة تحقق:",
        questionEn: "The double ratchet achieves:",
        optionsAr: [
          "تشفيرًا أسرع فقط",
          "مفاتيح أطول",
          "إخفاء بيانات وصفية كاملًا",
          "مفتاحًا جديدًا كل رسالة وأمانًا أماميًا وخلفيًا",
        ],
        optionsEn: [
          "Only faster encryption",
          "Longer keys",
          "Complete metadata hiding",
          "Fresh key per message, forward and post-compromise security",
        ],
        answer: 3,
        explanationAr: "تجدد مستمر يحد أثر أي تسريب.",
        explanationEn: "Continual renewal limits any leak's impact.",
      },
      {
        questionAr: "حزمة المفاتيح المسبقة تتيح:",
        questionEn: "Prekey bundles allow:",
        optionsAr: [
          "بدء جلسة آمنة والمستقبل غير متصل",
          "قراءة الخادم للرسائل",
          "إلغاء التوقيعات",
          "مفتاحًا ثابتًا للأبد",
        ],
        optionsEn: [
          "Starting a secure session while recipient is offline",
          "Server reading messages",
          "Removing signatures",
          "A forever-static key",
        ],
        answer: 0,
        explanationAr: "مفاتيح عامة موقعة منشورة مسبقًا.",
        explanationEn: "Signed public keys published in advance.",
      },
      {
        questionAr: "تغيّر رقم الأمان يستدعي:",
        questionEn: "A safety-number change calls for:",
        optionsAr: [
          "تجاهلًا دائمًا",
          "تحققًا بقناة خارجية قبل الحساس",
          "حذف المحادثة فورًا دائمًا",
          "إرسال كلمة المرور",
        ],
        optionsEn: [
          "Always ignoring",
          "Out-of-band verification before sensitive content",
          "Always deleting the chat instantly",
          "Sending your password",
        ],
        answer: 1,
        explanationAr: "قد يكون هاتفًا جديدًا أو انتحالًا؛ التحقق يفرّق.",
        explanationEn: "New phone or impersonation; verification distinguishes.",
      },
    ],
  },
  {
    slug: "storage-encryption-key-management",
    titleAr: "تشفير التخزين وإدارة المفاتيح (Key Management): KMS وHSM والتدوير",
    titleEn: "Storage encryption and key management: KMS, HSM, and rotation",
    summaryAr: "بيانات ساكنة مشفرة بمفاتيح مدارة باحتراف: تشفير قرص وملفات وقواعد، مغلف مفاتيح (Envelope Encryption)، وKMS وHSM وتدوير وإلغاء ونسخ احتياطية.",
    summaryEn: "Data at rest encrypted with professionally managed keys: disk, file, and database encryption, envelope encryption, KMS and HSM, rotation, revocation, and backups.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final",
    prerequisitesAr: [
      "AEAD واشتقاق المفاتيح.",
    ],
    prerequisitesEn: [
      "AEAD and key derivation.",
    ],
    objectivesAr: [
      "التمييز بين تشفير قرص كامل وملفات وقاعدة بيانات.",
      "شرح تشفير المغلف: مفتاح بيانات ومفتاح رئيسي.",
      "وصف دور KMS وHSM في حماية المفاتيح الرئيسية.",
      "تصميم تدوير مفاتيح وإلغاء ونسخ احتياطية آمنة.",
      "تجنب مفاتيح في الشيفرة أو بجانب البيانات المشفرة.",
    ],
    objectivesEn: [
      "Distinguish full-disk, file, and database encryption.",
      "Explain envelope encryption: data key and master key.",
      "Describe KMS and HSM roles protecting master keys.",
      "Design key rotation, revocation, and safe backups.",
      "Avoid keys in code or beside encrypted data.",
    ],
    explanationAr: [
      "تشفير التخزين (Encryption at Rest) يحمي البيانات الساكنة من سرقة قرص أو تسريب نسخة احتياطية: تشفير قرص كامل (LUKS وBitLocker وFileVault) يحمي جهازًا مطفأ، وتشفير ملفات أو قاعدة بيانات يحمي بيانات محددة حتى أثناء التشغيل بحدود صلاحيات.",
      "تشفير المغلف (Envelope Encryption) نمط الإنتاج: مفتاح بيانات (Data Key) عشوائي يشفّر البيانات بـAEAD، ومفتاح رئيسي (Master Key) في KMS يشفّر مفتاح البيانات وحده. تدوير الرئيسي يعيد تغليف مفاتيح البيانات دون إعادة تشفير البيانات كلها.",
      "خدمة إدارة المفاتيح (KMS) تولّد المفاتيح الرئيسية وتستخدمها داخل حدود آمنة بسجلات تدقيق وصلاحيات، ووحدة أمن العتاد (HSM) عتاد مقاوم للعبث يحفظ المفاتيح ويجري العمليات داخله فلا يغادر المفتاح أبدًا. السحابة تقدم KMS مدارة، والبنوك تستخدم HSM.",
      "دورة حياة المفتاح: توليد عشوائي قوي، توزيع آمن، استخدام بصلاحيات دنيا، تدوير (Rotation) دوري أو عند شك، إلغاء عند تسريب، وحذف آمن ونسخ احتياطية للمفاتيح نفسها محمية ومقسمة. فقدان المفتاح يعني فقدان البيانات المشفرة نهائيًا، فالنسخ الاحتياطي للمفاتيح جزء من التصميم لا رفاهية.",
    ],
    explanationEn: [
      "Encryption at rest protects stored data from disk theft or backup leaks: full-disk encryption (LUKS, BitLocker, FileVault) protects a powered-off device; file or database encryption protects specific data even while running, within permission limits.",
      "Envelope encryption is the production pattern: a random data key encrypts data with AEAD, and a master key in a KMS encrypts only the data key. Rotating the master re-wraps data keys without re-encrypting all data.",
      "A key management service (KMS) generates master keys and uses them inside secure boundaries with audit logs and permissions; a hardware security module (HSM) is tamper-resistant hardware holding keys and operating internally so keys never leave. Clouds offer managed KMS; banks use HSMs.",
      "Key lifecycle: strong random generation, secure distribution, least-privilege use, periodic or suspicion-driven rotation, revocation on leak, secure deletion, and protected split backups of the keys themselves. Losing a key means losing encrypted data forever, so key backup is part of the design, not a luxury.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جرّب هذا المثال الصغير أولًا قبل أي نظرية، وغيّر قيمة واحدة ثم لاحظ الفرق. الشرح سطرًا سطرًا:",
            "(1) نستورد AESGCM لتشفير البيانات موثّقًا.",
            "(2) نستورد os لعشوائية نظام التشغيل.",
            "(3) مفتاح بيانات عشوائي 256 بت لهذا الملف.",
            "(4) Nonce فريد 12 بايتًا.",
            "(5) نشفّر محتوى الملف مع معرّفه AAD فيخرج مشفر ورمز.",
            "(6) نطبع طول مفتاح البيانات والمشفر؛ المفتاح نفسه سيُغلّف بمفتاح رئيسي في KMS.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import AESGCM for authenticated data encryption.",
            "(2) Import os for OS randomness.",
            "(3) A random 256-bit data key for this file.",
            "(4) A unique 12-byte nonce.",
            "(5) Encrypt file content with its ID as AAD; ciphertext plus tag emerge.",
            "(6) Print data-key and ciphertext lengths; the key itself will be wrapped by a KMS master key.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.ciphers.aead import AESGCM\nimport os\ndata_key = AESGCM.generate_key(256)\nnonce = os.urandom(12)\nct = AESGCM(data_key).encrypt(nonce, b'secret file', b'file-42')\nprint(len(data_key), len(ct))",
          explanation: {
            ar: "المشفر يُخزن علنًا مع Nonce ومفتاح بيانات مغلّف؛ الرئيسي لا يغادر KMS.",
            en: "Ciphertext stores publicly with nonce and wrapped data key; the master never leaves the KMS.",
          },
          expectedOutput: "32 27",
        },
      },
      {
        title: {
          ar: "تدوير المفاتيح دون توقف",
          en: "Rotating keys without downtime",
        },
        paragraphs: {
          ar: [
            "عند تدوير مفتاح رئيسي: مفتاح جديد يغلّف مفاتيح بيانات جديدة، والقديم يبقى للفك فقط حتى تُعاد تغليف القديمة تدريجيًا، ثم يُتقاعد ويُحذف بعد التأكد. معرّف مفتاح (Key ID) مع كل مشفر يخبر الفك أي نسخة يستخدم.",
            "تدوير مجدول دوريًا وعند مغادرة موظف أو شك تسريب، مع سجل تدقيق لكل استخدام مفتاح.",
          ],
          en: [
            "Rotating a master key: the new key wraps new data keys; the old stays decrypt-only until old ones are gradually re-wrapped, then it retires and is deleted after verification. A key ID with each ciphertext tells decryption which version to use.",
            "Scheduled rotation periodically, on staff departure, or suspected leak, with an audit log of every key use.",
          ],
        },
        code: {
          language: "python",
          snippet: "# حزمة تخزين قياسية لكل سر مشفر\n# {version, key_id, wrapped_data_key, nonce, ciphertext+tag, aad_context}\nprint('envelope package')",
          explanation: {
            ar: "صيغة مغلف موثقة من اليوم الأول تسهّل التدوير والترقية.",
            en: "A documented envelope format from day one eases rotation and upgrades.",
          },
          expectedOutput: "envelope package",
        },
      },
      {
        title: {
          ar: "أين لا تعيش المفاتيح أبدًا؟",
          en: "Where keys must never live",
        },
        paragraphs: {
          ar: [
            "لا في شيفرة أو Git، ولا بجانب البيانات المشفرة في نفس قاعدة البيانات بلا حماية، ولا في سجلات أو رسائل خطأ، ولا عند موظف واحد بلا نسخ احتياطي مقسم. كل موقع من هذه حوّل تشفيرًا قويًا إلى زينة.",
            "أسرار التطبيقات في مدير أسرار بصلاحيات دنيا وتدقيق، والمفاتيح الرئيسية في KMS أو HSM.",
          ],
          en: [
            "Not in code or Git, not beside encrypted data in the same database unprotected, not in logs or error messages, not with one employee without split backup. Each has turned strong encryption into decoration.",
            "Application secrets in a secret manager with least privilege and auditing; master keys in KMS or HSM.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "طبقة تشفير تخزين لأي خطر؟",
          en: "Which storage layer for which risk?",
        },
        headers: {
          ar: [
            "الطبقة",
            "تحمي من",
            "لا تحمي من",
          ],
          en: [
            "Layer",
            "Protects from",
            "Does not protect from",
          ],
        },
        rows: [
          {
            cellsAr: [
              "قرص كامل",
              "سرقة جهاز مطفأ",
              "جهاز يعمل مخترق",
            ],
            cellsEn: [
              "Full disk",
              "Stolen powered-off device",
              "Compromised running device",
            ],
          },
          {
            cellsAr: [
              "قاعدة بيانات/ملفات",
              "تسريب نسخة احتياطية",
              "تطبيق مخترق بصلاحيات",
            ],
            cellsEn: [
              "Database/files",
              "Backup leak",
              "Hacked app with permissions",
            ],
          },
          {
            cellsAr: [
              "مغلف + KMS",
              "تسريب بيانات دون مفاتيح",
              "صلاحيات KMS مسروقة",
            ],
            cellsEn: [
              "Envelope + KMS",
              "Data leak without keys",
              "Stolen KMS permissions",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح في الشيفرة أو Git",
          en: "Mistake: key in code or Git",
        },
        body: {
          ar: "ما دخل Git مسرب للأبد؛ مدير أسرار وKMS وتدوير فوري عند التسريب.",
          en: "Whatever entered Git is leaked forever; secret manager, KMS, instant rotation on leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير بلا نسخ احتياطي للمفاتيح",
          en: "Mistake: encryption without key backup",
        },
        body: {
          ar: "فقدان المفتاح فقدان البيانات نهائيًا؛ نسخ محمية مقسمة ومختبرة.",
          en: "Losing the key loses data forever; protected split tested backups.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح واحد أبدي بلا تدوير",
          en: "Mistake: one eternal key without rotation",
        },
        body: {
          ar: "تسريب صامت يكشف كل التاريخ؛ تدوير ومعرّفات مفاتيح وسجل تدقيق.",
          en: "A silent leak exposes all history; rotation, key IDs, audit log.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مغلف أسرار",
          en: "Exercise: design a secret envelope",
        },
        prompt: {
          ar: "صمم تخزين أسرار تطبيق بمغلف: مفتاح بيانات ورئيسي KMS وحقول الحزمة وتدوير.",
          en: "Design app-secret storage with envelope: data key, KMS master, package fields, rotation.",
        },
        requirements: {
          ar: [
            "معرّف مفتاح وAAD بسياق السر.",
          ],
          en: [
            "Key ID and AAD with secret context.",
          ],
        },
        hint: {
          ar: "ماذا يحدث عند تدوير الرئيسي؟",
          en: "What happens when the master rotates?",
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق مواقع مفاتيح",
          en: "Exercise: audit key locations",
        },
        prompt: {
          ar: "ابحث في مشروع تعليمي عن مفاتيح في شيفرة أو ملفات إعداد واكتب خطة نقل لمدير أسرار.",
          en: "Search a teaching project for keys in code or config and write a migration plan to a secret manager.",
        },
        requirements: {
          ar: [
            "لا تنسخ أي سر حقيقي في تقريرك.",
          ],
          en: [
            "Copy no real secret into your report.",
          ],
        },
        hint: {
          ar: "ابحث عن أنماط لا قيم حقيقية.",
          en: "Search patterns, not real values.",
        },
      },
    ],
    takeawaysAr: [
      "مغلف: مفتاح بيانات للبيانات ورئيسي KMS للمفتاح.",
      "المفاتيح الرئيسية في KMS أو HSM بسجل تدقيق.",
      "تدوير وإلغاء ونسخ احتياطي للمفاتيح جزء التصميم.",
      "لا مفاتيح في شيفرة أو Git أو سجلات أبدًا.",
    ],
    takeawaysEn: [
      "Envelope: data key for data, KMS master for the key.",
      "Master keys in KMS or HSM with audit logs.",
      "Rotation, revocation, and key backup are part of design.",
      "Never keys in code, Git, or logs.",
    ],
    glossary: [
      {
        term: "Envelope Encryption",
        termAr: "تشفير المغلف",
        definition: {
          ar: "مفتاح بيانات يشفّر البيانات ورئيسي يشفّر مفتاح البيانات.",
          en: "Data key encrypts data; master encrypts the data key.",
        },
      },
      {
        term: "KMS",
        termAr: "خدمة إدارة المفاتيح",
        definition: {
          ar: "خدمة تولّد المفاتيح الرئيسية وتستخدمها بتدقيق وصلاحيات.",
          en: "A service generating and using master keys with auditing and permissions.",
        },
      },
      {
        term: "HSM",
        termAr: "وحدة أمن العتاد",
        definition: {
          ar: "عتاد مقاوم للعبث يحفظ المفاتيح ويعمل داخليًا.",
          en: "Tamper-resistant hardware holding keys and operating internally.",
        },
      },
      {
        term: "Key Rotation",
        termAr: "تدوير المفاتيح",
        definition: {
          ar: "استبدال دوري للمفاتيح مع بقاء القديم للفك مؤقتًا.",
          en: "Periodic key replacement, old key decrypt-only temporarily.",
        },
      },
    ],
    code: "# نمط مغلف تعليمي: بيانات بمفتاح بيانات، ومفتاح بيانات مغلّف برئيسي KMS\n# package = {key_id, wrapped_data_key, nonce, ciphertext}\n# الرئيسي لا يغادر KMS/HSM أبدًا",
    quiz: [
      {
        questionAr: "تشفير المغلف يعني:",
        questionEn: "Envelope encryption means:",
        optionsAr: [
          "تشفير مزدوج بنفس المفتاح",
          "إخفاء المفتاح في البيانات",
          "ضغط قبل التشفير",
          "مفتاح بيانات للبيانات ورئيسي يشفّر مفتاح البيانات",
        ],
        optionsEn: [
          "Double encryption with one key",
          "Hiding key in data",
          "Compression before encryption",
          "Data key for data, master encrypts the data key",
        ],
        answer: 3,
        explanationAr: "تدوير الرئيسي يعيد التغليف دون إعادة تشفير البيانات.",
        explanationEn: "Master rotation re-wraps without re-encrypting data.",
      },
      {
        questionAr: "HSM يتميز بأن المفتاح:",
        questionEn: "An HSM is distinguished by the key:",
        optionsAr: [
          "لا يغادر العتاد والعمليات داخله",
          "يُطبع على ورق",
          "يُشارك بين الموظفين",
          "يُخزن في Git",
        ],
        optionsEn: [
          "Never leaves the hardware; operations inside",
          "Being printed on paper",
          "Being shared among staff",
          "Being stored in Git",
        ],
        answer: 0,
        explanationAr: "عتاد مقاوم للعبث بحدود أمنية صارمة.",
        explanationEn: "Tamper-resistant hardware with strict security boundaries.",
      },
      {
        questionAr: "فقدان مفتاح تشفير التخزين يعني:",
        questionEn: "Losing a storage encryption key means:",
        optionsAr: [
          "بطء فقط",
          "فقدان البيانات المشفرة نهائيًا بلا نسخ احتياطي",
          "إعادة توليد تلقائية",
          "فك بكلمة مرور ضعيفة",
        ],
        optionsEn: [
          "Only slowness",
          "Losing encrypted data forever without backup",
          "Automatic regeneration",
          "Decrypting with a weak password",
        ],
        answer: 1,
        explanationAr: "لذلك نسخ المفاتيح الاحتياطي جزء التصميم.",
        explanationEn: "Hence key backup is part of the design.",
      },
      {
        questionAr: "تشفير قرص كامل لا يحمي من:",
        questionEn: "Full-disk encryption does not protect from:",
        optionsAr: [
          "سرقة جهاز مطفأ",
          "قرص منزوع يُقرأ خارجيًا",
          "جهاز يعمل ومخترق بصلاحيات مستخدم",
          "نسخة قرص خام مسربة",
        ],
        optionsEn: [
          "Stolen powered-off device",
          "Removed disk read externally",
          "A running compromised device with user permissions",
          "Leaked raw disk image",
        ],
        answer: 2,
        explanationAr: "بعد فتح القفل البيانات مقروءة للنظام والمخترق.",
        explanationEn: "After unlock, data is readable to system and attacker.",
      },
    ],
  },
  {
    slug: "crypto-attacks-quantum-pqc",
    titleAr: "هجمات التشفير (Crypto Attacks) والكم (Quantum) وما بعد الكم (PQC)",
    titleEn: "Cryptographic attacks, quantum computing, and post-quantum cryptography",
    summaryAr: "كيف تُكسر الأنظمة فعلًا: قنوات جانبية وتوقيت وحشو، وحاسوب كمومي يهدد RSA وECC، ومعايير ما بعد الكم ML-KEM وML-DSA وخطة هجرة عملية.",
    summaryEn: "How systems actually break: side channels, timing, and padding; a quantum computer threatening RSA and ECC; post-quantum standards ML-KEM and ML-DSA and a practical migration plan.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/projects/post-quantum-cryptography",
    prerequisitesAr: [
      "كل الوحدات السابقة: خوارزميات ومفاتيح وتطبيقات.",
    ],
    prerequisitesEn: [
      "All previous units: algorithms, keys, applications.",
    ],
    objectivesAr: [
      "تصنيف هجمات: رياضية وتنفيذية وقنوات جانبية وبشرية.",
      "شرح هجمات التوقيت والحشو وكيف تمنعها AEAD والمقارنة الثابتة.",
      "شرح تهديد شور (Shor) لـRSA وECC وغروفر (Grover) للمتماثل.",
      "تعريف معايير PQC: ML-KEM وML-DSA وSLH-DSA.",
      "بناء خطة هجرة رشيقة التشفير (Crypto Agility).",
    ],
    objectivesEn: [
      "Classify attacks: mathematical, implementation, side-channel, human.",
      "Explain timing and padding attacks and how AEAD and constant-time comparison prevent them.",
      "Explain Shor's threat to RSA/ECC and Grover's to symmetric.",
      "Define PQC standards: ML-KEM, ML-DSA, SLH-DSA.",
      "Build a crypto-agility migration plan.",
    ],
    explanationAr: [
      "معظم كسر التشفير الواقعي ليس رياضيات بل تنفيذ واستخدام: مفاتيح مسربة، عشوائية ضعيفة، Nonce مكرر، تحقق معطّل، وقنوات جانبية (Side Channels) تتسرب منها الأسرار عبر التوقيت أو استهلاك الطاقة أو أصوات المعالج. الخوارزمية القوية في تنفيذ متسرب تنهار.",
      "هجوم التوقيت (Timing Attack) يقيس فروق زمن الرد لاستنتاج الأسرار حرفًا حرفًا، وعلاجه مقارنة ثابتة الزمن وتنفيذ لا يتفرع على الأسرار. وهجوم حشو (Padding Oracle) يستغل رسائل خطأ مختلفة لفك CBC بلا مفتاح، وعلاجه AEAD يتحقق قبل الفك ويرفض بصمت موحد.",
      "حاسوب كمومي كبير مستقر مستقبلًا يشغّل خوارزمية شور (Shor) فيحلل RSA ويكسر منحنيات ECC وX25519 وEd25519، بينما غروفر (Grover) يسرّع تخمين المتماثل تربيعيًا فقط فيكفي AES-256 بهامش مريح. الخطر اليومي: احصد الآن وفك لاحقًا (Harvest Now, Decrypt Later) لبيانات طويلة السرية.",
      "معايير ما بعد الكم (Post-Quantum Cryptography) من NIST: ML-KEM لتبادل/تغليف المفاتيح وML-DSA للتوقيعات وSLH-DSA توقيع احتياطي بالبصمات. الهجرة العملية هجينة: X25519 + ML-KEM معًا في TLS حديث، ورشاقة تشفير (Crypto Agility) تتيح تبديل الخوارزميات بصيغ موثقة ومعرّفات إصدار دون إعادة بناء النظام.",
    ],
    explanationEn: [
      "Most real cryptographic breaking is not mathematics but implementation and usage: leaked keys, weak randomness, repeated nonces, disabled verification, and side channels leaking secrets via timing, power consumption, or processor sounds. A strong algorithm in a leaky implementation collapses.",
      "A timing attack measures response-time differences to infer secrets character by character; cure is constant-time comparison and secret-independent execution. A padding oracle exploits distinct error messages to decrypt CBC without the key; cure is AEAD verifying before decryption with uniform rejection.",
      "A future large stable quantum computer running Shor's algorithm factors RSA and breaks ECC curves, X25519, and Ed25519, while Grover only quadratically speeds symmetric guessing, so AES-256 keeps a comfortable margin. Today's risk: harvest now, decrypt later, for long-lived secrets.",
      "NIST post-quantum standards: ML-KEM for key encapsulation, ML-DSA for signatures, SLH-DSA as hash-based backup signatures. Practical migration is hybrid: X25519 + ML-KEM together in modern TLS, plus crypto agility allowing algorithm swaps via documented formats and version IDs without rebuilding the system.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جرّب هذا المثال الصغير أولًا قبل أي نظرية، وغيّر قيمة واحدة ثم لاحظ الفرق. الشرح سطرًا سطرًا:",
            "(1) نستورد hmac لمقارنة ثابتة الزمن.",
            "(2) رمز مخزن تعليمي نقارن به.",
            "(3) تخمينان: صحيح وخاطئ جزئيًا.",
            "(4) compare_digest تقارن بزمن ثابت فلا يتسرب التطابق الجزئي.",
            "(5) نطبع True للصحيح وFalse للخاطئ.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import hmac for constant-time comparison.",
            "(2) A teaching stored token to compare against.",
            "(3) Two guesses: correct and partially wrong.",
            "(4) compare_digest compares in constant time so partial matches do not leak.",
            "(5) Print True for correct, False for wrong.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hmac\nstored = 'a1b2c3'\nfor guess in ['a1b2c3', 'a1xxxx']:\n    print(hmac.compare_digest(stored, guess))",
          explanation: {
            ar: "مقارنة == العادية تتوقف عند أول اختلاف فيتسرب موضعه من التوقيت.",
            en: "Ordinary == stops at the first mismatch, leaking its position through timing.",
          },
          expectedOutput: "True\nFalse",
        },
      },
      {
        title: {
          ar: "احصد الآن وفك لاحقًا",
          en: "Harvest now, decrypt later",
        },
        paragraphs: {
          ar: [
            "مهاجم يسجل اليوم حركة مشفرة بـRSA أو X25519 لبيانات سرية لعقود، منتظرًا حاسوبًا كموميًا يفكها مستقبلًا. لذلك بيانات طويلة العمر تهاجر لتبادل هجين ما بعد كمومي الآن، بينما جلسات قصيرة العمر أقل إلحاحًا.",
            "صنّف بياناتك بعمر سريتها أولًا، ثم رتّب الهجرة بالأطول عمرًا والأعلى حساسية.",
          ],
          en: [
            "An attacker records today's RSA- or X25519-encrypted traffic of decade-secret data, awaiting a future quantum computer to decrypt it. Long-lived data therefore migrates to hybrid post-quantum exchange now, while short-lived sessions are less urgent.",
            "Classify data by secrecy lifetime first, then order migration by longest-lived and most sensitive.",
          ],
        },
        code: {
          language: "python",
          snippet: "# جرد تشفير عملي قبل أي هجرة\n# أين RSA/ECC؟ أين AES؟ أعمار سرية البيانات؟ صيغ وإصدارات؟\nprint('crypto inventory first')",
          explanation: {
            ar: "جرد الخوارزميات والمفاتيح والصيغ أول خطوة هجرة حقيقية.",
            en: "Inventorying algorithms, keys, and formats is migration's first real step.",
          },
          expectedOutput: "crypto inventory first",
        },
      },
      {
        title: {
          ar: "رشاقة التشفير في التصميم",
          en: "Crypto agility by design",
        },
        paragraphs: {
          ar: [
            "صيغ مشفرة موثقة بإصدار ومعرّف خوارزمية ومفتاح، ومكتبات معروفة قابلة للتبديل، واختبارات توافق، وخطة إهمال خوارزمية ضعفت. من صمم هكذا يبدّل MD5 أو RSA بسلاسة، ومن دفن خوارزمية في كل مكان يعيد بناء نظامه عند كل كسر.",
            "التشفير قرار طويل العمر؛ صممه قابلًا للتغيير من اليوم الأول.",
          ],
          en: [
            "Documented ciphertext formats with version, algorithm, and key IDs; swappable known libraries; compatibility tests; and a deprecation plan for weakened algorithms. Designed this way, swapping MD5 or RSA is smooth; burying an algorithm everywhere means rebuilding at every break.",
            "Cryptography is a long-lived decision; design it changeable from day one.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تهديد كمومي لأي خوارزمية؟",
          en: "Quantum threat to which algorithm?",
        },
        headers: {
          ar: [
            "الخوارزمية",
            "التهديد",
            "الرد",
          ],
          en: [
            "Algorithm",
            "Threat",
            "Response",
          ],
        },
        rows: [
          {
            cellsAr: [
              "RSA وECC وX25519 وEd25519",
              "شور يكسرها",
              "هجرة ML-KEM وML-DSA",
            ],
            cellsEn: [
              "RSA, ECC, X25519, Ed25519",
              "Shor breaks them",
              "Migrate ML-KEM, ML-DSA",
            ],
          },
          {
            cellsAr: [
              "AES-128",
              "غروفر يضعفها",
              "AES-256 بهامش مريح",
            ],
            cellsEn: [
              "AES-128",
              "Grover weakens it",
              "AES-256 comfortable margin",
            ],
          },
          {
            cellsAr: [
              "SHA-256",
              "غروفر محدود الأثر",
              "تبقى معيارًا عمليًا",
            ],
            cellsEn: [
              "SHA-256",
              "Limited Grover effect",
              "Remains practical standard",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تنفيذ تشفير منزلي أو تفرع على أسرار",
          en: "Mistake: homemade crypto implementation or secret-dependent branching",
        },
        body: {
          ar: "قنوات جانبية وتوقيت تسرّب الأسرار؛ مكتبات معروفة مدققة فقط.",
          en: "Side channels and timing leak secrets; audited known libraries only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأجيل هجرة بيانات طويلة السرية",
          en: "Mistake: delaying migration of long-lived secrets",
        },
        body: {
          ar: "احصد الآن وفك لاحقًا يجعل التسجيل اليوم خطر الغد؛ هجين PQC الآن.",
          en: "Harvest-now-decrypt-later makes today's recording tomorrow's risk; hybrid PQC now.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خوارزمية مدفونة بلا إصدار صيغة",
          en: "Mistake: buried algorithm with no format version",
        },
        body: {
          ar: "أول كسر يعني إعادة بناء؛ رشاقة تشفير ومعرّفات من اليوم الأول.",
          en: "First break means rebuilding; crypto agility and IDs from day one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف هجمات",
          en: "Exercise: classify attacks",
        },
        prompt: {
          ar: "صنّف: Nonce مكرر، مقارنة == لرمز، مفتاح في Git، تحليل RSA 512، تصيّد كلمة مرور.",
          en: "Classify: repeated nonce, == token comparison, key in Git, factoring RSA-512, password phishing.",
        },
        requirements: {
          ar: [
            "رياضية أم تنفيذية أم بشرية لكل.",
          ],
          en: [
            "Mathematical, implementation, or human for each.",
          ],
        },
        hint: {
          ar: "أين كان الخلل: معادلة أم استخدام؟",
          en: "Where was the flaw: equation or usage?",
        },
      },
      {
        title: {
          ar: "تمرين: خطة هجرة PQC",
          en: "Exercise: PQC migration plan",
        },
        prompt: {
          ar: "اكتب خطة هجرة لنظام يستخدم RSA وX25519 وAES-128: جرد وتصنيف عمر سرية وهجين وجدول.",
          en: "Write a migration plan for a system using RSA, X25519, AES-128: inventory, secrecy-lifetime classification, hybrid, schedule.",
        },
        requirements: {
          ar: [
            "ML-KEM هجين وAES-256 ورشاقة صيغ.",
          ],
          en: [
            "Hybrid ML-KEM, AES-256, format agility.",
          ],
        },
        hint: {
          ar: "ابدأ بالأطول سرية عمرًا.",
          en: "Start with longest secrecy lifetime.",
        },
      },
    ],
    takeawaysAr: [
      "الكسر الواقعي تنفيذ واستخدام غالبًا لا رياضيات.",
      "شور يهدد RSA وECC، وغروفر يعالجه AES-256.",
      "ML-KEM وML-DSA معايير ما بعد الكم.",
      "رشاقة التشفير تجعل الهجرة ممكنة بلا إعادة بناء.",
    ],
    takeawaysEn: [
      "Real breaking is usually implementation and usage, not mathematics.",
      "Shor threatens RSA/ECC; AES-256 handles Grover.",
      "ML-KEM and ML-DSA are post-quantum standards.",
      "Crypto agility makes migration possible without rebuilding.",
    ],
    glossary: [
      {
        term: "Side Channel",
        termAr: "القناة الجانبية",
        definition: {
          ar: "تسرب أسرار عبر توقيت أو طاقة أو صوت التنفيذ.",
          en: "Secret leakage via timing, power, or execution sound.",
        },
      },
      {
        term: "Shor's Algorithm",
        termAr: "خوارزمية شور",
        definition: {
          ar: "خوارزمية كمومية تحلل RSA وتكسر ECC.",
          en: "Quantum algorithm factoring RSA and breaking ECC.",
        },
      },
      {
        term: "ML-KEM",
        termAr: "تغليف مفاتيح ما بعد الكم",
        definition: {
          ar: "معيار NIST لتبادل مفاتيح مقاوم للكم.",
          en: "NIST standard for quantum-resistant key encapsulation.",
        },
      },
      {
        term: "Crypto Agility",
        termAr: "رشاقة التشفير",
        definition: {
          ar: "تصميم يتيح تبديل الخوارزميات بصيغ موثقة وإصدارات.",
          en: "Design allowing algorithm swaps via documented versioned formats.",
        },
      },
    ],
    code: "# دفاعات تنفيذية أساسية في سطرين\nimport hmac\n# قارن الرموز ثابت الزمن، وشفّر AEAD، وحدّث المكتبات دائمًا\nprint(hmac.compare_digest('token', 'token'))",
    quiz: [
      {
        questionAr: "معظم كسر التشفير الواقعي سببه:",
        questionEn: "Most real cryptographic breaking is caused by:",
        optionsAr: [
          "تنفيذ واستخدام ومفاتيح مسربة",
          "كسر رياضيات AES",
          "طول الرسائل",
          "سرعة الشبكات",
        ],
        optionsEn: [
          "Implementation, usage, leaked keys",
          "Breaking AES mathematics",
          "Message length",
          "Network speed",
        ],
        answer: 0,
        explanationAr: "الخوارزمية قوية والتطبيق حولها ينهار.",
        explanationEn: "The algorithm is strong; the surrounding application collapses.",
      },
      {
        questionAr: "خوارزمية شور الكمومية تهدد:",
        questionEn: "Shor's quantum algorithm threatens:",
        optionsAr: [
          "AES-256 عمليًا",
          "RSA وECC وX25519",
          "SHA-256 كليًا",
          "Base64",
        ],
        optionsEn: [
          "AES-256 practically",
          "RSA, ECC, X25519",
          "SHA-256 entirely",
          "Base64",
        ],
        answer: 1,
        explanationAr: "تحليل ولوغاريتمات متقطعة تنهار كموميًا.",
        explanationEn: "Factoring and discrete logarithms collapse quantumly.",
      },
      {
        questionAr: "ML-KEM يستخدم لـ:",
        questionEn: "ML-KEM is used for:",
        optionsAr: [
          "توقيعات فقط",
          "بصمات كلمات مرور",
          "تغليف/تبادل مفاتيح مقاوم للكم",
          "ضغط بيانات",
        ],
        optionsEn: [
          "Signatures only",
          "Password hashing",
          "Quantum-resistant key encapsulation/exchange",
          "Data compression",
        ],
        answer: 2,
        explanationAr: "معيار NIST لتبادل مفاتيح ما بعد الكم.",
        explanationEn: "NIST's post-quantum key-exchange standard.",
      },
      {
        questionAr: "احصد الآن وفك لاحقًا يعني:",
        questionEn: "Harvest now, decrypt later means:",
        optionsAr: [
          "سرقة مفاتيح اليوم",
          "حشو خاطئ",
          "توقيت متسرب",
          "تسجيل مشفر اليوم لفكه بحاسوب كمومي مستقبلًا",
        ],
        optionsEn: [
          "Stealing keys today",
          "Bad padding",
          "Timing leakage",
          "Recording ciphertext today to decrypt with a future quantum computer",
        ],
        answer: 3,
        explanationAr: "بيانات طويلة السرية تهاجر مبكرًا لهذا السبب.",
        explanationEn: "Long-lived secrets migrate early for this reason.",
      },
    ],
  },
  {
    slug: "capstone-secure-vault-design",
    titleAr: "المشروع الختامي (Capstone): تصميم خزنة أسرار آمنة بروبرك 100 نقطة",
    titleEn: "Capstone: designing a secure secrets vault with a 100-point rubric",
    summaryAr: "تجميع الكورس كله في تصميم خزنة أسرار إنتاجية: نموذج تهديد، AEAD ومغلف مفاتيح وKMS، مصادقة وجلسات، تدوير وتدقيق وهجرة PQC، بروبرك تقييم 100 نقطة وشهادة.",
    summaryEn: "Bringing the whole course into a production secrets-vault design: threat model, AEAD and envelope keys with KMS, authentication and sessions, rotation, auditing, PQC migration, a 100-point rubric, and certificate.",
    duration: "120 دقيقة",
    source: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
    prerequisitesAr: [
      "كل دروس الكورس السابقة وبوابات الوحدات 60%.",
    ],
    prerequisitesEn: [
      "All previous lessons and 60% unit gates.",
    ],
    objectivesAr: [
      "بناء نموذج تهديد خزنة أسرار واقعي.",
      "تصميم تشفير مغلف AEAD مع KMS وتدوير.",
      "تصميم مصادقة مستخدمين وجلسات وصلاحيات دنيا.",
      "وضع تدقيق ونسخ احتياطي واستجابة تسريب.",
      "تقييم التصميم بروبرك 100 نقطة وخطة هجرة PQC.",
    ],
    objectivesEn: [
      "Build a realistic secrets-vault threat model.",
      "Design AEAD envelope encryption with KMS and rotation.",
      "Design user authentication, sessions, and least privilege.",
      "Plan auditing, backup, and leak response.",
      "Evaluate the design with a 100-point rubric and PQC plan.",
    ],
    explanationAr: [
      "مشروعك: خزنة أسرار (Secrets Vault) لفريق هندسي تخزن مفاتيح API وشهادات وكلمات مرور خدمات، يستخدمها بشر وخدمات آليًا. ابدأ بنموذج تهديد: مهاجم شبكة، تسريب قاعدة بيانات، موظف داخلي فضولي، جهاز مطور مسروق، وخادم مخترق جزئيًا؛ كل قرار لاحق يبرر ضد تهديد مسمى.",
      "قلب التشفير مغلف: كل سر بمفتاح بيانات AES-GCM عشوائي وNonce فريد وAAD يربط مالكه وبيئته، ومفتاح البيانات مغلّف بمفتاح رئيسي في KMS أو HSM بمعرّف مفتاح وإصدار صيغة. لا مفاتيح في شيفرة، ولا سر يظهر في سجل، وتدوير مجدول وعند مغادرة أو شك.",
      "الوصول: بشر بمصادقة قوية MFA وجلسات Cookie محمية أو رموز قصيرة العمر، وخدمات بهوية آلية وشهادات أو رموز مقيدة النطاق، وصلاحيات دنيا لكل سر وبيئة، وموافقات للأسرار الإنتاجية الحساسة. كلمات مرور البشر Argon2id إن وجدت، ويفضل موفر هوية خارجي.",
      "التشغيل: سجل تدقيق لكل قراءة سر دون قيمته، تنبيهات وصول شاذ، نسخ احتياطي مشفر ومفاتيح احتياطية مقسمة مختبرة الاستعادة، خطة استجابة تسريب بتدوير فوري وإلغاء، ورشاقة تشفير وهجرة هجينة PQC لبيانات طويلة السرية. تصميم بلا تشغيل آمن نظرية لا منتج.",
    ],
    explanationEn: [
      "Your project: a secrets vault for an engineering team storing API keys, certificates, and service passwords, used by humans and automated services. Start with a threat model: network attacker, database leak, curious insider, stolen developer device, partially compromised server; every later decision is justified against a named threat.",
      "The encryption heart is envelope: each secret under a random AES-GCM data key, unique nonce, and AAD binding owner and environment; the data key wrapped by a KMS/HSM master key with key ID and format version. No keys in code, no secret in logs, scheduled rotation and on departure or suspicion.",
      "Access: humans with strong MFA and protected cookie sessions or short-lived tokens; services with machine identity and certificates or scoped tokens; least privilege per secret and environment; approvals for sensitive production secrets. Human passwords Argon2id if present, external identity provider preferred.",
      "Operations: audit log of every secret read without its value, anomalous-access alerts, encrypted backups and split tested key backups, leak-response plan with instant rotation and revocation, and crypto agility with hybrid PQC migration for long-lived secrets. A design without secure operations is theory, not a product.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "جرّب هذا المثال الصغير أولًا قبل أي نظرية، وغيّر قيمة واحدة ثم لاحظ الفرق. الشرح سطرًا سطرًا:",
            "(1) نستورد AESGCM لتشفير السر موثّقًا.",
            "(2) نستورد os لعشوائية نظام التشغيل.",
            "(3) مفتاح بيانات عشوائي لهذا السر وحده، سيُغلّف لاحقًا برئيسي KMS.",
            "(4) Nonce فريد 12 بايتًا.",
            "(5) حزمة تخزين موثقة: إصدار صيغة ومعرّف مفتاح وNonce ومشفر.",
            "(6) AAD يربط السر ببيئة الإنتاج وخدمة الدفع فلا ينقل لسياق آخر.",
            "(7) نطبع مفاتيح الحزمة مرتبة للتحقق من اكتمال الصيغة.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import AESGCM for authenticated secret encryption.",
            "(2) Import os for OS randomness.",
            "(3) Random data key for this secret alone, later wrapped by a KMS master.",
            "(4) Unique 12-byte nonce.",
            "(5) Documented storage package: format version, key ID, nonce, ciphertext.",
            "(6) AAD binds the secret to production environment and payment service, preventing context moves.",
            "(7) Print package keys sorted to verify format completeness.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.ciphers.aead import AESGCM\nimport os\ndata_key = AESGCM.generate_key(256)\nnonce = os.urandom(12)\npackage = {\n    'version': 1,\n    'key_id': 'kms-master-2026-01',\n    'nonce': nonce.hex(),\n    'ciphertext': AESGCM(data_key).encrypt(nonce, b'api-key-value', b'prod/payment').hex(),\n}\nprint(sorted(package.keys()))",
          explanation: {
            ar: "نواة خزنة تعليمية: أضف تغليف KMS ومصادقة وتدقيقًا وتدويرًا في مشروعك الكامل.",
            en: "A teaching vault core: add KMS wrapping, authentication, auditing, and rotation in your full project.",
          },
          expectedOutput: "['ciphertext', 'key_id', 'nonce', 'version']",
        },
      },
      {
        title: {
          ar: "روبرك التقييم 100 نقطة",
          en: "The 100-point assessment rubric",
        },
        paragraphs: {
          ar: [
            "نموذج تهديد وتصنيف بيانات 15، تشفير مغلف AEAD وNonce وAAD ‏20، إدارة مفاتيح KMS وتدوير ونسخ احتياطي 20، مصادقة وصلاحيات دنيا وجلسات 20، تدقيق وتنبيه واستجابة تسريب 15، رشاقة تشفير وهجرة PQC وتوثيق صيغ 10. النجاح 60% كبوابات الوحدات، والتميز فوق 85 بلا ثغرة قاتلة واحدة.",
            "ثغرات قاتلة تصفّر بندها مهما جمل الباقي: مفتاح في Git، Nonce مكرر، تحقق شهادة معطّل، سر في سجل، أو بلا نسخ احتياطي للمفاتيح.",
          ],
          en: [
            "Threat model and data classification 15; envelope AEAD, nonce, and AAD 20; KMS key management, rotation, and backup 20; authentication, least privilege, and sessions 20; auditing, alerting, and leak response 15; crypto agility, PQC migration, and format documentation 10. Passing is 60% like unit gates; excellence above 85 with zero fatal flaws.",
            "Fatal flaws zero their section however pretty the rest: key in Git, repeated nonce, disabled certificate verification, secret in logs, or no key backup.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = {'threat_model':15,'envelope_aead':20,'key_mgmt':20,'auth':20,'audit_response':15,'agility_pqc':10}\nprint(sum(rubric.values()))",
          explanation: {
            ar: "روبرك مجموعها 100 نقطة بالضبط.",
            en: "A rubric totaling exactly 100 points.",
          },
          expectedOutput: "100",
        },
      },
      {
        title: {
          ar: "من تصميم إلى منتج: خارطة طريقك بعد الكورس",
          en: "From design to product: your roadmap after the course",
        },
        paragraphs: {
          ar: [
            "نفّذ نسخة تعليمية صغيرة بمكتبة cryptography وKMS محلي تجريبي، ثم ادرس TLS وأمن تطبيقات الويب وأمن السحابة في عائلة الأمن السيبراني، واقرأ مواصفات RFC للبروتوكولات التي تستخدمها. المحترف لا يحفظ خوارزميات بل يركّب أدوات قياسية بتصميم مهدد النموذج وتشغيل منضبط.",
            "شهادة إتمام الكورس تثبت إتمام مسار سند التحضيري ببوابات وحدات 60% ومشروع ختامي، وهي بداية احتراف لا بديل عن خبرة تشغيل ومراجعات أمنية متخصصة.",
          ],
          en: [
            "Build a small teaching version with the cryptography library and a local experimental KMS, then study TLS, web application security, and cloud security in the cybersecurity family, and read RFCs for protocols you use. A professional does not memorize algorithms but composes standard tools with threat-modeled design and disciplined operations.",
            "The course certificate proves completing Sanad's preparatory track with 60% unit gates and a capstone; it begins professionalism, not a substitute for operations experience and specialist security reviews.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "روبرك خزنة الأسرار 100 نقطة",
          en: "Secrets vault rubric, 100 points",
        },
        headers: {
          ar: [
            "البند",
            "النقاط",
            "دليل النجاح",
          ],
          en: [
            "Section",
            "Points",
            "Evidence of success",
          ],
        },
        rows: [
          {
            cellsAr: [
              "نموذج تهديد وتصنيف",
              "15",
              "مهاجمون مسمون وقرارات مبررة",
            ],
            cellsEn: [
              "Threat model and classification",
              "15",
              "Named attackers, justified decisions",
            ],
          },
          {
            cellsAr: [
              "مغلف AEAD وNonce وAAD",
              "20",
              "حزمة موثقة وعبث مرفوض",
            ],
            cellsEn: [
              "Envelope AEAD, nonce, AAD",
              "20",
              "Documented package, tamper rejected",
            ],
          },
          {
            cellsAr: [
              "إدارة مفاتيح وتدوير ونسخ",
              "20",
              "KMS ومعرّفات واستعادة مختبرة",
            ],
            cellsEn: [
              "Key management, rotation, backup",
              "20",
              "KMS, key IDs, tested restore",
            ],
          },
          {
            cellsAr: [
              "مصادقة وصلاحيات دنيا",
              "20",
              "MFA وجلسات محمية ونطاقات",
            ],
            cellsEn: [
              "Authentication and least privilege",
              "20",
              "MFA, protected sessions, scopes",
            ],
          },
          {
            cellsAr: [
              "تدقيق واستجابة تسريب",
              "15",
              "سجل بلا قيم وخطة تدوير فوري",
            ],
            cellsEn: [
              "Audit and leak response",
              "15",
              "Value-free log, instant rotation plan",
            ],
          },
          {
            cellsAr: [
              "رشاقة وهجرة PQC",
              "10",
              "إصدارات صيغ وخطة هجين",
            ],
            cellsEn: [
              "Agility and PQC migration",
              "10",
              "Format versions, hybrid plan",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ قاتل: سر أو مفتاح في سجل أو Git",
          en: "Fatal mistake: secret or key in logs or Git",
        },
        body: {
          ar: "يصفر بند إدارة المفاتيح؛ تدقيق بلا قيم وأسرار في مدير فقط.",
          en: "Zeroes the key-management section; value-free auditing, secrets only in the manager.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ قاتل: صلاحيات واسعة لكل الخدمات",
          en: "Fatal mistake: broad permissions for all services",
        },
        body: {
          ar: "اختراق خدمة يكشف كل الأسرار؛ نطاق دنيا لكل سر وبيئة.",
          en: "One service breach exposes all secrets; least scope per secret and environment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصميم بلا استعادة مختبرة",
          en: "Mistake: design without tested restore",
        },
        body: {
          ar: "نسخ احتياطي غير مختبر أمل لا خطة؛ اختبر الاستعادة دوريًا.",
          en: "Untested backup is hope, not a plan; test restores periodically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروع: وثيقة تصميم خزنة كاملة",
          en: "Project: complete vault design document",
        },
        prompt: {
          ar: "اكتب وثيقة تصميم خزنة أسرار تغطي بنود الروبرك الستة كلها مع مخطط حزمة مشفر وتدفق وصول.",
          en: "Write a secrets-vault design document covering all six rubric sections with an encrypted-package diagram and access flow.",
        },
        requirements: {
          ar: [
            "نموذج تهديد بمهاجمين مسمين.",
            "روبرك ذاتي التقييم بالنقاط.",
          ],
          en: [
            "Threat model with named attackers.",
            "Self-assessed rubric scoring.",
          ],
        },
        hint: {
          ar: "ابدأ بالتهديدات ثم الأدوات لا العكس.",
          en: "Start with threats, then tools—not the reverse.",
        },
      },
      {
        title: {
          ar: "مشروع: نموذج أولي تعليمي",
          en: "Project: teaching prototype",
        },
        prompt: {
          ar: "نفّذ نموذج خزنة تعليميًا صغيرًا: تشفير مغلف AEAD وفك وعبث مرفوض وتدوير مفتاح رئيسي تجريبي.",
          en: "Build a small teaching vault prototype: envelope AEAD encryption, decryption, tamper rejection, and experimental master-key rotation.",
        },
        requirements: {
          ar: [
            "مكتبة cryptography فقط ولا أسرار حقيقية.",
            "اختبار عبث يفشل الفك.",
          ],
          en: [
            "cryptography library only, no real secrets.",
            "Tamper test failing decryption.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس السهل ووسّعه.",
          en: "Start from the lesson's easy example and extend it.",
        },
      },
    ],
    takeawaysAr: [
      "خزنة آمنة = نموذج تهديد ومغلف AEAD وKMS وصلاحيات دنيا وتدقيق.",
      "روبرك 100 نقطة ونجاح 60% وثغرات قاتلة تصفّر بنودها.",
      "تشغيل منضبط: تدوير ونسخ مختبر واستجابة تسريب.",
      "رشاقة تشفير وهجرة PQC من اليوم الأول.",
    ],
    takeawaysEn: [
      "A secure vault = threat model, envelope AEAD, KMS, least privilege, auditing.",
      "100-point rubric, 60% pass, fatal flaws zero their sections.",
      "Disciplined operations: rotation, tested backup, leak response.",
      "Crypto agility and PQC migration from day one.",
    ],
    glossary: [
      {
        term: "Secrets Vault",
        termAr: "خزنة الأسرار",
        definition: {
          ar: "نظام تخزين وتوزيع أسرار بمصادقة وتدقيق وتدوير.",
          en: "A system storing and distributing secrets with authentication, auditing, and rotation.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "الصلاحيات الدنيا",
        definition: {
          ar: "كل هوية تصل فقط لما تحتاجه فعلًا.",
          en: "Each identity accesses only what it truly needs.",
        },
      },
      {
        term: "Audit Log",
        termAr: "سجل التدقيق",
        definition: {
          ar: "تسجيل من وصل لما ومتى دون قيم الأسرار.",
          en: "Recording who accessed what and when, without secret values.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك التقييم",
        definition: {
          ar: "معايير نقاط واضحة لتقييم المشروع الختامي.",
          en: "Clear point criteria for assessing the capstone.",
        },
      },
    ],
    code: "# خزنة تعليمية: مغلف AEAD + AAD سياق + حزمة موثقة الإصدار\n# أضف في مشروعك: KMS wrapping, MFA, least privilege, audit, rotation, PQC plan",
    quiz: [
      {
        questionAr: "أول خطوة في تصميم خزنة أسرار:",
        questionEn: "First step in designing a secrets vault:",
        optionsAr: [
          "اختيار أجمل واجهة",
          "نموذج تهديد بمهاجمين مسمين",
          "كتابة خوارزمية خاصة",
          "تخزين الأسرار نصًا مؤقتًا",
        ],
        optionsEn: [
          "Choosing the prettiest UI",
          "Threat model with named attackers",
          "Writing a custom algorithm",
          "Storing secrets as text temporarily",
        ],
        answer: 1,
        explanationAr: "التهديدات تبرر كل قرار لاحق.",
        explanationEn: "Threats justify every later decision.",
      },
      {
        questionAr: "قلب تشفير الخزنة الصحيح:",
        questionEn: "The vault's correct encryption heart:",
        optionsAr: [
          "ECB بمفتاح ثابت",
          "Base64 للأسرار",
          "مغلف AEAD بمفتاح بيانات ورئيسي KMS",
          "بصمة SHA-256 للسر",
        ],
        optionsEn: [
          "ECB with a fixed key",
          "Base64 for secrets",
          "Envelope AEAD with data key and KMS master",
          "SHA-256 hash of the secret",
        ],
        answer: 2,
        explanationAr: "سرية ومصادقة وتدوير رئيسي بلا إعادة تشفير شاملة.",
        explanationEn: "Confidentiality, authentication, master rotation without full re-encryption.",
      },
      {
        questionAr: "سجل تدقيق الخزنة يجب ألا يحتوي:",
        questionEn: "The vault audit log must not contain:",
        optionsAr: [
          "من وصل ومتى",
          "معرّف السر",
          "نتيجة الوصول",
          "قيم الأسرار نفسها",
        ],
        optionsEn: [
          "Who accessed and when",
          "Secret ID",
          "Access result",
          "The secret values themselves",
        ],
        answer: 3,
        explanationAr: "تدقيق بلا قيم يمنع تسريبًا عبر السجلات.",
        explanationEn: "Value-free auditing prevents leakage through logs.",
      },
      {
        questionAr: "ثغرة قاتلة في الروبرك مثالها:",
        questionEn: "A fatal rubric flaw example:",
        optionsAr: [
          "مفتاح رئيسي في Git",
          "وثيقة طويلة",
          "واجهة بسيطة",
          "تدوير مجدول",
        ],
        optionsEn: [
          "Master key in Git",
          "A long document",
          "A simple UI",
          "Scheduled rotation",
        ],
        answer: 0,
        explanationAr: "ما دخل Git مسرب للأبد ويصفر بند المفاتيح.",
        explanationEn: "Whatever entered Git is leaked forever, zeroing the key section.",
      },
    ],
  },
];
