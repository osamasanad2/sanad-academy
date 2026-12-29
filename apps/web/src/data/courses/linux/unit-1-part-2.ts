import type { CourseLesson } from "@/data/course-types";

export const linuxUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "permissions-users-sudo",
    titleAr: "الصلاحيات والمستخدمون وsudo: من يملك ماذا ومن يستطيع ماذا",
    titleEn: "Permissions, users, and sudo: who owns what and who may do what",
    summaryAr:
      "أمن لينكس اليومي يقوم على ثلاثة أسئلة لكل ملف: من المالك؟ ما مجموعته؟ وما صلاحيات المالك والمجموعة والآخرين في القراءة والكتابة والتنفيذ؟ chmod يغير الصلاحيات أرقامًا ورموزًا، وchown الملكية، وsudo يمنح امتيازًا مؤقتًا مسجلًا بدل العمل كـroot دائمًا. فهم rwx والأرقام 755 و644 و600 وumask يمنع أشهر كوارث الإنتاج: ملف سر مكشوف للجميع أو خدمة لا تستطيع قراءة إعدادها.",
    summaryEn:
      "Daily Linux security rests on three questions per file: who owns it, what group, and what may owner, group, others do in read, write, execute? chmod changes permissions numerically and symbolically, chown ownership, sudo grants temporary logged privilege instead of living as root. Understanding rwx, numbers 755, 644, 600, and umask prevents classic production disasters: a secret file world-readable or a service unable to read its config.",
    duration: "85 دقيقة",
    source: "https://man7.org/linux/man-pages/man1/chmod.1.html",
    prerequisitesAr: [
      "الدروس السابقة: ملفات وأوامر وقراءة ls -l.",
      "مجلد تدريب ~/linux-lab جاهز.",
      "لا نغير صلاحيات نظام حقيقي في التمارين.",
    ],
    prerequisitesEn: [
      "Previous lessons: files, commands, reading ls -l.",
      "Practice folder ~/linux-lab ready.",
      "We change no real system permissions in exercises.",
    ],
    objectivesAr: [
      "قراءة سطر ls -l كاملًا: نوع وصلاحيات ومالك ومجموعة.",
      "حساب الصلاحيات رقميًا: r=4 وw=2 وx=1 وتركيب 755 و644 و600 و700.",
      "التمييز بين صلاحيات ملف ومجلد، خاصة معنى x للمجلد.",
      "استخدام chmod رمزيًا ورقميًا وchown وumask بوعي.",
      "شرح sudo وroot وأقل امتياز ولماذا 777 كارثة.",
    ],
    objectivesEn: [
      "Read a full ls -l line: type, permissions, owner, group.",
      "Compute permissions numerically: r=4, w=2, x=1; compose 755, 644, 600, 700.",
      "Distinguish file vs directory permissions, especially x on directories.",
      "Use chmod symbolic and numeric, chown, and umask deliberately.",
      "Explain sudo, root, least privilege, and why 777 is a disaster.",
    ],
    explanationAr: [
      "كل ملف له مالك ومجموعة وتسع صلاحيات: ثلاث للمالك وثلاث للمجموعة وثلاث للآخرين، كل ثلاثية قراءة r وكتابة w وتنفيذ x. ls -l يعرضها -rwxr-x---: شرطة أولى ملف عادي أو d مجلد أو l رابط. النواة تتحقق عند كل فتح: هل أنت المالك؟ في المجموعة؟ غير ذلك؟ وتطبق الثلاثية المناسبة فقط — مالك بلا صلاحية لا تنقذه صلاحيات الآخرين.",
      "الأرقام اختصار: r=4 وw=2 وx=1، مجموع كل ثلاثية رقم. 755 يعني مالك كل شيء ومجموعة وآخرون قراءة وتنفيذ — مجلدات وبرامج عامة. 644 مالك قراءة وكتابة والباقي قراءة — ملفات عادية. 600 للمالك فقط — مفاتيح وأسرار. 700 مجلد خاص. الرمزي أوضح للتعديل الجزئي: chmod u+x يضيف تنفيذًا للمالك، وchmod go-w يسحب كتابة المجموعة والآخرين.",
      "صلاحيات المجلد مختلفة المعنى: r سرد الأسماء، w إنشاء وحذف داخله، x عبور والوصول لملفاته. مجلد بلا x لا تستطيع دخوله ولو قرأت أسماءه، وملف قابل للقراءة داخل مجلد بلا x لك يبقى بعيدًا. حذف ملف قرار مجلده لا الملف نفسه — لهذا تستطيع حذف ملف لا تملكه في مجلد تكتبه، وهنا يأتي بت اللزوجة Sticky على /tmp لمنع حذف ملفات غيرك.",
      "root مستخدم خارق يتجاوز الفحوص تقريبًا، والعمل به دائمًا يعني كل خطأ كارثة وكل برنامج مخترق سيطرة كاملة. sudo يمنح أمرًا واحدًا بامتياز بعد كلمة سرك ويسجله، وعضوية مجموعة sudo قرار إداري. مبدأ أقل امتياز: كل خدمة بمستخدمها الخاص وصلاحياتها الدنيا؛ خادم ويب لا يحتاج كتابة كوده، وقاعدة بيانات لا تحتاج قراءة مفاتيح SSH.",
    ],
    explanationEn: [
      "Every file has an owner, a group, and nine permissions: three for owner, three for group, three for others, each triple read r, write w, execute x. ls -l shows -rwxr-x---: first char regular file, d directory, l link. The kernel checks at every open: are you owner, in group, or other? It applies only the matching triple—an owner without permission is not saved by others' permissions.",
      "Numbers are shorthand: r=4, w=2, x=1, each triple sums to a digit. 755 owner everything, group and others read+execute—public directories and programs. 644 owner read/write, rest read—ordinary files. 600 owner only—keys and secrets. 700 private directory. Symbolic is clearer for partial change: chmod u+x adds owner execute, chmod go-w removes group/other write.",
      "Directory permissions mean differently: r lists names, w creates/deletes inside, x traverses to reach its files. A directory without x cannot be entered even if you list names; a readable file inside a directory without x for you stays unreachable. Deleting a file is its directory's decision, not the file's—why you can delete others' files in a directory you write, and why the sticky bit on /tmp prevents deleting others' files.",
      "root is a superuser bypassing checks almost entirely; living as root makes every mistake a disaster and every compromised program total control. sudo grants one command privilege after your password and logs it; sudo group membership is an administrative decision. Least privilege: each service its own user and minimum permissions; a web server need not write its code, a database need not read SSH keys.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة وحساب الصلاحيات",
          en: "Reading and computing permissions",
        },
        paragraphs: {
          ar: [
            "حوّل ذهنيًا: rwxr-xr-x هي 755، وrw-r--r-- هي 644، وrw------- هي 600. والعكس: 750 مالك كل شيء ومجموعة قراءة وتنفيذ وآخرون لا شيء — مجلد فريق مثالي. stat يعرض الرقم والرمزي معًا للتحقق.",
            "umask قناع يخصم من صلاحيات الإنشاء الافتراضية: ملفات تولد 644 ومجلدات 755 غالبًا لأن umask 022 يخصم كتابة المجموعة والآخرين. فهمه يفسر لماذا ملف أنشأته خدمة لا يقرأه غيرها.",
          ],
          en: [
            "Convert mentally: rwxr-xr-x is 755, rw-r--r-- is 644, rw------- is 600. Reverse: 750 owner all, group read+execute, others nothing—ideal team directory. stat shows numeric and symbolic together for verification.",
            "umask is a mask subtracting from default creation permissions: files are born 644 and directories 755 usually because umask 022 removes group/other write. Understanding it explains why a service-created file is unreadable by others.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مختبر أذونات في مجلد آمن\ncd ~/linux-lab\nmkdir -p team && touch team/report.txt secret.key\nchmod 750 team; chmod 644 team/report.txt; chmod 600 secret.key\nstat -c '%a %A %n' team team/report.txt secret.key\numask",
          explanation: {
            ar: "750 و644 و600 بأعينك، وumask نظامك.",
            en: "750, 644, 600 before your eyes, and your umask.",
          },
          expectedOutput:
            "750 drwxr-x--- team\n644 -rw-r--r-- team/report.txt\n600 -rw------- secret.key",
        },
        table: {
          title: {
            ar: "قرار: أي صلاحية لأي ملف؟",
            en: "Decision: which permission for which file?",
          },
          headers: {
            ar: ["الملف", "الصلاحية", "السبب"],
            en: ["File", "Permission", "Why"],
          },
          rows: [
            {
              cellsAr: ["مفتاح SSH خاص", "600", "مالك فقط"],
              cellsEn: ["SSH private key", "600", "Owner only"],
            },
            {
              cellsAr: ["مجلد موقع عام", "755", "عبور وقراءة للجميع"],
              cellsEn: [
                "Public site directory",
                "755",
                "Traverse and read for all",
              ],
            },
            {
              cellsAr: [
                "ملف إعداد فيه سر",
                "640 أو 600",
                "مالك ومجموعة خدمة فقط",
              ],
              cellsEn: [
                "Config with a secret",
                "640 or 600",
                "Owner and service group only",
              ],
            },
            {
              cellsAr: ["مجلد فريق", "750 أو 770", "فريق بلا غرباء"],
              cellsEn: ["Team directory", "750 or 770", "Team, no strangers"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: x للملف تنفيذ وللمجلد عبور",
            en: "Note: x is execute for files, traverse for directories",
          },
          body: {
            ar: "سكربت بلا x لا يعمل مباشرة، ومجلد بلا x لا يُدخل؛ الحرف واحد والمعنى حسب النوع.",
            en: "A script without x will not run directly; a directory without x cannot be entered; one letter, meaning by type.",
          },
        },
      },
      {
        title: {
          ar: "مستخدمون ومجموعات وملكية",
          en: "Users, groups, ownership",
        },
        paragraphs: {
          ar: [
            "id يعرض هويتك ومجموعاتك، و/etc/passwd قائمة المستخدمين (بلا كلمات سر حقيقية اليوم؛ الظلال في /etc/shadow مقيد بـroot)، و/etc/group المجموعات. مستخدمو الخدمات مثل www-data وpostgres بلا صدفة دخول غالبًا: حسابات تشغيل لا بشر.",
            "chown يغير المالك والمجموعة ويحتاج غالبًا sudo. نقل ملفات بين مستخدمين دون ضبط ملكية يخلق خدمة لا تقرأ بياناتها؛ بعد أي نقل اسأل: من يجب أن يملك هذا ليعمل بأقل امتياز؟",
          ],
          en: [
            "id shows your identity and groups; /etc/passwd lists users (no real passwords today; hashes in /etc/shadow restricted to root); /etc/group lists groups. Service users like www-data and postgres usually have no login shell: runtime accounts, not humans.",
            "chown changes owner and group, usually needing sudo. Moving files between users without fixing ownership creates a service unable to read its data; after any move ask: who should own this to work with least privilege?",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هوية وملكية\nid\nwhoami; groups\ngrep -E '^(root|www-data|postgres):' /etc/passwd || true\nls -l ~/linux-lab/secret.key",
          explanation: {
            ar: "هويتك ومجموعاتك وحسابات خدمات بلا دخول بشري.",
            en: "Your identity, groups, and service accounts without human login.",
          },
          expectedOutput:
            "uid=1000(you) gid=1000(you) groups=1000(you),27(sudo)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: /etc/shadow لا يُقرأ ولا يُنسخ",
            en: "Security: /etc/shadow is never read or copied",
          },
          body: {
            ar: "فيه بصمات كلمات السر؛ صلاحياته 640 أو أقل لسبب، ومحاولة قراءته بلا حاجة علامة خطر.",
            en: "It holds password hashes; its 640-or-less permissions exist for a reason, and reading it without need is a red flag.",
          },
        },
      },
      {
        title: { ar: "sudo بأقل امتياز", en: "sudo with least privilege" },
        paragraphs: {
          ar: [
            "sudo أمر واحد بامتياز ومسجل في السجلات؛ sudo -i جلسة root كاملة أخطر وأقل تتبعًا. القاعدة: أقل امتياز لأقصر وقت، واقرأ الأمر قبل sudo كما تقرأ عقدًا. عضوية مجموعة sudo تعني عمليًا صلاحية root لمن يعرف كلمة سر حسابه، فاحمِ حسابك كأنه root.",
            "في الخوادم المهنية تُضبط sudoers بقواعد دقيقة: مستخدم يشغّل خدمة واحدة لا كل شيء. وخدمات تعمل بـroot بلا حاجة دين أمني؛ systemd يتيح User= وقيود حماية سنراها في درس الخدمات.",
          ],
          en: [
            "sudo is one privileged, logged command; sudo -i is a full root session, riskier and less traceable. Rule: least privilege for shortest time, and read the command before sudo like a contract. Sudo group membership practically means root power for whoever knows the account password—protect your account as root.",
            "Professional servers tune sudoers with precise rules: a user may restart one service, not everything. Services running as root needlessly are security debt; systemd offers User= and sandboxing we meet in the services lesson.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# وعي sudo (فحوص قراءة فقط)\nsudo -l 2>/dev/null | head -5 || echo 'no sudo listing available'\nid -nG | tr ' ' '\\n' | grep -E '^(sudo|wheel)$' || echo 'not in sudo/wheel group'\nls -ld /tmp   # note the sticky bit t at the end",
          explanation: {
            ar: "اعرف امتيازك قبل استخدامه؛ t في /tmp بت اللزوجة.",
            en: "Know your privilege before using it; t on /tmp is the sticky bit.",
          },
          expectedOutput: "drwxrwxrwt /tmp",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: 777 ليست حلًا بل استسلام",
            en: "Warning: 777 is not a fix but surrender",
          },
          body: {
            ar: "حين لا يعمل شيء بسبب صلاحيات، 777 يفتح الباب للجميع بدل فهم المالك الصحيح؛ شخّص الملكية والثلاثية المناسبة.",
            en: "When something fails on permissions, 777 opens the door to everyone instead of understanding correct ownership; diagnose owner and matching triple.",
          },
        },
      },
      {
        "title": {
          "ar": "سيناريو سهل أولًا: قدرات Linux وSUID وfaillock — امتياز دقيق لا مفتاح عام (Capabilities, SUID Audit & faillock)",
          "en": "Easy scenario first: Linux capabilities, SUID audit, and faillock — precise privilege, not a master key"
        },
        "paragraphs": {
          "ar": [
            "برنامج ping واحد في مختبرك يحتاج فتح مقبس خام (Raw Socket) وهو امتياز root تقليديًا. الحل القديم SUID يجعل البرنامج يعمل كـroot كاملًا عند أي مستخدم — مفتاح عام خطير إن وُجدت ثغرة. الحل الحديث القدرات (Capabilities): تقسيم امتياز root إلى قطع صغيرة، فيأخذ ping قدرة CAP_NET_RAW وحدها. وبالمقابل، قفل الحساب بعد فشل متكرر (faillock عبر PAM) يصدّ تخمين كلمات المرور محليًا.",
            "شرح سطرًا سطرًا: (1) getcap يعرض قدرات ملف. (2) find / -perm -4000 يبحث عن ملفات SUID في نظامك — راجع القائمة واسأل عن كل عنصر: هل أعرفه؟ (3) faillock --user يعرض محاولات فشل حساب. (4) faillock --user ... --reset يفك القفل بعد التحقق من هوية صاحبه. في مختبرك أنشئ ملف SUID تجريبيًا ثم ابحث عنه بالأمر نفسه لتراه يظهر.",
            "ثم توسّع: راجع sudo -l لكل حساب إداري، واجعل sudoers بأقل أوامر ممكنة عبر visudo فقط، وراقب تغيّر قائمة SUID كإنذار سلامة. الامتياز الدقيق الموثق هو قلب تحصين المستخدمين."
          ],
          "en": [
            "One ping program in your lab needs a raw socket, traditionally a root privilege. The old SUID solution runs the program as full root for any user — a dangerous master key if a bug exists. The modern answer is capabilities: split root privilege into small pieces, so ping gets only CAP_NET_RAW. Meanwhile, account lockout after repeated failures (faillock via PAM) blocks local password guessing.",
            "Line by line: (1) getcap shows a file's capabilities. (2) find / -perm -4000 searches your system for SUID files — review the list and ask of each: do I know this? (3) faillock --user shows an account's failed attempts. (4) faillock --user ... --reset unlocks after verifying the owner's identity. In your lab, create a test SUID file and find it with the same command to watch it appear.",
            "Then expand: review sudo -l for every admin account, keep sudoers to the fewest commands via visudo only, and monitor SUID list changes as an integrity alert. Precise, documented privilege is the heart of user hardening."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# ما قدرات ping؟ ولماذا لا يحتاج root كاملًا؟\ngetcap /usr/bin/ping\n# تدقيق SUID على نظامك أنت فقط\nfind /usr -perm -4000 -type f 2>/dev/null\n# محاولات فشل حساب وفك قفله بعد تحقق\nfaillock --user sanad\nsudo faillock --user sanad --reset",
          "explanation": {
            "ar": "cap_net_raw وحدها تعني امتيازًا جراحيًا، وقائمة SUID قصيرة معروفة علامة نظام سليم.",
            "en": "cap_net_raw alone means surgical privilege, and a short known SUID list marks a healthy system."
          },
          "expectedOutput": "/usr/bin/ping cap_net_raw=ep\n/usr/bin/passwd\n/usr/bin/sudo\n/usr/bin/su\nsanad:\nWhen                Type  Source                                           Valid\n2026-12-28 21:03:11 TTY   /dev/tty1                                        V"
        },
        "callout": {
          "kind": "security",
          "title": {
            "ar": "زاوية الأمن — مختبرك أو خادمك المصرح فقط (Security Angle — Your Lab or Authorized Server Only)",
            "en": "Security angle — your lab or authorized server only"
          },
          "body": {
            "ar": "سطح الهجوم: ملف SUID غريب أو قدرة زائدة طريق تصعيد امتياز (Privilege Escalation). الدفاع: تدقيق دوري وfaillock وsudo بأقل امتياز. افحص أنظمتك المصرحة فقط.",
            "en": "Attack surface: a strange SUID file or excess capability is a privilege-escalation path. Defense: periodic audit, faillock, least-privilege sudo. Inspect only systems you are authorized for."
          }
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: chmod -R 777 لحل مشكلة خدمة",
          en: "Mistake: chmod -R 777 to fix a service",
        },
        body: {
          ar: "يفتح أسرارًا وملفات تنفيذية للكتابة من أي مستخدم مخترق؛ الحل ملكية صحيحة وصلاحية دقيقة.",
          en: "Opens secrets and executables to write by any compromised user; fix is correct ownership and precise permission.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان x على مجلدات المسار",
          en: "Mistake: forgetting x on path directories",
        },
        body: {
          ar: "ملف مقروء داخل مجلد بلا عبور لك يبقى غير قابل للوصول؛ افحص كل حلقة في المسار.",
          en: "A readable file inside a directory you cannot traverse stays unreachable; check every path link.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: العمل اليومي كـroot",
          en: "Mistake: daily work as root",
        },
        body: {
          ar: "خطأ واحد أو سكربت خبيث يصبح سيطرة كاملة؛ مستخدم عادي وsudo عند الحاجة فقط.",
          en: "One mistake or malicious script becomes total control; ordinary user, sudo only when needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تأمين مجلد فريق",
          en: "Exercise: secure a team directory",
        },
        prompt: {
          ar: "أنشئ ~/linux-lab/team2 بصلاحية 750 وملف تقرير 640 ومفتاح 600، وتحقق بـstat واشرح كل رقم.",
          en: "Create ~/linux-lab/team2 at 750, a report file 640, and a key 600; verify with stat and explain each number.",
        },
        requirements: {
          ar: [
            "ثلاث صلاحيات مختلفة مقصودة.",
            "شرح مالك ومجموعة وآخرين لكل رقم.",
          ],
          en: [
            "Three deliberate different permissions.",
            "Explain owner/group/others per number.",
          ],
        },
        hint: {
          ar: "750 فريق يعبر، 640 مجموعة تقرأ، 600 مالك فقط.",
          en: "750 team traverses, 640 group reads, 600 owner only.",
        },
        solution: {
          language: "bash",
          code: "mkdir -p ~/linux-lab/team2\ntouch ~/linux-lab/team2/report.txt ~/linux-lab/team2/key.pem\nchmod 750 ~/linux-lab/team2\nchmod 640 ~/linux-lab/team2/report.txt\nchmod 600 ~/linux-lab/team2/key.pem\nstat -c '%a %A %n' ~/linux-lab/team2 ~/linux-lab/team2/*",
          explanation: {
            ar: "أرقام مقصودة موثقة، لا 777 كسولة.",
            en: "Deliberate documented numbers, no lazy 777.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص خدمة لا تقرأ إعدادها",
          en: "Exercise: diagnose a service that cannot read its config",
        },
        prompt: {
          ar: "ملف إعداد مالكه root وصلاحيته 600 والخدمة تعمل بمستخدم www-data فتفشل. شخّص واقترح حلين بأقل امتياز واختر الأفضل.",
          en: "A config owned by root at 600; the service runs as www-data and fails. Diagnose, propose two least-privilege fixes, choose the best.",
        },
        requirements: {
          ar: [
            "تحديد الثلاثية التي تنطبق على www-data.",
            "حل لا يستخدم 777 ولا تشغيل الخدمة كـroot.",
          ],
          en: [
            "Identify which triple applies to www-data.",
            "A fix using neither 777 nor running the service as root.",
          ],
        },
        hint: {
          ar: "المجموعة جسر آمن: chown root:www-data و640.",
          en: "Group is the safe bridge: chown root:www-data and 640.",
        },
        solution: {
          language: "bash",
          code: "# تشخيص (حاكِ بملف تدريب)\ntouch ~/linux-lab/app.conf && chmod 600 ~/linux-lab/app.conf\nls -l ~/linux-lab/app.conf\n# نمط إصلاح على خادم حقيقي (يحتاج sudo):\n# sudo chown root:www-data /etc/app/app.conf\n# sudo chmod 640 /etc/app/app.conf",
          explanation: {
            ar: "مجموعة الخدمة تقرأ 640 دون كشف للآخرين أو امتياز root للخدمة.",
            en: "Service group reads at 640 without exposing to others or root-privileging the service.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل ملف مالك ومجموعة وتسع صلاحيات rwx لثلاث فئات.",
      "r=4 وw=2 وx=1؛ 755 عام، 644 ملف، 600 سر، 750 فريق.",
      "x المجلد عبور، وحذف الملف قرار مجلده، وsticky يحمي /tmp.",
      "sudo امتياز مؤقت مسجل؛ root الدائم خطر دائم.",
      "777 استسلام؛ شخّص الملكية والثلاثية الصحيحة.",
    ],
    takeawaysEn: [
      "Every file: owner, group, nine rwx permissions for three classes.",
      "r=4, w=2, x=1; 755 public, 644 file, 600 secret, 750 team.",
      "Directory x is traverse; file deletion is the directory's decision; sticky protects /tmp.",
      "sudo is temporary logged privilege; permanent root is permanent risk.",
      "777 is surrender; diagnose ownership and the correct triple.",
    ],
    glossary: [
      {
        term: "chmod",
        definition: {
          ar: "أمر تغيير صلاحيات ملف رقميًا أو رمزيًا.",
          en: "Change file permissions numerically or symbolically.",
        },
      },
      {
        term: "chown",
        definition: {
          ar: "أمر تغيير مالك الملف ومجموعته.",
          en: "Change file owner and group.",
        },
      },
      {
        term: "sudo",
        definition: {
          ar: "تنفيذ أمر واحد بامتياز المدير مع تسجيل.",
          en: "Run one command with admin privilege, logged.",
        },
      },
      {
        term: "umask",
        definition: {
          ar: "قناع يخصم من صلاحيات إنشاء الملفات الافتراضية.",
          en: "Mask subtracting from default creation permissions.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز: صلاحيات دنيا كافية للمهمة فقط.",
          en: "Minimum permissions sufficient for the task only.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: أذونات\nchmod 750 ~/linux-lab/team\nchmod 600 ~/linux-lab/secret.key\nstat -c '%a %A %n' ~/linux-lab/team ~/linux-lab/secret.key\nid",
    quiz: [
      {
        questionAr: "مفتاح SSH خاص صلاحيته 644 ويرفضه ssh. الإصلاح؟",
        questionEn: "An SSH private key at 644 is refused by ssh. Fix?",
        optionsAr: [
          "chmod 600 ليقرأه المالك فقط",
          "chmod 777 ليقرأه الجميع",
          "حذف المفتاح",
          "تشغيل ssh كـroot دائمًا",
        ],
        optionsEn: [
          "chmod 600 so only the owner reads it",
          "chmod 777 so everyone reads it",
          "Delete the key",
          "Always run ssh as root",
        ],
        answer: 0,
        explanationAr: "الأسرار 600؛ ssh يرفض مفتاحًا مكشوفًا لغير مالكه.",
        explanationEn:
          "Secrets are 600; ssh refuses a key exposed beyond its owner.",
      },
      {
        questionAr:
          "خدمة www-data لا تقرأ إعدادًا مالكه root بصلاحية 600. الحل الأقل امتيازًا؟",
        questionEn:
          "www-data service cannot read a root-owned 600 config. Least-privilege fix?",
        optionsAr: [
          "chmod 777 للإعداد",
          "مجموعة الملف www-data وصلاحية 640",
          "تشغيل الخدمة كـroot",
          "حذف الإعداد",
        ],
        optionsEn: [
          "chmod 777 the config",
          "File group www-data and permission 640",
          "Run the service as root",
          "Delete the config",
        ],
        answer: 1,
        explanationAr: "640 يمنح مجموعة الخدمة قراءة دون كشف للآخرين.",
        explanationEn:
          "640 grants the service group read without exposing to others.",
      },
      {
        questionAr: "مجلد صلاحيته لك r-- بلا x وفيه ملف مقروء. ماذا تستطيع؟",
        questionEn:
          "A directory gives you r-- without x, containing a readable file. What can you do?",
        optionsAr: [
          "فتح الملف مباشرة",
          "حذف الملف",
          "سرد الأسماء دون عبور أو فتح الملف",
          "كل شيء كالمالك",
        ],
        optionsEn: [
          "Open the file directly",
          "Delete the file",
          "List names without traversing or opening the file",
          "Everything like the owner",
        ],
        answer: 2,
        explanationAr: "r سرد وx عبور؛ بلا x الملف بعيد رغم قراءته.",
        explanationEn:
          "r lists, x traverses; without x the file is unreachable despite readability.",
      },
      {
        questionAr: "لماذا sudo أفضل من جلسة root دائمة للعمل اليومي؟",
        questionEn:
          "Why is sudo better than a permanent root session for daily work?",
        optionsAr: [
          "sudo أسرع دائمًا",
          "root لا يستطيع حذف ملفات",
          "لا فرق أمني إطلاقًا",
          "امتياز لأمر واحد مسجل، وبقية عملك بلا امتياز",
        ],
        optionsEn: [
          "sudo is always faster",
          "root cannot delete files",
          "No security difference at all",
          "Privilege for one logged command; rest of work unprivileged",
        ],
        answer: 3,
        explanationAr: "أقل امتياز لأقصر وقت مع سجل تدقيق.",
        explanationEn: "Least privilege for shortest time with an audit log.",
      },
    ],
  },
  {
    slug: "processes-signals-jobs",
    titleAr: "العمليات والإشارات والوظائف: كل برنامج يعمل له رقم وحالة",
    titleEn:
      "Processes, signals, and jobs: every running program has a number and a state",
    summaryAr:
      "كل برنامج يعمل عملية (Process) برقم PID وأب PPID وحالة واستهلاك ذاكرة ومعالج. ps وtop وhtop تعرض، وkill ترسل إشارات لا تقتل بالضرورة: SIGTERM طلب مهذب للإنهاء وSIGKILL إعدام فوري لا يُعترض. وظائف الصدفة & وjobs وfg وbg تدير عملك الخلفي، وnohup وsystemd يبقيان الخدمات بعد خروجك. فهم العمليات أساس تشخيص أي بطء أو تعليق.",
    summaryEn:
      "Every running program is a process with PID, parent PPID, state, memory and CPU use. ps, top, htop display; kill sends signals, not necessarily killing: SIGTERM a polite termination request, SIGKILL instant uncatchable execution. Shell jobs &, jobs, fg, bg manage background work; nohup and systemd keep services after you log out. Understanding processes is the basis of diagnosing any slowness or hang.",
    duration: "85 دقيقة",
    source: "https://man7.org/linux/man-pages/man7/signal.7.html",
    prerequisitesAr: [
      "الدروس السابقة: أوامر وصلاحيات وملفات /proc.",
      "طرفية تستطيع فتح ثانية منها للمراقبة.",
      "لا نقتل عمليات نظام في التمارين؛ عملياتنا التجريبية فقط.",
    ],
    prerequisitesEn: [
      "Previous lessons: commands, permissions, /proc files.",
      "A terminal you can open a second of for monitoring.",
      "We kill no system processes in exercises; only our practice ones.",
    ],
    objectivesAr: [
      "شرح PID وPPID وحالات العملية R وS وD وZ.",
      "عرض العمليات بـps وtop وقراءة CPU وذاكرة وحالة.",
      "إرسال إشارات SIGTERM وSIGINT وSIGHUP وSIGKILL بترتيب مهذب.",
      "إدارة وظائف الصدفة: & وjobs وfg وbg وCtrl+Z.",
      "تشخيص عملية مستهلكة أو معلقة أو زومبي واتخاذ قرار.",
    ],
    objectivesEn: [
      "Explain PID, PPID, and process states R, S, D, Z.",
      "Display processes with ps and top, reading CPU, memory, state.",
      "Send SIGTERM, SIGINT, SIGHUP, SIGKILL in polite order.",
      "Manage shell jobs: &, jobs, fg, bg, Ctrl+Z.",
      "Diagnose a consuming, hung, or zombie process and decide.",
    ],
    explanationAr: [
      "البرنامج على القرص ملف؛ حين يعمل يصبح عملية برقم PID فريد لحظيًا، وأب PPID أنشأه، وذاكرة وملفات مفتوحة وحالة. systemd هو PID 1 أب الجميع تقريبًا. كل عملية تقرأها في /proc/<pid>، وأدوات ps وtop واجهات فوقه. قتل الأب لا يقتل الأبناء تلقائيًا؛ يُتبنّون من PID 1 ويكملون — سبب بقاء خدمات بعد إغلاق طرفيتك أحيانًا.",
      "الحالات: R تعمل أو جاهزة، S نائمة تنتظر حدثًا وهي أغلب العمليات، D نوم عميق في إدخال/إخراج لا تستجيب حتى للإشارات مؤقتًا، Z زومبي انتهت لكن أباها لم يجمع نتيجتها. زومبي واحد عابر طبيعي؛ تراكمها يعني أبًا معطوبًا لا يجمع أبناءه، وقتل الزومبي نفسه مستحيل لأنه ميت أصلًا — الحل في الأب.",
      "الإشارات رسائل نواة للعملية: SIGINT من Ctrl+C طلب مقاطعة، SIGTERM طلب إنهاء مهذب تستطيع العملية التقاطه لتنظيف وحفظ، SIGHUP انقطاع طرفية أو إعادة تحميل إعداد في خدمات كثيرة، SIGKILL إنهاء فوري من النواة لا يُلتقط ولا يُنظف بعده. الترتيب المهني: TERM، انتظر، تحقق، KILL أخيرًا فقط. kill -9 أولًا عادة هواة تخسر بيانات وتترك أقفالًا.",
      "وظائف الصدفة: & في نهاية أمر يشغّله خلفيًا، jobs تسرد، fg يعيد للمقدمة، bg يكمل معلّقًا في الخلفية، Ctrl+Z يعلّق الحالي. إغلاق الطرفية يرسل SIGHUP لوظائفها؛ nohup يتجاهله ويسجل لملف، لكن الخدمات الحقيقية مكانها systemd بإعادة تشغيل وسجلات ومراقبة — درس قادم.",
    ],
    explanationEn: [
      "A program on disk is a file; running, it becomes a process with a momentarily unique PID, a parent PPID that created it, memory, open files, and state. systemd is PID 1, ancestor of nearly all. Every process is readable in /proc/<pid>; ps and top are interfaces over it. Killing a parent does not automatically kill children; PID 1 adopts them and they continue—why services sometimes survive your terminal closing.",
      "States: R running or ready, S sleeping waiting for an event (most processes), D deep uninterruptible sleep in I/O not responding even to signals temporarily, Z zombie finished but parent has not collected its result. One passing zombie is normal; accumulation means a broken parent not reaping children, and killing the zombie itself is impossible—it is already dead; the fix is the parent.",
      "Signals are kernel messages to a process: SIGINT from Ctrl+C interrupt request, SIGTERM polite termination the process can catch to clean up and save, SIGHUP terminal disconnect or config reload in many services, SIGKILL instant kernel termination, uncatchable, no cleanup after. Professional order: TERM, wait, verify, KILL only last. kill -9 first is an amateur habit losing data and leaving locks.",
      "Shell jobs: & at a command's end runs it background, jobs lists, fg brings foreground, bg resumes suspended in background, Ctrl+Z suspends current. Closing the terminal sends SIGHUP to its jobs; nohup ignores it and logs to a file, but real services belong in systemd with restart, logs, supervision—a coming lesson.",
    ],
    sections: [
      {
        title: {
          ar: "رؤية العمليات وقراءة استهلاكها",
          en: "Seeing processes and reading consumption",
        },
        paragraphs: {
          ar: [
            "ps aux يعرض الكل: مستخدم وPID وCPU وذاكرة وحالة وبداية وأمر. رتّب بـps aux --sort=-%mem لأكبر مستهلكي الذاكرة، و--sort=-%cpu للمعالج. top حي تفاعلي: P فرز معالج وM ذاكرة وq خروج، ومتوسط الحمل load average في أعلاه يقارن بعدد الأنوية.",
            "حمل 4 على جهاز 4 أنوية مشبع؛ على 16 نواة مرتاح. الرقم وحده بلا أنوية لا معنى له، وnproc يعرض عددها.",
          ],
          en: [
            "ps aux shows all: user, PID, CPU, memory, state, start, command. Sort with ps aux --sort=-%mem for top memory consumers, --sort=-%cpu for CPU. top is live interactive: P sort CPU, M memory, q quit; load average at top compares against core count.",
            "Load 4 on 4 cores is saturated; on 16 cores relaxed. The number alone without cores is meaningless; nproc shows the count.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# لقطة عمليات، مرتبة\nps -o pid,ppid,stat,%cpu,%mem,comm --sort=-%mem | head -8\necho "cores: $(nproc)"\ncat /proc/loadavg\nps -p $$ -o pid,ppid,stat,comm   # your own shell',
          explanation: {
            ar: "أكبر مستهلكي الذاكرة وحمل النظام مقابل الأنوية.",
            en: "Top memory consumers and system load versus cores.",
          },
          expectedOutput: "cores: 4\n0.52 0.48 0.40 1/234 5678",
        },
        table: {
          title: { ar: "قرار: أي إشارة؟", en: "Decision: which signal?" },
          headers: {
            ar: ["الموقف", "الإشارة", "الأثر"],
            en: ["Situation", "Signal", "Effect"],
          },
          rows: [
            {
              cellsAr: ["إنهاء طبيعي", "SIGTERM (15)", "تنظيف وحفظ ثم خروج"],
              cellsEn: [
                "Normal termination",
                "SIGTERM (15)",
                "Cleanup, save, exit",
              ],
            },
            {
              cellsAr: ["مقاطعة تفاعلية", "SIGINT (2)", "Ctrl+C"],
              cellsEn: ["Interactive interrupt", "SIGINT (2)", "Ctrl+C"],
            },
            {
              cellsAr: ["إعادة تحميل إعداد", "SIGHUP (1) غالبًا", "حسب الخدمة"],
              cellsEn: [
                "Reload config",
                "SIGHUP (1) often",
                "Service-dependent",
              ],
            },
            {
              cellsAr: [
                "معلّقة لا تستجيب",
                "SIGKILL (9) أخيرًا",
                "فوري بلا تنظيف",
              ],
              cellsEn: [
                "Hung, unresponsive",
                "SIGKILL (9) last",
                "Instant, no cleanup",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: %CPU قد يتجاوز 100",
            en: "Note: %CPU can exceed 100",
          },
          body: {
            ar: "عملية متعددة الخيوط على أنوية عدة قد تسجل 250%؛ ليست خطأ بل أنوية مستخدمة.",
            en: "A multithreaded process on several cores can register 250%; not an error but cores used.",
          },
        },
      },
      {
        title: { ar: "إشارات بترتيب مهذب", en: "Signals in polite order" },
        paragraphs: {
          ar: [
            "شغّل sleep طويلًا خلفيًا، أرسل TERM، تحقق من موته. ثم جرّب عملية تتجاهل TERM لترى متى يصبح KILL مبررًا. kill بلا رقم تعني TERM افتراضيًا؛ kill -l يسرد الإشارات كلها.",
            "pgrep يجد PID بالاسم وpkill يرسل بالاسم — مريح وخطير إن طابق أكثر مما قصدت؛ اعرض pgrep -a أولًا دائمًا قبل pkill.",
          ],
          en: [
            "Run a long sleep in background, send TERM, verify death. Then try a TERM-ignoring process to see when KILL becomes justified. kill without number means TERM by default; kill -l lists all signals.",
            "pgrep finds PID by name, pkill signals by name—convenient and dangerous if it matches more than intended; always preview pgrep -a before pkill.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# تدريب إنهاء مهذب (عمليتنا فقط)\nsleep 300 &\nPID=$!\necho "started $PID"\nps -p $PID -o pid,stat,comm\nkill -TERM $PID\nsleep 1\nps -p $PID >/dev/null && echo still-alive || echo terminated-cleanly',
          explanation: {
            ar: "TERM أولًا وتحقق؛ لا KILL بلا حاجة.",
            en: "TERM first and verify; no KILL without need.",
          },
          expectedOutput: "started 12345\nterminated-cleanly",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: kill -9 يمنع التنظيف",
            en: "Warning: kill -9 prevents cleanup",
          },
          body: {
            ar: "لا حفظ ولا إغلاق ملفات ولا تحرير أقفال؛ قاعدة بيانات تُقتل بـKILL قد تحتاج استردادًا طويلًا.",
            en: "No saving, file closing, or lock release; a database KILLed may need long recovery.",
          },
        },
      },
      {
        title: {
          ar: "وظائف الصدفة والبقاء بعد الخروج",
          en: "Shell jobs and surviving logout",
        },
        paragraphs: {
          ar: [
            "شغّل عملًا خلفيًا وراقب jobs، علّق بـCtrl+Z وأعد بـfg أو bg. الوظيفة ابنة صدفتك؛ إغلاق الطرفية يرسل HUP. nohup أمر > سجل 2>&1 & ينجو من الخروج لكن بلا إعادة تشغيل عند التعطل ولا مراقبة.",
            "القرار: تجربة قصيرة وظيفة صدفة، مهمة طويلة شخصية nohup أو tmux، خدمة إنتاج systemd حصرًا. الخلط بينها يصنع خدمات شبحية لا يعرف أحد من يشغّلها.",
          ],
          en: [
            "Run background work, watch jobs, suspend with Ctrl+Z, resume fg or bg. A job is your shell's child; closing terminal sends HUP. nohup command > log 2>&1 & survives logout but with no restart on crash or supervision.",
            "Decision: short experiment shell job, long personal task nohup or tmux, production service systemd only. Confusing them creates ghost services nobody knows who runs.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مهام في عمل\nsleep 120 &\nsleep 180 &\njobs -l\nkill %1 %2 2>/dev/null; sleep 1; jobs",
          explanation: {
            ar: "وظيفتان خلفيتان بأرقامهما ثم إنهاء مهذب.",
            en: "Two background jobs with their numbers, then polite end.",
          },
          expectedOutput:
            "[1]+ 12346 Running sleep 120 &\n[2]- 12347 Running sleep 180 &",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: tmux لجلسات عمل بعيدة",
            en: "Tip: tmux for remote work sessions",
          },
          body: {
            ar: "جلسة tmux على خادم تنجو من انقطاع اتصالك وتعود إليها كما تركتها؛ مهارة يومية للمهندس.",
            en: "A tmux session on a server survives your connection drop; return exactly as left—daily engineer skill.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: kill -9 كأول خطوة دائمًا",
          en: "Mistake: kill -9 always as first step",
        },
        body: {
          ar: "يخسر تنظيفًا وبيانات؛ TERM ثم انتظار ثم تحقق ثم KILL عند الضرورة فقط.",
          en: "Loses cleanup and data; TERM, wait, verify, KILL only when necessary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: pkill بنمط واسع دون معاينة",
          en: "Mistake: pkill broad pattern without preview",
        },
        body: {
          ar: "قد يطابق عمليات إنتاج لم تقصدها؛ pgrep -a أولًا دائمًا.",
          en: "May match production processes unintended; pgrep -a first always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خدمة إنتاج كوظيفة nohup منسية",
          en: "Mistake: production service as forgotten nohup job",
        },
        body: {
          ar: "لا إعادة تشغيل ولا سجلات منظمة ولا مالك معروف؛ systemd أو لا خدمة.",
          en: "No restart, organized logs, or known owner; systemd or no service.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صيد مستهلك ذاكرة",
          en: "Exercise: hunt a memory consumer",
        },
        prompt: {
          ar: "اعرض أكبر 5 عمليات ذاكرة وأكبر 5 معالجًا، وعدد الأنوية ومتوسط الحمل، واحكم: هل الجهاز مشبع؟",
          en: "Show top 5 memory and top 5 CPU processes, core count, load average, and judge: is the machine saturated?",
        },
        requirements: {
          ar: ["فرز فعلي لا عرض عشوائي.", "حكم يربط الحمل بالأنوية."],
          en: [
            "Actual sorting, not random listing.",
            "Judgment linking load to cores.",
          ],
        },
        hint: {
          ar: "ps --sort=-%mem و-%cpu وnproc وloadavg.",
          en: "ps --sort=-%mem and -%cpu, nproc, loadavg.",
        },
        solution: {
          language: "bash",
          code: 'ps -o pid,%mem,comm --sort=-%mem | head -6\nps -o pid,%cpu,comm --sort=-%cpu | head -6\necho "cores $(nproc)"; cat /proc/loadavg',
          explanation: {
            ar: "أرقام مرتبة وحكم مشروط بالأنوية لا انطباع.",
            en: "Sorted numbers and a core-conditioned judgment, not impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إنهاء مهذب موثق",
          en: "Exercise: documented polite termination",
        },
        prompt: {
          ar: "شغّل sleep 300 خلفيًا، وثّق PID وحالته، أنهِه بـTERM، وتحقق من غيابه، واشرح متى كنت ستصعّد لـKILL.",
          en: "Run sleep 300 background, document PID and state, end with TERM, verify absence, explain when you would escalate to KILL.",
        },
        requirements: {
          ar: ["تحقق بعد الإشارة لا افتراض موت.", "شرط تصعيد واضح لـKILL."],
          en: [
            "Verify after signal, do not assume death.",
            "Clear escalation condition for KILL.",
          ],
        },
        hint: {
          ar: "$! رقم آخر عملية خلفية.",
          en: "$! is the last background process number.",
        },
        solution: {
          language: "bash",
          code: "sleep 300 & PID=$!\nps -p $PID -o pid,stat,comm\nkill -TERM $PID; sleep 1\nps -p $PID >/dev/null && echo alive || echo gone",
          explanation: {
            ar: "TERM نجح؛ KILL لو بقي حيًا بعد انتظار معقول وتأكد أنه ليس في D.",
            en: "TERM worked; KILL if still alive after reasonable wait and not in D state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل برنامج يعمل عملية برقم PID وأب وحالة واستهلاك.",
      "R تعمل وS نائمة وD إدخال/إخراج عميق وZ زومبي ميتة تنتظر أباها.",
      "TERM مهذب وKILL فوري بلا تنظيف؛ الترتيب TERM ثم تحقق ثم KILL أخيرًا.",
      "وظائف الصدفة للتجربة وtmux للجلسات وsystemd لخدمات الإنتاج.",
      "الحمل يُقرأ مقابل عدد الأنوية لا وحده.",
    ],
    takeawaysEn: [
      "Every running program is a process with PID, parent, state, consumption.",
      "R running, S sleeping, D deep I/O, Z zombie dead awaiting parent.",
      "TERM polite, KILL instant without cleanup; order TERM, verify, KILL last.",
      "Shell jobs for experiments, tmux for sessions, systemd for production services.",
      "Load is read against core count, not alone.",
    ],
    glossary: [
      {
        term: "Process",
        definition: {
          ar: "برنامج يعمل: رقم وحالة وذاكرة وملفات مفتوحة.",
          en: "Running program: number, state, memory, open files.",
        },
      },
      {
        term: "PID / PPID",
        definition: {
          ar: "رقم العملية ورقم أبيها.",
          en: "Process ID and parent process ID.",
        },
      },
      {
        term: "Signal",
        definition: {
          ar: "رسالة نواة للعملية كطلب إنهاء أو مقاطعة.",
          en: "Kernel message to a process, e.g. terminate or interrupt.",
        },
      },
      {
        term: "Zombie",
        definition: {
          ar: "عملية انتهت ولم يجمع أبوها نتيجتها بعد.",
          en: "Finished process whose parent has not collected its result.",
        },
      },
      {
        term: "Load average",
        definition: {
          ar: "متوسط عمليات جاهزة أو منتظرة عبر زمن.",
          en: "Average runnable/waiting processes over time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض Linux: عمليات\nps -o pid,ppid,stat,%cpu,%mem,comm --sort=-%mem | head -6\necho "cores $(nproc)"; cat /proc/loadavg',
    quiz: [
      {
        questionAr:
          "خدمة إنتاج تحتاج إعادة تشغيل لإعداد جديد. أول إشارة مهنية؟",
        questionEn:
          "A production service needs restart for new config. First professional signal?",
        optionsAr: [
          "SIGKILL فورًا دائمًا",
          "SIGTERM وانتظار تنظيفها ثم تحقق",
          "حذف ملفها التنفيذي",
          "إعادة تشغيل الجهاز كله",
        ],
        optionsEn: [
          "SIGKILL immediately always",
          "SIGTERM, wait for cleanup, then verify",
          "Delete its executable",
          "Reboot the whole machine",
        ],
        answer: 1,
        explanationAr: "TERM يتيح حفظًا وتنظيفًا؛ KILL آخر ملاذ.",
        explanationEn: "TERM allows saving and cleanup; KILL is last resort.",
      },
      {
        questionAr: "عمليات Z كثيرة تتراكم. أين الخلل والحل؟",
        questionEn: "Many Z processes accumulate. Where is the fault and fix?",
        optionsAr: [
          "اقتل كل زومبي بـKILL",
          "زد الذاكرة فقط",
          "الأب لا يجمع نتائج أبنائه؛ الإصلاح في الأب لا الزومبي",
          "احذف /proc",
        ],
        optionsEn: [
          "KILL every zombie",
          "Just add memory",
          "Parent not reaping children; fix the parent, not zombies",
          "Delete /proc",
        ],
        answer: 2,
        explanationAr: "الزومبي ميت أصلًا؛ أبوه المعطوب هو المشكلة.",
        explanationEn:
          "Zombies are already dead; their broken parent is the problem.",
      },
      {
        questionAr: "حمل 6 على جهاز 4 أنوية مستمر. الحكم؟",
        questionEn: "Sustained load 6 on a 4-core machine. Judgment?",
        optionsAr: [
          "مرتاح تمامًا",
          "لا معنى للرقم",
          "الذاكرة ممتلئة حتمًا",
          "مشبع وأكثر: عمليات تنتظر دورها",
        ],
        optionsEn: [
          "Completely relaxed",
          "Number is meaningless",
          "Memory is certainly full",
          "Saturated and beyond: processes queue waiting",
        ],
        answer: 3,
        explanationAr: "حمل فوق الأنوية يعني طابور انتظار مستمر.",
        explanationEn: "Load above cores means a persistent waiting queue.",
      },
      {
        questionAr:
          "مهمة تجريبية طويلة على خادم بعيد واتصالك قد ينقطع. الأداة؟",
        questionEn:
          "Long experimental task on a remote server; your connection may drop. Tool?",
        optionsAr: [
          "جلسة tmux أو nohup، لا وظيفة طرفية عادية",
          "fg فقط",
          "Ctrl+Z وتركها",
          "تشغيلها كـroot",
        ],
        optionsEn: [
          "tmux session or nohup, not an ordinary terminal job",
          "fg only",
          "Ctrl+Z and leave it",
          "Run it as root",
        ],
        answer: 0,
        explanationAr: "إغلاق الطرفية يرسل HUP لوظائفها؛ tmux/nohup ينجوان.",
        explanationEn:
          "Terminal close sends HUP to its jobs; tmux/nohup survive.",
      },
    ],
  },
  {
    slug: "shell-environment-project",
    titleAr: "مشروع الوحدة: محطة عمل لينكس مهيأة وموثقة من الصفر",
    titleEn:
      "Unit project: a Linux workstation configured and documented from scratch",
    summaryAr:
      "مشروع الوحدة الأولى يجمع كل شيء: هوية نظام موثقة، شجرة ملفات محترمة، أوامر أساسية، تحليل نصوص بأنابيب، صلاحيات دقيقة، وعمليات مراقبة — في محطة عمل مهيأة ببيئة صدفة مخصصة (.bashrc وaliases وPATH) وسكربت فحص صحة يطبع تقريرًا. سلّم التقييم 100 نقطة يقيّم الإعداد والتوثيق والأمان وقابلية إعادة البناء على جهاز جديد.",
    summaryEn:
      "The unit-one project combines everything: documented system identity, respected file tree, essential commands, pipe text analysis, precise permissions, monitored processes—into a workstation configured with a customized shell environment (.bashrc, aliases, PATH) and a health-check script printing a report. A 100-point rubric grades setup, documentation, security, and rebuildability on a new machine.",
    duration: "90 دقيقة",
    source: "https://www.gnu.org/software/bash/manual/bash.html",
    prerequisitesAr: [
      "دروس الوحدة الأولى الستة: توزيعات وشجرة وأوامر ونصوص وصلاحيات وعمليات.",
      "مجلد ~/linux-lab وبياناته التجريبية.",
      "نسخة احتياطية من .bashrc قبل أي تعديل.",
    ],
    prerequisitesEn: [
      "Unit one's six lessons: distributions, tree, commands, text, permissions, processes.",
      "Folder ~/linux-lab and its practice data.",
      "A backup of .bashrc before any edit.",
    ],
    objectivesAr: [
      "تهيئة بيئة صدفة: .bashrc وaliases آمنة وPATH ومتغيرات بيئة.",
      "بناء هيكل عمل منظم بصلاحيات مقصودة لكل مجلد.",
      "كتابة سكربت فحص صحة يجمع هوية وقرصًا وذاكرة وحملًا وخدمات.",
      "توثيق المحطة بحيث تُعاد بناؤها على جهاز جديد من الوثيقة وحدها.",
      "تقييم عملك بسلّم التقييم 100 نقطة بصدق قبل الانتقال للإدارة.",
    ],
    objectivesEn: [
      "Configure shell environment: .bashrc, safe aliases, PATH, environment variables.",
      "Build an organized work structure with deliberate permissions per directory.",
      "Write a health-check script gathering identity, disk, memory, load, services.",
      "Document the workstation so it rebuilds on a new machine from the document alone.",
      "Grade your work with a 100-point rubric honestly before moving to administration.",
    ],
    explanationAr: [
      "بيئة الصدفة ملفات إعداد نصية: .bashrc يعمل مع كل صدفة تفاعلية، و.profile أو .bash_profile عند الدخول. فيها aliases اختصارات أوامرك المتكررة، ودوال صغيرة، وPATH قائمة مجلدات البحث عن البرامج، ومتغيرات بيئة كـEDITOR. تعديلها بلا نسخة احتياطية قد يكسر كل طرفية جديدة؛ انسخ أولًا واختبر بصدفة جديدة قبل إغلاق القديمة.",
      "alias جيد يختصر ويحمي: alias ll='ls -lah' وalias rm='rm -i' يسأل قبل الحذف. لكن alias يخفي سلوكًا في سكربتات لا تعمل على جهاز غيرك؛ السكربتات تكتب الأوامر كاملة صريحة. وPATH يضاف إليه مجلد أدواتك الشخصية ~/bin في أوله أو آخره بوعي أمني: مجلد قابل للكتابة من آخرين في أول PATH باب لخداعك ببرنامج مزيف.",
      "سكربت فحص الصحة أول أتمتة حقيقية: يجمع التوزيعة والنواة ومدة التشغيل ومساحة القرص والذاكرة والحمل وأكبر العمليات في تقرير مقروء. قيمته ليست المعلومات بل القالب: رأس #!/usr/bin/env bash، ومتغيرات، وأوامر تعلمتها، ومخرجات منسقة — بذرة كل سكربتات الوحدة الثانية.",
      "التوثيق جزء من المشروع لا زينة: وثيقة محطة تذكر التوزيعة والأدوات المثبتة وبنية المجلدات وصلاحياتها وaliases وسبب كل قرار. اختبارها الحقيقي: لو احترق القرص غدًا، هل تعيد البناء من الوثيقة في ساعة؟ ما لا يُوثق يُعاد اكتشافه بالألم.",
    ],
    explanationEn: [
      "Shell environment is text config files: .bashrc runs with every interactive shell, .profile or .bash_profile at login. Inside: aliases shortening repeated commands, small functions, PATH the program search directory list, environment variables like EDITOR. Editing without backup can break every new terminal; copy first and test in a new shell before closing the old.",
      "A good alias shortens and protects: alias ll='ls -lah', alias rm='rm -i' asks before deleting. But aliases hide behavior in scripts that will not run on others' machines; scripts write commands fully explicit. PATH gains your personal ~/bin at front or back with security awareness: a world-writable directory early in PATH is a door to trick you with a fake program.",
      "A health-check script is your first real automation: gathers distribution, kernel, uptime, disk space, memory, load, top processes into a readable report. Its value is not the data but the template: #!/usr/bin/env bash shebang, variables, commands you learned, formatted output—the seed of all unit-two scripts.",
      "Documentation is part of the project, not decoration: a workstation document stating distribution, installed tools, directory structure and permissions, aliases, and each decision's reason. Its real test: if the disk burned tomorrow, can you rebuild from the document in an hour? What is undocumented is rediscovered through pain.",
    ],
    sections: [
      {
        title: {
          ar: "بيئة صدفة آمنة ومخصصة",
          en: "Safe customized shell environment",
        },
        paragraphs: {
          ar: [
            "انسخ .bashrc احتياطيًا بتاريخ، أضف قسمك في نهايته بتعليق واضح، افتح طرفية جديدة للاختبار. aliases قليلة مدروسة خير من خمسين منسوخة لا تفهمها. export يجعل المتغير متاحًا للبرامج الأبناء؛ بلا export متغير صدفة محلي فقط.",
            "PATH قائمة مفصولة بنقطتين؛ echo $PATH يعرضها وwhich يخبر أي نسخة ستعمل. إضافة ~/bin تتيح أدواتك الشخصية كأوامر؛ اجعل المجلد 700 وملفاته 700 أو 755 بوعي.",
          ],
          en: [
            "Back up .bashrc with a date, add your section at its end with a clear comment, open a new terminal to test. Few deliberate aliases beat fifty copied ones you do not understand. export makes a variable available to child programs; without export it is shell-local only.",
            "PATH is a colon-separated list; echo $PATH shows it, which tells which copy will run. Adding ~/bin makes personal tools into commands; keep the directory 700 and files 700 or 755 deliberately.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بيئة صدفة، بأمان\ncp -a ~/.bashrc ~/.bashrc.bak-$(date +%F) 2>/dev/null; echo backed-up\nmkdir -p ~/bin && chmod 700 ~/bin\nalias ll='ls -lah'\nalias rm='rm -i'\nexport EDITOR=nano\necho \"PATH=$PATH\" | tr ':' '\\n' | head -5",
          explanation: {
            ar: "نسخة احتياطية أولًا، وaliases حماية واختصار.",
            en: "Backup first; aliases for protection and shortening.",
          },
          expectedOutput: "backed-up\n/home/you/bin\n/usr/local/bin\n/usr/bin",
        },
        table: {
          title: {
            ar: "سلّم التقييم مشروع المحطة 100 نقطة",
            en: "Workstation project rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل الإنجاز"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "بيئة صدفة وaliases وPATH",
                "20",
                ".bashrc موثق ونسخة احتياطية",
              ],
              cellsEn: [
                "Shell environment, aliases, PATH",
                "20",
                "Documented .bashrc + backup",
              ],
            },
            {
              cellsAr: ["بنية مجلدات وصلاحيات", "20", "stat يطابق جدول قرارات"],
              cellsEn: [
                "Directory structure and permissions",
                "20",
                "stat matches decision table",
              ],
            },
            {
              cellsAr: ["سكربت فحص صحة", "25", "يعمل باسمه ويطبع تقريرًا كاملًا"],
              cellsEn: [
                "Health-check script",
                "25",
                "Runs by name, prints full report",
              ],
            },
            {
              cellsAr: [
                "توثيق إعادة بناء وأمان",
                "35",
                "وثيقة تكفي لإعادة البناء بأقل امتياز",
              ],
              cellsEn: [
                "Rebuild docs and security",
                "35",
                "Document suffices to rebuild, least privilege",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تغلق طرفيتك الوحيدة بعد تعديل .bashrc",
            en: "Warning: do not close your only terminal after editing .bashrc",
          },
          body: {
            ar: "خطأ نحوي قد يمنع صدفات جديدة؛ اختبر بجديدة والقديمة مفتوحة للإصلاح.",
            en: "A syntax error may block new shells; test with a new one while the old stays open for repair.",
          },
        },
      },
      {
        title: { ar: "سكربت فحص الصحة", en: "Health-check script" },
        paragraphs: {
          ar: [
            "اكتب ~/bin/health.sh: رأس shebang، أقسام معنونة، أوامر هوية وقرص وذاكرة وحمل وعمليات. chmod +x يجعله قابلًا للتنفيذ، وتشغيله باسمه من أي مكان بعد PATH. مخرجاته تقرير تلصقه في تذكرة دعم أو تقارنه قبل/بعد تغيير.",
            "اجعله قراءة فقط: فحص الصحة لا يصلح ولا يحذف ولا يعدّل؛ أداة تشخيص آمنة تشغّلها بلا خوف على أي جهاز.",
          ],
          en: [
            "Write ~/bin/health.sh: shebang header, titled sections, identity, disk, memory, load, process commands. chmod +x makes it executable; run by name from anywhere via PATH. Its output is a report to paste in a support ticket or compare before/after a change.",
            "Keep it read-only: a health check fixes, deletes, modifies nothing; a safe diagnostic you run fearlessly on any machine.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# اكتب وشغّل فحص صحة\ncat > ~/bin/health.sh <<\'EOF\'\n#!/usr/bin/env bash\necho "== Identity =="; grep PRETTY_NAME /etc/os-release; uname -srm; uptime -p\necho "== Disk =="; df -h / | tail -1\necho "== Memory =="; free -h | head -2\necho "== Load =="; cat /proc/loadavg; echo "cores $(nproc)"\necho "== Top memory =="; ps -o pid,%mem,comm --sort=-%mem | head -4\nEOF\nchmod 700 ~/bin/health.sh\n~/bin/health.sh',
          explanation: {
            ar: "تقرير صحة كامل في أمر واحد قابل لإعادة الاستخدام.",
            en: "A full health report in one reusable command.",
          },
          expectedOutput:
            '== Identity ==\nPRETTY_NAME="Ubuntu 24.04.5 LTS"\n== Disk ==\n/dev/sda1  50G  20G  28G  42% /',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: set -u في سكربتاتك من اليوم",
            en: "Tip: set -u in your scripts from today",
          },
          body: {
            ar: "يوقف السكربت عند متغير غير معرّف بدل كارثة صامتة؛ تعميق معالجة الأخطاء في الوحدة الثانية.",
            en: "Stops the script on undefined variables instead of silent disaster; deeper error handling in unit two.",
          },
        },
      },
      {
        title: { ar: "توثيق يعيد البناء", en: "Documentation that rebuilds" },
        paragraphs: {
          ar: [
            "وثيقة WORKSTATION.md في بيتك: نظام وأدوات وبنية وصلاحيات وaliases وقرارات وأسبابها وخطوات إعادة بناء مرتبة. اكتبها كأن قارئها أنت بعد سنة ناسيًا كل شيء — لأنه كذلك فعلًا.",
            "سلّم التقييم المشروع: بيئة صدفة 20، بنية وصلاحيات 20، سكربت صحة 25، توثيق إعادة بناء 20، أمان (نسخ احتياطية وأقل امتياز) 15. قيّم بصدق واصلح أضعف بند قبل المتابعة.",
          ],
          en: [
            "A WORKSTATION.md document in your home: system, tools, structure, permissions, aliases, decisions with reasons, ordered rebuild steps. Write it as if its reader is you in a year having forgotten everything—because it is.",
            "Project rubric: shell environment 20, structure and permissions 20, health script 25, rebuild documentation 20, security (backups, least privilege) 15. Grade honestly and fix the weakest item before continuing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل مستند محطة عمل\ncat > ~/WORKSTATION.md <<'EOF'\n# محطة عمل Linux الخاصة بي\n- Distro/kernel: (from health.sh output)\n- Structure: ~/linux-lab (700), ~/bin (700), team dirs (750)\n- Aliases: ll, rm -i (why: safety)\n- Tools: git, curl, tmux (install commands listed)\n- Rebuild: install distro -> restore dotfiles -> mkdir structure\n  -> chmod per table -> run health.sh -> compare report\nEOF\nwc -l ~/WORKSTATION.md && head -3 ~/WORKSTATION.md",
          explanation: {
            ar: "وثيقة قصيرة صادقة خير من موسوعة لا تُحدّث.",
            en: "A short honest document beats an encyclopedia never updated.",
          },
          expectedOutput: "8 /home/you/WORKSTATION.md\n# My Linux Workstation",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: dotfiles في Git عادة محترفين",
            en: "Note: dotfiles in Git is a professional habit",
          },
          body: {
            ar: "حفظ .bashrc وإعداداتك في مستودع خاص يجعل أي جهاز جديد بيتك في دقائق؛ احذر الأسرار فيه.",
            en: "Keeping .bashrc and configs in a private repo makes any new machine home in minutes; beware secrets inside.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: aliases كثيرة منسوخة بلا فهم",
          en: "Mistake: many copied aliases without understanding",
        },
        body: {
          ar: "تخفي سلوكًا وتكسر توقعاتك على أجهزة أخرى؛ القليل المدروس فقط.",
          en: "Hide behavior and break expectations on other machines; few and deliberate only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجلد PATH قابل للكتابة من الجميع",
          en: "Mistake: world-writable PATH directory",
        },
        body: {
          ar: "برنامج مزيف باسم ls في أول PATH يخدعك؛ ~/bin بصلاحية 700.",
          en: "A fake ls early in PATH tricks you; ~/bin at 700.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار داخل dotfiles في Git",
          en: "Mistake: secrets inside dotfiles in Git",
        },
        body: {
          ar: "مفاتيح وكلمات سر في مستودع ولو خاصًا خطر دائم؛ أسرار خارج Git دائمًا.",
          en: "Keys and passwords in a repo, even private, are permanent risk; secrets outside Git always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أكمل محطتك وقيمها",
          en: "Exercise: complete and grade your workstation",
        },
        prompt: {
          ar: "نفّذ بنود السلّم التقييم الأربعة على جهازك وقيّم نفسك بندًا بندًا مع دليل أمر لكل بند، واصلح أضعف بند.",
          en: "Execute the rubric's four items on your machine, grade yourself item by item with command evidence, fix the weakest.",
        },
        requirements: {
          ar: ["دليل أمر لكل بند لا ادعاء.", "إصلاح فعلي لأضعف بند."],
          en: [
            "Command evidence per item, no claims.",
            "Actual fix of the weakest item.",
          ],
        },
        hint: {
          ar: "health.sh وstat وls aliases ووثيقة.",
          en: "health.sh, stat, alias listing, document.",
        },
        solution: {
          language: "bash",
          code: "~/bin/health.sh | head -20\nstat -c '%a %n' ~/bin ~/linux-lab\nalias\nwc -l ~/WORKSTATION.md",
          explanation: {
            ar: "تقييم بدليل قابل للتحقق هو احتراف، لا انطباع.",
            en: "Evidence-based grading is professionalism, not impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار إعادة البناء الذهني",
          en: "Exercise: mental rebuild test",
        },
        prompt: {
          ar: "تخيل قرصًا جديدًا فارغًا: اكتب خطوات إعادة محطتك من وثيقتك وحدها مرتبة، وحدد أي خطوة تعتمد على ذاكرتك لا الوثيقة فأضفها.",
          en: "Imagine a blank new disk: write ordered steps to rebuild your workstation from your document alone; find any step depending on memory, not document, and add it.",
        },
        requirements: {
          ar: [
            "خطوات مرتبة قابلة للتنفيذ.",
            "فجوة واحدة على الأقل مكتشفة ومصلحة.",
          ],
          en: [
            "Ordered executable steps.",
            "At least one gap found and fixed.",
          ],
        },
        hint: {
          ar: "الأدوات المثبتة وأوامر تثبيتها أكثر فجوة شيوعًا.",
          en: "Installed tools and their install commands are the commonest gap.",
        },
        solution: {
          language: "bash",
          code: "cat ~/WORKSTATION.md\necho '--- gaps to add: tool install commands, ssh key restore note ---'",
          explanation: {
            ar: "وثيقة تختبر بالمحاكاة قبل أن تختبرها كارثة حقيقية.",
            en: "A document tested by simulation before a real disaster tests it.",
          },
        },
      },
    ],
    takeawaysAr: [
      ".bashrc وPATH وaliases بيئة صدفتك؛ انسخ احتياطيًا واختبر بجديدة.",
      "alias للحماية والاختصار في التفاعلي، وأوامر صريحة في السكربتات.",
      "سكربت صحة قراءة فقط تقريرك الأول القابل لإعادة الاستخدام.",
      "توثيق إعادة البناء اختباره قرص فارغ وذاكرة ناسية.",
      "سلّم التقييم 100: بيئة وبنية وسكربت وتوثيق وأمان.",
    ],
    takeawaysEn: [
      ".bashrc, PATH, aliases are your shell environment; back up and test in a new shell.",
      "Aliases for protection/shortening interactively; explicit commands in scripts.",
      "A read-only health script is your first reusable report.",
      "Rebuild documentation's test: blank disk, forgetful memory.",
      "100-point rubric: environment, structure, script, documentation, security.",
    ],
    glossary: [
      {
        term: ".bashrc",
        definition: {
          ar: "ملف إعداد الصدفة التفاعلية: aliases ومتغيرات ودوال.",
          en: "Interactive shell config: aliases, variables, functions.",
        },
      },
      {
        term: "PATH",
        definition: {
          ar: "قائمة مجلدات بحث الصدفة عن البرامج.",
          en: "Shell's program search directory list.",
        },
      },
      {
        term: "Alias",
        definition: {
          ar: "اختصار اسم لأمر أطول في الصدفة التفاعلية.",
          en: "Short name for a longer command interactively.",
        },
      },
      {
        term: "Shebang",
        definition: {
          ar: "سطر #! الأول يحدد مفسر السكربت.",
          en: "First #! line naming the script's interpreter.",
        },
      },
      {
        term: "Dotfiles",
        definition: {
          ar: "ملفات إعداد مخفية تبدأ بنقطة في البيت.",
          en: "Hidden dot-prefixed config files in home.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: محطة عمل\n~/bin/health.sh\nstat -c '%a %n' ~/bin ~/linux-lab\nalias ll 2>/dev/null || echo 'define ll in .bashrc'",
    quiz: [
      {
        questionAr: "عدّلت .bashrc وتريد اختبارًا آمنًا. الطريقة؟",
        questionEn: "You edited .bashrc and want a safe test. Method?",
        optionsAr: [
          "أغلق كل شيء وأعد التشغيل",
          "احذف .bashrc",
          "افتح طرفية جديدة والقديمة مفتوحة، مع نسخة احتياطية جاهزة",
          "شغّله كـroot",
        ],
        optionsEn: [
          "Close everything and reboot",
          "Delete .bashrc",
          "Open a new terminal with the old still open, backup ready",
          "Run it as root",
        ],
        answer: 2,
        explanationAr: "صدفة جديدة تختبر؛ القديمة والنسخة طريق إصلاح.",
        explanationEn:
          "New shell tests; old shell and backup are the repair path.",
      },
      {
        questionAr:
          "سكربت يعمل عندك ويفشل عند زميل لأن alias يغير سلوك أمر فيه. الدرس؟",
        questionEn:
          "A script works for you, fails for a colleague because an alias changes a command's behavior. Lesson?",
        optionsAr: [
          "شارك aliases مع الجميع قسرًا",
          "احذف السكربت",
          "شغّله بـsudo",
          "السكربتات أوامر صريحة كاملة بلا اعتماد على aliases",
        ],
        optionsEn: [
          "Force-share aliases with everyone",
          "Delete the script",
          "Run it with sudo",
          "Scripts use full explicit commands, no alias dependence",
        ],
        answer: 3,
        explanationAr: "alias تفاعلي شخصي؛ السكربت عقد صريح قابل للنقل.",
        explanationEn:
          "Aliases are personal interactive; scripts are explicit portable contracts.",
      },
      {
        questionAr: "مجلد في أول PATH صلاحيته 777. الخطر؟",
        questionEn: "A directory early in PATH is 777. Danger?",
        optionsAr: [
          "أي مستخدم يزرع برنامجًا مزيفًا باسم أمر شائع يخدعك",
          "لا خطر إطلاقًا",
          "يبطئ القرص فقط",
          "يمحو PATH",
        ],
        optionsEn: [
          "Any user plants a fake program named like a common command, tricking you",
          "No danger at all",
          "Only slows the disk",
          "Erases PATH",
        ],
        answer: 0,
        explanationAr: "PATH ثقة تنفيذ؛ مجلداته بملكية وصلاحية محكمة.",
        explanationEn:
          "PATH is execution trust; its directories need tight ownership and permissions.",
      },
      {
        questionAr: "قيمة وثيقة محطة العمل الحقيقية تظهر متى؟",
        questionEn: "A workstation document's real value appears when?",
        optionsAr: [
          "عند كتابتها فقط",
          "عند إعادة البناء على قرص جديد دون ذاكرة",
          "لا قيمة لها",
          "عند مشاركتها اجتماعيًا",
        ],
        optionsEn: [
          "Only when writing it",
          "Rebuilding on a new disk without memory",
          "It has no value",
          "When shared socially",
        ],
        answer: 1,
        explanationAr: "التوثيق تأمين ضد النسيان والكوارث.",
        explanationEn:
          "Documentation is insurance against forgetting and disaster.",
      },
    ],
  },
];
