import type { CourseLesson } from "@/data/course-types";

export const grcUnit2LessonsPart3: CourseLesson[] = [
  {
    slug: "pci-dss-payment-security",
    titleAr: "PCI DSS: أمن بيانات بطاقات الدفع وتصغير النطاق",
    titleEn: "PCI DSS: Payment Card Data Security and Scope Reduction",
    summaryAr:
      "PCI DSS معيار أمن بيانات صناعة بطاقات الدفع يفرضه تعاقديًا من يعالج أو يخزن أو ينقل بيانات بطاقات. في هذا الدرس تفهم بيئة بيانات حامل البطاقة ونطاق الامتثال، ولماذا تصغير النطاق ببوابة دفع خارجية ورموز بديلة أذكى قرار لمتجر نور، ومتطلبات روح المعيار دون حفظ بنود، مع تحذير ألا تخزن أرقام بطاقات أبدًا دون ضرورة قصوى وخبرة.",
    summaryEn:
      "PCI DSS is the payment card industry data security standard imposed contractually on whoever processes, stores, or transmits card data. In this lesson you understand the cardholder data environment and compliance scope, why scope reduction via an external gateway and tokens is Noor Store's smartest decision, and the standard's spirit without memorizing items, with a warning never to store card numbers without extreme necessity and expertise.",
    duration: "80 دقيقة",
    source: "https://www.pcisecuritystandards.org/",
    prerequisitesAr: ["دروس الضوابط وSOC 2 وقرار بوابة الدفع الخارجية."],
    prerequisitesEn: [
      "Controls and SOC 2 lessons and the external-gateway decision.",
    ],
    objectivesAr: [
      "شرح من يفرض PCI DSS تعاقديًا وعلى من ينطبق بحسب مساسه بالبطاقات.",
      "تعريف بيئة بيانات حامل البطاقة ونطاق الامتثال وتصغيره عمليًا.",
      "المقارنة بين معالجة بطاقات بنفسك وبوابة خارجية برموز بديلة.",
      "وصف روح متطلبات المعيار: شبكة ووصول وتشفير ومراقبة واختبار وسياسات.",
      "التعامل مع اشتباه تسرب بطاقات: احتواء وإبلاغ عبر قنوات تعاقدية رسمية.",
    ],
    objectivesEn: [
      "Explain who contractually imposes PCI DSS and on whom it applies by card contact.",
      "Define the cardholder data environment and compliance scope, and shrink it practically.",
      "Compare processing cards yourself versus an external gateway with tokens.",
      "Describe the standard's spirit: network, access, encryption, monitoring, testing, policies.",
      "Handle suspected card leakage: containment and reporting via official contractual channels.",
    ],
    explanationAr: [
      "معيار أمن بيانات صناعة بطاقات الدفع (Payment Card Industry Data Security Standard — PCI DSS) ليس قانون دولة غالبًا بل التزام تعاقدي تفرضه علامات البطاقات والبنوك المستحوذة على كل من يخزن أو يعالج أو ينقل بيانات حامل بطاقة (Cardholder Data) كرقم البطاقة الأساسي. متجر نور يقبل بطاقات إذن داخل اللعبة تعاقديًا، لكن حجم التزامه يعتمد على كيف يقبلها: إن لمس أنظمته أرقام البطاقات اتسع نطاقه وكلفته ومخاطره؛ وإن حوّل العميل لبوابة دفع خارجية معتمدة ولم يرَ رقمًا أصلًا صغُر نطاقه جذريًا. قرار معماري واحد يختصر سنوات امتثال.",
      "بيئة بيانات حامل البطاقة (Cardholder Data Environment — CDE) الأنظمة التي تخزن أو تعالج أو تنقل بيانات بطاقة والأنظمة المتصلة بها المؤثرة في أمنها، وهي نطاق الامتثال الأساسي. تصغير النطاق (Scope Reduction) بعزل هذه البيئة وتقليل مساسك بالبيانات: صفحة دفع مستضافة عند البوابة، أو حقول دفع آمنة من البوابة داخل صفحتك دون مرور الرقم بخوادمك، ورموز بديلة (Tokenization: استبدال رقم البطاقة برمز لا قيمة له عند السارق) للاشتراكات والمبالغ المستردة. ما لا تملكه لا يتسرب منك ولا تدافع عنه في تدقيق.",
      "روح متطلبات PCI DSS مألوفة من دروسنا: شبكة محمية وتجزئة، حسابات افتراضية مبدلة وأقل صلاحية وMFA، تشفير بيانات بطاقة مخزنة ومنقولة وحماية مفاتيح، تحديثات وبرمجيات حماية، سجلات ومراقبة، اختبار ثغرات دوري، وسياسات وتوعية وخطط استجابة. مستوى التحقق المطلوب منك — استبيان ذاتي أو تقييم مقيّم مؤهل — يعتمد على حجم معاملاتك وطريقة قبولك وبنكك المستحوذ؛ اسأله رسميًا ولا تخمن. وقاعدة لا تُكسر: لا تخزن أبدًا بيانات مصادقة حساسة كرمز أمان البطاقة بعد التفويض، ولا أرقام بطاقات في بريد أو جداول أو سجلات.",
    ],
    explanationEn: [
      "The Payment Card Industry Data Security Standard (PCI DSS) is usually not a state law but a contractual obligation imposed by card brands and acquiring banks on whoever stores, processes, or transmits cardholder data such as the primary card number. Noor Store accepts cards, so it is contractually in the game, but its obligation size depends on how it accepts them: if its systems touch card numbers, scope, cost, and risk balloon; if it redirects customers to a certified external gateway and never sees a number, scope shrinks radically. One architecture decision shortens years of compliance.",
      "The cardholder data environment (CDE) is the systems storing, processing, or transmitting card data plus connected systems affecting their security — the core compliance scope. Scope reduction isolates this environment and minimizes your data contact: a gateway-hosted payment page, or secure gateway payment fields inside your page without numbers passing your servers, and tokenization (replacing the card number with a token worthless to a thief) for subscriptions and refunds. What you do not hold cannot leak from you nor need defending in an audit.",
      "PCI DSS requirements' spirit is familiar from our lessons: protected segmented network, changed defaults, least privilege and MFA, encryption of stored and transmitted card data with key protection, patching and anti-malware, logging and monitoring, periodic vulnerability testing, policies, awareness, and response plans. Your required validation level — self-assessment questionnaire or qualified assessor evaluation — depends on transaction volume, acceptance method, and acquiring bank; ask it officially, never guess. An unbreakable rule: never store sensitive authentication data such as the card security code after authorization, nor card numbers in email, spreadsheets, or logs.",
    ],
    sections: [
      {
        title: {
          ar: "قرار معماري: بوابة خارجية تصغّر نطاق متجر نور",
          en: "Architecture decision: an external gateway shrinks Noor Store's scope",
        },
        paragraphs: {
          ar: [
            "خياران: (أ) صفحة دفع نبنيها ونمرر الرقم بخوادمنا: نطاق واسع وتشفير ومفاتيح واختبارات وتقييمات ومسؤولية تسرب كاملة. (ب) صفحة أو حقول مستضافة من بوابة معتمدة ورمز بديل يعود إلينا: لا رقم بطاقة عندنا، نطاق صغير، التزام أساسه حماية حساب البوابة وموقعنا من العبث والتأكد من شهادة البوابة ومراقبة تغييرات صفحة الدفع. لمتجر 25 موظفًا الخيار الثاني بديهي اقتصاديًا وأمنيًا؛ معالجة بطاقات بنفسك مشروع تخصصي لا ميزة تنافسية لمتجر إلكترونيات.",
            "حتى مع بوابة خارجية يبقى عليك: MFA لحساب البوابة، تحديث موقعك وإضافاته، مراقبة سلامة صفحة الدفع من سكربتات خبيثة، وسياسة لا أرقام بطاقات في بريد أو هاتف مكتوب. تصغير نطاق لا إلغاء مسؤولية.",
          ],
          en: [
            "Two options: (A) a payment page we build passing numbers through our servers: wide scope, encryption, keys, testing, assessments, full leak liability. (B) a certified gateway's hosted page or fields with a token returned to us: no card number with us, small scope, obligation centered on protecting the gateway account and our site from tampering, verifying gateway certification, and monitoring payment-page changes. For a 25-person store option B is economically and securely obvious; processing cards yourself is a specialist project, not a competitive advantage for an electronics store.",
            "Even with an external gateway you still owe: MFA on the gateway account, patching your site and plugins, monitoring payment-page integrity against malicious scripts, and a no-card-numbers-in-email-or-written-phone policy. Scope reduction is not responsibility elimination.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# مقارنة نطاق PCI لمتجر نور: معالجة ذاتية مقابل بوابة خارجية\naspect,self_process,gateway_hosted\nCard numbers on our servers,YES - full CDE scope,NO - tokens only\nEncryption keys to manage,YES,NO (gateway does)\nValidation burden,Heavy assessor likely,Light self-assessment likely*\nLeak liability,Full card data,Account and site integrity",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة المقارنة. (3) مساس الرقم يحدد النطاق. (4) إدارة مفاتيح عبء تخصصي. (5) مستوى تحقق تقريبي يحدده بنكك رسميًا لا هذا الجدول. (6) مسؤولية التسرب تنكمش مع النطاق.",
            en: "Line by line: (1) comment. (2) comparison columns. (3) touching numbers defines scope. (4) key management is specialist burden. (5) approximate validation level — your bank decides officially, not this table. (6) leak liability shrinks with scope.",
          },
          expectedOutput:
            "Gateway-hosted: no card numbers, small scope, lighter validation",
        },
      },
      {
        title: {
          ar: "أخطاء قاتلة: أرقام بطاقات في بريد وجداول وسجلات",
          en: "Fatal mistakes: card numbers in email, spreadsheets, and logs",
        },
        paragraphs: {
          ar: [
            "عميل يرسل رقم بطاقته ببريد لطلب هاتفي، أو موظف يكتبه في جدول لمتابعة، أو نظام يسجل طلبات الدفع كاملة في سجلاته: كلها توسع نطاقك سرًا وتصنع كنزًا لسارق بريد واحد. سياسة متجر نور: لا نقبل أرقام بطاقات ببريد أو محادثة أو هاتف مكتوب؛ نوجه العميل لرابط دفع آمن من البوابة، ونحذف أي رقم يصلنا خطأً فورًا ونوثق الحذف ونوعّي العميل بلطف. افحص سجلات موقعك دوريًا بحثًا عن أنماط أرقام بطاقات تسربت لتصميم خاطئ.",
            "رمز أمان البطاقة (CVV) بيانات مصادقة حساسة لا تُخزن بعد التفويض أبدًا بأي صورة؛ طلب تخزينه من أي نظام أو موظف علامة خطر توقف فورًا.",
          ],
          en: [
            "A customer emails their card number for a phone order, an employee writes it in a spreadsheet, or a system logs full payment requests: all secretly widen your scope and create treasure for one mailbox thief. Noor Store policy: we never accept card numbers by email, chat, or written phone note; we direct the customer to a secure gateway payment link, delete any number arriving by mistake immediately, document deletion, and gently educate the customer. Periodically scan site logs for card-number patterns leaked by faulty design.",
            "The card security code (CVV) is sensitive authentication data never stored after authorization in any form; any system or employee asking to store it is a stop-immediately red flag.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أين يذهب رقم البطاقة؟",
            en: "Decision: where may the card number go?",
          },
          headers: {
            ar: ["الموقف", "التصرف الصحيح", "لماذا"],
            en: ["Situation", "Correct action", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عميل يرسل رقمه ببريد لإتمام طلب",
                "رابط دفع بوابة آمن وحذف الرقم موثقًا",
                "البريد ليس بيئة بطاقات آمنة",
              ],
              cellsEn: [
                "Customer emails their number to complete an order",
                "Secure gateway payment link; documented deletion of the number",
                "Email is not a secure card environment",
              ],
            },
            {
              cellsAr: [
                "اشتراك شهري يحتاج خصمًا متكررًا",
                "رمز بديل Token من البوابة",
                "رمز لا قيمة له عند سارق",
              ],
              cellsEn: [
                "Monthly subscription needs recurring charge",
                "Gateway token instead of number",
                "Token is worthless to a thief",
              ],
            },
            {
              cellsAr: [
                "نظام يطلب تخزين CVV لراحة العملاء",
                "رفض فوري وتصعيد لمالك الخطر",
                "بيانات مصادقة حساسة لا تُخزن بعد التفويض",
              ],
              cellsEn: [
                "System asks to store CVV for customer convenience",
                "Immediate refusal, escalate to risk owner",
                "Sensitive authentication data never stored after authorization",
              ],
            },
            {
              cellsAr: [
                "مبلغ مسترد لعميل اشترى قبل شهر",
                "عبر البوابة بالرمز أو مرجع العملية",
                "لا حاجة لرؤية الرقم الأصلي أصلًا",
              ],
              cellsEn: [
                "Refund for a month-old purchase",
                "Via gateway using token or transaction reference",
                "No need to ever see the original number",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: اشتباه تسرب بطاقات حالة طوارئ تعاقدية",
            en: "Security: suspected card leakage is a contractual emergency",
          },
          body: {
            ar: "عند اشتباه تسرب بيانات بطاقات: احتوِ فورًا، حافظ على الأدلة دون عبث، وأبلغ بنكك المستحوذ وبوابتك عبر قنواتهما الرسمية فورًا ليوجهاك لمتطلبات التحقيق الجنائي المعتمد. لا تحقق وحدك ولا تخفِ الحادث.",
            en: "On suspected card-data leakage: contain immediately, preserve evidence untouched, and notify your acquiring bank and gateway via official channels at once for certified forensic requirements. Never investigate alone or hide the incident.",
          },
        },
      },
      {
        title: {
          ar: "التحقق والاستمرار: امتثال كل يوم لا يوم الاستبيان",
          en: "Validation and continuity: compliance every day, not questionnaire day",
        },
        paragraphs: {
          ar: [
            "مستوى تحققك يحدده بنكك المستحوذ وعلامات البطاقات بحسب حجم وطريقة قبولك: استبيان تقييم ذاتي (SAQ) بنوع يناسب طريقة بوابتك، أو تقييم مقيّم أمن مؤهل (QSA) لحالات أكبر وأوسع نطاقًا. اسأل بنكك كتابةً عن نوعك وموعدك، واملأ الاستبيان بصدق بعد تنفيذ فعلي لا قبله بأمنيات. امتثال PCI حالة مستمرة: تحديثات ومراقبة ومراجعة حسابات واختبارات دورية، لا مشروع سنوي يوقظ الضوابط أسبوعًا.",
            "وثّق في ملف GRC: شهادة امتثال بوابتك وتاريخ انتهائها، نوع تحققك وموعد تجديده، وسياسة عدم مساس أرقام البطاقات وتدريب من يتعامل مع عملاء الدفع.",
          ],
          en: [
            "Your validation level is set by your acquiring bank and card brands by volume and acceptance method: a self-assessment questionnaire (SAQ) of the type fitting your gateway method, or a qualified security assessor (QSA) evaluation for larger wider-scope cases. Ask your bank in writing for your type and deadline, and complete the questionnaire honestly after actual implementation, not before with wishes. PCI compliance is a continuous state: patching, monitoring, account reviews, periodic testing — not a yearly project waking controls for a week.",
            "Document in the GRC file: your gateway's compliance certificate and expiry, your validation type and renewal date, and the no-card-contact policy with training for staff handling payment customers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص سجل موقع بحثًا عن نمط يشبه رقم بطاقة (تنبيه لا إثبات)\nimport re\nsample_logs = [\n    'order 1042 paid via gateway token tok_9f31',\n    'customer note: card 4111 1111 1111 1111 please charge',  # رقم اختبار مشهور\n]\npattern = re.compile(r'(?:\\d[ -]?){13,19}')\nfor line in sample_logs:\n    print('SUSPECT card-like number -> investigate' if pattern.search(line) else 'ok: no card-like number')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) استيراد تعبيرات نمطية. (3-6) سطرا سجل: رمز بوابة آمن ورقم اختبار مشهور في ملاحظة عميل. (7) نمط 13-19 رقمًا بفواصل محتملة. (8-9) تنبيه عند اشتباه للتحقيق والحذف الموثق؛ النمط تنبيه أولي لا إثبات بطاقة حقيقية.",
            en: "Line by line: (1) comment. (2) import regex. (3-6) two log lines: a safe gateway token and a famous test number in a customer note. (7) pattern of 13–19 digits with possible separators. (8-9) alert on suspicion for investigation and documented deletion; the pattern is an initial alert, not proof of a real card.",
          },
          expectedOutput:
            "ok: no card-like number\nSUSPECT card-like number -> investigate",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نحن صغار فلا ينطبق علينا PCI",
          en: "Mistake: we are small so PCI does not apply to us",
        },
        body: {
          ar: "القبول بالبطاقات يجعلك داخل التزام تعاقدي مهما صغرت؛ حجمك وطريقتك يحددان مستوى التحقق لا أصل الانطباق.",
          en: "Accepting cards puts you under contractual obligation however small; size and method set validation level, not applicability itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة خارجية تعني صفر مسؤولية",
          en: "Mistake: external gateway means zero responsibility",
        },
        body: {
          ar: "حساب بوابتك وموقعك وصفحة دفعك وسياسة عدم المساس مسؤوليتك؛ تصغير نطاق لا إلغاء واجب.",
          en: "Your gateway account, site, payment page, and no-contact policy remain yours; scope reduction is not duty elimination.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين CVV أو أرقام في بريد لراحة العملاء",
          en: "Mistake: storing CVV or numbers in email for customer convenience",
        },
        body: {
          ar: "بيانات مصادقة حساسة لا تُخزن بعد التفويض أبدًا، والبريد ليس بيئة بطاقات. رابط دفع آمن ورمز بديل دائمًا.",
          en: "Sensitive authentication data is never stored after authorization, and email is no card environment. Secure payment link and token, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تصغير نطاق PCI لمتجر نور",
          en: "Exercise: PCI scope-reduction plan for Noor Store",
        },
        prompt: {
          ar: "اكتب خطة: طريقة قبول حالية ومقترحة، ما يمس أرقام بطاقات اليوم وكيف يزول، واجبات باقية علينا، وأسئلة رسمية لبنكنا المستحوذ عن نوع التحقق وموعدنا.",
          en: "Write a plan: current and proposed acceptance method, what touches card numbers today and how it is removed, duties remaining on us, and official questions to our acquiring bank on validation type and deadline.",
        },
        requirements: {
          ar: [
            "مساس حالي مشخص بصدق ولو كان صفرًا.",
            "طريقة مقترحة ببوابة ورموز بديلة.",
            "واجبات باقية وأسئلة بنك رسمية مكتوبة.",
          ],
          en: [
            "Current contact honestly identified, even if zero.",
            "Proposed gateway-and-token method.",
            "Remaining duties and written official bank questions.",
          ],
        },
        hint: {
          ar: "اسأل: أين يمكن أن يظهر رقم بطاقة في أنظمتنا وبريدنا وسجلاتنا؟",
          en: "Ask: where could a card number appear in our systems, email, and logs?",
        },
        solution: {
          language: "markdown",
          code: "Current: gateway-hosted page; no numbers on our servers; tokens for refunds.\nRemove: customer-note field warning + log scan monthly for card-like patterns.\nRemaining duties: MFA gateway account, patch site, monitor payment-page integrity.\nAsk bank: our SAQ type and renewal date in writing.",
          explanation: {
            ar: "خطة تصغير نطاق بواجبات باقية صريحة وسؤال بنك رسمي لا تخمين.",
            en: "A scope-reduction plan with explicit remaining duties and an official bank question, not guessing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة عدم مساس أرقام البطاقات وتدريب فريق",
          en: "Exercise: no-card-contact policy and team training",
        },
        prompt: {
          ar: "اكتب سياسة صفحة قصيرة: ممنوعات، بديل آمن لكل موقف عميل، إجراء رقم وصل خطأً، وتدريب من يتعامل مع الدفع وقياسه.",
          en: "Write a short one-page policy: prohibitions, a safe alternative for each customer situation, procedure for a number arriving by mistake, and training for payment-facing staff with measurement.",
        },
        requirements: {
          ar: [
            "ممنوعات صريحة: بريد وجداول وسجلات وCVV.",
            "بديل آمن عملي لكل موقف.",
            "إجراء حذف موثق وتدريب مقاس.",
          ],
          en: [
            "Explicit prohibitions: email, spreadsheets, logs, CVV.",
            "Practical safe alternative per situation.",
            "Documented deletion procedure and measured training.",
          ],
        },
        hint: {
          ar: "موظف يحتاج بديلًا جاهزًا لا منعًا فقط ليخدم العميل بأمان.",
          en: "Staff need a ready alternative, not only prohibition, to serve customers safely.",
        },
        solution: {
          language: "markdown",
          code: "Policy: never accept/store card numbers or CVV in email, chat, spreadsheets, or logs.\nAlternative: send secure gateway payment link; refunds via token/reference.\nIf a number arrives: delete, document, educate customer, notify IT Manager same day.",
          explanation: {
            ar: "سياسة قابلة للتنفيذ ببدائل وإجراء خطأ واضح؛ أضف تدريبًا وقياس إكمال.",
            en: "An executable policy with alternatives and a clear mistake procedure; add training and completion measurement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PCI DSS التزام تعاقدي على كل من يمس بيانات بطاقات مهما صغر.",
      "تصغير النطاق ببوابة خارجية ورموز بديلة أذكى قرار لشركة صغيرة.",
      "لا أرقام بطاقات في بريد أو جداول أو سجلات، ولا CVV مخزنًا أبدًا.",
      "مستوى تحققك يحدده بنكك رسميًا، والامتثال حالة يومية مستمرة.",
    ],
    takeawaysEn: [
      "PCI DSS is a contractual obligation on whoever touches card data, however small.",
      "Scope reduction via external gateway and tokens is a small company's smartest decision.",
      "No card numbers in email, spreadsheets, or logs; never stored CVV.",
      "Your bank officially sets validation level; compliance is a continuous daily state.",
    ],
    glossary: [
      {
        term: "PCI DSS",
        termAr: "معيار أمن بيانات بطاقات الدفع",
        definition: {
          ar: "التزام تعاقدي من علامات البطاقات والبنوك على من يخزن أو يعالج أو ينقل بيانات بطاقة.",
          en: "Contractual obligation from card brands and banks on whoever stores, processes, or transmits card data.",
        },
      },
      {
        term: "Cardholder data environment (CDE)",
        termAr: "بيئة بيانات حامل البطاقة",
        definition: {
          ar: "أنظمة تخزن أو تعالج أو تنقل بيانات بطاقة والمتصلة بها المؤثرة في أمنها.",
          en: "Systems storing, processing, or transmitting card data plus connected systems affecting their security.",
        },
      },
      {
        term: "Scope reduction",
        termAr: "تصغير النطاق",
        definition: {
          ar: "تقليل مساسك ببيانات البطاقة وعزل بيئتها لينكمش الامتثال والمخاطر والكلفة.",
          en: "Minimizing card-data contact and isolating its environment so compliance, risk, and cost shrink.",
        },
      },
      {
        term: "Tokenization",
        termAr: "الترميز البديل",
        definition: {
          ar: "استبدال رقم البطاقة برمز لا قيمة له عند سارق للخصم المتكرر والاسترداد.",
          en: "Replacing the card number with a token worthless to a thief, for recurring charges and refunds.",
        },
      },
      {
        term: "SAQ / QSA",
        termAr: "استبيان ذاتي / مقيّم مؤهل",
        definition: {
          ar: "مستويا تحقق PCI بحسب الحجم والطريقة يحددهما البنك المستحوذ رسميًا.",
          en: "PCI validation levels by volume and method, officially set by the acquiring bank.",
        },
      },
    ],
    code: "# PCI باختصار\nprint('Do not touch card numbers: gateway + tokens')",
    quiz: [
      {
        questionAr: "من يفرض PCI DSS على متجر نور أساسًا؟",
        questionEn: "Who primarily imposes PCI DSS on Noor Store?",
        optionsAr: [
          "التزام تعاقدي من علامات البطاقات والبنك المستحوذ",
          "قانون دولة واحد يطبق على كل العالم",
          "مدقق SOC 2 عند إصدار تقريره السنوي، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "شركة الاستضافة في شروط خدمتها العامة",
        ],
        optionsEn: [
          "Contractual obligation from card brands and the acquiring bank",
          "One state law applying to the whole world",
          "The SOC 2 auditor when issuing its yearly report, because the general appearance seems reassuring enough and needs no further verification",
          "The hosting company in its general terms",
        ],
        answer: 0,
        explanationAr:
          "PCI تعاقدي عبر سلسلة قبول البطاقات، ومستوى تحققه من بنكك.",
        explanationEn:
          "PCI is contractual through the card-acceptance chain; validation level comes from your bank.",
      },
      {
        questionAr: "أذكى قرار PCI لمتجر 25 موظفًا يقبل بطاقات؟",
        questionEn:
          "Smartest PCI decision for a 25-person store accepting cards?",
        optionsAr: [
          "بناء معالجة بطاقات داخلية بفريق صغير",
          "بوابة خارجية معتمدة ورموز بديلة دون مساس أرقام",
          "قبول أرقام ببريد وحذفها آخر كل شهر",
          "تخزين أرقام مشفرة بمفتاح على الخادم نفسه، مع تأجيل أي إجراء آخر متعلق بالموضوع إلى أجل غير مسمى تمامًا",
        ],
        optionsEn: [
          "Build in-house card processing with a small team",
          "Certified external gateway and tokens, never touching numbers",
          "Accept numbers by email and delete monthly",
          "Store encrypted numbers with the key on the same server, while postponing any other related action indefinitely and without a defined owner",
        ],
        answer: 1,
        explanationAr: "تصغير النطاق يختصر الامتثال والمخاطر والكلفة جذريًا.",
        explanationEn:
          "Scope reduction radically shortens compliance, risk, and cost.",
      },
      {
        questionAr: "عميل أرسل رقم بطاقته ورمز CVV ببريد. التصرف الصحيح؟",
        questionEn:
          "A customer emailed their card number and CVV. Correct action?",
        optionsAr: [
          "استخدامهما لإتمام الطلب ثم حذف البريد لاحقًا",
          "حفظهما في جدول مشفر لطلبات العميل القادمة، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "رابط دفع آمن وحذف موثق فوري وتوعية العميل وإبلاغ المسؤول",
          "إعادة إرسالهما للعميل تأكيدًا لاستلامنا الصحيح",
        ],
        optionsEn: [
          "Use them to complete the order, delete email later",
          "Save them in an encrypted spreadsheet for future orders, relying on that alone without any further review or additional supporting evidence",
          "Secure payment link, immediate documented deletion, educate customer, notify owner",
          "Email them back confirming correct receipt",
        ],
        answer: 2,
        explanationAr:
          "البريد ليس بيئة بطاقات وCVV لا يُخزن؛ بديل آمن وحذف موثق.",
        explanationEn:
          "Email is no card environment and CVV is never stored; safe alternative and documented deletion.",
      },
      {
        questionAr: "بوابة خارجية معتمدة عندنا. ما الذي يبقى مسؤوليتنا؟",
        questionEn:
          "We use a certified external gateway. What remains our responsibility?",
        optionsAr: [
          "لا شيء إطلاقًا بعد توقيع عقد البوابة",
          "تشفير أرقام البطاقات داخل خوادم البوابة نفسها",
          "إصدار شهادة امتثال البوابة نيابة عنها سنويًا",
          "حساب البوابة وموقعنا وصفحة الدفع وسياسة عدم المساس",
        ],
        optionsEn: [
          "Nothing at all after signing the gateway contract",
          "Encrypting card numbers inside the gateway's own servers",
          "Issuing the gateway's compliance certificate for it yearly",
          "Gateway account, our site, payment page, no-contact policy",
        ],
        answer: 3,
        explanationAr: "تصغير النطاق يقلل الواجب ولا يلغيه؛ محيطك وحسابك عليك.",
        explanationEn:
          "Scope reduction lessens duty, never eliminates it; your perimeter and account are yours.",
      },
    ],
  },
  {
    slug: "unit2-project-control-mapping-soa",
    titleAr: "مشروع الوحدة الثانية: خريطة ضوابط وبيان قابلية تطبيق وملف CSF",
    titleEn:
      "Unit 2 Project: Control Map, Statement of Applicability, and CSF Profile",
    summaryAr:
      "مشروع يجمع الوحدة الثانية: جدول ربط ضوابط متجر نور عبر CIS وNIST CSF وISO 27001 وSOC 2 وPCI، وبيان قابلية تطبيق SoA بأسباب من سجل المخاطر، وملف CSF حالي ومستهدف بفجوات مرتبة، وخطة فجوات بمالكين ومواعيد وكلفة. معايير تقييم بأوزان ومراجعة ذاتية بعيون مدقق.",
    summaryEn:
      "A project assembling unit two: Noor Store's control mapping across CIS, NIST CSF, ISO 27001, SOC 2, and PCI; a Statement of Applicability with reasons from the risk register; a CSF current/target profile with ranked gaps; and a gap plan with owners, dates, and cost. Weighted grading criteria and auditor-eye self-review.",
    duration: "150 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: ["دروس الوحدة الثانية الخمسة ومشروع الوحدة الأولى."],
    prerequisitesEn: ["All five unit-two lessons and the unit-one project."],
    objectivesAr: [
      "بناء جدول ربط لاثني عشر ضابطًا على الأقل عبر خمسة أطر بدليل واحد.",
      "كتابة SoA بأسباب اختيار واستبعاد مرتبطة بمخاطر وأنشطة فعلية.",
      "بناء ملف CSF حالي ومستهدف وفجوات مرتبة بأثر وكلفة.",
      "خطة سد فجوات بمالكين ومواعيد ومؤشرات إغلاق وكلفة تقريبية.",
      "مراجعة ذاتية: تغطية جزئية صادقة ولا ادعاء تطابق حرفي.",
    ],
    objectivesEn: [
      "Build a mapping table for at least twelve controls across five frameworks, one evidence each.",
      "Write an SoA with selection/exclusion reasons tied to risks and actual activities.",
      "Build a CSF current/target profile with gaps ranked by impact and cost.",
      "Gap-closure plan with owners, dates, closure indicators, rough cost.",
      "Self-review: honest partial coverage, no literal-identity claims.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية يحوّل ضوابط متفرقة إلى منظومة قابلة للإثبات لأي سائل: عميل يطلب ISO، وآخر SOC 2، وبنك يسأل PCI، ومالكة تسأل بلغة CSF. أربعة مخرجات: جدول ربط لاثني عشر ضابطًا داخليًا على الأقل عبر CIS وCSF وISO وSOC 2 وPCI حيث ينطبق، لكل ضابط تغطية كاملة أو جزئية ودليل واحد؛ وبيان قابلية تطبيق SoA لضوابط ملحق A مختارة ومستبعدة بأسباب من سجل مخاطر مشروع الوحدة الأولى؛ وملف CSF حالي ومستهدف للوظائف الست؛ وخطة فجوات مرتبة بأثر وكلفة ومالك وموعد ومؤشر إغلاق.",
      "الترابط مع الوحدة الأولى شرط نجاح: كل ضابط في الجدول يخفض خطرًا مرقمًا في سجلك أو يفرضه عقد أو قانون، وكل سبب SoA يشير لخطر أو نشاط فعلي، وكل فجوة CSF ترتبط بخطر أحمر أو أصفر عالٍ. ضابط بلا خطر ولا متطلب مرشح إلغاء، وخطر أحمر بلا ضابط ولا قبول موثق فجوة صارخة. هذا الفحص المتبادل بين السجل والضوابط قلب GRC العملي.",
      "معايير التقييم من مئة: جدول ربط شامل وصادق التغطية 35، SoA بأسباب مترابطة 25، ملف CSF وفجوات مرتبة 20، خطة سد بمالكين ومواعيد وكلفة 15، عرض ومراجعة ذاتية 5. راجع بعيون مدقق: هل توجد تغطية كاملة مدعاة بلا دليل؟ هل استبعاد بلا سبب؟ هل فجوة بلا مالك؟ صحّح ووثّق جزئياتك بفخر مهني؛ الصدق هنا درجة لا خصم.",
    ],
    explanationEn: [
      "The unit-two project turns scattered controls into a system provable to any asker: a customer wanting ISO, another SOC 2, a bank asking PCI, an owner asking in CSF language. Four outputs: a mapping table for at least twelve internal controls across CIS, CSF, ISO, SOC 2, and PCI where applicable, each with full or partial coverage and one evidence; an SoA for selected and excluded Annex A controls with reasons from the unit-one risk register; a CSF current/target profile for the six functions; and a gap plan ranked by impact and cost with owner, date, closure indicator.",
      "Connectedness with unit one is a success condition: every mapped control reduces a numbered register risk or is imposed by contract or law, every SoA reason references a risk or actual activity, every CSF gap ties to a red or high-yellow risk. A control with no risk or requirement is a removal candidate; a red risk with no control and no documented acceptance is a glaring gap. This cross-check between register and controls is practical GRC's heart.",
      "Grading out of 100: comprehensive honest-coverage mapping 35, connected-reason SoA 25, CSF profile and ranked gaps 20, gap plan with owners/dates/cost 15, presentation and self-review 5. Review with auditor eyes: any full coverage claimed without evidence? Exclusion without reason? Gap without owner? Fix and document your partials with professional pride; honesty here earns marks, not deductions.",
    ],
    sections: [
      {
        title: {
          ar: "خطوات بناء الخريطة من سجل المخاطر لا من قائمة إطار",
          en: "Building the map from the risk register, not a framework list",
        },
        paragraphs: {
          ar: [
            "(1) ابدأ بمخاطر سجلك الحمراء والصفراء العالية واسأل ما ضوابطها الحالية والمخططة. (2) سمِّ كل ضابط داخلي برقم CTRL ومالك ودليل. (3) اربط كل ضابط بمراجع تقريبية في الأطر الخمسة ودرجة تغطية صادقة. (4) اشتق SoA من ضوابط ملحق A ذات الصلة بأسبابك. (5) لخّص ملف CSF من الخريطة نفسها. (6) رتب الفجوات الجزئية والمفقودة بخطة سد. البدء من مخاطرنا يمنع نسخ إطار كامل بلا أولوية.",
            "استخدم برنامج توليد CSV من درس الربط ووسّعه؛ ملف واحد مصدر حقيقة يولّد جداولك بدل نسخ متفرقة تتناقض.",
          ],
          en: [
            "(1) Start from your register's red and high-yellow risks and ask their current and planned controls. (2) Name each internal control with a CTRL id, owner, evidence. (3) Map each to approximate references in the five frameworks with honest coverage. (4) Derive the SoA from relevant Annex A controls with your reasons. (5) Summarize the CSF profile from the same map. (6) Rank partial and missing gaps into a closure plan. Starting from our risks prevents copying a whole framework without priority.",
            "Use the mapping lesson's CSV generator and expand it; one source-of-truth file generating your tables beats scattered contradictory copies.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص ترابط مشروع الوحدة الثانية: ضوابط بلا خطر ومخاطر بلا ضابط\ncontrols = {'CTRL-01 MFA': 'R-01', 'CTRL-02 Backup': 'R-05', 'CTRL-09 Fancy tool': ''}\nrisks = {'R-01': 'CTRL-01 MFA', 'R-05': 'CTRL-02 Backup', 'R-07': ''}\nfor c, r in controls.items():\n    if not r:\n        print(f'REVIEW control without risk/requirement: {c}')\nfor r, c in risks.items():\n    if not c:\n        print(f'GAP risk without control: {r} -> treat or document acceptance')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) ضوابط وخطره المرتبط. (3) مخاطر وضابطها. (4-6) تنبيه لضابط بلا خطر أو متطلب. (7-9) تنبيه لخطر بلا ضابط يحتاج معالجة أو قبولًا موثقًا؛ هذا الفحص المتبادل قلب المشروع.",
            en: "Line by line: (1) comment. (2) controls with linked risk. (3) risks with their control. (4-6) flag a control with no risk or requirement. (7-9) flag a risk with no control needing treatment or documented acceptance; this cross-check is the project's heart.",
          },
          expectedOutput:
            "REVIEW control without risk/requirement: CTRL-09 Fancy tool\nGAP risk without control: R-07 -> treat or document acceptance",
        },
      },
      {
        title: {
          ar: "خطة فجوات تقنع مالكة وتموَّل",
          en: "A gap plan that convinces and gets funded by the owner",
        },
        paragraphs: {
          ar: [
            "كل فجوة في خطتك: خطر تخفضه ودرجته قبل وبعد، وكلفة تقريبية ومالك وموعد ومؤشر إغلاق بدليل. رتب بأثر على مخاطر حمراء مقسومًا على كلفة وجهد؛ فجوات رخيصة عالية الأثر أولًا كتنبيهات دخول وخطة استجابة، وغالية منخفضة العائد تؤجل بقبول موثق لا نسيان صامت. اعرض الخطة صفحة واحدة بلغة CSF للمالكة وجدولًا مفصلًا لملف GRC.",
            "فجوة بلا تمويل قرار قبول خطر مقنّع؛ سمِّها قبولًا بموافقة مالك يتحمل أثرها وموعد مراجعة، أو موّلها. الصمت ليس خيارًا ثالثًا.",
          ],
          en: [
            "Each gap in your plan: risk it reduces with before/after score, rough cost, owner, date, closure indicator with evidence. Rank by red-risk impact over cost and effort; cheap high-impact gaps first, like login alerts and a response plan; expensive low-return gaps deferred by documented acceptance, not silent forgetting. Present the plan as one CSF-language page for the owner and a detailed table for the GRC file.",
            "An unfunded gap is disguised risk acceptance; name it acceptance with approval from an owner bearing its impact and a review date, or fund it. Silence is not a third option.",
          ],
        },
        table: {
          title: {
            ar: "معايير تقييم مشروع الوحدة الثانية من مئة",
            en: "Unit-two project grading out of 100",
          },
          headers: {
            ar: ["المكوّن", "الوزن", "علامة الجودة"],
            en: ["Component", "Weight", "Quality mark"],
          },
          rows: [
            {
              cellsAr: [
                "جدول ربط خمسة أطر",
                "35",
                "12 ضابطًا بدليل واحد وتغطية صادقة",
              ],
              cellsEn: [
                "Five-framework mapping table",
                "35",
                "12 controls, one evidence, honest coverage",
              ],
            },
            {
              cellsAr: [
                "بيان قابلية تطبيق SoA",
                "25",
                "أسباب من مخاطر وأنشطة فعلية",
              ],
              cellsEn: [
                "Statement of Applicability",
                "25",
                "Reasons from risks and actual activities",
              ],
            },
            {
              cellsAr: [
                "ملف CSF وفجوات مرتبة",
                "20",
                "حالي صادق ومستهدف واقعي بسنة",
              ],
              cellsEn: [
                "CSF profile and ranked gaps",
                "20",
                "Honest current, realistic one-year target",
              ],
            },
            {
              cellsAr: ["خطة سد فجوات", "15", "مالك وموعد وكلفة ومؤشر إغلاق"],
              cellsEn: [
                "Gap-closure plan",
                "15",
                "Owner, date, cost, closure indicator",
              ],
            },
            {
              cellsAr: ["عرض ومراجعة ذاتية", "5", "جزئيات موثقة بفخر مهني"],
              cellsEn: [
                "Presentation and self-review",
                "5",
                "Partials documented with professional pride",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مصدر حقيقة واحد لجداولك كلها",
            en: "Tip: one source of truth for all your tables",
          },
          body: {
            ar: "ملف ضوابط واحد بأعمدة كاملة يولّد الربط وSoA وملخص CSF؛ نسخ متفرقة تتناقض عند أول تحديث وتفقد ثقة المدقق.",
            en: "One controls file with full columns generates mapping, SoA, and CSF summary; scattered copies contradict at the first update and lose auditor trust.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة ذاتية أخيرة قبل التسليم",
          en: "Final self-review before submitting",
        },
        paragraphs: {
          ar: [
            "اسأل: ضابط بلا خطر أو متطلب؟ خطر أحمر بلا ضابط أو قبول؟ تغطية كاملة بلا دليل؟ استبعاد SoA بلا سبب؟ فجوة بلا مالك أو موعد أو كلفة؟ مرجع إطار منسوخ بلا تحقق من إصدار حالي؟ كل «نعم» إصلاح قبل التسليم. ثم اقرأ حزمتك كعميل كبير: هل أقتنع أن ضوابطكم تعمل فعلًا؟ وكمالكة: هل أعرف ما أموله هذا الربع ولماذا؟",
            "احتفظ بنسخة مؤرخة؛ مشروع الوحدة الثالثة والختامي سيبنيان على خريطتك بأدلة تدقيق ومؤشرات واستمرارية.",
          ],
          en: [
            "Ask: control with no risk or requirement? Red risk with no control or acceptance? Full coverage without evidence? SoA exclusion without reason? Gap without owner, date, or cost? Framework reference copied without checking current version? Every 'yes' is a fix before submitting. Then read your pack as a large customer: am I convinced your controls truly operate? And as owner: do I know what I fund this quarter and why?",
            "Keep a dated copy; the unit-three and capstone projects build on your map with audit evidence, metrics, and continuity.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# هيكل جدول ربط مشروع الوحدة الثانية الكامل\nour_control,risk,cis,csf,iso27001,soc2,pci,coverage,evidence,owner\nCTRL-01 MFA admins,R-01,CIS 5/6,PR.AA,A.5.17,CC6.1,Req 8 spirit,full,MFA report,IT Manager\nCTRL-03 Log review,R-01/R-02,CIS 8,DE.CM,A.8.15,CC7.2,Req 10 spirit,partial,Weekly checklist,IT Manager",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة تربط ضابطًا بخطر وخمسة أطر وتغطية ودليل ومالك. (3) سطر كامل التغطية. (4) سطر جزئي صادق بخطة سد ضمنية؛ أكمل عشرة ضوابط أخرى بنفس الهيكل.",
            en: "Line by line: (1) comment. (2) columns linking control to risk, five frameworks, coverage, evidence, owner. (3) a full-coverage row. (4) an honest partial row with implied closure plan; complete ten more controls in the same structure.",
          },
          expectedOutput: "Mapping structure ready; 2 of 12 controls complete",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء من قائمة إطار ونسخها كاملة",
          en: "Mistake: starting from a framework list and copying it whole",
        },
        body: {
          ar: "ابدأ من مخاطر سجلك وضوابطها ثم اربط؛ نسخ إطار بلا أولوية ورق وإرهاق وضوابط شكلية.",
          en: "Start from register risks and their controls, then map; copying a framework without priority is paper, exhaustion, formal controls.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل التغطيات كاملة وكل الاستبعادات بلا أسباب",
          en: "Mistake: all coverage full, all exclusions reasonless",
        },
        body: {
          ar: "صدق جزئي موثق وخطة سد يبني ثقة؛ كمال مدعى بلا دليل ينهار عند أول عينة مدقق.",
          en: "Honest documented partials with closure plans build trust; claimed perfection without evidence collapses at the auditor's first sample.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فجوات بلا تمويل ولا قبول موثق",
          en: "Mistake: gaps with neither funding nor documented acceptance",
        },
        body: {
          ar: "فجوة غير ممولة قبول صامت مقنّع. موّلها بخطة أو اقبلها بقرار مالك وموعد مراجعة.",
          en: "An unfunded gap is disguised silent acceptance. Fund it with a plan or accept it by owner decision with a review date.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: أكمل جدول الربط لاثني عشر ضابطًا",
          en: "Project exercise: complete mapping to twelve controls",
        },
        prompt: {
          ar: "من مثالي الدرس أكمل عشرة ضوابط متنوعة التوقيت والطبيعة مرتبطة بمخاطر مرقمة، عبر خمسة أطر حيث ينطبق، بتغطية ودليل ومالك، وجزئيين على الأقل بخطة سد.",
          en: "From the lesson's two examples complete ten controls varied in timing and nature, linked to numbered risks, across five frameworks where applicable, with coverage, evidence, owner, and at least two partials with closure plans.",
        },
        requirements: {
          ar: [
            "عشرة ضوابط متنوعة مرتبطة بمخاطر.",
            "دليل واحد ومالك لكل ضابط.",
            "جزئيان موثقان بخطة سد وموعد.",
          ],
          en: [
            "Ten varied controls linked to risks.",
            "One evidence and owner per control.",
            "Two documented partials with closure plan and date.",
          ],
        },
        hint: {
          ar: "شغّل فحص الترابط: ضابط بلا خطر وخطر بلا ضابط.",
          en: "Run the connectedness check: control without risk, risk without control.",
        },
        solution: {
          language: "csv",
          code: "our_control,risk,cis,csf,iso27001,soc2,pci,coverage,evidence,owner\nCTRL-05 Incident plan,R-01..R-07,CIS 17,RS.MA,A.5.24,CC7.3,Req 12 spirit,partial,Draft plan; tabletop scheduled,IT Manager",
          explanation: {
            ar: "سطر جزئي ثالث بخطة تمرين مجدولة؛ أكمل تسعة أخرى بنفس الانضباط.",
            en: "A third partial row with a scheduled exercise plan; complete nine more with the same discipline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع: صفحة خطة فجوات للمالكة",
          en: "Project exercise: one-page gap plan for the owner",
        },
        prompt: {
          ar: "لخص خطتك صفحة بلغة CSF: حالة وظائف ست، ثلاث فجوات أولوية بكلفة وأثر على مخاطر حمراء، وقرار تمويل واحد ببدائل وعاقبة عدمه.",
          en: "Summarize your plan on one CSF-language page: six-function status, three priority gaps with cost and red-risk impact, and one funding decision with options and inaction consequence.",
        },
        requirements: {
          ar: [
            "لغة عمل ووظائف لا مراجع بنود.",
            "ثلاث فجوات بكلفة وأثر صريحين.",
            "قرار تمويل ببدائل وعاقبة صمت.",
          ],
          en: [
            "Business and function language, not item references.",
            "Three gaps with explicit cost and impact.",
            "Funding decision with options and silence consequence.",
          ],
        },
        hint: {
          ar: "المالكة تمول أثرًا على بيع وثقة لا أرقام بنود أطر.",
          en: "The owner funds impact on sales and trust, not framework item numbers.",
        },
        solution: {
          language: "markdown",
          code: "Detect weak and Respond weak are our top gaps; Protect medium improving.\nGap 1: admin-login alerts $300/yr, cuts R-01 detection time. Gap 2: incident plan + tabletop, staff time only.\nDecision: approve both this quarter, or accept slow detection/response another quarter in writing.",
          explanation: {
            ar: "صفحة قرار بلغة أثر وكلفة؛ وسّعها بفجوة ثالثة وحالة الوظائف الست.",
            en: "A decision page in impact-and-cost language; expand with a third gap and six-function status.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة الثانية خريطة واحدة تثبت لأي سائل: ISO وSOC 2 وPCI وCSF.",
      "ابدأ من مخاطر السجل واربط ضوابطها؛ لا تنسخ إطارًا كاملًا.",
      "SoA وملف CSF يشتقان من الخريطة نفسها بمصدر حقيقة واحد.",
      "فجوة بلا تمويل قبول صامت؛ موّل أو اقبل بقرار وموعد مراجعة.",
    ],
    takeawaysEn: [
      "The unit-two project is one map proving to any asker: ISO, SOC 2, PCI, CSF.",
      "Start from register risks and map their controls; never copy a whole framework.",
      "SoA and CSF profile derive from the same map, one source of truth.",
      "An unfunded gap is silent acceptance; fund it or accept by decision with review date.",
    ],
    glossary: [
      {
        term: "Control mapping",
        termAr: "ربط الضوابط",
        definition: {
          ar: "ترجمة ضابط داخلي واحد بين أطر متعددة بدليل واحد وتغطية موثقة.",
          en: "Translating one internal control across frameworks with one evidence and documented coverage.",
        },
      },
      {
        term: "Statement of Applicability (SoA)",
        termAr: "بيان قابلية التطبيق",
        definition: {
          ar: "قرارات اختيار واستبعاد ضوابط ملحق A بأسباب من مخاطر وأنشطة فعلية.",
          en: "Selection and exclusion decisions for Annex A controls with reasons from risks and actual activities.",
        },
      },
      {
        term: "CSF profile",
        termAr: "ملف CSF التعريفي",
        definition: {
          ar: "صورة حالية ومستهدفة عبر الوظائف الست وفجوتهما خطة مرتبة.",
          en: "Current and target picture across six functions; their gap is a ranked plan.",
        },
      },
      {
        term: "Gap plan",
        termAr: "خطة سد الفجوات",
        definition: {
          ar: "فجوات مرتبة بأثر وكلفة ومالك وموعد ومؤشر إغلاق بدليل.",
          en: "Gaps ranked by impact and cost with owner, date, and closure evidence indicator.",
        },
      },
      {
        term: "Source of truth",
        termAr: "مصدر الحقيقة الواحد",
        definition: {
          ar: "ملف ضوابط واحد تولّد منه كل الجداول بدل نسخ متفرقة متناقضة.",
          en: "One controls file generating all tables instead of scattered contradictory copies.",
        },
      },
    ],
    code: "# مشروع الوحدة الثانية\nprint('map + SoA + CSF profile + gap plan')",
    quiz: [
      {
        questionAr: "من أين يبدأ بناء جدول ربط مشروع الوحدة الثانية؟",
        questionEn: "Where does building the unit-two mapping table start?",
        optionsAr: [
          "من مخاطر السجل الحمراء وضوابطها الحالية والمخططة",
          "من قائمة أطول إطار ونسخ بنودها كلها، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
          "من شعار الشركة وألوان هويتها البصرية",
          "من تقرير مدقق خارجي لم يُطلب بعد أصلًا",
        ],
        optionsEn: [
          "From the register's red risks and their current/planned controls",
          "From the longest framework list, copying all its items, regardless of the real size of the risk or its actual effect on business continuity",
          "From the company logo and brand colors",
          "From an external auditor report not yet requested",
        ],
        answer: 0,
        explanationAr:
          "البدء من مخاطرنا يمنع نسخ إطار بلا أولوية ويربط كل ضابط بسبب.",
        explanationEn:
          "Starting from our risks prevents priority-free framework copying and ties each control to a reason.",
      },
      {
        questionAr: "ضابط في جدولك لا يخفض خطرًا ولا يفرضه عقد أو قانون. حكمه؟",
        questionEn:
          "A mapped control reduces no risk and no contract or law imposes it. Verdict?",
        optionsAr: [
          "يبقى لأنه يبدو احترافيًا في الجدول، دون أي حاجة لتوثيق القرار أو تعيين مالك مسؤول أو موعد للمراجعة",
          "مرشح إلغاء أو إعادة نظر بفحص الترابط المتبادل",
          "يُخفى عن المدقق حتى لا يسأل عنه أبدًا",
          "تُضاعف كلفته ليصبح مهمًا بما يكفي",
        ],
        optionsEn: [
          "It stays because it looks professional in the table, with no need to document the decision, assign an accountable owner, or set a review date",
          "Removal or rethink candidate via the cross-check",
          "Hide it from the auditor so they never ask",
          "Double its cost to make it important enough",
        ],
        answer: 1,
        explanationAr: "فحص الترابط يكشف ضوابط زخرفية ومخاطر عارية معًا.",
        explanationEn:
          "The connectedness check exposes decorative controls and naked risks alike.",
      },
      {
        questionAr: "فجوة مهمة بلا تمويل في خطة المشروع. وصفها المهني؟",
        questionEn:
          "An important gap with no funding in the project plan. Professional description?",
        optionsAr: [
          "خطة مؤجلة بحكمة لا تحتاج أي قرار",
          "نقل تلقائي للخطر إلى مورد خارجي ما",
          "قبول خطر صامت مقنّع يحتاج تمويلًا أو قرار قبول موثقًا",
          "تجنب ناجح لأن الفجوة لم تسبب حادثًا بعد، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
        ],
        optionsEn: [
          "A wisely deferred plan needing no decision",
          "Automatic risk transfer to some external supplier",
          "Disguised silent risk acceptance needing funding or documented acceptance decision",
          "Successful avoidance because the gap caused no incident yet, because the general appearance seems reassuring enough and needs no further verification",
        ],
        answer: 2,
        explanationAr: "موّل أو اقبل بقرار مالك وموعد مراجعة؛ الصمت ليس خيارًا.",
        explanationEn:
          "Fund it or accept by owner decision with review date; silence is not an option.",
      },
      {
        questionAr: "لماذا مصدر حقيقة واحد لجداول الربط وSoA وCSF؟",
        questionEn: "Why one source of truth for mapping, SoA, and CSF tables?",
        optionsAr: [
          "لتقليل عدد الملفات في مجلد المشروع فقط",
          "لأن الأطر الخمسة متطابقة حرفيًا في الحقيقة",
          "لإخفاء التغطيات الجزئية عن قراء الجداول",
          "نسخ متفرقة تتناقض عند أول تحديث وتفقد ثقة المدقق",
        ],
        optionsEn: [
          "Only to reduce file count in the project folder",
          "Because the five frameworks are literally identical in truth",
          "To hide partial coverages from table readers",
          "Scattered copies contradict at the first update and lose auditor trust",
        ],
        answer: 3,
        explanationAr: "ملف ضوابط واحد يولّد الكل باتساق قابل للتدقيق والتحديث.",
        explanationEn:
          "One controls file generates everything consistently, auditable and updatable.",
      },
    ],
  },
];
