import type { CourseLesson } from "@/data/course-types";

export const cybersecurityUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "cia-triad-security-mindset",
    titleAr: "ثلاثية الأمن (CIA) والعقلية الأمنية: أصول ومخاطر ودفاع بطبقات",
    titleEn:
      "The CIA triad and security mindset: assets, risk, and defense in depth",
    summaryAr:
      "مدخل كورس مدخل إلى الأمن السيبراني ثالث كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux. الأمن ليس منتجًا تشتريه بل إدارة مخاطر: أصول لها قيمة، وتهديدات تستهدفها، وثغرات تفتح الطريق، وضوابط تخفض الاحتمال أو الأثر. ثلاثية الأمن (CIA — اختصار السرية والسلامة والتوافر، لا علاقة لها بأي وكالة) عدسة كل قرار أمني، والدفاع بطبقات وانعدام الثقة الافتراضي (Zero Trust) إطارا التفكير العملي.",
    summaryEn:
      "Entry to Introduction to Cybersecurity, third in the cybersecurity and networking domain after Networking Fundamentals and Linux. Security is not a product you buy but risk management: valuable assets, threats targeting them, vulnerabilities opening the path, and controls reducing likelihood or impact. The CIA triad—confidentiality, integrity, availability—is the lens for every security decision, with defense in depth and Zero Trust as practical thinking frames.",
    duration: "90 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "موضع الكورس: مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux؛ نفترض استخدامًا يوميًا وفضولًا دفاعيًا.",
      "أخلاقية صارمة: كل تطبيق في هذا الكورس على أجهزتك وحساباتك أو مختبر معزول تملكه، ولا استهداف لأي نظام لا تملكه إذنًا صريحًا به.",
      "لا أدوات هجومية هنا؛ نبني عقلية المدافع الذي يفهم المهاجم ليغلق الأبواب.",
    ],
    prerequisitesEn: [
      "Course placement: cybersecurity and networking domain after Networking Fundamentals and Linux; daily use and defensive curiosity assumed.",
      "Strict ethics: every application in this course is on your own devices and accounts or an isolated lab you own—never target any system without explicit authorization.",
      "No offensive tooling here; we build the defender's mindset that understands attackers to close doors.",
    ],
    objectivesAr: [
      "شرح السرية والسلامة والتوافر بأمثلة وحوادث حقيقية النمط.",
      "تفكيك أي حادث إلى أصل وتهديد وثغرة وضابط غائب.",
      "تقدير المخاطر باحتمال × أثر وترتيب الضوابط بالأولوية.",
      "تطبيق الدفاع بطبقات وأقل امتياز وانعدام الثقة على سيناريو مكتب صغير.",
      "التمييز بين ضوابط وقائية وكاشفة وتصحيحية وإدارية وتقنية.",
    ],
    objectivesEn: [
      "Explain confidentiality, integrity, and availability with realistic incident patterns.",
      "Decompose any incident into asset, threat, vulnerability, and missing control.",
      "Estimate risk as likelihood × impact and prioritize controls.",
      "Apply defense in depth, least privilege, and Zero Trust to a small-office scenario.",
      "Distinguish preventive, detective, corrective, administrative, and technical controls.",
    ],
    explanationAr: [
      "السرية (Confidentiality) أن لا يصل للمعلومة إلا المخول: كلمات مرور وبيانات عملاء وسجلات طبية. السلامة (Integrity) أن لا تُعدّل البيانات دون إذن أو كشف: رصيد حساب أو درجة طالب أو ملف إعداد. التوافر (Availability) أن يعمل النظام عند الحاجة: موقع متجر يوم التخفيضات أو نظام مستشفى. كل حادث يضرب واحدة أو أكثر: تسريب قاعدة بيانات يضرب السرية، وفدية تشفّر الملفات تضرب التوافر والسرية معًا بالابتزاز المزدوج، وتعديل أسعار يضرب السلامة.",
      "المخاطر ليست التهديد وحده: خطر = تهديد × ثغرة × قيمة أصل. مهاجم بلا ثغرة يطرق بابًا مغلقًا، وثغرة بلا تهديد مهتم مخاطرة كامنة، وأصل بلا قيمة لا يستحق ميزانية. لذلك تبدأ كل خطة أمنية بجرد الأصول: ما البيانات والأجهزة والحسابات والخدمات التي لو فقدناها أو تسربت تألمنا فعلًا؟ من لا يعرف أصوله لا يستطيع حمايتها، وهذه الجملة ستلاحقك في كل دروس الكورس.",
      "الدفاع بطبقات (Defense in Depth) اعتراف بأن أي ضابط واحد قد يفشل: كلمة مرور قوية ثم المصادقة متعددة العوامل (MFA: إثبات هويتك بشيئين مختلفين، ككلمة مرور ورمز من هاتفك) ثم صلاحيات محدودة ثم نسخ احتياطي ثم مراقبة. اختراق طبقة لا يعني سقوط القلعة. وانعدام الثقة (Zero Trust) يكملها: لا ثقة ضمنية لمجرد أن الطلب من داخل الشبكة؛ تحقق من الهوية والجهاز والسياق في كل وصول، وامنح أقل امتياز لازم للمهمة فقط ولأقصر وقت.",
      "الضوابط أنواع: وقائية تمنع (جدار ناري، MFA)، كاشفة تنبه (سجلات، تنبيهات)، تصحيحية تصلح (استعادة نسخة، عزل جهاز). وإدارية سياسات وتدريب، وتقنية أدوات وإعدادات، ومادية أقفال وكاميرات. الخطة الناضجة تمزجها: تقنية بلا تدريب يهزمها تصيد، وتدريب بلا تقنية يهزمه خطأ واحد. من اليوم فكّر كمدافع: ما الأصل؟ ما التهديد؟ أين الثغرة؟ أي طبقة تخفض الخطر بأقل كلفة؟",
    ],
    explanationEn: [
      "Confidentiality means only the authorized reach information: passwords, customer data, medical records. Integrity means data is not modified without permission or detection: an account balance, a student grade, a config file. Availability means the system works when needed: a store site on sale day or a hospital system. Every incident hits one or more: a database leak hits confidentiality, ransomware encrypting files hits availability and confidentiality via double extortion, tampered prices hit integrity.",
      "Risk is not threat alone: risk = threat × vulnerability × asset value. An attacker without a vulnerability knocks on a closed door, a vulnerability with no interested threat is latent risk, and a valueless asset deserves no budget. Every security plan therefore starts with asset inventory: which data, devices, accounts, and services would truly hurt if lost or leaked? Whoever does not know their assets cannot protect them—a sentence that will follow you through this course.",
      "Defense in depth admits any single control may fail: strong password, then MFA, then limited permissions, then backups, then monitoring. Breaching one layer does not topple the castle. Zero Trust completes it: no implicit trust merely because a request comes from inside the network; verify identity, device, and context on every access, granting least privilege for the task and shortest time.",
      "Controls come in kinds: preventive block (firewall, MFA), detective alert (logs, alerts), corrective repair (restore backup, isolate device). Administrative are policies and training, technical are tools and settings, physical are locks and cameras. A mature plan mixes them: technology without training falls to phishing, training without technology falls to one mistake. From today think like a defender: what asset, what threat, where is the vulnerability, which layer cuts risk cheapest?",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما الأمن السيبراني؟",
            "en": "From zero, no background 1: what is الأمن السيبراني?"
          },
          "paragraphs": {
            "ar": [
              "حماية الأجهزة والحسابات والبيانات من الاختراق، بفهم الهجمات والدفاعات بلغة بسيطة.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات الأمن السيبراني خطوة بخطوة",
            "en": "From zero 2: set up الأمن السيبراني tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت للبدء، وكل التمارين العملية في مختبرات آمنة مصرحة فقط، أبدًا على أجهزة الآخرين.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في الأمن السيبراني",
            "en": "From zero 3: your first practical success in الأمن السيبراني"
          },
          "paragraphs": {
            "ar": [
              "فعّل التحقق بخطوتين على بريدك الآن؛ هذه أول خطوة دفاعية حقيقية تنفّذها بنفسك.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: المفاهيم والتهديدات ثم كلمات المرور والمصادقة ثم أمن الشبكات والويب ومعالجة الحوادث ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "تفكيك حادث بأسئلة المدافع الأربعة",
          en: "Deconstructing an incident with the defender's four questions",
        },
        paragraphs: {
          ar: [
            "خذ حادثًا نمطيًا: موظف فتح مرفقًا خبيثًا فشُفّرت ملفات الشركة. الأصل: ملفات العمل وتوافرها. التهديد: عصابة فدية. الثغرات: لا MFA على البريد؟ صلاحيات واسعة للموظف؟ لا نسخ معزول؟ الضوابط الغائبة هي قائمة الإصلاح مرتبة: تدريب وفلترة مرفقات، أقل امتياز، نسخ 3-2-1 مختبر، كشف سلوكي على التشفير الجماعي.",
            "النموذج التالي يحسب درجة خطر بسيطة لترتيب الأولويات؛ الأرقام تقديرية لكنها تجبرك على تبرير كل قرار بدل حماية كل شيء بالتساوي وهو مستحيل.",
          ],
          en: [
            "Take a typical incident: an employee opened a malicious attachment and company files were encrypted. Asset: work files and their availability. Threat: a ransomware gang. Vulnerabilities: no email MFA? broad employee permissions? no isolated backup? The missing controls are the fix list in order: training and attachment filtering, least privilege, tested 3-2-1 backup, behavioral detection of mass encryption.",
            "The model below computes a simple risk score to order priorities; numbers are estimates, but they force justifying each decision instead of protecting everything equally, which is impossible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم خطر بسيط: احتمال (1-5) x أثر (1-5)\nassets = [\n    ("customer database", 3, 5),\n    ("office printer", 2, 1),\n    ("email accounts", 4, 4),\n    ("public website", 3, 3),\n]\nfor name, likelihood, impact in sorted(assets, key=lambda a: -(a[1]*a[2])):\n    print(f"{name:20s} risk={likelihood*impact:2d}")',
          explanation: {
            ar: "درجة خطر بسيطة ترتب أين تنفق أول دولار أمني.",
            en: "A simple risk score orders where the first security dollar goes.",
          },
          expectedOutput:
            `email accounts       risk=16
customer database    risk=15
public website       risk= 9
office printer       risk= 2`,
        },
        table: {
          title: {
            ar: "قرار: أي ضابط لأي خطر أولًا؟",
            en: "Decision: which control for which risk first?",
          },
          headers: {
            ar: ["الخطر", "الضابط الأول", "لماذا"],
            en: ["Risk", "First control", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سرقة كلمة مرور بريد",
                "MFA + كلمات فريدة",
                "يكسر إعادة الاستخدام والتصيد جزئيًا",
              ],
              cellsEn: [
                "Email password theft",
                "MFA + unique passwords",
                "Breaks reuse and partly phishing",
              ],
            },
            {
              cellsAr: [
                "فدية تشفر الملفات",
                "نسخ 3-2-1 مختبر",
                "التوافر يعود دون دفع",
              ],
              cellsEn: [
                "Ransomware encrypts files",
                "Tested 3-2-1 backup",
                "Availability returns without paying",
              ],
            },
            {
              cellsAr: [
                "موظف يرى كل البيانات",
                "أقل امتياز حسب الدور",
                "يحصر أثر أي اختراق",
              ],
              cellsEn: [
                "Employee sees all data",
                "Role-based least privilege",
                "Contains any breach's impact",
              ],
            },
            {
              cellsAr: [
                "جهاز قديم بلا تحديث",
                "تحديث تلقائي أو استبدال",
                "الثغرات المعروفة أرخص أبواب المهاجم",
              ],
              cellsEn: [
                "Old unpatched device",
                "Auto-update or replace",
                "Known flaws are the attacker's cheapest door",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأمن إدارة مخاطر لا وعد بالصفر",
            en: "Note: security is risk management, not a promise of zero",
          },
          body: {
            ar: "لا نظام آمن 100%؛ الهدف خفض الاحتمال والأثر لمستوى تقبله بوعي وموثق، لا إنكار الخطر.",
            en: "No system is 100% secure; the goal is reducing likelihood and impact to a consciously accepted, documented level—not denying risk.",
          },
        },
      },
      {
        title: {
          ar: "طبقات مكتب صغير من الباب إلى البيانات",
          en: "Small-office layers from door to data",
        },
        paragraphs: {
          ar: [
            "مكتب من عشرة موظفين: قفل وباب (مادية)، Wi-Fi بكلمة قوية وشبكة ضيوف منفصلة، جدار راوتر محدّث، حسابات فردية بـMFA، صلاحيات مجلدات حسب الدور، تحديثات تلقائية، مضاد فيروسات/EDR، نسخ سحابي ومحلي معزول، تدريب تصيد ربع سنوي، وسجل من دخل ماذا. كل طبقة رخيصة وحدها؛ مجتمعة تجعل الاختراق مكلفًا وبطيئًا ومكشوفًا.",
            "لاحظ أن أغلب الطبقات إعدادات وانضباط لا منتجات غالية. الأمن الجيد للمبتدئ والشركة الصغيرة 80% أساسيات منفذة بثبات: تحديث، MFA، أقل امتياز، نسخ مختبر، تدريب.",
          ],
          en: [
            "A ten-person office: lock and door (physical), Wi-Fi with a strong passphrase and separate guest network, updated router firewall, individual accounts with MFA, folder permissions by role, automatic updates, antivirus/EDR, cloud plus isolated local backup, quarterly phishing training, and a log of who accessed what. Each layer is cheap alone; together they make intrusion costly, slow, and visible.",
            "Notice most layers are settings and discipline, not expensive products. Good security for beginners and small companies is 80% basics done consistently: updates, MFA, least privilege, tested backups, training.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# نظرة مدافع أولى لآلتك الخاصة (قراءة فقط)\nwhoami && hostname\n# أي خدمات تستمع على شبكة؟ أقل = سطح أصغر\nss -tuln 2>/dev/null | head -20 || netstat -an | head -20",
          explanation: {
            ar: "سطح الهجوم يبدأ من المنافذ المستمعة على جهازك أنت.",
            en: "Attack surface starts with listening ports on your own machine.",
          },
          expectedOutput: "LISTEN 0 4096 127.0.0.1:631",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بجرد الأصول لا بشراء أداة",
            en: "Tip: start with asset inventory, not buying a tool",
          },
          body: {
            ar: "قائمة أجهزة وحسابات وبيانات ومالك كل منها أهم من أي منتج؛ الأداة بلا جرد تحمي ما تعرفه وتترك المنسي مكشوفًا.",
            en: "A list of devices, accounts, data, and each owner beats any product; a tool without inventory protects what it knows and leaves the forgotten exposed.",
          },
        },
      },
      {
        title: {
          ar: "انعدام الثقة وأقل امتياز في الحياة اليومية",
          en: "Zero Trust and least privilege in daily life",
        },
        paragraphs: {
          ar: [
            "أقل امتياز يعني أن حسابك اليومي ليس مديرًا، وأن تطبيق المصباح لا يحتاج جهات اتصالك، وأن موظف المبيعات لا يرى رواتب الشركة. كل امتياز زائد هدية للمهاجم إذا اخترق الحساب: يتحرك بصلاحياتك أنت. راجع صلاحيات التطبيقات والحسابات المشتركة دوريًا واحذف ما لا تستخدمه.",
            "انعدام الثقة يضيف التحقق المستمر: حتى داخل الشبكة، كل وصول لبيانات حساسة يتحقق من هوية قوية وجهاز سليم وسياق منطقي (وقت ومكان وسلوك). ليس بارانويا بل اعتراف بأن الاختراق قد حدث أصلًا ونريد حصره.",
          ],
          en: [
            "Least privilege means your daily account is not admin, a flashlight app does not need your contacts, and sales staff do not see company salaries. Every excess privilege is a gift to an attacker who compromises the account: they move with your permissions. Review app permissions and shared accounts periodically and remove what you do not use.",
            "Zero Trust adds continuous verification: even inside the network, every access to sensitive data checks strong identity, healthy device, and sane context (time, place, behavior). Not paranoia—an admission that breach may already have happened and we want to contain it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم تدقيق أقل امتياز لقائمة حساباتك الخاصة\naccounts = [\n    {"name": "daily-user", "admin": False, "mfa": True},\n    {"name": "old-shared", "admin": True, "mfa": False},\n]\nfor a in accounts:\n    flags = []\n    if a["admin"]: flags.append("admin: justify or remove")\n    if not a["mfa"]: flags.append("no MFA: enable now")\n    print(a["name"], "->", "; ".join(flags) or "ok")',
          explanation: {
            ar: "تدقيق بسيط يكشف الحسابات الخطرة في قائمتك.",
            en: "A simple audit surfaces dangerous accounts in your list.",
          },
          expectedOutput:
            `daily-user -> ok
old-shared -> admin: justify or remove; no MFA: enable now`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حساب مدير واحد مشترك كارثة صامتة",
            en: "Warning: one shared admin account is a silent disaster",
          },
          body: {
            ar: "لا مساءلة ولا إلغاء عند مغادرة موظف وكلمة واحدة تسربت تفتح كل شيء؛ حسابات فردية بأقل امتياز دائمًا.",
            en: "No accountability, no revocation when staff leave, and one leaked password opens everything; individual least-privilege accounts always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء أداة قبل فهم الأصول",
          en: "Mistake: buying a tool before understanding assets",
        },
        body: {
          ar: "جدار ناري غالٍ أمام قاعدة بيانات مكشوفة بكلمة مرور ضعيفة ترتيب معكوس؛ الجرد والمخاطر أولًا.",
          en: "An expensive firewall in front of a database exposed with a weak password is backwards; inventory and risk first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: «نحن صغار لا يهتم بنا أحد»",
          en: "Mistake: 'we are small, nobody cares'",
        },
        body: {
          ar: "الهجمات آلية تمسح الإنترنت كله؛ الصغير هدف لأنه أضعف دفاعًا لا لأنه مهم.",
          en: "Attacks are automated scanning the whole internet; small targets are hit because defenses are weaker, not because they matter.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أمن بالغموض وحده",
          en: "Mistake: security by obscurity alone",
        },
        body: {
          ar: "إخفاء منفذ أو رابط لا يغني عن مصادقة وتشفير؛ الغموض طبقة إضافية لا أساس.",
          en: "Hiding a port or link never replaces authentication and encryption; obscurity is an extra layer, not a foundation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد أصولك الشخصية",
          en: "Exercise: inventory your personal assets",
        },
        prompt: {
          ar: "اكتب أصولك الرقمية: حسابات بريد وبنوك وتواصل وأجهزة وملفات مهمة، وقدّر احتمال وأثر اختراق كل منها، ورتبها.",
          en: "List your digital assets: email, banking, social accounts, devices, important files; estimate breach likelihood and impact for each and rank them.",
        },
        requirements: {
          ar: ["10 أصول على الأقل بدرجة خطر.", "ضابط واحد مقترح لأعلى ثلاثة."],
          en: [
            "At least 10 assets with risk scores.",
            "One proposed control for the top three.",
          ],
        },
        hint: {
          ar: "البريد الرئيسي غالبًا مفتاح استعادة كل شيء؛ قيّمه عاليًا.",
          en: "Primary email is usually the recovery key to everything; rate it high.",
        },
        solution: {
          language: "python",
          code: 'assets = [("primary email",4,5),("bank app",2,5),("photos",3,3),("social",4,2)]\nfor n,l,i in sorted(assets, key=lambda a:-(a[1]*a[2])):\n    print(n, l*i)\n# Top fixes: MFA + unique password on email first',
          explanation: {
            ar: "الترتيب يجعل أول إصلاح واضحًا: حماية مفتاح الاستعادة.",
            en: "Ranking makes the first fix obvious: protect the recovery key.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فكك حادثًا من الأخبار",
          en: "Exercise: deconstruct a news incident",
        },
        prompt: {
          ar: "اختر حادث اختراق منشورًا وفككه: أصل وتهديد وثغرة وضابط غائب وطبقة كانت ستخفض الأثر.",
          en: "Pick a published breach and deconstruct it: asset, threat, vulnerability, missing control, and a layer that would have cut impact.",
        },
        requirements: {
          ar: [
            "استخدم مصادر علنية فقط دون تفاصيل هجومية.",
            "ثلاثة ضوابط مرتبة بالأثر والكلفة.",
          ],
          en: [
            "Public sources only, no offensive detail.",
            "Three controls ordered by impact and cost.",
          ],
        },
        hint: {
          ar: "تقارير CISA وNIST تلخص الدروس دفاعيًا.",
          en: "CISA and NIST reports summarize lessons defensively.",
        },
        solution: {
          language: "bash",
          code: "cat > incident-review.txt <<'EOF'\nAsset: customer records (confidentiality)\nThreat: credential stuffing with reused passwords\nVulnerability: no MFA, no rate limiting\nMissing layers: MFA, breached-password screening, alerting\nCheapest high-impact fix: enforce MFA\nEOF\ncat incident-review.txt",
          explanation: {
            ar: "تفكيك مكتوب يحول الخبر إلى خطة إصلاح.",
            en: "A written deconstruction turns news into a fix plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CIA عدسة كل قرار: سرية وسلامة وتوافر.",
      "الخطر = تهديد × ثغرة × قيمة أصل؛ ابدأ بجرد الأصول.",
      "الدفاع بطبقات: فشل طبقة لا يعني سقوط الكل.",
      "أقل امتياز وانعدام ثقة يحصران أثر أي اختراق.",
      "80% من الأمن أساسيات ثابتة: تحديث وMFA ونسخ وتدريب.",
    ],
    takeawaysEn: [
      "CIA is every decision's lens: confidentiality, integrity, availability.",
      "Risk = threat × vulnerability × asset value; start with inventory.",
      "Defense in depth: one layer failing is not total collapse.",
      "Least privilege and Zero Trust contain any breach.",
      "80% of security is steady basics: updates, MFA, backups, training.",
    ],
    glossary: [
      {
        term: "CIA triad",
        definition: {
          ar: "السرية والسلامة والتوافر.",
          en: "Confidentiality, integrity, availability.",
        },
      },
      {
        term: "Asset",
        definition: {
          ar: "أصل: بيانات أو جهاز أو حساب له قيمة.",
          en: "Data, device, or account with value.",
        },
      },
      {
        term: "Vulnerability",
        definition: {
          ar: "ثغرة: ضعف قابل للاستغلال.",
          en: "An exploitable weakness.",
        },
      },
      {
        term: "Defense in depth",
        definition: {
          ar: "دفاع بطبقات متعددة متكاملة.",
          en: "Multiple complementary protective layers.",
        },
      },
      {
        term: "Zero Trust",
        definition: {
          ar: "تحقق مستمر بلا ثقة ضمنية بالشبكة.",
          en: "Continuous verification, no implicit network trust.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: ترتيب خطر\nassets = [("email",4,5),("database",3,5),("website",3,3),("printer",2,1)]\nfor name,l,i in sorted(assets, key=lambda a:-(a[1]*a[2])):\n    print(f"{name:10s} risk={l*i}")',
    quiz: [
      {
        questionAr:
          "شركة شُفّرت ملفاتها بفدية وتوقفت أعمالها. أي عنصر CIA ضُرب أولًا؟",
        questionEn:
          "A company's files were ransomware-encrypted and work stopped. Which CIA element was hit first?",
        optionsAr: [
          "التوافر، وربما السرية بالابتزاز",
          "السرية فقط",
          "السلامة فقط",
          "لا شيء، هذا عطل عادي",
        ],
        optionsEn: [
          "Availability, and possibly confidentiality via extortion",
          "Confidentiality only",
          "Integrity only",
          "Nothing, a normal outage",
        ],
        answer: 0,
        explanationAr:
          "التشفير يمنع الوصول للملفات فالتوافر أولًا، وتهديد النشر يضرب السرية.",
        explanationEn:
          "Encryption blocks access so availability first; leak threats hit confidentiality.",
      },
      {
        questionAr:
          "مكتب صغير بلا MFA وحساب مدير مشترك ونسخ على نفس الجهاز. أرخص إصلاح أعلى أثر؟",
        questionEn:
          "A small office has no MFA, a shared admin account, and backups on the same device. Cheapest highest-impact fix?",
        optionsAr: [
          "شراء جدار ناري مؤسسي",
          "حسابات فردية بـMFA ونسخ معزول مختبر",
          "تغيير اسم الشبكة",
          "إطفاء الإنترنت ليلًا",
        ],
        optionsEn: [
          "Buy an enterprise firewall",
          "Individual MFA accounts and isolated tested backup",
          "Rename the network",
          "Turn off internet at night",
        ],
        answer: 1,
        explanationAr: "الأساسيات تعالج الثغرات الفعلية بأقل كلفة.",
        explanationEn: "Basics address the actual vulnerabilities cheapest.",
      },
      {
        questionAr:
          "موظف مبيعات يصل لرواتب الشركة لأن الصلاحيات واسعة. المبدأ المنتهك؟",
        questionEn:
          "Sales staff can access company salaries because permissions are broad. Which principle is violated?",
        optionsAr: ["التوافر", "التشفير", "أقل امتياز", "النسخ الاحتياطي"],
        optionsEn: ["Availability", "Encryption", "Least privilege", "Backup"],
        answer: 2,
        explanationAr: "الوصول يجب أن يقتصر على ما تتطلبه المهمة.",
        explanationEn: "Access must be limited to what the task requires.",
      },
      {
        questionAr:
          "طلب من داخل شبكة الشركة لبيانات حساسة دون تحقق هوية قوي. موقف Zero Trust؟",
        questionEn:
          "A request from inside the company network reaches sensitive data without strong identity checks. Zero Trust stance?",
        optionsAr: [
          "داخل الشبكة يعني آمنًا دائمًا",
          "يكفي معرفة IP",
          "التحقق يبطئ العمل فنتجاوزه",
          "ارفض الثقة الضمنية وتحقق من الهوية والجهاز والسياق",
        ],
        optionsEn: [
          "Inside the network always means safe",
          "Knowing the IP suffices",
          "Verification slows work, skip it",
          "Reject implicit trust; verify identity, device, context",
        ],
        answer: 3,
        explanationAr: "انعدام الثقة يتحقق في كل وصول بغض النظر عن الموقع.",
        explanationEn:
          "Zero Trust verifies every access regardless of location.",
      },
    ],
  },
  {
    slug: "threat-actors-attack-surface",
    titleAr: "المهاجمون وسطح الهجوم: من يهاجم ولماذا وكيف يفكر المدافع",
    titleEn:
      "Threat actors and attack surface: who attacks, why, and how defenders think",
    summaryAr:
      "ليس كل مهاجم عبقريًا في قبو: عصابات فدية منظمة، ومحتالون يستهدفون البشر، ودول ترعى تجسسًا، وموظفون ساخطون، وبوتات آلية تمسح الإنترنت بحثًا عن باب مفتوح. فهم دوافع كل فاعل وقدراته يحدد دفاعك، ورسم سطح الهجوم — كل نقطة دخول مكشوفة — يحول الخوف الغامض إلى قائمة إغلاق عملية.",
    summaryEn:
      "Not every attacker is a genius in a basement: organized ransomware gangs, fraudsters targeting humans, state-sponsored espionage, disgruntled insiders, and automated bots scanning the internet for an open door. Understanding each actor's motives and capabilities shapes your defense, and mapping the attack surface—every exposed entry point—turns vague fear into a practical closing list.",
    duration: "90 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "الدرس السابق: CIA والمخاطر والدفاع بطبقات.",
      "منظور دفاعي فقط: نفهم أساليب المهاجم لنكشفها ونمنعها لا لتنفيذها.",
      "إطار MITRE ATT&CK مرجعنا لوصف تكتيكات المهاجمين دفاعيًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: CIA, risk, and defense in depth.",
      "Defensive lens only: we understand attacker methods to detect and prevent them, not perform them.",
      "MITRE ATT&CK is our reference for describing attacker tactics defensively.",
    ],
    objectivesAr: [
      "تصنيف فاعلي التهديد بدوافعهم وقدراتهم وأهدافهم النمطية.",
      "رسم سطح هجوم شخصي ومؤسسي: حسابات وأجهزة وخدمات وبشر.",
      "شرح سلسلة الهجوم من الاستطلاع إلى الأثر بنقاط كسر دفاعية.",
      "استخدام MITRE ATT&CK لربط سلوك مشبوه بضوابط كشف ومنع.",
      "التمييز بين هجوم موجه واسع النطاق وآلي انتهازي.",
    ],
    objectivesEn: [
      "Classify threat actors by motives, capabilities, and typical targets.",
      "Map personal and organizational attack surface: accounts, devices, services, people.",
      "Explain the attack chain from reconnaissance to impact with defensive break points.",
      "Use MITRE ATT&CK to map suspicious behavior to detection and prevention controls.",
      "Distinguish targeted, broad, and automated opportunistic attacks.",
    ],
    explanationAr: [
      "فاعلو التهديد: مجرمون ماليون (فدية واحتيال وسرقة بيانات للبيع) هم الأغلب ضد الأفراد والشركات الصغيرة؛ عصابات منظمة بأدوات جاهزة وخدمات «فدية كخدمة». محتالو الهندسة الاجتماعية يستهدفون البشر لا الأجهزة. دول وحلفاؤها للتجسس والتخريب ضد أهداف استراتيجية بقدرات عالية وصبر طويل. داخليون (موظف ساخط أو مهمل) بصلاحيات شرعية أصلًا. وهاكتيفيست بدوافع أيديولوجية. دفاعك يتناسب مع من يهاجمك فعلًا: شركة صغيرة تخشى الفدية والاحتيال أكثر من دولة عظمى.",
      "سطح الهجوم كل ما يمكن الوصول إليه: منافذ وخدمات مكشوفة، حسابات وبريد، أجهزة وIoT، تطبيقات ومكتبات، موظفون وموردون، ومعلومات منشورة عنك. كل عنصر منسي — خادم اختبار قديم، حساب موظف غادر، كاميرا بكلمة افتراضية — باب لا تراقبه. تقليص السطح أول دفاع: أغلق ما لا تحتاجه، حدّث ما تحتاجه، وراقب الباقي.",
      "سلسلة الهجوم النمطية: استطلاع (جمع معلومات)، دخول أولي (تصيد أو ثغرة أو كلمة مسربة)، ثبات واستمرارية، تصعيد صلاحيات، حركة جانبية بين الأجهزة، جمع بيانات، ثم أثر (تشفير أو تسريب أو احتيال). قيمة النموذج دفاعية: كل مرحلة فرصة كسر؛ MFA يكسر الدخول بكلمة مسربة، وأقل امتياز يكسر التصعيد، والتجزئة تكسر الحركة الجانبية، والنسخ المعزول يكسر أثر الفدية. لا تحتاج منع كل شيء؛ اكسر السلسلة في أكثر من نقطة.",
      "MITRE ATT&CK قاعدة معرفة علنية توثق تكتيكات وتقنيات المهاجمين الحقيقيين بلغة موحدة: «دخول أولي عبر تصيد»، «استمرارية عبر مهمة مجدولة». المدافع يستخدمها لبناء كشوفات: هل نرصد إنشاء حسابات جديدة؟ تسجيلات دخول غريبة؟ تشفيرًا جماعيًا؟ ولقياس التغطية بدل شراء أدوات عشوائيًا. في هذا الكورس نستعير لغتها دفاعيًا فقط.",
    ],
    explanationEn: [
      "Threat actors: financial criminals (ransomware, fraud, data theft for sale) dominate against individuals and small firms; organized gangs with ready tooling and ransomware-as-a-service. Social-engineering fraudsters target humans, not devices. States and proxies pursue espionage and sabotage against strategic targets with high capability and patience. Insiders (disgruntled or careless staff) already hold legitimate access. Hacktivists act on ideology. Your defense fits who actually attacks you: a small company fears ransomware and fraud more than a superpower.",
      "Attack surface is everything reachable: exposed ports and services, accounts and email, devices and IoT, apps and libraries, staff and suppliers, and information published about you. Every forgotten item—an old test server, a departed employee's account, a camera with default password—is an unmonitored door. Shrinking surface is the first defense: close what you do not need, patch what you need, monitor the rest.",
      "The typical attack chain: reconnaissance, initial access (phishing, vulnerability, leaked password), persistence, privilege escalation, lateral movement between machines, data collection, then impact (encryption, leak, fraud). The model's value is defensive: each stage is a break opportunity; MFA breaks leaked-password entry, least privilege breaks escalation, segmentation breaks lateral movement, isolated backup breaks ransomware impact. You need not stop everything; break the chain at multiple points.",
      "MITRE ATT&CK is a public knowledge base documenting real attacker tactics and techniques in unified language: 'initial access via phishing', 'persistence via scheduled task'. Defenders use it to build detections: do we see new account creation, strange logins, mass encryption? And to measure coverage instead of buying tools randomly. In this course we borrow its language defensively only.",
    ],
    sections: [
      {
        title: {
          ar: "رسم سطح هجومك في ساعة",
          en: "Mapping your attack surface in an hour",
        },
        paragraphs: {
          ar: [
            "ابدأ بما تملكه: قائمة حسابات (مدير كلمات مرور يكشفها)، أجهزة متصلة بالراوتر، خدمات تستمع على جهازك، تطبيقات بصلاحيات واسعة، ومعلومات عامة عنك في التواصل. كل عنصر اسأل: هل أحتاجه؟ هل هو محدّث؟ هل عليه MFA؟ من يراقبه؟",
            "الأوامر التالية قراءة فقط على جهازك: من يستمع، وما عنوانك، وما الأجهزة المرئية محليًا بطرق مشروعة على شبكتك أنت.",
          ],
          en: [
            "Start with what you own: account list (a password manager reveals it), devices on your router, services listening on your machine, apps with broad permissions, and public information about you on social media. For each ask: do I need it, is it updated, does it have MFA, who monitors it?",
            "The commands below are read-only on your machine: who listens, your address, and locally visible devices by legitimate means on your own network.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سطحك الخاص، قراءة فقط\nss -tuln 2>/dev/null | head -15\nip -brief address 2>/dev/null || ifconfig | head -20\n# حسابات على آلة Linux هذه بصدفات دخول:\ngrep -E '/(bash|sh)$' /etc/passwd",
          explanation: {
            ar: "منافذ مستمعة وحسابات دخول: بداية خريطة السطح.",
            en: "Listening ports and login accounts: the surface map's start.",
          },
          expectedOutput: "LISTEN 0 4096 127.0.0.1:631",
        },
        table: {
          title: {
            ar: "قرار: من يهاجمك فعلًا وما دفاعه؟",
            en: "Decision: who actually attacks you and what defends?",
          },
          headers: {
            ar: ["الفاعل", "الدافع", "الدفاع الأول"],
            en: ["Actor", "Motive", "First defense"],
          },
          rows: [
            {
              cellsAr: ["عصابة فدية", "مال سريع", "نسخ معزول + MFA + تحديث"],
              cellsEn: [
                "Ransomware gang",
                "Fast money",
                "Isolated backup + MFA + patching",
              ],
            },
            {
              cellsAr: [
                "محتال تصيد",
                "سرقة حسابات وتحويلات",
                "تحقق بقناة ثانية وتدريب",
              ],
              cellsEn: [
                "Phishing fraudster",
                "Account theft and transfers",
                "Second-channel verification and training",
              ],
            },
            {
              cellsAr: [
                "بوت آلي",
                "باب مفتوح أيًا كان",
                "إغلاق المكشوف وكلمات فريدة",
              ],
              cellsEn: [
                "Automated bot",
                "Any open door",
                "Close exposure, unique passwords",
              ],
            },
            {
              cellsAr: [
                "داخلي مهمل/ساخط",
                "صلاحيات شرعية",
                "أقل امتياز وسجلات وإلغاء فوري",
              ],
              cellsEn: [
                "Careless/disgruntled insider",
                "Legitimate access",
                "Least privilege, logs, instant revocation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: امسح ما تملكه فقط",
            en: "Warning: scan only what you own",
          },
          body: {
            ar: "فحص شبكات وأجهزة لا تملكها دون إذن صريح قد يكون غير قانوني حتى بنية حسنة؛ مختبرك وأجهزتك فقط.",
            en: "Probing networks and devices you do not own without explicit permission can be illegal even with good intent; your lab and devices only.",
          },
        },
      },
      {
        title: {
          ar: "كسر السلسلة في كل مرحلة",
          en: "Breaking the chain at every stage",
        },
        paragraphs: {
          ar: [
            "جدول ذهني: استطلاع يقابله تقليل معلومات منشورة؛ تصيد تقابله فلترة وتدريب وتحقق؛ كلمة مسربة يقابلها MFA وكلمات فريدة؛ تصعيد يقابله أقل امتياز وتحديث؛ حركة جانبية تقابلها تجزئة؛ تشفير يقابله نسخ معزول وكشف سلوكي. لاحظ أن أغلب الكسور رخيصة ومبكرة.",
            "المدافع الناضج لا يراهن على منع الدخول الأولي 100% بل يفترض حدوثه ويصمم الحصر والكشف والاستعادة. هذا افتراض الاختراق (Assume Breach) وهو واقعية لا تشاؤم.",
          ],
          en: [
            "Mental table: reconnaissance meets reduced public information; phishing meets filtering, training, verification; leaked password meets MFA and unique passwords; escalation meets least privilege and patching; lateral movement meets segmentation; encryption meets isolated backup and behavioral detection. Notice most breaks are cheap and early.",
            "The mature defender does not bet on 100% preventing initial access but assumes it happens and designs containment, detection, and recovery. This assume-breach stance is realism, not pessimism.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'chain = [\n    ("recon", "limit public info"),\n    ("phishing entry", "filtering + training + MFA"),\n    ("privilege escalation", "least privilege + patching"),\n    ("lateral movement", "segmentation"),\n    ("ransomware impact", "isolated tested backup"),\n]\nfor stage, breaker in chain:\n    print(f"{stage:22s} -> break with: {breaker}")',
          explanation: {
            ar: "كل مرحلة هجوم لها كاسر دفاعي معروف.",
            en: "Every attack stage has a known defensive breaker.",
          },
          expectedOutput:
            `recon                  -> break with: limit public info
phishing entry         -> break with: filtering + training + MFA
privilege escalation   -> break with: least privilege + patching
lateral movement       -> break with: segmentation
ransomware impact      -> break with: isolated tested backup`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افترض الاختراق وصمم الحصر",
            en: "Tip: assume breach and design containment",
          },
          body: {
            ar: "اسأل دائمًا: لو اخترق هذا الحساب/الجهاز، ما أقصى ما يصل إليه؟ قلّص الإجابة بالصلاحيات والتجزئة.",
            en: "Always ask: if this account/device is breached, what is the most it can reach? Shrink the answer with permissions and segmentation.",
          },
        },
      },
      {
        title: {
          ar: "الآلي الانتهازي: بوتات لا تنام",
          en: "Automated opportunism: bots never sleep",
        },
        paragraphs: {
          ar: [
            "أغلب الهجمات على الصغار آلية: بوتات تمسح الإنترنت بحثًا عن منافذ مفتوحة وكلمات افتراضية وبرمجيات قديمة بثغرات معروفة، وحشو بيانات اعتماد يجرب كلمات مسربة على آلاف المواقع. لا أحد يستهدفك شخصيًا؛ أنت رقم في مسح. الدفاع إذن أساسيات تخرجك من قائمة السهل: تحديث وMFA وكلمات فريدة وإغلاق المكشوف.",
            "في المقابل الهجوم الموجه يدرس هدفه: موظفين وموردين وإجراءات دفع. دفاعه تحقق بشري من الطلبات الحساسة وقنوات ثانية للتأكيد، وهو درس التصيد لاحقًا.",
          ],
          en: [
            "Most attacks on small targets are automated: bots scan the internet for open ports, default passwords, and old software with known flaws; credential stuffing tries leaked passwords across thousands of sites. Nobody targets you personally; you are a number in a scan. Defense is basics removing you from the easy list: updates, MFA, unique passwords, closing exposure.",
            "A targeted attack instead studies its victim: staff, suppliers, payment procedures. Its defense is human verification of sensitive requests via second channels—the phishing lesson later.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# كم دخولك الخاص مكشوف؟ دخولات فاشلة حديثة (آلتك)\n# Linux:\nlastb 2>/dev/null | head -5 || echo "check your OS security log"\n# دخولات ناجحة:\nlast -5 2>/dev/null | head -5',
          explanation: {
            ar: "سجلات الدخول على جهازك تخبرك إن كنت تُطرق.",
            en: "Login logs on your machine tell you if you are being knocked on.",
          },
          expectedOutput: "btmp begins ...",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: «لا أحد يهتم بي» أخطر وهم",
            en: "Note: 'nobody cares about me' is the most dangerous illusion",
          },
          body: {
            ar: "البوت لا يهتم ولا يحتاج أن يهتم؛ يكفي أن يكون بابك مفتوحًا لحظة مروره.",
            en: "The bot does not care and need not; it suffices that your door is open when it passes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاستعداد للدولة العظمى ونسيان الفدية",
          en: "Mistake: preparing for a superpower, forgetting ransomware",
        },
        body: {
          ar: "نمذجة تهديد واقعية توجه الميزانية لما يضرب أمثالك فعلًا.",
          en: "Realistic threat modeling directs budget to what actually hits people like you.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سطح هجوم لا يُرسم",
          en: "Mistake: an unmapped attack surface",
        },
        body: {
          ar: "الحساب المنسي والخادم القديم أخطر من المحمي المراقب.",
          en: "The forgotten account and old server are more dangerous than the protected, monitored ones.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تجربة أدوات هجوم على أنظمة الغير",
          en: "Mistake: trying offensive tools on others' systems",
        },
        body: {
          ar: "فضول بلا إذن قد يتحول لمسؤولية قانونية؛ المختبر المعزول وحده ميدان التجربة.",
          en: "Curiosity without permission can become legal liability; the isolated lab is the only practice field.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة سطح هجوم شخصية",
          en: "Exercise: personal attack-surface map",
        },
        prompt: {
          ar: "ارسم سطحك: حسابات وأجهزة وخدمات ومعلومات منشورة، وعلّم كل عنصر: يحتاج إغلاقًا أو تحديثًا أو MFA أو مراقبة.",
          en: "Map your surface: accounts, devices, services, published information; tag each: needs closing, updating, MFA, or monitoring.",
        },
        requirements: {
          ar: ["20 عنصرًا على الأقل.", "خمسة إجراءات إغلاق/تقليص منفذة فعلًا."],
          en: [
            "At least 20 items.",
            "Five closing/reduction actions actually done.",
          ],
        },
        hint: {
          ar: "ابدأ بمدير كلمات المرور وقائمة أجهزة الراوتر.",
          en: "Start with your password manager and router device list.",
        },
        solution: {
          language: "bash",
          code: "cat > surface.txt <<'EOF'\nAccounts: email(MFA ok), bank(MFA ok), old forum(no MFA -> close)\nDevices: laptop(updated), old tablet(no updates -> retire)\nServices: none public; router admin LAN-only\nPublic info: employer + city visible -> reduce detail\nEOF\ncat surface.txt",
          explanation: {
            ar: "خريطة مكتوبة بإجراءات، لا انطباع غامض.",
            en: "A written map with actions, not a vague impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كسر سلسلة سيناريو",
          en: "Exercise: break a scenario chain",
        },
        prompt: {
          ar: "سيناريو: كلمة مرور موظف مسربة من موقع آخر، دخول لبريده، طلب تحويل مزور للمحاسب. حدد كاسرًا دفاعيًا في كل مرحلة.",
          en: "Scenario: an employee's password leaked from another site, mailbox entered, fake transfer request to accounting. Name a defensive breaker at each stage.",
        },
        requirements: {
          ar: [
            "أربعة كسور على الأقل مرتبة بالمرحلة.",
            "أرخص كسر وأعلاه أثرًا مبرر.",
          ],
          en: [
            "At least four breakers ordered by stage.",
            "Cheapest highest-impact breaker justified.",
          ],
        },
        hint: {
          ar: "MFA يكسر الدخول؛ التحقق الصوتي يكسر التحويل.",
          en: "MFA breaks entry; voice verification breaks the transfer.",
        },
        solution: {
          language: "python",
          code: 'breakers = {\n "leaked password": "unique passwords + breached-password screening",\n "mailbox entry": "MFA",\n "fake transfer": "callback verification on known number",\n "impact": "dual approval for payments",\n}\nfor k,v in breakers.items(): print(k,"->",v)',
          explanation: {
            ar: "كل مرحلة فرصة إيقاف مستقلة.",
            en: "Each stage is an independent stopping chance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدفاع يتناسب مع فاعل التهديد الواقعي لا الخيالي.",
      "سطح الهجوم المنسي أخطر من المكشوف المراقب.",
      "سلسلة الهجوم تُكسر في مراحل كثيرة رخيصة مبكرة.",
      "افترض الاختراق وصمم الحصر والكشف والاستعادة.",
      "MITRE ATT&CK لغة المدافع لوصف سلوك المهاجم وبناء الكشف.",
    ],
    takeawaysEn: [
      "Defense fits the realistic threat actor, not the imaginary one.",
      "Forgotten surface is more dangerous than monitored exposure.",
      "The attack chain breaks at many cheap early stages.",
      "Assume breach; design containment, detection, recovery.",
      "MITRE ATT&CK is the defender's language for attacker behavior and detection.",
    ],
    glossary: [
      {
        term: "Threat actor",
        definition: {
          ar: "فاعل تهديد: فرد أو جماعة بدافع وقدرة.",
          en: "Individual or group with motive and capability.",
        },
      },
      {
        term: "Attack surface",
        definition: {
          ar: "كل نقاط الدخول القابلة للوصول.",
          en: "All reachable entry points.",
        },
      },
      {
        term: "Lateral movement",
        definition: {
          ar: "حركة جانبية بين أجهزة بعد دخول أولي.",
          en: "Moving between machines after initial access.",
        },
      },
      {
        term: "Credential stuffing",
        definition: {
          ar: "تجريب كلمات مسربة على مواقع كثيرة آليًا.",
          en: "Automated trying of leaked passwords across sites.",
        },
      },
      {
        term: "Assume breach",
        definition: {
          ar: "افتراض حدوث اختراق وتصميم الحصر.",
          en: "Assuming breach occurred and designing containment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: كاسرات سلسلة\nchain = ["recon","entry","escalation","lateral","impact"]\nbreakers = ["limit info","MFA","least privilege","segmentation","isolated backup"]\nfor s,b in zip(chain,breakers): print(s,"->",b)',
    quiz: [
      {
        questionAr: "شركة صغيرة تخشى أساسًا أي فاعل؟",
        questionEn: "A small company should mainly fear which actor?",
        optionsAr: [
          "عصابات فدية ومحتالون وبوتات آلية",
          "دولة عظمى تتجسس عليها",
          "لا أحد إطلاقًا",
          "منافس يقرأ موقعها العام",
        ],
        optionsEn: [
          "Ransomware gangs, fraudsters, automated bots",
          "A superpower spying on it",
          "Nobody at all",
          "A competitor reading its public site",
        ],
        answer: 0,
        explanationAr: "التهديد الواقعي للصغار مالي وآلي وانتهازي.",
        explanationEn:
          "The realistic threat to small firms is financial, automated, opportunistic.",
      },
      {
        questionAr:
          "خادم اختبار قديم منسي مكشوف للإنترنت بلا تحديث منذ سنوات. هذا مثال على؟",
        questionEn:
          "A forgotten old test server exposed to the internet, unpatched for years. This is an example of?",
        optionsAr: [
          "دفاع بطبقات",
          "سطح هجوم منسي غير مراقب",
          "انعدام ثقة",
          "نسخ احتياطي جيد",
        ],
        optionsEn: [
          "Defense in depth",
          "Forgotten unmonitored attack surface",
          "Zero Trust",
          "Good backup",
        ],
        answer: 1,
        explanationAr: "المنسي المكشوف باب لا يراقبه أحد.",
        explanationEn: "Forgotten exposure is a door nobody monitors.",
      },
      {
        questionAr:
          "مهاجم دخل بحساب موظف عادي ثم وصل لخوادم الرواتب. أي كسر كان سيمنع الحركة؟",
        questionEn:
          "An attacker entered as a normal employee then reached payroll servers. Which breaker would stop the movement?",
        optionsAr: [
          "تغيير شعار الشركة",
          "إطفاء الطابعات",
          "أقل امتياز وتجزئة شبكة",
          "زيادة سرعة الإنترنت",
        ],
        optionsEn: [
          "Changing the company logo",
          "Turning off printers",
          "Least privilege and network segmentation",
          "Faster internet",
        ],
        answer: 2,
        explanationAr: "الصلاحيات المحدودة والتجزئة يحصران الحساب المخترق.",
        explanationEn:
          "Limited permissions and segmentation contain a compromised account.",
      },
      {
        questionAr: "ما فائدة MITRE ATT&CK للمدافع؟",
        questionEn: "What is MITRE ATT&CK's value to a defender?",
        optionsAr: [
          "أداة اختراق جاهزة",
          "بديل عن النسخ الاحتياطي",
          "قائمة أسعار منتجات",
          "لغة موحدة لوصف تكتيكات المهاجم وبناء كشوفات وقياس تغطية",
        ],
        optionsEn: [
          "A ready hacking tool",
          "A backup replacement",
          "A product price list",
          "Unified language for attacker tactics, building detections, measuring coverage",
        ],
        answer: 3,
        explanationAr: "إطار معرفة دفاعي لربط السلوك بالكشف والمنع.",
        explanationEn:
          "A defensive knowledge framework mapping behavior to detection and prevention.",
      },
    ],
  },
  {
    slug: "malware-ransomware-defense",
    titleAr: "البرمجيات الخبيثة والفدية: الأنواع والعلامات والدفاع العملي",
    titleEn: "Malware and ransomware: types, signs, and practical defense",
    summaryAr:
      "فيروسات وديدان وأحصنة طروادة وبرامج تجسس وفدية ومعدّنات خفية وبرمجيات بلا ملفات: أسماء كثيرة لكن طرق الدخول محدودة — مرفق، رابط، تنزيل مقرصن، ثغرة غير مصححة، وسائط USB. فهم دورة حياة البرمجية الخبيثة وعلامات الإصابة وخطوات الاستجابة الأولى يحول الذعر إلى إجراء منظم.",
    summaryEn:
      "Viruses, worms, trojans, spyware, ransomware, cryptominers, and fileless malware: many names, but entry routes are limited—attachment, link, pirated download, unpatched flaw, USB media. Understanding the malware lifecycle, infection signs, and first response steps turns panic into organized procedure.",
    duration: "90 دقيقة",
    source: "https://www.cisa.gov/stopransomware",
    prerequisitesAr: [
      "الدرس السابق: فاعلو التهديد وسلسلة الهجوم.",
      "لا نشغّل أي عينات خبيثة؛ التعلم وصفي ودفاعي على أجهزتك السليمة.",
      "نسخة احتياطية حديثة لملفاتك المهمة قبل أي تجارب إعدادات.",
    ],
    prerequisitesEn: [
      "Previous lesson: threat actors and the attack chain.",
      "We run no malicious samples; learning is descriptive and defensive on your healthy devices.",
      "A recent backup of your important files before any settings experiments.",
    ],
    objectivesAr: [
      "التمييز بين أنواع البرمجيات الخبيثة بسلوكها وأثرها.",
      "تحديد طرق الدخول الشائعة وإغلاق كل منها بضابط.",
      "التعرف على علامات الإصابة المبكرة والمتأخرة.",
      "تنفيذ خطوات الاستجابة الأولى: عزل وحفظ أدلة وإبلاغ واستعادة.",
      "شرح لماذا النسخ المعزول المختبر هو رد الفدية الحقيقي.",
    ],
    objectivesEn: [
      "Distinguish malware types by behavior and impact.",
      "Identify common entry routes and close each with a control.",
      "Recognize early and late infection signs.",
      "Execute first response: isolate, preserve evidence, report, recover.",
      "Explain why isolated tested backup is the real ransomware answer.",
    ],
    explanationAr: [
      "الأنواع بسلوكها: فيروس يلتصق بملفات وينتشر معها، دودة تنسخ نفسها عبر الشبكة ذاتيًا، حصان طروادة يتنكر برنامجًا مفيدًا، برنامج تجسس يسرق بيانات ويراقب، مسجل مفاتيح يلتقط كلماتك، فدية تشفر وتبتز، معدّن خفي يسرق معالجك لتعدين عملات، وبرمجية بلا ملفات تعيش في الذاكرة وأدوات النظام الشرعية هربًا من الكشف. الاسم أقل أهمية من السلوك: ماذا يفعل؟ كيف دخل؟ ما الذي يصله؟",
      "الدخول محدود الطرق: مرفق أو رابط تصيد، تنزيل من مصدر مقرصن أو مزيف، ثغرة في برنامج قديم يزور صفحة أو يفتح ملفًا، USB مجهول، وإعلانات خبيثة. كل طريق له قفل: فلترة بريد وتدريب، مصادر رسمية فقط، تحديث تلقائي، تعطيل التشغيل التلقائي وحذر USB، وحاجب إعلانات/فلترة DNS. أغلب الإصابات ليست عبقرية تقنية بل لحظة استعجال بشرية.",
      "علامات الإصابة: بطء مفاجئ وحرارة ومروحة بلا سبب، نوافذ منبثقة وإعادة توجيه متصفح، برامج لم تثبتها، ملفات مشفرة وامتدادات غريبة ورسالة فدية، حسابات ترسل رسائل لم تكتبها، ومضاد فيروسات معطّل. لا علامة واحدة قاطعة؛ اجتماع علامات مع حدث مشبوه (مرفق فتحته أمس) إشارة تصرف فوري لا انتظار.",
      "الاستجابة الأولى: اعزل الجهاز عن الشبكة فورًا (افصل Wi-Fi/كابل) لمنع الانتشار والتسريب، لا تطفئه إن كانت الأدلة مهمة لجهة عملك فالذاكرة تحمل آثارًا، صوّر الشاشة ورسالة الفدية، أبلغ مسؤول الأمن أو مزودك، وغيّر كلمات المرور من جهاز سليم آخر. الاستعادة من نسخة نظيفة سابقة للإصابة بعد إعادة تثبيت نظيفة غالبًا، لا «تنظيف» واثق فوق نظام مخترق عميقًا. والدفع للفدية لا يضمن فكًا ويشجع الجريمة وقد يكون محظورًا قانونيًا في حالات.",
    ],
    explanationEn: [
      "Types by behavior: a virus attaches to files and spreads with them, a worm self-copies across networks, a trojan disguises as useful software, spyware steals data and watches, a keylogger captures your typing, ransomware encrypts and extorts, a cryptominer steals your CPU to mine coins, and fileless malware lives in memory and legitimate system tools evading detection. The name matters less than behavior: what does it do, how did it enter, what can it reach?",
      "Entry routes are limited: phishing attachment or link, download from pirated or fake sources, a flaw in old software visiting a page or opening a file, unknown USB, malicious ads. Each route has a lock: email filtering and training, official sources only, automatic updates, disabling autorun and USB caution, ad blocking/DNS filtering. Most infections are not technical genius but a human moment of hurry.",
      "Infection signs: sudden slowness, heat, and fan without cause; pop-ups and browser redirects; programs you did not install; encrypted files, strange extensions, ransom note; accounts sending messages you did not write; disabled antivirus. No single sign is conclusive; several signs plus a suspicious event (an attachment opened yesterday) signal immediate action, not waiting.",
      "First response: isolate the device from the network immediately (disconnect Wi-Fi/cable) to stop spread and leakage; do not power off if evidence matters to your employer, as memory holds traces; photograph the screen and ransom note; notify your security lead or provider; change passwords from another clean device. Recovery is from a clean pre-infection backup after clean reinstall usually, not confident 'cleaning' atop a deeply compromised system. Paying ransom guarantees no decryption, encourages crime, and may be legally prohibited in some cases.",
    ],
    sections: [
      {
        title: {
          ar: "إغلاق طرق الدخول الخمسة",
          en: "Closing the five entry routes",
        },
        paragraphs: {
          ar: [
            "راجع جهازك الآن: تحديثات تلقائية مفعلة؟ مضاد فيروسات/EDR يعمل ومحدّث؟ تنزيلاتك من متاجر ومصادر رسمية؟ ماكرو المستندات معطّل افتراضيًا؟ حسابك اليومي بلا صلاحيات مدير؟ هذه الخمسة تمنع أغلب الإصابات الواقعية قبل حدوثها.",
            "الماكرو في مستندات Office من غرباء بوابة كلاسيكية: مستند «فاتورة» يطلب تفعيل المحتوى. القاعدة: لا تفعّل ماكرو لم تطلبه ولم تتحقق من مرسله بقناة ثانية.",
          ],
          en: [
            "Audit your device now: automatic updates on? Antivirus/EDR running and current? Downloads only from official stores/sources? Document macros disabled by default? Daily account without admin rights? These five prevent most realistic infections before they happen.",
            "Macros in Office documents from strangers are a classic gate: an 'invoice' document asking to enable content. Rule: never enable macros you did not request and whose sender you have not verified via a second channel.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فحوص صحة قراءة فقط على آلة Linux الخاصة بك\n# تحديثات معلقة؟\napt list --upgradable 2>/dev/null | head -10\n# ملفات معدلة حديثًا في منزلك (اكتشف مفاجآت)\nfind ~ -maxdepth 2 -type f -mtime -1 2>/dev/null | head -10",
          explanation: {
            ar: "تحديثات معلقة وملفات تغيرت حديثًا: فحص صحي سريع.",
            en: "Pending updates and recently changed files: a quick health check.",
          },
          expectedOutput: "Listing... Done",
        },
        table: {
          title: {
            ar: "قرار: عرض مشبوه، ما التصرف؟",
            en: "Decision: suspicious symptom, what action?",
          },
          headers: {
            ar: ["العرض", "الاحتمال", "التصرف الأول"],
            en: ["Symptom", "Likely", "First action"],
          },
          rows: [
            {
              cellsAr: [
                "ملفات مشفرة ورسالة فدية",
                "فدية نشطة",
                "عزل فوري وإبلاغ ونسخ نظيفة",
              ],
              cellsEn: [
                "Encrypted files, ransom note",
                "Active ransomware",
                "Immediate isolation, report, clean backup",
              ],
            },
            {
              cellsAr: [
                "بطء وحرارة ومروحة دائمة",
                "معدّن خفي أو عملية جامحة",
                "فحص العمليات ومضاد فيروسات",
              ],
              cellsEn: [
                "Slowness, heat, constant fan",
                "Cryptominer or runaway process",
                "Check processes and antivirus",
              ],
            },
            {
              cellsAr: [
                "حساب يرسل رسائل لم تكتبها",
                "اختراق حساب",
                "تغيير كلمة من جهاز سليم وMFA وجلسات",
              ],
              cellsEn: [
                "Account sends messages you did not write",
                "Account compromise",
                "Change password from clean device, MFA, sessions",
              ],
            },
            {
              cellsAr: [
                "مستند يطلب تفعيل ماكرو",
                "بوابة خبيثة محتملة",
                "لا تفعّل وتحقق من المرسل بقناة ثانية",
              ],
              cellsEn: [
                "Document asks to enable macros",
                "Possible malware gate",
                "Do not enable; verify sender via second channel",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: البرامج المقرصنة بوابة خبيثة مدفوعة بالثقة",
            en: "Warning: pirated software is a malware gate paid in trust",
          },
          body: {
            ar: "«مجاني» من مصدر مجهول يعني أنت المنتج: تعدين أو تجسس أو فدية مؤجلة؛ المصادر الرسمية فقط.",
            en: "'Free' from an unknown source means you are the product: mining, spying, or delayed ransomware; official sources only.",
          },
        },
      },
      {
        title: {
          ar: "الفدية بعمق: لماذا النسخ هو الرد",
          en: "Ransomware in depth: why backup is the answer",
        },
        paragraphs: {
          ar: [
            "الفدية الحديثة تسرق البيانات أولًا ثم تشفر، وتهدد بالنشر إن لم تدفع — ابتزاز مزدوج. النسخ المعزول يهزم التشفير لكنه لا يهزم تهديد النشر؛ لذلك تجمع الخطة: منع الدخول (MFA وتحديث وتدريب)، حصر الصلاحيات حتى لا يصل حساب واحد لكل الملفات، كشف تسريب مبكر، ونسخ 3-2-1 مختبر الاستعادة بانتظام.",
            "نسخة على قرص موصول دائمًا أو مجلد متزامن سحابيًا بلا إصدارات قد تُشفّر أو تُحذف مع الأصل. العزل يعني نسخة لا يصلها حسابك اليومي: غير موصولة، أو سحابية بإصدارات وقفل احتفاظ (Immutable).",
          ],
          en: [
            "Modern ransomware steals data first, then encrypts, threatening publication if unpaid—double extortion. Isolated backup defeats encryption but not the leak threat; so the plan combines: prevent entry (MFA, patching, training), limit permissions so one account cannot reach all files, detect exfiltration early, and 3-2-1 backup with regularly tested restores.",
            "A backup on an always-connected drive or a synced folder without versions can be encrypted or deleted with the original. Isolation means a copy your daily account cannot reach: disconnected, or cloud with versioning and immutable retention lock.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم فحص طزاجة نسخ احتياطي (مجلد نسخك الخاص)\nimport os, time\npath = os.path.expanduser("~/backup")\nif os.path.isdir(path):\n    newest = max(os.path.getmtime(os.path.join(path,f)) for f in os.listdir(path))\n    age_days = (time.time()-newest)/86400\n    print(f"newest backup age: {age_days:.1f} days")\nelse:\n    print("no backup folder: create one today")',
          explanation: {
            ar: "عمر أحدث نسخة رقم يجب أن تعرفه دائمًا.",
            en: "Age of the newest backup is a number you should always know.",
          },
          expectedOutput: `no backup folder: create one today`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الاستعادة لا وجود النسخة",
            en: "Tip: test the restore, not the backup's existence",
          },
          body: {
            ar: "نسخة لم تُستعد تجريبيًا أمنية لا خطة؛ استعد ملفًا ومجلدًا كل شهر وتأكد من سلامتهما.",
            en: "An untested backup is a wish, not a plan; restore a file and folder monthly and verify integrity.",
          },
        },
      },
      {
        title: {
          ar: "دقيقة الاشتباه: إجراء لا ذعر",
          en: "The suspicion minute: procedure, not panic",
        },
        paragraphs: {
          ar: [
            "رتب خطواتك مسبقًا: 1) اعزل الشبكة. 2) صوّر ووثّق الوقت والأعراض. 3) أبلغ. 4) غيّر كلمات المرور من جهاز سليم وفعّل MFA. 5) استعد من نسخة نظيفة بعد تثبيت نظيف عند الشك العميق. 6) راجع ما وصل إليه الجهاز: حسابات وملفات مشتركة. كتابة هذا على ورقة بجانب مكتبك أسرع من تذكره تحت ضغط.",
            "في بيئة عمل لا تتصرف منفردًا فوق صلاحياتك: الإبلاغ المبكر يحمي زملاءك لأن العزل والكشف على مستوى الشبكة أسرع من بطولة فردية صامتة.",
          ],
          en: [
            "Pre-arrange your steps: 1) isolate network. 2) photograph and document time and symptoms. 3) report. 4) change passwords from a clean device and enable MFA. 5) restore from clean backup after clean install when compromise is deep. 6) review what the device could reach: accounts and shared files. This on paper by your desk beats recalling it under pressure.",
            "At work, do not act alone beyond your authority: early reporting protects colleagues because network-level isolation and detection beat silent solo heroics.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > incident-card.txt <<'EOF'\n1. Disconnect Wi-Fi/cable (isolate)\n2. Photo screen + note time/symptoms\n3. Report to security/IT immediately\n4. Change passwords from a CLEAN device + MFA\n5. Restore from clean tested backup\nEOF\ncat incident-card.txt",
          explanation: {
            ar: "بطاقة إجراء جاهزة قبل الحاجة إليها.",
            en: "A procedure card ready before you need it.",
          },
          expectedOutput: "1. Disconnect Wi-Fi/cable (isolate)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تدفع ولا تتفاوض منفردًا",
            en: "Note: do not pay or negotiate alone",
          },
          body: {
            ar: "الدفع لا يضمن الفك ويشجع العصابات وقد يخالف القانون؛ القرار لجهة مختصة وقانونية وأمنية.",
            en: "Payment guarantees no decryption, encourages gangs, and may break law; the decision belongs to competent legal and security parties.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مضاد فيروسات وحده يكفي",
          en: "Mistake: antivirus alone suffices",
        },
        body: {
          ar: "طبقة واحدة تخترق؛ تحديث وصلاحيات ونسخ وتدريب تكملها.",
          en: "One layer gets breached; patching, permissions, backup, training complete it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة موصولة دائمًا بالجهاز",
          en: "Mistake: backup always connected to the device",
        },
        body: {
          ar: "الفدية تشفر الموصول؛ العزل أو الإصدارات المقفلة شرط.",
          en: "Ransomware encrypts what is connected; isolation or locked versions are required.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إطفاء الجهاز فورًا دائمًا أو تركه متصلًا",
          en: "Mistake: always powering off instantly or leaving it connected",
        },
        body: {
          ar: "اعزل الشبكة أولًا، وحفظ الأدلة قرار جهة الأمن في العمل؛ الاتصال المستمر ينشر الضرر.",
          en: "Isolate the network first; evidence preservation is the security team's call at work; staying connected spreads harm.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق أبواب جهازك",
          en: "Exercise: audit your device's doors",
        },
        prompt: {
          ar: "تحقق وسجل: تحديثات تلقائية، مضاد فيروسات محدّث، ماكرو معطّل، حساب يومي بلا مدير، مصادر تنزيل رسمية. أصلح الناقص.",
          en: "Check and record: auto-updates, current antivirus, macros disabled, non-admin daily account, official download sources. Fix gaps.",
        },
        requirements: {
          ar: ["قائمة فحص مكتوبة بحالة كل بند.", "إصلاحان منفذان على الأقل."],
          en: [
            "Written checklist with each item's state.",
            "At least two fixes actually applied.",
          ],
        },
        hint: {
          ar: "إعدادات النظام ثم التحديث والأمان في أي نظام حديث.",
          en: "System settings, then update and security, on any modern OS.",
        },
        solution: {
          language: "bash",
          code: "cat > device-audit.txt <<'EOF'\nAuto-updates: ON | Antivirus: current | Macros: disabled\nDaily account: standard (not admin)\nDownloads: official stores only\nFixed today: enabled auto-updates, disabled macros\nEOF\ncat device-audit.txt",
          explanation: {
            ar: "تدقيق موثق بإصلاحات حقيقية.",
            en: "A documented audit with real fixes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة دقيقة الاشتباه",
          en: "Exercise: simulate the suspicion minute",
        },
        prompt: {
          ar: "تخيل رسالة فدية على شاشتك الآن. اكتب خطواتك بالترتيب خلال 10 دقائق ومن تبلغ وما لا تفعله.",
          en: "Imagine a ransom note on your screen now. Write your ordered steps for 10 minutes, whom you notify, and what you will not do.",
        },
        requirements: {
          ar: [
            "عزل وإبلاغ وتوثيق ضمن الخطوات.",
            "لا دفع ولا حذف أدلة ولا تغيير من الجهاز المصاب.",
          ],
          en: [
            "Isolation, reporting, documentation included.",
            "No payment, no evidence deletion, no password changes from the infected device.",
          ],
        },
        hint: {
          ar: "بطاقة الإجراء في الدرس نموذجك.",
          en: "The lesson's procedure card is your model.",
        },
        solution: {
          language: "python",
          code: 'steps = ["disconnect network","photo screen + time","report to IT/security",\n         "change passwords from clean device + MFA","restore clean backup"]\nfor i,s in enumerate(steps,1): print(i,s)\nprint("Never: pay alone, delete evidence, keep working on it")',
          explanation: {
            ar: "ترتيب مسبق يهزم الذعر.",
            en: "Pre-arranged order beats panic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البرمجيات الخبيثة تُفهم بسلوكها وطريق دخولها لا باسمها.",
      "طرق الدخول محدودة ولكل منها قفل معروف.",
      "الفدية تُهزم بالمنع والحصر ونسخ معزول مختبر لا بالدفع.",
      "الاستجابة الأولى: عزل وتوثيق وإبلاغ وتغيير من جهاز سليم.",
      "اجتماع علامات مع حدث مشبوه يستدعي تصرفًا فوريًا.",
    ],
    takeawaysEn: [
      "Malware is understood by behavior and entry route, not name.",
      "Entry routes are limited and each has a known lock.",
      "Ransomware is beaten by prevention, containment, isolated tested backup—not payment.",
      "First response: isolate, document, report, change credentials from a clean device.",
      "Several signs plus a suspicious event demand immediate action.",
    ],
    glossary: [
      {
        term: "Ransomware",
        definition: {
          ar: "فدية: تشفير وابتزاز وتهديد نشر.",
          en: "Encryption, extortion, leak threat.",
        },
      },
      {
        term: "Trojan",
        definition: {
          ar: "حصان طروادة متنكر برنامجًا مفيدًا.",
          en: "Malware disguised as useful software.",
        },
      },
      {
        term: "Fileless malware",
        definition: {
          ar: "برمجية تعيش بالذاكرة وأدوات النظام.",
          en: "Lives in memory and legitimate system tools.",
        },
      },
      {
        term: "Immutable backup",
        definition: {
          ar: "نسخة مقفلة لا تُعدّل ولا تُحذف لفترة.",
          en: "Locked backup that cannot be altered or deleted for a period.",
        },
      },
      {
        term: "Isolation",
        definition: {
          ar: "عزل الجهاز عن الشبكة لوقف الانتشار.",
          en: "Disconnecting a device to stop spread.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: استجابة أولى\nsteps = ["isolate","document","report","change creds (clean device)","restore"]\nfor i,s in enumerate(steps,1): print(i, s)',
    quiz: [
      {
        questionAr:
          "موظف فتح مرفق فاتورة وفعّل الماكرو ثم بدأت الملفات تُشفّر. أول تصرف؟",
        questionEn:
          "An employee opened an invoice attachment, enabled macros, and files began encrypting. First action?",
        optionsAr: [
          "عزل الجهاز عن الشبكة وإبلاغ الأمن",
          "دفع الفدية فورًا",
          "إعادة تشغيل الجهاز مرارًا",
          "حذف الملفات المشفرة",
        ],
        optionsEn: [
          "Isolate the device from the network and report to security",
          "Pay the ransom immediately",
          "Restart repeatedly",
          "Delete encrypted files",
        ],
        answer: 0,
        explanationAr: "العزل يوقف الانتشار والتسريب قبل أي شيء.",
        explanationEn: "Isolation stops spread and leakage before anything.",
      },
      {
        questionAr:
          "نسخة احتياطية على قرص خارجي موصول دائمًا بالخادم. مشكلتها أمام الفدية؟",
        questionEn:
          "A backup on an external drive always connected to the server. Its ransomware problem?",
        optionsAr: [
          "لا مشكلة إطلاقًا",
          "قد تُشفّر مع الأصل لأنها في متناول الحساب المخترق",
          "أسرع من اللازم",
          "تحتاج لونًا مختلفًا",
        ],
        optionsEn: [
          "No problem at all",
          "It can be encrypted with the original, reachable by the compromised account",
          "Too fast",
          "Needs a different color",
        ],
        answer: 1,
        explanationAr: "العزل أو الإصدارات المقفلة شرط نجاة النسخة.",
        explanationEn:
          "Isolation or locked versions are the backup's survival condition.",
      },
      {
        questionAr:
          "جهاز بطيء وحار ومروحته لا تهدأ دون برامج ظاهرة. احتمال يستحق فحصًا؟",
        questionEn:
          "A device is slow, hot, fan constant, no visible programs. A possibility worth checking?",
        optionsAr: [
          "شاشة ساطعة أكثر من اللازم",
          "لوحة مفاتيح جديدة",
          "معدّن عملات خفي أو برمجية خلفية",
          "طقس حار فقط حتمًا",
        ],
        optionsEn: [
          "Screen too bright",
          "New keyboard",
          "Hidden cryptominer or background malware",
          "Certainly only hot weather",
        ],
        answer: 2,
        explanationAr: "استهلاك معالج خفي علامة تعدين أو برمجية خبيثة.",
        explanationEn: "Hidden CPU consumption signals mining or malware.",
      },
      {
        questionAr: "أي ممارسة تمنع أغلب الإصابات قبل حدوثها مجتمعة؟",
        questionEn:
          "Which combined practice prevents most infections beforehand?",
        optionsAr: [
          "تنزيل مقرصن بحذر",
          "تفعيل كل ماكرو",
          "حساب مدير دائم",
          "تحديث تلقائي ومصادر رسمية وحساب بلا مدير وMFA",
        ],
        optionsEn: [
          "Careful pirated downloads",
          "Enabling every macro",
          "Permanent admin account",
          "Auto-updates, official sources, non-admin account, MFA",
        ],
        answer: 3,
        explanationAr: "الأساسيات مجتمعة تغلق طرق الدخول الشائعة.",
        explanationEn: "Combined basics close the common entry routes.",
      },
    ],
  },
];
