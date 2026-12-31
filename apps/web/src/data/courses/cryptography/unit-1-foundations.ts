import type { CourseLesson } from "@/data/course-types";

export const cryptographyUnit1Lessons: CourseLesson[] = [
  {
    slug: "crypto-what-why-first-hash",
    titleAr: "ما التشفير (Cryptography) ولماذا؟ أهداف أمنية وأول بصمة (Hash) بأدواتك",
    titleEn: "What cryptography is and why: security goals and your first hash with real tools",
    summaryAr: "مدخل كورس مبادئ التشفير في عائلة الأمن السيبراني، من الصفر تمامًا: ما الذي يحميه التشفير فعلًا (سرية وسلامة ومصادقة وعدم إنكار)، أدواتك (Python وOpenSSL)، وأول خطوة عملية: بصمة SHA-256 لرسالة عربية.",
    summaryEn: "Entry to Cryptography Fundamentals in the cybersecurity family, from absolute zero: what cryptography actually protects (confidentiality, integrity, authentication, non-repudiation), your tools (Python and OpenSSL), and a first practical step: a SHA-256 fingerprint of an Arabic message.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines",
    prerequisitesAr: [
      "لا متطلبات: صفر خلفية، كل مصطلح يُشرح بالعربية والإنجليزية عند أول ذكر.",
      "موضع الكورس: عائلة الأمن السيبراني بعد مدخل الأمن السيبراني، وقبل أمن السحابة.",
    ],
    prerequisitesEn: [
      "No prerequisites: zero background, every term explained in Arabic and English at first use.",
      "Placement: cybersecurity family after Introduction to Cybersecurity, before Cloud Security.",
    ],
    objectivesAr: [
      "تعريف التشفير (Cryptography) بلغة بسيطة وتمييزه عن إخفاء البيانات.",
      "شرح الأهداف الأربعة: السرية (Confidentiality) والسلامة (Integrity) والمصادقة (Authentication) وعدم الإنكار (Non-repudiation).",
      "تجهيز الأدوات: Python 3 وOpenSSL والتحقق من إصداريهما.",
      "حساب بصمة SHA-256 لرسالة وقراءتها.",
      "التمييز بين ما يستطيع التشفير حمايته وما لا يستطيع.",
    ],
    objectivesEn: [
      "Define cryptography in plain words and distinguish it from hiding data.",
      "Explain the four goals: confidentiality, integrity, authentication, non-repudiation.",
      "Set up tools: Python 3 and OpenSSL, verifying versions.",
      "Compute and read a SHA-256 fingerprint of a message.",
      "Distinguish what cryptography can and cannot protect.",
    ],
    explanationAr: [
      "التشفير (Cryptography) علم تحويل المعلومات بحيث لا يفهمها أو يغيّرها إلا من يملك المفتاح الصحيح (Key). تخيّل رسالة في صندوق بقفل: الصندوق قد يسافر أمام الجميع، لكن فتحه يحتاج مفتاحًا. الخوارزمية (Algorithm) هي نوع القفل، والمفتاح هو القطعة السرية الصغيرة التي تفتحه.",
      "أربعة أهداف تتكرر طوال الكورس: السرية (Confidentiality) ألا يقرأ الغرباء، والسلامة (Integrity) ألا يتغير المحتوى دون كشف، والمصادقة (Authentication) أن تعرف من أرسل فعلًا، وعدم الإنكار (Non-repudiation) ألا يستطيع المرسل إنكار إرساله لاحقًا. كل أداة في هذا الكورس تخدم هدفًا أو أكثر منها.",
      "أدواتك طوال الكورس مجانية وموجودة غالبًا على جهازك: Python 3 بمكتبته القياسية (hashlib وhmac وsecrets) وأداة OpenSSL في الطرفية (Terminal). لن نكتب خوارزميات تشفير من الصفر للإنتاج أبدًا؛ نستخدم مكتبات مجرّبة ونفهم كيف تعمل من الداخل بأمثلة تعليمية صغيرة.",
      "حدود التشفير مهمة: هو لا يحمي جهازًا مخترقًا أصلًا، ولا كلمة مرور ضعيفة، ولا يخفي من تتحدث معه ومتى (البيانات الوصفية Metadata). التشفير قوي داخل حدوده، والمهندس المحترف يعرف الحدود قبل الأدوات.",
    ],
    explanationEn: [
      "Cryptography is the science of transforming information so only whoever holds the right key can understand or change it. Imagine a letter in a locked box: the box may travel in public, but opening it needs a key. The algorithm is the lock type; the key is the small secret piece that opens it.",
      "Four goals recur throughout: confidentiality—strangers cannot read; integrity—content cannot change undetected; authentication—you know who really sent it; non-repudiation—the sender cannot later deny sending. Every tool in this course serves one or more of them.",
      "Your tools are free and usually already installed: Python 3 with its standard library (hashlib, hmac, secrets) and the OpenSSL command-line tool. We never write production ciphers from scratch; we use battle-tested libraries and understand internals through small teaching examples.",
      "Limits matter: cryptography does not protect an already-compromised device, a weak password, or hide whom you talk to and when (metadata). It is strong inside its boundaries, and a professional knows the boundaries before the tools.",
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
            "(1) نستورد مكتبة hashlib الجاهزة في Python، فيها دوال البصمات.",
            "(2) نضع رسالتنا العربية في متغير اسمه message.",
            "(3) encode() تحوّل النص إلى بايتات (Bytes)، وsha256 تحسب البصمة، وhexdigest تعرضها نصًا سداسيًا عشريًا.",
            "(4) نطبع البصمة: 64 حرفًا سداسيًا عشريًا تمثل 256 بت.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import Python's built-in hashlib, which holds fingerprint functions.",
            "(2) Put our Arabic message in a variable named message.",
            "(3) encode() turns text into bytes, sha256 computes the fingerprint, hexdigest shows it as hexadecimal text.",
            "(4) Print the fingerprint: 64 hex characters representing 256 bits.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hashlib\nmessage = \"مرحبا سند\"\nfingerprint = hashlib.sha256(message.encode()).hexdigest()\nprint(fingerprint)",
          explanation: {
            ar: "أول خطوة عملية في الكورس: بصمة ثابتة لرسالة عربية. غيّر حرفًا واحدًا وستتغير البصمة كلها.",
            en: "Your first practical step: a fixed fingerprint for an Arabic message. Change one letter and the whole fingerprint changes.",
          },
          expectedOutput: "eb47bcfeca1d791cbef93901b818c669a38391f09260621ee607bf51f525025f",
        },
      },
      {
        title: {
          ar: "الأهداف الأربعة على مثال واحد: تحويل بنكي",
          en: "The four goals on one example: a bank transfer",
        },
        paragraphs: {
          ar: [
            "تخيّل تحويلًا بنكيًا عبر الإنترنت: السرية تخفي المبلغ عن المتنصت، والسلامة تمنع تغيير المبلغ من 100 إلى 1000 في الطريق، والمصادقة تثبت أن البنك هو البنك فعلًا لا موقع مزيف، وعدم الإنكار يثبت أنك أنت من وافق على التحويل.",
            "لا أداة واحدة تحقق الأربعة معًا دائمًا: التشفير وحده يعطي السرية، والتوقيع الرقمي (Digital Signature) يعطي السلامة والمصادقة وعدم الإنكار. لذلك سنبني صندوق أدوات ونركّبها بوعي.",
          ],
          en: [
            "Imagine an online bank transfer: confidentiality hides the amount from eavesdroppers, integrity stops it changing from 100 to 1000 en route, authentication proves the bank is really the bank not a fake site, and non-repudiation proves you approved it.",
            "No single tool always gives all four: encryption alone gives confidentiality; a digital signature gives integrity, authentication, and non-repudiation. So we build a toolbox and combine tools deliberately.",
          ],
        },
        code: {
          language: "bash",
          snippet: "openssl version\npython3 --version",
          explanation: {
            ar: "تحقق من أدواتك قبل أي درس عملي؛ الإصدارات الأحدث مقبولة.",
            en: "Verify your tools before practical lessons; newer versions are fine.",
          },
          expectedOutput: "OpenSSL 3.0.13 30 Jan 2024 (Library: OpenSSL 3.0.13 30 Jan 2024)\nPython 3.12.3",
        },
      },
      {
        title: {
          ar: "المهاجم الذي نفترضه: نموذج التهديد (Threat Model)",
          en: "The attacker we assume: the threat model",
        },
        paragraphs: {
          ar: [
            "قبل اختيار أي خوارزمية اسأل: من المهاجم؟ متنصت على الشبكة؟ سارق قرص؟ موظف داخلي؟ هذا هو نموذج التهديد (Threat Model)، وبدونه تختار قفلًا قويًا لباب مفتوح.",
            "قاعدة ذهبية سنعود إليها: لا تصمم تشفيرك الخاص. استخدم خوارزميات قياسية (AES وSHA-256 وEd25519) ومكتبات معروفة، وركّز جهدك على المفاتيح والتصميم الصحيح حولها.",
          ],
          en: [
            "Before choosing any algorithm ask: who is the attacker? A network eavesdropper? A disk thief? An insider? That is the threat model; without it you pick a strong lock for an open door.",
            "A golden rule we will revisit: never design your own cipher. Use standard algorithms (AES, SHA-256, Ed25519) and known libraries, and spend effort on keys and correct design around them.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أي هدف تحتاج؟ دليل سريع",
          en: "Which goal do you need? A quick guide",
        },
        headers: {
          ar: [
            "الحاجة",
            "الهدف",
            "الأداة لاحقًا في الكورس",
          ],
          en: [
            "Need",
            "Goal",
            "Tool later in the course",
          ],
        },
        rows: [
          {
            cellsAr: [
              "ألا يقرأ الغرباء الرسالة",
              "السرية (Confidentiality)",
              "تشفير AES-GCM",
            ],
            cellsEn: [
              "Strangers must not read the message",
              "Confidentiality",
              "AES-GCM encryption",
            ],
          },
          {
            cellsAr: [
              "كشف أي تعديل في ملف",
              "السلامة (Integrity)",
              "بصمة SHA-256 أو HMAC",
            ],
            cellsEn: [
              "Detect any change in a file",
              "Integrity",
              "SHA-256 hash or HMAC",
            ],
          },
          {
            cellsAr: [
              "التأكد من هوية المرسل",
              "المصادقة (Authentication)",
              "توقيع رقمي وشهادات",
            ],
            cellsEn: [
              "Confirm sender identity",
              "Authentication",
              "Digital signatures, certificates",
            ],
          },
          {
            cellsAr: [
              "إثبات أن المرسل أرسل فعلًا",
              "عدم الإنكار (Non-repudiation)",
              "توقيع بمفتاح خاص",
            ],
            cellsEn: [
              "Prove the sender really sent it",
              "Non-repudiation",
              "Private-key signature",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «بياناتي مخفية إذن آمنة»",
          en: "Mistake: 'my data is hidden so it is safe'",
        },
        body: {
          ar: "الإخفاء (Obscurity) ليس أمانًا؛ المهاجم يجد المخفي. الأمان الحقيقي في مفتاح سري وخوارزمية معلنة قوية.",
          en: "Hiding (obscurity) is not security; attackers find hidden things. Real security is a secret key plus a strong public algorithm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير كل شيء بلا نموذج تهديد",
          en: "Mistake: encrypting everything with no threat model",
        },
        body: {
          ar: "قد تحمي الشبكة بينما الخطر في جهاز مسروق أو حساب مخترق. حدّد المهاجم أولًا.",
          en: "You may protect the network while the risk is a stolen device or hacked account. Name the attacker first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: كتابة خوارزمية تشفير خاصة",
          en: "Mistake: writing your own cipher",
        },
        body: {
          ar: "الخوارزميات القياسية نجت من عقود هجمات؛ خوارزميتك الجديدة لم تُختبر. استخدم المكتبات.",
          en: "Standard algorithms survived decades of attacks; your new one is untested. Use libraries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بصمة اسمك",
          en: "Exercise: fingerprint your name",
        },
        prompt: {
          ar: "احسب بصمة SHA-256 لاسمك بالعربية، ثم غيّر حرفًا واحدًا وقارن البصمتين.",
          en: "Compute the SHA-256 of your Arabic name, then change one letter and compare.",
        },
        requirements: {
          ar: [
            "استخدم hashlib كما في المثال.",
            "اكتب ملاحظة: كم حرفًا تغيّر في البصمة؟",
          ],
          en: [
            "Use hashlib as in the example.",
            "Note how many fingerprint characters changed.",
          ],
        },
        hint: {
          ar: "جرّب الاسم بهمزة وبدونها.",
          en: "Try the name with and without a hamza.",
        },
        solution: {
          language: "python",
          code: "import hashlib\nfor name in [\"أحمد\", \"احمد\"]:\n    print(hashlib.sha256(name.encode()).hexdigest())",
          explanation: {
            ar: "بصمتان مختلفتان تمامًا رغم تشابه الاسمين.",
            en: "Two completely different fingerprints despite similar names.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الأهداف",
          en: "Exercise: classify the goals",
        },
        prompt: {
          ar: "لكل سيناريو حدّد الهدف: (1) كشف تعديل عقد PDF، (2) إخفاء محادثة، (3) التأكد أن التحديث من الشركة.",
          en: "For each scenario name the goal: (1) detect a changed PDF contract, (2) hide a chat, (3) confirm an update came from the vendor.",
        },
        requirements: {
          ar: [
            "اربط كل سيناريو بأداة من الجدول.",
          ],
          en: [
            "Link each scenario to a tool from the table.",
          ],
        },
        hint: {
          ar: "فكّر: قراءة؟ تعديل؟ هوية؟",
          en: "Think: reading? change? identity?",
        },
      },
    ],
    takeawaysAr: [
      "التشفير يحمي بالمفتاح السري لا بإخفاء الطريقة.",
      "الأهداف الأربعة: سرية وسلامة ومصادقة وعدم إنكار.",
      "أدواتك: Python وOpenSSL، ولا تشفير منزلي للإنتاج.",
      "ابدأ دائمًا بنموذج تهديد: من المهاجم؟",
    ],
    takeawaysEn: [
      "Cryptography protects with a secret key, not by hiding the method.",
      "Four goals: confidentiality, integrity, authentication, non-repudiation.",
      "Your tools: Python and OpenSSL; no homemade production ciphers.",
      "Always start with a threat model: who is the attacker?",
    ],
    glossary: [
      {
        term: "Cryptography",
        termAr: "التشفير",
        definition: {
          ar: "علم حماية المعلومات بمفاتيح سرية وخوارزميات معلنة.",
          en: "Protecting information with secret keys and public algorithms.",
        },
      },
      {
        term: "Key",
        termAr: "المفتاح",
        definition: {
          ar: "القيمة السرية الصغيرة التي تفتح القفل التشفيري.",
          en: "The small secret value that opens the cryptographic lock.",
        },
      },
      {
        term: "Threat Model",
        termAr: "نموذج التهديد",
        definition: {
          ar: "وصف المهاجم المفترض وقدراته قبل اختيار الحماية.",
          en: "A description of the assumed attacker and abilities before choosing protection.",
        },
      },
      {
        term: "Metadata",
        termAr: "البيانات الوصفية",
        definition: {
          ar: "من تحدث مع من ومتى وحجم الرسالة، حتى لو كان المحتوى مشفرًا.",
          en: "Who talked to whom, when, and message size, even if content is encrypted.",
        },
      },
    ],
    code: "import hashlib\n# بصمة أي نص: نفس المدخل يعطي نفس البصمة دائمًا\ntext = \"مرحبا سند\"\nprint(hashlib.sha256(text.encode()).hexdigest())",
    quiz: [
      {
        questionAr: "ما الذي يجعل التشفير آمنًا أساسًا؟",
        questionEn: "What mainly makes cryptography secure?",
        optionsAr: [
          "سرية المفتاح مع خوارزمية معلنة قوية",
          "إخفاء الخوارزمية عن الجميع",
          "طول الرسالة",
          "سرعة الحاسوب",
        ],
        optionsEn: [
          "A secret key with a strong public algorithm",
          "Hiding the algorithm from everyone",
          "Message length",
          "Computer speed",
        ],
        answer: 0,
        explanationAr: "الأمان في المفتاح؛ الخوارزمية معلنة ومُختبَرة علنًا.",
        explanationEn: "Security lives in the key; the algorithm is public and publicly tested.",
      },
      {
        questionAr: "كشف تعديل ملف في الطريق هدفُه:",
        questionEn: "Detecting a file changed in transit is:",
        optionsAr: [
          "السرية",
          "السلامة (Integrity)",
          "عدم الإنكار",
          "الضغط",
        ],
        optionsEn: [
          "Confidentiality",
          "Integrity",
          "Non-repudiation",
          "Compression",
        ],
        answer: 1,
        explanationAr: "السلامة تعني كشف أي تغيير غير مصرح.",
        explanationEn: "Integrity means detecting any unauthorized change.",
      },
      {
        questionAr: "أي مما يلي لا يحميه التشفير وحده؟",
        questionEn: "Which does encryption alone not protect?",
        optionsAr: [
          "رسالة تعبر شبكة عامة",
          "ملف على قرص مسروق بمفتاح قوي",
          "جهاز مخترق أصلًا يقرأ الشاشة",
          "محادثة بين طرفين بمفاتيح صحيحة",
        ],
        optionsEn: [
          "A message crossing a public network",
          "A file on a stolen disk with a strong key",
          "An already-compromised device reading the screen",
          "A chat between parties with correct keys",
        ],
        answer: 2,
        explanationAr: "إذا اختُرق الطرف نفسه، يرى النص قبل تشفيره وبعد فكه.",
        explanationEn: "If the endpoint is compromised, it sees plaintext before and after encryption.",
      },
      {
        questionAr: "أول سؤال قبل اختيار خوارزمية هو:",
        questionEn: "The first question before choosing an algorithm is:",
        optionsAr: [
          "ما أسرع خوارزمية؟",
          "ما أجمل اسم؟",
          "كم حجم الملف؟",
          "من المهاجم وما قدراته؟",
        ],
        optionsEn: [
          "What is the fastest algorithm?",
          "What is the nicest name?",
          "How big is the file?",
          "Who is the attacker and what can they do?",
        ],
        answer: 3,
        explanationAr: "نموذج التهديد يوجّه كل قرار لاحق.",
        explanationEn: "The threat model drives every later decision.",
      },
    ],
  },
  {
    slug: "bytes-encoding-hex-base64",
    titleAr: "البايتات والترميز (Bytes & Encoding): Hex وBase64 ليست تشفيرًا",
    titleEn: "Bytes and encoding: hex and Base64 are not encryption",
    summaryAr: "الحاسوب يخزن بايتات لا حروفًا: تفهم UTF-8 والبت والبايت، وتميّز الترميز (Encoding) الذي يغيّر الشكل فقط عن التشفير الذي يحتاج مفتاحًا، وتقرأ Hex وBase64 بثقة.",
    summaryEn: "Computers store bytes, not letters: understand UTF-8, bits and bytes, distinguish encoding (changes form only) from encryption (needs a key), and read hex and Base64 confidently.",
    duration: "50 دقيقة",
    source: "https://docs.python.org/3/library/base64.html",
    prerequisitesAr: [
      "الدرس السابق: أهداف التشفير وبصمة SHA-256.",
    ],
    prerequisitesEn: [
      "Previous lesson: crypto goals and SHA-256.",
    ],
    objectivesAr: [
      "شرح البت (Bit) والبايت (Byte) وUTF-8 بلغة بسيطة.",
      "تحويل نص إلى Hex وBase64 والعكس بـPython.",
      "إثبات أن الترميز ليس تشفيرًا ولا يحمي سرًا.",
      "قراءة أطوال المفاتيح: 128 و256 بت تعني كم بايتًا؟",
      "اختيار التمثيل المناسب: Hex للبصمات وBase64 للنقل النصي.",
    ],
    objectivesEn: [
      "Explain bit, byte, and UTF-8 in plain words.",
      "Convert text to hex and Base64 and back in Python.",
      "Prove encoding is not encryption and protects no secret.",
      "Read key lengths: how many bytes are 128 and 256 bits?",
      "Choose representation: hex for fingerprints, Base64 for text transport.",
    ],
    explanationAr: [
      "البايت (Byte) ثمانية بتات (Bits)، وكل بت صفر أو واحد. النص الذي تراه يتحول أولًا إلى بايتات بترميز UTF-8: الحرف اللاتيني بايت واحد غالبًا، والحرف العربي بايتان. التشفير يعمل على البايتات دائمًا، لا على الحروف مباشرة.",
      "الترميز (Encoding) تغيير شكل قابل للعكس بلا مفتاح: Hex يكتب كل بايت بحرفين سداسيين عشريين، وBase64 يكتب كل 3 بايتات بأربعة أحرف آمنة للنقل. أي شخص يعكس الترميز فورًا، فهو تنظيم لا حماية.",
      "الخلط بين الترميز والتشفير خطأ شائع وخطير: كلمة مرور بـBase64 في ملف إعدادات مكشوفة تمامًا. التشفير الحقيقي يحتاج مفتاحًا سريًا، وبدونه لا يُعكس عمليًا.",
      "أطوال المفاتيح تُقاس بالبت: مفتاح 256 بت = 32 بايتًا، وعدد احتمالاته 2^256 وهو رقم فلكي يجعل التخمين الشامل مستحيلًا عمليًا. كل بت إضافي يضاعف الاحتمالات.",
    ],
    explanationEn: [
      "A byte is eight bits; each bit is 0 or 1. Text first becomes bytes via UTF-8: a Latin letter is usually one byte, an Arabic letter two. Cryptography always operates on bytes, never directly on letters.",
      "Encoding is a reversible form change with no key: hex writes each byte as two hex characters; Base64 writes every 3 bytes as four transport-safe characters. Anyone reverses it instantly—it is formatting, not protection.",
      "Confusing encoding with encryption is common and dangerous: a Base64 password in a config file is fully exposed. Real encryption needs a secret key and is practically irreversible without it.",
      "Key lengths are measured in bits: a 256-bit key is 32 bytes with 2^256 possibilities, an astronomical number making brute force practically impossible. Each extra bit doubles the possibilities.",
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
            "(1) نستورد مكتبة base64 الجاهزة.",
            "(2) نصنا الإنجليزي القصير sanad.",
            "(3) encode() تحوّله إلى بايتات خام.",
            "(4) نطبع شكليه: Hex ثم Base64، وكلاهما يعكس فورًا بلا مفتاح.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import the built-in base64 library.",
            "(2) Our short English text sanad.",
            "(3) encode() turns it into raw bytes.",
            "(4) Print both forms: hex then Base64; both reverse instantly with no key.",
          ],
        },
        code: {
          language: "python",
          snippet: "import base64\ntext = \"sanad\"\nraw = text.encode()\nprint(raw.hex(), base64.b64encode(raw).decode())",
          explanation: {
            ar: "نفس البايتات بشكلين مختلفين. جرّب فك Base64 بنفسك وستعود sanad.",
            en: "Same bytes, two forms. Decode the Base64 yourself and sanad returns.",
          },
          expectedOutput: "73616e6164 c2FuYWQ=",
        },
      },
      {
        title: {
          ar: "العربية وUTF-8: لماذا البصمة على البايتات؟",
          en: "Arabic and UTF-8: why hash the bytes?",
        },
        paragraphs: {
          ar: [
            "كلمة «سند» ثلاثة حروف عربية لكنها ستة بايتات في UTF-8، لأن كل حرف عربي بايتان. لذلك تتفق الأنظمة على UTF-8 قبل التشفير أو البصمة، وإلا اختلفت النتائج بين جهازين.",
            "القاعدة العملية: حوّل النص إلى بايتات UTF-8 صراحة في شيفرتك، ولا تعتمد على إعدادات نظام التشغيل الافتراضية.",
          ],
          en: [
            "The word Sanad is three Arabic letters but six UTF-8 bytes, two per letter. Systems therefore agree on UTF-8 before encrypting or hashing, or results differ between devices.",
            "Practical rule: convert text to UTF-8 bytes explicitly in code; never rely on OS defaults.",
          ],
        },
        code: {
          language: "python",
          snippet: "word = \"سند\"\nraw = word.encode(\"utf-8\")\nprint(len(word), len(raw), raw.hex())",
          explanation: {
            ar: "ثلاثة حروف، ستة بايتات، وتمثيلها السداسي العشري.",
            en: "Three letters, six bytes, and their hex form.",
          },
          expectedOutput: "3 6 d8b3d986d8af",
        },
      },
      {
        title: {
          ar: "متى Hex ومتى Base64؟",
          en: "Hex or Base64 when?",
        },
        paragraphs: {
          ar: [
            "Hex أطول (ضعف الحجم) لكنه سهل القراءة والمقارنة حرفًا حرفًا، فيناسب البصمات ومعرّفات المفاتيح. Base64 أقصر بنحو الثلث، فيناسب نقل البيانات المشفرة داخل JSON أو البريد أو الشهادات.",
            "انتبه: Base64 له صيغة آمنة للروابط (URL-safe) تستبدل + و/ بـ- و_، وتُستخدم في الرموز (Tokens) التي سنراها لاحقًا.",
          ],
          en: [
            "Hex is longer (double size) but easy to read and compare, suiting fingerprints and key IDs. Base64 is about a third shorter, suiting encrypted data inside JSON, email, or certificates.",
            "Note: URL-safe Base64 replaces + and / with - and _, used in tokens we will meet later.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "ترميز أم تشفير أم بصمة؟",
          en: "Encoding, encryption, or hash?",
        },
        headers: {
          ar: [
            "العملية",
            "تحتاج مفتاحًا؟",
            "قابلة للعكس؟",
            "مثال",
          ],
          en: [
            "Operation",
            "Needs a key?",
            "Reversible?",
            "Example",
          ],
        },
        rows: [
          {
            cellsAr: [
              "ترميز (Encoding)",
              "لا",
              "نعم فورًا",
              "Base64",
            ],
            cellsEn: [
              "Encoding",
              "No",
              "Yes, instantly",
              "Base64",
            ],
          },
          {
            cellsAr: [
              "تشفير (Encryption)",
              "نعم سري",
              "بالمفتاح فقط",
              "AES-GCM",
            ],
            cellsEn: [
              "Encryption",
              "Yes, secret",
              "Only with key",
              "AES-GCM",
            ],
          },
          {
            cellsAr: [
              "بصمة (Hash)",
              "لا",
              "لا عمليًا",
              "SHA-256",
            ],
            cellsEn: [
              "Hash",
              "No",
              "Not practically",
              "SHA-256",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: اعتبار Base64 حماية لسر",
          en: "Mistake: treating Base64 as secret protection",
        },
        body: {
          ar: "أي شخص يفك Base64 في ثانية؛ الأسرار تحتاج تشفيرًا بمفتاح أو مدير أسرار.",
          en: "Anyone decodes Base64 in a second; secrets need keyed encryption or a secret manager.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان UTF-8 مع العربية",
          en: "Mistake: forgetting UTF-8 with Arabic",
        },
        body: {
          ar: "ترميز مختلف يعني بايتات مختلفة وبصمة مختلفة وتوقيعًا لا يتحقق.",
          en: "Different encoding means different bytes, different hash, failing signature.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين بت وبايت في طول المفتاح",
          en: "Mistake: confusing bits and bytes in key length",
        },
        body: {
          ar: "مفتاح 256 بت هو 32 بايتًا لا 256 بايتًا؛ اقسم على 8 دائمًا.",
          en: "A 256-bit key is 32 bytes, not 256; always divide by 8.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فك الترميز",
          en: "Exercise: decode it",
        },
        prompt: {
          ar: "فك Base64 التالي بـPython واكتب النص: c2FuYWQ=",
          en: "Decode this Base64 in Python and write the text: c2FuYWQ=",
        },
        requirements: {
          ar: [
            "استخدم base64.b64decode ثم decode.",
          ],
          en: [
            "Use base64.b64decode then decode.",
          ],
        },
        hint: {
          ar: "النتيجة كلمة تعرفها من المثال.",
          en: "The result is a word from the example.",
        },
        solution: {
          language: "python",
          code: "import base64\nprint(base64.b64decode(\"c2FuYWQ=\").decode())",
          explanation: {
            ar: "تظهر sanad فورًا: دليل أن الترميز ليس حماية.",
            en: "sanad appears instantly: proof encoding is not protection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب الأحجام",
          en: "Exercise: compute sizes",
        },
        prompt: {
          ar: "كم بايتًا مفتاح 128 بت؟ وكم حرف Hex لبصمة SHA-256؟ ولماذا؟",
          en: "How many bytes is a 128-bit key? How many hex characters in a SHA-256 fingerprint, and why?",
        },
        requirements: {
          ar: [
            "اشرح القسمة على 8 والضرب في 2.",
          ],
          en: [
            "Explain dividing by 8 and multiplying by 2.",
          ],
        },
        hint: {
          ar: "كل بايت حرفا Hex.",
          en: "Each byte is two hex characters.",
        },
      },
    ],
    takeawaysAr: [
      "التشفير يعمل على بايتات UTF-8 لا على الحروف.",
      "الترميز شكل بلا مفتاح؛ التشفير حماية بمفتاح.",
      "256 بت = 32 بايتًا = 64 حرف Hex.",
      "Hex للمقارنة، وBase64 للنقل النصي.",
    ],
    takeawaysEn: [
      "Cryptography works on UTF-8 bytes, not letters.",
      "Encoding is form without a key; encryption is protection with one.",
      "256 bits = 32 bytes = 64 hex characters.",
      "Hex for comparison, Base64 for text transport.",
    ],
    glossary: [
      {
        term: "Byte",
        termAr: "البايت",
        definition: {
          ar: "ثمانية بتات، وحدة البيانات الأساسية في الحاسوب.",
          en: "Eight bits, the basic data unit.",
        },
      },
      {
        term: "Encoding",
        termAr: "الترميز",
        definition: {
          ar: "تغيير شكل البيانات بلا مفتاح وقابل للعكس فورًا.",
          en: "Changing data form with no key, instantly reversible.",
        },
      },
      {
        term: "UTF-8",
        termAr: "ترميز يونيكود",
        definition: {
          ar: "طريقة قياسية لتحويل الحروف العالمية إلى بايتات.",
          en: "The standard way to turn world letters into bytes.",
        },
      },
      {
        term: "Base64",
        termAr: "ترميز قاعدة 64",
        definition: {
          ar: "تمثيل البايتات بأربعة أحرف آمنة لكل ثلاثة بايتات.",
          en: "Representing bytes as four safe characters per three bytes.",
        },
      },
    ],
    code: "import base64\nraw = \"سند\".encode(\"utf-8\")\nprint(raw.hex())\nprint(base64.b64encode(raw).decode())",
    quiz: [
      {
        questionAr: "هل Base64 تشفير؟",
        questionEn: "Is Base64 encryption?",
        optionsAr: [
          "نعم بمفتاح خفي",
          "لا، ترميز يعكس بلا مفتاح",
          "نعم إذا كان طويلًا",
          "نوع بصمة",
        ],
        optionsEn: [
          "Yes with a hidden key",
          "No, encoding reversible without a key",
          "Yes if long",
          "A kind of hash",
        ],
        answer: 1,
        explanationAr: "لا مفتاح في Base64 إطلاقًا.",
        explanationEn: "Base64 has no key at all.",
      },
      {
        questionAr: "مفتاح 256 بت يساوي:",
        questionEn: "A 256-bit key equals:",
        optionsAr: [
          "256 بايتًا",
          "64 بايتًا",
          "32 بايتًا",
          "16 بايتًا",
        ],
        optionsEn: [
          "256 bytes",
          "64 bytes",
          "32 bytes",
          "16 bytes",
        ],
        answer: 2,
        explanationAr: "256 ÷ 8 = 32.",
        explanationEn: "256 / 8 = 32.",
      },
      {
        questionAr: "لماذا نتفق على UTF-8 قبل البصمة؟",
        questionEn: "Why agree on UTF-8 before hashing?",
        optionsAr: [
          "لأنه أسرع دائمًا",
          "لأنه يشفر النص",
          "لأنه يختصر العربية",
          "لأن البصمة على البايتات وتختلف باختلاف الترميز",
        ],
        optionsEn: [
          "Because it is always faster",
          "Because it encrypts text",
          "Because it shortens Arabic",
          "Because hashing is over bytes, which differ by encoding",
        ],
        answer: 3,
        explanationAr: "بايتات مختلفة تعني بصمة مختلفة.",
        explanationEn: "Different bytes mean a different fingerprint.",
      },
      {
        questionAr: "أفضل تمثيل لنقل بيانات مشفرة داخل JSON هو غالبًا:",
        questionEn: "Best representation for encrypted data inside JSON is usually:",
        optionsAr: [
          "Base64",
          "Hex دائمًا",
          "نص عربي خام",
          "أرقام عشرية",
        ],
        optionsEn: [
          "Base64",
          "Always hex",
          "Raw Arabic text",
          "Decimal numbers",
        ],
        answer: 0,
        explanationAr: "Base64 أقصر وآمن نصيًا.",
        explanationEn: "Base64 is shorter and text-safe.",
      },
    ],
  },
  {
    slug: "classical-ciphers-kerckhoffs",
    titleAr: "الشيفرات الكلاسيكية (Classical Ciphers) ومبدأ كيركهوف (Kerckhoffs)",
    titleEn: "Classical ciphers and Kerckhoffs's principle",
    summaryAr: "من شيفرة قيصر إلى الاستبدال: لماذا انهارت الشيفرات القديمة أمام تحليل التكرار، ولماذا يجب أن تبقى الخوارزمية معلنة والمفتاح وحده سريًا.",
    summaryEn: "From Caesar to substitution: why old ciphers fell to frequency analysis, and why the algorithm must stay public with only the key secret.",
    duration: "55 دقيقة",
    source: "https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle",
    prerequisitesAr: [
      "البايتات والترميز والفرق عن التشفير.",
    ],
    prerequisitesEn: [
      "Bytes, encoding, and how they differ from encryption.",
    ],
    objectivesAr: [
      "تشفير وفك شيفرة قيصر (Caesar Cipher) يدويًا وبـPython.",
      "شرح تحليل التكرار (Frequency Analysis) ولماذا يكسر الاستبدال.",
      "صياغة مبدأ كيركهوف وتطبيقه على قرارات حديثة.",
      "التمييز بين مفتاح صغير يُخمن وخوارزمية سرية تنهار.",
      "ربط دروس التاريخ بتصميم الأنظمة اليوم.",
    ],
    objectivesEn: [
      "Encrypt and decrypt a Caesar cipher by hand and in Python.",
      "Explain frequency analysis and why it breaks substitution.",
      "State Kerckhoffs's principle and apply it to modern decisions.",
      "Distinguish a guessable small key from a secret algorithm that collapses.",
      "Connect history's lessons to today's system design.",
    ],
    explanationAr: [
      "شيفرة قيصر (Caesar Cipher) تُزيح كل حرف بعدد ثابت: A تصبح D بإزاحة 3. المفتاح هنا هو عدد الإزاحة، واحتمالاته 25 فقط، فيجرّبها المهاجم كلها في ثوانٍ. أول درس: فضاء مفاتيح (Key Space) صغير يعني كسرًا سهلًا مهما بدت الشيفرة ذكية.",
      "شيفرة الاستبدال (Substitution Cipher) تستبدل كل حرف بحرف آخر ثابت، واحتمالات مفاتيحها هائلة، لكنها انهارت أمام تحليل التكرار (Frequency Analysis): حرف e الأكثر شيوعًا في الإنجليزية يظهر بنفس النسبة في النص المشفر، فيتعرف المهاجم على الحروف من بصمتها الإحصائية.",
      "مبدأ كيركهوف (Kerckhoffs's Principle) من عام 1883: يجب أن يبقى النظام آمنًا حتى لو عرف المهاجم كل شيء عنه عدا المفتاح. الخوارزمية السرية تنهار عند أول تسريب، بينما المفتاح السري يمكن تغييره فورًا. لهذا AES وSHA-256 معلنة بالكامل اليوم.",
      "التاريخ يعلّم أيضًا أن الأنماط تتسرب: نفس الحرف يشفّر دائمًا بنفس الشكل في الاستبدال، فيرى المهاجم بنية الرسالة. التشفير الحديث يكسر الأنماط بعشوائية (Randomness) وأوضاع تشغيل (Modes) سنراها في وحدة AES.",
    ],
    explanationEn: [
      "The Caesar cipher shifts each letter by a fixed amount: A becomes D with shift 3. The key is the shift, with only 25 possibilities, so an attacker tries them all in seconds. First lesson: a small key space means easy breaking however clever the cipher looks.",
      "A substitution cipher replaces each letter with a fixed other letter; its key possibilities are huge, yet it fell to frequency analysis: e, the commonest English letter, appears at the same rate in ciphertext, so attackers identify letters by statistical fingerprint.",
      "Kerckhoffs's principle (1883): a system must stay secure even if the attacker knows everything except the key. A secret algorithm collapses at first leak, while a secret key can be changed instantly. That is why AES and SHA-256 are fully public today.",
      "History also teaches patterns leak: the same letter always encrypts identically in substitution, revealing message structure. Modern encryption breaks patterns with randomness and modes we will see in the AES unit.",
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
            "(1) نعرّف دالة caesar تأخذ نصًا وعدد إزاحة.",
            "(2) لكل حرف صغير: نزيحه داخل الأبجدية ونلفّ بعد z بعملية باقي القسمة %.",
            "(3) نشفّر hello sanad بإزاحة 3 فتصبح khoor vdqdg.",
            "(4) نفك بإزاحة سالبة ‎-3‎ فيعود النص الأصلي.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Define caesar taking text and a shift number.",
            "(2) For each lowercase letter: shift within the alphabet, wrapping after z with modulo %.",
            "(3) Encrypt hello sanad with shift 3, giving khoor vdqdg.",
            "(4) Decrypt with shift -3 and the original returns.",
          ],
        },
        code: {
          language: "python",
          snippet: "def caesar(text, shift):\n    return ''.join(chr((ord(c)-97+shift)%26+97) if c.islower() else c for c in text)\nprint(caesar(\"hello sanad\", 3))\nprint(caesar(\"khoor vdqdg\", -3))",
          explanation: {
            ar: "جرّب كل الإزاحات 1..25 على khoor vdqdg وستجد النص المقروء وحده الصحيح.",
            en: "Try all shifts 1..25 on khoor vdqdg; only the readable one is right.",
          },
          expectedOutput: "khoor vdqdg\nhello sanad",
        },
      },
      {
        title: {
          ar: "تحليل التكرار عمليًا",
          en: "Frequency analysis in practice",
        },
        paragraphs: {
          ar: [
            "في نص إنجليزي طويل، ترتيب الحروف شيوعًا معروف تقريبًا: e ثم t ثم a. عدّ حروف النص المشفر بالاستبدال وقارن الترتيب، وستبدأ الحروف تنكشف واحدًا واحدًا كأحجية كلمات متقاطعة.",
            "العربية لها بصمتها أيضًا: الألف واللام والميم من الأكثر شيوعًا. الدرس العام: أي تشفير يحفظ الأنماط الإحصائية يتسرب منه المحتوى.",
          ],
          en: [
            "In long English text, letter frequency order is roughly known: e, then t, then a. Count substitution ciphertext letters, compare the order, and letters reveal themselves one by one like a crossword.",
            "Arabic has its fingerprint too: alif, lam, and meem are among the commonest. General lesson: any cipher preserving statistical patterns leaks content.",
          ],
        },
        code: {
          language: "python",
          snippet: "from collections import Counter\ntext = \"khoor vdqdg khoor\"\nprint(Counter(text.replace(\" \", \"\")).most_common(3))",
          explanation: {
            ar: "عدّ الحروف يكشف الأكثر تكرارًا فورًا.",
            en: "Counting letters instantly reveals the most frequent.",
          },
          expectedOutput: "[('o', 4), ('k', 2), ('h', 2)]",
        },
      },
      {
        title: {
          ar: "من قيصر إلى اليوم: ما الذي تغيّر؟",
          en: "From Caesar to today: what changed?",
        },
        paragraphs: {
          ar: [
            "ثلاثة فروق جوهرية: مفاتيح ضخمة (256 بت) يستحيل تخمينها، عشوائية تجعل نفس الرسالة تشفّر بشكل مختلف كل مرة، وخوارزميات معلنة تنجو من هجمات العالم كله لعقود.",
            "ومع ذلك تبقى أخطاء البشر: مفتاح ضعيف أو إعادة استخدام أو تسريب. معظم اختراقات اليوم ليست كسر رياضيات بل كسر استخدام.",
          ],
          en: [
            "Three essential differences: huge keys (256 bits) impossible to guess, randomness making the same message encrypt differently each time, and public algorithms surviving worldwide attacks for decades.",
            "Yet human errors remain: weak keys, reuse, leaks. Most modern breaches break usage, not mathematics.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "شيفرة كلاسيكية أم حديثة؟",
          en: "Classical or modern cipher?",
        },
        headers: {
          ar: [
            "الخاصية",
            "قيصر/استبدال",
            "حديث AES-GCM",
          ],
          en: [
            "Property",
            "Caesar/substitution",
            "Modern AES-GCM",
          ],
        },
        rows: [
          {
            cellsAr: [
              "فضاء المفاتيح",
              "25 أو أنماط تتسرب",
              "2^256 احتمالًا",
            ],
            cellsEn: [
              "Key space",
              "25, or leaking patterns",
              "2^256 possibilities",
            ],
          },
          {
            cellsAr: [
              "نفس الرسالة مرتين",
              "نفس الشكل المشفر",
              "شكل مختلف كل مرة",
            ],
            cellsEn: [
              "Same message twice",
              "Same ciphertext",
              "Different every time",
            ],
          },
          {
            cellsAr: [
              "الخوارزمية",
              "سرية غالبًا",
              "معلنة ومُختبَرة",
            ],
            cellsEn: [
              "Algorithm",
              "Often secret",
              "Public and tested",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «خوارزميتي سرية إذن آمنة»",
          en: "Mistake: 'my algorithm is secret so it is safe'",
        },
        body: {
          ar: "تسريب واحد ينهي الأمان للأبد ولا يمكن تغيير الخوارزمية المنشورة؛ المفتاح وحده يُبدّل.",
          en: "One leak ends security forever and a shipped algorithm cannot change; only keys rotate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح قصير «ذكي»",
          en: "Mistake: a short 'clever' key",
        },
        body: {
          ar: "الذكاء لا يعوّض الاحتمالات؛ الحاسوب يجرّب الملايين في ثانية.",
          en: "Cleverness does not replace possibilities; computers try millions per second.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تشفير يحفظ الأنماط",
          en: "Mistake: pattern-preserving encryption",
        },
        body: {
          ar: "إذا تشابه المشفر تشابه الأصل، تسرّبت البنية كما في الاستبدال.",
          en: "If ciphertexts look alike, plaintexts did too—structure leaks as in substitution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكسر قيصر",
          en: "Exercise: break Caesar",
        },
        prompt: {
          ar: "النص khoor vdqdg مشفر بإزاحة مجهولة. جرّب كل الإزاحات واكتب النص الأصلي.",
          en: "khoor vdqdg is Caesar-encrypted with unknown shift. Try all shifts and write the plaintext.",
        },
        requirements: {
          ar: [
            "استخدم دالة الدرس في حلقة 1..25.",
          ],
          en: [
            "Use the lesson function in a 1..25 loop.",
          ],
        },
        hint: {
          ar: "النص المقروء وحده هو الجواب.",
          en: "Only the readable text is the answer.",
        },
        solution: {
          language: "python",
          code: "def caesar(t,s):\n    return ''.join(chr((ord(c)-97+s)%26+97) if c.islower() else c for c in t)\nfor s in range(26):\n    print(s, caesar(\"khoor vdqdg\", -s))",
          explanation: {
            ar: "عند الإزاحة 3 يظهر hello sanad.",
            en: "At shift 3, hello sanad appears.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طبّق كيركهوف",
          en: "Exercise: apply Kerckhoffs",
        },
        prompt: {
          ar: "شركة تخفي خوارزمية تشفيرها وتسوّقها كميزة أمان. اكتب نقدًا من ثلاث جمل بمبدأ كيركهوف.",
          en: "A company hides its cipher algorithm and markets it as a security feature. Write a three-sentence critique using Kerckhoffs.",
        },
        requirements: {
          ar: [
            "اذكر التسريب وتغيير المفتاح والاختبار العلني.",
          ],
          en: [
            "Mention leakage, key rotation, and public testing.",
          ],
        },
        hint: {
          ar: "ماذا يحدث يوم يتسرب الكود؟",
          en: "What happens the day code leaks?",
        },
      },
    ],
    takeawaysAr: [
      "فضاء مفاتيح صغير يُكسر بالتخمين الشامل.",
      "الأنماط الإحصائية تتسرب من الاستبدال.",
      "كيركهوف: الخوارزمية معلنة والمفتاح وحده سري.",
      "الحديث: مفاتيح ضخمة وعشوائية واختبار علني.",
    ],
    takeawaysEn: [
      "A small key space falls to brute force.",
      "Statistical patterns leak from substitution.",
      "Kerckhoffs: algorithm public, only the key secret.",
      "Modern: huge keys, randomness, public testing.",
    ],
    glossary: [
      {
        term: "Caesar Cipher",
        termAr: "شيفرة قيصر",
        definition: {
          ar: "إزاحة كل حرف بعدد ثابت داخل الأبجدية.",
          en: "Shifting each letter by a fixed amount in the alphabet.",
        },
      },
      {
        term: "Frequency Analysis",
        termAr: "تحليل التكرار",
        definition: {
          ar: "كسر الاستبدال بمقارنة شيوع الحروف.",
          en: "Breaking substitution by comparing letter frequencies.",
        },
      },
      {
        term: "Kerckhoffs's Principle",
        termAr: "مبدأ كيركهوف",
        definition: {
          ar: "الأمان في المفتاح لا في سرية الخوارزمية.",
          en: "Security in the key, not algorithm secrecy.",
        },
      },
      {
        term: "Key Space",
        termAr: "فضاء المفاتيح",
        definition: {
          ar: "عدد المفاتيح الممكنة كلها.",
          en: "The total number of possible keys.",
        },
      },
    ],
    code: "def caesar(text, shift):\n    return ''.join(chr((ord(c)-97+shift)%26+97) if c.islower() else c for c in text)\nprint(caesar(\"attack at dawn\", 5))",
    quiz: [
      {
        questionAr: "كم مفتاحًا ممكنًا لشيفرة قيصر الإنجليزية؟",
        questionEn: "How many possible keys does English Caesar have?",
        optionsAr: [
          "256",
          "26!‎",
          "25",
          "2^128",
        ],
        optionsEn: [
          "256",
          "26!",
          "25",
          "2^128",
        ],
        answer: 2,
        explanationAr: "إزاحات 1..25 فقط.",
        explanationEn: "Only shifts 1..25.",
      },
      {
        questionAr: "ما الذي كسر شيفرة الاستبدال؟",
        questionEn: "What broke the substitution cipher?",
        optionsAr: [
          "تخمين كل المفاتيح",
          "سرقة المفتاح دائمًا",
          "طول الرسالة",
          "تحليل تكرار الحروف",
        ],
        optionsEn: [
          "Trying every key",
          "Always stealing the key",
          "Message length",
          "Letter frequency analysis",
        ],
        answer: 3,
        explanationAr: "البصمة الإحصائية للحروف تتسرب.",
        explanationEn: "Letters' statistical fingerprint leaks.",
      },
      {
        questionAr: "مبدأ كيركهوف يقول إن السر يجب أن يكون في:",
        questionEn: "Kerckhoffs says the secret must live in:",
        optionsAr: [
          "المفتاح وحده",
          "الخوارزمية",
          "اسم الشركة",
          "طول الرسالة",
        ],
        optionsEn: [
          "The key alone",
          "The algorithm",
          "The company name",
          "Message length",
        ],
        answer: 0,
        explanationAr: "المفتاح يُبدّل، الخوارزمية المنشورة لا.",
        explanationEn: "Keys rotate; shipped algorithms do not.",
      },
      {
        questionAr: "نفس الرسالة مشفرة مرتين بشكل مختلف يحتاج:",
        questionEn: "The same message encrypting differently twice needs:",
        optionsAr: [
          "مفتاحًا أطول فقط",
          "عشوائية في كل عملية",
          "أبجدية أكبر",
          "ضغطًا قبل التشفير",
        ],
        optionsEn: [
          "Only a longer key",
          "Randomness in each operation",
          "A bigger alphabet",
          "Compression first",
        ],
        answer: 1,
        explanationAr: "العشوائية تكسر تطابق الأنماط.",
        explanationEn: "Randomness breaks pattern matching.",
      },
    ],
  },
  {
    slug: "randomness-entropy-secrets",
    titleAr: "العشوائية والإنتروبيا (Randomness & Entropy): قلب كل مفتاح",
    titleEn: "Randomness and entropy: the heart of every key",
    summaryAr: "المفتاح القوي يولد من عشوائية حقيقية: تفهم الإنتروبيا (Entropy)، والفرق القاتل بين random وsecrets في Python، وتولّد مفاتيح ورموزًا آمنة.",
    summaryEn: "A strong key is born from real randomness: understand entropy, the fatal difference between Python's random and secrets, and generate secure keys and tokens.",
    duration: "55 دقيقة",
    source: "https://docs.python.org/3/library/secrets.html",
    prerequisitesAr: [
      "الشيفرات الكلاسيكية ومبدأ كيركهوف.",
    ],
    prerequisitesEn: [
      "Classical ciphers and Kerckhoffs's principle.",
    ],
    objectivesAr: [
      "تعريف الإنتروبيا (Entropy) وقياسها بالبت.",
      "التمييز بين مولّد عشوائية آمن تشفيريًا (CSPRNG) وعادي.",
      "توليد مفاتيح ورموز بـsecrets في Python.",
      "حساب إنتروبيا كلمات المرور والرموز.",
      "تجنب البذور (Seeds) المتوقعة كالوقت.",
    ],
    objectivesEn: [
      "Define entropy and measure it in bits.",
      "Distinguish a cryptographically secure PRNG from an ordinary one.",
      "Generate keys and tokens with Python's secrets.",
      "Compute entropy of passwords and tokens.",
      "Avoid predictable seeds like the clock.",
    ],
    explanationAr: [
      "الإنتروبيا (Entropy) قياس عدم القدرة على التوقع بالبت: عملة عادلة بت واحد، ومفتاح 256 بت مولّد عشوائيًا حقًا له 256 بت إنتروبيا. الأمان الحقيقي يساوي الإنتروبيا الفعلية لا طول الشكل؛ مفتاح طويل مولّد من كلمة ضعيفة ضعيف.",
      "الحاسوب حتمي بطبيعته، فيجمع نظام التشغيل عشوائية من ضجيج العتاد والتوقيتات في مولّد آمن تشفيريًا (CSPRNG). مكتبة secrets في Python تقرأ منه، بينما random مصممة للمحاكاة والألعاب وقابلة للتنبؤ إذا عُرفت حالتها.",
      "أخطاء تاريخية كلفت كثيرًا: بذرة (Seed) من ساعة النظام تعني أن المهاجم يجرّب ثواني اليوم فقط، ومولّد ضعيف في متصفح قديم جعل مفاتيح كاملة قابلة لإعادة التوليد. القاعدة: عشوائية الأمن من نظام التشغيل دائمًا عبر مكتبة معروفة.",
      "الرموز (Tokens) للجلسات وإعادة تعيين كلمة المرور تحتاج إنتروبيا عالية أيضًا: 32 بايتًا عشوائيًا (256 بت) معيار مريح. وتُقارن الرموز بمقارنة ثابتة الزمن (Constant-Time Comparison) حتى لا يتسرب التطابق الجزئي من التوقيت.",
    ],
    explanationEn: [
      "Entropy measures unpredictability in bits: a fair coin is one bit; a truly random 256-bit key has 256 bits of entropy. Real security equals actual entropy, not apparent length; a long key derived from a weak word is weak.",
      "Computers are deterministic, so the OS gathers randomness from hardware noise and timings into a cryptographically secure PRNG (CSPRNG). Python's secrets reads from it, while random is built for simulation and games and is predictable if its state is known.",
      "Historical mistakes cost dearly: seeding from the system clock means attackers try only the day's seconds; a weak generator in an old browser made whole keys reproducible. Rule: security randomness always from the OS via a known library.",
      "Session and password-reset tokens also need high entropy: 32 random bytes (256 bits) is a comfortable standard. Tokens are compared in constant time so partial matches do not leak through timing.",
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
            "(1) نستورد secrets، مكتبة العشوائية الآمنة.",
            "(2) نولّد 32 بايتًا عشوائيًا من نظام التشغيل: مفتاح 256 بت.",
            "(3) نطبع الطول وأول المفتاح سداسيًا؛ سيختلف عندك كل مرة وهذا هو المقصود.",
            "(4) رمز آمن للروابط من 16 بايتًا عشوائيًا.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import secrets, the secure randomness library.",
            "(2) Generate 32 random bytes from the OS: a 256-bit key.",
            "(3) Print length and key start in hex; yours differs every run—that is the point.",
            "(4) A URL-safe token from 16 random bytes.",
          ],
        },
        code: {
          language: "python",
          snippet: "import secrets\nkey = secrets.token_bytes(32)\nprint(len(key), key.hex()[:16] + \"...\")\nprint(secrets.token_urlsafe(16))",
          explanation: {
            ar: "المخرجات عشوائية بطبيعتها فلا تطابق حرفيًا؛ الثابت هو الطول والشكل. شغّله مرتين وقارن.",
            en: "Output is random by nature so never matches literally; length and form are constant. Run twice and compare.",
          },
          expectedOutput: "32 <random 16 hex chars>...\n<random urlsafe token>",
        },
      },
      {
        title: {
          ar: "random ضد secrets: فرق قاتل",
          en: "random vs secrets: a fatal difference",
        },
        paragraphs: {
          ar: [
            "وحدة random في Python تستخدم خوارزمية Mersenne Twister السريعة للمحاكاة؛ من يرى مخرجات كافية يعيد بناء حالتها ويتنبأ بالمستقبل كله. استخدامها لمفتاح أو رمز جلسة ثغرة كاملة.",
            "secrets بالمقابل تقرأ من مولّد نظام التشغيل الآمن (getrandom في Linux وBCrypt في Windows) المصمم ضد التنبؤ حتى مع رؤية مخرجات سابقة.",
          ],
          en: [
            "Python's random uses the fast Mersenne Twister for simulation; whoever sees enough output rebuilds its state and predicts the entire future. Using it for a key or session token is a complete vulnerability.",
            "secrets instead reads the OS secure generator (getrandom on Linux, BCrypt on Windows), designed against prediction even after seeing past outputs.",
          ],
        },
        code: {
          language: "python",
          snippet: "import secrets, string\nalphabet = string.ascii_letters + string.digits\npassword = ''.join(secrets.choice(alphabet) for _ in range(16))\nprint(len(password))",
          explanation: {
            ar: "كلمة مرور مولّدة آمنًا من 16 حرفًا؛ المحتوى عشوائي والطول ثابت.",
            en: "A securely generated 16-character password; content random, length fixed.",
          },
          expectedOutput: "16",
        },
      },
      {
        title: {
          ar: "حساب الإنتروبيا بيدك",
          en: "Computing entropy by hand",
        },
        paragraphs: {
          ar: [
            "إنتروبيا اختيار عشوائي منتظم = log2(عدد الاحتمالات). رمز من 6 أرقام: مليون احتمال ≈ 20 بت فقط، فيُحمى بمحاولات محدودة وانتهاء سريع لا بقوته. كلمة من قاموس 10000 كلمة ≈ 13.3 بت، وأربع كلمات عشوائية ≈ 53 بت.",
            "لذلك عبارة مرور (Passphrase) من كلمات عشوائية طويلة وسهلة التذكر أقوى من كلمة قصيرة معقدة الشكل يختارها الإنسان بأنماط متوقعة.",
          ],
          en: [
            "Entropy of a uniform random choice = log2(possibilities). A 6-digit code: a million possibilities ≈ 20 bits, protected by limited attempts and fast expiry, not strength. One word from a 10,000-word dictionary ≈ 13.3 bits; four random words ≈ 53 bits.",
            "Hence a passphrase of random words, long and memorable, beats a short complex-looking human-chosen password with predictable patterns.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "من أين تأتي العشوائية؟",
          en: "Where does randomness come from?",
        },
        headers: {
          ar: [
            "المصدر",
            "آمن للأمن؟",
            "الاستخدام",
          ],
          en: [
            "Source",
            "Secure?",
            "Use",
          ],
        },
        rows: [
          {
            cellsAr: [
              "secrets / نظام التشغيل",
              "نعم",
              "مفاتيح ورموز",
            ],
            cellsEn: [
              "secrets / OS",
              "Yes",
              "Keys and tokens",
            ],
          },
          {
            cellsAr: [
              "random في Python",
              "لا",
              "محاكاة وألعاب",
            ],
            cellsEn: [
              "Python random",
              "No",
              "Simulation, games",
            ],
          },
          {
            cellsAr: [
              "الوقت الحالي كبذرة",
              "لا أبدًا",
              "لا شيء أمني",
            ],
            cellsEn: [
              "Current time as seed",
              "Never",
              "Nothing security-related",
            ],
          },
          {
            cellsAr: [
              "رمي عملة بشرية",
              "بطيء وغير منتظم",
              "تعليم فقط",
            ],
            cellsEn: [
              "Human coin flips",
              "Slow, biased",
              "Teaching only",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: random للمفاتيح والرموز",
          en: "Mistake: random for keys and tokens",
        },
        body: {
          ar: "قابلة للتنبؤ من مخرجاتها؛ استخدم secrets دائمًا للأمن.",
          en: "Predictable from its outputs; always use secrets for security.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بذرة من الوقت",
          en: "Mistake: seeding from the clock",
        },
        body: {
          ar: "المهاجم يجرّب نافذة زمنية صغيرة ويعيد توليد مفتاحك.",
          en: "Attackers try a small time window and regenerate your key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمز قصير بلا حدود محاولات",
          en: "Mistake: short code with unlimited attempts",
        },
        body: {
          ar: "رمز 6 أرقام يحتاج انتهاءً سريعًا وحد محاولات، وإلا خُمّن.",
          en: "A 6-digit code needs fast expiry and attempt limits, or it gets guessed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مولّد رموز جلسة",
          en: "Exercise: session token generator",
        },
        prompt: {
          ar: "اكتب دالة تولّد رمز جلسة 32 بايتًا آمنًا للروابط واطبع طوله مرتين.",
          en: "Write a function generating a 32-byte URL-safe session token and print its length twice.",
        },
        requirements: {
          ar: [
            "استخدم secrets.token_urlsafe.",
            "تحقق أن الرمزين مختلفان.",
          ],
          en: [
            "Use secrets.token_urlsafe.",
            "Verify the two tokens differ.",
          ],
        },
        hint: {
          ar: "32 بايتًا تعطي نحو 43 حرفًا.",
          en: "32 bytes give about 43 characters.",
        },
        solution: {
          language: "python",
          code: "import secrets\nfor _ in range(2):\n    t = secrets.token_urlsafe(32)\n    print(len(t))",
          explanation: {
            ar: "طول ثابت ومحتوى مختلف كل مرة.",
            en: "Fixed length, different content each time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب الإنتروبيا",
          en: "Exercise: compute entropy",
        },
        prompt: {
          ar: "احسب إنتروبيا: (1) رقم سري 4 أرقام، (2) خمس كلمات من قاموس 7776 كلمة.",
          en: "Compute entropy: (1) a 4-digit PIN, (2) five words from a 7,776-word dictionary.",
        },
        requirements: {
          ar: [
            "استخدم log2 واعرض النتيجة بالبت.",
          ],
          en: [
            "Use log2 and show bits.",
          ],
        },
        hint: {
          ar: "log2(10000) و5×log2(7776).",
          en: "log2(10000) and 5×log2(7776).",
        },
      },
    ],
    takeawaysAr: [
      "الإنتروبيا الفعلية هي الأمان، لا طول الشكل.",
      "secrets للأمن وrandom للمحاكاة فقط.",
      "لا بذور من الوقت ولا مولّدات منزلية.",
      "رموز الجلسات 32 بايتًا عشوائيًا معيار مريح.",
    ],
    takeawaysEn: [
      "Actual entropy is the security, not apparent length.",
      "secrets for security, random only for simulation.",
      "No clock seeds, no homemade generators.",
      "32 random bytes is a comfortable session-token standard.",
    ],
    glossary: [
      {
        term: "Entropy",
        termAr: "الإنتروبيا",
        definition: {
          ar: "قياس عدم القدرة على التوقع بالبت.",
          en: "Unpredictability measured in bits.",
        },
      },
      {
        term: "CSPRNG",
        termAr: "مولّد عشوائية آمن تشفيريًا",
        definition: {
          ar: "مولّد نظام تشغيل لا يُتنبأ بمخرجاته.",
          en: "An OS generator whose outputs cannot be predicted.",
        },
      },
      {
        term: "Seed",
        termAr: "البذرة",
        definition: {
          ar: "قيمة بدء مولّد عشوائي؛ المتوقعة منها تدمر الأمان.",
          en: "A generator's starting value; predictable seeds destroy security.",
        },
      },
      {
        term: "Token",
        termAr: "الرمز",
        definition: {
          ar: "قيمة عشوائية سرية للجلسة أو إعادة التعيين.",
          en: "A secret random value for sessions or resets.",
        },
      },
    ],
    code: "import secrets\n# مفتاح ورمز آمنان من نظام التشغيل\nkey = secrets.token_bytes(32)\ntoken = secrets.token_urlsafe(32)\nprint(len(key), len(token))",
    quiz: [
      {
        questionAr: "أي مكتبة Python للمفاتيح؟",
        questionEn: "Which Python library for keys?",
        optionsAr: [
          "random",
          "time",
          "math",
          "secrets",
        ],
        optionsEn: [
          "random",
          "time",
          "math",
          "secrets",
        ],
        answer: 3,
        explanationAr: "secrets تقرأ مولّد نظام التشغيل الآمن.",
        explanationEn: "secrets reads the OS secure generator.",
      },
      {
        questionAr: "إنتروبيا رمز من 6 أرقام تقريبًا:",
        questionEn: "Entropy of a 6-digit code is about:",
        optionsAr: [
          "20 بت",
          "60 بت",
          "6 بت",
          "256 بت",
        ],
        optionsEn: [
          "20 bits",
          "60 bits",
          "6 bits",
          "256 bits",
        ],
        answer: 0,
        explanationAr: "log2(1,000,000) ≈ 20.",
        explanationEn: "log2(1,000,000) ≈ 20.",
      },
      {
        questionAr: "لماذا بذرة الوقت خطيرة؟",
        questionEn: "Why is a clock seed dangerous?",
        optionsAr: [
          "الوقت بطيء",
          "المهاجم يجرّب نافذة زمنية صغيرة",
          "الساعة غير دقيقة",
          "البذرة طويلة",
        ],
        optionsEn: [
          "Time is slow",
          "Attackers try a small time window",
          "Clocks are inaccurate",
          "The seed is long",
        ],
        answer: 1,
        explanationAr: "احتمالات الثواني قليلة جدًا.",
        explanationEn: "Seconds offer very few possibilities.",
      },
      {
        questionAr: "مفتاح 256 بت مولّد من كلمة ضعيفة أمانه:",
        questionEn: "A 256-bit key derived from a weak word is as strong as:",
        optionsAr: [
          "256 بت كاملة",
          "طول المفتاح",
          "إنتروبيا الكلمة الضعيفة",
          "سرعة الجهاز",
        ],
        optionsEn: [
          "Full 256 bits",
          "Key length",
          "The weak word's entropy",
          "Device speed",
        ],
        answer: 2,
        explanationAr: "الأمان يساوي الإنتروبيا الفعلية للمدخل.",
        explanationEn: "Security equals the input's actual entropy.",
      },
    ],
  },
  {
    slug: "hash-functions-sha256",
    titleAr: "دوال البصمة (Hash Functions): SHA-256 والسلامة",
    titleEn: "Hash functions: SHA-256 and integrity",
    summaryAr: "بصمة أحادية الاتجاه لأي بيانات: خصائصها الثلاث، تأثير الانهيار (Avalanche)، لماذا مات MD5 وSHA-1، واستخدامات السلامة والتحقق من التنزيلات.",
    summaryEn: "A one-way fingerprint for any data: its three properties, the avalanche effect, why MD5 and SHA-1 died, and integrity uses like download verification.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final",
    prerequisitesAr: [
      "العشوائية والإنتروبيا.",
    ],
    prerequisitesEn: [
      "Randomness and entropy.",
    ],
    objectivesAr: [
      "شرح خصائص البصمة: أحادية الاتجاه ومقاومة التصادم والصورة الثانية.",
      "ملاحظة تأثير الانهيار بتغيير حرف واحد.",
      "التحقق من سلامة ملف منزّل ببصمة منشورة.",
      "شرح لماذا MD5 وSHA-1 غير آمنتين اليوم.",
      "التمييز بين بصمة عادية وبصمة كلمات مرور بطيئة.",
    ],
    objectivesEn: [
      "Explain hash properties: one-way, collision and second-preimage resistance.",
      "Observe the avalanche effect by changing one character.",
      "Verify a downloaded file against a published hash.",
      "Explain why MD5 and SHA-1 are insecure today.",
      "Distinguish a plain hash from a slow password hash.",
    ],
    explanationAr: [
      "دالة البصمة (Hash Function) تحوّل أي بيانات مهما طالت إلى بصمة ثابتة الطول: SHA-256 تعطي 256 بت دائمًا. نفس المدخل يعطي نفس البصمة، ولا يوجد مفتاح، ولا طريق عملي للعودة من البصمة إلى الأصل؛ لهذا تسمى أحادية الاتجاه (One-Way).",
      "ثلاث خصائص أمنية: مقاومة الصورة الأولى (Preimage) ألا تجد مدخلًا لبصمة معطاة، ومقاومة الصورة الثانية (Second Preimage) ألا تجد مدخلًا آخر بنفس بصمة ملف معطى، ومقاومة التصادم (Collision Resistance) ألا تجد أي مدخلين مختلفين ببصمة واحدة. التصادم أسهل هجومًا بفضل مفارقة عيد الميلاد (Birthday Paradox).",
      "تأثير الانهيار (Avalanche Effect): تغيير بت واحد في المدخل يقلب نحو نصف بتات البصمة عشوائيًا، فلا تشابه بين بصمتي رسالتين متقاربتين. هذا ما يجعل البصمة كاشفة لأي تعديل مهما صغُر.",
      "MD5 وSHA-1 ماتتا بتصادمات عملية منشورة، فلا تستخدمهما للأمن أبدًا؛ البدائل SHA-256 وSHA-3 وBLAKE2. وتنبيه مهم: البصمة السريعة ممتازة لسلامة الملفات لكنها خطيرة لكلمات المرور، لأن المهاجم يجرّب مليارات التخمينات؛ لكلمات المرور دوال بطيئة خاصة في درس لاحق.",
    ],
    explanationEn: [
      "A hash function turns any data, however long, into a fixed-length fingerprint: SHA-256 always gives 256 bits. Same input, same fingerprint; no key; and no practical way back from fingerprint to original—hence one-way.",
      "Three security properties: preimage resistance—cannot find an input for a given hash; second-preimage—cannot find another input matching a given file's hash; collision resistance—cannot find any two different inputs with one hash. Collisions are easiest thanks to the birthday paradox.",
      "The avalanche effect: flipping one input bit flips about half the hash bits randomly, so similar messages have unrelated fingerprints. That makes hashes reveal any change, however small.",
      "MD5 and SHA-1 died by published practical collisions; never use them for security. Alternatives: SHA-256, SHA-3, BLAKE2. Important: fast hashes are great for file integrity but dangerous for passwords, since attackers try billions of guesses; passwords need slow dedicated functions in a later lesson.",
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
            "(2) بصمة كلمة sanad.",
            "(3) بصمة sanad مع علامة تعجب: حرف واحد إضافي.",
            "(4) نطبع أول 16 حرفًا من كل بصمة للمقارنة.",
            "(5) لاحظ: لا تشابه إطلاقًا رغم تقارب المدخلين، هذا الانهيار.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import hashlib.",
            "(2) Fingerprint of sanad.",
            "(3) Fingerprint of sanad with an exclamation mark: one extra character.",
            "(4) Print the first 16 characters of each for comparison.",
            "(5) Notice: no similarity despite close inputs—the avalanche.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hashlib\na = hashlib.sha256(b\"sanad\").hexdigest()\nb = hashlib.sha256(b\"sanad!\").hexdigest()\nprint(a[:16])\nprint(b[:16])",
          explanation: {
            ar: "غيّر أي حرف وستقفز البصمة كلها. هكذا تُكشف التعديلات الصغيرة.",
            en: "Change any character and the whole fingerprint jumps. That is how small edits are caught.",
          },
          expectedOutput: "19a5c3071a07e25b\n4b1bb9d2622758a2",
        },
      },
      {
        title: {
          ar: "التحقق من تنزيل عمليًا",
          en: "Verifying a download in practice",
        },
        paragraphs: {
          ar: [
            "تنشر المشاريع بصمة SHA-256 لملفاتها؛ بعد التنزيل احسب بصمة ملفك وقارنها بالمنشورة من مصدر موثوق. تطابق يعني أن الملف لم يتغير أو يتلف في الطريق، واختلاف يعني توقف ولا تثبّت.",
            "احذر: إذا جاءت البصمة من نفس الصفحة المخترقة التي جاء منها الملف، فقد يبدّل المهاجم الاثنين. البصمة الموثوقة تأتي بقناة مستقلة أو توقيع رقمي.",
          ],
          en: [
            "Projects publish SHA-256 hashes of their files; after downloading, hash your file and compare with the published value from a trusted source. A match means unchanged and uncorrupted; a mismatch means stop, do not install.",
            "Beware: if the hash came from the same compromised page as the file, an attacker can swap both. A trusted hash arrives via an independent channel or a digital signature.",
          ],
        },
        code: {
          language: "bash",
          snippet: "sha256sum downloaded.iso\n# قارن الناتج بالبصمة المنشورة رسميًا",
          explanation: {
            ar: "أداة sha256sum في Linux تحسب بصمة الملف كاملًا.",
            en: "sha256sum on Linux hashes the whole file.",
          },
          expectedOutput: "<64 hex chars>  downloaded.iso",
        },
      },
      {
        title: {
          ar: "مفارقة عيد الميلاد ولماذا 256 بت؟",
          en: "The birthday paradox and why 256 bits?",
        },
        paragraphs: {
          ar: [
            "في غرفة 23 شخصًا احتمال تشابه عيدي ميلاد يتجاوز النصف. بنفس الرياضيات، إيجاد تصادم لبصمة n بت يحتاج نحو 2^(n/2) محاولة لا 2^n. لذلك SHA-256 بمقاومة تصادم 128 بت فعليًا، وهو هامش أمان ضخم.",
            "لهذا لا تُستخدم بصمات 128 بت مثل MD5 للأمن حتى لو لم تُكسر، فهامشها 64 بت فقط قبل أي هجوم ذكي.",
          ],
          en: [
            "In a room of 23 people, a shared birthday is more likely than not. By the same math, finding a collision for an n-bit hash needs about 2^(n/2) tries, not 2^n. So SHA-256 offers effectively 128-bit collision resistance—a huge safety margin.",
            "That is why 128-bit hashes like MD5 are not used for security even unbroken: only a 64-bit margin before any clever attack.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أي بصمة لأي عمل؟",
          en: "Which hash for which job?",
        },
        headers: {
          ar: [
            "المهمة",
            "الاختيار",
            "لماذا",
          ],
          en: [
            "Task",
            "Choice",
            "Why",
          ],
        },
        rows: [
          {
            cellsAr: [
              "سلامة ملف منزّل",
              "SHA-256",
              "سريعة ومقاومة تصادم",
            ],
            cellsEn: [
              "Download integrity",
              "SHA-256",
              "Fast, collision-resistant",
            ],
          },
          {
            cellsAr: [
              "بصمة كلمة مرور",
              "Argon2/bcrypt بطيئة",
              "تُبطئ التخمين",
            ],
            cellsEn: [
              "Password storage",
              "Slow Argon2/bcrypt",
              "Slows guessing",
            ],
          },
          {
            cellsAr: [
              "مجموع اختباري سريع غير أمني",
              "CRC32",
              "كشف تلف فقط",
            ],
            cellsEn: [
              "Quick non-security checksum",
              "CRC32",
              "Corruption detection only",
            ],
          },
          {
            cellsAr: [
              "أي أمن بـMD5/SHA-1",
              "ممنوع",
              "تصادمات عملية منشورة",
            ],
            cellsEn: [
              "Any security with MD5/SHA-1",
              "Forbidden",
              "Published practical collisions",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: MD5 أو SHA-1 للأمن",
          en: "Mistake: MD5 or SHA-1 for security",
        },
        body: {
          ar: "تصادمات عملية منشورة؛ استخدم SHA-256 أو SHA-3.",
          en: "Practical collisions are published; use SHA-256 or SHA-3.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: SHA-256 وحده لكلمات المرور",
          en: "Mistake: plain SHA-256 for passwords",
        },
        body: {
          ar: "سريعة جدًا فيجرّب المهاجم مليارات التخمينات؛ استخدم Argon2.",
          en: "Too fast—attackers try billions of guesses; use Argon2.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بصمة من نفس مصدر الملف المشبوه",
          en: "Mistake: hash from the same suspicious source",
        },
        body: {
          ar: "من يبدّل الملف يبدّل البصمة؛ تحقق بقناة مستقلة أو توقيع.",
          en: "Whoever swaps the file swaps the hash; verify independently or by signature.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحقق من ملف",
          en: "Exercise: verify a file",
        },
        prompt: {
          ar: "أنشئ ملفًا نصيًا، احسب بصمته بـsha256sum أو Python، ثم عدّل حرفًا وأعد الحساب.",
          en: "Create a text file, hash it with sha256sum or Python, then change one character and rehash.",
        },
        requirements: {
          ar: [
            "سجّل البصمتين وقارن عدد الحروف المختلفة.",
          ],
          en: [
            "Record both hashes and compare differing characters.",
          ],
        },
        hint: {
          ar: "استخدم hashlib على بايتات الملف.",
          en: "Use hashlib on the file bytes.",
        },
        solution: {
          language: "python",
          code: "import hashlib\ndata = open(\"note.txt\",\"rb\").read()\nprint(hashlib.sha256(data).hexdigest())",
          explanation: {
            ar: "بصمة الملف كاملًا مهما كان حجمه.",
            en: "The whole file's fingerprint whatever its size.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر البصمة",
          en: "Exercise: choose the hash",
        },
        prompt: {
          ar: "اختر وعلّل: (1) التحقق من صورة نظام، (2) تخزين كلمات مرور، (3) كشف تلف شبكي سريع.",
          en: "Choose and justify: (1) verifying an OS image, (2) storing passwords, (3) quick network corruption check.",
        },
        requirements: {
          ar: [
            "ارجع لجدول الدرس.",
          ],
          en: [
            "Use the lesson table.",
          ],
        },
        hint: {
          ar: "سرعة أم بطء مقصود؟",
          en: "Speed or deliberate slowness?",
        },
      },
    ],
    takeawaysAr: [
      "البصمة أحادية الاتجاه وثابتة الطول وبلا مفتاح.",
      "الانهيار: بت واحد يقلب نصف البصمة.",
      "MD5 وSHA-1 ميتتان أمنيًا؛ SHA-256 المعيار.",
      "البصمة السريعة للملفات، والبطيئة لكلمات المرور.",
    ],
    takeawaysEn: [
      "A hash is one-way, fixed-length, and keyless.",
      "Avalanche: one bit flips half the hash.",
      "MD5 and SHA-1 are dead for security; SHA-256 is the standard.",
      "Fast hashes for files, slow ones for passwords.",
    ],
    glossary: [
      {
        term: "Hash Function",
        termAr: "دالة البصمة",
        definition: {
          ar: "تحويل أي بيانات إلى بصمة ثابتة أحادية الاتجاه.",
          en: "Turning any data into a fixed one-way fingerprint.",
        },
      },
      {
        term: "Collision",
        termAr: "التصادم",
        definition: {
          ar: "مدخلان مختلفان ببصمة واحدة.",
          en: "Two different inputs with one fingerprint.",
        },
      },
      {
        term: "Avalanche Effect",
        termAr: "تأثير الانهيار",
        definition: {
          ar: "تغيير صغير في المدخل يقلب نصف البصمة.",
          en: "A small input change flips half the hash.",
        },
      },
      {
        term: "Birthday Paradox",
        termAr: "مفارقة عيد الميلاد",
        definition: {
          ar: "التصادم يظهر أسرع بكثير مما نتوقع حدسيًا.",
          en: "Collisions appear far sooner than intuition suggests.",
        },
      },
    ],
    code: "import hashlib\n# بصمة ملف بقراءة متدفقة للملفات الكبيرة\nh = hashlib.sha256()\nwith open(\"note.txt\", \"rb\") as f:\n    for chunk in iter(lambda: f.read(8192), b\"\"):\n        h.update(chunk)\nprint(h.hexdigest())",
    quiz: [
      {
        questionAr: "بصمة SHA-256 طولها دائمًا:",
        questionEn: "A SHA-256 hash is always:",
        optionsAr: [
          "256 بت",
          "بطول المدخل",
          "128 بت",
          "512 بت",
        ],
        optionsEn: [
          "256 bits",
          "Input length",
          "128 bits",
          "512 bits",
        ],
        answer: 0,
        explanationAr: "ثابتة الطول مهما كان المدخل.",
        explanationEn: "Fixed length whatever the input.",
      },
      {
        questionAr: "تغيير حرف واحد في المدخل:",
        questionEn: "Changing one input character:",
        optionsAr: [
          "يغيّر حرفًا واحدًا في البصمة",
          "يقلب نحو نصف بتات البصمة",
          "لا يغيّر البصمة",
          "يطيل البصمة",
        ],
        optionsEn: [
          "Changes one hash character",
          "Flips about half the hash bits",
          "Leaves the hash unchanged",
          "Lengthens the hash",
        ],
        answer: 1,
        explanationAr: "هذا تأثير الانهيار.",
        explanationEn: "That is the avalanche effect.",
      },
      {
        questionAr: "لماذا لا نستخدم MD5 للأمن؟",
        questionEn: "Why not MD5 for security?",
        optionsAr: [
          "بطيئة جدًا",
          "طويلة جدًا",
          "تصادمات عملية منشورة",
          "تحتاج مفتاحًا",
        ],
        optionsEn: [
          "Too slow",
          "Too long",
          "Published practical collisions",
          "Needs a key",
        ],
        answer: 2,
        explanationAr: "وُجدت مداخل مختلفة ببصمة MD5 واحدة عمليًا.",
        explanationEn: "Different inputs with one MD5 hash were found in practice.",
      },
      {
        questionAr: "بصمة كلمات المرور يجب أن تكون:",
        questionEn: "Password hashing must be:",
        optionsAr: [
          "أسرع ما يمكن",
          "MD5",
          "بلا ملح",
          "بطيئة عمدًا مثل Argon2",
        ],
        optionsEn: [
          "As fast as possible",
          "MD5",
          "Unsalted",
          "Deliberately slow like Argon2",
        ],
        answer: 3,
        explanationAr: "البطء يرفع كلفة كل تخمين.",
        explanationEn: "Slowness raises the cost of every guess.",
      },
    ],
  },
  {
    slug: "hmac-mac-integrity-auth",
    titleAr: "HMAC ورموز المصادقة (MAC): سلامة بمفتاح سري",
    titleEn: "HMAC and message authentication codes: keyed integrity",
    summaryAr: "البصمة العادية لا تثبت من أرسل؛ HMAC يضيف مفتاحًا سريًا فيثبت السلامة والمصادقة معًا، وتتعلم التحقق ثابت الزمن وأخطاء إعادة التشغيل.",
    summaryEn: "A plain hash does not prove who sent a message; HMAC adds a secret key proving integrity and authentication together, plus constant-time verification and replay pitfalls.",
    duration: "55 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2104",
    prerequisitesAr: [
      "دوال البصمة وSHA-256.",
    ],
    prerequisitesEn: [
      "Hash functions and SHA-256.",
    ],
    objectivesAr: [
      "شرح لماذا لا تكفي البصمة العادية للمصادقة.",
      "حساب HMAC-SHA256 والتحقق منه بـPython.",
      "استخدام compare_digest للمقارنة ثابتة الزمن.",
      "التمييز بين MAC والتوقيع الرقمي وعدم الإنكار.",
      "الحماية من إعادة التشغيل (Replay) بطابع زمني أو رقم تسلسلي.",
    ],
    objectivesEn: [
      "Explain why a plain hash cannot authenticate.",
      "Compute and verify HMAC-SHA256 in Python.",
      "Use compare_digest for constant-time comparison.",
      "Distinguish MACs from digital signatures and non-repudiation.",
      "Defend against replay with timestamps or sequence numbers.",
    ],
    explanationAr: [
      "لو أرسلت رسالة وبصمتها SHA-256، يستطيع المهاجم تعديل الرسالة وحساب بصمة جديدة صحيحة، لأن البصمة بلا مفتاح ويحسبها أي شخص. البصمة وحدها تثبت السلامة ضد التلف العرضي لا ضد مهاجم نشط.",
      "رمز مصادقة الرسالة (MAC) يخلط مفتاحًا سريًا مشتركًا مع الرسالة؛ HMAC هو البناء القياسي فوق دالة بصمة مثل SHA-256. من لا يعرف المفتاح لا يستطيع إنتاج رمز صحيح لرسالة معدّلة، فيتحقق المستقبل من السلامة والمصادقة معًا.",
      "المقارنة يجب أن تكون ثابتة الزمن (Constant-Time) بدالة hmac.compare_digest؛ المقارنة العادية تتوقف عند أول اختلاف فيتسرب من زمن الرد كم حرفًا أصاب المهاجم، فيبني الرمز حرفًا حرفًا.",
      "حدود MAC: الطرفان يعرفان المفتاح نفسه، فلا عدم إنكار؛ أي منهما كان يستطيع إنتاج الرمز. ولإعادة التشغيل (Replay) حيث يعيد المهاجم إرسال رسالة صحيحة قديمة، أضف طابعًا زمنيًا أو رقمًا تسلسليًا داخل الرسالة الموقعة وارفص القديم.",
    ],
    explanationEn: [
      "If you send a message with its SHA-256, an attacker can modify the message and compute a fresh valid hash, because hashing is keyless and anyone can do it. A plain hash proves integrity against accidental corruption, not an active attacker.",
      "A message authentication code (MAC) mixes a shared secret key with the message; HMAC is the standard construction over a hash like SHA-256. Without the key, no valid tag for a modified message can be produced, so the receiver verifies integrity and authentication together.",
      "Comparison must be constant-time via hmac.compare_digest; ordinary comparison stops at the first mismatch, leaking through response timing how many characters the attacker got right, letting them build the tag character by character.",
      "MAC limits: both sides know the same key, so no non-repudiation; either could have produced the tag. Against replay—resending an old valid message—include a timestamp or sequence number inside the authenticated data and reject stale ones.",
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
            "(1) نستورد hmac وhashlib.",
            "(2) مفتاح سري مشترك يعرفه الطرفان فقط.",
            "(3) رسالتنا: تحويل 100.",
            "(4) نحسب رمز HMAC-SHA256 للرسالة بالمفتاح.",
            "(5) نطبع الرمز: 64 حرفًا سداسيًا عشريًا.",
            "(6) نتحقق بمقارنة ثابتة الزمن فيطبع True.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import hmac and hashlib.",
            "(2) A shared secret key known only to both sides.",
            "(3) Our message: transfer 100.",
            "(4) Compute the HMAC-SHA256 tag of the message with the key.",
            "(5) Print the tag: 64 hex characters.",
            "(6) Verify with constant-time comparison; prints True.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hmac, hashlib\nkey = b\"shared-secret\"\nmsg = b\"transfer 100\"\ntag = hmac.new(key, msg, hashlib.sha256).hexdigest()\nprint(tag)\nprint(hmac.compare_digest(tag, hmac.new(key, msg, hashlib.sha256).hexdigest()))",
          explanation: {
            ar: "غيّر المبلغ إلى 1000 وسيختلف الرمز كليًا، وبدون المفتاح لا يمكن تزويره.",
            en: "Change the amount to 1000 and the tag changes completely; without the key it cannot be forged.",
          },
          expectedOutput: "ef751183faaf7e216e49c25b9db101de2b1d5fab1af4f2bc5751cbf6c17464e9\nTrue",
        },
      },
      {
        title: {
          ar: "لماذا لا نصنع MAC بأنفسنا؟",
          en: "Why not build our own MAC?",
        },
        paragraphs: {
          ar: [
            "بناء hash(key + message) الساذج عرضة لهجوم تمديد الطول (Length Extension) في بصمات مثل SHA-256: من يعرف بصمة رسالة يستطيع حساب بصمة رسالة أطول تبدأ بها دون معرفة المفتاح. HMAC صُمم تحديدًا لمنع ذلك ببنية داخلية وخارجية.",
            "الدرس المتكرر: التركيبات التشفيرية الدقيقة تترك للمكتبات القياسية؛ دورك اختيار الأداة الصحيحة واستخدامها كما وثّقت.",
          ],
          en: [
            "The naive hash(key + message) construction is vulnerable to length extension in hashes like SHA-256: knowing a message's hash lets you compute the hash of a longer message starting with it, without the key. HMAC was designed specifically to prevent this with inner and outer hashing.",
            "The recurring lesson: precise cryptographic constructions belong to standard libraries; your job is choosing the right tool and using it as documented.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hmac, hashlib\nkey, msg = b\"k\", b\"hello\"\nprint(hmac.new(key, msg, hashlib.sha256).hexdigest())",
          explanation: {
            ar: "HMAC بمفتاح k ورسالة hello: ناتج ثابت قابل للتحقق.",
            en: "HMAC with key k and message hello: a fixed verifiable output.",
          },
          expectedOutput: "406e4b43f87095aa86ca6299d25e875921fefa180f02043bb29bec5681c0c2d0",
        },
      },
      {
        title: {
          ar: "أين ترى HMAC في حياتك؟",
          en: "Where do you meet HMAC in real life?",
        },
        paragraphs: {
          ar: [
            "توقيع طلبات الويب (Webhooks) من بوابات الدفع، ورموز JWT بخوارزمية HS256، وحماية ملفات تعريف الارتباط (Cookies) من العبث، وبروتوكول TLS داخليًا. كلها رسالة + رمز بمفتاح مشترك يتحقق منه المستقبل قبل التصرف.",
            "القاعدة عند الاستقبال: تحقق من الرمز أولًا، وارفض فورًا عند الفشل، ولا تعالج أي جزء من الرسالة قبل نجاح التحقق.",
          ],
          en: [
            "Payment-gateway webhook signatures, HS256 JWTs, tamper-proof cookies, and TLS internals. All are message plus keyed tag verified by the receiver before acting.",
            "Receiving rule: verify the tag first, reject immediately on failure, and process nothing before verification succeeds.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "بصمة أم HMAC أم توقيع؟",
          en: "Hash, HMAC, or signature?",
        },
        headers: {
          ar: [
            "الأداة",
            "مفتاح؟",
            "يثبت المرسل؟",
            "عدم إنكار؟",
          ],
          en: [
            "Tool",
            "Key?",
            "Proves sender?",
            "Non-repudiation?",
          ],
        },
        rows: [
          {
            cellsAr: [
              "SHA-256",
              "لا",
              "لا",
              "لا",
            ],
            cellsEn: [
              "SHA-256",
              "No",
              "No",
              "No",
            ],
          },
          {
            cellsAr: [
              "HMAC",
              "مشترك سري",
              "نعم ضمن الطرفين",
              "لا",
            ],
            cellsEn: [
              "HMAC",
              "Shared secret",
              "Yes, between parties",
              "No",
            ],
          },
          {
            cellsAr: [
              "توقيع رقمي",
              "خاص/عام",
              "نعم للجميع",
              "نعم",
            ],
            cellsEn: [
              "Digital signature",
              "Private/public",
              "Yes, to everyone",
              "Yes",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: بصمة عادية لإثبات المرسل",
          en: "Mistake: plain hash to prove the sender",
        },
        body: {
          ar: "المهاجم يعيد حساب البصمة بعد التعديل؛ تحتاج مفتاحًا في HMAC.",
          en: "Attackers recompute the hash after modifying; you need HMAC's key.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مقارنة الرمز بـ==‎",
          en: "Mistake: comparing tags with ==",
        },
        body: {
          ar: "التوقيت يتسرب منه التطابق الجزئي؛ استخدم compare_digest.",
          en: "Timing leaks partial matches; use compare_digest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول رسالة صحيحة قديمة",
          en: "Mistake: accepting an old valid message",
        },
        body: {
          ar: "إعادة التشغيل تعيد تنفيذ تحويل صحيح؛ أضف زمنًا أو تسلسلًا وارفص القديم.",
          en: "Replay re-executes a valid transfer; add time or sequence and reject stale.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وقّع وتحقق وعبث",
          en: "Exercise: sign, verify, tamper",
        },
        prompt: {
          ar: "وقّع رسالة بـHMAC، تحقق منها، ثم عدّل حرفًا وتحقق مجددًا وسجّل النتيجتين.",
          en: "Sign a message with HMAC, verify it, then change one character and verify again, recording both results.",
        },
        requirements: {
          ar: [
            "استخدم compare_digest في التحقق.",
          ],
          en: [
            "Use compare_digest for verification.",
          ],
        },
        hint: {
          ar: "الرمز نفسه لا يتغير، الرسالة تتغير.",
          en: "The tag stays; the message changes.",
        },
        solution: {
          language: "python",
          code: "import hmac, hashlib\nkey=b\"s3cret\"; msg=b\"pay 50\"\ntag=hmac.new(key,msg,hashlib.sha256).hexdigest()\nbad=hmac.new(key,b\"pay 500\",hashlib.sha256).hexdigest()\nprint(hmac.compare_digest(tag,bad))",
          explanation: {
            ar: "يطبع False: العبث انكشف.",
            en: "Prints False: tampering exposed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم ضد إعادة التشغيل",
          en: "Exercise: design against replay",
        },
        prompt: {
          ar: "صمم رسالة تحويل موقعة بـHMAC لا يمكن إعادة تشغيلها، واذكر الحقول الموقعة.",
          en: "Design an HMAC-signed transfer message that cannot be replayed, listing the signed fields.",
        },
        requirements: {
          ar: [
            "طابع زمني أو رقم تسلسلي داخل التوقيع.",
            "قاعدة رفض القديم.",
          ],
          en: [
            "Timestamp or sequence inside the signature.",
            "A rule rejecting stale messages.",
          ],
        },
        hint: {
          ar: "ماذا لو أُعيد إرسال نفس الرسالة غدًا؟",
          en: "What if the same message is resent tomorrow?",
        },
      },
    ],
    takeawaysAr: [
      "البصمة بلا مفتاح لا تثبت المرسل.",
      "HMAC = سلامة + مصادقة بمفتاح مشترك.",
      "قارن دائمًا بـcompare_digest ثابت الزمن.",
      "لا عدم إنكار في MAC، واحذر إعادة التشغيل.",
    ],
    takeawaysEn: [
      "A keyless hash does not prove the sender.",
      "HMAC = integrity + authentication with a shared key.",
      "Always compare with constant-time compare_digest.",
      "No non-repudiation in MACs; beware replay.",
    ],
    glossary: [
      {
        term: "MAC",
        termAr: "رمز مصادقة الرسالة",
        definition: {
          ar: "رمز بمفتاح سري يثبت السلامة والمصادقة.",
          en: "A keyed tag proving integrity and authentication.",
        },
      },
      {
        term: "HMAC",
        termAr: "رمز مصادقة بالبصمة",
        definition: {
          ar: "البناء القياسي لرمز مصادقة فوق دالة بصمة.",
          en: "The standard MAC construction over a hash function.",
        },
      },
      {
        term: "Replay Attack",
        termAr: "هجوم إعادة التشغيل",
        definition: {
          ar: "إعادة إرسال رسالة صحيحة قديمة لتنفيذها مجددًا.",
          en: "Resending an old valid message to execute it again.",
        },
      },
      {
        term: "Constant-Time Comparison",
        termAr: "المقارنة ثابتة الزمن",
        definition: {
          ar: "مقارنة لا يتسرب منها التطابق الجزئي عبر التوقيت.",
          en: "Comparison leaking no partial match through timing.",
        },
      },
    ],
    code: "import hmac, hashlib\ndef sign(key, msg):\n    return hmac.new(key, msg, hashlib.sha256).hexdigest()\ndef verify(key, msg, tag):\n    return hmac.compare_digest(sign(key, msg), tag)\nprint(verify(b\"k\", b\"hello\", sign(b\"k\", b\"hello\")))",
    quiz: [
      {
        questionAr: "لماذا لا تكفي SHA-256 وحدها لإثبات المرسل؟",
        questionEn: "Why is SHA-256 alone not enough to prove the sender?",
        optionsAr: [
          "البصمة قصيرة",
          "أي شخص يحسب بصمة جديدة بعد التعديل",
          "البصمة بطيئة",
          "تحتاج مفتاحًا عامًا",
        ],
        optionsEn: [
          "The hash is short",
          "Anyone computes a fresh hash after modifying",
          "The hash is slow",
          "It needs a public key",
        ],
        answer: 1,
        explanationAr: "بلا مفتاح لا سر يميز المرسل الحقيقي.",
        explanationEn: "Without a key, no secret distinguishes the real sender.",
      },
      {
        questionAr: "HMAC يثبت:",
        questionEn: "HMAC proves:",
        optionsAr: [
          "السرية فقط",
          "عدم الإنكار",
          "السلامة والمصادقة معًا",
          "ضغط الرسالة",
        ],
        optionsEn: [
          "Only confidentiality",
          "Non-repudiation",
          "Integrity and authentication together",
          "Compression",
        ],
        answer: 2,
        explanationAr: "مفتاح مشترك يربط الرسالة بصاحب المفتاح.",
        explanationEn: "A shared key binds the message to the key holder.",
      },
      {
        questionAr: "لماذا compare_digest بدل ==؟",
        questionEn: "Why compare_digest instead of ==?",
        optionsAr: [
          "لأنه أسرع",
          "لأنه أقصر",
          "لأنه يشفر الرمز",
          "لمنع تسرب التطابق الجزئي عبر التوقيت",
        ],
        optionsEn: [
          "It is faster",
          "It is shorter",
          "It encrypts the tag",
          "To stop partial matches leaking via timing",
        ],
        answer: 3,
        explanationAr: "المقارنة العادية تتوقف عند أول اختلاف.",
        explanationEn: "Ordinary comparison stops at the first mismatch.",
      },
      {
        questionAr: "إعادة إرسال تحويل صحيح قديم تسمى:",
        questionEn: "Resending an old valid transfer is:",
        optionsAr: [
          "هجوم إعادة تشغيل (Replay)",
          "تصادم بصمة",
          "تمديد طول",
          "تحليل تكرار",
        ],
        optionsEn: [
          "A replay attack",
          "A hash collision",
          "Length extension",
          "Frequency analysis",
        ],
        answer: 0,
        explanationAr: "الرسالة صحيحة لكنها قديمة؛ الزمن أو التسلسل يوقفها.",
        explanationEn: "The message is valid but stale; time or sequence stops it.",
      },
    ],
  },
];
