import type { CourseLesson } from "@/data/course-types";

export const androidKotlinUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "compose-layout-material3-theming",
    titleAr: "تخطيط Compose وMaterial 3 والسمات (Layout, Material 3 & Theming)",
    titleEn: "Compose layout, Material 3, and theming",
    summaryAr:
      "شاشة جميلة قابلة للتكيف تبدأ بفهم قيود التخطيط (Constraints): الأب يقيس الابن بحدود، والابن يختار حجمه، والأب يضعه. هذا الدرس يبني Row وColumn وBox والمعدّلات (Modifiers) بترتيبها المؤثر، وسقالة الشاشة Scaffold، وسمات Material 3 بألوان ديناميكية ووضع ليلي، وموارد النصوص والأبعاد بدل قيم مبعثرة في الشيفرة.",
    summaryEn:
      "A beautiful adaptive screen starts with layout constraints: the parent measures the child with bounds, the child chooses its size, the parent places it. This lesson builds Row, Column, Box, and order-sensitive modifiers, the Scaffold screen structure, Material 3 theming with dynamic color and dark mode, and string/dimension resources instead of scattered literals.",
    duration: "85 دقيقة",
    source: "https://developer.android.com/jetpack/compose/layouts/basics",
    prerequisitesAr: [
      "الدروس السابقة حتى حالة Compose وإعادة التركيب.",
      "فكرة مكوّن عديم الحالة مرفوع الحالة.",
    ],
    prerequisitesEn: [
      "Previous lessons through Compose state and recomposition.",
      "The stateless hoisted-state component idea.",
    ],
    objectivesAr: [
      "شرح مرور القياس أحادي الاتجاه: قيود تنزل وحجم يصعد وموضع يُفرض.",
      "بناء تخطيطات Row وColumn وBox بأوزان ومحاذاة ومسافات صحيحة.",
      "استخدام المعدّلات بترتيب مقصود وفهم أثر الترتيب في الحشو والخلفية والنقر.",
      "تطبيق سمة Material 3: ألوان وطباعة وأشكال ووضع ليلي ولون ديناميكي.",
      "إخراج النصوص والأبعاد لموارد تدعم الترجمة والسمات.",
    ],
    objectivesEn: [
      "Explain single-pass measurement: constraints down, size up, placement imposed.",
      "Build Row, Column, and Box layouts with weights, alignment, and correct spacing.",
      "Use modifiers in deliberate order, understanding effects on padding, background, and click.",
      "Apply a Material 3 theme: color, typography, shapes, dark mode, and dynamic color.",
      "Externalize strings and dimensions to resources supporting translation and themes.",
    ],
    explanationAr: [
      "تخطيط Compose مرور واحد: الأب يمرر قيودًا (Constraints) بأدنى وأقصى عرض وارتفاع، والابن يقيس نفسه داخلها ويبلّغ حجمه، والأب يضعه في موضعه. لا قياس مزدوج ولا مفاجآت؛ من يفهم القيود يفسر لماذا عنصر يتمدد أو ينكمش أو يفيض. المعدّلات (Modifiers) سلسلة تعليمات قياس ورسم وتفاعل تُطبق بترتيب كتابتها: حشو قبل خلفية غير خلفية قبل حشو، ونقر قبل حشو يوسّع منطقة اللمس.",
      "لبنات التخطيط ثلاث: Column عمودي وRow أفقي وBox تراكبي، مع وزن (Weight) يوزع المساحة المتبقية بنسب، ومحاذاة وترتيب يضبطان الفراغ. Scaffold هيكل شاشة Material جاهز بشريط علوي وزر عائم ومحتوى بحشو آمن من الحواف. التخطيطات المتخصصة كالقوائم الكسولة والشبكات تأتي في درس القوائم، والتكيف مع أحجام الشاشات في درس الإتاحة والتكيف.",
      "Material 3 نظام تصميم بأدوار لونية دلالية (Primary وSurface وOnSurface) لا ألوان خام مبعثرة: مكوّنات تقرأ أدوار السمة فتنقلب تلقائيًا بين فاتح وليلي، واللون الديناميكي يشتق سمة من خلفية جهاز المستخدم في أندرويد 12+. الطباعة (Typography) والأشكال (Shapes) جزء من السمة أيضًا؛ تغيير هوية التطبيق يصبح تعديل سمة واحدة لا مطاردة قيم في مئات المكونات.",
      "الموارد (Resources) فصل المحتوى عن الشيفرة: نصوص في strings.xml تترجم وتُجمع، وأبعاد وألوان سمات تُبدل، وصور بكثافات شاشة متعددة. في Compose تقرأ الموارد بـstringResource وpainterResource. قاعدة عملية: لا نص واجهة خام في مكوّن إنتاجي، ولا لون خام خارج ملف السمة، ولا رقم سحري بلا اسم يشرح قصده.",
    ],
    explanationEn: [
      "Compose layout is a single pass: the parent passes constraints with min/max width and height, the child measures itself within them and reports size, the parent places it. No double measurement, no surprises; understanding constraints explains why an element stretches, shrinks, or overflows. Modifiers are a chain of measure/draw/interaction instructions applied in written order: padding before background differs from background before padding, and clickable before padding enlarges the touch area.",
      "Layout building blocks are three: Column vertical, Row horizontal, Box stacking, with weight distributing remaining space by proportion, and alignment/arrangement controlling gaps. Scaffold is a ready Material screen structure with top bar, floating button, and content padded safely from edges. Specialized layouts like lazy lists and grids come in the lists lesson; screen-size adaptation in the accessibility/adaptive lesson.",
      "Material 3 is a design system with semantic color roles (Primary, Surface, OnSurface), not scattered raw colors: components read theme roles and flip automatically between light and dark, and dynamic color derives a theme from the user's wallpaper on Android 12+. Typography and shapes are part of the theme too; changing app identity becomes editing one theme, not hunting values across hundreds of components.",
      "Resources separate content from code: strings in strings.xml translate and pluralize, dimensions and theme colors swap, images ship in multiple densities. In Compose you read resources with stringResource and painterResource. Practical rule: no raw UI text in a production component, no raw color outside the theme file, no magic number without a name explaining its intent.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل القيود والسمات، هذه بطاقة بسيطة: عمود فيه عنوان ووصف وزر. شغّلها وبدّل ترتيب الحشو والخلفية ولاحظ الفرق.",
          ],
          en: [
            "Before constraints and themes, here is a simple card: a column with title, description, and button. Run it, swap padding/background order, and observe the difference.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun LessonCard() {\n    Card(Modifier.fillMaxWidth().padding(16.dp)) {\n        Column(Modifier.padding(16.dp)) {\n            Text("درس Compose", style = MaterialTheme.typography.titleLarge)\n            Text("تخطيط وسمات Material 3")\n            Button(onClick = {}) { Text("ابدأ") }\n        }\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `Card(Modifier.fillMaxWidth().padding(16.dp))` بطاقة بعرض كامل وحشو خارجي 16dp حولها. (2) `Column(Modifier.padding(16.dp))` عمود يرتب أبناءه عموديًا بحشو داخلي. (3) `Text(..., style = titleLarge)` عنوان بنمط طباعة السمة لا حجم خام. (4) `Text` الثاني وصف بلون ونمط افتراضيين من السمة. (5) `Button` زر Material بلون دور Primary من السمة تلقائيًا. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `Card(Modifier.fillMaxWidth().padding(16.dp))` is a full-width card with 16dp outer padding. (2) `Column(Modifier.padding(16.dp))` stacks children vertically with inner padding. (3) `Text(..., style = titleLarge)` is a title in theme typography, not a raw size. (4) The second `Text` is a description in default theme color/style. (5) `Button` is a Material button in the theme Primary role automatically. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "بطاقة بعرض الشاشة فيها عنوان ووصف وزر ابدأ",
        },
      },
      {
        title: {
          ar: "القيود والأوزان والمعدّلات بترتيبها",
          en: "Constraints, weights, and modifier order",
        },
        paragraphs: {
          ar: [
            "الوزن في Row أو Column يوزع المساحة المتبقية بعد قياس غير الموزونين؛ عنصر بوزن 1 وآخر بوزن 2 يقتسمان الباقي ثلثًا وثلثين. fillMaxWidth يجعل العنصر يأخذ أقصى عرض متاح، وwrapContent يأخذ حاجته فقط، وsize يفرض حجمًا قد يتعارض مع قيود الأب فيُقيّد بها. فهم هذا يمنع فيض النصوص واختفاء الأزرار خارج الشاشة.",
            "ترتيب المعدّلات معنى: padding ثم background يلوّن داخل الحشو، وbackground ثم padding يلوّن حتى الحافة مع حشو شفاف فوقه؛ clickable ثم padding يجعل الحشو قابلًا للنقر، وعكسه يضيّق منطقة اللمس. اكتب المعدّلات كجملة مقصودة من الخارج إلى الداخل وراجعها عند أي مظهر غريب قبل لوم المكوّن.",
          ],
          en: [
            "Weight in Row or Column distributes remaining space after measuring unweighted children; weight 1 and weight 2 split the remainder in thirds. fillMaxWidth takes maximum available width, wrapContent takes only its need, and size imposes a size that parent constraints may clamp. Understanding this prevents text overflow and buttons vanishing off-screen.",
            "Modifier order is meaning: padding then background colors inside the padding; background then padding colors to the edge with transparent padding above; clickable then padding makes padding tappable, the reverse narrows the touch area. Write modifiers as a deliberate sentence from outside in, and review them at any strange appearance before blaming the component.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun ScoreBar(done: Int, total: Int) {\n    Row(Modifier.fillMaxWidth().padding(16.dp)) {\n        Text("تقدمك", Modifier.weight(1f))\n        Text("$done / $total")\n    }\n}',
          explanation: {
            ar: "النص الأول بوزن يأخذ كل المساحة المتبقية فيدفع العداد للحافة المقابلة، دون حسابات عرض يدوية تنكسر مع الترجمة وRTL.",
            en: "The weighted first text takes all remaining space, pushing the counter to the opposite edge, without manual width math breaking under translation and RTL.",
          },
          expectedOutput: "صف فيه «تقدمك» بجهة والعداد بالجهة المقابلة",
        },
        table: {
          title: {
            ar: "قرار: أداة تخطيط بحسب الحاجة",
            en: "Decision: layout tool by need",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "ملاحظة"],
            en: ["Need", "Tool", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب عمودي/أفقي",
                "Column / Row",
                "أوزان للمساحة المتبقية",
              ],
              cellsEn: [
                "Vertical/horizontal order",
                "Column / Row",
                "Weights for remaining space",
              ],
            },
            {
              cellsAr: ["تراكب عناصر", "Box", "شارة فوق صورة مثلًا"],
              cellsEn: [
                "Stacking elements",
                "Box",
                "A badge over an image, say",
              ],
            },
            {
              cellsAr: [
                "هيكل شاشة Material",
                "Scaffold",
                "شريط علوي وزر عائم وحشو حواف",
              ],
              cellsEn: [
                "Material screen structure",
                "Scaffold",
                "Top bar, floating button, edge padding",
              ],
            },
            {
              cellsAr: ["قائمة طويلة", "LazyColumn", "درس القوائم التالي"],
              cellsEn: ["Long list", "LazyColumn", "Next lists lesson"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: dp للنصوص؟ لا، sp للنص وdp للتخطيط",
            en: "Tip: sp for text, dp for layout",
          },
          body: {
            ar: "وحدة sp تحترم تكبير خط المستخدم في إعدادات الإتاحة، وdp كثافة الشاشة فقط؛ خلطهما يضر ضعاف البصر.",
            en: "sp respects the user's font scaling in accessibility settings; dp only screen density. Mixing them harms low-vision users.",
          },
        },
      },
      {
        title: {
          ar: "سمة Material 3: أدوار لا ألوان خام",
          en: "Material 3 theme: roles, not raw colors",
        },
        paragraphs: {
          ar: [
            "سمة التطبيق تعرّف مخطط ألوان فاتحًا وليليًا وطباعة وأشكالًا مرة واحدة في Theme.kt، والمكونات تقرأ MaterialTheme.colorScheme وtypography. اللون الديناميكي في أندرويد 12+ يشتق مخططًا من خلفية المستخدم مع احترام هويتك عند غيابه بمخططك الاحتياطي. الوضع الليلي ليس قلب ألوان يدويًا بل مخطط أدوار مصمم للتباين والقراءة.",
            "اختبر سمتك بمعاينات فاتحة وليلية وخط كبير وRTL منذ أول شاشة؛ مشكلات التباين والفيض أرخص ما تكون في المعاينة. ولا تضع لونًا خامًا في مكوّن: إن احتجت لونًا جديدًا فهو دور سمة جديد أو امتداد موثق، حتى يبقى تغيير الهوية عملية واحدة.",
          ],
          en: [
            "The app theme defines light/dark color schemes, typography, and shapes once in Theme.kt; components read MaterialTheme.colorScheme and typography. Dynamic color on Android 12+ derives a scheme from user wallpaper, with your fallback scheme preserving identity where unavailable. Dark mode is not manual color inversion but a role scheme designed for contrast and readability.",
            "Test your theme with light/dark, large-font, and RTL previews from the first screen; contrast and overflow problems are cheapest in preview. Never put a raw color in a component: a needed new color is a new theme role or documented extension, keeping identity change a single operation.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "@Composable\nfun AppTheme(dark: Boolean, content: @Composable () -> Unit) {\n    val scheme = if (dark) darkColorScheme() else lightColorScheme()\n    MaterialTheme(colorScheme = scheme, content = content)\n}",
          explanation: {
            ar: "سمة واحدة تبدّل مخطط الأدوار كله بين فاتح وليلي؛ كل مكوّن يقرأ الأدوار ينقلب تلقائيًا دون لمس شيفرته.",
            en: "One theme swaps the whole role scheme between light and dark; every component reading roles flips automatically without touching its code.",
          },
          expectedOutput: "التطبيق كله بوضع ليلي متماسك بتبديل قيمة واحدة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تباين ضعيف يفشل الإتاحة",
            en: "Warning: weak contrast fails accessibility",
          },
          body: {
            ar: "نص فاتح على خلفية فاتحة في وضع ليلي منسي خطأ شائع؛ اختبر الأدوار المزدوجة OnSurface فوق Surface دائمًا.",
            en: "Light text on a light background in a forgotten dark mode is common; always test paired roles like OnSurface over Surface.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ألوان وأحجام خام مبعثرة في المكونات",
          en: "Mistake: raw colors and sizes scattered in components",
        },
        body: {
          ar: "تغيير الهوية أو الوضع الليلي يصبح مطاردة؛ الأدوار والطباعة من السمة وحدها.",
          en: "Identity or dark-mode change becomes a hunt; roles and typography from the theme only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب معدّلات بلا قصد",
          en: "Mistake: modifier order without intent",
        },
        body: {
          ar: "حشو وخلفية ونقر بترتيب عشوائي ينتج مظهرًا ومنطقة لمس غير مقصودين؛ اقرأ السلسلة من الخارج للداخل.",
          en: "Padding, background, and click in random order produce unintended appearance and touch area; read the chain outside-in.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أبعاد ثابتة تنكسر مع خط كبير أو ترجمة",
          en: "Mistake: fixed dimensions breaking with large font or translation",
        },
        body: {
          ar: "نص عربي أطول وخط مكبر يفيضان حاويات صلبة؛ أوزان ومرونة واختبار معاينة بخط كبير وRTL.",
          en: "Longer Arabic text and scaled fonts overflow rigid containers; weights, flexibility, and large-font RTL preview testing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة درس بسمة كاملة",
          en: "Exercise: lesson card with full theme",
        },
        prompt: {
          ar: "ابنِ بطاقة درس بعنوان ووصف وشريط تقدم وزر، بأدوار سمة فقط، ومعاينة فاتحة وليلية.",
          en: "Build a lesson card with title, description, progress bar, and button using theme roles only, with light and dark previews.",
        },
        requirements: {
          ar: [
            "لا لون خام واحد في المكوّن.",
            "المعاينتان مقروءتان بتباين سليم.",
          ],
          en: [
            "Not one raw color in the component.",
            "Both previews readable with sound contrast.",
          ],
        },
        hint: {
          ar: "MaterialTheme.colorScheme وtypography مصدر كل مظهر.",
          en: "MaterialTheme.colorScheme and typography source all appearance.",
        },
        solution: {
          language: "kotlin",
          code: '@Composable\nfun ThemedCard() {\n    Card(colors = CardDefaults.cardColors(\n        containerColor = MaterialTheme.colorScheme.surfaceVariant)) {\n        Column(Modifier.padding(16.dp)) {\n            Text("درس اليوم", style = MaterialTheme.typography.titleMedium,\n                color = MaterialTheme.colorScheme.onSurfaceVariant)\n            LinearProgressIndicator(progress = { 0.6f })\n        }\n    }\n}',
          explanation: {
            ar: "أدوار سطح ونص مزدوجة تضمن تباينًا في الوضعين.",
            en: "Paired surface/text roles guarantee contrast in both modes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صف إعدادات بأوزان وRTL",
          en: "Exercise: settings row with weights and RTL",
        },
        prompt: {
          ar: "ابنِ صف إعدادات بأيقونة ونص ومفتاح، واختبره باتجاه RTL ونص عربي طويل دون فيض.",
          en: "Build a settings row with icon, text, and switch; test in RTL with long Arabic text without overflow.",
        },
        requirements: {
          ar: [
            "النص يأخذ المساحة المتبقية بوزن.",
            "لا فيض ولا انعكاس خاطئ في RTL.",
          ],
          en: [
            "Text takes remaining space by weight.",
            "No overflow or wrong mirroring in RTL.",
          ],
        },
        hint: {
          ar: "Row مع weight للنص ومحاذاة عمودية في المنتصف.",
          en: "Row with weight for text and center vertical alignment.",
        },
        solution: {
          language: "kotlin",
          code: "@Composable\nfun SettingLine(title: String, checked: Boolean, onChange: (Boolean) -> Unit) {\n    Row(Modifier.fillMaxWidth().padding(16.dp),\n        verticalAlignment = Alignment.CenterVertically) {\n        Text(title, Modifier.weight(1f))\n        Switch(checked, onChange)\n    }\n}",
          explanation: {
            ar: "الوزن يدفع المفتاح للحافة، وCompose يعكس الاتجاه تلقائيًا في RTL.",
            en: "Weight pushes the switch to the edge; Compose mirrors automatically in RTL.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قيود تنزل وحجم يصعد وموضع يُفرض: مرور قياس واحد بلا مفاجآت.",
      "Row وColumn وBox بأوزان ومحاذاة، وScaffold هيكل شاشة Material.",
      "ترتيب المعدّلات معنى في الحشو والخلفية ومنطقة النقر.",
      "Material 3 أدوار دلالية تنقلب فاتحًا وليليًا ولونًا ديناميكيًا من سمة واحدة.",
      "لا نص أو لون خام في مكوّن إنتاجي؛ الموارد والسمة مصدرهما.",
    ],
    takeawaysEn: [
      "Constraints down, size up, placement imposed: one measurement pass, no surprises.",
      "Row, Column, Box with weights and alignment; Scaffold is the Material screen structure.",
      "Modifier order is meaning for padding, background, and touch area.",
      "Material 3 semantic roles flip light/dark/dynamic from one theme.",
      "No raw text or color in production components; resources and theme source them.",
    ],
    glossary: [
      {
        term: "القيود (Constraints)",
        definition: {
          ar: "حدود أدنى وأقصى حجم يفرضها الأب على الابن.",
          en: "Min/max size bounds a parent imposes on a child.",
        },
      },
      {
        term: "المعدّل (Modifier)",
        definition: {
          ar: "سلسلة تعليمات قياس ورسم وتفاعل بترتيب مؤثر.",
          en: "A chain of measure/draw/interaction instructions with meaningful order.",
        },
      },
      {
        term: "الوزن (Weight)",
        definition: {
          ar: "نسبة اقتسام المساحة المتبقية في صف أو عمود.",
          en: "Proportion for splitting remaining space in a row or column.",
        },
      },
      {
        term: "الدور اللوني (Color Role)",
        definition: {
          ar: "لون دلالي كPrimary يتبدل مع السمة والوضع.",
          en: "A semantic color like Primary swapping with theme and mode.",
        },
      },
      {
        term: "اللون الديناميكي (Dynamic Color)",
        definition: {
          ar: "مخطط مشتق من خلفية جهاز المستخدم.",
          en: "A scheme derived from the user's device wallpaper.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '@Composable\nfun ScoreBar(done: Int, total: Int) {\n    Row(Modifier.fillMaxWidth().padding(16.dp)) {\n        Text("تقدمك", Modifier.weight(1f))\n        Text("$done / $total")\n    }\n}',
    quiz: [
      {
        questionAr: "خلفية البطاقة لا تغطي منطقة الحشو كما توقعت. سبب أرجح؟",
        questionEn:
          "Card background does not cover the padding area as expected. Likeliest cause?",
        optionsAr: [
          "ترتيب المعدّلات: الحشو قبل الخلفية يلوّن الداخل فقط",
          "البطاقة معطلة في Material 3",
          "اللون يحتاج إذنًا خاصًا",
          "الشاشة لا تدعم الخلفيات",
        ],
        optionsEn: [
          "Modifier order: padding before background colors only the inside",
          "The card is broken in Material 3",
          "Color needs a special permission",
          "The screen does not support backgrounds",
        ],
        answer: 0,
        explanationAr: "المعدّلات تُطبق بترتيب كتابتها من الخارج للداخل.",
        explanationEn: "Modifiers apply in written order, outside-in.",
      },
      {
        questionAr: "نص طويل يفيض ويدفع الزر خارج الشاشة في صف. إصلاح تخطيطي؟",
        questionEn:
          "Long text overflows and pushes the button off-screen in a row. Layout fix?",
        optionsAr: [
          "تصغير خط كل الشاشات قسرًا",
          "وزن للنص ليأخذ المساحة المتبقية مع قص أو التفاف مدروس",
          "حذف الزر من التصميم",
          "عرض ثابت أكبر من الشاشة",
        ],
        optionsEn: [
          "Force-shrink all screen fonts",
          "Weight for the text to take remaining space with considered truncation or wrapping",
          "Delete the button from the design",
          "A fixed width larger than the screen",
        ],
        answer: 1,
        explanationAr: "الوزن يقسم الباقي ويمنع الفيض مع ترجمة وخط كبير.",
        explanationEn:
          "Weight splits the remainder and prevents overflow with translation and large font.",
      },
      {
        questionAr: "الوضع الليلي كسر تباين شاشات كثيرة بألوان خام. علاج جذري؟",
        questionEn:
          "Dark mode broke contrast on many screens with raw colors. Root cure?",
        optionsAr: [
          "إلغاء الوضع الليلي نهائيًا",
          "تفتيح كل الألوان يدويًا شاشة شاشة",
          "أدوار سمة دلالية مزدوجة بدل ألوان خام في المكونات",
          "نص أسود دائمًا على كل خلفية",
        ],
        optionsEn: [
          "Abolish dark mode entirely",
          "Manually lighten every color screen by screen",
          "Paired semantic theme roles instead of raw colors in components",
          "Always black text on every background",
        ],
        answer: 2,
        explanationAr: "الأدوار تنقلب مصممة للتباين في الوضعين.",
        explanationEn: "Roles flip designed for contrast in both modes.",
      },
      {
        questionAr: "حجم خط المستخدم مكبر في الإعدادات ونصك لا يكبر. سبب؟",
        questionEn:
          "User font size is enlarged in settings and your text does not grow. Cause?",
        optionsAr: [
          "الهاتف يمنع تكبير خط التطبيقات",
          "Compose لا يدعم خطوطًا كبيرة",
          "السمة تلغي إعدادات الإتاحة",
          "استخدمت dp للنص بدل sp التي تحترم تكبير الخط",
        ],
        optionsEn: [
          "The phone blocks app font scaling",
          "Compose does not support large fonts",
          "The theme cancels accessibility settings",
          "You used dp for text instead of sp, which respects font scaling",
        ],
        answer: 3,
        explanationAr: "sp للنص وdp للتخطيط قاعدة إتاحة أساسية.",
        explanationEn:
          "sp for text, dp for layout is a basic accessibility rule.",
      },
    ],
  },
  {
    slug: "compose-lists-forms-input",
    titleAr: "القوائم والنماذج والإدخال في Compose (Lists, Forms & Input)",
    titleEn: "Lists, forms, and input in Compose",
    summaryAr:
      "أغلب شاشات التطبيقات قوائم ونماذج: LazyColumn بقوائم كسولة ومفاتيح مستقرة، وحقول إدخال مضبوطة بتحقق فوري، ولوحة مفاتيح بأنواع إدخال صحيحة، وحالات فارغة وتحميل وخطأ مصممة لا منسية. هذا الدرس يبني شاشة قائمة ونموذجًا بمعايير إنتاج: تمرير سلس، أخطاء واضحة، وإتاحة كاملة.",
    summaryEn:
      "Most app screens are lists and forms: LazyColumn with stable keys, controlled input fields with instant validation, correct keyboard types, and designed empty/loading/error states. This lesson builds a list screen and form to production standards: smooth scrolling, clear errors, and full accessibility.",
    duration: "90 دقيقة",
    source: "https://developer.android.com/jetpack/compose/lists",
    prerequisitesAr: [
      "الدروس السابقة حتى تخطيط Compose والسمات.",
      "حالة مرفوعة وتدفق بيانات أحادي الاتجاه.",
    ],
    prerequisitesEn: [
      "Previous lessons through Compose layout and theming.",
      "Hoisted state and unidirectional data flow.",
    ],
    objectivesAr: [
      "بناء LazyColumn وLazyRow وشبكات بمفاتيح عناصر مستقرة وحالات محتوى.",
      "التمييز بين قائمة كسولة وColumn قابل للتمرير ومتى ينهار الأداء.",
      "بناء نموذج مضبوط بتحقق فوري ورسائل خطأ مرتبطة بالحقول.",
      "ضبط لوحة المفاتيح: نوع إدخال وإجراء IME وتركيز وتنقل بين الحقول.",
      "تصميم حالات فارغة وتحميل وخطأ وإعادة محاولة كجزء من الشاشة.",
    ],
    objectivesEn: [
      "Build LazyColumn, LazyRow, and grids with stable item keys and content types.",
      "Distinguish lazy lists from scrollable Column and when performance collapses.",
      "Build a controlled form with instant validation and field-linked error messages.",
      "Configure the keyboard: input type, IME action, focus, and field traversal.",
      "Design empty, loading, error, and retry states as part of the screen.",
    ],
    explanationAr: [
      "القائمة الكسولة (LazyColumn) تركّب العناصر المرئية فقط وتعيد استخدامها عند التمرير، بينما Column قابل للتمرير يركّب كل عنصر دفعة واحدة فينهار مع آلاف العناصر ذاكرة وزمن بدء. مفاتيح العناصر (Keys) بهوية مستقرة كمعرف قاعدة البيانات تجعل Compose يتتبع العنصر عند الإضافة والحذف وإعادة الترتيب فيحفظ حالته وحركته، بينما مفتاح المؤشر يخلط الحالات عند حذف عنصر أوسط.",
      "حالة التمرير (LazyListState) تتيح التمرير البرمجي لعنصر وحفظ الموضع عبر إعادة الإنشاء، وأنواع المحتوى (Content Types) تساعد إعادة الاستخدام عند تنوع الصفوف. ترقيم الصفحات (Paging) يجلب البيانات دفعات عند الاقتراب من النهاية بدل تحميل كل شيء، وهو ما ستوصله ببيانات الشبكة والقاعدة في الوحدة التالية.",
      "النموذج المضبوط: كل حقل قيمة وحدث من مالك حالة، وتحقق يعمل عند الكتابة أو فقدان التركيز أو الإرسال بحسب حساسية الخطأ، ورسالة خطأ مرتبطة بالحقل نصيًا وبصريًا لا لونًا فقط. أنواع لوحة المفاتيح (بريد، رقم، كلمة مرور) وإجراءات IME (التالي، إرسال) وترتيب التركيز تفاصيل صغيرة تصنع فرق إكمال النموذج أو هجره.",
      "حالات الشاشة غير السعيدة جزء من التصميم لا استثناء: قائمة فارغة برسالة وإجراء، تحميل بهيكل عظمي أو مؤشر، خطأ بسبب وإعادة محاولة، وبيانات قديمة مع تنبيه تحديث. من يصمم النجاح فقط يترك المستخدم أمام فراغ محيّر عند أول شبكة بطيئة.",
    ],
    explanationEn: [
      "LazyColumn composes only visible items and reuses them while scrolling, while a scrollable Column composes every item at once and collapses with thousands of items in memory and startup time. Item keys with stable identity like a database ID let Compose track an item across insertion, deletion, and reordering, preserving its state and animation, while index keys scramble states when a middle item is deleted.",
      "LazyListState enables programmatic scrolling to an item and saving position across recreation; content types help reuse with varied rows. Paging fetches data in batches near the end instead of loading everything, which you will connect to network and database data in the next unit.",
      "A controlled form: each field has value and event from a state owner; validation runs on typing, focus loss, or submit according to error sensitivity; error messages link to fields textually and visually, not by color alone. Keyboard types (email, number, password), IME actions (next, send), and focus order are small details deciding form completion or abandonment.",
      "Unhappy screen states are part of design, not exceptions: empty list with message and action, loading with skeleton or indicator, error with cause and retry, stale data with refresh notice. Designing success only leaves users before a confusing blank at the first slow network.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل التفاصيل، هذه قائمة دروس بسيطة بثلاثة عناصر ومفاتيح مستقرة. أضف عناصر كثيرة ومرّر بسلاسة.",
          ],
          en: [
            "Before details, here is a simple lesson list with three items and stable keys. Add many items and scroll smoothly.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "@Composable\nfun LessonList(lessons: List<LessonUi>) {\n    LazyColumn {\n        items(lessons, key = { it.id }) { lesson ->\n            Text(lesson.title, Modifier.padding(16.dp))\n        }\n    }\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `LazyColumn` قائمة كسولة تركّب المرئي فقط مهما طالت البيانات. (2) `items(lessons, key = { it.id })` كل عنصر بهوية معرفه المستقر لا موضعه. (3) `lesson ->` لامبدا تستقبل عنصرًا واحدًا لترسم صفه. (4) `Text(lesson.title, Modifier.padding(16.dp))` صف بسيط بحشو مريح للمس. (5) أضف ألف عنصر وستبقى السلاسة لأن المرئي وحده مركّب. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `LazyColumn` is a lazy list composing only the visible, however long the data. (2) `items(lessons, key = { it.id })` gives each item its stable ID identity, not position. (3) `lesson ->` is a lambda receiving one item to draw its row. (4) `Text(lesson.title, Modifier.padding(16.dp))` is a simple row with touch-friendly padding. (5) Add a thousand items and smoothness remains because only visible items compose. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "قائمة دروس تمرر بسلاسة مهما طالت",
        },
      },
      {
        title: {
          ar: "مفاتيح وحالة تمرير وترقيم صفحات",
          en: "Keys, scroll state, and paging",
        },
        paragraphs: {
          ar: [
            "مفتاح العنصر هوية تتبع: عند حذف عنصر أوسط تنتقل حالة كل عنصر معه بدل انزلاقها لجارته، وحركة الإضافة والحذف تصبح ممكنة بـanimateItem. مفتاح مكرر خطأ برمجي ينهار وقت التشغيل؛ المعرفات الفريدة من مصدر البيانات شرط لا تحسين. وأنواع المحتوى تفرّق صفوفًا مختلفة البنية فتعيد استخدام كل نوع مع مثله.",
            "حالة القائمة المحفوظة بـrememberSaveable مع LazyListState تحفظ موضع التمرير عبر التدوير والعودة من شاشة تفاصيل. والترقيم يجلب دفعات عند الاقتراب من النهاية مع حالات تحميل إلحاقي وخطأ إعادة محاولة في ذيل القائمة، بدل مؤشر يخفي المحتوى كله عند كل دفعة.",
          ],
          en: [
            "An item key is tracking identity: deleting a middle item moves each item's state with it instead of sliding to its neighbor, and add/remove animation becomes possible with animateItem. A duplicate key is a programming error crashing at runtime; unique IDs from the data source are a requirement, not an optimization. Content types distinguish structurally different rows so each type reuses with its kind.",
            "Saved list state via rememberSaveable with LazyListState preserves scroll position across rotation and returning from details. Paging fetches batches near the end with append-loading and retry-error states in the list tail, instead of an indicator hiding all content per batch.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "@Composable\nfun PagedLessons(lessons: List<LessonUi>, loadingMore: Boolean) {\n    val state = rememberLazyListState()\n    LazyColumn(state = state) {\n        items(lessons, key = { it.id }) { LessonRow(it) {} }\n        if (loadingMore) item { CircularProgressIndicator() }\n    }\n}",
          explanation: {
            ar: "حالة تمرير محفوظة، ومفاتيح معرفات، ومؤشر تحميل في ذيل القائمة لا يخفي المحتوى المعروض.",
            en: "Saved scroll state, ID keys, and a tail loading indicator that does not hide displayed content.",
          },
          expectedOutput: "قائمة تحفظ موضعها وتحمّل المزيد في ذيلها",
        },
        table: {
          title: {
            ar: "قرار: حاوية قائمة بحسب الحجم",
            en: "Decision: list container by size",
          },
          headers: {
            ar: ["الحجم", "الحاوية", "لماذا"],
            en: ["Size", "Container", "Why"],
          },
          rows: [
            {
              cellsAr: ["عناصر قليلة ثابتة", "Column", "بساطة بلا كسل"],
              cellsEn: [
                "Few fixed items",
                "Column",
                "Simplicity without laziness",
              ],
            },
            {
              cellsAr: [
                "قائمة طويلة أو مجهولة",
                "LazyColumn",
                "تركيب المرئي فقط",
              ],
              cellsEn: [
                "Long or unknown list",
                "LazyColumn",
                "Compose visible only",
              ],
            },
            {
              cellsAr: ["شبكة صور/بطاقات", "LazyVerticalGrid", "أعمدة متكيفة"],
              cellsEn: [
                "Image/card grid",
                "LazyVerticalGrid",
                "Adaptive columns",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة من شبكة",
                "Paging + LazyColumn",
                "دفعات عند الحاجة",
              ],
              cellsEn: [
                "Huge network data",
                "Paging + LazyColumn",
                "Batches on demand",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مفتاح مؤشر يخلط الحالات",
            en: "Warning: index keys scramble states",
          },
          body: {
            ar: "حذف عنصر أوسط بمفاتيح مؤشر ينقل حالة كل عنصر لاحق إلى جاره؛ المعرف المستقر وحده مفتاح صحيح.",
            en: "Deleting a middle item with index keys moves each later item's state to its neighbor; only a stable ID is a correct key.",
          },
        },
      },
      {
        title: {
          ar: "نموذج مضبوط بتحقق ولوحة مفاتيح صحيحة",
          en: "Controlled form with validation and correct keyboard",
        },
        paragraphs: {
          ar: [
            "حقل البريد بنوع لوحة بريد وإجراء تالٍ، وكلمة المرور بإخفاء وإجراء إرسال، والتحقق يظهر بعد فقدان التركيز أو محاولة إرسال لا يصرخ مع أول حرف. رسالة الخطأ نص مرتبط بالحقل عبر supportingText وحالة isError، وقارئ الشاشة يعلنها. زر الإرسال يعطّل أثناء الإرسال لمنع التكرار، وخطأ الخادم يظهر في مكانه المناسب حقلًا أو عامًا.",
            "حالة النموذج كلها عند مالك واحد (شاشة أو ViewModel لاحقًا) بقيم وأخطاء ولمس الحقول، فيصبح الإرسال دالة واحدة تتحقق من الكل وتركز أول حقل خاطئ. هذا الانضباط يمنع نماذج تتضارب حالاتها بين حقول تملك كلٌّ منها حقيقتها.",
          ],
          en: [
            "Email field with email keyboard and Next action, password hidden with Send action, validation appearing after focus loss or submit attempt, not shouting at the first character. Error text links to the field via supportingText and isError state; screen readers announce it. The submit button disables during submission preventing duplicates; server errors appear in their right place, field or general.",
            "All form state lives with one owner (screen or later ViewModel): values, errors, touched fields, so submission is one function validating all and focusing the first bad field. This discipline prevents forms whose fields each own conflicting truth.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Composable\nfun EmailField(email: String, error: String?, onChange: (String) -> Unit) {\n    OutlinedTextField(\n        value = email, onValueChange = onChange,\n        label = { Text("البريد الإلكتروني") },\n        isError = error != null,\n        supportingText = { error?.let { Text(it) } },\n        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email),\n        singleLine = true,\n    )\n}',
          explanation: {
            ar: "حقل مضبوط بلوحة بريد ورسالة خطأ مرتبطة نصيًا؛ الخطأ لا يعتمد على اللون وحده فيصل لقارئ الشاشة وضعاف البصر.",
            en: "A controlled field with email keyboard and textually linked error; the error does not rely on color alone, reaching screen readers and low vision.",
          },
          expectedOutput: "حقل بريد بلوحة مناسبة ورسالة خطأ واضحة عند الحاجة",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق متسامح في التوقيت صارم في القاعدة",
            en: "Tip: validation forgiving in timing, strict in rule",
          },
          body: {
            ar: "لا تعاقب المستخدم أثناء الكتابة؛ اعرض الخطأ بعد فقدان التركيز أو الإرسال، وازلْه فور إصلاح القيمة.",
            en: "Do not punish users while typing; show errors after focus loss or submit, and clear them as soon as the value is fixed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Column قابل للتمرير لقائمة آلاف",
          en: "Mistake: scrollable Column for a thousands list",
        },
        body: {
          ar: "تركيب كل عنصر دفعة واحدة يستهلك ذاكرة وزمن بدء؛ القوائم الطويلة كسولة دائمًا.",
          en: "Composing every item at once consumes memory and startup time; long lists are always lazy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطأ بلون أحمر فقط بلا نص",
          en: "Mistake: error by red color only, no text",
        },
        body: {
          ar: "ضعاف تمييز الألوان وقارئ الشاشة لا يصلهم المعنى؛ رسالة نصية مرتبطة بالحقل دائمًا.",
          en: "Color-vision deficiency and screen readers miss the meaning; always a text message linked to the field.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شاشة نجاح فقط بلا فارغ وتحميل وخطأ",
          en: "Mistake: success-only screen without empty/loading/error",
        },
        body: {
          ar: "أول شبكة بطيئة أو قائمة فارغة تترك فراغًا محيّرًا؛ الحالات غير السعيدة تصميم لا استثناء.",
          en: "First slow network or empty list leaves confusing blank; unhappy states are design, not exceptions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قائمة مهام بمفاتيح وحذف متحرك",
          en: "Exercise: task list with keys and animated deletion",
        },
        prompt: {
          ar: "ابنِ قائمة مهام بإضافة وحذف وعلامة إنجاز، بمفاتيح معرفات، وتحقق أن حالة كل عنصر تبقى معه بعد حذف أوسط.",
          en: "Build a task list with add, delete, and done toggle using ID keys; verify each item's state stays with it after middle deletion.",
        },
        requirements: {
          ar: [
            "حذف أوسط لا يخلط علامات الإنجاز.",
            "حالة فارغة برسالة عند صفر مهام.",
          ],
          en: [
            "Middle deletion does not scramble done marks.",
            "Empty state with a message at zero tasks.",
          ],
        },
        hint: {
          ar: "معرف فريد لكل مهمة عند إنشائها مفتاحًا للقائمة.",
          en: "A unique ID per task at creation as the list key.",
        },
        solution: {
          language: "kotlin",
          code: 'data class Task(val id: Long, val title: String, val done: Boolean)\n\n@Composable\nfun TaskList(tasks: List<Task>, onToggle: (Long) -> Unit) {\n    if (tasks.isEmpty()) { Text("لا مهام بعد؛ أضف أول مهمة") ; return }\n    LazyColumn {\n        items(tasks, key = { it.id }) { task ->\n            Row(Modifier.animateItem()) {\n                Checkbox(task.done, { onToggle(task.id) })\n                Text(task.title)\n            }\n        }\n    }\n}',
          explanation: {
            ar: "مفاتيح معرفات وحالة فارغة مصممة وحركة حذف سلسة.",
            en: "ID keys, designed empty state, and smooth deletion animation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج تسجيل بتحقق كامل",
          en: "Exercise: registration form with full validation",
        },
        prompt: {
          ar: "ابنِ نموذج اسم وبريد وكلمة مرور بتحقق ورسائل مرتبطة وزر يعطّل أثناء الإرسال وتركيز أول خطأ.",
          en: "Build a name/email/password form with validation, linked messages, a submit button disabling during submission, and first-error focus.",
        },
        requirements: {
          ar: ["لوحات مفاتيح مناسبة لكل حقل.", "لا إرسال مكرر عند نقر متكرر."],
          en: [
            "Appropriate keyboards per field.",
            "No duplicate submission on repeated taps.",
          ],
        },
        hint: {
          ar: "حالة نموذج واحدة عند الأب: قيم وأخطاء وإرسال جارٍ.",
          en: "One form state at the parent: values, errors, submitting flag.",
        },
        solution: {
          language: "kotlin",
          code: 'fun validate(email: String, password: String): Map<String, String> =\n    buildMap {\n        if (!email.contains("@")) put("email", "بريد غير صحيح")\n        if (password.length < 8) put("password", "كلمة المرور 8 أحرف على الأقل")\n    }',
          explanation: {
            ar: "دالة تحقق نقية قابلة للاختبار تعيد أخطاء مرتبطة بالحقول.",
            en: "A pure testable validation function returning field-linked errors.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القوائم الطويلة كسولة تركّب المرئي فقط؛ Column للعناصر القليلة الثابتة.",
      "مفتاح العنصر معرف مستقر لا مؤشر موضع.",
      "النموذج المضبوط حالة واحدة عند مالك واحد وتحقق بتوقيت متسامح.",
      "لوحة مفاتيح وإجراء IME ورسائل خطأ نصية تفاصيل إكمال النموذج.",
      "فارغ وتحميل وخطأ حالات تصميم كاملة لا فراغات منسية.",
    ],
    takeawaysEn: [
      "Long lists are lazy, composing visible only; Column for few fixed items.",
      "Item key is a stable ID, not a position index.",
      "A controlled form has one state owner and forgivingly timed validation.",
      "Keyboard, IME action, and text errors are form-completion details.",
      "Empty, loading, and error are full design states, not forgotten blanks.",
    ],
    glossary: [
      {
        term: "القائمة الكسولة (LazyColumn)",
        definition: {
          ar: "قائمة تركّب العناصر المرئية فقط وتعيد استخدامها.",
          en: "A list composing only visible items and reusing them.",
        },
      },
      {
        term: "مفتاح العنصر (Item Key)",
        definition: {
          ar: "هوية مستقرة تتبع العنصر عبر التغييرات.",
          en: "Stable identity tracking an item across changes.",
        },
      },
      {
        term: "ترقيم الصفحات (Paging)",
        definition: {
          ar: "جلب البيانات دفعات عند الاقتراب من نهاية القائمة.",
          en: "Fetching data in batches near the list end.",
        },
      },
      {
        term: "إجراء IME (IME Action)",
        definition: {
          ar: "زر لوحة المفاتيح: التالي أو إرسال أو بحث.",
          en: "Keyboard action button: next, send, or search.",
        },
      },
      {
        term: "الحالة الفارغة (Empty State)",
        definition: {
          ar: "تصميم شاشة عند غياب البيانات برسالة وإجراء.",
          en: "Screen design when data is absent, with message and action.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Composable\nfun PagedLessons(lessons: List<LessonUi>, loadingMore: Boolean) {\n    val state = rememberLazyListState()\n    LazyColumn(state = state) {\n        items(lessons, key = { it.id }) { LessonRow(it) {} }\n        if (loadingMore) item { CircularProgressIndicator() }\n    }\n}",
    quiz: [
      {
        questionAr:
          "قائمة 5000 عنصر في Column قابل للتمرير بطيئة البدء والذاكرة. علاج؟",
        questionEn:
          "A 5000-item list in a scrollable Column is slow to start and heavy. Cure?",
        optionsAr: [
          "تصغير خط القائمة",
          "LazyColumn تركّب المرئي فقط مع مفاتيح معرفات",
          "حذف نصف العناصر من البيانات",
          "إعادة تشغيل التطبيق عند التمرير",
        ],
        optionsEn: [
          "Shrink list font",
          "LazyColumn composing visible only with ID keys",
          "Delete half the data items",
          "Restart the app while scrolling",
        ],
        answer: 1,
        explanationAr: "الكسل في التركيب هو حل القوائم الطويلة الأساسي.",
        explanationEn:
          "Lazy composition is the fundamental long-list solution.",
      },
      {
        questionAr: "حذفت عنصرًا أوسط فانتقلت علامة إنجاز لعنصر آخر. سبب؟",
        questionEn:
          "Deleting a middle item moved a done mark to another item. Cause?",
        optionsAr: [
          "القائمة طويلة جدًا",
          "علامة الإنجاز معطلة",
          "مفاتيح مؤشر موضع بدل معرفات مستقرة",
          "التمرير سريع جدًا",
        ],
        optionsEn: [
          "The list is too long",
          "The checkbox is broken",
          "Position-index keys instead of stable IDs",
          "Scrolling is too fast",
        ],
        answer: 2,
        explanationAr: "الهوية بالمؤشر تنزلق عند الحذف؛ المعرف يتبع العنصر.",
        explanationEn:
          "Index identity slides on deletion; ID follows the item.",
      },
      {
        questionAr: "خطأ نموذج يظهر أحمر فقط ولا يصل لقارئ الشاشة. إصلاح؟",
        questionEn:
          "A form error shows only in red and never reaches the screen reader. Fix?",
        optionsAr: [
          "أحمر أغمق",
          "اهتزاز الهاتف عند الخطأ فقط",
          "إخفاء الحقل الخاطئ",
          "رسالة نصية مرتبطة بالحقل مع isError وsupportingText",
        ],
        optionsEn: [
          "Darker red",
          "Phone vibration on error only",
          "Hide the bad field",
          "Text message linked to the field with isError and supportingText",
        ],
        answer: 3,
        explanationAr: "المعنى بالنص المرتبط لا باللون وحده.",
        explanationEn: "Meaning by linked text, not color alone.",
      },
      {
        questionAr: "قائمة فارغة تعرض شاشة بيضاء صامتة. نقص تصميمي؟",
        questionEn: "An empty list shows a silent white screen. Design gap?",
        optionsAr: [
          "حالة فارغة برسالة وإجراء تالٍ واضح",
          "لا نقص؛ البياض أنيق دائمًا",
          "تحتاج مؤشر تحميل أبدي",
          "تحتاج إعلانًا يملأ الفراغ",
        ],
        optionsEn: [
          "An empty state with message and clear next action",
          "No gap; white is always elegant",
          "Needs an eternal loading indicator",
          "Needs an ad filling the blank",
        ],
        answer: 0,
        explanationAr: "الفارغ حالة مصممة توجه المستخدم لخطوته التالية.",
        explanationEn:
          "Empty is a designed state guiding the user's next step.",
      },
    ],
  },
  {
    slug: "navigation-compose-deep-links",
    titleAr:
      "التنقل في Compose (Navigation Compose) والروابط العميقة (Deep Links) وحجج آمنة النوع",
    titleEn: "Navigation Compose, deep links, and type-safe arguments",
    summaryAr:
      "تطبيق متعدد الشاشات يحتاج خريطة تنقل: وجهات (Destinations) ومكدس رجوع (Back Stack) وحجج تنتقل بين الشاشات وروابط عميقة تفتح شاشة من خارج التطبيق. Navigation Compose بحجج آمنة النوع يجعل الخريطة شيفرة يفحصها المترجم، مع شريط سفلي وأدراج تنقل وحفظ حالة كل وجهة.",
    summaryEn:
      "A multi-screen app needs a navigation map: destinations, a back stack, arguments moving between screens, and deep links opening a screen from outside the app. Navigation Compose with type-safe arguments makes the map compiler-checked code, with bottom bars, navigation drawers, and per-destination state saving.",
    duration: "85 دقيقة",
    source: "https://developer.android.com/jetpack/compose/navigation",
    prerequisitesAr: [
      "الدروس السابقة حتى القوائم والنماذج في Compose.",
      "حالة مرفوعة وشاشات عديمة الحالة قدر الإمكان.",
    ],
    prerequisitesEn: [
      "Previous lessons through Compose lists and forms.",
      "Hoisted state and mostly stateless screens.",
    ],
    objectivesAr: [
      "بناء رسم تنقل (NavGraph) بوجهات ومكدس رجوع وسلوك زر الرجوع الصحيح.",
      "تمرير حجج آمنة النوع بين الشاشات بدل سلاسل مسارات هشة.",
      "ربط شريط سفلي بوجهات عليا مع حفظ حالة كل وجهة واستعادتها.",
      "تعريف روابط عميقة وروابط تطبيق موثقة تفتح شاشة محددة بأمان.",
      "تجنب تمرير كائنات ضخمة بين الشاشات والاكتفاء بمعرفات تُجلب من مصدرها.",
    ],
    objectivesEn: [
      "Build a NavGraph with destinations, back stack, and correct back behavior.",
      "Pass type-safe arguments between screens instead of fragile route strings.",
      "Wire a bottom bar to top-level destinations saving and restoring each state.",
      "Define deep links and verified app links opening a specific screen safely.",
      "Avoid passing huge objects between screens; pass IDs fetched from their source.",
    ],
    explanationAr: [
      "التنقل في تطبيق الشاشة الواحدة الحديث: نشاط واحد يستضيف NavHost، وكل شاشة وجهة في رسم تنقل، وNavController يدير مكدس الرجوع. زر الرجوع يفك المكدس وجهة وجهة، والتنقل لوجهة عليا من شريط سفلي يجب أن يحفظ حالة الوجهات الأخرى ويستعيدها بدل تكديس نسخ منها. فهم المكدس يمنع شاشات مكررة وزر رجوع يخرج من التطبيق فجأة.",
      "الحجج آمنة النوع (Type-Safe Arguments) تعرّف وجهة كصنف بيانات مسلسل: المترجم يفحص أسماء الحجج وأنواعها عند النداء والاستقبال، بدل مسارات نصية بأخطاء إملائية تنهار وقت التشغيل. مرّر معرفات صغيرة فقط؛ الكائن الكامل يُجلب من مستودع أو قاعدة في شاشة الوجهة، فينجو التنقل من قتل العملية ويبقى مصدر الحقيقة واحدًا.",
      "الروابط العميقة (Deep Links) تفتح وجهة محددة من إشعار أو موقع أو تطبيق آخر بعنوان URI معلن في رسم التنقل والمانيفست. روابط التطبيق (App Links) الموثقة بملف assetlinks على نطاقك تفتح تطبيقك مباشرة دون منتقي. مدخلات الرابط غير موثوقة: تحقق من المعرفات والصلاحيات قبل عرض بيانات حساسة، ولا تجعل رابطًا وحده بوابة إجراء دفع أو حذف.",
      "تنظيم التنقل بمعمارية: شاشات تستقبل أحداث تنقل كلامبدا من الأب بدل امتلاك NavController في كل مكوّن عميق، فيبقى المكوّن قابلًا للاختبار والمعاينة. ورسوم تنقل متداخلة لكل قسم كبير (مصادقة، رئيسي، إعدادات) تبقي الخريطة مقروءة مع نمو التطبيق.",
    ],
    explanationEn: [
      "Navigation in the modern single-activity app: one activity hosts a NavHost, each screen is a destination in a navigation graph, and NavController manages the back stack. Back pops the stack destination by destination; navigating to a top-level bottom-bar destination must save and restore other destinations' state instead of stacking copies. Understanding the stack prevents duplicated screens and a back button suddenly exiting the app.",
      "Type-safe arguments define a destination as a serializable data class: the compiler checks argument names and types at call and receipt, instead of text routes with spelling errors crashing at runtime. Pass small IDs only; the full object is fetched from a repository or database in the destination screen, so navigation survives process death with one source of truth.",
      "Deep links open a specific destination from a notification, website, or another app via a URI declared in the graph and manifest. Verified app links with an assetlinks file on your domain open your app directly without a chooser. Link inputs are untrusted: validate IDs and permissions before showing sensitive data, and never make a link alone a gate to payment or deletion.",
      "Organize navigation architecturally: screens receive navigation events as lambdas from the parent instead of owning NavController in every deep component, keeping components testable and previewable. Nested graphs per large section (auth, main, settings) keep the map readable as the app grows.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الرسوم والروابط، هذا تنقل بين شاشتين بضغطة زر ورجوع نظامي. جرّب زر الرجوع ولاحظ عودتك للقائمة.",
          ],
          en: [
            "Before graphs and links, here is navigation between two screens with a button tap and system back. Try the back button and watch yourself return to the list.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            '@Serializable data object Home\n@Serializable data class Detail(val id: Int)\n\n@Composable\nfun AppNav() {\n    val nav = rememberNavController()\n    NavHost(nav, startDestination = Home) {\n        composable<Home> {\n            Button(onClick = { nav.navigate(Detail(7)) }) { Text("افتح الدرس 7") }\n        }\n        composable<Detail> { entry ->\n            val detail = entry.toRoute<Detail>()\n            Text("درس رقم ${detail.id}")\n        }\n    }\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `@Serializable data object Home` وجهة رئيسية بلا حجج معرفة كصنف. (2) `@Serializable data class Detail(val id: Int)` وجهة تفاصيل بحجة معرف آمنة النوع. (3) `rememberNavController()` متحكم تنقل يدير مكدس الرجوع. (4) `NavHost(nav, startDestination = Home)` يستضيف الوجهات ويبدأ بالرئيسية. (5) `nav.navigate(Detail(7))` تنقل بحجة يفحصها المترجم لا نص مسار. (6) `entry.toRoute<Detail>()` استقبال الحجة بنوعها الصحيح في شاشة التفاصيل. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `@Serializable data object Home` is a no-argument home destination defined as a class. (2) `@Serializable data class Detail(val id: Int)` is a detail destination with a type-safe ID argument. (3) `rememberNavController()` is the navigation controller managing the back stack. (4) `NavHost(nav, startDestination = Home)` hosts destinations starting at home. (5) `nav.navigate(Detail(7))` navigates with a compiler-checked argument, not a route string. (6) `entry.toRoute<Detail>()` receives the argument in its correct type in the detail screen. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "زر يفتح شاشة درس 7 وزر الرجوع يعيدك للرئيسية",
        },
      },
      {
        title: {
          ar: "شريط سفلي وحفظ حالة الوجهات العليا",
          en: "Bottom bar and top-level destination state",
        },
        paragraphs: {
          ar: [
            "الوجهات العليا (رئيسية، بحث، ملف) في شريط سفلي ليست مكدسًا خطيًا: التنقل بينها يجب أن يحفظ حالة كل وجهة (موضع تمرير، نص بحث) ويستعيدها، وأن لا يكدّس نسخًا عند النقر المتكرر، وأن يرجع زر الرجوع من وجهة عليا إلى البداية لا يخرج فورًا. خيارات التنقل popUpTo مع saveState وlaunchSingleTop وrestoreState تحقق هذا النمط القياسي.",
            "شارة عدّاد على أيقونة شريط (إشعارات غير مقروءة) حالة من مصدر بيانات لا من الشريط نفسه. واختيار الوجهة الحالية يُشتق من وجهة المكدس الحالية لا متغير منفصل يتضارب مع رجوع النظام.",
          ],
          en: [
            "Top-level destinations (home, search, profile) in a bottom bar are not a linear stack: switching must save each destination's state (scroll position, search text) and restore it, not stack copies on repeated taps, and back from a top-level destination should return to start, not exit immediately. Navigation options popUpTo with saveState, launchSingleTop, and restoreState achieve this standard pattern.",
            "A badge count on a bar icon (unread notifications) is state from a data source, not the bar itself. Selected destination derives from the current back-stack destination, not a separate variable conflicting with system back.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "fun NavController.goTop(route: Any) {\n    navigate(route) {\n        popUpTo(graph.findStartDestination().id) { saveState = true }\n        launchSingleTop = true\n        restoreState = true\n    }\n}",
          explanation: {
            ar: "ثلاثة خيارات تحقق نمط الشريط السفلي القياسي: حفظ حالة المغادرة، نسخة واحدة، واستعادة حالة العودة.",
            en: "Three options achieve the standard bottom-bar pattern: save leaving state, single copy, restore returning state.",
          },
          expectedOutput: "تنقل سفلي يحفظ موضع تمرير كل قسم وبحثه",
        },
        table: {
          title: {
            ar: "قرار: نمط تنقل بحسب البنية",
            en: "Decision: navigation pattern by structure",
          },
          headers: {
            ar: ["البنية", "النمط", "ملاحظة"],
            en: ["Structure", "Pattern", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "أقسام عليا قليلة",
                "شريط سفلي",
                "حفظ واستعادة حالة كل قسم",
              ],
              cellsEn: [
                "Few top sections",
                "Bottom bar",
                "Save/restore each section state",
              ],
            },
            {
              cellsAr: [
                "أقسام كثيرة/حساب",
                "درج تنقل",
                "وجهات ثانوية وإعدادات",
              ],
              cellsEn: [
                "Many sections/account",
                "Navigation drawer",
                "Secondary destinations and settings",
              ],
            },
            {
              cellsAr: ["تدفق خطي (تسجيل)", "مكدس وجهات", "رجوع خطوة خطوة"],
              cellsEn: [
                "Linear flow (signup)",
                "Destination stack",
                "Back step by step",
              ],
            },
            {
              cellsAr: [
                "شاشة كبيرة/لوحي",
                "سكة تنقل + محتوى",
                "درس التكيف لاحقًا",
              ],
              cellsEn: [
                "Large screen/tablet",
                "Navigation rail + content",
                "Adaptive lesson later",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تكديس نسخ وجهة عليا عند كل نقرة",
            en: "Warning: stacking top-level copies per tap",
          },
          body: {
            ar: "بلا launchSingleTop وحفظ حالة، نقرات الشريط تبني مكدسًا طويلًا وزر الرجوع يمر بنسخ مكررة محيّرة.",
            en: "Without launchSingleTop and state saving, bar taps build a long stack and back walks confusing duplicates.",
          },
        },
      },
      {
        title: {
          ar: "روابط عميقة موثقة ومدخلات غير موثوقة",
          en: "Verified deep links and untrusted inputs",
        },
        paragraphs: {
          ar: [
            "رابط عميق بوجهة تفاصيل يعلن نمط URI بمعرف، ويصل من إشعار أو موقع أو رسالة. رابط تطبيق موثق يثبت ملكية النطاق بملف assetlinks.json على خادمك وبصمة توقيع تطبيقك، فيفتح النظام تطبيقك مباشرة. بدونه يعرض النظام منتقيًا أو متصفحًا، وهو سلوك صحيح لا عطل.",
            "أمنيًا: أي معرف أو معامل في رابط وارد قد يكون مصممًا؛ تحقق من وجود الكائن وصلاحية المستخدم قبل عرض أو إجراء، واعرض شاشة خطأ محترمة لمعرف غير موجود بدل انهيار. ولا تمرر رموز جلسة أو بيانات حساسة في روابط تُنسخ وتُشارك وتُسجل.",
          ],
          en: [
            "A deep link to a detail destination declares a URI pattern with an ID, arriving from notification, website, or message. A verified app link proves domain ownership via assetlinks.json on your server and your app signing fingerprint, so the system opens your app directly. Without it, the system shows a chooser or browser—correct behavior, not a bug.",
            "Security-wise: any ID or parameter in an incoming link may be crafted; validate object existence and user permission before display or action, and show a respectable error screen for a missing ID instead of crashing. Never pass session tokens or sensitive data in links that get copied, shared, and logged.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            'composable<Detail>(\n    deepLinks = listOf(navDeepLink<Detail>(\n        basePath = "https://example.com/lessons"\n    ))\n) { entry ->\n    val id = entry.toRoute<Detail>().id\n    LessonDetailScreen(id) // تحقق من الوجود والصلاحية داخل الشاشة\n}',
          explanation: {
            ar: "رابط عميق بنمط نطاق موثق يفتح تفاصيل درس بمعرفه؛ التحقق من الوجود والصلاحية واجب شاشة الوجهة.",
            en: "A deep link with a verified-domain pattern opens lesson details by ID; existence and permission checks are the destination screen's duty.",
          },
          expectedOutput: "رابط موقع يفتح شاشة الدرس داخل التطبيق مباشرة",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: رابط وارد ليس إثبات صلاحية",
            en: "Security: an incoming link is not proof of permission",
          },
          body: {
            ar: "معرف في رابط قد يخمنه أي شخص؛ الصلاحية تُفحص من جلسة المستخدم وبيانات الخادم لا من وصول الرابط.",
            en: "An ID in a link can be guessed by anyone; permission is checked from user session and server data, not link arrival.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمرير كائن كامل بين الشاشات",
          en: "Mistake: passing a whole object between screens",
        },
        body: {
          ar: "كائنات ضخمة تنكسر مع قتل العملية وتتضارب نسخها؛ مرّر معرفًا واجلب من المصدر.",
          en: "Huge objects break with process death and conflicting copies; pass an ID and fetch from source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NavController في كل مكوّن عميق",
          en: "Mistake: NavController in every deep component",
        },
        body: {
          ar: "مكونات مرتبطة بالتنقل لا تُعاين ولا تُختبر؛ أحداث تنقل كلامبدا من الأب.",
          en: "Navigation-coupled components cannot be previewed or tested; navigation events as lambdas from the parent.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة بمعاملات رابط عميق وارد",
          en: "Mistake: trusting incoming deep-link parameters",
        },
        body: {
          ar: "روابط مصممة قد تفتح بيانات غيرك؛ تحقق وجود وصلاحية قبل أي عرض حساس.",
          en: "Crafted links may open others' data; validate existence and permission before sensitive display.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تطبيق ثلاث وجهات بشريط سفلي",
          en: "Exercise: three-destination app with bottom bar",
        },
        prompt: {
          ar: "ابنِ رئيسية وقائمة وتفاصيل بشريط سفلي لقسمين، وحفظ حالة تمرير القائمة عند التنقل والعودة.",
          en: "Build home, list, and detail with a bottom bar for two sections, preserving list scroll state across navigation and return.",
        },
        requirements: {
          ar: [
            "لا نسخ مكررة عند نقر الشريط المتكرر.",
            "موضع التمرير يبقى بعد العودة.",
          ],
          en: [
            "No duplicate copies on repeated bar taps.",
            "Scroll position persists after return.",
          ],
        },
        hint: {
          ar: "خيارات حفظ واستعادة الحالة القياسية للوجهات العليا.",
          en: "Standard save/restore state options for top-level destinations.",
        },
        solution: {
          language: "kotlin",
          code: "@Serializable data object Home\n@Serializable data object Lessons\n@Serializable data class LessonDetail(val id: Int)",
          explanation: {
            ar: "وجهات آمنة النوع: قسمان عليان وتفاصيل بمعرف.",
            en: "Type-safe destinations: two top sections and detail by ID.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رابط عميق لشاشة تفاصيل",
          en: "Exercise: deep link to a detail screen",
        },
        prompt: {
          ar: "أضف رابطًا عميقًا لوجهة تفاصيل واختبره بأمر adb، مع شاشة خطأ لمعرف غير موجود.",
          en: "Add a deep link to a detail destination and test it with an adb command, with an error screen for a missing ID.",
        },
        requirements: {
          ar: [
            "الرابط يفتح التفاصيل الصحيحة.",
            "معرف غير موجود يعرض خطأ لا انهيارًا.",
          ],
          en: [
            "The link opens the correct detail.",
            "A missing ID shows an error, not a crash.",
          ],
        },
        hint: {
          ar: "adb shell am start لاختبار الرابط من خارج التطبيق.",
          en: "adb shell am start to test the link from outside the app.",
        },
        solution: {
          language: "bash",
          code: 'adb shell am start -a android.intent.action.VIEW \\\n  -d "https://example.com/lessons/7" com.example.app',
          explanation: {
            ar: "أمر adb يحاكي نقر رابط خارجي لاختبار الرابط العميق.",
            en: "An adb command simulating an external link tap to test the deep link.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نشاط واحد وNavHost ووجهات ومكدس رجوع يديره NavController.",
      "حجج آمنة النوع يفحصها المترجم بدل مسارات نصية هشة.",
      "مرّر معرفات صغيرة واجلب الكائن من مصدر الحقيقة في الوجهة.",
      "شريط سفلي بحفظ واستعادة حالة ونسخة واحدة لكل وجهة عليا.",
      "روابط عميقة مدخلات غير موثوقة: تحقق وجود وصلاحية دائمًا.",
    ],
    takeawaysEn: [
      "One activity, NavHost, destinations, and a NavController-managed back stack.",
      "Type-safe arguments checked by the compiler instead of fragile text routes.",
      "Pass small IDs; fetch the object from the source of truth at the destination.",
      "Bottom bar with save/restore state and single copy per top destination.",
      "Deep links are untrusted inputs: always validate existence and permission.",
    ],
    glossary: [
      {
        term: "الوجهة (Destination)",
        definition: {
          ar: "شاشة في رسم التنقل بحججها المعلنة.",
          en: "A screen in the navigation graph with declared arguments.",
        },
      },
      {
        term: "مكدس الرجوع (Back Stack)",
        definition: {
          ar: "سجل وجهات يفكه زر الرجوع بالترتيب العكسي.",
          en: "Destination history the back button pops in reverse order.",
        },
      },
      {
        term: "الرابط العميق (Deep Link)",
        definition: {
          ar: "عنوان يفتح وجهة محددة من خارج التطبيق.",
          en: "A URI opening a specific destination from outside the app.",
        },
      },
      {
        term: "رابط التطبيق (App Link)",
        definition: {
          ar: "رابط نطاق موثق يفتح التطبيق مباشرة.",
          en: "A verified domain link opening the app directly.",
        },
      },
      {
        term: "حجج آمنة النوع (Type-Safe Arguments)",
        definition: {
          ar: "حجج وجهة كأصناف يفحصها المترجم.",
          en: "Destination arguments as compiler-checked classes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "fun NavController.goTop(route: Any) {\n    navigate(route) {\n        popUpTo(graph.findStartDestination().id) { saveState = true }\n        launchSingleTop = true\n        restoreState = true\n    }\n}",
    quiz: [
      {
        questionAr:
          "نقر الشريط السفلي مرارًا بنى مكدس نسخ وزر الرجوع يمر بها. إصلاح؟",
        questionEn:
          "Repeated bottom-bar taps built a stack of copies back walks through. Fix?",
        optionsAr: [
          "إخفاء زر الرجوع من النظام",
          "إعادة إنشاء النشاط عند كل نقرة",
          "launchSingleTop مع حفظ واستعادة حالة الوجهات العليا",
          "حذف الشريط السفلي نهائيًا",
        ],
        optionsEn: [
          "Hide the system back button",
          "Recreate the activity per tap",
          "launchSingleTop with save/restore of top-level state",
          "Delete the bottom bar entirely",
        ],
        answer: 2,
        explanationAr: "نمط الوجهات العليا القياسي يمنع التكديس ويحفظ الحالة.",
        explanationEn:
          "The standard top-level pattern prevents stacking and saves state.",
      },
      {
        questionAr: "شاشة تفاصيل تحتاج كائن درس كامل من القائمة. تمرير صحيح؟",
        questionEn:
          "A detail screen needs a full lesson object from the list. Correct passing?",
        optionsAr: [
          "الكائن كاملًا مسلسلًا في الحجة دائمًا",
          "متغير عام يحمل الكائن",
          "نسخ الكائن في ملف مؤقت",
          "معرف الدرس فقط والجلب من المستودع في الوجهة",
        ],
        optionsEn: [
          "The whole object serialized in the argument always",
          "A global variable holding the object",
          "Copy the object to a temp file",
          "Lesson ID only, fetching from the repository at the destination",
        ],
        answer: 3,
        explanationAr: "معرف صغير ينجو من قتل العملية ومصدر حقيقة واحد.",
        explanationEn:
          "A small ID survives process death with one source of truth.",
      },
      {
        questionAr: "رابط عميق بمعرف درس غير موجود انهار التطبيق. نقص؟",
        questionEn:
          "A deep link with a nonexistent lesson ID crashed the app. Gap?",
        optionsAr: [
          "تحقق وجود وصلاحية وشاشة خطأ لمدخلات رابط غير موثوقة",
          "الروابط العميقة ممنوعة في أندرويد",
          "المعرف يحتاج تشفيرًا فقط",
          "المتصفح يجب أن يفتح دائمًا",
        ],
        optionsEn: [
          "Existence/permission validation and an error screen for untrusted link inputs",
          "Deep links are forbidden on Android",
          "The ID only needs encryption",
          "The browser must always open",
        ],
        answer: 0,
        explanationAr: "مدخلات خارجية تُتحقق قبل العرض أو الإجراء.",
        explanationEn:
          "External inputs are validated before display or action.",
      },
      {
        questionAr:
          "مكوّن بطاقة عميق يستدعي NavController مباشرة فلا يُعاين. إعادة هيكلة؟",
        questionEn:
          "A deep card component calls NavController directly and cannot be previewed. Restructure?",
        optionsAr: [
          "نسخ NavController في كل معاينة",
          "حدث تنقل كلامبدا من الأب والمكوّن عديم ارتباط بالتنقل",
          "حذف المعاينات من المشروع",
          "جعل البطاقة نشاطًا مستقلًا",
        ],
        optionsEn: [
          "Copy NavController into every preview",
          "Navigation event as a lambda from the parent; component navigation-free",
          "Delete previews from the project",
          "Make the card a separate activity",
        ],
        answer: 1,
        explanationAr: "أحداث تصعد وقرارات تنقل عند مالك الرسم.",
        explanationEn: "Events up; navigation decisions at the graph owner.",
      },
    ],
  },
  {
    slug: "views-fragments-interop-unit-project",
    titleAr:
      "العروض التقليدية (Views) والشظايا (Fragments) والتشغيل البيني (Interop) ومشروع الوحدة",
    titleEn: "Legacy Views, Fragments, interop, and the unit project",
    summaryAr:
      "تطبيقات حقيقية كثيرة ما زالت بعروض XML وشظايا، ووظيفتك قد تكون ترحيلها تدريجيًا لا إعادة كتابتها. هذا الدرس يقرأ شيفرة Views وFragment بثقة، ويدمج Compose داخل عروض وعروضًا داخل Compose، ويختم الوحدة الأولى بمشروع ملف شخصي متعدد الشاشات يجمع كل ما سبق.",
    summaryEn:
      "Many real apps still run XML Views and Fragments, and your job may be migrating them gradually, not rewriting. This lesson reads Views and Fragment code confidently, embeds Compose inside Views and Views inside Compose, and closes unit one with a multi-screen profile project combining everything so far.",
    duration: "90 دقيقة",
    source:
      "https://developer.android.com/jetpack/compose/migrate/interoperability-apis",
    prerequisitesAr: [
      "دروس الوحدة الأولى كلها حتى التنقل.",
      "فهم دورة حياة النشاط وحفظ الحالة.",
    ],
    prerequisitesEn: [
      "All unit-one lessons through navigation.",
      "Activity lifecycle and state saving understanding.",
    ],
    objectivesAr: [
      "قراءة تخطيط XML وعناصر View وربطها بـView Binding دون findViewById هش.",
      "شرح دورة حياة Fragment وعلاقتها بدورة حياة عرضه المنفصلة.",
      "تضمين Compose داخل Fragment أو View عبر ComposeView.",
      "تضمين View تقليدي داخل Compose عبر AndroidView لحالات كالخرائط والويب.",
      "إنجاز مشروع وحدة: تطبيق ملف شخصي بقائمة وتفاصيل ونموذج وتنقل وسمة.",
    ],
    objectivesEn: [
      "Read XML layouts and View elements, binding them with View Binding instead of fragile findViewById.",
      "Explain Fragment lifecycle and its separate view lifecycle.",
      "Embed Compose inside a Fragment or View via ComposeView.",
      "Embed a legacy View inside Compose via AndroidView for cases like maps and web.",
      "Complete the unit project: a profile app with list, detail, form, navigation, and theme.",
    ],
    explanationAr: [
      "نظام العروض التقليدي (Views) يبني الواجهة من XML منفوخ (Inflated) إلى شجرة عناصر View تُعدّل بأوامر: نص يُضبط، وزر يُفعّل، وقائمة RecyclerView بمحوّل (Adapter) وحامل عرض (ViewHolder). فهمه ضروري لصيانة تطبيقات قائمة وقراءة شيفرة قديمة، وView Binding يولّد مراجع آمنة النوع لعناصر XML بدل بحث نصي هش قد ينهار عند إعادة تسمية.",
      "الشظية (Fragment) مكوّن شاشة جزئي يستضيفه نشاط، بدورة حياة مزدوجة: دورة الشظية ودورة عرضها المنفصلة التي تموت وتولد مع التنقل بينما الشظية باقية في مكدس الرجوع. هذا الانفصال مصدر أخطاء كلاسيكية: مراجع عرض تُستخدم بعد تدميره فتتسرب ذاكرة أو تنهار. Compose ألغى أغلب هذا التعقيد بشاشات دوال، لكن شظايا قائمة كثيرة تنتظر ترحيلًا مدروسًا.",
      "التشغيل البيني (Interoperability) جسر الترحيل التدريجي: ComposeView داخل Fragment يستضيف شاشة Compose جديدة داخل هيكل قديم، وAndroidView داخل Compose يستضيف عنصرًا تقليديًا لا بديل Compose له بعد كخرائط أو WebView أو مشغل وسائط متخصص. الترحيل شاشة شاشة مع اختبارات يحمي منتجًا يعمل، بينما إعادة كتابة شاملة مقامرة بجدول وميزانية.",
      "مشروع الوحدة يجمع الأساس: تطبيق ملف شخصي بثلاث شاشات (قائمة مهارات، تفاصيل، نموذج تعديل) بسمة Material 3 وتنقل آمن النوع وحالة تنجو من التدوير وقائمة كسولة بمفاتيح ونموذج متحقق. معيار الإنجاز ليس «يعمل على جهازي» بل قائمة تحقق: تدوير، وضع ليلي، خط كبير، RTL، وحالة فارغة.",
    ],
    explanationEn: [
      "The legacy Views system builds UI from XML inflated into a View tree mutated by commands: text set, button enabled, RecyclerView list with adapter and view holder. Understanding it is essential for maintaining existing apps and reading old code; View Binding generates type-safe references to XML elements instead of fragile text lookup crashing on rename.",
      "A Fragment is a partial-screen component hosted by an activity, with a dual lifecycle: the fragment's and its view's separate lifecycle, which dies and is born with navigation while the fragment remains on the back stack. This separation is a classic bug source: view references used after destruction leak memory or crash. Compose removed most of this complexity with function screens, but many existing fragments await considered migration.",
      "Interoperability is the gradual-migration bridge: ComposeView inside a Fragment hosts a new Compose screen within an old structure; AndroidView inside Compose hosts a legacy element with no Compose equivalent yet, like maps, WebView, or a specialized media player. Migrating screen by screen with tests protects a working product, while a total rewrite gambles schedule and budget.",
      "The unit project combines the foundations: a profile app with three screens (skills list, detail, edit form), Material 3 theme, type-safe navigation, rotation-surviving state, keyed lazy list, and validated form. The completion bar is not 'works on my device' but a checklist: rotation, dark mode, large font, RTL, and empty state.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "قبل الترحيل، هذه شاشة Compose داخل Fragment قديم: أصغر جسر بين عالمين. لاحظ أن الشظية تستضيف ولا ترسم بنفسها.",
          ],
          en: [
            "Before migration, here is a Compose screen inside a legacy Fragment: the smallest bridge between two worlds. Notice the fragment hosts but does not draw itself.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "class ProfileFragment : Fragment() {\n    override fun onCreateView(\n        inflater: LayoutInflater,\n        container: ViewGroup?,\n        savedInstanceState: Bundle?\n    ): View = ComposeView(requireContext()).apply {\n        setContent { ProfileScreen() }\n    }\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `class ProfileFragment : Fragment()` شظية تقليدية يستضيفها نشاط قائم. (2) `onCreateView` دالة دورة حياة تناديها المنظومة لبناء عرض الشظية. (3) `ComposeView(requireContext())` عنصر View تقليدي يستضيف محتوى Compose. (4) `setContent { ProfileScreen() }` شاشة Compose جديدة كاملة داخل الهيكل القديم. (5) بهذا تُرحّل شاشة واحدة دون لمس بقية التطبيق. جرّب تغيير قيمة واحدة في المثال ولاحظ الفرق بنفسك قبل متابعة الدرس.",
            en: "Line by line: (1) `class ProfileFragment : Fragment()` is a legacy fragment hosted by an existing activity. (2) `onCreateView` is the lifecycle callback the system calls to build the fragment's view. (3) `ComposeView(requireContext())` is a legacy View element hosting Compose content. (4) `setContent { ProfileScreen() }` is a complete new Compose screen inside the old structure. (5) Thus one screen migrates without touching the rest of the app. Try changing one value in the example and observe the difference yourself before continuing.",
          },
          expectedOutput: "شاشة Compose تعمل داخل تطبيق شظايا قديم",
        },
      },
      {
        title: {
          ar: "قراءة Views وRecyclerView وView Binding",
          en: "Reading Views, RecyclerView, and View Binding",
        },
        paragraphs: {
          ar: [
            "تخطيط XML يعلن شجرة عناصر بمعرفات وقيود، والنفخ يحوّلها كائنات حية، وView Binding يولّد صنف ربط بمراجع آمنة النوع لكل معرف. RecyclerView قائمة العروض الكسولة بمحوّل يربط بيانات بصفوف معاد استخدامها وحامل عرض يخزن مراجع عناصر الصف؛ مفاهيمها تقابل LazyColumn ومفاتيحها لكن بأوامر تعديل صريحة ومسؤولية تحديث على المطور.",
            "عند صيانة شيفرة عروض: ابحث عن مصدر الحقيقة (غالبًا متغيرات متناثرة)، وحدّد أين تُعدّل الواجهة، واختبر قبل الترحيل. ترحيل شاشة يبدأ باختبار سلوك حالي ثم استبدال رسمها بـCompose مع إبقاء منطقها، لا العكس.",
          ],
          en: [
            "An XML layout declares an element tree with IDs and constraints; inflation turns it into live objects; View Binding generates a binding class with type-safe references per ID. RecyclerView is the Views lazy list with an adapter binding data to reused rows and a view holder caching row element references; its concepts parallel LazyColumn and keys but with explicit mutation commands and update responsibility on the developer.",
            "Maintaining Views code: find the source of truth (often scattered variables), locate where UI mutates, and test before migrating. Migrating a screen starts with testing current behavior, then replacing its drawing with Compose while keeping its logic, not the reverse.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "class SkillAdapter(private val items: List<Skill>) :\n    RecyclerView.Adapter<SkillAdapter.Holder>() {\n    class Holder(val binding: ItemSkillBinding) :\n        RecyclerView.ViewHolder(binding.root)\n    override fun onBindViewHolder(holder: Holder, position: Int) {\n        holder.binding.title.text = items[position].title\n    }\n    override fun getItemCount() = items.size\n}",
          explanation: {
            ar: "محوّل RecyclerView يربط بيانات بصفوف معاد استخدامها عبر View Binding آمن النوع؛ قارنه بـLazyColumn حيث الوصف يحل محل أوامر الربط.",
            en: "A RecyclerView adapter binds data to reused rows via type-safe View Binding; compare LazyColumn where description replaces binding commands.",
          },
          expectedOutput: "قائمة عروض تقليدية تعرض عناوين مهارات",
        },
        table: {
          title: {
            ar: "قرار: ترحيل أم إبقاء؟",
            en: "Decision: migrate or keep?",
          },
          headers: {
            ar: ["الحالة", "القرار", "لماذا"],
            en: ["Situation", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "شاشة جديدة في تطبيق قديم",
                "Compose داخل Fragment",
                "تقدم بلا كسر القائم",
              ],
              cellsEn: [
                "New screen in old app",
                "Compose inside Fragment",
                "Progress without breaking existing",
              ],
            },
            {
              cellsAr: [
                "عنصر بلا بديل Compose",
                "AndroidView داخل Compose",
                "خرائط وWebView ومشغلات",
              ],
              cellsEn: [
                "Element with no Compose equivalent",
                "AndroidView inside Compose",
                "Maps, WebView, players",
              ],
            },
            {
              cellsAr: [
                "شاشة قديمة مستقرة نادرًا تُلمس",
                "إبقاء مع اختبارات",
                "كلفة ترحيل بلا عائد",
              ],
              cellsEn: [
                "Stable old screen rarely touched",
                "Keep with tests",
                "Migration cost without return",
              ],
            },
            {
              cellsAr: [
                "إعادة كتابة شاملة دفعة واحدة",
                "تجنب غالبًا",
                "مقامرة جدول ومنتج يعمل",
              ],
              cellsEn: [
                "Total rewrite at once",
                "Usually avoid",
                "Gambling schedule and a working product",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرجع عرض الشظية بعد تدميره",
            en: "Warning: fragment view reference after destruction",
          },
          body: {
            ar: "ربط View Binding يجب أن يُصفّر في onDestroyView؛ الاحتفاظ به يسرب ذاكرة الشاشة كلها أثناء بقاء الشظية في المكدس.",
            en: "View Binding must be nulled in onDestroyView; retaining it leaks the whole screen memory while the fragment stays on the stack.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: تطبيق ملف شخصي بمعايير إنتاج",
          en: "Unit project: profile app to production standards",
        },
        paragraphs: {
          ar: [
            "المشروع: قائمة مهارات كسولة بمفاتيح وحالة فارغة، شاشة تفاصيل بمعرف آمن النوع، نموذج تعديل اسم وبريد بتحقق ورسائل مرتبطة، سمة Material 3 فاتحة وليلية، وحالة بحث وعداد ينجوان من التدوير. كل درس وحدة يظهر في المشروع بموضع محدد؛ راجع قائمة التحقق درسًا درسًا قبل اعتبار المشروع منجزًا.",
            "اختبار القبول اليدوي: دوّر كل شاشة، كبّر الخط، فعّل RTL والعربية، أفرغ القائمة، أدخل بريدًا خاطئًا، وارجع بزر النظام من كل وجهة. ما يصمد أمام هذه القائمة أساس صلب لوحدة المعمارية والبيانات التالية.",
          ],
          en: [
            "The project: a keyed lazy skills list with empty state, a detail screen by type-safe ID, an edit form for name/email with validation and linked messages, light/dark Material 3 theme, and search/counter state surviving rotation. Every unit lesson appears in the project at a specific place; review the checklist lesson by lesson before calling it done.",
            "Manual acceptance testing: rotate every screen, enlarge font, enable RTL and Arabic, empty the list, enter a bad email, and back with the system button from every destination. What survives this list is a solid foundation for the architecture and data unit next.",
          ],
        },
        code: {
          language: "kotlin",
          snippet:
            "@Serializable data object Skills\n@Serializable data class SkillDetail(val id: Int)\n@Serializable data object EditProfile\n\n// قائمة تحقق المشروع:\n// تدوير، ليلي، خط كبير، RTL، فارغ، بريد خاطئ، رجوع نظامي",
          explanation: {
            ar: "ثلاث وجهات آمنة النوع هي خريطة مشروع الوحدة؛ قائمة التحقق معيار إنجازه لا مجرد تشغيله.",
            en: "Three type-safe destinations are the unit project map; the checklist is its completion bar, not merely running.",
          },
          expectedOutput: "تطبيق ملف بثلاث شاشات يصمد أمام قائمة التحقق",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق مشروعك بلقطات وقائمة تحقق",
            en: "Tip: document your project with screenshots and a checklist",
          },
          body: {
            ar: "لقطات فاتح وليلي وRTL وقائمة تحقق موقعة تحوّل تمرينًا إلى قطعة معرض أعمال تثبت مهارة.",
            en: "Light/dark/RTL screenshots and a signed checklist turn an exercise into a portfolio piece proving skill.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كتابة شاملة لتطبيق يعمل",
          en: "Mistake: total rewrite of a working app",
        },
        body: {
          ar: "مقامرة جدول تكسر منتجًا يدر دخلًا؛ رحّل شاشة شاشة باختبارات وجسور تشغيل بيني.",
          en: "A schedule gamble breaking a revenue product; migrate screen by screen with tests and interop bridges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاحتفاظ بربط عرض شظية بعد تدميره",
          en: "Mistake: retaining fragment view binding after destruction",
        },
        body: {
          ar: "تسرب ذاكرة وانهيارات غامضة؛ صفّر الربط في onDestroyView دائمًا.",
          en: "Memory leaks and mysterious crashes; always null the binding in onDestroyView.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع وحدة يعمل فقط بلا قائمة تحقق",
          en: "Mistake: unit project that merely runs, no checklist",
        },
        body: {
          ar: "تدوير وليلي وخط كبير وRTL وفارغ اختبارات تكشف ما يخفيه التشغيل السعيد.",
          en: "Rotation, dark, large font, RTL, and empty tests reveal what happy-path running hides.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترحيل شاشة واحدة بجسر",
          en: "Exercise: migrate one screen with a bridge",
        },
        prompt: {
          ar: "خذ شاشة Fragment بسيطة أو أنشئها، واستبدل رسمها بـComposeView مع إبقاء منطقها، ووثّق قبل وبعد.",
          en: "Take or create a simple Fragment screen and replace its drawing with ComposeView keeping its logic; document before and after.",
        },
        requirements: {
          ar: [
            "السلوك الظاهر لم يتغير للمستخدم.",
            "لا مرجع عرض مسرب بعد التدمير.",
          ],
          en: [
            "Visible behavior unchanged for users.",
            "No leaked view reference after destruction.",
          ],
        },
        hint: {
          ar: "ComposeView داخل onCreateView أصغر جسر ترحيل.",
          en: "ComposeView inside onCreateView is the smallest migration bridge.",
        },
        solution: {
          language: "kotlin",
          code: "override fun onCreateView(\n    inflater: LayoutInflater, container: ViewGroup?,\n    savedInstanceState: Bundle?\n): View = ComposeView(requireContext()).apply {\n    setViewCompositionStrategy(\n        ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed)\n    setContent { MigratedScreen() }\n}",
          explanation: {
            ar: "استراتيجية تخلص مرتبطة بدورة حياة العرض تمنع تسرب تركيبة Compose.",
            en: "A disposal strategy tied to view lifecycle prevents Compose composition leaks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشروع الوحدة كاملًا بقائمة تحقق",
          en: "Exercise: full unit project with checklist",
        },
        prompt: {
          ar: "ابنِ تطبيق الملف الشخصي بثلاث شاشات ووقّع قائمة تحقق: تدوير وليلي وخط كبير وRTL وفارغ وبريد خاطئ ورجوع.",
          en: "Build the three-screen profile app and sign a checklist: rotation, dark, large font, RTL, empty, bad email, back.",
        },
        requirements: {
          ar: [
            "كل بنود القائمة مجربة فعليًا لا مفترضة.",
            "لقطات فاتح وليلي موثقة.",
          ],
          en: [
            "Every checklist item actually tested, not assumed.",
            "Light and dark screenshots documented.",
          ],
        },
        hint: {
          ar: "راجع دروس الوحدة بندًا بندًا مقابل مشروعك.",
          en: "Review unit lessons item by item against your project.",
        },
        solution: {
          language: "kotlin",
          code: 'val checklist = listOf(\n    "rotation", "dark mode", "large font",\n    "RTL Arabic", "empty list", "bad email", "system back",\n)\nchecklist.forEach { println("تحقق: $it") }',
          explanation: {
            ar: "قائمة تحقق صريحة تحوّل «يعمل» إلى «مثبت باختبار».",
            en: "An explicit checklist turns 'it works' into 'proven by testing'.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Views وXML وRecyclerView شيفرة قائمة يجب قراءتها وصيانتها بثقة.",
      "الشظية دورتا حياة: لها ولعرضها المنفصل؛ الربط يُصفّر عند تدمير العرض.",
      "ComposeView وAndroidView جسور ترحيل تدريجي شاشة شاشة.",
      "إعادة الكتابة الشاملة مقامرة؛ الترحيل المختبر يحمي منتجًا يعمل.",
      "مشروع الوحدة بقائمة تحقق تدوير وليلي وخط وRTL وفارغ.",
    ],
    takeawaysEn: [
      "Views, XML, and RecyclerView are existing code to read and maintain confidently.",
      "A fragment has two lifecycles: its own and its separate view's; null binding on view destruction.",
      "ComposeView and AndroidView are gradual screen-by-screen migration bridges.",
      "Total rewrite is a gamble; tested migration protects a working product.",
      "Unit project with a rotation/dark/font/RTL/empty checklist.",
    ],
    glossary: [
      {
        term: "العرض (View)",
        definition: {
          ar: "عنصر واجهة تقليدي من XML يُعدّل بأوامر.",
          en: "A legacy UI element from XML mutated by commands.",
        },
      },
      {
        term: "الشظية (Fragment)",
        definition: {
          ar: "مكوّن شاشة جزئي يستضيفه نشاط بدورة حياة مزدوجة.",
          en: "A partial-screen component hosted by an activity with dual lifecycle.",
        },
      },
      {
        term: "التشغيل البيني (Interoperability)",
        definition: {
          ar: "دمج Compose وعروض تقليدية في شاشة واحدة.",
          en: "Combining Compose and legacy Views in one screen.",
        },
      },
      {
        term: "ربط العرض (View Binding)",
        definition: {
          ar: "مراجع آمنة النوع مولدة لعناصر XML.",
          en: "Generated type-safe references to XML elements.",
        },
      },
      {
        term: "المحوّل (Adapter)",
        definition: {
          ar: "يربط بيانات بصفوف RecyclerView معاد استخدامها.",
          en: "Binds data to reused RecyclerView rows.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class SkillAdapter(private val items: List<Skill>) :\n    RecyclerView.Adapter<SkillAdapter.Holder>() {\n    class Holder(val binding: ItemSkillBinding) :\n        RecyclerView.ViewHolder(binding.root)\n    override fun onBindViewHolder(holder: Holder, position: Int) {\n        holder.binding.title.text = items[position].title\n    }\n    override fun getItemCount() = items.size\n}",
    quiz: [
      {
        questionAr: "شظية في مكدس الرجوع وعرضها مدمر ومرجع ربطها باقٍ. خطر؟",
        questionEn:
          "A fragment on the back stack, its view destroyed, binding reference retained. Risk?",
        optionsAr: [
          "لا خطر؛ الربط يبقى صالحًا دائمًا",
          "الخطر فقط بطء رسم",
          "النظام يصفّر المراجع تلقائيًا دائمًا",
          "تسرب ذاكرة الشاشة وانهيارات عند استخدام عرض ميت",
        ],
        optionsEn: [
          "No risk; binding stays valid always",
          "Only drawing slowness",
          "The system always nulls references automatically",
          "Screen memory leak and crashes using a dead view",
        ],
        answer: 3,
        explanationAr: "دورة عرض الشظية منفصلة؛ الربط يُصفّر في onDestroyView.",
        explanationEn:
          "Fragment view lifecycle is separate; null binding in onDestroyView.",
      },
      {
        questionAr:
          "تطبيق قديم يعمل وتريد شاشة جديدة بـCompose دون كسره. جسر صحيح؟",
        questionEn:
          "A working old app needs a new Compose screen without breaking it. Correct bridge?",
        optionsAr: [
          "ComposeView داخل Fragment قائم",
          "إعادة كتابة التطبيق كله فورًا",
          "حذف كل الشظايا دفعة واحدة",
          "شاشة ويب بدل أصلية دائمًا",
        ],
        optionsEn: [
          "ComposeView inside an existing Fragment",
          "Rewrite the whole app immediately",
          "Delete all fragments at once",
          "A web screen instead of native always",
        ],
        answer: 0,
        explanationAr: "ترحيل تدريجي شاشة شاشة يحمي المنتج العامل.",
        explanationEn:
          "Gradual screen-by-screen migration protects the working product.",
      },
      {
        questionAr: "خريطة متخصصة بلا بديل Compose داخل شاشة Compose. أداة؟",
        questionEn:
          "A specialized map with no Compose equivalent inside a Compose screen. Tool?",
        optionsAr: [
          "صورة ثابتة للخريطة دائمًا",
          "AndroidView يستضيف العنصر التقليدي",
          "حذف الخريطة من المنتج",
          "نشاط منفصل لكل خريطة حتمًا",
        ],
        optionsEn: [
          "A static map image always",
          "AndroidView hosting the legacy element",
          "Delete the map from the product",
          "A separate activity per map necessarily",
        ],
        answer: 1,
        explanationAr: "AndroidView جسر عكسي لعناصر تقليدية لا بديل لها بعد.",
        explanationEn:
          "AndroidView is the reverse bridge for legacy elements without equivalents yet.",
      },
      {
        questionAr:
          "مشروع يعمل على جهازك بلا اختبار تدوير أو ليلي أو RTL. حكم مهني؟",
        questionEn:
          "A project works on your device untested for rotation, dark, or RTL. Professional verdict?",
        optionsAr: [
          "منجز تمامًا ما دام يعمل مرة",
          "الاختبار رفاهية للمشاريع الصغيرة",
          "غير مثبت؛ قائمة تحقق قبول قبل اعتبار الإنجاز",
          "المستخدمون سيختبرون عنك",
        ],
        optionsEn: [
          "Fully done as long as it runs once",
          "Testing is a luxury for small projects",
          "Unproven; an acceptance checklist before calling it done",
          "Users will test for you",
        ],
        answer: 2,
        explanationAr:
          "معيار الإنتاج صمود أمام حالات حقيقية لا تشغيل سعيد واحد.",
        explanationEn:
          "Production bar is surviving real cases, not one happy run.",
      },
    ],
  },
];
