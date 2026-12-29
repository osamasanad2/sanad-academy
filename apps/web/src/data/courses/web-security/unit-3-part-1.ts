import type { CourseLesson } from "@/data/course-types";

export const webSecurityUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "secure-design-business-logic",
    titleAr:
      "التصميم الآمن ومنطق الأعمال (Secure Design & Business Logic): حالات إساءة وحدود معدل واتساق معاملات",
    titleEn:
      "Secure design and business logic: abuse cases, rate limits, and transaction consistency",
    summaryAr:
      "بعض أخطر الثغرات ليست أخطاء كود بل تصميمًا يسمح بإساءة شرعية الشكل: كوبون يستخدم ألف مرة، سعر يعدل من العميل، سباق طلبات يصرف رصيدًا مرتين، استعادة حساب بأسئلة ضعيفة. نبني تصميمًا آمنًا بحالات إساءة قبل البناء، وسلطة خادم على الأسعار والأرصدة، واتساق معاملات وقفل وIdempotency، وحدود معدل وحصص، ومراجعة منطق أعمال لا تراها الماسحات.",
    summaryEn:
      "Some of the most dangerous flaws are not code errors but designs permitting legitimate-shaped abuse: a coupon reused a thousand times, a price edited by the client, a request race spending a balance twice, account recovery via weak questions. We build secure design with abuse cases before building, server authority over prices and balances, transaction consistency, locking, and idempotency, rate limits and quotas, and business-logic review scanners cannot see.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "نمذجة تهديدات وSTRIDE من الدرس الأول بعمق تصميم.",
      "تفويض ومصادقة واستعادة حساب من دروس سابقة.",
      "أمثلة متجر ومحفظة افتراضية في مختبرك.",
    ],
    prerequisitesEn: [
      "Threat modeling and STRIDE from lesson one at design depth.",
      "Authorization, authentication, and recovery from earlier lessons.",
      "Fictional store and wallet examples in your lab.",
    ],
    objectivesAr: [
      "كتابة حالات إساءة لكل ميزة حساسة قبل تنفيذها.",
      "فرض سلطة الخادم على أسعار وأرصدة وخصومات وحالات طلب.",
      "منع سباقات المعاملات بقفل واتساق وIdempotency Keys.",
      "تصميم حدود معدل وحصص ضد إساءة موارد وتخمين.",
      "مراجعة منطق أعمال بأسئلة إساءة منهجية لا ماسح فقط.",
    ],
    objectivesEn: [
      "Write abuse cases for every sensitive feature before implementing it.",
      "Enforce server authority over prices, balances, discounts, and order states.",
      "Prevent transaction races with locking, consistency, and idempotency keys.",
      "Design rate limits and quotas against resource abuse and guessing.",
      "Review business logic with systematic abuse questions, not scanners only.",
    ],
    explanationAr: [
      "حالة الإساءة (Abuse Case) وجه حالة الاستخدام المظلم: لكل ميزة اسأل كيف يستخدمها فاعل شرعي الشكل ضد قصدها. تسجيل مجاني يعني حسابات وهمية وبريد مزعج؛ كوبون ترحيبي يعني حسابات متعددة لحصاده؛ تجربة مجانية يعني تدوير هويات؛ استرداد نقدي يعني شراء واستخدام وإرجاع. كتابة الحالات قبل البناء تولد ضوابط تصميم: تحقق بريد وحدود معدل وربط كوبون بهوية ودفع وحدود استخدام، بدل ترقيع بعد إساءة منشورة.",
      "سلطة الخادم على الحقائق المالية والحالية: السعر يحسب خادميًا من كتالوج لا يقبل من العميل، الخصم يتحقق من صلاحية واستخدام وحدود، الرصيد يخصم بمعاملة ذرية، وحالة الطلب تنتقل بآلة حالات معلنة لا قفزات من العميل (من مدفوع إلى مسترد دون دفع). كل قيمة مؤثرة في مال أو صلاحية أو حالة يعيد الخادم اشتقاقها من مصدره الموثوق مهما أرسل العميل نسخة منها للعرض.",
      "سباقات المعاملات (Race Conditions) تحدث حين يقرأ طلبان متزامنان رصيدًا واحدًا ويصرفانه معًا، أو يستخدمان كوبونًا أحاديًا مرتين قبل تسجيل الاستخدام. الضوابط معاملات قاعدة بيانات بقفل صفوف أو تحديثات شرطية ذرية (اخصم إن كان الرصيد كافيًا في عبارة واحدة)، وقيود تفرد في قاعدة البيانات، ومفاتيح Idempotency تجعل إعادة إرسال طلب دفع واحدًا لا دفعين. اختبر التزامن عمدًا في مختبرك؛ السباق لا يظهر في اختبار متسلسل مهذب.",
      "حدود معدل وحصص تحمي موارد ومنطقًا: طلبات لكل مستخدم وIP ومفتاح API، إنشاء حسابات ورسائل وبحث مكلف وتصدير، بحدود متدرجة ورسائل واضحة ومسار شرعي للاحتياج العالي. حجب خدمة تطبيقي قد يكون استعلام بحث غير مفهرس أو تصديرًا ضخمًا أو رفعًا متكررًا لا فيضان شبكة. صمم كلفة كل عملية وحدها قبل أن يكتشفها مسيء.",
    ],
    explanationEn: [
      "An abuse case is the dark face of a use case: for every feature ask how a legitimate-shaped actor uses it against its intent. Free registration means fake accounts and spam; a welcome coupon means multi-account harvesting; a free trial means identity rotation; cash refunds mean buy-use-return. Writing cases before building yields design controls: email verification, rate limits, coupon binding to identity and payment, usage limits—instead of patching after public abuse.",
      "Server authority over financial and state facts: price computed server-side from catalog, never accepted from client; discounts verified for validity, usage, and limits; balance debited in an atomic transaction; order state moves through a declared state machine with no client jumps (paid to refunded without payment). Every value affecting money, privilege, or state is re-derived by the server from its trusted source however the client sends a copy for display.",
      "Race conditions occur when two concurrent requests read one balance and spend it together, or use a single-use coupon twice before usage is recorded. Controls are database transactions with row locking or atomic conditional updates (debit if balance suffices in one statement), uniqueness constraints in the database, and idempotency keys making a resent payment request one payment, not two. Test concurrency deliberately in your lab; races never appear in polite sequential tests.",
      "Rate limits and quotas protect resources and logic: requests per user, IP, and API key; account creation, messages, expensive search, and export, with graduated limits, clear messages, and a legitimate path for high need. Application denial of service may be an unindexed search query, a huge export, or repeated uploads, not a network flood. Design each operation's cost and limit before an abuser discovers them.",
    ],
    sections: [
      {
        title: {
          ar: "حالات إساءة لميزة كوبونات قبل سطر كود",
          en: "Abuse cases for a coupon feature before a line of code",
        },
        paragraphs: {
          ar: [
            "أسئلة منهجية: من يستفيد بإساءة؟ ما حدود الاستخدام لكل حساب وجهاز ودفع؟ هل يتراكم كوبونان؟ هل يعمل على منتجات مستثناة؟ هل يستخدم بعد إلغاء طلب؟ هل يخمن رمز كوبون قصير؟ كل جواب ضابط: رموز عشوائية طويلة، حد استخدام ذري، ربط هوية، استثناءات خادمية، وانتهاء معلن.",
            "وثق حالات الإساءة بجانب متطلبات الميزة وحوّلها اختبارات قبول؛ ميزة بلا حالات إساءة لم تصمم أمنيًا بعد.",
          ],
          en: [
            "Systematic questions: who profits by abuse? Usage limits per account, device, payment? Do two coupons stack? Does it apply to excluded products? Usable after order cancellation? Guessable short coupon code? Each answer is a control: long random codes, atomic usage limits, identity binding, server-side exclusions, declared expiry.",
            "Document abuse cases beside feature requirements and turn them into acceptance tests; a feature without abuse cases is not yet securely designed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > coupon-abuse-cases.txt <<'EOF'\nAbuse: multi-account harvest -> bind to verified identity + payment\nAbuse: reuse race -> atomic conditional redemption + unique constraint\nAbuse: guess code -> long random codes + rate limit attempts\nAbuse: stack/excluded items -> server-side rules, one coupon per order\nAbuse: refund keeps discount -> state machine recalculates on refund\nEOF\ncat coupon-abuse-cases.txt",
          explanation: {
            ar: "حالات إساءة مكتوبة تولد ضوابط واختبارات قبل البناء.",
            en: "Written abuse cases generating controls and tests before building.",
          },
          expectedOutput: "atomic conditional redemption",
        },
        table: {
          title: {
            ar: "قرار: إساءة منطق أعمال وضابط تصميمها",
            en: "Decision: business-logic abuse and its design control",
          },
          headers: {
            ar: ["الإساءة", "الضابط", "اختبار قبول"],
            en: ["Abuse", "Control", "Acceptance test"],
          },
          rows: [
            {
              cellsAr: [
                "كوبون يعاد استخدامه",
                "استرداد ذري وحد استخدام فريد",
                "طلبان متزامنان نتيجة واحدة",
              ],
              cellsEn: [
                "Coupon reuse",
                "Atomic redemption, unique usage limit",
                "Concurrent requests, one result",
              ],
            },
            {
              cellsAr: [
                "سعر معدل من عميل",
                "حساب سعر خادمي من كتالوج",
                "طلب بسعر مزور يصحح أو يرفض",
              ],
              cellsEn: [
                "Client-edited price",
                "Server price computation from catalog",
                "Forged-price request corrected or rejected",
              ],
            },
            {
              cellsAr: [
                "رصيد يصرف مرتين",
                "تحديث شرطي ذري وقيد محاسبي",
                "خصمان متزامنان واحد ينجح",
              ],
              cellsEn: [
                "Balance spent twice",
                "Atomic conditional update, ledger",
                "Two concurrent debits, one succeeds",
              ],
            },
            {
              cellsAr: [
                "دفع مكرر بإعادة إرسال",
                "مفتاح Idempotency فريد ونتيجة محفوظة",
                "إعادة إرسال ترجع النتيجة نفسها",
              ],
              cellsEn: [
                "Duplicate payment on resend",
                "Unique idempotency key, stored result",
                "Resend returns same result",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الماسح لا يفهم قصد ميزتك التجاري",
            en: "Note: scanners do not understand your feature's business intent",
          },
          body: {
            ar: "منطق الأعمال يراجع بشر بأسئلة إساءة، وأدوات تفحص أنماطًا تقنية حوله.",
            en: "Business logic is reviewed by humans with abuse questions; tools check technical patterns around it.",
          },
        },
      },
      {
        title: {
          ar: "معاملة ذرية وIdempotency لدفع لا يتكرر",
          en: "Atomic transactions and idempotency for non-duplicating payment",
        },
        paragraphs: {
          ar: [
            "خصم رصيد بتحديث شرطي ذري: اخصم فقط إن كان الرصيد كافيًا وتحقق من صف متأثر واحد، داخل معاملة تسجل قيدًا محاسبيًا. طلب دفع بمفتاح Idempotency فريد من العميل يحفظ نتيجته؛ إعادة الإرسال بسبب شبكة ترجع النتيجة نفسها لا دفعًا ثانيًا.",
            "آلة حالات طلب معلنة بانتقالات مسموحة وفحص خادمي لكل انتقال، وسجل تدقيق لكل تغير مال وحالة بفاعل وسبب.",
          ],
          en: [
            "Balance debit via atomic conditional update: debit only if balance suffices and verify one affected row, inside a transaction recording a ledger entry. A payment request with a unique client idempotency key stores its result; network resend returns the same result, not a second payment.",
            "A declared order state machine with allowed transitions and server checks per transition, plus audit logging of every money and state change with actor and reason.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Atomic conditional debit: race-safe in one statement\nUPDATE wallets SET balance_cents = balance_cents - 5000\nWHERE user_id = 42 AND balance_cents >= 5000;\n-- Check affected rows = 1, else insufficient funds. Record ledger\n-- entry in the same transaction. Idempotency key unique constraint\n-- on payments prevents duplicate processing of resent requests.",
          explanation: {
            ar: "تحديث شرطي ذري يمنع صرف رصيد واحد مرتين متزامنًا.",
            en: "Atomic conditional update preventing concurrent double-spend of one balance.",
          },
          expectedOutput: "affected rows = 1 or insufficient funds",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قراءة رصيد ثم كتابته خطوتين سباق مفتوح",
            en: "Warning: reading balance then writing it in two steps is an open race",
          },
          body: {
            ar: "بين القراءة والكتابة يتدخل طلب متزامن؛ ذرية قاعدة البيانات هي الضابط.",
            en: "Between read and write a concurrent request intervenes; database atomicity is the control.",
          },
        },
      },
      {
        title: {
          ar: "حدود معدل وحصص بحسب كلفة العملية",
          en: "Rate limits and quotas by operation cost",
        },
        paragraphs: {
          ar: [
            "صنف عملياتك كلفة وحساسية: دخول واستعادة وتخمين رموز بحدود صارمة، بحث وتصدير ورفع بحصص موارد، قراءة عادية بحدود سخية ضد آلي مفرط. حدود لكل هوية وIP ومفتاح، ورؤوس استجابة تعلن الحد والمتبقي للعملاء الشرعيين.",
            "راجع حدودًا عند نمو شرعي حتى لا تعاقب نجاح منتجك، ومسار رفع حد موثق لشركاء بمراجعة إساءة دورية.",
          ],
          en: [
            "Classify operations by cost and sensitivity: login, recovery, code guessing with strict limits; search, export, upload with resource quotas; ordinary reads with generous limits against excessive automation. Limits per identity, IP, and key, with response headers declaring limit and remaining for legitimate clients.",
            "Review limits as legitimate growth occurs so product success is not punished, with a documented limit-raise path for partners and periodic abuse review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# رسم سياسة حد معدل بكلفة عملية\nLIMITS = {\n  'login':        {'per_account': '5/15min', 'per_ip': '20/15min'},\n  'coupon_guess': {'per_account': '10/hour'},\n  'export':       {'per_user': '5/day', 'max_rows': 10000},\n  'search':       {'per_user': '60/min'},\n}\nfor op, limit in LIMITS.items(): print(op, limit)",
          explanation: {
            ar: "حدود متناسبة مع كلفة وخطر كل عملية.",
            en: "Limits proportionate to each operation's cost and risk.",
          },
          expectedOutput: `login {'per_account': '5/15min', 'per_ip': '20/15min'}
coupon_guess {'per_account': '10/hour'}
export {'per_user': '5/day', 'max_rows': 10000}
search {'per_user': '60/min'}`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر التزامن والإساءة كاختبارات قبول",
            en: "Tip: test concurrency and abuse as acceptance tests",
          },
          body: {
            ar: "طلبان متزامنان لكوبون أحادي وإعادة دفع بمفتاح واحد يجب أن ينتهيا بنتيجة واحدة موثقة.",
            en: "Two concurrent single-coupon requests and a resent payment with one key must end in one documented result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة بسعر أو خصم أو حالة من العميل",
          en: "Mistake: trusting price, discount, or state from the client",
        },
        body: {
          ar: "الخادم يعيد اشتقاق كل حقيقة مالية وحالية من مصدره الموثوق.",
          en: "The server re-derives every financial and state fact from its trusted source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص رصيد ثم خصم بخطوتين منفصلتين",
          en: "Mistake: checking balance then debiting in separate steps",
        },
        body: {
          ar: "سباق متزامن يصرف مرتين؛ تحديث شرطي ذري أو قفل معاملة.",
          en: "Concurrent race spends twice; atomic conditional update or transaction locking.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: استعادة حساب بأسئلة أو رموز قصيرة قابلة تخمين",
          en: "Mistake: account recovery via questions or guessable short codes",
        },
        body: {
          ar: "تصميم استعادة ضعيف يهزم مصادقة قوية؛ روابط موقعة وحدود معدل.",
          en: "Weak recovery design defeats strong authentication; signed links and rate limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حالات إساءة لتجربة مجانية",
          en: "Exercise: abuse cases for a free trial",
        },
        prompt: {
          ar: "ميزة تجربة مجانية 14 يومًا. اكتب خمس حالات إساءة وضوابط تصميم واختبارات قبول لكل، بتوازن منع إساءة وسلاسة شرعية.",
          en: "A 14-day free trial feature. Write five abuse cases with design controls and acceptance tests each, balancing abuse prevention and legitimate smoothness.",
        },
        requirements: {
          ar: ["خمس إساءات مختلفة الآلية.", "ضابط واختبار لكل إساءة."],
          en: [
            "Five abuses with different mechanisms.",
            "A control and test per abuse.",
          ],
        },
        hint: {
          ar: "تدوير بريد وجهاز ودفع وحذف حساب وإعادة إنشاء آليات نمطية.",
          en: "Email, device, and payment rotation plus delete-and-recreate are typical mechanisms.",
        },
        solution: {
          language: "bash",
          code: "cat > trial-abuse.txt <<'EOF'\nEmail rotation -> verified email + disposable-domain policy\nDelete/recreate -> trial history bound to payment/device signals\nCard reuse -> payment fingerprint trial limit\nFeature abuse -> trial quotas on expensive operations\nSupport social-engineering -> documented extension policy + audit\nEOF\ncat trial-abuse.txt",
          explanation: {
            ar: "حالات إساءة متوازنة لا تعاقب مستخدمًا شرعيًا بلا سبب.",
            en: "Balanced abuse cases not punishing legitimate users without cause.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: آلة حالات طلب وانتقالاتها",
          en: "Exercise: order state machine and its transitions",
        },
        prompt: {
          ar: "صمم حالات طلب متجر وانتقالات مسموحة وفاعل كل انتقال وفحوص خادمية وسجل تدقيق، وانتقالات محظورة يجب رفضها.",
          en: "Design store order states, allowed transitions, actor per transition, server checks, audit log, and forbidden transitions to reject.",
        },
        requirements: {
          ar: [
            "رسم حالات وانتقالات معلنة كاملة.",
            "ثلاثة انتقالات محظورة مختبرة الرفض.",
          ],
          en: [
            "Complete declared states and transitions diagram in text.",
            "Three forbidden transitions tested for rejection.",
          ],
        },
        hint: {
          ar: "من ملغي إلى مشحون ومن مسترد إلى مدفوع قفزات يجب أن ترفض.",
          en: "Cancelled-to-shipped and refunded-to-paid jumps must be rejected.",
        },
        solution: {
          language: "python",
          code: "TRANSITIONS={'pending':{'paid','cancelled'},'paid':{'shipped','refunded'},\n 'shipped':{'delivered'},'delivered':set(),'cancelled':set(),'refunded':set()}\ndef move(order,to,actor):\n    assert to in TRANSITIONS[order.state], 'forbidden transition'\n    audit_log(actor,order.id,order.state,to); order.state=to",
          explanation: {
            ar: "آلة حالات معلنة ترفض قفزات العميل وتسجل كل انتقال.",
            en: "A declared state machine rejecting client jumps and logging each transition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حالات إساءة قبل بناء تحوّل منطق أعمال لضوابط واختبارات.",
      "خادم وحده سلطة أسعار وأرصدة وخصومات وحالات.",
      "ذرية وقيود تفرد وIdempotency تغلق سباقات وتكرارًا.",
      "حدود معدل وحصص بحسب كلفة عملية وحساسيتها.",
      "ماسح لا يرى قصد منتجك؛ مراجعة إساءة بشرية واجبة.",
    ],
    takeawaysEn: [
      "Abuse cases before building turn business logic into controls and tests.",
      "The server alone is authority over prices, balances, discounts, states.",
      "Atomicity, uniqueness constraints, and idempotency close races and duplicates.",
      "Rate limits and quotas by operation cost and sensitivity.",
      "Scanners cannot see product intent; human abuse review is mandatory.",
    ],
    glossary: [
      {
        term: "حالة الإساءة (Abuse case)",
        definition: {
          ar: "حالة إساءة: استخدام شرعي الشكل ضد قصد ميزة.",
          en: "Legitimate-shaped use against a feature's intent.",
        },
      },
      {
        term: "سباق المعاملات (Race condition)",
        definition: {
          ar: "سباق معاملات متزامنة على مورد واحد.",
          en: "Concurrent transactions racing on one resource.",
        },
      },
      {
        term: "مفتاح عدم التكرار (Idempotency key)",
        definition: {
          ar: "مفتاح يجعل إعادة طلب عملية واحدة لا مكررة.",
          en: "Key making a resent request one operation, not duplicates.",
        },
      },
      {
        term: "آلة الحالات (State machine)",
        definition: {
          ar: "آلة حالات بانتقالات مسموحة معلنة فقط.",
          en: "Declared allowed transitions only.",
        },
      },
      {
        term: "حد المعدل (Rate limiting)",
        definition: {
          ar: "حد معدل طلبات لكل هوية أو عنوان أو مفتاح.",
          en: "Request rate limits per identity, address, or key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فحوص تصميم آمن\nchecks=['abuse cases','server authority','atomicity','idempotency','rate limits']\nprint(' + '.join(checks))",
    quiz: [
      {
        questionAr:
          "كوبون أحادي الاستخدام نجح في طلبين متزامنين. العيب والضابط؟",
        questionEn:
          "A single-use coupon succeeded in two concurrent requests. Flaw and control?",
        optionsAr: [
          "سباق معاملات؛ استرداد ذري شرطي وقيد تفرد",
          "بطء قاعدة",
          "غياب شعار",
          "كبر رمز كوبون",
        ],
        optionsEn: [
          "Race condition; atomic conditional redemption and uniqueness constraint",
          "Database slowness",
          "Missing logo",
          "Coupon code size",
        ],
        answer: 0,
        explanationAr: "فحص ثم تسجيل بخطوتين يفتح نافذة سباق.",
        explanationEn: "Check-then-record in two steps opens a race window.",
      },
      {
        questionAr:
          "طلب شراء يحمل سعرًا أرسله العميل أقل من الكتالوج وقبله الخادم. المبدأ المنتهك؟",
        questionEn:
          "A purchase carries a client-sent price below catalog and the server accepts it. Violated principle?",
        optionsAr: [
          "ترميز مخرجات",
          "سلطة الخادم على الحقائق المالية وإعادة اشتقاقها",
          "HSTS",
          "SameSite",
        ],
        optionsEn: [
          "Output encoding",
          "Server authority over financial facts, re-deriving them",
          "HSTS",
          "SameSite",
        ],
        answer: 1,
        explanationAr: "قيم مال وحالة لا تقبل من عميل أبدًا.",
        explanationEn:
          "Money and state values are never accepted from clients.",
      },
      {
        questionAr:
          "إعادة إرسال دفع بسبب انقطاع شبكة خصمت مرتين. الضابط التصميمي؟",
        questionEn:
          "A payment resent after network drop debited twice. Design control?",
        optionsAr: [
          "حد معدل دخول",
          "رمز CSRF وحده",
          "مفتاح Idempotency فريد ونتيجة محفوظة تعاد كما هي",
          "تشفير قرص",
        ],
        optionsEn: [
          "Login rate limit",
          "CSRF token alone",
          "Unique idempotency key with stored result returned as-is",
          "Disk encryption",
        ],
        answer: 2,
        explanationAr: "Idempotency يجعل إعادة الإرسال آمنة بطبيعتها.",
        explanationEn: "Idempotency makes resending inherently safe.",
      },
      {
        questionAr:
          "ماسح أمني نظيف لكن تجربة مجانية تُحصد بحسابات متعددة. الدرس؟",
        questionEn:
          "Security scanner is clean but a free trial is harvested via multiple accounts. Lesson?",
        optionsAr: [
          "الماسح كافٍ",
          "زد حجم شعار",
          "احذف التجربة دائمًا",
          "منطق أعمال وحالات إساءة تراجع بشرًا لا أدوات أنماط فقط",
        ],
        optionsEn: [
          "Scanner suffices",
          "Enlarge logo",
          "Always delete trials",
          "Business logic and abuse cases need human review, not pattern tools only",
        ],
        answer: 3,
        explanationAr: "قصد المنتج وإساءته خارج فهم ماسح تقني.",
        explanationEn:
          "Product intent and its abuse sit outside technical scanner understanding.",
      },
    ],
  },
  {
    slug: "api-security-rest-graphql",
    titleAr:
      "أمن واجهات API (API Security: REST & GraphQL): تفويض كائن وحدود وGraphQL وعقود لا تتسرب",
    titleEn:
      "API security: object authorization, limits, GraphQL, and non-leaking contracts",
    summaryAr:
      "واجهة API باب تطبيقك البرمجي: كل مسار وبارامتر وحقل رد سطح قرار أمني. نطبق أمن API بمنهج OWASP API Security: تفويض كائن ووظيفة لكل مسار، مصادقة وحدود معدل وحجم، تحقق مخطط صارم وحقول رد دنيا، GraphQL بعمق وتعقيد وصلاحيات حقول، مفاتيح API وOAuth بنطاقات ضيقة، وإصدارات وجرد مسارات لا ينسى قديمًا مكشوفًا.",
    summaryEn:
      "An API is your app's programmatic door: every path, parameter, and response field is a security-decision surface. We apply API security in the OWASP API Security spirit: object and function authorization per path, authentication with rate and size limits, strict schema validation and minimal response fields, GraphQL with depth, complexity, and field permissions, API keys and OAuth with narrow scopes, and versioning plus path inventory never forgetting an exposed legacy route.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-api-security/",
    prerequisitesAr: [
      "REST وOpenAPI وتفويض كائنات وCSRF وكوكيز من دروس سابقة.",
      "مصادقة وجلسات وOAuth بنطاقات من الوحدة الثانية.",
      "واجهات مختبرك وحسابات اختبارك فقط.",
    ],
    prerequisitesEn: [
      "REST, OpenAPI, object authorization, CSRF, and cookies from earlier lessons.",
      "Authentication, sessions, and OAuth scopes from unit two.",
      "Your lab APIs and test accounts only.",
    ],
    objectivesAr: [
      "تطبيق تفويض كائن ووظيفة على كل مسار API بلا استثناء.",
      "تحقق مخطط طلب صارم وحقول رد دنيا تمنع تسريبًا وتعيينًا جماعيًا.",
      "حدود معدل وحجم وترقيم صفحات ضد استنزاف وتعداد جماعي.",
      "تأمين GraphQL بعمق وتعقيد وصلاحيات حقول وتعطيل استكشاف إنتاجي.",
      "جرد وإصدار مسارات API وإيقاف قديم مكشوف بأمان.",
    ],
    objectivesEn: [
      "Apply object and function authorization on every API path without exception.",
      "Strict request-schema validation and minimal response fields preventing leaks and mass assignment.",
      "Rate, size, and pagination limits against exhaustion and mass enumeration.",
      "Secure GraphQL with depth, complexity, field permissions, and disabled production introspection.",
      "Inventory and version API paths, safely retiring exposed legacy routes.",
    ],
    explanationAr: [
      "أخطر عيوب API تكرار لعيوب الويب بثوب برمجي: تفويض كائن مكسور يغير معرفًا في مسار فيقرأ بيانات غيره، تفويض وظيفة مكسور ينادي مسار إدارة بدور عضو، تعيين جماعي يقبل حقولًا حساسة، وردود مفرطة الحقول تسرب بيانات داخلية لأن الواجهة احتاجت حقلين فأرجع الخادم الكائن كله. كل مسار API يخضع لأسئلة الدرس نفسه: من أنت، ما دورك، هل الكائن لك، ما الحقول المسموحة دخولًا وخروجًا.",
      "مصادقة API بحسب العميل: جلسات كوكيز لتطبيق ويبك مع CSRF، رموز Bearer قصيرة وRefresh دوّار لجوّال، مفاتيح API لخادم لخادم مخزنة مجزأة وبنطاقات ضيقة وتدوير وإلغاء، وOAuth بنطاقات أقل امتياز لطرف ثالث. حدود معدل لكل مفتاح ومستخدم وIP، وحجم جسم طلب وعدد عناصر وترقيم صفحات بحد أقصى يمنع سحب قاعدة كاملة بطلب واحد أو تعدادًا جماعيًا صامتًا.",
      "GraphQL مرونة بثمن أمني: استعلامات متداخلة عميقة أو معقدة تستنزف خادمًا، وحقول حساسة تصل بلا صلاحية حقل، واستكشاف مخطط (Introspection) في الإنتاج خريطة مجانية لبنيتك. ضوابطه حد عمق وتعقيد وكلفة استعلام، صلاحيات على مستوى حقل وكائن، تعطيل استكشاف إنتاجي أو تقييده بمصادقة قوية، واستعلامات محفوظة موقعة للعملاء المعروفين حيث يناسب، وحدود معدل بكلفة لا بعدد طلبات فقط.",
      "جرد وإصدارات يحميان من النسيان: كل مسار موثق بعقد OpenAPI أو مخطط GraphQL بمالك ومصادقة وتفويض، مسارات قديمة بإيقاف مجدول وإشعار ومراقبة استخدام حتى الصفر ثم حذف، وبيئات اختبار API ببيانات افتراضية لا نسخ إنتاج. مسار منسي بلا مصادقة من إصدار قديم ثغرة كلاسيكية لا يجدها فحص يركز على الجديد وحده.",
    ],
    explanationEn: [
      "The most dangerous API flaws repeat web flaws in programmatic dress: broken object authorization changing an ID in a path to read another's data, broken function authorization calling an admin path with a member role, mass assignment accepting sensitive fields, and excessive response fields leaking internal data because the UI needed two fields and the server returned the whole object. Every API path faces the same questions: who are you, what is your role, is the object yours, which fields are allowed in and out.",
      "API authentication by client: cookie sessions for your web app with CSRF protection, short Bearer tokens with rotating refresh for mobile, API keys for server-to-server stored hashed with narrow scopes, rotation, and revocation, and OAuth with least-privilege scopes for third parties. Rate limits per key, user, and IP; request body size, item counts, and pagination maximums preventing whole-database pulls in one request or silent mass enumeration.",
      "GraphQL flexibility has a security price: deeply nested or complex queries exhaust servers, sensitive fields reachable without field permission, and schema introspection in production as a free map of your structure. Its controls are depth, complexity, and query-cost limits; field- and object-level permissions; disabling production introspection or restricting it behind strong auth; persisted signed queries for known clients where fitting; and rate limits by cost, not request count alone.",
      "Inventory and versioning protect against forgetting: every path documented in an OpenAPI contract or GraphQL schema with owner, authentication, and authorization; legacy paths with scheduled retirement, notice, and usage monitoring to zero then deletion; API test environments with fictional data, never production copies. A forgotten unauthenticated path from an old version is a classic flaw that new-focused scanning misses.",
    ],
    sections: [
      {
        title: {
          ar: "عقد مسار آمن: مخطط دخول وخروج وتفويض معلن",
          en: "Secure path contract: declared input/output schema and authorization",
        },
        paragraphs: {
          ar: [
            "لكل مسار عقد مكتوب: مصادقة ونطاق أو دور، مخطط طلب بحقول وأنواع وحدود ورفض زائد، مخطط رد بحقول دنيا صريحة، أخطاء موحدة لا تسرب بنية، وحد معدل وحجم. العقد يولد تحققًا واختبارات وتوثيقًا من مصدر واحد فلا تنحرف الحقيقة.",
            "حقول رد تبنى بقائمة سماح صريحة لكل دور؛ كائن قاعدة بيانات كامل لا يسلّم للعميل أبدًا مهما بدا مريحًا.",
          ],
          en: [
            "Each path has a written contract: authentication and scope or role, request schema with fields, types, limits, and excess rejection, response schema with explicit minimal fields, uniform errors leaking no structure, rate and size limits. The contract generates validation, tests, and documentation from one source so truth cannot drift.",
            "Response fields are built by explicit allowlist per role; a whole database object is never handed to clients however convenient it seems.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# رسم عقد مسار API (بأسلوب OpenAPI)\npaths:\n  /orders/{id}:\n    get:\n      security: [{ bearerAuth: ['orders:read'] }]\n      # فحوص خادم: دور + ملكية كائن قبل أي بيانات\n      responses:\n        '200': { description: 'Order summary: id, status, total only' }\n        '404': { description: 'Not found or not yours (uniform)' }\n      x-rate-limit: '60/min per user'",
          explanation: {
            ar: "عقد معلن يجعل التفويض والحقول والحدود قابلة اختبار.",
            en: "A declared contract making authorization, fields, and limits testable.",
          },
          expectedOutput: "orders:read + ownership check",
        },
        table: {
          title: {
            ar: "قرار: سطح API وضابطه الأساسي",
            en: "Decision: API surface and its core control",
          },
          headers: {
            ar: ["السطح", "الخطر", "الضابط"],
            en: ["Surface", "Risk", "Control"],
          },
          rows: [
            {
              cellsAr: [
                "مسار كائن بمعرف",
                "قراءة كائن الغير IDOR",
                "تفويض كائن خادمي و404 موحد",
              ],
              cellsEn: [
                "Object path with ID",
                "Reading another's object, IDOR",
                "Server object authorization, uniform 404",
              ],
            },
            {
              cellsAr: [
                "مسار إدارة",
                "عضو ينادي وظيفة مدير",
                "تفويض وظيفة ودور وMFA وتدقيق",
              ],
              cellsEn: [
                "Admin path",
                "Member calling admin function",
                "Function authorization, role, MFA, audit",
              ],
            },
            {
              cellsAr: [
                "رد كائن كامل",
                "تسريب حقول داخلية",
                "قائمة سماح حقول رد لكل دور",
              ],
              cellsEn: [
                "Whole-object response",
                "Internal field leakage",
                "Response field allowlist per role",
              ],
            },
            {
              cellsAr: [
                "GraphQL متداخل",
                "استنزاف وحقول حساسة",
                "عمق وكلفة وصلاحيات حقول",
              ],
              cellsEn: [
                "Nested GraphQL",
                "Exhaustion, sensitive fields",
                "Depth, cost, field permissions",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حقول رد زائدة تسريب صامت متراكم",
            en: "Note: excessive response fields are silent accumulating leakage",
          },
          body: {
            ar: "حقل داخلي واحد اليوم يصبح خريطة بنية وبيانات غدًا؛ قائمة سماح رد لكل دور.",
            en: "One internal field today becomes a structure and data map tomorrow; response allowlist per role.",
          },
        },
      },
      {
        title: {
          ar: "GraphQL بعمق وتعقيد وصلاحيات حقول",
          en: "GraphQL with depth, complexity, and field permissions",
        },
        paragraphs: {
          ar: [
            "حد عمق تداخل وكلفة استعلام محسوبة بحقول وقوائم، ومهلة تنفيذ، وصلاحية لكل حقل حساس وكائن مرتجع، وتعطيل استكشاف إنتاجي. استعلام شرعي معقد له مسار موثق بكلفة معلنة أو استعلام محفوظ موقع.",
            "أخطاء GraphQL موحدة لا تكشف مسارات ملفات أو استعلامات داخلية، وتسجيل كلفة استعلامات شاذة وتنبيهها.",
          ],
          en: [
            "Nesting-depth limits and query cost computed by fields and lists, execution timeouts, permission per sensitive field and returned object, and disabled production introspection. A legitimately complex query gets a documented path with declared cost or a persisted signed query.",
            "Uniform GraphQL errors revealing no file paths or internal queries, with abnormal query-cost logging and alerting.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// رسم حواجز GraphQL\nconst limits = {\n  maxDepth: 8,\n  maxComplexity: 1000,       // ميزانية كلفة حقل + قائمة\n  introspectionInProduction: false,\n  fieldPermissions: 'check per sensitive field and object',\n  timeoutMs: 5000,\n};\nconsole.log(limits);",
          explanation: {
            ar: "حدود عمق وكلفة وصلاحيات حقول قبل تنفيذ استعلام.",
            en: "Depth, cost, and field-permission limits before query execution.",
          },
          expectedOutput: `{
  maxDepth: 8,
  maxComplexity: 1000,
  introspectionInProduction: false,
  fieldPermissions: 'check per sensitive field and object',
  timeoutMs: 5000
}`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حد عدد طلبات وحده لا يحد كلفة GraphQL",
            en: "Warning: request-count limits alone do not bound GraphQL cost",
          },
          body: {
            ar: "طلب واحد متداخل قد يكلف ألف طلب بسيط؛ حد الكلفة هو المعيار.",
            en: "One nested request may cost a thousand simple ones; cost limits are the criterion.",
          },
        },
      },
      {
        title: {
          ar: "مفاتيح API ونطاقات وتدوير وإلغاء",
          en: "API keys, scopes, rotation, and revocation",
        },
        paragraphs: {
          ar: [
            "مفتاح API سر يخزن مجزأً كبصمة لا نصًا صريحًا، يعرض مرة عند الإنشاء، بنطاقات ضيقة وبيئة واحدة وانتهاء وتدوير بتداخل وإلغاء فوري وسجل استخدام لكل مفتاح. مفتاح مسرب بنطاق قراءة محدود أثره أصغر من مفتاح شامل أبدي.",
            "عملاء متصفح لا يحملون مفاتيح خادم سرية أبدًا؛ أي سر في كود عميل علني بطبيعته ويعامل كمعرف لا اعتماد.",
          ],
          en: [
            "An API key is a secret stored hashed as a fingerprint, not plaintext, shown once at creation, with narrow scopes, one environment, expiry, overlapping rotation, instant revocation, and per-key usage logging. A leaked read-limited key has smaller impact than an eternal all-powerful key.",
            "Browser clients never carry secret server keys; any secret in client code is public by nature and treated as an identifier, not a credential.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# رسم دورة حياة مفتاح API\nkey_record = {\n  'id': 'key_123', 'hash': 'sha256-of-key-stored-only',\n  'scopes': ['orders:read'], 'environment': 'production',\n  'expires': '2027-01-01', 'last_used': None, 'revoked': False,\n}\n# Show plaintext once at creation; rotate with overlap; revoke instantly\nprint(key_record[\"scopes\"], key_record[\"environment\"], \"revoked:\", key_record[\"revoked\"])",
          explanation: {
            ar: "مفتاح مجزأ التخزين ضيق النطاق قابل تدوير وإلغاء.",
            en: "Hashed-storage, narrow-scope key, rotatable and revocable.",
          },
          expectedOutput: "['orders:read'] production revoked: False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرد مسارات دوري يقارن عقدًا بواقع خادم",
            en: "Tip: periodic path inventory comparing contract to server reality",
          },
          body: {
            ar: "مسار حي غير موثق أو موثق بلا مالك إنذار يحقق فورًا لا ينتظر تدقيقًا سنويًا.",
            en: "A live undocumented path or ownerless documented one is an alarm investigated now, not at annual audit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصادقة API دون تفويض كائن ووظيفة",
          en: "Mistake: API authentication without object and function authorization",
        },
        body: {
          ar: "مسجل لا يعني مخولًا لكل كائن ومسار؛ فحصان مستقلان لكل طلب.",
          en: "Logged in does not mean authorized for every object and path; two independent checks per request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقيم صفحات بلا حد أقصى",
          en: "Mistake: pagination without a maximum",
        },
        body: {
          ar: "طلب واحد يسحب قاعدة كاملة تعدادًا جماعيًا؛ حد حجم وصفحة ومعدل.",
          en: "One request pulls a whole database in mass enumeration; size, page, and rate limits.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مسار إصدار قديم منسي بلا مصادقة",
          en: "Mistake: forgotten legacy-version path without authentication",
        },
        body: {
          ar: "جرد مسارات وإيقاف مجدول مراقب حتى حذف فعلي.",
          en: "Path inventory and monitored scheduled retirement until actual deletion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عقد آمن لمسار فواتير API",
          en: "Exercise: secure contract for an invoices API path",
        },
        prompt: {
          ar: "صمم مسارات قائمة وقراءة وإنشاء فواتير: مصادقة ونطاقات وتفويض كائن ومخططات دخول وخروج وحدود وأخطاء واختبارات حسابين.",
          en: "Design list, read, and create invoice paths: authentication, scopes, object authorization, input/output schemas, limits, errors, and two-account tests.",
        },
        requirements: {
          ar: [
            "حقول رد دنيا لكل دور.",
            "اختبار كائن غير ومسار إدارة بدور عضو.",
          ],
          en: [
            "Minimal response fields per role.",
            "Other-object test and admin path with member role.",
          ],
        },
        hint: {
          ar: "قائمة فواتير بنطاق مالك وحد صفحة أقصى لا استثناء له.",
          en: "Invoice list scoped to owner with a maximum page size, no exceptions.",
        },
        solution: {
          language: "bash",
          code: "cat > invoices-api-contract.txt <<'EOF'\nGET /invoices: scope invoices:read, owner-scoped, max page 50\nGET /invoices/{id}: ownership check, uniform 404, minimal fields\nPOST /invoices: schema allowlist, server-computed totals, idempotency key\nErrors uniform; rate limits per user/key; audit sensitive actions\nEOF\ncat invoices-api-contract.txt",
          explanation: {
            ar: "عقد مسارات كامل قابل تحويل لاختبارات آلية.",
            en: "A complete path contract convertible to automated tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود GraphQL لمتجر",
          en: "Exercise: GraphQL limits for a store",
        },
        prompt: {
          ar: "حدد عمقًا وتعقيدًا وصلاحيات حقول منتج وطلب ومستخدم، وسياسة استكشاف إنتاجي واستعلامات محفوظة لعملاء معروفين.",
          en: "Define depth, complexity, and field permissions for product, order, and user; production introspection policy; and persisted queries for known clients.",
        },
        requirements: {
          ar: [
            "كلفة استعلام شرعي نموذجي محسوبة ومبررة.",
            "حقول حساسة بصلاحيات معلنة.",
          ],
          en: [
            "Typical legitimate query cost computed and justified.",
            "Sensitive fields with declared permissions.",
          ],
        },
        hint: {
          ar: "حقول تكلفة داخلية وبيانات مستخدم ليست حقول منتج عامة.",
          en: "Internal cost fields and user data are not public product fields.",
        },
        solution: {
          language: "javascript",
          code: "const graphqlPolicy={maxDepth:7,maxComplexity:800,\n introspection:'disabled in production',\n sensitiveFields:{User:['email','phone'],Order:['internalNotes']},\n persistedQueries:'signed for known clients'};\nconsole.log(graphqlPolicy);",
          explanation: {
            ar: "سياسة GraphQL بحدود وصلاحيات معلنة قابلة اختبار.",
            en: "A GraphQL policy with declared testable limits and permissions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل مسار API سؤال تفويض كائن ووظيفة مستقل.",
      "مخطط دخول صارم وحقول رد دنيا بقوائم سماح.",
      "حدود معدل وحجم وترقيم تمنع تعدادًا واستنزافًا.",
      "GraphQL بعمق وكلفة وصلاحيات حقول لا مرونة مفتوحة.",
      "جرد مسارات وإيقاف قديم مراقب حتى حذف.",
    ],
    takeawaysEn: [
      "Every API path is an independent object and function authorization question.",
      "Strict input schema and minimal response fields via allowlists.",
      "Rate, size, and pagination limits prevent enumeration and exhaustion.",
      "GraphQL with depth, cost, and field permissions, not open flexibility.",
      "Path inventory and monitored legacy retirement until deletion.",
    ],
    glossary: [
      {
        term: "كسر تفويض مستوى الكائن (BOLA / IDOR)",
        definition: {
          ar: "تفويض كائن مكسور في API بمعرف كائن.",
          en: "Broken object-level authorization in APIs.",
        },
      },
      {
        term: "نطاق الصلاحية (Scope)",
        definition: {
          ar: "نطاق صلاحية ضيق لرمز أو مفتاح API.",
          en: "Narrow permission scope for a token or API key.",
        },
      },
      {
        term: "استكشاف المخطط (Introspection)",
        definition: {
          ar: "استكشاف مخطط GraphQL يكشف بنيته.",
          en: "GraphQL schema exploration revealing structure.",
        },
      },
      {
        term: "الاستعلام المحفوظ (Persisted query)",
        definition: {
          ar: "استعلام GraphQL محفوظ موقع لعميل معروف.",
          en: "Saved signed GraphQL query for a known client.",
        },
      },
      {
        term: "التعداد الجماعي (Mass enumeration)",
        definition: {
          ar: "تعداد جماعي يسحب بيانات كثيرة بطلبات آلية.",
          en: "Mass data pulling via automated requests.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# طبقات أمان API\nlayers=['authn','object authz','function authz','schema','limits','inventory']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr: "API مصادق جيدًا لكن تغيير معرف طلب يقرأ طلب غيرك. العيب؟",
        questionEn:
          "API authenticates well but changing an order ID reads another's order. Flaw?",
        optionsAr: [
          "مصادقة غائبة",
          "تفويض كائن مكسور IDOR رغم المصادقة",
          "CORS واسع فقط",
          "غياب ترقيم",
        ],
        optionsEn: [
          "Missing authentication",
          "Broken object authorization, IDOR, despite authentication",
          "Wide CORS only",
          "Missing pagination",
        ],
        answer: 1,
        explanationAr: "مصادقة وتفويض كائن فحصان مستقلان.",
        explanationEn:
          "Authentication and object authorization are independent checks.",
      },
      {
        questionAr:
          "رد API يرجع كائن مستخدم كاملًا بحقول داخلية لأن الواجهة تحتاج الاسم. الإصلاح؟",
        questionEn:
          "API returns a whole user object with internal fields because UI needs the name. Fix?",
        optionsAr: [
          "تشفير الرد كله",
          "حذف الواجهة",
          "زيادة حد معدل",
          "قائمة سماح حقول رد دنيا لكل دور",
        ],
        optionsEn: [
          "Encrypt the whole response",
          "Delete the UI",
          "Raise rate limit",
          "Minimal response-field allowlist per role",
        ],
        answer: 3,
        explanationAr: "حقول زائدة تسريب بنية وبيانات متراكم.",
        explanationEn:
          "Excess fields are accumulating structure and data leakage.",
      },
      {
        questionAr:
          "استعلام GraphQL واحد متداخل يستنزف الخادم رغم حد عدد طلبات. الضابط الناقص؟",
        questionEn:
          "One nested GraphQL query exhausts the server despite request-count limits. Missing control?",
        optionsAr: [
          "حد عمق وتعقيد وكلفة استعلام ومهلة تنفيذ",
          "كوكيز أكثر",
          "شعار أكبر",
          "مفتاح API أطول",
        ],
        optionsEn: [
          "Depth, complexity, query-cost limits, and execution timeout",
          "More cookies",
          "Bigger logo",
          "Longer API key",
        ],
        answer: 0,
        explanationAr: "كلفة الاستعلام لا عدده هي مورد GraphQL الحقيقي.",
        explanationEn: "Query cost, not count, is GraphQL's real resource.",
      },
      {
        questionAr:
          "مسار API قديم بلا مصادقة ما زال حيًا بعد إصدار جديد محمي. الدرس؟",
        questionEn:
          "An old unauthenticated API path remains live after a protected new version. Lesson?",
        optionsAr: [
          "الجديد يكفي",
          "احذف الجديد",
          "جرد مسارات وإيقاف قديم مراقب حتى حذف فعلي",
          "زد توثيقًا فقط",
        ],
        optionsEn: [
          "New version suffices",
          "Delete the new version",
          "Path inventory and monitored legacy retirement until actual deletion",
          "Only add documentation",
        ],
        answer: 2,
        explanationAr: "المنسي المكشوف ثغرة كلاسيكية لا يراها تركيز الجديد.",
        explanationEn:
          "Forgotten exposed paths are a classic flaw new-focus misses.",
      },
    ],
  },
  {
    slug: "dependencies-supply-chain-configuration",
    titleAr:
      "التبعيات وسلسلة الإمداد والإعدادات (Dependencies, Supply Chain & Configuration): مكونات محدثة وبناء موثوق وبيئة مقواة",
    titleEn:
      "Dependencies, supply chain, and configuration: updated components, trusted builds, hardened environments",
    summaryAr:
      "تطبيقك يقف على مئات الحزم وصور حاويات وخط بناء وخدمات سحابية؛ ثغرة أو اختراق في أي منها يصبح ثغرتك. نبني سلسلة إمداد آمنة: جرد مكونات SBOM وفحص ثغرات SCA وتحديث منضبط، ملفات قفل وتوقيع وتحقق، خط بناء بصلاحيات ضيقة وأسرار محمية، وإعدادات إنتاج مقواة بلا افتراضيات ولا صفحات خطأ مفصلة ولا تخزين عام.",
    summaryEn:
      "Your app stands on hundreds of packages, container images, a build pipeline, and cloud services; a flaw or compromise in any becomes yours. We build a secure supply chain: component inventory (SBOM) and vulnerability scanning (SCA) with disciplined updating, lockfiles with signing and verification, a build pipeline with narrow permissions and protected secrets, and hardened production configuration without defaults, verbose errors, or public storage.",
    duration: "90 دقيقة",
    source: "https://www.cisa.gov/secure-our-world",
    prerequisitesAr: [
      "OWASP: مكونات ضعيفة وإعداد خاطئ وفشل سلامة عائلات مستقلة.",
      "أسرار ومدير أسرار وتدوير من درس حماية البيانات.",
      "Git وCI أساسيات من مسار التطوير.",
    ],
    prerequisitesEn: [
      "OWASP: vulnerable components, misconfiguration, and integrity failures as families.",
      "Secrets, secrets manager, and rotation from the data-protection lesson.",
      "Git and CI basics from the development track.",
    ],
    objectivesAr: [
      "جرد مكونات تطبيق بـSBOM وفحص ثغرات معروفة باستمرار.",
      "تحديث تبعيات بانضباط: قفل إصدارات واختبار وتدرج وتراجع.",
      "حماية خط بناء: صلاحيات ضيقة وأسرار وتوقيع مخرجات وتحقق نشر.",
      "تقوية إعدادات إنتاج: افتراضيات مغيرة وأخطاء عامة وتخزين خاص.",
      "تقييم موردين ومكونات قبل اعتمادها بمعايير صيانة وأمان.",
    ],
    objectivesEn: [
      "Inventory app components with an SBOM and scan known vulnerabilities continuously.",
      "Update dependencies with discipline: version locking, testing, staging, rollback.",
      "Protect the build pipeline: narrow permissions, secrets, signed outputs, verified deployment.",
      "Harden production configuration: changed defaults, generic errors, private storage.",
      "Evaluate vendors and components before adoption by maintenance and security criteria.",
    ],
    explanationAr: [
      "مكونات ضعيفة وقديمة عائلة OWASP لأن مكتبة واحدة بثغرة منشورة وبرهان استغلال علني تحول تطبيقك هدفًا آليًا معروف العنوان. الدفاع جرد كامل: ملفات قفل تحدد إصدارات دقيقة، SBOM يعدد مكونات مباشرة ومتعدية، فحص SCA في CI وجدولة دورية يقارن بقواعد ثغرات، وتحديث منضبط بأولوية خطورة واستغلال فعلي لا بترتيب ظهور. تحديثات أمنية صغيرة متكررة أأمن من قفزة سنوية ضخمة مؤجلة خوفًا.",
      "سلامة سلسلة الإمداد أعمق من تحديث: حزمة مخترقة أو اسم مشابه خادع (Typosquatting) أو حساب ناشر مسروق قد يزرع كودًا في تحديث يبدو شرعيًا. ضوابطها تثبيت إصدارات وبصمات في ملف قفل، مراجعة تغييرات تبعيات كتغييرات كود، مصادر حزم موثوقة ومرايا داخلية عند الحاجة، توقيع مخرجات بناء وتحقق نشر من التوقيع، وصلاحيات خط بناء ضيقة لا تستطيع تعديل إنتاج إلا عبر مسار نشر معتمد مسجل.",
      "إعداد خاطئ أرخص أبواب المهاجم: حسابات وكلمات افتراضية، لوحات إدارة مكشوفة للإنترنت، تخزين سحابي عام، صفحات خطأ مفصلة بمسارات ونسخ، خدمات ومنافذ زائدة، صلاحيات سحابية واسعة، ونسخ احتياطية قابلة تنزيل. تقوية منهجية بقوائم إعداد معيارية لكل طبقة، بنية ككود تراجع وتختبر، فحص إعداد سحابي مستمر، وبيئات اختبار لا تحمل بيانات إنتاج ولا أسرارها.",
      "اعتماد مكون أو مورد قرار أمني: صيانة نشطة وسجل إصلاح ثغرات وسياسة إفصاح وترخيص واضح وحجم تبعيات متعدية وبدائل عند توقف صيانة. كل تبعية جديدة سطح هجوم والتزام تحديث؛ مكتبة صغيرة تنسخ وظيفتها بأمان أحيانًا أخف من اعتماد ضخم، ومكون مهجور في قلب مصادقة خطر يستبدل مخططًا لا عند حادث.",
    ],
    explanationEn: [
      "Vulnerable and outdated components are an OWASP family because one library with a published flaw and public exploit proof turns your app into a known automated target. Defense is complete inventory: lockfiles pinning exact versions, an SBOM enumerating direct and transitive components, SCA scanning in CI and on schedule against vulnerability databases, and disciplined updating prioritized by severity and real exploitation, not appearance order. Small frequent security updates are safer than a huge feared annual leap.",
      "Supply-chain integrity goes deeper than updating: a compromised package, deceptive lookalike name (typosquatting), or stolen publisher account can plant code in a seemingly legitimate update. Controls are pinned versions and hashes in lockfiles, reviewing dependency changes like code changes, trusted package sources and internal mirrors when needed, signed build outputs with deployment signature verification, and narrow build-pipeline permissions unable to alter production except via an approved logged deployment path.",
      "Misconfiguration is the attacker's cheapest door: default accounts and passwords, internet-exposed admin panels, public cloud storage, verbose error pages with paths and versions, excess services and ports, broad cloud permissions, downloadable backups. Systematic hardening with standard configuration checklists per layer, infrastructure as code reviewed and tested, continuous cloud-configuration scanning, and test environments carrying neither production data nor secrets.",
      "Adopting a component or vendor is a security decision: active maintenance, vulnerability-fix record, disclosure policy, clear license, transitive dependency size, and alternatives when maintenance stops. Every new dependency is attack surface and an update obligation; a small library whose function you safely write yourself is sometimes lighter than a huge adoption, and an abandoned component at authentication's heart is a risk replaced by plan, not at incident time.",
    ],
    sections: [
      {
        title: {
          ar: "جرد وفحص وتحديث: إيقاع تبعيات لا ينام",
          en: "Inventory, scan, update: a dependency rhythm that never sleeps",
        },
        paragraphs: {
          ar: [
            "CI يفحص تبعيات كل تغيير وجدولة أسبوعية تفحص بلا تغيير لأن ثغرات تنشر على مكونات ثابتة. نتائج مرتبة بخطورة واستغلال معروف وقابلية وصول في كودك، ومواعيد إصلاح معلنة بحسب خطورة، واستثناءات موثقة بمالك وتاريخ انتهاء.",
            "تحديثات تلقائية مقترحة بطلبات تغيير مختبرة، وتجميع تحديثات صغيرة، وتراجع جاهز. خوف التحديث يعالج باختبارات لا بتجميد إصدارات مثقوبة.",
          ],
          en: [
            "CI scans dependencies on every change and a weekly schedule scans without changes because flaws publish against static components. Results ordered by severity, known exploitation, and reachability in your code, with declared fix deadlines by severity and documented exceptions with owner and expiry.",
            "Automated update proposals as tested change requests, batched small updates, ready rollback. Update fear is treated with tests, not by freezing holed versions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# إيقاع نظافة اعتمادية لمشروعك الخاص\ncat <<'EOF'\nLockfile committed; SBOM generated per release\nSCA scan in CI + weekly schedule; fix by severity/exploitation\nAutomated update PRs with tests; small frequent batches\nExceptions documented with owner + expiry; abandoned deps replaced by plan\nEOF",
          explanation: {
            ar: "إيقاع جرد وفحص وتحديث يمنع تراكم مكونات مثقوبة.",
            en: "An inventory-scan-update rhythm preventing holed-component accumulation.",
          },
          expectedOutput: "SBOM + SCA + tested updates",
        },
        table: {
          title: {
            ar: "قرار: خطر سلسلة إمداد وضابطه",
            en: "Decision: supply-chain risk and its control",
          },
          headers: {
            ar: ["الخطر", "الضابط", "إيقاع"],
            en: ["Risk", "Control", "Rhythm"],
          },
          rows: [
            {
              cellsAr: [
                "مكون بثغرة منشورة",
                "SCA وتحديث بأولوية استغلال",
                "CI وأسبوعي ومواعيد خطورة",
              ],
              cellsEn: [
                "Component with published flaw",
                "SCA and exploitation-prioritized updating",
                "CI, weekly, severity deadlines",
              ],
            },
            {
              cellsAr: [
                "حزمة مخترقة أو مشابهة اسم",
                "قفل وبصمات ومراجعة تغيير تبعيات",
                "كل تغيير تبعية",
              ],
              cellsEn: [
                "Compromised or lookalike package",
                "Locking, hashes, dependency-change review",
                "Every dependency change",
              ],
            },
            {
              cellsAr: [
                "خط بناء مخترق",
                "صلاحيات ضيقة وتوقيع مخرجات",
                "كل بناء ونشر",
              ],
              cellsEn: [
                "Compromised pipeline",
                "Narrow permissions, signed outputs",
                "Every build and deployment",
              ],
            },
            {
              cellsAr: [
                "إعداد منجرف مكشوف",
                "بنية ككود وفحص انحراف مستمر",
                "مستمر وتنبيه فوري",
              ],
              cellsEn: [
                "Drifted exposed configuration",
                "Infrastructure as code, continuous drift scan",
                "Continuous, instant alert",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ثغرة في تبعية متعدية ثغرتك أيضًا",
            en: "Note: a flaw in a transitive dependency is your flaw too",
          },
          body: {
            ar: "SBOM كامل بمتعدياته يكشف ما لم تختره مباشرة لكنه يعمل في تطبيقك.",
            en: "A complete SBOM with transitives reveals what you did not choose directly but runs in your app.",
          },
        },
      },
      {
        title: {
          ar: "خط بناء بصلاحيات ضيقة ومخرجات موقعة",
          en: "Build pipeline with narrow permissions and signed outputs",
        },
        paragraphs: {
          ar: [
            "هوية خط بناء بأقل صلاحيات لكل مرحلة، أسرار من مدير بلا طباعة سجلات، حماية فروع ومراجعة تغييرات خط بناء نفسه، مخرجات موقعة وبصمات تحقق عند نشر، وبيئة بناء نظيفة مؤقتة لكل تشغيل. من يخترق خط البناء يزرع في كل إصدار شرعي.",
            "سجل بناء ونشر كامل: من أطلق ماذا من أي إيداع بأي تبعيات، قابل تدقيق وتراجع سريع لإصدار سابق موقّع.",
          ],
          en: [
            "Build identity with least privilege per stage, secrets from a manager never printed in logs, branch protection and review of pipeline changes themselves, signed outputs with hash verification at deployment, and clean ephemeral build environments per run. Whoever compromises the pipeline plants into every legitimate release.",
            "Complete build and deployment log: who released what from which commit with which dependencies, auditable with fast rollback to a prior signed release.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nPipeline guardrails:\n- Least-privilege identity per stage; secrets never in logs\n- Branch protection; pipeline changes reviewed like code\n- Signed artifacts; deployment verifies signature + hash\n- Ephemeral clean builders; full build/deploy audit log\nEOF",
          explanation: {
            ar: "حواجز خط بناء تحمي سلامة كل إصدار شرعي.",
            en: "Pipeline guardrails protecting every legitimate release's integrity.",
          },
          expectedOutput: "signed artifacts, verified deployment",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أسرار خط بناء واسعة الصلاحية كنز مهاجم",
            en: "Warning: broad build-pipeline secrets are an attacker treasure",
          },
          body: {
            ar: "سر نشر شامل مسرب يعدل إنتاجًا مباشرة؛ نطاقات ضيقة وتدوير وسجل وصول.",
            en: "A leaked all-powerful deploy secret alters production directly; narrow scopes, rotation, access logs.",
          },
        },
      },
      {
        title: {
          ar: "تقوية إعدادات بفحص مستمر وبنية ككود",
          en: "Configuration hardening with continuous scanning and infrastructure as code",
        },
        paragraphs: {
          ar: [
            "إعدادات طبقات معلنة ككود: شبكة وتخزين وقاعدة بيانات وتطبيق بترويسات وكوكيز وأخطاء عامة، تراجع تغييراتها وتختبر آليًا، وفحص سحابي مستمر ينبه انحرافًا كتخزين صار عامًا أو منفذ فتح. انحراف إعداد حادث صامت حتى يستغل.",
            "حسابات افتراضية تغير أو تحذف، لوحات إدارة خلف شبكة خاصة أو قائمة سماح وMFA، وخدمات زائدة تعطل، وبصمات نسخ تخفى من ردود.",
          ],
          en: [
            "Layer configurations declared as code: network, storage, database, and app with headers, cookies, generic errors; changes reviewed and automatically tested; continuous cloud scanning alerting drift like storage turned public or a port opened. Configuration drift is a silent incident until exploited.",
            "Default accounts changed or deleted, admin panels behind private network or allowlist with MFA, excess services disabled, version fingerprints hidden from responses.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم تدقيق تقوية لبيئتك الخاصة\ncat <<'EOF'\nDefaults changed/deleted; admin behind allowlist + MFA\nStorage private by default; public exceptions documented + expiring\nVerbose errors off in production; version fingerprints hidden\nConfig as code reviewed; drift scanning alerts on change\nEOF",
          explanation: {
            ar: "تدقيق تقوية يغلق أبواب إعداد رخيصة قبل مسح آلي.",
            en: "A hardening audit closing cheap configuration doors before automated scanning.",
          },
          expectedOutput: "private storage, no defaults",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استثناء إعداد عام بموعد انتهاء ومالك",
            en: "Tip: public-configuration exceptions with expiry and owner",
          },
          body: {
            ar: "تخزين عام مؤقت بلا انتهاء يصبح دائمًا منسيًا؛ انتهاء يجبر قرارًا جديدًا واعيًا.",
            en: "Temporary public storage without expiry becomes forgotten permanent; expiry forces a fresh conscious decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميد تبعيات خوفًا من تحديث",
          en: "Mistake: freezing dependencies from update fear",
        },
        body: {
          ar: "إصدارات مثقوبة معروفة أخطر من تحديثات صغيرة مختبرة متكررة.",
          en: "Known holed versions are more dangerous than small frequent tested updates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد حزمة باسم مشابه دون تحقق ناشر",
          en: "Mistake: adopting a lookalike-named package without publisher verification",
        },
        body: {
          ar: "Typosquatting يزرع كودًا بثقة اسم مألوف؛ تحقق مصدر وناشر وبصمة.",
          en: "Typosquatting plants code via familiar-name trust; verify source, publisher, hash.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تخزين سحابي عام لراحة مشاركة مؤقتة",
          en: "Mistake: public cloud storage for temporary sharing convenience",
        },
        body: {
          ar: "روابط موقعة قصيرة لخاص بدل عام دائم منسي.",
          en: "Short signed URLs for private storage instead of forgotten permanent public.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة تحديث تبعيات بمواعيد خطورة",
          en: "Exercise: dependency update policy with severity deadlines",
        },
        prompt: {
          ar: "اكتب سياسة جرد وفحص وتحديث واستثناءات وبدائل مكونات مهجورة، بمواعيد إصلاح بحسب خطورة واستغلال معروف.",
          en: "Write an inventory, scanning, updating, exception, and abandoned-component replacement policy, with fix deadlines by severity and known exploitation.",
        },
        requirements: {
          ar: [
            "مواعيد خطورة معلنة واستثناء بمالك وانتهاء.",
            "إيقاع فحص CI ومجدول معًا.",
          ],
          en: [
            "Declared severity deadlines, exceptions with owner and expiry.",
            "CI and scheduled scanning rhythm together.",
          ],
        },
        hint: {
          ar: "ثغرة مستغلة فعليًا في مكون مكشوف إصلاحها أيام لا أشهر.",
          en: "An actively exploited flaw in an exposed component is fixed in days, not months.",
        },
        solution: {
          language: "bash",
          code: "cat > dependency-policy.txt <<'EOF'\nSBOM per release; SCA in CI + weekly\nCritical exploited: fix 72h; high: 14d; medium: 30d\nAutomated update PRs, tests required, small batches\nExceptions: owner + expiry + compensating control\nAbandoned component: replacement plan within one quarter\nEOF\ncat dependency-policy.txt",
          explanation: {
            ar: "سياسة مواعيد تحول فحصًا إلى إصلاح لا تقارير متراكمة.",
            en: "A deadline policy turning scanning into fixing, not accumulating reports.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق إعدادات بيئة إنتاج افتراضية",
          en: "Exercise: auditing a fictional production environment's configuration",
        },
        prompt: {
          ar: "بيئة فيها تخزين عام ولوحة إدارة مكشوفة وأخطاء مفصلة وحساب افتراضي. رتب إصلاحات بأثر وخطوات تحقق وفحص انحراف لاحق.",
          en: "An environment with public storage, exposed admin panel, verbose errors, and a default account. Order fixes by impact with verification steps and later drift scanning.",
        },
        requirements: {
          ar: [
            "إصلاح مرتب بأثر واستغلال سهل.",
            "تحقق بعد كل إصلاح وفحص انحراف مستمر.",
          ],
          en: [
            "Fixes ordered by impact and ease of exploitation.",
            "Verification after each fix and continuous drift scanning.",
          ],
        },
        hint: {
          ar: "تخزين عام وحساب افتراضي أبواب فورية قبل تجميل أخطاء.",
          en: "Public storage and default accounts are immediate doors before error cosmetics.",
        },
        solution: {
          language: "bash",
          code: "cat > hardening-plan.txt <<'EOF'\n1. Storage private + signed URLs; verify anonymous access denied\n2. Default account deleted; admin allowlist + MFA; verify externally\n3. Verbose errors off; generic responses; hide version fingerprints\n4. Config as code + drift alerts; review exceptions monthly\nEOF\ncat hardening-plan.txt",
          explanation: {
            ar: "خطة تقوية مرتبة بتحقق خارجي بعد كل خطوة.",
            en: "An ordered hardening plan with external verification after each step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكون مثقوب معروف العنوان هدف آلي؛ جرد وفحص وتحديث بإيقاع.",
      "قفل وبصمات ومراجعة تبعيات تحمي سلامة إمداد.",
      "خط بناء ضيق الصلاحيات ومخرجات موقعة متحقق منها.",
      "إعداد مقوى بلا افتراضيات ولا عام منسي وفحص انحراف.",
      "اعتماد مكون قرار أمني بصيانة وبدائل معلنة.",
    ],
    takeawaysEn: [
      "A known holed component is an automated target; inventory, scan, update rhythmically.",
      "Locking, hashes, and dependency review protect supply integrity.",
      "Narrow-permission pipeline and signed verified outputs.",
      "Hardened configuration without defaults or forgotten public access, drift-scanned.",
      "Component adoption is a security decision with maintenance and alternatives declared.",
    ],
    glossary: [
      {
        term: "قائمة مكونات البرمجيات (SBOM)",
        definition: {
          ar: "قائمة مكونات برمجية بمباشرها ومتعديها.",
          en: "Software bill of materials, direct and transitive.",
        },
      },
      {
        term: "تحليل مكونات البرمجيات (SCA)",
        definition: {
          ar: "تحليل مكونات برمجية لثغرات معروفة وتراخيص.",
          en: "Software composition analysis for known flaws and licenses.",
        },
      },
      {
        term: "انتحال اسم حزمة مشابه (Typosquatting)",
        definition: {
          ar: "حزمة باسم مشابه خادع لحزمة مشهورة.",
          en: "Deceptively lookalike-named package.",
        },
      },
      {
        term: "ملف قفل الإصدارات (Lockfile)",
        definition: {
          ar: "ملف قفل إصدارات وبصمات تبعيات دقيقة.",
          en: "Exact dependency versions and hashes lockfile.",
        },
      },
      {
        term: "انحراف الإعدادات (Configuration drift)",
        definition: {
          ar: "انحراف إعداد عن معلن مقوى دون قرار.",
          en: "Configuration drifting from declared hardened state undecided.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# طبقات سلسلة إمداد\nlayers=['SBOM','SCA','lock+hash','signed build','hardened config']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr:
          "مكتبة بثغرة منشورة مستغلة فعليًا في تطبيق مكشوف وتحديثها مؤجل خوفًا. الحكم؟",
        questionEn:
          "A library with a published actively exploited flaw in an exposed app, update postponed from fear. Verdict?",
        optionsAr: [
          "حذر محمود",
          "انتظر قفزة سنوية",
          "خطر معروف العنوان؛ تحديث عاجل مختبر بموعد خطورة",
          "احذف فحص ثغرات",
        ],
        optionsEn: [
          "Commendable caution",
          "Wait for annual leap",
          "Known-address danger; urgent tested update by severity deadline",
          "Delete vulnerability scanning",
        ],
        answer: 2,
        explanationAr: "استغلال فعلي يختصر مواعيد إصلاح لأيام.",
        explanationEn: "Active exploitation shortens fix deadlines to days.",
      },
      {
        questionAr: "حزمة جديدة باسم يكاد يطابق مشهورة وناشر مجهول. الإجراء؟",
        questionEn:
          "A new package with a near-identical name to a famous one and unknown publisher. Action?",
        optionsAr: [
          "تحقق مصدر وناشر وبصمة وبدائل قبل اعتماد",
          "اعتمد لتشابه الاسم",
          "ثبت أحدث إصدار فورًا",
          "انسخها بلا مراجعة",
        ],
        optionsEn: [
          "Verify source, publisher, hash, and alternatives before adoption",
          "Adopt for name similarity",
          "Install latest immediately",
          "Copy without review",
        ],
        answer: 0,
        explanationAr: "Typosquatting يستغل ثقة الاسم المألوف.",
        explanationEn: "Typosquatting exploits familiar-name trust.",
      },
      {
        questionAr:
          "تخزين سحابي عام مؤقت لمشاركة ملفات بلا موعد انتهاء. البديل الآمن؟",
        questionEn:
          "Temporary public cloud storage for file sharing with no expiry. Safe alternative?",
        optionsAr: [
          "عام دائم أريح",
          "اسم مجلد غامض",
          "حذف ملفات فقط",
          "خاص بروابط موقعة قصيرة واستثناء موثق منتهٍ عند ضرورة",
        ],
        optionsEn: [
          "Permanent public is easier",
          "Obscure folder name",
          "Only delete files",
          "Private with short signed URLs; documented expiring exception if necessary",
        ],
        answer: 3,
        explanationAr: "المؤقت بلا انتهاء يصبح مكشوفًا دائمًا منسيًا.",
        explanationEn:
          "Temporary without expiry becomes forgotten permanent exposure.",
      },
      {
        questionAr:
          "خط بناء بصلاحيات إنتاج شاملة وأسرار تطبع في سجلات. أخطر أثر اختراقه؟",
        questionEn:
          "Build pipeline with full production permissions and secrets printed in logs. Worst compromise impact?",
        optionsAr: [
          "بطء بناء",
          "زرع في كل إصدار شرعي وتعديل إنتاج مباشرة",
          "كبر سجلات",
          "غياب شعار",
        ],
        optionsEn: [
          "Slow builds",
          "Planting into every legitimate release and directly altering production",
          "Large logs",
          "Missing logo",
        ],
        answer: 1,
        explanationAr: "سلامة سلسلة إمداد تنهار من خط بناء واسع مكشوف الأسرار.",
        explanationEn:
          "Supply-chain integrity collapses from a broad secret-exposing pipeline.",
      },
    ],
  },
  {
    slug: "logging-monitoring-incident-response-web",
    titleAr:
      "التسجيل والمراقبة والاستجابة لحوادث الويب (Logging, Monitoring & Incident Response): رؤية قبل اختراق صامت",
    titleEn:
      "Logging, monitoring, and web incident response: visibility before silent breach",
    summaryAr:
      "اختراق لا تراه يستمر شهورًا: سجلات غائبة أو غارقة أو مسربة أسرارًا، وتنبيهات لا يقرؤها أحد، واستجابة مرتجلة وقت ذعر. نبني رؤية ويب عملية: سجل تدقيق لأحداث حساسة منقّى، مقاييس وتنبيهات حاسمة قليلة، كشف أنماط هجوم تطبيقية، وبلاي بوك استجابة بأدوار واحتواء واستئصال واستعادة ودروس، وتمارين طاولة قبل حادث حقيقي.",
    summaryEn:
      "A breach you cannot see lasts months: absent, drowning, or secret-leaking logs; alerts nobody reads; improvised response in panic. We build practical web visibility: sanitized audit logging for sensitive events, few decisive metrics and alerts, application attack-pattern detection, and an incident-response playbook with roles, containment, eradication, recovery, and lessons, plus tabletop exercises before a real incident.",
    duration: "90 دقيقة",
    source: "https://www.nist.gov/cybersecurity",
    prerequisitesAr: [
      "أسرار وسجلات نظيفة وتفويض ومصادقة من دروس سابقة.",
      "مدخل الأمن: سجلات وكشف واستجابة حوادث بعمق مدخل.",
      "سيناريوهات افتراضية وتمارين طاولة فقط.",
    ],
    prerequisitesEn: [
      "Secrets, clean logs, authorization, and authentication from earlier lessons.",
      "Security foundations: logging, detection, and incident response at intro depth.",
      "Fictional scenarios and tabletop exercises only.",
    ],
    objectivesAr: [
      "تصميم سجل تدقيق لأحداث حساسة بمن ومتى وماذا ونتيجة دون أسرار.",
      "اختيار مقاييس وتنبيهات حاسمة قليلة قابلة تصرف فوري.",
      "كشف أنماط هجوم تطبيقية: حشو اعتماديات وتعداد وحقن وتصدير جماعي.",
      "كتابة بلاي بوك استجابة ويب بأدوار واحتواء واستعادة وتواصل.",
      "قياس زمن كشف واحتواء بتمارين طاولة دورية.",
    ],
    objectivesEn: [
      "Design audit logging for sensitive events: who, when, what, result, without secrets.",
      "Choose few decisive metrics and alerts enabling immediate action.",
      "Detect application attack patterns: credential stuffing, enumeration, injection, mass export.",
      "Write a web incident playbook with roles, containment, recovery, and communication.",
      "Measure detection and containment time with periodic tabletop exercises.",
    ],
    explanationAr: [
      "سجل تدقيق أمني يجيب من فعل ماذا ومتى ومن أين وبأي نتيجة في أحداث حساسة: دخول ناجح وفاشل، تغيير كلمة وبريد وصلاحيات، تصدير وتنزيل جماعي، أفعال إدارة، رفض تفويض متكرر، تغيير إعدادات وأسرار. صيغة منظمة بمعرف طلب ووقت موحد ومستخدم وكائن ونتيجة، منقاة من كلمات ورموز وبيانات حساسة، محمية من عبث ووصول واسع، واحتفاظ يسمح تحقيقًا بعد اكتشاف متأخر.",
      "تنبيهات حاسمة قليلة تتفوق على فيضان لوحات: قفزة فشل دخول، دخول مدير من مكان غريب، تصدير جماعي شاذ، رفض تفويض متسلسل على كائنات متعددة، أخطاء حقن وSSRF مرفوضة متكررة، تغيير صلاحيات خارج ساعات عمل، وانتهاء شهادة قريب. كل تنبيه بمالك وخطوة تصرف أولى وبلاي بوك مرتبط؛ تنبيه بلا تصرف ضجيج يدرب الفريق على التجاهل.",
      "كشف تطبيقي يفهم منطق منتجك: حساب يقرأ كائنات بمعرفات متسلسلة، مفتاح API يتجاوز نمط استخدامه، كوبونات تخمن، إعادة تعيين كلمات جماعية، ورفع ملفات مرفوضة متكررة. عتبات بخط أساس سلوك شرعي ومراجعة إيجابيات كاذبة، وربط أحداث بمعرف طلب ومستخدم عبر خدمات حتى لا تتفتت القصة. كشف جيد يقاس بزمن اكتشاف ودقة تصرف لا بعدد قواعد.",
      "بلاي بوك استجابة ويب بأدوار معلنة قبل ذعر: قائد حادث وتقني وتواصل وقانوني عند لزوم، احتواء (إلغاء جلسات ومفاتيح، حظر مصدر، وضع صيانة جزئي، عزل خدمة)، حفظ أدلة وسجلات قبل مسح، استئصال سبب جذري لا عرض، استعادة من نسخ نظيفة موثقة، تواصل صادق متدرج لمستخدمين وجهات التزام، ودروس مكتوبة بمهام ومواعيد. تمرين طاولة ربع سنوي بسيناريو تسرب أو حساب مدير مخترق يكشف فجوات أرخص من حادث حقيقي.",
    ],
    explanationEn: [
      "A security audit log answers who did what, when, from where, with what result, for sensitive events: successful and failed login, password, email, and permission changes, export and bulk download, admin actions, repeated authorization denials, configuration and secret changes. Structured format with request ID, unified time, user, object, and result, sanitized of passwords, tokens, and sensitive data, protected from tampering and broad access, retained long enough for late-discovery investigation.",
      "Few decisive alerts beat dashboard floods: login-failure spikes, admin login from a strange place, abnormal bulk export, sequential authorization denials across many objects, repeated rejected injection and SSRF attempts, permission changes outside work hours, near certificate expiry. Every alert has an owner, a first action step, and a linked playbook; an alert without action is noise training the team to ignore.",
      "Application detection understands product logic: an account reading sequentially-numbered objects, an API key exceeding its usage pattern, coupon guessing, mass password resets, repeated rejected uploads. Thresholds from legitimate-behavior baselines with false-positive review, events correlated by request and user IDs across services so the story does not fragment. Good detection is measured by discovery time and action accuracy, not rule count.",
      "A web response playbook has roles declared before panic: incident lead, technical, communications, legal when needed; containment (revoke sessions and keys, block source, partial maintenance mode, isolate service); evidence and log preservation before wiping; root-cause eradication, not symptom; recovery from verified clean backups; honest staged communication to users and obligation bodies; and written lessons with tasks and dates. Quarterly tabletop exercises with leak or compromised-admin scenarios reveal gaps cheaper than a real incident.",
    ],
    sections: [
      {
        title: {
          ar: "سجل تدقيق منظم منقّى قابل تحقيق",
          en: "Structured sanitized audit log ready for investigation",
        },
        paragraphs: {
          ar: [
            "حدث تدقيق واحد بصيغة ثابتة: وقت UTC ومعرف طلب وفاعل وفعل وكائن ونتيجة وعنوان وبصمة جهاز عند لزوم، بلا كلمات ورموز ومحتوى حساس. سجلات تطبيق وتدقيق وأمن منفصلة الغرض والاحتفاظ والوصول، ومركزية بحث وربط عبر خدمات.",
            "حماية سجلات من عبث بصلاحيات كتابة فقط ونسخ خارج بيئة تطبيق، لأن مهاجمًا بصلاحية تطبيق قد يمحو آثاره إن استطاع.",
          ],
          en: [
            "One audit event in fixed format: UTC time, request ID, actor, action, object, result, address, and device fingerprint when needed, without passwords, tokens, or sensitive content. Application, audit, and security logs separated by purpose, retention, and access, centrally searchable and correlated across services.",
            "Log tamper protection with write-only permissions and copies outside the app environment, because an attacker with app privileges may erase traces if able.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"time":"2026-12-28T01:00:00Z","request_id":"req_123","actor":"user:42","action":"permission.change","object":"user:77","result":"success","ip":"203.0.113.10"}\n// Never: passwords, tokens, card data, sensitive content',
          explanation: {
            ar: "حدث تدقيق منظم يجيب أسئلة تحقيق دون تسريب أسرار.",
            en: "A structured audit event answering investigation questions without leaking secrets.",
          },
          expectedOutput: "permission.change success",
        },
        table: {
          title: {
            ar: "قرار: حدث حساس وتسجيله وتنبيهه",
            en: "Decision: sensitive event, its logging, and alerting",
          },
          headers: {
            ar: ["الحدث", "سجل تدقيق", "تنبيه عند"],
            en: ["Event", "Audit log", "Alert when"],
          },
          rows: [
            {
              cellsAr: [
                "دخول وفشل متكرر",
                "فاعل ونتيجة وعنوان وجهاز",
                "قفزة فشل أو نجاح بعد فشل جماعي",
              ],
              cellsEn: [
                "Login and repeated failure",
                "Actor, result, address, device",
                "Failure spike or success after mass failure",
              ],
            },
            {
              cellsAr: [
                "تغيير صلاحيات",
                "فاعل وهدف وقبل/بعد",
                "خارج ساعات أو لمدير جديد",
              ],
              cellsEn: [
                "Permission change",
                "Actor, target, before/after",
                "Off-hours or new admin granted",
              ],
            },
            {
              cellsAr: [
                "تصدير وتنزيل جماعي",
                "نطاق وعدد وكائنات",
                "تجاوز خط أساس مستخدم أو دور",
              ],
              cellsEn: [
                "Export and bulk download",
                "Scope, count, objects",
                "Exceeding user or role baseline",
              ],
            },
            {
              cellsAr: [
                "رفض تفويض متسلسل",
                "كائنات مطلوبة ونتائج",
                "تعداد كائنات بمعرفات متتابعة",
              ],
              cellsEn: [
                "Sequential authz denials",
                "Requested objects and results",
                "Object enumeration by sequential IDs",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سجل بلا وقت موحد ومعرف طلب قصة مفتتة",
            en: "Note: logs without unified time and request IDs are a fragmented story",
          },
          body: {
            ar: "ربط أحداث عبر خدمات بمعرف واحد يحول سطورًا متناثرة إلى خط زمني قابل تحقيق.",
            en: "Correlating events across services by one ID turns scattered lines into an investigable timeline.",
          },
        },
      },
      {
        title: {
          ar: "تنبيهات حاسمة بمالك وخطوة أولى",
          en: "Decisive alerts with an owner and first step",
        },
        paragraphs: {
          ar: [
            "كل تنبيه يصمم بثلاثة: شرط دقيق بعتبة خط أساس، مالك مناوب يصله، وخطوة أولى في بلاي بوك مرتبطة. تنبيهات تجريبية بلا تصرف تحذف أو تخفض لملخص دوري حتى لا تسرق انتباه حاسم.",
            "راجع تنبيهات شهريًا: ما أطلق، ما كان حقيقيًا، ما تصرف، وما يعدل عتبة أو يحذف. نظام تنبيه يتعلم أو يصبح ضجيجًا.",
          ],
          en: [
            "Every alert is designed with three things: a precise condition with baseline threshold, an on-call owner receiving it, and a first step in a linked playbook. Experimental alerts without action are deleted or demoted to periodic summaries so they cannot steal decisive attention.",
            "Review alerts monthly: what fired, what was real, what action followed, what threshold adjusts or deletes. An alerting system learns or becomes noise.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nDecisive web alerts (owner + first step each):\n- Login failure spike -> check stuffing, tighten limits, notify users\n- Admin login strange place -> verify owner, revoke sessions if unsure\n- Bulk export anomaly -> pause export, review actor and scope\n- Sequential authz denials -> investigate enumeration, block source\n- Cert expiry < 14 days -> renew and verify chain\nEOF",
          explanation: {
            ar: "تنبيهات قليلة حاسمة بتصرف فوري معلن.",
            en: "Few decisive alerts with declared immediate action.",
          },
          expectedOutput: "owner + first step per alert",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فيضان تنبيهات يدرب على تجاهل الحاسم",
            en: "Warning: alert floods train ignoring the decisive",
          },
          body: {
            ar: "ضجيج بلا تصرف أخطر من غياب تنبيه تجريبي؛ احذف أو اخفض بلا رحمة.",
            en: "Noise without action is more dangerous than a missing experimental alert; delete or demote mercilessly.",
          },
        },
      },
      {
        title: {
          ar: "بلاي بوك حساب مدير مخترق وتمرين طاولة",
          en: "Compromised-admin playbook and tabletop exercise",
        },
        paragraphs: {
          ar: [
            "سيناريو تمرين: تنبيه دخول مدير غريب وتصدير جماعي. فريق يمارس احتواء بإلغاء جلسات ومفاتيح مدير وتعطيل تصدير، حفظ سجلات، تحديد نطاق بيانات وكائنات، استئصال سبب دخول، استعادة صلاحيات نظيفة، وتواصل متدرج. زمن قرارات يقاس وفجوات توثق بمهام.",
            "بلاي بوك بصفحة أو صفحتين قابل تنفيذ تحت ضغط: أدوار واتصالات وخطوات مرتبة وروابط أدوات، لا موسوعة نظرية تفتح أول مرة وقت حادث.",
          ],
          en: [
            "Exercise scenario: strange admin login alert and bulk export. The team practices containment by revoking admin sessions and keys and disabling export, preserving logs, scoping data and objects, eradicating entry cause, restoring clean permissions, and staged communication. Decision times are measured and gaps documented as tasks.",
            "A playbook of one or two pages executable under pressure: roles, contacts, ordered steps, tool links—not a theoretical encyclopedia opened first during an incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > admin-compromise-playbook.txt <<'EOF'\n1. Contain: revoke admin sessions/keys, disable export, block source\n2. Preserve: snapshot logs/evidence before changes\n3. Scope: actor actions, objects, data, timeframe from audit log\n4. Eradicate: entry cause fixed, credentials rotated, MFA enforced\n5. Recover: clean permissions, monitor heightened 14 days\n6. Communicate: staged honest notice per obligation; lessons + tasks\nEOF\ncat admin-compromise-playbook.txt",
          explanation: {
            ar: "بلاي بوك مرتب من احتواء إلى دروس قابل تمرين طاولة.",
            en: "An ordered playbook from containment to lessons, tabletop-ready.",
          },
          expectedOutput: "contain, preserve, scope, eradicate, recover",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احتوِ قبل تحقيق كامل عند نزيف نشط",
            en: "Tip: contain before full investigation during active bleeding",
          },
          body: {
            ar: "إلغاء جلسات ومفاتيح مشبوهة يوقف ضررًا بينما يتسع تحقيق النطاق بهدوء.",
            en: "Revoking suspicious sessions and keys stops harm while scope investigation widens calmly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات غارقة بلا تنبيهات حاسمة",
          en: "Mistake: drowning logs without decisive alerts",
        },
        body: {
          ar: "بيانات بلا انتباه لا تكشف؛ تنبيهات قليلة بمالك وتصرف.",
          en: "Data without attention detects nothing; few alerts with owner and action.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح أدلة قبل حفظها وقت استجابة",
          en: "Mistake: wiping evidence before preserving it during response",
        },
        body: {
          ar: "احتواء وحفظ سجلات ولقطات أولًا ثم استئصال مدروس.",
          en: "Contain and preserve logs and snapshots first, then deliberate eradication.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سجلات بأسرار ووصول واسع",
          en: "Mistake: logs with secrets and broad access",
        },
        body: {
          ar: "السجل نفسه يصبح هدف تسريب؛ تنقية ووصول مقيد واحتفاظ محدود.",
          en: "The log itself becomes a leak target; sanitization, restricted access, limited retention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تنبيهات حاسمة لتطبيق متجر",
          en: "Exercise: decisive alerts for a store app",
        },
        prompt: {
          ar: "اختر ستة تنبيهات حاسمة بعتبات ومالك وخطوة أولى وبلاي بوك مرتبط، واحذف ضجيجًا مقترحًا مع تبرير.",
          en: "Choose six decisive alerts with thresholds, owner, first step, and linked playbook; delete proposed noise with justification.",
        },
        requirements: {
          ar: ["ستة تنبيهات قابلة تصرف فوري.", "عتبات بخط أساس سلوك شرعي."],
          en: [
            "Six alerts enabling immediate action.",
            "Thresholds from legitimate-behavior baselines.",
          ],
        },
        hint: {
          ar: "تنبيه لكل خطأ 404 ضجيج؛ تعداد كائنات متسلسل إشارة.",
          en: "An alert per 404 is noise; sequential object enumeration is a signal.",
        },
        solution: {
          language: "bash",
          code: "cat > decisive-alerts.txt <<'EOF'\nLogin stuffing spike -> tighten limits, notify affected\nAdmin strange login -> verify, revoke if unsure\nBulk export anomaly -> pause export, scope actor\nSequential authz denials -> investigate enumeration\nCoupon guessing burst -> tighten limit, review codes\nCert expiry 14d -> renew, verify chain\nEOF\ncat decisive-alerts.txt",
          explanation: {
            ar: "تنبيهات قليلة بتصرف معلن تتفوق على لوحات غارقة.",
            en: "Few alerts with declared action beat drowning dashboards.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طاولة تسرب بيانات افتراضي",
          en: "Exercise: fictional data-leak tabletop",
        },
        prompt: {
          ar: "سيناريو تصدير جماعي من حساب مدير غريب الدخول. مارس أدوارًا واحتواء وحفظ أدلة ونطاقًا وتواصلًا ودروسًا بزمن قرارات موثق.",
          en: "Scenario: bulk export from a strangely-logged-in admin account. Practice roles, containment, evidence preservation, scoping, communication, and lessons with documented decision times.",
        },
        requirements: {
          ar: [
            "خطوات بلاي بوك مرتبة منفذة بسيناريو.",
            "فجوات مكتشفة بمهام ومواعيد.",
          ],
          en: [
            "Ordered playbook steps executed in scenario.",
            "Discovered gaps with tasks and dates.",
          ],
        },
        hint: {
          ar: "قرار تواصل مبكر صادق بمعلومات مؤكدة وتحديث متدرج.",
          en: "Early honest communication decision with confirmed facts and staged updates.",
        },
        solution: {
          language: "bash",
          code: "cat > tabletop-leak.txt <<'EOF'\nT+0 alert bulk export; T+10 revoke admin sessions/keys, pause export\nT+20 preserve logs; T+60 scope objects/users/timeframe\nT+2h entry cause hypothesis; rotate secrets; enforce MFA\nT+4h staged user notice draft; lessons with owners/dates\nGaps: export pause tool missing -> build this sprint\nEOF\ncat tabletop-leak.txt",
          explanation: {
            ar: "تمرين موقوت يكشف فجوات أدوات وقرارات قبل حادث حقيقي.",
            en: "A timed exercise revealing tool and decision gaps before a real incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجل تدقيق منقّى منظم أساس كشف وتحقيق.",
      "تنبيهات حاسمة قليلة بمالك وخطوة أولى لا فيضان ضجيج.",
      "كشف تطبيقي يفهم منطق منتج وخط أساس سلوك.",
      "بلاي بوك أدوار واحتواء وحفظ أدلة واستعادة ودروس.",
      "تمرين طاولة دوري يقيس زمن كشف واحتواء وفجوات.",
    ],
    takeawaysEn: [
      "Sanitized structured audit logging is the basis of detection and investigation.",
      "Few decisive alerts with owner and first step, not noise floods.",
      "Application detection understands product logic and behavior baselines.",
      "Playbook with roles, containment, evidence preservation, recovery, lessons.",
      "Periodic tabletops measure detection, containment, and gaps.",
    ],
    glossary: [
      {
        term: "سجل التدقيق (Audit log)",
        definition: {
          ar: "سجل تدقيق من فعل ماذا ومتى وبأي نتيجة.",
          en: "Who did what, when, with what result.",
        },
      },
      {
        term: "إدارة معلومات وأحداث الأمان (SIEM)",
        definition: {
          ar: "تجميع وربط أحداث أمنية وتنبيه مركزي.",
          en: "Central security event correlation and alerting.",
        },
      },
      {
        term: "خطة الاستجابة (Playbook)",
        definition: {
          ar: "خطة استجابة مرتبة بأدوار وخطوات لحادث نمطي.",
          en: "Ordered response plan with roles and steps for a typical incident.",
        },
      },
      {
        term: "الاحتواء (Containment)",
        definition: {
          ar: "احتواء يوقف ضررًا نشطًا قبل تحقيق كامل.",
          en: "Stopping active harm before full investigation.",
        },
      },
      {
        term: "تمرين الطاولة (Tabletop exercise)",
        definition: {
          ar: "تمرين طاولة سيناريو بلا أنظمة حقيقية.",
          en: "Scenario exercise without real systems.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# طبقات رؤية\nlayers=['audit log','decisive alerts','app detection','playbook','tabletop']\nprint(' + '.join(layers))",
    quiz: [
      {
        questionAr:
          "اختراق استمر شهورًا وسجلات دخول وصلاحيات غائبة. العيب الجوهري؟",
        questionEn:
          "A breach lasted months with login and permission logs absent. Core flaw?",
        optionsAr: [
          "بطء خادم",
          "غياب شعار",
          "كبر قاعدة بيانات",
          "غياب رؤية وتدقيق لأحداث حساسة يمنع كشفًا وتحقيقًا",
        ],
        optionsEn: [
          "Server slowness",
          "Missing logo",
          "Database size",
          "Missing visibility and sensitive-event audit preventing detection and investigation",
        ],
        answer: 3,
        explanationAr: "ما لا يسجل لا يكشف ولا يحقق نطاقه.",
        explanationEn: "What is not logged cannot be detected or scoped.",
      },
      {
        questionAr:
          "تنبيهات بمئات يوميًا لا يقرؤها أحد وتنبيه حاسم ضاع بينها. الإصلاح؟",
        questionEn:
          "Hundreds of daily alerts nobody reads and a decisive one was lost among them. Fix?",
        optionsAr: [
          "تنبيهات أكثر",
          "لوحة أكبر",
          "تنبيهات حاسمة قليلة بمالك وخطوة أولى وحذف ضجيج",
          "إطفاء تسجيل",
        ],
        optionsEn: [
          "More alerts",
          "Bigger dashboard",
          "Few decisive alerts with owner and first step; delete noise",
          "Disable logging",
        ],
        answer: 2,
        explanationAr: "انتباه فريق مورد أمني يحمى من فيضان ضجيج.",
        explanationEn:
          "Team attention is a security resource protected from noise floods.",
      },
      {
        questionAr:
          "حساب يطلب كائنات بمعرفات متسلسلة ويرفض تفويضه مئات مرات. إشارة؟",
        questionEn:
          "An account requests sequentially-numbered objects and is authorization-denied hundreds of times. Signal?",
        optionsAr: [
          "استخدام شرعي مؤكد",
          "تعداد كائنات محتمل يستحق تحقيقًا وتنبيهًا حاسمًا",
          "عطل متصفح",
          "حاجة شعار",
        ],
        optionsEn: [
          "Confirmed legitimate use",
          "Possible object enumeration deserving investigation and decisive alert",
          "Browser fault",
          "Need for a logo",
        ],
        answer: 1,
        explanationAr: "أنماط رفض متسلسلة تكشف استكشاف تفويض.",
        explanationEn:
          "Sequential denial patterns reveal authorization probing.",
      },
      {
        questionAr:
          "حادث نشط وتصدير جماعٍ جارٍ وفريق يريد تحقيق سبب كامل قبل أي إجراء. الصواب؟",
        questionEn:
          "Active incident with bulk export ongoing; team wants full root-cause investigation before any action. Correct?",
        optionsAr: [
          "احتواء فوري بإلغاء جلسات وإيقاف تصدير وحفظ أدلة ثم تحقيق نطاق",
          "انتظار تحقيق كامل",
          "مسح سجلات أولًا",
          "إعلان بلا معلومات",
        ],
        optionsEn: [
          "Immediate containment revoking sessions, pausing export, preserving evidence, then scope investigation",
          "Wait for full investigation",
          "Wipe logs first",
          "Announce with no information",
        ],
        answer: 0,
        explanationAr: "وقف نزيف نشط يسبق اكتمال فهم سببه.",
        explanationEn:
          "Stopping active bleeding precedes complete cause understanding.",
      },
    ],
  },
];
