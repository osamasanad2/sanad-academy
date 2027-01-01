import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "ssh-secure-remote-management",
    titleAr: "إدارة آمنة عن بُعد بـSSH: مفاتيح RSA وخطوط VTY وإلغاء Telnet",
    titleEn:
      "Secure remote management with SSH: RSA keys, VTY lines, and abolishing Telnet",
    summaryAr:
      "نغلق باب إدارة مكشوف: Telnet نص صريح مقابل SSH مشفر، توليد مفاتيح RSA واسم نطاق ومستخدم محلي، خطوط VTY بـtransport input ssh وACL مصادر، مهلات وحدود محاولات، والتحقق جلسات وبصمة مضيف.",
    summaryEn:
      "Closing exposed management door: plaintext Telnet vs encrypted SSH, RSA keys, domain/local user, VTY transport input ssh/source ACL, timeouts/attempt limits, verifying sessions/host fingerprint.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc4251",
    prerequisitesAr: ["دروس CLI وكلمات مرور سابقة وACL أمن يعمقها."],
    prerequisitesEn: ["CLI/password lessons; security ACL deepens."],
    objectivesAr: [
      "المقارنة Telnet وSSH أمنيًا.",
      "تهيئة SSH كاملة مفاتيح ومستخدم وVTY.",
      "تقييد مصادر إدارة ACL ومهلات ومحاولات.",
      "التحقق بصمة مضيف وجلسات نشطة.",
      "تشخيص رفض SSH أسبابًا مرتبة.",
    ],
    objectivesEn: [
      "Compare Telnet/SSH security.",
      "Configure complete SSH keys/user/VTY.",
      "Restrict management ACL/timeouts/attempts.",
      "Verify host fingerprint/active sessions.",
      "Diagnose SSH refusal ordered causes.",
    ],
    explanationAr: [
      "Telnet اسم وكلمة وأوامر نص صريح يقرأه متنصت طريق ممنوع إنتاج حديث. SSH يشفر جلسة كاملة يصادق جهازًا مفتاح مضيف وبصمة تتحقق أول اتصال ومستخدمًا كلمة/مفتاح. إدارة بلا SSH شبكة حقيقية إهمال لا اختيار.",
      "متطلبات IOS SSH: اسم مضيف غير افتراضي ونطاق ومفاتيح RSA ‏2048 بت على الأقل ومستخدم محلي امتياز/AAA وVTY login local وtransport input ssh فقط. غياب عنصر يرفض أو يعرض Telnet بديلًا خطرًا.",
      "تصليب خطوط: ACL مصادر خادم إدارة وشبكة مهندسين فقط ومهلة خمول exec-timeout وحد محاولات وإغلاق مؤقت فشل متكرر ولافتة وامتياز أقل دور. وحدة تحكم فيزيائية ملاذ انقطاع شبكة إدارة.",
      "بصمة مفتاح مضيف تتغير إعادة توليد مفاتيح/استبدال جهاز؛ تحقق قناة موثوقة قبل قبول وتغير مفاجئ بلا سبب إنذار وسيط محتمل لا نقرة قبول عمياء.",
    ],
    explanationEn: [
      "Telnet username/password/commands plaintext eavesdropper reads forbidden modern production. SSH encrypts full session, authenticates device host key/fingerprint first connection and user password/key. Management without SSH real network negligence not choice.",
      "IOS SSH requirements: non-default hostname/domain, RSA keys at least 2048 bits, local privileged user/AAA, VTY login local transport input ssh only. Missing element refuses or dangerously offers Telnet.",
      "Line hardening: source ACL management server/engineer network only, exec-timeout idle, attempt limits temporary lockout repeated failure, banner, least privilege role. Physical console refuge management-network outage.",
      "Host fingerprint changes key regeneration/device replacement; verify trusted channel before accepting, sudden unexplained change possible intermediary warning not blind accept click.",
    ],
    sections: [
      {
        title: { ar: "SSH شركة مصلّب", en: "Hardened company SSH" },
        paragraphs: {
          ar: [
            "HQ-R1 اسم ونطاق ومفاتيح 2048 ومستخدم مهندس امتياز كلمة قوية وSSH إصدار 2 فقط وVTY مصدر مقيد مهلة ومحاولات. كلمات مثال تعليمية تستبدل مدير أسرار إنتاجًا.",
            "اختبر خادم إدارة ومصدر غير مسموح: أول يدخل ثانٍ يرفض قبل مصادقة. اختبار رفض نصف إثبات تصليب.",
          ],
          en: [
            "HQ-R1 hostname/domain/2048 keys/privileged engineer strong password/SSHv2 only/VTY restricted source timeout/attempts. Example passwords teaching replaced secrets manager production.",
            "Test management server/disallowed source: first enters second refuses pre-auth. Refusal test half hardening proof.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# hostname HQ-R1\nHQ-R1(config)# ip domain name sanad.local\nHQ-R1(config)# crypto key generate rsa modulus 2048\nHQ-R1(config)# username engineer privilege 15 secret ****\nHQ-R1(config)# ip ssh version 2\nHQ-R1(config)# ip ssh time-out 60\nHQ-R1(config)# ip ssh authentication-retries 3\nHQ-R1(config)# access-list 10 permit 192.168.10.140\nHQ-R1(config)# access-list 10 permit 192.168.10.192 0.0.0.63\nHQ-R1(config)# line vty 0 4\nHQ-R1(config-line)# login local\nHQ-R1(config-line)# transport input ssh\nHQ-R1(config-line)# access-class 10 in\nHQ-R1(config-line)# exec-timeout 10 0\nHQ-R1# show ip ssh\nHQ-R1# show users",
          expectedOutput: "show ip ssh ← SSH Enabled - version 2.0\nدخول SSH من 192.168.10.140 أو شبكة الإدارة فقط\nTelnet مرفوض (transport input ssh فقط)",
          explanation: {
            ar: "SSHv2 مفاتيح مصدر مقيد مهلة ومحاولات.",
            en: "SSHv2 keys restricted source timeout/attempts.",
          },
        },
        table: {
          title: {
            ar: "قرار: قناة إدارة؟",
            en: "Decision: management channel?",
          },
          headers: {
            ar: ["قناة", "تشفير", "حكم"],
            en: ["Channel", "Encryption", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["Telnet", "نص صريح", "ممنوع إنتاجيًا"],
              cellsEn: ["Telnet", "Plaintext", "Forbidden production"],
            },
            {
              cellsAr: ["SSHv2 مفتاح", "مشفر مصادق", "قياسي إنتاجي"],
              cellsEn: [
                "SSHv2 key",
                "Encrypted authenticated",
                "Production standard",
              ],
            },
            {
              cellsAr: ["وحدة تحكم فيزيائية", "محلي مباشر", "ملاذ طوارئ مضبوط"],
              cellsEn: [
                "Physical console",
                "Direct local",
                "Controlled emergency refuge",
              ],
            },
            {
              cellsAr: ["ويب HTTP", "نص صريح", "ممنوع HTTPS فقط لزم"],
              cellsEn: [
                "HTTP web",
                "Plaintext",
                "Forbidden HTTPS only if needed",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: transport input ssh فقط",
            en: "Tip: transport input ssh only",
          },
          body: {
            ar: "only تحذف Telnet بابًا لا تفضل SSH فقط.",
            en: "Only removes Telnet door not merely prefers SSH.",
          },
        },
      },
      {
        title: { ar: "تشخيص رفض SSH", en: "Diagnosing SSH refusal" },
        paragraphs: {
          ar: [
            "ترتيب: جهاز يصل ping؟ منفذ 22 مفتوح مصدر مسموح ACL؟ مفاتيح RSA وSSH مفعّل show ip ssh؟ مستخدم وكلمة وامتياز؟ VTY login local وtransport ssh؟ كل سؤال يستبعد طبقة شبكة لمصادقة.",
            "رفض فوري قبل مصادقة ACL/transport/لا SSH وطلب كلمة ثم رفض مصادقة وبصمة متغيرة مفاتيح/جهاز/وسيط.",
          ],
          en: [
            "Order: ping reachable? Port 22 open source ACL allowed? RSA keys/SSH enabled show ip ssh? User/password/privilege? VTY login local transport ssh? Each excludes layer network-auth.",
            "Instant pre-auth refusal ACL/transport/no SSH; password then refusal authentication; changed fingerprint keys/device/intermediary.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip ssh\nSSH Enabled - version 2.0\nAuthentication timeout: 60 secs; Authentication retries: 3\nHQ-R1# show running-config | section line vty",
          expectedOutput: "SSH Enabled - version 2.0\nAuthentication timeout: 60 secs; Authentication retries: 3\nوتهيئة VTY تظهر login local وtransport input ssh وaccess-class 10 in",
          explanation: {
            ar: "حالة SSH وتهيئة VTY فحصين.",
            en: "SSH state VTY config two checks.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بصمة متغيرة بلا سبب",
            en: "Warning: unexplained fingerprint change",
          },
          body: {
            ar: "لا تقبل عمياء تحقق قناة موثوقة إعادة توليد/استبدال.",
            en: "Never blind accept verify trusted regeneration/replacement.",
          },
        },
      },
      {
        title: {
          ar: "امتياز أقل وأدوار إدارة",
          en: "Least privilege management roles",
        },
        paragraphs: {
          ar: [
            "مهندس امتياز كامل ومراقب قراءة فقط ومقاول مؤقت حساب منتهٍ مصدر مقيد وقت محدد. admin مشترك واحد يلغي مساءلة؛ كل إنسان حساب وسجل دخول.",
            "AAA مركزي RADIUS/TACACS+ وحدة أمن يعمق مصادقة وتفويض ومحاسبة مركزية بدل محليين مبعثرين.",
          ],
          en: [
            "Engineer full privilege, monitor read-only, temporary contractor expiring restricted source/time. One shared admin abolishes accountability; each human account/login record.",
            "Central AAA RADIUS/TACACS+ security unit deepens centralized authentication/authorization/accounting vs scattered locals.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "username engineer privilege 15 secret ****\nusername monitor privilege 1 secret ****\n! Shared admin forbidden - accountability per human",
          expectedOutput: "engineer بامتياز 15 (تهيئة كاملة)\nmonitor بامتياز 1 (عرض فقط، لا تهيئة)\nولا حساب admin مشترك بين البشر",
          explanation: {
            ar: "أدوار امتياز متفاوت حساب كل إنسان.",
            en: "Differentiated roles account per human.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وحدة تحكم ملاذ لا باب مفتوح",
            en: "Note: console refuge not open door",
          },
          body: {
            ar: "كلمة وحدة تحكم ومهلة وموقع فيزيائي مضبوط إدارة.",
            en: "Console password/timeout/controlled physical location management.",
          },
        },
      },
      {
        title: {
          ar: "قائمة إغلاق Telnet والتحول الآمن خطوة خطوة",
          en: "Closing Telnet and switching safely, step by step",
        },
        paragraphs: {
          ar: [
            "Telnet يرسل كلمة المرور نصًا واضحًا يقرأه أي متنصت على الطريق، فإبقاؤه مفتوحًا بجانب SSH يلغي فائدة التشفير. التحول الآمن بترتيب لا يقفز: اسم مضيف ونطاق، توليد مفاتيح RSA بحجم كافٍ، مستخدم محلي بسر قوي أو AAA مركزي، خطوط VTY تقبل SSH فقط، ثم اختبار جلسة SSH جديدة قبل إغلاق جلستك الحالية حتى لا تحبس نفسك خارج الجهاز. في الكود قائمة فحص بسيطة؛ بند فاشل واحد يعني إدارة غير آمنة مهما بدا الباقي جيدًا.",
            "وتشخيص رفض SSH بأسئلة مرتبة: هل يصل المنفذ 22؟ هل المفاتيح مولدة؟ هل خطوط VTY تسمح بـSSH؟ هل المستخدم موجود وسره صحيح؟ وهل إصدار SSH متوافق؟ وقيّد الإدارة بشبكة إدارة وقائمة وصول على VTY، فلا يدير الجهاز إلا من عناوين معلومة، وفعّل تسجيل دخول وخروج لتدقيق. إدارة آمنة ليست بروتوكولًا فقط؛ هي من يصل، وبأي إثبات، ومن أين، وبأي سجل.",
          ],
          en: [
            "Telnet sends the password as clear text any eavesdropper on the path reads, so leaving it open beside SSH cancels encryption's benefit. Safe switching in an order that does not jump: hostname and domain, generating RSA keys of sufficient size, a local user with strong secret or central AAA, VTY lines accepting SSH only, then testing a new SSH session before closing your current one so you do not lock yourself out of the device. The code's simple checklist: one failed item means insecure management however good the rest looks.",
            "Diagnosing SSH refusal with ordered questions: is port 22 reachable? Are keys generated? Do VTY lines allow SSH? Does the user exist with correct secret? Is the SSH version compatible? Restrict management to a management network with an access list on VTY, so only known addresses manage the device, and enable login/logout logging for audit. Secure management is not only a protocol; it is who reaches, with what proof, from where, and with what record.",
          ],
        },
        code: {
          language: "python",
          snippet: "checks = {\n    \"hostname + domain set\": True,\n    \"RSA keys generated (>=2048) \": True,\n    \"VTY transport ssh only\": True,\n    \"Telnet disabled\": False,\n    \"management ACL on VTY\": True,\n    \"new SSH session tested before closing old\": True,\n}\nfor name, ok in checks.items():\n    print((\"PASS\" if ok else \"FAIL\"), name)\nprint(\"verdict:\", \"secure\" if all(checks.values()) else \"NOT secure yet\")",
          explanation: {
            ar: "قائمة فحص واحدة تكشف أن Telnet المفتوح وحده يبقي الإدارة غير آمنة رغم سلامة بقية البنود.",
            en: "One checklist reveals that open Telnet alone keeps management insecure despite all other items passing.",
          },
          expectedOutput: "PASS hostname + domain set\nPASS RSA keys generated (>=2048) \nPASS VTY transport ssh only\nFAIL Telnet disabled\nPASS management ACL on VTY\nPASS new SSH session tested before closing old\nverdict: NOT secure yet",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: transport telnet ssh معًا",
          en: "Mistake: transport telnet ssh together",
        },
        body: {
          ar: "باب نص صريح مفتوح جانب مشفر.",
          en: "Plaintext door open beside encrypted.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: VTY بلا ACL مصادر",
          en: "Mistake: VTY no source ACL",
        },
        body: {
          ar: "كل شبكة تجرب كلمات إدارة.",
          en: "Whole network tries management passwords.",
        },
      },
      {
        kind: "note",
        title: { ar: "خطأ: مفاتيح 512 قديمة", en: "Mistake: old 512-bit keys" },
        body: {
          ar: "ضعيفة حديثًا 2048 حد أدنى عملي.",
          en: "Weak today 2048 practical minimum.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: SSH محوّل توزيع",
          en: "Exercise: distribution switch SSH",
        },
        prompt: {
          ar: "هيئ HQ-DSW1 SSH اسمًا ونطاقًا ومفاتيح 2048 ومستخدم مهندس وVTY مقيدة خادم إدارة 192.168.10.140 مهلة 5 دقائق وتحقق.",
          en: "Configure HQ-DSW1 SSH hostname/domain/2048 keys/engineer/VTY restricted management 192.168.10.140 5-min timeout verify.",
        },
        requirements: {
          ar: ["SSHv2 وtransport ssh فقط.", "اختبار رفض غريب مذكور."],
          en: ["SSHv2 transport ssh only.", "Foreign refusal test stated."],
        },
        hint: {
          ar: "ACL قياسية مضيف واحد خادم.",
          en: "Standard ACL single host server.",
        },
        solution: {
          language: "text",
          code: "hostname HQ-DSW1\nip domain name sanad.local\ncrypto key generate rsa modulus 2048\nusername engineer privilege 15 secret ****\nip ssh version 2\naccess-list 10 permit host 192.168.10.140\nline vty 0 4\n login local\n transport input ssh\n access-class 10 in\n exec-timeout 5 0\nshow ip ssh",
          explanation: {
            ar: "SSH مصلّب مصدر وحيد مهلة قصيرة.",
            en: "Hardened SSH single source short timeout.",
          },
        },
      },
      {
        title: { ar: "تمرين: رفض فوري", en: "Exercise: instant refusal" },
        prompt: {
          ar: "SSH يرفض فورًا قبل كلمة شبكة مهندسين وينجح خادم إدارة. متهم أرجح وفحص وإصلاح إن خطأ.",
          en: "SSH instant pre-password refusal engineer network succeeds management server. Likeliest culprit/check/fix if unintended.",
        },
        requirements: {
          ar: ["فرّق رفض شبكة مصادقة.", "ACL مصادر مذكورة."],
          en: ["Distinguish network/auth refusal.", "Source ACL mentioned."],
        },
        hint: {
          ar: "نجاح مصدر فشل آخر قبل مصادقة بصمة ACL.",
          en: "One source succeeds another pre-auth fails ACL fingerprint.",
        },
        solution: {
          language: "text",
          code: "Likely VTY access-class permits management only not engineer subnet.\nCheck section line vty + ACL; add engineer subnet if policy intends, retest both.",
          explanation: {
            ar: "رفض قبل مصادقة باب لا كلمة.",
            en: "Pre-auth refusal door not password.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Telnet نص صريح ممنوع SSHv2 قياسي.",
      "اسم ونطاق ومفاتيح 2048 ومستخدم وVTY كاملة.",
      "transport input ssh فقط يحذف Telnet.",
      "ACL مصادر ومهلة ومحاولات تصليب خطوط.",
      "بصمة متغيرة تحقق موثوق لا قبول أعمى.",
    ],
    takeawaysEn: [
      "Telnet plaintext forbidden SSHv2 standard.",
      "Hostname/domain/2048 keys/user/VTY complete.",
      "transport input ssh only removes Telnet.",
      "Source ACL/timeout/attempts harden lines.",
      "Changed fingerprint verify trusted never blind.",
    ],
    glossary: [
      {
        term: "SSH",
        definition: {
          ar: "قشرة آمنة مشفرة إدارة عن بُعد.",
          en: "Secure encrypted shell remote management.",
        },
      },
      {
        term: "VTY",
        definition: {
          ar: "خطوط طرفية افتراضية دخول شبكي.",
          en: "Virtual terminal lines network login.",
        },
      },
      {
        term: "Host Key Fingerprint",
        definition: {
          ar: "بصمة مفتاح مضيف تتحقق أول اتصال.",
          en: "Host fingerprint verified first connection.",
        },
      },
      {
        term: "RSA Keys",
        definition: {
          ar: "مفاتيح تشفير تولد تمكين SSH.",
          en: "Encryption keys generated enable SSH.",
        },
      },
      {
        term: "Access-Class",
        definition: {
          ar: "ACL تقييد مصادر دخول خطوط.",
          en: "ACL restricting line login sources.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA secure SSH\nip domain name sanad.local\ncrypto key generate rsa modulus 2048\nip ssh version 2\nline vty 0 4\n login local\n transport input ssh\nshow ip ssh",
    quiz: [
      {
        questionAr: "Telnet ممنوع إنتاجيًا لأنه:",
        questionEn: "Telnet forbidden production because:",
        optionsAr: [
          "نص صريح يكشف كلمات وأوامر",
          "بطيء",
          "بلا منفذ",
          "يحتاج VLAN",
        ],
        optionsEn: [
          "Plaintext exposes passwords/commands",
          "Slow",
          "Portless",
          "Needs VLAN",
        ],
        answer: 0,
        explanationAr: "متنصت يقرأ كل شيء.",
        explanationEn: "Eavesdropper reads everything.",
      },
      {
        questionAr: "transport input ssh VTY تعني:",
        questionEn: "transport input ssh VTY means:",
        optionsAr: [
          "SSH وTelnet",
          "SSH فقط بلا Telnet",
          "لا دخول",
          "وحدة تحكم فقط",
        ],
        optionsEn: [
          "SSH and Telnet",
          "SSH only no Telnet",
          "No login",
          "Console only",
        ],
        answer: 1,
        explanationAr: "باب واحد مشفر فقط.",
        explanationEn: "One encrypted door only.",
      },
      {
        questionAr: "رفض فوري قبل كلمة مصدر ونجاح آخر غالبًا:",
        questionEn:
          "Instant pre-password refusal one source success another usually:",
        optionsAr: ["كلمة خاطئة", "مفاتيح ضعيفة", "ACL مصادر VTY", "NTP منحرف"],
        optionsEn: [
          "Wrong password",
          "Weak keys",
          "VTY source ACL",
          "NTP skew",
        ],
        answer: 2,
        explanationAr: "باب شبكة قبل مصادقة.",
        explanationEn: "Network door before authentication.",
      },
      {
        questionAr: "متطلبات IOS SSH تشمل:",
        questionEn: "IOS SSH requirements include:",
        optionsAr: [
          "VLAN صوتية فقط",
          "OSPF منطقة 0",
          "NAT ثابت",
          "اسم ونطاق ومفاتيح RSA ومستخدم",
        ],
        optionsEn: [
          "Voice VLAN only",
          "OSPF area 0",
          "Static NAT",
          "Hostname/domain/RSA keys/user",
        ],
        answer: 3,
        explanationAr: "رباعية تمكين SSH أساسية.",
        explanationEn: "Core SSH enablement quartet.",
      },
    ],
  },
];
