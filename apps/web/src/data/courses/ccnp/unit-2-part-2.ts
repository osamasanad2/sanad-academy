import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "ccnp-bgp-policy-attributes",
    titleAr:
      "سياسات BGP وسماته (BGP Attributes): وزن وتفضيل محلي وMED وإلحاق مسار",
    titleEn:
      "BGP policy and attributes: weight, local preference, MED, and AS-path prepending",
    summaryAr:
      "اختيار مسار BGP قرار سياسي بترتيب سمات صارم: ندرس الوزن (Weight) والتفضيل المحلي (Local Preference) والمنشأ وطول AS Path وMED وeBGP قبل iBGP وأقرب خروج (Hot Potato)، وخرائط مسارات (Route Maps) وقوائم بادئات، وهندسة حركة واردة وصادرة بمزودين، مع مختبر Packet Tracer يفرض تفضيل مزود ويراقب انعكاسه.",
    summaryEn:
      "BGP path selection is a policy decision with a strict attribute order: weight, local preference, origin, AS-path length, MED, eBGP over iBGP, and closest exit (hot potato), plus route maps and prefix lists, and inbound/outbound traffic engineering with two providers, with a Packet Tracer lab forcing provider preference and watching it take effect.",
    duration: "100 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4271",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
    ],
    objectivesAr: [
      "ترتيب سمات اختيار مسار BGP من الوزن إلى أقرب خروج.",
      "هندسة حركة صادرة بتفضيل محلي ووزن بوعي بنطاق كل منهما.",
      "هندسة حركة واردة بإلحاق AS Path وMED وحدود تأثيرهما.",
      "بناء خرائط مسارات وقوائم بادئات آمنة قابلة للتدقيق.",
      "فرض تفضيل مزود في Packet Tracer وإثباته بالجداول والمسار الحي.",
    ],
    objectivesEn: [
      "Order BGP path-selection attributes from weight to closest exit.",
      "Engineer outbound traffic with local preference and weight, aware of each scope.",
      "Engineer inbound traffic with AS-path prepending and MED and their influence limits.",
      "Build auditable route maps and prefix lists safely.",
      "Force provider preference in Packet Tracer and prove it in tables and live path.",
    ],
    explanationAr: [
      "حين تصل مسارات كثيرة لوجهة واحدة يختار BGP بترتيب سمات لا يقبل الاجتهاد: الوزن (Weight) المحلي بالموجّه أولًا، ثم التفضيل المحلي (Local Preference) داخل النظام كله، ثم المنشأ المحلي، ثم أقصر AS Path، ثم المنشأ، ثم أقل MED، ثم eBGP قبل iBGP، ثم أقل مقياس IGP نحو الخطوة التالية (أقرب خروج Hot Potato)، ثم الأقدم والأقل معرّفًا. فهم الترتيب يمنع ضبط سمة متأخرة وتوقعها تهزم مبكرة.",
      "هندسة الصادر بيدك كاملة: تفضيل محلي أعلى لمسارات المزود الأساسي يعمم القرار على نظامك كله عبر iBGP، بينما الوزن قرار موجّه واحد لا يغادر. هندسة الوارد بيد غيرك جزئيًا: إلحاق AS Path (Prepending) يطيل مسارك عبر مزود احتياطي فيفضّل العالم الأساسي غالبًا، وMED يقترح على جار واحد أقرب مدخل. لا ضمان مطلقًا في الوارد لأن سياسات الآخرين تسبق اقتراحاتك.",
      "خرائط المسارات (Route Maps) وقوائم البادئات (Prefix Lists) أدوات السياسة: مطابقة دقيقة ثم فعل مضبوط، بترتيب وتسلسل ووصف وتدقيق. سياسة بلا قائمة اختبار قبل وبعد مقامرة على حركة إنتاج.",
    ],
    explanationEn: [
      "When many paths reach one destination, BGP chooses by an attribute order admitting no improvisation: local weight first, then local preference across the whole system, then locally originated, shortest AS path, origin, lowest MED, eBGP over iBGP, lowest IGP metric to next hop (closest exit, hot potato), then oldest and lowest ID. Understanding the order prevents tuning a late attribute expecting it to beat an early one.",
      "Outbound engineering is fully in your hands: higher local preference for the primary provider's routes generalizes the decision system-wide via iBGP, while weight is one router's decision that never leaves. Inbound engineering is partly others' hands: AS-path prepending lengthens your path via the backup provider so the world usually prefers primary; MED suggests closest entry to one neighbor. No absolute inbound guarantee exists because others' policies precede your suggestions.",
      "Route maps and prefix lists are the policy tools: precise match then controlled action, ordered, sequenced, described, audited. Policy without a before/after test list is gambling with production traffic.",
    ],
    sections: [
      {
        title: {
          ar: "صادر بيدك ووارد باقتراح (Outbound Yours, Inbound Suggested)",
          en: "Outbound yours, inbound suggested",
        },
        paragraphs: {
          ar: [
            "للصادر: تفضيل محلي 200 لمسارات أساسي و100 لاحتياطي، فيخرج كل نظامك من الأساسي ما دام حيًا. للوارد: إلحاق مسار ثلاثي على إعلان الاحتياطي وMED أعلى، فيدخل العالم من الأساسي غالبًا. وثّق أن الوارد تفضيل لا ضمان، وراقب حركة حقيقية لا جداول فقط.",
            "مجتمعات BGP (Communities) وسوم تنقل نية سياسة بين الأنظمة باتفاق مزود: اطلب من مزودك قائمة مجتمعاته المعتمدة بدل اختراع قيم لا يفهمها.",
          ],
          en: [
            "For outbound: local preference 200 for primary routes, 100 for backup, so your whole system exits via primary while alive. For inbound: triple AS-path prepend on the backup advertisement and higher MED, so the world usually enters via primary. Document that inbound is preference, not guarantee, and monitor real traffic, not only tables.",
            "BGP communities are tags carrying policy intent between systems by provider agreement: ask your provider for its supported community list instead of inventing values it does not understand.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "route-map ISP-A-IN permit 10\n set local-preference 200\nroute-map ISP-B-IN permit 10\n set local-preference 100\nroute-map ISP-B-OUT permit 10\n match ip address prefix-list OUR-PREFIXES\n set as-path prepend 65001 65001 65001\n! Verify\nshow ip bgp 198.51.100.0\nshow ip route bgp",
          explanation: {
            ar: "تفضيل محلي للصادر وإلحاق مسار للوارد وترشيح بادئاتنا فقط.",
            en: "Local preference outbound, AS-path prepend inbound, our prefixes only filtered.",
          },
          expectedOutput:
            "BGP routing table entry for 198.51.100.0/24\n  Paths: (2 available, best #1)\n  64500, (received from ISP-A) LocalPref 200, valid, external, best",
        },
        table: {
          title: {
            ar: "ترتيب الاختيار (Selection Order)",
            en: "Selection order",
          },
          headers: {
            ar: ["الترتيب (Order)", "السمة (Attribute)", "النطاق (Scope)"],
            en: ["Order", "Attribute", "Scope"],
          },
          rows: [
            {
              cellsAr: ["1", "الوزن Weight الأعلى", "موجّه واحد"],
              cellsEn: ["1", "Highest weight", "One router"],
            },
            {
              cellsAr: ["2", "التفضيل المحلي الأعلى", "النظام كله"],
              cellsEn: ["2", "Highest local preference", "Whole system"],
            },
            {
              cellsAr: ["3", "أقصر AS Path", "بين الأنظمة"],
              cellsEn: ["3", "Shortest AS path", "Between systems"],
            },
            {
              cellsAr: ["4", "أقل MED", "جار واحد غالبًا"],
              cellsEn: ["4", "Lowest MED", "Usually one neighbor"],
            },
            {
              cellsAr: ["5", "أقرب خروج IGP", "داخل النظام"],
              cellsEn: ["5", "Closest IGP exit", "Inside system"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: فرض تفضيل مزود (Packet Tracer Lab)",
          en: "Packet Tracer lab: forcing provider preference",
        },
        paragraphs: {
          ar: [
            "ابنِ مؤسسة بمزودين ومسارات متنافسة لوجهة خارجية. طبّق تفضيلًا محليًا لمزود أساسي وراقب خروج الحركة منه، ثم اعكس التفضيل وراقب انتقال الخروج، ثم طبّق إلحاق مسار على إعلانك للاحتياطي ووثّق أثره في جداول المزودين.",
            "اختبر سقوط الأساسي وعودته: انتقال منظم للاحتياطي ورجوع للأساسي دون تذبذب (Flapping) متكرر، وسجل زمن كل انتقال.",
          ],
          en: [
            "Build an enterprise with two providers and competing paths to an external destination. Apply local preference for a primary provider and watch traffic exit there, reverse it and watch exit move, then apply AS-path prepending on your backup advertisement and document its effect in provider tables.",
            "Test primary failure and return: orderly move to backup and back to primary without repeated flapping, recording each transition time.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سمة متأخرة لا تهزم مبكرة (Late Attribute)",
            en: "A late attribute never beats an early one",
          },
          body: {
            ar: "ضبط MED بعناية بينما التفضيل المحلي حسم القرار قبله جهد ضائع وتشخيص مضلل؛ اعرف موضع سمتك في الترتيب.",
            en: "Carefully tuning MED while local preference already decided is wasted effort and misleading diagnosis; know your attribute's place in the order.",
          },
        },
      },
      {
        title: {
          ar: "سيناريو سهل أولًا: قائمة بادئات وRPKI — لا تقبل كل ما يُعلن (Prefix Lists & RPKI Route Origin Validation)",
          en: "Easy scenario first: prefix lists and RPKI — do not accept everything advertised",
        },
        paragraphs: {
          ar: [
            "مثال صغير: مزوّدك يعلن لك مسارًا افتراضيًا وبادئاته، لكنه فجأة أعلن بادئتك أنت (203.0.113.0/24) كأنه يملكها — هذا اختطاف مسار (Route Hijack) بصورته البسيطة. طبقتا دفاع: قائمة بادئات (Prefix List) تقول «أقبل فقط هذه الشبكات بهذه الأطوال»، وتحقق RPKI (Resource Public Key Infrastructure) الذي يتحقق أن المعلن مخوّل أصلًا بإعلان البادئة عبر ROA (Route Origin Authorization).",
            "شرح سطرًا سطرًا: (1) ip prefix-list FROM-ISP seq 5 permit 0.0.0.0/0 le 24 يسمح بالافتراضي وبادئات حتى /24. (2) seq 10 deny 203.0.113.0/24 يرفض بادئتنا عائدة من الخارج. (3) neighbor ... prefix-list ... in يطبّق القائمة على الوارد. (4) bgp rpki server يصل الموجّه بخادم تحقق RPKI. (5) bgp bestpath prefix-validate allow-invalid يفضّل المسار الصالح (Valid) ويؤخّر غير الصالح (Invalid) بدل قبوله مساويًا. في مختبرك أعلن بادئة بلا ROA وراقب حالتها تتغير.",
            "ثم توسّع: انشر ROA لبادئاتك أنت أولًا، وراقب تقارير RPKI، واجعل سياسة القبول موثقة ومراجعة مع كل تغيير مزوّد. القاعدة الذهبية: الترشيح (Filtering) عند الحافة أرخص من معالجة اختطاف بعد انتشاره.",
          ],
          en: [
            "Small example: your provider advertises a default route and its prefixes, then suddenly advertises your own prefix (203.0.113.0/24) as if it owned it — a route hijack in its simplest form. Two defenses: a prefix list saying 'I accept only these networks at these lengths', and RPKI validation checking the advertiser is actually authorized for the prefix via a ROA.",
            "Line by line: (1) ip prefix-list FROM-ISP seq 5 permit 0.0.0.0/0 le 24 allows default and prefixes up to /24. (2) seq 10 deny 203.0.113.0/24 rejects our own prefix coming back from outside. (3) neighbor ... prefix-list ... in applies it inbound. (4) bgp rpki server connects the router to an RPKI validator. (5) bgp bestpath prefix-validate allow-invalid prefers Valid paths and deprioritizes Invalid ones instead of treating them as equal. In your lab, advertise a prefix with no ROA and watch its state change.",
            "Then expand: publish ROAs for your own prefixes first, monitor RPKI reports, and keep the acceptance policy documented and reviewed at every provider change. Golden rule: filtering at the edge is cheaper than cleaning a propagated hijack.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ip prefix-list FROM-ISP seq 5 permit 0.0.0.0/0 le 24\nip prefix-list FROM-ISP seq 10 deny 203.0.113.0/24\nrouter bgp 65001\n neighbor 198.51.100.1 prefix-list FROM-ISP in\n bgp rpki server tcp 10.0.0.53 port 3323 refresh 60\n bgp bestpath prefix-validate allow-invalid\n! Verify\nshow ip prefix-list FROM-ISP\nshow ip bgp rpki table",
          explanation: {
            ar: "القائمة تحدد ما تقبله، وRPKI يتحقق ممن أعلنه؛ Valid تعني أن الإعلان مطابق لترخيص ROA.",
            en: "The list defines what you accept; RPKI verifies who advertised it. Valid means the announcement matches a ROA.",
          },
          expectedOutput:
            "ip prefix-list FROM-ISP: 2 entries\n   seq 5 permit 0.0.0.0/0 le 24\n   seq 10 deny 203.0.113.0/24\n\nRPKI Validation Table\nNetwork            Origin-AS  RPKI-State\n203.0.113.0/24     65001      Valid",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سطح الهجوم والدفاع — مختبر مصرح فقط (Attack Surface & Defense — Authorized Lab Only)",
            en: "Attack surface & defense — authorized lab only",
          },
          body: {
            ar: "سطح الهجوم: اختطاف أو تسرّب مسارات BGP يعيد توجيه حركة مؤسسة كاملة. الدفاع: ترشيح بادئات عند الحافة، ROA لبادئاتك، تحقق RPKI، ومراقبة إعلانات بادئاتك من الخارج. كل التجارب داخل مختبر مصرح فقط.",
            en: "Attack surface: BGP hijacks or route leaks reroute an entire organization's traffic. Defense: edge prefix filtering, ROAs for your prefixes, RPKI validation, and external monitoring of your announcements. All experiments in an authorized lab only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "وزن يظن عامًا (Weight Is Local)", en: "Weight is local" },
        body: {
          ar: "الوزن لا يغادر الموجّه المضبوط عليه؛ تعميم قرار صادر يكون بالتفضيل المحلي عبر iBGP.",
          en: "Weight never leaves the router it is set on; generalizing an outbound decision uses local preference via iBGP.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وارد مضمون بوهم (Inbound Illusion)",
          en: "Inbound guarantee illusion",
        },
        body: {
          ar: "إلحاق المسار اقتراح للعالم لا أمر؛ سياسات مزودين آخرين قد تفضل احتياطيّك رغم إلحاقك.",
          en: "Prepending is a suggestion to the world, not a command; other providers' policies may prefer your backup despite it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خريطة مسارات بلا ترشيح بادئات (Unfiltered Route Map)",
          en: "Unfiltered route map",
        },
        body: {
          ar: "خريطة تطبق سياسة على كل شيء قد تعلن مسارات غيرك؛ طابق بادئاتك أولًا دائمًا.",
          en: "A route map applying policy to everything may advertise others' routes; always match your prefixes first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هندسة مزودين كاملة (Traffic Engineering)",
          en: "Exercise 1: full dual-provider engineering",
        },
        prompt: {
          ar: "صمّم سياسة مؤسسة: صادر أساسي A، وارد أساسي A غالبًا، سقوط A انتقال كامل لـB وعودة منظمة. اكتب خرائط وقوائم واختبارات إثبات.",
          en: "Design enterprise policy: outbound primary A, inbound mostly A, A failure full move to B and orderly return. Write route maps, lists, and proof tests.",
        },
        requirements: {
          ar: [
            "تفضيل محلي وإلحاق وMED مبررة بالترتيب",
            "ترشيح بادئات في كل خريطة",
            "اختبارات سقوط وعودة بزمن متوقع",
          ],
          en: [
            "Local preference, prepend, MED justified by order",
            "Prefix filtering in every map",
            "Failure/return tests with expected timing",
          ],
        },
        hint: {
          ar: "الصادر حاسم بتفضيل محلي، والوارد مقترح بإلحاق.",
          en: "Outbound decisive by local preference; inbound suggested by prepend.",
        },
        solution: {
          language: "ios",
          code: "route-map A-IN permit 10\n set local-preference 200\nroute-map B-IN permit 10\n set local-preference 100\nroute-map B-OUT permit 10\n match ip address prefix-list OURS\n set as-path prepend 65001 65001 65001",
          explanation: {
            ar: "سياسة كاملة بيد حاسمة في الصادر واقتراح قوي في الوارد.",
            en: "Complete policy: decisive hand outbound, strong suggestion inbound.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص خروج من احتياطي (Wrong Exit)",
          en: "Exercise 2: diagnose wrong exit",
        },
        prompt: {
          ar: "حركة صادرة تخرج من مزود احتياطي رغم إلحاق مسار مضبوط. شخّص بترتيب السمات واكتب الفحص والإصلاح.",
          en: "Outbound traffic exits via backup provider despite correct prepending. Diagnose by attribute order and write checks and fix.",
        },
        requirements: {
          ar: [
            "تمييز صادر من وارد في المشكلة",
            "فحص تفضيل محلي ووزن قبل MED",
            "إصلاح وإثبات بمسار حي",
          ],
          en: [
            "Distinguish outbound from inbound in the problem",
            "Check local preference and weight before MED",
            "Fix proven by live path",
          ],
        },
        hint: {
          ar: "الإلحاق يؤثر في وارد غيرك لا في صادر قرارك.",
          en: "Prepending affects others' inbound, not your outbound decision.",
        },
        solution: {
          language: "ios",
          code: "show ip bgp <destination>\n! Compare Weight/LocalPref of both paths first\nroute-map A-IN permit 10\n set local-preference 200\nclear ip bgp * soft in",
          explanation: {
            ar: "تشخيص بترتيب السمات يمنع إصلاح السمة الخطأ.",
            en: "Diagnosis by attribute order prevents fixing the wrong attribute.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترتيب سمات BGP صارم: وزن، تفضيل محلي، AS Path، MED، أقرب خروج.",
      "الصادر بيدك بالتفضيل المحلي، والوارد اقتراح بإلحاق وMED.",
      "الوزن محلي موجّه والتفضيل المحلي قرار نظام كامل.",
      "خرائط مسارات مترشحة بالبادئات وموثقة ومختبرة قبل وبعد.",
    ],
    takeawaysEn: [
      "BGP attribute order is strict: weight, local preference, AS path, MED, closest exit.",
      "Outbound is yours via local preference; inbound is suggested via prepend and MED.",
      "Weight is router-local; local preference is a whole-system decision.",
      "Route maps prefix-filtered, documented, and tested before and after.",
    ],
    glossary: [
      {
        term: "التفضيل المحلي (Local Preference)",
        definition: {
          ar: "سمة تعمم قرار الخروج داخل النظام المستقل.",
          en: "Attribute generalizing exit decision inside the autonomous system.",
        },
      },
      {
        term: "إلحاق المسار (AS-Path Prepending)",
        definition: {
          ar: "تكرار رقم نظامك لإطالة مسار احتياطي وارد.",
          en: "Repeating your AS number to lengthen a backup inbound path.",
        },
      },
      {
        term: "أقرب خروج (Hot Potato)",
        definition: {
          ar: "تسليم الحركة لأقرب مخرج IGP داخل نظامك.",
          en: "Handing traffic to the closest IGP exit inside your system.",
        },
      },
      {
        term: "المجتمع (Community)",
        definition: {
          ar: "وسم BGP ينقل نية سياسة باتفاق مزود.",
          en: "BGP tag carrying policy intent by provider agreement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! BGP policy: local-pref outbound, prepend/MED inbound suggestion\n! attribute order decides; verify best path + live traceroute",
    quiz: [
      {
        questionAr: "سمة تعمم قرار خروج صادر على النظام المستقل كله؟",
        questionEn:
          "Attribute generalizing an outbound exit decision system-wide?",
        optionsAr: ["التفضيل المحلي", "MED", "المنشأ", "الوزن"],
        optionsEn: ["Local preference", "MED", "Origin", "Weight"],
        answer: 0,
        explanationAr: "التفضيل المحلي يسافر عبر iBGP داخل النظام.",
        explanationEn: "Local preference travels via iBGP inside the system.",
      },
      {
        questionAr: "إلحاق AS Path على إعلان احتياطي هدفه:",
        questionEn: "AS-path prepending on a backup advertisement aims to:",
        optionsAr: [
          "حسم صادرنا",
          "جعل العالم يفضل أساسيّنا واردًا غالبًا",
          "تشفير الإعلان",
          "إلغاء iBGP",
        ],
        optionsEn: [
          "Decide our outbound",
          "Make the world usually prefer our primary inbound",
          "Encrypt the advertisement",
          "Cancel iBGP",
        ],
        answer: 1,
        explanationAr: "مسار أطول ظاهريًا يخسر عند الآخرين غالبًا.",
        explanationEn: "A apparently longer path usually loses at others.",
      },
      {
        questionAr:
          "ضبط MED لم يغير المسار لأن التفضيل المحلي حسم قبله. الدرس؟",
        questionEn:
          "Tuning MED changed nothing because local preference decided earlier. Lesson?",
        optionsAr: [
          "الوزن صفر",
          "MED معطلة",
          "ترتيب السمات صارم والمتأخرة لا تهزم المبكرة",
          "يلزم إعادة تشغيل",
        ],
        optionsEn: [
          "Weight is zero",
          "MED is broken",
          "Attribute order is strict; late never beats early",
          "Reboot required",
        ],
        answer: 2,
        explanationAr: "اعرف موضع سمتك قبل ضبطها.",
        explanationEn: "Know your attribute's position before tuning it.",
      },
      {
        questionAr: "الوزن Weight نطاق تأثيره:",
        questionEn: "Weight's scope of influence:",
        optionsAr: [
          "النظام كله",
          "المزود الجار",
          "الإنترنت كله",
          "الموجّه المضبوط عليه فقط",
        ],
        optionsEn: [
          "Whole system",
          "Neighbor provider",
          "Whole internet",
          "Only the router it is set on",
        ],
        answer: 3,
        explanationAr: "وزن قرار محلي لا يُعلن لأحد.",
        explanationEn: "Weight is a local decision advertised to no one.",
      },
    ],
  },
  {
    slug: "ccnp-redistribution-filtering",
    titleAr:
      "إعادة التوزيع والترشيح (Redistribution and Filtering): حدود بروتوكولات بلا حلقات ولا تسرب",
    titleEn:
      "Redistribution and filtering: protocol boundaries without loops or leaks",
    summaryAr:
      "حين تلتقي شبكات ببروتوكولات مختلفة أو شركات اندمجت، تعيد إعادة التوزيع حقن مسارات بروتوكول في آخر. ندرس مقياس البذرة (Seed Metric) والمسافة الإدارية وخطر التغذية الراجعة (Feedback) والحلقات عند حدود مزدوجة، وأدوات الترشيح: قوائم توزيع وبادئات وخرائط ووسوم (Tagging)، مع مختبر Packet Tracer يربط OSPF بـEIGRP بنقطتين ويمنع الحلقة بالوسوم.",
    summaryEn:
      "When networks with different protocols meet, or companies merge, redistribution injects one protocol's routes into another. We study seed metric, administrative distance, feedback and loop danger at dual boundaries, and filtering tools—distribute lists, prefix lists, route maps, tagging—with a Packet Tracer lab joining OSPF and EIGRP at two points and preventing loops with tags.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2328",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
    ],
    objectivesAr: [
      "شرح إعادة التوزيع ومقياس بذرة ومسافة إدارية للمسارات المحقونة.",
      "تشخيص تغذية راجعة وحلقة عند حدي إعادة توزيع متوازيين.",
      "استخدام وسوم وترشيح لمنع عودة مسار إلى بروتوكوله الأصلي.",
      "اختيار أداة ترشيح مناسبة: قائمة بادئات أو خريطة أو قائمة توزيع.",
      "ربط OSPF وEIGRP بنقطتين في Packet Tracer بلا حلقات موثقة.",
    ],
    objectivesEn: [
      "Explain redistribution, seed metric, and administrative distance of injected routes.",
      "Diagnose feedback and loops at two parallel redistribution boundaries.",
      "Use tagging and filtering to prevent a route returning to its origin protocol.",
      "Choose the right filtering tool: prefix list, route map, or distribute list.",
      "Join OSPF and EIGRP at two points in Packet Tracer with documented loop freedom.",
    ],
    explanationAr: [
      "إعادة التوزيع (Redistribution) ترجمة مسارات من بروتوكول إلى آخر عند موجّه حدود: مسارات OSPF تُحقن في EIGRP بمقياس بذرة (Seed Metric) يضعه المهندس لأن مقاييس البروتوكولات لا تترجم تلقائيًا، وتصبح خارجية بمسافة إدارية أعلى. بلا بذرة مدروسة قد يفضل الجميع طريقًا بطيئًا يبدو رخيصًا، أو لا تُحقن مسارات أصلًا لغياب مقياس.",
      "الخطر القاتل عند حدين متوازيين: مسار EIGRP يُحقن في OSPF عند حدود أول، يسافر، ثم يُعاد حقنه في EIGRP عند حدود ثانٍ كأنه جديد، فيفضل أصحابه الطريق الملتوي عبر OSPF على الأصلي المباشر — تغذية راجعة (Feedback) تصنع حلقات ومسارات دون المثلى صامتة. المسافات الإدارية المختلفة بين الداخلي والخارجي تزيد الطين: خارجي EIGRP ‏170 يخسر أمام OSPF ‏110 فيعود عبره.",
      "الدفاع منهجي: وسم (Tag) كل مسار معاد توزيعه بقيمة مصدره، ورفض أي مسار موسوم بمصدرك عند إعادة الحقن، وترشيح بادئات دقيق، ونقطة إعادة توزيع واحدة حيث أمكن، ومسافات إدارية معدلة بوعي وموثقة. حدود البروتوكولات مناطق جراحة: خطة واختبار وتراجع.",
    ],
    explanationEn: [
      "Redistribution translates routes from one protocol into another at a boundary router: OSPF routes inject into EIGRP with an engineer-set seed metric because protocol metrics do not translate automatically, becoming external with higher administrative distance. Without a considered seed, everyone may prefer a slow path that looks cheap, or routes may not inject at all for lack of metric.",
      "The lethal danger at two parallel boundaries: an EIGRP route injects into OSPF at boundary one, travels, then reinjects into EIGRP at boundary two as if new, so its owners prefer the twisted OSPF path over the direct original—feedback creating loops and silently suboptimal paths. Differing internal/external administrative distances worsen it: external EIGRP 170 loses to OSPF 110 and returns through it.",
      "Defense is methodical: tag every redistributed route with its source value, reject any route tagged with your source at reinjection, precise prefix filtering, a single redistribution point where possible, and consciously adjusted documented administrative distances. Protocol boundaries are surgery zones: plan, test, rollback.",
    ],
    sections: [
      {
        title: {
          ar: "وسوم تمنع العودة (Tagging Against Feedback)",
          en: "Tagging against feedback",
        },
        paragraphs: {
          ar: [
            "عند حقن OSPF في EIGRP ضع وسمًا 110، وعند حقن EIGRP في OSPF ارفض كل موسوم 110، والعكس بوسم 90. هكذا يعرف كل بروتوكول أبناءه العائدين فيرفضهم، وتبقى المسارات الأصلية صاحبة الطريق المباشر. خرائط مسارات تحمل الوسم والترشيح والمقياس في مكان واحد مدقق.",
            "راجع جداول الطرفين بعد كل حقن: مسار يظهر خارجيًا في بروتوكوله الأصلي علامة تغذية راجعة فورية تستحق إيقافًا وتصحيحًا قبل انتشارها.",
          ],
          en: [
            "When injecting OSPF into EIGRP set tag 110; when injecting EIGRP into OSPF reject everything tagged 110, and vice versa with tag 90. Each protocol recognizes its returning children and refuses them, leaving original routes owning the direct path. Route maps carry tag, filtering, and metric in one audited place.",
            "Review both sides' tables after every injection: a route appearing external in its origin protocol is an immediate feedback sign deserving stop and correction before it spreads.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "route-map OSPF-TO-EIGRP deny 10\n match tag 90\nroute-map OSPF-TO-EIGRP permit 20\n set tag 110\n set metric 100000 100 255 1 1500\nrouter eigrp 100\n redistribute ospf 1 route-map OSPF-TO-EIGRP\n! Verify\nshow ip route eigrp\nshow ip route ospf",
          explanation: {
            ar: "رفض العائد بوسمه وحقن الباقي بوسم ومقياس بذرة موثق.",
            en: "Reject returnees by tag; inject the rest tagged with documented seed metric.",
          },
          expectedOutput:
            "D EX 10.11.0.0/16 [170/28160] via 10.10.255.2, GigabitEthernet0/1",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: حدان بلا حلقة (Packet Tracer Lab)",
          en: "Packet Tracer lab: two boundaries, no loop",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة OSPF وشبكة EIGRP يصل بينهما موجّها حدود متوازيان. فعّل إعادة توزيع متبادلة بلا وسوم أولًا وراقب مسارًا يعود خارجيًا إلى أصله ويفضل الملتوي، ثم طبّق الوسوم والترشيح وراقب عودة المسارات المباشرة واختفاء العائدين.",
            "وثّق جداول قبل وبعد وفسّر كل تغيير بمسافة إدارية ووسم، ثم عطّل حدودًا واحدًا وتأكد من بقاء الوصول عبر الآخر بلا حلقة.",
          ],
          en: [
            "Build an OSPF network and an EIGRP network joined by two parallel boundary routers. Enable mutual redistribution without tags first and watch a route return external to its origin preferring the twist, then apply tags and filtering and watch direct routes return and returnees vanish.",
            "Document tables before and after, explaining each change by administrative distance and tag, then disable one boundary and confirm reachability via the other without loops.",
          ],
        },
        table: {
          title: {
            ar: "أدوات الترشيح (Filtering Tools)",
            en: "Filtering tools",
          },
          headers: {
            ar: ["الأداة (Tool)", "القوة (Strength)", "الاستخدام (Use)"],
            en: ["Tool", "Strength", "Use"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة بادئات Prefix List",
                "مطابقة بادئة وطولها",
                "سماح/منع شبكات محددة",
              ],
              cellsEn: [
                "Prefix list",
                "Prefix and length matching",
                "Allow/deny specific networks",
              ],
            },
            {
              cellsAr: [
                "خريطة مسارات Route Map",
                "مطابقة وفعل ووسم ومقياس",
                "إعادة توزيع وسياسات BGP",
              ],
              cellsEn: [
                "Route map",
                "Match, action, tag, metric",
                "Redistribution and BGP policy",
              ],
            },
            {
              cellsAr: [
                "قائمة توزيع Distribute List",
                "ترشيح وارد/صادر بسيط",
                "حماية جدول موجّه واحد",
              ],
              cellsEn: [
                "Distribute list",
                "Simple in/out filtering",
                "Protecting one router's table",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حدان بلا وسوم (Untagged Dual Boundaries)",
          en: "Untagged dual boundaries",
        },
        body: {
          ar: "إعادة توزيع متبادلة عند نقطتين بلا وسوم وصفة تغذية راجعة وحلقات صامتة شبه مؤكدة.",
          en: "Mutual redistribution at two points without tags is a near-certain recipe for feedback and silent loops.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بذرة مقياس عشوائية (Random Seed)",
          en: "Random seed metric",
        },
        body: {
          ar: "بذرة رخيصة لمسارات بطيئة تجذب حركة الشركة كلها إلى رابط فرع ضعيف.",
          en: "A cheap seed for slow routes attracts all company traffic onto a weak branch link.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حقن افتراضي غير مقصود (Accidental Default Injection)",
          en: "Accidental default injection",
        },
        body: {
          ar: "إعادة توزيع شاملة قد تحقن افتراضيًا في بروتوكول آخر فيعيد توجيه مجهول شبكة كاملة.",
          en: "Broad redistribution may inject a default into another protocol, redirecting a whole network's unknown traffic.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دمج شركتين (Company Merger)",
          en: "Exercise 1: merging two companies",
        },
        prompt: {
          ar: "شركة OSPF اشترت شركة EIGRP وحدان متوازيان للاستمرار. صمّم إعادة توزيع بوسوم وترشيح وبذور ومسافات وخطة تراجع.",
          en: "An OSPF company acquired an EIGRP company with two parallel boundaries for continuity. Design redistribution with tags, filtering, seeds, distances, and rollback plan.",
        },
        requirements: {
          ar: [
            "وسوم مصدر ورفض عائدين في الاتجاهين",
            "بذور مقياس مبررة بسرعات روابط",
            "اختبارات حلقة وسقوط حدود وتراجع",
          ],
          en: [
            "Source tags and returnee rejection both directions",
            "Seed metrics justified by link speeds",
            "Loop, boundary-failure, and rollback tests",
          ],
        },
        hint: {
          ar: "وسم كل اتجاه برقم مسافته الإدارية ذاكرة سهلة.",
          en: "Tag each direction with its administrative distance number: easy memory.",
        },
        solution: {
          language: "text",
          code: "OSPF->EIGRP tag 110, deny tag 90; EIGRP->OSPF tag 90, deny tag 110\nSeed metrics reflect real boundary link speeds\nRollback: remove redistribute lines, verify original tables restored",
          explanation: {
            ar: "وسوم متبادلة تجعل الحدين آمنين معًا.",
            en: "Mutual tags make both boundaries safe together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص مسار ملتوي (Twisted Path)",
          en: "Exercise 2: diagnose a twisted path",
        },
        prompt: {
          ar: "فرع يصل شبكته المحلية عبر بروتوكول آخر وحدود بعيدة بدل المباشر. شخّص بجداول ووسوم ومسافات واكتب الإصلاح.",
          en: "A branch reaches its local network via another protocol and distant boundary instead of direct. Diagnose by tables, tags, and distances; write the fix.",
        },
        requirements: {
          ar: [
            "إثبات التغذية الراجعة من الجدول",
            "تحديد حد الحقن العائد",
            "وسوم وترشيح وتحقق بعودة المباشر",
          ],
          en: [
            "Prove feedback from the table",
            "Identify the returning injection boundary",
            "Tags/filtering verified by direct path return",
          ],
        },
        hint: {
          ar: "مسار خارجي في بروتوكوله الأصلي بصمة تغذية راجعة.",
          en: "An external route in its origin protocol is feedback's fingerprint.",
        },
        solution: {
          language: "ios",
          code: "show ip route <branch-prefix>\nshow ip eigrp topology <branch-prefix>\n! Apply tag deny at both boundaries, clear soft, verify direct internal route wins",
          explanation: {
            ar: "الوسم يقطع عودة المسار إلى أصله متنكرًا.",
            en: "Tagging cuts the route's disguised return to its origin.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إعادة التوزيع ترجمة بمقياس بذرة ومسافة خارجية ومسؤولية حدود.",
      "حدان متوازيان بلا وسوم تغذية راجعة شبه مؤكدة.",
      "وسم المصدر ورفض العائدين دفاع منهجي مجرب.",
      "خريطة مسارات واحدة تحمل ترشيحًا ووسمًا ومقياسًا مدققًا.",
    ],
    takeawaysEn: [
      "Redistribution is translation with seed metric, external distance, and boundary responsibility.",
      "Two parallel boundaries without tags mean near-certain feedback.",
      "Source tagging and returnee rejection are the proven methodical defense.",
      "One route map carries filtering, tag, and metric, audited together.",
    ],
    glossary: [
      {
        term: "مقياس البذرة (Seed Metric)",
        definition: {
          ar: "مقياس يضعه المهندس لمسار محقون في بروتوكول آخر.",
          en: "Engineer-set metric for a route injected into another protocol.",
        },
      },
      {
        term: "التغذية الراجعة (Feedback)",
        definition: {
          ar: "عودة مسار إلى بروتوكوله الأصلي متنكرًا خارجيًا.",
          en: "A route returning to its origin protocol disguised as external.",
        },
      },
      {
        term: "الوسم (Tagging)",
        definition: {
          ar: "علامة مصدر على مسار معاد توزيعه لرفض عودته.",
          en: "Source mark on a redistributed route to reject its return.",
        },
      },
      {
        term: "قائمة البادئات (Prefix List)",
        definition: {
          ar: "مطابقة شبكات بطول بادئة لسماح أو منع دقيق.",
          en: "Matching networks by prefix length for precise allow/deny.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Redistribution: seed metric + tag source + deny returnees\n! verify no external route appears in its origin protocol",
    quiz: [
      {
        questionAr: "مسار EIGRP يظهر خارجيًا داخل EIGRP عبر OSPF. التشخيص؟",
        questionEn:
          "An EIGRP route appears external inside EIGRP via OSPF. Diagnosis?",
        optionsAr: [
          "تغذية راجعة من حد إعادة توزيع ثانٍ",
          "تشفير",
          "ECMP",
          "تقارب طبيعي",
        ],
        optionsEn: [
          "Feedback from a second redistribution boundary",
          "Encryption",
          "ECMP",
          "Normal convergence",
        ],
        answer: 0,
        explanationAr: "عاد المسار إلى أصله متنكرًا ففضل الملتوي.",
        explanationEn:
          "The route returned disguised to its origin, preferring the twist.",
      },
      {
        questionAr: "دفاع الوسوم يعمل بـ:",
        questionEn: "Tag defense works by:",
        optionsAr: [
          "تشفير المسارات",
          "وسم المصدر ورفض العائدين به عند الحقن المقابل",
          "زيادة المقياس دائمًا",
          "إلغاء حد",
        ],
        optionsEn: [
          "Encrypting routes",
          "Tagging source and rejecting returnees at opposite injection",
          "Always raising metric",
          "Removing a boundary",
        ],
        answer: 1,
        explanationAr: "كل بروتوكول يتعرف أبناءه العائدين فيرفضهم.",
        explanationEn:
          "Each protocol recognizes its returning children and refuses them.",
      },
      {
        questionAr: "مقياس بذرة رخيص لمسارات بطيئة نتيجته:",
        questionEn: "A cheap seed metric for slow routes results in:",
        optionsAr: [
          "رفض الحقن",
          "تجاهلها",
          "جذب حركة كثيرة إلى رابط ضعيف يبدو رخيصًا",
          "حلقة فورية دائمًا",
        ],
        optionsEn: [
          "Injection rejection",
          "Ignoring them",
          "Attracting much traffic onto a weak link that looks cheap",
          "Always instant loop",
        ],
        answer: 2,
        explanationAr: "البذرة إعلان سعر، والشبكة تصدقه.",
        explanationEn:
          "The seed is a price announcement, and the network believes it.",
      },
      {
        questionAr: "أداة تجمع مطابقة ووسمًا ومقياسًا في إعادة التوزيع؟",
        questionEn: "Tool combining match, tag, and metric in redistribution?",
        optionsAr: ["ARP", "STP", "قائمة توزيع", "خريطة مسارات Route Map"],
        optionsEn: ["ARP", "STP", "Distribute list", "Route map"],
        answer: 3,
        explanationAr: "الخريطة وحدة سياسة كاملة مدققة.",
        explanationEn: "The route map is a complete audited policy unit.",
      },
    ],
  },
  {
    slug: "ccnp-vrf-pbr-ipsla",
    titleAr:
      "جداول افتراضية وتوجيه سياساتي (VRF and PBR) ومراقبة IP SLA: فصل ومسارات بشروط",
    titleEn:
      "VRF, policy-based routing, and IP SLA: separation and conditional paths",
    summaryAr:
      "شبكة واحدة فيزيائيًا قد تحمل عوالم منفصلة ومسارات بشروط تتجاوز جدول الوجهة. ندرس VRF بجداول توجيه مستقلة لضيوف أو عملاء أو إدارة، والتوجيه السياساتي PBR بمطابقة مصدر وتطبيق، ومراقبة IP SLA ومسارات ثابتة متعقبة لاحتياط ذكي، مع مختبر Packet Tracer يفصل ضيوفًا بـVRF ويوجه صوتًا بمسار خاص.",
    summaryEn:
      "One physical network can carry separated worlds and conditional paths beyond the destination table. We study VRF with independent routing tables for guests, tenants, or management; policy-based routing matching source and application; and IP SLA tracking with tracked statics for smart backup, with a Packet Tracer lab separating guests by VRF and routing voice specially.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4364",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
    ],
    objectivesAr: [
      "بناء VRF بجدول مستقل وفصل ضيوف أو إدارة عن إنتاج.",
      "شرح PBR ومطابقته مصدرًا وتطبيقًا وتجاوزه جدول الوجهة.",
      "تطبيق IP SLA ومسار ثابت متعقب لاحتياط مشروط بالصحة.",
      "التمييز بين فصل VRF وسياسة PBR وموضع كل منهما.",
      "فصل ضيوف وتوجيه صوت خاص في Packet Tracer والتحقق.",
    ],
    objectivesEn: [
      "Build a VRF with independent table separating guests or management from production.",
      "Explain PBR matching source/application and bypassing the destination table.",
      "Apply IP SLA with tracked static for health-conditional backup.",
      "Distinguish VRF separation from PBR policy and each one's place.",
      "Separate guests and specially route voice in Packet Tracer and verify.",
    ],
    explanationAr: [
      "جدول توجيه واحد يعني عالمًا واحدًا: كل وجهة تصل كل وجهة ما لم تمنع ACLs. VRF يصنع جداول توجيه افتراضية مستقلة على الموجّه نفسه: واجهات ضيوف في جدولها بافتراضي نحو الإنترنت فقط، وإدارة في جدولها، وإنتاج في جدوله، وعناوين متداخلة ممكنة بين العوالم لأن كل جدول عالم مغلق. فصل بلا أجهزة إضافية وأقوى من قوائم منع متناثرة.",
      "التوجيه السياساتي PBR يتجاوز قرار الوجهة بشروط: حركة من مصدر معين أو تطبيق معين تسلك خطوة تالية خاصة ولو قال الجدول غيرها — صوت عبر رابط قليل التأخير، أو قسم عبر جدار فحص، أو نسخ احتياطي عبر رابط رخيص. قوة خطرة: PBR يتجاوز منطق الجدول فيصعّب التشخيص إن كثر، فيُستخدم لاستثناءات موثقة محدودة لا تصميمًا عامًا.",
      "مراقبة IP SLA تقيس صحة مسار فعليًا بنبضات ICMP أو TCP أو صوت، ويربط مسار ثابت متعقب (Tracked Static) وجوده بنتيجة القياس: رابط يبدو حيًا لكنه يسقط الحزم يُكشف ويُستبدل احتياطيًا قبل شكاوى المستخدمين. صحة مقاسة لا حالة واجهة فقط.",
    ],
    explanationEn: [
      "One routing table means one world: every destination reaches every destination unless ACLs deny. VRF creates independent virtual routing tables on the same router: guest interfaces in their table with internet-only default, management in its table, production in its, overlapping addresses possible between worlds because each table is a closed world. Separation without extra devices, stronger than scattered deny lists.",
      "Policy-based routing bypasses destination decision with conditions: traffic from a specific source or application takes a special next hop even if the table says otherwise—voice over a low-delay link, a department via an inspection firewall, backup over a cheap link. Dangerous power: PBR bypasses table logic and complicates diagnosis if overused, so it serves limited documented exceptions, not general design.",
      "IP SLA monitoring measures actual path health with ICMP/TCP/voice probes, and a tracked static route ties its existence to measurement results: a link that looks up but drops packets is exposed and replaced by backup before user complaints. Measured health, not just interface state.",
    ],
    sections: [
      {
        title: {
          ar: "فصل عوالم بلا أجهزة إضافية (Separated Worlds)",
          en: "Separated worlds without extra devices",
        },
        paragraphs: {
          ar: [
            "عرّف VRF للضيوف، وضع واجهاتهم وبوابتهم فيه، وافتراضيًا نحو الإنترنت فقط، ولا مسارات نحو إنتاج أصلًا — ما لا يوجد في الجدول لا يحتاج منعًا. إدارة الأجهزة في VRF إدارة منفصل يصلها فريق الشبكة فقط. تسرب مسارات بين VRFs (Route Leaking) قرار صريح موثق عند حاجة خدمة مشتركة، لا افتراضي صامت.",
            "التحقق بجدول كل VRF على حدة وping من داخل كل عالم، وإثبات استحالة وصول ضيف إلى خادم إنتاج لغياب المسار لا لمنع قائمة فقط.",
          ],
          en: [
            "Define a guest VRF, place their interfaces and gateway in it, default toward internet only, and no routes toward production at all—what does not exist in the table needs no denying. Device management in a separate management VRF reachable only by the network team. Route leaking between VRFs is an explicit documented decision when a shared service is needed, not a silent default.",
            "Verify each VRF table separately and ping from inside each world, proving guest-to-production-server impossibility by absent route, not merely list denial.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "vrf definition GUEST\n rd 65001:250\n address-family ipv4\ninterface Vlan250\n vrf forwarding GUEST\n ip address 10.250.0.1 255.255.255.0\nip route vrf GUEST 0.0.0.0 0.0.0.0 203.0.113.1\n! Verify\nshow ip route vrf GUEST\nshow vrf",
          explanation: {
            ar: "جدول ضيوف مستقل بافتراضي إنترنت فقط ولا مسار نحو إنتاج.",
            en: "Independent guest table, internet-only default, no route toward production.",
          },
          expectedOutput:
            "Gateway of last resort is 203.0.113.1 to network 0.0.0.0\nS*    0.0.0.0/0 [1/0] via 203.0.113.1",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: ضيوف منفصلون وصوت خاص (Packet Tracer Lab)",
          en: "Packet Tracer lab: separated guests, special voice",
        },
        paragraphs: {
          ar: [
            "ابنِ موجّهًا بواجهات إنتاج وضيوف وصوت ورابطين خارجيين. افصل الضيوف بـVRF نحو إنترنت فقط وأثبت عجزهم عن خادم إنتاج، ووجّه حركة الصوت بـPBR عبر رابط قليل التأخير بينما بقية الحركة بالجدول، وراقب المسارين بـtraceroute من مصادر مختلفة.",
            "أضف IP SLA يقيس رابط الصوت ومسارًا متعقبًا احتياطيًا، وعطّل جودة الرابط دون إسقاط واجهته وراقب انتقال الصوت للاحتياطي.",
          ],
          en: [
            "Build a router with production, guest, and voice interfaces and two external links. Separate guests by VRF toward internet only and prove they cannot reach a production server; route voice by PBR over a low-delay link while other traffic follows the table; watch both paths by traceroute from different sources.",
            "Add IP SLA measuring the voice link with a tracked backup route; degrade link quality without dropping its interface and watch voice move to backup.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "PBR استثناء لا تصميم (PBR as Exception)",
            en: "PBR as exception, not design",
          },
          body: {
            ar: "كل قاعدة PBR تجاوز لمنطق الجدول؛ كثرتها تجعل المسارات غير قابلة للتنبؤ والتشخيص تحت الضغط.",
            en: "Every PBR rule bypasses table logic; many of them make paths unpredictable and undiagnosable under pressure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تسرب VRF صامت (Silent Route Leaking)",
          en: "Silent VRF route leaking",
        },
        body: {
          ar: "ربط جداول VRF لخدمة مشتركة دون توثيق وترشيح قد يفتح ضيوفًا على إنتاج كله.",
          en: "Linking VRF tables for a shared service without documentation and filtering may open guests onto all production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "PBR بلا مخرج احتياطي (PBR Without Fallback)",
          en: "PBR without fallback",
        },
        body: {
          ar: "خطوة تالية سياساتية ساقطة دون بديل تسقط الحركة المطابقة ولو كان الجدول سليمًا.",
          en: "A fallen policy next hop without alternative drops matched traffic even if the table is healthy.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إدارة في جدول إنتاج (Management in Production Table)",
          en: "Management in the production table",
        },
        body: {
          ar: "واجهات إدارة الأجهزة في عالم المستخدمين تجعل أي جهاز مخترق جارًا لمفاتيح الشبكة.",
          en: "Device management interfaces in the user world make any compromised endpoint neighbor to the network's keys.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فصل ثلاثة عوالم (Three Worlds)",
          en: "Exercise 1: separate three worlds",
        },
        prompt: {
          ar: "صمّم VRFs لإنتاج وضيوف وإدارة على موجّهات حرم: واجهات ومسارات وخدمات مشتركة وحدود تسرب موثقة، وهيّئ نموذجًا في Packet Tracer.",
          en: "Design VRFs for production, guests, and management on campus routers: interfaces, routes, shared services, and documented leak boundaries; configure a model in Packet Tracer.",
        },
        requirements: {
          ar: [
            "جدول عالم/واجهات/افتراضي/ممنوعات",
            "تسرب خدمة مشتركة واحد مبرر ومترشح",
            "إثبات فصل بـping وجداول",
          ],
          en: [
            "World/interfaces/default/denied table",
            "One justified filtered shared-service leak",
            "Separation proven by ping and tables",
          ],
        },
        hint: {
          ar: "غياب المسار أقوى من قائمة منع.",
          en: "Absent route is stronger than a deny list.",
        },
        solution: {
          language: "text",
          code: "PROD: departments+servers, default via firewall\nGUEST: internet-only default, no prod routes\nMGMT: device interfaces, network-team jump host only\nLeak: DNS service /32 into GUEST, filtered and documented",
          explanation: {
            ar: "عوالم مغلقة وتسرب واحد صريح محدود.",
            en: "Closed worlds and one explicit limited leak.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: احتياط مشروط بالصحة (Health-Conditional Backup)",
          en: "Exercise 2: health-conditional backup",
        },
        prompt: {
          ar: "رابط أساسي يبدو حيًا لكنه يفقد 40% حزمًا. صمّم IP SLA ومسارًا متعقبًا ينقل الحركة لاحتياطي ويعيدها عند الشفاء دون تذبذب.",
          en: "A primary link looks up but loses 40% of packets. Design IP SLA and tracked route moving traffic to backup and returning on healing without flapping.",
        },
        requirements: {
          ar: [
            "عتبات قياس وتأخير تفعيل وإعادة",
            "مسار متعقب واحتياطي بمسافة أعلى",
            "منع تذبذب بتأخير إعادة مدروس",
          ],
          en: [
            "Measurement thresholds and activation/return delays",
            "Tracked route and higher-distance backup",
            "Anti-flap return delay",
          ],
        },
        hint: {
          ar: "صحة مقاسة بعتبات، لا حالة واجهة خادعة.",
          en: "Measured health with thresholds, not deceptive interface state.",
        },
        solution: {
          language: "ios",
          code: "ip sla 1\n icmp-echo 203.0.113.1 source-interface Gi0/1\n frequency 10\nip sla schedule 1 life forever start-time now\ntrack 1 ip sla 1 reachability\n delay down 20 up 60\nip route 0.0.0.0 0.0.0.0 203.0.113.1 track 1",
          explanation: {
            ar: "قياس فعلي وتأخير إعادة يمنعان تذبذبًا وتشخيصًا خادعًا.",
            en: "Real measurement and return delay prevent flapping and deceptive diagnosis.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VRF عوالم توجيه مغلقة على جهاز واحد بلا أجهزة إضافية.",
      "PBR استثناء سياساتي موثق محدود لا تصميم عام.",
      "IP SLA صحة مقاسة تنقل الاحتياط قبل شكاوى المستخدمين.",
      "غياب مسار أقوى فصلًا من قائمة منع.",
    ],
    takeawaysEn: [
      "VRF is closed routing worlds on one device without extra hardware.",
      "PBR is a limited documented policy exception, not general design.",
      "IP SLA measured health moves backup before user complaints.",
      "Absent route separates more strongly than a deny list.",
    ],
    glossary: [
      {
        term: "جدول افتراضي (VRF)",
        definition: {
          ar: "جدول توجيه مستقل داخل موجّه واحد لعالم منفصل.",
          en: "Independent routing table inside one router for a separated world.",
        },
      },
      {
        term: "التوجيه السياساتي (PBR)",
        definition: {
          ar: "قرار مسار بشروط مصدر وتطبيق يتجاوز الوجهة.",
          en: "Path decision by source/application conditions bypassing destination.",
        },
      },
      {
        term: "مراقبة الخدمة (IP SLA)",
        definition: {
          ar: "قياس صحة مسار بنبضات دورية وعتبات.",
          en: "Path-health measurement by periodic probes and thresholds.",
        },
      },
      {
        term: "تسرب المسارات (Route Leaking)",
        definition: {
          ar: "ربط مقصود محدود بين جداول VRF لخدمة مشتركة.",
          en: "Deliberate limited linking between VRF tables for a shared service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! VRF separates worlds, PBR exceptions documented, IP SLA measures health\n! verify per-VRF tables; absent route beats deny list",
    quiz: [
      {
        questionAr: "ضيف في VRF بلا مسار نحو إنتاج. وصوله لخادم إنتاج؟",
        questionEn:
          "A guest in a VRF with no route toward production reaching a production server?",
        optionsAr: [
          "مستحيل لغياب المسار في جدوله",
          "ممكن عبر افتراضيه للإنترنت دائمًا",
          "يحتاج NAT",
          "ممكن ببطء",
        ],
        optionsEn: [
          "Impossible: no route in its table",
          "Always via its internet default",
          "Needs NAT",
          "Possible slowly",
        ],
        answer: 0,
        explanationAr: "عالم مغلق بلا مسار لا يحتاج منعًا.",
        explanationEn: "A closed world without a route needs no denial.",
      },
      {
        questionAr: "PBR يختلف عن التوجيه العادي بأنه يقرر بناءً على:",
        questionEn: "PBR differs from normal routing by deciding based on:",
        optionsAr: [
          "الوجهة فقط",
          "شروط كالمصدر والتطبيق متجاوزًا الجدول",
          "سرعة الكابل",
          "MAC فقط",
        ],
        optionsEn: [
          "Destination only",
          "Conditions like source/application bypassing the table",
          "Cable speed",
          "MAC only",
        ],
        answer: 1,
        explanationAr: "قوة استثنائية تتطلب توثيقًا وحدودًا.",
        explanationEn: "Exceptional power requiring documentation and limits.",
      },
      {
        questionAr: "رابط حي الواجهة يفقد 40% حزمًا. كاشفه الموثوق؟",
        questionEn:
          "A link with up interface losing 40% packets. Reliable detector?",
        optionsAr: [
          "جدول ARP",
          "حالة الواجهة",
          "قياس IP SLA فعلي بعتبات",
          "لون الكابل",
        ],
        optionsEn: [
          "ARP table",
          "Interface state",
          "Actual IP SLA measurement with thresholds",
          "Cable color",
        ],
        answer: 2,
        explanationAr: "الصحة تقاس بالحزم لا بمصباح واجهة.",
        explanationEn: "Health is measured by packets, not an interface lamp.",
      },
      {
        questionAr: "تسرب مسارات بين VRFs يجب أن يكون:",
        questionEn: "Route leaking between VRFs must be:",
        optionsAr: [
          "سريًا",
          "بلا حدود",
          "افتراضيًا شاملًا",
          "صريحًا محدودًا مترشحًا موثقًا",
        ],
        optionsEn: [
          "Secret",
          "Unbounded",
          "Default and total",
          "Explicit, limited, filtered, documented",
        ],
        answer: 3,
        explanationAr: "كل جسر بين عوالم قرار أمني موثق.",
        explanationEn:
          "Every bridge between worlds is a documented security decision.",
      },
    ],
  },
  {
    slug: "ccnp-routing-design-project",
    titleAr:
      "مشروع تصميم توجيه مؤسسي (Routing Design Project): فروع ومزودون وتقارب محسوب",
    titleEn:
      "Enterprise routing design project: branches, providers, and calculated convergence",
    summaryAr:
      "مشروع الوحدة الثانية: مقر وفروع ومزودا إنترنت وشبكة IPv6 موازية. تدمج جداول وCEF وEIGRP أو OSPF داخليًا وBGP حافة وسياسات وإعادة توزيع آمنة وVRF ضيوف وIP SLA، في تصميم موثق ونموذج Packet Tracer يتحمل سقوط رابط ومزود وحدود، بروبرك 100 واختبارات قبول مكتوبة قبل البناء.",
    summaryEn:
      "Unit two's project: headquarters, branches, two internet providers, and a parallel IPv6 network. You integrate tables/CEF, internal EIGRP or OSPF, edge BGP and policy, safe redistribution, guest VRF, and IP SLA into a documented design and Packet Tracer model surviving link, provider, and boundary failure, with a 100-point rubric and acceptance tests written before building.",
    duration: "150 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4271",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "إتمام دروس الوحدة الثانية الثمانية السابقة ومختبراتها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Completion of the previous eight unit-two lessons and their labs.",
    ],
    objectivesAr: [
      "اختيار بروتوكول داخلي ومناطق أو حدود بتلخيص مبرر.",
      "تصميم حافة BGP بمزودين وسياسات وارد وصادر وترشيح صارم.",
      "دمج إعادة توزيع آمنة وVRF وIP SLA بلا تعارض.",
      "بناء نموذج Packet Tracer واختبارات سقوط رابط ومزود وحدود.",
      "تقييم بروبرك 100 وتوثيق قرارات ومخاطر وتراجع.",
    ],
    objectivesEn: [
      "Choose an internal protocol with areas/boundaries and justified summarization.",
      "Design dual-provider BGP edge with in/out policy and strict filtering.",
      "Integrate safe redistribution, VRF, and IP SLA without conflicts.",
      "Build a Packet Tracer model with link, provider, and boundary failure tests.",
      "Score with a 100-point rubric and document decisions, risks, and rollback.",
    ],
    explanationAr: [
      "المشروع: مقر رئيسي بمركز بيانات، وأربعة فروع، ومزودا إنترنت، وشبكة ضيوف منفصلة، وفرع موروث ببروتوكول مختلف بعد اندماج، وIPv6 يعمل بجانب IPv4 في المقر. متطلبات صريحة: لا انقطاع فرع بسقوط رابط واحد، وخروج أساسي بمزود A ووارد أساسي به غالبًا، وضيوف إنترنت فقط، وصوت فروع بأولوية مسار قليل التأخير، وتقارب محسوب بزمن مقاس لا ادعاء.",
      "قراراتك موثقة قبل الأوامر: بروتوكول داخلي ومناطق/تلخيص، حدود إعادة توزيع ووسوم، سياسات BGP وترشيح، VRFs وتسربات، قياسات SLA وعتبات، خطة عنونة IPv4 وIPv6 تلخص عند كل حد. نموذج Packet Tracer يثبت مقرًا وفرعين وحافة مزودين وحدود اندماج، واختبارات قبول بنتائج متوقعة: اتصال، منع، سقوط رابط، سقوط مزود، سقوط حدود، عودة منظمة.",
      "روبرك: تصميم داخلي وتلخيص 25، حافة BGP وسياسات 25، حدود آمنة وفصل وقياس 20، اختبارات سقوط وتقارب مقاس 20، توثيق وقرارات ومخاطر 10. شبكة توجيه محترفة تُشرح قراراتها وتُثبت سقوطاتها.",
    ],
    explanationEn: [
      "The project: headquarters with data center, four branches, two internet providers, separated guest network, an inherited branch on a different protocol after merger, and IPv6 beside IPv4 at headquarters. Explicit requirements: no branch outage on single link failure, primary exit via provider A and mostly primary inbound, guests internet-only, branch voice on low-delay path priority, and calculated convergence with measured time, not claims.",
      "Your decisions documented before commands: internal protocol and areas/summarization, redistribution boundaries and tags, BGP policy and filtering, VRFs and leaks, SLA measurements and thresholds, IPv4/IPv6 addressing summarizing at every boundary. A Packet Tracer model proves headquarters, two branches, dual-provider edge, and merger boundary, with acceptance tests and expected results: connectivity, denial, link failure, provider failure, boundary failure, orderly return.",
      "Rubric: internal design and summarization 25, BGP edge and policy 25, safe boundaries/separation/measurement 20, failure tests and measured convergence 20, documentation/decisions/risks 10. A professional routing network explains its decisions and proves its failures.",
    ],
    sections: [
      {
        title: {
          ar: "خطة بناء واختبارات قبول (Build Plan and Acceptance)",
          en: "Build plan and acceptance tests",
        },
        paragraphs: {
          ar: [
            "ابنِ طبقات: عنونة وIGP داخلي وتلخيص، حدود اندماج بوسوم، حافة BGP بترشيح وسياسات، VRF ضيوف وإدارة، SLA واحتياطات، IPv6 موازٍ بحماياته. تحقق بعد كل طبقة بجداول ومسار حي قبل التالية، حتى لا تختلط أخطاء الطبقات.",
            "اختبارات قبول مكتوبة: فرع يصل مقرًا، ضيف لا يصل إنتاجًا، سقوط رابط فرع بلا انقطاع، سقوط مزود A انتقال كامل، سقوط حدود اندماج بقاء وصول، عودة كل شيء بلا تذبذب. زمن تقارب مقاس لكل سقوط في سجل الاختبار.",
          ],
          en: [
            "Build in layers: addressing, internal IGP and summarization, merger boundary with tags, BGP edge with filtering and policy, guest/management VRFs, SLA and backups, parallel IPv6 with its protections. Verify after each layer by tables and live path before the next, so layer errors never mix.",
            "Written acceptance tests: branch reaches headquarters, guest cannot reach production, branch link failure without outage, provider A failure full transition, merger boundary failure with reachability retained, everything returns without flapping. Measured convergence time per failure in the test log.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Acceptance tests (expected first)\n1. Branch->HQ allowed; Guest->Prod denied (no route)\n2. Branch link down: no outage, convergence < 5s measured\n3. ISP-A down: exit/inbound move to B, return orderly\n4. Merger boundary down: reachability via second boundary, no loop\n5. IPv6 HQ: dual-stack protected both stacks",
          explanation: {
            ar: "اختبارات قبول بزمن تقارب مقاس لكل سقوط مخطط.",
            en: "Acceptance tests with measured convergence per planned failure.",
          },
          expectedOutput:
            "Acceptance log: 5/5 passed — convergence 3.8s measured, ISP failover orderly, no loops at merger boundary",
        },
        table: {
          title: { ar: "روبرك المشروع (Project Rubric)", en: "Project rubric" },
          headers: {
            ar: ["المعيار (Criterion)", "النقاط (Points)", "الدليل (Evidence)"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["تصميم داخلي وتلخيص", "25", "خريطة مناطق/حدود وجداول"],
              cellsEn: [
                "Internal design and summarization",
                "25",
                "Area/boundary map and tables",
              ],
            },
            {
              cellsAr: ["حافة BGP وسياسات", "25", "ترشيح وتفضيل وإلحاق موثقة"],
              cellsEn: [
                "BGP edge and policy",
                "25",
                "Documented filtering, preference, prepend",
              ],
            },
            {
              cellsAr: ["حدود آمنة وفصل وقياس", "20", "وسوم وVRF وSLA مثبتة"],
              cellsEn: [
                "Safe boundaries, separation, measurement",
                "20",
                "Proven tags, VRF, SLA",
              ],
            },
            {
              cellsAr: ["سقوط وتقارب مقاس", "20", "سجل اختبارات بأزمنة"],
              cellsEn: [
                "Failure and measured convergence",
                "20",
                "Test log with timings",
              ],
            },
            {
              cellsAr: ["توثيق وقرارات", "10", "سجل قرارات ومخاطر وتراجع"],
              cellsEn: [
                "Documentation and decisions",
                "10",
                "Decision, risk, rollback log",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: نموذج التوجيه (Packet Tracer Lab)",
          en: "Packet Tracer lab: the routing model",
        },
        paragraphs: {
          ar: [
            "ابنِ في Packet Tracer مقرًا وفرعين وحافة مزودين وحدود اندماج وضيوف VRF. هيّئ طبقة طبقة مع تحقق بجداول ومسار حي بعد كل طبقة، ثم شغّل اختبارات القبول الخمسة بترتيبها وسجل زمن تقارب كل سقوط وفقدان حزمه.",
            "أي اختبار يفشل يُشخّص من آخر طبقة تغيرت ويُصلح ويُعاد وحده ثم تُعاد سابقيه. احفظ ملف المحاكاة وسجل الاختبارات مع تقرير المشروع.",
          ],
          en: [
            "Build in Packet Tracer headquarters, two branches, dual-provider edge, merger boundary, and guest VRF. Configure layer by layer verifying tables and live path after each, then run the five acceptance tests in order recording each failure's convergence time and packet loss.",
            "Any failing test is diagnosed from the last changed layer, fixed, rerun alone, then previous tests rerun. Save the simulation file and test log with the project report.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بروتوكولات كثيرة بلا حدود واضحة (Protocol Soup)",
          en: "Protocol soup",
        },
        body: {
          ar: "خلط بروتوكولات وحدود إعادة توزيع كثيرة بلا خريطة يصنع مسارات لا يفهمها أحد عند العطل.",
          en: "Mixing many protocols and redistribution boundaries without a map creates paths nobody understands during failure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقارب مدعى بلا قياس (Unmeasured Convergence)",
          en: "Unmeasured convergence",
        },
        body: {
          ar: "ادعاء شفاء سريع دون سقوط مخطط وقياس زمن وفقدان حزم تسويق لا هندسة.",
          en: "Claiming fast healing without planned failure and measured time/packet loss is marketing, not engineering.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حافة BGP بلا ترشيح في مشروع حقيقي (Unfiltered Edge)",
          en: "Unfiltered BGP edge",
        },
        body: {
          ar: "نسيان ترشيح صادر في نموذج يتحول كارثة عبور أو خطف عند نقله للإنتاج.",
          en: "Forgetting outbound filtering in a model becomes a transit or hijack disaster when moved to production.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ نموذج مقر وفرعين (HQ and Branches Model)",
          en: "Exercise 1: implement HQ and two branches",
        },
        prompt: {
          ar: "نفّذ في Packet Tracer مقرًا وفرعين وحافة مزودين وحدود اندماج وضيوف VRF، وشغّل اختبارات القبول الخمسة وسجل أزمنة التقارب.",
          en: "Implement in Packet Tracer headquarters, two branches, dual-provider edge, merger boundary, and guest VRF; run the five acceptance tests and record convergence times.",
        },
        requirements: {
          ar: [
            "نموذج يعمل بتحقق لكل طبقة",
            "سجل اختبارات مقابل متوقع بأزمنة",
            "قرارات ومخاطر وتراجع موثقة",
          ],
          en: [
            "Working model verified per layer",
            "Test log versus expected with timings",
            "Documented decisions, risks, rollback",
          ],
        },
        hint: {
          ar: "ابنِ طبقة وتحقق، واسقط طبقة وقس.",
          en: "Build a layer and verify; fail a layer and measure.",
        },
        solution: {
          language: "text",
          code: "Deliverables: design doc, addressing tables v4/v6,\nPacket Tracer file, BGP policy, tag plan, VRF plan,\nacceptance log with convergence timings, decision/risk log",
          explanation: {
            ar: "نموذج مثبت بسقوطات مقاسة يعمم على بقية الفروع.",
            en: "A model proven by measured failures generalizes to remaining branches.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مراجعة تصميم توجيه (Routing Design Review)",
          en: "Exercise 2: routing design review",
        },
        prompt: {
          ar: "راجع تصميمًا فيه: إعادة توزيع حدين بلا وسوم، BGP بلا ترشيح صادر، ضيوف بلا VRF، احتياط بلا SLA. رتب خطورة وإصلاحًا آمنًا.",
          en: "Review a design with: dual redistribution without tags, BGP without outbound filtering, guests without VRF, backup without SLA. Order severity and safe fixes.",
        },
        requirements: {
          ar: [
            "خطورة وأثر كل ملاحظة",
            "إصلاح محدد وترتيب تنفيذ آمن",
            "اختبار إثبات بعد كل إصلاح",
          ],
          en: [
            "Severity and impact per finding",
            "Specific fix and safe execution order",
            "Proof test after each fix",
          ],
        },
        hint: {
          ar: "ابدأ بما يعرض الشركة للإنترنت كعبور أو خطف.",
          en: "Start with what exposes the company to the internet as transit or hijack.",
        },
        solution: {
          language: "text",
          code: "Critical: BGP outbound filter exact prefixes + max-prefix\nHigh: redistribution tags both directions, deny returnees\nHigh: guest VRF internet-only, prove no prod route\nMedium: IP SLA tracked backup with anti-flap delays",
          explanation: {
            ar: "مراجعة مرتبة تحول عيوب تصميم إلى خطة إصلاح آمنة.",
            en: "Ordered review turns design defects into a safe fix plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم التوجيه قرارات موثقة قبل أوامر، وطبقات تتحقق تباعًا.",
      "حافة BGP مترشحة وسياساتها بترتيب سمات معروف.",
      "حدود اندماج موسومة وفصل VRF وقياس SLA بلا تعارض.",
      "تقارب يثبت بسقوط مخطط وقياس زمن وفقدان.",
    ],
    takeawaysEn: [
      "Routing design is documented decisions before commands, layers verified in sequence.",
      "BGP edge filtered, its policy by known attribute order.",
      "Merger boundaries tagged, VRF separation, SLA measurement, no conflicts.",
      "Convergence proven by planned failure and measured time/loss.",
    ],
    glossary: [
      {
        term: "التقارب (Convergence)",
        definition: {
          ar: "استقرار الجداول على مسارات جديدة بعد تغيير أو عطل.",
          en: "Tables settling on new paths after change or failure.",
        },
      },
      {
        term: "حدود الاندماج (Merger Boundary)",
        definition: {
          ar: "نقطة التقاء بروتوكولات شركتين بعد استحواذ.",
          en: "Where two companies' protocols meet after acquisition.",
        },
      },
      {
        term: "سجل الاختبارات (Test Log)",
        definition: {
          ar: "نتائج اختبارات قبول مقابل متوقع بأزمنة قياس.",
          en: "Acceptance results versus expected with measured timings.",
        },
      },
      {
        term: "خطة التراجع (Rollback Plan)",
        definition: {
          ar: "خطوات إعادة حالة سابقة عند فشل تغيير.",
          en: "Steps restoring prior state when a change fails.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Routing project: IGP + BGP edge + tagged boundaries + VRF + SLA\n! prove convergence by measured planned failures",
    quiz: [
      {
        questionAr: "أول وثيقة قبل بناء مشروع توجيه مؤسسي؟",
        questionEn:
          "First document before building an enterprise routing project?",
        optionsAr: [
          "قرارات تصميم وعنونة وسياسات واختبارات قبول",
          "قائمة أسعار",
          "أسماء مستخدمين",
          "أوامر كل موجّه",
        ],
        optionsEn: [
          "Design decisions, addressing, policy, acceptance tests",
          "Price list",
          "User names",
          "Every router's commands",
        ],
        answer: 0,
        explanationAr: "التصميم المكتوب يمنع بروتوكولات بلا حدود مفهومة.",
        explanationEn:
          "Written design prevents protocols without understood boundaries.",
      },
      {
        questionAr: "إثبات تقارب سريع يكون بـ:",
        questionEn: "Fast convergence is proven by:",
        optionsAr: [
          "سرعة روابط",
          "سقوط مخطط وقياس زمن وفقدان حزم",
          "عدد بروتوكولات",
          "حجم جدول",
        ],
        optionsEn: [
          "Link speeds",
          "Planned failure with measured time and packet loss",
          "Protocol count",
          "Table size",
        ],
        answer: 1,
        explanationAr: "قياس لا ادعاء في هندسة التوجيه.",
        explanationEn: "Measurement, not claims, in routing engineering.",
      },
      {
        questionAr: "أخطر ملاحظة مراجعة في حافة BGP؟",
        questionEn: "Most dangerous review finding at a BGP edge?",
        optionsAr: [
          "اسم جار",
          "وصف ناقص",
          "غياب ترشيح صادر يعرض لعبور أو خطف",
          "مؤقت طويل",
        ],
        optionsEn: [
          "Neighbor name",
          "Missing description",
          "No outbound filtering exposing transit or hijack",
          "Long timer",
        ],
        answer: 2,
        explanationAr: "الحافة غير المترشحة خطر على الشركة والإنترنت معًا.",
        explanationEn:
          "An unfiltered edge endangers company and internet together.",
      },
      {
        questionAr: "ضيوف بلا VRF في تصميم مؤسسي يعني غالبًا:",
        questionEn: "Guests without VRF in an enterprise design usually means:",
        optionsAr: [
          "عنونة أسرع",
          "تقارب أفضل",
          "فصل أقوى",
          "اعتماد هش على قوائم منع متناثرة",
        ],
        optionsEn: [
          "Faster addressing",
          "Better convergence",
          "Stronger separation",
          "Fragile reliance on scattered deny lists",
        ],
        answer: 3,
        explanationAr: "غياب مسار في جدول مستقل أقوى من منع متكرر.",
        explanationEn:
          "Absent route in an independent table beats repeated denial.",
      },
    ],
  },
];
