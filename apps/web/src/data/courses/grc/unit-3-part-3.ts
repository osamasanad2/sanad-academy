import type { CourseLesson } from "@/data/course-types";

export const grcUnit3LessonsPart3: CourseLesson[] = [
  {
    slug: "incident-response-bcp-dr-governance",
    titleAr:
      "حوكمة الحوادث واستمرارية الأعمال والتعافي من الكوارث (Incident, BCP, DR)",
    titleEn: "Incident Governance, Business Continuity, and Disaster Recovery",
    summaryAr:
      "حادث سيبراني سؤال متى لا هل: حوكمة استجابة حوادث وخطة استمرارية أعمال (BCP) وتعافٍ من كوارث (DR) بأهداف زمن ونقطة استعادة وتمرين قبل أزمة. في هذا الدرس تبني خطة استجابة واستمرارية متجر نور: أدوار وتصعيد وتواصل ونسخ واستعادة وبدائل تشغيل يدوية، وتتمرن بمحاكاة طاولة.",
    summaryEn:
      "A cyber incident is a when, not if: incident-response governance, a business continuity plan (BCP), and disaster recovery (DR) with recovery time and point objectives, exercised before crisis. In this lesson you build Noor Store's response and continuity plan: roles, escalation, communication, backup and recovery, manual workarounds, and a tabletop exercise.",
    duration: "85 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
    prerequisitesAr: ["دروس كشف واستجابة CSF ونسخ احتياطي وموردين وخصوصية."],
    prerequisitesEn: [
      "CSF detect/respond, backup, supplier, and privacy lessons.",
    ],
    objectivesAr: [
      "شرح دورة استجابة حادث: تحضير وكشف وتحليل واحتواء واستئصال واستعادة ودروس.",
      "التمييز بين استجابة حادث واستمرارية أعمال وتعافٍ من كوارث.",
      "تعريف RTO وRPO واختيارهما بكلفة وأثر عمل لمتجر نور.",
      "بناء أدوار وتصعيد وتواصل داخلي وخارجي وقانوني عند حادث.",
      "تمرين طاولة بمحاكاة فدية أو توقف مورد وتوثيق دروس وخطط تحسين.",
    ],
    objectivesEn: [
      "Explain the incident-response cycle: prepare, detect, analyze, contain, eradicate, recover, lessons.",
      "Distinguish incident response, business continuity, and disaster recovery.",
      "Define RTO and RPO and choose them by cost and business impact for Noor Store.",
      "Build roles, escalation, and internal/external/legal communication for an incident.",
      "Run a tabletop exercise simulating ransomware or supplier outage, documenting lessons and improvements.",
    ],
    explanationAr: [
      "استجابة الحوادث (Incident Response) إدارة منظمة لحادث أمني من تحضير قبل وقوعه إلى دروس بعده، بروح إرشاد NIST SP 800-61. مراحل عملية: تحضير بخطط وأدوات وأدوار ونسخ مختبرة؛ كشف وتحليل بتأكيد حادث ونطاقه وخطورت؛ احتواء (Containment) يوقف انتشارًا كعزل حساب أو خادم دون تدمير أدلة؛ استئصال (Eradication) يزيل سببًا كبرمجية ضارة وثغرة؛ استعادة (Recovery) تعيد خدمة آمنة بمراقبة مشددة؛ ودروس مستفادة (Lessons Learned) تحسن ضوابط وخططًا. حادث بلا أدوار مسبقة يتحول اجتماع ذعر يقرر فيه أعلى صوت لا أكفأ دور.",
      "استمرارية الأعمال (Business Continuity Plan — BCP) كيف يستمر عمل حيوي أثناء اضطراب: بيع يدوي مؤقت، مورد بديل، تواصل عملاء، أولويات عمليات. التعافي من الكوارث (Disaster Recovery — DR) جانب تقني لإعادة أنظمة وبيانات بعد كارثة. هدف زمن الاستعادة (Recovery Time Objective — RTO) أقصى توقف مقبول: متجر نور موقع بيع RTO أربع ساعات لأن توقف يوم يخسر مبيعات كبيرة. هدف نقطة الاستعادة (Recovery Point Objective — RPO) أقصى بيانات مفقودة مقبولة زمنيًا: نسخ كل ساعة يعني فقد ساعة طلبات كحد أقصى. RTO وRPO أصغر يعني كلفة أعلى؛ اخترهما بأثر عمل وALE لا بطموح تقني.",
      "حوكمة حادث: قائد حادث مسمى يقرر وينسق، ومالكة تقرر قبول مخاطر وتواصلًا كبيرًا، وتقنية تحتوي وتستعيد، وعمليات تدير عملاء وبدائل، ومستشار قانوني عند بيانات شخصية أو بطاقات أو ابتزاز، وتواصل خارجي صادق بلا تخمين أو إخفاء: ما حدث، ما تأثر، ما نفعله، ما يفعله عميل، ومتى تحديث تالٍ. فدية (Ransomware) قرار دفع أو عدمه قانوني وأخلاقي وتشغيلي معقد لا يُرتجل؛ نسخ معزولة مختبرة وبدائل تشغيل تمنحك خيارًا حقيقيًا. تمرين طاولة (Tabletop) نصف سنوي يكشف أرقامًا ناقصة وصلاحيات غامضة قبل أزمة حقيقية.",
    ],
    explanationEn: [
      "Incident response is organized management of a security incident from preparation before it to lessons after, in the spirit of NIST SP 800-61 guidance. Practical phases: preparation with plans, tools, roles, tested backups; detection and analysis confirming incident, scope, severity; containment stopping spread, such as isolating an account or server without destroying evidence; eradication removing cause, such as malware and flaw; recovery restoring safe service under heightened monitoring; and lessons learned improving controls and plans. An incident without preassigned roles becomes a panic meeting decided by the loudest voice, not the most competent role.",
      "A business continuity plan (BCP) is how vital work continues during disruption: temporary manual sales, alternative supplier, customer communication, operation priorities. Disaster recovery (DR) is the technical side of restoring systems and data after disaster. Recovery time objective (RTO) is maximum acceptable downtime: Noor Store's sales website RTO is four hours because a day stopped loses large sales. Recovery point objective (RPO) is maximum acceptable data loss in time: hourly backups mean at most one hour of orders lost. Smaller RTO and RPO mean higher cost; choose them by business impact and ALE, not technical ambition.",
      "Incident governance: a named incident lead decides and coordinates, the owner decides risk acceptance and major communication, technology contains and recovers, operations manages customers and workarounds, legal counsel joins for personal data, cards, or extortion, and external communication is honest without guessing or hiding: what happened, what is affected, what we do, what customers should do, when the next update comes. A ransomware payment decision is legally, ethically, operationally complex and never improvised; isolated tested backups and workarounds give you a real choice. A semiannual tabletop exercise exposes missing numbers and vague authority before a real crisis.",
    ],
    sections: [
      {
        title: {
          ar: "خطة استجابة متجر نور في صفحة أدوار وتصعيد",
          en: "Noor Store response plan on one page: roles and escalation",
        },
        paragraphs: {
          ar: [
            "صفحة خطة: قائد حادث مدير تقنية، نائبه مديرة عمليات، مالكة قرارات كبرى وتواصل، محاسب وموردون حرجون بأرقام تواصل محدثة، مستشار قانوني وبنك وبوابة دفع بقنوات رسمية. مستويات خطورة: حرج توقف بيع أو تسرب بيانات يصعّد مالكة فورًا، وعالٍ حساب إدارة مخترق، ومتوسط محاولات محتواة. خطوات أول ساعة: تأكيد، احتواء، حفظ أدلة، إشعار قائد ومالكة، تقييم بيانات متأثرة، قرار تواصل. خطة مطبوعة ونسخة خارج أنظمة قد تتعطل.",
            "صلاحيات مسبقة تنقذ وقتًا: قائد حادث مخول عزل خادم أو تعطيل حسابات دون انتظار اجتماع، بتوثيق قراراته.",
          ],
          en: [
            "One-page plan: incident lead IT manager, deputy operations manager, owner for major decisions and communication, accountant and critical suppliers with updated contacts, legal counsel, bank, and payment gateway via official channels. Severity levels: critical sales stoppage or data leak escalates to owner immediately, high compromised admin account, medium contained attempts. First-hour steps: confirm, contain, preserve evidence, notify lead and owner, assess affected data, communication decision. Printed plan plus a copy outside systems that may fail.",
            "Preauthorized powers save time: the incident lead may isolate a server or disable accounts without awaiting a meeting, documenting decisions.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# مصفوفة تصعيد حوادث متجر نور: خطورة وقرار وتواصل\nseverity,example,escalate_to,first_action,comms\nCritical,Sales stopped or data leak,Owner immediately,Contain + preserve evidence,Customer notice draft + legal review\nHigh,Admin account compromised,Incident lead + owner,Disable account + reset sessions,Internal alert; assess data\nMedium,Contained phishing attempts,Incident lead,Block sender + remind staff,Weekly report",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة تصعيد. (3) حرج يصعّد مالكة فورًا باحتواء وتواصل قانوني. (4) عالٍ بتعطيل حساب وتقييم بيانات. (5) متوسط محتوى بتقرير أسبوعي؛ خطورة تحدد سرعة وصلاحية وتواصلًا.",
            en: "Line by line: (1) comment. (2) escalation columns. (3) critical escalates to owner immediately with containment and legal communication. (4) high with account disable and data assessment. (5) contained medium via weekly report; severity sets speed, authority, communication.",
          },
          expectedOutput:
            "Escalation matrix ready: critical to owner immediately",
        },
      },
      {
        title: {
          ar: "RTO وRPO بكلفة وأثر لا طموح تقني",
          en: "RTO and RPO by cost and impact, not technical ambition",
        },
        paragraphs: {
          ar: [
            "موقع بيع متجر نور: توقف ساعة يخسر مبيعات تقريبية معروفة من بياناتنا، وRTO أربع ساعات بموازنة كلفة استضافة احتياطية ومراقبة. طلبات: نسخ قاعدة بيانات كل ساعة RPO ساعة، ونسخ يومي كامل معزول ضد فدية. محاسبة: RTO يوم عمل لأن بيعًا يستمر دونها مؤقتًا. كل نظام حيوي بسطر RTO وRPO ومالك وطريقة استعادة وآخر اختبار ناجح؛ هدف بلا اختبار أمنية لا قدرة.",
            "نسخ احتياطي معزول أو غير قابل تعديل (Immutable) يحمي من فدية تشفّر نسخًا متصلة؛ اختبار استعادة دوري يثبت زمنًا فعليًا يقارن RTO.",
          ],
          en: [
            "Noor Store sales website: an hour stopped loses approximate sales known from our data, and a four-hour RTO balances backup-hosting and monitoring cost. Orders: hourly database backup, one-hour RPO, plus a full daily isolated copy against ransomware. Accounting: one-business-day RTO because sales continue temporarily without it. Each vital system with an RTO/RPO row, owner, recovery method, last successful test; an objective without a test is a wish, not capability.",
            "Isolated or immutable backup protects against ransomware encrypting connected copies; periodic restore tests prove actual time against RTO.",
          ],
        },
        table: {
          title: {
            ar: "قرار: RTO وRPO مناسب لهذا النظام؟",
            en: "Decision: fitting RTO and RPO for this system?",
          },
          headers: {
            ar: ["النظام", "RTO / RPO مقترح", "لماذا"],
            en: ["System", "Proposed RTO / RPO", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "موقع بيع متجر نور",
                "RTO 4 ساعات / RPO ساعة",
                "توقف يخسر مبيعات مباشرة كل ساعة",
              ],
              cellsEn: [
                "Noor Store sales website",
                "RTO 4h / RPO 1h",
                "Stoppage loses direct sales hourly",
              ],
            },
            {
              cellsAr: [
                "نظام محاسبة داخلي",
                "RTO يوم عمل / RPO يوم",
                "بيع يستمر مؤقتًا دون محاسبة فورية",
              ],
              cellsEn: [
                "Internal accounting system",
                "RTO 1 business day / RPO 1 day",
                "Sales continue temporarily without instant accounting",
              ],
            },
            {
              cellsAr: [
                "أرشيف تقارير قديمة",
                "RTO أسبوع / RPO أسبوع",
                "لا أثر تشغيلي فوري لغيابه",
              ],
              cellsEn: [
                "Old reports archive",
                "RTO 1 week / RPO 1 week",
                "No immediate operational impact from absence",
              ],
            },
            {
              cellsAr: [
                "بوابة دفع مورد خارجي",
                "بديل ثانٍ خلال ساعات",
                "اعتماد مورد حرج يحتاج بديلًا لا نسخًا عندنا",
              ],
              cellsEn: [
                "External payment gateway",
                "Second alternative within hours",
                "Critical supplier dependency needs alternative, not our backup",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: احتواء دون تدمير أدلة",
            en: "Security: containment without destroying evidence",
          },
          body: {
            ar: "عزل حساب أو خادم يحفظ أدلة لتحقيق وإشعار قانوني؛ حذف عشوائي أو إعادة تثبيت فورية قد يمحو سببًا ونطاق تسرب تحتاجه جهات رسمية وعملاء متأثرون.",
            en: "Isolating an account or server preserves evidence for investigation and legal notification; random deletion or instant reinstall may erase cause and leak scope official bodies and affected customers need.",
          },
        },
      },
      {
        title: {
          ar: "تمرين طاولة: فدية صباح اثنين في متجر نور",
          en: "Tabletop exercise: Monday-morning ransomware at Noor Store",
        },
        paragraphs: {
          ar: [
            "سيناريو نقاشي ساعتين: رسالة فدية وملفات مشفرة وموقع متوقف وعميل يسأل علنًا. أسئلة بترتيب: من قائد حادث؟ ما احتواء أول ساعة؟ هل نسخ معزولة سليمة وآخر استعادة مختبرة؟ ما بيانات متأثرة وإشعارات قانونية وبنك وبوابة؟ بديل بيع يدوي أو مورد؟ تواصل عملاء بصياغة صادقة؟ قرار فدية بمشورة قانونية وأمنية لا ارتجال؟ وثّق قرارات وفجوات بمالكين ومواعيد؛ تمرين بلا فجوات مكتشفة سيناريو سهل أو نقاش غير صادق.",
            "كرر تمرينًا نصف سنويًا بسيناريو مختلف: مورد دفع متوقف، تسرب بيانات، حساب تواصل مخترق. عضلة قرار تُبنى قبل أزمة.",
          ],
          en: [
            "Two-hour discussion scenario: ransom note, encrypted files, website down, a customer asking publicly. Questions in order: who leads? First-hour containment? Are isolated backups clean and last restore tested? What data is affected and what legal, bank, gateway notifications? Manual sales or supplier alternative? Honest customer communication wording? Ransom decision with legal and security advice, not improvisation? Document decisions and gaps with owners and dates; an exercise finding no gaps had an easy scenario or dishonest discussion.",
            "Repeat semiannually with a different scenario: payment supplier down, data leak, social account compromised. Decision muscle builds before crisis.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# حساب كلفة توقف متجر نور لتبرير RTO واستضافة احتياطية\nsales_per_hour = 300      # مبيعات تقريبية بالساعة بالدولار من بيانات المتجر\nrto_hours = 4             # هدف زمن استعادة موقع البيع\nbackup_hosting_year = 2000\noutage_cost_rto = sales_per_hour * rto_hours\nprint(f'cost of {rto_hours}h outage ~= ${outage_cost_rto}')\nprint(f'backup hosting ${backup_hosting_year}/yr vs one day outage ~= ${sales_per_hour*10}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) مبيعات ساعة تقريبية من بيانات. (3) RTO موقع. (4) كلفة استضافة احتياطية سنوية. (5) كلفة توقف بحد RTO. (6-7) مقارنة بسنة استضافة ويوم توقف بيع عشر ساعات؛ قرار استمرارية بمال عمل لا طموح تقني.",
            en: "Line by line: (1) comment. (2) approximate hourly sales from data. (3) website RTO. (4) yearly backup-hosting cost. (5) outage cost at RTO bound. (6-7) compare with a year of hosting and a ten-hour sales day outage; a continuity decision in business money, not technical ambition.",
          },
          expectedOutput:
            "cost of 4h outage ~= $1200\nbackup hosting $2000/yr vs one day outage ~= $3000",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة استجابة تُكتب أثناء حادث أول",
          en: "Mistake: writing the response plan during the first incident",
        },
        body: {
          ar: "أدوار وتصعيد وتواصل وصلاحيات تُقرر بهدوء قبل أزمة وتُتمرّن؛ ارتجال ذعر يضيع احتواء وأدلة وثقة.",
          en: "Roles, escalation, communication, and powers are decided calmly before crisis and exercised; panic improvisation loses containment, evidence, and trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي متصل دائمًا بلا عزل أو اختبار",
          en: "Mistake: always-connected backup with no isolation or testing",
        },
        body: {
          ar: "فدية تشفّر نسخًا متصلة ونسخ غير مختبر قد يفشل استعادة. نسخة معزولة أو غير قابلة تعديل واختبار دوري موثق.",
          en: "Ransomware encrypts connected copies and untested backup may fail restore. An isolated or immutable copy plus documented periodic testing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء حادث عن عملاء متأثرين أملًا بمروره",
          en: "Mistake: hiding an incident from affected customers hoping it passes",
        },
        body: {
          ar: "إخفاء يهدم ثقة وقد يخالف إشعارات قانونية وتعاقدية. تواصل صادق مبكر بمشورة قانونية بما حدث وما يفعله متأثر.",
          en: "Hiding destroys trust and may violate legal and contractual notifications. Early honest communication with legal advice: what happened, what affected people should do.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة استجابة واستمرارية صفحة واحدة",
          en: "Exercise: one-page response and continuity plan",
        },
        prompt: {
          ar: "اكتب خطة متجر نور: أدوار وتصعيد خطورة وخطوات أول ساعة وتواصل داخلي وخارجي وبدائل تشغيل حيوية وأرقام موردين ومستشار قانوني وبنك.",
          en: "Write Noor Store's plan: roles, severity escalation, first-hour steps, internal/external communication, vital-operation workarounds, supplier/legal/bank contacts.",
        },
        requirements: {
          ar: [
            "أدوار مسماة وصلاحيات احتواء مسبقة.",
            "خطوات أول ساعة مرتبة بحفظ أدلة.",
            "بديل تشغيل لكل عملية حيوية.",
          ],
          en: [
            "Named roles and preauthorized containment powers.",
            "Ordered first-hour steps preserving evidence.",
            "Workaround for every vital operation.",
          ],
        },
        hint: {
          ar: "خطة تُقرأ في ذعر يجب أن تكون صفحة واضحة لا مجلدًا.",
          en: "A plan read in panic must be one clear page, not a binder.",
        },
        solution: {
          language: "markdown",
          code: "Incident lead: IT Manager (may isolate server/disable accounts). Owner: major decisions + customer comms.\nFirst hour: confirm -> contain -> preserve evidence -> notify owner -> assess data -> comms decision.\nWorkarounds: manual order form + second payment gateway + shipping courier B.",
          explanation: {
            ar: "هيكل خطة قابل تنفيذ؛ أكمل تصعيدًا وتواصلًا وأرقامًا محدثة ونسخة مطبوعة.",
            en: "An executable plan structure; complete escalation, communication, updated contacts, printed copy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تمرين طاولة وتقرير دروس",
          en: "Exercise: tabletop exercise and lessons report",
        },
        prompt: {
          ar: "شغّل تمرين طاولة بساعة على سيناريو توقف بوابة دفع يوم ذروة، ووثق قرارات وفجوات مكتشفة وخطة تحسين بمالكين ومواعيد ومؤشرات إغلاق.",
          en: "Run a one-hour tabletop on a peak-day payment-gateway outage scenario; document decisions, discovered gaps, and an improvement plan with owners, dates, closure indicators.",
        },
        requirements: {
          ar: [
            "سيناريو بقرارات موقوتة لا نقاش عام.",
            "فجوات حقيقية مكتشفة بلا تجميل.",
            "تحسينات بمالك وموعد ودليل إغلاق.",
          ],
          en: [
            "Scenario with timed decisions, not general discussion.",
            "Real gaps discovered without beautifying.",
            "Improvements with owner, date, closure evidence.",
          ],
        },
        hint: {
          ar: "اسأل كل عشر دقائق: من يقرر الآن وبأي معلومة وصلاحية؟",
          en: "Ask every ten minutes: who decides now, with what information and authority?",
        },
        solution: {
          language: "markdown",
          code: "Scenario: gateway down peak day 10:00. Decisions: activate second gateway 10:20; customer notice 10:40.\nGaps: second gateway credentials untested; owner phone outdated in plan.\nImprovements: test second gateway monthly (Finance, 2 weeks); update contacts quarterly (Ops).",
          explanation: {
            ar: "تمرين يكشف فجوات عملية رخيصة الإصلاح قبل أزمة حقيقية مكلفة.",
            en: "An exercise exposing practical gaps cheap to fix before an expensive real crisis.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استجابة حادث دورة تحضير لاحتواء لاستعادة لدروس، بأدوار وصلاحيات مسبقة.",
      "BCP استمرار عمل حيوي وDR إعادة أنظمة، وRTO/RPO بكلفة وأثر عمل.",
      "نسخ معزولة مختبرة وبدائل تشغيل تمنح خيارًا حقيقيًا عند فدية أو توقف.",
      "تواصل صادق مبكر بمشورة قانونية وتمرين طاولة نصف سنوي بفجوات موثقة.",
    ],
    takeawaysEn: [
      "Incident response cycles prepare to contain to recover to lessons, with preassigned roles and powers.",
      "BCP continues vital work, DR restores systems; RTO/RPO by cost and business impact.",
      "Isolated tested backups and workarounds give a real choice at ransomware or outage.",
      "Early honest communication with legal advice; semiannual tabletop with documented gaps.",
    ],
    glossary: [
      {
        term: "Incident response",
        termAr: "استجابة الحوادث",
        definition: {
          ar: "إدارة منظمة لحادث أمني تحضيرًا وكشفًا واحتواء واستئصالًا واستعادة ودروسًا.",
          en: "Organized security-incident management: prepare, detect, contain, eradicate, recover, lessons.",
        },
      },
      {
        term: "Business continuity (BCP)",
        termAr: "استمرارية الأعمال",
        definition: {
          ar: "خطة استمرار عمليات حيوية أثناء اضطراب ببدائل وأولويات وتواصل عملاء.",
          en: "Plan for vital operations continuing during disruption via workarounds, priorities, customer communication.",
        },
      },
      {
        term: "Disaster recovery (DR)",
        termAr: "التعافي من الكوارث",
        definition: {
          ar: "جانب تقني لإعادة أنظمة وبيانات بعد كارثة بطرق واختبارات استعادة موثقة.",
          en: "Technical side of restoring systems and data after disaster with documented recovery methods and tests.",
        },
      },
      {
        term: "RTO",
        termAr: "هدف زمن الاستعادة",
        definition: {
          ar: "أقصى توقف مقبول لنظام حيوي يختار بأثر عمل وكلفة قدرة استعادة.",
          en: "Maximum acceptable downtime for a vital system, chosen by business impact and recovery-capability cost.",
        },
      },
      {
        term: "RPO",
        termAr: "هدف نقطة الاستعادة",
        definition: {
          ar: "أقصى فقد بيانات مقبول زمنيًا يحدد تكرار نسخ احتياطي وعزله واختباره.",
          en: "Maximum acceptable data loss in time, setting backup frequency, isolation, and testing.",
        },
      },
    ],
    code: "# استمرارية متجر نور\nprint('RTO website 4h | RPO orders 1h | tabletop semiannual')",
    quiz: [
      {
        questionAr: "أول ساعة حادث تسرب مشتبه: ترتيب مهني صحيح؟",
        questionEn:
          "First hour of a suspected leak incident: correct professional order?",
        optionsAr: [
          "تأكيد واحتواء وحفظ أدلة وإشعار قائد ومالكة وتقييم بيانات",
          "إعلان عام فوري بتخمينات قبل أي تأكيد",
          "حذف أنظمة متأثرة وإعادة تثبيتها فورًا بلا توثيق، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "انتظار يوم كامل لمعرفة إن تكرر الحادث",
        ],
        optionsEn: [
          "Confirm, contain, preserve evidence, notify lead and owner, assess data",
          "Immediate public announcement with guesses before confirmation",
          "Delete affected systems and reinstall immediately undocumented, because the general appearance seems reassuring enough and needs no further verification",
          "Wait a full day to see whether the incident repeats",
        ],
        answer: 0,
        explanationAr:
          "احتواء وحفظ أدلة وتصعيد وتقييم قبل تواصل مدروس بمشورة مناسبة.",
        explanationEn:
          "Containment, evidence preservation, escalation, assessment before considered communication with suitable advice.",
      },
      {
        questionAr: "نسخ كل ساعة وهدف فقد طلبات ساعة كحد أقصى. هذا تعريف؟",
        questionEn:
          "Hourly backups and at most one hour of orders lost. This defines?",
        optionsAr: [
          "هدف زمن الاستعادة RTO لتوقف نظام",
          "هدف نقطة الاستعادة RPO لفقد بيانات زمنيًا",
          "شهية مخاطر مالكة متجر عامة سنويًا",
          "مؤشر خطر قائد لمحاولات دخول فاشلة، مع تأجيل أي إجراء آخر متعلق بالموضوع إلى أجل غير مسمى تمامًا",
        ],
        optionsEn: [
          "Recovery time objective RTO for system downtime",
          "Recovery point objective RPO for data loss in time",
          "Store owner's general yearly risk appetite",
          "Leading risk indicator for failed login attempts, while postponing any other related action indefinitely and without a defined owner",
        ],
        answer: 1,
        explanationAr:
          "RPO فقد بيانات مقبول زمنيًا؛ RTO توقف مقبول حتى استعادة خدمة.",
        explanationEn:
          "RPO is acceptable data loss in time; RTO is acceptable downtime until service recovery.",
      },
      {
        questionAr: "بيع يدوي مؤقت ومورد بديل أثناء توقف نظام. أي خطة؟",
        questionEn:
          "Temporary manual sales and alternative supplier during system outage. Which plan?",
        optionsAr: [
          "تعافٍ تقني DR لإعادة خادم وبيانات",
          "تدقيق داخلي لعينات ضوابط وصول ربع سنوية، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "استمرارية أعمال BCP لعمليات حيوية أثناء اضطراب",
          "تصنيف بيانات لأربع درجات حساسية مختلفة",
        ],
        optionsEn: [
          "Technical DR restoring server and data",
          "Internal audit sampling quarterly access controls, relying on that alone without any further review or additional supporting evidence",
          "Business continuity BCP for vital operations during disruption",
          "Data classification into four sensitivity levels",
        ],
        answer: 2,
        explanationAr: "BCP استمرار عمل ببدائل؛ DR إعادة أنظمة وبيانات تقنيًا.",
        explanationEn:
          "BCP continues work via workarounds; DR technically restores systems and data.",
      },
      {
        questionAr: "نسخ احتياطي متصل دائمًا ولم يُختبر استعادته أبدًا. الحكم؟",
        questionEn: "Always-connected backup, restore never tested. Verdict?",
        optionsAr: [
          "قدرة استعادة مثبتة تكفي لأي فدية",
          "أفضل من نسخة معزولة لأنها أحدث دائمًا",
          "يلغي حاجة خطة استجابة واستمرارية كليًا",
          "أمنية لا قدرة: فدية قد تشفّره واستعادة قد تفشل",
        ],
        optionsEn: [
          "Proven recovery capability sufficing for any ransomware",
          "Better than an isolated copy because always newest",
          "Eliminates need for response and continuity plans entirely",
          "A wish, not capability: ransomware may encrypt it, restore may fail",
        ],
        answer: 3,
        explanationAr:
          "عزل أو عدم قابلية تعديل واختبار استعادة موثق يصنعان قدرة حقيقية.",
        explanationEn:
          "Isolation or immutability plus documented restore testing make real capability.",
      },
    ],
  },
  {
    slug: "capstone-mini-isms",
    titleAr: "المشروع الختامي: نظام إدارة أمن معلومات مدمج لشركة خيالية",
    titleEn:
      "Capstone: A Mini Information Security Management System for a Fictional Company",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في حزمة ISMS مدمجة لمتجر نور أو شركة خيالية تختارها: نطاق وسياسات وسجل مخاطر وبيان قابلية تطبيق وخريطة ضوابط وملف CSF وخطة تدقيق ومؤشرات واستمرارية وتقرير إدارة. معايير تقييم مئة نقطة مفصلة، ومراجعة ترابط شاملة، وخطة تسعين يومًا تالية.",
    summaryEn:
      "A capstone assembling the whole course into a mini-ISMS pack for Noor Store or a fictional company you choose: scope, policies, risk register, Statement of Applicability, control map, CSF profile, audit plan, metrics, continuity, and management report. A detailed 100-point rubric, full connectedness review, and a next-ninety-days plan.",
    duration: "240 دقيقة",
    source: "https://www.iso.org/standard/27001",
    prerequisitesAr: ["الكورس كله ومشاريع الوحدات الثلاث ومخرجاتها المؤرخة."],
    prerequisitesEn: [
      "The whole course and all three unit projects with dated outputs.",
    ],
    objectivesAr: [
      "تجميع حزمة ISMS مترابطة: نطاق وسياسات ومخاطر وضوابط وأدلة ومؤشرات.",
      "إثبات ترابط متبادل بين أصول ومخاطر وضوابط وSoA وفجوات وقرارات.",
      "عرض تقرير إدارة نهائي بقرارات موارد وخطة تسعين يومًا تالية.",
      "تقييم ذاتي بمعايير مئة نقطة ومراجعة بعيون مدقق وعميل ومالكة.",
      "تحديد حدود الحزمة بصدق: ما ينقص لشهادة أو تقرير رسمي لاحقًا.",
    ],
    objectivesEn: [
      "Assemble a connected ISMS pack: scope, policies, risks, controls, evidence, metrics.",
      "Prove cross-connectedness among assets, risks, controls, SoA, gaps, decisions.",
      "Present a final management report with resource decisions and next-ninety-days plan.",
      "Self-assess with a 100-point rubric, reviewing as auditor, customer, and owner.",
      "State the pack's limits honestly: what a later formal certificate or report still needs.",
    ],
    explanationAr: [
      "المشروع الختامي ليس إعادة كتابة دروس؛ هو إثبات أن قطع الكورس تعمل منظومة واحدة لشركة خيالية — متجر نور أو شركة تختارها بحجم مشابه. حزمة مطلوبة: نطاق ISMS وسياسة أمن صفحة وسياسات موضوعية مختصرة، جرد أصول وتصنيف بيانات، سجل مخاطر عشرة على الأقل مقيّمة ومعالجة بمالكين ومواعيد، جدول ربط ضوابط عبر أطر ذات صلة وبيان قابلية تطبيق SoA بأسباب، ملف CSF حالي ومستهدف، سجل موردين مصنف وبنود عقود حرجة، سجل معالجة خصوصية وإشعار، خطة تدقيق وأدلة وسجل ملاحظات، لوحة مؤشرات وKRIs بعتبات، خطة استجابة واستمرارية RTO/RPO وتمرين طاولة موثق، وتقرير إدارة نهائي بقرارات وخطة تسعين يومًا.",
      "الترابط معيار النجاح الأول: كل خطر يمس أصلًا مجرودًا، وكل ضابط يخفض خطرًا أو يفرضه عقد وقانون، وكل سبب SoA من خطر أو نشاط، وكل فجوة CSF بخطة ممولة أو قبول موثق، وكل مؤشر يراقب ضابطًا أو خطرًا أحمر، وكل ملاحظة تدقيق بخطة إغلاق، وكل مورد حرج ببديل وخروج. فحص متبادل ببرنامج أو جدول يكشف ضوابط زخرفية ومخاطر عارية وفجوات صامتة. حزمة جميلة متناقضة أخطر من حزمة بسيطة متسقة لأنها توهم ثقة لا تستحقها.",
      "معايير تقييم مئة نقطة: نطاق وسياسات وحوكمة 10، أصول وتصنيف وخصوصية 10، سجل مخاطر وتقييم ومعالجات 20، ضوابط وربط وSoA وملف CSF 20، موردون وعقود وخروج 10، تدقيق وأدلة وملاحظات 10، مؤشرات وتقارير قرار 10، استجابة واستمرارية وتمرين 5، عرض وترابط وحدود صادقة وخطة تسعين يومًا 5. حدود بصدق: حزمة تعليمية مدمجة لا شهادة ISO ولا تقرير SOC 2 ولا تحقق PCI رسمي؛ طريقها لاحقًا تقييم جاهزية وتشغيل أدلة عبر فترة ومدقق مؤهل بحسب سوقك. اختم بعرض عشر دقائق كأن مالكة وعميلًا كبيرًا ومدققًا يسألونك.",
    ],
    explanationEn: [
      "The capstone is not rewriting lessons; it proves the course pieces work as one system for a fictional company — Noor Store or a similar-sized company you choose. Required pack: ISMS scope, one-page security policy and short topical policies, asset inventory and data classification, a risk register of at least ten assessed treated risks with owners and dates, control mapping across relevant frameworks and an SoA with reasons, CSF current/target profile, tiered supplier register with critical contract clauses, privacy processing record and notice, audit plan with evidence and findings register, metrics/KRI dashboard with thresholds, response and continuity plan with RTO/RPO and documented tabletop, and a final management report with decisions and a ninety-day plan.",
      "Connectedness is the first success criterion: every risk touches an inventoried asset, every control reduces a risk or is imposed by contract/law, every SoA reason comes from a risk or activity, every CSF gap has a funded plan or documented acceptance, every metric watches a control or red risk, every audit finding has a closure plan, every critical supplier has alternative and exit. A cross-check by program or table exposes decorative controls, naked risks, silent gaps. A beautiful contradictory pack is more dangerous than a simple consistent one because it feigns unearned trust.",
      "100-point rubric: scope, policies, governance 10; assets, classification, privacy 10; risk register, assessment, treatments 20; controls, mapping, SoA, CSF profile 20; suppliers, contracts, exit 10; audit, evidence, findings 10; metrics and decision reporting 10; response, continuity, exercise 5; presentation, connectedness, honest limits, ninety-day plan 5. Honest limits: an educational mini-pack is not an ISO certificate, SOC 2 report, or official PCI validation; its later path is readiness assessment, operating evidence over a period, and a qualified auditor per your market. Finish with a ten-minute presentation as if owner, large customer, and auditor question you.",
    ],
    sections: [
      {
        title: {
          ar: "خطة تجميع الحزمة من مخرجات وحداتك المؤرخة",
          en: "Assembling the pack from your dated unit outputs",
        },
        paragraphs: {
          ar: [
            "(1) اجمع مخرجات مشاريع الوحدات وحدّثها لنسخة واحدة مؤرخة بمصدر حقيقة واحد للضوابط. (2) شغّل فحص ترابط متبادل وصحح ضوابط بلا خطر ومخاطر بلا ضابط وفجوات بلا تمويل أو قبول. (3) أضف قطع وحدة ثالثة: خصوصية وموردون وتدقيق ومؤشرات واستمرارية وتمرين. (4) اكتب تقرير إدارة نهائيًا من الحزمة نفسها بقرارات وخطة تسعين يومًا. (5) قيّم ذاتيًا بمعايير مئة نقطة ووثّق حدودًا ونواقص بصدق.",
            "هيكل مجلد واضح بفهرس صفحة: كل وثيقة برقم وإصدار ومالك وتاريخ مراجعة وتصنيف سرية؛ حزمة لا تُوجد وثائقها لا تُدقق.",
          ],
          en: [
            "(1) Gather unit-project outputs and update them into one dated version with a single controls source of truth. (2) Run the cross-connectedness check and fix controls without risk, risks without control, gaps without funding or acceptance. (3) Add unit-three pieces: privacy, suppliers, audit, metrics, continuity, exercise. (4) Write the final management report from the pack itself with decisions and ninety-day plan. (5) Self-assess with the 100-point rubric and document limits and gaps honestly.",
            "A clear folder structure with a one-page index: every document with id, version, owner, review date, confidentiality classification; a pack whose documents cannot be found cannot be audited.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# فهرس حزمة ISMS المدمجة لمتجر نور: وثيقة وإصدار ومالك ومراجعة\nid,document,version,owner,review,classification\nDOC-01,ISMS scope + security policy,1.0,IT Manager,Yearly,Internal\nDOC-02,Asset inventory + data classification,1.2,Operations Manager,Quarterly,Confidential\nDOC-03,Risk register + treatments,1.3,IT Manager,Monthly,Confidential\nDOC-04,Control map + SoA + CSF profile,1.1,IT Manager,Quarterly,Confidential",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة فهرس. (3) نطاق وسياسة بمراجعة سنوية. (4) أصول وتصنيف سري ربع سنوي. (5) سجل مخاطر سري شهري. (6) خريطة وSoA وCSF؛ أكمل فهرس بقية وثائق الحزمة بنفس الانضباط.",
            en: "Line by line: (1) comment. (2) index columns. (3) scope and policy, yearly review. (4) confidential assets and classification, quarterly. (5) confidential monthly risk register. (6) map, SoA, CSF; complete the pack index with the same discipline.",
          },
          expectedOutput:
            "Pack index started: 4 documents versioned with owners",
        },
      },
      {
        title: {
          ar: "معايير تقييم مئة نقطة ومراجعة ثلاث عيون",
          en: "100-point rubric and three-eye review",
        },
        paragraphs: {
          ar: [
            "قيّم حزمتك بمعايير الدرس وامنح نقاطًا بأدلة لا انطباع: أين سطر يثبت كل معيار؟ ثم راجع بثلاث عيون: مدقق يسأل عينات فترة وأدلة طبيعية وملاحظات مغلقة بدليل؛ عميل كبير يسأل نطاقًا واستثناءات وضوابط مكملة وحوادث وإشعارًا؛ مالكة تسأل أعلى مخاطر متبقية وكلفة قرارات وخطة تسعين يومًا بلغة عمل. أسئلة لا تستطيع حزمتك إجابتها فجوات تحسين موثقة لا عيوب تخفى.",
            "درجة ذاتية صادقة 75 بخطة تحسين أثمن مهنيًا من 100 مدعاة بلا أدلة؛ GRC ثقة موثقة لا تسويق ذاتي.",
          ],
          en: [
            "Assess your pack with the lesson rubric, awarding points by evidence not impression: where is the line proving each criterion? Then review with three eyes: an auditor asks period samples, natural evidence, findings closed with proof; a large customer asks scope, exceptions, complementary controls, incidents and notification; the owner asks top residual risks, decision costs, ninety-day plan in business language. Questions your pack cannot answer are documented improvement gaps, not flaws to hide.",
            "An honest self-score of 75 with an improvement plan is professionally worth more than a claimed 100 without evidence; GRC is documented trust, not self-marketing.",
          ],
        },
        table: {
          title: {
            ar: "معايير تقييم المشروع الختامي من مئة نقطة",
            en: "Capstone rubric out of 100 points",
          },
          headers: {
            ar: ["المكوّن", "النقاط", "علامة جودة"],
            en: ["Component", "Points", "Quality mark"],
          },
          rows: [
            {
              cellsAr: [
                "نطاق وسياسات وحوكمة",
                "10",
                "مالكون واعتماد ومراجعة واستثناءات مؤقتة",
              ],
              cellsEn: [
                "Scope, policies, governance",
                "10",
                "Owners, approval, review, temporary exceptions",
              ],
            },
            {
              cellsAr: [
                "أصول وتصنيف وخصوصية",
                "10",
                "جرد حي وسجل معالجة وإشعار مطابق",
              ],
              cellsEn: [
                "Assets, classification, privacy",
                "10",
                "Living inventory, processing record, matching notice",
              ],
            },
            {
              cellsAr: [
                "سجل مخاطر وتقييم ومعالجات",
                "20",
                "سبب وحدث وأثر ودرجات معللة وخطط إغلاق",
              ],
              cellsEn: [
                "Risk register, assessment, treatments",
                "20",
                "Cause-event-impact, reasoned scores, closure plans",
              ],
            },
            {
              cellsAr: [
                "ضوابط وربط وSoA وCSF",
                "20",
                "دليل واحد وتغطية صادقة وفجوات مرتبة",
              ],
              cellsEn: [
                "Controls, mapping, SoA, CSF",
                "20",
                "One evidence, honest coverage, ranked gaps",
              ],
            },
            {
              cellsAr: [
                "موردون وتدقيق ومؤشرات واستمرارية وعرض",
                "40",
                "خروج وأدلة فترة وعتبات وتمرين وقرارات تسعين يومًا",
              ],
              cellsEn: [
                "Suppliers, audit, metrics, continuity, presentation",
                "40",
                "Exit, period evidence, thresholds, exercise, ninety-day decisions",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حدود الحزمة التعليمية بصدق",
            en: "Note: honest limits of the educational pack",
          },
          body: {
            ar: "حزمة ختامية مدمجة لا تمنح شهادة ISO ولا تقرير SOC 2 ولا تحقق PCI رسميًا؛ تلك تحتاج تشغيل أدلة عبر فترة ومدققًا أو مقيّمًا مؤهلًا ونطاقًا رسميًا بحسب سوقك وقانونك.",
            en: "A mini capstone pack grants no ISO certificate, SOC 2 report, or official PCI validation; those need operating evidence over a period, a qualified auditor or assessor, and formal scope per your market and law.",
          },
        },
      },
      {
        title: {
          ar: "خطة تسعين يومًا تالية وعرض عشر دقائق",
          en: "Next-ninety-days plan and ten-minute presentation",
        },
        paragraphs: {
          ar: [
            "خطة تسعين يومًا بثلاث موجات: أيام 1-30 إغلاق فجوات حمراء رخيصة وتنبيهات وخطة استجابة وتمرين؛ 31-60 أدلة تشغيل ومؤشرات شهرية ومراجعة موردين حرجين وتدقيق داخلي؛ 61-90 مراجعة إدارة وقرار إثبات رسمي بحسب سوق وتقييم جاهزية إن لزم. كل بند بمالك وموعد وكلفة ومؤشر إغلاق. عرض عشر دقائق: شركة ونطاق، أعلى مخاطر، ضوابط وأدلة، فجوات وقرارات، حدود صادقة وخطة تالية؛ أسئلة جمهورك تكشف ما يحتاج توضيحًا في حزمتك.",
            "بعد تسعين يومًا دورة ISMS تستمر: تقرير شهري ومراجعة ربع سنوية وتدقيق ومراجعة إدارة وتحسين؛ منظومة حية لا مشروع تخرج يُنسى.",
          ],
          en: [
            "Ninety-day plan in three waves: days 1–30 close cheap red gaps, alerting, response plan, exercise; 31–60 operating evidence, monthly metrics, critical-supplier review, internal audit; 61–90 management review, formal-proof decision by market, readiness assessment if needed. Each item with owner, date, cost, closure indicator. Ten-minute presentation: company and scope, top risks, controls and evidence, gaps and decisions, honest limits and next plan; audience questions reveal what your pack must clarify.",
            "After ninety days the ISMS cycle continues: monthly report, quarterly review, audit, management review, improvement; a living system, not a graduation project forgotten.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تقييم ذاتي ختامي بمعايير مئة نقطة: نقاط بأدلة لا انطباع\nrubric = {\n    'scope_policies': (8, 10),\n    'assets_privacy': (8, 10),\n    'risk_register': (17, 20),\n    'controls_soa_csf': (16, 20),\n    'suppliers_audit_metrics_continuity': (32, 40),\n}\ntotal = sum(got for got, _ in rubric.values())\nmaximum = sum(mx for _, mx in rubric.values())\nprint(f'self-assessment: {total}/{maximum}')\nfor name, (got, mx) in rubric.items():\n    if got < mx:\n        print(f'improve {name}: {got}/{mx}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-8) معايير بنقاط مستحقة وقصوى بأدلة. (9-10) مجموعان. (11) طباعة درجة ذاتية صادقة. (12-14) طباعة مجالات تحسين؛ درجة 81 بخطة تحسين أثمن من 100 مدعاة.",
            en: "Line by line: (1) comment. (2-8) rubric criteria with earned and maximum points by evidence. (9-10) totals. (11) print honest self-score. (12-14) print improvement areas; an 81 with improvement plan beats a claimed 100.",
          },
          expectedOutput:
            "self-assessment: 81/100\nimprove scope_policies: 8/10\nimprove assets_privacy: 8/10\nimprove risk_register: 17/20\nimprove controls_soa_csf: 16/20\nimprove suppliers_audit_metrics_continuity: 32/40",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حزمة جميلة متناقضة توهم ثقة",
          en: "Mistake: a beautiful contradictory pack feigning trust",
        },
        body: {
          ar: "ترابط متبادل قبل تجميل: ضابط بلا خطر وخطر بلا ضابط وفجوة صامتة عيوب جوهرية لا شكلية.",
          en: "Cross-connectedness before beautifying: control without risk, risk without control, silent gap are core flaws, not cosmetic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء شهادة أو تقرير رسمي من مشروع تعليمي",
          en: "Mistake: claiming a certificate or official report from an educational project",
        },
        body: {
          ar: "حزمة مدمجة أساس جاهزية لا إثبات رسمي؛ تشغيل فترة ومدقق مؤهل ونطاق رسمي طريق لاحق بصدق.",
          en: "A mini pack is readiness foundation, not official proof; period operation, qualified auditor, formal scope are the honest later path.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنهاء مشروع بلا خطة تسعين يومًا تالية",
          en: "Mistake: ending the project with no next-ninety-days plan",
        },
        body: {
          ar: "ISMS منظومة حية بدورة شهرية وربع سنوية؛ خطة تالية بمالكين ومواعيد تحول مشروعًا لبرنامج مستمر.",
          en: "The ISMS is a living monthly/quarterly system; a next plan with owners and dates turns a project into a continuing program.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين ختامي: فحص ترابط شامل وتصحيح",
          en: "Capstone exercise: full connectedness check and correction",
        },
        prompt: {
          ar: "شغّل فحصًا متبادلًا على حزمتك: ضوابط بلا خطر أو متطلب، مخاطر حمراء بلا ضابط أو قبول، فجوات بلا تمويل أو قرار، مؤشرات بلا ضابط أو خطر، ووثق تصحيح كل نتيجة.",
          en: "Run a cross-check on your pack: controls without risk/requirement, red risks without control/acceptance, gaps without funding/decision, metrics without control/risk; document each correction.",
        },
        requirements: {
          ar: [
            "فحص بأربعة اتجاهات ترابط على الأقل.",
            "كل نتيجة مصححة أو مقبولة بقرار موثق.",
            "لا فجوة صامتة متبقية بلا مالك وموعد.",
          ],
          en: [
            "Check in at least four connectedness directions.",
            "Every result corrected or accepted by documented decision.",
            "No silent gap left without owner and date.",
          ],
        },
        hint: {
          ar: "برنامج فحص الدرس أو جدول مقارنة أرقام مخاطر وضوابط.",
          en: "The lesson check program or a risk/control id comparison table.",
        },
        solution: {
          language: "python",
          code: "controls={'CTRL-01':'R-01','CTRL-02':'R-05','CTRL-12':''}\nrisks={'R-01':'CTRL-01','R-05':'CTRL-02','R-07':'acceptance signed'}\nfor c,r in controls.items():\n    print(c, 'OK' if r else 'FIX: link risk or remove')\nfor r,c in risks.items():\n    print(r, 'OK' if c else 'FIX: control or acceptance')",
          explanation: {
            ar: "فحص بسيط يكشف زخرفة وعريًا؛ وسّعه لمؤشرات وفجوات وموردين حرجين.",
            en: "A simple check exposing decoration and nakedness; expand it to metrics, gaps, critical suppliers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين ختامي: عرض إدارة عشر دقائق وخطة تسعين يومًا",
          en: "Capstone exercise: ten-minute management presentation and ninety-day plan",
        },
        prompt: {
          ar: "اكتب عرضًا من عشر شرائح أو فقرات: شركة ونطاق وأعلى مخاطر وضوابط وأدلة وفجوات وقرارات وحدود صادقة، وخطة تسعين يومًا بثلاث موجات ومالكين وكلفة ومؤشرات إغلاق.",
          en: "Write a ten-slide or ten-paragraph presentation: company, scope, top risks, controls and evidence, gaps and decisions, honest limits, plus a ninety-day plan in three waves with owners, cost, closure indicators.",
        },
        requirements: {
          ar: [
            "عرض بلغة عمل وقرارات لا مراجع بنود.",
            "حدود حزمة صادقة بلا ادعاء إثبات رسمي.",
            "خطة موجات بمالك وموعد وكلفة وإغلاق.",
          ],
          en: [
            "Business-language presentation with decisions, not item references.",
            "Honest pack limits, no official-proof claim.",
            "Wave plan with owner, date, cost, closure.",
          ],
        },
        hint: {
          ar: "جمهورك مالكة وعميل ومدقق معًا؛ أجب أسئلتهم الثلاثة.",
          en: "Your audience is owner, customer, and auditor together; answer all three questions.",
        },
        solution: {
          language: "markdown",
          code: "Days 1-30: close cheap red gaps, alerting, response plan + tabletop (IT Manager).\nDays 31-60: operating evidence, monthly metrics, critical supplier review, internal audit.\nDays 61-90: management review; decide formal proof by market; readiness assessment if needed.",
          explanation: {
            ar: "ثلاث موجات واقعية بمالكين؛ أضف كلفة ومؤشر إغلاق لكل موجة وعرضًا كاملًا.",
            en: "Three realistic waves with owners; add cost and closure indicator per wave and the full presentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حزمة ISMS مدمجة مترابطة من نطاق لسياسات لمخاطر لضوابط لأدلة لقرارات.",
      "ترابط متبادل معيار نجاح أول؛ حزمة متناقضة توهم ثقة خطيرة.",
      "تقييم مئة نقطة بأدلة ومراجعة مدقق وعميل ومالكة وحدود صادقة.",
      "خطة تسعين يومًا ودورة حية شهرية وربع سنوية بعد مشروع ختامي.",
    ],
    takeawaysEn: [
      "A connected mini-ISMS pack from scope to policies to risks to controls to evidence to decisions.",
      "Cross-connectedness is the first success criterion; a contradictory pack feigns dangerous trust.",
      "100-point evidence-based assessment, auditor/customer/owner review, honest limits.",
      "A ninety-day plan and living monthly/quarterly cycle after the capstone.",
    ],
    glossary: [
      {
        term: "Mini-ISMS pack",
        termAr: "حزمة ISMS مدمجة",
        definition: {
          ar: "وثائق مترابطة بنطاق وسياسات ومخاطر وضوابط وأدلة ومؤشرات لشركة صغيرة.",
          en: "Connected documents with scope, policies, risks, controls, evidence, metrics for a small company.",
        },
      },
      {
        term: "Connectedness check",
        termAr: "فحص الترابط المتبادل",
        definition: {
          ar: "مقارنة أصول ومخاطر وضوابط وفجوات ومؤشرات لكشف زخرفة وعري وصمت.",
          en: "Comparing assets, risks, controls, gaps, metrics to expose decoration, nakedness, silence.",
        },
      },
      {
        term: "Rubric",
        termAr: "معايير تقييم بأوزان",
        definition: {
          ar: "نقاط موزعة بمكونات وعلامات جودة تمنح بأدلة لا انطباع عام.",
          en: "Points distributed by components and quality marks, awarded by evidence not general impression.",
        },
      },
      {
        term: "Readiness assessment",
        termAr: "تقييم الجاهزية",
        definition: {
          ar: "فحص فجوات قبل إثبات رسمي لإصلاح ضوابط وتشغيل أدلة عبر فترة كافية.",
          en: "Gap check before formal proof to fix controls and operate evidence over a sufficient period.",
        },
      },
      {
        term: "Ninety-day plan",
        termAr: "خطة تسعين يومًا",
        definition: {
          ar: "موجات تحسين بمالكين ومواعيد وكلفة ومؤشرات إغلاق بعد مشروع ختامي.",
          en: "Improvement waves with owners, dates, cost, closure indicators after the capstone.",
        },
      },
    ],
    code: "# مشروع ختامي GRC\nprint('mini-ISMS pack: connected, evidenced, honest limits')",
    quiz: [
      {
        questionAr: "معيار نجاح أول لحزمة ISMS ختامية مدمجة؟",
        questionEn: "First success criterion for a mini-ISMS capstone pack?",
        optionsAr: [
          "ترابط متبادل بين أصول ومخاطر وضوابط وفجوات وقرارات",
          "عدد صفحات كبير وتصميم بصري فاخر جدًا",
          "ادعاء شهادة ISO رسمية في صفحة غلاف",
          "نسخ وثائق شركة كبيرة حرفيًا باسم شركتك، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "Cross-connectedness among assets, risks, controls, gaps, decisions",
          "Many pages and very luxurious visual design",
          "Claiming an official ISO certificate on the cover page",
          "Copying a large company's documents literally under your name, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 0,
        explanationAr: "حزمة متسقة مترابطة أثمن من جميلة متناقضة توهم ثقة.",
        explanationEn:
          "A consistent connected pack beats a beautiful contradictory one feigning trust.",
      },
      {
        questionAr: "درجة ذاتية صادقة 81 بخطة تحسين مقابل 100 مدعاة بلا أدلة؟",
        questionEn:
          "Honest self-score 81 with improvement plan versus claimed 100 without evidence?",
        optionsAr: [
          "المئة المدعاة أفضل تسويقيًا دائمًا بلا نقاش، دون أي حاجة لتوثيق القرار أو تعيين مالك مسؤول أو موعد للمراجعة",
          "81 الصادقة أثمن مهنيًا لأن GRC ثقة موثقة لا تسويق ذاتي",
          "الدرجتان متساويتان ما دام العرض جميلًا",
          "يجب حذف معايير تقييم حتى لا تظهر فجوات",
        ],
        optionsEn: [
          "Claimed 100 is always better marketing, no debate, with no need to document the decision, assign an accountable owner, or set a review date",
          "Honest 81 is professionally worthier because GRC is documented trust, not self-marketing",
          "Both scores equal while presentation is beautiful",
          "Delete the rubric so gaps never appear",
        ],
        answer: 1,
        explanationAr: "صدق موثق بخطة تحسين جوهر حوكمة ومخاطر وامتثال.",
        explanationEn:
          "Documented honesty with an improvement plan is governance, risk, and compliance essence.",
      },
      {
        questionAr: "ما طريق حزمة مدمجة لاحقًا نحو إثبات رسمي بسوق يطلبه؟",
        questionEn:
          "Later path from mini pack to formal proof in a market demanding it?",
        optionsAr: [
          "طباعة شهادة ذاتية وتعليقها في مكتب شركة",
          "شراء شعار إطار ووضعه على موقع شركة، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "تقييم جاهزية وتشغيل أدلة عبر فترة ومدقق مؤهل ونطاق رسمي",
          "إخفاء فجوات حتى يوقع عميل كبير عقدًا",
        ],
        optionsEn: [
          "Print a self-certificate and hang it in the office",
          "Buy a framework logo and place it on the company website, because the general appearance seems reassuring enough and needs no further verification",
          "Readiness assessment, operating evidence over a period, qualified auditor, formal scope",
          "Hide gaps until a large customer signs a contract",
        ],
        answer: 2,
        explanationAr:
          "إثبات رسمي تشغيل وأدلة ومدقق مؤهل لا وثائق مشروع تعليمي وحدها.",
        explanationEn:
          "Formal proof is operation, evidence, and a qualified auditor — not educational project documents alone.",
      },
      {
        questionAr: "فجوة ختامية بلا تمويل ولا قبول موثق في خطة تسعين يومًا؟",
        questionEn:
          "A capstone gap with no funding and no documented acceptance in the ninety-day plan?",
        optionsAr: [
          "خطة حكيمة مؤجلة لا تحتاج قرار مالك",
          "نقل تلقائي لمورد حرج في سجل موردين",
          "إغلاق تلقائي بانتهاء مشروع ختامي تعليمي",
          "قبول صامت مقنّع يجب تمويله أو قبوله بقرار وموعد مراجعة",
        ],
        optionsEn: [
          "A wise deferred plan needing no owner decision",
          "Automatic transfer to a critical supplier in the register",
          "Automatic closure when the educational capstone ends",
          "Disguised silent acceptance to fund or accept by decision with review date",
        ],
        answer: 3,
        explanationAr: "موّل أو اقبل صراحة؛ صمت عن فجوة ليس حوكمة في أي مرحلة.",
        explanationEn:
          "Fund or explicitly accept; silence about a gap is never governance at any stage.",
      },
    ],
  },
];
