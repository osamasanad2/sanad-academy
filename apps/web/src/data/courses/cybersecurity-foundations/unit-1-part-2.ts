import type { CourseLesson } from "@/data/course-types";

export const cybersecurityUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "identity-passwords-mfa-passkeys",
    titleAr: "الهوية والمصادقة: كلمات مرور وMFA ومفاتيح مرور بلا أوهام",
    titleEn:
      "Identity and authentication: passwords, MFA, and passkeys without illusions",
    summaryAr:
      "الهوية هي المحيط الجديد: من يملك حسابك يملك بياناتك. كلمات مرور فريدة طويلة في مدير كلمات، ومصادقة متعددة العوامل (MFA) تقاوم التصيد قدر الإمكان، ومفاتيح مرور (Passkeys) تلغي السر المشترك أصلًا، واستعادة حساب مخططة لا مرتجلة — هذا الدرس يبني منظومة هوية شخصية ومؤسسية صلبة.",
    summaryEn:
      "Identity is the new perimeter: whoever owns your account owns your data. Unique long passwords in a manager, phishing-resistant MFA where possible, passkeys that eliminate the shared secret entirely, and planned—not improvised—account recovery: this lesson builds a solid personal and organizational identity system.",
    duration: "85 دقيقة",
    source: "https://pages.nist.gov/800-63-3/",
    prerequisitesAr: [
      "الدروس السابقة: أقل امتياز وحشو بيانات الاعتماد.",
      "مدير كلمات مرور تثق به أو استعداد لتثبيت واحد رسمي.",
      "هاتفك لتفعيل MFA على حساباتك الأهم أثناء الدرس.",
    ],
    prerequisitesEn: [
      "Previous lessons: least privilege and credential stuffing.",
      "A password manager you trust or readiness to install an official one.",
      "Your phone to enable MFA on your most important accounts during the lesson.",
    ],
    objectivesAr: [
      "شرح عوامل المصادقة: معرفة وملكية وبيومترية وسياق.",
      "بناء كلمات مرور فريدة طويلة وإدارتها بمدير كلمات آمن.",
      "مقارنة MFA بالرسائل والتطبيق ومفتاح العتاد ومفاتيح المرور مقاومةً للتصيد.",
      "تصميم استعادة حساب لا تصبح هي الباب الخلفي.",
      "تطبيق SSO وأقل امتياز ومراجعة جلسات في بيئة عمل.",
    ],
    objectivesEn: [
      "Explain authentication factors: knowledge, possession, biometrics, context.",
      "Build unique long passwords managed by a secure password manager.",
      "Compare SMS, app, hardware-key MFA, and passkeys by phishing resistance.",
      "Design account recovery that does not become the back door.",
      "Apply SSO, least privilege, and session review at work.",
    ],
    explanationAr: [
      "المصادقة إثبات أنك أنت: عامل معرفة (كلمة مرور أو PIN)، عامل ملكية (هاتف أو مفتاح عتاد)، عامل بيومتري (بصمة أو وجه)، وسياق (جهاز معروف وموقع معتاد). عاملان من نوعين مختلفين أقوى بكثير من كلمتين. كلمة المرور وحدها سر قابل للسرقة وإعادة الاستخدام والتصيد؛ لذلك الهوية الحديثة لا تراهن عليها وحدها أبدًا للحسابات المهمة.",
      "كلمة مرور جيدة طويلة وفريدة وعشوائية، وهذا مستحيل حفظه لعشرات الحسابات — لذلك مدير كلمات المرور: خزنة مشفرة بكلمة رئيسية قوية واحدة وMFA، تولد لكل موقع كلمة فريدة وتملؤها فقط في النطاق الصحيح فتكشف التصيد. إعادة الاستخدام هي الكارثة: تسريب موقع تافه يفتح بريدك وبنكك بحشو بيانات الاعتماد الآلي.",
      "MFA درجات: رسائل SMS أضعفها (اعتراض وتبديل شريحة) لكنها خير من لا شيء، تطبيق مصادقة TOTP أقوى، إشعارات دفع مع مطابقة رقم أفضل، ومفتاح عتاد FIDO2 ومفاتيح المرور (Passkeys) الأقوى مقاومة للتصيد لأنها مرتبطة بنطاق الموقع تشفيريًا فلا تعمل على صفحة مزيفة. مفتاح المرور زوج مفاتيح: خاص يبقى في جهازك وعام لدى الموقع؛ لا سر مشترك يُسرق من قاعدة بيانات الموقع أصلًا.",
      "الاستعادة هي الحلقة المنسية: بريد استعادة بلا MFA، ورقم هاتف قديم، وأسئلة أمان إجاباتها في حساباتك الاجتماعية، ورموز احتياطية ضائعة. خطط: رموز احتياطية مطبوعة في مكان آمن، بريد استعادة محمي بـMFA، تحديث رقم الهاتف، ومراجعة جلسات وأجهزة مسجلة دوريًا وإلغاء الغريب. وفي العمل: دخول موحد SSO، إلغاء فوري عند المغادرة، ومراجعة صلاحيات ربع سنوية.",
    ],
    explanationEn: [
      "Authentication proves you are you: knowledge factor (password or PIN), possession factor (phone or hardware key), biometric factor (fingerprint or face), and context (known device, usual location). Two factors of different types are far stronger than two passwords. A password alone is a secret that can be stolen, reused, and phished; modern identity never bets important accounts on it alone.",
      "A good password is long, unique, and random—impossible to memorize for dozens of accounts—hence the password manager: an encrypted vault with one strong master passphrase plus MFA, generating a unique password per site and autofilling only on the correct domain, exposing phishing. Reuse is the disaster: a trivial site's leak opens your email and bank via automated credential stuffing.",
      "MFA has grades: SMS is weakest (interception, SIM swap) but better than nothing; TOTP authenticator apps are stronger; push notifications with number matching better; FIDO2 hardware keys and passkeys are most phishing-resistant because cryptographically bound to the site's domain, so they do not work on fake pages. A passkey is a key pair: private stays on your device, public sits with the site; no shared secret exists to steal from the site's database.",
      "Recovery is the forgotten link: a recovery email without MFA, an old phone number, security questions whose answers live on your social accounts, lost backup codes. Plan: printed backup codes in a safe place, MFA-protected recovery email, updated phone number, periodic review of sessions and signed-in devices revoking strangers. At work: single sign-on SSO, instant revocation on departure, quarterly permission reviews.",
    ],
    sections: [
      {
        title: {
          ar: "مدير كلمات المرور: خزنة واحدة قوية",
          en: "Password manager: one strong vault",
        },
        paragraphs: {
          ar: [
            "اختر مديرًا معروفًا مفتوح التدقيق، كلمة رئيسية عبارة طويلة لا تستخدمها elsewhere، وMFA على الخزنة، ثم هجّر حساباتك الأهم أولًا: بريد رئيسي وبنك وتواصل، مولدًا كلمات فريدة 16+ حرفًا. فعّل تنبيهات التسريب إن توفرت وراجع تقرير كلمات ضعيفة/مكررة.",
            "قاعدة ذهبية: إذا لم يملأ المدير كلمة المرور تلقائيًا في صفحة تبدو مألوفة، توقف؛ غالبًا النطاق مختلف أي تصيد. المدير لا ينخدع بالشعار.",
          ],
          en: [
            "Choose a well-known audited manager, a long master passphrase used nowhere else, MFA on the vault, then migrate your most important accounts first: primary email, bank, social—generating unique 16+ character passwords. Enable leak alerts if available and review weak/reused reports.",
            "Golden rule: if the manager does not autofill on a familiar-looking page, stop; the domain likely differs—phishing. The manager is not fooled by logos.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حدس قوة كلمة مرور: طول يهزم حيل تعقيد\nimport math\nfor label, charset, length in [("8 chars mixed", 70, 8), ("16 chars lower", 26, 16), ("5-word passphrase", 7776, 5)]:\n    bits = length * math.log2(charset)\n    print(f"{label:18s} ~{bits:.0f} bits of entropy")',
          explanation: {
            ar: "الطول والعشوائية يهزمان حيل الرموز القصيرة.",
            en: "Length and randomness beat short symbol tricks.",
          },
          expectedOutput: `8 chars mixed      ~49 bits of entropy
16 chars lower     ~75 bits of entropy
5-word passphrase  ~65 bits of entropy`,
        },
        table: {
          title: {
            ar: "قرار: أي MFA لأي حساب؟",
            en: "Decision: which MFA for which account?",
          },
          headers: {
            ar: ["الحساب", "الحد الأدنى", "الأفضل"],
            en: ["Account", "Minimum", "Best"],
          },
          rows: [
            {
              cellsAr: [
                "بريد رئيسي",
                "تطبيق مصادقة",
                "Passkey + رموز احتياطية مطبوعة",
              ],
              cellsEn: [
                "Primary email",
                "Authenticator app",
                "Passkey + printed backup codes",
              ],
            },
            {
              cellsAr: [
                "بنك ومال",
                "تطبيق مصادقة وتنبيهات",
                "مفتاح عتاد/Passkey إن دُعم",
              ],
              cellsEn: [
                "Banking and money",
                "Authenticator app and alerts",
                "Hardware key/passkey if supported",
              ],
            },
            {
              cellsAr: [
                "عمل ومدير أنظمة",
                "SSO + MFA دفع برقم",
                "مفتاح عتاد إلزامي للمديرين",
              ],
              cellsEn: [
                "Work and system admin",
                "SSO + number-matching push",
                "Mandatory hardware key for admins",
              ],
            },
            {
              cellsAr: [
                "منتدى تافه",
                "كلمة فريدة في المدير",
                "MFA إن توفر بلا عناء",
              ],
              cellsEn: [
                "Trivial forum",
                "Unique password in manager",
                "MFA if effortless",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عبارة مرور طويلة للخزنة",
            en: "Tip: a long passphrase for the vault",
          },
          body: {
            ar: "خمس كلمات عشوائية تتذكرها بصورة ذهنية أقوى وأسهل من رموز قصيرة معقدة تنساها وتعيد استخدامها.",
            en: "Five random words remembered as a mental image are stronger and easier than short complex symbols you forget and reuse.",
          },
        },
      },
      {
        title: {
          ar: "MFA مقاوم للتصيد: من SMS إلى Passkeys",
          en: "Phishing-resistant MFA: from SMS to passkeys",
        },
        paragraphs: {
          ar: [
            "التصيد الحديث يسرق كلمة المرور ورمز TOTP لحظيًا عبر صفحة وسيطة، لكنه يعجز عن مفتاح مرور مرتبط بالنطاق: المتصفح يرفض التوقيع لنطاق مزيف. لذلك للحسابات الحرجة: Passkey أو مفتاح عتاد أولًا، تطبيق مصادقة ثانيًا، SMS أخيرًا عند غياب البديل.",
            "إرهاق MFA هجوم معروف: إشعارات دفع متكررة حتى توافق تعبًا. لا توافق على طلب لم تبدأه، وفعّل مطابقة الرقم، وأبلغ أمن شركتك عن إشعارات غريبة فهي علامة كلمة مسربة.",
          ],
          en: [
            "Modern phishing steals passwords and TOTP codes in real time via a proxy page, but cannot defeat a domain-bound passkey: the browser refuses to sign for a fake domain. For critical accounts: passkey or hardware key first, authenticator app second, SMS last when no alternative exists.",
            "MFA fatigue is a known attack: repeated push notifications until you approve from exhaustion. Never approve a request you did not start, enable number matching, and report strange prompts—they signal a leaked password.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تصنيف MFA لتدقيق حساباتك\nmethods = {"sms":1, "totp app":2, "push+number":3, "passkey/hardware":4}\naccounts = {"email":"passkey/hardware", "bank":"totp app", "old forum":"sms"}\nfor acc, m in accounts.items():\n    print(acc, "->", m, "grade", methods[m], "upgrade!" if methods[m]<3 else "")',
          explanation: {
            ar: "درّج حساباتك ورقِّ الأضعف للأهم أولًا.",
            en: "Grade your accounts and upgrade the weakest critical ones first.",
          },
          expectedOutput: `email -> passkey/hardware grade 4 
bank -> totp app grade 2 upgrade!
old forum -> sms grade 1 upgrade!`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا توافق على MFA لم تطلبه",
            en: "Warning: never approve MFA you did not request",
          },
          body: {
            ar: "إشعار مفاجئ يعني غالبًا أن كلمتك مسربة ومهاجمًا يطرق؛ ارفض وغيّر الكلمة وراجع الجلسات.",
            en: "A surprise prompt usually means your password leaked and an attacker is knocking; deny, change the password, review sessions.",
          },
        },
      },
      {
        title: {
          ar: "الاستعادة والجلسات: الباب الخلفي المنسي",
          en: "Recovery and sessions: the forgotten back door",
        },
        paragraphs: {
          ar: [
            "راجع الآن: بريد ورقم استعادة كل حساب مهم محدّث ومحمي؟ رموز احتياطية محفوظة خارج الهاتف؟ جلسات مسجلة على أجهزة لا تعرفها؟ تطبيقات طرف ثالث بصلاحيات قديمة؟ إلغاء الجلسات والتطبيقات المنسية تقليص سطح هوية فوري.",
            "في العمل تضاف دورة حياة الهوية: إنشاء بأقل امتياز، تغيير دور يعدل الصلاحيات، مغادرة تلغي كل شيء في اليوم نفسه، ومراجعات دورية يوقعها مالكو الأنظمة. أغلب «الاختراقات الداخلية» حسابات مغادرين لم تُلغَ.",
          ],
          en: [
            "Review now: is each important account's recovery email/phone current and protected? Backup codes stored outside the phone? Sessions on devices you do not recognize? Third-party apps with old permissions? Revoking forgotten sessions and apps is instant identity-surface reduction.",
            "At work add identity lifecycle: creation with least privilege, role change adjusts permissions, departure revokes everything same day, periodic reviews signed by system owners. Most 'insider breaches' are departed staff accounts never revoked.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > identity-audit.txt <<'EOF'\n[ ] Primary email: unique password + passkey/MFA\n[ ] Bank: MFA app/hardware, alerts on\n[ ] Password manager: strong passphrase + MFA\n[ ] Backup codes printed and stored safely\n[ ] Sessions/devices reviewed, strangers revoked\n[ ] Recovery email/phone current and protected\nEOF\ncat identity-audit.txt",
          explanation: {
            ar: "قائمة تدقيق هوية تنفذها اليوم.",
            en: "An identity audit checklist to execute today.",
          },
          expectedOutput: "[ ] Primary email: unique password + passkey/MFA",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: أسئلة الأمان إجاباتها علنية غالبًا",
            en: "Security: security-question answers are usually public",
          },
          body: {
            ar: "اسم أول مدرسة أو حيوان أليف في منشوراتك؛ عاملها ككلمات مرور: إجابات عشوائية محفوظة في المدير.",
            en: "First school or pet names sit in your posts; treat answers as passwords: random answers stored in the manager.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلمة قوية واحدة لكل شيء",
          en: "Mistake: one strong password for everything",
        },
        body: {
          ar: "القوة لا تنفع مع إعادة الاستخدام؛ تسريب واحد يفتح الكل.",
          en: "Strength is useless with reuse; one leak opens all.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: MFA برسائل مع رقم قديم للاستعادة",
          en: "Mistake: SMS MFA with an old recovery number",
        },
        body: {
          ar: "الاستعادة الضعيفة تلغي قوة الدخول؛ حدّث واحمِ قنوات الاستعادة.",
          en: "Weak recovery cancels strong login; update and protect recovery channels.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حفظ كلمات المرور في ملاحظات الهاتف",
          en: "Mistake: passwords in phone notes",
        },
        body: {
          ar: "ملاحظة غير مشفرة متزامنة سحابيًا خزنة بلا قفل؛ المدير المخصص وحده.",
          en: "An unencrypted cloud-synced note is an unlocked vault; only a dedicated manager.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحصين أهم خمسة حسابات",
          en: "Exercise: harden your five most important accounts",
        },
        prompt: {
          ar: "اختر بريدك الرئيسي وبنكك ومدير كلماتك وحسابين حرجين: كلمات فريدة وMFA قوي ورموز احتياطية محفوظة وجلسات مراجعة.",
          en: "Pick primary email, bank, password manager, and two critical accounts: unique passwords, strong MFA, stored backup codes, reviewed sessions.",
        },
        requirements: {
          ar: ["قائمة قبل/بعد لكل حساب.", "لا كلمات مكررة بين الخمسة."],
          en: [
            "Before/after list per account.",
            "No reused passwords among the five.",
          ],
        },
        hint: {
          ar: "ابدأ بالبريد الرئيسي لأنه مفتاح استعادة البقية.",
          en: "Start with primary email; it is the recovery key for the rest.",
        },
        solution: {
          language: "bash",
          code: "cat > top5.txt <<'EOF'\nEmail: unique + passkey | Bank: unique + app MFA + alerts\nManager: passphrase + MFA | Social: unique + TOTP\nCloud: unique + passkey | Backup codes: printed, safe place\nSessions reviewed: 2 unknown revoked\nEOF\ncat top5.txt",
          explanation: {
            ar: "خمسة حسابات محصنة تغلق أغلب كوارث الهوية.",
            en: "Five hardened accounts close most identity disasters.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريو إرهاق MFA",
          en: "Exercise: MFA fatigue scenario",
        },
        prompt: {
          ar: "تصلك 8 إشعارات MFA ليلًا لم تطلبها. اكتب تصرفك خلال ساعة وما تستنتجه وما تغيره.",
          en: "You receive 8 MFA prompts at night you did not request. Write your actions within an hour, your conclusion, and what you change.",
        },
        requirements: {
          ar: [
            "رفض وعدم موافقة تحت الإلحاح.",
            "تغيير كلمة ومراجعة جلسات وإبلاغ إن كان حساب عمل.",
          ],
          en: [
            "Deny; never approve under pressure.",
            "Password change, session review, report if a work account.",
          ],
        },
        hint: {
          ar: "الإشعار يعني كلمة صحيحة بيد مهاجم غالبًا.",
          en: "The prompt usually means an attacker holds the correct password.",
        },
        solution: {
          language: "python",
          code: 'actions = ["deny all prompts","change password from clean device",\n "review/revoke sessions","check recovery email/phone","report to IT if work"]\nfor a in actions: print("-",a)',
          explanation: {
            ar: "إلحاح المهاجم دليل تسريب لا سبب موافقة.",
            en: "Attacker persistence evidences a leak, not a reason to approve.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهوية المحيط الجديد؛ عاملان مختلفان لا كلمتان.",
      "فريد وطويل وعشوائي لكل حساب داخل مدير كلمات.",
      "Passkeys ومفاتيح العتاد تقاوم التصيد بارتباط النطاق.",
      "الاستعادة والجلسات أبواب خلفية يجب تحصينها ومراجعتها.",
      "إلغاء فوري عند المغادرة ومراجعة صلاحيات دورية في العمل.",
    ],
    takeawaysEn: [
      "Identity is the new perimeter; two different factors, not two passwords.",
      "Unique, long, random per account inside a password manager.",
      "Passkeys and hardware keys resist phishing via domain binding.",
      "Recovery and sessions are back doors to harden and review.",
      "Instant revocation on departure and periodic permission reviews at work.",
    ],
    glossary: [
      {
        term: "MFA",
        definition: {
          ar: "مصادقة متعددة العوامل من أنواع مختلفة.",
          en: "Multi-factor authentication of different types.",
        },
      },
      {
        term: "Passkey",
        definition: {
          ar: "مفتاح مرور بزوج مفاتيح مرتبط بالنطاق.",
          en: "Domain-bound key-pair credential.",
        },
      },
      {
        term: "Credential stuffing",
        definition: {
          ar: "حشو بيانات اعتماد مسربة آليًا.",
          en: "Automated trying of leaked credentials.",
        },
      },
      {
        term: "SSO",
        definition: {
          ar: "دخول موحد بهوية واحدة لخدمات كثيرة.",
          en: "Single sign-on across many services.",
        },
      },
      {
        term: "TOTP",
        definition: {
          ar: "رمز مؤقت من تطبيق مصادقة.",
          en: "Time-based one-time code from an authenticator app.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: درجات MFA\ngrades = {"sms":1,"totp":2,"push+number":3,"passkey":4}\nfor m,g in grades.items(): print(m, g)',
    quiz: [
      {
        questionAr:
          "تسربت كلمة مرورك من منتدى تافه وكنت تعيد استخدامها في البريد. الخطر الفوري؟",
        questionEn:
          "Your password leaked from a trivial forum and you reused it on email. Immediate danger?",
        optionsAr: [
          "حشو بيانات اعتماد آلي يفتح بريدك",
          "لا خطر، المنتدى تافه",
          "بطء المنتدى فقط",
          "تغير لون حسابك",
        ],
        optionsEn: [
          "Automated credential stuffing opens your email",
          "No danger, the forum is trivial",
          "Only forum slowness",
          "Your account color changes",
        ],
        answer: 0,
        explanationAr: "إعادة الاستخدام تحول تسريبًا تافهًا لاختراق حرج.",
        explanationEn: "Reuse turns a trivial leak into a critical breach.",
      },
      {
        questionAr: "لماذا تقاوم مفاتيح المرور التصيد أفضل من رموز TOTP؟",
        questionEn: "Why do passkeys resist phishing better than TOTP codes?",
        optionsAr: [
          "أطول أرقامًا",
          "مرتبطة تشفيريًا بنطاق الموقع فلا توقع لصفحة مزيفة",
          "تعمل بلا إنترنت فقط",
          "لأنها أجدد فقط",
        ],
        optionsEn: [
          "Longer digits",
          "Cryptographically bound to the site domain; they will not sign for a fake page",
          "They only work offline",
          "Merely because newer",
        ],
        answer: 1,
        explanationAr: "ارتباط النطاق يلغي خداع الإنسان عن الرمز.",
        explanationEn:
          "Domain binding removes tricking the human out of a code.",
      },
      {
        questionAr: "إشعارات MFA متكررة ليلًا لم تطلبها. التصرف الصحيح؟",
        questionEn:
          "Repeated MFA prompts at night you did not request. Correct action?",
        optionsAr: [
          "الموافقة ليتوقف الإزعاج",
          "تجاهلها أسبوعًا",
          "الرفض وتغيير الكلمة ومراجعة الجلسات والإبلاغ",
          "مشاركة الرمز مع المتصل",
        ],
        optionsEn: [
          "Approve to stop the annoyance",
          "Ignore for a week",
          "Deny, change password, review sessions, report",
          "Share the code with the caller",
        ],
        answer: 2,
        explanationAr: "إرهاق MFA علامة كلمة مسربة بيد مهاجم.",
        explanationEn:
          "MFA fatigue signals a leaked password in attacker hands.",
      },
      {
        questionAr:
          "موظف غادر الشركة قبل شهر وحسابه ما زال فعالًا بصلاحيات واسعة. الخلل؟",
        questionEn:
          "An employee left a month ago; their account remains active with broad permissions. The flaw?",
        optionsAr: [
          "سرعة الإنترنت",
          "لون الشعار",
          "عدد الطابعات",
          "دورة حياة هوية بلا إلغاء فوري ومراجعة صلاحيات",
        ],
        optionsEn: [
          "Internet speed",
          "Logo color",
          "Printer count",
          "Identity lifecycle without instant revocation and permission review",
        ],
        answer: 3,
        explanationAr: "حسابات المغادرين باب داخلي كلاسيكي.",
        explanationEn: "Departed-staff accounts are a classic insider door.",
      },
    ],
  },
  {
    slug: "applied-cryptography-essentials",
    titleAr: "التشفير التطبيقي: تجزئة وتشفير وتوقيع وTLS دون رياضيات مرعبة",
    titleEn:
      "Applied cryptography: hashing, encryption, signatures, and TLS without scary math",
    summaryAr:
      "التشفير ليس سحرًا ولا تصنعه بنفسك: تجزئة (Hashing) لبصمات وكلمات مرور، تشفير متماثل سريع للبيانات، غير متماثل لتبادل المفاتيح والتوقيع، وشهادات TLS تربط الهوية بالمفتاح. فهم ما يفعله كل نوع ومتى يفشل يحميك من أخطاء قاتلة كتشفير كلمات المرور بدل تجزئتها.",
    summaryEn:
      "Cryptography is not magic and you do not invent it yourself: hashing for fingerprints and passwords, fast symmetric encryption for data, asymmetric for key exchange and signatures, and TLS certificates binding identity to keys. Understanding what each type does and when it fails protects you from fatal errors like encrypting passwords instead of hashing them.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/cryptography",
    prerequisitesAr: [
      "الدرس السابق: الهوية وكلمات المرور وPasskeys.",
      "Python أساسي لتشغيل أمثلة hashlib الآمنة.",
      "قاعدة الكورس: نستخدم مكتبات معيارية ولا نخترع تشفيرًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: identity, passwords, and passkeys.",
      "Basic Python to run safe hashlib examples.",
      "Course rule: use standard libraries, never invent cryptography.",
    ],
    objectivesAr: [
      "التمييز بين التجزئة والتشفير والتوقيع الرقمي بأغراضها.",
      "شرح تجزئة كلمات المرور بملح ودوال بطيئة مثل Argon2/bcrypt.",
      "مقارنة التشفير المتماثل وغير المتماثل وأدوارهما في TLS.",
      "قراءة شهادة TLS والتحقق من النطاق والصلاحية وسلسلة الثقة.",
      "تجنب أخطاء تطبيقية: تشفير منزلي ومفاتيح في الكود وECB وبلا مصادقة.",
    ],
    objectivesEn: [
      "Distinguish hashing, encryption, and digital signatures by purpose.",
      "Explain password hashing with salt and slow functions like Argon2/bcrypt.",
      "Compare symmetric and asymmetric encryption and their TLS roles.",
      "Read a TLS certificate and verify domain, validity, and trust chain.",
      "Avoid applied errors: homebrew crypto, keys in code, ECB, unauthenticated modes.",
    ],
    explanationAr: [
      "التجزئة (Hash) بصمة أحادية الاتجاه: SHA-256 يحول أي ملف لبصمة ثابتة الطول، تغيير حرف يغيرها كليًا، ولا يمكن عكسها للأصل. استخداماتها سلامة الملفات والتحقق من التنزيلات. كلمات المرور لا تُشفّر (قابلة للفك بمفتاح يسرق) بل تُجزّأ بملح عشوائي لكل مستخدم ودالة بطيئة مقصودة Argon2 أو bcrypt تجعل التخمين الجماعي مكلفًا، والملح يهزم جداول قوس قزح ويخفي تشابه الكلمات.",
      "التشفير المتماثل مفتاح واحد للتشفير والفك، سريع للبيانات الكبيرة: AES-GCM معيار حديث يضيف مصادقة تكشف العبث. غير المتماثل زوج مفاتيح: عام يُنشر وخاص يُحفظ؛ تشفر بالعام فيفك الخاص، وتوقع بالخاص فيتحقق الجميع بالعام. بطيء للبيانات الكبيرة فيستخدم لتبادل مفتاح جلسة متماثل وتوقيع الهوية، وهو قلب TLS وPasskeys وSSH.",
      "TLS الذي يحمي HTTPS يجمع الكل: شهادة تربط نطاق الموقع بمفتاحه العام موقعة من سلطة شهادات يثق بها متصفحك، مصافحة تتفق على مفاتيح جلسة متماثلة مؤقتة بسرية أمامية، ثم تشفير مصادق لكل البيانات. تحذير الشهادة يعني هوية غير مؤكدة: نطاق مختلف أو منتهية أو موقعة ذاتيًا؛ تجاوزه في موقع بنك أو بريد مخاطرة اعتراض كاملة.",
      "أخطاء تطبيقية قاتلة: اختراع تشفير خاص، مفاتيح وأسرار داخل الكود أو Git، وضع ECB الذي يكشف أنماط البيانات، تشفير بلا مصادقة يسمح بعبث صامت، أرقام عشوائية ضعيفة، وتجزئة سريعة SHA-256 وحدها لكلمات المرور. القاعدة الذهبية: مكتبات معيارية معروفة، خوارزميات حديثة معلنة، مفاتيح في مدير أسرار، ومراجعة مختص قبل الإنتاج.",
    ],
    explanationEn: [
      "Hashing is a one-way fingerprint: SHA-256 turns any file into a fixed-length digest; changing one character changes it entirely; it cannot be reversed. Uses: file integrity and download verification. Passwords are not encrypted (reversible with a stealable key) but hashed with a per-user random salt and a deliberately slow function like Argon2 or bcrypt making mass guessing costly; salt defeats rainbow tables and hides password equality.",
      "Symmetric encryption uses one key to encrypt and decrypt, fast for bulk data: AES-GCM is the modern standard adding authentication that detects tampering. Asymmetric uses a key pair: public published, private kept; encrypt with public, decrypt with private; sign with private, everyone verifies with public. Slow for bulk data, it exchanges a symmetric session key and signs identity—the heart of TLS, passkeys, and SSH.",
      "TLS protecting HTTPS combines everything: a certificate binds the site's domain to its public key, signed by a certificate authority your browser trusts; a handshake agrees temporary symmetric session keys with forward secrecy; then authenticated encryption for all data. A certificate warning means unverified identity: wrong domain, expired, or self-signed; bypassing it on a bank or email site risks full interception.",
      "Fatal applied errors: inventing private cryptography, keys and secrets inside code or Git, ECB mode revealing data patterns, unauthenticated encryption allowing silent tampering, weak randomness, and fast SHA-256 alone for passwords. Golden rule: known standard libraries, modern published algorithms, keys in a secrets manager, expert review before production.",
    ],
    sections: [
      {
        title: {
          ar: "بصمات الملفات وكلمات المرور: تجزئة صحيحة",
          en: "File fingerprints and passwords: hashing done right",
        },
        paragraphs: {
          ar: [
            "تحقق من تنزيل مهم بمقارنة بصمته SHA-256 المنشورة رسميًا؛ اختلاف حرف يعني ملفًا مختلفًا لا تثبته. وللمطور: كلمات مرور مستخدميك بملح ودالة بطيئة عبر إطار عملك المعياري، لا تجزئة سريعة ولا تشفير قابل للفك ولا نص صريح أبدًا.",
            "الملح عشوائي لكل مستخدم يخزن مع التجزئة علنًا؛ سرّه ليس في إخفائه بل في تفرّده الذي يجعل كل تخمين منفصلًا مكلفًا.",
          ],
          en: [
            "Verify an important download by comparing its SHA-256 fingerprint with the officially published one; one differing character means a different file—do not install. For developers: user passwords with salt and a slow function via your standard framework—never fast hashing, reversible encryption, or plaintext.",
            "Salt is random per user, stored openly with the hash; its power is uniqueness making each guess separately costly, not secrecy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import hashlib\n# بصمة ملف\nprint(hashlib.sha256(b"hello sanad").hexdigest())\n# نفس مدخل، نفس بصمة؛ حرف واحد يغير كل شيء\nprint(hashlib.sha256(b"hello sanad!").hexdigest())\n# NOTE: passwords need salt + slow KDF (Argon2/bcrypt via framework)',
          explanation: {
            ar: "بصمة تتغير كليًا بتغير حرف واحد.",
            en: "A fingerprint changes entirely with one character.",
          },
          expectedOutput: `ec42627de50230addf820ba5d75a493aa54ff9eb142e17ead0defb3beb1ee122
663d64c8b704dacdc04ca17204c0dce8c63ce26abc4848823495aa5868d827af`,
        },
        table: {
          title: {
            ar: "قرار: أي أداة تشفير لأي مهمة؟",
            en: "Decision: which crypto tool for which job?",
          },
          headers: {
            ar: ["المهمة", "الأداة", "لماذا"],
            en: ["Job", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "التحقق من سلامة تنزيل",
                "SHA-256 بصمة",
                "أي تغيير يغير البصمة",
              ],
              cellsEn: [
                "Verify download integrity",
                "SHA-256 fingerprint",
                "Any change alters the digest",
              ],
            },
            {
              cellsAr: [
                "تخزين كلمات مرور مستخدمين",
                "Argon2/bcrypt بملح",
                "بطء مقصود ضد التخمين",
              ],
              cellsEn: [
                "Store user passwords",
                "Salted Argon2/bcrypt",
                "Deliberate slowness vs guessing",
              ],
            },
            {
              cellsAr: [
                "تشفير بيانات كبيرة",
                "AES-GCM متماثل",
                "سرعة مع كشف عبث",
              ],
              cellsEn: [
                "Encrypt bulk data",
                "Symmetric AES-GCM",
                "Speed with tamper detection",
              ],
            },
            {
              cellsAr: [
                "إثبات مصدر رسالة/حزمة",
                "توقيع رقمي",
                "خاص يوقع وعام يتحقق",
              ],
              cellsEn: [
                "Prove message/package origin",
                "Digital signature",
                "Private signs, public verifies",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: SHA-256 وحده لا يكفي لكلمات المرور",
            en: "Warning: SHA-256 alone is not enough for passwords",
          },
          body: {
            ar: "سرعته ميزة للملفات وكارثة للكلمات: مليارات التخمينات ثانية؛ Argon2/bcrypt بملح هو المعيار.",
            en: "Its speed is a virtue for files and disaster for passwords: billions of guesses per second; salted Argon2/bcrypt is the standard.",
          },
        },
      },
      {
        title: {
          ar: "متماثل وغير متماثل وتوقيع: من يفعل ماذا؟",
          en: "Symmetric, asymmetric, signature: who does what?",
        },
        paragraphs: {
          ar: [
            "بيانات كبيرة بسرعة: متماثل AES-GCM. اتفاق على مفتاح عبر شبكة مكشوفة وإثبات هوية: غير متماثل. إثبات أن رسالة منك ولم تتغير: توقيع رقمي بالخاص وتحقق بالعام، وهو ما يفعله Git بتوقيع الالتزامات والبرامج بتوقيع الحزم حتى تثق بتنزيلك.",
            "المفتاح الخاص سرّك الأقدس: من يملكه ينتحلك توقيعًا وفكًا. احفظه مشفرًا بعبارة قوية أو في عتاد، ولا ترفعه Git أبدًا؛ تسرب مفتاح SSH أو توقيع يستدعي إلغاء فوريًا وتدويرًا.",
          ],
          en: [
            "Bulk data fast: symmetric AES-GCM. Agreeing a key over an exposed network and proving identity: asymmetric. Proving a message is yours and unchanged: digital signature with private, verification with public—what Git commit signing and signed software packages do so you can trust downloads.",
            "The private key is your most sacred secret: whoever holds it impersonates you in signing and decryption. Store it encrypted with a strong passphrase or in hardware, never commit it to Git; a leaked SSH or signing key demands immediate revocation and rotation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بصمة مفتاح SSH عام خاص بك (آمن مشاركة .pub)\nls ~/.ssh/*.pub 2>/dev/null && ssh-keygen -lf ~/.ssh/id_ed25519.pub 2>/dev/null\n# مفاتيح خاصة: أذونات يجب محكمة\nls -l ~/.ssh/ 2>/dev/null | head",
          explanation: {
            ar: "المفتاح العام يُشارك والخاص لا يغادر جهازك.",
            en: "Public key is shared; private never leaves your device.",
          },
          expectedOutput: "256 SHA256:... (ED25519)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مفتاح خاص في Git يساوي تسريبه للعالم",
            en: "Security: a private key in Git equals leaking it to the world",
          },
          body: {
            ar: "حتى لو حذفته لاحقًا يبقى في التاريخ والنسخ؛ ألغه ودوّره فورًا واعتبره محروقًا.",
            en: "Even deleted later it remains in history and clones; revoke and rotate immediately, consider it burned.",
          },
        },
      },
      {
        title: {
          ar: "قراءة شهادة TLS كمدافع",
          en: "Reading a TLS certificate like a defender",
        },
        paragraphs: {
          ar: [
            "انقر قفل المتصفح: النطاق مطابق لما قصدت؟ الشهادة سارية التواريخ؟ الجهة المصدرة معروفة؟ في أدوات سطر الأوامر تستطيع فحص شهادة أي موقع عام قراءة فقط. تحذير شهادة في شبكة مقهى قد يعني اعتراضًا أو إعدادًا خاطئًا؛ في الحالتين لا تدخل كلمات مرور حتى تفهم.",
            "HTTPS يشفر الطريق لا الطرف الآخر: موقع تصيد قد يملك شهادة صحيحة لنطاقه المزيف. القفل يعني اتصالًا مشفرًا بموقع ما، لا أن الموقع صادق.",
          ],
          en: [
            "Click the browser lock: does the domain match what you intended? Certificate dates valid? Issuer known? Command-line tools can inspect any public site's certificate read-only. A certificate warning on café Wi-Fi may mean interception or misconfiguration; either way, enter no passwords until you understand.",
            "HTTPS encrypts the road, not the other end: a phishing site can hold a valid certificate for its fake domain. The lock means an encrypted connection to some site, not that the site is honest.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افحص شهادة موقع عام (قراءة فقط)\necho | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | grep -E 'subject=|issuer=|Verify return code'",
          explanation: {
            ar: "موضوع الشهادة ومصدرها ونتيجة التحقق في سطرين.",
            en: "Certificate subject, issuer, and verification result in two lines.",
          },
          expectedOutput: "Verify return code: 0 (ok)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القفل لا يعني الصدق",
            en: "Note: the lock does not mean honesty",
          },
          body: {
            ar: "تحقق من النطاق حرفيًا؛ شهادة صحيحة لنطاق مزيف تشفر اتصالك بالمزيف بأمان تام.",
            en: "Verify the domain letter by letter; a valid certificate for a fake domain securely encrypts your connection to the fake.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير كلمات المرور بدل تجزئتها",
          en: "Mistake: encrypting passwords instead of hashing",
        },
        body: {
          ar: "المفتاح المسروق يفك الكل؛ التجزئة البطيئة بملح لا تعكس.",
          en: "A stolen key decrypts all; slow salted hashing does not reverse.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختراع تشفير خاص بالمشروع",
          en: "Mistake: inventing project-private cryptography",
        },
        body: {
          ar: "خوارزميات منزلية تنكسر بصمت؛ المعياري المعلن المراجع وحده.",
          en: "Homebrew algorithms break silently; only published reviewed standards.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار ومفاتيح داخل الكود وGit",
          en: "Mistake: secrets and keys inside code and Git",
        },
        body: {
          ar: "التاريخ لا ينسى والنسخ تنتشر؛ مدير أسرار وتدوير عند أي تسرب.",
          en: "History never forgets and clones spread; secrets manager and rotation on any leak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بصمة ملف وتحقق",
          en: "Exercise: file fingerprint and verification",
        },
        prompt: {
          ar: "احسب SHA-256 لملف عندك، عدّل حرفًا في نسخة، وقارن البصمتين واشرح النتيجة.",
          en: "Compute SHA-256 of a file you own, change one character in a copy, compare digests, and explain.",
        },
        requirements: {
          ar: [
            "بصمتان مختلفتان تمامًا موثقتان.",
            "شرح لماذا لا تعكس البصمة للأصل.",
          ],
          en: [
            "Two completely different digests documented.",
            "Explain why the digest cannot reverse to the original.",
          ],
        },
        hint: {
          ar: "hashlib في Python أو sha256sum في الطرفية.",
          en: "hashlib in Python or sha256sum in terminal.",
        },
        solution: {
          language: "python",
          code: 'import hashlib\nfor data in [b"report v1", b"report v2"]:\n    print(hashlib.sha256(data).hexdigest())\n# Avalanche effect: tiny change, unrelated fingerprint',
          explanation: {
            ar: "تأثير الانهيار: تغيير ضئيل بصمة غريبة كليًا.",
            en: "Avalanche effect: tiny change, wholly unrelated fingerprint.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق شهادات مواقعك",
          en: "Exercise: audit your sites' certificates",
        },
        prompt: {
          ar: "افحص شهادات ثلاثة مواقع تستخدمها: نطاق ومصدر وصلاحية، وسجل ما تعلمته عن كل منها.",
          en: "Inspect certificates of three sites you use: domain, issuer, validity; record what you learned about each.",
        },
        requirements: {
          ar: [
            "ثلاثة مواقع موثقة بالمصدر والتاريخ.",
            "ملاحظة عن حدود معنى القفل.",
          ],
          en: [
            "Three sites documented with issuer and dates.",
            "A note on the lock's limits of meaning.",
          ],
        },
        hint: {
          ar: "قفل المتصفح أو openssl s_client قراءة فقط.",
          en: "Browser lock or openssl s_client, read-only.",
        },
        solution: {
          language: "bash",
          code: "for d in example.com wikipedia.org; do\n  echo \"== $d\"\n  echo | openssl s_client -connect $d:443 -servername $d 2>/dev/null | grep -E 'subject=|issuer='\ndone",
          explanation: {
            ar: "قراءة شهادة مهارة تحقق لا فضول.",
            en: "Reading a certificate is a verification skill, not curiosity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تجزئة للبصمة وكلمات المرور، تشفير للسرية، توقيع للمصدر.",
      "كلمات المرور بملح ودالة بطيئة Argon2/bcrypt لا تشفير ولا SHA سريع.",
      "TLS يجمع شهادة هوية وتبادل مفاتيح وتشفيرًا مصادقًا.",
      "القفل يشفر الطريق ولا يضمن صدق الطرف الآخر.",
      "لا تخترع تشفيرًا ولا تضع مفاتيح في الكود أبدًا.",
    ],
    takeawaysEn: [
      "Hashing for fingerprints/passwords, encryption for secrecy, signatures for origin.",
      "Passwords: salted slow Argon2/bcrypt—not encryption, not fast SHA.",
      "TLS combines identity certificate, key exchange, authenticated encryption.",
      "The lock encrypts the road; it does not guarantee the other end's honesty.",
      "Never invent cryptography or put keys in code.",
    ],
    glossary: [
      {
        term: "Hash",
        definition: {
          ar: "بصمة أحادية الاتجاه ثابتة الطول.",
          en: "One-way fixed-length fingerprint.",
        },
      },
      {
        term: "Salt",
        definition: {
          ar: "ملح عشوائي لكل مستخدم ضد التخمين الجماعي.",
          en: "Per-user randomness against mass guessing.",
        },
      },
      {
        term: "AES-GCM",
        definition: {
          ar: "تشفير متماثل حديث مع مصادقة عبث.",
          en: "Modern symmetric encryption with tamper authentication.",
        },
      },
      {
        term: "Digital signature",
        definition: {
          ar: "توقيع بالخاص يتحقق منه بالعام.",
          en: "Private-key signing, public-key verification.",
        },
      },
      {
        term: "Certificate authority",
        definition: {
          ar: "سلطة شهادات تربط النطاق بالمفتاح العام.",
          en: "Binds domain to public key with its signature.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: بصمات\nimport hashlib\nfor s in ["sanad", "sanad!"]:\n    print(s, hashlib.sha256(s.encode()).hexdigest()[:16])',
    quiz: [
      {
        questionAr:
          "قاعدة بيانات مستخدمين ستخزن كلمات المرور. الطريقة الصحيحة؟",
        questionEn: "A user database will store passwords. Correct method?",
        optionsAr: [
          "تجزئة Argon2/bcrypt بملح لكل مستخدم",
          "نص صريح مع صلاحيات ضيقة",
          "تشفير AES بمفتاح في الكود",
          "SHA-256 سريع وحده",
        ],
        optionsEn: [
          "Salted Argon2/bcrypt hashing per user",
          "Plaintext with tight permissions",
          "AES encryption with key in code",
          "Fast SHA-256 alone",
        ],
        answer: 0,
        explanationAr: "البطء والملح يجعلان التسريب صعب الاستغلال.",
        explanationEn: "Slowness and salt make a leak hard to exploit.",
      },
      {
        questionAr: "موقع بنك يعرض تحذير شهادة منتهية في شبكة مقهى. التصرف؟",
        questionEn:
          "A bank site shows an expired-certificate warning on café Wi-Fi. Action?",
        optionsAr: [
          "تجاوز التحذير وإدخال الكلمة",
          "لا تدخل بيانات حتى تتحقق عبر شبكة/قناة موثوقة",
          "إطفاء مضاد الفيروسات",
          "تغيير كلمة المرور في نفس الصفحة",
        ],
        optionsEn: [
          "Bypass and enter the password",
          "Enter nothing until verified via a trusted network/channel",
          "Disable antivirus",
          "Change password on the same page",
        ],
        answer: 1,
        explanationAr: "هوية غير مؤكدة تعني اعتراضًا محتملًا كاملًا.",
        explanationEn: "Unverified identity means possible full interception.",
      },
      {
        questionAr:
          "موقع تصيد بقفل HTTPS وشهادة صحيحة لنطاقه المزيف. ماذا يعني القفل هنا؟",
        questionEn:
          "A phishing site has HTTPS lock and valid certificate for its fake domain. What does the lock mean?",
        optionsAr: [
          "الموقع صادق حتمًا",
          "البنك يضمن الموقع",
          "الاتصال مشفر بالموقع المزيف نفسه",
          "لا تصيد مع HTTPS",
        ],
        optionsEn: [
          "The site is certainly honest",
          "The bank guarantees the site",
          "The connection is encrypted to the fake site itself",
          "No phishing with HTTPS",
        ],
        answer: 2,
        explanationAr: "التشفير يحمي الطريق لا نية الطرف الآخر.",
        explanationEn:
          "Encryption protects the road, not the other end's intent.",
      },
      {
        questionAr: "مطور وضع مفتاح API سريًا في مستودع Git عام ثم حذفه. الحكم؟",
        questionEn:
          "A developer put a secret API key in a public Git repo then deleted it. Verdict?",
        optionsAr: [
          "آمن بعد الحذف",
          "يكفي تغيير اسم الملف",
          "الحذف بعد ساعة مقبول",
          "المفتاح محروق: إلغاء وتدوير فوري لأنه بقي في التاريخ والنسخ",
        ],
        optionsEn: [
          "Safe after deletion",
          "Renaming the file suffices",
          "Deletion within an hour is fine",
          "Key is burned: revoke and rotate now; it remains in history and clones",
        ],
        answer: 3,
        explanationAr: "Git لا ينسى؛ التسرب يعالج بالتدوير لا الحذف.",
        explanationEn:
          "Git never forgets; leaks are handled by rotation, not deletion.",
      },
    ],
  },
  {
    slug: "phishing-social-engineering",
    titleAr: "التصيد والهندسة الاجتماعية: اختراق الإنسان وكيف يتحقق المدافع",
    titleEn:
      "Phishing and social engineering: hacking the human and how defenders verify",
    summaryAr:
      "أقوى جدار يسقط برسالة مقنعة: بريد ينتحل مديرك، رسالة نصية عن طرد، مكالمة «بنك» تطلب رمزًا، رمز QR في موقف سيارات. الهندسة الاجتماعية تستغل الاستعجال والسلطة والخوف والطمع؛ دفاعها عادة تحقق ثابتة: توقف، تحقق بقناة ثانية، ولا تشارك رموزًا أبدًا.",
    summaryEn:
      "The strongest wall falls to a convincing message: email impersonating your manager, a text about a parcel, a 'bank' call asking for a code, a QR code in a parking lot. Social engineering exploits urgency, authority, fear, and greed; its defense is a fixed verification habit: stop, verify via a second channel, never share codes.",
    duration: "90 دقيقة",
    source: "https://www.cisa.gov/phishing",
    prerequisitesAr: [
      "الدروس السابقة: MFA وإرهاقه وارتباط النطاق.",
      "أمثلة الدرس وصفية؛ لا ترسل أي رسائل خداعية لأحد.",
      "استعداد لمراجعة رسائل مشبوهة وصلتك فعلًا دون النقر.",
    ],
    prerequisitesEn: [
      "Previous lessons: MFA, MFA fatigue, and domain binding.",
      "Lesson examples are descriptive; send no deceptive messages to anyone.",
      "Readiness to review suspicious messages you actually received, without clicking.",
    ],
    objectivesAr: [
      "التعرف على محفزات الهندسة الاجتماعية النفسية في رسالة.",
      "فحص مرسل ونطاق ورابط ومرفق دون تفاعل خطر.",
      "تطبيق قاعدة التحقق بقناة ثانية للطلبات الحساسة.",
      "التمييز بين تصيد واسع وموجه وصوتي ونصي وQR.",
      "التصرف الصحيح بعد نقرة مشبوهة أو مشاركة رمز.",
    ],
    objectivesEn: [
      "Recognize psychological triggers of social engineering in a message.",
      "Inspect sender, domain, link, and attachment without dangerous interaction.",
      "Apply second-channel verification for sensitive requests.",
      "Distinguish broad, spear, voice, SMS, and QR phishing.",
      "Act correctly after a suspicious click or shared code.",
    ],
    explanationAr: [
      "الهندسة الاجتماعية اختراق الإنسان بدل الجهاز: استعجال («حسابك سيغلق اليوم»)، سلطة («أنا المدير التنفيذي»)، خوف («عملية مشبوهة»)، طمع («ربحت جائزة»)، فضول ومساعدة («ساعدني بسرعة»). الذكاء الاصطناعي التوليدي جعل الرسائل بلا أخطاء إملائية وأصواتًا مستنسخة من ثوانٍ صوتية؛ لم تعد الأخطاء اللغوية علامة، وأصبح التحقق الإجرائي هو الدفاع لا حدس الأسلوب.",
      "أنواعها: تصيد واسع لملايين، موجه (Spear) مدروس لشخص أو شركة، صيد حيتان للتنفيذيين، صوتي (Vishing) مكالمات بنك ودعم فني، نصي (Smishing) روابط طرود وبنوك، وQR خبيث يلصق فوق الأصلي. القاسم المشترك طلب إجراء حساس عبر قناة واحدة: انقر، ادفع، شارك رمزًا، ثبّت برنامجًا، غيّر حساب الدفع.",
      "فحص الرسالة دون نقر: عنوان مرسل كاملًا لا الاسم المعروض، نطاق حرفيًا (حروف متشابهة ونطاقات فرعية خادعة)، تمرير فوق الرابط لعرض وجهته، مرفقات غير متوقعة خاصة مضغوطة أو مستندات بماكرو، وطلبات تخرج عن الإجراء المعتاد. لكن الفحص البصري وحده لا يكفي أمام تزوير متقن؛ القاعدة الحاسمة: أي طلب مال أو رمز أو بيانات أو تغيير دفع يُتحقق منه بقناة ثانية معروفة مسبقًا لا من بيانات الرسالة نفسها.",
      "بعد الخطأ: نقرت أو أدخلت كلمة أو شاركت رمزًا؟ تصرف بسرعة بلا خجل: غيّر كلمة المرور من جهاز سليم، ألغِ الجلسات، فعّل MFA، أبلغ البنك إن كان مالًا، وأبلغ أمن عملك فورًا إن كان حساب عمل — الدقائق تصنع الفرق بين احتواء وكارثة. ثقافة الإبلاغ بلا لوم هي ما يجعل الموظف يبلغ مبكرًا بدل الإخفاء خوفًا.",
    ],
    explanationEn: [
      "Social engineering hacks the human instead of the device: urgency ('your account closes today'), authority ('I am the CEO'), fear ('suspicious transaction'), greed ('you won a prize'), curiosity and helpfulness ('help me quickly'). Generative AI made messages error-free and voices clonable from seconds of audio; language errors are no longer a tell, and procedural verification—not style intuition—is the defense.",
      "Types: broad phishing to millions, spear phishing researched for a person or company, whaling for executives, vishing bank/tech-support calls, smishing parcel/bank links, and malicious QR pasted over the original. The common thread: a sensitive action requested through one channel—click, pay, share a code, install software, change payment account.",
      "Inspect without clicking: full sender address not display name, domain letter by letter (lookalike letters, deceptive subdomains), hover to reveal link destination, unexpected attachments especially archives or macro documents, and requests breaking normal procedure. But visual inspection alone fails against polished forgery; the decisive rule: any money, code, data, or payment-change request is verified via a pre-known second channel, never contact details from the message itself.",
      "After a mistake—clicked, entered a password, shared a code—act fast without shame: change the password from a clean device, revoke sessions, enable MFA, notify the bank if money is involved, and report to work security immediately for work accounts—minutes separate containment from disaster. A blame-free reporting culture is what makes staff report early instead of hiding in fear.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح رسالة تصيد دون لمسها",
          en: "Anatomy of a phishing message without touching it",
        },
        paragraphs: {
          ar: [
            "رسالة: «من البنك، عملية مشبوهة، تحقق خلال ساعتين» ورابط نطاقه يشبه البنك بحرف زائد. المحفز خوف واستعجال، والطلب إدخال بيانات عبر رابط الرسالة. التصرف: لا تنقر؛ افتح تطبيق البنك الرسمي بنفسك أو اتصل برقم البطاقة الخلفي. القناة التي تبدأها أنت من مصدر معروف هي الآمنة.",
            "مدير كلمات المرور حليفك: رفضه الملء التلقائي إشارة نطاق مختلف. وPasskeys ترفض التوقيع للمزيف أصلًا، فيتحول الدفاع من انتباهك إلى التشفير.",
          ],
          en: [
            "Message: 'From the bank, suspicious transaction, verify within two hours', link domain resembling the bank with an extra letter. Trigger: fear and urgency; request: enter data via the message link. Action: do not click; open the official bank app yourself or call the number on your card's back. The channel you initiate from a known source is the safe one.",
            "Your password manager is your ally: refusing autofill signals a different domain. Passkeys refuse signing for fakes entirely, moving defense from your attention to cryptography.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم فحص شبيه مجال: قارن بحذر\nreal = "mybank.com"\nsuspects = ["mybank.com", "mybank-secure.com", "mybank.com.evil.net", "rn ybank.com".replace(" ","")]\nfor d in suspects:\n    print(d, "MATCH" if d == real else "DIFFERENT - verify via official app")',
          explanation: {
            ar: "النطاق يطابق حرفيًا أو لا يطابق؛ لا منطقة وسطى.",
            en: "A domain matches letter by letter or it does not; no middle ground.",
          },
          expectedOutput: `mybank.com MATCH
mybank-secure.com DIFFERENT - verify via official app
mybank.com.evil.net DIFFERENT - verify via official app
rnybank.com DIFFERENT - verify via official app`,
        },
        table: {
          title: {
            ar: "قرار: طلب حساس وصل، ما التحقق؟",
            en: "Decision: sensitive request arrived, what verification?",
          },
          headers: {
            ar: ["الطلب", "القناة الخادعة", "التحقق الصحيح"],
            en: ["Request", "Deceptive channel", "Correct verification"],
          },
          rows: [
            {
              cellsAr: [
                "تغيير حساب دفع مورد",
                "بريد ينتحل المورد",
                "مكالمة لرقم معروف مسبقًا",
              ],
              cellsEn: [
                "Supplier payment-account change",
                "Email impersonating supplier",
                "Call a pre-known number",
              ],
            },
            {
              cellsAr: [
                "رمز MFA من «البنك»",
                "مكالمة واردة",
                "أغلق واتصل برقم البطاقة",
              ],
              cellsEn: [
                "MFA code from 'the bank'",
                "Incoming call",
                "Hang up, call the card number",
              ],
            },
            {
              cellsAr: [
                "تحويل سري عاجل من مدير",
                "بريد/رسالة سلطة",
                "موافقتان وتحقق مباشر",
              ],
              cellsEn: [
                "Urgent secret transfer from executive",
                "Authority email/message",
                "Dual approval and direct verification",
              ],
            },
            {
              cellsAr: [
                "رابط طرد برسالة نصية",
                "SMS استعجال",
                "تطبيق/موقع الناقل الرسمي بنفسك",
              ],
              cellsEn: [
                "Parcel link by text",
                "Urgency SMS",
                "Official carrier app/site yourself",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: البنك لا يطلب رمزك أبدًا",
            en: "Warning: the bank never asks for your code",
          },
          body: {
            ar: "رمز MFA أو كلمة مرور يطلبها متصل أو رسالة تعني احتيالًا مؤكدًا؛ أغلق واتصل بالرقم الرسمي بنفسك.",
            en: "An MFA code or password requested by a caller or message means certain fraud; hang up and call the official number yourself.",
          },
        },
      },
      {
        title: {
          ar: "احتيال تغيير الدفع والمدير التنفيذي",
          en: "Payment-change and CEO fraud",
        },
        paragraphs: {
          ar: [
            "أخطر احتيال الشركات: بريد ينتحل موردًا يطلب تغيير حساب الدفع، أو مديرًا يطلب تحويلًا سريًا عاجلًا. الدفاع إجرائي: أي تغيير بيانات دفع يُتحقق بمكالمة لرقم معروف مسبقًا، وتحويلات فوق حد بموافقتين، وفترة انتظار قبل أول دفع لحساب جديد. لا استثناء للاستعجال؛ الاستعجال نفسه علامة الاحتيال.",
            "تزييف الصوت والفيديو بالذكاء الاصطناعي يهزم «سمعت صوته بنفسي»؛ كلمة سر عائلية/شركية للطلبات الحساسة وتحقق بقناة ثانية أصبحا ضرورة لا رفاهية.",
          ],
          en: [
            "The most dangerous business fraud: email impersonating a supplier requesting payment-account change, or an executive requesting an urgent secret transfer. Defense is procedural: any payment-detail change verified by calling a pre-known number, transfers above a limit need dual approval, waiting period before first payment to a new account. No urgency exceptions; urgency itself is the fraud's sign.",
            "AI voice and video fakes defeat 'I heard his voice myself'; a family/company code word for sensitive requests plus second-channel verification are now necessities, not luxuries.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > payment-policy.txt <<'EOF'\n- Payment account changes: callback to pre-known number\n- Transfers above limit: two approvers\n- New payee: 24h waiting period\n- Urgency/secrecy requests: escalate, never bypass\nEOF\ncat payment-policy.txt",
          explanation: {
            ar: "سياسة دفع مكتوبة تهزم رسالة مقنعة.",
            en: "A written payment policy defeats a convincing message.",
          },
          expectedOutput:
            "- Payment account changes: callback to pre-known number",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كلمة تحقق عائلية للطوارئ",
            en: "Tip: a family verification code word for emergencies",
          },
          body: {
            ar: "اتفق مع عائلتك على كلمة سر لطلبات المال الطارئة؛ الصوت المستنسخ لا يعرفها.",
            en: "Agree with family on a code word for emergency money requests; a cloned voice does not know it.",
          },
        },
      },
      {
        title: {
          ar: "ثقافة الإبلاغ بلا لوم",
          en: "Blame-free reporting culture",
        },
        paragraphs: {
          ar: [
            "زر إبلاغ عن تصيد في البريد، تدريب قصير متكرر بأمثلة واقعية، ومحاكاة داخلية تعليمية لا عقابية: منظومة تجعل الموظف خط كشف مبكر. من يخاف اللوم يخفي نقرته فتتحول حادثة صغيرة لاختراق كامل؛ من يبلغ خلال دقائق يمنح الأمن فرصة عزل وإلغاء جلسات قبل الاستغلال.",
            "قياس النجاح ليس صفر نقرات مستحيلًا بل زمن الإبلاغ ونسبة المبلغين وسرعة الاحتواء. البشر طبقة دفاع حين يُدربون ويُحترمون لا حين يُلامون.",
          ],
          en: [
            "A report-phishing button in email, short recurring training with realistic examples, and educational—not punitive—internal simulation: a system making staff an early-detection line. Whoever fears blame hides their click, turning a small incident into full breach; whoever reports within minutes gives security a chance to isolate and revoke sessions before exploitation.",
            "Success is not impossible zero clicks but reporting time, reporter ratio, and containment speed. Humans are a defense layer when trained and respected, not when blamed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بعد نقرة مشبوهة: استجابة مرتبة\nsteps = ["disconnect if malware suspected","change password from clean device",\n "revoke sessions","enable/verify MFA","report to security/bank immediately"]\nfor i,s in enumerate(steps,1): print(i,s)',
          explanation: {
            ar: "سرعة الإبلاغ والاحتواء تصنع الفرق.",
            en: "Reporting and containment speed make the difference.",
          },
          expectedOutput: `1 disconnect if malware suspected
2 change password from clean device
3 revoke sessions
4 enable/verify MFA
5 report to security/bank immediately`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإبلاغ المبكر بطولة لا اعتراف ذنب",
            en: "Note: early reporting is heroism, not confession",
          },
          body: {
            ar: "كل دقيقة إخفاء هدية للمهاجم؛ البلاغ السريع يحمي زملاءك وبياناتك.",
            en: "Every minute of hiding is a gift to the attacker; fast reporting protects colleagues and data.",
          },
        },
      },
      {
        title: {
          ar: "أدوات ملموسة: SPF وDKIM وDMARC ضد انتحال البريد، والتحقق من التزييف بالذكاء الاصطناعي",
          en: "Concrete tools: SPF, DKIM, and DMARC against email spoofing, and verifying AI impersonation",
        },
        paragraphs: {
          ar: [
            "ثلاثة سجلات DNS تحمي نطاق بريدك أنت من الانتحال، اشرحها ببساطة: SPF قائمة الخوادم المسموح لها بالإرسال باسم نطاقك، وDKIM توقيع رقمي يضعه خادمك على كل رسالة فيتحقق المستقبِل أن المحتوى لم يتغير، وDMARC سياسة تخبر المستقبِلين ماذا يفعلون عند فشل الفحصين (مراقبة none ثم عزل quarantine ثم رفض reject) وترسل لك تقارير. لا واحد منها وحده يكفي؛ قوتها في اجتماعها ومحاذاة النطاق الظاهر للمستخدم مع النطاق المفحوص.",
            "اقرأ المخرجات سطرًا سطرًا: السطر الأول سجل SPF يبدأ v=spf1، وinclude:_spf.google.com يعني «خوادم Google المذكورة في سجلها مسموحة أيضًا»، و-all في النهاية تعني «ارفض أي مرسل آخر» (الشرطة رفض صارم، وعلامة ~ في ~all تعني اشتباهًا فقط). السطر الثاني سجل DMARC: ‏p=reject تعني ارفض الرسائل الفاشلة، وrua عنوان تصل إليه تقارير مجمعة عمن يرسل باسم نطاقك. جرّب الأوامر على نطاقك أنت فقط واستبدل المثال بنطاقك؛ قراءة سجلات DNS العامة لأي نطاق أمر عادي، أما إرسال بريد منتحل فممنوع تمامًا.",
            "التصيد الحديث يستخدم ذكاءً اصطناعيًا لتقليد صوت مديرك أو وجهه في مكالمة فيديو وطلب تحويل عاجل. الدفاع ليس «اكتشاف التزييف بالعين» بل إجراء: كلمة سر عائلية أو مؤسسية متفق عليها مسبقًا لا تُقال إلا عند الطلبات الحساسة، وإغلاق المكالمة والاتصال بالشخص على رقمه المعروف من دفترك، وموافقة شخص ثانٍ على أي تحويل. أي طلب يمنعك من التحقق («لا تتصل بي، أنا في اجتماع») هو نفسه علامة الخطر.",
          ],
          en: [
            "Three DNS records protect your own mail domain from spoofing, in plain words: SPF lists the servers allowed to send as your domain, DKIM is a digital signature your server stamps on each message so receivers can verify the content was not altered, and DMARC tells receivers what to do when those checks fail (monitor with none, then quarantine, then reject) and sends you reports. None suffices alone; their strength is together, with the domain the user sees aligned to the domain that was checked.",
            "Read the output line by line: line one is the SPF record starting v=spf1; include:_spf.google.com means 'the Google servers listed in its record are also allowed'; -all at the end means 'reject every other sender' (the dash is a hard fail, while ~all only marks suspicion). Line two is DMARC: p=reject means reject failing mail, and rua is where aggregate reports about who sends as your domain arrive. Run the commands on your own domain only, replacing the example with it; reading public DNS records is ordinary, but sending spoofed mail is strictly forbidden.",
            "Modern phishing uses AI to clone your manager's voice or face on a video call and request an urgent transfer. The defence is not spotting the fake by eye but procedure: a family or company code word agreed in advance, used only for sensitive requests; hanging up and calling the person back on the number in your own contacts; and a second approver for any transfer. A request that forbids verification ('do not call me, I am in a meeting') is itself the red flag.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# على نطاقك أنت فقط — استبدل المثال بنطاقك\ndig +short TXT your-domain.example\ndig +short TXT _dmarc.your-domain.example",
          explanation: {
            ar: "الأمر الأول يطلب سجل TXT لنطاقك وفيه يظهر SPF، والثاني يطلب سجل DMARC في النطاق الفرعي _dmarc. ‏+short تعني مخرجات مختصرة بلا زخرفة.",
            en: "The first command asks for your domain's TXT record, where SPF lives; the second asks for the DMARC record under the _dmarc subdomain. +short means terse output with no decoration.",
          },
          expectedOutput:
            '"v=spf1 include:_spf.google.com -all"\n"v=DMARC1; p=reject; rua=mailto:dmarc@your-domain.example"',
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: DMARC يبدأ بالمراقبة لا بالرفض",
            en: "Warning: DMARC starts with monitoring, not rejection",
          },
          body: {
            ar: "ابدأ p=none أسابيع وراجع التقارير لتكتشف خدمات شرعية ترسل باسمك (نشرة بريدية، نظام فواتير) وتصلح إعدادها، ثم اصعد إلى quarantine ثم reject؛ القفز للرفض مباشرة قد يحجب بريدك الشرعي نفسه.",
            en: "Start at p=none for some weeks and read the reports to find legitimate services sending as you (a newsletter, an invoicing system) and fix their setup, then climb to quarantine and reject; jumping straight to reject can block your own legitimate mail.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على أخطاء إملائية لكشف التصيد",
          en: "Mistake: relying on spelling errors to spot phishing",
        },
        body: {
          ar: "الذكاء الاصطناعي ألغى هذه العلامة؛ الإجراء والتحقق هما الدفاع.",
          en: "AI erased that tell; procedure and verification are the defense.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التحقق بأرقام من الرسالة نفسها",
          en: "Mistake: verifying with numbers from the message itself",
        },
        body: {
          ar: "المحتال يزود رقم شريكه؛ قناة معروفة مسبقًا فقط.",
          en: "The fraudster supplies an accomplice's number; pre-known channels only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: لوم الموظف الناقر فيخفي الحادثة",
          en: "Mistake: blaming the clicking employee so they hide it",
        },
        body: {
          ar: "الإخفاء يحول احتواء دقائق لاختراق أسابيع؛ إبلاغ بلا لوم.",
          en: "Hiding turns minute containment into week-long breach; blame-free reporting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حلل رسالة مشبوهة حقيقية",
          en: "Exercise: analyze a real suspicious message",
        },
        prompt: {
          ar: "اختر رسالة مشبوهة وصلتك وحلل دون نقر: مرسل ونطاق ومحفز نفسي وطلب وإجراء تحقق بديل.",
          en: "Pick a suspicious message you received and analyze without clicking: sender, domain, psychological trigger, request, alternative verification.",
        },
        requirements: {
          ar: [
            "لا نقر ولا رد ولا تنزيل مرفق.",
            "إجراء تحقق بقناة ثانية موصوف.",
          ],
          en: [
            "No clicking, replying, or attachment downloads.",
            "Second-channel verification described.",
          ],
        },
        hint: {
          ar: "الاسم المعروض يزور بسهولة؛ العنوان الكامل والنطاق هما الحقيقة.",
          en: "Display names forge easily; full address and domain are truth.",
        },
        solution: {
          language: "bash",
          code: "cat > phish-analysis.txt <<'EOF'\nSender domain: bank-secure-login.example (not the bank)\nTrigger: fear + 2h urgency | Request: enter credentials via link\nAction: no click; opened official app myself; reported as phishing\nEOF\ncat phish-analysis.txt",
          explanation: {
            ar: "تحليل موثق بلا تفاعل خطر.",
            en: "Documented analysis with no dangerous interaction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة تحقق لعائلتك أو فريقك",
          en: "Exercise: verification policy for family or team",
        },
        prompt: {
          ar: "اكتب قواعد تحقق: كلمة سر طارئة، قنوات ثانية، حدود تحويل بموافقتين، وخطوات بعد نقرة مشبوهة.",
          en: "Write verification rules: emergency code word, second channels, dual-approval transfer limits, steps after a suspicious click.",
        },
        requirements: {
          ar: ["خمس قواعد واضحة قابلة للتطبيق.", "مشاركتها مع المعنيين فعلًا."],
          en: [
            "Five clear applicable rules.",
            "Actually shared with those concerned.",
          ],
        },
        hint: {
          ar: "القاعدة التي لا يعرفها الفريق لا تحميه.",
          en: "A rule the team does not know does not protect it.",
        },
        solution: {
          language: "python",
          code: 'rules = ["code word for emergency money requests",\n "verify payment changes by callback to known number",\n "never share MFA codes with anyone",\n "dual approval above agreed limit",\n "report suspicious clicks immediately, no blame"]\nfor r in rules: print("-",r)',
          explanation: {
            ar: "إجراء متفق مسبقًا يهزم إقناع اللحظة.",
            en: "Pre-agreed procedure defeats in-the-moment persuasion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهندسة الاجتماعية تستغل الاستعجال والسلطة والخوف والطمع.",
      "أي طلب حساس يُتحقق بقناة ثانية معروفة مسبقًا.",
      "لا رمز MFA ولا كلمة مرور تُشارك مع أي متصل أبدًا.",
      "Passkeys ومدير الكلمات ينقلان الدفاع من الانتباه للتشفير.",
      "الإبلاغ المبكر بلا لوم طبقة كشف حقيقية.",
    ],
    takeawaysEn: [
      "Social engineering exploits urgency, authority, fear, greed.",
      "Any sensitive request is verified via a pre-known second channel.",
      "No MFA code or password is ever shared with any caller.",
      "Passkeys and password managers move defense from attention to cryptography.",
      "Early blame-free reporting is a real detection layer.",
    ],
    glossary: [
      {
        term: "Phishing",
        definition: {
          ar: "تصيد: رسائل خادعة لسرقة بيانات أو مال.",
          en: "Deceptive messages stealing data or money.",
        },
      },
      {
        term: "Spear phishing",
        definition: {
          ar: "تصيد موجه مدروس لهدف محدد.",
          en: "Researched phishing for a specific target.",
        },
      },
      {
        term: "Vishing",
        definition: {
          ar: "تصيد صوتي بمكالمات منتحلة.",
          en: "Voice phishing via impersonating calls.",
        },
      },
      {
        term: "Pretexting",
        definition: {
          ar: "اختلاق قصة/صفة لاستدراج الضحية.",
          en: "Fabricating a story/role to lure the victim.",
        },
      },
      {
        term: "Second-channel verification",
        definition: {
          ar: "تحقق بقناة مستقلة معروفة مسبقًا.",
          en: "Verification via an independent pre-known channel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: تحقق قبل تصرف\nrequest = "urgent transfer, keep secret"\nchecks = ["stop", "verify via known channel", "dual approval"]\nprint(request, "->", checks)',
    quiz: [
      {
        questionAr:
          "بريد من «المدير التنفيذي» يطلب تحويلًا سريًا عاجلًا دون إخبار أحد. التصرف؟",
        questionEn:
          "Email from 'the CEO' requests an urgent secret transfer telling nobody. Action?",
        optionsAr: [
          "التحقق المباشر وموافقتان؛ الاستعجال والسرية علامتا احتيال",
          "التنفيذ فورًا احترامًا للسلطة",
          "الرد على البريد للسؤال فقط",
          "التحويل نصف المبلغ",
        ],
        optionsEn: [
          "Direct verification and dual approval; urgency and secrecy signal fraud",
          "Execute immediately respecting authority",
          "Reply to the email to ask only",
          "Transfer half the amount",
        ],
        answer: 0,
        explanationAr: "إجراء التحقق لا يستثني السلطة ولا الاستعجال.",
        explanationEn:
          "Verification procedure exempts neither authority nor urgency.",
      },
      {
        questionAr:
          "متصل يدعي أنه البنك ويطلب رمز MFA لإيقاف عملية مشبوهة. الحكم؟",
        questionEn:
          "A caller claiming to be the bank asks for your MFA code to stop a suspicious transaction. Verdict?",
        optionsAr: [
          "شاركه بسرعة لإنقاذ الحساب",
          "احتيال مؤكد؛ أغلق واتصل برقم البطاقة الرسمي",
          "اطلب اسمه ثم شارك",
          "شارك نصف الرمز",
        ],
        optionsEn: [
          "Share quickly to save the account",
          "Certain fraud; hang up and call the official card number",
          "Ask his name then share",
          "Share half the code",
        ],
        answer: 1,
        explanationAr: "البنك لا يطلب رمزك أبدًا.",
        explanationEn: "The bank never asks for your code.",
      },
      {
        questionAr: "نقرت رابطًا مشبوهًا وأدخلت كلمة مرور بريد العمل. أول خطوات؟",
        questionEn:
          "You clicked a suspicious link and entered your work email password. First steps?",
        optionsAr: [
          "الإخفاء خوفًا من اللوم",
          "الانتظار أسبوعًا للمراقبة",
          "تغيير الكلمة من جهاز سليم وإلغاء الجلسات وإبلاغ الأمن فورًا",
          "حذف الرسالة فقط",
        ],
        optionsEn: [
          "Hide it fearing blame",
          "Wait a week to observe",
          "Change password from clean device, revoke sessions, report to security immediately",
          "Just delete the message",
        ],
        answer: 2,
        explanationAr: "الدقائق تصنع الاحتواء؛ الإبلاغ المبكر حماية.",
        explanationEn: "Minutes make containment; early reporting protects.",
      },
      {
        questionAr:
          "رسالة تصيد بلا أي خطأ لغوي وشهادة HTTPS صحيحة لنطاق مشابه. الدفاع الأقوى؟",
        questionEn:
          "A phishing message with zero language errors and valid HTTPS for a lookalike domain. Strongest defense?",
        optionsAr: [
          "قراءة الرسالة مرتين",
          "البحث عن أخطاء إملائية",
          "الثقة بالقفل",
          "تحقق بقناة ثانية وPasskey مرتبط بالنطاق ومدير كلمات يرفض الملء",
        ],
        optionsEn: [
          "Reading twice",
          "Hunting spelling errors",
          "Trusting the lock",
          "Second-channel verification, domain-bound passkey, manager refusing autofill",
        ],
        answer: 3,
        explanationAr: "الإجراء والتشفير يهزمان الإتقان البصري.",
        explanationEn: "Procedure and cryptography defeat visual polish.",
      },
    ],
  },
];
