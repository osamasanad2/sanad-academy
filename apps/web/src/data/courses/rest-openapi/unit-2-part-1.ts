import type { CourseLesson } from "@/data/course-types";

export const restOpenapiUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "openapi-31-structure-documents",
    titleAr: "تشريح وثيقة `OpenAPI 3.1`: البنية والعقد أولًا وتنظيم الملفات",
    titleEn:
      "Anatomy of an OpenAPI 3.1 document: structure, contract-first, and file organization",
    summaryAr:
      "قراءة وكتابة وثيقة `OpenAPI 3.1` كاملة بوعي معماري: الحقول الجذرية (`openapi` و`info` و`servers` و`paths` و`components` و`tags` و`webhooks`) وما يفعله كل منها، الفرق الجوهري بين منهجَي العقد أولًا (`Contract-First`) والشيفرة أولًا (`Code-First`) ومتى يصلح كل منهما، وكيف تُنظَّم الوثيقة الكبيرة في ملف واحد أو ملفات متعددة مربوطة بمراجع `$ref` دون أن تنكسر الأدوات، مع عقد أكاديمية سند نفسه (`docs/api-contract/openapi.yaml`) مثالًا جاريًا طوال الوحدة.",
    summaryEn:
      "Reading and writing a complete OpenAPI 3.1 document with architectural awareness: the root fields (`openapi`, `info`, `servers`, `paths`, `components`, `tags`, `webhooks`) and what each does, the essential difference between contract-first and code-first workflows and when each fits, and how to organize a large document as one file or many files joined by `$ref` without breaking tooling—with Sanad Academy's own contract (`docs/api-contract/openapi.yaml`) as the running example throughout the unit.",
    duration: "130 دقيقة",
    source: "https://spec.openapis.org/oas/latest.html",
    prerequisitesAr: [
      "الوحدة الأولى من هذه الدورة: موارد `REST` والمناهج ورموز الحالة وتصميم المسارات ومعنى العقد بين العميل والخادم.",
      "أساسيات `TypeScript`: الأنواع والواجهات (`Interfaces`) وقراءة شيفرة `JavaScript` حديثة، لأن أمثلة الوحدة وأدواتها تعمل بها.",
      "طلاقة في `JSON` وقراءة `YAML`، ومعرفة سابقة بباك إند واحد على الأقل (`Node.js` أو `Django`) في المسار الموجّه.",
    ],
    prerequisitesEn: [
      "Unit 1 of this course: REST resources, methods, status codes, path design, and what a client–server contract means.",
      "TypeScript basics: types, interfaces, and reading modern JavaScript, because this unit's examples and tools run on it.",
      "JSON fluency and YAML reading, plus prior experience with at least one backend (Node.js or Django) in the guided path.",
    ],
    objectivesAr: [
      "تسمية كل حقل جذري في وثيقة `OpenAPI 3.1` وشرح مسؤوليته وما يحدث إن غاب أو أُسيء استخدامه.",
      "التمييز بين `info.version` (إصدار واجهتك) وحقل `openapi` (إصدار المواصفة) وحقل `jsonSchemaDialects` الجديد في 3.1.",
      "اختيار منهج العقد أولًا أو الشيفرة أولًا بمعايير فريق ومنتج صريحة لا بالعادة.",
      "تنظيم وثيقة كبيرة في ملفات متعددة بمراجع `$ref` نسبية وتجميعها (`Bundling`) لأداة واحدة عند الحاجة.",
      "استخدام `tags` و`servers` ومتغيرات الخادم (`Server Variables`) لوصف بيئات متعددة دون تكرار الوثيقة.",
    ],
    objectivesEn: [
      "Name every root field of an OpenAPI 3.1 document and explain its responsibility and what breaks if it is missing or misused.",
      "Distinguish `info.version` (your API's version) from the `openapi` field (the specification version) and the new 3.1 `jsonSchemaDialects` field.",
      "Choose contract-first or code-first by explicit team and product criteria, not by habit.",
      "Organize a large document into multiple files with relative `$ref` pointers and bundle it for tools that need one file.",
      "Use `tags`, `servers`, and server variables to describe multiple environments without duplicating the document.",
    ],
    explanationAr: [
      "وثيقة `OpenAPI` ليست «توثيقًا» بالمعنى الأدبي؛ إنها **عقد قابل للتنفيذ آليًا** (`Machine-Readable Contract`): ملف `YAML` أو `JSON` واحد تصفه مواصفة دقيقة، فتقرأه أدوات توليد الشيفرة والخوادم الوهمية (`Mock Servers`) والمدققات ومولّدات الوثائق التفاعلية دون أن يفسّر إنسان شيئًا. في الإصدار `3.1` حدث تحوّل مهم: أصبحت مخططات الوثيقة متوافقة كليًا مع `JSON Schema` بإصدار `2020-12`، فاختفت الفروق التاريخية المزعجة بين «مخطط `OpenAPI`» و«مخطط `JSON`»، وأصبحت كلمات مثل `type: [string, null]` و`const` و`examples` تعمل كما في `JSON Schema` تمامًا. كل ما تتعلمه في هذه الوحدة مبني على 3.1، وسننبّه صراحة أين يختلف عن 3.0 الشائع في المشاريع القديمة.",
      "للوثيقة هيكل جذري ثابت يجب أن تحفظه كما تحفظ هيكل صفحة `HTML`: حقل `openapi` يعلن إصدار المواصفة (مثل `3.1.0`)، وحقل `info` يحمل هوية الواجهة (العنوان وإصدار الواجهة نفسها والوصف والترخيص وجهة الاتصال)، وحقل `servers` يصف أين تعيش الواجهة فعليًا (عناوين البيئات)، وحقل `paths` هو قلب الوثيقة حيث تُعرَّف العمليات (`Operations`) على كل مسار، وحقل `components` هو مكتبة العناصر القابلة لإعادة الاستخدام (مخططات وردود ومعاملات ومخططات أمن)، وحقل `tags` ينظّم العمليات في مجموعات للوثائق والتنقّل، وحقل `security` يعلن متطلبات الأمن الافتراضية، وحقل `webhooks` الجديد في 3.1 يصف طلبات يبادر بها الخادم نحو العميل. الحقول الإلزامية فعليًا هي `openapi` و`info`، وأحد `paths` أو `webhooks` أو `components` على الأقل؛ لكن وثيقة عملية تحتاج معظمها.",
      "قبل كتابة أي سطر، احسم سؤال المنهج: **العقد أولًا** يعني أن الوثيقة تُكتب وتُراجَع وتُعتمَد قبل تنفيذ الخادم، فيعمل فريق الواجهة على خادم وهمي مولّد منها وفريق الخادم على تنفيذها، وتصبح الوثيقة مصدر الحقيقة الوحيد. **الشيفرة أولًا** يعني أن إطار العمل (مثل `Django Ninja` أو `FastAPI` أو `NestJS`) يولّد الوثيقة من توقيعات الدوال والمخططات في الشيفرة، فتكون الوثيقة ناتجًا لا مصدرًا. اختارت أكاديمية سند العقد أولًا: ملف `docs/api-contract/openapi.yaml` كُتب قبل وجود الخادم الخلفي أصلًا، وقاعدة المشروع الصريحة أنه لا تُخترع نقاط نهائية خارج العقد. ليست إحدى الطريقتين «أصح» مطلقًا؛ القرار يعتمد على عدد الفرق والمستهلكين وسرعة التغيّر، وسنفصّل المعايير في هذا الدرس.",
      "وأخيرًا مسألة التنظيم الفيزيائي: وثيقة من مئات العمليات في ملف واحد تصبح مؤلمة في المراجعة والدمج، ووثيقة ممزقة إلى عشرات الملفات الصغيرة تصبح مؤلمة في التتبّع والأدوات. الحل المهني وسط مدروس: ملف جذري يحمل الهيكل و`paths`، ومجلدات للمكونات بحسب النوع أو المجال، ومراجع `$ref` نسبية تربطها، وخطوة تجميع (`Bundling`) في `CI` تنتج ملفًا واحدًا للأدوات التي تطلب ذلك. تذكّر أن `$ref` في 3.1 مرجع `JSON Schema` كامل يستطيع أن يرافقه `summary` و`description`، وأن كسر مرجع واحد يجعل الوثيقة كلها غير صالحة في عين الأدوات — لهذا تُعامَل الوثيقة كشيفرة: تُراجَع وتُدقَّق وتُختبر آليًا، وهو موضوع دروس لاحقة في هذه الوحدة.",
    ],
    explanationEn: [
      "An OpenAPI document is not 'documentation' in the literary sense; it is a **machine-readable contract**: one YAML or JSON file described by a precise specification, read by code generators, mock servers, linters, and interactive-docs generators with no human interpretation. Version 3.1 brought an important shift: the document's schemas became fully aligned with JSON Schema draft 2020-12, so the historical annoyances between 'OpenAPI schema' and 'JSON Schema' disappeared, and keywords like `type: [string, null]`, `const`, and `examples` now behave exactly as in JSON Schema. Everything in this unit is built on 3.1, and we will flag explicitly where it differs from the 3.0 still common in older projects.",
      "The document has a fixed root structure to memorize the way you memorized an HTML page skeleton: `openapi` declares the specification version (such as `3.1.0`), `info` carries the API's identity (title, the API's own version, description, license, contact), `servers` describes where the API actually lives (environment URLs), `paths` is the heart where operations on each path are defined, `components` is the library of reusable elements (schemas, responses, parameters, security schemes), `tags` organizes operations into groups for docs and navigation, `security` declares default security requirements, and the new-in-3.1 `webhooks` describes requests the server initiates toward the client. The truly required fields are `openapi`, `info`, and at least one of `paths`, `webhooks`, or `components`; a practical document needs most of them.",
      "Before writing any line, settle the workflow question: **contract-first** means the document is written, reviewed, and approved before the server is implemented, so the frontend team works against a mock server generated from it and the backend team implements it, making the document the single source of truth. **Code-first** means the framework (such as Django Ninja, FastAPI, or NestJS) generates the document from function signatures and schemas in code, making the document an output, not a source. Sanad Academy chose contract-first: `docs/api-contract/openapi.yaml` was written before the backend existed at all, and the project's explicit rule is that no endpoints are invented outside the contract. Neither approach is absolutely 'more correct'; the decision depends on team count, consumer count, and rate of change, and this lesson details the criteria.",
      "Finally, physical organization: a document with hundreds of operations in one file becomes painful to review and merge, while a document shredded into dozens of tiny files becomes painful to trace and feed to tools. The professional answer is a considered middle: a root file holding the skeleton and `paths`, folders for components by type or domain, relative `$ref` pointers joining them, and a bundling step in CI producing one file for tools that demand it. Remember that `$ref` in 3.1 is a full JSON Schema reference that may carry sibling `summary` and `description`, and that one broken reference makes the whole document invalid to tools—which is why the document is treated as code: reviewed, linted, and tested automatically, the subject of later lessons in this unit.",
    ],
    sections: [
      {
        title: {
          ar: "الحقول الجذرية: هوية الواجهة وخوادمها ووسومها",
          en: "Root fields: API identity, servers, and tags",
        },
        paragraphs: {
          ar: [
            "ابدأ دائمًا من الأعلى: `openapi: 3.1.0` يخبر الأدوات بأي مواصفة تفسّر الملف، وخلطُه مع إصدار واجهتك خطأ شائع؛ فحين تنشر واجهتك بإصدار `2.0.0` يبقى حقل `openapi` كما هو ما لم تغيّر المواصفة نفسها. داخل `info` ضع `title` واضحًا و`version` واجهتك و`description` يشرح الغرض وطريقة المصادقة وحدود المعدل باختصار، و`contact` و`license` — وفي 3.1 يستطيع `license` حمل `identifier` من قائمة `SPDX` (مثل `MIT`) بدل رابط فقط. هذه ليست حقولًا تجميلية: مولّدات الشيفرة تبني أسماء الحزم منها، وبوابات الواجهات (`API Gateways`) تعرضها، والمستهلك يقرر الثقة بواجهتك منها.",
            "حقل `servers` قائمة عناوين أساسية تُركَّب عليها المسارات؛ عقد سند مثلًا يعلن `http://127.0.0.1:8000/api/v1` خادمًا محليًا، وستضيف بيئة الإنتاج عنوانًا ثانيًا دون نسخ الوثيقة. وحين تختلف أجزاء العنوان فقط (المنطقة أو الإصدار) استخدم متغيرات الخادم (`variables`) بقيم افتراضية وقائمة `enum` مسموحة، فتختار الأدوات التفاعلية البيئة من قائمة. أما `tags` الجذرية فتعرّف المجموعات ووصف كل منها مرة واحدة (في عقد سند: `Health` و`Auth` و`Progress` و`Exams` و`Certificates`)، ثم تشير كل عملية إلى وسمها؛ ووسم مستخدم غير معرّف جذريًا يعمل في معظم الأدوات لكنه يفقد الوصف والترتيب المقصود.",
          ],
          en: [
            "Always start at the top: `openapi: 3.1.0` tells tools which specification interprets the file, and confusing it with your API's version is a common error; when you ship your API as `2.0.0`, the `openapi` field stays put unless you change specification. Inside `info`, put a clear `title`, your API `version`, a `description` briefly covering purpose, authentication, and rate limits, plus `contact` and `license`—and in 3.1 `license` can carry an SPDX `identifier` (such as `MIT`) instead of only a URL. These are not cosmetic fields: code generators build package names from them, API gateways display them, and consumers judge trust in your API from them.",
            "The `servers` field is a list of base URLs onto which paths are mounted; Sanad's contract, for example, declares `http://127.0.0.1:8000/api/v1` as the local server, and production becomes a second entry without copying the document. When only parts of the URL vary (region or version), use server `variables` with defaults and an allowed `enum`, so interactive tools offer an environment picker. Root `tags` define the groups and each group's description once (in Sanad's contract: `Health`, `Auth`, `Progress`, `Exams`, `Certificates`), then each operation references its tag; a tag used but not defined at the root works in most tools but loses its intended description and ordering.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `openapi: 3.1.0
info:
  title: Sanad Academy API
  version: 0.1.0
  description: |
    Contract-first REST API for Sanad Academy.
    Session authentication (HttpOnly cookie + CSRF),
    progress sync, server-graded exams, verifiable certificates.
  contact:
    name: Sanad Academy API Team
    email: api@example.com
  license:
    name: Proprietary
servers:
  - url: http://127.0.0.1:8000/api/v1
    description: Local Django development server
  - url: https://api.sanad-academy.example/{version}
    description: Production
    variables:
      version:
        default: v1
        enum: [v1, v2]
tags:
  - name: Health
    description: Service liveness and readiness checks.
  - name: Auth
    description: Session authentication with HttpOnly cookies and CSRF.
  - name: Progress
    description: Synchronized learner progress across courses.
  - name: Exams
    description: Server-graded module and final exams, 60% pass gate.
  - name: Certificates
    description: Issued and publicly verifiable completion certificates.`,
          explanation: {
            ar: "رأس وثيقة حقيقي الأسلوب: مواصفة 3.1.0 منفصلة عن إصدار الواجهة `0.1.0`، ووصف متعدد الأسطر، وخادمان أحدهما بمتغير إصدار مقيد بقائمة، ووسوم معرّفة جذريًا بوصف لكل مجموعة.",
            en: "A realistic document head: specification 3.1.0 kept separate from API version `0.1.0`, a multi-line description, two servers (one with an enum-constrained version variable), and root-defined tags with a description per group.",
          },
          expectedOutput: `# Tools read this head to build: package names, docs title,
# environment picker (Local / Production v1 / Production v2),
# and five navigation groups: Health, Auth, Progress, Exams, Certificates.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إصداران مختلفان لا يتبادلان الأماكن",
            en: "Warning: two different versions, never interchangeable",
          },
          body: {
            ar: "حقل `openapi` هو إصدار المواصفة التي كُتبت بها الوثيقة، و`info.version` هو إصدار واجهتك أنت. رفع واجهتك من `1.0.0` إلى `2.0.0` لا يغيّر `openapi: 3.1.0`، والترقية من مواصفة 3.0 إلى 3.1 لا تعني أن واجهتك كسرت عقدها. خلطهما يربك الأدوات والمستهلكين معًا.",
            en: "The `openapi` field is the specification version the document is written in; `info.version` is your API's own version. Shipping your API 2.0.0 does not change `openapi: 3.1.0`, and upgrading from spec 3.0 to 3.1 does not mean your API broke its contract. Confusing them misleads tools and consumers alike.",
          },
        },
      },
      {
        title: {
          ar: "العقد أولًا أم الشيفرة أولًا: قرار فريق لا ذوق فردي",
          en: "Contract-first vs code-first: a team decision, not personal taste",
        },
        paragraphs: {
          ar: [
            "في منهج العقد أولًا تُكتب الوثيقة في طلب دمج (`Pull Request`) يُراجَع كأي شيفرة: يعلّق فريق الواجهة على أشكال الردود، وفريق الجوال على حدود الصفحات، والأمن على مخططات المصادقة — كل ذلك قبل أن يُبنى شيء، حين يكون تغيير الرأي رخيصًا. ثم يعمل الطرفان بالتوازي: الواجهة ضد خادم وهمي مولّد من الوثيقة، والخادم تنفيذًا لها مع اختبارات عقد تتحقق أن ردوده تطابقها. هذا هو منهج سند: العقد سبق الخادم، وأنواع `TypeScript` في الواجهة تُولَّد منه، وأي نقطة نهائية جديدة تبدأ بتعديل العقد لا باختراعها في الشيفرة.",
            "في منهج الشيفرة أولًا يكتب المطوّر الدوال والمخططات في إطاره، فيولّد الإطار الوثيقة تلقائيًا؛ سرعته ممتازة لفريق واحد صغير وواجهة داخلية سريعة التغيّر، ووثيقته لا تنفصل عن الشيفرة لأنها مولّدة منها. مخاطره تظهر عند تعدد المستهلكين: تصبح الوثيقة مرآة لما نُفّذ فعلًا لا لما اتُّفق عليه، وتتسلل تفاصيل التنفيذ (أسماء حقول قاعدة البيانات، أخطاء الإطار) إلى العقد العام، ويكتشف المستهلك التغيير الكاسر بعد نشره لا في مراجعته. القاعدة العملية: كلما زاد عدد الفرق والمستهلكين الخارجيين وعمر الواجهة، مال الميزان للعقد أولًا؛ وكلما صغُر الفريق وقصُر عمر الواجهة، كانت الشيفرة أولًا أسرع بلا ضرر كبير — بشرط تدقيق الوثيقة المولّدة واختبارها كأنها مكتوبة يدويًا.",
          ],
          en: [
            "In contract-first, the document is written in a pull request reviewed like any code: the frontend team comments on response shapes, mobile on pagination limits, security on authentication schemes—all before anything is built, when changing your mind is cheap. Then both sides work in parallel: the frontend against a mock server generated from the document, the backend implementing it with contract tests verifying its responses match. This is Sanad's approach: the contract preceded the server, the frontend's TypeScript types are generated from it, and any new endpoint starts by amending the contract, not by inventing it in code.",
            "In code-first, the developer writes functions and schemas in their framework, which generates the document automatically; it is excellently fast for one small team and a fast-changing internal API, and its document cannot drift from the code because it is generated from it. Its risks appear with many consumers: the document becomes a mirror of what was implemented rather than what was agreed, implementation details (database field names, framework errors) leak into the public contract, and consumers discover breaking changes after release instead of in review. The practical rule: the more teams, external consumers, and API longevity, the more the balance tips to contract-first; the smaller the team and shorter the API's life, the more code-first is faster without much harm—provided the generated document is linted and tested as if hand-written.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# The same operation, contract-first: reviewed before any server exists
paths:
  /progress/{course_slug}:
    get:
      tags: [Progress]
      operationId: getCourseProgress
      summary: Progress of the current learner in one course
      parameters:
        - $ref: "#/components/parameters/CourseSlug"
      responses:
        "200":
          description: Course progress with per-module state.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/CourseProgress"
        "401":
          $ref: "#/components/responses/Unauthorized"
        "404":
          $ref: "#/components/responses/NotFound"`,
          explanation: {
            ar: "عملية مكتملة العقد قبل تنفيذها: معامل وردود ومخططات كلها مراجع إلى `components`، فيستطيع فريق الواجهة بناء شاشته ضد خادم وهمي وفريق الخادم تنفيذها دون انتظار أحدهما الآخر.",
            en: "A fully contracted operation before implementation: parameter, responses, and schemas all referencing `components`, so the frontend can build its screen against a mock and the backend can implement it without either waiting for the other.",
          },
          expectedOutput: `# Review happens here, in the pull request:
# - Frontend: "CourseProgress needs completed_lessons count" -> amend now, cheap.
# - Backend: implements later; contract tests will hold it to this shape.`,
        },
        table: {
          title: {
            ar: "اختيار المنهج: عقد أولًا أم شيفرة أولًا",
            en: "Choosing the workflow: contract-first or code-first",
          },
          headers: {
            ar: ["المعيار", "العقد أولًا", "الشيفرة أولًا"],
            en: ["Criterion", "Contract-first", "Code-first"],
          },
          rows: [
            {
              cellsAr: [
                "عدد الفرق والمستهلكين",
                "فرق متعددة أو مستهلكون خارجيون",
                "فريق واحد وواجهة داخلية",
              ],
              cellsEn: [
                "Teams and consumers",
                "Multiple teams or external consumers",
                "One team, internal API",
              ],
            },
            {
              cellsAr: [
                "مصدر الحقيقة",
                "الوثيقة؛ الشيفرة تُختبر ضدها",
                "الشيفرة؛ الوثيقة مولّدة منها",
              ],
              cellsEn: [
                "Source of truth",
                "The document; code is tested against it",
                "The code; the document is generated from it",
              ],
            },
            {
              cellsAr: [
                "اكتشاف التغيير الكاسر",
                "في مراجعة طلب الدمج قبل البناء",
                "غالبًا بعد النشر إن غاب التدقيق",
              ],
              cellsEn: [
                "Breaking-change discovery",
                "In pull-request review, before building",
                "Often after release if linting is absent",
              ],
            },
            {
              cellsAr: [
                "سرعة البداية",
                "أبطأ: تصميم ومراجعة أولًا",
                "أسرع: وثائق مجانية من الإطار",
              ],
              cellsEn: [
                "Speed to start",
                "Slower: design and review first",
                "Faster: free docs from the framework",
              ],
            },
            {
              cellsAr: [
                "خطر الانحراف",
                "تنفيذ يخالف الوثيقة دون اختبارات عقد",
                "وثيقة تعكس التنفيذ لا الاتفاق",
              ],
              cellsEn: [
                "Drift risk",
                "Implementation violating the document without contract tests",
                "Document mirroring implementation, not agreement",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المنهجان يلتقيان عند التدقيق والاختبار",
            en: "Tip: both workflows converge at linting and testing",
          },
          body: {
            ar: "أيًا كان منهجك، عامل الوثيقة النهائية كمنتج يُدقَّق (`Linting`) وتُكشف تغييراته الكاسرة آليًا وتُختبر الردود ضدها. الفرق بين المنهجين هو توقيت كتابة الوثيقة ومصدرها، لا إعفاء أي منهما من الانضباط.",
            en: "Whichever workflow you choose, treat the final document as a product that is linted, diffed for breaking changes automatically, and tested against live responses. The workflows differ in when the document is written and from what—neither is exempt from discipline.",
          },
        },
      },
      {
        title: {
          ar: "ملف واحد أم ملفات متعددة: مراجع `$ref` والتجميع",
          en: "One file or many: `$ref` pointers and bundling",
        },
        paragraphs: {
          ar: [
            "حقل `components` هو مكتبة الوثيقة: مخططات (`schemas`) وردود (`responses`) ومعاملات (`parameters`) وأجسام طلب (`requestBodies`) وترويسات (`headers`) ومخططات أمن (`securitySchemes`) وأمثلة (`examples`) وروابط (`links`) وردود اتصال (`callbacks`) ومسارات (`pathItems` في 3.1). كل عنصر فيها لا يظهر للمستهلك حتى تشير إليه عملية بمرجع `$ref` مثل `#/components/schemas/CourseProgress`؛ فالمكونات غير المشار إليها ميتة، والمشار إليها من عشر عمليات تُصلَح مرة واحدة فينصلح الجميع. عقد سند مثال نظيف: ردود خطأ مشتركة (`BadRequest` و`Unauthorized` و`NotFound` و`Conflict` و`RateLimited`) ومعاملات مسار مقيدة بنمط (`CourseSlug` و`LessonSlug`) تُعاد في كل عملية بدل نسخها.",
            "حين تكبر الوثيقة، انقل أجزاءها إلى ملفات: ملف جذري فيه الهيكل و`paths`، وملفات للمخططات بحسب المجال (`schemas/progress.yaml`) وملف للأمن وآخر للردود المشتركة، واربطها بمراجع نسبية مثل `./schemas/progress.yaml#/CourseProgress`. مزايا ذلك مراجعات أصغر وملكية أوضح ونزاعات دمج أقل؛ وكلفته أن بعض الأدوات تطلب ملفًا واحدًا، فتحلّها خطوة تجميع (`Bundling`) في خط الأنابيب تنتج وثيقة واحدة مدمجة المراجع الداخلية دون تغيير المصدر. احذر فخين: مراجع دائرية غير مقصودة بين المخططات تُربك بعض المولّدات، ومسارات نسبية تنكسر عند نقل الملفات — ولهذا تُفحص سلامة المراجع آليًا في كل طلب دمج، لا عند النشر.",
          ],
          en: [
            "The `components` field is the document's library: `schemas`, `responses`, `parameters`, `requestBodies`, `headers`, `securitySchemes`, `examples`, `links`, `callbacks`, and (in 3.1) `pathItems`. Nothing in it reaches consumers until an operation references it with `$ref`, such as `#/components/schemas/CourseProgress`; unreferenced components are dead weight, while one referenced by ten operations is fixed once and fixed everywhere. Sanad's contract is a clean example: shared error responses (`BadRequest`, `Unauthorized`, `NotFound`, `Conflict`, `RateLimited`) and pattern-constrained path parameters (`CourseSlug`, `LessonSlug`) reused by every operation instead of copied.",
            "As the document grows, move parts into files: a root file with the skeleton and `paths`, schema files by domain (`schemas/progress.yaml`), one file for security, another for shared responses, joined by relative references like `./schemas/progress.yaml#/CourseProgress`. The gains are smaller reviews, clearer ownership, and fewer merge conflicts; the cost is that some tools demand one file, solved by a bundling step in the pipeline producing a single document with internal references inlined, without changing the source. Beware two traps: unintended circular references between schemas that confuse some generators, and relative paths that break when files move—which is why reference integrity is checked automatically on every pull request, not at release time.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# openapi.yaml (root) - skeleton + paths, components by reference
openapi: 3.1.0
info:
  title: Sanad Academy API
  version: 0.1.0
paths:
  /exams/{module_id}/submit:
    post:
      tags: [Exams]
      operationId: submitModuleExam
      summary: Submit answers for server-side grading
      parameters:
        - $ref: "#/components/parameters/ModuleId"
      requestBody:
        $ref: "#/components/requestBodies/ExamSubmission"
      responses:
        "200":
          description: Graded result with pass/fail at the 60% gate.
          content:
            application/json:
              schema:
                $ref: "./schemas/exams.yaml#/ExamResult"
        "401":
          $ref: "#/components/responses/Unauthorized"
components:
  parameters:
    ModuleId:
      name: module_id
      in: path
      required: true
      schema:
        type: string
        pattern: "^[a-z0-9-]+$"
        maxLength: 64
  responses:
    Unauthorized:
      description: Authentication required.
      content:
        application/json:
          schema:
            $ref: "#/components/schemas/ErrorResponse"`,
          explanation: {
            ar: "مراجع داخلية (`#/components/...`) ومرجع ملف خارجي نسبي (`./schemas/exams.yaml#/ExamResult`) في وثيقة واحدة؛ خطوة التجميع تحوّلها لملف واحد للأدوات التي تطلبه دون لمس المصدر.",
            en: "Internal references (`#/components/...`) and a relative external-file reference (`./schemas/exams.yaml#/ExamResult`) in one document; a bundling step converts it to a single file for tools that require one, without touching the source.",
          },
          expectedOutput: `# Bundler output: one self-contained openapi.bundled.yaml
# - ./schemas/exams.yaml#/ExamResult  ->  #/components/schemas/ExamResult
# - every $ref resolves; a broken path fails CI, not production.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `webhooks` و`pathItems` جديدا 3.1",
            en: "Note: `webhooks` and `pathItems` are new in 3.1",
          },
          body: {
            ar: "أضاف 3.1 حقل `webhooks` الجذري لوصف طلبات يبادر بها خادمك نحو العميل (مثل إشعار إصدار شهادة)، وقسم `components/pathItems` لإعادة استخدام عنصر مسار كامل. إن رأيتهما في وثيقة 3.0 فهي غير صالحة؛ وإن احتجتهما فهذا وحده مبرر كافٍ للترقية إلى 3.1.",
            en: "Version 3.1 added the root `webhooks` field for requests your server initiates toward the client (such as a certificate-issued notification), and `components/pathItems` for reusing a whole path item. Seeing them in a 3.0 document means it is invalid; needing them is alone sufficient reason to upgrade to 3.1.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وثيقة مولّدة لا يقرأها أحد",
          en: "A generated document nobody reads",
        },
        body: {
          ar: "في منهج الشيفرة أولًا يظن الفريق أن وجود صفحة وثائق يعني عقدًا سليمًا، بينما الوثيقة تعكس أخطاء التنفيذ: ردود غير معلنة وحقول داخلية مكشوفة وأسماء مولّدة آليًا. راجِع الوثيقة المولّدة ودقّقها في `CI` كما لو كتبتها يدك؛ فالمستهلك لا يرى شيفرتك، يرى الوثيقة فقط.",
          en: "In code-first, teams assume a docs page means a sound contract, while the document mirrors implementation mistakes: undeclared responses, exposed internal fields, machine-generated names. Review and lint the generated document in CI as if you wrote it by hand; consumers never see your code, only the document.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مكونات ميتة ونسخ مكررة بدل المراجع",
          en: "Dead components and copies instead of references",
        },
        body: {
          ar: "نسخ مخطط الخطأ نفسه في عشرين عملية يعني أن إصلاحه يحتاج عشرين تعديلًا وسيُنسى أحدها حتمًا، وتعريف مكونات لا يشير إليها شيء يوهم بوجود عقد غير موجود. كل شكل متكرر مرتين فأكثر مكانه `components` ومرجع `$ref`، وكل مكوّن بلا مرجع يُحذف.",
          en: "Copying the same error schema into twenty operations means fixing it takes twenty edits and one will inevitably be forgotten, while defining components nothing references feigns a contract that does not exist. Any shape repeated twice or more belongs in `components` behind a `$ref`, and every unreferenced component gets deleted.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "عناوين خوادم وأسرار حقيقية داخل الوثيقة",
          en: "Real server URLs and secrets inside the document",
        },
        body: {
          ar: "الوثيقة تُنشر وتُشارَك وتُنسخ؛ فلا تضع فيها عناوين بيئات داخلية حساسة ولا أمثلة تحمل رموزًا حقيقية ولا مفاتيح تجريبية صالحة. استخدم عناوين أمثلة واضحة (`example.com`) وقيمًا وهمية في الأمثلة، فالوثيقة واجهة عامة بطبيعتها حتى لو كانت الواجهة داخلية.",
          en: "The document gets published, shared, and copied; never put sensitive internal environment URLs, examples carrying real tokens, or working test keys in it. Use obvious example hosts (`example.com`) and dummy values in examples—the document is a public surface by nature, even when the API is internal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "هيكل وثيقة كامل لواجهة مكتبة",
          en: "A complete document skeleton for a library API",
        },
        prompt: {
          ar: "اكتب رأس وثيقة `OpenAPI 3.1` لواجهة مكتبة عامة: هوية كاملة في `info` مع ترخيص بمعرّف `SPDX`، وخادمان (محلي وإنتاج) أحدهما بمتغير، وثلاثة وسوم موصوفة، وعملية واحدة كاملة المراجع إلى `components` فيها معامل مسار وردّا نجاح وخطأ مشتركان.",
          en: "Write the head of an OpenAPI 3.1 document for a public library API: a complete `info` identity with an SPDX license identifier, two servers (local and production, one with a variable), three described tags, and one operation fully referencing `components` with a path parameter and shared success and error responses.",
        },
        requirements: {
          ar: [
            "`openapi: 3.1.0` منفصل عن `info.version`، وترخيص بـ`identifier` لا رابط فقط.",
            "كل وسم مستخدم في العملية معرّف جذريًا بوصف.",
            "لا شكل مكرر داخل العملية؛ كل شيء عبر `$ref` إلى `components`.",
          ],
          en: [
            "`openapi: 3.1.0` separate from `info.version`, and a license with `identifier`, not only a URL.",
            "Every tag used by the operation is defined at the root with a description.",
            "No duplicated shapes inside the operation; everything via `$ref` to `components`.",
          ],
        },
        hint: {
          ar: "ابدأ بالهيكل الجذري كاملًا قبل العملية؛ فالعملية الجيدة تُبنى من مراجع إلى مكتبة جاهزة لا من أشكال مرتجلة داخلها.",
          en: "Start with the complete root skeleton before the operation; a good operation is built from references into a ready library, not shapes improvised inside it.",
        },
        solution: {
          language: "yaml",
          code: `openapi: 3.1.0
info:
  title: Public Library API
  version: 1.2.0
  description: Catalog search, loans, and member accounts.
  contact:
    name: Library API Team
    email: api@library.example
  license:
    name: MIT
    identifier: MIT
servers:
  - url: http://127.0.0.1:8000/api/v1
    description: Local development
  - url: https://api.library.example/{version}
    description: Production
    variables:
      version:
        default: v1
        enum: [v1]
tags:
  - name: Catalog
    description: Book search and details.
  - name: Loans
    description: Borrowing and returns.
  - name: Members
    description: Member accounts and profiles.
paths:
  /catalog/books/{book_id}:
    get:
      tags: [Catalog]
      operationId: getBook
      summary: One book by id
      parameters:
        - $ref: "#/components/parameters/BookId"
      responses:
        "200":
          description: The book.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Book"
        "404":
          $ref: "#/components/responses/NotFound"
components:
  parameters:
    BookId:
      name: book_id
      in: path
      required: true
      schema:
        type: string
        format: uuid
  responses:
    NotFound:
      description: Resource not found.
      content:
        application/json:
          schema:
            $ref: "#/components/schemas/ErrorResponse"
  schemas:
    Book:
      type: object
      required: [id, title]
      properties:
        id:
          type: string
          format: uuid
        title:
          type: string
    ErrorResponse:
      type: object
      required: [code, message]
      properties:
        code:
          type: string
        message:
          type: string`,
          explanation: {
            ar: "هيكل جذري مكتمل الهوية والخوادم والوسوم، وعملية واحدة مبنية كليًا من مراجع إلى مكتبة مكونات فيها المعامل والرد المشترك والمخططان.",
            en: "A root skeleton with complete identity, servers, and tags, and one operation built entirely from references into a component library holding the parameter, shared response, and both schemas.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم وثيقة متنامية إلى ملفات دون كسر الأدوات",
          en: "Splitting a growing document into files without breaking tools",
        },
        prompt: {
          ar: "وثيقة سند ستضيف مجالات جديدة (مدفوعات وإشعارات) وبدأ ملفها الواحد يسبب نزاعات دمج أسبوعية. صمّم تقسيم ملفات: ما يبقى في الجذر، وما يخرج إلى ملفات بحسب المجال، وكيف تُكتب المراجع، وما خطوة `CI` التي تضمن ألا ينكسر مرجع وألا تتوقف الأدوات ذات الملف الواحد.",
          en: "Sanad's document will add new domains (payments, notifications) and its single file already causes weekly merge conflicts. Design a file split: what stays in the root, what moves to per-domain files, how references are written, and which CI step guarantees no reference breaks and single-file tools keep working.",
        },
        requirements: {
          ar: [
            "الجذر يحتفظ بالهيكل و`paths` فقط، والمخططات والردود والأمن في ملفات مجالات.",
            "مراجع نسبية صريحة بين الملفات، ولا مرجع إلى مسار مطلق أو رابط خارجي غير مثبّت الإصدار.",
            "خطوة تجميع وتدقيق في `CI` تفشل عند أي مرجع مكسور قبل الدمج.",
          ],
          en: [
            "The root keeps only the skeleton and `paths`; schemas, responses, and security live in domain files.",
            "Explicit relative references between files; no absolute paths or unpinned external URLs.",
            "A bundling and linting CI step that fails on any broken reference before merge.",
          ],
        },
        hint: {
          ar: "قسّم بحسب الملكية لا بحسب نوع العنصر فقط؛ فالمجال الذي يملكه فريق واحد يجب أن يعيش في ملفات يستطيع تعديلها دون لمس ملفات غيره.",
          en: "Split by ownership, not only by element type; a domain owned by one team should live in files it can edit without touching other teams' files.",
        },
        solution: {
          language: "yaml",
          code: `# Layout:
#   docs/api-contract/
#     openapi.yaml            root: info, servers, tags, paths, security
#     schemas/auth.yaml       User, RegisterRequest, LoginRequest
#     schemas/progress.yaml   CourseProgress, ExamResult, Certificate
#     schemas/common.yaml     ErrorResponse, HealthStatus
#     components/responses.yaml   BadRequest, Unauthorized, NotFound, ...
#     components/security.yaml    sessionCookie, csrfToken
#     components/parameters.yaml  CourseSlug, LessonSlug, ModuleId
#
# In openapi.yaml, references stay relative and explicit:
paths:
  /progress:
    get:
      tags: [Progress]
      operationId: listAllProgress
      responses:
        "200":
          description: Progress across all enrolled courses.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "./schemas/progress.yaml#/CourseProgress"
        "401":
          $ref: "./components/responses.yaml#/Unauthorized"
components:
  securitySchemes:
    sessionCookie:
      $ref: "./components/security.yaml#/sessionCookie"
# CI: bundle to one file + lint; any broken $ref fails the pull request.
# Tools that need a single file consume openapi.bundled.yaml, never the tree.`,
          explanation: {
            ar: "تقسيم بحسب المجال والملكية مع مراجع نسبية صريحة، وخطوة تجميع وتدقيق في `CI` تحوّل الشجرة إلى ملف واحد للأدوات وتفشل مبكرًا عند أي مرجع مكسور.",
            en: "A split by domain and ownership with explicit relative references, and a CI bundling-plus-linting step that turns the tree into one file for tools and fails early on any broken reference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وثيقة `OpenAPI` عقد قابل للتنفيذ آليًا لا نص توثيقي؛ وفي 3.1 مخططاتها هي `JSON Schema 2020-12` كاملة التوافق.",
      "الهيكل الجذري ثابت: `openapi` للمواصفة، و`info` لهوية الواجهة وإصدارها، و`servers` للبيئات، و`paths` للعمليات، و`components` للمكتبة القابلة لإعادة الاستخدام، و`tags` للتنظيم، و`webhooks` لطلبات الخادم البادئة.",
      "العقد أولًا يجعل الوثيقة مصدر الحقيقة ويتيح العمل المتوازي والمراجعة الرخيصة، والشيفرة أولًا أسرع لفريق واحد؛ وكلا المنهجين يخضع للتدقيق واختبارات العقد.",
      "كل شكل متكرر يعيش مرة واحدة في `components` ويُشار إليه بـ`$ref`، والمكونات غير المشار إليها ميتة تُحذف.",
      "الوثيقة الكبيرة تُقسَّم بحسب المجال والملكية بمراجع نسبية، وتُجمَّع في `CI` إلى ملف واحد للأدوات مع فشل مبكر عند أي مرجع مكسور.",
    ],
    takeawaysEn: [
      "An OpenAPI document is a machine-executable contract, not documentation prose; in 3.1 its schemas are fully JSON Schema 2020-12.",
      "The root structure is fixed: `openapi` for the specification, `info` for API identity and version, `servers` for environments, `paths` for operations, `components` for the reusable library, `tags` for organization, and `webhooks` for server-initiated requests.",
      "Contract-first makes the document the source of truth, enabling parallel work and cheap review; code-first is faster for one team; both submit to linting and contract tests.",
      "Every repeated shape lives once in `components` behind a `$ref`, and unreferenced components are dead weight to delete.",
      "A large document is split by domain and ownership with relative references, and bundled in CI into one file for tools, failing early on any broken reference.",
    ],
    glossary: [
      {
        term: "Contract-First",
        definition: {
          ar: "منهج تُكتب فيه وثيقة `OpenAPI` وتُراجَع وتُعتمَد قبل تنفيذ الخادم، فتكون مصدر الحقيقة الوحيد للطرفين.",
          en: "A workflow where the OpenAPI document is written, reviewed, and approved before the server is implemented, becoming the single source of truth for both sides.",
        },
      },
      {
        term: "Components",
        definition: {
          ar: "قسم المكتبة في الوثيقة: مخططات وردود ومعاملات ومخططات أمن قابلة لإعادة الاستخدام عبر مراجع `$ref`.",
          en: "The document's library section: schemas, responses, parameters, and security schemes reusable via `$ref` pointers.",
        },
      },
      {
        term: "$ref",
        definition: {
          ar: "مرجع `JSON Schema` يشير إلى عنصر معرّف في مكان آخر داخل الوثيقة أو في ملف خارجي نسبي.",
          en: "A JSON Schema reference pointing to an element defined elsewhere in the document or in a relative external file.",
        },
      },
      {
        term: "Bundling",
        definition: {
          ar: "تجميع وثيقة متعددة الملفات في ملف واحد مدمج المراجع لاستهلاك الأدوات التي تطلب ملفًا واحدًا.",
          en: "Combining a multi-file document into one self-contained file with inlined references for tools that require a single file.",
        },
      },
      {
        term: "Webhook",
        definition: {
          ar: "طلب `HTTP` يبادر به خادمك نحو عنوان يقدّمه العميل عند حدث ما، يصفه حقل `webhooks` الجديد في 3.1.",
          en: "An HTTP request your server initiates toward a client-provided URL on some event, described by the new-in-3.1 `webhooks` field.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// operation-inventory.js - inventory an embedded OpenAPI document
// Run: node operation-inventory.js
const doc = {
  openapi: "3.1.0",
  info: { title: "Sanad Academy API", version: "0.1.0" },
  paths: {
    "/health": { get: { operationId: "healthCheck", tags: ["Health"] } },
    "/auth/login": { post: { operationId: "loginUser", tags: ["Auth"] } },
    "/auth/me": { get: { operationId: "getCurrentUser", tags: ["Auth"] } },
    "/progress": { get: { operationId: "listAllProgress", tags: ["Progress"] } },
    "/progress/{course_slug}": {
      get: { operationId: "getCourseProgress", tags: ["Progress"] },
      put: { tags: ["Progress"] }, // missing operationId on purpose
    },
    "/certificates/{certificate_code}": {
      get: { operationId: "verifyCertificate", tags: ["Certificates"] },
    },
  },
};

const METHODS = ["get", "put", "post", "delete", "patch", "options", "head", "trace"];
const seen = new Map();
const byTag = new Map();
let operations = 0;
const problems = [];

for (const [path, item] of Object.entries(doc.paths)) {
  for (const method of METHODS) {
    const op = item[method];
    if (!op) continue;
    operations += 1;
    const where = method.toUpperCase() + " " + path;
    if (!op.operationId) problems.push(where + ": missing operationId");
    else if (seen.has(op.operationId))
      problems.push(where + ": duplicate operationId " + op.operationId);
    else seen.set(op.operationId, where);
    for (const tag of op.tags || ["(untagged)"])
      byTag.set(tag, (byTag.get(tag) || 0) + 1);
  }
}

console.log(doc.info.title + " v" + doc.info.version + " (OpenAPI " + doc.openapi + ")");
console.log("paths: " + Object.keys(doc.paths).length + ", operations: " + operations);
for (const [tag, count] of [...byTag].sort())
  console.log("  tag " + tag + ": " + count + " operation(s)");
console.log(problems.length ? "problems:\\n  " + problems.join("\\n  ") : "no problems");

// Output:
// Sanad Academy API v0.1.0 (OpenAPI 3.1.0)
// paths: 6, operations: 7
//   tag Auth: 2 operation(s)
//   tag Certificates: 1 operation(s)
//   tag Health: 1 operation(s)
//   tag Progress: 3 operation(s)
// problems:
//   PUT /progress/{course_slug}: missing operationId`,
    quiz: [
      {
        questionAr:
          "نشر فريق واجهته بإصدار `2.0.0` فغيّر حقل `openapi` من `3.1.0` إلى `2.0.0` «ليطابق الإصدار». ما الخطأ وما الصواب؟",
        questionEn:
          "A team shipped API version `2.0.0` and changed the `openapi` field from `3.1.0` to `2.0.0` 'to match the version'. What is wrong, and what is right?",
        optionsAr: [
          "لا خطأ؛ يجب أن يتطابق الحقلان دائمًا حتى لا تربك الأدوات",
          "حقل `openapi` إصدار المواصفة ويبقى `3.1.0`، وإصدار الواجهة مكانه `info.version` فقط",
          "الصواب حذف حقل `openapi` والاكتفاء بـ`info.version`",
          "الصواب كتابة `openapi: 3.1.0` في `info` ونقل الإصدار إلى `servers`",
        ],
        optionsEn: [
          "Nothing is wrong; the two fields must always match so tools are not confused",
          "The `openapi` field is the specification version and stays `3.1.0`; the API version belongs only in `info.version`",
          "The right move is deleting the `openapi` field and keeping only `info.version`",
          "The right move is writing `openapi: 3.1.0` inside `info` and moving the version to `servers`",
        ],
        answer: 1,
        explanationAr:
          "الحقلان مستقلان تمامًا: مواصفة الوثيقة شيء وإصدار منتجك شيء آخر، وحذف `openapi` يجعل الوثيقة غير صالحة أصلًا لأنه حقل إلزامي.",
        explanationEn:
          "The two fields are fully independent: the document's specification is one thing, your product's version another, and deleting `openapi` makes the document invalid since the field is required.",
      },
      {
        questionAr:
          "ثلاثة فرق (ويب وجوال وشريك خارجي) ستستهلك واجهة جديدة طويلة العمر، والخادم لم يُبنَ بعد. أي منهج تختار ولماذا؟",
        questionEn:
          "Three teams (web, mobile, and an external partner) will consume a new long-lived API, and the server is not built yet. Which workflow do you choose, and why?",
        optionsAr: [
          "الشيفرة أولًا، لأن توليد الوثيقة من الإطار أسرع دائمًا مهما تعدد المستهلكون",
          "لا منهج؛ يُترك كل فريق يستنتج الأشكال من المحادثات حتى يستقر الخادم",
          "يُبنى الخادم أولًا كاملًا ثم تُكتب الوثيقة من ذاكرة المطوّرين",
          "العقد أولًا: وثيقة تُراجَع من الفرق الثلاثة قبل البناء، فيعمل كل فريق بالتوازي ضدها وتُكتشف الخلافات حين يكون تغييرها رخيصًا",
        ],
        optionsEn: [
          "Code-first, because generating the document from the framework is always faster regardless of consumer count",
          "No workflow; each team infers shapes from chat until the server settles",
          "Build the whole server first, then write the document from developers' memory",
          "Contract-first: a document reviewed by all three teams before building, so each works in parallel against it and disagreements surface while changing them is cheap",
        ],
        answer: 3,
        explanationAr:
          "تعدد الفرق والمستهلكين الخارجيين وطول عمر الواجهة هي بالضبط شروط العقد أولًا؛ السرعة الأولية للشيفرة أولًا تُدفع لاحقًا كلفةَ تغييرات كاسرة مكتشفة بعد النشر.",
        explanationEn:
          "Multiple teams, external consumers, and a long-lived API are exactly the conditions for contract-first; code-first's initial speed is repaid later as breaking changes discovered after release.",
      },
      {
        questionAr:
          "وثيقة فيها قسم `components` غني بالمخططات، لكن العمليات تنسخ الأشكال داخلها ولا تشير إلى أي مكوّن. ما التشخيص؟",
        questionEn:
          "A document has a rich `components` section, but operations copy shapes inline and reference no component. What is the diagnosis?",
        optionsAr: [
          "المكونات ميتة: لا تصل للمستهلك إلا عبر `$ref`، والنسخ المكررة ستتباعد حتمًا عند أول إصلاح",
          "الوثيقة سليمة؛ الأدوات تدمج المكونات تلقائيًا في العمليات المتشابهة",
          "المشكلة في أسماء المكونات فقط ويكفي إعادة تسميتها",
          "يجب حذف `paths` والاكتفاء بالمكونات لأنها العقد الحقيقي",
        ],
        optionsEn: [
          "The components are dead: they reach consumers only via `$ref`, and the inline copies will inevitably diverge at the first fix",
          "The document is fine; tools automatically merge components into similar operations",
          "Only the component names are the problem; renaming them suffices",
          "`paths` should be deleted, keeping only components as the real contract",
        ],
        answer: 0,
        explanationAr:
          "لا آلية دمج تلقائي في المواصفة؛ المرجع الصريح هو وحده ما يربط المكوّن بعملية، وكل نسخة مكررة مصدر تباعد مستقبلي.",
        explanationEn:
          "The specification has no automatic merging; an explicit reference is the only thing joining a component to an operation, and every inline copy is a future divergence source.",
      },
      {
        questionAr:
          "بعد تقسيم الوثيقة إلى ملفات مجالات، شكا فريق أن أداة توليد العميل «لا ترى» المخططات الخارجية. ما الحل المهني دون التراجع عن التقسيم؟",
        questionEn:
          "After splitting the document into domain files, a team complains the client generator 'cannot see' external schemas. What is the professional fix without abandoning the split?",
        optionsAr: [
          "دمج كل شيء يدويًا في ملف واحد والعودة لنزاعات الدمج الأسبوعية",
          "نسخ المخططات الخارجية داخل كل عملية تحتاجها",
          "خطوة تجميع (`Bundling`) في `CI` تنتج ملفًا واحدًا مدمج المراجع تستهلكه الأداة، مع بقاء المصدر مقسمًا وفشل مبكر عند أي مرجع مكسور",
          "رفع الملفات إلى روابط عامة والإشارة إليها بعناوين مطلقة غير مثبّتة",
        ],
        optionsEn: [
          "Manually merge everything into one file and return to weekly merge conflicts",
          "Copy external schemas inline into every operation that needs them",
          "A bundling step in CI producing one self-contained file the tool consumes, while the source stays split and broken references fail early",
          "Upload the files to public links and reference them by unpinned absolute URLs",
        ],
        answer: 2,
        explanationAr:
          "التجميع يفصل راحة التأليف (ملفات مقسمة بحسب الملكية) عن حاجة الأدوات (ملف واحد)، والنسخ أو الروابط المطلقة يعيدان مشكلتي التباعد والهشاشة.",
        explanationEn:
          "Bundling separates authoring comfort (files split by ownership) from tool needs (one file), while copying or absolute URLs reintroduce divergence and fragility.",
      },
    ],
  },
  {
    slug: "openapi-schemas-components-reuse",
    titleAr:
      "المخططات وإعادة استخدام المكونات: `JSON Schema` والتركيب والتمييز",
    titleEn:
      "Schemas and component reuse: JSON Schema, composition, and discriminators",
    summaryAr:
      "كتابة مخططات دقيقة قابلة لإعادة الاستخدام في `OpenAPI 3.1` حيث المخطط هو `JSON Schema 2020-12` كاملًا: الأنواع والتنسيقات (`format`) و`required` و`enum` و`const` وقيود الأعداد والسلاسل، والتركيب بـ`allOf` و`oneOf` و`anyOf` مع `discriminator` للأنواع المتعددة الأشكال، وتمثيل القابلية للعدم بمصفوفة أنواع (`type: [string, null]`) بدل `nullable` القديمة، واستراتيجية تسمية وإعادة استخدام تمنع تضخم `components` وتباعد النسخ.",
    summaryEn:
      "Writing precise, reusable schemas in OpenAPI 3.1, where a schema is full JSON Schema 2020-12: types, formats, `required`, `enum`, `const`, and numeric/string constraints; composition with `allOf`, `oneOf`, and `anyOf` plus `discriminator` for polymorphic types; representing nullability with type arrays (`type: [string, null]`) instead of the old `nullable`; and a naming and reuse strategy that prevents `components` bloat and copy divergence.",
    duration: "125 دقيقة",
    source: "https://json-schema.org/",
    prerequisitesAr: [
      "الدرس السابق من هذه الوحدة: هيكل الوثيقة وقسم `components` ومراجع `$ref` والعقد أولًا.",
      "الوحدة الأولى من هذه الدورة وأساسيات `TypeScript` وطلاقة `JSON`، خاصة الفرق بين غياب الحقل وقيمته `null`.",
      "باك إند سابق في المسار الموجّه (`Node.js` أو `Django`) حتى تربط المخططات بنماذج وبيانات حقيقية.",
    ],
    prerequisitesEn: [
      "The previous lesson in this unit: document structure, the `components` section, `$ref` pointers, and contract-first.",
      "Unit 1 of this course, TypeScript basics, and JSON fluency—especially the difference between an absent field and a `null` value.",
      "A prior backend in the guided path (Node.js or Django) so you can tie schemas to real models and data.",
    ],
    objectivesAr: [
      "كتابة مخطط كائن كامل: `properties` و`required` و`additionalProperties` وقيود كل حقل بأنواع وتنسيقات صحيحة.",
      "التمييز بين `enum` و`const` وبين غياب الحقل و`null`، وتمثيل القابلية للعدم في 3.1 بمصفوفة أنواع.",
      "اختيار أداة التركيب الصحيحة: `allOf` للتمديد، و`oneOf` للبدائل الحصرية، و`anyOf` للبدائل المتداخلة، مع `discriminator`.",
      "تسمية المكونات وتنظيمها بحيث تُعاد ولا تتضخم: مخططات إدخال وإخراج منفصلة وقواعد واضحة لما يستحق مكوّنًا.",
      "قراءة مخططات عقد سند (`ErrorResponse` و`User` و`ExamResult`) ونقدها بمعايير هذا الدرس.",
    ],
    objectivesEn: [
      "Write a complete object schema: `properties`, `required`, `additionalProperties`, and per-field constraints with correct types and formats.",
      "Distinguish `enum` from `const` and an absent field from `null`, representing nullability in 3.1 with type arrays.",
      "Choose the right composition tool: `allOf` for extension, `oneOf` for exclusive alternatives, `anyOf` for overlapping ones, with `discriminator`.",
      "Name and organize components so they are reused without bloat: separate input/output schemas and clear rules for what earns a component.",
      "Read Sanad contract schemas (`ErrorResponse`, `User`, `ExamResult`) and critique them by this lesson's criteria.",
    ],
    explanationAr: [
      "المخطط (`Schema`) هو وحدة العقد الدقيقة: كل جسم طلب وردّ ومعامل في وثيقتك يصفه مخطط، وكل أداة — مدقق ومولّد أنواع وخادم وهمي ومختبر عقد — تقرأ المخططات قبل أي شيء آخر. في `OpenAPI 3.1` أصبح المخطط هو `JSON Schema` بإصدار `2020-12` دون تعديل: لم تعد هناك كلمات خاصة بـ`OpenAPI` داخل المخطط مثل `nullable` و`example` المفردة و`exclusiveMinimum` البوليانية من عصر 3.0، بل كلمات `JSON Schema` القياسية كلها متاحة: `const` و`examples` و`prefixItems` و`contains` و`if/then/else` وغيرها. هذا يعني أن مهارة كتابة المخططات مهارة قابلة للنقل لأي سياق `JSON Schema` آخر، وأن وثائق 3.0 القديمة تحتاج ترجمة واعية عند الترقية لا نسخًا أعمى.",
      "أساس المخطط الجيد ثلاث طبقات: **النوع** (`type`:‏ `string` و`number` و`integer` و`boolean` و`array` و`object` و`null`)، و**القيود** التي تضيّق النوع إلى ما تقبله فعلًا (`minLength` و`maxLength` و`pattern` للسلاسل، و`minimum` و`exclusiveMaximum` و`multipleOf` للأعداد، و`minItems` و`uniqueItems` للمصفوفات)، و**التنسيق** (`format`:‏ `uuid` و`email` و`date-time` و`uri`) الذي يوثّق المعنى الدلالي ويوجّه المولّدات لأنواع أغنى. فوقها تأتي بنية الكائن: `properties` تعرّف الحقول، و`required` تعلن أيها إلزامي الحضور، و`additionalProperties` يحسم مصير الحقول غير المعلنة — وحسمه صراحة قرار أمني وتطوري معًا: إغلاقه (`false`) في أجسام الطلب يمنع الإسناد الجماعي، وتركه مفتوحًا في الردود يمنحك حرية إضافة حقول دون كسر عملاء صارمين.",
      "حين لا يكفي مخطط واحد، تركّب: `allOf` يعني «كل هذه المخططات معًا» وهو أداة التمديد والوراثة (مخطط أساسي زائد حقول إضافية)، و`oneOf` يعني «واحد بالضبط من هذه البدائل» وهو أداة الأنواع المتعددة الأشكال (`Polymorphism`) مثل محتوى درس قد يكون فيديو أو نصًا أو اختبارًا، و`anyOf` يعني «واحد على الأقل» ويناسب البدائل المتداخلة التي قد تطابق أكثر من فرع. ومع `oneOf` يأتي `discriminator`: حقل مميّز (مثل `kind`) يخبر القارئ والمولّد أي فرع ينطبق دون تجربة كل الفروع، بشرط أن يكون الحقل إلزاميًا في كل فرع وقيمته ثابتة (`const`) أو معدودة (`enum`) فيه. إساءة اختيار الأداة — `anyOf` حيث يلزم `oneOf` مثلًا — تنتج عقودًا تقبل بيانات متناقضة وترفض بيانات سليمة، وتولّد أنواعًا مشوّهة في كل لغة.",
      "وأخيرًا حرفة إعادة الاستخدام: كل شكل يتكرر مرتين فأكثر أو يحمل اسمًا من مجال عملك (`CourseProgress` و`ExamResult` و`Certificate` في عقد سند) يستحق مكوّنًا مسمى في `components/schemas`، وكل شكل لمرة واحدة يبقى داخل عمليته حتى لا تتضخم المكتبة. افصل مخططات الإدخال عن الإخراج تسميةً وبنيةً (`RegisterRequest` مقابل `User`) لأن قيودهما واتجاه ثقتهما مختلفان، وسمِّ بثبات: أسماء `PascalCase` للمكونات، ولاحقات صريحة للاتجاه (`Request` و`Response` أو `In` و`Out`)، ولا أسماء مولّدة آليًا مثل `Schema1`. المخطط المسمى جيدًا وثيقة بحد ذاته: يقرأه مطوّر الواجهة فيفهم المجال دون فتح شيفرة الخادم.",
    ],
    explanationEn: [
      "The schema is the contract's precise unit: every request body, response, and parameter in your document is described by a schema, and every tool—validator, type generator, mock server, contract tester—reads schemas before anything else. In OpenAPI 3.1 a schema is unmodified JSON Schema 2020-12: the OpenAPI-specific keywords of the 3.0 era (`nullable`, singular `example`, boolean `exclusiveMinimum`) are gone, and the full standard vocabulary is available: `const`, `examples`, `prefixItems`, `contains`, `if/then/else`, and more. Schema-writing skill therefore transfers to any other JSON Schema context, and old 3.0 documents need conscious translation when upgraded, not blind copying.",
      "A good schema has three layers: **type** (`string`, `number`, `integer`, `boolean`, `array`, `object`, `null`), **constraints** narrowing the type to what you actually accept (`minLength`, `maxLength`, `pattern` for strings; `minimum`, `exclusiveMaximum`, `multipleOf` for numbers; `minItems`, `uniqueItems` for arrays), and **format** (`uuid`, `email`, `date-time`, `uri`) documenting semantic meaning and guiding generators to richer types. Above them sits object structure: `properties` defines fields, `required` declares which must be present, and `additionalProperties` decides the fate of undeclared fields—a decision both security-related and evolutionary: closing it (`false`) in request bodies prevents mass assignment, while leaving it open in responses grants freedom to add fields without breaking strict clients.",
      "When one schema is not enough, you compose: `allOf` means 'all of these schemas together' and is the extension/inheritance tool (a base schema plus extra fields), `oneOf` means 'exactly one of these alternatives' and is the polymorphism tool (lesson content that may be video, text, or quiz), and `anyOf` means 'at least one', fitting overlapping alternatives that may match several branches. With `oneOf` comes `discriminator`: a distinguishing field (such as `kind`) telling readers and generators which branch applies without trying every branch, provided the field is required in every branch with a `const` or `enum` value there. Choosing the wrong tool—`anyOf` where `oneOf` is needed, say—produces contracts that accept contradictory data, reject valid data, and generate mangled types in every language.",
      "Finally, the craft of reuse: any shape repeated twice or more, or carrying a name from your domain (`CourseProgress`, `ExamResult`, `Certificate` in Sanad's contract), earns a named component in `components/schemas`; any one-off shape stays inside its operation so the library does not bloat. Separate input from output schemas in name and structure (`RegisterRequest` versus `User`) because their constraints and trust direction differ, and name consistently: `PascalCase` component names, explicit direction suffixes (`Request`/`Response` or `In`/`Out`), and no machine-generated names like `Schema1`. A well-named schema is documentation in itself: a frontend developer reads it and understands the domain without opening server code.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط الكائن الكامل: حقول وقيود وغياب مقابل `null`",
          en: "The complete object schema: fields, constraints, absent vs `null`",
        },
        paragraphs: {
          ar: [
            "انظر إلى مخطط `User` في عقد سند نموذجًا: حقول إلزامية معلنة في `required` (`id` و`full_name` و`email` و`preferred_locale` و`created_at`)، ولكل حقل نوع وتنسيق وقيود (`id` بتنسيق `uuid`، و`email` بتنسيق `email` وحد أقصى للطول، و`preferred_locale` بقيم معدودة `enum`). لاحظ أن `required` يتكلم عن حضور الحقل لا عن قيمته: حقل إلزامي قد تكون قيمته `null` إن سمح نوعه بذلك، وحقل اختياري قد يغيب كليًا. الخلط بين «غائب» و«`null`» مصدر أخطاء كلاسيكي في العملاء: قرّر لكل حقل أي الحالات الثلاث تسمح بها — حاضر دائمًا، أو غائب أحيانًا، أو حاضر بقيمة `null` أحيانًا — وعبّر عن قرارك بالمخطط لا بالاتفاق الشفهي.",
            "في 3.1 تُعبَّر القابلية للعدم بمصفوفة أنواع: `type: [string, null]` تعني سلسلة أو عدمًا، وهي ترجمة `nullable: true` من 3.0 التي لم تعد موجودة في المواصفة. وبالمثل أصبح `exclusiveMinimum` عددًا لا قيمة بوليانية، و`example` المفردة داخل المخطط حلّت محلها `examples` مصفوفة. عند ترقية وثيقة 3.0 ابحث عن هذه الكلمات الثلاث وترجمها آليًا ثم راجِع الناتج؛ فأدوات 3.1 الصارمة قد تتجاهل `nullable` بصمت فيصبح حقلك غير قابل للعدم دون أن ينتبه أحد حتى ينهار عميل في الإنتاج.",
          ],
          en: [
            "Look at the `User` schema in Sanad's contract as a model: required fields declared in `required` (`id`, `full_name`, `email`, `preferred_locale`, `created_at`), each field with type, format, and constraints (`id` as `uuid` format, `email` as `email` format with a maximum length, `preferred_locale` with `enum` values). Note that `required` speaks about a field's presence, not its value: a required field may still be `null` if its type allows it, and an optional field may be absent entirely. Confusing 'absent' with '`null`' is a classic client bug source: decide for every field which of the three states you allow—always present, sometimes absent, or sometimes present as `null`—and express the decision in the schema, not in a verbal agreement.",
            "In 3.1 nullability is expressed with a type array: `type: [string, null]` means string or null, replacing 3.0's `nullable: true`, which no longer exists in the specification. Likewise `exclusiveMinimum` became a number rather than a boolean, and the singular in-schema `example` gave way to an `examples` array. When upgrading a 3.0 document, search for these three keywords, translate them mechanically, then review the result; strict 3.1 tools may silently ignore `nullable`, making your field non-nullable unnoticed until a client crashes in production.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `components:
  schemas:
    User:
      type: object
      required: [id, full_name, email, preferred_locale, created_at]
      properties:
        id:
          type: string
          format: uuid
        full_name:
          type: string
          minLength: 2
          maxLength: 100
        email:
          type: string
          format: email
          maxLength: 254
        preferred_locale:
          type: string
          enum: [ar, en]
        avatar_url:
          type: [string, "null"]   # 3.1 nullability: type array
          format: uri
        bio:
          type: string
          maxLength: 280
          # not in required: may be ABSENT, but never null when present
        created_at:
          type: string
          format: date-time
    HealthStatus:
      type: object
      required: [status, version]
      properties:
        status:
          type: string
          const: ok          # exactly one legal value
        version:
          type: string
          examples: ["0.1.0"]`,
          explanation: {
            ar: "ثلاث حالات مميزة بدقة: حقول إلزامية في `required`، وحقل حاضر دائمًا لكنه قابل للعدم بمصفوفة أنواع، وحقل اختياري قد يغيب ولا يكون `null` أبدًا، وقيمة وحيدة مشروعة بـ`const` بدل `enum` من عنصر واحد.",
            en: "Three precisely distinguished states: required fields in `required`, an always-present but nullable field via type array, an optional field that may be absent but never `null`, and a single legal value via `const` instead of a one-item `enum`.",
          },
          expectedOutput: `# Generated TypeScript (openapi-typescript style):
#   avatar_url: string | null;   // present, maybe null
#   bio?: string;                // maybe absent, never null
#   status: "ok";                // const becomes a literal type`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `nullable` ماتت في 3.1 ولا تُبعث",
            en: "Warning: `nullable` is dead in 3.1; do not resurrect it",
          },
          body: {
            ar: "كتابة `nullable: true` في وثيقة 3.1 خطأ صامت: الكلمة غير موجودة في المواصفة فتتجاهلها الأدوات الصارمة ويصبح الحقل غير قابل للعدم فعليًا. الصواب دائمًا مصفوفة أنواع `type: [string, null]`، وراجِع أي وثيقة مرقّاة من 3.0 بحثًا عن الكلمة قبل النشر.",
            en: "Writing `nullable: true` in a 3.1 document is a silent error: the keyword does not exist in the specification, so strict tools ignore it and the field becomes effectively non-nullable. The correct form is always a type array, `type: [string, null]`; search any document upgraded from 3.0 for the word before publishing.",
          },
        },
      },
      {
        title: {
          ar: "التركيب: `allOf` للتمديد و`oneOf` للبدائل مع `discriminator`",
          en: "Composition: `allOf` for extension, `oneOf` for alternatives with `discriminator`",
        },
        paragraphs: {
          ar: [
            "استخدم `allOf` حين يمدّ مخططٌ مخططًا آخر: نتيجة امتحان وحدة (`ExamResult`) ونتيجة امتحان نهائي (`FinalExamResult`) في عقد سند تتشاركان الدرجة وحدّ الاجتياز وحالة النجاح، ويضيف النهائي حقول الشهادة؛ فبدل نسخ الحقول المشتركة عرّف أساسًا واحدًا ومدّده. تنبيه دقيق: `allOf` لا «يدمج» الخصائص بمعنى الوراثة في لغات البرمجة، بل يطلب تحقق كل الفروع معًا؛ فإذا أغلقت الأساس بـ`additionalProperties: false` ثم أضفت حقولًا في فرع التمديد، رفض الأساس الحقول الجديدة وفشل كل شيء — لهذا تُترك مخططات الأساس القابلة للتمديد مفتوحة، أو يُستخدم `unevaluatedProperties: false` من `JSON Schema 2020-12` الذي يفهم التركيب فعلًا.",
            "واستخدم `oneOf` حين يكون الشكل واحدًا من بدائل حصرية، وأرفقه دائمًا بـ`discriminator` يسمّي حقل التمييز: محتوى درس إما فيديو بمدة ورابط، أو نص بجسم، أو اختبار بأسئلة — وحقل `kind` بقيمة ثابتة في كل فرع يخبر المولّد والقارئ أي نوع هذا دون تخمين. بدون المميّز تضطر الأدوات لتجربة كل فرع ضد البيانات، وتولّد أنواع اتحاد (`Union Types`) هشة، وترفض أحيانًا بيانات سليمة تطابق فرعين معًا. و`anyOf` احتفظ به للبدائل المتداخلة حقًا، مثل معرّف يقبل `uuid` أو سلسلة رقمية؛ فإن كانت البدائل حصرية بطبيعتها فـ`oneOf` مع مميّز هو العقد الصادق.",
          ],
          en: [
            "Use `allOf` when one schema extends another: a module exam result (`ExamResult`) and a final exam result (`FinalExamResult`) in Sanad's contract share score, pass threshold, and pass state, while the final adds certificate fields; instead of copying shared fields, define one base and extend it. A precise warning: `allOf` does not 'merge' properties in the programming-language inheritance sense; it demands every branch validate together. If you close the base with `additionalProperties: false` and then add fields in the extension branch, the base rejects the new fields and everything fails—which is why extensible bases stay open, or you use `unevaluatedProperties: false` from JSON Schema 2020-12, which truly understands composition.",
            "Use `oneOf` when the shape is exactly one of exclusive alternatives, always paired with a `discriminator` naming the distinguishing field: lesson content is either a video with duration and URL, a text with a body, or a quiz with questions—and a `kind` field with a fixed value per branch tells generators and readers which type this is without guessing. Without the discriminator, tools must try every branch against the data, generate fragile union types, and sometimes reject valid data matching two branches at once. Reserve `anyOf` for genuinely overlapping alternatives, such as an identifier accepting a `uuid` or a numeric string; if alternatives are exclusive by nature, `oneOf` with a discriminator is the honest contract.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `components:
  schemas:
    ExamResultBase:
      type: object
      required: [score_percent, pass_threshold, passed]
      properties:
        score_percent:
          type: number
          minimum: 0
          maximum: 100
        pass_threshold:
          type: number
          const: 60
        passed:
          type: boolean
    FinalExamResult:
      allOf:
        - $ref: "#/components/schemas/ExamResultBase"
        - type: object
          required: [certificate_issued]
          properties:
            certificate_issued:
              type: boolean
            certificate_code:
              type: [string, "null"]
    LessonContent:
      oneOf:
        - $ref: "#/components/schemas/VideoContent"
        - $ref: "#/components/schemas/TextContent"
        - $ref: "#/components/schemas/QuizContent"
      discriminator:
        propertyName: kind
        mapping:
          video: "#/components/schemas/VideoContent"
          text: "#/components/schemas/TextContent"
          quiz: "#/components/schemas/QuizContent"
    VideoContent:
      type: object
      required: [kind, url, duration_seconds]
      properties:
        kind:
          type: string
          const: video
        url:
          type: string
          format: uri
        duration_seconds:
          type: integer
          minimum: 1
    TextContent:
      type: object
      required: [kind, body]
      properties:
        kind:
          type: string
          const: text
        body:
          type: string
          minLength: 1
    QuizContent:
      type: object
      required: [kind, question_count]
      properties:
        kind:
          type: string
          const: quiz
        question_count:
          type: integer
          minimum: 1
          maximum: 100`,
          explanation: {
            ar: "`allOf` يمدّ أساس نتيجة الامتحان بحقول الشهادة دون نسخ، و`oneOf` مع `discriminator` و`mapping` صريح يجعل محتوى الدرس اتحادًا مميَّزًا (`Discriminated Union`) تولّده الأدوات بأنواع دقيقة في كل لغة.",
            en: "`allOf` extends the exam-result base with certificate fields without copying, and `oneOf` with `discriminator` plus explicit `mapping` makes lesson content a discriminated union that tools generate as precise types in every language.",
          },
          expectedOutput: `# {"kind": "video", "url": "https://cdn.example/l1.mp4", "duration_seconds": 236}
#   -> matches VideoContent only; generator emits a tagged union type.
# {"kind": "video", "body": "..."} -> invalid: VideoContent requires url.`,
        },
        table: {
          title: {
            ar: "اختيار أداة التركيب بحسب العلاقة بين الأشكال",
            en: "Choosing the composition tool by the relationship between shapes",
          },
          headers: {
            ar: ["الأداة", "المعنى", "استخدمها حين", "احذر"],
            en: ["Tool", "Meaning", "Use it when", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "`allOf`",
                "كل الفروع معًا",
                "تمديد أساس مشترك بحقول إضافية",
                "إغلاق الأساس بـ`additionalProperties: false` يكسر التمديد",
              ],
              cellsEn: [
                "`allOf`",
                "All branches together",
                "Extending a shared base with extra fields",
                "Closing the base with `additionalProperties: false` breaks extension",
              ],
            },
            {
              cellsAr: [
                "`oneOf` + `discriminator`",
                "فرع واحد بالضبط، معروف بحقل مميّز",
                "بدائل حصرية متعددة الأشكال",
                "غياب المميّز يجعل التوليد والتحقق تخمينًا هشًا",
              ],
              cellsEn: [
                "`oneOf` + `discriminator`",
                "Exactly one branch, known by a distinguishing field",
                "Exclusive polymorphic alternatives",
                "A missing discriminator makes generation and validation fragile guessing",
              ],
            },
            {
              cellsAr: [
                "`anyOf`",
                "فرع واحد على الأقل",
                "بدائل متداخلة قد تطابق أكثر من فرع",
                "استخدامه لبدائل حصرية يقبل بيانات متناقضة",
              ],
              cellsEn: [
                "`anyOf`",
                "At least one branch",
                "Overlapping alternatives that may match several branches",
                "Using it for exclusive alternatives accepts contradictory data",
              ],
            },
            {
              cellsAr: [
                "`not`",
                "لا يطابق هذا المخطط",
                "استبعاد شكل محدد صراحة",
                "إفراطه يجعل العقد غير قابل للقراءة والتوليد",
              ],
              cellsEn: [
                "`not`",
                "Must not match this schema",
                "Explicitly excluding one specific shape",
                "Overuse makes the contract unreadable and ungeneratable",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حقل التمييز إلزامي وثابت في كل فرع",
            en: "Tip: the discriminator field is required and fixed in every branch",
          },
          body: {
            ar: "لا يعمل `discriminator` إلا إذا كان الحقل موجودًا في `required` كل فرع وقيمته `const` أو `enum` ضيقة فيه، ويفضَّل `mapping` صريح يربط كل قيمة بمخططها بدل الاعتماد على تطابق الأسماء. عامل هذه الثلاثية كقاعدة مراجعة إلزامية لأي `oneOf` في وثيقتك.",
            en: "A `discriminator` only works if the field is in every branch's `required` with a `const` or narrow `enum` value there, preferably with an explicit `mapping` tying each value to its schema instead of relying on name matching. Treat this trio as a mandatory review rule for any `oneOf` in your document.",
          },
        },
      },
      {
        title: {
          ar: "استراتيجية التسمية وإعادة الاستخدام دون تضخم",
          en: "Naming and reuse strategy without bloat",
        },
        paragraphs: {
          ar: [
            "قاعدة الاستحقاق بسيطة: الشكل الذي يتكرر مرتين فأكثر، أو يحمل اسمًا من لغة المجال يفهمه الفريق كله، يصبح مكوّنًا مسمى؛ والشكل الأحادي الصغير يبقى داخل عمليته. بهذه القاعدة تبقى `components` مكتبة مقروءة لا مقبرة أشكال: في عقد سند تجد `ErrorResponse` واحدًا تخدمه كل الأخطاء، و`CourseProgress` و`Certificate` و`ExamResult` أسماء مجال واضحة، بينما تبقى أشكال صغيرة خاصة بعملية واحدة مكانها. وافصل الاتجاهين دائمًا: `RegisterRequest` إدخال مقيد بكلمة مرور بحد أدنى للطول، و`User` إخراج لا يعرف كلمة المرور أصلًا؛ دمجهما في مخطط واحد يسرّب حقولًا في اتجاه ويقيّد بلا داعٍ في الآخر.",
            "وحين تحتاج نسخة معدّلة من مكوّن — مثل `User` دون البريد للعرض العام، كما يفعل عقد سند بمخطط `PublicCertificateVerification` الذي يعيد الحد الأدنى فقط دون بريد أو معرّفات داخلية — لا تنسخ المكوّن وتعدّل النسخة، بل عرّف مخططًا جديدًا صريحًا باسمه الخاص يعلن حقوله المسموحة قائمةَ سماح. النسخ المعدّلة تتباعد بصمت عن أصلها، أما المخطط العام الصريح فوثيقة أمنية بحد ذاته: ما ليس فيه لا يخرج. راجِع مكتبة مكوناتك دوريًا: احذف الميت، وادمج المكرر، وأعد تسمية الغامض — فالمكتبة النظيفة هي ما يجعل الوثيقة كلها قابلة للصيانة.",
          ],
          en: [
            "The earning rule is simple: a shape repeated twice or more, or carrying a domain-language name the whole team understands, becomes a named component; a small one-off shape stays inside its operation. By this rule `components` stays a readable library, not a graveyard of shapes: in Sanad's contract you find one `ErrorResponse` serving every error, and `CourseProgress`, `Certificate`, `ExamResult` as clear domain names, while small single-operation shapes stay put. Always separate directions: `RegisterRequest` is input constrained with a minimum password length, `User` is output that does not know passwords exist; merging them into one schema leaks fields in one direction and over-constrains in the other.",
            "When you need a modified variant of a component—such as `User` without email for public display, as Sanad's contract does with `PublicCertificateVerification` returning only the minimum without email or internal identifiers—do not copy the component and edit the copy; define a new explicit schema under its own name declaring its allowed fields as an allowlist. Edited copies silently diverge from their origin, while an explicit public schema is a security document in itself: what is not in it does not leave. Review your component library periodically: delete the dead, merge duplicates, rename the vague—a clean library is what keeps the whole document maintainable.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `components:
  schemas:
    ErrorResponse:
      type: object
      required: [code, message]
      properties:
        code:
          type: string
          examples: [VALIDATION_ERROR, NOT_FOUND, CONFLICT]
        message:
          type: string
        field_errors:
          type: object
          additionalProperties:
            type: array
            items:
              type: string
    RegisterRequest:
      type: object
      required: [full_name, email, password]
      additionalProperties: false
      properties:
        full_name:
          type: string
          minLength: 2
          maxLength: 100
        email:
          type: string
          format: email
          maxLength: 254
        password:
          type: string
          format: password
          minLength: 10
          maxLength: 128
          writeOnly: true
    PublicCertificateVerification:
      type: object
      required: [certificate_code, course_title, issued_at, valid]
      properties:
        certificate_code:
          type: string
          examples: [SA-HTML-2026-95A3F1]
        course_title:
          type: string
        issued_at:
          type: string
          format: date-time
        valid:
          type: boolean
      # Allowlist on purpose: no email, no internal ids, nothing else.`,
          explanation: {
            ar: "ثلاثة أنماط إعادة استخدام: مخطط خطأ واحد لكل الواجهة، ومخطط إدخال مغلق بـ`additionalProperties: false` وكلمة مرور `writeOnly`، ومخطط عرض عام صريح قائمةَ سماح بدل نسخة معدّلة من مخطط داخلي.",
            en: "Three reuse patterns: one error schema for the whole API, a closed input schema with `additionalProperties: false` and a `writeOnly` password, and an explicit public-view schema as an allowlist instead of an edited copy of an internal schema.",
          },
          expectedOutput: `# POST /auth/register with {"is_admin": true, ...}
#   -> rejected: additionalProperties false (mass assignment blocked).
# GET /certificates/SA-HTML-2026-95A3F1
#   -> only code, course, date, validity. No email can leak: it is not declared.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: أغلق أجسام الطلب وافتح الردود بحذر",
            en: "Security: close request bodies, open responses carefully",
          },
          body: {
            ar: "`additionalProperties: false` في مخططات الإدخال يمنع الإسناد الجماعي وحقن حقول غير مقصودة، و`writeOnly: true` يعلن أن الحقل يُرسَل ولا يُعاد أبدًا ككلمات المرور. في الردود اترك الإغلاق لاحقًا إن احتجت حرية إضافة حقول، لكن لا تترك مخطط إدخال مفتوحًا دون سبب موثق.",
            en: "`additionalProperties: false` in input schemas prevents mass assignment and unintended field injection, and `writeOnly: true` declares a field is sent but never returned, like passwords. In responses, defer closing if you need freedom to add fields, but never leave an input schema open without a documented reason.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قيود غائبة: كل سلسلة بلا حدود وكل عدد بلا مدى",
          en: "Missing constraints: every string unbounded, every number rangeless",
        },
        body: {
          ar: "مخطط يقول `type: string` فقط يقبل ميغابايتات من النص وحقولًا فارغة وقيمًا عبثية، وينقل عبء الدفاع إلى كل طبقة لاحقة. ضع حدودًا واقعية لكل حقل (`minLength` و`maxLength` و`pattern` ومدى عددي) مستمدة من قواعد المجال؛ فالقيد في العقد حماية وتوثيق وتوليد أنواع أدق في آن واحد.",
          en: "A schema saying only `type: string` accepts megabytes of text, empty fields, and nonsense values, shifting the defense burden to every later layer. Put realistic bounds on every field (`minLength`, `maxLength`, `pattern`, numeric ranges) drawn from domain rules; a constraint in the contract is protection, documentation, and sharper generated types at once.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "`enum` مفتوحة النمو دون خطة توافق",
          en: "An `enum` that grows without a compatibility plan",
        },
        body: {
          ar: "إضافة قيمة جديدة إلى `enum` في ردّ قد تكسر عملاء يفترضون قائمة مغلقة ويفشلون عند قيمة مجهولة. وثّق في وصف الحقل أن القيم قد تتسع، واطلب من العملاء معاملة المجهول بتسامح، وفكّر قبل إغلاق أي قائمة في العقد: هل هي مغلقة بطبيعة المجال أم مفتوحة للنمو؟",
          en: "Adding a new `enum` value in a response can break clients assuming a closed list that fail on unknown values. Document in the field description that values may grow, ask clients to tolerate unknowns, and think before closing any list in the contract: is it closed by the domain's nature, or open to growth?",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مخطط واحد للإدخال والإخراج يسرّب ويقيّد",
          en: "One schema for input and output leaks and over-constrains",
        },
        body: {
          ar: "إعادة استخدام مخطط `User` نفسه جسمًا لطلب التحديث تعني أن العميل يستطيع إرسال `id` وحقول حالة داخلية، وأن حقول الإخراج الإلزامية تفرض على الإدخال بلا معنى. افصل دائمًا بمخططات اتجاه صريحة، واجعل كل مخطط إدخال قائمة سماح مغلقة بما تقبله فقط.",
          en: "Reusing the `User` schema itself as an update request body lets clients send `id` and internal state fields, and forces output-required fields onto input meaninglessly. Always separate with explicit direction schemas, and make every input schema a closed allowlist of only what you accept.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مخططات طلب وإخراج لدرس قابل للنشر",
          en: "Request and output schemas for a publishable lesson",
        },
        prompt: {
          ar: "عرّف مكوّنين: `LessonCreateRequest` مغلقًا بقيود كاملة (عنوان ومدة ومستوى معدود وحقل وصف اختياري قابل للغياب لا للعدم)، و`Lesson` للإخراج بحقول إلزامية وحقل `published_at` حاضر دائمًا لكنه قابل للعدم قبل النشر، مع تنسيقات صحيحة لكل حقل.",
          en: "Define two components: a closed `LessonCreateRequest` with full constraints (title, duration, enumerated level, and an optional description that may be absent but never null), and a `Lesson` output schema with required fields and a `published_at` that is always present but nullable before publishing, with correct formats throughout.",
        },
        requirements: {
          ar: [
            "مخطط الإدخال مغلق بـ`additionalProperties: false` وكل حقل مقيد بحدود واقعية.",
            "الفرق بين الغياب و`null` معبَّر عنه بدقة في الحقلين المعنيين.",
            "لا حقل داخلي في مخطط الإخراج، و`id` بتنسيق `uuid` والتواريخ بتنسيق `date-time`.",
          ],
          en: [
            "The input schema is closed with `additionalProperties: false` and every field realistically bounded.",
            "The absent-vs-`null` distinction is expressed precisely in both relevant fields.",
            "No internal field in the output schema; `id` as `uuid` format and timestamps as `date-time`.",
          ],
        },
        hint: {
          ar: "اسأل عن كل حقل: هل يحضر دائمًا؟ هل يقبل `null`؟ ما حدوده الواقعية؟ ثم ترجم الإجابات الثلاث إلى `required` ومصفوفة أنواع وقيود.",
          en: "Ask of every field: is it always present? May it be `null`? What are its realistic bounds? Then translate the three answers into `required`, type arrays, and constraints.",
        },
        solution: {
          language: "yaml",
          code: `components:
  schemas:
    LessonCreateRequest:
      type: object
      required: [title, duration_minutes, level]
      additionalProperties: false
      properties:
        title:
          type: string
          minLength: 3
          maxLength: 140
        duration_minutes:
          type: integer
          minimum: 1
          maximum: 600
        level:
          type: string
          enum: [beginner, intermediate, advanced]
        description:
          type: string
          maxLength: 500
          # optional: may be absent, never null
    Lesson:
      type: object
      required: [id, title, duration_minutes, level, published_at, created_at]
      properties:
        id:
          type: string
          format: uuid
        title:
          type: string
        duration_minutes:
          type: integer
        level:
          type: string
          enum: [beginner, intermediate, advanced]
        published_at:
          type: [string, "null"]
          format: date-time
          description: Null while the lesson is a draft.
        created_at:
          type: string
          format: date-time`,
          explanation: {
            ar: "إدخال مغلق مقيد بالكامل، وإخراج بحقل نشر حاضر دائمًا وقابل للعدم بمصفوفة أنواع، ووصف اختياري يغيب ولا يكون `null` — الحالات الثلاث مميزة في العقد نفسه.",
            en: "Fully constrained closed input, output with an always-present nullable publish timestamp via type array, and an optional description that is absent rather than `null`—all three states distinguished in the contract itself.",
          },
        },
      },
      {
        title: {
          ar: "اتحاد مميَّز لوسائل دفع متعددة الأشكال",
          en: "A discriminated union for polymorphic payment methods",
        },
        prompt: {
          ar: "صمّم مخطط `PaymentMethod` باتحاد `oneOf` ومميّز `type` لثلاثة فروع: بطاقة (آخر أربعة أرقام وشهر وسنة انتهاء مقيدان)، ومحفظة (بريد مقيد بتنسيق)، وتحويل بنكي (رقم `IBAN` بنمط)، بحيث يولّد اتحادًا مميَّزًا دقيقًا ولا يقبل فرعًا متناقضًا.",
          en: "Design a `PaymentMethod` schema as a `oneOf` union with a `type` discriminator for three branches: card (last four digits, bounded expiry month and year), wallet (format-constrained email), and bank transfer (pattern-constrained IBAN), so it generates a precise discriminated union and accepts no contradictory branch.",
        },
        requirements: {
          ar: [
            "`discriminator` مع `mapping` صريح، وحقل التمييز `const` وإلزامي في كل فرع.",
            "قيود واقعية لكل حقل: نمط للأرقام الأربعة ومدى للشهر والسنة وتنسيق للبريد.",
            "لا فرع يقبل حقول فرع آخر ضمنيًا دون قصد موثق.",
          ],
          en: [
            "A `discriminator` with explicit `mapping`; the distinguishing field is `const` and required in every branch.",
            "Realistic constraints per field: a pattern for the four digits, ranges for month and year, email format.",
            "No branch implicitly accepts another branch's fields without documented intent.",
          ],
        },
        hint: {
          ar: "ابدأ بحقل التمييز وقيمه الثابتة في كل فرع، ثم حقول الفرع وقيودها؛ فالاتحاد الجيد يُقرأ من المميّز إلى الفروع لا العكس.",
          en: "Start with the discriminator field and its fixed value in each branch, then branch fields and constraints; a good union reads from discriminator to branches, not the reverse.",
        },
        solution: {
          language: "yaml",
          code: `components:
  schemas:
    PaymentMethod:
      oneOf:
        - $ref: "#/components/schemas/CardPayment"
        - $ref: "#/components/schemas/WalletPayment"
        - $ref: "#/components/schemas/BankTransferPayment"
      discriminator:
        propertyName: type
        mapping:
          card: "#/components/schemas/CardPayment"
          wallet: "#/components/schemas/WalletPayment"
          bank_transfer: "#/components/schemas/BankTransferPayment"
    CardPayment:
      type: object
      required: [type, last4, exp_month, exp_year]
      additionalProperties: false
      properties:
        type:
          type: string
          const: card
        last4:
          type: string
          pattern: "^[0-9]{4}$"
        exp_month:
          type: integer
          minimum: 1
          maximum: 12
        exp_year:
          type: integer
          minimum: 2026
          maximum: 2100
    WalletPayment:
      type: object
      required: [type, email]
      additionalProperties: false
      properties:
        type:
          type: string
          const: wallet
        email:
          type: string
          format: email
          maxLength: 254
    BankTransferPayment:
      type: object
      required: [type, iban]
      additionalProperties: false
      properties:
        type:
          type: string
          const: bank_transfer
        iban:
          type: string
          pattern: "^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$"`,
          explanation: {
            ar: "اتحاد مميَّز كامل الثلاثية: مميّز وربط صريح وقيمة ثابتة إلزامية في كل فرع، وفروع مغلقة بقيود واقعية فلا تتسرب حقول فرع إلى آخر.",
            en: "A complete discriminated-union trio: discriminator, explicit mapping, and a required fixed value per branch, with closed branches and realistic constraints so no branch's fields leak into another.",
          },
        },
      },
    ],
    takeawaysAr: [
      "في `OpenAPI 3.1` المخطط هو `JSON Schema 2020-12` كاملًا؛ كلمات 3.0 الخاصة مثل `nullable` لم تعد موجودة والقابلية للعدم مصفوفة أنواع.",
      "المخطط الجيد ثلاث طبقات: نوع وقيود واقعية وتنسيق دلالي، فوق بنية كائن تحسم `required` و`additionalProperties` صراحة.",
      "الغياب و`null` والحضور الدائم ثلاث حالات مختلفة؛ عبّر عن اختيارك لكل حقل في المخطط لا في اتفاق شفهي.",
      "`allOf` للتمديد، و`oneOf` مع `discriminator` و`mapping` للبدائل الحصرية، و`anyOf` للمتداخلة فقط.",
      "كل شكل متكرر أو مسمى بلغة المجال مكوّن في `components`، ومخططات الإدخال والإخراج منفصلة دائمًا ومغلقة الإدخال قائمةَ سماح.",
    ],
    takeawaysEn: [
      "In OpenAPI 3.1 a schema is full JSON Schema 2020-12; 3.0-specific keywords like `nullable` no longer exist and nullability is a type array.",
      "A good schema has three layers—type, realistic constraints, semantic format—over object structure that settles `required` and `additionalProperties` explicitly.",
      "Absent, `null`, and always-present are three different states; express your choice per field in the schema, not in a verbal agreement.",
      "`allOf` for extension, `oneOf` with `discriminator` and `mapping` for exclusive alternatives, `anyOf` only for overlapping ones.",
      "Every repeated or domain-named shape is a component in `components`, and input/output schemas are always separate, with input closed as an allowlist.",
    ],
    glossary: [
      {
        term: "JSON Schema 2020-12",
        definition: {
          ar: "إصدار مواصفة `JSON Schema` الذي تتوافق معه مخططات `OpenAPI 3.1` كليًا دون كلمات خاصة إضافية.",
          en: "The JSON Schema specification version that OpenAPI 3.1 schemas fully align with, with no extra special keywords.",
        },
      },
      {
        term: "Discriminator",
        definition: {
          ar: "حقل مميّز في اتحاد `oneOf` يحدد أي فرع ينطبق على البيانات، بقيمة ثابتة إلزامية في كل فرع.",
          en: "A distinguishing field in a `oneOf` union identifying which branch applies to the data, with a required fixed value per branch.",
        },
      },
      {
        term: "additionalProperties",
        definition: {
          ar: "كلمة تحسم مصير حقول الكائن غير المعلنة؛ إغلاقها بـ`false` في الإدخال يمنع الإسناد الجماعي.",
          en: "The keyword deciding the fate of undeclared object fields; closing it with `false` in input prevents mass assignment.",
        },
      },
      {
        term: "Type Array",
        definition: {
          ar: "تمثيل 3.1 للقابلية للعدم والأنواع المتعددة، مثل `type: [string, null]` بدل `nullable` القديمة.",
          en: "The 3.1 representation of nullability and multiple types, such as `type: [string, null]` instead of the old `nullable`.",
        },
      },
      {
        term: "Allowlist Schema",
        definition: {
          ar: "مخطط يعلن صراحة الحقول المسموحة فقط، خاصة للعرض العام، فما ليس فيه لا يخرج أبدًا.",
          en: "A schema explicitly declaring only the allowed fields, especially for public views, so whatever is not in it never leaves.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// mini-validator.js - a tiny JSON-Schema-style validator
// Run: node mini-validator.js
function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (Number.isInteger(value)) return "integer";
  return typeof value;
}

function validate(schema, value, path, errors) {
  path = path || "$";
  errors = errors || [];
  if (schema.const !== undefined && value !== schema.const)
    errors.push(path + ": expected const " + JSON.stringify(schema.const));
  if (schema.enum && !schema.enum.includes(value))
    errors.push(path + ": " + JSON.stringify(value) + " not in enum");
  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = typeOf(value);
    const ok = allowed.some((t) => t === actual || (t === "number" && actual === "integer"));
    if (!ok) {
      errors.push(path + ": expected " + allowed.join("|") + ", got " + actual);
      return errors;
    }
  }
  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength)
      errors.push(path + ": shorter than minLength " + schema.minLength);
    if (schema.maxLength !== undefined && value.length > schema.maxLength)
      errors.push(path + ": longer than maxLength " + schema.maxLength);
    if (schema.pattern && !new RegExp(schema.pattern).test(value))
      errors.push(path + ": does not match pattern " + schema.pattern);
  }
  if (typeof value === "number") {
    if (schema.minimum !== undefined && value < schema.minimum)
      errors.push(path + ": below minimum " + schema.minimum);
    if (schema.maximum !== undefined && value > schema.maximum)
      errors.push(path + ": above maximum " + schema.maximum);
  }
  if (typeOf(value) === "object") {
    for (const key of schema.required || [])
      if (!(key in value)) errors.push(path + ": missing required " + key);
    for (const [key, sub] of Object.entries(schema.properties || {}))
      if (key in value) validate(sub, value[key], path + "." + key, errors);
    if (schema.additionalProperties === false)
      for (const key of Object.keys(value))
        if (!(schema.properties || {})[key])
          errors.push(path + ": additional property " + key + " not allowed");
  }
  if (Array.isArray(value) && schema.items)
    value.forEach((item, i) => validate(schema.items, item, path + "[" + i + "]", errors));
  if (schema.allOf) schema.allOf.forEach((s) => validate(s, value, path, errors));
  if (schema.oneOf) {
    const matches = schema.oneOf.filter((s) => validate(s, value, path, []).length === 0);
    if (matches.length !== 1)
      errors.push(path + ": oneOf matched " + matches.length + " branches, expected 1");
  }
  return errors;
}

const lessonIn = {
  type: "object",
  required: ["title", "duration_minutes", "level"],
  additionalProperties: false,
  properties: {
    title: { type: "string", minLength: 3, maxLength: 140 },
    duration_minutes: { type: "integer", minimum: 1, maximum: 600 },
    level: { type: "string", enum: ["beginner", "intermediate", "advanced"] },
    published_at: { type: ["string", "null"] },
  },
};

const cases = [
  { title: "OpenAPI Schemas", duration_minutes: 55, level: "intermediate", published_at: null },
  { title: "x", duration_minutes: 0, level: "expert", is_admin: true },
  { duration_minutes: 30, level: "beginner" },
];
cases.forEach((data, i) => {
  const errors = validate(lessonIn, data);
  console.log("case " + (i + 1) + ": " + (errors.length ? "INVALID" : "valid"));
  errors.forEach((e) => console.log("  " + e));
});

// Output:
// case 1: valid
// case 2: INVALID
//   $.title: shorter than minLength 3
//   $.duration_minutes: below minimum 1
//   $.level: "expert" not in enum
//   $: additional property is_admin not allowed
// case 3: INVALID
//   $: missing required title`,
    quiz: [
      {
        questionAr:
          "وثيقة 3.1 فيها حقل `avatar_url` مع `nullable: true`، والعملاء ينهارون حين يصل `null` رغم أن الخادم يرسله مشروعًا. ما التشخيص والإصلاح؟",
        questionEn:
          "A 3.1 document has an `avatar_url` field with `nullable: true`, and clients crash when `null` arrives even though the server sends it legitimately. What is the diagnosis and fix?",
        optionsAr: [
          "الخادم مخطئ ويجب ألا يرسل `null` أبدًا في أي حقل",
          "يكفي إضافة `required` للحقل حتى تقبل الأدوات العدم",
          "`nullable` كلمة 3.0 غير موجودة في 3.1 فتجاهلتها الأدوات؛ الصواب `type: [string, null]`",
          "المشكلة في تنسيق `uri` ويجب حذفه ليقبل الحقل العدم",
        ],
        optionsEn: [
          "The server is wrong and must never send `null` in any field",
          "Adding the field to `required` suffices for tools to accept null",
          "`nullable` is a 3.0 keyword absent from 3.1, so tools ignored it; the fix is `type: [string, null]`",
          "The `uri` format is the problem and must be removed for the field to accept null",
        ],
        answer: 2,
        explanationAr:
          "في 3.1 القابلية للعدم مصفوفة أنواع فقط؛ `required` يتكلم عن الحضور لا القيمة، والتنسيق لا علاقة له بقبول `null`.",
        explanationEn:
          "In 3.1 nullability is only a type array; `required` speaks about presence, not value, and format has nothing to do with accepting `null`.",
      },
      {
        questionAr:
          "مخطط أساس مغلق بـ`additionalProperties: false` مُدّ بـ`allOf` وفرع يضيف حقلًا جديدًا، فأصبح كل مثال سليم مرفوضًا. لماذا؟",
        questionEn:
          "A base schema closed with `additionalProperties: false` was extended via `allOf` with a branch adding a new field, and now every valid example is rejected. Why?",
        optionsAr: [
          "`allOf` يطلب تحقق كل الفروع معًا، والأساس المغلق يرفض الحقل الجديد لأنه غير معلن فيه؛ الحل ترك الأساس مفتوحًا أو `unevaluatedProperties: false`",
          "`allOf` لا يعمل إلا مع ثلاثة فروع فأكثر",
          "الحقل الجديد يحتاج `required` في الأساس حتى يُقبل",
          "المشكلة ترتيب الفروع ويكفي تقديم فرع التمديد أولًا",
        ],
        optionsEn: [
          "`allOf` demands every branch validate together, and the closed base rejects the new field as undeclared in it; the fix is leaving the base open or using `unevaluatedProperties: false`",
          "`allOf` only works with three or more branches",
          "The new field needs to be in the base's `required` to be accepted",
          "Branch order is the problem; putting the extension branch first suffices",
        ],
        answer: 0,
        explanationAr:
          "`allOf` تركيب تحقق لا وراثة دمج؛ الإغلاق في الأساس يرى حقول التمديد غريبة، و`unevaluatedProperties` هي الأداة المصممة لهذا التفاعل في 2020-12.",
        explanationEn:
          "`allOf` is validation composition, not merging inheritance; closing the base sees extension fields as foreign, and `unevaluatedProperties` is the 2020-12 tool designed for this interaction.",
      },
      {
        questionAr:
          "حقل `bio` اختياري: الخادم يحذفه أحيانًا ويرسله `null` أحيانًا أخرى، والعملاء يتعاملون مع الحالتين بطرق مختلفة ومتضاربة. ما قرار العقد السليم؟",
        questionEn:
          "An optional `bio` field: the server sometimes omits it and sometimes sends `null`, and clients handle the two states in different, conflicting ways. What is the sound contract decision?",
        optionsAr: [
          "ترك الحالتين؛ مرونة الخادم ميزة والعملاء يتأقلمون",
          "جعل الحقل إلزاميًا و`null` دائمًا حتى في وجود قيمة",
          "حذف الحقل من العقد وإرساله سرًا لمن يحتاجه",
          "اختيار حالة واحدة معلنة: إما غياب عند عدم الوجود (اختياري غير قابل للعدم) أو حضور دائم قابل للعدم، وتثبيتها في المخطط",
        ],
        optionsEn: [
          "Keep both states; server flexibility is a feature and clients adapt",
          "Make the field required and always `null`, even when a value exists",
          "Remove the field from the contract and send it secretly to whoever needs it",
          "Choose one declared state—either absence when missing (optional, non-nullable) or always-present nullable—and fix it in the schema",
        ],
        answer: 3,
        explanationAr:
          "حالتان لمعنى واحد عبء على كل عميل ومصدر أخطاء؛ العقد الصادق يختار تمثيلًا واحدًا للعدم ويعبّر عنه بـ`required` ومصفوفة الأنواع بدقة.",
        explanationEn:
          "Two states for one meaning burden every client and breed bugs; an honest contract picks one representation of nothingness and expresses it precisely with `required` and type arrays.",
      },
      {
        questionAr:
          "اتحاد محتوى درس بـ`anyOf` لبدائل فيديو ونص واختبار حصرية، وبيانات تجمع حقول فيديو ونص قُبلت كسليمة. ما الخلل؟",
        questionEn:
          "A lesson-content union uses `anyOf` for exclusive video/text/quiz alternatives, and data combining video and text fields was accepted as valid. What is the flaw?",
        optionsAr: [
          "لا خلل؛ قبول البيانات المختلطة مرونة مقصودة دائمًا",
          "`anyOf` يقبل تطابق فرع واحد على الأقل فتمر البيانات المتناقضة؛ البدائل الحصرية تحتاج `oneOf` مع `discriminator` وقيمة ثابتة لكل فرع",
          "المشكلة غياب `additionalProperties` فقط و`anyOf` بريئة",
          "الحل تحويل الاتحاد إلى `allOf` حتى تتحقق كل الفروع معًا",
        ],
        optionsEn: [
          "No flaw; accepting mixed data is always intended flexibility",
          "`anyOf` accepts matching at least one branch, so contradictory data passes; exclusive alternatives need `oneOf` with a `discriminator` and a fixed value per branch",
          "Only the missing `additionalProperties` is the problem; `anyOf` is innocent",
          "Convert the union to `allOf` so all branches validate together",
        ],
        answer: 1,
        explanationAr:
          "أداة التركيب يجب أن تطابق علاقة الأشكال: حصرية تعني `oneOf` مميَّزًا، و`allOf` سيطلب حقول كل الأنواع معًا وهو عكس المقصود تمامًا.",
        explanationEn:
          "The composition tool must match the shapes' relationship: exclusivity means discriminated `oneOf`, while `allOf` would demand every type's fields together—the exact opposite of intent.",
      },
    ],
  },
  {
    slug: "openapi-parameters-request-bodies",
    titleAr: "المعاملات وأجسام الطلب: المواضع والتسلسل وأنواع المحتوى",
    titleEn:
      "Parameters and request bodies: locations, serialization, and content types",
    summaryAr:
      "تصميم مدخلات العمليات بدقة عقدية: معاملات المسار والاستعلام والترويسة والكوكيز ومتى يصلح كل موضع، وأنماط التسلسل (`style` و`explode`) التي تحدد كيف تتحول المصفوفات والكائنات إلى نص في العنوان والترويسات، وأجسام الطلب (`requestBody`) بأنواع محتواها (`application/json` و`application/x-www-form-urlencoded` و`multipart/form-data`) ورفع الملفات، وقيود التحقق التي تحمي الخادم وتوثّق العقد في آن واحد.",
    summaryEn:
      "Designing operation inputs with contract precision: path, query, header, and cookie parameters and when each location fits; serialization styles (`style` and `explode`) deciding how arrays and objects become text in URLs and headers; request bodies (`requestBody`) with their content types (`application/json`, `application/x-www-form-urlencoded`, `multipart/form-data`) and file uploads; and validation constraints that protect the server while documenting the contract.",
    duration: "125 دقيقة",
    source: "https://spec.openapis.org/oas/latest.html",
    prerequisitesAr: [
      "الدرسان السابقان من هذه الوحدة: هيكل الوثيقة والمكونات والمخططات والقيود وإعادة الاستخدام.",
      "الوحدة الأولى من هذه الدورة: تصميم المسارات ومعاملات الاستعلام للتصفية والترقيم والفرز.",
      "أساسيات `TypeScript` وطلاقة `JSON` وباك إند سابق (`Node.js` أو `Django`) في المسار الموجّه.",
    ],
    prerequisitesEn: [
      "The two previous lessons in this unit: document structure, components, schemas, constraints, and reuse.",
      "Unit 1 of this course: path design and query parameters for filtering, pagination, and sorting.",
      "TypeScript basics, JSON fluency, and a prior backend (Node.js or Django) in the guided path.",
    ],
    objectivesAr: [
      "اختيار موضع كل مدخل بوعي: مسار للهوية، واستعلام للتصفية والخيارات، وترويسة للبيانات الوصفية، وكوكيز بحذر أمني.",
      "ضبط تسلسل المصفوفات والكائنات في المعاملات بـ`style` و`explode` وقراءة الناتج الفعلي في العنوان.",
      "تعريف `requestBody` بأنواع محتوى متعددة واختيار الصيغة المناسبة لكل عملية وعميل.",
      "وصف رفع الملفات بـ`multipart/form-data` ومخطط `format: binary` وقيود الحجم والنوع.",
      "تقييد كل معامل بمخطط وقيود واقعية وإعادة استخدام المعاملات المشتركة من `components/parameters`.",
    ],
    objectivesEn: [
      "Choose each input's location deliberately: path for identity, query for filtering and options, header for metadata, cookie with security care.",
      "Control array and object serialization in parameters with `style` and `explode`, reading the actual result in the URL.",
      "Define `requestBody` with multiple content types and pick the right format per operation and client.",
      "Describe file uploads with `multipart/form-data`, `format: binary` schemas, and size/type constraints.",
      "Constrain every parameter with a schema and realistic bounds, reusing shared parameters from `components/parameters`.",
    ],
    explanationAr: [
      "كل عملية في عقدك تستلم مدخلات من أربعة مواضع للمعاملات زائد جسم الطلب، واختيار الموضع قرار تصميمي لا تفصيل شكلي. **معامل المسار** (`in: path`) جزء من هوية المورد (`/progress/{course_slug}`) وهو إلزامي دائمًا ولا قيمة افتراضية له. **معامل الاستعلام** (`in: query`) للتصفية والبحث والترقيم والفرز والخيارات التي لا تغيّر هوية المورد. **معامل الترويسة** (`in: header`) للبيانات الوصفية العابرة للعمليات مثل `Accept-Language` أو مفتاح عدم التكرار (`Idempotency-Key`) أو ترويسة `X-CSRFToken` في عقد سند. **معامل الكوكيز** (`in: cookie`) نادر الاستخدام الصريح لأن الكوكيز تُدار غالبًا بمخططات الأمن، لكنه موجود لوصف كوكيز تفضيلات مثلًا. القاعدة: الهوية في المسار، والاختيار في الاستعلام، والوصف في الترويسة، والجسم للبيانات المركبة.",
      "المعاملات نصوص في النهاية: العنوان والترويسات لا تحمل مصفوفات وكائنات، بل سلاسل يجب أن يتفق الطرفان على ترميزها. هنا يأتي **التسلسل** (`Serialization`): حقل `style` يختار النمط (`form` الافتراضي للاستعلام، و`simple` للترويسات والمسار، و`label` و`matrix` للمسار، و`deepObject` للكائنات المتداخلة في الاستعلام)، وحقل `explode` يقرر هل تتكرر المفاتيح (`?tag=a&tag=b`) أم تُدمج بفواصل (`?tag=a,b`). الافتراضيات تختلف بحسب الموضع، ولهذا تُعلن النمط صراحة كلما حمل معامل مصفوفة أو كائنًا؛ فاختلاف فهم الطرفين للتسلسل خطأ صامت ينتج تصفية خاطئة لا خطأً صريحًا. وبديل التسلسل كله حقل `content` داخل المعامل يصف قيمة `JSON` مرمّزة، وهو قوي لكنه يثقل العنوان ويُستخدم بحذر.",
      "أما **جسم الطلب** (`requestBody`) فيصف البيانات المركبة بأنواع محتوى (`content`) لكل منها مخطط: `application/json` هو الافتراضي الحديث، و`application/x-www-form-urlencoded` لتوافق نماذج `HTML` والعملاء البسطاء، و`multipart/form-data` لرفع الملفات مع حقول مرافقة، وأنواع نصية أو ثنائية متخصصة عند الحاجة. تستطيع العملية الواحدة قبول أكثر من نوع محتوى بمخططات مختلفة، ويختار العميل بترويسة `Content-Type`. حقل `required` في جسم الطلب يقرر هل الجسم نفسه إلزامي، وهو مختلف عن `required` داخل مخططه التي تقرر حقوله؛ خلطهما ينتج عقودًا تقبل أجسامًا فارغة حيث لا يجب أو ترفضها حيث يجب قبولها. وفي `multipart` يصف قسم `encoding` كيفية ترميز كل جزء وترويساته، وحقل الملف مخططه `type: string` مع `format: binary`.",
      "وأخيرًا التحقق وإعادة الاستخدام: كل معامل له مخطط بقيود واقعية — معامل مسار `CourseSlug` في عقد سند مقيد بنمط `^[a-z0-9-]+$` وحد أقصى للطول، ومعامل حد النتائج عدد بين 1 و100 بقيمة افتراضية — فتُرفض المدخلات العبثية عند حافة العقد قبل منطق الأعمال، وتولّد الأدوات عملاء يتحققون مبكرًا. والمعاملات المتكررة (ترقيم الصفحات، لغة المحتوى، معرّفات الموارد) تعيش مرة واحدة في `components/parameters` وتُشار إليها بمرجع، فتتغير سياسة الترقيم في مكان واحد. تذكّر حدود العقد: المخطط يتحقق من الشكل والحدود، أما التحقق الدلالي (وجود المورد، صلاحية المستخدم، تفرّد القيمة) فمسؤولية الخادم وردوده المعلنة في الدرس التالي.",
    ],
    explanationEn: [
      "Every operation in your contract receives inputs from four parameter locations plus the request body, and choosing the location is a design decision, not a formatting detail. A **path parameter** (`in: path`) is part of the resource's identity (`/progress/{course_slug}`), always required, never with a default. A **query parameter** (`in: query`) serves filtering, search, pagination, sorting, and options that do not change resource identity. A **header parameter** (`in: header`) carries cross-operation metadata such as `Accept-Language`, an `Idempotency-Key`, or the `X-CSRFToken` header in Sanad's contract. A **cookie parameter** (`in: cookie`) is rarely used explicitly because cookies are usually managed through security schemes, but it exists for describing preference cookies, for example. The rule: identity in the path, choice in the query, metadata in the header, the body for compound data.",
      "Parameters are text in the end: URLs and headers carry no arrays or objects, only strings both sides must agree how to encode. Hence **serialization**: the `style` field picks the pattern (`form`, the query default; `simple` for headers and path; `label` and `matrix` for path; `deepObject` for nested query objects), and `explode` decides whether keys repeat (`?tag=a&tag=b`) or merge with commas (`?tag=a,b`). Defaults differ by location, so declare the style explicitly whenever a parameter carries an array or object; divergent serialization understanding is a silent error producing wrong filtering, not an explicit failure. The alternative to serialization is a `content` field inside the parameter describing an encoded JSON value—powerful, but it bloats the URL and is used sparingly.",
      "The **request body** (`requestBody`) describes compound data with content types (`content`), each with its own schema: `application/json` is the modern default, `application/x-www-form-urlencoded` serves HTML-form compatibility and simple clients, `multipart/form-data` serves file uploads with accompanying fields, and specialized text or binary types serve niche needs. One operation may accept several content types with different schemas; the client chooses via the `Content-Type` header. The `required` field on the request body decides whether the body itself is mandatory, distinct from `required` inside its schema deciding its fields; confusing them yields contracts accepting empty bodies where they must not, or rejecting them where they must be accepted. In `multipart`, an `encoding` section describes how each part is encoded and its headers, and a file field's schema is `type: string` with `format: binary`.",
      "Finally, validation and reuse: every parameter has a schema with realistic constraints—the `CourseSlug` path parameter in Sanad's contract is bound by the pattern `^[a-z0-9-]+$` and a maximum length, a result-limit parameter is a number between 1 and 100 with a default—so nonsense input is rejected at the contract's edge before business logic, and tools generate clients that validate early. Repeated parameters (pagination, content language, resource identifiers) live once in `components/parameters` behind references, so pagination policy changes in one place. Remember the contract's limits: the schema validates shape and bounds, while semantic validation (resource existence, user permission, value uniqueness) is the server's responsibility, with its declared responses in the next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "المواضع الأربعة: هوية واختيار ووصف وحذر",
          en: "The four locations: identity, choice, metadata, and care",
        },
        paragraphs: {
          ar: [
            "صمّم كل عملية بسؤال واحد: ما الذي يحدد المورد؟ ما في المسار. ما الذي يختار من المورد أو يصفّيه؟ ما في الاستعلام. ما الذي يصف الطلب نفسه لا المورد؟ ما في الترويسة. طبّق على عقد سند: `course_slug` في المسار لأنه هوية تقدم الدورة، وحدّ النتائج وبحث النص في الاستعلام لأنهما اختيار، و`X-CSRFToken` في الترويسة لأنه وصف أمني للطلب، وكوكي الجلسة `sessionid` لا يظهر معاملًا أصلًا بل مخطط أمن في درس الأمن. أخطاء الموضع الشائعة: وضع معرّف مورد في الاستعلام فيضيع معنى المسار والتخزين المؤقت، ووضع خيارات تصفية في المسار فتتكاثر المسارات بلا نهاية، وتمرير أسرار في الاستعلام فتُسجَّل في سجلات الخوادم والوسطاء.",
            "لكل معامل إعلان كامل: `name` و`in` و`required` و`description` يشرح معناه وقيوده بلغة المستهلك، و`schema` بنوع وقيود وقيمة افتراضية عند الاقتضاء، و`deprecated: true` عند إهماله تمهيدًا لحذفه. معامل المسار إلزامي حكمًا ولا يقبل قيمة افتراضية، ومعامل الاستعلام الاختياري يجب أن يكون سلوك غيابه معرّفًا (قيمة افتراضية في المخطط أو وصف صريح). والمعاملات المشتركة بين عمليات كثيرة — ترقيم ولغة ومعرّفات — تُعرَّف مرة في `components/parameters` كما يفعل عقد سند بمعاملاته الثلاثة المقيدة بالنمط، فتُصلَح السياسة في مكان واحد وتصل الجميع.",
          ],
          en: [
            "Design every operation with one question: what identifies the resource? That goes in the path. What selects from or filters the resource? That goes in the query. What describes the request itself, not the resource? That goes in the header. Applied to Sanad's contract: `course_slug` is in the path because it is the identity of course progress, result limits and search text are in the query because they are choices, `X-CSRFToken` is in the header because it is a security description of the request, and the `sessionid` session cookie appears as no parameter at all but as a security scheme in the security lesson. Common location mistakes: putting a resource identifier in the query, losing path meaning and cacheability; putting filter options in the path, multiplying paths endlessly; and passing secrets in the query, where they are logged by servers and intermediaries.",
            "Every parameter gets a full declaration: `name`, `in`, `required`, a `description` explaining its meaning and constraints in the consumer's language, a `schema` with type, constraints, and a default where apt, and `deprecated: true` when phasing it out. A path parameter is required by definition and accepts no default; an optional query parameter must have defined absence behavior (a schema default or explicit description). Parameters shared by many operations—pagination, language, identifiers—are defined once in `components/parameters`, as Sanad's contract does with its three pattern-constrained parameters, so policy is fixed in one place and reaches everyone.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /progress/{course_slug}:
    get:
      tags: [Progress]
      operationId: getCourseProgress
      summary: Progress of the current learner in one course
      parameters:
        - $ref: "#/components/parameters/CourseSlug"
        - name: include
          in: query
          required: false
          description: Optional sections to embed in the response.
          schema:
            type: array
            items:
              type: string
              enum: [modules, exams, certificate]
            uniqueItems: true
        - name: Accept-Language
          in: header
          required: false
          description: Preferred language for human-readable fields.
          schema:
            type: string
            enum: [ar, en]
            default: ar
      responses:
        "200":
          description: Course progress.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/CourseProgress"
        "401":
          $ref: "#/components/responses/Unauthorized"
components:
  parameters:
    CourseSlug:
      name: course_slug
      in: path
      required: true
      description: URL slug of the course, lowercase with hyphens.
      schema:
        type: string
        pattern: "^[a-z0-9-]+$"
        maxLength: 64`,
          explanation: {
            ar: "المواضع الثلاثة العملية في عملية واحدة: هوية مقيدة بالنمط في المسار عبر مرجع مشترك، واختيار تضمين في الاستعلام بقيم معدودة، ووصف لغة في الترويسة بقيمة افتراضية معلنة.",
            en: "The three practical locations in one operation: pattern-constrained identity in the path via a shared reference, an embed choice in the query with enumerated values, and a language description in the header with a declared default.",
          },
          expectedOutput: `# GET /api/v1/progress/django?include=modules&include=exams
# Accept-Language: en
# GET /api/v1/progress/Django_Course!  -> rejected: pattern mismatch.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا أسرار في معاملات الاستعلام أبدًا",
            en: "Security: never put secrets in query parameters",
          },
          body: {
            ar: "عناوين `URL` تُسجَّل في سجلات الخوادم والوسطاء والمتصفحات وتُشارَك بالنسخ؛ فمفتاح واجهة أو رمز في الاستعلام سرٌّ منشور عمليًا. الأسرار مكانها الترويسات عبر مخططات الأمن، والاستعلام للاختيارات غير الحساسة فقط.",
            en: "URLs are logged by servers, intermediaries, and browsers, and shared by copying; an API key or token in the query is practically a published secret. Secrets belong in headers via security schemes; the query is for non-sensitive choices only.",
          },
        },
      },
      {
        title: {
          ar: "التسلسل: كيف تصبح المصفوفات والكائنات نصًا",
          en: "Serialization: how arrays and objects become text",
        },
        paragraphs: {
          ar: [
            "حين يحمل معامل مصفوفة أو كائنًا، يقرر `style` و`explode` شكله النصي، والافتراضيات بحسب الموضع: الاستعلام افتراضيه `form` مع `explode: true` فيتكرر المفتاح لكل عنصر (`?level=beginner&level=advanced`)، والترويسة والمسار افتراضيهما `simple` بفواصل (`beginner,advanced`). إن أردت فواصل في الاستعلام أعلن `explode: false` صراحة (`?level=beginner,advanced`)، وإن أردت كائنًا متداخلًا في الاستعلام استخدم `deepObject` (`?filter[level]=beginner&filter[lang]=ar`) وهو النمط الذي تفهمه أطر كثيرة لكن ليس كلها — تحقق من دعم خادمك وعملائك قبل اعتماده عقدًا. وللمسار أنماط `label` (`.a,b`) و`matrix` (`;ids=a,b`) نادرة لكنها موجودة لتوافق واجهات قديمة.",
            "القاعدة العملية: أعلن `style` و`explode` صراحة في كل معامل غير بدائي، ووثّق مثالًا نصيًا في الوصف أو `examples` يري الشكل الفعلي في العنوان، واختبر عميلًا مولّدًا واحدًا على الأقل ضد خادمك الحقيقي قبل اعتماد النمط. اختلاف التسلسل لا ينتج خطأً صريحًا بل بيانات مفلترة خطأ بصمت، وهو أخطر أنواع أخطاء العقود. وتذكّر أن قيم المعاملات تُرمَّز بترميز النسبة (`Percent-Encoding`) عند الحاجة، فلا تبنِ عناوين يدويًا في العملاء؛ دع مكتبة `HTTP` أو العميل المولّد يرمّز.",
          ],
          en: [
            "When a parameter carries an array or object, `style` and `explode` decide its textual shape, with defaults by location: query defaults to `form` with `explode: true`, repeating the key per element (`?level=beginner&level=advanced`); header and path default to `simple` with commas (`beginner,advanced`). If you want commas in the query, declare `explode: false` explicitly (`?level=beginner,advanced`); if you want a nested object in the query, use `deepObject` (`?filter[level]=beginner&filter[lang]=ar`), a pattern many frameworks understand but not all—verify your server and clients support it before adopting it as contract. Path also has `label` (`.a,b`) and `matrix` (`;ids=a,b`) styles, rare but present for legacy API compatibility.",
            "The practical rule: declare `style` and `explode` explicitly on every non-primitive parameter, document a textual example in the description or `examples` showing the actual URL shape, and test at least one generated client against your real server before adopting the pattern. Serialization divergence produces no explicit error, only silently wrongly-filtered data—the most dangerous class of contract bug. And remember parameter values are percent-encoded when needed, so never build URLs by hand in clients; let the HTTP library or generated client encode.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /courses:
    get:
      tags: [Catalog]
      operationId: listCourses
      summary: List courses with filters
      parameters:
        - name: level
          in: query
          description: "Repeated keys: ?level=beginner&level=advanced"
          style: form
          explode: true
          schema:
            type: array
            items:
              type: string
              enum: [beginner, intermediate, advanced]
        - name: tag
          in: query
          description: "Comma-joined: ?tag=api,rest,openapi"
          style: form
          explode: false
          schema:
            type: array
            items:
              type: string
              pattern: "^[a-z0-9-]+$"
            maxItems: 10
        - name: filter
          in: query
          description: "Deep object: ?filter[lang]=ar&filter[free]=true"
          style: deepObject
          explode: true
          schema:
            type: object
            additionalProperties: false
            properties:
              lang:
                type: string
                enum: [ar, en]
              free:
                type: boolean
        - name: limit
          in: query
          description: Maximum results per page.
          schema:
            type: integer
            minimum: 1
            maximum: 100
            default: 20
      responses:
        "200":
          description: Matching courses.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/CourseSummary"`,
          explanation: {
            ar: "ثلاثة أنماط تسلسل معلنة صراحة مع مثال نصي في وصف كل منها: مفاتيح متكررة، وقيم مفصولة بفواصل، وكائن عميق — فلا يخمّن عميل ولا خادم الشكل المتفق عليه.",
            en: "Three explicitly declared serialization styles, each with a textual example in its description: repeated keys, comma-joined values, and a deep object—so neither client nor server guesses the agreed shape.",
          },
          expectedOutput: `# GET /courses?level=beginner&level=advanced&tag=api,rest&filter[lang]=ar&limit=20
# Every part of this URL is determined by the contract above, not by convention.`,
        },
        table: {
          title: {
            ar: "اختيار موضع المدخل ونمط تسلسله",
            en: "Choosing input location and serialization style",
          },
          headers: {
            ar: ["المدخل", "الموضع", "التسلسل المعلن", "مثال"],
            en: ["Input", "Location", "Declared serialization", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هوية مورد",
                "مسار `path`",
                "بدائي مقيد بنمط",
                "`/progress/{course_slug}`",
              ],
              cellsEn: [
                "Resource identity",
                "Path",
                "Pattern-constrained primitive",
                "`/progress/{course_slug}`",
              ],
            },
            {
              cellsAr: [
                "تصفية متعددة القيم",
                "استعلام `query`",
                "`form` مع `explode` معلن صراحة",
                "`?level=beginner&level=advanced`",
              ],
              cellsEn: [
                "Multi-value filtering",
                "Query",
                "`form` with explicitly declared `explode`",
                "`?level=beginner&level=advanced`",
              ],
            },
            {
              cellsAr: [
                "مرشحات متداخلة",
                "استعلام `query`",
                "`deepObject` بعد التحقق من الدعم",
                "`?filter[lang]=ar`",
              ],
              cellsEn: [
                "Nested filters",
                "Query",
                "`deepObject` after verifying support",
                "`?filter[lang]=ar`",
              ],
            },
            {
              cellsAr: [
                "بيانات وصفية وأمن",
                "ترويسة `header`",
                "بدائي أو `simple` بفواصل",
                "`X-CSRFToken: ...`",
              ],
              cellsEn: [
                "Metadata and security",
                "Header",
                "Primitive or comma `simple`",
                "`X-CSRFToken: ...`",
              ],
            },
            {
              cellsAr: [
                "بيانات مركبة وملفات",
                "جسم `requestBody`",
                "نوع محتوى معلن بمخطط",
                "`application/json` أو `multipart/form-data`",
              ],
              cellsEn: [
                "Compound data and files",
                "Request body",
                "Declared content type with schema",
                "`application/json` or `multipart/form-data`",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختلاف التسلسل خطأ صامت",
            en: "Warning: serialization divergence is a silent error",
          },
          body: {
            ar: "إن أرسل العميل `?tag=a,b` وتوقّع الخادم مفاتيح متكررة، لن ينهار شيء؛ سيبحث الخادم عن وسم واحد اسمه «a,b» ويعيد قائمة فارغة يظنها المستخدم حقيقة. لهذا يُعلن النمط صراحة ويُوثَّق بمثال ويُختبر بعميل مولّد قبل اعتماد العقد.",
            en: "If the client sends `?tag=a,b` while the server expects repeated keys, nothing crashes; the server searches for one tag named 'a,b' and returns an empty list the user takes as truth. Hence the style is declared explicitly, documented with an example, and tested with a generated client before the contract is adopted.",
          },
        },
      },
      {
        title: {
          ar: "أجسام الطلب وأنواع المحتوى ورفع الملفات",
          en: "Request bodies, content types, and file uploads",
        },
        paragraphs: {
          ar: [
            "عرّف جسم الطلب بأنواع المحتوى التي تقبلها فعلًا لا التي تتمنى دعمها: عملية تسجيل في عقد سند تقبل `application/json` فقط بمخطط `RegisterRequest` مغلق مقيد، فأي نوع آخر يُرفض بـ`415 Unsupported Media Type` معلن في الردود. وحين يحتاج عميل بسيط أو نموذج `HTML` صيغة `application/x-www-form-urlencoded` أضفها نوعًا ثانيًا بمخططها، واعلم أن قيمها كلها نصوص فيحتاج الخادم تحويل الأنواع والتحقق نفسه. أجسام الطلب المتكررة عبر عمليات (إرسال إجابات امتحان، تحديث تقدم) تعيش في `components/requestBodies` وتُشار إليها بمرجع كالمعاملات تمامًا.",
            "رفع الملفات صيغته `multipart/form-data`: مخطط كائن حقوله نصية وملفية، وحقل الملف `type: string` مع `format: binary`، وقسم `encoding` يصف نوع محتوى كل جزء عند الحاجة. قيّد في العقد ما تستطيع: أنواع ملفات مقبولة توثقها في الوصف وتفرضها الخادم فعليًا، وحد حجم أقصى يوثق ويُفرض عند الحافة قبل التخزين. وبديل حديث لملفات كبيرة: عملية تطلب رابط رفع موقّعًا (`Presigned URL`) ثم يرفع العميل مباشرة إلى التخزين، فيبقى عقدك خفيفًا ولا يمر الملف بخادمك؛ صِف الخطوتين عمليتين في العقد حتى لا تكون الحيلة معرفة شفهية.",
          ],
          en: [
            "Define the request body with the content types you actually accept, not those you wish to support: a registration operation in Sanad's contract accepts only `application/json` with a closed, constrained `RegisterRequest` schema, so any other type is rejected with a declared `415 Unsupported Media Type` response. When a simple client or HTML form needs `application/x-www-form-urlencoded`, add it as a second type with its schema, knowing all its values are strings so the server must convert types and validate identically. Request bodies repeated across operations (exam answer submission, progress updates) live in `components/requestBodies` behind references, exactly like parameters.",
            "File upload's format is `multipart/form-data`: an object schema whose fields are textual and file parts, the file field being `type: string` with `format: binary`, and an `encoding` section describing each part's content type where needed. Constrain in the contract what you can: accepted file types documented in the description and actually enforced by the server, and a maximum size documented and enforced at the edge before storage. A modern alternative for large files: an operation requesting a presigned upload URL, then the client uploads directly to storage, keeping your contract light and the file off your server; describe both steps as operations in the contract so the trick is not oral knowledge.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /auth/register:
    post:
      tags: [Auth]
      operationId: registerUser
      summary: Register a new learner account
      security:
        - csrfToken: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/RegisterRequest"
          application/x-www-form-urlencoded:
            schema:
              $ref: "#/components/schemas/RegisterRequest"
      responses:
        "201":
          description: Account created and session started.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/User"
        "400":
          $ref: "#/components/responses/BadRequest"
        "409":
          $ref: "#/components/responses/Conflict"
        "415":
          description: Unsupported media type; send JSON or form data.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"
  /profile/avatar:
    post:
      tags: [Auth]
      operationId: uploadAvatar
      summary: Upload a profile avatar image (PNG or JPEG, max 2 MB)
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              required: [file]
              properties:
                file:
                  type: string
                  format: binary
                  description: PNG or JPEG image, at most 2 MB.
                alt_text:
                  type: string
                  maxLength: 140
            encoding:
              file:
                contentType: image/png, image/jpeg
      responses:
        "200":
          description: Avatar stored.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/User"
        "413":
          description: File too large; the limit is 2 MB.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"`,
          explanation: {
            ar: "عملية تقبل نوعَي محتوى بالمخطط نفسه وترفض غيرهما بـ`415` معلن، وعملية رفع ملف بـ`multipart` وحقل `binary` وترميز جزء وحد حجم موثق ورد `413` معلن عند تجاوزه.",
            en: "One operation accepting two content types under the same schema and rejecting others with a declared 415, and a file-upload operation with `multipart`, a `binary` field, part encoding, a documented size limit, and a declared 413 when exceeded.",
          },
          expectedOutput: `# curl -F file=@avatar.png -F alt_text="Portrait" /api/v1/profile/avatar
# curl -H "Content-Type: text/plain" -d "hi" /api/v1/auth/register
#   -> 415 with ErrorResponse body, exactly as contracted.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `required` الجسم غير `required` حقوله",
            en: "Tip: body `required` is not its fields' `required`",
          },
          body: {
            ar: "`requestBody.required: true` يعني أن غياب الجسم كله خطأ، و`required` داخل المخطط يعني حقولًا إلزامية إن حضر الجسم. عملية تحديث جزئي قد تقبل جسمًا اختياريًا بحقول اختيارية، وعملية إنشاء تطلب جسمًا إلزاميًا بحقول إلزامية؛ احسم المستويين منفصلين في كل عملية.",
            en: "`requestBody.required: true` means a wholly absent body is an error; `required` inside the schema means mandatory fields when the body is present. A partial-update operation may accept an optional body with optional fields, while a create operation demands a required body with required fields; settle both levels separately per operation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "معاملات بلا قيود تقبل العبث حتى منطق الأعمال",
          en: "Unconstrained parameters accepting nonsense into business logic",
        },
        body: {
          ar: "معامل حد نتائج بلا حد أقصى يطلب مليون صف، ومعامل مسار بلا نمط يصل قاعدة البيانات بسلاسل عبثية، ومعامل بحث بلا حد طول يثقل الفهارس. كل معامل مخطط مقيد بحدود واقعية وقيمة افتراضية معلنة عند الاختيارية؛ فالحافة الرخيصة للرفض هي العقد نفسه.",
          en: "A limit parameter with no maximum requests a million rows, a path parameter with no pattern reaches the database as nonsense strings, and a search parameter with no length bound burdens indexes. Every parameter gets a schema with realistic bounds and a declared default when optional; the cheapest rejection edge is the contract itself.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ازدواج المدخل نفسه في موضعين",
          en: "Duplicating the same input in two locations",
        },
        body: {
          ar: "قبول `course_slug` في المسار والاستعلام معًا أو اللغة في الترويسة والجسم معًا يخلق سؤال أسبقية لا إجابة موثقة له، ويتباعد سلوك العملاء. اختر موضعًا واحدًا لكل مدخل ووثّقه، وإن احتجت انتقالًا مؤقتًا أعلن القديم `deprecated` بخطة حذف مؤرخة.",
          en: "Accepting `course_slug` in both path and query, or language in both header and body, creates a precedence question with no documented answer, and client behavior diverges. Choose one location per input and document it; if a temporary transition is needed, mark the old one `deprecated` with a dated removal plan.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "رفع ملفات بلا حدود نوع وحجم وفحص",
          en: "File uploads without type, size, and scanning limits",
        },
        body: {
          ar: "عقد رفع يعلن `format: binary` فقط ويسكت عن الأنواع والحجم يدعو لرفع ملفات تنفيذية وعملاقة تملأ التخزين أو تُنفَّذ لاحقًا. وثّق الأنواع والحجم الأقصى في العقد، وافرضهما عند الحافة، وافحص المحتوى فعليًا لا امتداد الاسم، ولا تقدّم المرفوعات من نطاقك الرئيسي دون عزل.",
          en: "An upload contract declaring only `format: binary` and silent on types and size invites executable and gigantic uploads that fill storage or get executed later. Document types and maximum size in the contract, enforce them at the edge, scan actual content rather than filename extension, and never serve uploads from your main domain without isolation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عملية قائمة دورات بمعاملات كاملة الانضباط",
          en: "A course-list operation with fully disciplined parameters",
        },
        prompt: {
          ar: "عرّف عملية `GET /courses` بمعاملات: بحث نصي مقيد الطول، ومستويات متعددة بمفاتيح متكررة معلنة التسلسل، وترقيم `limit` و`offset` بحدود وافتراضيات، وترويسة لغة، كلها موصوفة ومقيدة، مع رد نجاح ورد خطأ مشترك.",
          en: "Define a `GET /courses` operation with parameters: length-bounded text search, multi-value levels with explicitly declared repeated-key serialization, `limit`/`offset` pagination with bounds and defaults, and a language header—all described and constrained, with a success response and a shared error response.",
        },
        requirements: {
          ar: [
            "كل معامل موصوف ومقيد بمخطط وحدود واقعية وافتراضية معلنة عند الاختيارية.",
            "تسلسل المصفوفة معلن بـ`style` و`explode` مع مثال نصي في الوصف.",
            "لا مدخل مكرر في موضعين، ولا سر في الاستعلام.",
          ],
          en: [
            "Every parameter described and constrained with realistic bounds and declared defaults when optional.",
            "Array serialization declared with `style` and `explode`, with a textual example in the description.",
            "No input duplicated across locations, and no secret in the query.",
          ],
        },
        hint: {
          ar: "ابدأ بجدول المدخلات: الاسم والموضع والنوع والحدود والافتراضية، ثم ترجمه إلى `YAML`؛ فالعملية المنضبطة تُصمم قبل أن تُكتب.",
          en: "Start with an input table—name, location, type, bounds, default—then translate it to YAML; a disciplined operation is designed before it is written.",
        },
        solution: {
          language: "yaml",
          code: `paths:
  /courses:
    get:
      tags: [Catalog]
      operationId: listCourses
      summary: List and search courses
      parameters:
        - name: search
          in: query
          description: Free-text search over titles.
          schema:
            type: string
            maxLength: 100
        - name: level
          in: query
          description: "Repeated keys: ?level=beginner&level=advanced"
          style: form
          explode: true
          schema:
            type: array
            items:
              type: string
              enum: [beginner, intermediate, advanced]
            uniqueItems: true
        - name: limit
          in: query
          description: Maximum results per page.
          schema:
            type: integer
            minimum: 1
            maximum: 100
            default: 20
        - name: offset
          in: query
          description: Results to skip for pagination.
          schema:
            type: integer
            minimum: 0
            maximum: 10000
            default: 0
        - name: Accept-Language
          in: header
          description: Preferred language for titles.
          schema:
            type: string
            enum: [ar, en]
            default: ar
      responses:
        "200":
          description: Matching courses.
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/CourseSummary"
        "400":
          $ref: "#/components/responses/BadRequest"`,
          explanation: {
            ar: "كل مدخل في موضعه الصحيح مقيدًا وموصوفًا، وتسلسل المصفوفة معلن بمثال، والترقيم محدود من الطرفين فلا طلب عبثي يصل منطق الأعمال.",
            en: "Every input in its correct location, constrained and described; array serialization declared with an example; pagination bounded on both sides so no nonsense request reaches business logic.",
          },
        },
      },
      {
        title: {
          ar: "جسم طلب متعدد الصيغ ورفع ملف آمن",
          en: "A multi-format request body and a safe file upload",
        },
        prompt: {
          ar: "عرّف عمليتين: إرسال إجابات امتحان يقبل `JSON` فقط بجسم إلزامي مغلق المخطط وردود `400` و`409` و`415` معلنة، ورفع شهادة `PDF` بـ`multipart` بحد حجم موثق ورد `413`، مع إعادة استخدام جسم طلب مشترك من `components/requestBodies` في الأولى.",
          en: "Define two operations: exam-answer submission accepting JSON only with a required body and closed schema and declared 400/409/415 responses, and a PDF certificate upload via `multipart` with a documented size limit and a 413 response, reusing a shared request body from `components/requestBodies` in the first.",
        },
        requirements: {
          ar: [
            "جسم الطلب المشترك معرّف مرة في `components/requestBodies` ومشار إليه بمرجع.",
            "مخطط الإجابات مغلق ومقيد، ومستوى `required` الجسم وحقوله محسومان منفصلين.",
            "رفع الملف موثق النوع والحجم مع `encoding` ورد تجاوز معلن.",
          ],
          en: [
            "The shared request body defined once in `components/requestBodies` and referenced.",
            "The answers schema closed and constrained, with body-level and field-level `required` settled separately.",
            "The file upload documented for type and size, with `encoding` and a declared overflow response.",
          ],
        },
        hint: {
          ar: "اسأل عن كل عملية: ما الصيغ المقبولة فعلًا؟ ما رد الصيغة المرفوضة؟ ما حدود الحجم والنوع؟ ثم اجعل الإجابات كلها في العقد لا في ذاكرة الفريق.",
          en: "Ask of each operation: which formats are truly accepted? What is the rejected-format response? What are the size and type limits? Then put every answer in the contract, not team memory.",
        },
        solution: {
          language: "yaml",
          code: `paths:
  /exams/{module_id}/submit:
    post:
      tags: [Exams]
      operationId: submitModuleExam
      summary: Submit answers for server-side grading
      parameters:
        - $ref: "#/components/parameters/ModuleId"
      requestBody:
        $ref: "#/components/requestBodies/ExamSubmission"
      responses:
        "200":
          description: Graded result with the 60% pass gate applied.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ExamResult"
        "400":
          $ref: "#/components/responses/BadRequest"
        "409":
          $ref: "#/components/responses/Conflict"
        "415":
          description: Unsupported media type; send application/json.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"
  /certificates/upload:
    post:
      tags: [Certificates]
      operationId: uploadCertificate
      summary: Upload a certificate PDF (max 5 MB)
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              required: [file]
              properties:
                file:
                  type: string
                  format: binary
                  description: PDF document, at most 5 MB.
            encoding:
              file:
                contentType: application/pdf
      responses:
        "201":
          description: Certificate stored.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Certificate"
        "413":
          description: File too large; the limit is 5 MB.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"
components:
  requestBodies:
    ExamSubmission:
      required: true
      content:
        application/json:
          schema:
            type: object
            required: [answers]
            additionalProperties: false
            properties:
              answers:
                type: array
                minItems: 1
                maxItems: 200
                items:
                  $ref: "#/components/schemas/ExamAnswer"`,
          explanation: {
            ar: "جسم مشترك مغلق مقيد يُعاد بمرجع، وردود رفض صيغة وتعارض وحجم معلنة كلها، فلا سلوك خادم مفاجئ خارج العقد.",
            en: "A closed, constrained shared body reused by reference, with format-rejection, conflict, and size responses all declared—no surprising server behavior outside the contract.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع المدخل قرار تصميمي: الهوية في المسار، والاختيار والتصفية في الاستعلام، والوصف والأمن في الترويسة، والبيانات المركبة في الجسم.",
      "المصفوفات والكائنات في المعاملات تُسلسَل بـ`style` و`explode` معلنين صراحة وموثقين بمثال نصي؛ اختلاف التسلسل خطأ صامت.",
      "جسم الطلب يعلن أنواع المحتوى المقبولة فعلًا بمخطط لكل نوع، ورد `415` للصيغ المرفوضة، ومستويا `required` محسومين منفصلين.",
      "رفع الملفات `multipart/form-data` بحقل `format: binary` وحدود نوع وحجم موثقة ومفروضة ورد `413` معلن.",
      "كل معامل مقيد بمخطط وحدود واقعية، والمشترك منه يعيش مرة واحدة في `components/parameters` و`components/requestBodies`.",
    ],
    takeawaysEn: [
      "Input location is a design decision: identity in the path, choice and filtering in the query, metadata and security in the header, compound data in the body.",
      "Arrays and objects in parameters are serialized with explicitly declared `style` and `explode`, documented with a textual example; serialization divergence is a silent error.",
      "The request body declares the content types actually accepted, with a schema per type, a 415 response for rejected formats, and both `required` levels settled separately.",
      "File upload is `multipart/form-data` with a `format: binary` field, documented and enforced type/size limits, and a declared 413 response.",
      "Every parameter is constrained by a schema with realistic bounds, and shared ones live once in `components/parameters` and `components/requestBodies`.",
    ],
    glossary: [
      {
        term: "Serialization Style",
        definition: {
          ar: "نمط تحويل قيم المعاملات المركبة إلى نص في العنوان أو الترويسة، يحدده حقلا `style` و`explode`.",
          en: "The pattern converting compound parameter values to text in the URL or header, set by the `style` and `explode` fields.",
        },
      },
      {
        term: "deepObject",
        definition: {
          ar: "نمط تسلسل استعلام للكائنات المتداخلة بصيغة `filter[lang]=ar`، يحتاج تحققًا من دعم الخادم والعملاء.",
          en: "A query serialization style for nested objects in `filter[lang]=ar` form, requiring verified server and client support.",
        },
      },
      {
        term: "requestBody",
        definition: {
          ar: "قسم العملية الواصف لبيانات الجسم بأنواع محتواها ومخططاتها وإلزامية الجسم نفسه.",
          en: "The operation section describing body data with its content types, schemas, and whether the body itself is required.",
        },
      },
      {
        term: "multipart/form-data",
        definition: {
          ar: "نوع محتوى يقسم الجسم إلى أجزاء نصية وملفية، صيغة رفع الملفات القياسية في العقود.",
          en: "A content type splitting the body into textual and file parts, the standard contract format for file uploads.",
        },
      },
      {
        term: "415 Unsupported Media Type",
        definition: {
          ar: "رد رفض نوع محتوى غير معلن في عقد العملية، يُعلن صراحة حتى لا يفاجأ العميل بسلوك الخادم.",
          en: "The response rejecting a content type not declared in the operation's contract, declared explicitly so clients are not surprised by server behavior.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// serialize-params.js - OpenAPI parameter serialization, made concrete
// Run: node serialize-params.js
function serializeQuery(name, value, style, explode) {
  style = style || "form";
  if (explode === undefined) explode = style === "form";
  const enc = encodeURIComponent;
  if (Array.isArray(value)) {
    if (explode) return value.map((v) => enc(name) + "=" + enc(v)).join("&");
    return enc(name) + "=" + value.map(enc).join(",");
  }
  if (value !== null && typeof value === "object") {
    if (style === "deepObject")
      return Object.entries(value)
        .map(([k, v]) => enc(name + "[" + k + "]") + "=" + enc(v))
        .join("&");
    if (explode)
      return Object.entries(value).map(([k, v]) => enc(k) + "=" + enc(v)).join("&");
    const flat = Object.entries(value).flatMap(([k, v]) => [k, v]);
    return enc(name) + "=" + flat.map(enc).join(",");
  }
  return enc(name) + "=" + enc(value);
}

function serializeSimple(value, explode) {
  // header/path default style: comma-joined
  if (Array.isArray(value)) return value.join(",");
  if (value !== null && typeof value === "object") {
    if (explode)
      return Object.entries(value).map(([k, v]) => k + "=" + v).join(",");
    return Object.entries(value).flatMap(([k, v]) => [k, v]).join(",");
  }
  return String(value);
}

console.log("form explode=true : ?" + serializeQuery("level", ["beginner", "advanced"], "form", true));
console.log("form explode=false: ?" + serializeQuery("tag", ["api", "rest"], "form", false));
console.log("deepObject        : ?" + serializeQuery("filter", { lang: "ar", free: true }, "deepObject", true));
console.log("form object       : ?" + serializeQuery("filter", { lang: "ar", free: true }, "form", true));
console.log("simple header     : " + serializeSimple(["ar", "en"], false));
console.log("simple object     : " + serializeSimple({ lang: "ar", free: true }, true));
console.log("encoded search    : ?" + serializeQuery("search", "openapi 3.1 & rest", "form", true));

// Output:
// form explode=true : ?level=beginner&level=advanced
// form explode=false: ?tag=api,rest
// deepObject        : ?filter%5Blang%5D=ar&filter%5Bfree%5D=true
// form object       : ?lang=ar&free=true
// simple header     : ar,en
// simple object     : lang=ar,free=true
// encoded search    : ?search=openapi%203.1%20%26%20rest`,
    quiz: [
      {
        questionAr:
          "واجهة تقبل مفتاحها السري معاملَ استعلام (`?api_key=...`) لسهولة التجربة. ما الحكم المهني؟",
        questionEn:
          "An API accepts its secret key as a query parameter (`?api_key=...`) for easy testing. What is the professional verdict?",
        optionsAr: [
          "مرفوض: العناوين تُسجَّل وتُشارَك فيصبح السر منشورًا؛ مكانه ترويسة عبر مخطط أمن",
          "مقبول ما دام المفتاح طويلًا وعشوائيًا",
          "مقبول في بيئة التطوير ويبقى في الإنتاج إن لم يشكُ أحد",
          "الحل تشفير المفتاح داخل الاستعلام نفسه",
        ],
        optionsEn: [
          "Rejected: URLs are logged and shared, making the secret published; it belongs in a header via a security scheme",
          "Acceptable as long as the key is long and random",
          "Acceptable in development and fine to keep in production if nobody complains",
          "Encrypt the key inside the query itself",
        ],
        answer: 0,
        explanationAr:
          "طول المفتاح لا يعالج تسجيله في السجلات والوسطاء والمتصفحات؛ موضع السر قرار أمني لا راحة تجربة.",
        explanationEn:
          "Key length does not fix logging by servers, intermediaries, and browsers; secret placement is a security decision, not testing convenience.",
      },
      {
        questionAr:
          "عميل مولّد يرسل `?tag=api,rest` والخادم يعيد دائمًا قائمة فارغة دون أي خطأ. أين تبحث أولًا؟",
        questionEn:
          "A generated client sends `?tag=api,rest` and the server always returns an empty list with no error. Where do you look first?",
        optionsAr: [
          "في قاعدة البيانات؛ غالبًا لا توجد وسوم بهذه الأسماء",
          "في ترميز النسبة؛ الفاصلة يجب أن تُرمَّز دائمًا",
          "في عقد التسلسل: ربما أعلن `explode: true` (مفاتيح متكررة) بينما يرسل العميل فواصل، فيبحث الخادم عن وسم واحد اسمه «api,rest»",
          "في ترويسة `Accept`؛ الرد الفارغ يعني صيغة غير مدعومة",
        ],
        optionsEn: [
          "In the database; probably no tags have those names",
          "In percent-encoding; commas must always be encoded",
          "In the serialization contract: perhaps `explode: true` (repeated keys) was declared while the client sends commas, so the server searches for one tag named 'api,rest'",
          "In the `Accept` header; an empty response means an unsupported format",
        ],
        answer: 2,
        explanationAr:
          "هذا هو خطأ التسلسل الصامت الكلاسيكي: لا انهيار بل تصفية خاطئة، وعلاجه إعلان `style` و`explode` صراحة واختبار عميل مولّد ضد الخادم.",
        explanationEn:
          "This is the classic silent serialization bug: no crash, just wrong filtering; the cure is explicitly declaring `style` and `explode` and testing a generated client against the server.",
      },
      {
        questionAr:
          "عملية تحديث جزئي بجسم اختياري: أرسل عميل طلبًا بلا جسم فرفضه الخادم، بينما العقد يقول `requestBody.required: false`. ما الاحتمال الأرجح؟",
        questionEn:
          "A partial-update operation with an optional body: a client sent a request with no body and the server rejected it, while the contract says `requestBody.required: false`. What is most likely?",
        optionsAr: [
          "العقد خاطئ دائمًا ويجب جعل كل جسم إلزاميًا",
          "التنفيذ يخالف العقد أو يخلط بين إلزامية الجسم وإلزامية حقوله؛ العقد الصادق يلزم التنفيذ أو يُعدَّل صراحة",
          "العميل يجب أن يرسل جسمًا فارغًا `{}` دائمًا مهما قال العقد",
          "المشكلة في نوع المحتوى حتمًا لا في الإلزامية",
        ],
        optionsEn: [
          "The contract is always wrong; every body must be required",
          "The implementation violates the contract or confuses body-required with field-required; an honest contract binds the implementation or is amended explicitly",
          "Clients must always send an empty `{}` body whatever the contract says",
          "The problem is certainly the content type, not requiredness",
        ],
        answer: 1,
        explanationAr:
          "حين يختلف التنفيذ عن العقد فأحدهما خطأ يجب إصلاحه علنًا؛ ترك الاختلاف يجعل العقد كذبة والعملاء يخمّنون.",
        explanationEn:
          "When implementation and contract diverge, one of them is wrong and must be fixed openly; leaving the divergence makes the contract a lie and clients guess.",
      },
      {
        questionAr:
          "فريق يرفع ملفات فيديو كبيرة عبر `multipart` إلى خادمه ثم يعيد رفعها إلى التخزين، والعقد صامت عن الحجم. ما التصميم الأفضل؟",
        questionEn:
          "A team uploads large video files via `multipart` to its server, which re-uploads them to storage, and the contract is silent on size. What is the better design?",
        optionsAr: [
          "إبقاء الرفع عبر الخادم وزيادة مهلة الطلب حتى لا تنقطع الملفات الكبيرة",
          "ضغط الفيديو في المتصفح قبل الرفع وإبقاء العقد صامتًا",
          "حذف عملية الرفع من العقد وتركها معرفة شفهية بين الفرق",
          "عملية تطلب رابط رفع موقّعًا ثم رفع مباشر إلى التخزين، مع توثيق حدود النوع والحجم وردود الرفض في العقد",
        ],
        optionsEn: [
          "Keep uploading through the server and raise request timeouts so large files do not break",
          "Compress video in the browser before upload and keep the contract silent",
          "Remove the upload operation from the contract and leave it as oral knowledge between teams",
          "An operation requesting a presigned upload URL, then direct upload to storage, with type/size limits and rejection responses documented in the contract",
        ],
        answer: 3,
        explanationAr:
          "الرفع المباشر الموقّع يخفف الخادم والعقد معًا، والصمت عن الحدود في أي تصميم رفع دعوة لاستنزاف التخزين والنطاق.",
        explanationEn:
          "Presigned direct upload lightens both server and contract, and silence about limits in any upload design invites storage and bandwidth exhaustion.",
      },
    ],
  },
  {
    slug: "openapi-responses-media-types",
    titleAr: "الردود وأنواع الوسائط: تغطية الحالة والتفاوض والأخطاء المشتركة",
    titleEn:
      "Responses and media types: status coverage, negotiation, and shared errors",
    summaryAr:
      "إعلان ردود العمليات بعقد صادق كامل: تغطية رموز الحالة التي ينتجها الخادم فعلًا (نجاح وإنشاء وحذف وأخطاء عميل وخادم)، وترويسات الرد (`Location` وحدود المعدل و`ETag`)، والتفاوض على المحتوى (`Content Negotiation`) بأنواع وسائط متعددة للعملية الواحدة، وإعادة استخدام ردود الأخطاء من `components/responses` بمخطط خطأ موحد، ومدخل إلى الروابط (`links`) وردود الاتصال (`callbacks`) لسير عمل متعدد الخطوات.",
    summaryEn:
      "Declaring operation responses as a complete honest contract: coverage of the status codes the server actually produces (success, creation, deletion, client and server errors), response headers (`Location`, rate limits, `ETag`), content negotiation with multiple media types per operation, reusing error responses from `components/responses` with a unified error schema, and an introduction to `links` and `callbacks` for multi-step workflows.",
    duration: "120 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110",
    prerequisitesAr: [
      "الدروس السابقة من هذه الوحدة: هيكل الوثيقة والمخططات والمعاملات وأجسام الطلب وأنواع المحتوى.",
      "الوحدة الأولى من هذه الدورة: دلالات رموز الحالة والتفاوض على المحتوى في `HTTP` وتصميم الأخطاء.",
      "أساسيات `TypeScript` وطلاقة `JSON` وباك إند سابق (`Node.js` أو `Django`) في المسار الموجّه.",
    ],
    prerequisitesEn: [
      "Previous lessons in this unit: document structure, schemas, parameters, request bodies, and content types.",
      "Unit 1 of this course: HTTP status-code semantics, content negotiation, and error design.",
      "TypeScript basics, JSON fluency, and a prior backend (Node.js or Django) in the guided path.",
    ],
    objectivesAr: [
      "تغطية رموز حالة كل عملية بصدق: ما ينتجه الخادم فعلًا معلن، وما لا ينتجه غير مخترع.",
      "إعلان ترويسات الرد ذات المعنى العقدي: `Location` للإنشاء وحدود المعدل والتخزين المؤقت و`ETag`.",
      "وصف التفاوض على المحتوى بأنواع وسائط متعددة ورد `406` عند طلب صيغة غير معلنة.",
      "توحيد أخطاء الواجهة بمخطط واحد وردود مشتركة مرجعية بدل نسخ شكل الخطأ في كل عملية.",
      "استخدام `links` و`callbacks` لوصف الخطوات التالية والإشعارات غير المتزامنة في العقد.",
    ],
    objectivesEn: [
      "Cover each operation's status codes honestly: what the server actually produces is declared, what it does not is not invented.",
      "Declare response headers with contract meaning: `Location` for creation, rate limits, caching, and `ETag`.",
      "Describe content negotiation with multiple media types and a 406 response for undeclared formats.",
      "Unify API errors behind one schema and referenced shared responses instead of copying the error shape per operation.",
      "Use `links` and `callbacks` to describe next steps and asynchronous notifications in the contract.",
    ],
    explanationAr: [
      "قسم `responses` في كل عملية هو وعدك الكامل للمستهلك: كل رمز حالة قد يعيده الخادم، وشكل جسمه، وترويساته ذات المعنى. العقد الصادق يغطي ما ينتجه التنفيذ فعلًا: نجاح القراءة `200`، والإنشاء `201` مع جسم المورد وترويسة `Location`، والحذف أو التحديث بلا جسم `204`، وأخطاء العميل المتوقعة (`400` للمدخلات، و`401` لغياب المصادقة، و`403` لنقص الصلاحية، و`404` لغياب المورد، و`409` للتعارض، و`422` لرفض التحقق الدلالي، و`429` لتجاوز المعدل)، وخطأ الخادم `500` بشكل عام لا يكشف داخليات. إعلان ردود لا ينتجها الخادم اختراعٌ يضلل العملاء، وإخفاء ردود ينتجها كذبٌ يكتشفونه في الإنتاج؛ وكلا الخطأين يعالجه اختبار عقد يقارن الردود الحية بالإعلان.",
      "لكل رد وصف (`description`) إلزامي في المواصفة يشرح معناه بلغة المستهلك، ومحتوى (`content`) بأنواع وسائط ومخططات، وترويسات (`headers`) معلنة بمخططاتها. الترويسات جزء من العقد لا تفصيل تنفيذ: `Location` بعد الإنشاء يخبر العميل عنوان المورد الجديد، وترويسات حدود المعدل (`RateLimit-Limit` و`RateLimit-Remaining` و`Retry-After` مع `429`) تخبره متى يعيد المحاولة، و`ETag` و`Cache-Control` يحكمان التخزين المؤقت والطلبات الشرطية. ما لا تعلنه من ترويسات قد يستخدمه عميل اليوم وينكسر غدًا حين تغيّره ظانًّا أنه داخلي؛ فأعلن ما تعتمد عليه، واعلم أن المعلن التزام.",
      "التفاوض على المحتوى (`Content Negotiation`) يعني أن العملية الواحدة قد تعيد أكثر من صيغة: `application/json` افتراضيًا، وربما `text/csv` لتصدير أو `application/pdf` لتقرير شهادة، ويختار العميل بترويسة `Accept`. في العقد تعلن كل نوع وسائط بمخططه داخل `content` الرد نفسه، وتعلن رد `406 Not Acceptable` حين يطلب العميل صيغة غير معلنة. احذر إعلان صيغ لا تنفذها بجودة حقيقية: تصدير `CSV` ناقص الأعمدة أو مختلف الترتيب عن `JSON` عقد مكسور بصيغة أخرى. ولاحظ أن أنواع الوسائط ذات اللواحق مثل `application/problem+json` لأخطاء `RFC 9457` خيار محترم لتوحيد الأخطاء إن اعتمدته بثبات عبر الواجهة كلها.",
      "وأخيرًا آليتا سير العمل: **الروابط** (`links`) تصف علاقات بين رد عملية وعمليات تالية ممكنة — بعد إنشاء حساب، رابط لجلب الملف الشخصي بمعامل مستخرج من الرد — فتصبح التنقلات جزءًا من العقد لا معرفة شفهية، وهي روح `HATEOAS` بصيغة عملية. و**ردود الاتصال** (`callbacks`) تصف طلبات سيجريها خادمك لاحقًا إلى عنوان يقدّمه العميل عند اكتمال عمل غير متزامن، وهي قريبة `webhooks` الجذرية لكنها مرتبطة بعملية بعينها وعنوانها يأتي من طلبها. كلتاهما اختياريتان، وقيمتهما تظهر في واجهات متعددة الخطوات والفرق المتعددة حيث يضيع سير العمل بين المحادثات.",
    ],
    explanationEn: [
      "The `responses` section of each operation is your complete promise to the consumer: every status code the server may return, its body shape, and its meaningful headers. An honest contract covers what the implementation actually produces: read success 200, creation 201 with the resource body and a `Location` header, deletion or body-less update 204, expected client errors (400 for input, 401 for missing authentication, 403 for insufficient permission, 404 for a missing resource, 409 for conflict, 422 for semantic validation rejection, 429 for rate limiting), and server error 500 in a generic shape exposing no internals. Declaring responses the server never produces is invention misleading clients; hiding responses it does produce is a lie they discover in production; both errors are treated by contract tests comparing live responses to the declaration.",
      "Every response has a `description`—required by the specification—explaining its meaning in the consumer's language, `content` with media types and schemas, and declared `headers` with their schemas. Headers are part of the contract, not implementation detail: `Location` after creation tells the client the new resource's URL, rate-limit headers (`RateLimit-Limit`, `RateLimit-Remaining`, and `Retry-After` with 429) tell it when to retry, and `ETag` with `Cache-Control` govern caching and conditional requests. A header you do not declare may be used by a client today and break tomorrow when you change it thinking it internal; declare what consumers rely on, and know that declared means committed.",
      "Content negotiation means one operation may return several formats: `application/json` by default, perhaps `text/csv` for export or `application/pdf` for a certificate report, chosen by the client via the `Accept` header. In the contract you declare each media type with its schema inside the response's `content`, and declare a `406 Not Acceptable` response when the client requests an undeclared format. Beware declaring formats you do not implement with real quality: a CSV export with missing columns or different ordering than the JSON is a broken contract in another format. Note that suffixed media types such as `application/problem+json` for RFC 9457 errors are a respectable choice for unifying errors if adopted consistently across the whole API.",
      "Finally, two workflow mechanisms: **links** describe relationships between an operation's response and possible next operations—after account creation, a link to fetch the profile with a parameter extracted from the response—making navigation part of the contract rather than oral knowledge, the spirit of HATEOAS in practical form. **Callbacks** describe requests your server will later make to a client-provided URL when asynchronous work completes; they are cousins of root `webhooks` but tied to a specific operation whose request supplies the address. Both are optional, and their value appears in multi-step APIs and multi-team settings where workflow gets lost between chats.",
    ],
    sections: [
      {
        title: {
          ar: "تغطية الحالة الصادقة: نجاح وإنشاء وحذف وأخطاء متوقعة",
          en: "Honest status coverage: success, creation, deletion, expected errors",
        },
        paragraphs: {
          ar: [
            "ابنِ قائمة ردود كل عملية من سلوكها الحقيقي لا من قالب محفوظ: عملية إنشاء حساب في عقد سند تعلن `201` بجسم `User`، و`400` لمدخلات مرفوضة، و`409` لبريد مسجل سلفًا، و`429` لتجاوز معدل المحاولات — وكل خطأ مرجع إلى رد مشترك في `components/responses` بمخطط `ErrorResponse` الموحد (`code` و`message` و`field_errors` اختيارية). عملية قراءة تعلن `200` و`401` و`404`، وعملية حذف تعلن `204` بلا محتوى و`404`. لاحظ أن `204` لا جسم له تعريفًا؛ إعلان محتوى معه تناقض ترفضه أدوات صارمة وعملاء مولّدون.",
            "استخدم مفاتيح نطاقية عند الحاجة الحقيقية فقط: `2XX` أو `4XX` أو `default` ردًا احتياطيًا لما لم يُعلن صراحة، لكنها لا تغني عن إعلان الرموز المحددة التي يتعامل معها العميل بمنطق مختلف؛ فعميل يميّز `409` لعرض رسالة «البريد مسجل» يحتاج إعلانه صريحًا لا ذائبًا في `4XX`. وقاعدة المراجعة: كل رمز ينتجه التنفيذ معلن، وكل رمز معلن ينتجه التنفيذ أو موثق سبب إعلانه الاحتياطي، واختبار عقد آلي يتحقق من الاتجاهين باستمرار.",
          ],
          en: [
            "Build each operation's response list from its real behavior, not a memorized template: an account-creation operation in Sanad's contract declares 201 with a `User` body, 400 for rejected input, 409 for an already-registered email, and 429 for attempt rate limiting—each error referencing a shared response in `components/responses` with the unified `ErrorResponse` schema (`code`, `message`, optional `field_errors`). A read operation declares 200, 401, and 404; a delete declares 204 with no content and 404. Note that 204 has no body by definition; declaring content with it is a contradiction strict tools and generated clients reject.",
            "Use range keys only where genuinely needed: `2XX`, `4XX`, or `default` as a fallback for the undeclared, but they never substitute for declaring specific codes the client handles with different logic; a client distinguishing 409 to show an 'email already registered' message needs it declared explicitly, not dissolved in `4XX`. The review rule: every code the implementation produces is declared, every declared code is produced or its fallback purpose documented, and an automated contract test verifies both directions continuously.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /auth/register:
    post:
      tags: [Auth]
      operationId: registerUser
      summary: Register a new learner account
      security:
        - csrfToken: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/RegisterRequest"
      responses:
        "201":
          description: Account created and session started.
          headers:
            Location:
              description: URL of the new account profile.
              schema:
                type: string
                format: uri-reference
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/User"
        "400":
          $ref: "#/components/responses/BadRequest"
        "409":
          $ref: "#/components/responses/Conflict"
        "429":
          $ref: "#/components/responses/RateLimited"
  /progress/{course_slug}:
    delete:
      tags: [Progress]
      operationId: resetCourseProgress
      summary: Reset progress in one course
      parameters:
        - $ref: "#/components/parameters/CourseSlug"
      responses:
        "204":
          description: Progress reset; no body is returned.
        "401":
          $ref: "#/components/responses/Unauthorized"
        "404":
          $ref: "#/components/responses/NotFound"
components:
  responses:
    Conflict:
      description: The request conflicts with current state.
      content:
        application/json:
          schema:
            $ref: "#/components/schemas/ErrorResponse"
    RateLimited:
      description: Too many requests; retry after the indicated delay.
      headers:
        Retry-After:
          description: Seconds to wait before retrying.
          schema:
            type: integer
            minimum: 1
      content:
        application/json:
          schema:
            $ref: "#/components/schemas/ErrorResponse"`,
          explanation: {
            ar: "تغطية صادقة بلا اختراع: إنشاء بـ`201` وترويسة `Location`، وحذف بـ`204` بلا محتوى، وأخطاء مشتركة مرجعية منها `429` بترويسة `Retry-After` معلنة بمخططها.",
            en: "Honest coverage without invention: creation with 201 and a `Location` header, deletion with 204 and no content, and referenced shared errors including 429 with a schema-declared `Retry-After` header.",
          },
          expectedOutput: `# POST /auth/register (new email)      -> 201 + Location: /api/v1/auth/me
# POST /auth/register (existing email) -> 409 {"code": "CONFLICT", ...}
# DELETE /progress/django              -> 204, empty body, as contracted.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعلن ما لا تنتج ولا تخفِ ما تنتج",
            en: "Warning: declare nothing you do not produce, hide nothing you do",
          },
          body: {
            ar: "نسخ قالب ردود كامل (`200` و`400` و`401` و`403` و`404` و`500`) في كل عملية دون تمحيص يعلن أكاذيب ويخفي حقائق معًا. ابنِ قائمة كل عملية من سلوكها، وراجِعها عند كل تغيير تنفيذ، ودع اختبارات العقد تصطاد الانحراف في الاتجاهين.",
            en: "Copying a full response template (200, 400, 401, 403, 404, 500) into every operation unexamined declares lies and hides truths at once. Build each operation's list from its behavior, review it at every implementation change, and let contract tests catch drift in both directions.",
          },
        },
      },
      {
        title: {
          ar: "التفاوض على المحتوى وترويسات الرد العقدية",
          en: "Content negotiation and contractual response headers",
        },
        paragraphs: {
          ar: [
            "حين تعيد العملية أكثر من صيغة، أعلن كل نوع وسائط بمخططه داخل `content` الرد: قائمة تقدم تعيد `application/json` بمخطط مصفوفة، و`text/csv` بمخطط سلسلة للتصدير، وربما `application/pdf` ثنائيًا لتقرير. العميل يختار بـ`Accept`، وطلب صيغة غير معلنة يرد `406` معلنًا بجسم خطأ موحد. ترتيب الأنواع في الوثيقة لا يفرض أولوية خادم؛ الأولوية منطق تنفيذ يوثق في الوصف إن كان مهمًا. واحذر صيغًا معلنة ناقصة التنفيذ: تصدير يفقد أعمدة أو يغيّر معناها عقد مكسور ولو كان `JSON` سليمًا.",
            "الترويسات المعلنة التزامات: حدود المعدل على الردود ذات الصلة، و`ETag` على موارد قابلة للتخزين المؤقت مع رد `304` للطلبات الشرطية، و`Cache-Control` حيث يحكم التخزين. عرّف الترويسات المتكررة مرة واحدة في `components/headers` وأشر إليها، فتتغير سياسة المعدل أو التخزين في مكان واحد. وتذكّر أن بعض الترويسات محجوزة المعنى في `HTTP` (`Content-Type` و`Accept` و`Authorization`) لا تُعرَّف معاملات ولا ترويسات رد مخصصة؛ المواصفة تمنع إعادة تعريفها لأن معناها ثابت بروتوكوليًا.",
          ],
          en: [
            "When an operation returns several formats, declare each media type with its schema inside the response `content`: a progress list returning `application/json` with an array schema, `text/csv` with a string schema for export, perhaps binary `application/pdf` for a report. The client chooses via `Accept`, and requesting an undeclared format returns a declared 406 with the unified error body. Type order in the document imposes no server priority; priority is implementation logic documented in the description if it matters. Beware declared formats with incomplete implementation: an export losing columns or changing their meaning is a broken contract even if the JSON is sound.",
            "Declared headers are commitments: rate limits on relevant responses, `ETag` on cacheable resources with a 304 response for conditional requests, and `Cache-Control` where caching is governed. Define repeated headers once in `components/headers` and reference them, so rate or caching policy changes in one place. Remember some headers have reserved HTTP meaning (`Content-Type`, `Accept`, `Authorization`) and are not defined as parameters or custom response headers; the specification forbids redefining them because their meaning is protocol-fixed.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /progress:
    get:
      tags: [Progress]
      operationId: listAllProgress
      summary: Progress across all enrolled courses
      responses:
        "200":
          description: Progress list in the negotiated format.
          headers:
            RateLimit-Limit:
              $ref: "#/components/headers/RateLimitLimit"
            RateLimit-Remaining:
              $ref: "#/components/headers/RateLimitRemaining"
            ETag:
              description: Validator for conditional requests.
              schema:
                type: string
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/CourseProgress"
            text/csv:
              schema:
                type: string
                description: CSV export, one row per course.
        "304":
          description: Not modified since the supplied ETag.
        "401":
          $ref: "#/components/responses/Unauthorized"
        "406":
          description: Requested format is not available; use JSON or CSV.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"
components:
  headers:
    RateLimitLimit:
      description: Maximum requests allowed in the current window.
      schema:
        type: integer
        minimum: 1
    RateLimitRemaining:
      description: Requests remaining in the current window.
      schema:
        type: integer
        minimum: 0`,
          explanation: {
            ar: "تفاوض محتوى معلن بصيغتين ومخطط لكل منهما ورد `406` للصيغ الغريبة، وترويسات معدل مشتركة مرجعية و`ETag` مع رد `304` للطلبات الشرطية.",
            en: "Declared content negotiation with two formats, a schema for each, and a 406 for foreign formats, plus referenced shared rate-limit headers and an `ETag` with a 304 for conditional requests.",
          },
          expectedOutput: `# GET /progress            Accept: application/json -> 200 JSON + ETag
# GET /progress            Accept: text/csv         -> 200 CSV export
# GET /progress            Accept: application/xml  -> 406 ErrorResponse
# GET /progress            If-None-Match: "abc123"  -> 304, empty body`,
        },
        table: {
          title: {
            ar: "رموز وترويسات الرد: ماذا تعلن ومتى",
            en: "Response codes and headers: what to declare and when",
          },
          headers: {
            ar: ["الحالة", "الرمز", "الجسم والترويسات"],
            en: ["Situation", "Code", "Body and headers"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة أو تحديث ناجح بجسم",
                "`200`",
                "مخطط المورد وأنواع وسائط معلنة",
              ],
              cellsEn: [
                "Successful read or update with body",
                "200",
                "Resource schema and declared media types",
              ],
            },
            {
              cellsAr: [
                "إنشاء مورد جديد",
                "`201`",
                "جسم المورد المنشأ وترويسة `Location`",
              ],
              cellsEn: [
                "New resource created",
                "201",
                "Created resource body and `Location` header",
              ],
            },
            {
              cellsAr: [
                "نجاح بلا جسم (حذف/إعادة تعيين)",
                "`204`",
                "لا محتوى إطلاقًا تعريفًا",
              ],
              cellsEn: [
                "Success with no body (delete/reset)",
                "204",
                "No content at all, by definition",
              ],
            },
            {
              cellsAr: [
                "تعارض حالة (بريد مسجل)",
                "`409`",
                "مخطط الخطأ الموحد مرجعًا مشتركًا",
              ],
              cellsEn: [
                "State conflict (registered email)",
                "409",
                "Unified error schema as a shared reference",
              ],
            },
            {
              cellsAr: [
                "صيغة مطلوبة غير معلنة",
                "`406`",
                "خطأ موحد يسمي الصيغ المتاحة",
              ],
              cellsEn: [
                "Requested format undeclared",
                "406",
                "Unified error naming available formats",
              ],
            },
            {
              cellsAr: [
                "تجاوز معدل الطلبات",
                "`429`",
                "خطأ موحد وترويسة `Retry-After`",
              ],
              cellsEn: [
                "Rate limit exceeded",
                "429",
                "Unified error and `Retry-After` header",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الترويسة المعلنة التزام والترويسة الخفية قنبلة",
            en: "Tip: a declared header is a commitment; a hidden one is a landmine",
          },
          body: {
            ar: "أي ترويسة يعتمد عليها عميل — معدل أو تخزين أو موقع — أعلنها بمخططها حتى يعرف الجميع أنها عقد. وأي ترويسة داخلية لا تعلنها راقب ألا يتسرب اعتماد عليها؛ فالاعتماد الخفي ينكسر عند أول تغيير تظنه آمنًا.",
            en: "Any header a client relies on—rate, caching, location—declare with its schema so everyone knows it is contract. And watch that no hidden dependence grows on undeclared internal headers; hidden dependence breaks at the first change you thought safe.",
          },
        },
      },
      {
        title: {
          ar: "الأخطاء الموحدة والروابط وردود الاتصال",
          en: "Unified errors, links, and callbacks",
        },
        paragraphs: {
          ar: [
            "مخطط خطأ واحد لكل الواجهة قرار يربح الجميع: `ErrorResponse` في عقد سند بحقول `code` ثابت للبرمجة و`message` للإنسان و`field_errors` اختيارية لتفاصيل الحقول، وردود مشتركة في `components/responses` (`BadRequest` و`Unauthorized` و`Forbidden` و`NotFound` و`Conflict` و`RateLimited`) تشير إليها العمليات بمرجع. العميل يكتب معالج خطأ واحدًا، والوثائق تتكلم لغة واحدة، وتغيير شكل الخطأ قرار واحد مرئي في طلب دمج واحد. بديل محترم هو `application/problem+json` من `RFC 9457` بحقول `type` و`title` و`status` و`detail`؛ اختر أحدهما والتزم به عبر الواجهة كلها، فالخليط أسوأ من كليهما.",
            "الروابط وردود الاتصال يصفان ما بعد الرد: رابط `getCurrentUser` بعد تسجيل ناجح يعلن الخطوة التالية ويربط معاملها من جسم الرد بتعبير وقت تشغيل (`$response.body#/id`)، ورد اتصال عند اكتمال تصحيح امتحان غير متزامن يعلن طلبًا سيجريه الخادم إلى عنوان يقدمه العميل في جسم طلبه. كلاهما اختياري ولا يعوضان توثيق سير العمل نثرًا، لكنهما يجعلان التنقل والإشعار قابلين للاكتشاف آليًا. ابدأ بالروابط للخطوات البديهية التالية، ولا تضف ردود اتصال إلا لعمل غير متزامن حقيقي بعنوان عميل موثق وآلية تحقق من التوقيع.",
          ],
          en: [
            "One error schema for the whole API is a decision everyone wins from: `ErrorResponse` in Sanad's contract with a stable machine `code`, a human `message`, and optional `field_errors` for per-field detail, plus shared responses in `components/responses` (`BadRequest`, `Unauthorized`, `Forbidden`, `NotFound`, `Conflict`, `RateLimited`) that operations reference. The client writes one error handler, the docs speak one language, and changing the error shape is one visible decision in one pull request. A respectable alternative is `application/problem+json` from RFC 9457 with `type`, `title`, `status`, and `detail` fields; choose one and commit across the whole API—the mixture is worse than either.",
            "Links and callbacks describe what comes after the response: a `getCurrentUser` link after successful registration declares the next step and binds its parameter from the response body with a runtime expression (`$response.body#/id`), and a callback on asynchronous exam-grading completion declares a request the server will make to a client-supplied URL from its request body. Both are optional and do not replace prose workflow documentation, but they make navigation and notification machine-discoverable. Start with links for obvious next steps, and add callbacks only for genuinely asynchronous work with a documented client URL and signature verification.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `paths:
  /auth/register:
    post:
      tags: [Auth]
      operationId: registerUser
      summary: Register a new learner account
      responses:
        "201":
          description: Account created and session started.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/User"
          links:
            GetCurrentUser:
              operationId: getCurrentUser
              description: Fetch the freshly created account profile.
        "409":
          $ref: "#/components/responses/Conflict"
  /exams/final/submit:
    post:
      tags: [Exams]
      operationId: submitFinalExam
      summary: Submit final exam for asynchronous grading
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [answers, callback_url]
              properties:
                answers:
                  type: array
                  minItems: 1
                  items:
                    $ref: "#/components/schemas/ExamAnswer"
                callback_url:
                  type: string
                  format: uri
      responses:
        "202":
          description: Accepted; grading result arrives via callback.
          content:
            application/json:
              schema:
                type: object
                required: [submission_id, status]
                properties:
                  submission_id:
                    type: string
                    format: uuid
                  status:
                    type: string
                    const: grading
      callbacks:
        gradingComplete:
          "{$request.body#/callback_url}":
            post:
              summary: Grading finished notification
              requestBody:
                required: true
                content:
                  application/json:
                    schema:
                      $ref: "#/components/schemas/FinalExamResult"
              responses:
                "200":
                  description: Notification received by the client.`,
          explanation: {
            ar: "رابط يعلن الخطوة التالية بعد الإنشاء، ورد `202` لعمل غير متزامن مع رد اتصال يصف إشعار اكتمال التصحيح إلى عنوان العميل بمخطط النتيجة نفسه.",
            en: "A link declaring the next step after creation, and a 202 for asynchronous work with a callback describing the grading-complete notification to the client's URL under the result schema itself.",
          },
          expectedOutput: `# POST /auth/register -> 201; docs show link: GetCurrentUser (next step).
# POST /exams/final/submit -> 202 {"status": "grading", ...}
# Later: server POSTs FinalExamResult to the client's callback_url.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ردود الاتصال عناوين يتحكم بها العميل",
            en: "Security: callbacks are client-controlled URLs",
          },
          body: {
            ar: "عنوان رد الاتصال الذي يقدمه العميل قد يشير إلى خدمات داخلية فيصبح خادمك وكيل هجوم (`SSRF`). قيّد العناوين المقبولة، وامنع النطاقات الداخلية، ووقّع الإشعارات حتى يتحقق العميل من مصدرها، ولا تتبع إعادة توجيه بلا حدود.",
            en: "A client-supplied callback URL may point at internal services, turning your server into an attack proxy (SSRF). Restrict acceptable URLs, block internal ranges, sign notifications so clients can verify origin, and do not follow redirects without limits.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أشكال خطأ مختلفة في كل عملية",
          en: "A different error shape in every operation",
        },
        body: {
          ar: 'حين تعيد عملية `{error: "..."}` وأخرى `{detail: ...}` وثالثة نصًا خامًا، يكتب العميل معالجًا لكل عملية ويضيع معنى الرموز. وحّد مخطط الخطأ والردود المشتركة مرجعيًا، واجعل `code` ثابتًا للبرمجة و`message` للإنسان، ولا تغيّر الشكل إلا بإصدار عقد جديد.',
          en: 'When one operation returns `{error: "..."}`, another `{detail: ...}`, and a third raw text, clients write a handler per operation and code meanings dissolve. Unify the error schema and shared responses by reference, keep `code` stable for programming and `message` for humans, and change the shape only with a new contract version.',
        },
      },
      {
        kind: "note",
        title: {
          ar: "`200` لكل نجاح و`400` لكل فشل",
          en: "200 for every success and 400 for every failure",
        },
        body: {
          ar: "تسطيح الرموز يمحو معلومات يحتاجها العميل والمراقبة والتخزين المؤقت: الإنشاء `201`، والحذف `204`، والقبول غير المتزامن `202`، والتعارض `409`، والمعدل `429`. استخدم الرمز الأدق الذي ينتجه سلوكك فعلًا وأعلنه؛ فالرمز جزء من العقد لا زخرفة بروتوكول.",
          en: "Flattening codes erases information clients, monitoring, and caching need: creation 201, deletion 204, asynchronous acceptance 202, conflict 409, rate limiting 429. Use the most precise code your behavior actually produces and declare it; the code is part of the contract, not protocol decoration.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ `500` يكشف داخليات الخادم",
          en: "A 500 error exposing server internals",
        },
        body: {
          ar: "إعلان أو إنتاج جسم خطأ يحمل تتبع مكدس (`Stack Trace`) أو استعلامات أو مسارات ملفات يهدي المهاجم خريطة نظامك. رد الخادم العام مخطط خطأ موحد برسالة عامة ورمز تتبع داخلي، والتفاصيل في سجلاتك وحدها لا في العقد ولا في الرد.",
          en: "Declaring or producing an error body carrying stack traces, queries, or file paths hands attackers a map of your system. The public server response is the unified error schema with a generic message and an internal trace code; details live in your logs alone, not in the contract or the response.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ردود عملية شهادة كاملة التغطية",
          en: "Fully covered responses for a certificate operation",
        },
        prompt: {
          ar: "عرّف عملية إصدار شهادة `POST /certificates` بردود: `201` بجسم الشهادة وترويسة `Location`، و`400` و`401` و`403` و`409` ردودًا مشتركة مرجعية، و`429` بترويسة `Retry-After`، ورابط خطوة تالية للتحقق العام من الشهادة.",
          en: "Define a certificate-issuing `POST /certificates` operation with responses: 201 with the certificate body and a `Location` header, 400/401/403/409 as referenced shared responses, 429 with a `Retry-After` header, and a next-step link to public certificate verification.",
        },
        requirements: {
          ar: [
            "كل رد موصوف، والأخطاء مرجعية مشتركة لا منسوخة الأشكال.",
            "ترويسات `Location` و`Retry-After` معلنة بمخططاتها.",
            "رابط يربط معامل التحقق من جسم رد الإنشاء بتعبير وقت تشغيل.",
          ],
          en: [
            "Every response described; errors are shared references, not copied shapes.",
            "`Location` and `Retry-After` headers declared with their schemas.",
            "A link binding the verification parameter from the creation response body via a runtime expression.",
          ],
        },
        hint: {
          ar: "اسأل عن سلوك الخادم الحقيقي رمزًا رمزًا قبل الكتابة، ثم اجعل كل خطأ مرجعًا وكل ترويسة معتمدة معلنة.",
          en: "Ask about real server behavior code by code before writing, then make every error a reference and every relied-upon header declared.",
        },
        solution: {
          language: "yaml",
          code: `paths:
  /certificates:
    post:
      tags: [Certificates]
      operationId: issueCertificate
      summary: Issue a completion certificate
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [course_slug]
              additionalProperties: false
              properties:
                course_slug:
                  type: string
                  pattern: "^[a-z0-9-]+$"
                  maxLength: 64
      responses:
        "201":
          description: Certificate issued.
          headers:
            Location:
              description: Public verification URL of the certificate.
              schema:
                type: string
                format: uri-reference
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Certificate"
          links:
            VerifyCertificate:
              operationId: verifyCertificate
              parameters:
                certificate_code: "$response.body#/certificate_code"
              description: Verify the issued certificate publicly.
        "400":
          $ref: "#/components/responses/BadRequest"
        "401":
          $ref: "#/components/responses/Unauthorized"
        "403":
          $ref: "#/components/responses/Forbidden"
        "409":
          $ref: "#/components/responses/Conflict"
        "429":
          $ref: "#/components/responses/RateLimited"`,
          explanation: {
            ar: "تغطية صادقة كاملة: إنشاء موثق الترويسة والرابط، وأخطاء مشتركة مرجعية تشمل المعدل بترويسته، فلا سلوك مفاجئ خارج العقد.",
            en: "Complete honest coverage: creation with documented header and link, and referenced shared errors including rate limiting with its header—no surprising behavior outside the contract.",
          },
        },
      },
      {
        title: {
          ar: "تفاوض محتوى لتقرير تقدم بثلاث صيغ",
          en: "Content negotiation for a progress report in three formats",
        },
        prompt: {
          ar: "عرّف عملية `GET /progress/report` تعيد `JSON` و`CSV` و`PDF` بأنواع وسائط معلنة ومخطط لكل منها، ورد `406` للصيغ الغريبة، وترويسات تخزين مؤقت مع رد `304`، ووثّق في الوصف أولوية الصيغة عند غياب `Accept`.",
          en: "Define a `GET /progress/report` operation returning JSON, CSV, and PDF with declared media types and a schema each, a 406 response for foreign formats, caching headers with a 304 response, and documented format priority when `Accept` is absent.",
        },
        requirements: {
          ar: [
            "ثلاثة أنواع وسائط معلنة بمخططاتها، و`PDF` ثنائي بمخطط `format: binary`.",
            "رد `406` بجسم خطأ موحد يسمي الصيغ المتاحة.",
            "`ETag` معلن ورد `304` بلا جسم، وأولوية افتراضية موثقة.",
          ],
          en: [
            "Three declared media types with schemas; PDF binary with a `format: binary` schema.",
            "A 406 response with the unified error body naming available formats.",
            "Declared `ETag` and a body-less 304; documented default priority.",
          ],
        },
        hint: {
          ar: "الصيغة المعلنة التزام تنفيذ كامل الجودة؛ لا تعلن صيغة لن تنفذها بمعنى مكافئ للصيغ الأخرى.",
          en: "A declared format is a full-quality implementation commitment; do not declare a format you will not implement with equivalent meaning.",
        },
        solution: {
          language: "yaml",
          code: `paths:
  /progress/report:
    get:
      tags: [Progress]
      operationId: getProgressReport
      summary: Downloadable progress report
      description: |
        Format is chosen by the Accept header.
        Without Accept, JSON is returned.
      responses:
        "200":
          description: Progress report in the negotiated format.
          headers:
            ETag:
              description: Validator for conditional requests.
              schema:
                type: string
            Cache-Control:
              description: Private caching policy for this report.
              schema:
                type: string
                examples: ["private, max-age=60"]
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/CourseProgress"
            text/csv:
              schema:
                type: string
                description: One row per course, same fields as JSON.
            application/pdf:
              schema:
                type: string
                format: binary
        "304":
          description: Not modified since the supplied ETag.
        "401":
          $ref: "#/components/responses/Unauthorized"
        "406":
          description: Format not available; use JSON, CSV, or PDF.
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ErrorResponse"`,
          explanation: {
            ar: "ثلاث صيغ معلنة بمخططاتها وأولوية موثقة، ورفض صيغة غريبة بـ`406`، وتخزين مؤقت عقدي بـ`ETag` و`304` — التفاوض كله داخل العقد لا في العرف.",
            en: "Three formats declared with schemas and documented priority, foreign-format rejection with 406, and contractual caching via `ETag` and 304—negotiation entirely inside the contract, not in convention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قسم `responses` وعد كامل: كل رمز ينتجه الخادم معلن بشكل جسمه وترويساته، ولا رمز مخترع ولا سلوك مخفي.",
      "الإنشاء `201` مع `Location`، والحذف `204` بلا جسم، والقبول غير المتزامن `202`، والتعارض `409`، والمعدل `429` مع `Retry-After`.",
      "التفاوض على المحتوى أنواع وسائط معلنة بمخطط لكل منها داخل الرد، و`406` للصيغ غير المعلنة، وصيغة معلنة ناقصة التنفيذ عقد مكسور.",
      "مخطط خطأ واحد وردود مشتركة مرجعية في `components/responses` توحّد معالجة العملاء ولغة الوثائق.",
      "`links` تعلن الخطوات التالية و`callbacks` الإشعارات غير المتزامنة، مع حذر أمني من عناوين يتحكم بها العميل.",
    ],
    takeawaysEn: [
      "The `responses` section is a complete promise: every code the server produces declared with body shape and headers, no invented codes and no hidden behavior.",
      "Creation is 201 with `Location`, deletion 204 with no body, asynchronous acceptance 202, conflict 409, rate limiting 429 with `Retry-After`.",
      "Content negotiation is media types declared with a schema each inside the response, 406 for undeclared formats, and a declared-but-half-implemented format is a broken contract.",
      "One error schema and referenced shared responses in `components/responses` unify client handling and documentation language.",
      "`links` declare next steps and `callbacks` asynchronous notifications, with security care around client-controlled URLs.",
    ],
    glossary: [
      {
        term: "Content Negotiation",
        definition: {
          ar: "اختيار صيغة الرد بترويسة `Accept` من أنواع وسائط معلنة في عقد العملية، ورفض غير المعلن بـ`406`.",
          en: "Choosing the response format via the `Accept` header from media types declared in the operation's contract, rejecting undeclared ones with 406.",
        },
      },
      {
        term: "Media Type",
        definition: {
          ar: "معرّف صيغة المحتوى مثل `application/json` و`text/csv`، يعلن في `content` مع مخطط الصيغة.",
          en: "A content format identifier such as `application/json` or `text/csv`, declared in `content` with the format's schema.",
        },
      },
      {
        term: "ETag",
        definition: {
          ar: "ترويسة محقق لنسخة المورد تتيح طلبات شرطية ترد `304` عند عدم التغيّر، وتُعلن في عقد الرد.",
          en: "A resource-version validator header enabling conditional requests answered 304 when unchanged, declared in the response contract.",
        },
      },
      {
        term: "Link",
        definition: {
          ar: "وصف علاقة بين رد عملية وعملية تالية ممكنة، بمعاملات مربوطة من الرد بتعبيرات وقت تشغيل.",
          en: "A described relationship between an operation's response and a possible next operation, with parameters bound from the response via runtime expressions.",
        },
      },
      {
        term: "Callback",
        definition: {
          ar: "طلب مستقبلي يجريه الخادم إلى عنوان يقدمه العميل عند اكتمال عمل غير متزامن، موصوف داخل العملية.",
          en: "A future request the server makes to a client-supplied URL when asynchronous work completes, described inside the operation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// response-coverage.js - check declared responses against contract rules
// Run: node response-coverage.js
const doc = {
  paths: {
    "/auth/register": {
      post: {
        operationId: "registerUser",
        responses: {
          "201": { description: "Created", headers: ["Location"], content: ["application/json"] },
          "400": { description: "Bad input", content: ["application/json"] },
          "409": { description: "Email taken", content: ["application/json"] },
          "429": { description: "Rate limited", headers: ["Retry-After"], content: ["application/json"] },
        },
      },
    },
    "/progress": {
      get: {
        operationId: "listAllProgress",
        responses: {
          "200": { description: "Progress", content: ["application/json", "text/csv"] },
          "401": { description: "Auth required", content: ["application/json"] },
        },
      },
    },
    "/progress/{course_slug}": {
      delete: {
        operationId: "resetCourseProgress",
        responses: {
          "204": { description: "Reset", content: ["application/json"] }, // bug: 204 with body
          "404": { description: "Not found", content: ["application/json"] },
        },
      },
    },
    "/exams/final/submit": {
      post: {
        operationId: "submitFinalExam",
        responses: {
          "200": { description: "Graded", content: ["application/json"] }, // async work, should be 202
        },
      },
    },
  },
};

const problems = [];
for (const [path, item] of Object.entries(doc.paths)) {
  for (const [method, op] of Object.entries(item)) {
    const where = method.toUpperCase() + " " + path;
    const codes = Object.keys(op.responses);
    if (!codes.some((c) => c.startsWith("2")))
      problems.push(where + ": no 2xx success response declared");
    if (method !== "get" && !codes.some((c) => c.startsWith("4")))
      problems.push(where + ": mutating operation declares no 4xx error");
    for (const [code, res] of Object.entries(op.responses)) {
      if (!res.description)
        problems.push(where + " " + code + ": missing description");
      if (code === "204" && res.content && res.content.length)
        problems.push(where + " 204: must not declare content");
      if (code === "201" && !(res.headers || []).includes("Location"))
        problems.push(where + " 201: missing Location header");
      if (code === "429" && !(res.headers || []).includes("Retry-After"))
        problems.push(where + " 429: missing Retry-After header");
      if ((res.content || []).length > 1 && !codes.includes("406"))
        problems.push(where + ": multiple media types but no 406 declared");
    }
  }
}

console.log("operations checked: " +
  Object.values(doc.paths).reduce((n, item) => n + Object.keys(item).length, 0));
if (problems.length) {
  console.log("coverage problems:");
  problems.forEach((p) => console.log("  " + p));
} else {
  console.log("all response contracts look complete");
}

// Output:
// operations checked: 4
// coverage problems:
//   GET /progress: multiple media types but no 406 declared
//   DELETE /progress/{course_slug} 204: must not declare content
//   POST /exams/final/submit: mutating operation declares no 4xx error`,
    quiz: [
      {
        questionAr:
          "عملية إنشاء تعيد `200` بجسم المورد دون ترويسة موقع، والعملاء يستنتجون العنوان بتركيب المسارات يدويًا. ما إصلاح العقد؟",
        questionEn:
          "A creation operation returns 200 with the resource body and no location header, and clients infer the URL by assembling paths manually. What is the contract fix?",
        optionsAr: [
          "إبقاء `200` وإضافة حقل عنوان داخل الجسم فقط",
          "إعادة `204` لأن الجسم غير مهم بعد الإنشاء",
          "توثيق تركيب المسار في وصف العملية واعتباره عقدًا كافيًا",
          "إعلان `201` بجسم المورد المنشأ وترويسة `Location` بمخططها، فتصبح العنوان والدلالة عقدًا صريحًا",
        ],
        optionsEn: [
          "Keep 200 and add a URL field inside the body only",
          "Return 204 because the body does not matter after creation",
          "Document path assembly in the operation description as a sufficient contract",
          "Declare 201 with the created resource body and a schema-declared `Location` header, making URL and semantics explicit contract",
        ],
        answer: 3,
        explanationAr:
          "دلالة الإنشاء وعنوان المورد الجديد معلومات عقدية قياسية في `HTTP`؛ دفنها في حقل جسم أو وصف نثري يجعل كل عميل يخمّن بطريقته.",
        explanationEn:
          "Creation semantics and the new resource's URL are standard HTTP contract information; burying them in a body field or prose description makes every client guess its own way.",
      },
      {
        questionAr:
          "عملية تعلن صيغتَي `JSON` و`CSV`، لكن تصدير `CSV` يفقد عمودين موجودين في `JSON` ولا يرد الخادم `406` أبدًا لصيغ غريبة بل يعيد `JSON` صامتًا. ما التشخيص؟",
        questionEn:
          "An operation declares JSON and CSV formats, but the CSV export loses two columns present in JSON, and the server never returns 406 for foreign formats, silently returning JSON instead. What is the diagnosis?",
        optionsAr: [
          "لا مشكلة؛ الصيغة الافتراضية الصامتة سلوك ودود للعملاء",
          "عقد مكسور مرتين: صيغة معلنة ناقصة المعنى، ورفض صيغة غير معلنة يجب أن يكون `406` صريحًا لا بديلًا صامتًا يخفي خطأ العميل",
          "المشكلة في ترتيب أنواع الوسائط داخل الوثيقة فقط",
          "الحل حذف `CSV` من العقد وإبقاؤه ميزة سرية لمن يعرفه",
        ],
        optionsEn: [
          "No problem; a silent default format is client-friendly behavior",
          "A twice-broken contract: a declared format with diminished meaning, and undeclared-format rejection must be an explicit 406, not a silent substitute hiding client error",
          "Only the media-type order inside the document is the problem",
          "Delete CSV from the contract and keep it a secret feature for those who know",
        ],
        answer: 1,
        explanationAr:
          "الصيغة المعلنة التزام معنى مكافئ، والصمت عند طلب صيغة غريبة يحوّل خطأ عميل صريحًا إلى بيانات خاطئة الصيغة يكتشفها متأخرًا.",
        explanationEn:
          "A declared format is an equivalent-meaning commitment, and silence on a foreign-format request turns an explicit client error into wrongly-formatted data discovered late.",
      },
      {
        questionAr:
          "فريق ينسخ قالب ردود كاملًا في كل عملية، فتعلن عملية قراءة عامة `401` و`403` و`409` لا تنتجها أبدًا، بينما عملية دفع لا تعلن `402` الذي تنتجه فعلًا. ما القاعدة المنتهكة؟",
        questionEn:
          "A team copies a full response template into every operation, so a public read declares 401/403/409 it never produces, while a payment operation omits the 402 it actually produces. What rule is violated?",
        optionsAr: [
          "لا قاعدة؛ القوالب الموحدة أفضل من التخصيص دائمًا",
          "المشكلة جمالية فقط ما دامت الوثائق تبدو مكتملة",
          "تغطية صادقة من سلوك كل عملية: المعلن يُنتَج والمنتَج يُعلن، والقالب الأعمى يكذب في الاتجاهين معًا",
          "الحل إضافة `default` لكل عملية ونسيان الرموز المحددة",
        ],
        optionsEn: [
          "No rule; uniform templates are always better than tailoring",
          "Only an aesthetic problem as long as the docs look complete",
          "Honest coverage from each operation's behavior: declared is produced and produced is declared; a blind template lies in both directions",
          "Add `default` to every operation and forget specific codes",
        ],
        answer: 2,
        explanationAr:
          "الرمز المعلن الذي لا يُنتج يبني العملاء منطقًا ميتًا، والمنتج غير المعلن يفاجئهم في الإنتاج؛ اختبارات العقد تصطاد الانحرافين.",
        explanationEn:
          "A declared-but-never-produced code makes clients build dead logic, and a produced-but-undeclared one surprises them in production; contract tests catch both drifts.",
      },
      {
        questionAr:
          "عملية تصحيح امتحان غير متزامنة تعيد `200` فورًا بجسم نتيجة فارغ «حتى لا ينتظر العميل»، ثم تصل النتيجة الحقيقية بعد دقائق بلا إشعار معلن. ما التصميم العقدي السليم؟",
        questionEn:
          "An asynchronous exam-grading operation immediately returns 200 with an empty result body 'so the client does not wait', then the real result arrives minutes later with no declared notification. What is the sound contract design?",
        optionsAr: [
          "`202 Accepted` بحالة معالجة معلنة، وآلية إشعار أو استطلاع موصوفة في العقد (`callbacks` أو عملية حالة)، فلا نتيجة فارغة متنكرة في زي نجاح",
          "إبقاء `200` الفارغ وتوثيق الانتظار في محادثة الفريق",
          "حجب الطلب حتى ينتهي التصحيح مهما طال",
          "إعادة `404` حتى تجهز النتيجة ثم `200`",
        ],
        optionsEn: [
          "202 Accepted with a declared processing state, and a notification or polling mechanism described in the contract (callbacks or a status operation), so no empty result masquerades as success",
          "Keep the empty 200 and document the waiting in team chat",
          "Hold the request until grading finishes, however long it takes",
          "Return 404 until the result is ready, then 200",
        ],
        answer: 0,
        explanationAr:
          "`202` هو رمز القبول غير المتزامن الصادق، وآلية الاكتمال جزء من العقد لا معرفة شفهية؛ النتيجة الفارغة بـ`200` كذبة دلالية تكسر منطق كل عميل.",
        explanationEn:
          "202 is the honest asynchronous-acceptance code, and the completion mechanism is part of the contract, not oral knowledge; an empty result under 200 is a semantic lie breaking every client's logic.",
      },
    ],
  },
];
