import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "security-tls-sasl-acls",
    titleAr:
      "أمن Kafka: التشفير (TLS) والمصادقة (SASL) وقوائم التحكم بالوصول (ACLs)",
    titleEn: "Kafka security: TLS encryption, SASL authentication, and ACLs",
    summaryAr:
      "حماية عنقود Kafka بثلاث طبقات: تشفير نقل، مصادقة هوية عميل، وتفويض أقل امتياز لكل موضوع ومجموعة، مع إدارة أسرار وتدوير شهادات بلا توقف.",
    summaryEn:
      "Protecting a Kafka cluster in three layers: transport encryption, client identity authentication, and least-privilege authorisation per topic and group, with secret management and certificate rotation without downtime.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/#security",
    prerequisitesAr: [
      "المنتجون والمستهلكون والمجموعات والموضوعات.",
      "فكرة كلمة مرور وشهادة موقع HTTPS.",
    ],
    prerequisitesEn: [
      "Producers, consumers, groups, and topics.",
      "The idea of a password and an HTTPS site certificate.",
    ],
    objectivesAr: [
      "تمييز تشفير ومصادقة وتفويض طبقات مستقلة لا تغني إحداها عن أخرى.",
      "شرح TLS وmTLS وشهادات عميل ووسيط.",
      "اختيار آلية SASL مناسبة: SCRAM أو OAuth أو Kerberos بحسب بيئة.",
      "كتابة ACLs أقل امتياز لمنتج ومستهلك ومجموعته.",
      "محاكاة فحص تفويض يسمح ويرفض بوعي.",
    ],
    objectivesEn: [
      "Distinguish encryption, authentication, and authorisation as independent layers.",
      "Explain TLS, mTLS, and client/broker certificates.",
      "Choose a fitting SASL mechanism: SCRAM, OAuth, or Kerberos by environment.",
      "Write least-privilege ACLs for a producer, consumer, and its group.",
      "Simulate an authorisation check allowing and denying consciously.",
    ],
    explanationAr: [
      "عنقود Kafka بلا أمن باب مفتوح: أي عميل يصل شبكيًا يقرأ كل موضوع ويكتب فيه ويمسح. الأمن ثلاث طبقات مستقلة: تشفير النقل (Encryption) حتى لا تُقرأ البيانات في الطريق، مصادقة (Authentication) إثبات هوية العميل، تفويض (Authorisation) ما يسمح لهذه الهوية بفعله. تشفير بلا مصادقة قناة آمنة لغريب، ومصادقة بلا تفويض هوية معروفة بصلاحيات كل شيء. الإنتاج يحتاج الثلاث معًا مضبوطة ومختبرة برفض فعلي لا بافتراض.",
      "تشفير النقل بـTLS يخفي البيانات ويتحقق من هوية الوسيط بشهادته. وفي mTLS يقدم العميل أيضًا شهادة تثبت هويته، فيجمع تشفيرًا ومصادقة قوية بلا كلمات مرور متداولة. ثمن الشهادات إدارتها: إصدار وتجديد وتدوير قبل انتهاء يوقف عملاء فجأة إن أهمل. أتمت إصدار الشهادات وتجديدها وراقب تواريخ انتهائها بتنبيه مبكر؛ شهادة منتهية في منتصف الليل حادث تشغيلي كلاسيكي يمكن منعه.",
      "المصادقة بـSASL آليات: SCRAM اسم مستخدم وكلمة مرور مجزأة التحدي مناسبة لكثير من الفرق، OAuth/OIDC رموز من مزود هوية مؤسسي تناسب منصات كبيرة، Kerberos/GSSAPI بيئات مؤسسات قديمة ببنية مفاتيح قائمة. اختر ما تديره مؤسستك أصلًا بثقة، واربط كل خدمة بهوية خاصة بها لا حسابًا مشتركًا لكل التطبيقات، حتى يعزل اختراق خدمة ويدقق فعلها وتدوّر أسرارها وحدها.",
      "التفويض بقوائم تحكم وصول (ACLs): منتج مدفوعات يكتب payments فقط، مستهلك فوترة يقرأ orders ومجموعته billing فقط، لا حذف موضوعات لأي تطبيق، وإدارة العنقود لفريق تشغيل بهويات منفصلة ومراجعة. أقل امتياز (Least Privilege) يعني كل هوية أضيق صلاحية لعملها، ومراجعة دورية تحذف صلاحيات خدمات ميتة. اختبر الرفض صراحة: عميل يحاول قراءة موضوع ممنوع يجب أن يفشل ويسجل، لا أن ينجح بصمت.",
    ],
    explanationEn: [
      "An unsecured Kafka cluster is an open door: any client reaching it over the network reads and writes every topic and deletes. Security is three independent layers: transport encryption so data is not read in transit, authentication proving client identity, authorisation defining what that identity may do. Encryption without authentication is a secure channel for a stranger; authentication without authorisation is a known identity with all permissions. Production needs all three configured and tested by actual denial, not assumption.",
      "Transport encryption with TLS hides data and verifies broker identity by its certificate. In mTLS the client also presents a certificate proving its identity, combining encryption and strong authentication without circulating passwords. Certificates cost management: issuing, renewal, and rotation before expiry suddenly stops clients if neglected. Automate certificate issuance and renewal and monitor expiry dates with early alerts; a midnight expired certificate is a classic preventable operational incident.",
      "SASL authentication mechanisms: SCRAM username with challenge-hashed password suits many teams; OAuth/OIDC tokens from an enterprise identity provider suit large platforms; Kerberos/GSSAPI suits legacy enterprises with existing key infrastructure. Choose what your organisation already operates confidently, and give each service its own identity, not one shared account for all applications, so a compromised service is isolated, its actions audited, and its secrets rotated alone.",
      "Authorisation via ACLs: a payments producer writes only payments; a billing consumer reads only orders and its billing group; no topic deletion for any application; cluster administration for an operations team with separate reviewed identities. Least privilege means each identity gets the narrowest permission for its work, with periodic review removing dead services' permissions. Test denial explicitly: a client attempting a forbidden topic must fail and be logged, not silently succeed.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: فحص ACL يسمح بعمل ويرفض تجاوزًا",
          en: "Simulation: ACL check allowing work and denying overreach",
        },
        paragraphs: {
          ar: [
            "هويات وصلاحياتها: منتج مدفوعات يكتب موضوعه، مستهلك فوترة يقرأ طلبات، ومحاولة قراءة مدفوعات ترفض وتسجل. هذا قلب أقل امتياز.",
          ],
          en: [
            "Identities and permissions: payments producer writes its topic, billing consumer reads orders, and an attempt to read payments is denied and logged. This is least privilege's core.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص تفويض أقل امتياز: سماح ورفض مسجل\nacls = {\n    ("payments-producer", "write", "payments"),\n    ("billing-consumer", "read", "orders"),\n    ("billing-consumer", "read", "group:billing"),\n}\ndef check(user, action, resource):\n    allowed = (user, action, resource) in acls\n    print(user, action, resource, "->", "ALLOW" if allowed else "DENY (logged)")\ncheck("payments-producer", "write", "payments")\ncheck("billing-consumer", "read", "orders")\ncheck("billing-consumer", "read", "payments")\ncheck("payments-producer", "delete", "payments")',
          explanation: {
            ar: "الرفضان أهم من السماحين: قراءة مدفوعات ممنوعة على الفوترة، وحذف موضوع ممنوع حتى على منتجه. في Kafka الحقيقي ACLs على موضوعات ومجموعات ومعرفات معاملاتية وعمليات محددة.",
            en: "The two denials matter more than the allows: reading payments is forbidden to billing, and topic deletion is forbidden even to its producer. In real Kafka ACLs cover topics, groups, transactional IDs, and specific operations.",
          },
          expectedOutput:
            "payments-producer write payments -> ALLOW\nbilling-consumer read orders -> ALLOW\nbilling-consumer read payments -> DENY (logged)\npayments-producer delete payments -> DENY (logged)",
        },
      },
      {
        title: {
          ar: "إعدادات عميل آمن وأوامر ACL موثقة",
          en: "Secure client settings and documented ACL commands",
        },
        paragraphs: {
          ar: [
            "عميل بـSASL_SSL وSCRAM، وأمر ACL يمنح منتجًا كتابة موضوع واحد. الأسرار من مخزن أسرار بيئي لا نص في كود أو مستودع. أوامر موثقة الشكل لا مشغّلة بلا عنقود آمن هنا.",
          ],
          en: [
            "A client with SASL_SSL and SCRAM, and an ACL command granting a producer write on one topic. Secrets from an environment secret store, not text in code or repository. Documented-shape commands, not run without a secured cluster here.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# منح منتج مدفوعات كتابة موضوعه فقط (موثق)\nbin/kafka-acls.sh --bootstrap-server kafka1:9093 --command-config admin.properties --add --allow-principal User:payments-producer --operation Write --topic payments\nbin/kafka-acls.sh --bootstrap-server kafka1:9093 --command-config admin.properties --add --allow-principal User:payments-producer --operation Describe --topic payments",
          explanation: {
            ar: "Write وDescribe معًا لأن المنتج يحتاج معرفة بيانات الموضوع الوصفية قبل الكتابة. منفذ 9093 عادة لمستمع SASL_SSL منفصل عن مستمع داخلي، وفصل المستمعات بحسب شبكة وثقة ممارسة إنتاجية.",
            en: "Write and Describe together because the producer needs topic metadata before writing. Port 9093 is typically a separate SASL_SSL listener from an internal one; separating listeners by network and trust is production practice.",
          },
          expectedOutput:
            "Adding ACLs for resource patterns: TOPIC payments\nCurrent ACLs for resource patterns: TOPIC payments",
        },
        callout: {
          kind: "security",
          title: {
            ar: "هوية لكل خدمة لا حساب مشترك",
            en: "An identity per service, not a shared account",
          },
          body: {
            ar: "حساب Kafka واحد لكل التطبيقات يجعل اختراق خدمة اختراقًا للكل وتدوير سر إيقافًا للكل وتدقيق الفعل مستحيلًا. هوية وصلاحيات ضيقة لكل خدمة من أول يوم.",
            en: "One Kafka account for all applications makes one service's compromise everyone's, secret rotation everyone's outage, and action auditing impossible. A narrow identity and permissions per service from day one.",
          },
        },
      },
      {
        title: {
          ar: "قرار آلية مصادقة بحسب بيئة",
          en: "Authentication mechanism decision by environment",
        },
        paragraphs: {
          ar: [
            "فريق صغير بلا مزود هوية: SCRAM مع أسرار مدارة. منصة مؤسسية بمزود هوية: OAuth. بنية Kerberos قائمة: GSSAPI. شهادات mTLS حيث إدارة شهادات ناضجة. اختر ما تشغله بثقة وتدوّره بأمان، لا الأحدث اسمًا.",
          ],
          en: [
            "Small team without identity provider: SCRAM with managed secrets. Enterprise platform with identity provider: OAuth. Existing Kerberos infrastructure: GSSAPI. mTLS certificates where certificate management is mature. Choose what you operate confidently and rotate safely, not the newest name.",
          ],
        },
        table: {
          title: {
            ar: "قرار مصادقة Kafka",
            en: "Kafka authentication decision",
          },
          headers: {
            ar: ["البيئة", "الآلية", "المبرر"],
            en: ["Environment", "Mechanism", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير بلا مزود هوية",
                "SASL/SCRAM + TLS",
                "بساطة مع أسرار مدارة وتدوير",
              ],
              cellsEn: [
                "Small team, no identity provider",
                "SASL/SCRAM + TLS",
                "Simplicity with managed rotated secrets",
              ],
            },
            {
              cellsAr: [
                "منصة مؤسسية بمزود هوية",
                "SASL/OAuth + TLS",
                "رموز مركزية وإلغاء سريع",
              ],
              cellsEn: [
                "Enterprise platform with IdP",
                "SASL/OAuth + TLS",
                "Central tokens, fast revocation",
              ],
            },
            {
              cellsAr: [
                "بنية مفاتيح مؤسسية قديمة",
                "SASL/GSSAPI Kerberos",
                "استثمار قائم وسياسات مؤسسة",
              ],
              cellsEn: [
                "Legacy enterprise key infrastructure",
                "SASL/GSSAPI Kerberos",
                "Existing investment and enterprise policy",
              ],
            },
            {
              cellsAr: [
                "إدارة شهادات ناضجة مؤتمتة",
                "mTLS",
                "هوية بشهادة بلا كلمات مرور متداولة",
              ],
              cellsEn: [
                "Mature automated certificate management",
                "mTLS",
                "Certificate identity, no circulating passwords",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مستمع نصي مفتوح بجانب الآمن",
          en: "Open plaintext listener beside the secure one",
        },
        body: {
          ar: "تفعيل SASL_SSL مع بقاء مستمع PLAINTEXT مفتوح شبكيًا يلغي الحماية؛ أغلق أو قيّد كل مستمع بحسب شبكته وثقته.",
          en: "Enabling SASL_SSL while a PLAINTEXT listener stays network-open nullifies protection; close or restrict every listener by network and trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "شهادة تنتهي بلا تنبيه",
          en: "Certificate expiring without alert",
        },
        body: {
          ar: "انتهاء شهادة وسيط أو عميل يوقف إنتاجًا فجأة؛ أتمت تجديدًا وراقب انتهاء بتنبيه قبل أسابيع.",
          en: "Broker or client certificate expiry suddenly halts production; automate renewal and monitor expiry with weeks-early alerts.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "صلاحيات واسعة مؤقتة تصبح دائمة",
          en: "Temporary wide permissions become permanent",
        },
        body: {
          ar: "منح كل شيء لتجربة ثم نسيانه أخطر دين أمني؛ امنح ضيقًا من البداية وراجع ACLs دوريًا واحذف الميت.",
          en: "Granting everything for a trial then forgetting is the most dangerous security debt; grant narrowly from the start, review ACLs periodically, delete the dead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ACLs لثلاث خدمات",
          en: "Exercise: ACLs for three services",
        },
        prompt: {
          ar: "خدمات: منتج طلبات، مستهلك شحن بمجموعة shipping، خدمة تحليلات تقرأ orders فقط. اكتب صلاحيات كل بأقل امتياز ورفضًا واحدًا يجب اختباره لكل.",
          en: "Services: orders producer, shipping consumer group shipping, analytics service reading only orders. Write each one's least-privilege permissions and one denial to test per service.",
        },
        requirements: {
          ar: ["صلاحيات ضيقة لكل خدمة.", "رفض مختبر لكل خدمة."],
          en: ["Narrow permissions per service.", "Tested denial per service."],
        },
        hint: {
          ar: "مستهلك يحتاج موضوعًا ومجموعته معًا.",
          en: "A consumer needs topic and its group together.",
        },
        solution: {
          language: "python",
          code: '# ACLs أقل امتياز لثلاث خدمات\nacls = [\n    ("orders-producer", "Write+Describe", "orders"),\n    ("shipping-consumer", "Read", "orders + group:shipping"),\n    ("analytics", "Read", "orders + group:analytics"),\n]\nfor user, op, resource in acls:\n    print(user, op, resource)\nprint("test denials: producer reading, shipping reading payments, analytics deleting")',
          explanation: {
            ar: "كل خدمة أضيق صلاحية لعملها ورفضها مختبر صراحة.",
            en: "Each service narrowest permission for its work, denial explicitly tested.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص طبقات أمن ناقصة",
          en: "Exercise: diagnose missing security layers",
        },
        prompt: {
          ar: "عنقود بـTLS فقط بلا مصادقة، وآخر بمصادقة وصلاحيات كل شيء للكل. اشرح خطر كل وما ينقصه.",
          en: "A cluster with TLS only and no authentication, another with authentication and all permissions for everyone. Explain each risk and what it lacks.",
        },
        requirements: {
          ar: ["خطر كل عنقود محدد.", "طبقة ناقصة لكل."],
          en: ["Specific risk per cluster.", "Missing layer for each."],
        },
        hint: {
          ar: "قناة آمنة لغريب، وهوية معروفة بصلاحية كل شيء.",
          en: "Secure channel for a stranger; known identity with all permissions.",
        },
        solution: {
          language: "python",
          code: '# طبقات أمن ناقصة وخطرها\ncases = {\n    "TLS only": "encrypted channel, but any stranger may read/write",\n    "auth + all permissions": "known identity, but overreach and blast radius",\n}\nfor case, risk in cases.items():\n    print(case, "->", risk)',
          explanation: {
            ar: "الثلاث طبقات معًا: تشفير ومصادقة وتفويض ضيق.",
            en: "All three together: encryption, authentication, narrow authorisation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمن Kafka تشفير ومصادقة وتفويض طبقات مستقلة تكمل بعضها.",
      "TLS يحمي النقل وmTLS يضيف هوية عميل بشهادة.",
      "SASL آليات بحسب بيئة: SCRAM أو OAuth أو Kerberos.",
      "ACLs أقل امتياز لكل هوية خدمة، ورفض يختبر ويسجل.",
      "هوية لكل خدمة تعزل اختراقًا وتدقق فعلًا وتدوّر سرًا وحدها.",
      "شهادات وأسرار تدوّر مؤتمتًا وتراقب انتهاءاتها مبكرًا.",
    ],
    takeawaysEn: [
      "Kafka security is encryption, authentication, and authorisation completing each other.",
      "TLS protects transport; mTLS adds client certificate identity.",
      "SASL mechanisms by environment: SCRAM, OAuth, or Kerberos.",
      "Least-privilege ACLs per service identity; denial tested and logged.",
      "Per-service identity isolates compromise, audits action, rotates alone.",
      "Certificates and secrets rotate automated with early expiry monitoring.",
    ],
    glossary: [
      {
        term: "TLS",
        definition: {
          ar: "تشفير نقل يخفي البيانات ويتحقق من هوية الوسيط بشهادة.",
          en: "Transport encryption hiding data and verifying broker identity by certificate.",
        },
      },
      {
        term: "mTLS",
        definition: {
          ar: "TLS متبادل يقدم فيه العميل شهادة هويته أيضًا.",
          en: "Mutual TLS where the client also presents its identity certificate.",
        },
      },
      {
        term: "SASL",
        definition: {
          ar: "إطار مصادقة بآليات كSCRAM وOAuth وKerberos.",
          en: "Authentication framework with mechanisms like SCRAM, OAuth, Kerberos.",
        },
      },
      {
        term: "قائمة التحكم بالوصول (ACL)",
        definition: {
          ar: "قاعدة تفويض: هوية وعمليتها وموردها المسموح.",
          en: "Authorisation rule: identity, operation, allowed resource.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "أضيق صلاحية لازمة لعمل كل هوية فقط.",
          en: "Narrowest permission each identity needs for its work only.",
        },
      },
      {
        term: "المستمع (Listener)",
        definition: {
          ar: "منفذ وسيط ببروتوكول أمن وشبكة محددين.",
          en: "Broker port with specific security protocol and network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فحص ACL: سماح ضيق ورفض مسجل\nacls={('billing','read','orders')}\nfor req in [('billing','read','orders'),('billing','read','payments')]:\n    print(req,'ALLOW' if req in acls else 'DENY')",
    quiz: [
      {
        questionAr: "عنقود بـTLS فقط بلا مصادقة. الخطر الباقي؟",
        questionEn: "Cluster with TLS only, no authentication. Remaining risk?",
        optionsAr: [
          "البيانات مقروءة في الطريق",
          "أي غريب يصل شبكيًا يقرأ ويكتب عبر قناة مشفرة",
          "الشهادات تلغي الحاجة لمواضيع",
          "المستهلكون يتوقفون حتمًا",
        ],
        optionsEn: [
          "Data readable in transit",
          "Any network-reaching stranger reads/writes over an encrypted channel",
          "Certificates remove need for topics",
          "Consumers inevitably stop",
        ],
        answer: 1,
        explanationAr: "التشفير بلا هوية قناة آمنة لغريب.",
        explanationEn:
          "Encryption without identity is a secure channel for a stranger.",
      },
      {
        questionAr: "مستهلك فوترة يحتاج قراءة orders. ACLs الصحيحة؟",
        questionEn: "Billing consumer must read orders. Correct ACLs?",
        optionsAr: [
          "كل العمليات على كل المواضيع",
          "حذف orders فقط",
          "قراءة orders ومجموعة billing فقط",
          "كتابة payments وقراءة كل شيء بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
        ],
        optionsEn: [
          "All operations on all topics",
          "Delete orders only",
          "Read orders and billing group only",
          "Write payments and read everything regardless of data sensitivity and operating cost",
        ],
        answer: 2,
        explanationAr: "أقل امتياز: موضوع ومجموعة عمله فقط.",
        explanationEn: "Least privilege: only its working topic and group.",
      },
      {
        questionAr: "حساب Kafka مشترك لكل التطبيقات. أخطر أثر؟",
        questionEn:
          "One shared Kafka account for all applications. Worst effect?",
        optionsAr: [
          "سرعة أعلى دائمًا",
          "شهادات أقصر عمرًا دون حاجة لأي ضبط أو مراقبة لاحقة",
          "مواضيع أقل عددًا",
          "اختراق خدمة يعم الكل وتدوير سر يوقف الكل",
        ],
        optionsEn: [
          "Always higher speed",
          "Shorter-lived certificates with no need for any later tuning or monitoring",
          "Fewer topics",
          "One service compromise spreads to all; secret rotation halts all",
        ],
        answer: 3,
        explanationAr: "هوية لكل خدمة تعزل وتدقق وتدوّر منفردة.",
        explanationEn:
          "Per-service identity isolates, audits, and rotates individually.",
      },
      {
        questionAr: "شهادة وسيط تنتهي بعد أسبوع ولا تجديد مؤتمت. الإجراء؟",
        questionEn:
          "Broker certificate expires in a week, no automated renewal. Action?",
        optionsAr: [
          "جدّد وراقب انتهاءات بتنبيه مبكر وأتمت مستقبلًا",
          "انتظر الانتهاء ثم أصلح",
          "عطّل TLS نهائيًا",
          "امنح كل العملاء صلاحيات إدارة",
        ],
        optionsEn: [
          "Renew, monitor expiries with early alerts, automate ahead",
          "Wait for expiry then fix",
          "Disable TLS forever",
          "Grant all clients admin permissions",
        ],
        answer: 0,
        explanationAr: "انتهاء شهادة حادث يمكن منعه بأتمتة وتنبيه.",
        explanationEn:
          "Certificate expiry is preventable by automation and alerting.",
      },
    ],
  },
  {
    slug: "operations-lag-monitoring-capacity",
    titleAr:
      "تشغيل Kafka: مراقبة التأخر (Lag) والصحة والسعة (Capacity) والتنبيهات",
    titleEn: "Kafka operations: lag monitoring, health, capacity, and alerts",
    summaryAr:
      "تشغيل عنقود يثق به: مؤشرات ذهبية للتأخر والنسخ المتزامنة والقرص والطلبات، تنبيهات قابلة للتصرف، وتخطيط سعة قبل امتلاء قرص أو اختناق مستهلك.",
    summaryEn:
      "Operating a cluster you can trust: golden indicators for lag, in-sync replicas, disk, and requests, actionable alerts, and capacity planning before a disk fills or a consumer chokes.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/#monitoring",
    prerequisitesAr: [
      "المجموعات والتأخر والنسخ المتزامنة والاحتفاظ.",
      "فكرة مقياس وتنبيه ولوحة متابعة.",
    ],
    prerequisitesEn: [
      "Groups, lag, ISR, and retention.",
      "The idea of metric, alert, and dashboard.",
    ],
    objectivesAr: [
      "تعريف مؤشرات صحة عنقود: أقسام بلا قائد وتقلص ISR وتأخر مجموعات وقرص.",
      "تمييز تأخر رسائل من تأخر زمني وتفسير معدل تغيره.",
      "تصميم تنبيهات قابلة للتصرف بلا إغراق ضجيج.",
      "حساب سعة قرص وشبكة من معدلات واحتفاظ ونسخ ونمو.",
      "محاكاة كشف تأخر نامٍ وإنذار مبكر.",
    ],
    objectivesEn: [
      "Define cluster health indicators: leaderless partitions, ISR shrink, group lag, disk.",
      "Distinguish message lag from time lag and interpret its rate of change.",
      "Design actionable alerts without noise flooding.",
      "Compute disk and network capacity from rates, retention, replicas, growth.",
      "Simulate detecting growing lag and early warning.",
    ],
    explanationAr: [
      "عنقود Kafka الصحي يراقب بأربعة مؤشرات لا تتنازل: أقسام بلا قائد (Under-replicated/Offline Partitions) يجب أن تكون صفرًا، لأن قسمًا بلا قائد موضوع متوقف. تقلص مجموعة النسخ المتزامنة ISR إنذار وسيط مريض قبل موته. تأخر مجموعات المستهلكين (Consumer Lag) ينمو يعني معالجة لا تواكب إنتاجًا. وقرص الوسطاء يمتلئ بموعد يمكن التنبؤ به من معدل النمو. أضف زمن طلبات المنتج والمستهلك وأخطاءهما، وذاكرة ومعالج وشبكة الوسطاء، فتحصل صورة تشغيل كاملة لا لوحة أرقام للزينة.",
      "التأخر رسائل عددية وحده مضلل: تأخر ألف رسالة بمعدل إنتاج ألف في الثانية يعني ثانية واحدة، وبمعدل رسالة في الدقيقة يعني ساعات. راقب التأخر الزمني التقريبي ومعدل تغير التأخر: تأخر ثابت مرتفع قد يكون طبيعة دفعة، وتأخر ينمو باستمرار عجز معالجة يزداد سوءًا. تنبيه ذكي على نمو مستمر وتجاوز زمن عمل مقبول، لا على كل قفزة لحظية تغرق المناوب بضجيج يتجاهله لاحقًا.",
      "تنبيه قابل للتصرف يجيب: ماذا حدث؟ ما أثره في العمل؟ ما أول خطوة؟ رابط لوحة وخطوات تشغيل (Runbook). تنبيه «قرص وسيط 3 سيُملأ خلال 6 أيام بالمعدل الحالي» قابل لتصرف مخطط، بينما «قرص 80%» قد يكون طبيعيًا مستقرًا. رتّب شدة: قسم بلا قائد إيقاظ فوري، تقلص ISR تحقيق عاجل، نمو تأخر مستمر تنبيه فريق، قرص يمتلئ خلال أسابيع مهمة مخططة. تنبيهات بلا مالك وخطوة أولى ضجيج يحذف أو يصلح.",
      "تخطيط السعة حساب مستمر لا مشروع سنوي: معدل كتابة واحتفاظ ونسخ يعطي قرصًا، ومعدل قراءة مجموعات كثيرة يضاعف شبكة الوسيط لأن كل مجموعة تقرأ نسختها كاملة. نمو أعمال متوقع وهامش موت وسيط — قرصه يعاد توزيعه على الباقين — يدخلان الحساب. راجع شهريًا: أسرع موضوع نموًا، أقسام ساخنة بانحراف مفاتيح، ومستهلكون يقتربون سقف توازي الأقسام. السعة المفاجئة أغلى دائمًا من سعة مخططة.",
    ],
    explanationEn: [
      "A healthy Kafka cluster is monitored by four non-negotiable indicators: offline/under-replicated partitions must be zero, because a leaderless partition is a stopped topic. ISR shrink warns of a sick broker before death. Growing consumer lag means processing cannot keep up with production. Broker disk fills on a date predictable from growth rate. Add producer/consumer request latency and errors, and broker memory, CPU, and network, for a complete operations picture, not a decorative numbers board.",
      "Numeric message lag alone misleads: a thousand messages lag at a thousand-per-second production rate means one second; at one message per minute it means hours. Monitor approximate time lag and lag's rate of change: high steady lag may be batch nature; steadily growing lag is worsening processing deficit. Alert smartly on sustained growth and breaching acceptable business time, not every momentary spike flooding the on-call with noise they later ignore.",
      "An actionable alert answers: what happened? Business impact? First step? Dashboard link and runbook. 'Broker 3 disk fills in 6 days at current rate' enables planned action, while 'disk 80%' may be stable and normal. Grade severity: leaderless partition wakes immediately, ISR shrink urgent investigation, sustained lag growth team alert, disk filling in weeks a planned task. Alerts without owner and first step are noise to delete or fix.",
      "Capacity planning is continuous calculation, not an annual project: write rate, retention, and replicas give disk; many consumer groups multiply broker network because each group reads its full copy. Expected business growth and a broker-death margin — its disk redistributed to survivors — enter the calculation. Review monthly: fastest-growing topic, hot partitions from key skew, consumers approaching partition parallelism ceiling. Surprise capacity is always costlier than planned capacity.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: كشف تأخر نامٍ من عينات متعاقبة",
          en: "Simulation: detecting growing lag from successive samples",
        },
        paragraphs: {
          ar: [
            "عينات تأخر مجموعة كل دقيقة تنمو بثبات، ومعدل إنتاج يحولها لزمن. الإنذار على النمو المستمر لا قيمة لحظية واحدة.",
          ],
          en: [
            "Group lag samples each minute growing steadily, with production rate converting to time. Alert on sustained growth, not one momentary value.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كشف تأخر نامٍ وتحويله لزمن تقريبي\nlag_samples = [100, 250, 450, 700, 1000]  # رسائل كل دقيقة\nrate_per_sec = 50\ngrowth = lag_samples[-1] - lag_samples[0]\ntime_lag_sec = lag_samples[-1] / rate_per_sec\nprint("lag growth over 4 minutes:", growth, "messages")\nprint("approx time lag seconds:", time_lag_sec)\nprint("alert: sustained lag growth, consumers not keeping up" if growth > 500 else "lag stable")',
          explanation: {
            ar: "النمو المستمر أهم من الرقم الأخير وحده. ألف رسالة عند خمسين في الثانية عشرون ثانية تأخرًا زمنيًا، لكن اتجاه النمو يقول إنها ستسوء بلا تدخل: مستهلكون أكثر أو معالجة أسرع أو أقسام أكثر.",
            en: "Sustained growth matters more than the last number alone. A thousand messages at fifty per second is twenty seconds of time lag, but the growth trend says it worsens without intervention: more consumers, faster processing, or more partitions.",
          },
          expectedOutput:
            "lag growth over 4 minutes: 900 messages\napprox time lag seconds: 20.0\nalert: sustained lag growth, consumers not keeping up",
        },
      },
      {
        title: {
          ar: "حساب موعد امتلاء قرص من معدل نمو",
          en: "Computing disk-full date from growth rate",
        },
        paragraphs: {
          ar: [
            "قرص متبقٍ ومعدل نمو يومي يعطيان أيامًا حتى الامتلاء، وهو تنبيه قابل لتخطيط لا مفاجأة منتصف ليل. أعد الحساب بعد كل تغيير احتفاظ أو معدل إنتاج.",
          ],
          en: [
            "Remaining disk and daily growth rate give days to full, a plannable alert not a midnight surprise. Recompute after every retention or production-rate change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أيام حتى امتلاء قرص وسيط بالمعدل الحالي\nfree_gb = 900\ngrowth_gb_per_day = 150\ndays = free_gb / growth_gb_per_day\nprint(f"free {free_gb} GB, growth {growth_gb_per_day} GB/day")\nprint(f"disk full in about {days:.0f} days at current rate")\nprint("action: expand storage or shorten retention before day", int(days) - 2)',
          explanation: {
            ar: "ستة أيام مهلة تصرف مخطط: توسعة تخزين أو تقصير احتفاظ أو أرشفة. تنبيه عند عتبة أيام لا نسبة مئوية وحدها يربط الرقم بقرار وموعد.",
            en: "Six days is a planned-action window: expand storage, shorten retention, or archive. Alerting on a days threshold, not percentage alone, ties the number to a decision and date.",
          },
          expectedOutput:
            "free 900 GB, growth 150 GB/day\ndisk full in about 6 days at current rate\naction: expand storage or shorten retention before day 4",
        },
      },
      {
        title: {
          ar: "قرار شدة تنبيهات ومالكها",
          en: "Alert severity and ownership decision",
        },
        paragraphs: {
          ar: [
            "كل تنبيه مالك وخطوة أولى وشدّة. إيقاظ ليلي لأثر عمل فوري فقط، وما يحتمل صباحًا مهمة مخططة. مراجعة شهرية تحذف تنبيهات لم يتصرف عليها أحد أو تصلح عتباتها.",
          ],
          en: [
            "Every alert has an owner, first step, and severity. Night waking only for immediate business impact; what tolerates morning is a planned task. Monthly review deletes alerts nobody acted on or fixes their thresholds.",
          ],
        },
        table: {
          title: {
            ar: "قرار شدة تنبيه Kafka",
            en: "Kafka alert severity decision",
          },
          headers: {
            ar: ["الإشارة", "الشدة", "أول خطوة"],
            en: ["Signal", "Severity", "First step"],
          },
          rows: [
            {
              cellsAr: [
                "قسم بلا قائد",
                "إيقاظ فوري",
                "فحص وسيط ميت وانتخاب قائد وISR",
              ],
              cellsEn: [
                "Leaderless partition",
                "Wake immediately",
                "Check dead broker, leader election, ISR",
              ],
            },
            {
              cellsAr: [
                "تقلص ISR مستمر",
                "تحقيق عاجل",
                "قرص وشبكة وحمل الوسيط المتأخر",
              ],
              cellsEn: [
                "Sustained ISR shrink",
                "Urgent investigation",
                "Lagging broker disk, network, load",
              ],
            },
            {
              cellsAr: [
                "تأخر مجموعة ينمو باستمرار",
                "تنبيه فريق",
                "مستهلكون أو سرعة معالجة أو أقسام",
              ],
              cellsEn: [
                "Steadily growing group lag",
                "Team alert",
                "Consumers, processing speed, or partitions",
              ],
            },
            {
              cellsAr: [
                "قرص يمتلئ خلال أسابيع",
                "مهمة مخططة",
                "توسعة أو احتفاظ أو أرشفة بموعد",
              ],
              cellsEn: [
                "Disk filling in weeks",
                "Planned task",
                "Expansion, retention, or archive by date",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تنبيه بموعد لا نسبة فقط",
            en: "Alert by date, not percentage only",
          },
          body: {
            ar: "قرص يمتلئ خلال ستة أيام بالمعدل الحالي تنبيه قابل لتخطيط ومالك وخطوة، بينما نسبة مئوية وحدها قد تكون مستقرة طبيعية.",
            en: "Disk filling in six days at the current rate is a plannable alert with owner and step, while a percentage alone may be stable and normal.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تنبيه على كل قفزة لحظية",
          en: "Alerting on every momentary spike",
        },
        body: {
          ar: "ضجيج تنبيهات يعلم المناوب تجاهلها حتى يفوته الحقيقي؛ نبه على نمو مستمر وأثر عمل لا تذبذب عابر.",
          en: "Alert noise teaches on-call to ignore until the real one is missed; alert on sustained growth and business impact, not passing jitter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تأخر رسائل بلا زمن أو اتجاه",
          en: "Message lag without time or trend",
        },
        body: {
          ar: "ألف رسالة قد تعني ثانية أو ساعات؛ حوّل لزمن تقريبي وراقب معدل النمو قبل الحكم والتصرف.",
          en: "A thousand messages may mean a second or hours; convert to approximate time and watch growth rate before judging and acting.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "سعة بلا هامش موت وسيط",
          en: "Capacity without broker-death margin",
        },
        body: {
          ar: "قرص ممتلئ تقريبًا على كل وسيط يعني موت واحد يخنق الباقين بإعادة توزيع؛ خطط هامش استيعاب فشل واحد على الأقل.",
          en: "Nearly full disk on every broker means one death chokes survivors with redistribution; plan headroom to absorb at least one failure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فسّر تأخرين",
          en: "Exercise: interpret two lags",
        },
        prompt: {
          ar: "مجموعة أ تأخرها 10000 رسالة ثابت ومعدل إنتاج 5000/ثانية. مجموعة ب تأخرها 500 ينمو 100 كل دقيقة ومعدل 10/ثانية. أيهما أخطر ولماذا؟",
          en: "Group A lag 10000 messages steady, production 5000/sec. Group B lag 500 growing 100/minute, rate 10/sec. Which is more dangerous and why?",
        },
        requirements: {
          ar: ["تأخر زمني لكل مجموعة.", "حكم بالاتجاه لا الرقم وحده."],
          en: ["Time lag per group.", "Judgement by trend, not number alone."],
        },
        hint: {
          ar: "حوّل رسائل لزمن ولاحظ النمو المستمر.",
          en: "Convert messages to time and notice sustained growth.",
        },
        solution: {
          language: "python",
          code: '# تأخر زمني واتجاه نمو\nprint("A time lag sec:", 10000 / 5000, "steady")\nprint("B time lag sec:", 500 / 10, "growing 100/min")\nprint("B more dangerous: longer time lag and worsening trend")',
          explanation: {
            ar: "رقم أصغر قد يكون خطرًا أكبر بزمن واتجاه.",
            en: "A smaller number can be greater danger by time and trend.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة سعة ربع سنوية",
          en: "Exercise: quarterly capacity plan",
        },
        prompt: {
          ar: "كتابة حالية 10MB/s تنمو 20% ربعيًا، احتفاظ 7 أيام و3 نسخ. احسب قرص اليوم وبعد ربعين، واذكر هامش موت وسيط.",
          en: "Current writes 10MB/s growing 20% quarterly, 7 days retention, 3 replicas. Compute disk today and after two quarters, and state broker-death margin.",
        },
        requirements: {
          ar: ["حساب حالي ومستقبلي.", "هامش فشل معلن."],
          en: ["Current and future calculation.", "Declared failure margin."],
        },
        hint: {
          ar: "اضرب معدلًا في زمن واحتفاظ ونسخ ثم نمو مركب.",
          en: "Multiply rate by time, retention, replicas, then compound growth.",
        },
        solution: {
          language: "python",
          code: '# سعة قرص مع نمو ربعي مركب\ndef disk_tb(mb_s):\n    return mb_s * 86400 * 7 * 3 / 1_000_000\nprint(f"today: {disk_tb(10):.1f} TB")\nprint(f"after 2 quarters: {disk_tb(10 * 1.2**2):.1f} TB")\nprint("plus headroom to absorb one broker death")',
          explanation: {
            ar: "نمو مركب يفاجئ من يخطط خطيًا؛ راجع الحساب شهريًا بقياس فعلي.",
            en: "Compound growth surprises linear planners; review monthly with real measurement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أقسام بلا قائد صفر، وتقلص ISR إنذار مبكر لا ضجيج.",
      "تأخر يفسر بزمن واتجاه نمو لا عدد رسائل وحده.",
      "تنبيه قابل للتصرف: أثر ومالك وخطوة أولى وشدّة مناسبة.",
      "قرص يتنبأ بموعد امتلائه من معدل نمو فيخطط قبل مفاجأة.",
      "سعة تشمل نموًا وهامش موت وسيط وقراءة مجموعات مضاعفة.",
      "مراجعة شهرية لأسرع نمو وأقسام ساخنة وسقف توازي مستهلكين.",
    ],
    takeawaysEn: [
      "Leaderless partitions zero; ISR shrink is early warning, not noise.",
      "Lag is interpreted by time and growth trend, not message count alone.",
      "Actionable alert: impact, owner, first step, fitting severity.",
      "Disk-full date is predicted from growth rate and planned before surprise.",
      "Capacity includes growth, broker-death margin, and multiplied group reads.",
      "Monthly review of fastest growth, hot partitions, consumer parallelism ceiling.",
    ],
    glossary: [
      {
        term: "التأخر (Lag)",
        definition: {
          ar: "فرق نهاية سجل وإزاحة مثبتة لمجموعة مستهلكين.",
          en: "Difference between log end and a consumer group's committed offset.",
        },
      },
      {
        term: "قسم بلا قائد (Offline Partition)",
        definition: {
          ar: "قسم لا قائد حي له فلا كتابة ولا قراءة طبيعية.",
          en: "Partition with no live leader, so no normal writes or reads.",
        },
      },
      {
        term: "تنبيه قابل للتصرف (Actionable Alert)",
        definition: {
          ar: "تنبيه بأثر ومالك وخطوة أولى واضحة.",
          en: "Alert with impact, owner, and clear first step.",
        },
      },
      {
        term: "خطوات تشغيل (Runbook)",
        definition: {
          ar: "إجراء موثق للتعامل مع حادث متوقع.",
          en: "Documented procedure for handling an expected incident.",
        },
      },
      {
        term: "تخطيط السعة (Capacity Planning)",
        definition: {
          ar: "حساب قرص وشبكة مستقبليين من معدلات ونمو وهامش فشل.",
          en: "Computing future disk/network from rates, growth, failure margin.",
        },
      },
      {
        term: "قسم ساخن (Hot Partition)",
        definition: {
          ar: "قسم حمل أعلى بكثير من غيره بانحراف مفاتيح.",
          en: "Partition with far higher load than others from key skew.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تأخر نامٍ إنذار، ثابت مرتفع قد يكون طبيعة\nsamples=[100,250,450,700,1000]\nprint('growth',samples[-1]-samples[0],'messages in 4 minutes')\nprint('alert sustained growth' if samples[-1]-samples[0]>500 else 'stable')",
    quiz: [
      {
        questionAr: "قسم بلا قائد في عنقود إنتاجي. الشدة والتصرف؟",
        questionEn:
          "Leaderless partition in production cluster. Severity and action?",
        optionsAr: [
          "مهمة شهرية هادئة",
          "إيقاظ فوري وفحص وسيط وانتخاب وISR",
          "تجاهل إن كان موضوعًا صغيرًا بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "حذف الموضوع فورًا",
        ],
        optionsEn: [
          "Calm monthly task",
          "Wake immediately; check broker, election, ISR",
          "Ignore if topic is small regardless of data sensitivity and operating cost",
          "Delete the topic immediately",
        ],
        answer: 1,
        explanationAr: "قسم بلا قائد خدمة متوقفة لموضوعه.",
        explanationEn:
          "A leaderless partition is stopped service for its topic.",
      },
      {
        questionAr:
          "تأخر مجموعة 500 رسالة ينمو بثبات ومعدل إنتاج 10/ثانية. تفسيره؟",
        questionEn:
          "Group lag 500 messages growing steadily, production 10/sec. Interpretation?",
        optionsAr: [
          "خمس ثوانٍ فقط ولا خطر دون حاجة لأي ضبط أو مراقبة لاحقة",
          "تأخر زمني صفر",
          "نحو 50 ثانية ويسوء: عجز معالجة",
          "الموضوع فارغ تمامًا",
        ],
        optionsEn: [
          "Only five seconds, no danger with no need for any later tuning or monitoring",
          "Zero time lag",
          "About 50 seconds and worsening: processing deficit",
          "Topic completely empty",
        ],
        answer: 2,
        explanationAr: "الزمن والاتجاه معًا يحددان الخطر.",
        explanationEn: "Time and trend together define danger.",
      },
      {
        questionAr: "تنبيه قرص الأفضل تصرفًا؟",
        questionEn: "Most actionable disk alert?",
        optionsAr: [
          "قرص 80% بلا سياق",
          "قرص ممتلئ الآن فقط",
          "نسبة مئوية بلا مالك",
          "قرص وسيط يمتلئ خلال 6 أيام بالمعدل الحالي مع خطوة ومالك",
        ],
        optionsEn: [
          "Disk 80% with no context",
          "Disk full now only",
          "Percentage with no owner",
          "Broker disk fills in 6 days at current rate, with step and owner",
        ],
        answer: 3,
        explanationAr: "موعد وخطوة ومالك يجعلون التنبيه قابلًا لتصرف مخطط.",
        explanationEn: "Date, step, and owner make an alert plannable.",
      },
      {
        questionAr: "لماذا تضاعف مجموعات كثيرة شبكة الوسيط؟",
        questionEn: "Why do many consumer groups multiply broker network?",
        optionsAr: [
          "كل مجموعة تقرأ نسختها الكاملة من الموضوع",
          "المجموعات تحذف الرسائل لبعضها",
          "المنتج يرسل لكل مجموعة منفصلًا دائمًا",
          "القرص يتحول لشبكة تلقائيًا",
        ],
        optionsEn: [
          "Each group reads its full copy of the topic",
          "Groups delete messages for each other",
          "Producer always sends separately per group",
          "Disk turns into network automatically",
        ],
        answer: 0,
        explanationAr: "قراءة مستقلة لكل مجموعة كلفة شبكة تحسب في السعة.",
        explanationEn:
          "Independent reading per group is network cost counted in capacity.",
      },
    ],
  },
];
