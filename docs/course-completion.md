# تتبّع اكتمال الكورسات — Course Completion Tracker

> آخر تحديث: 2026-12-28 — Linux وسطر الأوامر (linux) اكتمل وأصبح متاحًا (21 درسًا، 84 اختبارًا متوازنًا، بوابات وحدات 60%، داشبورد وNavbar) ثاني كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات، بترتيب Dam الشبكات والأمن أولًا. **ترتيب Dam للاستئناف: (1) إكمال الشبكات والأمن السيبراني (مدخل الأمن السيبراني ثم أمن الويب ثم المختبرات الأخلاقية ثم SOC ثم التشفير ثم أمن السحابة)، (2) ثم الذكاء الاصطناعي والبيانات بالتوازي، (3) ثم بقية الكتالوج (علوم الحاسوب والرياضيات، السحابة وDevOps، هندسة البرمجيات والاختبار).** الكورس التالي: cybersecurity-foundations (مدخل إلى الأمن السيبراني).
> هذا الملف هو نقطة الاستئناف لخط تعبئة جميع كورسات الموقع: حدّثه بعد كل وحدة/كورس، وابدأ دائمًا من أول كورس غير مكتمل بترتيب الكتالوج.

**التقدم: 25 متاحًا من 73 كورسًا في خريطة الكتالوج** (48 مخططًا متبقيًا).

## كيف نكمل (How to continue)

1. **الترتيب (قرار Dam 2026-12-27)**: الشبكات والأمن السيبراني مقدمة بعد PHP/Laravel — اكتملت أساسيات الشبكات ثم Linux، ويُكمل مجال الأمن السيبراني والشبكات بترتيب الكتالوج (`cybersecurity-foundations` ثم `web-security` ثم `ethical-security-labs` ثم `soc-incident-response` ثم `cryptography` ثم `cloud-security`)، ثم الذكاء الاصطناعي والبيانات بالتوازي، ثم بقية الكتالوج (علوم الحاسوب والرياضيات، الحوسبة السحابية وDevOps، هندسة البرمجيات والاختبار). الكورس التالي: `cybersecurity-foundations`.
2. **نمط الكورس**: 3 وحدات × 7 دروس = 21 درسًا، 28 اختبارًا لكل وحدة (4 لكل درس)، دروس ثنائية اللغة (عربي أولًا بمصطلحات إنجليزية دقيقة + مقابل إنجليزي كامل) بنفس مخطط الدروس الحالي في `apps/web/src/data/courses/<course>/`.
3. **معيار الجودة (تعليمات Dam)**: المحتوى مثل الكورسات السابقة وأفضل — 5 أهداف تعلم، جدول إرشاد لاتخاذ القرار، 3 أخطاء شائعة، تمرينان بحلول كاملة، خلاصات ومصطلحات، مثال قابل للتشغيل، وأسئلة اختبار سيناريو/تطبيق/تشخيص لا حفظ. لا تخفض الجودة للسرعة.
4. **الدمج عند اكتمال الكورس**: كتالوج (`course-catalog.ts`: الدروس = الوحدات الثلاث، إزالة «قريبًا»)، حالة الخريطة `available` + `href`، ثلاث وحدات ببوابة اجتياز 60% في `course-modules.ts`، لوحة التحكم، شريط التنقل + نصوص i18n (عربي/إنجليزي)، تحديث أعداد README، وتحديث هذا المتتبّع.
5. **التحقق**: `npx -y pnpm@12.26.0 lint` ثم `type-check` ثم `build` من جذر المستودع؛ تنسيق الملفات المتغيرة فقط؛ تشغيل أمثلة الكود أو فحصها نحويًا على الأقل وتقرير ما نُفّذ فعلًا.
6. **النشر**: فرع `feat/<course>-unit-<n>` أو فرع للكورس الكامل، Pull Request ضد `main`، انتظار CI (ويب + API)، ثم الدمج — كورسًا بعد كورس حتى تكتمل الـ73 كلها.
7. قواعد `AGENTS.md` سارية: لا تبعيات جديدة دون موافقة، i18n وRTL/LTR من البداية، لا أسرار في Git.

## تطوير الويب والتطبيقات — Web and application development (16/16)

| الحالة              | الكورس                                                                     | Slug           |
| ------------------- | -------------------------------------------------------------------------- | -------------- |
| ✅ متاح (available) | HTML                                                                       | `html`         |
| ✅ متاح (available) | CSS                                                                        | `css`          |
| ✅ متاح (available) | JavaScript                                                                 | `javascript`   |
| ✅ متاح (available) | TypeScript                                                                 | `typescript`   |
| ✅ متاح (available) | React                                                                      | `react`        |
| ✅ متاح (available) | Angular                                                                    | `angular`      |
| ✅ متاح (available) | Vue.js                                                                     | `vue`          |
| ✅ متاح (available) | Next.js                                                                    | `nextjs`       |
| ✅ متاح (available) | Node.js                                                                    | `nodejs`       |
| ✅ متاح (available) | تطوير الويب بـDjango (Web development with Django)                         | `django`       |
| ✅ متاح (available) | واجهات REST وOpenAPI (REST APIs and OpenAPI)                               | `rest-openapi` |
| ✅ متاح (available) | تطوير تطبيقات الهاتف بـFlutter (Mobile development with Flutter)           | `flutter`      |
| ✅ متاح (available) | تطوير تطبيقات الهاتف بـReact Native (Mobile development with React Native) | `react-native` |
| ✅ متاح (available) | Git وGitHub (Git and GitHub)                                               | `git-github`   |
| ✅ متاح (available) | Tauri: تطبيقات سطح مكتب وجوال بـRust وواجهة ويب (Tauri desktop/mobile)     | `tauri`        |
| ✅ متاح (available) | Laravel: تطبيقات ويب وAPIs إنتاجية بـPHP (Laravel production web/API)      | `laravel`      |

## لغات البرمجة — Programming languages (7/7)

| الحالة              | الكورس                 | Slug     |
| ------------------- | ---------------------- | -------- |
| ✅ متاح (available) | Python                 | `python` |
| ✅ متاح (available) | Java                   | `java`   |
| ✅ متاح (available) | C++                    | `cpp`    |
| ✅ متاح (available) | C# و.NET (C# and .NET) | `csharp` |
| ✅ متاح (available) | Go                     | `go`     |
| ✅ متاح (available) | Rust                   | `rust`   |
| ✅ متاح (available) | PHP                    | `php`    |

## علوم الحاسوب والرياضيات — Computer science and mathematics (0/11)

| الحالة            | الكورس                                                                     | Slug                           |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------ |
| ⏳ مخطط (planned) | مدخل إلى علوم الحاسوب (Introduction to computer science)                   | `computer-science-foundations` |
| ⏳ مخطط (planned) | التفكير الحاسوبي وحل المشكلات (Computational thinking and problem solving) | `computational-thinking`       |
| ⏳ مخطط (planned) | الخوارزميات (Algorithms)                                                   | `algorithms`                   |
| ⏳ مخطط (planned) | هياكل البيانات (Data structures)                                           | `data-structures`              |
| ⏳ مخطط (planned) | الرياضيات المتقطعة (Discrete mathematics)                                  | `discrete-math`                |
| ⏳ مخطط (planned) | المنطق الرياضي (Mathematical logic)                                        | `logic`                        |
| ⏳ مخطط (planned) | الجبر الخطي (Linear algebra)                                               | `linear-algebra`               |
| ⏳ مخطط (planned) | الاحتمالات والإحصاء (Probability and statistics)                           | `probability-statistics`       |
| ⏳ مخطط (planned) | التفاضل والتكامل (Calculus)                                                | `calculus`                     |
| ⏳ مخطط (planned) | معمارية الحاسوب (Computer architecture)                                    | `computer-architecture`        |
| ⏳ مخطط (planned) | أنظمة التشغيل (Operating systems)                                          | `operating-systems`            |

## البيانات والذكاء الاصطناعي — Data and artificial intelligence (0/15)

| الحالة            | الكورس                                                              | Slug                          |
| ----------------- | ------------------------------------------------------------------- | ----------------------------- |
| ⏳ مخطط (planned) | أساسيات SQL (SQL fundamentals)                                      | `sql`                         |
| ⏳ مخطط (planned) | أساسيات قواعد البيانات (Database fundamentals)                      | `database-fundamentals`       |
| ⏳ مخطط (planned) | PostgreSQL                                                          | `postgresql`                  |
| ⏳ مخطط (planned) | MongoDB وقواعد NoSQL (MongoDB and NoSQL databases)                  | `mongodb`                     |
| ⏳ مخطط (planned) | تحليل البيانات (Data analysis)                                      | `data-analysis`               |
| ⏳ مخطط (planned) | تصور البيانات (Data visualization)                                  | `data-visualization`          |
| ⏳ مخطط (planned) | علوم البيانات (Data science)                                        | `data-science`                |
| ⏳ مخطط (planned) | هندسة البيانات (Data engineering)                                   | `data-engineering`            |
| ⏳ مخطط (planned) | تعلم الآلة (Machine learning)                                       | `machine-learning`            |
| ⏳ مخطط (planned) | التعلم العميق (Deep learning)                                       | `deep-learning`               |
| ⏳ مخطط (planned) | الذكاء الاصطناعي التوليدي (Generative AI)                           | `generative-ai`               |
| ⏳ مخطط (planned) | معالجة اللغة الطبيعية (Natural language processing)                 | `natural-language-processing` |
| ⏳ مخطط (planned) | الرؤية الحاسوبية (Computer vision)                                  | `computer-vision`             |
| ⏳ مخطط (planned) | ذكاء الأعمال (Business intelligence)                                | `business-intelligence`       |
| ⏳ مخطط (planned) | MLOps ونشر نماذج تعلم الآلة (MLOps and machine learning deployment) | `mlops`                       |

## الأمن السيبراني والشبكات — Cybersecurity and networking (2/8)

| الحالة              | الكورس                                                                      | Slug                        |
| ------------------- | --------------------------------------------------------------------------- | --------------------------- |
| ✅ متاح (available) | أساسيات الشبكات (Networking fundamentals)                                   | `networking-fundamentals`   |
| ✅ متاح (available) | Linux وسطر الأوامر (Linux and the command line)                             | `linux`                     |
| ⏳ مخطط (planned)   | مدخل إلى الأمن السيبراني (Introduction to cybersecurity)                    | `cybersecurity-foundations` |
| ⏳ مخطط (planned)   | أمن تطبيقات الويب (Web application security)                                | `web-security`              |
| ⏳ مخطط (planned)   | مختبرات الأمن الأخلاقي (Ethical security labs)                              | `ethical-security-labs`     |
| ⏳ مخطط (planned)   | مراقبة الأمن والاستجابة للحوادث (Security operations and incident response) | `soc-incident-response`     |
| ⏳ مخطط (planned)   | مبادئ التشفير (Cryptography fundamentals)                                   | `cryptography`              |
| ⏳ مخطط (planned)   | أمن الحوسبة السحابية (Cloud security)                                       | `cloud-security`            |

## الحوسبة السحابية وDevOps — Cloud computing and DevOps (0/9)

| الحالة            | الكورس                                                                         | Slug                           |
| ----------------- | ------------------------------------------------------------------------------ | ------------------------------ |
| ⏳ مخطط (planned) | أساسيات الحوسبة السحابية (Cloud computing fundamentals)                        | `cloud-fundamentals`           |
| ⏳ مخطط (planned) | أساسيات AWS (AWS fundamentals)                                                 | `aws`                          |
| ⏳ مخطط (planned) | أساسيات Microsoft Azure (Microsoft Azure fundamentals)                         | `azure`                        |
| ⏳ مخطط (planned) | أساسيات Google Cloud (Google Cloud fundamentals)                               | `google-cloud`                 |
| ⏳ مخطط (planned) | الحاويات وDocker (Containers and Docker)                                       | `docker`                       |
| ⏳ مخطط (planned) | التكامل والنشر المستمران (Continuous integration and delivery)                 | `ci-cd`                        |
| ⏳ مخطط (planned) | تنسيق الحاويات بـKubernetes (Container orchestration with Kubernetes)          | `kubernetes`                   |
| ⏳ مخطط (planned) | البنية التحتية ككود باستخدام Terraform (Infrastructure as code with Terraform) | `terraform`                    |
| ⏳ مخطط (planned) | هندسة موثوقية المواقع (Site reliability engineering)                           | `site-reliability-engineering` |

## هندسة البرمجيات والاختبار — Software engineering and testing (0/7)

| الحالة            | الكورس                                                                 | Slug                          |
| ----------------- | ---------------------------------------------------------------------- | ----------------------------- |
| ⏳ مخطط (planned) | البرمجة كائنية التوجه (Object-oriented programming)                    | `object-oriented-programming` |
| ⏳ مخطط (planned) | أنماط التصميم (Design patterns)                                        | `design-patterns`             |
| ⏳ مخطط (planned) | معمارية البرمجيات (Software architecture)                              | `software-architecture`       |
| ⏳ مخطط (planned) | اختبار البرمجيات وضمان الجودة (Software testing and quality assurance) | `software-testing`            |
| ⏳ مخطط (planned) | أتمتة الاختبارات (Test automation)                                     | `test-automation`             |
| ⏳ مخطط (planned) | تصميم الأنظمة (System design)                                          | `system-design`               |
| ⏳ مخطط (planned) | Agile وScrum لفرق البرمجيات (Agile and Scrum for software teams)       | `agile`                       |

## مسار «مهارة المبتدئ» — Beginner Skill Workstream

تقييم صادق (2026-12-26): عمق المحتوى وبنيته قويان (عربي أولًا، أهداف تعلم، كود + مخرجات متوقعة، أخطاء شائعة، تمارين بحلول، اختبارات سيناريو، بوابات 60%، سلّم تقييم للمشروع الختامي)، لكن اكتساب المبتدئ للمهارة فعليًا فيه فجوات يجب معالجتها بالتوازي مع تعبئة الكورسات الستين المخططة، لا بعدها:

**الفجوات:**

1. لا مسار مبتدئ موجّه صريح بتسلسل عبر الكورسات — المبتدئ قد يقفز لكورس متوسط/متقدم.
2. حجم التدريب رقيق للإتقان: تمرينان + 4 أسئلة اختبار لكل درس، الحلول ظاهرة، ولا تصحيح تلقائي لكود المتعلم.
3. المحرّر الحي لـHTML/CSS/JS فقط وبقية الكورسات للقراءة/النسخ — احتكاك إعداد البيئة على المبتدئ.
4. لا تكرار متباعد/مراجعة، لا مرشد أو مجتمع للملاحظات، والمشروع الختامي تقييم ذاتي.
5. دروس نصية كثيفة بمستوى جامعي قد تُربك المبتدئ الصفر.
6. مزامنة التقدم والباك إند غير منشورين في الإنتاج بعد.

**مسار العمل المقترح (بالأولوية، بالتوازي مع تعبئة الكورسات):**

1. **مسارات موجّهة (Guided Paths)**: مسار «من الصفر إلى أول وظيفة ويب» وغيره بتسلسل كورسات صريح ومتطلبات سابقة ظاهرة على كل كورس، مع منع/تحذير عند القفز لمستوى أعلى — يبدأ مع كورسات الأساسيات المخططة (مدخل علوم الحاسوب، التفكير الحاسوبي).
2. **بنوك تحديات بتصحيح تلقائي**: تحديات برمجية قصيرة لكل وحدة بفحص آلي للمخرجات/الاختبارات وحلول مخفية حتى المحاولة، لرفع حجم التدريب فوق تمرينين لكل درس.
3. **ملاعب قابلة للتشغيل**: توسيع المحرّر الحي خارج HTML/CSS/JS (Python في المتصفح عبر Pyodide مثلًا، وبيئات Sandbox جاهزة لبقية اللغات) لتقليل احتكاك الإعداد.
4. **مراجعة متباعدة**: بطاقات مراجعة من مصطلحات/أسئلة الدروس بجدولة تكرار متباعد مرتبطة بالتقدم.
5. **مسار مشاريع ومعرض أعمال**: مشاريع مرحلية أصغر قبل الـCapstone، وصفحة معرض أعمال للمتعلم، ومراجعة مجتمع/مرشد عند توفر الحسابات الحقيقية.
6. **نشر الباك إند ومزامنة التقدم** (المرحلة C في خطة التطوير): حسابات، تقدم متزامن، شهادات قابلة للتحقق — شرط لقياس تعلّم المبتدئين فعليًا بالبيانات.

قاعدة: كل كورس جديد يُبنى من الآن بمتطلباته السابقة وموقعه في المسارات الموجّهة معلنين في بياناته، حتى لا تتراكم الفجوة مع تعبئة الخريطة.

## الرؤية والتميّز — Vision & Differentiation (أفضل من Coursera، لا نسخة منه)

**التموضع**: نقاط ضعف Coursera هي محاضرات فيديو طويلة سلبية، إنجليزي أولًا، شهادات عامة غالية، إكمال منخفض، وتدريب/ملاحظات برمجية ضعيفة. سند عكسها: **عربي أولًا، نص تفاعلي أولًا** (قابل للبحث والنسخ والتحديث دائمًا)، **إتقان لا مشاهدة** (mastery-based)، **مشاريع ومعرض أعمال**، **مدرّس ذكاء اصطناعي** داخل الدرس، وسعر محلي ميسور.

**ركائز الأفكار (مرتبة بالأولوية والمراحل):**

1. **مدرّس AI داخل كل درس**: شرح بطريقة أخرى، تلميحات سقراطية لا حلول جاهزة، مراجعة كود المتعلم، تمارين مخصصة لنقاط ضعفه، وصوت عربي. (بعد نشر الباك إند والحسابات؛ يبدأ بمساعد شرح/تلميحات داخل الدرس.)
2. **كل شيء تفاعلي**: ملاعب قابلة للتشغيل لكل اللغات، بنوك تحديات بتصحيح تلقائي، مصوّرات بصرية (DOM، Event Loop، خوارزميات، SQL)، وتمارين «توقّع المخرجات». (يمتد من مسار مهارة المبتدئ أعلاه.)
3. **محرك إتقان (Mastery Engine)**: اختبار تحديد مستوى تشخيصي، مسارات تكيفية، خريطة مهارات (skill graph)، تكرار متباعد، معالجة نقاط الضعف، ودرجة جاهزية (readiness score) لكل مهارة/وظيفة.
4. **مشاريع حقيقية**: تكامل GitHub، نشر مشاريع الطلاب حيًا، معرض أعمال، مراجعة كود AI + بشرية، هاكاثونات، محاكاة عملاء فريلانس ومحاكاة وظائف.
5. **مجتمع وأفواج**: مجموعات مذاكرة عربية، مرشدون، جلسات حية، مراجعة أقران منظمة بمعايير.
6. **طبقة مهنية**: جواز مهارات موثّق (مشاريع + امتحانات مراقبة)، عرض لأصحاب العمل، محاكي مقابلات عربي/إنجليزي، بانٍ للسيرة الذاتية، تدريب وشراكات توظيف.
7. **صيغ متعددة**: فيديو قصير، دروس صوتية، بطاقات تعليمية، ملخصات سريعة (cheat sheets)، PWA/موبايل دون اتصال، وضع نطاق منخفض، وإتاحة كاملة.
8. **تآزر مع sanad-lingo**: التطبيق اللعبي رفيق تدريب يومي (تكرار متباعد وأسئلة قصيرة) يغذي مسارات الأكاديمية ويقاس تقدمه فيها.
9. **مواءمة جامعية**: مواءمة المقررات مع مناهج جامعات عربية وشراكات اعتماد/تدريب.

**استراتيجية الفيديو (قرار هجين — لا YouTube مضمّن فقط ولا محاضرات AI متكلمة كأساس):**

- فيديوهات YouTube للآخرين: «شاهد أيضًا» تكميلي فقط مع الإسناد، لا أساسًا (مخاطر: إعلانات، تسرب انتباه، حذف، عدم اتساق، لا تحكم) — ولا تنزيل/إعادة رفع لفيديوهات الغير أبدًا.
- الفيديو الأساسي: شروحات متحركة قصيرة من إنتاجنا (3-7 دقائق للمفهوم) مولّدة برمجيًا من بيانات الدرس المنظمة (شرائح + كتابة كود + رسوم + تعليق صوتي عربي TTS، بخط إنتاج مثل Remotion/Manim/ffmpeg)، قابلة لإعادة التوليد عند تحديث المحتوى، تُنشر على قناة YouTube الخاصة بنا للاكتشاف وتُضمّن في الدروس.
- لاحقًا: مدرّبون بشريون للمسارات الرائدة والجلسات الحية.
- **تجربة أولى قبل التوسع**: فيديو واحد لدرس HTML، بمعايير كلفة/جودة معلنة (زمن إنتاج لكل دقيقة، وضوح الصوت العربي، دقة الكود المعروض، نسبة إكمال المشاهدة، أثره على اجتياز اختبار الدرس) — لا تعميم على كل الدروس قبل نجاح التجربة.
