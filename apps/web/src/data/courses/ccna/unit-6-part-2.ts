import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit6Part2Lessons: CourseLesson[] = [
  {
    slug: "python-network-automation",
    titleAr: "أتمتة شبكة بـPython: Netmiko وطلبات API ومعالجة بيانات وتحقق آمن",
    titleEn:
      "Python network automation: Netmiko, API requests, data handling, and safe verification",
    summaryAr:
      "برمجة مهندس شبكة عملية: Python قراءة بيانات وطلبات REST وتحليل JSON، Netmiko اتصال SSH أوامر عرض وتهيئة، معالجة أخطاء وأسرار بيئة، وسكربت تحقق VLAN ونسخ آمن بلا دفع أعمى.",
    summaryEn:
      "Practical network-engineer programming: Python data reading/REST requests/JSON parsing, Netmiko SSH show/config commands, error handling/environment secrets, safe VLAN verification/backup script no blind push.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: [
      "دروس REST وJSON وAnsible وSSH سابقة ومعرفة Python أساسية.",
    ],
    prerequisitesEn: ["Previous REST/JSON/Ansible/SSH and basic Python."],
    objectivesAr: [
      "كتابة Python طلب REST وتحليل JSON.",
      "استعمال Netmiko أوامر عرض تحقق آمنة.",
      "معالجة أسرار بيئة وأخطاء ومهلات.",
      "بناء سكربت تحقق ونسخ بلا دفع أعمى.",
      "اختبار سكربت مختبر وسجل وتراجع.",
    ],
    objectivesEn: [
      "Write Python REST request/JSON parsing.",
      "Use Netmiko safe show verification commands.",
      "Handle environment secrets/errors/timeouts.",
      "Build verification/backup script no blind push.",
      "Test script lab/log/rollback.",
    ],
    explanationAr: [
      "Python لغة أتمتة شبكة لقراءتها ومكتباتها: requests طلبات HTTP APIs وjson تحليل بيانات وcsv جداول وNetmiko SSH أجهزة وParamiko أساسه. مهندس لا مطور كامل بل سكربتات موثوقة صغيرة مختبرة موثقة.",
      "Netmiko يتصل جهازًا نوعه وعنوانه ومستخدمه وسره ويرسل أوامر عرض/تهيئة ويقرأ مخرجات نصية. أوامر عرض أولًا تحقق حالة، وتهيئة بعد فحص ونسخ ومراجعة ونشر مرحلي؛ سكربت يدفع كل أجهزة بلا تحقق قنبلة تشغيلية.",
      "أسرار متغيرات بيئة/خزنة لا شيفرة، ومهلات اتصال وإعادة محاولة محدودة تراجعي ومعالجة استثناءات تسجل جهازًا وسببًا وتكمل/توقف بسياسة. فشل جهاز واحد لا يخفي نجاح/فشل بقية تقريرًا.",
      "مخرجات نصية CLI هشة تحليلًا؛ APIs وبيانات منظمة أفضل متى توفرت، وقوالب تحليل TextFSM/Genie عند حاجة. اختر واجهة مستقرة موثقة لا كشط شاشة عشوائيًا.",
    ],
    explanationEn: [
      "Python network automation language readability/libraries: requests HTTP APIs, json data parsing, csv tables, Netmiko device SSH, Paramiko foundation. Engineer not full developer but small reliable tested documented scripts.",
      "Netmiko connects device type/address/user/secret sends show/config commands reads text output. Show first verify state; config after check/backup/review/staged rollout; script pushing all devices unverified operational bomb.",
      "Secrets environment/vault not code; connection timeouts/limited backoff retries/exception handling logs device/reason continue/stop policy. One device failure never hides rest success/failure report.",
      "CLI text output fragile parsing; APIs/structured data better when available, TextFSM/Genie parsing templates when needed. Choose stable documented interface not random screen scraping.",
    ],
    sections: [
      {
        title: {
          ar: "تحقق VLANs بسكربت قراءة",
          en: "Read-only VLAN verification script",
        },
        paragraphs: {
          ar: [
            "سكربت يتصل محوّلات مخزونًا ويعرض VLANs ويقارن متوقعًا 10 و20 و50 ويقرر ناقصًا بلا تعديل. قراءة آمنة أول أتمتة إنتاجية قيمة وثقة.",
            "تقرير نجاح/فشل جهاز ووقت وسبب وملف مؤرخ؛ سر بيئة ومهلة واتصال SSH مفتاح/كلمة خزنة.",
          ],
          en: [
            "Script connects inventory switches shows VLANs compares expected 10/20/50 reports missing no modification. Safe read first valuable production automation/trust.",
            "Success/failure device/time/reason dated report; environment secret timeout SSH key/vault password.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import os\nfrom netmiko import ConnectHandler\n\ndevices = ["HQ-ASW1", "HQ-ASW2"]\nexpected = {"10", "20", "50"}\nfor host in devices:\n    device = {\n        "device_type": "cisco_ios",\n        "host": host,\n        "username": os.environ["NET_USER"],\n        "password": os.environ["NET_PASS"],\n        "timeout": 10,\n    }\n    try:\n        with ConnectHandler(**device) as conn:\n            output = conn.send_command("show vlan brief")\n        found = {v for v in expected if v in output}\n        print(host, "OK" if found == expected else f"MISSING {expected-found}")\n    except Exception as exc:\n        print(host, "FAILED", type(exc).__name__)',
          expectedOutput: "HQ-ASW1 OK\nHQ-ASW2 OK\n(وعند نقص VLAN: HQ-ASW2 MISSING {'50'} مثلًا، وعند فشل اتصال: FAILED مع نوع الاستثناء)",
          explanation: {
            ar: "تحقق قراءة VLANs أسرار بيئة ومعالجة فشل جهاز.",
            en: "Read-only VLAN verification environment secrets/device failure handling.",
          },
        },
        table: {
          title: {
            ar: "قرار: واجهة أتمتة؟",
            en: "Decision: automation interface?",
          },
          headers: {
            ar: ["حالة", "واجهة", "لماذا"],
            en: ["Case", "Interface", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وحدة تحكم API منظمة",
                "REST/JSON",
                "بيانات مستقرة تحقق",
              ],
              cellsEn: [
                "Structured controller API",
                "REST/JSON",
                "Stable data verification",
              ],
            },
            {
              cellsAr: [
                "جهاز CLI فقط",
                "Netmiko SSH",
                "أوامر عرض/تهيئة مألوفة",
              ],
              cellsEn: [
                "CLI-only device",
                "Netmiko SSH",
                "Familiar show/config commands",
              ],
            },
            {
              cellsAr: ["تهيئة متكررة أسطول", "Ansible", "حالة مطلوبة قوالب"],
              cellsEn: [
                "Repeated fleet config",
                "Ansible",
                "Desired state templates",
              ],
            },
            {
              cellsAr: ["تحليل تقرير مرة", "Python/CSV", "مرونة معالجة بيانات"],
              cellsEn: [
                "One-off report analysis",
                "Python/CSV",
                "Flexible data handling",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قراءة آمنة أول أتمتة",
            en: "Tip: safe read first automation",
          },
          body: {
            ar: "تحقق ونسخ وتقرير قبل دفع تهيئة إنتاجًا.",
            en: "Verification/backup/report before production config push.",
          },
        },
      },
      {
        title: {
          ar: "طلب REST وتحليل JSON Python",
          en: "Python REST/JSON parsing",
        },
        paragraphs: {
          ar: [
            "requests GET وحدة تحكم رمز بيئة ومهلة ورفع حالة خطأ وتحليل قائمة أجهزة طباعة اسم وحالة. تحقق شهادة TLS افتراضيًا لا تعطيل verify=False عادة إنتاجية.",
            "بيانات ناقصة مفاتيح تعالج .get وقيم افتراضية وتسجيل، لا انهيار سكربت حقل اختياري غائب.",
          ],
          en: [
            "requests GET controller environment token/timeout/raise status/parse device list print name/state. TLS certificate verification default never verify=False production habit.",
            "Missing-key data handled .get/defaults/logging, no script crash absent optional field.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import os, requests\nresp = requests.get(\n    "https://controller.sanad.local/api/v1/network-device",\n    headers={"Authorization": f"Bearer {os.environ[\'API_TOKEN\']}",\n             "Accept": "application/json"},\n    timeout=10,\n)\nresp.raise_for_status()\nfor dev in resp.json().get("response", []):\n    print(dev.get("hostname"), dev.get("reachabilityStatus"))',
          expectedOutput: "HQ-ASW1 Reachable\nHQ-DSW1 Reachable\n(سطر لكل جهاز من response)",
          explanation: {
            ar: "طلب REST آمن رمز بيئة مهلة تحليل JSON دفاعي.",
            en: "Safe REST environment token timeout defensive JSON parsing.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعطيل تحقق TLS",
            en: "Warning: disabling TLS verification",
          },
          body: {
            ar: "verify=False يفتح وسيطًا؛ شهادة صحيحة حل إنتاجي.",
            en: "verify=False opens intermediary; valid certificate production fix.",
          },
        },
      },
      {
        title: { ar: "دفع تهيئة مسؤول", en: "Responsible config push" },
        paragraphs: {
          ar: [
            "قبل دفع: نسخ running مؤرخ وفحص حالة وأوامر مراجعة وجهاز واحد وتحقق show وحركة وتراجع جاهز وسجل. send_config_set Netmiko قوي وخطر بقدر قائمة أوامر.",
            "حفظ startup بعد تحقق نجاح فقط؛ حفظ فشل يثبت كسرًا إقلاعًا تاليًا. ترتيب دفع تحقق حفظ لا يعكس.",
          ],
          en: [
            "Before push dated running backup/state check/reviewed commands/one device/show-traffic verification/rollback ready/log. Netmiko send_config_set powerful dangerous as command list.",
            "Save startup only after verified success; saving failure cements break next boot. Push verify save order never reversed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# بعد النسخ الاحتياطي والمراجعة ومرحلة الجهاز الواحد:\n# output = conn.send_config_set(commands)\n# verify = conn.send_command(\"show vlan brief\")\n# if verified: conn.save_config()  # بعد النجاح فقط\nprint(\"بعد نسخ احتياطي ومراجعة وجهاز واحد:\")\nprint(\"دفع التهيئة ← show vlan brief للتحقق ← save_config عند النجاح فقط\")",
          expectedOutput: "بعد نسخ احتياطي ومراجعة وجهاز واحد:\nدفع التهيئة ← show vlan brief للتحقق ← save_config عند النجاح فقط",
          explanation: {
            ar: "دفع مرحلي تحقق حفظ بعد نجاح فقط تعليقًا مسؤولًا.",
            en: "Staged push verify save after success only responsible comment.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سكربت شيفرة إنتاج",
            en: "Note: script production code",
          },
          body: {
            ar: "مراجعة واختبار وسجل ومالك كأي تغيير شبكة.",
            en: "Review/test/log/owner like any network change.",
          },
        },
      },
      {
        title: {
          ar: "سكربت قراءة أولًا: جرد آمن قبل أي دفع",
          en: "Read-first script: safe inventory before any push",
        },
        paragraphs: {
          ar: [
            "أتمتة شبكة مسؤولة تبدأ بقراءة فقط: اتصال SSH بمكتبة كNetmiko، أوامر show، تحليل مخرجات لبنية بيانات، وتقرير انحراف عن حالة مطلوبة، بلا أي تغيير. في الكود تحليل مخرجات VLAN نصية إلى قائمة منظمة وفحص وجود المطلوب؛ تحليل هش يعتمد مسافات قد ينكسر بتحديث نظام، ففضّل مخرجات منظمة JSON من واجهات حديثة متى توفرت، واختبر محللك على عينات محفوظة قبل الإنتاج.",
            "ودفع تهيئة ببوابات: نسخة احتياطية قبل، تغيير أصغر ممكن، تحقق آلي بعد، وتراجع مكتوب مجرّب. وأسرار من متغيرات بيئة أو خزنة لا داخل سكربت يُرفع لمستودع. ومهلات وإعادة محاولة بتراجع أسي حتى لا يخنق سكربت هائج أجهزة بطيئة، وسجل لكل جهاز نجح أو فشل وسبب. سكربت يغيّر مئة جهاز بلا سجل ولا تراجع ليس أتمتة؛ هو حادث مجدول.",
          ],
          en: [
            "Responsible network automation starts read-only: SSH connection with a library like Netmiko, show commands, parsing output into data structures, and a drift report against desired state, with no change at all. The code parses text VLAN output into an organized list and checks required presence; fragile parsing depending on spacing may break with an OS update, so prefer structured JSON output from modern interfaces when available, and test your parser on saved samples before production.",
            "Pushing configuration has gates: backup before, smallest possible change, automated verification after, and written tested rollback. Secrets from environment variables or a vault, not inside a script uploaded to a repository. Timeouts and retry with exponential backoff so a runaway script does not choke slow devices, and a log per device succeeded or failed with reason. A script changing a hundred devices with no log and no rollback is not automation; it is a scheduled incident.",
          ],
        },
        code: {
          language: "python",
          snippet: "output = \"\"\"VLAN Name        Status\n10   employees   active\n20   voice       active\n30   guests      active\"\"\"\nvlans = {}\nfor line in output.splitlines()[1:]:\n    vid, name, status = line.split()\n    vlans[int(vid)] = (name, status)\nprint(\"parsed:\", vlans)\nrequired = {10, 20, 30, 40}\nprint(\"missing required:\", sorted(required - set(vlans)))",
          explanation: {
            ar: "تحليل مخرجات show إلى قاموس منظم يكشف VLAN مطلوبة مفقودة بلا أي تغيير على الجهاز، وهو بدء أتمتة آمن.",
            en: "Parsing show output into an organized dictionary reveals a missing required VLAN with no device change, a safe automation start.",
          },
          expectedOutput: "parsed: {10: ('employees', 'active'), 20: ('voice', 'active'), 30: ('guests', 'active')}\nmissing required: [40]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر شيفرة Python منشورة",
          en: "Mistake: Python code published secret",
        },
        body: {
          ar: "بيئة/خزنة لا نص سكربت أبدًا.",
          en: "Environment/vault never script text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دفع كل أجهزة بلا تحقق",
          en: "Mistake: push all devices unverified",
        },
        body: {
          ar: "قنبلة تشغيلية مرحلي ونسخ وتراجع.",
          en: "Operational bomb staged/backup/rollback.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: verify=False عادة TLS",
          en: "Mistake: verify=False TLS habit",
        },
        body: {
          ar: "وسيط مفتوح شهادة صحيحة حل.",
          en: "Intermediary open valid certificate fix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سكربت نسخ قراءة",
          en: "Exercise: read backup script",
        },
        prompt: {
          ar: "اكتب منطق Python/Netmiko نسخ show running-config أجهزة مخزون ملفات مؤرخة أسرار بيئة فشل جهاز لا يوقف تقريرًا. شيفرة أو شبه شيفرة دقيقة.",
          en: "Write Python/Netmiko logic backup show running-config inventory devices dated files environment secrets device failure not stopping report. Code/precise pseudocode.",
        },
        requirements: {
          ar: ["مهلة ومعالجة استثناء.", "ملف مؤرخ لكل جهاز."],
          en: ["Timeout/exception handling.", "Dated file per device."],
        },
        hint: {
          ar: "حلقة أجهزة try/except وكتابة ملف تاريخ.",
          en: "Device loop try/except dated file write.",
        },
        solution: {
          language: "python",
          code: 'import os, datetime\nfrom netmiko import ConnectHandler\nstamp = datetime.date.today().isoformat()\nfor host in ["HQ-ASW1", "HQ-DSW1"]:\n    try:\n        with ConnectHandler(device_type="cisco_ios", host=host,\n            username=os.environ["NET_USER"], password=os.environ["NET_PASS"], timeout=10) as c:\n            cfg = c.send_command("show running-config")\n        open(f"{host}-{stamp}.cfg", "w").write(cfg)\n        print(host, "BACKUP OK")\n    except Exception as e:\n        print(host, "FAILED", type(e).__name__)',
          explanation: {
            ar: "نسخ قراءة مؤرخ فشل معزول تقرير واضح.",
            en: "Dated read backup isolated failure clear report.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حلل JSON أجهزة",
          en: "Exercise: parse device JSON",
        },
        prompt: {
          ar: "استجابة response قائمة hostname وreachabilityStatus. Python يطبع غير قابل وصول فقط مفاتيح غائبة آمنة ورمز بيئة طلب مذكور.",
          en: "Response list hostname/reachabilityStatus. Python prints unreachable only missing keys safe environment-token request stated.",
        },
        requirements: {
          ar: [".get دفاعي مذكور.", "مهلة ورفع حالة طلب."],
          en: ["Defensive .get stated.", "Timeout/raise status request."],
        },
        hint: {
          ar: "حلقة response وشرط حالة لا تساوي Reachable.",
          en: "Loop response condition status not Reachable.",
        },
        solution: {
          language: "python",
          code: 'import os, requests\nr = requests.get(url, headers={"Authorization": f"Bearer {os.environ[\'API_TOKEN\']}"}, timeout=10)\nr.raise_for_status()\nfor d in r.json().get("response", []):\n    if d.get("reachabilityStatus") != "Reachable":\n        print("UNREACHABLE", d.get("hostname", "unknown"))',
          explanation: {
            ar: "تحليل دفاعي غير قابل وصول فقط.",
            en: "Defensive unreachable-only parsing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Python requests/JSON وNetmiko SSH أتمتة عملية.",
      "قراءة تحقق نسخ قبل دفع تهيئة.",
      "أسرار بيئة/خزنة مهلات استثناءات تقرير.",
      "API منظمة أفضل كشط CLI هش.",
      "دفع مرحلي تحقق حفظ بعد نجاح فقط.",
    ],
    takeawaysEn: [
      "Python requests/JSON Netmiko SSH practical automation.",
      "Read verify backup before config push.",
      "Environment/vault secrets timeouts exceptions report.",
      "Structured API better fragile CLI scraping.",
      "Staged push verify save after success only.",
    ],
    glossary: [
      {
        term: "Netmiko",
        definition: {
          ar: "مكتبة Python اتصال SSH أجهزة شبكة.",
          en: "Python SSH network-device library.",
        },
      },
      {
        term: "requests",
        definition: {
          ar: "مكتبة Python طلبات HTTP APIs.",
          en: "Python HTTP API requests library.",
        },
      },
      {
        term: "Environment Variable",
        definition: {
          ar: "متغير بيئة سر خارج شيفرة.",
          en: "Secret environment variable outside code.",
        },
      },
      {
        term: "Exception Handling",
        definition: {
          ar: "معالجة استثناء فشل معزول مسجل.",
          en: "Isolated logged failure exception handling.",
        },
      },
      {
        term: "Structured Data",
        definition: {
          ar: "بيانات منظمة JSON حقول أنواع واضحة.",
          en: "Structured JSON clear fields/types data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA Python automation\n# Netmiko show verification first; secrets from environment\n# REST requests + JSON parsing; staged config push only",
    quiz: [
      {
        questionAr: "Netmiko وظيفتها:",
        questionEn: "Netmiko function:",
        optionsAr: [
          "DHCP خادم",
          "تشفير WLAN",
          "توجيه OSPF",
          "Python SSH أجهزة شبكة أوامر",
        ],
        optionsEn: [
          "DHCP server",
          "WLAN encryption",
          "OSPF routing",
          "Python SSH network devices commands",
        ],
        answer: 3,
        explanationAr: "اتصال SSH برمجي أجهزة.",
        explanationEn: "Programmatic SSH device connection.",
      },
      {
        questionAr: "سر سكربت صحيح موضع:",
        questionEn: "Correct script secret place:",
        optionsAr: [
          "متغير بيئة/خزنة",
          "شيفرة منشورة",
          "تعليق أعلى ملف",
          "اسم ملف",
        ],
        optionsEn: [
          "Environment/vault",
          "Published code",
          "Top file comment",
          "Filename",
        ],
        answer: 0,
        explanationAr: "خارج شيفرة دائمًا.",
        explanationEn: "Always outside code.",
      },
      {
        questionAr: "أول أتمتة إنتاجية آمنة:",
        questionEn: "Safe first production automation:",
        optionsAr: [
          "دفع كل أجهزة",
          "قراءة تحقق ونسخ تقرير",
          "حذف VLANs",
          "تعطيل TLS",
        ],
        optionsEn: [
          "Push all devices",
          "Read verification backup report",
          "Delete VLANs",
          "Disable TLS",
        ],
        answer: 1,
        explanationAr: "قيمة وثقة بلا مخاطرة دفع.",
        explanationEn: "Value/trust no push risk.",
      },
      {
        questionAr: "حفظ startup يكون:",
        questionEn: "Save startup when:",
        optionsAr: ["قبل دفع", "عند فشل", "بعد تحقق نجاح فقط", "أبدًا"],
        optionsEn: [
          "Before push",
          "On failure",
          "After verified success only",
          "Never",
        ],
        answer: 2,
        explanationAr: "حفظ فشل يثبت كسر إقلاع.",
        explanationEn: "Saving failure cements boot break.",
      },
    ],
  },
  {
    slug: "capstone-exam-readiness",
    titleAr:
      "مشروع ختامي وجاهزية امتحان (Capstone & Exam Readiness): شبكة شركة كاملة ومحاكاة 200-301",
    titleEn:
      "Capstone and exam readiness: complete company network and 200-301 simulation",
    summaryAr:
      "تتويج CCNA شبكة شركة مقر وفرع كاملة تصميمًا وتهيئة وتحققًا وأمنًا وأتمتة بسلّم التقييم 100 نقطة، وخطة مراجعة امتحان 200-301 مجالات وأسئلة سيناريو ومختبرات ووقت، وخطوة تالية CCNP ومهنة شبكات.",
    summaryEn:
      "CCNA culmination complete HQ/branch company network design/config/verification/security/automation 100-point rubric, 200-301 exam review plan domains/scenario questions/labs/time, next CCNP/network career step.",
    duration: "120 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["وحدات CCNA الست كاملة دروسًا ومختبرات واختبارات."],
    prerequisitesEn: ["Full six CCNA units lessons/labs/quizzes."],
    objectivesAr: [
      "تصميم شبكة مقر وفرع عنونة وVLAN وتوجيه وخدمات.",
      "تهيئة وتحقق تكرار وأمن وأتمتة متكاملة.",
      "تشخيص أعطال مزروعة منهج طبقات أدلة.",
      "قياس جاهزية امتحان مجالات ووقت وأخطاء.",
      "رسم خطوة CCNP ومهنة بعد CCNA.",
    ],
    objectivesEn: [
      "Design HQ/branch addressing/VLAN/routing/services.",
      "Configure/verify redundancy/security/automation integrated.",
      "Diagnose planted faults layer/evidence method.",
      "Measure exam readiness domains/time/errors.",
      "Map CCNP/career step after CCNA.",
    ],
    explanationAr: [
      "مشروع ختامي يجمع: عنونة VLSM وIPv6 وVLANs وجذوع وEtherChannel وSTP وSVI وOSPF وHSRP وNAT وDHCP/DNS/NTP وSSH وACL وSnooping/DAI وWLAN وQoS ومراقبة وأتمتة تحقق. نجاحه شبكة تعمل وتوثق وتتحمل سقوط رابط/جهاز وتقاوم هجمات محاكاة.",
      "سلّم التقييم 100: تصميم وعنونة 15، وصول VLAN/STP/EtherChannel ‏15، توجيه OSPF/HSRP/IPv6 ‏20، خدمات NAT/DHCP/DNS/NTP/QoS ‏15، أمن ACL/SSH/AAA/L2/WLAN ‏20، تشغيل مراقبة/نسخ/أتمتة 10، توثيق وعرض 5. بوابات وحدات 60% وشهادة إتمام كورس سند لا شهادة Cisco الرسمية؛ امتحان رسمي خطوة مستقلة.",
      "جاهزية امتحان تقاس محاكاة موقوتة وأخطاء مصنفة مجالًا ومهارة: حساب عنونة وقراءة جدول وتهيئة CLI وتشخيص سيناريو. مراجعة أضعف مجال وزنًا وأثرًا لا إعادة كورس كامل عشوائيًا، ومختبرات كسر وإصلاح يومية قصيرة.",
      "بعد CCNA مسارات: CCNP Enterprise تعمق توجيه وتبديل وأتمتة، أو أمن/سحابة/لاسلكي تخصصًا، ومهنة دعم شبكات ومشغل NOC ومهندس مبتدئ بمحفظة مختبرات موثقة. شهادة باب ومحفظة دليل عمل.",
    ],
    explanationEn: [
      "Capstone combines VLSM/IPv6 addressing, VLANs/trunks/EtherChannel/STP/SVI/OSPF/HSRP/NAT/DHCP-DNS-NTP/SSH/ACL/snooping-DAI/WLAN/QoS/monitoring/automation verification. Success working documented network surviving link/device loss resisting simulated attacks.",
      "100 rubric design/addressing 15, access VLAN/STP/EtherChannel 15, routing OSPF/HSRP/IPv6 20, services NAT/DHCP/DNS/NTP/QoS 15, security ACL/SSH/AAA/L2/WLAN 20, operations monitoring/backup/automation 10, documentation/presentation 5. Unit gates 60% and Sanad completion certificate not official Cisco certification; official exam independent step.",
      "Exam readiness timed simulation errors classified domain/skill addressing calculation/table reading/CLI config/scenario diagnosis. Review weakest domain weight/impact not random full-course repeat; short daily break/fix labs.",
      "After CCNA paths CCNP Enterprise deep routing/switching/automation, security/cloud/wireless specialization, network support/NOC/junior engineer career documented lab portfolio. Certificate door portfolio work evidence.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط مشروع شركة ختامي",
          en: "Company capstone blueprint",
        },
        paragraphs: {
          ar: [
            "مقر أقسام مبيعات وهندسة وخوادم وإدارة وضيوف وصوت، توزيع مكرر HSRP/STP/EtherChannel، حدود NAT وجدار وSSH/AAA، فرع OSPF وWLAN وQoS رابط. وثيقة تصميم عنونة وVLAN وسياسات وطوبولوجيا قبل أوامر.",
            "تنفيذ مراحل وحدات كورس وتحقق كل مرحلة حركة وسماح ورفض وسقوط محاكاة. مشروع بلا اختبار فشل تصميم أمل.",
          ],
          en: [
            "HQ sales/engineering/servers/management/guest/voice, redundant distribution HSRP/STP/EtherChannel, NAT/firewall/SSH-AAA edge, branch OSPF/WLAN/link QoS. Design document addressing/VLAN/policy/topology before commands.",
            "Implement course-unit stages verify each traffic/permit/deny/simulated failure. Project no failure test hopeful design.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ: VLAN10 Sales .0/26 | VLAN20 Eng .64/26 | VLAN30 Servers .128/26\n    VLAN40 Mgmt .192/26 | VLAN50 Voice | VLAN70 Guest isolated\nDSW1/DSW2 HSRP+STP roots split, EtherChannel trunk, SVI gateways\nHQ-R1 NAT/PAT + OSPF to Branch + SSH/AAA + Syslog/SNMPv3/NTP\nBranch: OSPF, WLAN WPA3, QoS EF voice, DHCP relay central",
          expectedOutput: "مقر: VLAN10/20/30/40/50/70 وHSRP وجذور STP مقسمة وقناة EtherChannel\nHQ-R1: NAT/PAT وOSPF للفرع وSSH/AAA وسجلات مركزية\nفرع: OSPF وWLAN WPA3 وQoS صوت وترحيل DHCP",
          explanation: {
            ar: "مخطط ختامي مقر وفرع تكرار وأمن وخدمات.",
            en: "Capstone HQ/branch redundancy/security/services blueprint.",
          },
        },
        table: {
          title: { ar: "سلّم التقييم مشروع ختامي 100", en: "Capstone rubric 100" },
          headers: {
            ar: ["معيار", "نقاط", "دليل"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["تصميم وعنونة", "15", "وثيقة VLSM/IPv6 طوبولوجيا"],
              cellsEn: [
                "Design/addressing",
                "15",
                "VLSM/IPv6 topology document",
              ],
            },
            {
              cellsAr: [
                "وصول VLAN/STP/EtherChannel",
                "15",
                "تحقق جذع جذر قناة",
              ],
              cellsEn: [
                "Access VLAN/STP/EtherChannel",
                "15",
                "Trunk/root/channel verification",
              ],
            },
            {
              cellsAr: ["توجيه OSPF/HSRP/IPv6", "20", "جداول سقوط محاكاة"],
              cellsEn: [
                "Routing OSPF/HSRP/IPv6",
                "20",
                "Tables simulated failure",
              ],
            },
            {
              cellsAr: [
                "خدمات NAT/DHCP/DNS/NTP/QoS",
                "15",
                "جلسات وسياسات مختبرة",
              ],
              cellsEn: [
                "Services NAT/DHCP/DNS/NTP/QoS",
                "15",
                "Tested sessions/policies",
              ],
            },
            {
              cellsAr: [
                "أمن ACL/SSH/AAA/L2/WLAN",
                "20",
                "سماح ورفض وهجوم محاكاة",
              ],
              cellsEn: [
                "Security ACL/SSH/AAA/L2/WLAN",
                "20",
                "Permit/deny/simulated attack",
              ],
            },
            {
              cellsAr: ["تشغيل وتوثيق", "15", "مراقبة نسخ أتمتة عرض"],
              cellsEn: [
                "Operations/documentation",
                "15",
                "Monitoring backup automation presentation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثيقة قبل أوامر",
            en: "Tip: document before commands",
          },
          body: {
            ar: "تصميم مكتوب يمنع تهيئة متناقضة أجهزة كثيرة.",
            en: "Written design prevents contradictory many-device config.",
          },
        },
      },
      {
        title: { ar: "أعطال مزروعة تشخيصًا", en: "Planted-fault diagnosis" },
        paragraphs: {
          ar: [
            "سيناريوهات: VLAN خارج قائمة جذع، OSPF مؤقتات مختلفة، HSRP نشطان Hello محجوبة، ACL سماح واسع قبل رفض، DHCP بلا helper، NAT واجهة غير معلمة. كل عطل دليل أمر عرض وطبقة وإصلاح وتحقق.",
            "منهج ثابت: عرض أثر ونطاق وطبقة وفرضية وفحص واحد وإصلاح وتحقق ودرس. تغييرات عشوائية متعددة تدمر دليلًا وتخلق أعطالًا جديدة.",
          ],
          en: [
            "Scenarios VLAN outside trunk list, OSPF timer mismatch, HSRP dual-active blocked Hello, ACL broad permit before deny, DHCP no helper, NAT unmarked interface. Each fault show-command evidence/layer/fix/verification.",
            "Fixed method symptom/scope/layer/hypothesis/one check/fix/verify/lesson. Multiple random changes destroy evidence create new faults.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Fault hunt: symptom -> scope -> layer -> hypothesis -> one check\n            -> fix -> verify permit/deny/traffic -> document lesson",
          expectedOutput: "عَرَض ← نطاق ← طبقة ← فرضية ← فحص واحد\n← إصلاح ← تحقق سماح/منع/حركة ← توثيق الدرس",
          explanation: {
            ar: "منهج صيد أعطال ثابت أدلة طبقات.",
            en: "Fixed fault-hunt evidence/layer method.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تغييرات عشوائية متعددة",
            en: "Warning: multiple random changes",
          },
          body: {
            ar: "دليل يضيع وعطل جديد يولد؛ متغير واحد كل مرة.",
            en: "Evidence lost new fault born; one variable at a time.",
          },
        },
      },
      {
        title: { ar: "خطة مراجعة امتحان", en: "Exam review plan" },
        paragraphs: {
          ar: [
            "أسبوعان نموذج: محاكاة موقوتة وتصنيف أخطاء مجالات، أيام أضعف مجالين مختبرات وحسابات، أسئلة سيناريو جداول ومخرجات، مراجعة أوامر دفتر، محاكاة أخيرة ونوم ولوجستيات امتحان. لا محتوى جديد ليلة امتحان.",
            "إدارة وقت سؤال: عنونة حساب طريقة كتلة، جدول أطول بادئة، CLI وضع وموجه، سيناريو طبقة وجهاز وعنوان. علّم صعبًا وعد إليه لا غرق سؤال واحد.",
          ],
          en: [
            "Two-week model timed simulation/domain error classification, weakest-two-domain lab/calculation days, scenario table/output questions, command-notebook review, final simulation/sleep/exam logistics. No new content exam night.",
            "Question time management addressing block method, table longest prefix, CLI mode/prompt, scenario layer/device/address. Flag hard return later no single-question drowning.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Exam readiness: timed sim -> error log by domain/skill\nWeakest domains labs + subnetting drills + CLI show-output practice\nFinal sim -> light review -> sleep/logistics",
          expectedOutput: "محاكاة موقوتة ← سجل أخطاء بالمجال والمهارة\nمختبرات أضعف المجالات وتدريبات تقسيم وقراءة مخرجات show\nمحاكاة أخيرة ← مراجعة خفيفة ونوم ولوجستيات",
          explanation: {
            ar: "جاهزية محاكاة أخطاء مصنفة مراجعة أضعف مجالات.",
            en: "Readiness simulation classified errors weakest-domain review.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شهادة سند إتمام لا Cisco رسمية",
            en: "Note: Sanad completion not official Cisco",
          },
          body: {
            ar: "امتحان 200-301 رسمي خطوة مستقلة حجز وهوية ورسوم.",
            en: "Official 200-301 independent booking/identity/fees step.",
          },
        },
      },
      {
        title: {
          ar: "خطة مراجعة امتحان بقياس لا بانطباع",
          en: "Exam review plan by measurement, not impression",
        },
        paragraphs: {
          ar: [
            "جاهزية امتحان 200-301 تُقاس بمحاكاة موقوتة بظروف حقيقية ودرجات مجالات منفصلة، لا بشعور ألفة من إعادة قراءة. في الكود تتبع درجات مجالات عبر محاولات؛ مجال ضعيف ثابت كأتمتة عند ستين بالمئة يوجه أسبوعك التالي، بينما إعادة دراسة مجالات قوية مريحة تضيّع زمنًا. راجع كل خطأ بتصنيف: معرفة ناقصة، أو قراءة سؤال متسرعة، أو حساب عنوان، أو زمن؛ علاج كل صنف مختلف.",
            "ومشروع شركة ختامي يجمع الكورس: تجزئة VLANs وتوجيه بينها، وDHCP وDNS، وNAT، وقوائم وصول، وSSH وAAA، ولاسلكي مفصول، وأتمتة قراءة. ازرع أعطالًا وشخّصها بطبقات بزمن مقاس؛ مهارة تشخيص تحت ضغط هي ما يختبره الامتحان والعمل معًا. وانتبه لإصدار الامتحان الحالي وتاريخ أي تحديث منهج من مصدر Cisco الرسمي عند التسجيل، فمناهج الشبكات تتطور وخطتك يجب أن تطابق نسختك. ادخل الامتحان بخطة زمن لكل سؤال وعلامة مراجعة، لا بأمل.",
          ],
          en: [
            "Readiness for exam 200-301 is measured by timed simulation under real conditions with separate domain scores, not a feeling of familiarity from rereading. The code tracks domain scores across attempts; a persistently weak domain like automation at sixty percent directs your next week, while restudying comfortable strong domains wastes time. Review every mistake by class: missing knowledge, hasty question reading, addressing arithmetic, or time; each class has a different cure.",
            "A capstone company project assembles the course: VLAN segmentation with inter-VLAN routing, DHCP and DNS, NAT, access lists, SSH and AAA, separated wireless, and read automation. Plant faults and diagnose them by layers with measured time; diagnosis skill under pressure is what exam and work both test. Mind the current exam version and any blueprint update date from Cisco's official source when registering, because network curricula evolve and your plan must match your version. Enter the exam with a time plan per question and a review flag, not hope.",
          ],
        },
        code: {
          language: "python",
          snippet: "domains = {\"fundamentals\": 88, \"access\": 82, \"connectivity\": 79,\n           \"services\": 84, \"security\": 76, \"automation\": 61}\nfor name, score in sorted(domains.items(), key=lambda kv: kv[1]):\n    flag = \"  <-- study next\" if score < 75 else \"\"\n    print(f\"{name:14s} {score}%{flag}\")\nprint(\"average:\", round(sum(domains.values())/len(domains), 1))",
          explanation: {
            ar: "درجات المجالات المنفصلة توجه الدراسة لأضعف مجال بدل متوسط عام مريح يخفي ثغرة أتمتة واضحة.",
            en: "Separate domain scores direct study to the weakest domain instead of a comfortable overall average hiding a clear automation gap.",
          },
          expectedOutput: "automation     61%  <-- study next\nsecurity       76%\nconnectivity   79%\naccess         82%\nservices       84%\nfundamentals   88%\naverage: 78.3",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا اختبار فشل",
          en: "Mistake: project no failure test",
        },
        body: {
          ar: "تكرار أمل لا مثبت سقوط رابط/جهاز.",
          en: "Redundancy hope unproven link/device fall.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة عشوائية بلا أخطاء مصنفة",
          en: "Mistake: random review unclassified errors",
        },
        body: {
          ar: "وقت يضيع قوي مجال ويترك ضعيفًا.",
          en: "Time wasted strong domain weak left.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: محتوى جديد ليلة امتحان",
          en: "Mistake: new content exam night",
        },
        body: {
          ar: "إرهاق وخلط بدل تثبيت ونوم.",
          en: "Exhaustion/confusion vs consolidation/sleep.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفذ سلّم التقييم ختاميًا",
          en: "Exercise: execute capstone rubric",
        },
        prompt: {
          ar: "قدم خطة مشروعك: طوبولوجيا وعنونة وVLAN وسياسات ومراحل تنفيذ واختبارات فشل/هجوم وأدلة سلّم التقييم 100. وثيقة مختصرة قابلة تنفيذ مختبر.",
          en: "Present project plan topology/addressing/VLAN/policies/implementation stages/failure-attack tests/100-rubric evidence. Concise lab-executable document.",
        },
        requirements: {
          ar: ["تكرار وأمن وخدمات مذكورة.", "اختبار سماح ورفض وسقوط."],
          en: [
            "Redundancy/security/services stated.",
            "Permit/deny/failure tests.",
          ],
        },
        hint: {
          ar: "سلّم التقييم درس خريطة خطة حرفيًا.",
          en: "Lesson rubric literal plan map.",
        },
        solution: {
          language: "text",
          code: "Design doc VLSM/IPv6/VLAN/policy -> staged build units\nVerify traffic/permit/deny -> fail link/device/HSRP/OSPF tests\nSecurity attack sims -> monitoring/backup/automation evidence -> rubric review",
          explanation: {
            ar: "خطة ختامية مراحل أدلة اختبار فشل.",
            en: "Capstone staged evidence failure-test plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة أسبوعي امتحان",
          en: "Exercise: two-week exam plan",
        },
        prompt: {
          ar: "محاكاة أخطاء: عنونة 40% وOSPF ‏30% وACL ‏20% وباقي 10%. خطة أسبوعين أيام ومختبرات ومحاكاة ومعيار جاهزية قرار حجز.",
          en: "Simulation errors addressing 40% OSPF 30% ACL 20% rest 10%. Two-week days/labs/simulations/readiness booking criterion.",
        },
        requirements: {
          ar: ["أضعف مجالان أولوية وقت.", "محاكاة موقوتة أخيرة ومعيار."],
          en: [
            "Weakest two domains time priority.",
            "Final timed simulation criterion.",
          ],
        },
        hint: {
          ar: "حسابات يومية ومختبر OSPF/ACL سيناريو.",
          en: "Daily calculations OSPF/ACL scenario labs.",
        },
        solution: {
          language: "text",
          code: "Days1-4 subnetting drills + OSPF labs; Days5-7 ACL scenarios + mixed quiz\nWeek2 timed sims error log weakest review; final sim target stable pass margin\nBook official exam only after two timed passes + lab fault hunt clean",
          explanation: {
            ar: "خطة أخطاء مصنفة معيار حجز مثبت.",
            en: "Classified-error plan proven booking criterion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ختامي شبكة كاملة تكرار أمن خدمات أتمتة سلّم التقييم.",
      "اختبار فشل وهجوم إثبات تصميم لا أمل.",
      "جاهزية محاكاة موقوتة أخطاء مصنفة مجالات.",
      "منهج عطل أثر طبقة فرضية فحص إصلاح تحقق.",
      "CCNP ومهنة محفظة مختبرات خطوة تالية.",
    ],
    takeawaysEn: [
      "Capstone complete network redundancy/security/services/automation rubric.",
      "Failure/attack tests prove design not hope.",
      "Readiness timed simulation domain-classified errors.",
      "Fault method symptom/layer/hypothesis/check/fix/verify.",
      "CCNP/career lab portfolio next step.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي متكامل سلّم التقييم تقييم.",
          en: "Integrated capstone assessment rubric.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم التقييم معايير نقاط أدلة تقييم.",
          en: "Criteria points evidence assessment rubric.",
        },
      },
      {
        term: "Planted Fault",
        definition: {
          ar: "عطل مزروع محاكاة تشخيص مختبر.",
          en: "Planted simulated lab diagnosis fault.",
        },
      },
      {
        term: "Exam Readiness",
        definition: {
          ar: "جاهزية امتحان محاكاة أخطاء مصنفة.",
          en: "Timed simulation classified-error readiness.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "محفظة مختبرات موثقة دليل مهنة.",
          en: "Documented lab portfolio career evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA capstone\n! Design -> staged build -> verify -> fail/attack tests -> rubric\nshow ip route\nshow spanning-tree\nshow standby brief",
    quiz: [
      {
        questionAr: "سلّم التقييم ختامي أثقل معيارين غالبًا:",
        questionEn: "Capstone heaviest two criteria usually:",
        optionsAr: ["توجيه وأمن", "توثيق فقط", "لون طوبولوجيا", "سرعة كتابة"],
        optionsEn: [
          "Routing and security",
          "Documentation only",
          "Topology color",
          "Typing speed",
        ],
        answer: 0,
        explanationAr: "OSPF/HSRP وأمن قلب CCNA عملي.",
        explanationEn: "OSPF/HSRP/security practical CCNA core.",
      },
      {
        questionAr: "تكرار مثبت يكون بـ:",
        questionEn: "Redundancy proven by:",
        optionsAr: [
          "رسم جميل",
          "اختبار سقوط رابط/جهاز محاكاة",
          "أوامر كثيرة",
          "VLAN كثيرة",
        ],
        optionsEn: [
          "Pretty drawing",
          "Simulated link/device failure test",
          "Many commands",
          "Many VLANs",
        ],
        answer: 1,
        explanationAr: "فشل مختبر إثبات لا أمل.",
        explanationEn: "Tested failure proof not hope.",
      },
      {
        questionAr: "مراجعة امتحان فعالة تبدأ:",
        questionEn: "Effective exam review starts:",
        optionsAr: [
          "إعادة عشوائية كاملة",
          "محتوى جديد ليلة",
          "محاكاة موقوتة أخطاء مصنفة مجالات",
          "حفظ تعريفات فقط",
        ],
        optionsEn: [
          "Random full repeat",
          "New content night",
          "Timed simulation domain-classified errors",
          "Definitions only",
        ],
        answer: 2,
        explanationAr: "أضعف مجال وزن وأثر أولًا.",
        explanationEn: "Weakest domain weight/impact first.",
      },
      {
        questionAr: "شهادة إتمام سند تعني:",
        questionEn: "Sanad completion certificate means:",
        optionsAr: [
          "شهادة Cisco رسمية",
          "وظيفة مضمونة",
          "إعفاء 200-301",
          "إتمام كورس سند وامتحان رسمي مستقل",
        ],
        optionsEn: [
          "Official Cisco certification",
          "Guaranteed job",
          "200-301 exemption",
          "Sanad course completion official exam independent",
        ],
        answer: 3,
        explanationAr: "رسمي حجز وهوية ورسوم مستقلة.",
        explanationEn: "Official booking/identity/fees independent.",
      },
    ],
  },
];
