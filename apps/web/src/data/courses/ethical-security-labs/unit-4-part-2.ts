import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "metasploit-authorized-lab",
    titleAr:
      "Metasploit عمليًا في مختبر مصرح (Metasploit in an Authorized Lab): من التحقق الآمن إلى إغلاق الثغرة",
    titleEn:
      "Metasploit in practice in an authorized lab: from safe verification to closing the flaw",
    summaryAr:
      "نتدرب على إطار Metasploit داخل مختبرنا المعزول ضد هدف ضعيف عمدًا نملكه: بنية الوحدات، بحث واختيار وحدة، قراءة خياراتها، أمر check للتحقق الآمن قبل أي استغلال، جلسة محدودة لإثبات الأثر فقط، تنظيف وإغلاق، ثم تحديث الهدف وإعادة التحقق — بلا حمولات خفية وبلا استمرارية وبلا أي هدف خارج المختبر.",
    summaryEn:
      "We practice the Metasploit Framework inside our isolated lab against a deliberately weak target we own: module structure, searching and selecting a module, reading its options, the check command for safe verification before any exploitation, a limited session proving impact only, cleanup and closure, then updating the target and re-verifying — with no stealth payloads, no persistence, and no target outside the lab.",
    duration: "85 دقيقة",
    source: "https://docs.metasploit.com/",
    prerequisitesAr: [
      "Kali معزولة وهدف ضعيف عمدًا مثل Metasploitable على مضيف فقط.",
      "جرد Nmap موثق لخدمات الهدف وإصداراتها.",
      "قواعد اشتباك تحصر الاستغلال بهدف مختبرك ولقطة قبل البدء.",
    ],
    prerequisitesEn: [
      "Isolated Kali and a deliberately weak target such as Metasploitable on host-only.",
      "A documented Nmap inventory of the target's services and versions.",
      "Rules of engagement confining exploitation to your lab target, with a pre-start snapshot.",
    ],
    objectivesAr: [
      "شرح بنية Metasploit: وحدات استغلال ومساعدة وحمولات وجلسات.",
      "بحث وحدة مناسبة لخدمة مختبرك وقراءة وصفها وخياراتها قبل تشغيلها.",
      "استخدام check للتحقق الآمن وتفضيله على الاستغلال الكامل.",
      "إثبات أثر محدود بجلسة موثقة ثم تنظيف وإغلاق كامل.",
      "تحديث الهدف أو إغلاق خدمته وإعادة التحقق من زوال الثغرة.",
    ],
    objectivesEn: [
      "Explain Metasploit structure: exploit, auxiliary, payload modules, and sessions.",
      "Search for a module fitting your lab service and read its description and options before running it.",
      "Use check for safe verification and prefer it over full exploitation.",
      "Prove limited impact with a documented session, then clean up and close fully.",
      "Update the target or close its service and re-verify the flaw is gone.",
    ],
    explanationAr: [
      "Metasploit Framework إطار اختبار اختراق يجمع وحدات (Modules) مصنفة: استغلال (Exploit) يستثمر ثغرة محددة، مساعدة (Auxiliary) للفحص والتحقق وجمع معلومات، حمولة (Payload) ما يعمل بعد نجاح الاستغلال، وما بعد الاستغلال (Post) لجمع أدلة داخل جلسة مصرحة. الإطار ينظم العمل ويوثقه، لكنه لا يمنح إذنًا ولا يختار هدفًا؛ النطاق المكتوب وهدف مختبرك وحدهما يحددان المشروعية.",
      "سير العمل المهني يبدأ من جردك لا من حماسك: خدمة وإصدار من Nmap، بحث عن وحدة مطابقة، قراءة وصف الوحدة ومراجعها وموثوقيتها، ضبط خياراتها وعلى رأسها عنوان الهدف RHOSTS الذي يجب أن يكون عنوان مختبرك حرفيًا، ثم أمر check إن دعمته الوحدة للتحقق من قابلية الإصابة بأقل أثر. كثير من الإثبات المهني يكتمل عند check وتقرير؛ الاستغلال الكامل خطوة إضافية مبررة بسؤال أثر محدد لا عادة تلقائية.",
      "إن برر سؤال الأثر جلسة، فهي محدودة وموثقة: إثبات وصول أو صلاحية بمؤشر واحد كافٍ، لا تصفح بيانات ولا زرع استمرارية ولا إخفاء آثار ولا توسع لأهداف أخرى. في مختبرك البيانات وهمية والهدف لك، لكن العادة المهنية تبنى هنا: توقف عند الإثبات، سجل الوقت والوحدة والخيارات والنتيجة، أغلق الجلسة، وأعد الهدف للقطته النظيفة. حدودنا التعليمية صريحة: لا حمولات تخفي، لا تجاوز مضادات، لا استمرارية، لا أهداف حقيقية.",
      "القيمة الدفاعية تكتمل بالإغلاق: حدّث الخدمة الضعيفة أو عطّلها على هدفك، أعد check والفحص، وقارن قبل وبعد. ثغرة مثبتة بلا إصلاح موثق نصف عمل؛ وتقرير يربط خدمة وإصدارًا ووحدة تحقق وأثرًا محدودًا وإصلاحًا وإعادة تحقق هو الناتج الذي يخدم صاحب النظام فعلًا. هكذا يستخدم المدافع Metasploit: مرآة خطر لا لعبة سيطرة.",
    ],
    explanationEn: [
      "The Metasploit Framework is a penetration testing framework bundling categorized modules: exploit modules leveraging a specific flaw, auxiliary modules for scanning, verification, and information gathering, payloads for what runs after successful exploitation, and post modules for evidence gathering inside an authorized session. The framework organizes and documents work, but grants no permission and chooses no target; written scope and your lab target alone determine legitimacy.",
      "Professional workflow starts from your inventory, not your enthusiasm: a service and version from Nmap, searching for a matching module, reading its description, references, and reliability, setting its options — above all RHOSTS, which must be your lab address literally — then the check command if the module supports it, verifying vulnerability with minimal impact. Much professional proof completes at check plus report; full exploitation is an extra step justified by a specific impact question, not an automatic habit.",
      "If an impact question justifies a session, it is limited and documented: proving access or privilege with one sufficient indicator, no browsing data, no planting persistence, no hiding traces, no expanding to other targets. In your lab data is synthetic and the target is yours, but professional habit is built here: stop at proof, record time, module, options, and result, close the session, restore the target's clean snapshot. Our educational limits are explicit: no stealth payloads, no antivirus evasion, no persistence, no real targets.",
      "Defensive value completes with closure: update the weak service or disable it on your target, repeat check and scanning, and compare before and after. A proven flaw without documented remediation is half work; a report tying service, version, verification module, limited impact, fix, and re-verification is the output actually serving the system owner. That is how a defender uses Metasploit: a risk mirror, not a domination toy.",
    ],
    sections: [
      {
        title: {
          ar: "بنية الوحدات والبحث والقراءة قبل التشغيل",
          en: "Module structure, searching, and reading before running",
        },
        paragraphs: {
          ar: [
            "شغّل msfconsole في Kali وابدأ بالاستكشاف الآمن: help للأوامر، search باسم خدمة هدفك الضعيفة، وinfo على الوحدة المرشحة لقراءة وصفها ومراجع CVE وموثوقيتها وأهدافها المدعومة. وحدة لا تفهم وصفها لا تشغلها؛ القراءة قبل التشغيل قاعدة لا تتغير بتقدمك. دوّن اسم الوحدة الكامل وإصدار الإطار في دفترك.",
            "اختر use للوحدة ثم show options لعرض خياراتها المطلوبة والاختيارية وقيمها الحالية. أهم خيارين: RHOSTS عنوان هدف مختبرك وRPORT منفذ خدمته، ويقابلهما LHOST عنوان Kali مختبرك إن احتاجت الجلسة عودة. اقرأ كل قيمة قبل أي تشغيل كأنك تقرأ عنوان ظرف قبل إرساله؛ خطأ عنوان هنا استغلال لغيرك لا خطأ إملائي.",
          ],
          en: [
            "Launch msfconsole in Kali and start with safe exploration: help for commands, search by your weak target's service name, and info on the candidate module to read its description, CVE references, reliability, and supported targets. A module whose description you do not understand, you do not run; reading before running is a rule that never expires as you advance. Record the full module name and framework version in your notebook.",
            "Select the module with use, then show options to display required and optional options with current values. The key options: RHOSTS, your lab target's address, and RPORT, its service port, matched by LHOST, your Kali lab address if the session needs a return path. Read every value before any run as you would read an envelope address before sending; an address error here is exploiting someone else, not a typo.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# استكشاف Metasploit مقابل جرد مختبرك فقط\nmsfconsole\n# msf6 > search vsftpd\n# msf6 > info exploit/unix/ftp/vsftpd_234_backdoor\n# msf6 > use exploit/unix/ftp/vsftpd_234_backdoor\n# msf6 > show options   # READ every value; RHOSTS must be your lab IP",
          explanation: {
            ar: "بحث وقراءة وصف وخيارات قبل أي تشغيل، على خدمة هدف مختبرك الضعيف.",
            en: "Searching and reading description and options before any run, on your weak lab target's service.",
          },
          expectedOutput: "msfconsole",
        },
        table: {
          title: {
            ar: "قرار: نوع الوحدة وغرضها",
            en: "Decision: module type and purpose",
          },
          headers: {
            ar: ["النوع", "الغرض", "مثال تدريبي"],
            en: ["Type", "Purpose", "Training example"],
          },
          rows: [
            {
              cellsAr: [
                "مساعدة Auxiliary",
                "فحص وتحقق وجمع معلومات",
                "ماسح خدمة على هدف مختبرك",
              ],
              cellsEn: [
                "Auxiliary",
                "Scanning, verification, gathering",
                "Service scanner on your lab target",
              ],
            },
            {
              cellsAr: [
                "استغلال Exploit",
                "استثمار ثغرة محددة",
                "وحدة خدمة ضعيفة عمدًا بمختبرك",
              ],
              cellsEn: [
                "Exploit",
                "Leveraging a specific flaw",
                "Deliberately weak lab service module",
              ],
            },
            {
              cellsAr: [
                "حمولة Payload",
                "ما يعمل بعد النجاح",
                "جلسة إثبات محدودة موثقة",
              ],
              cellsEn: [
                "Payload",
                "What runs after success",
                "Limited documented proof session",
              ],
            },
            {
              cellsAr: [
                "ما بعد Post",
                "أدلة داخل جلسة مصرحة",
                "مؤشر صلاحية واحد كافٍ",
              ],
              cellsEn: [
                "Post",
                "Evidence inside authorized session",
                "One sufficient privilege indicator",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: RHOSTS يقرأ حرفيًا قبل كل تشغيل",
            en: "Security: RHOSTS is read literally before every run",
          },
          body: {
            ar: "تحقق أن عنوان الهدف هو عنوان آلة مختبرك الافتراضية بالضبط، لا عنوان شبكة حقيقية تسلل من ملاحظة قديمة.",
            en: "Verify the target address is exactly your virtual lab machine's address, not a real network address slipped in from an old note.",
          },
        },
      },
      {
        title: {
          ar: "التحقق الآمن بـcheck وإثبات أثر محدود",
          en: "Safe verification with check and limited impact proof",
        },
        paragraphs: {
          ar: [
            "اضبط الخيارات على هدف مختبرك ثم شغّل check إن دعمته الوحدة: يرسل مؤشرات آمنة نسبيًا ليحكم هل الهدف قابل للإصابة دون استغلال كامل. نتيجة إيجابية مع إصدار خدمة موثق إثبات مهني قوي يكفي غالبًا لقرار تحديث أو إغلاق. نتيجة سلبية أو غير حاسمة تسجل كما هي؛ لا تصعّد لاستغلال أعنف لمجرد إرضاء الفضول.",
            "إن احتاج سؤال أثر محدد جلسة على هدفك الضعيف عمدًا، شغّل exploit بعد مراجعة الخيارات ولقطة الهدف، واكتفِ بمؤشر إثبات واحد مثل هوية مستخدم الجلسة واسم مضيف الهدف، ثم exit وإغلاق. لا استمرارية ولا إخفاء ولا تجول. سجل زمن البدء والانتهاء والوحدة والخيارات والمؤشر، وأعد الهدف للقطته. الجلسة الناجحة تعليمًا هي الموثقة المغلقة لا الطويلة المتجولة.",
          ],
          en: [
            "Set options to your lab target, then run check if the module supports it: it sends relatively safe indicators judging whether the target is vulnerable without full exploitation. A positive result with a documented service version is strong professional proof, usually sufficient for an update-or-close decision. A negative or inconclusive result is recorded as-is; do not escalate to harsher exploitation merely to satisfy curiosity.",
            "If a specific impact question needs a session on your deliberately weak target, run exploit after reviewing options and the target snapshot, settle for one proof indicator such as the session user identity and target hostname, then exit and close. No persistence, no hiding, no wandering. Record start and end time, module, options, and indicator, and restore the target snapshot. A successful teaching session is the documented closed one, not the long wandering one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# داخل msfconsole، خيارات معيّنة لهدف مختبرك فقط\n# msf6 > set RHOSTS 192.168.56.30\n# msf6 > check\n# [+] 192.168.56.30 - The target appears to be vulnerable.\n# Proof recorded. Decide: update/disable service, then re-check.",
          explanation: {
            ar: "التحقق الآمن أولًا، ونتيجته الموثقة أساس قرار الإصلاح.",
            en: "Safe verification first; its documented result grounds the remediation decision.",
          },
          expectedOutput: "check",
        },
        table: {
          title: {
            ar: "قرار: check أم exploit؟",
            en: "Decision: check or exploit?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "المبرر"],
            en: ["Question", "Tool", "Justification"],
          },
          rows: [
            {
              cellsAr: [
                "هل الهدف قابل للإصابة؟",
                "check",
                "أقل أثر وإثبات كافٍ غالبًا",
              ],
              cellsEn: [
                "Is the target vulnerable?",
                "check",
                "Minimal impact, usually sufficient proof",
              ],
            },
            {
              cellsAr: [
                "ما مستوى الصلاحية فعليًا؟",
                "جلسة محدودة بمختبرك",
                "سؤال أثر محدد موثق",
              ],
              cellsEn: [
                "What privilege level actually?",
                "Limited lab session",
                "Specific documented impact question",
              ],
            },
            {
              cellsAr: [
                "هل أصلح التحديث؟",
                "check بعدي وفحص",
                "مقارنة قبل وبعد",
              ],
              cellsEn: [
                "Did the update fix it?",
                "After check and scan",
                "Before/after comparison",
              ],
            },
            {
              cellsAr: ["فضول عام بلا سؤال", "لا تشغيل", "لا مبرر مهني"],
              cellsEn: [
                "General curiosity, no question",
                "No run",
                "No professional justification",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حدود تعليمية صريحة لا تتجاوزها",
            en: "Warning: explicit educational limits you do not cross",
          },
          body: {
            ar: "لا حمولات تخفي ولا تجاوز حماية ولا استمرارية ولا أهداف حقيقية؛ مهارة المدافع إثبات وإغلاق لا إخفاء وسيطرة.",
            en: "No stealth payloads, no protection evasion, no persistence, no real targets; the defender's skill is proof and closure, not hiding and domination.",
          },
        },
      },
      {
        title: {
          ar: "الإصلاح وإعادة التحقق والتقرير",
          en: "Remediation, re-verification, and reporting",
        },
        paragraphs: {
          ar: [
            "على هدف مختبرك نفذ الإصلاح الحقيقي: حدّث الخدمة الضعيفة لإصدار مصحح أو عطّلها إن لا حاجة لها، أعد تشغيلها، ثم كرر جرد Nmap وcheck الوحدة نفسها. اختفاء مؤشر الإصابة وإغلاق المنفذ أو تغير الإصدار دليل إصلاح قابل للمراجعة. إن بقي المؤشر، الإصلاح لم يكتمل مهما بدا التحديث ناجحًا؛ عد للسبب الجذري.",
            "تقريرك المصغر يربط السلسلة: أصل وخدمة وإصدار، وحدة تحقق ومرجع ثغرة، نتيجة check أو مؤشر أثر محدود، خطورة بسياق مختبرك، إصلاح منفذ، إعادة تحقق نتيجتها، وتوصية وقائية كتحديث دوري وإغلاق خدمات فائضة ومراقبة. هذا التقرير هو منتج المهارة؛ من يملك جلسة بلا تقرير يملك ذكرى لا دليلًا.",
          ],
          en: [
            "On your lab target perform the real fix: update the weak service to a patched version or disable it if unneeded, restart it, then repeat the Nmap inventory and the same module's check. The vulnerability indicator disappearing and the port closing or version changing is reviewable remediation evidence. If the indicator remains, the fix is incomplete however successful the update seemed; return to root cause.",
            "Your mini-report ties the chain: asset, service, version; verification module and flaw reference; check result or limited impact indicator; severity in your lab context; remediation performed; re-verification and its result; and a preventive recommendation such as periodic updating, closing surplus services, and monitoring. This report is the skill's product; whoever holds a session without a report holds a memory, not evidence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بعد تحديث/تعطيل خدمة ضعيفة على VM هدفك\nnmap -sV -p 21 192.168.56.30\n# msf6 > check # توقع: هدف غير قابل استغلال / خدمة ذهبت\n# Save before/after outputs with the mini-report",
          explanation: {
            ar: "إعادة جرد وتحقق بعد الإصلاح دليل إغلاق لا ادعاء.",
            en: "Re-inventory and re-check after the fix as closure evidence, not a claim.",
          },
          expectedOutput: "nmap -sV",
        },
        table: {
          title: {
            ar: "قائمة إغلاق ثغرة موثقة",
            en: "Documented flaw close-out checklist",
          },
          headers: {
            ar: ["البند", "الدليل", "الحكم"],
            en: ["Item", "Evidence", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["إثبات قبل", "check إيجابي وإصدار موثق", "ثغرة مؤكدة"],
              cellsEn: [
                "Before proof",
                "Positive check, documented version",
                "Flaw confirmed",
              ],
            },
            {
              cellsAr: ["إصلاح", "تحديث أو تعطيل منفذ", "سبب جذري عولج"],
              cellsEn: [
                "Remediation",
                "Update or disable performed",
                "Root cause treated",
              ],
            },
            {
              cellsAr: ["تحقق بعد", "check سلبي أو منفذ مغلق", "إغلاق مثبت"],
              cellsEn: [
                "After verification",
                "Negative check or closed port",
                "Closure proven",
              ],
            },
            {
              cellsAr: [
                "وقاية",
                "تحديث دوري ومراقبة وإغلاق فائض",
                "تكرار أقل احتمالًا",
              ],
              cellsEn: [
                "Prevention",
                "Periodic updates, monitoring, close surplus",
                "Recurrence less likely",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قاعدة بيانات Metasploit لتوثيق الجلسة",
            en: "Tip: Metasploit's database for session documentation",
          },
          body: {
            ar: "فعّل قاعدة بيانات الإطار في مختبرك لحفظ المضيفين والخدمات والملاحظات منظمة؛ التوثيق المدمج أسهل من ذاكرة متطايرة.",
            en: "Enable the framework database in your lab to store hosts, services, and notes organized; built-in documentation beats volatile memory.",
          },
        },
      },

      {
        title: {
          ar: "ما بعد الاستغلال بحدود مختبر: قياس الامتياز ثم التوقف",
          en: "Post-exploitation within lab limits: measure privilege, then stop",
        },
        paragraphs: {
          ar: [
            "حين يثبت check قابلية الإصابة على هدفك الضعيف، قد يبقى سؤال أثر واحد مشروع: بأي مستوى امتياز تعمل الخدمة المصابة؟ الإجابة تقاس بمؤشر واحد محدود داخل جلستك المصرحة على آلتك الافتراضية فقط — هوية المستخدم الحالي واسم المضيف — ثم تغلق الجلسة. سيناريو سهل: خدمة مختبر تعمل كمستخدم خدمة محدود لا جذر، فالأثر المحتمل محصور، وإصلاحك يركز على التحديث وأقل امتياز معًا. لو ظهرت هوية جذر، فالدرس الدفاعي أن الخدمة نفسها مفرطة الامتياز ويجب خفضها قبل أي شيء آخر.",
            "حدود صلبة لا تتجاوزها في هذا الكورس ولا خارجه بلا تصريح مكتوب صريح بنطاقه: لا استمرارية (Persistence) تزرع للعودة، لا حركة جانبية (Lateral Movement) لأجهزة أخرى ولو داخل المختبر إلا إن نص التصريح عليها هدفًا هدفًا، لا جمع كلمات مرور أو تجزئات، لا تجول في ملفات، ولا إخفاء آثار. تصعيد الصلاحيات (Privilege Escalation) يدرس هنا كمفهوم دفاعي — لماذا أقل امتياز وحساب خدمة مخصص وتحديث — لا كتمرين تنفيذي. بعد المؤشر الواحد: إغلاق، توثيق وقت ونتيجة، تنظيف أي ملف مؤقت أنشأته جلستك، إصلاح، إعادة check، واستعادة اللقطة النظيفة.",
          ],
          en: [
            "When check proves vulnerability on your weak target, one legitimate impact question may remain: at what privilege level does the vulnerable service run? Answer it with one limited indicator inside your authorized session on your own virtual machine only — the current user identity and hostname — then close the session. Easy scenario: a lab service runs as a limited service user, not root, so potential impact is contained and your fix focuses on updating plus least privilege together. If a root identity appears, the defensive lesson is that the service itself is over-privileged and must be reduced before anything else.",
            "Hard limits you never cross in this course, or outside it without explicit written authorization naming them: no persistence planted for return, no lateral movement to other machines even inside the lab unless the authorization names them target by target, no collecting passwords or hashes, no wandering files, and no hiding traces. Privilege escalation is studied here as a defensive concept — why least privilege, a dedicated service account, and patching — not as an execution exercise. After the one indicator: close, document time and result, clean any temporary file your session created, remediate, re-run check, and restore the clean snapshot.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Inside ONE authorized proof session on YOUR weak lab VM only:\n# meterpreter > getuid\n# Server username: labtarget\\\\svc-web   (limited service account)\n# meterpreter > sysinfo\n# Computer        : lab-target-30\n# OS              : Linux lab-target-30 (x86_64)\n# meterpreter > exit\n# [*] Shutting down Meterpreter...\n# Record: identity + hostname + time. No persistence, no lateral\n# movement, no credential collection. Fix, re-check, restore snapshot.",
          explanation: {
            ar: "مؤشر امتياز واحد حرفي الشكل ثم خروج فوري؛ القيمة في قرار الإصلاح لا في البقاء داخل الجلسة.",
            en: "One literal-shaped privilege indicator, then immediate exit; the value is the remediation decision, not staying in the session.",
          },
          expectedOutput: "Server username: labtarget",
        },
        table: {
          title: {
            ar: "قرار: حدود ما بعد الاستغلال في المختبر",
            en: "Decision: post-exploitation limits in the lab",
          },
          headers: {
            ar: ["الفعل", "حكمه هنا", "البديل الدفاعي"],
            en: ["Action", "Verdict here", "Defensive alternative"],
          },
          rows: [
            {
              cellsAr: [
                "قياس هوية الخدمة مرة واحدة",
                "مسموح داخل تصريحك وهدفك",
                "توثيق الامتياز وقرار أقل امتياز",
              ],
              cellsEn: [
                "Measure service identity once",
                "Allowed within your authorization and target",
                "Document privilege; least-privilege decision",
              ],
            },
            {
              cellsAr: [
                "استمرارية للعودة لاحقًا",
                "ممنوع",
                "لقطة نظيفة وإعادة تحقق مجدولة",
              ],
              cellsEn: [
                "Persistence to return later",
                "Forbidden",
                "Clean snapshot and scheduled re-verification",
              ],
            },
            {
              cellsAr: [
                "حركة جانبية لجهاز آخر",
                "ممنوع بلا نص صريح هدفًا هدفًا",
                "جرد وتصريح مكتوب لكل هدف",
              ],
              cellsEn: [
                "Lateral movement to another host",
                "Forbidden without explicit per-target text",
                "Inventory and written authorization per target",
              ],
            },
            {
              cellsAr: [
                "جمع كلمات مرور أو تجزئات",
                "ممنوع",
                "تدقيق سياسة على حسابات اختبار مولدة ذاتيًا",
              ],
              cellsEn: [
                "Collecting passwords or hashes",
                "Forbidden",
                "Policy audit on self-generated test accounts",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تشغيل وحدة على عنوان لم تتحقق أنه مختبرك",
          en: "Mistake: running a module against an address not verified as your lab",
        },
        body: {
          ar: "RHOSTS يقرأ حرفيًا قبل كل تشغيل؛ خطأ عنوان استغلال لغيرك.",
          en: "RHOSTS is read literally before every run; an address error is exploiting someone else.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: exploit كامل حين يكفي check",
          en: "Mistake: full exploit when check suffices",
        },
        body: {
          ar: "أقل أثر يثبت هو المهني؛ التصعيد يحتاج سؤال أثر محدد موثق.",
          en: "Minimal proving impact is professional; escalation needs a specific documented impact question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جلسة ناجحة بلا إصلاح وتقرير",
          en: "Mistake: a successful session with no fix or report",
        },
        body: {
          ar: "الإثبات نصف العمل؛ الإغلاق الموثق وإعادة التحقق نصفه المنتج.",
          en: "Proof is half the work; documented closure and re-verification are its productive half.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحقق آمن موثق",
          en: "Exercise: documented safe verification",
        },
        prompt: {
          ar: "اختر خدمة ضعيفة عمدًا في مختبرك وتحقق منها بـcheck ووثّق السلسلة كاملة.",
          en: "Pick a deliberately weak service in your lab, verify it with check, and document the full chain.",
        },
        requirements: {
          ar: [
            "جرد Nmap للخدمة وإصدارها",
            "وحدة مقروءة الوصف وخيارات مراجعة",
            "نتيجة check مسجلة بزمن وهدف مختبر",
          ],
          en: [
            "Nmap inventory of service and version",
            "Module with read description and reviewed options",
            "Check result recorded with time and lab target",
          ],
        },
        hint: {
          ar: "إن لم تدعم الوحدة check، وثّق ذلك واكتفِ بإصدار ومرجع ثغرة.",
          en: "If the module lacks check, document that and settle for version plus flaw reference.",
        },
        solution: {
          language: "bash",
          code: "# سلسلة دفتر: جرد -> وحدة -> خيارات -> فحص -> قرار\ncat > metasploit-verify.md <<'EOF'\nTarget: 192.168.56.30 (own weak VM, snapshot taken)\nService/version: from nmap -sV (recorded)\nModule: full name + CVE reference (description read)\nOptions: RHOSTS verified literally as lab address\nCheck result: vulnerable / not / inconclusive (time recorded)\nDecision: update or disable, then re-check\nEOF\ncat metasploit-verify.md",
          explanation: {
            ar: "سلسلة موثقة تجعل التحقق قابلًا للمراجعة وإعادة الإنتاج.",
            en: "A documented chain makes verification reviewable and reproducible.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إغلاق وإعادة تحقق",
          en: "Exercise: close and re-verify",
        },
        prompt: {
          ar: "حدّث الخدمة الضعيفة أو عطّلها على هدفك وأعد check والفحص مقارنة قبل وبعد.",
          en: "Update or disable the weak service on your target and repeat check and scan, comparing before and after.",
        },
        requirements: {
          ar: [
            "دليل قبل: check إيجابي محفوظ",
            "إصلاح منفذ على هدفك موثق الخطوات",
            "دليل بعد: check سلبي أو منفذ مغلق",
          ],
          en: [
            "Before evidence: saved positive check",
            "Remediation on your target with documented steps",
            "After evidence: negative check or closed port",
          ],
        },
        hint: {
          ar: "لقطة الهدف قبل الإصلاح تحميك من كسر بيئة التدريب.",
          en: "A target snapshot before remediation protects your training environment.",
        },
        solution: {
          language: "bash",
          code: "nmap -sV -p 21 -oN before.txt 192.168.56.30\n# حدّث/عطّل خدمة على هدفك، ثم:\nnmap -sV -p 21 -oN after.txt 192.168.56.30\ndiff before.txt after.txt",
          explanation: {
            ar: "مقارنة قبل وبعد تثبت زوال الثغرة لا تدعيه.",
            en: "Before/after comparison proves the flaw's removal rather than claiming it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Metasploit إطار وحدات منظم لا إذن ولا اختيار هدف.",
      "اقرأ الوحدة وخياراتها، وتحقق من RHOSTS حرفيًا قبل أي تشغيل.",
      "check أولًا؛ جلسة محدودة فقط لسؤال أثر محدد موثق.",
      "الإصلاح وإعادة التحقق والتقرير منتج المهارة الدفاعية.",
    ],
    takeawaysEn: [
      "Metasploit is an organized module framework, not permission or target selection.",
      "Read the module and options; verify RHOSTS literally before any run.",
      "Check first; a limited session only for a specific documented impact question.",
      "Remediation, re-verification, and reporting are the defensive skill's product.",
    ],
    glossary: [
      {
        term: "وحدة استغلال (Exploit Module)",
        definition: {
          ar: "وحدة تستثمر ثغرة محددة في خدمة أو برنامج.",
          en: "A module leveraging a specific flaw in a service or program.",
        },
      },
      {
        term: "وحدة مساعدة (Auxiliary Module)",
        definition: {
          ar: "وحدة فحص أو تحقق أو جمع معلومات دون استغلال كامل.",
          en: "A scanning, verification, or gathering module without full exploitation.",
        },
      },
      {
        term: "حمولة (Payload)",
        definition: {
          ar: "ما يعمل على الهدف بعد نجاح الاستغلال.",
          en: "What runs on the target after successful exploitation.",
        },
      },
      {
        term: "جلسة (Session)",
        definition: {
          ar: "قناة تفاعل موثقة مع هدف مصرح بعد إثبات وصول.",
          en: "A documented interaction channel with an authorized target after proving access.",
        },
      },
      {
        term: "تحقق آمن (Safe Check)",
        definition: {
          ar: "فحص قابلية إصابة بمؤشرات أقل أثرًا من الاستغلال الكامل.",
          en: "Vulnerability checking with lower-impact indicators than full exploitation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة انضباط جلسة Metasploit\nsession = {"lab_target_verified": True, "snapshot_taken": True,\n           "check_tried_first": True, "impact_question": "privilege level",\n           "cleanup_planned": True}\nprint("PROCEED LIMITED" if all(session.values()) else "STOP: complete the gate")',
    quiz: [
      {
        questionAr:
          "وحدة Metasploit جاهزة وRHOSTS يشير لعنوان من ملاحظة قديمة لا تعرفه. التصرف؟",
        questionEn:
          "A Metasploit module is ready and RHOSTS points to an address from an old note you do not recognize. Action?",
        optionsAr: [
          "إيقاف فوري والتحقق حرفيًا أنه عنوان مختبرك قبل أي تشغيل",
          "تشغيل check فقط فهو آمن دائمًا",
          "تشغيل exploit ومراقبة النتيجة",
          "تغيير المنفذ فقط",
        ],
        optionsEn: [
          "Stop immediately and verify literally it is your lab address before any run",
          "Run check only; it is always safe",
          "Run exploit and watch the result",
          "Change only the port",
        ],
        answer: 0,
        explanationAr:
          "حتى check تفاعل مع نظام؛ عنوان غير مؤكد نطاقه يعني لا تشغيل أصلًا.",
        explanationEn:
          "Even check interacts with a system; an address of unconfirmed scope means no run at all.",
      },
      {
        questionAr:
          "check إيجابي وإصدار خدمة موثق على هدف مختبرك. هل يلزم exploit كامل؟",
        questionEn:
          "Positive check and documented service version on your lab target. Is full exploit required?",
        optionsAr: [
          "نعم دائمًا لإكمال المهارة",
          "لا؛ الإثبات كافٍ غالبًا لقرار إصلاح، والجلسة لسؤال أثر محدد فقط",
          "نعم إن كانت الوحدة مشهورة",
          "لا حاجة حتى لقرار إصلاح",
        ],
        optionsEn: [
          "Yes always, to complete the skill",
          "No; proof usually suffices for a remediation decision, session only for a specific impact question",
          "Yes if the module is famous",
          "No remediation decision needed either",
        ],
        answer: 1,
        explanationAr:
          "أقل أثر مثبت مهنيًا يكفي؛ التصعيد بلا سؤال محدد مخاطرة بلا منتج.",
        explanationEn:
          "Minimal professionally proving impact suffices; escalation without a specific question is risk without product.",
      },
      {
        questionAr:
          "نجحت جلسة إثبات محدودة على هدفك الضعيف. الخطوات التالية الصحيحة؟",
        questionEn:
          "A limited proof session succeeded on your weak target. Correct next steps?",
        optionsAr: [
          "زرع استمرارية للعودة لاحقًا",
          "تجول في ملفات الهدف كلها",
          "مؤشر واحد كافٍ، إغلاق جلسة، توثيق، إصلاح، إعادة تحقق",
          "إخفاء آثار الجلسة",
        ],
        optionsEn: [
          "Plant persistence to return later",
          "Wander all the target's files",
          "One sufficient indicator, close session, document, remediate, re-verify",
          "Hide session traces",
        ],
        answer: 2,
        explanationAr:
          "العادة المهنية توقف عند الإثبات وتغلق وتصلح؛ الاستمرارية والإخفاء خارج حدودنا.",
        explanationEn:
          "Professional habit stops at proof, closes, and remediates; persistence and hiding are outside our limits.",
      },
      {
        questionAr: "حدّثت الخدمة الضعيفة لكن check ما زال إيجابيًا. الحكم؟",
        questionEn:
          "You updated the weak service but check is still positive. Verdict?",
        optionsAr: [
          "الإصلاح اكتمل والتحديث يكفي ادعاءً",
          "احذف نتيجة check",
          "غيّر عنوان الهدف",
          "الإصلاح لم يثبت؛ حقق في السبب الجذري ولا تغلق الملاحظة",
        ],
        optionsEn: [
          "Remediation complete; the update claim suffices",
          "Delete the check result",
          "Change the target address",
          "Remediation unproven; investigate root cause and do not close the finding",
        ],
        answer: 3,
        explanationAr:
          "إعادة التحقق حكم الإغلاق؛ مؤشر باقٍ يعني ثغرة باقية أو تحققًا يحتاج تفسيرًا موثقًا.",
        explanationEn:
          "Re-verification judges closure; a remaining indicator means a remaining flaw or a check needing documented explanation.",
      },
    ],
  },
  {
    slug: "kali-web-password-tools-lab",
    titleAr:
      "أدوات Kali للويب وكلمات المرور عمليًا (Web & Password Tools): Burp وGobuster وNikto وJohn وHashcat في مختبرك",
    titleEn:
      "Kali web and password tools in practice: Burp, Gobuster, Nikto, John, and Hashcat in your lab",
    summaryAr:
      "نتدرب على أدوات Kali العملية ضد أهدافنا المحلية فقط: اعتراض طلبات تطبيقنا التدريبي بـBurp Suite، اكتشاف مساراته بـGobuster، فحص إعداداته بـNikto، وتدقيق كلمات مرور على تجزئات ولّدناها بأنفسنا بـJohn وHashcat وHydra على حساب مختبرنا — ثم إصلاح كل ملاحظة: إخفاء مسارات إدارية، ترويسات أمان، سياسة كلمات مرور قوية ومصادقة متعددة.",
    summaryEn:
      "We practice Kali's hands-on tools against our local targets only: intercepting our training app's requests with Burp Suite, discovering its paths with Gobuster, checking its configuration with Nikto, and auditing passwords on hashes we generated ourselves with John, Hashcat, and Hydra on our lab account — then fixing every finding: protecting admin paths, security headers, strong password policy, and MFA.",
    duration: "85 دقيقة",
    source: "https://portswigger.net/burp/documentation",
    prerequisitesAr: [
      "Kali معزولة وتطبيق تدريبي محلي مثل DVWA أو Juice Shop.",
      "حسابات اختبار بأدوار مختلفة على تطبيقك المحلي.",
      "تجزئات كلمات مرور ولّدتها بنفسك للتدريب فقط.",
    ],
    prerequisitesEn: [
      "Isolated Kali and a local training app such as DVWA or Juice Shop.",
      "Test accounts with different roles on your local app.",
      "Password hashes you generated yourself for training only.",
    ],
    objectivesAr: [
      "اعتراض طلبات تطبيقك المحلي وتعديلها وإعادتها بـBurp Suite.",
      "اكتشاف مسارات تطبيقك بـGobuster وقراءة رموز الاستجابة دفاعيًا.",
      "فحص إعدادات خادم مختبرك بـNikto وفرز ملاحظاته بتحقق يدوي.",
      "تدقيق تجزئاتك المولدة بـJohn وHashcat وفهم زمن الكسر وسياسة القوة.",
      "اختبار حد محاولات الدخول بـHydra على حساب مختبرك وإصلاحه بقفل ومعدل.",
    ],
    objectivesEn: [
      "Intercept, modify, and replay your local app's requests with Burp Suite.",
      "Discover your app's paths with Gobuster and read response codes defensively.",
      "Check your lab server configuration with Nikto and triage findings with manual verification.",
      "Audit your generated hashes with John and Hashcat, understanding crack time and strength policy.",
      "Test login attempt limits with Hydra on your lab account and fix with lockout and rate limiting.",
    ],
    explanationAr: [
      "Burp Suite وكيل اعتراض (Intercepting Proxy) يجلس بين متصفحك وتطبيق مختبرك: يرى كل طلب واستجابة، يوقف الطلب لتعديله، ويعيد إرساله بأداة Repeater لاختبار فرضية واحدة كل مرة. به تتحقق عمليًا من دروس الويب: هل يفحص الخادم الصلاحية إن غيرت معرف كائن؟ هل يقبل سعرًا معدلًا من العميل؟ هل ترويسات الأمان حاضرة؟ نطاق Burp يضبط على هدفك المحلي فقط حتى لا يعترض تصفحك الحقيقي.",
      "Gobuster يكتشف مسارات وملفات تطبيقك بتجربة قاموس أسماء شائعة وملاحظة رموز الاستجابة: 200 موجود، 301 تحويل، 403 ممنوع لكنه موجود، 404 غائب. مسار إداري أو ملف نسخ احتياطي أو صفحة إعدادات مكشوفة على تطبيقك ملاحظة تعرض تعالج بمصادقة وقيود وحذف. Nikto يفحص خادم مختبرك بفحوص إعدادات معروفة: ترويسات ناقصة، ملفات خطرة، إصدارات قديمة؛ ملاحظاته فرضيات تتحقق يدويًا لا أحكام نهائية، وضجيجه عالٍ فينسق توقيته.",
      "أدوات كلمات المرور تدقق قوتك لا تسرق غيرك: John the Ripper وHashcat يكسران تجزئات ولّدتها بنفسك من كلمات اختبار لتقيس زمن سقوط كلمة ضعيفة مقابل عبارة طويلة، وترى أثر التجزئة البطيئة المملحة كـbcrypt وArgon2id في إبطاء التخمين. Hydra يجرب دخولًا على حساب مختبرك ليثبت غياب حد المحاولات؛ علاجه قفل تدريجي وحد معدل ومصادقة متعددة وتنبيه. لا تجزئات مسربة حقيقية ولا حسابات غيرك في تدريبنا أبدًا.",
      "كل أداة تنتهي بإصلاح: مسار مكشوف يحمى أو يحذف، ترويسة ناقصة تضاف، كلمة ضعيفة تستبدل بعبارة طويلة ومدير كلمات مرور ومصادقة متعددة، دخول بلا حد يقفل ويبطأ. أعد الأداة نفسها بعد الإصلاح وقارن؛ اختفاء الملاحظة دليل إغلاق. هكذا تتحول أدوات Kali من قائمة مخيفة إلى دورة دفاعية: اكتشف، تحقق، أصلح، أعد الفحص، وثّق.",
    ],
    explanationEn: [
      "Burp Suite is an intercepting proxy sitting between your browser and your lab app: it sees every request and response, pauses a request for modification, and replays it with Repeater to test one hypothesis at a time. With it you verify web lessons practically: does the server check authorization if you change an object ID? Does it accept a client-modified price? Are security headers present? Burp's scope is set to your local target only so it never intercepts your real browsing.",
      "Gobuster discovers your app's paths and files by trying a dictionary of common names and noting response codes: 200 exists, 301 redirect, 403 forbidden but present, 404 absent. An exposed admin path, backup file, or configuration page on your app is an exposure finding treated with authentication, restrictions, and deletion. Nikto checks your lab server with known configuration tests: missing headers, dangerous files, old versions; its findings are hypotheses to verify manually, not final verdicts, and its noise is high so its timing is coordinated.",
      "Password tools audit your strength, not steal others': John the Ripper and Hashcat crack hashes you generated yourself from test passwords to measure how fast a weak word falls versus a long passphrase, seeing slow salted hashing like bcrypt and Argon2id slowing guessing. Hydra tries logins on your lab account to prove missing attempt limits; its cure is progressive lockout, rate limiting, MFA, and alerting. No real leaked hashes and no one else's accounts in our training, ever.",
      "Every tool ends in a fix: an exposed path protected or deleted, a missing header added, a weak password replaced with a long passphrase, password manager, and MFA, unlimited login locked and slowed. Rerun the same tool after the fix and compare; the finding's disappearance is closure evidence. Thus Kali tools turn from a scary list into a defensive cycle: discover, verify, fix, rescan, document.",
    ],
    sections: [
      {
        title: {
          ar: "Burp Suite: اعتراض وتعديل وإعادة على تطبيقك",
          en: "Burp Suite: intercept, modify, replay on your app",
        },
        paragraphs: {
          ar: [
            "اضبط متصفح مختبرك أو ملف تعريف منفصلًا على وكيل Burp المحلي، وثبّت شهادة Burp في ذلك الملف فقط، واضبط نطاق الهدف على عنوان تطبيقك المحلي. تصفح بحساب اختبار، راقب خريطة الموقع وسجل HTTP، ثم أوقف طلبًا واحدًا وعدّل بارامترًا واحدًا وأعد إرساله بـRepeater مقارنًا الاستجابة بالأصل. فرضية واحدة وتغيير واحد كل مرة هو منهج الاستنتاج السليم.",
            "اختبارات دفاعية نموذجية على تطبيقك: تغيير معرف كائن لحساب اختبار آخر لفحص تفويض الكائنات، حذف ترويسة أو تعديل دور في طلب لفحص اعتماد الخادم على العميل، ومراجعة كوكيز الجلسة لعلامات HttpOnly وSecure وSameSite. كل نجاح تجاوز على تطبيقك التدريبي ملاحظة تصلح في كود الخادم بفحص صلاحية لكل طلب، لا بإخفاء الواجهة.",
          ],
          en: [
            "Point your lab browser or a separate profile at Burp's local proxy, install Burp's certificate in that profile only, and set target scope to your local app's address. Browse with a test account, watch the site map and HTTP history, then pause one request, modify one parameter, and replay it with Repeater comparing the response to the original. One hypothesis and one change at a time is sound inference method.",
            "Typical defensive tests on your app: changing an object ID to another test account's to check object authorization, removing a header or modifying a role in a request to check server trust in the client, and reviewing session cookies for HttpOnly, Secure, and SameSite flags. Every successful bypass on your training app is a finding fixed in server code with per-request authorization checks, not by hiding the interface.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# انضباط نطاق Burp (قائمة مفاهيمية قبل اعتراض)\n# 1) Separate browser profile -> proxy 127.0.0.1:8080\n# 2) Burp CA installed in THAT profile only\n# 3) Target scope: http://192.168.56.20:3000/ only\n# 4) One hypothesis, one change, Repeater compare, notebook record",
          explanation: {
            ar: "ضبط نطاق Burp على هدفك المحلي وملف متصفح منفصل قبل أي اعتراض.",
            en: "Scoping Burp to your local target and a separate browser profile before any interception.",
          },
          expectedOutput: "Burp",
        },
        table: {
          title: {
            ar: "قرار: ملاحظة Burp وإصلاحها الخادمي",
            en: "Decision: Burp finding and its server-side fix",
          },
          headers: {
            ar: ["الملاحظة", "الخطر", "الإصلاح"],
            en: ["Finding", "Risk", "Fix"],
          },
          rows: [
            {
              cellsAr: [
                "معرف كائن آخر يقبل",
                "كشف بيانات غير صاحبها",
                "فحص ملكية وصلاحية لكل طلب",
              ],
              cellsEn: [
                "Other object ID accepted",
                "Exposing non-owner data",
                "Ownership and authorization check per request",
              ],
            },
            {
              cellsAr: [
                "دور معدل من العميل يقبل",
                "تصعيد صلاحية",
                "الدور من جلسة الخادم لا الطلب",
              ],
              cellsEn: [
                "Client-modified role accepted",
                "Privilege escalation",
                "Role from server session, not request",
              ],
            },
            {
              cellsAr: [
                "كوكي بلا HttpOnly",
                "سرقة جلسة عبر XSS",
                "HttpOnly وSecure وSameSite",
              ],
              cellsEn: [
                "Cookie without HttpOnly",
                "Session theft via XSS",
                "HttpOnly, Secure, SameSite",
              ],
            },
            {
              cellsAr: [
                "سعر معدل يقبل",
                "تلاعب منطق أعمال",
                "السعر يحسب خادميًا دائمًا",
              ],
              cellsEn: [
                "Modified price accepted",
                "Business logic tampering",
                "Price always computed server-side",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: شهادة Burp في ملف مختبر فقط",
            en: "Security: Burp certificate in the lab profile only",
          },
          body: {
            ar: "تثبيت شهادة اعتراض في متصفحك اليومي يضعف تحقق TLS لتصفحك الحقيقي؛ ملف منفصل للمختبر وحده.",
            en: "Installing an intercepting certificate in your daily browser weakens TLS verification for real browsing; a separate lab-only profile.",
          },
        },
      },
      {
        title: {
          ar: "Gobuster وNikto: مسارات وإعدادات مكشوفة",
          en: "Gobuster and Nikto: exposed paths and configuration",
        },
        paragraphs: {
          ar: [
            "شغّل Gobuster على تطبيقك المحلي بقاموس أسماء شائعة وامتدادات مناسبة لتقنيته، وراقب رموز الاستجابة وأحجامها. مسار 403 موجود وممنوع قد يكشف بنية إدارية، وملف نسخ احتياطي 200 تسريب كامل. راجع كل نتيجة يدويًا: هل يجب أن يراها غريب؟ احذف الفائض، احمِ الإداري بمصادقة متعددة وقيود شبكية، وأعد الفحص.",
            "Nikto على خادم مختبرك يعطي قائمة فحوص إعدادات: ترويسات أمان ناقصة، طرق HTTP خطرة مفعلة، ملفات افتراضية. فرزها بتحقق يدوي لأن الإيجابيات الكاذبة شائعة، ورتب بالإصلاح: ترويسات CSP وHSTS وX-Content-Type-Options، تعطيل طرق لا حاجة لها، حذف صفحات افتراضية. أعد Nikto بعد الإصلاح وقارن القائمتين في تقريرك.",
          ],
          en: [
            "Run Gobuster on your local app with a common-names dictionary and extensions fitting its technology, watching response codes and sizes. A 403 path exists and is forbidden, possibly revealing admin structure; a 200 backup file is a full leak. Review each result manually: should a stranger see it? Delete surplus, protect admin with MFA and network restrictions, and rescan.",
            "Nikto on your lab server gives a configuration checklist: missing security headers, dangerous HTTP methods enabled, default files. Triage with manual verification because false positives are common, and order fixes: CSP, HSTS, and X-Content-Type-Options headers, disabling unneeded methods, deleting default pages. Rerun Nikto after fixes and compare both lists in your report.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# اكتشاف مسار وفحص إعدادات على تطبيق مختبرك محلي فقط\ngobuster dir -u http://192.168.56.20:3000/ -w /usr/share/wordlists/dirb/common.txt\nnikto -h http://192.168.56.20:3000/\n# Manually verify every finding; fix; rerun both; compare",
          explanation: {
            ar: "اكتشاف مسارات وفحص إعدادات هدفك المحلي مع تحقق يدوي لكل ملاحظة.",
            en: "Path discovery and configuration checking of your local target with manual verification per finding.",
          },
          expectedOutput: "gobuster",
        },
        table: {
          title: {
            ar: "قرار: نتيجة اكتشاف ومعالجتها",
            en: "Decision: discovery result and its treatment",
          },
          headers: {
            ar: ["النتيجة", "المعنى", "المعالجة"],
            en: ["Result", "Meaning", "Treatment"],
          },
          rows: [
            {
              cellsAr: [
                "/admin 200 بلا دخول",
                "لوحة مكشوفة",
                "مصادقة متعددة وقيود شبكية فورًا",
              ],
              cellsEn: [
                "/admin 200 no login",
                "Exposed panel",
                "MFA and network restrictions immediately",
              ],
            },
            {
              cellsAr: [
                "backup.zip 200",
                "تسريب ملفات كامل",
                "حذف وتدوير أسرار محتملة",
              ],
              cellsEn: [
                "backup.zip 200",
                "Full file leak",
                "Delete and rotate possible secrets",
              ],
            },
            {
              cellsAr: [
                "مسار 403 إداري",
                "موجود وممنوع",
                "تحقق حماية وإخفاء بنية قدر الإمكان",
              ],
              cellsEn: [
                "Admin 403 path",
                "Exists and forbidden",
                "Verify protection, reduce structure exposure",
              ],
            },
            {
              cellsAr: [
                "ترويسات ناقصة Nikto",
                "حماية متصفح أضعف",
                "إضافة CSP وHSTS وغيرها واختبار",
              ],
              cellsEn: [
                "Nikto missing headers",
                "Weaker browser protection",
                "Add CSP, HSTS, etc., and test",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضجيج الفحص يحتاج تنسيقًا",
            en: "Warning: scan noise needs coordination",
          },
          body: {
            ar: "Gobuster وNikto طلبات كثيفة تسجل وتنبه؛ في أي عمل مصرح لاحقًا نسّق التوقيت والمعدل مع صاحب النظام.",
            en: "Gobuster and Nikto are heavy requests that log and alert; in any later authorized work coordinate timing and rate with the system owner.",
          },
        },
      },
      {
        title: {
          ar: "John وHashcat وHydra: تدقيق قوتك لا سرقة غيرك",
          en: "John, Hashcat, Hydra: auditing your strength, not stealing others'",
        },
        paragraphs: {
          ar: [
            "ولّد تجزئات اختبار بنفسك من كلمات متفاوتة القوة، ثم شغّل John بقاموس شائع وHashcat بوضع مناسب لنوع التجزئة، وقس زمن سقوط كل كلمة. كلمة قاموسية قصيرة تسقط بثوانٍ، عبارة طويلة فريدة تصمد، وتجزئة بطيئة مملحة كـbcrypt تبطئ كل محاولة بمراتب. الدرس قرار سياسة: طول وفرادى ومدير كلمات مرور ومصادقة متعددة وتجزئة بطيئة في الخادم.",
            "Hydra على حساب مختبرك وحده يثبت غياب حد المحاولات بعدد صغير موثق من المحاولات الخاطئة على حسابك التجريبي. الإصلاح: حد معدل وقفل تدريجي متصاعد وتنبيه ومصادقة متعددة، ثم إعادة الاختبار نفسه لإثبات القفل. لا حسابات حقيقية ولا قوائم مسربة ولا تجاوز قفل في تدريبنا؛ الهدف إثبات دفاع لا كسر باب غيرك.",
          ],
          en: [
            "Generate test hashes yourself from passwords of varying strength, then run John with a common dictionary and Hashcat in the mode fitting the hash type, timing each password's fall. A short dictionary word falls in seconds, a long unique passphrase stands, and slow salted hashing like bcrypt slows every attempt by orders of magnitude. The lesson is a policy decision: length, uniqueness, password manager, MFA, and slow server-side hashing.",
            "Hydra on your lab account alone proves missing attempt limits with a small documented number of wrong attempts on your test account. The fix: rate limiting, progressive escalating lockout, alerting, and MFA, then repeating the same test to prove lockout. No real accounts, no leaked lists, no lockout bypass in our training; the goal is proving defense, not breaking someone else's door.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# دقّق تجزئات ولّدتها من كلمات مرور اختبار فقط\njohn --wordlist=/usr/share/wordlists/rockyou.txt lab-hashes.txt\njohn --show lab-hashes.txt\n# قارن: كلمة ضعيفة سقطت في ثوانٍ؛ عبارة مرور طويلة صمدت.\n# Policy fix: length + uniqueness + manager + MFA + slow salted hashing",
          explanation: {
            ar: "تدقيق تجزئات مولدة ذاتيًا لقياس قوة كلمات الاختبار وسياسة الدفاع.",
            en: "Auditing self-generated hashes to measure test password strength and defense policy.",
          },
          expectedOutput: "john",
        },
        table: {
          title: {
            ar: "قرار: نتيجة تدقيق كلمة مرور وسياسة",
            en: "Decision: password audit result and policy",
          },
          headers: {
            ar: ["النتيجة", "المعنى", "السياسة"],
            en: ["Result", "Meaning", "Policy"],
          },
          rows: [
            {
              cellsAr: [
                "كلمة قاموسية سقطت بثوانٍ",
                "قوة غير كافية",
                "عبارة طويلة فريدة ومدير كلمات",
              ],
              cellsEn: [
                "Dictionary word fell in seconds",
                "Insufficient strength",
                "Long unique passphrase and manager",
              ],
            },
            {
              cellsAr: [
                "تجزئة سريعة بلا ملح",
                "تخمين رخيص جماعي",
                "Argon2id أو bcrypt بملح لكل مستخدم",
              ],
              cellsEn: [
                "Fast unsalted hashing",
                "Cheap mass guessing",
                "Argon2id or bcrypt, per-user salt",
              ],
            },
            {
              cellsAr: [
                "دخول بلا حد محاولات",
                "تخمين متصل مفتوح",
                "حد معدل وقفل تدريجي وتنبيه",
              ],
              cellsEn: [
                "Login without attempt limit",
                "Open online guessing",
                "Rate limit, progressive lockout, alerting",
              ],
            },
            {
              cellsAr: [
                "كلمة واحدة لكل الحسابات",
                "تسريب واحد يفتح الكل",
                "فرادى كاملة ومصادقة متعددة",
              ],
              cellsEn: [
                "One password everywhere",
                "One leak opens everything",
                "Full uniqueness and MFA",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تجزئات مسربة حقيقية في التدريب",
            en: "Security: no real leaked hashes in training",
          },
          body: {
            ar: "تدريبنا على تجزئات ولّدتها بنفسك وحساب مختبرك فقط؛ بيانات مسربة لأشخاص حقيقيين ليست مادة تعليمية عندنا.",
            en: "Our training uses hashes you generated yourself and your lab account only; leaked real people's data is not teaching material here.",
          },
        },
      },

      {
        title: {
          ar: "قراءة مخرجات Gobuster وNikto وJohn حرفيًا على أهداف محلية",
          en: "Reading literal Gobuster, Nikto, and John output on local targets",
        },
        paragraphs: {
          ar: [
            "ثلاث أدوات وثلاث قراءات على تطبيق مختبرك وتجزئات ولّدتها بنفسك. (1) Gobuster يعيد مسارًا وحالة وحجمًا: 200 لمسار موجود، و301 لتحويل، و403 لموجود ممنوع — وكلها فرضيات تتحقق منها يدويًا بحساب اختبار، فمسار إدارة ظاهر ليس ثغرة إن فرض الخادم مصادقة وتفويضًا وMFA. (2) Nikto يعيد ملاحظات إعداد بسطر لكل ملاحظة ومرجعها؛ عاملها كقائمة تحقق لا أحكامًا، فبعضها إيجابيات كاذبة يثبتها فحصك اليدوي. (3) John على تجزئة كلمة اختبار ضعيفة يعيد الكلمة وزمن السقوط؛ الرقم الذي يهمك هو الزمن، وبه تبرر سياسة عبارة مرور طويلة ومدير كلمات مرور وتجزئة بطيئة بملح.",
            "الضجيج جزء من الدرس: هذه الأدوات صاخبة في السجلات عمدًا، فنسّق نافذة اختبارك وعلّم جلستك في دفترك حتى يميز المدافع فحصك المصرح من نشاط مجهول. لا توجه أيًا منها لهدف خارج تصريحك المكتوب، ولا تدخل تجزئات مسربة حقيقية في تدريبك أبدًا.",
          ],
          en: [
            "Three tools, three readings, on your lab application and hashes you generated yourself. (1) Gobuster returns path, status, and size: 200 for an existing path, 301 for a redirect, 403 for existing-but-forbidden — all hypotheses you verify manually with a test account, since a visible admin path is no flaw if the server enforces authentication, authorization, and MFA. (2) Nikto returns configuration observations, one line each with its reference; treat them as a checklist, not verdicts, because some are false positives your manual check proves. (3) John on a weak test-password hash returns the word and time-to-fall; the number that matters is the time, and with it you justify a long-passphrase, password-manager, slow-salted-hashing policy.",
            "Noise is part of the lesson: these tools are deliberately loud in logs, so coordinate your testing window and mark your session in your notebook so a defender can tell your authorized scan from unknown activity. Never point any of them at a target outside your written authorization, and never bring real leaked hashes into your training.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "$ gobuster dir -u http://192.168.56.20:3000/ -w /usr/share/wordlists/dirb/common.txt -q\n/admin                (Status: 403) [Size: 146]\n/login                (Status: 200) [Size: 5210]\n/robots.txt           (Status: 200) [Size: 118]\n$ nikto -h http://192.168.56.20:3000/ -Tuning x 2>/dev/null | head -n 4\n+ Server: Express\n+ The anti-clickjacking X-Frame-Options header is not present.\n+ The X-Content-Type-Options header is not set.\n$ john --show lab-hashes.txt\nlabuser1:Sunshine1\n1 password hash cracked, 0 left\n# Verify each line manually; fix server-side; rerun; compare.",
          explanation: {
            ar: "حالة وحجم لكل مسار، ملاحظة لكل سطر Nikto، وكلمة اختبار ساقطة بزمنها — كلها على أهدافك المحلية فقط.",
            en: "Status and size per path, one observation per Nikto line, and a fallen test password with its time — all on your local targets only.",
          },
          expectedOutput: "/admin                (Status: 403)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: Burp يعترض تصفحك الحقيقي بلا نطاق",
          en: "Mistake: Burp intercepting your real browsing without scope",
        },
        body: {
          ar: "ملف متصفح منفصل ونطاق هدف محلي فقط وشهادة في ملف المختبر وحده.",
          en: "Separate browser profile, local target scope only, certificate in the lab profile alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق كل ملاحظة Nikto دون تحقق",
          en: "Mistake: believing every Nikto finding without verification",
        },
        body: {
          ar: "إيجابيات كاذبة شائعة؛ تحقق يدوي ثم إصلاح ثم إعادة فحص.",
          en: "False positives are common; manual verification, then fix, then rescan.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: Hydra أو John على حسابات وتجزئات غيرك",
          en: "Mistake: Hydra or John on others' accounts and hashes",
        },
        body: {
          ar: "حساب مختبرك وتجزئاتك المولدة فقط؛ غير ذلك تجاوز لا تدقيق.",
          en: "Your lab account and self-generated hashes only; anything else is violation, not auditing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تفويض كائنات عبر Burp",
          en: "Exercise: object authorization via Burp",
        },
        prompt: {
          ar: "بحسابَي اختبار على تطبيقك المحلي، عدّل معرف كائن في Repeater ووثّق حكم الخادم.",
          en: "With two test accounts on your local app, modify an object ID in Repeater and document the server's verdict.",
        },
        requirements: {
          ar: [
            "طلب أصلي وطلب معدل محفوظان منقّيان",
            "استجابة خادم موثقة قبولًا أو رفضًا",
            "إصلاح خادمي مقترح أو منفذ وإعادة اختبار",
          ],
          en: [
            "Original and modified requests saved sanitized",
            "Documented server response, accept or reject",
            "Server-side fix proposed or done, retested",
          ],
        },
        hint: {
          ar: "غيّر معرفًا واحدًا فقط وابقَ داخل حسابات اختبارك.",
          en: "Change one ID only and stay inside your test accounts.",
        },
        solution: {
          language: "bash",
          code: "# دفتر: معرّف كائن حساب A -> أعد تشغيل كحساب B -> حكم خادم\ncat > burp-idor.md <<'EOF'\nApp: local lab target, scope set, separate profile\nTest: object id changed in Repeater (one change)\nVerdict: 403 expected / 200 finding -> server ownership check fix\nRetest after fix: recorded\nEOF\ncat burp-idor.md",
          explanation: {
            ar: "توثيق فرضية وتغيير واحد وحكم خادم وإعادة اختبار بعد إصلاح.",
            en: "Documenting hypothesis, one change, server verdict, and post-fix retest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: زمن سقوط كلمة اختبار",
          en: "Exercise: test password fall time",
        },
        prompt: {
          ar: "ولّد تجزئات اختبار متفاوتة القوة ودققها بـJohn وقارن الأزمنة واكتب سياسة.",
          en: "Generate test hashes of varying strength, audit with John, compare times, and write a policy.",
        },
        requirements: {
          ar: [
            "تجزئات مولدة ذاتيًا موثقة النوع",
            "زمن سقوط أو صمود لكل كلمة اختبار",
            "سياسة طول وفرادى ومصادقة متعددة مكتوبة",
          ],
          en: [
            "Self-generated hashes with documented type",
            "Fall or stand time per test password",
            "Written length, uniqueness, MFA policy",
          ],
        },
        hint: {
          ar: "لا تستخدم كلمة مرور حقيقية لك أو لغيرك في التوليد.",
          en: "Never use a real password of yours or anyone's in generation.",
        },
        solution: {
          language: "bash",
          code: "john --wordlist=/usr/share/wordlists/rockyou.txt lab-hashes.txt\njohn --show lab-hashes.txt\n# Record fall times; write policy: passphrase + manager + MFA",
          explanation: {
            ar: "قياس زمني يحول نصيحة كلمة قوية إلى قرار سياسة مقنع.",
            en: "Timed measurement turns strong-password advice into a convincing policy decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Burp بنطاق محلي وملف منفصل: فرضية واحدة وتغيير واحد وإعادة مقارنة.",
      "Gobuster وNikto اكتشاف فرضيات يتحقق يدويًا ويصلح ويعاد فحصه.",
      "John وHashcat وHydra لتدقيق قوتك وحساب مختبرك وتجزئاتك فقط.",
      "كل أداة تنتهي بإصلاح موثق وإعادة فحص تثبت الإغلاق.",
    ],
    takeawaysEn: [
      "Burp with local scope and separate profile: one hypothesis, one change, replay comparison.",
      "Gobuster and Nikto discover hypotheses verified manually, fixed, and rescanned.",
      "John, Hashcat, Hydra audit your strength, lab account, and hashes only.",
      "Every tool ends in a documented fix and rescan proving closure.",
    ],
    glossary: [
      {
        term: "وكيل اعتراض (Intercepting Proxy)",
        definition: {
          ar: "وسيط يرى طلبات المتصفح ويوقفها للتعديل وإعادة الإرسال.",
          en: "An intermediary seeing browser requests, pausing them for modification and replay.",
        },
      },
      {
        term: "اكتشاف مسارات (Path Discovery)",
        definition: {
          ar: "تجربة أسماء شائعة لاكتشاف صفحات وملفات تطبيق.",
          en: "Trying common names to discover app pages and files.",
        },
      },
      {
        term: "تجزئة بطيئة مملحة (Slow Salted Hashing)",
        definition: {
          ar: "تجزئة كلمات مرور مصممة لإبطاء التخمين بملح لكل مستخدم.",
          en: "Password hashing designed to slow guessing with per-user salt.",
        },
      },
      {
        term: "حد معدل (Rate Limiting)",
        definition: {
          ar: "تقييد عدد المحاولات في زمن محدد لمنع التخمين المتصل.",
          en: "Restricting attempt count in a time window to prevent online guessing.",
        },
      },
      {
        term: "إيجابية كاذبة (False Positive)",
        definition: {
          ar: "ملاحظة أداة لا تثبت عند التحقق اليدوي.",
          en: "A tool finding that manual verification does not confirm.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# دورة دفاعية أداة-لإصلاح\ncycle = [("Burp IDOR", "server ownership check"), ("Gobuster /admin", "MFA + network restriction"),\n         ("Nikto headers", "CSP/HSTS"), ("John weak word", "passphrase + manager + MFA"),\n         ("Hydra no limit", "rate limit + progressive lockout")]\nfor finding, fix in cycle:\n    print(finding, "->", fix, "-> rescan")',
    quiz: [
      {
        questionAr:
          "عدّلت معرف كائن في Burp فعرض تطبيقك المحلي بيانات حساب اختبار آخر. الإصلاح الصحيح؟",
        questionEn:
          "You modified an object ID in Burp and your local app showed another test account's data. Correct fix?",
        optionsAr: [
          "إخفاء المعرف من الواجهة",
          "فحص ملكية وصلاحية في الخادم لكل طلب",
          "تشفير المعرف فقط",
          "حذف حساب الاختبار",
        ],
        optionsEn: [
          "Hide the ID from the interface",
          "Server-side ownership and authorization check per request",
          "Only encrypt the ID",
          "Delete the test account",
        ],
        answer: 1,
        explanationAr:
          "التفويض قرار خادم لكل طلب؛ إخفاء الواجهة أو تشفير المعرف لا يمنع طلبًا معدلًا.",
        explanationEn:
          "Authorization is a server decision per request; hiding UI or encrypting IDs does not stop a modified request.",
      },
      {
        questionAr: "Gobuster وجد backup.zip برمز 200 على تطبيقك. أول معالجة؟",
        questionEn:
          "Gobuster found backup.zip with 200 on your app. First treatment?",
        optionsAr: [
          "تركه إن لم يعرف أحد رابطه",
          "تغيير اسمه فقط",
          "حذفه فورًا ومراجعة ما حوى وتدوير أسرار محتملة وإعادة فحص",
          "نقله لمسار أعمق",
        ],
        optionsEn: [
          "Leave it if nobody knows its link",
          "Only rename it",
          "Delete immediately, review contents, rotate possible secrets, rescan",
          "Move it to a deeper path",
        ],
        answer: 2,
        explanationAr:
          "ملف مكشوف قابل للتنزيل تسريب قائم؛ الحذف وتدوير الأسرار وإعادة الفحص إغلاقه.",
        explanationEn:
          "An exposed downloadable file is an active leak; deletion, secret rotation, and rescan close it.",
      },
      {
        questionAr:
          "كلمة اختبار قاموسية سقطت بـJohn في ثوانٍ من تجزئتك المولدة. قرار السياسة؟",
        questionEn:
          "A dictionary test password fell to John in seconds from your generated hash. Policy decision?",
        optionsAr: [
          "إضافة رقم في آخرها يكفي",
          "تغييرها شهريًا فقط",
          "إخفاء التجزئة أفضل",
          "عبارة طويلة فريدة ومدير كلمات مرور ومصادقة متعددة وتجزئة بطيئة خادمية",
        ],
        optionsEn: [
          "Adding a digit suffices",
          "Monthly change only",
          "Hiding the hash better",
          "Long unique passphrase, password manager, MFA, slow server-side hashing",
        ],
        answer: 3,
        explanationAr:
          "الطول والفرادى والمصادقة المتعددة وبطء التجزئة منظومة؛ حيلة سطحية لا تصمد لقاموس.",
        explanationEn:
          "Length, uniqueness, MFA, and slow hashing are a system; a surface trick does not withstand a dictionary.",
      },
      {
        questionAr: "Hydra أثبت دخولًا بلا حد على حساب مختبرك. الإصلاح المكتمل؟",
        questionEn:
          "Hydra proved unlimited login on your lab account. Complete fix?",
        optionsAr: [
          "حد معدل وقفل تدريجي وتنبيه ومصادقة متعددة ثم إعادة اختبار تثبت القفل",
          "كلمة مرور أطول فقط",
          "إخفاء صفحة الدخول",
          "حذف حساب المختبر",
        ],
        optionsEn: [
          "Rate limiting, progressive lockout, alerting, MFA, then retest proving lockout",
          "Longer password only",
          "Hide the login page",
          "Delete the lab account",
        ],
        answer: 0,
        explanationAr:
          "الدفاع طبقات وإثبات بعدي؛ طول الكلمة وحده لا يوقف تخمينًا متصلًا مفتوحًا.",
        explanationEn:
          "Defense is layers plus after-proof; password length alone does not stop open online guessing.",
      },
    ],
  },
  {
    slug: "social-engineering-foundations",
    titleAr:
      "الهندسة الاجتماعية عمليًا (Social Engineering): أنواعها ومبادئها النفسية ودفاع التحقق",
    titleEn:
      "Social engineering in practice: types, psychological principles, and verification defense",
    summaryAr:
      "نفهم الهندسة الاجتماعية (Social Engineering) كمهاجمة لقرار الإنسان لا جهازه: تصيد بريدي ورسائلي وصوتي، ذريعة كاذبة، طُعم، ملاحقة دخول، وانتحال صوت وصورة بالذكاء الاصطناعي، مع مبادئ الإلحاح والسلطة والخوف والطمع والفضول — ونتدرب دفاعيًا على سيناريوهات منظمة وهمية وقاعدة تحقق بقناة ثانية لا تنكسر، دون خداع أي شخص حقيقي.",
    summaryEn:
      "We understand social engineering as attacking human decision, not the device: email, message, and voice phishing, false pretexts, baiting, tailgating, and AI voice and video impersonation, with principles of urgency, authority, fear, greed, and curiosity — training defensively on fictional-organization scenarios and an unbreakable second-channel verification rule, without deceiving any real person.",
    duration: "70 دقيقة",
    source: "https://www.cisa.gov/phishing",
    prerequisitesAr: [
      "أساسيات تصيد من مدخل الأمن السيبراني ومحاكاة توعية أخلاقية.",
      "منظمة وهمية وشخصيات مصنوعة للتدريب فقط.",
      "قاعدة صلبة: لا خداع أشخاص حقيقيين في أي تمرين.",
    ],
    prerequisitesEn: [
      "Phishing basics from cybersecurity foundations and ethical awareness simulation.",
      "A fictional organization and made-up characters for training only.",
      "A hard rule: never deceive real people in any exercise.",
    ],
    objectivesAr: [
      "تصنيف أنواع الهندسة الاجتماعية: تصيد وذريعة وطُعم وملاحقة وانتحال.",
      "كشف المبادئ النفسية المستغلة في رسالة أو مكالمة مشبوهة.",
      "تحليل سيناريو وهمي بعلامات تقنية وسياقية وإجرائية.",
      "تطبيق قاعدة التحقق بقناة ثانية على طلبات مال وبيانات وأكواد.",
      "تصميم دفاع منظمة: إجراءات ومصادقة وإبلاغ بلا خوف.",
    ],
    objectivesEn: [
      "Classify social engineering types: phishing, pretexting, baiting, tailgating, impersonation.",
      "Spot psychological principles exploited in a suspicious message or call.",
      "Analyze a fictional scenario by technical, contextual, and procedural signs.",
      "Apply second-channel verification to money, data, and code requests.",
      "Design organizational defense: procedures, authentication, fearless reporting.",
    ],
    explanationAr: [
      "الهندسة الاجتماعية (Social Engineering) استغلال ثقة الإنسان وإجراءاته بدل ثغرة برمجية: رسالة تبدو من مدير تطلب تحويلًا عاجلًا، مكالمة تنتحل بنكًا تطلب رمزًا، وحدة USB ملقاة بعنوان رواتب، شخص يلحق موظفًا عبر باب مقيد. جدار ناري متقن لا يوقف قرارًا بشريًا مخدوعًا؛ لذلك الدفاع إجراء تحقق ثابت وتقنية مصادقة قوية وثقافة إبلاغ، لا ذكاء فردي متقلب تحت ضغط.",
      "الأنواع خريطة تعرف: تصيد (Phishing) بريد جماعي، تصيد موجه (Spear Phishing) لشخص أو دور بعينه، تصيد رسائلي (Smishing) وصوتي (Vishing)، ذريعة كاذبة (Pretexting) قصة مقنعة لطلب معلومة، طُعم (Baiting) وسيط أو عرض مغرٍ، ملاحقة (Tailgating) دخول فيزيائي خلف مصرح، وانتحال (Impersonation) هوية سلطة أو دعم تقني. الذكاء الاصطناعي التوليدي أزال أخطاء اللغة وكلّف استنساخ صوت ثوانٍ، فلم تعد سلامة الأسلوب دليل صدق.",
      "المبادئ النفسية محركات متكررة: إلحاح يمنع التفكير، سلطة تمنع المساءلة، خوف يدفع لطاعة فورية، طمع يعمي عن المخاطرة، فضول يدفع للنقر، ومساعدة اجتماعية تستغل لطفك. تسمية المبدأ أثناء الموقف تكسر سحره: حين تشعر بضغط غير معتاد لتصرف فوري خارج الإجراء، فالضغط نفسه علامة الخطر الأولى. المهاجم يصمم شعورًا؛ المدافع يرد بإجراء بارد مكتوب.",
      "قاعدة الدفاع الذهبية: أي طلب مال أو بيانات أو رمز أو تغيير حساب دفع يتحقق منه بقناة ثانية معروفة مسبقًا — اتصال برقم محفوظ، تطبيق رسمي، سؤال مباشر لصاحب الطلب — لا ببيانات تواصل داخل الرسالة المشبوهة نفسها. لا رمز يشارك مع أي متصل مهما ادعى، ولا تحويل يستثنى من موافقة ثانية مهما علت سلطة الطالب الظاهرة. الإجراء الذي ينكسر أمام مدير مزعوم ليس إجراءً؛ صمم دفاعك ليحمي الموظف من ضغط السلطة نفسها.",
    ],
    explanationEn: [
      "Social engineering exploits human trust and procedures instead of a software flaw: a message seemingly from a manager requesting an urgent transfer, a call impersonating a bank asking for a code, a dropped USB labeled salaries, a person following an employee through a restricted door. A perfect firewall does not stop a deceived human decision; therefore defense is a fixed verification procedure, strong authentication technology, and a reporting culture, not fluctuating individual cleverness under pressure.",
      "Types form a recognition map: phishing mass email, spear phishing aimed at a person or role, smishing by message and vishing by voice, pretexting a convincing story to extract information, baiting a tempting medium or offer, tailgating physical entry behind an authorized person, and impersonation of authority or IT support. Generative AI removed language errors and made voice cloning cost seconds, so polished style is no longer proof of truth.",
      "Psychological principles are recurring engines: urgency preventing thought, authority preventing questioning, fear driving immediate obedience, greed blinding to risk, curiosity driving clicks, and social helpfulness exploiting your kindness. Naming the principle during the moment breaks its spell: when you feel unusual pressure for immediate action outside procedure, the pressure itself is the first danger sign. The attacker designs a feeling; the defender answers with a cold written procedure.",
      "The golden defense rule: any request for money, data, a code, or payment-account change is verified via a pre-known second channel — calling a saved number, the official app, asking the requester directly — never via contact details inside the suspicious message itself. No code is shared with any caller whatever they claim, and no transfer is exempt from second approval however high the apparent requester's authority. A procedure that breaks before a claimed manager is not a procedure; design defense protecting the employee from authority pressure itself.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة الأنواع: تعرف على الهجوم من شكله",
          en: "Type map: recognize the attack by its shape",
        },
        paragraphs: {
          ar: [
            "درّب عينك على سيناريوهات وهمية مصنفة: بريد تصيد جماعي بعرض جائزة، رسالة نصية عن طرد محتجز، مكالمة دعم تقني تدعي فيروسًا وتطلب وصولًا عن بعد، ذريعة مدقق جديد يطلب كشف رواتب، وحدة تخزين بعنوان سري، وزائر يلحق موظفًا بباب. لكل سيناريو سمِّ النوع والمبدأ النفسي والطلب الحساس والإجراء الدفاعي الصحيح قبل أي نقر أو رد.",
            "الانتحال الحديث أخطر: صوت مستنسخ لقريب يطلب مالًا عاجلًا، اجتماع فيديو مزيف بوجوه تنفيذيين، رسالة بلا أي خطأ لغوي. علامات الشكل تضعف، فتنتقل الحماية للإجراء: كلمة سر عائلية للطوارئ، تحقق بقناة ثانية، وموافقة ثانية للتحويلات. من يبني دفاعه على كشف التزييف بعينه يخسر سباق التزييف؛ من يبنيه على إجراء لا يحتاج كشفًا.",
          ],
          en: [
            "Train your eye on classified fictional scenarios: mass phishing email with a prize offer, a text about a held parcel, an IT support call claiming a virus and requesting remote access, a new-auditor pretext requesting a payroll sheet, a storage device labeled secret, and a visitor tailgating an employee through a door. For each scenario name the type, psychological principle, sensitive request, and correct defensive procedure before any click or reply.",
            "Modern impersonation is more dangerous: a cloned relative's voice requesting urgent money, a fake video meeting with executive faces, a message with zero language errors. Shape signs weaken, so protection moves to procedure: a family emergency code word, second-channel verification, and second approval for transfers. Whoever builds defense on spotting fakes by eye loses the forgery race; whoever builds it on procedure needs no spotting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تمرين تصنيف سيناريو خيالي (بيانات تدريب فقط)\ncat > se-scenarios.md <<'EOF'\n1) Prize email        -> Phishing      -> greed+curiosity -> report, no click\n2) Parcel text        -> Smishing      -> urgency          -> official app check\n3) Bank call for code -> Vishing       -> fear+authority   -> hang up, call saved number\n4) Dropped USB        -> Baiting       -> curiosity        -> hand to IT, never plug\n5) Door follower      -> Tailgating    -> helpfulness      -> polite challenge, badge rule\nEOF\ncat se-scenarios.md",
          explanation: {
            ar: "تصنيف سيناريوهات وهمية بنوع ومبدأ وإجراء دفاعي لكل منها.",
            en: "Classifying fictional scenarios by type, principle, and defensive procedure each.",
          },
          expectedOutput: "se-scenarios",
        },
        table: {
          title: {
            ar: "قرار: نوع الهجوم ودفاعه الإجرائي",
            en: "Decision: attack type and procedural defense",
          },
          headers: {
            ar: ["النوع", "المبدأ الغالب", "الدفاع"],
            en: ["Type", "Dominant principle", "Defense"],
          },
          rows: [
            {
              cellsAr: [
                "تصيد بريدي ورسائلي",
                "إلحاح وطمع وخوف",
                "إبلاغ وتحقق بتطبيق رسمي",
              ],
              cellsEn: [
                "Email/message phishing",
                "Urgency, greed, fear",
                "Report; verify in official app",
              ],
            },
            {
              cellsAr: [
                "تصيد صوتي وانتحال",
                "سلطة وخوف",
                "إغلاق واتصال برقم محفوظ",
              ],
              cellsEn: [
                "Vishing and impersonation",
                "Authority and fear",
                "Hang up; call saved number",
              ],
            },
            {
              cellsAr: [
                "ذريعة كاذبة",
                "مساعدة وثقة مهنية",
                "تحقق هوية وإجراء طلب رسمي",
              ],
              cellsEn: [
                "Pretexting",
                "Helpfulness, professional trust",
                "Identity verification, official request procedure",
              ],
            },
            {
              cellsAr: [
                "طُعم وملاحقة",
                "فضول ولطف اجتماعي",
                "تسليم تقنية معلومات وبطاقة دخول بلا استثناء",
              ],
              cellsEn: [
                "Baiting and tailgating",
                "Curiosity, social kindness",
                "Hand to IT; badge rule without exception",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سلامة اللغة لم تعد علامة صدق",
            en: "Note: polished language is no longer a truth sign",
          },
          body: {
            ar: "الذكاء الاصطناعي يكتب بلا أخطاء ويستنسخ أصواتًا؛ الإجراء وحده يفرق الحقيقي من المزيف.",
            en: "AI writes error-free and clones voices; procedure alone separates real from fake.",
          },
        },
      },
      {
        title: {
          ar: "تحليل رسالة مشبوهة بثلاث عدسات",
          en: "Analyzing a suspicious message through three lenses",
        },
        paragraphs: {
          ar: [
            "حلل بثلاث عدسات: تقنية — عنوان مرسل كامل لا اسم عرض، نطاق حرفًا بحرف، وجهة رابط عند التمرير دون نقر، مرفق غير متوقع؛ سياقية — طلب غير معتاد، توقيت ضاغط، سرية مفروضة تمنع سؤال الزملاء؛ إجرائية — هل يكسر الطلب إجراءً معروفًا كموافقة ثانية أو قناة رسمية؟ عدسة واحدة قد تخدع، واجتماع عدستين إنذار قوي، وكسر إجراء وحده يكفي للإيقاف والتحقق.",
            "لا تحقق بالنقر أو الرد أو الاتصال ببيانات الرسالة؛ ذلك يدخلك ملعب المهاجم. افتح التطبيق الرسمي بنفسك، اتصل برقم محفوظ، اسأل صاحب الطلب مباشرة، وأبلغ قناة الأمن بزر إبلاغ أو عنوان مخصص مع إرفاق الرسالة الأصلية. الإبلاغ السريع حتى عند الشك خدمة دفاعية؛ منظمة تعاقب البلاغ الخاطئ تعلّم الصمت وتخسر إنذارها المبكر.",
          ],
          en: [
            "Analyze through three lenses: technical — full sender address not display name, domain letter by letter, link destination on hover without clicking, unexpected attachment; contextual — unusual request, pressuring timing, imposed secrecy preventing asking colleagues; procedural — does the request break a known procedure like second approval or official channel? One lens can deceive, two together are a strong alarm, and breaking procedure alone suffices to stop and verify.",
            "Never verify by clicking, replying, or calling the message's own details; that enters the attacker's field. Open the official app yourself, call a saved number, ask the requester directly, and report to the security channel with a report button or dedicated address attaching the original message. Fast reporting even when unsure is a defensive service; an organization punishing false reports teaches silence and loses its early warning.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحليل ثلاث عدسات لرسالة تدريب خيالية\ncat > se-analysis.md <<'EOF'\nTechnical: sender domain lookalike, link host differs, unexpected archive\nContextual: urgent secrecy, unusual payment change, pressure not to ask\nProcedural: breaks second-approval rule -> STOP\nAction: verify via saved number + official app, report original, no click\nEOF\ncat se-analysis.md",
          explanation: {
            ar: "تحليل ثلاثي العدسات لرسالة تدريبية وهمية ينتهي بإيقاف وتحقق وإبلاغ.",
            en: "Three-lens analysis of a fictional training message ending in stop, verify, report.",
          },
          expectedOutput: "se-analysis",
        },
        table: {
          title: {
            ar: "قرار: علامة وعدستها وحكمها",
            en: "Decision: sign, lens, and verdict",
          },
          headers: {
            ar: ["العلامة", "العدسة", "الحكم"],
            en: ["Sign", "Lens", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["نطاق مرسل مشابه حرفيًا", "تقنية", "شبهة قوية، لا نقر"],
              cellsEn: [
                "Lookalike sender domain",
                "Technical",
                "Strong suspicion, no click",
              ],
            },
            {
              cellsAr: ["سرية تمنع سؤال الزملاء", "سياقية", "ضغط مصمم، إيقاف"],
              cellsEn: [
                "Secrecy preventing asking colleagues",
                "Contextual",
                "Designed pressure, stop",
              ],
            },
            {
              cellsAr: [
                "طلب يكسر موافقة ثانية",
                "إجرائية",
                "إيقاف وتحقق بقناة ثانية حتمًا",
              ],
              cellsEn: [
                "Request breaks second approval",
                "Procedural",
                "Stop and second-channel verify, mandatory",
              ],
            },
            {
              cellsAr: [
                "لغة سليمة وشعار متقن",
                "شكلية",
                "لا قيمة إثباتية اليوم",
              ],
              cellsEn: [
                "Clean language, perfect logo",
                "Superficial",
                "No proof value today",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا رمز لأي متصل أبدًا",
            en: "Security: no code for any caller, ever",
          },
          body: {
            ar: "بنكك الحقيقي لا يطلب رمز تحققك هاتفيًا؛ من يطلبه مهاجم مهما بدا صوته أو رقمه.",
            en: "Your real bank never asks for your verification code by phone; whoever asks is an attacker, whatever their voice or number seems.",
          },
        },
      },
      {
        title: {
          ar: "دفاع المنظمة: إجراء ومصادقة وثقافة إبلاغ",
          en: "Organizational defense: procedure, authentication, reporting culture",
        },
        paragraphs: {
          ar: [
            "دفاع منظمة وهمية يصمم بطبقات: إجراء تحقق مكتوب لطلبات المال والبيانات وتغيير حسابات الدفع بموافقة ثانية لا يستثنى منها تنفيذي، مصادقة متعددة بمفاتيح مرور مقاومة للتصيد، مرشحات بريد ورسائل، زر إبلاغ بضغطة، تدريب قصير متكرر بسيناريوهات واقعية، ومكافأة إبلاغ سريع. كل طبقة تغطي فشل أخرى؛ إنسان مخدوع يوقفه إجراء، وإجراء منسي تنقذه مصادقة قوية.",
            "قياس الدفاع بمؤشرات سلوكية لا بعدد محاضرات: زمن الإبلاغ عن رسالة مشبوهة، نسبة التحقق بقناة ثانية في تمرين وهمي، وعدد طلبات كسر الإجراء المرفوضة بأدب. راجع الحوادث القريبة بلا لوم لاستخراج درس إجراء، وحدّث التدريب بأنماط جديدة كاستنساخ الصوت. ثقافة بلا خوف أسرع كشفًا من تقنية بلا ثقة.",
          ],
          en: [
            "A fictional organization's defense is layered: a written verification procedure for money, data, and payment-account changes with second approval no executive is exempt from, phishing-resistant passkey MFA, mail and message filters, a one-click report button, short repeated training with realistic scenarios, and rewarding fast reporting. Each layer covers another's failure; a deceived human is stopped by procedure, a forgotten procedure is rescued by strong authentication.",
            "Measure defense by behavioral indicators, not lecture counts: time to report a suspicious message, second-channel verification rate in a fictional exercise, and number of politely refused procedure-breaking requests. Review near-misses without blame to extract a procedure lesson, and update training with new patterns like voice cloning. A fearless culture detects faster than technology without trust.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة طبقات دفاع منظمة خيالية\ncat > se-defense.md <<'EOF'\nProcedure: second approval for money/data/payment changes, no exemptions\nAuth: passkey MFA, especially finance and admin roles\nTech: mail filtering, report button, link protection\nCulture: reward fast reporting, blame-free near-miss reviews\nMeasure: report time, verification rate, refused exceptions\nEOF\ncat se-defense.md",
          explanation: {
            ar: "طبقات دفاع منظمة وهمية بإجراء ومصادقة وتقنية وثقافة وقياس سلوكي.",
            en: "Fictional organization defense layers: procedure, authentication, technology, culture, behavioral measurement.",
          },
          expectedOutput: "se-defense",
        },
        table: {
          title: {
            ar: "قائمة دفاع هندسة اجتماعية لمنظمة",
            en: "Social engineering defense checklist for an organization",
          },
          headers: {
            ar: ["الطبقة", "الضابط", "مؤشر نجاح"],
            en: ["Layer", "Control", "Success indicator"],
          },
          rows: [
            {
              cellsAr: [
                "إجراء",
                "تحقق قناة ثانية وموافقة ثانية",
                "استثناءات مرفوضة موثقة",
              ],
              cellsEn: [
                "Procedure",
                "Second-channel verify, second approval",
                "Documented refused exceptions",
              ],
            },
            {
              cellsAr: [
                "مصادقة",
                "مفاتيح مرور ومصادقة متعددة",
                "حسابات حساسة محمية كاملة",
              ],
              cellsEn: [
                "Authentication",
                "Passkeys and MFA",
                "Sensitive accounts fully protected",
              ],
            },
            {
              cellsAr: ["تقنية", "مرشحات وزر إبلاغ", "زمن إبلاغ متناقص"],
              cellsEn: [
                "Technology",
                "Filters and report button",
                "Shrinking report time",
              ],
            },
            {
              cellsAr: [
                "ثقافة",
                "مكافأة إبلاغ ومراجعة بلا لوم",
                "بلاغات مبكرة متزايدة",
              ],
              cellsEn: [
                "Culture",
                "Reward reporting, blame-free review",
                "Rising early reports",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كلمة سر عائلية لطوارئ الصوت",
            en: "Tip: a family code word for voice emergencies",
          },
          body: {
            ar: "اتفق مع عائلتك على كلمة سر لا تعرفها الرسائل العامة، تطلب عند أي مكالمة طارئة تطلب مالًا أو بيانات.",
            en: "Agree with your family on a code word unknown to public posts, required on any emergency call requesting money or data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: التحقق ببيانات التواصل داخل الرسالة المشبوهة",
          en: "Mistake: verifying via contact details inside the suspicious message",
        },
        body: {
          ar: "ذلك اتصال بالمهاجم نفسه؛ قناة ثانية معروفة مسبقًا فقط.",
          en: "That calls the attacker himself; pre-known second channel only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناء تنفيذي من موافقة ثانية «لأنه المدير»",
          en: "Mistake: exempting an executive from second approval 'because he is the boss'",
        },
        body: {
          ar: "انتحال السلطة يستهدف الاستثناء تحديدًا؛ الإجراء بلا استثناءات يحمي الجميع.",
          en: "Authority impersonation targets the exemption specifically; exceptionless procedure protects everyone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاقبة من وقع أو أبلغ خطأ",
          en: "Mistake: punishing whoever fell or falsely reported",
        },
        body: {
          ar: "العقاب يعلم الإخفاء ويؤخر الاحتواء؛ تدريب وإبلاغ بلا خوف أسرع دفاعًا.",
          en: "Punishment teaches hiding and delays containment; fearless training and reporting defend faster.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف ستة سيناريوهات وهمية",
          en: "Exercise: classify six fictional scenarios",
        },
        prompt: {
          ar: "اكتب ستة سيناريوهات منظمة وهمية وصنف نوعها ومبدأها وإجراءها الدفاعي.",
          en: "Write six fictional-organization scenarios and classify type, principle, and defensive procedure.",
        },
        requirements: {
          ar: [
            "ستة سيناريوهات مصنوعة بالكامل بلا أشخاص حقيقيين",
            "نوع ومبدأ وطلب حساس لكل سيناريو",
            "إجراء تحقق أو إبلاغ صحيح لكل منها",
          ],
          en: [
            "Six wholly made-up scenarios, no real people",
            "Type, principle, sensitive request each",
            "Correct verification or reporting procedure each",
          ],
        },
        hint: {
          ar: "غطِّ تصيدًا وصوتيًا وذريعة وطُعمًا وملاحقة وانتحال صوت.",
          en: "Cover phishing, vishing, pretext, baiting, tailgating, and voice impersonation.",
        },
        solution: {
          language: "bash",
          code: "cat > se-drill.md <<'EOF'\nScenario | Type | Principle | Sensitive ask | Defense\n(fictional) ... | ... | ... | ... | second-channel verify + report\nEOF\ncat se-drill.md",
          explanation: {
            ar: "جدول تصنيف يحول التعرف النظري إلى قرار إجرائي سريع.",
            en: "A classification table turning theoretical recognition into fast procedural decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إجراء تحقق لا ينكسر",
          en: "Exercise: an unbreakable verification procedure",
        },
        prompt: {
          ar: "صمم إجراء تحقق لطلبات تحويل وتغيير حساب دفع في منظمة وهمية واختبره بسيناريو ضغط سلطة.",
          en: "Design a verification procedure for transfers and payment-account changes in a fictional organization and test it with an authority-pressure scenario.",
        },
        requirements: {
          ar: [
            "موافقة ثانية بلا استثناء تنفيذي",
            "قناة ثانية معروفة مسبقًا محددة",
            "سيناريو ضغط وهمي ونتيجة رفض مهذب موثقة",
          ],
          en: [
            "Second approval with no executive exemption",
            "Specified pre-known second channel",
            "Fictional pressure scenario with documented polite refusal",
          ],
        },
        hint: {
          ar: "اكتب نص رفض مهذب يحمي الموظف: الإجراء يلزمني بالتحقق.",
          en: "Write a polite refusal script protecting the employee: procedure requires me to verify.",
        },
        solution: {
          language: "bash",
          code: "cat > verify-procedure.md <<'EOF'\nRule: money/data/payment-change -> second-channel verify + second approval\nNo exemptions, including executives. Codes never shared by phone.\nRefusal script: Procedure requires me to verify via the saved channel.\nReport: one-click button, reward fast reporting.\nEOF\ncat verify-procedure.md",
          explanation: {
            ar: "إجراء مكتوب ونص رفض مهذب يحميان الموظف من ضغط السلطة المنتحلة.",
            en: "A written procedure and polite refusal script protect the employee from impersonated authority pressure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهندسة الاجتماعية تهاجم القرار؛ الدفاع إجراء تحقق ثابت لا حدس.",
      "أنواع ومبادئ معروفة: تسمية الضغط تكسر سحره.",
      "تحقق بقناة ثانية معروفة، ولا رمز لأي متصل، ولا استثناء سلطة.",
      "ثقافة إبلاغ بلا خوف ومصادقة قوية طبقتا دفاع متكاملتان.",
    ],
    takeawaysEn: [
      "Social engineering attacks decision; defense is fixed verification procedure, not intuition.",
      "Known types and principles: naming the pressure breaks its spell.",
      "Verify via a known second channel, no code for any caller, no authority exemption.",
      "Fearless reporting culture and strong authentication are complementary defense layers.",
    ],
    glossary: [
      {
        term: "هندسة اجتماعية (Social Engineering)",
        definition: {
          ar: "استغلال ثقة الإنسان وإجراءاته للوصول أو المعلومة.",
          en: "Exploiting human trust and procedures for access or information.",
        },
      },
      {
        term: "تصيد موجه (Spear Phishing)",
        definition: {
          ar: "تصيد مصمم لشخص أو دور بعينه بمعلومات سياقية.",
          en: "Phishing crafted for a specific person or role with contextual details.",
        },
      },
      {
        term: "ذريعة كاذبة (Pretexting)",
        definition: {
          ar: "قصة مقنعة مختلقة لطلب معلومة أو وصول.",
          en: "A fabricated convincing story to request information or access.",
        },
      },
      {
        term: "ملاحقة دخول (Tailgating)",
        definition: {
          ar: "دخول فيزيائي خلف شخص مصرح دون بطاقة.",
          en: "Physical entry behind an authorized person without a badge.",
        },
      },
      {
        term: "تحقق بقناة ثانية (Second-Channel Verification)",
        definition: {
          ar: "تأكيد طلب عبر وسيلة معروفة مسبقًا خارج الرسالة المشبوهة.",
          en: "Confirming a request via a pre-known means outside the suspicious message.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة تحقق لطلبات حساسة\ndef decide(request, verified_second_channel, second_approval):\n    if request in ("money", "data", "code", "payment-change"):\n        return "PROCEED" if verified_second_channel and second_approval else "STOP AND VERIFY"\n    return "normal procedure"\nprint(decide("money", False, False))\nprint(decide("money", True, True))',
    quiz: [
      {
        questionAr: "مكالمة بصوت مديرك تطلب رمز تحققك لتحويل عاجل سري. التصرف؟",
        questionEn:
          "A call in your manager's voice requests your verification code for an urgent secret transfer. Action?",
        optionsAr: [
          "إعطاء الرمز فالصوت معروف",
          "إعطاء نصف الرمز فقط",
          "رفض الرمز، إغلاق، تحقق بقناة معروفة وموافقة ثانية وإبلاغ",
          "طلب إرسال بريد تأكيد من نفس المتصل",
        ],
        optionsEn: [
          "Give the code; the voice is known",
          "Give half the code only",
          "Refuse the code, hang up, verify via known channel with second approval, report",
          "Ask the same caller to email confirmation",
        ],
        answer: 2,
        explanationAr:
          "الصوت يستنسخ والسرية والإلحاح علامتا ضغط؛ الرمز لا يشارك والإجراء لا يستثنى.",
        explanationEn:
          "Voices clone, secrecy and urgency are pressure signs; codes are never shared and procedure has no exemption.",
      },
      {
        questionAr:
          "رسالة بلا أخطاء وشعار متقن تطلب تغيير حساب دفع مورد. أقوى علامة حسم؟",
        questionEn:
          "An error-free message with perfect logo requests changing a supplier payment account. Strongest deciding sign?",
        optionsAr: [
          "سلامة اللغة تثبت الصدق",
          "الشعار المتقن يكفي",
          "غياب أخطاء يعني مرسلًا داخليًا",
          "كسر إجراء التحقق والموافقة الثانية يوجب الإيقاف مهما أتقن الشكل",
        ],
        optionsEn: [
          "Clean language proves truth",
          "Perfect logo suffices",
          "No errors means internal sender",
          "Breaking verification and second-approval procedure mandates stopping however polished the shape",
        ],
        answer: 3,
        explanationAr:
          "الشكل يزيف بالذكاء الاصطناعي؛ كسر الإجراء علامة حاسمة لا تحتاج كشف تزييف.",
        explanationEn:
          "Shape is forged with AI; procedure-breaking is a decisive sign needing no forgery detection.",
      },
      {
        questionAr:
          "وجدت وحدة USB بعنوان رواتب سرية في موقف منظمتك الوهمية التدريبية. التصرف؟",
        questionEn:
          "You found a USB labeled secret salaries in your fictional training organization's lot. Action?",
        optionsAr: [
          "تسليمها لتقنية المعلومات دون توصيلها بأي جهاز",
          "توصيلها بجهازك لمعرفة صاحبها",
          "توصيلها بجهاز زميل",
          "حذف ملفاتها أولًا",
        ],
        optionsEn: [
          "Hand it to IT without plugging it into any device",
          "Plug it into your machine to find its owner",
          "Plug it into a colleague's machine",
          "Delete its files first",
        ],
        answer: 0,
        explanationAr:
          "الطُعم يعتمد فضولك؛ التسليم دون توصيل يكسر سلسلة الهجوم.",
        explanationEn:
          "Baiting relies on your curiosity; handing over without plugging breaks the attack chain.",
      },
      {
        questionAr:
          "موظف أبلغ عن رسالة مشبوهة تبينت سليمة. رد المنظمة الدفاعي الصحيح؟",
        questionEn:
          "An employee reported a suspicious message that turned out legitimate. Correct defensive organizational response?",
        optionsAr: [
          "تحذيره من البلاغات الخاطئة",
          "شكره وتشجيع الإبلاغ المبكر؛ بلاغ خاطئ أرخص من صمت عند هجوم حقيقي",
          "خصم من تقييمه",
          "منعه من الإبلاغ مستقبلًا",
        ],
        optionsEn: [
          "Warn him against false reports",
          "Thank and encourage early reporting; a false report is cheaper than silence during a real attack",
          "Deduct from his evaluation",
          "Ban him from future reporting",
        ],
        answer: 1,
        explanationAr:
          "ثقافة بلا خوف تنتج إنذارًا مبكرًا؛ معاقبة الشك تعلم الإخفاء.",
        explanationEn:
          "Fearless culture produces early warning; punishing suspicion teaches hiding.",
      },
    ],
  },
  {
    slug: "social-engineering-simulation-tabletop",
    titleAr:
      "محاكاة هندسة اجتماعية أخلاقية وتمارين طاولة (Ethical Simulation & Tabletop): تدريب بلا خداع حقيقي",
    titleEn:
      "Ethical social engineering simulation and tabletop exercises: training without real deception",
    summaryAr:
      "نصمم تدريب هندسة اجتماعية أخلاقيًا كاملًا: محاكاة مصرحة بإذن إداري مكتوب وحدود كرامة وخصوصية وبلا جمع أسرار، وتمارين طاولة (Tabletop) بسيناريوهات منظمة وهمية وقرارات جماعية، وقياس إبلاغ وتحقق جماعي مجهول، وخطة تحسين إجراء — دون رسائل خداع لأشخاص حقيقيين خارج برنامج معتمد ودون إحراج أي مشارك.",
    summaryEn:
      "We design complete ethical social engineering training: an authorized simulation with written management permission, dignity and privacy limits, and no secret collection, plus tabletop exercises with fictional-organization scenarios and group decisions, anonymous aggregate reporting and verification measurement, and a procedure improvement plan — without deception messages to real people outside an approved program and without embarrassing any participant.",
    duration: "75 دقيقة",
    source: "https://www.cisa.gov/phishing",
    prerequisitesAr: [
      "أنواع الهندسة الاجتماعية ودفاع التحقق من الدرس السابق.",
      "محاكاة توعية أخلاقية وحدودها من وحدة التحصين.",
      "منظمة وهمية للمحاكاة الورقية، وإذن مكتوب لأي محاكاة حقيقية.",
    ],
    prerequisitesEn: [
      "Social engineering types and verification defense from the previous lesson.",
      "Ethical awareness simulation and its limits from the hardening unit.",
      "A fictional organization for paper simulation, written permission for any real simulation.",
    ],
    objectivesAr: [
      "وضع شروط محاكاة أخلاقية: إذن وهدف تعليمي وحدود كرامة وخصوصية.",
      "تصميم سيناريو محاكاة معتدل الواقعية بصفحة تدريب فورية لا جمع أسرار.",
      "قياس إبلاغ وتحقق جماعي مجهول وتفسيره بلا قوائم عار.",
      "تيسير تمرين طاولة بسيناريو متدرج وقرارات وأدوار واضحة.",
      "تحويل نتائج التدريب لخطة تحسين إجراء ومتابعة موثقة.",
    ],
    objectivesEn: [
      "Set ethical simulation conditions: permission, educational goal, dignity and privacy limits.",
      "Design a moderately realistic simulation scenario with an immediate training page, no secret collection.",
      "Measure anonymous aggregate reporting and verification and interpret without shame lists.",
      "Facilitate a tabletop exercise with an escalating scenario, decisions, and clear roles.",
      "Turn training results into a documented procedure improvement and follow-up plan.",
    ],
    explanationAr: [
      "المحاكاة الأخلاقية تدريب لا فخ: إذن إداري مكتوب وهدف تعليمي معلن على مستوى البرنامج، سيناريو معتدل لا يستغل مناسبة شخصية مؤلمة أو تهديدًا وظيفيًا، صفحة تدريب فورية عند النقر تشرح العلامات ولا تطلب كلمة مرور أبدًا، وقياس جماعي مجهول باتجاهات لا أسماء. أي محاكاة تجمع أسرارًا حقيقية أو تحرج مشاركًا أو تعمل بلا إذن ليست توعية بل إساءة ثقة تدمر ثقافة الإبلاغ التي تدعي بناءها.",
      "تمرين الطاولة (Tabletop Exercise) بديل آمن قوي حين لا تتوفر شروط محاكاة حقيقية أو لتدريب قرار جماعي: فريق حول طاولة يواجه سيناريو وهميًا متدرجًا بحقنات (Injects) متتابعة — رسالة مشبوهة، ثم مكالمة انتحال، ثم طلب تحويل — ويقرر بصوت عالٍ وفق إجراءاته، وميسّر يكشف عواقب كل قرار. لا خداع لأحد، لكن ضغط القرار والتنسيق بين مالية وتقنية وإدارة يظهر بصدق، وثغرات الإجراء تنكشف على الورق قبل حادث حقيقي.",
      "القياس النافع سلوكي وجماعي: نسبة إبلاغ وسرعته، نسبة تحقق بقناة ثانية، عدد استثناءات إجراء مرفوضة، وزمن احتواء قرار في تمرين طاولة. نسبة نقر وحدها مضللة؛ منظمة تنقر أكثر لكن تبلغ فورًا قد تحتوي أسرع من منظمة صامتة. قارن اتجاهات عبر جولات لا أفرادًا عبر قوائم، واربط كل مؤشر بتحسين: زر إبلاغ أوضح، إجراء أبسط، تدريب مركز لدور مستهدف.",
      "إغلاق التدريب خطة تحسين لا احتفال أرقام: ثغرة إجراء مكتشفة بمسؤول وموعد، تحديث تدريب بنمط جديد، إعادة تمرين بعد الإصلاح للتحقق، وتقرير للإدارة بلغة مخاطر وقرارات لا أسماء مشاركين. تدريب لا يغير إجراءً أو سلوكًا مسرحية اجتماعية؛ تدريب يغيرهما دفاع حقيقي يتراكم جولة بعد جولة.",
    ],
    explanationEn: [
      "Ethical simulation is training, not a trap: written management permission and an educational goal announced at program level, a moderate scenario exploiting no painful personal occasion or job threat, an immediate training page on click explaining signs and never asking for a password, and anonymous aggregate measurement by trends, not names. Any simulation collecting real secrets, embarrassing a participant, or running without permission is not awareness but trust abuse destroying the reporting culture it claims to build.",
      "A tabletop exercise is a strong safe alternative when real simulation conditions are unavailable or for training group decisions: a team around a table faces an escalating fictional scenario with successive injects — a suspicious message, then an impersonation call, then a transfer request — deciding aloud by its procedures while a facilitator reveals each decision's consequences. Nobody is deceived, yet decision pressure and coordination among finance, IT, and management appear honestly, and procedure gaps surface on paper before a real incident.",
      "Useful measurement is behavioral and aggregate: reporting rate and speed, second-channel verification rate, number of refused procedure exceptions, and decision containment time in a tabletop. Click rate alone misleads; an organization clicking more but reporting instantly may contain faster than a silent one. Compare trends across rounds, not individuals across lists, and tie every indicator to an improvement: clearer report button, simpler procedure, focused training for a targeted role.",
      "Closing training is an improvement plan, not a numbers celebration: a discovered procedure gap with owner and date, training updated with a new pattern, a repeat exercise after the fix to verify, and a management report in risk and decision language, not participant names. Training changing neither procedure nor behavior is social theater; training changing both is real defense accumulating round after round.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم محاكاة أخلاقية بحدود صلبة",
          en: "Designing an ethical simulation with hard limits",
        },
        paragraphs: {
          ar: [
            "وثيقة تصميم المحاكاة تسبق أي إرسال: إذن إداري مكتوب ونطاق مشاركين وهدف تعليمي، سيناريو معتدل الواقعية بعلامات قابلة للكشف، صفحة تدريب فورية بلا نموذج بيانات، قناة إبلاغ سهلة، قياس جماعي مجهول، وخطة تواصل بعد الجولة تشرح الدرس دون أسماء. في تدريبنا الورقي المنظمة وهمية بالكامل؛ أي تنفيذ حقيقي لاحقًا داخل برنامج معتمد وبشروطه فقط.",
            "حدود لا تناقش: لا جمع كلمات مرور أو رموز حقيقية، لا استغلال مرض أو فقد أو خوف وظيفي، لا انتحال قريب أو جهة طبية، لا نشر من وقع، ولا عقاب على الوقوع. من يقع يتلقى تدريبًا فوريًا محترمًا يشرح العلامات وكيف يتحقق ويبلغ؛ لحظة الوقوع أعلى لحظات التعلم إن خلت من الإحراج.",
          ],
          en: [
            "The simulation design document precedes any sending: written management permission, participant scope, educational goal, a moderately realistic scenario with detectable signs, an immediate training page with no data form, an easy reporting channel, anonymous aggregate measurement, and a post-round communication plan explaining the lesson without names. In our paper training the organization is wholly fictional; any later real execution happens only inside an approved program under its conditions.",
            "Non-negotiable limits: no collecting real passwords or codes, no exploiting illness, loss, or job fear, no impersonating a relative or medical body, no publishing who fell, no punishment for falling. Whoever falls receives respectful immediate training explaining signs and how to verify and report; the falling moment is the highest learning moment if free of embarrassment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مستند تصميم محاكاة أخلاقية (منظمة خيالية، تمرين ورقي)\ncat > simulation-design.md <<'EOF'\nPermission: written management approval, program goal announced\nScenario: moderate realism, detectable signs, no personal pain themes\nLanding: immediate training page, NO password/code form ever\nMeasure: anonymous aggregate report rate + speed, verification rate\nClose: lesson communication without names, improvement actions\nEOF\ncat simulation-design.md",
          explanation: {
            ar: "وثيقة تصميم بحدود كرامة وخصوصية قبل أي محاكاة، لمنظمة وهمية ورقيًا.",
            en: "A design document with dignity and privacy limits before any simulation, for a fictional organization on paper.",
          },
          expectedOutput: "simulation-design",
        },
        table: {
          title: {
            ar: "قرار: عنصر محاكاة وحده الأخلاقي",
            en: "Decision: simulation element and its ethical limit",
          },
          headers: {
            ar: ["العنصر", "المسموح", "المحظور"],
            en: ["Element", "Allowed", "Banned"],
          },
          rows: [
            {
              cellsAr: [
                "السيناريو",
                "معتدل بعلامات قابلة للكشف",
                "استغلال ألم شخصي أو تهديد وظيفي",
              ],
              cellsEn: [
                "Scenario",
                "Moderate, detectable signs",
                "Exploiting personal pain or job threat",
              ],
            },
            {
              cellsAr: [
                "صفحة الهبوط",
                "تدريب فوري يشرح العلامات",
                "نموذج يجمع كلمة مرور حقيقية",
              ],
              cellsEn: [
                "Landing page",
                "Immediate training explaining signs",
                "Form collecting a real password",
              ],
            },
            {
              cellsAr: [
                "القياس",
                "جماعي مجهول باتجاهات",
                "قوائم أسماء من وقعوا",
              ],
              cellsEn: [
                "Measurement",
                "Anonymous aggregate trends",
                "Name lists of who fell",
              ],
            },
            {
              cellsAr: [
                "العاقبة",
                "تدريب محترم وتحسين إجراء",
                "عقاب أو إحراج مشارك",
              ],
              cellsEn: [
                "Consequence",
                "Respectful training, procedure improvement",
                "Punishing or embarrassing a participant",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: بلا إذن مكتوب لا محاكاة حقيقية",
            en: "Security: no written permission, no real simulation",
          },
          body: {
            ar: "تدريبنا ورقي على منظمة وهمية؛ أي محاكاة على أشخاص حقيقيين تحتاج برنامجًا معتمدًا وإذنًا إداريًا مكتوبًا وحدودًا موثقة.",
            en: "Our training is paper-based on a fictional organization; any simulation on real people needs an approved program, written management permission, and documented limits.",
          },
        },
      },
      {
        title: {
          ar: "تمرين طاولة: سيناريو متدرج وقرارات جماعية",
          en: "Tabletop exercise: escalating scenario and group decisions",
        },
        paragraphs: {
          ar: [
            "صمم تمرين طاولة بفريق وهمي الأدوار: مالية وتقنية معلومات وإدارة وموارد بشرية، وميسّر يقدم حقنات متتابعة: رسالة تغيير حساب دفع مورد، مكالمة بصوت تنفيذي تضغط للسرية، اكتشاف موظف نقر رابطًا، ثم طلب إعلامي عن الحادث. عند كل حقنة يقرر الفريق بصوت عالٍ: من يتحقق، بأي قناة، من يوافق، من يبلغ، وما يوثق. الميسّر يكشف عواقب القرار ويضغط بزمن واقعي دون خداع أحد.",
            "قواعد تيسير ناجحة: لا إجابة وحيدة مهينة، لا لوم على قرار خاطئ بل استخراج سبب إجرائي، وتدوين كل ثغرة: إجراء غامض، صلاحية ناقصة، قناة إبلاغ مجهولة، تنسيق بطيء. اختم بثلاثة تحسينات مرتبة بمسؤول وموعد وإعادة تمرين مصغر بعد تنفيذها. قيمة الطاولة أنها تكشف احتكاك المنظمة الحقيقي بكلفة ورقة وساعة.",
          ],
          en: [
            "Design a tabletop with fictional-role team: finance, IT, management, HR, and a facilitator presenting successive injects: a supplier payment-account change message, a call in an executive voice pressuring secrecy, discovery an employee clicked a link, then a media inquiry about the incident. At each inject the team decides aloud: who verifies, by which channel, who approves, who reports, what is documented. The facilitator reveals decision consequences and applies realistic time pressure without deceiving anyone.",
            "Successful facilitation rules: no humiliating single answer, no blame for a wrong decision but extracting its procedural cause, and recording every gap: unclear procedure, missing authority, unknown reporting channel, slow coordination. Close with three ranked improvements with owner and date and a mini repeat exercise after implementing them. The tabletop's value is revealing real organizational friction at the cost of paper and an hour.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تسلسل حقن طاولة (منظمة خيالية)\ncat > tabletop.md <<'EOF'\nInject 1: supplier payment-account change email (urgent, secret)\nInject 2: executive-voice call pressuring to skip verification\nInject 3: employee clicked a link, reports after 40 minutes\nInject 4: media inquiry before facts are confirmed\nDecide each: verify channel, approver, reporter, documentation\nClose: 3 improvements, owner + date, repeat mini-exercise\nEOF\ncat tabletop.md",
          explanation: {
            ar: "حقنات متدرجة لقرار جماعي وهمي تكشف ثغرات إجراء وتنسيق بأمان.",
            en: "Escalating injects for fictional group decisions safely revealing procedure and coordination gaps.",
          },
          expectedOutput: "tabletop",
        },
        table: {
          title: {
            ar: "قرار: حقنة تمرين وسؤالها الحاسم",
            en: "Decision: exercise inject and its decisive question",
          },
          headers: {
            ar: ["الحقنة", "السؤال الحاسم", "ثغرة محتملة"],
            en: ["Inject", "Decisive question", "Possible gap"],
          },
          rows: [
            {
              cellsAr: [
                "تغيير حساب دفع",
                "من يتحقق بقناة معروفة؟",
                "لا إجراء مكتوب أو موافقة ثانية",
              ],
              cellsEn: [
                "Payment-account change",
                "Who verifies via known channel?",
                "No written procedure or second approval",
              ],
            },
            {
              cellsAr: [
                "ضغط صوت تنفيذي",
                "هل يصمد الإجراء أمام السلطة؟",
                "استثناء تنفيذي ضمني",
              ],
              cellsEn: [
                "Executive voice pressure",
                "Does procedure withstand authority?",
                "Implicit executive exemption",
              ],
            },
            {
              cellsAr: [
                "نقر وإبلاغ متأخر",
                "لماذا تأخر الإبلاغ؟",
                "خوف عقاب أو قناة مجهولة",
              ],
              cellsEn: [
                "Click, late report",
                "Why was reporting delayed?",
                "Punishment fear or unknown channel",
              ],
            },
            {
              cellsAr: [
                "استفسار إعلامي",
                "من يتكلم وبأي حقائق مؤكدة؟",
                "لا متحدث ولا قالب بيان",
              ],
              cellsEn: [
                "Media inquiry",
                "Who speaks with which confirmed facts?",
                "No spokesperson or statement template",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الميسّر يحمي الأمان النفسي",
            en: "Tip: the facilitator protects psychological safety",
          },
          body: {
            ar: "قرار خاطئ في تمرين كنز تعليمي؛ إن خاف المشاركون اللوم أخفوا قراراتهم الحقيقية وضاع الدرس.",
            en: "A wrong decision in an exercise is a teaching treasure; if participants fear blame they hide real decisions and the lesson is lost.",
          },
        },
      },
      {
        title: {
          ar: "قياس وتحسين: من أرقام إلى إجراء أقوى",
          en: "Measurement and improvement: from numbers to stronger procedure",
        },
        paragraphs: {
          ar: [
            "اقرأ مؤشرات الجولة جماعيًا: نسبة إبلاغ وسرعته، تحقق بقناة ثانية، استثناءات مرفوضة، وزمن قرار احتواء. فسّر بسياق: إبلاغ سريع متزايد نجاح حتى لو بقي النقر، وتحقق منخفض في دور مالي أولوية تدريب مركز لا لوم عام. قارن بجولات سابقة اتجاهًا، واحذر مقارنة فرق مختلفة الأحجام والتعرض كأنها سباق عار.",
            "خطة التحسين تربط كل مؤشر بفعل: زر إبلاغ أوضح وتذكير قصير، تبسيط إجراء تحقق معقد، تدريب مركز لمالية على تغيير حسابات دفع، قالب بيان حادث ومتحدث معين. كل فعل بمسؤول وموعد ومؤشر إعادة قياس، وتقرير إدارة بلغة مخاطر: ماذا قد يحدث، ماذا تغير، ماذا بقي. أعد تمرينًا مصغرًا بعد التنفيذ؛ تحسن المؤشر دليل أثر التدريب.",
          ],
          en: [
            "Read round indicators in aggregate: reporting rate and speed, second-channel verification, refused exceptions, and containment decision time. Interpret in context: rising fast reporting is success even if clicking remains, and low verification in a finance role is a focused-training priority, not general blame. Compare trends with previous rounds, and beware comparing teams of different sizes and exposure as a shame race.",
            "The improvement plan ties every indicator to an action: clearer report button and short reminder, simplifying a complex verification procedure, focused finance training on payment-account changes, an incident statement template and named spokesperson. Every action has owner, date, and re-measurement indicator, and a management report in risk language: what could happen, what changed, what remains. Repeat a mini-exercise after implementation; indicator improvement is training impact evidence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قياس تجميعي -> خطة تحسين (بيانات خيالية)\ncat > training-metrics.md <<'EOF'\nReport rate/speed: rising, faster -> keep rewarding reporting\nVerification rate (finance): low -> focused payment-change training\nRefused exceptions: counted -> procedure withstands authority\nActions: owner + date + re-measure indicator each\nEOF\ncat training-metrics.md",
          explanation: {
            ar: "مؤشرات جماعية مجهولة تتحول لأفعال تحسين بمسؤول وموعد وإعادة قياس.",
            en: "Anonymous aggregate indicators turning into improvement actions with owner, date, re-measurement.",
          },
          expectedOutput: "training-metrics",
        },
        table: {
          title: {
            ar: "قرار: مؤشر وتفسيره وفعل تحسينه",
            en: "Decision: indicator, interpretation, improvement action",
          },
          headers: {
            ar: ["المؤشر", "التفسير", "الفعل"],
            en: ["Indicator", "Interpretation", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "إبلاغ سريع متزايد",
                "ثقافة إنذار مبكر تنمو",
                "مكافأة واستمرار قياس",
              ],
              cellsEn: [
                "Rising fast reporting",
                "Early-warning culture growing",
                "Reward and keep measuring",
              ],
            },
            {
              cellsAr: [
                "تحقق مالي منخفض",
                "إجراء معقد أو تدريب ناقص",
                "تبسيط إجراء وتدريب مركز",
              ],
              cellsEn: [
                "Low finance verification",
                "Complex procedure or missing training",
                "Simplify procedure, focused training",
              ],
            },
            {
              cellsAr: [
                "نقر باقٍ وإبلاغ فوري",
                "احتواء سريع رغم وقوع",
                "تقنية ومصادقة قوية بجانب تدريب",
              ],
              cellsEn: [
                "Clicking remains, instant reporting",
                "Fast containment despite falling",
                "Technology and strong auth beside training",
              ],
            },
            {
              cellsAr: [
                "قرار طاولة بطيء",
                "تنسيق وصلاحيات غامضة",
                "توضيح أدوار وقالب قرار",
              ],
              cellsEn: [
                "Slow tabletop decision",
                "Unclear coordination and authority",
                "Clarify roles and decision template",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسبة النقر وحدها مقياس مضلل",
            en: "Warning: click rate alone is a misleading metric",
          },
          body: {
            ar: "منظمة صامتة قليلة النقر قد تحتوي متأخرًا؛ الإبلاغ والتحقق وزمن الاحتواء صورة الدفاع الحقيقية.",
            en: "A silent low-click organization may contain late; reporting, verification, and containment time are defense's true picture.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: محاكاة حقيقية بلا إذن إداري مكتوب",
          en: "Mistake: a real simulation without written management permission",
        },
        body: {
          ar: "بلا إذن وحدود موثقة ليست توعية بل خداعًا؛ تدريبنا ورقي وهمي ما لم يعتمد برنامج.",
          en: "Without permission and documented limits it is deception, not awareness; our training is fictional paper unless a program is approved.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحة هبوط تطلب كلمة مرور حقيقية",
          en: "Mistake: a landing page requesting a real password",
        },
        body: {
          ar: "جمع أسرار محظور مطلقًا؛ صفحة تدريب فورية تشرح العلامات فقط.",
          en: "Secret collection is absolutely banned; an immediate training page explains signs only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوائم عار وعقاب من وقع",
          en: "Mistake: shame lists and punishing who fell",
        },
        body: {
          ar: "الإحراج يدمر الإبلاغ المستقبلي؛ قياس جماعي مجهول وتدريب محترم.",
          en: "Embarrassment destroys future reporting; anonymous aggregate measurement and respectful training.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وثيقة محاكاة وهمية كاملة",
          en: "Exercise: complete fictional simulation document",
        },
        prompt: {
          ar: "صمم محاكاة ورقية لمنظمة وهمية بإذن وحدود وسيناريو وقياس وخطة تحسين.",
          en: "Design a paper simulation for a fictional organization with permission, limits, scenario, measurement, and improvement plan.",
        },
        requirements: {
          ar: [
            "إذن وهدف ونطاق مكتوبون",
            "سيناريو معتدل وصفحة تدريب بلا جمع أسرار",
            "قياس جماعي مجهول وخطة تحسين بمسؤول وموعد",
          ],
          en: [
            "Written permission, goal, scope",
            "Moderate scenario, training page with no secret collection",
            "Anonymous aggregate measurement and improvement plan with owner and date",
          ],
        },
        hint: {
          ar: "اذكر صراحة ما لن تفعله المحاكاة أبدًا بجانب ما ستفعله.",
          en: "State explicitly what the simulation will never do beside what it will.",
        },
        solution: {
          language: "bash",
          code: "cat > simulation-plan.md <<'EOF'\nOrg: fictional. Permission: written. Goal: reporting + verification.\nScenario: moderate, detectable signs. Landing: training, no secrets.\nNever: real passwords, personal pain themes, names, punishment.\nMeasure: aggregate report/verify. Improve: owner + date + re-measure.\nEOF\ncat simulation-plan.md",
          explanation: {
            ar: "وثيقة حدود صريحة تحمي المشاركين وتصنع تعلمًا بلا إساءة ثقة.",
            en: "An explicit limits document protecting participants and creating learning without trust abuse.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تيسير طاولة مصغر",
          en: "Exercise: facilitate a mini tabletop",
        },
        prompt: {
          ar: "يسّر تمرين طاولة بثلاث حقنات لفريق وهمي الأدوار واختم بثلاثة تحسينات.",
          en: "Facilitate a three-inject tabletop for a fictional-role team and close with three improvements.",
        },
        requirements: {
          ar: [
            "أدوار مالية وتقنية وإدارة واضحة",
            "ثلاث حقنات متدرجة وقرار موثق لكل منها",
            "ثلاثة تحسينات بمسؤول وموعد وإعادة تمرين",
          ],
          en: [
            "Clear finance, IT, management roles",
            "Three escalating injects with documented decision each",
            "Three improvements with owner, date, repeat exercise",
          ],
        },
        hint: {
          ar: "احمِ الأمان النفسي: لا لوم، استخرج سببًا إجرائيًا لكل قرار.",
          en: "Protect psychological safety: no blame, extract a procedural cause for every decision.",
        },
        solution: {
          language: "bash",
          code: "cat > tabletop-run.md <<'EOF'\nRoles: finance, IT, management, facilitator\nInjects: payment change -> authority pressure -> late click report\nDecisions documented per inject; gaps listed without blame\nClose: 3 improvements (owner/date) + mini repeat scheduled\nEOF\ncat tabletop-run.md",
          explanation: {
            ar: "تيسير موثق يحول قرارات وهمية لتحسينات إجراء حقيقية قابلة للمتابعة.",
            en: "Documented facilitation turning fictional decisions into real followable procedure improvements.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محاكاة أخلاقية بإذن وحدود كرامة وبلا جمع أسرار أو إحراج.",
      "تمرين الطاولة يكشف ثغرات إجراء وتنسيق دون خداع أحد.",
      "قياس إبلاغ وتحقق جماعي مجهول لا قوائم عار ولا نقر وحده.",
      "تدريب ينتهي بتحسين إجراء وإعادة قياس لا احتفال أرقام.",
    ],
    takeawaysEn: [
      "Ethical simulation with permission, dignity limits, no secret collection or embarrassment.",
      "Tabletop exercises reveal procedure and coordination gaps without deceiving anyone.",
      "Anonymous aggregate reporting and verification measurement, no shame lists, not clicks alone.",
      "Training ends in procedure improvement and re-measurement, not numbers celebration.",
    ],
    glossary: [
      {
        term: "محاكاة تصيد أخلاقية (Ethical Phishing Simulation)",
        definition: {
          ar: "تدريب مصرح بسيناريو معتدل وصفحة تعليم وقياس جماعي مجهول.",
          en: "Authorized training with a moderate scenario, teaching page, anonymous aggregate measurement.",
        },
      },
      {
        term: "تمرين طاولة (Tabletop Exercise)",
        definition: {
          ar: "نقاش قرار جماعي حول سيناريو وهمي متدرج دون تنفيذ حقيقي.",
          en: "Group decision discussion around an escalating fictional scenario without real execution.",
        },
      },
      {
        term: "حقنة سيناريو (Inject)",
        definition: {
          ar: "تطور جديد يقدمه الميسّر لدفع قرار الفريق في التمرين.",
          en: "A new development the facilitator presents to drive team decision in the exercise.",
        },
      },
      {
        term: "قياس جماعي مجهول (Anonymous Aggregate Measurement)",
        definition: {
          ar: "مؤشرات اتجاه للمجموعة دون تحديد أفراد.",
          en: "Group trend indicators without identifying individuals.",
        },
      },
      {
        term: "أمان نفسي (Psychological Safety)",
        definition: {
          ar: "ثقة المشارك أن الخطأ والإبلاغ لا يقابلان بلوم أو عقاب.",
          en: "Participant confidence that mistakes and reporting meet no blame or punishment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة أخلاق محاكاة\nconditions = {"written_permission": True, "educational_goal": True,\n              "no_secret_collection": True, "no_embarrassment": True,\n              "aggregate_measurement": True, "training_page": True}\nprint("SIMULATION ETHICAL" if all(conditions.values()) else "STOP: use tabletop instead")',
    quiz: [
      {
        questionAr:
          "إدارة تطلب محاكاة تصيد تجمع كلمات مرور حقيقية «لقياس الخطر بدقة». الحكم؟",
        questionEn:
          "Management requests a phishing simulation collecting real passwords 'to measure risk precisely'. Verdict?",
        optionsAr: [
          "مقبول بإذن إداري",
          "مقبول إن حذفت بعد القياس",
          "مقبول على فريق صغير",
          "محظور مطلقًا: صفحة تدريب فورية بلا جمع أسرار مهما كان الهدف",
        ],
        optionsEn: [
          "Acceptable with management permission",
          "Acceptable if deleted after measurement",
          "Acceptable on a small team",
          "Absolutely banned: immediate training page with no secret collection, whatever the goal",
        ],
        answer: 3,
        explanationAr:
          "جمع أسرار حقيقية خط أحمر لا يبرره إذن ولا دقة قياس؛ النقر وحده مؤشر كافٍ مع إبلاغ.",
        explanationEn:
          "Collecting real secrets is a red line no permission or measurement precision justifies; clicking alone plus reporting is sufficient indicator.",
      },
      {
        questionAr:
          "لا إذن لمحاكاة حقيقية لكنك تريد تدريب قرار فريقك على انتحال تنفيذي. البديل الأقوى؟",
        questionEn:
          "No permission for a real simulation, but you want to train your team's decision on executive impersonation. Strongest alternative?",
        optionsAr: [
          "تمرين طاولة بسيناريو وهمي متدرج وقرارات جماعية موثقة",
          "محاكاة سرية صغيرة",
          "رسائل خداع لأصدقاء",
          "محاضرة نظرية فقط بلا قرار",
        ],
        optionsEn: [
          "Tabletop exercise with escalating fictional scenario and documented group decisions",
          "A small secret simulation",
          "Deception messages to friends",
          "Theory lecture only, no decisions",
        ],
        answer: 0,
        explanationAr:
          "الطاولة تدرب القرار والتنسيق وتكشف ثغرات إجراء دون خداع أي شخص.",
        explanationEn:
          "Tabletop trains decision and coordination and reveals procedure gaps without deceiving anyone.",
      },
      {
        questionAr:
          "جولة قياس: نقر ثابت لكن إبلاغ أسرع بكثير وتحقق أعلى. التفسير؟",
        questionEn:
          "Measurement round: clicking steady but reporting much faster and verification higher. Interpretation?",
        optionsAr: [
          "فشل كامل لأن النقر لم ينخفض",
          "تحسن دفاعي حقيقي: احتواء أسرع وتحقق أقوى رغم وقوع بعضهم",
          "أرقام متناقضة ترفض",
          "يجب معاقبة الناقرين لخفض النقر",
        ],
        optionsEn: [
          "Total failure because clicking did not drop",
          "Real defensive improvement: faster containment and stronger verification despite some falling",
          "Contradictory numbers, reject them",
          "Punish clickers to lower clicking",
        ],
        answer: 1,
        explanationAr:
          "الدفاع احتواء وتحقق وإبلاغ، لا كمال بشري؛ الاتجاه الجماعي هو الحكم.",
        explanationEn:
          "Defense is containment, verification, and reporting, not human perfection; aggregate trend judges.",
      },
      {
        questionAr: "تمرين طاولة كشف أن لا أحد يعرف قناة الإبلاغ. إغلاق صحيح؟",
        questionEn:
          "A tabletop revealed nobody knows the reporting channel. Correct close-out?",
        optionsAr: [
          "لوم الفريق على الجهل",
          "إخفاء النتيجة عن الإدارة",
          "تحسين موثق: قناة واضحة وزر إبلاغ وتذكير، بمسؤول وموعد وإعادة تمرين مصغر",
          "تكرار التمرين نفسه بلا تغيير",
        ],
        optionsEn: [
          "Blame the team for ignorance",
          "Hide the result from management",
          "Documented improvement: clear channel, report button, reminder, with owner, date, mini repeat exercise",
          "Repeat the same exercise unchanged",
        ],
        answer: 2,
        explanationAr:
          "ثغرة مكتشفة على الورق نجاح تمرين؛ قيمتها في إصلاح موثق وإعادة قياس.",
        explanationEn:
          "A gap discovered on paper is exercise success; its value is documented fix and re-measurement.",
      },
    ],
  },
];
