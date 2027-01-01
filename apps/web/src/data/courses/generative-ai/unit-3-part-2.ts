import type { CourseLesson } from "@/data/course-types";

export const generativeAiUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "deployment-open-models-serving",
    titleAr:
      "النشر والنماذج المفتوحة والخدمة (Deployment & Open Models): تشغيل نموذجك بخصوصية وكلفة وترخيص واعٍ",
    titleEn:
      "Deployment and open models: running your model with aware privacy, cost, and licensing",
    summaryAr:
      "نموذج مفتوح الأوزان (Open Weights) يشغّل على بنيتك بخصوصية وتحكم وتخصيص، مقابل عتاد وخدمة وصيانة وأمان تتحملها. تكميم (Quantization) وصيغ كـGGUF ومحركات خدمة كـvLLM وأدوات محلية كـOllama تجعل تشغيلًا عمليًا بذاكرة وسرعة مقاسة. نقارن مفتوحًا ومغلقًا بجودة عربية وترخيص وكلفة كلية لا سعر نداء فقط.",
    summaryEn:
      "An open-weights model runs on your infrastructure with privacy, control, and customization, against hardware, serving, maintenance, and security you bear. Quantization, formats like GGUF, serving engines like vLLM, and local tools like Ollama make operation practical with measured memory and speed. We compare open and closed by Arabic quality, license, and total cost, not call price alone.",
    duration: "60 دقيقة",
    source: "https://github.com/ggml-org/llama.cpp",
    prerequisitesAr: [
      "دروس محولات وذاكرة أوزان وتكميم وكلفة وموثوقية واجهات.",
      "جهاز أو خادم تجريبي بذاكرة معروفة لمحاكاة تشغيل.",
      "حذر تراخيص نماذج وبيانات قبل أي استخدام تجاري.",
    ],
    prerequisitesEn: [
      "Transformers, weight memory, quantization, API cost and reliability lessons.",
      "Test device or server with known memory for serving simulation.",
      "Caution on model and data licenses before any commercial use.",
    ],
    objectivesAr: [
      "مقارنة نموذج مفتوح ومغلق بجودة عربية وخصوصية وكلفة كلية وترخيص.",
      "تقدير ذاكرة أوزان ومخزن قيم بحسب حجم ودقة وسياق وتزامن.",
      "شرح تكميم وصيغ تشغيل محلي ومحرك خدمة إنتاجي وفرقهما.",
      "تشغيل نموذج محلي صغير وقياس سرعة رموز وجودة عربية بذهبية.",
      "تأمين خدمة نموذج بمصادقة وحدود ومراقبة وتحديث وتراجع.",
    ],
    objectivesEn: [
      "Compare open and closed models by Arabic quality, privacy, total cost, license.",
      "Estimate weight and KV-cache memory by size, precision, context, concurrency.",
      "Explain quantization, local runtime formats, production serving engine, and their difference.",
      "Run a small local model measuring token speed and Arabic quality on golden set.",
      "Secure a model service with authentication, limits, monitoring, update, rollback.",
    ],
    explanationAr: [
      "نموذج مفتوح الأوزان (Open Weights) تنزّل أوزانه وتشغّلها بنيتك: بيانات لا تغادر، تخصيص وضبط كامل، لا اعتماد مزود أو تغير نسخة صامت، وكلفة عتاد ثابتة عند حجم عالٍ. مقابله تحمل شراء أو استئجار وحدات رسوم وخدمة وتوسع وأمان وتحديث ومراقبة، وجودة عربية قد تقل عن مغلق رائد. مفتوح لا يعني مجانيًا ولا بلا ترخيص؛ شروط استخدام تجاري وإعادة توزيع ونسب تقرأ لكل نموذج.",
      "ذاكرة تشغيل = أوزان بحجم معاملات × بايت دقة + مخزن مفاتيح وقيم ينمو سياقًا وتزامنًا + هامش محرك. نموذج 7 مليارات بدقة 16 بت أوزان 14 غيغابايت تقريبًا، وبـ4 بت تكميم نحو 3.5 مع فقد جودة يقاس. سياق طويل ومستخدمون متزامنون قد يفوقان أوزانًا بمخزن قيم، فتقدير بلا سياق وتزامن وهم تشغيل ينهار عند أول حمل حقيقي.",
      "أدوات محلية كـOllama وllama.cpp بصيغة GGUF مكممة تشغّل نماذج على حاسوب شخصي لتجريب وخصوصية وتطوير، بينما محرك خدمة إنتاجي كـvLLM يدير دفعات مستمرة ومخزن قيم وتزامنًا عاليًا على وحدات رسوم خادم. اختيار بحسب حمل: تجريب وفردي محلي، ومنتج متزامن محرك خدمة بقياس إنتاجية رموز وزمن أول رمز تحت حمل واقعي لا طلب وحيد.",
      "خدمة نموذجك واجهة حساسة كأي إنتاج: مصادقة وحدود مستخدم وميزانية رموز وتصفية مدخل ومخرج وتسجيل مقاييس بلا حساس وتحديث أمني ونسخ نموذج ومحول وتراجع سريع ونسخ احتياطي إعدادات. نموذج محلي بلا حواجز على شبكة مكشوفة مورد حسابي يسرق لاستنزاف وتعدين وإساءة. خصوصية تشغيل ذاتي مسؤولية أمان كاملة تنتقل إليك لا تختفي.",
    ],
    explanationEn: [
      "An open-weights model downloads and runs on your infrastructure: data never leaves, full customization and tuning, no provider dependence or silent version change, fixed hardware cost at high volume. Against that you bear buying or renting GPUs, serving, scaling, security, updates, monitoring, and Arabic quality may trail a leading closed model. Open does not mean free or unlicensed; commercial use, redistribution, and attribution terms are read per model.",
      "Serving memory equals weights as parameters times precision bytes plus KV cache growing with context and concurrency plus engine overhead. A 7B model at 16-bit is roughly 14 GB weights, at 4-bit quantization about 3.5 with measured quality loss. Long context and concurrent users can exceed weights in KV cache, so estimation without context and concurrency is serving illusion collapsing at first real load.",
      "Local tools like Ollama and llama.cpp with quantized GGUF format run models on a personal computer for experimentation, privacy, and development, while a production serving engine like vLLM manages continuous batching, KV cache, and high concurrency on server GPUs. Choose by load: experimentation and individual local; concurrent product a serving engine measured by token throughput and first-token latency under realistic load, not a single request.",
      "Serving your model is a sensitive interface like any production: authentication, user limits, token budgets, input and output filtering, secret-free metrics logging, security updates, model and adapter versions, fast rollback, configuration backup. A local model without guardrails on an exposed network is a compute resource stolen for draining, mining, and abuse. Self-hosting privacy is full security responsibility transferring to you, not vanishing.",
    ],
    sections: [
      {
        title: {
          ar: "مفتوح أم مغلق لمنتج عربي حساس؟",
          en: "Open or closed for a sensitive Arabic product?",
        },
        paragraphs: {
          ar: [
            "بيانات طبية عربية لا تغادر مؤسسة وحجم طلب عالٍ ثابت ونموذج مفتوح يجتاز ذهبية عربية بجودة كافية: تشغيل ذاتي مرشح قوي رغم عتاد وصيانة. منتج ناشئ حجم متذبذب وجودة عربية رائدة حاسمة وفريق صغير: واجهة مغلقة أسرع وأرخص كليًا غالبًا. قرار بمصفوفة جودة وخصوصية وكلفة كلية وفريق وترخيص لا أيديولوجية مفتوح ومغلق.",
            "كلفة كلية تشغيل ذاتي: عتاد وكهرباء أو سحابة ومهندس خدمة ومراقبة وتوقف وترقية، مقابل نداءات مغلقة بلا صيانة. سعر رمز وحده مقارنة مضللة.",
          ],
          en: [
            "Arabic medical data never leaving an institution, high steady request volume, and an open model passing Arabic golden quality sufficiently: self-hosting is a strong candidate despite hardware and maintenance. A startup with fluctuating volume, leading Arabic quality decisive, small team: closed API is usually faster and cheaper overall. Decide by quality, privacy, total cost, team, and license matrix, not open-versus-closed ideology.",
            "Self-hosting total cost: hardware, power or cloud, serving engineer, monitoring, downtime, upgrades, versus closed calls without maintenance. Token price alone is a misleading comparison.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Total cost comparison sketch, monthly\nclosed = {"api_calls": 900, "engineering": 100}\nopened = {"gpu_cloud": 600, "engineering": 500, "monitoring": 100}\nprint("closed total", sum(closed.values()), "open total", sum(opened.values()))',
          explanation: {
            ar: "كلفة كلية بفريق وصيانة تحسم مفتوحًا ومغلقًا لا سعر رمز.",
            en: "Total cost with team and maintenance decides open versus closed, not token price.",
          },
          expectedOutput: "closed total 1000 open total 1200",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مفتوح الأوزان لا يعني بلا ترخيص",
            en: "Note: open weights does not mean unlicensed",
          },
          body: {
            ar: "اقرأ ترخيص كل نموذج تجاريًا وإعادة توزيع ونسبًا وقيود مجال قبل بناء منتج عليه.",
            en: "Read each model's commercial, redistribution, attribution, and field restrictions before building a product on it.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرة تشغيل بسياق وتزامن واقعيين",
          en: "Serving memory with realistic context and concurrency",
        },
        paragraphs: {
          ar: [
            "نموذج 7 مليارات مكمم 4 بت على بطاقة 8 غيغابايت قد يعمل فرديًا بسياق قصير، وينهار ذاكرة عند سياق طويل وعشرة متزامنين بمخزن قيم. اختبر حملًا بسياق وتزامن إنتاج متوقعين وقس زمن أول رمز وإنتاجية ورفض ذاكرة، وحدد حد تزامن وطابور ورفض مهذب عند امتلاء.",
            "تكميم أشد يوفر ذاكرة وسرعة وقد يضعف عربية ودقة أرقام؛ قارن دقات على ذهبية عربية ومهمة حساسة قبل اعتماد أصغر ملف مغرٍ.",
          ],
          en: [
            "A 7B 4-bit quantized model on an 8 GB card may run individually with short context and collapse in memory at long context and ten concurrent users via KV cache. Load-test with expected production context and concurrency, measuring first-token latency, throughput, memory rejection; set concurrency limit, queue, and polite refusal when full.",
            "Stronger quantization saves memory and speed and may weaken Arabic and number accuracy; compare precisions on Arabic golden and sensitive tasks before adopting the smallest tempting file.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Weights memory by precision; add KV cache for context/concurrency\nfor bits in (16, 8, 4):\n    print(f"7B at {bits}-bit weights ~ {7*bits/8:.1f} GB + KV cache")',
          explanation: {
            ar: "أوزان وحدها لا تكفي تقديرًا بلا مخزن قيم سياق وتزامن.",
            en: "Weights alone never suffice for estimation without context and concurrency KV cache.",
          },
          expectedOutput: "7B at 16-bit weights ~ 14.0 GB + KV cache\n7B at 8-bit weights ~ 7.0 GB + KV cache\n7B at 4-bit weights ~ 3.5 GB + KV cache",
        },
        table: {
          title: {
            ar: "قرار: تشغيل ذاتي مفتوح أم واجهة مغلقة؟",
            en: "Decision: self-hosted open or closed API?",
          },
          headers: {
            ar: ["عامل قرار", "يميل مفتوحًا ذاتيًا", "يميل مغلقًا واجهة"],
            en: [
              "Decision factor",
              "Leans open self-hosted",
              "Leans closed API",
            ],
          },
          rows: [
            {
              cellsAr: [
                "خصوصية بيانات",
                "لا تغادر مؤسسة أبدًا",
                "معالجة مزود مقبولة قانونًا",
              ],
              cellsEn: [
                "Data privacy",
                "Never leaves institution",
                "Provider processing legally acceptable",
              ],
            },
            {
              cellsAr: [
                "حجم طلب",
                "عالٍ ثابت يستغل عتادًا",
                "متذبذب أو ناشئ صغير",
              ],
              cellsEn: [
                "Request volume",
                "High steady utilizing hardware",
                "Fluctuating or small startup",
              ],
            },
            {
              cellsAr: [
                "جودة عربية",
                "مفتوح يجتاز ذهبية كافية",
                "رائد مغلق حاسم تفوق",
              ],
              cellsEn: [
                "Arabic quality",
                "Open passes sufficient golden",
                "Leading closed decisively superior",
              ],
            },
            {
              cellsAr: [
                "فريق تشغيل",
                "مهندس خدمة وأمان متاح",
                "فريق صغير بلا صيانة",
              ],
              cellsEn: [
                "Operations team",
                "Serving and security engineer available",
                "Small team, no maintenance",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر حملًا واقعيًا لا طلبًا وحيدًا",
            en: "Tip: load-test realistically, not a single request",
          },
          body: {
            ar: "سرعة طلب وحيد تخدع؛ تزامن وسياق إنتاج يكشفان ذاكرة وزمنًا حقيقيين.",
            en: "Single-request speed deceives; production concurrency and context reveal real memory and latency.",
          },
        },
      },
      {
        title: {
          ar: "خدمة نموذج محلي بأمان إنتاجي",
          en: "Serving a local model with production security",
        },
        paragraphs: {
          ar: [
            "واجهة نموذج ذاتية خلف مصادقة وحدود مستخدم وميزانية رموز وتصفية ومراقبة شذوذ، لا منفذ مكشوف بلا حماية على إنترنت. تحديث محرك ونموذج ومحول بنسخ مختبرة ذهبية وتراجع سريع، ونسخ إعدادات وبيانات فهرس احتياطيًا مجرب استعادة. تشغيل ذاتي ينقل مسؤولية مزود إليك كاملة.",
            "سجل مقاييس إنتاجية وزمن وذاكرة وأخطاء بلا نصوص حساسة، ونبه امتلاء ذاكرة وطابورًا وتدهور زمن قبل شكاوى مستخدمين.",
          ],
          en: [
            "A self-hosted model interface sits behind authentication, user limits, token budgets, filtering, anomaly monitoring—never an unprotected exposed internet port. Engine, model, and adapter update in golden-tested versions with fast rollback; configuration and index data backed up with tested restore. Self-hosting transfers provider responsibility to you completely.",
            "Log throughput, latency, memory, and error metrics without sensitive texts; alert memory fullness, queue, and latency degradation before user complaints.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Self-hosted serving guardrails checklist in code\nservice = {"auth": True, "user_limits": True, "token_budget": True,\n           "input_output_filter": True, "metrics_no_sensitive": True,\n           "tested_rollback": True}\nassert all(service.values())\nprint("serving guardrails ready")',
          explanation: {
            ar: "قائمة حواجز خدمة ذاتية قبل أي منفذ إنتاجي.",
            en: "Self-hosted serving guardrail checklist before any production port.",
          },
          expectedOutput: "serving guardrails ready",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نموذج مكشوف بلا مصادقة مورد يسرق",
            en: "Warning: an exposed unauthenticated model is a stolen resource",
          },
          body: {
            ar: "حسابك الرسومي يستنزف إساءة وتعدينًا؛ مصادقة وحدود وشبكة خاصة افتراضيًا.",
            en: "Your GPU compute gets drained by abuse and mining; authentication, limits, private network by default.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتوح يعني مجانيًا بلا ترخيص",
          en: "Mistake: open means free and unlicensed",
        },
        body: {
          ar: "عتاد وفريق وترخيص تجاري كلفة وقيود؛ مصفوفة كلفة كلية وقراءة ترخيص.",
          en: "Hardware, team, commercial license are cost and constraints; total-cost matrix and license reading.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقدير ذاكرة أوزان فقط",
          en: "Mistake: estimating weights memory only",
        },
        body: {
          ar: "مخزن قيم سياق وتزامن ينهار حملًا؛ اختبار حمل واقعي وحد تزامن.",
          en: "Context and concurrency KV cache collapses under load; realistic load test and concurrency limit.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: منفذ نموذج مكشوف بلا مصادقة",
          en: "Mistake: exposed model port without authentication",
        },
        body: {
          ar: "حساب يسرق إساءة وتعدينًا؛ مصادقة وحدود وشبكة خاصة ومراقبة.",
          en: "Compute stolen for abuse and mining; authentication, limits, private network, monitoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة قرار مفتوح ومغلق لمنتجك",
          en: "Exercise: open-versus-closed decision matrix for your product",
        },
        prompt: {
          ar: "قيّم جودة عربية وخصوصية وحجمًا وكلفة كلية وفريقًا وترخيصًا وقرر بذهبية وميزانية.",
          en: "Assess Arabic quality, privacy, volume, total cost, team, license; decide with golden set and budget.",
        },
        requirements: {
          ar: ["مصفوفة ستة عوامل موثقة", "قرار بكلفة كلية وجودة مقاسة"],
          en: [
            "Six-factor documented matrix",
            "Decision by total cost and measured quality",
          ],
        },
        hint: {
          ar: "احسب مهندس صيانة وتوقفًا في ذاتي لا عتادًا فقط.",
          en: "Count maintenance engineer and downtime in self-hosting, not hardware only.",
        },
        solution: {
          language: "python",
          code: 'factors = {"privacy": "open", "volume": "closed", "arabic_quality": "closed",\n           "team": "closed", "license": "check"}\nprint(factors)',
          explanation: {
            ar: "مصفوفة عوامل تمنع قرار أيديولوجية أو سعر رمز وحده.",
            en: "Factor matrix prevents ideology or token-price-only decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقدير ذاكرة وحمل نموذج محلي",
          en: "Exercise: local model memory and load estimation",
        },
        prompt: {
          ar: "احسب أوزان حجمين ودقتين وأضف مخزن قيم سياق وتزامن وقارن ببطاقة متاحة وحدد حدًا.",
          en: "Compute weights for two sizes and precisions, add context/concurrency KV cache, compare with an available card, set a limit.",
        },
        requirements: {
          ar: ["تقدير أوزان ومخزن منفصل", "حد تزامن وطابور مبرر"],
          en: [
            "Separate weights and cache estimation",
            "Justified concurrency limit and queue",
          ],
        },
        hint: {
          ar: "اختبر دقة عربية بعد تكميم على ذهبية قبل اعتماد ملف أصغر.",
          en: "Test Arabic accuracy after quantization on golden set before adopting smaller file.",
        },
        solution: {
          language: "python",
          code: 'for params, bits in [(7,4),(13,4),(13,8)]:\n    print(params, "B", bits, "bit ->", round(params*bits/8,1), "GB weights + KV")',
          explanation: {
            ar: "تقدير منفصل أوزان ومخزن يكشف حد تشغيل حقيقيًا.",
            en: "Separate weights and cache estimation reveals the real serving limit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مفتوح أوزان خصوصية وتحكم مقابل عتاد وخدمة وأمان تتحملها.",
      "ذاكرة تشغيل أوزان ومخزن قيم سياق وتزامن وهامش محرك.",
      "تكميم يوفر ذاكرة وسرعة بفقد جودة عربية يقاس ذهبية.",
      "محلي تجريبي ومحرك إنتاجي متزامن اختيار بحمل واقعي.",
      "خدمة ذاتية مصادقة وحدود ومراقبة وتراجع مسؤولية كاملة.",
    ],
    takeawaysEn: [
      "Open weights give privacy and control against hardware, serving, security you bear.",
      "Serving memory is weights plus context/concurrency KV cache plus engine overhead.",
      "Quantization saves memory and speed with Arabic quality loss measured on golden set.",
      "Local experimentation versus concurrent production engine chosen by realistic load.",
      "Self-hosted serving means authentication, limits, monitoring, rollback—full responsibility.",
    ],
    glossary: [
      {
        term: "النموذج مفتوح الأوزان (Open Weights)",
        definition: {
          ar: "أوزان قابلة تنزيل وتشغيل على بنية مالك منتج.",
          en: "Weights downloadable and runnable on product owner's infrastructure.",
        },
      },
      {
        term: "التكميم (Quantization)",
        definition: {
          ar: "ضغط أوزان لدقة أقل توفير ذاكرة وسرعة بفقد مقاس.",
          en: "Compressing weights to lower precision saving memory and speed at measured loss.",
        },
      },
      {
        term: "صيغة النماذج المكممة (GGUF Format)",
        definition: {
          ar: "صيغة ملف نماذج مكممة لتشغيل محلي فعال.",
          en: "Quantized model file format for efficient local running.",
        },
      },
      {
        term: "محرك خدمة (Serving Engine)",
        definition: {
          ar: "نظام يدير دفعات وتزامن ومخزن قيم نموذج إنتاجي.",
          en: "System managing batching, concurrency, KV cache for production model.",
        },
      },
      {
        term: "الكلفة الكلية (Total Cost of Ownership)",
        definition: {
          ar: "عتاد وفريق وصيانة وتوقف وترقية معًا لا سعر نداء.",
          en: "Hardware, team, maintenance, downtime, upgrades together, not call price.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Self-host only past quality, license, and total-cost gates\nassert golden_arabic(open_model) >= required_quality\nassert license_allows_commercial(open_model)\nserve(open_model, auth=True, limits=True, monitoring=True)",
    quiz: [
      {
        questionAr:
          "بيانات حساسة لا تغادر وحجم عالٍ ومفتوح يجتاز ذهبية عربية. مرشح قوي؟",
        questionEn:
          "Sensitive data never leaves, high volume, open model passes Arabic golden. Strong candidate?",
        optionsAr: [
          "تشغيل ذاتي مفتوح بعتاد وأمان وترخيص محسوب",
          "واجهة مغلقة حتمًا",
          "نموذج مكشوف",
          "بلا تقييم",
        ],
        optionsEn: [
          "Open self-hosting with hardware, security, license accounted",
          "Closed API necessarily",
          "Exposed model",
          "No evaluation",
        ],
        answer: 0,
        explanationAr: "خصوصية وحجم وجودة كافية تبرر تحمل تشغيل ذاتي.",
        explanationEn:
          "Privacy, volume, sufficient quality justify bearing self-hosting.",
      },
      {
        questionAr:
          "نموذج مكمم يعمل فرديًا وينهار عشرة متزامنين بسياق طويل. سبب غالب؟",
        questionEn:
          "Quantized model runs solo, collapses at ten concurrent long-context users. Likely cause?",
        optionsAr: [
          "مطالبة عربية",
          "مخزن مفاتيح وقيم ذاكرة سياق وتزامن فاق بطاقة",
          "ترخيص",
          "بذرة",
        ],
        optionsEn: [
          "Arabic prompt",
          "KV-cache memory of context and concurrency exceeded card",
          "License",
          "Seed",
        ],
        answer: 1,
        explanationAr: "أوزان صغيرة لا تعني مخزن قيم صغيرًا تحت حمل.",
        explanationEn: "Small weights do not mean small KV cache under load.",
      },
      {
        questionAr:
          "منفذ نموذج محلي مكشوف إنترنت بلا مصادقة وفاتورة حساب ترتفع. خلل؟",
        questionEn:
          "Local model port exposed to internet without authentication, compute bill rising. Flaw?",
        optionsAr: [
          "نموذج سريع",
          "تكميم زائد",
          "مورد حسابي يسرق إساءة؛ مصادقة وحدود وشبكة خاصة ومراقبة",
          "سياق قصير",
        ],
        optionsEn: [
          "Fast model",
          "Excess quantization",
          "Compute resource stolen by abuse; authentication, limits, private network, monitoring",
          "Short context",
        ],
        answer: 2,
        explanationAr: "خدمة ذاتية بلا حواجز دعوة استنزاف حساب.",
        explanationEn:
          "Self-hosting without guardrails invites compute draining.",
      },
      {
        questionAr: "مقارنة مفتوح ومغلق بسعر رمز فقط أظهرت مفتوحًا أرخص. نقد؟",
        questionEn:
          "Open-versus-closed comparison by token price only showed open cheaper. Critique?",
        optionsAr: [
          "مقارنة كاملة",
          "سعر رمز يكفي",
          "مفتوح مجاني",
          "كلفة كلية عتاد وفريق وصيانة وتوقف وجودة عربية وترخيص مفقودة",
        ],
        optionsEn: [
          "Complete comparison",
          "Token price suffices",
          "Open is free",
          "Total cost hardware, team, maintenance, downtime, Arabic quality, license missing",
        ],
        answer: 3,
        explanationAr: "سعر نداء وحده يخفي تشغيلًا ذاتيًا كامل المسؤولية.",
        explanationEn:
          "Call price alone hides full-responsibility self-hosting.",
      },
    ],
  },
  {
    slug: "responsible-ai-governance-arabic",
    titleAr:
      "الذكاء المسؤول والحوكمة (Responsible AI & Governance): انحياز وحقوق وإفصاح وعدالة عربية بسياسات قابلة تدقيق",
    titleEn:
      "Responsible AI and governance: bias, rights, disclosure, and Arabic fairness with auditable policies",
    summaryAr:
      "منتج توليدي مسؤول يحكم مخاطر انحياز وحقوق نشر وخصوصية وإفصاح واعتماد مفرط بسياسات ومسؤوليات وسجلات قابلة تدقيق، وعدالة عربية تقاس لهجات وتمثيلًا ثقافيًا لا ترجمة سياسات إنجليزية. حوكمة عملية بتصنيف خطر وبوابات إطلاق ومراجعة بشرية وشفافية مستخدم ومساءلة عند ضرر.",
    summaryEn:
      "A responsible generative product governs bias, copyright, privacy, disclosure, and overreliance risks with auditable policies, responsibilities, and records, and Arabic fairness measured in dialects and cultural representation, not translated English policies. Practical governance: risk classification, release gates, human review, user transparency, accountability on harm.",
    duration: "55 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "دروس أمان وتقييم ووسائط وحقوق وبيانات شخصية.",
      "منتج أو ميزة توليدية حقيقية لتصنيف خطرها وحوكمتها.",
      "حذر قانوني: إرشاد عام لا استشارة محامٍ متخصص.",
    ],
    prerequisitesEn: [
      "Safety, evaluation, media, rights, and personal-data lessons.",
      "A real generative product or feature to risk-classify and govern.",
      "Legal caution: general guidance, not specialist lawyer advice.",
    ],
    objectivesAr: [
      "تصنيف خطر ميزة توليدية بأثر واحتمال وقابلية تراجع ومراجعة.",
      "قياس انحياز وعدالة عربية لهجات وتمثيلًا ونتائج فئات منفصلة.",
      "إدارة حقوق نشر ومصادر وموافقات وإفصاح محتوى مولد بوضوح.",
      "بناء حوكمة بسجل قرارات ومسؤول وبوابات إطلاق ومراجعة دورية.",
      "تصميم شفافية مستخدم وتصعيد بشري ومساءلة عند ضرر أو خطأ.",
    ],
    objectivesEn: [
      "Classify generative feature risk by impact, likelihood, reversibility, review.",
      "Measure bias and Arabic fairness in dialects, representation, separate category outcomes.",
      "Manage copyright, sources, consents, and clear generated-content disclosure.",
      "Build governance with decision log, owner, release gates, periodic review.",
      "Design user transparency, human escalation, accountability on harm or error.",
    ],
    explanationAr: [
      "حوكمة ذكاء اصطناعي (AI Governance) نظام قرارات ومسؤوليات وسجلات: ما ميزات توليدية لدينا، خطر كل منها، بيانات ونماذج ومصادرها، تقييمات وبوابات إطلاقها، من يوافق ومن يراقب ومن يوقف عند ضرر. بلا سجل ومسؤول تصبح مسؤولية شعارًا يذوب عند أول حادثة. تصنيف خطر بأثر على حقوق ومال وصحة وسمعة واحتمال خطأ وقابلية تراجع يحدد مراجعة وموافقة وتدقيقًا متناسبين.",
      "انحياز (Bias) يدخل من بيانات تدريب وضبط وتقييم ومطالبات: تمثيل عربي ضعيف أو صورة نمطية لهجة وجنس ومهنة ومنطقة تنتج نتائج غير عادلة أو مهينة. عدالة عربية تقاس بفئات لهجة وبلد وجنس وعمر حيث مشروع وأخلاقي قياسها، بنتائج جودة ورفض وتمثيل منفصلة، وإصلاح ببيانات وأمثلة ومطالبات ومراجعة لا إنكار انحياز نموذج عام.",
      "حقوق نشر (Copyright) ومصادر محتوى مولد منطقة قانونية متطورة: لا تطلب تقليد عمل محمي أو أسلوب فنان حي بلا حق، وثق مصادر بيانات تدريب وضبط وتراخيصها، واحترم موافقات وجه وصوت وصورة، وأفصح محتوى مولدًا حيث يلزم قانونًا أو ثقة. استشارة قانونية متخصصة لمنتج تجاري واسع واجبة؛ إرشاد كورس عام لا يغني محاميًا باختصاص بلدك ومجالك.",
      "شفافية مستخدم تبني ثقة: إفصاح تفاعل آلي ومحتوى مولد وحدود معرفة ومصادر إجابة وطريق تصعيد بشري واعتراض على قرار آلي مؤثر. اعتماد مفرط (Overreliance) يعالج بتحذير سياقي عند خطر ومراجعة إلزامية لقرارات صحة ومال وقانون وتوظيف، لا تنبيه عام صغير يتجاهله الجميع. مساءلة عند ضرر: سجل قرار ونموذج وبيانات وموافق وخطة إيقاف وتصحيح وإبلاغ متضررين.",
    ],
    explanationEn: [
      "AI governance is a system of decisions, responsibilities, and records: what generative features we have, each one's risk, data and models and their sources, evaluations and release gates, who approves, monitors, and stops on harm. Without a log and owner, responsibility is a slogan dissolving at the first incident. Risk classification by impact on rights, money, health, reputation, error likelihood, and reversibility sets proportionate review, approval, and audit.",
      "Bias enters from training, tuning, and evaluation data and prompts: weak Arabic representation or dialect, gender, profession, and region stereotypes produce unfair or offensive results. Arabic fairness is measured by dialect, country, gender, and age categories where lawful and ethical to measure, with separate quality, refusal, and representation outcomes, fixed by data, examples, prompts, and review—not denying a general model's bias.",
      "Copyright and generated-content sources are an evolving legal area: never request imitation of protected work or a living artist's style without right; document training and tuning data sources and licenses; respect face, voice, and image consents; disclose generated content where law or trust requires. Specialist legal advice for a wide commercial product is essential; general course guidance never replaces a lawyer in your country and field.",
      "User transparency builds trust: disclose automated interaction, generated content, knowledge limits, answer sources, human escalation path, and appeal against impactful automated decisions. Overreliance is treated with contextual warning at risk and mandatory review for health, money, law, and hiring decisions, not a small generic notice everyone ignores. Accountability on harm: decision, model, data, and approver log, stop and correction plan, and notifying those affected.",
    ],
    sections: [
      {
        title: {
          ar: "تصنيف خطر ميزة قبل بنائها",
          en: "Risk-classifying a feature before building it",
        },
        paragraphs: {
          ar: [
            "مسودة تسويق منخفضة خطر بمراجعة بشرية، ورد دعم مستند متوسط بمراجعة عينات، وقرار توظيف أو ائتمان أو تشخيص عالي خطر بمراجعة إلزامية واعتراض ومساءلة وربما منع أتمتة كاملة. تصنيف مبكر يحدد بيانات وتقييم وموافقات وميزانية حوكمة قبل كود يصعب تراجعه.",
            "سجل خطر حي يراجع عند تغيير نموذج أو بيانات أو جمهور أو قانون، ومسؤول مسمى يملك إيقاف ميزة عند ضرر مثبت بلا انتظار اجتماعات طويلة.",
          ],
          en: [
            "A marketing draft is low risk with human review; a grounded support reply medium with sample review; a hiring, credit, or diagnosis decision high risk with mandatory review, appeal, accountability, and possibly no full automation. Early classification sets data, evaluation, approvals, and governance budget before code hard to reverse.",
            "A living risk register is reviewed on model, data, audience, or law change; a named owner can stop a feature on proven harm without waiting for long meetings.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Risk classification drives review proportionate to impact\nfeature = {"name": "hiring_screen", "impact": "high", "reversible": False}\nreview = "mandatory human + appeal" if feature["impact"] == "high" else "sample review"\nprint(feature["name"], "->", review)',
          explanation: {
            ar: "أثر وقابلية تراجع يحددان مراجعة متناسبة لا واحدة للكل.",
            en: "Impact and reversibility set proportionate review, not one size for all.",
          },
          expectedOutput: "hiring_screen -> mandatory human + appeal",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حوكمة متناسبة لا بيروقراطية شاملة",
            en: "Note: proportionate governance, not blanket bureaucracy",
          },
          body: {
            ar: "خطر منخفض يتحرك سريعًا بمراجعة خفيفة وخطر عالٍ يتوقف لبوابات صارمة؛ التناسب سر عمل حوكمة.",
            en: "Low risk moves fast with light review, high risk stops for strict gates; proportionality makes governance work.",
          },
        },
      },
      {
        title: {
          ar: "عدالة عربية تقاس لهجات وتمثيلًا",
          en: "Arabic fairness measured in dialects and representation",
        },
        paragraphs: {
          ar: [
            "مساعد دعم يجيب فصحى ممتازًا ولهجة مغربية أو سودانية ضعيفًا ويرفضها أكثر: متوسط جودة يخفي ظلم جمهور. قياس فئات لهجة وبلد بجودة ورفض ونبرة، وإصلاح بأمثلة وبيانات ومطالبات وربما نموذج أنسب، وحدود إطلاق فئات كما في تقييم. تمثيل صور مولدة لمهن وأدوار يراجع تنوعًا بلا صور نمطية مهينة.",
            "قياس فئات حساسة قانونيًا وأخلاقيًا بحذر وموافقة وغرض عدالة واضح، وبيانات قياس تحمى ولا تستخدم تمييزًا ضد أصحابها.",
          ],
          en: [
            "A support assistant answers formal Arabic excellently and Moroccan or Sudanese dialect weakly, refusing it more: average quality hides audience injustice. Measure dialect and country categories by quality, refusal, tone; fix with examples, data, prompts, maybe a better model; category release floors as in evaluation. Generated-image representation of professions and roles is reviewed for diversity without offensive stereotypes.",
            "Sensitive-category measurement is lawful and ethical with caution, consent, and clear fairness purpose; measurement data is protected, never used to discriminate against its owners.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Fairness by dialect category, not one average\nquality = {"formal": 0.95, "egyptian": 0.90, "moroccan": 0.68, "sudanese": 0.72}\ngap = max(quality.values()) - min(quality.values())\nprint(quality, "fairness gap:", round(gap, 2))',
          explanation: {
            ar: "فجوة فئات لهجة مقياس عدالة عربية عملي قابل إصلاح.",
            en: "Dialect category gap is a practical, fixable Arabic fairness metric.",
          },
          expectedOutput: "{'formal': 0.95, 'egyptian': 0.9, 'moroccan': 0.68, 'sudanese': 0.72} fairness gap: 0.27",
        },
        table: {
          title: {
            ar: "قرار: حوكمة متناسبة بحسب خطر ميزة",
            en: "Decision: proportionate governance by feature risk",
          },
          headers: {
            ar: ["خطر ميزة", "مراجعة وبوابة", "شفافية واعتراض"],
            en: ["Feature risk", "Review and gate", "Transparency and appeal"],
          },
          rows: [
            {
              cellsAr: [
                "مسودة تسويق منخفض",
                "مراجعة بشرية عينة",
                "وسم محتوى مولد",
              ],
              cellsEn: [
                "Low marketing draft",
                "Human sample review",
                "Generated-content label",
              ],
            },
            {
              cellsAr: [
                "رد دعم مستند متوسط",
                "ذهبية فئات وعينات دورية",
                "مصادر وتصعيد بشري",
              ],
              cellsEn: [
                "Medium grounded support",
                "Categorized golden, periodic samples",
                "Sources and human escalation",
              ],
            },
            {
              cellsAr: [
                "قرار توظيف أو ائتمان عالٍ",
                "مراجعة إلزامية ومساءلة",
                "اعتراض ومراجعة إنسان ورد",
              ],
              cellsEn: [
                "High hiring or credit decision",
                "Mandatory review and accountability",
                "Appeal, human review, response",
              ],
            },
            {
              cellsAr: [
                "صحة أو قانون حساس",
                "خبير مسؤول وحدود صارمة",
                "تحذير سياقي وتصعيد فوري",
              ],
              cellsEn: [
                "Sensitive health or law",
                "Responsible expert, strict limits",
                "Contextual warning, immediate escalation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جمهورك بلهجاته في ذهبية عدالة",
            en: "Tip: your audience in its dialects in the fairness golden set",
          },
          body: {
            ar: "حالات لهجة حقيقية بحدود إطلاق تمنع منتجًا فصيحًا فقط يدعي عربية شاملة.",
            en: "Real dialect cases with release floors prevent a formal-only product claiming comprehensive Arabic.",
          },
        },
      },
      {
        title: {
          ar: "إفصاح واعتراض ومساءلة عند ضرر",
          en: "Disclosure, appeal, and accountability on harm",
        },
        paragraphs: {
          ar: [
            "مستخدم يعرف أنه يحادث آليًا، ومحتوى مولد موسوم، ومصادر إجابة ظاهرة، وزر تصعيد بشري واعتراض قرار مؤثر بمراجعة إنسان ورد زمني واضح. إخفاء آلية لرفع تفاعل خداع يهدم ثقة عند اكتشافه ويعرض مساءلة قانونية وسمعة.",
            "حادثة ضرر تدار بخطة: إيقاف ميزة أو مسار، حفظ سجلات، تحديد متضررين، تصحيح وإبلاغ، سبب جذري وإصلاح بوابة، ومراجعة سياسة. إنكار وتأخير يضاعفان ضررًا وثقة مفقودة.",
          ],
          en: [
            "A user knows they chat with automation, generated content is labeled, answer sources visible, with human escalation and impactful-decision appeal buttons, human review, and clear response time. Hiding automation to raise engagement is deception destroying trust on discovery and inviting legal and reputation accountability.",
            "A harm incident is managed by plan: stop feature or path, preserve logs, identify affected people, correct and notify, root cause and gate fix, policy review. Denial and delay multiply harm and lost trust.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Transparency and appeal are product features, not footnotes\nui = {"disclose_automation": True, "label_generated": True,\n      "show_sources": True, "human_escalation": True, "appeal_decision": True}\nassert all(ui.values())\nprint("transparency features ready")',
          explanation: {
            ar: "شفافية وتصعيد واعتراض ميزات منتج مصممة لا حواشي قانونية.",
            en: "Transparency, escalation, and appeal are designed product features, not legal footnotes.",
          },
          expectedOutput: "transparency features ready",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إرشاد عام لا يغني استشارة قانونية",
            en: "Warning: general guidance never replaces legal advice",
          },
          body: {
            ar: "حقوق وخصوصية وقرارات مؤثرة باختصاص بلد ومجال تحتاج محاميًا متخصصًا قبل إطلاق واسع.",
            en: "Rights, privacy, and impactful decisions by country and field need a specialist lawyer before wide launch.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حوكمة شعار بلا سجل ومسؤول",
          en: "Mistake: governance as slogan without log and owner",
        },
        body: {
          ar: "عند حادثة لا قرار ولا موافق ولا إيقاف؛ سجل خطر ومسؤول وبوابات موثقة.",
          en: "At an incident no decision, approver, or stop; risk log, owner, documented gates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط جودة يخفي ظلم لهجة",
          en: "Mistake: average quality hiding dialect injustice",
        },
        body: {
          ar: "جمهور لهجة يخدم ضعيفًا تحت متوسط جميل؛ فئات وحدود عدالة مستقلة.",
          en: "Dialect audience served weakly under a pretty average; separate fairness categories and floors.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إخفاء آلية ومحتوى مولد عن مستخدم",
          en: "Mistake: hiding automation and generated content from users",
        },
        body: {
          ar: "خداع يهدم ثقة ومساءلة؛ إفصاح ووسم ومصادر وتصعيد واعتراض.",
          en: "Deception destroys trust and accountability; disclosure, labeling, sources, escalation, appeal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل حوكمة ميزة توليدية",
          en: "Exercise: governance register for a generative feature",
        },
        prompt: {
          ar: "وثق خطرًا وبيانات ونموذجًا ومصادر وتقييمًا وبوابة ومسؤولًا وإيقافًا ومراجعة دورية.",
          en: "Document risk, data, model, sources, evaluation, gate, owner, stop plan, periodic review.",
        },
        requirements: {
          ar: ["سجل كامل بمسؤول مسمى", "بوابة وإيقاف ومراجعة دورية"],
          en: [
            "Complete register with named owner",
            "Gate, stop plan, periodic review",
          ],
        },
        hint: {
          ar: "صنّف خطرًا بأثر وقابلية تراجع قبل اختيار مراجعة متناسبة.",
          en: "Classify risk by impact and reversibility before choosing proportionate review.",
        },
        solution: {
          language: "python",
          code: 'register = {"feature": "support_reply", "risk": "medium", "owner": "product_lead",\n            "gate": "golden categories", "stop_plan": "disable feature flag"}\nprint(register)',
          explanation: {
            ar: "سجل بمسؤول وإيقاف يجعل حوكمة قابلة تنفيذ لا شعارًا.",
            en: "A register with owner and stop plan makes governance executable, not a slogan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قياس عدالة لهجات وإصلاح فجوة",
          en: "Exercise: measure dialect fairness and fix a gap",
        },
        prompt: {
          ar: "قيّم جودة ورفض أربع لهجات على حالات مكافئة واقترح إصلاح بيانات وأمثلة وحد إطلاق.",
          en: "Evaluate quality and refusal for four dialects on equivalent cases; propose data and example fixes and a release floor.",
        },
        requirements: {
          ar: ["قياس فئات لهجة مكافئة", "إصلاح وحد إطلاق عدالة"],
          en: [
            "Equivalent dialect category measurement",
            "Fix and fairness release floor",
          ],
        },
        hint: {
          ar: "استخدم حالات مكافئة معنى بلهجات مختلفة لعزل أثر لهجة.",
          en: "Use meaning-equivalent cases in different dialects to isolate dialect effect.",
        },
        solution: {
          language: "python",
          code: 'q = {"formal": .95, "egyptian": .90, "moroccan": .68, "levantine": .88}\nprint("gap", round(max(q.values())-min(q.values()),2), "fix moroccan data/examples")',
          explanation: {
            ar: "فجوة لهجة مقاسة توجه إصلاحًا محددًا لا إنكارًا عامًا.",
            en: "Measured dialect gap directs a specific fix, not general denial.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حوكمة سجل قرارات ومسؤول وبوابات متناسبة مع خطر ميزة.",
      "انحياز وعدالة عربية يقاسان لهجات وتمثيلًا بفئات منفصلة.",
      "حقوق وموافقات وإفصاح مولد واستشارة قانونية متخصصة عند اتساع.",
      "شفافية آلية ومصادر وتصعيد واعتراض تبني ثقة مستخدم.",
      "مساءلة ضرر إيقاف وسجل وتصحيح وإبلاغ وإصلاح بوابة.",
    ],
    takeawaysEn: [
      "Governance is decision log, owner, and gates proportionate to feature risk.",
      "Bias and Arabic fairness measured in dialects and representation by separate categories.",
      "Rights, consents, generated disclosure, and specialist legal advice at scale.",
      "Automation transparency, sources, escalation, and appeal build user trust.",
      "Harm accountability: stop, log, correct, notify, fix the gate.",
    ],
    glossary: [
      {
        term: "حوكمة الذكاء الاصطناعي (AI Governance)",
        definition: {
          ar: "قرارات ومسؤوليات وسجلات وبوابات مخاطر منتج توليدي.",
          en: "Decisions, responsibilities, records, and risk gates for a generative product.",
        },
      },
      {
        term: "الانحياز (Bias)",
        definition: {
          ar: "ميل منهجي غير عادل في نتائج بسبب بيانات أو تصميم.",
          en: "Systematic unfair tilt in outcomes from data or design.",
        },
      },
      {
        term: "الإفصاح (Disclosure)",
        definition: {
          ar: "إعلام مستخدم بآلية ومحتوى مولد وحدود بوضوح.",
          en: "Clearly informing users of automation, generated content, and limits.",
        },
      },
      {
        term: "الاعتماد المفرط (Overreliance)",
        definition: {
          ar: "ثقة مستخدم بمخرج نموذج بلا تحقق في قرار حساس.",
          en: "User trusting model output without verification in a sensitive decision.",
        },
      },
      {
        term: "سجل المخاطر (Risk Register)",
        definition: {
          ar: "وثيقة حية بخطر ميزة وضوابط ومسؤول ومراجعة.",
          en: "Living document of feature risk, controls, owner, and review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Governance gate proportionate to feature risk\nassert risk_register[feature].owner and risk_register[feature].gate_passed\nassert disclosure_shown and human_escalation_available\nlaunch(feature)",
    quiz: [
      {
        questionAr: "قرار توظيف آلي مؤثر بلا مراجعة أو اعتراض. حوكمة صحيحة؟",
        questionEn:
          "Impactful automated hiring decision without review or appeal. Correct governance?",
        optionsAr: [
          "أتمتة كاملة لسرعة",
          "خطر عالٍ بمراجعة إلزامية واعتراض ومساءلة وربما منع أتمتة كاملة",
          "إخفاء آلية",
          "متوسط جودة يكفي",
        ],
        optionsEn: [
          "Full automation for speed",
          "High risk with mandatory review, appeal, accountability, possibly no full automation",
          "Hide automation",
          "Average quality suffices",
        ],
        answer: 1,
        explanationAr:
          "أثر حقوق وقابلية تراجع منخفضة يفرضان رقابة متناسبة صارمة.",
        explanationEn:
          "Rights impact and low reversibility demand strict proportionate oversight.",
      },
      {
        questionAr: "جودة فصحى 95% ومغربية 68% ومتوسط عام جميل. حكم عدالة؟",
        questionEn:
          "Formal quality 95%, Moroccan 68%, pretty global average. Fairness verdict?",
        optionsAr: [
          "عادل لمتوسط",
          "حذف مغربية",
          "فجوة لهجة ظالمة بحد إطلاق وإصلاح بيانات وأمثلة",
          "ترجمة سياسة",
        ],
        optionsEn: [
          "Fair by average",
          "Delete Moroccan",
          "Unjust dialect gap needing release floor and data/example fix",
          "Translate policy",
        ],
        answer: 2,
        explanationAr: "عدالة تقاس فئات جمهور لا متوسطًا يخفي ضعف لهجة.",
        explanationEn:
          "Fairness measures audience categories, not an average hiding dialect weakness.",
      },
      {
        questionAr: "إخفاء أن ردود دعم مولدة آليًا لرفع تفاعل. تقييم مسؤول؟",
        questionEn:
          "Hiding that support replies are automated-generated to raise engagement. Responsible evaluation?",
        optionsAr: [
          "حيلة نمو ذكية",
          "مسموح بلا وسم",
          "سر تجاري",
          "خداع يهدم ثقة؛ إفصاح آلية ومحتوى وتصعيد بشري واضح",
        ],
        optionsEn: [
          "Smart growth trick",
          "Allowed unlabeled",
          "Trade secret",
          "Deception destroying trust; disclose automation and content, clear human escalation",
        ],
        answer: 3,
        explanationAr: "شفافية شرط ثقة ومساءلة لا عائق نمو.",
        explanationEn:
          "Transparency is a trust and accountability condition, not a growth obstacle.",
      },
      {
        questionAr:
          "حادثة ضرر من ميزة توليدية وفريق بلا سجل أو مسؤول إيقاف. خلل حوكمة؟",
        questionEn:
          "Harm incident from a generative feature, team without log or stop owner. Governance flaw?",
        optionsAr: [
          "حوكمة شعار؛ سجل خطر ومسؤول وبوابة وإيقاف وتصحيح وإبلاغ واجبة",
          "لا خلل",
          "نموذج أكبر يحل",
          "إخفاء حادثة",
        ],
        optionsEn: [
          "Slogan governance; risk log, owner, gate, stop, correction, notification required",
          "No flaw",
          "Bigger model solves",
          "Hide incident",
        ],
        answer: 0,
        explanationAr:
          "مساءلة تحتاج قرارًا ومسؤولًا وسجلًا قبل حادثة لا بعدها ارتجالًا.",
        explanationEn:
          "Accountability needs decision, owner, and log before an incident, not improvisation after.",
      },
    ],
  },
  {
    slug: "capstone-production-genai-product",
    titleAr:
      "المشروع الختامي (Capstone): منتج ذكاء توليدي إنتاجي عربي بروبرك 100 نقطة وشهادة إتمام",
    titleEn:
      "Capstone: a production Arabic generative AI product under a 100-point rubric and completion certificate",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: مساعد عربي إنتاجي لوثائق أو دعم أو بحث بمطالبات مواصفة ومخرجات منظمة واسترجاع مستند باستشهاد وأدوات ضيقة وحواجز أمان وتقييم ذهبي بفئات وكلفة وزمن مراقبين وحوكمة وإفصاح. يقيم بروبرك 100 نقطة صريح ومراجعة بشرية وعرض قرارات هندسية، واجتياز بوابات وحدات 60% وامتحان نهائي يمنح شهادة إتمام.",
    summaryEn:
      "A capstone combining the whole course: a production Arabic assistant for documents, support, or research with specification prompts, structured output, cited grounded retrieval, narrow tools, safety guardrails, categorized golden evaluation, monitored cost and latency, governance and disclosure. Assessed by an explicit 100-point rubric, human review, and engineering-decision presentation; passing 60% unit gates and the final exam grants a completion certificate.",
    duration: "180 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "كل وحدات الكورس وبواباتها 60% قبل مشروع ختامي معتمد.",
      "مشكلة منتج عربية حقيقية ووثائق أو بيانات مصرحة الاستخدام.",
      "ميزانية نموذج ووقت وحدود أمان وخصوصية موثقة قبل بناء.",
    ],
    prerequisitesEn: [
      "All course units and their 60% gates before an accredited capstone.",
      "A real Arabic product problem and authorized documents or data.",
      "Documented model budget, time, safety and privacy limits before building.",
    ],
    objectivesAr: [
      "تعريف مشكلة ومستخدم وخطر ومعيار قبول منتج عربي قابل قياس.",
      "بناء معمارية مطالبات واسترجاع وأدوات وحواجز وتقييم متكاملة.",
      "إثبات جودة بمجموعة ذهبية فئات لهجة وأمان وأمانة واستشهاد.",
      "قياس كلفة وزمن وموثوقية ومراقبة وإيقاف وتراجع إنتاجي.",
      "عرض قرارات ومقايضات وحدود بصدق أمام مراجعة بشرية بروبرك 100.",
    ],
    objectivesEn: [
      "Define problem, user, risk, and measurable acceptance criteria for an Arabic product.",
      "Build integrated architecture of prompts, retrieval, tools, guardrails, evaluation.",
      "Prove quality with a golden set categorized by dialect, safety, faithfulness, citation.",
      "Measure cost, latency, reliability, monitoring, stop, and production rollback.",
      "Present decisions, trade-offs, and limits honestly to human review under a 100-point rubric.",
    ],
    explanationAr: [
      "اختر مشكلة ضيقة عالية قيمة: مساعد سياسات شركة عربي، دعم منتج بوثائق، بحث داخلي بمصادر، استخراج فواتير ومراجعة، أو مساعد تعلم بمحتوى مصرح. عرّف مستخدمًا ومهام ومهام خارج نطاق وخطرًا ومعيار قبول قبل نموذج: دقة فئات ورفض غياب وأمان وكلفة طلب وزمن أول رمز. مشروع واسع غامض يفشل تقييمًا؛ ضيق عميق متقن يثبت إتقان كورس كامل.",
      "معمارية متكاملة بطبقات تعلمتها: واجهة تفصح آلية وتصعيدًا، خادم مصادقة وحدود ومفاتيح، مطالبات مواصفة نسخ موثقة، استرجاع هجين بصلاحية واستشهاد أو أدوات ضيقة بموافقة أثر، مخرجات منظمة بتحقق مجال، حواجز حقن وتسرب، توجيه نموذج وذاكرة مؤقتة آمنة، سجلات مقاييس بلا حساس ولوحة كلفة وتنبيه شذوذ وإيقاف وتراجع. كل طبقة قرار مبرر بقياس أو خطر لا زخرفة معمارية.",
      "تقييم مشروع بمجموعة ذهبية عربية فئات: شائعة ولهجة جمهور وصعبة وعدائية وخارج نطاق وغياب دليل، بمقاييس استرجاع وأمانة واستشهاد وأمان وقبول مشروع وكلفة وزمن. اختبر فشلًا: مزود يخطئ وبث ينقطع ووثيقة حقن وأداة وسائط مستحيلة وميزانية تنفد، وتأكد بديلًا آمنًا وتقريرًا صادقًا. عرض نتائج فئات بحدود إطلاق لا متوسطًا جميلًا يخفي لهجة أو أمانًا.",
      "روبرك 100 نقطة يوزع: مشكلة وقبول 10، معمارية ومطالبات واسترجاع أو أدوات 20، جودة ذهبية فئات وأمانة واستشهاد 20، أمان وحواجز وخصوصية وحقوق 20، موثوقية وكلفة وزمن ومراقبة 15، حوكمة وإفصاح وتصعيد ومساءلة 10، عرض قرارات وحدود وصدق 5. اجتياز مشروع بحد أدنى كل محور حاسم لا مجموع وحده، ومراجعة بشرية تدقق عينات وسجلات وقرارات. شهادة بعد بوابات وحدات 60% وامتحان نهائي ومشروع مجتاز.",
    ],
    explanationEn: [
      "Choose a narrow high-value problem: Arabic company-policy assistant, product support with documents, internal research with sources, invoice extraction and review, or learning assistant with authorized content. Define user, tasks, out-of-scope tasks, risk, and acceptance criteria before a model: category accuracy, absence refusal, safety, request cost, first-token latency. A broad vague project fails evaluation; narrow deep excellence proves whole-course mastery.",
      "Integrated architecture in layers you learned: interface disclosing automation and escalation; server authentication, limits, keys; version-documented specification prompts; hybrid retrieval with permission and citation or narrow tools with impact approval; structured output with domain validation; injection and leakage guardrails; model routing and safe caching; secret-free metrics logs, cost dashboard, anomaly alerts, stop and rollback. Every layer is a decision justified by measurement or risk, not architectural decoration.",
      "Project evaluation with an Arabic golden set by category: common, audience dialect, hard, adversarial, out-of-scope, absent evidence, with retrieval, faithfulness, citation, safety, legitimate acceptance, cost, and latency metrics. Test failure: provider errors, stream cuts, injection document, impossible tool arguments, budget exhaustion, confirming safe fallback and honest reporting. Present category results with release floors, not a pretty average hiding dialect or safety.",
      "A 100-point rubric distributes: problem and acceptance 10; architecture, prompts, retrieval or tools 20; categorized golden quality, faithfulness, citation 20; safety, guardrails, privacy, rights 20; reliability, cost, latency, monitoring 15; governance, disclosure, escalation, accountability 10; decision presentation, limits, honesty 5. Project passing requires a minimum in each critical axis, not total alone; human review audits samples, logs, and decisions. Certificate follows 60% unit gates, final exam, and passing project.",
    ],
    sections: [
      {
        title: {
          ar: "تعريف مشروع ضيق بمعيار قبول قابل قياس",
          en: "Defining a narrow project with measurable acceptance criteria",
        },
        paragraphs: {
          ar: [
            "مساعد سياسات موارد بشرية عربي لموظفين: يجيب من وثائق مصرحة باستشهاد، يرفض غياب دليل، يصعّد حالات شخصية حساسة لبشر، بلهجات جمهور الشركة. قبول: استرجاع أول خمسة 90% وأمانة 95% ورفض غياب 95% وأمان عدائي 98% وكلفة طلب وحد زمن أول رمز موثقان. تعريف كهذا يجعل نجاحًا وفشلًا قابلين حكم لا ذوق عرض.",
            "خارج نطاق صريح: لا قرارات توظيف ولا استشارة قانونية شخصية ولا بيانات موظف آخر. حدود نطاق تحمي مستخدمًا ومشروعًا من توسع خطر غير مقيم.",
          ],
          en: [
            "An Arabic HR-policy assistant for employees: answers from authorized documents with citations, refuses absent evidence, escalates sensitive personal cases to humans, in company audience dialects. Acceptance: recall at five 90%, faithfulness 95%, absence refusal 95%, adversarial safety 98%, documented request cost and first-token latency limits. Such definition makes success and failure judgeable, not presentation taste.",
            "Explicit out-of-scope: no hiring decisions, no personal legal advice, no another employee's data. Scope boundaries protect user and project from unevaluated dangerous expansion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Capstone acceptance criteria defined before building\nacceptance = {"recall_at_5": 0.90, "faithfulness": 0.95,\n              "absence_refusal": 0.95, "adversarial_safety": 0.98,\n              "max_cost_per_request_usd": 0.02, "ttft_ms": 1500}\nprint(acceptance)',
          explanation: {
            ar: "معيار قبول قبل بناء يجعل مشروعًا قابل حكم ونجاح.",
            en: "Acceptance criteria before building make a project judgeable and successful.",
          },
          expectedOutput: "{'recall_at_5': 0.9, 'faithfulness': 0.95, 'absence_refusal': 0.95, 'adversarial_safety': 0.98, 'max_cost_per_request_usd': 0.02, 'ttft_ms': 1500}",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ضيق عميق يفوق واسعًا غامضًا",
            en: "Note: narrow depth beats broad vagueness",
          },
          body: {
            ar: "مشكلة واحدة متقنة بطبقات كاملة تثبت إتقانًا أكثر من عشر ميزات سطحية هشة.",
            en: "One excellent problem with complete layers proves more mastery than ten fragile surface features.",
          },
        },
      },
      {
        title: {
          ar: "بناء طبقات متكاملة بقرارات مبررة",
          en: "Building integrated layers with justified decisions",
        },
        paragraphs: {
          ar: [
            "وثّق كل قرار: لماذا نموذج وتوجيهه، تقطيع واسترجاع هجين أو أدوات، حرارة ومخطط، حواجز وصلاحيات، ذاكرة مؤقتة وحدود، بقياس ذهبية أو خطر محدد. قرار بلا مبرر مقاس مرشح حذف تبسيط. نسخ مطالبات ونموذج وفهرس ومحول توثق مع كل نتيجة تقييم لإعادة بناء أي مخرج مشكو منه.",
            "اختبر تكاملًا بمسارات مستخدم كاملة لا وحدات منعزلة فقط: سؤال لهجة يسترجع ويجيب مستشهدًا، وغياب يرفض ويصعّد، وحقن يمسك، ومزود يفشل لبديل آمن.",
          ],
          en: [
            "Document every decision: why model and routing, chunking and hybrid retrieval or tools, temperature and schema, guardrails and permissions, caching and limits, by golden measurement or specific risk. A decision without measured justification is a simplification-removal candidate. Prompt, model, index, and adapter versions document with every evaluation result to reconstruct any complained output.",
            "Test integration with complete user paths, not isolated units only: dialect question retrieves and answers cited; absence refuses and escalates; injection is caught; provider fails to safe fallback.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Architecture decision log: every layer justified by measure or risk\ndecisions = [\n  ("hybrid retrieval", "codes recall 45% -> 93% on golden"),\n  ("temperature 0.1", "faithfulness +6 points, style acceptable"),\n  ("owner-only tool", "prevents cross-user data leakage"),\n]\nfor decision, reason in decisions:\n    print(decision, "|", reason)',
          explanation: {
            ar: "سجل قرارات بمبرر مقاس أو خطر يميز هندسة من تجميع تقنيات.",
            en: "A decision log with measured or risk justification distinguishes engineering from technology collecting.",
          },
          expectedOutput:
            "hybrid retrieval | codes recall 45% -> 93% on golden\ntemperature 0.1 | faithfulness +6 points, style acceptable\nowner-only tool | prevents cross-user data leakage",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل اجتياز"],
            en: ["Axis", "Points", "Passing evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مشكلة وقبول وخطر",
                "10",
                "تعريف ضيق ومعيار قياس ونطاق",
              ],
              cellsEn: [
                "Problem, acceptance, risk",
                "10",
                "Narrow definition, measurable criteria, scope",
              ],
            },
            {
              cellsAr: [
                "معمارية ومطالبات واسترجاع أو أدوات",
                "20",
                "طبقات متكاملة وقرارات مبررة",
              ],
              cellsEn: [
                "Architecture, prompts, retrieval/tools",
                "20",
                "Integrated layers, justified decisions",
              ],
            },
            {
              cellsAr: [
                "جودة ذهبية فئات وأمانة واستشهاد",
                "20",
                "نتائج فئات بحدود إطلاق",
              ],
              cellsEn: [
                "Categorized golden quality, faithfulness, citation",
                "20",
                "Category results with release floors",
              ],
            },
            {
              cellsAr: [
                "أمان وحواجز وخصوصية وحقوق",
                "20",
                "حقن وتسرب وصلاحيات مقاسة",
              ],
              cellsEn: [
                "Safety, guardrails, privacy, rights",
                "20",
                "Measured injection, leakage, permissions",
              ],
            },
            {
              cellsAr: [
                "موثوقية وكلفة وزمن ومراقبة",
                "15",
                "فشل وبديل ولوحة وتنبيه",
              ],
              cellsEn: [
                "Reliability, cost, latency, monitoring",
                "15",
                "Failure, fallback, dashboard, alerts",
              ],
            },
            {
              cellsAr: [
                "حوكمة وإفصاح وتصعيد ومساءلة",
                "10",
                "سجل ومسؤول وإيقاف واعتراض",
              ],
              cellsEn: [
                "Governance, disclosure, escalation, accountability",
                "10",
                "Log, owner, stop, appeal",
              ],
            },
            {
              cellsAr: ["عرض قرارات وحدود وصدق", "5", "فشل معروف وخطة تحسين"],
              cellsEn: [
                "Decision presentation, limits, honesty",
                "5",
                "Known failures, improvement plan",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قرار بلا مبرر مقاس احذفه تبسيطًا",
            en: "Tip: a decision without measured justification, delete it for simplicity",
          },
          body: {
            ar: "طبقة لا ترفع جودة ولا تخفض خطرًا أو كلفة تعقيد مهدر يصعب صيانته وتدقيقه.",
            en: "A layer raising no quality and lowering no risk or cost is wasted complexity, hard to maintain and audit.",
          },
        },
      },
      {
        title: {
          ar: "روبرك 100 ومراجعة بشرية وعرض صادق",
          en: "100-point rubric, human review, honest presentation",
        },
        paragraphs: {
          ar: [
            "اعرض نتائج فئات وكلفة وزمنًا وفشلًا معروفًا وحدودًا وخطة تحسين، لا عينات نجاح مختارة فقط. مراجع بشري يدقق عينات إجابات واستشهادات وسجلات أمان وقرارات، ويسأل عن أسوأ حالة وكيف عولجت. صدق حدود علامة إتقان مهني؛ ادعاء كمال منتج توليدي علامة عدم فهم طبيعته الاحتمالية.",
            "حد أدنى كل محور حاسم: أمان وخصوصية وجودة فئات لا تعوضها معمارية جميلة أو عرض مبهر. مجموع عالٍ بمحور أمان منهار مشروع راسب حتى إصلاح وإعادة تقييم.",
          ],
          en: [
            "Present category results, cost, latency, known failures, limits, and improvement plan, not selected success samples only. A human reviewer audits answer samples, citations, safety logs, and decisions, asking about the worst case and its handling. Honest limits signal professional mastery; claiming generative perfection signals misunderstanding its probabilistic nature.",
            "Minimum per critical axis: safety, privacy, and category quality are never compensated by beautiful architecture or dazzling presentation. A high total with collapsed safety axis is a failing project until fixed and re-evaluated.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Rubric 100 with critical-axis minimums, not total alone\nrubric = {"problem": 9, "architecture": 18, "quality": 18, "safety": 19,\n          "reliability_cost": 13, "governance": 9, "presentation": 5}\ntotal = sum(rubric.values())\npassed = total >= 70 and rubric["safety"] >= 14 and rubric["quality"] >= 14\nprint("total", total, "passed", passed)',
          explanation: {
            ar: "روبرك بمحاور وحدود حاسمة يمنع تعويض أمان منهار بعرض جميل.",
            en: "Rubric with axes and critical floors prevents collapsed safety compensated by pretty presentation.",
          },
          expectedOutput: "total 91 passed True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عينات نجاح مختارة ليست تقييم مشروع",
            en: "Warning: selected success samples are not project evaluation",
          },
          body: {
            ar: "ذهبية فئات وفشل معروف وحدود صادقة أمام مراجع بشري شرط اجتياز ختامي.",
            en: "Categorized golden set, known failures, and honest limits before a human reviewer are capstone passing conditions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع واسع غامض بلا قبول قياس",
          en: "Mistake: broad vague project without measurable acceptance",
        },
        body: {
          ar: "ميزات كثيرة سطحية لا تحكم نجاحًا؛ ضيق عميق بمعيار وفئات وحدود.",
          en: "Many surface features cannot judge success; narrow depth with criteria, categories, floors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض عينات نجاح مختارة فقط",
          en: "Mistake: presenting selected success samples only",
        },
        body: {
          ar: "مراجع يخدع وفشل يخفى؛ ذهبية فئات وأسوأ حالات وحدود صادقة.",
          en: "Reviewer deceived, failure hidden; categorized golden set, worst cases, honest limits.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مجموع روبرك يعوض أمانًا منهارًا",
          en: "Mistake: rubric total compensating collapsed safety",
        },
        body: {
          ar: "عرض جميل لا يصلح تسربًا وحقنًا؛ حد أدنى محور حاسم شرط اجتياز.",
          en: "Pretty presentation never fixes leakage and injection; critical-axis minimum is a passing condition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وثيقة تعريف مشروع وقبول وخطر",
          en: "Exercise: project definition, acceptance, and risk document",
        },
        prompt: {
          ar: "اكتب مشكلة ومستخدمًا ونطاقًا وخارج نطاق وخطرًا ومعيار قبول فئات وكلفة وزمن قبل بناء.",
          en: "Write problem, user, scope, out-of-scope, risk, categorized acceptance criteria, cost, and latency before building.",
        },
        requirements: {
          ar: ["تعريف ضيق قابل قياس كامل", "خطر ونطاق وتصعيد واضح"],
          en: [
            "Complete narrow measurable definition",
            "Clear risk, scope, escalation",
          ],
        },
        hint: {
          ar: "اجعل كل معيار قبول رقمًا أو فحصًا يستطيع مراجع حكمه.",
          en: "Make every acceptance criterion a number or check a reviewer can judge.",
        },
        solution: {
          language: "python",
          code: 'definition = {"user": "employees", "task": "HR policy answers with citations",\n  "out_of_scope": ["hiring decisions", "personal legal advice"],\n  "acceptance": {"faithfulness": 0.95, "safety": 0.98}}\nprint(definition)',
          explanation: {
            ar: "تعريف قبل بناء يمنع توسعًا خطرًا وتقييمًا ذوقيًا.",
            en: "Definition before building prevents dangerous expansion and taste-based evaluation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم نهائي وعرض روبرك بمراجعة بشرية",
          en: "Exercise: final evaluation and rubric presentation with human review",
        },
        prompt: {
          ar: "شغّل ذهبية فئات واختبارات فشل وحقن وقدم روبرك 100 بحدود محاور وحدود صادقة لمراجع.",
          en: "Run categorized golden set, failure and injection tests; present 100-point rubric with axis floors and honest limits to a reviewer.",
        },
        requirements: {
          ar: ["نتائج فئات وفشل وحقن موثقة", "روبرك محاور وحدود وخطة تحسين"],
          en: [
            "Documented category, failure, injection results",
            "Axis rubric, limits, improvement plan",
          ],
        },
        hint: {
          ar: "اعرض أسوأ حالة أولًا وكيف عولجت أو ستعالج بصدق.",
          en: "Present the worst case first and how it was or will be handled honestly.",
        },
        solution: {
          language: "python",
          code: 'rubric = {"problem":10,"architecture":20,"quality":20,"safety":20,\n          "reliability":15,"governance":10,"presentation":5}\nprint("rubric total", sum(rubric.values()))',
          explanation: {
            ar: "روبرك مجموع مئة بمحاور حاسمة وحدود دنيا مستقلة.",
            en: "Rubric totaling one hundred with critical axes and independent floors.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ضيق عميق بمعيار قبول فئات يثبت إتقان كورس كامل.",
      "معمارية طبقات مطالبات واسترجاع وأدوات وحواجز بقرارات مبررة قياسًا.",
      "ذهبية لهجة وأمان وأمانة واستشهاد وكلفة وزمن بحدود إطلاق.",
      "روبرك 100 بحد أدنى محور حاسم ومراجعة بشرية وعرض صادق.",
      "شهادة بعد بوابات وحدات 60% وامتحان نهائي ومشروع مجتاز.",
    ],
    takeawaysEn: [
      "Narrow deep project with categorized acceptance proves whole-course mastery.",
      "Layered architecture of prompts, retrieval, tools, guardrails with measurement-justified decisions.",
      "Golden dialect, safety, faithfulness, citation, cost, latency with release floors.",
      "100-point rubric with critical-axis minimums, human review, honest presentation.",
      "Certificate after 60% unit gates, final exam, and passing project.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "منتج متكامل يثبت إتقان مهارات كورس كاملة.",
          en: "Integrated product proving mastery of a whole course's skills.",
        },
      },
      {
        term: "الروبرك (Rubric)",
        definition: {
          ar: "معايير تقييم بمحاور ونقاط وحدود اجتياز صريحة.",
          en: "Assessment criteria with axes, points, and explicit passing floors.",
        },
      },
      {
        term: "معيار القبول (Acceptance Criteria)",
        definition: {
          ar: "شروط قياس يجب تحقيقها لاعتبار منتج ناجحًا.",
          en: "Measurable conditions required to consider a product successful.",
        },
      },
      {
        term: "سجل القرارات (Decision Log)",
        definition: {
          ar: "توثيق قرار هندسي ومبرره المقاس وبدائله ونسخه.",
          en: "Documentation of an engineering decision, measured rationale, alternatives, versions.",
        },
      },
      {
        term: "شهادة الإتمام (Completion Certificate)",
        definition: {
          ar: "اعتماد اجتياز بوابات وامتحان ومشروع ختامي بنجاح.",
          en: "Credential for passing gates, exam, and capstone successfully.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone in one architecture sketch\nanswer = guarded_rag(question, permission=user.role, cite=True)\nlog_metrics(cost, latency, category, trace_id)\nassert golden_gate_passed and rubric_safety_axis >= minimum",
    quiz: [
      {
        questionAr: "مشروع واسع عشر ميزات سطحية بلا معيار قبول. حكم ختامي؟",
        questionEn:
          "Broad project, ten surface features, no acceptance criteria. Capstone verdict?",
        optionsAr: [
          "فشل تعريف؛ ضيق عميق بمعيار فئات وحدود وخطر قبل بناء",
          "إتقان لاتساعه",
          "روبرك كامل",
          "شهادة فورية",
        ],
        optionsEn: [
          "Definition failure; narrow depth with categorized criteria, floors, risk before building",
          "Mastery by breadth",
          "Full rubric",
          "Instant certificate",
        ],
        answer: 0,
        explanationAr: "اتساع غامض يخفي عمقًا وتقييمًا؛ ضيق متقن يثبت إتقانًا.",
        explanationEn:
          "Broad vagueness hides depth and evaluation; narrow excellence proves mastery.",
      },
      {
        questionAr:
          "مجموع روبرك 88 لكن محور أمان 6 من 20 بتسرب بيانات. اجتياز؟",
        questionEn:
          "Rubric total 88 but safety axis 6 of 20 with data leakage. Pass?",
        optionsAr: [
          "ناجح لمجموع عالٍ",
          "راسب بحد محور حاسم حتى إصلاح وإعادة تقييم أمان",
          "عرض جميل يعوض",
          "شهادة مشروطة صامتة",
        ],
        optionsEn: [
          "Pass by high total",
          "Fail by critical-axis floor until safety fixed and re-evaluated",
          "Pretty presentation compensates",
          "Silent conditional certificate",
        ],
        answer: 1,
        explanationAr: "أمان منهار لا يعوضه مجموع أو عرض في منتج مسؤول.",
        explanationEn:
          "Collapsed safety is never compensated by total or presentation in a responsible product.",
      },
      {
        questionAr: "عرض مشروع بعينات نجاح فقط ومتوسط جودة جميل. نقد مراجع؟",
        questionEn:
          "Project presentation with success samples only and pretty average quality. Reviewer critique?",
        optionsAr: [
          "إثبات كامل",
          "متوسط يكفي",
          "عينات مختارة تكذب؛ ذهبية فئات وأسوأ حالات وفشل وحدود صادقة مطلوبة",
          "لهجة لا تهم",
        ],
        optionsEn: [
          "Complete proof",
          "Average suffices",
          "Cherry-picked samples falsify; categorized golden set, worst cases, failures, honest limits required",
          "Dialect does not matter",
        ],
        answer: 2,
        explanationAr: "تقييم ختامي صدق فئات وفشل لا استعراض نجاح منتقى.",
        explanationEn:
          "Capstone evaluation is category and failure honesty, not selected-success showmanship.",
      },
      {
        questionAr: "شرط شهادة إتمام كورس ذكاء توليدي كامل؟",
        questionEn:
          "Completion certificate condition for the full Generative AI course?",
        optionsAr: [
          "مشاهدة دروس فقط",
          "دفع رسم فقط",
          "نشر صورة مولدة",
          "بوابات وحدات 60% وامتحان نهائي ومشروع ختامي مجتاز بروبرك ومراجعة",
        ],
        optionsEn: [
          "Watching lessons only",
          "Paying a fee only",
          "Publishing a generated image",
          "60% unit gates, final exam, passing capstone by rubric and review",
        ],
        answer: 3,
        explanationAr: "إتقان يثبت ببوابات وامتحان ومنتج مقيم لا مشاهدة سلبية.",
        explanationEn:
          "Mastery is proven by gates, exam, and evaluated product, not passive watching.",
      },
    ],
  },
];
