import type { CourseLesson } from "@/data/course-types";

export const restOpenapiUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "rest-request-response-design",
    titleAr: "تصميم أجسام الطلب والرد: تمثيلات نظيفة لا تسرّب نموذج البيانات",
    titleEn:
      "Request and response body design: clean representations that do not leak the data model",
    summaryAr:
      "الدرس الخامس في وحدة أساسيات `REST` ضمن دورة متوسطة تفترض `JavaScript`/`TypeScript` ويفضّل أساسيات باك إند (`Node.js` أو `Django`). بعد الموارد والمناهج والترويسات، نصمم ما داخل الجسم: الاختيار بين غلاف (`Envelope`) ومورد عارٍ، واتفاقيات تسمية الحقول وثباتها، وتمثيل الطوابع الزمنية والمعرّفات والمال والقيم المعدودة دون أخطاء تقريب أو مناطق زمنية، والفرق الدلالي بين `null` والغياب في `PATCH` خاصة، والتوسيع والتضمين (`Expansion`/`Embedding`) وحدودهما، وفصل كائن نقل البيانات (`DTO`) عن نموذج قاعدة البيانات حتى لا تتسرب حقول داخلية ولا يرتبط العقد العام بمخططك الداخلي. الهدف تمثيلات يثق بها العميل وتتطور بأمان.",
    summaryEn:
      "The fifth lesson in the REST foundations unit of an intermediate course assuming JavaScript/TypeScript and ideally backend basics (Node.js or Django). After resources, methods, and headers, we design what goes inside the body: choosing between envelope and bare resource, field-naming conventions and their stability, representing timestamps, identifiers, money, and enumerated values without rounding or timezone errors, the semantic difference between `null` and absence especially in PATCH, expansion and embedding and their limits, and separating the data transfer object (DTO) from the database model so internal fields never leak and the public contract never couples to your internal schema. The goal is representations clients trust and that evolve safely.",
    duration: "130 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110.html",
    prerequisitesAr: [
      "دروس الوحدة السابقة: الموارد والمسارات والمناهج والرموز والترويسات والتفاوض.",
      "إتمام `JavaScript`/`TypeScript` في المسار الموجّه، ويفضّل أساسيات باك إند (`Node.js` أو `Django`).",
      "قراءة وكتابة `JSON` بثقة، بما فيه الكائنات المتداخلة والمصفوفات والقيم الفارغة.",
    ],
    prerequisitesEn: [
      "The unit's previous lessons: resources, paths, methods, codes, headers, and negotiation.",
      "JavaScript/TypeScript completed in the guided path, ideally with backend basics (Node.js or Django).",
      "Confident JSON reading and writing, including nested objects, arrays, and empty values.",
    ],
    objectivesAr: [
      "الاختيار بين الغلاف والمورد العاري بمعايير بيانات وصفية واتساق وكلفة عميل.",
      "تثبيت اتفاقية تسمية حقول واحدة وحمايتها بوصفها عقدًا عامًا لا انعكاسًا داخليًا.",
      "تمثيل الزمن والمال والمعرّفات والقيم المعدودة بصيغ دقيقة قابلة للتحليل الآلي.",
      "التمييز دلاليًا بين `null` والغياب والقيمة الفارغة، خاصة في تعديلات `PATCH`.",
      "ضبط التوسيع والتضمين وفصل `DTO` عن نموذج قاعدة البيانات منعًا للتسرب والارتباط.",
    ],
    objectivesEn: [
      "Choose between envelope and bare resource by metadata, consistency, and client-cost criteria.",
      "Fix one field-naming convention and protect it as a public contract, not an internal reflection.",
      "Represent time, money, identifiers, and enumerated values in precise machine-parseable forms.",
      "Distinguish `null`, absence, and empty value semantically, especially in PATCH updates.",
      "Govern expansion and embedding and separate DTO from database model against leakage and coupling.",
    ],
    explanationAr: [
      'أول قرار في الجسم: هل يعود المورد **عاريًا** كما هو (`{"slug": ..., "title": ...}`) أم داخل **غلاف** (`{"data": {...}, "meta": {...}}`)؟ المورد العاري أبسط وأقرب لروح `HTTP` حيث البيانات الوصفية في الترويسات والرمز، ويعمل بسلاسة مع التخزين المؤقت والبصمات. الغلاف يبرر نفسه حين تحتاج بيانات وصفية لا مكان طبيعيًا لها في الترويسات أو تحتاج اتساقًا شاملًا: معلومات ترقيم في القوائم، روابط تنقل، تحذيرات جزئية. الخطأ الشائع غلاف يحمل `success: true` و`message` بشرية في كل رد، مكررًا دلالات رمز الحالة نصيًا ومجبرًا العميل على فك طبقة إضافية لبلوغ كل مورد. القاعدة العملية في منصات كثيرة ناضجة: مورد عارٍ للعنصر المفرد، وبنية قائمة موثقة للمجموعات تحمل عناصرها وبيانات ترقيمها، وجسم خطأ موحد منفصل كما في الدرس التالي؛ أيًا اخترت فالاتساق عبر الواجهة كلها أهم من الاختيار نفسه، لأن العميل يبني طبقة تحليل واحدة على وعدك.',
      'أسماء الحقول عقد عام يعيش سنوات، فاختر اتفاقية واحدة — `snake_case` شائعة في واجهات باك إند كثيرة و`camelCase` في منظومات `JavaScript` — والتزمها في الطلب والرد والأخطاء دون خلط، لأن كل استثناء يجبر العميل على تذكره. الأسماء وصفية مستقرة بلغة المجال (`lessons_count` لا `lc` ولا `cnt_lessons_tbl`)، ولا تحمل أنواعًا في أسمائها تتقادم، ولا تكشف بنية داخلية (`db_row_version` أو أسماء جداول وأعمدة). القيم المعدودة (`Enum`) سلاسل مستقرة موثقة (`"level": "beginner"`) لا أرقام سحرية يفسرها كل عميل بجدول جانبي، وإضافة قيمة جديدة لاحقًا تغيير يجب أن يتحمله العملاء المتسامحون مع المجهول. والحقول المنطقية أسماء إيجابية واضحة (`is_published`) لا نفي مزدوج يربك القراءة والشروط. تذكّر أن إعادة تسمية حقل منشور تغيير كاسر كحذفه تمامًا؛ فسمِّ بعناية أول مرة، وأضف جديدًا بدل إعادة التسمية عند التطور.',
      'تمثيل القيم الدقيقة حرفة تمنع أخطاء صامتة. **الزمن**: طوابع `ISO 8601` كاملة بمنطقة زمنية صريحة (`2026-12-26T18:30:00Z`) لا سلاسل محلية غامضة ولا أرقام ثوانٍ بلا وحدة معلنة، وتواريخ مجردة (`2026-12-26`) حين لا وقت في المعنى. **المال**: لا أعداد عشرية عائمة أبدًا للأسعار، بل وحدات صغرى صحيحة مع عملة (`{"amount_minor": 49900, "currency": "EGP"}`) أو سلاسل عشرية دقيقة، لأن `0.1 + 0.2` في العائمة ليست `0.3` وأخطاء التقريب في الفواتير حوادث ثقة. **المعرّفات**: سلاسل نصية في التمثيل حتى لو كانت رقمية داخليًا، حتى لا يفقد العميل دقة أعداد كبيرة ولا يفترض حسابًا عليها. **المقادير بوحدات**: اسم الحقل يحمل الوحدة (`duration_seconds` لا `duration`) حتى لا يختلف تفسير الرقم بين فريقين. هذه القرارات الصغيرة هي الفرق بين واجهة تبدو صحيحة في العرض وتكون صحيحة في الإنتاج.',
      "والتمييز بين **`null` والغياب** دلالي لا شكلي: الحقل الغائب يعني «لا معلومة أو لا ينطبق أو لم يتغير»، و`null` الصريح يعني «القيمة فارغة عمدًا»، والسلسلة الفارغة والمصفوفة الفارغة والصفر قيم حقيقية مختلفة عن كليهما. في `PATCH` يصبح الفرق حاسمًا: غياب حقل يعني اتركه كما هو، و`null` يعني امسحه، فإذا خلطت بينهما استحال على العميل مسح قيمة اختيارية أو الحفاظ عليها بثقة. وثّق لكل حقل قابل للفراغ معناه ومتى يظهر. وأخيرًا **التضمين والتوسيع**: تضمين مورد مرتبط داخل تمثيل أبيه افتراضيًا يوفر طلبات لكنه يضخم كل رد ويربط دورات التطور، والتوسيع عند الطلب (`?expand=instructor,units`) يمنح العميل الاختيار بكلفة تعقيد خادم وتخويل لكل توسع. وفوق كل ذلك يقف فصل **`DTO`** عن نموذج قاعدة البيانات: التمثيل قائمة سماح مصممة للعميل، لا تسلسل تلقائي لصف جدول؛ فبهذا لا تتسرب حقول داخلية أضيفت غدًا، ولا يرتبط عقدك العام بمخططك الداخلي، وهو الدرس نفسه الذي رأيته في مخططات الإخراج في دورات الباك إند لكن من زاوية تصميم العقد لا تنفيذ إطار بعينه.",
    ],
    explanationEn: [
      'The body\'s first decision: does the resource return **bare** as itself (`{"slug": ..., "title": ...}`) or inside an **envelope** (`{"data": {...}, "meta": {...}}`)? The bare resource is simpler and closer to HTTP\'s spirit where metadata lives in headers and code, working smoothly with caching and fingerprints. The envelope justifies itself when metadata has no natural header home or you need global consistency: pagination info in lists, navigation links, partial warnings. The common mistake is an envelope carrying `success: true` and a human `message` in every response, duplicating status-code semantics as prose and forcing clients to unwrap an extra layer for every resource. A practical rule on many mature platforms: bare resource for single items, a documented list structure for collections carrying items and pagination data, and a separate unified error body as the next lesson shows; whichever you choose, consistency across the whole API matters more than the choice itself, because clients build one parsing layer on your promise.',
      'Field names are a public contract living for years, so pick one convention—`snake_case` common in many backend APIs, `camelCase` in JavaScript ecosystems—and honor it in request, response, and errors without mixing, because every exception forces clients to remember it. Names are descriptive and stable in domain language (`lessons_count`, not `lc` or `cnt_lessons_tbl`), carry no aging types in their names, and reveal no internal structure (`db_row_version` or table and column names). Enumerated values are documented stable strings (`"level": "beginner"`), not magic numbers each client interprets with a side table, and adding a new value later is a change tolerant clients must withstand. Boolean fields get clear positive names (`is_published`), not double negations confusing reading and conditions. Remember renaming a published field is as breaking as deleting it; name carefully the first time, and add new fields instead of renaming when evolving.',
      'Representing precise values is craft preventing silent errors. **Time**: full ISO 8601 timestamps with explicit timezone (`2026-12-26T18:30:00Z`), not ambiguous local strings or unit-less epoch numbers, and plain dates (`2026-12-26`) when no time is in the meaning. **Money**: never floating-point decimals for prices, but integer minor units with currency (`{"amount_minor": 49900, "currency": "EGP"}`) or exact decimal strings, because `0.1 + 0.2` in floating point is not `0.3` and rounding errors in invoices are trust incidents. **Identifiers**: strings in the representation even if numeric internally, so clients lose no big-number precision and assume no arithmetic on them. **Quantities with units**: the field name carries the unit (`duration_seconds`, not `duration`) so teams never diverge interpreting the number. These small decisions are the difference between an API that looks right in a demo and is right in production.',
      "And distinguishing **`null` from absence** is semantic, not cosmetic: an absent field means 'no information, not applicable, or unchanged', explicit `null` means 'the value is deliberately empty', and empty string, empty array, and zero are real values different from both. In PATCH the difference becomes decisive: field absence means leave it as is, `null` means clear it, so conflating them makes it impossible for clients to clear an optional value or preserve it confidently. Document for every nullable field its meaning and when it appears. Finally **embedding and expansion**: embedding a related resource inside its parent's representation by default saves requests but bloats every response and couples evolution cycles, while on-demand expansion (`?expand=instructor,units`) gives clients the choice at server-complexity and per-expansion authorization cost. Above all stands separating the **DTO** from the database model: the representation is a client-designed allowlist, not automatic table-row serialization; thus internal fields added tomorrow never leak, and your public contract never couples to your internal schema—the same lesson you saw in backend courses' output schemas, but from contract-design angle rather than one framework's implementation.",
    ],
    sections: [
      {
        title: {
          ar: "غلاف أم مورد عارٍ: قرار اتساق قبل كل شيء",
          en: "Envelope or bare resource: a consistency decision above all",
        },
        paragraphs: {
          ar: [
            "قارن التجربتين من منظور كاتب عميل: مورد عارٍ يعني أن جسم `GET /courses/{slug}` هو الدورة نفسها، فيحفظه ويخزنه ويبصمه مباشرة، وأن رمز الحالة والترويسات تحمل كل البيانات الوصفية. غلاف موحد يعني طبقة فك ثابتة في كل طلب، لكنه يمنح مكانًا متوقعًا لبيانات ترقيم وروابط وتحذيرات لا تتسع لها الترويسات بسهولة، ويوحد شكل القوائم والمفردات. كلا التصميمين ناجح في منصات كبرى؛ الفشل الحقيقي هو الخلط: نقاط بغلاف وأخرى عارية، وغلاف نجاح يختلف عن غلاف خطأ بلا توثيق، وحقل `data` أحيانًا كائن وأحيانًا قائمة في النقطة نفسها بحسب الحالة. اختر قاعدة واحدة ووثقها في دليل أسلوب واختبرها آليًا على كل نقطة نهائية جديدة.",
            "استثناء القوائم شبه عالمي: حتى أنصار الموارد العارية يقدمون القائمة بنية تحمل `items` وبيانات ترقيم أو روابط، لأن القائمة العارية لا مكان فيها لمجموع أو مؤشر تالٍ إلا الترويسات وحدها. صمّم بنية القائمة مرة واحدة — عناصر وترقيم وروابط — والتزمها في كل مجموعة، وسيأتي تفصيل الترقيم في درس لاحق من هذه الوحدة. وبالمثل جسم الخطأ بنية موحدة منفصلة عن بنية النجاح، لا غلاف نجاح يحمل خطأ متنكرًا. الاتساق هنا ليس ذوقًا جماليًا؛ إنه ما يسمح بمكتبة عميل واحدة وطبقة معالجة أخطاء واحدة ومراقبة واحدة عبر واجهتك كلها، وكل استثناء يضاعف كلفة كل مستهلك مستقبلي.",
          ],
          en: [
            "Compare both experiences from a client author's seat: a bare resource means the `GET /courses/{slug}` body is the course itself, stored, cached, and fingerprinted directly, with status code and headers carrying all metadata. A unified envelope means a fixed unwrapping layer on every request, but grants a predictable home for pagination data, links, and warnings headers cannot easily hold, and unifies list and item shapes. Both designs succeed on major platforms; the real failure is mixing: some endpoints enveloped and others bare, success envelope differing from error envelope undocumented, and a `data` field sometimes object and sometimes list on the same endpoint by case. Choose one rule, document it in a style guide, and test it automatically on every new endpoint.",
            "The list exception is near-universal: even bare-resource advocates serve lists as a structure carrying `items` and pagination data or links, because a bare list has nowhere for totals or next cursors except headers alone. Design the list structure once—items, pagination, links—and honor it in every collection; pagination detail comes in a later lesson of this unit. Likewise the error body is a unified structure separate from the success structure, not a success envelope carrying a disguised error. Consistency here is not aesthetic taste; it is what permits one client library, one error-handling layer, and one monitoring setup across your whole API, and every exception multiplies every future consumer's cost.",
          ],
        },
        code: {
          language: "json",
          snippet: `{
  "slug": "django-basics",
  "title": "Django Basics",
  "level": "beginner",
  "is_published": true,
  "lessons_count": 21,
  "price": { "amount_minor": 49900, "currency": "EGP" },
  "duration_seconds": 12600,
  "published_at": "2026-12-26T18:30:00Z",
  "instructor_id": "ins_7f3a91",
  "subtitle": null
}`,
          explanation: {
            ar: "مورد عارٍ بحقول متسقة التسمية وقيم دقيقة التمثيل: مال بوحدات صغرى، زمن بمنطقة صريحة، معرّف سلسلة، و`null` مقصود لحقل اختياري.",
            en: "A bare resource with consistently named fields and precisely represented values: money in minor units, time with explicit zone, string identifier, and deliberate `null` for an optional field.",
          },
          expectedOutput: `# Single item: bare resource, metadata in status + headers.
# Lists: one documented structure with items + pagination.
# Errors: separate unified problem body (next lesson).`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق قاعدة الجسم في صفحة واحدة",
            en: "Tip: document the body rule on one page",
          },
          body: {
            ar: "صفحة دليل أسلوب واحدة تحسم: غلاف أم عارٍ، بنية القائمة، بنية الخطأ، اتفاقية التسمية، تمثيل الزمن والمال، معنى `null`. كل نقطة جديدة تراجع ضدها، فلا يعيد كل مطور اختراع الجسم من ذوقه.",
            en: "One style-guide page settling: envelope or bare, list structure, error structure, naming convention, time and money representation, `null` meaning. Every new endpoint is reviewed against it, so no developer reinvents the body from personal taste.",
          },
        },
      },
      {
        title: {
          ar: "قيم دقيقة: زمن ومال ومعرّفات ووحدات",
          en: "Precise values: time, money, identifiers, and units",
        },
        paragraphs: {
          ar: [
            "أخطاء التمثيل لا تصرخ؛ تتسلل. سعر عائم `499.999999` يظهر في فاتورة، وطابع زمني بلا منطقة يقرأه عميل في قارة أخرى بفارق ساعات فيفوت موعد بث مباشر، ومعرّف رقمي ضخم يفقد دقته في `JavaScript` فيشير إلى مورد آخر، ومدة `duration: 90` يفسرها فريق ثوانٍ وآخر دقائق. كلها أخطاء تصميم تمثيل لا أخطاء منطق، وتمنعها قواعد صارمة عند حدود العقد: زمن `ISO 8601` بمنطقة صريحة أو تاريخ مجرد، مال بوحدات صغرى صحيحة وعملة أو سلسلة عشرية دقيقة، معرّفات سلاسل، مقادير بوحدات في أسماء الحقول، وقيم معدودة سلاسل موثقة. طبّق القواعد في مخططات الإدخال والإخراج واختبارات العقد، لا في ذاكرة المطورين.",
            "وفي اتجاه الإدخال، كن صارمًا في القبول بقدر صرامتك في الإخراج: ارفض طابعًا بلا منطقة بدل تخمينها، وارفض مالًا عائمًا بدل تقريبه صامتًا، وارفض قيمة معدودة مجهولة بـ`422` يعدد المسموح بدل حفظها لتنفجر لاحقًا في تقارير. الصرامة عند الحدود تحمي البيانات المخزنة من تلوث لا يصلح، وتمنح العميل خطأ واضحًا قريبًا من سببه. الاستثناء الوحيد المتسامح هو تجاهل حقول إدخال مجهولة أو رفضها — قرار موثق له أثر تطور: التجاهل يسمح لعملاء أحدث بإرسال حقول لخادم أقدم، والرفض يكشف أخطاء إملائية في أسماء الحقول مبكرًا؛ اختر بوعي بحسب جمهور واجهتك واثبت.",
          ],
          en: [
            "Representation errors do not shout; they creep. A floating price `499.999999` appears on an invoice, a zone-less timestamp is read by a client on another continent hours off and misses a live session, a huge numeric id loses precision in JavaScript and points at another resource, and `duration: 90` is read as seconds by one team and minutes by another. All are representation-design errors, not logic errors, prevented by strict rules at the contract boundary: ISO 8601 time with explicit zone or plain date, money in integer minor units with currency or exact decimal string, string identifiers, quantities with units in field names, and documented string enumerations. Apply the rules in input/output schemas and contract tests, not in developers' memory.",
            "On input, be as strict accepting as emitting: reject a zone-less timestamp instead of guessing it, reject floating money instead of silently rounding it, reject an unknown enumerated value with 422 listing the allowed instead of storing it to explode later in reports. Boundary strictness protects stored data from unfixable pollution and gives clients a clear error near its cause. The one tolerance decision is ignoring or rejecting unknown input fields—a documented choice with evolution impact: ignoring lets newer clients send fields to an older server, rejecting surfaces field-name typos early; choose consciously by your API's audience and stay consistent.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Precise value representation: money, time, ids, units.
function money(amountMinor, currency) {
  if (!Number.isInteger(amountMinor)) {
    throw new Error("money must be integer minor units");
  }
  return { amount_minor: amountMinor, currency };
}

function formatMoney(m) {
  const major = (m.amount_minor / 100).toFixed(2);
  return major + " " + m.currency;
}

// Floating point money is a bug factory:
console.log("float trap:", 0.1 + 0.2);
console.log("minor units:", 10 + 20, "piasters, exact");

const course = {
  slug: "django-basics",
  price: money(49900, "EGP"),
  duration_seconds: 12600,
  published_at: new Date("2026-12-26T18:30:00Z").toISOString(),
  instructor_id: "ins_7f3a91",
};
console.log(JSON.stringify(course, null, 2));
console.log("display:", formatMoney(course.price));
console.log("duration hours:", course.duration_seconds / 3600);

// Strict input check: reject zone-less timestamps.
function isValidTimestamp(s) {
  return /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:\\d{2})$/
    .test(s);
}
console.log(isValidTimestamp("2026-12-26T18:30:00Z"));
console.log(isValidTimestamp("2026-12-26 18:30"));`,
          explanation: {
            ar: "مال صحيح الوحدات الصغرى يتجنب فخ العائمة، وزمن صريح المنطقة يتحقق منه بصرامة، ووحدات في أسماء الحقول تمنع اختلاف التفسير.",
            en: "Integer minor-unit money avoids the floating trap, explicit-zone time is strictly validated, and units in field names prevent interpretation divergence.",
          },
          expectedOutput: `float trap: 0.30000000000000004
minor units: 30 piasters, exact
{
  "slug": "django-basics",
  "price": {
    "amount_minor": 49900,
    "currency": "EGP"
  },
  "duration_seconds": 12600,
  "published_at": "2026-12-26T18:30:00.000Z",
  "instructor_id": "ins_7f3a91"
}
display: 499.00 EGP
duration hours: 3.5
true
false`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقرّب مال العميل صامتًا",
            en: "Warning: never silently round client money",
          },
          body: {
            ar: "قبول سعر عائم وتقريبه داخليًا يخلق فروقًا بين ما رآه العميل وما حفظته، تظهر في فواتير وتسويات. ارفض الصيغة غير الدقيقة بـ`422` يشرح الصيغة المطلوبة، واجعل الدقة مسؤولية العقد لا التخمين.",
            en: "Accepting a floating price and rounding it internally creates gaps between what the client saw and what you stored, surfacing in invoices and settlements. Reject the imprecise form with 422 explaining the required form, making precision the contract's responsibility, not guesswork.",
          },
        },
      },
      {
        title: {
          ar: "`null` والغياب والتوسيع وفصل `DTO`",
          en: "`null`, absence, expansion, and DTO separation",
        },
        paragraphs: {
          ar: [
            'في `PATCH` تتجلى دلالة الغياب و`null` عملية كاملة: جسم `{"subtitle": null}` يمسح عنوانًا فرعيًا، وجسم `{}` أو غياب الحقل يبقيه، وجسم `{"subtitle": ""}` يضع سلسلة فارغة قد ترفضها قواعد التحقق أو تقبلها بمعنى مختلف. خادم يعامل الغياب و`null` سواء يجعل المسح مستحيلًا أو الحفاظ مستحيلًا، وكلاهما كسر عقد يكتشفه العميل في الإنتاج. وثّق لكل حقل اختياري: هل يظهر غائبًا أم `null` عند الفراغ في الرد، وهل يقبل `null` في `PATCH` للمسح، وما الفرق بينه وبين القيم الفارغة الأخرى. واتسق عبر الواجهة؛ فعميل تعلم قاعدتك في مورد سيطبقها في كل مورد، وكل استثناء مفاجأة مكلفة.',
            "التوسيع عند الطلب (`?expand=instructor`) حل وسط بين تضمين دائم يضخم كل رد وطلبات متتابعة بطيئة، لكنه ليس مجانيًا: كل توسع مسار تخويل يجب فحصه — هل يحق للطالب رؤية بيانات المدرّب الموسعة؟ — وسطح اختبار ووثائق، وحد عمق يمنع توسعات متداخلة تنفجر حجمًا. اسمح بتوسعات معدودة موثقة لا بأي علاقة يطلبها العميل، وارفض المجهول بـ`422` يعدد المسموح. وفوق ذلك كله، `DTO` قائمة سماح: دالة تسلسل صريحة تختار حقول التمثيل من النموذج الداخلي، فلا يظهر حقل أضيف لقاعدة البيانات غدًا في واجهتك دون قرار، ولا ترتبط أسماء عقدك بأسماء أعمدتك. اختبر التسرب باختبار عقد يؤكد غياب حقول داخلية معروفة وحضور حقول العقد فقط.",
          ],
          en: [
            'In PATCH, absence and `null` semantics become a complete operation: body `{"subtitle": null}` clears a subtitle, body `{}` or field absence preserves it, and body `{"subtitle": ""}` sets an empty string validation may reject or accept with different meaning. A server treating absence and `null` alike makes clearing impossible or preserving impossible, both contract breaks clients discover in production. Document for every optional field: does it appear absent or `null` when empty in responses, does PATCH accept `null` to clear it, and how does it differ from other empty values? Stay consistent across the API; a client who learned your rule on one resource applies it everywhere, and every exception is an expensive surprise.',
            "On-demand expansion (`?expand=instructor`) is a middle path between permanent embedding bloating every response and slow sequential requests, but it is not free: every expansion is an authorization path to check—may this caller see the expanded instructor data?—plus test and documentation surface, and a depth limit preventing nested expansions exploding in size. Allow enumerated documented expansions, not any relation clients request, and reject unknown ones with 422 listing the allowed. Above all, the DTO is an allowlist: an explicit serialization function choosing representation fields from the internal model, so a field added to the database tomorrow never appears in your API without a decision, and contract names never couple to column names. Test leakage with a contract test asserting known internal fields absent and only contract fields present.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// PATCH semantics: absence preserves, null clears, value sets.
// DTO allowlist: internal model fields never leak by default.
const internalCourse = {
  slug: "django-basics",
  title: "Django Basics",
  subtitle: "From zero to deployment",
  level: "beginner",
  internal_cost_minor: 120000,
  review_notes: "legal check pending",
  db_row_version: 87,
};

function toCourseDTO(model, expand) {
  const dto = {
    slug: model.slug,
    title: model.title,
    subtitle: model.subtitle ?? null,
    level: model.level,
  };
  if (expand && expand.includes("instructor")) {
    dto.instructor = { id: "ins_7f3a91", name: "Sanad Team" };
  }
  return dto;
}

function applyPatch(model, patch) {
  for (const key of ["title", "subtitle", "level"]) {
    if (Object.prototype.hasOwnProperty.call(patch, key)) {
      model[key] = patch[key]; // null clears, value sets
    }
    // absent key: preserved untouched
  }
  return model;
}

console.log("DTO:", JSON.stringify(toCourseDTO(internalCourse)));
console.log("expanded:",
  JSON.stringify(toCourseDTO(internalCourse, ["instructor"])));
applyPatch(internalCourse, {});
console.log("after empty patch:", internalCourse.subtitle);
applyPatch(internalCourse, { subtitle: null });
console.log("after null patch:", internalCourse.subtitle);
console.log("leak check:",
  "internal_cost_minor" in toCourseDTO(internalCourse));`,
          explanation: {
            ar: "قائمة سماح `DTO` تمنع تسرب الحقول الداخلية، ودلالة `PATCH` تفرق بين الغياب الحافظ و`null` الماسح، والتوسيع اختياري مضبوط.",
            en: "The DTO allowlist prevents internal-field leakage, PATCH semantics distinguish preserving absence from clearing `null`, and expansion is governed and optional.",
          },
          expectedOutput: `DTO: {"slug":"django-basics","title":"Django Basics","subtitle":"From zero to deployment","level":"beginner"}
expanded: {"slug":"django-basics","title":"Django Basics","subtitle":"From zero to deployment","level":"beginner","instructor":{"id":"ins_7f3a91","name":"Sanad Team"}}
after empty patch: From zero to deployment
after null patch: null
leak check: false`,
        },
        table: {
          title: {
            ar: "جدول قرار: تمثيل القيم الحساسة",
            en: "Decision table: representing sensitive values",
          },
          headers: {
            ar: ["القيمة", "التمثيل الصحيح", "السبب", "المرفوض"],
            en: ["Value", "Correct representation", "Reason", "Rejected form"],
          },
          rows: [
            {
              cellsAr: [
                "لحظة زمنية",
                "`ISO 8601` بمنطقة صريحة",
                "لا غموض عبر القارات والعملاء",
                "سلسلة محلية بلا منطقة",
              ],
              cellsEn: [
                "A moment in time",
                "ISO 8601 with explicit zone",
                "No ambiguity across continents and clients",
                "Local string without zone",
              ],
            },
            {
              cellsAr: [
                "سعر أو مبلغ",
                "وحدات صغرى صحيحة + عملة",
                "دقة حسابية بلا تقريب عائم",
                "عدد عشري عائم",
              ],
              cellsEn: [
                "Price or amount",
                "Integer minor units + currency",
                "Arithmetic precision without float rounding",
                "Floating-point decimal",
              ],
            },
            {
              cellsAr: [
                "معرّف مورد",
                "سلسلة نصية",
                "دقة كاملة ولا حساب مفترض",
                "رقم ضخم يفقد دقته عند العميل",
              ],
              cellsEn: [
                "Resource identifier",
                "String",
                "Full precision, no assumed arithmetic",
                "Huge number losing client precision",
              ],
            },
            {
              cellsAr: [
                "مدة أو حجم",
                "رقم + وحدة في اسم الحقل",
                "تفسير واحد لكل الفرق",
                "رقم مجرد غامض الوحدة",
              ],
              cellsEn: [
                "Duration or size",
                "Number + unit in field name",
                "One interpretation for all teams",
                "Bare number with ambiguous unit",
              ],
            },
            {
              cellsAr: [
                "حالة أو مستوى",
                "سلسلة معدودة موثقة",
                "معنى مقروء ومستقر للعملاء",
                "رقم سحري بجدول جانبي",
              ],
              cellsEn: [
                "Status or level",
                "Documented enumerated string",
                "Readable, stable client meaning",
                "Magic number with a side table",
              ],
            },
            {
              cellsAr: [
                "حقل اختياري فارغ",
                "`null` أو غياب موثق باتساق",
                "دلالة مسح وحفاظ واضحة في `PATCH`",
                "خلط عشوائي بين الصور",
              ],
              cellsEn: [
                "Empty optional field",
                "`null` or documented consistent absence",
                "Clear clear/preserve semantics in PATCH",
                "Random mixing of forms",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التسلسل التلقائي للنموذج تسريب مؤجل",
            en: "Security: automatic model serialization is deferred leakage",
          },
          body: {
            ar: "إعادة صف قاعدة البيانات كما هو تعني أن أول حقل داخلي حساس يضاف غدًا يظهر للعملاء فورًا دون مراجعة. `DTO` بقائمة سماح صريحة واختبار عقد يفحص الغياب هما خط الدفاع، لا انتباه المطورين وحده.",
            en: "Returning the database row as-is means the first sensitive internal field added tomorrow appears to clients immediately without review. An explicit-allowlist DTO and a contract test checking absence are the defense line, not developer attention alone.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "نموذج قاعدة البيانات يتسرب إلى العقد",
          en: "The database model leaking into the contract",
        },
        body: {
          ar: "حقول داخلية وأسماء أعمدة وبنية جداول في التمثيل تسرب معلومات وتربط عقدك العام بمخططك الداخلي فتستحيل إعادة الهيكلة دون كسر عملاء. `DTO` قائمة سماح مصممة للعميل دائمًا.",
          en: "Internal fields, column names, and table structure in the representation leak information and couple your public contract to your internal schema, making refactoring impossible without breaking clients. The DTO is always a client-designed allowlist.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مال عائم وزمن بلا منطقة",
          en: "Floating money and zone-less time",
        },
        body: {
          ar: "أخطاء تقريب في فواتير ومواعيد تنزاح بساعات عبر العملاء، وكلها من تمثيل غير دقيق عند حدود العقد. وحدات صغرى صحيحة و`ISO 8601` صريح المنطقة قواعد لا تقبل الاستثناء.",
          en: "Rounding errors in invoices and appointments shifting by hours across clients, all from imprecise representation at the contract boundary. Integer minor units and explicit-zone ISO 8601 are rules admitting no exception.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خلط الغياب و`null` والقيم الفارغة",
          en: "Conflating absence, `null`, and empty values",
        },
        body: {
          ar: "معاملة الصور الثلاث سواء تجعل مسح الحقول الاختيارية أو الحفاظ عليها مستحيلًا في `PATCH` وتضلل العملاء في الردود. وثّق معنى كل صورة واتسق عبر الواجهة كلها.",
          en: "Treating the three forms alike makes clearing or preserving optional fields impossible in PATCH and misleads clients in responses. Document each form's meaning and stay consistent across the whole API.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "إعادة تصميم تمثيل مسرب وغير دقيق",
          en: "Redesign a leaky, imprecise representation",
        },
        prompt: {
          ar: 'تمثيل حالي: `{"course_id": 9007199254740993, "price": 499.999999, "starts": "2026-12-26 18:30", "duration": 90, "lvl": 2, "internal_cost": 1200, "subtitle": ""}`. أعد تصميمه كاملًا مع تبرير كل تغيير وقاعدة قبول إدخال مقابلة.',
          en: 'A current representation: `{"course_id": 9007199254740993, "price": 499.999999, "starts": "2026-12-26 18:30", "duration": 90, "lvl": 2, "internal_cost": 1200, "subtitle": ""}`. Redesign it completely, justifying each change with a matching input-acceptance rule.',
        },
        requirements: {
          ar: [
            "معالجة دقة المعرّف والمال والزمن والوحدة والقيمة المعدودة والتسرب والفراغ.",
            "أسماء حقول وصفية باتفاقية واحدة معلنة.",
            "قواعد رفض إدخال للصيغ غير الدقيقة برموز مناسبة.",
            "توثيق معنى الحقل الاختياري الفارغ في الرد و`PATCH`.",
          ],
          en: [
            "Address identifier, money, time, unit, enumeration, leakage, and emptiness precision.",
            "Descriptive field names in one declared convention.",
            "Input rejection rules for imprecise forms with suitable codes.",
            "Document the empty optional field's meaning in responses and PATCH.",
          ],
        },
        hint: {
          ar: "امشِ على الحقول واحدًا واحدًا بسؤال: ما الخطأ الصامت الذي يصنعه هذا التمثيل في إنتاج حقيقي؟",
          en: "Walk the fields one by one asking: what silent error does this representation manufacture in real production?",
        },
        solution: {
          language: "json",
          code: `{
  "id": "crs_9007199254740993",
  "price": { "amount_minor": 49900, "currency": "EGP" },
  "starts_at": "2026-12-26T18:30:00Z",
  "duration_minutes": 90,
  "level": "intermediate",
  "subtitle": null
}`,
          explanation: {
            ar: "معرّف سلسلة يحفظ الدقة، مال صحيح الوحدات، زمن صريح المنطقة، وحدة في الاسم، مستوى مقروء، حذف التسرب الداخلي، و`null` موثق للفراغ؛ والإدخال يرفض الصيغ القديمة بـ`422`.",
            en: "String id preserving precision, integer-unit money, explicit-zone time, unit in the name, readable level, internal leakage removed, and documented `null` for emptiness; input rejects old forms with 422.",
          },
        },
      },
      {
        title: {
          ar: "مسلسل `DTO` ومدقق عقد ضد التسرب",
          en: "A DTO serializer and anti-leakage contract checker",
        },
        prompt: {
          ar: "اكتب مسلسل `DTO` لدورة من نموذج داخلي غني بالحقول الحساسة، ومدقق عقد يؤكد أن التمثيل يحمل حقول العقد فقط بأنواعها الصحيحة، وأن إضافة حقل داخلي جديد للنموذج لا تغير التمثيل.",
          en: "Write a course DTO serializer from an internal model rich in sensitive fields, and a contract checker asserting the representation carries only contract fields with correct types, and that adding a new internal model field does not change the representation.",
        },
        requirements: {
          ar: [
            "قائمة سماح صريحة بحقول العقد وأسمائه لا أسماء الأعمدة.",
            "تحويلات تمثيل: مال بوحدات صغرى وزمن `ISO 8601` ومعرّف سلسلة.",
            "مدقق يفشل عند ظهور حقل غير تعاقدي أو نوع خاطئ.",
            "إثبات أن حقلًا داخليًا جديدًا لا يغير مخرجات المسلسل.",
          ],
          en: [
            "An explicit allowlist with contract fields and names, not column names.",
            "Representation conversions: minor-unit money, ISO 8601 time, string id.",
            "A checker failing on any non-contract field or wrong type.",
            "Proof that a new internal field does not change serializer output.",
          ],
        },
        hint: {
          ar: "ابنِ التمثيل حقلًا حقلًا من قائمة سماح، وقارن مجموعتي المفاتيح في المدقق بدل فحص حقول مفردة متناثرة.",
          en: "Build the representation field by field from an allowlist, and compare key sets in the checker instead of scattered single-field checks.",
        },
        solution: {
          language: "javascript",
          code: `const CONTRACT_FIELDS = [
  "id", "slug", "title", "level", "price", "published_at",
];

function toCourseDTO(model) {
  return {
    id: String(model.course_id),
    slug: model.slug,
    title: model.title,
    level: model.level,
    price: {
      amount_minor: model.price_minor,
      currency: model.currency,
    },
    published_at: model.published_at.toISOString(),
  };
}

function checkContract(dto) {
  const keys = Object.keys(dto).sort();
  const expected = [...CONTRACT_FIELDS].sort();
  if (JSON.stringify(keys) !== JSON.stringify(expected)) {
    return "FAIL keys: " + keys.join(",");
  }
  if (typeof dto.id !== "string") return "FAIL id type";
  if (!Number.isInteger(dto.price.amount_minor)) {
    return "FAIL money precision";
  }
  return "contract OK";
}

const model = {
  course_id: 4821,
  slug: "django-basics",
  title: "Django Basics",
  level: "beginner",
  price_minor: 49900,
  currency: "EGP",
  published_at: new Date("2026-12-26T18:30:00Z"),
  internal_cost_minor: 120000,
  review_notes: "pending",
};
const before = toCourseDTO(model);
console.log(JSON.stringify(before));
console.log(checkContract(before));
model.new_secret_field = "must never leak";
const after = toCourseDTO(model);
console.log("unchanged after internal addition:",
  JSON.stringify(before) === JSON.stringify(after));
console.log(checkContract(after));`,
          explanation: {
            ar: "قائمة السماح والمدقق معًا يجعلان عدم التسرب خاصية مختبرة آليًا، لا وعدًا يعتمد على انتباه كل مطور يضيف حقلًا داخليًا.",
            en: "Allowlist plus checker make non-leakage an automatically tested property, not a promise depending on every developer adding an internal field.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قرار الغلاف أو المورد العاري اتساق شامل موثق، وبنية قائمة وخطأ موحدتان منفصلتان.",
      "أسماء الحقول عقد عام باتفاقية واحدة وأسماء مجال مستقرة، وإعادة تسميتها كسر للعقد.",
      "زمن `ISO 8601` صريح المنطقة ومال بوحدات صغرى صحيحة ومعرّفات سلاسل ووحدات في الأسماء.",
      "الغياب حفاظ و`null` مسح مقصود في `PATCH`، والقيم الفارغة معانٍ مختلفة موثقة.",
      "`DTO` قائمة سماح تفصل العقد عن نموذج البيانات وتمنع التسرب المؤجل والارتباط الداخلي.",
    ],
    takeawaysEn: [
      "Envelope-or-bare is a documented global consistency decision, with unified separate list and error structures.",
      "Field names are a public contract in one convention with stable domain names; renaming them breaks the contract.",
      "Explicit-zone ISO 8601 time, integer minor-unit money, string identifiers, and units in names.",
      "Absence preserves and `null` deliberately clears in PATCH; empty values are distinct documented meanings.",
      "The DTO allowlist separates contract from data model, preventing deferred leakage and internal coupling.",
    ],
    glossary: [
      {
        term: "Envelope",
        definition: {
          ar: "بنية جسم تغلف المورد ببيانات وصفية مثل الترقيم والروابط، مقابل مورد عارٍ مباشر.",
          en: "A body structure wrapping the resource with metadata such as pagination and links, versus a direct bare resource.",
        },
      },
      {
        term: "DTO (Data Transfer Object)",
        definition: {
          ar: "تمثيل مصمم للعميل بقائمة سماح صريحة منفصل عن نموذج قاعدة البيانات الداخلي.",
          en: "A client-designed representation with an explicit allowlist, separate from the internal database model.",
        },
      },
      {
        term: "Minor Units",
        definition: {
          ar: "تمثيل المال بأصغر وحدة صحيحة كالقروش مع عملة، تجنبًا لأخطاء العائمة.",
          en: "Representing money in smallest integer units like piasters with currency, avoiding floating errors.",
        },
      },
      {
        term: "Expansion",
        definition: {
          ar: "تضمين مورد مرتبط في التمثيل عند طلب العميل صراحة، بحدود موثقة وتخويل مفحوص.",
          en: "Including a related resource in the representation at explicit client request, with documented limits and checked authorization.",
        },
      },
      {
        term: "Null vs Absent",
        definition: {
          ar: "فرق دلالي بين قيمة فارغة عمدًا وحقل غائب يعني لا معلومة أو لا تغيير.",
          en: "The semantic difference between a deliberately empty value and an absent field meaning no information or no change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-request-response-design-demo.js
// DTO allowlist, PATCH null semantics, precise value checks.
// Framework-agnostic: plain Node.js, no dependencies.

const internalCourse = {
  course_id: 4821,
  slug: "django-basics",
  title: "Django Basics",
  subtitle: "From zero to deployment",
  level: "beginner",
  price_minor: 49900,
  currency: "EGP",
  duration_seconds: 12600,
  published_at: new Date("2026-12-26T18:30:00Z"),
  internal_cost_minor: 120000,
  review_notes: "legal check pending",
};

function toCourseDTO(model, expand) {
  const dto = {
    id: String(model.course_id),
    slug: model.slug,
    title: model.title,
    subtitle: model.subtitle ?? null,
    level: model.level,
    price: {
      amount_minor: model.price_minor,
      currency: model.currency,
    },
    duration_seconds: model.duration_seconds,
    published_at: model.published_at.toISOString(),
  };
  if (expand && expand.includes("instructor")) {
    dto.instructor = { id: "ins_7f3a91", name: "Sanad Team" };
  }
  return dto;
}

function applyPatch(model, patch) {
  for (const key of ["title", "subtitle", "level"]) {
    if (Object.prototype.hasOwnProperty.call(patch, key)) {
      model[key] = patch[key];
    }
  }
  return model;
}

console.log(JSON.stringify(toCourseDTO(internalCourse), null, 2));
console.log("leak check:",
  "internal_cost_minor" in toCourseDTO(internalCourse));

applyPatch(internalCourse, {});
console.log("empty patch preserves:", internalCourse.subtitle);
applyPatch(internalCourse, { subtitle: null });
console.log("null patch clears:", internalCourse.subtitle);
console.log("DTO after clear:",
  JSON.stringify(toCourseDTO(internalCourse).subtitle));

console.log("float money trap:", 0.1 + 0.2);
console.log("minor-unit money exact:", 10 + 20, "piasters");

function isValidTimestamp(s) {
  return /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:\\d{2})$/
    .test(s);
}
console.log("timestamp with zone:",
  isValidTimestamp("2026-12-26T18:30:00Z"));
console.log("timestamp without zone:",
  isValidTimestamp("2026-12-26 18:30"));`,
    quiz: [
      {
        questionAr:
          "بعد إضافة حقل `internal_cost` لقاعدة البيانات ظهر فورًا في ردود الواجهة لأن التسلسل تلقائي من النموذج. ما الإصلاح الجذري؟",
        questionEn:
          "After adding an `internal_cost` field to the database it immediately appeared in API responses because serialization is automatic from the model. What is the root fix?",
        optionsAr: [
          "تسمية الحقل باسم أقل وضوحًا",
          "حذف الحقل من قاعدة البيانات",
          "`DTO` بقائمة سماح صريحة واختبار عقد يؤكد غياب الحقول الداخلية",
          "إخفاء الحقل في واجهة العميل فقط",
        ],
        optionsEn: [
          "Rename the field less obviously",
          "Delete the field from the database",
          "A DTO with explicit allowlist and a contract test asserting internal fields absent",
          "Hide the field only in the client UI",
        ],
        answer: 2,
        explanationAr:
          "التسرب نتيجة غياب قائمة السماح؛ التسمية الغامضة وإخفاء العميل لا يمنعان الوصول، وحذف الحقل يفقد بيانات داخلية مشروعة.",
        explanationEn:
          "Leakage results from the missing allowlist; obscure naming and client hiding do not prevent access, and deleting the field loses legitimate internal data.",
      },
      {
        questionAr:
          'عميل يرسل `PATCH` بجسم `{"subtitle": null}` لمسح عنوان فرعي، فيبقى العنوان كما هو لأن الخادم يتجاهل `null`. ما الخلل الدلالي؟',
        questionEn:
          'A client sends PATCH with body `{"subtitle": null}` to clear a subtitle, but it remains because the server ignores `null`. What is the semantic flaw?',
        optionsAr: [
          "يجب أن يستخدم العميل `DELETE` للمسح",
          "يجب إرسال سلسلة فارغة بدل `null` دائمًا",
          "العنوان الفرعي لا يجوز مسحه أبدًا",
          "الخادم يخلط الغياب الحافظ بـ`null` الماسح؛ في `PATCH` الغياب يعني اترك و`null` يعني امسح",
        ],
        optionsEn: [
          "The client must use DELETE to clear",
          "An empty string must always replace `null`",
          "A subtitle may never be cleared",
          "The server conflates preserving absence with clearing `null`; in PATCH absence means leave and `null` means clear",
        ],
        answer: 3,
        explanationAr:
          "تمييز الغياب عن `null` هو ما يجعل المسح والحفاظ عمليتين ممكنتين معًا في `PATCH`؛ خلطهما يكسر إحداهما حتمًا.",
        explanationEn:
          "Distinguishing absence from `null` is what makes clearing and preserving both possible in PATCH; conflating them inevitably breaks one.",
      },
      {
        questionAr:
          "سعر دورة يخزن ويرسل عددًا عائمًا فتظهر فواتير بفروق تقريب صغيرة متكررة. ما التمثيل الصحيح وسياسة الإدخال؟",
        questionEn:
          "A course price is stored and sent as a floating number, so invoices show repeated small rounding differences. What is the correct representation and input policy?",
        optionsAr: [
          "وحدات صغرى صحيحة مع عملة في العقد، ورفض الإدخال العائم بـ`422` بدل تقريبه صامتًا",
          "تقريب العرض فقط وإبقاء التخزين عائمًا",
          "إرسال السعر سلسلة بلا عملة",
          "زيادة الدقة العشرية العائمة إلى منزلتين",
        ],
        optionsEn: [
          "Integer minor units with currency in the contract, rejecting float input with 422 instead of silently rounding",
          "Round display only and keep float storage",
          "Send price as a string without currency",
          "Increase float decimal precision to two places",
        ],
        answer: 0,
        explanationAr:
          "الدقة الحسابية تحتاج تمثيلًا صحيحًا من حدود العقد إلى التخزين، ورفض الصيغة غير الدقيقة يمنع فروقًا صامتة بين العميل والخادم.",
        explanationEn:
          "Arithmetic precision needs an integer representation from contract boundary to storage, and rejecting the imprecise form prevents silent client-server gaps.",
      },
      {
        questionAr:
          "واجهة تخلط أسماء حقول `snake_case` و`camelCase` بحسب النقطة النهائية، وغلافًا في نقاط وموردًا عاريًا في أخرى. ما كلفة ذلك الحقيقية؟",
        questionEn:
          "An API mixes `snake_case` and `camelCase` field names by endpoint, and envelopes on some endpoints with bare resources on others. What is the real cost?",
        optionsAr: [
          "لا كلفة؛ التنوع مرونة محمودة",
          "كل عميل يبني تحليلًا خاصًا لكل نقطة وتضيع قابلية التخمين والاتساق الذي يبرر الواجهة الموحدة",
          "كلفة جمالية فقط في الوثائق",
          "يتحسن الأمان لأن المهاجم يرتبك",
        ],
        optionsEn: [
          "No cost; variety is commendable flexibility",
          "Every client builds per-endpoint parsing and guessability and consistency justifying the uniform interface are lost",
          "Only an aesthetic documentation cost",
          "Security improves because attackers get confused",
        ],
        answer: 1,
        explanationAr:
          "الاتساق هو ما يسمح بطبقة عميل واحدة وتخمين واثق؛ الخلط يحول كل نقطة نهائية إلى عقد خاص يجب حفظه واختباره منفردًا.",
        explanationEn:
          "Consistency permits one client layer and confident guessing; mixing turns every endpoint into a private contract to memorize and test individually.",
      },
    ],
  },
  {
    slug: "rest-error-model-problem-details",
    titleAr:
      "نموذج الأخطاء بـ`Problem Details` وفق `RFC 9457`: أخطاء قابلة للمعالجة آليًا",
    titleEn:
      "The error model with RFC 9457 Problem Details: machine-processable errors",
    summaryAr:
      "الدرس السادس في وحدة أساسيات `REST` ضمن دورة متوسطة تفترض `JavaScript`/`TypeScript` ويفضّل أساسيات باك إند (`Node.js` أو `Django`). بعد تصميم أجسام النجاح، نصمم أجسام الفشل بمعيار `RFC 9457` المعروف بـ`Problem Details`: الحقول الخمسة `type` و`title` و`status` و`detail` و`instance`، ونوع الوسائط `application/problem+json`، وأعضاء التمديد (`Extension Members`) لأخطاء التحقق الحقلية، وكتالوج رموز أخطاء مستقرة يبني عليها العملاء منطقهم بدل تحليل نصوص بشرية، وتدويل رسائل الأخطاء في منصة عربية أولًا دون كسر المعالجة الآلية، وحدود كشف التفاصيل أمنيًا بين المفيد للعميل والمسرب للمهاجم. الهدف أن يكون الخطأ جزءًا مصممًا من العقد لا ارتجالًا عند كل نقطة نهائية.",
    summaryEn:
      "The sixth lesson in the REST foundations unit of an intermediate course assuming JavaScript/TypeScript and ideally backend basics (Node.js or Django). After designing success bodies, we design failure bodies with the RFC 9457 standard known as Problem Details: the five fields `type`, `title`, `status`, `detail`, and `instance`, the `application/problem+json` media type, extension members for field-level validation errors, a catalog of stable error codes clients build logic on instead of parsing human prose, error-message internationalization on an Arabic-first platform without breaking machine processing, and the security boundary between detail useful to clients and leakage to attackers. The goal is errors as a designed part of the contract, not improvisation at every endpoint.",
    duration: "130 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9457.html",
    prerequisitesAr: [
      "دروس الوحدة السابقة، خاصة رموز الحالة وتصميم الأجسام وتمثيل القيم الدقيقة.",
      "إتمام `JavaScript`/`TypeScript` في المسار الموجّه، ويفضّل أساسيات باك إند (`Node.js` أو `Django`).",
      "تجربة مواجهة أخطاء واجهات متنوعة الشكل أثناء تطوير عميل أو خادم.",
    ],
    prerequisitesEn: [
      "The unit's previous lessons, especially status codes, body design, and precise value representation.",
      "JavaScript/TypeScript completed in the guided path, ideally with backend basics (Node.js or Django).",
      "Experience hitting inconsistently shaped API errors while developing a client or server.",
    ],
    objectivesAr: [
      "بناء جسم خطأ `Problem Details` كامل الحقول بنوع الوسائط الصحيح لكل عائلة خطأ.",
      "التمييز بين `type` المستقر آليًا و`title` البشري و`detail` الخاص بالحالة و`instance` المرجعي.",
      "تمديد النموذج بأعضاء إضافية لأخطاء التحقق الحقلية دون كسر العملاء المتسامحين.",
      "بناء كتالوج رموز أخطاء مستقرة موثقة يبني عليها العملاء منطق المعالجة والترجمة.",
      "تدويل رسائل الأخطاء عربيًا وإنجليزيًا مع حدود كشف آمنة لا تسرب بنية داخلية.",
    ],
    objectivesEn: [
      "Build a complete Problem Details error body with the correct media type for every error family.",
      "Distinguish machine-stable `type`, human `title`, case-specific `detail`, and referencing `instance`.",
      "Extend the model with extension members for field validation errors without breaking tolerant clients.",
      "Build a catalog of stable documented error codes clients build handling and translation logic on.",
      "Internationalize error messages in Arabic and English with safe disclosure limits leaking no internals.",
    ],
    explanationAr: [
      "أخطاء الواجهة ليست حوادث جانبية؛ إنها نصف العقد الذي يتعامل معه العميل يوميًا، وكل شكل خطأ مرتجل يجبر كل مستهلك على محلل خاص وتخمينات هشة. معيار **`RFC 9457`** — خليفة `RFC 7807` — يحسم الشكل بجسم `JSON` واحد نوع وسائطه `application/problem+json` وخمسة حقول قياسية: **`type`** معرّف `URI` لنوع المشكلة يقرأه البرنامج ويبني عليه المنطق، و**`title`** ملخص بشري قصير ثابت لهذا النوع، و**`status`** رمز الحالة مكررًا داخل الجسم لراحة من يعالج الجسم وحده، و**`detail`** شرح بشري خاص بهذه الحالة بعينها، و**`instance`** مرجع `URI` لهذه الواقعة تحديدًا يربطها بسجلاتك. حين يلتزم كل خطأ في واجهتك هذا الشكل، تبني مكتبة العميل معالجًا واحدًا، وتبني المراقبة تجميعًا واحدًا، ويقرأ المطور خطأ أي نقطة نهائية بثقة أنه يعرف أين يجد كل معلومة.",
      "الفصل بين الحقول دقيق ويجب احترامه: `type` هو **الهوية الآلية المستقرة**، فلا يتغير بتغير اللغة أو الصياغة، ويشير غالبًا إلى صفحة توثيق لكل نوع مشكلة في كتالوجك؛ وحين لا يوجد نوع خاص فالقيمة `about:blank` تعني أن `title` هو عبارة رمز الحالة القياسية. `title` ثابت لكل نوع ولا يحمل بيانات الحالة، فلا تكتب فيه معرّف مورد أو قيمة مدخلة. `detail` هو مكان الخصوصية البشرية: «الدورة django-basics ممتلئة المقاعد حاليًا» — مفيد للعرض والتسجيل، لكن **لا يجوز أن يبني العميل منطقًا على تحليل نصه** لأنه قد يتغير ويترجم. `instance` مرجع واقعة واحدة — مسار طلب أو معرّف تتبع — يربط شكوى مستخدم بسطر سجل خادم دون كشف داخليات. و`status` يطابق رمز الرد دائمًا؛ اختلافهما كذب دلالي يكسر كل معالج يثق بأحدهما.",
      "قوة النموذج في **أعضاء التمديد** (`Extension Members`): حقول إضافية من تصميمك تحمل بيانات آلية خاصة بنوع المشكلة، وأهمها أخطاء التحقق الحقلية في رد `422`: مصفوفة `errors` كل عنصر فيها مسار الحقل (`field` أو مؤشر `JSON Pointer`) ورمز خطأ مستقر ورسالة بشرية. العملاء المتسامحون يتجاهلون أعضاء لا يعرفونها، فتستطيع إضافة تمديدات لاحقًا دون كسر قائمين، بشرط ألا تعيد تعريف حقول قياسية بمعانٍ خاصة وألا تغير معنى تمديد منشور. وهنا يتصل النموذج بـ**كتالوج رموز أخطاء** مستقر: رموز قصيرة ثابتة مثل `course_full` و`already_enrolled` و`validation_failed` موثقة بمعناها وتصرف العميل المتوقع وربما رابط توثيقها في `type`، فيبني العميل منطقًا وترجمات على الرمز لا على النص. الكتالوج وثيقة حية تراجع مع كل خطأ جديد، لأن رمزًا مكررًا بمعنيين أو معنى برمزين يفسد المعالجة الآلية كما يفسدها النص الحر.",
      "وفي منصة عربية أولًا، **تدويل الأخطاء** يفصل الآلي عن البشري فصلًا نظيفًا: `type` ورموز الأخطاء ثابتة لا تترجم، و`title` و`detail` ورسائل الحقول تترجم بحسب تفاوض `Accept-Language` كما تعلمت، مع إعلان `Content-Language` لما قُدم فعلًا. عميل يريد صياغته الخاصة يترجم من الرمز بنفسه، وعميل بسيط يعرض `detail` كما وصل. وحدود **الكشف الآمن** ترسم خطًا حاسمًا: تفاصيل تحقق وتصرف متوقع مفيدة للعميل المشروع، بينما تتبعات مكدس وأسماء جداول واستعلامات ورسائل مكتبات داخلية تسريب بنية يستثمره مهاجم ويحرجك أمام عميل. أخطاء `5xx` خاصة تعود بجسم مشكلة عام صادق — نوع و عنوان ورمز ومرجع واقعة — بينما التفاصيل الكاملة في سجلاتك الداخلية مرتبطة بـ`instance` نفسه. وأخيرًا لا تنسَ الترويسات المرافقة التي تعلمتها: `WWW-Authenticate` مع `401` و`Allow` مع `405` و`Retry-After` مع `429`، فجسم المشكلة يكمل دلالات `HTTP` ولا يستبدلها.",
    ],
    explanationEn: [
      "API errors are not side incidents; they are half the contract clients handle daily, and every improvised error shape forces each consumer into a private parser and fragile guessing. The **RFC 9457** standard—successor to RFC 7807—settles the shape with one JSON body whose media type is `application/problem+json` and five standard fields: **`type`**, a URI identifier for the problem kind that programs read and build logic on; **`title`**, a short human summary stable for that kind; **`status`**, the status code repeated inside the body for whoever processes the body alone; **`detail`**, a human explanation specific to this case; and **`instance`**, a URI reference to this particular occurrence linking it to your logs. When every error in your API honors this shape, client libraries build one handler, monitoring builds one aggregation, and developers read any endpoint's error confident they know where each piece of information lives.",
      "The field separation is precise and must be respected: `type` is the **stable machine identity**, unchanged by language or wording, usually pointing to a documentation page per problem kind in your catalog; when no specific kind exists, the value `about:blank` means `title` is the standard status-code phrase. `title` is stable per kind and carries no case data—never write a resource id or input value into it. `detail` is the place for human specificity: 'course django-basics is currently full'—useful for display and logging, but **clients must never build logic parsing its text** because it may change and be translated. `instance` references one occurrence—a request path or trace id—linking a user complaint to a server log line without revealing internals. And `status` always matches the response code; divergence is a semantic lie breaking every handler trusting either.",
      "The model's power lies in **extension members**: additional fields of your design carrying machine data specific to the problem kind, foremost field validation errors in a 422 response: an `errors` array whose items carry field path (`field` or a JSON Pointer) plus a stable error code and human message. Tolerant clients ignore members they do not know, so you can add extensions later without breaking existing ones, provided you never redefine standard fields with private meanings or change a published extension's meaning. Here the model connects to a stable **error-code catalog**: short fixed codes like `course_full`, `already_enrolled`, and `validation_failed`, documented with meaning, expected client action, and perhaps their documentation link in `type`, so clients build logic and translations on the code, not the prose. The catalog is a living document reviewed with every new error, because one code with two meanings or one meaning with two codes corrupts machine processing as surely as free text does.",
      "On an Arabic-first platform, **error internationalization** separates machine from human cleanly: `type` and error codes stay fixed and untranslated, while `title`, `detail`, and field messages translate by `Accept-Language` negotiation as you learned, with `Content-Language` declaring what was actually served. A client wanting its own wording translates from the code itself; a simple client displays `detail` as received. And **safe disclosure** limits draw a decisive line: validation detail and expected action help legitimate clients, while stack traces, table names, queries, and internal library messages leak structure attackers invest in and embarrass you before clients. 5xx errors especially return an honest generic problem body—type, title, code, occurrence reference—while full detail lives in your internal logs linked by that same `instance`. Finally, do not forget companion headers you learned: `WWW-Authenticate` with 401, `Allow` with 405, `Retry-After` with 429; the problem body completes HTTP semantics, never replaces them.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح جسم مشكلة كامل",
          en: "Anatomy of a complete problem body",
        },
        paragraphs: {
          ar: [
            "اقرأ المثال حقلًا حقلًا بعيون معالج عميل: رمز الرد `409` يقول عائلة التعارض، ونوع الوسائط `application/problem+json` يقول إن الجسم مشكلة قياسية الشكل، و`type` يشير إلى توثيق نوع «امتلاء دورة» في كتالوجك فيبني العميل منطقًا — عرض قائمة انتظار مثلًا — دون قراءة نص، و`title` ملخص ثابت يصلح عنوان تنبيه، و`detail` يخصص الحالة لهذه الدورة بعينها بلغة العميل، و`instance` مرجع واقعة يربط بلاغًا بسجلاتك، وعضو التمديد `course_slug` و`waitlist_available` بيانات آلية إضافية يستعملها العميل فورًا. كل معلومة في مكانها المتوقع، ولا معلومة تحتاج تحليل نص بشري لاستخراجها.",
            'قارن ذلك ببدائل مرتجلة شائعة: جسم `{"error": "Course is full!!"}` يجبر العميل على مطابقة نص يتغير ويترجم، وجسم `{"success": false, "code": 17}` يخفي الخطأ في رد ناجح ويربط المنطق برقم سحري بلا توثيق، وصفحة `HTML` خطأ من إطار عمل تنهار عند محلل `JSON`. النموذج القياسي يكلفك اتفاقية واحدة موثقة ومكتبة توليد صغيرة، ويشتري معالج عميل واحدًا ومراقبة مجمعة وترجمة منضبطة. طبّقه على كل خطأ — تحقق ومصادقة وغياب وتعارض وحد معدل وعطل خادم — بلا استثناءات تتسلل من طبقات وسيطة أو إطار عمل، واختبر شكل الخطأ في اختبارات عقد كما تختبر شكل النجاح.',
          ],
          en: [
            "Read the example field by field through a client handler's eyes: the 409 response code says conflict family, the `application/problem+json` media type says the body is a standard-shaped problem, `type` points to 'course full' documentation in your catalog so the client builds logic—offering a waitlist, say—without reading prose, `title` is a stable summary fit for an alert heading, `detail` specializes the case to this course in the client's language, `instance` is an occurrence reference linking a report to your logs, and extension members `course_slug` and `waitlist_available` are extra machine data the client uses immediately. Every piece of information sits in its expected place, and none requires parsing human text to extract.",
            'Compare common improvised alternatives: a `{"error": "Course is full!!"}` body forcing clients to match text that changes and translates, a `{"success": false, "code": 17}` body hiding error in a success response and tying logic to an undocumented magic number, and a framework HTML error page crashing a JSON parser. The standard model costs you one documented convention and a small generation helper, and buys one client handler, aggregated monitoring, and disciplined translation. Apply it to every error—validation, authentication, absence, conflict, rate limit, server fault—with no exceptions leaking from middleware or framework layers, and test error shape in contract tests as you test success shape.',
          ],
        },
        code: {
          language: "json",
          snippet: `{
  "type": "https://sanad-academy.example/problems/course-full",
  "title": "Course is full",
  "status": 409,
  "detail": "Course django-basics has no seats left; a waitlist is open.",
  "instance": "/api/v1/courses/django-basics/enrollments",
  "code": "course_full",
  "course_slug": "django-basics",
  "waitlist_available": true
}`,
          explanation: {
            ar: "جسم مشكلة كامل: هوية آلية مستقرة في `type` و`code`، نص بشري ثابت ومخصص، مرجع واقعة، وأعضاء تمديد آلية يستعملها العميل دون تحليل نص.",
            en: "A complete problem body: stable machine identity in `type` and `code`, stable and specialized human text, occurrence reference, and machine extension members clients use without parsing prose.",
          },
          expectedOutput: `HTTP/1.1 409 Conflict
Content-Type: application/problem+json
Content-Language: en`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `type` هوية لا رابط زينة",
            en: "Note: `type` is identity, not a decorative link",
          },
          body: {
            ar: "قيمة `type` معرّف مستقر يبني عليه العملاء منطقًا، وكونه رابط توثيق قابلًا للفتح مكسب إضافي. لا تغيره عند إعادة صياغة الرسائل أو ترجمتها، وعامله كاسم حقل منشور: تغييره كسر عقد.",
            en: "The `type` value is a stable identifier clients build logic on; its being an openable documentation link is a bonus. Never change it when rewording or translating messages, and treat it like a published field name: changing it breaks the contract.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء التحقق الحقلية بأعضاء التمديد",
          en: "Field validation errors via extension members",
        },
        paragraphs: {
          ar: [
            "رد `422` الجيد يجيب العميل عن كل حقل خاطئ دفعة واحدة، لا أول خطأ فقط فيدخل في دورة إصلاح وتجربة مرهقة. عضو التمديد `errors` مصفوفة عناصرها مسار حقل ورمز مستقر ورسالة مترجمة وربما قيمة مقبولة أو حد منتهك، فيرسم العميل الأخطاء تحت حقولها مباشرة ويترجم من الرمز إن شاء. مسار الحقل صيغة موثقة ثابتة — اسم حقل أو مؤشر `JSON Pointer` مثل `/price/amount_minor` للمتداخل — حتى يربط العميل الخطأ بعنصر واجهته آليًا. ولا تخلط أخطاء تحقق شكلية — عنوان قصير — بأخطاء مجال — مقاعد ممتلئة — في الشكل نفسه دون تمييز رمز؛ فالأولى تصلح بتعديل إدخال والثانية بتصرف مختلف تمامًا.",
            "واحذر تسريب قيم حساسة في رسائل التحقق: إعادة كلمة مرور مدخلة أو رمز هوية في `detail` أو عناصر الأخطاء تحولهما إلى سجلات وشاشات وتقارير أعطال. اذكر الحقل والقاعدة المنتهكة دون القيمة الحساسة نفسها، وعمّم رسائل حقول المصادقة حتى لا تؤكد وجود حساب من عدمه حيث يهم ذلك أمنيًا. كذلك حدود حجم مصفوفة الأخطاء معقولة: جسم خاطئ في مئة حقل لا يستحق ردًا ضخمًا، بل سقف موثق مع إشارة إلى وجود المزيد. هذه التفاصيل الصغيرة هي ما يجعل نموذج الأخطاء جديرًا بثقة عملاء ومراجعين أمنيين معًا.",
          ],
          en: [
            "A good 422 response answers the client about every wrong field at once, not only the first error, sparing an exhausting fix-and-retry loop. The `errors` extension member is an array whose items carry field path, stable code, translated message, and perhaps accepted value or violated bound, so clients draw errors under their fields directly and translate from the code if they wish. Field path follows a documented fixed form—a field name or JSON Pointer like `/price/amount_minor` for nested—so clients link errors to interface elements automatically. And do not mix shape-validation errors—short title—with domain errors—full seats—in one shape without code distinction; the first is fixed by editing input, the second by an entirely different action.",
            "Beware leaking sensitive values in validation messages: echoing an entered password or identity token in `detail` or error items moves them into logs, screens, and crash reports. Name the field and violated rule without the sensitive value itself, and generalize authentication-field messages so they do not confirm account existence where that matters security-wise. Error-array size limits are likewise reasonable: a body wrong in a hundred fields does not deserve a huge response, but a documented cap with a signal that more exist. These small details make the error model worthy of both client and security-reviewer trust.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Building RFC 9457 problem bodies with validation extensions.
const CATALOG = {
  validation_failed: {
    type: "https://sanad-academy.example/problems/validation-failed",
    title: { ar: "فشل التحقق من البيانات", en: "Validation failed" },
    status: 422,
  },
  course_full: {
    type: "https://sanad-academy.example/problems/course-full",
    title: { ar: "الدورة ممتلئة", en: "Course is full" },
    status: 409,
  },
};

function problem(code, lang, detail, instance, extensions) {
  const entry = CATALOG[code];
  return {
    headers: {
      "Content-Type": "application/problem+json",
      "Content-Language": lang,
    },
    body: {
      type: entry.type,
      title: entry.title[lang] || entry.title.en,
      status: entry.status,
      detail,
      instance,
      code,
      ...(extensions || {}),
    },
  };
}

const validation = problem(
  "validation_failed", "ar",
  "حقلان لا يطابقان قواعد الإدخال.",
  "/api/v1/courses",
  {
    errors: [
      { field: "title", code: "too_short",
        message: "العنوان أقصر من 3 أحرف." },
      { field: "/price/amount_minor", code: "must_be_positive",
        message: "السعر يجب أن يكون موجبًا." },
    ],
  });
console.log(JSON.stringify(validation, null, 2));

const full = problem(
  "course_full", "en",
  "Course django-basics has no seats left.",
  "/api/v1/courses/django-basics/enrollments",
  { course_slug: "django-basics", waitlist_available: true });
console.log(full.body.status, full.body.code, full.body.title);`,
          explanation: {
            ar: "كتالوج رموز يولد أجسام مشكلة متسقة بلغتين، وأخطاء تحقق حقلية كاملة دفعة واحدة برموز مستقرة ومسارات موثقة.",
            en: "A code catalog generating consistent problem bodies in two languages, with complete field validation errors at once, stable codes, and documented paths.",
          },
          expectedOutput: `{
  "headers": {
    "Content-Type": "application/problem+json",
    "Content-Language": "ar"
  },
  "body": {
    "type": "https://sanad-academy.example/problems/validation-failed",
    "title": "فشل التحقق من البيانات",
    "status": 422,
    "detail": "حقلان لا يطابقان قواعد الإدخال.",
    "instance": "/api/v1/courses",
    "code": "validation_failed",
    "errors": [
      {
        "field": "title",
        "code": "too_short",
        "message": "العنوان أقصر من 3 أحرف."
      },
      {
        "field": "/price/amount_minor",
        "code": "must_be_positive",
        "message": "السعر يجب أن يكون موجبًا."
      }
    ]
  }
}
409 course_full Course is full`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعِد القيم الحساسة في الأخطاء",
            en: "Warning: never echo sensitive values in errors",
          },
          body: {
            ar: "رسالة تحقق تعيد كلمة المرور المدخلة أو رمز الهوية تنقلهما إلى سجلات وشاشات وتقارير أعطال خارج سيطرتك. اذكر الحقل والقاعدة فقط، وعمّم رسائل المصادقة حيث يؤكد التخصيص وجود حساب.",
            en: "A validation message echoing the entered password or identity token moves them into logs, screens, and crash reports beyond your control. Name field and rule only, and generalize authentication messages where specificity confirms account existence.",
          },
        },
      },
      {
        title: {
          ar: "كتالوج الرموز والتدويل وحدود الكشف",
          en: "The code catalog, internationalization, and disclosure limits",
        },
        paragraphs: {
          ar: [
            "كتالوج رموز الأخطاء وثيقة عقد حية: كل رمز باسم مستقر ومعنى دقيق ورمز حالة وتصرف عميل متوقع وترجمتان على الأقل في منصتنا. مراجعة إضافة رمز جديد تسأل: هل يوجد رمز قائم بالمعنى نفسه؟ هل المعنى قابل للتمييز آليًا عن جيرانه؟ هل تصرف العميل مختلف فعلًا بما يبرر رمزًا جديدًا؟ كتالوج منتفخ بمئات الرموز المتقاربة يرهق العملاء كغياب الكتالوج تمامًا، وكتالوج فقير برمز عام واحد لكل شيء يعيد تحليل النص من الباب الخلفي. التوازن رموز بحسب تصرف العميل المختلف: إعادة محاولة، إصلاح إدخال، انتظار، ترقية اشتراك، تواصل دعم — فالرمز الجيد يسمي قرارًا لا مجرد سبب داخلي.",
            "التدويل يبنى على الفصل نفسه: الرمز و`type` ثابتان، والنصوص تترجم بتفاوض اللغة مع سقوط معلن، وعميل يفضل صياغته يترجم من الرمز ويتجاهل نصك. لا تترجم أسماء الحقول في مسارات الأخطاء ولا رموزها، فهي هوية آلية. وحدود الكشف ترسم بحسب الجمهور: عميل مصادق على موارده يستحق تفاصيل تحقق وتصرف، وطالب مجهول يستحق عمومية تحمي وجود الموارد والحسابات، وخطأ خادم داخلي يستحق جسمًا عامًا صادقًا ومرجع واقعة يربط تفاصيل سجلاتك الداخلية دون نشرها. راجع عينات أخطاء حقيقية من سجلاتك دوريًا بعين مهاجم: ماذا يتعلم عن بنيتك من هذا الجسم وحده؟",
          ],
          en: [
            "The error-code catalog is a living contract document: every code with a stable name, precise meaning, status code, expected client action, and at least two translations on our platform. Reviewing a new code asks: does an existing code carry the same meaning? Is the meaning machine-distinguishable from its neighbors? Is client action truly different enough to justify a new code? A bloated catalog of hundreds of near-identical codes burdens clients as much as no catalog, and a poor catalog with one generic code for everything reintroduces text parsing through the back door. Balance is codes by differing client action: retry, fix input, wait, upgrade subscription, contact support—the good code names a decision, not merely an internal cause.",
            "Internationalization builds on the same separation: code and `type` fixed, texts translated by language negotiation with declared fallback, and a client preferring its own wording translates from the code and ignores your text. Never translate field names in error paths or their codes; they are machine identity. Disclosure limits draw by audience: an authenticated client on its resources deserves validation and action detail, an anonymous caller deserves generality protecting resource and account existence, and an internal server error deserves an honest generic body and occurrence reference linking your internal log detail without publishing it. Periodically review real error samples from your logs with an attacker's eye: what does one learn about your structure from this body alone?",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Error catalog: stable codes, bilingual titles, client actions.
const ERROR_CATALOG = {
  validation_failed: {
    status: 422, action: "fix_input",
    title: { ar: "فشل التحقق", en: "Validation failed" },
  },
  already_enrolled: {
    status: 409, action: "open_existing_enrollment",
    title: { ar: "مسجل مسبقًا", en: "Already enrolled" },
  },
  course_full: {
    status: 409, action: "join_waitlist",
    title: { ar: "الدورة ممتلئة", en: "Course is full" },
  },
  rate_limited: {
    status: 429, action: "retry_after_delay",
    title: { ar: "طلبات كثيرة جدًا", en: "Too many requests" },
  },
  internal_error: {
    status: 500, action: "retry_or_contact_support",
    title: { ar: "خطأ داخلي", en: "Internal error" },
  },
};

function clientAction(problemBody) {
  const entry = ERROR_CATALOG[problemBody.code];
  return entry ? entry.action : "show_detail_and_log";
}

for (const code of Object.keys(ERROR_CATALOG)) {
  const e = ERROR_CATALOG[code];
  console.log(code, e.status, e.action, "|", e.title.ar);
}

// Client logic keys on code, never on translated prose:
console.log(clientAction({ code: "course_full",
  detail: "الدورة ممتلئة المقاعد حاليًا." }));
console.log(clientAction({ code: "unknown_future_code",
  detail: "Something new happened." }));`,
          explanation: {
            ar: "كتالوج يربط كل رمز مستقر بتصرف عميل وترجمتين، ومنطق العميل يبنى على الرمز ويتحمل رموزًا مستقبلية مجهولة بسقوط آمن.",
            en: "A catalog binding each stable code to a client action and two translations; client logic keys on the code and tolerates unknown future codes with safe fallback.",
          },
          expectedOutput: `validation_failed 422 fix_input | فشل التحقق
already_enrolled 409 open_existing_enrollment | مسجل مسبقًا
course_full 409 join_waitlist | الدورة ممتلئة
rate_limited 429 retry_after_delay | طلبات كثيرة جدًا
internal_error 500 retry_or_contact_support | خطأ داخلي
join_waitlist
show_detail_and_log`,
        },
        table: {
          title: {
            ar: "جدول قرار: ماذا يكشف جسم الخطأ ولمن؟",
            en: "Decision table: what does the error body reveal, and to whom?",
          },
          headers: {
            ar: ["الموقف", "يكشف للعميل", "يحجب", "السبب"],
            en: ["Situation", "Reveal to client", "Withhold", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تحقق حقل لعميل مصادق",
                "الحقل والقاعدة والرمز والرسالة",
                "القيمة الحساسة المدخلة",
                "إصلاح فوري دون تسريب أسرار",
              ],
              cellsEn: [
                "Field validation for authenticated client",
                "Field, rule, code, message",
                "Sensitive entered value",
                "Immediate fixing without secret leakage",
              ],
            },
            {
              cellsAr: [
                "مورد خاص لغير مالكه",
                "غياب عام أو منع عام موثق",
                "تأكيد وجود المورد وبياناته",
                "حماية الوجود من الاستكشاف",
              ],
              cellsEn: [
                "Private resource to non-owner",
                "Generic absence or documented generic denial",
                "Existence confirmation and its data",
                "Protect existence from exploration",
              ],
            },
            {
              cellsAr: [
                "عطل خادم داخلي",
                "جسم مشكلة عام ومرجع واقعة",
                "تتبع مكدس وبنية واستعلامات",
                "صدق دون خريطة للمهاجم",
              ],
              cellsEn: [
                "Internal server fault",
                "Generic problem body and occurrence reference",
                "Stack trace, structure, queries",
                "Honesty without an attacker map",
              ],
            },
            {
              cellsAr: [
                "حد معدل متجاوز",
                "رمز و`Retry-After` وحدود عامة",
                "منطق كشف إساءة داخلي دقيق",
                "تصرف واضح دون تعليم التجاوز",
              ],
              cellsEn: [
                "Rate limit exceeded",
                "Code, `Retry-After`, general limits",
                "Precise internal abuse-detection logic",
                "Clear action without teaching evasion",
              ],
            },
            {
              cellsAr: [
                "مصادقة فاشلة",
                "رسالة عامة موحدة",
                "هل الحساب موجود أم كلمة المرور خاطئة",
                "منع تعداد الحسابات",
              ],
              cellsEn: [
                "Failed authentication",
                "Unified generic message",
                "Whether account exists or password is wrong",
                "Prevent account enumeration",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: جسم الخطأ سطح استكشاف",
            en: "Security: the error body is a reconnaissance surface",
          },
          body: {
            ar: "رسائل مكتبات وأسماء جداول وتتبعات مكدس في ردود `5xx` خريطة بنية مجانية. جسم عام صادق ومرجع واقعة للعميل، وتفاصيل كاملة في سجلات داخلية مرتبطة بالمرجع نفسه، ومراجعة دورية بعين مهاجم.",
            en: "Library messages, table names, and stack traces in 5xx responses are a free structure map. An honest generic body and occurrence reference for the client, full detail in internal logs linked by that reference, and periodic attacker-eye review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "منطق عميل مبني على تحليل نص الخطأ",
          en: "Client logic built on parsing error prose",
        },
        body: {
          ar: "مطابقة رسائل بشرية تتغير وتترجم تجعل كل تحسين صياغة كسرًا للعملاء. المنطق على `type` ورموز كتالوج مستقرة، والنص للعرض والتسجيل فقط، ووثّق هذا الفصل صراحة لمستهلكيك.",
          en: "Matching human messages that change and translate makes every wording improvement a client break. Logic keys on `type` and stable catalog codes; prose is for display and logging only, and document this separation explicitly for consumers.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "أشكال أخطاء متعددة عبر الواجهة",
          en: "Multiple error shapes across the API",
        },
        body: {
          ar: "شكل من إطار العمل وشكل من وسيط وشكل يدوي في نقاط قديمة يجبر كل عميل على معالجات متعددة وتخمينات. نموذج مشكلة واحد لكل خطأ، واختبارات عقد تمنع تسلل الاستثناءات.",
          en: "One shape from the framework, one from middleware, one hand-rolled in old endpoints forces every client into multiple handlers and guessing. One problem model for every error, with contract tests preventing exception leakage.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تفاصيل داخلية وقيم حساسة في الأجسام",
          en: "Internal detail and sensitive values in bodies",
        },
        body: {
          ar: "تتبعات وأسماء بنية وقيم مدخلة حساسة في أجسام الأخطاء تسرب للمهاجم وتنتشر في سجلات العملاء. كشف محسوب بحسب الجمهور، وتفاصيل كاملة داخلية مرتبطة بمرجع الواقعة فقط.",
          en: "Traces, structure names, and sensitive entered values in error bodies leak to attackers and spread into client logs. Disclosure calculated by audience, full detail internal only, linked by occurrence reference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "كتالوج أخطاء عملية تسجيل بتصرفات عميل",
          en: "An enrollment error catalog with client actions",
        },
        prompt: {
          ar: "ابنِ كتالوج أخطاء عملية تسجيل متعلم في دورة: خمسة رموز على الأقل بمعانٍ متميزة وتصرفات عميل مختلفة وترجمتين عربية وإنجليزية، مع جسم مشكلة كامل مثال لكل رمز.",
          en: "Build an error catalog for learner enrollment: at least five codes with distinct meanings, differing client actions, and Arabic and English translations, with a complete example problem body per code.",
        },
        requirements: {
          ar: [
            "رموز مستقرة متميزة بتصرف عميل مختلف يبرر كل رمز.",
            "جسم مشكلة كامل الحقول ونوع وسائط صحيح لكل مثال.",
            "نصوص مترجمة مع ثبات الرمز و`type` عبر اللغتين.",
            "حدود كشف آمنة موثقة لكل رمز بحسب الجمهور.",
          ],
          en: [
            "Stable distinct codes with differing client action justifying each.",
            "Complete-field problem body and correct media type per example.",
            "Translated texts with code and `type` fixed across both languages.",
            "Documented safe disclosure limits per code by audience.",
          ],
        },
        hint: {
          ar: "سمِّ الرموز بتصرف العميل المختلف — إصلاح، انتظار، قائمة انتظار، فتح قائم — لا بأسباب داخلية متقاربة لا تغير القرار.",
          en: "Name codes by differing client action—fix, wait, waitlist, open existing—not by near-identical internal causes that change no decision.",
        },
        solution: {
          language: "json",
          code: `{
  "catalog": [
    { "code": "validation_failed", "status": 422,
      "action": "fix_input",
      "title_ar": "فشل التحقق", "title_en": "Validation failed" },
    { "code": "already_enrolled", "status": 409,
      "action": "open_existing_enrollment",
      "title_ar": "مسجل مسبقًا", "title_en": "Already enrolled" },
    { "code": "course_full", "status": 409,
      "action": "join_waitlist",
      "title_ar": "الدورة ممتلئة", "title_en": "Course is full" },
    { "code": "enrollment_closed", "status": 409,
      "action": "browse_other_courses",
      "title_ar": "التسجيل مغلق", "title_en": "Enrollment closed" },
    { "code": "rate_limited", "status": 429,
      "action": "retry_after_delay",
      "title_ar": "طلبات كثيرة جدًا", "title_en": "Too many requests" }
  ],
  "example": {
    "type": "https://sanad-academy.example/problems/already-enrolled",
    "title": "Already enrolled",
    "status": 409,
    "detail": "Learner 7 already has an active enrollment.",
    "instance": "/api/v1/courses/django-basics/enrollments",
    "code": "already_enrolled",
    "enrollment_id": "enr_9182"
  }
}`,
          explanation: {
            ar: "كل رمز يسمي تصرف عميل مختلفًا بترجمتين ثابتتي الهوية، والمثال جسم مشكلة كامل بعضو تمديد يقود العميل إلى التسجيل القائم.",
            en: "Each code names a differing client action with two translations and fixed identity, and the example is a complete problem body whose extension member leads the client to the existing enrollment.",
          },
        },
      },
      {
        title: {
          ar: "معالج أخطاء عميل متسامح ومتعدد اللغات",
          en: "A tolerant multilingual client error handler",
        },
        prompt: {
          ar: "اكتب معالج `JavaScript` يستهلك أجسام مشكلة: يقرر تصرفًا من الرمز، يعرض رسالة مترجمة من كتالوج محلي أو يسقط إلى `detail`، يرسم أخطاء الحقول، ويتحمل رموزًا وأعضاء تمديد مجهولة دون انهيار.",
          en: "Write a JavaScript handler consuming problem bodies: deciding action from the code, showing a translated message from a local catalog or falling back to `detail`, rendering field errors, and tolerating unknown codes and extension members without crashing.",
        },
        requirements: {
          ar: [
            "قرار تصرف من الرمز المستقر لا من نص الرسالة أبدًا.",
            "ترجمة محلية بالرمز مع سقوط آمن إلى `detail` المرسل.",
            "رسم أخطاء حقلية بمساراتها ورموزها عند وجودها.",
            "تحمل رمز مجهول وأعضاء تمديد إضافية بسلوك عام آمن.",
          ],
          en: [
            "Action decision from the stable code, never from message prose.",
            "Local translation by code with safe fallback to sent `detail`.",
            "Rendering field errors with paths and codes when present.",
            "Tolerating unknown codes and extra extension members with safe generic behavior.",
          ],
        },
        hint: {
          ar: "عامل كل حقل اختياري بوصفه قد يغيب، وابنِ السقوط الافتراضي أولًا ثم الحالات المعروفة فوقه.",
          en: "Treat every optional field as possibly absent, and build the default fallback first, then known cases above it.",
        },
        solution: {
          language: "javascript",
          code: `const LOCAL_MESSAGES = {
  course_full: {
    ar: "اكتملت مقاعد الدورة، يمكنك الانضمام لقائمة الانتظار.",
    en: "This course is full; you can join the waitlist.",
  },
  already_enrolled: {
    ar: "أنت مسجل في هذه الدورة مسبقًا.",
    en: "You are already enrolled in this course.",
  },
};
const ACTIONS = {
  course_full: "join_waitlist",
  already_enrolled: "open_existing_enrollment",
  validation_failed: "fix_input",
  rate_limited: "retry_after_delay",
};

function handleProblem(body, lang) {
  const code = body.code || "unknown";
  const local = LOCAL_MESSAGES[code];
  const message = (local && local[lang]) || body.detail ||
    body.title || "Unexpected error.";
  const result = {
    action: ACTIONS[code] || "show_message_and_log",
    message,
    fieldErrors: [],
  };
  if (Array.isArray(body.errors)) {
    result.fieldErrors = body.errors.map((e) => ({
      field: e.field, code: e.code, message: e.message,
    }));
  }
  return result;
}

console.log(handleProblem({
  code: "course_full", status: 409,
  detail: "Course django-basics has no seats left.",
}, "ar"));
console.log(handleProblem({
  code: "validation_failed", status: 422,
  detail: "Two fields are invalid.",
  errors: [
    { field: "title", code: "too_short", message: "Too short." },
  ],
  future_extension: { anything: true },
}, "en"));
console.log(handleProblem({
  code: "brand_new_code", status: 409,
  detail: "A future problem kind.",
}, "en"));`,
          explanation: {
            ar: "المعالج يقرر من الرمز ويترجم محليًا ويرسم الحقول ويتحمل المجهول، وهو ما يجعل تطور كتالوج الخادم آمنًا على عملاء قائمين.",
            en: "The handler decides from the code, translates locally, renders fields, and tolerates the unknown—making server catalog evolution safe for existing clients.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جسم مشكلة `RFC 9457` واحد لكل خطأ بنوع وسائط `application/problem+json` وحقول قياسية خمسة.",
      "`type` ورموز الكتالوج هوية آلية مستقرة للمنطق، والنصوص البشرية للعرض والترجمة فقط.",
      "أعضاء التمديد تحمل أخطاء تحقق حقلية كاملة دفعة واحدة دون كسر عملاء متسامحين.",
      "كتالوج رموز بحسب تصرف العميل المختلف، موثق ومترجم ومراجع مع كل خطأ جديد.",
      "كشف محسوب بحسب الجمهور: تفاصيل إصلاح للمشروع، وعمومية صادقة ومرجع واقعة للباقي.",
    ],
    takeawaysEn: [
      "One RFC 9457 problem body for every error, with `application/problem+json` media type and five standard fields.",
      "`type` and catalog codes are stable machine identity for logic; human texts are for display and translation only.",
      "Extension members carry complete field validation errors at once without breaking tolerant clients.",
      "A code catalog organized by differing client action, documented, translated, and reviewed with each new error.",
      "Disclosure calculated by audience: fixing detail for the legitimate, honest generality and occurrence reference for the rest.",
    ],
    glossary: [
      {
        term: "Problem Details",
        definition: {
          ar: "نموذج جسم خطأ قياسي في `RFC 9457` بحقول هوية ونص وحالة ومرجع واقعة وتمديدات.",
          en: "The standard error-body model in RFC 9457 with identity, text, status, occurrence reference, and extensions.",
        },
      },
      {
        term: "Extension Members",
        definition: {
          ar: "حقول إضافية مصممة لنوع مشكلة بعينه، كأخطاء التحقق الحقلية، يتجاهلها من لا يعرفها.",
          en: "Additional fields designed for a specific problem kind, like field validation errors, ignored by those who do not know them.",
        },
      },
      {
        term: "Error Code Catalog",
        definition: {
          ar: "قائمة موثقة برموز أخطاء مستقرة ومعانيها وتصرفات العملاء المتوقعة وترجماتها.",
          en: "A documented list of stable error codes with meanings, expected client actions, and translations.",
        },
      },
      {
        term: "Instance",
        definition: {
          ar: "مرجع واقعة خطأ واحدة يربط بلاغ العميل بسجلات الخادم الداخلية دون كشفها.",
          en: "A reference to one error occurrence linking a client report to internal server logs without revealing them.",
        },
      },
      {
        term: "Safe Disclosure",
        definition: {
          ar: "كشف محسوب في أجسام الأخطاء يوازن فائدة الإصلاح للعميل المشروع ضد تسريب البنية.",
          en: "Calculated disclosure in error bodies balancing fixing usefulness for legitimate clients against structure leakage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-error-model-problem-details-demo.js
// RFC 9457 problem bodies from a bilingual error catalog.
// Framework-agnostic: plain Node.js, no dependencies.

const CATALOG = {
  validation_failed: {
    status: 422, action: "fix_input",
    title: { ar: "فشل التحقق", en: "Validation failed" },
  },
  already_enrolled: {
    status: 409, action: "open_existing_enrollment",
    title: { ar: "مسجل مسبقًا", en: "Already enrolled" },
  },
  course_full: {
    status: 409, action: "join_waitlist",
    title: { ar: "الدورة ممتلئة", en: "Course is full" },
  },
  rate_limited: {
    status: 429, action: "retry_after_delay",
    title: { ar: "طلبات كثيرة جدًا", en: "Too many requests" },
  },
  internal_error: {
    status: 500, action: "retry_or_contact_support",
    title: { ar: "خطأ داخلي", en: "Internal error" },
  },
};

function problem(code, lang, detail, instance, extensions) {
  const entry = CATALOG[code];
  return {
    status: entry.status,
    headers: {
      "Content-Type": "application/problem+json",
      "Content-Language": lang,
    },
    body: {
      type: "https://sanad-academy.example/problems/" +
        code.replace(/_/g, "-"),
      title: entry.title[lang] || entry.title.en,
      status: entry.status,
      detail,
      instance,
      code,
      ...(extensions || {}),
    },
  };
}

const validation = problem(
  "validation_failed", "ar",
  "حقلان لا يطابقان قواعد الإدخال.",
  "/api/v1/courses",
  {
    errors: [
      { field: "title", code: "too_short",
        message: "العنوان أقصر من 3 أحرف." },
      { field: "/price/amount_minor", code: "must_be_positive",
        message: "السعر يجب أن يكون موجبًا." },
    ],
  });
console.log(JSON.stringify(validation, null, 2));

const full = problem(
  "course_full", "en",
  "Course django-basics has no seats left; a waitlist is open.",
  "/api/v1/courses/django-basics/enrollments",
  { course_slug: "django-basics", waitlist_available: true });
console.log(full.status, full.body.code,
  "client action:", CATALOG[full.body.code].action);

const internal = problem(
  "internal_error", "en",
  "Something went wrong on our side. Reference the instance " +
    "when contacting support.",
  "/api/v1/requests/req_8f31", {});
console.log(internal.status, internal.body.type);
console.log("no internals leaked:",
  !JSON.stringify(internal.body).includes("stack"));`,
    quiz: [
      {
        questionAr:
          "عميل يبني منطق قائمة الانتظار على مطابقة نص `detail` الإنجليزي، فانكسر بعد ترجمة الرسائل للعربية. ما الإصلاح التصميمي؟",
        questionEn:
          "A client builds waitlist logic by matching English `detail` text, which broke after messages were translated to Arabic. What is the design fix?",
        optionsAr: [
          "تثبيت الرسائل الإنجليزية ومنع الترجمة",
          "بناء المنطق على `type` ورمز كتالوج مستقر مثل `course_full`، والنص للعرض فقط",
          "إرسال النص بلغتين في الحقل نفسه",
          "إلغاء حقل `detail` من كل الأخطاء",
        ],
        optionsEn: [
          "Freeze English messages and forbid translation",
          "Build logic on `type` and a stable catalog code like `course_full`; prose is display only",
          "Send text in both languages in the same field",
          "Remove the `detail` field from all errors",
        ],
        answer: 1,
        explanationAr:
          "الهوية الآلية المستقرة هي أساس المنطق، والنص البشري حر التغير والترجمة؛ الفصل بينهما جوهر نموذج المشكلة.",
        explanationEn:
          "Stable machine identity grounds logic while human prose is free to change and translate; separating them is the problem model's essence.",
      },
      {
        questionAr:
          "رد `422` يعيد أول حقل خاطئ فقط، فيدخل العميل دورة إصلاح وتجربة لكل حقل. ما التصميم الصحيح؟",
        questionEn:
          "A 422 response returns only the first wrong field, sending the client into a fix-and-retry loop per field. What is the correct design?",
        optionsAr: [
          "عضو تمديد `errors` بكل الحقول الخاطئة دفعة واحدة: مسار ورمز مستقر ورسالة مترجمة",
          "إعادة الخطأ الأول لأنه الأهم دائمًا",
          "تقسيم الطلب إلى طلب لكل حقل",
          "تحويل التحقق إلى `400` عام",
        ],
        optionsEn: [
          "An `errors` extension member with all wrong fields at once: path, stable code, translated message",
          "Return the first error because it always matters most",
          "Split the request into one request per field",
          "Convert validation to generic 400",
        ],
        answer: 0,
        explanationAr:
          "أخطاء التحقق الكاملة دفعة واحدة بأعضاء التمديد تتيح رسمًا فوريًا تحت الحقول وإصلاحًا واحدًا، وهو استعمال النموذج المصمم له.",
        explanationEn:
          "Complete validation errors at once via extension members enable immediate rendering under fields and one fix pass—the use the model was designed for.",
      },
      {
        questionAr:
          "رد `500` يحمل تتبع مكدس وأسماء جداول واستعلام قاعدة بيانات في جسم المشكلة. ما المعالجة الصحيحة؟",
        questionEn:
          "A 500 response carries a stack trace, table names, and a database query in the problem body. What is the correct handling?",
        optionsAr: [
          "إبقاؤها لأنها تساعد العميل على التشخيص",
          "تحويل الرد إلى `200` حتى لا يقلق العميل",
          "حذف جسم الخطأ كليًا والرد فارغًا",
          "جسم مشكلة عام صادق ومرجع `instance` للعميل، والتفاصيل الكاملة في سجلات داخلية مرتبطة بالمرجع",
        ],
        optionsEn: [
          "Keep them because they help client diagnosis",
          "Convert the response to 200 so the client does not worry",
          "Delete the error body entirely and reply empty",
          "An honest generic problem body and `instance` reference for the client, full detail in internal logs linked by the reference",
        ],
        answer: 3,
        explanationAr:
          "الكشف الآمن يوازن الصدق ضد تسريب البنية؛ مرجع الواقعة يربط البلاغ بالتفاصيل الداخلية دون نشرها.",
        explanationEn:
          "Safe disclosure balances honesty against structure leakage; the occurrence reference links the report to internal detail without publishing it.",
      },
      {
        questionAr:
          "أضفت عضو تمديد جديدًا `waitlist_available` لجسم خطأ قائم، فهل ينكسر عملاء قدامى لا يعرفونه؟ ولماذا؟",
        questionEn:
          "You added a new extension member `waitlist_available` to an existing error body; do old clients who do not know it break? Why?",
        optionsAr: [
          "ينكسرون لأن أي حقل جديد تغيير كاسر دائمًا",
          "ينكسرون ما لم يترجم العضو للغاتهم",
          "لا ينكسرون إن كانوا متسامحين يتجاهلون الأعضاء المجهولة، وهو افتراض النموذج بشرط عدم تغيير معاني قائمة",
          "لا ينكسرون فقط إن كان الرد `200`",
        ],
        optionsEn: [
          "They break because any new field is always a breaking change",
          "They break unless the member is translated into their languages",
          "They do not break if tolerant, ignoring unknown members—the model's assumption, provided existing meanings never change",
          "They do not break only if the response is 200",
        ],
        answer: 2,
        explanationAr:
          "التسامح مع الأعضاء المجهولة أساس تطور النموذج؛ الكسر يأتي من تغيير معنى قائم أو حذف حقل يعتمد عليه العملاء لا من الإضافة.",
        explanationEn:
          "Tolerance of unknown members grounds the model's evolution; breakage comes from changing existing meaning or deleting relied-upon fields, not from addition.",
      },
    ],
  },
  {
    slug: "rest-versioning-pagination-filtering",
    titleAr: "الإصدارات والترقيم والتصفية والفرز: قوائم تتطور وتتوسع بأمان",
    titleEn:
      "Versioning, pagination, filtering, and sorting: lists that evolve and scale safely",
    summaryAr:
      "الدرس السابع وخاتمة وحدة أساسيات `REST` ضمن دورة متوسطة تفترض `JavaScript`/`TypeScript` ويفضّل أساسيات باك إند (`Node.js` أو `Django`). نجمع قرارات التطور والتوسع: إصدار الواجهة في المسار مقابل الترويسة مقابل نوع الوسائط، وما يعد تغييرًا كاسرًا يستحق إصدارًا جديدًا وما يتطور بأمان داخل الإصدار نفسه، والترقيم بالإزاحة مقابل المؤشر (`Cursor`) وكلفتهما على قوائم حية كبيرة، وتصفية وفرز بمعلمات استعلام موثقة آمنة لا تتحول إلى لغة استعلام مكشوفة، وحقول متناثرة (`Sparse Fieldsets`) لتخفيف التمثيلات، وكلفة العد الكلي (`Total Count`) ومتى تدفعها ومتى تستغني عنها. الهدف واجهة قوائم سريعة اليوم وقابلة للتطور غدًا دون كسر عملاء قائمين.",
    summaryEn:
      "The seventh lesson closing the REST foundations unit of an intermediate course assuming JavaScript/TypeScript and ideally backend basics (Node.js or Django). We gather evolution and scale decisions: API versioning in path versus header versus media type, what counts as a breaking change deserving a new version and what evolves safely within the same version, offset versus cursor pagination and their costs on large live lists, filtering and sorting through documented safe query parameters that never become an exposed query language, sparse fieldsets lightening representations, and total-count cost and when to pay it or forgo it. The goal is list APIs fast today and evolvable tomorrow without breaking existing clients.",
    duration: "130 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110.html",
    prerequisitesAr: [
      "دروس الوحدة السابقة كاملة: موارد ومناهج وترويسات وأجسام ونموذج أخطاء.",
      "إتمام `JavaScript`/`TypeScript` في المسار الموجّه، ويفضّل أساسيات باك إند (`Node.js` أو `Django`).",
      "فهم أولي لقوائم طويلة في واجهات الاستخدام وحاجة تقسيمها صفحات.",
    ],
    prerequisitesEn: [
      "The unit's previous lessons complete: resources, methods, headers, bodies, and the error model.",
      "JavaScript/TypeScript completed in the guided path, ideally with backend basics (Node.js or Django).",
      "A first understanding of long lists in user interfaces and the need to page them.",
    ],
    objectivesAr: [
      "اختيار موضع الإصدار — مسار أو ترويسة أو نوع وسائط — بمعايير وضوح وتخزين وكلفة عميل.",
      "تمييز التغيير الكاسر من التطور الآمن داخل الإصدار وسياسة إهمال موثقة للقديم.",
      "المفاضلة بين ترقيم الإزاحة والمؤشر بحسب حجم القائمة وحيويتها ونمط التنقل.",
      "تصميم تصفية وفرز بمعلمات موثقة مقيدة لا تكشف لغة استعلام ولا تكسر الأداء.",
      "استعمال الحقول المتناثرة والعد الكلي بوعي بكلفتهما ومتى يستحقان الدفع.",
    ],
    objectivesEn: [
      "Choose version placement—path, header, or media type—by clarity, caching, and client-cost criteria.",
      "Distinguish breaking change from safe in-version evolution and a documented deprecation policy for the old.",
      "Weigh offset versus cursor pagination by list size, liveness, and navigation pattern.",
      "Design filtering and sorting with documented constrained parameters exposing no query language and breaking no performance.",
      "Use sparse fieldsets and total counts aware of their cost and when they deserve paying.",
    ],
    explanationAr: [
      "**إصدار الواجهة** اعتراف بأن العقد سيتغير كسرًا يومًا ما، وتجهيز مخرج آمن قبل الحاجة إليه. المواضع الثلاثة الشائعة: **المسار** (`/api/v1/courses`) وهو الأوضح للبشر والسجلات والتخزين المؤقت والتوجيه، وثمنه تلوث هوية المورد برقم إصدار وتكاثر مسارات عند الانتقال؛ و**الترويسة المخصصة** (`Api-Version: 2026-01-01`) تبقي المسارات نظيفة لكنها خفية عن الروابط والسجلات السريعة وتحتاج `Vary`؛ و**نوع الوسائط** (`Accept: application/vnd.sanad.v2+json`) الأقرب لروح التفاوض لكنه الأعقد على العملاء والوسطاء. منصات كثيرة ناجحة اختارت المسار لبساطته التشغيلية، ومنها عقد أكاديمية سند نفسه، وشركات كبرى اختارت إصدارًا بتاريخ في ترويسة لعملاء برمجيين منضبطين. لا يوجد صواب مطلق؛ يوجد اختيار موثق مبكر قبل أول عميل خارجي، لأن تغيير موضع الإصدار لاحقًا كسر بحد ذاته.",
      "الأهم من موضع الإصدار فهم **ما يكسر**: حذف حقل أو إعادة تسميته، تغيير نوعه أو معناه، تضييق قيم مقبولة كانت تقبل، تغيير رمز حالة أو شكل خطأ يعتمد عليه العملاء، جعل اختياري إلزاميًا — كلها كاسرة تستحق إصدارًا جديدًا أو مسار انتقال موثقًا. وفي المقابل إضافة حقل رد جديد، إضافة نقطة نهائية، إضافة قيمة معدودة يتحملها عملاء متسامحون، توسيع قيم مقبولة — تطور آمن داخل الإصدار نفسه بشرط عملاء يتجاهلون المجهول، وهو وعد يجب أن تطلبه صراحة في وثائقك واختبارات عملائك. وسياسة **إهمال** (`Deprecation`) ناضجة تعلن موعد إيقاف الإصدار القديم مبكرًا، وترفق ترويسات إهمال وروابط توثيق انتقال، وتراقب استعمال القديم حتى يخفت، بدل قطع مفاجئ يكسر إنتاج عملاء لم ينتبهوا. الإصدار الجديد بلا خطة انتقال وإهمال مجرد واجهتين تتصارعان على الصيانة.",
      "**الترقيم** قرار أداء وتجربة معًا. ترقيم **الإزاحة** (`?page=3&per_page=20` أو `offset`/`limit`) بسيط ويسمح بقفز لصفحة بعينها وعرض أرقام صفحات، لكنه يكلف الخادم عدّ وتخطي صفوف تتزايد مع العمق، ويهتز على قوائم حية: إدخال عنصر جديد بين صفحتين يكرر عنصرًا أو يخفي آخر عند العميل المتنقل. ترقيم **المؤشر** (`Cursor`) يمرر رمزًا غامضًا يمثل موضع آخر عنصر مقروء — غالبًا مفتاح فرز ومعرّفًا مرمزين — فيقرأ الخادم ما بعده مباشرة بكلفة ثابتة تقريبًا وثبات أمام الإدخالات، وثمنه لا قفز عشوائي ولا أرقام صفحات، ومؤشر يجب معاملته غامضًا لا يفككه العميل ولا يبنيه. قوائم إدارية صغيرة مستقرة تحتمل الإزاحة، وخلاصات حية ضخمة وتنقل متتابع يطلبان المؤشر. وفي الحالتين حد أقصى لحجم الصفحة يفرضه الخادم، وروابط أو مؤشرات تالٍ وسابق في بنية القائمة الموثقة، وفرز ثابت حتمي — مفتاح فرز زائد معرّف فريد كاسر تعادل — وإلا اهتزت الصفحات بين طلبين متطابقين.",
      "**التصفية والفرز** بمعلمات استعلام موثقة مقيدة: `?level=beginner&is_published=true&sort=-created_at,title` حيث الحقول المسموحة واتجاهات الفرز قائمة بيضاء معلنة، والقيم تتحقق أنواعها ونطاقاتها وترفض المجهول أو الخاطئ بـ`422` يعدد المسموح بدل تجاهل صامت يضلل العميل. لا تعرض لغة استعلام عامة ولا أسماء أعمدة قاعدة بيانات ولا عمليات مقارنة حرة على كل حقل؛ فكل تصفية مدعومة التزام أداء وفهارس واختبارات، وتصفية على حقل غير مفهرس في جدول ضخم هجوم أداء ذاتي. **الحقول المتناثرة** (`?fields=slug,title`) تخفف تمثيلات قوائم عريضة لعملاء ضيقي النطاق، بكلفة تعقيد تسلسل وتخويل واختبارات، فقدمها حيث يثبت احتياج قياسي لا افتراضيًا في كل نقطة. و**العد الكلي** (`total`) مريح لواجهات أرقام الصفحات لكنه قد يكلف مسحًا كاملًا في قوائم ضخمة مصفاة؛ بدائل ناضجة عد تقريبي موثق، أو عد عند الطلب الصريح فقط، أو الاستغناء عنه مع مؤشر تالٍ في تنقل متتابع. كل ميزة قائمة التزام تشغيلي، فادفع كلفتها حيث تخدم عميلًا حقيقيًا مقاسًا.",
    ],
    explanationEn: [
      "API versioning admits the contract will one day change breaking-ly, and prepares a safe exit before it is needed. The three common placements: **path** (`/api/v1/courses`), clearest for humans, logs, caching, and routing, at the price of polluting resource identity with a version number and multiplying paths at transition; **custom header** (`Api-Version: 2026-01-01`), keeping paths clean but hidden from links and quick logs and needing `Vary`; and **media type** (`Accept: application/vnd.sanad.v2+json`), closest to negotiation's spirit but hardest on clients and intermediaries. Many successful platforms chose path for operational simplicity, including Sanad Academy's own contract, and large companies chose date versioning in a header for disciplined programmatic clients. There is no absolute right; there is a documented early choice before the first external client, because changing version placement later is itself a break.",
      "More important than placement is understanding **what breaks**: deleting or renaming a field, changing its type or meaning, narrowing previously accepted values, changing a status code or error shape clients rely on, making the optional mandatory—all breaking, deserving a new version or documented migration path. Conversely adding a new response field, adding an endpoint, adding an enumerated value tolerant clients withstand, widening accepted values—safe evolution within the same version, provided clients ignore the unknown, a promise to demand explicitly in your docs and client tests. A mature **deprecation** policy announces the old version's shutdown date early, attaches deprecation headers and migration documentation links, and monitors old usage until it fades, instead of a sudden cut breaking production clients who never noticed. A new version without migration and deprecation plans is merely two APIs fighting over maintenance.",
      "Pagination is a performance and experience decision together. **Offset** pagination (`?page=3&per_page=20` or `offset`/`limit`) is simple, allows jumping to a specific page and showing page numbers, but costs the server counting and skipping rows growing with depth, and wobbles on live lists: inserting a new item between two pages duplicates or hides an item for the navigating client. **Cursor** pagination passes an opaque token representing the last-read item's position—usually encoded sort key and id—so the server reads directly after it at near-constant cost with stability against insertions, at the price of no random jumping or page numbers, and a cursor clients must treat as opaque, never decoding or constructing it. Small stable admin lists tolerate offset; huge live feeds and sequential navigation demand cursor. In both cases a server-enforced maximum page size, next/previous links or cursors in the documented list structure, and deterministic stable sorting—sort key plus unique id tiebreaker—or pages wobble between identical requests.",
      "Filtering and sorting use documented constrained query parameters: `?level=beginner&is_published=true&sort=-created_at,title`, where allowed fields and sort directions are a declared allowlist, values are type- and range-validated, and unknown or wrong input is rejected with 422 listing the allowed instead of silent ignoring misleading clients. Never expose a general query language, database column names, or free comparison operations on every field; every supported filter is a performance, indexing, and testing commitment, and filtering on an unindexed field in a huge table is a self-inflicted performance attack. Sparse fieldsets (`?fields=slug,title`) lighten wide list representations for narrow-bandwidth clients, at serialization, authorization, and testing complexity cost, so offer them where measured need proves itself, not by default on every endpoint. Total count comforts page-number interfaces but may cost a full scan on huge filtered lists; mature alternatives are documented approximate counts, count only on explicit request, or forgoing it with a next cursor in sequential navigation. Every list feature is an operational commitment; pay its cost where it serves a real measured client.",
    ],
    sections: [
      {
        title: {
          ar: "موضع الإصدار وخطة الإهمال والانتقال",
          en: "Version placement and the deprecation/migration plan",
        },
        paragraphs: {
          ar: [
            "اختر موضع الإصدار بأسئلة تشغيلية: هل سيشارك البشر روابط الواجهة ويقرأون سجلاتها؟ المسار أوضح. هل عملاؤك برمجيات منضبطة تضبط ترويسات دائمًا؟ الترويسة ممكنة. هل تخزينك المؤقت الوسيط حساس لتمييز النسخ؟ المسار يميز مجانًا والترويسة تحتاج `Vary` منضبطة. هل ستحتاج إصدارات متزامنة طويلة العمر؟ أي موضع يعمل مع خطة انتقال، وينهار بدونه. وثّق الاختيار وسببه في دليل الأسلوب قبل أول عميل خارجي، وابدأ بـ`v1` صريح حتى لو بدا زائدًا اليوم؛ فإضافة إصدار لاحقًا لواجهة بلا إصدار تجبرك على افتراض أن كل القائم هو `v1` ضمنيًا بلا إعلان، وهو دين يصعب سداده.",
            "وعند ولادة `v2` تبدأ خطة لا مجرد نشر: إعلان مبكر بموعد إيقاف `v1`، ودليل انتقال يعدد كل تغيير كاسر وبديله، وترويسات إهمال في ردود القديم تشير إلى الموعد والتوثيق، ومراقبة استعمال بحسب العميل للتواصل مع المتأخرين، وفترة تشغيل متوازٍ كافية لدورات نشر عملائك الحقيقية لا أمنياتك. داخليًا، شارك منطق الأعمال بين الإصدارين واختلف في طبقة التمثيل والعقد فقط حيث أمكن، حتى لا يتحول كل إصلاح إلى عمل مزدوج. واختبر عقدي الإصدارين باختبارات آلية مستقلة؛ فأخطر كسر هو تغيير تسرب من `v2` إلى `v1` عبر شيفرة مشتركة غير محروسة.",
          ],
          en: [
            "Choose version placement by operational questions: will humans share API links and read its logs? Path is clearest. Are your clients disciplined software always setting headers? Header is viable. Is your intermediary caching sensitive to distinguishing versions? Path distinguishes for free; header needs disciplined `Vary`. Will you need long-lived concurrent versions? Any placement works with a migration plan and collapses without one. Document the choice and its reason in the style guide before the first external client, and start with explicit `v1` even if it seems redundant today; adding versioning later to an unversioned API forces assuming everything existing is implicit `v1` undeclared, a debt hard to repay.",
            "When `v2` is born a plan begins, not merely a deployment: early announcement of the `v1` shutdown date, a migration guide listing every breaking change and its replacement, deprecation headers in old-version responses pointing to date and documentation, per-client usage monitoring to contact laggards, and a parallel-run period sufficient for your clients' real release cycles, not your wishes. Internally, share business logic between versions and differ only in representation and contract layers where possible, so every fix does not become double work. Test both version contracts with independent automated tests; the most dangerous break is a change leaking from `v2` into `v1` through unguarded shared code.",
          ],
        },
        code: {
          language: "http",
          snippet: `# Three version placements for the same resource:

# 1) Path versioning: clearest in links, logs, caches
GET /api/v1/courses/django-basics HTTP/1.1

# 2) Header versioning: clean paths, hidden in links
GET /api/courses/django-basics HTTP/1.1
Api-Version: 2026-01-01

# 3) Media-type versioning: negotiation-native, client-heavy
GET /api/courses/django-basics HTTP/1.1
Accept: application/vnd.sanad.v2+json

# Deprecation signals on the old version:
HTTP/1.1 200 OK
Deprecation: true
Sunset: Sat, 01 Jan 2028 00:00:00 GMT
Link: <https://sanad-academy.example/docs/migrate-v2>; rel=deprecation`,
          explanation: {
            ar: "ثلاثة مواضع إصدار بمقايضات وضوح وتخزين وكلفة عميل، وإشارات إهمال قياسية في ردود القديم تقود الانتقال بدل القطع المفاجئ.",
            en: "Three version placements with clarity, caching, and client-cost trade-offs, and standard deprecation signals in old-version responses guiding migration instead of a sudden cut.",
          },
          expectedOutput: `# Choose once, document early, start at explicit v1.
# New version = migration guide + deprecation window + monitoring.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إصدار جديد بلا خطة إهمال دين مضاعف",
            en: "Warning: a new version without a deprecation plan is doubled debt",
          },
          body: {
            ar: "كل إصدار حي التزام صيانة واختبار وأمان كامل. بلا موعد إيقاف معلن ومراقبة استعمال ودليل انتقال، تتراكم الإصدارات حتى يصبح كل تغيير عملًا مضاعفًا بعددها. خطط موت القديم عند ولادة الجديد.",
            en: "Every live version is a full maintenance, testing, and security commitment. Without an announced shutdown date, usage monitoring, and migration guide, versions accumulate until every change is work multiplied by their count. Plan the old version's death at the new one's birth.",
          },
        },
      },
      {
        title: {
          ar: "ترقيم الإزاحة مقابل المؤشر على قوائم حية",
          en: "Offset versus cursor pagination on live lists",
        },
        paragraphs: {
          ar: [
            "جرّب ذهنيًا قائمة دورات تنشر باستمرار وعميلًا يتصفح بالإزاحة: قرأ الصفحة الأولى، فنُشرت دورة جديدة في المقدمة، فانزاحت كل العناصر موضعًا، فقرأ في الصفحة الثانية آخر عنصر من الأولى مكررًا، وربما فاته عنصر انزلق بين الصفحات. المؤشر يحل ذلك لأنه يثبت الموضع بقيمة فرز ومعرّف آخر عنصر مقروء لا برقم موضعي يتزحزح. أدائيًا، إزاحة عميقة تجبر قاعدة البيانات على عدّ وتخطي صفوف كثيرة قبل صفحة العميل، بينما المؤشر يقفز بمفتاح مفهرس مباشرة. ثمن المؤشر تجربة تنقل متتابع فقط: لا صفحة رقم 17، ولا مجموع صفحات، ومؤشر غامض يجب ألا يبنيه العميل أو يعدله، مع توقيع أو تحقق خادمي عند حساسية التلاعب.",
            "اختر بحسب نمط الاستعمال الحقيقي: لوحات إدارية صغيرة مستقرة بأرقام صفحات تحتمل الإزاحة وتستفيد بساطتها، وخلاصات وتطبيقات جوال بتنقل لانهائي وقوائم ضخمة حية تطلب المؤشر. أيًا اخترت: حد أقصى لحجم الصفحة يفرضه الخادم مهما طلب العميل، وفرز حتمي بمفتاح ومعرّف كاسر تعادل، وبنية قائمة موثقة تحمل عناصر ومؤشرًا تاليًا أو روابط صفحات، وسلوك موثق عند مؤشر منتهٍ أو مشوه — `422` واضح لا صفحة أولى صامتة تضلل العميل. ولا تخلط النمطين في النقطة نفسها بلا توثيق؛ عميل يبني تنقله على وعد واحد واضح.",
          ],
          en: [
            "Imagine a continuously publishing course list and a client browsing by offset: it read page one, a new course published at the front shifting every item one position, so page two repeats page one's last item, and an item may slip between pages unseen. Cursor solves this by anchoring position to the sort value and id of the last-read item, not a shifting positional number. Performance-wise, deep offset forces the database to count and skip many rows before the client's page, while cursor jumps directly by indexed key. Cursor's price is sequential-only navigation: no page 17, no page totals, and an opaque token clients must never construct or modify, with signing or server validation where tampering matters.",
            "Choose by real usage pattern: small stable admin dashboards with page numbers tolerate offset and benefit from its simplicity; feeds and mobile apps with infinite scroll and huge live lists demand cursor. Whichever you choose: a server-enforced maximum page size whatever clients request, deterministic sorting by key plus id tiebreaker, a documented list structure carrying items and next cursor or page links, and documented behavior for expired or malformed cursors—a clear 422, not a silent first page misleading clients. And do not mix both patterns on one endpoint undocumented; clients build navigation on one clear promise.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Cursor pagination over a live, growing list.
function encodeCursor(item) {
  const raw = JSON.stringify({ created: item.created, id: item.id });
  return Buffer.from(raw, "utf8").toString("base64url");
}
function decodeCursor(cursor) {
  return JSON.parse(
    Buffer.from(cursor, "base64url").toString("utf8"));
}

function cursorPage(items, cursor, limit) {
  const sorted = [...items].sort((a, b) =>
    a.created - b.created || a.id - b.id);
  let start = 0;
  if (cursor) {
    const pos = decodeCursor(cursor);
    start = sorted.findIndex((item) =>
      item.created > pos.created ||
      (item.created === pos.created && item.id > pos.id));
    if (start === -1) start = sorted.length;
  }
  const page = sorted.slice(start, start + limit);
  const hasMore = start + limit < sorted.length;
  return {
    items: page,
    next_cursor: hasMore && page.length
      ? encodeCursor(page[page.length - 1]) : null,
  };
}

let courses = [
  { id: 1, created: 10 }, { id: 2, created: 20 },
  { id: 3, created: 30 }, { id: 4, created: 40 },
  { id: 5, created: 50 },
];
const first = cursorPage(courses, null, 2);
console.log("page1:", first.items.map((c) => c.id));
// A new course publishes at the front between requests:
courses = [{ id: 0, created: 5 }, ...courses];
const second = cursorPage(courses, first.next_cursor, 2);
console.log("page2 after insert:", second.items.map((c) => c.id));
const third = cursorPage(courses, second.next_cursor, 2);
console.log("page3:", third.items.map((c) => c.id),
  "next:", third.next_cursor);`,
          explanation: {
            ar: "مؤشر غامض يثبت الموضع بقيمة فرز ومعرّف، فلا يكرر إدخال جديد العناصر ولا يخفيها، وكلفة القراءة ثابتة مهما تعمق التنقل.",
            en: "An opaque cursor anchors position by sort value and id, so a new insertion neither duplicates nor hides items, and read cost stays constant however deep navigation goes.",
          },
          expectedOutput: `page1: [ 1, 2 ]
page2 after insert: [ 3, 4 ]
page3: [ 5 ] next: null`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المؤشر غامض بعقد موثق",
            en: "Tip: the cursor is opaque by documented contract",
          },
          body: {
            ar: "وثّق أن المؤشر رمز غامض يمرره العميل كما وصل دون فك أو بناء أو حفظ طويل، حتى تستطيع تغيير ترميزه داخليًا دون كسر أحد. عميل يفكك مؤشرك اليوم يقيد تطورك غدًا.",
            en: "Document that the cursor is an opaque token clients pass back as received, without decoding, constructing, or long-term storage, so you can change its encoding internally without breaking anyone. A client decoding your cursor today constrains your evolution tomorrow.",
          },
        },
      },
      {
        title: {
          ar: "تصفية وفرز مقيدان وحقول متناثرة وعد كلي",
          en: "Constrained filtering and sorting, sparse fieldsets, and total counts",
        },
        paragraphs: {
          ar: [
            "صمّم معلمات القائمة قائمة بيضاء موثقة: حقول تصفية معدودة بأنواع ونطاقات متحقق منها، وحقول فرز معدودة باتجاهات معلنة وفرز افتراضي حتمي، وحجم صفحة بسقف خادمي. مجهول أو خاطئ يرفض بـ`422` يعدد المسموح، لأن تجاهل تصفية خاطئة صامتًا يعيد قائمة أوسع مما ظن العميل فيبني قرارات على بيانات لم يطلبها. وكل تصفية مدعومة التزام فهرس وأداء: اختبر خطط استعلامها على حجم بيانات واقعي، وارفض تصفيات على حقول غير مفهرسة في جداول ضخمة أو قيّدها بسياقات إدارية. ولا تكشف أسماء أعمدة ولا عمليات مقارنة حرة؛ معلماتك لغة مجال صغيرة مصممة، لا نافذة على قاعدة بياناتك.",
            "الحقول المتناثرة والعد الكلي ميزتان بكلفة خفية: الأولى تعقد التسلسل والتخويل — حقل مطلوب قد يكون ممنوعًا على هذا العميل — والثانية قد تمسح جدولًا مصفى كاملًا لكل طلب قائمة. قدم الحقول المتناثرة بقائمة بيضاء وحد أقصى حيث يثبت احتياج نطاق ضيق، وقدم العد الكلي حيث تحتاجه واجهة أرقام صفحات فعلًا وبكلفة مقاسة مقبولة، أو بدائل موثقة: عد تقريبي، أو عند طلب صريح، أو غياب مع مؤشر تالٍ. القاعدة الجامعة لقوائم الواجهات: كل معلمة وعد أداء واختبار وتوثيق، فلا تضف ميزة قائمة لأنها ممكنة بل لأن عميلًا مقاسًا يحتاجها وكلفتها محسوبة.",
          ],
          en: [
            "Design list parameters as a documented allowlist: enumerated filter fields with validated types and ranges, enumerated sort fields with declared directions and deterministic default sorting, and page size with a server cap. Unknown or wrong input is rejected with 422 listing the allowed, because silently ignoring a wrong filter returns a broader list than the client believed, building decisions on unrequested data. Every supported filter is an index and performance commitment: test its query plans at realistic data volume, and refuse filters on unindexed fields in huge tables or confine them to admin contexts. Never expose column names or free comparison operations; your parameters are a small designed domain language, not a window into your database.",
            "Sparse fieldsets and total counts are features with hidden cost: the first complicates serialization and authorization—a requested field may be forbidden to this client—and the second may scan a whole filtered table per list request. Offer sparse fieldsets with an allowlist and maximum where narrow-bandwidth need is proven, and total counts where a page-number interface truly needs them at measured acceptable cost, or documented alternatives: approximate count, count on explicit request only, or absence with a next cursor. The unifying rule for list APIs: every parameter is a performance, testing, and documentation promise, so add no list feature because it is possible, but because a measured client needs it and its cost is calculated.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// Constrained filtering/sorting with allowlists and strict errors.
const FILTERS = {
  level: ["beginner", "intermediate", "advanced"],
  is_published: ["true", "false"],
};
const SORTS = ["created_at", "-created_at", "title", "-title"];

function parseListQuery(params) {
  const errors = [];
  const filters = {};
  for (const key of Object.keys(params)) {
    if (key === "sort" || key === "limit" || key === "fields") {
      continue;
    }
    if (!FILTERS[key]) {
      errors.push({ field: key, code: "unknown_filter" });
    } else if (!FILTERS[key].includes(params[key])) {
      errors.push({ field: key, code: "invalid_value",
        allowed: FILTERS[key] });
    } else {
      filters[key] = params[key];
    }
  }
  const sort = params.sort || "-created_at";
  if (!SORTS.includes(sort)) {
    errors.push({ field: "sort", code: "invalid_sort",
      allowed: SORTS });
  }
  let limit = Number(params.limit || "20");
  if (!Number.isInteger(limit) || limit < 1) {
    errors.push({ field: "limit", code: "invalid_limit" });
    limit = 20;
  }
  limit = Math.min(limit, 100); // server-enforced cap
  const fields = params.fields
    ? params.fields.split(",") : null;
  return { filters, sort, limit, fields, errors };
}

console.log(parseListQuery(
  { level: "beginner", sort: "-created_at", limit: "500" }));
console.log(parseListQuery(
  { level: "expert", sort: "price; DROP", hack: "1" }));
console.log(parseListQuery(
  { is_published: "true", fields: "slug,title" }));`,
          explanation: {
            ar: "قوائم بيضاء للتصفية والفرز ترفض المجهول والخاطئ بأخطاء موثقة، وسقف خادمي لحجم الصفحة، وحقول متناثرة اختيارية مضبوطة.",
            en: "Filter and sort allowlists reject unknown and wrong input with documented errors, a server cap bounds page size, and sparse fieldsets stay governed and optional.",
          },
          expectedOutput: `{
  filters: { level: 'beginner' },
  sort: '-created_at',
  limit: 100,
  fields: null,
  errors: []
}
{
  filters: {},
  sort: 'price; DROP',
  limit: 20,
  fields: null,
  errors: [
    { field: 'level', code: 'invalid_value', allowed: [Array] },
    { field: 'hack', code: 'unknown_filter' },
    { field: 'sort', code: 'invalid_sort', allowed: [Array] }
  ]
}
{
  filters: { is_published: 'true' },
  sort: '-created_at',
  limit: 20,
  fields: [ 'slug', 'title' ],
  errors: []
}`,
        },
        table: {
          title: {
            ar: "جدول قرار: نمط ترقيم وميزات قوائم",
            en: "Decision table: pagination pattern and list features",
          },
          headers: {
            ar: ["السياق", "الاختيار", "المكسب", "الثمن"],
            en: ["Context", "Choice", "Gain", "Price"],
          },
          rows: [
            {
              cellsAr: [
                "لوحة إدارية صغيرة مستقرة",
                "إزاحة بأرقام صفحات",
                "بساطة وقفز مباشر وعد كلي ميسور",
                "اهتزاز محدود على قوائم حية",
              ],
              cellsEn: [
                "Small stable admin dashboard",
                "Offset with page numbers",
                "Simplicity, direct jumping, affordable totals",
                "Limited wobble on live lists",
              ],
            },
            {
              cellsAr: [
                "خلاصة حية ضخمة وتنقل متتابع",
                "مؤشر غامض",
                "ثبات أمام الإدخال وكلفة ثابتة",
                "لا قفز عشوائي ولا أرقام صفحات",
              ],
              cellsEn: [
                "Huge live feed, sequential navigation",
                "Opaque cursor",
                "Insertion stability, constant cost",
                "No random jumping or page numbers",
              ],
            },
            {
              cellsAr: [
                "عميل ضيق النطاق وتمثيل عريض",
                "حقول متناثرة مقيدة",
                "حجم رد أصغر بطلب العميل",
                "تعقيد تسلسل وتخويل واختبار",
              ],
              cellsEn: [
                "Narrow-bandwidth client, wide representation",
                "Constrained sparse fieldsets",
                "Smaller responses at client request",
                "Serialization, authorization, testing complexity",
              ],
            },
            {
              cellsAr: [
                "واجهة أرقام صفحات حقيقية",
                "عد كلي بكلفة مقاسة",
                "تجربة تنقل مألوفة كاملة",
                "مسح مصفى قد يكون مكلفًا",
              ],
              cellsEn: [
                "True page-number interface",
                "Total count at measured cost",
                "Complete familiar navigation experience",
                "Filtered scan may be expensive",
              ],
            },
            {
              cellsAr: [
                "تنقل لانهائي بلا أرقام",
                "مؤشر تالٍ بلا عد كلي",
                "أداء ثابت وبساطة عقد",
                "لا معرفة بحجم القائمة الكلي",
              ],
              cellsEn: [
                "Infinite scroll without numbers",
                "Next cursor, no total count",
                "Constant performance, contract simplicity",
                "No knowledge of total list size",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: معلمات القائمة سطح هجوم أداء",
            en: "Security: list parameters are a performance attack surface",
          },
          body: {
            ar: "حجم صفحة بلا سقف وتصفية على حقول غير مفهرسة وفرز حر قد يحول طلب قائمة واحدًا إلى مسح جدول كامل. قوائم بيضاء وسقوف خادمية وفهارس مختبرة وحدود معدل هي دفاعك، لا ثقة بحسن نية العميل.",
            en: "Uncapped page size, filtering on unindexed fields, and free sorting can turn one list request into a full table scan. Allowlists, server caps, tested indexes, and rate limits are your defense, not trust in client goodwill.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تغييرات كاسرة داخل الإصدار نفسه",
          en: "Breaking changes inside the same version",
        },
        body: {
          ar: "حذف حقل أو تغيير معناه أو تضييق قبول دون إصدار جديد يكسر عملاء قائمين بصمت ويهدم ثقة العقد. صنّف كل تغيير: كاسر يستحق إصدارًا وانتقالًا، أو آمن بشرط عملاء متسامحين موثقين.",
          en: "Deleting a field, changing its meaning, or narrowing acceptance without a new version silently breaks existing clients and destroys contract trust. Classify every change: breaking, deserving a version and migration, or safe under documented tolerant clients.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إزاحة عميقة على قائمة حية ضخمة",
          en: "Deep offset on a huge live list",
        },
        body: {
          ar: "تكرار عناصر وفقدان أخرى وكلفة عد متزايدة مع العمق أعراض نمط ترقيم خاطئ لسياقه. قوائم حية كبيرة وتنقل متتابع يطلبان مؤشرًا غامضًا وفرزًا حتميًا وسقف صفحة خادميًا.",
          en: "Duplicated and lost items plus counting cost growing with depth are symptoms of the wrong pagination pattern for its context. Huge live lists and sequential navigation demand an opaque cursor, deterministic sorting, and a server page cap.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تصفية وفرز حران يكشفان قاعدة البيانات",
          en: "Free filtering and sorting exposing the database",
        },
        body: {
          ar: "معلمات تقبل أي عمود وأي عملية تحول واجهتك إلى لغة استعلام مكشوفة وهجوم أداء ذاتي وتسريب بنية. قوائم بيضاء بلغة مجال موثقة ورفض صريح للمجهول هي الحد الآمن.",
          en: "Parameters accepting any column and any operation turn your API into an exposed query language, self-inflicted performance attack, and structure leak. Documented domain-language allowlists with explicit unknown rejection are the safe boundary.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة إصدار ثانٍ وانتقال وإهمال",
          en: "A second-version, migration, and deprecation plan",
        },
        prompt: {
          ar: "واجهتك `v1` تحتاج تغييرات: حذف حقل قديم، تغيير تمثيل السعر، إضافة حقول ونقطة نهائية جديدة. صنّف كل تغيير، واكتب خطة إصدار وانتقال وإهمال بمواعيد وإشارات ومراقبة.",
          en: "Your `v1` API needs changes: deleting an old field, changing price representation, adding fields and a new endpoint. Classify each change and write a versioning, migration, and deprecation plan with dates, signals, and monitoring.",
        },
        requirements: {
          ar: [
            "تصنيف كل تغيير كاسرًا أو آمنًا مع تبرير أثره على العملاء.",
            "موضع إصدار مختار ومبرر وموعد إيقاف قديم معلن مبكرًا.",
            "دليل انتقال يعدد كل كسر وبديله وإشارات إهمال في الردود.",
            "مراقبة استعمال القديم بحسب العميل وخطة تواصل مع المتأخرين.",
          ],
          en: [
            "Classify each change breaking or safe, justifying client impact.",
            "Chosen justified version placement and early-announced old shutdown date.",
            "Migration guide listing every break and replacement, with deprecation signals in responses.",
            "Per-client old-usage monitoring and a laggard outreach plan.",
          ],
        },
        hint: {
          ar: "اسأل عن كل تغيير: هل يستطيع عميل قائم متسامح مع المجهول الاستمرار دون تعديل شيفرته؟ إن لا فهو كاسر.",
          en: "Ask of each change: can an existing tolerant-of-unknown client continue without code changes? If not, it is breaking.",
        },
        solution: {
          language: "http",
          code: `# Classification:
# - delete old field          -> BREAKING
# - price float -> minor units -> BREAKING (type + meaning)
# - add response fields       -> safe (tolerant clients)
# - add new endpoint          -> safe
# Decision: ship /api/v2 with both breaking changes together;
# add safe changes to v1 immediately as well.

GET /api/v1/courses/django-basics HTTP/1.1

HTTP/1.1 200 OK
Deprecation: true
Sunset: Sat, 01 Jan 2028 00:00:00 GMT
Link: <https://sanad-academy.example/docs/migrate-v2>; rel="deprecation"

# Plan: announce 6 months ahead, migration guide per break,
# per-client v1 usage dashboard, outreach to top laggards,
# contract tests guarding v1 from v2 leakage until sunset.`,
          explanation: {
            ar: "الكاسر يجمع في إصدار جديد واحد بخطة انتقال وإهمال معلنة، والآمن يصل فورًا للإصدار القائم، فلا يدفع العملاء ثمن تغييرين منفصلين.",
            en: "Breaking changes gather into one new version with announced migration and deprecation plan, safe ones ship immediately to the current version, so clients never pay for two separate breaks.",
          },
        },
      },
      {
        title: {
          ar: "ترقيم مؤشر مع تصفية وفرز حتمي",
          en: "Cursor pagination with filtering and deterministic sorting",
        },
        prompt: {
          ar: "ابنِ قائمة دورات بمؤشر غامض وتصفية مستوى وفرز حتمي بمفتاح ومعرّف، واثبت ثبات التنقل أمام إدخال عناصر جديدة بين الصفحات ورفض مؤشر مشوه وتصفية مجهولة.",
          en: "Build a course list with opaque cursor, level filtering, and deterministic key-plus-id sorting, proving navigation stability against insertions between pages and rejection of malformed cursors and unknown filters.",
        },
        requirements: {
          ar: [
            "مؤشر غامض مرمز يمرره العميل كما وصل دون فك أو بناء.",
            "فرز حتمي بمفتاح فرز ومعرّف كاسر تعادل في كل صفحة.",
            "تصفية قائمة بيضاء ترفض المجهول والخاطئ صراحة.",
            "إثبات لا تكرار ولا فقدان عند إدخال بين الصفحات.",
          ],
          en: [
            "An opaque encoded cursor clients pass back as received, never decoding or constructing.",
            "Deterministic sorting by sort key plus id tiebreaker on every page.",
            "Allowlist filtering explicitly rejecting unknown and wrong input.",
            "Proof of no duplication or loss on insertion between pages.",
          ],
        },
        hint: {
          ar: "ثبّت الموضع بزوج قيمة الفرز والمعرّف معًا، فالتعادل في قيمة الفرز وحده لا يحدد موضعًا وحيدًا.",
          en: "Anchor position by the sort-value and id pair together; sort-value ties alone do not determine a unique position.",
        },
        solution: {
          language: "javascript",
          code: `const LEVELS = ["beginner", "intermediate", "advanced"];

function encodeCursor(item) {
  return Buffer.from(
    JSON.stringify({ created: item.created, id: item.id }),
    "utf8").toString("base64url");
}
function decodeCursor(cursor) {
  const pos = JSON.parse(
    Buffer.from(cursor, "base64url").toString("utf8"));
  if (typeof pos.created !== "number" ||
      typeof pos.id !== "number") {
    throw new Error("malformed cursor");
  }
  return pos;
}

function listCourses(items, query) {
  if (query.level && !LEVELS.includes(query.level)) {
    return { status: 422, error: "unknown level",
      allowed: LEVELS };
  }
  let pos = null;
  if (query.cursor) {
    try { pos = decodeCursor(query.cursor); }
    catch { return { status: 422, error: "malformed cursor" }; }
  }
  const limit = Math.min(query.limit || 2, 100);
  const sorted = items
    .filter((c) => !query.level || c.level === query.level)
    .sort((a, b) => a.created - b.created || a.id - b.id);
  const after = pos
    ? sorted.filter((c) => c.created > pos.created ||
        (c.created === pos.created && c.id > pos.id))
    : sorted;
  const page = after.slice(0, limit);
  return {
    status: 200,
    items: page.map((c) => c.id),
    next_cursor: after.length > limit && page.length
      ? encodeCursor(page[page.length - 1]) : null,
  };
}

let courses = [
  { id: 1, created: 10, level: "beginner" },
  { id: 2, created: 20, level: "beginner" },
  { id: 3, created: 30, level: "advanced" },
  { id: 4, created: 40, level: "beginner" },
];
const p1 = listCourses(courses, { level: "beginner" });
console.log(p1);
courses = [{ id: 0, created: 5, level: "beginner" }, ...courses];
console.log(listCourses(courses,
  { level: "beginner", cursor: p1.next_cursor }));
console.log(listCourses(courses, { level: "expert" }));
console.log(listCourses(courses, { cursor: "not-a-cursor!!" }));`,
          explanation: {
            ar: "المؤشر والفرز الحتمي والتصفية المقيدة معًا يعطون تنقلًا ثابتًا أمام الإدخال ورفضًا صريحًا للمدخلات المشوهة بدل صفحات مضللة صامتة.",
            en: "Cursor, deterministic sorting, and constrained filtering together give insertion-stable navigation and explicit rejection of malformed input instead of silently misleading pages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع الإصدار اختيار موثق مبكر، والأهم تصنيف الكاسر من الآمن وخطة انتقال وإهمال معلنة.",
      "إضافة حقول ونقاط تطور آمن لعملاء متسامحين، وحذف وتغيير معنى كسر يستحق إصدارًا.",
      "المؤشر الغامض لقوائم حية ضخمة بكلفة ثابتة وثبات إدخال، والإزاحة لقوائم صغيرة مستقرة.",
      "تصفية وفرز بقوائم بيضاء موثقة ورفض صريح للمجهول، لا لغة استعلام مكشوفة أبدًا.",
      "حقول متناثرة وعد كلي ميزتان بكلفة محسوبة تقدمان حيث يثبت احتياج مقاس فقط.",
    ],
    takeawaysEn: [
      "Version placement is an early documented choice; classifying breaking versus safe with an announced migration and deprecation plan matters more.",
      "Adding fields and endpoints evolves safely for tolerant clients; deleting and changing meaning breaks and deserves a version.",
      "Opaque cursor for huge live lists at constant cost and insertion stability; offset for small stable lists.",
      "Filtering and sorting by documented allowlists with explicit unknown rejection, never an exposed query language.",
      "Sparse fieldsets and total counts are cost-calculated features offered only where measured need proves itself.",
    ],
    glossary: [
      {
        term: "Breaking Change",
        definition: {
          ar: "تغيير عقد يجبر عملاء قائمين على تعديل شيفرتهم، كحذف حقل أو تغيير معناه.",
          en: "A contract change forcing existing clients to modify code, such as deleting a field or changing its meaning.",
        },
      },
      {
        term: "Deprecation",
        definition: {
          ar: "إعلان مبكر بإهمال إصدار أو ميزة وموعد إيقافها مع دليل انتقال ومراقبة استعمال.",
          en: "Early announcement that a version or feature is deprecated with shutdown date, migration guide, and usage monitoring.",
        },
      },
      {
        term: "Cursor Pagination",
        definition: {
          ar: "ترقيم برمز غامض يثبت موضع آخر عنصر مقروء، ثابت أمام الإدخال وبكلفة قراءة ثابتة.",
          en: "Pagination by an opaque token anchoring the last-read item's position, insertion-stable at constant read cost.",
        },
      },
      {
        term: "Sparse Fieldsets",
        definition: {
          ar: "طلب العميل حقولًا معدودة من التمثيل لتخفيف حجمه، بقائمة بيضاء وحدود موثقة.",
          en: "Client requesting enumerated representation fields to lighten its size, under documented allowlist and limits.",
        },
      },
      {
        term: "Total Count",
        definition: {
          ar: "عدد عناصر القائمة الكلي في بنية الرد، مريح للتنقل وقد يكون مكلفًا في قوائم ضخمة مصفاة.",
          en: "The list's full item count in the response structure, comfortable for navigation and potentially costly on huge filtered lists.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rest-versioning-pagination-filtering-demo.js
// Cursor pagination, constrained filtering, breaking-change check.
// Framework-agnostic: plain Node.js, no dependencies.

function encodeCursor(item) {
  return Buffer.from(
    JSON.stringify({ created: item.created, id: item.id }),
    "utf8").toString("base64url");
}
function decodeCursor(cursor) {
  const pos = JSON.parse(
    Buffer.from(cursor, "base64url").toString("utf8"));
  if (typeof pos.created !== "number" ||
      typeof pos.id !== "number") {
    throw new Error("malformed cursor");
  }
  return pos;
}

const LEVELS = ["beginner", "intermediate", "advanced"];

function listCourses(items, query) {
  if (query.level && !LEVELS.includes(query.level)) {
    return { status: 422, error: "unknown level",
      allowed: LEVELS };
  }
  let pos = null;
  if (query.cursor) {
    try { pos = decodeCursor(query.cursor); }
    catch { return { status: 422, error: "malformed cursor" }; }
  }
  const limit = Math.min(query.limit || 2, 100);
  const sorted = items
    .filter((c) => !query.level || c.level === query.level)
    .sort((a, b) => a.created - b.created || a.id - b.id);
  const after = pos
    ? sorted.filter((c) => c.created > pos.created ||
        (c.created === pos.created && c.id > pos.id))
    : sorted;
  const page = after.slice(0, limit);
  return {
    status: 200,
    items: page.map((c) => c.id),
    next_cursor: after.length > limit && page.length
      ? encodeCursor(page[page.length - 1]) : null,
  };
}

let courses = [
  { id: 1, created: 10, level: "beginner" },
  { id: 2, created: 20, level: "beginner" },
  { id: 3, created: 30, level: "advanced" },
  { id: 4, created: 40, level: "beginner" },
  { id: 5, created: 50, level: "beginner" },
];
const p1 = listCourses(courses, { level: "beginner" });
console.log("page1:", p1.items);
courses = [{ id: 0, created: 5, level: "beginner" }, ...courses];
const p2 = listCourses(courses,
  { level: "beginner", cursor: p1.next_cursor });
console.log("page2 after insert:", p2.items);
const p3 = listCourses(courses,
  { level: "beginner", cursor: p2.next_cursor });
console.log("page3:", p3.items, "next:", p3.next_cursor);
console.log("bad filter:",
  listCourses(courses, { level: "expert" }).status);
console.log("bad cursor:",
  listCourses(courses, { cursor: "junk!!" }).status);

function classifyChange(change) {
  const breaking = ["delete_field", "rename_field",
    "change_type", "change_meaning", "narrow_accepted",
    "make_required"];
  return breaking.includes(change)
    ? change + ": BREAKING, new version"
    : change + ": safe in-version evolution";
}
for (const change of ["add_field", "delete_field",
    "add_endpoint", "change_meaning", "widen_accepted"]) {
  console.log(classifyChange(change));
}`,
    quiz: [
      {
        questionAr:
          "عميل يتصفح قائمة حية بالإزاحة فيرى عنصرًا مكررًا ويفقد آخر كلما نُشر جديد بين الصفحات. ما الحل التصميمي؟",
        questionEn:
          "A client browsing a live list by offset sees duplicated items and loses others whenever new items publish between pages. What is the design solution?",
        optionsAr: [
          "زيادة حجم الصفحة حتى تقل الصفحات",
          "إعادة تحميل القائمة كاملة في كل طلب",
          "منع النشر أثناء تصفح العملاء",
          "ترقيم مؤشر غامض يثبت الموضع بقيمة فرز ومعرّف آخر عنصر، مع فرز حتمي",
        ],
        optionsEn: [
          "Increase page size so pages are fewer",
          "Reload the whole list on every request",
          "Forbid publishing while clients browse",
          "Opaque cursor pagination anchoring position by sort value and last item id, with deterministic sorting",
        ],
        answer: 3,
        explanationAr:
          "اهتزاز الإزاحة أمام الإدخال بنيوي لا يصلحه حجم صفحة؛ المؤشر يثبت الموضع بقيم العناصر نفسها لا بأرقام موضعية متزحزحة.",
        explanationEn:
          "Offset wobble against insertion is structural and page size does not fix it; cursor anchors position by item values themselves, not shifting positional numbers.",
      },
      {
        questionAr:
          "أي تغيير يستطيع الوصول داخل `v1` نفسه دون كسر عملاء متسامحين مع المجهول، وأيها يستحق `v2`؟",
        questionEn:
          "Which change can ship inside `v1` itself without breaking unknown-tolerant clients, and which deserves `v2`?",
        optionsAr: [
          "حذف حقل قديم داخل `v1`، وإضافة حقل جديد في `v2`",
          "كل تغيير يستحق إصدارًا جديدًا دائمًا",
          "إضافة حقل رد جديد داخل `v1`، وحذف حقل أو تغيير معناه في `v2` بخطة انتقال",
          "لا تغيير يستحق إصدارًا إن وثق جيدًا",
        ],
        optionsEn: [
          "Deleting an old field inside v1, adding a new field in v2",
          "Every change always deserves a new version",
          "Adding a new response field inside v1; deleting a field or changing its meaning in v2 with a migration plan",
          "No change deserves a version if well documented",
        ],
        answer: 2,
        explanationAr:
          "الإضافة آمنة لمتسامحين مع المجهول، والحذف وتغيير المعنى كاسران يجبران العملاء على تعديل شيفرتهم فيستحقان إصدارًا وانتقالًا.",
        explanationEn:
          "Addition is safe for unknown-tolerant clients; deletion and meaning change break by forcing client code changes, deserving a version and migration.",
      },
      {
        questionAr:
          "عميل يرسل تصفية على حقل غير موثق فيتجاهلها الخادم صامتًا ويعيد قائمة أوسع، فيبني العميل قرارًا خاطئًا. ما السلوك الصحيح؟",
        questionEn:
          "A client sends filtering on an undocumented field; the server silently ignores it and returns a broader list, so the client decides wrongly. What is correct behavior?",
        optionsAr: [
          "التجاهل الصامت مرونة محمودة",
          "رفض `422` يعدد حقول التصفية والفرز المسموحة، لأن التجاهل الصامت يضلل العميل عن بياناته",
          "قبول أي حقل تصفية يطلبه العميل",
          "تحويل الطلب إلى قائمة فارغة",
        ],
        optionsEn: [
          "Silent ignoring is commendable flexibility",
          "Reject with 422 listing allowed filter and sort fields, because silent ignoring misleads clients about their data",
          "Accept any filter field clients request",
          "Convert the request to an empty list",
        ],
        answer: 1,
        explanationAr:
          "قوائم بيضاء موثقة ورفض صريح يحميان العميل من بيانات أوسع مما طلب، والأداء من تصفيات غير مفهرسة، والبنية من الانكشاف.",
        explanationEn:
          "Documented allowlists and explicit rejection protect clients from broader-than-requested data, performance from unindexed filters, and structure from exposure.",
      },
      {
        questionAr:
          "قائمة ضخمة مصفاة يطلب كل عميل عدها الكلي في كل طلب فيبطأ الخادم بمسح متكرر، والتنقل متتابع بلا أرقام صفحات. ما القرار الناضج؟",
        questionEn:
          "Every client requests the total count of a huge filtered list on every request, slowing the server with repeated scans, and navigation is sequential without page numbers. What is the mature decision?",
        optionsAr: [
          "الاستغناء عن العد الكلي مع مؤشر تالٍ، أو عد تقريبي أو عند طلب صريح موثق بكلفة مقاسة",
          "إبقاء العد الكلي دائمًا لأن العملاء اعتادوه",
          "تخزين العد إلى الأبد دون تحديث",
          "منع التصفية على القائمة",
        ],
        optionsEn: [
          "Forgo total count with a next cursor, or approximate/on-explicit-request count documented at measured cost",
          "Keep total count always because clients are used to it",
          "Cache the count forever without updating",
          "Forbid filtering on the list",
        ],
        answer: 0,
        explanationAr:
          "العد الكلي ميزة بكلفة مسح لا تخدم تنقلًا متتابعًا بلا أرقام؛ بدائل موثقة تحفظ الأداء دون حرمان من يحتاجه فعلًا.",
        explanationEn:
          "Total count is a scan-cost feature serving no sequential numberless navigation; documented alternatives preserve performance without denying whoever truly needs it.",
      },
    ],
  },
];
