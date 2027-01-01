import type { CourseLesson } from "@/data/course-types";

export const webSecurityUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "security-testing-sast-dast",
    titleAr:
      "الاختبار الأمني (Security Testing: SAST & DAST): SAST وDAST وSCA واختبارات تفويض وفازينغ منضبط",
    titleEn:
      "Security testing: SAST, DAST, SCA, authorization tests, and disciplined fuzzing",
    summaryAr:
      "أمن بلا اختبار أمنية: اختبارات وحدة وتكامل لضوابطك، تحليل ثابت SAST يفحص كودًا، فحص ديناميكي DAST يفحص تطبيقًا يعمل في مختبر، SCA لتبعيات، فازينغ لمدخلات وAPI، واختبار اختراق مصرح بنطاق مكتوب عند نضج. نبني هرم اختبار أمني في CI ببوابات خطورة وإيجابيات كاذبة مدارة، دون تجريب على أنظمة غيرك أبدًا.",
    summaryEn:
      "Security without testing is wishful thinking: unit and integration tests for your controls, static analysis (SAST) examining code, dynamic scanning (DAST) examining a running app in a lab, SCA for dependencies, fuzzing for inputs and APIs, and authorized penetration testing with written scope at maturity. We build a security testing pyramid in CI with severity gates and managed false positives, never experimenting on others' systems.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-web-security-testing-guide/",
    prerequisitesAr: [
      "ضوابط الكورس كلها: تفويض وحقن وXSS وCSRF وSSRF ورفع.",
      "CI واختبارات آلية أساسيات من مسار التطوير.",
      "اختبار على تطبيقك ومختبرك أو نطاق مصرح مكتوب فقط.",
    ],
    prerequisitesEn: [
      "All course controls: authorization, injection, XSS, CSRF, SSRF, upload.",
      "CI and automated testing basics from the development track.",
      "Testing only your app, your lab, or a written authorized scope.",
    ],
    objectivesAr: [
      "بناء هرم اختبار أمني: وحدة وتكامل وSAST وDAST وSCA وفازينغ.",
      "كتابة اختبارات ضوابط: حسابين وتفويض وحقن شكلي وCSRF وحدود.",
      "ضبط بوابات CI بخطورة وإدارة إيجابيات كاذبة باستثناءات منتهية.",
      "فازينغ مدخلات وAPI في مختبر بحدود موارد ومراقبة انهيار.",
      "تخطيط اختبار اختراق مصرح بنطاق وقواعد اشتباك وتقرير إصلاح.",
    ],
    objectivesEn: [
      "Build a security testing pyramid: unit, integration, SAST, DAST, SCA, and fuzzing.",
      "Write control tests: two-account authorization, shape injection, CSRF, and limits.",
      "Set CI severity gates and manage false positives with expiring exceptions.",
      "Fuzz inputs and APIs in a lab with resource bounds and crash monitoring.",
      "Plan authorized penetration testing with scope, rules of engagement, and remediation reporting.",
    ],
    explanationAr: [
      "قاعدة هرم الاختبار اختبارات ضوابطك أنت: وحدة لتحقق وترميز وسياسات تفويض، تكامل بحسابين لطلب كائن الغير ومسارات إدارة وحقول زائدة، واختبارات حدود معدل ورفع وSSRF وجهات مرفوضة في مختبر. هذه الاختبارات تفهم قصد منتجك ومنطق أعماله ما لا تفهمه أدوات عامة، وتحرس كل ضابط من عودة صامتة مع ميزة جديدة.",
      "SAST تحليل ثابت يفحص كودًا دون تشغيل بحثًا عن أنماط خطرة: دمج استعلامات، مصارف DOM بلا ترميز، أسرار مضمنة، إعدادات ضعيفة. قوته مبكر وسريع في CI، وحدوده إيجابيات كاذبة وعمى عن منطق أعمال وتفويض سياقي. DAST فحص ديناميكي يطلب تطبيقًا يعمل في بيئة اختبار كمهاجم شكلي: ترويسات وكوكيز وحقن وانعكاس ومسارات مكشوفة. قوته رؤية خارجية واقعية، وحدوده تغطية مسارات مصادقة ومنطق عميق. يكملان ولا يستبدلان اختبارات ضوابطك.",
      "SCA يفحص تبعيات لثغرات معروفة وتراخيص كما في درس سلسلة الإمداد، وفازينغ يغذي مدخلات وAPI ببيانات مشوهة وحدية وطويلة وعشوائية منظمة بحثًا عن انهيار أو قبول خطير أو تسريب خطأ، في مختبر بحدود موارد ومراقبة. فازينغ مخططات API يتحقق أن خادمك يرفض أشكالًا خارج العقد بأمان لا ينهار ولا يقبل جزئيًا.",
      "بوابات CI بخطورة معلنة: نتائج حرجة وعالية موثوقة توقف دمجًا، متوسطة بمواعيد إصلاح، وإيجابيات كاذبة باستثناء موثق بمالك وسبب وانتهاء يراجع لا ينسى. اختبار اختراق بشري مصرح عند نضج أو قبل إطلاق حساس: نطاق مكتوب بأنظمة وحسابات وأوقات وقواعد اشتباك وحظر إجراءات مدمرة، تقرير بخطورة وأدلة وإصلاح، وإعادة اختبار بعد إصلاح. بلا إذن مكتوب لا اختبار على نظام غيرك مهما حسنت نية.",
    ],
    explanationEn: [
      "The testing pyramid's base is tests of your own controls: unit tests for validation, encoding, and authorization policies; integration with two accounts requesting another's object, admin paths, and extra fields; rate-limit, upload, and SSRF rejected-destination tests in a lab. These tests understand product intent and business logic as generic tools cannot, guarding every control against silent regression with new features.",
      "SAST is static analysis examining code without running it, hunting dangerous patterns: query concatenation, unencoded DOM sinks, embedded secrets, weak settings. Its strength is early and fast in CI; limits are false positives and blindness to business logic and contextual authorization. DAST is dynamic scanning requesting a running app in a test environment as a shape attacker: headers, cookies, injection, reflection, exposed paths. Its strength is realistic outside view; limits are authenticated-path and deep-logic coverage. They complement, never replace, your control tests.",
      "SCA scans dependencies for known flaws and licenses as in the supply-chain lesson; fuzzing feeds inputs and APIs malformed, boundary, long, and structured-random data hunting crashes, dangerous acceptance, or error leakage, in a lab with resource bounds and monitoring. API schema fuzzing verifies your server safely rejects out-of-contract shapes without crashing or partial acceptance.",
      "CI gates with declared severity: reliable critical and high findings stop merges, medium with fix deadlines, false positives via documented exceptions with owner, reason, and reviewed expiry. Human authorized penetration testing at maturity or before sensitive launch: written scope of systems, accounts, times, rules of engagement, and prohibited destructive actions; report with severity, evidence, and remediation; retest after fixes. Without written permission, no testing on others' systems however good the intent.",
    ],
    sections: [
      {
        title: {
          ar: "اختبارات ضوابط في CI: حسابان وحدود وأشكال عدائية",
          en: "Control tests in CI: two accounts, limits, hostile shapes",
        },
        paragraphs: {
          ar: [
            "مجموعة اختبار أمني ثابتة ترافق كل ميزة: تفويض كائن ووظيفة، تعيين جماعي، CSRF بلا رمز، مدخلات حدية وعدائية الشكل تعامل بيانات، رفع أنواع مرفوضة، SSRF وجهات خاصة مرفوضة بمحاكاة، وحدود معدل. بيئة اختبار ببيانات افتراضية وحسابات مخصصة.",
            "اختبار يفشل عند كسر ضابط رسالة واضحة باسم خطر لا مجرد حالة HTTP، حتى يفهم مطور جديد لماذا لا يحذف الاختبار لينجح البناء.",
          ],
          en: [
            "A standing security test suite accompanying every feature: object and function authorization, mass assignment, CSRF without token, boundary and hostile-shaped inputs treated as data, rejected upload types, SSRF private destinations rejected via mocks, and rate limits. Test environment with fictional data and dedicated accounts.",
            "A test failing on a broken control with a clear risk-named message, not just an HTTP status, so new developers understand why not to delete the test to pass the build.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\nclass FakeClient:\n    def get(self, path, params=None):\n        if path == \"/search\": return SimpleNamespace(status_code=200, text=\"no results\")\n        return SimpleNamespace(status_code=404, text=\"\")\n    def post(self, path, data): return SimpleNamespace(status_code=403)\n# رسم اختبارات ضابط أمان (بيانات مختبر، حسابان)\ndef test_other_users_object_denied(client_a, order_of_b):\n    assert client_a.get(f'/orders/{order_of_b.id}').status_code in (403, 404)\ndef test_csrf_token_required(client_a):\n    assert client_a.post('/settings/email', data={'email':'x@y.io'}).status_code == 403\ndef test_hostile_shaped_search_is_data(client_a):\n    r = client_a.get('/search', params={'q': \"' OR '1'='1\"})\n    assert r.status_code == 200 and 'all users' not in r.text\nclient = FakeClient()\ntest_other_users_object_denied(client, SimpleNamespace(id=7))\ntest_csrf_token_required(client)\ntest_hostile_shaped_search_is_data(client)\nprint(\"403/404 denied as expected\")",
          explanation: {
            ar: "اختبارات ضوابط بأسماء مخاطر تحرس إصدارات قادمة.",
            en: "Risk-named control tests guarding future releases.",
          },
          expectedOutput: "403/404 denied as expected",
        },
        table: {
          title: {
            ar: "قرار: طبقة اختبار وما تصيده وحدودها",
            en: "Decision: testing layer, what it catches, and its limits",
          },
          headers: {
            ar: ["الطبقة", "تصيد", "حدودها"],
            en: ["Layer", "Catches", "Limits"],
          },
          rows: [
            {
              cellsAr: [
                "اختبارات ضوابط",
                "تفويض ومنطق أعمال وحدود منتجك",
                "تغطية ما كتبته فقط",
              ],
              cellsEn: [
                "Control tests",
                "Authorization, business logic, product limits",
                "Only what you wrote",
              ],
            },
            {
              cellsAr: [
                "SAST",
                "أنماط كود خطرة مبكرًا",
                "إيجابيات كاذبة وعمى سياق",
              ],
              cellsEn: [
                "SAST",
                "Dangerous code patterns early",
                "False positives, context blindness",
              ],
            },
            {
              cellsAr: [
                "DAST",
                "رؤية خارجية وترويسات وانعكاس",
                "مسارات مصادقة ومنطق عميق",
              ],
              cellsEn: [
                "DAST",
                "Outside view, headers, reflection",
                "Authenticated paths, deep logic",
              ],
            },
            {
              cellsAr: [
                "اختبار اختراق مصرح",
                "سلاسل عيوب ومنطق بشري",
                "كلفة ونطاق ولقطة زمنية",
              ],
              cellsEn: [
                "Authorized pentest",
                "Flaw chains, human logic",
                "Cost, scope, point in time",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مدخل عدائي الشكل في اختبار مختبرك دفاع لا هجوم",
            en: "Note: hostile-shaped input in your lab test is defense, not attack",
          },
          body: {
            ar: "السياق إذن وملكية وبيانات افتراضية؛ بلا إذن على نظام غيرك لا تجريب أبدًا.",
            en: "Context is permission, ownership, and fictional data; without permission on others' systems, never experiment.",
          },
        },
      },
      {
        title: {
          ar: "SAST وDAST وSCA ببوابات خطورة وإيجابيات مدارة",
          en: "SAST, DAST, and SCA with severity gates and managed false positives",
        },
        paragraphs: {
          ar: [
            "SAST سريع على كل تغيير، SCA على تبعيات وجدولة، DAST على بيئة اختبار بعد نشر تجريبي بحسابات مخصصة ومسارات مصادقة. نتائج موحدة المكان مرتبة خطورة واستغلال وقابلية وصول، وبوابات توقف حرجًا وعاليًا موثوقًا.",
            "إيجابية كاذبة تستثنى بتوثيق سبب ومالك وانتهاء ومراجعة دورية؛ استثناء دائم صامت ثغرة مستقبلية مقنعة.",
          ],
          en: [
            "Fast SAST on every change, SCA on dependencies and schedule, DAST on a test environment after staging deployment with dedicated accounts and authenticated paths. Findings unified in one place ordered by severity, exploitation, and reachability, gates stopping reliable critical and high.",
            "False positives are excepted with documented reason, owner, expiry, and periodic review; a silent permanent exception is a disguised future flaw.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nCI security gates:\n- Unit/integration control tests: must pass\n- SAST: critical/high reliable findings block merge\n- SCA: exploited/high dependencies block by deadline policy\n- DAST on staging: headers/cookies/injection shapes, authenticated paths\n- Exceptions: owner + reason + expiry, reviewed monthly\nEOF",
          explanation: {
            ar: "بوابات خطورة معلنة لا تقارير فحص مهملة.",
            en: "Declared severity gates, not neglected scan reports.",
          },
          expectedOutput: "critical/high block merge",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فحص بلا بوابة ولا مواعيد إصلاح زخرفة",
            en: "Warning: scanning without gates or fix deadlines is decoration",
          },
          body: {
            ar: "تقارير متراكمة بلا قرار تمنح شعور أمان كاذبًا؛ بوابة وموعد ومالك لكل نتيجة.",
            en: "Accumulating reports without decisions give false safety; gate, deadline, and owner per finding.",
          },
        },
      },
      {
        title: {
          ar: "فازينغ واختبار اختراق مصرح بنطاق مكتوب",
          en: "Fuzzing and authorized penetration testing with written scope",
        },
        paragraphs: {
          ar: [
            "فازينغ API بمخطط عقد: أنواع خاطئة وحقول زائدة وقيم حدية وسلاسل طويلة وتداخل عميق، بمراقبة انهيار وأخطاء مفصلة وقبول جزئي، في مختبر بحدود موارد وبيانات افتراضية. نتائج تصنف عيوب تحقق أو متانة وتصلح باختبارات رجوع.",
            "اختبار اختراق بشري بنطاق مكتوب: أنظمة وحسابات وأوقات وإجراءات محظورة وقناة طوارئ وتقرير أدلة وإصلاح وإعادة اختبار. قيمة البشر منطق أعمال وسلاسل عيوب لا تراها أدوات منفردة.",
          ],
          en: [
            "API fuzzing by contract schema: wrong types, extra fields, boundary values, long strings, deep nesting, monitoring crashes, verbose errors, and partial acceptance, in a lab with resource bounds and fictional data. Findings classify as validation or robustness flaws fixed with regression tests.",
            "Human penetration testing with written scope: systems, accounts, times, prohibited actions, emergency channel, evidence report, remediation, and retest. Human value is business logic and flaw chains single tools miss.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > pentest-scope.txt <<'EOF'\nScope: staging app + dedicated test accounts only\nWindow: agreed dates/hours; emergency contact named\nProhibited: destructive actions, real user data, third-party systems\nDeliverable: severity + evidence + remediation + retest\nRule: no written authorization = no testing\nEOF\ncat pentest-scope.txt",
          explanation: {
            ar: "نطاق مكتوب يحمي مختبرًا ومالكًا وبيانات مستخدمين.",
            en: "Written scope protecting tester, owner, and user data.",
          },
          expectedOutput: "no authorization = no testing",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد اختبار إصلاحات اختبار اختراق دائمًا",
            en: "Tip: always retest penetration-test fixes",
          },
          body: {
            ar: "إصلاح بلا إعادة اختبار افتراض؛ إغلاق موثق بأدلة ينهي دورة النتيجة.",
            en: "A fix without retest is an assumption; documented closure with evidence ends the finding cycle.",
          },
        },
      },
      {
        title: {
          ar: "أدوات ملموسة: Burp Suite وOWASP ZAP وSemgrep وTrivy على مختبر محلي",
          en: "Concrete tools: Burp Suite, OWASP ZAP, Semgrep, and Trivy on a local lab",
        },
        paragraphs: {
          ar: [
            "Burp Suite (نسخته المجتمعية Community مجانية) وOWASP ZAP (مجاني مفتوح المصدر) وسيطان (Proxy) يجلسان بين متصفحك وتطبيقك: يريان كل طلب واستجابة، ويتيحان إيقاف الطلب وتعديله وإعادة إرساله. سير عمل سهل خطوة خطوة على تطبيق تدريب محلي مثل OWASP Juice Shop أو DVWA يعمل على جهازك: شغّل التطبيق محليًا، واضبط متصفحًا منفصلًا للمختبر على وسيط 127.0.0.1 منفذ 8080، وحدّد النطاق (Scope) على localhost فقط حتى لا يلمس الوسيط أي موقع آخر، ثم تصفح التطبيق بحسابَي اختبار تصنعهما أنت، وأعد إرسال طلب «عرض فاتورتي» من الحساب الأول برقم فاتورة الحساب الثاني داخل مختبرك: الاستجابة الصحيحة رفض 403 أو 404، وأي نجاح يعني كسر تحكم وصول تصلحه وتعيد اختباره. مختبرات PortSwigger Web Security Academy المجانية تدربك على النمط نفسه داخل بيئاتها المصممة للتدريب.",
            "ZAP يضيف مسحًا آليًا: فحصه الأساسي (Baseline Scan) يزحف على تطبيقك المحلي ويفحص الترويسات والكوكيز دون هجوم نشط، وهو بداية آمنة في CI؛ الفحص النشط (Active Scan) يرسل مدخلات عدائية الشكل فلا يوجه إلا لتطبيق تملكه أو مختبر مصرح. وعلى جانب الكود: Semgrep وCodeQL أداتا SAST تبحثان في شيفرتك عن أنماط خطرة، وDependabot وTrivy أداتا SCA تفحصان مكتباتك وصور حاوياتك ضد ثغرات معروفة. الماسح يقترح والإنسان يحقق: كل نتيجة تُقرأ في سياقها وتُصلح من جذرها أو تُستثنى بموعد وسبب مكتوبين.",
            "اقرأ مخرجات curl سطرًا سطرًا: ‏HTTP/1.1 200 OK يعني الخادم رد بنجاح. ‏Content-Security-Policy ترويسة تخبر المتصفح من أين يسمح بتحميل السكربتات، وقيمتها هنا default-src 'self' تعني «من موقعي فقط». ‏X-Content-Type-Options: nosniff تمنع المتصفح من تخمين نوع الملف خلاف ما أعلنه الخادم. ‏Set-Cookie تحمل HttpOnly فلا يقرؤها JavaScript، وSameSite=Lax فلا ترسل مع أغلب الطلبات القادمة من مواقع أخرى. غياب أي سطر من هذه في تطبيقك قائمة إصلاح فورية تبدأ بها قبل أي مسح عميق.",
          ],
          en: [
            "Burp Suite (its Community edition is free) and OWASP ZAP (free and open source) are proxies that sit between your browser and your app: they show every request and response and let you pause a request, modify it, and resend it. An easy step-by-step workflow on a local training app such as OWASP Juice Shop or DVWA running on your machine: start the app locally, point a separate lab browser at the proxy 127.0.0.1 port 8080, set the scope to localhost only so the proxy touches no other site, browse the app with two test accounts you create, then resend the first account's 'view my invoice' request with the second account's invoice number inside your lab: the correct response is a 403 or 404 refusal, and any success is broken access control to fix and retest. PortSwigger's free Web Security Academy labs train the same pattern inside environments built for training.",
            "ZAP adds automated scanning: its baseline scan crawls your local app and checks headers and cookies without active attack, a safe CI starting point; its active scan sends hostile-shaped inputs, so aim it only at an app you own or an authorized lab. On the code side, Semgrep and CodeQL are SAST tools searching your code for dangerous patterns, and Dependabot and Trivy are SCA tools checking your libraries and container images against known flaws. The scanner proposes and the human verifies: every finding is read in context and fixed at its root or excepted with a written reason and expiry date.",
            "Read the curl output line by line: HTTP/1.1 200 OK means the server answered successfully. Content-Security-Policy tells the browser where scripts may load from, and default-src 'self' here means 'from my site only'. X-Content-Type-Options: nosniff stops the browser guessing a file type different from what the server declared. Set-Cookie carries HttpOnly so JavaScript cannot read it, and SameSite=Lax so it is not sent with most cross-site requests. Any of these lines missing from your app is an immediate fix list to start with before any deep scan.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تطبيقك أو مختبرك المحلي فقط\ncurl -sI http://localhost:3000",
          explanation: {
            ar: "‏curl أداة طلبات HTTP من الطرفية، و-s تعني صامت بلا شريط تقدم، و-I تعني «الترويسات فقط دون جسم الصفحة»، والعنوان تطبيقك المحلي على المنفذ 3000. بداية سهلة قبل فتح Burp أو ZAP.",
            en: "curl makes HTTP requests from the terminal, -s means silent with no progress bar, -I means 'headers only, no page body', and the address is your local app on port 3000. An easy start before opening Burp or ZAP.",
          },
          expectedOutput:
            "HTTP/1.1 200 OK\nContent-Security-Policy: default-src 'self'\nX-Content-Type-Options: nosniff\nSet-Cookie: session=abc123; HttpOnly; SameSite=Lax; Path=/",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: النطاق المكتوب قبل أي فحص نشط",
            en: "Security: written scope before any active scan",
          },
          body: {
            ar: "الفحص النشط وإعادة إرسال الطلبات المعدلة اختبار اختراق، لا فضولًا بريئًا: لا يوجه إلا لتطبيق تملكه، أو مختبر تدريب مصمم لذلك، أو نطاق مكتوب مصرح بحدود ومواعيد. حدّد Scope في Burp وZAP على هدفك المختبري قبل أول طلب.",
            en: "Active scanning and resending modified requests are penetration testing, not innocent curiosity: aim them only at an app you own, a training lab built for it, or a written authorized scope with boundaries and times. Set the scope in Burp and ZAP to your lab target before the first request.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على ماسح واحد كشهادة أمان",
          en: "Mistake: relying on one scanner as a security certificate",
        },
        body: {
          ar: "كل طبقة عمياء عن شيء؛ هرم اختبار بضوابط بشرية ومنطق منتج.",
          en: "Every layer is blind to something; a testing pyramid with human controls and product logic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناءات فحص دائمة صامتة",
          en: "Mistake: silent permanent scan exceptions",
        },
        body: {
          ar: "استثناء بمالك وسبب وانتهاء ومراجعة أو يصبح ثغرة مقنعة.",
          en: "Exceptions with owner, reason, expiry, and review or they become disguised flaws.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اختبار نظام غيرك بلا إذن مكتوب",
          en: "Mistake: testing others' systems without written permission",
        },
        body: {
          ar: "نية حسنة لا تصنع إذنًا؛ مختبرك أو نطاق مصرح مكتوب فقط.",
          en: "Good intent does not create permission; your lab or written authorized scope only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هرم اختبار أمني لتطبيق متجر",
          en: "Exercise: security testing pyramid for a store app",
        },
        prompt: {
          ar: "صمم طبقات اختبار وبوابات CI ومواعيد إصلاح واستثناءات، باختبارات ضوابط لتفويض ودفع وكوبون ورفع وSSRF.",
          en: "Design testing layers, CI gates, fix deadlines, and exceptions, with control tests for authorization, payment, coupons, upload, and SSRF.",
        },
        requirements: {
          ar: ["طبقة لكل عائلة خطر رئيسة.", "بوابات خطورة واستثناءات منتهية."],
          en: [
            "A layer per major risk family.",
            "Severity gates and expiring exceptions.",
          ],
        },
        hint: {
          ar: "اختبارات منطق أعمالك قاعدة هرم لا ملحق أدوات.",
          en: "Your business-logic tests are the pyramid base, not a tool accessory.",
        },
        solution: {
          language: "bash",
          code: "cat > security-testing-pyramid.txt <<'EOF'\nBase: unit/integration control tests (authz, payment, coupon, upload)\nCI: SAST + SCA gates critical/high; DAST on staging authenticated\nWeekly: dependency rescan; monthly: exception review\nPre-launch sensitive: authorized pentest + retest\nEOF\ncat security-testing-pyramid.txt",
          explanation: {
            ar: "هرم اختبار ببوابات وإيقاع مراجعة معلن.",
            en: "A testing pyramid with declared gates and review rhythm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة فازينغ API مختبرية",
          en: "Exercise: lab API fuzzing plan",
        },
        prompt: {
          ar: "خطط فازينغ مخطط API في مختبر: مدخلات وحدود موارد ومراقبة وتصنيف نتائج واختبارات رجوع، ببيانات افتراضية فقط.",
          en: "Plan API schema fuzzing in a lab: inputs, resource bounds, monitoring, finding classification, and regression tests, fictional data only.",
        },
        requirements: {
          ar: [
            "أشكال مدخلات خارج عقد متنوعة.",
            "حدود موارد تمنع استنزاف مختبر مشترك.",
          ],
          en: [
            "Diverse out-of-contract input shapes.",
            "Resource bounds preventing shared-lab exhaustion.",
          ],
        },
        hint: {
          ar: "انهيار أو خطأ مفصل أو قبول جزئي نتائج تصنف وتصلح.",
          en: "Crash, verbose error, or partial acceptance are classified and fixed findings.",
        },
        solution: {
          language: "bash",
          code: "cat > api-fuzz-plan.txt <<'EOF'\nTarget: lab API + fictional data + dedicated accounts\nInputs: wrong types, extra fields, boundaries, long/deep payloads\nBounds: rate, duration, resource caps, crash monitoring\nClassify: validation / robustness / info-leak; regression test each fix\nEOF\ncat api-fuzz-plan.txt",
          explanation: {
            ar: "فازينغ منضبط بمختبر وحدود وتصنيف نتائج.",
            en: "Disciplined fuzzing with lab, bounds, and finding classification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبارات ضوابطك قاعدة هرم تفهم منطق منتجك.",
      "SAST وDAST وSCA طبقات مكملة بعمى معروف لكل.",
      "بوابات خطورة ومواعيد إصلاح واستثناءات منتهية.",
      "فازينغ مختبري بحدود يصيد متانة وتحققًا.",
      "لا اختبار بلا إذن مكتوب على نظام غيرك أبدًا.",
    ],
    takeawaysEn: [
      "Your control tests are the pyramid base understanding product logic.",
      "SAST, DAST, and SCA are complementary layers with known blindness each.",
      "Severity gates, fix deadlines, and expiring exceptions.",
      "Bounded lab fuzzing catches robustness and validation flaws.",
      "Never test others' systems without written permission.",
    ],
    glossary: [
      {
        term: "الاختبار الأمني الثابت (SAST)",
        definition: {
          ar: "تحليل أمني ثابت لكود دون تشغيل.",
          en: "Static application security testing without running code.",
        },
      },
      {
        term: "الاختبار الأمني الديناميكي (DAST)",
        definition: {
          ar: "فحص أمني ديناميكي لتطبيق يعمل.",
          en: "Dynamic application security testing of a running app.",
        },
      },
      {
        term: "الاختبار بالمدخلات المشوهة (Fuzzing)",
        definition: {
          ar: "تغذية مدخلات مشوهة وحدية بحثًا عن عيوب.",
          en: "Feeding malformed and boundary inputs hunting flaws.",
        },
      },
      {
        term: "الإيجابية الكاذبة (False positive)",
        definition: {
          ar: "إيجابية كاذبة: إنذار فحص بلا عيب حقيقي.",
          en: "Scanner alarm without a real flaw.",
        },
      },
      {
        term: "قواعد الاشتباك (Rules of engagement)",
        definition: {
          ar: "قواعد اشتباك نطاق اختبار مصرح وحدوده.",
          en: "Authorized testing scope and its bounds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# هرم اختبار\nlayers=['control tests','SAST','SCA','DAST','fuzzing','authorized pentest']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr:
          "ماسح DAST نظيف لكن مستخدمًا يقرأ طلبات غيره بتغيير معرف. الدرس؟",
        questionEn:
          "DAST scan is clean but a user reads others' orders by changing IDs. Lesson?",
        optionsAr: [
          "تفويض كائن ومنطق منتج يحتاج اختبارات ضوابط حسابين",
          "DAST كافٍ",
          "زد فحص ترويسات",
          "احذف مسار طلبات",
        ],
        optionsEn: [
          "Object authorization and product logic need two-account control tests",
          "DAST suffices",
          "More header scanning",
          "Delete the orders path",
        ],
        answer: 0,
        explanationAr: "أدوات عامة عمياء عن قصد منتجك وتفويضه السياقي.",
        explanationEn:
          "Generic tools are blind to product intent and contextual authorization.",
      },
      {
        questionAr: "نتائج SAST حرجة متراكمة بلا بوابة دمج ولا مواعيد. الحكم؟",
        questionEn:
          "Critical SAST findings accumulating without merge gates or deadlines. Verdict?",
        optionsAr: [
          "فحص ناجح",
          "زخرفة أمان؛ بوابات خطورة ومالك ومواعيد إصلاح واجبة",
          "احذف SAST",
          "زد تقارير",
        ],
        optionsEn: [
          "Successful scanning",
          "Security decoration; severity gates, owners, and fix deadlines required",
          "Delete SAST",
          "More reports",
        ],
        answer: 1,
        explanationAr: "قيمة فحص في قراراته لا في عدد تقاريره.",
        explanationEn:
          "Scanning value lies in its decisions, not report count.",
      },
      {
        questionAr:
          "فازينغ API على إنتاج ببيانات مستخدمين حقيقية بلا إذن. الحكم؟",
        questionEn:
          "API fuzzing on production with real user data without permission. Verdict?",
        optionsAr: [
          "مبادرة حسنة",
          "آمن إن كان ليلًا",
          "ممنوع؛ مختبر وبيانات افتراضية أو نطاق مصرح مكتوب فقط",
          "يحتاج سرعة أقل",
        ],
        optionsEn: [
          "Good initiative",
          "Safe at night",
          "Forbidden; lab with fictional data or written authorized scope only",
          "Needs lower speed",
        ],
        answer: 2,
        explanationAr: "إذن وملكية وبيانات افتراضية حدود اختبار أخلاقي.",
        explanationEn:
          "Permission, ownership, and fictional data bound ethical testing.",
      },
      {
        questionAr: "إصلاح نتيجة اختبار اختراق أعلن دون إعادة اختبار. الإغلاق؟",
        questionEn:
          "A pentest finding fix announced without retest. Closure status?",
        optionsAr: [
          "مغلق",
          "مغلق بمرور وقت",
          "يحتاج شعارًا",
          "افتراض غير موثق؛ إعادة اختبار بأدلة تنهي الدورة",
        ],
        optionsEn: [
          "Closed",
          "Closed by time passing",
          "Needs a logo",
          "Undocumented assumption; retest with evidence ends the cycle",
        ],
        answer: 3,
        explanationAr: "إغلاق موثق بأدلة إعادة اختبار لا إعلان إصلاح.",
        explanationEn:
          "Documented closure with retest evidence, not a fix announcement.",
      },
    ],
  },
  {
    slug: "safe-lab-responsible-disclosure",
    titleAr:
      "المختبر الآمن والإفصاح المسؤول (Safe Lab & Responsible Disclosure): تطبيقات تدريب معزولة وتقارير تصنع إصلاحًا",
    titleEn:
      "Safe labs and responsible disclosure: isolated training apps and reports that drive fixes",
    summaryAr:
      "تعلم أمن الويب عمليًا يحتاج مختبرًا آمنًا: تطبيقات تدريب مقصودة الضعف كOWASP Juice Shop وWebGoat في عزل محلي، قواعد اشتباك وأخلاقيات صارمة، توثيق ملاحظات دفاعية، وإفصاح مسؤول عند اكتشاف عيب في نظام حقيقي بنطاق ومهلة وتقرير قابل إصلاح. المهارة بلا أخلاقيات خطر، والأخلاقيات بلا مهارة نية؛ نبنيهما معًا.",
    summaryEn:
      "Learning web security hands-on needs a safe lab: intentionally vulnerable training apps like OWASP Juice Shop and WebGoat in local isolation, strict rules of engagement and ethics, defensive note-taking, and responsible disclosure when finding a flaw in a real system, with scope, timeline, and a fixable report. Skill without ethics is danger; ethics without skill is intention; we build both together.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-juice-shop/",
    prerequisitesAr: [
      "الكورس كله: ضوابط دفاعية تطبق وتختبر في مختبر.",
      "Docker أو آلة افتراضية أساسيات لعزل محلي.",
      "قاعدة لا تتغير: لا استهداف نظام بلا إذن صريح مكتوب.",
    ],
    prerequisitesEn: [
      "The whole course: defensive controls applied and tested in a lab.",
      "Docker or virtual machine basics for local isolation.",
      "Unchanging rule: never target a system without explicit written permission.",
    ],
    objectivesAr: [
      "بناء مختبر ويب معزول محليًا بتطبيقات تدريب مقصودة الضعف.",
      "وضع قواعد اشتباك شخصية: نطاق وبيانات ووقت وتوثيق دفاعي.",
      "ربط كل تمرين مختبر بضابط دفاعي واختبار رجوع في تطبيقك.",
      "كتابة تقرير عيب قابل إصلاح: أثر وخطوات إعادة إنتاج آمنة وإصلاح مقترح.",
      "تنفيذ إفصاح مسؤول بمهلة وتواصل محترف دون ابتزاز أو نشر مبكر.",
    ],
    objectivesEn: [
      "Build a locally isolated web lab with intentionally vulnerable training apps.",
      "Set personal rules of engagement: scope, data, time, and defensive documentation.",
      "Tie every lab exercise to a defensive control and regression test in your app.",
      "Write a fixable flaw report: impact, safe reproduction steps, and proposed remediation.",
      "Execute responsible disclosure with timeline and professional communication, no extortion or early publication.",
    ],
    explanationAr: [
      "تطبيقات تدريب مقصودة الضعف بيئة شرعية للتعلم العملي: OWASP Juice Shop متجر حديث بعيوب ويب مصنفة وتحديات متدرجة، وWebGoat دروس موجهة بعائلات ثغرات. تشغل محليًا في حاوية أو آلة افتراضية معزولة عن شبكتك المنزلية الحساسة، ببيانات افتراضية وحسابات مختبر، ولا تعرض على إنترنت أبدًا لأن تطبيقًا ضعيفًا مكشوفًا يصبح منصة إساءة لغيرك. حدّث صور المختبر ووثق إصداراتها كأي نظام.",
      "قواعد اشتباك شخصية مكتوبة قبل جلسة مختبر: هدف تعلم دفاعي محدد، نطاق تطبيق مختبر فقط، بيانات افتراضية، وقت محدد، توثيق ملاحظة بضابط يقابل كل عيب تراه، وإيقاف عند أي خروج عن نطاق. فضول بلا حدود يتحول بسرعة لاستهداف غير مصرح؛ انضباط مختبر يبني سمعة مهنية ومهارة قابلة توظيف وشهادات.",
      "قيمة مختبر في نقل دفاعي: كل عيب تراه في تدريب يتحول سؤالًا عن تطبيقك — هل فحص ملكية عندنا يمنع هذا الشكل؟ هل ترميزنا وCSP يغطيان؟ هل اختبار رجوع يحرس؟ — ثم ضابط أو اختبار يضاف. دفتر مختبر بعيب وآلية شكلية وضابط واختبار أثمن من قائمة تحديات منجزة بلا نقل، وهو معرض أعمال مهني يثبت تفكير مدافع.",
      "إفصاح مسؤول عند عيب حقيقي في نظام غيرك اكتشفته عرضًا أو بنطاق مصرح: توقف عند إثبات أدنى أثر بلا توسع لبيانات آخرين، وثق خطوات إعادة إنتاج آمنة وبيئة وإصدارًا، تواصل عبر قناة أمن معلنة (صفحة أمن أو security.txt أو بريد أمن) بتقرير محترف ومهلة إصلاح معقولة متفق عليها، لا ابتزاز ولا تهديد نشر ولا بيع عيب، ومتابعة مهذبة وتقدير علني بعد إصلاح بإذن. إن لم توجد قناة، تواصل عام مهذب دون تفاصيل عيب علنية تعرض مستخدمين.",
    ],
    explanationEn: [
      "Intentionally vulnerable training apps are a legitimate hands-on learning environment: OWASP Juice Shop, a modern store with classified web flaws and graduated challenges, and WebGoat, guided lessons by flaw family. Run them locally in a container or virtual machine isolated from your sensitive home network, with fictional data and lab accounts, never exposed to the internet because an exposed vulnerable app becomes an abuse platform against others. Update lab images and document versions like any system.",
      "Written personal rules of engagement before a lab session: a specific defensive learning goal, lab-app scope only, fictional data, bounded time, documenting a note with the control matching every flaw seen, and stopping at any scope exit. Unbounded curiosity quickly becomes unauthorized targeting; lab discipline builds professional reputation and employable, certifiable skill.",
      "Lab value lies in defensive transfer: every flaw seen in training becomes a question about your app—does our ownership check prevent this shape, do our encoding and CSP cover it, does a regression test guard it—then a control or test is added. A lab notebook of flaw, shape mechanism, control, and test is worth more than a completed-challenge list without transfer, and is a professional portfolio proving defender thinking.",
      "Responsible disclosure for a real flaw in others' systems found incidentally or within authorized scope: stop at minimal-impact proof without expanding into others' data, document safe reproduction steps, environment, and version, contact via a declared security channel (security page, security.txt, or security email) with a professional report and reasonable agreed fix timeline, no extortion, publication threats, or flaw selling, polite follow-up, and public credit after fixing with permission. If no channel exists, polite general contact without public flaw details endangering users.",
    ],
    sections: [
      {
        title: {
          ar: "مختبر معزول محليًا لا يلمس إنترنت ولا شبكة حساسة",
          en: "Locally isolated lab touching neither internet nor sensitive network",
        },
        paragraphs: {
          ar: [
            "حاوية أو آلة افتراضية بمنفذ محلي فقط، شبكة معزولة أو مضيف فقط، بيانات وحسابات افتراضية، لقطات قبل تجارب، وإيقاف مختبر بعد جلسة. تطبيق ضعيف مقصودًا على إنترنت إهمال يعرّضك وغيرك لإساءة ومساءلة.",
            "وثق إصدار تطبيق تدريب وصورته وتاريخ تحديثه؛ مختبر قديم بعيوب إضافية غير مقصودة يشوش تعلمًا ويخاطر عزلًا.",
          ],
          en: [
            "A container or virtual machine on a local port only, isolated or host-only network, fictional data and accounts, snapshots before experiments, and lab shutdown after sessions. An intentionally vulnerable app on the internet is negligence exposing you and others to abuse and accountability.",
            "Document training app version, image, and update date; an old lab with extra unintended flaws muddies learning and risks isolation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة عزل مختبر (شغّل تطبيقات تدريب محليًا فقط)\ncat <<'EOF'\n- Juice Shop / WebGoat in container or VM, localhost binding only\n- Isolated/host-only network; never port-forward to internet\n- Fictional data and lab accounts; snapshot before sessions\n- Stop lab after session; update images and note versions\nEOF",
          explanation: {
            ar: "عزل مختبر يحمي شبكتك وغيرك أثناء تعلم عملي.",
            en: "Lab isolation protecting your network and others during hands-on learning.",
          },
          expectedOutput: "localhost only, never internet-exposed",
        },
        table: {
          title: {
            ar: "قرار: نشاط مختبر أو إفصاح وحدوده الأخلاقية",
            en: "Decision: lab or disclosure activity and its ethical bounds",
          },
          headers: {
            ar: ["النشاط", "مسموح", "محظور"],
            en: ["Activity", "Allowed", "Forbidden"],
          },
          rows: [
            {
              cellsAr: [
                "تمرين تطبيق تدريب",
                "محلي معزول وبيانات افتراضية",
                "تعريضه لإنترنت أو شبكة حساسة",
              ],
              cellsEn: [
                "Training app exercise",
                "Local isolated, fictional data",
                "Exposing to internet or sensitive network",
              ],
            },
            {
              cellsAr: [
                "فحص نظامك",
                "تطبيقك وحساباتك ومختبرك",
                "بيانات مستخدمين حقيقية بلا حاجة",
              ],
              cellsEn: [
                "Testing your system",
                "Your app, accounts, and lab",
                "Real user data without need",
              ],
            },
            {
              cellsAr: [
                "عيب في نظام غيرك",
                "إثبات أدنى بحساباتك وإفصاح مسؤول",
                "توسع لبيانات آخرين أو ابتزاز",
              ],
              cellsEn: [
                "Flaw in others' system",
                "Minimal proof with your accounts, responsible disclosure",
                "Expanding into others' data or extortion",
              ],
            },
            {
              cellsAr: [
                "نشر معرفة",
                "دروس دفاعية بعد إصلاح وبإذن",
                "تفاصيل تعرض مستخدمين قبل إصلاح",
              ],
              cellsEn: [
                "Publishing knowledge",
                "Defensive lessons after fix with permission",
                "Details endangering users before fix",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تطبيق تدريب ضعيف مكشوف على إنترنت خطر حقيقي",
            en: "Warning: an internet-exposed vulnerable training app is a real danger",
          },
          body: {
            ar: "سيُكتشف آليًا ويستغل منصة ضدك وضد غيرك؛ محلي معزول دائمًا.",
            en: "It will be found automatically and exploited as a platform against you and others; local and isolated always.",
          },
        },
      },
      {
        title: {
          ar: "دفتر مختبر دفاعي: عيب وآلية وضابط واختبار",
          en: "Defensive lab notebook: flaw, mechanism, control, test",
        },
        paragraphs: {
          ar: [
            "لكل تمرين سجل أربع خانات: عيب مصنف بعائلة OWASP، آلية شكلية بلا تفاصيل استغلال مؤذية، ضابط دفاعي في تطبيق حقيقي، واختبار رجوع يحرسه. دفتر يتراكم خريطة ضوابط شخصية ومعرض أعمال يقرأه صاحب عمل كتفكير مدافع ناضج.",
            "راجع دفترًا دوريًا وحول تكرارات لعائلات تحتاج تعمقًا أو ضوابط نظامية في قوالب مشروعك الافتراضية.",
          ],
          en: [
            "For each exercise record four fields: flaw classified by OWASP family, shape mechanism without harmful exploitation detail, defensive control in a real app, and regression test guarding it. The notebook accumulates a personal control map and portfolio employers read as mature defender thinking.",
            "Review the notebook periodically, turning repetitions into families needing depth or systematic controls in your default project templates.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > lab-notebook-entry.txt <<'EOF'\nFlaw family: Broken access control (IDOR shape)\nMechanism: object ID changed, server checked login not ownership\nControl in my app: owner-scoped query + uniform 404\nRegression test: two-account request other object -> denied\nEOF\ncat lab-notebook-entry.txt",
          explanation: {
            ar: "دخول دفتر يربط عيب تدريب بضابط واختبار حقيقيين.",
            en: "A notebook entry tying a training flaw to real control and test.",
          },
          expectedOutput: "flaw -> control -> regression test",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحديات منجزة بلا نقل دفاعي نصف قيمة مختبر",
            en: "Note: completed challenges without defensive transfer are half a lab's value",
          },
          body: {
            ar: "اسأل بعد كل تمرين: ما الذي سيتغير في تطبيقي أو اختباراتي غدًا؟",
            en: "Ask after every exercise: what changes in my app or tests tomorrow?",
          },
        },
      },
      {
        title: {
          ar: "تقرير إفصاح قابل إصلاح ومهلة محترفة",
          en: "Fixable disclosure report and professional timeline",
        },
        paragraphs: {
          ar: [
            "تقرير عيب ممتاز: ملخص أثر بلغة أعمال، بيئة وإصدار، خطوات إعادة إنتاج آمنة بأدنى بيانات، نطاق متأثر محتمل دون ادعاء توسع لم تتحقق منه، إصلاح مقترح بضابط معروف، ومهلة مقترحة ووسيلة تواصل. احترام ووضوح يسرعان إصلاحًا أكثر من تهديد أو غموض.",
            "احتفظ بسجل تواصل وتواريخ، وتابع مهذبًا عند صمت، وصعّد عبر قنوات معلنة أو جهات تنسيق عند خطر مستخدمين ومهلة منقضية، دون نشر تفاصيل تعرض مستخدمين قبل إصلاح أو اتفاق.",
          ],
          en: [
            "An excellent flaw report: business-language impact summary, environment and version, safe reproduction steps with minimal data, potentially affected scope without claiming unverified expansion, proposed remediation with a known control, suggested timeline, and contact means. Respect and clarity speed fixes more than threats or vagueness.",
            "Keep communication and date records, follow up politely on silence, escalate via declared channels or coordination bodies when users are at risk and timelines lapse, without publishing details endangering users before fix or agreement.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > disclosure-report.txt <<'EOF'\nSummary: object authorization flaw exposes other users' invoices\nEnvironment: app version X, test account of my own only\nReproduction: safe steps with my two accounts, minimal data\nImpact: authenticated user reads another invoice by ID change\nProposed fix: owner-scoped query + uniform 404 + regression test\nTimeline: propose 30 days; happy to retest after fix\nEOF\ncat disclosure-report.txt",
          explanation: {
            ar: "تقرير أثر وخطوات آمنة وإصلاح مقترح ومهلة محترفة.",
            en: "Impact, safe steps, proposed fix, and professional timeline report.",
          },
          expectedOutput: "propose 30 days, retest after fix",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أثبت أدنى أثر وتوقف",
            en: "Tip: prove minimal impact and stop",
          },
          body: {
            ar: "حساباك أنت وبياناتك أنت يكفيان إثباتًا؛ توسع لبيانات آخرين يحول إفصاحًا لانتهاك.",
            en: "Your two accounts and your data suffice as proof; expanding into others' data turns disclosure into violation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعريض مختبر ضعيف لإنترنت للمشاركة",
          en: "Mistake: exposing a vulnerable lab to the internet for sharing",
        },
        body: {
          ar: "مسح آلي يجده ويستغله؛ محلي معزول أو بيئة مصرحة مقيدة وصول.",
          en: "Automated scanning finds and exploits it; local isolated or access-restricted authorized environment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توسع لإثبات أثر ببيانات مستخدمين آخرين",
          en: "Mistake: expanding impact proof into other users' data",
        },
        body: {
          ar: "حساباك وبياناتك إثبات كافٍ؛ ما زاد انتهاك خصوصية ومساءلة.",
          en: "Your accounts and data are sufficient proof; beyond is privacy violation and accountability.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تهديد نشر أو طلب مال مقابل صمت",
          en: "Mistake: threatening publication or demanding money for silence",
        },
        body: {
          ar: "ابتزاز يهدم إفصاحًا مسؤولًا وسمعة مهنية وقانونية؛ مهلة وتواصل محترف.",
          en: "Extortion destroys responsible disclosure and professional/legal standing; timeline and professional communication.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مختبر أربعة أسابيع بعائلات OWASP",
          en: "Exercise: four-week lab plan by OWASP families",
        },
        prompt: {
          ar: "خطط جلسات مختبر معزول أسبوعية بعائلات عيوب وهدف دفاعي ودفتر نقل واختبار رجوع لكل أسبوع، بقواعد اشتباك مكتوبة.",
          en: "Plan weekly isolated lab sessions by flaw families with defensive goal, transfer notebook, and regression test per week, with written rules of engagement.",
        },
        requirements: {
          ar: [
            "أربعة أسابيع بعائلات مختلفة وضابط لكل.",
            "عزل وبيانات افتراضية وإيقاف بعد جلسة.",
          ],
          en: [
            "Four weeks, different families, a control each.",
            "Isolation, fictional data, shutdown after sessions.",
          ],
        },
        hint: {
          ar: "ابدأ تحكم وصول وحقنًا وXSS ومصادقة لقلب حوادث ويب.",
          en: "Start access control, injection, XSS, and authentication at web incidents' heart.",
        },
        solution: {
          language: "bash",
          code: "cat > lab-plan.txt <<'EOF'\nWeek1 access control: owner-scope + two-account test\nWeek2 injection shapes: parameterized queries + shape test\nWeek3 XSS contexts: encoding/CSP + rendering test\nWeek4 auth/session: rotation/expiry + lifecycle test\nRules: localhost isolated, fictional data, notebook every session\nEOF\ncat lab-plan.txt",
          explanation: {
            ar: "خطة مختبر بنقل دفاعي أسبوعي قابل قياس.",
            en: "A lab plan with measurable weekly defensive transfer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير إفصاح افتراضي كامل",
          en: "Exercise: complete fictional disclosure report",
        },
        prompt: {
          ar: "اكتب تقرير عيب افتراضي في تطبيق فواتير: ملخص أثر وبيئة وخطوات آمنة بحسابين ونطاق وإصلاح مقترح ومهلة ومتابعة.",
          en: "Write a fictional flaw report for an invoices app: impact summary, environment, safe two-account steps, scope, proposed fix, timeline, and follow-up.",
        },
        requirements: {
          ar: [
            "إثبات أدنى بلا بيانات آخرين.",
            "إصلاح مقترح واختبار رجوع وإعادة اختبار.",
          ],
          en: [
            "Minimal proof without others' data.",
            "Proposed fix, regression test, and retest offer.",
          ],
        },
        hint: {
          ar: "لغة أعمال في ملخص وتفاصيل تقنية كافية إعادة إنتاج آمنة.",
          en: "Business language in summary, technical detail sufficient for safe reproduction.",
        },
        solution: {
          language: "bash",
          code: "cat > fictional-disclosure.txt <<'EOF'\nSummary: authenticated user can read another invoice by ID change\nProof: my two test accounts only, one invoice each, minimal data\nImpact: invoice confidentiality for authenticated users\nFix: owner-scoped query, uniform 404, two-account regression test\nTimeline: 30 days proposed; available to retest; no public detail pre-fix\nEOF\ncat fictional-disclosure.txt",
          explanation: {
            ar: "تقرير افتراضي يتدرب على إفصاح محترف قبل حاجة حقيقية.",
            en: "A fictional report rehearsing professional disclosure before real need.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مختبر ضعيف مقصودًا محلي معزول دائمًا لا إنترنت.",
      "قواعد اشتباك مكتوبة ونطاق وبيانات افتراضية قبل جلسة.",
      "كل عيب تدريب ضابط واختبار رجوع في تطبيقك.",
      "إفصاح مسؤول أدنى إثبات وتقرير قابل إصلاح ومهلة محترفة.",
      "لا ابتزاز ولا توسع لبيانات آخرين ولا نشر مبكر مؤذٍ.",
    ],
    takeawaysEn: [
      "Intentionally vulnerable labs are local and isolated always, never internet.",
      "Written rules of engagement, scope, and fictional data before sessions.",
      "Every training flaw becomes a control and regression test in your app.",
      "Responsible disclosure: minimal proof, fixable report, professional timeline.",
      "No extortion, no expanding into others' data, no harmful early publication.",
    ],
    glossary: [
      {
        term: "تطبيق التدريب الضعيف (Juice Shop)",
        definition: {
          ar: "تطبيق OWASP تدريبي مقصود الضعف بعيوب مصنفة.",
          en: "OWASP intentionally vulnerable training app with classified flaws.",
        },
      },
      {
        term: "تطبيق دروس الأمن الموجهة (WebGoat)",
        definition: {
          ar: "تطبيق OWASP دروس أمن ويب موجهة بعائلات عيوب.",
          en: "OWASP guided web-security lessons by flaw family.",
        },
      },
      {
        term: "الإفصاح المسؤول (Responsible disclosure)",
        definition: {
          ar: "إفصاح مسؤول بمهلة إصلاح وتواصل محترف.",
          en: "Disclosure with fix timeline and professional communication.",
        },
      },
      {
        term: "ملف قناة التواصل الأمني (security.txt)",
        definition: {
          ar: "ملف قناة تواصل أمني معلنة لموقع.",
          en: "Declared security contact channel file for a site.",
        },
      },
      {
        term: "قواعد الاشتباك (Rules of engagement)",
        definition: {
          ar: "قواعد اشتباك نطاق وحدود اختبار مصرح.",
          en: "Authorized testing scope and bounds rules.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أخلاق مختبر\nrules=['isolated local','fictional data','defensive notebook','responsible disclosure']\nprint(' + '.join(rules))",
    quiz: [
      {
        questionAr:
          "تطبيق تدريب ضعيف يعمل على خادم عام ليتعلم منه أصدقاء. الحكم؟",
        questionEn:
          "A vulnerable training app runs on a public server for friends to learn. Verdict?",
        optionsAr: [
          "مشاركة حسنة",
          "خطر وإهمال؛ محلي معزول فقط أو وصول مقيد مصرح",
          "آمن إن كان رابطًا سريًا",
          "يحتاج شعارًا",
        ],
        optionsEn: [
          "Good sharing",
          "Danger and negligence; local isolated only or restricted authorized access",
          "Safe with a secret link",
          "Needs a logo",
        ],
        answer: 1,
        explanationAr: "تطبيق ضعيف مكشوف منصة إساءة آلية الاكتشاف.",
        explanationEn:
          "An exposed vulnerable app is an automatically discovered abuse platform.",
      },
      {
        questionAr:
          "اكتشفت عيب تفويض في خدمة حقيقية بحسابيك. الخطوة الأخلاقية التالية؟",
        questionEn:
          "You found an authorization flaw in a real service with your two accounts. Next ethical step?",
        optionsAr: [
          "جمع فواتير مستخدمين لإثبات حجم",
          "نشر تفاصيل فورًا",
          "طلب مال مقابل صمت",
          "توقف عند أدنى إثبات وإفصاح مسؤول بقناة أمن ومهلة",
        ],
        optionsEn: [
          "Collect users' invoices to prove scale",
          "Publish details immediately",
          "Demand money for silence",
          "Stop at minimal proof and responsibly disclose via security channel with timeline",
        ],
        answer: 3,
        explanationAr: "أدنى إثبات وتواصل محترف يحمي مستخدمين وسمعة.",
        explanationEn:
          "Minimal proof and professional communication protect users and reputation.",
      },
      {
        questionAr:
          "أنجزت تحديات مختبر كثيرة بلا تغيير في تطبيقك أو اختباراتك. القيمة الناقصة؟",
        questionEn:
          "You completed many lab challenges with no change to your app or tests. Missing value?",
        optionsAr: [
          "نقل دفاعي: ضابط واختبار رجوع لكل عيب عائلة",
          "لا شيء ناقص",
          "شهادة أكبر",
          "وقت أطول",
        ],
        optionsEn: [
          "Defensive transfer: a control and regression test per flaw family",
          "Nothing missing",
          "Bigger certificate",
          "More time",
        ],
        answer: 0,
        explanationAr: "دفتر مختبر يربط عيبًا بضابط واختبار هو ثمرة تعلم.",
        explanationEn:
          "A lab notebook tying flaw to control and test is learning's fruit.",
      },
      {
        questionAr:
          "جهة لم ترد على إفصاح ومهلة معقولة انقضت وخطر مستخدمين قائم. تصرف مسؤول؟",
        questionEn:
          "An organization did not respond to disclosure, reasonable timeline lapsed, user risk remains. Responsible action?",
        optionsAr: [
          "ابتزاز بمهلة أخيرة مالية",
          "بيع عيب",
          "متابعة وتصعيد بقنوات معلنة أو تنسيق دون نشر مؤذٍ لمستخدمين",
          "توسع لبيانات آخرين",
        ],
        optionsEn: [
          "Extort with a final money deadline",
          "Sell the flaw",
          "Follow up and escalate via declared or coordination channels without user-harming publication",
          "Expand into others' data",
        ],
        answer: 2,
        explanationAr: "تصعيد محترف يحمي مستخدمين دون ابتزاز أو أذى نشر.",
        explanationEn:
          "Professional escalation protects users without extortion or publication harm.",
      },
    ],
  },
  {
    slug: "web-security-capstone-audit",
    titleAr:
      "المشروع الختامي (Capstone Security Audit): تدقيق وتحصين تطبيق ويب كامل بسلّم التقييم 100 نقطة",
    titleEn:
      "Capstone: auditing and hardening a complete web application with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: تطبيق ويب حقيقي النمط أو مختبرك تختاره، نموذج تهديدات وخريطة OWASP، تدقيق مصادقة وتفويض وحقن وXSS وCSRF وترويسات وSSRF ورفع وأسرار وAPI وتبعيات، خطة إصلاح مرتبة بأثر، اختبارات رجوع وبلاي بوك استجابة، وتقرير تنفيذي بسلّم التقييم 100 نقطة وشهادة إتمام وخطة تعلم تالية نحو مختبرات أخلاقية وSOC وتشفير وسحابة.",
    summaryEn:
      "A capstone combining the whole course: a realistic-pattern web app or your lab of choice, threat model and OWASP map, audit of authentication, authorization, injection, XSS, CSRF, headers, SSRF, upload, secrets, API, and dependencies, an impact-ordered remediation plan, regression tests and a response playbook, and an executive report with a 100-point rubric, completion certificate, and next learning plan toward ethical labs, SOC, cryptography, and cloud.",
    duration: "120 دقيقة",
    source:
      "https://owasp.org/www-project-application-security-verification-standard/",
    prerequisitesAr: [
      "الكورس كاملًا: وحدات تهديدات وحقن وهوية ومتصفح وخادم ودورة تطوير آمنة.",
      "تطبيق تملكه أو مختبر معزول أو نطاق مصرح مكتوب للتدقيق.",
      "بيانات افتراضية وحسابات اختبار؛ لا بيانات مستخدمين حقيقية في تدقيق تعليمي.",
    ],
    prerequisitesEn: [
      "The whole course: threats and injection, identity, browser and server, secure lifecycle units.",
      "An app you own, an isolated lab, or a written authorized audit scope.",
      "Fictional data and test accounts; no real user data in a learning audit.",
    ],
    objectivesAr: [
      "بناء نموذج تهديدات وخريطة OWASP لتطبيق ختامي محدد النطاق.",
      "تدقيق منهجي بقائمة ASVS الروح عبر عائلات الكورس كلها.",
      "ترتيب إصلاحات بأثر واستغلال وكلفة مع اختبارات رجوع لكل إصلاح.",
      "كتابة تقرير تنفيذي وتقني بأدلة وسلّم التقييم 100 نقطة صادق.",
      "رسم خطة تعلم ومهنة تالية بمختبرات وشهادات ومعرض أعمال.",
    ],
    objectivesEn: [
      "Build a threat model and OWASP map for a scoped capstone application.",
      "Audit systematically in ASVS spirit across all course families.",
      "Order remediations by impact, exploitation, and cost with regression tests per fix.",
      "Write executive and technical reports with evidence and an honest 100-point rubric.",
      "Draw a next learning and career plan with labs, certifications, and portfolio.",
    ],
    explanationAr: [
      "نطاق ختامي واضح قبل تدقيق: تطبيق واحد بميزات معدودة — حسابات وملفات وطلبات ورفع وAPI وإدارة مثلًا — في مختبر أو نسخة اختبار ببيانات افتراضية وحسابات أدوار مختلفة. نموذج تهديدات بصفحة: أصول وحدود ثقة وأسطح دخول وحالات إساءة، وخريطة OWASP تربط كل عائلة بمسارات تطبيقك وضوابط متوقعة. تدقيق بلا نطاق وخريطة جولة انطباعات لا عمل مهندس.",
      "تدقيق منهجي بعائلات: مصادقة وجلسات واستعادة، تفويض كائن ووظيفة بحسابين، حقن وXSS وCSRF بأشكال مختبرية آمنة ومراجعة كود، كوكيز وCORS وترويسات وCSP وTLS، SSRF وجهات صادرة، رفع ومسارات وتنزيل، أسرار وتشفير وسجلات، API وGraphQL وحدود، تبعيات وإعدادات وسلسلة إمداد، منطق أعمال وسباقات وحدود معدل. كل نتيجة بدليل قابل إعادة إنتاج آمن وخطورة وأثر وإصلاح مقترح.",
      "إصلاح مرتب بأثر واستغلال وكلفة: كسر تفويض وحقن ومصادقة ضعيفة أولًا، ترويسات وإعدادات رخيصة سريعة بالتوازي، إعادة تصميم منطق أعمال مخططة باختبارات. كل إصلاح باختبار رجوع يفشل قبل وينجح بعد، وإعادة تدقيق مسارات متأثرة، وبلاي بوك استجابة وتنبيهات حاسمة لما قد يحدث رغم إصلاح. سلّم التقييم 100 نقطة صادق بفجوات معلنة وخطة تحسين أفضل من كمال مزيف.",
      "تقرير ختامي بطبقتين: تنفيذي بصفحة — نطاق وخطر كلي وأهم نتائج وخطة ومواعيد — وتقني بأدلة وخطوات آمنة وإصلاحات واختبارات. معرض أعمالك يضم نموذج تهديدات ودفتر مختبر وتقريرًا منقّى بلا أسرار واختبارات ضوابط، وخطة تالية نحو مختبرات أمن أخلاقي أعمق وSOC واستجابة وتشفير وسحابة بحسب دور مستهدف، وممارسة أسبوعية موثقة لا مشاهدة سلبية.",
    ],
    explanationEn: [
      "A clear capstone scope before auditing: one app with enumerated features—accounts, profiles, orders, upload, API, admin for example—in a lab or test copy with fictional data and differing-role accounts. A one-page threat model: assets, trust boundaries, entry surfaces, abuse cases, and an OWASP map tying each family to your app's paths and expected controls. Auditing without scope and map is an impression tour, not engineering work.",
      "Systematic family auditing: authentication, sessions, and recovery; object and function authorization with two accounts; injection, XSS, and CSRF via safe lab shapes and code review; cookies, CORS, headers, CSP, and TLS; SSRF outbound destinations; upload, paths, and download; secrets, encryption, and logs; API, GraphQL, and limits; dependencies, configuration, and supply chain; business logic, races, and rate limits. Every finding with safe reproducible evidence, severity, impact, and proposed remediation.",
      "Remediation ordered by impact, exploitation, and cost: broken authorization, injection, and weak authentication first; cheap headers and configuration in parallel; business-logic redesign planned with tests. Every fix with a regression test failing before and passing after, re-audit of affected paths, and a response playbook with decisive alerts for what may still happen despite fixes. An honest 100-point rubric with declared gaps and an improvement plan beats fake perfection.",
      "A two-layer final report: executive one-pager—scope, overall risk, top findings, plan, and dates—and technical with evidence, safe steps, remediations, and tests. Your portfolio holds the threat model, lab notebook, sanitized report without secrets, and control tests, plus a next plan toward deeper ethical security labs, SOC and response, cryptography, and cloud by target role, with documented weekly practice, not passive watching.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق ونموذج تهديدات وخريطة تدقيق قبل فحص",
          en: "Scope, threat model, and audit map before checking",
        },
        paragraphs: {
          ar: [
            "وثيقة نطاق: تطبيق وبيئة وحسابات أدوار وبيانات افتراضية ومسارات داخل وخارج نطاق وأوقات وقواعد اشتباك. نموذج تهديدات يرتب أسطحًا بأصول وحالات إساءة، وخريطة عائلات OWASP لمسارات وضوابط متوقعة واختبارات مخططة لكل عائلة.",
            "معايير نجاح معلنة قبل تدقيق بسلّم التقييم وحدود زمن، حتى لا يتحول مشروع مفتوحًا بلا نهاية أو انطباعًا بلا قياس.",
          ],
          en: [
            "A scope document: app, environment, role accounts, fictional data, in- and out-of-scope paths, times, and rules of engagement. A threat model ordering surfaces by assets and abuse cases, and an OWASP-family map to paths, expected controls, and planned tests per family.",
            "Success criteria declared before auditing with rubric and time bounds, so the project is neither endless nor unmeasured impression.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > capstone-scope.txt <<'EOF'\nApp: lab store (accounts, orders, upload, API, admin) fictional data\nAccounts: member A/B, instructor-like seller, admin\nIn scope: auth, authz, injection/XSS/CSRF shapes, headers, SSRF,\n  upload, secrets/logs, API limits, dependencies/config, business logic\nOut of scope: real user data, third-party systems, destructive actions\nEOF\ncat capstone-scope.txt",
          explanation: {
            ar: "نطاق مكتوب يحكم تدقيقًا آمنًا قابل قياس.",
            en: "Written scope governing a safe measurable audit.",
          },
          expectedOutput: "fictional data, role accounts",
        },
        table: {
          title: {
            ar: "قرار: بند سلّم التقييم ونقاطه ودليل إنجازه",
            en: "Decision: rubric item, points, and completion evidence",
          },
          headers: {
            ar: ["البند", "النقاط", "الدليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج تهديدات وخريطة OWASP",
                "15",
                "وثيقة نطاق وأصول وأسطح وحالات إساءة",
              ],
              cellsEn: [
                "Threat model and OWASP map",
                "15",
                "Scope, assets, surfaces, abuse-case document",
              ],
            },
            {
              cellsAr: [
                "هوية وتفويض",
                "20",
                "فحص مصادقة وجلسات وحسابين ومسارات إدارة",
              ],
              cellsEn: [
                "Identity and authorization",
                "20",
                "Auth, session, two-account, admin-path checks",
              ],
            },
            {
              cellsAr: [
                "حقن ومتصفح",
                "20",
                "مراجعة واختبارات SQLi/XSS/CSRF وترويسات",
              ],
              cellsEn: [
                "Injection and browser",
                "20",
                "Review and tests for SQLi/XSS/CSRF/headers",
              ],
            },
            {
              cellsAr: [
                "خادم وبيانات وAPI ومنطق وتبعيات",
                "30",
                "SSRF ورفع وأسرار وAPI وسباقات وSCA وإعدادات",
              ],
              cellsEn: [
                "Server, data, API, logic, dependencies",
                "30",
                "SSRF, upload, secrets, API, races, SCA, config",
              ],
            },
            {
              cellsAr: [
                "اختبار واستجابة وتقرير",
                "15",
                "اختبارات رجوع وبلاي بوك وتقرير طبقتين",
              ],
              cellsEn: [
                "Testing, response, report",
                "15",
                "Regression tests, playbook, two-layer report",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سلّم التقييم 100 نقطة يقيم عملًا لا ادعاء كمال",
            en: "Note: the 100-point rubric grades work, not perfection claims",
          },
          body: {
            ar: "نموذج وخريطة 15، هوية وتفويض 20، حقن ومتصفح 20، خادم وبيانات 15، API ومنطق وتبعيات 15، اختبار واستجابة وتقرير 15.",
            en: "Model and map 15, identity and authorization 20, injection and browser 20, server and data 15, API, logic, and dependencies 15, testing, response, and report 15.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق عائلات بأدلة آمنة وخطورة مبررة",
          en: "Family auditing with safe evidence and justified severity",
        },
        paragraphs: {
          ar: [
            "لكل عائلة فحص معلن: مراجعة كود وإعداد، طلبات مختبرية آمنة بحساباتك، اختبارات ضوابط آلية، وفحص ترويسات وتبعيات. نتيجة بلا دليل إعادة إنتاج آمن رأي، ودليل ببيانات آخرين انتهاك؛ حسابان وبيانات افتراضية يكفيان أغلب إثباتات تفويض ومنطق.",
            "خطورة بسياق تطبيقك: أثر بيانات ومال وصلاحية، قابلية استغلال ومصادقة لازمة، وانتشار مسارات متأثرة. رقم بلا سياق لا يرتب إصلاحًا.",
          ],
          en: [
            "Per family a declared check: code and configuration review, safe lab requests with your accounts, automated control tests, header and dependency scanning. A finding without safe reproduction evidence is opinion; evidence with others' data is violation; two accounts and fictional data suffice for most authorization and logic proofs.",
            "Severity in your app's context: data, money, and privilege impact; exploitability and required authentication; affected-path spread. A number without context does not order remediation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > audit-findings.txt <<'EOF'\n[High] Order IDOR: member A reads member B order (lab proof, 2 accounts)\n  Fix: owner-scoped query + uniform 404 + regression test\n[Medium] Missing CSP frame-ancestors on app pages\n  Fix: header bundle + CI header test\n[Low] Verbose error reveals framework version\n  Fix: generic errors + hide fingerprints\nEOF\ncat audit-findings.txt",
          explanation: {
            ar: "نتائج بخطورة ودليل آمن وإصلاح مقترح لكل.",
            en: "Findings with severity, safe evidence, and proposed fix each.",
          },
          expectedOutput: "High IDOR, Medium CSP, Low verbose error",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تدقيق بلا إعادة اختبار إصلاح نصف عمل",
            en: "Warning: auditing without fix retesting is half the work",
          },
          body: {
            ar: "كل نتيجة تغلق باختبار رجوع وإعادة فحص مسار متأثر موثقين.",
            en: "Every finding closes with a regression test and documented affected-path recheck.",
          },
        },
      },
      {
        title: {
          ar: "تقرير تنفيذي وخطة تالية وشهادة إتمام",
          en: "Executive report, next plan, and completion certificate",
        },
        paragraphs: {
          ar: [
            "تقرير تنفيذي بصفحة لغير تقني: ماذا دققنا، أخطر ما وجدنا بلغة أثر، ما أصلح وما تبقى بمواعيد ومالكين، وخطر متبقٍّ مقبول بوعي. ملحق تقني بأدلة وإصلاحات واختبارات وسلّم التقييم صادق وفجوات معلنة.",
            "خطة تالية بحسب دور: مطور آمن يعمق تصميمًا واختبارًا، مختبر أخلاقي يتجه مختبرات مصرحة وشهادات، مدافع عمليات يتجه SOC واستجابة، وكلها بممارسة أسبوعية موثقة ومعرض أعمال منقّى. شهادة إتمام الكورس بداية ممارسة لا نهايتها.",
          ],
          en: [
            "An executive one-pager for non-technical readers: what we audited, the most dangerous findings in impact language, what is fixed and what remains with dates and owners, and consciously accepted residual risk. A technical appendix with evidence, remediations, tests, honest rubric, and declared gaps.",
            "A next plan by role: secure developers deepen design and testing, ethical testers head to authorized labs and certifications, operations defenders head to SOC and response—all with documented weekly practice and a sanitized portfolio. The course completion certificate is practice's beginning, not its end.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > capstone-report-outline.txt <<'EOF'\nExecutive: scope, overall risk, top findings, fix plan + dates\nTechnical: evidence, severity rationale, remediation, regression tests\nRubric: model15 identity/authz20 injection/browser20 server/data15\n        api/logic/deps15 testing/response/report15 = 100\nNext: weekly lab notebook, target-role course, portfolio sanitized\nEOF\ncat capstone-report-outline.txt",
          explanation: {
            ar: "تقرير طبقتين وسلّم التقييم وخطة تالية في هيكل واحد.",
            en: "Two-layer report, rubric, and next plan in one structure.",
          },
          expectedOutput: "rubric total 100",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انشر تقريرًا منقّى بلا أسرار أو بيانات حقيقية",
            en: "Tip: publish a sanitized report without secrets or real data",
          },
          body: {
            ar: "معرض أعمال يثبت منهجًا وضوابط واختبارات؛ لا يحتاج كشف أسرار نظام أو بيانات مستخدمين.",
            en: "A portfolio proving method, controls, and tests needs no system secrets or user data revealed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق انطباعي بلا نطاق وخريطة وسلّم التقييم",
          en: "Mistake: impressionistic auditing without scope, map, and rubric",
        },
        body: {
          ar: "عمل لا يقاس ولا يعاد ولا يرتب إصلاحًا؛ نطاق وخريطة ومعايير قبل فحص.",
          en: "Unmeasurable, unrepeatable work ordering no remediation; scope, map, and criteria before checking.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاحات بلا اختبارات رجوع وإعادة تدقيق",
          en: "Mistake: fixes without regression tests and re-audit",
        },
        body: {
          ar: "عيوب تعود صامتة مع ميزات؛ اختبار يفشل قبل وينجح بعد لكل إصلاح.",
          en: "Flaws return silently with features; a test failing before and passing after per fix.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تقرير بأسرار أو بيانات مستخدمين حقيقية",
          en: "Mistake: a report containing secrets or real user data",
        },
        body: {
          ar: "تنقية كاملة وبيانات افتراضية؛ منهج يثبت كفاءة بلا تعريض أحد.",
          en: "Full sanitization and fictional data; method proves competence without exposing anyone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق ختامي كامل بتقرير وسلّم التقييم",
          en: "Exercise: complete capstone audit with report and rubric",
        },
        prompt: {
          ar: "نفذ تدقيق تطبيق مختبرك بنطاق ونموذج وخريطة وعائلات كاملة وإصلاحات مرتبة واختبارات رجوع وتقرير طبقتين وسلّم التقييم صادق.",
          en: "Audit your lab app with scope, model, map, full families, ordered remediations, regression tests, two-layer report, and honest rubric.",
        },
        requirements: {
          ar: [
            "نطاق وبيانات افتراضية وحسابات أدوار موثقة.",
            "نتائج بأدلة آمنة وخطورة وإصلاح واختبار لكل.",
            "سلّم التقييم 100 نقطة بفجوات معلنة وخطة تحسين.",
          ],
          en: [
            "Documented scope, fictional data, and role accounts.",
            "Findings with safe evidence, severity, fix, and test each.",
            "100-point rubric with declared gaps and improvement plan.",
          ],
        },
        hint: {
          ar: "ابدأ تفويض كائن ومصادقة وحقنًا لقلب خطر، ثم وسع عائلات.",
          en: "Start object authorization, authentication, and injection at risk's heart, then widen families.",
        },
        solution: {
          language: "bash",
          code: "cat > capstone-deliverables.txt <<'EOF'\n1. Scope + threat model + OWASP map\n2. Findings by family: evidence, severity, fix, regression test\n3. Remediation order by impact/exploitation/cost + re-audit\n4. Playbook + decisive alerts\n5. Executive one-pager + technical appendix + rubric /100\nEOF\ncat capstone-deliverables.txt",
          explanation: {
            ar: "مخرجات ختامية كاملة قابلة تقييم ومعرض أعمال.",
            en: "Complete capstone deliverables, assessable and portfolio-ready.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تعلم ومهنة بعد الكورس",
          en: "Exercise: post-course learning and career plan",
        },
        prompt: {
          ar: "ارسم خطة ثلاثة أشهر بحسب دور مستهدف: مختبرات أخلاقية أو SOC أو تشفير أو سحابة، بممارسة أسبوعية ومعرض أعمال وقياس شهري بمشروع موثق.",
          en: "Draw a three-month plan by target role: ethical labs, SOC, cryptography, or cloud, with weekly practice, portfolio, and monthly measurement by documented project.",
        },
        requirements: {
          ar: [
            "دور مستهدف ومسار كورسات تالٍ بترتيب واعٍ.",
            "قياس شهري بمشروع موثق لا ساعات مشاهدة.",
          ],
          en: [
            "Target role and next-course path in conscious order.",
            "Monthly measurement by documented project, not watching hours.",
          ],
        },
        hint: {
          ar: "مطور آمن ومختبر أخلاقي ومدافع عمليات مسارات مختلفة العمق بعد أساس واحد.",
          en: "Secure developer, ethical tester, and operations defender are different-depth paths after one foundation.",
        },
        solution: {
          language: "bash",
          code: "cat > next-plan.txt <<'EOF'\nMonth1: weekly isolated lab + notebook transfer to my app\nMonth2: target-role depth (ethical labs / SOC / crypto / cloud)\nMonth3: portfolio project + sanitized audit report + certification study\nMeasure monthly by documented project, not watching hours\nEOF\ncat next-plan.txt",
          explanation: {
            ar: "خطة تالية بممارسة موثقة وقياس مشروع لا مشاهدة سلبية.",
            en: "A next plan with documented practice and project measurement, not passive watching.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدقيق بنطاق ونموذج وخريطة عمل مهندس لا جولة انطباعات.",
      "نتائج بأدلة آمنة وخطورة سياقية وإصلاح واختبار رجوع.",
      "إصلاح مرتب بأثر واستغلال وكلفة وإعادة تدقيق متأثر.",
      "سلّم التقييم صادق بفجوات معلنة أفضل من كمال مزيف.",
      "شهادة إتمام بداية ممارسة أسبوعية موثقة ومعرض أعمال.",
    ],
    takeawaysEn: [
      "Scoped, modeled, mapped auditing is engineering, not an impression tour.",
      "Findings with safe evidence, contextual severity, fix, and regression test.",
      "Remediation ordered by impact, exploitation, and cost, with affected re-audit.",
      "An honest rubric with declared gaps beats fake perfection.",
      "Completion certificate begins documented weekly practice and portfolio.",
    ],
    glossary: [
      {
        term: "معيار التحقق من أمن التطبيقات (ASVS)",
        definition: {
          ar: "معيار OWASP لمتطلبات تحقق أمن تطبيقات بمستويات.",
          en: "OWASP application security verification requirements by level.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "سلّم التقييم تقييم بنقاط ومعايير معلنة.",
          en: "Scoring rubric with declared points and criteria.",
        },
      },
      {
        term: "الخطر المتبقي (Residual risk)",
        definition: {
          ar: "خطر متبقٍّ بعد ضوابط يقبل بوعي وتوثيق.",
          en: "Risk remaining after controls, consciously accepted and documented.",
        },
      },
      {
        term: "اختبار الرجوع (Regression test)",
        definition: {
          ar: "اختبار رجوع يحرس إصلاحًا من عودة صامتة.",
          en: "Test guarding a fix against silent return.",
        },
      },
      {
        term: "التقرير التنفيذي (Executive report)",
        definition: {
          ar: "تقرير تنفيذي بلغة أثر وخطة ومواعيد.",
          en: "Impact-language report with plan and dates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# سلّم مشروع ختامي\nrubric={'model':15,'identity_authz':20,'injection_browser':20,'server_data':15,'api_logic_deps':15,'testing_report':15}\nprint(sum(rubric.values()), rubric)",
    quiz: [
      {
        questionAr:
          "تدقيق بدأ بفحص عشوائي بلا نطاق أو نموذج تهديدات. العيب المنهجي؟",
        questionEn:
          "Auditing began with random checking, no scope or threat model. Methodological flaw?",
        optionsAr: [
          "سرعة زائدة فقط",
          "غياب شعار",
          "عمل غير قابل قياس أو ترتيب إصلاح؛ نطاق وخريطة وسلّم التقييم أولًا",
          "كثرة حسابات",
        ],
        optionsEn: [
          "Only excessive speed",
          "Missing logo",
          "Unmeasurable work ordering no remediation; scope, map, and rubric first",
          "Too many accounts",
        ],
        answer: 2,
        explanationAr: "نطاق ونموذج يرتبان فحصًا بأصول وأسطح وحالات إساءة.",
        explanationEn:
          "Scope and model order checking by assets, surfaces, and abuse cases.",
      },
      {
        questionAr:
          "نتيجة IDOR أصلحت بلا اختبار رجوع وعادت بعد ميزة جديدة. الدرس؟",
        questionEn:
          "An IDOR finding was fixed without a regression test and returned after a new feature. Lesson?",
        optionsAr: [
          "كل إصلاح باختبار يفشل قبل وينجح بعد وإعادة تدقيق متأثر",
          "إصلاح كافٍ",
          "احذف ميزة جديدة",
          "زد ترويسات",
        ],
        optionsEn: [
          "Every fix needs a test failing before and passing after, plus affected re-audit",
          "Fix sufficed",
          "Delete the new feature",
          "More headers",
        ],
        answer: 0,
        explanationAr: "اختبارات رجوع تحرس ضوابط من عودة صامتة.",
        explanationEn: "Regression tests guard controls against silent return.",
      },
      {
        questionAr: "سلّم التقييم ذاتي 100/100 بلا فجوات أو أدلة. الحكم المهني؟",
        questionEn:
          "Self-rubric 100/100 with no gaps or evidence. Professional verdict?",
        optionsAr: [
          "تميز مؤكد",
          "يحتاج نقاطًا أكثر",
          "شهادة فورية",
          "كمال مزيف؛ سلّم التقييم صادق بأدلة وفجوات وخطة تحسين",
        ],
        optionsEn: [
          "Confirmed excellence",
          "Needs more points",
          "Instant certificate",
          "Fake perfection; honest rubric with evidence, gaps, and improvement plan",
        ],
        answer: 3,
        explanationAr: "صدق تقييم بفجوات معلنة علامة مهندس أمن ناضج.",
        explanationEn:
          "Honest assessment with declared gaps marks a mature security engineer.",
      },
      {
        questionAr:
          "تقرير معرض أعمال يحوي مفتاح API حقيقيًا ولقطات بيانات مستخدمين. الإجراء؟",
        questionEn:
          "A portfolio report contains a real API key and user-data screenshots. Action?",
        optionsAr: [
          "نشر لإثبات واقعية",
          "تنقية كاملة وإبطال مفتاح وبيانات افتراضية قبل أي مشاركة",
          "إخفاء اسم فقط",
          "زيادة لقطات",
        ],
        optionsEn: [
          "Publish to prove realism",
          "Full sanitization, key revocation, fictional data before any sharing",
          "Hide name only",
          "More screenshots",
        ],
        answer: 1,
        explanationAr: "منهج يثبت كفاءة بلا تعريض أسرار أو مستخدمين.",
        explanationEn:
          "Method proves competence without exposing secrets or users.",
      },
    ],
  },
];
