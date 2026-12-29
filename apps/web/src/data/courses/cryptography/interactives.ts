import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Cryptography lesson, keyed by `cryptography/<lesson-slug>` as `getLessonInteractive` expects. */
export const cryptographyLessonInteractives: Record<string, LessonInteractive> = {
  "cryptography/crypto-what-why-first-hash": {
    title: {
      ar: "محاكاة: رحلة رسالة محمية (Protected Message Journey)",
      en: "Simulation: a protected message journey",
    },
    intro: {
      ar: "تتبّع رسالة من الكتابة إلى البصمة إلى الإرسال والتحقق، وانقر كل عقدة.",
      en: "Follow a message from writing to fingerprint to sending and verification, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "writer",
        label: {
          ar: "الكاتب (Writer)",
          en: "Writer",
        },
        role: {
          ar: "يكتب الرسالة",
          en: "Writes the message",
        },
        detail: {
          ar: "يكتب نصًا واضحًا على جهازه قبل أي حماية.",
          en: "Writes plaintext on their device before any protection.",
        },
        examples: [
          "مرحبا سند",
        ],
        hue: 210,
      },
      {
        id: "hash",
        label: {
          ar: "البصمة (Hash)",
          en: "Hash",
        },
        role: {
          ar: "SHA-256",
          en: "SHA-256",
        },
        detail: {
          ar: "بصمة ثابتة الطول تكشف أي تغيير لاحق.",
          en: "A fixed-length fingerprint revealing any later change.",
        },
        examples: [
          "eb47bcfe…",
        ],
        hue: 180,
      },
      {
        id: "network",
        label: {
          ar: "الشبكة (Network)",
          en: "Network",
        },
        role: {
          ar: "قناة غير موثوقة",
          en: "Untrusted channel",
        },
        detail: {
          ar: "مهاجم قد يتنصت أو يعدّل؛ لا نثق بالقناة.",
          en: "An attacker may listen or modify; we distrust the channel.",
        },
        examples: [
          "Wi-Fi عام",
        ],
        hue: 150,
      },
      {
        id: "reader",
        label: {
          ar: "القارئ (Reader)",
          en: "Reader",
        },
        role: {
          ar: "يتحقق ثم يقرأ",
          en: "Verifies then reads",
        },
        detail: {
          ar: "يعيد حساب البصمة ويقارن قبل الثقة بالمحتوى.",
          en: "Recomputes the fingerprint and compares before trusting content.",
        },
        examples: [
          "تطابق ✓",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الكتابة",
          en: "1 · Write",
        },
        body: {
          ar: "رسالة عربية واضحة على جهاز الكاتب.",
          en: "A clear Arabic message on the writer's device.",
        },
        nodeIndex: 0,
        payload: "مرحبا سند",
      },
      {
        title: {
          ar: "2 · البصمة",
          en: "2 · Fingerprint",
        },
        body: {
          ar: "SHA-256 تنتج 64 حرفًا سداسيًا عشريًا.",
          en: "SHA-256 produces 64 hex characters.",
        },
        nodeIndex: 1,
        payload: "eb47bcfe…",
      },
      {
        title: {
          ar: "3 · العبور",
          en: "3 · Transit",
        },
        body: {
          ar: "الرسالة تعبر شبكة قد يراقبها مهاجم.",
          en: "The message crosses a possibly watched network.",
        },
        nodeIndex: 2,
        payload: "رسالة + بصمة",
      },
      {
        title: {
          ar: "4 · التحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "بصمة مطابقة تعني سلامة المحتوى.",
          en: "A matching fingerprint means intact content.",
        },
        nodeIndex: 3,
        payload: "تطابق ✓",
      },
    ],
  },
  "cryptography/bytes-encoding-hex-base64": {
    title: {
      ar: "محاكاة: من حرف إلى بايت إلى شكل (Letter to Byte to Form)",
      en: "Simulation: letter to byte to form",
    },
    intro: {
      ar: "تتبّع كلمة عربية من الحروف إلى بايتات UTF-8 ثم Hex وBase64.",
      en: "Follow an Arabic word from letters to UTF-8 bytes then hex and Base64.",
    },
    layout: "flow",
    nodes: [
      {
        id: "letters",
        label: {
          ar: "الحروف (Letters)",
          en: "Letters",
        },
        role: {
          ar: "سند",
          en: "Letters",
        },
        detail: {
          ar: "ثلاثة حروف يراها الإنسان.",
          en: "Three letters a human sees.",
        },
        examples: [
          "س ن د",
        ],
        hue: 210,
      },
      {
        id: "bytes",
        label: {
          ar: "البايتات (Bytes)",
          en: "Bytes",
        },
        role: {
          ar: "UTF-8",
          en: "UTF-8 bytes",
        },
        detail: {
          ar: "ستة بايتات يفهمها الحاسوب.",
          en: "Six bytes the computer understands.",
        },
        examples: [
          "d8 b3 …",
        ],
        hue: 180,
      },
      {
        id: "hex",
        label: {
          ar: "Hex",
          en: "hex",
        },
        role: {
          ar: "شكل مقروء",
          en: "Readable form",
        },
        detail: {
          ar: "كل بايت حرفان سداسيان عشريان.",
          en: "Each byte becomes two hex characters.",
        },
        examples: [
          "d8b3d986d8af",
        ],
        hue: 150,
      },
      {
        id: "b64",
        label: {
          ar: "Base64",
          en: "b64",
        },
        role: {
          ar: "شكل للنقل",
          en: "Transport form",
        },
        detail: {
          ar: "أحرف آمنة داخل JSON والبريد.",
          en: "Safe characters inside JSON and email.",
        },
        examples: [
          "2LPZhtiv",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حروف",
          en: "1 · Letters",
        },
        body: {
          ar: "الكلمة كما يقرأها الإنسان.",
          en: "The word as a human reads it.",
        },
        nodeIndex: 0,
        payload: "سند",
      },
      {
        title: {
          ar: "2 · بايتات",
          en: "2 · Bytes",
        },
        body: {
          ar: "UTF-8: بايتان لكل حرف عربي.",
          en: "UTF-8: two bytes per Arabic letter.",
        },
        nodeIndex: 1,
        payload: "6 بايتات",
      },
      {
        title: {
          ar: "3 · Hex",
          en: "3 · Hex",
        },
        body: {
          ar: "تمثيل سهل المقارنة.",
          en: "Easy-to-compare representation.",
        },
        nodeIndex: 2,
        payload: "d8b3…",
      },
      {
        title: {
          ar: "4 · عكس فوري",
          en: "4 · Instant reverse",
        },
        body: {
          ar: "أي شخص يعيد النص بلا مفتاح.",
          en: "Anyone restores the text with no key.",
        },
        nodeIndex: 3,
        payload: "سند ✓",
      },
    ],
  },
  "cryptography/classical-ciphers-kerckhoffs": {
    title: {
      ar: "محاكاة: كسر شيفرة قيصر (Breaking Caesar)",
      en: "Simulation: breaking Caesar",
    },
    intro: {
      ar: "من نص مشفر إلى تجربة كل الإزاحات حتى النص المقروء.",
      en: "From ciphertext to trying every shift until readable text.",
    },
    layout: "flow",
    nodes: [
      {
        id: "cipher",
        label: {
          ar: "النص المشفر (Ciphertext)",
          en: "Ciphertext",
        },
        role: {
          ar: "khoor vdqdg",
          en: "Ciphertext",
        },
        detail: {
          ar: "رسالة مزاحة بمقدار مجهول.",
          en: "A message shifted by an unknown amount.",
        },
        examples: [
          "khoor vdqdg",
        ],
        hue: 210,
      },
      {
        id: "try",
        label: {
          ar: "التجربة (Brute Force)",
          en: "Brute Force",
        },
        role: {
          ar: "25 احتمالًا",
          en: "25 tries",
        },
        detail: {
          ar: "الحاسوب يجرّبها كلها في لحظة.",
          en: "A computer tries them all instantly.",
        },
        examples: [
          "shift 1..25",
        ],
        hue: 180,
      },
      {
        id: "read",
        label: {
          ar: "القراءة (Readable)",
          en: "Readable",
        },
        role: {
          ar: "النص الوحيد المفهوم",
          en: "Only readable text",
        },
        detail: {
          ar: "عند الإزاحة الصحيحة يظهر المعنى.",
          en: "At the right shift, meaning appears.",
        },
        examples: [
          "hello sanad",
        ],
        hue: 150,
      },
      {
        id: "lesson",
        label: {
          ar: "الدرس (Lesson)",
          en: "Lesson",
        },
        role: {
          ar: "فضاء صغير = كسر سهل",
          en: "Small space = easy break",
        },
        detail: {
          ar: "المفاتيح الحديثة 2^256 احتمالًا.",
          en: "Modern keys have 2^256 possibilities.",
        },
        examples: [
          "256-bit",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مشفر",
          en: "1 · Ciphertext",
        },
        body: {
          ar: "نص لا يُقرأ ظاهريًا.",
          en: "Apparently unreadable text.",
        },
        nodeIndex: 0,
        payload: "khoor vdqdg",
      },
      {
        title: {
          ar: "2 · تجربة",
          en: "2 · Try all",
        },
        body: {
          ar: "كل الإزاحات الخمس والعشرون.",
          en: "All twenty-five shifts.",
        },
        nodeIndex: 1,
        payload: "1..25",
      },
      {
        title: {
          ar: "3 · انكشاف",
          en: "3 · Revealed",
        },
        body: {
          ar: "نص واحد مقروء هو الأصل.",
          en: "One readable text is the original.",
        },
        nodeIndex: 2,
        payload: "hello sanad",
      },
      {
        title: {
          ar: "4 · تعميم",
          en: "4 · Generalize",
        },
        body: {
          ar: "كبّر فضاء المفاتيح فلا تخمين.",
          en: "Enlarge the key space; no guessing.",
        },
        nodeIndex: 3,
        payload: "2^256",
      },
    ],
  },
  "cryptography/randomness-entropy-secrets": {
    title: {
      ar: "محاكاة: ولادة مفتاح (Birth of a Key)",
      en: "Simulation: birth of a key",
    },
    intro: {
      ar: "من ضجيج العتاد إلى مولّد نظام التشغيل إلى مفتاح 256 بت.",
      en: "From hardware noise to the OS generator to a 256-bit key.",
    },
    layout: "flow",
    nodes: [
      {
        id: "noise",
        label: {
          ar: "ضجيج العتاد (Noise)",
          en: "Noise",
        },
        role: {
          ar: "مصدر الإنتروبيا",
          en: "Entropy source",
        },
        detail: {
          ar: "توقيتات وحساسات لا يمكن التنبؤ بها.",
          en: "Unpredictable timings and sensors.",
        },
        examples: [
          "timings",
          "sensors",
        ],
        hue: 210,
      },
      {
        id: "os",
        label: {
          ar: "نظام التشغيل (OS CSPRNG)",
          en: "OS CSPRNG",
        },
        role: {
          ar: "getrandom",
          en: "OS CSPRNG",
        },
        detail: {
          ar: "يخلط الإنتروبيا ويوزع بايتات آمنة.",
          en: "Mixes entropy and serves secure bytes.",
        },
        examples: [
          "getrandom",
        ],
        hue: 180,
      },
      {
        id: "secrets",
        label: {
          ar: "secrets",
          en: "secrets",
        },
        role: {
          ar: "واجهة Python",
          en: "Python interface",
        },
        detail: {
          ar: "token_bytes تطلب بايتات آمنة.",
          en: "token_bytes requests secure bytes.",
        },
        examples: [
          "token_bytes(32)",
        ],
        hue: 150,
      },
      {
        id: "key",
        label: {
          ar: "المفتاح (Key)",
          en: "Key",
        },
        role: {
          ar: "256 بت",
          en: "256-bit key",
        },
        detail: {
          ar: "32 بايتًا لا يُخمن عمليًا.",
          en: "32 bytes, practically unguessable.",
        },
        examples: [
          "32 bytes",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ضجيج",
          en: "1 · Noise",
        },
        body: {
          ar: "العتاد يولّد عدم توقع حقيقيًا.",
          en: "Hardware generates real unpredictability.",
        },
        nodeIndex: 0,
        payload: "entropy",
      },
      {
        title: {
          ar: "2 · خلط",
          en: "2 · Mix",
        },
        body: {
          ar: "نظام التشغيل يجمع ويخلط.",
          en: "The OS collects and mixes.",
        },
        nodeIndex: 1,
        payload: "CSPRNG",
      },
      {
        title: {
          ar: "3 · طلب",
          en: "3 · Request",
        },
        body: {
          ar: "secrets تطلب 32 بايتًا.",
          en: "secrets requests 32 bytes.",
        },
        nodeIndex: 2,
        payload: "token_bytes",
      },
      {
        title: {
          ar: "4 · مفتاح",
          en: "4 · Key",
        },
        body: {
          ar: "مفتاح جاهز للتشفير.",
          en: "A key ready for encryption.",
        },
        nodeIndex: 3,
        payload: "256-bit ✓",
      },
    ],
  },
  "cryptography/hash-functions-sha256": {
    title: {
      ar: "محاكاة: بصمة تكشف التعديل (Hash Catches Tampering)",
      en: "Simulation: a hash catches tampering",
    },
    intro: {
      ar: "ملف وبصمته، ثم تعديل حرف واحد وانكشافه فورًا.",
      en: "A file and its hash, then a one-character edit exposed instantly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "file",
        label: {
          ar: "الملف (File)",
          en: "File",
        },
        role: {
          ar: "note.txt",
          en: "File",
        },
        detail: {
          ar: "محتوى أصلي قبل الإرسال.",
          en: "Original content before sending.",
        },
        examples: [
          "hello sanad",
        ],
        hue: 210,
      },
      {
        id: "hash",
        label: {
          ar: "البصمة (Hash)",
          en: "Hash",
        },
        role: {
          ar: "SHA-256",
          en: "SHA-256 hash",
        },
        detail: {
          ar: "64 حرفًا سداسيًا عشريًا.",
          en: "64 hex characters.",
        },
        examples: [
          "19a5c307…",
        ],
        hue: 180,
      },
      {
        id: "tamper",
        label: {
          ar: "التعديل (Tamper)",
          en: "Tamper",
        },
        role: {
          ar: "حرف واحد",
          en: "One character",
        },
        detail: {
          ar: "مهاجم يضيف علامة تعجب.",
          en: "An attacker adds an exclamation mark.",
        },
        examples: [
          "hello sanad!",
        ],
        hue: 150,
      },
      {
        id: "check",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "بصمة مختلفة",
          en: "Different hash",
        },
        detail: {
          ar: "الاختلاف يكشف التعديل فورًا.",
          en: "The mismatch exposes tampering instantly.",
        },
        examples: [
          "4b1bb9d2…",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أصل",
          en: "1 · Original",
        },
        body: {
          ar: "ملف سليم وبصمته المنشورة.",
          en: "Intact file and its published hash.",
        },
        nodeIndex: 0,
        payload: "note.txt",
      },
      {
        title: {
          ar: "2 · بصمة",
          en: "2 · Hash",
        },
        body: {
          ar: "SHA-256 تحسب البصمة.",
          en: "SHA-256 computes the fingerprint.",
        },
        nodeIndex: 1,
        payload: "19a5c307…",
      },
      {
        title: {
          ar: "3 · تعديل",
          en: "3 · Tamper",
        },
        body: {
          ar: "حرف واحد يتغير في الطريق.",
          en: "One character changes en route.",
        },
        nodeIndex: 2,
        payload: "!",
      },
      {
        title: {
          ar: "4 · انكشاف",
          en: "4 · Exposed",
        },
        body: {
          ar: "بصمة مختلفة: توقف ولا تثبّت.",
          en: "Different hash: stop, do not install.",
        },
        nodeIndex: 3,
        payload: "✗ mismatch",
      },
    ],
  },
  "cryptography/hmac-mac-integrity-auth": {
    title: {
      ar: "محاكاة: رسالة موقعة بـHMAC (HMAC-Signed Message)",
      en: "Simulation: an HMAC-signed message",
    },
    intro: {
      ar: "رسالة ومفتاح مشترك ورمز، ثم عبث ينكشف عند التحقق.",
      en: "Message, shared key, and tag, then tampering exposed at verification.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sender",
        label: {
          ar: "المرسل (Sender)",
          en: "Sender",
        },
        role: {
          ar: "يعرف المفتاح",
          en: "Knows the key",
        },
        detail: {
          ar: "يحسب HMAC للرسالة بالمفتاح المشترك.",
          en: "Computes HMAC of the message with the shared key.",
        },
        examples: [
          "transfer 100",
        ],
        hue: 210,
      },
      {
        id: "tag",
        label: {
          ar: "الرمز (Tag)",
          en: "Tag",
        },
        role: {
          ar: "HMAC-SHA256",
          en: "HMAC tag",
        },
        detail: {
          ar: "64 حرفًا لا يُنتج بلا مفتاح.",
          en: "64 characters unproducible without the key.",
        },
        examples: [
          "ef751183…",
        ],
        hue: 180,
      },
      {
        id: "attacker",
        label: {
          ar: "المهاجم (Attacker)",
          en: "Attacker",
        },
        role: {
          ar: "يعدّل المبلغ",
          en: "Edits the amount",
        },
        detail: {
          ar: "يغيّر 100 إلى 1000 ولا يعرف المفتاح.",
          en: "Changes 100 to 1000 without knowing the key.",
        },
        examples: [
          "transfer 1000",
        ],
        hue: 150,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "رفض",
          en: "Reject",
        },
        detail: {
          ar: "الرمز لا يطابق الرسالة المعدّلة فيُرفض.",
          en: "Tag mismatches the edited message; rejected.",
        },
        examples: [
          "False ✗",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · توقيع",
          en: "1 · Sign",
        },
        body: {
          ar: "HMAC بالمفتاح المشترك.",
          en: "HMAC with the shared key.",
        },
        nodeIndex: 0,
        payload: "tag",
      },
      {
        title: {
          ar: "2 · إرسال",
          en: "2 · Send",
        },
        body: {
          ar: "رسالة ورمز عبر الشبكة.",
          en: "Message and tag over the network.",
        },
        nodeIndex: 1,
        payload: "msg + tag",
      },
      {
        title: {
          ar: "3 · عبث",
          en: "3 · Tamper",
        },
        body: {
          ar: "المبلغ يتغير في الطريق.",
          en: "The amount changes en route.",
        },
        nodeIndex: 2,
        payload: "100 → 1000",
      },
      {
        title: {
          ar: "4 · رفض",
          en: "4 · Reject",
        },
        body: {
          ar: "التحقق يفشل فتُرفض الرسالة.",
          en: "Verification fails; message rejected.",
        },
        nodeIndex: 3,
        payload: "✗",
      },
    ],
  },
  "cryptography/symmetric-aes-modes": {
    title: {
      ar: "محاكاة: كتل AES في CBC (AES Blocks in CBC)",
      en: "Simulation: AES blocks in CBC",
    },
    intro: {
      ar: "رسالة تُقطع كتلًا وتترابط بIV حتى المشفر.",
      en: "A message split into blocks chained with an IV into ciphertext.",
    },
    layout: "flow",
    nodes: [
      {
        id: "plain",
        label: {
          ar: "النص (Plaintext)",
          en: "Plaintext",
        },
        role: {
          ar: "كتل 16 بايتًا",
          en: "16-byte blocks",
        },
        detail: {
          ar: "الرسالة تُقطع كتلًا متساوية.",
          en: "The message is cut into equal blocks.",
        },
        examples: [
          "block1",
          "block2",
        ],
        hue: 210,
      },
      {
        id: "iv",
        label: {
          ar: "IV",
          en: "iv",
        },
        role: {
          ar: "عشوائي فريد",
          en: "Random unique IV",
        },
        detail: {
          ar: "يخالط الكتلة الأولى فيختلف المشفر كل مرة.",
          en: "Mixes into the first block so ciphertext differs each time.",
        },
        examples: [
          "random IV",
        ],
        hue: 180,
      },
      {
        id: "aes",
        label: {
          ar: "AES-256",
          en: "aes",
        },
        role: {
          ar: "جولات خلط",
          en: "Mixing rounds",
        },
        detail: {
          ar: "كل كتلة تمر بجولات استبدال وخلط بالمفتاح.",
          en: "Each block passes substitution and mixing rounds with the key.",
        },
        examples: [
          "14 rounds",
        ],
        hue: 150,
      },
      {
        id: "cipher",
        label: {
          ar: "المشفر (Ciphertext)",
          en: "Ciphertext",
        },
        role: {
          ar: "بلا أنماط",
          en: "No patterns",
        },
        detail: {
          ar: "كتل مترابطة لا تكشف البنية.",
          en: "Chained blocks revealing no structure.",
        },
        examples: [
          "tYajwO19…",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تقطيع",
          en: "1 · Split",
        },
        body: {
          ar: "كتل 128 بت وحشو أخير.",
          en: "128-bit blocks plus final padding.",
        },
        nodeIndex: 0,
        payload: "16B blocks",
      },
      {
        title: {
          ar: "2 · ربط",
          en: "2 · Chain",
        },
        body: {
          ar: "IV ثم كل كتلة بسابقتها.",
          en: "IV, then each block with the previous.",
        },
        nodeIndex: 1,
        payload: "CBC",
      },
      {
        title: {
          ar: "3 · تشفير",
          en: "3 · Encrypt",
        },
        body: {
          ar: "AES بالمفتاح السري.",
          en: "AES with the secret key.",
        },
        nodeIndex: 2,
        payload: "AES-256",
      },
      {
        title: {
          ar: "4 · مشفر",
          en: "4 · Ciphertext",
        },
        body: {
          ar: "ناتج بلا أنماط متكررة.",
          en: "Output with no repeated patterns.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/aead-aes-gcm-chacha20": {
    title: {
      ar: "محاكاة: حزمة AEAD (AEAD Package)",
      en: "Simulation: an AEAD package",
    },
    intro: {
      ar: "مفتاح وNonce وترويسة موثقة تخرج مشفرًا ورمزًا.",
      en: "Key, nonce, and authenticated header producing ciphertext and tag.",
    },
    layout: "flow",
    nodes: [
      {
        id: "key",
        label: {
          ar: "المفتاح (Key)",
          en: "Key",
        },
        role: {
          ar: "256 بت عشوائي",
          en: "Random 256-bit key",
        },
        detail: {
          ar: "سر وحيد يعيش في مدير أسرار.",
          en: "The only secret, living in a secret manager.",
        },
        examples: [
          "AES-256",
        ],
        hue: 210,
      },
      {
        id: "nonce",
        label: {
          ar: "Nonce",
          en: "nonce",
        },
        role: {
          ar: "12 بايتًا فريدًا",
          en: "Unique 12 bytes",
        },
        detail: {
          ar: "علني ويرسل مع المشفر.",
          en: "Public, sent with ciphertext.",
        },
        examples: [
          "unique",
        ],
        hue: 180,
      },
      {
        id: "aad",
        label: {
          ar: "AAD",
          en: "aad",
        },
        role: {
          ar: "ترويسة موثقة",
          en: "Authenticated header",
        },
        detail: {
          ar: "معرّف وإصدار لا يُشفّران لكن يُوثّقان.",
          en: "ID and version, unencrypted but authenticated.",
        },
        examples: [
          "user:42 v1",
        ],
        hue: 150,
      },
      {
        id: "package",
        label: {
          ar: "الحزمة (Package)",
          en: "Package",
        },
        role: {
          ar: "مشفر + رمز",
          en: "Ciphertext + tag",
        },
        detail: {
          ar: "أي عبث يفشل الفك كليًا.",
          en: "Any tamper fails decryption entirely.",
        },
        examples: [
          "ct + tag",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مفتاح",
          en: "1 · Key",
        },
        body: {
          ar: "مفتاح عشوائي من نظام التشغيل.",
          en: "Random key from the OS.",
        },
        nodeIndex: 0,
        payload: "256-bit",
      },
      {
        title: {
          ar: "2 · Nonce",
          en: "2 · Nonce",
        },
        body: {
          ar: "قيمة فريدة لهذه الرسالة.",
          en: "Unique value for this message.",
        },
        nodeIndex: 1,
        payload: "12B",
      },
      {
        title: {
          ar: "3 · تشفير موثّق",
          en: "3 · AEAD encrypt",
        },
        body: {
          ar: "سرية ومصادقة معًا.",
          en: "Confidentiality and authentication together.",
        },
        nodeIndex: 2,
        payload: "AES-GCM",
      },
      {
        title: {
          ar: "4 · حزمة",
          en: "4 · Package",
        },
        body: {
          ar: "Nonce ومشفر ورمز جاهزة للإرسال.",
          en: "Nonce, ciphertext, tag ready to send.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/key-derivation-hkdf-pbkdf2": {
    title: {
      ar: "محاكاة: من سر إلى مفاتيح (Secret to Keys)",
      en: "Simulation: secret to keys",
    },
    intro: {
      ar: "سر مشترك واحد يتفرع بمفاتيح سياقات منفصلة.",
      en: "One shared secret branching into context-separated keys.",
    },
    layout: "flow",
    nodes: [
      {
        id: "secret",
        label: {
          ar: "السر المشترك (Secret)",
          en: "Secret",
        },
        role: {
          ar: "ناتج تبادل مفاتيح",
          en: "Key-exchange output",
        },
        detail: {
          ar: "قوي الإنتروبيا لكنه خام.",
          en: "High entropy but raw.",
        },
        examples: [
          "ECDH output",
        ],
        hue: 210,
      },
      {
        id: "hkdf",
        label: {
          ar: "HKDF",
          en: "hkdf",
        },
        role: {
          ar: "استخراج وتوسعة",
          en: "Extract and expand",
        },
        detail: {
          ar: "ملح ينقي وسياق يفصل الأغراض.",
          en: "Salt purifies, context separates purposes.",
        },
        examples: [
          "salt + info",
        ],
        hue: 180,
      },
      {
        id: "enc",
        label: {
          ar: "مفتاح تشفير (Enc Key)",
          en: "Enc Key",
        },
        role: {
          ar: "سياق chat-enc",
          en: "chat-enc context",
        },
        detail: {
          ar: "للسرية فقط.",
          en: "For confidentiality only.",
        },
        examples: [
          "32 bytes",
        ],
        hue: 150,
      },
      {
        id: "mac",
        label: {
          ar: "مفتاح مصادقة (MAC Key)",
          en: "MAC Key",
        },
        role: {
          ar: "سياق chat-mac",
          en: "chat-mac context",
        },
        detail: {
          ar: "للمصادقة فقط، مستقل عن التشفير.",
          en: "For authentication only, independent of encryption.",
        },
        examples: [
          "32 bytes",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سر خام",
          en: "1 · Raw secret",
        },
        body: {
          ar: "ناتج تبادل مفاتيح قوي.",
          en: "Strong key-exchange output.",
        },
        nodeIndex: 0,
        payload: "secret",
      },
      {
        title: {
          ar: "2 · استخراج",
          en: "2 · Extract",
        },
        body: {
          ar: "ملح ينقي السر.",
          en: "Salt purifies the secret.",
        },
        nodeIndex: 1,
        payload: "PRK",
      },
      {
        title: {
          ar: "3 · توسعة",
          en: "3 · Expand",
        },
        body: {
          ar: "سياقات تنتج مفاتيح منفصلة.",
          en: "Contexts produce separate keys.",
        },
        nodeIndex: 2,
        payload: "info",
      },
      {
        title: {
          ar: "4 · فصل",
          en: "4 · Separation",
        },
        body: {
          ar: "تسريب مفتاح لا يكشف الآخر.",
          en: "One key's leak exposes no other.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/rsa-public-key-encryption": {
    title: {
      ar: "محاكاة: رسالة بمفتاح عام (Public-Key Message)",
      en: "Simulation: a public-key message",
    },
    intro: {
      ar: "غريب يشفّر بمفتاحك العام فلا يفك إلا خاصك.",
      en: "A stranger encrypts with your public key; only your private decrypts.",
    },
    layout: "flow",
    nodes: [
      {
        id: "public",
        label: {
          ar: "المفتاح العام (Public)",
          en: "Public",
        },
        role: {
          ar: "منشور للعالم",
          en: "Published to the world",
        },
        detail: {
          ar: "أي شخص يشفّر به رسالة لك.",
          en: "Anyone encrypts a message to you with it.",
        },
        examples: [
          "n, e",
        ],
        hue: 210,
      },
      {
        id: "session",
        label: {
          ar: "مفتاح جلسة (Session Key)",
          en: "Session Key",
        },
        role: {
          ar: "AES عشوائي",
          en: "Random AES key",
        },
        detail: {
          ar: "يشفّر البيانات بسرعة ثم يُغلّف بـRSA.",
          en: "Encrypts data fast, then is wrapped by RSA.",
        },
        examples: [
          "AES-256",
        ],
        hue: 180,
      },
      {
        id: "package",
        label: {
          ar: "الحزمة (Package)",
          en: "Package",
        },
        role: {
          ar: "ملف مغلّف",
          en: "Wrapped package",
        },
        detail: {
          ar: "مشفر AES ومفتاح جلسة مشفر RSA.",
          en: "AES ciphertext plus RSA-wrapped session key.",
        },
        examples: [
          "ct + wrapped key",
        ],
        hue: 150,
      },
      {
        id: "private",
        label: {
          ar: "المفتاح الخاص (Private)",
          en: "Private",
        },
        role: {
          ar: "سر عندك فقط",
          en: "Secret with you only",
        },
        detail: {
          ar: "يفك مفتاح الجلسة ثم الملف.",
          en: "Unwraps the session key, then the file.",
        },
        examples: [
          "d",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نشر",
          en: "1 · Publish",
        },
        body: {
          ar: "مفتاحك العام متاح للجميع.",
          en: "Your public key is available to all.",
        },
        nodeIndex: 0,
        payload: "public",
      },
      {
        title: {
          ar: "2 · هجين",
          en: "2 · Hybrid",
        },
        body: {
          ar: "AES للبيانات وRSA للمفتاح.",
          en: "AES for data, RSA for the key.",
        },
        nodeIndex: 1,
        payload: "hybrid",
      },
      {
        title: {
          ar: "3 · إرسال",
          en: "3 · Send",
        },
        body: {
          ar: "حزمة تعبر قناة غير موثوقة.",
          en: "Package crosses an untrusted channel.",
        },
        nodeIndex: 2,
        payload: "package",
      },
      {
        title: {
          ar: "4 · فك خاص",
          en: "4 · Private decrypt",
        },
        body: {
          ar: "خاصك وحده يفتح الحزمة.",
          en: "Only your private key opens it.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/diffie-hellman-ecdh-x25519": {
    title: {
      ar: "محاكاة: اتفاق على سر علنًا (Agreeing a Secret in Public)",
      en: "Simulation: agreeing a secret in public",
    },
    intro: {
      ar: "قيمان عامتان تعبران الشبكة وسر واحد يولد عند الطرفين.",
      en: "Two public values cross the network; one secret is born at both sides.",
    },
    layout: "flow",
    nodes: [
      {
        id: "alice",
        label: {
          ar: "الطرف الأول (Alice)",
          en: "Alice",
        },
        role: {
          ar: "سر a خاص",
          en: "Private secret a",
        },
        detail: {
          ar: "يولّد زوج X25519 مؤقتًا ويرسل العام.",
          en: "Generates an ephemeral X25519 pair, sends the public.",
        },
        examples: [
          "public A",
        ],
        hue: 210,
      },
      {
        id: "network",
        label: {
          ar: "الشبكة (Network)",
          en: "Network",
        },
        role: {
          ar: "مراقبة كاملة",
          en: "Fully watched",
        },
        detail: {
          ar: "ترى القيم العامة فقط لا الأسرار.",
          en: "Sees public values only, never secrets.",
        },
        examples: [
          "A, B",
        ],
        hue: 180,
      },
      {
        id: "bob",
        label: {
          ar: "الطرف الثاني (Bob)",
          en: "Bob",
        },
        role: {
          ar: "سر b خاص",
          en: "Private secret b",
        },
        detail: {
          ar: "يشتق نفس السر من عام الطرف الأول.",
          en: "Derives the same secret from the other's public.",
        },
        examples: [
          "public B",
        ],
        hue: 150,
      },
      {
        id: "session",
        label: {
          ar: "مفاتيح جلسة (Session Keys)",
          en: "Session Keys",
        },
        role: {
          ar: "HKDF ثم AEAD",
          en: "HKDF then AEAD",
        },
        detail: {
          ar: "سر مشترك يصبح مفاتيح تشفير موثّق.",
          en: "Shared secret becomes authenticated-encryption keys.",
        },
        examples: [
          "AES-GCM",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أزواج مؤقتة",
          en: "1 · Ephemeral pairs",
        },
        body: {
          ar: "كل طرف يولّد زوج X25519.",
          en: "Each side generates an X25519 pair.",
        },
        nodeIndex: 0,
        payload: "X25519",
      },
      {
        title: {
          ar: "2 · تبادل عام",
          en: "2 · Public exchange",
        },
        body: {
          ar: "المفاتيح العامة تعبر الشبكة.",
          en: "Public keys cross the network.",
        },
        nodeIndex: 1,
        payload: "A ↔ B",
      },
      {
        title: {
          ar: "3 · اشتقاق",
          en: "3 · Derive",
        },
        body: {
          ar: "نفس السر عند الطرفين.",
          en: "Same secret at both sides.",
        },
        nodeIndex: 2,
        payload: "shared ✓",
      },
      {
        title: {
          ar: "4 · جلسة",
          en: "4 · Session",
        },
        body: {
          ar: "HKDF ثم AEAD ثم حذف المؤقت.",
          en: "HKDF, AEAD, then delete ephemeral.",
        },
        nodeIndex: 3,
        payload: "forward secrecy",
      },
    ],
  },
  "cryptography/digital-signatures-ed25519": {
    title: {
      ar: "محاكاة: توقيع وتحقق علني (Sign and Publicly Verify)",
      en: "Simulation: sign and publicly verify",
    },
    intro: {
      ar: "خاص يوقّع، والعالم يتحقق بالعام، وعبث ينكشف.",
      en: "Private signs, the world verifies with public, tampering is exposed.",
    },
    layout: "flow",
    nodes: [
      {
        id: "signer",
        label: {
          ar: "الموقّع (Signer)",
          en: "Signer",
        },
        role: {
          ar: "مفتاح خاص سري",
          en: "Secret private key",
        },
        detail: {
          ar: "يوقّع بصمة الرسالة بخاصه.",
          en: "Signs the message hash with their private key.",
        },
        examples: [
          "Ed25519",
        ],
        hue: 210,
      },
      {
        id: "sig",
        label: {
          ar: "التوقيع (Signature)",
          en: "Signature",
        },
        role: {
          ar: "64 بايتًا",
          en: "64 bytes",
        },
        detail: {
          ar: "يرافق الرسالة علنًا.",
          en: "Travels publicly with the message.",
        },
        examples: [
          "64B sig",
        ],
        hue: 180,
      },
      {
        id: "public",
        label: {
          ar: "المفتاح العام (Public)",
          en: "Public",
        },
        role: {
          ar: "منشور وموثوق الهوية",
          en: "Published, identity-bound",
        },
        detail: {
          ar: "أي شخص يتحقق به.",
          en: "Anyone verifies with it.",
        },
        examples: [
          "32B public",
        ],
        hue: 150,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "نجاح أو رفض",
          en: "Pass or reject",
        },
        detail: {
          ar: "عبث واحد يفشل التحقق كليًا.",
          en: "One tamper fails verification entirely.",
        },
        examples: [
          "verified ✓",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · توقيع خاص",
          en: "1 · Private sign",
        },
        body: {
          ar: "الخاص يوقّع بصمة الرسالة.",
          en: "Private signs the message hash.",
        },
        nodeIndex: 0,
        payload: "sign",
      },
      {
        title: {
          ar: "2 · نشر",
          en: "2 · Publish",
        },
        body: {
          ar: "رسالة وتوقيع ومفتاح عام.",
          en: "Message, signature, public key.",
        },
        nodeIndex: 1,
        payload: "public",
      },
      {
        title: {
          ar: "3 · تحقق عالمي",
          en: "3 · World verifies",
        },
        body: {
          ar: "أي شخص يتحقق دون سر.",
          en: "Anyone verifies with no secret.",
        },
        nodeIndex: 2,
        payload: "verify",
      },
      {
        title: {
          ar: "4 · عبث ينكشف",
          en: "4 · Tamper exposed",
        },
        body: {
          ar: "تعديل يفشل التحقق فورًا.",
          en: "Modification fails verification instantly.",
        },
        nodeIndex: 3,
        payload: "✗",
      },
    ],
  },
  "cryptography/pki-certificates-tls": {
    title: {
      ar: "محاكاة: مصافحة TLS 1.3 (TLS 1.3 Handshake)",
      en: "Simulation: the TLS 1.3 handshake",
    },
    intro: {
      ar: "من عرض العميل إلى شهادة الخادم إلى مفاتيح جلسة AEAD.",
      en: "From client offer to server certificate to AEAD session keys.",
    },
    layout: "flow",
    nodes: [
      {
        id: "client",
        label: {
          ar: "المتصفح (Browser)",
          en: "Browser",
        },
        role: {
          ar: "X25519 مؤقت",
          en: "Ephemeral X25519",
        },
        detail: {
          ar: "يعرض قدراته وقيمة تبادل مؤقتة.",
          en: "Offers capabilities and an ephemeral exchange value.",
        },
        examples: [
          "ClientHello",
        ],
        hue: 210,
      },
      {
        id: "server",
        label: {
          ar: "الخادم (Server)",
          en: "Server",
        },
        role: {
          ar: "شهادة وتوقيع",
          en: "Certificate and signature",
        },
        detail: {
          ar: "يرد بشهادته ويوقّع المصافحة بخاصه.",
          en: "Replies with certificate, signs handshake with private key.",
        },
        examples: [
          "Certificate",
        ],
        hue: 180,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "سلسلة حتى جذر",
          en: "Chain to root",
        },
        detail: {
          ar: "المتصفح يفحص السلسلة والاسم والصلاحية.",
          en: "Browser checks chain, name, and validity.",
        },
        examples: [
          "trust store",
        ],
        hue: 150,
      },
      {
        id: "session",
        label: {
          ar: "الجلسة (Session)",
          en: "Session",
        },
        role: {
          ar: "مفاتيح AEAD",
          en: "AEAD keys",
        },
        detail: {
          ar: "بيانات مشفرة موثّقة بسرية أمامية.",
          en: "Authenticated-encrypted data with forward secrecy.",
        },
        examples: [
          "AES-GCM",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عرض",
          en: "1 · Offer",
        },
        body: {
          ar: "قدرات وقيمة X25519 مؤقتة.",
          en: "Capabilities and ephemeral X25519.",
        },
        nodeIndex: 0,
        payload: "ClientHello",
      },
      {
        title: {
          ar: "2 · شهادة",
          en: "2 · Certificate",
        },
        body: {
          ar: "خادم يثبت هويته بتوقيع سلطة.",
          en: "Server proves identity via authority signature.",
        },
        nodeIndex: 1,
        payload: "cert",
      },
      {
        title: {
          ar: "3 · تحقق",
          en: "3 · Verify",
        },
        body: {
          ar: "سلسلة واسم وصلاحية وإلغاء.",
          en: "Chain, name, validity, revocation.",
        },
        nodeIndex: 2,
        payload: "✓",
      },
      {
        title: {
          ar: "4 · جلسة آمنة",
          en: "4 · Secure session",
        },
        body: {
          ar: "مفاتيح AEAD لكل البيانات.",
          en: "AEAD keys for all data.",
        },
        nodeIndex: 3,
        payload: "TLS 1.3 ✓",
      },
    ],
  },
  "cryptography/password-storage-jwt-tokens": {
    title: {
      ar: "محاكاة: دخول آمن ورمز (Secure Login and Token)",
      en: "Simulation: secure login and token",
    },
    intro: {
      ar: "كلمة مرور تُقارن بناتج Argon2id ثم جلسة محمية تصدر.",
      en: "Password compared against Argon2id output, then a protected session is issued.",
    },
    layout: "flow",
    nodes: [
      {
        id: "login",
        label: {
          ar: "الدخول (Login)",
          en: "Login",
        },
        role: {
          ar: "كلمة مرور عبر TLS",
          en: "Password over TLS",
        },
        detail: {
          ar: "تصل عبر قناة مشفرة موثّقة فقط.",
          en: "Arrives only over an authenticated encrypted channel.",
        },
        examples: [
          "HTTPS",
        ],
        hue: 210,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "Argon2id بملح",
          en: "Argon2id with salt",
        },
        detail: {
          ar: "إعادة حساب ومقارنة ثابتة الزمن.",
          en: "Recompute and constant-time compare.",
        },
        examples: [
          "salt + hash",
        ],
        hue: 180,
      },
      {
        id: "session",
        label: {
          ar: "الجلسة (Session)",
          en: "Session",
        },
        role: {
          ar: "رمز عشوائي 32 بايتًا",
          en: "Random 32-byte token",
        },
        detail: {
          ar: "يُخزن بصمته خادميًا ويُرسل Cookie محميًا.",
          en: "Stored hashed server-side, sent as protected cookie.",
        },
        examples: [
          "HttpOnly",
        ],
        hue: 150,
      },
      {
        id: "revoke",
        label: {
          ar: "الإلغاء (Revoke)",
          en: "Revoke",
        },
        role: {
          ar: "فوري عند الحاجة",
          en: "Instant when needed",
        },
        detail: {
          ar: "تسريب أو خروج يلغي الجلسة فورًا.",
          en: "Leak or logout revokes the session instantly.",
        },
        examples: [
          "revoked ✓",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وصول آمن",
          en: "1 · Secure arrival",
        },
        body: {
          ar: "كلمة مرور عبر TLS فقط.",
          en: "Password over TLS only.",
        },
        nodeIndex: 0,
        payload: "HTTPS",
      },
      {
        title: {
          ar: "2 · مقارنة بطيئة",
          en: "2 · Slow compare",
        },
        body: {
          ar: "Argon2id بملح المستخدم.",
          en: "Argon2id with the user's salt.",
        },
        nodeIndex: 1,
        payload: "verify",
      },
      {
        title: {
          ar: "3 · جلسة محمية",
          en: "3 · Protected session",
        },
        body: {
          ar: "Cookie عشوائي HttpOnly Secure.",
          en: "Random HttpOnly Secure cookie.",
        },
        nodeIndex: 2,
        payload: "session",
      },
      {
        title: {
          ar: "4 · إلغاء",
          en: "4 · Revoke",
        },
        body: {
          ar: "خروج أو تسريب ينهي الجلسة.",
          en: "Logout or leak ends the session.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/e2e-messaging-signal-double-ratchet": {
    title: {
      ar: "محاكاة: رسالة Signal (Signal Message)",
      en: "Simulation: a Signal message",
    },
    intro: {
      ar: "من حزمة مفاتيح مسبقة إلى سقاطة إلى مشفر يعبر الخادم.",
      en: "From prekey bundle to ratchet to ciphertext crossing the server.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sender",
        label: {
          ar: "المرسل (Sender)",
          en: "Sender",
        },
        role: {
          ar: "جهاز يشفّر",
          en: "Encrypting device",
        },
        detail: {
          ar: "يشتق مفتاح رسالة جديدًا بالسقاطة.",
          en: "Derives a fresh message key via the ratchet.",
        },
        examples: [
          "ratchet key",
        ],
        hue: 210,
      },
      {
        id: "server",
        label: {
          ar: "الخادم (Server)",
          en: "Server",
        },
        role: {
          ar: "ينقل مشفرًا فقط",
          en: "Relays ciphertext only",
        },
        detail: {
          ar: "لا مفاتيح فك عنده إطلاقًا.",
          en: "Holds no decryption keys at all.",
        },
        examples: [
          "ciphertext",
        ],
        hue: 180,
      },
      {
        id: "receiver",
        label: {
          ar: "المستقبل (Receiver)",
          en: "Receiver",
        },
        role: {
          ar: "جهاز يفك فقط",
          en: "Decrypting device only",
        },
        detail: {
          ar: "مفتاح الرسالة يُحذف بعد الفك.",
          en: "Message key deleted after decryption.",
        },
        examples: [
          "plaintext ✓",
        ],
        hue: 150,
      },
      {
        id: "safety",
        label: {
          ar: "رقم الأمان (Safety)",
          en: "Safety",
        },
        role: {
          ar: "تحقق هوية",
          en: "Identity check",
        },
        detail: {
          ar: "بصمة هويتي الطرفين خارجيًا.",
          en: "Both identity fingerprints verified out-of-band.",
        },
        examples: [
          "safety number",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بدء جلسة",
          en: "1 · Session start",
        },
        body: {
          ar: "حزمة مفاتيح مسبقة موقعة.",
          en: "Signed prekey bundle.",
        },
        nodeIndex: 0,
        payload: "X3DH",
      },
      {
        title: {
          ar: "2 · سقاطة",
          en: "2 · Ratchet",
        },
        body: {
          ar: "مفتاح جديد لهذه الرسالة.",
          en: "Fresh key for this message.",
        },
        nodeIndex: 1,
        payload: "double ratchet",
      },
      {
        title: {
          ar: "3 · عبور أعمى",
          en: "3 · Blind relay",
        },
        body: {
          ar: "خادم ينقل مشفرًا لا يقرأه.",
          en: "Server relays unreadable ciphertext.",
        },
        nodeIndex: 2,
        payload: "E2EE",
      },
      {
        title: {
          ar: "4 · فك وحذف",
          en: "4 · Decrypt and delete",
        },
        body: {
          ar: "فك على الجهاز وحذف مفتاح الرسالة.",
          en: "Decrypt on device, delete message key.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/storage-encryption-key-management": {
    title: {
      ar: "محاكاة: مغلف مفاتيح (Key Envelope)",
      en: "Simulation: a key envelope",
    },
    intro: {
      ar: "بيانات بمفتاح بيانات، ومفتاح بيانات مغلّف برئيسي KMS.",
      en: "Data under a data key; data key wrapped by a KMS master.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "البيانات (Data)",
          en: "Data",
        },
        role: {
          ar: "ملف سري",
          en: "Secret file",
        },
        detail: {
          ar: "تُشفّر بـAEAD ومفتاح بيانات عشوائي.",
          en: "Encrypted with AEAD and a random data key.",
        },
        examples: [
          "secret file",
        ],
        hue: 210,
      },
      {
        id: "datakey",
        label: {
          ar: "مفتاح البيانات (Data Key)",
          en: "Data Key",
        },
        role: {
          ar: "256 بت عشوائي",
          en: "Random 256-bit",
        },
        detail: {
          ar: "واحد لكل ملف أو سر غالبًا.",
          en: "Usually one per file or secret.",
        },
        examples: [
          "AES-256",
        ],
        hue: 180,
      },
      {
        id: "kms",
        label: {
          ar: "KMS",
          en: "kms",
        },
        role: {
          ar: "مفتاح رئيسي محمي",
          en: "Protected master key",
        },
        detail: {
          ar: "يغلّف مفتاح البيانات بسجل تدقيق.",
          en: "Wraps the data key with audit logging.",
        },
        examples: [
          "master key",
        ],
        hue: 150,
      },
      {
        id: "store",
        label: {
          ar: "التخزين (Storage)",
          en: "Storage",
        },
        role: {
          ar: "حزمة علنية الشكل",
          en: "Public-form package",
        },
        detail: {
          ar: "مشفر ومفتاح مغلّف وNonce ومعرّف مفتاح.",
          en: "Ciphertext, wrapped key, nonce, key ID.",
        },
        examples: [
          "package",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مفتاح بيانات",
          en: "1 · Data key",
        },
        body: {
          ar: "عشوائي لهذا السر وحده.",
          en: "Random for this secret alone.",
        },
        nodeIndex: 0,
        payload: "data key",
      },
      {
        title: {
          ar: "2 · تشفير AEAD",
          en: "2 · AEAD encrypt",
        },
        body: {
          ar: "بيانات موثّقة السياق بـAAD.",
          en: "Context-authenticated data via AAD.",
        },
        nodeIndex: 1,
        payload: "AES-GCM",
      },
      {
        title: {
          ar: "3 · تغليف KMS",
          en: "3 · KMS wrap",
        },
        body: {
          ar: "رئيسي يشفّر مفتاح البيانات.",
          en: "Master encrypts the data key.",
        },
        nodeIndex: 2,
        payload: "wrapped",
      },
      {
        title: {
          ar: "4 · تخزين آمن",
          en: "4 · Safe storage",
        },
        body: {
          ar: "حزمة بلا مفاتيح مكشوفة.",
          en: "Package with no exposed keys.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/crypto-attacks-quantum-pqc": {
    title: {
      ar: "محاكاة: هجرة ما بعد الكم (Post-Quantum Migration)",
      en: "Simulation: post-quantum migration",
    },
    intro: {
      ar: "من جرد خوارزميات إلى تبادل هجين إلى رشاقة دائمة.",
      en: "From algorithm inventory to hybrid exchange to lasting agility.",
    },
    layout: "flow",
    nodes: [
      {
        id: "inventory",
        label: {
          ar: "الجرد (Inventory)",
          en: "Inventory",
        },
        role: {
          ar: "أين كل خوارزمية؟",
          en: "Where is each algorithm?",
        },
        detail: {
          ar: "RSA وECC وAES وصيغ وإصدارات موثقة.",
          en: "RSA, ECC, AES, formats, and versions documented.",
        },
        examples: [
          "crypto inventory",
        ],
        hue: 210,
      },
      {
        id: "classify",
        label: {
          ar: "التصنيف (Classify)",
          en: "Classify",
        },
        role: {
          ar: "عمر السرية",
          en: "Secrecy lifetime",
        },
        detail: {
          ar: "بيانات عقود أولًا في الهجرة.",
          en: "Decade-secret data migrates first.",
        },
        examples: [
          "long-lived first",
        ],
        hue: 180,
      },
      {
        id: "hybrid",
        label: {
          ar: "الهجين (Hybrid)",
          en: "Hybrid",
        },
        role: {
          ar: "X25519 + ML-KEM",
          en: "X25519 + ML-KEM",
        },
        detail: {
          ar: "أمان كلاسيكي وما بعد كمومي معًا.",
          en: "Classical and post-quantum security together.",
        },
        examples: [
          "hybrid TLS",
        ],
        hue: 150,
      },
      {
        id: "agility",
        label: {
          ar: "الرشاقة (Agility)",
          en: "Agility",
        },
        role: {
          ar: "تبديل بلا إعادة بناء",
          en: "Swap without rebuilding",
        },
        detail: {
          ar: "صيغ بإصدار ومعرّفات خوارزمية ومفتاح.",
          en: "Versioned formats with algorithm and key IDs.",
        },
        examples: [
          "crypto agility",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جرد",
          en: "1 · Inventory",
        },
        body: {
          ar: "كل خوارزمية ومفتاح وصيغة.",
          en: "Every algorithm, key, and format.",
        },
        nodeIndex: 0,
        payload: "inventory",
      },
      {
        title: {
          ar: "2 · تصنيف",
          en: "2 · Classify",
        },
        body: {
          ar: "عمر سرية البيانات يرتب الأولوية.",
          en: "Secrecy lifetime sets priority.",
        },
        nodeIndex: 1,
        payload: "classify",
      },
      {
        title: {
          ar: "3 · هجين",
          en: "3 · Hybrid",
        },
        body: {
          ar: "X25519 مع ML-KEM معًا.",
          en: "X25519 together with ML-KEM.",
        },
        nodeIndex: 2,
        payload: "hybrid",
      },
      {
        title: {
          ar: "4 · رشاقة",
          en: "4 · Agility",
        },
        body: {
          ar: "تبديل مستقبلي بسلاسة موثقة.",
          en: "Smooth documented future swaps.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "cryptography/capstone-secure-vault-design": {
    title: {
      ar: "محاكاة: خزنة أسرار كاملة (Complete Secrets Vault)",
      en: "Simulation: a complete secrets vault",
    },
    intro: {
      ar: "من مصادقة قوية إلى مغلف KMS إلى تدقيق وتدوير.",
      en: "From strong authentication to KMS envelope to auditing and rotation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "auth",
        label: {
          ar: "المصادقة (Auth)",
          en: "Auth",
        },
        role: {
          ar: "MFA وصلاحيات دنيا",
          en: "MFA and least privilege",
        },
        detail: {
          ar: "هوية بشرية أو آلية بنطاق ضيق.",
          en: "Human or machine identity with narrow scope.",
        },
        examples: [
          "MFA",
          "scoped token",
        ],
        hue: 210,
      },
      {
        id: "envelope",
        label: {
          ar: "المغلف (Envelope)",
          en: "Envelope",
        },
        role: {
          ar: "AEAD ومفتاح بيانات",
          en: "AEAD and data key",
        },
        detail: {
          ar: "كل سر بمفتاحه وNonce وAAD سياقه.",
          en: "Each secret with its key, nonce, and context AAD.",
        },
        examples: [
          "AES-GCM",
        ],
        hue: 180,
      },
      {
        id: "kms",
        label: {
          ar: "KMS/HSM",
          en: "kms",
        },
        role: {
          ar: "مفتاح رئيسي محمي",
          en: "Protected master key",
        },
        detail: {
          ar: "يغلّف مفاتيح البيانات بسجل تدقيق.",
          en: "Wraps data keys with audit logging.",
        },
        examples: [
          "master key",
        ],
        hue: 150,
      },
      {
        id: "ops",
        label: {
          ar: "التشغيل (Operations)",
          en: "Operations",
        },
        role: {
          ar: "تدقيق وتدوير واستجابة",
          en: "Audit, rotation, response",
        },
        detail: {
          ar: "تنبيه ونسخ مختبر وتدوير عند شك.",
          en: "Alerts, tested backup, rotation on suspicion.",
        },
        examples: [
          "audit log",
        ],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تهديد ومصادقة",
          en: "1 · Threat and auth",
        },
        body: {
          ar: "نموذج تهديد وهوية قوية دنيا الصلاحيات.",
          en: "Threat model and strong least-privilege identity.",
        },
        nodeIndex: 0,
        payload: "MFA",
      },
      {
        title: {
          ar: "2 · مغلف AEAD",
          en: "2 · Envelope AEAD",
        },
        body: {
          ar: "سر بمفتاح بيانات وسياق موثّق.",
          en: "Secret under data key with authenticated context.",
        },
        nodeIndex: 1,
        payload: "AES-GCM",
      },
      {
        title: {
          ar: "3 · KMS",
          en: "3 · KMS",
        },
        body: {
          ar: "رئيسي يغلّف ولا يغادر حدوده.",
          en: "Master wraps and never leaves its boundary.",
        },
        nodeIndex: 2,
        payload: "KMS",
      },
      {
        title: {
          ar: "4 · تشغيل آمن",
          en: "4 · Secure operations",
        },
        body: {
          ar: "تدقيق وتدوير ونسخ مختبر واستجابة.",
          en: "Audit, rotation, tested backup, response.",
        },
        nodeIndex: 3,
        payload: "100-point rubric ✓",
      },
    ],
  },
};
