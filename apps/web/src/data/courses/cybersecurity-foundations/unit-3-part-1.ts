import type { CourseLesson } from "@/data/course-types";

export const cybersecurityUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "incident-response-playbooks",
    titleAr: "الاستجابة للحوادث: دورة حياة وبلاي بوك وتمارين طاولة بلا ذعر",
    titleEn:
      "Incident response: lifecycle, playbooks, and tabletop exercises without panic",
    summaryAr:
      "حادثة أمنية ليست نهاية العالم إن وجدت خطة: تحضير وكشف وتحليل واحتواء واستئصال واستعادة ودروس مستفادة. بلاي بوك مكتوب لكل سيناريو نمطي، وأدوار واتصالات واضحة، وتمارين طاولة تكشف فجوات قبل مهاجم حقيقي — هكذا تستجيب فرق ناضجة بهدوء وسرعة معًا.",
    summaryEn:
      "A security incident is not the end of the world if a plan exists: preparation, detection, analysis, containment, eradication, recovery, and lessons learned. A written playbook per typical scenario, clear roles and communications, and tabletop exercises exposing gaps before a real attacker—that is how mature teams respond with calm and speed together.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "دروس كشف وفدية وهوية سابقة.",
      "معرفة جهات إبلاغ في عملك أو مزودي خدماتك.",
      "محاكاة ورقية فقط؛ لا حوادث مصطنعة على أنظمة حية.",
    ],
    prerequisitesEn: [
      "Prior detection, ransomware, and identity lessons.",
      "Knowing reporting contacts at work or your service providers.",
      "Paper simulation only; no manufactured incidents on live systems.",
    ],
    objectivesAr: [
      "شرح دورة حياة الاستجابة للحوادث وهدف كل مرحلة.",
      "كتابة بلاي بوك لسيناريو فدية واختراق بريد وتسريب بيانات.",
      "تحديد أدوار واتصالات داخلية وخارجية وقانونية وإعلامية.",
      "حفظ أدلة وسلسلة حيازة دون إعاقة احتواء عاجل.",
      "إجراء تمرين طاولة واستخراج إصلاحات بمالك وموعد.",
    ],
    objectivesEn: [
      "Explain the incident-response lifecycle and each phase's goal.",
      "Write playbooks for ransomware, mailbox compromise, and data leak scenarios.",
      "Define roles and internal, external, legal, and media communications.",
      "Preserve evidence and chain of custody without blocking urgent containment.",
      "Run a tabletop exercise and extract fixes with owner and deadline.",
    ],
    explanationAr: [
      "دورة الاستجابة: تحضير (خطط وأدوات وصلاحيات وتدريب)، كشف وتحليل (هل حادثة فعلًا وما نطاقها)، احتواء (عزل جهاز/حساب ووقف انتشار)، استئصال (إزالة سبب وبرمجية وحسابات مهاجم)، استعادة (عودة آمنة ومراقبة مشددة)، ودروس مستفادة بلا لوم تصلح النظام. ترتيب الأولويات: سلامة بشر ثم وقف ضرر ثم أدلة ثم عودة خدمة، بتوازن واعٍ لا طقوس جامدة.",
      "بلاي بوك لكل سيناريو نمطي: فدية، بريد مخترق، موقع مشوه/مخترق، تسريب بيانات، حساب مدير مسروق، مورد مخترق. كل بلاي بوك: محفزات كشف، خطوات احتواء فورية، من يبلغ ومن يقرر، أدلة تحفظ، اتصالات جاهزة، ومعايير إغلاق. ورقة واحدة واضحة تحت ضغط تهزم مجلدًا نظريًا لا يفتح.",
      "الأدوار والاتصالات: قائد حادثة يقرر، فنيون يحتوون ويحققون، إدارة تتحمل قرارات عمل، قانوني لالتزامات إبلاغ وخصوصية، اتصالات لعملاء وإعلام بصدق بلا تكهن، وموارد بشرية لموظفين متأثرين. قنوات اتصال بديلة إذا اخترق البريد نفسه، وقائمة أرقام خارج الأنظمة، ومتحدث واحد معتمد يمنع تضارب روايات يهدم ثقة.",
      "الأدلة والتحقيق: وثّق وقتًا وأعراضًا وقرارات، صوّر شاشات، احفظ سجلات وصور أقراص/ذاكرة عند الحاجة بمختصين، وسلسلة حيازة لمن لمس ماذا ومتى. لكن حفظ أدلة لا يبرر ترك فدية تنتشر؛ احتوِ أولًا بذكاء يحفظ ما أمكن. بعد الحادثة مراجعة بلا لوم: ما كشفناه متأخرًا؟ أي ضابط غاب؟ إصلاحات بمالك وموعد ومتابعة إدارة.",
    ],
    explanationEn: [
      "Response lifecycle: preparation (plans, tools, authority, training), detection/analysis (is it truly an incident, what scope), containment (isolate device/account, stop spread), eradication (remove cause, malware, attacker accounts), recovery (safe return, heightened monitoring), and blame-free lessons learned fixing the system. Priorities: human safety, stop harm, evidence, restore service—in conscious balance, not rigid ritual.",
      "A playbook per typical scenario: ransomware, compromised mailbox, defaced/breached website, data leak, stolen admin account, compromised supplier. Each playbook: detection triggers, immediate containment steps, who is notified and who decides, evidence to preserve, ready communications, closure criteria. One clear page under pressure beats a theoretical binder never opened.",
      "Roles and communications: incident lead decides, technicians contain and investigate, management owns business decisions, legal handles notification/privacy obligations, communications addresses customers/media honestly without speculation, HR supports affected staff. Alternative communication channels if email itself is compromised, contact lists outside systems, and one authorized spokesperson preventing contradictory stories destroying trust.",
      "Evidence and investigation: document times, symptoms, decisions; photograph screens; preserve logs and disk/memory images when needed via specialists; chain of custody for who touched what when. But evidence preservation never justifies letting ransomware spread; contain first, cleverly preserving what's possible. Afterward, blame-free review: what did we detect late, which control was missing, fixes with owner, deadline, management follow-up.",
    ],
    sections: [
      {
        title: {
          ar: "بلاي بوك فدية في صفحة واحدة",
          en: "Ransomware playbook on one page",
        },
        paragraphs: {
          ar: [
            "محفز: ملفات مشفرة/رسالة فدية/تنبيه EDR. احتواء: عزل أجهزة مصابة شبكيًا، تعطيل حسابات مخترقة، حماية نسخ من حذف. تحليل: نطاق وبداية وبيانات مسربة محتملة. قرارات: قانوني وإدارة وإبلاغ جهات، لا دفع منفرد. استعادة: بيئة نظيفة ونسخ مختبرة ومراقبة. اتصالات: داخلية وخارجية صادقة مجدولة.",
            "اطبع البلاي بوك وقائمة اتصالات خارج الشبكة؛ حادثة تشفر ملفاتك قد تشفر خطة الاستجابة الرقمية معها إن عاشت هناك فقط.",
          ],
          en: [
            "Trigger: encrypted files/ransom note/EDR alert. Containment: network-isolate infected devices, disable compromised accounts, protect backups from deletion. Analysis: scope, start, possible leaked data. Decisions: legal, management, authority notification, no solo payment. Recovery: clean environment, tested backups, monitoring. Communications: honest scheduled internal/external updates.",
            "Print the playbook and contact list outside the network; an incident encrypting your files may encrypt a purely digital response plan with them.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > ransomware-playbook.txt <<'EOF'\nTrigger: encryption/ransom note/EDR alert\n1 Isolate devices + disable compromised accounts\n2 Protect backups, preserve logs/photos, note times\n3 Notify incident lead, legal, management\n4 Scope analysis: start, spread, data leak?\n5 Recover clean + tested backups, monitor closely\nEOF\ncat ransomware-playbook.txt",
          explanation: {
            ar: "بلاي بوك صفحة واحدة قابل للتنفيذ تحت ضغط.",
            en: "One-page playbook executable under pressure.",
          },
          expectedOutput: "1 Isolate devices + disable compromised accounts",
        },
        table: {
          title: {
            ar: "قرار: مرحلة حادثة، ما هدفها؟",
            en: "Decision: incident phase, what goal?",
          },
          headers: {
            ar: ["المرحلة", "الهدف", "خطأ شائع"],
            en: ["Phase", "Goal", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "احتواء",
                "وقف انتشار وضرر",
                "انتظار تحقيق كامل قبل عزل",
              ],
              cellsEn: [
                "Containment",
                "Stop spread and harm",
                "Waiting for full investigation before isolating",
              ],
            },
            {
              cellsAr: [
                "استئصال",
                "إزالة سبب وحسابات مهاجم",
                "استعادة فوق بيئة مخترقة",
              ],
              cellsEn: [
                "Eradication",
                "Remove cause and attacker accounts",
                "Restoring atop compromised environment",
              ],
            },
            {
              cellsAr: [
                "استعادة",
                "عودة آمنة مراقبة",
                "إعلان انتهاء بلا مراقبة مشددة",
              ],
              cellsEn: [
                "Recovery",
                "Safe monitored return",
                "Declaring done without heightened monitoring",
              ],
            },
            {
              cellsAr: [
                "دروس مستفادة",
                "إصلاح نظام بلا لوم",
                "لوم فرد وإغلاق ملف",
              ],
              cellsEn: [
                "Lessons learned",
                "Fix system blame-free",
                "Blaming an individual, closing file",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تدفع ولا تتفاوض منفردًا أبدًا",
            en: "Warning: never pay or negotiate alone",
          },
          body: {
            ar: "قرارات فدية قانونية وأمنية وإدارية، والدفع قد يحظر ولا يضمن فكًا أو حذف مسرب.",
            en: "Ransomware decisions are legal, security, and management; payment may be prohibited and guarantees neither decryption nor leak deletion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين طاولة: محاكاة تكشف الفجوات رخيصًا",
          en: "Tabletop exercise: simulation exposing gaps cheaply",
        },
        paragraphs: {
          ar: [
            "اجمع إدارة وتقنية وقانوني واتصالات حول سيناريو متدرج: تنبيه غريب، ثم فدية، ثم صحفي يسأل، ثم عميل يهدد. كل مرحلة قرارات واتصالات واكتشاف: من يملك صلاحية عزل خادم؟ أرقام من؟ نسخ أين؟ فجوات تظهر على طاولة أرخص من ظهورها في كارثة.",
            "وثّق إصلاحات بمالك وموعد وراجعها في تمرين تالٍ؛ تمرين بلا متابعة مسرحية اجتماعية لا تحضير.",
          ],
          en: [
            "Gather management, technical, legal, and communications around an escalating scenario: strange alert, then ransomware, then a journalist asking, then a threatening customer. Each stage forces decisions, communications, and discoveries: who may isolate a server, whose numbers, where are backups? Gaps appearing at a table are cheaper than in disaster.",
            "Document fixes with owner and deadline, review them next exercise; an exercise without follow-up is social theater, not preparation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'scenario = ["EDR alert: mass encryption on file server",\n "Ransom note + leak threat with customer data sample",\n "Journalist asks for comment in 1 hour",\n "Backups: last restore test 8 months ago"]\nfor i,s in enumerate(scenario,1): print(f"Inject {i}: {s}")',
          explanation: {
            ar: "حقن سيناريو متدرجة لتمرين طاولة.",
            en: "Escalating scenario injects for a tabletop.",
          },
          expectedOutput: `Inject 1: EDR alert: mass encryption on file server
Inject 2: Ransom note + leak threat with customer data sample
Inject 3: Journalist asks for comment in 1 hour
Inject 4: Backups: last restore test 8 months ago`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل من يقرر قبل أن تحتاج قرارًا",
            en: "Tip: ask who decides before you need a decision",
          },
          body: {
            ar: "صلاحيات عزل وإيقاف خدمة وإبلاغ خارجي تحسم في التحضير لا وسط حادثة.",
            en: "Authority to isolate, stop services, and notify externally is settled in preparation, not mid-incident.",
          },
        },
      },
      {
        title: {
          ar: "اتصالات أزمة بصدق وبلا تكهن",
          en: "Crisis communications with honesty, no speculation",
        },
        paragraphs: {
          ar: [
            "أبلغ المتأثرين بما تعرفه وما لا تعرفه وما تفعله ومتى التحديث التالي، دون إنكار متسرع أو وعود غير مؤكدة أو لوم ضحايا. التزامات إبلاغ قانونية لجهات وبيانات شخصية بمواعيد تختلف ببلد وقطاع؛ قانوني مختص يرشد من أول ساعة.",
            "ثقة تبنى قبل الحادثة بسمعة وشفافية، وتفقد أثناءها بتكتم وتضارب؛ متحدث واحد ورسائل موثقة وتحديثات مجدولة حتى لو «لا جديد».",
          ],
          en: [
            "Tell affected people what you know, what you do not know, what you are doing, and when the next update comes—without hasty denial, unconfirmed promises, or blaming victims. Legal notification duties to authorities and data subjects have deadlines varying by country/sector; specialist legal counsel guides from the first hour.",
            "Trust is built before incidents by reputation and transparency, lost during them by secrecy and contradiction; one spokesperson, documented messages, scheduled updates even if 'nothing new'.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > comms-template.txt <<'EOF'\nWhat happened (known facts only): ...\nWhat we do not know yet: ...\nWhat we are doing now: ...\nWhat affected people should do: ...\nNext update at: ...\nEOF\ncat comms-template.txt",
          explanation: {
            ar: "قالب اتصال أزمة صادق بلا تكهن.",
            en: "Honest crisis-communication template without speculation.",
          },
          expectedOutput: "What we do not know yet: ...",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قنوات بديلة إذا اخترق البريد",
            en: "Note: alternative channels if email is compromised",
          },
          body: {
            ar: "قائمة أرقام وهواتف خارج الأنظمة؛ مهاجم يقرأ بريدك يقرأ خطتك إن ناقشتها هناك.",
            en: "Contact lists outside systems; an attacker reading your email reads your plan if discussed there.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة استجابة رقمية فقط على الشبكة المصابة",
          en: "Mistake: digital-only response plan on the infected network",
        },
        body: {
          ar: "الفدية تشفر الخطة مع الملفات؛ نسخ مطبوعة وخارجية واتصالات بديلة.",
          en: "Ransomware encrypts the plan with files; printed/offline copies and alternative contacts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعادة سريعة فوق بيئة لم تستأصل",
          en: "Mistake: fast recovery atop uneradicated environment",
        },
        body: {
          ar: "مهاجم باقٍ يعيد الكارثة؛ استئصال وتحقق ثم استعادة مراقبة.",
          en: "A remaining attacker repeats disaster; eradicate, verify, then monitored recovery.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تكتم وتضارب اتصالات أزمة",
          en: "Mistake: secrecy and contradictory crisis communications",
        },
        body: {
          ar: "ثقة تنهار أسرع من أنظمة؛ صدق مجدول بمتحدث واحد وقانوني.",
          en: "Trust collapses faster than systems; scheduled honesty, one spokesperson, legal counsel.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بلاي بوك بريد مخترق",
          en: "Exercise: compromised-mailbox playbook",
        },
        prompt: {
          ar: "اكتب بلاي بوك صفحة واحدة لاختراق بريد موظف: كشف واحتواء وتحليل قواعد تحويل واتصالات واستعادة ودروس.",
          en: "Write a one-page playbook for employee mailbox compromise: detection, containment, forwarding-rule analysis, communications, recovery, lessons.",
        },
        requirements: {
          ar: ["أدوار واتصالات وقرارات محددة.", "حفظ أدلة دون إعاقة احتواء."],
          en: [
            "Roles, communications, decisions defined.",
            "Evidence preservation without blocking containment.",
          ],
        },
        hint: {
          ar: "قواعد تحويل وجلسات وتنزيلات ورسائل مرسلة محاور تحليل.",
          en: "Forwarding rules, sessions, downloads, sent messages are analysis axes.",
        },
        solution: {
          language: "bash",
          code: "cat > mailbox-playbook.txt <<'EOF'\nContain: reset password, revoke sessions, enforce MFA\nAnalyze: forwarding rules, sent mail, downloads, logins\nNotify: security lead, affected contacts if fraud risk\nRecover: clean rules/apps, monitor 30 days\nEOF\ncat mailbox-playbook.txt",
          explanation: {
            ar: "بلاي بوك عملي لسيناريو شائع جدًا.",
            en: "Practical playbook for a very common scenario.",
          },
        },
      },
      {
        title: { ar: "تمرين: تمرين طاولة مصغر", en: "Exercise: mini tabletop" },
        prompt: {
          ar: "شغّل سيناريو فدية ورقيًا مع نفسك أو فريقك بثلاث حقن متدرجة وسجل قرارات وفجوات وإصلاحات بمالك وموعد.",
          en: "Run a paper ransomware scenario solo or with your team through three escalating injects; record decisions, gaps, fixes with owner/deadline.",
        },
        requirements: {
          ar: [
            "ثلاث حقن وقرارات موثقة.",
            "خمسة إصلاحات على الأقل بمالك وموعد.",
          ],
          en: [
            "Three injects with documented decisions.",
            "At least five fixes with owner and deadline.",
          ],
        },
        hint: {
          ar: "اسأل في كل حقنة: من يقرر، من يبلغ، ما الدليل، ما البديل؟",
          en: "Ask per inject: who decides, who is notified, what evidence, what alternative?",
        },
        solution: {
          language: "python",
          code: 'fixes = [("print playbook+contacts","ops","this week"),\n ("test backup restore","IT","2 weeks"),\n ("MFA on VPN","security","1 week")]\nfor f,o,d in fixes: print(f,"|",o,"|",d)',
          explanation: {
            ar: "فجوات طاولة تتحول إصلاحات مجدولة.",
            en: "Tabletop gaps become scheduled fixes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استجابة دورة: تحضير وكشف واحتواء واستئصال واستعادة ودروس.",
      "بلاي بوك صفحة لكل سيناريو نمطي بأدوار واتصالات.",
      "احتوِ أولًا بذكاء يحفظ أدلة، لا تحقيق يعطل وقف ضرر.",
      "اتصالات صادقة مجدولة بمتحدث واحد وقانوني مبكر.",
      "تمارين طاولة ومراجعة بلا لوم تصلح النظام قبل تكرار.",
    ],
    takeawaysEn: [
      "Response is a cycle: prepare, detect, contain, eradicate, recover, learn.",
      "One-page playbook per typical scenario with roles/communications.",
      "Contain first, cleverly preserving evidence; no investigation delaying harm-stopping.",
      "Honest scheduled communications, one spokesperson, early legal counsel.",
      "Tabletop exercises and blame-free review fix the system before repetition.",
    ],
    glossary: [
      {
        term: "Playbook",
        definition: {
          ar: "خطة خطوات لسيناريو حادثة نمطي.",
          en: "Step plan for a typical incident scenario.",
        },
      },
      {
        term: "Containment",
        definition: {
          ar: "احتواء يوقف انتشار وضرر الحادثة.",
          en: "Stopping incident spread and harm.",
        },
      },
      {
        term: "Eradication",
        definition: {
          ar: "استئصال سبب وحسابات وبرمجيات مهاجم.",
          en: "Removing cause, attacker accounts/malware.",
        },
      },
      {
        term: "Chain of custody",
        definition: {
          ar: "سلسلة حيازة توثق لمس الأدلة.",
          en: "Documenting who handled evidence when.",
        },
      },
      {
        term: "Tabletop exercise",
        definition: {
          ar: "تمرين محاكاة نقاشي لسيناريو أزمة.",
          en: "Discussion simulation of a crisis scenario.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: دورة حياة IR\nphases = ["prepare","detect","contain","eradicate","recover","learn"]\nprint(" -> ".join(phases))',
    quiz: [
      {
        questionAr:
          "فدية تنتشر الآن وفريق يريد تحقيقًا كاملًا قبل أي عزل. الحكم؟",
        questionEn:
          "Ransomware is spreading now; a team wants full investigation before any isolation. Verdict?",
        optionsAr: [
          "احتواء فوري أولًا بذكاء يحفظ أدلة؛ وقف الضرر يسبق اكتمال التحقيق",
          "صحيح علميًا",
          "انتظار نهاية الدوام",
          "دفع سريع لوقفها",
        ],
        optionsEn: [
          "Immediate containment first, cleverly preserving evidence; stopping harm precedes complete investigation",
          "Scientifically correct",
          "Wait for end of workday",
          "Pay quickly to stop it",
        ],
        answer: 0,
        explanationAr: "كل دقيقة انتشار ضرر إضافي.",
        explanationEn: "Every spreading minute is additional harm.",
      },
      {
        questionAr:
          "خطة الاستجابة وقائمة الاتصالات على خادم ملفات شفرته فدية. الدرس؟",
        questionEn:
          "Response plan and contacts were on the file server ransomware encrypted. Lesson?",
        optionsAr: [
          "خطط أطول",
          "نسخ مطبوعة/خارجية وقنوات اتصال بديلة",
          "خادم أسرع",
          "حذف الخطة",
        ],
        optionsEn: [
          "Longer plans",
          "Printed/offline copies and alternative communication channels",
          "Faster server",
          "Delete the plan",
        ],
        answer: 1,
        explanationAr: "الخطة يجب أن تنجو من الحادثة نفسها.",
        explanationEn: "The plan must survive the incident itself.",
      },
      {
        questionAr: "بعد استعادة خدمة من اختراق، متى يعلن الانتهاء؟",
        questionEn:
          "After restoring service from a breach, when is it declared over?",
        optionsAr: [
          "فور عمل الخدمة",
          "بعد أول يوم هادئ",
          "بعد استئصال وتحقق ومراقبة مشددة ودروس وإصلاحات مجدولة",
          "عند نسيان الإدارة",
        ],
        optionsEn: [
          "As soon as service works",
          "After first quiet day",
          "After eradication, verification, heightened monitoring, lessons, scheduled fixes",
          "When management forgets",
        ],
        answer: 2,
        explanationAr: "عودة الخدمة مرحلة لا نهاية قصة.",
        explanationEn: "Service return is a phase, not story's end.",
      },
      {
        questionAr: "صحفي يسأل عن تسريب لم تكتمل حقائقه. اتصال ناضج؟",
        questionEn:
          "A journalist asks about a leak whose facts are incomplete. Mature communication?",
        optionsAr: [
          "إنكار كامل متسرع",
          "لوم موظف بالاسم",
          "صمت دائم",
          "حقائق معروفة وما لا يعرف وإجراءات وموعد تحديث بمتحدث معتمد وقانوني",
        ],
        optionsEn: [
          "Hasty total denial",
          "Blame an employee by name",
          "Permanent silence",
          "Known facts, unknowns, actions, update time via authorized spokesperson and legal",
        ],
        answer: 3,
        explanationAr: "صدق مجدول يحفظ ثقة بلا تكهن.",
        explanationEn: "Scheduled honesty preserves trust without speculation.",
      },
    ],
  },
  {
    slug: "governance-risk-compliance",
    titleAr: "الحوكمة والمخاطر والامتثال: NIST وISO وسياسات وسجل مخاطر حي",
    titleEn:
      "Governance, risk, and compliance: NIST, ISO, policies, and a living risk register",
    summaryAr:
      "الأمن بلا حوكمة مجهودات متناثرة: إطار NIST CSF ينظم وظائف الحماية، وISO 27001 نظام إدارة، وسياسات قصيرة قابلة للتنفيذ، وسجل مخاطر بمالكين ومواعيد، وتدقيق يتحقق لا يزخرف. الامتثال أرضية لا سقف؛ الهدف خفض خطر حقيقي يفهمه مجلس إدارة وموظف معًا.",
    summaryEn:
      "Security without governance is scattered effort: the NIST CSF organizes protection functions, ISO 27001 is a management system, short executable policies, a risk register with owners and deadlines, and auditing that verifies rather than decorates. Compliance is a floor, not a ceiling; the goal is reducing real risk that board and employee both understand.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "دروس مخاطر وضوابط واستجابة سابقة.",
      "معرفة أن قوانين خصوصية وأمن تختلف ببلد وقطاع.",
      "لا استشارة قانونية هنا؛ إطار فهم وتطبيق إداري.",
    ],
    prerequisitesEn: [
      "Prior risk, controls, and response lessons.",
      "Knowing privacy/security laws vary by country and sector.",
      "No legal advice here; a framework for understanding and management.",
    ],
    objectivesAr: [
      "شرح وظائف NIST CSF: حوكمة وتحديد وحماية وكشف واستجابة واستعادة.",
      "التمييز بين إطار وشهادة وقانون وسياسة داخلية.",
      "بناء سجل مخاطر باحتمال وأثر ومالك ومعالجة وموعد.",
      "كتابة سياسة أمن قصيرة قابلة للتنفيذ والقياس والاستثناء.",
      "التحضير لتدقيق بأدلة حقيقية لا مسرح ورقي.",
    ],
    objectivesEn: [
      "Explain NIST CSF functions: Govern, Identify, Protect, Detect, Respond, Recover.",
      "Distinguish framework, certification, law, and internal policy.",
      "Build a risk register with likelihood, impact, owner, treatment, deadline.",
      "Write a short security policy that is executable, measurable, exception-aware.",
      "Prepare for audit with real evidence, not paper theater.",
    ],
    explanationAr: [
      "إطار NIST للأمن السيبراني CSF 2.0 ينظم العمل ست وظائف: حوكمة (استراتيجية ومسؤوليات)، تحديد (أصول ومخاطر)، حماية (هوية وتدريب وبيانات)، كشف (مراقبة وتحليل)، استجابة (حوادث واتصالات)، استعادة (عودة وتحسين). إطار طوعي مرن يترجم تقنية للغة إدارة: أين نحن، أين نريد، ما فجوات أخطر، وبأي ترتيب نستثمر.",
      "ISO/IEC 27001 نظام إدارة أمن معلومات بشهادة تدقيق: نطاق وسياسات وتقييم مخاطر وضوابط ومراجعة إدارة وتحسين مستمر. قوانين خصوصية وأمن قطاعية تفرض التزامات وغرامات وإبلاغًا. سياسات داخلية تترجمها لقواعد يومية قصيرة. الخلط بينها يضيع: إطار يرشد، شهادة تثبت نظامًا لعملاء، قانون يلزم، سياسة توجه موظفين. الامتثال بلا خفض خطر مسرح؛ خطر منخفض بلا توثيق قد يفشل تدقيقًا وثقة عملاء.",
      "سجل مخاطر حي قلب الحوكمة: كل خطر بوصف وسبب وأصل متأثر واحتمال وأثر وضوابط حالية ومعالجة مخططة ومالك وموعد ومخاطرة متبقية مقبولة بتوقيع مسؤول. يراجع دوريًا مع حوادث وثغرات وتغيرات عمل، لا يكتب لتدقيق ثم ينسى. أخطر مخاطر صغار نمطية: فدية بلا نسخ معزول، حسابات بلا MFA، مورد حساس واحد، وموظف وحيد يعرف كل شيء.",
      "سياسة جيدة قصيرة بلغة بشر: غرض ونطاق وقواعد واضحة ومسؤوليات واستثناء بموافقة وموعد وانتهاء وعقوبة متناسبة ومراجعة سنوية. سياسة كلمات مرور ومقبول استخدام وتصنيف بيانات واستجابة حوادث ووصول عن بعد نماذج بداية. قاعدة لا يستطيع موظف تنفيذها في عمله اليومي ستتجاوز سرًا؛ صمم مع مستخدميها وقس التزامها بأدلة لا توقيعات قراءة فقط.",
    ],
    explanationEn: [
      "NIST Cybersecurity Framework 2.0 organizes work into six functions: Govern (strategy, responsibilities), Identify (assets, risk), Protect (identity, training, data), Detect (monitoring, analysis), Respond (incidents, communications), Recover (return, improvement). A flexible voluntary framework translating technology into management language: where are we, where do we want to be, which gaps are most dangerous, in what order do we invest.",
      "ISO/IEC 27001 is an information-security management system with audited certification: scope, policies, risk assessment, controls, management review, continuous improvement. Privacy and sector security laws impose obligations, fines, and notification. Internal policies translate them into short daily rules. Confusing them wastes effort: framework guides, certification proves a system to customers, law obliges, policy directs staff. Compliance without risk reduction is theater; low risk without documentation may fail audit and customer trust.",
      "A living risk register is governance's heart: each risk with description, cause, affected asset, likelihood, impact, current controls, planned treatment, owner, deadline, and residual risk accepted with an accountable signature. Reviewed periodically with incidents, flaws, and business changes—not written for audit then forgotten. Typical small-organization top risks: ransomware without isolated backup, accounts without MFA, one critical supplier, and a single employee who knows everything.",
      "A good policy is short in human language: purpose, scope, clear rules, responsibilities, exception with approval/deadline/expiry, proportionate consequence, annual review. Password, acceptable-use, data-classification, incident-response, and remote-access policies are starting models. A rule staff cannot execute in daily work will be secretly bypassed; design with its users and measure compliance by evidence, not read-signature only.",
    ],
    sections: [
      {
        title: {
          ar: "سجل مخاطر مكتب صغير في صفحة",
          en: "Small-office risk register on one page",
        },
        paragraphs: {
          ar: [
            "ابدأ بخمسة مخاطر نمطية وقيّم احتمالًا وأثرًا وضوابط حالية ومعالجة ومالكًا وموعدًا. راجعها شهريًا مع حوادث وثغرات وتغييرات. سجل صفحة حية يهزم وثيقة مئة صفحة ميتة، ويمنح إدارة لغة قرار استثمار أمني واضحة.",
            "مخاطرة متبقية تقبل بتوقيع مسؤول يعرف ثمنها، لا بصمت تقني يتحمل وحده قرار عمل.",
          ],
          en: [
            "Start with five typical risks; assess likelihood, impact, current controls, treatment, owner, deadline. Review monthly with incidents, flaws, changes. A living one-page register beats a dead hundred-page document and gives management clear security-investment decision language.",
            "Residual risk is accepted with an accountable signature knowing its price, not by technical silence alone bearing a business decision.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'risks = [\n ("ransomware, no isolated backup",4,5,"isolated backup+test","IT","2w"),\n ("email without MFA",4,4,"enforce MFA/passkeys","IT","1w"),\n ("single person knows all","3",5,"document+deputy","manager","1m"),\n]\nfor name,l,i,treat,owner,due in risks:\n    print(name,"risk",int(l)*i,"->",treat,owner,due)',
          explanation: {
            ar: "سجل مخاطر بمالك وموعد ومعالجة لا قائمة خوف.",
            en: "Risk register with owner, deadline, treatment—not a fear list.",
          },
          expectedOutput:
            `ransomware, no isolated backup risk 20 -> isolated backup+test IT 2w
email without MFA risk 16 -> enforce MFA/passkeys IT 1w
single person knows all risk 15 -> document+deputy manager 1m`,
        },
        table: {
          title: {
            ar: "قرار: أداة حوكمة، ما وظيفتها؟",
            en: "Decision: governance tool, what function?",
          },
          headers: {
            ar: ["الأداة", "الوظيفة", "مثال"],
            en: ["Tool", "Function", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "NIST CSF",
                "إطار تنظيم وترتيب أولويات",
                "وظائف ست وخريطة فجوات",
              ],
              cellsEn: [
                "NIST CSF",
                "Organizing/prioritizing framework",
                "Six functions, gap map",
              ],
            },
            {
              cellsAr: [
                "ISO 27001",
                "نظام إدارة بشهادة تدقيق",
                "نطاق وضوابط ومراجعة إدارة",
              ],
              cellsEn: [
                "ISO 27001",
                "Audited management system",
                "Scope, controls, management review",
              ],
            },
            {
              cellsAr: [
                "قانون خصوصية/قطاعي",
                "التزام وغرامة وإبلاغ",
                "حقوق بيانات ومواعيد إخطار",
              ],
              cellsEn: [
                "Privacy/sector law",
                "Obligation, fines, notification",
                "Data rights, notification deadlines",
              ],
            },
            {
              cellsAr: [
                "سياسة داخلية",
                "قواعد يومية للموظفين",
                "وصول عن بعد بـMFA فقط",
              ],
              cellsEn: [
                "Internal policy",
                "Daily staff rules",
                "Remote access MFA only",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خمسة مخاطر حية خير من خمسين ميتة",
            en: "Tip: five living risks beat fifty dead ones",
          },
          body: {
            ar: "ابدأ بالأخطر وراجع شهريًا؛ النضج يبنى بإيقاع لا بحجم وثيقة.",
            en: "Start with the most dangerous, review monthly; maturity builds by rhythm, not document size.",
          },
        },
      },
      {
        title: {
          ar: "سياسة قصيرة تنفذ لا تزخرف",
          en: "A short policy that executes, not decorates",
        },
        paragraphs: {
          ar: [
            "مثال سياسة وصول عن بعد: VPN بـMFA فقط، أجهزة مدارة أو محدثة مشفرة، لا بيانات حساسة على أجهزة عائلية مشتركة، إبلاغ فقد فورًا، استثناء بموافقة مدير أمن وموعد انتهاء. صفحة واحدة بلغة واضحة وأمثلة، تنشر حيث يعمل الناس وتدرب عند التوظيف وسنويًا.",
            "قس السياسة: نسبة MFA فعلية، أجهزة محدثة، استثناءات منتهية، زمن إبلاغ حوادث. أرقام تشغيل لا توقيعات قراءة.",
          ],
          en: [
            "Example remote-access policy: MFA VPN only, managed or updated encrypted devices, no sensitive data on shared family devices, immediate loss reporting, exceptions with security-manager approval and expiry. One page, clear language, examples, published where people work, trained at hiring and annually.",
            "Measure policy: actual MFA ratio, updated devices, expired exceptions, incident-reporting time. Operational numbers, not read signatures.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > remote-access-policy.txt <<'EOF'\nPurpose: safe remote work | Scope: all staff\nRules: MFA VPN only; updated encrypted devices;\nno sensitive data on shared family devices; report loss now\nExceptions: security approval + expiry date\nReview: annually | Owner: IT/security lead\nEOF\ncat remote-access-policy.txt",
          explanation: {
            ar: "سياسة صفحة واحدة بغرض وقواعد واستثناء ومالك.",
            en: "One-page policy with purpose, rules, exception, owner.",
          },
          expectedOutput: "Rules: MFA VPN only; updated encrypted devices;",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سياسة مستحيلة تتجاوز سرًا",
            en: "Warning: an impossible policy gets secretly bypassed",
          },
          body: {
            ar: "صمم قواعد قابلة لعمل يومي حقيقي مع مستخدميها، وإلا صنعت ظلًا غير مراقب.",
            en: "Design rules executable in real daily work with their users, else you create unmonitored shadow practice.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق بأدلة حقيقية ووعي موردين",
          en: "Audit with real evidence and supplier awareness",
        },
        paragraphs: {
          ar: [
            "مدقق يطلب دليلًا: قائمة أصول، نسبة MFA، سجلات تحديث ونسخ واختبار استعادة، تدريب، سجل مخاطر وحوادث وإصلاحات. جهز أدلة تشغيل حقيقية محدثة لا وثائق تصنع قبل تدقيق بأسبوع. فجوة معلنة بخطة معالجة أصدق من كمال ورقي ينكشف.",
            "موردوك جزء سطحك: مزود سحابة وبريد ودفع وبرمجيات حساسة يقيم أمنيًا بعقود وإبلاغ حوادث وحق تدقيق وخطة خروج وبدائل. اختراق مورد موثوق طريق حديث لعملائه؛ أقل صلاحيات ومراقبة وصول موردين دائمًا.",
          ],
          en: [
            "An auditor asks evidence: asset list, MFA ratio, update/backup/restore-test logs, training, risk/incident/fix registers. Prepare real current operational evidence, not documents manufactured a week before audit. A declared gap with treatment plan is more honest than paper perfection exposed.",
            "Your suppliers are part of your surface: cloud, email, payment, and sensitive-software providers assessed with contracts, incident notification, audit rights, exit plans, alternatives. Breaching a trusted supplier is a modern path to its customers; least privilege and monitored supplier access always.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > audit-evidence.txt <<'EOF'\nAssets inventory (dated) | MFA coverage report\nPatch + backup + restore-test logs\nTraining records | Risk register + incident log\nSupplier list with access + review dates\nEOF\ncat audit-evidence.txt",
          explanation: {
            ar: "أدلة تشغيل حقيقية جاهزة قبل طلبها.",
            en: "Real operational evidence ready before asked.",
          },
          expectedOutput: "Assets inventory (dated) | MFA coverage report",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: امتثال أرضية لا سقف أمن",
            en: "Note: compliance is a floor, not a security ceiling",
          },
          body: {
            ar: "اجتز تدقيقًا واخفض خطرًا حقيقيًا معًا؛ أحدهما وحده ناقص.",
            en: "Pass audit and reduce real risk together; either alone is incomplete.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: امتثال ورقي بلا خفض خطر",
          en: "Mistake: paper compliance without risk reduction",
        },
        body: {
          ar: "شهادة وجدران مكشوفة مسرح؛ أدلة تشغيل وخطر ينخفض فعليًا.",
          en: "Certificate with exposed walls is theater; operational evidence and actually falling risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل مخاطر يكتب للتدقيق وينسى",
          en: "Mistake: risk register written for audit then forgotten",
        },
        body: {
          ar: "مخاطر تتغير بحوادث وعمل؛ مراجعة دورية ومالكون ومواعيد.",
          en: "Risks change with incidents/business; periodic review, owners, deadlines.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مورد حساس بلا تقييم وصلاحيات واسعة",
          en: "Mistake: sensitive supplier unassessed with broad access",
        },
        body: {
          ar: "اختراق مورد طريق لعملائه؛ أقل امتياز وعقد إبلاغ وخطة خروج.",
          en: "Supplier breach paths to customers; least privilege, notification contract, exit plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل مخاطر خمسة",
          en: "Exercise: five-risk register",
        },
        prompt: {
          ar: "اكتب خمسة مخاطر لأسرتك أو عملك باحتمال وأثر وضوابط ومعالجة ومالك وموعد ومخاطرة متبقية.",
          en: "Write five risks for your household or work with likelihood, impact, controls, treatment, owner, deadline, residual risk.",
        },
        requirements: {
          ar: [
            "أخطر خطرين بمعالجة تبدأ هذا الأسبوع.",
            "موعد مراجعة تالية محدد.",
          ],
          en: [
            "Top two risks with treatment starting this week.",
            "Next review date set.",
          ],
        },
        hint: {
          ar: "فدية وهوية ومورد وشخص وحيد ونقطة فشل واحدة بدايات نمطية.",
          en: "Ransomware, identity, supplier, single person, single point of failure are typical starts.",
        },
        solution: {
          language: "python",
          code: 'risks=[("email takeover",4,5,"MFA/passkey","me","today"),("ransomware",3,5,"isolated backup","me","week")]\nfor n,l,i,t,o,d in risks: print(n,l*i,t,o,d)',
          explanation: {
            ar: "سجل حي صغير قابل لمراجعة شهرية.",
            en: "Small living register, monthly reviewable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة صفحة واحدة",
          en: "Exercise: one-page policy",
        },
        prompt: {
          ar: "اكتب سياسة وصول عن بعد أو كلمات مرور أو مشاركة بيانات لفريق/أسرة: غرض وقواعد واستثناء ومالك وقياس.",
          en: "Write a remote-access, password, or data-sharing policy for team/family: purpose, rules, exception, owner, measurement.",
        },
        requirements: {
          ar: [
            "لغة بشرية قصيرة قابلة تنفيذ يومي.",
            "قياس التزام واحد على الأقل.",
          ],
          en: [
            "Short human language executable daily.",
            "At least one compliance measure.",
          ],
        },
        hint: {
          ar: "قواعد أقل أوضح تنفذ أكثر من موسوعة.",
          en: "Fewer clearer rules execute more than an encyclopedia.",
        },
        solution: {
          language: "bash",
          code: "cat > policy.txt <<'EOF'\nRule: MFA on email/bank/work; unique passwords in manager\nMeasure: monthly account audit, 100% MFA target\nException: written, owner, expiry\nEOF\ncat policy.txt",
          explanation: {
            ar: "سياسة قابلة قياس لا شعار معلق.",
            en: "Measurable policy, not a hanging slogan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "NIST CSF ست وظائف من حوكمة لاستعادة ترتب الاستثمار.",
      "إطار وشهادة وقانون وسياسة أدوات مختلفة لا تخلط.",
      "سجل مخاطر حي بمالك وموعد ومخاطرة متبقية موقعة.",
      "سياسة قصيرة قابلة تنفيذ وقياس واستثناء منتهٍ.",
      "امتثال أرضية وأدلة تشغيل حقيقية وموردون مقيمون.",
    ],
    takeawaysEn: [
      "NIST CSF six functions, Govern to Recover, order investment.",
      "Framework, certification, law, policy are distinct tools.",
      "Living risk register with owner, deadline, signed residual risk.",
      "Short executable measurable policy with expiring exceptions.",
      "Compliance floor, real operational evidence, assessed suppliers.",
    ],
    glossary: [
      {
        term: "NIST CSF",
        definition: {
          ar: "إطار أمن سيبراني بست وظائف.",
          en: "Cybersecurity framework with six functions.",
        },
      },
      {
        term: "ISO 27001",
        definition: {
          ar: "نظام إدارة أمن معلومات قابل شهادة.",
          en: "Certifiable information-security management system.",
        },
      },
      {
        term: "Risk register",
        definition: {
          ar: "سجل مخاطر بمالكين ومعالجات ومواعيد.",
          en: "Risks with owners, treatments, deadlines.",
        },
      },
      {
        term: "Residual risk",
        definition: {
          ar: "مخاطرة متبقية بعد ضوابط تقبل بوعي.",
          en: "Risk remaining after controls, consciously accepted.",
        },
      },
      {
        term: "GRC",
        definition: {
          ar: "حوكمة ومخاطر وامتثال معًا.",
          en: "Governance, risk, and compliance together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: NIST CSF\nfunctions = ["Govern","Identify","Protect","Detect","Respond","Recover"]\nprint(" -> ".join(functions))',
    quiz: [
      {
        questionAr:
          "شركة اجتازت تدقيقًا ورقيًا لكن بريدها بلا MFA ونسخها غير معزول. الحكم؟",
        questionEn:
          "A company passed paper audit but email lacks MFA and backups are not isolated. Verdict?",
        optionsAr: [
          "امتثال بلا خفض خطر مسرح؛ عالج مخاطر حقيقية بأدلة تشغيل",
          "آمنة بشهادة",
          "تحتاج شعارًا أكبر",
          "التدقيق يلغي الفدية",
        ],
        optionsEn: [
          "Compliance without risk reduction is theater; treat real risks with operational evidence",
          "Safe by certificate",
          "Needs bigger logo",
          "Audit cancels ransomware",
        ],
        answer: 0,
        explanationAr: "الأرضية لا تغني عن حماية فعلية.",
        explanationEn: "The floor does not replace actual protection.",
      },
      {
        questionAr: "خطر في سجل بلا مالك ولا موعد منذ سنة. مشكلته؟",
        questionEn:
          "A register risk without owner or deadline for a year. Its problem?",
        optionsAr: [
          "وصفه قصير",
          "لا معالجة ولا مساءلة؛ مالك وموعد ومخاطرة متبقية موقعة",
          "لونه غير بارز",
          "احتماله منخفض حتمًا",
        ],
        optionsEn: [
          "Description short",
          "No treatment/accountability; owner, deadline, signed residual risk",
          "Color not prominent",
          "Likelihood certainly low",
        ],
        answer: 1,
        explanationAr: "سجل ميت لا يدير خطرًا.",
        explanationEn: "A dead register manages no risk.",
      },
      {
        questionAr:
          "سياسة تطلب كلمات معقدة تتغير أسبوعيًا فيكتبها موظفون على ورق. الدرس؟",
        questionEn:
          "Policy demands complex weekly-changing passwords; staff write them on paper. Lesson?",
        optionsAr: [
          "عقاب أشد فقط",
          "ورق أكبر",
          "سياسة غير قابلة تنفيذ تتجاوز؛ مدير كلمات وMFA وقواعد واقعية",
          "تغيير يومي",
        ],
        optionsEn: [
          "Harsher punishment only",
          "Bigger paper",
          "Unexecutable policy gets bypassed; password manager, MFA, realistic rules",
          "Daily changes",
        ],
        answer: 2,
        explanationAr: "صمم مع سلوك بشر حقيقي وأدوات تساعده.",
        explanationEn: "Design with real human behavior and helping tools.",
      },
      {
        questionAr:
          "مورد برمجيات حساس يصل لبيانات عملائك بلا عقد إبلاغ حوادث ولا مراجعة. التصرف؟",
        questionEn:
          "A sensitive software supplier reaches customer data with no incident-notification contract or review. Action?",
        optionsAr: [
          "ثقة عمياء لأنه معروف",
          "صلاحيات أوسع لسرعة دعم",
          "إخفاء العلاقة عن عملاء",
          "تقييم وأقل صلاحيات وعقد إبلاغ ومراقبة وخطة خروج",
        ],
        optionsEn: [
          "Blind trust, it is known",
          "Broader access for faster support",
          "Hide relationship from customers",
          "Assess, least privilege, notification contract, monitoring, exit plan",
        ],
        answer: 3,
        explanationAr: "المورد جزء من سطح هجومك ومسؤوليتك.",
        explanationEn:
          "The supplier is part of your attack surface and responsibility.",
      },
    ],
  },
  {
    slug: "safe-security-lab-ethics",
    titleAr: "مختبر أمن آمن وأخلاقيات: آلات افتراضية وعزل وقواعد اشتباك",
    titleEn:
      "Safe security lab and ethics: virtual machines, isolation, and rules of engagement",
    summaryAr:
      "تعلم الأمن عمليًا يحتاج ميدانًا آمنًا: آلات افتراضية معزولة، لقطات قبل تجارب، شبكة مختبر منفصلة، بيانات وهمية، وقواعد اشتباك مكتوبة تحدد ما تملكه وما يسمح به. الأخلاقيات والقانون ليسا زينة؛ إذن صريح ونطاق محدد يفصلان باحث أمن عن مخترق مجرم.",
    summaryEn:
      "Learning security practically needs a safe field: isolated virtual machines, snapshots before experiments, a separate lab network, dummy data, and written rules of engagement defining what you own and what is allowed. Ethics and law are not decoration; explicit permission and defined scope separate a security researcher from a criminal intruder.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/cybersecurity",
    prerequisitesAr: [
      "دروس Linux وشبكات وتحصين سابقة.",
      "حاسوب يتحمل آلة افتراضية أو مختبرات سحابية تعليمية مشروعة.",
      "التزام صارم: تجارب على ملكك أو منصات تعليمية مصرحة فقط.",
    ],
    prerequisitesEn: [
      "Prior Linux, networking, and hardening lessons.",
      "A computer able to run a VM or legitimate educational cloud labs.",
      "Strict commitment: experiments only on your property or authorized learning platforms.",
    ],
    objectivesAr: [
      "تصميم مختبر معزول بآلات افتراضية وشبكة منفصلة ولقطات.",
      "كتابة قواعد اشتباك ونطاق وإذن قبل أي اختبار عملي.",
      "استخدام بيانات وهمية وحسابات مختبر لا إنتاج حقيقي.",
      "توثيق تجارب دفاعية ونتائج وإصلاحات قابلة تكرار.",
      "شرح حدود قانونية وأخلاقية ومسؤولية إفصاح عن ثغرات.",
    ],
    objectivesEn: [
      "Design an isolated lab with VMs, separate network, and snapshots.",
      "Write rules of engagement, scope, and permission before any practical test.",
      "Use dummy data and lab accounts, never real production.",
      "Document defensive experiments, results, and repeatable fixes.",
      "Explain legal/ethical limits and vulnerability-disclosure responsibility.",
    ],
    explanationAr: [
      "مختبر آمن طبقات عزل: آلات افتراضية لأنظمة تتعلم تحصينها وكشفها، شبكة مختبر داخلية بلا وصول لشبكة منزل/عمل حقيقية إلا مقصودًا ومقيدًا، لقطات (Snapshots) قبل تجربة تعيدك لنقطة نظيفة، وبيانات وهمية وحسابات مختبر منفصلة عن هويتك الحقيقية. لا عينات برمجيات خبيثة حقيقية لمبتدئ؛ محاكاة وسيناريوهات دفاعية ومنصات تعليمية مصرحة تكفي وزيادة.",
      "قواعد اشتباك مكتوبة قبل أي اختبار: ما الأنظمة والشبكات داخل النطاق، ما الأساليب المسموحة والممنوعة، أوقات اختبار، بيانات لا تلمس، من يبلغ عند حادث، وكيف تحفظ أدلة وتحذف بيانات بعد. في تعلمك الشخصي نطاقك مختبرك فقط؛ في عمل إذن إدارة مكتوب محدد. «كنت أختبر أمنهم» بلا إذن دفاع لا يقبله قانون ولا أخلاق مهنة.",
      "تجارب دفاعية قيمة بلا هجوم: حصّن خادم مختبر وراجع سجلاته، اضبط جدارًا واختبر عزلًا، فعّل MFA وسياسات كلمات، استعد نسخة احتياطية، حلل سجلات سيناريو جاهز، وابنِ تنبيهات كشف. كل تجربة فرضية وخطوات ونتيجة وإصلاح ودرس موثق؛ هكذا يبنى معرض أعمال مهني يثبت مهارة دون إيذاء أحد.",
      "إفصاح مسؤول عن ثغرة وجدتها في خدمة تستخدمها: لا تستغل ولا تنشر تفاصيل قبل إصلاح، أبلغ قناة أمن الشركة بوصف واضح وخطوات إعادة إنتاج دنيا وبلا بيانات مستخدمين، وامنح وقتًا معقولًا، ووثق مراسلات. قوانين جرائم معلوماتية تختلف ببلد وتصل لعقوبات شديدة؛ استشر مختصًا قانونيًا عند شك، وتذكر أن شهادات وأخلاقيات مهنية تلزم ممارسين بمعايير أعلى من حد القانون الأدنى.",
    ],
    explanationEn: [
      "A safe lab layers isolation: VMs for systems you learn to harden and detect on, an internal lab network with no access to real home/work networks except intended and restricted, snapshots before experiments returning you to a clean point, dummy data and lab accounts separate from your real identity. No real malware samples for beginners; simulations, defensive scenarios, and authorized learning platforms suffice and more.",
      "Written rules of engagement before any test: which systems/networks are in scope, allowed and forbidden methods, testing times, data not to touch, who is notified on incident, how evidence is kept and data deleted after. In personal learning your scope is your lab only; at work, specific written management authorization. 'I was testing their security' without permission is a defense neither law nor professional ethics accepts.",
      "Valuable defensive experiments without attacking: harden a lab server and review its logs, configure a firewall and test isolation, enable MFA and password policies, restore a backup, analyze prepared scenario logs, build detection alerts. Each experiment: hypothesis, steps, result, fix, documented lesson—building a professional portfolio proving skill without harming anyone.",
      "Responsible disclosure of a flaw found in a service you use: do not exploit or publish details before a fix; report via the company's security channel with clear description, minimal reproduction steps, no user data; allow reasonable time; document correspondence. Computer-crime laws vary by country with severe penalties; consult a legal specialist when in doubt, and remember professional certifications/ethics bind practitioners above the law's minimum.",
    ],
    sections: [
      {
        title: {
          ar: "بناء مختبر معزول خطوة بخطوة",
          en: "Building an isolated lab step by step",
        },
        paragraphs: {
          ar: [
            "ثبّت مشرف آلات افتراضية معروفًا، أنشئ آلة Linux خادم وآلة عميل، شبكة داخلية بينهما فقط، لقطة نظيفة لكل منهما، حسابات مختبر وبيانات وهمية، وتحديثات قبل تجارب. وثّق مخطط عناوين وغرض كل آلة؛ مختبر موثق يتعلم منه ومختبر فوضوي يخيف صاحبه.",
            "لا تصل مختبر تجارب غير موثوقة بشبكتك الحقيقية ولا تشارك مجلدات شخصية معه؛ عزل مقصود يختبر لا يفترض.",
          ],
          en: [
            "Install a known hypervisor, create a Linux server VM and a client VM, internal network between them only, clean snapshot of each, lab accounts and dummy data, updates before experiments. Document an address diagram and each VM's purpose; a documented lab teaches, a chaotic lab frightens its owner.",
            "Never connect an untrusted-experiment lab to your real network or share personal folders with it; deliberate isolation is tested, not assumed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > lab-plan.txt <<'EOF'\nVMs: linux-server (lab), client (lab)\nNetwork: internal-only between VMs, no home LAN\nSnapshots: clean baseline before experiments\nData: dummy only | Accounts: lab-only, separate passwords\nEOF\ncat lab-plan.txt",
          explanation: {
            ar: "مخطط مختبر معزول موثق قبل تجارب.",
            en: "Documented isolated lab plan before experiments.",
          },
          expectedOutput: "Network: internal-only between VMs, no home LAN",
        },
        table: {
          title: {
            ar: "قرار: نشاط تعلم، أين يسمح به؟",
            en: "Decision: learning activity, where allowed?",
          },
          headers: {
            ar: ["النشاط", "المكان المشروع", "شرط"],
            en: ["Activity", "Legitimate place", "Condition"],
          },
          rows: [
            {
              cellsAr: [
                "تحصين خادم ومراجعة سجلاته",
                "مختبرك المعزول",
                "لقطة وبيانات وهمية",
              ],
              cellsEn: [
                "Harden server, review logs",
                "Your isolated lab",
                "Snapshot and dummy data",
              ],
            },
            {
              cellsAr: [
                "مسح ثغرات شبكة شركة",
                "بإذن مكتوب محدد فقط",
                "نطاق وأوقات واتصالات طوارئ",
              ],
              cellsEn: [
                "Scan company network flaws",
                "Written specific permission only",
                "Scope, times, emergency contacts",
              ],
            },
            {
              cellsAr: [
                "تعلم كشف برمجيات خبيثة",
                "محاكاة ومنصات مصرحة",
                "لا عينات حقيقية لمبتدئ",
              ],
              cellsEn: [
                "Learn malware detection",
                "Simulations/authorized platforms",
                "No real samples for beginners",
              ],
            },
            {
              cellsAr: [
                "ثغرة في خدمة تستخدمها",
                "إفصاح مسؤول لقناة أمنها",
                "لا استغلال ولا نشر قبل إصلاح",
              ],
              cellsEn: [
                "Flaw in a service you use",
                "Responsible disclosure to its security channel",
                "No exploitation/publication before fix",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا عينات خبيثة حقيقية في مختبر مبتدئ",
            en: "Warning: no real malware samples in a beginner lab",
          },
          body: {
            ar: "محاكاة وسيناريوهات دفاعية ومنصات مصرحة تكفي؛ عينة حقيقية قد تهرب لشبكتك وبياناتك.",
            en: "Simulations, defensive scenarios, and authorized platforms suffice; a real sample can escape to your network and data.",
          },
        },
      },
      {
        title: {
          ar: "قواعد اشتباك مكتوبة قبل لمس أي نظام",
          en: "Written rules of engagement before touching any system",
        },
        paragraphs: {
          ar: [
            "حتى مختبرك الشخصي اكتب نطاقه: آلات وعناوين مسموحة، أساليب دفاعية، ممنوعات (شبكة حقيقية، حسابات حقيقية، بيانات آخرين)، وخطوات عند خطأ. في عمل أو عميل إذن مكتوب موقع بنطاق وأوقات واتصالات طوارئ وحدود بيانات قبل أي فحص.",
            "إذا شككت أن نظامًا داخل إذنك، توقف واسأل مالكه؛ الشك نفسه إشارة حد لا تتجاوزه بفضول.",
          ],
          en: [
            "Even for your personal lab write its scope: allowed VMs/addresses, defensive methods, prohibitions (real network, real accounts, others' data), and steps on error. At work or for a client, signed written authorization with scope, times, emergency contacts, and data limits before any testing.",
            "If you doubt a system is within your permission, stop and ask its owner; doubt itself signals a boundary not to cross with curiosity.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > rules-of-engagement.txt <<'EOF'\nScope: my lab VMs only (listed addresses)\nAllowed: hardening, logging, firewall, backup, detection tests\nForbidden: real network/accounts, others' data, malware samples\nOn incident: stop, isolate VM, document, review\nEOF\ncat rules-of-engagement.txt",
          explanation: {
            ar: "قواعد اشتباك شخصية واضحة الحدود.",
            en: "Personal rules of engagement with clear boundaries.",
          },
          expectedOutput:
            "Forbidden: real network/accounts, others' data, malware samples",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: إذن صريح ونطاق يفصلان بحثًا عن جريمة",
            en: "Security: explicit permission and scope separate research from crime",
          },
          body: {
            ar: "نية حسنة ومهارة لا تمنحان إذنًا؛ مالك النظام وحده يمنحه كتابة.",
            en: "Good intent and skill grant no permission; only the system owner grants it in writing.",
          },
        },
      },
      {
        title: {
          ar: "توثيق تجارب يبني معرض أعمال",
          en: "Documenting experiments builds a portfolio",
        },
        paragraphs: {
          ar: [
            "لكل تجربة: هدف وفرضية وبيئة وخطوات ونتيجة ولقطات/سجلات وإصلاح ودرس وخطوة تالية. انشر ملخصات دفاعية بلا بيانات حساسة أو تفاصيل استغلال؛ أصحاب عمل يقدّرون منهجًا موثقًا وحكمًا أخلاقيًا بقدر أدوات يعرفها مرشح.",
            "مشاريع مختبر قوية للمبتدئ: خادم محصن موثق، شبكة مجزأة مختبرة عزلًا، نسخ واستعادة موقوتة، تنبيهات كشف سيناريو، وبلاي بوك استجابة تمرين طاولة.",
          ],
          en: [
            "Per experiment: goal, hypothesis, environment, steps, result, screenshots/logs, fix, lesson, next step. Publish defensive summaries without sensitive data or exploitation detail; employers value documented method and ethical judgment as much as tools a candidate knows.",
            "Strong beginner lab projects: documented hardened server, segmented network with tested isolation, timed backup/restore, scenario detection alerts, and a tabletop-tested response playbook.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > experiment-log.txt <<'EOF'\nGoal: test guest-network isolation\nHypothesis: guest cannot reach server VM\nSteps: ping/connect attempts from client on guest net\nResult: blocked as designed | Fix: none | Lesson: test, don't assume\nEOF\ncat experiment-log.txt",
          explanation: {
            ar: "سجل تجربة بفرضية ونتيجة ودرس.",
            en: "Experiment log with hypothesis, result, lesson.",
          },
          expectedOutput:
            "Result: blocked as designed | Fix: none | Lesson: test, don't assume",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق كأن صاحب عمل سيقرأ",
            en: "Tip: document as if an employer will read",
          },
          body: {
            ar: "منهج واضح وأخلاقيات صريحة ونتائج قابلة تكرار معرض أعمالك الحقيقي.",
            en: "Clear method, explicit ethics, repeatable results are your real portfolio.",
          },
        },
      },
      {
        title: {
          ar: "خريطة الأدوات الملموسة في مختبر مصرح: Kali وNmap وWireshark وBurp وZAP وMetasploit",
          en: "A concrete tool map for an authorized lab: Kali, Nmap, Wireshark, Burp, ZAP, and Metasploit",
        },
        paragraphs: {
          ar: [
            "Kali Linux توزيعة لينكس تجمع أدوات اختبار أمني جاهزة؛ مكانها الصحيح آلة افتراضية معزولة (VirtualBox أو VMware) بشبكة Host-Only لا تصل إلى شبكتك المنزلية ولا إلى الإنترنت إلا عند التحديث المقصود، مع لقطة (Snapshot) قبل كل تجربة تعيدك لنقطة نظيفة. لا تثبّتها نظامًا رئيسيًا على جهازك اليومي، ولا تحمل إليها ملفاتك الشخصية. التحقق من عزل المختبر قبل لمس أي أداة هو أول تمرين: عنوانك يجب أن يكون من نطاق شبكة المختبر، وهدفك آلة ثانية تملكها في الشبكة نفسها.",
            "لكل أداة وظيفة دفاعية واضحة: Nmap لجرد منافذ أصولك وخدماتها، وWireshark لقراءة حزم شبكتك وفهم ما يحدث فعلًا، وBurp Suite وOWASP ZAP وسيطان يعترضان طلبات تطبيق ويب تملكه أو مختبر تدريب محلي لترى الطلب وتعدّله وتعيد إرساله وتتحقق أن ضوابطك تصمد، وMetasploit إطار اختبار اختراق يستخدمه المحترفون المصرح لهم للتحقق أن ثغرة معروفة قابلة للاستغلال فعلًا في بيئة مختبرية — تعلّمه العملي مكانه كورس مختبرات الأمن الأخلاقي بنطاق مكتوب، لا هذا المدخل. القاعدة التي لا تتغير: لا هدف بلا ملكية أو إذن مكتوب، ولا تجربة بلا توثيق.",
          ],
          en: [
            "Kali Linux is a Linux distribution bundling ready-made security testing tools; its right home is an isolated virtual machine (VirtualBox or VMware) on a Host-Only network that reaches neither your home network nor the internet except for deliberate updates, with a snapshot before every experiment to return to a clean point. Do not install it as the main system on your daily machine, and do not carry personal files into it. Verifying lab isolation before touching any tool is the first exercise: your address should be in the lab network range, and your target a second machine you own on that same network.",
            "Each tool has a clear defensive job: Nmap inventories your assets' ports and services; Wireshark reads your network's packets so you understand what really happens; Burp Suite and OWASP ZAP are proxies that intercept requests to a web app you own or a local training lab so you can see a request, modify it, resend it, and verify your controls hold; and Metasploit is a penetration-testing framework authorized professionals use to verify a known flaw is truly exploitable in a lab — its hands-on learning belongs in the Ethical Security Labs course under a written scope, not in this introduction. The unchanging rule: no target without ownership or written permission, and no experiment without documentation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# داخل آلة Kali الافتراضية المعزولة: تحقق من العزل أولًا\nip -brief address\nping -c 2 192.168.56.10",
          explanation: {
            ar: "الأمر الأول يعرض عناوين واجهاتك باختصار؛ تريد عنوانًا من نطاق مختبرك مثل 192.168.56.5 لا عنوان شبكتك المنزلية. الثاني يرسل حزمتي ping إلى آلة الهدف المخبرية التي تملكها ليتأكد أن المختبر يرى بعضه بعضًا فقط.",
            en: "The first command shows your interface addresses briefly; you want a lab-range address such as 192.168.56.5, not your home network's. The second sends two ping packets to the lab target machine you own, confirming the lab sees only itself.",
          },
          expectedOutput:
            "eth0  UP  192.168.56.5/24\n64 bytes from 192.168.56.10: icmp_seq=1 ttl=64 time=0.412 ms\n64 bytes from 192.168.56.10: icmp_seq=2 ttl=64 time=0.389 ms",
        },
        table: {
          title: {
            ar: "قرار: الأداة ووظيفتها الدفاعية وحدّها",
            en: "Decision: the tool, its defensive job, and its boundary",
          },
          headers: {
            ar: ["الأداة", "الوظيفة الدفاعية", "الحد"],
            en: ["Tool", "Defensive job", "Boundary"],
          },
          rows: [
            { cellsAr: ["Nmap", "جرد منافذ وخدمات أصولك", "أصولك أو نطاق مكتوب فقط"], cellsEn: ["Nmap", "Inventory your assets' ports and services", "Your assets or a written scope only"] },
            { cellsAr: ["Wireshark", "قراءة حزم شبكتك وتشخيصها", "حركة أجهزتك ومختبرك فقط"], cellsEn: ["Wireshark", "Read and diagnose your network's packets", "Your devices' and lab's traffic only"] },
            { cellsAr: ["Burp Suite / OWASP ZAP", "اعتراض طلبات تطبيقك واختبار ضوابطه", "تطبيق تملكه أو مختبر محلي"], cellsEn: ["Burp Suite / OWASP ZAP", "Intercept your app's requests and test its controls", "An app you own or a local lab"] },
            { cellsAr: ["Metasploit", "التحقق المصرح أن ثغرة قابلة للاستغلال", "مختبر معزول ونطاق مكتوب، في كورس المختبرات"], cellsEn: ["Metasploit", "Authorized verification that a flaw is exploitable", "Isolated lab and written scope, in the labs course"] },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجارب على شبكة وحسابات حقيقية",
          en: "Mistake: experiments on real network/accounts",
        },
        body: {
          ar: "خطأ واحد يضر عملًا وبيانات؛ مختبر معزول وبيانات وهمية دائمًا.",
          en: "One error harms work/data; isolated lab and dummy data always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فضول بلا إذن يسمى بحث أمن",
          en: "Mistake: curiosity without permission called security research",
        },
        body: {
          ar: "قانون وأخلاق مهنة يطلبان إذن مالك ونطاقًا مكتوبًا.",
          en: "Law and professional ethics require owner permission and written scope.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نشر ثغرة بتفاصيل قبل إصلاحها",
          en: "Mistake: publishing flaw details before a fix",
        },
        body: {
          ar: "تعرض مستخدمين لخطر؛ إفصاح مسؤول ووقت معقول وتوثيق.",
          en: "Exposes users to danger; responsible disclosure, reasonable time, documentation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط مختبر وقواعد اشتباك",
          en: "Exercise: lab diagram and rules of engagement",
        },
        prompt: {
          ar: "صمم مختبرك على ورق أو فعليًا: آلات وشبكة معزولة ولقطات وبيانات وهمية وقواعد اشتباك مكتوبة.",
          en: "Design your lab on paper or actually: VMs, isolated network, snapshots, dummy data, written rules of engagement.",
        },
        requirements: {
          ar: [
            "لا وصول لشبكة حقيقية في التصميم.",
            "ممنوعات وخطوات حادث مكتوبة.",
          ],
          en: [
            "No real-network access in design.",
            "Prohibitions and incident steps written.",
          ],
        },
        hint: {
          ar: "ابدأ بآلتين وشبكة داخلية فقط؛ البساطة أمان.",
          en: "Start with two VMs and internal-only network; simplicity is safety.",
        },
        solution: {
          language: "bash",
          code: "cat > my-lab.txt <<'EOF'\nServer VM + client VM, internal network only\nClean snapshots, dummy data, lab accounts\nScope: these VMs only | Forbidden: real LAN/accounts\nEOF\ncat my-lab.txt",
          explanation: {
            ar: "تصميم معزول بحدود صريحة قبل تنفيذ.",
            en: "Isolated design with explicit boundaries before execution.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة دفاعية موثقة",
          en: "Exercise: documented defensive experiment",
        },
        prompt: {
          ar: "نفذ تجربة تحصين أو عزل أو استعادة في مختبرك ووثق فرضية وخطوات ونتيجة ودرسًا.",
          en: "Run a hardening, isolation, or restore experiment in your lab; document hypothesis, steps, result, lesson.",
        },
        requirements: {
          ar: ["بيئة مختبر/محاكاة آمنة فقط.", "نتيجة قابلة إعادة من توثيقك."],
          en: [
            "Safe lab/simulation environment only.",
            "Result reproducible from your documentation.",
          ],
        },
        hint: {
          ar: "اختبار عزل أو استعادة نسخة بداية ممتازة.",
          en: "Isolation test or backup restore is an excellent start.",
        },
        solution: {
          language: "python",
          code: 'exp = {"goal":"restore test","hypothesis":"backup restores in <10m",\n "result":"restored file+folder in 4m","lesson":"test monthly"}\nfor k,v in exp.items(): print(k,":",v)',
          explanation: {
            ar: "تجربة موثقة تصلح معرض أعمال.",
            en: "Documented experiment fit for a portfolio.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مختبر معزول بلقطات وبيانات وهمية ميدان تعلم آمن.",
      "إذن صريح ونطاق مكتوب يفصلان بحثًا عن جريمة.",
      "تجارب دفاعية موثقة تبني مهارة ومعرض أعمال بلا إيذاء.",
      "لا عينات خبيثة حقيقية لمبتدئ؛ محاكاة ومنصات مصرحة.",
      "إفصاح مسؤول بلا استغلال أو نشر قبل إصلاح.",
    ],
    takeawaysEn: [
      "Isolated lab with snapshots/dummy data is a safe learning field.",
      "Explicit permission and written scope separate research from crime.",
      "Documented defensive experiments build skill/portfolio without harm.",
      "No real malware samples for beginners; simulations/authorized platforms.",
      "Responsible disclosure without exploitation or pre-fix publication.",
    ],
    glossary: [
      {
        term: "Virtual machine",
        definition: {
          ar: "آلة افتراضية معزولة داخل جهازك.",
          en: "Isolated virtual computer inside your device.",
        },
      },
      {
        term: "Snapshot",
        definition: {
          ar: "لقطة حالة تعيد آلة لنقطة نظيفة.",
          en: "State capture returning a VM to a clean point.",
        },
      },
      {
        term: "Rules of engagement",
        definition: {
          ar: "قواعد اشتباك تحدد نطاقًا ومسموحًا وممنوعًا.",
          en: "Scope, allowed, and forbidden definitions.",
        },
      },
      {
        term: "Responsible disclosure",
        definition: {
          ar: "إبلاغ ثغرة لقناة أمن قبل نشر تفاصيل.",
          en: "Reporting a flaw to security channel before publishing detail.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق أنظمة وأساليب مصرح بها صراحة.",
          en: "Explicitly authorized systems and methods.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: حدود مختبر\nlab = {"network":"internal-only","data":"dummy","scope":"my VMs only"}\nprint(lab)',
    quiz: [
      {
        questionAr:
          "تريد تعلم كشف برمجيات خبيثة عمليًا كمبتدئ. الطريق الآمن المشروع؟",
        questionEn:
          "You want practical malware-detection learning as a beginner. Safe legitimate path?",
        optionsAr: [
          "محاكاة وسيناريوهات ومنصات تعليمية مصرحة في مختبر معزول",
          "عينات حقيقية على لابتوب عملك",
          "شبكة شركة صديق بلا إذن",
          "حسابات حقيقية ببيانات عملاء",
        ],
        optionsEn: [
          "Simulations, scenarios, authorized platforms in isolated lab",
          "Real samples on your work laptop",
          "A friend's company network without permission",
          "Real accounts with customer data",
        ],
        answer: 0,
        explanationAr: "عزل ومحاكاة وإذن حدود التعلم الآمن.",
        explanationEn: "Isolation, simulation, permission bound safe learning.",
      },
      {
        questionAr:
          "وجدت ثغرة في خدمة تستخدمها تستطيع رؤية بيانات غيرك. التصرف الأخلاقي؟",
        questionEn:
          "You found a flaw in a service you use exposing others' data. Ethical action?",
        optionsAr: [
          "استغلالها وجمع بيانات إثبات واسعة",
          "توقف وإفصاح مسؤول لقناة أمن بحد أدنى إعادة إنتاج وبلا بيانات مستخدمين",
          "نشر تفاصيل فورًا",
          "بيعها لمن يدفع",
        ],
        optionsEn: [
          "Exploit it collecting wide proof data",
          "Stop and responsibly disclose to security channel with minimal reproduction, no user data",
          "Publish details immediately",
          "Sell it to highest bidder",
        ],
        answer: 1,
        explanationAr: "حماية مستخدمين وإصلاح قبل أي نشر.",
        explanationEn: "Protect users and fix before any publication.",
      },
      {
        questionAr:
          "مدير يطلب مسح ثغرات شبكة عميل شفهيًا بلا نطاق مكتوب. رد مهني؟",
        questionEn:
          "A manager asks verbally to scan a client network with no written scope. Professional response?",
        optionsAr: [
          "البدء فورًا ثقة بالمدير",
          "مسح ليلًا بهدوء",
          "طلب إذن مكتوب محدد نطاق وأوقات واتصالات قبل أي فحص",
          "مسح نصف الشبكة فقط",
        ],
        optionsEn: [
          "Start immediately trusting manager",
          "Scan quietly at night",
          "Require written authorization with scope, times, contacts before any testing",
          "Scan half the network only",
        ],
        answer: 2,
        explanationAr: "إذن مالك مكتوب شرط مهني وقانوني.",
        explanationEn:
          "Written owner authorization is a professional/legal condition.",
      },
      {
        questionAr: "مختبر تجارب متصل بشبكة منزل ومجلدات شخصية مشتركة. الخلل؟",
        questionEn:
          "Experiment lab connected to home network with shared personal folders. The flaw?",
        optionsAr: [
          "لقطات كثيرة",
          "آلات افتراضية بطيئة فقط",
          "أسماء آلات غير جميلة",
          "لا عزل؛ خطأ أو عينة تصل لبيانات وشبكة حقيقية",
        ],
        optionsEn: [
          "Too many snapshots",
          "VMs merely slow",
          "VM names not pretty",
          "No isolation; an error/sample reaches real data/network",
        ],
        answer: 3,
        explanationAr: "العزل جوهر أمان المختبر.",
        explanationEn: "Isolation is the lab's safety core.",
      },
    ],
  },
];
