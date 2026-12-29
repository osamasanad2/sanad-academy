import type { CourseLesson } from "@/data/course-types";

export const linuxUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "disks-filesystems-mounts",
    titleAr: "الأقراص وأنظمة الملفات والتركيب: من جهاز خام إلى مجلد حي",
    titleEn:
      "Disks, filesystems, and mounts: from raw device to living directory",
    summaryAr:
      "قرص جديد لا يظهر مجلدًا بسحر: جهاز كتلة /dev/sdb، تقسيمات، نظام ملفات ext4 أو xfs، تركيب mount على مجلد، وسطر /etc/fstab بمعرف UUID ليعود بعد إقلاع. فهم lsblk وblkid وdf وfstab وswap وLVM بلمحة يجعلك توسع خادمًا وتشخص قرصًا لا يركب دون تدمير بيانات بخطوة خاطئة.",
    summaryEn:
      "A new disk does not magically appear as a directory: block device /dev/sdb, partitions, ext4 or xfs filesystem, mount onto a directory, and an /etc/fstab line by UUID so it returns after boot. Understanding lsblk, blkid, df, fstab, swap, and a glimpse of LVM lets you expand a server and diagnose a disk that will not mount without destroying data in one wrong step.",
    duration: "80 دقيقة",
    source: "https://man7.org/linux/man-pages/man5/fstab.5.html",
    prerequisitesAr: [
      "الدروس السابقة: شجرة FHS وتركيب وdf وصلاحيات.",
      "فهم جهاز كتلة /dev من درس الشجرة.",
      "قراءة فقط هنا؛ لا تقسيم ولا تهيئة أقراص حقيقية في التمارين.",
    ],
    prerequisitesEn: [
      "Previous lessons: FHS tree, mounting, df, permissions.",
      "Block device /dev understood from tree lesson.",
      "Read-only here; no partitioning or formatting real disks in exercises.",
    ],
    objectivesAr: [
      "قراءة أقراص وتقسيمات وتركيبات بـlsblk وblkid وfindmnt.",
      "شرح نظام ملفات ext4 وxfs واختيار بينهما بمعايير.",
      "فهم mount وumount وسطر fstab بـUUID وخيارات أمان.",
      "شرح swap وحجمه وعلاقته بذاكرة وضغط.",
      "لمحة LVM: حجم فيزيائي ومجموعة ومنطقي وتوسعة مرنة.",
    ],
    objectivesEn: [
      "Read disks, partitions, mounts with lsblk, blkid, findmnt.",
      "Explain ext4 and xfs filesystems and choose by criteria.",
      "Understand mount, umount, fstab line by UUID and safety options.",
      "Explain swap, its size, relation to memory pressure.",
      "Glimpse LVM: physical volume, group, logical volume, flexible expansion.",
    ],
    explanationAr: [
      "lsblk شجرة أجهزة: قرص sda وتقسيماته sda1 وsda2 ونقاط تركيبها وأحجامها. blkid يعرض UUID ونوع نظام ملفات كل تقسيم. أسماء sdX قد تتبدل بين إقلاعات عند إضافة أقراص؛ UUID ثابت لذا fstab يستخدمه. جهاز بلا نظام ملفات خام لا يركب؛ mkfs يهيئه ويمحو ما كان — أخطر أمر بعد rm -rf إن أخطأت الجهاز.",
      "ext4 افتراضي Debian/Ubuntu ناضج وموثوق، وxfs افتراضي RHEL قوي للملفات الكبيرة والتوازي. btrfs لقطات وضغط بوعي تعقيد. اختيار نظام ملفات قرار سنوات؛ الافتراضي لتوزيعتك غالبًا صواب إلا حاجة محددة موثقة. فحص وإصلاح fsck على نظام غير مركب أو عند إقلاع، لا على مركب يعمل.",
      "mount جهاز مجلد يركب مؤقتًا، وumount يفك بعد إغلاق ملفات مفتوحة — مشغول يعني عملية تستخدمه وlsof أو fuser يحددها. دائمًا في fstab: UUID ونقطة تركيب ونوع وخيارات defaults أو nofail لقرص بيانات لا يمنع إقلاعًا عند غيابه، ورقما dump/pass. سطر fstab خاطئ قد يوقف إقلاعًا في وضع طوارئ؛ اختبر mount -a قبل إعادة تشغيل.",
      "swap مساحة قرص امتداد ذاكرة عند ضغط: ملف swap أو تقسيم، swapon --show يعرضه. لا يعوض RAM بطيئًا بمراحل؛ شبكة أمان ضد OOM لا أداء. LVM طبقة مرونة: أقراص فيزيائية تجمع مجموعة وتقطع أحجامًا منطقية توسع وتقلص ولقطات — معيار خوادم مؤسسية، وتعقيد يدار بأدواته pv وvg وlv.",
    ],
    explanationEn: [
      "lsblk is a device tree: disk sda, partitions sda1/sda2, mount points, sizes. blkid shows each partition's UUID and filesystem type. sdX names can shuffle between boots when disks are added; UUID is stable, hence fstab uses it. A raw device without filesystem does not mount; mkfs formats and erases what was—most dangerous command after rm -rf if you pick the wrong device.",
      "ext4 is Debian/Ubuntu's mature reliable default; xfs is RHEL's default, strong for large files and parallelism. btrfs offers snapshots and compression with complexity awareness. Filesystem choice is a years decision; your distribution's default is usually right absent a documented specific need. fsck checks/repairs on an unmounted filesystem or at boot, not on a live mounted one.",
      "mount device directory attaches temporarily; umount detaches after open files close—busy means a process uses it, lsof or fuser identifies. Permanently in fstab: UUID, mount point, type, options defaults or nofail for a data disk not blocking boot when absent, dump/pass numbers. A wrong fstab line can halt boot into emergency mode; test mount -a before rebooting.",
      "Swap is disk space extending memory under pressure: swap file or partition; swapon --show displays. It does not replace RAM, slower by orders; a safety net against OOM, not performance. LVM is a flexibility layer: physical disks pooled into a group, carved into logical volumes that expand, shrink, snapshot—enterprise server standard, complexity managed with pv, vg, lv tools.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة أقراص نظامك قراءة آمنة",
          en: "Your system's disk map, safely read",
        },
        paragraphs: {
          ar: [
            "lsblk -f يعرض نوعًا وUUID وتركيبًا في جدول واحد. findmnt شجرة تركيبات حية. قارن df بlsblk: الأول مساحة أنظمة مركبة، الثاني أجهزة وتقسيمات ولو غير مركبة.",
            "قرص جديد غير مركب يظهر lsblk بلا نقطة تركيب؛ هذه بداية تشخيص لا خطأ بحد ذاته.",
          ],
          en: [
            "lsblk -f shows type, UUID, mount in one table. findmnt is the live mount tree. Compare df with lsblk: first is mounted filesystem space, second devices and partitions even unmounted.",
            "A new unmounted disk appears in lsblk with no mount point; that is diagnosis start, not itself an error.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# خريطة قرص، قراءة فقط\nlsblk -f | head -15\necho ---; findmnt -t ext4,xfs,btrfs 2>/dev/null | head -5 || findmnt / \ndf -h / | tail -1",
          explanation: {
            ar: "أجهزة وأنواع وUUID وتركيبات في خريطة واحدة.",
            en: "Devices, types, UUIDs, mounts in one map.",
          },
          expectedOutput:
            "NAME FSTYPE UUID MOUNTPOINTS\nsda\n├─sda1 ext4 ... / (example)",
        },
        table: {
          title: {
            ar: "قرار: نظام ملفات لأي حالة؟",
            en: "Decision: filesystem for which case?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["افتراضي Ubuntu/Debian", "ext4", "نضج وموثوقية"],
              cellsEn: [
                "Ubuntu/Debian default",
                "ext4",
                "Maturity, reliability",
              ],
            },
            {
              cellsAr: ["افتراضي RHEL ملفات كبيرة", "xfs", "توازي وملفات ضخمة"],
              cellsEn: [
                "RHEL default, large files",
                "xfs",
                "Parallelism, huge files",
              ],
            },
            {
              cellsAr: ["لقطات وضغط واعٍ", "btrfs", "مزايا بتعقيد يدار"],
              cellsEn: [
                "Snapshots/compression aware",
                "btrfs",
                "Features with managed complexity",
              ],
            },
            {
              cellsAr: ["تبادل مع ويندوز", "exFAT/NTFS", "توافق لا نظام جذري"],
              cellsEn: [
                "Exchange with Windows",
                "exFAT/NTFS",
                "Compatibility, not root system",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: mkfs على جهاز خطأ محو فوري",
            en: "Warning: mkfs on the wrong device is instant erasure",
          },
          body: {
            ar: "تحقق اسم وحجم وUUID ثلاث مرات؛ لا توجد تراجع بعد تهيئة قرص نظام.",
            en: "Verify name, size, UUID three times; no undo after formatting a system disk.",
          },
        },
      },
      {
        title: {
          ar: "fstab سطرًا سطرًا واختبار mount -a",
          en: "fstab line by line and mount -a test",
        },
        paragraphs: {
          ar: [
            "سطر fstab ستة حقول: جهاز أو UUID، نقطة تركيب، نوع، خيارات، dump، pass. nofail لبيانات اختيارية، وdefaults معتاد، وro قراءة فقط لأرشيف. تعليق فوق كل سطر يشرح قرصًا وغرضًا ينقذ مهندسًا بعد سنة.",
            "بعد تعديل fstab: نسخة احتياطية، mount -a اختبار فوري يكشف خطأ وأنت حاضر، لا اكتشاف عند إقلاع ليلي.",
          ],
          en: [
            "An fstab line has six fields: device or UUID, mount point, type, options, dump, pass. nofail for optional data, defaults usual, ro read-only for archive. A comment above each line explaining disk and purpose saves an engineer a year later.",
            "After editing fstab: backup, mount -a immediate test exposing error while you are present, not discovery at a night reboot.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# اقرأ هيكل fstab (بلا تحرير)\ngrep -vE '^\\s*(#|$)' /etc/fstab 2>/dev/null | head -5 || echo 'no fstab entries visible'\necho 'UUID=xxxx /data ext4 defaults,nofail 0 2  # example data disk'",
          explanation: {
            ar: "حقول fstab وخيار nofail لقرص بيانات آمن إقلاعًا.",
            en: "fstab fields and nofail option for boot-safe data disk.",
          },
          expectedOutput: "UUID=... / ext4 defaults 0 1 (example)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: UUID دائمًا في fstab لا /dev/sdb1",
            en: "Tip: UUID always in fstab, not /dev/sdb1",
          },
          body: {
            ar: "أسماء أجهزة تتبدل؛ UUID هوية تقسيم ثابتة عبر إقلاعات وإضافات.",
            en: "Device names shuffle; UUID is a partition's stable identity across boots and additions.",
          },
        },
      },
      {
        title: {
          ar: "swap وLVM بلمحة مهندس",
          en: "Swap and LVM in an engineer's glimpse",
        },
        paragraphs: {
          ar: [
            "swapon --show وfree يعرضان swap وحجمه واستخدامه. swap ممتلئ دائمًا مع ضغط يعني RAM ناقصة لا swap أكبر حلًا وحيدًا. ملف swap أسهل تعديل حجمًا من تقسيم على أنظمة حديثة كثيرة.",
            "LVM إن وجد: pvs وvgs وlvs تعرض طبقاته. توسعة حجم منطقي ثم نظام ملفاته خطوتان مرتبتان؛ عكس الترتيب أو نسيان الثانية مساحة وهمية.",
          ],
          en: [
            "swapon --show and free display swap size and use. Permanently full swap under pressure means insufficient RAM, not bigger swap as sole fix. A swap file is easier to resize than a partition on many modern systems.",
            "If LVM exists: pvs, vgs, lvs show its layers. Expanding a logical volume then its filesystem are two ordered steps; reversing order or forgetting the second is imaginary space.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حضور Swap وLVM\nswapon --show 2>/dev/null || echo 'no swap active'\nfree -h | grep -i swap\ncommand -v lvs >/dev/null && sudo -n lvs 2>/dev/null | head -3 || echo 'LVM not present or needs sudo'",
          explanation: {
            ar: "swap فعال أو غائب وLVM حاضر أو لا بحدود معلنة.",
            en: "Swap active or absent, LVM present or not, limits declared.",
          },
          expectedOutput: "NAME TYPE SIZE USED PRIO (example)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: swap شبكة أمان لا ذاكرة إضافية",
            en: "Note: swap is a safety net, not extra memory",
          },
          body: {
            ar: "قرص أبطأ من RAM بمراحل؛ الاعتماد عليه أداءً يعني ترقية ذاكرة أو تخفيف حمل.",
            en: "Disk is orders slower than RAM; relying on it for performance means memory upgrade or load reduction.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: fstab باسم /dev/sdb1 قابل للتبدل",
          en: "Mistake: fstab with shufflable /dev/sdb1 name",
        },
        body: {
          ar: "قرص جديد قد يسرق الاسم فيركب خطأ أو يفشل إقلاع؛ UUID دائمًا.",
          en: "A new disk may steal the name, mounting wrong or failing boot; UUID always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل fstab دون mount -a اختبار",
          en: "Mistake: editing fstab without mount -a test",
        },
        body: {
          ar: "خطأ يكتشف عند إقلاع طارئ بدل جلستك الحاضرة؛ اختبر فورًا.",
          en: "Error discovered at emergency boot instead of your present session; test immediately.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تركيب قرص خارجي بخيارات تنفيذ واسعة بلا حاجة",
          en: "Mistake: mounting external disk with wide execute options needlessly",
        },
        body: {
          ar: "noexec وnosuid وnodev لوسائط غير موثوقة تقلل سطح تنفيذ خبيث.",
          en: "noexec, nosuid, nodev for untrusted media reduce malicious execution surface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة أقراص موثقة",
          en: "Exercise: documented disk map",
        },
        prompt: {
          ar: "وثّق أقراص نظامك وتقسيماتها وأنواعها وتركيباتها وswap في جدول، وحدد قرص نظام وبيانات إن وجد.",
          en: "Document your system's disks, partitions, types, mounts, swap in a table; identify system and data disks if present.",
        },
        requirements: {
          ar: ["قراءة فقط بلا تعديل.", "UUID لكل نظام ملفات رئيسي."],
          en: ["Read-only, no modification.", "UUID for each main filesystem."],
        },
        hint: {
          ar: "lsblk -f وfindmnt وswapon.",
          en: "lsblk -f, findmnt, swapon.",
        },
        solution: {
          language: "bash",
          code: "lsblk -f\nfindmnt / 2>/dev/null | head -3\nswapon --show 2>/dev/null || echo 'no swap'",
          explanation: {
            ar: "خريطة أقراص تمنع خطأ جهاز قاتل لاحقًا.",
            en: "Disk map preventing a fatal device mistake later.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سطر fstab مقترح مراجع",
          en: "Exercise: reviewed proposed fstab line",
        },
        prompt: {
          ar: "اكتب سطر fstab مقترحًا لقرص بيانات ext4 على /data بـUUID وهمي وnofail وتعليق غرض، واشرح كل حقل وخطوة اختبار mount -a.",
          en: "Write a proposed fstab line for an ext4 data disk on /data with dummy UUID, nofail, purpose comment; explain each field and mount -a test step.",
        },
        requirements: {
          ar: ["ستة حقول صحيحة الترتيب.", "اختبار ورجوع مذكوران."],
          en: ["Six fields in correct order.", "Test and rollback stated."],
        },
        hint: {
          ar: "UUID نقطة نوع خيارات 0 2 لبيانات.",
          en: "UUID, point, type, options, 0 2 for data.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/linux-lab/fstab-proposal.txt <<'EOF'\n# قرص بيانات لرفوعات تطبيق، أضيف 2026-12-28\nUUID=11111111-2222-3333-4444-555555555555 /data ext4 defaults,nofail 0 2\n# اختبار: انسخ fstab احتياطيًا، sudo mount -a، df -h /data\n# تراجع: استعد نسخة fstab احتياطية، sudo mount -a\nEOF\ncat ~/linux-lab/fstab-proposal.txt",
          explanation: {
            ar: "اقتراح مراجع باختبار ورجوع قبل لمس fstab حقيقي.",
            en: "Reviewed proposal with test and rollback before touching real fstab.",
          },
        },
      },
    ],
    takeawaysAr: [
      "lsblk خريطة أجهزة وblkid UUID ونوع وfindmnt تركيبات حية.",
      "ext4 وxfs افتراضيا توزيعات؛ اختيار نظام ملفات قرار سنوات.",
      "fstab بـUUID وnofail لبيانات وmount -a اختبار قبل إقلاع.",
      "swap شبكة أمان ضد OOM لا بديل RAM أداءً.",
      "mkfs وfstab أخطر تعديلات؛ تحقق ثلاثي ونسخة واختبار.",
    ],
    takeawaysEn: [
      "lsblk device map, blkid UUID/type, findmnt live mounts.",
      "ext4 and xfs are distribution defaults; filesystem choice is a years decision.",
      "fstab by UUID, nofail for data, mount -a test before reboot.",
      "Swap is OOM safety net, not RAM performance substitute.",
      "mkfs and fstab are most dangerous edits; triple-check, backup, test.",
    ],
    glossary: [
      {
        term: "Block device",
        definition: {
          ar: "جهاز كتلة كقرص يقرأ ويكتب كتلًا: /dev/sda.",
          en: "Block device like a disk read/written in blocks: /dev/sda.",
        },
      },
      {
        term: "Filesystem",
        definition: {
          ar: "نظام ملفات ينظم بيانات على تقسيم: ext4 أو xfs.",
          en: "Organizes data on a partition: ext4 or xfs.",
        },
      },
      {
        term: "Mount point",
        definition: {
          ar: "مجلد يركب عليه نظام ملفات في الشجرة.",
          en: "Directory a filesystem mounts onto in the tree.",
        },
      },
      {
        term: "UUID",
        definition: {
          ar: "معرف فريد ثابت لتقسيم يستخدم في fstab.",
          en: "Stable unique partition identifier used in fstab.",
        },
      },
      {
        term: "LVM",
        definition: {
          ar: "مدير أحجام منطقية مرنة فوق أقراص فيزيائية.",
          en: "Flexible logical volume manager over physical disks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: أقراص قراءة فقط\nlsblk -f | head -10\ndf -h / | tail -1\nswapon --show 2>/dev/null || echo 'no swap active'",
    quiz: [
      {
        questionAr:
          "قرص بيانات جديد يظهر في lsblk بلا مجلد. الخطوات المفاهيمية؟",
        questionEn:
          "A new data disk shows in lsblk with no directory. Conceptual steps?",
        optionsAr: [
          "حذفه فورًا",
          "chmod 777 للجهاز",
          "تقسيم/نظام ملفات عند حاجة، تركيب على مجلد، سطر fstab بـUUID واختبار",
          "إعادة تثبيت نظام",
        ],
        optionsEn: [
          "Delete it immediately",
          "chmod 777 the device",
          "Partition/filesystem if needed, mount on directory, fstab UUID line and test",
          "Reinstall OS",
        ],
        answer: 2,
        explanationAr: "جهاز خام يحتاج نظام ملفات وتركيبًا وديمومة fstab.",
        explanationEn: "Raw device needs filesystem, mount, fstab persistence.",
      },
      {
        questionAr:
          "سطر fstab يستخدم /dev/sdb1 وأضفت قرصًا فتبدلت الأسماء. الوقاية؟",
        questionEn:
          "An fstab line uses /dev/sdb1; adding a disk shuffled names. Prevention?",
        optionsAr: [
          "اسم أطول",
          "حذف fstab",
          "تركيب يدوي كل إقلاع فقط",
          "UUID ثابت بدل اسم جهاز متبدل",
        ],
        optionsEn: [
          "Longer name",
          "Delete fstab",
          "Manual mount every boot only",
          "Stable UUID instead of shufflable device name",
        ],
        answer: 3,
        explanationAr: "UUID هوية تقسيم لا تتغير بإضافة أقراص.",
        explanationEn: "UUID is partition identity unchanged by adding disks.",
      },
      {
        questionAr: "عدّلت fstab على خادم بعيد. قبل إعادة تشغيل؟",
        questionEn: "You edited fstab on a remote server. Before reboot?",
        optionsAr: [
          "نسخة احتياطية وsudo mount -a اختبار فوري",
          "إعادة تشغيل فورًا لاكتشاف",
          "حذف النسخة الاحتياطية",
          "chmod 777 fstab",
        ],
        optionsEn: [
          "Backup and sudo mount -a immediate test",
          "Reboot immediately to discover",
          "Delete backup",
          "chmod 777 fstab",
        ],
        answer: 0,
        explanationAr: "خطأ fstab عند إقلاع وضع طوارئ؛ اختبار حاضر ينقذ.",
        explanationEn:
          "fstab error at boot is emergency mode; present test saves.",
      },
      {
        questionAr: "swap ممتلئ دائمًا والخدمة بطيئة جدًا. الحكم المهني؟",
        questionEn:
          "Swap permanently full, service very slow. Professional judgment?",
        optionsAr: [
          "swap أكبر يحل أداءً كاملًا",
          "ضغط ذاكرة حقيقي؛ ترقية RAM أو تخفيف حمل، لا swap أكبر وحده",
          "احذف swap فورًا بلا بديل",
          "تجاهل، طبيعي دائمًا",
        ],
        optionsEn: [
          "Bigger swap fully fixes performance",
          "Real memory pressure; upgrade RAM or reduce load, not bigger swap alone",
          "Delete swap immediately, no alternative",
          "Ignore, always normal",
        ],
        answer: 1,
        explanationAr: "swap أبطأ بمراحل؛ امتلاؤه الدائم عرض نقص ذاكرة.",
        explanationEn:
          "Swap is orders slower; permanent fullness is memory shortage symptom.",
      },
    ],
  },
  {
    slug: "backup-recovery-rsync",
    titleAr:
      "النسخ الاحتياطي والاسترداد: rsync وtar وقاعدة 3-2-1 واختبار استعادة",
    titleEn:
      "Backup and recovery: rsync, tar, the 3-2-1 rule, and restore testing",
    summaryAr:
      "نسخة احتياطية لم تُختبر استعادتها أمل لا خطة. rsync يزامن بذكاء ناقلًا المتغير فقط، وtar يجمع ويضغط أرشيفًا مؤرخًا، وقاعدة 3-2-1: ثلاث نسخ على وسيطين وواحدة خارج الموقع. نبني نسخًا مجدولًا بسجل وقفل وتنبيه، ونستعيد ملفًا فعليًا في مجلد اختبار — لحظة الحقيقة التي تفصل نسخًا حقيقيًا عن طقس مطمئن.",
    summaryEn:
      "A backup whose restore was never tested is hope, not a plan. rsync syncs smartly transferring only changes; tar gathers and compresses a dated archive; the 3-2-1 rule: three copies, two media, one offsite. We build scheduled backup with log, lock, alert, and actually restore a file into a test directory—the moment of truth separating real backup from comforting ritual.",
    duration: "85 دقيقة",
    source: "https://man7.org/linux/man-pages/man1/rsync.1.html",
    prerequisitesAr: [
      "الدروس السابقة: ملفات وصلاحيات وcron وflock وسجلات.",
      "مجلد تدريب ببيانات تجريبية للنسخ والاستعادة.",
      "لن نمس بيانات حقيقية؛ محاكاة كاملة في المختبر.",
    ],
    prerequisitesEn: [
      "Previous lessons: files, permissions, cron, flock, logs.",
      "Practice folder with test data for backup and restore.",
      "We touch no real data; full simulation in the lab.",
    ],
    objectivesAr: [
      "شرح قاعدة 3-2-1 وفرق نسخ ومزامنة ولقطة وأرشيف.",
      "استخدام rsync بأعلام -a و--delete بحذر و--dry-run وشرطة أخيرة.",
      "إنشاء أرشيف tar مضغوط مؤرخ وسرد محتواه واستخراج انتقائي.",
      "جدولة نسخ بقفل وسجل وتنبيه فشل وسياسة احتفاظ.",
      "اختبار استعادة موثق بزمن وملفات وتحقق بصمة.",
    ],
    objectivesEn: [
      "Explain 3-2-1 rule and backup vs sync vs snapshot vs archive.",
      "Use rsync with -a, careful --delete, --dry-run, trailing slash.",
      "Create dated compressed tar archive, list contents, extract selectively.",
      "Schedule backup with lock, log, failure alert, retention policy.",
      "Documented restore test with time, files, checksum verification.",
    ],
    explanationAr: [
      "قاعدة 3-2-1: ثلاث نسخ من البيانات (أصل ونسختان)، على نوعي وسيط مختلفين، وواحدة خارج الموقع أو سحابية. نسخة على نفس القرص تحمي من حذف خطأ لا من موت قرص أو حريق أو فدية تشفر الكل. نسخ غير متصلة أو غير قابلة للتعديل تحمي من ransomware يصل للنسخ المتصلة. حدد RPO كم بيانات تفقد مقبولًا وRTO كم زمن استعادة مقبولًا؛ هما يحددان تكرار وطريقة النسخ.",
      "rsync مزامنة ذكية: ينقل فروق ملفات فقط، -a يحفظ صلاحيات وتواريخ وروابط، -v يعرض، --dry-run يحاكي، --delete يجعل الوجهة مرآة بحذف زائدها — قوي وخطير إن عكست مصدرًا ووجهة. شرطة أخيرة تغير معنى: rsync -a src/ dest/ ينسخ محتوى، وsrc بلا شرطة ينسخ مجلدًا داخل وجهة. عبر SSH لوجهة بعيدة بتشفير ومفاتيح.",
      "tar أرشيف: tar -czf backup-تاريخ.tar.gz مجلد يجمع ويضغط، -tzf يسرد بلا استخراج، -xzf يستخرج، واستخراج ملف واحد باسمه انتقائي. أرشيف مؤرخ بسياسة احتفاظ: يومي أسبوع وأسبوعي شهر مثلًا، وحذف قديم بfind -mtime بحذر ومسار مطلق متوقع. تشفير أرشيف خارج موقع بgpg أو أداة نسخ مشفرة؛ نسخة مكشوفة سحابية تسريب مؤجل.",
      "اختبار استعادة دوري: استخرج لمجلد اختبار، قارن عدد ملفات وبصمات sha256 عينة، شغّل تطبيقًا على بيانات مستعادة إن أمكن، وثّق زمنًا وخطوات وفجوات. نسخ مجدول بقفل flock وسجل وتنبيه فشل؛ صمت نسخ فاشل شهرًا كارثة تكتشف يوم الحاجة.",
    ],
    explanationEn: [
      "3-2-1 rule: three copies of data (original plus two), on two media types, one offsite or cloud. A copy on the same disk protects from accidental deletion, not disk death, fire, or ransomware encrypting everything. Offline or immutable copies protect from ransomware reaching connected backups. Define RPO acceptable data loss and RTO acceptable restore time; they determine backup frequency and method.",
      "rsync is smart sync: transfers only file differences; -a preserves permissions, dates, links; -v shows; --dry-run simulates; --delete mirrors destination by deleting extras—powerful and dangerous if you reverse source and destination. Trailing slash changes meaning: rsync -a src/ dest/ copies contents; src without slash copies the directory inside destination. Over SSH to a remote destination with encryption and keys.",
      "tar is archive: tar -czf backup-date.tar.gz folder gathers and compresses; -tzf lists without extracting; -xzf extracts; single-file extraction by name is selective. Dated archive with retention policy: daily for a week, weekly for a month, deleting old with find -mtime carefully and expected absolute path. Encrypt offsite archives with gpg or an encrypted backup tool; an exposed cloud copy is a delayed leak.",
      "Periodic restore test: extract to a test directory, compare file counts and sample sha256 checksums, run the app on restored data if possible, document time, steps, gaps. Scheduled backup with flock lock, log, failure alert; a silently failing backup for a month is a disaster discovered on the day of need.",
    ],
    sections: [
      {
        title: {
          ar: "rsync بمحاكاة قبل مرآة خطرة",
          en: "rsync with simulation before dangerous mirroring",
        },
        paragraphs: {
          ar: [
            "ابدأ --dry-run -v لترى ما سينقل ويحذف قبل حدوثه، خاصة مع --delete. راجع مصدرًا ووجهة وشرطة أخيرة حرفيًا؛ عكس اتجاه مع delete يمحو الأصل بمرآة فارغة.",
            "rsync عبر SSH: rsync -a -e ssh مجلد مستخدم@خادم:/مسار بمفاتيحك؛ وجهة خارج موقع تحقق 3-2-1 فعليًا.",
          ],
          en: [
            "Start --dry-run -v to see what will transfer and delete before it happens, especially with --delete. Review source, destination, trailing slash literally; reversed direction with delete erases the original with an empty mirror.",
            "rsync over SSH: rsync -a -e ssh folder user@server:/path with your keys; an offsite destination truly achieves 3-2-1.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# محاكاة rsync ثم مزامنة مختبر حقيقية\nmkdir -p ~/linux-lab/backup-src ~/linux-lab/backup-dst\necho important > ~/linux-lab/backup-src/data.txt\nrsync -av --dry-run ~/linux-lab/backup-src/ ~/linux-lab/backup-dst/\nrsync -av ~/linux-lab/backup-src/ ~/linux-lab/backup-dst/\nls -l ~/linux-lab/backup-dst/",
          explanation: {
            ar: "محاكاة تعرض ثم مزامنة حقيقية في مختبر.",
            en: "Simulation displays, then real sync in the lab.",
          },
          expectedOutput:
            "sending incremental file list\ndata.txt\ntotal size is 10",
        },
        table: {
          title: {
            ar: "قرار: أداة نسخ لأي هدف؟",
            en: "Decision: backup tool for which goal?",
          },
          headers: {
            ar: ["الهدف", "الأداة", "ملاحظة"],
            en: ["Goal", "Tool", "Note"],
          },
          rows: [
            {
              cellsAr: ["مرآة مجلد محدثة", "rsync -a", "ينقل فروق فقط"],
              cellsEn: [
                "Updated folder mirror",
                "rsync -a",
                "Transfers differences only",
              ],
            },
            {
              cellsAr: ["أرشيف مؤرخ محفوظ", "tar -czf", "لقطة زمنية مضغوطة"],
              cellsEn: [
                "Dated kept archive",
                "tar -czf",
                "Compressed time snapshot",
              ],
            },
            {
              cellsAr: [
                "خارج موقع مشفر",
                "rsync SSH / أداة مشفرة",
                "3-2-1 فعلي",
              ],
              cellsEn: [
                "Encrypted offsite",
                "rsync SSH / encrypted tool",
                "Real 3-2-1",
              ],
            },
            {
              cellsAr: [
                "استعادة سريعة نظام",
                "لقطة VM/LVM",
                "زمن استعادة قصير",
              ],
              cellsEn: [
                "Fast system restore",
                "VM/LVM snapshot",
                "Short restore time",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: --delete مع اتجاه معكوس يمحو أصلًا",
            en: "Warning: --delete with reversed direction erases the original",
          },
          body: {
            ar: "dry-run وقراءة مصدر/وجهة وشرطة أخيرة قبل كل مرآة؛ بلا استثناء.",
            en: "Dry-run and read source/destination/trailing slash before every mirror; no exceptions.",
          },
        },
      },
      {
        title: {
          ar: "tar مؤرخ وسرد واستخراج انتقائي",
          en: "Dated tar, listing, selective extraction",
        },
        paragraphs: {
          ar: [
            "أرشيف مؤرخ اسمًا يوثق نفسه. سرد -tzf قبل استخراج يتحقق محتوى ومسارات؛ أرشيف بمسارات مطلقة قد يستخرج فوق نظام إن لم تنتبه، واستخراج في مجلد اختبار فارغ دائمًا أولًا.",
            "بصمة sha256 للأرشيف تكشف تلف نقل أو تخزين؛ سجلها مع نسخة وسجل استعادة.",
          ],
          en: [
            "A date-named archive documents itself. Listing -tzf before extracting verifies contents and paths; an archive with absolute paths may extract over the system if careless—always extract into an empty test directory first.",
            "A sha256 checksum of the archive exposes transfer or storage corruption; record it with the backup and restore log.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# أرشيف tar مؤرخ + قائمة + اختبار استعادة انتقائية\narchive=~/linux-lab/backup-$(date +%F).tar.gz\ntar -czf "$archive" -C ~/linux-lab backup-src\ntar -tzf "$archive"\nsha256sum "$archive"\nmkdir -p ~/linux-lab/restore-test\ntar -xzf "$archive" -C ~/linux-lab/restore-test\ncat ~/linux-lab/restore-test/backup-src/data.txt',
          explanation: {
            ar: "أرشيف مسرود وبصمة واستعادة فعلية مقروءة.",
            en: "Archive listed, checksum, actual restore read back.",
          },
          expectedOutput: "backup-src/\nbackup-src/data.txt\nimportant",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استخرج في مجلد اختبار فارغ دائمًا",
            en: "Tip: always extract into an empty test directory",
          },
          body: {
            ar: "يحمي من كتابة فوق بيانات حية ويجعل مقارنة الاستعادة نظيفة.",
            en: "Protects from overwriting live data and makes restore comparison clean.",
          },
        },
      },
      {
        title: {
          ar: "جدولة واحتفاظ وتنبيه فشل",
          en: "Scheduling, retention, failure alerting",
        },
        paragraphs: {
          ar: [
            "مهمة نسخ ليلية: flock قفل، سجل مؤرخ، رمز خروج، تنبيه فشل، احتفاظ يحذف أرشيفات أقدم من مدة بمسار مطلق ونمط اسم ضيق. حذف احتفاظ بfind واسع خطر؛ نمط backup-*.tar.gz ومجلد مخصص فقط.",
            "وثّق RPO وRTO وموعد آخر اختبار استعادة ناجح في مكان يراه الفريق؛ نسخ بلا مالك وموعد اختبار يتحلل بصمت.",
          ],
          en: [
            "Nightly backup job: flock lock, dated log, exit code, failure alert, retention deleting archives older than a period with absolute path and narrow name pattern. Wide find retention deletion is danger; backup-*.tar.gz pattern and dedicated directory only.",
            "Document RPO, RTO, and last successful restore test date where the team sees; ownerless backup without test date silently rots.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# معاينة احتفاظ (بأسلوب تشغيل جاف: اسرد، لا تحذف)\nfind ~/linux-lab -maxdepth 1 -name 'backup-*.tar.gz' -mtime +30 -print\necho 'retention preview only; deletion needs reviewed policy'\nls -lh ~/linux-lab/backup-*.tar.gz",
          explanation: {
            ar: "معاينة احتفاظ بلا حذف؛ سياسة مراجعة قبل أتمتة حذف.",
            en: "Retention preview without deletion; reviewed policy before automating deletion.",
          },
          expectedOutput:
            "retention preview only; deletion needs reviewed policy",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: نسخة خارج موقع بلا تشفير تسريب",
            en: "Security: unencrypted offsite backup is a leak",
          },
          body: {
            ar: "شفر قبل رفع سحابي أو قرص متنقل؛ مفاتيح تشفير محفوظة منفصلة عن النسخة نفسها.",
            en: "Encrypt before cloud upload or portable disk; encryption keys stored separately from the backup itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة على نفس القرص واعتبارها حماية كاملة",
          en: "Mistake: same-disk copy considered full protection",
        },
        body: {
          ar: "موت قرص أو فدية يأخذ الأصل والنسخة معًا؛ 3-2-1 بوسيط وخارج موقع.",
          en: "Disk death or ransomware takes original and copy together; 3-2-1 with media and offsite.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ مجدول بلا اختبار استعادة أبدًا",
          en: "Mistake: scheduled backup never restore-tested",
        },
        body: {
          ar: "تكتشف تلفًا أو نقصًا يوم كارثة؛ اختبار دوري موثق بزمن وبصمات.",
          en: "Discover corruption or gaps on disaster day; periodic documented test with time and checksums.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نسخة سحابية مكشوفة بلا تشفير",
          en: "Mistake: exposed cloud backup without encryption",
        },
        body: {
          ar: "اختراق حساب سحابة يسرب كل بياناتك تاريخيًا؛ شفر ومفاتيح منفصلة.",
          en: "Cloud account compromise leaks all your historical data; encrypt, keys separate.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نسخ واستعادة كاملة في مختبر",
          en: "Exercise: full backup and restore in lab",
        },
        prompt: {
          ar: "انسخ مجلدًا بـrsync وأرشفه بـtar مؤرخًا، احذف ملفًا من مصدر تجريبي، استعده من أرشيف لمجلد اختبار وتحقق بصمة.",
          en: "Copy a folder with rsync, archive with dated tar, delete a file from the practice source, restore it from archive to a test directory, verify checksum.",
        },
        requirements: {
          ar: ["محاكاة rsync قبل تنفيذ.", "استعادة فعلية ومقارنة محتوى."],
          en: [
            "rsync simulation before executing.",
            "Actual restore and content comparison.",
          ],
        },
        hint: {
          ar: "dry-run ثم تنفيذ ثم tar ثم استخراج اختبار.",
          en: "Dry-run, execute, tar, test extraction.",
        },
        solution: {
          language: "bash",
          code: "rsync -av --dry-run ~/linux-lab/backup-src/ ~/linux-lab/backup-dst/\ntar -tzf ~/linux-lab/backup-$(date +%F).tar.gz\nsha256sum ~/linux-lab/restore-test/backup-src/data.txt ~/linux-lab/backup-src/data.txt",
          explanation: {
            ar: "استعادة مثبتة بمحتوى وبصمة لا ادعاء نسخ.",
            en: "Restore proven by content and checksum, not backup claim.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة نسخ 3-2-1 لخادم ويب",
          en: "Exercise: 3-2-1 backup plan for a web server",
        },
        prompt: {
          ar: "اكتب خطة: ما ينسخ، تكرار RPO، وسيطان، خارج موقع مشفر، احتفاظ، تنبيه فشل، اختبار استعادة دوري وRTO.",
          en: "Write a plan: what is backed up, RPO frequency, two media, encrypted offsite, retention, failure alert, periodic restore test, RTO.",
        },
        requirements: {
          ar: ["RPO وRTO معلنان بأرقام.", "خارج موقع مشفر واختبار دوري."],
          en: [
            "RPO and RTO stated in numbers.",
            "Encrypted offsite and periodic test.",
          ],
        },
        hint: {
          ar: "قاعدة بيانات وملفات موقع وإعدادات ثلاث طبقات نسخ.",
          en: "Database, site files, configs: three backup layers.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/linux-lab/backup-plan.txt <<'EOF'\nScope: DB dump + /srv/myapp + /etc/myapp configs\nRPO: 24h (nightly)  RTO: 2h restore target\nCopies: local disk archive + encrypted offsite (3-2-1)\nRetention: daily 7, weekly 4, monthly 3\nAlert: job failure message; lock flock; dated log\nRestore test: monthly to test dir, checksum sample\nEOF\ncat ~/linux-lab/backup-plan.txt",
          explanation: {
            ar: "خطة بأرقام واختبار ومالك ضمني؛ قابلة للتنفيذ والتدقيق.",
            en: "Plan with numbers, test, implicit owner; executable and auditable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "3-2-1: ثلاث نسخ وسيطان وواحدة خارج موقع مشفرة.",
      "rsync فروق ومرآة بحذر delete ومحاكاة dry-run أولًا.",
      "tar أرشيف مؤرخ يسرد ويستخرج انتقائيًا لمجلد اختبار.",
      "RPO فقد مقبول وRTO زمن استعادة يحددان طريقة وتكرارًا.",
      "استعادة مختبرة دوريًا ببصمات؛ غير ذلك أمل لا نسخ.",
    ],
    takeawaysEn: [
      "3-2-1: three copies, two media, one encrypted offsite.",
      "rsync differences and mirror with delete caution, dry-run simulation first.",
      "Dated tar archive lists and extracts selectively to test directory.",
      "RPO acceptable loss and RTO restore time determine method and frequency.",
      "Restore tested periodically with checksums; otherwise hope, not backup.",
    ],
    glossary: [
      {
        term: "3-2-1 rule",
        definition: {
          ar: "ثلاث نسخ على وسيطين وواحدة خارج الموقع.",
          en: "Three copies, two media, one offsite.",
        },
      },
      {
        term: "RPO",
        definition: {
          ar: "أقصى فقد بيانات مقبول زمنيًا.",
          en: "Maximum acceptable data loss in time.",
        },
      },
      {
        term: "RTO",
        definition: {
          ar: "أقصى زمن استعادة مقبول بعد كارثة.",
          en: "Maximum acceptable restore time after disaster.",
        },
      },
      {
        term: "rsync",
        definition: {
          ar: "مزامنة ذكية تنقل فروق ملفات فقط.",
          en: "Smart sync transferring only file differences.",
        },
      },
      {
        term: "Retention",
        definition: {
          ar: "سياسة احتفاظ نسخ وحذف قديم بمدد مقصودة.",
          en: "Policy keeping backups and deleting old by deliberate periods.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: إثبات نسخ احتياطي واستعادة\nrsync -av --dry-run ~/linux-lab/backup-src/ ~/linux-lab/backup-dst/\ntar -tzf ~/linux-lab/backup-$(date +%F).tar.gz\ncat ~/linux-lab/restore-test/backup-src/data.txt",
    quiz: [
      {
        questionAr: "نسخ ليلي على نفس قرص الخادم فقط. ما الحماية الناقصة؟",
        questionEn:
          "Nightly backup only on the server's same disk. Missing protection?",
        optionsAr: [
          "لا نقص إطلاقًا",
          "سرعة نسخ فقط",
          "اسم أرشيف أطول",
          "موت قرص أو فدية يأخذ الأصل والنسخة؛ يلزم وسيط وخارج موقع 3-2-1",
        ],
        optionsEn: [
          "No gap at all",
          "Backup speed only",
          "Longer archive name",
          "Disk death or ransomware takes original and copy; need media and offsite 3-2-1",
        ],
        answer: 3,
        explanationAr: "نسخة نفس قرص تحمي حذفًا خطأ لا كارثة قرص.",
        explanationEn:
          "Same-disk copy protects accidental deletion, not disk disaster.",
      },
      {
        questionAr: "قبل rsync --delete لمرآة إنتاج. خطوة إلزامية؟",
        questionEn:
          "Before rsync --delete mirroring production. Mandatory step?",
        optionsAr: [
          "--dry-run وقراءة مصدر ووجهة وشرطة أخيرة",
          "تنفيذ فوري بثقة",
          "حذف وجهة أولًا",
          "chmod 777",
        ],
        optionsEn: [
          "--dry-run and read source, destination, trailing slash",
          "Execute immediately in trust",
          "Delete destination first",
          "chmod 777",
        ],
        answer: 0,
        explanationAr: "اتجاه معكوس مع delete يمحو أصلًا؛ محاكاة تكشف.",
        explanationEn:
          "Reversed direction with delete erases original; simulation exposes.",
      },
      {
        questionAr: "نسخ مجدول يعمل منذ سنة بلا استعادة مختبرة. تقييم مهني؟",
        questionEn:
          "Scheduled backup running a year, never restore-tested. Professional assessment?",
        optionsAr: [
          "ممتاز بلا حاجة اختبار",
          "أمل لا خطة؛ اختبار استعادة موثق ببصمات وزمن فورًا",
          "احذف النسخ كلها",
          "زد تكرارًا فقط",
        ],
        optionsEn: [
          "Excellent, no test needed",
          "Hope, not plan; documented restore test with checksums and time immediately",
          "Delete all backups",
          "Only increase frequency",
        ],
        answer: 1,
        explanationAr: "قيمة نسخ تثبت يوم استعادة ناجحة فقط.",
        explanationEn: "Backup value is proven only on successful restore day.",
      },
      {
        questionAr: "RPO ساعة واحدة يعني ماذا عمليًا؟",
        questionEn: "RPO of one hour means what practically?",
        optionsAr: [
          "استعادة خلال ساعة",
          "قرص ساعة تشغيل",
          "فقد مقبول أقصاه ساعة بيانات؛ نسخ أو لقطات كل ساعة على الأقل",
          "احتفاظ ساعة فقط",
        ],
        optionsEn: [
          "Restore within an hour",
          "Disk runs one hour",
          "Acceptable loss at most one hour of data; backup/snapshots at least hourly",
          "Keep one hour only",
        ],
        answer: 2,
        explanationAr: "RPO فقد زمني؛ RTO زمن استعادة.",
        explanationEn: "RPO is time loss; RTO is restore time.",
      },
    ],
  },
  {
    slug: "security-hardening",
    titleAr: "الأمان الأساسي والتحصين: تحديثات وأقل امتياز وسطح هجوم صغير",
    titleEn:
      "Basic security and hardening: updates, least privilege, small attack surface",
    summaryAr:
      "تحصين لينكس ليس أداة سحرية بل طبقات مملة فعالة: تحديثات أمنية سريعة، خدمات قليلة مكشوفة، مستخدمون بأقل امتياز، SSH بمفاتيح، جدار رفض افتراضي، سجلات مراقبة، ونسخ مشفر مختبر. نفهم سطح الهجوم ونراجع خادمًا بقائمة فحص عملية: منافذ مستمعة، مستخدمو sudo، تحديثات معلقة، صلاحيات أسرار، وخدمات تعمل كـroot.",
    summaryEn:
      "Linux hardening is not a magic tool but boring effective layers: prompt security updates, few exposed services, least-privilege users, SSH keys, default-deny firewall, monitored logs, tested encrypted backup. We understand attack surface and audit a server with a practical checklist: listening ports, sudo users, pending updates, secret permissions, root-running services.",
    duration: "85 دقيقة",
    source: "https://www.cisecurity.org/cis-benchmarks",
    prerequisitesAr: [
      "كل الدروس السابقة تقريبًا: صلاحيات وSSH وجدار وحزم وسجلات ونسخ.",
      "عقلية طبقات دفاع لا حل واحد سحري.",
      "تدقيق قراءة فقط في التمارين؛ لا تغيير أمني حقيقي.",
    ],
    prerequisitesEn: [
      "Nearly all previous lessons: permissions, SSH, firewall, packages, logs, backup.",
      "Layered defense mindset, no single magic fix.",
      "Read-only audit exercises; no real security changes.",
    ],
    objectivesAr: [
      "شرح سطح الهجوم وطبقات دفاع بعمق بأمثلة خادم.",
      "تدقيق منافذ مستمعة وخدمات root ومستخدمي sudo وتحديثات معلقة.",
      "مراجعة صلاحيات أسرار وملفات قابلة كتابة عالمية وSUID شاذ.",
      "تطبيق قائمة تحصين مرتبة بأولوية خطر لا عشوائية.",
      "شرح حدود التحصين: تطبيق مخترق وسلسلة توريد وعامل بشري.",
    ],
    objectivesEn: [
      "Explain attack surface and defense-in-depth with server examples.",
      "Audit listening ports, root services, sudo users, pending updates.",
      "Review secret permissions, world-writable files, anomalous SUID.",
      "Apply an ordered hardening checklist by risk priority, not randomness.",
      "Explain hardening limits: compromised app, supply chain, human factor.",
    ],
    explanationAr: [
      "سطح الهجوم كل ما يستطيع مهاجم لمسه: منافذ مستمعة وخدمات ومستخدمون وحزم مثبتة وملفات قابلة كتابة. كل خدمة مكشوفة كود قد يحمل ثغرة؛ إيقاف ما لا تحتاج وإلغاء تثبيته أرخص تحصين. خادم ويب يحتاج 80/443 وSSH مقيدًا؛ قاعدة بيانات ولوحة إدارة لا تعرض للإنترنت أصلًا.",
      "طبقات دفاع: تحديثات ترقع معروفًا، جدار يقلل وصولًا، مفاتيح SSH تمنع تخمينًا، أقل امتياز يحصر اختراقًا، قيود systemd تصغر صندوقًا، سجلات وتنبيه يكشفان، نسخ مشفر مختبر يسترد من فدية. لا طبقة كاملة؛ مهاجم يتجاوز واحدة توقفه التالية أو تكشفه. ترتيب أولوية: مكشوف ومحدث أولًا، ثم هوية وصلاحيات، ثم كشف واسترداد.",
      "تدقيق عملي: ss مستمعون مبررون كلهم؟ systemctl خدمات root مبررة؟ مجموعة sudo أعضاؤها معروفون؟ apt تحديثات أمنية معلقة؟ ملفات أسرار 600؟ find ملفات عالمية الكتابة وSUID شاذة تستحق سؤالًا. SUID برنامج يعمل بصلاحية مالكه؛ شرعي كـsudo وpasswd، وشاذ مزروع باب خلفي.",
      "حدود صادقة: تحصين نظام لا يصلح تطبيق ويب فيه حقن SQL، ولا سلسلة توريد حزمة مخترقة، ولا مهندسًا يلصق مفتاحًا خاصًا في محادثة. أمن شامل طبقات تطبيق وبيانات وبشر وعمليات؛ كورسا أمن الويب والتشفير القادمان في المسار الموجّه يكملان الصورة.",
    ],
    explanationEn: [
      "Attack surface is everything an attacker can touch: listening ports, services, users, installed packages, writable files. Every exposed service is code possibly carrying a hole; stopping and uninstalling what you do not need is cheapest hardening. A web server needs 80/443 and restricted SSH; database and admin panel are never internet-exposed at all.",
      "Defense layers: updates patch known holes, firewall reduces reach, SSH keys prevent guessing, least privilege confines compromise, systemd restrictions shrink the box, logs and alerting detect, tested encrypted backup recovers from ransomware. No layer is complete; an attacker bypassing one is stopped or detected by the next. Priority order: exposed and updated first, then identity and permissions, then detection and recovery.",
      "Practical audit: ss listeners all justified? systemctl root services justified? sudo group members known? apt security updates pending? Secret files 600? find world-writable files and anomalous SUID deserve questions. SUID programs run with owner's privilege; legitimate like sudo and passwd, anomalous planted ones are backdoors.",
      "Honest limits: system hardening does not fix a web app with SQL injection, a compromised supply-chain package, or an engineer pasting a private key in chat. Complete security layers application, data, people, process; the coming web-security and cryptography courses in the guided path complete the picture.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق سطح هجوم بقراءة فقط",
          en: "Attack-surface audit, read-only",
        },
        paragraphs: {
          ar: [
            "اجمع مستمعين وتحديثات معلقة وأعضاء sudo وخدمات فاشلة في صورة واحدة. كل عنصر سؤال: مبرر ومالك وموعد مراجعة؟ ما بلا جواب سطح زائد يحذف أو يوثق.",
            "لا تدقق خادم غيرك بلا إذن؛ فحص منافذ وخدمات أنظمة لا تملكها قد يكون غير قانوني. مختبرك وخادمك فقط.",
          ],
          en: [
            "Gather listeners, pending updates, sudo members, failed services in one picture. Each item a question: justified, owner, review date? Whatever has no answer is excess surface to remove or document.",
            "Never audit others' servers without permission; scanning ports/services of systems you do not own may be illegal. Your lab and server only.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تدقيق تقوية قراءة فقط\nss -tln | head -10\necho ---; apt list --upgradable 2>/dev/null | tail -n +2 | wc -l\ngetent group sudo 2>/dev/null || getent group wheel 2>/dev/null || echo 'no sudo/wheel group found'\nsystemctl list-units --failed --no-legend | head -3",
          explanation: {
            ar: "مستمعون وتحديثات وامتياز وفشل في تدقيق واحد.",
            en: "Listeners, updates, privilege, failures in one audit.",
          },
          expectedOutput:
            "State Local Address:Port\nLISTEN 127.0.0.1:53 (example)",
        },
        table: {
          title: {
            ar: "قرار: طبقة دفاع لأي تهديد؟",
            en: "Decision: defense layer for which threat?",
          },
          headers: {
            ar: ["التهديد", "الطبقة", "مثال"],
            en: ["Threat", "Layer", "Example"],
          },
          rows: [
            {
              cellsAr: ["ثغرة معروفة", "تحديثات أمنية", "apt upgrade منتظم"],
              cellsEn: [
                "Known hole",
                "Security updates",
                "Regular apt upgrade",
              ],
            },
            {
              cellsAr: [
                "تخمين كلمات SSH",
                "مفاتيح ومنع كلمات",
                "PasswordAuthentication no",
              ],
              cellsEn: [
                "SSH password guessing",
                "Keys, disable passwords",
                "PasswordAuthentication no",
              ],
            },
            {
              cellsAr: [
                "اختراق تطبيق",
                "أقل امتياز وقيود systemd",
                "User مخصص ProtectSystem",
              ],
              cellsEn: [
                "App compromise",
                "Least privilege, systemd sandbox",
                "Dedicated User, ProtectSystem",
              ],
            },
            {
              cellsAr: [
                "فدية تشفير",
                "نسخ مشفر خارجي مختبر",
                "3-2-1 واستعادة دورية",
              ],
              cellsEn: [
                "Ransomware encryption",
                "Tested encrypted offsite backup",
                "3-2-1, periodic restore",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تدقيق بلا إذن على أنظمة غيرك ممنوع",
            en: "Warning: auditing others' systems without permission is forbidden",
          },
          body: {
            ar: "مهارات أمنية تطبق على مختبرك وأنظمتك بإذن صريح فقط؛ قانون وأخلاق مهنة.",
            en: "Security skills apply to your lab and systems with explicit permission only; law and professional ethics.",
          },
        },
      },
      {
        title: {
          ar: "صلاحيات أسرار وملفات شاذة",
          en: "Secret permissions and anomalous files",
        },
        paragraphs: {
          ar: [
            "ابحث في بيتك ومختبرك عن عالمية كتابة وملفات مفاتيح واسعة. على نظام كامل find واسع بطيء وضجيج؛ نطاق مقصود ومراجعة نتائج بسؤال مبرر لكل شاذ.",
            "SUID شرعي معروف قائمة قصيرة؛ جديد أو في مجلد مستخدم إنذار تحقيق فوري على خادم إنتاج.",
          ],
          en: [
            "Search your home and lab for world-writable and wide key files. System-wide find is slow and noisy; deliberate scope, review results questioning each anomaly's justification.",
            "Legitimate SUID is a known short list; a new one or in a user directory is an immediate investigation alarm on production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بحث شذوذ بنطاق مختبر\nfind ~/linux-lab -type f -perm -o+w -print\nfind ~/linux-lab -name '*.key' -o -name 'id_*' | head -5\nstat -c '%a %n' ~/linux-lab/secret.key ~/linux-lab/ssh/id_practice 2>/dev/null",
          explanation: {
            ar: "عالمية كتابة ومفاتيح وصلاحياتها في نطاق مختبر آمن.",
            en: "World-writable, keys, their permissions in safe lab scope.",
          },
          expectedOutput: "600 /home/you/linux-lab/secret.key",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ملف SUID شاذ باب خلفي محتمل",
            en: "Security: anomalous SUID file is a possible backdoor",
          },
          body: {
            ar: "برنامج يعمل بصلاحية مالكه root من مجلد مستخدم لا يمر بلا تحقيق وسجل تغيير.",
            en: "A program running as owner root from a user directory never passes without investigation and change record.",
          },
        },
      },
      {
        title: {
          ar: "قائمة تحصين مرتبة بأولوية",
          en: "Hardening checklist by priority",
        },
        paragraphs: {
          ar: [
            "ترتيب خطر: تحديثات أمنية وخدمات مكشوفة، SSH مفاتيح ومنع root وكلمات، جدار رفض افتراضي، أقل امتياز وقيود systemd، سجلات وتنبيه، نسخ مشفر مختبر، مراجعة دورية. كل بند بدليل أمر ومالك وموعد.",
            "معايير CIS Benchmarks مرجع تحصين مفصل لكل توزيعة؛ طبّق بوعي توافق تطبيقك واختبر، لا نسخ أعمى يكسر خدمة.",
          ],
          en: [
            "Risk order: security updates and exposed services, SSH keys and disable root/passwords, default-deny firewall, least privilege and systemd restrictions, logs and alerting, tested encrypted backup, periodic review. Each item with command evidence, owner, date.",
            "CIS Benchmarks are detailed hardening references per distribution; apply with app-compatibility awareness and testing, not blind copying breaking a service.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل قائمة تقوية\ncat > ~/linux-lab/hardening-checklist.txt <<'EOF'\n[ ] Security updates applied; reboot if required\n[ ] Listeners justified; DB/admin not internet-exposed\n[ ] SSH keys only; root/password login disabled (tested)\n[ ] Firewall default deny; SSH allowed before enable\n[ ] Services least-privilege users + systemd sandboxing\n[ ] Logs monitored; failure alerts working\n[ ] Encrypted backup restore-tested (date: ____)\n[ ] Sudo members and authorized_keys reviewed\nEOF\ncat ~/linux-lab/hardening-checklist.txt",
          explanation: {
            ar: "قائمة بأدلة ومواعيد لا شعارات أمنية.",
            en: "Checklist with evidence and dates, not security slogans.",
          },
          expectedOutput: "[ ] Security updates applied; reboot if required",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحصين تدريجي مختبر خير من ثورة كاسرة",
            en: "Tip: gradual tested hardening beats a breaking revolution",
          },
          body: {
            ar: "بند واحد واختبار خدمة وتوثيق؛ تحصين يكسر إنتاجًا يُعطّل كله غدًا.",
            en: "One item, service test, document; hardening breaking production gets disabled entirely tomorrow.",
          },
        },
      },
      {
        "title": {
          "ar": "سيناريو سهل أولًا: التحكم الإلزامي MAC — SELinux وAppArmor وauditd وسلامة الملفات (MAC, auditd & Integrity)",
          "en": "Easy scenario first: mandatory access control — SELinux, AppArmor, auditd, and file integrity"
        },
        "paragraphs": {
          "ar": [
            "خادم ويب واحد في مختبرك اختُرقت خدمته. الأذونات العادية تقول إن عملية الويب تستطيع قراءة ما يملكه مستخدمها — ومنه ربما مفاتيح. التحكم الإلزامي MAC (Mandatory Access Control) طبقة فوق الأذونات: سياسة نظام تحصر كل عملية في ما تحتاجه مهما طلبت. SELinux في عائلة RHEL بسياقات ووسوم، وAppArmor في Ubuntu/Debian بملفات تعريف مسارات؛ وauditd يسجّل أحداث النواة الأمنية، وAIDE يبصم الملفات المهمة ليكشف تغيّرها، وLynis يدقق التحصين بقائمة فحص.",
            "شرح سطرًا سطرًا: (1) aa-status يعرض ملفات AppArmor المحمّلة وحالتها enforce أو complain. (2) getenforce وsestatus مقابلاهما في SELinux. (3) ausearch -m avc يبحث رفض MAC في سجل auditd. (4) aide --check يقارن بصمات اليوم بخط الأساس. ابدأ في مختبرك بوضع complain لتتعلم ما ستحظره السياسة قبل فرضها، ثم انتقل إلى enforce.",
            "ثم توسّع: لا تعطّل MAC عند أول رفض؛ اقرأ الرفض وعدّل السياسة بدقة، واجعل auditd يراقب ملفات حساسة كـ/etc/passwd، وجدول AIDE وLynis دوريًا. تحصين بلا طبقة MAC يعتمد على كمال كل خدمة، ولا خدمة كاملة."
          ],
          "en": [
            "One lab web server's service is compromised. Ordinary permissions say the web process can read what its user owns — possibly including keys. Mandatory access control is a layer above permissions: system policy confines each process to what it needs whatever it requests. SELinux in the RHEL family uses contexts and labels; AppArmor in Ubuntu/Debian uses path profiles; auditd records kernel security events, AIDE fingerprints important files to detect change, and Lynis audits hardening with a checklist.",
            "Line by line: (1) aa-status shows loaded AppArmor profiles and enforce vs complain state. (2) getenforce and sestatus are the SELinux counterparts. (3) ausearch -m avc searches MAC denials in the auditd log. (4) aide --check compares today's fingerprints to baseline. Start in your lab in complain mode to learn what policy would block before enforcing, then move to enforce.",
            "Then expand: never disable MAC at the first denial; read the denial and adjust policy precisely, have auditd watch sensitive files like /etc/passwd, and schedule AIDE and Lynis periodically. Hardening without a MAC layer depends on every service being perfect, and no service is."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# Ubuntu/Debian: حالة AppArmor\nsudo aa-status | head -n 5\n# RHEL family counterpart:\n# getenforce && sestatus\n# رفض MAC في سجل auditd\nsudo ausearch -m avc -ts today 2>/dev/null | head -n 5\n# سلامة ملفات مهمة مقابل خط أساس\nsudo aide --check 2>/dev/null | tail -n 5",
          "explanation": {
            "ar": "40 ملفًا مفروضًا و2 في وضع تعلّم، وسلامة الملفات مطابقة لخط الأساس.",
            "en": "40 profiles enforced and 2 in learning mode, and file integrity matches baseline."
          },
          "expectedOutput": "apparmor module is loaded.\n42 profiles are loaded.\n40 profiles are in enforce mode.\n2 profiles are in complain mode.\nAIDE found NO differences between database and filesystem. Looks okay!!"
        },
        "callout": {
          "kind": "security",
          "title": {
            "ar": "زاوية الأمن — مختبرك أو خادمك المصرح فقط (Security Angle — Your Lab or Authorized Server Only)",
            "en": "Security angle — your lab or authorized server only"
          },
          "body": {
            "ar": "سطح الهجوم: خدمة مخترقة تتجول بحرية مستخدمها وتعدّل ملفات نظام بصمت. الدفاع: MAC مفروض وauditd وبصمات سلامة وتدقيق دوري على أنظمتك المصرحة فقط.",
            "en": "Attack surface: a compromised service roaming with its user's freedom and silently modifying system files. Defense: enforced MAC, auditd, integrity fingerprints, periodic audit on your authorized systems only."
          }
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أداة تحصين سحرية واحدة وترك تحديثات",
          en: "Mistake: one magic hardening tool, neglecting updates",
        },
        body: {
          ar: "طبقات مملة فعالة تهزم منتجًا لامعًا وثغرات معروفة مفتوحة.",
          en: "Boring effective layers beat a shiny product with known holes open.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعريض قاعدة بيانات ولوحة إدارة للإنترنت",
          en: "Mistake: exposing database and admin panel to internet",
        },
        body: {
          ar: "سطح لا يحتاجه جمهور؛ شبكة خاصة أو VPN أو SSH tunnel فقط.",
          en: "Surface the public does not need; private network, VPN, or SSH tunnel only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تحصين بلا نسخ مختبر واسترداد",
          en: "Mistake: hardening without tested backup and recovery",
        },
        body: {
          ar: "فدية أو خطأ مهندس يتجاوز تحصينًا؛ استرداد طبقة أمن أخيرة.",
          en: "Ransomware or engineer error bypasses hardening; recovery is the final security layer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق خادم مختبرك",
          en: "Exercise: audit your lab server",
        },
        prompt: {
          ar: "نفّذ تدقيق مستمعين وتحديثات وsudo وفاشلات وصلاحيات مفاتيح، واكتب ثلاثة إجراءات أولوية بأدلة.",
          en: "Run listeners, updates, sudo, failures, key-permissions audit; write three priority actions with evidence.",
        },
        requirements: {
          ar: ["قراءة فقط وبلا تغيير أمني.", "أولويات مرتبة بخطر مكشوف أولًا."],
          en: [
            "Read-only, no security changes.",
            "Priorities ordered exposed-risk first.",
          ],
        },
        hint: {
          ar: "ss وapt وgetent وstat كما في الدرس.",
          en: "ss, apt, getent, stat as in lesson.",
        },
        solution: {
          language: "bash",
          code: "ss -tln | head -8\napt list --upgradable 2>/dev/null | tail -n +2 | wc -l\ngetent group sudo 2>/dev/null || echo 'no sudo group'\nstat -c '%a %n' ~/linux-lab/secret.key",
          explanation: {
            ar: "تدقيق بدليل يتحول إجراءات مرتبة لا انطباعات.",
            en: "Evidence audit becoming ordered actions, not impressions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تحصين خادم جديد",
          en: "Exercise: new-server hardening plan",
        },
        prompt: {
          ar: "اكتب خطة أول يوم لخادم ويب جديد مرتبة من تحديثات إلى نسخ مختبر، مع اختبار بعد كل خطوة خطرة وقاعدة جلسة ثانية.",
          en: "Write a first-day plan for a new web server ordered from updates to tested backup, with test after each dangerous step and second-session rule.",
        },
        requirements: {
          ar: ["ترتيب خطر واختبارات صريحة.", "SSH وجدار بقاعدة جلسة ثانية."],
          en: [
            "Risk order and explicit tests.",
            "SSH and firewall with second-session rule.",
          ],
        },
        hint: {
          ar: "قائمة الدرس أساس؛ أضف مالكًا وموعد مراجعة.",
          en: "Lesson checklist base; add owner and review date.",
        },
        solution: {
          language: "bash",
          code: "cat ~/linux-lab/hardening-checklist.txt\necho 'Owner: ____  Review date: ____  Restore test date: ____'",
          explanation: {
            ar: "خطة أول يوم بمالك ومراجعة واختبار استعادة.",
            en: "First-day plan with owner, review, restore test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سطح هجوم صغير: خدمات مكشوفة قليلة مبررة كلها.",
      "طبقات: تحديث وجدار ومفاتيح وأقل امتياز وكشف واسترداد.",
      "تدقيق مستمعين وsudo وتحديثات وأسرار وSUID شاذ.",
      "تحصين مرتب خطرًا ومختبر تدريجيًا بدليل ومالك.",
      "حدود صادقة: تطبيق وسلسلة توريد وبشر طبقات أخرى.",
    ],
    takeawaysEn: [
      "Small attack surface: few exposed services, all justified.",
      "Layers: updates, firewall, keys, least privilege, detection, recovery.",
      "Audit listeners, sudo, updates, secrets, anomalous SUID.",
      "Hardening ordered by risk, tested gradually, with evidence and owner.",
      "Honest limits: app, supply chain, people are other layers.",
    ],
    glossary: [
      {
        term: "Attack surface",
        definition: {
          ar: "كل منفذ وخدمة وحساب يستطيع مهاجم لمسه.",
          en: "Every port, service, account an attacker can touch.",
        },
      },
      {
        term: "Defense in depth",
        definition: {
          ar: "طبقات حماية متعددة توقف أو تكشف تجاوز واحدة.",
          en: "Multiple protection layers stopping or detecting one bypass.",
        },
      },
      {
        term: "SUID",
        definition: {
          ar: "بت يجعل برنامجًا يعمل بصلاحية مالكه لا مشغّله.",
          en: "Bit making a program run as its owner, not runner.",
        },
      },
      {
        term: "Hardening",
        definition: {
          ar: "تقليل سطح هجوم وضبط آمن منهجي لنظام.",
          en: "Systematically reducing attack surface and secure configuration.",
        },
      },
      {
        term: "CIS Benchmarks",
        definition: {
          ar: "معايير تحصين مفصلة مرجعية لكل نظام.",
          en: "Detailed reference hardening standards per system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: تدقيق تقوية قراءة فقط\nss -tln | head -8\napt list --upgradable 2>/dev/null | tail -n +2 | wc -l\ngetent group sudo 2>/dev/null || echo 'no sudo group'",
    quiz: [
      {
        questionAr:
          "خادم ويب يعرض قاعدة بياناته ولوحة إدارته للإنترنت. أول إصلاح؟",
        questionEn:
          "A web server exposes its database and admin panel to the internet. First fix?",
        optionsAr: [
          "إغلاق تعريضهما: شبكة خاصة أو VPN أو نفق SSH وجدار",
          "كلمة سر أطول فقط وترك تعريض",
          "تغيير ألوان لوحة",
          "زيادة RAM",
        ],
        optionsEn: [
          "Close their exposure: private network, VPN, or SSH tunnel and firewall",
          "Longer password only, keep exposure",
          "Change panel colors",
          "Add RAM",
        ],
        answer: 0,
        explanationAr: "سطح لا يحتاجه جمهور يزال لا يجمّل.",
        explanationEn:
          "Surface the public does not need is removed, not decorated.",
      },
      {
        questionAr: "وجدت ملف SUID جديدًا في مجلد مستخدم على إنتاج. التصرف؟",
        questionEn:
          "You found a new SUID file in a user directory on production. Action?",
        optionsAr: [
          "تجاهله، SUID طبيعي دائمًا",
          "تحقيق فوري: مالك وتاريخ وسجل تغيير واحتمال باب خلفي",
          "تشغيله للتجربة",
          "chmod 777",
        ],
        optionsEn: [
          "Ignore, SUID always normal",
          "Immediate investigation: owner, date, change record, possible backdoor",
          "Run it to test",
          "chmod 777",
        ],
        answer: 1,
        explanationAr: "SUID شاذ يعمل بصلاحية مالك؛ إنذار أمني حقيقي.",
        explanationEn: "Anomalous SUID runs as owner; a real security alarm.",
      },
      {
        questionAr: "تحصين نظام ممتاز لكن تطبيق ويب فيه حقن SQL. الحكم؟",
        questionEn:
          "Excellent system hardening but web app has SQL injection. Judgment?",
        optionsAr: [
          "التحصين يكفي دائمًا",
          "احذف جدارًا",
          "طبقة نظام لا تصلح طبقة تطبيق؛ إصلاح كود واختبار أمن ويب لازم",
          "زد swap",
        ],
        optionsEn: [
          "Hardening always suffices",
          "Delete firewall",
          "System layer does not fix app layer; code fix and web-security testing required",
          "Add swap",
        ],
        answer: 2,
        explanationAr: "دفاع بعمق طبقات؛ ثغرة تطبيق تتجاوز تحصين نظام.",
        explanationEn:
          "Defense in depth is layers; app hole bypasses system hardening.",
      },
      {
        questionAr: "أولوية تحصين خادم مكشوف بتحديثات أمنية معلقة شهرًا؟",
        questionEn:
          "Hardening priority for an exposed server with month-pending security updates?",
        optionsAr: [
          "تغيير منفذ SSH فقط",
          "ألوان طرفية",
          "حذف سجلات",
          "تطبيق تحديثات أمنية بخطة وفحص قبل زينة تحصين أخرى",
        ],
        optionsEn: [
          "Change SSH port only",
          "Terminal colors",
          "Delete logs",
          "Apply security updates with plan and check before other hardening decoration",
        ],
        answer: 3,
        explanationAr: "ثغرات معروفة مكشوفة أعلى خطر فوري.",
        explanationEn: "Known exposed holes are highest immediate risk.",
      },
    ],
  },
  {
    slug: "troubleshooting-method",
    titleAr: "منهج استكشاف الأخطاء: من عرض إلى سبب جذري بلا تخمين",
    titleEn:
      "Troubleshooting methodology: from symptom to root cause without guessing",
    summaryAr:
      "مهندس جيد لا يعرف كل جواب بل يملك منهجًا: عرّف عرضًا بدقة، ما الذي تغير؟، اعزل طبقة، اختبر فرضية واحدة، اقرأ سجلًا ورسالة خطأ حرفيًا، أصلح سببًا جذريًا، تحقق، وثّق. نطبق على أعطال لينكس كلاسيكية: خدمة لا تبدأ، قرص ممتلئ، صلاحيات، DNS، ذاكرة OOM، ومنفذ مشغول — بأسئلة مرتبة وأوامر لكل سؤال.",
    summaryEn:
      "A good engineer does not know every answer but owns a method: define the symptom precisely, what changed, isolate a layer, test one hypothesis, read logs and error messages literally, fix root cause, verify, document. We apply it to classic Linux faults: service not starting, full disk, permissions, DNS, OOM memory, busy port—with ordered questions and a command per question.",
    duration: "85 دقيقة",
    source: "https://www.freedesktop.org/software/systemd/man/systemctl.html",
    prerequisitesAr: [
      "كل مهارات الكورس السابقة أدوات هذا المنهج.",
      "عقلية فرضية واختبار لا تغييرات عشوائية متزامنة.",
      "أمثلة محاكاة آمنة في مختبر.",
    ],
    prerequisitesEn: [
      "All previous course skills are this method's tools.",
      "Hypothesis-and-test mindset, no simultaneous random changes.",
      "Safe simulated examples in the lab.",
    ],
    objectivesAr: [
      "تطبيق منهج: عرض وتغير وطبقة وفرضية واختبار وإصلاح وتحقق وتوثيق.",
      "قراءة رسالة خطأ حرفيًا واستخراج ملف وسطر وسبب منها.",
      "تشخيص خدمة فاشلة وقرص ممتلئ وصلاحيات ومنفذ مشغول بترتيب.",
      "التمييز بين سبب جذري وعرض وإصلاح مؤقت ونهائي.",
      "كتابة تقرير حادث قصير يمنع تكرار عطل.",
    ],
    objectivesEn: [
      "Apply method: symptom, change, layer, hypothesis, test, fix, verify, document.",
      "Read an error message literally, extracting file, line, cause.",
      "Diagnose failed service, full disk, permissions, busy port in order.",
      "Distinguish root cause, symptom, temporary vs permanent fix.",
      "Write a short incident report preventing recurrence.",
    ],
    explanationAr: [
      "ابدأ بعرض دقيق قابل قياس: «الموقع لا يعمل» ليست عرضًا؛ «curl يعيد 502 منذ 14:03 وخدمة التطبيق فاشلة» عرض. اسأل ما الذي تغير؟ نشر أو تحديث أو إعداد أو قرص امتلأ تدريجيًا أو شهادة انتهت. أغلب أعطال إنتاج تتبع تغييرًا؛ سجل تغييراتك يجعل السؤال قابل جواب.",
      "اعزل طبقة: شبكة أم خدمة أم تطبيق أم بيانات أم صلاحيات أم موارد؟ اختبار كل طبقة بأمر: ss يستمع؟ curl محلي يرد؟ journal يقول؟ df ممتلئ؟ free ضغط؟ فرضية واحدة في كل مرة وتغيير واحد ثم قياس؛ تغييرات متزامنة عشوائية قد تصلح صدفة وتخفي سببًا يعود.",
      "رسالة خطأ نص ثمين اقرأه حرفيًا: ملف وسطر وسبب مثل Permission denied وAddress already in use وNo space left وConnection refused لكل منها معنى دقيق مختلف. Connection refused خدمة لا تستمع أو جدار يرفض بنشاط، وtimeout صمت جدار أو شبكة، و502 وكيل حي وتطبيق خلفي ميت. ترجمة رسالة لطبقة تختصر نصف التشخيص.",
      "أصلح سببًا جذريًا لا عرضًا: إعادة تشغيل خدمة تملأ قرصًا بسجل يعيد العطل؛ تدوير سجل وحد حجم إصلاح. تحقق باختبار العرض الأصلي ومراقبة فترة، ووثق تقرير حادث: زمن وعرض وسبب وإصلاح ووقاية. بلا توثيق يعاد اكتشاف العطل نفسه بألم جديد.",
    ],
    explanationEn: [
      "Start with a precise measurable symptom: 'site doesn't work' is not a symptom; 'curl returns 502 since 14:03 and app service failed' is. Ask what changed? Deploy, update, config, disk gradually filling, certificate expiring. Most production faults follow a change; your change log makes the question answerable.",
      "Isolate a layer: network, service, app, data, permissions, resources? Test each layer with a command: ss listening? Local curl replies? Journal says? df full? free pressure? One hypothesis at a time, one change, then measure; simultaneous random changes may fix by chance and hide a returning cause.",
      "An error message is precious text; read it literally: file, line, cause like Permission denied, Address already in use, No space left, Connection refused each with distinct precise meaning. Connection refused is service not listening or actively rejecting firewall; timeout is firewall/network silence; 502 is live proxy, dead backend app. Translating a message to a layer shortens half the diagnosis.",
      "Fix root cause, not symptom: restarting a service filling disk with a log returns the fault; log rotation and size cap are the fix. Verify by testing the original symptom and monitoring a period; document an incident report: time, symptom, cause, fix, prevention. Without documentation the same fault is rediscovered with new pain.",
    ],
    sections: [
      {
        title: {
          ar: "أعطال كلاسيكية بأسئلة مرتبة",
          en: "Classic faults with ordered questions",
        },
        paragraphs: {
          ar: [
            "خدمة لا تبدأ: status ورمز خروج، journal سبب، وحدة ومسارات، صلاحيات مستخدم خدمة، منفذ مشغول ss، قرص وذاكرة. ترتيب من رسالة خطأ إلى موارد يمنع قفزًا لاستنتاجات.",
            "منفذ مشغول Address already in use: ss -tlnp يحدد مالكًا؛ خدمة قديمة لم تمت أو تطبيقان يتنازعان إعدادًا. قتل مالك بلا معرفته قد يقتل إنتاجًا آخر.",
          ],
          en: [
            "Service not starting: status and exit code, journal cause, unit and paths, service-user permissions, busy port ss, disk and memory. Order from error message to resources prevents jumping to conclusions.",
            "Busy port Address already in use: ss -tlnp identifies owner; an old service not dead or two apps contesting config. Killing the owner unknown may kill other production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حزمة بدء فرز أعطال\nsystemctl list-units --failed --no-legend | head -5\ndf -h / | tail -1; free -h | head -2\nss -tln | head -8\njournalctl -p err --since '1 hour ago' -n 5 --no-pager 2>/dev/null | tail -5",
          explanation: {
            ar: "فاشلات وقرص وذاكرة ومستمعون وأخطاء ساعة في لقطة.",
            en: "Failures, disk, memory, listeners, last hour errors in one snapshot.",
          },
          expectedOutput:
            "Filesystem Size Used Avail Use% Mounted on (example)",
        },
        table: {
          title: {
            ar: "قرار: رسالة خطأ لأي طبقة؟",
            en: "Decision: error message to which layer?",
          },
          headers: {
            ar: ["الرسالة", "الطبقة", "فحص أول"],
            en: ["Message", "Layer", "First check"],
          },
          rows: [
            {
              cellsAr: ["Connection refused", "خدمة/منفذ", "ss -tlnp مستمع؟"],
              cellsEn: [
                "Connection refused",
                "Service/port",
                "ss -tlnp listening?",
              ],
            },
            {
              cellsAr: ["No space left", "قرص/inode", "df -h وdf -i"],
              cellsEn: ["No space left", "Disk/inode", "df -h and df -i"],
            },
            {
              cellsAr: ["Permission denied", "صلاحيات", "ls -l وnamei -l"],
              cellsEn: [
                "Permission denied",
                "Permissions",
                "ls -l and namei -l",
              ],
            },
            {
              cellsAr: [
                "502 Bad Gateway",
                "وكيل حي خلفي ميت",
                "حالة تطبيق وسجله",
              ],
              cellsEn: [
                "502 Bad Gateway",
                "Live proxy, dead backend",
                "App status and log",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ما الذي تغير؟ أول سؤال دائمًا",
            en: "Tip: what changed? First question always",
          },
          body: {
            ar: "نشر وتحديث وإعداد وشهادة وقرص ممتلئ تدريجيًا أمهات أعطال إنتاج.",
            en: "Deploy, update, config, certificate, gradually filling disk are mothers of production faults.",
          },
        },
      },
      {
        title: {
          ar: "محاكاة عطل صلاحيات وتشخيصه",
          en: "Simulate a permissions fault and diagnose it",
        },
        paragraphs: {
          ar: [
            "أنشئ ملف إعداد تجريبيًا بصلاحية 600 مالكه أنت وخدمة وهمية بمستخدم آخر لا تقرأ؛ شخّص بls -l وثلاثية منطبقة، أصلح بمجموعة و640 لا 777، تحقق قراءة. محاكاة آمنة لعطل إنتاج يومي.",
            "رسالة Permission denied مع مسار دقيق هدية؛ تتبع كل مجلد في مسار بnamei -l يعرض صلاحيات الحلقات كلها.",
          ],
          en: [
            "Create a practice config at 600 owned by you; a dummy service as another user cannot read; diagnose with ls -l and matching triple, fix with group and 640 not 777, verify reading. Safe simulation of a daily production fault.",
            "A Permission denied message with exact path is a gift; tracing every directory in the path with namei -l shows all links' permissions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# محاكاة عطل أذونات في مختبر\nmkdir -p ~/linux-lab/fault && echo 'secret=config' > ~/linux-lab/fault/app.conf\nchmod 600 ~/linux-lab/fault/app.conf\nls -l ~/linux-lab/fault/app.conf\nnamei -l ~/linux-lab/fault/app.conf 2>/dev/null | head -8 || ls -ld ~/linux-lab ~/linux-lab/fault",
          explanation: {
            ar: "صلاحيات ملف وحلقات مسار تكشفان سبب رفض.",
            en: "File permissions and path links reveal refusal cause.",
          },
          expectedOutput: "-rw------- 1 you you app.conf",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: namei يعرض صلاحيات كل حلقة مسار",
            en: "Note: namei shows every path link's permissions",
          },
          body: {
            ar: "مجلد أب بلا x يخفي ملفًا مقروءًا؛ حلقات كاملة لا ملف وحده.",
            en: "A parent directory without x hides a readable file; full links, not file alone.",
          },
        },
      },
      {
        title: {
          ar: "تقرير حادث يمنع تكرارًا",
          en: "Incident report preventing recurrence",
        },
        paragraphs: {
          ar: [
            "تقرير قصير: زمن بداية واكتشاف، عرض، أثر، سبب جذري بدليل، إصلاح، تحقق، وقاية بمالك وموعد. بلا لوم أشخاص؛ أنظمة تسمح بخطأ تصلح أنظمة.",
            "وقاية حقيقية تغيير نظام: تنبيه قرص 80%، اختبار إعداد قبل نشر، حد سجل، فحص شهادة. «سننتبه أكثر» ليست وقاية.",
          ],
          en: [
            "Short report: start and detection time, symptom, impact, root cause with evidence, fix, verification, prevention with owner and date. No blaming people; systems allowing error get system fixes.",
            "Real prevention is system change: disk 80% alert, config test before deploy, log cap, certificate check. 'We will be more careful' is not prevention.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل تقرير حادث\ncat > ~/linux-lab/incident-template.txt <<'EOF'\nIncident: ____  Start: ____  Detected: ____\nSymptom (measurable): ____  Impact: ____\nWhat changed: ____\nRoot cause (evidence): ____\nFix: ____  Verified by: ____\nPrevention (system change, owner, date): ____\nEOF\ncat ~/linux-lab/incident-template.txt",
          explanation: {
            ar: "قالب حادث بوقاية نظامية ومالك وموعد.",
            en: "Incident template with systemic prevention, owner, date.",
          },
          expectedOutput: "Incident: ____  Start: ____  Detected: ____",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة تشغيل بلا تشخيص تمحو أدلة",
            en: "Warning: restarting without diagnosis erases evidence",
          },
          body: {
            ar: "حالة وسجل وعمليات قبل restart؛ إصلاح أعمى قد يعيد عطلًا بلا سبب معروف.",
            en: "Status, log, processes before restart; blind fixing may return a fault with unknown cause.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغييرات عشوائية متزامنة كثيرة",
          en: "Mistake: many simultaneous random changes",
        },
        body: {
          ar: "إن أصلح شيء لا تعرف أيه وإن كسر لا تعرف سببه؛ فرضية وتغيير وقياس.",
          en: "If something fixes you do not know which; if breaks, not why; hypothesis, change, measure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل أولًا وقراءة سجل لاحقًا",
          en: "Mistake: restart first, read log later",
        },
        body: {
          ar: "تمحو حالة وأدلة وتعيد عطل سبب جذري؛ التقط status وسجلًا أولًا.",
          en: "Erases state and evidence, returns root-cause fault; capture status and log first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إصلاح صلاحيات بـ777 تحت ضغط حادث",
          en: "Mistake: fixing permissions with 777 under incident pressure",
        },
        body: {
          ar: "يفتح سرًا للجميع وينسى؛ مجموعة و640 ومالك صحيح حتى في طارئ.",
          en: "Opens a secret to everyone and is forgotten; group, 640, correct owner even in emergency.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص محاكاة منفذ وصلاحيات",
          en: "Exercise: diagnose simulated port and permissions",
        },
        prompt: {
          ar: "شغّل خادم Python تجريبيًا على منفذ، حاول ثانيًا على نفس منفذ واقرأ رسالة، حدد مالكًا بـss، أوقف تجريبيًا بـTERM وتحقق.",
          en: "Run a practice Python server on a port, try a second on same port, read the message, identify owner with ss, stop practice with TERM and verify.",
        },
        requirements: {
          ar: ["رسالة خطأ حرفية موثقة.", "إيقاف مهذب وتحقق غياب مستمع."],
          en: [
            "Literal error message documented.",
            "Polite stop and verify listener absence.",
          ],
        },
        hint: {
          ar: "python3 -m http.server منفذ خلفي وss grep.",
          en: "python3 -m http.server port background and ss grep.",
        },
        solution: {
          language: "bash",
          code: "cd ~/linux-lab && python3 -m http.server 18080 >/dev/null 2>&1 & echo $! > /tmp/sanad-http.pid\nsleep 1; ss -tln | grep 18080\ncurl -sI --max-time 3 http://127.0.0.1:18080/ | head -1\nkill -TERM $(cat /tmp/sanad-http.pid); sleep 1; ss -tln | grep 18080 || echo 'port free'",
          explanation: {
            ar: "منفذ مشغول ومستمع وHTTP وإيقاف مهذب في محاكاة كاملة.",
            en: "Busy port, listener, HTTP, polite stop in full simulation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير حادث محاكى",
          en: "Exercise: simulated incident report",
        },
        prompt: {
          ar: "اكتب تقرير حادث لعطل قرص ممتلئ بسجل هارب: عرض وسبب بدليل وإصلاح ووقاية نظامية بمالك وموعد.",
          en: "Write an incident report for a full-disk runaway-log fault: symptom, evidence cause, fix, systemic prevention with owner and date.",
        },
        requirements: {
          ar: ["سبب جذري لا عرض فقط.", "وقاية نظام لا انتباه أكثر."],
          en: [
            "Root cause, not symptom only.",
            "System prevention, not more carefulness.",
          ],
        },
        hint: {
          ar: "قالب الدرس وdf وdu وlogrotate وقاية.",
          en: "Lesson template, df, du, logrotate prevention.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/linux-lab/incident-disk.txt <<'EOF'\nSymptom: app 500s, df / at 100% since 03:10\nCause: app.log 38G, no rotation (du evidence)\nFix: rotate/truncate safely, restart app, verify curl 200\nPrevention: logrotate daily+size cap, disk alert 80%\nOwner: ops  Date: this week\nEOF\ncat ~/linux-lab/incident-disk.txt",
          explanation: {
            ar: "حادث موثق بوقاية تمنع تكراره فعليًا.",
            en: "Documented incident with prevention actually stopping recurrence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عرض دقيق وما تغير وطبقة وفرضية واختبار وإصلاح وتحقق وتوثيق.",
      "رسالة خطأ حرفية تترجم لطبقة وفحص أول.",
      "تغيير واحد وقياس؛ عشوائية متزامنة تخفي سببًا.",
      "سبب جذري لا عرض؛ restart وحده ليس إصلاحًا.",
      "تقرير حادث بوقاية نظامية ومالك وموعد.",
    ],
    takeawaysEn: [
      "Precise symptom, what changed, layer, hypothesis, test, fix, verify, document.",
      "Literal error message translates to layer and first check.",
      "One change and measure; simultaneous randomness hides cause.",
      "Root cause not symptom; restart alone is not a fix.",
      "Incident report with systemic prevention, owner, date.",
    ],
    glossary: [
      {
        term: "Root cause",
        definition: {
          ar: "سبب جذري بإصلاحه لا يعود العطل.",
          en: "Underlying cause whose fix stops fault returning.",
        },
      },
      {
        term: "Hypothesis",
        definition: {
          ar: "فرضية قابلة اختبار بتغيير واحد وقياس.",
          en: "Testable supposition via one change and measurement.",
        },
      },
      {
        term: "Incident report",
        definition: {
          ar: "توثيق عطل وسبب وإصلاح ووقاية بمالك وموعد.",
          en: "Fault, cause, fix, prevention documentation with owner/date.",
        },
      },
      {
        term: "Connection refused",
        definition: {
          ar: "رفض اتصال: لا مستمع أو جدار رافض بنشاط.",
          en: "Connection rejected: no listener or actively rejecting firewall.",
        },
      },
      {
        term: "502 Bad Gateway",
        definition: {
          ar: "وكيل حي وتطبيق خلفي لا يرد صالحًا.",
          en: "Live proxy, backend app not replying validly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: لقطة فرز\nsystemctl list-units --failed --no-legend | head -3\ndf -h / | tail -1; free -h | head -2\nss -tln | head -6",
    quiz: [
      {
        questionAr: "موقع يعيد 502 وnginx يعمل. طبقة العطل الأرجح وفحصك؟",
        questionEn:
          "Site returns 502, nginx running. Likeliest fault layer and your check?",
        optionsAr: [
          "DNS حتمًا",
          "تطبيق خلفي ميت أو لا يستمع؛ حالة خدمته وسجله وss منفذه",
          "قرص ممتلئ دائمًا",
          "شهادة منتهية فقط",
        ],
        optionsEn: [
          "DNS certainly",
          "Backend app dead or not listening; its service status, log, ss port",
          "Disk always full",
          "Expired certificate only",
        ],
        answer: 1,
        explanationAr: "502 وكيل حي خلفي لا يرد؛ افحص التطبيق أولًا.",
        explanationEn: "502 is live proxy, backend silent; check app first.",
      },
      {
        questionAr:
          "خدمة تفشل وتريد إعادة تشغيلها فورًا قبل أي قراءة. اعتراض منهجي؟",
        questionEn:
          "A service fails; you want immediate restart before any reading. Methodical objection?",
        optionsAr: [
          "لا اعتراض أبدًا",
          "restart يحذف نظامًا",
          "restart يمحو حالة وأدلة وقد يعيد سببًا جذريًا؛ status وسجل أولًا",
          "سجل ممنوع",
        ],
        optionsEn: [
          "No objection ever",
          "Restart deletes OS",
          "Restart erases state/evidence and may return root cause; status and log first",
          "Logs are forbidden",
        ],
        answer: 2,
        explanationAr: "دقائق تشخيص توفر تكرار عطل غامض.",
        explanationEn:
          "Minutes of diagnosis prevent mysterious fault recurrence.",
      },
      {
        questionAr: "No space left لكن df يظهر مساحة فارغة. فحص تالٍ؟",
        questionEn: "No space left but df shows free space. Next check?",
        optionsAr: [
          "إعادة تثبيت نواة",
          "حذف journal كله",
          "chmod 777 /",
          "inodes بـdf -i وملف محذوف مفتوح lsof +L1",
        ],
        optionsEn: [
          "Reinstall kernel",
          "Delete whole journal",
          "chmod 777 /",
          "Inodes via df -i and deleted-open file lsof +L1",
        ],
        answer: 3,
        explanationAr: "نفاد inode أو محذوف مفتوح يفسران تناقضًا ظاهريًا.",
        explanationEn:
          "Inode exhaustion or deleted-open explains apparent contradiction.",
      },
      {
        questionAr: "إصلاح عطل قرص بسجل هارب بحذف سجل فقط. لماذا ناقص؟",
        questionEn:
          "Fixing a runaway-log disk fault by only deleting the log. Why incomplete?",
        optionsAr: [
          "عرض أزيل وسبب بلا تدوير وحد وتنبيه يعيد العطل",
          "حذف يكفي دائمًا",
          "سجل لا ينمو مجددًا",
          "قرص يتوسع ذاتيًا",
        ],
        optionsEn: [
          "Symptom removed; cause without rotation, cap, alert returns fault",
          "Deletion always suffices",
          "Log never grows again",
          "Disk self-expands",
        ],
        answer: 0,
        explanationAr: "سبب جذري ووقاية نظامية يكملان إصلاحًا.",
        explanationEn: "Root cause and systemic prevention complete a fix.",
      },
    ],
  },
];
