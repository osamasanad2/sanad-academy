import type { CourseLesson } from "@/data/course-types";

export const cybersecurityUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "security-assessment-audit",
    titleAr: "تقييم وتدقيق أمني عملي: جرد وإعدادات وحسابات وتقرير إصلاح",
    titleEn:
      "Practical security assessment and audit: inventory, settings, accounts, and a fix report",
    summaryAr:
      "قبل مشروع ختامي نجمع مهارات الكورس في تقييم دفاعي منظم لأصولك أو مكتب صغير بإذن: جرد، حسابات وMFA، تحديثات وثغرات، شبكة وWi-Fi، نسخ واستعادة، مشاركات وصلاحيات، سجلات وتنبيهات — ثم تقرير أولويات بمالك وموعد لا قائمة رعب.",
    summaryEn:
      "Before the capstone we combine course skills into an organized defensive assessment of your assets or a small office with permission: inventory, accounts and MFA, updates and flaws, network and Wi-Fi, backup and restore, shares and permissions, logs and alerts—then a prioritized report with owner and deadline, not a fear list.",
    duration: "70 دقيقة",
    source: "https://www.cisa.gov/cyber-hygiene",
    prerequisitesAr: [
      "كل دروس الكورس السابقة تقريبًا.",
      "أصول تملكها أو إذن صريح لتقييم مكتب صغير.",
      "أدوات قراءة وإعدادات مشروعة فقط.",
    ],
    prerequisitesEn: [
      "Nearly all prior course lessons.",
      "Assets you own or explicit permission to assess a small office.",
      "Legitimate read-only tools and settings only.",
    ],
    objectivesAr: [
      "تنفيذ تقييم دفاعي بنطاق وقائمة فحص موثقة.",
      "تدقيق حسابات وMFA وجلسات وصلاحيات مغادرين.",
      "فحص تحديثات وشبكة ونسخ ومشاركات وسجلات بقراءة مشروعة.",
      "تصنيف نتائج بخطورة وتعرض وأثر وجهد إصلاح.",
      "كتابة تقرير تنفيذي وفني بأولويات ومالكين ومواعيد وتحقق.",
    ],
    objectivesEn: [
      "Execute a defensive assessment with documented scope and checklist.",
      "Audit accounts, MFA, sessions, and departed-staff permissions.",
      "Check updates, network, backup, shares, and logs legitimately.",
      "Classify findings by severity, exposure, impact, and fix effort.",
      "Write executive and technical reports with priorities, owners, deadlines, verification.",
    ],
    explanationAr: [
      "تقييم ناضج يبدأ بنطاق وإذن وهدف: ما الأصول والأنظمة والبيانات، ما طرق الفحص المسموحة، ومن يتلقى تقريرًا حساسًا وكيف يحفظ. قائمة فحص من دروس الكورس: جرد، هوية، تحديثات، شبكة، نقاط نهاية، بيانات ونسخ، تطبيقات، سجلات، استجابة، حوكمة. كل بند دليل حالة لا انطباع: نسبة MFA، عمر نسخة، إصدارات، قواعد جدار، مشاركات عامة.",
      "تدقيق هوية يكشف أخطر الفجوات غالبًا: حسابات بلا MFA، مديرون كثر، حسابات مغادرين فعالة، جلسات غريبة، قواعد تحويل بريد، تطبيقات مرتبطة منسية، وكلمات مكررة في تقرير مدير كلمات. إصلاحها سريع الأثر: MFA/passkeys، أقل امتياز، إلغاء مغادرين وجلسات، ومراجعة دورية بمالك.",
      "فحص تقني مشروع بقراءة: تحديثات معلقة وإصدارات منتهية دعم، منافذ مستمعة على أجهزتك، إعدادات راوتر وWi-Fi وعزل ضيوف، تشفير أقراص وقفل شاشة، نسخ وعمرها واختبار استعادة، مشاركات عامة حساسة، تنبيهات وسجلات وبلاي بوك. لا استغلال ثغرات ولا تجاوز صلاحيات لإثبات نقطة؛ دليل إعداد وحالة يكفي قرار إصلاح.",
      "تقرير يغير قرارات: ملخص تنفيذي بمخاطر أعمال بلغة غير تقنية، نتائج مرتبة بخطورة وتعرض وأثر وجهد، دليل كل نتيجة، إصلاح محدد ومالك وموعد وتحقق بعد، ونقاط قوة تستحق حفظًا. تقرير حساس يحفظ مشفرًا ويشارك لمخولين فقط؛ قائمة ثغرات بلا حماية خريطة مهاجم جاهزة.",
    ],
    explanationEn: [
      "A mature assessment starts with scope, permission, and goal: which assets, systems, data; which inspection methods allowed; who receives a sensitive report and how it is stored. A checklist from course lessons: inventory, identity, updates, network, endpoints, data/backup, applications, logs, response, governance. Each item is evidence of state, not impression: MFA ratio, backup age, versions, firewall rules, public shares.",
      "Identity audit often reveals the most dangerous gaps: accounts without MFA, many admins, active departed accounts, strange sessions, mail-forwarding rules, forgotten connected apps, reused passwords in manager reports. Fixes are fast-impact: MFA/passkeys, least privilege, revoke departed/sessions, periodic owner-reviewed checks.",
      "Legitimate read-only technical checks: pending updates and end-of-support versions, listening ports on your devices, router/Wi-Fi settings and guest isolation, disk encryption and screen lock, backup age and restore test, sensitive public shares, alerts/logs/playbook. No exploiting flaws or exceeding permissions to prove a point; configuration/state evidence suffices for a fix decision.",
      "A report that changes decisions: executive summary with business risks in non-technical language, findings ordered by severity/exposure/impact/effort, evidence per finding, specific fix with owner/deadline/verification, and strengths worth preserving. A sensitive report is stored encrypted and shared only to authorized people; an unprotected flaw list is a ready attacker map.",
    ],
    sections: [
      {
        title: {
          ar: "قائمة فحص تقييم في ساعة منظمة",
          en: "Assessment checklist in one organized hour",
        },
        paragraphs: {
          ar: [
            "قسّم ساعة: جرد وهوية 15 دقيقة، تحديثات ونقاط نهاية 15، شبكة وWi-Fi 10، بيانات ونسخ ومشاركات 10، سجلات واستجابة وحوكمة 10. سجل دليلًا ورقمًا لكل بند وعلّم مجهولًا كمجهول لا آمنًا افتراضيًا.",
            "قارن بنتائج تقييم سابق إن وجد لقياس اتجاه؛ أمن يتحسن بإيقاع مراجعات لا بحماس حادثة واحدة.",
          ],
          en: [
            "Split an hour: inventory/identity 15 minutes, updates/endpoints 15, network/Wi-Fi 10, data/backup/shares 10, logs/response/governance 10. Record evidence and a number per item; mark unknown as unknown, not default-safe.",
            "Compare with a prior assessment if any to measure trend; security improves by review rhythm, not one incident's enthusiasm.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > assessment.txt <<'EOF'\nScope: my devices/accounts (owned) | Date: today\nIdentity: MFA on email/bank/manager; sessions reviewed\nUpdates: OS/browser current; router firmware current\nBackup: age 1d, restore tested | Shares: no public sensitive\nAlerts: login alerts ON | Playbook: printed\nEOF\ncat assessment.txt",
          explanation: {
            ar: "تقييم موثق بأدلة حالة لا انطباعات.",
            en: "Documented assessment with state evidence, not impressions.",
          },
          expectedOutput:
            "Backup: age 1d, restore tested | Shares: no public sensitive",
        },
        table: {
          title: {
            ar: "قرار: نتيجة تقييم، ما أولويتها؟",
            en: "Decision: assessment finding, what priority?",
          },
          headers: {
            ar: ["النتيجة", "الأولوية", "السبب"],
            en: ["Finding", "Priority", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بريد مدير بلا MFA",
                "فورية",
                "مفتاح اختراق واسع وإصلاح سريع",
              ],
              cellsEn: [
                "Admin email without MFA",
                "Immediate",
                "Wide breach key, fast fix",
              ],
            },
            {
              cellsAr: [
                "مشاركة رواتب برابط عام",
                "فورية",
                "تعرض بيانات شديدة الآن",
              ],
              cellsEn: [
                "Salaries shared via public link",
                "Immediate",
                "Severe data exposure now",
              ],
            },
            {
              cellsAr: [
                "راوتر منتهي دعم مكشوف",
                "عالية مجدولة",
                "استبدال قريب وتخفيف عزل",
              ],
              cellsEn: [
                "End-of-support exposed router",
                "High scheduled",
                "Near replacement, isolation mitigation",
              ],
            },
            {
              cellsAr: [
                "حساب منتدى تافه بلا MFA",
                "منخفضة",
                "كلمة فريدة تكفي غالبًا",
              ],
              cellsEn: [
                "Trivial forum account without MFA",
                "Low",
                "Unique password usually suffices",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تقرير تقييم وثيقة حساسة",
            en: "Warning: an assessment report is a sensitive document",
          },
          body: {
            ar: "شفره وشاركه لمخولين فقط واحذف نسخًا زائدة؛ خريطة ثغراتك هدية لمهاجم إن تسربت.",
            en: "Encrypt it, share only to authorized people, delete excess copies; your flaw map is an attacker gift if leaked.",
          },
        },
      },
      {
        title: {
          ar: "أدلة أرقام لا انطباعات",
          en: "Evidence in numbers, not impressions",
        },
        paragraphs: {
          ar: [
            "بدل «MFA جيد» اكتب «18/20 حسابًا حرجًا بـMFA، حسابان بلا: مورد قديم ومنتدى». بدل «نسخ يعمل» اكتب «أحدث نسخة عمرها يوم، استعادة مجلد نجحت في 4 دقائق». أرقام تقارن وتتابع وتقنع إدارة بتمويل إصلاح محدد.",
            "نقاط قوة توثق أيضًا: ما يعمل يحفظ من تغيير عشوائي ويبنى عليه، وتقرير متوازن أصدق من رعب شامل يفقد مصداقية.",
          ],
          en: [
            "Instead of 'MFA good' write '18/20 critical accounts with MFA; two without: old supplier and forum'. Instead of 'backup works' write 'newest backup one day old; folder restore succeeded in 4 minutes'. Numbers compare, track, and persuade management to fund a specific fix.",
            "Strengths are documented too: what works is preserved from random change and built upon; a balanced report is more credible than total terror.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'findings = [\n ("MFA coverage", "18/20 critical", "fix 2 this week"),\n ("backup age", "1 day", "restore tested 4m"),\n ("public sensitive shares", "1 found", "restrict today"),\n]\nfor name, evidence, action in findings:\n    print(name,"|",evidence,"->",action)',
          explanation: {
            ar: "نتائج بأدلة رقمية وإجراء محدد.",
            en: "Findings with numeric evidence and specific action.",
          },
          expectedOutput: `MFA coverage | 18/20 critical -> fix 2 this week
backup age | 1 day -> restore tested 4m
public sensitive shares | 1 found -> restrict today`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مجهول لا يعني آمنًا",
            en: "Tip: unknown does not mean safe",
          },
          body: {
            ar: "بند لم يفحص يسجل فجوة معرفة بموعد فحص، لا علامة خضراء مجاملة.",
            en: "An unchecked item is recorded as a knowledge gap with a check date, not a courtesy green tick.",
          },
        },
      },
      {
        title: {
          ar: "أولويات إصلاح بجهد وأثر",
          en: "Fix priorities by effort and impact",
        },
        paragraphs: {
          ar: [
            "مصفوفة بسيطة: أثر عالٍ وجهد منخفض أولًا (MFA، إلغاء مغادرين، تقييد مشاركة عامة، تحديث راوتر)، أثر عالٍ وجهد عالٍ مشروع مجدول (تجزئة، EDR مدار، استبدال نظام قديم)، ومنخفض أثر يؤجل بوعي. كل إصلاح مالك وموعد وتحقق إعادة فحص وتحديث سجل مخاطر.",
            "إصلاحات سريعة مرئية تبني ثقة إدارة وتمويل مشاريع أكبر؛ ابدأ بانتصارات أسبوع واحد موثقة.",
          ],
          en: [
            "Simple matrix: high impact/low effort first (MFA, revoke departed, restrict public share, update router), high impact/high effort as scheduled project (segmentation, managed EDR, legacy replacement), low impact consciously deferred. Every fix: owner, deadline, recheck verification, risk-register update.",
            "Visible quick fixes build management trust and funding for larger projects; start with documented one-week wins.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'fixes = [("enforce MFA",5,1),("revoke departed accounts",5,1),("segment IoT",4,3),("replace old router",4,2)]\nfor name,impact,effort in sorted(fixes, key=lambda f:-(f[1]/f[2])):\n    print(name,"impact/effort",round(impact/effort,1))',
          explanation: {
            ar: "أثر على جهد يرتب انتصارات سريعة أولًا.",
            en: "Impact over effort orders quick wins first.",
          },
          expectedOutput: `enforce MFA impact/effort 5.0
revoke departed accounts impact/effort 5.0
replace old router impact/effort 2.0
segment IoT impact/effort 1.3`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحقق بعد إصلاح وإلا فهو ادعاء",
            en: "Note: verify after fixing, else it is a claim",
          },
          body: {
            ar: "إعادة فحص دليل إغلاق نتيجة وتحديث سجل مخاطر وتقرير اتجاه.",
            en: "Recheck evidence closes a finding and updates risk register and trend report.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم بلا نطاق وإذن واضحين",
          en: "Mistake: assessment without clear scope/permission",
        },
        body: {
          ar: "تجاوز حدود يضر ثقة وقانونًا؛ نطاق مكتوب وطرق مشروعة.",
          en: "Crossing bounds harms trust/law; written scope, legitimate methods.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير رعب بلا أولويات ومالكين",
          en: "Mistake: terror report without priorities/owners",
        },
        body: {
          ar: "إدارة تشل ولا تصلح؛ أثر وجهد ومالك وموعد وتحقق.",
          en: "Management freezes, fixes nothing; impact, effort, owner, deadline, verification.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تقرير حساس يشارك بلا حماية",
          en: "Mistake: sensitive report shared unprotected",
        },
        body: {
          ar: "خريطة ثغرات تتسرب؛ تشفير ومخولون وحذف زائد.",
          en: "Flaw map leaks; encryption, authorized only, delete excess.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم أصولك بقائمة الدرس",
          en: "Exercise: assess your assets with the lesson checklist",
        },
        prompt: {
          ar: "نفذ تقييم ساعة على أجهزتك وحساباتك ووثق أدلة رقمية وثلاثة إصلاحات فورية ونفذ واحدًا.",
          en: "Run a one-hour assessment on your devices/accounts; document numeric evidence and three immediate fixes; execute one.",
        },
        requirements: {
          ar: ["نطاق ملكية واضح مكتوب.", "أدلة أرقام لا انطباعات عامة."],
          en: [
            "Clear ownership scope written.",
            "Numeric evidence, not general impressions.",
          ],
        },
        hint: {
          ar: "ابدأ بهوية ونسخ ومشاركات؛ أخطر فجوات غالبًا هناك.",
          en: "Start with identity, backup, shares; worst gaps usually there.",
        },
        solution: {
          language: "bash",
          code: "cat > my-assessment.txt <<'EOF'\nMFA: 9/10 critical (fix forum or delete)\nBackup: 1d old, restore OK | Public sensitive shares: 0 after fix\nRouter: current, guest isolated | Alerts: ON\nFix done today: restricted salary-file share\nEOF\ncat my-assessment.txt",
          explanation: {
            ar: "تقييم منفذ بإصلاح فوري موثق.",
            en: "Executed assessment with documented immediate fix.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير تنفيذي صفحة واحدة",
          en: "Exercise: one-page executive report",
        },
        prompt: {
          ar: "حوّل نتائج تقييمك لملخص تنفيذي: مخاطر أعمال وثلاث أولويات وكلفة/جهد ومواعيد ونقاط قوة.",
          en: "Turn assessment findings into an executive summary: business risks, three priorities, cost/effort, deadlines, strengths.",
        },
        requirements: {
          ar: ["لغة أعمال بلا مصطلحات مرعبة.", "كل أولوية بمالك وموعد وتحقق."],
          en: [
            "Business language without terrifying jargon.",
            "Each priority with owner, deadline, verification.",
          ],
        },
        hint: {
          ar: "إدارة تقرر بمال ووقت وخطر عمل لا بأسماء ثغرات.",
          en: "Management decides by money, time, business risk—not flaw names.",
        },
        solution: {
          language: "python",
          code: 'report = ["Risk: email takeover -> MFA all critical (me, this week)",\n "Risk: ransomware -> isolated backup tested (me, done)",\n "Strength: updates current, guest network isolated"]\nfor line in report: print(line)',
          explanation: {
            ar: "تقرير يغير قرارًا لا يرعب قارئًا.",
            en: "A report changing decisions, not terrifying readers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقييم بنطاق وإذن وقائمة فحص وأدلة حالة رقمية.",
      "هوية ومشاركات ونسخ أخطر فجوات وأسرع إصلاحات غالبًا.",
      "فحص مشروع بقراءة؛ لا استغلال لإثبات نقطة.",
      "أولويات بأثر وجهد ومالك وموعد وتحقق إعادة فحص.",
      "تقرير حساس محمي وملخص تنفيذي بلغة أعمال.",
    ],
    takeawaysEn: [
      "Assessment with scope, permission, checklist, numeric state evidence.",
      "Identity, shares, backup are often worst gaps and fastest fixes.",
      "Legitimate read-only checks; no exploitation to prove points.",
      "Priorities by impact/effort with owner, deadline, recheck.",
      "Protected sensitive report; executive summary in business language.",
    ],
    glossary: [
      {
        term: "Assessment",
        definition: {
          ar: "تقييم دفاعي منظم بنطاق وقائمة فحص.",
          en: "Organized defensive evaluation with scope/checklist.",
        },
      },
      {
        term: "Finding",
        definition: {
          ar: "نتيجة موثقة بدليل وخطورة وإصلاح.",
          en: "Documented result with evidence, severity, fix.",
        },
      },
      {
        term: "Quick win",
        definition: {
          ar: "إصلاح عالي أثر منخفض جهد سريع.",
          en: "High-impact low-effort fast fix.",
        },
      },
      {
        term: "Executive summary",
        definition: {
          ar: "ملخص مخاطر وقرارات بلغة أعمال.",
          en: "Business-language risk/decision summary.",
        },
      },
      {
        term: "Verification",
        definition: {
          ar: "تحقق إعادة فحص بعد إصلاح.",
          en: "Rechecking after a fix.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Cybersecurity demo: quick wins first\nfixes=[("MFA",5,1),("segmentation",4,3)]\nfor n,i,e in sorted(fixes,key=lambda f:-(f[1]/f[2])): print(n)',
    quiz: [
      {
        questionAr:
          "تقييم وجد بريد مدير بلا MFA ومشاركة رواتب عامة ومنتدى تافهًا بلا MFA. أولويات؟",
        questionEn:
          "Assessment found admin email without MFA, public salaries share, trivial forum without MFA. Priorities?",
        optionsAr: [
          "بريد مدير ومشاركة رواتب فورًا؛ منتدى منخفض بكلمة فريدة",
          "المنتدى أولًا لأنه سهل",
          "كلها متساوية",
          "لا شيء حتى تدقيق سنوي",
        ],
        optionsEn: [
          "Admin email and salaries share immediately; forum low with unique password",
          "Forum first, easiest",
          "All equal",
          "Nothing until annual audit",
        ],
        answer: 0,
        explanationAr: "أثر وتعرض يحكمان لا سهولة وحده.",
        explanationEn: "Impact and exposure govern, not ease alone.",
      },
      {
        questionAr: "تقرير تقييم حساس أرسل بريدًا عاديًا لكل الموظفين. الخلل؟",
        questionEn:
          "A sensitive assessment report emailed plainly to all staff. The flaw?",
        optionsAr: [
          "طويل أكثر من اللازم",
          "خريطة ثغرات مكشوفة؛ تشفير ومخولون فقط وحذف زائد",
          "ألوانه باهتة",
          "لا ملخص تنفيذي فقط",
        ],
        optionsEn: [
          "Too long",
          "Exposed flaw map; encryption, authorized only, delete excess",
          "Dull colors",
          "Only missing executive summary",
        ],
        answer: 1,
        explanationAr: "وثيقة أمن تحتاج حماية أمنية نفسها.",
        explanationEn: "A security document needs security protection itself.",
      },
      {
        questionAr: "بند تقييم لم يفحص لضيق وقت. تسجيله الصحيح؟",
        questionEn: "An assessment item unchecked for time. Correct recording?",
        optionsAr: [
          "آمن افتراضيًا",
          "حذفه من قائمة",
          "فجوة معرفة بموعد فحص ومالك",
          "علامة خضراء مجاملة",
        ],
        optionsEn: [
          "Safe by default",
          "Delete from list",
          "Knowledge gap with check date and owner",
          "Courtesy green tick",
        ],
        answer: 2,
        explanationAr: "مجهول لا يعني آمنًا.",
        explanationEn: "Unknown does not mean safe.",
      },
      {
        questionAr: "إصلاح أعلن منجزًا دون إعادة فحص. الحكم؟",
        questionEn: "A fix declared done without rechecking. Verdict?",
        optionsAr: [
          "مغلق نهائيًا",
          "يكفي نية المنفذ",
          "التحقق إهانة للفريق",
          "ادعاء حتى تحقق بدليل وإغلاق نتيجة وتحديث سجل",
        ],
        optionsEn: [
          "Closed permanently",
          "Executor intent suffices",
          "Verification insults team",
          "A claim until verified with evidence, finding closed, register updated",
        ],
        answer: 3,
        explanationAr: "تحقق يفصل إصلاحًا حقيقيًا عن إعلان.",
        explanationEn: "Verification separates real fix from announcement.",
      },
    ],
  },
  {
    slug: "cybersecurity-capstone-secure-org",
    titleAr: "المشروع الختامي: تأمين منظمة صغيرة وخطة استجابة بسلّم التقييم 100 نقطة",
    titleEn:
      "Capstone: securing a small organization and response plan with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: منظمة صغيرة حقيقية النمط أو افتراضية موثقة تؤمّنها من جرد ومخاطر وهوية وشبكة ونقاط نهاية وبيانات ونسخ وكشف واستجابة وحوكمة، مع تمرين طاولة وتقرير تنفيذي. سلّم التقييم 100 نقطة يقيم عملك كمهندس أمن مبتدئ يفكر بمنظومة لا بأدوات متناثرة.",
    summaryEn:
      "A capstone combining the whole course: a realistic small organization, real-pattern or documented fictional, secured across inventory, risk, identity, network, endpoints, data, backup, detection, response, and governance, with a tabletop exercise and executive report. A 100-point rubric grades your work as a beginner security engineer thinking in systems, not scattered tools.",
    duration: "180 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "كل دروس الكورس ووحداته الثلاث وبواباتها.",
      "منظمة افتراضية موثقة أو أصول تملكها بإذن؛ لا بيانات حقيقية لآخرين.",
      "وقت مركز وملف مشروع منظم بأدلة وقرارات.",
    ],
    prerequisitesEn: [
      "All course lessons, three units, and their gates.",
      "Documented fictional organization or assets you own with permission; no others' real data.",
      "Focused time and an organized project file with evidence and decisions.",
    ],
    objectivesAr: [
      "بناء خطة أمن منظمة صغيرة متكاملة بطبقات متناسبة.",
      "ربط كل ضابط بخطر وأصل ومالك وموعد وقياس.",
      "تنفيذ تقييم وبلاي بوك وتمرين طاولة وتقرير تنفيذي.",
      "تقديم ميزانية أولويات واقعية بانتصارات سريعة ومشاريع مجدولة.",
      "تقييم ذاتي بسلّم التقييم 100 نقطة وخطة تحسين تالية.",
    ],
    objectivesEn: [
      "Build an integrated small-organization security plan with proportionate layers.",
      "Tie every control to risk, asset, owner, deadline, and measurement.",
      "Execute assessment, playbook, tabletop, and executive report.",
      "Present realistic priority budget with quick wins and scheduled projects.",
      "Self-assess with a 100-point rubric and next improvement plan.",
    ],
    explanationAr: [
      "سيناريو مشروعك: شركة 15 موظفًا، بريد سحابي وملفات مشتركة وموقع وخادم داخلي وWi-Fi وعمل هجين وبيانات عملاء ودفع عبر مزود. مهمتك خطة 90 يومًا: جرد أصول وسجل مخاطر، هوية MFA/passkeys وأقل امتياز، شبكة مجزأة وراوتر محصن، نقاط نهاية محدثة وEDR/حماية وتشفير، بيانات مصنفة ونسخ 3-2-1 مختبر، كشف تنبيهات حاسمة، بلاي بوك فدية وبريد، سياسات قصيرة، وتدريب تصيد.",
      "ميزانية واقعية بمراحل: أسبوع أول انتصارات مجانية/رخيصة (MFA، إلغاء مغادرين، تقييد مشاركات، تحديثات، نسخ معزول)، شهر أول مشاريع متوسطة (تجزئة، مدير كلمات فريق، DNS مفلتر، تدريب)، ربع أول نضج (EDR مدار، مراجعات صلاحيات، تمرين طاولة، سجل مخاطر شهري). كل بند خطر يخفضه وكلفة وجهد ومالك وقياس نجاح؛ إدارة تمول قصة خطر وعودة لا قائمة أدوات.",
      "سلّم التقييم 100 نقطة: جرد ومخاطر 15، هوية وصلاحيات 15، شبكة ونقاط نهاية 15، بيانات ونسخ وخصوصية 15، كشف واستجابة وتمرين طاولة 15، حوكمة وسياسات وموردون 10، تقرير تنفيذي وميزانية أولويات 10، توثيق وأخلاقيات ونطاق 5. درجة صادقة بفجوات معلنة وخطة تحسين أفضل من كمال مزيف؛ مهندس أمن يوثق ما لا يعرفه أيضًا.",
      "تسليم مشروعك ملف منظم: ملخص تنفيذي صفحة، جرد وسجل مخاطر، خطة 90 يومًا بجدول، بلاي بوك واحد على الأقل، نتائج تمرين طاولة، سلّم التقييم ذاتي، وقائمة قرارات تحتاج إدارة. قدمه كأن إدارة ستقرر تمويلًا غدًا: خطر أعمال واضح، أولويات مبررة، وقياسات تثبت تقدمًا بعد 90 يومًا.",
    ],
    explanationEn: [
      "Your project scenario: a 15-employee company, cloud email, shared files, website, internal server, Wi-Fi, hybrid work, customer data, payments via provider. Your task is a 90-day plan: asset inventory and risk register, MFA/passkey identity and least privilege, segmented network and hardened router, updated endpoints with EDR/protection and encryption, classified data and tested 3-2-1 backup, decisive detection alerts, ransomware/mailbox playbooks, short policies, and phishing training.",
      "A realistic phased budget: week one free/cheap wins (MFA, revoke departed, restrict shares, updates, isolated backup), month one medium projects (segmentation, team password manager, filtered DNS, training), quarter one maturity (managed EDR, permission reviews, tabletop, monthly risk register). Each item: risk reduced, cost, effort, owner, success measure; management funds a risk-and-return story, not a tool list.",
      "100-point rubric: inventory/risk 15, identity/permissions 15, network/endpoints 15, data/backup/privacy 15, detection/response/tabletop 15, governance/policies/suppliers 10, executive report/priority budget 10, documentation/ethics/scope 5. An honest score with declared gaps and improvement plan beats fake perfection; a security engineer documents what they do not know too.",
      "Your deliverable is an organized file: one-page executive summary, inventory and risk register, 90-day plan table, at least one playbook, tabletop results, self-rubric, and decisions needing management. Present as if management decides funding tomorrow: clear business risk, justified priorities, and measurements proving progress after 90 days.",
    ],
    sections: [
      {
        title: {
          ar: "خطة 90 يومًا بمراحل وقياسات",
          en: "90-day plan in phases with measurements",
        },
        paragraphs: {
          ar: [
            "أيام 1-7: جرد سريع، MFA حرج، إلغاء مغادرين، تقييد مشاركات عامة، تحديثات وراوتر، نسخ معزول واختبار استعادة. أيام 8-30: مدير كلمات فريق، تجزئة ضيوف/IoT، DNS مفلتر، سياسات قصيرة، تدريب تصيد، تنبيهات حاسمة. أيام 31-90: EDR/حماية مدارة، مراجعة صلاحيات، بلاي بوك وتمرين طاولة، سجل مخاطر شهري، تقرير تقدم بقياسات.",
            "قياسات 90 يومًا: نسبة MFA حرجة 100%، أجهزة محدثة، عمر نسخة ونجاح استعادة، مشاركات عامة حساسة صفر، زمن إبلاغ تصيد، واستثناءات منتهية صفر.",
          ],
          en: [
            "Days 1–7: quick inventory, critical MFA, revoke departed, restrict public shares, updates/router, isolated backup and restore test. Days 8–30: team password manager, guest/IoT segmentation, filtered DNS, short policies, phishing training, decisive alerts. Days 31–90: managed EDR/protection, permission review, playbook and tabletop, monthly risk register, progress report with measurements.",
            "90-day measurements: critical MFA ratio 100%, updated devices, backup age and restore success, zero sensitive public shares, phishing-report time, zero expired exceptions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'plan = [\n ("days 1-7","MFA, revoke departed, restrict shares, isolated backup"),\n ("days 8-30","password manager, segmentation, DNS filter, training"),\n ("days 31-90","managed EDR, playbook, tabletop, risk reviews"),\n]\nfor phase, work in plan: print(phase,"->",work)',
          explanation: {
            ar: "خطة مرحلية بانتصارات سريعة ثم نضج.",
            en: "Phased plan: quick wins, then maturity.",
          },
          expectedOutput:
            `days 1-7 -> MFA, revoke departed, restrict shares, isolated backup
days 8-30 -> password manager, segmentation, DNS filter, training
days 31-90 -> managed EDR, playbook, tabletop, risk reviews`,
        },
        table: {
          title: {
            ar: "سلّم التقييم المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل نجاح"],
            en: ["Axis", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: ["جرد ومخاطر", "15", "أصول وسجل بمالكين ومواعيد"],
              cellsEn: [
                "Inventory/risk",
                "15",
                "Assets and register with owners/deadlines",
              ],
            },
            {
              cellsAr: [
                "هوية وصلاحيات",
                "15",
                "MFA وأقل امتياز وإلغاء مغادرين",
              ],
              cellsEn: [
                "Identity/permissions",
                "15",
                "MFA, least privilege, departed revoked",
              ],
            },
            {
              cellsAr: ["شبكة ونقاط نهاية", "15", "تجزئة وتحديث وتشفير وحماية"],
              cellsEn: [
                "Network/endpoints",
                "15",
                "Segmentation, updates, encryption, protection",
              ],
            },
            {
              cellsAr: [
                "بيانات ونسخ وكشف واستجابة",
                "30",
                "تصنيف و3-2-1 مختبر وتنبيهات وبلاي بوك وتمرين",
              ],
              cellsEn: [
                "Data/backup/detect/respond",
                "30",
                "Classification, tested 3-2-1, alerts, playbook, exercise",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بانتصارات أسبوع مرئية",
            en: "Tip: start with visible one-week wins",
          },
          body: {
            ar: "ثقة إدارة وتمويل مشاريع أكبر يبنيان بنتائج سريعة موثقة لا وعود ربع سنوية.",
            en: "Management trust and larger-project funding build on documented fast results, not quarterly promises.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم 100 نقطة بتقييم صادق",
          en: "100-point rubric with honest assessment",
        },
        paragraphs: {
          ar: [
            "قيّم كل محور بدليل: جرد ومخاطر، هوية، شبكة ونهايات، بيانات ونسخ، كشف واستجابة، حوكمة، تقرير وميزانية، توثيق وأخلاقيات. نقص بلا دليل صفر أو جزئي؛ فجوة معلنة بخطة تحسين جزء نضج لا عيب يخفى.",
            "اطلب مراجعة زميل أو مرشد إن أمكن بسؤال واحد: أين أخطر فجوة لم أرها؟ عين ثانية تكشف عمى صاحب خطة.",
          ],
          en: [
            "Score each axis with evidence: inventory/risk, identity, network/endpoints, data/backup, detection/response, governance, report/budget, documentation/ethics. Missing evidence scores zero or partial; a declared gap with improvement plan is maturity, not a hidden flaw.",
            "Seek peer/mentor review if possible with one question: where is the most dangerous gap I missed? A second eye reveals a planner's blindness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {"inventory/risk":15,"identity":15,"network/endpoints":15,\n "data/backup":15,"detect/respond":15,"governance":10,\n "report/budget":10,"docs/ethics":5}\nprint("total", sum(rubric.values()))\nfor k,v in rubric.items(): print(k,v)',
          explanation: {
            ar: "سلّم التقييم مجموعها 100 بمحاور متوازنة.",
            en: "Rubric totaling 100 across balanced axes.",
          },
          expectedOutput: `total 100
inventory/risk 15
identity 15
network/endpoints 15
data/backup 15
detect/respond 15
governance 10
report/budget 10
docs/ethics 5`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فجوة معلنة نضج لا فشل",
            en: "Note: a declared gap is maturity, not failure",
          },
          body: {
            ar: "خطة تحسين بمالك وموعد أصدق من كمال ورقي ينكشف في حادثة.",
            en: "An improvement plan with owner/deadline is more honest than paper perfection exposed in an incident.",
          },
        },
      },
      {
        title: {
          ar: "عرض تنفيذي يقرر تمويلًا",
          en: "Executive presentation that decides funding",
        },
        paragraphs: {
          ar: [
            "ابدأ بخطر أعمال: توقف فدية أسبوعًا، تسريب عملاء، احتيال تحويل. ثم وضع حالي بأرقام، خطة 90 يومًا بكلفة وجهد، قياسات نجاح، وقرارات مطلوبة اليوم. تجنب غرق مصطلحات؛ كل أداة تربط بخطر يفهمه مدير غير تقني.",
            "اختم ببدائل واعية: ما يؤجل وخطر تأجيله بتوقيع مسؤول، حتى يكون قرار مخاطرة عملًا لا صمتًا تقنيًا.",
          ],
          en: [
            "Start with business risk: week-long ransomware stop, customer leak, transfer fraud. Then current state in numbers, 90-day plan with cost/effort, success measures, decisions needed today. Avoid jargon drowning; every tool ties to a risk a non-technical manager understands.",
            "Close with conscious alternatives: what is deferred and its deferral risk with accountable signature, making risk a business decision, not technical silence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > executive-summary.txt <<'EOF'\nTop risks: ransomware stop, email takeover, payment fraud\n90-day plan: MFA/backup/shares week1; segmentation/training month1;\nEDR/playbook/tabletop quarter1\nMeasures: MFA 100% critical, restore tested, zero public sensitive shares\nDecisions needed: budget + owners + maintenance windows\nEOF\ncat executive-summary.txt",
          explanation: {
            ar: "ملخص تنفيذي بخطر وخطة وقياس وقرارات.",
            en: "Executive summary with risk, plan, measures, decisions.",
          },
          expectedOutput:
            "Decisions needed: budget + owners + maintenance windows",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا بيانات حقيقية لآخرين في مشروعك",
            en: "Warning: no others' real data in your project",
          },
          body: {
            ar: "منظمة افتراضية أو أصولك بإذن وبيانات وهمية؛ مشروع تعلم لا يبرر تعرض خصوصية.",
            en: "Fictional organization or your permitted assets with dummy data; a learning project never justifies privacy exposure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة أدوات بلا مخاطر وأصول ومالكين",
          en: "Mistake: tool plan without risks, assets, owners",
        },
        body: {
          ar: "إدارة لا تمول أدوات غامضة؛ كل ضابط بخطر وقياس وموعد.",
          en: "Management does not fund vague tools; every control with risk, measure, deadline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كمال مزيف بلا فجوات معلنة",
          en: "Mistake: fake perfection without declared gaps",
        },
        body: {
          ar: "ينكشف في حادثة؛ تقييم صادق وخطة تحسين نضج مهني.",
          en: "Exposed in an incident; honest assessment and improvement plan are professional maturity.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بيانات حقيقية لآخرين في مشروع تعلم",
          en: "Mistake: others' real data in a learning project",
        },
        body: {
          ar: "خصوصية وإذن حدود صارمة؛ افتراضي أو ملكك وبيانات وهمية.",
          en: "Privacy/permission are strict bounds; fictional or yours with dummy data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملف مشروع ختامي كامل",
          en: "Exercise: complete capstone project file",
        },
        prompt: {
          ar: "ابنِ ملف مشروعك: ملخص تنفيذي وجرد وسجل مخاطر وخطة 90 يومًا وبلاي بوك وتمرين طاولة وسلّم التقييم ذاتي.",
          en: "Build your project file: executive summary, inventory, risk register, 90-day plan, playbook, tabletop, self-rubric.",
        },
        requirements: {
          ar: [
            "منظمة افتراضية أو أصولك بإذن وبيانات وهمية.",
            "كل أولوية بمالك وموعد وقياس.",
          ],
          en: [
            "Fictional org or your permitted assets, dummy data.",
            "Every priority with owner, deadline, measure.",
          ],
        },
        hint: {
          ar: "ابدأ بسيناريو الدرس وعدّل حجمًا وقطاعًا بوعي موثق.",
          en: "Start with the lesson scenario; adjust size/sector consciously and documented.",
        },
        solution: {
          language: "bash",
          code: "mkdir -p capstone && cat > capstone/README.txt <<'EOF'\n01 executive summary | 02 inventory + risk register\n03 90-day plan + budget | 04 playbook | 05 tabletop results\n06 rubric self-score + improvement plan\nEOF\ncat capstone/README.txt",
          explanation: {
            ar: "ملف منظم يقدم لإدارة ويراجع بسهولة.",
            en: "Organized file presentable to management and reviewable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض قرار في خمس دقائق",
          en: "Exercise: five-minute decision presentation",
        },
        prompt: {
          ar: "قدم مشروعك شفهيًا أو كتابة في خمس دقائق: خطر ووضع وخطة وقياس وقرارات مطلوبة، بلا غرق مصطلحات.",
          en: "Present your project orally or in writing in five minutes: risk, state, plan, measures, decisions needed, without jargon drowning.",
        },
        requirements: {
          ar: ["خطر أعمال يفتتح العرض.", "قرارات محددة تختمه."],
          en: [
            "Business risk opens the presentation.",
            "Specific decisions close it.",
          ],
        },
        hint: {
          ar: "مدير غير تقني جمهورك؛ اربط كل أداة بخطر يفهمه.",
          en: "A non-technical manager is your audience; tie every tool to understood risk.",
        },
        solution: {
          language: "python",
          code: 'pitch = ["risk: week-long ransomware stop","state: MFA 60%, backup untested",\n "plan: week1 MFA+isolated backup, month1 segmentation+training",\n "measure: MFA 100%, restore tested","decision: approve budget+owners today"]\nfor line in pitch: print(line)',
          explanation: {
            ar: "عرض قرار لا محاضرة مصطلحات.",
            en: "A decision pitch, not a jargon lecture.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي منظومة طبقات متناسبة لا أدوات متناثرة.",
      "خطة 90 يومًا بانتصارات سريعة ثم مشاريع نضج مجدولة.",
      "سلّم التقييم 100 نقطة بدليل وفجوات معلنة وخطة تحسين.",
      "عرض تنفيذي بخطر أعمال وقياسات وقرارات مطلوبة.",
      "أخلاقيات ونطاق وبيانات وهمية حدود مشروع صارمة.",
    ],
    takeawaysEn: [
      "Capstone is a proportionate layered system, not scattered tools.",
      "90-day plan: quick wins, then scheduled maturity projects.",
      "100-point rubric with evidence, declared gaps, improvement plan.",
      "Executive presentation with business risk, measures, decisions needed.",
      "Ethics, scope, dummy data are strict project bounds.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس كاملة.",
          en: "Final project integrating whole-course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم التقييم تقييم بمحاور ونقاط وأدلة.",
          en: "Assessment rubric with axes, points, evidence.",
        },
      },
      {
        term: "90-day plan",
        definition: {
          ar: "خطة مرحلية بانتصارات ومشاريع وقياسات.",
          en: "Phased plan with wins, projects, measures.",
        },
      },
      {
        term: "Residual risk acceptance",
        definition: {
          ar: "قبول مخاطرة متبقية بتوقيع مسؤول.",
          en: "Accountable signed acceptance of remaining risk.",
        },
      },
      {
        term: "Business risk",
        definition: {
          ar: "خطر بلغة توقف وخسارة وثقة لا مصطلحات.",
          en: "Risk in stoppage/loss/trust language, not jargon.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Cybersecurity demo: capstone rubric\nrubric = [15,15,15,15,15,10,10,5]\nprint("rubric total:", sum(rubric))',
    quiz: [
      {
        questionAr:
          "خطة أمن قائمة أدوات غالية بلا جرد ولا مخاطر ولا مالكين. الحكم؟",
        questionEn:
          "A security plan listing expensive tools without inventory, risks, or owners. Verdict?",
        optionsAr: [
          "مرفوضة مهنيًا؛ كل ضابط بخطر وأصل ومالك وموعد وقياس",
          "ممتازة لحداثتها",
          "تحتاج أدوات أكثر",
          "تكفي إن وافق بائع",
        ],
        optionsEn: [
          "Professionally rejected; every control needs risk, asset, owner, deadline, measure",
          "Excellent for modernity",
          "Needs more tools",
          "Enough if a vendor approves",
        ],
        answer: 0,
        explanationAr: "منظومة مخاطر لا سلة تسوق.",
        explanationEn: "A risk system, not a shopping basket.",
      },
      {
        questionAr: "أسبوع أول خطة 90 يومًا لمنظمة صغيرة. أولويات؟",
        questionEn:
          "Week one of a small organization's 90-day plan. Priorities?",
        optionsAr: [
          "شهادة دولية فورية",
          "MFA حرج وإلغاء مغادرين وتقييد مشاركات وتحديثات ونسخ معزول مختبر",
          "مكتب أمن فخم",
          "إعادة بناء كل الأنظمة",
        ],
        optionsEn: [
          "Instant international certificate",
          "Critical MFA, revoke departed, restrict shares, updates, isolated tested backup",
          "Luxury security office",
          "Rebuild all systems",
        ],
        answer: 1,
        explanationAr: "انتصارات سريعة عالية أثر منخفضة جهد أولًا.",
        explanationEn: "High-impact low-effort quick wins first.",
      },
      {
        questionAr: "سلّم التقييم ذاتي 100/100 بلا أدلة ولا فجوات. تقييم مهني؟",
        questionEn:
          "Self-rubric 100/100 without evidence or gaps. Professional assessment?",
        optionsAr: [
          "كمال يستحق احتفالًا",
          "درجة منخفضة ظالمة",
          "كمال مزيف؛ دليل وفجوات معلنة وخطة تحسين نضج حقيقي",
          "لا حاجة سلّم التقييم أصلًا",
        ],
        optionsEn: [
          "Perfection to celebrate",
          "Unfairly low score",
          "Fake perfection; evidence, declared gaps, improvement plan are real maturity",
          "No rubric needed at all",
        ],
        answer: 2,
        explanationAr: "صدق تقييم يبني ثقة إدارة ومراجع.",
        explanationEn: "Honest assessment builds management/reviewer trust.",
      },
      {
        questionAr:
          "عرض لإدارة يغرق بمصطلحات ثغرات وأدوات بلا خطر أعمال أو قرارات. إصلاحه؟",
        questionEn:
          "Management presentation drowns in flaw/tool jargon without business risk or decisions. Fix?",
        optionsAr: [
          "مصطلحات أكثر",
          "شرائح أطول",
          "حذف ميزانية",
          "خطر أعمال ووضع بأرقام وخطة وقياسات وقرارات مطلوبة اليوم",
        ],
        optionsEn: [
          "More jargon",
          "Longer slides",
          "Remove budget",
          "Business risk, numeric state, plan, measures, decisions needed today",
        ],
        answer: 3,
        explanationAr: "إدارة تقرر بخطر وعودة وقياس.",
        explanationEn: "Management decides by risk, return, measurement.",
      },
    ],
  },
  {
    slug: "cybersecurity-career-roadmap",
    titleAr:
      "المسار المهني في الأمن السيبراني: أدوار وشهادات ومعرض أعمال وخطة تعلم",
    titleEn:
      "Cybersecurity career path: roles, certifications, portfolio, and learning plan",
    summaryAr:
      "ختام الكورس بداية مهنة: أدوار SOC ومحلل أمن وGRC ومهندس أمن ومختبر اختراق أخلاقي بإذن، شهادات تفتح أبوابًا لا تصنع مهارة وحدها، معرض أعمال مختبر موثق، وخطة تعلم تالية في كورسات أمن الويب والمختبرات وSOC والتشفير والسحابة بترتيب واعٍ.",
    summaryEn:
      "The course's end is a career's start: SOC, security analyst, GRC, security engineer, and authorized ethical-testing roles; certifications opening doors but not making skill alone; a documented lab portfolio; and a next learning plan across web security, labs, SOC, cryptography, and cloud in conscious order.",
    duration: "60 دقيقة",
    source: "https://www.nist.gov/cybersecurity",
    prerequisitesAr: [
      "إتمام دروس الكورس ومشروعه الختامي أو قرب ذلك.",
      "صدق مع نقطة بدايتك: خبرة تقنية ووقت وميزانية تعلم.",
      "لا وعود وظيفة سريعة؛ مهنة تبنى بمهارة وممارسة وأخلاقيات.",
    ],
    prerequisitesEn: [
      "Completing course lessons and capstone, or near it.",
      "Honesty about your starting point: technical experience, time, learning budget.",
      "No quick-job promises; a career built on skill, practice, ethics.",
    ],
    objectivesAr: [
      "مقارنة أدوار أمن رئيسية بمهامها ومهارات دخولها.",
      "اختيار شهادات متناسبة مع دور وخبرة وميزانية بلا مطاردة شعارات.",
      "بناء معرض أعمال مختبر ومشاريع موثقة أخلاقية.",
      "كتابة خطة تعلم 6-12 شهرًا بمهارات ومشاريع وقياسات.",
      "التحضير لمقابلات بسيناريوهات دفاعية وقصص مشاريع.",
    ],
    objectivesEn: [
      "Compare main security roles by tasks and entry skills.",
      "Choose certifications fitting role, experience, budget without logo-chasing.",
      "Build an ethical documented lab/project portfolio.",
      "Write a 6–12 month learning plan with skills, projects, measures.",
      "Prepare for interviews with defensive scenarios and project stories.",
    ],
    explanationAr: [
      "أدوار أمن متنوعة: محلل SOC يراقب تنبيهات ويحقق ويصعّد، محلل أمن عام يقيم ضوابط ومخاطر، GRC حوكمة وامتثال وتدقيق، مهندس أمن يبني ضوابط وأتمتة، مهندس سحابة/شبكة أمني، مختبر اختراق أخلاقي بإذن ونطاق، ومستجيب حوادث وتحقيقات رقمية. لا دور «هاكر» واحد؛ اختر بحسب ميلك: مراقبة وتحقيق، بناء وهندسة، سياسات وتدقيق، أو اختبار مصرح.",
      "أساسيات دخول لا تتغير: شبكات وأنظمة تشغيل Linux/Windows وهوية وتشفير تطبيقي وسجلات وسكربتة خفيفة وكتابة تقارير واضحة. كورسنا وضع خريطة؛ تعمق تالٍ في أمن ويب ومختبرات أخلاقية وSOC واستجابة وتشفير وأمن سحابة بحسب دور مستهدف، مع ممارسة مختبر موثقة أسبوعية لا مشاهدة سلبية فقط.",
      "شهادات تفتح فرز سير ذاتية وتفرض منهجًا: مدخلية مثل Security+ وGoogle Cybersecurity وCCNA للأدوار الشبكية، ثم متخصصة SOC وسحابة وGRC بحسب مسار، ومتقدمة خبرة مثل CISSP لاحقًا بسنوات ممارسة. شهادة بلا مختبر ومشاريع ورقة؛ مشروع موثق بلا شهادة قد يفوت فرزًا آليًا. امزج بميزانية ووقت واقعيين ولا تشترِ وعود توظيف.",
      "معرض أعمال أخلاقي مقنع: مختبر معزول موثق، مشروع تأمين منظمة صغيرة، بلاي بوك وتمرين طاولة، تقارير تقييم أصولك، سكربتات تدقيق قراءة، وملخصات تعلم بمصطلحات دقيقة عربي/إنجليزي. مقابلات تختبر سيناريو: بريد مخترق، فدية، تنبيه غريب؛ أجب بمنهج احتواء وتحقيق واتصال لا بأسماء أدوات. أخلاقياتك وسمعتك رأس مال مهنة أمن كله.",
    ],
    explanationEn: [
      "Security roles vary: SOC analyst monitors alerts, investigates, escalates; general security analyst assesses controls/risk; GRC governance/compliance/audit; security engineer builds controls/automation; cloud/network security engineer; authorized ethical penetration tester with scope; incident responder/digital forensics. There is no single 'hacker' role; choose by inclination: monitoring/investigation, building/engineering, policy/audit, or authorized testing.",
      "Entry foundations do not change: networking, Linux/Windows operating systems, identity, applied cryptography, logs, light scripting, clear report writing. This course drew the map; next depth in web security, ethical labs, SOC/response, cryptography, and cloud security by target role, with weekly documented lab practice—not passive watching only.",
      "Certifications open résumé screening and impose curriculum: entry-level like Security+, Google Cybersecurity, CCNA for network roles; then specialized SOC/cloud/GRC by path; advanced experience-based like CISSP later with years of practice. A certificate without lab/projects is paper; a documented project without a certificate may miss automated screening. Combine with realistic budget/time; never buy employment promises.",
      "A convincing ethical portfolio: documented isolated lab, small-organization securing project, playbook and tabletop, your-asset assessment reports, read-only audit scripts, learning summaries with precise Arabic/English terminology. Interviews test scenarios: compromised mailbox, ransomware, strange alert; answer with containment/investigation/communication method, not tool names. Your ethics and reputation are a security career's entire capital.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار دور بمهام يومية لا بصورة سينمائية",
          en: "Choosing a role by daily tasks, not cinematic image",
        },
        paragraphs: {
          ar: [
            "اسأل نفسك: أحب مراقبة وتحقيقًا وسهر مناوبات SOC؟ بناء أتمتة وضوابط هندسية؟ سياسات وتدقيق واجتماعات GRC؟ اختبارًا مصرحًا وتقارير ثغرات؟ تحدث مع ممارسين واقرأ إعلانات وظائف حقيقية ومهاراتها المتكررة، وابنِ خطة سد فجوات بترتيب تكرارها في سوقك.",
            "دعم تقني وشبكات وإدارة أنظمة أبواب دخول واقعية لكثيرين نحو أمن؛ خبرة تشغيل حقيقية تسبق تخصصًا ضيقًا غالبًا.",
          ],
          en: [
            "Ask yourself: do I love monitoring/investigation and SOC shifts, building automation/engineering controls, GRC policy/audit/meetings, or authorized testing and flaw reports? Talk to practitioners, read real job ads and their repeated skills, and build a gap-closing plan ordered by their frequency in your market.",
            "IT support, networking, and systems administration are realistic entry doors toward security for many; real operational experience often precedes narrow specialization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'roles = {\n "SOC analyst": "alerts, triage, escalation, shifts",\n "security engineer": "controls, automation, architecture",\n "GRC analyst": "risk, policy, audit, compliance",\n "ethical tester": "authorized scope, reports, retest",\n}\nfor r,t in roles.items(): print(r,"->",t)',
          explanation: {
            ar: "أدوار بمهام يومية تختار بينها بوعي.",
            en: "Roles by daily tasks to choose consciously.",
          },
          expectedOutput: `SOC analyst -> alerts, triage, escalation, shifts
security engineer -> controls, automation, architecture
GRC analyst -> risk, policy, audit, compliance
ethical tester -> authorized scope, reports, retest`,
        },
        table: {
          title: {
            ar: "قرار: ميل مهني، ما دور وخطة؟",
            en: "Decision: career inclination, what role and plan?",
          },
          headers: {
            ar: ["الميل", "الدور", "تعميق تالٍ"],
            en: ["Inclination", "Role", "Next depth"],
          },
          rows: [
            {
              cellsAr: [
                "مراقبة وتحقيق",
                "محلل SOC",
                "سجلات وSIEM واستجابة حوادث",
              ],
              cellsEn: [
                "Monitoring/investigation",
                "SOC analyst",
                "Logs, SIEM, incident response",
              ],
            },
            {
              cellsAr: ["بناء وأتمتة", "مهندس أمن", "سحابة وضوابط وسكربتة"],
              cellsEn: [
                "Building/automation",
                "Security engineer",
                "Cloud, controls, scripting",
              ],
            },
            {
              cellsAr: ["سياسات وتدقيق", "GRC", "حوكمة ومخاطر وامتثال وخصوصية"],
              cellsEn: [
                "Policy/audit",
                "GRC",
                "Governance, risk, compliance, privacy",
              ],
            },
            {
              cellsAr: [
                "اختبار مصرح",
                "مختبر اختراق أخلاقي",
                "أمن ويب ومختبرات وتقارير",
              ],
              cellsEn: [
                "Authorized testing",
                "Ethical penetration tester",
                "Web security, labs, reporting",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ إعلانات وظائف سوقك الحقيقية",
            en: "Tip: read your market's real job ads",
          },
          body: {
            ar: "مهارات متكررة في إعلانات دورك المستهدف خطة تعلم أصدق من قوائم عامة.",
            en: "Repeated skills in target-role ads are a truer learning plan than generic lists.",
          },
        },
      },
      {
        title: {
          ar: "خطة 6-12 شهرًا بمشاريع وقياسات",
          en: "6–12 month plan with projects and measures",
        },
        paragraphs: {
          ar: [
            "نموذج: شهران تعميق شبكات وLinux وسكربتة، شهران أمن ويب ومختبرات مصرحة، شهران SOC وسجلات واستجابة، ثم شهادة مدخلية ومشروع معرض وتقديم وظائف/تدريب مع استمرار مختبر أسبوعي. عدّل بحسب دور ووقت؛ قياس شهري بمشروع موثق لا ساعات مشاهدة فقط.",
            "مجتمع مهني ومرشد ومساهمات تعليمية عربية تسرع نموًا وسمعة؛ علّم ما تعلمته بملخصات دقيقة وأخلاقيات صريحة.",
          ],
          en: [
            "Model: two months deepening networking/Linux/scripting, two months web security and authorized labs, two months SOC/logs/response, then entry certification, portfolio project, job/internship applications with continuing weekly lab. Adjust by role/time; monthly measure by documented project, not watching hours only.",
            "Professional community, mentor, and Arabic educational contributions accelerate growth and reputation; teach what you learned with precise summaries and explicit ethics.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > career-plan.txt <<'EOF'\nMonths 1-2: networking + Linux + scripting, lab weekly\nMonths 3-4: web security + authorized labs, 2 projects\nMonths 5-6: SOC/logs/response + entry certification\nOngoing: portfolio, community, applications, ethics\nEOF\ncat career-plan.txt",
          explanation: {
            ar: "خطة مرحلية بمشاريع لا مشاهدة فقط.",
            en: "Phased plan with projects, not watching only.",
          },
          expectedOutput: "Months 5-6: SOC/logs/response + entry certification",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تشترِ وعود توظيف وشهادات وهمية",
            en: "Warning: do not buy employment promises and fake certificates",
          },
          body: {
            ar: "تحقق من جهة شهادة وسمعتها ومتطلبات خبرة؛ مهارة موثقة أصل لا يزور.",
            en: "Verify certification body, reputation, experience requirements; documented skill is an asset that cannot be forged.",
          },
        },
      },
      {
        title: {
          ar: "مقابلات سيناريو وقصص مشاريع",
          en: "Scenario interviews and project stories",
        },
        paragraphs: {
          ar: [
            "حضّر قصص مشروع بصيغة موقف ومهمة وإجراء ونتيجة ودرس: تأمين منظمة، تقييم أصول، تمرين طاولة. سيناريو بريد مخترق أجب: احتواء كلمة وجلسات وMFA، تحليل قواعد تحويل وسجلات، إبلاغ واتصال، استئصال واستعادة ومراقبة، دروس وضوابط. منهج هادئ يهزم حفظ أدوات.",
            "سيرة ذاتية صادقة بمشاريع وروابط معرض ومهارات قابلة إثبات؛ مبالغة تنكشف في أول سيناريو وتدمر ثقة مهنة رأس مالها ثقة.",
          ],
          en: [
            "Prepare project stories as situation, task, action, result, lesson: securing an organization, asset assessment, tabletop. Compromised-mailbox scenario answer: contain password/sessions/MFA, analyze forwarding rules/logs, report/communicate, eradicate/recover/monitor, lessons/controls. Calm method beats tool memorization.",
            "An honest résumé with projects, portfolio links, provable skills; exaggeration is exposed in the first scenario and destroys trust in a career whose capital is trust.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'answer = ["contain: password/sessions/MFA","analyze: rules/logs/sent mail",\n "report: security + affected contacts","recover: clean + monitor","learn: controls + training"]\nfor step in answer: print(step)',
          explanation: {
            ar: "إجابة سيناريو بمنهج احتواء وتحقيق واتصال.",
            en: "Scenario answer by containment/investigation/communication method.",
          },
          expectedOutput: `contain: password/sessions/MFA
analyze: rules/logs/sent mail
report: security + affected contacts
recover: clean + monitor
learn: controls + training`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أخلاقياتك رأس مالك المهني",
            en: "Note: your ethics are your professional capital",
          },
          body: {
            ar: "سمعة نظيفة وإذن ونطاق دائمًا؛ اختصار غير أخلاقي قد ينهي مهنة قبل بدايتها.",
            en: "Clean reputation, permission, and scope always; an unethical shortcut can end a career before it starts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة شهادات بلا مختبر ومشاريع",
          en: "Mistake: chasing certificates without lab/projects",
        },
        body: {
          ar: "ورقة بلا مهارة تنكشف سيناريو؛ امزج شهادة وممارسة موثقة.",
          en: "Paper without skill is exposed by scenario; combine certificate and documented practice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعلم هجوم قبل أساسيات دفاع وشبكات",
          en: "Mistake: learning offense before defense/networking foundations",
        },
        body: {
          ar: "بناء هش وأخلاقيات مهزوزة؛ أساسيات ومختبر مصرح أولًا.",
          en: "Fragile building and shaky ethics; foundations and authorized lab first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مبالغة سيرة ذاتية بمهارات لا تثبت",
          en: "Mistake: résumé exaggeration with unprovable skills",
        },
        body: {
          ar: "أول مقابلة سيناريو تهدم ثقة؛ صدق ومشاريع قابلة عرض.",
          en: "First scenario interview destroys trust; honesty and presentable projects.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مهنة 6-12 شهرًا",
          en: "Exercise: 6–12 month career plan",
        },
        prompt: {
          ar: "اختر دورًا مستهدفًا واكتب خطة بمهارات ومشاريع مختبر وشهادة محتملة وقياسات شهرية وميزانية واقعية.",
          en: "Choose a target role and write a plan with skills, lab projects, possible certification, monthly measures, realistic budget.",
        },
        requirements: {
          ar: [
            "إعلانات وظائف حقيقية مرجع مهارات.",
            "مشروع موثق كل شهر على الأقل.",
          ],
          en: [
            "Real job ads as skills reference.",
            "At least one documented project monthly.",
          ],
        },
        hint: {
          ar: "ابدأ بفجوات أساسيات: شبكات وLinux وسجلات وكتابة تقارير.",
          en: "Start with foundation gaps: networking, Linux, logs, report writing.",
        },
        solution: {
          language: "bash",
          code: "cat > my-career-plan.txt <<'EOF'\nTarget: SOC analyst | Gaps: logs/SIEM, Linux, scripting\nMonthly: 1 lab project documented + review\nCert: entry-level after projects | Budget/time: realistic\nEOF\ncat my-career-plan.txt",
          explanation: {
            ar: "خطة بدور وفجوات ومشاريع وقياس.",
            en: "Plan with role, gaps, projects, measurement.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قصة مشروع لمقابلة",
          en: "Exercise: project story for an interview",
        },
        prompt: {
          ar: "اكتب قصة مشروعك الختامي بصيغة موقف ومهمة وإجراء ونتيجة ودرس في دقيقتين كلامًا أو صفحة كتابة.",
          en: "Write your capstone story as situation, task, action, result, lesson in two spoken minutes or one written page.",
        },
        requirements: {
          ar: ["أرقام وقياسات حقيقية من مشروعك.", "درس وفجوة معلنة بصدق."],
          en: [
            "Real numbers/measures from your project.",
            "Honest lesson and declared gap.",
          ],
        },
        hint: {
          ar: "أخطر فجوة وجدتها وكيف عالجتها قصة نضج قوية.",
          en: "The most dangerous gap you found and treated is a strong maturity story.",
        },
        solution: {
          language: "python",
          code: 'story = ["S: small org, MFA 40%, backup untested","T: 90-day security plan",\n "A: MFA, isolated backup, segmentation, playbook","R: MFA 100% critical, restore 4m",\n "L: inventory first; declared gaps build trust"]\nfor line in story: print(line)',
          explanation: {
            ar: "قصة منهج ونتيجة ودرس لا أسماء أدوات.",
            en: "A method/result/lesson story, not tool names.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أدوار أمن متنوعة تختار بمهام يومية وميل حقيقي.",
      "أساسيات شبكات وأنظمة وهوية وسجلات وسكربتة وتقارير لا تستبدل.",
      "شهادة ومختبر ومشاريع موثقة معًا لا ورقة وحدها.",
      "خطة 6-12 شهرًا بمشروع شهري وقياسات وميزانية واقعية.",
      "أخلاقيات وسمعة وصدق رأس مال مهنة أمن كله.",
    ],
    takeawaysEn: [
      "Varied security roles chosen by daily tasks and real inclination.",
      "Networking, systems, identity, logs, scripting, reporting foundations are irreplaceable.",
      "Certificate plus lab plus documented projects, not paper alone.",
      "6–12 month plan with monthly project, measures, realistic budget.",
      "Ethics, reputation, honesty are a security career's entire capital.",
    ],
    glossary: [
      {
        term: "SOC analyst",
        definition: {
          ar: "محلل مراقبة تنبيهات وتحقيق وتصعيد.",
          en: "Alert monitoring, investigation, escalation analyst.",
        },
      },
      {
        term: "GRC",
        definition: {
          ar: "حوكمة ومخاطر وامتثال وتدقيق.",
          en: "Governance, risk, compliance, audit.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "معرض مشاريع موثقة يثبت مهارة.",
          en: "Documented projects proving skill.",
        },
      },
      {
        term: "Security+",
        definition: {
          ar: "شهادة مدخلية أمن عام معروفة.",
          en: "Well-known entry-level general security certification.",
        },
      },
      {
        term: "Authorized testing",
        definition: {
          ar: "اختبار أمن بإذن ونطاق مكتوبين.",
          en: "Security testing with written permission/scope.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Cybersecurity demo: career plan\nplan = ["foundations","lab projects","certification","portfolio","apply"]\nprint(" -> ".join(plan))',
    quiz: [
      {
        questionAr:
          "مرشح بشهادات كثيرة بلا مختبر ولا مشاريع يعجز عن سيناريو بريد مخترق. الدرس؟",
        questionEn:
          "A candidate with many certificates, no lab/projects, fails a compromised-mailbox scenario. Lesson?",
        optionsAr: [
          "شهادة مع ممارسة موثقة ومنهج سيناريو معًا",
          "شهادات أكثر تحل",
          "حفظ أدوات أسماء",
          "مبالغة سيرة أكثر",
        ],
        optionsEn: [
          "Certificate plus documented practice and scenario method together",
          "More certificates solve it",
          "Memorize tool names",
          "Exaggerate résumé more",
        ],
        answer: 0,
        explanationAr: "مهارة مثبتة تهزم ورقة وحده.",
        explanationEn: "Proven skill beats paper alone.",
      },
      {
        questionAr: "ميلك مراقبة وتحقيق وتنبيهات ومناوبات. دور أنسب بداية؟",
        questionEn:
          "Your inclination is monitoring, investigation, alerts, shifts. Most fitting starting role?",
        optionsAr: [
          "GRC سياسات فقط",
          "محلل SOC",
          "مبيعات برمجيات",
          "مصمم شعارات",
        ],
        optionsEn: [
          "Policy-only GRC",
          "SOC analyst",
          "Software sales",
          "Logo designer",
        ],
        answer: 1,
        explanationAr: "مهام يومية تحدد دورًا لا صورة سينمائية.",
        explanationEn: "Daily tasks define a role, not cinematic image.",
      },
      {
        questionAr:
          "خطة تعلم مشاهدة فيديو فقط ستة أشهر بلا مختبر أو مشاريع. إصلاحها؟",
        questionEn:
          "A learning plan of video watching only for six months, no lab/projects. Its fix?",
        optionsAr: [
          "فيديو أسرع",
          "شهادات وهمية",
          "مشروع مختبر موثق شهريًا وقياسات ومراجعة فجوات دور مستهدف",
          "حفظ مصطلحات فقط",
        ],
        optionsEn: [
          "Faster video",
          "Fake certificates",
          "Monthly documented lab project, measures, target-role gap review",
          "Memorize terms only",
        ],
        answer: 2,
        explanationAr: "ممارسة موثقة تبني مهارة ومعرضًا.",
        explanationEn: "Documented practice builds skill and portfolio.",
      },
      {
        questionAr: "عرض عمل يطلب اختبار أمن عملاء بلا إذن مكتوب. موقف مهني؟",
        questionEn:
          "A job offer asks testing clients' security without written permission. Professional stance?",
        optionsAr: [
          "قبول لسرعة بدء",
          "اختبار نصف عملاء",
          "إخفاء عن إدارة",
          "رفض أو اشتراط إذن ونطاق مكتوبين؛ أخلاقيات وسمعة رأس مال",
        ],
        optionsEn: [
          "Accept for fast start",
          "Test half the clients",
          "Hide from management",
          "Refuse or require written permission/scope; ethics/reputation are capital",
        ],
        answer: 3,
        explanationAr: "مهنة أمن لا تبنى بخرق حدودها.",
        explanationEn:
          "A security career is not built by violating its bounds.",
      },
    ],
  },
];
