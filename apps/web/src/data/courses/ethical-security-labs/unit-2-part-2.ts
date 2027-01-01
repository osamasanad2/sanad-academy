import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "password-auth-lab",
    titleAr:
      "مختبر كلمات المرور والمصادقة (Password & Authentication Lab): تجزئة وسياسات ومصادقة متعددة",
    titleEn:
      "Password and authentication lab: hashing, policies, and multi-factor authentication",
    summaryAr:
      "ندرس دفاع كلمات المرور على بيانات اختبار وهمية فقط: تجزئة آمنة بملح (Salt) وخوارزميات بطيئة مثل Argon2id، وسياسات طول وقوائم كلمات مسربة، وحد محاولات ومصادقة متعددة العوامل (MFA) ومفاتيح مرور (Passkeys)، وكيف يقيم المدافع قوة تخزينه دون لمس كلمات مرور أشخاص حقيقيين أبدًا.",
    summaryEn:
      "We study password defense on synthetic test data only: secure hashing with salt and slow algorithms such as Argon2id, length policies and breached-password lists, attempt limits, multi-factor authentication (MFA), and passkeys—and how a defender assesses storage strength without ever touching real people's passwords.",
    duration: "65 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
    prerequisitesAr: [
      "هدف محلي أو كود تجريبي خاص بك لتخزين حسابات وهمية.",
      "فهم التجزئة (Hashing) والفرق بينها وبين التشفير القابل للعكس.",
      "لا كلمات مرور حقيقية ولا حسابات أشخاص في أي تمرين هنا.",
    ],
    prerequisitesEn: [
      "A local target or your own experimental code storing synthetic accounts.",
      "Understanding hashing and its difference from reversible encryption.",
      "No real passwords and no people's accounts in any exercise here.",
    ],
    objectivesAr: [
      "شرح لماذا تُخزن كلمات المرور مجزأة بملح وخوارزمية بطيئة.",
      "تقييم تخزين كلمات مرور في كودك أو هدفك المحلي بمعايير معروفة.",
      "تصميم سياسة كلمات مرور حديثة: طول وقوائم مسربة وبلا انتهاء دوري عبثي.",
      "إضافة حد محاولات وتنبيه دخول ومصادقة متعددة العوامل.",
      "مقارنة مفاتيح المرور (Passkeys) بكلمات المرور مقاومةً للتصيد.",
    ],
    objectivesEn: [
      "Explain why passwords are stored hashed with salt and a slow algorithm.",
      "Assess password storage in your code or local target against known criteria.",
      "Design a modern password policy: length, breached lists, no pointless periodic expiry.",
      "Add attempt limits, login alerts, and multi-factor authentication.",
      "Compare passkeys with passwords for phishing resistance.",
    ],
    explanationAr: [
      "كلمة المرور لا تُخزن أبدًا كما هي ولا مشفرة بمفتاح يمكن سرقته معها؛ تُخزن بصمة تجزئة (Hash) أحادية الاتجاه مع ملح (Salt) عشوائي فريد لكل مستخدم وخوارزمية مصممة للبطء مثل Argon2id أو bcrypt. الملح يهزم الجداول المعدة سلفًا ويجعل كلمتين متماثلتين بصمتين مختلفتين، والبطء المتعمد يجعل تخمين ملايين المحاولات مكلفًا زمنيًا وعتاديًا. عند الدخول تجزئ المحاولة بالملح نفسه وتقارن البصمات بمقارنة ثابتة الزمن.",
      "تقييم المدافع لتخزينه أسئلة محددة: أي خوارزمية؟ أين الملح وطوله؟ ما كلفة البطء المضبوطة؟ هل توجد بصمات قديمة سريعة (MD5 أو SHA بلا ملح) تحتاج ترحيلًا عند الدخول التالي؟ في مختبرك تولد حسابات وهمية بكلمات اختبار معروفة لك وحدك، وترى البصمات والملح، وتقيس زمن التحقق؛ التعلم على بياناتك الوهمية يغني تمامًا عن أي بيانات حقيقية.",
      "سياسة كلمات المرور الحديثة تفضل الطول على التعقيد الشكلي: عبارات مرور طويلة، وفحص ضد قوائم كلمات مسربة معروفة عند الإنشاء، وبلا انتهاء دوري يجبر المستخدمين على أنماط متوقعة، وبلا أسئلة استعادة تخمينية. فوقها حد محاولات وتأخير متصاعد وتنبيه دخول من جهاز جديد، فحتى كلمة صحيحة مسربة تصطدم بطبقات كشف وحصر قبل أن تصبح اختراقًا صامتًا.",
      "المصادقة متعددة العوامل (MFA) تضيف عاملًا ثانيًا: تطبيق رموز زمنية، أو مفتاح أمان مادي، والأقوى مفاتيح المرور (Passkeys) القائمة على تشفير مفتاح عام مرتبط بالنطاق فتقاوم التصيد بنيويًا لأنها لا توقع إلا للموقع الصحيح. في مختبرك فعّل عاملًا ثانيًا على حساب اختبار وادرس تجربة الاستعادة: رموز احتياطية محفوظة بأمان ومسار فقدان جهاز لا يفتح بابًا خلفيًا أضعف من الباب الأصلي.",
    ],
    explanationEn: [
      "A password is never stored as-is nor encrypted with a key stealable alongside it; it is stored as a one-way hash fingerprint with a unique random salt per user and an algorithm designed for slowness such as Argon2id or bcrypt. Salt defeats precomputed tables and makes identical passwords different fingerprints; deliberate slowness makes guessing millions of attempts costly in time and hardware. At login the attempt is hashed with the same salt and fingerprints compared in constant time.",
      "A defender assessing storage asks specific questions: which algorithm? Where is the salt and how long? What slowness cost is configured? Are there old fast fingerprints (MD5 or unsalted SHA) needing migration at next login? In your lab you generate synthetic accounts with test passwords known only to you, inspect fingerprints and salt, and measure verification time; learning on your synthetic data entirely replaces any real data.",
      "Modern password policy prefers length over formal complexity: long passphrases, checking against known breached-password lists at creation, no periodic expiry forcing predictable patterns, and no guessable recovery questions. Above it, attempt limits, escalating delay, and new-device login alerts, so even a correct leaked password meets detection and containment layers before becoming a silent breach.",
      "Multi-factor authentication adds a second factor: a time-code app, a physical security key, and strongest, passkeys based on domain-bound public-key cryptography, structurally resisting phishing because they sign only for the correct site. In your lab enable a second factor on a test account and study recovery experience: safely stored backup codes and a lost-device path opening no back door weaker than the original door.",
    ],
    sections: [
      {
        title: {
          ar: "تجزئة بملح وبطء متعمد على حسابات وهمية",
          en: "Hashing with salt and deliberate slowness on synthetic accounts",
        },
        paragraphs: {
          ar: [
            "ولّد حسابين وهميين بكلمة الاختبار نفسها ولاحظ اختلاف البصمتين بفضل ملحين مختلفين، ثم قس زمن تحقق واحد وقارنه بتجزئة سريعة عامة. الفرق الزمني الصغير للمستخدم الشرعي هو الجدار الكبير أمام تخمين جماعي؛ ضبط الكلفة موازنة بين تجربة الدخول ومقاومة التخمين تراجع دوريًا مع تطور العتاد.",
            "الترحيل من بصمات قديمة خطة لا أمنية: عند دخول المستخدم التالي بنجاح أعد تجزئة كلمته بالخوارزمية الحديثة واستبدل القديمة، ووثق نسبة الحسابات المرحلة حتى تنتهي البصمات الضعيفة من قاعدتك.",
          ],
          en: [
            "Generate two synthetic accounts with the same test password and observe different fingerprints thanks to different salts, then measure one verification time against a fast general hash. The small time difference for the legitimate user is the large wall before mass guessing; tuning cost balances login experience against guessing resistance, reviewed periodically as hardware evolves.",
            "Migration from old fingerprints is a plan, not a wish: at the user's next successful login rehash their password with the modern algorithm and replace the old one, documenting the migrated percentage until weak fingerprints leave your database.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مفهوم تجزئة بطيئة مملحة بـPBKDF2 مكتبة قياسية (عرض مختبر)\nimport hashlib, os, time\npassword = b"lab-test-passphrase-only"\nsalt1, salt2 = os.urandom(16), os.urandom(16)\nstart = time.time()\nh1 = hashlib.pbkdf2_hmac("sha256", password, salt1, 200_000)\nh2 = hashlib.pbkdf2_hmac("sha256", password, salt2, 200_000)\nprint("same password, different salts -> different hashes:", h1 != h2)\nprint(f"two verifications took {time.time()-start:.2f}s (deliberate cost)")',
          explanation: {
            ar: "ملح فريد وبطء متعمد يجعلان التخمين الجماعي مكلفًا.",
            en: "Unique salt and deliberate slowness make mass guessing costly.",
          },
          expectedOutput: "different hashes: True",
        },
        table: {
          title: {
            ar: "قرار: أي تخزين وأي حكم؟",
            en: "Decision: which storage, which verdict?",
          },
          headers: {
            ar: ["التخزين", "الحكم", "الإجراء"],
            en: ["Storage", "Verdict", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "نص صريح",
                "كارثة",
                "إعادة تعيين شاملة وتجزئة حديثة فورًا",
              ],
              cellsEn: [
                "Plaintext",
                "Catastrophe",
                "Mass reset and modern hashing immediately",
              ],
            },
            {
              cellsAr: [
                "MD5 بلا ملح",
                "ضعيف جدًا",
                "ترحيل عند الدخول التالي وخطة موثقة",
              ],
              cellsEn: [
                "Unsalted MD5",
                "Very weak",
                "Migrate at next login with a documented plan",
              ],
            },
            {
              cellsAr: [
                "SHA-256 بملح سريع",
                "غير كافٍ",
                "خوارزمية بطيئة مخصصة لكلمات المرور",
              ],
              cellsEn: [
                "Fast salted SHA-256",
                "Insufficient",
                "A slow password-specific algorithm",
              ],
            },
            {
              cellsAr: [
                "Argon2id بملح وكلفة مضبوطة",
                "سليم",
                "مراجعة كلفة دورية مع تطور العتاد",
              ],
              cellsEn: [
                "Argon2id with salt and tuned cost",
                "Sound",
                "Periodic cost review as hardware evolves",
              ],
            },
            {
              cellsAr: [
                "تشفير قابل للعكس بمفتاح بجانب البيانات",
                "خطر",
                "استبداله بتجزئة أحادية الاتجاه",
              ],
              cellsEn: [
                "Reversible encryption, key beside data",
                "Dangerous",
                "Replace with one-way hashing",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا كلمات مرور حقيقية في المختبر أبدًا",
            en: "Warning: no real passwords in the lab ever",
          },
          body: {
            ar: "كل تمارين هذا الدرس على كلمات اختبار وهمية تولدها بنفسك.",
            en: "Every exercise in this lesson uses synthetic test passwords you generate yourself.",
          },
        },
      },
      {
        title: {
          ar: "سياسة حديثة وحد محاولات وتنبيه دخول",
          en: "Modern policy, attempt limits, and login alerts",
        },
        paragraphs: {
          ar: [
            "صمم سياسة هدفك المحلي: حد أدنى طول سخي، فحص قوائم مسربة عند الإنشاء والتغيير، سماح باللصق ومديري كلمات المرور، وبلا انتهاء دوري. اختبرها بحسابات وهمية: كلمة قصيرة تُرفض، وكلمة مسربة مشهورة تُرفض، وعبارة طويلة تُقبل.",
            "حد المحاولات بلا إغلاق تعسفي يعاقب الشرعي: تأخير متصاعد وحد معدل بحسب الحساب والعنوان، وتنبيه صاحب الحساب عند دخول ناجح من جهاز جديد أو محاولات فاشلة كثيفة. الهدف رفع كلفة التخمين وكشف الاستهداف مبكرًا لا منع صاحب الحساب من حسابه.",
          ],
          en: [
            "Design your local target's policy: a generous minimum length, breached-list checking at creation and change, allowing paste and password managers, and no periodic expiry. Test with synthetic accounts: a short password rejected, a famous breached one rejected, a long passphrase accepted.",
            "Attempt limits without arbitrary lockout punishing the legitimate: escalating delay and rate limits per account and address, alerting the owner on successful new-device login or dense failed attempts. The goal is raising guessing cost and detecting targeting early, not barring owners from their accounts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص سياسة حديث على مرشحين اصطناعيين\nbreached = {"password123", "qwerty123", "letmein2024"}\ndef acceptable(pw):\n    if len(pw) < 14: return False, "too short: prefer a passphrase"\n    if pw.lower() in breached: return False, "known breached password"\n    return True, "accepted"\nfor pw in ["short1", "password123", "correct horse battery staple"]:\n    print(pw, "->", acceptable(pw))',
          explanation: {
            ar: "طول وقوائم مسربة أساس سياسة حديثة قابلة للاختبار.",
            en: "Length and breached lists ground a testable modern policy.",
          },
          expectedOutput: "short1 -> (False, 'too short: prefer a passphrase')\npassword123 -> (False, 'too short: prefer a passphrase')\ncorrect horse battery staple -> (True, 'accepted')",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسمح بمديري كلمات المرور واللصق",
            en: "Tip: allow password managers and paste",
          },
          body: {
            ar: "منع اللصق يدفع لكلمات قصيرة مكررة؛ المدير يولد طويلًا فريدًا لكل موقع.",
            en: "Blocking paste pushes short reused passwords; a manager generates long unique ones per site.",
          },
        },
      },
      {
        title: {
          ar: "عامل ثانٍ ومفاتيح مرور واستعادة آمنة",
          en: "Second factor, passkeys, and safe recovery",
        },
        paragraphs: {
          ar: [
            "فعّل عاملًا ثانيًا على حساب اختبارك وادرس المسارات: دخول عادي، جهاز جديد، فقدان العامل، رموز احتياطية. كل مسار استعادة باب بديل يجب أن يكون بقوة الباب الأصلي على الأقل؛ استعادة ببريد وحده تلغي قيمة عامل ثانٍ قوي إن كان البريد أضعف حلقة.",
            "مفاتيح المرور تنقل الثقة من سر مشترك يُسرق ويُصاد إلى توقيع مرتبط بالنطاق لا يعمل على موقع مقلد. للمطور تعني مكتبات WebAuthn معروفة وتجربة استعادة مدروسة عبر أجهزة المستخدم؛ وللمدافع تعني فئة تصيد كاملة تضعف بنيويًا.",
          ],
          en: [
            "Enable a second factor on your test account and study paths: ordinary login, new device, lost factor, backup codes. Every recovery path is an alternative door that must be at least as strong as the original; email-only recovery cancels a strong second factor if mail is the weakest link.",
            "Passkeys move trust from a shared secret that can be stolen and phished to a domain-bound signature useless on an imitation site. For developers they mean known WebAuthn libraries and a considered cross-device recovery experience; for defenders a whole phishing category structurally weakened.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة مراجعة مسار استعادة MFA (حساب اختبار فقط)\ncat > mfa-review.txt <<'EOF'\n[ ] second factor enrolled on test account\n[ ] backup codes generated and stored safely (offline)\n[ ] lost-device path as strong as original door\n[ ] new-device login alert reaches account owner\n[ ] recovery does not bypass MFA via weak email-only link\nEOF\ncat mfa-review.txt",
          explanation: {
            ar: "مراجعة مسارات الاستعادة تحمي قيمة العامل الثاني.",
            en: "Reviewing recovery paths protects the second factor's value.",
          },
          expectedOutput: "[ ] second factor enrolled",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاستعادة أضعف أبواب كثيرة من الأنظمة",
            en: "Note: recovery is many systems' weakest door",
          },
          body: {
            ar: "قيم كل مسار بديل بقوة الباب الأصلي؛ المهاجم يختار الأضعف دائمًا.",
            en: "Rate every alternative path against the original door; attackers always choose the weakest.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تخزين كلمات مرور نصًا أو تشفيرًا قابلًا للعكس",
          en: "Mistake: storing passwords as plaintext or reversible encryption",
        },
        body: {
          ar: "تسرب القاعدة يصبح تسرب كلمات فوريًا؛ التجزئة البطيئة بملح هي المعيار.",
          en: "A database leak becomes instant password leak; slow salted hashing is the standard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعقيد شكلي وانتهاء دوري بدل الطول",
          en: "Mistake: formal complexity and periodic expiry instead of length",
        },
        body: {
          ar: "يدفع لأنماط متوقعة؛ الطول وقوائم المسربة أجدى.",
          en: "It pushes predictable patterns; length and breached lists work better.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعادة ضعيفة تلغي عاملًا ثانيًا قويًا",
          en: "Mistake: weak recovery canceling a strong second factor",
        },
        body: {
          ar: "الباب البديل الأضعف هو الباب الحقيقي للمهاجم.",
          en: "The weaker alternative door is the attacker's real door.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيم تخزين كلمات مرور كودك",
          en: "Exercise: assess your code's password storage",
        },
        prompt: {
          ar: "افحص كودًا تملكه أو هدفك المحلي: خوارزمية وملح وكلفة وترحيل قديم، واكتب حكمًا وخطة إصلاح بلا لمس أي كلمة حقيقية.",
          en: "Examine code you own or your local target: algorithm, salt, cost, and old-hash migration; write a verdict and fix plan without touching any real password.",
        },
        requirements: {
          ar: ["حكم معياري لكل بند.", "خطة ترحيل إن وجد ضعف."],
          en: [
            "A criteria-based verdict per item.",
            "A migration plan if weakness exists.",
          ],
        },
        hint: {
          ar: "ابحث في الكود عن أسماء خوارزميات التجزئة أولًا.",
          en: "Search the code for hashing algorithm names first.",
        },
        solution: {
          language: "python",
          code: 'assessment = {"algorithm": "argon2id", "salt": "unique 16B per user",\n              "cost": "tuned, reviewed yearly", "old_hashes": "migrate at login"}\nfor k, v in assessment.items():\n    print(f"{k}: {v}")\nprint("verdict: sound, keep reviewing cost")',
          explanation: {
            ar: "تقييم معياري يحول قلق التخزين إلى خطة.",
            en: "Criteria-based assessment turns storage anxiety into a plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة وعامل ثانٍ على حساب اختبار",
          en: "Exercise: policy and second factor on a test account",
        },
        prompt: {
          ar: "طبق سياسة طول وقوائم مسربة وفعّل عاملًا ثانيًا على حساب وهمي، واختبر الرفض والقبول ومسار الاستعادة ورموز الاحتياط.",
          en: "Apply a length and breached-list policy and enable a second factor on a synthetic account; test rejection, acceptance, recovery path, and backup codes.",
        },
        requirements: {
          ar: ["حالات قبول ورفض موثقة.", "مسار استعادة بقوة الباب الأصلي."],
          en: [
            "Documented accept and reject cases.",
            "A recovery path as strong as the original door.",
          ],
        },
        hint: {
          ar: "وثق تجربة المستخدم الشرعي بجانب الأمان.",
          en: "Document the legitimate user's experience alongside security.",
        },
        solution: {
          language: "bash",
          code: "cat > auth-lab-results.txt <<'EOF'\nshort password: rejected | breached famous: rejected | passphrase: accepted\nsecond factor: enrolled | backup codes: stored offline\nrecovery path reviewed: no email-only bypass\nEOF\ncat auth-lab-results.txt",
          explanation: {
            ar: "نتائج موثقة على حساب وهمي تثبت السياسة عمليًا.",
            en: "Documented results on a synthetic account prove the policy practically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كلمات المرور تجزأ بملح فريد وخوارزمية بطيئة لا تخزن ولا تشفر عكسيًا.",
      "الطول وقوائم المسربة يغلبان التعقيد الشكلي والانتهاء الدوري.",
      "حد محاولات وتنبيه دخول طبقات كشف وحصر حول كلمة صحيحة مسربة.",
      "عامل ثانٍ ومفاتيح مرور يقاومان سرقة كلمة وتصيدها، والاستعادة بقوة الباب الأصلي.",
      "كل التمارين على بيانات وهمية فقط دون استثناء.",
    ],
    takeawaysEn: [
      "Passwords are hashed with unique salt and a slow algorithm, never stored or reversibly encrypted.",
      "Length and breached lists beat formal complexity and periodic expiry.",
      "Attempt limits and login alerts are detection and containment layers around a leaked correct password.",
      "Second factors and passkeys resist password theft and phishing; recovery must match the original door.",
      "All exercises on synthetic data only, without exception.",
    ],
    glossary: [
      {
        term: "التجزئة (Hashing)",
        definition: {
          ar: "بصمة أحادية الاتجاه لا تعاد منها كلمة المرور.",
          en: "A one-way fingerprint from which the password cannot be recovered.",
        },
      },
      {
        term: "الملح (Salt)",
        definition: {
          ar: "قيمة عشوائية فريدة لكل مستخدم تخلط قبل التجزئة.",
          en: "A unique random value per user mixed before hashing.",
        },
      },
      {
        term: "مصادقة متعددة العوامل (MFA)",
        definition: {
          ar: "عامل ثانٍ بجانب كلمة المرور يرفع كلفة الاختراق.",
          en: "A second factor beside the password raising breach cost.",
        },
      },
      {
        term: "مفتاح المرور (Passkey)",
        definition: {
          ar: "اعتماد تشفيري مرتبط بالنطاق يقاوم التصيد بنيويًا.",
          en: "A domain-bound cryptographic credential structurally resisting phishing.",
        },
      },
      {
        term: "قائمة مسربة (Breached List)",
        definition: {
          ar: "كلمات مرور معروفة التسرب تُرفض عند الإنشاء.",
          en: "Known leaked passwords rejected at creation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ملح يجعل كلمات مرور اختبار متطابقة تبصم مختلفًا\nimport hashlib, os\npw = b"synthetic-lab-passphrase"\nh = [hashlib.pbkdf2_hmac("sha256", pw, os.urandom(16), 100_000).hex()[:16]\n     for _ in range(2)]\nprint("hash A:", h[0])\nprint("hash B:", h[1])\nprint("different despite same password:", h[0] != h[1])',
    quiz: [
      {
        questionAr:
          "قاعدة بيانات مسربة فيها بصمات MD5 بلا ملح. الحكم وخطة الإصلاح؟",
        questionEn:
          "A leaked database holds unsalted MD5 fingerprints. Verdict and fix plan?",
        optionsAr: [
          "آمنة لأنها مجزأة",
          "ضعف شديد؛ تجزئة بطيئة بملح وترحيل وإعادة تعيين بحسب الخطر",
          "يكفي إضافة ملح للبصمات القديمة",
          "تشفير البصمات بمفتاح بجانبها",
        ],
        optionsEn: [
          "Safe because hashed",
          "Severe weakness; slow salted hashing, migration, and reset according to risk",
          "Adding salt to old fingerprints suffices",
          "Encrypt fingerprints with a key beside them",
        ],
        answer: 1,
        explanationAr:
          "التجزئة السريعة بلا ملح تُخمن جماعيًا؛ المعيار خوارزمية بطيئة مملحة.",
        explanationEn:
          "Fast unsalted hashing is mass-guessable; the standard is a slow salted algorithm.",
      },
      {
        questionAr:
          "سياسة تطلب رمزًا ورقمًا وتغييرًا كل شهر وطولًا ثمانية. تقييم حديث؟",
        questionEn:
          "A policy demanding symbol, digit, monthly change, and length eight. Modern assessment?",
        optionsAr: [
          "مثالية لأنها معقدة",
          "قوية إن أضيف حرف كبير",
          "ضعيفة عمليًا؛ طول أكبر وقوائم مسربة وبلا انتهاء دوري أجدى",
          "كافية مع حد محاولات فقط",
        ],
        optionsEn: [
          "Ideal because complex",
          "Strong if an uppercase is added",
          "Practically weak; greater length, breached lists, and no periodic expiry work better",
          "Sufficient with attempt limits only",
        ],
        answer: 2,
        explanationAr:
          "التعقيد الشكلي والانتهاء يدفعان لأنماط متوقعة؛ الطول يغلب.",
        explanationEn:
          "Formal complexity and expiry push predictable patterns; length wins.",
      },
      {
        questionAr: "عامل ثانٍ قوي لكن الاستعادة برابط بريد وحده. الخطر؟",
        questionEn:
          "Strong second factor but recovery by email link alone. Risk?",
        optionsAr: [
          "لا خطر، البريد آمن دائمًا",
          "خطر تجربة استخدام فقط",
          "يحدث فقط بلا HTTPS",
          "مسار الاستعادة الأضعف يلغي قيمة العامل الثاني",
        ],
        optionsEn: [
          "No risk; email is always safe",
          "A user-experience risk only",
          "It happens only without HTTPS",
          "The weaker recovery path cancels the second factor's value",
        ],
        answer: 3,
        explanationAr: "المهاجم يختار أضعف باب بديل لا أقوى باب أصلي.",
        explanationEn:
          "Attackers choose the weakest alternative door, not the strongest original.",
      },
      {
        questionAr: "لماذا تقاوم مفاتيح المرور التصيد بنيويًا؟",
        questionEn: "Why do passkeys structurally resist phishing?",
        optionsAr: [
          "لأن التوقيع مرتبط بالنطاق الصحيح فلا يعمل على موقع مقلد",
          "لأنها أطول من كلمات المرور",
          "لأنها تخزن في المتصفح فقط",
          "لأنها تتغير كل دقيقة",
        ],
        optionsEn: [
          "Because the signature is bound to the correct domain and fails on an imitation site",
          "Because they are longer than passwords",
          "Because they store only in the browser",
          "Because they change every minute",
        ],
        answer: 0,
        explanationAr: "لا سر مشترك يُدخل في موقع خاطئ؛ النطاق جزء من التوقيع.",
        explanationEn:
          "No shared secret is typed into a wrong site; the domain is part of the signature.",
      },
    ],
  },
  {
    slug: "logs-detection-blue-team",
    titleAr:
      "السجلات والكشف والدفاع الأزرق (Logs, Detection & Blue Team): رؤية الهجوم في مختبرك",
    titleEn:
      "Logs, detection, and the blue team: seeing the attack in your lab",
    summaryAr:
      "نقلب المنظور إلى المدافع الأزرق (Blue Team) داخل المختبر: سجلات مصادقة وتطبيق وشبكة تُجمع وتُزامن، قواعد كشف (Detection Rules) لتنبيهات ذات معنى، وتحليل خط زمني لجلستك الاختبارية نفسها لترى كيف تبدو أفعالك في عين المراقب، وبناء لوحة متابعة بسيطة بلا إغراق تنبيهات.",
    summaryEn:
      "We flip perspective to the blue team inside the lab: authentication, application, and network logs collected and synchronized, detection rules for meaningful alerts, and timeline analysis of your own testing session to see how your actions look to a watcher—building a simple dashboard without alert flooding.",
    duration: "65 دقيقة",
    source: "https://www.cisecurity.org/controls",
    prerequisitesAr: [
      "هدف محلي بسجلات قابلة للقراءة وجلسات اختبار موثقة سابقة.",
      "أساسيات grep وتحليل نصوص وPython بسيط.",
      "ساعات أجهزة المختبر متزامنة لربط الأحداث زمنيًا.",
    ],
    prerequisitesEn: [
      "A local target with readable logs and prior documented test sessions.",
      "grep basics, text analysis, and simple Python.",
      "Lab machine clocks synchronized to correlate events in time.",
    ],
    objectivesAr: [
      "تحديد مصادر سجل أساسية وما يجب أن تسجله وما لا تسجله أبدًا.",
      "جمع سجلات المختبر ومزامنتها وربط أحداث جلسة واحدة زمنيًا.",
      "كتابة قواعد كشف بسيطة لتنبيهات ذات معنى قابلة للتصرف.",
      "تحليل خط زمني لجلسة اختبارك بعين المراقب الأزرق.",
      "ضبط التنبيهات ضد الإغراق بحدود وعتبات ومراجعة دورية.",
    ],
    objectivesEn: [
      "Identify core log sources and what they must and must never record.",
      "Collect and synchronize lab logs and correlate one session's events in time.",
      "Write simple detection rules for meaningful, actionable alerts.",
      "Analyze your test session timeline with a blue watcher's eye.",
      "Tune alerts against flooding with limits, thresholds, and periodic review.",
    ],
    explanationAr: [
      "السجل (Log) ذاكرة النظام الشاهدة: من فعل ماذا ومتى وبأي نتيجة. مصادر أساسية في أي مختبر أو نظام: مصادقة (دخول ناجح وفاشل وتغيير كلمة وعامل ثانٍ)، تطبيق (طلبات ومسارات وحالات وأخطاء)، شبكة وجدار (اتصالات مقبولة ومرفوضة)، ونظام (خدمات بدأت وتوقفت وصلاحيات تغيرت). سجل جيد منظم الحقول ومتزامن الوقت ومحمي من العبث، ولا يحتوي أسرارًا أبدًا: لا كلمات مرور ولا رموز جلسات كاملة في السجلات.",
      "الكشف (Detection) تحويل سجلات إلى تنبيهات ذات معنى: محاولات دخول فاشلة كثيفة على حساب واحد، دخول ناجح بعد فشل كثير، طلبات رفض تفويض متكررة من حساب واحد، خدمة جديدة تستمع فجأة. قاعدة كشف جيدة تحدد الحدث والعتبة والسياق والإجراء المطلوب؛ تنبيه بلا إجراء معلوم ضجيج يعلّم الفريق تجاهل التنبيهات، وهو أخطر من غيابها.",
      "تحليل جلستك الاختبارية بعين زرقاء تمرين فريد: أعد بناء خط زمني من سجلات الهدف والوكيل والشبكة لما فعلته أنت كمختبر، ولاحظ ما ظهر بوضوح وما مر صامتًا. الفجوات الصامتة هي دروسك: فعل مهم بلا سجل يعني عمى دفاعيًا يجب إصلاحه قبل أي حادث حقيقي. هكذا يغلق المختبر الأخلاقي حلقته: اختبر، وراقب كيف رُئيت، وحسّن الرؤية.",
      "إغراق التنبيهات (Alert Flooding) عدو الكشف الأول: عتبات حساسة بلا سياق تولد آلاف التنبيهات فيتجاهلها البشر. الضبط عملية مستمرة: قياس معدل التنبيهات، ومراجعة ما أدى لإجراء فعلًا، ورفع عتبة أو إضافة سياق لما يتكرر بلا قيمة، وحذف قواعد ميتة. لوحة متابعة بسيطة بعدّادات يومية واتجاهات تكفي مختبرك وتعلّمك إيقاع المراقبة الحقيقية.",
    ],
    explanationEn: [
      "A log is the system's witnessing memory: who did what, when, with what result. Core sources in any lab or system: authentication (successful and failed login, password change, second factor), application (requests, routes, statuses, errors), network and firewall (accepted and rejected connections), and system (services started and stopped, permissions changed). A good log has structured fields, synchronized time, tamper protection, and never contains secrets: no passwords and no full session tokens in logs.",
      "Detection turns logs into meaningful alerts: dense failed logins on one account, successful login after many failures, repeated authorization rejections from one account, a new service suddenly listening. A good detection rule defines event, threshold, context, and required action; an alert with no known action is noise teaching the team to ignore alerts, more dangerous than their absence.",
      "Analyzing your own test session with blue eyes is a unique exercise: rebuild a timeline from target, proxy, and network logs of what you did as tester, noting what appeared clearly and what passed silently. Silent gaps are your lessons: an important action without a log means defensive blindness to fix before any real incident. Thus the ethical lab closes its loop: test, watch how you were seen, improve visibility.",
      "Alert flooding is detection's first enemy: sensitive thresholds without context generate thousands of alerts humans ignore. Tuning is continuous: measure alert rates, review which led to action, raise thresholds or add context to valueless repeats, delete dead rules. A simple dashboard with daily counters and trends suffices for your lab and teaches real monitoring rhythm.",
    ],
    sections: [
      {
        title: {
          ar: "مصادر سجل وما يُسجل وما لا يُسجل أبدًا",
          en: "Log sources, what to record, and what never to record",
        },
        paragraphs: {
          ar: [
            "راجع سجلات هدفك المحلي: هل ترى الدخول الناجح والفاشل؟ رفض التفويض؟ أخطاء التطبيق بمساراتها؟ تغييرات إعداد؟ كل فعل مهم بلا سجل فجوة رؤية تسجلها ملاحظة دفاعية. وفي المقابل ابحث عن أسرار تسربت للسجل: كلمات أو رموز كاملة تعني إصلاحًا فوريًا وتنظيفًا.",
            "حماية السجلات نفسها جزء من قيمتها: صلاحيات قراءة محدودة، نسخ خارج الهدف إلى جهاز المراقبة، وتناوب وحفظ بمدة معلومة. مهاجم يمسح سجلاته من الهدف يترك فراغًا مريبًا إن كانت نسخة المراقبة موجودة.",
          ],
          en: [
            "Review your local target's logs: do you see successful and failed login? Authorization rejections? Application errors with routes? Configuration changes? Every important action without a log is a visibility gap you record as a defensive finding. Conversely search for secrets leaked into logs: passwords or full tokens mean immediate fix and cleanup.",
            "Protecting logs themselves is part of their value: limited read permissions, copies off the target to the monitoring machine, rotation and known retention. An attacker wiping logs from the target leaves a suspicious gap if the monitoring copy exists.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# افحص سجلات هدف مختبر لأحداث مفتاحية (كيّف مسار لهدفك)\n# grep -E "login|auth|403|error" evidence/target.log | tail -20\necho "check: login success/fail, authz rejections, app errors, config changes"\necho "check: NO passwords or full session tokens anywhere in logs"',
          explanation: {
            ar: "فحص سجلات بحثًا عن أحداث مهمة وأسرار متسربة معًا.",
            en: "Inspecting logs for important events and leaked secrets together.",
          },
          expectedOutput: "check: login success/fail",
        },
        table: {
          title: {
            ar: "قرار: أي حدث يستحق تنبيهًا؟",
            en: "Decision: which event deserves an alert?",
          },
          headers: {
            ar: ["الحدث", "تنبيه؟", "الإجراء"],
            en: ["Event", "Alert?", "Action"],
          },
          rows: [
            {
              cellsAr: ["فشل دخول واحد", "لا، سجل فقط", "مراقبة اتجاه"],
              cellsEn: ["One failed login", "No, log only", "Watch trend"],
            },
            {
              cellsAr: [
                "فشل كثيف على حساب واحد",
                "نعم",
                "فحص مصدر وحد معدل وتنبيه مالك",
              ],
              cellsEn: [
                "Dense failures on one account",
                "Yes",
                "Check source, rate-limit, notify owner",
              ],
            },
            {
              cellsAr: [
                "دخول ناجح بعد فشل كثير",
                "نعم عاجل",
                "تحقق من المالك وجلسات نشطة",
              ],
              cellsEn: [
                "Successful login after many failures",
                "Yes, urgent",
                "Verify with owner, review active sessions",
              ],
            },
            {
              cellsAr: [
                "رفض تفويض متكرر من حساب",
                "نعم",
                "مراجعة حساب وفرضية استكشاف",
              ],
              cellsEn: [
                "Repeated authorization rejections from an account",
                "Yes",
                "Review account, exploration hypothesis",
              ],
            },
            {
              cellsAr: [
                "خدمة جديدة تستمع فجأة",
                "نعم",
                "مقارنة بخط الأساس وتبرير أو إغلاق",
              ],
              cellsEn: [
                "New service suddenly listening",
                "Yes",
                "Compare baseline, justify or close",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: أسرار في السجلات تسريب صامت",
            en: "Warning: secrets in logs are a silent leak",
          },
          body: {
            ar: "كلمات المرور ورموز الجلسات الكاملة لا تُسجل أبدًا مهما بدا مفيدًا للتشخيص.",
            en: "Passwords and full session tokens are never logged, however useful for debugging it seems.",
          },
        },
      },
      {
        title: {
          ar: "قواعد كشف بسيطة على سجلات مختبرك",
          en: "Simple detection rules on your lab logs",
        },
        paragraphs: {
          ar: [
            "اكتب قاعدة كشف كاملة العناصر: حدث وعتبة ونافذة زمن وسياق وإجراء. مثال: أكثر من عشر محاولات فاشلة على حساب واحد في خمس دقائق من عنوان واحد يستدعي فحص مصدر وحد معدل. اختبر القاعدة بسجل جلستك الاختبارية: هل أطلقت عند فعلك المقصود؟ هل أطلقت على ضجيج عادي؟",
            "ابدأ بقواعد قليلة عالية القيمة ووسع ببطء؛ كل قاعدة جديدة تدخل بمراجعة معدل إطلاقها أسبوعًا قبل اعتمادها تنبيهًا موقظًا. الكشف الجيد تراكم مضبوط لا انفجار قواعد.",
          ],
          en: [
            "Write a complete detection rule: event, threshold, time window, context, and action. Example: more than ten failed attempts on one account in five minutes from one address triggers source review and rate limiting. Test the rule on your test session log: did it fire on your intended action? Did it fire on ordinary noise?",
            "Start with few high-value rules and expand slowly; each new rule spends a week under firing-rate review before becoming a waking alert. Good detection is tuned accumulation, not a rule explosion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كشف بسيط: دخولات فاشلة كثيفة لكل حساب (سجل اصطناعي)\nfrom collections import Counter\nevents = [("user-a","fail"),("user-a","fail"),("user-b","ok"),\n          ("user-a","fail"),("user-a","fail"),("user-a","fail"),\n          ("user-a","fail"),("user-a","fail"),("user-a","fail"),\n          ("user-a","fail"),("user-a","fail"),("user-a","fail")]\nfails = Counter(u for u, r in events if r == "fail")\nfor user, count in fails.items():\n    if count >= 10:\n        print(f"ALERT: {count} failed logins for {user} -> review source, rate-limit")\nprint("rule tested on synthetic log; tune threshold to your baseline")',
          explanation: {
            ar: "قاعدة كشف بسيطة بعتبة وإجراء تختبر على سجل وهمي.",
            en: "A simple detection rule with threshold and action tested on a synthetic log.",
          },
          expectedOutput: "ALERT: 11 failed logins for user-a -> review source, rate-limit\nrule tested on synthetic log; tune threshold to your baseline",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تنبيه بلا إجراء معلوم ضجيج",
            en: "Tip: an alert without a known action is noise",
          },
          body: {
            ar: "اكتب إجراء كل قاعدة قبل تفعيلها؛ إن لم تعرف ماذا تفعل عند إطلاقها فلا تطلقها.",
            en: "Write each rule's action before enabling it; if you do not know what to do when it fires, do not fire it.",
          },
        },
      },
      {
        title: {
          ar: "خط زمني لجلستك بعين زرقاء وضبط التنبيهات",
          en: "Your session timeline with blue eyes, and alert tuning",
        },
        paragraphs: {
          ar: [
            "اجمع سجلات جلستك الأخيرة ورتب أحداثها زمنيًا: دخول، طلبات، رفض، تعديلات وكيل، ولاحظ ما ظهر وما صمت. اكتب ثلاث فجوات رؤية وإصلاح كل منها: حدث يُسجل، أو حقل يضاف، أو قاعدة كشف تنشأ. هذا التمرين يحولك من مختبر إلى مدافع في جلسة واحدة.",
            "راجع تنبيهات أسبوعك: كم أطلق، وكم أدى لإجراء، وأيها تكرر بلا قيمة. ارفع عتبة أو أضف سياقًا أو احذف قاعدة؛ لوحة عدّادات بسيطة باتجاه أسبوعي تكفي لترى إن كان كشفك يتحسن أو يغرق.",
          ],
          en: [
            "Collect your last session's logs and order events in time: login, requests, rejections, proxy modifications, noting what appeared and what stayed silent. Write three visibility gaps and each one's fix: an event to log, a field to add, or a detection rule to create. This exercise turns you from tester to defender in one session.",
            "Review your week's alerts: how many fired, how many led to action, which repeated valuelessly. Raise a threshold, add context, or delete a rule; a simple counter dashboard with weekly trend suffices to see whether your detection improves or drowns.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ملخص ضبط تنبيه أسبوعي (أرقام اصطناعية)\nrules = {"dense-failed-login": (14, 11), "authz-rejections": (30, 2),\n         "new-service": (1, 1)}\nfor name, (fired, acted) in rules.items():\n    rate = acted / fired if fired else 0\n    print(f"{name:22s} fired={fired:3d} acted={acted:3d} value={rate:.0%}")\nprint("tune or retire rules with low action value")',
          explanation: {
            ar: "قياس قيمة التنبيه بإجراءه لا بعدد إطلاقه.",
            en: "Measuring alert value by actions, not firing count.",
          },
          expectedOutput: "dense-failed-login     fired= 14 acted= 11 value=79%\nauthz-rejections       fired= 30 acted=  2 value=7%\nnew-service            fired=  1 acted=  1 value=100%\ntune or retire rules with low action value",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الصمت في السجل فجوة لا طمأنينة",
            en: "Note: silence in logs is a gap, not reassurance",
          },
          body: {
            ar: "فعل مهم بلا أثر مسجل يعني عمى يجب إصلاحه قبل حادث حقيقي.",
            en: "An important action without a recorded trace means blindness to fix before a real incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار كاملة داخل السجلات",
          en: "Mistake: full secrets inside logs",
        },
        body: {
          ar: "السجل المسرب يصبح خريطة جلسات وكلمات؛ نظّف وامنع المصدر.",
          en: "A leaked log becomes a map of sessions and passwords; clean and prevent at source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات بلا إجراء تولد تجاهلًا",
          en: "Mistake: alerts without actions breed ignoring",
        },
        body: {
          ar: "الضجيج يعلّم الفريق إطفاء التنبيهات ذهنيًا قبل الحادث الحقيقي.",
          en: "Noise teaches the team to mentally mute alerts before the real incident.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات على الهدف فقط بلا نسخة مراقبة",
          en: "Mistake: logs only on the target, no monitoring copy",
        },
        body: {
          ar: "من يعبث بالهدف يمسح شاهد إدانته؛ النسخ الخارجي يحفظ الدليل.",
          en: "Whoever tampers with the target erases the witness; external copies preserve evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط زمني أزرق لجلستك",
          en: "Exercise: a blue timeline of your session",
        },
        prompt: {
          ar: "أعد بناء خط زمني لآخر جلسة اختبار من سجلات الهدف، وحدد ثلاثة أفعال ظهرت وثلاث فجوات صمتت وإصلاح كل فجوة.",
          en: "Rebuild a timeline of your last test session from target logs; identify three actions that appeared and three silent gaps with each gap's fix.",
        },
        requirements: {
          ar: ["خط زمني مرتب بأوقات.", "إصلاح رؤية لكل فجوة."],
          en: ["A time-ordered timeline.", "A visibility fix per gap."],
        },
        hint: {
          ar: "قارن ملاحظاتك كمختبر بما رآه السجل كمراقب.",
          en: "Compare your tester notes with what the log saw as watcher.",
        },
        solution: {
          language: "bash",
          code: "cat > blue-timeline.txt <<'EOF'\n10:02 login user-a ok            (visible)\n10:05 authz rejection x3         (visible)\n10:09 object id change attempt   (silent: no object-access log -> add)\n10:12 logout                     (visible)\ngaps: object access, export action, config change logging\nEOF\ncat blue-timeline.txt",
          explanation: {
            ar: "مقارنة فعلك بأثره المسجل تكشف عمى الدفاع.",
            en: "Comparing your action with its recorded trace reveals defensive blindness.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاعدة كشف واختبارها وضبطها",
          en: "Exercise: a detection rule, tested and tuned",
        },
        prompt: {
          ar: "اكتب قاعدة كشف كاملة العناصر، اختبرها على سجل جلستك أو سجل وهمي، وقرر عتبتها النهائية بتعليل معدل إطلاق.",
          en: "Write a complete detection rule, test it on your session log or a synthetic one, and decide its final threshold justifying firing rate.",
        },
        requirements: {
          ar: ["حدث وعتبة ونافذة وإجراء.", "نتيجة اختبار وقرار ضبط."],
          en: [
            "Event, threshold, window, and action.",
            "Test result and tuning decision.",
          ],
        },
        hint: {
          ar: "قاعدة تطلق على جلستك المقصودة ولا تطلق على يوم عادي.",
          en: "A rule firing on your intended session, not on an ordinary day.",
        },
        solution: {
          language: "python",
          code: '# اختبر قاعدة: >=5 رفض تفويض لكل حساب لكل جلسة\nfrom collections import Counter\nrejections = ["user-b"]*6 + ["user-a"]*1\nfor user, count in Counter(rejections).items():\n    print(user, count, "ALERT review account" if count >= 5 else "log only")',
          explanation: {
            ar: "قاعدة مختبرة بعتبة معللة خير من عشر قواعد مرتجلة.",
            en: "One tested rule with justified threshold beats ten improvised ones.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السجل ذاكرة شاهدة منظمة ومتزامنة ومحمية وبلا أسرار أبدًا.",
      "الكشف تنبيهات ذات إجراء معلوم، والضجيج عدوها الأول.",
      "تحليل جلستك بعين زرقاء يكشف فجوات رؤية تصلحها قبل حادث حقيقي.",
      "نسخ السجلات خارج الهدف يحفظ الدليل من العبث.",
      "ضبط العتبات بقياس قيمة الإجراء عملية مستمرة.",
    ],
    takeawaysEn: [
      "Logs are structured, synchronized, protected witnessing memory, never containing secrets.",
      "Detection is alerts with known actions; noise is its first enemy.",
      "Analyzing your session with blue eyes reveals visibility gaps to fix before a real incident.",
      "Copying logs off the target preserves evidence from tampering.",
      "Threshold tuning by action value is continuous.",
    ],
    glossary: [
      {
        term: "السجل (Log)",
        definition: {
          ar: "ذاكرة أحداث منظمة: من فعل ماذا ومتى وبأي نتيجة.",
          en: "Structured event memory: who did what, when, with what result.",
        },
      },
      {
        term: "قاعدة الكشف (Detection Rule)",
        definition: {
          ar: "حدث وعتبة وسياق وإجراء يحوّل سجلًا إلى تنبيه.",
          en: "Event, threshold, context, and action turning logs into alerts.",
        },
      },
      {
        term: "الفريق الأزرق (Blue Team)",
        definition: {
          ar: "المدافعون المراقبون والمستجيبون في مقابل المختبرين.",
          en: "Defenders who monitor and respond, counterpart to testers.",
        },
      },
      {
        term: "إغراق التنبيهات (Alert Flooding)",
        definition: {
          ar: "تنبيهات كثيفة بلا قيمة تعلّم تجاهل الكشف كله.",
          en: "Dense valueless alerts teaching disregard of all detection.",
        },
      },
      {
        term: "الخط الزمني (Timeline)",
        definition: {
          ar: "ترتيب أحداث جلسة أو حادث زمنيًا لإعادة بنائه.",
          en: "Ordering session or incident events in time to reconstruct it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قيمة كشف: تصرف / انطلق لكل قاعدة\nrules = {"failed-login-density": (12, 10), "authz-rejections": (25, 3)}\nfor name, (fired, acted) in rules.items():\n    print(name, f"value {acted/fired:.0%}", "keep" if acted/fired > 0.3 else "tune")',
    quiz: [
      {
        questionAr: "وجدت رموز جلسات كاملة في سجل تطبيق هدفك. الحكم والإجراء؟",
        questionEn:
          "You found full session tokens in your target's application log. Verdict and action?",
        optionsAr: [
          "مفيد للتشخيص، اتركه",
          "احذف السجل كله فورًا بلا تحقيق",
          "تسريب صامت؛ إيقاف تسجيلها وتنظيف السجلات وتدوير الرموز المتأثرة",
          "شاركه مع الفريق كاملًا",
        ],
        optionsEn: [
          "Useful for debugging; leave it",
          "Delete the whole log immediately without investigation",
          "Silent leak; stop logging them, clean logs, and rotate affected tokens",
          "Share it fully with the team",
        ],
        answer: 2,
        explanationAr: "الأسرار لا تُسجل؛ الإصلاح عند المصدر مع تنظيف وتدوير.",
        explanationEn:
          "Secrets are never logged; fix at source with cleanup and rotation.",
      },
      {
        questionAr:
          "قاعدة تنبيه تطلق مئات المرات أسبوعيًا ولا تؤدي لإجراء. التصرف؟",
        questionEn:
          "An alert rule fires hundreds of times weekly and never leads to action. Response?",
        optionsAr: [
          "تركها احتياطًا",
          "إضافة قواعد مشابهة",
          "إطفاء كل التنبيهات",
          "ضبط عتبتها أو سياقها أو حذفها؛ الضجيج يقتل الكشف",
        ],
        optionsEn: [
          "Leave it as backup",
          "Add similar rules",
          "Mute all alerts",
          "Tune its threshold or context or delete it; noise kills detection",
        ],
        answer: 3,
        explanationAr: "قيمة التنبيه بإجراءه؛ ما لا يقود لفعل يعلّم التجاهل.",
        explanationEn:
          "Alert value is its action; what leads to no action teaches ignoring.",
      },
      {
        questionAr: "فعل مهم في جلستك لم يظهر في أي سجل. الاستنتاج الدفاعي؟",
        questionEn:
          "An important action in your session appeared in no log. Defensive conclusion?",
        optionsAr: [
          "فجوة رؤية يجب إصلاحها بتسجيل الحدث قبل حادث حقيقي",
          "طمأنينة أن الفعل خفي",
          "السجلات لا تحتاج هذا الحدث",
          "احذف ملاحظات الجلسة",
        ],
        optionsEn: [
          "A visibility gap to fix by logging the event before a real incident",
          "Reassurance the action is hidden",
          "Logs do not need this event",
          "Delete session notes",
        ],
        answer: 0,
        explanationAr: "الصمت عمى لا أمان؛ المختبر يكشف الفجوة لتُصلح.",
        explanationEn:
          "Silence is blindness, not safety; the lab reveals the gap to fix.",
      },
      {
        questionAr: "لماذا تنسخ السجلات خارج الهدف إلى جهاز مراقبة؟",
        questionEn: "Why copy logs off the target to a monitoring machine?",
        optionsAr: [
          "لتوفير مساحة الهدف فقط",
          "لحماية الدليل من عبث أو مسح على الهدف نفسه",
          "لأن السجلات لا تعمل محليًا",
          "لإخفائها عن الفريق",
        ],
        optionsEn: [
          "Only to save target space",
          "To protect evidence from tampering or wiping on the target itself",
          "Because logs do not work locally",
          "To hide them from the team",
        ],
        answer: 1,
        explanationAr: "شاهد خارج مسرح الحدث يبقى حين يعبث الفاعل بالمسرح.",
        explanationEn:
          "A witness outside the scene remains when the actor tampers with the scene.",
      },
    ],
  },
  {
    slug: "vulnerability-scanning-triage",
    titleAr:
      "فحص الثغرات وفرزها (Vulnerability Scanning & Triage): من تقرير فاحص إلى خطة إصلاح",
    titleEn:
      "Vulnerability scanning and triage: from scanner report to fix plan",
    summaryAr:
      "نستخدم فاحصات ثغرات (Vulnerability Scanners) على أهداف مختبرنا فقط، ونقرأ تقاريرها نقديًا: إيجابيات كاذبة (False Positives) وسلبيات كاذبة، ودرجات CVSS وسياقنا المحلي، وفرز (Triage) بالأثر والقابلية للاستغلال والتعرض، وتحويل النتائج إلى خطة إصلاح مرتبة يعاد فحصها لإثبات الإغلاق.",
    summaryEn:
      "We use vulnerability scanners on our lab targets only and read their reports critically: false positives and false negatives, CVSS scores versus our local context, triage by impact, exploitability, and exposure, and turning results into an ordered fix plan rescanned to prove closure.",
    duration: "65 دقيقة",
    source: "https://www.first.org/cvss/",
    prerequisitesAr: [
      "هدف مختبر موثق الخدمات والإصدارات من درس الجرد.",
      "فهم أن الفاحص أداة مساعدة لا حكم نهائي.",
      "الفحص على أهداف مختبرك المصرحة فقط وبمعدل معتدل.",
    ],
    prerequisitesEn: [
      "A lab target with documented services and versions from the inventory lesson.",
      "Understanding that a scanner is an assisting tool, not a final verdict.",
      "Scanning only your authorized lab targets at a moderate rate.",
    ],
    objectivesAr: [
      "تشغيل فاحص ثغرات مضبوط النطاق على هدف مختبر وقراءة تقريره.",
      "تمييز إيجابية كاذبة والتحقق اليدوي من ملاحظة قبل اعتمادها.",
      "قراءة درجة CVSS ونقدها بسياق التعرض والأصل المحلي.",
      "فرز الملاحظات بخطة إصلاح مرتبة بمالك ومهلة وإعادة فحص.",
      "معرفة حدود الفاحص: ما لا يراه من منطق أعمال وتفويض.",
    ],
    objectivesEn: [
      "Run a scope-configured vulnerability scanner on a lab target and read its report.",
      "Recognize a false positive and manually verify a finding before accepting it.",
      "Read a CVSS score and critique it with local exposure and asset context.",
      "Triage findings into an ordered fix plan with owner, deadline, and rescan.",
      "Know scanner limits: business logic and authorization it cannot see.",
    ],
    explanationAr: [
      "فاحص الثغرات (Vulnerability Scanner) يقارن بصمات خدماتك وإعداداتك بقاعدة ثغرات معروفة ويختبر بعضها بطلبات آمنة نسبيًا، فينتج تقريرًا سريعًا واسعًا. قيمته في الاتساع والانتظام: يعيد الفحص نفسه بعد كل تغيير ويلتقط إصدارات منسية وإعدادات منحرفة. حدوده بنيوية: لا يفهم منطق أعمالك ولا تفويض كائناتك ولا سياق بياناتك، فتقرير نظيف منه لا يعني تطبيقًا آمنًا بل غياب ما يعرف البحث عنه.",
      "الإيجابية الكاذبة (False Positive) ملاحظة لا تصح عند التحقق: إصدار يبدو قديمًا لكنه مرقع من التوزيعة، أو خدمة خلف ضابط يعوض. والسلبية الكاذبة (False Negative) ثغرة موجودة لم يرها الفاحص. التعامل المهني تحقق يدوي من الملاحظات المهمة قبل إعلانها، وتوثيق الكاذبة بتعليل حتى لا تعود كل فحص، وعدم الاحتفاء بتقرير نظيف دون اختبار يدوي للفئات التي يعجز عنها.",
      "درجة CVSS تقيس شدة ثغرة بخصائصها العامة: قابلية استغلال وأثر وتعقيد وامتياز مطلوب، على مقياس عشري. لكن أولويتك المحلية تضيف سياقًا: هل الخدمة معرضة لشبكة واسعة أم معزولة؟ هل الأصل يحمل بيانات حساسة؟ هل يوجد ضابط معوض؟ ثغرة متوسطة على باب مكشوف قد تسبق حرجة على نظام معزول بلا بيانات. الفرز (Triage) فن ترتيب الخطر الحقيقي لا نسخ ترتيب الفاحص.",
      "خطة الإصلاح تحول تقريرًا إلى عمل: كل ملاحظة معتمدة بمالك ومهلة بحسب خطورتها المحلية وإجراء واضح (تحديث، إعداد، إغلاق خدمة) وإعادة فحص تثبت الإغلاق. تتبع عمر الملاحظات المفتوحة ومعدل إغلاقها يعطي الإدارة صورة اتجاه لا لقطة خوف. في مختبرك تدرب على الدورة كاملة على هدف ضعيف: افحص، تحقق، افرز، أصلح أو قارن بمحصن، أعد الفحص، ووثق الفرق.",
    ],
    explanationEn: [
      "A vulnerability scanner compares your service fingerprints and settings against a known-flaw database and tests some with relatively safe requests, producing a fast broad report. Its value is breadth and regularity: repeating the same scan after every change and catching forgotten versions and drifted settings. Its limits are structural: it understands neither your business logic, object authorization, nor data context, so a clean report means absence of what it knows to seek, not a secure application.",
      "A false positive is a finding that fails verification: a version looking old but distribution-patched, or a service behind a compensating control. A false negative is an existing flaw the scanner missed. Professional handling manually verifies important findings before announcing them, documents false ones with reasoning so they do not return every scan, and never celebrates a clean report without manual testing of categories beyond its reach.",
      "A CVSS score measures flaw severity by general properties: exploitability, impact, complexity, required privilege, on a ten-point scale. But your local priority adds context: is the service exposed to a wide network or isolated? Does the asset hold sensitive data? Is there a compensating control? A medium flaw on an exposed door may precede a critical one on an isolated dataless system. Triage is the art of ordering real risk, not copying scanner order.",
      "A fix plan turns a report into work: each accepted finding with owner, deadline by local severity, clear action (update, setting, service closure), and rescan proving closure. Tracking open-finding age and closure rate gives management a trend picture, not a fear snapshot. In your lab practice the full cycle on a weak target: scan, verify, triage, fix or compare against hardened, rescan, and document the difference.",
    ],
    sections: [
      {
        title: {
          ar: "تشغيل فاحص مضبوط النطاق وقراءة تقريره",
          en: "Running a scope-configured scanner and reading its report",
        },
        paragraphs: {
          ar: [
            "قبل التشغيل اضبط النطاق بهدف مختبرك وحده، والمعدل معتدلًا، ونوع الفحص مناسبًا لهدف ضعيف قد يتأثر بفحوص عنيفة، واحفظ التقرير الخام في الأدلة. اقرأ التقرير بأسئلة: ما الخدمات التي رأها؟ ما الملاحظات بحسب الشدة؟ ما الذي لم يفحصه أصلًا؟",
            "قارن خدمات التقرير بجردك اليدوي السابق؛ خدمة يراها الفاحص ولم ترها أو العكس معلومة عن حدود كل أداة وعن سطحك الحقيقي.",
          ],
          en: [
            "Before running, scope it to your lab target alone, moderate the rate, choose a scan type suitable for a weak target possibly affected by violent checks, and save the raw report to evidence. Read the report with questions: which services did it see? Which findings by severity? What did it not examine at all?",
            "Compare the report's services with your prior manual inventory; a service the scanner sees that you missed, or vice versa, informs you about each tool's limits and your real surface.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# انضباط تشغيل ماسح (هدف مختبر فقط)\ncat > scan-plan.txt <<'EOF'\nscope: 192.168.56.10 only | rate: moderate | type: safe checks\nraw report saved to evidence/ with date and scanner version\nread: services seen, findings by severity, what was NOT examined\ncompare services against manual inventory baseline\nEOF\ncat scan-plan.txt",
          explanation: {
            ar: "خطة فحص مضبوطة تجعل التقرير قابلًا للتفسير والمقارنة.",
            en: "A disciplined scan plan making the report interpretable and comparable.",
          },
          expectedOutput: "scope: 192.168.56.10",
        },
        table: {
          title: {
            ar: "قرار: كيف تفرز ملاحظة؟",
            en: "Decision: how do you triage a finding?",
          },
          headers: {
            ar: ["الحالة", "القرار", "التعليل"],
            en: ["Case", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "حرجة على خدمة معرضة وبيانات حساسة",
                "إصلاح فوري",
                "خطر محلي أعلى من درجتها العامة",
              ],
              cellsEn: [
                "Critical on exposed service, sensitive data",
                "Immediate fix",
                "Local risk exceeds its general score",
              ],
            },
            {
              cellsAr: [
                "متوسطة على باب مكشوف بلا ضابط",
                "أولوية عالية",
                "التعرض يرفع الخطر الحقيقي",
              ],
              cellsEn: [
                "Medium on exposed door, no control",
                "High priority",
                "Exposure raises real risk",
              ],
            },
            {
              cellsAr: [
                "حرجة على نظام معزول بلا بيانات",
                "مجدولة بمهلة",
                "سياق يخفض الأولوية لا يلغيها",
              ],
              cellsEn: [
                "Critical on isolated dataless system",
                "Scheduled with deadline",
                "Context lowers priority, not cancels it",
              ],
            },
            {
              cellsAr: [
                "ملاحظة لم تصح عند التحقق اليدوي",
                "إيجابية كاذبة موثقة",
                "تعليل يمنع عودتها كل فحص",
              ],
              cellsEn: [
                "Finding failing manual verification",
                "Documented false positive",
                "Reasoning prevents return every scan",
              ],
            },
            {
              cellsAr: [
                "تقرير نظيف تمامًا",
                "لا احتفاء",
                "اختبر يدويًا ما لا يراه الفاحص",
              ],
              cellsEn: [
                "Completely clean report",
                "No celebration",
                "Manually test what the scanner cannot see",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تقرير نظيف لا يعني تطبيقًا آمنًا",
            en: "Warning: a clean report does not mean a secure application",
          },
          body: {
            ar: "الفاحص لا يفهم منطق أعمالك وتفويضك؛ غياب ملاحظاته غياب معرفته لا غياب ثغراتك.",
            en: "The scanner understands neither your business logic nor authorization; absent findings mean absent knowledge, not absent flaws.",
          },
        },
      },
      {
        title: {
          ar: "التحقق اليدوي ونقد CVSS بالسياق المحلي",
          en: "Manual verification and critiquing CVSS with local context",
        },
        paragraphs: {
          ar: [
            "لكل ملاحظة مهمة خطوة تحقق يدوية آمنة على هدفك: إصدار فعلي من داخل الهدف، إعداد مقروء، سلوك ملاحظ بطلب عادي. ملاحظة لا تصمد أمام التحقق توثق كاذبة بتعليلها؛ وملاحظة تصمد تنتقل للفرز بثقة.",
            "ثم نقد الدرجة بسياقك: تعرض الخدمة، حساسية الأصل، ضوابط معوضة، وسهولة الإصلاح. اكتب أولوية محلية بجانب درجة CVSS وعلل أي اختلاف؛ الفرز الموثق يحميك من لوم لاحق على ترتيب لم تشرحه.",
          ],
          en: [
            "For each important finding a safe manual verification step on your target: actual version from inside, readable setting, behavior observed with an ordinary request. A finding failing verification is documented false with reasoning; one standing moves to triage with confidence.",
            "Then critique the score with your context: service exposure, asset sensitivity, compensating controls, fix ease. Write a local priority beside the CVSS score justifying any difference; documented triage protects you from later blame for an unexplained order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فرز: CVSS مقابل أولوية محلية بسياق\nfindings = [\n ("old TLS on exposed portal", 7.5, "P1 exposed + sensitive"),\n ("critical lib on isolated lab box", 9.8, "P3 isolated, no data"),\n ("missing header on public page", 5.3, "P2 quick fix, exposed"),\n]\nfor name, cvss, local in sorted(findings, key=lambda f: f[2]):\n    print(f"{local:28s} CVSS {cvss}  {name}")',
          explanation: {
            ar: "أولوية محلية معللة قد تخالف ترتيب الدرجات العامة.",
            en: "Justified local priority may differ from general score order.",
          },
          expectedOutput: "P1 exposed + sensitive       CVSS 7.5  old TLS on exposed portal\nP2 quick fix, exposed        CVSS 5.3  missing header on public page\nP3 isolated, no data         CVSS 9.8  critical lib on isolated lab box",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق الإيجابية الكاذبة بتعليلها",
            en: "Tip: document false positives with their reasoning",
          },
          body: {
            ar: "تعليل موثق يمنع إعادة مناقشة الملاحظة نفسها كل فحص.",
            en: "Documented reasoning prevents re-litigating the same finding every scan.",
          },
        },
      },
      {
        title: {
          ar: "خطة إصلاح وإعادة فحص تثبت الإغلاق",
          en: "Fix plan and rescan proving closure",
        },
        paragraphs: {
          ar: [
            "حوّل الملاحظات المعتمدة إلى جدول عمل: ملاحظة ومالك ومهلة وإجراء ودليل إغلاق. مهل متناسبة مع الخطر المحلي: حرجة معرضة أيام، ومتوسطة أسابيع، ومنخفضة دورة صيانة. بلا مالك ومهلة تبقى الملاحظة أمنية في تقرير.",
            "بعد الإصلاح أعد الفحص بالإعدادات نفسها وقارن؛ اختفاء الملاحظة دليل إغلاق، وبقاؤها سؤال عن إصلاح لم يصل أو فاحص لم يحدث قاعدته. تتبع عمر المفتوح ومعدل الإغلاق شهريًا في مختبرك لتتعلم لغة الاتجاهات.",
          ],
          en: [
            "Turn accepted findings into a work table: finding, owner, deadline, action, closure evidence. Deadlines proportional to local risk: exposed critical in days, medium in weeks, low in a maintenance cycle. Without owner and deadline a finding remains a wish in a report.",
            "After fixing, rescan with identical settings and compare; a finding's disappearance proves closure, its persistence questions an unapplied fix or outdated scanner database. Track open age and closure rate monthly in your lab to learn trend language.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# متتبع خطة إصلاح بدليل إغلاق\nplan = [\n ("update TLS config", "owner: lab-admin", "due: 3d", "rescan: closed"),\n ("patch library", "owner: lab-admin", "due: 14d", "rescan: pending"),\n ("add security header", "owner: lab-admin", "due: 7d", "rescan: closed"),\n]\nfor item in plan:\n    print(" | ".join(item))\nclosed = sum(1 for i in plan if i[3].endswith("closed"))\nprint(f"closure rate: {closed}/{len(plan)}")',
          explanation: {
            ar: "خطة بمالك ومهلة ودليل إغلاق تحول التقرير إلى عمل.",
            en: "A plan with owner, deadline, and closure evidence turns report into work.",
          },
          expectedOutput: "update TLS config | owner: lab-admin | due: 3d | rescan: closed\npatch library | owner: lab-admin | due: 14d | rescan: pending\nadd security header | owner: lab-admin | due: 7d | rescan: closed\nclosure rate: 2/3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عمر الملاحظة المفتوحة مقياس إدارة",
            en: "Note: open-finding age is a management metric",
          },
          body: {
            ar: "ملاحظة حرجة مفتوحة منذ شهور قصة مختلفة عن مكتشفة أمس؛ تتبع العمر لا العدد فقط.",
            en: "A critical finding open for months is a different story from yesterday's; track age, not count only.",
          },
        },
      },

      {
        title: {
          ar: "ربط الملاحظة بـCVE وCWE وCVSS: من سطر فاحص إلى قرار",
          en: "Mapping a finding to CVE, CWE, and CVSS: from scanner line to decision",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل: فاحصك المضبوط على هدف مختبرك يعيد ملاحظة واحدة عن مكتبة قديمة. ثلاث طبقات تصفها ولا تخلط بينها: (1) CVE معرّف الثغرة المعروفة بعينها في منتج وإصدار، به تبحث عن إصدار الإصلاح الرسمي. (2) CWE تصنيف نوع الضعف الجذري (مثل CWE-79 للبرمجة عبر المواقع أو CWE-89 لحقن SQL)، به تعمم الدرس على كودك كله. (3) CVSS درجة شدة بمتجه يشرح افتراضاته: شبكي أم محلي، يحتاج امتيازًا أم لا، أثره على السرية والسلامة والتوفر. الدرجة بلا متجه رقم أعمى؛ اقرأ المتجه حرفًا حرفًا ثم عدّل الحكم بسياقك: خدمة مختبر معزولة ليست كخدمة مكشوفة، لكن الإصلاح نفسه لا يتأجل بلا مالك ومهلة.",
            "تحقق يدويًا قبل الاعتماد: أكّد الإصدار من الهدف نفسه لا من تخمين الفاحص، واقرأ وصف CVE من مصدره الرسمي، وابحث في كودك عن نمط CWE نفسه في أماكن أخرى. ملاحظة بلا CVE (خطأ إعداد خاص بك) توثق بـCWE ووصفك الخاص، وغياب معرّف لا يعني غياب خطر.",
          ],
          en: [
            "Easy scenario: your scoped scanner returns one finding about an old library on your lab target. Three layers describe it and must not be conflated: (1) CVE identifies the specific known vulnerability in a product and version; with it you find the official fixed release. (2) CWE classifies the root weakness type (such as CWE-79 for cross-site scripting or CWE-89 for SQL injection); with it you generalize the lesson across your code. (3) CVSS is a severity score with a vector explaining its assumptions: network or local, privileges required or not, impact on confidentiality, integrity, and availability. A score without its vector is a blind number; read the vector letter by letter, then adjust judgment by your context: an isolated lab service is not an exposed one, yet the fix itself is never postponed without an owner and deadline.",
            "Verify manually before relying: confirm the version from the target itself, not the scanner's guess, read the CVE description from its official source, and search your code for the same CWE pattern elsewhere. A finding without a CVE (your own misconfiguration) is documented with its CWE and your own description; absence of an identifier never means absence of risk.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# One scanner finding on YOUR lab target, read literally:\n# [Medium] Outdated library: example-lib 1.2.3 on 192.168.56.20:3000\n# CVE-2026-0000 (fictional ID for training)  CWE-1104: Use of\n# Unmaintained Third Party Components\n# CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N  Base score: 5.3\n# Read: network-reachable, low complexity, no privileges or user\n# interaction, low confidentiality impact only. Lab-isolated today;\n# fix = upgrade to vendor fixed release, retest same scanner check.",
          explanation: {
            ar: "معرّف وهمي للتدريب: اقرأ CVE للمنتج وCWE للجذر ومتجه CVSS للافتراضات، ثم قرر بسياقك.",
            en: "Fictional ID for training: read CVE for the product, CWE for the root, and the CVSS vector for assumptions, then decide in context.",
          },
          expectedOutput: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد تقرير الفاحص بلا تحقق يدوي",
          en: "Mistake: accepting scanner reports without manual verification",
        },
        body: {
          ar: "إيجابيات كاذبة تهدر جهدًا وسلبيات كاذبة تطمئن كذبًا.",
          en: "False positives waste effort and false negatives falsely reassure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز بدرجة CVSS وحدها بلا سياق",
          en: "Mistake: triaging by CVSS alone without context",
        },
        body: {
          ar: "التعرض وحساسية الأصل والضوابط المعوضة تغير الخطر الحقيقي.",
          en: "Exposure, asset sensitivity, and compensating controls change real risk.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فحص أهداف خارج نطاقك المصرح",
          en: "Mistake: scanning targets outside your authorized scope",
        },
        body: {
          ar: "الفاحص لا يمنح إذنًا؛ النطاق المكتوب يسبق التشغيل دائمًا.",
          en: "A scanner grants no permission; written scope always precedes running.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: افحص وتحقق وافرز ثلاث ملاحظات",
          en: "Exercise: scan, verify, and triage three findings",
        },
        prompt: {
          ar: "شغّل فاحصًا مضبوطًا على هدف مختبر، اختر ثلاث ملاحظات، تحقق يدويًا من كل منها، واكتب أولوية محلية معللة بجانب درجتها.",
          en: "Run a disciplined scanner on a lab target, pick three findings, manually verify each, and write a justified local priority beside its score.",
        },
        requirements: {
          ar: ["تحقق يدوي موثق لكل ملاحظة.", "أولوية محلية معللة بالسياق."],
          en: [
            "Documented manual verification per finding.",
            "Local priority justified by context.",
          ],
        },
        hint: {
          ar: "اختر ملاحظة تشك فيها؛ التحقق يعلمك حدود الفاحص.",
          en: "Pick a finding you doubt; verification teaches scanner limits.",
        },
        solution: {
          language: "python",
          code: 'triage = [\n ("finding A", "verified", "P1 exposed"),\n ("finding B", "false positive: distro-patched", "closed with reason"),\n ("finding C", "verified", "P3 isolated"),\n]\nfor name, verdict, priority in triage:\n    print(f"{name}: {verdict} -> {priority}")',
          explanation: {
            ar: "تحقق وفرز معللان يحولان تقريرًا خامًا إلى قرارات.",
            en: "Justified verification and triage turn a raw report into decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة إصلاح وإعادة فحص",
          en: "Exercise: fix plan and rescan",
        },
        prompt: {
          ar: "ابنِ خطة إصلاح لملاحظاتك المعتمدة بمالك ومهلة وإجراء، نفّذ إصلاحًا واحدًا على هدفك أو قارن بمحصن، وأعد الفحص ووثق الفرق.",
          en: "Build a fix plan for accepted findings with owner, deadline, and action; apply one fix on your target or compare against hardened, rescan, and document the difference.",
        },
        requirements: {
          ar: ["مالك ومهلة لكل ملاحظة.", "فرق فحص قبل وبعد موثق."],
          en: [
            "Owner and deadline per finding.",
            "Documented before-after scan difference.",
          ],
        },
        hint: {
          ar: "إصلاح سريع واحد مثبت خير من خطة كاملة بلا تنفيذ.",
          en: "One proven quick fix beats a complete unexecuted plan.",
        },
        solution: {
          language: "bash",
          code: "cat > fix-plan.txt <<'EOF'\nfinding | owner | due | action | rescan evidence\nold TLS | lab-admin | 3d | update config | rescan: closed\nheader  | lab-admin | 7d | add header    | rescan: pending\nEOF\ncat fix-plan.txt",
          explanation: {
            ar: "خطة عمل بدليل إغلاق هي نهاية دورة الفحص الصحيحة.",
            en: "A work plan with closure evidence ends the correct scanning cycle.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفاحص اتساع وانتظام، لا فهم لمنطق أعمالك وتفويضك.",
      "تحقق يدوي من المهم وتوثيق الكاذب بتعليله.",
      "CVSS شدة عامة وأولويتك المحلية تضيف تعرضًا وأصلًا وضوابط.",
      "خطة إصلاح بمالك ومهلة وإعادة فحص تثبت الإغلاق.",
      "تقرير نظيف بداية اختبار يدوي لا نهاية أمان.",
    ],
    takeawaysEn: [
      "Scanners bring breadth and regularity, not understanding of your logic and authorization.",
      "Manually verify the important and document false findings with reasoning.",
      "CVSS is general severity; local priority adds exposure, asset, and controls.",
      "A fix plan with owner, deadline, and rescan proves closure.",
      "A clean report begins manual testing, not ends security.",
    ],
    glossary: [
      {
        term: "فاحص الثغرات (Vulnerability Scanner)",
        definition: {
          ar: "أداة تقارن بصمات وإعدادات بقاعدة ثغرات معروفة.",
          en: "A tool comparing fingerprints and settings against a known-flaw database.",
        },
      },
      {
        term: "إيجابية كاذبة (False Positive)",
        definition: {
          ar: "ملاحظة فاحص لا تصح عند التحقق اليدوي.",
          en: "A scanner finding failing manual verification.",
        },
      },
      {
        term: "سلبية كاذبة (False Negative)",
        definition: {
          ar: "ثغرة موجودة لم يرها الفاحص.",
          en: "An existing flaw the scanner missed.",
        },
      },
      {
        term: "درجة CVSS (CVSS Score)",
        definition: {
          ar: "مقياس شدة عام لثغرة بخصائصها لا بسياقك المحلي.",
          en: "A general severity measure by flaw properties, not your local context.",
        },
      },
      {
        term: "الفرز (Triage)",
        definition: {
          ar: "ترتيب الملاحظات بخطرها الحقيقي المحلي وخطة إصلاحها.",
          en: "Ordering findings by real local risk and fix plan.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أولوية محلية تستطيع تجاوز ترتيب CVSS خام\nitems = [("isolated critical", 9.8, 3), ("exposed medium", 5.3, 1), ("exposed high", 7.5, 2)]\nfor name, cvss, priority in sorted(items, key=lambda x: x[2]):\n    print(f"P{priority} CVSS {cvss} {name}")',
    quiz: [
      {
        questionAr: "تقرير فاحص نظيف تمامًا على تطبيقك. الاستنتاج الصحيح؟",
        questionEn:
          "A completely clean scanner report on your app. Correct conclusion?",
        optionsAr: [
          "التطبيق آمن نهائيًا",
          "لا حاجة لاختبار آخر أبدًا",
          "احذف سجلات المراقبة",
          "غياب ما يعرف الفاحص البحث عنه؛ اختبر يدويًا منطق الأعمال والتفويض",
        ],
        optionsEn: [
          "The app is finally secure",
          "No further testing ever needed",
          "Delete monitoring logs",
          "Absence of what the scanner knows to seek; manually test business logic and authorization",
        ],
        answer: 3,
        explanationAr:
          "حدود الفاحص بنيوية؛ النظافة منه بداية تحقق لا شهادة أمان.",
        explanationEn:
          "Scanner limits are structural; its cleanliness begins verification, not certifies security.",
      },
      {
        questionAr:
          "ملاحظة إصدار قديم تبين أن التوزيعة رقعته. تصنيفها وإجراءها؟",
        questionEn:
          "An old-version finding turns out distribution-patched. Classification and action?",
        optionsAr: [
          "إيجابية كاذبة توثق بتعليلها حتى لا تعود كل فحص",
          "ثغرة حرجة رغم الترقية",
          "احذفها بلا توثيق",
          "أعد الفحص حتى تختفي",
        ],
        optionsEn: [
          "A false positive documented with reasoning so it does not return every scan",
          "A critical flaw despite patching",
          "Delete it without documentation",
          "Rescan until it disappears",
        ],
        answer: 0,
        explanationAr: "التحقق اليدوي يحسم، والتوثيق يمنع إعادة المناقشة.",
        explanationEn:
          "Manual verification decides; documentation prevents re-litigation.",
      },
      {
        questionAr:
          "ثغرة متوسطة على باب مكشوف وحرجة على نظام معزول بلا بيانات. أولوية الإصلاح؟",
        questionEn:
          "A medium flaw on an exposed door and a critical on an isolated dataless system. Fix priority?",
        optionsAr: [
          "الحرجة أولًا دائمًا بلا نقاش",
          "المتوسطة المكشوفة قد تسبق بسياق التعرض مع جدولة الحرجة بمهلة",
          "المتوسطة تلغى لأنها متوسطة",
          "كلاهما يؤجل",
        ],
        optionsEn: [
          "Critical first always, no discussion",
          "The exposed medium may come first by exposure context, with the critical scheduled by deadline",
          "The medium is canceled for being medium",
          "Both are postponed",
        ],
        answer: 1,
        explanationAr: "الفرز خطر محلي: تعرض وأصل وضوابط بجانب الدرجة العامة.",
        explanationEn:
          "Triage is local risk: exposure, asset, and controls beside the general score.",
      },
      {
        questionAr: "ما دليل إغلاق ملاحظة بعد إصلاحها؟",
        questionEn: "What proves a finding closed after fixing?",
        optionsAr: [
          "قول المطور إنه أصلحها",
          "مرور أسبوع بلا حادث",
          "إعادة فحص أو اختبار بنفس الخطوات يظهر اختفاءها موثقًا",
          "إغلاق تذكرة العمل",
        ],
        optionsEn: [
          "The developer saying it is fixed",
          "A week passing without incident",
          "A rescan or retest with identical steps showing its documented disappearance",
          "Closing the work ticket",
        ],
        answer: 2,
        explanationAr: "الإغلاق يثبت بإعادة قياس لا بانطباع أو زمن.",
        explanationEn:
          "Closure is proven by remeasuring, not impression or time.",
      },
    ],
  },
];
