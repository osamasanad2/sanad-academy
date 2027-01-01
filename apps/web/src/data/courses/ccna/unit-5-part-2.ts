import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit5Part2Lessons: CourseLesson[] = [
  {
    slug: "wireless-security-vpn",
    titleAr:
      "أمن لاسلكي (Wireless Security) وVPN: WPA2 وWPA3 و802.1X وأنفاق آمنة",
    titleEn:
      "Wireless security and VPN: WPA2, WPA3, 802.1X, and secure tunnels",
    summaryAr:
      "هواء مفتوح يحتاج تشفيرًا ومصادقة قوية: WEP منقرض وWPA2 AES وWPA3 SAE وحماية إطارات إدارة، PSK مقابل مؤسسي 802.1X وRADIUS، وVPN موقع لموقع ووصول بعيد IPsec وSSL وحدود ثقة أنفاق.",
    summaryEn:
      "Open air needs strong encryption/authentication: extinct WEP, WPA2 AES, WPA3 SAE/protected management frames, PSK versus enterprise 802.1X/RADIUS, site-to-site/remote-access IPsec/SSL VPN and tunnel trust limits.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc4301",
    prerequisitesAr: ["دروس WLAN وAAA وACL سابقة."],
    prerequisitesEn: ["Previous WLAN/AAA/ACL lessons."],
    objectivesAr: [
      "مقارنة WEP وWPA2 وWPA3 أمنيًا.",
      "الاختيار PSK ومؤسسي 802.1X بحجم منظمة.",
      "شرح VPN موقع ووصول بعيد IPsec وSSL.",
      "تصميم WLAN موظفين وضيوف وIoT آمنة.",
      "تشخيص مصادقة لاسلكية فاشلة أسبابًا.",
    ],
    objectivesEn: [
      "Compare WEP/WPA2/WPA3 security.",
      "Choose PSK/enterprise 802.1X by organization size.",
      "Explain site/remote VPN IPsec/SSL.",
      "Design secure staff/guest/IoT WLANs.",
      "Diagnose wireless authentication failure causes.",
    ],
    explanationAr: [
      "WEP تشفير مكسور منقرض لا يستعمل أبدًا. WPA2 بـAES-CCMP قوي تشفيرًا، وWPA3 يضيف SAE مصافحة كلمة مقاومة تخمين غير متصل وحماية إطارات إدارة PMF ضد فصل قسري وتشفيرًا أقوى مؤسسيًا. انتقال WPA2/WPA3 مختلط جسر أجهزة قديمة لا هدف دائم.",
      "PSK كلمة مشتركة لكل مستخدمين: بسيطة منزل/مكتب صغير لكن مغادرة موظف تعني تغيير كلمة للجميع وتسربها واسع. مؤسسي 802.1X كل مستخدم/جهاز مصادقة RADIUS وشهادات ومفاتيح جلسة فردية وإلغاء فردي وسياسة VLAN ديناميكية؛ شركة حقيقية تختاره موظفين.",
      "VPN نفق مشفر فوق شبكة غير موثوقة: موقع لموقع Site-to-Site يربط فرعًا بمقر IPsec غالبًا، ووصول بعيد Remote Access موظفًا من منزل IPsec/SSL. تشفير ومصادقة طرفين وسلامة، لكن جهازًا مخترقًا داخل نفق يبقى خطرًا؛ VPN قناة آمنة لا جهاز آمن.",
      "إخفاء SSID وتصفية MAC وهم أمني: SSID يكشف بمسح وMAC ينتحل بسهولة. أمن حقيقي تشفير حديث ومصادقة قوية وتجزئة VLAN وسياسة وتحديث نقاط تحكم ونقاط وصول.",
    ],
    explanationEn: [
      "WEP broken extinct never use. WPA2 AES-CCMP strong encryption; WPA3 adds SAE password handshake offline-guessing resistant, protected management frames anti-deauth, stronger enterprise encryption. WPA2/WPA3 transition bridges old devices not permanent goal.",
      "PSK shared password all users simple home/small office but departure means change everyone, leak broad. Enterprise 802.1X per-user/device RADIUS certificates individual session keys revocation dynamic VLAN policy; real company chooses staff.",
      "VPN encrypted tunnel over untrusted network: site-to-site branch-HQ usually IPsec, remote-access employee home IPsec/SSL. Encryption/peer authentication/integrity, but compromised endpoint inside tunnel remains risk; VPN secure channel not secure device.",
      "Hidden SSID/MAC filtering security illusion: SSID revealed scanning, MAC easily spoofed. Real security modern encryption, strong authentication, VLAN segmentation/policy, controller/AP patching.",
    ],
    sections: [
      {
        title: {
          ar: "WLAN شركة آمنة بجمهور مفصول",
          en: "Secure company WLAN separated audiences",
        },
        paragraphs: {
          ar: [
            "موظفون WPA3 مؤسسي 802.1X شهادات VLAN60، ضيوف WPA3-SAE كلمة دوارة بوابة أسيرة VLAN70 إنترنت فقط، IoT WPA3-SAE كلمة قوية VLAN80 ACL مقيدة خوادم محددة. تحديث WLC/AP وPMF وإلغاء WEP/WPA قديم وTKIP.",
            "شهادات أجهزة مدارة تقلل كلمات وتسربًا، وحسابات ضيوف منتهية وحد سرعة ومدة. لاسلكي آمن نظام هوية وتجزئة لا كلمة طويلة فقط.",
          ],
          en: [
            "Staff WPA3-Enterprise 802.1X certificates VLAN60, guests WPA3-SAE rotating password captive portal VLAN70 internet-only, IoT WPA3-SAE strong password VLAN80 restricted ACL specific servers. Patch WLC/AP, PMF, disable WEP/legacy WPA/TKIP.",
            "Managed device certificates reduce passwords/leaks; guest accounts expiring rate/time limited. Secure wireless identity/segmentation system not merely long password.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "WLAN security plan:\nSanad-Staff  WPA3-Enterprise 802.1X/RADIUS certs -> VLAN60\nSanad-Guest  WPA3-SAE rotating PSK + portal -> VLAN70 internet-only\nSanad-IoT    WPA3-SAE strong PSK -> VLAN80 restricted ACL\nDisable WEP/WPA-TKIP; PMF required where clients support",
          expectedOutput: "Sanad-Staff WPA3-Enterprise بشهادات ← VLAN60\nSanad-Guest WPA3-SAE وبوابة ← VLAN70 إنترنت فقط\nSanad-IoT WPA3-SAE ← VLAN80 بـACL مقيدة\nWEP/WPA-TKIP معطّلة وPMF مطلوب حيث يدعمه العملاء",
          explanation: {
            ar: "أمن لاسلكي جمهور مفصول تشفير ومصادقة حديثة.",
            en: "Audience-separated wireless modern encryption/authentication.",
          },
        },
        table: {
          title: {
            ar: "قرار: PSK أم مؤسسي؟",
            en: "Decision: PSK or enterprise?",
          },
          headers: {
            ar: ["حالة", "اختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منزل/مكتب صغير",
                "WPA3-SAE PSK قوية",
                "بساطة بلا RADIUS",
              ],
              cellsEn: [
                "Home/small office",
                "Strong WPA3-SAE PSK",
                "Simplicity no RADIUS",
              ],
            },
            {
              cellsAr: [
                "موظفو شركة",
                "WPA3 مؤسسي 802.1X",
                "هوية فردية إلغاء وسياسة",
              ],
              cellsEn: [
                "Company staff",
                "WPA3-Enterprise 802.1X",
                "Individual identity/revocation/policy",
              ],
            },
            {
              cellsAr: [
                "ضيوف مؤقتون",
                "SAE دوارة وبوابة",
                "انتهاء وعزل إنترنت",
              ],
              cellsEn: [
                "Temporary guests",
                "Rotating SAE portal",
                "Expiry internet isolation",
              ],
            },
            {
              cellsAr: [
                "IoT بلا 802.1X",
                "SAE قوية VLAN مقيدة",
                "تعويض تجزئة وACL",
              ],
              cellsEn: [
                "IoT no 802.1X",
                "Strong SAE restricted VLAN",
                "Segmentation/ACL compensation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إلغاء فردي معيار مؤسسي",
            en: "Tip: individual revocation enterprise criterion",
          },
          body: {
            ar: "مغادرة شخص لا تغير كلمة شركة كلها في 802.1X.",
            en: "Departure never changes whole company password in 802.1X.",
          },
        },
      },
      {
        title: { ar: "VPN فرع وموظف بعيد", en: "Branch/remote employee VPN" },
        paragraphs: {
          ar: [
            "فرع-مقر IPsec بمصادقة شهادات وتشفير قوي ومسارات أقسام محددة لا كل شبكة افتراضيًا، وموظف بعيد MFA وجهاز مدار وفحص وضع ووصول تطبيقات لازمة فقط. نفق واسع بلا سياسة امتداد سطح هجوم.",
            "انقسام نفق Split Tunnel إنترنت محليًا وشركة عبر VPN أداءً مقابل فحص مركزي كامل؛ قرار سياسة ومراقبة موثق لا افتراض.",
          ],
          en: [
            "Branch-HQ IPsec certificate authentication strong encryption specific department routes not whole network default; remote employee MFA managed device posture check needed apps only. Wide tunnel no policy extends attack surface.",
            "Split tunnel internet local company VPN performance vs full central inspection; documented policy/monitoring decision not assumption.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Site-to-site: Branch-R1 == IPsec certs == HQ-R1 (dept routes only)\nRemote access: Employee device + MFA == SSL/IPsec == apps least privilege\nCompromised endpoint inside tunnel remains risk: EDR + segmentation",
          expectedOutput: "Branch-R1 ═ IPsec بشهادات ═ HQ-R1 لمسارات الأقسام فقط\nموظف بعيد + MFA ═ SSL/IPsec ═ تطبيقات بأقل امتياز",
          explanation: {
            ar: "أنفاق موقع ووصول بعيد سياسة أقل امتياز.",
            en: "Site/remote tunnels least-privilege policy.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: VPN لا يطهّر جهازًا مخترقًا",
            en: "Warning: VPN does not clean compromised device",
          },
          body: {
            ar: "قناة آمنة تحمل حركة جهاز خطر بأمان فقط.",
            en: "Secure channel carries dangerous device traffic securely only.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص مصادقة لاسلكية",
          en: "Wireless authentication diagnosis",
        },
        paragraphs: {
          ar: [
            "فشل ارتباط: كلمة/شهادة، RADIUS لا يرد، وقت جهاز منحرف شهادات، VLAN/سياسة رفض، إشارة ضعيفة/قناة مزدحمة، PMF/انتقال أمن جهاز قديم. سجلات WLC وRADIUS وعميل بترتيب ووقت متزامن تضيق سببًا.",
            "جهاز واحد يفشل وجميع ينجح يعني عميلًا/شهادة/وقتًا، وجميع يفشل يعني WLC/RADIUS/سياسة/تغيير حديث. نطاق أثر أول سؤال تشخيص.",
          ],
          en: [
            "Association failure password/certificate, RADIUS unresponsive, device clock skew certificates, VLAN/policy deny, weak signal/busy channel, PMF/transition old device. WLC/RADIUS/client logs ordered synchronized time narrow cause.",
            "One device fails all succeed client/certificate/time; all fail WLC/RADIUS/policy/recent change. Blast radius first diagnosis question.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Check: WLC client event log -> RADIUS auth log -> cert/clock -> VLAN policy\nOne vs all failing? Recent change? Signal/channel?",
          expectedOutput: "سجل أحداث عميل WLC ← سجل مصادقة RADIUS ← شهادة/ساعة ← سياسة VLAN\nعميل واحد يفشل أم الكل؟ تغيير حديث؟ إشارة/قناة؟",
          explanation: {
            ar: "سجلات ونطاق أثر وتغيير حديث تشخيص لاسلكي.",
            en: "Logs/blast radius/recent change wireless diagnosis.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إخفاء SSID ليس أمنًا",
            en: "Note: hidden SSID not security",
          },
          body: {
            ar: "يكشف بمسح وMAC ينتحل؛ تشفير ومصادقة حقيقيان.",
            en: "Revealed scanning MAC spoofed; encryption/authentication real.",
          },
        },
      },
      {
        title: {
          ar: "شبكتان لاسلكيتان وسياستان: موظف وضيف لا يختلطان",
          en: "Two wireless networks, two policies: employee and guest never mix",
        },
        paragraphs: {
          ar: [
            "تصميم لاسلكي آمن يبدأ بفصل: شبكة موظفين بمصادقة 802.1X وحسابات فردية تُلغى بمغادرة صاحبها، وشبكة ضيوف بكلمة مرور دوّارة معزولة تمامًا عن الداخلية تصل للإنترنت فقط. كلمة مرور مشتركة واحدة للموظفين تتسرب ولا تُلغى لشخص دون إزعاج الجميع. وWPA3 يحسّن تبادل المفاتيح ويقاوم تخمين كلمات ضعيفة، لكنه لا يصلح سياسة فصل غائبة. في الكود فحص سياسة وصول يثبت أن ضيفًا لخادم داخلي مرفوض وموظفًا مسموح.",
            "وVPN وجهان: موقع لموقع يربط فرعًا بمقر كنفق دائم بين موجهين، ووصول بعيد لموظف من منزله بمصادقة فردية وثنائية. في الحالتين تشفير يحمي الطريق لا الطرفين؛ جهاز موظف مصاب داخل النفق خطر داخلي، فقيّد وصول VPN بموارد عمله لا الشبكة كلها، وافحص جهازه قبل الثقة. وتشخيص مصادقة لاسلكية فاشلة بطبقات: إشارة وقناة، ثم مصادقة وخادم RADIUS، ثم عنوان DHCP، ثم سياسة وصول؛ قفز الطبقات يضيّع ساعات.",
          ],
          en: [
            "Secure wireless design starts with separation: an employee network with 802.1X authentication and individual accounts revoked when their owner leaves, and a guest network with a rotating password fully isolated from internal, reaching internet only. One shared employee password leaks and cannot be revoked for one person without disturbing everyone. WPA3 improves key exchange and resists weak-password guessing, but does not fix an absent separation policy. The code's access-policy check proves guest to internal server is denied and employee allowed.",
            "VPN has two faces: site-to-site linking a branch to headquarters as a permanent tunnel between routers, and remote access for an employee from home with individual two-factor authentication. In both, encryption protects the path, not the endpoints; an infected employee device inside the tunnel is an internal danger, so restrict VPN access to their work resources, not the whole network, and check their device before trust. Diagnosing failed wireless authentication by layers: signal and channel, then authentication and RADIUS server, then DHCP address, then access policy; skipping layers wastes hours.",
          ],
        },
        code: {
          language: "python",
          snippet: "policy = {(\"guest-wifi\", \"internet\"): True,\n          (\"guest-wifi\", \"file-server\"): False,\n          (\"employee-wifi\", \"file-server\"): True,\n          (\"vpn-remote\", \"file-server\"): True,\n          (\"vpn-remote\", \"device-management\"): False}\nfor (src, dst), ok in policy.items():\n    print(f\"{src} -> {dst}: {'ALLOW' if ok else 'DENY'}\")",
          explanation: {
            ar: "سياسة وصول صريحة تفصل ضيفًا عن داخلي وتقيد VPN بموارد العمل دون إدارة أجهزة، فتُختبر قبل مهاجم.",
            en: "An explicit access policy separates guest from internal and restricts VPN to work resources without device management, tested before an attacker.",
          },
          expectedOutput: "guest-wifi -> internet: ALLOW\nguest-wifi -> file-server: DENY\nemployee-wifi -> file-server: ALLOW\nvpn-remote -> file-server: ALLOW\nvpn-remote -> device-management: DENY",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: WEP أو TKIP باقٍ توافقًا",
          en: "Mistake: WEP/TKIP remaining compatibility",
        },
        body: {
          ar: "تشفير مكسور/ضعيف يثقب WLAN كاملة.",
          en: "Broken/weak encryption holes whole WLAN.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: PSK موظفين شركة كبيرة",
          en: "Mistake: staff PSK large company",
        },
        body: {
          ar: "تسرب ومغادرة تغيير شامل بلا إلغاء فردي.",
          en: "Leak/departure blanket change no individual revocation.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: VPN واسع بلا سياسة",
          en: "Mistake: wide VPN no policy",
        },
        body: {
          ar: "سطح هجوم ممتد جهاز مخترق داخليًا.",
          en: "Extended attack surface compromised endpoint inside.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم WLAN آمنة",
          en: "Exercise: design secure WLAN",
        },
        prompt: {
          ar: "شركة 80 موظفًا وضيوف وطابعات IoT. SSIDs وتشفير ومصادقة وVLAN وسياسة وإلغاء مغادر لكل جمهور.",
          en: "Company 80 staff guests IoT printers. SSIDs/encryption/authentication/VLAN/policy/departure revocation per audience.",
        },
        requirements: {
          ar: ["مؤسسي موظفين مبرر.", "ضيوف/IoT عزل مقيد."],
          en: [
            "Enterprise staff justified.",
            "Guest/IoT restricted isolation.",
          ],
        },
        hint: {
          ar: "802.1X موظفون SAE ضيوف/IoT VLANs مفصولة.",
          en: "802.1X staff SAE guest/IoT separated VLANs.",
        },
        solution: {
          language: "text",
          code: "Staff WPA3-Ent 802.1X certs VLAN60 individual revoke\nGuest WPA3-SAE rotating portal VLAN70 internet-only expiry\nIoT WPA3-SAE strong VLAN80 ACL printer servers only; PMF/patch WLC-AP",
          explanation: {
            ar: "أمن جمهور مفصول هوية وتجزئة.",
            en: "Audience-separated identity/segmentation security.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختر VPN", en: "Exercise: choose VPN" },
        prompt: {
          ar: "اختر وعلل: فرع دائم مقر، موظف منزل تطبيقات محددة، مورد مؤقت خادم واحد. نوع نفق ومصادقة وسياسة وصول.",
          en: "Choose/justify permanent branch-HQ, home employee specific apps, temporary vendor one server. Tunnel type/authentication/access policy.",
        },
        requirements: {
          ar: ["IPsec موقع ووصول بعيد مميزان.", "أقل امتياز مورد مؤقت."],
          en: [
            "Site IPsec/remote distinguished.",
            "Temporary vendor least privilege.",
          ],
        },
        hint: {
          ar: "موقع IPsec وبعيد MFA مورد منتهٍ مقيد.",
          en: "Site IPsec remote MFA vendor expiring restricted.",
        },
        solution: {
          language: "text",
          code: "Branch site-to-site IPsec certs dept routes\nEmployee remote SSL/IPsec MFA managed least apps\nVendor expiring account MFA one server/port time-boxed logged",
          explanation: {
            ar: "نفق بحسب علاقة وثقة ومدة.",
            en: "Tunnel by relationship/trust/duration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "WEP منقرض WPA2 AES وWPA3 SAE/PMF حديث.",
      "PSK صغير ومؤسسي 802.1X شركة هوية فردية.",
      "VPN قناة آمنة لا جهاز آمن.",
      "إخفاء SSID وMAC وهم لا أمن.",
      "تجزئة وسياسة تكمل تشفير لاسلكي.",
    ],
    takeawaysEn: [
      "WEP extinct WPA2 AES WPA3 SAE/PMF modern.",
      "PSK small enterprise 802.1X company individual identity.",
      "VPN secure channel not secure device.",
      "Hidden SSID/MAC illusion not security.",
      "Segmentation/policy complete wireless encryption.",
    ],
    glossary: [
      {
        term: "WPA3-SAE",
        definition: {
          ar: "مصافحة كلمة WPA3 مقاومة تخمين غير متصل.",
          en: "WPA3 password handshake offline-guessing resistant.",
        },
      },
      {
        term: "802.1X",
        definition: {
          ar: "مصادقة منفذ/لاسلكي هوية فردية RADIUS.",
          en: "Individual identity port/wireless authentication RADIUS.",
        },
      },
      {
        term: "PMF",
        definition: {
          ar: "حماية إطارات إدارة ضد فصل قسري.",
          en: "Protected management frames anti-deauth.",
        },
      },
      {
        term: "IPsec",
        definition: {
          ar: "بروتوكولات نفق مشفر موقع ووصول بعيد.",
          en: "Encrypted tunnel protocols site/remote.",
        },
      },
      {
        term: "Split Tunnel",
        definition: {
          ar: "انقسام نفق إنترنت محلي وشركة VPN.",
          en: "Internet local company VPN split.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA wireless security / VPN\n! Staff WPA3-Enterprise 802.1X VLAN60\n! Guest WPA3-SAE portal VLAN70 internet-only\n! Branch-HQ IPsec certificates, least routes",
    quiz: [
      {
        questionAr: "تشفير لاسلكي منقرض مكسور:",
        questionEn: "Broken extinct wireless encryption:",
        optionsAr: ["WPA3", "WEP", "WPA2 AES", "SAE"],
        optionsEn: ["WPA3", "WEP", "WPA2 AES", "SAE"],
        answer: 1,
        explanationAr: "WEP لا يستعمل أبدًا حديثًا.",
        explanationEn: "WEP never modern use.",
      },
      {
        questionAr: "موظفو شركة مصادقة لاسلكية أفضل:",
        questionEn: "Company staff best wireless authentication:",
        optionsAr: [
          "PSK مشتركة",
          "إخفاء SSID",
          "802.1X مؤسسي فردي",
          "تصفية MAC",
        ],
        optionsEn: [
          "Shared PSK",
          "Hidden SSID",
          "Enterprise 802.1X individual",
          "MAC filtering",
        ],
        answer: 2,
        explanationAr: "هوية وإلغاء وسياسة فردية.",
        explanationEn: "Individual identity/revocation/policy.",
      },
      {
        questionAr: "VPN يعني أمنيًا:",
        questionEn: "VPN security means:",
        optionsAr: [
          "جهاز طرفي آمن حتمًا",
          "بلا مصادقة",
          "إلغاء جدار",
          "قناة مشفرة جهاز مخترق يبقى خطرًا",
        ],
        optionsEn: [
          "Endpoint certainly safe",
          "No authentication",
          "Firewall abolished",
          "Encrypted channel compromised device remains risk",
        ],
        answer: 3,
        explanationAr: "قناة آمنة لا جهاز آمن.",
        explanationEn: "Secure channel not secure device.",
      },
      {
        questionAr: "إخفاء SSID وتصفية MAC:",
        questionEn: "Hidden SSID/MAC filtering:",
        optionsAr: ["وهم يكشف وينتحل", "أمن قوي", "بديل WPA3", "مصادقة مؤسسية"],
        optionsEn: [
          "Illusion revealed/spoofed",
          "Strong security",
          "WPA3 replacement",
          "Enterprise authentication",
        ],
        answer: 0,
        explanationAr: "تشفير ومصادقة حقيقيان فقط.",
        explanationEn: "Only real encryption/authentication.",
      },
    ],
  },
  {
    slug: "security-operations-lab",
    titleAr:
      "مختبر عمليات أمن (Security Operations Lab): سياسة متكاملة وتشخيص هجمات محاكاة",
    titleEn:
      "Security operations lab: integrated policy and simulated attack diagnosis",
    summaryAr:
      "نجمع وحدة الأمن في مختبر شركة واحد: تجزئة وACL وSSH وAAA وSnooping وDAI وWLAN آمن وسجلات ونسخ، سيناريوهات هجوم محاكاة وتشخيص بأدلة، وقائمة جاهزية أمن قبل مشروع ختامي وأتمتة.",
    summaryEn:
      "Combining security unit in one company lab: segmentation/ACL/SSH/AAA/snooping/DAI/secure WLAN/logs/backups, simulated attack scenarios evidence diagnosis, security readiness checklist before capstone/automation.",
    duration: "80 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc4949",
    prerequisitesAr: ["دروس وحدة أمن كاملة سابقة."],
    prerequisitesEn: ["Full previous security unit lessons."],
    objectivesAr: [
      "بناء سياسة أمن متكاملة طبقات شركة.",
      "تشخيص هجمات محاكاة بسجلات وعدادات.",
      "ترتيب استجابة حادث شبكي أولى.",
      "قياس جاهزية أمن بقائمة أدلة.",
      "توثيق استثناءات ومخاطر متبقية.",
    ],
    objectivesEn: [
      "Build integrated layered company security policy.",
      "Diagnose simulated attacks logs/counters.",
      "Order first network incident response.",
      "Measure security readiness evidence checklist.",
      "Document exceptions/residual risks.",
    ],
    explanationAr: [
      "أمن متكامل ليس مجموع أوامر بل سياسة: مناطق ثقة وحركة مسموحة موثقة وهوية إدارة ومراقبة واستجابة ونسخ. كل قاعدة مالك وسبب واختبار وسجل؛ قاعدة بلا مالك عبء مستقبلي وثغرة محتملة.",
      "استجابة أولى: كشف وتأكيد نطاق، احتواء عزل جهاز/منفذ بلا تدمير أدلة، استئصال سبب، استعادة خدمة نظيفة، دروس وتحديث سياسة. قطع كل شيء ذعرًا قد يدمر أدلة وخدمة؛ احتواء مدروس موثق زمنيًا.",
      "أدلة شبكية: سجلات Syslog مركزية وعدادات ACL وربط Snooping وحالات منفذ وجلسات SSH وWLC/RADIUS وجداول ترجمة ومسارات. وقت NTP متزامن يربطها خطًا زمنيًا واحدًا؛ بلا وقت أدلة مبعثرة.",
      "مخاطر متبقية تعلن لا تخفى: جهاز قديم بلا تصحيح معزول، PSK IoT مقيد، مورد وصول منتهٍ. قرار قبول مخاطرة مالك وتاريخ مراجعة، لا صمت مهندس.",
    ],
    explanationEn: [
      "Integrated security is policy not command sum: trust zones, documented allowed traffic, management identity, monitoring, response, backups. Every rule owner/reason/test/log; ownerless rule future burden/potential hole.",
      "First response detect/confirm scope, contain isolate host/port without destroying evidence, eradicate cause, recover clean service, lessons/update policy. Panic cutting everything destroys evidence/service; deliberate documented timed containment.",
      "Network evidence central Syslog, ACL counters, snooping bindings, port states, SSH sessions, WLC/RADIUS, translation/route tables. Synchronized NTP time links one timeline; without time scattered evidence.",
      "Residual risks declared not hidden: unpatchable legacy isolated, restricted IoT PSK, expiring vendor access. Risk acceptance owner/review date, not engineer silence.",
    ],
    sections: [
      {
        title: {
          ar: "مختبر سياسة شركة متكاملة",
          en: "Integrated company policy lab",
        },
        paragraphs: {
          ar: [
            "نطبق على طوبولوجيا: VLANs أقسام وخوادم وإدارة وضيوف، ACL بينها، SSH/AAA إدارة، Snooping/DAI وصول، WLAN مؤسسي/ضيوف، Syslog/SNMPv3/NTP، نسخ SCP. اختبار سماح ورفض وهجوم محاكاة لكل طبقة.",
            "وثيقة سياسة صفحة واحدة: مناطق وحركة مسموحة وإدارة ومراقبة واستجابة واستثناءات. تهيئة بلا وثيقة نية لا سياسة.",
          ],
          en: [
            "Apply topology department/server/management/guest VLANs, inter-ACL, SSH/AAA management, access snooping/DAI, enterprise/guest WLAN, Syslog/SNMPv3/NTP, SCP backups. Permit/deny/simulated attack test per layer.",
            "One-page policy document zones/allowed traffic/management/monitoring/response/exceptions. Config without document intention not policy.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Security lab checklist:\n[ ] Zones+ACL permit/deny tested  [ ] SSH/AAA source restricted\n[ ] Snooping/DAI/port-sec tested  [ ] WLAN WPA3/802.1X guest isolated\n[ ] Syslog/SNMPv3/NTP central     [ ] SCP backup restore tested",
          expectedOutput: "مختبر مكتمل: مناطق وACL مختبرة سماحًا ومنعًا، SSH/AAA مقيد المصدر،\nSnooping/DAI/أمن منفذ، WLAN معزولة، سجلات مركزية، استعادة SCP",
          explanation: {
            ar: "قائمة مختبر أمن متكاملة مختبرة طبقة طبقة.",
            en: "Integrated security lab checklist tested layer by layer.",
          },
        },
        table: {
          title: {
            ar: "سيناريو هجوم ودليل وصد",
            en: "Attack scenario evidence defense",
          },
          headers: {
            ar: ["سيناريو", "دليل", "صد/استجابة"],
            en: ["Scenario", "Evidence", "Defense/response"],
          },
          rows: [
            {
              cellsAr: [
                "DHCP غريب",
                "عروض بوابة غريبة سجل Snooping",
                "منافذ غير موثوقة عزل مصدر",
              ],
              cellsEn: [
                "Rogue DHCP",
                "Foreign gateway offers snooping log",
                "Untrusted ports isolate source",
              ],
            },
            {
              cellsAr: [
                "تسميم ARP",
                "DAI إسقاطات ربط غير مطابق",
                "عزل منفذ تحقيق جهاز",
              ],
              cellsEn: [
                "ARP poisoning",
                "DAI drops binding mismatch",
                "Isolate port investigate host",
              ],
            },
            {
              cellsAr: [
                "دخول SSH فاشل متكرر",
                "Syslog مصدر ومحاولات",
                "ACL/قفل حساب/تحقيق",
              ],
              cellsEn: [
                "Repeated SSH failure",
                "Syslog source/attempts",
                "ACL/account lock/investigate",
              ],
            },
            {
              cellsAr: [
                "ضيف يصل خوادم",
                "عداد ACL سماح خاطئ",
                "إصلاح سياسة اختبار رفض",
              ],
              cellsEn: [
                "Guest reaches servers",
                "ACL wrong permit counter",
                "Fix policy test deny",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر رفضًا كما سماحًا",
            en: "Tip: test deny as permit",
          },
          body: {
            ar: "سياسة لم يختبر رفضها أمل لا حماية مثبتة.",
            en: "Policy untested deny hope not proven protection.",
          },
        },
      },
      {
        title: { ar: "استجابة حادث محاكاة", en: "Simulated incident response" },
        paragraphs: {
          ar: [
            "تنبيه DAI إسقاطات كثيرة منفذ مكتب وبلاغ بطء: أكد سجلًا ووقتًا ونطاقًا، اعزل منفذًا موثقًا، احفظ سجلات وجدول ربط، افحص جهازًا، أصلح/استبدل، أعد منفذًا مراقبًا، حدّث قاعدة/تدريبًا. خط زمني بأسماء وقرارات.",
            "تواصل حادث: ما حدث وأثر وما يفعل وما يحتاج قرار إدارة بلغة واضحة بلا تهويل أو إخفاء. ثقة تبنى صدقًا مبكرًا.",
          ],
          en: [
            "DAI many drops office port slowness report: confirm log/time/scope, isolate port documented, preserve logs/binding, inspect host, fix/replace, return monitored port, update rule/training. Timeline names/decisions.",
            "Incident communication what happened/impact/actions/decision needed clear language no exaggeration/hiding. Trust built early honesty.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Incident timeline:\n10:02 DAI drops alert Gi0/5 -> 10:05 isolate port, preserve logs\n10:20 rogue mini-switch found -> remove, inspect hosts\n11:00 port restored monitored -> lesson: port-sec/BPDU review",
          expectedOutput: "10:02 تنبيه إسقاط DAI على Gi0/5 ← 10:05 عزل المنفذ وحفظ السجلات\n10:20 مبدّل مارق يُزال وتُفحص الأجهزة\n11:00 المنفذ يعود مراقبًا ودرس مستفاد موثق",
          explanation: {
            ar: "خط زمني استجابة احتواء وأدلة ودرس.",
            en: "Response timeline containment/evidence/lesson.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: احتواء بلا تدمير أدلة",
            en: "Warning: containment without destroying evidence",
          },
          body: {
            ar: "عزل موثق وسجلات محفوظة قبل مسح/إعادة جهاز.",
            en: "Documented isolation preserved logs before wipe/reboot host.",
          },
        },
      },
      {
        title: { ar: "جاهزية ومخاطر متبقية", en: "Readiness/residual risks" },
        paragraphs: {
          ar: [
            "قياس جاهزية أدلة لا انطباع: نسبة أجهزة مصححة ونسخ مستعادة مختبرة وزمن كشف/احتواء محاكاة وقواعد بلا مالك وحسابات مغادرين. رقم يتحسن ربعيًا هدف إدارة.",
            "استثناءات بسجل: وصف وسبب وتعويض ومالك وانتهاء. استثناء بلا انتهاء سياسة دائمة مقنعة.",
          ],
          en: [
            "Readiness evidence not impression: patched device percentage, tested-restore backups, simulated detect/contain time, ownerless rules, departed accounts. Improving quarterly number management goal.",
            "Exceptions register description/reason/compensation/owner/expiry. Exception no expiry disguised permanent policy.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Residual risk register:\nLegacy printer no 802.1X -> IoT VLAN ACL, owner IT, review 2027-03-01\nVendor VPN -> one server MFA expiry, owner Security, review monthly",
          expectedOutput: "سجل مخاطر: طابعة قديمة بلا 802.1X في VLAN IoT بمالك IT ومراجعة 2027-03-01\nVPN مورّد لخادم واحد بـMFA وانتهاء ومراجعة شهرية",
          explanation: {
            ar: "سجل مخاطر متبقية مالك وانتهاء مراجعة.",
            en: "Residual risk register owner/review expiry.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أمن عملية مستمرة",
            en: "Note: security continuous process",
          },
          body: {
            ar: "تهديد وتغيير وموظفون يتحركون؛ مراجعة دورية لا مشروع مرة.",
            en: "Threats/change/staff move; periodic review not one-time project.",
          },
        },
      },
      {
        title: {
          ar: "حادث محاكاة: قرارات بترتيب الاحتواء أولًا",
          en: "Simulated incident: decisions in containment-first order",
        },
        paragraphs: {
          ar: [
            "محطة عمل تتصل بعنوان خارجي مشبوه بحجم كبير. ترتيب الاستجابة المهني: احتوِ أولًا بعزل المحطة عن الشبكة دون إطفائها حتى لا تضيع أدلة ذاكرة، ثم حدّد النطاق: أي أجهزة أخرى اتصلت بنفس العنوان؟ ثم استأصل السبب، واستعد من نسخة نظيفة، وراقب عودة النشاط. في الكود خطوات مرتبة بفحص بسيط؛ قلب الترتيب — إعادة تثبيت فورية قبل تحديد النطاق — يمحو الدليل ويترك أجهزة مصابة أخرى تعمل. سرعة بلا ترتيب ضرر ثانٍ.",
            "ومختبر عمليات أمن جيد يزرع أعطالًا وهجمات محاكاة بسيناريوهات مكتوبة ومعايير نجاح: زمن اكتشاف، وزمن احتواء، واكتمال سجل. وبعد كل تمرين مراجعة بلا لوم: ما الذي كشفنا مبكرًا؟ وأين تأخرنا؟ وما قاعدة تنبيه أو تجزئة نضيفها؟ مخاطر متبقية تُوثق وتُقبل صراحة من مالك عمل لا من مهندس وحده. جاهزية أمنية ليست أدوات مشتراة؛ هي قرارات مدربة تحت ضغط ووثائق يعرفها المناوب الليلي.",
          ],
          en: [
            "A workstation connects to a suspicious external address with large volume. Professional response order: contain first by isolating the workstation from the network without powering it off, so memory evidence is not lost; then scope: which other devices contacted the same address? Then eradicate the cause, recover from a clean copy, and monitor for activity returning. The code's ordered steps with a simple check; reversing order — immediate reinstall before scoping — erases evidence and leaves other infected devices running. Speed without order is second damage.",
            "A good security operations lab plants faults and simulated attacks with written scenarios and success criteria: detection time, containment time, log completeness. After each exercise, a blameless review: what detected us early? Where did we delay? What alert rule or segmentation do we add? Residual risks are documented and explicitly accepted by a business owner, not an engineer alone. Security readiness is not purchased tools; it is decisions trained under pressure and documents the night shift knows.",
          ],
        },
        code: {
          language: "python",
          snippet: "steps = [\"contain: isolate host, keep power on\",\n         \"scope: find other hosts contacting same address\",\n         \"eradicate: remove cause, patch entry point\",\n         \"recover: restore clean, monitor for return\",\n         \"review: timeline, lessons, new alert rules\"]\nfor i, s in enumerate(steps, 1):\n    print(i, s)",
          explanation: {
            ar: "ترتيب الاستجابة احتواء ثم نطاق ثم استئصال ثم استعادة ثم مراجعة، وقلبه يمحو أدلة ويترك إصابات أخرى.",
            en: "Response order is contain, scope, eradicate, recover, review; reversing it erases evidence and leaves other infections.",
          },
          expectedOutput: "1 contain: isolate host, keep power on\n2 scope: find other hosts contacting same address\n3 eradicate: remove cause, patch entry point\n4 recover: restore clean, monitor for return\n5 review: timeline, lessons, new alert rules",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد بلا مالك وسبب",
          en: "Mistake: rules no owner/reason",
        },
        body: {
          ar: "عبء وثغرة مستقبلية لا تراجع.",
          en: "Future burden/hole unreviewed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذعر قطع كل شيء حادثًا",
          en: "Mistake: panic cut everything incident",
        },
        body: {
          ar: "أدلة وخدمة تدمران معًا.",
          en: "Evidence/service destroyed together.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: استثناء بلا انتهاء",
          en: "Mistake: exception no expiry",
        },
        body: {
          ar: "سياسة دائمة مقنعة بلا قرار.",
          en: "Disguised permanent policy no decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استجب DHCP غريب",
          en: "Exercise: respond rogue DHCP",
        },
        prompt: {
          ar: "أجهزة قسم تأخذ بوابة غريبة وسجل Snooping يرفض عروض منفذ مكتب. خطوات تأكيد واحتواء واستئصال واستعادة ودرس بترتيب وأدلة.",
          en: "Department hosts get foreign gateway snooping log rejects office-port offers. Confirm/contain/eradicate/recover/lesson ordered evidence.",
        },
        requirements: {
          ar: ["حفظ أدلة قبل إزالة مصدر.", "تجديد عناوين متأثرة بعد إصلاح."],
          en: [
            "Preserve evidence before source removal.",
            "Renew affected addresses after fix.",
          ],
        },
        hint: {
          ar: "اعزل منفذًا مصدرًا ووثق ربطًا وسجلًا.",
          en: "Isolate source port document binding/log.",
        },
        solution: {
          language: "text",
          code: "Confirm leases/logs scope -> isolate source port preserve evidence\nRemove rogue server inspect host -> renew affected DHCP leases verify gateway/DNS\nMonitor Snooping drops -> lesson port-sec/802.1X/training update",
          explanation: {
            ar: "استجابة مرتبة أدلة واحتواء واستعادة.",
            en: "Ordered evidence containment recovery response.",
          },
        },
      },
      {
        title: { ar: "تمرين: جاهزية أمن", en: "Exercise: security readiness" },
        prompt: {
          ar: "قيّم شركة: جدار قوي وSSH عام مصادر ونسخ غير مختبر وحساب مغادر نشط وWLAN PSK موظفين. أولويات إصلاح مخاطرة وقياس إغلاق كل.",
          en: "Assess company strong firewall public-source SSH untested backup active departed account staff PSK WLAN. Risk fix priorities closure measure each.",
        },
        requirements: {
          ar: ["ترتيب مخاطرة لا سهولة.", "دليل إغلاق قابل قياس."],
          en: ["Risk order not ease.", "Measurable closure evidence."],
        },
        hint: {
          ar: "حساب مغادر وSSH ونسخ وهوية أولًا.",
          en: "Departed account SSH backup identity first.",
        },
        solution: {
          language: "text",
          code: "1 Disable departed account verify AAA logs\n2 Restrict SSH ACL/AAA test refusal\n3 SCP backup restore test dated evidence\n4 Staff WLAN 802.1X migration revoke PSK",
          explanation: {
            ar: "أولويات مخاطرة أدلة إغلاق قابلة قياس.",
            en: "Risk priorities measurable closure evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمن متكامل سياسة مناطق وهوية ومراقبة واستجابة.",
      "استجابة كشف احتواء استئصال استعادة دروس.",
      "أدلة سجلات وعدادات وقت NTP خط زمني.",
      "اختبر رفضًا كما سماحًا كل طبقة.",
      "مخاطر متبقية مالك وانتهاء مراجعة معلنة.",
    ],
    takeawaysEn: [
      "Integrated security zones/identity/monitoring/response policy.",
      "Response detect contain eradicate recover lessons.",
      "Evidence logs/counters NTP timeline.",
      "Test deny as permit every layer.",
      "Residual risks owner/review expiry declared.",
    ],
    glossary: [
      {
        term: "Incident Response",
        definition: {
          ar: "استجابة حادث كشف احتواء استعادة دروس.",
          en: "Detect contain recover lessons incident response.",
        },
      },
      {
        term: "Containment",
        definition: {
          ar: "احتواء عزل نطاق حادث بلا تدمير أدلة.",
          en: "Isolating incident scope preserving evidence.",
        },
      },
      {
        term: "Residual Risk",
        definition: {
          ar: "مخاطرة متبقية بعد تخفيف معلنة مالكًا.",
          en: "Declared risk after mitigation owner.",
        },
      },
      {
        term: "Trust Zone",
        definition: {
          ar: "منطقة ثقة سياسة حركة بينها.",
          en: "Trust zone traffic policy between.",
        },
      },
      {
        term: "Evidence Timeline",
        definition: {
          ar: "خط زمني أدلة وقت متزامن قرارات.",
          en: "Synchronized-time evidence decisions timeline.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA security operations lab\n! Zones + ACL + SSH/AAA + Snooping/DAI + WPA3 WLAN\nshow access-lists\nshow ip dhcp snooping binding\nshow logging",
    quiz: [
      {
        questionAr: "أول استجابة حادث صحيحة بعد كشف:",
        questionEn: "Correct first incident response after detection:",
        optionsAr: [
          "مسح كل أجهزة",
          "إخفاء حادث",
          "تأكيد نطاق واحتواء موثق حفظ أدلة",
          "تغيير كل كلمات فورًا بلا سجل",
        ],
        optionsEn: [
          "Wipe all devices",
          "Hide incident",
          "Confirm scope documented containment preserve evidence",
          "Change all passwords no record",
        ],
        answer: 2,
        explanationAr: "احتواء مدروس أدلة محفوظة.",
        explanationEn: "Deliberate containment preserved evidence.",
      },
      {
        questionAr: "سياسة لم يختبر رفضها:",
        questionEn: "Policy deny untested:",
        optionsAr: [
          "حماية مثبتة",
          "أقوى أمنًا",
          "بلا حاجة مراقبة",
          "أمل لا حماية مثبتة",
        ],
        optionsEn: [
          "Proven protection",
          "Stronger security",
          "No monitoring needed",
          "Hope not proven protection",
        ],
        answer: 3,
        explanationAr: "سماح ورفض يختبران معًا.",
        explanationEn: "Permit/deny tested together.",
      },
      {
        questionAr: "استثناء أمني صحيح يحتاج:",
        questionEn: "Correct security exception needs:",
        optionsAr: [
          "سببًا وتعويضًا ومالكًا وانتهاء",
          "صمتًا دائمًا",
          "كلمة أطول فقط",
          "إخفاء SSID",
        ],
        optionsEn: [
          "Reason compensation owner expiry",
          "Permanent silence",
          "Longer password only",
          "Hidden SSID",
        ],
        answer: 0,
        explanationAr: "سجل مخاطر متبقية معلن.",
        explanationEn: "Declared residual risk register.",
      },
      {
        questionAr: "أدلة حادث تربط بين أجهزة بـ:",
        questionEn: "Incident evidence correlates devices via:",
        optionsAr: [
          "أسماء ملونة",
          "وقت NTP متزامن وسجلات مركزية",
          "VLAN واحدة",
          "NAT ثابت",
        ],
        optionsEn: [
          "Colored names",
          "Synchronized NTP central logs",
          "One VLAN",
          "Static NAT",
        ],
        answer: 1,
        explanationAr: "خط زمني واحد موثوق.",
        explanationEn: "One trusted timeline.",
      },
    ],
  },
];
