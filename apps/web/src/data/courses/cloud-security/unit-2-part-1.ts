import type { CourseLesson } from "@/data/course-types";

export const cloudSecurityUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "cloud-compute-hardening",
    titleAr:
      "تحصين الحوسبة السحابية (Compute Hardening): صور ذهبية وتحديث وبيانات وصفية محمية",
    titleEn:
      "Cloud compute hardening: golden images, patching, and protected metadata",
    summaryAr:
      "الخوادم الافتراضية في السحابة مسؤوليتك من نظام التشغيل صعودًا. درس تحصين الحوسبة: صور ذهبية (Golden Images) محدثة ومفحوصة، إدارة تحديثات وثغرات (Patch & Vulnerability Management)، وصول إداري بالهوية بلا منافذ مفتوحة، حماية خدمة البيانات الوصفية (Instance Metadata Service) من SSRF بإصدار IMDSv2، واستبدال الخوادم بدل إصلاحها يدويًا (Immutable Infrastructure).",
    summaryEn:
      "Virtual servers in the cloud are your responsibility from the OS upward. This lesson covers compute hardening: updated, scanned golden images; patch and vulnerability management; identity-based administration with no open ports; protecting the instance metadata service from SSRF with IMDSv2; and replacing servers instead of hand-repairing them—immutable infrastructure.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html",
    prerequisitesAr: [
      "وحدة الأساسيات: هوية وشبكة خاصة وبيانات وسجلات؛ هنا نحصّن الخادم نفسه.",
      "Linux وسطر الأوامر مفترضان لإدارة الخوادم وتحديثها.",
    ],
    prerequisitesEn: [
      "Foundations unit: identity, private networking, data, logs; here we harden the server itself.",
      "Linux and CLI assumed for administering and patching servers.",
    ],
    objectivesAr: [
      "بناء صورة ذهبية محدثة ومفحوصة تنطلق منها كل الخوادم.",
      "إدارة تحديثات وثغرات بمهل إصلاح بحسب الخطورة وقياس الامتثال.",
      "إدارة الخوادم بالهوية عبر جلسات مُدارة بلا منافذ إدارة مفتوحة.",
      "حماية خدمة البيانات الوصفية IMDSv2 ومنع سرقة اعتماديات الدور عبر SSRF.",
      "تطبيق بنية غير قابلة للتعديل: استبدال الخادم بدل ترقيعه يدويًا.",
    ],
    objectivesEn: [
      "Build an updated, scanned golden image every server launches from.",
      "Manage patching and vulnerabilities with severity-based repair windows and compliance measurement.",
      "Administer servers by identity via managed sessions with no open management ports.",
      "Protect the metadata service with IMDSv2 and prevent role-credential theft via SSRF.",
      "Apply immutable infrastructure: replace the server instead of hand-patching it.",
    ],
    explanationAr: [
      "الصورة الذهبية (Golden Image) قالب خادم معتمد: نظام محدّث، إعدادات تحصين، وكيل مراقبة وسجلات، وبلا أسرار أو حسابات افتراضية. كل خادم جديد يولد منها في دقائق بحالة معروفة مفحوصة، بدل تثبيت يدوي يتفاوت بمهندس ويوم. فحص الصورة عن ثغرات قبل اعتمادها يمنع ولادة أسطول كامل بثغرة واحدة.",
      "التحديثات سباق ضد استغلال معروف: ثغرات حرجة مكشوفة للإنترنت مهلتها أيام، وعالية أسابيع، بقياس امتثال يظهر من تأخر. إدارة ثغرات (Vulnerability Management) تفحص الأسطول باستمرار وترتب بالإستغلال الفعلي والتعرض لا برقم خطورة مجرد. خادم منسي بلا تحديث منذ سنة في شبكة خاصة أقل خطرًا من محدّث جزئيًا مكشوف للعالم، والترتيب الذكي يعكس ذلك.",
      "خدمة البيانات الوصفية (Instance Metadata Service) تعطي الخادم معلوماته واعتماديات دوره عبر عنوان محلي خاص. إن استطاع تطبيق مخترق بثغرة SSRF طلب هذا العنوان، سرق اعتماديات الدور وصار هوية سحابية كاملة. إصدار IMDSv2 يفرض رمز جلسة بطلب خاص يصعب تزويره عبر SSRF، ومعه تقييد وصول الحاويات والتطبيقات للخدمة وحصر صلاحية الدور أصلًا.",
      "البنية غير القابلة للتعديل (Immutable Infrastructure) تستبدل الخادم المريض أو القديم بجديد من صورة محدثة بدل إصلاحه حيًا يدويًا. لا انحراف إعدادات (Configuration Drift) يتراكم، ولا «خادم ثلج» فريد لا يجرؤ أحد لمسه. التحديث عندها نشر صورة جديدة وتدوير أسطول، قابل للتراجع والقياس والتكرار.",
    ],
    explanationEn: [
      "A golden image is an approved server template: updated OS, hardening settings, monitoring and log agents, no secrets or default accounts. Every new server is born from it in minutes in a known, scanned state, instead of manual installs varying by engineer and day. Scanning the image for vulnerabilities before approval prevents a whole fleet being born with one flaw.",
      "Patching is a race against known exploitation: internet-exposed critical flaws get days, high get weeks, with compliance measurement showing who lags. Vulnerability management scans the fleet continuously and prioritizes by actual exploitation and exposure, not a bare severity number. A year-unpatched forgotten server in a private network is less risky than a partly patched world-exposed one, and smart prioritization reflects that.",
      "The instance metadata service gives a server its info and role credentials via a special local address. If a compromised app with an SSRF flaw can request that address, it steals role credentials and becomes a full cloud identity. IMDSv2 requires a session token via a special request hard to forge through SSRF, alongside restricting container/app access to the service and narrowing the role in the first place.",
      "Immutable infrastructure replaces a sick or old server with a fresh one from an updated image instead of hand-repairing it live. No configuration drift accumulates, no unique 'snowflake server' nobody dares touch. Patching becomes publishing a new image and rolling the fleet—reversible, measurable, repeatable.",
    ],
    sections: [
      {
        title: {
          ar: "الصورة الذهبية: ولادة معروفة مفحوصة",
          en: "Golden image: known, scanned birth",
        },
        paragraphs: {
          ar: [
            "خط بناء صورة: أساس رسمي محدّث، تحصين موثق (إغلاق خدمات زائدة، إعدادات SSH آمنة أو إلغاؤه، جدار محلي)، وكلاء سجل ومراقبة، فحص ثغرات واعتماد بمعايير، ثم نشر بإصدار مرقم. خوادم الإنتاج تنطلق من إصدارات معتمدة فقط بحاجز يرفض صورًا غريبة.",
            "لا أسرار في الصورة أبدًا: صورة تُنسخ وتُشارك وتُحتفظ بإصدارات قديمة. الأسرار تأتي وقت التشغيل من خزنة بهوية الدور، والاعتماديات من خدمة البيانات الوصفية المحمية. صورة نظيفة يمكن مشاركتها للفحص بلا خوف.",
          ],
          en: [
            "Image pipeline: updated official base, documented hardening (disable extra services, secure SSH settings or remove it, local firewall), log and monitoring agents, vulnerability scan and criteria-based approval, then versioned publishing. Production servers launch only from approved versions, with a guardrail refusing foreign images.",
            "No secrets in the image, ever: images get copied, shared, and old versions retained. Secrets arrive at runtime from a vault via role identity; credentials from the protected metadata service. A clean image can be shared for scanning without fear.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# Check YOUR server patch + metadata posture (Linux example)\ncat /etc/os-release | head -2\nsudo apt list --upgradable 2>/dev/null | head -5\n# IMDSv2: token required, plain GET should fail\ncurl -s -m 2 http://169.254.169.254/latest/meta-data/ || echo "IMDSv1 blocked (good)"',
          explanation: {
            ar: "فحص تحديثات وحظر IMDSv1 على خادمك أنت.",
            en: "Checking updates and IMDSv1 blocking on your own server.",
          },
          expectedOutput: "IMDSv1 blocked (good)",
        },
        table: {
          title: {
            ar: "قرار: ترقيع حي أم استبدال بصورة جديدة؟",
            en: "Decision: live patch or replace with a new image?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Situation", "Approach", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحديث أمني صغير عاجل",
                "ترقيع آلي + إعادة تشغيل مجدولة",
                "سرعة بلا إعادة بناء أسطول",
              ],
              cellsEn: [
                "Small urgent security patch",
                "Automated patch + scheduled reboot",
                "Speed without rebuilding the fleet",
              ],
            },
            {
              cellsAr: [
                "ترقية نظام رئيسية",
                "صورة ذهبية جديدة وتدوير أسطول",
                "حالة معروفة قابلة للتراجع",
              ],
              cellsEn: [
                "Major OS upgrade",
                "New golden image, roll the fleet",
                "Known state, reversible",
              ],
            },
            {
              cellsAr: [
                "اشتباه اختراق خادم",
                "عزل واستبدال نظيف وتحقيق",
                "إصلاح حي يترك أبوابًا خلفية",
              ],
              cellsEn: [
                "Suspected server compromise",
                "Isolate, clean replace, investigate",
                "Live repair leaves backdoors",
              ],
            },
            {
              cellsAr: [
                "انحراف إعدادات متراكم",
                "استبدال من صورة معتمدة",
                "إنهاء حالة مجهولة دفعة واحدة",
              ],
              cellsEn: [
                "Accumulated config drift",
                "Replace from approved image",
                "Ends unknown state at once",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صورة قديمة معتمدة ثغرة معتمدة",
            en: "Note: an old approved image is an approved vulnerability",
          },
          body: {
            ar: "أعد بناء الصورة الذهبية دوريًا بالتحديثات وأرشف الإصدارات الضعيفة من الإطلاق.",
            en: "Rebuild the golden image periodically with updates and retire weak versions from launching.",
          },
        },
      },
      {
        title: {
          ar: "تحديثات وثغرات بمهل وقياس",
          en: "Patching and vulnerabilities with windows and measurement",
        },
        paragraphs: {
          ar: [
            "مهل إصلاح مكتوبة: حرج مكشوف 72 ساعة، عالٍ أسبوعان، متوسط شهر، مع استثناءات موثقة منتهية. قياس امتثال أسبوعي بمالك لكل خادم متأخر. مهلة بلا قياس أمنية، وقياس بلا مهلة تقرير تجميلي.",
            "رتّب بالاستغلال والتعرض: ثغرة تُستغل فعليًا على خادم مكشوف تسبق خطورة نظرية أعلى على خادم معزول. وأعد تشغيل ما يحتاج إعادة تشغيل ضمن نوافذ صيانة معلنة؛ تحديث مثبت بلا إعادة تشغيل قد لا يحمي فعليًا.",
          ],
          en: [
            "Written repair windows: exposed critical 72 hours, high two weeks, medium a month, with documented expiring exceptions. Weekly compliance measurement with an owner per late server. A window without measurement is a wish; measurement without a window is a cosmetic report.",
            "Prioritize by exploitation and exposure: an actively exploited flaw on an exposed server outranks a higher theoretical severity on an isolated one. And reboot what needs rebooting in announced maintenance windows; an installed patch without reboot may not actually protect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Patch compliance by severity window\nservers = [\n    ("web-1", "critical", 2), ("web-2", "critical", 9),\n    ("db-1", "high", 10), ("cache-1", "medium", 45),\n]\nwindows = {"critical": 3, "high": 14, "medium": 30}\nfor name, sev, age in servers:\n    status = "OVERDUE" if age > windows[sev] else "within window"\n    print(name, sev, f"{age}d", status)',
          explanation: {
            ar: "مهل بحسب الخطورة تكشف المتأخر بلا جدال.",
            en: "Severity windows expose the late without argument.",
          },
          expectedOutput: "web-2 critical 9d OVERDUE",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أتمت التحديثات الأمنية الصغيرة",
            en: "Tip: automate small security updates",
          },
          body: {
            ar: "تحديثات أمنية تلقائية مع إعادة تشغيل مجدولة أأمن من انتظار نافذة بشرية تنسى.",
            en: "Automatic security updates with scheduled reboots beat waiting for a human window that gets forgotten.",
          },
        },
      },
      {
        title: {
          ar: "إدارة بالهوية واستبدال لا ترقيع يدوي",
          en: "Identity administration and replacement, not hand-patching",
        },
        paragraphs: {
          ar: [
            "وصول إداري عبر جلسات مُدارة بهوية SSO وMFA وسجل جلسة كامل (SSM Session Manager أو Azure Bastion أو IAP) يلغي منافذ 22 و3389 المفتوحة ومفاتيح SSH المتناثرة. من دخل وماذا فعل موثق، وإغلاق وصول موظف مغادر إغلاق هوية مركزية واحدة.",
            "عند تحديث كبير أو اشتباه اختراق: ابنِ خادمًا جديدًا من صورة نظيفة، حوّل الحركة، اعزل القديم للتحقيق أو احذفه. إصلاح خادم مخترق حيًا يترك أبوابًا خلفية محتملة؛ الاستبدال النظيف يحسم الشك. البنية غير القابلة للتعديل تجعل الاستبدال عملية عادية لا مشروعًا مرعبًا.",
          ],
          en: [
            "Administrative access via managed sessions with SSO identity, MFA, and full session logging (SSM Session Manager, Azure Bastion, or IAP) eliminates open 22/3389 ports and scattered SSH keys. Who entered and what they did is documented, and closing a departing employee's access is closing one central identity.",
            "For a major update or suspected compromise: build a fresh server from a clean image, shift traffic, isolate the old for investigation or delete it. Hand-repairing a compromised server leaves possible backdoors; clean replacement settles doubt. Immutable infrastructure makes replacement a routine operation, not a terrifying project.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Identity-based session instead of open SSH (AWS SSM example)\naws ssm start-session --target i-0123456789abcdef0\n# No inbound 22 rule exists; session is logged centrally\naws ec2 describe-security-groups --group-ids sg-app-prod \\\n  --query 'SecurityGroups[].IpPermissions[].FromPort'",
          explanation: {
            ar: "جلسة إدارة بالهوية بلا منفذ وارد مفتوح.",
            en: "Identity-based management session with no open inbound port.",
          },
          expectedOutput: "[443]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خادم ثلج فريد لا يُلمس خطر متراكم",
            en: "Warning: an untouchable snowflake server is accumulating risk",
          },
          body: {
            ar: "خادم أُصلح يدويًا سنوات بلا صورة ولا توثيق سينهار أو يُخترق أولًا؛ وثّقه واستبدله تدريجيًا.",
            en: "A server hand-fixed for years with no image or docs will fail or fall first; document and replace it gradually.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منفذ SSH مفتوح للعالم بمفاتيح متناثرة",
          en: "Mistake: world-open SSH with scattered keys",
        },
        body: {
          ar: "مسح وتخمين بلا توقف ومفاتيح لا تُغلق بمغادرة أصحابها؛ إدارة بالهوية وجلسات مسجلة.",
          en: "Endless scanning and guessing, keys never closed when owners leave; identity administration with logged sessions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: IMDSv1 متاح لتطبيق فيه SSRF",
          en: "Mistake: IMDSv1 reachable by an app with SSRF",
        },
        body: {
          ar: "ثغرة تطبيق تتحول سرقة اعتماديات دور وهوية سحابية كاملة؛ IMDSv2 ودور ضيق يحصرانها.",
          en: "An app flaw becomes role-credential theft and a full cloud identity; IMDSv2 and a narrow role contain it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تحديثات بلا مهل ولا قياس",
          en: "Mistake: patching without windows or measurement",
        },
        body: {
          ar: "المتأخر يختفي في المتوسطات؛ مهل خطورة وتقرير امتثال بمالك لكل متأخر.",
          en: "The late hide in averages; severity windows and a compliance report with an owner per late server.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط صورة ذهبية",
          en: "Exercise: golden image pipeline",
        },
        prompt: {
          ar: "صمّم خط بناء صورة خادم ويب: أساس وتحصين وفحص واعتماد ونشر وتراجع.",
          en: "Design a web server image pipeline: base, hardening, scanning, approval, publishing, rollback.",
        },
        requirements: {
          ar: [
            "معايير اعتماد ترفض ثغرات حرجة.",
            "لا أسرار في الصورة ومصدرها وقت التشغيل.",
          ],
          en: [
            "Approval criteria refusing critical vulnerabilities.",
            "No secrets in the image; their runtime source named.",
          ],
        },
        hint: {
          ar: "الصورة منتج بإصدارات؛ عاملها كإصدار برمجي يُختبر ويُرقّم.",
          en: "The image is a versioned product; treat it like a software release, tested and numbered.",
        },
        solution: {
          language: "bash",
          code: "cat > image-pipeline.txt <<'EOF'\nBase: official minimal OS, auto-updated weekly\nHarden: remove extra services, no SSH port, log agent\nScan: vuln scan; fail build on critical/high exploitable\nApprove: version + changelog; guardrail: approved only\nRuntime secrets: vault via role identity, none in image\nRollback: previous version stays launchable 30d\nEOF\ncat image-pipeline.txt",
          explanation: {
            ar: "خط صورة بمعايير اعتماد وتراجع آمن.",
            en: "An image pipeline with approval criteria and safe rollback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تحديث أسطول متأخر",
          en: "Exercise: patch plan for a late fleet",
        },
        prompt: {
          ar: "أسطول: 3 خوادم مكشوفة بثغرة حرجة مستغلة، 10 داخلية متأخرة شهرًا، خادم ثلج بلا مالك. رتّب خطة أسبوعين.",
          en: "Fleet: 3 exposed servers with an exploited critical flaw, 10 internal a month late, one ownerless snowflake. Order a two-week plan.",
        },
        requirements: {
          ar: [
            "المكشوف المستغل أولًا بمهلة أيام.",
            "مصير خادم الثلج: توثيق واستبدال أو عزل.",
          ],
          en: [
            "Exposed and exploited first, within days.",
            "Snowflake fate: document and replace, or isolate.",
          ],
        },
        hint: {
          ar: "التعرض والاستغلال الفعلي يسبقان رقم الخطورة المجرد.",
          en: "Exposure and actual exploitation outrank bare severity numbers.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    ("days 1-3", "patch/replace 3 exposed critical, verify scan"),\n    ("week 1", "roll internal 10 via new golden image"),\n    ("week 2", "snowflake: isolate, document, replace, delete"),\n    ("ongoing", "weekly compliance report with owners"),\n]\nfor when, what in plan:\n    print(when, "->", what)',
          explanation: {
            ar: "خطة مرتبة بالتعرض والاستغلال مع قياس مستمر.",
            en: "A plan ordered by exposure and exploitation with ongoing measurement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صورة ذهبية مفحوصة محدثة بلا أسرار تلد كل خادم بحالة معروفة.",
      "تحديثات بمهل خطورة وقياس امتثال وترتيب بالاستغلال والتعرض.",
      "إدارة بالهوية وجلسات مسجلة، لا منافذ إدارة مفتوحة للعالم.",
      "IMDSv2 ودور ضيق يمنعان SSRF من سرقة هوية الخادم.",
      "استبدل الخادم المريض أو المنحرف بدل ترقيعه يدويًا للأبد.",
    ],
    takeawaysEn: [
      "A scanned, updated, secret-free golden image births every server in a known state.",
      "Patching with severity windows, compliance measurement, prioritized by exploitation and exposure.",
      "Identity administration with logged sessions, no world-open management ports.",
      "IMDSv2 and a narrow role stop SSRF from stealing the server's identity.",
      "Replace the sick or drifted server instead of hand-patching it forever.",
    ],
    glossary: [
      {
        term: "الصورة الذهبية (Golden Image)",
        definition: {
          ar: "قالب خادم معتمد محدّث ومفحوص تنطلق منه الخوادم.",
          en: "An approved, updated, scanned server template servers launch from.",
        },
      },
      {
        term: "خدمة البيانات الوصفية (IMDS)",
        definition: {
          ar: "خدمة محلية تعطي الخادم معلوماته واعتماديات دوره.",
          en: "A local service giving a server its info and role credentials.",
        },
      },
      {
        term: "البنية غير القابلة للتعديل (Immutable Infrastructure)",
        definition: {
          ar: "استبدال الخوادم بصور جديدة بدل تعديلها حية يدويًا.",
          en: "Replacing servers with new images instead of hand-modifying them live.",
        },
      },
      {
        term: "انحراف الإعدادات (Configuration Drift)",
        definition: {
          ar: "ابتعاد حالة خادم تدريجيًا عن قالبها المعتمد بتعديلات يدوية.",
          en: "A server's state gradually diverging from its approved template via manual changes.",
        },
      },
      {
        term: "إدارة الثغرات (Vulnerability Management)",
        definition: {
          ar: "فحص مستمر وترتيب إصلاح بالاستغلال والتعرض ومهل مقاسة.",
          en: "Continuous scanning and repair prioritized by exploitation and exposure with measured windows.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Patch compliance by severity window\nservers = [\n    ("web-1", "critical", 2), ("web-2", "critical", 9),\n    ("db-1", "high", 10), ("cache-1", "medium", 45),\n]\nwindows = {"critical": 3, "high": 14, "medium": 30}\nfor name, sev, age in servers:\n    status = "OVERDUE" if age > windows[sev] else "within window"\n    print(name, sev, f"{age}d", status)',
    quiz: [
      {
        questionAr:
          "تطبيق فيه SSRF على خادم بدور واسع وIMDSv1 متاح. أخطر نتيجة محتملة؟",
        questionEn:
          "An app with SSRF on a server with a broad role and IMDSv1 reachable. Most dangerous likely outcome?",
        optionsAr: [
          "بطء صفحة واحدة",
          "تغير لون الواجهة",
          "امتلاء سجل التطبيق",
          "سرقة اعتماديات الدور من خدمة البيانات الوصفية وتحوّلها هوية سحابية واسعة",
        ],
        optionsEn: [
          "One slow page",
          "Interface color change",
          "App log filling up",
          "Stealing role credentials from the metadata service, becoming a broad cloud identity",
        ],
        answer: 3,
        explanationAr: "IMDSv2 ودور ضيق يحصران ثغرة التطبيق من ابتلاع الحساب.",
        explanationEn:
          "IMDSv2 and a narrow role stop an app flaw swallowing the account.",
      },
      {
        questionAr:
          "خادمان: مكشوف للإنترنت بثغرة حرجة مستغلة، ومعزول متأخر تحديثات شهرًا. أولوية الإصلاح؟",
        questionEn:
          "Two servers: internet-exposed with an exploited critical flaw, and isolated a month late on patches. Repair priority?",
        optionsAr: [
          "المكشوف المستغل أولًا خلال أيام؛ التعرض والاستغلال يسبقان رقم الخطورة المجرد",
          "المعزول لأنه أقدم",
          "كلاهما بعد شهر",
          "لا إصلاح ما دامت الخدمة تعمل",
        ],
        optionsEn: [
          "The exposed exploited one first within days; exposure and exploitation outrank bare severity",
          "The isolated one because it is older",
          "Both after a month",
          "No repair while service runs",
        ],
        answer: 0,
        explanationAr: "ترتيب ثغرات ذكي يوازن استغلالًا فعليًا وتعرضًا وخطورة.",
        explanationEn:
          "Smart vulnerability ordering balances actual exploitation, exposure, and severity.",
      },
      {
        questionAr:
          "خادم إنتاج أُصلح يدويًا سنوات بلا صورة ولا توثيق ويخاف الفريق لمسه. العلاج البنيوي؟",
        questionEn:
          "A production server hand-fixed for years with no image or docs; the team fears touching it. Structural cure?",
        optionsAr: [
          "تركه للأبد لأنه يعمل",
          "توثيق حالته وبناء صورة ذهبية مكافئة واستبداله تدريجيًا بتراجع آمن",
          "حذفه فورًا بلا بديل",
          "إخفاؤه من الجرد",
        ],
        optionsEn: [
          "Leave it forever because it works",
          "Document its state, build an equivalent golden image, and replace it gradually with safe rollback",
          "Delete it immediately with no replacement",
          "Hide it from inventory",
        ],
        answer: 1,
        explanationAr: "خادم الثلج خطر متراكم؛ الاستبدال الموثق ينهيه.",
        explanationEn:
          "A snowflake server is accumulating risk; documented replacement ends it.",
      },
      {
        questionAr: "لماذا لا توضع أسرار في الصورة الذهبية؟",
        questionEn: "Why are no secrets placed in the golden image?",
        optionsAr: [
          "الصورة صغيرة لا تتسع",
          "الأسرار تبطئ الإقلاع دائمًا",
          "الصورة تُنسخ وتُشارك وتُحتفظ بإصداراتها؛ الأسرار تأتي وقت التشغيل من خزنة بهوية الدور",
          "لا سبب، وضعها مقبول",
        ],
        optionsEn: [
          "The image is too small",
          "Secrets always slow boot",
          "Images get copied, shared, and version-retained; secrets arrive at runtime from a vault via role identity",
          "No reason; placing them is fine",
        ],
        answer: 2,
        explanationAr: "صورة نظيفة قابلة للمشاركة والفحص بلا خوف تسريب.",
        explanationEn:
          "A clean image is shareable and scannable without leak fear.",
      },
    ],
  },
  {
    slug: "cloud-containers-kubernetes-security",
    titleAr:
      "أمن الحاويات وKubernetes (Container & Kubernetes Security): من الصورة حتى وقت التشغيل",
    titleEn: "Container and Kubernetes security: from image to runtime",
    summaryAr:
      "الحاويات تنقل التطبيق ببيئته، وKubernetes يدير أسطولها، وكلاهما سطح هجوم إن أُهمل. درس أمن الحاويات: صور صغيرة مفحوصة وموقعة (Image Signing)، مستخدم غير جذر وملفات قراءة فقط، معايير أمن الحاويات (Pod Security Standards)، سياسات شبكة (Network Policies)، RBAC ضيق، أسرار Kubernetes بحذر، ومراقبة وقت تشغيل (Runtime Security) تكشف سلوكًا شاذًا.",
    summaryEn:
      "Containers move apps with their environment and Kubernetes manages their fleet; both are attack surface if neglected. This lesson covers container security: small scanned signed images, non-root users and read-only filesystems, Pod Security Standards, network policies, narrow RBAC, careful Kubernetes secrets, and runtime security detecting anomalous behavior.",
    duration: "75 دقيقة",
    source: "https://kubernetes.io/docs/concepts/security/",
    prerequisitesAr: [
      "درس الحوسبة: صور ذهبية وتحديثات؛ وهوية وشبكة وسجلات من الوحدة الأولى.",
      "أخلاقية: عناقيدك ومختبرك فقط؛ لا تفحص عناقيد غيرك.",
    ],
    prerequisitesEn: [
      "Compute lesson: golden images and patching; identity, network, and logs from unit one.",
      "Ethics: only your clusters and lab; never probe others' clusters.",
    ],
    objectivesAr: [
      "بناء صور حاويات صغيرة بمستخدم غير جذر وفحص ثغرات وتوقيع موثوق.",
      "تطبيق معايير أمن الحاويات ورفض الحاويات المميزة والخطرة.",
      "عزل الخدمات بسياسات شبكة تسمح بمسارات لازمة فقط.",
      "ضبط RBAC وهوية حسابات خدمة بأقل امتياز لكل عبء عمل.",
      "مراقبة وقت التشغيل وكشف سلوك شاذ كصدفة داخل حاوية إنتاج.",
    ],
    objectivesEn: [
      "Build small container images with non-root user, vulnerability scanning, and trusted signing.",
      "Apply Pod Security Standards and refuse privileged, dangerous pods.",
      "Isolate services with network policies allowing only necessary paths.",
      "Tune RBAC and service-account identity to least privilege per workload.",
      "Monitor runtime and detect anomalies like a shell inside a production container.",
    ],
    explanationAr: [
      "صورة الحاوية سلسلة إمداد مصغرة: صورة أساسية رسمية صغيرة محدثة، طبقات قليلة، مستخدم غير جذر (Non-Root)، وبلا أدوات بناء أو أسرار في الصورة النهائية. فحص ثغرات يرفض صورًا بحرج مستغل، وتوقيع صورة (Image Signing) بسلسلة ثقة مثل Sigstore يثبت مصدرها، وسياسة قبول (Admission Policy) ترفض تشغيل غير الموقعة أو المفحوصة في الإنتاج.",
      "معايير أمن الحاويات (Pod Security Standards) في Kubernetes ترفض تشكيلات خطرة: حاوية مميزة (Privileged) ترى المضيف، شبكة أو مساحات أسماء المضيف، تركيب مسارات نظام حساسة، وصلاحيات نواة واسعة. ملفات جذر للقراءة فقط ومجلدات مؤقتة محددة تجعل كودًا مخترقًا عاجزًا عن تثبيت أدوات أو تعديل نفسه. القاعدة: الحاوية صندوق ضيق لا خادم مصغر بصلاحيات كاملة.",
      "سياسات الشبكة (Network Policies) جدران داخل العنقود: افتراضيًا امنع الكل، ثم اسمح لمسارات مسماة (واجهة إلى API، API إلى قاعدة بيانات على منفذها). بلا سياسات يرى كل عبء عمل كل عبء، فتصبح حركة مهاجم جانبية داخل العنقود مفتوحة. وRBAC ضيق: حساب خدمة (Service Account) لكل عبء بصلاحيات ما يحتاجه فقط، لا مسؤول عنقود يوزع على التطبيقات.",
      "أسرار Kubernetes ليست خزنة بذاتها: قيم مشفرة ترميزيًا في etcd تحتاج تشفير سكون وRBAC ضيقًا، والأفضل مزامنتها من خزنة أسرار خارجية بهوية عبء العمل وتدويرها. ومراقبة وقت تشغيل (Runtime Security) ترصد سلوكًا لا يليق بإنتاج: صدفة تفاعلية، تنزيل أدوات، اتصال خارجي غريب، تعديل ملفات نظام. صورة نظيفة عند النشر لا تضمن سلوكًا نظيفًا بعد شهر.",
    ],
    explanationEn: [
      "A container image is a mini supply chain: a small updated official base image, few layers, a non-root user, and no build tools or secrets in the final image. Vulnerability scanning refuses images with exploitable critical flaws, image signing with a trust chain like Sigstore proves origin, and admission policy refuses running unsigned or unscanned images in production.",
      "Kubernetes Pod Security Standards refuse dangerous configurations: privileged containers seeing the host, host networking or namespaces, mounting sensitive system paths, and broad kernel capabilities. A read-only root filesystem with specific temporary directories leaves compromised code unable to install tools or modify itself. Rule: a container is a narrow box, not a mini server with full rights.",
      "Network policies are firewalls inside the cluster: deny all by default, then allow named paths (frontend to API, API to database on its port). Without policies every workload sees every workload, opening attacker lateral movement inside the cluster. And narrow RBAC: a service account per workload with only needed rights, not cluster-admin handed to applications.",
      "Kubernetes secrets are not a vault by themselves: encoded values in etcd needing encryption at rest and narrow RBAC; better to sync them from an external secret vault via workload identity with rotation. Runtime security watches behavior unfit for production: an interactive shell, tool downloads, strange outbound connections, system-file modification. A clean image at deploy does not guarantee clean behavior a month later.",
    ],
    sections: [
      {
        title: {
          ar: "صورة صغيرة موقعة مفحوصة بلا جذر",
          en: "Small signed scanned image, no root",
        },
        paragraphs: {
          ar: [
            "بناء متعدد المراحل يبقي أدوات البناء خارج الصورة النهائية، وصورة أساسية صغيرة محدثة تقلل سطح الثغرات، ومستخدم غير جذر برقم ثابت، وملفات قراءة فقط وقت التشغيل. كل أداة زائدة في الصورة هدية لمهاجم وصل داخلها.",
            "فحص وتوقيع وقبول ثلاثي: فحص ثغرات يرفض الحرج المستغل، توقيع يثبت المصدر وسلسلة البناء، وسياسة قبول في العنقود ترفض غير الموقع. صورة وصلت الإنتاج بلا مرور الثلاثي باب خلفي مهما كانت نية من دفعها.",
          ],
          en: [
            "Multi-stage builds keep build tools out of the final image, a small updated base reduces vulnerability surface, a fixed non-root user, and read-only filesystem at runtime. Every extra tool in the image is a gift to an attacker who gets inside.",
            "Scan, sign, admit as a trio: vulnerability scanning refuses exploitable critical flaws, signing proves origin and build chain, and cluster admission policy refuses the unsigned. An image reaching production without the trio is a backdoor whatever the pusher's intent.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            '# Multi-stage, small, non-root final image\nFROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nFROM node:22-alpine\nRUN adduser -D -u 10001 appuser\nWORKDIR /app\nCOPY --from=build --chown=appuser /app ./\nUSER 10001\nCMD ["node", "server.js"]',
          explanation: {
            ar: "صورة نهائية صغيرة بمستخدم غير جذر وبلا أدوات بناء.",
            en: "A small final image with non-root user and no build tools.",
          },
          expectedOutput: "Image built: 68MB, user=10001",
        },
        table: {
          title: {
            ar: "قرار: أي ضابط لأي طبقة حاوية؟",
            en: "Decision: which control for which container layer?",
          },
          headers: {
            ar: ["الطبقة", "الضابط", "يمنع"],
            en: ["Layer", "Control", "Prevents"],
          },
          rows: [
            {
              cellsAr: [
                "الصورة",
                "فحص وتوقيع وقبول موقّع فقط",
                "ثغرات معروفة وصور مجهولة المصدر",
              ],
              cellsEn: [
                "Image",
                "Scan, sign, admit signed only",
                "Known flaws and unknown-origin images",
              ],
            },
            {
              cellsAr: [
                "الحاوية",
                "غير جذر، قراءة فقط، معيار مقيد",
                "تصعيد لمضيف وتثبيت أدوات",
              ],
              cellsEn: [
                "Pod",
                "Non-root, read-only, Restricted standard",
                "Host escalation and tool installation",
              ],
            },
            {
              cellsAr: [
                "الشبكة",
                "رفض افتراضي وسماحات مسماة",
                "حركة جانبية بين الخدمات",
              ],
              cellsEn: [
                "Network",
                "Default deny, named allows",
                "Lateral movement between services",
              ],
            },
            {
              cellsAr: [
                "الهوية ووقت التشغيل",
                "RBAC ضيق ومراقبة سلوك",
                "مفتاح عنقود شامل واختراق صامت",
              ],
              cellsEn: [
                "Identity and runtime",
                "Narrow RBAC, behavior monitoring",
                "Universal cluster key and silent compromise",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: latest وسم متحرك لا إصدار موثوق",
            en: "Note: latest is a moving tag, not a trusted version",
          },
          body: {
            ar: "ثبّت إصدارًا وبصمة صورة (Digest) في الإنتاج حتى لا يتغير ما يعمل صامتًا.",
            en: "Pin a version and image digest in production so what runs never changes silently.",
          },
        },
      },
      {
        title: {
          ar: "معايير حاويات وسياسات شبكة وRBAC ضيق",
          en: "Pod standards, network policies, narrow RBAC",
        },
        paragraphs: {
          ar: [
            "فضاء أسماء إنتاج بمعيار مقيد (Restricted) يرفض مميزًا وجذرًا وشبكة مضيف تلقائيًا عند القبول، فلا يعتمد الأمن على مراجعة بشرية لكل نشر. استثناءات لعبء يحتاج صلاحية خاصة توثق وتعزل في فضاء أسماء منفصل بمراقبة أشد.",
            "سياسة شبكة افتراضية رافضة ثم سماحات مسماة، وRBAC لكل حساب خدمة بأفعال وموارد محددة في فضاء أسمائه فقط. اختبر العزل فعليًا: حاوية اختبار تحاول الوصول لقاعدة بيانات لا تخصها يجب أن تفشل وتُسجل.",
          ],
          en: [
            "A production namespace at the Restricted standard refuses privileged, root, and host networking automatically at admission, so security does not depend on human review of every deploy. Exceptions for workloads needing special rights are documented and isolated in a separate namespace with stricter monitoring.",
            "A default-deny network policy then named allows, and RBAC per service account with specific verbs and resources in its namespace only. Test isolation actually: a test pod trying to reach a database not its own must fail and be logged.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# Default-deny network policy for a namespace\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: production\nspec:\n  podSelector: {}\n  policyTypes: [Ingress, Egress]\n# Then add named allows: frontend->api, api->db:5432",
          explanation: {
            ar: "رفض افتراضي ثم سماحات مسماة: عزل داخل العنقود.",
            en: "Default deny then named allows: isolation inside the cluster.",
          },
          expectedOutput: "networkpolicy/default-deny created",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حساب خدمة لكل عبء لا حساب مشترك",
            en: "Tip: a service account per workload, not a shared one",
          },
          body: {
            ar: "حساب مشترك واسع يجعل كل حاوية مخترقة مفتاح عنقود؛ افصل وضيّق.",
            en: "A broad shared account makes every compromised container a cluster key; separate and narrow.",
          },
        },
      },
      {
        title: {
          ar: "أسرار ووقت تشغيل: خزنة خارجية وعيون سلوكية",
          en: "Secrets and runtime: external vault and behavioral eyes",
        },
        paragraphs: {
          ar: [
            "زامن الأسرار من خزنة خارجية بهوية عبء العمل، وشفّر etcd في السكون، وضيّق RBAC قراءة الأسرار لمن يحتاجها فقط. سر يقرأه كل عبء في فضاء الأسماء سر منشور داخليًا ببطء.",
            "مراقبة وقت تشغيل تنبّه عن صدفة في حاوية إنتاج وتنزيل ثنائيات واتصال قيادة غريب وتعديل ملفات نظام. اربط التنبيه بسياق النشر: هل بدأ السلوك مع إصدار جديد أم اختراق؟ سلوك شاذ بلا سياق ضجيج، وبسياق تحقيق فوري.",
          ],
          en: [
            "Sync secrets from an external vault via workload identity, encrypt etcd at rest, and narrow secret-read RBAC to only those needing it. A secret every workload in the namespace can read is a slowly published secret.",
            "Runtime monitoring alerts on a shell in a production container, binary downloads, strange command connections, and system-file modification. Tie alerts to deploy context: did behavior start with a new release or a compromise? Anomaly without context is noise; with context, instant investigation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# Audit YOUR cluster posture (read-only)\nkubectl get pods -A -o json | python3 -c \'\nimport json,sys\nd=json.load(sys.stdin)\npriv=[p["metadata"]["name"] for p in d["items"]\n      for c in p["spec"]["containers"]\n      if c.get("securityContext",{}).get("privileged")]\nprint("privileged pods:", priv or "none")\'\nkubectl get networkpolicies -A',
          explanation: {
            ar: "فحص حاويات مميزة وسياسات شبكة في عنقودك أنت.",
            en: "Checking privileged pods and network policies in your own cluster.",
          },
          expectedOutput: "privileged pods: none",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لوحة تحكم Kubernetes مكشوفة كارثة",
            en: "Warning: an exposed Kubernetes dashboard is a disaster",
          },
          body: {
            ar: "واجهات إدارة العنقود خاصة بالهوية والشبكة فقط؛ مكشوفة للإنترنت تعني عنقودًا للمسح الآلي.",
            en: "Cluster management interfaces are identity- and network-private only; internet-exposed means a cluster for automated scanning.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية جذر مميزة «لأنها تعمل هكذا»",
          en: "Mistake: privileged root container 'because it works that way'",
        },
        body: {
          ar: "مميز وجذر يعنيان هروبًا للمضيف بثغرة واحدة؛ أصلح الصورة لتعمل ضيقة.",
          en: "Privileged plus root means host escape via one flaw; fix the image to run narrow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا سياسات شبكة داخل العنقود",
          en: "Mistake: no network policies inside the cluster",
        },
        body: {
          ar: "كل عبء يرى كل عبء فالحركة الجانبية مفتوحة؛ رفض افتراضي وسماحات مسماة.",
          en: "Every workload sees every workload so lateral movement is open; default deny with named allows.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار Kubernetes مكشوفة RBAC واسع",
          en: "Mistake: Kubernetes secrets exposed by broad RBAC",
        },
        body: {
          ar: "من يقرأ الأسرار يملك الخدمات؛ خزنة خارجية وتشفير etcd وRBAC ضيق.",
          en: "Who reads secrets owns services; external vault, etcd encryption, narrow RBAC.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحصين نشر تطبيق",
          en: "Exercise: harden an app deployment",
        },
        prompt: {
          ar: "نشر يعمل جذرًا مميزًا بصورة latest وبلا سياسة شبكة وحساب خدمة مسؤول. أعد تصميمه آمنًا بندًا بندًا.",
          en: "A deployment runs privileged root with a latest image, no network policy, and an admin service account. Redesign it securely item by item.",
        },
        requirements: {
          ar: [
            "صورة مثبتة موقعة غير جذر قراءة فقط.",
            "سياسة شبكة وRBAC ضيقان مسميان.",
          ],
          en: [
            "Pinned signed non-root read-only image.",
            "Named narrow network policy and RBAC.",
          ],
        },
        hint: {
          ar: "كل بند خطر يقابله ضابط طبقة من جدول الدرس.",
          en: "Each danger item maps to a layer control from the lesson table.",
        },
        solution: {
          language: "yaml",
          code: "# Hardened deployment sketch\nspec:\n  template:\n    spec:\n      serviceAccountName: app-api  # narrow RBAC, own namespace\n      containers:\n        - name: api\n          image: registry.example/app@sha256:abc123  # pinned+signed\n          securityContext:\n            runAsUser: 10001\n            readOnlyRootFilesystem: true\n            allowPrivilegeEscalation: false\n            capabilities: {drop: [ALL]}\n# + default-deny NetworkPolicy, allow api->db:5432 only",
          explanation: {
            ar: "نشر ضيق الطبقات: صورة وحاوية وشبكة وهوية.",
            en: "A narrow-layered deployment: image, pod, network, identity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبيه وقت تشغيل مشبوه",
          en: "Exercise: suspicious runtime alert",
        },
        prompt: {
          ar: "مراقبة رصدت صدفة وتنزيل ثنائي واتصالًا خارجيًا غريبًا من حاوية إنتاج بعد نشر بساعة. رتّب التحقيق والاحتواء.",
          en: "Monitoring spotted a shell, binary download, and strange outbound connection from a production container an hour after deploy. Order investigation and containment.",
        },
        requirements: {
          ar: [
            "عزل الحاوية شبكيًا وحفظ أدلة قبل حذفها.",
            "فحص الصورة المنشورة وسلسلة بنائها.",
          ],
          en: [
            "Network-isolate the pod and preserve evidence before deleting.",
            "Inspect the deployed image and its build chain.",
          ],
        },
        hint: {
          ar: "لا تحذف الحاوية فورًا فتمحو الدليل؛ اعزل ووثّق ثم استبدل.",
          en: "Do not delete the pod instantly erasing evidence; isolate, document, then replace.",
        },
        solution: {
          language: "bash",
          code: "cat > runtime-response.txt <<'EOF'\n1. Network-isolate pod (policy), snapshot logs/processes\n2. Identify image digest + deploy commit + signer\n3. Check secrets the pod could read -> rotate if exposed\n4. Replace with known-good signed image\n5. Hunt same behavior across cluster + egress logs\nEOF\ncat runtime-response.txt",
          explanation: {
            ar: "احتواء بأدلة محفوظة وفحص سلسلة إمداد كاملة.",
            en: "Containment with preserved evidence and full supply-chain inspection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صورة صغيرة مفحوصة موقعة غير جذر، وقبول يرفض غير الموقع.",
      "معيار حاويات مقيد يرفض مميزًا وجذرًا وشبكة مضيف تلقائيًا.",
      "سياسات شبكة رفض افتراضي وسماحات مسماة تعزل الخدمات.",
      "RBAC وحساب خدمة ضيقان لكل عبء، لا مسؤول عنقود للتطبيقات.",
      "أسرار من خزنة خارجية ومراقبة وقت تشغيل تكشف سلوكًا شاذًا.",
    ],
    takeawaysEn: [
      "Small scanned signed non-root image; admission refuses the unsigned.",
      "Restricted pod standard refuses privileged, root, and host networking automatically.",
      "Default-deny network policies with named allows isolate services.",
      "Narrow RBAC and service account per workload, no cluster-admin for apps.",
      "Secrets from an external vault and runtime monitoring exposing anomalous behavior.",
    ],
    glossary: [
      {
        term: "توقيع الصورة (Image Signing)",
        definition: {
          ar: "إثبات مصدر صورة الحاوية وسلسلة بنائها بتوقيع موثوق.",
          en: "Proving a container image's origin and build chain with a trusted signature.",
        },
      },
      {
        term: "معايير أمن الحاويات (Pod Security Standards)",
        definition: {
          ar: "مستويات Kubernetes ترفض تشكيلات حاويات خطرة عند القبول.",
          en: "Kubernetes levels refusing dangerous pod configurations at admission.",
        },
      },
      {
        term: "سياسة الشبكة (Network Policy)",
        definition: {
          ar: "قواعد جدار داخل العنقود بسماحات مسماة بين الخدمات.",
          en: "In-cluster firewall rules with named allows between services.",
        },
      },
      {
        term: "التحكم بالوصول بالدور (RBAC)",
        definition: {
          ar: "صلاحيات Kubernetes بأفعال وموارد وفضاءات أسماء محددة.",
          en: "Kubernetes permissions by specific verbs, resources, and namespaces.",
        },
      },
      {
        term: "أمن وقت التشغيل (Runtime Security)",
        definition: {
          ar: "مراقبة سلوك الحاويات الحية وكشف الشاذ عن طبيعة الإنتاج.",
          en: "Monitoring live container behavior and detecting production anomalies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Default-deny network policy for a namespace\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: production\nspec:\n  podSelector: {}\n  policyTypes: [Ingress, Egress]\n# Then add named allows: frontend->api, api->db:5432",
    quiz: [
      {
        questionAr:
          "حاوية إنتاج تعمل جذرًا مميزًا وتحتاج «صلاحيات كاملة لتعمل». الحكم؟",
        questionEn:
          "A production container runs privileged root needing 'full rights to work'. Verdict?",
        optionsAr: [
          "مرفوض: مميز وجذر يعنيان هروبًا للمضيف بثغرة؛ أصلح الصورة لتعمل غير جذر بصلاحيات محددة",
          "مقبول إن كانت الصورة صغيرة",
          "مقبول في فضاء أسماء إنتاج فقط",
          "مقبول إن أخفي اسم الحاوية",
        ],
        optionsEn: [
          "Rejected: privileged plus root means host escape via one flaw; fix the image to run non-root with specific capabilities",
          "Acceptable if the image is small",
          "Acceptable only in the production namespace",
          "Acceptable if the container name is hidden",
        ],
        answer: 0,
        explanationAr: "الحاوية صندوق ضيق لا خادم مصغر بصلاحيات كاملة.",
        explanationEn:
          "A container is a narrow box, not a mini server with full rights.",
      },
      {
        questionAr: "عنقود بلا سياسات شبكة وكل عبء يصل كل عبء. الخطر البنيوي؟",
        questionEn:
          "A cluster with no network policies where every workload reaches every workload. Structural risk?",
        optionsAr: [
          "بطء DNS فقط",
          "حركة جانبية مفتوحة: اختراق عبء صغير يصل قواعد وخدمات لا تخصه",
          "كلفة شبكة أعلى حتمًا",
          "لا خطر داخل العنقود",
        ],
        optionsEn: [
          "Slow DNS only",
          "Open lateral movement: compromising a small workload reaches databases and services not its own",
          "Necessarily higher network cost",
          "No risk inside the cluster",
        ],
        answer: 1,
        explanationAr: "رفض افتراضي وسماحات مسماة يعزلان الخدمات داخل العنقود.",
        explanationEn:
          "Default deny with named allows isolates services inside the cluster.",
      },
      {
        questionAr:
          "صورة حاوية بلا توقيع ولا فحص وصلت إنتاجًا من مستودع مجهول. أي بوابة غابت؟",
        questionEn:
          "An unsigned unscanned container image reached production from an unknown registry. Which gate was missing?",
        optionsAr: [
          "بوابة دفع",
          "موازن حمل",
          "قبول يتحقق من توقيع وفحص قبل التشغيل ويرفض غير الموثوق",
          "شهادة TLS للموقع",
        ],
        optionsEn: [
          "A payment gateway",
          "A load balancer",
          "Admission verifying signature and scanning before running, refusing the untrusted",
          "The site TLS certificate",
        ],
        answer: 2,
        explanationAr: "فحص وتوقيع وقبول ثلاثي سلسلة إمداد الحاويات.",
        explanationEn:
          "Scan, sign, and admission are the container supply-chain trio.",
      },
      {
        questionAr:
          "مراقبة وقت تشغيل رصدت صدفة وتنزيل ثنائي في حاوية إنتاج. أول إجراء؟",
        questionEn:
          "Runtime monitoring spotted a shell and binary download in a production container. First action?",
        optionsAr: [
          "حذف الحاوية فورًا بلا توثيق",
          "تجاهلها لأن الخدمة تعمل",
          "منحها صلاحيات أوسع لتنهي عملها",
          "عزل الحاوية شبكيًا وحفظ أدلة وسجلات ثم استبدالها بصورة موثوقة وتحقيق مصدرها",
        ],
        optionsEn: [
          "Delete the pod immediately undocumented",
          "Ignore it because service runs",
          "Grant broader rights to finish its work",
          "Network-isolate the pod, preserve evidence and logs, then replace with a trusted image and investigate origin",
        ],
        answer: 3,
        explanationAr: "احتواء بأدلة محفوظة قبل الاستبدال يحفظ التحقيق.",
        explanationEn:
          "Containment with preserved evidence before replacement preserves investigation.",
      },
    ],
  },
  {
    slug: "cloud-serverless-managed-security",
    titleAr:
      "أمن الخادميات والخدمات المُدارة (Serverless & Managed Services): صلاحيات ضيقة وأحداث موثوقة",
    titleEn:
      "Serverless and managed services security: narrow permissions and trusted events",
    summaryAr:
      "الخادميات (Serverless) والخدمات المُدارة تنقل مسؤولية الخوادم للمزوّد وتترك لك الهوية والأحداث والبيانات. درس أمن الدوال وبوابات API والطوابير: دور ضيق لكل دالة، تحقق من مدخلات الأحداث (Event Injection)، حدود تنفيذ وكلفة ضد الإساءة، أسرار من خزنة، وسجلات تتبع عبر خدمات متسلسلة لا تضيع فيها المسؤولية.",
    summaryEn:
      "Serverless and managed services move server responsibility to the provider and leave you identity, events, and data. This lesson covers functions, API gateways, and queues security: a narrow role per function, event-input validation against event injection, execution and cost limits against abuse, vault secrets, and tracing across chained services where accountability must not vanish.",
    duration: "65 دقيقة",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html",
    prerequisitesAr: [
      "هوية بأدوار ضيقة وأسرار خزنة وسجلات مركزية من الدروس السابقة.",
      "أمن تطبيقات الويب: تحقق مدخلات وتفويض لكل كائن ينتقل هنا للأحداث.",
    ],
    prerequisitesEn: [
      "Narrow role identity, vault secrets, and central logs from previous lessons.",
      "Web security: input validation and per-object authorization transfer here to events.",
    ],
    objectivesAr: [
      "منح كل دالة دورًا ضيقًا بمواردها فقط لا دورًا مشتركًا واسعًا.",
      "التحقق من أحداث ومدخلات الدوال ضد حقن الأحداث وبيانات غير موثوقة.",
      "حماية بوابة API بمصادقة وتفويض وحدود معدل وتحقق مخطط.",
      "ضبط حدود تنفيذ وتزامن وكلفة تمنع إساءة وإغراقًا ماليًا.",
      "تتبع طلب عبر دوال وطوابير بسجلات مترابطة وهوية منشأ واضحة.",
    ],
    objectivesEn: [
      "Give each function a narrow role with only its resources, not a broad shared role.",
      "Validate function events and inputs against event injection and untrusted data.",
      "Protect API gateways with authentication, authorization, rate limits, and schema validation.",
      "Set execution, concurrency, and cost limits preventing abuse and financial flooding.",
      "Trace a request across functions and queues with correlated logs and clear origin identity.",
    ],
    explanationAr: [
      "الدالة الخادمية كود بلا خادم تديره، لكن بهوية دور تمنحها صلاحيات سحابية حقيقية. دور مشترك واسع لكل الدوال يجعل ثغرة دالة صغيرة مفتاح حساب كامل. القاعدة: دور لكل دالة بمواردها المسماة فقط — تقرأ طابورها، تكتب جدولها، لا شيء آخر — ومراجعة صلاحيات غير مستخدمة دوريًا كما في أي هوية.",
      "الأحداث مدخلات غير موثوقة: رسالة طابور أو حدث تخزين أو طلب API قد يصممها مهاجم. حقن الأحداث (Event Injection) يستغل دالة تثق بحقول الحدث فتنفذ أوامر أو تصل بيانات غيرها. تحقق من مخطط الحدث ومصدره، وامنح تفويضًا لكل كائن داخل الدالة لا اعتمادًا على أن «الحدث داخلي»، فالداخلي قد يزيفه من وصل لطابور واحد.",
      "بوابة API (API Gateway) حافة خدماتك الخادمية: مصادقة وتفويض عند البوابة وداخل الدالة معًا، تحقق مخطط طلب يرفض المشوه قبل التنفيذ، حدود معدل وحصص لكل عميل تخنق الإغراق والتخمين، وWAF أمامها. بوابة بلا حدود معدل على دالة مكلفة دعوة إغراق مالي (Denial of Wallet) يدفع فاتورته صاحب الحساب.",
      "حدود تنفيذ وتزامن ومهلة لكل دالة تحصر الضرر والكلفة: دالة عالقة بحلقة أو مستدعاة بإغراق تتوقف عند حدها لا تستنزف الحساب. وسجلات وتتبع (Tracing) بمعرف طلب واحد عبر دوال وطوابير وخدمات مُدارة يجعل تحقيق حادث متسلسل ممكنًا؛ بلا تتبع تضيع المسؤولية بين خدمات كل منها يبدو بريئًا وحده.",
    ],
    explanationEn: [
      "A serverless function is code without a server you manage, but with a role identity granting real cloud permissions. A broad shared role for all functions makes one small function's flaw a whole-account key. Rule: a role per function with only its named resources—reads its queue, writes its table, nothing else—and periodic unused-permission review like any identity.",
      "Events are untrusted input: a queue message, storage event, or API request may be attacker-designed. Event injection exploits a function trusting event fields to execute commands or reach others' data. Validate event schema and source, and authorize per object inside the function rather than trusting that 'the event is internal'—internal can be forged by whoever reached one queue.",
      "The API gateway is your serverless edge: authentication and authorization at the gateway and inside the function together, request-schema validation refusing malformed input before execution, per-client rate limits and quotas throttling flooding and guessing, and a WAF before it. A gateway without rate limits on an expensive function invites denial of wallet, whose bill the account owner pays.",
      "Execution, concurrency, and timeout limits per function contain damage and cost: a function stuck in a loop or flood-invoked stops at its limit instead of draining the account. Logs and tracing with one request ID across functions, queues, and managed services make chained-incident investigation possible; without tracing, accountability vanishes between services each looking innocent alone.",
    ],
    sections: [
      {
        title: {
          ar: "دور لكل دالة: أضيق هوية ممكنة",
          en: "A role per function: the narrowest possible identity",
        },
        paragraphs: {
          ar: [
            "رسم صلاحيات دالة من عملها الفعلي: مصدر حدث واحد، وجهة كتابة واحدة، سر واحد من خزنة. أي صلاحية إضافية «احتياطًا» توسع ضرر ثغرة حقن أو مكتبة مخترقة. أدوات تحليل استخدام تكشف ما لم تلمسه الدالة منذ نشرها فتحذفه.",
            "شبكة الدالة خاصة عند الحاجة لموارد داخلية، وخروجها مضبوط بقائمة سماح، وأسرارها من خزنة بهوية دورها لا متغيرات بيئة مكشوفة في إعدادات يقرأها كثيرون. متغير بيئة بسر في وحدة تحكم يراه كل من يملك صلاحية وصف الدالة.",
          ],
          en: [
            "Draw a function's permissions from its actual work: one event source, one write destination, one vault secret. Any extra 'just in case' permission widens damage from an injection flaw or compromised library. Usage-analysis tools reveal what the function never touched since deploy, so you delete it.",
            "The function's network is private when it needs internal resources, its egress allowlisted, and its secrets from a vault via role identity—not environment variables exposed in settings many can read. An env-var secret in the console is visible to everyone with describe-function rights.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["sqs:ReceiveMessage", "sqs:DeleteMessage"],\n    "Resource": "arn:aws:sqs:eu-west-1:123456789012:orders-in"\n  }, {\n    "Effect": "Allow",\n    "Action": ["dynamodb:PutItem"],\n    "Resource": "arn:aws:dynamodb:eu-west-1:123456789012:table/orders"\n  }]\n}',
          explanation: {
            ar: "دور دالة بموارد مسماة فقط: طابورها وجدولها.",
            en: "A function role with named resources only: its queue and table.",
          },
          expectedOutput: "Policy valid: 3 actions, 2 resources",
        },
        table: {
          title: {
            ar: "قرار: أي ضابط لأي مكوّن خادمي؟",
            en: "Decision: which control for which serverless component?",
          },
          headers: {
            ar: ["المكوّن", "الضابط الأول", "الخطر المحصور"],
            en: ["Component", "First control", "Contained risk"],
          },
          rows: [
            {
              cellsAr: [
                "دالة",
                "دور ضيق بموارد مسماة",
                "ثغرة دالة تصبح مفتاح حساب",
              ],
              cellsEn: [
                "Function",
                "Narrow role, named resources",
                "One function flaw becoming an account key",
              ],
            },
            {
              cellsAr: [
                "حدث طابور/تخزين",
                "تحقق مخطط وتفويض كائن",
                "حقن أحداث وبيانات غير مالكها",
              ],
              cellsEn: [
                "Queue/storage event",
                "Schema validation, object authorization",
                "Event injection and others' data",
              ],
            },
            {
              cellsAr: [
                "بوابة API",
                "مصادقة وحدود معدل وWAF",
                "إغراق وتخمين وإساءة مالية",
              ],
              cellsEn: [
                "API gateway",
                "Auth, rate limits, WAF",
                "Flooding, guessing, financial abuse",
              ],
            },
            {
              cellsAr: [
                "سلسلة خدمات",
                "تتبع بمعرف واحد وسجلات منظمة",
                "ضياع مسؤولية عند حادث متسلسل",
              ],
              cellsEn: [
                "Service chain",
                "Single-ID tracing, structured logs",
                "Lost accountability in chained incidents",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دالة بلا خادم ليست بلا سطح هجوم",
            en: "Note: serverless is not attack-surface-less",
          },
          body: {
            ar: "الهوية والأحداث والتبعيات والبوابة سطح كامل يحتاج ضوابط كأي خدمة.",
            en: "Identity, events, dependencies, and gateway are a full surface needing controls like any service.",
          },
        },
      },
      {
        title: {
          ar: "أحداث غير موثوقة وبوابة محروسة",
          en: "Untrusted events and a guarded gateway",
        },
        paragraphs: {
          ar: [
            "تحقق مخطط صارم لحدث الدالة: حقول متوقعة وأنواع وحدود حجم، ورفض زائد أو مشوه مع تسجيل. وتفويض لكل كائن: حدث يطلب معالجة ملف عميل يتحقق أن منشأه يملك الملف، لا يكتفي بأن الحدث وصل من طابور داخلي.",
            "بوابة API بمصادقة قوية وتحقق مخطط وحدود معدل وحصص وWAF، ورسائل خطأ لا تكشف بنية داخلية. مسارات إدارية منفصلة بهوية أشد وشبكة خاصة إن أمكن، لا مسار خفي في بوابة عامة يعتمد على الغموض.",
          ],
          en: [
            "Strict schema validation for function events: expected fields, types, and size limits, refusing extra or malformed with logging. And per-object authorization: an event requesting a customer's file processing verifies its origin owns the file, not merely that the event arrived from an internal queue.",
            "API gateway with strong authentication, schema validation, rate limits, quotas, and WAF, plus error messages revealing no internal structure. Administrative routes separated with stricter identity and private networking where possible, not a hidden path in a public gateway relying on obscurity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Validate an untrusted queue event before acting\ndef handle(event):\n    order_id = event.get("order_id")\n    customer = event.get("customer_id")\n    if not isinstance(order_id, str) or not order_id.isalnum():\n        raise ValueError("malformed event rejected")\n    # Per-object authorization: origin must own the order\n    print(f"processing {order_id} for verified {customer}")\n\nhandle({"order_id": "A123", "customer_id": "c-9"})',
          explanation: {
            ar: "تحقق مخطط وتفويض كائن قبل تنفيذ حدث غير موثوق.",
            en: "Schema validation and object authorization before executing an untrusted event.",
          },
          expectedOutput: "processing A123 for verified c-9",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدود حجم حدث تمنع إغراق ذاكرة",
            en: "Tip: event size limits prevent memory flooding",
          },
          body: {
            ar: "حدث ضخم مصمم قد يستنزف ذاكرة دالة ومهلتها؛ ارفض فوق حد عملك الحقيقي.",
            en: "A crafted huge event can drain function memory and timeout; refuse above your real workload limit.",
          },
        },
      },
      {
        title: {
          ar: "حدود كلفة وتتبع عبر سلسلة خدمات",
          en: "Cost limits and tracing across a service chain",
        },
        paragraphs: {
          ar: [
            "تزامن محجوز ومهلة تنفيذ وحدود استدعاء لكل دالة، وتنبيهات كلفة وشذوذ استدعاء على مستوى الحساب والخدمة. إغراق مالي يكتشف بدقائق بحدود وتنبيه لا بفاتورة شهرية صادمة.",
            "معرف تتبع واحد يرافق الطلب عبر بوابة ودوال وطوابير وقواعد، وسجلات منظمة بهوية منشأ ونتائج. عند حادث تعيد بناء السلسلة كاملة: أين دخل الطلب المسموم وأي خدمة وثقت به ولماذا.",
          ],
          en: [
            "Reserved concurrency, execution timeout, and invocation limits per function, plus cost and invocation-anomaly alerts at account and service level. Financial flooding is detected in minutes by limits and alerts, not by a shocking monthly bill.",
            "One trace ID accompanies the request across gateway, functions, queues, and databases, with structured logs carrying origin identity and outcomes. During an incident you rebuild the whole chain: where the poisoned request entered, which service trusted it, and why.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Check YOUR function limits (AWS Lambda example)\naws lambda get-function-configuration --function-name orders-api \\\n  --query '{Timeout:Timeout,Memory:MemorySize,Concurrency:ReservedConcurrentExecutions}'\n# Expect: bounded timeout + reserved concurrency set",
          explanation: {
            ar: "مهلة وتزامن محصوران يحصران ضرر إغراق وكلفة.",
            en: "Bounded timeout and concurrency contain flooding damage and cost.",
          },
          expectedOutput: '{"Timeout": 30, "Memory": 512, "Concurrency": 50}',
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دالة تستدعي نفسها بلا حد فاتورة مفتوحة",
            en: "Warning: a self-invoking function without limits is an open bill",
          },
          body: {
            ar: "حلقة أحداث متبادلة بين خدمتين قد تولد ملايين الاستدعاءات؛ حدود وتتبع وتنبيه شذوذ تكسر الحلقة مبكرًا.",
            en: "A mutual event loop between two services can generate millions of invocations; limits, tracing, and anomaly alerts break the loop early.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دور مشترك واسع لكل الدوال",
          en: "Mistake: one broad shared role for all functions",
        },
        body: {
          ar: "أصغر دالة مخترقة ترث صلاحيات أكبرها؛ دور لكل دالة بمواردها فقط.",
          en: "The smallest compromised function inherits the largest's rights; a role per function with only its resources.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة بحقول حدث «داخلي»",
          en: "Mistake: trusting 'internal' event fields",
        },
        body: {
          ar: "من وصل طابورًا واحدًا يزيف أحداثًا لكل مستهلكيه؛ تحقق مخطط وتفويض كائن دائمًا.",
          en: "Whoever reaches one queue forges events for all its consumers; schema validation and object authorization always.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بوابة عامة بلا حدود معدل",
          en: "Mistake: public gateway without rate limits",
        },
        body: {
          ar: "إغراق رخيص على دالة مكلفة فاتورة صاحب الحساب؛ حدود وحصص وتنبيه كلفة.",
          en: "Cheap flooding of an expensive function bills the account owner; limits, quotas, cost alerts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تضييق دور دالة معالجة طلبات",
          en: "Exercise: narrow an order-processing function role",
        },
        prompt: {
          ar: "دالة تقرأ طابور طلبات وتكتب جدول طلبات وترسل بريد تأكيد، ودورها الحالي مسؤول كامل. اكتب صلاحياتها الدنيا.",
          en: "A function reads an orders queue, writes an orders table, and sends confirmation mail; its current role is full admin. Write its minimum permissions.",
        },
        requirements: {
          ar: ["موارد مسماة لكل فعل.", "سر بريد من خزنة لا متغير بيئة مكشوف."],
          en: [
            "Named resources per action.",
            "Mail secret from a vault, not an exposed env var.",
          ],
        },
        hint: {
          ar: "اسأل ماذا تفعل الدالة في أسوأ يوم مشروع، لا ماذا قد تفعل نظريًا.",
          en: "Ask what the function does on its busiest legitimate day, not what it might theoretically do.",
        },
        solution: {
          language: "json",
          code: '{\n  "Statement": [\n    {"Effect": "Allow",\n     "Action": ["sqs:ReceiveMessage", "sqs:DeleteMessage"],\n     "Resource": "arn:aws:sqs:...:orders-in"},\n    {"Effect": "Allow", "Action": ["dynamodb:PutItem"],\n     "Resource": "arn:aws:dynamodb:...:table/orders"},\n    {"Effect": "Allow", "Action": ["ses:SendEmail"],\n     "Resource": "arn:aws:ses:...:identity/example.com"}\n  ]\n}',
          explanation: {
            ar: "ثلاثة أفعال على ثلاثة موارد مسماة بدل مسؤول كامل.",
            en: "Three actions on three named resources instead of full admin.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حماية بوابة API عامة",
          en: "Exercise: protect a public API gateway",
        },
        prompt: {
          ar: "بوابة عامة لدالة تقارير مكلفة بلا مصادقة ولا حدود. صمّم طبقات حمايتها وكلفة إساءتها المحصورة.",
          en: "A public gateway to an expensive reports function with no auth or limits. Design its protection layers and contained abuse cost.",
        },
        requirements: {
          ar: ["مصادقة وتفويض وحدود معدل وحصص.", "تنبيه كلفة وشذوذ استدعاء."],
          en: [
            "Authentication, authorization, rate limits, quotas.",
            "Cost and invocation-anomaly alerting.",
          ],
        },
        hint: {
          ar: "احسب كلفة ألف طلب إساءة قبل الحماية وبعدها.",
          en: "Calculate the cost of a thousand abuse requests before and after protection.",
        },
        solution: {
          language: "bash",
          code: "cat > gateway.txt <<'EOF'\nAuth: API keys per client + OAuth for users\nSchema validation rejects malformed before function\nRate limit: 100 req/min/client, quota 10k/day\nWAF: bot + injection rules, geo as needed\nFunction: reserved concurrency 20, timeout 30s\nAlerts: invocation anomaly + daily cost threshold\nEOF\ncat gateway.txt",
          explanation: {
            ar: "طبقات بوابة ودالة تحصر الإساءة تقنيًا وماليًا.",
            en: "Gateway and function layers containing abuse technically and financially.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دور ضيق لكل دالة بموارد مسماة، لا دور مشترك واسع.",
      "الأحداث مدخلات غير موثوقة: مخطط وتفويض كائن قبل التنفيذ.",
      "بوابة API بمصادقة وحدود معدل وحصص وWAF ضد إغراق مالي.",
      "حدود تنفيذ وتزامن وكلفة تحصر حلقات وإساءة.",
      "تتبع بمعرف واحد عبر السلسلة يحفظ المسؤولية عند الحادث.",
    ],
    takeawaysEn: [
      "A narrow role per function with named resources, no broad shared role.",
      "Events are untrusted input: schema and object authorization before execution.",
      "API gateway with auth, rate limits, quotas, and WAF against financial flooding.",
      "Execution, concurrency, and cost limits contain loops and abuse.",
      "Single-ID tracing across the chain preserves accountability during incidents.",
    ],
    glossary: [
      {
        term: "الخادميات (Serverless)",
        definition: {
          ar: "تشغيل كود وخدمات مُدارة بلا خوادم تديرها بنفسك.",
          en: "Running code and managed services without servers you manage yourself.",
        },
      },
      {
        term: "حقن الأحداث (Event Injection)",
        definition: {
          ar: "استغلال دالة تثق بحقول حدث مصمم من مهاجم.",
          en: "Exploiting a function trusting attacker-designed event fields.",
        },
      },
      {
        term: "بوابة API (API Gateway)",
        definition: {
          ar: "حافة مُدارة لمصادقة وحدود وتوجيه طلبات الخدمات.",
          en: "A managed edge for service request auth, limits, and routing.",
        },
      },
      {
        term: "إغراق المحفظة (Denial of Wallet)",
        definition: {
          ar: "إساءة تولّد كلفة سحابية على صاحب الحساب بدل إيقاف خدمة.",
          en: "Abuse generating cloud cost for the account owner instead of stopping a service.",
        },
      },
      {
        term: "التتبع الموزع (Distributed Tracing)",
        definition: {
          ar: "معرف واحد يرافق طلبًا عبر خدمات متسلسلة لسجل مترابط.",
          en: "One ID accompanying a request across chained services for correlated logs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Validate an untrusted queue event before acting\ndef handle(event):\n    order_id = event.get("order_id")\n    customer = event.get("customer_id")\n    if not isinstance(order_id, str) or not order_id.isalnum():\n        raise ValueError("malformed event rejected")\n    # Per-object authorization: origin must own the order\n    print(f"processing {order_id} for verified {customer}")\n\nhandle({"order_id": "A123", "customer_id": "c-9"})',
    quiz: [
      {
        questionAr:
          "عشر دوال تتشارك دورًا واسعًا واحدًا. ثغرة حقن في أصغرها. الضرر المحتمل؟",
        questionEn:
          "Ten functions share one broad role. An injection flaw in the smallest. Potential damage?",
        optionsAr: [
          "دالة واحدة فقط حتمًا",
          "صلاحيات الدور كاملة لكل الدوال: بيانات وموارد لا تخص الدالة المخترقة",
          "لا ضرر بلا خادم",
          "بطء استدعاء واحد",
        ],
        optionsEn: [
          "Necessarily one function only",
          "The role's full permissions across all functions: data and resources not belonging to the compromised function",
          "No damage without a server",
          "One slow invocation",
        ],
        answer: 1,
        explanationAr: "دور لكل دالة بموارد مسماة يحصر ضرر أي ثغرة.",
        explanationEn:
          "A role per function with named resources contains any flaw's damage.",
      },
      {
        questionAr:
          "حدث طابور يطلب معالجة ملف عميل آخر والدالة تنفذ لأن «الحدث داخلي». الخلل؟",
        questionEn:
          "A queue event requests processing another customer's file and the function executes because 'the event is internal'. The flaw?",
        optionsAr: [
          "الطابور بطيء",
          "اسم الدالة طويل",
          "ثقة بحقول حدث غير موثوق وغياب تفويض لكل كائن يتحقق من ملكية المنشأ",
          "لا خلل ما دام داخليًا",
        ],
        optionsEn: [
          "The queue is slow",
          "The function name is long",
          "Trusting untrusted event fields with no per-object authorization verifying origin ownership",
          "No flaw while internal",
        ],
        answer: 2,
        explanationAr: "الأحداث مدخلات غير موثوقة مهما كان مصدرها الظاهر.",
        explanationEn:
          "Events are untrusted input whatever their apparent source.",
      },
      {
        questionAr:
          "بوابة API عامة لدالة تقارير مكلفة بلا حدود معدل. هجوم محتمل وكلفته؟",
        questionEn:
          "A public API gateway to an expensive reports function with no rate limits. Likely attack and its cost?",
        optionsAr: [
          "تغيير ألوان تقارير",
          "امتلاء متصفح المهاجم",
          "لا كلفة في الخادميات",
          "إغراق مالي: طلبات رخيصة تولد استدعاءات مكلفة يدفعها صاحب الحساب",
        ],
        optionsEn: [
          "Report color changes",
          "Attacker browser filling",
          "No cost in serverless",
          "Denial of wallet: cheap requests generate expensive invocations the account owner pays for",
        ],
        answer: 3,
        explanationAr: "حدود معدل وحصص وتزامن وتنبيه كلفة تحصر الإساءة ماليًا.",
        explanationEn:
          "Rate limits, quotas, concurrency, and cost alerts contain abuse financially.",
      },
      {
        questionAr:
          "حادث عبر بوابة ودالتين وطابور وقاعدة وكل سجل بمعرف مختلف. ما الذي غاب؟",
        questionEn:
          "An incident across gateway, two functions, queue, and database, each log with a different ID. What was missing?",
        optionsAr: [
          "تتبع موزع بمعرف طلب واحد وسجلات منظمة تربط السلسلة بهوية منشأ",
          "خادم أكبر",
          "صورة حاوية أحدث",
          "منفذ إضافي مفتوح",
        ],
        optionsEn: [
          "Distributed tracing with one request ID and structured logs linking the chain to origin identity",
          "A bigger server",
          "A newer container image",
          "An extra open port",
        ],
        answer: 0,
        explanationAr: "بلا تتبع تضيع المسؤولية بين خدمات تبدو بريئة وحدها.",
        explanationEn:
          "Without tracing, accountability vanishes between services looking innocent alone.",
      },
    ],
  },
  {
    slug: "cloud-iac-policy-as-code",
    titleAr:
      "البنية التحتية ككود وسياسات ككود (IaC & Policy as Code): إعدادات تُراجع وتُفحص قبل الولادة",
    titleEn:
      "Infrastructure as code and policy as code: configuration reviewed and scanned before birth",
    summaryAr:
      "حين تُبنى السحابة بنقرات وحدة تحكم تضيع المراجعة والتكرار. درس البنية التحتية ككود (IaC) بـTerraform وقوالب سحابية: مراجعة تغييرات كبقية الكود، فحص أمني قبل النشر (IaC Scanning)، سياسات ككود (Policy as Code) ترفض الخطر آليًا، إدارة حالة (State) حساسة، وكشف انحراف (Drift Detection) بين الكود والواقع.",
    summaryEn:
      "When the cloud is built by console clicks, review and repeatability vanish. This lesson covers infrastructure as code (IaC) with Terraform and cloud templates: change review like any code, pre-deploy security scanning, policy as code refusing danger automatically, sensitive state management, and drift detection between code and reality.",
    duration: "70 دقيقة",
    source: "https://developer.hashicorp.com/terraform/docs",
    prerequisitesAr: [
      "حواجز منظمة وحسابات منفصلة؛ هنا تصبح الإعدادات كودًا يُراجع ويفحص.",
      "Git ومراجعة كود مفترضان من كورس Git وGitHub.",
    ],
    prerequisitesEn: [
      "Organization guardrails and separate accounts; here configuration becomes reviewed, scanned code.",
      "Git and code review assumed from the Git and GitHub course.",
    ],
    objectivesAr: [
      "كتابة بنية سحابية ككود قابل للمراجعة والتكرار والتراجع.",
      "فحص IaC أمنيًا قبل النشر لرفض تخزين عام ومنافذ مفتوحة وصلاحيات واسعة.",
      "كتابة سياسات ككود تفرض حواجز المنظمة آليًا في خط النشر.",
      "حماية ملف حالة IaC كسر حساس بتشفير ووصول ضيق وقفل.",
      "كشف انحراف بين الكود والواقع ومعالجته بإعادة تطبيق أو توثيق.",
    ],
    objectivesEn: [
      "Write cloud infrastructure as reviewable, repeatable, reversible code.",
      "Scan IaC for security before deploy to refuse public storage, open ports, and broad permissions.",
      "Write policy as code enforcing organization guardrails automatically in the pipeline.",
      "Protect the IaC state file as a sensitive secret with encryption, narrow access, and locking.",
      "Detect drift between code and reality and resolve by re-applying or documenting.",
    ],
    explanationAr: [
      "البنية التحتية ككود (Infrastructure as Code) تعلن مواردك في ملفات Terraform أو CloudFormation أو Bicep أو Pulumi تُراجع في طلبات دمج وتُختبر وتُطبق آليًا. تغيير شبكة أو صلاحية يصبح فرق كود يقرأه مراجع ويفحصه ماسح، لا نقرة منسية في وحدة تحكم ليلًا. بيئات متطابقة من الكود نفسه تنهي عذر «يعمل في التطوير».",
      "فحص IaC الأمني (IaC Scanning) بأدوات مثل Checkov أو tfsec أو KICS يقرأ الكود قبل النشر ويرفض تخزينًا عامًا ومنفذ إدارة مفتوحًا وصلاحيات نجمة وتشفيرًا غائبًا. فحص قبل الولادة أرخص من إصلاح مورد حي مكشوف، ويحوّل دروس الحوادث السابقة لقواعد تمنع تكرارها في كل نشر قادم.",
      "سياسات ككود (Policy as Code) بأدوات مثل Open Policy Agent أو سياسات سحابية أصلية تفرض قواعد منظمتك آليًا: مناطق معتمدة فقط، وسوم مالك إلزامية، تشفير دائمًا، لا عمومية تخزين. السياسة المكتوبة كودًا تُختبر وتُراجع وتُصدّر كأي كود، وتعمل في خط النشر وعند قبول العنقود وعلى مستوى المنظمة طبقات متكاملة.",
      "ملف الحالة (State File) في Terraform خريطة مواردك وقد يحمل قيمًا حساسة؛ يعامل كسر: تخزين مشفر في حساب منفصل، وصول ضيق، قفل يمنع تطبيقين متزامنين، ونسخ وإصدارات. وانحراف (Drift) بين الكود والواقع — تعديل يدوي طارئ لم يوثق — يكشف بفحص دوري ويعالج بإعادة تطبيق الكود أو تحديثه بمراجعة، لا بتركه يكبر حتى يصبح الكود كذبة.",
    ],
    explanationEn: [
      "Infrastructure as code declares your resources in Terraform, CloudFormation, Bicep, or Pulumi files reviewed in merge requests, tested, and applied automatically. A network or permission change becomes a code diff a reviewer reads and a scanner checks, not a forgotten console click at night. Identical environments from the same code end the 'works in dev' excuse.",
      "IaC security scanning with tools like Checkov, tfsec, or KICS reads code before deploy and refuses public storage, open management ports, wildcard permissions, and missing encryption. Scanning before birth is cheaper than fixing a live exposed resource, and turns past incident lessons into rules preventing recurrence in every future deploy.",
      "Policy as code with tools like Open Policy Agent or native cloud policies enforces your organization's rules automatically: approved regions only, mandatory owner tags, encryption always, no public storage. Policy written as code is tested, reviewed, and versioned like any code, running in the pipeline, at cluster admission, and at organization level as complementary layers.",
      "Terraform's state file maps your resources and may carry sensitive values; treat it as a secret: encrypted storage in a separate account, narrow access, locking preventing concurrent applies, copies and versions. Drift between code and reality—a manual emergency change undocumented—is detected by periodic checks and resolved by re-applying code or updating it via review, not left growing until the code becomes a lie.",
    ],
    sections: [
      {
        title: {
          ar: "كود بنية يُراجع ككود تطبيق",
          en: "Infrastructure code reviewed like application code",
        },
        paragraphs: {
          ar: [
            "طلب دمج بنية يعرض خطة تغيير (Plan) مقروءة: ما ينشأ ويعدل ويحذف، بمراجعة مالك خدمة وفحص أمني آلي وموافقة أشد لتغييرات شبكة وصلاحيات إنتاج. حذف مورد في خطة قد يكون كارثة متنكرة سطرًا أحمر صغيرًا؛ مراجعة الخطة عادة تنقذ حسابات.",
            "وحدات (Modules) معتمدة لموارد متكررة آمنة افتراضيًا: حاوية تخزين خاصة مشفرة موسومة، شبكة بطبقات، دور ضيق. فريق يستخدم وحدة معتمدة يرث ضوابطها؛ بناء كل مورد من صفر كل مرة يعيد اختراع الأخطاء نفسها.",
          ],
          en: [
            "An infrastructure merge request shows a readable change plan: what creates, modifies, and deletes, reviewed by the service owner with automated security scanning and stricter approval for production network and permission changes. A resource deletion in a plan may be a disaster disguised as a small red line; plan review is a habit that saves accounts.",
            "Approved modules for repeated resources, secure by default: private encrypted tagged storage bucket, tiered network, narrow role. A team using an approved module inherits its controls; building every resource from zero each time reinvents the same mistakes.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# Private encrypted tagged bucket via IaC (Terraform sketch)\nresource "aws_s3_bucket" "docs" {\n  bucket = "customer-docs-prod"\n  tags = { owner = "platform", env = "prod",\n           classification = "confidential" }\n}\nresource "aws_s3_bucket_public_access_block" "docs" {\n  bucket = aws_s3_bucket.docs.id\n  block_public_acls = true\n  block_public_policy = true\n  ignore_public_acls = true\n  restrict_public_buckets = true\n}',
          explanation: {
            ar: "تخزين خاص موسوم ككود يُراجع ويفحص قبل النشر.",
            en: "Private tagged storage as code, reviewed and scanned before deploy.",
          },
          expectedOutput: "Plan: 2 to add, 0 to change, 0 to destroy",
        },
        table: {
          title: {
            ar: "قرار: أي طبقة ترفض أي خطر؟",
            en: "Decision: which layer refuses which danger?",
          },
          headers: {
            ar: ["الطبقة", "ترفض", "متى"],
            en: ["Layer", "Refuses", "When"],
          },
          rows: [
            {
              cellsAr: [
                "فحص IaC في خط النشر",
                "تخزين عام ومنافذ مفتوحة وصلاحيات واسعة",
                "قبل إنشاء المورد",
              ],
              cellsEn: [
                "IaC scan in pipeline",
                "Public storage, open ports, broad permissions",
                "Before resource creation",
              ],
            },
            {
              cellsAr: [
                "سياسات ككود",
                "مناطق غير معتمدة ووسوم غائبة وتشفير مفقود",
                "عند النشر والقبول",
              ],
              cellsEn: [
                "Policy as code",
                "Unapproved regions, missing tags, missing encryption",
                "At deploy and admission",
              ],
            },
            {
              cellsAr: [
                "حواجز منظمة",
                "إيقاف سجلات وعمومية ومغادرة منظمة",
                "عند أي طلب API",
              ],
              cellsEn: [
                "Organization guardrails",
                "Log disabling, public access, leaving org",
                "On any API request",
              ],
            },
            {
              cellsAr: [
                "فحص وضعية وانحراف",
                "تعديل يدوي ومورد مكشوف حي",
                "مستمر بعد النشر",
              ],
              cellsEn: [
                "Posture and drift checks",
                "Manual changes and live exposed resources",
                "Continuously after deploy",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خطة IaC وثيقة قرار لا مخرجات مزعجة",
            en: "Note: the IaC plan is a decision document, not noisy output",
          },
          body: {
            ar: "اقرأ الحذف والتعديل في الخطة كما تقرأ فرق كود دفع؛ هناك تسكن الكوارث الصامتة.",
            en: "Read deletions and modifications in the plan as you read a payment code diff; silent disasters live there.",
          },
        },
      },
      {
        title: {
          ar: "فحص وسياسات ترفض الخطر قبل الولادة",
          en: "Scanning and policies refusing danger before birth",
        },
        paragraphs: {
          ar: [
            "ماسح IaC في خط النشر يفشل البناء عند تخزين عام أو منفذ إدارة مفتوح أو صلاحية نجمة أو تشفير غائب، برسالة تشرح الإصلاح لا مجرد رقم قاعدة. استثناءات بتعليق موثق بسبب وانتهاء ومراجعة، لا تعطيل ماسح كامل لأن قاعدة أزعجت فريقًا.",
            "سياسات ككود تضيف قواعد منظمتك الخاصة فوق قواعد الماسح العامة: وسوم إلزامية، مناطق معتمدة، أحجام موارد قصوى في مختبر. اختبر السياسات بحالات قبول ورفض كما تختبر كودًا، فسياسة خاطئة إما تفتح بابًا أو تخنق فرقًا.",
          ],
          en: [
            "An IaC scanner in the pipeline fails the build on public storage, open management port, wildcard permission, or missing encryption, with a message explaining the fix, not just a rule number. Exceptions via documented comment with reason, expiry, and review—not disabling the whole scanner because one rule annoyed a team.",
            "Policy as code adds your organization's own rules above the scanner's generic ones: mandatory tags, approved regions, maximum resource sizes in sandbox. Test policies with accept and refuse cases as you test code; a wrong policy either opens a door or suffocates teams.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Scan IaC before deploy (Checkov example)\ncheckov -d infra/ --framework terraform \\\n  --check CKV_AWS_20,CKV_AWS_24,CKV_AWS_19\n# CKV_AWS_20 public bucket, CKV_AWS_24 open SSH,\n# CKV_AWS_19 unencrypted storage -> build fails",
          explanation: {
            ar: "فحص قبل النشر يرفض عمومية ومنفذًا مفتوحًا وتشفيرًا غائبًا.",
            en: "Pre-deploy scanning refusing public access, open ports, and missing encryption.",
          },
          expectedOutput: "Passed checks: 12, Failed checks: 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حوّل كل حادث لقاعدة فحص",
            en: "Tip: turn every incident into a scan rule",
          },
          body: {
            ar: "حادث تخزين عام يصبح قاعدة ماسح تمنع تكراره في كل فريق؛ الذاكرة المؤسسية كود لا اجتماعات.",
            en: "A public-storage incident becomes a scanner rule preventing recurrence in every team; institutional memory as code, not meetings.",
          },
        },
      },
      {
        title: {
          ar: "حالة محمية وانحراف مكشوف",
          en: "Protected state and detected drift",
        },
        paragraphs: {
          ar: [
            "حالة IaC في تخزين مشفر بحساب منفصل ووصول دور نشر فقط وقفل تزامن وإصدارات نسخ. من يقرأ الحالة يرى خريطة موارد وقيمًا حساسة محتملة؛ عاملها كسر إنتاج لا ملف مشروع عادي، ولا تضعها في مستودع كود أبدًا.",
            "فحص انحراف مجدول يقارن الكود بالواقع وينبّه عن تعديلات يدوية. انحراف مشروع طارئ يوثق في الكود بطلب دمج لاحق سريع؛ انحراف مجهول يحقق كاحتمال اختراق. واقع لا يطابق كوده يعني مراجعاتك وفحوصك تنظر لعالم غير موجود.",
          ],
          en: [
            "IaC state in encrypted storage in a separate account, deploy-role access only, concurrency locking, and versioned copies. Whoever reads state sees a resource map and possibly sensitive values; treat it as a production secret, not an ordinary project file, and never put it in a code repo.",
            "Scheduled drift checks compare code to reality and alert on manual changes. A legitimate emergency drift is documented into code via a fast follow-up merge request; unknown drift is investigated as possible compromise. Reality not matching its code means your reviews and scans look at a world that does not exist.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Detect drift: plan without applying (Terraform example)\nterraform plan -detailed-exitcode\n# exit 0 = no drift, 2 = drift/changes present -> investigate\n# State backend: encrypted, locked, separate account",
          explanation: {
            ar: "خطة فحص تكشف انحراف واقع عن كود دون تطبيق.",
            en: "A check plan exposing reality's drift from code without applying.",
          },
          expectedOutput: "No changes. Infrastructure matches configuration.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعديل يدوي طارئ بلا توثيق دين أمني",
            en: "Warning: undocumented manual emergency change is security debt",
          },
          body: {
            ar: "أصلح الطارئ يدويًا إن لزم ثم وثّقه في الكود فورًا؛ انحراف منسي يعود كارثة عند التطبيق التالي.",
            en: "Fix the emergency manually if needed, then document it in code immediately; forgotten drift returns as disaster at the next apply.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقرات وحدة تحكم بلا كود ولا مراجعة",
          en: "Mistake: console clicks without code or review",
        },
        body: {
          ar: "تغيير منسي لا يتكرر ولا يتراجع ولا يُفحص؛ كود بنية يجعل كل تغيير قرارًا موثقًا.",
          en: "A forgotten change neither repeats, reverses, nor gets scanned; IaC makes every change a documented decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملف حالة في مستودع أو بلا تشفير",
          en: "Mistake: state file in a repo or unencrypted",
        },
        body: {
          ar: "الحالة خريطة موارد وقيم حساسة؛ خزين مشفر منفصل ووصول ضيق وقفل.",
          en: "State is a resource map with sensitive values; separate encrypted storage, narrow access, locking.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تعطيل ماسح لأن قاعدة أزعجت",
          en: "Mistake: disabling the scanner because a rule annoyed",
        },
        body: {
          ar: "استثناء موثق منتهٍ لقاعدة واحدة أأمن من عمى كامل عن كل القواعد.",
          en: "A documented expiring exception for one rule beats total blindness to all rules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وحدة تخزين آمنة افتراضيًا",
          en: "Exercise: secure-by-default storage module",
        },
        prompt: {
          ar: "صمّم وحدة IaC لحاوية تخزين: خاصة مشفرة موسومة بسجل وصول وقفل احتفاظ اختياري، ومدخلات تمنع العمومية بنيويًا.",
          en: "Design an IaC module for a storage bucket: private, encrypted, tagged, access-logged, optional retention lock, inputs structurally preventing public access.",
        },
        requirements: {
          ar: ["لا مدخل يسمح بجعلها عامة.", "وسوم مالك وبيئة وتصنيف إلزامية."],
          en: [
            "No input allowing it to become public.",
            "Mandatory owner, environment, classification tags.",
          ],
        },
        hint: {
          ar: "الآمن افتراضيًا يعني الخطر يحتاج جهدًا مقصودًا موثقًا لا نسيانًا.",
          en: "Secure by default means danger needs deliberate documented effort, not forgetting.",
        },
        solution: {
          language: "hcl",
          code: '# Module inputs: name, owner, env, classification\n# No public-access input exists by design\nresource "aws_s3_bucket" "this" {\n  bucket = var.name\n  tags = { owner = var.owner, env = var.env,\n           classification = var.classification }\n}\n# + public access block, KMS encryption,\n#   access logging, versioning always on',
          explanation: {
            ar: "وحدة آمنة افتراضيًا ترث فرقها الضوابط بلا جهد.",
            en: "A secure-by-default module whose teams inherit controls effortlessly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة وسوم ومناطق",
          en: "Exercise: tags and regions policy",
        },
        prompt: {
          ar: "اكتب سياسة ككود ترفض موارد بلا وسم مالك وبيئة أو خارج منطقتين معتمدتين، مع حالات اختبار قبول ورفض.",
          en: "Write policy as code refusing resources without owner/environment tags or outside two approved regions, with accept/refuse test cases.",
        },
        requirements: {
          ar: ["رسالة رفض تشرح الإصلاح.", "حالتا اختبار على الأقل: قبول ورفض."],
          en: [
            "A refusal message explaining the fix.",
            "At least two test cases: accept and refuse.",
          ],
        },
        hint: {
          ar: "سياسة بلا اختبار كود بلا اختبار: قد ترفض كل شيء أو لا شيء.",
          en: "Untested policy is untested code: it may refuse everything or nothing.",
        },
        solution: {
          language: "python",
          code: 'APPROVED = {"eu-west-1", "me-central-1"}\n\ndef check(resource):\n    tags = resource.get("tags", {})\n    if not {"owner", "env"} <= tags.keys():\n        return "DENY: add owner and env tags"\n    if resource["region"] not in APPROVED:\n        return "DENY: use an approved region"\n    return "ALLOW"\n\nprint(check({"region": "eu-west-1",\n             "tags": {"owner": "api", "env": "prod"}}))\nprint(check({"region": "us-east-1", "tags": {}}))',
          explanation: {
            ar: "سياسة مختبرة برسائل إصلاح واضحة.",
            en: "Tested policy with clear fix messages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنية ككود تجعل كل تغيير مراجعة وفحصًا وتراجعًا موثقًا.",
      "فحص IaC وسياسات ككود يرفضان الخطر قبل ولادة المورد.",
      "وحدات آمنة افتراضيًا تورّث الضوابط لكل فريق بلا جهد.",
      "ملف حالة سر إنتاج: مشفر منفصل مقفل ضيق الوصول.",
      "انحراف مكشوف يوثق أو يحقق؛ كود لا يطابق الواقع كذبة.",
    ],
    takeawaysEn: [
      "IaC makes every change a documented review, scan, and rollback.",
      "IaC scanning and policy as code refuse danger before resource birth.",
      "Secure-by-default modules pass controls to every team effortlessly.",
      "The state file is a production secret: encrypted, separate, locked, narrow access.",
      "Detected drift gets documented or investigated; code not matching reality is a lie.",
    ],
    glossary: [
      {
        term: "البنية التحتية ككود (IaC)",
        definition: {
          ar: "إعلان موارد سحابية في ملفات تُراجع وتُطبق آليًا.",
          en: "Declaring cloud resources in files reviewed and applied automatically.",
        },
      },
      {
        term: "فحص IaC (IaC Scanning)",
        definition: {
          ar: "تحليل كود بنية قبل النشر لرفض إعدادات خطرة.",
          en: "Analyzing infrastructure code before deploy to refuse dangerous settings.",
        },
      },
      {
        term: "سياسات ككود (Policy as Code)",
        definition: {
          ar: "قواعد منظمة مكتوبة ومختبرة تفرض آليًا عند النشر.",
          en: "Written, tested organization rules enforced automatically at deploy.",
        },
      },
      {
        term: "ملف الحالة (State File)",
        definition: {
          ar: "خريطة IaC لمواردها الحالية وقد تحمل قيمًا حساسة.",
          en: "IaC's map of its current resources, possibly carrying sensitive values.",
        },
      },
      {
        term: "الانحراف (Drift)",
        definition: {
          ar: "اختلاف الواقع الحي عن كود البنية المعلن.",
          en: "Live reality differing from declared infrastructure code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Scan IaC before deploy (Checkov example)\ncheckov -d infra/ --framework terraform \\\n  --check CKV_AWS_20,CKV_AWS_24,CKV_AWS_19\n# CKV_AWS_20 public bucket, CKV_AWS_24 open SSH,\n# CKV_AWS_19 unencrypted storage -> build fails",
    quiz: [
      {
        questionAr:
          "خطة IaC تعرض حذف قاعدة بيانات إنتاج في سطر أحمر صغير ضمن تغيير واسع. إجراء المراجع؟",
        questionEn:
          "An IaC plan shows deleting a production database as a small red line in a broad change. Reviewer action?",
        optionsAr: [
          "الدمج لأن بقية الخطة سليمة",
          "تجاهل الحذف لأنه سطر واحد",
          "إيقاف الدمج والتحقق من قصد الحذف ونسخ وتراجع قبل أي تطبيق",
          "التطبيق ليلًا لتقليل الأثر",
        ],
        optionsEn: [
          "Merge because the rest of the plan is fine",
          "Ignore deletion as one line",
          "Stop the merge and verify deletion intent, backups, and rollback before any apply",
          "Apply at night to reduce impact",
        ],
        answer: 2,
        explanationAr: "خطة IaC وثيقة قرار؛ حذفها قد يكون كارثة متنكرة.",
        explanationEn:
          "The IaC plan is a decision document; its deletions may be disguised disaster.",
      },
      {
        questionAr:
          "ماسح IaC يرفض حاوية تخزين عامة قبل النشر وفريق يريد تعطيل الماسح كله. البديل الناضج؟",
        questionEn:
          "An IaC scanner refuses a public bucket before deploy and a team wants to disable the whole scanner. Mature alternative?",
        optionsAr: [
          "تعطيل الماسح نهائيًا",
          "نشر يدوي من وحدة التحكم",
          "إخفاء الكود عن الماسح",
          "إصلاح العمومية أو استثناء موثق منتهٍ لقاعدة واحدة بمراجعة، لا عمى كامل",
        ],
        optionsEn: [
          "Disable the scanner permanently",
          "Deploy manually from the console",
          "Hide code from the scanner",
          "Fix the public access or a documented expiring exception for one rule with review, not total blindness",
        ],
        answer: 3,
        explanationAr: "استثناء ضيق مؤقت أأمن من إطفاء كل الفحوص.",
        explanationEn:
          "A narrow temporary exception beats switching off all checks.",
      },
      {
        questionAr: "ملف حالة Terraform في مستودع كود عام. الخطر؟",
        questionEn: "A Terraform state file in a public code repo. The risk?",
        optionsAr: [
          "خريطة موارد وقيم حساسة محتملة مكشوفة؛ الحالة سر إنتاج مشفر منفصل مقفل",
          "بطء مستودع فقط",
          "لا خطر إن كان الكود مفتوحًا",
          "تغير أسماء موارد",
        ],
        optionsEn: [
          "An exposed resource map with possibly sensitive values; state is an encrypted, separate, locked production secret",
          "Slow repo only",
          "No risk if code is open",
          "Resource name changes",
        ],
        answer: 0,
        explanationAr: "عامل الحالة كسر: تشفير وحساب منفصل ووصول ضيق وقفل.",
        explanationEn:
          "Treat state as a secret: encryption, separate account, narrow access, locking.",
      },
      {
        questionAr:
          "تعديل يدوي طارئ في إنتاج لم يوثق في كود IaC منذ شهر. عند التطبيق التالي؟",
        questionEn:
          "A manual emergency production change undocumented in IaC code for a month. At next apply?",
        optionsAr: [
          "لا أثر لأن الكود مرجع",
          "قد يعيد التطبيق الحالة القديمة فيكسر الإصلاح أو يفتح خطرًا؛ وثّق الانحراف أو حققه فورًا",
          "يتحسن الأمن تلقائيًا",
          "يختفي التعديل بلا أثر دائمًا",
        ],
        optionsEn: [
          "No effect because code is reference",
          "Apply may restore the old state breaking the fix or opening risk; document or investigate drift immediately",
          "Security improves automatically",
          "The change always vanishes harmlessly",
        ],
        answer: 1,
        explanationAr: "انحراف منسي دين يعود كارثة عند التطبيق التالي.",
        explanationEn:
          "Forgotten drift is debt returning as disaster at next apply.",
      },
    ],
  },
];
