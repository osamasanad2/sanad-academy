import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit3Part4Lessons: CourseLesson[] = [
  {
    slug: "capstone-end-to-end-modern-data-stack",
    titleAr: "المشروع الختامي: منظومة بيانات حديثة كاملة لمتجر نور (Capstone)",
    titleEn: "Capstone: A Complete Modern Data Stack for Noor Store",
    summaryAr:
      "مشروع تخرج يجمع الكورس كله: تصمم وتبني مفاهيميًا منظومة متجر نور من مصادر وإدخال ومستودع وdbt وجودة وBI وطبقة دلالية وتفعيل عكسي وحوكمة وتنسيق، وتسلّم معمارية وأرقام قبول وعرض قرار، بتقييم من 100 نقطة.",
    summaryEn:
      "A graduation project assembling the whole course: conceptually design and build Noor's stack from sources, ingestion, warehouse, dbt, quality, BI, semantic layer, reverse ETL, governance, and orchestration, delivering architecture, acceptance numbers, and a decision presentation, assessed out of 100 points.",
    duration: "180 دقيقة",
    source: "https://docs.getdbt.com/docs/introduction",
    prerequisitesAr: [
      "الكورس كاملًا بوحداته الثلاث ومشروعي وحدتين.",
      "قدرة عرض قرارات معمارية وأرقام قبول لجمهور أعمال وتقنية.",
    ],
    prerequisitesEn: [
      "The complete course with three units and two unit projects.",
      "Ability to present architecture decisions and acceptance numbers to business and technical audiences.",
    ],
    objectivesAr: [
      "تصميم معمارية منظومة كاملة بطبقات وأدوات وبدائل مبررة.",
      "إثبات أرقام قبول حرفية من خام إلى مقياس إلى جمهور.",
      "تغطية جودة وحوكمة كلفة وأمن وخصوصية وتنسيق ليلي.",
      "عرض قرار أعمال واحد تقوده منظومتك بقياس أثر.",
      "تسليم وثائق تشغيل ومالكين وحداثة وخطط فشل وتراجع.",
    ],
    objectivesEn: [
      "Design complete stack architecture with layers, tools, justified alternatives.",
      "Prove literal acceptance numbers from raw to metric to audience.",
      "Cover quality, cost/security/privacy governance, nightly orchestration.",
      "Present one business decision your stack drives with impact measurement.",
      "Deliver operations docs, owners, freshness, failure and rollback plans.",
    ],
    explanationAr: [
      "مشروع ختامي ليس تجميع واجبات بل إثبات مهنة: منظومة بيانات حديثة كاملة لمتجر نور من سؤال أعمال إلى فعل عميل، بأرقام تستطيع الدفاع عنها صفًا صفًا. سيناريوك: متجر ينمو بمصادر متجر وإعلانات ودفع، إدارة تريد إيرادًا موثوقًا يوميًا، تسويق يريد جماهير قيمة وخطر مغادرة بموافقة، ومالية تريد كلفة محكومة، وخصوصية تريد حذف عميل منفذًا. تسليمك معمارية طبقات بأدوات مختارة وبدائل مرفوضة، نماذج dbt بطبقات واختبارات ولقطات وتزايدي، جودة ومراقبة، لوحات وطبقة دلالية، تفعيل عكسي مقاس، حوكمة كلفة وأمن وخصوصية، تنسيق ليلي باتفاقية حداثة، وسير عمل Git وCI. كل طبقة بمالك وحداثة وفحص قبول وفشل متوقع ورد عليه.",
      "أرقام قبولك توقيع مصداقية لا زخرفة عرض: خام طلبات ستة لخمسة مميزة، تنظيف خمسة، حقائق مكتملة ثلاثة بإيراد 400 ومتوسط 133.33، إيراد يومي 200 و200، إيراد مدينة دبي 200 وقاهرة 120 ورياض 80، قيمة عملاء متطابقة مجموع، جمهور قيمة عالية عميل 12 بموافقة، اختبارات عقد وجودة أصفار معروفة، إعادة بناء ومزامنة مستقرة بلا مضاعفة. عرضك يمشي برقم واحد — إيراد 400 — من صف خام إلى لوحة إلى جمهور تفعيل، فيرى مقيّم نسبًا كاملًا لا شعارات طبقات. انحراف رقم بلا تفسير مقاس يوقف تسليمًا مهما بهر عرضك بصريًا.",
      "تقييم من 100 نقطة: معمارية واختيار أدوات وبدائل 20، إدخال ومستودع وعقود 15، dbt نمذجة واختبارات ولقطات وتزايدي 25، جودة ومراقبة وحوكمة كلفة وأمن وخصوصية 15، BI وطبقة دلالية وتفعيل مقاس 15، تنسيق وGit/CI وتوثيق وعرض قرار 10. نقص معلن بخطة سد يكسب احترامًا مهنيًا؛ كمال مدعى ينكشف بسؤال نسب أو حذف أو فشل ليلي يخسر ثقة تقييم كاملة. بعد مشروعك تستطيع دخول فريق بيانات حقيقي بفهم منظومة لا حفظ أدوات: كل طبقة سؤالها ومالكها وفحصها وكلفتها ومخاطرتها، وكل رقم له تعريف ونسب وحداثة ومسؤول.",
      "نصيحة عرض أخيرة: ابدأ بسؤال أعمال وقرار، ثم امشِ معمارية من مصدر إلى فعل، ثم أثبت أرقام قبول، ثم اذكر فشلًا متوقعًا وردك ونقصًا معروفًا وخطتك. ترتيب كهذا يقنع مديرًا ومهندسًا معًا لأنه يربط تقنية بقيمة وثقة ومخاطرة، وهو جوهر مهنة مهندس تحليلات وبيانات حديثة تعلمتها من الصفر.",
      "تذكر أن مشروعًا ختاميًا ناجحًا لا يعني منظومة بلا حدود؛ يعني حدودًا معروفة وموثقة ومراقبة ومالكين يتصرفون عند تجاوزها. هذه هي النضج المهني الذي يبحث عنه أي فريق يوظفك أو عميل يثق بمنظومتك.",
    ],
    explanationEn: [
      "The capstone is not homework aggregation but profession proof: a complete modern data stack for Noor from business question to customer action, with numbers you can defend row by row. Your scenario: a growing store with store, ads, and payment sources; management wanting trusted daily revenue; marketing wanting value and churn-risk audiences with consent; finance wanting governed cost; privacy wanting executable customer deletion. Your delivery: layered architecture with chosen tools and rejected alternatives, dbt models with layers/tests/snapshots/incremental, quality and monitoring, dashboards and semantic layer, measured reverse ETL, cost/security/privacy governance, nightly orchestration with freshness SLA, and Git/CI workflow. Every layer with owner, freshness, acceptance check, expected failure and response.",
      "Acceptance numbers are a credibility signature, not presentation decoration: raw orders six for five distinct, staging five, completed facts three with revenue 400 and AOV 133.33, daily revenue 200 and 200, city revenue Dubai 200, Cairo 120, Riyadh 80, customer values reconciling in sum, high-value audience customer 12 with consent, known-zero contract/quality tests, stable rebuild and sync without doubling. Your presentation walks one number — revenue 400 — from raw row to dashboard to activation audience, so an assessor sees full lineage, not layer logos. A number deviation without measured explanation stops delivery however visually dazzling your presentation.",
      "Assessment out of 100 points: architecture/tool choice/alternatives 20, ingestion/warehouse/contracts 15, dbt modelling/tests/snapshots/incremental 25, quality/monitoring and cost/security/privacy governance 15, BI/semantic layer/measured activation 15, orchestration/Git-CI/docs/decision presentation 10. A declared gap with closure plan earns professional respect; claimed perfection collapsing at a lineage, deletion, or night-failure question loses full assessment trust. After your project you can enter a real data team understanding a stack, not memorizing tools: every layer its question, owner, check, cost, and risk; every number its definition, lineage, freshness, and responsible person.",
      "Final presentation advice: start with a business question and decision, walk architecture source-to-action, prove acceptance numbers, then state an expected failure with your response and a known gap with your plan. This order convinces manager and engineer together because it binds technology to value, trust, and risk — the essence of the modern analytics/data engineering profession you learned from zero.",
      "Remember a successful capstone does not mean a stack without limits; it means known, documented, monitored limits with owners acting when they are crossed. That is the professional maturity any hiring team or trusting client seeks in your stack.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — معمارية منظومة نور في خريطة واحدة",
          en: "From zero: an easy example first — Noor stack architecture in one map",
        },
        paragraphs: {
          ar: [
            "ابدأ بخريطة معمارية واحدة من مصادر إلى فعل: متجر وإعلانات ودفع بإدخال مبرر لكل مصدر، مستودع مختار بمعايير، dbt بطبقات واختبارات ولقطات وتزايدي، جودة ومراقبة، BI وطبقة دلالية، تفعيل عكسي مقاس، يحرس الكل تنسيق ليلي وحوكمة وGit/CI. كل سهم اعتماد وكل صندوق مالك وحداثة وفحص؛ خريطة بلا مالكين رسم جميل لا معمارية تشغيل.",
            "اذكر بديلًا مرفوضًا وسبب رفضه لكل اختيار كبير: أداة إدخال ومستودع ومنسق وBI وتفعيل. مقيّم يبحث عن تفكير حالة بمعايير حجم ومهارات وكلفة وحوكمة، لا قائمة أدوات رائجة منسوخة من مؤتمر.",
          ],
          en: [
            "Start with one architecture map source-to-action: store, ads, and payments with justified ingestion per source, warehouse chosen by criteria, dbt with layers/tests/snapshots/incremental, quality and monitoring, BI and semantic layer, measured reverse ETL, all guarded by nightly orchestration, governance, and Git/CI. Every arrow a dependency, every box an owner, freshness, and check; a map without owners is a pretty drawing, not operating architecture.",
            "Name a rejected alternative and rejection reason for each major choice: ingestion tool, warehouse, orchestrator, BI, activation. An assessor seeks case thinking by volume, skills, cost, and governance criteria, not a trendy tool list copied from a conference.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# معمارية منظومة نور الختامية (خريطة تسليم)\n# sources -> ingestion -> warehouse raw -> dbt staging/int/marts\n# marts -> semantic metrics -> BI dashboards\n# marts -> reverse ETL audiences -> CRM/email (consent gate)\n# guardrails: quality/monitoring, cost/security/privacy,\n#             nightly orchestration SLA, Git/PR/CI workflow",
          explanation: {
            ar: "خريطة بمسارين من أسواق: عرض قرار وتفعيل فعل، وحراس جودة وحوكمة وتنسيق وسير عمل حولهما. اكتمال مسارين هو فرق منظومة حديثة عن تقارير تقليدية.",
            en: "A map with two paths from marts: decision presentation and action activation, guarded by quality, governance, orchestration, and workflow. Both paths complete is the modern stack's difference from traditional reporting.",
          },
          expectedOutput:
            "capstone architecture: source -> mart -> BI + activation, guarded",
        },
      },
      {
        title: {
          ar: "سلم تقييم 100 نقطة بمعايير معلنة",
          en: "100-point assessment rubric with declared criteria",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك ذاتيًا قبل تسليم بسلم معلن وادعمه بأدلة: وثيقة معمارية وبدائل، عقود وفحوص إدخال، نماذج واختبارات، مراقبة وحوكمة، لوحات وتفعيل مقاس، تنسيق وتوثيق وعرض. درجة بلا دليل ادعاء؛ دليل بلا معيار انطباع. نقص معلن بخطة سد في بند لا يلغي قوة بنود أخرى إن عزل أثره ووثق.",
            "أسئلة مقيّم متوقعة حضّر إجاباتها بأدلة: تتبع إيراد 400 لصف خام، حذف عميل عبر طبقات، فشل إدخال ليلي ورد تنسيق، تغيير تعريف مقياس وإصداره وملئه، انحراف كلفة ومالكه، جمهور بلا موافقة كيف يمنع. إجابة واثقة بلا دليل رقم أو سجل أو وثيقة لا تقنع مهندسًا ولا مديرًا.",
          ],
          en: [
            "Self-assess before delivery against the declared rubric with evidence: architecture/alternatives document, ingestion contracts/checks, models/tests, monitoring/governance, dashboards/measured activation, orchestration/docs/presentation. A grade without evidence is a claim; evidence without criteria is impression. A declared gap with closure plan in one item does not cancel other items' strength if its impact is isolated and documented.",
            "Prepare evidence-backed answers to expected assessor questions: trace revenue 400 to a raw row, delete a customer across layers, night ingestion failure and orchestration response, metric-definition change with version and backfill, cost deviation and its owner, how a consentless audience is prevented. A confident answer without number, log, or document evidence convinces neither engineer nor manager.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: سلم تقييم المشروع الختامي من 100",
            en: "Decision table: Capstone assessment rubric out of 100",
          },
          headers: {
            ar: ["البند", "دليل تسليم", "نقاط"],
            en: ["Item", "Delivery evidence", "Points"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وأدوات وبدائل مبررة",
                "خريطة طبقات وقرارات وبدائل مرفوضة",
                "20",
              ],
              cellsEn: [
                "Architecture, tools, justified alternatives",
                "Layer map, decisions, rejected alternatives",
                "20",
              ],
            },
            {
              cellsAr: [
                "إدخال ومستودع وعقود وفحوص قبول",
                "جدول مصادر وعقود وأرقام خام حرفية",
                "15",
              ],
              cellsEn: [
                "Ingestion, warehouse, contracts, acceptance",
                "Source table, contracts, literal raw numbers",
                "15",
              ],
            },
            {
              cellsAr: [
                "dbt نمذجة واختبارات ولقطات وتزايدي",
                "هيكل طبقات وحبة واختبارات وإعادة مستقرة",
                "25",
              ],
              cellsEn: [
                "dbt modelling, tests, snapshots, incremental",
                "Layer structure, grain, tests, stable rebuild",
                "25",
              ],
            },
            {
              cellsAr: [
                "جودة ومراقبة وحوكمة كلفة وأمن وخصوصية",
                "إشارات وتنبيهات وخريطة حوكمة وحذف ممرّن",
                "15",
              ],
              cellsEn: [
                "Quality, monitoring, cost/security/privacy governance",
                "Signals, alerts, governance map, deletion drill",
                "15",
              ],
            },
            {
              cellsAr: [
                "BI وطبقة دلالية وتفعيل مقاس",
                "لوحات قرار وتعريفات وجمهور بموافقة ومقارنة",
                "15",
              ],
              cellsEn: [
                "BI, semantic layer, measured activation",
                "Decision dashboards, definitions, consented audience with holdout",
                "15",
              ],
            },
            {
              cellsAr: [
                "تنسيق وGit/CI وتوثيق وعرض قرار",
                "رسم ليلي واتفاقية حداثة وطلبات دمج وعرض",
                "10",
              ],
              cellsEn: [
                "Orchestration, Git/CI, docs, decision presentation",
                "Nightly graph, freshness SLA, pull requests, presentation",
                "10",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عرض رقم واحد من خام إلى فعل",
          en: "Presenting one number from raw to action",
        },
        paragraphs: {
          ar: [
            "عرضك الختامي يمشي إيراد 400: خام ستة صفوف بمكرر معروف، تنظيف خمسة، حقائق مكتملة ثلاثة، مقياس دلالي واحد، لوحة مدينة دبي 200 وقاهرة 120 ورياض 80، جمهور قيمة عالية عميل 12 بموافقة، وكل خطوة بمالك وفحص وحداثة. قصة رقم موثوق واحدة تقنع أكثر من عشرين شريحة شعارات أدوات، لأنها تثبت منظومة تعمل لا طبقات مرسومة.",
            "اختم بقرار أعمال وقياسه ونقص معروف وخطة سد وخطوة تالية واحدة. مشروع ختامي ناضج لا يدعي نهاية تعلم؛ يثبت أساسًا موثوقًا قابل نمو بمالكين وفحوص وحوكمة. بهذا تنهي كورس منظومة بيانات حديثة من صفر مطلق إلى مهندس يستطيع تصميم وبناء وتشغيل والدفاع عن أرقام شركة.",
          ],
          en: [
            "Your final presentation walks revenue 400: raw six rows with known duplicate, staging five, completed facts three, one semantic metric, city dashboard Dubai 200, Cairo 120, Riyadh 80, high-value audience customer 12 with consent, each step with owner, check, and freshness. One trusted-number story convinces more than twenty tool-logo slides because it proves a working stack, not drawn layers.",
            "Close with a business decision and its measurement, a known gap with closure plan, and one next step. A mature capstone does not claim learning's end; it proves a trusted, growable foundation with owners, checks, and governance. With this you finish the modern data stack course from absolute zero to an engineer who can design, build, operate, and defend a company's numbers.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- توقيع قبول ختامي: إيراد ومتوسط من حقائق مكتملة (محاكاة)\nWITH deduped AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id\n    ORDER BY _loaded_at DESC) AS rn FROM raw_orders)\nSELECT COUNT(*) AS orders, SUM(amount) AS revenue,\n       ROUND(AVG(amount),2) AS aov\nFROM deduped WHERE rn=1 AND status='completed';",
          explanation: {
            ar: "ثلاثة طلبات وإيراد 400 ومتوسط 133.33 توقيع أرقام يربط عرضك كله ببيانات مثال قابلة إعادة حساب يدويًا من أي مقيّم.",
            en: "Three orders, revenue 400, AOV 133.33 — a number signature tying your whole presentation to example data any assessor can recompute by hand.",
          },
          expectedOutput: "orders | revenue | aov\n3      | 400.0   | 133.33",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة ختامية: رقم بلا نسب ومالك وحداثة رأي",
            en: "Final rule: a number without lineage, owner, and freshness is an opinion",
          },
          body: {
            ar: "كل رقم في عرضك اسأل: تعريفه؟ نسبه لخام؟ مالكه؟ حداثته؟ فحصه؟ إجابات موثقة هي منتج منظومتك الحقيقي.",
            en: "For every number in your presentation ask: definition? lineage to raw? owner? freshness? check? Documented answers are your stack's real product.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض شعارات أدوات بلا قصة رقم",
          en: "Mistake: tool-logo presentation with no number story",
        },
        body: {
          ar: "طبقات مرسومة لا منظومة مثبتة. امشِ إيرادًا من خام إلى لوحة إلى جمهور.",
          en: "Drawn layers, not a proven stack. Walk revenue raw to dashboard to audience.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كمال مدعى ينكشف بسؤال حذف أو فشل",
          en: "Mistake: claimed perfection collapsing at deletion/failure question",
        },
        body: {
          ar: "ثقة تقييم تنهار. نقص معلن وخطة سد وتمرين فشل وحذف بأدلة.",
          en: "Assessment trust collapses. Declared gap, closure plan, failure/deletion drills with evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام قبول لا تطابق مثالًا معروفًا",
          en: "Mistake: acceptance numbers mismatching known example",
        },
        body: {
          ar: "خطأ منطق يوقف تسليمًا مهما بهر عرض. أعد حساب يدوي وأصلح قبل عرض.",
          en: "Logic error stops delivery however dazzling presentation. Hand-recompute and fix before presenting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين ختامي: وثيقة معمارية وقرارات",
          en: "Capstone exercise: architecture and decisions document",
        },
        prompt: {
          ar: "سلّم وثيقة معمارية منظومة كاملة بطبقات وأدوات وبدائل مرفوضة ومالكين وحداثة وفحوص قبول لكل طبقة.",
          en: "Deliver complete stack architecture document with layers, tools, rejected alternatives, owners, freshness, acceptance checks per layer.",
        },
        requirements: {
          ar: [
            "كل طبقة بمالك وفحص وبديل مرفوض.",
            "مسارا عرض وتفعيل من أسواق واضحان.",
          ],
          en: [
            "Every layer with owner, check, rejected alternative.",
            "Presentation and activation paths from marts clear.",
          ],
        },
        hint: {
          ar: "خريطة واحدة وقرارات مبررة بمعايير حالة لا شعارات.",
          en: "One map, decisions justified by case criteria, not logos.",
        },
        solution: {
          language: "bash",
          code: "cat > capstone-architecture.txt <<'EOF'\nsources store/ads/payments -> justified ingestion per source\nwarehouse chosen by volume/concurrency/environment + growth path\ndbt staging/int/marts + tests/snapshots/incremental lookback\nquality/monitoring + semantic metrics -> BI decision dashboards\nreverse ETL consented audiences + holdout measurement\nguardrails: governance map, nightly SLA, Git/PR/CI, owners\nEOF\ncat capstone-architecture.txt",
          explanation: {
            ar: "وثيقة معمارية ببدائل ومالكين وفحوص أساس تقييم 100 نقطة.",
            en: "Architecture document with alternatives, owners, checks is the 100-point assessment foundation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين ختامي: حزمة قبول وعرض قرار",
          en: "Capstone exercise: acceptance pack and decision presentation",
        },
        prompt: {
          ar: "سلّم حزمة قبول حرفية وعرض قرار أعمال واحد بقياس أثر ونقص معروف وخطة سد وخطوة تالية.",
          en: "Deliver literal acceptance pack and one business-decision presentation with impact measurement, known gap, closure plan, next step.",
        },
        requirements: {
          ar: [
            "أرقام قبول كاملة من خام إلى جمهور.",
            "قرار وقياس ونقص وخطة وخطوة تالية صريحة.",
          ],
          en: [
            "Complete acceptance numbers raw to audience.",
            "Decision, measurement, gap, plan, next step explicit.",
          ],
        },
        hint: {
          ar: "امشِ إيراد 400 قصة واحدة من صف خام إلى فعل عميل.",
          en: "Walk revenue 400 as one story from raw row to customer action.",
        },
        solution: {
          language: "bash",
          code: "cat > capstone-acceptance.txt <<'EOF'\nraw 6 rows/5 orders -> staging 5 -> facts 3 revenue 400 aov 133.33\ndaily 200,200 city Dubai200 Cairo120 Riyadh80 LTV reconciles\naudience high_value customer12 consent=true, holdout measured\ntests zeros known, rebuild/sync stable, freshness SLA met\ndecision + impact + known gap/closure + next step presented\nEOF\ncat capstone-acceptance.txt",
          explanation: {
            ar: "حزمة قبول وعرض قرار يثبتان منظومة تعمل لا طبقات مرسومة فقط.",
            en: "Acceptance pack and decision presentation prove a working stack, not merely drawn layers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منظومة كاملة من مصدر إلى قرار وفعل بمالك وفحص لكل طبقة.",
      "أرقام قبول حرفية ونسب رقم واحد توقيع مصداقية عرضك.",
      "جودة وحوكمة وتنسيق وGit/CI حراس ثقة لا إضافات لاحقة.",
      "تقييم 100 نقطة بمعايير معلنة وأدلة لا انطباعات عرض.",
      "رقم بتعريف ونسب ومالك وحداثة وفحص منتج منظومتك.",
    ],
    takeawaysEn: [
      "Complete stack source-to-decision-and-action with owner and check per layer.",
      "Literal acceptance numbers and one number's lineage sign presentation credibility.",
      "Quality, governance, orchestration, Git/CI are trust guards, not later additions.",
      "100-point assessment by declared criteria and evidence, not presentation impressions.",
      "A number with definition, lineage, owner, freshness, and check is your stack's product.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "تسليم منظومة كاملة يثبت مهنة بأرقام قبول وعرض قرار.",
          en: "Complete stack delivery proving profession with acceptance numbers and decision presentation.",
        },
      },
      {
        term: "سلم التقييم (Rubric)",
        definition: {
          ar: "معايير ونقاط معلنة تقيم تسليمًا بأدلة لا انطباع.",
          en: "Declared criteria and points assessing delivery by evidence, not impression.",
        },
      },
      {
        term: "قصة الرقم (Number Story)",
        definition: {
          ar: "مشي رقم من صف خام إلى لوحة إلى فعل بنسب كامل.",
          en: "Walking a number raw row to dashboard to action with full lineage.",
        },
      },
      {
        term: "وثيقة تشغيل (Operations Document)",
        definition: {
          ar: "مالكون وحداثة وفحوص وفشل وتراجع لتشغيل منظومة.",
          en: "Owners, freshness, checks, failure, and rollback for stack operation.",
        },
      },
      {
        term: "نقص معلن (Declared Gap)",
        definition: {
          ar: "حد معروف موثق بخطة سد وأثر معزول مهنيًا.",
          en: "Known documented limit with closure plan and isolated impact, professionally.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone Noor: raw6 staging5 facts3 revenue400 aov133.33\n# BI + consented activation, guarded nightly, rubric 100",
    quiz: [
      {
        questionAr: "عرض ختامي شعارات أدوات بلا تتبع رقم لخام. تقييم مهني؟",
        questionEn:
          "Capstone presentation of tool logos with no number traced to raw. Professional assessment?",
        optionsAr: [
          "طبقات مرسومة لا منظومة مثبتة بأرقام",
          "عرض ممتاز لأن كثرة شعارات أدوات تعني عمق معمارية بلا أي شك منطقي",
          "مقبول إن كانت شرائح ملونة متناسقة وتتحرك بسلاسة أمام مقيّمين",
          "دليل تشغيل كامل لأن أسماء أدوات مشهورة تضمن صحة أرقام شركة",
        ],
        optionsEn: [
          "Drawn layers, not a stack proven by numbers",
          "Excellent because many tool logos mean architecture depth undoubtedly",
          "Acceptable if slides are colour-consistent and animate smoothly for assessors",
          "Full operating proof because famous tool names guarantee company number correctness",
        ],
        answer: 0,
        explanationAr:
          "قصة رقم بنسب كامل تثبت عمل منظومة؛ شعارات تثبت معرفة أسماء فقط.",
        explanationEn:
          "A number story with full lineage proves a working stack; logos prove name knowledge only.",
      },
      {
        questionAr:
          "أرقام قبول مشروع لا تطابق مثالًا معروفًا قابلا إعادة حساب. الحكم؟",
        questionEn:
          "Project acceptance numbers mismatch a known hand-recomputable example. Verdict?",
        optionsAr: [
          "تعديل أرقام قبول لتناسب ناتجًا حاليًا حتى يمر مشروع بسلاسة تقييم",
          "إيقاف تسليم وإصلاح منطق قبل عرض",
          "عرض بصري مبهر يعوض اختلاف أرقام عند مقيّم منصف محترف دائمًا",
          "اعتبار اختلاف نموًا حقيقيًا والاحتفال به دون تحقق منطق أو بيانات",
        ],
        optionsEn: [
          "Adjusting acceptance numbers to fit current output so project passes smoothly",
          "Stop delivery and fix logic before presenting",
          "Dazzling visual presentation compensating number mismatch for a fair assessor always",
          "Treating difference as real growth and celebrating without logic/data verification",
        ],
        answer: 1,
        explanationAr:
          "انحراف رقم معروف خطأ منطق لا اختلاف رأي؛ إصلاح قبل ثقة.",
        explanationEn:
          "Known-number deviation is logic error, not opinion difference; fix before trust.",
      },
      {
        questionAr: "نقص معروف موثق بخطة سد وأثر معزول في مشروع. أثره تقييميًا؟",
        questionEn:
          "A known documented gap with closure plan and isolated impact in a project. Assessment effect?",
        optionsAr: [
          "فشل كامل تلقائي لأن أي نقص معلن يعني منظومة بلا قيمة إطلاقًا",
          "يجب إخفاؤه دائمًا لأن مقيّمين يكافئون كمالًا مدعى بلا أي أسئلة",
          "نضج مهني يكسب احترامًا لا يلغي قوة أخرى",
          "يعوض كل بنود تقييم أخرى فلا حاجة أرقام قبول أو اختبارات أبدًا",
        ],
        optionsEn: [
          "Automatic total failure because any declared gap means worthless stack",
          "Always hide it because assessors reward claimed perfection with no questions",
          "Professional maturity earning respect, not cancelling other strength",
          "It compensates all other rubric items, needing no acceptance numbers or tests",
        ],
        answer: 2,
        explanationAr:
          "حدود معروفة مراقبة بمالكين نضج؛ كمال مدعى ينكشف بسؤال واحد.",
        explanationEn:
          "Known monitored limits with owners are maturity; claimed perfection collapses at one question.",
      },
      {
        questionAr: "رقم عرض بلا تعريف ونسب ومالك وحداثة وفحص. وصفه الدقيق؟",
        questionEn:
          "A presentation number with no definition, lineage, owner, freshness, or check. Accurate description?",
        optionsAr: [
          "مقياس رسمي ما دام ظهر في شريحة عرض ختامي أمام مقيّمين محترفين",
          "حقيقة نهائية لأن مستودعًا سحابيًا كبيرًا أنتج الرقم بسرعة عالية",
          "قرار أعمال جاهز لأن رقمًا وحيدًا يكفي دائمًا دون سياق أو مسؤول",
          "رأي لا منتج منظومة بيانات موثوقة",
        ],
        optionsEn: [
          "Official metric as long as it appeared on a capstone slide for assessors",
          "Final truth because a large cloud warehouse produced the number fast",
          "Ready business decision because a lone number always suffices without context or owner",
          "An opinion, not a trusted data-stack product",
        ],
        answer: 3,
        explanationAr: "ثقة رقم تعريف ونسب ومالك وحداثة وفحص موثقة معًا.",
        explanationEn:
          "Number trust is definition, lineage, owner, freshness, and check documented together.",
      },
    ],
  },
];
