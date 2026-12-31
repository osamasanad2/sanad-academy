import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 2 part 2: identity and network detection. */
export const blueTeamDetectionUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "identity-detections-active-directory",
    titleAr:
      "كشف الهوية (Identity Detections): Active Directory وسلوك الحسابات",
    titleEn: "Identity Detections: Active Directory and Account Behaviour",
    summaryAr:
      "المهاجم الحديث يسرق حسابًا بدل كسر جدار. تتعلم كشف الهوية في Active Directory: إنشاء حسابات ورفع صلاحيات وتذاكر Kerberos مريبة ودخول مستحيل جغرافيًا، بأحداث Windows وأرقامها وسياق يميز الإدارة المشروعة.",
    summaryEn:
      "The modern attacker steals an account instead of breaking a wall. Learn identity detection in Active Directory: account creation, privilege escalation, suspicious Kerberos tickets, and impossible travel, with Windows events, IDs, and context separating legitimate administration.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory",
    prerequisitesAr: [
      "مصادر Windows وأحداث الدخول والحسابات من الوحدة الأولى.",
      "مفهوم الحساب والمجموعة والصلاحية الأساسي.",
    ],
    prerequisitesEn: [
      "Windows sources and logon/account events from Unit 1.",
      "Basic account, group, and privilege concepts.",
    ],
    objectivesAr: [
      "شرح دور Active Directory وKerberos بلغة بسيطة من الصفر.",
      "كشف إنشاء حساب ورفع صلاحية بأحداث 4720 و4732 و4728.",
      "تمييز أنماط سرقة اعتماد: تخمين ورش كلمات مرور وتذاكر مريبة.",
      "بناء سياق إدارة مشروعة يقلل ضجيج كشف الهوية.",
    ],
    objectivesEn: [
      "Explain Active Directory and Kerberos in simple language from zero.",
      "Detect account creation and privilege escalation with events 4720, 4732, 4728.",
      "Distinguish credential-theft patterns: guessing, spraying, suspicious tickets.",
      "Build legitimate-administration context reducing identity-detection noise.",
    ],
    explanationAr: [
      "خدمة Active Directory ويُختصر AD دفتر هوية الشركة المركزي في بيئات Windows: حسابات المستخدمين والأجهزة والمجموعات والصلاحيات في مكان واحد يديره خادم متحكم بالنطاق (Domain Controller). بروتوكول Kerberos نظام تذاكر مصادقة: بعد إثبات هويتك مرة تحصل على تذكرة تمنحك تذاكر خدمات دون إعادة كلمة المرور كل مرة، كسوار معصم في مؤتمر يفتح القاعات. من يسرق تذكرة أو حسابًا يتحرك بهوية شرعية، لذلك كشف الهوية سلوكي: لا يكفي أن الدخول صحيح، بل هل يشبه صاحب الحساب؟",
      "أحداث ذهبية: 4720 إنشاء حساب، و4732 إضافة عضو لمجموعة محلية و4728 لمجموعة نطاق، و4624/4625 دخول ناجح وفاشل بأنواع دخول (Logon Types) منها الشبكي والبعيد، و4768/4769 طلبات تذاكر Kerberos، و4771 فشل مصادقة Kerberos، و4740 قفل حساب. قاعدة كلاسيكية: إضافة حساب عادي لمجموعة مديري النطاق خارج نافذة تغيير موثقة تنبيه عالٍ فورًا، لأنها خطوة ثبات ورفع صلاحية في ضربة واحدة تقنيتاها T1136 وT1098.",
      "أنماط سرقة الاعتماد تتميز بإيقاعها: التخمين المركز (Brute Force) محاولات كثيرة على حساب واحد، ورش كلمات المرور (Password Spraying) محاولة أو اثنتان شائعتان على حسابات كثيرة هربًا من القفل، وحشو الاعتماد (Credential Stuffing) تجريب كلمات مسربة من اختراقات أخرى. لكل إيقاع قاعدة مختلفة: عدّ بالحساب للأول، وعدّ بالعنوان عبر حسابات للثاني، وسياق عنوان غريب ونجاح مفاجئ للثالث. والدخول المستحيل جغرافيًا (Impossible Travel) نجاحان من بلدين بعيدين بفاصل زمني لا يقطعه سفر، مع حذر الشبكات الافتراضية VPN التي تشوه الموقع.",
    ],
    explanationEn: [
      "Active Directory (AD) is the company's central identity directory in Windows environments: user and device accounts, groups, and privileges in one place managed by a domain controller server. Kerberos is a ticket authentication protocol: prove identity once, receive a ticket granting service tickets without re-entering your password — like a conference wristband opening halls. Whoever steals a ticket or account moves with legitimate identity, so identity detection is behavioural: a correct logon is not enough; does it resemble the account owner?",
      "Golden events: 4720 account creation, 4732 member added to a local group and 4728 to a domain group, 4624/4625 successful and failed logon with logon types including network and remote, 4768/4769 Kerberos ticket requests, 4771 Kerberos authentication failure, 4740 account lockout. A classic rule: adding an ordinary account to Domain Admins outside a documented change window is an immediate high alert — persistence and privilege escalation in one stroke, techniques T1136 and T1098.",
      "Credential-theft patterns differ by rhythm: brute force is many attempts on one account; password spraying is one or two common attempts across many accounts, dodging lockout; credential stuffing tries passwords leaked from other breaches. Each rhythm needs a different rule: count by account for the first, by address across accounts for the second, strange-address context with sudden success for the third. Impossible travel is two successes from distant countries within an interval no travel covers — with caution for VPNs distorting location.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: إيقاعات سرقة الاعتماد الثلاثة",
          en: "From zero: the three credential-theft rhythms",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: محاولات دخول تجريبية بحساب وعنوان. (1) نعدّ بالحساب فنرى التخمين المركز. (2) نعدّ بالعنوان عبر حسابات فنرى الرش. (3) نطبع الحكمين. غيّر توزيع المحاولات وشغّل مجددًا ولاحظ أن عدًّا واحدًا أعمى عن إيقاع ويرى الآخر؛ لذلك قواعد الهوية عائلة لا قاعدة وحيدة.",
            "عتبات واقعية تُدرس على بيانات بيئتك: قفل حساب بعد محاولات يغير إيقاع المهاجم، وسياسة كلمات مرور قوية مع تحقق متعدد العوامل (MFA) وهو إثبات ثانٍ كرمز هاتف، يقللان قيمة كلمة مسروقة أصلًا. الكشف والوقاية شريكان لا بديلان.",
          ],
          en: [
            "A small working example: sample logon attempts with account and address. (1) Count by account to see focused brute force. (2) Count by address across accounts to see spraying. (3) Print both verdicts. Change the attempt distribution and rerun; notice one count is blind to a rhythm the other sees — hence identity rules are a family, not a single rule.",
            "Realistic thresholds are studied on your environment's data: account lockout changes attacker rhythm, and strong password policy with multi-factor authentication (MFA) — a second proof such as a phone code — reduces a stolen password's value in the first place. Detection and prevention are partners, not substitutes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إيقاعا سرقة اعتماد: تخمين مركز ورش كلمات مرور\nfrom collections import Counter\nattempts = (\n    [("sara", "203.0.113.9")] * 8 +          # تخمين مركز على سارة\n    [(f"user{i}", "198.51.100.4") for i in range(12)]  # رش على 12 حسابًا\n)\nby_account = Counter(user for user, _ in attempts)\nby_source = Counter(src for _, src in attempts)\naccounts_per_source = {}\nfor user, src in attempts:\n    accounts_per_source.setdefault(src, set()).add(user)\nfor user, n in by_account.items():\n    if n >= 5:\n        print(f"ALERT brute-force account={user} attempts={n}")\nfor src, users in accounts_per_source.items():\n    if len(users) >= 10:\n        print(f"ALERT password-spraying src={src} accounts={len(users)}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثماني محاولات على حساب واحد واثنتا عشرة على حسابات مختلفة من عنوان واحد. (2) العدّ بالحساب يصيد التخمين. (3) عدد الحسابات المميزة لكل عنوان يصيد الرش. إيقاعان مختلفان بعدّين مختلفين، وكلاهما تقنية T1110 بصور فرعية.",
            en: "Line by line: (1) eight attempts on one account, twelve across different accounts from one address. (2) counting by account catches brute force. (3) distinct accounts per address catches spraying. Two rhythms, two counts, both technique T1110 in sub-forms.",
          },
          expectedOutput:
            "ALERT brute-force account=sara attempts=8\nALERT password-spraying src=198.51.100.4 accounts=12",
        },
      },
      {
        title: {
          ar: "رفع الصلاحية وإنشاء الحسابات بسياق تغيير",
          en: "Privilege escalation and account creation with change context",
        },
        paragraphs: {
          ar: [
            "إضافة لمجموعة مديرين حدث نادر عالي الأثر، فضجيجه الطبيعي قليل أصلًا؛ سياقه المميز نافذة تغيير موثقة وحساب منفذ إداري معروف وجهاز إدارة. تنبيه بلا سياق تغيير يصعّد فورًا للمستوى الثاني، وتنبيه داخل نافذة موثقة يُسجل ويُراجع لاحقًا بهدوء. الفرق بين صراخ وملاحظة سياق لا إطفاء.",
            "راجع عضوية مجموعات المديرين دوريًا وقارنها بقائمة معتمدة؛ حساب مدير منسي من مشروع قديم باب مفتوح صامت لا تنبيه يصيده لأنه لا حدث جديدًا يولّده. الكشف الحدثي والمراجعة الدورية يكملان بعضهما.",
          ],
          en: [
            "Addition to an admin group is a rare, high-impact event, so its natural noise is already low; its distinguishing context is a documented change window, a known admin executor account, and an admin device. An alert without change context escalates immediately to Tier 2; one inside a documented window is logged and calmly reviewed later. The difference between scream and note is context, not disabling.",
            "Review admin-group membership periodically against an approved list; a forgotten admin account from an old project is a silent open door no alert catches because it generates no new event. Event detection and periodic review complete each other.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة هوية لأي إيقاع؟",
            en: "Decision: which identity rule for which rhythm?",
          },
          headers: {
            ar: ["النمط", "العدّ أو السياق", "لماذا"],
            en: ["Pattern", "Count or context", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "محاولات كثيرة على حساب واحد",
                "عدّ فشل بالحساب ونافذة زمن",
                "تخمين مركز يستهدف شخصًا بعينه",
              ],
              cellsEn: [
                "Many attempts on one account",
                "Failure count by account and time window",
                "Focused guessing targeting one person",
              ],
            },
            {
              cellsAr: [
                "محاولة شائعة على حسابات كثيرة من عنوان",
                "حسابات مميزة لكل عنوان مصدر",
                "رش يهرب من قفل الحساب الواحد",
              ],
              cellsEn: [
                "Common attempt across many accounts from one address",
                "Distinct accounts per source address",
                "Spraying dodges single-account lockout",
              ],
            },
            {
              cellsAr: [
                "إضافة لمجموعة مديري النطاق",
                "حدث واحد عالٍ بسياق تغيير",
                "نادر عالي الأثر لا يحتاج عتبة",
              ],
              cellsEn: [
                "Addition to Domain Admins",
                "Single high event with change context",
                "Rare and high-impact; needs no threshold",
              ],
            },
            {
              cellsAr: [
                "نجاحان من بلدين بعيدين بفاصل قصير",
                "موقع ووقت مع حذر VPN",
                "سفر مستحيل يعني حسابًا مسروقًا غالبًا",
              ],
              cellsEn: [
                "Two successes from distant countries, short interval",
                "Location and time, VPN-aware",
                "Impossible travel usually means a stolen account",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حسابات الخدمة والامتياز الأقل",
          en: "Service accounts and least privilege",
        },
        paragraphs: {
          ar: [
            "حساب الخدمة (Service Account) حساب لبرنامج لا إنسان: نسخ احتياطي أو قاعدة بيانات. خطره صلاحيات واسعة وكلمة مرور لا تتغير ودخول تفاعلي مسموح خطأً. كشفك يراقب: دخول حساب خدمة تفاعليًا كإنسان، أو من جهاز جديد، أو خارج جدول مهمته. ووقايتك: امتياز أقل (Least Privilege) أي صلاحية بقدر الحاجة فقط، وكلمات مرور طويلة مدارة، ومنع الدخول التفاعلي لحسابات الخدمة.",
            "جرد حسابات الخدمة ومالكيها ومهامها وثيقة كشف أساسية؛ حساب بلا مالك معروف يُعطّل أو يُراجع فورًا لا يُترك لغزًا أبديًا.",
          ],
          en: [
            "A service account belongs to a program, not a person: backup or database. Its danger is broad privileges, an unchanging password, and wrongly allowed interactive logon. Your detection watches: service account logging on interactively like a human, from a new device, or outside its task schedule. Your prevention: least privilege — only needed permission — long managed passwords, and denying interactive logon to service accounts.",
            "An inventory of service accounts, owners, and tasks is a core detection document; an account with no known owner is disabled or reviewed immediately, not left an eternal mystery.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "MFA يقلل قيمة كلمة مسروقة",
            en: "MFA reduces a stolen password's value",
          },
          body: {
            ar: "تحقق متعدد العوامل على الدخول البعيد والمديرين أهم وقاية هوية؛ الكشف يبقى ضروريًا لأن جلسات ورموزًا قد تُسرق أيضًا.",
            en: "Multi-factor authentication on remote and admin logons is the top identity prevention; detection stays necessary because sessions and tokens can also be stolen.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عتبة تخمين واحدة لكل الإيقاعات",
          en: "One guessing threshold for all rhythms",
        },
        body: {
          ar: "قاعدة عدّ بالحساب عمياء عن الرش الموزع؛ عائلة قواعد بإيقاعات مختلفة شرط هوية.",
          en: "A count-by-account rule is blind to distributed spraying; a rule family by rhythm is an identity requirement.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "دخول مستحيل بلا حذر VPN",
          en: "Impossible travel without VPN caution",
        },
        body: {
          ar: "شبكات VPN ومخارج سحابية تشوه الموقع فتصرخ القاعدة على مسافرين شرعيين؛ سياق مزود الاتصال يهدئها.",
          en: "VPNs and cloud exits distort location, screaming at legitimate travellers; provider context calms it.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "اصطد دخولًا مستحيلًا", en: "Catch impossible travel" },
        prompt: {
          ar: "نجاحان لحساب واحد: الرياض 09:00 ولندن 10:00 والمسافة تحتاج 6 ساعات. اكتب حكمًا ببرنامج بسيط.",
          en: "Two successes for one account: Riyadh 09:00 and London 10:00, distance needing 6 hours. Write a simple program verdict.",
        },
        solution: {
          language: "python",
          code: '# دخول مستحيل: فاصل زمني أقل من زمن سفر لازم\ngap_hours = 1        # بين النجاحين ساعة واحدة\ntravel_needed = 6    # السفر بين المدينتين يحتاج ست ساعات\nif gap_hours < travel_needed:\n    print("ALERT impossible-travel: verify user, check VPN, consider session revoke")\nelse:\n    print("plausible travel")',
          explanation: {
            ar: "فاصل ساعة أقل من ست لازمة فيُنبَّه مع خطوات تحقق وفحص VPN قبل أي تعطيل متسرع.",
            en: "A one-hour gap under six needed alerts, with verification and VPN check before any hasty disabling.",
          },
        },
      },
      {
        title: { ar: "راجع مجموعة مديرين", en: "Review an admin group" },
        prompt: {
          ar: "قائمة مديرين معتمدة وأخرى فعلية فيها حساب زائد. اعرض الفرق ببرنامج واذكر إجراءك.",
          en: "Approved admin list and actual list with one extra account. Show the difference with a program and state your action.",
        },
        solution: {
          language: "python",
          code: '# مقارنة عضوية مديرين فعلية بقائمة معتمدة\napproved = {"sara.admin", "omar.admin"}\nactual = {"sara.admin", "omar.admin", "svc-old-project"}\nextra = actual - approved\nprint("unapproved admins:", sorted(extra))\nprint("action: verify owner today, disable if unowned, review its logons")',
          explanation: {
            ar: "حساب خدمة مشروع قديم مدير بلا اعتماد؛ يُتحقق من مالكه اليوم ويُعطّل إن بلا مالك مع مراجعة دخوله.",
            en: "An old-project service account is admin without approval; verify its owner today, disable if unowned, review its logons.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AD دفتر هوية الشركة وKerberos نظام تذاكر؛ سرقة حساب حركة بهوية شرعية.",
      "أحداث ذهبية: 4720 حساب، 4728/4732 مجموعة، 4624/4625 دخول، 4740 قفل.",
      "إيقاعات الاعتماد: تخمين مركز ورش وحشو، لكل منها عدّ مختلف.",
      "سياق تغيير وMFA وامتياز أقل ومراجعة دورية شركاء كشف الهوية.",
    ],
    takeawaysEn: [
      "AD is the company identity directory, Kerberos the ticket system; a stolen account moves legitimately.",
      "Golden events: 4720 account, 4728/4732 group, 4624/4625 logon, 4740 lockout.",
      "Credential rhythms: brute force, spraying, stuffing — each needs a different count.",
      "Change context, MFA, least privilege, and periodic review partner identity detection.",
    ],
    glossary: [
      {
        term: "Active Directory",
        termAr: "الدليل النشط",
        definition: {
          ar: "خدمة هوية مركزية في Windows للحسابات والمجموعات والصلاحيات.",
          en: "Central Windows identity service for accounts, groups, and privileges.",
        },
      },
      {
        term: "Kerberos",
        termAr: "كيربيروس",
        definition: {
          ar: "بروتوكول مصادقة بالتذاكر يثبت الهوية مرة ويمنح تذاكر خدمات.",
          en: "Ticket authentication protocol proving identity once, granting service tickets.",
        },
      },
      {
        term: "Password Spraying",
        termAr: "رش كلمات المرور",
        definition: {
          ar: "محاولات شائعة قليلة على حسابات كثيرة هربًا من القفل.",
          en: "Few common attempts across many accounts, dodging lockout.",
        },
      },
      {
        term: "Impossible Travel",
        termAr: "الدخول المستحيل جغرافيًا",
        definition: {
          ar: "نجاحان من مكانين بعيدين بفاصل لا يقطعه سفر حقيقي.",
          en: "Two successes from distant places within an interval travel cannot cover.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "الامتياز الأقل",
        definition: {
          ar: "منح صلاحية بقدر الحاجة فقط لا أكثر، حسابًا وحسابًا.",
          en: "Granting only needed permission, nothing more, account by account.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: فحص هوية مبسط من أحداث تجريبية\n# python3 identity_check.py\nevents = [\n    {"id": 4720, "account": "svc-backup2", "by": "sara.admin", "hour": 3},\n    {"id": 4728, "account": "svc-backup2", "group": "Domain Admins", "by": "sara.admin"},\n    {"id": 4740, "account": "omar", "by": "system"},\n]\nfor e in events:\n    if e["id"] == 4728 and e["group"] == "Domain Admins":\n        print(f"HIGH T1098 domain-admin-added account={e[\'account\']} by={e[\'by\']}")\n    elif e["id"] == 4720 and e["hour"] < 6:\n        print(f"MEDIUM T1136 off-hours account-created {e[\'account\']}")\n    elif e["id"] == 4740:\n        print(f"NOTE account-locked {e[\'account\']}")',
    quiz: [
      {
        questionAr: "ما Active Directory ببساطة؟",
        questionEn: "What is Active Directory simply?",
        optionsAr: [
          "دفتر هوية مركزي للحسابات والمجموعات والصلاحيات",
          "جدار حماية شبكي يفصل الإنترنت عن الشركة",
          "برنامج نسخ احتياطي لملفات المستخدمين اليومية بحسب ما تقوله الواجهة في لحظتها الأولى",
          "نظام تذاكر دعم فني لطلبات الموظفين الداخلية",
        ],
        optionsEn: [
          "A central identity directory for accounts, groups, and privileges",
          "A network firewall separating internet from company",
          "A backup program for users' daily files according to what the interface says at first glance",
          "An internal helpdesk ticket system for employees",
        ],
        answer: 0,
        explanationAr: "AD مرجع الهوية المركزي في بيئات Windows المؤسسية.",
        explanationEn:
          "AD is the central identity reference in enterprise Windows environments.",
      },
      {
        questionAr:
          "محاولة كلمة شائعة واحدة على مئة حساب من عنوان واحد. النمط؟",
        questionEn:
          "One common password tried on a hundred accounts from one address. Pattern?",
        optionsAr: [
          "تخمين مركز على حساب واحد بعينه",
          "رش كلمات مرور يهرب من قفل الحساب",
          "دخول مستحيل جغرافيًا بين بلدين",
          "إنشاء حساب مدير خارج ساعات العمل دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
        ],
        optionsEn: [
          "Focused guessing on one specific account",
          "Password spraying dodging account lockout",
          "Impossible travel between two countries",
          "Admin account creation outside working hours with no need to check extra data or context ever",
        ],
        answer: 1,
        explanationAr:
          "الرش يوزع محاولات قليلة على حسابات كثيرة هربًا من القفل.",
        explanationEn:
          "Spraying spreads few attempts across many accounts, dodging lockout.",
      },
      {
        questionAr: "إضافة حساب لمجموعة مديري النطاق بلا نافذة تغيير. الإجراء؟",
        questionEn:
          "Account added to Domain Admins with no change window. Action?",
        optionsAr: [
          "ملاحظة هادئة تراجع بعد شهر كامل",
          "تجاهل لأن الإضافة حدث إداري عادي",
          "تنبيه عالٍ وتصعيد فوري للتحقيق",
          "حذف كل حسابات المديرين فورًا احتياطًا",
        ],
        optionsEn: [
          "A calm note reviewed after a full month",
          "Ignore it; addition is an ordinary admin event",
          "High alert and immediate escalation to investigate",
          "Delete all admin accounts immediately as precaution",
        ],
        answer: 2,
        explanationAr: "حدث نادر عالي الأثر بلا سياق تغيير يصعّد فورًا.",
        explanationEn:
          "A rare high-impact event without change context escalates immediately.",
      },
      {
        questionAr: "لماذا كشف الهوية سلوكي لا حدثي فقط؟",
        questionEn:
          "Why is identity detection behavioural, not only event-based?",
        optionsAr: [
          "لأن أحداث الهوية لا تُسجل في أي نظام أبدًا",
          "لأن كلمات المرور لا تُسرق في الهجمات الحديثة كما يبدو من أول نظرة سريعة على التنبيه",
          "لأن المجموعات والصلاحيات لا تتغير أبدًا",
          "لأن الحساب المسروق يدخل بهوية شرعية صحيحة",
        ],
        optionsEn: [
          "Because identity events are never recorded in any system",
          "Because passwords are never stolen in modern attacks as it appears from a first quick look at the alert",
          "Because groups and privileges never change at all",
          "Because a stolen account logs on with correct legitimate identity",
        ],
        answer: 3,
        explanationAr:
          "الدخول الصحيح بحساب مسروق لا يميزه إلا سلوك لا يشبه صاحبه.",
        explanationEn:
          "A correct logon with a stolen account is distinguished only by un-owner-like behaviour.",
      },
    ],
  },
  {
    slug: "network-detection-zeek-suricata",
    titleAr: "كشف الشبكة (Network Detection): Zeek وSuricata من الصفر",
    titleEn: "Network Detection: Zeek and Suricata from Zero",
    summaryAr:
      "الشبكة شاهد مستقل عن الجهاز. تتعلم Zeek الذي يلخص المحادثات سجلات منظمة، وSuricata الذي يطابق توقيعات وقواعد، وسجلات DNS وTLS وHTTP، وكشف تسريب وقيادة وتحكم بأنماط حجم وتوقيت لا محتوى مشفر.",
    summaryEn:
      "The network is a witness independent of the device. Learn Zeek summarizing conversations into structured logs, Suricata matching signatures and rules, DNS, TLS, and HTTP logs, and detecting exfiltration and command-and-control by volume and timing patterns, not encrypted content.",
    duration: "90 دقيقة",
    source: "https://docs.zeek.org/en/master/",
    prerequisitesAr: [
      "قياس الشبكة والتدفق وDNS من الوحدة الأولى.",
      "أساسيات عنوان IP ومنفذ وبروتوكول من الشبكات.",
    ],
    prerequisitesEn: [
      "Network telemetry, flow, and DNS from Unit 1.",
      "IP address, port, and protocol basics from networking.",
    ],
    objectivesAr: [
      "تمييز Zeek ملخص محادثات عن Suricata مطابقة توقيعات.",
      "قراءة سجلات conn وdns وssl في Zeek حقلًا حقلًا.",
      "كتابة قاعدة Suricata بسيطة وقراءة تنبيهها.",
      "كشف تسريب وقيادة وتحكم بأنماط حجم وتوقيت ودورية.",
    ],
    objectivesEn: [
      "Distinguish Zeek conversation summaries from Suricata signature matching.",
      "Read Zeek conn, dns, and ssl logs field by field.",
      "Write a simple Suricata rule and read its alert.",
      "Detect exfiltration and command-and-control by volume, timing, and periodicity.",
    ],
    explanationAr: [
      "أداتان مفتوحتا المصدر تريان الشبكة بعينين مختلفتين. Zeek مراقب شبكة يحول الحركة الخام إلى سجلات منظمة: conn.log ملخص كل محادثة بطرفيها وحجمها ومدتها، وdns.log أسئلة النطاقات وأجوبتها، وssl.log تفاصيل جلسات التشفير TLS ومنها اسم الخادم المطلوب SNI وهو اسم ظاهر قبل التشفير غالبًا، وhttp.log طلبات الويب غير المشفرة. Zeek لا يصرخ افتراضيًا؛ يمنحك بيانات نظيفة تبني عليها كشفك وتحقيقك. Suricata نظام كشف تسلل (IDS) يطابق الحركة بقواعد توقيع (Signatures) ويطلق تنبيهات فورية، ويستطيع أيضًا تسجيل تدفقات وبروتوكولات. باختصار: Zeek شاهد يدوّن، وSuricata حارس يصرخ عند نمط معروف، وكثير من البيئات تشغلهما معًا.",
      "قاعدة Suricata تقرأ كجملة: alert http any any -> any any ثم رسالة ومحتوى مطلوب ومعرّف. مثال تدريبي: تنبيه عند طلب HTTP يحتوي مسارًا مشبوهًا في مختبرك. قواعد المجتمع مثل ET Open آلاف التوقيعات المحدثة، وتُعامل كقواعد Sigma: تُقرأ وتُختبر وتُضبط، لا تُفعّل كلها عمياء فتغرق بتنبيهات سياسات وضجيج.",
      "حين يتشفر المحتوى تبقى الأنماط: تسريب بيانات (Exfiltration) حجم صادر ضخم غير معتاد لجهاز أو وجهة جديدة، وقيادة وتحكم (Command and Control - C2) اتصالات صغيرة دورية منتظمة كدقات ساعة لعنوان خارجي، ونفق DNS يخفي بيانات في أسئلة نطاقات طويلة غريبة كثيرة. كشف الأنماط يحتاج خط أساس (Baseline) سلوك طبيعي تقارن به، وإلا صار كل نسخ احتياطي تسريبًا وكل تحديث برنامج قيادة وتحكم.",
    ],
    explanationEn: [
      "Two open-source tools see the network with different eyes. Zeek is a network monitor turning raw traffic into structured logs: conn.log summarizing each conversation with endpoints, volume, and duration; dns.log with domain questions and answers; ssl.log with TLS encryption session details including SNI, the server name usually visible before encryption; http.log with unencrypted web requests. Zeek does not scream by default; it gives clean data to build detection and investigation on. Suricata is an intrusion detection system (IDS) matching traffic against signature rules and firing immediate alerts; it can also log flows and protocols. In short: Zeek is a witness who writes, Suricata a guard who shouts at known patterns, and many environments run both.",
      "A Suricata rule reads like a sentence: alert http any any -> any any, then a message, required content, and an ID. A training example: alert on an HTTP request containing a suspicious path in your lab. Community rules such as ET Open hold thousands of updated signatures, treated like Sigma rules: read, tested, tuned — never all enabled blindly to drown in policy alerts and noise.",
      "When content encrypts, patterns remain: exfiltration is unusually huge outbound volume from a device or to a new destination; command and control (C2) is small regular periodic connections like clock ticks to an external address; DNS tunnelling hides data in many long strange domain questions. Pattern detection needs a baseline of normal behaviour to compare against, or every backup becomes exfiltration and every software update becomes C2.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اقرأ سجل اتصالات Zeek واستخرج نمطًا",
          en: "From zero: read a Zeek connection log and extract a pattern",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: أسطر conn.log تجريبية مبسطة بحقول مفصولة بمسافات: وقت وجهاز ووجهة وبايتات صادرة. (1) نحلل كل سطر. (2) نجمع الصادر لكل جهاز. (3) ننبّه من تجاوز عتبة حجم. غيّر بايتات جهاز وشغّل مجددًا. في Zeek الحقيقي الحقول مفصولة بعلامات جدولة ولها ترويسة تعرّفها، والمنطق نفسه.",
            "سؤال تحقيق يرافق كل حجم ضخم: وجهة معروفة لنسخ احتياطي أم جديدة؟ ساعة مجدولة أم فجر؟ عملية على الجهاز تؤكدها Sysmon؟ شاهدا شبكة وجهاز معًا حكم أقوى من أي منهما وحده.",
          ],
          en: [
            "A small working example: simplified sample conn.log lines with space-separated fields: time, device, destination, outbound bytes. (1) Parse each line. (2) Sum outbound per device. (3) Alert whoever crosses a volume threshold. Change one device's bytes and rerun. Real Zeek fields are tab-separated with a defining header; the logic is identical.",
            "An investigation question accompanies every huge volume: known backup destination or new? Scheduled hour or dawn? A device process confirming via Sysmon? Network and device witnesses together judge stronger than either alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحليل conn.log تجريبي: حجم صادر لكل جهاز وعتبة تسريب\nlines = [\n    "09:00 WS-114 203.0.113.50 45000",\n    "09:05 WS-114 203.0.113.50 520000000",  # صادر ضخم مفاجئ\n    "09:10 SRV-BACKUP 10.0.0.20 900000000",  # نسخ احتياطي داخلي معروف\n    "09:15 WS-120 198.51.100.8 30000",\n]\nfrom collections import defaultdict\noutbound = defaultdict(int)\ndestinations = {}\nfor line in lines:\n    _, device, dest, nbytes = line.split()\n    outbound[device] += int(nbytes)\n    destinations[device] = dest\nfor device, total in sorted(outbound.items()):\n    print(device, total, "->", destinations[device])\n    if total > 100_000_000 and not destinations[device].startswith("10."):\n        print(f"ALERT possible-exfiltration device={device}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أربعة اتصالات تجريبية. (2) جمع الصادر لكل جهاز وتذكر وجهته. (3) تنبيه من تجاوز مئة ميغابايت لوجهة خارجية: محطة عمل واحدة، بينما خادم النسخ الاحتياطي الداخلي الأضخم لا يُنبَّه بفضل سياق الوجهة الداخلية.",
            en: "Line by line: (1) four sample connections. (2) sum outbound per device, remember destination. (3) alert over 100 MB to an external destination: one workstation, while the larger internal backup server does not alert thanks to internal-destination context.",
          },
          expectedOutput:
            "SRV-BACKUP 900000000 -> 10.0.0.20\nWS-114 520045000 -> 203.0.113.50\nALERT possible-exfiltration device=WS-114\nWS-120 30000 -> 198.51.100.8",
        },
      },
      {
        title: {
          ar: "قاعدة Suricata وتنبيهها",
          en: "A Suricata rule and its alert",
        },
        paragraphs: {
          ar: [
            'قاعدة تدريبية لمختبرك: alert http $HOME_NET any -> $EXTERNAL_NET any (msg:"Lab suspicious path"; content:"/lab-malware-test"; sid:1000001; rev:1;) ومعناها: نبّه عند طلب HTTP من شبكتك لخارجها يحتوي هذا المسار، برسالة ومعرّف قاعدة sid. في مختبر معزول ولّد طلبًا لهذا المسار من جهازك التجريبي واقرأ تنبيه fast.log أو eve.json وهو سجل Suricata المنظم بصيغة JSON.',
            "ضبط Suricata يشبه ضبط Sigma: قواعد سياسات صاخبة تُعطّل أو تخفض، واستثناءات لوجهات معروفة، ومراجعة أسبوعية لأعلى القواعد ضجيجًا. توقيع معروف يصيد معروفًا؛ سلوك جديد يحتاج Zeek وأنماطك الخاصة بجانبه.",
          ],
          en: [
            'A training rule for your lab: alert http $HOME_NET any -> $EXTERNAL_NET any (msg:"Lab suspicious path"; content:"/lab-malware-test"; sid:1000001; rev:1;) — alert on an HTTP request from your network outward containing this path, with message and rule ID sid. In an isolated lab, generate a request to this path from your test device and read the alert in fast.log or eve.json, Suricata\'s structured JSON log.',
            "Tuning Suricata resembles tuning Sigma: noisy policy rules disabled or lowered, exceptions for known destinations, weekly review of top noisy rules. A known signature catches the known; new behaviour needs Zeek and your own patterns beside it.",
          ],
        },
        table: {
          title: {
            ar: "قرار: Zeek أم Suricata أم كلاهما؟",
            en: "Decision: Zeek, Suricata, or both?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحقيق تاريخي: من كلّم هذا العنوان الشهر الماضي؟",
                "Zeek بسجلاته المنظمة",
                "بيانات محادثات نظيفة قابلة للبحث والربط",
              ],
              cellsEn: [
                "Historical investigation: who talked to this address last month?",
                "Zeek structured logs",
                "Clean searchable conversation data",
              ],
            },
            {
              cellsAr: [
                "تنبيه فوري عند توقيع هجوم معروف",
                "Suricata بقواعد توقيع",
                "مطابقة لحظية وتنبيه عند النمط المعروف",
              ],
              cellsEn: [
                "Immediate alert on a known attack signature",
                "Suricata signature rules",
                "Real-time matching and alerting on known patterns",
              ],
            },
            {
              cellsAr: [
                "كشف تسريب بأنماط حجم خاصة ببيئتك",
                "Zeek + قواعدك في SIEM",
                "خط أساسك أنت لا توقيع عام جاهز",
              ],
              cellsEn: [
                "Exfiltration detection by your environment's volume patterns",
                "Zeek plus your SIEM rules",
                "Your baseline, not a generic ready signature",
              ],
            },
            {
              cellsAr: [
                "بيئة ناضجة بموارد تشغيل كافية",
                "كلاهما معًا",
                "شاهد يدوّن وحارس يصرخ يكملان بعضهما",
              ],
              cellsEn: [
                "Mature environment with operating resources",
                "Both together",
                "Witness who writes and guard who shouts complete each other",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دورية القيادة والتحكم وخط الأساس",
          en: "C2 periodicity and the baseline",
        },
        paragraphs: {
          ar: [
            "اتصال صغير كل ستين ثانية بالضبط لعنوان خارجي نمط آلة لا إنسان؛ البشر عشوائيون والبرمجيات الخبيثة منضبطة غالبًا. قياس انتظام الفواصل بين اتصالات جهاز ووجهة واحدة كشف سلوكي قوي، مع حذر برامج شرعية دورية: تحديثات ومراقبة ونبضات خدمات معروفة تُستثنى بسياق وجهة وعملية.",
            "خط الأساس يبنى من أسابيع سلوك طبيعي موثق: وجهات كل خادم المعتادة، وأحجام محطات العمل اليومية، وساعات النسخ الاحتياطي. بلا خط أساس كل نمط مريب وكل تنبيه رأي.",
          ],
          en: [
            "A small connection every exactly sixty seconds to an external address is a machine pattern, not human; humans are random, malware often disciplined. Measuring interval regularity between one device and one destination is strong behavioural detection, with caution for legitimate periodic software: updates, monitoring, known service heartbeats excepted by destination and process context.",
            "A baseline builds from weeks of documented normal behaviour: each server's usual destinations, workstations' daily volumes, backup hours. Without a baseline every pattern is suspicious and every alert is opinion.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الوجهة الجديدة أثمن من الحجم وحده",
            en: "A new destination beats volume alone",
          },
          body: {
            ar: "حجم ضخم لوجهة معروفة مجدولة أقل إثارة من حجم متوسط لوجهة لم يرها الجهاز قط؛ الجدة سياق كشف قوي.",
            en: "Huge volume to a known scheduled destination excites less than medium volume to a destination the device never saw; novelty is strong detection context.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تفعيل كل قواعد التوقيع عمياء",
          en: "Enabling all signature rules blindly",
        },
        body: {
          ar: "آلاف تنبيهات سياسات وضجيج تدفن الحقيقي؛ فعّل بمجموعات واختبر واضبط أسبوعيًا.",
          en: "Thousands of policy and noise alerts bury the true; enable in groups, test, tune weekly.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حجم ضخم يعني تسريبًا دائمًا",
          en: "Huge volume always means exfiltration",
        },
        body: {
          ar: "نسخ احتياطي وتحديثات ومزامنة سحابية أحجام شرعية؛ الوجهة والجدولة والعملية سياق الحكم.",
          en: "Backup, updates, and cloud sync are legitimate volumes; destination, schedule, and process are the judging context.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "اكشف دورية مشبوهة", en: "Detect suspicious periodicity" },
        prompt: {
          ar: "فواصل اتصال بالثواني: 60،61،59،60. احسب متوسطها وانحرافها واصدر حكمًا ببرنامج.",
          en: "Connection intervals in seconds: 60, 61, 59, 60. Compute mean and deviation and issue a program verdict.",
        },
        solution: {
          language: "python",
          code: '# دورية اتصالات: فواصل منتظمة كدقات ساعة\nimport statistics\nintervals = [60, 61, 59, 60]\nmean = statistics.mean(intervals)\nstdev = statistics.pstdev(intervals)\nprint(f"mean={mean:.1f}s stdev={stdev:.2f}s")\nif stdev < 2:\n    print("ALERT possible-C2 beaconing: verify destination and process")',
          explanation: {
            ar: "انحراف أقل من ثانيتين انتظام آلي مريب؛ التحقق من الوجهة والعملية يفرّق نبض خدمة شرعية عن قيادة وتحكم.",
            en: "Deviation under two seconds is suspicious machine regularity; destination and process verification separates legitimate heartbeat from C2.",
          },
        },
      },
      {
        title: { ar: "اكتب قاعدة Suricata", en: "Write a Suricata rule" },
        prompt: {
          ar: "اكتب قاعدة تنبّه عند استعلام DNS لنطاق مختبر تجريبي تختاره، واشرح أجزاءها.",
          en: "Write a rule alerting on a DNS query for a lab test domain you choose, and explain its parts.",
        },
        solution: {
          language: "text",
          code: 'alert dns $HOME_NET any -> any any (msg:"Lab test domain query"; dns.query; content:"lab-test.example"; sid:1000002; rev:1;)\n# alert فعل التنبيه، dns البروتوكول، من شبكتنا لأي وجهة، محتوى الاستعلام، معرّف قاعدة فريد',
          explanation: {
            ar: "القاعدة تصيد استعلام نطاق مختبرك التجريبي فقط؛ توليده في شبكة معزولة يثبت سلسلة كشف الشبكة بأمان.",
            en: "The rule catches only your lab test domain query; generating it in an isolated network safely proves the network detection chain.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Zeek شاهد يدوّن محادثات منظمة، وSuricata حارس يصرخ عند توقيع معروف.",
      "سجلات conn وdns وssl تجيب من كلّم من ومتى وكم وبأي اسم.",
      "تسريب وقيادة وتحكم أنماط حجم ودورية ووجهة جديدة لا محتوى مشفر.",
      "خط أساس سلوك طبيعي شرط كشف أنماط بلا صراخ على الشرعي.",
    ],
    takeawaysEn: [
      "Zeek is a witness writing structured conversations; Suricata a guard shouting at known signatures.",
      "conn, dns, and ssl logs answer who talked to whom, when, how much, by what name.",
      "Exfiltration and C2 are volume, periodicity, and new-destination patterns, not encrypted content.",
      "A normal-behaviour baseline is required for pattern detection without screaming at the legitimate.",
    ],
    glossary: [
      {
        term: "Zeek",
        termAr: "زيك",
        definition: {
          ar: "مراقب شبكة يحول الحركة إلى سجلات محادثات منظمة قابلة للتحليل.",
          en: "Network monitor turning traffic into structured conversation logs for analysis.",
        },
      },
      {
        term: "Suricata",
        termAr: "سوريكاتا",
        definition: {
          ar: "نظام كشف تسلل يطابق الحركة بقواعد توقيع ويطلق تنبيهات.",
          en: "Intrusion detection system matching traffic to signature rules and alerting.",
        },
      },
      {
        term: "IDS",
        termAr: "نظام كشف التسلل",
        definition: {
          ar: "نظام يرصد أنماط هجوم شبكية وينبّه، دون حجب افتراضيًا.",
          en: "A system detecting network attack patterns and alerting, without blocking by default.",
        },
      },
      {
        term: "C2",
        termAr: "القيادة والتحكم",
        definition: {
          ar: "قناة يتلقى عبرها جهاز مصاب أوامر المهاجم ويرسل نتائجها.",
          en: "Channel through which an infected device receives attacker commands and sends results.",
        },
      },
      {
        term: "Baseline",
        termAr: "خط الأساس",
        definition: {
          ar: "وصف موثق للسلوك الطبيعي تقارن به الانحرافات المريبة.",
          en: "Documented normal behaviour against which suspicious deviations compare.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: كشف دورية وحجم من سجل اتصالات تجريبي\n# python3 network_patterns.py\nimport statistics\nfrom collections import defaultdict\nconnections = [\n    ("WS-114", "203.0.113.50", 0, 1200), ("WS-114", "203.0.113.50", 60, 1100),\n    ("WS-114", "203.0.113.50", 121, 1300), ("WS-114", "203.0.113.50", 180, 1150),\n    ("WS-120", "198.51.100.8", 0, 45000), ("WS-120", "198.51.100.8", 900, 30000),\n]\nby_pair = defaultdict(list)\nfor device, dest, t, _ in connections:\n    by_pair[(device, dest)].append(t)\nfor (device, dest), times in by_pair.items():\n    if len(times) >= 4:\n        intervals = [b - a for a, b in zip(times, times[1:])]\n        print(device, dest, "intervals", intervals,\n              "stdev", round(statistics.pstdev(intervals), 2))',
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين Zeek وSuricata؟",
        questionEn: "What is the core Zeek versus Suricata difference?",
        optionsAr: [
          "Zeek يدوّن محادثات منظمة وSuricata ينبّه عند توقيعات",
          "Zeek جدار حماية وSuricata برنامج نسخ احتياطي",
          "لا فرق، اسمان تجاريان لمنتج واحد متماثل",
          "Zeek للأجهزة فقط وSuricata للهواتف فقط دائمًا عند الاعتماد على الانطباع الأول وحده دائمًا",
        ],
        optionsEn: [
          "Zeek writes structured conversations; Suricata alerts on signatures",
          "Zeek is a firewall and Suricata is backup software",
          "No difference; two trade names for one identical product",
          "Zeek is only for devices, Suricata only for phones, always when relying on first impression alone, always",
        ],
        answer: 0,
        explanationAr: "شاهد يدوّن مقابل حارس يصرخ عند نمط معروف.",
        explanationEn:
          "Witness who writes versus guard who shouts at known patterns.",
      },
      {
        questionAr: "أي سجل Zeek يلخص كل محادثة بحجمها ومدتها؟",
        questionEn:
          "Which Zeek log summarizes each conversation with volume and duration?",
        optionsAr: [
          "dns.log",
          "conn.log",
          "ssl.log",
          "http.log — خيار مطروح للفحص والتحقق",
        ],
        optionsEn: [
          "dns.log",
          "conn.log",
          "ssl.log",
          "http.log — an option to examine and verify",
        ],
        answer: 1,
        explanationAr: "conn.log ملخص المحادثات الأساسي في Zeek.",
        explanationEn: "conn.log is Zeek's core conversation summary.",
      },
      {
        questionAr:
          "اتصالات صغيرة كل ستين ثانية بالضبط لوجهة خارجية جديدة. النمط؟",
        questionEn:
          "Small connections every exactly sixty seconds to a new external destination. Pattern?",
        optionsAr: [
          "نسخ احتياطي ليلي مجدول معروف الوجهة",
          "تحديث نظام تشغيل من نطاق الشركة الرسمي بحسب ما تقوله الواجهة في لحظتها الأولى",
          "قيادة وتحكم محتملة بدورية آلية منتظمة",
          "تصفح بشري عشوائي لمواقع أخبار متعددة",
        ],
        optionsEn: [
          "Scheduled known-destination nightly backup",
          "Operating-system update from the official company domain according to what the interface says at first glance",
          "Possible command and control with regular machine periodicity",
          "Random human browsing of multiple news sites",
        ],
        answer: 2,
        explanationAr:
          "الدورية المنتظمة والوجهة الجديدة نمط قيادة وتحكم محتمل.",
        explanationEn:
          "Regular periodicity plus new destination is a possible C2 pattern.",
      },
      {
        questionAr: "لماذا خط الأساس شرط كشف الأنماط؟",
        questionEn: "Why is a baseline required for pattern detection?",
        optionsAr: [
          "لأنه يلغي الحاجة لأي سجلات شبكية أصلًا",
          "لأنه يشفر حركة الشبكة تلقائيًا بالكامل",
          "لأنه يمنع المهاجم من الاتصال نهائيًا دائمًا دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "بدونه كل حجم شرعي يبدو تسريبًا مريبًا",
        ],
        optionsEn: [
          "Because it eliminates needing any network logs at all",
          "Because it automatically encrypts all network traffic",
          "Because it permanently prevents attacker connection always with no need to check extra data or context ever",
          "Without it, every legitimate volume looks like suspicious exfiltration",
        ],
        answer: 3,
        explanationAr: "المقارنة بسلوك طبيعي موثق تميز الانحراف الحقيقي.",
        explanationEn:
          "Comparison with documented normal behaviour distinguishes real deviation.",
      },
    ],
  },
];
