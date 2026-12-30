import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "ids-ips-detection-foundations",
    titleAr: "كشف التسلل ومنعه IDS/IPS: كاميرا ويد على الباب",
    titleEn:
      "Intrusion detection and prevention IDS/IPS: camera and hand on the door",
    summaryAr:
      "فرق IDS المراقب وIPS المانع، توقيعات وشذوذ، مواضع نشر SPAN/TAP وInline، إنذارات كاذبة وضبطها — تصميم كشف دفاعي في مختبر معزول.",
    summaryEn:
      "IDS watcher vs IPS blocker, signatures and anomaly, SPAN/TAP and inline placement, false positives and tuning—defensive detection design in an isolated lab.",
    duration: "80 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/94/final",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "التمييز بين IDS وIPS وموضع كل منهما.",
      "شرح كشف التوقيع والشذوذ ومقايضاتهما.",
      "اختيار SPAN/TAP أو Inline بوعي بالمخاطر.",
      "ضبط إنذارات كاذبة بلا إعماء الكشف.",
      "ربط تنبيه بسياق: أصل ووجهة وخطورة.",
    ],
    objectivesEn: [
      "Distinguish IDS vs IPS and each placement.",
      "Explain signature vs anomaly detection trade-offs.",
      "Choose SPAN/TAP or inline aware of risks.",
      "Tune false positives without blinding detection.",
      "Tie an alert to context: asset, destination, severity.",
    ],
    explanationAr: [
      "IDS كاميرا مراقبة: يرى نسخة حركة وينبه ولا يمنع. IPS حارس على الباب: حركة تمر عبره فيسقط الخبيث فورًا — وقدرته على المنع قدرة على كسر عمل شرعي بإنذار كاذب.",
      "التوقيع (Signature) نمط هجوم معروف دقيق لكنه أعمى عن الجديد. الشذوذ (Anomaly) انحراف عن خط أساس يرى الجديد ويصرخ كثيرًا كذبًا. النضج جمعهما مع سياق أصول وتهديد.",
      "الموضع يقرر الرؤية: حافة إنترنت ترى هجومًا خارجيًا، بين المناطق ترى حركة جانبية، وقرب خادم حساس ترى ما يهم فعلًا. كشف بلا موضع مدروس ضجيج مكلف.",
    ],
    explanationEn: [
      "IDS is a camera: sees a traffic copy, alerts, never blocks. IPS is a door guard: traffic passes through it and drops malicious instantly—and its blocking power can break legitimate work on a false positive.",
      "Signatures are precise known-attack patterns blind to the new. Anomaly is baseline deviation seeing the new while crying wolf often. Maturity combines both with asset/threat context.",
      "Placement decides visibility: internet edge sees external attack, between zones sees lateral movement, near a sensitive server sees what truly matters. Detection without considered placement is costly noise.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — تنبيه يُقرأ",
          en: "Start here: easy example—reading an alert",
        },
        paragraphs: {
          ar: [
            "تنبيه جيد يجيب: متى، من، إلى من، أي قاعدة، أي خطورة. اقرأ سطر تنبيه نموذجي وفككه قبل أي أداة.",
            "تنبيه بلا سياق أصل وجهة ضجيج؛ بسياقه قرار تحقيق.",
          ],
          en: [
            "A good alert answers when, from whom, to whom, which rule, what severity. Read a sample alert line and dissect it before any tool.",
            "An alert without asset/destination context is noise; with context, an investigation decision.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf '10:20:01 ALERT sid:1000001 \"LAB suspicious DNS long query\" src=10.10.10.10 dst=10.10.10.20 priority=2\\n'",
          explanation: {
            ar: "(1) زمن التنبيه. (2) معرف قاعدة ووصفها. (3) مصدر ووجهة معمليان. (4) أولوية خطورة. خمسة عناصر قرار في سطر.",
            en: "(1) Alert time. (2) Rule id and description. (3) Lab source/destination. (4) Severity priority. Five decision elements in one line.",
          },
          expectedOutput:
            '10:20:01 ALERT sid:1000001 "LAB suspicious DNS long query" src=10.10.10.10 dst=10.10.10.20 priority=2',
        },
        table: {
          title: {
            ar: "قرار: IDS أم IPS أين؟",
            en: "Decision: IDS or IPS where?",
          },
          headers: {
            ar: ["الموضع", "الاختيار", "السبب"],
            en: ["Placement", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "حافة إنترنت أول نشر",
                "IDS رصد ثم IPS تدريجي",
                "ضبط بلا كسر",
              ],
              cellsEn: [
                "Internet edge, first deploy",
                "IDS monitor then gradual IPS",
                "Tune without breaking",
              ],
            },
            {
              cellsAr: ["بين ضيوف وخوادم", "IPS منع", "عبور ممنوع أصلًا"],
              cellsEn: [
                "Guests to servers",
                "IPS block",
                "Crossing forbidden anyway",
              ],
            },
            {
              cellsAr: [
                "قرب قاعدة بيانات حساسة",
                "IDS/IPS مضبوط ضيق",
                "رؤية ما يهم",
              ],
              cellsEn: [
                "Near sensitive database",
                "Tightly tuned IDS/IPS",
                "See what matters",
              ],
            },
            {
              cellsAr: [
                "شبكة بلا خط أساس",
                "IDS تعلم أولًا",
                "شذوذ يحتاج طبيعيًا معروفًا",
              ],
              cellsEn: [
                "No baseline network",
                "IDS learn first",
                "Anomaly needs known normal",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير إنذار كاذب",
            en: "False-positive warning",
          },
          body: {
            ar: "IPS بلا ضبط يحجب عملًا شرعيًا ويُطفأ؛ رصد وضبط ثم منع تدريجي.",
            en: "Untuned IPS blocks legitimate work and gets disabled; monitor, tune, then gradually block.",
          },
        },
      },
      {
        title: {
          ar: "SPAN وTAP وInline: كيف تصل الحركة؟",
          en: "SPAN, TAP, inline: how traffic arrives",
        },
        paragraphs: {
          ar: [
            "SPAN منفذ مرآة ينسخ حركة محول لحساس؛ رخيص وقد يسقط نسخًا عند ازدحام. TAP جهاز فيزيائي ينسخ بلا فقد. Inline حركة تمر بالحساس نفسه فيمنع لكنه نقطة فشل تحتاج تجاوزًا آمنًا.",
            "في مختبرك الافتراضي منفذ مرآة أو واجهة مختلطة يكفي للتعلم؛ الإنتاج يختار بوعي فقد وفشل.",
          ],
          en: [
            "SPAN mirror port copies switch traffic to a sensor; cheap, may drop copies under load. TAP hardware copies losslessly. Inline traffic passes through the sensor to block, but is a failure point needing safe bypass.",
            "In your virtual lab a mirror port or promiscuous interface suffices to learn; production chooses aware of loss/failure.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ip -brief link | head -5",
          explanation: {
            ar: "(1) عرض واجهات جهازك المعملي مختصرًا. (2) خمسة أسطر. حدد واجهة الالتقاط/الحساس قبل أي نشر كشف.",
            en: "(1) Briefly list your lab interfaces. (2) Five lines. Identify capture/sensor interface before any detection deployment.",
          },
          expectedOutput:
            "lo   UNKNOWN  00:00:00:00:00:00 <LOOPBACK,UP>\neth0 UP       52:54:00:12:34:56 <BROADCAST,MULTICAST,UP>",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سياق قبل خطورة",
            en: "Tip: context before severity",
          },
          body: {
            ar: "تنبيه عالٍ لخادم اختبار أقل من متوسط لقاعدة رواتب؛ الأصل يرفع ويخفض.",
            en: "High alert on a test server ranks below medium on payroll database; asset raises/lowers.",
          },
        },
      },
      {
        title: {
          ar: "من تنبيه إلى تحقيق",
          en: "From alert to investigation",
        },
        paragraphs: {
          ar: [
            "فرز التنبيه: هل الأصل حساس؟ هل الوجهة معروفة خبيثة؟ هل تكرر؟ هل نجح العبور؟ إجابات تحول صراخًا إلى أولوية تحقيق أو إغلاق موثق.",
            "كل تنبيه مغلق بلا سبب يعود؛ وثّق قرارك وسببه لضبط القاعدة لاحقًا.",
          ],
          en: [
            "Triage: sensitive asset? Known-bad destination? Repeated? Did crossing succeed? Answers turn shouting into investigation priority or documented closure.",
            "Every alert closed without reason returns; document decision and reason to tune the rule later.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كشف بلا استجابة مسرح",
            en: "Note: detection without response is theater",
          },
          body: {
            ar: "تنبيه لا يصل إنسانًا قادرًا على فعل خلال وقت معلوم زينة لا دفاع.",
            en: "An alert reaching no human able to act in known time is decoration, not defense.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: IPS منع شامل يومًا أول",
          en: "Mistake: full IPS blocking day one",
        },
        body: {
          ar: "إنذارات كاذبة تكسر عملًا وتُطفئ الحماية؛ رصد وضبط تدريجي.",
          en: "False positives break work and disable protection; monitor and tune gradually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقيعات فقط لتهديد جديد",
          en: "Mistake: signatures only for new threats",
        },
        body: {
          ar: "الجديد بلا توقيع يمر؛ شذوذ وسياق يكملان.",
          en: "New without signature passes; anomaly and context complete.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حساس بلا موضع مدروس",
          en: "Mistake: sensor without considered placement",
        },
        body: {
          ar: "رؤية مكان خاطئ ضجيج؛ ضع قرب أصل أو حد منطقة.",
          en: "Wrong-place visibility is noise; place near asset or zone boundary.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مواضع كشف",
          en: "Exercise: detection placements",
        },
        prompt: {
          ar: "صمم ثلاثة مواضع حساس لشركة صغيرة بسبب رؤية كل موضع.",
          en: "Design three sensor placements for a small company with visibility reason each.",
        },
        requirements: {
          ar: ["حافة وبين مناطق وقرب حساس."],
          en: ["Edge, inter-zone, near sensitive."],
        },
        hint: {
          ar: "ابدأ بالأصل الأخطر.",
          en: "Start with most dangerous asset.",
        },
        solution: {
          language: "bash",
          code: "printf 'edge IDS external\\nguest-server IPS lateral\\ndb-near IDS sensitive\\n'",
          explanation: {
            ar: "موضع يقرر رؤية.",
            en: "Placement decides visibility.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز تنبيه",
          en: "Exercise: alert triage",
        },
        prompt: {
          ar: "لتنبيه نموذجي اكتب أسئلة فرز خمسة وقرارًا.",
          en: "For a sample alert write five triage questions and a decision.",
        },
        requirements: {
          ar: ["أصل ووجهة وتكرار ونجاح."],
          en: ["Asset, destination, repeat, success."],
        },
        hint: {
          ar: "السياق قبل الخطورة.",
          en: "Context before severity.",
        },
        solution: {
          language: "bash",
          code: "printf 'asset? dst known-bad? repeated? succeeded? owner?\\ndecision: investigate priority-2\\n'",
          explanation: {
            ar: "فرز يحول ضجيجًا لقرار.",
            en: "Triage turns noise into decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "IDS يرى وينبه؛ IPS يمرر ويمنع.",
      "توقيع دقيق أعمى عن جديد؛ شذوذ يرى ويصرخ.",
      "الموضع يقرر ما تراه فعلًا.",
      "ضبط تدريجي يحمي العمل والكشف.",
      "تنبيه بسياق أصل قرار تحقيق.",
    ],
    takeawaysEn: [
      "IDS sees/alerts; IPS passes/blocks.",
      "Signatures precise, blind to new; anomaly sees and shouts.",
      "Placement decides what you truly see.",
      "Gradual tuning protects work and detection.",
      "Alert with asset context is an investigation decision.",
    ],
    glossary: [
      {
        term: "IDS",
        definition: {
          ar: "نظام كشف تسلل يراقب وينبه.",
          en: "Intrusion detection system monitoring and alerting.",
        },
      },
      {
        term: "IPS",
        definition: {
          ar: "نظام منع تسلل يمرر ويسقط خبيثًا.",
          en: "Intrusion prevention system passing and dropping malicious.",
        },
      },
      {
        term: "التوقيع (Signature)",
        definition: {
          ar: "نمط هجوم معروف يُطابق في الحركة.",
          en: "Known attack pattern matched in traffic.",
        },
      },
      {
        term: "الشذوذ (Anomaly)",
        definition: {
          ar: "انحراف عن خط أساس سلوك طبيعي.",
          en: "Deviation from normal-behavior baseline.",
        },
      },
      {
        term: "SPAN/TAP",
        definition: {
          ar: "نسخ حركة لحساس بمرآة محول أو جهاز فيزيائي.",
          en: "Copying traffic to sensor via switch mirror or hardware.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "printf '10:20:01 ALERT sid:1000001 \"LAB suspicious DNS long query\" src=10.10.10.10 dst=10.10.10.20 priority=2\\n'",
    quiz: [
      {
        questionAr: "IPS جديد يحجب تطبيق عمل شرعيًا متكررًا. الإصلاح؟",
        questionEn: "New IPS repeatedly blocks a legitimate work app. Fix?",
        optionsAr: [
          "عودة رصد وضبط قاعدة واستثناء موثق ثم منع تدريجي",
          "إطفاء نهائي",
          "منع أوسع",
          "تجاهل شكاوى",
        ],
        optionsEn: [
          "Back to monitor, tune rule, documented exemption, gradual block",
          "Disable forever",
          "Block wider",
          "Ignore complaints",
        ],
        answer: 0,
        explanationAr: "الضبط يحفظ الحماية والعمل معًا.",
        explanationEn: "Tuning preserves protection and work together.",
      },
      {
        questionAr: "هجوم جديد بلا توقيع معروف. ما يكمله؟",
        questionEn: "New attack without known signature. What complements?",
        optionsAr: [
          "توقيع أقدم",
          "كشف شذوذ وسياق أصل وسلوك",
          "جدار منافذ فقط",
          "إخفاء SSID",
        ],
        optionsEn: [
          "Older signature",
          "Anomaly detection with asset/behavior context",
          "Port firewall only",
          "Hide SSID",
        ],
        answer: 1,
        explanationAr: "الشذوذ يرى انحرافًا لا نمطًا معروفًا.",
        explanationEn: "Anomaly sees deviation, not known pattern.",
      },
      {
        questionAr: "أفضل موضع لرؤية حركة جانبية؟",
        questionEn: "Best placement to see lateral movement?",
        optionsAr: [
          "حافة إنترنت فقط",
          "جهاز ضيف",
          "بين المناطق وقرب أصول حساسة",
          "طابعة",
        ],
        optionsEn: [
          "Internet edge only",
          "Guest device",
          "Between zones and near sensitive assets",
          "Printer",
        ],
        answer: 2,
        explanationAr: "الجانبية تحدث داخلًا بين مناطق.",
        explanationEn: "Lateral happens inside between zones.",
      },
      {
        questionAr: "تنبيه عالٍ لخادم اختبار معزول مقابل متوسط لقاعدة رواتب؟",
        questionEn:
          "High alert on isolated test server vs medium on payroll DB?",
        optionsAr: [
          "العالي دائمًا أولًا",
          "تجاهل الاثنين",
          "الأحدث أولًا",
          "متوسط الرواتب أولوية بسياق الأصل",
        ],
        optionsEn: [
          "High always first",
          "Ignore both",
          "Newest first",
          "Payroll medium prioritizes by asset context",
        ],
        answer: 3,
        explanationAr: "الأصل يرفع ويخفض الأولوية.",
        explanationEn: "Asset raises and lowers priority.",
      },
    ],
  },
  {
    slug: "snort-rules-lab",
    titleAr: "Snort عمليًا: قواعد كشف تكتبها وتختبرها في المختبر",
    titleEn: "Snort hands-on: detection rules you write and test in the lab",
    summaryAr:
      "تثبيت Snort وتشغيله على التقاط معملي، تشريح قاعدة، كتابة قواعد ICMP/DNS/HTTP آمنة، اختبارها بحركة مولدة داخل المختبر، وقراءة تنبيهات.",
    summaryEn:
      "Install Snort and run it on lab capture, dissect a rule, write safe ICMP/DNS/HTTP rules, test with generated lab traffic, and read alerts.",
    duration: "90 دقيقة",
    source: "https://www.snort.org/documents",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تشغيل Snort على pcap معملي وقراءة تنبيه.",
      "تشريح قاعدة: فعل وبروتوكول وعناوين وخيارات.",
      "كتابة قاعدة ICMP وقاعدة محتوى HTTP آمنة.",
      "اختبار قاعدة بحركة مولدة داخل المختبر فقط.",
      "ضبط قاعدة صاخبة بتضييق شروطها.",
    ],
    objectivesEn: [
      "Run Snort on lab pcap and read an alert.",
      "Dissect a rule: action, protocol, addresses, options.",
      "Write an ICMP rule and a safe HTTP content rule.",
      "Test a rule with generated traffic inside the lab only.",
      "Tune a noisy rule by narrowing conditions.",
    ],
    explanationAr: [
      "Snort محرك كشف مفتوح المصدر يعمل بقواعد: ترويسة تقول من إلى من وبأي بروتوكول، وخيارات تقول ما المحتوى والرسالة والمعرف. قاعدة جيدة ضيقة ومفهومة ومختبرة.",
      "التعلم الآمن: قواعد على حركة تولدها بنفسك داخل مختبرك المعزول — ping وDNS وHTTP لخادمك — لا أنماط هجوم حقيقية على شبكات غيرك. المهارة في كتابة الشرط وقراءة التنبيه.",
      "معرف القاعدة sid ومراجعتها rev ورسالتها msg توثيق داخل القاعدة نفسها؛ قاعدة بلا رسالة واضحة تنبيه بلا معنى عند الثالثة فجرًا.",
    ],
    explanationEn: [
      "Snort is an open-source detection engine driven by rules: a header says who to whom with which protocol; options say content, message, identifier. A good rule is narrow, understandable, tested.",
      "Safe learning: rules on traffic you generate yourself inside your isolated lab—ping, DNS, HTTP to your server—not real attack patterns on others' networks. Skill is writing conditions and reading alerts.",
      "Rule sid, rev, and msg are documentation inside the rule itself; a rule without a clear message is a meaningless alert at 3 a.m.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — قاعدة ping",
          en: "Start here: easy example—a ping rule",
        },
        paragraphs: {
          ar: [
            "اكتب قاعدة تنبه عند ICMP echo لخادمك المعملي، شغّل Snort على واجهة المختبر أو pcap، ثم ping من العميل وراقب التنبيه.",
            "غيّر وجهة القاعدة لعنوان آخر ولاحظ صمت التنبيه: الشرط الضيق يعمل.",
          ],
          en: [
            "Write a rule alerting on ICMP echo to your lab server, run Snort on the lab interface or pcap, then ping from the client and watch the alert.",
            "Change the rule destination and notice alert silence: narrow conditions work.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > lab.rules <<'EOF'\nalert icmp any any -> 10.10.10.20 any (msg:\"LAB ping to server\"; sid:1000001; rev:1;)\nEOF\ncat lab.rules",
          explanation: {
            ar: "(1) إنشاء ملف قواعد مختبر. (2) قاعدة: تنبيه ICMP من أي مصدر لخادمك المعملي برسالة ومعرف. (3) نهاية الملف. (4) عرض القاعدة للمراجعة قبل التشغيل.",
            en: "(1) Create lab rules file. (2) Rule: alert ICMP from any source to your lab server with message and id. (3) End file. (4) Display rule to review before running.",
          },
          expectedOutput:
            'alert icmp any any -> 10.10.10.20 any (msg:"LAB ping to server"; sid:1000001; rev:1;)',
        },
        table: {
          title: {
            ar: "قرار: تشريح قاعدة",
            en: "Decision: dissecting a rule",
          },
          headers: {
            ar: ["الجزء", "معناه", "مثال"],
            en: ["Part", "Meaning", "Example"],
          },
          rows: [
            {
              cellsAr: ["الفعل Action", "تنبيه أو إسقاط", "alert / drop"],
              cellsEn: ["Action", "Alert or drop", "alert / drop"],
            },
            {
              cellsAr: ["البروتوكول", "icmp/tcp/udp", "tcp"],
              cellsEn: ["Protocol", "icmp/tcp/udp", "tcp"],
            },
            {
              cellsAr: [
                "المصدر والوجهة",
                "عناوين ومنافذ واتجاه",
                "any -> 10.10.10.20 80",
              ],
              cellsEn: [
                "Source/destination",
                "Addresses, ports, direction",
                "any -> 10.10.10.20 80",
              ],
            },
            {
              cellsAr: ["الخيارات", "محتوى ورسالة ومعرف", "content; msg; sid"],
              cellsEn: ["Options", "Content, message, id", "content; msg; sid"],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه مختبر",
            en: "Lab warning",
          },
          body: {
            ar: "قواعد واختبارات Snort داخل مختبرك المصرح المعزول فقط وبحركة تولدها بنفسك.",
            en: "Snort rules and tests inside your authorized isolated lab only, with self-generated traffic.",
          },
        },
      },
      {
        title: {
          ar: "تشغيل على pcap وقراءة تنبيه",
          en: "Run on pcap and read an alert",
        },
        paragraphs: {
          ar: [
            "تشغيل Snort على ملف pcap معملي يعيد تشغيل الماضي بلا شبكة حية: مثالي لاختبار قاعدة قبل نشرها. التنبيه يطابق رسالتك ومعرفك إن صح الشرط.",
            "قاعدة لا تنبه على حركة مقصودة وقاعدة تنبه على كل شيء كلتاهما فاشلة؛ الاختبار بكفتين.",
          ],
          en: [
            "Running Snort on a lab pcap replays the past offline: ideal to test a rule before deployment. The alert matches your message/id if the condition is right.",
            "A rule silent on intended traffic and one alerting on everything both fail; test both sides.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "snort -c snort.lua -R lab.rules -r lab.pcap -A alert_fast 2>/dev/null | head -3",
          explanation: {
            ar: "(1) snort بإعداداته. (2) ‎-R‎ ملف قواعدك المعملي. (3) ‎-r‎ قراءة pcap بدل واجهة حية. (4) تنبيه سريع مختصر وثلاثة أسطر. الأسماء قد تختلف بحسب إصدارك؛ راجع وثائق Snort.",
            en: "(1) snort with its config. (2) -R your lab rules file. (3) -r reads pcap instead of live interface. (4) Fast alert format, three lines. Names vary by version; check Snort docs.",
          },
          expectedOutput:
            "10:20:01.123 [**] [1:1000001:1] LAB ping to server [**] [Priority: 0] {ICMP} 10.10.10.10 -> 10.10.10.20",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: sid محلي فوق مليون",
            en: "Tip: local sid above one million",
          },
          body: {
            ar: "معرفات محلية تبدأ 1000000 لتجنب تصادم قواعد رسمية.",
            en: "Local ids start at 1000000 to avoid official rule collisions.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة محتوى وضبط ضجيج",
          en: "Content rule and noise tuning",
        },
        paragraphs: {
          ar: [
            "قاعدة HTTP تبحث محتوى مسار معملي محدد في طلب لخادمك؛ تضييقها بمصدر ومنفذ ومحتوى يمنع صراخها على كل ويب. كل شرط إضافي دقة إضافية.",
            "راجع تنبيهات أسبوع مختبر: ما الشرعي المتكرر؟ ضيّق أو استثنِ بتوثيق لا حذف أعمى.",
          ],
          en: [
            "An HTTP rule searches a specific lab path content in requests to your server; narrowing by source, port, content stops it shouting on all web. Each added condition adds precision.",
            "Review a lab week of alerts: what legitimate repeats? Narrow or exempt with documentation, not blind deletion.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قواعد مجتمع ومحلية",
            en: "Note: community and local rules",
          },
          body: {
            ar: "قواعد رسمية تغطي المعروف، وقواعدك المحلية تغطي أصولك وسياقك الخاص.",
            en: "Official rules cover the known; your local rules cover your assets and context.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة any-any محتوى عام",
          en: "Mistake: any-any rule with generic content",
        },
        body: {
          ar: "تصرخ على كل شيء وتُتجاهل؛ ضيّق مصدرًا ووجهة ومنفذًا ومحتوى.",
          en: "Shouts on everything and gets ignored; narrow source, destination, port, content.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر قاعدة بلا اختبار pcap",
          en: "Mistake: deploying a rule without pcap test",
        },
        body: {
          ar: "قد تصمت أو تغرق؛ اختبر إيجابًا وسلبًا قبل النشر.",
          en: "May stay silent or flood; test positive and negative before deployment.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رسالة قاعدة غامضة",
          en: "Mistake: vague rule message",
        },
        body: {
          ar: "تنبيه فجرًا بلا معنى يؤخر تحقيقًا؛ رسالة تصف أصلًا وحدثًا.",
          en: "Meaningless 3 a.m. alert delays investigation; message describes asset and event.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قاعدة DNS معملية",
          en: "Exercise: lab DNS rule",
        },
        prompt: {
          ar: "اكتب قاعدة تنبه لاستعلام DNS لخادمك المعملي واختبرها بـdig داخل المختبر.",
          en: "Write a rule alerting on DNS queries to your lab server; test with dig in the lab.",
        },
        requirements: {
          ar: ["sid محلي ورسالة واضحة."],
          en: ["Local sid and clear message."],
        },
        hint: {
          ar: "udp وجهة 53 لخادمك.",
          en: "udp destination 53 to your server.",
        },
        solution: {
          language: "bash",
          code: "printf 'alert udp any any -> 10.10.10.20 53 (msg:\"LAB DNS query\"; sid:1000002; rev:1;)\\n' > lab.rules && cat lab.rules",
          explanation: {
            ar: "قاعدة ضيقة قابلة اختبار.",
            en: "Narrow testable rule.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار كفتين",
          en: "Exercise: two-sided test",
        },
        prompt: {
          ar: "اختبر قاعدتك بحركة مقصودة تنبه وأخرى بريئة تصمت ووثّق النتيجتين.",
          en: "Test your rule with intended traffic alerting and innocent traffic silent; document both.",
        },
        requirements: {
          ar: ["نتيجتان موثقتان."],
          en: ["Two documented results."],
        },
        hint: {
          ar: "pcap معملي يعيد الماضي بأمان.",
          en: "Lab pcap replays past safely.",
        },
        solution: {
          language: "bash",
          code: "printf 'intended ping -> ALERT sid1000001\\ninnocent dns -> silent\\nrule verdict: PASS\\n'",
          explanation: {
            ar: "اختبار الكفتين معيار نشر.",
            en: "Two-sided test is deployment standard.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة Snort ترويسة قرار وخيارات شرط.",
      "قاعدة ضيقة مفهومة مختبرة فقط تنشر.",
      "pcap يختبر الماضي بلا شبكة حية.",
      "رسالة واضحة تنقذ تحقيق الفجر.",
      "ضبط بتضييق شروط لا حذف أعمى.",
    ],
    takeawaysEn: [
      "Snort rule is decision header plus condition options.",
      "Only narrow, understood, tested rules deploy.",
      "pcap tests the past offline.",
      "Clear message saves the 3 a.m. investigation.",
      "Tune by narrowing conditions, not blind deletion.",
    ],
    glossary: [
      {
        term: "Snort",
        definition: {
          ar: "محرك كشف/منع تسلل مفتوح المصدر بقواعد.",
          en: "Open-source rule-based intrusion detection/prevention engine.",
        },
      },
      {
        term: "sid",
        definition: {
          ar: "معرف قاعدة فريد؛ المحلي فوق مليون.",
          en: "Unique rule id; local above one million.",
        },
      },
      {
        term: "content",
        definition: {
          ar: "خيار بحث محتوى داخل حزمة/تيار.",
          en: "Option searching content inside packet/stream.",
        },
      },
      {
        term: "alert_fast",
        definition: {
          ar: "صيغة تنبيه مختصرة سريعة القراءة.",
          en: "Compact fast-read alert format.",
        },
      },
      {
        term: "قاعدة محلية (Local Rule)",
        definition: {
          ar: "قاعدة تكتبها لأصولك وسياقك الخاص.",
          en: "Rule you write for your assets and context.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "cat > lab.rules <<'EOF'\nalert icmp any any -> 10.10.10.20 any (msg:\"LAB ping to server\"; sid:1000001; rev:1;)\nEOF\ncat lab.rules",
    quiz: [
      {
        questionAr: "قاعدة تنبه على كل HTTP. الإصلاح الأول؟",
        questionEn: "Rule alerts on all HTTP. First fix?",
        optionsAr: [
          "تضييق مصدر ووجهة ومنفذ ومحتوى محدد",
          "حذف Snort",
          "رسالة أطول فقط",
          "sid أصغر",
        ],
        optionsEn: [
          "Narrow source, destination, port, specific content",
          "Delete Snort",
          "Longer message only",
          "Smaller sid",
        ],
        answer: 0,
        explanationAr: "الدقة من الشروط الضيقة.",
        explanationEn: "Precision comes from narrow conditions.",
      },
      {
        questionAr: "قبل نشر قاعدة جديدة؟",
        questionEn: "Before deploying a new rule?",
        optionsAr: [
          "نشر فوري إنتاج",
          "اختبار pcap إيجابًا وسلبًا داخل المختبر",
          "ثقة بالاسم",
          "إطفاء سجلات",
        ],
        optionsEn: [
          "Instant production deploy",
          "Pcap test positive and negative inside the lab",
          "Trust the name",
          "Disable logs",
        ],
        answer: 1,
        explanationAr: "الكفتان معيار نشر.",
        explanationEn: "Two sides are the deployment standard.",
      },
      {
        questionAr: "sid محلي آمن يبدأ؟",
        questionEn: "Safe local sid starts?",
        optionsAr: ["1", "100", "1000000 فأعلى", "أي رقم رسمي"],
        optionsEn: ["1", "100", "1000000 and above", "Any official number"],
        answer: 2,
        explanationAr: "تجنب تصادم قواعد رسمية.",
        explanationEn: "Avoid official rule collisions.",
      },
      {
        questionAr: "أين تُختبر قواعد Snort تدريبًا؟",
        questionEn: "Where are Snort rules practiced?",
        optionsAr: [
          "شبكة شركة غريبة",
          "إنترنت عام",
          "شبكة مقهى",
          "مختبر مصرح معزول وحركة مولدة ذاتيًا فقط",
        ],
        optionsEn: [
          "Stranger company network",
          "Public internet",
          "Café network",
          "Authorized isolated lab with self-generated traffic only",
        ],
        answer: 3,
        explanationAr: "المهارة شرط وتنبيه لا استهداف.",
        explanationEn: "Skill is condition and alert, not targeting.",
      },
    ],
  },
  {
    slug: "suricata-ids-ips-eve",
    titleAr: "Suricata عمليًا: كشف متعدد الخيوط وسجلات EVE JSON",
    titleEn: "Suricata hands-on: multi-threaded detection and EVE JSON logs",
    summaryAr:
      "تشغيل Suricata على مختبرك، قواعد متوافقة مع Snort، سجل EVE JSON للتنبيهات والتدفقات وDNS/HTTP/TLS، وضبط أداء وقواعد — داخل مختبر معزول فقط.",
    summaryEn:
      "Run Suricata in your lab, Snort-compatible rules, EVE JSON logs for alerts/flows/DNS/HTTP/TLS, and performance/rule tuning—inside an isolated lab only.",
    duration: "90 دقيقة",
    source: "https://docs.suricata.io/en/latest/",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تشغيل Suricata على pcap معملي وقراءة تنبيه.",
      "قراءة EVE JSON بjq: تنبيه وتدفق وDNS.",
      "التمييز بين Suricata وSnort بوعي اختيار.",
      "ضبط قواعد بمصادر موثوقة وتحديث آمن.",
      "قياس إسقاط حزم وأداء حساس.",
    ],
    objectivesEn: [
      "Run Suricata on lab pcap and read an alert.",
      "Read EVE JSON with jq: alert, flow, DNS.",
      "Distinguish Suricata vs Snort with conscious choice.",
      "Manage rules from trusted sources with safe updates.",
      "Measure packet drops and sensor performance.",
    ],
    explanationAr: [
      "Suricata محرك كشف/منع متعدد الخيوط (Multi-threaded) يستغل أنوية كثيرة، ويفهم بروتوكولات تطبيق بعمق، ويخرج EVE JSON موحدًا تلتهمه أنظمة SIEM بسهولة. قواعد كثيرة متوافقة مع صيغة Snort.",
      "EVE ليس تنبيهات فقط: تدفقات وDNS وHTTP وTLS وملفات في JSON واحد بسطر لكل حدث. jq يفلتره بأسئلة دقيقة: أي DNS غريب؟ أي TLS بلا SNI؟ أي تدفق ضخم؟",
      "أداء الحساس أمن: حزم مسقطة (Drops) رؤية مفقودة صامتة. راقب إحصاءات الإسقاط وحجم الحركة وعدد القواعد؛ حساس مخنوق أسوأ من حساس أضيق نطاقًا سليم.",
    ],
    explanationEn: [
      "Suricata is a multi-threaded detection/prevention engine using many cores, understanding application protocols deeply, emitting unified EVE JSON that SIEMs ingest easily. Many rules are Snort-format compatible.",
      "EVE is not alerts only: flows, DNS, HTTP, TLS, files in one JSON, one line per event. jq filters with precise questions: which strange DNS, which TLS without SNI, which huge flow?",
      "Sensor performance is security: dropped packets are silent lost visibility. Watch drop statistics, traffic volume, rule count; a choked sensor is worse than a narrower healthy one.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — EVE بسطر واحد",
          en: "Start here: easy example—one EVE line",
        },
        paragraphs: {
          ar: [
            "شغّل Suricata على pcap مختبرك ثم اعرض أول سطر EVE وفلتره بـjq لنوع الحدث فقط. JSON سطرًا سطرًا صديق الأتمتة.",
            "غيّر الفلتر إلى dns ولاحظ أسئلة أسماء مختبرك.",
          ],
          en: [
            "Run Suricata on your lab pcap then show the first EVE line filtered by jq to event type only. Line-delimited JSON is automation-friendly.",
            "Change filter to dns and notice your lab name queries.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "suricata -r lab.pcap -l ./suricata-out -S lab.rules\njq -r '.event_type' suricata-out/eve.json | sort | uniq -c",
          explanation: {
            ar: "(1) تشغيل على pcap معملي بمجلد مخرجات وقواعدك. (2) jq يستخرج نوع كل حدث. (3) sort وuniq -c يعدّان الأنواع. تركيب الحركة في ثوانٍ.",
            en: "(1) Run on lab pcap with output dir and your rules. (2) jq extracts each event type. (3) sort and uniq -c count types. Traffic composition in seconds.",
          },
          expectedOutput:
            "     12 dns\n      4 flow\n      2 alert\n      6 http",
        },
        table: {
          title: {
            ar: "قرار: Suricata أم Snort؟",
            en: "Decision: Suricata or Snort?",
          },
          headers: {
            ar: ["الحاجة", "يميل إلى", "السبب"],
            en: ["Need", "Leans to", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "أنوية كثيرة وحركة ضخمة",
                "Suricata",
                "تعدد خيوط وأداء",
              ],
              cellsEn: [
                "Many cores, huge traffic",
                "Suricata",
                "Multi-threading performance",
              ],
            },
            {
              cellsAr: ["سجلات JSON لSIEM", "Suricata EVE", "موحد جاهز ابتلاع"],
              cellsEn: [
                "JSON logs for SIEM",
                "Suricata EVE",
                "Unified, ingestion-ready",
              ],
            },
            {
              cellsAr: ["بيئة Snort قائمة وخبرة", "Snort", "استمرارية تشغيل"],
              cellsEn: [
                "Existing Snort estate/expertise",
                "Snort",
                "Operational continuity",
              ],
            },
            {
              cellsAr: [
                "قواعد محلية بسيطة تعلم",
                "أي منهما بالمختبر",
                "المفهوم قبل الأداة",
              ],
              cellsEn: [
                "Simple local learning rules",
                "Either in lab",
                "Concept before tool",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه مختبر",
            en: "Lab warning",
          },
          body: {
            ar: "تشغيل وقواعد Suricata داخل مختبرك المصرح المعزول وبحركة مولدة ذاتيًا فقط.",
            en: "Suricata runs/rules inside your authorized isolated lab with self-generated traffic only.",
          },
        },
      },
      {
        title: {
          ar: "أسئلة EVE بـjq",
          en: "EVE questions with jq",
        },
        paragraphs: {
          ar: [
            "أي وجهات DNS تكررت؟ أي تنبيهات بأولوية عالية؟ أي تدفقات بأحجام شاذة؟ jq يحول سجلًا ضخمًا لإجابات فرز في أسطر.",
            "احفظ استعلاماتك المفيدة في ملف؛ سؤال فرز جيد يُعاد استخدامه في كل حادث.",
          ],
          en: [
            "Which DNS destinations repeated? Which high-priority alerts? Which flows with odd sizes? jq turns a huge log into triage answers in lines.",
            "Save useful queries in a file; a good triage question is reused every incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "jq -r 'select(.event_type==\"alert\") | [.timestamp,.src_ip,.dest_ip,.alert.signature] | @tsv' suricata-out/eve.json",
          explanation: {
            ar: "(1) jq يختار أحداث تنبيه فقط. (2) يبني قائمة زمن ومصدر ووجهة وتوقيع. (3) @tsv يعرضها أعمدة مفصولة. فرز تنبيهات في أمر واحد.",
            en: "(1) jq selects alert events only. (2) Builds timestamp/source/destination/signature list. (3) @tsv displays tabbed columns. Alert triage in one command.",
          },
          expectedOutput:
            "2026-12-29T10:20:01 10.10.10.10 10.10.10.20 LAB ping to server",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحديث قواعد مجدول ومراجع",
            en: "Tip: scheduled reviewed rule updates",
          },
          body: {
            ar: "قواعد قديمة عمى جديد، وتحديث أعمى ضجيج جديد؛ جدول وراجع فروقًا.",
            en: "Old rules are new blindness; blind updates are new noise; schedule and review diffs.",
          },
        },
      },
      {
        title: {
          ar: "إسقاط الحزم عمى صامت",
          en: "Packet drops are silent blindness",
        },
        paragraphs: {
          ar: [
            "إحصاءات Suricata تخبرك بحزم ملتقطة ومسقطة؛ نسبة إسقاط مرتفعة تعني هجومًا قد مر بلا رؤية. عالج بسعة أو تضييق نطاق أو ضبط قواعد ثقيلة.",
            "وثّق خط أساس أداء حساسك كما توثق خط أساس حركة شبكتك.",
          ],
          en: [
            "Suricata statistics report captured/dropped packets; high drop ratio means an attack may have passed unseen. Fix with capacity, narrower scope, or heavy-rule tuning.",
            "Document sensor performance baseline as you document network traffic baseline.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: EVE يغذي SIEM",
            en: "Note: EVE feeds SIEM",
          },
          body: {
            ar: "JSON موحد بزمن ومصدر ووجهة ونوع حدث وقود ربط إشارات في وحدة التشغيل.",
            en: "Unified JSON with time/source/destination/event type fuels signal correlation in the operations unit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد كلها مفعلة بلا ضبط",
          en: "Mistake: all rules enabled untuned",
        },
        body: {
          ar: "ضجيج وإسقاط وأداء منهار؛ فعّل بفئات وراجع تنبيهات.",
          en: "Noise, drops, collapsed performance; enable by category and review alerts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل إحصاء إسقاط",
          en: "Mistake: ignoring drop statistics",
        },
        body: {
          ar: "رؤية مفقودة صامتة أخطر من تنبيه صاخب.",
          en: "Silent lost visibility is more dangerous than a loud alert.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: EVE بلا حماية وصول",
          en: "Mistake: EVE without access protection",
        },
        body: {
          ar: "سجلات تكشف بنيتك وسلوكك؛ قيّد واحتفظ بمدة مدروسة.",
          en: "Logs reveal structure/behavior; restrict and retain thoughtfully.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تركيب EVE",
          en: "Exercise: EVE composition",
        },
        prompt: {
          ar: "شغّل Suricata على pcap معملي وعدّ أنواع أحداث EVE بـjq.",
          en: "Run Suricata on lab pcap and count EVE event types with jq.",
        },
        requirements: {
          ar: ["جدول أنواع وأعداد."],
          en: ["Type/count table."],
        },
        hint: {
          ar: "jq ثم sort ثم uniq -c.",
          en: "jq then sort then uniq -c.",
        },
        solution: {
          language: "bash",
          code: "jq -r '.event_type' suricata-out/eve.json | sort | uniq -c",
          explanation: {
            ar: "تركيب حركة في ثوانٍ.",
            en: "Traffic composition in seconds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سؤال فرز jq",
          en: "Exercise: jq triage question",
        },
        prompt: {
          ar: "اكتب استعلام تنبيهات بأعمدة زمن ومصدر ووجهة وتوقيع.",
          en: "Write an alerts query with time/source/destination/signature columns.",
        },
        requirements: {
          ar: ["مخرجات TSV مقروءة."],
          en: ["Readable TSV output."],
        },
        hint: {
          ar: "select alert ثم @tsv.",
          en: "select alert then @tsv.",
        },
        solution: {
          language: "bash",
          code: "jq -r 'select(.event_type==\"alert\") | [.timestamp,.src_ip,.dest_ip,.alert.signature] | @tsv' suricata-out/eve.json",
          explanation: {
            ar: "فرز في أمر واحد.",
            en: "Triage in one command.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Suricata متعدد خيوط بفهم تطبيق عميق.",
      "EVE JSON موحد لتنبيه وتدفق وبروتوكول.",
      "jq يحول سجلًا ضخمًا لإجابات فرز.",
      "إسقاط حزم رؤية مفقودة صامتة.",
      "قواعد بفئات وضبط لا تفعيل أعمى.",
    ],
    takeawaysEn: [
      "Suricata is multi-threaded with deep app understanding.",
      "EVE JSON unifies alert, flow, protocol.",
      "jq turns huge logs into triage answers.",
      "Packet drops are silent lost visibility.",
      "Rules by category/tuning, not blind enablement.",
    ],
    glossary: [
      {
        term: "Suricata",
        definition: {
          ar: "محرك كشف/منع متعدد الخيوط مفتوح المصدر.",
          en: "Open-source multi-threaded detection/prevention engine.",
        },
      },
      {
        term: "EVE JSON",
        definition: {
          ar: "سجل أحداث موحد سطر JSON لكل حدث.",
          en: "Unified event log, one JSON line per event.",
        },
      },
      {
        term: "jq",
        definition: {
          ar: "أداة استعلام وفلترة JSON بسطر أوامر.",
          en: "Command-line JSON query/filter tool.",
        },
      },
      {
        term: "إسقاط حزم (Packet Drops)",
        definition: {
          ar: "حزم لم يعالجها الحساس لازدحام.",
          en: "Packets sensor could not process under load.",
        },
      },
      {
        term: "تدفق (Flow)",
        definition: {
          ar: "محادثة شبكية مجمعة بمصدر ووجهة وأحجام.",
          en: "Aggregated network conversation with endpoints/sizes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "suricata -r lab.pcap -l ./suricata-out -S lab.rules\njq -r '.event_type' suricata-out/eve.json | sort | uniq -c",
    quiz: [
      {
        questionAr: "نسبة إسقاط حساس 20%. الحكم؟",
        questionEn: "Sensor drop ratio 20%. Verdict?",
        optionsAr: [
          "عمى جزئي خطير؛ سعة أو نطاق أو ضبط قواعد فورًا",
          "طبيعي دائمًا",
          "أسرع أفضل",
          "تجاهل",
        ],
        optionsEn: [
          "Dangerous partial blindness; capacity/scope/rule tuning now",
          "Always normal",
          "Faster is better",
          "Ignore",
        ],
        answer: 0,
        explanationAr: "خمس الحركة بلا رؤية كشف.",
        explanationEn: "A fifth of traffic without detection visibility.",
      },
      {
        questionAr: "EVE يفيد SIEM لأنه؟",
        questionEn: "EVE helps SIEM because?",
        optionsAr: [
          "ملون",
          "JSON موحد بزمن وأطراف ونوع حدث جاهز ربط",
          "صغير دائمًا",
          "مشفر تلقائيًا",
        ],
        optionsEn: [
          "Colorful",
          "Unified JSON with time/endpoints/event type ready to correlate",
          "Always small",
          "Auto-encrypted",
        ],
        answer: 1,
        explanationAr: "التوحيد وقود الربط الآلي.",
        explanationEn: "Unification fuels automated correlation.",
      },
      {
        questionAr: "تفعيل كل قواعد العالم يومًا أول؟",
        questionEn: "Enable all world rules day one?",
        optionsAr: [
          "نعم أأمن",
          "نعم أسرع",
          "لا؛ فئات وضبط ومراجعة تنبيهات تدريجيًا",
          "بلا سجلات",
        ],
        optionsEn: [
          "Yes safest",
          "Yes fastest",
          "No; categories, tuning, alert review gradually",
          "Without logs",
        ],
        answer: 2,
        explanationAr: "الضجيج والإسقاط يعمّيان.",
        explanationEn: "Noise and drops blind.",
      },
      {
        questionAr: "jq select alert يفعل؟",
        questionEn: "jq select alert does?",
        optionsAr: [
          "يحذف سجلًا",
          "يشفر JSON",
          "يوقف حساسًا",
          "يختار أحداث تنبيه فقط من EVE للفرز",
        ],
        optionsEn: [
          "Deletes log",
          "Encrypts JSON",
          "Stops sensor",
          "Selects only alert events from EVE for triage",
        ],
        answer: 3,
        explanationAr: "فلترة دقيقة لسؤال فرز.",
        explanationEn: "Precise filtering for a triage question.",
      },
    ],
  },
];
