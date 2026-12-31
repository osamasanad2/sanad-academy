import type { CourseLesson } from "@/data/course-types";

export const operatingSystemsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "file-systems-inodes-directories",
    titleAr:
      "أنظمة الملفات والعقد والدلائل (File Systems, Inodes & Directories): أسماء وبيانات",
    titleEn: "File systems, inodes, and directories: names and data",
    summaryAr:
      "نظام الملفات ينظم التخزين الدائم أسماء وبيانات وصلاحيات. ندرس العقدة (Inode) حاملة الوصف، الدليل (Directory) خريطة أسماء، الروابط الصلبة والرمزية، طبقة VFS، واصفات الملفات، وصلاحيات وملكية، وكيف يترجم مسار إلى كتل قرص.",
    summaryEn:
      "A file system organizes persistent storage into names, data, and permissions. We study the inode carrying metadata, the directory as name map, hard and symbolic links, the VFS layer, file descriptors, permissions and ownership, and how a path translates to disk blocks.",
    duration: "65 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "نداءات نظام وملفات مفتوحة.",
      "تجربة مسارات وصلاحيات أساسية.",
    ],
    prerequisitesEn: [
      "System calls and open files.",
      "Basic paths and permissions experience.",
    ],
    objectivesAr: [
      "تمييز اسم ملف عن عقدته وبياناته.",
      "تتبع ترجمة مسار عبر دلائل لعقدة.",
      "مقارنة رابط صلب ورمزي حذفًا وعبور أنظمة.",
      "شرح VFS وواصفات ملفات وجداول فتح.",
      "قراءة صلاحيات وملكية وتطبيق أقل امتياز.",
    ],
    objectivesEn: [
      "Distinguish a file's name, inode, and data.",
      "Trace path translation through directories to an inode.",
      "Compare hard and symbolic links in deletion and cross-filesystem use.",
      "Explain VFS, file descriptors, and open-file tables.",
      "Read permissions and ownership; apply least privilege.",
    ],
    explanationAr: [
      "الملف في Unix ثلاث طبقات منفصلة: اسم في دليل، عقدة (Inode) تحمل الوصف — حجم ومالك وصلاحيات وأزمنة ومؤشرات كتل بيانات وعدد روابط — وكتل بيانات تحمل المحتوى. الاسم ليس الملف؛ إعادة تسمية تغير دليلًا فقط، وملفان اسمان قد يشيران لعقدة واحدة. حذف اسم ينقص عدد روابط؛ تتحرر العقدة والكتل عند صفر روابط ولا عملية فاتحة.",
      "الدليل (Directory) ملف خاص خريطة اسم إلى رقم عقدة. ترجمة مسار /home/user/report.txt تمشي دلائل: جذر يعطي عقدة home، فعقدة user، فعقدة report.txt، بفحص صلاحية تنفيذ (بحث) على كل دليل. ذاكرة ترجمة دلائل (Dentry Cache) تسرع مسارات متكررة. دليل بلا صلاحية قراءة يخفي أسماءه لكن تنفيذًا يسمح بفتح اسم معروف.",
      "رابط صلب (Hard Link) اسم إضافي لعقدة نفسها: حذف أحد الاسمين يبقي البيانات، ولا يعبر أنظمة ملفات ولا يربط دلائل عادة. رابط رمزي (Symbolic Link) ملف صغير يحمل مسارًا يتبع عند الفتح: يعبر أنظمة ويربط دلائل، لكنه ينكسر إن حذف هدفه أو نقل. اختيار بينهما قرار هوية مقابل إشارة.",
      "طبقة نظام الملفات الافتراضي (VFS) واجهة نواة موحدة فوق ext4 وXFS وNFS وproc وغيرها: عمليات open وread وwrite واحدة تترجم لتنفيذ كل نظام. واصف ملف (File Descriptor) رقم صغير في جدول عملية يشير لوصف فتح مشترك يحمل إزاحة ووضعًا؛ fork يشارك الوصف والإزاحة، وفتح مستقل يعطي إزاحة مستقلة. صلاحيات مالك/مجموعة/آخرون قراءة وكتابة وتنفيذ أساس أقل امتياز.",
    ],
    explanationEn: [
      "A Unix file is three separate layers: a name in a directory, an inode carrying metadata—size, owner, permissions, times, data-block pointers, link count—and data blocks holding content. The name is not the file; renaming changes only a directory, and two names may point to one inode. Deleting a name decrements link count; inode and blocks free at zero links and no opener.",
      "A directory is a special file mapping name to inode number. Translating /home/user/report.txt walks directories: root gives home's inode, then user's, then report.txt's, checking execute (search) permission on each directory. A dentry cache accelerates repeated paths. A directory without read permission hides its names, but execute allows opening a known name.",
      "A hard link is an extra name for the same inode: deleting one name keeps data; it cannot cross filesystems nor usually link directories. A symbolic link is a small file holding a path followed on open: crosses filesystems and links directories, but breaks if its target is deleted or moved. Choosing is identity versus pointer.",
      "The virtual file system layer is a uniform kernel interface over ext4, XFS, NFS, proc and others: single open/read/write operations dispatch to each system's implementation. A file descriptor is a small number in a process table pointing to a shared open-file description holding offset and mode; fork shares description and offset, independent open gives independent offset. Owner/group/other read/write/execute permissions ground least privilege.",
    ],
    sections: [
      {
        title: {
          ar: "اسم وعقدة وبيانات بعيون ls",
          en: "Name, inode, data through ls",
        },
        paragraphs: {
          ar: [
            "ls -li يعرض رقم عقدة وروابط ومالكًا وحجمًا؛ stat يعرض وصفًا كاملًا وأزمنة. ملفان برقم عقدة واحد رابطان صلبان لبيانات واحدة؛ تعديل أحدهما يظهر في الآخر فورًا لأنه نفس المحتوى لا نسخة.",
            "حذف ملف مفتوح في Unix يزيل اسمه ويبقي بياناته للعملية الفاتحة حتى إغلاقها — نمط ملفات مؤقتة آمنة وسبب مساحة لا تتحرر رغم حذف سجل ضخم حتى إعادة تشغيل خدمته.",
          ],
          en: [
            "ls -li shows inode number, links, owner, size; stat shows full metadata and times. Two files with one inode number are hard links to one data; editing either appears in the other instantly—same content, not a copy.",
            "Deleting an open file in Unix removes its name but keeps data for the opener until close—a safe temporary-file pattern and the reason space does not free despite deleting a huge log until its service restarts.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "touch report.txt; ln report.txt report-link.txt; ls -li report*.txt\n# same inode number, link count 2: two names, one file",
          explanation: {
            ar: "رابط صلب: اسمان وعقدة واحدة وعدد روابط اثنان.",
            en: "Hard link: two names, one inode, link count two.",
          },
          expectedOutput: "123456 -rw-r--r-- 2 user",
        },
        table: {
          title: {
            ar: "قرار: رابط صلب أم رمزي؟",
            en: "Decision: hard or symbolic link?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "السبب"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "اسم ثانٍ دائم لنفس بيانات",
                "صلب",
                "هوية واحدة لا تنكسر بحذف اسم",
              ],
              cellsEn: [
                "Permanent second name, same data",
                "Hard",
                "One identity, survives name deletion",
              ],
            },
            {
              cellsAr: [
                "إشارة لدليل أو عبر قرص",
                "رمزي",
                "يعبر أنظمة ويربط دلائل",
              ],
              cellsEn: [
                "Point to directory or across disk",
                "Symbolic",
                "Crosses filesystems, links directories",
              ],
            },
            {
              cellsAr: [
                "اختصار قابل لإعادة توجيه",
                "رمزي",
                "تغيير هدف بلا لمس بيانات",
              ],
              cellsEn: [
                "Redirectable shortcut",
                "Symbolic",
                "Retarget without touching data",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "واصفات وجداول فتح وإزاحات",
          en: "Descriptors, open tables, offsets",
        },
        paragraphs: {
          ar: [
            "كل عملية تبدأ بواصفات 0 إدخال و1 إخراج و2 أخطاء. open يعيد أدنى رقم حر. وصف الفتح يحمل إزاحة قراءة/كتابة تتقدم مع كل عملية؛ أب وابن بعد fork يتشاركان الإزاحة فيكملان حيث وقف الآخر، بينما فتحان مستقلان لنفس ملف بإزاحتين منفصلتين قد يتصارعان كتابة.",
            "تسرب واصفات — فتح بلا إغلاق — ينفد حد عملية فيفشل فتح جديد بخطأ EMFILE رغم قرص سليم. راقب /proc/<pid>/fd عند خدمة تتدهور بعد أيام.",
          ],
          en: [
            "Every process starts with descriptors 0 input, 1 output, 2 errors. open returns the lowest free number. The open description holds a read/write offset advancing per operation; parent and child after fork share offset, continuing where the other stopped, while two independent opens of one file have separate offsets and may race writing.",
            "Descriptor leaks—opening without closing—exhaust a process limit, failing new opens with EMFILE despite a healthy disk. Watch /proc/<pid>/fd for a service degrading after days.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import os\nfd=os.open('/tmp/demo.txt', os.O_CREAT|os.O_RDWR)\nos.write(fd,b'hello world')\nprint('offset now', os.lseek(fd,0,os.SEEK_CUR))\nos.lseek(fd,6,os.SEEK_SET); print(os.read(fd,5))\nos.close(fd)",
          explanation: {
            ar: "إزاحة واصف تتقدم وتُضبط صراحة بـlseek.",
            en: "Descriptor offset advances and is set explicitly with lseek.",
          },
          expectedOutput: "offset now 11\nb'world'",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أغلق بواصف سياق دائمًا",
            en: "Tip: always close with context managers",
          },
          body: {
            ar: "with open في Python وRAII في C++ يغلقان حتى عند استثناءات؛ تسرب واصفات عطل زمني صامت.",
            en: "Python with-open and C++ RAII close even on exceptions; descriptor leaks are silent time faults.",
          },
        },
      },
      {
        title: {
          ar: "صلاحيات وملكية وأقل امتياز",
          en: "Permissions, ownership, least privilege",
        },
        paragraphs: {
          ar: [
            "صلاحيات rwx لمالك ومجموعة وآخرين: ملف 640 يقرأه مالك ويكتبه، مجموعة تقرأ، آخرون لا شيء. دليل تنفيذ بحث، قراءة سرد أسماء، كتابة إنشاء وحذف أسماء — حذف ملف صلاحية دليل لا ملف، مفاجأة شائعة. بت لاصق (Sticky) على /tmp يمنع حذف ملفات غيرك رغم كتابة دليل مشتركة.",
            "خدمات تعمل بحساب مخصص أقل امتياز وملفات إعداد 600 وأسرار خارج مستودعات: صلاحيات خط دفاع أول عند اختراق عملية، تحد ما يستطيع المهاجم قراءته أو تعديله.",
          ],
          en: [
            "rwx permissions for owner, group, others: file 640 owner reads/writes, group reads, others nothing. Directory execute is search, read is list names, write is create/delete names—deleting a file is directory permission, not file, a common surprise. The sticky bit on /tmp prevents deleting others' files despite shared directory write.",
            "Services running as dedicated least-privilege accounts, config files 600, secrets outside repositories: permissions are a first defense line when a process is compromised, bounding what an attacker can read or modify.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "chmod 640 report.txt; ls -l report.txt\n# -rw-r----- owner rw, group r, others none",
          explanation: {
            ar: "صلاحية 640: مالك كامل ومجموعة قراءة وآخرون لا شيء.",
            en: "Permission 640: owner full, group read, others none.",
          },
          expectedOutput: "-rw-r----- 1 user group",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: chmod 777 ليس حلًا",
            en: "Warning: chmod 777 is not a solution",
          },
          body: {
            ar: "يفتح بيانات للكل ويخفي سبب صلاحية حقيقي؛ حدد مالكًا ومجموعة وصلاحية دنيا بدلًا منه.",
            en: "It opens data to everyone and hides the real permission cause; set owner, group, and minimal rights instead.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف اسم يعني تحرير مساحة فورًا",
          en: "Mistake: deleting a name frees space immediately",
        },
        body: {
          ar: "ملف مفتوح أو رابط آخر يبقي البيانات؛ تحقق روابط وفواتح قبل انتظار مساحة.",
          en: "An open file or another link keeps data; check links and openers before expecting space.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رابط رمزي منكسر يعني بيانات ضائعة",
          en: "Mistake: broken symlink means lost data",
        },
        body: {
          ar: "الهدف نقل أو حذف؛ البيانات قد سليمة بمكان جديد يحتاج إعادة إشارة.",
          en: "Target moved or deleted; data may be intact elsewhere needing repointing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحية ملف تمنع حذفه",
          en: "Mistake: file permission prevents its deletion",
        },
        body: {
          ar: "الحذف تعديل دليل؛ صلاحية كتابة دليل هي الحاكمة مع بت لاصق استثناء.",
          en: "Deletion modifies a directory; directory write governs, sticky bit excepting.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: روابط ومساحة", en: "Exercise: links and space" },
        prompt: {
          ar: "ملف 1GB برابطين صلبين وخدمة فاتحة له. حذف الاسمين والخدمة تعمل: متى تتحرر المساحة ولماذا؟",
          en: "A 1GB file with two hard links and a service holding it open. Both names deleted while service runs: when does space free and why?",
        },
        requirements: {
          ar: ["ربط روابط صفر وإغلاق فاتح.", "شرطا تحرير معًا."],
          en: [
            "Link count zero and opener close.",
            "Both freeing conditions together.",
          ],
        },
        hint: {
          ar: "العقدة تعيش بعدد روابط وفواتح.",
          en: "Inode lives by link count and openers.",
        },
        solution: {
          language: "bash",
          code: "lsof +L1 2>/dev/null | head  # deleted-but-open files holding space\n# space frees when service closes/restarts",
          explanation: {
            ar: "مساحة تتحرر عند إغلاق آخر فاتح بعد صفر روابط.",
            en: "Space frees when last opener closes after zero links.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صلاحيات خدمة",
          en: "Exercise: service permissions",
        },
        prompt: {
          ar: "خدمة تقرأ إعدادًا فيه سر وتكتب سجلات. اقترح مالكًا وصلاحيات إعداد وسجل ودليل مع تعليل أقل امتياز.",
          en: "A service reads a secret-bearing config and writes logs. Propose owner and permissions for config, log, directory with least-privilege justification.",
        },
        requirements: {
          ar: ["إعداد 600 بحساب خدمة.", "سجل ودليل بلا وصول آخرين."],
          en: [
            "Config 600 owned by service account.",
            "Log and directory with no other access.",
          ],
        },
        hint: {
          ar: "لا آخرين إطلاقًا لأسرار وسجلات.",
          en: "No others at all for secrets and logs.",
        },
        solution: {
          language: "bash",
          code: "sudo chown svc:svc /etc/app/config.yml; sudo chmod 600 /etc/app/config.yml\nsudo install -d -o svc -g svc -m 750 /var/log/app",
          explanation: {
            ar: "حساب مخصص وأسرار 600 وسجلات محصورة.",
            en: "Dedicated account, secrets 600, logs confined.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اسم في دليل، عقدة وصف، كتل بيانات: ثلاث طبقات منفصلة.",
      "رابط صلب هوية ثانية، رمزي إشارة مسار قد تنكسر.",
      "VFS واجهة موحدة، واصف رقم لوصف فتح بإزاحة.",
      "حذف اسم لا يحرر بيانات مفتوحة أو مرتبطة.",
      "صلاحيات أقل امتياز خط دفاع أول.",
    ],
    takeawaysEn: [
      "Name in directory, metadata inode, data blocks: three separate layers.",
      "Hard link is second identity; symbolic is a path pointer that can break.",
      "VFS is a uniform interface; a descriptor numbers an open description with offset.",
      "Deleting a name does not free open or linked data.",
      "Least-privilege permissions are a first defense line.",
    ],
    glossary: [
      {
        term: "العقدة (Inode)",
        definition: {
          ar: "بنية وصف ملف: مالك وصلاحيات وحجم ومؤشرات كتل.",
          en: "File metadata structure: owner, permissions, size, block pointers.",
        },
      },
      {
        term: "الدليل (Directory)",
        definition: {
          ar: "ملف خاص يربط أسماء بأرقام عقد.",
          en: "Special file mapping names to inode numbers.",
        },
      },
      {
        term: "الرابط الصلب (Hard Link)",
        definition: {
          ar: "اسم إضافي لعقدة نفسها.",
          en: "Extra name for the same inode.",
        },
      },
      {
        term: "الرابط الرمزي (Symbolic Link)",
        definition: {
          ar: "ملف يحمل مسار هدف يتبع عند الفتح.",
          en: "File holding a target path followed on open.",
        },
      },
      {
        term: "واصف الملف (File Descriptor)",
        definition: {
          ar: "رقم عملية يشير لوصف فتح بإزاحة ووضع.",
          en: "Process number referencing an open description with offset and mode.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Name != inode != data\nprint('directory: report.txt -> inode 123456 -> blocks')",
    quiz: [
      {
        questionAr: "ملفان برقم عقدة واحد يعني؟",
        questionEn: "Two files with one inode number means?",
        optionsAr: [
          "رابطان صلبان لبيانات واحدة",
          "نسختان متزامنتان",
          "رابط رمزي",
          "ملفان فارغان",
        ],
        optionsEn: [
          "Hard links to one data",
          "Two synchronized copies",
          "Symbolic link",
          "Two empty files",
        ],
        answer: 0,
        explanationAr: "عقدة واحدة بيانات واحدة اسمان.",
        explanationEn: "One inode, one data, two names.",
      },
      {
        questionAr: "حذف سجل ضخم ولم تتحرر مساحة والخدمة تعمل. السبب الأرجح؟",
        questionEn:
          "Huge log deleted, space not freed, service running. Likely cause?",
        optionsAr: [
          "قرص معطوب",
          "ملف محذوف الاسم مفتوح بالخدمة",
          "صلاحيات",
          "رابط رمزي",
        ],
        optionsEn: [
          "Broken disk",
          "Name-deleted file still open by service",
          "Permissions",
          "Symlink",
        ],
        answer: 1,
        explanationAr: "بيانات تعيش حتى إغلاق آخر فاتح.",
        explanationEn: "Data lives until last opener closes.",
      },
      {
        questionAr: "رابط يعبر أنظمة ملفات ويربط دليلًا؟",
        questionEn: "A link crossing filesystems and linking a directory?",
        optionsAr: ["صلب", "كلاهما", "رمزي", "لا أحد"],
        optionsEn: ["Hard", "Both", "Symbolic", "Neither"],
        answer: 2,
        explanationAr: "رمزي إشارة مسار حرة العبور.",
        explanationEn: "Symbolic is a freely crossing path pointer.",
      },
      {
        questionAr: "حذف ملف تحكمه صلاحية؟",
        questionEn: "Deleting a file is governed by permission on?",
        optionsAr: [
          "الملف نفسه",
          "المالك فقط دائمًا",
          "نظام الملفات كله",
          "الدليل الحاوي",
        ],
        optionsEn: [
          "The file itself",
          "Owner only always",
          "Whole filesystem",
          "Containing directory",
        ],
        answer: 3,
        explanationAr: "الحذف تعديل قائمة أسماء الدليل.",
        explanationEn: "Deletion modifies the directory's name list.",
      },
    ],
  },
  {
    slug: "file-allocation-journaling-consistency",
    titleAr:
      "تخصيص الملفات والتدوين والاتساق (Allocation, Journaling & Consistency): نجاة من انقطاع",
    titleEn:
      "File allocation, journaling, and consistency: surviving power loss",
    summaryAr:
      "كيف ترتب كتل ملف على قرص وتنجو بياناتك من انقطاع طاقة؟ تخصيص متجاور ومربوط ومفهرس، FAT وext4، تدوين (Journaling) بسجل نية، نسخ-عند-كتابة أنظمة حديثة، fsync ومتانة، وفحص اتساق fsck.",
    summaryEn:
      "How are a file's blocks arranged on disk and how does your data survive power loss? Contiguous, linked, and indexed allocation; FAT and ext4; journaling as intent log; copy-on-write modern systems; fsync and durability; fsck consistency checking.",
    duration: "65 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["عقد ودلائل وكتل بيانات."],
    prerequisitesEn: ["Inodes, directories, data blocks."],
    objectivesAr: [
      "مقارنة تخصيص متجاور ومربوط ومفهرس.",
      "شرح مؤشرات مباشرة وغير مباشرة في عقدة.",
      "وصف تدوين: نية ثم تنفيذ ثم تأكيد.",
      "تمييز كتابة مخزنة عن متينة بـfsync.",
      "اختيار نظام ملفات لحمل ومتانة مطلوبة.",
    ],
    objectivesEn: [
      "Compare contiguous, linked, and indexed allocation.",
      "Explain direct and indirect pointers in an inode.",
      "Describe journaling: intent, execute, commit.",
      "Distinguish buffered write from durable fsync.",
      "Choose a filesystem for workload and required durability.",
    ],
    explanationAr: [
      "تخصيص متجاور يضع ملفًا كتلًا متتالية: قراءة سريعة لكن تفتتًا خارجيًا ونموًا صعبًا. مربوط بسلسلة كتل كل تشير للتالية: نمو سهل ووصول عشوائي بطيء وهشاشة سلسلة. مفهرس بكتلة/عقدة مؤشرات: وصول عشوائي جيد ونمو مرن، وهو أساس Unix. FAT جدول تخصيص في الذاكرة يربط كتلًا بسلاسل، بسيط وعالمي التوافق لكن بلا تدوين أو صلاحيات غنية.",
      "عقدة ext4 تحمل مؤشرات مباشرة لملفات صغيرة ومدى (Extents) متجاورة لملفات كبيرة: بداية وطول بدل مؤشر لكل كتلة، فملف ضخم متجاور يوصف بمدى واحد. ملفات صغيرة جدًا قد تسكن داخل العقدة نفسها. تصميم يوازن ملايين ملفات صغيرة وملفات وسائط ضخمة في نظام واحد.",
      "انقطاع طاقة أثناء تحديث ملف قد يترك وصفًا يشير لكتل غير مكتوبة أو كتلًا بلا مالك. التدوين (Journaling) يكتب نية التغيير في سجل (Journal) أولًا ثم ينفذها ثم يؤكد؛ عند إقلاع يعاد تنفيذ نوايا مكتملة وتلغى ناقصة، فيعود اتساق بنية بسرعة بلا فحص قرص كامل. تدوين وصف فقط أسرع؛ تدوين بيانات كامل أبطأ وأمتن.",
      "كتابة ناجحة في ذاكرة تخزين مؤقت ليست متينة على قرص؛ fsync يجبر دفع بيانات ووصف ملف لوسائط ثابتة قبل عودة، بثمن زمن. قواعد بيانات وملفات حاسمة تتزامن بنقاط مدروسة، وملفات مؤقتة لا تحتاج. أنظمة نسخ-عند-كتابة كـZFS وBtrfs لا تعدل كتلًا حية بل تكتب جديدة وتبدل مؤشرًا ذريًا، مع مجاميع تحقق تكشف فسادًا صامتًا ولقطات رخيصة.",
    ],
    explanationEn: [
      "Contiguous allocation places a file in consecutive blocks: fast reads but external fragmentation and hard growth. Linked chains blocks each pointing next: easy growth, slow random access, fragile chain. Indexed uses a block/inode of pointers: good random access and flexible growth, the Unix basis. FAT is an in-memory allocation table chaining blocks, simple and universally compatible but without journaling or rich permissions.",
      "An ext4 inode holds direct pointers for small files and extents—contiguous runs—for large files: start and length instead of a pointer per block, so a huge contiguous file is one extent. Tiny files may live inside the inode itself. Design balances millions of small files and huge media files in one system.",
      "Power loss mid-update may leave metadata pointing to unwritten blocks or blocks ownerless. Journaling writes change intent to a journal first, then executes, then commits; on boot, complete intents replay and incomplete discard, restoring structural consistency fast without full disk scan. Metadata-only journaling is faster; full data journaling slower and sturdier.",
      "A successful write in cache is not durable on disk; fsync forces file data and metadata to stable media before returning, at time cost. Databases and critical files sync at deliberate points; temporary files need not. Copy-on-write systems like ZFS and Btrfs never modify live blocks but write new ones and atomically swap a pointer, with checksums detecting silent corruption and cheap snapshots.",
    ],
    sections: [
      {
        title: {
          ar: "مدى ext4 مقابل مؤشرات",
          en: "ext4 extents versus pointers",
        },
        paragraphs: {
          ar: [
            "ملف 1GB متجاور بمؤشر لكل 4KB يحتاج 262 ألف مؤشر؛ بمدى واحد بداية وطول يكفي إن متجاورًا فعلًا، ومديات قليلة إن متفتتًا. وصف أصغر وذاكرة مؤقتة أخف وفحص أسرع. تخصيص مؤجل (Delayed Allocation) ينتظر تجميع كتابات ليختار تجاورًا أفضل قبل حجز كتل.",
            "تفتت ملفات عمر طويل مع امتلاء قرص يبطئ قراءة متسلسلة؛ إبقاء مساحة حرة معقولة وإعادة كتابة ملفات ساخنة أو أدوات إلغاء تفتت حديثة تحفظ تجاورًا.",
          ],
          en: [
            "A contiguous 1GB file with a pointer per 4KB needs 262 thousand pointers; one extent start+length suffices if truly contiguous, few extents if fragmented. Smaller metadata, lighter cache, faster checking. Delayed allocation waits to gather writes choosing better contiguity before reserving blocks.",
            "Long-lived file fragmentation on a full disk slows sequential reads; keeping reasonable free space and rewriting hot files or modern defragmentation preserves contiguity.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "filefrag -v report.txt 2>/dev/null | head -5\n# extents count: 1 = perfectly contiguous",
          explanation: {
            ar: "عدد مديات ملف يقيس تجاوره الفعلي.",
            en: "A file's extent count measures its actual contiguity.",
          },
          expectedOutput: "report.txt: 1 extent found",
        },
        table: {
          title: {
            ar: "قرار: نظام ملفات لأي استخدام؟",
            en: "Decision: filesystem for which use?",
          },
          headers: {
            ar: ["الاستخدام", "اختيار", "سبب"],
            en: ["Use", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["خادم Linux عام", "ext4/XFS", "تدوين ونضج وأداء"],
              cellsEn: [
                "General Linux server",
                "ext4/XFS",
                "Journaling, maturity, performance",
              ],
            },
            {
              cellsAr: ["وسائط تبادل عالمية", "exFAT", "توافق واسع بلا تعقيد"],
              cellsEn: [
                "Universal exchange media",
                "exFAT",
                "Wide compatibility, simple",
              ],
            },
            {
              cellsAr: [
                "سلامة بيانات ولقطات",
                "ZFS/Btrfs",
                "مجاميع تحقق ونسخ-عند-كتابة",
              ],
              cellsEn: [
                "Data integrity and snapshots",
                "ZFS/Btrfs",
                "Checksums and copy-on-write",
              ],
            },
            {
              cellsAr: ["Windows نظام", "NTFS", "تدوين وصلاحيات وتكامل"],
              cellsEn: [
                "Windows system",
                "NTFS",
                "Journaling, permissions, integration",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تدوين خطوة بخطوة عند انقطاع",
          en: "Journaling step by step on power loss",
        },
        paragraphs: {
          ar: [
            "إنشاء ملف يعدل دليلًا وعقدة وخريطة كتل حرة: ثلاث كتابات قرص لا ذرية معًا. تدوين يسجل النية كاملة في سجل متسلسل ويزامنها، ثم يطبق على مواقعها، ثم علامة تأكيد. انقطاع قبل تأكيد سجل يلغي عملية؛ بعد تأكيد سجل وقبل تطبيق يعاد تنفيذ عند إقلاع؛ بعد تطبيق تكتمل.",
            "تدوين وصف فقط قد يبقي محتوى ملف جديد قديمًا أو صفريًا بعد انقطاع رغم بنية سليمة؛ تطبيق يحتاج محتوى متينًا يزامن ملفًا ودليله صراحة بعد كتابة وصفية ذرية بإعادة تسمية.",
          ],
          en: [
            "Creating a file modifies directory, inode, and free-block map: three disk writes not atomic together. Journaling records full intent in a sequential log and syncs it, then applies to home locations, then a commit mark. Power loss before log commit discards the operation; after log commit before apply replays on boot; after apply it is complete.",
            "Metadata-only journaling may leave new file content stale or zero after power loss despite sound structure; an app needing durable content syncs file and its directory explicitly after atomic rename-based write.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Atomic durable file update pattern\nimport os\nwith open('data.tmp','w') as f:\n    f.write('new content'); f.flush(); os.fsync(f.fileno())\nos.rename('data.tmp','data.txt')  # atomic replace\ndir_fd=os.open('.',os.O_DIRECTORY); os.fsync(dir_fd); os.close(dir_fd)\nprint('durable atomic update done')",
          explanation: {
            ar: "كتابة مؤقتة ومزامنة وإعادة تسمية ذرية ومزامنة دليل.",
            en: "Temp write, sync, atomic rename, directory sync.",
          },
          expectedOutput: "durable atomic update done",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إعادة تسمية ذرية نمط حفظ آمن",
            en: "Tip: atomic rename is the safe-save pattern",
          },
          body: {
            ar: "اكتب مؤقتًا في نفس نظام ملفات، زامن، أعد تسمية فوق الهدف: قارئ يرى قديمًا كاملًا أو جديدًا كاملًا أبدًا نصفًا.",
            en: "Write temp on same filesystem, sync, rename over target: readers see complete old or complete new, never half.",
          },
        },
      },
      {
        title: {
          ar: "اتساق وفحص ومجاميع تحقق",
          en: "Consistency, checking, checksums",
        },
        paragraphs: {
          ar: [
            "fsck يفحص بنى نظام ملفات: عقد يتيمة، كتل مزدوجة الملكية، أعداد روابط، خرائط حرة، ويصلح أو يعزل في lost+found. تدوين يقلل حاجته لإعادة تشغيل سجل فقط، لكن فساد عتاد أو برمجيات قد يستدعي فحصًا كاملًا مجدولًا ونسخًا احتياطية مختبرة — اتساق بنية لا يعني محتوى صحيحًا.",
            "مجاميع تحقق كتل في ZFS/Btrfs تكشف فسادًا صامتًا (Bit Rot) عند قراءة وتصلح من نسخة مرآة إن وجدت. RAID يحمي من موت قرص لا حذف أو فساد منطقي؛ نسخ احتياطي منفصل مختبر هو حماية البيانات الحقيقية.",
          ],
          en: [
            "fsck checks filesystem structures: orphan inodes, doubly-owned blocks, link counts, free maps, repairing or isolating into lost+found. Journaling reduces need to log replay only, but hardware or software corruption may demand scheduled full checks and tested backups—structural consistency does not mean correct content.",
            "Block checksums in ZFS/Btrfs detect silent corruption (bit rot) on read and repair from a mirror copy if present. RAID protects against disk death, not deletion or logical corruption; separate tested backup is real data protection.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "df -h / ; mount | grep ' on / '\n# filesystem type and space headroom at a glance",
          explanation: {
            ar: "نوع نظام ملفات جذر ومساحة حرة بنظرة.",
            en: "Root filesystem type and free headroom at a glance.",
          },
          expectedOutput: "Filesystem      Size  Used Avail",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: RAID ليس نسخًا احتياطيًا",
            en: "Warning: RAID is not backup",
          },
          body: {
            ar: "حذف أو تشفير فدية ينسخ فورًا لكل أقراص RAID؛ نسخ مؤرخة منفصلة غير متصلة تحمي.",
            en: "Deletion or ransomware replicates instantly to all RAID disks; separate dated offline copies protect.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: write ناجحة تعني بيانات على قرص",
          en: "Mistake: successful write means data on disk",
        },
        body: {
          ar: "قد تكون في تخزين مؤقت فقط؛ fsync للمتانة عند نقاط حاسمة.",
          en: "It may be only in cache; fsync for durability at critical points.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدوين يحمي محتوى كل ملف تلقائيًا",
          en: "Mistake: journaling automatically protects every file's content",
        },
        body: {
          ar: "تدوين وصف شائع يحمي بنية؛ محتوى متين يحتاج مزامنة تطبيق صريحة.",
          en: "Common metadata journaling protects structure; durable content needs explicit app sync.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرص ممتلئ 100% مجرد إزعاج",
          en: "Mistake: 100% full disk is mere annoyance",
        },
        body: {
          ar: "أنظمة ملفات تحتاج هامشًا لتخصيص وتدوين وتجاور؛ امتلاء يكسر خدمات ويفتت بشدة.",
          en: "Filesystems need headroom for allocation, journaling, contiguity; fullness breaks services and fragments severely.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حفظ ذري متين",
          en: "Exercise: atomic durable save",
        },
        prompt: {
          ar: "اكتب دالة تحفظ إعدادًا JSON بنمط مؤقت ومزامنة وإعادة تسمية ومزامنة دليل، واشرح كل خطوة ضد انقطاع.",
          en: "Write a function saving JSON config via temp, sync, rename, directory sync; explain each step against power loss.",
        },
        requirements: {
          ar: ["مؤقت بنفس دليل الهدف.", "مزامنتا ملف ودليل."],
          en: [
            "Temp in same directory as target.",
            "File and directory syncs.",
          ],
        },
        hint: {
          ar: "إعادة تسمية عبر أنظمة ملفات ليست ذرية.",
          en: "Rename across filesystems is not atomic.",
        },
        solution: {
          language: "python",
          code: "import os, json\ndef save(path, data):\n    tmp=path+'.tmp'\n    with open(tmp,'w') as f:\n        json.dump(data,f); f.flush(); os.fsync(f.fileno())\n    os.rename(tmp,path)\n    dfd=os.open(os.path.dirname(path) or '.', os.O_DIRECTORY)\n    os.fsync(dfd); os.close(dfd)\nsave('/tmp/cfg.json', {'theme':'dark'}); print('saved')",
          explanation: {
            ar: "قارئ يرى قديمًا أو جديدًا كاملًا ومتينًا.",
            en: "Readers see complete old or new, durably.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار نظام ملفات",
          en: "Exercise: choose a filesystem",
        },
        prompt: {
          ar: "اختر لناقل USB تبادلي، وخادم قاعدة بيانات، وأرشيف صور عائلي طويل الأجل، مع تعليل متانة وتوافق وسلامة.",
          en: "Choose for an exchange USB drive, a database server, and a long-term family photo archive, justifying durability, compatibility, integrity.",
        },
        requirements: {
          ar: ["ثلاثة اختيارات معللة.", "تمييز توافق عن سلامة."],
          en: [
            "Three justified choices.",
            "Distinguish compatibility from integrity.",
          ],
        },
        hint: {
          ar: "أرشيف طويل يحتاج مجاميع تحقق ونسخًا.",
          en: "Long archive needs checksums and copies.",
        },
        solution: {
          language: "bash",
          code: "echo 'USB: exFAT | DB server: XFS/ext4 | archive: ZFS/Btrfs + offline backup'",
          explanation: {
            ar: "توافق للناقل، تدوين للخادم، سلامة ولقطات ونسخ للأرشيف.",
            en: "Compatibility for drive, journaling for server, integrity/snapshots/backup for archive.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مفهرس ومديات توازن وصولًا عشوائيًا ونموًا وتجاورًا.",
      "تدوين نية قبل تنفيذ يعيد اتساق بنية بعد انقطاع.",
      "fsync متانة صريحة بثمن زمن عند نقاط حاسمة.",
      "نسخ-عند-كتابة ومجاميع تحقق سلامة ولقطات حديثة.",
      "RAID توفر لا نسخ احتياطي.",
    ],
    takeawaysEn: [
      "Indexed extents balance random access, growth, contiguity.",
      "Journaling intent before execution restores structural consistency after power loss.",
      "fsync is explicit durability at time cost at critical points.",
      "Copy-on-write and checksums give modern integrity and snapshots.",
      "RAID is availability, not backup.",
    ],
    glossary: [
      {
        term: "التدوين (Journaling)",
        definition: {
          ar: "سجل نية تغييرات قبل تطبيقها لاسترداد متسق.",
          en: "Intent log of changes before applying, for consistent recovery.",
        },
      },
      {
        term: "المدى (Extent)",
        definition: {
          ar: "تشغيل كتل متجاورة يوصف ببداية وطول.",
          en: "Contiguous block run described by start and length.",
        },
      },
      {
        term: "المزامنة (fsync)",
        definition: {
          ar: "إجبار بيانات ووصف ملف لوسائط ثابتة.",
          en: "Forcing file data and metadata to stable media.",
        },
      },
      {
        term: "نسخ-عند-الكتابة (Copy-on-Write)",
        definition: {
          ar: "كتابة كتل جديدة وتبديل مؤشر ذري بدل تعديل حي.",
          en: "Writing new blocks and atomically swapping pointer instead of live edit.",
        },
      },
      {
        term: "الاتساق (Consistency)",
        definition: {
          ar: "بنى نظام ملفات متفقة بلا يتامى أو ملكية مزدوجة.",
          en: "Filesystem structures agreeing, no orphans or double ownership.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Journal: intent -> apply -> commit\nprint('crash before commit: discard; after: replay')",
    quiz: [
      {
        questionAr: "انقطاع بعد تأكيد سجل تدوين وقبل تطبيق تغيير. عند إقلاع؟",
        questionEn:
          "Power loss after journal commit, before applying change. On boot?",
        optionsAr: [
          "يعاد تنفيذ نية السجل فيكتمل باتساق",
          "يضيع التغيير حتمًا",
          "يفحص قرص كامل دائمًا",
          "تنهار بنية",
        ],
        optionsEn: [
          "Journal intent replays, completing consistently",
          "Change necessarily lost",
          "Always full disk scan",
          "Structure collapses",
        ],
        answer: 0,
        explanationAr: "سجل مؤكد مصدر حقيقة للاسترداد.",
        explanationEn: "Committed journal is recovery source of truth.",
      },
      {
        questionAr: "كتابة ملف حاسم بلا fsync ثم انقطاع. الخطر؟",
        questionEn: "Critical file write without fsync, then power loss. Risk?",
        optionsAr: [
          "لا خطر",
          "بيانات قد تكون في تخزين مؤقت فقط فتضيع أو تنقص",
          "ملف يكبر",
          "صلاحيات تتغير",
        ],
        optionsEn: [
          "No risk",
          "Data may be cache-only, lost or truncated",
          "File grows",
          "Permissions change",
        ],
        answer: 1,
        explanationAr: "متانة تحتاج دفعًا صريحًا لوسائط ثابتة.",
        explanationEn: "Durability needs explicit flush to stable media.",
      },
      {
        questionAr: "مدى extent يصف ملفًا متجاورًا بـ؟",
        questionEn: "An extent describes a contiguous file by?",
        optionsAr: [
          "مؤشر لكل كتلة",
          "اسم فقط",
          "بداية وطول تشغيل",
          "مجموع تحقق",
        ],
        optionsEn: [
          "Pointer per block",
          "Name only",
          "Start and run length",
          "Checksum",
        ],
        answer: 2,
        explanationAr: "بداية وطول يختصران آلاف مؤشرات.",
        explanationEn: "Start and length compress thousands of pointers.",
      },
      {
        questionAr: "RAID مرآة يحمي أساسًا من؟",
        questionEn: "Mirrored RAID mainly protects against?",
        optionsAr: ["حذف عرضي", "فساد منطقي", "تشفير فدية", "موت قرص واحد"],
        optionsEn: [
          "Accidental deletion",
          "Logical corruption",
          "Ransomware",
          "Single disk death",
        ],
        answer: 3,
        explanationAr: "توفر عتاد لا حماية محتوى من أخطاء منطقية.",
        explanationEn:
          "Hardware availability, not content protection from logical errors.",
      },
    ],
  },
  {
    slug: "io-devices-drivers-interrupts",
    titleAr:
      "الإدخال/الإخراج والأجهزة وبرامج التشغيل (I/O, Devices & Drivers): عتاد متنوع بواجهة واحدة",
    titleEn: "I/O, devices, and drivers: varied hardware, one interface",
    summaryAr:
      "كيف تتحدث النواة مع قرص وشبكة ولوحة مفاتيح وطابعة بواجهات موحدة؟ أجهزة كتلية وحرفية، برامج تشغيل، مقاطعات وDMA، تخزين مؤقت وتجميع، إرسال مؤجل (Spooling)، وجدولة إدخال/إخراج، ونماذج إدخال/إخراج حاجبة وغير حاجبة وغير متزامنة.",
    summaryEn:
      "How does the kernel talk to disk, network, keyboard, and printer through uniform interfaces? Block and character devices, drivers, interrupts and DMA, buffering and caching, spooling, I/O scheduling, and blocking, non-blocking, and asynchronous I/O models.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["مقاطعات وDMA ونداءات نظام."],
    prerequisitesEn: ["Interrupts, DMA, system calls."],
    objectivesAr: [
      "تمييز أجهزة كتلية وحرفية وشبكية.",
      "شرح طبقات برنامج تشغيل من نداء لعتاد.",
      "مقارنة إدخال/إخراج حاجب وغير حاجب وغير متزامن.",
      "وصف تخزين مؤقت وتجميع وإرسال مؤجل.",
      "تشخيص اختناق إدخال/إخراج بمقاييس انتظار.",
    ],
    objectivesEn: [
      "Distinguish block, character, and network devices.",
      "Explain driver layers from call to hardware.",
      "Compare blocking, non-blocking, and asynchronous I/O.",
      "Describe buffering, caching, and spooling.",
      "Diagnose I/O bottleneck via wait metrics.",
    ],
    explanationAr: [
      "أجهزة كتلية (Block Devices) كأقراص تقرأ كتلًا ثابتة بوصول عشوائي؛ حرفية (Character) كطرفيات ولوحات تيار بايتات متسلسل؛ شبكية حزم عبر مقابس لا ملفات عادية غالبًا. في Unix أجهزة تظهر ملفات في /dev بأرقام رئيسية/فرعية تحدد برنامج تشغيل ووحدة، فتفتح وتقرأ بنفس نداءات ملفات.",
      "برنامج تشغيل (Device Driver) مترجم نواة بين واجهة موحدة وأوامر عتاد خاصة: يسجل معالج مقاطعة، يجهز DMA، يدير طابور طلبات، ويترجم أخطاء عتاد لرموز مفهومة. طبقات: نظام ملفات يطلب كتلة، طبقة كتل تجدول وتدمج، برنامج تشغيل يأمر جهازًا، عتاد ينفذ ويقاطع. برنامج تشغيل معطوب بامتياز نواة قد يسقط نظامًا؛ عزل برامج تشغيل بوضع مستخدم اتجاه أمان حديث لبعض أجهزة.",
      "نماذج إدخال/إخراج: حاجب (Blocking) خيط ينام حتى اكتمال — بسيط ويحتاج خيوطًا كثيرة لتوازٍ. غير حاجب (Non-blocking) يعود فورًا بما جاهز أو EAGAIN مع استطلاع جاهزية epoll لآلاف اتصالات بخيط واحد. غير متزامن (Asynchronous) يسلّم طلبًا ويُشعر عند اكتمال، io_uring في Linux يقدم طوابير طلبات/إكمالات عالية إنتاجية. اختيار بحسب عدد اتصالات وتعقيد.",
      "تخزين مؤقت (Buffering) يمتص فروق سرعة منتج ومستهلك؛ تخزين تخبئة (Caching) يحتفظ بنسخ لقراءات متكررة؛ إرسال مؤجل (Spooling) طابور مهام لجهاز بطيء حصري كطابعة يحرر تطبيقات فورًا. جدولة إدخال/إخراج تدمج طلبات متجاورة وترتبها لتقليل حركة رأس قرص مغناطيسي أو تحسين توازي SSD، مع عدالة بين عمليات متنافسة.",
    ],
    explanationEn: [
      "Block devices like disks read fixed blocks with random access; character devices like terminals and keyboards are sequential byte streams; network devices move packets via sockets, usually not ordinary files. In Unix devices appear as /dev files with major/minor numbers identifying driver and unit, opened and read with the same file calls.",
      "A device driver is the kernel translator between uniform interface and specific hardware commands: registers an interrupt handler, sets up DMA, manages request queues, translates hardware errors to meaningful codes. Layers: filesystem requests a block, block layer schedules and merges, driver commands device, hardware executes and interrupts. A buggy privileged driver can down a system; user-mode driver isolation is a modern safety direction for some devices.",
      "I/O models: blocking sleeps a thread until completion—simple, needs many threads for parallelism. Non-blocking returns immediately with what is ready or EAGAIN, with epoll readiness polling for thousands of connections on one thread. Asynchronous submits a request and notifies on completion; Linux io_uring provides high-throughput submission/completion queues. Choice depends on connection count and complexity.",
      "Buffering absorbs producer/consumer speed differences; caching keeps copies for repeated reads; spooling queues jobs for a slow exclusive device like a printer, freeing applications immediately. I/O scheduling merges adjacent requests and orders them to reduce magnetic head movement or improve SSD parallelism, with fairness among competing processes.",
    ],
    sections: [
      {
        title: {
          ar: "رحلة قراءة كتلة عبر الطبقات",
          en: "A block read journey through layers",
        },
        paragraphs: {
          ar: [
            "قراءة ملف تخطئ تخزينًا مؤقتًا فتطلب طبقة نظام ملفات كتلة، طبقة كتل تدمجها مع طلبات مجاورة وتجدولها، برنامج تشغيل NVMe يضع أمرًا في طابور جهاز وDMA ينقل لذاكرة، مقاطعة اكتمال توقظ خيطًا منتظرًا. كل طبقة تجرد ما تحتها وتضيف سياسة.",
            "طوابير NVMe متعددة لكل نواة تسمح بملايين عمليات إدخال/إخراج بالثانية بلا قفل عالمي؛ عنق زجاجة انتقل من جهاز لبرمجيات فوقه في أنظمة حديثة سريعة.",
          ],
          en: [
            "A file read misses cache; filesystem layer requests a block, block layer merges with adjacent requests and schedules, NVMe driver places a command in a device queue and DMA transfers to memory, completion interrupt wakes the waiting thread. Each layer abstracts below and adds policy.",
            "Per-core NVMe queues allow millions of IOPS without a global lock; bottleneck has moved from device to software above it in fast modern systems.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "lsblk -o NAME,SIZE,TYPE,MOUNTPOINT\nls -l /dev/null /dev/zero 2>/dev/null | head -2",
          explanation: {
            ar: "أجهزة كتلية وحرفية بأرقام رئيسية وفرعية.",
            en: "Block and character devices with major/minor numbers.",
          },
          expectedOutput: "NAME SIZE TYPE MOUNTPOINT",
        },
        table: {
          title: {
            ar: "قرار: نموذج إدخال/إخراج خادم؟",
            en: "Decision: server I/O model?",
          },
          headers: {
            ar: ["الحمل", "النموذج", "سبب"],
            en: ["Load", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: ["اتصالات قليلة بسيطة", "حاجب بخيوط", "بساطة تصحيح"],
              cellsEn: [
                "Few simple connections",
                "Blocking with threads",
                "Debugging simplicity",
              ],
            },
            {
              cellsAr: [
                "آلاف اتصالات خاملة غالبًا",
                "غير حاجب + epoll",
                "خيط يخدم آلافًا",
              ],
              cellsEn: [
                "Thousands mostly-idle connections",
                "Non-blocking + epoll",
                "One thread serves thousands",
              ],
            },
            {
              cellsAr: [
                "قرص إنتاجية قصوى",
                "غير متزامن io_uring",
                "طوابير بلا نداءات متكررة",
              ],
              cellsEn: [
                "Maximum disk throughput",
                "Async io_uring",
                "Queues without repeated calls",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حاجب وغير حاجب عمليًا",
          en: "Blocking versus non-blocking practically",
        },
        paragraphs: {
          ar: [
            "خادم حاجب بخيط لكل اتصال ينهار ذاكرة وجدولة عند عشرة آلاف اتصال خامل معظمها. حلقة حدث غير حاجبة تخدمها بخيوط قليلة لكن مهمة حسابية طويلة واحدة تجمد كل اتصالات حلقة؛ تفريغ حساب لمجمع عمال قاعدة تصميم.",
            "مهلات لكل عملية إدخال/إخراج شرط بقاء: اتصال صامت أبديًا يحجز موردًا؛ مهلة قراءة وكتابة واتصال خامل تحرر موارد وتكشف أعطال شبكة.",
          ],
          en: [
            "A blocking thread-per-connection server collapses in memory and scheduling at ten thousand mostly-idle connections. A non-blocking event loop serves them with few threads, but one long compute task freezes all loop connections; offloading compute to a worker pool is a design rule.",
            "Timeouts on every I/O operation are survival: a forever-silent connection holds a resource; read, write, and idle timeouts free resources and expose network faults.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Non-blocking readiness idea with selectors\nimport selectors, socket\nsel=selectors.DefaultSelector()\nprint('selector ready:', type(sel).__name__)  # epoll on Linux\nsel.close()",
          explanation: {
            ar: "محدد جاهزية يراقب آلاف واصفات بخيط واحد.",
            en: "A readiness selector watches thousands of descriptors on one thread.",
          },
          expectedOutput: "selector ready: EpollSelector",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حجب حلقة حدث بحساب أو قرص",
            en: "Warning: blocking an event loop with compute or disk",
          },
          body: {
            ar: "نداء حاجب واحد في حلقة حدث يجمّد كل اتصالاتها؛ فرّغ العمل الحاجب لعمال.",
            en: "One blocking call in an event loop freezes all its connections; offload blocking work to workers.",
          },
        },
      },
      {
        title: {
          ar: "قياس اختناق إدخال/إخراج",
          en: "Measuring an I/O bottleneck",
        },
        paragraphs: {
          ar: [
            "مؤشرات: انتظار إدخال/إخراج wa في top، زمن خدمة وطابور جهاز في iostat، عمليات بالثانية وعرض نطاق مقابل حدود جهاز، عمليات D كثيرة. قرص مشغول 100% بزمن انتظار متصاعد اختناق؛ مشغول عالٍ بزمن منخفض استخدام صحي متوازٍ خاصة SSD.",
            "علاج بحسب سبب: تخزين مؤقت لقراءات متكررة، تجميع كتابات، فهارس تقلل قراءات عشوائية، جهاز أسرع، أو توزيع حمل. إضافة معالج لاختناق قرص هدر.",
          ],
          en: [
            "Indicators: I/O wait wa in top, device service and queue time in iostat, IOPS and bandwidth versus device limits, many D processes. A disk 100% busy with rising wait is a bottleneck; high busy with low wait is healthy parallel use, especially SSD.",
            "Cure by cause: cache repeated reads, batch writes, indexes reducing random reads, faster device, or load distribution. Adding CPU to a disk bottleneck is waste.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "iostat -x 1 2 2>/dev/null | head -8 || vmstat 1 2\n# await rising + util 100% = device saturated",
          explanation: {
            ar: "زمن انتظار جهاز واستغلاله يكشفان تشبعًا.",
            en: "Device await and utilization reveal saturation.",
          },
          expectedOutput: "avg-cpu:  %user",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فرّق عرض نطاق عن عمليات بالثانية",
            en: "Tip: distinguish bandwidth from IOPS",
          },
          body: {
            ar: "قراءات صغيرة عشوائية تخنق بعمليات بالثانية قبل عرض نطاق؛ ملفات ضخمة متسلسلة العكس.",
            en: "Small random reads choke on IOPS before bandwidth; huge sequential files the reverse.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خيط لكل اتصال لآلاف خاملة",
          en: "Mistake: thread per connection for thousands idle",
        },
        body: {
          ar: "ذاكرة مكدسات وتبديلات تنهار؛ حلقة حدث أو مجمع محدود أنسب.",
          en: "Stack memory and switching collapse; event loop or bounded pool fits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدخال/إخراج بلا مهلات",
          en: "Mistake: I/O without timeouts",
        },
        body: {
          ar: "اتصال صامت يحجز خيطًا وموردًا أبديًا؛ مهلات لكل مرحلة.",
          en: "Silent connection holds thread and resource forever; timeouts per stage.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم معالج لاختناق قرص",
          en: "Mistake: blaming CPU for disk bottleneck",
        },
        body: {
          ar: "wa عالٍ وعمليات D تعني انتظار جهاز؛ قِس iostat قبل ترقية معالج.",
          en: "High wa and D processes mean device waiting; measure iostat before CPU upgrade.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختيار نموذج خادم",
          en: "Exercise: choose a server model",
        },
        prompt: {
          ar: "خادم دردشة 20000 اتصال معظمها خامل ورسائل صغيرة. اختر نموذج إدخال/إخراج وبرر ذاكرة واستجابة وحسابًا.",
          en: "Chat server with 20000 mostly-idle connections and small messages. Choose an I/O model justifying memory, responsiveness, compute.",
        },
        requirements: {
          ar: ["نموذج غير حاجب بحلقة حدث.", "تفريغ حساب ثقيل لعمال."],
          en: [
            "Non-blocking event-loop model.",
            "Offload heavy compute to workers.",
          ],
        },
        hint: {
          ar: "خيوط بعدد اتصالات تنهار مكدسات.",
          en: "Threads equal to connections collapse stacks.",
        },
        solution: {
          language: "python",
          code: "print('epoll event loop + worker pool for compute')\nprint('idle connections cost sockets, not thread stacks')",
          explanation: {
            ar: "حلقة حدث لاتصالات خاملة وعمال لحساب.",
            en: "Event loop for idle connections, workers for compute.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص قرص مشبع",
          en: "Exercise: diagnose saturated disk",
        },
        prompt: {
          ar: "iostat يظهر util 100% وawait 80ms وعمليات D كثيرة وwa 45%. اشخص واقترح ثلاثة علاجات مرتبة.",
          en: "iostat shows util 100%, await 80ms, many D processes, wa 45%. Diagnose and propose three ordered cures.",
        },
        requirements: {
          ar: ["تشبع جهاز إدخال/إخراج.", "تخزين/تجميع/فهارس قبل عتاد."],
          en: [
            "I/O device saturation.",
            "Cache/batch/indexes before hardware.",
          ],
        },
        hint: {
          ar: "قلل طلبات أولًا ثم سرّع جهازًا.",
          en: "Reduce requests first, then speed device.",
        },
        solution: {
          language: "bash",
          code: "# 1 cache hot reads, batch writes  2 indexes cut random reads\n# 3 faster NVMe / distribute load if still saturated\niostat -x 1 3",
          explanation: {
            ar: "تقليل طلبات ثم تجميع ثم عتاد أسرع.",
            en: "Reduce requests, batch, then faster hardware.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كتلية وحرفية وشبكية أجهزة بواجهات موحدة عبر VFS و/dev.",
      "برنامج تشغيل مترجم ممتاز بين واجهة موحدة وعتاد خاص.",
      "حاجب بسيط، غير حاجب لآلاف اتصالات، غير متزامن لإنتاجية قصوى.",
      "تخزين مؤقت وتجميع وإرسال مؤجل يمتص فروق سرعة.",
      "انتظار إدخال/إخراج وزمن جهاز يقيسان اختناقًا لا نسبة معالج.",
    ],
    takeawaysEn: [
      "Block, character, network devices with uniform interfaces via VFS and /dev.",
      "A driver is the privileged translator between uniform interface and specific hardware.",
      "Blocking simple, non-blocking for thousands of connections, async for max throughput.",
      "Buffering, caching, spooling absorb speed differences.",
      "I/O wait and device time measure bottleneck, not CPU percentage.",
    ],
    glossary: [
      {
        term: "برنامج التشغيل (Device Driver)",
        definition: {
          ar: "كود نواة يترجم واجهة موحدة لأوامر عتاد خاص.",
          en: "Kernel code translating uniform interface to specific hardware commands.",
        },
      },
      {
        term: "جهاز كتلي (Block Device)",
        definition: {
          ar: "تخزين كتل ثابتة بوصول عشوائي.",
          en: "Fixed-block storage with random access.",
        },
      },
      {
        term: "إدخال/إخراج غير حاجب (Non-blocking I/O)",
        definition: {
          ar: "عودة فورية بما جاهز مع استطلاع جاهزية.",
          en: "Immediate return with what is ready, plus readiness polling.",
        },
      },
      {
        term: "الإرسال المؤجل (Spooling)",
        definition: {
          ar: "طابور مهام لجهاز بطيء حصري يحرر تطبيقات.",
          en: "Job queue for a slow exclusive device freeing applications.",
        },
      },
      {
        term: "انتظار الإدخال/الإخراج (I/O Wait)",
        definition: {
          ar: "معالج خامل لأن مهام تنتظر أجهزة.",
          en: "CPU idle because tasks await devices.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Layers: app -> VFS -> block layer -> driver -> DMA -> IRQ\nprint('uniform interface, specific hardware')",
    quiz: [
      {
        questionAr: "خادم 20000 اتصال خامل غالبًا يناسبه؟",
        questionEn: "Server with 20000 mostly-idle connections suits?",
        optionsAr: [
          "غير حاجب مع epoll وحلقة حدث",
          "خيط لكل اتصال",
          "استطلاع مشغول لكل مقبس",
          "عمليات لكل رسالة",
        ],
        optionsEn: [
          "Non-blocking with epoll event loop",
          "Thread per connection",
          "Busy polling per socket",
          "Process per message",
        ],
        answer: 0,
        explanationAr: "اتصالات خاملة تكلف مقابس لا مكدسات خيوط.",
        explanationEn: "Idle connections cost sockets, not thread stacks.",
      },
      {
        questionAr: "برنامج تشغيل معطوب خطير خصوصًا لأنه؟",
        questionEn: "A buggy driver is especially dangerous because?",
        optionsAr: [
          "بطيء فقط",
          "يعمل بامتياز نواة فقد يسقط نظامًا",
          "يستهلك قرصًا",
          "بلا واجهة",
        ],
        optionsEn: [
          "Only slow",
          "Runs with kernel privilege, may down the system",
          "Uses disk",
          "Has no interface",
        ],
        answer: 1,
        explanationAr: "امتياز كامل يعني خطأه كارثة نظام.",
        explanationEn: "Full privilege means its bug is a system catastrophe.",
      },
      {
        questionAr: "wa عالٍ وعمليات D كثيرة يعني غالبًا؟",
        questionEn: "High wa and many D processes usually mean?",
        optionsAr: [
          "معالج مشبع حسابيًا",
          "ذاكرة مؤقتة ممتلئة",
          "انتظار أجهزة إدخال/إخراج",
          "جمود أقفال حتمًا",
        ],
        optionsEn: [
          "CPU compute-saturated",
          "Cache full",
          "Waiting on I/O devices",
          "Certain lock deadlock",
        ],
        answer: 2,
        explanationAr: "مهام محجوبة على عتاد لا تحسب.",
        explanationEn: "Tasks blocked on hardware, not computing.",
      },
      {
        questionAr: "طابعة بطيئة حصرية تخدم تطبيقات كثيرة عبر؟",
        questionEn: "A slow exclusive printer serving many apps via?",
        optionsAr: [
          "DMA مباشر لكل تطبيق",
          "مقاطعات فقط",
          "ذاكرة مشتركة",
          "إرسال مؤجل Spooling بطابور مهام",
        ],
        optionsEn: [
          "Direct DMA per app",
          "Interrupts only",
          "Shared memory",
          "Spooling with a job queue",
        ],
        answer: 3,
        explanationAr: "طابور يحرر تطبيقات ويرتب مهام جهاز.",
        explanationEn: "Queue frees applications and orders device jobs.",
      },
    ],
  },
];
