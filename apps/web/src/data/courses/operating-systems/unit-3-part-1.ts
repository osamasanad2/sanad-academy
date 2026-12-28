import type { CourseLesson } from "@/data/course-types";

export const operatingSystemsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "storage-ssd-hdd-raid",
    titleAr: "التخزين وSSD وRAID (Storage, SSD & RAID): أداء وموثوقية كتل",
    titleEn: "Storage, SSD, and RAID: block performance and reliability",
    summaryAr:
      "تحت نظام الملفات أجهزة تخزين بفيزياء مختلفة: قرص مغناطيسي بذراع دوارة، SSD بذاكرة فلاش ومسح كتلي، وRAID بمستويات مرآة وتكافؤ. ندرس زمن وصول وإنتاجية، تضخيم كتابة وTRIM، جدولة قرص، واختيار RAID بوعي توفر لا نسخ احتياطي.",
    summaryEn:
      "Beneath the filesystem, storage devices have different physics: magnetic disk with rotating arm, SSD with flash memory and block erase, and RAID mirror/parity levels. We study latency and throughput, write amplification and TRIM, disk scheduling, and choosing RAID as availability, not backup.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["أجهزة كتلية وإدخال/إخراج وجدولة."],
    prerequisitesEn: ["Block devices, I/O, scheduling."],
    objectivesAr: [
      "مقارنة HDD وSSD زمنًا وعشوائيًا ومتسلسلًا.",
      "شرح فلاش: صفحة كتابة وكتلة مسح وتضخيم كتابة وTRIM.",
      "حساب سعة وتوفر RAID 0/1/5/6/10.",
      "اختيار تخزين لحمل قاعدة بيانات وأرشيف ووسائط.",
      "تمييز توفر RAID عن نسخ احتياطي واسترداد.",
    ],
    objectivesEn: [
      "Compare HDD and SSD latency, random and sequential behaviour.",
      "Explain flash: write page, erase block, write amplification, TRIM.",
      "Compute capacity and tolerance of RAID 0/1/5/6/10.",
      "Choose storage for database, archive, and media workloads.",
      "Distinguish RAID availability from backup and recovery.",
    ],
    explanationAr: [
      "قرص مغناطيسي (HDD) أطباق دوارة وذراع تتحرك لمسار ثم تنتظر دورانًا: وصول عشوائي بميلي ثوانٍ، متسلسل سريع رخيص سعة. SSD ذاكرة فلاش بلا حركة: وصول عشوائي بعشرات ميكروثانية وعمليات بالثانية بمئات آلاف عبر توازي قنوات، بثمن أعلى لكل غيغابايت وعمر كتابة محدود. حمل عشوائي صغير يصرخ SSD؛ أرشيف ضخم متسلسل قد يناسبه HDD.",
      "فلاش يكتب صفحات صغيرة ويمسح كتلًا كبيرة فقط؛ تعديل صفحة يكتب نسخة جديدة بمكان حر ويبطل قديمة، وجمع قمامة داخلي يجمع كتلًا فيها صفحات حية قليلة. تضخيم كتابة (Write Amplification) كتابات فلاش فعلية تفوق كتابات مضيف عند امتلاء وتفتت. TRIM يخبر SSD بكتل ملفات محذوفة حرة فيحسن جمع قمامة وعمرًا وأداءً.",
      "RAID يجمع أقراصًا: 0 شريط بلا حماية سرعة وسعة كاملة وموت قرص يقتل الكل؛ 1 مرآة نصف سعة ونجاة قرص؛ 5 تكافؤ موزع سعة ناقص قرص ونجاة واحد وإعادة بناء طويلة خطرة؛ 6 تكافؤ مزدوج نجاة قرصين؛ 10 مرايا مشروطة أداء ونجاة سريعة بسعة نصف. اختيار بمقايضة سعة وأداء كتابة وزمن إعادة بناء وخطر أثناءها.",
      "جدولة قرص مغناطيسي ترتب طلبات بمسارات لتقليل حركة ذراع (SCAN مصعد يمسح اتجاهًا ثم يعكس) مع عدالة ضد مجاعة أطراف. SSD لا ذراع لها فجدولة أخف ودمج وتوازي أهم. قياس حمل حقيقي — حجم طلب وعشوائية وقراءة/كتابة وعمق طابور — يسبق شراء تخزين، فأرقام تسويق قصوى بظروف مثالية لا تشبه إنتاجًا ممتلئًا.",
    ],
    explanationEn: [
      "A magnetic HDD has spinning platters and an arm seeking to a track then awaiting rotation: random access in milliseconds, sequential fast and cheap per capacity. An SSD is flash with no movement: random access in tens of microseconds and hundreds of thousands of IOPS via channel parallelism, at higher cost per gigabyte and limited write endurance. Small random workloads scream SSD; huge sequential archives may suit HDD.",
      "Flash writes small pages and erases only large blocks; modifying a page writes a new copy to free space invalidating the old, and internal garbage collection consolidates blocks with few live pages. Write amplification is actual flash writes exceeding host writes under fullness and fragmentation. TRIM tells the SSD which deleted-file blocks are free, improving garbage collection, endurance, and performance.",
      "RAID combines disks: 0 stripes without protection, full speed/capacity, one death kills all; 1 mirrors, half capacity, survives one; 5 distributed parity, capacity minus one disk, survives one, long risky rebuild; 6 double parity survives two; 10 striped mirrors, performance and fast survival at half capacity. Choice trades capacity, write performance, rebuild time, and risk during rebuild.",
      "Magnetic disk scheduling orders requests by track to reduce arm movement (SCAN elevator sweeps one direction then reverses) with fairness against edge starvation. SSDs have no arm, so lighter scheduling with merging and parallelism matters more. Measuring real workload—request size, randomness, read/write mix, queue depth—precedes buying storage; marketing peak numbers under ideal conditions do not resemble full production.",
    ],
    sections: [
      {
        title: {
          ar: "حساب RAID سعة ونجاة",
          en: "RAID capacity and survival math",
        },
        paragraphs: {
          ar: [
            "أربعة أقراص 4TB: RAID0 سعة 16TB بلا نجاة، RAID1/10 سعة 8TB، RAID5 سعة 12TB نجاة قرص، RAID6 سعة 8TB نجاة قرصين. إعادة بناء RAID5 بسعة ضخمة قد تستغرق يومًا بقراءة كل ناجٍ؛ خطأ قراءة غير قابل للاسترداد أثناءها قد يقتل مصفوفة — سبب تفضيل RAID6/10 بسعات حديثة.",
            "أداء كتابة تكافؤ يدفع قراءة-تعديل-كتابة لطلبات صغيرة؛ قواعد بيانات كتابة عشوائية تفضل مرايا. أرشيف قراءة متسلسلة يفضل تكافؤ سعة. لا مستوى أفضل مطلقًا.",
          ],
          en: [
            "Four 4TB disks: RAID0 16TB no survival, RAID1/10 8TB, RAID5 12TB survives one, RAID6 8TB survives two. Rebuilding huge RAID5 may take a day reading every survivor; an unrecoverable read error during it may kill the array—reason RAID6/10 are preferred at modern capacities.",
            "Parity write performance pays read-modify-write for small requests; random-write databases prefer mirrors. Sequential-read archives prefer parity capacity. No level is absolutely best.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "disks=4; size=4  # TB\nprint('RAID0',disks*size,'RAID10',disks*size//2,'RAID5',(disks-1)*size,'RAID6',(disks-2)*size)",
          explanation: {
            ar: "سعة قابلة للاستخدام بحسب مستوى RAID.",
            en: "Usable capacity by RAID level.",
          },
          expectedOutput: "RAID0 16 RAID10 8 RAID5 12 RAID6 8",
        },
        table: {
          title: {
            ar: "قرار: RAID لأي حمل؟",
            en: "Decision: RAID for which workload?",
          },
          headers: {
            ar: ["الحمل", "المستوى", "سبب"],
            en: ["Workload", "Level", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة بيانات كتابة عشوائية",
                "RAID10",
                "أداء مرآة وإعادة بناء سريعة",
              ],
              cellsEn: [
                "Random-write database",
                "RAID10",
                "Mirror performance, fast rebuild",
              ],
            },
            {
              cellsAr: ["أرشيف وسائط قراءة", "RAID6", "سعة ونجاة قرصين"],
              cellsEn: [
                "Media archive reads",
                "RAID6",
                "Capacity, survives two",
              ],
            },
            {
              cellsAr: [
                "ذاكرة مؤقتة مؤقتة",
                "RAID0",
                "سرعة بلا حماية مقبولة لبيانات عابرة",
              ],
              cellsEn: [
                "Temporary cache",
                "RAID0",
                "Speed, no protection acceptable for transient data",
              ],
            },
            {
              cellsAr: ["خادم صغير قرصان", "RAID1", "بساطة ونجاة قرص"],
              cellsEn: [
                "Small two-disk server",
                "RAID1",
                "Simplicity, survives one",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فلاش وتضخيم كتابة وTRIM",
          en: "Flash, write amplification, TRIM",
        },
        paragraphs: {
          ar: [
            "SSD ممتلئ 95% بلا مساحة حرة كافية يجبر جمع قمامة على نسخ صفحات حية كثيرة لكل مسح، فينهار أداء كتابة ويقصر عمر. إبقاء هامش حر وتفعيل TRIM دوري وعدم ملء أقراص نظام إنتاجية لقمتها قواعد تشغيل فلاش.",
            "عمر كتابة يقاس بايتات مكتوبة كلية TBW؛ أحمال تسجيل كثيفة أو تبديل عنيف تستهلكه. راقب صحة SMART ونسبة عمر مستهلك قبل فشل مفاجئ، وخطط استبدالًا استباقيًا.",
          ],
          en: [
            "An SSD 95% full without enough free space forces garbage collection to copy many live pages per erase, collapsing write performance and shortening life. Keeping free headroom, enabling periodic TRIM, and not filling production system drives to the brim are flash operating rules.",
            "Write endurance is measured in total bytes written TBW; heavy logging or violent swapping consumes it. Monitor SMART health and life-used percentage before sudden failure, planning proactive replacement.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "df -h /; lsblk -d -o NAME,ROTA,SIZE\n# ROTA 0 = SSD/flash, 1 = spinning HDD",
          explanation: {
            ar: "تمييز SSD من HDD ومساحة حرة بهامش.",
            en: "Distinguish SSD from HDD and free headroom.",
          },
          expectedOutput: "Filesystem Size Used Avail",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: هامش حر على SSD أداء وعمر",
            en: "Tip: free headroom on SSD is performance and life",
          },
          body: {
            ar: "اترك 10-20% حرة على SSD إنتاجي مشغول كتابة؛ مساحة فارغة وقود جمع قمامة فعال.",
            en: "Leave 10–20% free on a write-busy production SSD; empty space fuels efficient garbage collection.",
          },
        },
      },
      {
        title: {
          ar: "نسخ احتياطي واسترداد مختبر",
          en: "Backup and tested recovery",
        },
        paragraphs: {
          ar: [
            "قاعدة 3-2-1: ثلاث نسخ، وسيطان، نسخة خارج موقع/غير متصلة. نسخ تزايدية ولقطات سريعة الاسترداد لكنها على نفس عتاد لا تحمي حريقًا أو فدية. استرداد غير مختبر أمل لا خطة؛ تمرين استعادة دوري بزمن مقاس يكشف نسخًا فاسدة أو ناقصة قبل كارثة.",
            "أهداف استرداد: RPO أقصى بيانات ضائعة زمنيًا يحدد تكرار نسخ، وRTO أقصى زمن عودة يحدد سرعة وسائط وإجراءات. صمم نسخًا بأهداف عمل لا بعادات تقنية.",
          ],
          en: [
            "The 3-2-1 rule: three copies, two media, one offsite/offline. Incremental backups and snapshots recover fast but on same hardware do not protect fire or ransomware. Untested recovery is hope, not a plan; periodic restore drills with measured time expose corrupt or incomplete backups before disaster.",
            "Recovery objectives: RPO maximum data loss in time sets backup frequency, RTO maximum return time sets media speed and procedures. Design backups by business objectives, not technical habits.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "echo 'backup rule: 3 copies, 2 media, 1 offsite/offline; test restores'\n# RAID availability != backup recovery",
          explanation: {
            ar: "قاعدة نسخ واسترداد مختبر لا RAID وحده.",
            en: "Backup rule and tested recovery, not RAID alone.",
          },
          expectedOutput:
            "backup rule: 3 copies, 2 media, 1 offsite/offline; test restores",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لقطة على نفس مصفوفة ليست نسخة",
            en: "Warning: a snapshot on the same array is not a backup",
          },
          body: {
            ar: "موت مصفوفة أو حذف أو فدية يأخذ لقطاتها معها؛ نسخة منفصلة وسيطًا وموقعًا شرط.",
            en: "Array death, deletion, or ransomware takes its snapshots too; a copy separate in medium and place is required.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: RAID5 بسعة ضخمة وإعادة بناء يوم",
          en: "Mistake: huge RAID5 with day-long rebuild",
        },
        body: {
          ar: "خطر خطأ قراءة وموت ثانٍ أثناء إعادة بناء طويلة؛ RAID6/10 أأمن بسعات حديثة.",
          en: "Risk of read error and second death during long rebuild; RAID6/10 safer at modern capacities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملء SSD إنتاجي 99%",
          en: "Mistake: filling a production SSD to 99%",
        },
        body: {
          ar: "جمع قمامة يختنق أداء وعمرًا؛ هامش حر وTRIM دوري.",
          en: "Garbage collection chokes performance and life; free headroom and periodic TRIM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بلا اختبار استعادة",
          en: "Mistake: backups without restore tests",
        },
        body: {
          ar: "نسخة فاسدة تكتشف يوم كارثة؛ تمرين استعادة دوري بزمن مقاس.",
          en: "Corrupt backup discovered on disaster day; periodic timed restore drills.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم تخزين خادم",
          en: "Exercise: design server storage",
        },
        prompt: {
          ar: "قاعدة بيانات 2TB كتابة عشوائية ومتطلب نجاة قرص واسترداد ساعة. اقترح أقراصًا وRAID ونسخًا مع تعليل.",
          en: "A 2TB random-write database requiring one-disk survival and one-hour recovery. Propose disks, RAID, and backup with justification.",
        },
        requirements: {
          ar: ["RAID10 أو مبرر مكافئ.", "نسخ منفصلة وRPO/RTO."],
          en: [
            "RAID10 or justified equivalent.",
            "Separate backups with RPO/RTO.",
          ],
        },
        hint: {
          ar: "كتابة عشوائية تفضل مرايا على تكافؤ.",
          en: "Random writes prefer mirrors over parity.",
        },
        solution: {
          language: "bash",
          code: "echo '4x NVMe RAID10 (usable 2x disk), hourly snapshots, daily offsite backup, restore drill monthly'",
          explanation: {
            ar: "مرايا لأداء ونسخ منفصلة لاسترداد مختبر.",
            en: "Mirrors for performance, separate backups for tested recovery.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حساب سعة ونجاة",
          en: "Exercise: capacity and survival",
        },
        prompt: {
          ar: "ستة أقراص 8TB بمستويات 5 و6 و10: سعة قابلة وعدد أقراص موت محتملة لكل.",
          en: "Six 8TB disks in levels 5, 6, 10: usable capacity and tolerated disk deaths each.",
        },
        requirements: {
          ar: ["ثلاث سعات صحيحة.", "نجاة 1 و2 ومرآة لكل زوج."],
          en: [
            "Three correct capacities.",
            "Survival 1, 2, and one per mirror pair.",
          ],
        },
        hint: {
          ar: "RAID10 نصف سعة دائمًا.",
          en: "RAID10 is always half capacity.",
        },
        solution: {
          language: "python",
          code: "n,s=6,8\nprint('RAID5',(n-1)*s,'RAID6',(n-2)*s,'RAID10',n*s//2)",
          explanation: {
            ar: "40 و32 و24 تيرابايت قابلة للاستخدام.",
            en: "40, 32, and 24 TB usable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "HDD سعة متسلسلة رخيصة، SSD عشوائي سريع بعمر كتابة.",
      "فلاش يمسح كتلًا؛ TRIM وهامش حر يحفظان أداء وعمرًا.",
      "RAID مقايضة سعة وأداء ونجاة وإعادة بناء.",
      "RAID توفر عتاد لا نسخ احتياطي ولا استرداد.",
      "نسخ 3-2-1 واستعادة مختبرة بأهداف RPO/RTO.",
    ],
    takeawaysEn: [
      "HDD cheap sequential capacity; SSD fast random with write endurance.",
      "Flash erases blocks; TRIM and free headroom preserve performance and life.",
      "RAID trades capacity, performance, survival, rebuild.",
      "RAID is hardware availability, not backup or recovery.",
      "3-2-1 backups and tested recovery with RPO/RTO objectives.",
    ],
    glossary: [
      {
        term: "تضخيم الكتابة (Write Amplification)",
        definition: {
          ar: "كتابات فلاش فعلية تفوق كتابات مضيف.",
          en: "Actual flash writes exceeding host writes.",
        },
      },
      {
        term: "TRIM",
        definition: {
          ar: "إشعار SSD بكتل محذوفة حرة لتحسين جمع قمامة.",
          en: "Notifying SSD of free deleted blocks to improve garbage collection.",
        },
      },
      {
        term: "التكافؤ (Parity)",
        definition: {
          ar: "بيانات حسابية تعيد بناء قرص مفقود في RAID.",
          en: "Computed data rebuilding a lost disk in RAID.",
        },
      },
      {
        term: "إعادة البناء (Rebuild)",
        definition: {
          ar: "استعادة تكرار مصفوفة على قرص بديل بعد موت.",
          en: "Restoring array redundancy onto a replacement disk after death.",
        },
      },
      {
        term: "هدف نقطة الاسترداد (RPO)",
        definition: {
          ar: "أقصى فقد بيانات زمني مقبول يحدد تكرار نسخ.",
          en: "Maximum acceptable data-loss time setting backup frequency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Storage choice follows workload physics\nprint('random small writes -> SSD mirrors; archive -> parity + backup')",
    quiz: [
      {
        questionAr: "حمل كتابة عشوائية صغيرة لقاعدة بيانات يناسبه؟",
        questionEn: "Small random-write database workload suits?",
        optionsAr: ["SSD RAID10", "HDD RAID5", "شريط مغناطيسي", "RAID0 HDD"],
        optionsEn: ["SSD RAID10", "HDD RAID5", "Magnetic tape", "RAID0 HDD"],
        answer: 0,
        explanationAr: "عشوائية SSD ومرايا بلا عقوبة تكافؤ.",
        explanationEn: "SSD randomness and mirrors without parity penalty.",
      },
      {
        questionAr: "SSD ممتلئ جدًا يبطئ كتابة بسبب؟",
        questionEn: "Very full SSD slows writes because?",
        optionsAr: [
          "ذراع تتحرك",
          "جمع قمامة ينسخ صفحات حية كثيرة لكل مسح",
          "مؤقت جدولة",
          "صلاحيات",
        ],
        optionsEn: [
          "Arm movement",
          "Garbage collection copies many live pages per erase",
          "Scheduler timer",
          "Permissions",
        ],
        answer: 1,
        explanationAr: "مساحة حرة قليلة تخنق جمع قمامة فلاش.",
        explanationEn: "Little free space chokes flash garbage collection.",
      },
      {
        questionAr: "RAID6 بستة أقراص ينجو من موت؟",
        questionEn: "RAID6 with six disks survives death of?",
        optionsAr: ["قرص واحد", "ثلاثة", "قرصين", "لا أحد"],
        optionsEn: ["One disk", "Three", "Two disks", "None"],
        answer: 2,
        explanationAr: "تكافؤ مزدوج يتحمل قرصين.",
        explanationEn: "Double parity tolerates two disks.",
      },
      {
        questionAr: "حذف عرضي لقاعدة بيانات على RAID10. الحماية؟",
        questionEn: "Accidental database deletion on RAID10. Protection?",
        optionsAr: [
          "مرآة تعيدها",
          "TRIM",
          "إعادة بناء",
          "نسخ احتياطي منفصل مختبر الاستعادة",
        ],
        optionsEn: [
          "Mirror restores it",
          "TRIM",
          "Rebuild",
          "Separate backup with tested restore",
        ],
        answer: 3,
        explanationAr: "حذف ينسخ للمرآة فورًا؛ نسخ منفصلة تنقذ.",
        explanationEn:
          "Deletion replicates to mirror instantly; separate backup saves.",
      },
    ],
  },
  {
    slug: "os-security-protection",
    titleAr:
      "حماية وأمن نظام التشغيل (OS Security & Protection): امتياز وعزل وتصليب",
    titleEn: "OS security and protection: privilege, isolation, and hardening",
    summaryAr:
      "نظام التشغيل حارس أمن الجهاز: هوية مستخدم، صلاحيات، قدرات (Capabilities)، عزل عمليات، ASLR وDEP، صناديق رمل (Sandboxing)، تحديثات نواة، وسجلات تدقيق. ندرس نموذج تهديد نظامي وتصليب خادم عملي بأقل امتياز.",
    summaryEn:
      "The OS is the device's security guardian: user identity, permissions, capabilities, process isolation, ASLR and DEP, sandboxing, kernel updates, and audit logs. We study a systems threat model and practical server hardening with least privilege.",
    duration: "65 دقيقة",
    source: "https://www.cisecurity.org/cis-benchmarks",
    prerequisitesAr: ["وضعا امتياز وصلاحيات ملفات وعزل عمليات."],
    prerequisitesEn: ["Privilege modes, file permissions, process isolation."],
    objectivesAr: [
      "شرح هوية عملية وUID وصلاحيات موروثة.",
      "مقارنة صلاحيات تقليدية وقدرات مقسمة.",
      "وصف ASLR وDEP وW^X ضد استغلال ذاكرة.",
      "تصميم صندوق رمل لعملية غير موثوقة.",
      "تصليب خادم: تحديث وخدمات وحسابات وسجلات.",
    ],
    objectivesEn: [
      "Explain process identity, UID, and inherited permissions.",
      "Compare traditional permissions and divided capabilities.",
      "Describe ASLR, DEP, and W^X against memory exploitation.",
      "Design a sandbox for an untrusted process.",
      "Harden a server: updates, services, accounts, logs.",
    ],
    explanationAr: [
      "كل عملية تحمل هوية مستخدم (UID) ومجموعات ترثها من أبيها؛ النواة تفحص هوية مقابل صلاحيات كل مورد عند فتحه. root هوية صفر تتجاوز معظم فحوص، فعملية root مخترقة كارثة كاملة. مبدأ أقل امتياز (Least Privilege): كل خدمة بحساب مخصص وأدنى صلاحيات وملفات تحتاجها، وتصعيد امتياز مضبوط بـsudo مسجل لا جلسات root دائمة.",
      "قدرات Linux (Capabilities) تقسم امتياز root لوحدات: ربط منفذ منخفض، تغيير ملكية، تحميل وحدة نواة، تجاوز صلاحيات ملفات. خدمة تحتاج منفذ 80 تمنح CAP_NET_BIND_SERVICE فقط لا root كاملًا. وحدات أمن إلزامية SELinux/AppArmor تفرض سياسات فوق صلاحيات تقليدية: عملية مخترقة محصورة بملفات وشبكة سياستها حتى لو صلاحيات ملفات تسمح أوسع.",
      "دفاعات استغلال ذاكرة: ASLR يوزع عناوين كود وكومة ومكدس عشوائيًا كل تشغيل فيصعب تخمين أهداف؛ DEP/NX يمنع تنفيذ بيانات؛ W^X لا صفحة كتابة وتنفيذ معًا؛ كوكي مكدس يكشف فيضًا قبل عودة؛ حصن مكتبات وفحص حدود. لا دفاع وحده كافٍ؛ طبقات تجعل سلسلة استغلال طويلة وهشة ومكلفة.",
      "صندوق رمل (Sandbox) يعزل عملية غير موثوقة: مساحات أسماء (Namespaces) لملفات وشبكة وعمليات خاصة، cgroups لحدود موارد، seccomp لتصفية نداءات نظام مسموحة، وإسقاط قدرات. متصفح وحاويات تطبق طبقاتها. تصليب خادم: تحديثات أمنية سريعة خاصة نواة، إطفاء خدمات غير لازمة، مفاتيح SSH بلا كلمات مرور، جدار ناري افتراضي رفض، سجلات مركزية وتنبيه، ونسخ مختبرة.",
    ],
    explanationEn: [
      "Every process carries a user identity (UID) and groups inherited from its parent; the kernel checks identity against each resource's permissions on open. Root, identity zero, bypasses most checks, so a compromised root process is total catastrophe. Least privilege: each service with a dedicated account and minimal permissions and files it needs, privilege escalation controlled by logged sudo, not permanent root sessions.",
      "Linux capabilities divide root privilege into units: binding low ports, changing ownership, loading kernel modules, bypassing file permissions. A service needing port 80 gets only CAP_NET_BIND_SERVICE, not full root. Mandatory security modules SELinux/AppArmor enforce policies above traditional permissions: a compromised process is confined to its policy's files and network even if file permissions allow wider.",
      "Memory-exploitation defenses: ASLR randomizes code, heap, and stack addresses each run, making target guessing hard; DEP/NX prevents executing data; W^X forbids write+execute pages; stack canaries detect overflow before return; library fortification and bounds checks. No single defense suffices; layers make exploit chains long, fragile, and costly.",
      "A sandbox isolates an untrusted process: namespaces for private files, network, and processes; cgroups for resource limits; seccomp filtering allowed system calls; dropping capabilities. Browsers and containers apply these layers. Server hardening: fast security updates especially kernel, disabling unneeded services, SSH keys without passwords, default-deny firewall, centralized logs and alerting, tested backups.",
    ],
    sections: [
      {
        title: {
          ar: "أقل امتياز عمليًا لخدمة ويب",
          en: "Least privilege practically for a web service",
        },
        paragraphs: {
          ar: [
            "خدمة ويب بحساب مخصص لا صدفة دخول، تقرأ كودًا وإعدادًا، تكتب سجلات ورفعًا بمجلدات محددة، لا تستطيع قراءة مفاتيح خدمات أخرى أو تعديل كودها. اختراقها يحصر ضررًا ببياناتها لا جهاز كامل. حدود موارد تمنع استنزاف معالج وذاكرة وعمليات.",
            "أسرار بملفات 600 يملكها حساب خدمة أو مدير أسرار، لا متغيرات بيئة مكشوفة بسجلات ولا مستودع كود. تدوير أسرار دوري وعند مغادرة أفراد أو اشتباه تسرب.",
          ],
          en: [
            "A web service with a dedicated no-login account reads code and config, writes logs and uploads in specific directories, cannot read other services' keys or modify its own code. Its compromise confines damage to its data, not the whole machine. Resource limits prevent CPU, memory, and process exhaustion.",
            "Secrets in 600 files owned by service account or a secrets manager, not environment variables exposed in logs nor code repositories. Rotate secrets periodically and on staff departure or suspected leak.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "id; ls -l /etc/passwd\n# service account should be dedicated, no login shell, minimal groups\nss -tuln | head",
          explanation: {
            ar: "هوية حالية وخدمات منصتة: سطح هجوم ظاهر.",
            en: "Current identity and listening services: visible attack surface.",
          },
          expectedOutput: "uid=1000(user)",
        },
        table: {
          title: {
            ar: "قرار: امتياز لأي مهمة؟",
            en: "Decision: privilege for which task?",
          },
          headers: {
            ar: ["المهمة", "المنح", "بدل root كامل"],
            en: ["Task", "Grant", "Instead of full root"],
          },
          rows: [
            {
              cellsAr: [
                "ربط منفذ 443",
                "CAP_NET_BIND_SERVICE",
                "قدرة واحدة فقط",
              ],
              cellsEn: [
                "Bind port 443",
                "CAP_NET_BIND_SERVICE",
                "Single capability only",
              ],
            },
            {
              cellsAr: [
                "قراءة سجلات نظام",
                "مجموعة adm قراءة",
                "عضوية مجموعة محدودة",
              ],
              cellsEn: [
                "Read system logs",
                "adm group read",
                "Limited group membership",
              ],
            },
            {
              cellsAr: [
                "إدارة خدمة واحدة",
                "sudo أمر محدد مسجل",
                "لا صدفة root",
              ],
              cellsEn: [
                "Manage one service",
                "sudo specific logged command",
                "No root shell",
              ],
            },
            {
              cellsAr: [
                "تشغيل تطبيق ويب",
                "حساب مخصص بلا دخول",
                "أقل امتياز كامل",
              ],
              cellsEn: [
                "Run web app",
                "Dedicated no-login account",
                "Full least privilege",
              ],
            },
          ],
        },
      },
      {
        title: { ar: "صندوق رمل بطبقات", en: "Layered sandbox" },
        paragraphs: {
          ar: [
            "معالج ملفات مرفوعة غير موثوقة يعمل بمساحة أسماء ملفات ترى مجلد عمل فقط، شبكة معطلة، seccomp يسمح قراءة وكتابة وخروج فقط، حدود معالج وذاكرة وزمن، وقدرات مسقطة. استغلال محلل ملفات يجد نفسه في غرفة فارغة بلا مفاتيح ولا شبكة ولا نداءات خطرة.",
            "حاويات تجمع هذه الطبقات لكنها تشارك نواة مضيف؛ ثغرة نواة تهرب منها، فأحمال عدائية قوية تحتاج آلة افتراضية بنواة منفصلة. اختيار عزل بمستوى ثقة عبء العمل.",
          ],
          en: [
            "An untrusted uploaded-file processor runs with a file namespace seeing only a work directory, network disabled, seccomp allowing only read/write/exit, CPU/memory/time limits, and dropped capabilities. Exploiting the file parser finds itself in an empty room with no keys, network, or dangerous calls.",
            "Containers combine these layers but share the host kernel; a kernel flaw escapes them, so strongly hostile workloads need a virtual machine with separate kernel. Choose isolation by workload trust level.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "systemd-run --scope -p PrivateTmp=yes -p ProtectSystem=strict -p NoNewPrivileges=yes echo sandboxed 2>/dev/null || echo 'sandbox options documented'\n# namespaces + seccomp + cgroups + dropped capabilities",
          explanation: {
            ar: "خيارات عزل خدمة بمساحات أسماء وحماية نظام.",
            en: "Service isolation options with namespaces and system protection.",
          },
          expectedOutput: "sandboxed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افترض اختراقًا وصمم احتواء",
            en: "Tip: assume breach and design containment",
          },
          body: {
            ar: "سؤال تصميم: إن اخترقت هذه العملية غدًا، ما أقصى ما تصل إليه؟ قلّص الإجابة طبقة طبقة.",
            en: "Design question: if this process is compromised tomorrow, what is the most it can reach? Shrink the answer layer by layer.",
          },
        },
      },
      {
        title: {
          ar: "تصليب وتحديث وسجلات",
          en: "Hardening, updates, and logs",
        },
        paragraphs: {
          ar: [
            "ثغرة نواة معروفة بلا تحديث باب مفتوح معروف عنوانه؛ تحديثات أمنية آلية أو مجدولة سريعة وإعادة تشغيل مخططة بعد نواة. خدمات منصتة غير لازمة أسطح هجوم مجانية: جرد ss وsystemctl وإطفاء ما لا يستخدم. جدار ناري يسمح منافذ مقصودة فقط.",
            "سجلات مصادقة وsudo وخدمات ترسل لمركز خارج جهاز حتى لا يمحوها مهاجم محلي، وتنبيه على دخول غريب وتصعيد امتياز وتغيير ملفات نظام. تدقيق بلا مراجعة أرشيف لا دفاع.",
          ],
          en: [
            "A known unpatched kernel flaw is an open door with published address; automated or fast scheduled security updates and planned reboot after kernel. Unneeded listening services are free attack surfaces: inventory ss and systemctl, disable unused. Firewall allows only intended ports.",
            "Authentication, sudo, and service logs ship to a centre off the machine so a local attacker cannot erase them, alerting on strange logins, privilege escalation, and system-file changes. Audit without review is archive, not defense.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ss -tuln\nsystemctl --failed 2>/dev/null | head -5\n# inventory listening surface; disable what is not needed",
          explanation: {
            ar: "جرد سطح منصت وإطفاء غير اللازم تصليب أول.",
            en: "Inventorying listening surface and disabling unneeded is first hardening.",
          },
          expectedOutput: "Netid State Local Address:Port",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إخفاء منفذ أو نسخة ليس تصليبًا",
            en: "Warning: hiding a port or version is not hardening",
          },
          body: {
            ar: "مسح يكشف خدمات رغم إخفاء شعارات؛ تحديث وإطفاء وصلاحيات حماية حقيقية لا غموض.",
            en: "Scanning reveals services despite banner hiding; updates, disabling, and permissions are real protection, not obscurity.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل كل خدمة بـroot لسهولة",
          en: "Mistake: running every service as root for convenience",
        },
        body: {
          ar: "اختراق أي خدمة يصبح جهازًا كاملًا؛ حساب مخصص وقدرات مقسمة.",
          en: "Any service compromise becomes the whole machine; dedicated account and divided capabilities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأجيل تحديثات نواة شهورًا",
          en: "Mistake: deferring kernel updates for months",
        },
        body: {
          ar: "ثغرات معروفة مستغلة آليًا؛ جدولة سريعة وإعادة تشغيل مخططة.",
          en: "Known flaws are exploited automatically; fast schedule and planned reboot.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات على نفس جهاز بلا تنبيه",
          en: "Mistake: logs only on same machine without alerting",
        },
        body: {
          ar: "مهاجم يمحو أثره وحادث يكتشف متأخرًا؛ مركزية وتنبيه ومراجعة.",
          en: "Attacker erases traces and incidents surface late; centralize, alert, review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصليب خادم ويب",
          en: "Exercise: harden a web server",
        },
        prompt: {
          ar: "قائمة تصليب لخادم ويب جديد: حسابات وخدمات وSSH وجدار وتحديث وسجلات ونسخ، مرتبة أولوية.",
          en: "Hardening checklist for a new web server: accounts, services, SSH, firewall, updates, logs, backups, priority-ordered.",
        },
        requirements: {
          ar: ["سبعة بنود قابلة تحقق.", "أقل امتياز وتحديث أولًا."],
          en: ["Seven verifiable items.", "Least privilege and updates first."],
        },
        hint: {
          ar: "ابدأ سطح هجوم وهوية قبل زخارف.",
          en: "Start attack surface and identity before ornaments.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\n1 update all + auto security updates\n2 dedicated service account, secrets 600\n3 SSH keys only, no root login\n4 firewall default deny, allow 80/443/ssh-admin\n5 disable unused services (ss inventory)\n6 central logs + alerts\n7 tested offsite backups\nEOF",
          explanation: {
            ar: "قائمة قصيرة قابلة تدقيق بترتيب خطر.",
            en: "Short auditable checklist in risk order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صندوق معالج ملفات",
          en: "Exercise: sandbox a file processor",
        },
        prompt: {
          ar: "صمم عزل معالج صور مرفوعة: ملفات وشبكة ونداءات وموارد وقدرات، وبرر كل طبقة.",
          en: "Design isolation for an uploaded-image processor: files, network, calls, resources, capabilities, justifying each layer.",
        },
        requirements: {
          ar: ["خمس طبقات عزل.", "افتراض اختراق محلل."],
          en: ["Five isolation layers.", "Assume parser compromise."],
        },
        hint: {
          ar: "غرفة فارغة: لا شبكة ولا مفاتيح ولا نداءات خطرة.",
          en: "Empty room: no network, keys, or dangerous calls.",
        },
        solution: {
          language: "bash",
          code: "echo 'ns: workdir only, net off | seccomp: read/write/exit | cgroup: 1cpu/512MB/10s | caps: none | user: nobody'",
          explanation: {
            ar: "استغلال محلل يجد غرفة فارغة محدودة زمنًا وموارد.",
            en: "Parser exploit finds an empty room bounded in time and resources.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هوية عملية وصلاحيات نواة تحرس كل مورد.",
      "أقل امتياز وقدرات مقسمة بدل root كامل.",
      "ASLR وDEP وW^X طبقات ضد استغلال ذاكرة.",
      "صندوق رمل مساحات أسماء وseccomp وحدود وقدرات مسقطة.",
      "تحديث سريع وسطح صغير وسجلات مركزية تصليب عملي.",
    ],
    takeawaysEn: [
      "Process identity and kernel permissions guard every resource.",
      "Least privilege and divided capabilities instead of full root.",
      "ASLR, DEP, W^X are layers against memory exploitation.",
      "Sandbox is namespaces, seccomp, limits, dropped capabilities.",
      "Fast updates, small surface, centralized logs are practical hardening.",
    ],
    glossary: [
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "أدنى صلاحيات لازمة لمهمة فقط.",
          en: "Only the minimum permissions a task needs.",
        },
      },
      {
        term: "القدرات (Capabilities)",
        definition: {
          ar: "تقسيم امتياز root لوحدات قابلة منح منفرد.",
          en: "Dividing root privilege into individually grantable units.",
        },
      },
      {
        term: "ASLR",
        definition: {
          ar: "عشوائية عناوين ذاكرة ضد تخمين استغلال.",
          en: "Memory address randomization against exploit guessing.",
        },
      },
      {
        term: "صندوق الرمل (Sandbox)",
        definition: {
          ar: "عزل عملية غير موثوقة بطبقات ملفات وشبكة ونداءات وموارد.",
          en: "Isolating an untrusted process with file, network, call, and resource layers.",
        },
      },
      {
        term: "التصليب (Hardening)",
        definition: {
          ar: "تقليل سطح هجوم وتقوية إعدادات نظام.",
          en: "Reducing attack surface and strengthening system configuration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Assume breach: shrink what a compromised process can reach\nprint('dedicated user + no network + seccomp + limits')",
    quiz: [
      {
        questionAr: "خدمة ويب تعمل بـroot وتُخترق. أثر متوقع؟",
        questionEn:
          "Web service runs as root and is compromised. Expected impact?",
        optionsAr: [
          "سيطرة جهاز كاملة تقريبًا",
          "محصور بملفاتها",
          "لا أثر",
          "بطء فقط",
        ],
        optionsEn: [
          "Near-total machine control",
          "Confined to its files",
          "No effect",
          "Slowness only",
        ],
        answer: 0,
        explanationAr: "root يتجاوز معظم فحوص صلاحيات.",
        explanationEn: "Root bypasses most permission checks.",
      },
      {
        questionAr: "خدمة تحتاج منفذ 443 فقط من امتياز. منح صحيح؟",
        questionEn: "Service needs only port 443 privilege. Correct grant?",
        optionsAr: [
          "root كامل",
          "CAP_NET_BIND_SERVICE فقط",
          "chmod 777",
          "sudo بلا كلمة لكل شيء",
        ],
        optionsEn: [
          "Full root",
          "Only CAP_NET_BIND_SERVICE",
          "chmod 777",
          "Passwordless sudo for everything",
        ],
        answer: 1,
        explanationAr: "قدرة واحدة مقسمة بدل امتياز كامل.",
        explanationEn: "One divided capability instead of full privilege.",
      },
      {
        questionAr: "ASLR يحمي أساسًا بـ؟",
        questionEn: "ASLR mainly protects by?",
        optionsAr: [
          "تشفير قرص",
          "حذف ملفات",
          "عشوائية عناوين تصعّب تخمين أهداف استغلال",
          "جدولة عادلة",
        ],
        optionsEn: [
          "Disk encryption",
          "Deleting files",
          "Address randomization hindering exploit target guessing",
          "Fair scheduling",
        ],
        answer: 2,
        explanationAr: "عناوين غير متوقعة كل تشغيل.",
        explanationEn: "Unpredictable addresses each run.",
      },
      {
        questionAr: "عبء عدائي قوي لا يثق بنواة مضيف مشتركة. عزل أنسب؟",
        questionEn:
          "Strongly hostile workload distrusting shared host kernel. Fitting isolation?",
        optionsAr: [
          "حاوية فقط",
          "حساب مستخدم آخر فقط",
          "مجلد منفصل",
          "آلة افتراضية بنواة منفصلة",
        ],
        optionsEn: [
          "Container only",
          "Another user account only",
          "Separate directory",
          "Virtual machine with separate kernel",
        ],
        answer: 3,
        explanationAr: "حاويات تشارك نواة؛ آلة افتراضية تفصلها.",
        explanationEn: "Containers share kernel; a VM separates it.",
      },
    ],
  },
  {
    slug: "virtualization-containers-hypervisors",
    titleAr:
      "الافتراضية والحاويات والمشرفات (Virtualization, Containers & Hypervisors): عوالم معزولة",
    titleEn: "Virtualization, containers, and hypervisors: isolated worlds",
    summaryAr:
      "مشرف افتراضي (Hypervisor) يشغل آلات افتراضية بنوى منفصلة، وحاويات تشارك نواة مضيف بعزل مساحات أسماء وcgroups. ندرس افتراضية عتاد VT-x، صور حاويات بطبقات، شبكات وتخزين افتراضي، وكثافة مقابل عزل واختيار لكل عبء.",
    summaryEn:
      "A hypervisor runs virtual machines with separate kernels; containers share a host kernel with namespace and cgroup isolation. We study VT-x hardware virtualization, layered container images, virtual networking and storage, and density versus isolation choosing per workload.",
    duration: "65 دقيقة",
    source: "https://kubernetes.io/docs/concepts/overview/",
    prerequisitesAr: ["عمليات وعزل ومساحات أسماء وcgroups."],
    prerequisitesEn: ["Processes, isolation, namespaces, cgroups."],
    objectivesAr: [
      "مقارنة آلة افتراضية وحاوية نواة وعزلًا وكثافة وإقلاعًا.",
      "شرح مشرف نوع 1 و2 ودعم عتاد افتراضية.",
      "وصف صورة حاوية بطبقات وسجل وتشغيل.",
      "شرح شبكات وتخزين افتراضي وحدود موارد.",
      "اختيار عزل لعبء موثوق وعدائي ومتعدد مستأجرين.",
    ],
    objectivesEn: [
      "Compare VM and container in kernel, isolation, density, boot.",
      "Explain type-1 and type-2 hypervisors and hardware virtualization support.",
      "Describe a layered container image, registry, and runtime.",
      "Explain virtual networking, storage, and resource limits.",
      "Choose isolation for trusted, hostile, and multi-tenant workloads.",
    ],
    explanationAr: [
      "آلة افتراضية (Virtual Machine) حاسوب وهمي كامل: مشرف افتراضي (Hypervisor) يقدم معالجًا وذاكرة وقرصًا وشبكة افتراضية، ونظام ضيف بنواة منفصلة يظن نفسه على عتاد. نوع 1 يعمل على عتاد مباشرة لخوادم، نوع 2 فوق نظام مضيف لمحطات عمل. دعم عتاد VT-x/AMD-V يجعل تعليمات ضيف حساسة تحبس للمشرف بكفاءة قريبة أصلية.",
      "حاوية (Container) عملية أو مجموعة عمليات معزولة بمساحات أسماء ترى ملفات وشبكة وعمليات خاصة، وcgroups تحد مواردها، وتشارك نواة مضيف. إقلاع بميلي ثوانٍ وكثافة مئات على مضيف وذاكرة أقل، بعزل أضعف من آلة افتراضية لاشتراك نواة. صورة حاوية (Image) طبقات ملفات غير قابلة تعديل تبنى وتوزع بسجل، وحاوية تشغيل طبقة كتابة فوقها.",
      "شبكات افتراضية تصل آلات وحاويات بمفاتيح برمجية وNAT وعناوين خاصة وسياسات؛ تخزين افتراضي ملفات أو كتل تظهر أقراصًا ضيفًا بلقطات ونسخ. حدود معالج وذاكرة وعمليات تمنع جارًا صاخبًا (Noisy Neighbour) من خنق آخرين، وحجز موارد يضمن حدًا أدنى لأحمال حاسمة.",
      "اختيار: أحمال موثوقة كثيرة سريعة نشر حاويات؛ مستأجرون عدائيون أو نوى مختلفة آلات افتراضية؛ هجين حاويات داخل آلات افتراضية لكل مستأجر يجمع كثافة وعزل نواة. سحابة عامة تبيع آلات افتراضية بعزل عتاد وحاويات مدارة بكثافة، وسعر يعكس موارد محجوزة لا مستخدمة فقط.",
    ],
    explanationEn: [
      "A virtual machine is a complete imaginary computer: a hypervisor presents virtual CPU, memory, disk, and network, and a guest OS with separate kernel believes it is on hardware. Type-1 runs directly on hardware for servers, type-2 atop a host OS for workstations. VT-x/AMD-V hardware support traps sensitive guest instructions to the hypervisor at near-native efficiency.",
      "A container is a process or group isolated by namespaces seeing private files, network, and processes, with cgroups limiting resources, sharing the host kernel. Millisecond boot, hundreds per host density, less memory, weaker isolation than a VM due to shared kernel. A container image is immutable file layers built and distributed via registry; a running container adds a writable layer atop.",
      "Virtual networks connect VMs and containers via software switches, NAT, private addresses, and policies; virtual storage is files or blocks appearing as guest disks with snapshots and copies. CPU, memory, and process limits prevent a noisy neighbour choking others, and resource reservations guarantee minimums for critical workloads.",
      "Choice: many trusted fast-deploy workloads, containers; hostile tenants or differing kernels, virtual machines; hybrid containers inside per-tenant VMs combines density and kernel isolation. Public cloud sells VMs with hardware isolation and managed containers with density, priced by reserved resources, not only used.",
    ],
    sections: [
      {
        title: { ar: "صورة حاوية بطبقات", en: "Layered container image" },
        paragraphs: {
          ar: [
            "صورة تبنى طبقات: قاعدة نظام، مكتبات، تطبيق، إعداد؛ كل طبقة غير قابلة تعديل ومشاركة بين صور متشابهة توفيرًا مساحة وشبكة. حاوية تشغيل تضيف طبقة كتابة رقيقة نسخ-عند-كتابة؛ حذف حاوية يزيل طبقتها وتبقى صورة. بيانات دائمة بأحجام (Volumes) خارج طبقة حاوية حتى لا تضيع بإعادة إنشاء.",
            "صور صغيرة بسطح هجوم صغير: قاعدة نحيفة، مستخدم غير root، لا أدوات بناء في صورة إنتاج، فحص ثغرات وتوقيع صور. صورة ضخمة بأدوات وصلاحيات واسعة عبء أمني وتشغيلي.",
          ],
          en: [
            "An image builds in layers: base OS, libraries, application, config; each immutable and shared among similar images saving space and network. A running container adds a thin copy-on-write layer; deleting the container removes its layer, image remains. Persistent data lives in volumes outside the container layer so recreation does not lose it.",
            "Small images have small attack surface: slim base, non-root user, no build tools in production image, vulnerability scanning and image signing. A huge image with tools and wide permissions is a security and operational burden.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker images 2>/dev/null | head -5 || echo 'image = immutable layers; container = writable layer + process'\n# volumes hold persistent data outside container layer",
          explanation: {
            ar: "صورة طبقات ثابتة وحاوية طبقة كتابة وعملية.",
            en: "Image is fixed layers; container is writable layer plus process.",
          },
          expectedOutput:
            "image = immutable layers; container = writable layer + process",
        },
        table: {
          title: {
            ar: "قرار: حاوية أم آلة افتراضية؟",
            en: "Decision: container or virtual machine?",
          },
          headers: {
            ar: ["المعيار", "حاوية", "آلة افتراضية"],
            en: ["Criterion", "Container", "Virtual machine"],
          },
          rows: [
            {
              cellsAr: ["نواة", "مشتركة مضيف", "منفصلة ضيف"],
              cellsEn: ["Kernel", "Shared host", "Separate guest"],
            },
            {
              cellsAr: ["إقلاع وكثافة", "ميلي ثوانٍ ومئات", "ثوانٍ وعشرات"],
              cellsEn: [
                "Boot and density",
                "Milliseconds, hundreds",
                "Seconds, tens",
              ],
            },
            {
              cellsAr: ["عزل أمني", "متوسط بطبقات", "قوي بعتاد افتراضي"],
              cellsEn: [
                "Security isolation",
                "Medium, layered",
                "Strong, virtual hardware",
              ],
            },
            {
              cellsAr: [
                "نظام تشغيل مختلف",
                "Linux على Linux فقط غالبًا",
                "أي نظام ضيف",
              ],
              cellsEn: [
                "Different OS",
                "Usually Linux on Linux only",
                "Any guest OS",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود موارد وجار صاخب",
          en: "Resource limits and noisy neighbour",
        },
        paragraphs: {
          ar: [
            "حاوية بلا حد معالج تلتهم نوى مضيف فتتأخر جاراتها؛ بلا حد ذاكرة تُقتل OOM أو تقتل غيرها بضغط. حدود طلب وحجز: طلب يضمن جدولة، حد يمنع تجاوزًا. قياس استخدام فعلي يضبط حدودًا لا تخمينًا يهدر سعة أو يخنق ذروة.",
            "إخلاء عند ضغط عقدة يطرد أحمالًا منخفضة أولوية لحماية حاسمة؛ أولويات وميزانيات تعطيل تصمم قبل حادث لا أثناءه.",
          ],
          en: [
            "A container without CPU limit devours host cores delaying neighbours; without memory limit it OOM-kills or kills others by pressure. Request and limit: request guarantees scheduling, limit prevents excess. Measuring actual use tunes limits, not guessing that wastes capacity or chokes peaks.",
            "Node-pressure eviction expels low-priority workloads protecting critical ones; priorities and disruption budgets are designed before an incident, not during.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker stats --no-stream 2>/dev/null | head -5 || echo 'watch CPU/memory per container; set requests and limits'\n# noisy neighbour = unbounded container starving others",
          explanation: {
            ar: "استخدام حاويات وحدود طلب ومنع جار صاخب.",
            en: "Container usage and request/limit against noisy neighbours.",
          },
          expectedOutput:
            "watch CPU/memory per container; set requests and limits",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حد ذاكرة بلا فهم قتل OOM دوري",
            en: "Warning: memory limit without understanding means periodic OOM kills",
          },
          body: {
            ar: "حد أضيق من مجموعة عمل تطبيق يقتله عند ذروة؛ قِس ذروة حقيقية واترك هامشًا وراقب قتلًا.",
            en: "A limit tighter than app working set kills it at peak; measure real peak, leave headroom, monitor kills.",
          },
        },
      },
      {
        title: {
          ar: "هجين مستأجرين وسحابة",
          en: "Multi-tenant hybrid and cloud",
        },
        paragraphs: {
          ar: [
            "مزود سحابة يعزل مستأجرين بآلات افتراضية ومشرف مقوى وتحديثات عتاد ضد هجمات قنوات جانبية، وداخل آلة مستأجر حاوياته بكثافة. تكلفة عزل قوي موارد محجوزة؛ كثافة حاويات تخفض سعرًا بعزل أضعف يناسب أحمالًا موثوقة.",
            "نقل حي لآلة افتراضية بين مضيفين بلا توقف يتيح صيانة عتاد وموازنة حمل؛ حاويات تعاد جدولتها بسرعة إقلاعها. مرونة تشغيلية سبب رئيس لافتراضية مراكز بيانات حديثة.",
          ],
          en: [
            "A cloud provider isolates tenants with virtual machines, hardened hypervisor, and hardware updates against side-channel attacks; inside a tenant VM its containers run densely. Strong isolation costs reserved resources; container density lowers price with weaker isolation suiting trusted workloads.",
            "Live migration of a VM between hosts without downtime enables hardware maintenance and load balancing; containers reschedule quickly by fast boot. Operational flexibility is a main reason for modern datacenter virtualization.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "echo 'trusted many -> containers | hostile tenants -> VMs | hybrid -> containers in per-tenant VMs'",
          explanation: {
            ar: "اختيار عزل بحسب ثقة وكثافة عبء.",
            en: "Isolation choice by workload trust and density.",
          },
          expectedOutput:
            "trusted many -> containers | hostile tenants -> VMs | hybrid -> containers in per-tenant VMs",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بيانات دائمة خارج حاوية عابرة",
            en: "Tip: persistent data outside ephemeral containers",
          },
          body: {
            ar: "أحجام مدارة ونسخ واختبار استعادة؛ طبقة حاوية تزول بإعادة إنشاء بلا رحمة.",
            en: "Managed volumes, backups, restore tests; container layer vanishes on recreation without mercy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية آلة افتراضية خفيفة بنفس عزل",
          en: "Mistake: container is a light VM with same isolation",
        },
        body: {
          ar: "نواة مشتركة تعني ثغرة نواة تهرب؛ عدائية قوية تحتاج آلة افتراضية.",
          en: "Shared kernel means a kernel flaw escapes; strong hostility needs a VM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات مهمة في طبقة حاوية",
          en: "Mistake: important data in container layer",
        },
        body: {
          ar: "إعادة إنشاء تزيلها؛ أحجام دائمة ونسخ خارجية.",
          en: "Recreation removes it; persistent volumes and external backups.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا حدود موارد لعدالة مضيف",
          en: "Mistake: no resource limits on a shared host",
        },
        body: {
          ar: "جار صاخب يخنق الجميع؛ طلبات وحدود وأولويات مقاسة.",
          en: "Noisy neighbour chokes all; measured requests, limits, priorities.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختيار عزل أحمال",
          en: "Exercise: choose workload isolation",
        },
        prompt: {
          ar: "اختر لثلاثة: خدمات داخلية موثوقة كثيرة، تشغيل كود مستخدمين غير موثوق، خادم Windows على مضيف Linux. برر.",
          en: "Choose for three: many trusted internal services, running untrusted user code, Windows server on Linux host. Justify.",
        },
        requirements: {
          ar: ["حاويات وآلات افتراضية وآلة افتراضية.", "تعليل نواة وثقة."],
          en: ["Containers, VMs, VM.", "Kernel and trust justification."],
        },
        hint: {
          ar: "كود غير موثوق ونظام مختلف يفرضان نواة منفصلة.",
          en: "Untrusted code and different OS demand separate kernel.",
        },
        solution: {
          language: "bash",
          code: "echo 'internal trusted: containers | untrusted code: microVMs | Windows on Linux: VM'",
          explanation: {
            ar: "كثافة للموثوق وعزل نواة لعدائي ومختلف.",
            en: "Density for trusted, kernel isolation for hostile and different.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود حاوية خدمة",
          en: "Exercise: container resource limits",
        },
        prompt: {
          ar: "خدمة ذروة ذاكرة 700MB ومعالج نواتين عادة. اقترح طلبًا وحدًا ومراقبة قتل OOM.",
          en: "Service peaks at 700MB memory and usually two CPU cores. Propose request, limit, and OOM-kill monitoring.",
        },
        requirements: {
          ar: ["حد ذاكرة بهامش فوق ذروة.", "طلب معالج وحد أعلى ذروة."],
          en: [
            "Memory limit with headroom above peak.",
            "CPU request and limit above peak.",
          ],
        },
        hint: {
          ar: "حد بلا هامش يقتل عند ذروة مشروعة.",
          en: "Limit without headroom kills at legitimate peak.",
        },
        solution: {
          language: "bash",
          code: "echo 'memory request 512Mi limit 1Gi | cpu request 1 limit 3 | alert on OOMKilled'",
          explanation: {
            ar: "هامش ذروة وتنبيه قتل يضبط حدودًا بالقياس.",
            en: "Peak headroom and kill alerts tune limits by measurement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "آلة افتراضية نواة منفصلة بعزل قوي وكثافة أقل.",
      "حاوية نواة مشتركة بإقلاع سريع وكثافة عالية.",
      "صورة طبقات ثابتة وبيانات دائمة بأحجام خارجية.",
      "حدود موارد تمنع جارًا صاخبًا وقتل OOM مفاجئًا.",
      "هجين حاويات داخل آلات مستأجرين يجمع كثافة وعزلًا.",
    ],
    takeawaysEn: [
      "VM separate kernel, strong isolation, lower density.",
      "Container shared kernel, fast boot, high density.",
      "Image fixed layers; persistent data in external volumes.",
      "Resource limits prevent noisy neighbours and surprise OOM kills.",
      "Hybrid containers in tenant VMs combines density and isolation.",
    ],
    glossary: [
      {
        term: "المشرف الافتراضي (Hypervisor)",
        definition: {
          ar: "برنامج يقدم عتادًا افتراضيًا ويدير آلات افتراضية.",
          en: "Software presenting virtual hardware and managing VMs.",
        },
      },
      {
        term: "الآلة الافتراضية (Virtual Machine)",
        definition: {
          ar: "حاسوب وهمي بنظام ضيف ونواة منفصلة.",
          en: "Imaginary computer with guest OS and separate kernel.",
        },
      },
      {
        term: "الحاوية (Container)",
        definition: {
          ar: "عمليات معزولة بمساحات أسماء وcgroups بنواة مشتركة.",
          en: "Processes isolated by namespaces and cgroups on a shared kernel.",
        },
      },
      {
        term: "صورة الحاوية (Container Image)",
        definition: {
          ar: "طبقات ملفات ثابتة تبنى وتوزع وتشغل.",
          en: "Immutable file layers built, distributed, and run.",
        },
      },
      {
        term: "الجار الصاخب (Noisy Neighbour)",
        definition: {
          ar: "عبء يستهلك موارد مضيف فيخنق جاراته.",
          en: "Workload consuming host resources choking neighbours.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Density vs isolation is the core trade-off\nprint('containers: dense, shared kernel | VMs: isolated, separate kernel')",
    quiz: [
      {
        questionAr: "فرق جوهري حاوية وآلة افتراضية؟",
        questionEn: "Core difference container versus VM?",
        optionsAr: [
          "حاوية تشارك نواة مضيف وآلة افتراضية نواة ضيف منفصلة",
          "لون واجهة",
          "حاوية بلا عمليات",
          "آلة افتراضية بلا ذاكرة",
        ],
        optionsEn: [
          "Container shares host kernel; VM has separate guest kernel",
          "Interface colour",
          "Container has no processes",
          "VM has no memory",
        ],
        answer: 0,
        explanationAr: "اشتراك نواة مقابل فصلها يحدد عزلًا وكثافة.",
        explanationEn:
          "Shared versus separate kernel determines isolation and density.",
      },
      {
        questionAr: "تشغيل كود مستخدمين عدائي متعدد مستأجرين يناسبه؟",
        questionEn: "Running hostile multi-tenant user code suits?",
        optionsAr: [
          "حاويات فقط بلا حدود",
          "آلات افتراضية أو microVM بعزل نواة",
          "عمليات عادية",
          "مجلدات منفصلة",
        ],
        optionsEn: [
          "Containers only, no limits",
          "VMs or microVMs with kernel isolation",
          "Ordinary processes",
          "Separate directories",
        ],
        answer: 1,
        explanationAr: "عدائية قوية تحتاج حدود نواة منفصلة.",
        explanationEn: "Strong hostility needs separate-kernel boundaries.",
      },
      {
        questionAr: "بيانات قاعدة بيانات داخل حاوية تحفظ أين؟",
        questionEn: "Database data in a container stored where?",
        optionsAr: [
          "طبقة كتابة حاوية",
          "صورة أساسية",
          "حجم دائم خارجي مع نسخ",
          "ذاكرة مؤقتة",
        ],
        optionsEn: [
          "Container writable layer",
          "Base image",
          "External persistent volume with backups",
          "Cache",
        ],
        answer: 2,
        explanationAr: "طبقة حاوية عابرة تزول بإعادة إنشاء.",
        explanationEn: "Container layer is ephemeral, vanishing on recreation.",
      },
      {
        questionAr: "حاوية تلتهم معالج مضيف وتخنق جاراتها. علاج؟",
        questionEn: "Container devours host CPU choking neighbours. Cure?",
        optionsAr: [
          "إعادة تسمية",
          "صورة أكبر",
          "شبكة أسرع",
          "حدود وطلبات موارد cgroups مقاسة",
        ],
        optionsEn: [
          "Rename it",
          "Bigger image",
          "Faster network",
          "Measured cgroup resource requests and limits",
        ],
        answer: 3,
        explanationAr: "حدود موارد تمنع جارًا صاخبًا.",
        explanationEn: "Resource limits prevent noisy neighbours.",
      },
    ],
  },
  {
    slug: "boot-process-init-services",
    titleAr:
      "عملية الإقلاع والتهيئة والخدمات (Boot, Init & Services): من زر طاقة لشاشة دخول",
    titleEn: "Boot process, init, and services: from power button to login",
    summaryAr:
      "رحلة إقلاع كاملة: برنامج ثابت UEFI وفحص عتاد، محمل إقلاع، نواة تفك ضغط وتهيئ أجهزة وتركب جذرًا، ثم init أو systemd يدير خدمات بتبعيات وأهداف، حتى دخول مستخدم. وتشخيص إقلاع فاشل بمراحل وسجلات.",
    summaryEn:
      "The full boot journey: UEFI firmware and hardware checks, bootloader, kernel decompressing, initializing devices, mounting root, then init or systemd managing services with dependencies and targets, to user login. Plus diagnosing failed boot by stages and logs.",
    duration: "60 دقيقة",
    source: "https://www.freedesktop.org/wiki/Software/systemd/",
    prerequisitesAr: ["نواة وعمليات وخدمات ونظام ملفات جذر."],
    prerequisitesEn: ["Kernel, processes, services, root filesystem."],
    objectivesAr: [
      "تتبع مراحل إقلاع من برنامج ثابت لدخول.",
      "شرح محمل إقلاع وinitramfs وتركيب جذر.",
      "وصف systemd وحدات وتبعيات وأهداف وسجلات.",
      "تشخيص فشل إقلاع بحسب مرحلة توقف.",
      "إدارة خدمة: بدء وتمكين وحالة وسجل وإعادة تشغيل.",
    ],
    objectivesEn: [
      "Trace boot stages from firmware to login.",
      "Explain bootloader, initramfs, and root mounting.",
      "Describe systemd units, dependencies, targets, and journal.",
      "Diagnose boot failure by the stage it stops at.",
      "Manage a service: start, enable, status, logs, restart.",
    ],
    explanationAr: [
      "زر طاقة يوقظ برنامجًا ثابتًا (Firmware) UEFI في ذاكرة غير متطايرة: يهيئ معالجًا وذاكرة، يفحص عتادًا، يقرأ إعدادات إقلاع، ويحمل محمل إقلاع (Bootloader) كـGRUB من قسم نظام EFI. إقلاع آمن (Secure Boot) يتحقق توقيعات محمل ونواة ضد عبث. لا نظام تشغيل بعد؛ برنامج ثابت صغير موثوق يسلّم لما بعده.",
      "محمل إقلاع يعرض قائمة أنوية، يحمل صورة نواة مضغوطة وinitramfs — نظام ملفات مؤقت بالذاكرة فيه برامج تشغيل لازمة لقرص جذر مشفر أو RAID — ويمرر وسائط نواة. نواة تفك ضغط، تهيئ ذاكرة وجدولة ومقاطعات وأجهزة، تركب نظام ملفات جذر حقيقي، ثم تشغل أول عملية مستخدم PID 1. فشل قبل جذر يعني initramfs أو برامج تشغيل؛ بعده خدمات.",
      "PID 1 في Linux حديث systemd: مدير نظام وخدمات يقرأ وحدات (Units) خدمة ومقبس ومؤقت وتركيب، يحل تبعيات، يشغل متوازيًا ما أمكن، يصل هدفًا (Target) كمتعدد مستخدمين أو رسومي. يراقب خدمات يعيد تشغيل فاشلة بسياسة، يجمع سجلات journal، ويدير إيقافًا منظمًا. PID 1 خاص: يجمع أيتامًا ويتعامل إشارات بحذر.",
      "تشخيص إقلاع بمرحلة توقف: لا شاشة برنامج ثابت عتاد/ذاكرة؛ قائمة محمل بلا نواة إعداد إقلاع؛ هلع نواة برامج تشغيل/جذر؛ وضع طوارئ systemd نظام ملفات أو خدمة حاسمة؛ دخول بلا شبكة خدمة شبكة. سجلات journalctl للإقلاع الحالي والسابق، وsystemd-analyze blame لأبطأ خدمات، ووضع إنقاذ لتصليح إعداد.",
    ],
    explanationEn: [
      "The power button wakes UEFI firmware in non-volatile memory: initializes CPU and memory, checks hardware, reads boot settings, loads a bootloader like GRUB from the EFI system partition. Secure Boot verifies bootloader and kernel signatures against tampering. No OS yet; small trusted firmware hands to the next stage.",
      "The bootloader shows a kernel menu, loads a compressed kernel image and initramfs—a temporary RAM filesystem with drivers needed for encrypted or RAID root disk—and passes kernel arguments. The kernel decompresses, initializes memory, scheduling, interrupts, and devices, mounts the real root filesystem, then starts the first user process, PID 1. Failure before root implicates initramfs or drivers; after it, services.",
      "PID 1 on modern Linux is systemd: system and service manager reading units—service, socket, timer, mount—resolving dependencies, starting in parallel where possible, reaching a target like multi-user or graphical. It supervises services restarting failures by policy, collects journal logs, manages orderly shutdown. PID 1 is special: reaps orphans and handles signals carefully.",
      "Diagnose boot by stopping stage: no firmware screen means hardware/memory; bootloader menu without kernel means boot config; kernel panic means drivers/root; systemd emergency mode means filesystem or critical service; login without network means network service. journalctl logs for current and previous boot, systemd-analyze blame for slowest services, rescue mode to fix config.",
    ],
    sections: [
      {
        title: {
          ar: "systemd وحدات وتبعيات وأهداف",
          en: "systemd units, dependencies, targets",
        },
        paragraphs: {
          ar: [
            "وحدة خدمة تصف أمر تنفيذ ومستخدم وإعادة تشغيل وتبعيات بعد/يتطلب. هدف يجمع وحدات حالة نظام. تفعيل مقبس يؤجل خدمة حتى اتصال أول. مؤقت systemd بديل cron بتكامل سجلات وتبعيات. فهم وحدات يغني عن سكربتات إقلاع متسلسلة هشة.",
            "تمكين خدمة enable يربطها بهدف إقلاع؛ بدء start يشغلها الآن فقط. خلطهما سبب خدمة تعمل اليوم وتختفي بعد إعادة تشغيل.",
          ],
          en: [
            "A service unit describes exec command, user, restart, and after/requires dependencies. A target groups units of a system state. Socket activation defers a service until first connection. systemd timers replace cron with log and dependency integration. Understanding units replaces fragile sequential boot scripts.",
            "Enabling a service links it to a boot target; starting runs it now only. Confusing them causes a service working today and vanishing after reboot.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "systemctl status ssh 2>/dev/null | head -5 || systemctl list-units --type=service | head -5\nsystemd-analyze blame 2>/dev/null | head -5",
          explanation: {
            ar: "حالة خدمة وأبطأ وحدات إقلاع.",
            en: "Service status and slowest boot units.",
          },
          expectedOutput: "● ssh.service - OpenBSD Secure Shell server",
        },
        table: {
          title: {
            ar: "قرار: توقف إقلاع أين يفحص؟",
            en: "Decision: boot stops where, check what?",
          },
          headers: {
            ar: ["مرحلة توقف", "فحص أول", "سبب محتمل"],
            en: ["Stopping stage", "First check", "Likely cause"],
          },
          rows: [
            {
              cellsAr: [
                "لا شاشة إطلاقًا",
                "ذاكرة وطاقة وعتاد",
                "فحص برنامج ثابت",
              ],
              cellsEn: [
                "No screen at all",
                "Memory, power, hardware",
                "Firmware check",
              ],
            },
            {
              cellsAr: [
                "قائمة GRUB فقط",
                "إعداد محمل وأقسام",
                "نواة غير موجودة/مسار",
              ],
              cellsEn: [
                "GRUB menu only",
                "Bootloader config and partitions",
                "Missing kernel/path",
              ],
            },
            {
              cellsAr: [
                "هلع نواة جذر",
                "initramfs ووسائط جذر",
                "برنامج تشغيل قرص/تشفير",
              ],
              cellsEn: [
                "Root kernel panic",
                "initramfs and root arguments",
                "Disk/encryption driver",
              ],
            },
            {
              cellsAr: [
                "وضع طوارئ",
                "journalctl وfstab",
                "تركيب أو خدمة حاسمة",
              ],
              cellsEn: [
                "Emergency mode",
                "journalctl and fstab",
                "Mount or critical service",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إدارة خدمة إنتاجية",
          en: "Managing a production service",
        },
        paragraphs: {
          ar: [
            "وحدة خدمة جيدة: مستخدم مخصص، إعادة تشغيل عند فشل بتراجع، حدود موارد، مجلد عمل، متغيرات بيئة ملف محمي، وإيقاف مهذب بإشارة ومهلة. حالة وسجل حديث أول تشخيص قبل إعادة تشغيل عمياء تمحو أدلة.",
            "إعادة تشغيل متكررة سريعة حلقة فشل تستهلك موارد وتخفي سببًا؛ سياسة إعادة بحد محاولات وتنبيه عند فشل متكرر بدل إحياء أبدي صامت.",
          ],
          en: [
            "A good service unit: dedicated user, restart on failure with backoff, resource limits, working directory, protected environment file, graceful stop signal and timeout. Status and recent log are first diagnosis before blind restart erasing evidence.",
            "Rapid repeated restarts are a failure loop consuming resources and hiding cause; restart policy with attempt limits and alerting on repeated failure instead of silent eternal revival.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "systemctl cat ssh 2>/dev/null | head -20 || echo '[Service] ExecStart=... User=svc Restart=on-failure'\njournalctl -u ssh -n 20 --no-pager 2>/dev/null | head -5",
          explanation: {
            ar: "تعريف وحدة وسجل خدمة حديث.",
            en: "Unit definition and recent service log.",
          },
          expectedOutput: "[Service]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: journalctl -b -1 لإقلاع سابق فاشل",
            en: "Tip: journalctl -b -1 for a failed previous boot",
          },
          body: {
            ar: "سجلات إقلاع سابق تكشف سبب انهيار قبل إعادة تشغيل ناجحة تمحو سياقًا من ذاكرة.",
            en: "Previous-boot logs reveal crash cause before a successful reboot erases context from memory.",
          },
        },
      },
      {
        title: {
          ar: "إيقاف منظم ومتانة",
          en: "Orderly shutdown and durability",
        },
        paragraphs: {
          ar: [
            "إيقاف نظام يرسل خدمات SIGTERM بمهلة تنظيف، يزامن أنظمة ملفات، يفك تركيبها، ثم طاقة. قطع طاقة مفاجئ يعتمد تدوين واسترداد وقد يفقد كتابات غير متزامنة. خادم إنتاجي على UPS بإيقاف تلقائي منظم عند انقطاع طويل.",
            "تحديث نواة يحتاج إعادة تشغيل لتفعيل؛ إقلاع حي بلا إعادة تشغيل يبقي نواة قديمة بثغرات رغم حزم محدثة. جدولة نوافذ صيانة وإعادة تشغيل مخططة جزء أمن تشغيلي.",
          ],
          en: [
            "System shutdown sends services SIGTERM with cleanup grace, syncs filesystems, unmounts them, then powers off. Sudden power cut relies on journaling recovery and may lose unsynced writes. Production servers on UPS with automatic orderly shutdown on long outage.",
            "Kernel updates need reboot to activate; long uptime without reboot keeps an old vulnerable kernel despite updated packages. Scheduling maintenance windows and planned reboots is operational security.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "uptime; uname -r\n# long uptime after kernel update = old kernel still running",
          explanation: {
            ar: "زمن تشغيل ونسخة نواة جارية فعليًا.",
            en: "Uptime and actually running kernel version.",
          },
          expectedOutput: "up 30 days",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: uptime طويل ليس وسامًا دائمًا",
            en: "Warning: long uptime is not always a badge",
          },
          body: {
            ar: "قد يعني نواة غير محدثة وخدمات لم تختبر إقلاعها؛ إعادة تشغيل مخططة تختبر استردادًا حقيقيًا.",
            en: "It may mean unpatched kernel and services whose boot is untested; planned reboot tests real recovery.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: start خدمة ونسيان enable",
          en: "Mistake: starting a service, forgetting enable",
        },
        body: {
          ar: "تعمل الآن وتختفي بعد إقلاع؛ enable --now يجمعهما.",
          en: "Works now, vanishes after boot; enable --now does both.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل خدمة فاشلة بلا قراءة سجل",
          en: "Mistake: restarting a failed service without reading logs",
        },
        body: {
          ar: "يمحو أدلة ويكرر فشلًا؛ حالة وسجل حديث أولًا.",
          en: "Erases evidence and repeats failure; status and recent log first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل fstab بلا اختبار تركيب",
          en: "Mistake: editing fstab without testing mounts",
        },
        body: {
          ar: "خطأ واحد يرمي إقلاعًا لوضع طوارئ؛ mount -a يتحقق قبل إعادة تشغيل.",
          en: "One error throws boot to emergency mode; mount -a verifies before reboot.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وحدة خدمة آمنة",
          en: "Exercise: safe service unit",
        },
        prompt: {
          ar: "اكتب وحدة systemd لتطبيق ويب بمستخدم مخصص وإعادة فشل وحدود وإيقاف مهذب وتمكين إقلاع.",
          en: "Write a systemd unit for a web app with dedicated user, failure restart, limits, graceful stop, boot enable.",
        },
        requirements: {
          ar: ["مستخدم وحدود وإعادة تشغيل.", "WantedBy هدف متعدد مستخدمين."],
          en: ["User, limits, restart.", "WantedBy multi-user target."],
        },
        hint: {
          ar: "قسم [Install] للتمكين عند إقلاع.",
          en: "The [Install] section enables at boot.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\n[Unit]\nDescription=Web App\nAfter=network.target\n[Service]\nUser=webapp\nExecStart=/opt/app/server\nRestart=on-failure\nMemoryMax=1G\nTimeoutStopSec=30\n[Install]\nWantedBy=multi-user.target\nEOF",
          explanation: {
            ar: "وحدة مخصصة محدودة تعيد فشلًا وتعمل عند إقلاع.",
            en: "Dedicated limited unit restarting on failure, enabled at boot.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص إقلاع بطيء",
          en: "Exercise: diagnose slow boot",
        },
        prompt: {
          ar: "إقلاع يستغرق 3 دقائق. اذكر أدوات قياس مراحل وخدمات وشبكة، وعلاجين محتملين.",
          en: "Boot takes 3 minutes. Name tools measuring stages, services, and network, and two likely cures.",
        },
        requirements: {
          ar: [
            "systemd-analyze وblame وcritical-chain.",
            "علاج خدمة أو انتظار شبكة.",
          ],
          en: [
            "systemd-analyze, blame, critical-chain.",
            "Cure a service or network wait.",
          ],
        },
        hint: {
          ar: "انتظار شبكة/مزامنة زمن شائعان.",
          en: "Network/time-sync waits are common.",
        },
        solution: {
          language: "bash",
          code: "systemd-analyze; systemd-analyze blame | head; systemd-analyze critical-chain | head -20",
          explanation: {
            ar: "سلسلة حرجة تظهر ما يؤخر هدفًا فعلًا لا كل بطيء.",
            en: "Critical chain shows what actually delays the target, not every slow unit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إقلاع سلسلة ثقة: برنامج ثابت، محمل، نواة، PID 1، خدمات.",
      "initramfs جسر برامج تشغيل لتركيب جذر حقيقي.",
      "systemd وحدات وتبعيات وأهداف وسجل وإشراف إعادة تشغيل.",
      "تشخيص بمرحلة توقف وسجلات إقلاع سابق.",
      "enable للإقلاع وstart للآن؛ خلطهما عطل كلاسيكي.",
    ],
    takeawaysEn: [
      "Boot is a trust chain: firmware, bootloader, kernel, PID 1, services.",
      "Initramfs bridges drivers to mounting the real root.",
      "systemd is units, dependencies, targets, journal, restart supervision.",
      "Diagnose by stopping stage and previous-boot logs.",
      "Enable for boot, start for now; confusing them is a classic fault.",
    ],
    glossary: [
      {
        term: "البرنامج الثابت (Firmware)",
        definition: {
          ar: "برنامج عتاد أولي يهيئ ويحمل محمل إقلاع.",
          en: "Initial hardware program initializing and loading the bootloader.",
        },
      },
      {
        term: "محمل الإقلاع (Bootloader)",
        definition: {
          ar: "برنامج يحمل نواة وinitramfs ويمرر وسائط.",
          en: "Program loading kernel and initramfs, passing arguments.",
        },
      },
      {
        term: "initramfs",
        definition: {
          ar: "نظام ملفات ذاكرة مؤقت ببرامج تشغيل لتركيب جذر.",
          en: "Temporary RAM filesystem with drivers to mount root.",
        },
      },
      {
        term: "الوحدة (Unit)",
        definition: {
          ar: "وصف systemd لخدمة أو هدف أو مؤقت وتبعياته.",
          en: "systemd description of a service, target, or timer and dependencies.",
        },
      },
      {
        term: "الهدف (Target)",
        definition: {
          ar: "حالة نظام تجمع وحدات كمتعدد مستخدمين أو رسومي.",
          en: "System state grouping units like multi-user or graphical.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Boot chain: firmware -> bootloader -> kernel -> PID1 -> services\nprint('diagnose by the stage where it stops')",
    quiz: [
      {
        questionAr: "PID 1 في Linux حديث غالبًا؟",
        questionEn: "PID 1 on modern Linux is usually?",
        optionsAr: [
          "systemd مدير نظام وخدمات",
          "متصفح",
          "محمل إقلاع",
          "نواة نفسها",
        ],
        optionsEn: [
          "systemd system and service manager",
          "Browser",
          "Bootloader",
          "The kernel itself",
        ],
        answer: 0,
        explanationAr: "أول عملية مستخدم تدير خدمات وتجمع أيتامًا.",
        explanationEn:
          "First user process managing services and reaping orphans.",
      },
      {
        questionAr: "خدمة تعمل الآن وتختفي بعد إعادة تشغيل. السبب الأرجح؟",
        questionEn: "Service works now, vanishes after reboot. Likely cause?",
        optionsAr: [
          "ذاكرة",
          "بُدئت start ولم تمكّن enable",
          "صلاحيات ملف",
          "شبكة",
        ],
        optionsEn: [
          "Memory",
          "Started but not enabled",
          "File permissions",
          "Network",
        ],
        answer: 1,
        explanationAr: "enable يربطها بهدف إقلاع.",
        explanationEn: "Enable links it to a boot target.",
      },
      {
        questionAr: "initramfs وظيفته أساسًا؟",
        questionEn: "Initramfs mainly serves to?",
        optionsAr: [
          "واجهة رسومية",
          "نسخ احتياطي",
          "برامج تشغيل مؤقتة لتركيب جذر حقيقي",
          "جدولة معالج",
        ],
        optionsEn: [
          "Graphical interface",
          "Backup",
          "Temporary drivers to mount real root",
          "CPU scheduling",
        ],
        answer: 2,
        explanationAr: "جسر قبل توفر نظام ملفات جذر.",
        explanationEn: "Bridge before root filesystem is available.",
      },
      {
        questionAr: "هلع نواة عند تركيب جذر يفحص أولًا؟",
        questionEn: "Kernel panic mounting root: check first?",
        optionsAr: [
          "واجهة رسومية",
          "متصفح",
          "طابعة",
          "initramfs ووسائط جذر وبرامج تشغيل قرص",
        ],
        optionsEn: [
          "Graphical interface",
          "Browser",
          "Printer",
          "Initramfs, root arguments, disk drivers",
        ],
        answer: 3,
        explanationAr: "مرحلة توقف تحدد منطقة فحص.",
        explanationEn: "Stopping stage determines the search area.",
      },
    ],
  },
];
