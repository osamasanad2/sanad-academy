import type { CourseLesson } from "@/data/course-types";

export const cryptographyUnit2Lessons: CourseLesson[] = [
  {
    slug: "symmetric-aes-modes",
    titleAr: "التشفير المتماثل (Symmetric Encryption) وAES وأوضاع التشغيل (Modes)",
    titleEn: "Symmetric encryption, AES, and modes of operation",
    summaryAr: "مفتاح واحد للتشفير والفك: AES كتل 128 بت، ولماذا ECB يسرّب الأنماط، وكيف تعمل CBC وCTR، ولماذا IV العشوائي شرط لا خيار.",
    summaryEn: "One key to encrypt and decrypt: AES 128-bit blocks, why ECB leaks patterns, how CBC and CTR work, and why a random IV is mandatory.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/pubs/fips/197/final",
    prerequisitesAr: [
      "الوحدة الأولى: بصمات وHMAC وعشوائية.",
    ],
    prerequisitesEn: [
      "Unit 1: hashes, HMAC, randomness.",
    ],
    objectivesAr: [
      "شرح التشفير المتماثل ومتى يتفوق على غير المتماثل.",
      "وصف AES: كتلة 128 بت ومفاتيح 128/192/256.",
      "إثبات تسرّب الأنماط في ECB عمليًا.",
      "التمييز بين CBC وCTR والحشو (Padding) وIV.",
      "تشفير ملف بـOpenSSL وفكه والتحقق منه.",
    ],
    objectivesEn: [
      "Explain symmetric encryption and when it beats asymmetric.",
      "Describe AES: 128-bit blocks, 128/192/256-bit keys.",
      "Demonstrate ECB pattern leakage in practice.",
      "Distinguish CBC, CTR, padding, and IV.",
      "Encrypt and decrypt a file with OpenSSL and verify.",
    ],
    explanationAr: [
      "التشفير المتماثل (Symmetric Encryption) يستخدم المفتاح السري نفسه للتشفير والفك، وهو سريع جدًا فيشفر الملفات والاتصالات الكبيرة. مشكلته الوحيدة: كيف يصل المفتاح للطرف الآخر بأمان؟ هذا ما تحله الوحدة غير المتماثلة لاحقًا.",
      "AES معيار العالم منذ 2001: يشفّر كتلًا (Blocks) من 128 بت بمفاتيح 128 أو 192 أو 256 بت عبر جولات خلط واستبدال. لم يُكسر عمليًا بمفتاح صحيح؛ الاختراقات تأتي من سوء الاستخدام لا من الرياضيات.",
      "وضع التشغيل (Mode) يحدد كيف تترابط الكتل. ECB يشفّر كل كتلة وحدها فتتشابه الكتل المتشابهة في المشفر وتتسرب صورة البيانات. CBC يربط كل كتلة بسابقتها مع متجه ابتدائي IV عشوائي، وCTR يحوّل AES إلى تيار مفاتيح يخالط النص بعملية XOR.",
      "المتجه الابتدائي (IV) أو الرقم لمرة واحدة (Nonce) يجب أن يكون فريدًا لكل رسالة بنفس المفتاح، ولا يحتاج سرية فيُرسل مع المشفر. إعادة استخدام IV في CTR تعني إعادة تيار المفاتيح نفسه، وXOR رسالتين يكشف XOR أصليهما.",
    ],
    explanationEn: [
      "Symmetric encryption uses the same secret key to encrypt and decrypt; it is very fast, so it encrypts files and bulk traffic. Its one problem: how does the key reach the other side safely? The asymmetric lessons solve that later.",
      "AES has been the world standard since 2001: it encrypts 128-bit blocks with 128, 192, or 256-bit keys through mixing and substitution rounds. It is not practically broken with a correct key; breaches come from misuse, not mathematics.",
      "The mode defines how blocks chain. ECB encrypts each block alone, so identical blocks give identical ciphertext and data structure leaks. CBC chains each block to the previous with a random initialization vector (IV); CTR turns AES into a keystream XORed with the text.",
      "The IV or nonce must be unique per message under one key; it need not be secret and travels with the ciphertext. Reusing an IV in CTR reuses the keystream, and XORing two ciphertexts reveals the XOR of the plaintexts.",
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
            "(1) printf تطبع النص secret note بلا سطر جديد.",
            "(2) openssl enc أداة التشفير، و-aes-256-cbc تختار AES بمفتاح 256 ووضع CBC.",
            "(3) -base64 -A تعرض الناتج نصًا في سطر واحد.",
            "(4) -pass pass:demo كلمة مرور تعليمية فقط، و-pbkdf2 يشتق منها مفتاحًا، و-S ملح ثابت لجعل الناتج قابلًا لإعادة الإنتاج في الدرس.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) printf prints secret note with no newline.",
            "(2) openssl enc is the encryption tool; -aes-256-cbc selects AES-256 in CBC mode.",
            "(3) -base64 -A shows output as one line of text.",
            "(4) -pass pass:demo is a teaching password only; -pbkdf2 derives a key from it; -S fixes the salt so the lesson output reproduces.",
          ],
        },
        code: {
          language: "bash",
          snippet: "printf 'secret note' | openssl enc -aes-256-cbc -base64 -A -pass pass:demo -pbkdf2 -S 0102030405060708",
          explanation: {
            ar: "في الإنتاج لا ملح ثابت ولا كلمة مرور في سطر الأوامر؛ هنا فقط لترى ناتجًا ثابتًا تتحقق منه.",
            en: "In production: no fixed salt, no password on the command line; here only so you can verify a fixed output.",
          },
          expectedOutput: "tYajwO19ShFhLEN/WD+JMw==",
        },
      },
      {
        title: {
          ar: "ECB يسرّب الصورة: جرّب بنفسك",
          en: "ECB leaks the picture: try it",
        },
        paragraphs: {
          ar: [
            "شفّر نصًا فيه كتلتان متطابقتان بوضع ECB ولاحظ تكرار النمط في المشفر، ثم كرر بـCBC ولاحظ اختفاء التكرار. هذه التجربة الصغيرة تشرح لماذا صورة البطريق المشهورة تبقى مرئية بعد ECB.",
            "القاعدة: ECB ممنوع للبيانات الحقيقية. الأوضاع الحديثة المفضلة AEAD مثل AES-GCM في الدرس التالي لأنها تضيف المصادقة أيضًا.",
          ],
          en: [
            "Encrypt text with two identical blocks in ECB and notice the repeated ciphertext pattern; repeat with CBC and watch repetition vanish. This small experiment explains why the famous penguin picture stays visible after ECB.",
            "Rule: ECB is forbidden for real data. Preferred modern modes are AEAD like AES-GCM next lesson, adding authentication too.",
          ],
        },
        code: {
          language: "bash",
          snippet: "printf 'hello sanad hello sanad!' | openssl enc -aes-256-ecb -base64 -A -pass pass:demo -pbkdf2 -S 0102030405060708",
          explanation: {
            ar: "نص بكتلتين شبه متطابقتين مشفرًا بـECB للملاحظة والمقارنة.",
            en: "Text with two near-identical blocks encrypted in ECB for observation.",
          },
          expectedOutput: "0mloPgn94fm60yRHmc4LKMy2Dt1/FCr9yWcpS18OYzM=",
        },
      },
      {
        title: {
          ar: "الحشو (Padding) وأخطاؤه",
          en: "Padding and its pitfalls",
        },
        paragraphs: {
          ar: [
            "CBC يحتاج مضاعفات 16 بايتًا، فيُضاف حشو PKCS#7 يملأ الكتلة الأخيرة ويُزال عند الفك. إذا كشف الخادم «حشو خاطئ» مقابل «بيانات خاطئة» نشأ هجوم حشو (Padding Oracle) يفك الرسالة بلا مفتاح عبر أسئلة متكررة.",
            "العلاج الجذري: مصادقة المشفر قبل فكه، وهو ما يفعله AES-GCM تلقائيًا. لا تفك أبدًا بيانات غير موثقة ثم تتصرف بناء على نوع الخطأ.",
          ],
          en: [
            "CBC needs multiples of 16 bytes, so PKCS#7 padding fills the last block and is removed on decryption. If a server reveals 'bad padding' versus 'bad data', a padding oracle attack decrypts without the key through repeated questions.",
            "The root cure: authenticate ciphertext before decrypting, which AES-GCM does automatically. Never decrypt unauthenticated data and act on error types.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أي وضع AES؟",
          en: "Which AES mode?",
        },
        headers: {
          ar: [
            "الوضع",
            "مصادقة؟",
            "الحكم",
          ],
          en: [
            "Mode",
            "Authentication?",
            "Verdict",
          ],
        },
        rows: [
          {
            cellsAr: [
              "ECB",
              "لا",
              "ممنوع: يسرّب الأنماط",
            ],
            cellsEn: [
              "ECB",
              "No",
              "Forbidden: leaks patterns",
            ],
          },
          {
            cellsAr: [
              "CBC",
              "لا، يحتاج HMAC",
              "قديم، بحذر شديد",
            ],
            cellsEn: [
              "CBC",
              "No, needs HMAC",
              "Legacy, extreme care",
            ],
          },
          {
            cellsAr: [
              "CTR",
              "لا، يحتاج HMAC",
              "سريع لكن IV فريد حتمًا",
            ],
            cellsEn: [
              "CTR",
              "No, needs HMAC",
              "Fast but unique IV mandatory",
            ],
          },
          {
            cellsAr: [
              "GCM (AEAD)",
              "نعم مدمجة",
              "الاختيار الحديث",
            ],
            cellsEn: [
              "GCM (AEAD)",
              "Yes, built in",
              "The modern choice",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: ECB لبيانات حقيقية",
          en: "Mistake: ECB for real data",
        },
        body: {
          ar: "الكتل المتشابهة تتكرر في المشفر فتتسرب البنية والصورة.",
          en: "Identical blocks repeat in ciphertext, leaking structure and pictures.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إعادة IV أو Nonce بنفس المفتاح",
          en: "Mistake: reusing IV/nonce under one key",
        },
        body: {
          ar: "في CTR/GCM يعاد تيار المفاتيح فينكشف XOR الرسالتين.",
          en: "In CTR/GCM the keystream repeats, exposing the plaintexts' XOR.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير بلا مصادقة",
          en: "Mistake: encryption without authentication",
        },
        body: {
          ar: "المهاجم يعدّل المشفر ولا يُكشف؛ استخدم AEAD أو أضف HMAC.",
          en: "Attackers modify ciphertext undetected; use AEAD or add HMAC.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شفّر وافك ملفًا",
          en: "Exercise: encrypt and decrypt a file",
        },
        prompt: {
          ar: "شفّر ملفًا نصيًا بـAES-256-CBC عبر OpenSSL ثم فكه وقارن الأصل بالبصمة.",
          en: "Encrypt a text file with AES-256-CBC via OpenSSL, decrypt it, and compare hashes with the original.",
        },
        requirements: {
          ar: [
            "كلمة مرور من متغير بيئة لا من سطر الأوامر الظاهر.",
            "بصمة قبل وبعد متطابقة.",
          ],
          en: [
            "Password from an environment variable, not visible command line.",
            "Matching before/after hashes.",
          ],
        },
        hint: {
          ar: "openssl enc -aes-256-cbc -pbkdf2 -in -out ثم -d للفك.",
          en: "openssl enc -aes-256-cbc -pbkdf2 -in -out, then -d to decrypt.",
        },
      },
      {
        title: {
          ar: "تمرين: اشرح تسرب ECB",
          en: "Exercise: explain ECB leakage",
        },
        prompt: {
          ar: "اشرح بجملتين لماذا تبقى صورة مشفرة بـECB مرئية المعالم.",
          en: "Explain in two sentences why an ECB-encrypted picture keeps visible features.",
        },
        requirements: {
          ar: [
            "اربط الكتل المتطابقة بالألوان المتطابقة.",
          ],
          en: [
            "Link identical blocks to identical colors.",
          ],
        },
        hint: {
          ar: "ماذا يحدث لكتلتين بلون واحد؟",
          en: "What happens to two same-color blocks?",
        },
      },
    ],
    takeawaysAr: [
      "المتماثل سريع ومشكلته توزيع المفتاح.",
      "AES كتل 128 بت ومفاتيح حتى 256.",
      "ECB ممنوع، وIV فريد لكل رسالة.",
      "التشفير الحديث يحتاج مصادقة AEAD.",
    ],
    takeawaysEn: [
      "Symmetric is fast; its problem is key distribution.",
      "AES: 128-bit blocks, keys up to 256.",
      "ECB forbidden; unique IV per message.",
      "Modern encryption needs AEAD authentication.",
    ],
    glossary: [
      {
        term: "Symmetric Encryption",
        termAr: "التشفير المتماثل",
        definition: {
          ar: "مفتاح واحد سري للتشفير والفك معًا.",
          en: "One secret key for both encryption and decryption.",
        },
      },
      {
        term: "Block Cipher",
        termAr: "شيفرة الكتل",
        definition: {
          ar: "تشفير قطع ثابتة الحجم مثل 128 بت في AES.",
          en: "Encrypting fixed-size chunks, 128 bits in AES.",
        },
      },
      {
        term: "IV / Nonce",
        termAr: "المتجه الابتدائي",
        definition: {
          ar: "قيمة فريدة لكل رسالة تبدأ التشفير ولا تحتاج سرية.",
          en: "A unique per-message starting value needing no secrecy.",
        },
      },
      {
        term: "Padding",
        termAr: "الحشو",
        definition: {
          ar: "بايتات تملأ الكتلة الأخيرة وتُزال عند الفك.",
          en: "Bytes filling the last block, removed on decryption.",
        },
      },
    ],
    code: "# تشفير ملف وفكه بـOpenSSL (كلمة المرور من البيئة)\n# openssl enc -aes-256-cbc -pbkdf2 -in note.txt -out note.enc -pass env:PW\n# openssl enc -d -aes-256-cbc -pbkdf2 -in note.enc -out note.out -pass env:PW",
    quiz: [
      {
        questionAr: "لماذا ECB خطير؟",
        questionEn: "Why is ECB dangerous?",
        optionsAr: [
          "بطيء جدًا",
          "مفتاحه قصير",
          "الكتل المتطابقة تعطي مشفرًا متطابقًا فيتسرب النمط",
          "لا يعمل على ملفات",
        ],
        optionsEn: [
          "Too slow",
          "Short key",
          "Identical blocks give identical ciphertext, leaking patterns",
          "Does not work on files",
        ],
        answer: 2,
        explanationAr: "البنية تبقى مرئية في المشفر.",
        explanationEn: "Structure stays visible in ciphertext.",
      },
      {
        questionAr: "IV يجب أن يكون:",
        questionEn: "The IV must be:",
        optionsAr: [
          "سريًا دائمًا",
          "ثابتًا لكل الرسائل",
          "طويلًا كالرسالة",
          "فريدًا لكل رسالة بنفس المفتاح",
        ],
        optionsEn: [
          "Always secret",
          "Fixed for all messages",
          "As long as the message",
          "Unique per message under one key",
        ],
        answer: 3,
        explanationAr: "الفريد شرط، والسرية غير مطلوبة.",
        explanationEn: "Uniqueness is required; secrecy is not.",
      },
      {
        questionAr: "AES يشفّر كتلًا بحجم:",
        questionEn: "AES encrypts blocks of:",
        optionsAr: [
          "128 بت",
          "256 بت دائمًا",
          "64 بت",
          "8 بت",
        ],
        optionsEn: [
          "128 bits",
          "Always 256 bits",
          "64 bits",
          "8 bits",
        ],
        answer: 0,
        explanationAr: "الكتلة 128 والمفتاح 128/192/256.",
        explanationEn: "Block 128; key 128/192/256.",
      },
      {
        questionAr: "إعادة Nonce في CTR تكشف:",
        questionEn: "Reusing a nonce in CTR reveals:",
        optionsAr: [
          "المفتاح مباشرة",
          "XOR النصين الأصليين",
          "طول الرسالة فقط",
          "لا شيء",
        ],
        optionsEn: [
          "The key directly",
          "The XOR of the two plaintexts",
          "Only message length",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "تيار مفاتيح واحد يلغي نفسه بـXOR.",
        explanationEn: "One keystream cancels itself under XOR.",
      },
    ],
  },
  {
    slug: "aead-aes-gcm-chacha20",
    titleAr: "التشفير الموثّق (AEAD): AES-GCM وChaCha20-Poly1305",
    titleEn: "Authenticated encryption (AEAD): AES-GCM and ChaCha20-Poly1305",
    summaryAr: "تشفير ومصادقة في عملية واحدة: AES-GCM وChaCha20-Poly1305، البيانات المرتبطة (AAD)، وانضباط Nonce، ولماذا هذا هو الافتراضي الحديث.",
    summaryEn: "Encryption and authentication in one operation: AES-GCM and ChaCha20-Poly1305, associated data (AAD), nonce discipline, and why this is the modern default.",
    duration: "60 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8439",
    prerequisitesAr: [
      "AES وأوضاع التشغيل وIV.",
    ],
    prerequisitesEn: [
      "AES, modes, and IV.",
    ],
    objectivesAr: [
      "تعريف AEAD وما يضمنه معًا.",
      "شرح مكونات AES-GCM: مفتاح وNonce ومشفر ورمز مصادقة.",
      "استخدام البيانات المرتبطة AAD لحماية الترويسات.",
      "مقارنة AES-GCM وChaCha20-Poly1305 واختيار المناسب.",
      "تطبيق انضباط Nonce ومنع إعادة الاستخدام.",
    ],
    objectivesEn: [
      "Define AEAD and what it guarantees together.",
      "Explain AES-GCM parts: key, nonce, ciphertext, authentication tag.",
      "Use associated data (AAD) to protect headers.",
      "Compare AES-GCM and ChaCha20-Poly1305 and choose.",
      "Apply nonce discipline and prevent reuse.",
    ],
    explanationAr: [
      "التشفير الموثّق مع بيانات مرتبطة (AEAD) يجمع السرية والمصادقة في عملية واحدة: يخرج مشفرًا ورمز مصادقة (Tag)، وأي تعديل في المشفر أو الرمز يجعل الفك يفشل كليًا بدل إخراج نص معبث به. هذا هو الافتراضي الحديث في TLS والمراسلة وتخزين الأسرار.",
      "AES-GCM يبني تيار مفاتيح بوضع CTR ويحسب رمز مصادقة بضرب في حقل غالوا (GHASH). سريع جدًا على معالجات فيها تعليمات AES، لكن إعادة Nonce بنفس المفتاح كارثية: تكشف XOR النصين وتتيح تزوير الرموز.",
      "ChaCha20-Poly1305 بديل برمجي سريع وآمن على الهواتف والمعالجات بلا تعليمات AES، وهو خيار TLS 1.3 الثاني. القاعدة العملية: مكتبتك تختار المناسب للجهاز، وأنت تضمن مفتاحًا عشوائيًا وNonce فريدًا.",
      "البيانات المرتبطة (AAD) بيانات لا تُشفّر لكنها تُوثّق: ترويسة فيها معرّف المستخدم أو إصدار الصيغة. تعديلها يفشل الفك، فلا يستطيع مهاجم نقل مشفر من سياق لآخر.",
    ],
    explanationEn: [
      "Authenticated encryption with associated data (AEAD) combines confidentiality and authentication in one operation: it outputs ciphertext plus an authentication tag, and any modification makes decryption fail entirely instead of releasing tampered text. This is the modern default in TLS, messaging, and secret storage.",
      "AES-GCM builds a CTR keystream and computes a tag via Galois-field multiplication (GHASH). Very fast on CPUs with AES instructions, but nonce reuse under one key is catastrophic: it reveals plaintext XOR and enables tag forgery.",
      "ChaCha20-Poly1305 is a fast software alternative, safe on phones and CPUs without AES instructions, and TLS 1.3's second choice. Practical rule: your library picks what fits the device; you guarantee a random key and unique nonce.",
      "Associated data (AAD) is authenticated but not encrypted: a header with user ID or format version. Modifying it fails decryption, so attackers cannot move ciphertext between contexts.",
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
            "(1) نستورد AESGCM من مكتبة cryptography المعروفة.",
            "(2) نستورد os لعشوائية نظام التشغيل.",
            "(3) نولّد مفتاح 256 بت عشوائيًا.",
            "(4) ننشئ كائن التشفير بالمفتاح.",
            "(5) Nonce عشوائي 12 بايتًا، فريد لهذه الرسالة.",
            "(6) نشفّر secret note مع ترويسة موثقة header فيخرج مشفر ورمز.",
            "(7) نفك بنفس المفتاح وNonce والترويسة فيعود النص.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import AESGCM from the well-known cryptography library.",
            "(2) Import os for OS randomness.",
            "(3) Generate a random 256-bit key.",
            "(4) Create the cipher object with the key.",
            "(5) A random 12-byte nonce, unique for this message.",
            "(6) Encrypt secret note with authenticated header; ciphertext plus tag come out.",
            "(7) Decrypt with same key, nonce, and header; text returns.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.ciphers.aead import AESGCM\nimport os\nkey = AESGCM.generate_key(256)\naesgcm = AESGCM(key)\nnonce = os.urandom(12)\nct = aesgcm.encrypt(nonce, b\"secret note\", b\"header\")\nprint(aesgcm.decrypt(nonce, ct, b\"header\"))",
          explanation: {
            ar: "غيّر حرفًا في المشفر أو الترويسة وسيُرفض الفك كليًا. هكذا يعمل AEAD.",
            en: "Change one character in ciphertext or header and decryption is rejected entirely. That is AEAD.",
          },
          expectedOutput: "b'secret note'",
        },
      },
      {
        title: {
          ar: "انضباط Nonce: عدّاد أم عشوائي؟",
          en: "Nonce discipline: counter or random?",
        },
        paragraphs: {
          ar: [
            "Nonce في GCM طوله 12 بايتًا غالبًا. عدّاد متزايد يضمن عدم التكرار إذا حُفظ بأمان، والعشوائي آمن حتى نحو 2^32 رسالة بنفس المفتاح قبل خطر التصادم. الأنظمة الكبيرة تدير المفاتيح وتبدّلها قبل حدود الخطر.",
            "قاعدة لا تُكسر: نفس المفتاح + نفس Nonce = كارثة. إذا شككت، بدّل المفتاح.",
          ],
          en: [
            "GCM nonces are usually 12 bytes. An increasing counter guarantees uniqueness if stored safely; random is safe up to about 2^32 messages per key before collision risk. Large systems manage and rotate keys before danger limits.",
            "Unbreakable rule: same key + same nonce = disaster. If in doubt, rotate the key.",
          ],
        },
        code: {
          language: "python",
          snippet: "import os\nnonces = {os.urandom(12) for _ in range(1000)}\nprint(len(nonces))",
          explanation: {
            ar: "ألف Nonce عشوائي كلها فريدة عمليًا.",
            en: "A thousand random nonces, practically all unique.",
          },
          expectedOutput: "1000",
        },
      },
      {
        title: {
          ar: "ماذا تخزن وترسل مع المشفر؟",
          en: "What to store and send with ciphertext?",
        },
        paragraphs: {
          ar: [
            "حزمة المشفر القياسية: إصدار صيغة + Nonce + مشفر + رمز مصادقة، وغالبًا معرّف مفتاح ليعرف الفك أي مفتاح يستخدم عند التدوير. كلها علنية عدا المفتاح نفسه الذي يعيش في مدير أسرار أو KMS.",
            "وثّق الصيغة من اليوم الأول؛ مشفر بلا إصدار يصبح لغزًا عند أول ترقية خوارزمية.",
          ],
          en: [
            "The standard ciphertext package: format version + nonce + ciphertext + tag, often a key ID so decryption knows which key after rotation. All public except the key itself, living in a secret manager or KMS.",
            "Document the format from day one; unversioned ciphertext becomes a puzzle at the first algorithm upgrade.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "AES-GCM أم ChaCha20-Poly1305؟",
          en: "AES-GCM or ChaCha20-Poly1305?",
        },
        headers: {
          ar: [
            "المعيار",
            "AES-GCM",
            "ChaCha20-Poly1305",
          ],
          en: [
            "Criterion",
            "AES-GCM",
            "ChaCha20-Poly1305",
          ],
        },
        rows: [
          {
            cellsAr: [
              "الأسرع على",
              "معالجات بتعليمات AES",
              "هواتف وبرمجيات بحتة",
            ],
            cellsEn: [
              "Fastest on",
              "CPUs with AES instructions",
              "Phones, pure software",
            ],
          },
          {
            cellsAr: [
              "حساسية Nonce",
              "كارثية عند التكرار",
              "خطيرة أيضًا",
            ],
            cellsEn: [
              "Nonce sensitivity",
              "Catastrophic on reuse",
              "Also dangerous",
            ],
          },
          {
            cellsAr: [
              "الاستخدام",
              "TLS وتخزين عام",
              "TLS ومراسلة وهواتف",
            ],
            cellsEn: [
              "Use",
              "TLS, general storage",
              "TLS, messaging, phones",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: إعادة Nonce بنفس المفتاح",
          en: "Mistake: nonce reuse under one key",
        },
        body: {
          ar: "تكشف XOR النصين وتتيح التزوير في GCM؛ عدّاد أو عشوائي منضبط.",
          en: "Reveals plaintext XOR and enables GCM forgery; use disciplined counter or random.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قبول نص مفكوك جزئيًا عند فشل الرمز",
          en: "Mistake: accepting partial plaintext on tag failure",
        },
        body: {
          ar: "AEAD إما نجاح كامل أو رفض كامل؛ لا تعالج شيئًا قبل التحقق.",
          en: "AEAD is all-or-nothing; process nothing before verification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان توثيق الترويسة بـAAD",
          en: "Mistake: not authenticating headers with AAD",
        },
        body: {
          ar: "مهاجم ينقل المشفر لسياق آخر؛ اربطه بمعرّف وإصدار في AAD.",
          en: "Attackers move ciphertext to another context; bind ID and version in AAD.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عبث وانكشاف",
          en: "Exercise: tamper and detect",
        },
        prompt: {
          ar: "شفّر رسالة بـAES-GCM ثم اقلب بتًا في المشفر وحاول الفك وسجّل الخطأ.",
          en: "Encrypt with AES-GCM, flip one ciphertext bit, attempt decryption, and record the error.",
        },
        requirements: {
          ar: [
            "استخدم مكتبة cryptography كما في المثال.",
            "لا تقبل أي نص جزئي.",
          ],
          en: [
            "Use the cryptography library as in the example.",
            "Accept no partial text.",
          ],
        },
        hint: {
          ar: "bytes معدل: ct[:-1] + bytes([ct[-1]^1]).",
          en: "Modified bytes: ct[:-1] + bytes([ct[-1]^1]).",
        },
      },
      {
        title: {
          ar: "تمرين: صمم حزمة مشفر",
          en: "Exercise: design a ciphertext package",
        },
        prompt: {
          ar: "صمم صيغة تخزين سر مشفر: الحقول وأطوالها ومكان المفتاح ومعرّفه.",
          en: "Design an encrypted-secret storage format: fields, lengths, key location and ID.",
        },
        requirements: {
          ar: [
            "إصدار وNonce ورمز ومعرّف مفتاح.",
            "AAD يربط مالك السر.",
          ],
          en: [
            "Version, nonce, tag, key ID.",
            "AAD binding the secret's owner.",
          ],
        },
        hint: {
          ar: "ماذا يحتاج الفك بعد سنة وتدوير مفتاح؟",
          en: "What does decryption need after a year and key rotation?",
        },
      },
    ],
    takeawaysAr: [
      "AEAD = سرية + مصادقة في عملية واحدة.",
      "أي عبث يفشل الفك كليًا.",
      "Nonce فريد بنفس المفتاح قانون لا يُكسر.",
      "AAD يوثّق الترويسات ويربط السياق.",
    ],
    takeawaysEn: [
      "AEAD = confidentiality + authentication in one operation.",
      "Any tampering fails decryption entirely.",
      "Unique nonce per key is an unbreakable law.",
      "AAD authenticates headers and binds context.",
    ],
    glossary: [
      {
        term: "AEAD",
        termAr: "التشفير الموثّق",
        definition: {
          ar: "تشفير ومصادقة معًا مع بيانات مرتبطة اختيارية.",
          en: "Encryption plus authentication with optional associated data.",
        },
      },
      {
        term: "Tag",
        termAr: "رمز المصادقة",
        definition: {
          ar: "قيمة تثبت سلامة المشفر وتفشل عند العبث.",
          en: "A value proving ciphertext integrity, failing on tamper.",
        },
      },
      {
        term: "AAD",
        termAr: "البيانات المرتبطة",
        definition: {
          ar: "بيانات موثقة غير مشفرة كالترويسات.",
          en: "Authenticated unencrypted data like headers.",
        },
      },
      {
        term: "Nonce",
        termAr: "الرقم لمرة واحدة",
        definition: {
          ar: "قيمة فريدة لكل عملية تشفير بنفس المفتاح.",
          en: "A unique value per encryption under one key.",
        },
      },
    ],
    code: "from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305\nimport os\nkey = ChaCha20Poly1305.generate_key()\nchacha = ChaCha20Poly1305(key)\nnonce = os.urandom(12)\nct = chacha.encrypt(nonce, b\"hello\", b\"aad\")\nprint(chacha.decrypt(nonce, ct, b\"aad\"))",
    quiz: [
      {
        questionAr: "AEAD يضمن:",
        questionEn: "AEAD guarantees:",
        optionsAr: [
          "السرية فقط",
          "المصادقة فقط",
          "عدم الإنكار",
          "السرية والمصادقة معًا",
        ],
        optionsEn: [
          "Only confidentiality",
          "Only authentication",
          "Non-repudiation",
          "Confidentiality and authentication together",
        ],
        answer: 3,
        explanationAr: "مشفر ورمز مصادقة في عملية واحدة.",
        explanationEn: "Ciphertext and tag in one operation.",
      },
      {
        questionAr: "إعادة Nonce في AES-GCM بنفس المفتاح:",
        questionEn: "Reusing a GCM nonce under one key:",
        optionsAr: [
          "كارثية: تكشف XOR وتتيح التزوير",
          "آمنة إذا قصُرت الرسالة",
          "تبطئ فقط",
          "تطيل الرمز",
        ],
        optionsEn: [
          "Catastrophic: reveals XOR, enables forgery",
          "Safe for short messages",
          "Only slows down",
          "Lengthens the tag",
        ],
        answer: 0,
        explanationAr: "أخطر خطأ استخدام في GCM.",
        explanationEn: "The most dangerous GCM usage error.",
      },
      {
        questionAr: "AAD تُستخدم لـ:",
        questionEn: "AAD is used to:",
        optionsAr: [
          "إخفاء المفتاح",
          "توثيق ترويسات غير مشفرة وربط السياق",
          "ضغط المشفر",
          "توليد Nonce",
        ],
        optionsEn: [
          "Hide the key",
          "Authenticate unencrypted headers and bind context",
          "Compress ciphertext",
          "Generate nonces",
        ],
        answer: 1,
        explanationAr: "تعديلها يفشل الفك رغم أنها علنية.",
        explanationEn: "Modifying it fails decryption though it is public.",
      },
      {
        questionAr: "عند فشل رمز المصادقة يجب:",
        questionEn: "When the tag fails you must:",
        optionsAr: [
          "قبول النص الجزئي",
          "تجاهل الرمز",
          "رفض كل شيء وعدم معالجة أي نص",
          "إعادة المحاولة بمفتاح آخر عشوائيًا",
        ],
        optionsEn: [
          "Accept partial plaintext",
          "Ignore the tag",
          "Reject everything, process no plaintext",
          "Retry with a random other key",
        ],
        answer: 2,
        explanationAr: "AEAD نجاح كامل أو رفض كامل.",
        explanationEn: "AEAD is all-or-nothing.",
      },
    ],
  },
  {
    slug: "key-derivation-hkdf-pbkdf2",
    titleAr: "اشتقاق المفاتيح (Key Derivation): HKDF وPBKDF2 والملح (Salt)",
    titleEn: "Key derivation: HKDF, PBKDF2, and salt",
    summaryAr: "من سر واحد إلى مفاتيح كثيرة آمنة: HKDF للأسرار القوية، وPBKDF2 البطيء لكلمات المرور، ودور الملح وسياق الاشتقاق.",
    summaryEn: "From one secret to many safe keys: HKDF for strong secrets, slow PBKDF2 for passwords, and the roles of salt and derivation context.",
    duration: "60 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc5869",
    prerequisitesAr: [
      "AEAD وNonce والمفاتيح العشوائية.",
    ],
    prerequisitesEn: [
      "AEAD, nonces, and random keys.",
    ],
    objectivesAr: [
      "شرح لماذا لا نستخدم السر الخام مفتاحًا مباشرة.",
      "اشتقاق مفاتيح منفصلة بـHKDF وسياقات مختلفة.",
      "استخدام PBKDF2 بملح وتكرارات مناسبة لكلمة مرور.",
      "التمييز بين HKDF وPBKDF2 وArgon2 ومتى كل منها.",
      "تجنب إعادة استخدام مفتاح واحد لأغراض متعددة.",
    ],
    objectivesEn: [
      "Explain why raw secrets are not used directly as keys.",
      "Derive separate keys with HKDF and different contexts.",
      "Use PBKDF2 with salt and suitable iterations for a password.",
      "Distinguish HKDF, PBKDF2, and Argon2 and when each applies.",
      "Avoid reusing one key for multiple purposes.",
    ],
    explanationAr: [
      "اشتقاق المفاتيح (Key Derivation) يحوّل سرًا مدخلًا إلى مفاتيح نظيفة منفصلة لكل غرض: مفتاح تشفير ومفتاح مصادقة ومفتاح جلسة، كل بسياق (Context) مختلف، فلا يؤدي تسريب مفتاح غرض إلى كشف الباقي.",
      "HKDF مصمم لأسرار قوية أصلًا كنتاج تبادل مفاتيح: مرحلة استخراج (Extract) بملح تنقّي السر، ثم توسعة (Expand) بمعلومة سياق تنتج أي عدد مفاتيح. سريع لأنه لا يحتاج إبطاءً؛ المدخل قوي.",
      "كلمات المرور ضعيفة الإنتروبيا، فتحتاج اشتقاقًا بطيئًا عمدًا: PBKDF2 يكرر البصمة مئات آلاف المرات مع ملح (Salt) عشوائي فريد لكل مستخدم، فيصبح كل تخمين مكلفًا وتفشل جداول قوس قزح (Rainbow Tables) الجاهزة.",
      "الملح ليس سرًا ويُخزن بجانب الناتج؛ وظيفته التفريد لا الإخفاء. ومعلومة السياق في HKDF تفصل الأغراض: نفس السر مع سياقين مختلفين يعطي مفتاحين لا علاقة بينهما عمليًا.",
    ],
    explanationEn: [
      "Key derivation turns an input secret into clean separate keys per purpose: encryption key, authentication key, session key, each with a different context, so leaking one purpose's key does not expose the rest.",
      "HKDF is built for already-strong secrets like key-exchange output: an extract phase with salt purifies the secret, then expand with context info produces any number of keys. Fast, because no slowing is needed; the input is strong.",
      "Passwords have low entropy, needing deliberately slow derivation: PBKDF2 repeats hashing hundreds of thousands of times with a unique random salt per user, making each guess costly and defeating precomputed rainbow tables.",
      "Salt is not secret and is stored beside the output; its job is uniqueness, not hiding. HKDF context info separates purposes: same secret with two contexts gives practically unrelated keys.",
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
            "(2) pbkdf2_hmac تشتق مفتاحًا من كلمة مرور correct horse.",
            "(3) الملح salt1234 تعليمي ثابت هنا؛ في الإنتاج عشوائي فريد لكل مستخدم.",
            "(4) 100000 تكرار يبطئ كل تخمين؛ الإنتاج الحديث يستخدم أكثر بكثير.",
            "(5) نطبع المفتاح المشتق سداسيًا عشريًا.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import hashlib.",
            "(2) pbkdf2_hmac derives a key from the password correct horse.",
            "(3) Salt salt1234 is a fixed teaching value; in production it is random and unique per user.",
            "(4) 100,000 iterations slow each guess; modern production uses far more.",
            "(5) Print the derived key in hex.",
          ],
        },
        code: {
          language: "python",
          snippet: "import hashlib\nderived = hashlib.pbkdf2_hmac('sha256', b'correct horse', b'salt1234', 100000)\nprint(derived.hex())",
          explanation: {
            ar: "غيّر الملح حرفًا واحدًا وسيختلف المفتاح كليًا رغم نفس كلمة المرور.",
            en: "Change one salt character and the key differs completely despite the same password.",
          },
          expectedOutput: "050a8770473d092e7744a9cdd25315c0763c1bbd9768f5cb96b69f72ef49df01",
        },
      },
      {
        title: {
          ar: "HKDF عمليًا بسياقين",
          en: "HKDF in practice with two contexts",
        },
        paragraphs: {
          ar: [
            "من سر مشترك واحد نشتق مفتاح تشفير بسياق chat-enc ومفتاح مصادقة بسياق chat-mac. تسريب أحدهما لا يكشف الآخر ولا السر الأصلي، وهذا فصل أغراض (Key Separation) أساسي في تصميم البروتوكولات.",
            "مكتبة cryptography توفر HKDF جاهزة؛ لا تنفذها يدويًا في الإنتاج رغم بساطة وصفها.",
          ],
          en: [
            "From one shared secret we derive an encryption key with context chat-enc and a MAC key with chat-mac. Leaking one reveals neither the other nor the original secret—key separation, fundamental in protocol design.",
            "The cryptography library provides ready HKDF; do not hand-implement it in production despite its simple description.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.kdf.hkdf import HKDF\nfrom cryptography.hazmat.primitives import hashes\nk = HKDF(hashes.SHA256(), 32, b'salt1234', b'chat-enc').derive(b'shared-secret')\nprint(k.hex())",
          explanation: {
            ar: "اشتقاق مفتاح تشفير 32 بايتًا بسياق chat-enc من سر مشترك.",
            en: "Deriving a 32-byte encryption key with chat-enc context from a shared secret.",
          },
          expectedOutput: "<64 hex chars: derived chat-enc key>",
        },
      },
      {
        title: {
          ar: "PBKDF2 أم Argon2؟",
          en: "PBKDF2 or Argon2?",
        },
        paragraphs: {
          ar: [
            "PBKDF2 يعتمد على التكرار فقط فيتفوق عليه عتاد التخمين المتوازي (GPU). Argon2id يستهلك ذاكرة كبيرة أيضًا فيصعّب التوازي، وهو المفضل الحديث لكلمات المرور حيثما توفر. PBKDF2 يبقى مقبولًا بتكرارات عالية عند قيود التوافق.",
            "HKDF بالمقابل ليس لكلمات المرور إطلاقًا: سريع عمدًا لأن مدخله قوي، واستخدامه لكلمة مرور يترك التخمين رخيصًا.",
          ],
          en: [
            "PBKDF2 relies on iteration alone, so parallel guessing hardware (GPUs) excels against it. Argon2id also consumes large memory, hindering parallelism, and is the modern password favorite where available. PBKDF2 remains acceptable with high iterations under compatibility constraints.",
            "HKDF, conversely, is never for passwords: deliberately fast because its input is strong; using it on a password leaves guessing cheap.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أي اشتقاق لأي مدخل؟",
          en: "Which derivation for which input?",
        },
        headers: {
          ar: [
            "المدخل",
            "الأداة",
            "لماذا",
          ],
          en: [
            "Input",
            "Tool",
            "Why",
          ],
        },
        rows: [
          {
            cellsAr: [
              "سر تبادل مفاتيح قوي",
              "HKDF",
              "سريع وفصل سياقات",
            ],
            cellsEn: [
              "Strong key-exchange secret",
              "HKDF",
              "Fast, context separation",
            ],
          },
          {
            cellsAr: [
              "كلمة مرور مستخدم",
              "Argon2id ثم PBKDF2",
              "بطء وملح ضد التخمين",
            ],
            cellsEn: [
              "User password",
              "Argon2id, else PBKDF2",
              "Slowness and salt vs guessing",
            ],
          },
          {
            cellsAr: [
              "مفتاح رئيسي لأغراض",
              "HKDF بسياقات",
              "مفتاح منفصل لكل غرض",
            ],
            cellsEn: [
              "Master key for purposes",
              "HKDF with contexts",
              "Separate key per purpose",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: HKDF لكلمة مرور",
          en: "Mistake: HKDF for a password",
        },
        body: {
          ar: "سريع عمدًا فيبقى التخمين رخيصًا؛ كلمات المرور تحتاج بطئًا وملحًا.",
          en: "Deliberately fast, leaving guessing cheap; passwords need slowness and salt.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ملح ثابت أو مشترك بين المستخدمين",
          en: "Mistake: fixed or shared salt",
        },
        body: {
          ar: "الملح يجب أن يكون عشوائيًا فريدًا لكل مستخدم وإلا عادت الجداول الجاهزة.",
          en: "Salt must be random and unique per user, or precomputed tables return.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح واحد لكل الأغراض",
          en: "Mistake: one key for every purpose",
        },
        body: {
          ar: "تسريب غرض يكشف الكل؛ اشتق مفتاحًا بسياق لكل غرض.",
          en: "One purpose's leak exposes all; derive a contextual key per purpose.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملحان مفتاحان",
          en: "Exercise: two salts, two keys",
        },
        prompt: {
          ar: "اشتق مفتاح PBKDF2 من نفس كلمة المرور بملحين مختلفين وقارن.",
          en: "Derive PBKDF2 keys from the same password with two salts and compare.",
        },
        requirements: {
          ar: [
            "نفس التكرارات في الحالتين.",
          ],
          en: [
            "Same iterations both times.",
          ],
        },
        hint: {
          ar: "غيّر حرف ملح واحدًا فقط.",
          en: "Change just one salt character.",
        },
        solution: {
          language: "python",
          code: "import hashlib\nfor salt in [b'salt1234', b'salt1235']:\n    print(hashlib.pbkdf2_hmac('sha256', b'pw', salt, 100000).hex()[:16])",
          explanation: {
            ar: "مفتاحان مختلفان تمامًا من كلمة مرور واحدة.",
            en: "Two completely different keys from one password.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر الاشتقاق",
          en: "Exercise: choose the derivation",
        },
        prompt: {
          ar: "اختر وعلّل: (1) ناتج ECDH، (2) كلمة مرور دخول، (3) مفاتيح جلسة من مفتاح رئيسي.",
          en: "Choose and justify: (1) ECDH output, (2) login password, (3) session keys from a master key.",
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
          ar: "قوة المدخل تحدد السرعة.",
          en: "Input strength decides speed.",
        },
      },
    ],
    takeawaysAr: [
      "الاشتقاق يفصل المفاتيح بالأغراض والسياقات.",
      "HKDF للأسرار القوية، والبطء لكلمات المرور.",
      "الملح فريد عشوائي وليس سرًا.",
      "Argon2id مفضل حديثًا لكلمات المرور.",
    ],
    takeawaysEn: [
      "Derivation separates keys by purpose and context.",
      "HKDF for strong secrets, slowness for passwords.",
      "Salt is unique, random, and not secret.",
      "Argon2id is the modern password favorite.",
    ],
    glossary: [
      {
        term: "Key Derivation",
        termAr: "اشتقاق المفاتيح",
        definition: {
          ar: "تحويل سر مدخل إلى مفاتيح نظيفة منفصلة الأغراض.",
          en: "Turning an input secret into clean purpose-separated keys.",
        },
      },
      {
        term: "Salt",
        termAr: "الملح",
        definition: {
          ar: "قيمة عشوائية فريدة تفرد الاشتقاق لكل مستخدم.",
          en: "A unique random value individualizing derivation per user.",
        },
      },
      {
        term: "HKDF",
        termAr: "اشتقاق بالبصمة",
        definition: {
          ar: "اشتقاق سريع للأسرار القوية بملح وسياق.",
          en: "Fast derivation for strong secrets with salt and context.",
        },
      },
      {
        term: "Rainbow Table",
        termAr: "جدول قوس قزح",
        definition: {
          ar: "بصمات محسوبة مسبقًا لكلمات شائعة يكسرها الملح.",
          en: "Precomputed hashes of common passwords, defeated by salt.",
        },
      },
    ],
    code: "import hashlib, secrets\n# اشتقاق من كلمة مرور بملح عشوائي فريد\nsalt = secrets.token_bytes(16)\nkey = hashlib.pbkdf2_hmac('sha256', b'user password', salt, 600000)\nprint(len(salt), len(key))",
    quiz: [
      {
        questionAr: "HKDF مناسب لـ:",
        questionEn: "HKDF suits:",
        optionsAr: [
          "أسرار قوية كناتج تبادل مفاتيح",
          "كلمات مرور ضعيفة",
          "تخزين كلمات المرور",
          "توليد عشوائية",
        ],
        optionsEn: [
          "Strong secrets like key-exchange output",
          "Weak passwords",
          "Password storage",
          "Randomness generation",
        ],
        answer: 0,
        explanationAr: "سريع لأن مدخله قوي أصلًا.",
        explanationEn: "Fast because its input is already strong.",
      },
      {
        questionAr: "وظيفة الملح الأساسية:",
        questionEn: "Salt's main job:",
        optionsAr: [
          "إخفاء كلمة المرور",
          "تفريد الاشتقاق لكل مستخدم ضد الجداول الجاهزة",
          "إطالة المفتاح",
          "تشفير الناتج",
        ],
        optionsEn: [
          "Hiding the password",
          "Individualizing derivation per user against precomputed tables",
          "Lengthening the key",
          "Encrypting the output",
        ],
        answer: 1,
        explanationAr: "الملح علني وفريد، لا سري.",
        explanationEn: "Salt is public and unique, not secret.",
      },
      {
        questionAr: "لماذا اشتقاق كلمة المرور بطيء؟",
        questionEn: "Why is password derivation slow?",
        optionsAr: [
          "لإبطاء المستخدم",
          "لزيادة طول المفتاح",
          "لرفع كلفة كل تخمين على المهاجم",
          "لأنه قديم",
        ],
        optionsEn: [
          "To slow the user",
          "To lengthen the key",
          "To raise the cost of every attacker guess",
          "Because it is old",
        ],
        answer: 2,
        explanationAr: "بطء مقصود ضد التخمين الشامل.",
        explanationEn: "Deliberate slowness against brute force.",
      },
      {
        questionAr: "سياقان مختلفان في HKDF من نفس السر يعطيان:",
        questionEn: "Two HKDF contexts from one secret give:",
        optionsAr: [
          "نفس المفتاح",
          "مفتاحًا أطول",
          "خطأ دائمًا",
          "مفتاحين لا علاقة عملية بينهما",
        ],
        optionsEn: [
          "The same key",
          "A longer key",
          "Always an error",
          "Two practically unrelated keys",
        ],
        answer: 3,
        explanationAr: "هذا فصل الأغراض بالمفاتيح.",
        explanationEn: "That is key separation by purpose.",
      },
    ],
  },
  {
    slug: "rsa-public-key-encryption",
    titleAr: "التشفير غير المتماثل (Asymmetric) وRSA: مفتاح عام وخاص",
    titleEn: "Asymmetric encryption and RSA: public and private keys",
    summaryAr: "زوج مفاتيح يحل مشكلة التوزيع: العام يُنشر والخاص يبقى سرًا، رياضيات RSA بمثال صغير، وحشو OAEP، ولماذا نشفّر مفاتيح جلسة لا رسائل كاملة.",
    summaryEn: "A key pair solving distribution: public is published, private stays secret, RSA math in a tiny example, OAEP padding, and why we encrypt session keys, not whole messages.",
    duration: "65 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8017",
    prerequisitesAr: [
      "التشفير المتماثل ومشكلة توزيع المفتاح.",
    ],
    prerequisitesEn: [
      "Symmetric encryption and the key-distribution problem.",
    ],
    objectivesAr: [
      "شرح زوج المفاتيح العام والخاص واتجاهي الاستخدام.",
      "تتبع RSA التعليمي الصغير: p وq وn وe وd.",
      "شرح صعوبة التحليل إلى عوامل (Factoring) كأساس أمان RSA.",
      "استخدام حشو OAEP ورفض RSA الخام.",
      "تصميم تشفير هجين: RSA لمفتاح جلسة وAES للبيانات.",
    ],
    objectivesEn: [
      "Explain public/private pairs and both usage directions.",
      "Trace tiny teaching RSA: p, q, n, e, d.",
      "Explain factoring difficulty as RSA's security base.",
      "Use OAEP padding and reject raw RSA.",
      "Design hybrid encryption: RSA for a session key, AES for data.",
    ],
    explanationAr: [
      "التشفير غير المتماثل (Asymmetric Encryption) يستخدم زوج مفاتيح مرتبطًا رياضيًا: عام (Public Key) يُنشر للعالم فيشفّر به أي شخص، وخاص (Private Key) يبقى سرًا فيفك وحده. هكذا يرسل لك غريب رسالة سرية دون سر مشترك مسبق، وتنحل مشكلة توزيع المفتاح.",
      "RSA يبنى على ضرب عددين أوليين كبيرين p وq في n، ونشر n وأس عام e، وإبقاء الأس الخاص d سرًا. ضرب الأوليين سهل، وتحليل n إلى عامليه (Factoring) صعب جدًا عند 2048 بت فأكثر، وهذا عدم التماثل الحسابي هو الأمان.",
      "RSA الخام حتمي وقابل للعبث الرياضي، فلا يُستخدم أبدًا مباشرة؛ حشو OAEP يضيف عشوائية وبنية تتحقق عند الفك. وأي مكتبة حديثة تفرض OAEP أو ترفض الخام.",
      "RSA بطيء ومحدود الحجم، فالتصميم الواقعي هجين (Hybrid Encryption): ولّد مفتاح جلسة AES عشوائيًا، شفّر البيانات به بسرعة، وشفّر مفتاح الجلسة وحده بالمفتاح العام للمستقبل. هكذا تعمل البريد الآمن وTLS تاريخيًا.",
    ],
    explanationEn: [
      "Asymmetric encryption uses a mathematically linked key pair: a public key published to the world so anyone can encrypt, and a private key kept secret that alone decrypts. A stranger can send you a secret with no prior shared secret, solving key distribution.",
      "RSA multiplies two large primes p and q into n, publishes n and public exponent e, and keeps private exponent d secret. Multiplying primes is easy; factoring n back is very hard at 2048 bits and beyond—that computational asymmetry is the security.",
      "Raw RSA is deterministic and mathematically malleable, never used directly; OAEP padding adds randomness and structure verified on decryption. Modern libraries enforce OAEP or refuse raw.",
      "RSA is slow and size-limited, so real design is hybrid encryption: generate a random AES session key, encrypt data fast with it, and encrypt only the session key with the recipient's public key. That is how secure email and historical TLS work.",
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
            "(1) أوليان تعليميان صغيران p وq؛ الحقيقيان بمئات الأرقام.",
            "(2) n حاصل ضربهما ويُنشر مع e.",
            "(3) e الأس العام وd الأس الخاص المحسوب منهما سرًا.",
            "(4) رسالتنا الرقم m=65.",
            "(5) التشفير: m أس e باقي قسمة n.",
            "(6) نطبع n والمشفر c والفك بالمفتاح الخاص فيعود 65.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Tiny teaching primes p and q; real ones have hundreds of digits.",
            "(2) n is their product, published with e.",
            "(3) e is the public exponent; d the private one computed secretly.",
            "(4) Our message is the number m=65.",
            "(5) Encryption: m to the power e modulo n.",
            "(6) Print n, ciphertext c, and private-key decryption returning 65.",
          ],
        },
        code: {
          language: "python",
          snippet: "p, q = 61, 53\nn = p * q\ne, d = 17, 2753\nm = 65\nc = pow(m, e, n)\nprint(n, c, pow(c, d, n))",
          explanation: {
            ar: "مثال تعليمي فقط: أعداد صغيرة تُحلّل فورًا. الحقيقي 2048 بت فأكثر مع OAEP.",
            en: "Teaching example only: tiny numbers factor instantly. Real RSA is 2048+ bits with OAEP.",
          },
          expectedOutput: "3233 2790 65",
        },
      },
      {
        title: {
          ar: "التشفير الهجين خطوة خطوة",
          en: "Hybrid encryption step by step",
        },
        paragraphs: {
          ar: [
            "لإرسال ملف كبير بسرية: (1) ولّد مفتاح AES-GCM عشوائيًا وNonce، (2) شفّر الملف به، (3) شفّر مفتاح AES بالمفتاح العام للمستقبل مع OAEP، (4) أرسل الحزمة. المستقبل يفك مفتاح الجلسة بخاصه ثم يفك الملف.",
            "سرعة المتماثل ومرونة غير المتماثل معًا؛ كل بروتوكول حديث تقريبًا هجين بهذا المعنى.",
          ],
          en: [
            "To send a large file secretly: (1) generate a random AES-GCM key and nonce, (2) encrypt the file, (3) encrypt the AES key with the recipient's public key using OAEP, (4) send the package. The recipient unwraps the session key with their private key, then decrypts the file.",
            "Symmetric speed plus asymmetric flexibility; nearly every modern protocol is hybrid in this sense.",
          ],
        },
        code: {
          language: "bash",
          snippet: "openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out private.pem\nopenssl rsa -in private.pem -pubout -out public.pem",
          explanation: {
            ar: "توليد زوج مفاتيح RSA 2048 واستخراج العام؛ الخاص يبقى سرًا بصلاحيات مقيدة.",
            en: "Generating a 2048-bit RSA pair and extracting the public key; the private stays secret with restricted permissions.",
          },
          expectedOutput: "writing RSA key",
        },
      },
      {
        title: {
          ar: "أحجام RSA وحدودها",
          en: "RSA sizes and limits",
        },
        paragraphs: {
          ar: [
            "2048 بت حد أدنى مقبول اليوم و3072 أفضل لعمر أطول، لأن التحليل يتحسن مع العتاد والخوارزميات. مفاتيح 1024 مكسورة عمليًا للمهاجمين الجادين وممنوعة.",
            "الحاسوب الكمومي الكبير مستقبلًا يكسر RSA بخوارزمية شور (Shor)، ولهذا تنتقل المعايير تدريجيًا لتشفير ما بعد الكم في درس لاحق.",
          ],
          en: [
            "2048 bits is today's acceptable minimum, 3072 better for longer life, as factoring improves with hardware and algorithms. 1024-bit keys are practically broken for serious attackers and forbidden.",
            "A large future quantum computer breaks RSA with Shor's algorithm, so standards gradually move to post-quantum cryptography in a later lesson.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "عام أم خاص؟ اتجاه الاستخدام",
          en: "Public or private? Usage direction",
        },
        headers: {
          ar: [
            "العملية",
            "المفتاح",
            "من يستطيع؟",
          ],
          en: [
            "Operation",
            "Key",
            "Who can?",
          ],
        },
        rows: [
          {
            cellsAr: [
              "تشفير رسالة لك",
              "عامك",
              "أي شخص",
            ],
            cellsEn: [
              "Encrypt a message to you",
              "Your public",
              "Anyone",
            ],
          },
          {
            cellsAr: [
              "فك رسالة لك",
              "خاصك",
              "أنت فقط",
            ],
            cellsEn: [
              "Decrypt a message to you",
              "Your private",
              "Only you",
            ],
          },
          {
            cellsAr: [
              "توقيع منك",
              "خاصك",
              "أنت فقط",
            ],
            cellsEn: [
              "Sign as you",
              "Your private",
              "Only you",
            ],
          },
          {
            cellsAr: [
              "التحقق من توقيعك",
              "عامك",
              "أي شخص",
            ],
            cellsEn: [
              "Verify your signature",
              "Your public",
              "Anyone",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: RSA خام بلا OAEP",
          en: "Mistake: raw RSA without OAEP",
        },
        body: {
          ar: "حتمي وقابل للعبث؛ الحشو العشوائي الموثّق شرط.",
          en: "Deterministic and malleable; randomized verified padding is mandatory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح RSA 1024 أو مشاركة الخاص",
          en: "Mistake: 1024-bit RSA or sharing the private key",
        },
        body: {
          ar: "1024 قابل للتحليل الجاد، والخاص لا يغادر صاحبه أبدًا.",
          en: "1024 is factorable by serious attackers; private keys never leave their owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير ملف كامل بـRSA مباشرة",
          en: "Mistake: encrypting a whole file directly with RSA",
        },
        body: {
          ar: "بطيء ومحدود الحجم؛ هجين: AES للبيانات وRSA لمفتاح الجلسة.",
          en: "Slow and size-limited; hybrid: AES for data, RSA for the session key.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: RSA تعليمي بيدك",
          en: "Exercise: teaching RSA by hand",
        },
        prompt: {
          ar: "بـp=61 وq=53 وe=17 وd=2753 شفّر m=42 ثم فكه بـPython.",
          en: "With p=61, q=53, e=17, d=2753 encrypt m=42 then decrypt in Python.",
        },
        requirements: {
          ar: [
            "استخدم pow بثلاثة وسائط.",
          ],
          en: [
            "Use three-argument pow.",
          ],
        },
        hint: {
          ar: "pow(42,17,3233) ثم pow(c,2753,3233).",
          en: "pow(42,17,3233) then pow(c,2753,3233).",
        },
        solution: {
          language: "python",
          code: "n=3233; c=pow(42,17,n); print(c, pow(c,2753,n))",
          explanation: {
            ar: "يعود الرقم 42 بعد الفك بالمفتاح الخاص.",
            en: "42 returns after private-key decryption.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم إرسالًا هجينًا",
          en: "Exercise: design a hybrid send",
        },
        prompt: {
          ar: "صمم إرسال ملف 100MB بسرية لزميل تعرف مفتاحه العام فقط، خطوة خطوة.",
          en: "Design sending a 100MB file secretly to a colleague whose public key only you know, step by step.",
        },
        requirements: {
          ar: [
            "مفتاح جلسة وNonce وحزمة مرسلة.",
          ],
          en: [
            "Session key, nonce, sent package.",
          ],
        },
        hint: {
          ar: "ما الذي يُشفّر بـRSA تحديدًا؟",
          en: "Exactly what gets RSA-encrypted?",
        },
      },
    ],
    takeawaysAr: [
      "العام يُنشر للتشفير والتحقق، والخاص سر للفك والتوقيع.",
      "أمان RSA في صعوبة تحليل n إلى أولييه.",
      "OAEP شرط، والخام ممنوع.",
      "الواقعي هجين: AES للبيانات وRSA لمفتاح الجلسة.",
    ],
    takeawaysEn: [
      "Public for encrypt/verify, private secret for decrypt/sign.",
      "RSA security rests on factoring n into its primes.",
      "OAEP mandatory, raw forbidden.",
      "Real systems are hybrid: AES for data, RSA for the session key.",
    ],
    glossary: [
      {
        term: "Public Key",
        termAr: "المفتاح العام",
        definition: {
          ar: "يُنشر للعالم للتشفير والتحقق من التوقيع.",
          en: "Published to the world for encryption and signature verification.",
        },
      },
      {
        term: "Private Key",
        termAr: "المفتاح الخاص",
        definition: {
          ar: "يبقى سرًا للفك والتوقيع ولا يغادر صاحبه.",
          en: "Kept secret for decryption and signing, never leaving its owner.",
        },
      },
      {
        term: "Factoring",
        termAr: "التحليل إلى عوامل",
        definition: {
          ar: "تفكيك n إلى أولييه، صعب عند الأحجام الكبيرة.",
          en: "Splitting n into its primes, hard at large sizes.",
        },
      },
      {
        term: "OAEP",
        termAr: "حشو التشفير الأمثل",
        definition: {
          ar: "حشو عشوائي موثّق يجعل RSA آمنًا عمليًا.",
          en: "Randomized verified padding making RSA practically safe.",
        },
      },
    ],
    code: "# RSA تعليمي صغير فقط — الإنتاج بمكتبة وOAEP و2048 بت فأكثر\np, q, e, d = 61, 53, 17, 2753\nn = p * q\nc = pow(65, e, n)\nprint(c, pow(c, d, n))",
    quiz: [
      {
        questionAr: "لتشفير رسالة سرية لشخص تستخدم:",
        questionEn: "To encrypt a secret message to someone you use:",
        optionsAr: [
          "مفتاحه الخاص",
          "مفتاحه العام",
          "مفتاحك الخاص",
          "بصمته",
        ],
        optionsEn: [
          "Their private key",
          "Their public key",
          "Your private key",
          "Their hash",
        ],
        answer: 1,
        explanationAr: "العام يُنشر لهذا الغرض، والخاص وحده يفك.",
        explanationEn: "The public key is published for this; only the private decrypts.",
      },
      {
        questionAr: "أمان RSA يعتمد على صعوبة:",
        questionEn: "RSA security depends on the difficulty of:",
        optionsAr: [
          "ضرب عددين أوليين",
          "حساب بصمة",
          "تحليل n إلى عامليه الأوليين",
          "توليد عشوائية",
        ],
        optionsEn: [
          "Multiplying two primes",
          "Computing a hash",
          "Factoring n into its prime factors",
          "Generating randomness",
        ],
        answer: 2,
        explanationAr: "الضرب سهل والعكس صعب عند 2048 بت.",
        explanationEn: "Multiplication is easy; reversal is hard at 2048 bits.",
      },
      {
        questionAr: "لماذا OAEP؟",
        questionEn: "Why OAEP?",
        optionsAr: [
          "تسريع RSA",
          "تقصير المفتاح",
          "ضغط الرسالة",
          "عشوائية وبنية موثقة ضد عبث RSA الخام",
        ],
        optionsEn: [
          "Speeding RSA",
          "Shortening the key",
          "Compressing the message",
          "Randomness and verified structure against raw-RSA malleability",
        ],
        answer: 3,
        explanationAr: "الخام حتمي وقابل للعبث الرياضي.",
        explanationEn: "Raw RSA is deterministic and malleable.",
      },
      {
        questionAr: "ملف كبير يُرسل بسرية عمليًا بـ:",
        questionEn: "A large file is sent secretly in practice by:",
        optionsAr: [
          "تشفير هجين: AES للملف وRSA لمفتاح الجلسة",
          "RSA لكل بايت",
          "Base64",
          "بصمة SHA-256",
        ],
        optionsEn: [
          "Hybrid: AES for file, RSA for session key",
          "RSA per byte",
          "Base64",
          "SHA-256 hash",
        ],
        answer: 0,
        explanationAr: "سرعة المتماثل ومرونة غير المتماثل.",
        explanationEn: "Symmetric speed, asymmetric flexibility.",
      },
    ],
  },
  {
    slug: "diffie-hellman-ecdh-x25519",
    titleAr: "تبادل المفاتيح (Key Exchange): Diffie-Hellman وECDH وX25519",
    titleEn: "Key exchange: Diffie-Hellman, ECDH, and X25519",
    summaryAr: "سر مشترك عبر قناة مراقبة دون إرساله أبدًا: فكرة Diffie-Hellman بالألوان والأرقام، والمنحنيات الإهليلجية، وX25519 الحديث، والسرية الأمامية.",
    summaryEn: "A shared secret over a watched channel without ever sending it: Diffie-Hellman in colors and numbers, elliptic curves, modern X25519, and forward secrecy.",
    duration: "65 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc7748",
    prerequisitesAr: [
      "RSA وزوج المفاتيح.",
    ],
    prerequisitesEn: [
      "RSA and key pairs.",
    ],
    objectivesAr: [
      "شرح فكرة تبادل المفاتيح دون إرسال السر.",
      "تتبع Diffie-Hellman التعليمي بأرقام صغيرة.",
      "شرح ECDH وX25519 ولماذا مفاتيح أصغر بنفس الأمان.",
      "تعريف السرية الأمامية (Forward Secrecy) وقيمتها.",
      "إدراك أن التبادل وحده لا يصادق الهوية.",
    ],
    objectivesEn: [
      "Explain key exchange without sending the secret.",
      "Trace teaching Diffie-Hellman with small numbers.",
      "Explain ECDH and X25519 and why smaller keys match security.",
      "Define forward secrecy and its value.",
      "Recognize exchange alone does not authenticate identity.",
    ],
    explanationAr: [
      "تبادل مفاتيح Diffie-Hellman (1976) يتيح لطرفين الاتفاق على سر مشترك عبر قناة يراقبها الجميع، دون إرسال السر نفسه أبدًا. تشبيه الألوان: لون عام مشترك، كل طرف يخلط لونه السري ويرسل الخليط، ثم يضيف سره لخليط الآخر فيصلان لنفس اللون النهائي الذي لا يستطيع المراقب فصله.",
      "رياضيًا: أسرار a وb، وقيم عامة g^a وg^b باقي قسمة أولي كبير، والسر المشترك g^(ab) يصله الطرفان من جهتين. عكس ذلك، اللوغاريتم المتقطع (Discrete Logarithm)، صعب حسابيًا عند الأحجام الصحيحة.",
      "ECDH ينقل الفكرة لمنحنيات إهليلجية (Elliptic Curves) فتكفي مفاتيح 256 بت لأمان يعادل RSA 3072 تقريبًا، وX25519 هو الخيار الحديث السريع الآمن التنفيذ في TLS 1.3 والمراسلة. الناتج الخام يمر عبر HKDF قبل أن يصبح مفاتيح جلسة.",
      "السرية الأمامية (Forward Secrecy): مفاتيح تبادل مؤقتة لكل جلسة تُحذف بعدها، فتسريب مفتاحك الطويل غدًا لا يفك محادثات الأمس المسجلة. لكن التبادل وحده لا يثبت من الطرف الآخر؛ المصادقة بالشهادات أو التوقيعات تكمله ضد الرجل في المنتصف (Man-in-the-Middle).",
    ],
    explanationEn: [
      "Diffie-Hellman key exchange (1976) lets two parties agree on a shared secret over a fully watched channel, never sending the secret itself. Paint analogy: a common public color, each mixes in a secret color and sends the mix, then adds their secret to the other's mix—both reach the same final color an observer cannot unmix.",
      "Mathematically: secrets a and b, public values g^a and g^b modulo a large prime, and shared secret g^(ab) reached from both sides. Reversing it—the discrete logarithm—is computationally hard at proper sizes.",
      "ECDH moves the idea to elliptic curves, so 256-bit keys match roughly RSA-3072 security; X25519 is the modern fast, safe-implementation choice in TLS 1.3 and messaging. Raw output passes through HKDF before becoming session keys.",
      "Forward secrecy: ephemeral exchange keys per session, deleted afterward, so leaking your long-term key tomorrow cannot decrypt yesterday's recorded chats. But exchange alone does not prove who the other side is; authentication via certificates or signatures completes it against man-in-the-middle attacks.",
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
            "(1) أولي تعليمي صغير p وأساس g علنيان.",
            "(2) سرا الطرفين a وb لا يغادران جهازيهما.",
            "(3) الطرف الأول يرسل A = g^a باقي قسمة p علنًا.",
            "(4) الثاني يرسل B = g^b علنًا.",
            "(5) كل طرف يرفع قيمة الآخر لسره فيصلان لنفس السر 2، والمراقب رأى 8 و19 فقط.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Tiny teaching prime p and generator g, both public.",
            "(2) The parties' secrets a and b never leave their devices.",
            "(3) First party publicly sends A = g^a mod p.",
            "(4) Second publicly sends B = g^b.",
            "(5) Each raises the other's value to their secret, reaching the same secret 2; the observer saw only 8 and 19.",
          ],
        },
        code: {
          language: "python",
          snippet: "p, g = 23, 5\na, b = 6, 15\nA = pow(g, a, p)\nB = pow(g, b, p)\nprint(A, B, pow(B, a, p), pow(A, b, p))",
          explanation: {
            ar: "أرقام تعليمية تُكسر فورًا؛ الحقيقي X25519 بمفاتيح 256 بت.",
            en: "Teaching numbers break instantly; real life is X25519 with 256-bit keys.",
          },
          expectedOutput: "8 19 2 2",
        },
      },
      {
        title: {
          ar: "X25519 عمليًا بمكتبة",
          en: "X25519 in practice with a library",
        },
        paragraphs: {
          ar: [
            "كل طرف يولّد زوج X25519 مؤقتًا، يتبادلان العام، ويشتق كل منهما نفس السر المشترك ثم يمررانه عبر HKDF لمفاتيح جلسة AES-GCM. هذا قلب TLS 1.3 والمراسلة الحديثة.",
            "لا تنفذ منحنيات بنفسك أبدًا؛ أخطاء التنفيذ والتوقيت تسرّب الأسرار. المكتبات المعروفة فقط.",
          ],
          en: [
            "Each side generates an ephemeral X25519 pair, they exchange public keys, derive the same shared secret, and pass it through HKDF into AES-GCM session keys. This is the heart of TLS 1.3 and modern messaging.",
            "Never implement curves yourself; implementation and timing errors leak secrets. Known libraries only.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey\na = X25519PrivateKey.generate()\nb = X25519PrivateKey.generate()\ns1 = a.exchange(b.public_key())\ns2 = b.exchange(a.public_key())\nprint(s1 == s2, len(s1))",
          explanation: {
            ar: "طرفان يشتقان نفس السر 32 بايتًا دون إرساله.",
            en: "Two sides derive the same 32-byte secret without sending it.",
          },
          expectedOutput: "True 32",
        },
      },
      {
        title: {
          ar: "الرجل في المنتصف: لماذا المصادقة؟",
          en: "Man-in-the-middle: why authentication?",
        },
        paragraphs: {
          ar: [
            "مهاجم نشط يستطيع عمل تبادل منفصل مع كل طرف فيقرأ ويعيد التشفير بينهما، إن لم يتحقق كل طرف من هوية الآخر بشهادة أو توقيع على قيم التبادل. التبادل يعطي سرية ضد متنصت سلبي، والمصادقة تحمي من نشط.",
            "لهذا TLS = تبادل X25519 مؤقت + شهادة موقعة تثبت هوية الخادم + مفاتيح جلسة AEAD.",
          ],
          en: [
            "An active attacker can run separate exchanges with each side, reading and re-encrypting between them, unless each side verifies the other's identity via certificate or signature over the exchange values. Exchange gives secrecy against passive listeners; authentication protects against active ones.",
            "Hence TLS = ephemeral X25519 + signed certificate proving server identity + AEAD session keys.",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تبادل مفاتيح أم تشفير بمفتاح عام؟",
          en: "Key exchange or public-key encryption?",
        },
        headers: {
          ar: [
            "الخاصية",
            "X25519 تبادل",
            "RSA تشفير",
          ],
          en: [
            "Property",
            "X25519 exchange",
            "RSA encryption",
          ],
        },
        rows: [
          {
            cellsAr: [
              "السر المشترك",
              "يُشتق عند الطرفين",
              "يُرسل مغلّفًا",
            ],
            cellsEn: [
              "Shared secret",
              "Derived at both sides",
              "Sent wrapped",
            ],
          },
          {
            cellsAr: [
              "سرية أمامية",
              "نعم بمفاتيح مؤقتة",
              "لا بمفتاح ثابت",
            ],
            cellsEn: [
              "Forward secrecy",
              "Yes, ephemeral keys",
              "No, static key",
            ],
          },
          {
            cellsAr: [
              "حجم المفتاح",
              "32 بايتًا",
              "256 بايتًا فأكثر",
            ],
            cellsEn: [
              "Key size",
              "32 bytes",
              "256+ bytes",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تبادل بلا مصادقة هوية",
          en: "Mistake: exchange without identity authentication",
        },
        body: {
          ar: "رجل في المنتصف يفصل الطرفين؛ وقّع التبادل أو تحقق بشهادة.",
          en: "A man-in-the-middle splits the parties; sign the exchange or verify by certificate.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: استخدام ناتج ECDH الخام مفتاحًا مباشرة",
          en: "Mistake: using raw ECDH output directly as a key",
        },
        body: {
          ar: "مرّره عبر HKDF بسياق الجلسة لتنقيته وفصل الأغراض.",
          en: "Pass it through HKDF with session context to purify and separate purposes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح تبادل ثابتة للأبد",
          en: "Mistake: forever-static exchange keys",
        },
        body: {
          ar: "تفقد السرية الأمامية؛ مؤقت لكل جلسة ثم حذف.",
          en: "You lose forward secrecy; ephemeral per session, then delete.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تبادل تعليمي آخر",
          en: "Exercise: another teaching exchange",
        },
        prompt: {
          ar: "بـp=23 وg=5 وسرين a=4 وb=3 احسب القيم العامة والسر المشترك.",
          en: "With p=23, g=5, secrets a=4, b=3 compute public values and shared secret.",
        },
        requirements: {
          ar: [
            "تحقق أن الطرفين يصلان لنفس الرقم.",
          ],
          en: [
            "Verify both sides reach the same number.",
          ],
        },
        hint: {
          ar: "pow(5,4,23) وpow(5,3,23) ثم الرفع المتبادل.",
          en: "pow(5,4,23), pow(5,3,23), then cross-raising.",
        },
        solution: {
          language: "python",
          code: "p,g=23,5; A=pow(g,4,p); B=pow(g,3,p)\nprint(A,B,pow(B,4,p),pow(A,3,p))",
          explanation: {
            ar: "قيمان عامتان وسر مشترك واحد من جهتين.",
            en: "Two public values and one shared secret from both sides.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اشرح السرية الأمامية",
          en: "Exercise: explain forward secrecy",
        },
        prompt: {
          ar: "اشرح لمدير غير تقني بجملتين لماذا تسريب مفتاح اليوم لا يفك محادثات الأمس مع X25519 المؤقت.",
          en: "Explain to a non-technical manager in two sentences why leaking today's key cannot decrypt yesterday's chats with ephemeral X25519.",
        },
        requirements: {
          ar: [
            "اذكر مفاتيح جلسة محذوفة.",
          ],
          en: [
            "Mention deleted session keys.",
          ],
        },
        hint: {
          ar: "ماذا حُذف بعد كل جلسة؟",
          en: "What was deleted after each session?",
        },
      },
    ],
    takeawaysAr: [
      "سر مشترك يُشتق ولا يُرسل أبدًا.",
      "X25519 حديث TLS والمراسلة بمفاتيح 32 بايتًا.",
      "مؤقت لكل جلسة يعني سرية أمامية.",
      "التبادل بلا مصادقة يقع للرجل في المنتصف.",
    ],
    takeawaysEn: [
      "A shared secret is derived, never sent.",
      "X25519 powers TLS and messaging with 32-byte keys.",
      "Ephemeral per session means forward secrecy.",
      "Unauthenticated exchange falls to man-in-the-middle.",
    ],
    glossary: [
      {
        term: "Key Exchange",
        termAr: "تبادل المفاتيح",
        definition: {
          ar: "اتفاق على سر مشترك عبر قناة علنية دون إرساله.",
          en: "Agreeing on a shared secret over a public channel without sending it.",
        },
      },
      {
        term: "Discrete Logarithm",
        termAr: "اللوغاريتم المتقطع",
        definition: {
          ar: "عكس الأس باقي القسمة، صعب عند الأحجام الصحيحة.",
          en: "Reversing modular exponentiation, hard at proper sizes.",
        },
      },
      {
        term: "Forward Secrecy",
        termAr: "السرية الأمامية",
        definition: {
          ar: "تسريب مفتاح مستقبلي لا يفك جلسات ماضية.",
          en: "A future key leak cannot decrypt past sessions.",
        },
      },
      {
        term: "Man-in-the-Middle",
        termAr: "الرجل في المنتصف",
        definition: {
          ar: "مهاجم نشط يفصل الطرفين ويقرأ بينهما.",
          en: "An active attacker splitting parties and reading between them.",
        },
      },
    ],
    code: "from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey\n# زوج مؤقت لجلسة واحدة ثم يُحذف\nmine = X25519PrivateKey.generate()\n# shared = mine.exchange(peer_public)  # ثم HKDF لمفاتيح جلسة\nprint(mine.public_key().public_bytes_raw().hex()[:16])",
    quiz: [
      {
        questionAr: "في Diffie-Hellman السر المشترك:",
        questionEn: "In Diffie-Hellman the shared secret is:",
        optionsAr: [
          "يُرسل مشفرًا",
          "يُرسل علنًا",
          "يُشتق عند الطرفين ولا يُرسل",
          "يختاره الخادم",
        ],
        optionsEn: [
          "Sent encrypted",
          "Sent publicly",
          "Derived at both sides, never sent",
          "Chosen by the server",
        ],
        answer: 2,
        explanationAr: "المراقب يرى القيم العامة فقط.",
        explanationEn: "The observer sees only public values.",
      },
      {
        questionAr: "السرية الأمامية تعني:",
        questionEn: "Forward secrecy means:",
        optionsAr: [
          "تشفير أسرع",
          "مفاتيح أطول",
          "لا حاجة لمصادقة",
          "تسريب مفتاح لاحق لا يفك جلسات سابقة",
        ],
        optionsEn: [
          "Faster encryption",
          "Longer keys",
          "No authentication needed",
          "A later key leak cannot decrypt past sessions",
        ],
        answer: 3,
        explanationAr: "مفاتيح جلسة مؤقتة محذوفة تحققها.",
        explanationEn: "Deleted ephemeral session keys achieve it.",
      },
      {
        questionAr: "تبادل مفاتيح بلا مصادقة عرضة لـ:",
        questionEn: "Unauthenticated key exchange is vulnerable to:",
        optionsAr: [
          "رجل في المنتصف نشط",
          "متنصت سلبي فقط",
          "تصادم بصمة",
          "حشو خاطئ",
        ],
        optionsEn: [
          "An active man-in-the-middle",
          "Only passive listeners",
          "Hash collisions",
          "Bad padding",
        ],
        answer: 0,
        explanationAr: "المهاجم يعمل تبادلين منفصلين.",
        explanationEn: "The attacker runs two separate exchanges.",
      },
      {
        questionAr: "ناتج ECDH الخام قبل الاستخدام يمر عبر:",
        questionEn: "Raw ECDH output before use passes through:",
        optionsAr: [
          "Base64",
          "HKDF بسياق الجلسة",
          "ضغط",
          "ECB",
        ],
        optionsEn: [
          "Base64",
          "HKDF with session context",
          "Compression",
          "ECB",
        ],
        answer: 1,
        explanationAr: "تنقية وفصل أغراض قبل مفاتيح الجلسة.",
        explanationEn: "Purification and purpose separation before session keys.",
      },
    ],
  },
  {
    slug: "digital-signatures-ed25519",
    titleAr: "التوقيعات الرقمية (Digital Signatures): Ed25519 وECDSA",
    titleEn: "Digital signatures: Ed25519 and ECDSA",
    summaryAr: "إثبات من أرسل وأنه لم يُعدّل: التوقيع بالمفتاح الخاص والتحقق بالعام، Ed25519 الحديث وECDSA، وعدم الإنكار وحدوده.",
    summaryEn: "Proving who sent it and that it was not modified: signing with the private key, verifying with the public, modern Ed25519 and ECDSA, and non-repudiation with its limits.",
    duration: "60 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8032",
    prerequisitesAr: [
      "تبادل المفاتيح والمصادقة.",
    ],
    prerequisitesEn: [
      "Key exchange and authentication.",
    ],
    objectivesAr: [
      "شرح اتجاه التوقيع: خاص يوقّع وعام يتحقق.",
      "توقيع رسالة والتحقق منها بـEd25519 عمليًا.",
      "التمييز بين التوقيع وMAC وعدم الإنكار.",
      "مقارنة Ed25519 وECDSA وRSA-PSS واختيار المناسب.",
      "توقيع بصمة ملف كبير بدل الملف كاملًا.",
    ],
    objectivesEn: [
      "Explain signing direction: private signs, public verifies.",
      "Sign and verify a message with Ed25519 in practice.",
      "Distinguish signatures from MACs and non-repudiation.",
      "Compare Ed25519, ECDSA, and RSA-PSS and choose.",
      "Sign a large file's hash instead of the whole file.",
    ],
    explanationAr: [
      "التوقيع الرقمي (Digital Signature) يعكس اتجاه التشفير: توقّع بمفتاحك الخاص فيتحقق أي شخص بمفتاحك العام أن الرسالة منك ولم تتغير. يعطي السلامة والمصادقة وعدم الإنكار معًا، لأنه لا أحد غيرك يملك الخاص.",
      "عمليًا توقّع الخوارزمية بصمة الرسالة لا الرسالة الطويلة كلها، فتوقيع ملف غيغابايت سريع بعد بصمته. تعديل بت واحد يغيّر البصمة فيفشل التحقق فورًا.",
      "Ed25519 الخيار الحديث: مفاتيح وتوقيعات صغيرة (32 و64 بايتًا)، سريع، وحتمي فلا يحتاج عشوائية توقيع قد تتسرب. ECDSA منتشر في الشهادات والعملات لكنه حساس لعشوائية التوقيع؛ تكرارها في تاريخ بيتكوين وأجهزة ألعاب كشف مفاتيح خاصة. RSA-PSS خيار RSA الحديث للتوقيع.",
      "حدود عدم الإنكار: التوقيع يثبت استخدام المفتاح الخاص لا هوية الإنسان بيقين مطلق؛ مفتاح مسروق أو جهاز مخترق يوقّع باسمك. لذلك حماية المفتاح الخاص وسجل إلغاء الشهادات جزء من النظام.",
    ],
    explanationEn: [
      "A digital signature reverses encryption's direction: you sign with your private key and anyone verifies with your public key that the message is yours and unchanged. It gives integrity, authentication, and non-repudiation together, because only you hold the private key.",
      "In practice the algorithm signs the message's hash, not the whole long message, so signing a gigabyte file is fast after hashing. Changing one bit changes the hash and verification fails instantly.",
      "Ed25519 is the modern choice: small keys and signatures (32 and 64 bytes), fast, and deterministic so no signing randomness can leak. ECDSA is widespread in certificates and currencies but sensitive to signing randomness; its reuse in Bitcoin and game-console history exposed private keys. RSA-PSS is RSA's modern signing option.",
      "Non-repudiation limits: a signature proves private-key use, not human identity with absolute certainty; a stolen key or compromised device signs in your name. Protecting the private key and certificate revocation are part of the system.",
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
            "(1) نستورد Ed25519 من مكتبة cryptography.",
            "(2) نولّد زوج مفاتيح توقيع؛ الخاص سر والعام يُنشر.",
            "(3) نوقّع رسالة transfer 100 بالمفتاح الخاص.",
            "(4) نتحقق بالمفتاح العام؛ أي تعديل كان سيرفع استثناءً.",
            "(5) نطبع طول التوقيع 64 بايتًا وكلمة verified.",
          ],
          en: [
            "Try this small example first, before any theory, change one value, and notice the difference. Line by line:",
            "(1) Import Ed25519 from the cryptography library.",
            "(2) Generate a signing key pair; private secret, public published.",
            "(3) Sign transfer 100 with the private key.",
            "(4) Verify with the public key; any modification would raise an exception.",
            "(5) Print signature length, 64 bytes, and verified.",
          ],
        },
        code: {
          language: "python",
          snippet: "from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey\nkey = Ed25519PrivateKey.generate()\nsig = key.sign(b\"transfer 100\")\nkey.public_key().verify(sig, b\"transfer 100\")\nprint(len(sig), \"verified\")",
          explanation: {
            ar: "جرّب التحقق على transfer 1000 وستحصل على استثناء فشل؛ هكذا يُكشف العبث.",
            en: "Try verifying transfer 1000 and you get a failure exception; that is tamper detection.",
          },
          expectedOutput: "64 verified",
        },
      },
      {
        title: {
          ar: "أين ترى التوقيعات؟",
          en: "Where do you meet signatures?",
        },
        paragraphs: {
          ar: [
            "شهادات TLS توقّعها سلطات تصديق، وتحديثات البرامج توقّعها الشركات، وGit يوقّع الالتزامات والوسوم، وحزم البرمجيات توقّعها مستودعاتها. كلها سؤال واحد: هل هذا فعلًا من صاحبه ولم يتغير؟",
            "عند التحقق الفاشل: توقف ولا تثبّت ولا تنفّذ، مهما بدا المصدر مألوفًا.",
          ],
          en: [
            "TLS certificates are signed by authorities, software updates by vendors, Git commits and tags by developers, packages by repositories. All ask one question: is this really from its owner, unchanged?",
            "On failed verification: stop, do not install or execute, however familiar the source looks.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ssh-keygen -t ed25519 -C \"you@example.com\"\n# المفتاح العام يُنسخ للخادم، والخاص يبقى عندك محميًا بعبارة مرور",
          explanation: {
            ar: "مفاتيح SSH الحديثة Ed25519: توقيع تحديات دخول بدل كلمات مرور.",
            en: "Modern SSH keys are Ed25519: signing login challenges instead of passwords.",
          },
          expectedOutput: "Generating public/private ed25519 key pair.",
        },
      },
      {
        title: {
          ar: "توقيع أم MAC؟ قرار التصميم",
          en: "Signature or MAC? A design decision",
        },
        paragraphs: {
          ar: [
            "إذا كان الطرفان يثقان ببعضهما ويشتركان سرًا، HMAC أسرع وأبسط. إذا احتجت إثباتًا لطرف ثالث أو جمهور عام أو عدم إنكار، التوقيع الرقمي. بوابات الدفع توقّع Webhooks بـHMAC لأن السر مشترك، وشهادات TLS موقعة لأن الجمهور لا يشارك سرًا.",
            "اسأل دائمًا: من يجب أن يقتنع؟ الطرف الآخر فقط أم العالم؟",
          ],
          en: [
            "If both sides trust each other and share a secret, HMAC is faster and simpler. If you need proof to third parties, a public audience, or non-repudiation, use signatures. Payment gateways HMAC-sign webhooks because the secret is shared; TLS certificates are signed because the public shares no secret.",
            "Always ask: who must be convinced? Only the other side, or the world?",
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أي توقيع حديث؟",
          en: "Which modern signature?",
        },
        headers: {
          ar: [
            "الخوارزمية",
            "حجم التوقيع",
            "ملاحظة",
          ],
          en: [
            "Algorithm",
            "Signature size",
            "Note",
          ],
        },
        rows: [
          {
            cellsAr: [
              "Ed25519",
              "64 بايتًا",
              "حديث حتمي سريع",
            ],
            cellsEn: [
              "Ed25519",
              "64 bytes",
              "Modern, deterministic, fast",
            ],
          },
          {
            cellsAr: [
              "ECDSA P-256",
              "نحو 64-72 بايتًا",
              "منتشر، حساس لعشوائية التوقيع",
            ],
            cellsEn: [
              "ECDSA P-256",
              "About 64-72 bytes",
              "Widespread, randomness-sensitive",
            ],
          },
          {
            cellsAr: [
              "RSA-PSS 2048",
              "256 بايتًا",
              "توافق واسع، أكبر وأبطأ",
            ],
            cellsEn: [
              "RSA-PSS 2048",
              "256 bytes",
              "Wide compatibility, larger, slower",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: توقيع بلا التحقق من صاحب المفتاح العام",
          en: "Mistake: verifying without knowing whose public key",
        },
        body: {
          ar: "توقيع صحيح بمفتاح مهاجم لا يعني شيئًا؛ اربط العام بهوية بشهادة أو بصمة موثوقة.",
          en: "A valid signature under an attacker's key means nothing; bind the public key to identity via certificate or trusted fingerprint.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح خاص بلا حماية",
          en: "Mistake: unprotected private key",
        },
        body: {
          ar: "من يسرقه يوقّع باسمك؛ عبارة مرور وصلاحيات مقيدة وعنصر آمن عند الحاجة.",
          en: "Whoever steals it signs as you; passphrase, restricted permissions, secure element when needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل فشل التحقق ومتابعة التثبيت",
          en: "Mistake: ignoring verification failure and installing anyway",
        },
        body: {
          ar: "الفشل يعني عبثًا أو مصدرًا خاطئًا؛ توقف فورًا.",
          en: "Failure means tampering or wrong source; stop immediately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وقّع وعبث وتحقق",
          en: "Exercise: sign, tamper, verify",
        },
        prompt: {
          ar: "وقّع رسالة بـEd25519، تحقق منها، ثم عدّلها وحاول التحقق وسجّل الاستثناء.",
          en: "Sign a message with Ed25519, verify, then modify it, retry verification, and record the exception.",
        },
        requirements: {
          ar: [
            "استخدم try/except لالتقاط الفشل.",
          ],
          en: [
            "Use try/except to catch failure.",
          ],
        },
        hint: {
          ar: "verify على رسالة معدّلة يرفع InvalidSignature.",
          en: "verify on a modified message raises InvalidSignature.",
        },
      },
      {
        title: {
          ar: "تمرين: توقيع أم MAC؟",
          en: "Exercise: signature or MAC?",
        },
        prompt: {
          ar: "اختر وعلّل: (1) Webhook دفع بسر مشترك، (2) تحديث برنامج للجمهور، (3) شهادة موقع.",
          en: "Choose and justify: (1) payment webhook with shared secret, (2) public software update, (3) website certificate.",
        },
        requirements: {
          ar: [
            "من يجب أن يقتنع في كل حالة؟",
          ],
          en: [
            "Who must be convinced in each case?",
          ],
        },
        hint: {
          ar: "طرف ثالث أم طرفان فقط؟",
          en: "Third parties or only two sides?",
        },
      },
    ],
    takeawaysAr: [
      "خاص يوقّع وعام يتحقق أمام العالم.",
      "Ed25519 حديث صغير حتمي سريع.",
      "التوقيع يثبت استخدام المفتاح لا يقين الهوية البشرية.",
      "MAC للطرفين، والتوقيع للجمهور وعدم الإنكار.",
    ],
    takeawaysEn: [
      "Private signs, public verifies before the world.",
      "Ed25519 is modern, small, deterministic, fast.",
      "Signatures prove key use, not certain human identity.",
      "MAC for two parties, signatures for public and non-repudiation.",
    ],
    glossary: [
      {
        term: "Digital Signature",
        termAr: "التوقيع الرقمي",
        definition: {
          ar: "إثبات مصدر الرسالة وسلامتها بمفتاح خاص وعام.",
          en: "Proving message origin and integrity with private/public keys.",
        },
      },
      {
        term: "Non-repudiation",
        termAr: "عدم الإنكار",
        definition: {
          ar: "لا يستطيع الموقّع إنكار توقيعه لاحقًا بسهولة.",
          en: "The signer cannot easily deny signing later.",
        },
      },
      {
        term: "Ed25519",
        termAr: "توقيع إدواردز",
        definition: {
          ar: "توقيع منحنى حديث صغير حتمي سريع.",
          en: "A modern small deterministic fast curve signature.",
        },
      },
      {
        term: "Revocation",
        termAr: "الإلغاء",
        definition: {
          ar: "إبطال شهادة أو مفتاح مسروق قبل انتهائه.",
          en: "Invalidating a stolen certificate or key before expiry.",
        },
      },
    ],
    code: "from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey\nkey = Ed25519PrivateKey.generate()\nmsg = b\"release v1.0\"\nsig = key.sign(msg)\nkey.public_key().verify(sig, msg)\nprint(\"ok\", len(sig))",
    quiz: [
      {
        questionAr: "التوقيع يتم بـ:",
        questionEn: "Signing is done with:",
        optionsAr: [
          "المفتاح العام، والتحقق بالخاص",
          "مفتاح مشترك دائمًا",
          "بصمة فقط",
          "المفتاح الخاص، والتحقق بالعام",
        ],
        optionsEn: [
          "Public key; verification with private",
          "Always a shared key",
          "Hash only",
          "Private key; verification with public",
        ],
        answer: 3,
        explanationAr: "خاص يوقّع وعام يتحقق أمام أي شخص.",
        explanationEn: "Private signs; public verifies for anyone.",
      },
      {
        questionAr: "تعديل بت في رسالة موقعة:",
        questionEn: "Modifying one bit in a signed message:",
        optionsAr: [
          "يفشل التحقق فورًا",
          "يمر دون كشف",
          "يغيّر التوقيع تلقائيًا",
          "يطيل التوقيع",
        ],
        optionsEn: [
          "Fails verification instantly",
          "Passes undetected",
          "Changes the signature automatically",
          "Lengthens the signature",
        ],
        answer: 0,
        explanationAr: "البصمة تتغير فيفشل التحقق.",
        explanationEn: "The hash changes, verification fails.",
      },
      {
        questionAr: "ميزة Ed25519 على ECDSA:",
        questionEn: "Ed25519's advantage over ECDSA:",
        optionsAr: [
          "أكبر توقيعًا",
          "حتمي فلا عشوائية توقيع تتسرب",
          "أقدم",
          "يحتاج مفتاحًا مشتركًا",
        ],
        optionsEn: [
          "Larger signatures",
          "Deterministic, no signing randomness to leak",
          "Older",
          "Needs a shared key",
        ],
        answer: 1,
        explanationAr: "تكرار عشوائية ECDSA كشف مفاتيح تاريخيًا.",
        explanationEn: "ECDSA randomness reuse historically exposed keys.",
      },
      {
        questionAr: "توقيع صحيح بمفتاح عام مجهول الصاحب يثبت:",
        questionEn: "A valid signature under an unknown owner's public key proves:",
        optionsAr: [
          "هوية المرسل بيقين",
          "سرية الرسالة",
          "استخدام ذلك المفتاح الخاص فقط، لا الهوية",
          "عدم التعديل والهوية معًا بيقين",
        ],
        optionsEn: [
          "Sender identity with certainty",
          "Message secrecy",
          "Only that private key's use, not identity",
          "Integrity and identity with certainty",
        ],
        answer: 2,
        explanationAr: "اربط المفتاح العام بهوية موثوقة أولًا.",
        explanationEn: "Bind the public key to a trusted identity first.",
      },
    ],
  },
];
