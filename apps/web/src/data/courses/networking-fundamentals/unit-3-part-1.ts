import type { CourseLesson } from "@/data/course-types";

export const networkingUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "wifi-wireless-networks",
    titleAr: "شبكات Wi-Fi اللاسلكية: النطاقات والقنوات والأمن والتغطية",
    titleEn: "Wi-Fi wireless networks: bands, channels, security, and coverage",
    summaryAr:
      "Wi-Fi طبقة ربط بيانات لاسلكية تحمل إطارات Ethernet نفسها عبر موجات راديو مشتركة، ولهذا قوانينها مختلفة: وسيط واحد يتقاسمه الجميع بنصف ازدواج، وقنوات متداخلة تتنافس، وإشارة تضعف بالمسافة والجدران، وأمن WPA2/WPA3 يشفر الهواء المفتوح. نطاقات 2.4 و5 و6 جيجاهرتز مقايضة مدى مقابل سرعة وازدحام، وقنوات 1 و6 و11 غير المتداخلة في 2.4 قاعدة ذهبية، وموضع نقطة الوصول وقوتها أهم من شراء أسرع جهاز. فهم الفيزياء البسيطة هنا يحول «الواي فاي ضعيف» من شكوى غامضة إلى قياس وإصلاح.",
    summaryEn:
      "Wi-Fi is a wireless data-link layer carrying the same Ethernet frames over shared radio waves, hence different laws: one medium shared by all in half-duplex, overlapping channels competing, signal weakening with distance and walls, and WPA2/WPA3 security encrypting the open air. Bands 2.4, 5, and 6 GHz trade range against speed and congestion; non-overlapping channels 1, 6, 11 in 2.4 are a golden rule; and access-point placement and power matter more than buying the fastest device. Understanding the simple physics here turns 'Wi-Fi is weak' from a vague complaint into measurement and repair.",
    duration: "95 دقيقة",
    source: "https://www.wi-fi.org/discover-wi-fi",
    prerequisitesAr: [
      "طبقة ربط البيانات وMAC من الوحدة الأولى؛ Wi-Fi بديل لاسلكي عن الكابل.",
      "فكرة SSID وكلمة سر شبكتك المنزلية الحالية.",
      "هاتف أو حاسوب لقياس إشارة وقنوات حولك.",
    ],
    prerequisitesEn: [
      "Data-link layer and MAC from unit one; Wi-Fi is cable's wireless alternative.",
      "SSID and your current home network password idea.",
      "A phone or computer to measure signal and channels around you.",
    ],
    objectivesAr: [
      "مقارنة نطاقات 2.4 و5 و6 جيجاهرتز مدى وسرعة وازدحامًا واختيار المناسب.",
      "اختيار قناة غير متداخلة في 2.4 (1/6/11) وفهم عرض القناة في 5.",
      "شرح أمن WPA2/WPA3 ولماذا WEP وWPA القديم مكسوران وكلمة السر القوية أساس.",
      "قياس قوة الإشارة RSSI وتفسيرها ومواضع نقطة وصول مثلى.",
      "تشخيص بطء Wi-Fi: ازدحام قناة أم إشارة ضعيفة أم جهاز قديم أم مزود بطيء.",
    ],
    objectivesEn: [
      "Compare 2.4, 5, and 6 GHz bands by range, speed, and congestion, choosing aptly.",
      "Choose a non-overlapping 2.4 channel (1/6/11) and understand channel width in 5 GHz.",
      "Explain WPA2/WPA3 security, why WEP and old WPA are broken, and strong passwords as foundation.",
      "Measure RSSI signal strength, interpret it, and place access points optimally.",
      "Diagnose Wi-Fi slowness: channel congestion, weak signal, old device, or slow provider.",
    ],
    explanationAr: [
      "النطاقات مقايضة فيزياء: 2.4 جيجاهرتز موجات أطول تعبر الجدران أبعد لكن نطاقها ضيق مزدحم بأجهزة الجيران والبلوتوث وأفران الميكروويف، و5 جيجاهرتز أسرع وقنوات أكثر وأقل ازدحامًا لكن مداه أقصر وجدرانه أعدى، و6 جيجاهرتز في Wi-Fi 6E/7 أنظف وأسرع وأقصر مدى. جهاز قريب من نقطة الوصول يأخذ 5 أو 6 لسرعته، وبعيد خلف جدران يأخذ 2.4 لبقائه متصلًا. شبكة واحدة باسم واحد تترك الجهاز يختار، وتوجيه النطاق Band Steering يساعد المتردد منها.",
      "القنوات شرائح النطاق: في 2.4 القنوات مرقمة 1–13 لكن عرض كل قناة يتداخل جارتيها، فغير المتداخلة فعلًا هي 1 و6 و11 فقط. جار على قناة 3 يلوث 1 و6 معًا. في 5 جيجاهرتز قنوات كثيرة غير متداخلة وعرض 40 أو 80 ميجاهرتز يضاعف السرعة لكنه يستهلك قنوات أكثر ويزيد حساسية الازدحام؛ في بيئة مزدحمة عرض أضيق أسرع فعليًا أحيانًا. مسح القنوات حولك واختيار الأقل ازدحامًا إصلاح مجاني يسبق شراء أي عتاد.",
      "الهواء مفتوح فالتشفير إلزامي: WEP مكسور منذ عقود وWPA الأصلي عتيق، وWPA2-AES الحد الأدنى المقبول، وWPA3 الأحدث بمصافحة أقوى تقاوم تخمين كلمات السر دون اتصال. كلمة سر طويلة فريدة أساس كل ذلك؛ «12345678» على WPA3 باب بقفل حديث ومفتاح تحت السجادة. WPS بزر الاتصال السريع ثغرة تاريخية عطّلها، وشبكة ضيوف معزولة بكلمة مختلفة تحمي أجهزتك من زائر مصاب، وإخفاء SSID ليس أمنًا بل إزعاج، وتصفية MAC وهم كما عرفت.",
      "قوة الإشارة RSSI بالديسيبل ميلي واط سالبة: ‎-50 ممتازة قرب نقطة الوصول، ‎-65 جيدة، ‎-75 ضعيفة تتقطع، ‎-85 حافة الانقطاع. السرعة الفعلية تنهار مع ضعف الإشارة لأن الجهاز يخفض معدل الترميز ويعيد الإرسال. موضع نقطة الوصول مركز المكان مرتفعًا بعيدًا عن معدن ومرايا وأحواض ماء أهم من قوة إرسال قصوى تصرخ في الجيران وتسمع أجهزتهم الضعيفة بصعوبة؛ وتغطية مكان واسع بنقاط وصول متعددة موصولة بكابل أصدق من مكرر لاسلكي ينصّف السرعة كل قفزة.",
    ],
    explanationEn: [
      "Bands are a physics tradeoff: 2.4 GHz longer waves cross walls farther but the band is narrow and crowded with neighbors, Bluetooth, and microwave ovens; 5 GHz is faster with more channels and less congestion but shorter range and walls are harsher; 6 GHz in Wi-Fi 6E/7 is cleanest, fastest, shortest range. A device near the access point takes 5 or 6 for speed; far behind walls takes 2.4 to stay connected. One network name lets the device choose, and band steering helps the hesitant.",
      "Channels slice the band: in 2.4 channels number 1–13 but each channel's width overlaps its neighbors, so truly non-overlapping are only 1, 6, and 11. A neighbor on channel 3 pollutes both 1 and 6. In 5 GHz many non-overlapping channels exist, and 40 or 80 MHz width doubles speed but consumes more channels and raises congestion sensitivity; in a crowded environment narrower width is sometimes actually faster. Scanning surrounding channels and choosing the least congested is a free fix preceding any hardware purchase.",
      "The air is open so encryption is mandatory: WEP broken for decades, original WPA obsolete, WPA2-AES the acceptable minimum, WPA3 newest with a stronger handshake resisting offline password guessing. A long unique password underlies all of it; '12345678' on WPA3 is a modern lock with the key under the mat. WPS push-button is a historical hole—disable it; an isolated guest network with a different password protects your devices from an infected visitor; hiding SSID is not security but inconvenience; MAC filtering is illusion as you learned.",
      "Signal strength RSSI in negative dBm: -50 excellent near the access point, -65 good, -75 weak and choppy, -85 edge of disconnect. Real speed collapses with weak signal as the device lowers encoding rate and retransmits. Access-point placement—central, elevated, away from metal, mirrors, and water tanks—matters more than maximum transmit power shouting at neighbors while barely hearing their weak devices; covering a wide space with multiple cable-fed access points is truer than a wireless repeater halving speed each hop.",
    ],
    sections: [
      {
        title: {
          ar: "مسح قنواتك وقياس إشارتك",
          en: "Scanning your channels and measuring signal",
        },
        paragraphs: {
          ar: [
            "امسح الشبكات حولك: أسماء وقنوات وقوة إشارة كل شبكة جارة، واختر قناة 1 أو 6 أو 11 الأقل ازدحامًا في 2.4 وقناة هادئة في 5. وقس إشارتك في أبعد غرفة تهمك؛ رقم RSSI هناك يقرر إن كانت مشكلتك قناة أم تغطية أم لا مشكلة لاسلكية أصلًا بل مزود بطيء يظهر في اختبار سلكي أيضًا.",
            "اختبار السرعة السلكي مقابل اللاسلكي في المكان نفسه يفصل المسؤوليات: سلكي سريع ولاسلكي بطيء يعني مشكلتك هواء، وكلاهما بطيء يعني مزودًا أو خادمًا بعيدًا.",
          ],
          en: [
            "Scan networks around you: names, channels, and signal strength of each neighbor, choosing the least congested of 1, 6, 11 in 2.4 and a quiet channel in 5. Measure your signal in the farthest room that matters; the RSSI number there decides whether your problem is channel, coverage, or not wireless at all but a slow provider also showing in a wired test.",
            "Wired versus wireless speed test in the same place separates responsibilities: wired fast and wireless slow means your problem is air; both slow means provider or distant server.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "iw dev wlan0 link          # اتصالك: SSID وإشارة dBm ومعدل\nnmcli device wifi list      # شبكات مجاورة: قناة وإشارة\n# Windows: netsh wlan show interfaces ; netsh wlan show networks mode=bssid",
          explanation: {
            ar: "اتصالك الحالي وقائمة جيرانك بقنواتهم وإشاراتهم.",
            en: "Your current connection and neighbor list with channels and signals.",
          },
          expectedOutput:
            "Connected to HomeNet\n\tsignal: -58 dBm\n\ttx bitrate: 433.3 MBit/s",
        },
        table: {
          title: {
            ar: "قرار: أي نطاق لجهاز؟",
            en: "Decision: which band for a device?",
          },
          headers: {
            ar: ["الحالة", "النطاق", "المبرر"],
            en: ["Situation", "Band", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "قريب، بث وألعاب",
                "5 أو 6 جيجاهرتز",
                "سرعة وازدحام أقل",
              ],
              cellsEn: [
                "Near, streaming/gaming",
                "5 or 6 GHz",
                "Speed, less congestion",
              ],
            },
            {
              cellsAr: ["بعيد خلف جدران", "2.4 جيجاهرتز", "مدى وعبور جدران"],
              cellsEn: [
                "Far behind walls",
                "2.4 GHz",
                "Range, wall penetration",
              ],
            },
            {
              cellsAr: ["أجهزة IoT بسيطة", "2.4 جيجاهرتز", "توافق واسع ومدى"],
              cellsEn: [
                "Simple IoT devices",
                "2.4 GHz",
                "Wide compatibility, range",
              ],
            },
            {
              cellsAr: [
                "شقة مزدحمة جيران",
                "5 جيجاهرتز قناة هادئة",
                "هرب من ازدحام 2.4",
              ],
              cellsEn: [
                "Crowded apartment",
                "5 GHz quiet channel",
                "Escape 2.4 congestion",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سرعة الرابط ليست سرعة الإنترنت",
            en: "Note: link rate is not internet speed",
          },
          body: {
            ar: "معدل اتصال Wi-Fi ‏433 ميجابت لا يعني إنترنت بهذه السرعة؛ خط مزودك وخادم الوجهة حدود أخرى.",
            en: "A 433 Mbps Wi-Fi link rate does not mean internet at that speed; your provider line and destination server are other limits.",
          },
        },
      },
      {
        title: {
          ar: "أمن Wi-Fi بلا أوهام",
          en: "Wi-Fi security without illusions",
        },
        paragraphs: {
          ar: [
            "قائمة أمن صادقة: WPA3 أو WPA2-AES على الأقل، كلمة سر طويلة فريدة لا تشاركها إلا بضيوف على شبكتهم المعزولة، WPS معطّل، برمجيات موجّه محدثة، كلمة سر إدارة مختلفة عن كلمة Wi-Fi، وإدارة عن بُعد من الإنترنت مغلقة. ما ليس أمنًا: إخفاء SSID وتصفية MAC وتغيير اسم الشبكة لاسم مخيف — راحة نفسية لا حماية.",
            "في مؤسسة أكبر: WPA2/WPA3-Enterprise بمصادقة فردية لكل موظف عبر RADIUS، فيُطرد راحل بإلغاء حسابه لا بتغيير كلمة سر الشركة كلها. كلمة سر مشتركة بين أربعين موظفًا سر علني مؤجل.",
          ],
          en: [
            "An honest security list: WPA3 or at least WPA2-AES, a long unique password shared only via the isolated guest network, WPS disabled, router firmware updated, admin password different from Wi-Fi password, remote management from internet off. What is not security: hiding SSID, MAC filtering, renaming the network something scary—psychological comfort, not protection.",
            "In a larger organization: WPA2/WPA3-Enterprise with per-employee authentication via RADIUS, so a leaver is expelled by disabling their account, not changing the whole company's password. A password shared among forty employees is a deferred public secret.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# دقّق وضع أمان Wi-Fi (قائمة إدارة موجه)\n# [ ] WPA3 or WPA2-AES only (no WEP/WPA/TKIP)\n# [ ] Long unique passphrase, guest network separate\n# [ ] WPS disabled, firmware current\n# [ ] Admin password != Wi-Fi password, remote mgmt OFF\nnmcli -f SSID,SECURITY device wifi list | head",
          explanation: {
            ar: "قائمة تدقيق أمن Wi-Fi وفحص بروتوكولات شبكات حولك.",
            en: "Wi-Fi security audit list and checking surrounding networks' protocols.",
          },
          expectedOutput: "SSID        SECURITY\nHomeNet     WPA2 WPA3",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: كلمة سر ضعيفة تلغي WPA3",
            en: "Security: a weak password cancels WPA3",
          },
          body: {
            ar: "أحدث تشفير بكلمة «12345678» باب حديث بمفتاح تحت السجادة؛ الطول والفرادة أساس.",
            en: "Newest encryption with password '12345678' is a modern door with key under the mat; length and uniqueness are the foundation.",
          },
        },
      },
      {
        title: {
          ar: "تغطية مكان واسع بصدق",
          en: "Covering a wide space honestly",
        },
        paragraphs: {
          ar: [
            "بيت أو مكتب واسع حلّه نقاط وصول متعددة موصولة بكابل Ethernet إلى المبدّل، كلها SSID واحد وأمن واحد وقنوات غير متداخلة بين المتجاورة، فيتنقل الجهاز بينها. مكرر لاسلكي بلا كابل يستقبل ويعيد على القناة نفسها فينصّف السرعة ويضاعف التأخير كل قفزة؛ حل أخير لا خطة أولى. Mesh الحديث بممر خلفي مخصص أو سلكي يقترب من نقاط الوصول الموصولة جودة.",
            "قوة إرسال قصوى ليست تغطية: نقطة تصرخ بعيدًا وجهاز ضعيف لا يرد بصوت يصلها فيتصل بإشارة اتجاه واحد ميتة. قوة متوسطة ونقاط أكثر أقرب أصدق من صراخ واحد بعيد.",
          ],
          en: [
            "A wide home or office is solved by multiple access points cable-fed by Ethernet to the switch, all one SSID and security with non-overlapping channels between neighbors, devices roaming among them. A wireless repeater without cable receives and retransmits on the same channel, halving speed and doubling latency each hop—a last resort, not a first plan. Modern mesh with dedicated or wired backhaul approaches wired access-point quality.",
            "Maximum transmit power is not coverage: an access point shouting far while a weak device cannot reply audibly connects with a dead one-way signal. Moderate power with more, nearer points is truer than one distant shout.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# قس RSSI في غرف تهم، ثم قرّر\nfor room in office bedroom kitchen; do echo "walk to $room, then:"; done\niw dev wlan0 link | grep signal\n# -50 excellent, -65 good, -75 weak, -85 edge of disconnect',
          explanation: {
            ar: "قياس إشارة الغرف المهمة يقرر عدد نقاط الوصول ومواضعها.",
            en: "Measuring key rooms' signal decides access-point count and placement.",
          },
          expectedOutput: "signal: -58 dBm  (good)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كابل لنقطة الوصول استثمار",
            en: "Tip: a cable to the access point is an investment",
          },
          body: {
            ar: "نقطة وصول موصولة بكابل تتفوق على مكرر لاسلكي أغلى منها؛ اسحب كابلًا مرة وارتح سنوات.",
            en: "A cable-fed access point beats a pricier wireless repeater; pull a cable once, rest for years.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: التوأم الشرير وفصل الارتباط — سطح هجوم Wi-Fi ودفاعه",
          en: "2026 review: evil twins and deauthentication—the Wi-Fi attack surface and its defense",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل في مختبرك: نقطة وصولك اسمها LabWiFi. (1) مهاجم في المختبر نفسه يبث نقطة بالاسم نفسه LabWiFi لكن بعنوان MAC ‏(BSSID) مختلف وإشارة أقوى. (2) جهازك قد يختار الأقوى فيتصل بالتوأم الشرير (Evil Twin) فيمر تصفحه عبر المهاجم. (3) ويرسل المهاجم إطارات فصل ارتباط (Deauthentication) مزيفة باسم نقطتك الحقيقية ليطرد جهازك فيعيد الاتصال — ربما بالتوأم. هذان الهجومان يستغلان أن إطارات الإدارة في Wi-Fi القديم غير موقعة، وأن الاسم SSID وحده ليس هوية.",
            "الدفاع طبقات: WPA3 مع SAE يجعل تخمين كلمة المرور أصعب بكثير من WPA2، وإطارات إدارة محمية PMF ‏(802.11w) توقّع إطارات الفصل فتُرفض المزيفة منها، وفي الشركات مصادقة 802.1X بشهادات تجعل الجهاز يتحقق من الشبكة لا العكس فقط. وعلى جهازك: عطّل الاتصال التلقائي بالشبكات المفتوحة، وتحقّق من BSSID شبكتك في المختبر، واعتبر أي شبكة عامة غير موثوقة فاستخدم HTTPS دائمًا وVPN عند الحاجة. كلمة مرور Wi-Fi قوية وطويلة تبقى الأساس، فـWPA2 الملتقطة مصافحته تُخمن خارجيًا بلا حد معدل.",
            "حدود التدريب صارمة: لا تبث توأمًا ولا ترسل إطارات فصل إلا داخل مختبر معزول تملك كل أجهزته أو لديك تصريح صريح مكتوب؛ فعل ذلك على شبكة مقهى أو جار إضرار وتعطيل خدمة. التدريب الدفاعي الآمن متاح دائمًا: راقب شبكات محيطك بأدوات مسح سلبية على جهازك، وقارن BSSID، وفعّل PMF/WPA3 على نقطة مختبرك وتحقق من أثره.",
          ],
          en: [
            "An easy scenario in your lab: your access point is named LabWiFi. (1) An attacker in the same lab broadcasts an access point with the same name LabWiFi but a different MAC address (BSSID) and stronger signal. (2) Your device may pick the stronger one and join the evil twin, sending its traffic through the attacker. (3) The attacker also sends forged deauthentication frames in your real AP's name to kick your device off so it reconnects—perhaps to the twin. Both attacks exploit unsigned management frames in older Wi-Fi and the fact that an SSID alone is not an identity.",
            "Defense is layered: WPA3 with SAE makes password guessing far harder than WPA2, protected management frames PMF (802.11w) sign deauthentication frames so forged ones are rejected, and enterprise 802.1X with certificates lets the device verify the network, not only the reverse. On your device: disable auto-join for open networks, verify your network's BSSID in the lab, and treat any public network as untrusted—HTTPS always, VPN when needed. A long strong Wi-Fi passphrase remains the foundation, since a captured WPA2 handshake can be guessed offline with no rate limit.",
            "Training boundaries are strict: never broadcast a twin or send deauthentication frames except inside an isolated lab where you own every device or hold explicit written authorization; doing so to a café or neighbor network is harm and denial of service. Safe defensive practice is always available: passively scan surrounding networks on your own device, compare BSSIDs, and enable PMF/WPA3 on your lab AP and verify the effect.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) شبكتك الحالية وBSSID الخاص بها (Linux)  (2) مسح سلبي للشبكات حولك\nnmcli -f ACTIVE,SSID,BSSID,SIGNAL,SECURITY device wifi list\n# Windows: netsh wlan show interfaces   and   netsh wlan show networks mode=bssid",
          explanation: {
            ar: "(1) يعرض الشبكات المرئية: الاسم SSID والهوية الفعلية BSSID وقوة الإشارة ونوع الأمان؛ سطر ACTIVE هو اتصالك الحالي. ابحث عن اسم شبكتك مكررًا بـBSSID لا تعرفه — بصمة توأم محتمل في مختبرك. (2) على Windows يعرض الأمر الثاني كل BSSID لكل اسم. غيّر قيمة واحدة: قرّب جهازك من نقطة مختبرك ولاحظ SIGNAL ترتفع وBSSID ثابتًا، فالإشارة تتغير والهوية لا.",
            en: "(1) Lists visible networks: SSID name, actual BSSID identity, signal strength, and security type; the ACTIVE line is your current connection. Look for your network name repeated with an unfamiliar BSSID—the fingerprint of a possible twin in your lab. (2) On Windows the second command shows every BSSID per name. Change one thing: move closer to your lab AP and watch SIGNAL rise while BSSID stays fixed—signal changes, identity does not.",
          },
          expectedOutput:
            "ACTIVE  SSID     BSSID              SIGNAL  SECURITY\n*       LabWiFi  AA:BB:CC:11:22:33  82      WPA3\n        LabWiFi  AA:BB:CC:99:88:77  95      WPA2\n        CafeNet  11:22:33:44:55:66  60      --",
        },
        table: {
          title: {
            ar: "قرار: أي دفاع لأي هجوم لاسلكي؟",
            en: "Decision: which defense for which wireless attack?",
          },
          headers: {
            ar: ["الهجوم", "يستغل", "الدفاع"],
            en: ["Attack", "Exploits", "Defense"],
          },
          rows: [
            {
              cellsAr: [
                "توأم شرير Evil Twin",
                "اسم SSID ليس هوية",
                "802.1X بشهادات + تحقق BSSID + HTTPS/VPN",
              ],
              cellsEn: [
                "Evil twin",
                "SSID is not an identity",
                "Certificate 802.1X + BSSID checks + HTTPS/VPN",
              ],
            },
            {
              cellsAr: [
                "فصل ارتباط مزيف Deauth",
                "إطارات إدارة غير موقعة",
                "PMF ‏802.11w مع WPA3",
              ],
              cellsEn: [
                "Forged deauthentication",
                "Unsigned management frames",
                "PMF 802.11w with WPA3",
              ],
            },
            {
              cellsAr: [
                "تخمين كلمة مرور WPA2",
                "مصافحة ملتقطة تُخمن خارجيًا",
                "عبارة مرور طويلة أو WPA3 SAE",
              ],
              cellsEn: [
                "WPA2 passphrase guessing",
                "Captured handshake guessed offline",
                "Long passphrase or WPA3 SAE",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: المسح السلبي تدريب، والبث المزيف ليس تدريبًا",
            en: "Security: passive scanning is training; fake broadcasting is not",
          },
          body: {
            ar: "قراءة شبكات محيطك على جهازك مشروعة دائمًا؛ انتحال نقطة وصول أو طرد أجهزة غيرك تعطيل خدمة ولو بدافع الفضول. ابقَ في مختبرك المعزول وبتصريح صريح لأي تجربة نشطة.",
            en: "Reading surrounding networks on your own device is always legitimate; impersonating an access point or kicking off others' devices is denial of service, curiosity notwithstanding. Stay in your isolated lab with explicit authorization for any active experiment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قناة 3 أو 9 في 2.4 ظنًا أنها فارغة",
          en: "Mistake: channel 3 or 9 in 2.4 thinking it empty",
        },
        body: {
          ar: "قنوات وسيطة تتداخل جارتين فتلوث وتتلوث؛ 1 و6 و11 فقط غير المتداخلة.",
          en: "Intermediate channels overlap two neighbors, polluting and polluted; only 1, 6, 11 are non-overlapping.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إخفاء SSID وتصفية MAC أمنًا",
          en: "Mistake: hiding SSID and MAC filtering as security",
        },
        body: {
          ar: "كلاهما يُتجاوز في دقائق بأدوات مجانية؛ WPA3 وكلمة قوية وشبكة ضيوف هي الأمن.",
          en: "Both are bypassed in minutes with free tools; WPA3, strong password, and guest network are the security.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكرر لاسلكي حلًا أول لتغطية",
          en: "Mistake: a wireless repeater as first coverage fix",
        },
        body: {
          ar: "ينصّف السرعة كل قفزة؛ نقطة وصول موصولة بكابل أو Mesh بممر مخصص أصدق.",
          en: "It halves speed each hop; a cable-fed access point or dedicated-backhaul mesh is truer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مسح قنوات واختيار أمثل",
          en: "Exercise: channel scan and optimal choice",
        },
        prompt: {
          ar: "امسح شبكات Wi-Fi حولك وسجل قنوات 2.4 وإشاراتها، واختر قناة 1 أو 6 أو 11 الأقل ازدحامًا بمبرر عددي، وطبّقها إن كانت شبكتك وقس قبل وبعد.",
          en: "Scan Wi-Fi networks around you recording 2.4 channels and signals; choose the least congested of 1, 6, 11 with numeric justification; apply it if your network and measure before/after.",
        },
        requirements: {
          ar: [
            "جدول جيران بقنوات وإشارات حقيقية.",
            "قياس سرعة أو إشارة قبل التغيير وبعده.",
          ],
          en: [
            "Table of neighbors with real channels and signals.",
            "Speed or signal measurement before and after the change.",
          ],
        },
        hint: {
          ar: "nmcli device wifi list يعرض القناة والإشارة لكل شبكة.",
          en: "nmcli device wifi list shows channel and signal per network.",
        },
        solution: {
          language: "bash",
          code: "nmcli -f SSID,CHAN,SIGNAL device wifi list | sort -k2 -n\n# عدّ جيران أقوياء على/قرب 1 و6 و11؛ اختر أهدأ.\n# Apply in router admin, re-measure: iw dev wlan0 link",
          explanation: {
            ar: "مسح وعدّ واختيار وقياس: إصلاح ازدحام مجاني موثق.",
            en: "Scan, count, choose, measure: a documented free congestion fix.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تغطية بيت أو مكتب",
          en: "Exercise: home or office coverage plan",
        },
        prompt: {
          ar: "قس RSSI في خمس نقاط بمكانك، وارسم خريطة إشارة، واقترح مواضع نقاط وصول وقنواتها ونطاقاتها لتصل كل نقطة مهمة إلى ‎-65 dBm أو أفضل.",
          en: "Measure RSSI at five points in your space, draw a signal map, and propose access-point positions, channels, and bands so every important point reaches -65 dBm or better.",
        },
        requirements: {
          ar: [
            "خمسة قياسات حقيقية بأماكنها.",
            "قنوات متجاورة غير متداخلة في الخطة.",
          ],
          en: [
            "Five real measurements with locations.",
            "Non-overlapping neighbor channels in the plan.",
          ],
        },
        hint: {
          ar: "نقطة مركزية مرتفعة أولًا؛ أضف ثانية موصولة بكابل حيث الإشارة دون ‎-70.",
          en: "Central elevated point first; add a second cable-fed where signal is below -70.",
        },
        solution: {
          language: "bash",
          code: "# قالب خريطة إشارة (املأ بقياساتك):\n# مكتب -52، معيشة -60، نوم -72، مطبخ -68، شرفة -80\n# خطة: AP1 مركزي ch1/36، AP2 موصل قرب نوم ch11/44\n# Target: every work point >= -65 dBm on 5 GHz or strong 2.4",
          explanation: {
            ar: "خريطة قياس وخطة نقطتين بقنوات غير متداخلة وهدف إشارة معلن.",
            en: "Measurement map and two-point plan with non-overlapping channels and a stated signal target.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نطاقات مقايضة مدى وسرعة وازدحام: 2.4 أبعد وأزحم، 5 و6 أسرع وأقصر.",
      "قنوات 1 و6 و11 وحدها غير المتداخلة في 2.4؛ الوسيطة تلوث جارتين.",
      "WPA3 أو WPA2-AES وكلمة طويلة فريدة وWPS معطّل وشبكة ضيوف معزولة.",
      "RSSI ‎-65 جيدة و‎-75 ضعيفة؛ موضع النقطة أهم من قوة صراخها.",
      "تغطية واسعة بنقاط موصولة بكابل، لا مكررات تنصّف السرعة كل قفزة.",
    ],
    takeawaysEn: [
      "Bands trade range, speed, congestion: 2.4 farther and crowder, 5 and 6 faster and shorter.",
      "Only channels 1, 6, 11 are non-overlapping in 2.4; intermediate ones pollute two neighbors.",
      "WPA3 or WPA2-AES, long unique password, WPS off, isolated guest network.",
      "RSSI -65 is good, -75 weak; access-point placement matters more than shouting power.",
      "Wide coverage with cable-fed points, not repeaters halving speed each hop.",
    ],
    glossary: [
      {
        term: "SSID",
        definition: {
          ar: "اسم شبكة Wi-Fi المعلن الذي تختاره الأجهزة.",
          en: "Advertised Wi-Fi network name devices select.",
        },
      },
      {
        term: "Channel",
        definition: {
          ar: "شريحة تردد داخل نطاق تتقاسمها الشبكات المتجاورة.",
          en: "Frequency slice inside a band shared by neighboring networks.",
        },
      },
      {
        term: "RSSI",
        definition: {
          ar: "قوة إشارة مستقبلة بالديسيبل ميلي واط، الأقرب للصفر أقوى.",
          en: "Received signal strength in dBm; closer to zero is stronger.",
        },
      },
      {
        term: "WPA3",
        definition: {
          ar: "أحدث أمن Wi-Fi بمصافحة قوية ضد تخمين كلمات السر.",
          en: "Newest Wi-Fi security with a strong handshake against password guessing.",
        },
      },
      {
        term: "Band Steering",
        definition: {
          ar: "توجيه نقطة الوصول الأجهزة القادرة إلى نطاق 5 بدل 2.4 المزدحم.",
          en: "Access point guiding capable devices to 5 GHz instead of crowded 2.4.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: واقع Wi-Fi الخاص بك\niw dev wlan0 link 2>/dev/null || nmcli device wifi list | head\nnmcli -f SSID,CHAN,SIGNAL,SECURITY device wifi list | head -10",
    quiz: [
      {
        questionAr:
          "جيرانك على قنوات 1 و6 بقوة عالية وقناة 11 فارغة. قناتك المثلى في 2.4؟",
        questionEn:
          "Neighbors strongly on channels 1 and 6, channel 11 empty. Your optimal 2.4 channel?",
        optionsAr: [
          "11 لأنها غير متداخلة وفارغة",
          "3 بينهما تمامًا",
          "9 قرب 11",
          "1 مع أقوى جار",
        ],
        optionsEn: [
          "11 because it is non-overlapping and empty",
          "3 exactly between them",
          "9 near 11",
          "1 with the strongest neighbor",
        ],
        answer: 0,
        explanationAr: "غير المتداخلة 1 و6 و11 فقط؛ الفارغة منها تفوز.",
        explanationEn: "Only 1, 6, 11 are non-overlapping; the empty one wins.",
      },
      {
        questionAr:
          "غرفة بعيدة إشارتها ‎-82 dBm وبطء شديد بينما قرب الموجّه ممتاز. التشخيص والإصلاح؟",
        questionEn:
          "A far room shows -82 dBm and severe slowness while near the router is excellent. Diagnosis and fix?",
        optionsAr: [
          "مزود بطيء؛ غيّر الشركة",
          "تغطية ضعيفة؛ نقطة وصول إضافية موصولة بكابل أقرب للغرفة",
          "DNS ميت؛ غيّر المحلل",
          "كلمة سر ضعيفة؛ قوّها",
        ],
        optionsEn: [
          "Slow provider; change company",
          "Weak coverage; an additional cable-fed access point nearer the room",
          "Dead DNS; change resolver",
          "Weak password; strengthen it",
        ],
        answer: 1,
        explanationAr: "إشارة حافة انقطاع في مكان واحد بصمة تغطية لا مزود.",
        explanationEn:
          "Edge-of-disconnect signal in one place fingerprints coverage, not provider.",
      },
      {
        questionAr: "أي إجراء أمن Wi-Fi حقيقي مقابل وهم؟",
        questionEn: "Which is real Wi-Fi security versus illusion?",
        optionsAr: [
          "إخفاء SSID وحده يكفي",
          "تصفية MAC تمنع أي مهاجم",
          "WPA3 بكلمة طويلة وشبكة ضيوف معزولة حقيقي؛ إخفاء SSID وتصفية MAC وهم",
          "اسم شبكة مخيف يردع المسح",
        ],
        optionsEn: [
          "Hiding SSID alone suffices",
          "MAC filtering stops any attacker",
          "WPA3 with long password and isolated guest network is real; hiding SSID and MAC filtering are illusion",
          "A scary network name deters scanning",
        ],
        answer: 2,
        explanationAr:
          "تشفير ومصادقة وعزل حقيقي؛ إخفاء وتصفية قابلة للتجاوز بدقائق.",
        explanationEn:
          "Encryption, authentication, and isolation are real; hiding and filtering fall in minutes.",
      },
      {
        questionAr:
          "جهاز ألعاب قرب نقطة الوصول يتصل بـ2.4 المزدحمة ويتأخر. أول إصلاح؟",
        questionEn:
          "A gaming device near the access point connects on crowded 2.4 and lags. First fix?",
        optionsAr: [
          "أبعده عن نقطة الوصول",
          "اخفض قوة الإرسال للصفر",
          "غيّر كلمة السر",
          "انقله لنطاق 5 جيجاهرتز الأسرع الأقل ازدحامًا لقربه",
        ],
        optionsEn: [
          "Move it farther from the access point",
          "Lower transmit power to zero",
          "Change the password",
          "Move it to faster, less congested 5 GHz given its nearness",
        ],
        answer: 3,
        explanationAr: "قرب يعني مدى 5 كافٍ؛ سرعته وازدحامه الأقل يخدمان اللعب.",
        explanationEn:
          "Nearness means 5 GHz range suffices; its speed and lower congestion serve gaming.",
      },
    ],
  },
  {
    slug: "vpn-remote-access",
    titleAr: "VPN والوصول عن بُعد: نفق مشفر وبروتوكولاته وحدود ثقته",
    titleEn:
      "VPN and remote access: the encrypted tunnel, its protocols, and trust limits",
    summaryAr:
      "VPN نفق مشفر داخل شبكة غير موثوقة: حزمك الأصلية مغلفة داخل حزم مشفرة تسافر إلى طرف نفق يفكها ويمررها كأنك محلي عنده. بهذا تصل موظفًا بشبكة شركته من بيته، أو تحمي حركة على Wi-Fi مقهى، أو تصل ببيتك من سفر. بروتوكولات حديثة WireGuard وOpenVPN وIPsec تختلف سرعة وبساطة، ونفق كامل يمرر كل حركة عبر الطرف البعيد بينما مقسم يمرر شبكة العمل فقط. فهم ما يحميه VPN وما لا يحميه — مزود النفق يرى، والموقع يرى حسابك، والجهاز المصاب يبقى مصابًا — يمنع ثقة سحرية خطرة.",
    summaryEn:
      "A VPN is an encrypted tunnel inside an untrusted network: your original packets wrapped inside encrypted packets travelling to a tunnel endpoint that unwraps and forwards them as if you were local there. Thus an employee reaches the company network from home, traffic is protected on café Wi-Fi, or you reach your home while travelling. Modern protocols WireGuard, OpenVPN, and IPsec differ in speed and simplicity; a full tunnel passes all traffic via the far end while a split tunnel passes only work-network traffic. Understanding what a VPN protects and does not—the tunnel provider sees, the site sees your account, an infected device stays infected—prevents dangerous magical trust.",
    duration: "95 دقيقة",
    source: "https://www.wireguard.com/",
    prerequisitesAr: [
      "NAT والمنافذ والتوجيه وجداول الطرق من الوحدة الثانية.",
      "TLS وتشفير ومصادقة بحدس درس HTTP.",
      "شبكة منزلية أو شركة تصلها عن بُعد في الأمثلة.",
    ],
    prerequisitesEn: [
      "NAT, ports, routing, and path tables from unit two.",
      "TLS, encryption, and authentication at the HTTP lesson's intuition.",
      "A home or company network you reach remotely in examples.",
    ],
    objectivesAr: [
      "شرح تغليف النفق: حزمة أصلية داخل مشفرة وعناوين داخلية وخارجية.",
      "مقارنة WireGuard وOpenVPN وIPsec سرعة وبساطة ومواضع استخدام.",
      "التمييز بين نفق كامل ومقسم وأثر كل منهما على الحركة والخصوصية.",
      "تصميم وصول موظفين عن بُعد: مصادقة متعددة وصلاحيات أقل امتياز وتسجيل.",
      "وصف حدود VPN: ما يراه مزود النفق والموقع والشبكة المحلية رغم النفق.",
    ],
    objectivesEn: [
      "Explain tunnel encapsulation: original packet inside encrypted one, inner and outer addresses.",
      "Compare WireGuard, OpenVPN, and IPsec by speed, simplicity, and use cases.",
      "Distinguish full vs split tunnel and each one's traffic and privacy effect.",
      "Design employee remote access: MFA, least-privilege permissions, and logging.",
      "Describe VPN limits: what tunnel provider, site, and local network still see despite the tunnel.",
    ],
    explanationAr: [
      "آلية النفق تغليف داخل تغليف: تطبيقك ينتج حزمة وجهتها خادم شركة 10.60.20.5، فيشفرها عميل VPN ويغلفها حزمة خارجية وجهتها خادم VPN العام ومنفذه، تسافر عبر إنترنت بيتك ومزودك بلا أن يرى أحد محتواها أو وجهتها الداخلية، يفك خادم VPN التغليف فيمرر الحزمة الأصلية داخل شبكة الشركة كأن جهازك على مبدّلها، ويعود الرد بالنفق نفسه. عنوانك داخل النفق من شبكة افتراضية مخصصة، وجدول توجيه جهازك يقرر ما يدخل النفق وما يخرج مباشرة.",
      "البروتوكولات: WireGuard حديث بسيط سريع بشيفرة صغيرة ومفاتيح ثابتة، صار خيارًا أول لوصول شخصي ومؤسسي كثير. OpenVPN ناضج مرن يعمل على منفذ 443 فيعبر شبكات مقيدة، أبطأ نسبيًا. IPsec عريق مدمج بأنظمة ومعدات شركات وربط مواقع ببعضها Site-to-Site. اختيار البروتوكول قرار توافق وسرعة وتشغيل، لا دين؛ المهم تشفير حديث ومصادقة قوية وإعداد صحيح بلا تسرب DNS خارج النفق.",
      "نفق كامل يمرر كل حركتك — عمل وتصفح وDNS — عبر الطرف البعيد، فيرى مزودك نفقًا واحدًا مشفرًا وترى المواقع عنوان مخرج VPN. نفق مقسم يمرر شبكة العمل فقط وتصفحك يخرج مباشرة من بيتك، أسرع وأخف على شركة لكنه يفتح جسرًا محتملًا بين إنترنت بيتك وشبكة العمل عبر جهازك. سياسة الشركة تختار بوعي: أمن أشد بنفق كامل أو أداء أخف بمقسم مع حماية جهاز صارمة.",
      "حدود الثقة بلا سحر: VPN تجاري ينقل ثقتك من مزود إنترنتك إلى مزود VPN الذي يرى وجهاتك وإن ادعى عدم تسجيل؛ موقع تسجل دخولك فيه يعرفك بحسابك مهما كان النفق؛ جهاز مصاب ببرمجية خبيثة يرسل عبر النفق نفسه؛ وHTTPS ما زال لازمًا لأن النفق ينتهي عند مخرجه ثم تسافر الحركة مكشوفة إن لم تكن مشفرة أصلًا. VPN أداة نقل ثقة وحماية طريق، لا عباءة إخفاء شاملة.",
    ],
    explanationEn: [
      "Tunnel mechanics are encapsulation in encapsulation: your app produces a packet destined to company server 10.60.20.5; the VPN client encrypts and wraps it in an outer packet destined to the VPN server's public address and port; it travels your home internet and provider with nobody seeing content or inner destination; the VPN server unwraps and forwards the original packet inside the company network as if your device were on its switch; replies return through the same tunnel. Your in-tunnel address comes from a dedicated virtual network, and your routing table decides what enters the tunnel and what exits directly.",
      "Protocols: WireGuard is modern, simple, fast, with small codebase and static keys, now a first choice for much personal and enterprise access. OpenVPN is mature and flexible, running on port 443 to cross restricted networks, relatively slower. IPsec is veteran, built into systems and enterprise gear and site-to-site linking. Protocol choice is compatibility, speed, and operations, not religion; what matters is modern encryption, strong authentication, and correct configuration without DNS leaking outside the tunnel.",
      "A full tunnel passes all your traffic—work, browsing, DNS—via the far end, so your provider sees one encrypted tunnel and sites see the VPN exit address. A split tunnel passes only the work network while browsing exits directly from home: faster and lighter on the company, but opens a potential bridge between your home internet and the work network through your device. Company policy chooses consciously: stricter security with full tunnel, or lighter performance with split plus strict device protection.",
      "Trust limits without magic: a commercial VPN moves your trust from your ISP to the VPN provider, who sees your destinations whatever its no-log claims; a site you log into knows you by account regardless of tunnel; a malware-infected device sends through the tunnel itself; and HTTPS remains necessary because the tunnel ends at its exit, after which traffic travels exposed if not originally encrypted. A VPN is a trust-transfer and path-protection tool, not a cloak of total invisibility.",
    ],
    sections: [
      {
        title: {
          ar: "جدول توجيه قبل النفق وبعده",
          en: "Routing table before and after the tunnel",
        },
        paragraphs: {
          ar: [
            "شغّل VPN واعرض جدول توجيهك: واجهة افتراضية جديدة ومسارات تدخلها، افتراضي جديد عبر النفق في النفق الكامل أو مسارات شركة محددة في المقسم. قراءة الجدول تخبرك يقينًا ما يمر بالنفق وما لا يمر، بدل ثقة بواجهة تطبيق ملونة تقول «محمي».",
            "تسرب DNS فحص إلزامي: استعلامات أسمائك يجب أن تخرج من داخل النفق لمحلل موثوق، لا لمزودك المحلي مكشوفة رغم تشفير بقية الحركة. أدوات فحص تسرب ومقارنة محلل ظاهر قبل النفق وبعده تكشفه.",
          ],
          en: [
            "Start a VPN and display your routing table: a new virtual interface and routes entering it—a new default via tunnel in full tunnel, or specific company routes in split. Reading the table tells you certainly what passes through the tunnel and what does not, instead of trusting a colorful app interface saying 'protected'.",
            "DNS leak checking is mandatory: your name queries must exit inside the tunnel to a trusted resolver, not exposed to your local provider despite other traffic being encrypted. Leak-check tools and comparing visible resolver before and after the tunnel reveal it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ip route show | head -12\nip -brief addr | grep -E 'wg|tun|ppp'   # واجهة نفق؟\ncurl -s https://api.ipify.org; echo ' <- exit address sites see'\n# Full tunnel: exit = VPN server. Split: browsing exit = home.",
          explanation: {
            ar: "جدول توجيه وواجهة نفق وعنوان مخرج: حقيقة النفق لا واجهته.",
            en: "Routing table, tunnel interface, exit address: tunnel truth, not its UI.",
          },
          expectedOutput:
            "default dev wg0 scope link\nwg0 UP 10.8.0.2/24\n203.0.113.9 <- exit address sites see",
        },
        table: {
          title: {
            ar: "قرار: نفق كامل أم مقسم؟",
            en: "Decision: full or split tunnel?",
          },
          headers: {
            ar: ["الجانب", "كامل", "مقسم"],
            en: ["Aspect", "Full", "Split"],
          },
          rows: [
            {
              cellsAr: ["حركة عبر النفق", "كل شيء وDNS", "شبكة العمل فقط"],
              cellsEn: [
                "Traffic via tunnel",
                "Everything plus DNS",
                "Work network only",
              ],
            },
            {
              cellsAr: ["مزودك يرى", "نفقًا مشفرًا واحدًا", "نفقًا وتصفحًا مباشرًا"],
              cellsEn: [
                "Your provider sees",
                "One encrypted tunnel",
                "Tunnel plus direct browsing",
              ],
            },
            {
              cellsAr: ["أداء وحمل شركة", "أثقل", "أخف وأسرع تصفحًا"],
              cellsEn: [
                "Performance/company load",
                "Heavier",
                "Lighter, faster browsing",
              ],
            },
            {
              cellsAr: ["خطر جسر جهاز", "أقل", "جسر محتمل بيت↔عمل"],
              cellsEn: [
                "Device bridge risk",
                "Lower",
                "Potential home↔work bridge",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عنوان مخرج VPN هويتك للمواقع",
            en: "Note: VPN exit address is your identity to sites",
          },
          body: {
            ar: "مواقع ترى عنوان خادم VPN لا بيتك؛ حساب مسجل الدخول يعرّفك رغم ذلك.",
            en: "Sites see the VPN server's address, not your home; a logged-in account still identifies you.",
          },
        },
      },
      {
        title: {
          ar: "وصول موظفين عن بُعد بتصميم آمن",
          en: "Employee remote access by secure design",
        },
        paragraphs: {
          ar: [
            "وصول شركات ناضج طبقات: مصادقة متعددة العوامل MFA لا كلمة سر وحدها، شهادة جهاز أو مفتاح لكل موظف يلغى عند رحيله، صلاحيات أقل امتياز تصل كل فريق لخوادمه فقط لا الشبكة كلها، تسجيل دخول وحركة يراجع، وجهاز مدار محدث مضاد برمجيات خبيثة شرط اتصال. VPN بلا هذه الطبقات باب واحد بكلمة سر مسربة إلى قلب الشركة.",
            "بديل حديث Zero Trust يتحقق من هوية وجهاز وسياق كل طلب تطبيق بدل منح شبكة كاملة بعد دخول واحد؛ VPN تقليدي بصلاحيات مقيدة جسر عملي إليه لا عدو له.",
          ],
          en: [
            "Mature company access is layered: multi-factor authentication, not password alone; a device certificate or key per employee revoked on departure; least-privilege permissions reaching each team only to its servers, not the whole network; login and traffic logging reviewed; and a managed, updated, anti-malware device as connection condition. A VPN without these layers is one door with a leaked password into the company's heart.",
            "Modern Zero Trust verifies identity, device, and context per application request instead of granting a whole network after one login; a traditional VPN with restricted permissions is a practical bridge to it, not its enemy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة تصميم وصول بعيد (موثقة):\n# [ ] MFA enforced, per-user keys/certs, revocation on exit\n# [ ] Least privilege: team -> its servers/ports only\n# [ ] Full tunnel or split: policy written with reason\n# [ ] DNS inside tunnel, no leak; kill switch on drop\n# [ ] Logging + alerting on impossible travel / failures",
          explanation: {
            ar: "قائمة تصميم وصول عن بُعد بطبقات مصادقة وصلاحية وتسجيل.",
            en: "Remote-access design list with authentication, privilege, and logging layers.",
          },
          expectedOutput: "Checklist documented before first employee connects",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: VPN بلا MFA باب بكلمة سر",
            en: "Security: VPN without MFA is a password door",
          },
          body: {
            ar: "كلمة سر مسربة واحدة تدخل شبكة الشركة كلها؛ MFA ومفاتيح فردية وصلاحيات مقيدة أساس لا كماليات.",
            en: "One leaked password enters the whole company network; MFA, per-user keys, and restricted permissions are basics, not luxuries.",
          },
        },
      },
      {
        title: {
          ar: "VPN منزلي ووصول لبيتك من سفر",
          en: "Home VPN and reaching home while travelling",
        },
        paragraphs: {
          ar: [
            "خادم WireGuard على موجّهك أو جهاز صغير في البيت يصلك بشبكتك من أي مكان: ملفات وكاميرات وخدمات داخلية بلا فتح منافذها للعالم، وتصفح عبر مخرج بيتك على Wi-Fi فنادق. شروطه: عنوان عام حقيقي لا CGNAT أو حل نفق بديل، مفاتيح فردية لكل جهاز، وتحديث برمجيات الخادم كأي خدمة مكشوفة — منفذ VPN نفسه باب يجب صيانته.",
            "اختبر من خارج البيت فعلًا قبل سفر تعتمد عليه، ووثّق مفاتيح وأجهزة مصرحة وطريقة إلغاء جهاز ضائع. VPN منزلي لا يعمل عند الحاجة أسوأ من غيابه لأنه أجّل بدائل.",
          ],
          en: [
            "A WireGuard server on your router or a small home device connects you to your network from anywhere: files, cameras, and internal services without forwarding their ports to the world, and browsing via your home exit on hotel Wi-Fi. Conditions: a real public address, not CGNAT, or an alternative tunnel solution; per-device keys; and server software updates like any exposed service—the VPN port itself is a door to maintain.",
            "Test truly from outside home before travel depending on it, and document keys, authorized devices, and how to revoke a lost device. A home VPN failing when needed is worse than its absence because it deferred alternatives.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم نظير WireGuard (مفاتيح مولّدة لكل جهاز، أبدًا مشتركة)\n# [Interface]  Address = 10.8.0.2/24  PrivateKey = <device key>\n# [Peer] PublicKey = <home server key>\n#        Endpoint = home.example.com:51820\n#        AllowedIPs = 192.168.1.0/24   # split: home LAN only\n#        # or 0.0.0.0/0 for full tunnel via home",
          explanation: {
            ar: "هيكل عميل WireGuard: AllowedIPs يقرر نفقًا مقسمًا أو كاملًا.",
            en: "WireGuard client skeleton: AllowedIPs decides split or full tunnel.",
          },
          expectedOutput: "AllowedIPs controls what enters the tunnel",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: AllowedIPs هو قرار التوجيه",
            en: "Tip: AllowedIPs is the routing decision",
          },
          body: {
            ar: "في WireGuard قائمة AllowedIPs تحدد مسارات النفق ومصادر مقبولة معًا؛ اقرأها قبل الثقة بأي إعداد جاهز.",
            en: "In WireGuard, AllowedIPs sets both tunnel routes and accepted sources; read it before trusting any ready-made config.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: VPN تجاري يعني إخفاء شاملًا",
          en: "Mistake: commercial VPN means total invisibility",
        },
        body: {
          ar: "مزود النفق يرى وجهاتك والموقع يعرف حسابك؛ نقلت الثقة ولم تلغها.",
          en: "The tunnel provider sees your destinations and sites know your account; you moved trust, not abolished it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسرب DNS خارج النفق",
          en: "Mistake: DNS leaking outside the tunnel",
        },
        body: {
          ar: "حركة مشفرة وأسماء مكشوفة لمزودك المحلي؛ افحص محللك الظاهر بعد تشغيل VPN.",
          en: "Encrypted traffic with names exposed to your local provider; check your visible resolver after starting VPN.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: VPN شركة بكلمة سر وحدها وصلاحية شبكة كاملة",
          en: "Mistake: company VPN with password only and full-network privilege",
        },
        body: {
          ar: "تسريب واحد يفتح قلب الشركة؛ MFA ومفاتيح فردية وأقل امتياز أساس.",
          en: "One leak opens the company heart; MFA, per-user keys, and least privilege are basics.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحقق نفقك بجدول التوجيه",
          en: "Exercise: verify your tunnel by routing table",
        },
        prompt: {
          ar: "شغّل VPN متاحًا لك واعرض جدول التوجيه وعنوان المخرج قبل التشغيل وبعده، وحدد كامل أم مقسم وأين يخرج DNS، بأدلة أوامر.",
          en: "Start an available VPN and show routing table and exit address before and after, determining full or split and where DNS exits, with command evidence.",
        },
        requirements: {
          ar: ["قبل/بعد موثق بجدول ومخرج.", "حكم كامل/مقسم وتسرب DNS مبرر."],
          en: [
            "Documented before/after with table and exit.",
            "Justified full/split and DNS-leak verdict.",
          ],
        },
        hint: {
          ar: "افتراضي عبر واجهة نفق يعني كاملًا؛ مسارات محددة فقط تعني مقسمًا.",
          en: "Default via tunnel interface means full; specific routes only means split.",
        },
        solution: {
          language: "bash",
          code: "ip route show default; curl -s https://api.ipify.org; echo\n# ابدأ VPN، كرر أمرين وقارن:\nip route show default; curl -s https://api.ipify.org; echo\ncat /etc/resolv.conf",
          explanation: {
            ar: "مقارنة قبل/بعد تكشف حقيقة النفق بلا ثقة بواجهة تطبيق.",
            en: "Before/after comparison reveals tunnel truth without trusting app UI.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم وصول فريق عن بُعد",
          en: "Exercise: design team remote access",
        },
        prompt: {
          ar: "فريق 15 موظفًا يحتاج خادم ملفات وتطبيقًا داخليًا من البيوت. صمم VPN ببروتوكول ومصادقة وصلاحيات ونوع نفق وتسجيل وإلغاء راحل، في وثيقة قرارات مبررة.",
          en: "A 15-person team needs a file server and internal app from homes. Design VPN protocol, authentication, permissions, tunnel type, logging, and leaver revocation in a justified decision document.",
        },
        requirements: {
          ar: [
            "MFA ومفاتيح فردية وأقل امتياز صريحة.",
            "قرار كامل/مقسم بمبرر أمن وأداء.",
          ],
          en: [
            "Explicit MFA, per-user keys, and least privilege.",
            "Full/split decision justified by security and performance.",
          ],
        },
        hint: {
          ar: "WireGuard بمفاتيح فردية وصلاحية لخادمين فقط بداية قوية موثقة.",
          en: "WireGuard with per-user keys and access to two servers only is a strong documented start.",
        },
        solution: {
          language: "bash",
          code: "# تصميم: WireGuard، مفاتيح لكل مستخدم + MFA عند طبقة هوية\n# AllowedIPs: 10.60.20.5/32, 10.60.20.6/32 (two servers only)\n# نفق مقسم لأداء؛ DNS لأسماء شركة عبر نفق\n# تسجيل: مصادقة + نفق صعود/هبوط؛ أبطل مفتاحًا نفس يوم عند خروج\n# Device condition: managed, updated, disk encrypted",
          explanation: {
            ar: "تصميم أقل امتياز بمفاتيح فردية وإلغاء فوري وتسجيل.",
            en: "Least-privilege design with per-user keys, immediate revocation, and logging.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPN تغليف مشفر: حزمة أصلية داخل خارجية، وجدول توجيه يقرر ما يدخل النفق.",
      "WireGuard حديث سريع بسيط، OpenVPN مرن عابر للقيود، IPsec عريق مؤسسي.",
      "كامل يمرر كل شيء وDNS، مقسم يمرر العمل فقط بجسر محتمل يجب وعيه.",
      "VPN ينقل الثقة لمزوده ولا يخفي حسابك عن موقع ولا يعالج جهازًا مصابًا.",
      "وصول شركات آمن: MFA ومفاتيح فردية وأقل امتياز وتسجيل وإلغاء فوري.",
    ],
    takeawaysEn: [
      "VPN is encrypted encapsulation: original packet inside outer; routing table decides what enters.",
      "WireGuard modern fast simple, OpenVPN flexible crossing restrictions, IPsec veteran enterprise.",
      "Full passes everything and DNS; split passes work only with a potential bridge to be aware of.",
      "VPN moves trust to its provider, does not hide your account from sites, nor cure an infected device.",
      "Secure company access: MFA, per-user keys, least privilege, logging, immediate revocation.",
    ],
    glossary: [
      {
        term: "Tunnel",
        definition: {
          ar: "قناة مشفرة مغلفة تحمل حزمًا أصلية عبر شبكة غير موثوقة.",
          en: "Encrypted encapsulated channel carrying original packets over an untrusted network.",
        },
      },
      {
        term: "WireGuard",
        definition: {
          ar: "بروتوكول VPN حديث بسيط سريع بمفاتيح ثابتة وشيفرة صغيرة.",
          en: "Modern simple fast VPN protocol with static keys and small codebase.",
        },
      },
      {
        term: "Split Tunnel",
        definition: {
          ar: "نفق يمرر شبكة العمل فقط وتصفحك يخرج مباشرة.",
          en: "Tunnel passing only the work network while browsing exits directly.",
        },
      },
      {
        term: "DNS Leak",
        definition: {
          ar: "خروج استعلامات الأسماء خارج النفق مكشوفة للشبكة المحلية.",
          en: "Name queries exiting outside the tunnel exposed to the local network.",
        },
      },
      {
        term: "Least Privilege",
        definition: {
          ar: "صلاحية بقدر الحاجة فقط: خوادم ومنافذ محددة لا شبكة كاملة.",
          en: "Only as much access as needed: specific servers/ports, not the whole network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: حقيقة نفق\nip route show default\ncurl -s https://api.ipify.org; echo ' <- exit sites see'\n# Start your VPN and run again: table + exit tell full vs split",
    quiz: [
      {
        questionAr:
          "VPN تجاري شغال وتسجل دخولك لبريدك. من يعرف هويتك رغم النفق؟",
        questionEn:
          "Commercial VPN on and you log into your mail. Who knows your identity despite the tunnel?",
        optionsAr: [
          "مزود البريد بحسابك ومزود VPN بوجهاتك؛ نقلت الثقة ولم تلغها",
          "لا أحد إطلاقًا",
          "مزود إنترنتك المحلي يرى محتوى بريدك",
          "كل مواقع العالم تعرف اسمك",
        ],
        optionsEn: [
          "Mail provider by your account and VPN provider by your destinations; trust moved, not abolished",
          "Nobody at all",
          "Your local ISP sees your mail content",
          "Every site in the world knows your name",
        ],
        answer: 0,
        explanationAr:
          "النفق يحمي الطريق المحلي؛ طرفا النفق والحساب يعرفان ما يخصهما.",
        explanationEn:
          "The tunnel protects the local path; tunnel ends and the account know their parts.",
      },
      {
        questionAr:
          "جدول توجيه بعد VPN فيه مسار 10.60.0.0/16 عبر wg0 وافتراضي عبر بوابة البيت. نوع النفق؟",
        questionEn:
          "Routing table after VPN has 10.60.0.0/16 via wg0 and default via home gateway. Tunnel type?",
        optionsAr: [
          "كامل: كل شيء بالنفق",
          "مقسم: شبكة الشركة بالنفق وتصفحك مباشرة من البيت",
          "لا نفق أصلًا",
          "نفق مزدوج",
        ],
        optionsEn: [
          "Full: everything via tunnel",
          "Split: company network via tunnel, browsing direct from home",
          "No tunnel at all",
          "Double tunnel",
        ],
        answer: 1,
        explanationAr: "افتراضي خارج النفق ومسار شركة داخله تعريف المقسم.",
        explanationEn:
          "Default outside tunnel with company route inside defines split.",
      },
      {
        questionAr:
          "موظف راحل وما زال مفتاح VPN الخاص به فعالًا وصلاحيته الشبكة كلها. الخطر والإصلاح؟",
        questionEn:
          "A leaver's VPN key remains active with whole-network privilege. Risk and fix?",
        optionsAr: [
          "لا خطر إن كان موثوقًا سابقًا",
          "الخطر سرعة فقط",
          "باب مفتوح لقلب الشركة؛ إلغاء فوري ومفاتيح فردية وأقل امتياز مستقبلًا",
          "يكفي تغيير كلمة Wi-Fi",
        ],
        optionsEn: [
          "No risk if formerly trusted",
          "Risk is only speed",
          "Open door to company heart; immediate revocation, per-user keys and least privilege henceforth",
          "Changing Wi-Fi password suffices",
        ],
        answer: 2,
        explanationAr:
          "صلاحية راحل فعالة ثغرة إدارية كلاسيكية؛ الإلغاء يوم الرحيل قاعدة.",
        explanationEn:
          "Active leaver access is a classic administrative hole; revocation on departure day is the rule.",
      },
      {
        questionAr:
          "حركة VPN مشفرة لكن استعلامات DNS تخرج لمحلل مزودك المحلي. اسم العطل وأثره؟",
        questionEn:
          "VPN traffic encrypted but DNS queries exit to your local provider's resolver. Fault name and effect?",
        optionsAr: [
          "عاصفة بث",
          "NAT مزدوج",
          "تداخل قنوات",
          "تسرب DNS: مزودك يرى أسماء مواقعك رغم تشفير الحركة",
        ],
        optionsEn: [
          "Broadcast storm",
          "Double NAT",
          "Channel overlap",
          "DNS leak: your provider sees site names despite encrypted traffic",
        ],
        answer: 3,
        explanationAr:
          "الأسماء وحدها خريطة اهتماماتك؛ DNS يجب أن يسافر داخل النفق.",
        explanationEn:
          "Names alone map your interests; DNS must travel inside the tunnel.",
      },
    ],
  },
  {
    slug: "ipv6-fundamentals",
    titleAr: "IPv6: عناوين وفيرة وأنواعها وتهيئة بلا NAT وانتقال من IPv4",
    titleEn:
      "IPv6: abundant addresses, their types, NAT-free configuration, and transition from IPv4",
    summaryAr:
      "IPv6 إجابة نفاد IPv4: عناوين 128 بت بعدد فلكي يعيد لكل جهاز عنوانًا عامًا قابلًا للتوجيه ويلغي حاجة NAT وترجمته. كتابة سداسية عشرية بمجموعات واختصار أصفار، وأنواع عناوين عالمية ومحلية رابط وخاصة فريدة، وتهيئة ذاتية SLAAC من إعلانات موجّه بلا خادم DHCP بالضرورة، واكتشاف جيران NDP يحل محل ARP وICMPv6 قلب التشغيل لا إضافة. فهم IPv6 اليوم ضرورة مهنية: شبكات جوال وسحابة ومزودون يعملون به أصلًا ولو لم تلاحظ، والجدار الناري وحده حارس باب جهازك العام.",
    summaryEn:
      "IPv6 is the answer to IPv4 exhaustion: 128-bit addresses in astronomical count restoring every device a publicly routable address and abolishing NAT's need and translation. Hexadecimal group notation with zero compression, global, link-local, and unique-local address types, SLAAC self-configuration from router advertisements without necessarily a DHCP server, and Neighbor Discovery replacing ARP with ICMPv6 at operations' heart, not an add-on. Understanding IPv6 today is professional necessity: mobile networks, cloud, and providers already run it whether you noticed, and the firewall alone guards your public device's door.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8200",
    prerequisitesAr: [
      "عنونة IPv4 وتقسيمها ونفادها وNAT من وحدتين سابقتين.",
      "سداسي عشري أساسي من درس MAC.",
      "جهاز قد يملك IPv6 أصلًا دون أن تدري.",
    ],
    prerequisitesEn: [
      "IPv4 addressing, subnetting, exhaustion, and NAT from two prior units.",
      "Basic hexadecimal from the MAC lesson.",
      "A device possibly already holding IPv6 unnoticed.",
    ],
    objectivesAr: [
      "قراءة عنوان IPv6 واختصاره الصحيح بضغط أصفار :: مرة واحدة.",
      "تمييز عنوان عالمي ومحلي رابط fe80 وخاص فريد fd00 وloopback ‏::1.",
      "شرح SLAAC وإعلانات الموجّه RA واكتشاف الجيران NDP بديل ARP.",
      "تخطيط تقسيم بادئة /48 إلى شبكات /64 وظيفية.",
      "وصف تشغيل مزدوج Dual Stack وأمن IPv6 بجدار ناري بلا NAT.",
    ],
    objectivesEn: [
      "Read an IPv6 address and compress it correctly with :: zero compression once.",
      "Distinguish global, link-local fe80, unique-local fd00, and loopback ::1 addresses.",
      "Explain SLAAC, router advertisements, and Neighbor Discovery replacing ARP.",
      "Plan splitting a /48 prefix into functional /64 networks.",
      "Describe dual-stack operation and IPv6 security with firewall, no NAT.",
    ],
    explanationAr: [
      "العنوان 128 بت يكتب ثماني مجموعات سداسية عشرية من أربع خانات: 2001:0db8:0000:0000:0000:ff00:0042:8329. اختصاران: أصفار قيادية في المجموعة تحذف، وسلسلة مجموعات صفرية متتالية واحدة تضغط :: مرة واحدة فقط في العنوان، فيصبح 2001:db8::ff00:42:8329. بادئة /64 تعني أول 64 بت شبكة وآخرها معرف واجهة، وهي الشبكة القياسية في IPv6 مهما كبر عدد الأجهزة؛ تقسيمك يحدث فوق /64 بتخصيص شبكات كاملة لا بتضييق مضيفين كما IPv4. مزود يمنحك /48 أو /56 فيقسمه موجّهك شبكات /64 لأقسامك وVLANs.",
      "أنواع العناوين: عالمي Global يبدأ غالبًا 2 أو 3 قابل للتوجيه على الإنترنت، محلي رابط Link-Local يبدأ fe80 يعمل داخل الرابط الواحد فقط وكل واجهة IPv6 تملكه تلقائيًا حتى بلا موجّه، خاص فريد Unique Local يبدأ fd00 نظير RFC1918 لشبكات داخلية بلا إنترنت، وloopback ‏::1 جهازك نفسه. جهاز واحد يحمل عناوين IPv6 عدة معًا بأنواع مختلفة، واختيار عنوان المصدر قرار نظام تشغيل بقواعد أفضلية لا عشوائية.",
      "التهيئة الذاتية SLAAC: موجّه يبث إعلانات RA فيها بادئة الشبكة وبوابته، فيبني كل جهاز عنوانه العالمي بدمج البادئة بمعرف واجهة يولّده عشوائيًا لخصوصيته ويتحقق من عدم تكراره باكتشاف جيران، بلا خادم DHCP ولا بركة ولا إيجار عنوان. DHCPv6 موجود لخيارات إضافية أو تحكم مركزي، لكن الشبكة تعمل بدونه. اكتشاف الجيران NDP عبر ICMPv6 يحل محل ARP: طلب جار بث متعدد محدود ورد بعنوان MAC، واكتشاف موجّه وبوابة وMTU في منظومة واحدة — حجب ICMPv6 كله «أمنيًا» يكسر IPv6 نفسه.",
      "الانتقال تشغيل مزدوج Dual Stack: جهاز وشبكة يعملان IPv4 وIPv6 معًا سنوات، والتطبيق يختار IPv6 أولًا غالبًا بسباق Happy Eyeballs يخفي بطء أحدهما. أمنيًا غياب NAT يعني جهازك بعنوان عام قابل للوصول نظريًا من الإنترنت، والجدار الناري في موجّهك يمنع واردًا غير مطلوب افتراضيًا كما كان NAT عرضيًا، لكن بسياسة صريحة هذه المرة. تعطيل IPv6 خوفًا منه يتركك أعمى عنه بينما أجهزتك قد تستخدمه عبر أنفاق؛ افهمه وراقبه وجدّره ناريًا.",
    ],
    explanationEn: [
      "The 128-bit address writes as eight hex groups of four digits: 2001:0db8:0000:0000:0000:ff00:0042:8329. Two abbreviations: leading zeros in a group drop, and one run of consecutive zero groups compresses to :: only once per address, becoming 2001:db8::ff00:42:8329. Prefix /64 means first 64 bits network, last interface ID—the standard IPv6 network however many devices; your splitting happens above /64 allocating whole networks, not squeezing hosts as in IPv4. A provider grants you /48 or /56 and your router splits it into /64 networks for departments and VLANs.",
      "Address types: Global usually starting 2 or 3, internet-routable; Link-Local starting fe80, working only on the single link, every IPv6 interface holding one automatically even without a router; Unique Local starting fd00, the RFC1918 counterpart for internal networks without internet; and loopback ::1, your own device. One device carries several IPv6 addresses of different types simultaneously, source-address selection being an OS preference-rules decision, not randomness.",
      "SLAAC self-configuration: a router broadcasts Router Advertisements with the network prefix and itself as gateway; each device builds its global address merging prefix with a randomly generated interface ID for privacy and verifies uniqueness via neighbor discovery—no DHCP server, pool, or lease. DHCPv6 exists for extra options or central control, but the network works without it. Neighbor Discovery via ICMPv6 replaces ARP: multicast neighbor solicitation and MAC reply, plus router and MTU discovery in one system—blocking all ICMPv6 'for security' breaks IPv6 itself.",
      "Transition is dual stack: device and network run IPv4 and IPv6 together for years, applications usually preferring IPv6 with Happy Eyeballs racing hiding either's slowness. Security-wise, no NAT means your device holds a theoretically internet-reachable public address, and your router's firewall denies unsolicited inbound by default as NAT incidentally did, but by explicit policy this time. Disabling IPv6 out of fear leaves you blind to it while devices may use it via tunnels; understand it, monitor it, firewall it.",
    ],
    sections: [
      {
        title: {
          ar: "عناوين IPv6 على جهازك الآن",
          en: "IPv6 addresses on your device now",
        },
        paragraphs: {
          ar: [
            "اعرض عناوين جهازك: غالبًا تجد fe80 محلي رابط على كل واجهة، وربما عنوانًا عالميًا إن مزودك يمنح IPv6، و::1 loopback. كل عنوان بنوعه ووظيفته، وتعددها طبيعي لا خطأ إعداد. واختبر وصول IPv6 بping لعنوان معروف واسم يحل AAAA وقارن زمنه بـIPv4.",
            "غياب عنوان عالمي مع وجود fe80 يعني شبكتك المحلية جاهزة IPv6 ومزودك أو موجّهك لا يمنح بادئة عالمية بعد — تشخيص دقيق بدل «IPv6 لا يعمل».",
          ],
          en: [
            "Display your device's addresses: usually an fe80 link-local on every interface, perhaps a global address if your provider grants IPv6, and ::1 loopback. Each address with type and job; multiplicity is normal, not misconfiguration. Test IPv6 reachability pinging a known address and a name resolving AAAA, comparing its time with IPv4.",
            "No global address with fe80 present means your LAN is IPv6-ready and your provider or router grants no global prefix yet—a precise diagnosis instead of 'IPv6 doesn't work'.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ip -6 addr show\nip -6 route show | head\nping -6 -c 2 2606:4700:4700::1111   # DNS Cloudflare عبر IPv6\ndig example.com AAAA +short",
          explanation: {
            ar: "عناوين ومسارات ووصول IPv6 فعلي من جهازك.",
            en: "IPv6 addresses, routes, and actual reachability from your device.",
          },
          expectedOutput:
            "inet6 fe80::3e22:fbff:fe8a:104d/64 scope link\ninet6 2001:db8:abcd:1::42/64 scope global\n64 bytes from 2606:4700:4700::1111: time=18 ms",
        },
        table: {
          title: { ar: "أنواع عناوين IPv6", en: "IPv6 address types" },
          headers: {
            ar: ["النوع", "يبدأ بـ", "النطاق"],
            en: ["Type", "Starts with", "Scope"],
          },
          rows: [
            {
              cellsAr: ["عالمي Global", "2 أو 3 غالبًا", "الإنترنت كله"],
              cellsEn: ["Global", "Usually 2 or 3", "Whole internet"],
            },
            {
              cellsAr: ["محلي رابط Link-Local", "fe80", "رابط واحد فقط"],
              cellsEn: ["Link-Local", "fe80", "Single link only"],
            },
            {
              cellsAr: ["خاص فريد Unique Local", "fd00", "شبكة داخلية"],
              cellsEn: ["Unique Local", "fd00", "Internal network"],
            },
            {
              cellsAr: ["Loopback", "::1", "الجهاز نفسه"],
              cellsEn: ["Loopback", "::1", "The device itself"],
            },
            {
              cellsAr: [
                "توثيق Documentation",
                "2001:db8",
                "أمثلة فقط لا إنتاج",
              ],
              cellsEn: [
                "Documentation",
                "2001:db8",
                "Examples only, not production",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 2001:db8 للتوثيق فقط",
            en: "Note: 2001:db8 is documentation only",
          },
          body: {
            ar: "كتلة 2001:db8 محجوزة أمثلة وكتبًا لا تُوجَّه إنتاجيًا؛ أمثلة الدرس منها قصدًا.",
            en: "The 2001:db8 block is reserved for examples and books, not production routing; lesson examples use it deliberately.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم /48 إلى شبكات /64 وظيفية",
          en: "Splitting a /48 into functional /64 networks",
        },
        paragraphs: {
          ar: [
            "مزود منح شركتك 2001:db8:abcd::/48. بتات بين /48 و/64 ستة عشر بتًا لشبكاتك: 65536 شبكة /64. خصّص وظيفيًا كما VLANs: مستخدمون 2001:db8:abcd:10::/64 وخوادم :20::/64 وضيوف :30::/64 وكاميرات :40::/64 وإدارة :99::/64 — رقم الشبكة يطابق VLAN فيقرأ المخطط نفسه بلغتين. وفرة العناوين تلغي حساب مضيفين ضيقًا وتنقل التفكير لتخصيص شبكات واضحة.",
            "لا تقسّم أضيق من /64 لشبكات أجهزة عادية؛ SLAAC يتطلب /64، وتضييقها يكسر تهيئة ذاتية لأجهزة كثيرة. الاستثناء وصلات موجّهين /127 نظير /30 في IPv4.",
          ],
          en: [
            "A provider grants your company 2001:db8:abcd::/48. Bits between /48 and /64 are sixteen for your networks: 65,536 /64 networks. Allocate functionally as VLANs: users 2001:db8:abcd:10::/64, servers :20::/64, guests :30::/64, cameras :40::/64, management :99::/64—network number matching VLAN so the diagram reads itself in two languages. Address abundance abolishes tight host counting and moves thinking to clear network allocation.",
            "Do not split narrower than /64 for ordinary device networks; SLAAC requires /64 and narrowing breaks many devices' self-configuration. The exception is router links /127, counterpart of IPv4 /30.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nsite = ipaddress.ip_network('2001:db8:abcd::/48')\nfor name, num in [('Users',0x10),('Servers',0x20),('Guests',0x30),\n                  ('Cameras',0x40),('Mgmt',0x99)]:\n    net = ipaddress.ip_network(f'2001:db8:abcd:{num:x}::/64')\n    print(name, net, 'inside site:', net.subnet_of(site))\nprint('total /64 networks in /48:', 2**16)",
          explanation: {
            ar: "خطة IPv6 وظيفية متحقق من احتوائها في بادئة الموقع.",
            en: "Functional IPv6 plan verified contained in the site prefix.",
          },
          expectedOutput:
            "Users 2001:db8:abcd:10::/64 inside site: True\nServers 2001:db8:abcd:20::/64 inside site: True\nGuests 2001:db8:abcd:30::/64 inside site: True\nCameras 2001:db8:abcd:40::/64 inside site: True\nMgmt 2001:db8:abcd:99::/64 inside site: True\ntotal /64 networks in /48: 65536",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: طابق رقم شبكة IPv6 مع VLAN",
            en: "Tip: match IPv6 network number to VLAN",
          },
          body: {
            ar: "شبكة :30::/64 على VLAN 30 تجعل المخطط والتشخيص يقرآن نفسيهما بلا جدول ترجمة.",
            en: "Network :30::/64 on VLAN 30 makes diagram and diagnosis read themselves without a translation table.",
          },
        },
      },
      {
        title: { ar: "أمن IPv6 بلا NAT", en: "IPv6 security without NAT" },
        paragraphs: {
          ar: [
            "جهاز بعنوان عالمي وجدار ناري موجّه يمنع واردًا غير مطلوب افتراضيًا محمي بسياسة صريحة؛ افتح منفذًا لخدمة IPv6 بقرار واعٍ كإعادة توجيه IPv4 تمامًا. راجع قواعد جدار IPv6 في موجّهك كما تراجع إعادة توجيه IPv4، فثغرة IPv6 مفتوحة بجانب IPv4 مقفل باب خلفي كلاسيكي في شبكات مزدوجة.",
            "عناوين خصوصية مؤقتة يولّدها الجهاز لاتصالات صادرة تتغير دوريًا فلا تتبع جهازك بعنوان ثابت عبر المواقع؛ تحقق من تفعيلها في نظامك. وICMPv6 لا يُحجب كله: رسائل اكتشاف جيران وRA وPacket Too Big حيوية، والجدار الذكي يسمح اللازم ويمنع الباقي.",
          ],
          en: [
            "A device with a global address and a router firewall denying unsolicited inbound by default is protected by explicit policy; opening a port for an IPv6 service is a conscious decision exactly like IPv4 forwarding. Review your router's IPv6 firewall rules as you review IPv4 forwarding, because an open IPv6 hole beside locked IPv4 is a classic back door in dual-stack networks.",
            "Temporary privacy addresses generated for outbound connections rotate periodically so your device is not tracked by a fixed address across sites; verify they are enabled in your OS. ICMPv6 is not blocked wholesale: neighbor discovery, RA, and Packet Too Big messages are vital; a smart firewall allows the necessary and denies the rest.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ip -6 addr show | grep -E 'inet6.*global'\n# Temporary privacy addresses appear as 'temporary' / 'deprecated'\n# فحص موجه: جدار IPv6 ناري يعمل، وارد رفض افتراضي,\n# no pinhole rules you do not recognize",
          explanation: {
            ar: "عناوين عالمية وخصوصية مؤقتة وجدار IPv6: سطحك الجديد مراجعًا.",
            en: "Global and temporary privacy addresses and IPv6 firewall: your new surface reviewed.",
          },
          expectedOutput:
            "inet6 2001:db8:abcd:1:8f3a:.../64 scope global temporary",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: باب IPv6 الخلفي بجانب IPv4 المقفل",
            en: "Security: the IPv6 back door beside locked IPv4",
          },
          body: {
            ar: "شبكة مزدوجة بجدار IPv4 صارم وIPv6 مفتوح بلا مراجعة ثغرة كلاسيكية؛ راجع الاثنين معًا دائمًا.",
            en: "Dual-stack with strict IPv4 firewall and unreviewed open IPv6 is a classic hole; always review both together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضغط :: مرتين في عنوان واحد",
          en: "Mistake: compressing :: twice in one address",
        },
        body: {
          ar: ":: مرة واحدة فقط وإلا استحال معرفة عدد المجموعات الصفرية في كل موضع.",
          en: ":: only once, else zero-group counts per position become unknowable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم شبكة أجهزة أضيق من /64",
          en: "Mistake: splitting a device network narrower than /64",
        },
        body: {
          ar: "SLAAC يتطلب /64؛ التضييق يكسر تهيئة ذاتية لأجهزة كثيرة صامتًا.",
          en: "SLAAC requires /64; narrowing silently breaks many devices' self-configuration.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حجب ICMPv6 كله أمنيًا",
          en: "Mistake: blocking all ICMPv6 for security",
        },
        body: {
          ar: "اكتشاف جيران وRA وPacket Too Big حيوية؛ حجبها يكسر IPv6 نفسه.",
          en: "Neighbor discovery, RA, and Packet Too Big are vital; blocking them breaks IPv6 itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختصر ووسّع عناوين IPv6",
          en: "Exercise: compress and expand IPv6 addresses",
        },
        prompt: {
          ar: "اختصر: 2001:0db8:0000:0000:0001:0000:0000:0001 وfe80:0000:0000:0000:3e22:fbff:fe8a:104d، ووسّع ::1 و2001:db8:abcd::42، ثم تحقق بسكربت.",
          en: "Compress 2001:0db8:0000:0000:0001:0000:0000:0001 and fe80:0000:0000:0000:3e22:fbff:fe8a:104d; expand ::1 and 2001:db8:abcd::42; then verify by script.",
        },
        requirements: {
          ar: ["قاعدة :: مرة واحدة مطبقة صراحة.", "سكربت تحقق ipaddress."],
          en: [
            "Single :: rule applied explicitly.",
            "ipaddress verification script.",
          ],
        },
        hint: {
          ar: "احذف أصفارًا قيادية أولًا ثم اضغط أطول سلسلة صفرية واحدة.",
          en: "Drop leading zeros first, then compress the longest single zero run.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nfor a in ('2001:0db8:0000:0000:0001:0000:0000:0001',\n          'fe80:0000:0000:0000:3e22:fbff:fe8a:104d'):\n    print(a, '->', ipaddress.ip_address(a).compressed)\nfor a in ('::1', '2001:db8:abcd::42'):\n    print(a, '->', ipaddress.ip_address(a).exploded)",
          explanation: {
            ar: "2001:db8:0:0:1::1 وfe80::3e22:fbff:fe8a:104d مختصرة، وتوسيع كامل للآخرين.",
            en: "2001:db8:0:0:1::1 and fe80::3e22:fbff:fe8a:104d compressed; full expansion for the others.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة IPv6 لمكتب الوحدة الأولى",
          en: "Exercise: IPv6 plan for the unit-one office",
        },
        prompt: {
          ar: "حوّل شبكات مكتب الوحدة الأولى الخمس إلى خطة IPv6 من بادئة موقع /48: شبكة /64 لكل وظيفة برقم يطابق VLAN وبوابة وجدار ناري وسياسات ضيوف وكاميرات.",
          en: "Convert the unit-one office's five networks into an IPv6 plan from a site /48: a /64 per function numbered matching VLAN, gateway, firewall, and guest/camera policies.",
        },
        requirements: {
          ar: [
            "بادئة موقع وشبكات وظيفية موثقة.",
            "سياسة جدار IPv6 صريحة بلا اعتماد NAT.",
          ],
          en: [
            "Documented site prefix and functional networks.",
            "Explicit IPv6 firewall policy without relying on NAT.",
          ],
        },
        hint: {
          ar: "طابق أرقام :10 و:20 و:30 و:40 و:99 مع VLANs كما في الدرس.",
          en: "Match :10, :20, :30, :40, :99 numbers to VLANs as in the lesson.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nsite = ipaddress.ip_network('2001:db8:60::/48')\nfor name, n in [('Users',0x10),('Servers',0x20),('Guests',0x30),\n                ('Cameras',0x40),('Mgmt',0x99)]:\n    net = ipaddress.ip_network(f'2001:db8:60:{n:x}::/64')\n    assert net.subnet_of(site)\n    print(name, net)\nprint('Firewall: inbound default deny; guests internet-only')",
          explanation: {
            ar: "خطة IPv6 كاملة محتواة في بادئة الموقع بسياسة جدار صريحة.",
            en: "Complete IPv6 plan contained in site prefix with explicit firewall policy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "128 بت واختصار :: مرة واحدة وشبكة قياسية /64 لا تُضيَّق لأجهزة عادية.",
      "أنواع: عالمي وfe80 محلي رابط وfd00 خاص فريد و::1 جهازك، وتعددها طبيعي.",
      "SLAAC من إعلانات موجّه بلا DHCP بالضرورة، وNDP عبر ICMPv6 بديل ARP.",
      "بادئة /48 تقسم 65536 شبكة /64 وظيفية تطابق VLANs.",
      "بلا NAT الجدار الناري حارس الباب؛ راجع IPv6 مع IPv4 دائمًا.",
    ],
    takeawaysEn: [
      "128 bits, :: compression once, and standard /64 networks never narrowed for ordinary devices.",
      "Types: global, fe80 link-local, fd00 unique-local, ::1 yourself; multiplicity is normal.",
      "SLAAC from router advertisements without necessarily DHCP; NDP via ICMPv6 replaces ARP.",
      "A /48 splits into 65,536 functional /64 networks matching VLANs.",
      "Without NAT the firewall guards the door; always review IPv6 alongside IPv4.",
    ],
    glossary: [
      {
        term: "SLAAC",
        definition: {
          ar: "تهيئة ذاتية: جهاز يبني عنوانه من بادئة إعلان موجّه.",
          en: "Self-configuration: device builds its address from a router-advertised prefix.",
        },
      },
      {
        term: "Link-Local",
        definition: {
          ar: "عنوان fe80 يعمل داخل رابط واحد فقط وكل واجهة تملكه.",
          en: "fe80 address working only on one link; every interface holds one.",
        },
      },
      {
        term: "NDP",
        definition: {
          ar: "اكتشاف جيران عبر ICMPv6 بديل ARP واكتشاف موجّهات.",
          en: "Neighbor discovery via ICMPv6 replacing ARP, plus router discovery.",
        },
      },
      {
        term: "Dual Stack",
        definition: {
          ar: "تشغيل IPv4 وIPv6 معًا على جهاز وشبكة واحدة.",
          en: "Running IPv4 and IPv6 together on one device and network.",
        },
      },
      {
        term: "Privacy Address",
        definition: {
          ar: "عنوان عالمي مؤقت متغير لاتصالات صادرة ضد التتبع.",
          en: "Rotating temporary global address for outbound connections against tracking.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: IPv6 على جهازك\nip -6 addr show | grep inet6\nping -6 -c 2 2606:4700:4700::1111\ndig example.com AAAA +short",
    quiz: [
      {
        questionAr:
          "اختصار صحيح لعنوان 2001:0db8:0000:0000:0000:0000:0000:0001؟",
        questionEn:
          "Correct compression of 2001:0db8:0000:0000:0000:0000:0000:0001?",
        optionsAr: ["2001:db8::1", "2001:db8:::1", "2001::db8::1", "21:db8::1"],
        optionsEn: ["2001:db8::1", "2001:db8:::1", "2001::db8::1", "21:db8::1"],
        answer: 0,
        explanationAr:
          "أصفار قيادية تحذف وسلسلة صفرية واحدة تضغط :: مرة واحدة.",
        explanationEn:
          "Leading zeros drop and one zero run compresses to :: once.",
      },
      {
        questionAr: "جهاز بلا موجّه IPv6 يملك عنوان fe80::... هل هذا خطأ إعداد؟",
        questionEn:
          "A device with no IPv6 router holds an fe80::... address. Misconfiguration?",
        optionsAr: [
          "نعم: احذفه فورًا",
          "لا: محلي رابط تلقائي على كل واجهة يعمل داخل الرابط فقط",
          "نعم: يعني اختراقًا",
          "لا: إنه عنوان عالمي",
        ],
        optionsEn: [
          "Yes: delete it immediately",
          "No: automatic link-local on every interface, working only on the link",
          "Yes: it means a breach",
          "No: it is a global address",
        ],
        answer: 1,
        explanationAr: "fe80 هوية محلية تلقائية أساس اكتشاف الجيران والموجّهات.",
        explanationEn:
          "fe80 is automatic local identity, basis of neighbor and router discovery.",
      },
      {
        questionAr:
          "شبكة أجهزة قُسمت /120 توفيرًا للعناوين ففشلت تهيئة أجهزة كثيرة ذاتيًا. السبب؟",
        questionEn:
          "A device network split as /120 to save addresses; many devices failed self-configuration. Cause?",
        optionsAr: [
          "العناوين نفدت",
          "DNS ميت",
          "SLAAC يتطلب /64؛ تضييقها يكسر التهيئة الذاتية",
          "قناة Wi-Fi مزدحمة",
        ],
        optionsEn: [
          "Addresses ran out",
          "DNS dead",
          "SLAAC requires /64; narrowing breaks self-configuration",
          "Crowded Wi-Fi channel",
        ],
        answer: 2,
        explanationAr: "وفرة IPv6 تلغي التوفير؛ /64 قياسية لأي شبكة أجهزة.",
        explanationEn:
          "IPv6 abundance abolishes saving; /64 is standard for any device network.",
      },
      {
        questionAr:
          "جدار IPv4 صارم وIPv6 مفتوح بلا قواعد في شبكة مزدوجة. الحكم الأمني؟",
        questionEn:
          "Strict IPv4 firewall and rule-free open IPv6 in a dual-stack network. Security verdict?",
        optionsAr: [
          "آمن لأن IPv6 أحدث",
          "آمن لأن NAT يحمي الاثنين",
          "لا يهم ما دام IPv4 مقفلًا",
          "باب خلفي كلاسيكي: جهاز عام IPv6 مكشوف بجانب IPv4 المقفل",
        ],
        optionsEn: [
          "Safe because IPv6 is newer",
          "Safe because NAT protects both",
          "Irrelevant while IPv4 is locked",
          "Classic back door: public IPv6 device exposed beside locked IPv4",
        ],
        answer: 3,
        explanationAr:
          "بلا NAT الجدار وحده الحارس؛ مراجعة البروتوكولين معًا واجبة.",
        explanationEn:
          "Without NAT the firewall alone guards; reviewing both protocols together is mandatory.",
      },
    ],
  },
  {
    slug: "network-diagnostics-tools",
    titleAr: "أدوات التشخيص: ping وtraceroute وdig وss بمنهج طبقات صارم",
    titleEn:
      "Diagnostic tools: ping, traceroute, dig, and ss with strict layer method",
    summaryAr:
      "التشخيص الشبكي مهنة داخل المهنة: أدوات قليلة بمنهج صارم تعزل أي عطل في طبقة واحدة بدليل. ping يختبر وصول ICMP وزمنه وفقدانه، وtraceroute يرسم القفزات وموضع الانقطاع، وdig يفصل DNS عن الشبكة، وss يكشف منافذ واتصالات جهازك، وcurl يختبر سلسلة ويب كاملة مرحلة مرحلة. المنهج من الأسفل إلى الأعلى دائمًا: رابط، بوابة، عنوان رقمي خارجي، اسم، منفذ، تطبيق — كل نجاح يبرّئ طبقة وما تحتها، وأول فشل موضع العطل. من يتقن هذا لا يعيد تشغيل كل شيء عشوائيًا أبدًا.",
    summaryEn:
      "Network diagnosis is a profession within the profession: few tools with strict method isolate any fault to one layer with evidence. ping tests ICMP reachability, time, and loss; traceroute draws hops and the break point; dig separates DNS from network; ss reveals your device's ports and connections; curl tests a full web chain stage by stage. Method is always bottom-up: link, gateway, external numeric address, name, port, application—each success clears a layer and below, first failure is the fault's location. Master this and you never randomly reboot everything again.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc792",
    prerequisitesAr: [
      "دروس الطبقات وDNS وTCP وDHCP كلها؛ هذا درس تجميعها أدوات.",
      "طرفية بأدوات ping وtraceroute وdig وss وcurl.",
      "عطل حقيقي أو مزروع للتدريب عليه.",
    ],
    prerequisitesEn: [
      "Layers, DNS, TCP, and DHCP lessons all; this gathers them as tools.",
      "Terminal with ping, traceroute, dig, ss, and curl.",
      "A real or planted fault to practice on.",
    ],
    objectivesAr: [
      "استخدام ping قياس وصول وتأخير وفقدان وتفسير نتائجه بحدود ICMP.",
      "قراءة traceroute قفزات وموضع انقطاع ونجوم صامتة بلا ذعر.",
      "فصل أعطال DNS عن الشبكة بـdig ومقارنة محللات ومصدر موثوق.",
      "فحص منافذ واتصالات محلية بـss وربطها بعمليات وحالات TCP.",
      "تنفيذ منهج طبقات كامل على عطل مجهول وتوثيق عزل سببه بدليل.",
    ],
    objectivesEn: [
      "Use ping to measure reachability, latency, and loss, interpreting results within ICMP limits.",
      "Read traceroute hops, break point, and silent stars without panic.",
      "Separate DNS faults from network with dig, comparing resolvers and authoritative source.",
      "Inspect local ports and connections with ss tied to processes and TCP states.",
      "Execute full layer method on an unknown fault, documenting cause isolation with evidence.",
    ],
    explanationAr: [
      "ping يرسل ICMP Echo ويقيس الرد: زمن ذهاب وعودة لكل حزمة ونسبة فقدان وتفاوت اهتزاز. ping البوابة يختبر LAN كلها: رابطك ومبدّلك وبوابتك. ping عنوان رقمي خارجي يضيف مزودك والإنترنت. ping اسم يضيف DNS. ثلاثتها بترتيبها منهج عزل كامل في ثلاثين ثانية. حدوده: بعض الخوادم والجدر تمنع ICMP فلا ترد رغم سلامتها، ونجاح ping لا يثبت سلامة منفذ أو تطبيق — هو اختبار طبقة شبكة فقط، وتفسيره خارج طبقته خطأ مبتدئين كلاسيكي.",
      "traceroute يستغل عمر الحزمة TTL: يرسل حزمًا بعمر 1 ثم 2 ثم 3، فكل موجّه ينتهي عنده العمر يرد ICMP Time Exceeded معلنًا نفسه، فتترسم القفزات بأزمنتها حتى الوجهة. نجوم صامتة في قفزة وسيطة غالبًا موجّه يمنع أو يحدّ ردود ICMP لا انقطاع طريق، ما دامت قفزات بعدها ترد. انقطاع حقيقي: ردود تتوقف عند قفزة ولا شيء بعدها أبدًا. قفزة زمنها يقفز فجأة ويبقى مرتفعًا بعدها موضع ازدحام أو مسافة، وقفزة وحيدة عالية ثم طبيعي بعدها موجّه بطيء الرد لا طريق بطيء.",
      "dig يفصل الاسم عن الشبكة: اسأل سجل A وقارن محلل مزودك بمحلل عام وبالمصدر الموثوق مباشرة، فتحدد ذاكرة قديمة أم سجلًا خاطئًا عند المصدر أم محللًا ميتًا. ss يفصل جهازك عن الشبكة: منفذ مستمع على أي عنوان وبأي عملية، واتصالات قائمة وحالاتها، ومنفذ مغلق يفسر رفضًا فوريًا. curl -v يجمع السلسلة ويبًا: DNS ثم TCP ثم TLS ثم HTTP مرحلة مرحلة برسائل فشل مميزة لكل طبقة.",
      "المنهج الكامل عند أي شكوى: عرّف العطل بدقة — من لا يصل ماذا منذ متى وهل الكل أم جهاز واحد؟ — ثم اصعد الطبقات: رابط وإشارة، عنوان وقناع وبوابة من DHCP، ping بوابة، ping رقمي خارجي، dig اسم، اتصال منفذ، طلب تطبيق. وثّق كل نتيجة قبل الانتقال، وغيّر شيئًا واحدًا في كل مرة عند الإصلاح ثم أعد الاختبار نفسه. إعادة تشغيل كل شيء قد تصلح عرضًا وتقتل دليل سبب، فيعود العطل بلا ذاكرة.",
    ],
    explanationEn: [
      "ping sends ICMP Echo and measures replies: round-trip time per packet, loss percentage, jitter variation. Pinging the gateway tests your whole LAN: link, switch, gateway. Pinging an external numeric address adds provider and internet. Pinging a name adds DNS. The three in order are a complete isolation method in thirty seconds. Its limits: some servers and firewalls block ICMP and never reply despite health, and ping success proves no port or application health—it is a network-layer test only, and interpreting it beyond its layer is a classic beginner error.",
      "traceroute exploits packet TTL: sending packets with TTL 1, then 2, then 3; each router where TTL expires replies ICMP Time Exceeded announcing itself, drawing hops with times to the destination. Silent stars at an intermediate hop usually mean a router blocking or rate-limiting ICMP replies, not a cut path, as long as later hops reply. A real break: replies stop at a hop and nothing beyond ever answers. A hop whose time jumps and stays high afterwards marks congestion or distance; a single high hop then normal beyond is a slow-replying router, not a slow path.",
      "dig separates name from network: query the A record comparing your provider resolver, a public resolver, and the authoritative source directly, pinpointing stale cache, wrong source record, or dead resolver. ss separates your device from the network: listening port on which address by which process, established connections and states, a closed port explaining instant refusal. curl -v gathers the web chain: DNS, then TCP, then TLS, then HTTP stage by stage with distinct failure messages per layer.",
      "Full method at any complaint: define the fault precisely—who cannot reach what since when, everyone or one device?—then climb layers: link and signal, address/mask/gateway from DHCP, ping gateway, ping external numeric, dig name, port connect, application request. Document each result before moving on, change one thing at a time when fixing, then re-run the same test. Rebooting everything may fix a symptom and kill cause evidence, so the fault returns memoryless.",
    ],
    sections: [
      {
        title: {
          ar: "ping ثلاثي العزل في ثلاثين ثانية",
          en: "The thirty-second ping isolation trio",
        },
        paragraphs: {
          ar: [
            "بوابة ثم رقمي خارجي ثم اسم: أول فشل موضع عطل. بوابة تفشل يعني LAN عندك: كابل أو Wi-Fi أو مبدّل أو بوابة ميتة. بوابة تنجح ورقمي يفشل يعني مزودًا أو بوابة بلا إنترنت أو توجيهًا. رقمي ينجح واسم يفشل يعني DNS وحده. ثلاثتها تنجح والموقع لا يفتح يعني منفذًا أو TLS أو تطبيقًا فوق الشبكة.",
            "أضف قياس فقدان واهتزاز بعدد حزم أكبر عند شكوى تقطع: فقدان 0% وتأخير ثابت شبكة صحية، فقدان متقطع بنمط زمني يربط بعطل رابط أو ازدحام ساعة ذروة.",
          ],
          en: [
            "Gateway, then external numeric, then name: first failure is the fault's location. Gateway fails means your LAN: cable, Wi-Fi, switch, or dead gateway. Gateway succeeds and numeric fails means provider, gateway without internet, or routing. Numeric succeeds and name fails means DNS alone. All three succeed and the site won't open means port, TLS, or application above the network.",
            "Add loss and jitter measurement with more packets for choppiness complaints: 0% loss and steady latency is a healthy network; intermittent patterned loss ties to link fault or peak-hour congestion.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ping -c 3 192.168.1.1      # 1 gateway: your LAN (use YOUR gateway)\nping -c 3 1.1.1.1          # 2 numeric: provider + internet\nping -c 3 example.com      # 3 name: adds DNS\nping -c 20 1.1.1.1 | tail -2   # loss % and jitter summary",
          explanation: {
            ar: "ثلاثي عزل ثم قياس فقدان: تشخيص طبقات في أربعة أوامر.",
            en: "Isolation trio then loss measurement: layer diagnosis in four commands.",
          },
          expectedOutput:
            "3 packets transmitted, 3 received, 0% packet loss\nrtt min/avg/max/mdev = 12.1/14.3/18.9/2.4 ms",
        },
        table: {
          title: {
            ar: "نتيجة ثلاثي ping وتفسيرها",
            en: "Ping trio result and interpretation",
          },
          headers: {
            ar: ["بوابة", "رقمي", "اسم", "العطل"],
            en: ["Gateway", "Numeric", "Name", "Fault"],
          },
          rows: [
            {
              cellsAr: ["يفشل", "—", "—", "LAN عندك"],
              cellsEn: ["Fails", "—", "—", "Your LAN"],
            },
            {
              cellsAr: ["ينجح", "يفشل", "—", "مزود أو توجيه خارجي"],
              cellsEn: [
                "Succeeds",
                "Fails",
                "—",
                "Provider or external routing",
              ],
            },
            {
              cellsAr: ["ينجح", "ينجح", "يفشل", "DNS وحده"],
              cellsEn: ["Succeeds", "Succeeds", "Fails", "DNS alone"],
            },
            {
              cellsAr: ["ينجح", "ينجح", "ينجح", "منفذ/TLS/تطبيق"],
              cellsEn: [
                "Succeeds",
                "Succeeds",
                "Succeeds",
                "Port/TLS/application",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: صمت ping لا يعني موت خادم",
            en: "Warning: ping silence does not mean a dead server",
          },
          body: {
            ar: "خوادم وجدر كثيرة تمنع ICMP وتخدم الويب طبيعيًا؛ اختبر المنفذ والتطبيق قبل إعلان الموت.",
            en: "Many servers and firewalls block ICMP while serving web normally; test port and application before declaring death.",
          },
        },
      },
      {
        title: {
          ar: "traceroute بلا ذعر من النجوم",
          en: "Traceroute without star panic",
        },
        paragraphs: {
          ar: [
            "اقرأ القفزات قصة طريق: بوابتك أولًا بزمن صغير، شبكة مزودك، عبور دولي يقفز زمنه عند محيط، ثم شبكة وجهة. نجوم في المنتصف مع ردود بعدها موجّه صامت ICMP لا انقطاع. توقف كامل بعد قفزة موضع بحث مع مزودك أو شبكة وجهة. وقارن traceroute عند سلامة كخط أساس، فبلا أساس لا تعرف تغيّر الطريق عند عطل.",
            "أدوات حديثة mtr تجمع ping وtraceroute مستمرًا بفقدان كل قفزة، فتفرق فقدان قفزة وسيطة صامتة ICMP عن فقدان حقيقي يستمر للوجهة.",
          ],
          en: [
            "Read hops as a path story: your gateway first with small time, provider network, international transit whose time jumps at an ocean, then destination network. Mid-path stars with replies beyond are an ICMP-silent router, not a break. Complete stop after a hop is a research point with your provider or destination network. Record a healthy traceroute as baseline; without one you cannot tell path change during a fault.",
            "Modern mtr combines continuous ping and traceroute with per-hop loss, distinguishing an ICMP-silent intermediate hop's apparent loss from real loss continuing to the destination.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "traceroute example.com\n# 1  192.168.1.1      1.2 ms   your gateway\n# 2  10.0.0.1         8.4 ms   provider\n# 3  * * *                     silent router (ICMP limited)\n# 4  ...              45 ms    replies resume = path alive\n# Windows: tracert example.com",
          explanation: {
            ar: "قفزات ونجوم صامتة وردود تستأنف: طريق حي رغم الصمت.",
            en: "Hops, silent stars, and resuming replies: a live path despite silence.",
          },
          expectedOutput:
            "traceroute to example.com, 30 hops max\n 1  192.168.1.1  1.2 ms\n12  93.184.216.34  68.1 ms",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس قبل العطل",
            en: "Tip: a baseline before the fault",
          },
          body: {
            ar: "احفظ traceroute وping سليمين لخدماتك الحرجة؛ المقارنة عند عطل تختصر ساعات تخمين.",
            en: "Save healthy traceroute and ping for your critical services; comparison during a fault saves guessing hours.",
          },
        },
      },
      {
        title: {
          ar: "ss وcurl: جهازك والتطبيق",
          en: "ss and curl: your device and the application",
        },
        paragraphs: {
          ar: [
            "ss -tuln منافذ مستمعة وss -tn اتصالات قائمة بحالات TCP: ESTABLISHED حية وTIME_WAIT إغلاق حديث طبيعي وSYN-SENT محاولة لا تكتمل تشير منفذًا مرشحًا صامتًا. عملية مالكة لكل منفذ تربط خدمة ببرنامجها. وcurl -v مرحلة مرحلة يختم السلسلة: حل اسم واتصال ومصافحة وطلب ورد، كل فشل برسالة طبقته.",
            "مهلة curl مقسمة أزمنة DNS واتصال وTLS وأول بايت تخبرك أي مرحلة بطيئة في شكوى «الموقع بطيء» بدل إحساس عام لا يقود إصلاحًا.",
          ],
          en: [
            "ss -tuln listening ports and ss -tn established connections with TCP states: ESTABLISHED live, TIME_WAIT normal recent close, SYN-SENT an attempt never completing pointing to a silently filtered port. Owning process per port ties service to program. And curl -v stage by stage seals the chain: name resolution, connect, handshake, request, reply—each failure with its layer's message.",
            "curl timing split into DNS, connect, TLS, and first-byte times tells you which stage is slow in a 'site is slow' complaint instead of a general feeling leading nowhere.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ss -tuln | head\nss -tn state established | head\ncurl -s -o /dev/null -w 'dns %{time_namelookup}s connect %{time_connect}s tls %{time_appconnect}s first-byte %{time_starttransfer}s total %{time_total}s\\n' https://example.com",
          explanation: {
            ar: "منافذ واتصالات وأزمنة مراحل ويب مقسمة تشخيصيًا.",
            en: "Ports, connections, and web stage times split diagnostically.",
          },
          expectedOutput:
            "dns 0.012s connect 0.045s tls 0.110s first-byte 0.210s total 0.230s",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: TIME_WAIT طبيعي لا تسرب",
            en: "Note: TIME_WAIT is normal, not a leak",
          },
          body: {
            ar: "حالة إغلاق TCP حديثة تحمي من حزم متأخرة؛ كثرتها بعد حمل عالٍ متوقعة لا عطل.",
            en: "A recent TCP close state guarding against late packets; many after heavy load are expected, not a fault.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: ipconfig وnetstat حرفيًا — هوية جهازك واتصالاته على Windows وLinux",
          en: "2026 review: ipconfig and netstat literally—your device identity and connections on Windows and Linux",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل على جهازك أنت: «الإنترنت لا يعمل» يبدأ بسؤالين: ما عنواني وبوابتي؟ وما الاتصالات المفتوحة الآن؟ (1) على Windows يعرض ipconfig /all كل واجهة: العنوان والقناع والبوابة وخوادم DNS وعنوان MAC ومدة عقد DHCP. (2) على Linux يقابلها ip addr وip route وملف /etc/resolv.conf. (3) لاتصالاتك: netstat -ano على Windows يعرض كل اتصال مع رقم العملية PID، ويقابله على Linux الأمر ss -tulpn مع أسماء العمليات. اقرأ المخرجات سطرًا سطرًا في المثال التالي قبل أي إصلاح.",
            "ثلاث قراءات تشخيصية فورية: عنوان يبدأ بـ169.254 يعني أن DHCP فشل فاخترع الجهاز عنوانًا محليًا لن يخرج به إلى أي مكان. بوابة غائبة أو مختلفة عن شبكتك تعني أن الحركة الخارجية بلا طريق. ومنفذ مستمع LISTEN على 0.0.0.0 يعني خدمة مكشوفة لكل الشبكات، بينما 127.0.0.1 يعني محلية فقط — الفرق بين خادم تطوير آمن وباب مفتوح. وحالة ESTABLISHED لعنوان لا تعرفه تستحق سؤالًا: أي عملية؟ يجيب PID أو اسم العملية في ss.",
            "سطح الهجوم هنا معلوماتي: مخرجات هذه الأوامر خريطة لشبكتك وخدماتك، فلا تنشرها كاملة في منتدى عام دون حذف العناوين العامة وأسماء الأجهزة. وفي مختبر مصرح تدرّب على مقارنة خط أساس سليم بلقطة أثناء عطل مزروع، فالتشخيص مقارنة قبل أن يكون إصلاحًا.",
          ],
          en: [
            "An easy scenario on your own device: 'the internet is down' starts with two questions—what are my address and gateway, and what connections are open now? (1) On Windows, ipconfig /all shows every interface: address, mask, gateway, DNS servers, MAC address, and DHCP lease times. (2) On Linux the equivalents are ip addr, ip route, and /etc/resolv.conf. (3) For connections, netstat -ano on Windows lists each with its process ID (PID); on Linux ss -tulpn does the same with process names. Read the output line by line in the example before fixing anything.",
            "Three instant diagnostic readings: an address starting 169.254 means DHCP failed and the device invented a link-local address that goes nowhere. A missing gateway, or one outside your subnet, means external traffic has no road. A LISTEN socket on 0.0.0.0 is a service exposed to every network, while 127.0.0.1 is local only—the difference between a safe dev server and an open door. An ESTABLISHED connection to an address you do not recognize deserves a question—which process? The PID or ss process name answers it.",
            "The attack surface here is informational: this output is a map of your network and services, so do not post it whole on a public forum without removing public addresses and hostnames. In an authorized lab, practice comparing a healthy baseline against a snapshot during a planted fault—diagnosis is comparison before it is repair.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Windows: (1) هوية الشبكة كاملة  (2) كل الاتصالات مع رقم العملية\nipconfig /all\nnetstat -ano | findstr LISTENING\n# Linux equivalents: (3) addresses  (4) gateway  (5) listening sockets + processes\nip -brief addr\nip route show default\nss -tulpn",
          explanation: {
            ar: "(1) ابحث في مخرجات ipconfig عن IPv4 Address وDefault Gateway وDNS Servers لواجهتك النشطة. (2) netstat -ano: ‏-a الكل، ‎-n أرقام بلا ترجمة أسماء، ‎-o رقم العملية؛ عمود Local Address بصيغة عنوان:منفذ. (3) ip -brief addr سطر لكل واجهة. (4) سطر default via هو بوابتك. (5) ss -tulpn: ‏TCP وUDP والمستمعة مع العملية؛ غيّر قيمة واحدة — أوقف خدمة مختبر — ولاحظ اختفاء سطرها.",
            en: "(1) In ipconfig output find IPv4 Address, Default Gateway, and DNS Servers for your active interface. (2) netstat -ano: -a all, -n numeric without name lookup, -o process ID; the Local Address column is address:port. (3) ip -brief addr gives one line per interface. (4) The default via line is your gateway. (5) ss -tulpn: TCP and UDP listeners with processes; change one thing—stop a lab service—and watch its line disappear.",
          },
          expectedOutput:
            'Wireless LAN adapter Wi-Fi:\n   IPv4 Address. . . . . . . . . . . : 192.168.1.37\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 192.168.1.1\n   DNS Servers . . . . . . . . . . . : 192.168.1.1\n  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1088\n  TCP    127.0.0.1:8080         0.0.0.0:0              LISTENING       9216\nwlan0  UP  192.168.1.37/24 fe80::a1b2:c3ff:fe01:2345/64\ndefault via 192.168.1.1 dev wlan0 proto dhcp metric 600\ntcp LISTEN 0 511 127.0.0.1:8080 0.0.0.0:* users:(("python3",pid=9216,fd=3))',
        },
        table: {
          title: {
            ar: "قرار: أي أمر يجيب أي سؤال؟",
            en: "Decision: which command answers which question?",
          },
          headers: {
            ar: ["السؤال", "Windows", "Linux"],
            en: ["Question", "Windows", "Linux"],
          },
          rows: [
            {
              cellsAr: [
                "ما عنواني وبوابتي وDNS؟",
                "ipconfig /all",
                "ip addr + ip route + resolv.conf",
              ],
              cellsEn: [
                "My address, gateway, DNS?",
                "ipconfig /all",
                "ip addr + ip route + resolv.conf",
              ],
            },
            {
              cellsAr: [
                "ما المنافذ المستمعة ومن يملكها؟",
                "netstat -ano",
                "ss -tulpn",
              ],
              cellsEn: [
                "Listening ports and owners?",
                "netstat -ano",
                "ss -tulpn",
              ],
            },
            {
              cellsAr: [
                "أين تنقطع الرحلة؟",
                "tracert",
                "traceroute / tracepath",
              ],
              cellsEn: [
                "Where does the journey break?",
                "tracert",
                "traceroute / tracepath",
              ],
            },
            {
              cellsAr: ["هل الوجهة حية وبأي زمن؟", "ping", "ping"],
              cellsEn: ["Is the destination alive, how fast?", "ping", "ping"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس قبل العطل",
            en: "Tip: a baseline before the fault",
          },
          body: {
            ar: "احفظ مخرجات ipconfig/netstat أو ip/ss لجهازك وهو سليم في ملف بتاريخه؛ عند أول عطل قارن سطرًا سطرًا وسيقفز الفرق أمامك بدل التخمين.",
            en: "Save your healthy ipconfig/netstat or ip/ss output to a dated file; at the first fault, compare line by line and the difference will jump out instead of guessing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل كل شيء أولًا",
          en: "Mistake: rebooting everything first",
        },
        body: {
          ar: "تقتل دليل السبب فيعود العطل بلا ذاكرة؛ اعزل طبقة ووثّق ثم أصلح شيئًا واحدًا.",
          en: "It kills cause evidence so the fault returns memoryless; isolate a layer, document, fix one thing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير ping خارج طبقته",
          en: "Mistake: interpreting ping beyond its layer",
        },
        body: {
          ar: "نجاحه لا يثبت تطبيقًا وصمته لا يثبت موت خادم يمنع ICMP؛ اختبر المنفذ والتطبيق.",
          en: "Success proves no application and silence proves no death of an ICMP-blocking server; test port and application.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذعر نجوم traceroute الوسطى",
          en: "Mistake: panicking at mid-path traceroute stars",
        },
        body: {
          ar: "ردود بعد النجوم تعني طريقًا حيًا وموجّهًا صامت ICMP؛ الانقطاع توقف بلا ما بعده.",
          en: "Replies after stars mean a live path and ICMP-silent router; a break is stop with nothing beyond.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ثلاثي عزل على شبكتك",
          en: "Exercise: isolation trio on your network",
        },
        prompt: {
          ar: "نفّذ ثلاثي ping على شبكتك الحالية ووثّق كل نتيجة وتفسيرها، ثم أضف قياس فقدان عشرين حزمة وtraceroute لخدمة تهمك خط أساس محفوظًا.",
          en: "Run the ping trio on your current network documenting each result and interpretation, then add twenty-packet loss measurement and a traceroute to a service you care about as saved baseline.",
        },
        requirements: {
          ar: [
            "نتائج حقيقية ببوابتك أنت لا أرقام الدرس.",
            "خط أساس محفوظ بتاريخه للمقارنة مستقبلًا.",
          ],
          en: [
            "Real results with your gateway, not lesson numbers.",
            "Dated saved baseline for future comparison.",
          ],
        },
        hint: {
          ar: "بوابتك من ip route show default أولًا.",
          en: "Your gateway from ip route show default first.",
        },
        solution: {
          language: "bash",
          code: "GW=$(ip route show default | awk '{print $3}')\nping -c 3 $GW; ping -c 3 1.1.1.1; ping -c 3 example.com\nping -c 20 1.1.1.1 | tail -2\ntraceroute example.com > ~/baseline-traceroute.txt; date >> ~/baseline-traceroute.txt",
          explanation: {
            ar: "ثلاثي وقياس فقدان وخط أساس مؤرخ: عدة تشخيص جاهزة قبل العطل.",
            en: "Trio, loss measurement, and dated baseline: diagnostic kit ready before the fault.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عطل مجهول بمنهج كامل",
          en: "Exercise: unknown fault, full method",
        },
        prompt: {
          ar: "اطلب زميلًا يزرع عطلًا واحدًا (كابل أو DNS أو خدمة متوقفة أو بوابة خاطئة) وشخّصه بمنهج الطبقات موثقًا كل اختبار ونتيجته حتى عزل السبب قبل أي إصلاح.",
          en: "Ask a colleague to plant one fault (cable, DNS, stopped service, or wrong gateway) and diagnose it by layer method documenting every test and result until cause isolation before any fix.",
        },
        requirements: {
          ar: [
            "تعريف عطل دقيق: من وماذا ومنذ متى.",
            "سجل اختبارات طبقات بترتيبها ونتائجها.",
          ],
          en: [
            "Precise fault definition: who, what, since when.",
            "Layer test log in order with results.",
          ],
        },
        hint: {
          ar: "ابدأ رابطًا وعنوانًا وبوابة، واصعد ولا تقفز طبقة.",
          en: "Start link, address, gateway; climb without skipping a layer.",
        },
        solution: {
          language: "bash",
          code: "# قالب سجل تشخيص:\n# عطل: لابتوب واحد، بلا مواقع، منذ 09:10، آخرون سليمون\n# L1 link: Wi-Fi connected, signal -55 OK\n# L3 addr: 192.168.1.37/24 gw 192.168.1.1 OK\n# ping gw OK, ping 1.1.1.1 OK, ping name FAILS\n# dig: SERVFAIL via ISP resolver, OK via @1.1.1.1\n# Cause isolated: ISP resolver dead. Fix: change DNS.",
          explanation: {
            ar: "سجل عزل طبقات ينتهي بسبب واحد مثبت قبل الإصلاح.",
            en: "Layer-isolation log ending in one proven cause before fixing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منهج طبقات من الأسفل: رابط وبوابة ورقمي واسم ومنفذ وتطبيق، أول فشل موضع عطل.",
      "ping ثلاثي يعزل LAN عن مزود عن DNS في ثلاثين ثانية، بحدود ICMP واعية.",
      "نجوم traceroute الوسطى صمت ICMP غالبًا؛ الانقطاع توقف بلا ردود بعده.",
      "dig يفصل اسمًا عن شبكة، ss يفصل جهازًا، curl يفصل مراحل ويب.",
      "وثّق وغيّر شيئًا واحدًا وأعد الاختبار؛ إعادة تشغيل الكل تقتل الدليل.",
    ],
    takeawaysEn: [
      "Bottom-up layer method: link, gateway, numeric, name, port, application; first failure is the fault.",
      "Ping trio isolates LAN from provider from DNS in thirty seconds, with conscious ICMP limits.",
      "Mid-path traceroute stars are usually ICMP silence; a break is stop with no replies beyond.",
      "dig separates name from network, ss separates device, curl separates web stages.",
      "Document, change one thing, retest; rebooting everything kills evidence.",
    ],
    glossary: [
      {
        term: "ICMP",
        definition: {
          ar: "بروتوكول رسائل تحكم وتشخيص شبكة منه ping وTime Exceeded.",
          en: "Network control and diagnostic message protocol including ping and Time Exceeded.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "عمر حزمة بعدد قفزات ينقص كل موجّه حتى انتهائه ورده.",
          en: "Packet lifetime in hops decremented per router until expiry and reply.",
        },
      },
      {
        term: "Jitter",
        definition: {
          ar: "تفاوت زمن تأخير الحزم المتتالية، عدو مكالمات وألعاب.",
          en: "Variation in consecutive packet delay, enemy of calls and games.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "قياس سليم محفوظ قبل عطل للمقارنة عند حدوثه.",
          en: "Saved healthy measurement before a fault for comparison when it happens.",
        },
      },
      {
        term: "Layer Method",
        definition: {
          ar: "تشخيص صاعد من الفيزيائي للتطبيق بعزل طبقة كل اختبار.",
          en: "Bottom-up diagnosis from physical to application, isolating a layer per test.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: ثلاثي عزل\nGW=$(ip route show default | awk '{print $3}')\nping -c 2 $GW\nping -c 2 1.1.1.1\nping -c 2 example.com",
    quiz: [
      {
        questionAr: "بوابة ترد ورقمي خارجي يرد واسم يفشل ping. موضع العطل؟",
        questionEn:
          "Gateway replies, external numeric replies, name ping fails. Fault location?",
        optionsAr: [
          "DNS وحده: الشبكة والمزود بريئان بالدليل",
          "كابل LAN",
          "منفذ خادم مغلق",
          "شهادة TLS",
        ],
        optionsEn: [
          "DNS alone: network and provider cleared by evidence",
          "LAN cable",
          "Closed server port",
          "TLS certificate",
        ],
        answer: 0,
        explanationAr: "ثلاثي العزل يحسم: نجاحان وفشل اسمي يعني ترجمة أسماء.",
        explanationEn:
          "Isolation trio decides: two successes and name failure mean name translation.",
      },
      {
        questionAr:
          "traceroute نجوم في قفزتين وسطيتين ثم ردود طبيعية حتى الوجهة. التفسير؟",
        questionEn:
          "Traceroute stars at two middle hops then normal replies to destination. Interpretation?",
        optionsAr: [
          "انقطاع مؤكد عند النجوم",
          "موجّهات صامتة ICMP وطريق حي؛ لا انقطاع",
          "DNS ميت",
          "حلقة تبديل",
        ],
        optionsEn: [
          "Confirmed break at the stars",
          "ICMP-silent routers and a live path; no break",
          "Dead DNS",
          "Switching loop",
        ],
        answer: 1,
        explanationAr:
          "ردود بعد الصمت تثبت عبور الحزم؛ الصمت سياسة رد لا غياب طريق.",
        explanationEn:
          "Replies after silence prove packets cross; silence is reply policy, not missing path.",
      },
      {
        questionAr: "خادم لا يرد ping لكن curl إليه ينجح 200. الحكم؟",
        questionEn:
          "A server does not reply to ping but curl to it succeeds 200. Verdict?",
        optionsAr: [
          "الخادم ميت وcurl يخدع",
          "DNS قديم",
          "يمنع ICMP ويخدم الويب طبيعيًا؛ ping خارج طبقته لا يحكم",
          "NAT مزدوج",
        ],
        optionsEn: [
          "Server dead and curl deceives",
          "Stale DNS",
          "It blocks ICMP and serves web normally; ping beyond its layer cannot judge",
          "Double NAT",
        ],
        answer: 2,
        explanationAr: "اختبار التطبيق الناجح يغلب صمت اختبار طبقة أدنى ممنوع.",
        explanationEn:
          "Successful application test outweighs silence of a blocked lower-layer test.",
      },
      {
        questionAr: "أول خطوة مهنية عند شكوى «الإنترنت لا يعمل» من مستخدم؟",
        questionEn:
          "First professional step at a user complaint 'internet doesn't work'?",
        optionsAr: [
          "إعادة تشغيل الموجّه فورًا",
          "تغيير DNS عشوائيًا",
          "شراء موجّه أسرع",
          "تعريف دقيق: من لا يصل ماذا منذ متى والكل أم جهاز واحد، ثم طبقات",
        ],
        optionsEn: [
          "Reboot the router immediately",
          "Change DNS randomly",
          "Buy a faster router",
          "Precise definition: who cannot reach what since when, everyone or one device, then layers",
        ],
        answer: 3,
        explanationAr: "تعريف العطل يحدد نطاق البحث قبل أي أداة أو إصلاح.",
        explanationEn:
          "Fault definition scopes the search before any tool or fix.",
      },
    ],
  },
];
