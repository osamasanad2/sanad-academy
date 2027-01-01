import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "kali-linux-install-lab",
    titleAr:
      "تثبيت Kali Linux عمليًا في مختبر معزول (Kali Linux Installation): من التحقق من الصورة إلى لقطة نظيفة",
    titleEn:
      "Installing Kali Linux in an isolated lab: from image verification to a clean snapshot",
    summaryAr:
      "نثبّت Kali Linux خطوة بخطوة داخل آلة افتراضية (Virtual Machine) على شبكة مضيف فقط (Host-Only): تنزيل الصورة الرسمية، التحقق من بصمة SHA-256، إعداد الموارد، التثبيت، إنشاء مستخدم عادي، التحديث الآمن، أخذ لقطة (Snapshot) نظيفة، والتعرف على فئات الأدوات — دون تثبيته نظامًا رئيسيًا ودون لمس أي شبكة حقيقية.",
    summaryEn:
      "We install Kali Linux step by step inside a virtual machine on a host-only network: downloading the official image, verifying its SHA-256 checksum, sizing resources, installing, creating a normal user, updating safely, taking a clean snapshot, and touring the tool categories — without making it your main system and without touching any real network.",
    duration: "75 دقيقة",
    source: "https://www.kali.org/docs/installation/",
    prerequisitesAr: [
      "مختبر معزول وقواعد اشتباك مكتوبة من الوحدة الأولى.",
      "برنامج افتراضية مثل VirtualBox أو VMware على جهازك.",
      "مساحة قرص حرة 40GB على الأقل وذاكرة 8GB للمضيف يفضل.",
    ],
    prerequisitesEn: [
      "An isolated lab and written rules of engagement from unit one.",
      "Virtualization software such as VirtualBox or VMware on your machine.",
      "At least 40GB free disk and preferably 8GB host RAM.",
    ],
    objectivesAr: [
      "تنزيل Kali من المصدر الرسمي فقط والتحقق من بصمة SHA-256 قبل التشغيل.",
      "إنشاء آلة افتراضية بموارد مناسبة وشبكة مضيف فقط (Host-Only).",
      "إتمام التثبيت بمستخدم عادي وكلمة مرور قوية وتشفير قرص اختياري.",
      "تحديث النظام والحزم بأمان وأخذ لقطة نظيفة قابلة للاسترجاع.",
      "التنقل بين فئات أدوات Kali وربط كل فئة بمرحلة اختبار مصرح.",
    ],
    objectivesEn: [
      "Download Kali only from the official source and verify its SHA-256 checksum before booting.",
      "Create a virtual machine with suitable resources and a host-only network.",
      "Complete installation with a normal user, a strong password, and optional disk encryption.",
      "Update the system and packages safely and take a restorable clean snapshot.",
      "Navigate Kali tool categories and map each category to an authorized testing phase.",
    ],
    explanationAr: [
      "Kali Linux توزيعة لينكس مبنية على Debian تجمع مئات أدوات اختبار الأمن مسبقة التثبيت ومصنفة حسب المهمة: جمع معلومات (Information Gathering)، تحليل ثغرات (Vulnerability Analysis)، تطبيقات ويب (Web Applications)، كلمات مرور (Password Attacks)، لاسلكي (Wireless)، هندسة عكسية (Reverse Engineering) وغيرها. قيمتها ليست سحرًا؛ الأدوات نفسها متاحة على أي لينكس، لكن Kali يوفرها مضبوطة ومتوافقة في بيئة واحدة قابلة لإعادة البناء، وهذا ما يجعله محطة الاختبار القياسية في المختبرات والعمل المصرح.",
      "المكان الصحيح لـKali هو آلة افتراضية (Virtual Machine) لا نظامك الرئيسي. الآلة الافتراضية تعزله عن ملفاتك اليومية، وتمنحك لقطات (Snapshots) تعيدك لحالة نظيفة بعد أي تجربة، وتسمح بضبط شبكته بدقة: شبكة مضيف فقط (Host-Only) تصل Kali بأهداف المختبر الافتراضية فقط، ولا تصل به إلى شبكة منزلك أو الإنترنت إلا حين تقرر مؤقتًا للتحديث. تثبيته على جهازك الأساسي يخلط أدوات الاختبار ببياناتك الحقيقية ويصعّب إعادة البناء النظيف، فلا تفعل.",
      "سلسلة الثقة تبدأ قبل التشغيل: نزّل الصورة من kali.org فقط، واختر صورة الآلات الافتراضية الجاهزة (Virtual Machines) أو صورة التثبيت (Installer ISO)، ثم قارن بصمة SHA-256 المحسوبة محليًا بالبصمة المنشورة رسميًا. تطابق البصمة يعني أن الملف لم يُعدّل في الطريق؛ اختلافها يعني توقفًا فوريًا وحذف الملف وإعادة التنزيل. هذه العادة — التحقق قبل التشغيل — هي نفسها التي تحميك من أدوات مزيفة في كل عمل أمني لاحق.",
      "بعد التثبيت: مستخدم عادي لا جذر (Root) للعمل اليومي، كلمة مرور قوية فريدة، تحديث كامل بـapt، إيقاف أي خدمة لا تحتاجها، ثم لقطة نظيفة باسم وتاريخ واضحين. من تلك اللقطة تبدأ كل جلسة، وإليها تعود بعدها، فيبقى مختبرك قابلًا لإعادة الإنتاج ولا تتراكم آثار تجارب قديمة تلوث نتائجك. وثّق إصدار Kali وتاريخ اللقطة في دفتر مختبرك كما توثق إصدار أي هدف.",
    ],
    explanationEn: [
      "Kali Linux is a Debian-based Linux distribution bundling hundreds of pre-installed security testing tools categorized by task: Information Gathering, Vulnerability Analysis, Web Applications, Password Attacks, Wireless, Reverse Engineering, and more. Its value is not magic; the same tools exist on any Linux, but Kali provides them configured and compatible in one rebuildable environment, which makes it the standard testing workstation in labs and authorized work.",
      "The right home for Kali is a virtual machine, not your main system. A VM isolates it from your daily files, gives you snapshots that return you to a clean state after any experiment, and lets you control its network precisely: a host-only network connects Kali only to your virtual lab targets, not to your home network or the internet except when you temporarily allow updates. Installing it as your primary system mixes testing tools with your real data and makes clean rebuilds hard, so do not.",
      "The chain of trust starts before booting: download the image only from kali.org, choose the ready-made virtual machine image or the installer ISO, then compare the locally computed SHA-256 checksum with the officially published one. A match means the file was not altered in transit; a mismatch means stop immediately, delete the file, and download again. This habit — verify before running — is the same one protecting you from fake tools in all later security work.",
      "After installation: a normal user, not root, for daily work, a strong unique password, a full apt update, disabling services you do not need, then a clean snapshot with a clear name and date. Every session starts from that snapshot and returns to it, keeping your lab reproducible with no leftover experiment residue polluting results. Record the Kali version and snapshot date in your lab notebook, just as you record any target's version.",
    ],
    sections: [
      {
        title: {
          ar: "التنزيل والتحقق: سلسلة ثقة قبل أول تشغيل",
          en: "Download and verification: a chain of trust before first boot",
        },
        paragraphs: {
          ar: [
            "من kali.org اختر قسم التنزيل ثم صورة الآلة الافتراضية المناسبة لبرنامجك (VirtualBox أو VMware) فهي الأسرع والأقل أخطاء، أو صورة المثبت إن أردت تثبيتًا كاملًا بتشفير قرص. تجنب أي مرآة أو موقع وسيط يعرض «Kali معدلًا» أو أدوات إضافية؛ التعديل المجهول قد يحمل ما لا تراه.",
            "احسب بصمة SHA-256 للملف المنزل وقارنها حرفًا بحرف مع ملف البصمات الرسمي بجانب التنزيل. على لينكس وmacOS بأمر shasum أو sha256sum، وعلى ويندوز بـGet-FileHash في PowerShell. سجل نتيجة المقارنة وتاريخها في دفترك؛ إن اختلفت البصمة لا تشغّل الصورة مهما بدت سليمة.",
          ],
          en: [
            "From kali.org choose the download section, then the virtual machine image matching your hypervisor (VirtualBox or VMware) — fastest and fewest mistakes — or the installer image if you want a full install with disk encryption. Avoid any mirror or middleman offering a 'modified Kali' or extra tools; unknown modifications may carry what you cannot see.",
            "Compute the downloaded file's SHA-256 checksum and compare it character by character with the official checksums file beside the download. On Linux and macOS use shasum or sha256sum; on Windows use Get-FileHash in PowerShell. Record the comparison result and date in your notebook; if the checksum differs, do not boot the image however fine it looks.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقق صورة Kali رسمية قبل إقلاعها (اسم ملف مثال)\nsha256sum kali-linux-2026.1-virtualbox-amd64.7z\n# قارن تجزئة مطبوعة بقيمة SHA256SUMS رسمية من kali.org\n# Match = proceed. Mismatch = delete, re-download, never boot.",
          explanation: {
            ar: "حساب البصمة محليًا ومقارنتها بالمنشورة رسميًا شرط قبل التشغيل.",
            en: "Computing the checksum locally and comparing with the official one is a precondition to booting.",
          },
          expectedOutput: "kali-linux",
        },
        table: {
          title: {
            ar: "قرار: أي صورة Kali تختار؟",
            en: "Decision: which Kali image do you choose?",
          },
          headers: {
            ar: ["الخيار", "متى يناسبك", "تنبيه"],
            en: ["Option", "When it fits", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "صورة آلة افتراضية جاهزة",
                "بدء سريع في VirtualBox/VMware",
                "غيّر كلمة المرور الافتراضية فورًا",
              ],
              cellsEn: [
                "Ready VM image",
                "Fast start in VirtualBox/VMware",
                "Change the default password immediately",
              ],
            },
            {
              cellsAr: [
                "صورة مثبت ISO",
                "تشفير قرص وتقسيم مخصص",
                "خطوات أكثر ووقت أطول",
              ],
              cellsEn: [
                "Installer ISO",
                "Disk encryption, custom partitioning",
                "More steps, more time",
              ],
            },
            {
              cellsAr: [
                "Kali على USB حي",
                "تجربة دون تثبيت",
                "لا حفظ دائم بلا إعداد إضافي",
              ],
              cellsEn: [
                "Live USB Kali",
                "Try without installing",
                "No persistence without extra setup",
              ],
            },
            {
              cellsAr: [
                "Kali نظام رئيسي",
                "لا يناسب مختبر تعلم",
                "يخلط الأدوات ببياناتك الحقيقية",
              ],
              cellsEn: [
                "Kali as main OS",
                "Does not fit a learning lab",
                "Mixes tools with your real data",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: كلمة المرور الافتراضية خطر معروف",
            en: "Security: the default password is a known risk",
          },
          body: {
            ar: "صورة الآلة الجاهزة تأتي بمستخدم وكلمة مرور افتراضيين منشورين؛ أول عمل بعد التشغيل تغيير كلمة المرور قبل توصيل أي شبكة.",
            en: "The ready VM image ships with a published default user and password; your first act after booting is changing the password before connecting any network.",
          },
        },
      },
      {
        title: {
          ar: "إنشاء الآلة الافتراضية وضبط الشبكة المعزولة",
          en: "Creating the VM and configuring the isolated network",
        },
        paragraphs: {
          ar: [
            "موارد عملية: معالجان إلى أربعة أنوية افتراضية، ذاكرة 4GB كحد أدنى و8GB أريح لأدوات مثل Burp وMetasploit معًا، قرص 40GB على الأقل قابل للنمو، وتفعيل تسريع العرض باعتدال. فعّل الافتراضية المتداخلة فقط إن احتجتها فعلًا. هذه الأرقام بداية؛ راقب أداء المضيف ولا تخنقه بمنح الآلة كل موارده.",
            "الشبكة هي قلب العزل: محول واحد على شبكة مضيف فقط (Host-Only) بعنوان ثابت من نطاق مختبرك مثل 192.168.56.10، وأهدافك الافتراضية على النطاق نفسه. لا محول جسر (Bridged) يضع Kali على شبكة منزلك، ولا إعادة توجيه منافذ. عند التحديث فقط أضف محول NAT مؤقتًا ثم عطّله وأعد اختبار العزل: من Kali يجب ألا تصل إلى راوتر منزلك ولا إلى أجهزة حقيقية.",
          ],
          en: [
            "Practical resources: two to four virtual CPUs, 4GB RAM minimum and 8GB more comfortable for tools like Burp and Metasploit together, at least a 40GB growable disk, and modest display acceleration. Enable nested virtualization only if you truly need it. These numbers are a start; watch host performance and do not starve it by giving the VM everything.",
            "The network is the heart of isolation: one adapter on a host-only network with a static address from your lab range such as 192.168.56.10, and your virtual targets on the same range. No bridged adapter placing Kali on your home network, and no port forwarding. For updates only, temporarily add a NAT adapter, then disable it and retest isolation: from Kali you must not reach your home router or any real device.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# داخل Kali: أكّد عنوان مختبر وعزلًا بعد إعداد\nip -brief address\nip route\nping -c1 192.168.56.20   # VM هدف مختبر: يجب يرد\n# ping to your home router must FAIL on host-only networking",
          explanation: {
            ar: "التحقق من عنوان المختبر وأن الوصول محصور بأهدافه الافتراضية.",
            en: "Verifying the lab address and that reachability is confined to virtual targets.",
          },
          expectedOutput: "192.168.56",
        },
        table: {
          title: {
            ar: "قرار: نمط شبكة الآلة الافتراضية",
            en: "Decision: VM network mode",
          },
          headers: {
            ar: ["النمط", "الوصول", "حكم المختبر"],
            en: ["Mode", "Reachability", "Lab verdict"],
          },
          rows: [
            {
              cellsAr: [
                "مضيف فقط Host-Only",
                "Kali والأهداف الافتراضية فقط",
                "الاختيار الأساسي للمختبر",
              ],
              cellsEn: [
                "Host-Only",
                "Kali and virtual targets only",
                "The lab's primary choice",
              ],
            },
            {
              cellsAr: [
                "NAT مؤقت",
                "إنترنت صادر للتحديث",
                "للتحديث فقط ثم تعطيل",
              ],
              cellsEn: [
                "Temporary NAT",
                "Outbound internet for updates",
                "Updates only, then disable",
              ],
            },
            {
              cellsAr: [
                "جسر Bridged",
                "شبكة المنزل الحقيقية",
                "مرفوض في مختبر الاختبار",
              ],
              cellsEn: [
                "Bridged",
                "The real home network",
                "Rejected in a testing lab",
              ],
            },
            {
              cellsAr: [
                "داخلي Internal",
                "آلات افتراضية بلا مضيف",
                "بديل عزل أقوى عند الحاجة",
              ],
              cellsEn: [
                "Internal",
                "VMs without the host",
                "Stronger isolation alternative when needed",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التحديث لا يبرر فتح الشبكة دائمًا",
            en: "Warning: updates never justify a permanently open network",
          },
          body: {
            ar: "محول NAT يبقى مفعّلًا «للراحة» يلغي نصف عزلك. حدّث، عطّل، أعد اختبار العزل، ووثّق.",
            en: "A NAT adapter left enabled 'for convenience' cancels half your isolation. Update, disable, retest isolation, and document.",
          },
        },
      },
      {
        title: {
          ar: "التثبيت والتحديث واللقطة النظيفة وجولة الأدوات",
          en: "Installation, updates, clean snapshot, and the tools tour",
        },
        paragraphs: {
          ar: [
            "بصورة المثبت: لغة ومنطقة زمنية، اسم مضيف واضح مثل kali-lab، مستخدم عادي بكلمة مرور طويلة فريدة، تقسيم موجه مع تشفير LVM إن أردت حماية قرص الآلة، واختيار بيئة سطح المكتب الافتراضية Xfce الخفيفة. بعد أول إقلاع حدّث بالكامل: تحديث فهارس الحزم ثم ترقية كاملة ثم إعادة تشغيل إن طلب النواة، وتحقق أن الأدوات الأساسية تعمل بإصداراتها المسجلة.",
            "أوقف الخدمات غير اللازمة، عطّل تسجيل الدخول التلقائي، ثم خذ لقطة باسم مثل clean-updated-2026-12-28 واكتب وصفها: إصدار Kali، تاريخ التحديث، عنوان الشبكة. بعدها جولة الفئات: افتح قائمة التطبيقات واربط كل فئة بمرحلة: جمع معلومات للاستطلاع، تحليل ثغرات للفحص، ويب لـBurp وGobuster، كلمات مرور لـJohn وHashcat، واستغلال لـMetasploit — كلها على أهداف مختبرك فقط في الدروس التالية.",
          ],
          en: [
            "With the installer image: language and time zone, a clear hostname such as kali-lab, a normal user with a long unique password, guided partitioning with LVM encryption if you want VM disk protection, and the default lightweight Xfce desktop. After first boot update fully: refresh package indexes, full upgrade, reboot if the kernel asks, and verify core tools run with recorded versions.",
            "Stop unneeded services, disable auto-login, then take a snapshot named like clean-updated-2026-12-28 with a description: Kali version, update date, network address. Then tour the categories: open the applications menu and map each category to a phase — Information Gathering for reconnaissance, Vulnerability Analysis for scanning, Web for Burp and Gobuster, Password Attacks for John and Hashcat, Exploitation for Metasploit — all against your lab targets only in the coming lessons.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تقوية إقلاع أول وتحديث داخل VM Kali الخاصة بك\nsudo apt update && sudo apt full-upgrade -y\npasswd                      # كلمة مرور فريدة قوية، لا افتراضية\nip -brief address           # أكّد عنوان مختبر مضيف فقط\n# Then: shut down cleanly and take a snapshot named clean-updated-<date>",
          explanation: {
            ar: "تحديث كامل وتغيير كلمة المرور قبل أي جلسة اختبار.",
            en: "Full update and password change before any testing session.",
          },
          expectedOutput: "apt",
        },
        table: {
          title: {
            ar: "قائمة إغلاق التثبيت قبل أول جلسة",
            en: "Install close-out checklist before the first session",
          },
          headers: {
            ar: ["البند", "التحقق", "الدليل"],
            en: ["Item", "Verification", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["بصمة الصورة", "مطابقة SHA-256 رسمية", "سجل في الدفتر"],
              cellsEn: [
                "Image checksum",
                "Official SHA-256 match",
                "Notebook record",
              ],
            },
            {
              cellsAr: [
                "كلمة المرور",
                "تغيير الافتراضية لقوية فريدة",
                "لا افتراضي باقٍ",
              ],
              cellsEn: [
                "Password",
                "Default changed to strong unique",
                "No default remains",
              ],
            },
            {
              cellsAr: [
                "الشبكة",
                "مضيف فقط واختبار عزل ناجح",
                "راوتر المنزل لا يرد",
              ],
              cellsEn: [
                "Network",
                "Host-only, isolation test passed",
                "Home router does not reply",
              ],
            },
            {
              cellsAr: [
                "اللقطة",
                "نظيفة محدثة باسم وتاريخ",
                "وصف إصدار وتاريخ",
              ],
              cellsEn: [
                "Snapshot",
                "Clean, updated, named and dated",
                "Version and date description",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لقطتان لا واحدة",
            en: "Tip: two snapshots, not one",
          },
          body: {
            ar: "احتفظ بلقطة نظيفة محدثة لا تلمسها، ولقطة جلسة قبل التجارب الثقيلة؛ الأولى مرجعك الدائم والثانية شبكة أمانك السريعة.",
            en: "Keep one clean updated snapshot you never touch, and a session snapshot before heavy experiments; the first is your permanent reference, the second your quick safety net.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنزيل Kali من موقع وسيط «أسرع»",
          en: "Mistake: downloading Kali from a 'faster' middleman site",
        },
        body: {
          ar: "الصورة المعدلة مجهولة المصدر قد تحمل أبوابًا خلفية؛ المصدر الرسمي والبصمة فقط.",
          en: "A modified image of unknown origin may carry backdoors; official source and checksum only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: محول جسر Bridged لتصل Kali للإنترنت بسهولة",
          en: "Mistake: a bridged adapter so Kali reaches the internet easily",
        },
        body: {
          ar: "الجسر يضع أدوات الاختبار على شبكتك الحقيقية وأجهزتها؛ مضيف فقط أساسًا وNAT مؤقت للتحديث.",
          en: "Bridging puts testing tools on your real network and devices; host-only by default, temporary NAT for updates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: العمل كمستخدم جذر Root دائمًا",
          en: "Mistake: always working as root",
        },
        body: {
          ar: "خطأ واحد بأمر حذف أو أداة خاطئة يدمر الآلة؛ مستخدم عادي وsudo عند الحاجة فقط.",
          en: "One wrong delete command or tool destroys the VM; normal user, sudo only when needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء محطة Kali موثقة",
          en: "Exercise: build a documented Kali workstation",
        },
        prompt: {
          ar: "ثبّت Kali في آلة افتراضية معزولة ووثّق كل خطوة تحقق في دفتر مختبرك.",
          en: "Install Kali in an isolated VM and document every verification step in your lab notebook.",
        },
        requirements: {
          ar: [
            "بصمة SHA-256 مطابقة ومسجلة",
            "شبكة مضيف فقط واختبار عزل موثق",
            "كلمة مرور غير افتراضية وتحديث كامل",
            "لقطة نظيفة باسم وتاريخ ووصف",
          ],
          en: [
            "Matching recorded SHA-256 checksum",
            "Host-only network with documented isolation test",
            "Non-default password and full update",
            "Clean snapshot with name, date, description",
          ],
        },
        hint: {
          ar: "ابدأ بصورة الآلة الجاهزة إن كان وقتك ضيقًا، ولا تتخطَّ البصمة.",
          en: "Start with the ready VM image if time is tight, and never skip the checksum.",
        },
        solution: {
          language: "bash",
          code: "# هيكل مدخل دفتر مختبر\ncat > kali-workstation.md <<'EOF'\n# محطة عمل Kali\n- Image: official VM image, SHA-256 verified (date recorded)\n- Network: host-only 192.168.56.10, home router unreachable (tested)\n- User: normal user, default password changed, full apt update done\n- Snapshot: clean-updated-<date> (version + date in description)\nEOF\ncat kali-workstation.md",
          explanation: {
            ar: "توثيق المحطة يجعل إعادة بنائها والتحقق منها ممكنين في أي وقت.",
            en: "Documenting the workstation makes rebuilding and verifying it possible anytime.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة فئات الأدوات",
          en: "Exercise: tool category map",
        },
        prompt: {
          ar: "اربط كل فئة أدوات في Kali بمرحلة اختبار وهدف مختبر مناسب لها.",
          en: "Map each Kali tool category to a testing phase and a suitable lab target.",
        },
        requirements: {
          ar: [
            "خمس فئات على الأقل بأداة مثال لكل فئة",
            "مرحلة اختبار وهدف مختبر لكل فئة",
            "تنبيه نطاق مكتوب بجانب كل فئة",
          ],
          en: [
            "At least five categories with an example tool each",
            "A testing phase and lab target per category",
            "A written scope note beside each category",
          ],
        },
        hint: {
          ar: "افتح قائمة التطبيقات ودوّن ما تراه فعلًا لا ما تتذكره.",
          en: "Open the applications menu and record what you actually see, not what you remember.",
        },
        solution: {
          language: "bash",
          code: "cat > kali-categories.md <<'EOF'\nInformation Gathering -> Recon      -> lab DNS/web target (in scope)\nVulnerability Analysis -> Scanning  -> Metasploitable VM (own lab)\nWeb Applications       -> Web lab   -> DVWA / Juice Shop (local)\nPassword Attacks       -> Audit     -> hashes you generated yourself\nExploitation           -> Verify    -> deliberately weak lab VM only\nEOF\ncat kali-categories.md",
          explanation: {
            ar: "الخريطة تمنع تشغيل أداة بلا مرحلة وهدف ونطاق واضحين.",
            en: "The map prevents running a tool without a clear phase, target, and scope.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Kali محطة اختبار في آلة افتراضية معزولة، لا نظام رئيسي.",
      "البصمة الرسمية قبل التشغيل، وكلمة مرور جديدة قبل الشبكة.",
      "مضيف فقط أساسًا، وNAT مؤقت للتحديث ثم تعطيل واختبار عزل.",
      "لقطة نظيفة محدثة هي نقطة بدء كل جلسة وعودتها.",
    ],
    takeawaysEn: [
      "Kali is a testing workstation in an isolated VM, not a main OS.",
      "Official checksum before booting, new password before networking.",
      "Host-only by default; temporary NAT for updates, then disable and retest isolation.",
      "A clean updated snapshot is every session's start and return point.",
    ],
    glossary: [
      {
        term: "آلة افتراضية (Virtual Machine)",
        definition: {
          ar: "نظام ضيف يعمل داخل مضيف بعزل وموارد مخصصة.",
          en: "A guest system running inside a host with isolation and allocated resources.",
        },
      },
      {
        term: "شبكة مضيف فقط (Host-Only Network)",
        definition: {
          ar: "شبكة افتراضية تصل المضيف والآلات الافتراضية فقط دون الخارج.",
          en: "A virtual network connecting only host and VMs, not the outside.",
        },
      },
      {
        term: "بصمة تجزئة (Checksum)",
        definition: {
          ar: "قيمة SHA-256 تتحقق أن الملف لم يتغير عن الأصل.",
          en: "A SHA-256 value verifying a file is unchanged from the original.",
        },
      },
      {
        term: "لقطة (Snapshot)",
        definition: {
          ar: "حفظ حالة الآلة الافتراضية للعودة إليها لاحقًا.",
          en: "A saved VM state you can return to later.",
        },
      },
      {
        term: "محول جسر (Bridged Adapter)",
        definition: {
          ar: "نمط يضع الآلة الافتراضية على الشبكة الحقيقية مباشرة.",
          en: "A mode placing the VM directly on the real network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة جاهزية محطة عمل Kali\nchecks = {"official_image": True, "sha256_verified": True,\n          "host_only_network": True, "default_password_changed": True,\n          "fully_updated": True, "clean_snapshot": True}\nprint("KALI LAB READY" if all(checks.values()) else "STOP: " + ", ".join(k for k,v in checks.items() if not v))',
    quiz: [
      {
        questionAr:
          "نزّلت صورة Kali من منتدى يعرض نسخة «محسنة بأدوات إضافية» أسرع من الرسمي. الحكم؟",
        questionEn:
          "You downloaded a Kali image from a forum offering an 'enhanced with extra tools' version, faster than official. Verdict?",
        optionsAr: [
          "مرفوضة: مصدر رسمي وبصمة SHA-256 مطابقة فقط",
          "مقبولة إن عملت دون أخطاء",
          "مقبولة إن فحصها مضاد فيروسات",
          "مقبولة داخل آلة افتراضية دائمًا",
        ],
        optionsEn: [
          "Rejected: official source and matching SHA-256 only",
          "Acceptable if it runs without errors",
          "Acceptable if antivirus scanned it",
          "Always acceptable inside a VM",
        ],
        answer: 0,
        explanationAr:
          "الصورة المعدلة مجهولة قد تحمل أبوابًا خلفية لا يكشفها التشغيل السليم ولا مضاد الفيروسات وحده.",
        explanationEn:
          "An unknown modified image may carry backdoors that smooth running and antivirus alone do not reveal.",
      },
      {
        questionAr:
          "تريد تحديث Kali ثم بدء جلسة اختبار على هدف مختبرك. ترتيب الشبكة الصحيح؟",
        questionEn:
          "You want to update Kali then start a testing session on your lab target. Correct network order?",
        optionsAr: [
          "جسر دائم للراحة",
          "NAT مؤقت للتحديث، تعطيله، اختبار عزل، ثم مضيف فقط للجلسة",
          "مضيف فقط والتحديث من هدف المختبر",
          "فتح كل المحولات معًا",
        ],
        optionsEn: [
          "Permanent bridging for convenience",
          "Temporary NAT to update, disable it, test isolation, then host-only for the session",
          "Host-only and update from the lab target",
          "Enable all adapters together",
        ],
        answer: 1,
        explanationAr:
          "التحديث استثناء مؤقت موثق، والعزل يعود ويُختبر قبل أي اختبار.",
        explanationEn:
          "Updating is a documented temporary exception; isolation returns and is tested before any testing.",
      },
      {
        questionAr: "أول إقلاع لصورة Kali الجاهزة، ما أول إجراء أمني؟",
        questionEn:
          "First boot of the ready Kali image — what is the first security action?",
        optionsAr: [
          "تشغيل Metasploit للتجربة",
          "توصيل محول جسر",
          "تغيير كلمة المرور الافتراضية المنشورة",
          "تثبيت أدوات إضافية",
        ],
        optionsEn: [
          "Run Metasploit to try it",
          "Connect a bridged adapter",
          "Change the published default password",
          "Install extra tools",
        ],
        answer: 2,
        explanationAr:
          "بيانات الدخول الافتراضية معروفة للجميع؛ تغييرها يسبق الشبكة والأدوات.",
        explanationEn:
          "Default credentials are known to everyone; changing them precedes networking and tools.",
      },
      {
        questionAr: "لماذا لقطة نظيفة محدثة قبل أول جلسة؟",
        questionEn: "Why a clean updated snapshot before the first session?",
        optionsAr: [
          "لتوفير مساحة القرص",
          "لأن Kali لا يعمل دونها",
          "لإخفاء نشاط الاختبار",
          "نقطة عودة قابلة لإعادة الإنتاج تلغي آثار التجارب وتلوث النتائج",
        ],
        optionsEn: [
          "To save disk space",
          "Because Kali will not run without it",
          "To hide testing activity",
          "A reproducible return point erasing experiment residue and result pollution",
        ],
        answer: 3,
        explanationAr:
          "اللقطة تجعل كل جلسة تبدأ من حالة معروفة موثقة الإصدار والتاريخ.",
        explanationEn:
          "The snapshot makes every session start from a known state with recorded version and date.",
      },
    ],
  },
  {
    slug: "recon-osint-authorized-lab",
    titleAr:
      "الاستطلاع وجمع المعلومات عمليًا (Recon & OSINT): خريطة الهدف قبل لمسه",
    titleEn:
      "Reconnaissance and OSINT in practice: mapping the target before touching it",
    summaryAr:
      "نطبق الاستطلاع (Reconnaissance) بنوعيه السلبي والنشط داخل حدود مصرحة: معلومات عامة عن نطاق تملكه أو منظمة وهمية للتدريب، استعلامات DNS بـdig، فحص سجلات وشهادات، وبناء خريطة أصول وفرضيات — مع حدود صارمة: لا جمع بيانات شخصية، لا تتبع أفراد، ولا مسح أي نظام خارج النطاق المكتوب.",
    summaryEn:
      "We practice reconnaissance, passive and active, inside authorized bounds: public information about a domain you own or a fictional training organization, DNS queries with dig, records and certificates review, and building an asset map and hypotheses — with strict limits: no personal data collection, no tracking individuals, and no scanning any system outside written scope.",
    duration: "70 دقيقة",
    source:
      "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/",
    prerequisitesAr: [
      "محطة Kali معزولة جاهزة من الدرس السابق.",
      "نطاق تملكه للتدريب أو منظمة وهمية ببيانات مصنوعة.",
      "قواعد اشتباك تحدد ما يجوز جمعه وما يحظر.",
    ],
    prerequisitesEn: [
      "A ready isolated workstation Kali from the previous lesson.",
      "A domain you own for training or a fictional organization with made-up data.",
      "Rules of engagement defining what may be gathered and what is banned.",
    ],
    objectivesAr: [
      "التمييز بين استطلاع سلبي (Passive) ونشط (Active) وأثر كل منهما.",
      "جمع معلومات عامة مشروعة عن نطاقك: DNS وشهادات وسجلات عامة.",
      "استخدام dig وhost وwhois على نطاقك وقراءة النتائج دفاعيًا.",
      "بناء خريطة أصول وفرضيات اختبار مرتبة بالأثر.",
      "تطبيق حدود الخصوصية: لا بيانات شخصية ولا تتبع أفراد أبدًا.",
    ],
    objectivesEn: [
      "Distinguish passive from active reconnaissance and each one's footprint.",
      "Gather legitimate public information about your domain: DNS, certificates, public records.",
      "Use dig, host, and whois on your domain and read results defensively.",
      "Build an asset map and impact-ranked testing hypotheses.",
      "Apply privacy limits: never personal data or tracking individuals.",
    ],
    explanationAr: [
      "الاستطلاع (Reconnaissance) مرحلة رسم الخريطة قبل أي اختبار: ما الأصول الظاهرة، ما التقنيات والإصدارات، أين نقاط الدخول، وأين حدود الثقة. اختبار بلا استطلاع تخمين عشوائي يفوّت أسطحًا كاملة ويضيع الوقت في أبواب مغلقة. المختبر الجيد يبدأ بسؤال: ماذا أعرف يقينًا عن الهدف، وماذا أفترض، وكيف أتحقق داخل النطاق؟",
      "الاستطلاع السلبي (Passive Recon) يجمع ما هو منشور أصلًا دون إرسال حزم للهدف: سجلات DNS العامة، سجلات الشهادات (Certificate Transparency) التي تكشف نطاقات فرعية، صفحات المنظمة العامة، وإعلانات الوظائف التي تذكر تقنيات. الاستطلاع النشط (Active Recon) يلمس الهدف مباشرة: استعلام خادمه، تصفح تطبيقه، فحص منافذه في مختبرك. السلبي أقل أثرًا لكنه لا يغني عن تحقق نشط داخل النطاق؛ والنشط بلا إذن مكتوب تجاوز مهما بدا خفيفًا.",
      "أدواتك العملية في Kali: dig وhost لاستعلام DNS بأنواع سجلاته (A وAAAA وMX وTXT وNS وCNAME)، وwhois لبيانات تسجيل نطاقك، ومتصفح لمراجعة ما تنشره منظمتك الوهمية عن نفسها، وسجلات الشهادات العامة لاكتشاف نطاقات فرعية منسية. كل نتيجة تسجل بمصدرها وتاريخها؛ معلومة بلا مصدر إشاعة لا تبنى عليها فرضية اختبار ولا قرار دفاعي.",
      "الحدود الأخلاقية صلبة: الاستطلاع المهني يستهدف أنظمة وأصولًا داخل نطاق مصرح، لا أشخاصًا. لا جمع عناوين بريد شخصية ولا أرقام هواتف ولا تتبع حسابات أفراد ولا تجميع ملفات عن موظفين حقيقيين؛ ذلك تجاوز خصوصية لا مهارة أمنية. في تدريبنا الهدف نطاقك أنت أو منظمة وهمية بالكامل، والمهارة المنقولة هي قراءة السطح العام دفاعيًا: ماذا يراه المهاجم عنا، وكيف نقلله؟",
    ],
    explanationEn: [
      "Reconnaissance is the map-drawing phase before any testing: which assets are visible, which technologies and versions, where entry points sit, and where trust boundaries lie. Testing without reconnaissance is random guessing that misses whole surfaces and wastes time on closed doors. A good lab starts with: what do I know for certain about the target, what am I assuming, and how do I verify inside scope?",
      "Passive reconnaissance gathers what is already published without sending packets to the target: public DNS records, Certificate Transparency logs revealing subdomains, the organization's public pages, and job postings naming technologies. Active reconnaissance touches the target directly: querying its server, browsing its app, scanning its ports in your lab. Passive leaves less footprint but never replaces in-scope active verification; active without written permission is a violation however light it seems.",
      "Your practical Kali tools: dig and host for DNS queries by record type (A, AAAA, MX, TXT, NS, CNAME), whois for your domain's registration data, a browser to review what your fictional organization publishes about itself, and public certificate logs to discover forgotten subdomains. Every result is recorded with source and date; a fact without a source is a rumor, fit for neither a testing hypothesis nor a defensive decision.",
      "Ethical limits are hard: professional reconnaissance targets systems and assets inside an authorized scope, not people. No collecting personal email addresses or phone numbers, no tracking individuals' accounts, no building files on real employees; that is a privacy violation, not a security skill. In our training the target is your own domain or a wholly fictional organization, and the transferable skill is reading the public surface defensively: what does an attacker see about us, and how do we shrink it?",
    ],
    sections: [
      {
        title: {
          ar: "استطلاع سلبي: ماذا ينشر نطاقك عن نفسه؟",
          en: "Passive reconnaissance: what does your domain publish about itself?",
        },
        paragraphs: {
          ar: [
            "ابدأ بسجلات DNS العامة لنطاق تملكه: سجل A يربط الاسم بعنوان، وMX يكشف مزود البريد، وTXT قد يحمل سياسات SPF وDMARC أو رموز تحقق خدمات، وNS يكشف مزود الاستضافة. كل سجل معلومة دفاعية: سجل قديم يشير لخدمة منسية سطح هجوم، وسجل TXT مكشوف بلا داعٍ تسريب معلومات. راجعها كما يراها الغريب تمامًا.",
            "سجلات الشهادات العامة (Certificate Transparency) أرشيف علني لكل شهادة TLS صدرت؛ البحث فيها عن نطاقك يكشف نطاقات فرعية مثل dev وstaging وvpn قد نسيتها. نطاق فرعي منسي بخادم قديم غير محدث من أشهر أبواب الاختراق الحقيقية. دفاعيًا: جرد دوري للنطاقات الفرعية وإغلاق ما لا حاجة له وتحديث ما يبقى.",
          ],
          en: [
            "Start with public DNS records of a domain you own: A maps name to address, MX reveals the mail provider, TXT may carry SPF and DMARC policies or service verification tokens, NS reveals the hosting provider. Each record is defensive information: a stale record pointing at a forgotten service is attack surface, an needlessly exposed TXT record is information leakage. Review them exactly as a stranger sees them.",
            "Certificate Transparency logs are a public archive of every issued TLS certificate; searching them for your domain reveals subdomains like dev, staging, and vpn you may have forgotten. A forgotten subdomain on an old unpatched server is among the most common real breach doors. Defensively: periodic subdomain inventory, closing what is unneeded, updating what remains.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مراجعة DNS سلبية لمجال تملكه (استبدل بخاصتك)\ndig +short example-lab.test A\ndig +short example-lab.test MX\ndig +short example-lab.test TXT\ndig +short example-lab.test NS\nwhois example-lab.test | head -n 20",
          explanation: {
            ar: "استعلامات سجلات عامة على نطاقك فقط وقراءتها دفاعيًا.",
            en: "Public record queries on your domain only, read defensively.",
          },
          expectedOutput: "dig",
        },
        table: {
          title: {
            ar: "قرار: ماذا يكشف كل سجل وكيف تدافع؟",
            en: "Decision: what does each record reveal and how do you defend?",
          },
          headers: {
            ar: ["السجل", "يكشف", "الدفاع"],
            en: ["Record", "Reveals", "Defense"],
          },
          rows: [
            {
              cellsAr: ["A / AAAA", "عناوين الخوادم", "إغلاق خوادم منسية"],
              cellsEn: [
                "A / AAAA",
                "Server addresses",
                "Close forgotten servers",
              ],
            },
            {
              cellsAr: ["MX", "مزود البريد وبنيته", "SPF وDKIM وDMARC مضبوطة"],
              cellsEn: [
                "MX",
                "Mail provider and structure",
                "Tuned SPF, DKIM, DMARC",
              ],
            },
            {
              cellsAr: ["TXT", "سياسات ورموز تحقق", "حذف رموز خدمات انتهت"],
              cellsEn: [
                "TXT",
                "Policies and verification tokens",
                "Remove ended-service tokens",
              ],
            },
            {
              cellsAr: [
                "شهادات CT",
                "نطاقات فرعية منسية",
                "جرد دوري وإغلاق الفائض",
              ],
              cellsEn: [
                "CT certificates",
                "Forgotten subdomains",
                "Periodic inventory, close surplus",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: السلبي لا يعني بلا حدود",
            en: "Note: passive does not mean limitless",
          },
          body: {
            ar: "حتى المعلومات العامة تجمع لغرض مصرح وبقدر الحاجة؛ تجميع ملفات عن أفراد حقيقيين محظور في تدريبنا وعملنا.",
            en: "Even public information is gathered for an authorized purpose and only as needed; building files on real individuals is banned in our training and work.",
          },
        },
      },
      {
        title: {
          ar: "استطلاع نشط داخل المختبر: من الخريطة إلى الفرضيات",
          en: "Active reconnaissance in the lab: from map to hypotheses",
        },
        paragraphs: {
          ar: [
            "داخل مختبرك يتحول الاستطلاع نشطًا بأمان: تصفح تطبيقك التدريبي بحسابات أدوار مختلفة ودوّن الصفحات والوظائف والبارامترات، ولاحظ ترويسات الاستجابة التي تعلن تقنية الخادم وإصداره، وجرّب مسارات شائعة على هدفك المحلي بأدوات الدرس اللاحق. كل ملاحظة تربط بسؤال دفاعي: هل يجب أن يظهر هذا للغريب؟",
            "ناتج الاستطلاع خريطة أصول وفرضيات مرتبة: أصل، تقنية ظاهرة، نقطة دخول، فرضية ثغرة، أثر محتمل، وخطوة تحقق آمنة داخل النطاق. فرضية بلا خطوة تحقق آمنة أمنية لا خطة. رتب بالأثر وسهولة التحقق، وابدأ بالأعلى أثرًا على بيانات وهمية في مختبرك، ووثّق ما نفيته كما توثق ما أثبته.",
          ],
          en: [
            "Inside your lab reconnaissance safely turns active: browse your training app with different role accounts recording pages, functions, and parameters; note response headers announcing server technology and version; try common paths on your local target with the later lesson's tools. Tie every observation to a defensive question: should a stranger see this?",
            "Reconnaissance output is an asset map and ranked hypotheses: asset, visible technology, entry point, flaw hypothesis, potential impact, and a safe in-scope verification step. A hypothesis without a safe verification step is a wish, not a plan. Rank by impact and verification ease, start with the highest impact on synthetic lab data, and document what you refuted as carefully as what you proved.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# استطلاع نشط مقابل هدف ويب مختبرك محلي فقط\ncurl -sI http://192.168.56.20:3000/ | head -n 15\n# سجّل: ترويسة خادم، أعلام كوكي، ترويسات أمان حاضرة/غائبة\n# Every observation -> hypothesis -> safe verification step in notebook",
          explanation: {
            ar: "قراءة ترويسات هدف مختبرك المحلي وتحويلها لفرضيات موثقة.",
            en: "Reading your local lab target's headers and turning them into documented hypotheses.",
          },
          expectedOutput: "curl",
        },
        table: {
          title: {
            ar: "خريطة أصول وفرضيات نموذجية للمختبر",
            en: "Sample lab asset map and hypotheses",
          },
          headers: {
            ar: ["الأصل", "الملاحظة", "الفرضية والتحقق"],
            en: ["Asset", "Observation", "Hypothesis and verification"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق ويب محلي",
                "ترويسة خادم بإصدار قديم",
                "ثغرات إصدار؟ تحقق بسجل تغييرات وتحديث",
              ],
              cellsEn: [
                "Local web app",
                "Server header, old version",
                "Version flaws? Verify via changelog and update",
              ],
            },
            {
              cellsAr: [
                "صفحة دخول",
                "لا حد لمحاولات الدخول ظاهر",
                "تخمين كلمات؟ تحقق بحساب اختبارك فقط",
              ],
              cellsEn: [
                "Login page",
                "No visible attempt limit",
                "Password guessing? Verify with your test account only",
              ],
            },
            {
              cellsAr: [
                "نطاق فرعي dev",
                "شهادة عامة وخادم منسي",
                "بيانات اختبار مكشوفة؟ تحقق بإذن وإغلاق",
              ],
              cellsEn: [
                "dev subdomain",
                "Public certificate, forgotten server",
                "Exposed test data? Verify with permission, then close",
              ],
            },
            {
              cellsAr: [
                "سجل TXT قديم",
                "رمز تحقق خدمة انتهت",
                "تسريب معلومات؟ حذف السجل ومراجعة",
              ],
              cellsEn: [
                "Stale TXT record",
                "Ended-service verification token",
                "Info leakage? Delete record and review",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: النشط خارج النطاق تجاوز ولو كان خفيفًا",
            en: "Security: active outside scope is a violation, however light",
          },
          body: {
            ar: "فحص منافذ أو مسارات نظام لا تملكه ولا إذن لك به ليس استطلاعًا بريئًا؛ النطاق المكتوب حد فاصل لا اقتراح.",
            en: "Scanning ports or paths of a system you neither own nor have permission for is not innocent reconnaissance; written scope is a hard line, not a suggestion.",
          },
        },
      },
      {
        title: {
          ar: "أدوات Kali للاستطلاع وحدودها الدفاعية",
          en: "Kali reconnaissance tools and their defensive limits",
        },
        paragraphs: {
          ar: [
            "في قائمة Information Gathering تجد أدوات مثل dnsrecon وfierce لاستكشاف DNS نطاقك، وwhatweb للتعرف على تقنية موقعك، وtheHarvester الذي يجمع من مصادر عامة — ونستخدمه هنا تعليميًا على نطاق وهمي أو نطاقك فقط، ولا نجمع به بيانات أفراد حقيقيين أبدًا. الأداة لا تمنح إذنًا؛ النطاق المكتوب وحده يمنحه.",
            "القيمة الدفاعية هي الغاية: كل ما تجده عن سطحك العام فرصة تقليص: نطاق فرعي يغلق، ترويسة إصدار تخفى أو تحدّث، سجل قديم يحذف، صفحة إدارية تحمى بمصادقة متعددة وقيود شبكية. اختم جلسة الاستطلاع بقائمة تقليص سطح (Surface Reduction) بمسؤول وموعد، لا بقائمة معلومات مثيرة فقط.",
          ],
          en: [
            "In the Information Gathering menu you find tools like dnsrecon and fierce for exploring your domain's DNS, whatweb for identifying your site's technology, and theHarvester gathering from public sources — used here educationally on a fictional domain or your own only, never to collect real individuals' data. A tool grants no permission; written scope alone does.",
            "Defensive value is the goal: everything you find about your public surface is a shrinking opportunity — a subdomain to close, a version header to hide or update, a stale record to delete, an admin page to protect with MFA and network restrictions. Close every reconnaissance session with a surface-reduction list with owner and date, not merely an exciting information list.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بصمة تقنية لهدف مختبرك فقط\nwhatweb http://192.168.56.20:3000/\n# استكشاف DNS لمجال تملكه\ndnsrecon -d example-lab.test -t std\n# Record findings + surface-reduction actions in the notebook",
          explanation: {
            ar: "تعرف تقنية هدفك المحلي واستكشاف DNS نطاقك ضمن النطاق.",
            en: "Fingerprinting your local target and exploring your domain's DNS in scope.",
          },
          expectedOutput: "whatweb",
        },
        table: {
          title: {
            ar: "قرار: أداة الاستطلاع وحدها الآمن",
            en: "Decision: reconnaissance tool and its safe limit",
          },
          headers: {
            ar: ["الأداة", "الاستخدام التدريبي", "الحد"],
            en: ["Tool", "Training use", "Limit"],
          },
          rows: [
            {
              cellsAr: ["dig / host", "سجلات DNS نطاقك", "نطاقك أو وهمي فقط"],
              cellsEn: [
                "dig / host",
                "Your domain's DNS records",
                "Your or fictional domain only",
              ],
            },
            {
              cellsAr: [
                "whatweb",
                "تقنية هدف مختبرك المحلي",
                "هدف محلي مصرح فقط",
              ],
              cellsEn: [
                "whatweb",
                "Your local lab target's technology",
                "Authorized local target only",
              ],
            },
            {
              cellsAr: [
                "dnsrecon",
                "استكشاف DNS نطاقك",
                "بلا مسح نطاقات الآخرين",
              ],
              cellsEn: [
                "dnsrecon",
                "Your domain's DNS exploration",
                "No scanning others' domains",
              ],
            },
            {
              cellsAr: [
                "theHarvester",
                "مفهوم المصادر العامة تعليميًا",
                "لا بيانات أفراد حقيقيين أبدًا",
              ],
              cellsEn: [
                "theHarvester",
                "Public-source concept, educationally",
                "Never real individuals' data",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محركات بحث الأجهزة ليست إذنًا",
            en: "Warning: device search engines are not permission",
          },
          body: {
            ar: "وجود جهاز ظاهر في محرك بحث أجهزة متصلة لا يمنح حق لمسه؛ الظهور العلني غير الإذن بالاختبار.",
            en: "A device appearing in a connected-device search engine grants no right to touch it; public visibility is not testing permission.",
          },
        },
      },

      {
        title: {
          ar: "قراءة المخرجات حرفيًا: سيناريو سهل لنطاق تملكه وهدف مختبرك",
          en: "Reading literal output: an easy scenario for a domain you own and your lab target",
        },
        paragraphs: {
          ar: [
            "ابدأ صغيرًا: نطاق تدريبي تملكه (example-lab.test هنا اسم وهمي للشرح) وهدف ويب واحد على شبكة مضيف فقط. (1) dig +short يعيد قيم السجلات فقط بلا زخرفة، فتقرأ العنوان وخادم البريد وسجلات TXT كما هي. (2) غياب سجل مثل SPF داخل TXT ملاحظة دفاعية تتحقق منها، لا ثغرة مؤكدة وحدها. (3) curl -sI يجلب الترويسات فقط من هدف مختبرك، فترى رمز الحالة والخادم وأعلام الكوكي وترويسات الأمان الحاضرة والغائبة. كل سطر يتحول في دفترك إلى: ملاحظة، مصدر وتاريخ، فرضية، خطوة تحقق آمنة داخل النطاق، وإجراء تقليص سطح — وبلا أي بيانات أفراد أو حسابات حقيقية.",
            "المخرجات أدناه نموذج مختبر حرفي الشكل؛ أرقامك وإصداراتك ستختلف، والمهارة هي قراءة كل سطر لا حفظ النموذج. إن ظهر اسم أو عنوان لا تعرفه ولا يملكه نطاقك المكتوب، توقف ولا تتبعه: الاستطلاع المصرح ينتهي عند حدود التصريح، واكتشاف أصل جديد يرفع طلب توسيع نطاق مكتوبًا لا يمنحك إذنًا تلقائيًا.",
          ],
          en: [
            "Start small: a training domain you own (example-lab.test is a fictional name here) and one web target on a host-only network. (1) dig +short returns record values only, so you read the address, mail server, and TXT records as they are. (2) A missing record such as SPF inside TXT is a defensive observation to verify, not a confirmed flaw by itself. (3) curl -sI fetches headers only from your lab target, showing status code, server, cookie flags, and present or absent security headers. Every line becomes in your notebook: observation, source and date, hypothesis, a safe in-scope verification step, and a surface-reduction action — with no personal data or real accounts.",
            "The output below is a literal-shaped lab sample; your numbers and versions will differ, and the skill is reading every line, not memorizing the sample. If a name or address appears that you do not recognize and your written scope does not own, stop and do not follow it: authorized reconnaissance ends at the authorization boundary, and discovering a new asset raises a written scope-expansion request, never an automatic permission.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '$ dig +short example-lab.test A\n192.0.2.10\n$ dig +short example-lab.test MX\n10 mail.example-lab.test.\n$ dig +short example-lab.test TXT\n"v=spf1 -all"\n$ curl -sI http://192.168.56.20:3000/ | head -n 8\nHTTP/1.1 200 OK\nX-Powered-By: Express\nContent-Type: text/html; charset=utf-8\nSet-Cookie: session=LABONLY; Path=/; HttpOnly\n# Read: no Content-Security-Policy, no X-Content-Type-Options,\n# cookie lacks Secure/SameSite -> hypotheses, verify in scope',
          explanation: {
            ar: "(1) سجلات DNS كما تظهر فعلًا لنطاق تملكه. (2) ترويسات هدف مختبرك فقط. (3) الغائب من الترويسات فرضية تحقق لا حكم نهائي.",
            en: "(1) DNS records as they actually appear for a domain you own. (2) Headers of your lab target only. (3) Absent headers are a verification hypothesis, not a final verdict.",
          },
          expectedOutput: "HTTP/1.1 200 OK",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: OSINT بلا أفراد",
            en: "Security: OSINT without people",
          },
          body: {
            ar: "لا تجمع أسماء موظفين أو عناوين شخصية أو صورًا أو حسابات اجتماعية باسم الاستطلاع؛ موضوعك أصول تقنية داخل تصريح مكتوب، وبيانات الأفراد خارج المنهج والتدريب معًا.",
            en: "Never collect employee names, personal addresses, photos, or social accounts in the name of reconnaissance; your subject is technical assets under written authorization, and personal data is outside both method and training.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: جمع بيانات أفراد باسم الاستطلاع",
          en: "Mistake: collecting individuals' data in reconnaissance's name",
        },
        body: {
          ar: "الاستطلاع المهني على أصول مصرحة؛ ملفات الأشخاص تجاوز خصوصية محظور.",
          en: "Professional reconnaissance targets authorized assets; files on people are a banned privacy violation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح نطاق فرعي اكتشفته لأنه «يبدو منسيًا»",
          en: "Mistake: scanning a discovered subdomain because it 'looks forgotten'",
        },
        body: {
          ar: "الاكتشاف لا يوسع النطاق؛ سجّل واطلب إدراجه مكتوبًا أو أغلقه دفاعيًا إن كان لك.",
          en: "Discovery does not expand scope; record it and request written inclusion, or close it defensively if it is yours.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معلومة بلا مصدر وتاريخ تبنى عليها خطة",
          en: "Mistake: building a plan on a fact with no source or date",
        },
        body: {
          ar: "كل ملاحظة بمصدرها وتاريخها؛ السطح العام يتغير بسرعة.",
          en: "Every observation carries source and date; the public surface changes fast.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سطح نطاقك العام",
          en: "Exercise: your domain's public surface",
        },
        prompt: {
          ar: "راجع سجلات DNS وشهادات نطاق تملكه واكتب قائمة تقليص سطح.",
          en: "Review DNS records and certificates of a domain you own and write a surface-reduction list.",
        },
        requirements: {
          ar: [
            "سجلات A وMX وTXT وNS موثقة بمصدر وتاريخ",
            "نطاقات فرعية من سجلات الشهادات مراجعة",
            "ثلاثة إجراءات تقليص بمسؤول وموعد",
          ],
          en: [
            "A, MX, TXT, NS records documented with source and date",
            "Subdomains from certificate logs reviewed",
            "Three reduction actions with owner and date",
          ],
        },
        hint: {
          ar: "إن لم تملك نطاقًا، استخدم منظمة وهمية ببيانات مصنوعة بالكامل.",
          en: "If you own no domain, use a fictional organization with wholly made-up data.",
        },
        solution: {
          language: "bash",
          code: "# دفتر مراجعة سطح لمجال تملكه\ncat > recon-surface.md <<'EOF'\n# سطح عام: <your-domain> (تاريخ، مصادر: dig، سجلات CT)\n## سجلات مراجعة: A وMX وTXT وNS\n## مجالات فرعية موجودة: قائمة + قرار إبقاء/إغلاق لكل\n## إجراءات تقليل: 1) أغلق dev قديمًا 2) احذف TXT قديمًا 3) حدّث خادمًا\nEOF\ncat recon-surface.md",
          explanation: {
            ar: "ناتج الاستطلاع قرارات تقليص لا مجرد معلومات.",
            en: "Reconnaissance output is reduction decisions, not mere information.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرضيات من ترويسات المختبر",
          en: "Exercise: hypotheses from lab headers",
        },
        prompt: {
          ar: "اقرأ ترويسات هدفك المحلي وحول ثلاث ملاحظات لفرضيات تحقق آمنة.",
          en: "Read your local target's headers and turn three observations into safe-verification hypotheses.",
        },
        requirements: {
          ar: [
            "ثلاث ملاحظات موثقة بنص الترويسة",
            "فرضية وأثر وخطوة تحقق آمنة لكل ملاحظة",
            "تحقق داخل مختبرك فقط وتسجيل النتيجة",
          ],
          en: [
            "Three observations documented with header text",
            "Hypothesis, impact, and safe verification step each",
            "Verification inside your lab only, result recorded",
          ],
        },
        hint: {
          ar: "غياب ترويسة أمان ملاحظة؛ إثبات الأثر خطوة منفصلة آمنة.",
          en: "A missing security header is an observation; proving impact is a separate safe step.",
        },
        solution: {
          language: "bash",
          code: "curl -sI http://192.168.56.20:3000/ > lab-headers.txt\ncat lab-headers.txt\n# Notebook: observation -> hypothesis -> safe check -> result",
          explanation: {
            ar: "حفظ الترويسات دليلًا يربط الفرضية بملاحظة قابلة للمراجعة.",
            en: "Saving headers as evidence ties the hypothesis to a reviewable observation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستطلاع خريطة قبل لمس: سلبي منشور ونشط داخل النطاق فقط.",
      "DNS والشهادات يكشفان سطحًا منسيًا يستحق الإغلاق والتحديث.",
      "كل ملاحظة بمصدر وتاريخ، وكل فرضية بخطوة تحقق آمنة.",
      "لا بيانات أفراد ولا تتبع أشخاص؛ الأصول المصرحة وحدها الهدف.",
    ],
    takeawaysEn: [
      "Reconnaissance is a map before touching: passive published, active in-scope only.",
      "DNS and certificates reveal forgotten surface worth closing and updating.",
      "Every observation has source and date; every hypothesis a safe verification step.",
      "No individuals' data, no tracking people; authorized assets alone are the target.",
    ],
    glossary: [
      {
        term: "استطلاع سلبي (Passive Reconnaissance)",
        definition: {
          ar: "جمع معلومات منشورة دون لمس الهدف مباشرة.",
          en: "Gathering published information without directly touching the target.",
        },
      },
      {
        term: "استطلاع نشط (Active Reconnaissance)",
        definition: {
          ar: "تفاعل مباشر مع الهدف داخل نطاق مصرح.",
          en: "Direct interaction with the target inside authorized scope.",
        },
      },
      {
        term: "سجلات الشهادات (Certificate Transparency)",
        definition: {
          ar: "أرشيف علني لشهادات TLS يكشف نطاقات فرعية.",
          en: "A public TLS certificate archive revealing subdomains.",
        },
      },
      {
        term: "سطح الهجوم (Attack Surface)",
        definition: {
          ar: "مجموع نقاط الدخول الظاهرة التي يمكن مهاجمتها.",
          en: "The total visible entry points that could be attacked.",
        },
      },
      {
        term: "تقليص السطح (Surface Reduction)",
        definition: {
          ar: "إغلاق أو حماية نقاط دخول لا حاجة لها.",
          en: "Closing or protecting unneeded entry points.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب فرضية استطلاع لمختبر\nfindings = [("stale dev subdomain", 5, 2), ("old server version header", 3, 1),\n            ("missing security headers", 2, 1), ("stale TXT token", 2, 3)]\nfor name, impact, ease in sorted(findings, key=lambda f: -(f[1]*f[2])):\n    print(name, "score", impact*ease)',
    quiz: [
      {
        questionAr:
          "وجدت في سجلات الشهادات نطاق dev فرعيًا لمنظمة لا تعمل معها ولا إذن لك. التصرف؟",
        questionEn:
          "Certificate logs show a dev subdomain of an organization you do not work with and have no permission for. Action?",
        optionsAr: [
          "فحص منافذه لمعرفة إن كان ضعيفًا",
          "تسجيل الملاحظة دون لمسه؛ الاكتشاف لا يمنح إذنًا",
          "تجربة تسجيل دخول افتراضي",
          "نشره تحذيرًا علنيًا باسمهم",
        ],
        optionsEn: [
          "Scan its ports to see if it is weak",
          "Record the observation without touching it; discovery grants no permission",
          "Try default login",
          "Publish it as a public warning naming them",
        ],
        answer: 1,
        explanationAr:
          "الظهور في سجل عام معلومة، لا تفويض اختبار؛ النطاق المكتوب وحده يفوض.",
        explanationEn:
          "Appearing in a public log is information, not testing authorization; written scope alone authorizes.",
      },
      {
        questionAr: "أي نشاط استطلاع سلبي؟",
        questionEn: "Which activity is passive reconnaissance?",
        optionsAr: [
          "فحص منافذ خادم الهدف",
          "تجربة مسارات مخفية على موقع حي",
          "مراجعة سجلات DNS وشهادات منشورة لنطاقك",
          "إرسال طلبات مكثفة لاكتشاف حدود المعدل",
        ],
        optionsEn: [
          "Port-scanning the target server",
          "Trying hidden paths on a live site",
          "Reviewing published DNS and certificate records of your domain",
          "Sending heavy requests to find rate limits",
        ],
        answer: 2,
        explanationAr: "السلبي يقرأ المنشور أصلًا دون حزم اختبار إلى الهدف.",
        explanationEn:
          "Passive reads what is already published, without test packets to the target.",
      },
      {
        questionAr:
          "طلب منك جمع بريد وهواتف موظفي شركة حقيقية «للاستطلاع». الحكم؟",
        questionEn:
          "You are asked to collect real company employees' emails and phones 'for reconnaissance'. Verdict?",
        optionsAr: [
          "مقبول إن كانت منشورة",
          "مقبول لأغراض تعليمية",
          "مقبول إن لم تراسلهم",
          "محظور: بيانات أفراد وتتبع أشخاص خارج الاستطلاع المهني",
        ],
        optionsEn: [
          "Acceptable if published",
          "Acceptable for education",
          "Acceptable if you do not contact them",
          "Banned: individuals' data and tracking people are outside professional reconnaissance",
        ],
        answer: 3,
        explanationAr:
          "هدف الاستطلاع أصول مصرحة، لا ملفات أشخاص حقيقيين بأي غرض تدريبي.",
        explanationEn:
          "Reconnaissance targets authorized assets, never files on real people for any training purpose.",
      },
      {
        questionAr: "ناتج جلسة استطلاع جيدة هو؟",
        questionEn: "The output of a good reconnaissance session is?",
        optionsAr: [
          "خريطة أصول وفرضيات مرتبة وقائمة تقليص سطح بمسؤول وموعد",
          "قائمة معلومات مثيرة فقط",
          "كلمات مرور مكتشفة",
          "لقطات شاشة بلا سياق",
        ],
        optionsEn: [
          "An asset map, ranked hypotheses, and a surface-reduction list with owner and date",
          "Merely an exciting information list",
          "Discovered passwords",
          "Context-free screenshots",
        ],
        answer: 0,
        explanationAr:
          "الاستطلاع يخدم قرارًا دفاعيًا وتحققًا آمنًا، لا جمع الإثارة.",
        explanationEn:
          "Reconnaissance serves defensive decisions and safe verification, not thrill collection.",
      },
    ],
  },
  {
    slug: "nmap-practical-lab",
    titleAr:
      "Nmap عمليًا في المختبر (Nmap in Practice): اكتشاف المضيفين والمنافذ والخدمات وقراءة النتائج",
    titleEn:
      "Nmap in practice in the lab: host discovery, ports, services, and reading results",
    summaryAr:
      "نتدرب على Nmap ضد أهداف مختبرنا الافتراضية فقط: اكتشاف مضيفين بـ-sn، فحص منافذ TCP وUDP، كشف خدمة وإصدار بـ-sV، سكربتات آمنة بـ-sC، بصمة نظام بـ-O، ضبط التوقيت وحفظ المخرجات، وقراءة حالات مفتوح ومغلق ومصفى دفاعيًا — ثم إغلاق ما لا حاجة له وإعادة الفحص إثباتًا.",
    summaryEn:
      "We practice Nmap against our virtual lab targets only: host discovery with -sn, TCP and UDP port scanning, service and version detection with -sV, safe scripts with -sC, OS fingerprinting with -O, timing control and output saving, and reading open, closed, and filtered states defensively — then closing what is unneeded and rescanning as proof.",
    duration: "80 دقيقة",
    source: "https://nmap.org/book/man.html",
    prerequisitesAr: [
      "Kali معزولة وهدف افتراضي على شبكة مضيف فقط مثل 192.168.56.20.",
      "فهم منافذ TCP وUDP وخدمات شائعة من أساسيات الشبكات.",
      "نطاق مكتوب يحصر الفحص بعناوين مختبرك.",
    ],
    prerequisitesEn: [
      "Isolated Kali and a virtual target on a host-only network such as 192.168.56.20.",
      "Understanding TCP/UDP ports and common services from networking foundations.",
      "Written scope confining scanning to your lab addresses.",
    ],
    objectivesAr: [
      "اكتشاف مضيفين أحياء في نطاق المختبر بـ-sn دون فحص منافذ.",
      "فحص منافذ TCP بفحص SYN أو اتصال وقراءة الحالات الثلاث.",
      "كشف الخدمة والإصدار بـ-sV وسكربتات افتراضية آمنة بـ-sC.",
      "فحص UDP وبصمة نظام تشغيل مع فهم حدود الدقة.",
      "حفظ مخرجات قابلة للمقارنة وإغلاق خدمات وإعادة فحص إثباتًا.",
    ],
    objectivesEn: [
      "Discover live hosts in the lab range with -sn without port scanning.",
      "Scan TCP ports with SYN or connect scans and read the three states.",
      "Detect service and version with -sV and safe default scripts with -sC.",
      "Scan UDP and fingerprint the OS while understanding accuracy limits.",
      "Save comparable output, close services, and rescan as proof.",
    ],
    explanationAr: [
      "Nmap أداة اكتشاف شبكة وفحص منافذ: يرسل حزمًا مصممة ويستنتج من الردود ما المضيفون الأحياء، ما المنافذ المفتوحة، ما الخدمة وإصدارها، وأحيانًا نظام التشغيل. قيمته الدفاعية أنه يريك سطحك كما يراه أي فاحص: كل منفذ مفتوح باب يجب أن تعرف صاحبه وسبب وجوده وتحديثه. منفذ مفتوح لا تعرفه في مختبرك درس؛ وفي إنتاجك حادث يستحق تحقيقًا.",
      "حالات المنفذ ثلاث أساسية: مفتوح (Open) خدمة تستمع وترد، مغلق (Closed) مضيف يرد بأن لا خدمة، ومصفى (Filtered) جدار ناري أو مرشح يبتلع الحزمة فلا رد حاسم. الفرق بين مغلق ومصفى معلومة دفاعية: المغلق يكشف وجود المضيف، والمصفى يخفي حتى ذلك. فحص SYN يرسل بداية مصافحة TCP ويقرأ الرد دون إتمام الاتصال، وفحص الاتصال يكمل المصافحة كاملة عبر نظام التشغيل؛ الأول أسرع وأخف، والثاني يعمل بلا صلاحيات خاصة.",
      "كشف الإصدار -sV يخاطب الخدمة المفتوحة ويقارن ردودها ببصمات معروفة فيسمي البرنامج وإصداره غالبًا، والسكربتات الافتراضية -sC تشغل فحوصًا آمنة شائعة مثل عناوين HTTP وشهادات TLS. بصمة نظام التشغيل -O تخمن من سلوك مكدس الشبكة وتحتاج منفذًا مفتوحًا وآخر مغلقًا ودقتها احتمالية لا يقينية. كل خيار يزيد الحزم والزمن والأثر في السجلات؛ الفاحص المهني يبدأ خفيفًا ويعمق بقصد موثق.",
      "الانضباط العملي: افحص عناوين مختبرك فقط المكتوبة في النطاق، ابدأ باكتشاف مضيفين ثم منافذ شائعة ثم تعمق، احفظ المخرجات بصيغ نصية وXML للمقارنة، واربط كل منفذ مفتوح بقرار: إبقاء محدث ومحمي، أو إغلاق وإعادة فحص. فحص بلا قرار إغلاق أو تحصين مجرد فضول؛ الفحص الدفاعي ينتهي بسطح أصغر موثق.",
    ],
    explanationEn: [
      "Nmap is a network discovery and port scanning tool: it sends crafted packets and infers from replies which hosts are alive, which ports are open, what service and version run, and sometimes the operating system. Its defensive value is showing your surface as any scanner sees it: every open port is a door whose owner, purpose, and patch level you must know. An unknown open port in your lab is a lesson; in your production it is an incident worth investigating.",
      "Port states are three basics: open, a service listening and replying; closed, the host replies that no service listens; filtered, a firewall or filter swallows the packet so no decisive reply comes. The closed-versus-filtered difference is defensive information: closed reveals the host exists, filtered hides even that. A SYN scan sends the start of the TCP handshake and reads the reply without completing the connection; a connect scan completes the full handshake through the OS. The first is faster and lighter, the second works without special privileges.",
      "Version detection -sV talks to the open service and matches replies against known fingerprints, usually naming the program and version; default scripts -sC run common safe checks such as HTTP titles and TLS certificates. OS fingerprinting -O guesses from network stack behavior, needs one open and one closed port, and its accuracy is probabilistic, not certain. Every option adds packets, time, and log footprint; the professional starts light and deepens with documented intent.",
      "Practical discipline: scan only your lab addresses written in scope, start with host discovery then common ports then deepen, save output in text and XML for comparison, and tie every open port to a decision — keep updated and protected, or close and rescan. A scan without a close-or-harden decision is mere curiosity; a defensive scan ends with a smaller documented surface.",
    ],
    sections: [
      {
        title: {
          ar: "اكتشاف المضيفين وفحص المنافذ الشائعة",
          en: "Host discovery and common-port scanning",
        },
        paragraphs: {
          ar: [
            "ابدأ باكتشاف المضيفين على نطاق مختبرك: nmap -sn 192.168.56.0/24 يرسل طلبات اكتشاف ويعدد الأحياء دون فحص منافذ، فتتحقق أن أهدافك الافتراضية وحدها ظاهرة وأن لا جهاز غريب تسلل لشبكتك المعزولة. ظهور عنوان لا تعرفه في مختبر معزول إنذار عزل يجب التحقيق فيه قبل أي فحص أعمق.",
            "ثم افحص المنافذ الشائعة لهدف واحد: nmap 192.168.56.20 يفحص ألف منفذ شائع بفحص SYN إن كنت بصلاحيات كافية أو اتصال إن لم تكن. اقرأ كل سطر: منفذ وبروتوكول وحالة وخدمة متوقعة. الخدمة المتوقعة تخمين من رقم المنفذ لا حقيقة؛ منفذ 80 قد يحمل أي برنامج، والإصدار الحقيقي يكشفه -sV في الخطوة التالية.",
          ],
          en: [
            "Start with host discovery on your lab range: nmap -sn 192.168.56.0/24 sends discovery probes and lists live hosts without port scanning, verifying only your virtual targets appear and no foreign device slipped into your isolated network. An unknown address in an isolated lab is an isolation alarm to investigate before any deeper scan.",
            "Then scan common ports of one target: nmap 192.168.56.20 scans a thousand common ports with SYN if you have sufficient privilege, connect if not. Read each line: port, protocol, state, expected service. The expected service is a guess from the port number, not truth; port 80 could carry any program, and the real version is revealed by -sV next.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Nmap مختبر فقط: اكتشاف، ثم منافذ شائعة لهدف مختبر واحد\nnmap -sn 192.168.56.0/24\nnmap 192.168.56.20\n# Read: PORT / STATE / SERVICE for every line; unknown open = investigate",
          explanation: {
            ar: "اكتشاف ثم فحص هدف مختبر واحد، وقراءة كل منفذ مفتوح بسؤال صاحبه وسببه.",
            en: "Discovery then one lab target scan, reading every open port asking its owner and purpose.",
          },
          expectedOutput: "nmap",
        },
        table: {
          title: {
            ar: "قرار: حالة المنفذ ومعناها الدفاعي",
            en: "Decision: port state and its defensive meaning",
          },
          headers: {
            ar: ["الحالة", "المعنى", "القرار"],
            en: ["State", "Meaning", "Decision"],
          },
          rows: [
            {
              cellsAr: [
                "مفتوح Open",
                "خدمة تستمع وترد",
                "صاحب وسبب وتحديث أو إغلاق",
              ],
              cellsEn: [
                "Open",
                "Service listening and replying",
                "Owner, purpose, update — or close",
              ],
            },
            {
              cellsAr: [
                "مغلق Closed",
                "مضيف يرد بلا خدمة",
                "لا إجراء، وجود المضيف معروف",
              ],
              cellsEn: [
                "Closed",
                "Host replies, no service",
                "No action; host existence known",
              ],
            },
            {
              cellsAr: [
                "مصفى Filtered",
                "جدار يبتلع الحزمة",
                "تحقق أن الترشيح مقصود وموثق",
              ],
              cellsEn: [
                "Filtered",
                "Firewall swallows packet",
                "Verify filtering is intended and documented",
              ],
            },
            {
              cellsAr: [
                "مفتوح|مصفى",
                "لا رد حاسم خاصة UDP",
                "تحقق يدوي من الخدمة نفسها",
              ],
              cellsEn: [
                "Open|Filtered",
                "No decisive reply, esp. UDP",
                "Verify manually from the service itself",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: النطاق قبل الأمر",
            en: "Security: scope before the command",
          },
          body: {
            ar: "قبل ضغط Enter اقرأ العنوان حرفيًا وتأكد أنه عنوان مختبرك المكتوب؛ خطأ رقم واحد قد يفحص نظام غيرك.",
            en: "Before pressing Enter read the address literally and confirm it is your written lab address; one digit's error could scan someone else's system.",
          },
        },
      },
      {
        title: {
          ar: "الإصدار والسكربتات ونظام التشغيل وUDP",
          en: "Version, scripts, operating system, and UDP",
        },
        paragraphs: {
          ar: [
            "عمّق على هدف مختبرك: nmap -sV -sC 192.168.56.20 يجمع إصدارات الخدمات وسكربتات افتراضية آمنة، وnmap -O يخمن نظام التشغيل، وnmap -sU يفحص منافذ UDP الشائعة مثل DNS وSNMP حيث الردود أبطأ والحالات أقل حسمًا. الخيار -A يجمع الكل دفعة واحدة؛ مريح لكنه صاخب وبطيء، فاستخدمه بقصد في مختبرك لا عادة عمياء.",
            "اقرأ النتائج بعين المدافع: إصدار قديم معروف الثغرات أولوية تحديث، شهادة منتهية أو ذاتية في خدمة ويب ملاحظة ثقة، عنوان صفحة يكشف لوحة إدارة ملاحظة تعرض. السكربتات الافتراضية آمنة عمومًا لكنها تفاعل حقيقي يسجل في سجلات الهدف؛ في عمل مصرح لاحقًا تنسق توقيتها مع صاحب النظام.",
          ],
          en: [
            "Deepen on your lab target: nmap -sV -sC 192.168.56.20 gathers service versions and safe default scripts, nmap -O guesses the OS, and nmap -sU scans common UDP ports such as DNS and SNMP where replies are slower and states less decisive. The -A option bundles everything; convenient but noisy and slow, so use it deliberately in your lab, not as a blind habit.",
            "Read results with a defender's eye: an old version with known flaws is an update priority, an expired or self-signed certificate on a web service is a trust observation, a page title revealing an admin panel is an exposure observation. Default scripts are generally safe but real interaction logged by the target; in later authorized work you coordinate their timing with the system owner.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# عمّق على هدف مختبر: نسخ + سكربتات آمنة، ثم منافذ UDP أعلى\nnmap -sV -sC 192.168.56.20\nnmap -sU --top-ports 20 192.168.56.20\nnmap -O 192.168.56.20   # OS guess: probabilistic, verify from the VM itself",
          explanation: {
            ar: "تعمق مقصود على هدف المختبر مع فهم حدود دقة كل خيار.",
            en: "Deliberate deepening on the lab target, understanding each option's accuracy limits.",
          },
          expectedOutput: "nmap -sV",
        },
        table: {
          title: {
            ar: "قرار: خيار Nmap ومتى تستخدمه",
            en: "Decision: Nmap option and when to use it",
          },
          headers: {
            ar: ["الخيار", "يعطيك", "الثمن"],
            en: ["Option", "Gives you", "Cost"],
          },
          rows: [
            {
              cellsAr: ["-sn", "مضيفون أحياء فقط", "أخف أثر، لا منافذ"],
              cellsEn: [
                "-sn",
                "Live hosts only",
                "Lightest footprint, no ports",
              ],
            },
            {
              cellsAr: ["-sV", "خدمة وإصدار فعلي", "حزم إضافية لكل منفذ مفتوح"],
              cellsEn: [
                "-sV",
                "Actual service and version",
                "Extra packets per open port",
              ],
            },
            {
              cellsAr: [
                "-sC",
                "فحوص افتراضية آمنة",
                "تفاعل مسجل في سجلات الهدف",
              ],
              cellsEn: [
                "-sC",
                "Safe default checks",
                "Interaction logged by target",
              ],
            },
            {
              cellsAr: [
                "-O / -A",
                "نظام تشغيل / الكل",
                "تخمين احتمالي / صخب وبطء",
              ],
              cellsEn: [
                "-O / -A",
                "OS / everything",
                "Probabilistic guess / noise and slowness",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإصدار الظاهر قد يكذب",
            en: "Note: the displayed version can lie",
          },
          body: {
            ar: "خدمة قد تعلن إصدارًا مضللًا أو تحمل إصلاحات خلفية؛ الإصدار فرضية تحقق من نظام الهدف نفسه لا حكم نهائي.",
            en: "A service may announce a misleading version or carry backported fixes; the version is a hypothesis to verify from the target system itself, not a final verdict.",
          },
        },
      },
      {
        title: {
          ar: "النطاق الكامل والتوقيت والمخرجات وإغلاق السطح",
          en: "Full range, timing, output, and closing the surface",
        },
        paragraphs: {
          ar: [
            "المنافذ الشائعة لا تكفي دائمًا: خدمة مخفية على منفذ عالٍ تفوت الفحص الافتراضي. في مختبرك جرّب nmap -p- لفحص كل منافذ TCP لهدف واحد ولاحظ فرق الزمن، وحدد منافذ بعينها بـ-p 22,80,443 عند إعادة فحص سريعة بعد إصلاح. قوالب التوقيت من -T0 البطيء المتخفي إلى -T5 العدواني؛ في مختبرك -T4 سريع معقول، والتخفي عن كشفك ليس هدفًا دفاعيًا بل إبطاء لا داعٍ له.",
            "احفظ مخرجاتك بـ-oN نصًا مقروءًا و-oX XML قابلًا للمقارنة والأرشفة، وسمّ الملفات بالتاريخ والهدف. بعد الفحص نفذ قراراتك: أوقف خدمة لا حاجة لها على هدفك، حدّث إصدارًا قديمًا، قيّد منفذ إدارة بجدار، ثم أعد الفحص نفسه وقارن. صورتا قبل وبعد هما دليل تقليص السطح الذي يقنع أي مراجع.",
          ],
          en: [
            "Common ports do not always suffice: a service hidden on a high port escapes the default scan. In your lab try nmap -p- to scan all TCP ports of one target and notice the time difference, and specify ports with -p 22,80,443 for a quick post-fix rescan. Timing templates run from slow stealthy -T0 to aggressive -T5; in your lab -T4 is reasonably fast, and hiding from detection is not a defensive goal, just needless slowness.",
            "Save output with -oN readable text and -oX XML for comparison and archiving, naming files with date and target. After scanning execute your decisions: stop an unneeded service on your target, update an old version, firewall-restrict a management port, then repeat the same scan and compare. Before-and-after pictures are the surface-reduction evidence convincing any reviewer.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# نطاق TCP كامل لهدف مختبر، محفوظ لمقارنة قبل/بعد\nnmap -p- -T4 -oN lab-20-before.txt -oX lab-20-before.xml 192.168.56.20\n# ... close/update services on YOUR target VM ...\nnmap -p- -T4 -oN lab-20-after.txt 192.168.56.20\ndiff lab-20-before.txt lab-20-after.txt",
          explanation: {
            ar: "فحص كامل محفوظ ثم مقارنة قبل الإصلاح وبعده دليلًا موثقًا.",
            en: "A saved full scan compared before and after the fix as documented evidence.",
          },
          expectedOutput: "lab-20",
        },
        table: {
          title: {
            ar: "قائمة إغلاق جلسة فحص دفاعية",
            en: "Defensive scan session close-out checklist",
          },
          headers: {
            ar: ["البند", "التحقق", "الدليل"],
            en: ["Item", "Verification", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "كل مفتوح معروف",
                "صاحب وسبب وتحديث لكل منفذ",
                "جدول قرارات",
              ],
              cellsEn: [
                "Every open known",
                "Owner, purpose, update per port",
                "Decision table",
              ],
            },
            {
              cellsAr: [
                "فائض مغلق",
                "خدمات لا حاجة لها أوقفت",
                "فحص بعدي بلا المنفذ",
              ],
              cellsEn: [
                "Surplus closed",
                "Unneeded services stopped",
                "After-scan without the port",
              ],
            },
            {
              cellsAr: [
                "إصدارات محدثة",
                "قديم معروف الثغرات رقّع",
                "-sV بعدي بإصدار جديد",
              ],
              cellsEn: [
                "Versions updated",
                "Old known-flaw versions patched",
                "After -sV with new version",
              ],
            },
            {
              cellsAr: [
                "مخرجات محفوظة",
                "نص وXML بتاريخ وهدف",
                "ملفات قبل وبعد",
              ],
              cellsEn: [
                "Output saved",
                "Text and XML with date and target",
                "Before and after files",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص كما يفحص الغريب دوريًا",
            en: "Tip: scan as a stranger would, periodically",
          },
          body: {
            ar: "جدول فحصًا دوريًا لسطحك المسموح وقارن بالسابق؛ منفذ جديد ظهر بلا قرار هو أول ما تحقق فيه.",
            en: "Schedule a periodic scan of your permitted surface and compare with the previous; a new port appearing without a decision is the first thing to investigate.",
          },
        },
      },

      {
        title: {
          ar: "قراءة مخرجات Nmap حرفيًا: جهاز مختبر واحد أولًا",
          en: "Reading literal Nmap output: one lab host first",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل قبل أي نطاق واسع: هدف واحد تملكه على 192.168.56.20. اقرأ المخرجات سطرًا سطرًا: (1) سطر البدء يثبت الأداة والوقت والهدف، انسخه لدفترك كما هو. (2) Host is up مع زمن استجابة يعني أن الهدف رد، لا أنه آمن. (3) Not shown: 997 closed ports يعني أن بقية المنافذ المفحوصة مغلقة، وهو رقم يجب أن يتسق مع قائمة منافذك. (4) كل سطر PORT/STATE/SERVICE قرار: open يعني خدمة تستمع وتحتاج مالكًا ومبررًا، واسم الخدمة تخمين من رقم المنفذ حتى يثبته فحص الإصدار -sV. (5) سطر الختام يثبت عدد المضيفين والزمن، وبه تقارن فحص ما بعد الإغلاق.",
            "حوّل كل منفذ مفتوح إلى سؤال دفاعي واحد: هل أحتاج هذه الخدمة على هذا الهدف؟ إن لا، أغلقها أو قيّدها بجدار ناري ثم أعد الفحص بالأمر نفسه واحفظ diff. منفذ مفتوح لا تعرفه في مختبرك توقف عنده وحقق: قد يكون خدمة نسيتها، وهو بالضبط ما يكشفه الجرد الدوري.",
          ],
          en: [
            "An easy scenario before any wide range: one target you own at 192.168.56.20. Read the output line by line: (1) the start line proves tool, time, and target; copy it into your notebook as-is. (2) Host is up with a latency means the target answered, not that it is safe. (3) Not shown: 997 closed ports means the rest of the scanned ports are closed, a number that must reconcile with your port list. (4) Every PORT/STATE/SERVICE line is a decision: open means a listening service needing an owner and a justification, and the service name is a guess from the port number until -sV version detection proves it. (5) The closing line proves host count and elapsed time, and against it you compare the after-closure scan.",
            "Turn every open port into one defensive question: do I need this service on this target? If not, close it or restrict it with a firewall, then rescan with the same command and save the diff. An open port you do not recognize in your own lab is a stop-and-investigate point: it may be a service you forgot, which is exactly what periodic inventory reveals.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "$ nmap 192.168.56.20\nStarting Nmap 7.95 ( https://nmap.org ) at 2026-12-28 10:00 EET\nNmap scan report for 192.168.56.20\nHost is up (0.00042s latency).\nNot shown: 997 closed tcp ports (reset)\nPORT     STATE SERVICE\n22/tcp   open  ssh\n3000/tcp open  ppp\n8080/tcp open  http-proxy\nMAC Address: 08:00:27:AA:BB:CC (Oracle VirtualBox virtual NIC)\nNmap done: 1 IP address (1 host up) scanned in 0.42 seconds\n# 3000/8080 names are port-number guesses: prove with -sV,\n# then justify or close each open service and rescan",
          explanation: {
            ar: "مخرجات حرفية الشكل لهدف مختبر واحد: اقرأ البدء والحالة والمنافذ والختام، ولا تثق باسم خدمة قبل -sV.",
            en: "Literal-shaped output for one lab target: read start, state, ports, and closing line, and trust no service name before -sV.",
          },
          expectedOutput: "Nmap done: 1 IP address (1 host up)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: فحص عنوان خارج المختبر «للتجربة السريعة»",
          en: "Mistake: scanning an address outside the lab 'for a quick try'",
        },
        body: {
          ar: "فحص أنظمة الغير بلا إذن تجاوز ولو كان Nmap وحده؛ عناوين مختبرك المكتوبة فقط.",
          en: "Scanning others' systems without permission is a violation even with Nmap alone; your written lab addresses only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار اسم الخدمة المتوقع حقيقة",
          en: "Mistake: treating the expected service name as truth",
        },
        body: {
          ar: "الاسم تخمين من رقم المنفذ؛ -sV والتحقق من الهدف يثبتان الخدمة الفعلية.",
          en: "The name is a guess from the port number; -sV and target verification prove the actual service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: -A على كل شيء دائمًا بلا قصد",
          en: "Mistake: -A on everything always, without intent",
        },
        body: {
          ar: "صخب وبطء وأثر سجلات بلا حاجة؛ ابدأ خفيفًا وعمّق بقرار موثق.",
          en: "Noise, slowness, and log footprint without need; start light and deepen by documented decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد هدف مختبر كامل",
          en: "Exercise: full lab target inventory",
        },
        prompt: {
          ar: "افحص هدفك الافتراضي بمراحل واحفظ مخرجات وجدول قرارات لكل منفذ مفتوح.",
          en: "Scan your virtual target in stages, save output, and table a decision for every open port.",
        },
        requirements: {
          ar: [
            "اكتشاف مضيفين ثم منافذ شائعة ثم -sV -sC",
            "مخرجات نصية وXML محفوظة بتاريخ",
            "قرار إبقاء محدث أو إغلاق لكل مفتوح",
          ],
          en: [
            "Host discovery, common ports, then -sV -sC",
            "Text and XML output saved with date",
            "Keep-updated or close decision per open port",
          ],
        },
        hint: {
          ar: "ابدأ -sn وتأكد أن العناوين الظاهرة أهدافك فقط.",
          en: "Start with -sn and confirm visible addresses are your targets only.",
        },
        solution: {
          language: "bash",
          code: "nmap -sn 192.168.56.0/24\nnmap -sV -sC -oN lab-inventory.txt -oX lab-inventory.xml 192.168.56.20\ncat lab-inventory.txt",
          explanation: {
            ar: "جرد مرحلي محفوظ أساس قرارات الإغلاق والتحصين.",
            en: "A staged saved inventory grounding close and harden decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إغلاق وإعادة فحص",
          en: "Exercise: close and rescan",
        },
        prompt: {
          ar: "أوقف خدمة فائضة على هدفك وأعد الفحص نفسه إثباتًا لاختفاء منفذها.",
          en: "Stop a surplus service on your target and repeat the same scan proving its port is gone.",
        },
        requirements: {
          ar: [
            "صورة قبل محفوظة للمنفذ المفتوح",
            "إيقاف موثق للخدمة على هدفك",
            "فحص بعدي ومقارنة diff مفسرة",
          ],
          en: [
            "Saved before picture of the open port",
            "Documented service stop on your target",
            "After scan with explained diff comparison",
          ],
        },
        hint: {
          ar: "اختر خدمة تعرف أنها تجريبية على هدفك الافتراضي وحده.",
          en: "Choose a service you know is experimental on your virtual target alone.",
        },
        solution: {
          language: "bash",
          code: "nmap -p 21,23,80,443 -oN before.txt 192.168.56.20\n# أوقف خدمة فائضة على VM هدفك، ثم:\nnmap -p 21,23,80,443 -oN after.txt 192.168.56.20\ndiff before.txt after.txt",
          explanation: {
            ar: "المقارنة الموثقة تثبت تقليص السطح لا تدعيه.",
            en: "Documented comparison proves surface reduction rather than claiming it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Nmap يريك سطحك كما يراه الفاحص: كل مفتوح بصاحب وسبب أو إغلاق.",
      "مفتوح ومغلق ومصفى حالات بقرارات دفاعية مختلفة.",
      "-sV للإصدار الفعلي و-sC لفحوص آمنة، و-O تخمين احتمالي.",
      "فحص محفوظ قبل وبعد هو دليل تقليص السطح.",
    ],
    takeawaysEn: [
      "Nmap shows your surface as a scanner sees it: every open port has an owner and purpose, or closes.",
      "Open, closed, and filtered are states with different defensive decisions.",
      "-sV for actual version, -sC for safe checks, -O a probabilistic guess.",
      "Saved before-and-after scans are surface-reduction evidence.",
    ],
    glossary: [
      {
        term: "فحص منافذ (Port Scan)",
        definition: {
          ar: "إرسال حزم لمعرفة المنافذ المستمعة على مضيف.",
          en: "Sending packets to learn which ports listen on a host.",
        },
      },
      {
        term: "فحص SYN (SYN Scan)",
        definition: {
          ar: "بدء مصافحة TCP وقراءة الرد دون إتمام الاتصال.",
          en: "Starting the TCP handshake and reading the reply without completing it.",
        },
      },
      {
        term: "منفذ مصفى (Filtered Port)",
        definition: {
          ar: "منفذ يبتلع جدار ناري حزمه فلا رد حاسم.",
          en: "A port whose packets a firewall swallows, so no decisive reply.",
        },
      },
      {
        term: "كشف الإصدار (Version Detection)",
        definition: {
          ar: "مخاطبة الخدمة لتسمية برنامجها وإصدارها.",
          en: "Talking to a service to name its program and version.",
        },
      },
      {
        term: "بصمة نظام التشغيل (OS Fingerprinting)",
        definition: {
          ar: "تخمين نظام التشغيل من سلوك مكدس الشبكة.",
          en: "Guessing the OS from network stack behavior.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة قرار منفذ مفتوح من مسح مختبر\nports = [(22,"ssh","keep updated, key-only"), (80,"http","keep, redirect to https"),\n         (23,"telnet","CLOSE: cleartext"), (21,"ftp","CLOSE: cleartext")]\nfor port, svc, decision in ports:\n    print(port, svc, "->", decision)',
    quiz: [
      {
        questionAr: "ظهر في اكتشاف مختبرك المعزول عنوان لا تعرفه. أول تصرف؟",
        questionEn:
          "Host discovery in your isolated lab shows an address you do not recognize. First action?",
        optionsAr: [
          "فحصه عميقًا بـ-A فورًا",
          "تجاهله إن لم يفتح منافذ",
          "إيقاف الجلسة والتحقيق في عزلك؛ غريب في معزول إنذار",
          "إضافته للنطاق تلقائيًا",
        ],
        optionsEn: [
          "Deep-scan it with -A immediately",
          "Ignore it if no ports open",
          "Stop the session and investigate your isolation; a stranger in isolation is an alarm",
          "Automatically add it to scope",
        ],
        answer: 2,
        explanationAr:
          "العزل أساس مشروعية المختبر؛ خرقه يوقف العمل حتى يفهم ويصلح.",
        explanationEn:
          "Isolation grounds the lab's legitimacy; its breach stops work until understood and fixed.",
      },
      {
        questionAr: "منفذ حالته Filtered تعني غالبًا؟",
        questionEn: "A port in Filtered state usually means?",
        optionsAr: [
          "خدمة ضعيفة تعمل",
          "منفذ مغلق نهائيًا",
          "خدمة محدثة وآمنة",
          "جدار ناري يبتلع الحزم فلا رد حاسم",
        ],
        optionsEn: [
          "A weak service is running",
          "The port is permanently closed",
          "The service is updated and safe",
          "A firewall swallows packets, so no decisive reply",
        ],
        answer: 3,
        explanationAr: "المصفى غياب رد حاسم بفعل ترشيح، لا حكم على خدمة خلفه.",
        explanationEn:
          "Filtered is absence of a decisive reply due to filtering, not a verdict on any service behind it.",
      },
      {
        questionAr: "Nmap سمى منفذ 8080 خدمة http-proxy. ما درجة يقينك؟",
        questionEn: "Nmap named port 8080 http-proxy. How certain are you?",
        optionsAr: [
          "تخمين من رقم المنفذ حتى يثبت -sV والتحقق الفعلي",
          "يقين كامل",
          "خطأ مؤكد",
          "يقين إن كان المنفذ مفتوحًا",
        ],
        optionsEn: [
          "A guess from the port number until -sV and actual verification prove it",
          "Complete certainty",
          "Certainly wrong",
          "Certain if the port is open",
        ],
        answer: 0,
        explanationAr:
          "أسماء الخدمات الافتراضية من جدول المنافذ؛ الخدمة الفعلية قد تكون أي برنامج.",
        explanationEn:
          "Default service names come from the port table; the actual service could be any program.",
      },
      {
        questionAr: "أغلقت خدمة فائضة على هدفك. ما دليل الإغلاق المهني؟",
        questionEn:
          "You closed a surplus service on your target. What is professional closure evidence?",
        optionsAr: [
          "إعلانك أنك أغلقتها",
          "إعادة الفحص نفسه وحفظ مقارنة قبل وبعد تظهر اختفاء المنفذ",
          "إعادة تشغيل Kali",
          "حذف مخرجات الفحص الأول",
        ],
        optionsEn: [
          "Your announcement that you closed it",
          "Repeating the same scan and saving a before/after comparison showing the port gone",
          "Rebooting Kali",
          "Deleting the first scan output",
        ],
        answer: 1,
        explanationAr: "الدليل القابل للمراجعة مقارنة محفوظة، لا ادعاء.",
        explanationEn:
          "Reviewable evidence is a saved comparison, not a claim.",
      },
    ],
  },
  {
    slug: "wireshark-practical-lab",
    titleAr:
      "Wireshark عمليًا في المختبر (Wireshark in Practice): التقاط الحزم وفلاتر العرض وتتبع المحادثات",
    titleEn:
      "Wireshark in practice in the lab: packet capture, display filters, and following conversations",
    summaryAr:
      "نتدرب على Wireshark داخل شبكة مختبرنا المعزولة فقط: اختيار واجهة الالتقاط، فلاتر التقاط وعرض، قراءة DNS وHTTP وTCP، تتبع محادثة كاملة، اكتشاف نص صريح وفحص منافذ في ملف التقاطنا، وحفظ PCAP بأمان — مع قاعدة صلبة: لا التقاط على شبكات أو أجهزة لا تملكها ولا إذن لك بها.",
    summaryEn:
      "We practice Wireshark inside our isolated lab network only: choosing the capture interface, capture and display filters, reading DNS, HTTP, and TCP, following a full conversation, spotting cleartext and port scans in our own capture file, and storing PCAP safely — with a hard rule: no capturing on networks or devices you neither own nor have permission for.",
    duration: "80 دقيقة",
    source: "https://www.wireshark.org/docs/wsug_html/",
    prerequisitesAr: [
      "Kali معزولة وهدف مختبر يولد حركة على شبكة مضيف فقط.",
      "فهم TCP وDNS وHTTP من أساسيات الشبكات.",
      "قاعدة مكتوبة: الالتقاط على مختبرك فقط.",
    ],
    prerequisitesEn: [
      "Isolated Kali and a lab target generating traffic on a host-only network.",
      "Understanding TCP, DNS, and HTTP from networking foundations.",
      "A written rule: capture on your lab only.",
    ],
    objectivesAr: [
      "اختيار واجهة الالتقاط الصحيحة وفهم الوضع المختلط وحدوده.",
      "التمييز بين فلتر الالتقاط (Capture Filter) وفلتر العرض (Display Filter).",
      "قراءة محادثات DNS وHTTP وTCP وتتبع مجرى كامل.",
      "اكتشاف نص صريح وفحص منافذ وعلامات شذوذ في التقاط مختبرك.",
      "حفظ PCAP وتسميته وحمايته كدليل حساس.",
    ],
    objectivesEn: [
      "Choose the right capture interface and understand promiscuous mode and its limits.",
      "Distinguish capture filters from display filters.",
      "Read DNS, HTTP, and TCP conversations and follow a full stream.",
      "Spot cleartext, port scans, and anomaly signs in your lab capture.",
      "Save, name, and protect PCAP as sensitive evidence.",
    ],
    explanationAr: [
      "Wireshark محلل حزم (Packet Analyzer) يلتقط حركة الشبكة ويعرضها طبقة طبقة: إطار Ethernet، حزمة IP، مقطع TCP أو UDP، ثم بروتوكول التطبيق مثل DNS وHTTP وTLS. هو عينك على الحقيقة السلكية: ما قاله التطبيق فعلًا، لا ما ظننت أنه قال. في المختبر يعلّمك بروتوكولات بعمق، وفي الدفاع يكشف نصًا صريحًا وتسريبات وإعدادات خاطئة، وفي الاستجابة للحوادث يبني خطًا زمنيًا من الحزم نفسها.",
      "الالتقاط مشروع فقط على شبكة تملكها أو إذن صريح لك بها: شبكة مختبرك الافتراضية هنا. التقاط حركة مقهى أو عمل أو جيران تنصت محظور قانونًا وأخلاقًا مهما كانت الأداة تعليمية. حتى داخل مختبرك، ملف الالتقاط قد يحمل كلمات مرور اختبار ورموز جلسات؛ عامل PCAP كدليل حساس: اسم وتاريخ وهدف، تخزين محمي، حذف عند انتهاء الحاجة.",
      "فلتران مختلفان يخلط بينهما المبتدئ: فلتر الالتقاط (Capture Filter) بصيغة BPF يقرر قبل الحفظ ما يلتقط أصلًا، فما استبعده ضاع نهائيًا؛ وفلتر العرض (Display Filter) بصيغة Wireshark الغنية يخفي ويظهر من الملتقط دون حذف. القاعدة العملية: التقط واسعًا في مختبر صغير، وصفِّ بالعرض بدقة؛ ولا تستخدم فلتر التقاط ضيقًا إلا حين يغرقك حجم حركة تعرفه مسبقًا.",
      "قراءة الالتقاط مهارة محادثات لا حزم مفردة: تتبع مجرى TCP يعيد تجميع طلب HTTP واستجابته كاملين، وفلتر dns يعرض استعلامات الأسماء وردودها، وإحصاءات المحادثات ترتب أكثر المتحدثين حجمًا. علامات تستحق الوقوف: كلمة مرور في HTTP صريح، استعلامات DNS لأسماء غريبة متكررة، موجة SYN لمنافذ كثيرة من مصدر واحد تشبه فحصًا، وإعادة إرسال TCP كثيفة تشبه فقدًا أو ازدحامًا. كل علامة فرضية تتحقق بسياق مختبرك وسجلاته.",
    ],
    explanationEn: [
      "Wireshark is a packet analyzer capturing network traffic and displaying it layer by layer: Ethernet frame, IP packet, TCP or UDP segment, then the application protocol such as DNS, HTTP, and TLS. It is your eye on wire truth: what the application actually said, not what you assumed. In the lab it teaches protocols deeply, in defense it reveals cleartext, leaks, and misconfigurations, and in incident response it builds a timeline from the packets themselves.",
      "Capture is legitimate only on a network you own or have explicit permission for: your virtual lab network here. Capturing café, workplace, or neighbors' traffic is banned eavesdropping legally and ethically, however educational the tool. Even inside your lab, a capture file may carry test passwords and session tokens; treat PCAP as sensitive evidence: name, date, target, protected storage, deletion when the need ends.",
      "Two filters beginners confuse: the capture filter in BPF syntax decides before saving what is captured at all, so what it excludes is lost forever; the display filter in Wireshark's rich syntax hides and shows from what was captured without deleting. Practical rule: capture wide in a small lab, filter display precisely; use a narrow capture filter only when known traffic volume would drown you.",
      "Reading a capture is a conversation skill, not single packets: following a TCP stream reassembles the full HTTP request and response, the dns filter shows name queries and replies, and conversation statistics rank the heaviest talkers. Signs worth pausing on: a password in cleartext HTTP, repeated DNS queries for strange names, a wave of SYNs to many ports from one source resembling a scan, and heavy TCP retransmissions resembling loss or congestion. Every sign is a hypothesis verified against your lab context and logs.",
    ],
    sections: [
      {
        title: {
          ar: "الالتقاط الصحيح: واجهة وفلتر وحجم معقول",
          en: "Capturing right: interface, filter, reasonable size",
        },
        paragraphs: {
          ar: [
            "اختر واجهة شبكة المختبر المضيف فقط لا واجهة Wi-Fi الحقيقية، وتأكد من عنوانها قبل البدء. الوضع المختلط (Promiscuous Mode) يطلب من البطاقة تمرير حزم ليست لك؛ في شبكة افتراضية معزولة أثره محدود، وعلى شبكات حقيقية لا تستخدمه بلا إذن صريح. ابدأ التقاطًا قصيرًا، ولّد حركة معروفة من هدفك (طلب صفحة مختبر، استعلام DNS)، أوقف، وابحث عن حركتك أنت أولًا لتتأكد أنك تلتقط المكان الصحيح.",
            "فلتر التقاط BPF مثل host 192.168.56.20 أو port 53 يقلل الحجم لكنه يحذف ما عداه نهائيًا؛ في مختبر صغير التقط كل شيء وصفِّ لاحقًا. حدد حجمًا أو زمنًا للالتقاطات الطويلة بملفات دوارة حتى لا يمتلئ القرص. سمّ الملف فور الحفظ: تاريخ وهدف وسيناريو، مثل 2026-12-28_lab-http-login.pcapng، واحفظه في مجلد أدلة مختبرك المحمي.",
          ],
          en: [
            "Choose the host-only lab network interface, not the real Wi-Fi interface, and confirm its address before starting. Promiscuous mode asks the card to pass packets not addressed to you; in an isolated virtual network its effect is limited, and on real networks never use it without explicit permission. Start a short capture, generate known traffic from your target (a lab page request, a DNS query), stop, and find your own traffic first to confirm you are capturing the right place.",
            "A BPF capture filter like host 192.168.56.20 or port 53 reduces size but permanently discards the rest; in a small lab capture everything and filter later. Bound long captures by size or time with rotating files so the disk does not fill. Name the file immediately on saving: date, target, scenario, such as 2026-12-28_lab-http-login.pcapng, stored in your protected lab evidence folder.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بديل التقاط بلا رأس على واجهة مختبر فقط (tshark)\ntshark -D\ntshark -i eth1 -a duration:30 -w lab-capture.pcapng\n# eth1 يجب واجهة مختبر مضيف فقط الخاصة بك: تحقق عنوانها أولًا\nip -brief address",
          explanation: {
            ar: "التقاط موقوت على واجهة المختبر فقط بعد التحقق من عنوانها.",
            en: "Timed capture on the lab interface only after verifying its address.",
          },
          expectedOutput: "tshark",
        },
        table: {
          title: {
            ar: "قرار: فلتر التقاط أم فلتر عرض؟",
            en: "Decision: capture filter or display filter?",
          },
          headers: {
            ar: ["الفلتر", "يقرر", "متى"],
            en: ["Filter", "Decides", "When"],
          },
          rows: [
            {
              cellsAr: [
                "التقاط BPF",
                "ما يحفظ أصلًا، الباقي يضيع",
                "حجم ضخم معروف مسبقًا",
              ],
              cellsEn: [
                "Capture BPF",
                "What is saved at all; rest is lost",
                "Known huge volume",
              ],
            },
            {
              cellsAr: [
                "عرض Display",
                "ما يظهر من المحفوظ دون حذف",
                "التحليل اليومي الدقيق",
              ],
              cellsEn: [
                "Display",
                "What shows from saved, no deletion",
                "Precise daily analysis",
              ],
            },
            {
              cellsAr: [
                "بلا فلتر التقاط",
                "كل حركة مختبر صغير",
                "تعلم واستكشاف أول",
              ],
              cellsEn: [
                "No capture filter",
                "All small-lab traffic",
                "Learning and first exploration",
              ],
            },
            {
              cellsAr: [
                "ملفات دوارة",
                "حد حجم أو زمن للالتقاط",
                "مراقبة طويلة بلا إغراق قرص",
              ],
              cellsEn: [
                "Rotating files",
                "Size or time bound on capture",
                "Long monitoring without disk flood",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: واجهة خاطئة = تنصت غير مقصود",
            en: "Security: wrong interface equals unintended eavesdropping",
          },
          body: {
            ar: "تحقق من اسم الواجهة وعنوانها قبل كل التقاط؛ التقاط شبكة حقيقية بالخطأ تجاوز ولو بلا قصد سيئ.",
            en: "Verify interface name and address before every capture; capturing a real network by mistake is a violation even without bad intent.",
          },
        },
      },
      {
        title: {
          ar: "فلاتر العرض وتتبع المحادثات",
          en: "Display filters and following conversations",
        },
        paragraphs: {
          ar: [
            'فلاتر عرض أساسية تحفظها: dns لاستعلامات الأسماء، http لطلبات واستجابات الويب الصريحة، tcp.port == 443 لحركة منفذ، ip.addr == 192.168.56.20 لهدفك، tcp.flags.syn == 1 لبدايات اتصال، وhttp.request.method == "POST" لطلبات إرسال بيانات. اجمعها بـand وor وnot وأقواس، وابنِ الفلتر تدريجيًا مراقبًا عدد الحزم المتبقية بعد كل شرط.',
            "تتبع المجرى (Follow TCP Stream) يجمع محادثة كاملة بترتيبها: طلب HTTP بترويساته وجسمه واستجابة الخادم، فترى ما أرسل فعلًا بما فيه حقل كلمة مرور صريح في تطبيق مختبرك الضعيف عمدًا. قارنه بطلب HTTPS حيث ترى مصافحة TLS وأحجامًا وتوقيتًا دون محتوى؛ هذا الفرق المرئي أبلغ درس في قيمة التشفير. إحصاءات المحادثات ونقاط النهاية ترتب المتحدثين وتكشف مصدرًا غير متوقع بسرعة.",
          ],
          en: [
            'Core display filters to memorize: dns for name queries, http for cleartext web requests and responses, tcp.port == 443 for a port\'s traffic, ip.addr == 192.168.56.20 for your target, tcp.flags.syn == 1 for connection starts, and http.request.method == "POST" for data submissions. Combine with and, or, not, and parentheses, building gradually while watching the remaining packet count after each condition.',
            "Follow TCP Stream assembles a whole conversation in order: the HTTP request with headers and body and the server response, so you see what was actually sent, including a cleartext password field in your deliberately weak lab app. Compare with an HTTPS request where you see the TLS handshake, sizes, and timing without content; that visible difference is the most eloquent lesson in encryption's value. Conversation and endpoint statistics rank talkers and quickly reveal an unexpected source.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# مكافئات مرشح عرض بـtshark على التقاط مختبرك محفوظ\ntshark -r lab-capture.pcapng -Y "dns" | head\ntshark -r lab-capture.pcapng -Y "http.request.method == POST"\ntshark -r lab-capture.pcapng -Y "tcp.flags.syn == 1 and tcp.flags.ack == 0" | head',
          explanation: {
            ar: "فلاتر عرض على ملف التقاط مختبرك المحفوظ لتحليل قابل للتكرار.",
            en: "Display filters on your saved lab capture for repeatable analysis.",
          },
          expectedOutput: "tshark -r",
        },
        table: {
          title: {
            ar: "قرار: فلتر عرض لسؤال تحليلي",
            en: "Decision: display filter for an analytical question",
          },
          headers: {
            ar: ["السؤال", "الفلتر", "تقرأ"],
            en: ["Question", "Filter", "You read"],
          },
          rows: [
            {
              cellsAr: [
                "ما الأسماء المستعلم عنها؟",
                "dns",
                "استعلامات وردود وعناوين",
              ],
              cellsEn: [
                "Which names were queried?",
                "dns",
                "Queries, replies, addresses",
              ],
            },
            {
              cellsAr: [
                "أين بيانات صريحة؟",
                "http.request.method == POST",
                "حقول مرسلة بلا تشفير",
              ],
              cellsEn: [
                "Where is cleartext data?",
                "http.request.method == POST",
                "Fields sent unencrypted",
              ],
            },
            {
              cellsAr: [
                "من بدأ اتصالات كثيرة؟",
                "tcp.flags.syn == 1",
                "مصادر ومنافذ مقصودة",
              ],
              cellsEn: [
                "Who started many connections?",
                "tcp.flags.syn == 1",
                "Sources and targeted ports",
              ],
            },
            {
              cellsAr: [
                "حركة هدفي فقط؟",
                "ip.addr == 192.168.56.20",
                "محادثات الهدف كاملة",
              ],
              cellsEn: [
                "Only my target's traffic?",
                "ip.addr == 192.168.56.20",
                "The target's full conversations",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علّم حزمك وعلّق عليها",
            en: "Tip: mark and comment your packets",
          },
          body: {
            ar: "علّق على الحزم المفتاحية داخل ملف الالتقاط بملاحظة تحليلية؛ من يراجع بعدك يفهم استنتاجك دون إعادة الصيد كله.",
            en: "Comment key packets inside the capture file with an analytical note; whoever reviews after you understands your conclusion without re-hunting everything.",
          },
        },
      },
      {
        title: {
          ar: "اكتشاف الشذوذ دفاعيًا: نص صريح وفحص وتسريب",
          en: "Spotting anomalies defensively: cleartext, scans, leakage",
        },
        paragraphs: {
          ar: [
            "في التقاط مختبرك ابحث عن ثلاثة أنماط: نص صريح (Cleartext) كبروتوكولات HTTP وFTP وTelnet تحمل بيانات وكلمات مرور مقروءة وعلاجها HTTPS وSSH وSFTP؛ فحص منافذ كموجة SYN من مصدر واحد لمنافذ متسلسلة كثيرة بلا اتصالات مكتملة؛ وتسريب DNS كاستعلامات طويلة غريبة متكررة قد تحمل بيانات مشفرة في اسم النطاق. كل نمط في مختبرك تولده أنت عمدًا لتتعلم شكله قبل أن تراه في دفاع حقيقي.",
            "حوّل الملاحظة لقرار: خدمة صريحة تستبدل بمشفرة أو تغلق، مصدر فحص داخلي يحقق في صاحبه وسببه، استعلامات غريبة تربط بعملية وجهاز وسجل. أعد الالتقاط بعد الإصلاح وقارن: غياب النمط في التقاط جديد دليل إغلاق كفحص Nmap البعدي تمامًا. احذف ملفات الالتقاط القديمة المحملة بأسرار اختبار وفق سياسة احتفاظ مكتوبة.",
          ],
          en: [
            "In your lab capture hunt three patterns: cleartext protocols like HTTP, FTP, and Telnet carrying readable data and passwords, cured by HTTPS, SSH, and SFTP; port scanning as a SYN wave from one source to many sequential ports without completed connections; and DNS leakage as long strange repeated queries possibly carrying encoded data in the domain name. Each pattern in your lab you generate deliberately to learn its shape before seeing it in real defense.",
            "Turn observation into decision: a cleartext service is replaced with an encrypted one or closed, an internal scanning source is investigated for owner and reason, strange queries are tied to a process, device, and log. Recapture after the fix and compare: the pattern's absence in a fresh capture is closure evidence exactly like an after Nmap scan. Delete old captures loaded with test secrets under a written retention policy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# اصطد نصًا واضحًا وأنماط مسح في التقاط مختبرك\ntshark -r lab-capture.pcapng -Y "http or ftp or telnet" | head\ntshark -r lab-capture.pcapng -Y "tcp.flags.syn == 1 and tcp.flags.ack == 0" \\\n  -T fields -e ip.src -e tcp.dstport | sort | uniq -c | sort -nr | head',
          explanation: {
            ar: "صيد أنماط نص صريح وفحص داخل ملف مختبرك فقط.",
            en: "Hunting cleartext and scan patterns inside your lab file only.",
          },
          expectedOutput: "tshark -r",
        },
        table: {
          title: {
            ar: "قرار: نمط شذوذ وعلاج دفاعي",
            en: "Decision: anomaly pattern and defensive cure",
          },
          headers: {
            ar: ["النمط", "الشكل في الالتقاط", "العلاج"],
            en: ["Pattern", "Capture shape", "Cure"],
          },
          rows: [
            {
              cellsAr: [
                "نص صريح",
                "كلمة مرور مقروءة في HTTP",
                "HTTPS وHSTS وإغلاق الصريح",
              ],
              cellsEn: [
                "Cleartext",
                "Readable password in HTTP",
                "HTTPS, HSTS, close cleartext",
              ],
            },
            {
              cellsAr: [
                "فحص منافذ",
                "SYN كثيفة لمنافذ متسلسلة",
                "تحقيق مصدر وجدران وتنبيه",
              ],
              cellsEn: [
                "Port scan",
                "Dense SYNs to sequential ports",
                "Investigate source, firewalls, alerting",
              ],
            },
            {
              cellsAr: [
                "تسريب DNS",
                "أسماء طويلة غريبة متكررة",
                "مراقبة DNS وربط بعملية وجهاز",
              ],
              cellsEn: [
                "DNS leakage",
                "Long strange repeated names",
                "DNS monitoring tied to process and device",
              ],
            },
            {
              cellsAr: [
                "إعادة إرسال كثيفة",
                "TCP retransmission متكرر",
                "فحص فقد وازدحام وإعدادات",
              ],
              cellsEn: [
                "Heavy retransmission",
                "Repeated TCP retransmission",
                "Check loss, congestion, settings",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: PCAP دليل حساس لا ملف عادي",
            en: "Warning: PCAP is sensitive evidence, not an ordinary file",
          },
          body: {
            ar: "لا ترسل ملف التقاط كاملًا بلا تنقية وموافقة؛ قد يحمل رموز جلسات وكلمات مرور وبيانات لا تخص المستلم.",
            en: "Never send a full capture file without sanitization and approval; it may carry session tokens, passwords, and data not belonging to the recipient.",
          },
        },
      },

      {
        title: {
          ar: "قراءة مخرجات tshark حرفيًا: محادثة مختبر واحدة",
          en: "Reading literal tshark output: one lab conversation",
        },
        paragraphs: {
          ar: [
            "ابدأ بمحادثة واحدة بين Kali وهدفك: طلب HTTP واحد ورده. في مخرجات tshark اقرأ كل سطر كحزمة: الرقم، الوقت النسبي، المصدر، الوجهة، البروتوكول، الطول، ثم ملخص الطبقة الأعلى. (1) سطر GET يثبت المسار وإصدار HTTP كما سافر فعلًا. (2) سطر 200 OK يثبت الرد وحجمه. (3) غياب أي حزمة لعنوان خارج نطاق مختبرك دليل عزل عملي تسجله. قارن بعدها بطلب HTTPS على الهدف نفسه: سترى مصافحة TLS وسجلات Application Data مشفرة بلا مسار ولا محتوى، وهذا الفرق المرئي هو درس التشفير كله.",
            "فلتر العرض يجيب سؤالًا واحدًا في كل مرة: http.request لطلباتك، وdns لاستعلاماتك، وtcp.flags.reset==1 لإعادة التعيين. لا توسع الالتقاط لشبكة لا تملكها بحثًا عن أمثلة أغنى؛ ملف PCAP من مختبرك وحده مادة كافية، وهو دليل حساس ينقّى قبل أي مشاركة.",
          ],
          en: [
            "Start with one conversation between Kali and your target: a single HTTP request and its reply. In tshark output read each line as one packet: number, relative time, source, destination, protocol, length, then the top-layer summary. (1) The GET line proves the path and HTTP version exactly as they traveled. (2) The 200 OK line proves the response and its size. (3) The absence of any packet to an address outside your lab range is practical isolation evidence to record. Then compare with an HTTPS request to the same target: you will see a TLS handshake and encrypted Application Data records with no path or content, and that visible difference is the whole encryption lesson.",
            "A display filter answers one question at a time: http.request for your requests, dns for your queries, tcp.flags.reset==1 for resets. Never widen capture to a network you do not own hunting richer examples; a PCAP from your lab alone is material enough, and it is sensitive evidence to sanitize before any sharing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '$ tshark -r lab-capture.pcapng -Y http.request\n    7   1.204118 192.168.56.10 -> 192.168.56.20 HTTP 512 GET /login HTTP/1.1\n$ tshark -r lab-capture.pcapng -Y "http.response.code == 200"\n    9   1.209540 192.168.56.20 -> 192.168.56.10 HTTP 1480 HTTP/1.1 200 OK  (text/html)\n$ tshark -r lab-capture.pcapng -q -z conv,ip | head -n 6\nIPv4 Conversations\nFilter:<No Filter>\n192.168.56.10 <-> 192.168.56.20  frames:14 bytes:6,204\n# Only lab addresses appear: isolation evidence for the notebook',
          explanation: {
            ar: "ثلاثة أسئلة بثلاثة فلاتر على التقاط مختبرك: الطلب، الرد، والمحادثات كلها لإثبات العزل.",
            en: "Three questions with three filters on your lab capture: request, response, and all conversations to prove isolation.",
          },
          expectedOutput: "GET /login HTTP/1.1",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: التقاط شبكة مقهى أو عمل «للتعلم»",
          en: "Mistake: capturing a café or workplace network 'to learn'",
        },
        body: {
          ar: "تنصت على حركة الغير محظور؛ مختبرك المعزول وحده ميدان الالتقاط.",
          en: "Eavesdropping on others' traffic is banned; your isolated lab alone is the capture field.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فلتر التقاط ضيق ثم ندم على ما ضاع",
          en: "Mistake: a narrow capture filter, then regret for what was lost",
        },
        body: {
          ar: "ما استبعده فلتر الالتقاط لا يسترجع؛ التقط واسعًا في مختبر صغير وصفِّ بالعرض.",
          en: "What a capture filter excludes cannot be recovered; capture wide in a small lab and filter by display.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشاركة PCAP كامل بلا تنقية",
          en: "Mistake: sharing a full PCAP without sanitization",
        },
        body: {
          ar: "الملف يحمل أسرار جلسات وبيانات؛ نقِّ وافق وشارك مقتطفًا لازمًا فقط.",
          en: "The file carries session secrets and data; sanitize, get approval, share only the needed excerpt.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صريح مقابل مشفر",
          en: "Exercise: cleartext versus encrypted",
        },
        prompt: {
          ar: "التقط دخولًا لتطبيق مختبرك عبر HTTP ثم HTTPS وقارن ما يظهر في كل مجرى.",
          en: "Capture a login to your lab app over HTTP then HTTPS and compare what each stream shows.",
        },
        requirements: {
          ar: [
            "مجرى HTTP يظهر الحقول المرسلة موثقة بلقطة منقاة",
            "مجرى HTTPS يظهر مصافحة وأحجامًا دون محتوى",
            "استنتاج دفاعي مكتوب عن التشفير والنقل",
          ],
          en: [
            "HTTP stream showing sent fields, documented with a sanitized screenshot",
            "HTTPS stream showing handshake and sizes without content",
            "Written defensive conclusion on encryption in transit",
          ],
        },
        hint: {
          ar: "استخدم حساب اختبار وكلمة مرور وهمية مصنوعة لهذا التمرين فقط.",
          en: "Use a test account and a fake password made for this exercise only.",
        },
        solution: {
          language: "bash",
          code: 'tshark -r lab-capture.pcapng -Y "http.request.method == POST" -V | head -n 40\ntshark -r lab-capture.pcapng -Y "tls.handshake" | head',
          explanation: {
            ar: "مقارنة موثقة بين محتوى صريح ومصافحة مشفرة في مختبرك.",
            en: "Documented comparison of cleartext content versus encrypted handshake in your lab.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بصمة فحص في الالتقاط",
          en: "Exercise: scan fingerprint in a capture",
        },
        prompt: {
          ar: "شغّل فحص Nmap على هدف مختبرك أثناء الالتقاط وحلّل نمط SYN الناتج.",
          en: "Run an Nmap scan of your lab target during capture and analyze the resulting SYN pattern.",
        },
        requirements: {
          ar: [
            "التقاط موقوت متزامن مع فحص موثق",
            "عدّ SYN حسب المصدر والمنفذ",
            "تمييز مكتوب بين فحص واتصالات طبيعية",
          ],
          en: [
            "Timed capture synchronized with a documented scan",
            "SYN count by source and port",
            "Written distinction between scanning and normal connections",
          ],
        },
        hint: {
          ar: "ابدأ الالتقاط قبل الفحص بثوانٍ وأوقفه بعده بثوانٍ.",
          en: "Start capture seconds before the scan and stop seconds after.",
        },
        solution: {
          language: "bash",
          code: 'tshark -r lab-scan.pcapng -Y "tcp.flags.syn == 1 and tcp.flags.ack == 0" \\\n  -T fields -e ip.src -e tcp.dstport | sort | uniq -c | sort -nr | head',
          explanation: {
            ar: "عدّ بدايات الاتصال يكشف نمط الفحص كميًا لا انطباعيًا.",
            en: "Counting connection starts reveals the scan pattern quantitatively, not impressionistically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Wireshark حقيقة سلكية طبقة طبقة، والالتقاط لمختبرك المصرح فقط.",
      "فلتر الالتقاط يحذف نهائيًا وفلتر العرض يخفي دون حذف.",
      "تتبع المجرى يريك المحادثة كاملة: صريح مكشوف ومشفر محمي.",
      "PCAP دليل حساس يسمى ويحمى وينقى قبل أي مشاركة.",
    ],
    takeawaysEn: [
      "Wireshark is layer-by-layer wire truth, and capture is for your authorized lab only.",
      "Capture filters delete permanently; display filters hide without deleting.",
      "Following a stream shows the full conversation: cleartext exposed, encrypted protected.",
      "PCAP is sensitive evidence: named, protected, sanitized before any sharing.",
    ],
    glossary: [
      {
        term: "محلل حزم (Packet Analyzer)",
        definition: {
          ar: "أداة تلتقط حركة الشبكة وتعرضها بطبقات بروتوكولاتها.",
          en: "A tool capturing network traffic and displaying it by protocol layers.",
        },
      },
      {
        term: "فلتر التقاط (Capture Filter)",
        definition: {
          ar: "قاعدة BPF تقرر ما يحفظ قبل الالتقاط.",
          en: "A BPF rule deciding what is saved before capture.",
        },
      },
      {
        term: "فلتر عرض (Display Filter)",
        definition: {
          ar: "قاعدة إظهار وإخفاء من الملتقط دون حذف.",
          en: "A show/hide rule over captured packets without deletion.",
        },
      },
      {
        term: "تتبع المجرى (Follow Stream)",
        definition: {
          ar: "تجميع محادثة كاملة بترتيبها من حزمها.",
          en: "Assembling a full conversation in order from its packets.",
        },
      },
      {
        term: "نص صريح (Cleartext)",
        definition: {
          ar: "بيانات مرسلة مقروءة دون تشفير.",
          en: "Data sent readable without encryption.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# باني مرشح عرض لتحليل مختبر\nfilters = {"dns_queries": "dns", "cleartext_posts": "http.request.method == POST",\n           "scan_starts": "tcp.flags.syn == 1 and tcp.flags.ack == 0",\n           "lab_target": "ip.addr == 192.168.56.20"}\nfor name, f in filters.items():\n    print(name, "=>", f)',
    quiz: [
      {
        questionAr:
          "أنت في مقهى وتريد التدرب على Wireshark على شبكته «دون إضرار». الحكم؟",
        questionEn:
          "You are in a café and want to practice Wireshark on its network 'without harming'. Verdict?",
        optionsAr: [
          "مقبول إن لم تحفظ الملف",
          "مقبول بفلتر عرض فقط",
          "مقبول إن أخفيت الأسماء لاحقًا",
          "محظور: تنصت على حركة غيرك؛ مختبرك المصرح فقط",
        ],
        optionsEn: [
          "Acceptable if you do not save the file",
          "Acceptable with display filter only",
          "Acceptable if you hide names later",
          "Banned: eavesdropping on others' traffic; your authorized lab only",
        ],
        answer: 3,
        explanationAr:
          "الإذن شرط الالتقاط، ونية التعلم لا تصنع إذنًا على شبكة الغير.",
        explanationEn:
          "Permission is capture's condition; learning intent creates no permission over others' networks.",
      },
      {
        questionAr:
          "فلتر التقاط port 53 ثم بحثت عن HTTP في الملف فلم تجده. لماذا؟",
        questionEn:
          "You capture-filtered port 53, then searched the file for HTTP and found none. Why?",
        optionsAr: [
          "فلتر الالتقاط حذف ما عدا DNS قبل الحفظ نهائيًا",
          "Wireshark لا يفك HTTP",
          "HTTP يحتاج إعادة تشغيل",
          "الملف تالف حتمًا",
        ],
        optionsEn: [
          "The capture filter permanently discarded everything except DNS before saving",
          "Wireshark cannot decode HTTP",
          "HTTP needs a restart",
          "The file is certainly corrupt",
        ],
        answer: 0,
        explanationAr: "فلتر الالتقاط قرار حذف مسبق لا إخفاء مؤقت كفلتر العرض.",
        explanationEn:
          "A capture filter is a prior deletion decision, not temporary hiding like a display filter.",
      },
      {
        questionAr:
          "رأيت كلمة مرور حساب اختبارك مقروءة في مجرى HTTP بمختبرك. الاستنتاج الدفاعي؟",
        questionEn:
          "You saw your test account's password readable in an HTTP stream in your lab. Defensive conclusion?",
        optionsAr: [
          "طبيعي داخل مختبر فلا إجراء",
          "نقل صريح يجب استبداله بـHTTPS وإغلاق HTTP للبيانات الحساسة",
          "المتصفح وحده المسؤول",
          "تشفير كلمة المرور في قاعدة البيانات يكفي",
        ],
        optionsEn: [
          "Normal in a lab, no action",
          "Cleartext transport must be replaced with HTTPS and HTTP closed for sensitive data",
          "The browser alone is responsible",
          "Hashing the password in the database suffices",
        ],
        answer: 1,
        explanationAr:
          "ما يقرأ على السلك يقرأه أي وسيط؛ التشفير أثناء النقل علاج منفصل عن تجزئة التخزين.",
        explanationEn:
          "What is readable on the wire is readable by any intermediary; encryption in transit is a cure separate from storage hashing.",
      },
      {
        questionAr: "زميل يطلب ملف PCAP كاملًا من جلستك. التصرف المهني؟",
        questionEn:
          "A colleague asks for the full PCAP from your session. Professional action?",
        optionsAr: [
          "إرساله فورًا كاملًا",
          "حذف الملف وإنكار وجوده",
          "تنقية الأسرار والموافقة ومشاركة المقتطف اللازم فقط",
          "نشره علنًا للفائدة",
        ],
        optionsEn: [
          "Send it immediately in full",
          "Delete the file and deny it exists",
          "Sanitize secrets, get approval, share only the needed excerpt",
          "Publish it publicly for benefit",
        ],
        answer: 2,
        explanationAr:
          "PCAP قد يحمل رموزًا وبيانات لا تخص المستلم؛ المشاركة بقدر الحاجة بعد تنقية.",
        explanationEn:
          "PCAP may carry tokens and data not belonging to the recipient; share as needed after sanitization.",
      },
    ],
  },
];
