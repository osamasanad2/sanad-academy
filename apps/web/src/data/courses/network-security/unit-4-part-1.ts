import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "dns-email-security",
    titleAr: "أمن DNS والبريد: دفتر عناوين ورسائل لا تُنتحل",
    titleEn:
      "DNS and email security: an address book and messages that cannot be impersonated",
    summaryAr:
      "DNSSEC وتوقيع الردود، DNS مشفر DoH/DoT وفلترة، حماية خوادم DNS، وبريد SPF وDKIM وDMARC ضد انتحال — فحصًا آمنًا على نطاقك ومختبرك فقط.",
    summaryEn:
      "DNSSEC signed answers, encrypted DNS DoH/DoT and filtering, DNS server protection, and email SPF/DKIM/DMARC against impersonation—safe checks on your own domain/lab only.",
    duration: "90 دقيقة",
    source:
      "https://www.cisa.gov/resources-tools/resources/protecting-domain-name-system-dns",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح تسميم DNS ودفاع DNSSEC توقيعًا.",
      "مقارنة DoH وDoT وDNS تقليدي بخصوصية وسياسة.",
      "تصميم فلترة DNS وحماية خادم داخلي.",
      "ضبط SPF وDKIM وDMARC لنطاقك تدريجيًا.",
      "قراءة تقارير DMARC وفرز مرسلين شرعيين.",
    ],
    objectivesEn: [
      "Explain DNS poisoning and DNSSEC signing defense.",
      "Compare DoH, DoT, classic DNS on privacy/policy.",
      "Design DNS filtering and internal server protection.",
      "Configure SPF, DKIM, DMARC for your domain gradually.",
      "Read DMARC reports and sort legitimate senders.",
    ],
    explanationAr: [
      "DNS دفتر عناوين الإنترنت: اسم يتحول عنوانًا. رد مزور يرسل مستخدمًا لموقع مهاجم باسم بنكه؛ DNSSEC يوقع الردود فيتحقق المحلل من مصدرها وسلامتها قبل تصديقها.",
      "DoH وDoT يشفرون استعلام DNS بين جهاز ومحلل فيخفيان أسماء عن متنصت طريق، لكنهما ينقلان ثقة لمحلل مختار ويصعّبان فلترة مؤسسية إن خرجا بلا سياسة. تشفير بسياسة لا هروب منها.",
      "بريد بلا مصادقة انتحال سهل: SPF يقول من يرسل باسم نطاقك، DKIM يوقع رسالة بمفتاح، DMARC يربطهما بسياسة رفض وتقارير. ثلاثتهم معًا هوية بريد قابلة تحقق.",
    ],
    explanationEn: [
      "DNS is the internet address book: name becomes address. A forged answer sends a user to an attacker's site under their bank's name; DNSSEC signs answers so resolvers verify source/integrity before believing.",
      "DoH/DoT encrypt DNS queries between device and resolver, hiding names from path eavesdroppers, but move trust to a chosen resolver and hinder enterprise filtering if they bypass policy. Encryption with policy, not escape from it.",
      "Unauthenticated email is easy impersonation: SPF says who may send as your domain, DKIM signs messages with a key, DMARC binds them with reject policy and reports. Together, verifiable mail identity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — اسأل DNS مختبرك",
          en: "Start here: easy example—ask your lab DNS",
        },
        paragraphs: {
          ar: [
            "استعلم اسم خادمك المعملي من محلل مختبرك واقرأ الرد وزمنه؛ ثم اسأل عن سجل TXT لنطاق تملكه فقط إن أردت رؤية SPF/DMARC.",
            "لا استعلامات استكشافية على بنية غيرك؛ نطاقك ومختبرك ميدانك.",
          ],
          en: [
            "Query your lab server name from your lab resolver and read answer/time; then ask TXT for a domain you own only to see SPF/DMARC.",
            "No exploratory queries on others' infrastructure; your domain/lab are your field.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "dig @10.10.10.20 server.lab +short\ndig @10.10.10.20 server.lab | grep -E 'ANSWER SECTION|Query time' -A2",
          explanation: {
            ar: "(1) dig يسأل محلل مختبرك عن اسم معملي مختصرًا. (2) استعلام كامل مع تصفية قسم إجابة وزمن. قراءة رد DNS بوعي مصدر.",
            en: "(1) dig asks your lab resolver for a lab name, short. (2) Full query filtering answer section/time. Reading DNS answer aware of source.",
          },
          expectedOutput:
            "10.10.10.20\n;; ANSWER SECTION:\nserver.lab. 300 IN A 10.10.10.20\n;; Query time: 2 msec",
        },
        table: {
          title: {
            ar: "قرار: طبقة DNS لكل خطر",
            en: "Decision: DNS layer per danger",
          },
          headers: {
            ar: ["الخطر", "الدفاع", "يعمل كيف"],
            en: ["Danger", "Defense", "How"],
          },
          rows: [
            {
              cellsAr: ["رد مزور/تسميم", "DNSSEC تحقق", "توقيع مصدر وسلامة"],
              cellsEn: [
                "Forged answer/poisoning",
                "DNSSEC validation",
                "Source/integrity signatures",
              ],
            },
            {
              cellsAr: [
                "تنصت أسماء طريق",
                "DoH/DoT بسياسة",
                "تشفير لمحلل مختار",
              ],
              cellsEn: [
                "Path name eavesdropping",
                "DoH/DoT with policy",
                "Encryption to chosen resolver",
              ],
            },
            {
              cellsAr: ["نطاقات خبيثة معروفة", "فلترة DNS", "حجب وتسجيل فئات"],
              cellsEn: [
                "Known malicious domains",
                "DNS filtering",
                "Block/log categories",
              ],
            },
            {
              cellsAr: [
                "خادم DNS مكشوف تضخيم",
                "تقييد تكرار ومعدل",
                "لا محلل مفتوح للعالم",
              ],
              cellsEn: [
                "Exposed DNS amplification",
                "Restrict recursion/rate",
                "No open resolver to world",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير محلل مفتوح",
            en: "Open resolver warning",
          },
          body: {
            ar: "خادم DNS يرد للعالم بتكرار يُستغل تضخيم DDoS؛ قيّد لعملائك فقط.",
            en: "A DNS server recursively answering the world is abused for DDoS amplification; restrict to your clients only.",
          },
        },
      },
      {
        title: {
          ar: "SPF وDKIM وDMARC بترتيب آمن",
          en: "SPF, DKIM, DMARC in safe order",
        },
        paragraphs: {
          ar: [
            "ابدأ جرد مرسلين شرعيين: خادمك وخدمة تسويق ودعم. انشر SPF بهم، فعّل DKIM توقيعًا، ثم DMARC رصد p=none بتقارير، راجع، ثم عزل ورفض تدريجيًا بلا كسر بريد شرعي.",
            "DMARC رفض فوري بلا جرد يحجب فواتيرك الشرعية؛ التدرج أمن وتشغيل معًا.",
          ],
          en: [
            "Start inventorying legitimate senders: your server, marketing, support. Publish SPF with them, enable DKIM signing, then DMARC monitor p=none with reports, review, then quarantine/reject gradually without breaking legitimate mail.",
            "Instant DMARC reject without inventory blocks your legitimate invoices; gradual is security and operations together.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'SPF: v=spf1 include:_spf.example.com -all (your domain only)\\nDKIM: selector signed, key in DNS TXT\\nDMARC: v=DMARC1; p=none; rua=mailto:dmarc@your-domain.example\\nthen: p=quarantine -> p=reject after reports clean\\n'",
          explanation: {
            ar: "(1) SPF مرسلون مصرحون ورفض غيرهم لنطاقك. (2) DKIM توقيع بمفتاح DNS. (3) DMARC رصد بتقارير أولًا. (4) تدرج لعزل ثم رفض بعد نظافة تقارير.",
            en: "(1) SPF authorized senders, deny others, your domain. (2) DKIM signing with DNS key. (3) DMARC monitor with reports first. (4) Gradual quarantine then reject after clean reports.",
          },
          expectedOutput:
            "SPF: v=spf1 include:_spf.example.com -all (your domain only)\nDKIM: selector signed, key in DNS TXT\nDMARC: v=DMARC1; p=none; rua=mailto:dmarc@your-domain.example\nthen: p=quarantine -> p=reject after reports clean",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تقارير DMARC كنز جرد",
            en: "Tip: DMARC reports are inventory treasure",
          },
          body: {
            ar: "تقارير تكشف مرسلين شرعيين منسيين ومنتحلين معًا قبل أي رفض.",
            en: "Reports reveal forgotten legitimate senders and impersonators together before any reject.",
          },
        },
      },
      {
        title: {
          ar: "فلترة DNS بلا كسر عمل",
          en: "DNS filtering without breaking work",
        },
        paragraphs: {
          ar: [
            "احجب فئات برمجيات وتصيد معروفة وسجل محاولات، واستثنِ موثقًا ما يكسر عملًا شرعيًا. محاولة جهاز داخلي حل نطاق قيادة خبيث إنذار تحقيق لا مجرد حجب.",
            "DNS مشفر خارجي يتجاوز فلترتك إن سمحت به بلا سياسة؛ وجّه لمحلل مؤسسي مشفر مضبوط.",
          ],
          en: [
            "Block known malware/phishing categories and log attempts; documented-exempt what breaks legitimate work. An internal device resolving a malicious command domain is an investigation alarm, not mere blocking.",
            "External encrypted DNS bypasses your filtering if allowed policy-free; direct to a controlled enterprise encrypted resolver.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: DNS قناة تسريب أيضًا",
            en: "Note: DNS is also a leak channel",
          },
          body: {
            ar: "استعلامات طويلة غريبة قد تحمل بيانات مهربة؛ راقب حجمًا وأسماء شاذة في سجلات Zeek/EVE.",
            en: "Long strange queries may carry exfiltrated data; watch volume/odd names in Zeek/EVE logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: DMARC رفض بلا جرد مرسلين",
          en: "Mistake: DMARC reject without sender inventory",
        },
        body: {
          ar: "بريد شرعي منسي يُحجب؛ رصد وتقارير ثم تدرج.",
          en: "Forgotten legitimate mail blocked; monitor/reports then gradual.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محلل DNS مفتوح للعالم",
          en: "Mistake: open DNS resolver to world",
        },
        body: {
          ar: "يُستغل تضخيمًا ويكشف؛ قيّد عملاء ومعدلًا.",
          en: "Abused for amplification and exposure; restrict clients/rate.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: DoH خارجي بلا سياسة مؤسسية",
          en: "Mistake: external DoH without enterprise policy",
        },
        body: {
          ar: "يتجاوز فلترة ورؤية؛ محلل مؤسسي مشفر مضبوط.",
          en: "Bypasses filtering/visibility; controlled enterprise encrypted resolver.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة DMARC تدريجية",
          en: "Exercise: gradual DMARC plan",
        },
        prompt: {
          ar: "لنطاق تملكه اكتب جرد مرسلين وSPF/DKIM وDMARC رصد لرفض بمراحل وقياس.",
          en: "For a domain you own write sender inventory, SPF/DKIM, DMARC monitor-to-reject phases/metrics.",
        },
        requirements: {
          ar: ["تقارير قبل رفض."],
          en: ["Reports before reject."],
        },
        hint: {
          ar: "ابدأ p=none.",
          en: "Start p=none.",
        },
        solution: {
          language: "bash",
          code: "printf 'inventory senders\\nSPF+DKIM publish\\nDMARC p=none reports 2w\\np=quarantine -> p=reject\\n'",
          explanation: {
            ar: "تدرج بلا كسر بريد.",
            en: "Gradual without breaking mail.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة رد DNS",
          en: "Exercise: read a DNS answer",
        },
        prompt: {
          ar: "استعلم اسم مختبرك ووثّق مصدر رد وعنوانًا وزمنًا وTTL.",
          en: "Query your lab name; document answer source, address, time, TTL.",
        },
        requirements: {
          ar: ["مصدر رد موثق."],
          en: ["Documented answer source."],
        },
        hint: {
          ar: "dig لمحلل مختبرك فقط.",
          en: "dig to your lab resolver only.",
        },
        solution: {
          language: "bash",
          code: "dig @10.10.10.20 server.lab",
          explanation: {
            ar: "رد بوعي مصدر وسلامة.",
            en: "Answer aware of source/integrity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DNSSEC يوقع ردًا فيتحقق مصدر وسلامة.",
      "DoH/DoT تشفير بسياسة محلل مختار.",
      "فلترة DNS تحجب معروفًا وتنبه لمحاولة.",
      "SPF/DKIM/DMARC هوية بريد بثلاث طبقات.",
      "تدرج DMARC بتقارير قبل رفض.",
    ],
    takeawaysEn: [
      "DNSSEC signs answers; source/integrity verified.",
      "DoH/DoT encryption with chosen-resolver policy.",
      "DNS filtering blocks known and alerts on attempts.",
      "SPF/DKIM/DMARC three-layer mail identity.",
      "Gradual DMARC with reports before reject.",
    ],
    glossary: [
      {
        term: "DNSSEC",
        definition: {
          ar: "توقيع ردود DNS للتحقق مصدرًا وسلامة.",
          en: "Signing DNS answers to verify source/integrity.",
        },
      },
      {
        term: "DoH/DoT",
        definition: {
          ar: "DNS مشفر عبر HTTPS أو TLS.",
          en: "Encrypted DNS over HTTPS or TLS.",
        },
      },
      {
        term: "SPF",
        definition: {
          ar: "سجل مرسلين مصرحين باسم نطاق.",
          en: "Record of authorized senders for a domain.",
        },
      },
      {
        term: "DKIM",
        definition: {
          ar: "توقيع رسالة بمفتاح يتحقق منه مستقبل.",
          en: "Message signing with key receivers verify.",
        },
      },
      {
        term: "DMARC",
        definition: {
          ar: "سياسة وتقارير تربط SPF/DKIM بهوية نطاق.",
          en: "Policy/reports binding SPF/DKIM to domain identity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "dig @10.10.10.20 server.lab +short\ndig @10.10.10.20 server.lab | grep -E 'ANSWER SECTION|Query time' -A2",
    quiz: [
      {
        questionAr: "رد DNS مزور يرسل لبنك مزيف. دفاع مصدر؟",
        questionEn: "Forged DNS answer sends to fake bank. Source defense?",
        optionsAr: [
          "DNSSEC تحقق توقيع رد",
          "كلمة مرور أطول",
          "SSID مخفي",
          "منفذ جديد",
        ],
        optionsEn: [
          "DNSSEC answer-signature validation",
          "Longer password",
          "Hidden SSID",
          "New port",
        ],
        answer: 0,
        explanationAr: "التوقيع يثبت مصدرًا وسلامة.",
        explanationEn: "Signature proves source/integrity.",
      },
      {
        questionAr: "DMARC p=reject فورًا بلا جرد. خطر؟",
        questionEn: "Instant DMARC p=reject without inventory. Danger?",
        optionsAr: [
          "لا خطر",
          "حجب بريد شرعي منسي وخدمات مرسلة",
          "تشفير زائد",
          "DNS أسرع",
        ],
        optionsEn: [
          "No danger",
          "Blocking forgotten legitimate mail/sending services",
          "Excess encryption",
          "Faster DNS",
        ],
        answer: 1,
        explanationAr: "رصد وتقارير ثم تدرج.",
        explanationEn: "Monitor/reports then gradual.",
      },
      {
        questionAr: "محلل DNS مفتوح للعالم يُستغل؟",
        questionEn: "Open resolver to world is abused for?",
        optionsAr: [
          "تسريع بريد",
          "حفظ نسخ",
          "تضخيم DDoS بانعكاس ردود كبيرة",
          "تشفير قرص",
        ],
        optionsEn: [
          "Mail speed",
          "Backups",
          "DDoS amplification via reflected large answers",
          "Disk encryption",
        ],
        answer: 2,
        explanationAr: "قيّد عملاء ومعدلًا.",
        explanationEn: "Restrict clients and rate.",
      },
      {
        questionAr: "SPF وحده يكفي هوية بريد؟",
        questionEn: "SPF alone suffices for mail identity?",
        optionsAr: [
          "نعم دائمًا",
          "نعم للفواتير",
          "بلا DNS",
          "لا؛ DKIM توقيع وDMARC سياسة وتقارير يكملان",
        ],
        optionsEn: [
          "Yes always",
          "Yes for invoices",
          "Without DNS",
          "No; DKIM signing and DMARC policy/reports complete",
        ],
        answer: 3,
        explanationAr: "ثلاث طبقات هوية قابلة تحقق.",
        explanationEn: "Three verifiable identity layers.",
      },
    ],
  },
  {
    slug: "ddos-mitigation-resilience",
    titleAr: "تخفيف هجمات حجب الخدمة DDoS: بقاء الخدمة تحت إغراق",
    titleEn: "DDoS mitigation: keeping service alive under flood",
    summaryAr:
      "أنواع إغراق حجم وبروتوكول وتطبيق، دفاعات حافة ومعدل وAnycast وCDN وWAF وSYN cookies، وخطة استجابة واتصال — فهمًا دفاعيًا بلا توليد هجوم على أي هدف.",
    summaryEn:
      "Volumetric, protocol, and application floods; edge, rate, Anycast, CDN, WAF, SYN-cookie defenses; response/communication plan—defensive understanding, never generating attacks on any target.",
    duration: "85 دقيقة",
    source:
      "https://www.cisa.gov/resources-tools/resources/understanding-denial-service-attacks",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تصنيف إغراق حجم وبروتوكول وتطبيق.",
      "ربط كل نوع بدفاع طبقة مناسب.",
      "تصميم حافة: CDN/Anycast وحدود معدل وWAF.",
      "حماية جدول حالة SYN cookies ومهلات.",
      "خطة استجابة واتصال أثناء إغراق.",
    ],
    objectivesEn: [
      "Classify volumetric, protocol, application floods.",
      "Map each type to fitting layer defense.",
      "Design edge: CDN/Anycast, rate limits, WAF.",
      "Protect state table with SYN cookies/timeouts.",
      "Response/communication plan during flood.",
    ],
    explanationAr: [
      "DDoS إغراق موزع يستهلك موردًا: حجم يملأ أنبوبًا، بروتوكول يملأ جدول حالة، تطبيق يستهلك معالجًا بطلبات تبدو شرعية. الدفاع يطابق المورد المستهلك لا شعارًا واحدًا.",
      "حافة واسعة تمتص حجمًا قبل أنبوبك: CDN/Anycast يوزعان، مزود تخفيف يرشح، وحدود معدل وWAF يضبطان تطبيقًا. أنبوب صغير وحده لا يصد فيضانًا أكبر منه مهما كان جداره ذكيًا.",
      "SYN flood يملأ حالة اتصالات نصف مفتوحة؛ SYN cookies ومهلات قصيرة وحدود مصدر تحمي ذاكرة. تضخيم DNS/NTP يُمنع بإغلاق محللات مفتوحة وترشيح انتحال عند مزودين.",
    ],
    explanationEn: [
      "DDoS is distributed flooding consuming a resource: volume fills pipe, protocol fills state table, application consumes CPU with seemingly legitimate requests. Defense matches consumed resource, not one slogan.",
      "A wide edge absorbs volume before your pipe: CDN/Anycast distribute, mitigation provider filters, rate limits/WAF control application. A small pipe alone cannot stop a flood bigger than itself however smart its firewall.",
      "SYN flood fills half-open state; SYN cookies, short timeouts, source limits protect memory. DNS/NTP amplification is prevented by closing open resolvers and anti-spoof filtering at providers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — خط أساس حركة",
          en: "Start here: easy example—traffic baseline",
        },
        paragraphs: {
          ar: [
            "في مختبرك اعرض واجهة وحركة طبيعية صغيرة؛ معرفة الطبيعي شرط رؤية إغراق. لا توليد إغراق على أي هدف في هذا الدرس إطلاقًا.",
            "خط أساس: طلبات/ثانية وحجم وذروة شرعية موثقة.",
          ],
          en: [
            "In your lab show interface and small normal traffic; knowing normal conditions flood visibility. Never generate flooding against any target in this lesson.",
            "Baseline: requests/sec, volume, documented legitimate peak.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ip -s link show eth0 | head -8",
          explanation: {
            ar: "(1) إحصاءات واجهة مختبرك. (2) ثمانية أسطر حزم وبايتات وأخطاء. خط أساس طبيعي يقاس عليه شذوذ لاحق.",
            en: "(1) Your lab interface statistics. (2) Eight lines packets/bytes/errors. Normal baseline anomaly is measured against.",
          },
          expectedOutput:
            "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500\n    RX: bytes packets errors dropped\n    1048576 8192 0 0\n    TX: bytes packets errors dropped\n    524288 4096 0 0",
        },
        table: {
          title: {
            ar: "قرار: إغراق ودفاعه",
            en: "Decision: flood and defense",
          },
          headers: {
            ar: ["النوع", "يستهلك", "الدفاع"],
            en: ["Type", "Consumes", "Defense"],
          },
          rows: [
            {
              cellsAr: [
                "حجم Volumetric",
                "أنبوب اتصال",
                "CDN/Anycast ومزود تخفيف",
              ],
              cellsEn: [
                "Volumetric",
                "Connection pipe",
                "CDN/Anycast, mitigation provider",
              ],
            },
            {
              cellsAr: [
                "SYN بروتوكول",
                "جدول حالة",
                "SYN cookies ومهلات وحدود",
              ],
              cellsEn: [
                "SYN protocol",
                "State table",
                "SYN cookies, timeouts, limits",
              ],
            },
            {
              cellsAr: [
                "HTTP تطبيق",
                "معالج/قاعدة بيانات",
                "WAF وحد معدل وكاش",
              ],
              cellsEn: [
                "HTTP application",
                "CPU/database",
                "WAF, rate limit, cache",
              ],
            },
            {
              cellsAr: [
                "تضخيم DNS",
                "ردود منعكسة كبيرة",
                "إغلاق محلل مفتوح وترشيح انتحال",
              ],
              cellsEn: [
                "DNS amplification",
                "Large reflected answers",
                "Close open resolver, anti-spoof",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه صارم",
            en: "Strict warning",
          },
          body: {
            ar: "لا توليد إغراق أو اختبار حجب خدمة على أي هدف؛ فهم ودفاع وخطط فقط، ومحاكاة حسابية على ورق/مختبر مغلق بلا حركة هجومية.",
            en: "Never generate flooding or DoS testing against any target; understanding, defense, plans only, paper/closed-lab calculation without attack traffic.",
          },
        },
      },
      {
        title: {
          ar: "حافة تمتص قبل أنبوبك",
          en: "Edge absorbs before your pipe",
        },
        paragraphs: {
          ar: [
            "CDN يقدم محتوى قابل كاش من قرب مستخدم ويخفي أصلًا خلفه؛ Anycast يوزع عنوانًا واحدًا على مواقع كثيرة فيتفتت إغراق. أصل مكشوف مباشرة يلغي فائدة حافة.",
            "قيّد أصلًا لقبول حافة فقط، واختبر تجاوز حافة في خطتك الدفاعية.",
          ],
          en: [
            "CDN serves cacheable content near users and hides origin behind it; Anycast distributes one address across many sites, fragmenting flood. Directly exposed origin cancels edge benefit.",
            "Restrict origin to accept edge only; test edge bypass in your defensive plan.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'users -> CDN/Anycast edge (cache+WAF+rate) -> origin (edge-only allow)\\norigin direct from internet: DENY\\n'",
          explanation: {
            ar: "(1) مستخدمون لحافة CDN/Anycast بكاش وWAF وحد معدل. (2) أصل يقبل حافة فقط. (3) مباشرة من إنترنت ممنوعة.",
            en: "(1) Users to CDN/Anycast edge with cache/WAF/rate. (2) Origin accepts edge only. (3) Direct from internet denied.",
          },
          expectedOutput:
            "users -> CDN/Anycast edge (cache+WAF+rate) -> origin (edge-only allow)\norigin direct from internet: DENY",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اتفاق تخفيف قبل حادث",
            en: "Tip: mitigation agreement before incident",
          },
          body: {
            ar: "مزود تخفيف يُفعّل بضغطة خطة مجربة لا تفاوض أثناء إغراق.",
            en: "Mitigation provider activates by tested plan click, not negotiation during flood.",
          },
        },
      },
      {
        title: {
          ar: "استجابة واتصال أثناء إغراق",
          en: "Response and communication during flood",
        },
        paragraphs: {
          ar: [
            "أدوار واضحة: قائد حادث، شبكة، تطبيق، اتصال عملاء، مزود تخفيف. رسائل حالة صادقة بمواعيد تحديث، وتدهور رشيق يحفظ خدمة أساسية ويوقف كماليات.",
            "بعد الإغراق مراجعة: أي مورد استُهلك؟ أي دفاع عمل؟ أي فجوة تُغلق قبل التالي؟",
          ],
          en: [
            "Clear roles: incident lead, network, application, customer communication, mitigation provider. Honest status messages with update times; graceful degradation preserves core service, stops luxuries.",
            "After flood review: which resource consumed, which defense worked, which gap closes before next?",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مرونة أوسع من DDoS",
            en: "Note: resilience wider than DDoS",
          },
          body: {
            ar: "سعة وكاش وطوابير وتدهور رشيق تحمي من ذروة شرعية أيضًا.",
            en: "Capacity, cache, queues, graceful degradation also protect from legitimate peaks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدار ذكي بأنبوب صغير ضد حجم",
          en: "Mistake: smart firewall, small pipe vs volume",
        },
        body: {
          ar: "الأنبوب يمتلئ قبل قرار جدار؛ حافة واسعة تمتص أولًا.",
          en: "Pipe fills before firewall decision; wide edge absorbs first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أصل مكشوف خلف CDN",
          en: "Mistake: exposed origin behind CDN",
        },
        body: {
          ar: "مهاجم يتجاوز حافة لأصل مباشر؛ قيّد أصلًا بحافة فقط.",
          en: "Attacker bypasses edge to direct origin; restrict origin to edge only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خطة تخفيف تُتفاوض أثناء حادث",
          en: "Mistake: mitigation plan negotiated during incident",
        },
        body: {
          ar: "اتفاق وتفعيل مجرب قبل إغراق لا أثناءه.",
          en: "Agreement/tested activation before flood, not during.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة طبقات إغراق",
          en: "Exercise: flood layer plan",
        },
        prompt: {
          ar: "لخدمة ويب صمم دفاع حجم وبروتوكول وتطبيق بمورد مستهلك لكل طبقة.",
          en: "For a web service design volume/protocol/application defense by consumed resource.",
        },
        requirements: {
          ar: ["دفاع لكل نوع."],
          en: ["Defense per type."],
        },
        hint: {
          ar: "ابدأ بأنبوب وحافة.",
          en: "Start pipe and edge.",
        },
        solution: {
          language: "bash",
          code: "printf 'volume: CDN/Anycast+mitigation\\nSYN: cookies+timeouts\\nHTTP: WAF+rate+cache\\norigin: edge-only\\n'",
          explanation: {
            ar: "طبقات تطابق موارد.",
            en: "Layers match resources.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط أساس وذروة",
          en: "Exercise: baseline and peak",
        },
        prompt: {
          ar: "وثّق خط أساس حركة مختبر وذروة شرعية وعتبة تنبيه شذوذ.",
          en: "Document lab traffic baseline, legitimate peak, anomaly alert threshold.",
        },
        requirements: {
          ar: ["أرقام وعتبة مبررة."],
          en: ["Numbers and justified threshold."],
        },
        hint: {
          ar: "طبيعي معروف قبل شاذ.",
          en: "Known normal before anomaly.",
        },
        solution: {
          language: "bash",
          code: "ip -s link show eth0 | head -8",
          explanation: {
            ar: "أساس يقاس عليه إغراق.",
            en: "Baseline flood is measured against.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إغراق يستهلك موردًا؛ دفاع يطابقه.",
      "حافة واسعة تمتص حجمًا قبل أنبوبك.",
      "SYN cookies تحمي جدول حالة.",
      "أصل مقيد بحافة فقط لا مكشوف.",
      "خطة واتصال مجربان قبل حادث.",
    ],
    takeawaysEn: [
      "Flood consumes a resource; defense matches it.",
      "Wide edge absorbs volume before your pipe.",
      "SYN cookies protect state table.",
      "Origin restricted to edge only, not exposed.",
      "Tested plan/communication before incident.",
    ],
    glossary: [
      {
        term: "DDoS",
        definition: {
          ar: "حجب خدمة موزع بإغراق مورد مستهدف.",
          en: "Distributed denial of service flooding a target resource.",
        },
      },
      {
        term: "Anycast",
        definition: {
          ar: "عنوان واحد يخدم من مواقع كثيرة موزعة.",
          en: "One address served from many distributed sites.",
        },
      },
      {
        term: "CDN",
        definition: {
          ar: "شبكة توصيل محتوى بكاش قرب مستخدم.",
          en: "Content delivery network caching near users.",
        },
      },
      {
        term: "SYN Cookies",
        definition: {
          ar: "حماية حالة اتصال من إغراق SYN نصف مفتوح.",
          en: "State protection from half-open SYN flood.",
        },
      },
      {
        term: "تدهور رشيق (Graceful Degradation)",
        definition: {
          ar: "حفظ خدمة أساسية وإيقاف كماليات تحت ضغط.",
          en: "Preserving core service, stopping luxuries under pressure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ip -s link show eth0 | head -8",
    quiz: [
      {
        questionAr: "إغراق حجم أكبر من أنبوبك وجدارك ذكي. لماذا تسقط؟",
        questionEn:
          "Volume flood bigger than your pipe, smart firewall. Why fall?",
        optionsAr: [
          "الأنبوب يمتلئ قبل وصول قرار جدار؛ تحتاج حافة واسعة",
          "جدار بطيء لونًا",
          "DNS فقط",
          "كلمة مرور",
        ],
        optionsEn: [
          "Pipe fills before firewall decision arrives; need wide edge",
          "Firewall color slow",
          "DNS only",
          "Password",
        ],
        answer: 0,
        explanationAr: "امتصاص حجم يحدث قبل أنبوب صغير.",
        explanationEn: "Volume absorption happens before small pipe.",
      },
      {
        questionAr: "SYN flood يستهدف؟",
        questionEn: "SYN flood targets?",
        optionsAr: [
          "قرص نسخ",
          "جدول حالة اتصالات نصف مفتوحة",
          "SSID",
          "بريد فقط",
        ],
        optionsEn: [
          "Backup disk",
          "Half-open connection state table",
          "SSID",
          "Mail only",
        ],
        answer: 1,
        explanationAr: "SYN cookies ومهلات تحمي ذاكرة حالة.",
        explanationEn: "SYN cookies/timeouts protect state memory.",
      },
      {
        questionAr: "CDN بلا تقييد أصل فجوة؟",
        questionEn: "CDN without origin restriction gap?",
        optionsAr: [
          "كاش سريع",
          "Anycast",
          "تجاوز حافة لأصل مكشوف مباشرة",
          "WAF",
        ],
        optionsEn: [
          "Fast cache",
          "Anycast",
          "Bypass edge to directly exposed origin",
          "WAF",
        ],
        answer: 2,
        explanationAr: "أصل يقبل حافة فقط.",
        explanationEn: "Origin accepts edge only.",
      },
      {
        questionAr: "أثناء إغراق اتصال عملاء صحيح؟",
        questionEn: "During flood, correct customer communication?",
        optionsAr: [
          "صمت كامل",
          "وعود بلا زمن",
          "لوم عملاء",
          "حالة صادقة ومواعيد تحديث وتدهور رشيق أساسي",
        ],
        optionsEn: [
          "Total silence",
          "Timeless promises",
          "Blame customers",
          "Honest status, update times, core graceful degradation",
        ],
        answer: 3,
        explanationAr: "ثقة تُحفظ بصدق وإيقاع تحديث.",
        explanationEn: "Trust kept by honesty/update rhythm.",
      },
    ],
  },
  {
    slug: "network-monitoring-netflow-siem",
    titleAr: "مراقبة الشبكة وNetFlow وSIEM: من إشارات متناثرة إلى قرار",
    titleEn:
      "Network monitoring, NetFlow, and SIEM: from scattered signals to decision",
    summaryAr:
      "SNMP وSyslog وNetFlow/IPFIX وسجلات جدار وZeek/EVE تُجمع في SIEM، خطوط أساس وتنبيهات قابلة فعل، ولوحات مؤشرات — مراقبة دفاعية بمختبر معزول.",
    summaryEn:
      "SNMP, Syslog, NetFlow/IPFIX, firewall and Zeek/EVE logs gathered into SIEM, baselines and actionable alerts, dashboards—defensive monitoring in an isolated lab.",
    duration: "85 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/92/r1/final",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تمييز SNMP وSyslog وNetFlow بمصدر إشارة.",
      "تصميم جمع سجلات مركزي محمي متزامن وقت.",
      "بناء خط أساس وتنبيه قابل فعل لا ضجيج.",
      "ربط إشارات SIEM عبر أصل وزمن وهوية.",
      "لوحة مؤشرات شبكة أمنية بأسئلة قرار.",
    ],
    objectivesEn: [
      "Distinguish SNMP, Syslog, NetFlow by signal source.",
      "Design protected central log collection with synced time.",
      "Build baseline and actionable alert, not noise.",
      "Correlate SIEM signals by asset, time, identity.",
      "Security network dashboard with decision questions.",
    ],
    explanationAr: [
      "كل جهاز يتكلم لغة إشارة: SNMP صحة وعدادات، Syslog أحداث نصية، NetFlow ملخص محادثات بلا محتوى، وسجلات Zeek/EVE بروتوكول وتنبيه. SIEM يجمعها بزمن موحد فيرى قصة لا جزرًا.",
      "تنبيه قابل فعل له مالك وخطوة تالية وعتبة مبررة بخط أساس. ألف تنبيه بلا مالك ضجيج يعلم تجاهلًا؛ عشرة تنبيهات بمالك وبلاي بوك دفاع.",
      "وقت متزامن NTP وسجلات مركزية لا يمحوها جهاز مخترق شرطان تحقيق. سجل محلي وحيد على جهاز سقط دليل يموت معه.",
    ],
    explanationEn: [
      "Each device speaks a signal language: SNMP health/counters, Syslog text events, NetFlow conversation summaries without content, Zeek/EVE protocol/alert logs. SIEM gathers them on unified time to see a story, not islands.",
      "An actionable alert has owner, next step, baseline-justified threshold. A thousand ownerless alerts are noise teaching ignoring; ten with owner/playbook are defense.",
      "Synced NTP time and central logs a compromised device cannot erase are investigation conditions. Sole local log on a fallen device is evidence dying with it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — إشارة جهازك",
          en: "Start here: easy example—your device signal",
        },
        paragraphs: {
          ar: [
            "في مختبرك اعرض سجلات نظام حديثة ووقت جهازك؛ تحقق تزامنًا وقراءة حدث واحد بزمن ومصدر ورسالة.",
            "سجل بلا زمن موثوق قصة بلا ترتيب.",
          ],
          en: [
            "In your lab show recent system logs and device time; verify sync and read one event with time/source/message.",
            "A log without trusted time is a story without order.",
          ],
        },
        code: {
          language: "bash",
          snippet: "date -Is\njournalctl -n 3 --no-pager",
          explanation: {
            ar: "(1) تاريخ ووقت بصيغة ISO للتحقق تزامن. (2) آخر ثلاثة سجلات نظام بلا صفحات. كل سطر زمن ومصدر ورسالة.",
            en: "(1) ISO date/time to verify sync. (2) Last three system logs unpaged. Each line time/source/message.",
          },
          expectedOutput:
            "2026-12-29T10:30:00+02:00\nDec 29 10:29:58 lab-client systemd[1]: Started Daily apt download activities.",
        },
        table: {
          title: {
            ar: "قرار: إشارة لكل سؤال",
            en: "Decision: signal per question",
          },
          headers: {
            ar: ["السؤال", "الإشارة", "تعطيك"],
            en: ["Question", "Signal", "Gives you"],
          },
          rows: [
            {
              cellsAr: ["جهاز حي وعدادات؟", "SNMP", "صحة وواجهات وحركة"],
              cellsEn: [
                "Device alive/counters?",
                "SNMP",
                "Health, interfaces, traffic",
              ],
            },
            {
              cellsAr: ["ماذا حدث على جهاز؟", "Syslog", "أحداث وتغييرات ودخول"],
              cellsEn: [
                "What happened on device?",
                "Syslog",
                "Events, changes, logins",
              ],
            },
            {
              cellsAr: [
                "من كلم من وبكم؟",
                "NetFlow/IPFIX",
                "محادثات مجمعة بلا محتوى",
              ],
              cellsEn: [
                "Who talked, how much?",
                "NetFlow/IPFIX",
                "Aggregated conversations, no content",
              ],
            },
            {
              cellsAr: ["أي بروتوكول وتنبيه؟", "Zeek/EVE", "قصة تطبيق وتوقيع"],
              cellsEn: [
                "Which protocol/alert?",
                "Zeek/EVE",
                "App story and signature",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير سجلات مركزية",
            en: "Central logs warning",
          },
          body: {
            ar: "سجلات مركزية محمية وصول واحتفاظ؛ هي خريطة بنية وسلوك حساسة.",
            en: "Central logs access-protected with retention; they map sensitive structure/behavior.",
          },
        },
      },
      {
        title: {
          ar: "NetFlow: محادثات بلا محتوى",
          en: "NetFlow: conversations without content",
        },
        paragraphs: {
          ar: [
            "تدفق يلخص مصدرًا ووجهة ومنافذ وبروتوكولًا وبايتات ومدة؛ يرى تسريبًا ضخمًا ومنارة منتظمة ووجهة جديدة بلا قراءة محتوى مشفر. خصوصية وأداء بذكاء.",
            "قارن تدفقات خادم حساس بخط أساس وجهات وأحجام وساعات؛ الشاذ يقفز.",
          ],
          en: [
            "A flow summarizes source/destination/ports/protocol/bytes/duration; sees huge exfiltration, regular beacon, new destination without reading encrypted content. Privacy and performance intelligently.",
            "Compare sensitive-server flows to baseline destinations/sizes/hours; anomaly jumps out.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'flow src=10.10.20.20 dst=10.10.10.10 dport=443 bytes=4096 dur=2s\\nflow src=10.10.20.20 dst=203.0.113.9 dport=53 bytes=9000000 dur=3600s ANOMALY\\n'",
          explanation: {
            ar: "(1) تدفق طبيعي صغير لعميل مختبر. (2) تدفق ضخم طويل لوجهة خارجية مثال توثيقي على منفذ DNS شاذ. الحجم والوجهة والمنفذ قصة تحقيق.",
            en: "(1) Small normal flow to lab client. (2) Huge long flow to documentation external address on odd DNS port. Size/destination/port are investigation story.",
          },
          expectedOutput:
            "flow src=10.10.20.20 dst=10.10.10.10 dport=443 bytes=4096 dur=2s\nflow src=10.10.20.20 dst=203.0.113.9 dport=53 bytes=9000000 dur=3600s ANOMALY",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: NTP في كل مكان",
            en: "Tip: NTP everywhere",
          },
          body: {
            ar: "وقت متزامن على جدار ومحول وخادم وحساس شرط ربط SIEM صحيح.",
            en: "Synced time on firewall/switch/server/sensor conditions correct SIEM correlation.",
          },
        },
      },
      {
        title: {
          ar: "SIEM يربط لا يجمع فقط",
          en: "SIEM correlates, not merely collects",
        },
        paragraphs: {
          ar: [
            "دخول فاشل متكرر ثم نجاح ثم تدفق ضخم من جهاز واحد خلال ساعة قصة واحدة بثلاث إشارات. قواعد ربط بأصل وهوية وزمن تحول جزرًا لحادث.",
            "ابدأ بقواعد ربط قليلة عالية قيمة وراجع ضجيجها أسبوعيًا.",
          ],
          en: [
            "Repeated failed logins, then success, then huge flow from one device within an hour is one story in three signals. Correlation rules by asset/identity/time turn islands into incident.",
            "Start with few high-value correlation rules and review their noise weekly.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لوحة قرار لا زينة",
            en: "Note: decision dashboard, not decoration",
          },
          body: {
            ar: "كل مؤشر لوحة يجيب سؤالًا ويقود فعلًا؛ غيره احذفه.",
            en: "Every dashboard metric answers a question and drives action; delete the rest.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات بلا مالك وبلاي بوك",
          en: "Mistake: alerts without owner/playbook",
        },
        body: {
          ar: "ضجيج يعلم تجاهلًا؛ مالك وخطوة وعتبة لكل تنبيه.",
          en: "Noise teaches ignoring; owner/step/threshold per alert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات محلية فقط على أجهزة",
          en: "Mistake: local-only logs on devices",
        },
        body: {
          ar: "جهاز سقط يمحو دليله؛ مركزي محمي متزامن.",
          en: "Fallen device erases its evidence; central protected synced.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أوقات أجهزة غير متزامنة",
          en: "Mistake: unsynced device clocks",
        },
        body: {
          ar: "ربط SIEM يخلط ترتيب قصة؛ NTP شرط أساسي.",
          en: "SIEM correlation scrambles story order; NTP is foundational.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة إشارات",
          en: "Exercise: signal plan",
        },
        prompt: {
          ar: "لشركة صغيرة صمم SNMP/Syslog/NetFlow/Zeek بمصدر وسؤال ومالك تنبيه.",
          en: "For a small company design SNMP/Syslog/NetFlow/Zeek by source/question/alert owner.",
        },
        requirements: {
          ar: ["مالك لكل إشارة."],
          en: ["Owner per signal."],
        },
        hint: {
          ar: "ابدأ بخادم حساس.",
          en: "Start with sensitive server.",
        },
        solution: {
          language: "bash",
          code: "printf 'SNMP health owner=netops\\nSyslog changes owner=secops\\nNetFlow exfil owner=secops\\nZeek protocol owner=analyst\\n'",
          explanation: {
            ar: "إشارة بمالك دفاع.",
            en: "Signal with owner is defense.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاعدة ربط SIEM",
          en: "Exercise: SIEM correlation rule",
        },
        prompt: {
          ar: "اكتب قاعدة: فشل دخول متكرر ثم نجاح ثم تدفق ضخم من جهاز واحد بساعة.",
          en: "Write rule: repeated login failure, success, huge flow from one device in an hour.",
        },
        requirements: {
          ar: ["أصل وزمن وعتبات."],
          en: ["Asset, time, thresholds."],
        },
        hint: {
          ar: "ثلاث إشارات قصة واحدة.",
          en: "Three signals, one story.",
        },
        solution: {
          language: "bash",
          code: "printf 'IF failed_logins>=10 AND success AND flow_bytes>5MB within 1h same device THEN incident P2\\n'",
          explanation: {
            ar: "ربط يحول جزرًا لحادث.",
            en: "Correlation turns islands into incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل إشارة لغة سؤال مختلف.",
      "مركزي محمي متزامن شرط تحقيق.",
      "تنبيه بمالك وخطوة وعتبة أو ضجيج.",
      "NetFlow يرى حجمًا ووجهة بلا محتوى.",
      "SIEM يربط أصلًا وهوية وزمنًا.",
    ],
    takeawaysEn: [
      "Each signal speaks a different question.",
      "Central protected synced conditions investigation.",
      "Alert with owner/step/threshold or noise.",
      "NetFlow sees size/destination without content.",
      "SIEM correlates asset, identity, time.",
    ],
    glossary: [
      {
        term: "SNMP",
        definition: {
          ar: "بروتوكول مراقبة صحة وعدادات أجهزة شبكة.",
          en: "Network device health/counter monitoring protocol.",
        },
      },
      {
        term: "Syslog",
        definition: {
          ar: "أحداث نصية أجهزة ترسل مركزيًا.",
          en: "Device text events sent centrally.",
        },
      },
      {
        term: "NetFlow/IPFIX",
        definition: {
          ar: "ملخصات تدفق محادثات بلا محتوى.",
          en: "Conversation flow summaries without content.",
        },
      },
      {
        term: "SIEM",
        definition: {
          ar: "جمع وربط إشارات أمنية وتنبيه حوادث.",
          en: "Security signal collection/correlation and incident alerting.",
        },
      },
      {
        term: "خط أساس (Baseline)",
        definition: {
          ar: "طبيعي معروف تقاس عليه عتبات شذوذ.",
          en: "Known normal anomaly thresholds measure against.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "date -Is\njournalctl -n 3 --no-pager",
    quiz: [
      {
        questionAr: "تسريب ضخم مشفر المحتوى يُرى بأي إشارة؟",
        questionEn: "Huge encrypted-content exfiltration seen by which signal?",
        optionsAr: [
          "NetFlow حجم ووجهة ومدة بلا محتوى",
          "SNMP اسم جهاز",
          "SSID",
          "كلمة مرور",
        ],
        optionsEn: [
          "NetFlow size/destination/duration without content",
          "SNMP device name",
          "SSID",
          "Password",
        ],
        answer: 0,
        explanationAr: "التدفق يرى شكلًا لا محتوى.",
        explanationEn: "Flow sees shape, not content.",
      },
      {
        questionAr: "ألف تنبيه بلا مالك نتيجة؟",
        questionEn: "A thousand ownerless alerts result?",
        optionsAr: [
          "أمن أعلى",
          "ضجيج يعلم تجاهلًا ويخفي حادثًا حقيقيًا",
          "سرعة شبكة",
          "تشفير أقوى",
        ],
        optionsEn: [
          "Higher security",
          "Noise teaching ignoring, hiding real incident",
          "Network speed",
          "Stronger encryption",
        ],
        answer: 1,
        explanationAr: "قابل فعل بمالك وبلاي بوك فقط.",
        explanationEn: "Actionable only with owner/playbook.",
      },
      {
        questionAr: "سجل جهاز مخترق محلي فقط خطر؟",
        questionEn: "Compromised device local-only log danger?",
        optionsAr: ["أسرع قراءة", "أرخص", "يمحو دليله أو يعبث بترتيبه", "أجمل"],
        optionsEn: [
          "Faster read",
          "Cheaper",
          "Erases its evidence or tampers order",
          "Prettier",
        ],
        answer: 2,
        explanationAr: "مركزي محمي متزامن شرط.",
        explanationEn: "Central protected synced required.",
      },
      {
        questionAr: "ربط SIEM يحتاج أساسًا؟",
        questionEn: "SIEM correlation fundamentally needs?",
        optionsAr: [
          "شاشة كبيرة",
          "ألوان كثيرة",
          "تنبيهات أكثر",
          "وقت متزامن وأصل وهوية موحدة",
        ],
        optionsEn: [
          "Big screen",
          "Many colors",
          "More alerts",
          "Synced time and unified asset/identity",
        ],
        answer: 3,
        explanationAr: "بلا زمن/هوية قصة مختلطة.",
        explanationEn: "Without time/identity, scrambled story.",
      },
    ],
  },
];
