import type { CourseLesson } from "@/data/course-types";

export const webSecurityUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "ssrf-outbound-request-defense",
    titleAr:
      "SSRF والدفاع عن الطلبات الصادرة (SSRF Defense): قوائم سماح وعزل شبكي وبيانات وصفية",
    titleEn:
      "SSRF and outbound-request defense: allowlists, network isolation, and metadata protection",
    summaryAr:
      "SSRF يخدع خادمك ليطلب عناوين نيابة عن المهاجم: خدمات داخلية ولوحات إدارة وبيانات وصفية سحابية تحمل اعتماديات. ميزات جلب رابط واستيراد صورة وwebhook ومعاينة روابط أبوابه النمطية. الدفاع منظومة: قائمة سماح وجهات ومخططات، حظر عناوين خاصة ومحلية بعد حل DNS، ضبط إعادة توجيه ومهلات وحجوم، عزل شبكي وصلاحيات سحابية ضيقة، وبدائل تصميم تلغي جلب رابط حر أصلًا.",
    summaryEn:
      "SSRF tricks your server into requesting addresses for the attacker: internal services, admin panels, and cloud metadata carrying credentials. Fetch-URL, image-import, webhook, and link-preview features are its typical doors. Defense is a system: destination and scheme allowlists, blocking private and local addresses after DNS resolution, redirect, timeout, and size controls, network isolation with narrow cloud permissions, and design alternatives eliminating free URL fetching entirely.",
    duration: "90 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html",
    prerequisitesAr: [
      "حدود ثقة: خادم إلى API خارجي عبور يستوجب تحققًا.",
      "أساسيات DNS وعناوين خاصة وعامة من الشبكات.",
      "تجارب على مختبرك وخدماتك الداخلية الافتراضية فقط.",
    ],
    prerequisitesEn: [
      "Trust boundaries: server to external API is a crossing demanding verification.",
      "DNS basics and private versus public addresses from networking.",
      "Experiments on your lab and fictional internal services only.",
    ],
    objectivesAr: [
      "تحديد ميزات جلب الروابط والwebhook كأسطح SSRF محتملة.",
      "تطبيق قوائم سماح مخططات ومضيفين بدل حظر عناوين هش.",
      "حظر العناوين الخاصة والمحلية بعد حل DNS ومعالجة إعادة التوجيه.",
      "عزل خدمة الجلب شبكيًا وتضييق صلاحياتها السحابية.",
      "إعادة تصميم ميزات لتجنب جلب رابط حر حيث أمكن.",
    ],
    objectivesEn: [
      "Identify URL-fetch and webhook features as potential SSRF surfaces.",
      "Apply scheme and host allowlists instead of fragile address blocklists.",
      "Block private and local addresses after DNS resolution and handle redirects.",
      "Isolate the fetching service network-wise and narrow its cloud permissions.",
      "Redesign features to avoid free URL fetching where possible.",
    ],
    explanationAr: [
      "الآلية: ميزة تقبل رابطًا من المستخدم وتجلبه خادميًا — استيراد صورة من رابط، معاينة رابط، webhook لعنوان يحدده العميل، جلب خلاصة. المهاجم يعطي عنوان خدمة داخلية لا يصلها من الإنترنت: لوحة إدارة على شبكة خاصة، خدمة بيانات وصفية سحابية ترد باعتماديات مؤقتة، أو منفذ داخلي حساس. خادمك داخل الشبكة يصلها، فيصبح وكيل المهاجم وردها يعود إليه أو يؤثر في النظام.",
      "الضابط الأول قائمة سماح: مخططات https وhttp فقط عند الحاجة، ومضيفون أو نطاقات معروفة إن كانت الميزة لشركاء محددين. جلب رابط حر عام أصعب: تحقق من بنية الرابط، حل DNS بنفسك وافحص كل عنوان ناتج ضد نطاقات خاصة ومحلية ومحجوزة (loopback وlink-local وprivate) ثم اتصل بالعنوان المفحوص مع الحفاظ على تحقق TLS واسم المضيف، حتى لا يعيد DNS ربطًا مختلفًا وقت الاتصال (DNS Rebinding). مكتبات جلب آمنة معروفة تختصر أخطاء تنفيذ هذا بنفسك.",
      "إعادة التوجيه باب خلفي: رابط عام مسموح يحوّل لعنوان داخلي. عطّل التحويل التلقائي أو أعد فحص كل وجهة تحويل بالقواعد نفسها وبحد عدد. وقيّد مهلة وحجم رد ونوع محتوى متوقع، ولا ترجع ردودًا خامًا كاملة للمستخدم إن لم تلزم، وسجل وجهات وأخطاء دون أسرار. وwebhook صادر: وقّع الحمولة، وقيّد وجهات العملاء بفحص SSRF نفسه، ومهلات وإعادة محاولة محدودة حتى لا تصبح أداة حجب أو مسح.",
      "عزل شبكي وصلاحيات يكملان فحص الرابط: خدمة جلب منفصلة بلا وصول لشبكات داخلية حساسة، قواعد خروج (Egress) بقائمة وجهات، وبيانات وصفية سحابية محمية بفرض ترويسة خاصة (IMDSv2) وصلاحيات دور ضيقة بحيث لو وصل مهاجم للبيانات الوصفية وجد اعتماديات شبه عديمة القيمة. وأفضل تصميم أحيانًا إلغاء الجلب الحر: رفع مباشر بدل استيراد برابط، أو قائمة مزودين معروفين بدل أي عنوان.",
    ],
    explanationEn: [
      "The mechanism: a feature accepts a user URL and fetches it server-side—image import from URL, link preview, webhook to a customer-chosen address, feed fetching. The attacker supplies an internal service address unreachable from the internet: an admin panel on a private network, a cloud metadata service answering with temporary credentials, or a sensitive internal port. Your server inside the network reaches it, becoming the attacker's proxy, its response returning or affecting the system.",
      "The first control is allowlisting: https and http schemes only as needed, known hosts or domains if the feature serves specific partners. Free public URL fetching is harder: validate URL structure, resolve DNS yourself and check every resulting address against private, local, and reserved ranges (loopback, link-local, private), then connect to the checked address preserving TLS and hostname verification, so DNS cannot rebind differently at connect time. Known safe-fetch libraries shortcut implementing this yourself error-prone.",
      "Redirects are a back door: an allowed public URL redirects to an internal address. Disable automatic redirects or re-check every redirect destination by the same rules with a count limit. Constrain timeout, response size, and expected content type; do not return full raw responses to users unnecessarily; log destinations and errors without secrets. Outbound webhooks: sign payloads, constrain customer destinations with the same SSRF checks, and limit timeouts and retries so they cannot become denial or scanning tools.",
      "Network isolation and permissions complete URL checking: a separate fetching service without access to sensitive internal networks, egress rules with destination allowlists, cloud metadata protected by required special headers (IMDSv2) and narrow role permissions so even reaching metadata yields near-worthless credentials. Sometimes the best design eliminates free fetching: direct upload instead of URL import, or known providers instead of any address.",
    ],
    sections: [
      {
        title: {
          ar: "فحص وجهة كامل: مخطط ومضيف وعناوين محلولة",
          en: "Full destination checking: scheme, host, resolved addresses",
        },
        paragraphs: {
          ar: [
            "خطوات لا تقبل اختصارًا: تحليل رابط بمكتبة موثوقة، مخطط مسموح، مضيف بلا اعتماديات مضمنة وبلا منافذ غريبة، حل DNS وفحص كل عنوان ضد نطاقات محظورة، ثم اتصال مع إعادة فحص تحويلات. أي خطوة ناقصة ثغرة بشكل مختلف.",
            "حظر نصي لعناوين مثل localhost و127.0.0.1 وحده هش أمام صيغ بديلة وDNS يعيد عناوين خاصة؛ الفحص على العناوين المحلولة الفعلية هو المعيار.",
          ],
          en: [
            "Non-shortcuttable steps: parse URL with a trusted library, allowed scheme, host without embedded credentials or strange ports, resolve DNS and check every address against forbidden ranges, then connect re-checking redirects. Any missing step is a differently-shaped flaw.",
            "Textual blocking of localhost and 127.0.0.1 alone is fragile against alternate forms and DNS returning private addresses; checking actual resolved addresses is the criterion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# رسم تحقق وجهة SSRF (استخدم مكتبة جلب آمن مدققة)\nimport ipaddress, socket\nfrom urllib.parse import urlparse\ndef validate_url(url):\n    p = urlparse(url)\n    if p.scheme not in ('https', 'http'): raise ValueError('scheme')\n    if p.username or p.password: raise ValueError('embedded credentials')\n    infos = socket.getaddrinfo(p.hostname, p.port or 443)\n    for info in infos:\n        ip = ipaddress.ip_address(info[4][0])\n        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:\n            raise ValueError('forbidden destination')\n    return p  # then fetch with redirect re-checks, timeout, size cap\nfor url in [\"http://127.0.0.1/admin\", \"https://169.254.169.254/latest/\"]:\n    try:\n        validate_url(url)\n        print(url, \"allowed\")\n    except ValueError as e:\n        print(url, \"rejected:\", e)",
          explanation: {
            ar: "فحص مخطط واعتماديات وعناوين محلولة قبل أي اتصال.",
            en: "Scheme, credentials, and resolved-address checks before any connection.",
          },
          expectedOutput: "http://127.0.0.1/admin rejected: forbidden destination\nhttps://169.254.169.254/latest/ rejected: forbidden destination",
        },
        table: {
          title: {
            ar: "قرار: ميزة صادرة وضابط SSRF الأساسي",
            en: "Decision: outbound feature and its core SSRF control",
          },
          headers: {
            ar: ["الميزة", "الخطر", "الضابط"],
            en: ["Feature", "Risk", "Control"],
          },
          rows: [
            {
              cellsAr: [
                "استيراد صورة برابط",
                "وصول داخلي وبيانات وصفية",
                "قائمة سماح وفحص عناوين ونوع محتوى",
              ],
              cellsEn: [
                "Image import by URL",
                "Internal access, metadata",
                "Allowlist, address checks, content type",
              ],
            },
            {
              cellsAr: [
                "معاينة رابط عام",
                "تحويل لعنوان داخلي",
                "إعادة فحص تحويلات وحدود حجم",
              ],
              cellsEn: [
                "Public link preview",
                "Redirect to internal address",
                "Redirect re-checks, size bounds",
              ],
            },
            {
              cellsAr: [
                "Webhook لعميل",
                "مسح وحجب بوجهات خبيثة",
                "فحص وجهة وتوقيع ومهلات",
              ],
              cellsEn: [
                "Customer webhook",
                "Scanning, denial via hostile destinations",
                "Destination checks, signing, timeouts",
              ],
            },
            {
              cellsAr: [
                "جلب خلاصة شركاء",
                "تجاوز قائمة شركاء",
                "مضيفون معروفون فقط بلا حرية",
              ],
              cellsEn: [
                "Partner feed fetch",
                "Partner-list bypass",
                "Known hosts only, no freedom",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فحص اسم المضيف نصيًا لا يكفي",
            en: "Warning: textual hostname checking is insufficient",
          },
          body: {
            ar: "DNS قد يعيد عنوانًا خاصًا لاسم عام الشكل، وإعادة الربط تغيره وقت الاتصال؛ افحص العناوين واتصل بالمفحوص.",
            en: "DNS may return a private address for a public-looking name, and rebinding changes it at connect time; check addresses and connect to the checked one.",
          },
        },
      },
      {
        title: {
          ar: "تحويلات ومهلات وحجوم: حدود طلب صادر آمن",
          en: "Redirects, timeouts, sizes: safe outbound request bounds",
        },
        paragraphs: {
          ar: [
            "كل تحويل وجهة جديدة تخضع لفحص كامل وبحد ثلاث قفزات مثلًا، ومهلة إجمالية قصيرة، وحجم رد أقصى يقطع عند تجاوزه، ونوع محتوى متوقع يرفض غيره. حدود تمنع SSRF من التحول لاستنزاف موارد أو مسح منافذ بطيء.",
            "أخطاء للمستخدم عامة لا تميز بين منفذ مغلق ومفتوح وخدمة داخلية؛ تفاصيل التشخيص في سجل داخلي مقيد.",
          ],
          en: [
            "Every redirect is a new destination under full checking with a hop limit like three, a short total timeout, a maximum response size cut off when exceeded, and expected content type rejecting others. Bounds stop SSRF becoming resource exhaustion or slow port scanning.",
            "User errors stay generic, not distinguishing closed port, open port, and internal service; diagnostic detail in restricted internal logs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# رسم سياسة جلب محدود\nPOLICY = {\n  'max_redirects': 3, 'recheck_each_redirect': True,\n  'timeout_seconds': 5, 'max_response_bytes': 2_000_000,\n  'allowed_content_types': {'image/png', 'image/jpeg', 'image/webp'},\n  'generic_errors_to_user': True,\n}\nprint({**POLICY, 'allowed_content_types': sorted(POLICY['allowed_content_types'])})",
          explanation: {
            ar: "حدود صريحة لكل طلب صادر يطلبه مستخدم.",
            en: "Explicit bounds for every user-requested outbound fetch.",
          },
          expectedOutput: "{'max_redirects': 3, 'recheck_each_redirect': True, 'timeout_seconds': 5, 'max_response_bytes': 2000000, 'allowed_content_types': ['image/jpeg', 'image/png', 'image/webp'], 'generic_errors_to_user': True}",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رسائل خطأ مميزة أداة مسح شبكة مجانية",
            en: "Note: distinguishing error messages are a free network-scanning tool",
          },
          body: {
            ar: "وحّد ردود الفشل خارجيًا حتى لا ترسم خريطة شبكتك الداخلية للمهاجم.",
            en: "Unify failure responses externally so your internal network map is not drawn for attackers.",
          },
        },
      },
      {
        title: {
          ar: "عزل شبكي وبيانات وصفية بصلاحيات ضيقة",
          en: "Network isolation and metadata with narrow permissions",
        },
        paragraphs: {
          ar: [
            "خدمة الجلب في مقطع شبكي بلا مسارات لخدمات داخلية حساسة، وقواعد خروج لوجهات لازمة فقط، ودور سحابي بأقل صلاحيات، وبيانات وصفية بفرض ترويسة IMDSv2 وحد قفزات ضيق. دفاع بطبقات يفترض فشل فحص رابط يومًا.",
            "راجع صلاحيات دور الخادم دوريًا: ما الذي يستطيع فعله لو سُرقت اعتمادياته المؤقتة؟ الإجابة يجب أن تكون: القليل جدًا ومسجلًا ومنبهًا.",
          ],
          en: [
            "The fetching service in a network segment without routes to sensitive internal services, egress rules to necessary destinations only, a least-privilege cloud role, and metadata requiring IMDSv2 headers with tight hop limits. Layered defense assuming URL checking fails someday.",
            "Review server role permissions periodically: what could stolen temporary credentials do? The answer must be: very little, logged and alerted.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nSSRF containment checklist:\n- Fetch service isolated: no routes to internal admin/data tiers\n- Egress allowlist for required destinations only\n- Cloud metadata: IMDSv2 required, hop limit 1\n- Server role least-privilege, credential use logged and alerted\n- Prefer direct upload / known providers over free URL fetch\nEOF",
          explanation: {
            ar: "احتواء شبكي وصلاحيات يحد أثر أي تجاوز فحص.",
            en: "Network and permission containment limiting any check bypass.",
          },
          expectedOutput: "IMDSv2 required, egress allowlist",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ألغِ الجلب الحر إن أمكن تصميميًا",
            en: "Tip: eliminate free fetching if design allows",
          },
          body: {
            ar: "رفع مباشر أو مزودون معروفون يلغي عائلة خطر كاملة بدل حراستها للأبد.",
            en: "Direct upload or known providers eliminate a whole risk family instead of guarding it forever.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حظر localhost نصيًا فقط",
          en: "Mistake: blocking localhost textually only",
        },
        body: {
          ar: "صيغ بديلة وDNS خاص يتجاوزانه؛ افحص العناوين المحلولة كلها.",
          en: "Alternate forms and private DNS bypass it; check all resolved addresses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اتباع تحويلات بلا إعادة فحص",
          en: "Mistake: following redirects without re-checking",
        },
        body: {
          ar: "رابط عام مسموح يحوّل لداخلي في خطوة واحدة.",
          en: "An allowed public URL redirects internally in one step.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: دور سحابي واسع وبيانات وصفية مفتوحة",
          en: "Mistake: broad cloud role and open metadata",
        },
        body: {
          ar: "SSRF واحد يسرق اعتماديات قوية؛ IMDSv2 وأقل امتياز وعزل شبكي.",
          en: "One SSRF steals powerful credentials; IMDSv2, least privilege, network isolation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم استيراد صورة برابط آمن",
          en: "Exercise: design safe image import by URL",
        },
        prompt: {
          ar: "صمم ميزة استيراد صورة: مخططات ومضيفون أو فحص عناوين وتحويلات ومهلة وحجم ونوع محتوى وعزل خدمة ورسائل خطأ.",
          en: "Design image import: schemes, hosts or address checks, redirects, timeout, size, content type, service isolation, and error messages.",
        },
        requirements: {
          ar: [
            "فحص وجهة كامل قبل اتصال وبعده تحويلًا.",
            "بديل تصميم يلغي الجلب الحر إن أمكن وتبريره.",
          ],
          en: [
            "Full destination check before connecting and after redirects.",
            "A design alternative eliminating free fetch if possible, justified.",
          ],
        },
        hint: {
          ar: "اسأل منتجيًا: هل يحتاج المستخدم رابطًا حرًا أم رفعًا مباشرًا يكفي؟",
          en: "Ask product-wise: does the user need a free URL or does direct upload suffice?",
        },
        solution: {
          language: "bash",
          code: "cat > ssrf-design.txt <<'EOF'\nSchemes https only; parse strictly; no embedded credentials\nResolve DNS, reject private/loopback/link-local/reserved addresses\nRedirects max 3, recheck each; timeout 5s; max 2MB; image types only\nFetch service isolated, egress allowlist, IMDSv2, narrow role\nGeneric user errors; detailed restricted logs\nEOF\ncat ssrf-design.txt",
          explanation: {
            ar: "تصميم طبقي يغلق الوجهة والتحويل والاحتواء معًا.",
            en: "Layered design closing destination, redirect, and containment together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة webhook صادر لعملاء",
          en: "Exercise: reviewing outbound customer webhooks",
        },
        prompt: {
          ar: "راجع خطة webhook: وجهات عملاء وتوقيع ومهلات وإعادة محاولة وفحص SSRF وسجلات، وحدد فجوات مسح وحجب.",
          en: "Review a webhook plan: customer destinations, signing, timeouts, retries, SSRF checks, and logs; identify scanning and denial gaps.",
        },
        requirements: {
          ar: [
            "فحص وجهة بمعايير الدرس نفسها.",
            "حدود إعادة محاولة تمنع تضخيم حجب.",
          ],
          en: [
            "Destination checks by this lesson's criteria.",
            "Retry bounds preventing denial amplification.",
          ],
        },
        hint: {
          ar: "webhook لوجهة داخلية الشكل يجب أن يرفض كأي جلب حر.",
          en: "A webhook to an internal-shaped destination must be rejected like any free fetch.",
        },
        solution: {
          language: "python",
          code: "WEBHOOK_POLICY={'schemes':['https'],'ssrf_check':'resolved addresses',\n 'timeout_s':5,'retries':3,'backoff':'exponential + jitter',\n 'signing':'HMAC over body+timestamp','generic_errors':True}\nprint(WEBHOOK_POLICY)",
          explanation: {
            ar: "سياسة webhook آمنة بوجهات مفحوصة وتوقيع وحدود.",
            en: "Safe webhook policy with checked destinations, signing, and bounds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SSRF يجعل خادمك وكيل مهاجم داخل شبكتك.",
      "قائمة سماح وفحص عناوين محلولة لا حظر نصي.",
      "كل تحويل وجهة جديدة تعاد حراستها.",
      "عزل شبكي وIMDSv2 وأقل امتياز احتواء أخير.",
      "إلغاء الجلب الحر تصميميًا أفضل حراسة.",
    ],
    takeawaysEn: [
      "SSRF makes your server an attacker proxy inside your network.",
      "Allowlist and resolved-address checks, not textual blocking.",
      "Every redirect is a new destination to re-guard.",
      "Network isolation, IMDSv2, least privilege as final containment.",
      "Eliminating free fetch by design is the best guard.",
    ],
    glossary: [
      {
        term: "تزوير الطلب من جهة الخادم (SSRF)",
        definition: {
          ar: "تزوير طلب خادمي لوجهات داخلية نيابة عن مهاجم.",
          en: "Server-side request forgery to internal destinations.",
        },
      },
      {
        term: "إعادة ربط DNS (DNS rebinding)",
        definition: {
          ar: "إعادة ربط DNS تغير العنوان بين فحص واتصال.",
          en: "DNS changing the address between check and connect.",
        },
      },
      {
        term: "الحركة الصادرة (Egress)",
        definition: {
          ar: "حركة صادرة من شبكتك لوجهات خارجية.",
          en: "Outbound traffic from your network to external destinations.",
        },
      },
      {
        term: "خدمة البيانات الوصفية الإصدار الثاني (IMDSv2)",
        definition: {
          ar: "بيانات وصفية سحابية بترويسة خاصة واجبة.",
          en: "Cloud metadata requiring a special header.",
        },
      },
      {
        term: "قائمة السماح (Allowlist)",
        definition: {
          ar: "قائمة سماح وجهات معروفة فقط.",
          en: "Known destinations only.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# طبقات SSRF\nlayers=['scheme allowlist','resolved-address check','redirect recheck','isolation']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr:
          "ميزة استيراد صورة تقبل أي رابط وتجلبه خادميًا بلا فحص. الخطر الأكبر؟",
        questionEn:
          "Image import accepts any URL and fetches server-side unchecked. Biggest risk?",
        optionsAr: [
          "SSRF لخدمات داخلية وبيانات وصفية باعتماديات",
          "بطء الصور",
          "كبر حجم الصورة",
          "غياب نص بديل",
        ],
        optionsEn: [
          "SSRF to internal services and credential metadata",
          "Slow images",
          "Large image size",
          "Missing alt text",
        ],
        answer: 0,
        explanationAr: "الخادم داخل الشبكة يصل ما لا يصله المهاجم مباشرة.",
        explanationEn:
          "The server inside the network reaches what the attacker cannot directly.",
      },
      {
        questionAr: "حظر كلمة localhost فقط مع قبول روابط حرة. الحكم؟",
        questionEn:
          "Blocking only the word localhost while accepting free URLs. Verdict?",
        optionsAr: [
          "كافٍ",
          "هش أمام صيغ بديلة وDNS يعيد عناوين خاصة",
          "كافٍ مع HTTPS",
          "يحتاج حد طول",
        ],
        optionsEn: [
          "Sufficient",
          "Fragile against alternate forms and DNS returning private addresses",
          "Sufficient with HTTPS",
          "Needs length limit",
        ],
        answer: 1,
        explanationAr: "الفحص على العناوين المحلولة الفعلية هو المعيار.",
        explanationEn: "Checking actual resolved addresses is the criterion.",
      },
      {
        questionAr:
          "رابط عام مسموح يحوّل تلقائيًا لعنوان داخلي دون إعادة فحص. العيب؟",
        questionEn:
          "An allowed public URL auto-redirects to an internal address without re-checking. Flaw?",
        optionsAr: [
          "لا عيب",
          "التحويل أسرع",
          "التحويل وجهة جديدة يجب فحصها بالقواعد نفسها",
          "يحتاج كوكيز",
        ],
        optionsEn: [
          "No flaw",
          "Redirect is faster",
          "Redirect is a new destination needing the same checks",
          "Needs cookies",
        ],
        answer: 2,
        explanationAr: "كل قفزة تحويل عبور حد ثقة جديد.",
        explanationEn: "Every redirect hop is a new trust-boundary crossing.",
      },
      {
        questionAr:
          "فحص روابط جيد لكن دور سحابي واسع وبيانات وصفية مفتوحة. الموقف؟",
        questionEn:
          "Good URL checking but broad cloud role and open metadata. Stance?",
        optionsAr: [
          "مكتمل",
          "احذف الفحص",
          "زد الصلاحيات",
          "احتواء ناقص: IMDSv2 وأقل امتياز وعزل شبكي طبقات واجبة",
        ],
        optionsEn: [
          "Complete",
          "Remove checking",
          "Increase permissions",
          "Incomplete containment: IMDSv2, least privilege, isolation required layers",
        ],
        answer: 3,
        explanationAr: "الدفاع بطبقات يفترض فشل طبقة يومًا.",
        explanationEn: "Layered defense assumes one layer fails someday.",
      },
    ],
  },
  {
    slug: "file-upload-path-traversal",
    titleAr:
      "رفع الملفات واجتياز المسارات (File Upload & Path Traversal): تحقق وتخزين معزول وأسماء لا تثق بها",
    titleEn:
      "File upload and path traversal: validation, isolated storage, and untrusted names",
    summaryAr:
      "رفع ملف قبول محتوى غريب إلى نظامك: سكربت يتنكر صورة، أرشيف يفك خارج مجلده، اسم ملف يجتاز مسارات لملفات نظام، وحجم يستنزف قرصًا. الدفاع منظومة: قائمة سماح أنواع بفحص محتوى لا امتداد، حدود حجم وعدد، أسماء مولدة خادميًا، تخزين خارج جذر الويب أو كائنات معزولة، إعادة ترميز صور، فحص برمجيات خبيثة، وتنزيل بترويسات آمنة وصلاحيات كائن.",
    summaryEn:
      "File upload accepts foreign content into your system: a script disguised as an image, an archive extracting outside its folder, a filename traversing paths to system files, a size exhausting disk. Defense is a system: type allowlists with content inspection not extensions, size and count limits, server-generated names, storage outside the web root or isolated object storage, image re-encoding, malware scanning, and downloads with safe headers and object permissions.",
    duration: "90 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html",
    prerequisitesAr: [
      "تحقق مدخلات وقوائم سماح وحدود حجم من الوحدة الأولى.",
      "صلاحيات كائنات وتفويض لكل ملف من درس التفويض.",
      "ملفات تجريبية آمنة في مختبرك فقط.",
    ],
    prerequisitesEn: [
      "Input validation, allowlists, size limits from unit one.",
      "Object permissions and per-file authorization from the authorization lesson.",
      "Safe test files in your lab only.",
    ],
    objectivesAr: [
      "تصميم قائمة سماح أنواع ملفات بفحص محتوى حقيقي لا امتداد وMIME معلن.",
      "تخزين مرفوعات بأسماء مولدة خارج جذر الويب بلا تنفيذ.",
      "صد اجتياز المسارات في أسماء وأرشيفات بمسارات مقيدة محققة.",
      "إعادة ترميز صور وفحص خبيث وحدود حجم وعدد ومعدل.",
      "تنزيل آمن بتفويض كائن وترويسات محتوى واسم عرض منقّى.",
    ],
    objectivesEn: [
      "Design file-type allowlists with real content inspection, not extension or declared MIME.",
      "Store uploads with generated names outside the web root, non-executable.",
      "Block path traversal in names and archives with verified constrained paths.",
      "Re-encode images, scan malware, limit size, count, and rate.",
      "Safe download with object authorization, content headers, sanitized display name.",
    ],
    explanationAr: [
      "لا تثق بثلاثة أشياء يرسلها العميل: اسم الملف وامتداده ونوع MIME المعلن؛ كلها نصوص يختارها المرسل. صورة مزعومة قد تحمل سكربتًا، وملف بامتداد مزدوج قد يفسره خادم مضبوط خطأ تنفيذًا، وSVG قد يحمل سكربتًا نشطًا. التحقق الحقيقي قائمة سماح أنواع تحتاجها الميزة فعلًا، وفحص محتوى بمكتبة تتعرف البنية الفعلية، ورفض ما لا يطابق، وإعادة ترميز الصور إلى صيغة نظيفة تزيل حمولات مخفية وبيانات وصفية حساسة كموقع GPS.",
      "التخزين يعزل الخطر: أسماء عشوائية مولدة خادميًا بلا علاقة باسم المستخدم، خارج جذر الويب أو في تخزين كائنات خاص، مجلد بلا صلاحية تنفيذ وإعداد خادم لا يفسر مرفوعات ككود أبدًا، وروابط تنزيل عبر تطبيق يفحص تفويض الكائن أو روابط موقعة قصيرة العمر. اسم العرض الأصلي يحفظ بيانات وصفية منقاة للعرض فقط لا مسارًا على القرص.",
      "اجتياز المسارات (Path Traversal) يستغل أسماء ومسارات فيها ../ للخروج من المجلد المقصود لملفات نظام أو مستخدمين آخرين، في الرفع والتنزيل وفك الأرشيفات (Zip Slip) حيث تحمل مدخلات الأرشيف مسارات مطلقة أو مجتازة. الضابط تطبيع المسار النهائي والتحقق أنه داخل المجلد المقصود بفحص بادئة مسار مطلق محقق، ورفض أسماء بفواصل مسارات، وفك أرشيف في عزل بحدود حجم وعدد وعمق ضد قنابل فك الضغط.",
      "طبقات إضافية: حدود حجم ملف وعدد ومعدل رفع لكل مستخدم وحصة تخزين، فحص برمجيات خبيثة قبل إتاحة الملف لآخرين مع حالة حجر أثناء الفحص، تنزيل بـContent-Disposition وnosniff ونوع محتوى صحيح من قائمتك، ومسح دوري لمرفوعات يتيمة وقديمة. وملفات حساسة تشفير تخزين وصلاحيات كائن وتسجيل وصول وتنزيل.",
    ],
    explanationEn: [
      "Trust none of three client-sent things: filename, extension, declared MIME type; all are sender-chosen text. A claimed image may carry script, a double-extension file may be interpreted as executable by a misconfigured server, and SVG may carry active script. Real validation is an allowlist of types the feature truly needs, content inspection by a library recognizing actual structure, rejecting mismatches, and re-encoding images into a clean format stripping hidden payloads and sensitive metadata like GPS location.",
      "Storage isolates danger: random server-generated names unrelated to user names, outside the web root or in private object storage, a non-executable folder with server config never interpreting uploads as code, and download links through an app checking object authorization or short-lived signed URLs. The original display name is kept as sanitized metadata for display only, never a disk path.",
      "Path traversal exploits names and paths containing ../ to escape the intended folder to system files or other users, in upload, download, and archive extraction (Zip Slip) where archive entries carry absolute or traversing paths. The control is normalizing the final path and verifying it lies inside the intended folder via checked absolute-path prefix, rejecting names with path separators, and extracting archives in isolation with size, count, and depth limits against decompression bombs.",
      "Additional layers: file size, count, and per-user upload-rate limits with storage quotas; malware scanning before making files available to others with quarantine state during scanning; download with Content-Disposition, nosniff, and correct content type from your list; periodic cleanup of orphaned and old uploads. Sensitive files get storage encryption, object permissions, and access/download logging.",
    ],
    sections: [
      {
        title: {
          ar: "تحقق محتوى وإعادة ترميز قبل القبول",
          en: "Content validation and re-encoding before acceptance",
        },
        paragraphs: {
          ar: [
            "خط قبول صارم: حجم ضمن حد، نوع محتوى مكتشف من بنية الملف ضمن قائمة سماح، أبعاد صورة معقولة، إعادة ترميز لصيغة نظيفة، فحص خبيث، ثم إتاحة. أي فشل رفض وحذف مؤقت وتسجيل، لا قبول جزئي بمحتوى مشبوه.",
            "SVG قرار خاص: إما رفضه إن لم يلزم، أو تعقيمه كXML نشط بإزالة سكربتات ومعالجات وروابط خارجية، وتقديمه بنوع وترويسات تمنع تنفيذه بأصل موقعك.",
          ],
          en: [
            "A strict acceptance pipeline: size within limit, content type detected from file structure within allowlist, sane image dimensions, re-encode to clean format, malware scan, then availability. Any failure means rejection, temp deletion, and logging—never partial acceptance of suspicious content.",
            "SVG is a special decision: reject it if unneeded, or sanitize it as active XML removing scripts, handlers, and external references, serving it with type and headers preventing execution at your origin.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\nclass Reject(Exception): pass\ndef detect_content_type(file): return file.content_type\ndef reencode_image(file): return file\ndef scan_malware(file): pass\ndef generate_random_name(): return \"a1b2c3.png\"\ndef save_outside_webroot(name, file): print(\"stored outside web root:\", name)\n# رسم خط قبول رفع\nALLOWED = {'image/png', 'image/jpeg', 'image/webp'}\ndef accept_upload(file, user):\n    if file.size > 5_000_000: raise Reject('too large')\n    detected = detect_content_type(file)  # من بايتات، لا اسم/ترويسة MIME\n    if detected not in ALLOWED: raise Reject('type not allowed')\n    clean = reencode_image(file)          # يجرد حمولات + EXIF GPS\n    scan_malware(clean)                   # حجر حتى نظيف\n    stored_name = generate_random_name()  # أبدًا اسم ملف مستخدم على قرص\n    save_outside_webroot(stored_name, clean)\n    return stored_name\nprint(accept_upload(SimpleNamespace(size=1000, content_type=\"image/png\"), user=\"sara\"))",
          explanation: {
            ar: "قبول بخطوات متسلسلة لا يمر منها مشبوه.",
            en: "Sequential acceptance steps no suspicious file passes.",
          },
          expectedOutput: "stored outside web root: a1b2c3.png\na1b2c3.png",
        },
        table: {
          title: {
            ar: "قرار: خطر رفع وضابطه الأساسي وطبقته",
            en: "Decision: upload risk, core control, and layer",
          },
          headers: {
            ar: ["الخطر", "الضابط الأساسي", "طبقة معززة"],
            en: ["Risk", "Core control", "Reinforcing layer"],
          },
          rows: [
            {
              cellsAr: [
                "سكربت متنكر صورة",
                "فحص محتوى وقائمة سماح وإعادة ترميز",
                "تخزين بلا تنفيذ خارج جذر الويب",
              ],
              cellsEn: [
                "Script disguised as image",
                "Content check, allowlist, re-encode",
                "Non-executable storage outside web root",
              ],
            },
            {
              cellsAr: [
                "اجتياز مسار باسم ملف",
                "اسم مولد خادميًا ومسار مقيد محقق",
                "معرف كائن بدل مسار عميل",
              ],
              cellsEn: [
                "Traversal via filename",
                "Server-generated name, verified constrained path",
                "Object ID instead of client path",
              ],
            },
            {
              cellsAr: [
                "أرشيف Zip Slip وقنبلة فك",
                "فحص مدخلات وحدود حجم وعدد وعمق",
                "عزل فك ورفض روابط رمزية",
              ],
              cellsEn: [
                "Zip Slip and decompression bomb",
                "Entry checks, size/count/depth limits",
                "Isolated extraction, reject symlinks",
              ],
            },
            {
              cellsAr: [
                "ملف خبيث لآخرين",
                "فحص خبيث وحجر حتى نظافة",
                "تنزيل آمن وتسجيل وحد معدل",
              ],
              cellsEn: [
                "Malicious file to others",
                "Malware scan, quarantine until clean",
                "Safe download, logging, rate limits",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: امتداد وMIME معلن ليسا تحققًا",
            en: "Warning: extension and declared MIME are not validation",
          },
          body: {
            ar: "كلاهما نص من العميل؛ بنية المحتوى الفعلية وإعادة الترميز هما الفحص.",
            en: "Both are client text; actual content structure and re-encoding are the inspection.",
          },
        },
      },
      {
        title: {
          ar: "مسارات مقيدة: تطبيع وتحقق بادئة قبل أي فتح ملف",
          en: "Constrained paths: normalize and prefix-check before opening any file",
        },
        paragraphs: {
          ar: [
            "أي مسار يبنى من مدخل — تنزيل بمعرف أو اسم أو مدخل أرشيف — يطبّع لمسار مطلق ويتحقق أنه داخل المجلد المقصود، وإلا رفض. معرفات كائنات في قاعدة بياناتك تربط مستخدمًا بملفه فلا يحتاج العميل إرسال مسار أصلًا؛ أفضل مسار هو الذي لا يرسله العميل.",
            "فك أرشيفات بحدود: عدد مدخلات وحجم مفكوك إجمالي ونسبة ضغط وعمق تداخل، ورفض روابط رمزية ومسارات مطلقة داخل الأرشيف.",
          ],
          en: [
            "Any path built from input—download by ID or name, archive entry—is normalized to an absolute path verified inside the intended folder, else rejected. Object IDs in your database link users to files so clients need not send paths at all; the best path is one the client never sends.",
            "Archive extraction with limits: entry count, total extracted size, compression ratio, nesting depth, rejecting symlinks and absolute paths inside archives.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# حل مسار آمن داخل مجلد قاعدة مقصود\nfrom pathlib import Path\nBASE = Path('/var/app/uploads').resolve()\ndef safe_path(user_supplied_name):\n    candidate = (BASE / user_supplied_name).resolve()\n    if BASE not in candidate.parents and candidate != BASE:\n        raise ValueError('path escapes upload directory')\n    return candidate\n# Prefer object IDs from DB over client-supplied paths entirely\nprint(safe_path(\"photo.png\"))\ntry:\n    safe_path(\"../../etc/passwd\")\nexcept ValueError as e:\n    print(e, \"(rejected)\")",
          explanation: {
            ar: "مسار مطلق مطبّع داخل المجلد المقصود أو رفض صريح.",
            en: "Normalized absolute path inside the intended folder or explicit rejection.",
          },
          expectedOutput: "/var/app/uploads/photo.png\npath escapes upload directory (rejected)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: روابط رمزية قد تهزم فحص بادئة ساذج",
            en: "Note: symlinks can defeat naive prefix checks",
          },
          body: {
            ar: "resolve الحقيقي ورفض روابط أرشيف رمزية يسدان باب الخروج المقنع.",
            en: "Real resolution and rejecting archive symlinks close the disguised exit.",
          },
        },
      },
      {
        title: {
          ar: "تنزيل آمن بتفويض وترويسات واسم منقّى",
          en: "Safe download with authorization, headers, sanitized name",
        },
        paragraphs: {
          ar: [
            "تنزيل يمر بتطبيقك: مصادقة وتفويض كائن، نوع محتوى من قائمتك لا من الملف، Content-Disposition باسم عرض منقّى من فواصل واقتباسات، nosniff، وCSP sandbox للملفات النشطة المحتملة. روابط موقعة قصيرة العمر لغرض واحد عند الحاجة لتخزين كائنات مباشر.",
            "سجل تنزيلات ملفات حساسة ونبّه على أنماط جماعية شاذة؛ تسريب ملفات يبدأ غالبًا بتنزيلات شرعية الشكل مفرطة.",
          ],
          en: [
            "Downloads pass through your app: authentication and object authorization, content type from your list not the file, Content-Disposition with display name sanitized of separators and quotes, nosniff, and CSP sandbox for potentially active files. Short-lived single-purpose signed URLs when direct object storage is needed.",
            "Log sensitive-file downloads and alert on abnormal bulk patterns; file leaks often begin with excessive legitimate-shaped downloads.",
          ],
        },
        code: {
          language: "http",
          snippet:
            '# رسم استجابة تنزيل آمن\nContent-Type: image/png\nContent-Disposition: attachment; filename="report.png"\nX-Content-Type-Options: nosniff\nContent-Security-Policy: sandbox\nCache-Control: private, no-store',
          explanation: {
            ar: "ترويسات تنزيل تمنع تنفيذًا وتخمينًا وتخزينًا مشتركًا.",
            en: "Download headers preventing execution, guessing, and shared caching.",
          },
          expectedOutput: "attachment + nosniff + sandbox",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حجر المرفوع حتى يكتمل فحصه",
            en: "Tip: quarantine uploads until scanning completes",
          },
          body: {
            ar: "حالة «قيد الفحص» لا رابط لها لآخرين حتى نظافة مؤكدة؛ السرعة لا تبرر نشر مشبوه.",
            en: "A 'scanning' state with no link for others until confirmed clean; speed never justifies publishing suspicious content.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين مرفوعات داخل جذر الويب بأسماء مستخدمين",
          en: "Mistake: storing uploads in web root with user names",
        },
        body: {
          ar: "ملف واحد مفسر ككود يصبح تنفيذ خادم؛ أسماء مولدة وخارج الجذر وبلا تنفيذ.",
          en: "One file interpreted as code becomes server execution; generated names, outside root, non-executable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول SVG كصورة عادية بلا تعقيم",
          en: "Mistake: accepting SVG as an ordinary image unsanitized",
        },
        body: {
          ar: "SVG XML نشط قد يحمل سكربتًا بأصل موقعك؛ ارفض أو عقّم وقدم بأمان.",
          en: "SVG is active XML possibly carrying script at your origin; reject or sanitize and serve safely.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فك أرشيف بلا فحص مدخلات وحدود",
          en: "Mistake: extracting archives without entry checks and limits",
        },
        body: {
          ar: "Zip Slip يكتب خارج المجلد وقنبلة فك تستنزف القرص؛ فحص وحدود وعزل.",
          en: "Zip Slip writes outside the folder and bombs exhaust disk; checks, limits, isolation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط قبول صور ملف شخصي",
          en: "Exercise: profile-picture acceptance pipeline",
        },
        prompt: {
          ar: "صمم قبول صور ملف: أنواع وحجم وأبعاد وفحص محتوى وإعادة ترميز وإزالة EXIF وتخزين وتنزيل وعرض آمن.",
          en: "Design profile-picture acceptance: types, size, dimensions, content check, re-encode, EXIF removal, storage, download, safe display.",
        },
        requirements: {
          ar: ["كل خطوة وفشلها يعني رفضًا صريحًا.", "قرار SVG مبرر."],
          en: [
            "Each step whose failure means explicit rejection.",
            "A justified SVG decision.",
          ],
        },
        hint: {
          ar: "موقع GPS في EXIF تسريب خصوصية يزيله إعادة الترميز.",
          en: "GPS location in EXIF is a privacy leak re-encoding removes.",
        },
        solution: {
          language: "bash",
          code: "cat > avatar-pipeline.txt <<'EOF'\nAllow png/jpeg/webp by content detection, max 5MB, sane dimensions\nRe-encode to webp, strip EXIF, malware scan, حجر حتى نظيف\nRandom name, private object storage, signed short URLs\nSVG rejected for avatars; display via img with nosniff\nEOF\ncat avatar-pipeline.txt",
          explanation: {
            ar: "خط قبول كامل من فحص محتوى إلى عرض آمن.",
            en: "A full acceptance pipeline from content check to safe display.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنزيل مستندات حساسة بصلاحيات",
          en: "Exercise: sensitive document download with permissions",
        },
        prompt: {
          ar: "مستندات عملاء تنزّل بمعرف كائن. صمم تفويضًا وترويسات وسجلًا وحد معدل وروابط موقعة عند الحاجة واختبار حسابين.",
          en: "Customer documents download by object ID. Design authorization, headers, logging, rate limits, signed URLs when needed, and two-account tests.",
        },
        requirements: {
          ar: [
            "فحص ملكية قبل أي بايت يرسل.",
            "اختبار حسابين لتنزيل مستند الغير.",
          ],
          en: [
            "Ownership check before any byte is sent.",
            "Two-account test for another's document download.",
          ],
        },
        hint: {
          ar: "معرف الكائن لا مسار ملف؛ الخادم وحده يعرف موضع التخزين.",
          en: "Object ID, not file path; only the server knows storage location.",
        },
        solution: {
          language: "python",
          code: "def download(user, doc_id):\n    doc = db.query(Doc).filter_by(id=doc_id, owner_id=user.id).first()\n    if not doc: raise NotFound()\n    audit_log(user, 'download', doc_id)\n    return send_file(doc.storage_key,\n        content_type=doc.safe_type, as_attachment=True,\n        download_name=sanitize_filename(doc.display_name))",
          explanation: {
            ar: "تفويض كائن وترويسات آمنة وسجل قبل إرسال المحتوى.",
            en: "Object authorization, safe headers, and logging before sending content.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اسم وامتداد وMIME من العميل ادعاءات لا تحقق.",
      "فحص محتوى وإعادة ترميز وحجر وفحص خبيث قبل إتاحة.",
      "أسماء مولدة وتخزين معزول بلا تنفيذ خارج جذر الويب.",
      "مسارات مقيدة محققة في رفع وتنزيل وأرشيفات.",
      "تنزيل بتفويض كائن وترويسات آمنة وسجل.",
    ],
    takeawaysEn: [
      "Client name, extension, and MIME are claims, not validation.",
      "Content check, re-encode, quarantine, malware scan before availability.",
      "Generated names and isolated non-executable storage outside web root.",
      "Verified constrained paths in upload, download, and archives.",
      "Download with object authorization, safe headers, and logging.",
    ],
    glossary: [
      {
        term: "اجتياز المسارات (Path traversal)",
        definition: {
          ar: "اجتياز مسارات للخروج من مجلد مقصود.",
          en: "Escaping an intended folder via crafted paths.",
        },
      },
      {
        term: "انزلاق الأرشيف خارج المجلد (Zip Slip)",
        definition: {
          ar: "مدخلات أرشيف تكتب خارج مجلد الفك.",
          en: "Archive entries writing outside the extraction folder.",
        },
      },
      {
        term: "تخمين نوع المحتوى (Content sniffing)",
        definition: {
          ar: "تخمين نوع محتوى قد ينفذ ملفًا ككود.",
          en: "Type guessing that may execute a file as code.",
        },
      },
      {
        term: "الحجر (Quarantine)",
        definition: {
          ar: "حجر مرفوع حتى اكتمال فحصه ونظافته.",
          en: "Holding uploads until scanning confirms cleanliness.",
        },
      },
      {
        term: "الرابط الموقّع (Signed URL)",
        definition: {
          ar: "رابط موقع قصير العمر لغرض وكائن محددين.",
          en: "Short-lived signed link for a specific purpose and object.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# خط رفع\nsteps=['allowlist by content','re-encode','scan','random name','isolated storage']\nprint(' -> '.join(steps))",
    quiz: [
      {
        questionAr:
          "صورة مزعومة بامتداد png وMIME صورة لكن محتواها سكربت. الضابط الذي يصيدها؟",
        questionEn:
          "A claimed png image with image MIME but script content. Which control catches it?",
        optionsAr: [
          "فحص الامتداد",
          "فحص محتوى فعلي وإعادة ترميز ورفض عدم تطابق",
          "حد طول الاسم",
          "كوكي جلسة",
        ],
        optionsEn: [
          "Extension check",
          "Real content inspection, re-encoding, mismatch rejection",
          "Name length limit",
          "Session cookie",
        ],
        answer: 1,
        explanationAr: "ادعاءات العميل لا تحقق؛ البنية الفعلية هي الفحص.",
        explanationEn:
          "Client claims are not validation; actual structure is the inspection.",
      },
      {
        questionAr:
          "مرفوعات تخزن في جذر الويب بأسماء مستخدمين وقابلة للتنفيذ. أخطر نتيجة؟",
        questionEn:
          "Uploads stored in web root with user names, executable. Most dangerous result?",
        optionsAr: [
          "بطء عرض",
          "كبر أسماء",
          "غياب صور مصغرة",
          "ملف مزروع ينفذ ككود خادم بصلاحيات التطبيق",
        ],
        optionsEn: [
          "Slow display",
          "Long names",
          "Missing thumbnails",
          "Planted file executes as server code with app privileges",
        ],
        answer: 3,
        explanationAr: "عزل التخزين ومنع التنفيذ يقطعان سلسلة الاستغلال.",
        explanationEn:
          "Storage isolation and non-execution cut the exploitation chain.",
      },
      {
        questionAr:
          "أرشيف مدخلاته تحمل مسارات ../ خارج مجلد الفك. العائلة والضابط؟",
        questionEn:
          "Archive entries carry ../ paths outside the extraction folder. Family and control?",
        optionsAr: [
          "Zip Slip واجتياز مسار؛ تطبيع وتحقق بادئة وحدود فك",
          "XSS وترميز",
          "CSRF ورمز",
          "SSRF وقائمة سماح",
        ],
        optionsEn: [
          "Zip Slip and traversal; normalize, prefix-verify, extraction limits",
          "XSS and encoding",
          "CSRF and token",
          "SSRF and allowlist",
        ],
        answer: 0,
        explanationAr: "كل مدخل أرشيف مسار غير موثوق حتى يتحقق احتواؤه.",
        explanationEn:
          "Every archive entry is an untrusted path until containment is verified.",
      },
      {
        questionAr: "تنزيل مستند بمسار ملف يرسله العميل دون فحص ملكية. عيبان؟",
        questionEn:
          "Document download by client-sent file path without ownership check. Two flaws?",
        optionsAr: [
          "لا عيب",
          "بطء فقط",
          "اجتياز مسارات وكسر تفويض كائن معًا",
          "يحتاج ضغطًا",
        ],
        optionsEn: [
          "No flaw",
          "Slowness only",
          "Path traversal and broken object authorization together",
          "Needs compression",
        ],
        answer: 2,
        explanationAr: "معرف كائن وفحص ملكية ومسار خادمي وحده الحل.",
        explanationEn:
          "Object ID, ownership check, and server-only path are the solution.",
      },
    ],
  },
  {
    slug: "secrets-cryptography-data-protection",
    titleAr:
      "الأسرار والتشفير وحماية البيانات (Secrets, Cryptography & Data Protection): إدارة مفاتيح وتصغير بيانات وسجلات نظيفة",
    titleEn:
      "Secrets, cryptography, and data protection: key management, data minimization, clean logs",
    summaryAr:
      "سر واحد في مستودع كود أو سجل أو نسخة احتياطية قد يفتح قاعدة بياناتك وسحابتك كلها. نبني حماية بيانات عملية: أسرار في مدير أسرار بتدوير وأقل وصول، تشفير نقل وتخزين بمفاتيح مدارة منفصلة عن البيانات، تصنيف وتصغير واحتفاظ محدود، تجزئة كلمات مرور وتشفير حقول حساسة عند الحاجة، وسجلات ونسخ لا تسرب ما تحميه، وخطة تسرب سر جاهزة قبل وقوعه.",
    summaryEn:
      "One secret in a code repository, log, or backup can open your whole database and cloud. We build practical data protection: secrets in a secrets manager with rotation and least access, transit and storage encryption with managed keys separate from data, classification, minimization, and limited retention, password hashing and sensitive-field encryption when needed, logs and backups that do not leak what they protect, and a secret-leak plan ready before it happens.",
    duration: "90 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html",
    prerequisitesAr: [
      "مصادقة وتجزئة كلمات وترويسات TLS من دروس سابقة.",
      "مدخل الأمن: تشفير تطبيقي وحماية بيانات بعمق مدخل.",
      "لا أسرار حقيقية في أمثلة أو تمارين أبدًا؛ قيم افتراضية فقط.",
    ],
    prerequisitesEn: [
      "Authentication, password hashing, and TLS headers from earlier lessons.",
      "Security foundations: applied cryptography and data protection at intro depth.",
      "No real secrets in examples or exercises ever; fictional values only.",
    ],
    objectivesAr: [
      "إدارة أسرار بمدير أسرار وتدوير وأقل وصول وفصل بيئات.",
      "اختيار تشفير تخزين ونقل بمفاتيح مدارة منفصلة عن البيانات.",
      "تصنيف بيانات وتصغيرها وتحديد احتفاظ وحذف آمن.",
      "حماية سجلات ونسخ احتياطية من تسريب أسرار وبيانات حساسة.",
      "تنفيذ خطة تسرب سر: إبطال وتدوير وتحقيق وإشعار.",
    ],
    objectivesEn: [
      "Manage secrets with a secrets manager, rotation, least access, environment separation.",
      "Choose storage and transit encryption with managed keys separate from data.",
      "Classify and minimize data, define retention and secure deletion.",
      "Protect logs and backups from leaking secrets and sensitive data.",
      "Execute a secret-leak plan: revoke, rotate, investigate, notify.",
    ],
    explanationAr: [
      "الأسرار — مفاتيح API وكلمات قواعد بيانات ومفاتيح توقيع واعتماديات سحابية — لا تعيش في كود أو مستودع أو صورة حاوية أو رسالة محادثة. مكانها مدير أسرار (Secrets Manager) أو متغيرات بيئة حقن آمنة وقت التشغيل، بوصول أقل امتياز لكل خدمة وبيئة منفصلة، وتدوير دوري وفوري عند اشتباه، وسجل وصول. سر وصل مستودعًا ولو حذف لاحقًا يعد مسربًا: تاريخ Git ونسخه يحفظانه، فالإبطال والتدوير أولًا لا الحذف الشكلي.",
      "تشفير التخزين طبقات: قرص أو قاعدة بيانات مشفرة بمفاتيح مدارة (KMS) منفصلة عن البيانات وبصلاحيات فك مقيدة ومدققة، وحقول حساسة بعينها — رموز وبيانات دفع وصحية — بتشفير تطبيقي موثق (AES-GCM بمفاتيح مدارة وnonce فريد) حيث يلزم تحكم أدق. لا تشفير منزلي ولا خوارزميات مهجورة ولا مفاتيح بجانب بياناتها. وكلمات المرور تجزئة بطيئة لا تشفير كما تعلمنا، وبيانات دفع عند مزود دفع متخصص لا عندك إن أمكن.",
      "أقوى حماية لبيانات لا تجمعها: تصنيف ما عندك (عام وداخلي وحساس وشديد الحساسية)، جمع أقل لازم لغرض معلن، احتفاظ محدود بمواعيد حذف آلية، وإخفاء هوية أو تجميع للإحصاءات. كل حقل حساس إضافي التزام حماية وتسريب محتمل وطلب حذف مستقبلي. وبيانات اختبار افتراضية لا نسخ إنتاج في بيئات تطوير أقل حماية.",
      "سجلات ونسخ احتياطية أصول حساسة بذاتها: لا كلمات مرور ولا رموز ولا بيانات دفع في سجلات، تنقية حقول حساسة قبل الكتابة، وصول مقيد واحتفاظ محدود للسجلات، ونسخ مشفرة بمفاتيح منفصلة واختبار استعادة وحذف منتهي. وخطة تسرب سر مكتوبة: إبطال وتدوير فوري، تحديد نطاق وصول السر وزمنه من السجلات، إشعار داخلي وخارجي بحسب التزام، وإصلاح سبب الوصول لا السر وحده.",
    ],
    explanationEn: [
      "Secrets—API keys, database passwords, signing keys, cloud credentials—never live in code, repositories, container images, or chat messages. Their home is a secrets manager or securely injected environment variables at runtime, with least-privilege access per service, separate environments, periodic and immediate-on-suspicion rotation, and access logging. A secret reaching a repository, even if later deleted, counts as leaked: Git history and its copies preserve it, so revoke and rotate first, not cosmetic deletion.",
      "Storage encryption is layered: disk or database encryption with managed keys (KMS) separate from data, restricted audited decryption permissions, and specific sensitive fields—tokens, payment and health data—with authenticated application encryption (AES-GCM with managed keys and unique nonces) where finer control is needed. No homemade cryptography, abandoned algorithms, or keys beside their data. Passwords are slow hashing, not encryption, as learned; payment data belongs with a specialized payment provider, not you, where possible.",
      "The strongest protection is data you never collect: classify what you hold (public, internal, sensitive, highly sensitive), collect the minimum for a declared purpose, retain limited periods with automatic deletion dates, anonymize or aggregate for statistics. Every extra sensitive field is a protection obligation, potential leak, and future deletion request. Test data is fictional, never production copies in less-protected development environments.",
      "Logs and backups are sensitive assets themselves: no passwords, tokens, or payment data in logs; sanitize sensitive fields before writing; restricted access and limited retention for logs; backups encrypted with separate keys, tested restore, and expired deletion. A written secret-leak plan: immediate revoke and rotate, scope the secret's access and timeframe from logs, internal and external notification per obligations, and fix the cause of exposure, not only the secret.",
    ],
    sections: [
      {
        title: {
          ar: "أسرار بمدير وتدوير وفصل بيئات",
          en: "Secrets with a manager, rotation, and environment separation",
        },
        paragraphs: {
          ar: [
            "كل خدمة هوية خاصة بها تقرأ أسرار حاجتها فقط من مدير أسرار وقت التشغيل، وبيئات تطوير واختبار وإنتاج بأسرار منفصلة تمامًا، وتدوير مجدول بلا توقف بتداخل مفاتيح قديم وجديد فترة انتقال، وتنبيه وصول شاذ.",
            "فحص مستودعات آلي عن أسرار قبل الدمج وبعده، وخطافات منع إيداع، وثقافة إبلاغ بلا لوم عند تسرب عرضي لأن الإبطال السريع أهم من إخفاء الخطأ.",
          ],
          en: [
            "Each service has its own identity reading only its needed secrets from a secrets manager at runtime; development, test, and production environments have fully separate secrets; scheduled rotation without downtime via old/new key overlap during transition; anomalous-access alerts.",
            "Automated repository secret scanning before and after merge, commit-blocking hooks, and blame-free reporting culture for accidental leaks because fast revocation beats hiding mistakes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فحوص نظافة سر لمستودعك الخاص (مسح قراءة فقط)\n# استخدم ماسحًا مدققًا في CI؛ أبدًا تطبع قيم سر موجودة في سجلات\ngit log --oneline -5\ncat <<'EOF'\nRules: no secrets in code/images/chat; manager + runtime injection\nSeparate envs; least-privilege service identity; scheduled rotation\nLeaked secret = revoke/rotate first, investigate second\nEOF",
          explanation: {
            ar: "قواعد أسرار معلنة وفحص آلي لا يطبع القيم.",
            en: "Declared secret rules and automated scanning never printing values.",
          },
          expectedOutput: "revoke/rotate first",
        },
        table: {
          title: {
            ar: "قرار: أصل حساس وحمايته الأساسية",
            en: "Decision: sensitive asset and its core protection",
          },
          headers: {
            ar: ["الأصل", "الحماية", "ملاحظة"],
            en: ["Asset", "Protection", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "مفاتيح API واعتماديات",
                "مدير أسرار وتدوير وأقل وصول",
                "لا كود ولا سجل ولا محادثة",
              ],
              cellsEn: [
                "API keys and credentials",
                "Secrets manager, rotation, least access",
                "Never code, logs, or chat",
              ],
            },
            {
              cellsAr: [
                "حقول شديدة الحساسية",
                "تشفير تطبيقي موثق بمفتاح KMS",
                "nonce فريد وفك مدقق",
              ],
              cellsEn: [
                "Highly sensitive fields",
                "Authenticated app encryption, KMS key",
                "Unique nonce, audited decrypt",
              ],
            },
            {
              cellsAr: [
                "كلمات مرور",
                "تجزئة Argon2id مملحة",
                "لا تشفير قابل للفك",
              ],
              cellsEn: [
                "Passwords",
                "Salted Argon2id hashing",
                "Never reversible encryption",
              ],
            },
            {
              cellsAr: [
                "سجلات ونسخ احتياطية",
                "تنقية وتشفير واحتفاظ محدود",
                "أصول حساسة بذاتها",
              ],
              cellsEn: [
                "Logs and backups",
                "Sanitization, encryption, limited retention",
                "Sensitive assets themselves",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف سر من آخر إيداع لا يلغي تسربه",
            en: "Warning: deleting a secret from the latest commit does not unleak it",
          },
          body: {
            ar: "التاريخ والنسخ والفروع تحفظه؛ أبطل ودوّر ثم نظف التاريخ إن لزم.",
            en: "History, copies, and forks preserve it; revoke and rotate, then clean history if needed.",
          },
        },
      },
      {
        title: {
          ar: "تشفير حقول حساسة بمفاتيح مدارة منفصلة",
          en: "Encrypting sensitive fields with separate managed keys",
        },
        paragraphs: {
          ar: [
            "حقول شديدة الحساسية تشفر تطبيقيًا بمكتبة موثوقة وخوارزمية موثقة ومفتاح من KMS لا يغادر حدوده إلا بعمليات فك مدققة، وnonce فريد لكل عملية، وبيانات مرتبطة تربط النص المشفر بسياقه. تدوير مفاتيح بإعادة تشفير تدريجية وإصدارات مفاتيح معلنة في النص المشفر.",
            "بحث وفهرسة على حقول مشفرة مقايضة تصميم واعية؛ لا تضعف التشفير لراحة استعلام دون تقييم خطر موثق وبدائل كرموز بحث مجزأة محدودة الغرض.",
          ],
          en: [
            "Highly sensitive fields are application-encrypted with a trusted library, authenticated algorithm, and a KMS key leaving its boundary only via audited decrypt operations, unique nonce per operation, and associated data binding ciphertext to context. Key rotation via gradual re-encryption with key versions declared in ciphertext.",
            "Search and indexing over encrypted fields is a conscious design tradeoff; never weaken encryption for query convenience without documented risk assessment and alternatives like purpose-limited hashed search tokens.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nfrom types import SimpleNamespace\nuser = SimpleNamespace(id=7)\nsensitive_value = \"tok_live_example\"\ndef kms_encrypt(key_id, plaintext, context): return \"ciphertext-for:\" + context[\"purpose\"]\ndef store(ciphertext): print(\"stored:\", ciphertext)\n# مفهوم تشفير حقل: مفتاح مدار، خوارزمية مصادقة\n# استخدم KMS سحابتك / مكتبة مدققة؛ أبدًا تخترع تشفيرًا أو تخزن مفتاحًا بجانب بيانات\nciphertext = kms_encrypt(key_id='app-field-key-v3',\n                         plaintext=sensitive_value,\n                         context={'purpose': 'billing-token', 'user_id': user.id})\nstore(ciphertext)  # key stays in KMS, decrypt is audited and least-privilege\nprint(\"key stays in KMS\")",
          explanation: {
            ar: "مفتاح مدارة منفصل وسياق مرتبط وفك مدقق.",
            en: "Separate managed key, bound context, audited decryption.",
          },
          expectedOutput: "stored: ciphertext-for:billing-token\nkey stays in KMS",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تشفير بلا إدارة مفاتيح مسرحية أمان",
            en: "Note: encryption without key management is security theater",
          },
          body: {
            ar: "مفتاح بجانب بياناته أو بصلاحيات واسعة يلغي قيمة التشفير عند أول اختراق.",
            en: "A key beside its data or with broad permissions cancels encryption value at first breach.",
          },
        },
      },
      {
        title: {
          ar: "سجلات نظيفة ونسخ مشفرة واحتفاظ محدود",
          en: "Clean logs, encrypted backups, limited retention",
        },
        paragraphs: {
          ar: [
            "تنقية سجلات بقائمة حقول محظورة وأنماط رموز قبل الكتابة، ومعرفات طلب للتشخيص بدل بيانات حساسة، ووصول سجلات مقيد بأدوار ومراجعة. نسخ احتياطية مشفرة بمفاتيح منفصلة واختبار استعادة دوري وحذف منتهي موثق يشمل نسخًا خارج الموقع.",
            "احتفاظ ببيانات وسجلات ونسخ بمواعيد معلنة لكل صنف؛ ما لا موعد حذف له يتراكم خطرًا وكلفة والتزامًا.",
          ],
          en: [
            "Log sanitization with forbidden-field lists and token patterns before writing, request IDs for diagnosis instead of sensitive data, role-restricted log access with review. Backups encrypted with separate keys, periodic restore tests, documented expired deletion including off-site copies.",
            "Retention for data, logs, and backups with declared dates per class; whatever has no deletion date accumulates risk, cost, and obligation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# رسم تعقيم سجل: أبدًا تسجّل أسرارًا أو حقولًا حساسة\nSENSITIVE = {'password', 'token', 'authorization', 'card', 'secret'}\ndef clean_log(event):\n    return {k: ('[redacted]' if k.lower() in SENSITIVE else v)\n            for k, v in event.items()}\nprint(clean_log({'user_id': 7, 'action': 'login', 'token': 'abc'}))",
          explanation: {
            ar: "تنقية قبل الكتابة لا بحث بعد التسرب.",
            en: "Sanitize before writing, not search after leaking.",
          },
          expectedOutput:
            "{'user_id': 7, 'action': 'login', 'token': '[redacted]'}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عامل النسخة الاحتياطية كقاعدة بيانات كاملة",
            en: "Tip: treat a backup as a complete database",
          },
          body: {
            ar: "حمايتها وتشفيرها ووصولها وحذفها بمعايير الأصل نفسه لا أقل.",
            en: "Its protection, encryption, access, and deletion meet the original's standards, no less.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر إنتاج في بيئة تطوير للراحة",
          en: "Mistake: production secret in development for convenience",
        },
        body: {
          ar: "بيئة أقل حماية تحمل مفاتيح المملكة؛ أسرار منفصلة لكل بيئة دائمًا.",
          en: "A less-protected environment holding kingdom keys; separate secrets per environment always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير منزلي أو خوارزمية مهجورة",
          en: "Mistake: homemade encryption or abandoned algorithm",
        },
        body: {
          ar: "مكتبات موثوقة وخوارزميات موثقة حديثة ومفاتيح مدارة وحدها تصلح.",
          en: "Trusted libraries, modern authenticated algorithms, and managed keys only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بيانات حساسة في سجلات ونسخ بلا حماية",
          en: "Mistake: sensitive data in unprotected logs and backups",
        },
        body: {
          ar: "التسرب يأتي من النسخة المنسية لا من الباب المحروس؛ احمِ النسخ كالأصل.",
          en: "Leaks come from forgotten copies, not the guarded door; protect copies like originals.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تسرب مفتاح API",
          en: "Exercise: API key leak plan",
        },
        prompt: {
          ar: "مفتاح API ظهر في مستودع عام. اكتب خطوات أول ساعة: إبطال وتدوير ونطاق وصول وتحقيق سجلات وإشعار وإصلاح سبب وفحص مستودعات.",
          en: "An API key appeared in a public repository. Write first-hour steps: revoke, rotate, access scope, log investigation, notification, cause fix, repository scanning.",
        },
        requirements: {
          ar: [
            "ترتيب يبدأ بالإبطال لا بالتنظيف الشكلي.",
            "تحديد نطاق من سجلات وصول المفتاح.",
          ],
          en: [
            "Order starting with revocation, not cosmetic cleanup.",
            "Scoping from key-access logs.",
          ],
        },
        hint: {
          ar: "افترض أن بوتات مسحت المستودع في دقائق؛ السرعة تحدد الأثر.",
          en: "Assume bots scanned the repository within minutes; speed decides impact.",
        },
        solution: {
          language: "bash",
          code: "cat > secret-leak-plan.txt <<'EOF'\n1. Revoke leaked key now; issue new via secrets manager\n2. Scope: key permissions, access logs since exposure, anomalies\n3. Notify owners/users per obligation; preserve evidence\n4. Fix cause: scanner in CI, commit hooks, blame-free reporting\n5. Clean history after revocation; verify no other secrets\nEOF\ncat secret-leak-plan.txt",
          explanation: {
            ar: "خطة ساعة أولى مرتبة بالأثر لا بالشكل.",
            en: "A first-hour plan ordered by impact, not appearance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصنيف بيانات وتصغيرها لتطبيق صحي",
          en: "Exercise: data classification and minimization for a health app",
        },
        prompt: {
          ar: "صنف بيانات تطبيق صحي لأصناف حساسية، واحذف ما لا يلزم، وحدد تشفيرًا واحتفاظًا ووصولًا وسجلات لكل صنف.",
          en: "Classify a health app's data by sensitivity, remove what is unneeded, and define encryption, retention, access, and logging per class.",
        },
        requirements: {
          ar: [
            "أربعة أصناف بضوابط مميزة لكل.",
            "حقول محذوفة أو مجمعة مبررة بتصغير البيانات.",
          ],
          en: [
            "Four classes with distinct controls each.",
            "Removed or aggregated fields justified by minimization.",
          ],
        },
        hint: {
          ar: "بيانات صحية شديدة الحساسية؛ كل حقل يحتاج غرضًا معلنًا.",
          en: "Health data is highly sensitive; every field needs a declared purpose.",
        },
        solution: {
          language: "bash",
          code: "cat > data-classes.txt <<'EOF'\nPublic: clinic hours - no special control\nInternal: staff schedules - access control\nSensitive: emails/phones - encryption at rest, limited access\nHighly sensitive: diagnoses - field encryption KMS, audit, short retention\nRemoved: exact GPS, free-text notes without purpose\nEOF\ncat data-classes.txt",
          explanation: {
            ar: "تصنيف يقود ضوابط متناسبة لا حماية واحدة للجميع.",
            en: "Classification driving proportionate controls, not one-size protection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سر في مستودع مسرب ولو حذف؛ أبطل ودوّر أولًا.",
      "مفاتيح مدارة منفصلة عن البيانات وفك مدقق.",
      "بيانات لا تجمعها لا تتسرب؛ صغّر وحدد احتفاظًا.",
      "سجلات ونسخ أصول حساسة تحمى كالأصل.",
      "لا تشفير منزلي ولا مفاتيح بجانب بياناتها.",
    ],
    takeawaysEn: [
      "A secret in a repository is leaked even if deleted; revoke and rotate first.",
      "Managed keys separate from data, audited decryption.",
      "Data you never collect cannot leak; minimize and limit retention.",
      "Logs and backups are sensitive assets protected like originals.",
      "No homemade crypto, no keys beside their data.",
    ],
    glossary: [
      {
        term: "مدير الأسرار (Secrets manager)",
        definition: {
          ar: "مدير أسرار يخزن ويوزع ويدور الأسرار بوصول مقيد.",
          en: "Stores, distributes, and rotates secrets with restricted access.",
        },
      },
      {
        term: "خدمة إدارة المفاتيح (KMS)",
        definition: {
          ar: "خدمة إدارة مفاتيح تشفير بصلاحيات وتدقيق.",
          en: "Key management service with permissions and audit.",
        },
      },
      {
        term: "تصغير البيانات (Data minimization)",
        definition: {
          ar: "تصغير بيانات بجمع أقل لازم لغرض معلن.",
          en: "Collecting only the minimum for a declared purpose.",
        },
      },
      {
        term: "الاحتفاظ (Retention)",
        definition: {
          ar: "احتفاظ محدود بمواعيد حذف معلنة لكل صنف.",
          en: "Limited retention with declared deletion dates per class.",
        },
      },
      {
        term: "تنقية الحقول الحساسة (Redaction)",
        definition: {
          ar: "تنقية حقول حساسة من سجلات قبل كتابتها.",
          en: "Removing sensitive fields from logs before writing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# طبقات حماية بيانات\nlayers=['minimize','classify','encrypt+KMS','clean logs','retention']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr: "مفتاح API أودع في مستودع ثم حذف في إيداع تالٍ. أول إجراء؟",
        questionEn:
          "An API key was committed to a repository then deleted in a later commit. First action?",
        optionsAr: [
          "لا شيء، حذف",
          "تغيير اسم الملف",
          "إبطال وتدوير فورًا فالتاريخ والنسخ تحفظه",
          "إخفاء المستودع فقط",
        ],
        optionsEn: [
          "Nothing, deleted",
          "Rename the file",
          "Revoke and rotate immediately; history and copies preserve it",
          "Only hide the repository",
        ],
        answer: 2,
        explanationAr: "السر المكشوف يعد مسربًا حتى يبطل.",
        explanationEn: "An exposed secret counts as leaked until revoked.",
      },
      {
        questionAr:
          "حقول حساسة مشفرة ومفتاحها في نفس قاعدة البيانات بصلاحيات واسعة. الحكم؟",
        questionEn:
          "Sensitive fields encrypted with the key in the same database under broad permissions. Verdict?",
        optionsAr: [
          "مسرحية أمان؛ مفاتيح مدارة منفصلة وفك مقيد مدقق",
          "حماية كاملة",
          "يحتاج خوارزمية أطول",
          "آمن مع نسخ احتياطية",
        ],
        optionsEn: [
          "Security theater; separate managed keys and restricted audited decryption",
          "Full protection",
          "Needs a longer algorithm",
          "Safe with backups",
        ],
        answer: 0,
        explanationAr: "إدارة المفاتيح نصف قيمة التشفير.",
        explanationEn: "Key management is half of encryption's value.",
      },
      {
        questionAr:
          "سجلات تطبيق تحوي رموز جلسات وكلمات مرور عند أخطاء دخول. الإصلاح؟",
        questionEn:
          "App logs contain session tokens and passwords on login errors. Fix?",
        optionsAr: [
          "حذف السجلات كلها",
          "تشفير اسم الملف",
          "نقل السجلات لبريد",
          "تنقية حقول حساسة قبل كتابة وتقييد وصول واحتفاظ",
        ],
        optionsEn: [
          "Delete all logs",
          "Encrypt the filename",
          "Move logs to email",
          "Sanitize sensitive fields before writing, restrict access and retention",
        ],
        answer: 3,
        explanationAr: "السجلات أصل حساس يصمم نظيفًا من المصدر.",
        explanationEn:
          "Logs are a sensitive asset designed clean at the source.",
      },
      {
        questionAr:
          "ميزة تجمع موقع GPS دقيقًا بلا غرض منتج معلن. المبدأ المنتهك؟",
        questionEn:
          "A feature collects precise GPS with no declared product purpose. Violated principle?",
        optionsAr: [
          "أقل امتياز شبكي",
          "تصغير البيانات: لا تجمع ما لا تحتاجه",
          "HSTS",
          "ترميز مخرجات",
        ],
        optionsEn: [
          "Network least privilege",
          "Data minimization: do not collect what you do not need",
          "HSTS",
          "Output encoding",
        ],
        answer: 1,
        explanationAr: "كل حقل زائد التزام حماية وتسريب محتمل.",
        explanationEn:
          "Every extra field is a protection obligation and potential leak.",
      },
    ],
  },
];
