import type { CourseLesson } from "@/data/course-types";

export const flutterUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "flutter-ci-cd-store-release",
    titleAr:
      "التكامل والتسليم المستمران وإصدار المتاجر في `Flutter`: من دفع الشيفرة إلى إطلاق مرحلي آمن",
    titleEn:
      "CI/CD and store release in Flutter: from pushing code to a safe staged rollout",
    summaryAr:
      "الدرس الخامس في وحدة إنتاج `Flutter`، بعد وحدتين في المسار الموجّه ودروس الحركة والقنوات والأداء والبيئات. الإصدار اليدوي من جهاز مطور واحد وصفة أخطاء: بناء نُسي اختباره، أو رقم إصدار مكرر، أو توقيع بمفتاح خاطئ، أو سر تسرب في سجل. هنا نبني خط أنابيب (`CI/CD`) على `GitHub Actions` أو `Codemagic` يفحص ويلنّت ويختبر ويبني تلقائيًا عند كل دفع، ويدير الإصدارات وأرقام البناء بانضباط، ويوقع حزم `Android` و`iOS` بمفاتيح محفوظة في أسرار خط الأنابيب لا في المستودع. ثم نمر بصدق عبر حسابات المتاجر ورسومها ومراجعتها، ونطلق مرحليًا لنسبة مستخدمين مع مراقبة أعطال تتيح الإيقاف قبل انتشار ضرر، بدل إطلاق كامل أعمى.",
    summaryEn:
      "The fifth lesson of Flutter's production unit, after two units in the guided path and the motion, channels, performance, and environments lessons. Manual release from one developer's machine is a recipe for errors: a build whose tests were forgotten, a duplicated version number, signing with the wrong key, or a secret leaked in a log. Here we build a CI/CD pipeline on GitHub Actions or Codemagic that checks, lints, tests, and builds automatically on every push, manages versions and build numbers with discipline, and signs Android and iOS bundles with keys kept in pipeline secrets, not the repository. We then pass honestly through store accounts, fees, and review, and roll out in stages to a percentage of users with crash monitoring enabling a halt before harm spreads, instead of a blind full launch.",
    duration: "135 دقيقة",
    source: "https://docs.flutter.dev/deployment/cd",
    prerequisitesAr: [
      "إتمام وحدتي `Flutter` الأولى والثانية في المسار الموجّه ودروس هذه الوحدة الأربعة السابقة، خاصة البيئات والأسرار.",
      "معرفة أساسية بـ`Git` وطلبات الدمج، لأن خط الأنابيب يبنى حول دفعات ومراجعات لا حول جهاز فردي.",
      "فهم أن المتاجر تراجع التطبيقات وتفرض حسابات مطور ورسومًا وقواعد محتوى وخصوصية يجب احترامها.",
    ],
    prerequisitesEn: [
      "Flutter Units 1 and 2 completed in the guided path, plus this unit's four previous lessons, especially environments and secrets.",
      "Basic knowledge of Git and pull requests, because the pipeline is built around pushes and reviews, not an individual machine.",
      "Understanding that stores review apps and impose developer accounts, fees, and content and privacy rules to respect.",
    ],
    objectivesAr: [
      "بناء خط `CI` يفحص التنسيق والتحليل والاختبارات والبناء عند كل دفع وطلب دمج، ويفشل بصوت عال عند كسر.",
      "إدارة أرقام إصدار وبناء متزايدة لا تتكرر، وربط كل بناء متجر بوسم شيفرة وملاحظات إصدار.",
      "توقيع `Android` و`iOS` بمفاتيح وشهادات في أسرار خط الأنابيب، مع خطة فقدان مفتاح لا تدمر التطبيق.",
      "التحضير الصادق لحسابات المتاجر ورسومها ومراجعتها وبيانات الخصوصية دون وعود زائفة بمواعيد قبول.",
      "إطلاق مرحلي بنسبة مستخدمين مع مراقبة أعطال ومؤشرات إيقاف معلنة قبل بدء الإطلاق.",
    ],
    objectivesEn: [
      "Build a CI pipeline checking formatting, analysis, tests, and build on every push and pull request, failing loudly on breakage.",
      "Manage monotonically increasing version and build numbers that never repeat, tying each store build to a code tag and release notes.",
      "Sign Android and iOS with keys and certificates in pipeline secrets, with a key-loss plan that does not destroy the app.",
      "Prepare honestly for store accounts, fees, review, and privacy declarations without false promises about acceptance timing.",
      "Roll out in stages to a user percentage with crash monitoring and halt indicators declared before rollout begins.",
    ],
    explanationAr: [
      "الإصدار اليدوي يفشل بطرق مملة ومتكررة: بناء من جهاز فيه تعديلات غير مدفوعة، واختبارات لم تشغّل لأن الوقت ضاق، ورقم بناء مكرر يرفضه المتجر، وتوقيع بمفتاح تصحيح بدل مفتاح إصدار، ونسخة إنتاج تشير لبيئة تجريب. **التكامل المستمر** (`CI`) ينقل هذه الخطوات إلى خادم محايد ينفذها بالترتيب نفسه عند كل دفع: تثبيت تبعيات مقفلة الإصدارات، وفحص تنسيق، وتحليل ثابت (`flutter analyze`)، واختبارات وحدة وودجت، وبناء تحقق. إن فشل أي خطوة فشل خط الأنابيب ومنع الدمج، فيصبح «يعمل على جهازي» ادعاء لا قيمة له أمام بناء نظيف قابل لإعادة الإنتاج. و**التسليم المستمر** (`CD`) يمد الخطوة أبعد: بناء حزم موقعة ورفعها لقنوات اختبار أو متاجر بخطوات مؤتمتة موثقة، لا بنقرات ذاكرة بشرية ليلة إصدار.",
      "اختيار المنصة قرار عملي لا عقائدي. `GitHub Actions` مناسب حين شيفرتك على `GitHub` وتريد خطوطًا مرنة بملفات `YAML` في المستودع، مع انتباه أن بناء `iOS` يحتاج مشغلات `macOS` أغلى زمنًا وكلفة. و`Codemagic` متخصص في تطبيقات الجوال فيختصر إعداد توقيع ونشر المتاجر خاصة `iOS`. في الحالين المبادئ واحدة: إصدارات أدوات مثبتة لا عائمة تتغير تحتك، وذاكرة تخزين للتبعيات تسرع دون كسر حتمية، وأسرار في مخزن أسرار المنصة لا في ملفات المستودع ولا سجلات البناء، وخطوات سريعة أولًا — تحليل واختبارات وحدة قبل بناءات منصات طويلة — ليفشل الخط مبكرًا رخيصًا. وخط أنابيب بطيء جدًا يعلّم الفريق تجاهله؛ السرعة المعقولة جزء من انضباطه لا رفاهية.",
      "التوقيع والإصدارات قلب الإصدار الآمن. كل بناء متجر يحتاج رقم إصدار مرئيًا للمستخدم (`versionName`/`CFBundleShortVersionString`) ورقم بناء متزايدًا لا يتكرر أبدًا (`versionCode`/`CFBundleVersion`) يرفض المتجر دونه أو بتكراره، ويربط بوسم (`Tag`) في الشيفرة وملاحظات إصدار تخبر المستخدم والفريق ما تغير. توقيع `Android` بمفتاح رفع (`Upload Key`) يحتفظ به في أسرار خط الأنابيب مع نسخة احتياطية آمنة، ويفضل تفعيل توقيع `Play` المدارة من `Google` فيقل أثر فقدان مفتاح الرفع. وتوقيع `iOS` بشهادات وملفات تزويد (`Provisioning Profiles`) تدار بحساب مطور `Apple` وتؤتمت بأدوات معروفة أو إدارة تلقائية في `Xcode`/`Codemagic`. فقدان مفتاح توقيع دون خطة قد يعني عجزًا عن تحديث تطبيقك المنشور؛ عامل المفاتيح بوصفها أصول شركة لا ملفات على سطح مكتب مطور واحد.",
      "والمتاجر بوابة بقواعد ورسوم يجب قولها بصدق منذ البداية: حساب مطور `Google Play` رسم تسجيل لمرة واحدة، وبرنامج مطور `Apple` اشتراك سنوي، والمبالغ والشروط تتغير فراجع صفحاتهما الرسمية عند التسجيل ولا تبن خطتك على رقم سمعته. المراجعة ليست ختمًا فوريًا: قد تستغرق أيامًا، وقد ترفض لأسباب خصوصية أو أذونات غير مبررة أو بيانات وصفية مضللة أو حساب اختبار ناقص للمراجع، فحضّر سياسة خصوصية صادقة وتصريحات بيانات دقيقة وحساب مراجعة يعمل وشرح أذونات واضحًا قبل الرفع. وبعد القبول لا تطلق للجميع دفعة واحدة: **إطلاق مرحلي** لنسبة صغيرة ثم توسع بمراقبة أعطال ومؤشرات أداء وتقييمات، مع عتبات إيقاف معلنة مسبقًا — ارتفاع أعطال فوق خط أساس مثلًا — وقدرة إيقاف الإطلاق أو إصلاح عاجل. مراقبة أعطال إنتاجية بأداة معروفة تربط كل عطل بإصداره وجهازه وخطواته هي عينك بعد الإطلاق؛ بدونها أنت أعمى إلا من تقييمات غاضبة.",
    ],
    explanationEn: [
      "Manual release fails in dull, repeated ways: a build from a machine with unpushed changes, tests not run because time was tight, a duplicated build number the store rejects, signing with a debug key instead of a release key, a production build pointing at staging. **Continuous integration** moves these steps to a neutral server executing them in the same order on every push: installing version-locked dependencies, format checking, static analysis (flutter analyze), unit and widget tests, and a verification build. If any step fails, the pipeline fails and blocks merging, making 'works on my machine' a worthless claim before a clean reproducible build. **Continuous delivery** extends further: building signed bundles and uploading them to test channels or stores through documented automated steps, not human-memory clicks on release night.",
      "Platform choice is practical, not doctrinal. GitHub Actions suits code on GitHub wanting flexible pipelines as YAML files in the repository, noting iOS builds need macOS runners costlier in time and money. Codemagic specializes in mobile apps, abbreviating signing and store-publishing setup, especially iOS. Either way principles are one: pinned tool versions, not floating ones changing beneath you; dependency caching that speeds without breaking determinism; secrets in the platform secret store, not repository files or build logs; and fast steps first—analysis and unit tests before long platform builds—so the pipeline fails early and cheaply. A pipeline that is too slow teaches the team to ignore it; reasonable speed is part of its discipline, not a luxury.",
      "Signing and versioning are the heart of safe release. Every store build needs a user-visible version (versionName/CFBundleShortVersionString) and a monotonically increasing build number (versionCode/CFBundleVersion) never repeated, without which or repeating which the store rejects, tied to a code tag and release notes telling users and team what changed. Android signing uses an upload key kept in pipeline secrets with a secure backup, preferably with Google-managed Play signing so losing the upload key hurts less. iOS signing uses certificates and provisioning profiles managed under an Apple developer account and automated with known tools or automatic management in Xcode/Codemagic. Losing a signing key without a plan can mean inability to update your published app; treat keys as company assets, not files on one developer's desktop.",
      "Stores are a gate with rules and fees to state honestly from the start: a Google Play developer account has a one-time registration fee, the Apple Developer Program is an annual subscription, and amounts and terms change, so check their official pages at registration and do not build your plan on a number you heard. Review is not an instant stamp: it may take days and may reject for privacy, unjustified permissions, misleading metadata, or an incomplete reviewer test account, so prepare an honest privacy policy, accurate data declarations, a working review account, and clear permission explanations before uploading. After acceptance, do not launch to everyone at once: **staged rollout** to a small percentage, then expand while monitoring crashes, performance indicators, and ratings, with halt thresholds declared in advance—crash rate rising above baseline, say—and ability to halt rollout or hotfix. Production crash monitoring with a known tool tying each crash to its release, device, and steps is your eye after launch; without it you are blind except for angry ratings.",
    ],
    sections: [
      {
        title: {
          ar: "خط `CI` يفشل مبكرًا: تنسيق وتحليل واختبار وبناء عند كل دفع",
          en: "A CI pipeline failing early: format, analyze, test, and build on every push",
        },
        paragraphs: {
          ar: [
            "رتّب خطوات خط الأنابيب من الأرخص والأسرع إلى الأغلى: فحص تنسيق وتحليل ثابت في ثوان، ثم اختبارات وحدة وودجت في دقائق، ثم بناءات منصات عند الحاجة أو على فروع الإصدار. فشل مبكر رخيص يوفر زمن مشغلات وانتظار فريق، ورسالة فشل واضحة تخبر صاحب الدفع أي خطوة كسرت ولماذا. وثبّت إصدار `Flutter` في الخط كما في أجهزة الفريق، لأن بناء اليوم بأداة وغدًا بأخرى دون قرار يجعل الفشل الغامض ضيفًا دائمًا؛ ترقية الأدوات مهمة مقصودة تراجع وتختبر، لا مفاجأة صباحية. واحمِ الفرع الرئيسي بقاعدة: لا دمج وخط الأنابيب أحمر، مهما بدا التغيير صغيرًا، لأن استثناء واحدًا يعلم الفريق أن الأحمر قابل للتجاهل دائمًا.",
            "اختبارات خط الأنابيب يجب أن تكون حتمية وسريعة: لا اعتماد على شبكة حقيقية ولا زمن جدار ولا ترتيب عشوائي، وإلا صارت متقلبة (`Flaky`) تفشل بلا سبب فيتجاهلها الفريق ثم يفوتها كسر حقيقي. عالج التقلب بجدية إصلاح أو عزل مؤقت موثق بمالك وتاريخ، لا بإعادة تشغيل حتى تنجح. واجعل تقارير الاختبار والتغطية مرئية في طلب الدمج، وبناءات التحقق تنتج حزمًا قابلة للفحص عند الحاجة. المثال خط `GitHub Actions` كامل الأساسيات: تثبيت مثبت الإصدار، وتنسيق، وتحليل، واختبار، وبناء `Android` تحقق، بلا أسرار في هذا الجزء العام.",
          ],
          en: [
            "Order pipeline steps from cheapest and fastest to most expensive: format check and static analysis in seconds, then unit and widget tests in minutes, then platform builds when needed or on release branches. Early cheap failure saves runner time and team waiting, and a clear failure message tells the pusher which step broke and why. Pin the Flutter version in the pipeline as on team machines, because building today with one tool and tomorrow with another without a decision makes mysterious failure a permanent guest; tool upgrades are deliberate tasks reviewed and tested, not morning surprises. Protect the main branch with a rule: no merging while the pipeline is red, however small the change looks, because one exception teaches the team red is always ignorable.",
            "Pipeline tests must be deterministic and fast: no dependence on real network, wall-clock time, or random order, or they become flaky, failing without cause until the team ignores them and a real break slips through. Treat flakiness with serious fixing or documented temporary quarantine with owner and date, not rerunning until green. Make test and coverage reports visible in the pull request, and verification builds produce inspectable bundles when needed. The example is a complete-basics GitHub Actions pipeline: pinned installation, format, analysis, tests, and an Android verification build, with no secrets in this public part.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:

# ألغِ التشغيلات المستبدلة على المرجع نفسه لتوفير الدقائق.
concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up Flutter (pinned version)
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.35.0' # ثبّت؛ ورقِّ بقصد
          channel: stable
          cache: true

      - name: Install dependencies (locked)
        run: flutter pub get

      - name: Format check
        run: dart format --output=none --set-exit-if-changed .

      - name: Static analysis
        run: flutter analyze

      - name: Tests
        run: flutter test --coverage

      - name: Verification build (Android, unsigned debug
          is not a release; this only proves it compiles)
        run: flutter build apk --debug

# قواعد حول هذا الخط:
# - حماية فرع: لا دمج وCI أحمر.
# - خطوات سريعة أولًا: تنسيق/تحليل قبل بناءات طويلة.
# - اختبارات حتمية: لا شبكة حقيقية ولا ساعة جدار.
# - اختبارات متقلبة تُصلح أو تُعزل بمالك وتاريخ،
#   ولا تُعاد حتى الخضرة أبدًا.
# - تحقق iOS يحتاج مهمة مشغّل macOS؛ أضفها على
#   فروع إصدار إن أهمت الكلفة ودائمًا قبل المتجر.`,
          explanation: {
            ar: "خط سريع الفشل بإصدار أدوات مثبت وخطوات مرتبة كلفة وحماية فرع تمنع دمج الأحمر، واختبارات حتمية لا تتقلب بلا سبب.",
            en: "A fast-failing pipeline with pinned tool version, cost-ordered steps, and branch protection blocking red merges, with deterministic tests that do not flake without cause.",
          },
          expectedOutput: `# كل دفع وطلب دمج: تنسيق وتحليل واختبارات
# وبناء تحقق ترجمة يعمل تلقائيًا.
# خط أحمر يحجب الدمج حتى الإصلاح؛ وأخضر
# يثبت بناء نظيفًا قابلًا لإعادة الإنتاج لا «جهازي».`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار متقلب يعلّم الفريق تجاهل الأحمر",
            en: "Warning: a flaky test teaches the team to ignore red",
          },
          body: {
            ar: "اختبار يفشل عشوائيًا وينجح بإعادة التشغيل أخطر من غيابه، لأنه يدرب الجميع على أن فشل خط الأنابيب ضجيج. أصلح سبب التقلب — شبكة أو زمن أو ترتيب — أو اعزله مؤقتًا بمالك وتاريخ إصلاح معلن.",
            en: "A test failing randomly and passing on rerun is more dangerous than its absence, because it trains everyone that pipeline failure is noise. Fix the flakiness cause—network, time, or order—or quarantine it temporarily with an owner and declared fix date.",
          },
        },
      },
      {
        title: {
          ar: "إصدارات وتوقيع بلا مفاجآت: أرقام متزايدة ومفاتيح في الأسرار",
          en: "Versioning and signing without surprises: increasing numbers, keys in secrets",
        },
        paragraphs: {
          ar: [
            "انضباط الإصدار يبدأ من `pubspec.yaml`: صيغة `version: 1.4.0+27` تحمل إصدارًا مرئيًا ورقم بناء بعد علامة الجمع، وكل رفع متجر يزيد رقم البناء حتمًا ولو لم يتغير الإصدار المرئي، لأن المتجر يرفض التكرار ويحتاج تمييز كل حزمة. اربط كل إصدار بوسم `Git` وملاحظات إصدار مكتوبة للمستخدم بلغة بشرية — ما الجديد وما أصلح — لا رسائل دفع داخلية منسوخة. وأتمت زيادة رقم البناء في خط الأنابيب أو سكربت إصدار موثق حتى لا تعتمد على ذاكرة إنسان ليلة رفع. إصدار بلا وسم وملاحظات يجعل سؤال «ما الذي في نسخة المتجر الحالية بالضبط؟» بحثًا أثريًا وقت حادث.",
            "والتوقيع يعامل أصولًا لا ملفات عابرة. مفتاح رفع `Android` وملف مخزنه وكلمات مروره تحفظ في أسرار خط الأنابيب مشفرة، مع نسخة احتياطية آمنة خارج جهاز فرد، ويفضل توقيع `Play` المدارة فيستطيع `Google` إعادة تعيين مفتاح رفع مفقود بإجراءات موثقة بدل موت التطبيق. شهادات `iOS` وملفات تزويدها تدار بحساب الفريق وتؤتمت، وانتهاؤها يراقب قبل أن يكسر إصدارًا عاجلًا. لا مفتاح ولا كلمة مرور في مستودع الشيفرة أبدًا، وفحص أسرار آلي في خط الأنابيب يمنع تسربًا بالخطأ، وسجلات بناء تراجع حتى لا تطبع الأسرار نصًا. من يملك مفاتيح التوقيع يملك هوية تطبيقك في المتجر؛ احمها بهذا المستوى من الجدية.",
          ],
          en: [
            "Version discipline starts in pubspec.yaml: the form version: 1.4.0+27 carries a visible version and a build number after the plus, and every store upload must increase the build number even if the visible version is unchanged, because the store rejects repeats and needs to distinguish every bundle. Tie each release to a Git tag and release notes written for users in human language—what is new, what is fixed—not copied internal commit messages. Automate build-number increment in the pipeline or a documented release script so it never depends on human memory on upload night. A release without tag and notes makes 'exactly what is in the current store version?' archaeological research during an incident.",
            "Signing is treated as assets, not passing files. The Android upload key, its keystore file, and passwords live encrypted in pipeline secrets with a secure backup outside one individual's machine, preferably with Google-managed Play signing so a lost upload key can be reset through documented procedures instead of app death. iOS certificates and provisioning profiles are managed under the team account and automated, with expiry monitored before it breaks an urgent release. No key or password ever enters the code repository, automated secret scanning in the pipeline prevents accidental leaks, and build logs are reviewed so secrets never print as text. Whoever holds signing keys holds your app's store identity; protect them at that level of seriousness.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# pubspec.yaml (مقتطف)
# version: 1.4.0+27
#   1.4.0 = إصدار مرئي للمستخدم
#   27 = رقم بناء؛ يجب أن يزيد عند كل رفع
#           متجر وإن بقي 1.4.0 نفسه.

# .github/workflows/release.yml (مقتطف)
name: Release Android
on:
  workflow_dispatch:
  push:
    tags: ['v*.*.*']

jobs:
  build-android:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.35.0'
          channel: stable
          cache: true
      - run: flutter pub get
      - run: flutter analyze
      - run: flutter test

      # مواد التوقيع من أسرار الخط فقط.
      # لا سر يُرفع أو يُطبع بالسجلات.
      - name: Decode upload keystore from secrets
        env:
          KEYSTORE_BASE64: \${{ secrets.ANDROID_KEYSTORE_BASE64 }}
        run: |
          echo "$KEYSTORE_BASE64" | base64 --decode \\
            > android/upload-keystore.jks

      - name: Build signed app bundle
        env:
          KEYSTORE_PASSWORD: \${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          KEY_ALIAS: \${{ secrets.ANDROID_KEY_ALIAS }}
          KEY_PASSWORD: \${{ secrets.ANDROID_KEY_PASSWORD }}
        run: |
          flutter build appbundle --release \\
            --flavor prod -t lib/main_prod.dart

      - uses: actions/upload-artifact@v4
        with:
          name: app-release-aab
          path: build/app/outputs/bundle/prodRelease/*.aab

# انضباط إصدار حول سير العمل هذا:
# - وسّم v1.4.0 على الالتزام المبني بالضبط.
# - ملاحظات إصدار بلغة بشرية لا نسخ التزامات.
# - فضّل توقيع Play بإدارة Google؛ وانسخ مفتاح
#   الرفع بأمان خارج جهاز شخص واحد.
# - مسح أسرار في CI؛ والمفاتيح لا تدخل المستودع أبدًا.`,
          explanation: {
            ar: "رقم بناء متزايد حتمًا ووسم وملاحظات لكل إصدار، ومواد توقيع من أسرار خط الأنابيب فقط لا مستودع ولا سجلات، مع توقيع متجر مدار يخفف أثر فقدان مفتاح.",
            en: "A build number that must increase, a tag and notes per release, and signing material from pipeline secrets only—never repository or logs—with managed store signing softening key loss.",
          },
          expectedOutput: `# وسم v1.4.0 يبني .aab موقعة تلقائيًا
# من مشغّل نظيف واختبارات خضراء وأسرار غير مطبوعة.
# المنتج والوسم والملاحظات تجيب بالضبط عما
# شُحن؛ ورقم بناء مكرر لا يصل المتجر أبدًا.`,
        },
        table: {
          title: {
            ar: "جدول قرار: محطات الإصدار وأدلة جاهزيتها",
            en: "Decision table: release stations and their readiness evidence",
          },
          headers: {
            ar: ["المحطة", "ما يحدث", "دليل الجاهزية"],
            en: ["Station", "What happens", "Readiness evidence"],
          },
          rows: [
            {
              cellsAr: [
                "طلب دمج",
                "تنسيق وتحليل واختبارات وبناء تحقق آليًا",
                "خط أنابيب أخضر وحماية فرع تمنع الأحمر",
              ],
              cellsEn: [
                "Pull request",
                "Format, analysis, tests, verification build automatically",
                "Green pipeline; branch protection blocks red",
              ],
            },
            {
              cellsAr: [
                "قناة اختبار داخلي",
                "حزمة موقعة لفريق ومختبرين موثوقين",
                "تثبيت فعلي على أجهزة حقيقية وملاحظات مسجلة",
              ],
              cellsEn: [
                "Internal test track",
                "Signed bundle for team and trusted testers",
                "Real-device installation and recorded feedback",
              ],
            },
            {
              cellsAr: [
                "رفع للمتجر ومراجعة",
                "بيانات وصفية وخصوصية وحساب مراجعة وشرح أذونات",
                "سياسة خصوصية صادقة وتصريحات بيانات دقيقة",
              ],
              cellsEn: [
                "Store upload and review",
                "Metadata, privacy, review account, permission explanations",
                "Honest privacy policy and accurate data declarations",
              ],
            },
            {
              cellsAr: [
                "إطلاق مرحلي",
                "نسبة صغيرة من المستخدمين ثم توسع تدريجي",
                "مراقبة أعطال وعتبات إيقاف معلنة مسبقًا",
              ],
              cellsEn: [
                "Staged rollout",
                "Small user percentage, then gradual expansion",
                "Crash monitoring and pre-declared halt thresholds",
              ],
            },
            {
              cellsAr: [
                "إطلاق كامل ومتابعة",
                "كل المستخدمين مع مراقبة أعطال وتقييمات",
                "لوحة أعطال مرتبطة بالإصدار وخطة إصلاح عاجل",
              ],
              cellsEn: [
                "Full rollout and follow-up",
                "All users with crash and rating monitoring",
                "Release-linked crash dashboard and hotfix plan",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مفاتيح التوقيع هوية تطبيقك في المتجر",
            en: "Security: signing keys are your app's store identity",
          },
          body: {
            ar: "من يملك مفتاح التوقيع يستطيع نشر تحديثات باسم تطبيقك، ومن يفقده دون خطة قد يعجز عن تحديثه أصلًا. أسرار خط أنابيب مشفرة، ونسخة احتياطية آمنة، وتوقيع متجر مدار حيث أمكن، ولا مفتاح في مستودع أبدًا.",
            en: "Whoever holds the signing key can publish updates in your app's name, and whoever loses it without a plan may be unable to update it at all. Encrypted pipeline secrets, a secure backup, managed store signing where possible, and no key in the repository ever.",
          },
        },
      },
      {
        title: {
          ar: "المتاجر بصدق وإطلاق مرحلي بمراقبة أعطال",
          en: "Stores honestly, and staged rollout with crash monitoring",
        },
        paragraphs: {
          ar: [
            "حضّر للمتجر قبل أن يضغط موعد إطلاق: حساب مطور ببيانات صحيحة، ورسومه واشتراكه السنوي حيث ينطبق مدفوعة بوسيلة مشروعة، وسياسة خصوصية منشورة بعنوان ثابت تشرح بياناتك فعلًا، وتصريحات بيانات وأذونات مطابقة لسلوك التطبيق الحقيقي لا أمنياته، ولقطات ووصف لا يعدان بما لا يفعله التطبيق، وحساب مراجعة يعمل ببيانات تجريبية إن كان خلف تسجيل دخول. الرفض شائع وليس نهاية العالم؛ اقرأ سببه بدقة وأصلح الجذر ورد باحترام ووضوح، ولا تحاول التحايل على قاعدة خصوصية أو أذونات لأن العقوبة قد تكون إيقاف حساب لا رفض نسخة. وخطط زمنيًا بصدق: مراجعة قد تستغرق أيامًا، فلا تعلن موعد إطلاق عامًا قبل قبول النسخة فعلًا.",
            "بعد القبول يبدأ الإطلاق لا ينتهي. أطلق مرحليًا لنسبة صغيرة من المستخدمين، وراقب أعطال الإصدار الجديد مقارنة بخط أساس السابق، ومؤشرات أداء رئيسية، وتقييمات وبلاغات، ثم وسّع النسبة بخطوات إن بقيت المؤشرات سليمة. عتبات الإيقاف تعلن قبل البدء: إن تجاوزت الأعطال نسبة متفقًا عليها أو ظهر عطل مانع لميزة جوهرية، يوقف الإطلاق ويجهز إصلاح عاجل برقم بناء جديد وملاحظات واضحة. أداة مراقبة أعطال إنتاجية تربط كل عطل بإصداره ونوع جهازه ونظام تشغيله وتتبع مكدسه، وتحترم خصوصية المستخدم بلا بيانات حساسة في تقاريرها. إطلاق كامل فوري بلا مراقبة مقامرة بمستخدمين وثقوا بك؛ إطلاق مرحلي مراقب هندسة تحترمهم.",
          ],
          en: [
            "Prepare for the store before a launch date pressures you: a developer account with correct details, its fees and annual subscription where applicable paid by legitimate means, a published privacy policy at a stable address explaining your actual data practices, data and permission declarations matching the app's real behavior not its wishes, screenshots and description promising nothing the app does not do, and a working review account with test data if it sits behind login. Rejection is common and not the end of the world; read its reason precisely, fix the root, and reply respectfully and clearly, never circumventing a privacy or permission rule because the penalty may be account suspension, not version rejection. Plan time honestly: review may take days, so do not announce a public launch date before the version is actually accepted.",
            "After acceptance, launch begins rather than ends. Roll out in stages to a small percentage of users, monitor the new release's crashes against the previous baseline, key performance indicators, ratings, and reports, then expand the percentage in steps while indicators stay healthy. Halt thresholds are declared before starting: if crashes exceed an agreed rate or a blocking defect in a core feature appears, rollout halts and a hotfix is prepared with a new build number and clear notes. A production crash-monitoring tool ties each crash to its release, device type, operating system, and stack trace, respecting user privacy with no sensitive data in reports. Instant full launch without monitoring gambles with users who trusted you; monitored staged rollout is engineering that respects them.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// release_readiness.dart
// قائمة قبل رفع مرمزة بيانات: كل بند يجب أن
// يكون صحيحًا قبل محاولة تقديم متجر.
class ReleaseChecklist {
  const ReleaseChecklist({
    required this.ciGreenOnReleaseCommit,
    required this.buildNumberIncreased,
    required this.taggedInGit,
    required this.releaseNotesWritten,
    required this.privacyPolicyCurrent,
    required this.dataDeclarationsAccurate,
    required this.reviewAccountWorks,
    required this.crashMonitoringVerified,
    required this.rolloutPlanDeclared,
  });

  final bool ciGreenOnReleaseCommit;
  final bool buildNumberIncreased;
  final bool taggedInGit;
  final bool releaseNotesWritten;
  final bool privacyPolicyCurrent;
  final bool dataDeclarationsAccurate;
  final bool reviewAccountWorks;
  final bool crashMonitoringVerified;
  final bool rolloutPlanDeclared;

  List<String> get missing => [
        if (!ciGreenOnReleaseCommit) 'CI green on release commit',
        if (!buildNumberIncreased) 'build number increased',
        if (!taggedInGit) 'git tag for this release',
        if (!releaseNotesWritten) 'human release notes',
        if (!privacyPolicyCurrent) 'current privacy policy',
        if (!dataDeclarationsAccurate) 'accurate data declarations',
        if (!reviewAccountWorks) 'working reviewer account',
        if (!crashMonitoringVerified) 'crash monitoring verified',
        if (!rolloutPlanDeclared) 'staged rollout plan declared',
      ];

  bool get readyToSubmit => missing.isEmpty;
}

// خطة طرح مرحلي (أعلن العتبات قبل البدء):
//   مرحلة 1: 5% مستخدمين وراقب 24 ساعة
//   مرحلة 2: 25% وراقب 24 ساعة
//   مرحلة 3: 50% ثم 100%
//   أوقف إن: هبط معدل الخلو من الانهيار أسفل خط أساس
//            الإصدار السابق أو ظهر عائق ميزة أساسية.
//   مسار إصلاح عاجل: رقم بناء جديد وملاحظات ومراجعة معجلة
//   تُطلب عند إلحاح حقيقي مبرر فقط.`,
          explanation: {
            ar: "قائمة جاهزية قابلة للفحص قبل الرفع وخطة إطلاق مرحلي بعتبات إيقاف معلنة مسبقًا، فلا يتحول الإطلاق إلى مقامرة بلا عين مراقبة.",
            en: "A checkable pre-upload readiness list and a staged rollout plan with pre-declared halt thresholds, so launch never becomes a gamble without a monitoring eye.",
          },
          expectedOutput: `// التقديم محجوب حتى يصح كل بند قائمة.
// الطرح يتوسع 5% -> 25% -> 50% -> 100% فقط ما دامت
// مؤشرات الانهيار عند خط الأساس أو أفضل؛
// وخرق عتبة يوقف الطرح لإصلاح عاجل.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة صادقة: رسوم ومراجعة المتاجر جزء من المنتج",
            en: "Honest note: store fees and review are part of the product",
          },
          body: {
            ar: "حسابات المطور رسوم تسجيل أو اشتراك سنوي بحسب المتجر، والمراجعة قد تستغرق أيامًا وترفض لأسباب يجب إصلاحها لا التحايل عليها. راجع الصفحات الرسمية الحالية للرسوم والشروط عند التسجيل، وخطط زمن إطلاقك حول مراجعة حقيقية لا قبول فوري متخيل.",
            en: "Developer accounts carry registration fees or annual subscriptions depending on the store, and review may take days and reject for reasons to fix, not circumvent. Check the current official pages for fees and terms at registration, and plan launch timing around real review, not imagined instant acceptance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "مفتاح توقيع أو كلمة مروره في مستودع الشيفرة",
          en: "A signing key or its password in the code repository",
        },
        body: {
          ar: "مفتاح توقيع مسرب يعني تحديثات مزورة باسم تطبيقك أو ابتزازًا، وحذفه من آخر دفع لا يمحوه من تاريخ المستودع والنسخ. أسرار خط أنابيب مشفرة ونسخة احتياطية آمنة وفحص أسرار آلي، وإن تسرب مفتاح فتعامل معه حادث أمني كاملًا لا خطأ عابرًا.",
          en: "A leaked signing key means forged updates in your app's name or extortion, and deleting it from the latest push does not erase it from repository history and clones. Encrypted pipeline secrets, a secure backup, and automated secret scanning; if a key leaks, treat it as a full security incident, not a passing mistake.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إطلاق كامل فوري بلا مراقبة أعطال",
          en: "Instant full launch without crash monitoring",
        },
        body: {
          ar: "عطل مانع في إصدار يصل كل المستخدمين دفعة واحدة يتحول تقييمات منهارة وثقة مكسورة قبل أن تعلم به أصلًا. إطلاق مرحلي بنسب متدرجة ومراقبة أعطال مرتبطة بالإصدار وعتبات إيقاف معلنة يحصر الضرر في نسبة صغيرة قابلة للإصلاح.",
          en: "A blocking defect in a release reaching all users at once becomes collapsed ratings and broken trust before you even learn of it. Staged rollout in gradual percentages, release-linked crash monitoring, and declared halt thresholds confine harm to a small, fixable percentage.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وعد موعد إطلاق قبل قبول مراجعة المتجر",
          en: "Promising a launch date before store review acceptance",
        },
        body: {
          ar: "مراجعة قد تستغرق أيامًا أو ترفض لسبب خصوصية أو أذونات، فإعلان موعد عام قبل القبول يضع فريقك بين كسر وعد وتحايل خطر على القواعد. أعلن بعد القبول، وحضّر خصوصية وتصريحات وحساب مراجعة صادقة تقلل الرفض من أصله.",
          en: "Review may take days or reject over privacy or permissions, so announcing a public date before acceptance puts your team between breaking a promise and dangerously circumventing rules. Announce after acceptance, and prepare honest privacy, declarations, and review account to reduce rejection at its root.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ خط أنابيب إصدار كاملًا من دفع إلى قناة اختبار",
          en: "Build a complete release pipeline from push to test track",
        },
        prompt: {
          ar: "مشروع يبنى يدويًا من جهاز مطور ويرفع بنقرات ذاكرة. صمم خط أنابيب: فحص عند طلب الدمج، وبناء موقع عند وسم إصدار، ورفع لقناة اختبار داخلي، مع أسرار توقيع وأرقام بناء وملاحظات، ووثق ما يحدث عند فشل كل مرحلة.",
          en: "A project is built manually from a developer's machine and uploaded by memory clicks. Design a pipeline: checks on pull request, signed build on release tag, upload to an internal test track, with signing secrets, build numbers, and notes, documenting what happens when each stage fails.",
        },
        requirements: {
          ar: [
            "فحص تنسيق وتحليل واختبار عند كل طلب دمج وحماية فرع تمنع الأحمر.",
            "بناء موقع عند وسم إصدار فقط بمواد توقيع من أسرار خط الأنابيب.",
            "رقم بناء متزايد وملاحظات إصدار بشرية وربط وسم بالحزمة المرفوعة.",
            "فشل أي مرحلة يوقف ما بعدها برسالة واضحة ولا يرفع حزمة ناقصة.",
          ],
          en: [
            "Format, analysis, and test checks on every pull request, with branch protection blocking red.",
            "Signed build only on release tag, with signing material from pipeline secrets.",
            "Increasing build number, human release notes, and tag tied to the uploaded bundle.",
            "Failure of any stage halts later stages with a clear message and uploads no partial bundle.",
          ],
        },
        hint: {
          ar: "فصل خط الفحص العام بلا أسرار عن خط الإصدار بالأسرار؛ من يستطيع تشغيل الثاني ولماذا يجب أن يكون أضيق صلاحية بكثير.",
          en: "Separate the public check pipeline without secrets from the release pipeline with secrets; who can run the second, and why, must be far narrower in permission.",
        },
        solution: {
          language: "yaml",
          code: `# سيرا عمل منفصلان بالامتياز:
#
# ci.yml (كل طلب دمج وبلا أسرار):
#   فحص تنسيق -> flutter analyze -> flutter test
#   -> بناء تحقق. وحماية الفرع تحجب
#   الدمج وهو أحمر.
#
# release.yml (وسوم إصدار v*.*.* فقط وبأسرار):
name: Release
on:
  push:
    tags: ['v*.*.*']

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.35.0'
          channel: stable
          cache: true
      - run: flutter pub get
      - run: flutter analyze
      - run: flutter test
      # أي فشل أعلاه يقف هنا: لا شيء يُوقَّع
      # أو يُرفع من التزام مكسور.

      - name: Decode signing keystore from secrets
        env:
          KEYSTORE_BASE64: \${{ secrets.ANDROID_KEYSTORE_BASE64 }}
        run: |
          echo "$KEYSTORE_BASE64" | base64 --decode \\
            > android/upload-keystore.jks

      - name: Build signed bundle (prod flavor)
        env:
          KEYSTORE_PASSWORD: \${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          KEY_ALIAS: \${{ secrets.ANDROID_KEY_ALIAS }}
          KEY_PASSWORD: \${{ secrets.ANDROID_KEY_PASSWORD }}
        run: |
          flutter build appbundle --release \\
            --flavor prod -t lib/main_prod.dart

      - uses: actions/upload-artifact@v4
        with:
          name: release-\${{ github.ref_name }}
          path: build/app/outputs/bundle/prodRelease/*.aab

# انضباط موثق بجوار سيري العمل:
# - رقم بناء pubspec زِيد قبل الوسم.
# - ملاحظات إصدار مكتوبة للبشر في إصدار الوسم.
# - مسار اختبار داخلي أولًا؛ وطرح الإنتاج
#   ترقية مقصودة منفصلة لا تلقائية أبدًا.
# - مسح أسرار مفعّل؛ والمفاتيح لا تدخل المستودع أبدًا.`,
          explanation: {
            ar: "فصل فحص عام بلا أسرار عن إصدار موقع بالأسرار عند الوسم فقط، وفشل مبكر يوقف التوقيع والرفع، وترقية للإنتاج قرار مقصود منفصل لا تلقائية.",
            en: "Public secret-free checks separated from signed release on tags only, early failure halting signing and upload, and production promotion as a separate deliberate decision, never automatic.",
          },
        },
      },
      {
        title: {
          ar: "خطة إطلاق مرحلي بعتبات إيقاف وإصلاح عاجل",
          en: "A staged rollout plan with halt thresholds and a hotfix path",
        },
        prompt: {
          ar: "إصدار كبير يغير قارئ التطبيق جوهريًا ويقترح مدير إطلاقه لكل المستخدمين فور قبول المتجر. اكتب خطة إطلاق مرحلي بنسب وفترات مراقبة ومؤشرات وعتبات إيقاف ومسار إصلاح عاجل، وبررها بأرقام مخاطرة لا بانطباعات.",
          en: "A major release substantially changes the app's reader, and a manager proposes launching it to all users immediately upon store acceptance. Write a staged rollout plan with percentages, monitoring periods, indicators, halt thresholds, and a hotfix path, justifying it with risk numbers, not impressions.",
        },
        requirements: {
          ar: [
            "نسب إطلاق متدرجة وفترة مراقبة دنيا بين كل خطوة وتوسع تال.",
            "مؤشرات مقاسة: أعطال مقارنة بخط أساس وأداء وتقييمات وبلاغات جوهرية.",
            "عتبات إيقاف معلنة قبل البدء ومسؤول قرار إيقاف مسمى.",
            "مسار إصلاح عاجل برقم بناء جديد وملاحظات ومراجعة متجر واقعية الزمن.",
          ],
          en: [
            "Gradual rollout percentages with a minimum monitoring period between each step and the next expansion.",
            "Measured indicators: crashes versus baseline, performance, ratings, and core-feature reports.",
            "Halt thresholds declared before starting and a named halt-decision owner.",
            "A hotfix path with new build number, notes, and realistic store-review timing.",
          ],
        },
        hint: {
          ar: "احسب الضرر عند كل نسبة: عطل مانع عند 5% يمس واحدًا من عشرين ممن كان سيمسهم إطلاق كامل، وهذه هي قيمة التدرج رقميًا.",
          en: "Compute harm at each percentage: a blocking defect at 5% touches one in twenty of those a full launch would touch, and that is gradualism's numeric value.",
        },
        solution: {
          language: "dart",
          code: `// خطة طرح مرحلي: إصدار قارئ رئيسي
//
// خط أساس (إصدار سابق وآخر 7 أيام):
//   مستخدمون بلا انهيار 99.6% وفتح قارئ p95 عند 900ms،
//   وتقييم متجر 4.6. سجّل قبل بدء الطرح.
//
// مراحل (توسّع فقط إن بقيت المؤشرات سليمة):
//   مرحلة 1: 5% -> راقب 24 ساعة كحد أدنى
//   مرحلة 2: 25% -> راقب 24 ساعة كحد أدنى
//   مرحلة 3: 50% -> راقب 12 ساعة كحد أدنى
//   مرحلة 4: 100% -> واصل المراقبة 7 أيام
//
// عتبات إيقاف (معلنة قبل البدء):
//   - هبوط مستخدمين بلا انهيار أكثر 0.3 نقطة مقابل الأساس
//   - أي عائق بتدفقات قراءة أو دخول أو شراء
//   - تراجع فتح قارئ p95 أكثر 25% مقابل الأساس
//   - هبوط تقييم أكثر 0.2 بشكاوى مرتبطة بالإصدار
// مالك الإيقاف: مدير إصدار مناوب (مسمى أسبوعيًا).
// الإيقاف يمنع مستخدمين جددًا من الإصدار؛ والمحدثون
// أصلًا يحتفظون به حتى يشحن إصلاح عاجل.
//
// مسار إصلاح عاجل:
//   - إصلاح على فرع إصدار وCI كامل أخضر مطلوب
//   - رقم بناء زِيد وملاحظات إصدار بشرية
//   - اختبار دخان مسار داخلي على أجهزة حقيقية
//   - تقديم متجر؛ واطلب مراجعة معجلة فقط
//     بتبرير صادق وخطط لتوقيت عادي
//   - استأنف طرحًا مرحليًا من 5% للإصلاح العاجل
//
// حساب مخاطرة للمدير:
//   عائق عند 5% يؤذي 1 من 20 ممن يؤذيهم إطلاق
//   كامل، والمراقبة تجده خلال
//   ساعات بدل بعد انهيار التقييمات.`,
          explanation: {
            ar: "خطة بنسب وفترات ومؤشرات مقارنة بخط أساس وعتبات إيقاف ومالك قرار ومسار إصلاح، مبررة بحساب ضرر رقمي لا بخوف عام من الإطلاق.",
            en: "A plan with percentages, periods, baseline-compared indicators, halt thresholds, a decision owner, and a hotfix path, justified by numeric harm arithmetic rather than general launch fear.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإصدار اليدوي من جهاز فرد وصفة أخطاء؛ خط أنابيب محايد يفحص ويختبر ويبني بالترتيب نفسه عند كل دفع.",
      "افشل مبكرًا رخيصًا: تنسيق وتحليل واختبار قبل بناءات طويلة، ولا دمج وخط الأنابيب أحمر أبدًا.",
      "رقم بناء متزايد لا يتكرر ووسم وملاحظات بشرية لكل إصدار، ومفاتيح توقيع في أسرار خط الأنابيب لا المستودع.",
      "المتاجر رسوم ومراجعة وقواعد خصوصية تقال بصدق منذ البداية، ولا موعد إطلاق يعلن قبل قبول فعلي.",
      "إطلاق مرحلي مراقب الأعطال بعتبات إيقاف معلنة يحصر ضرر عطل مانع في نسبة صغيرة قابلة للإصلاح.",
    ],
    takeawaysEn: [
      "Manual release from an individual's machine is an error recipe; a neutral pipeline checks, tests, and builds in the same order on every push.",
      "Fail early and cheaply: format, analysis, and tests before long builds, and never merge while the pipeline is red.",
      "An increasing, never-repeated build number, a tag, and human notes per release, with signing keys in pipeline secrets, not the repository.",
      "Stores mean fees, review, and privacy rules stated honestly from the start, and no launch date announced before actual acceptance.",
      "Crash-monitored staged rollout with declared halt thresholds confines a blocking defect's harm to a small, fixable percentage.",
    ],
    glossary: [
      {
        term: "Continuous Integration",
        definition: {
          ar: "فحص وبناء واختبار آلي عند كل دفع على خادم محايد، يفشل بصوت عال ويمنع دمج شيفرة مكسورة.",
          en: "Automated checking, building, and testing on every push on a neutral server, failing loudly and blocking broken merges.",
        },
      },
      {
        term: "Build Number",
        definition: {
          ar: "رقم متزايد لا يتكرر يميز كل حزمة متجر ولو ثبت رقم الإصدار المرئي للمستخدم.",
          en: "A monotonically increasing, never-repeated number distinguishing every store bundle even when the visible version stays fixed.",
        },
      },
      {
        term: "Upload Key",
        definition: {
          ar: "مفتاح توقيع رفع `Android` يثبت هوية ناشر التحديث ويحفظ في أسرار خط الأنابيب لا المستودع.",
          en: "The Android upload signing key proving update publisher identity, kept in pipeline secrets, not the repository.",
        },
      },
      {
        term: "Staged Rollout",
        definition: {
          ar: "إطلاق إصدار لنسبة صغيرة من المستخدمين ثم توسع تدريجي بمراقبة أعطال وعتبات إيقاف معلنة.",
          en: "Releasing to a small user percentage, then expanding gradually with crash monitoring and declared halt thresholds.",
        },
      },
      {
        term: "Crash Monitoring",
        definition: {
          ar: "جمع أعطال الإنتاج وربطها بإصدارها وجهازها وتتبع مكدسها لاكتشاف انحدار الإصدارات مبكرًا.",
          en: "Collecting production crashes tied to release, device, and stack trace to detect release regressions early.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-ci-cd-store-release-demo.dart
// محاكاة Dart نقية: منطق رفع إصدار وقرار بوابة
// طرح مرحلي.
// شغّل: dart run flutter-ci-cd-store-release-demo.dart

class AppVersion {
  const AppVersion(this.major, this.minor, this.patch, this.build);

  final int major;
  final int minor;
  final int patch;
  final int build;

  String get visible => '\$major.\$minor.\$patch';
  String get pubspec => '\$visible+\$build';

  AppVersion nextBuild() => AppVersion(major, minor, patch, build + 1);

  AppVersion nextMinor() => AppVersion(major, minor + 1, 0, build + 1);

  AppVersion nextPatch() =>
      AppVersion(major, minor, patch + 1, build + 1);
}

String rolloutDecision({
  required double crashFreePercent,
  required double baselineCrashFreePercent,
  required bool coreBlocker,
  required int currentStagePercent,
}) {
  final drop = baselineCrashFreePercent - crashFreePercent;
  if (coreBlocker) {
    return 'HALT at \$currentStagePercent%: core blocker';
  }
  if (drop > 0.3) {
    return 'HALT at \$currentStagePercent%: crash-free '
        'dropped \${drop.toStringAsFixed(2)} points';
  }
  const stages = [5, 25, 50, 100];
  final index = stages.indexOf(currentStagePercent);
  if (index < 0 || index == stages.length - 1) {
    return 'STAY at \$currentStagePercent%: fully rolled out';
  }
  return 'EXPAND \$currentStagePercent% -> '
      '\${stages[index + 1]}%: indicators healthy';
}

void main() {
  const current = AppVersion(1, 4, 0, 27);
  print('current pubspec version: \${current.pubspec}');
  print('hotfix upload:           \${current.nextPatch().pubspec}');
  print('feature release:         \${current.nextMinor().pubspec}');
  print('rebuild same visible:    \${current.nextBuild().pubspec}');
  print('build number always increases; store rejects repeats.');

  print(rolloutDecision(
    crashFreePercent: 99.55,
    baselineCrashFreePercent: 99.6,
    coreBlocker: false,
    currentStagePercent: 5,
  ));
  print(rolloutDecision(
    crashFreePercent: 99.1,
    baselineCrashFreePercent: 99.6,
    coreBlocker: false,
    currentStagePercent: 25,
  ));
  print(rolloutDecision(
    crashFreePercent: 99.7,
    baselineCrashFreePercent: 99.6,
    coreBlocker: true,
    currentStagePercent: 50,
  ));
}`,
    quiz: [
      {
        questionAr:
          "فريق يدمج طلبات وخط الأنابيب أحمر أحيانًا لأن «التغيير صغير»، ثم يصل كسر حقيقي للإنتاج. ما القاعدة النظامية المفقودة؟",
        questionEn:
          "A team sometimes merges pull requests while the pipeline is red because 'the change is small,' then a real break reaches production. What systemic rule is missing?",
        optionsAr: [
          "حماية فرع تمنع الدمج وخط الأنابيب أحمر مهما صغر التغيير، لأن استثناء واحدًا يعلّم الفريق تجاهل الأحمر دائمًا",
          "مزيد من الاجتماعات قبل كل دمج",
          "حذف الاختبارات البطيئة من خط الأنابيب",
          "دمج أسرع قبل أن يفشل خط الأنابيب",
        ],
        optionsEn: [
          "Branch protection blocking merges while the pipeline is red however small the change, because one exception teaches the team to always ignore red",
          "More meetings before every merge",
          "Deleting slow tests from the pipeline",
          "Merging faster before the pipeline fails",
        ],
        answer: 0,
        explanationAr:
          "قيمة خط الأنابيب في كونه بوابة لا اقتراحًا؛ الاستثناءات الصغيرة المتكررة تحوله ضجيجًا يتجاهل وقت الكسر الحقيقي تحديدًا.",
        explanationEn:
          "A pipeline's value is being a gate, not a suggestion; repeated small exceptions turn it into noise ignored exactly when a real break arrives.",
      },
      {
        questionAr:
          "رفع متجر يرفض لأن رقم البناء مكرر رغم تغير الشيفرة، وفريق لا يعرف أي شيفرة في نسخة المتجر الحالية. ما الانضباط المفقود؟",
        questionEn:
          "A store upload is rejected for a repeated build number despite changed code, and the team does not know which code is in the current store version. What discipline is missing?",
        optionsAr: [
          "تغيير اسم التطبيق كل إصدار",
          "حذف النسخة القديمة من المتجر قبل كل رفع",
          "رقم بناء متزايد حتمًا كل رفع ولو ثبت الإصدار المرئي، ووسم شيفرة وملاحظات إصدار يربطان كل حزمة بمصدرها",
          "رفع الحزمة نفسها مرتين حتى تقبل",
        ],
        optionsEn: [
          "Changing the app name every release",
          "Deleting the old store version before each upload",
          "A build number that must increase every upload even if the visible version is fixed, plus a code tag and release notes tying each bundle to its source",
          "Uploading the same bundle twice until accepted",
        ],
        answer: 2,
        explanationAr:
          "المتجر يميز الحزم برقم البناء ويرفض تكراره، والوسم والملاحظات يجيبان سؤال ما الذي شحن بالضبط وقت أي حادث لاحق.",
        explanationEn:
          "The store distinguishes bundles by build number and rejects repeats, while tag and notes answer exactly what shipped during any later incident.",
      },
      {
        questionAr:
          "مفتاح توقيع تطبيق منشور على جهاز مطور غادر الشركة، ولا نسخة احتياطية ولا توقيع متجر مدار. ما الدرس وإصلاح المستقبل؟",
        questionEn:
          "A published app's signing key was on a departed developer's machine, with no backup and no managed store signing. What is the lesson and future fix?",
        optionsAr: [
          "المفاتيح ملفات شخصية تتبع صاحبها",
          "مفاتيح التوقيع أصول شركة في أسرار خط أنابيب مشفرة ونسخة احتياطية آمنة وتوقيع متجر مدار حيث أمكن، لأن فقدانها قد يمنع تحديث التطبيق أصلًا",
          "إنشاء تطبيق جديد كلما غادر مطور",
          "نشر المفتاح في المستودع حتى لا يضيع",
        ],
        optionsEn: [
          "Keys are personal files following their owner",
          "Signing keys are company assets in encrypted pipeline secrets with a secure backup and managed store signing where possible, because losing them may prevent updating the app at all",
          "Creating a new app whenever a developer leaves",
          "Publishing the key in the repository so it is not lost",
        ],
        answer: 1,
        explanationAr:
          "مفتاح التوقيع هوية التطبيق في المتجر؛ حفظه أصلًا مؤسسيًا محميًا ومدارًا يمنع أن يتحول رحيل فرد إلى موت منتج منشور.",
        explanationEn:
          "The signing key is the app's store identity; keeping it as a protected, managed institutional asset prevents one person's departure becoming a published product's death.",
      },
      {
        questionAr:
          "إصدار جديد أطلق لكل المستخدمين فورًا، فاكتشف عطل مانع بعد انهيار التقييمات. ما التصميم الذي كان سيحصر الضرر؟",
        questionEn:
          "A new release launched to all users instantly, and a blocking defect was discovered after ratings collapsed. What design would have confined the harm?",
        optionsAr: [
          "إطلاق أسرع حتى يصل الإصلاح للجميع",
          "إخفاء التقييمات عن الفريق",
          "حذف مراقبة الأعطال لتقليل الضجيج",
          "إطلاق مرحلي بنسب متدرجة ومراقبة أعطال مرتبطة بالإصدار وعتبات إيقاف معلنة قبل البدء ومسار إصلاح عاجل جاهز",
        ],
        optionsEn: [
          "Launching faster so the fix reaches everyone",
          "Hiding ratings from the team",
          "Deleting crash monitoring to reduce noise",
          "Staged rollout in gradual percentages, release-linked crash monitoring, pre-declared halt thresholds, and a ready hotfix path",
        ],
        answer: 3,
        explanationAr:
          "التدرج مع مراقبة وعتبات إيقاف يكتشف العطل المانع على نسبة صغيرة ويوقف انتشارها، بدل اكتشافه من تقييمات كل المستخدمين دفعة واحدة.",
        explanationEn:
          "Gradualism with monitoring and halt thresholds discovers a blocking defect on a small percentage and stops its spread, instead of discovering it from all users' ratings at once.",
      },
    ],
  },
  {
    slug: "flutter-accessibility-i18n-rtl",
    titleAr:
      "إمكانية الوصول والتدويل و`RTL` في `Flutter`: تطبيق عربي أولًا يصل كل مستخدم",
    titleEn:
      "Accessibility, internationalization, and RTL in Flutter: an Arabic-first app reaching every user",
    summaryAr:
      "الدرس السادس في وحدة إنتاج `Flutter`، بعد وحدتين في المسار الموجّه وخمسة دروس إنتاج سابقة. تطبيق لا يقرأه قارئ شاشة، ولا تلمس أزراره أصابع مرتعشة، وينكسر تخطيطه عند تكبير الخط أو قلب الاتجاه إلى العربية، تطبيق يستبعد مستخدمين حقيقيين مهما جمُلت شاشاته. نتعلم دلالات الوصول (`Semantics`) لقارئات الشاشة، وأهداف لمس كافية، وتكبير نص لا يكسر التخطيط، وتباين ألوان مقروء. ثم ندوّل التطبيق بأدوات `flutter_localizations` وملفات `ARB` ورسائل بصيغ جمع ومتغيرات، ونبني تخطيطات `RTL` صحيحة بـ`Directionality` وحواف اتجاهية (`EdgeInsetsDirectional`) بدل يسار ويمين ثابتين، بمنظور تطبيق عربي أولًا لا ترجمة لاحقة مرقعة.",
    summaryEn:
      "The sixth lesson of Flutter's production unit, after two units in the guided path and five previous production lessons. An app a screen reader cannot read, whose buttons trembling fingers cannot tap, and whose layout breaks when text scales or direction flips to Arabic, excludes real users however beautiful its screens. We learn accessibility semantics for screen readers, sufficient touch targets, text scaling that does not break layout, and readable color contrast. We then internationalize with flutter_localizations, ARB files, and messages with plurals and placeholders, and build correct RTL layouts with Directionality and directional insets instead of fixed left and right, from an Arabic-first perspective rather than patched later translation.",
    duration: "135 دقيقة",
    source:
      "https://docs.flutter.dev/ui/accessibility-and-internationalization/internationalization",
    prerequisitesAr: [
      "إتمام وحدتي `Flutter` الأولى والثانية في المسار الموجّه ودروس هذه الوحدة الخمسة السابقة.",
      "فهم تخطيط `Flutter` الأساسي من صفوف وأعمدة وحشو ومحاذاة، لأن الاتجاه يقلب معانيها كلها.",
      "إدراك أن العربية لغة رئيسية لجمهور المنصة، فاتجاه `RTL` حالة أولى تختبر لا استثناء يلحق.",
    ],
    prerequisitesEn: [
      "Flutter Units 1 and 2 completed in the guided path, plus this unit's five previous lessons.",
      "Understanding basic Flutter layout—rows, columns, padding, alignment—because direction flips all their meanings.",
      "Recognizing Arabic as a primary audience language, so RTL is a first case to test, not an appended exception.",
    ],
    objectivesAr: [
      "وصف عناصر الواجهة دلاليًا بـ`Semantics` بحيث يقرأها قارئ شاشة بمعنى وترتيب صحيحين.",
      "ضمان أهداف لمس كافية وتكبير نص وتباين ألوان لا يستبعد مستخدمين ضعف بصر أو حركة.",
      "تدويل النصوص بـ`flutter_localizations` وملفات `ARB` مع متغيرات وصيغ جمع عربية صحيحة.",
      "بناء تخطيط `RTL` سليم بحواف ومحاذاة اتجاهية وأيقونات تنعكس أو تثبت بحسب معناها.",
      "اختبار الوصول والاتجاه بأدوات فحص وقارئ شاشة فعلي ولغتين على الأقل قبل الإصدار.",
    ],
    objectivesEn: [
      "Describe interface elements semantically so a screen reader reads them with correct meaning and order.",
      "Ensure sufficient touch targets, text scaling, and color contrast excluding no user with weak vision or movement.",
      "Internationalize strings with flutter_localizations and ARB files, with placeholders and correct Arabic plural forms.",
      "Build sound RTL layout with directional insets and alignment, and icons mirroring or staying fixed by meaning.",
      "Test accessibility and direction with inspector tools, a real screen reader, and at least two languages before release.",
    ],
    explanationAr: [
      "إمكانية الوصول ليست ميزة إضافية لشريحة صغيرة؛ إنها جودة هندسية تخدم الجميع: قارئ شاشة لمكفوف، وهدف لمس كبير ليد مرتعشة أو مستخدم يمشي، ونص مكبر لضعيف بصر أو شاشة صغيرة تحت شمس، وتباين قوي لكل عين متعبة. وفي أسواق كثيرة صارت متطلبات وصول قانونية أو شرط شراء مؤسسي، وتراجعها المتاجر بجدية متزايدة. تقنيًا يبني `Flutter` شجرة دلالات (`Semantics Tree`) موازية لشجرة الودجت يقرأها قارئ الشاشة — `TalkBack` في `Android` و`VoiceOver` في `iOS` — وودجت قياسية كالأزرار والنصوص تولد دلالاتها تلقائيًا، بينما عنصر مخصص مرسوم أو إيماءة عارية بلا وصف تصبح صامتة أو مضللة. مهمتك أن تضمن لكل عنصر تفاعلي اسمًا ودورًا وحالة يفهمها من لا يرى الشاشة، وترتيب قراءة يطابق منطق المهمة لا ترتيب الرسم صدفة.",
      "ثلاث قواعد عملية تحسم معظم جودة الوصول. أولًا **أهداف لمس كافية**: إرشادات المنصات توصي بنحو 48 بكسل منطقي حدًا أدنى لهدف اللمس، فأيقونة 24 بكسل بلا حشو لمس حولها عذاب لأصابع كثيرة؛ وسّع منطقة اللمس ولو بقي الرسم صغيرًا، وباعد بين أهداف متجاورة حتى لا يخطئ الإصبع هدفه. ثانيًا **تكبير النص**: مستخدمون يكبرون خط النظام إلى ضعفين أو أكثر، فتخطيط بارتفاعات ثابتة ونصوص مقصوصة ينكسر عندهم؛ صمم حاويات تتمدد وتلتف وتتمرر، واختبر عند أكبر مقياس خط متوقع لا الافتراضي فقط. ثالثًا **تباين الألوان**: نص رمادي فاتح على أبيض قد يبدو أنيقًا في تصميم وينعدم قراءة في شمس أو بصر ضعيف؛ التزم نسب تباين إرشادية معروفة لنصوص الواجهة، ولا تنقل معلومة باللون وحده — خطأ أحمر بلا أيقونة أو نص يضيع على عمى ألوان.",
      "التدويل (`Internationalization`) فصل النصوص والتنسيقات عن الشيفرة بحيث تضاف لغة دون إعادة بناء منطق. في `Flutter` تضيف `flutter_localizations` و`intl`، وتكتب رسائلك في ملفات `ARB` لكل لغة — مفتاح ونص ووصف ومتغيرات — فيولّد الإطار شيفرة وصول آمنة النوع تستدعيها الواجهة بحسب لغة الجهاز أو اختيار المستخدم. العربية تكشف صعوبات حقيقية يجب احترامها: صيغ جمع متعددة بحسب العدد لا صيغتا إنجليزية، ومتغيرات داخل جملة يتغير ترتيبها بين اللغات فلا تبن جملًا بدمج مقاطع نصية، وأرقام وتواريخ وعملات تنسق بحسب لغة ومنطقة لا بصيغة ثابتة. من يصمم رسائله عربيًا وإنجليزيًا منذ البداية يكتشف هذه القضايا رخيصة، ومن يترجم لاحقًا يكتشفها إعادة هيكلة غالية.",
      "واتجاه `RTL` ليس قلب شاشة كاملة كمرآة عمياء؛ إنه نظام معان اتجاهية. `Directionality` يعلن اتجاه النص والتخطيط فينعكس ترتيب الصفوف والمحاذاة البدئية والنهائية تلقائيًا إن استخدمت مفاهيم اتجاهية: `EdgeInsetsDirectional` بدل حواف يسار ويمين، و`AlignmentDirectional` ومحاذاة بداية ونهاية بدل يسار ويمين ثابتين. أيقونات الاتجاه — سهم رجوع وتقدم وقائمة تنقل — تنعكس مع الاتجاه لأن معناها اتجاهي، بينما أيقونات لا اتجاه لها — ساعة، شعار، زر تشغيل وسائط باتفاق عالمي — تثبت غالبًا. والنصوص المختلطة عربي وإنجليزي وأرقام تحتاج خوارزمية ثنائية الاتجاه (`Bidi`) تحترمها بعلامات عزل عند الحاجة حتى لا تقفز علامات ترقيم وأرقام لأماكن مضحكة. تطبيق عربي أولًا يختبر `RTL` كل شاشة منذ أول بناء، لا يكتشف انكساره ليلة إطلاق ترجمة.",
    ],
    explanationEn: [
      "Accessibility is not an extra feature for a small segment; it is engineering quality serving everyone: a screen reader for a blind user, a large touch target for a trembling hand or walking user, scaled text for weak vision or a small screen in sun, strong contrast for every tired eye. In many markets accessibility is now a legal requirement or institutional procurement condition, and stores review it with growing seriousness. Technically Flutter builds a semantics tree parallel to the widget tree that screen readers—TalkBack on Android, VoiceOver on iOS—read; standard widgets like buttons and text generate their semantics automatically, while a custom-drawn element or bare gesture without description becomes silent or misleading. Your job is ensuring every interactive element has a name, role, and state understandable to someone not seeing the screen, and a reading order matching task logic, not drawing order by accident.",
      "Three practical rules decide most accessibility quality. First **sufficient touch targets**: platform guidelines recommend about 48 logical pixels minimum for a touch target, so a 24-pixel icon with no touch padding around it torments many fingers; expand the touch area even if the drawing stays small, and space adjacent targets so fingers do not miss. Second **text scaling**: users scale system font to double or more, and layout with fixed heights and clipped text breaks for them; design containers that expand, wrap, and scroll, and test at the largest expected font scale, not only default. Third **color contrast**: light gray text on white may look elegant in a design and become unreadable in sun or weak vision; follow known contrast-ratio guidance for interface text, and never convey information by color alone—a red error without icon or text is lost on color blindness.",
      "Internationalization separates strings and formats from code so a language is added without rebuilding logic. In Flutter you add flutter_localizations and intl, write messages in ARB files per language—key, text, description, placeholders—and the framework generates type-safe access code the interface calls by device language or user choice. Arabic exposes real difficulties to respect: multiple plural forms by count, not English's two; placeholders inside a sentence whose order changes across languages, so never build sentences by concatenating fragments; and numbers, dates, and currencies formatted by language and region, not fixed format. Whoever designs messages in Arabic and English from the start discovers these issues cheaply; whoever translates later discovers them as expensive restructuring.",
      "RTL direction is not flipping a whole screen like a blind mirror; it is a system of directional meanings. Directionality declares text and layout direction, and row order and start/end alignment reverse automatically if you use directional concepts: EdgeInsetsDirectional instead of left/right insets, AlignmentDirectional and start/end alignment instead of fixed left and right. Directional icons—back and forward arrows, navigation lists—mirror with direction because their meaning is directional, while non-directional icons—a clock, a logo, a media play button by global convention—usually stay fixed. Mixed Arabic, English, and number text needs the bidirectional algorithm respected with isolation marks when needed so punctuation and numbers do not jump to absurd places. An Arabic-first app tests RTL on every screen from the first build, rather than discovering its breakage on translation launch night.",
    ],
    sections: [
      {
        title: {
          ar: "دلالات يقرأها قارئ شاشة: اسم ودور وحالة وترتيب منطقي",
          en: "Semantics a screen reader reads: name, role, state, and logical order",
        },
        paragraphs: {
          ar: [
            "ابدأ بفحص شجرة الدلالات في `DevTools` أو بتشغيل قارئ شاشة فعلي على جهازك والتنقل بالسحب كما يفعل مستخدم مكفوف؛ ستسمع فورًا عناصر صامتة وأزرارًا باسم «زر» فقط وترتيب قراءة يقفز. الإصلاح بأدوات واضحة: ودجت قياسية بدل إيماءات عارية حيث أمكن لأنها تحمل دلالاتها جاهزة، و`Semantics` بوصف وزر وحالة للعناصر المخصصة، و`ExcludeSemantics` لزخرفة لا معنى لها حتى لا تلوث القراءة، و`MergeSemantics` لعناصر تقرأ وحدة واحدة كبطاقة بعنوان ومؤلف وتقدم. واجعل وصف العنصر فعلًا ونتيجة — «حذف الكتاب من مكتبتي» لا «أيقونة سلة» — لأن مستخدم قارئ الشاشة يختار بمعنى الفعل لا بشكل رسمه.",
            "الحالات الديناميكية تحتاج إعلانًا: تقدم تحميل يكتمل، وخطأ يظهر، وتبديل مفتاح، كلها يجب أن تصل قارئ الشاشة عبر دلالات حية أو إعادة وصف العنصر بحالته الجديدة، لا أن تتغير بصريًا بصمت. وترتيب التركيز والقراءة يتبع منطق المهمة: عنوان ثم محتوى ثم أفعال، لا ترتيب عناصر مرسومة بمواضع مطلقة. واختبر بمهمة كاملة لا بعناصر مفردة: إتمام شراء أو فتح كتاب وقراءة تقدمه بقارئ شاشة وحده دون نظر، فهذا هو اختبار القبول الحقيقي. المثال بطاقة كتاب مدمجة الدلالات وزر مخصص موصوف وحالة تقدم معلنة.",
          ],
          en: [
            "Start by inspecting the semantics tree in DevTools or running a real screen reader on your device and swiping through as a blind user does; you will immediately hear silent elements, buttons named only 'button,' and jumping reading order. The fix uses clear tools: standard widgets instead of bare gestures where possible because they carry ready semantics; Semantics with label, button, and state for custom elements; ExcludeSemantics for meaningless decoration so it does not pollute reading; and MergeSemantics for elements read as one unit, like a card with title, author, and progress. Make an element's label an action and outcome—'Remove book from my library,' not 'trash icon'—because a screen-reader user chooses by action meaning, not drawing shape.",
            "Dynamic states need announcement: loading completing, an error appearing, a switch toggling must all reach the screen reader via live semantics or re-describing the element with its new state, not change visually in silence. Focus and reading order follow task logic: title, then content, then actions, not the order of absolutely positioned drawn elements. Test with a complete task, not single elements: finishing a purchase or opening a book and reading its progress by screen reader alone without looking, because that is the real acceptance test. The example is a book card with merged semantics, a described custom button, and announced progress state.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class BookCard extends StatelessWidget {
  const BookCard({
    super.key,
    required this.title,
    required this.author,
    required this.progressPercent,
    required this.onOpen,
    required this.onRemove,
  });

  final String title;
  final String author;
  final int progressPercent;
  final VoidCallback onOpen;
  final VoidCallback onRemove;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Row(
        children: [
          const ExcludeSemantics(
            child: Icon(Icons.menu_book, size: 40),
          ),
          Expanded(
            child: MergeSemantics(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title,
                      style: Theme.of(context).textTheme.titleMedium),
                  Text(author),
                  Semantics(
                    label: 'Reading progress \$progressPercent percent',
                    child: LinearProgressIndicator(
                      value: progressPercent / 100,
                    ),
                  ),
                ],
              ),
            ),
          ),
          IconButton(
            icon: const Icon(Icons.play_arrow),
            tooltip: 'Open \$title',
            onPressed: onOpen,
          ),
          IconButton(
            icon: const Icon(Icons.delete_outline),
            tooltip: 'Remove \$title from my library',
            onPressed: onRemove,
          ),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "زخرفة مستبعدة من القراءة، وبطاقة تقرأ وحدة واحدة، وتقدم موصوف بنسبة، وأزرار قياسية بأسماء أفعال ونتائج وأهداف لمس كافية تلقائيًا.",
            en: "Decoration excluded from reading, a card read as one unit, progress described as a percentage, and standard buttons with action-and-outcome names and sufficient touch targets automatically.",
          },
          expectedOutput: `// ترتيب مسح: عنوان/مؤلف/تقدم ثم زر فتح ثم زر إزالة؛ لا عناصر صامتة.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الفعل ونتيجته لا شكل الأيقونة",
            en: "Tip: name the action and outcome, not the icon shape",
          },
          body: {
            ar: "«أيقونة سلة» وصف رسم لا يساعد قرارًا، و«حذف الكتاب من مكتبتي» قرار واضح. كل وصف دلالي يجيب: ماذا يحدث إن فعلت هذا؟ وبهذا السؤال تراجع كل عنصر تفاعلي في شاشاتك.",
            en: "'Trash icon' describes a drawing and helps no decision; 'Remove the book from my library' is a clear decision. Every semantic label answers: what happens if I do this? Review every interactive element with that question.",
          },
        },
      },
      {
        title: {
          ar: "لمس ونص وتباين: أهداف كافية وتكبير لا يكسر ولون لا ينقل وحده",
          en: "Touch, text, and contrast: sufficient targets, unbreaking scale, color never alone",
        },
        paragraphs: {
          ar: [
            "هدف لمس 48 بكسل منطقي حد أدنى إرشادي في المنصتين، ومسافة بين أهداف متجاورة تمنع خطأ الإصبع. أيقونة رسمها 24 بكسل داخل زر بحشو لمس كاف مقبولة؛ منطقة لمس 24 بكسل نفسها ليست مقبولة مهما بدت أنيقة في تصميم مكبر. واختبر بيد واحدة وإبهام أثناء مشي ذهنيًا على الأقل: أهداف صغيرة متقاربة في زاوية علوية بعيدة تصميم يستبعد أيديًا كثيرة. واجعل منطقة اللمس كاملة العنصر المرئي — بطاقة كاملة قابلة للنقر لا عنوانها فقط — فيتسع الهدف ويقل الخطأ معًا.",
            "وتكبير النص اختبار تخطيط لا خيار تجميلي: شغّل أكبر مقياس خط في جهاز اختبار ومر على شاشاتك، فسترى نصوصًا مقصوصة وأزرارًا تنفجر خارج حاوياتها وصفوفًا تتداخل. الإصلاح حاويات مرنة تتمدد وتلتف، وارتفاعات دنيا لا ثابتة، وتمرير حيث يطول المحتوى، ونصوص أزرار قصيرة تتحمل النمو. والتباين يقاس لا يخمن: نص عادي يحتاج نسبة تباين قوية بحسب إرشادات وصول معروفة، ونص كبير أقل قليلًا، وعناصر تفاعلية حدودها مرئية. ولا معلومة باللون وحده: حالة خطأ بأيقونة ونص، وحالة نجاح بعلامة ونص، فيصل المعنى عمى ألوان وشاشة أحادية وطباعة رمادية معًا.",
          ],
          en: [
            "A 48-logical-pixel touch target is the guideline minimum on both platforms, with spacing between adjacent targets preventing finger error. An icon drawn at 24 pixels inside a button with sufficient touch padding is acceptable; a 24-pixel touch area itself is not, however elegant it looks in a zoomed design. Test mentally at least one-handed with a thumb while walking: small clustered targets in a far top corner exclude many hands. Make the touch area the whole visible element—a whole card tappable, not only its title—so the target widens and errors fall together.",
            "Text scaling is a layout test, not a cosmetic option: enable the largest font scale on a test device and walk your screens; you will see clipped text, buttons bursting their containers, and overlapping rows. The fix is flexible containers that expand and wrap, minimum rather than fixed heights, scrolling where content grows, and short button labels tolerating growth. Contrast is measured, not guessed: normal text needs a strong contrast ratio by known accessibility guidance, large text slightly less, and interactive elements need visible boundaries. And no information by color alone: an error state with icon and text, a success state with mark and text, so meaning reaches color blindness, monochrome screens, and grayscale printing together.",
          ],
        },
        code: {
          language: "dart",
          snippet: `import 'package:flutter/material.dart';

class ReadingActions extends StatelessWidget {
  const ReadingActions({
    super.key,
    required this.onContinue,
    required this.onDownload,
    required this.downloadError,
  });

  final VoidCallback onContinue;
  final VoidCallback onDownload;
  final String? downloadError;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        FilledButton(
          onPressed: onContinue,
          style: FilledButton.styleFrom(
            minimumSize: const Size.fromHeight(52),
            padding: const EdgeInsets.symmetric(
                horizontal: 20, vertical: 14),
          ),
          child: const Text('Continue reading'),
        ),
        const SizedBox(height: 12),
        OutlinedButton.icon(
          onPressed: onDownload,
          style: OutlinedButton.styleFrom(
            minimumSize: const Size.fromHeight(52),
          ),
          icon: const Icon(Icons.download),
          label: const Text('Download for offline reading'),
        ),
        if (downloadError != null) ...[
          const SizedBox(height: 12),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(Icons.error_outline, color: scheme.error),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  downloadError!,
                  style: TextStyle(color: scheme.error),
                ),
              ),
            ],
          ),
        ],
      ],
    );
  }
}`,
          explanation: {
            ar: "ارتفاعات دنيا تتمدد مع تكبير النص وأهداف لمس كافية وخطأ بأيقونة ونص لا لون وحده، وبروتوكول فحص لكل شاشة قبل إصدار.",
            en: "Minimum heights expanding with text scaling, sufficient touch targets, and an error with icon plus text rather than color alone, with a per-screen check protocol before release.",
          },
          expectedOutput:
            "[يظهر] [Continue reading] و[Download for offline reading] بارتفاع 52 على الأقل\nعند تكبير الخط 200% تكبر الأزرار وتلتف التسميات دون قص\nوعند خطأ: أيقونة خطأ + نصه، مقروء حتى بتدرج رمادي",
        },
        table: {
          title: {
            ar: "جدول فحص وصول واتجاه قبل كل إصدار",
            en: "Accessibility and direction check table before every release",
          },
          headers: {
            ar: ["الفحص", "كيف يجرى", "علامة النجاح"],
            en: ["Check", "How it is run", "Success sign"],
          },
          rows: [
            {
              cellsAr: [
                "مهمة كاملة بقارئ شاشة",
                "إتمام مهمة جوهرية بـ`TalkBack` أو `VoiceOver` دون نظر",
                "كل عنصر مسمى بفعل وترتيب قراءة منطقي",
              ],
              cellsEn: [
                "Complete task by screen reader",
                "Finish a core task with TalkBack or VoiceOver without looking",
                "Every element action-named, reading order logical",
              ],
            },
            {
              cellsAr: [
                "أكبر مقياس خط نظام",
                "تكبير خط الجهاز لأقصى حد ومراجعة الشاشات الجوهرية",
                "لا قص ولا تداخل ولا أزرار منفجرة خارج حاوياتها",
              ],
              cellsEn: [
                "Largest system font scale",
                "Maximize device font and review core screens",
                "No clipping, overlap, or buttons bursting containers",
              ],
            },
            {
              cellsAr: [
                "أهداف لمس وتباعدها",
                "فحص دلالات وأحجام في أدوات تطوير وقياس أهداف",
                "أهداف 48 بكسل على الأقل متباعدة لا تخطئها الأصابع",
              ],
              cellsEn: [
                "Touch targets and spacing",
                "Semantics and size inspection in developer tools",
                "Targets at least 48px, spaced so fingers do not miss",
              ],
            },
            {
              cellsAr: [
                "تباين ومعنى بلا لون",
                "أداة قياس تباين وعرض رمادي للشاشات الجوهرية",
                "نص مقروء وحالات مفهومة بأيقونة ونص لا لون وحده",
              ],
              cellsEn: [
                "Contrast and meaning without color",
                "Contrast measurement tool and grayscale core screens",
                "Readable text; states understood by icon and text",
              ],
            },
            {
              cellsAr: [
                "اتجاه عربي كامل",
                "تشغيل التطبيق عربيًا ومراجعة كل شاشة وأيقونة اتجاه",
                "تخطيط منعكس صحيح وأسهم اتجاه سليمة ونص مختلط مرتب",
              ],
              cellsEn: [
                "Full Arabic direction",
                "Run the app in Arabic and review every screen and directional icon",
                "Correct mirrored layout, sound direction arrows, ordered mixed text",
              ],
            },
            {
              cellsAr: [
                "جمع عربي ومتغيرات رسائل",
                "أعداد صفر وواحد واثنان وقليل وكثير في رسائل حقيقية",
                "صيغ جمع صحيحة وترتيب متغيرات سليم في كل لغة",
              ],
              cellsEn: [
                "Arabic plurals and message placeholders",
                "Counts zero, one, two, few, and many in real messages",
                "Correct plural forms and placeholder order in every language",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ارتفاع ثابت ونص مكبر وصفة انكسار صامت",
            en: "Warning: fixed height plus scaled text is silent breakage",
          },
          body: {
            ar: "حاوية بارتفاع ثابت صممت على خط افتراضي تقص نص مستخدم كبر خطه، فيختفي معنى أو زر دون أن يراك مطور. ارتفاعات دنيا وحاويات مرنة واختبار أكبر مقياس خط جزء من تعريف إتمام أي شاشة.",
            en: "A fixed-height container designed at default font clips the text of a user who scaled theirs, hiding meaning or a button without any developer seeing it. Minimum heights, flexible containers, and largest-font-scale testing are part of any screen's definition of done.",
          },
        },
      },
      {
        title: {
          ar: "تدويل عربي أولًا و`RTL` باتجاهات معنوية لا يسار ويمين",
          en: "Arabic-first internationalization and RTL with directional meanings, not left and right",
        },
        paragraphs: {
          ar: [
            "ابدأ التدويل من الرسائل لا من ترجمة لاحقة: كل نص واجهة في ملف `ARB` بمفتاح معبر ووصف سياق للمترجم ومتغيرات معلنة، ولا نصوص صلبة متناثرة في الودجت. العربية تفرض صيغ جمع غنية — صفر وواحد واثنان وقليل وكثير وغيرها بحسب العدد — يوفرها تنسيق رسائل `ICU` في `ARB`، فاستخدمها بدل شرط يدوي بصيغتين إنجليزيتين ينتج عربية مكسورة. والمتغيرات داخل الرسالة كاملة لا دمج مقاطع، لأن ترتيب الفاعل والعدد والمفعول يتغير بين اللغات. وأرقام وتواريخ وعملات عبر منسقات لغة ومنطقة من `intl`، مع قرار واع لأرقام عربية مشرقية أو غربية بحسب جمهورك يطبق باتساق.",
            "وفي التخطيط استبدل بيسار ويمين بداية ونهاية في كل مكان: `EdgeInsetsDirectional.only(start: 16)` بدل حافة يسار، ومحاذاة بداية بدل يسار، ومواضع اتجاهية في مكدسات، فينعكس التخطيط تلقائيًا مع `Directionality` العربية دون شيفرة شرطية متناثرة. راجع الأيقونات بمعناها: سهم رجوع ينعكس، وسهم تقدم في قائمة ينعكس، بينما شعار وساعة وزر تشغيل وسائط يثبت غالبًا باتفاق بصري عالمي. ونص مختلط — عنوان كتاب إنجليزي داخل جملة عربية مع رقم — يراجع بعين حقيقية وعلامات عزل اتجاه عند الحاجة. واختبر لغتين على الأقل في كل إصدار: عربية كاملة وإنجليزية كاملة، لأن انكسار الاتجاه يظهر في شاشات لم تراجعها عربيًا منذ أشهر.",
          ],
          en: [
            "Start internationalization from messages, not later translation: every interface string in an ARB file with an expressive key, translator context description, and declared placeholders, with no hard strings scattered in widgets. Arabic imposes rich plural forms—zero, one, two, few, many, and other by count—provided by ICU message formatting in ARB, so use it instead of a hand condition with two English forms producing broken Arabic. Placeholders live inside the complete message, never concatenated fragments, because subject, number, and object order changes across languages. Numbers, dates, and currencies go through intl language-region formatters, with a conscious decision on Eastern Arabic or Western numerals by audience, applied consistently.",
            "In layout, replace left and right with start and end everywhere: EdgeInsetsDirectional.only(start: 16) instead of a left inset, start alignment instead of left, and directional positions in stacks, so layout mirrors automatically with Arabic Directionality without scattered conditional code. Review icons by meaning: a back arrow mirrors, a forward chevron in a list mirrors, while a logo, clock, and media play button usually stay fixed by global visual convention. Mixed text—an English book title inside an Arabic sentence with a number—is reviewed with real eyes and direction isolation marks when needed. Test at least two languages every release: full Arabic and full English, because direction breakage appears on screens not reviewed in Arabic for months.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// app_ar.arb (مقتطف): صيغ جمع عربية عبر ICU.
// }
//
// app_en.arb (مقتطف):
// {
//   "booksCount": "{count, plural, =0{No books yet} "
//     "=1{One book} other{{count} books}}",
//   "continueReading": "Continue reading {title}"
// }
//
// وصول مولّد (flutter gen-l10n):
//   AppLocalizations.of(context)!.booksCount(count)
//   AppLocalizations.of(context)!.continueReading(title)

import 'package:flutter/material.dart';

// تخطيط اتجاهي: معاني البداية/النهاية تنعكس مع
// Directionality تلقائيًا. لا يسار/يمين في أي مكان.
class LibraryHeader extends StatelessWidget {
  const LibraryHeader({super.key, required this.countLabel});

  final String countLabel;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsetsDirectional.only(
        start: 20,
        end: 12,
        top: 16,
        bottom: 8,
      ),
      child: Row(
        children: [
          Expanded(
            child: Text(
              countLabel,
              textAlign: TextAlign.start,
              style: Theme.of(context).textTheme.titleLarge,
            ),
          ),
          // شيفرون اتجاهي: ينعكس في RTL لأن
          // معناه «للأمام باتجاه القراءة».
          const Icon(Icons.chevron_right),
        ],
      ),
    );
  }
}`,
          explanation: {
            ar: "رسائل `ARB` بصيغ جمع عربية كاملة ومتغيرات داخل رسالة واحدة، وتخطيط بداية ونهاية ينعكس تلقائيًا مع الاتجاه دون يسار ويمين ثابتين.",
            en: "ARB messages with full Arabic plural forms and placeholders inside one message, and start/end layout mirroring automatically with direction, without fixed left and right.",
          },
          expectedOutput: `// Arabic: counts render لا كتب بعد / كتاب واحد /
// كتابان / 5 كتب / 20 كتابًا correctly by number.
// حشو الترويسة والشيفرون ينعكسان في RTL؛ والعنصر
// نفسه صحيح بالإنجليزية LTR بلا شروط.`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ليست كل أيقونة تنعكس في `RTL`",
            en: "Note: not every icon mirrors in RTL",
          },
          body: {
            ar: "أسهم الاتجاه والتنقل تنعكس لأن معناها اتجاهي، بينما شعار وساعة وزر تشغيل وسائط ورموز عالمية تثبت غالبًا. راجع كل أيقونة بسؤال معناها: هل تشير لاتجاه قراءة أم لشيء ثابت في العالم؟",
            en: "Direction and navigation arrows mirror because their meaning is directional, while logos, clocks, media play buttons, and global symbols usually stay fixed. Review each icon by its meaning: does it point in reading direction, or at a fixed thing in the world?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عنصر مخصص صامت أمام قارئ الشاشة",
          en: "A custom element silent before a screen reader",
        },
        body: {
          ar: "رسم مخصص أو إيماءة عارية بلا دلالات تختفي من تجربة مكفوف أو تقرأ «زر» بلا معنى. ودجت قياسية أولًا، و`Semantics` باسم فعل ودور وحالة للمخصص، وفحص مهمة كاملة بقارئ شاشة فعلي قبل إصدار.",
          en: "Custom drawing or a bare gesture without semantics vanishes from a blind user's experience or reads as a meaningless 'button.' Standard widgets first, Semantics with action name, role, and state for custom elements, and a complete-task check with a real screen reader before release.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "يسار ويمين ثابتان يكسرن العربية بصمت",
          en: "Fixed left and right silently breaking Arabic",
        },
        body: {
          ar: "حواف ومحاذاة يسار ويمين تعمل إنجليزيًا وتنكسر عربيًا في شاشات لا تراجع إلا عند شكوى. بداية ونهاية اتجاهيتان في كل تخطيط، ومراجعة عربية كاملة كل إصدار، وأيقونات تراجع بمعناها الاتجاهي أو الثابت.",
          en: "Left/right insets and alignment work in English and break in Arabic on screens reviewed only after complaints. Directional start/end in every layout, a full Arabic review every release, and icons reviewed by directional or fixed meaning.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "جمع عربي بصيغتين إنجليزيتين ودمج مقاطع نصية",
          en: "Arabic plurals with two English forms and concatenated fragments",
        },
        body: {
          ar: "شرط يدوي مفرد وجمع ينتج عربية مكسورة لأعداد كثيرة، ودمج مقاطع جملة يفترض ترتيب لغة واحدة. رسائل `ARB` كاملة بصيغ جمع `ICU` ومتغيرات داخلها تحترم قواعد كل لغة وترتيبها.",
          en: "A hand singular/plural condition produces broken Arabic for many counts, and concatenating sentence fragments assumes one language's order. Complete ARB messages with ICU plural forms and internal placeholders respect every language's rules and order.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اجعل شاشة مكتبة قابلة لإتمام مهمة بقارئ شاشة",
          en: "Make a library screen completable by screen reader",
        },
        prompt: {
          ar: "شاشة مكتبة فيها بطاقات مرسومة مخصصة وأزرار أيقونات بلا أسماء وتقدم بصري فقط. أعد بناء دلالاتها بحيث يتم مستخدم مكفوف مهمة فتح كتاب وحذف آخر ومعرفة تقدمه، ووثق فحصك بقارئ شاشة فعلي أو فحص دلالات.",
          en: "A library screen has custom-drawn cards, unnamed icon buttons, and visual-only progress. Rebuild its semantics so a blind user completes opening a book, removing another, and knowing progress, documenting your check with a real screen reader or semantics inspection.",
        },
        requirements: {
          ar: [
            "كل عنصر تفاعلي باسم فعل ونتيجة ودور وحالة يقرأها قارئ شاشة.",
            "زخرفة مستبعدة وبطاقة تقرأ وحدة واحدة بترتيب منطقي.",
            "تقدم قراءة معلن نصيًا لا بصريًا فقط، وحالات ديناميكية معلنة.",
            "فحص مهمة كاملة موثق بقارئ شاشة فعلي أو شجرة دلالات مفحوصة.",
          ],
          en: [
            "Every interactive element with action-and-outcome name, role, and state a screen reader reads.",
            "Decoration excluded; a card read as one unit in logical order.",
            "Reading progress announced textually, not only visually; dynamic states announced.",
            "A documented complete-task check with a real screen reader or inspected semantics tree.",
          ],
        },
        hint: {
          ar: "أغلق عينيك ذهنيًا واسحب عنصرًا عنصرًا: هل تعرف أين أنت وماذا يحدث إن فعلت؟ كل إجابة ناقصة عنصر دلالي يجب إصلاحه.",
          en: "Close your eyes mentally and swipe element by element: do you know where you are and what happens if you act? Every incomplete answer is a semantic element to fix.",
        },
        solution: {
          language: "dart",
          code: `import 'package:flutter/material.dart';

class LibraryBookTile extends StatelessWidget {
  const LibraryBookTile({
    super.key,
    required this.title,
    required this.author,
    required this.progressPercent,
    required this.onOpen,
    required this.onRemove,
  });

  final String title;
  final String author;
  final int progressPercent;
  final VoidCallback onOpen;
  final VoidCallback onRemove;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      // فن قيادي زخرفي لا يلوث القراءة.
      leading: const ExcludeSemantics(
        child: Icon(Icons.menu_book, size: 36),
      ),
      title: Text(title),
      subtitle: MergeSemantics(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(author),
            Semantics(
              label: 'Reading progress \$progressPercent percent',
              child: LinearProgressIndicator(
                value: progressPercent / 100,
              ),
            ),
          ],
        ),
      ),
      trailing: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          IconButton(
            icon: const Icon(Icons.play_arrow),
            tooltip: 'Open \$title',
            onPressed: onOpen,
          ),
          IconButton(
            icon: const Icon(Icons.delete_outline),
            tooltip: 'Remove \$title from my library',
            onPressed: onRemove,
          ),
        ],
      ),
      // Whole tile is also a large هدف لمس to open.
      onTap: onOpen,
    );
  }
}

// فحص موثق (TalkBack وبلا عينين):
// 1. مسح: عنوان ومؤلف وتقدم تُعلن معًا.
// 2. مسح: «افتح <العنوان>، زر» -> نقر مزدوج يفتح.
// 3. عودة ومسح: «أزل <العنوان> من مكتبتي،
//    زر» -> نقر مزدوج يزيل؛ والقائمة تُعاد قراءتها بعقل.
// لا عناصر صامتة ولا أزرار مسماة بالشكل.`,
          explanation: {
            ar: "دلالات كاملة بزخرفة مستبعدة وبطاقة موحدة القراءة وتقدم معلن وأزرار أفعال مسماة، وفحص مهمة موثق بقارئ شاشة فعلي لا انطباع بصري.",
            en: "Complete semantics with excluded decoration, unified card reading, announced progress, and named action buttons, plus a documented task check with a real screen reader, not visual impression.",
          },
        },
      },
      {
        title: {
          ar: "دوّل رسائل عدد وجملة متغيرات عربيًا وإنجليزيًا",
          en: "Internationalize count and placeholder messages in Arabic and English",
        },
        prompt: {
          ar: "تطبيق يبني نص «لديك 5 كتب في مكتبتك» بدمج مقاطع وشرط مفرد وجمع. أعد كتابته رسائل `ARB` بصيغ جمع عربية كاملة ومتغيرات داخل رسالة، مع تخطيط اتجاهي يصح في اللغتين، واختبر أعدادًا حدية.",
          en: "An app builds 'You have 5 books in your library' by concatenating fragments with a singular/plural condition. Rewrite it as ARB messages with full Arabic plural forms and internal placeholders, with directional layout correct in both languages, testing boundary counts.",
        },
        requirements: {
          ar: [
            "رسالة كاملة واحدة بمتغير عدد وصيغ جمع `ICU` عربية وإنجليزية.",
            "لا دمج مقاطع نصية ولا شرط جمع يدوي في الشيفرة.",
            "تخطيط بداية ونهاية اتجاهي يصح عربيًا وإنجليزيًا بلا شروط اتجاه.",
            "اختبار أعداد صفر وواحد واثنين وقليل وكثير في اللغتين.",
          ],
          en: [
            "One complete message with a count placeholder and ICU plural forms in Arabic and English.",
            "No fragment concatenation and no hand plural condition in code.",
            "Directional start/end layout correct in Arabic and English without direction conditionals.",
            "Boundary counts zero, one, two, few, and many tested in both languages.",
          ],
        },
        hint: {
          ar: "اكتب الرسالة العربية أولًا بأعدادها الحدية، ثم الإنجليزية؛ إن احتاجت شيفرتك معرفة اللغة لبناء الجملة فالرسالة مصممة خطأ.",
          en: "Write the Arabic message first with its boundary counts, then English; if your code needs to know the language to build the sentence, the message is designed wrong.",
        },
        solution: {
          language: "dart",
          code: `// app_ar.arb:
// {
//   "libraryBooks": "{count, plural, "
//     "=0{مكتبتك فارغة بعد} =1{لديك كتاب واحد في مكتبتك} "
//     "=2{لديك كتابان في مكتبتك} "
//     "few{لديك {count} كتب في مكتبتك} "
//     "many{لديك {count} كتابًا في مكتبتك} "
//     "other{لديك {count} كتاب في مكتبتك}}",
//   "@libraryBooks": {
//     "description": "حجم المكتبة بجمع عربي"،
//     "placeholders": {"count": {"type": "int"}}
//   }
// }
//
// app_en.arb:
// {
//   "libraryBooks": "{count, plural, "
//     "=0{Your library is empty} "
//     "=1{You have 1 book in your library} "
//     "other{You have {count} books in your library}}"
// }
//
// الشيفرة لا تلصق شظايا ولا تتفرع على
// لغة أبدًا؛ والوصول المولّد يختار الصيغة الصحيحة:
//   AppLocalizations.of(context)!.libraryBooks(count)

import 'package:flutter/material.dart';

class LibraryCount extends StatelessWidget {
  const LibraryCount({super.key, required this.label});

  final String label; // مترجم أصلًا من المستدعي

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsetsDirectional.only(
        start: 20,
        end: 12,
        top: 16,
        bottom: 8,
      ),
      child: Align(
        alignment: AlignmentDirectional.centerStart,
        child: Text(
          label,
          textAlign: TextAlign.start,
          style: Theme.of(context).textTheme.titleLarge,
        ),
      ),
    );
  }
}

// توقعات اختبار أعداد حدية:
// ar: 0 فارغة, 1 كتاب واحد, 2 كتابان, 5 كتب, 20 كتابًا
// en: 0 فارغ، 1 كتاب، 2 كتب، 5 كتب، 20 كتب
// التخطيط ينعكس بـDirectionality بلا شروط.`,
          explanation: {
            ar: "رسالة كاملة بصيغ جمع عربية غنية ومتغير داخلي وتخطيط اتجاهي، فتصح القواعد والترتيب والاتجاه في اللغتين دون منطق لغة في الشيفرة.",
            en: "A complete message with rich Arabic plural forms, an internal placeholder, and directional layout, so grammar, order, and direction are correct in both languages with no language logic in code.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوصول جودة تخدم الجميع: دلالات مسماة بفعل ودور وحالة وترتيب منطقي يقرأها قارئ شاشة فعلي.",
      "أهداف لمس 48 بكسل على الأقل وتكبير نص لا يكسر تخطيطًا وتباين مقاس ومعنى لا ينقله لون وحده.",
      "التدويل رسائل `ARB` كاملة بمتغيرات وصيغ جمع عربية غنية، لا دمج مقاطع ولا شرط مفرد وجمع يدوي.",
      "`RTL` نظام بداية ونهاية اتجاهي ينعكس تلقائيًا، وأيقونات تنعكس أو تثبت بحسب معناها لا بمرآة عمياء.",
      "تطبيق عربي أولًا يختبر وصولًا واتجاهًا ولغتين كل إصدار، لا يكتشف استبعاد مستخدميه بعد الإطلاق.",
    ],
    takeawaysEn: [
      "Accessibility is quality serving everyone: action-named semantics with role, state, and logical order read by a real screen reader.",
      "Touch targets of at least 48 pixels, text scaling that breaks no layout, measured contrast, and meaning never carried by color alone.",
      "Internationalization is complete ARB messages with placeholders and rich Arabic plural forms, not fragment concatenation or hand singular/plural conditions.",
      "RTL is a directional start/end system mirroring automatically, with icons mirroring or staying fixed by meaning, not blind mirroring.",
      "An Arabic-first app tests accessibility, direction, and two languages every release, rather than discovering user exclusion after launch.",
    ],
    glossary: [
      {
        term: "Semantics",
        definition: {
          ar: "وصف دلالي لعنصر واجهة باسمه ودوره وحالته يقرأه قارئ شاشة بدل شكله البصري.",
          en: "A semantic description of an interface element by name, role, and state that a screen reader reads instead of its visual shape.",
        },
      },
      {
        term: "ARB",
        definition: {
          ar: "صيغة ملفات رسائل تدويل في `Flutter` تحمل نصوصًا ووصفًا ومتغيرات وصيغ جمع لكل لغة.",
          en: "Flutter's internationalization message file format carrying strings, descriptions, placeholders, and plural forms per language.",
        },
      },
      {
        term: "Directionality",
        definition: {
          ar: "إعلان اتجاه نص وتخطيط `RTL` أو `LTR` تنعكس معه المفاهيم الاتجاهية تلقائيًا في الشجرة.",
          en: "Declaration of RTL or LTR text and layout direction with which directional concepts mirror automatically in the tree.",
        },
      },
      {
        term: "EdgeInsetsDirectional",
        definition: {
          ar: "حواف بداية ونهاية اتجاهية تنعكس مع اتجاه اللغة بدل يسار ويمين ثابتين يكسرن العربية.",
          en: "Directional start/end insets mirroring with language direction instead of fixed left/right that break Arabic.",
        },
      },
      {
        term: "Touch Target",
        definition: {
          ar: "منطقة لمس عنصر تفاعلي، إرشاديًا 48 بكسل منطقي على الأقل مع تباعد يمنع خطأ الإصبع.",
          en: "An interactive element's touch area, guideline-wise at least 48 logical pixels with spacing preventing finger error.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-accessibility-i18n-rtl-demo.dart
// محاكاة Dart نقية: اختيار جمع عربي وحل اتجاه RTL
// يحاكي ARB/ICU وسلوك
// Directionality.
// شغّل: dart run flutter-accessibility-i18n-rtl-demo.dart

String arabicBooks(int count) {
  if (count == 0) return 'مكتبتك فارغة بعد';
  if (count == 1) return 'لديك كتاب واحد في مكتبتك';
  if (count == 2) return 'لديك كتابان في مكتبتك';
  if (count >= 3 && count <= 10) {
    return 'لديك \$count كتب في مكتبتك';
  }
  if (count >= 11 && count <= 99) {
    return 'لديك \$count كتابًا في مكتبتك';
  }
  return 'لديك \$count كتاب في مكتبتك';
}

String englishBooks(int count) {
  if (count == 0) return 'Your library is empty';
  if (count == 1) return 'You have 1 book in your library';
  return 'You have \$count books in your library';
}

// بداية/نهاية اتجاهية تحل لجهات فيزيائية بلغة
// الاتجاه؛ وشيفرة البداية/النهاية لا تحتاج فروعًا.
String resolveSide(String directional, bool isRtl) {
  if (directional == 'start') return isRtl ? 'right' : 'left';
  if (directional == 'end') return isRtl ? 'left' : 'right';
  return directional;
}

bool iconMirrors(String icon) {
  const directional = {'back_arrow', 'forward_chevron'};
  return directional.contains(icon);
}

void main() {
  for (final count in [0, 1, 2, 5, 20, 100]) {
    print('\$count ar: \${arabicBooks(count)}');
    print('\$count en: \${englishBooks(count)}');
  }

  for (final isRtl in [true, false]) {
    final name = isRtl ? 'RTL (Arabic)' : 'LTR (English)';
    print('\$name: start padding -> '
        '\${resolveSide('start', isRtl)}, '
        'end padding -> \${resolveSide('end', isRtl)}');
  }

  for (final icon in ['back_arrow', 'clock', 'play_button']) {
    print('\$icon mirrors in RTL: \${iconMirrors(icon)}');
  }
}`,
    quiz: [
      {
        questionAr:
          "زر حذف أيقونة بلا اسم يقرأه قارئ الشاشة «زر» فقط، فيخاف مستخدم مكفوف لمسه. ما الإصلاح الدلالي الصحيح؟",
        questionEn:
          "An unnamed delete icon button reads only as 'button' to a screen reader, so a blind user fears touching it. What is the correct semantic fix?",
        optionsAr: [
          "تكبير الأيقونة بصريًا فقط",
          "تسميته بفعل ونتيجة مثل «حذف الكتاب من مكتبتي» عبر وصف دلالي أو تلميح زر قياسي، وفحصه بقارئ شاشة فعلي",
          "إخفاؤه عن قارئ الشاشة نهائيًا",
          "تغيير لونه إلى أحمر أوضح",
        ],
        optionsEn: [
          "Only enlarging the icon visually",
          "Naming it by action and outcome, such as 'Remove the book from my library,' via semantic label or standard button tooltip, checked with a real screen reader",
          "Hiding it from the screen reader entirely",
          "Changing its color to a clearer red",
        ],
        answer: 1,
        explanationAr:
          "مستخدم قارئ الشاشة يقرر بمعنى الفعل ونتيجته لا بشكل الأيقونة أو لونها؛ اسم دلالي واضح وفحص فعلي يجعلان العنصر قابلًا للاستخدام بثقة.",
        explanationEn:
          "A screen-reader user decides by action meaning and outcome, not icon shape or color; a clear semantic name and real check make the element confidently usable.",
      },
      {
        questionAr:
          "شاشة تنكسر عند تكبير خط النظام: نصوص مقصوصة وأزرار تخرج من حاويات ثابتة الارتفاع. ما الإصلاح النظامي؟",
        questionEn:
          "A screen breaks at large system font scale: clipped text and buttons escaping fixed-height containers. What is the systemic fix?",
        optionsAr: [
          "منع تكبير النص داخل التطبيق",
          "تصغير الخط الأساسي حتى يناسب التكبير",
          "حذف النصوص الطويلة من الواجهة",
          "حاويات مرنة وارتفاعات دنيا لا ثابتة وتمرير عند الحاجة، واختبار أكبر مقياس خط في تعريف إتمام كل شاشة",
        ],
        optionsEn: [
          "Preventing text scaling inside the app",
          "Shrinking base font so scaling fits",
          "Deleting long text from the interface",
          "Flexible containers, minimum rather than fixed heights, scrolling where needed, and largest-font-scale testing in every screen's definition of done",
        ],
        answer: 3,
        explanationAr:
          "تكبير النص حق مستخدم واختبار تخطيط؛ مرونة الحاويات والارتفاعات الدنيا تستوعبه، بينما منعه أو تصغيره يستبعد ضعاف البصر عمدًا.",
        explanationEn:
          "Text scaling is a user right and layout test; flexible containers and minimum heights accommodate it, while preventing or shrinking it deliberately excludes weak-vision users.",
      },
      {
        questionAr:
          "نص عربي «لديك 2 كتب» و«لديك 20 كتب» من شرط مفرد وجمع ودمج مقاطع. ما إعادة البناء الصحيحة؟",
        questionEn:
          "Arabic text reads incorrectly for counts 2 and 20, built from a singular/plural condition and fragment concatenation. What is the correct rebuild?",
        optionsAr: [
          "إضافة شروط يدوية أكثر في الشيفرة لكل عدد",
          "ترجمة النص إنجليزيًا فقط وإلغاء العربية",
          "رسالة `ARB` كاملة بصيغ جمع `ICU` عربية غنية ومتغير عدد داخلها، بلا دمج مقاطع ولا منطق لغة في الشيفرة",
          "كتابة العدد كلمات دائمًا لتجنب الجمع",
        ],
        optionsEn: [
          "Adding more hand conditions in code for each count",
          "Translating the text to English only and dropping Arabic",
          "A complete ARB message with rich Arabic ICU plural forms and an internal count placeholder, with no fragment concatenation or language logic in code",
          "Always spelling numbers as words to avoid plurals",
        ],
        answer: 2,
        explanationAr:
          "العربية صيغ جمع متعددة بحسب العدد تحترمها رسائل `ICU` كاملة بمتغير داخلي؛ شروط يدوية ودمج مقاطع ينتجان قواعد وترتيبًا مكسورين مهما كثرت الفروع.",
        explanationEn:
          "Arabic has multiple count-based plural forms respected by complete ICU messages with an internal placeholder; hand conditions and fragment concatenation produce broken grammar and order however many branches multiply.",
      },
      {
        questionAr:
          "تخطيط عربي مكسور: حشو يسار ثابت وسهم رجوع يشير اتجاهًا خاطئًا وشعار منقلب. ما التمييز الصحيح في الإصلاح؟",
        questionEn:
          "Broken Arabic layout: fixed left padding, a back arrow pointing the wrong way, and a flipped logo. What is the correct distinction in fixing it?",
        optionsAr: [
          "حواف ومحاذاة بداية ونهاية اتجاهية تنعكس تلقائيًا، وسهم اتجاه ينعكس لمعناه الاتجاهي، وشعار ثابت لا ينعكس لأنه رمز لا اتجاه له",
          "قلب الشاشة كلها كمرآة بما فيها الشعار والنصوص",
          "إبقاء يسار ويمين ثابتين وإضافة شروط عربية متناثرة",
          "حذف الأسهم والشعار من النسخة العربية",
        ],
        optionsEn: [
          "Directional start/end insets and alignment mirroring automatically, a direction arrow mirroring for its directional meaning, and a fixed logo not mirroring because it is a non-directional symbol",
          "Flipping the whole screen like a mirror including logo and text",
          "Keeping fixed left/right and adding scattered Arabic conditionals",
          "Deleting arrows and logo from the Arabic version",
        ],
        answer: 0,
        explanationAr:
          "`RTL` نظام معان اتجاهية لا مرآة عمياء: تخطيط بداية ونهاية ينعكس، وأيقونة اتجاه تنعكس، ورمز ثابت يبقى؛ بهذا التمييز يصح التخطيط دون كسر هوية أو معنى.",
        explanationEn:
          "RTL is a system of directional meanings, not a blind mirror: start/end layout mirrors, a directional icon mirrors, and a fixed symbol stays; with this distinction layout is correct without breaking identity or meaning.",
      },
    ],
  },
  {
    slug: "flutter-why-when-store-release-push",
    titleAr:
      "لماذا Flutter ومتى تُستخدم؟ مقارنتها بالأصلي وReact Native، وImpeller، ونشر المتاجر والإشعارات",
    titleEn:
      "Why Flutter and when to use it: versus native and React Native, Impeller, store release, and push notifications",
    summaryAr:
      "درس مراجعة ختامي قبل المشروع الختامي يجمع قرار المنصة ويسدّ فجوات دقيقة: صفحة لماذا `Flutter` ومتى تتجنبها مقارنة بالتطوير الأصلي (`Kotlin`/`Swift`) و`React Native`، ومحرك الرسم `Impeller` وعلاقته بأداء الرسوم، وبناءات `const` لتقليل إعادة البناء، ومسارات نشر المتاجر عمليًا (`Google Play Console` بقنوات الاختبار و`TestFlight` في `App Store Connect`)، ومدخل إشعارات الدفع عبر `Firebase Cloud Messaging` (`FCM`) بتصاريحها وحالاتها. يفترض كورس `Dart` المستقل للغة بعمق، فلا يكرره؛ هنا `Dart` بقدر ما يخدم قرار `Flutter` ونشره.",
    summaryEn:
      "A closing review lesson before the capstone that assembles the platform decision and fills precise gaps: a why-Flutter-and-when-to-avoid-it page versus native development (Kotlin/Swift) and React Native, the Impeller rendering engine and its relation to graphics performance, const constructors to reduce rebuilds, practical store-release tracks (Google Play Console testing channels and TestFlight in App Store Connect), and an introduction to push notifications via Firebase Cloud Messaging (FCM) with its permissions and states. It assumes the standalone Dart course for the language in depth and does not repeat it; here Dart appears only as far as it serves the Flutter decision and its release.",
    duration: "85 دقيقة",
    source: "https://docs.flutter.dev/deployment",
    prerequisitesAr: [
      "إتمام وحدات الكورس حتى درس الإتاحة والتدويل؛ هذا درس تجميع وقرار ونشر.",
      "معرفة عملية بالودجت وإدارة الحالة والشبكة و`Firebase` من الدروس السابقة، ولغة `Dart` من كورسها المستقل أو درس الأساسيات هنا.",
    ],
    prerequisitesEn: [
      "Completing the course units through accessibility and i18n; this is a synthesis, decision, and release lesson.",
      "Working knowledge of widgets, state management, networking, and Firebase from earlier lessons, and Dart from its standalone course or the essentials lesson here.",
    ],
    objectivesAr: [
      "اتخاذ قرار موثق: `Flutter` أم أصلي أم `React Native` أم ويب، بمعايير معلنة وحدود معترف بها.",
      "شرح ما يفعله `Impeller` ولماذا يقلل تقطيع أول رسم مقارنة بمحرك الرسم السابق.",
      "استخدام بناءات `const` وفهم أثرها في تقليل إعادة بناء شجرة الودجت.",
      "تنفيذ مسار نشر متاجر بقنوات اختبار: `Play Console` و`TestFlight` قبل الإطلاق العام.",
      "تصميم مدخل إشعارات `FCM` بتصاريح وحالات أمامية وخلفية ومنتهية دون إزعاج المستخدم.",
    ],
    objectivesEn: [
      "Make a documented decision: Flutter, native, React Native, or web, with stated criteria and admitted limits.",
      "Explain what Impeller does and why it reduces first-render jank compared with the previous rendering engine.",
      "Use const constructors and understand their effect on reducing widget-tree rebuilds.",
      "Execute a store-release path with testing tracks: Play Console and TestFlight before public launch.",
      "Design an FCM push-notification introduction with permissions and foreground, background, and terminated states without annoying the user.",
    ],
    explanationAr: [
      "لماذا `Flutter`؟ شيفرة واحدة بـ`Dart` تُرسم واجهتها بنفسها على كل منصة، فتطابق التصميم بدقة البكسل، وإعادة تحميل ساخنة تسرّع التطوير، وأداء قريب من الأصلي لأن الودجت تُرسم بمحرك رسم خاص لا عبر جسور واجهات أصلية. ومتى تتجنبها؟ تطبيق يعتمد بعمق على مزايا منصة جديدة فور صدورها، أو لعبة ثلاثية الأبعاد ثقيلة، أو فريق أصلي خبير قائم بمنتج ناضج، أو تطبيق صغير جدًا يكفيه ويب متجاوب. أمام `React Native` تتفوق `Flutter` في اتساق الرسم عبر المنصات والأداء المتوقع، ويتفوق `React Native` حين يملك الفريق خبرة `React` و`JavaScript` عميقة ويريد مشاركة منطق مع ويب قائم. أمام الأصلي تتفوق في سرعة التسليم ووحدة الفريق، ويتفوق الأصلي في الوصول الفوري لأحدث واجهات النظام وأصغر حجم تطبيق.",
      "`Impeller` محرك الرسم الحديث في `Flutter` الذي يستبدل توليد شيفرة تظليل (`Shaders`) وقت التشغيل — مصدر تقطيع أول ظهور للرسوم المعقدة — بتجميع مسبق وقت البناء. النتيجة رسوم أنعم خاصة في أول تشغيل والانتقالات الأولى. عمليًا: حدّث `Flutter`، واختبر الأداء على جهاز حقيقي متوسط لا على محاكي قوي، وقِس بـ`DevTools` قبل اتهام المحرك؛ أغلب التقطيع من إعادة بناء واسعة أو صور ضخمة أو عمل متزامن على خيط الواجهة، لا من الرسم ذاته.",
      "بناءات `const` أرخص أداة أداء: ودجت ثابتة القيم تُنشأ مرة وتُشارك، فتتخطاها إعادة البناء عند تحديث الأب. اجعل كل ما لا يتغير `const` — نصوص ثابتة وحشوات وأيقونات — وفعّل قاعدة المحلّل `prefer_const_constructors` لتفرضها آليًا. تتصل بها مفاتيح (`Keys`) التي درستها: `const` يقلل العمل، والمفتاح الصحيح يحفظ الحالة عند إعادة ترتيب القوائم؛ أداتان مختلفتان لمشكلتين مختلفتين لا تخلط بينهما.",
      "نشر المتاجر مسار قنوات لا زر واحد: في `Google Play Console` ترفع حزمة `AAB` موقعة إلى قناة اختبار داخلي ثم مغلق ثم مفتوح ثم إنتاج، مع نموذج أمان بيانات وتصنيف محتوى وسياسة خصوصية. في `App Store Connect` ترفع البناء إلى `TestFlight` لمختبرين داخليين وخارجيين بمراجعة مبسطة، ثم ترسله لمراجعة `App Store` الكاملة مع لقطات ووصف وملصق خصوصية. القاعدة: لا إطلاق عام قبل قناة اختبار حقيقية على أجهزة متنوعة، ولا مفاجآت مراجعة في يوم الإطلاق؛ ابنِ زمن المراجعة والرفض المحتمل في خطتك.",
      "إشعارات الدفع عبر `FCM` ثلاث حالات يجب تصميمها كلها: التطبيق في المقدمة (تعرض تنبيهًا داخل التطبيق بقرارك)، وفي الخلفية (يصل الإشعار للنظام ويفتح التطبيق عند النقر)، ومنتهٍ تمامًا (يُفتح من الإشعار ويجب قراءة الرسالة الابتدائية). وفوقها تصريح صريح في `Android 13+` و`iOS` يُطلب في لحظة قيمة مفهومة لا عند أول فتح، ورمز جهاز (`Token`) يُحفظ ويُحدَّث على خادمك، وبيانات إضافية (`Data Payload`) للتنقل العميق إلى الشاشة المقصودة. إشعار بلا قيمة فورية للمستخدم يعلّمه إيقاف إشعاراتك نهائيًا.",
    ],
    explanationEn: [
      "Why Flutter? One Dart codebase that draws its own interface on every platform, matching design to the pixel, with hot reload speeding development and near-native performance because widgets render through its own engine, not bridges to native views. When avoid it? An app depending deeply on brand-new platform features the day they ship, a heavy 3D game, an existing expert native team with a mature product, or a tiny app a responsive web page suffices for. Against React Native, Flutter leads in cross-platform rendering consistency and predictable performance, while React Native leads when the team owns deep React and JavaScript expertise and wants to share logic with an existing web app. Against native, Flutter leads in delivery speed and one team, while native leads in immediate access to the newest system APIs and the smallest app size.",
      "Impeller is Flutter's modern rendering engine, replacing runtime shader compilation—the source of jank on first appearance of complex graphics—with ahead-of-time compilation at build. The result is smoother graphics, especially on first run and first transitions. Practically: keep Flutter updated, test performance on a real mid-range device not a powerful emulator, and measure with DevTools before blaming the engine; most jank comes from wide rebuilds, huge images, or synchronous work on the UI thread, not from rendering itself.",
      "Const constructors are the cheapest performance tool: a widget with fixed values is created once and shared, so rebuilds skip it when its parent updates. Make everything unchanging const—fixed texts, paddings, icons—and enable the prefer_const_constructors analyzer rule to enforce it automatically. Keys, which you studied, connect here: const reduces work, and the right key preserves state when lists reorder; two different tools for two different problems, do not confuse them.",
      "Store release is a track path, not one button: in Google Play Console you upload a signed AAB to internal, then closed, then open testing, then production, with a data-safety form, content rating, and privacy policy. In App Store Connect you upload the build to TestFlight for internal and external testers with a lighter review, then submit to full App Store review with screenshots, description, and a privacy label. The rule: no public launch before a real testing track on varied devices, and no review surprises on launch day; build review time and possible rejection into your plan.",
      "Push notifications via FCM have three states you must design all of: the app in the foreground (you show an in-app alert by your decision), in the background (the notification reaches the system and opens the app on tap), and fully terminated (opened from the notification, and the initial message must be read). Above them sits explicit permission on Android 13+ and iOS, requested at a moment of understood value not on first open, a device token saved and refreshed on your server, and a data payload for deep navigation to the intended screen. A notification with no immediate value to the user teaches them to disable your notifications forever.",
    ],
    sections: [
      {
        title: {
          ar: "صفحة القرار: Flutter أم أصلي أم React Native أم ويب",
          en: "The decision page: Flutter, native, React Native, or web",
        },
        paragraphs: {
          ar: [
            "قرار المنصة يلزم الفريق سنوات؛ وثّقه بمعايير قبل النتيجة واعترف بكلفة الفائز، كما ستدافع عنه في مشروعك الختامي ومقابلات العمل.",
          ],
          en: [
            "A platform decision binds the team for years; document it with criteria before the conclusion and admit the winner's cost, as you will defend it in your capstone and job interviews.",
          ],
        },
        table: {
          title: {
            ar: "متى تختار ماذا لبناء تطبيق جوال",
            en: "When to choose what for building a mobile app",
          },
          headers: {
            ar: ["الخيار", "يُختار حين", "الثمن أو الحد"],
            en: ["Option", "Choose it when", "The price or limit"],
          },
          rows: [
            {
              cellsAr: [
                "Flutter",
                "منتج لمنصتين بتصميم متسق وفريق واحد وسرعة تسليم",
                "حجم تطبيق أكبر، ووصول لمزايا منصة جديدة عبر إضافات قد يتأخر",
              ],
              cellsEn: [
                "Flutter",
                "A two-platform product with consistent design, one team, fast delivery",
                "Larger app size, and access to new platform features via plugins may lag",
              ],
            },
            {
              cellsAr: [
                "أصلي Kotlin/Swift",
                "أحدث واجهات نظام فورًا، أداء وحجم أقصيان، فريق أصلي قائم",
                "شيفرتان وفريقان وصيانة مضاعفة",
              ],
              cellsEn: [
                "Native Kotlin/Swift",
                "Newest system APIs immediately, maximum performance and size, an existing native team",
                "Two codebases, two teams, doubled maintenance",
              ],
            },
            {
              cellsAr: [
                "React Native",
                "خبرة React عميقة ومشاركة منطق مع ويب قائم",
                "رسم عبر مكونات أصلية: اختلافات منصات وجسور تحتاج ضبطًا",
              ],
              cellsEn: [
                "React Native",
                "Deep React expertise and shared logic with an existing web app",
                "Rendering through native components: platform differences and bridges needing care",
              ],
            },
            {
              cellsAr: [
                "ويب متجاوب/PWA",
                "محتوى وخدمات بلا مزايا جهاز عميقة ووصول بلا تثبيت",
                "إشعارات وقدرات جهاز ومتاجر أضعف أو غائبة",
              ],
              cellsEn: [
                "Responsive web/PWA",
                "Content and services without deep device features, access without installation",
                "Notifications, device capabilities, and store presence weaker or absent",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Impeller وconst: أداء رسم وإعادة بناء بأرخص الأدوات",
          en: "Impeller and const: rendering and rebuild performance with the cheapest tools",
        },
        paragraphs: {
          ar: [
            "فعّل `const` حيثما ثبتت القيم، واترك `Impeller` يرسم؛ ثم قِس على جهاز متوسط حقيقي بـ`DevTools` (مخطط الإطارات وإعادة البناء) قبل أي تحسين آخر. التحسين بلا قياس تخمين متنكر.",
          ],
          en: [
            "Enable const wherever values are fixed and let Impeller render; then measure on a real mid-range device with DevTools (frame chart and rebuilds) before any other optimization. Optimization without measurement is disguised guessing.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "class CourseCard extends StatelessWidget {\n  const CourseCard({super.key, required this.title});\n  final String title;\n\n  @override\n  Widget build(BuildContext context) {\n    return const Card(\n      child: Padding(\n        padding: EdgeInsets.all(16),\n        child: Row(children: [\n          Icon(Icons.school),\n          SizedBox(width: 12),\n          // عنوان متغير يأتي من البيانات لا من const\n        ]),\n      ),\n    );\n  }\n}",
          explanation: {
            ar: "منشئ const للودجت وبطاقة وحشوة وأيقونة ثابتة كلها const، فتتخطاها إعادة البناء. ما يتغير من البيانات يبقى خارج const بصدق؛ المحلّل بقاعدة prefer_const_constructors ينبّهك لكل فرصة فائتة.",
            en: "A const widget constructor with card, padding, and icon all const, so rebuilds skip them. What changes from data honestly stays outside const; the analyzer's prefer_const_constructors rule flags every missed opportunity.",
          },
          expectedOutput: "إعادة بناء أقل عند تحديث الأب",
        },
      },
      {
        title: {
          ar: "قنوات النشر: Play Console وTestFlight قبل الإطلاق العام",
          en: "Release tracks: Play Console and TestFlight before public launch",
        },
        paragraphs: {
          ar: [
            "ابنِ حزمة موقعة (`AAB` لأندرويد و`IPA` لآيفون) من خط `CI` لا من جهازك، ومرّرها بقنوات: داخلي لفريقك، مغلق/خارجي لمختبرين حقيقيين، ثم إنتاج تدريجي بنسبة مئوية تراقب معها الأعطال (`Crashlytics`) قبل التعميم. جهّز مبكرًا ما تطلبه المراجعة: سياسة خصوصية منشورة، نموذج أمان بيانات صادق، لقطات بأحجام مطلوبة، وحساب تجريبي للمراجع إن تطلب التطبيق تسجيل دخول. رفض المراجعة حدث عادي يُدار بتصحيح وإعادة إرسال، لا كارثة إن خططت لزمنه.",
          ],
          en: [
            "Build a signed bundle (AAB for Android, IPA for iPhone) from CI, not your machine, and pass it through tracks: internal for your team, closed/external for real testers, then staged production at a percentage while watching crashes (Crashlytics) before full rollout. Prepare early what review demands: a published privacy policy, an honest data-safety form, screenshots at required sizes, and a demo account for the reviewer if the app requires login. A review rejection is a normal event managed by fixing and resubmitting, not a disaster if you planned its time.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "flutter build appbundle --release --flavor prod\nflutter build ipa --release --flavor prod\n# ارفع AAB إلى Play Console (قناة داخلية أولًا)\n# ارفع IPA إلى App Store Connect ثم TestFlight",
          explanation: {
            ar: "أمرا بناء الإصدار بنكهة الإنتاج؛ الرفع بعدهما إلى قنوات اختبار لا إلى الإنتاج مباشرة. التوقيع ومفاتيحه من درس النشر السابق، وهنا ترتيب القنوات والمراجعة.",
            en: "The two release build commands with the production flavor; upload after them goes to testing tracks, not straight to production. Signing and keys come from the earlier release lesson; here the track and review order.",
          },
          expectedOutput: "حزمتان موقعتان جاهزتان لقنوات الاختبار",
        },
      },
      {
        title: {
          ar: "إشعارات FCM: تصريح وحالات ثلاث وتنقل عميق",
          en: "FCM notifications: permission, three states, and deep navigation",
        },
        paragraphs: {
          ar: [
            "اطلب التصريح بعد أن يفهم المستخدم قيمة الإشعار (بعد أول إنجاز مثلًا)، واحفظ رمز الجهاز على خادمك وحدّثه عند تغيّره، وصمّم الحالات الثلاث: مقدمة بتنبيه داخلي، وخلفية بفتح عند النقر، ومنتهية بقراءة الرسالة الابتدائية. أرفق بيانات تنقل (`route` ومعرّف) حتى يصل النقر إلى الشاشة المقصودة لا إلى الرئيسية دائمًا.",
          ],
          en: [
            "Request permission after the user understands the notification's value (after a first achievement, for example), save the device token on your server and refresh it on change, and design the three states: foreground with an in-app alert, background opening on tap, and terminated by reading the initial message. Attach navigation data (route and id) so a tap lands on the intended screen, not always home.",
          ],
        },
        code: {
          language: "dart",
          snippet:
            "final messaging = FirebaseMessaging.instance;\n\nfinal settings = await messaging.requestPermission();\nif (settings.authorizationStatus == AuthorizationStatus.authorized) {\n  final token = await messaging.getToken();\n  // احفظ token على خادمك مرتبطًا بالمستخدم، وحدّثه عند onTokenRefresh\n}\n\nFirebaseMessaging.onMessage.listen((message) {\n  // مقدمة: اعرض تنبيهًا داخل التطبيق بقرارك\n});\nFirebaseMessaging.onMessageOpenedApp.listen((message) {\n  final route = message.data['route'];\n  // خلفية: تنقّل عميق إلى الشاشة المقصودة\n});\nfinal initial = await messaging.getInitialMessage();\n// منتهية: عالج الرسالة الابتدائية إن وجدت بعد بناء الواجهة",
          explanation: {
            ar: "تصريح صريح، رمز جهاز يُحفظ على الخادم، ومستمع لكل حالة من الحالات الثلاث مع بيانات تنقل. هذا هيكل المدخل الكامل؛ الإرسال نفسه من خادمك عبر FCM لا من التطبيق.",
            en: "Explicit permission, a device token saved on the server, and a listener for each of the three states with navigation data. This is the complete entry skeleton; sending itself happens from your server via FCM, not from the app.",
          },
          expectedOutput: "تصريح ورمز وحالات ثلاث معالجة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "إشعار بلا قيمة يغلق الباب",
            en: "A valueless notification closes the door",
          },
          body: {
            ar: "اطلب التصريح في لحظة قيمة، وأرسل ما يفيد المستخدم فورًا فقط. من يوقف إشعاراتك بعد إزعاج نادرًا ما يعيد تفعيلها.",
            en: "Request permission at a moment of value, and send only what benefits the user immediately. Whoever disables your notifications after annoyance rarely re-enables them.",
          },
        },
      },
      {
        title: {
          ar: "أين يقف Dart من قرار Flutter؟",
          en: "Where does Dart stand in the Flutter decision?",
        },
        paragraphs: {
          ar: [
            "`Dart` لغة `Flutter` وسبب كثير من قوته: سلامة `null` صوتية، وبناءات `const`، وتجميع مسبق (`AOT`) لأداء الإنتاج وتجميع فوري (`JIT`) لإعادة التحميل الساخنة أثناء التطوير. تعمّق اللغة — مستقبلات وتدفقات وأنواع عامة وحزم واختبار — مكانه كورس `Dart` المستقل حتى لا تتعلم إطارًا قبل لغته؛ هنا يكفي أن تعرف أن اختيار `Flutter` اختيار `Dart` معه، وأن مهارتها تنتقل أيضًا إلى خادم وأدوات سطر أوامر عند الحاجة.",
          ],
          en: [
            "Dart is Flutter's language and the reason for much of its strength: sound null safety, const constructors, ahead-of-time (AOT) compilation for production performance and just-in-time (JIT) for hot reload during development. Language depth—futures, streams, generics, packages, testing—belongs to the standalone Dart course so you do not learn a framework before its language; here it suffices to know choosing Flutter chooses Dart with it, and its skill also transfers to servers and command-line tools when needed.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إطلاق عام بلا قناة اختبار",
          en: "Public launch with no testing track",
        },
        body: {
          ar: "أول مستخدم حقيقي يجب أن يكون مختبرًا في قناة داخلية أو TestFlight، لا عميلًا في الإنتاج يكتشف عطل جهاز لم تملكه.",
          en: "The first real user should be a tester on an internal track or TestFlight, not a production customer discovering a device bug you never owned.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "لوم المحرك قبل القياس",
          en: "Blaming the engine before measuring",
        },
        body: {
          ar: "أغلب التقطيع إعادة بناء واسعة أو صور ضخمة أو عمل متزامن على خيط الواجهة. قِس بـDevTools على جهاز متوسط قبل أي استنتاج عن Impeller.",
          en: "Most jank is wide rebuilds, huge images, or synchronous work on the UI thread. Measure with DevTools on a mid-range device before any conclusion about Impeller.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مفاتيح توقيع في المستودع",
          en: "Signing keys in the repository",
        },
        body: {
          ar: "مفتاح توقيع أندرويد وشهادات آيفون أسرار نشر؛ احفظها في خزنة CI لا في Git، وفقدان مفتاح الرفع قد يمنع تحديث تطبيقك المنشور.",
          en: "The Android signing key and iPhone certificates are release secrets; keep them in CI vaults, not Git, and losing the upload key can block updating your published app.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وثيقة قرار منصة",
          en: "A platform decision document",
        },
        prompt: {
          ar: "اختر منتج جوال واقعيًا واكتب وثيقة قرار من صفحة: Flutter والأصلي وReact Native والويب، المعايير، الحكم، وكلفة الفائز وخطة خروج.",
          en: "Pick a realistic mobile product and write a one-page decision document: Flutter, native, React Native, and web, the criteria, the verdict, the winner's cost, and an exit plan.",
        },
        requirements: {
          ar: [
            "معايير معلنة قبل النتيجة",
            "حدّ واحد على الأقل للخيار الفائز",
            "أثر فريقك الحالي وخبرته في الحكم",
          ],
          en: [
            "Criteria stated before the conclusion",
            "At least one limit of the winning option",
            "The effect of your current team and its expertise on the verdict",
          ],
        },
      },
      {
        title: {
          ar: "قناة اختبار وإشعار كامل الحالات",
          en: "A testing track and a full-state notification",
        },
        prompt: {
          ar: "ارفع بناء إصدار إلى قناة اختبار داخلية أو TestFlight، وأضف إشعار FCM يعالج الحالات الثلاث بتنقل عميق، ووثّق بدليل تشغيل أو لقطات.",
          en: "Upload a release build to an internal testing track or TestFlight, and add an FCM notification handling all three states with deep navigation, documented with run evidence or screenshots.",
        },
        requirements: {
          ar: [
            "بناء موقّع من CI أو موثق الخطوات",
            "تصريح يُطلب في لحظة قيمة",
            "حالات مقدمة وخلفية ومنتهية مختبرة",
          ],
          en: [
            "A signed build from CI or documented steps",
            "Permission requested at a moment of value",
            "Foreground, background, and terminated states tested",
          ],
        },
        hint: {
          ar: "ابدأ بقناة داخلية لمختبر واحد؛ الهدف إثبات المسار كاملًا لا عدد المختبرين.",
          en: "Start with an internal track for one tester; the goal is proving the full path, not tester count.",
        },
      },
    ],
    takeawaysAr: [
      "Flutter لمنصتين بتصميم متسق وفريق واحد؛ الأصلي لأحدث واجهات النظام، وReact Native لخبرة React ومشاركة ويب، والويب للمحتوى الخفيف.",
      "Impeller يجمع التظليل مسبقًا فيقلل تقطيع أول رسم؛ قِس بـDevTools قبل لوم المحرك.",
      "const أرخص أداء: كل ثابت const، والمفاتيح لحفظ الحالة عند إعادة الترتيب.",
      "النشر قنوات اختبار قبل إنتاج تدريجي، بسياسة خصوصية وأمان بيانات وحساب مراجعة جاهزة مبكرًا.",
      "إشعارات FCM تصريح في لحظة قيمة وحالات ثلاث وتنقل عميق، أو إيقاف نهائي من المستخدم.",
      "اختيار Flutter اختيار Dart معه؛ تعمّق اللغة في كورسها المستقل.",
    ],
    takeawaysEn: [
      "Flutter for two platforms with consistent design and one team; native for the newest system APIs, React Native for React expertise and web sharing, web for light content.",
      "Impeller pre-compiles shaders, reducing first-render jank; measure with DevTools before blaming the engine.",
      "Const is the cheapest performance: everything fixed is const, and keys preserve state on reorder.",
      "Release is testing tracks before staged production, with privacy policy, data safety, and a review account ready early.",
      "FCM notifications are permission at a moment of value, three states, and deep navigation—or permanent disable by the user.",
      "Choosing Flutter chooses Dart with it; deepen the language in its standalone course.",
    ],
    glossary: [
      {
        term: "Impeller",
        definition: {
          ar: "محرك رسم Flutter الحديث الذي يجمع التظليل مسبقًا فيقلل تقطيع أول رسم.",
          en: "Flutter's modern rendering engine that pre-compiles shaders, reducing first-render jank.",
        },
      },
      {
        term: "TestFlight",
        definition: {
          ar: "قناة اختبار آيفون في App Store Connect لمختبرين داخليين وخارجيين قبل الإطلاق.",
          en: "The iPhone testing channel in App Store Connect for internal and external testers before launch.",
        },
      },
      {
        term: "FCM",
        definition: {
          ar: "Firebase Cloud Messaging: خدمة إشعارات دفع ترسل من خادمك إلى أجهزة المستخدمين.",
          en: "Firebase Cloud Messaging: a push-notification service sending from your server to user devices.",
        },
      },
      {
        term: "AAB",
        definition: {
          ar: "Android App Bundle: حزمة نشر أندرويد يولّد منها المتجر نسخًا مهيأة لكل جهاز.",
          en: "Android App Bundle: the Android publishing bundle from which the store generates per-device optimized versions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// أكاديمية سند — قرار Flutter قبل المشروع الختامي.\nconst decision = <String, String>{\n  'two platforms, one team': 'Flutter',\n  'newest system APIs day one': 'native Kotlin/Swift',\n  'deep React team, shared web logic': 'React Native',\n  'light content, no install': 'responsive web/PWA',\n  'release path': 'testing tracks, then staged production',\n};\n\ndecision.forEach((context, verdict) => print('$context: $verdict'));",
    quiz: [
      {
        questionAr:
          "منتج لمنصتين بتصميم متسق وفريق صغير وموعد قريب بلا اعتماد على مزايا منصة جديدة. القرار الأقرب؟",
        questionEn:
          "A two-platform product with consistent design, a small team, and a near deadline, with no dependence on new platform features. The closest decision?",
        optionsAr: [
          "أصلي بشيفرتين وفريقين",
          "Flutter: شيفرة واحدة ورسم متسق وسرعة تسليم",
          "ويب فقط مهما احتاج الجهاز",
          "تأجيل القرار حتى يكبر الفريق",
        ],
        optionsEn: [
          "Native with two codebases and two teams",
          "Flutter: one codebase, consistent rendering, fast delivery",
          "Web only whatever the device needs",
          "Postpone the decision until the team grows",
        ],
        answer: 1,
        explanationAr:
          "اتساق المنصتين ووحدة الفريق والموعد هي أرض Flutter الطبيعية.",
        explanationEn:
          "Two-platform consistency, one team, and a deadline are Flutter's natural land.",
      },
      {
        questionAr: "ماذا يغيّر Impeller مقارنة بمحرك الرسم السابق؟",
        questionEn:
          "What does Impeller change compared with the previous rendering engine?",
        optionsAr: [
          "يجمع التظليل مسبقًا وقت البناء فيقلل تقطيع أول رسم",
          "يلغي الحاجة إلى Dart",
          "يرسم عبر واجهات أصلية لكل منصة",
          "يضاعف حجم التطبيق دائمًا",
        ],
        optionsEn: [
          "It pre-compiles shaders at build time, reducing first-render jank",
          "It removes the need for Dart",
          "It renders through native views per platform",
          "It always doubles app size",
        ],
        answer: 0,
        explanationAr:
          "توليد التظليل وقت التشغيل كان مصدر تقطيع أول ظهور؛ التجميع المسبق يزيله.",
        explanationEn:
          "Runtime shader generation was the first-appearance jank source; ahead-of-time compilation removes it.",
      },
      {
        questionAr:
          "بناء إصدار جاهز وموعد إطلاق غدًا بلا أي قناة اختبار. الحكم المهني؟",
        questionEn:
          "A release build is ready and launch is tomorrow with no testing track at all. The professional verdict?",
        optionsAr: [
          "أطلق إنتاجًا كاملًا فورًا",
          "أرسل APK بالبريد للمستخدمين",
          "قناة داخلية/TestFlight أولًا ثم إنتاج تدريجي مراقب بالأعطال",
          "احذف سياسة الخصوصية لتسريع المراجعة",
        ],
        optionsEn: [
          "Launch full production immediately",
          "Email the APK to users",
          "Internal track/TestFlight first, then staged production watched by crash reporting",
          "Delete the privacy policy to speed review",
        ],
        answer: 2,
        explanationAr:
          "أول مستخدم حقيقي مختبر في قناة، والإنتاج تدريجي لا قفزة عمياء.",
        explanationEn:
          "The first real user is a tester on a track, and production is staged, not a blind jump.",
      },
      {
        questionAr:
          "إشعار FCM يصل والتطبيق منتهٍ تمامًا، ونقر المستخدم. ما يجب أن يحدث؟",
        questionEn:
          "An FCM notification arrives while the app is fully terminated, and the user taps. What must happen?",
        optionsAr: [
          "لا شيء؛ الحالة المنتهية لا تُعالج",
          "تُحذف الرسالة تلقائيًا",
          "يُعاد طلب التصريح فقط",
          "يُفتح التطبيق ويقرأ الرسالة الابتدائية ويتنقل عميقًا للشاشة المقصودة",
        ],
        optionsEn: [
          "Nothing; the terminated state is not handled",
          "The message is deleted automatically",
          "Permission is only re-requested",
          "The app opens, reads the initial message, and deep-navigates to the intended screen",
        ],
        answer: 3,
        explanationAr:
          "الحالة المنتهية ثالث الحالات الواجب تصميمها: رسالة ابتدائية وتنقل عميق ببياناتها.",
        explanationEn:
          "The terminated state is the third state that must be designed: initial message and deep navigation from its data.",
      },
    ],
  },
  {
    slug: "flutter-capstone-production-app",
    titleAr:
      "المشروع الختامي: تطبيق `Flutter` إنتاجي من الطرف إلى الطرف بمعايير قبول وسلّم تقييم موزون",
    titleEn:
      "Capstone: a production Flutter app end to end, with acceptance criteria and a weighted rubric",
    summaryAr:
      "مشروع ختامي يجمع دورة `Flutter` كلها في نظام واحد متماسك: تطبيق إنتاجي كامل بإدارة حالة منضبطة، وواجهة برمجية مع تخزين مؤقت يعمل دون اتصال، ومصادقة آمنة بلا أسرار في التطبيق، واختبارات وحدة وودجت وتكامل، وخط أنابيب أخضر يبني حزمة موقعة جاهزة للمتجر، ومرور وصول واتجاه عربي كامل، وأصول قائمة متجر صادقة. لا يكفي أن يعمل مسار سعيد على جهازك؛ يجب أن تصمد الأدلة أمام مراجع يفحص أرقامًا واختبارات وبناءات. معايير القبول هنا قابلة للقياس وإعادة الفحص، وسلّم التقييم موزون من 100 نقطة بأدلة مطلوبة وخصومات صريحة معلنة قبل التقييم، على نمط مشروع `REST/OpenAPI` الختامي.",
    summaryEn:
      "A capstone gathering the whole Flutter course into one coherent system: a complete production app with disciplined state management, an API with offline-capable caching, secure authentication with no secrets in the app, unit, widget, and integration tests, a green pipeline building a signed store-ready bundle, a full accessibility and Arabic-direction pass, and honest store-listing assets. A happy path working on your machine is not enough; evidence must withstand a reviewer checking numbers, tests, and builds. Acceptance criteria here are measurable and re-checkable, and the rubric is weighted out of 100 points with required evidence and explicit deductions declared before grading, modeled on the REST/OpenAPI capstone.",
    duration: "140 دقيقة",
    source: "https://docs.flutter.dev/testing/overview",
    prerequisitesAr: [
      "إتمام وحدات `Flutter` الثلاث كلها: الواجهات والحالة والشبكة والتخزين في الأوليين، والحركة والقنوات والأداء والبيئات والإصدار والوصول في هذه الوحدة.",
      "قدرة على تشغيل اختبارات وبناء إصدار وخط أنابيب محليًا أو سحابيًا، لأن المشروع يقيم بأدلة قابلة لإعادة التشغيل لا بعرض مرئي.",
      "حساب متجر أو خطة صادقة لرسومه ومراجعته إن كان النشر فعليًا، أو بناء موقع جاهز ووثائق إصدار إن بقي النشر خطوة تالية معلنة.",
    ],
    prerequisitesEn: [
      "All three Flutter units: interfaces, state, networking, and storage in the first two; motion, channels, performance, environments, release, and accessibility in this unit.",
      "Ability to run tests, a release build, and a pipeline locally or in the cloud, because the project is graded by re-runnable evidence, not visual presentation.",
      "A store account or an honest plan for its fees and review if publishing is real, or a signed ready build and release documentation if publishing is a declared next step.",
    ],
    objectivesAr: [
      "بناء تطبيق متماسك بمعمارية طبقات واضحة وإدارة حالة واحدة منضبطة لا حلول متناثرة لكل شاشة.",
      "دمج واجهة برمجية حقيقية أو محاكاة موثقة مع تخزين مؤقت يعمل دون اتصال ومزامنة عند عودة الشبكة.",
      "تنفيذ مصادقة آمنة برموز محفوظة بأمان وبلا أي سر خادم داخل حزمة التطبيق الموزعة.",
      "إثبات الجودة باختبارات وحدة وودجت وتكامل وخط أنابيب أخضر وبناء إصدار موقع قابل للفحص.",
      "إتمام مرور وصول واتجاه عربي وأصول متجر صادقة، وتقييم العمل بسلّم موزون قبل أي تسليم.",
    ],
    objectivesEn: [
      "Build a coherent app with clear layered architecture and one disciplined state approach, not scattered per-screen solutions.",
      "Integrate a real API or documented mock with offline-capable caching and synchronization when the network returns.",
      "Implement secure authentication with safely stored tokens and no server secret inside the distributed app bundle.",
      "Prove quality with unit, widget, and integration tests, a green pipeline, and an inspectable signed release build.",
      "Complete an accessibility and Arabic-direction pass and honest store assets, assessing the work with a weighted rubric before any submission.",
    ],
    explanationAr: [
      "المشروع الختامي محاكاة مصغرة لهندسة تطبيق إنتاجي: نظام واحد يجب أن تتسق فيه قرارات الدورة كلها، ولا يكفي مسار سعيد يعمل مرة على جهازك، بل يجب أن يصمد أمام شبكة تنقطع، ومستخدم يرفض إذنًا، وخط عربي مكبر، ومراجع يسأل أين الدليل. النطاق المقترح تطبيق مكتبة قراءة شخصية — حساب ومكتبة كتب وتقدم قراءة وتنزيل دون اتصال وبحث — أو نطاق مكافئ متفق عليه فيه مصادقة وبيانات شبكية وتخزين محلي وميزة تحتاج إذنًا وحركة ذات معنى. ألفة النطاق مقصودة: التقييم على جودة الهندسة لا غرابة الفكرة، وكل محور في السلّم يقابل درسًا في الدورة تستطيع الرجوع إليه عند التعثر.",
      "المنتج الأول معمارية وبيانات متماسكة: طبقات عرض وحالة ومجال وبيانات بحدود واضحة، وإدارة حالة واحدة مختارة بمبرر موثق تطبق باتساق، وواجهة برمجية حقيقية أو محاكاة موثقة العقد، وتخزين مؤقت محلي يعرض آخر بيانات معروفة دون اتصال ويزامن عند عودة الشبكة بلا فقدان أو تكرار، ومصادقة برموز وصول قصيرة وتحديث آمن محفوظة في تخزين آمن للمنصة، وبلا أي سر خادم في الحزمة. أخطاء الشبكة والخوادم تترجم حالات واجهة مفهومة — تحميل وفراغ وخطأ قابل لإعادة المحاولة — لا شاشات بيضاء أو انهيارات. وبيئات تطوير وتجريب وإنتاج منفصلة الإعداد كما تعلمت، فلا يختبر المشروع على بيانات حقيقية ولا يشحن بناء متجر يشير لبيئة وهمية.",
      "المنتج الثاني أدلة جودة لا ادعاءات: اختبارات وحدة لمنطق مجال وحالة، واختبارات ودجت لشاشات جوهرية بحالاتها — تحميل وبيانات وفراغ وخطأ — واختبار تكامل واحد على الأقل لمهمة كاملة كتسجيل دخول وفتح كتاب، وكلها خضراء في خط أنابيب عند كل دفع مع تحليل ثابت وتنسيق مفحوص. بناء إصدار موقع ينتج من خط الأنابيب أو سكربت موثق برقم إصدار وبناء متزايد ووسم شيفرة وملاحظات إصدار، وأداء مقاس في وضع ملف شخصي على سيناريو تمرير أو فتح شاشة بأرقام مسجلة. عمل بلا دليل قابل لإعادة التشغيل لا يأخذ نقاط محوره مهما بدا مقنعًا في عرض تقديمي؛ هذه قاعدة السلّم الأولى والأقسى والأعدل.",
      "المنتج الثالث جاهزية مستخدم ومتجر: مرور وصول كامل بمهمة قارئ شاشة وأهداف لمس وتكبير خط وتباين، واتجاه عربي كامل برسائل مدولة وصيغ جمع صحيحة وتخطيط بداية ونهاية، وأذونات بطلب سياقي ورفض رشيق، وأصول قائمة متجر صادقة — اسم ووصف ولقطات من التطبيق الفعلي وسياسة خصوصية وتصريحات بيانات مطابقة للسلوك. معايير القبول في هذا الدرس أرقام وعتبات وأدلة يعيد مراجع فحصها بأمر أو بناء أو تقرير، وسلّم التقييم يوزع 100 نقطة على محاور تعكس أولويات إنتاج حقيقية ويعلن خصومات صريحة لأخطاء هيكلية قبل التقييم فتصلحها قبل التسليم. ابدأ بشريحة عمودية واحدة مكتملة — تسجيل دخول وقائمة كتب من شبكة وتخزين واختبار وخط أنابيب — ثم وسع فوق أساس مثبت.",
    ],
    explanationEn: [
      "The capstone is a miniature simulation of production app engineering: one system where every course decision must cohere, where a happy path working once on your machine is not enough, and where the work must withstand a dropping network, a user denying permission, scaled Arabic text, and a reviewer asking where the evidence is. The suggested domain is a personal reading-library app—account, book library, reading progress, offline download, and search—or an equivalent agreed domain with authentication, network data, local storage, a permission-needing feature, and meaningful motion. Domain familiarity is deliberate: grading targets engineering quality, not idea novelty, and every rubric axis maps to a course lesson you can return to when stuck.",
      "The first product is coherent architecture and data: presentation, state, domain, and data layers with clear boundaries; one state-management approach chosen with documented justification and applied consistently; a real API or contract-documented mock; local caching showing last known data offline and synchronizing when the network returns without loss or duplication; authentication with short-lived access tokens and secure refresh stored in platform secure storage; and no server secret in the bundle. Network and server errors translate into understandable interface states—loading, empty, retryable error—not white screens or crashes. Development, staging, and production environments have separated configuration as you learned, so the project never tests on real data nor ships a store build pointing at a fake environment.",
      "The second product is quality evidence, not claims: unit tests for domain and state logic, widget tests for core screens in their states—loading, data, empty, error—and at least one integration test for a complete task such as signing in and opening a book, all green in a pipeline on every push with static analysis and checked formatting. A signed release build is produced by the pipeline or a documented script with version and increasing build number, code tag, and release notes, and performance is measured in profile mode on a scroll or screen-open scenario with recorded numbers. Work without re-runnable evidence earns no axis points however convincing in a presentation; this is the rubric's first, harshest, and fairest rule.",
      "The third product is user and store readiness: a full accessibility pass with a screen-reader task, touch targets, font scaling, and contrast; complete Arabic direction with internationalized messages, correct plural forms, and start/end layout; permissions with contextual request and graceful denial; and honest store-listing assets—name, description, screenshots from the actual app, privacy policy, and data declarations matching behavior. This lesson's acceptance criteria are numbers, thresholds, and evidence a reviewer re-checks by command, build, or report, and the rubric distributes 100 points over axes reflecting real production priorities, declaring explicit deductions for structural errors before grading so you fix them before submission. Start with one complete vertical slice—sign-in, a book list from network and cache, a test, and a pipeline—then expand on a proven foundation.",
    ],
    sections: [
      {
        title: {
          ar: "مواصفة المشروع ومعايير قبول قابلة للقياس وإعادة الفحص",
          en: "Project specification and measurable, re-checkable acceptance criteria",
        },
        paragraphs: {
          ar: [
            "ثبّت المواصفة قبل الشيفرة: نطاق التطبيق ومستخدموه ومهامهم الجوهرية الثلاث على الأقل، وشاشاته وبياناته ومصدر واجهته، وميزة الإذن وميزة دون اتصال وحركة ذات معنى، وبيئاته الثلاث وإعداد كل منها. ارسم حدود الطبقات: عرض لا يعرف شبكة، وحالة تنسق حالات تحميل وبيانات وخطأ، ومستودعات بيانات تخفي مصدر شبكة أو تخزين محلي خلف واجهة واحدة، ونماذج مجال لا تتسرب إليها تفاصيل ترميز. وكل مهمة جوهرية لها حالاتها الأربع مصممة — تحميل وبيانات وفراغ وخطأ قابل لإعادة — قبل بناء شاشتها، لأن حالة خطأ تلصق لاحقًا تبدو دائمًا ملصقة.",
            "ابدأ بشريحة عمودية واحدة كاملة قبل أي توسع: تسجيل دخول وقائمة كتب تجلب من واجهة وتخزن محليًا وتعرض دون اتصال، باختبار وحدة لمنطقها واختبار ودجت لحالاتها وخط أنابيب أخضر يبنيها. شريحة تثبت كل الطبقات مبكرًا تكشف صعوبات مصادقة وتخزين واختبار وهي رخيصة، بينما عشر شاشات هيكلية بلا بيانات حقيقية تنهار عند أول انقطاع شبكة. ومعايير القبول التالية أرقام وعتبات وأدلة لا انطباعات، وكل معيار يعيد مراجع فحصه بأمر أو بناء أو تقرير دون ثقة بكلامك. الجدول يربط كل معيار بعتبته ودليل تحققه صراحة.",
          ],
          en: [
            "Fix the specification before code: the app's domain, users, and at least three core tasks; its screens, data, and API source; the permission feature, offline feature, and meaningful motion; and its three environments with each one's configuration. Draw layer boundaries: presentation knowing no network, state coordinating loading/data/error states, data repositories hiding network or local-storage source behind one interface, and domain models with no encoding details leaking in. Every core task has its four states designed—loading, data, empty, retryable error—before its screen is built, because an error state bolted on later always looks bolted on.",
            "Start with one complete vertical slice before any expansion: sign-in and a book list fetched from an API, cached locally, and shown offline, with a unit test for its logic, a widget test for its states, and a green pipeline building it. A slice proving every layer early exposes authentication, caching, and testing difficulties while cheap, whereas ten skeletal screens without real data collapse at the first network drop. The acceptance criteria below are numbers, thresholds, and evidence, not impressions, each re-checkable by a reviewer via command, build, or report without trusting your word. The table ties each criterion explicitly to its threshold and verification evidence.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// مواصفة ختامية (docs/capstone-spec.md):
//
// النطاق: مكتبة قراءة شخصية.
// مهام أساسية:
//   1. دخول آمن؛ وجلسة تبقى بعد إعادة تشغيل التطبيق.
//   2. تصفح/بحث مكتبة من الواجهة؛ وآخر بيانات معروفة
//      تظهر دون اتصال؛ والتغيرات تتزامن عند إعادة الاتصال.
//   3. افتح كتابًا وتتبع تقدمًا ونزّل لقراءة دون اتصال
//      خلف تدفق إذن سياقي.
//
// حدود معمارية:
//   عرض -> حالة -> نطاق -> مستودعات
//   المستودعات تخفي مصدر شبكة مقابل تخزين محلي.
//   لا سر خادم في أي مكان بحزمة التطبيق.
//   بيئات: تطوير/تجهيز/إنتاج وإعداد منفصل.
//
// شريحة عمودية أولًا:
//   دخول وقائمة كتب (واجهة وتخزين وعرض دون اتصال)
//   واختبار وحدة وعنصر وخط أخضر.
//   عندها فقط: بحث وتنزيلات وصقل حركة.
//
// كل شاشة أساسية تصمم حالات أربع قبل البناء:
//   تحميل | بيانات | فراغ | خطأ قابل للإعادة
//
// تعريف إتمام لكل ميزة:
//   حالات مصممة ودلالات موسومة وRTL مفحوص،
//   واختبارات مكتوبة وخط أخضر ووثائق محدثة.`,
          explanation: {
            ar: "مواصفة مثبتة قبل شيفرة بمهام جوهرية وحدود طبقات وشريحة عمودية أولى وحالات أربع لكل شاشة، فلا يبنى توسع فوق أساس غير مثبت.",
            en: "A specification fixed before code with core tasks, layer boundaries, a first vertical slice, and four states per screen, so no expansion builds on an unproven foundation.",
          },
          expectedOutput: `// مراجع يقرأ المواصفة ويتنبأ بمهام التطبيق
// وطبقاته وبيئاته وترتيب شرائحه دون
// سؤال المؤلف. الغموض يُحل بالوثائق،
// لا يُكتشف بالتصحيح.`,
        },
        table: {
          title: {
            ar: "معايير قبول قابلة للقياس وأدلة تحققها",
            en: "Measurable acceptance criteria and their verification evidence",
          },
          headers: {
            ar: ["معيار القبول", "العتبة", "دليل التحقق"],
            en: ["Acceptance criterion", "Threshold", "Verification evidence"],
          },
          rows: [
            {
              cellsAr: [
                "اختبارات آلية خضراء",
                "وحدة وودجت لمهام جوهرية وتكامل واحد على الأقل، كلها ناجحة",
                "تقرير خط أنابيب بأمر اختبار واحد قابل لإعادة التشغيل",
              ],
              cellsEn: [
                "Green automated tests",
                "Unit and widget tests for core tasks plus at least one integration test, all passing",
                "Pipeline report with one re-runnable test command",
              ],
            },
            {
              cellsAr: [
                "عمل دون اتصال ومزامنة",
                "آخر بيانات تظهر دون شبكة وتغيرات تزامن عند عودتها بلا فقد أو تكرار",
                "سيناريو وضع طيران موثق واختبار مستودع بيانات",
              ],
              cellsEn: [
                "Offline work and synchronization",
                "Last data shows without network; changes sync on return without loss or duplication",
                "Documented airplane-mode scenario and repository test",
              ],
            },
            {
              cellsAr: [
                "مصادقة آمنة بلا أسرار مشحونة",
                "رموز في تخزين آمن ولا سر خادم في الحزمة المفكوكة",
                "فحص نصوص حزمة إصدار ومراجعة تخزين رموز",
              ],
              cellsEn: [
                "Secure authentication, no shipped secrets",
                "Tokens in secure storage; no server secret in the unpacked bundle",
                "Release-bundle string scan and token-storage review",
              ],
            },
            {
              cellsAr: [
                "خط أنابيب وبناء موقع",
                "تحليل واختبار وبناء إصدار موقع برقم بناء متزايد ووسم وملاحظات",
                "تشغيل خط أنابيب أخضر وحزمة موقعة قابلة للفحص",
              ],
              cellsEn: [
                "Pipeline and signed build",
                "Analysis, tests, and signed release build with increasing build number, tag, and notes",
                "Green pipeline run and inspectable signed bundle",
              ],
            },
            {
              cellsAr: [
                "وصول واتجاه عربي كاملان",
                "مهمة قارئ شاشة مكتملة وتخطيط عربي سليم عند أكبر خط",
                "توثيق فحص وصول ولقطات عربية وإنجليزية لشاشات جوهرية",
              ],
              cellsEn: [
                "Complete accessibility and Arabic direction",
                "Screen-reader task completed; sound Arabic layout at largest font",
                "Documented accessibility check and Arabic/English core-screen captures",
              ],
            },
            {
              cellsAr: [
                "أداء مقاس بصدق",
                "سيناريو تمرير أو فتح شاشة في وضع ملف شخصي بأرقام مسجلة",
                "تقرير قياس بجهاز وسيناريو وخط أساس ونتيجة",
              ],
              cellsEn: [
                "Honestly measured performance",
                "Scroll or screen-open scenario in profile mode with recorded numbers",
                "Measurement report with device, scenario, baseline, and result",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شاشات كثيرة أولًا وأدلة أخيرًا وصفة انهيار",
            en: "Warning: many screens first, evidence last is a collapse recipe",
          },
          body: {
            ar: "مشروع يبدأ بعشر شاشات هيكلية ثم يحاول لصق مصادقة وتخزين واختبارات ووصول في الأسبوع الأخير ينتهي بنظام متناقض لا يصمد أمام شبكة منقطعة أو مراجع. شريحة عمودية مكتملة واحدة أولًا تثبت كل الطبقات، ثم توسع فوق أساس مختبر.",
            en: "A project starting with ten skeletal screens then bolting on authentication, caching, tests, and accessibility in the final week ends with a contradictory system withstanding neither a dropped network nor a reviewer. One complete vertical slice first proves every layer; then expand on a tested foundation.",
          },
        },
      },
      {
        title: {
          ar: "تدفق متكامل وأدلة: من تسجيل دخول إلى بناء موقع أخضر",
          en: "One integrated flow and its evidence: from sign-in to a green signed build",
        },
        paragraphs: {
          ar: [
            "تتبع مهمة جوهرية من الطرف إلى الطرف: مستخدم يسجل دخوله فتتحقق واجهتك خادميًا وتعيد رموزًا تحفظ في تخزين آمن، وقائمة كتبه تجلب من واجهة وتخزن محليًا وتعرض فورًا من التخزين عند فتح تال، وانقطاع شبكة يعرض آخر بيانات مع إشارة وضع دون اتصال لا شاشة خطأ ميتة، وتقدم قراءة يحدث محليًا ويزامن عند عودة الاتصال بلا تكرار، وتنزيل كتاب يطلب إذنًا بشرح سياقي وبديل عند الرفض، وحركة انتقال غلاف بـ`Hero` تحترم تقليل الحركة. أي فشل يصبح حالة واجهة مفهومة قابلة لإعادة المحاولة، وكل خطوة لها اختبار أو دليل قياس. إن استطعت سرد مهمتك هكذا بلا فجوة فتصميمك متماسك؛ وحيث تتعثر القصة موقع عملك التالي.",
            "الأدلة تجمع في مكان واحد يراجعه مقيم دون مطاردة: مستودع بتعليمات تشغيل واختبار وبناء، وخط أنابيب أخضر ظاهر، وتقرير اختبارات، وبناء إصدار موقع، وقياس أداء مسجل، وتوثيق فحص وصول واتجاه، وأصول متجر وسياسة خصوصية. وكل ادعاء في وصف مشروعك يقابله دليل قابل لإعادة الفحص؛ «يعمل دون اتصال» يقابلها سيناريو وضع طيران واختبار مستودع، و«سريع» يقابلها أرقام ملف شخصي، و«متاح» يقابلها مهمة قارئ شاشة موثقة. المثال اختبارات ودجت لحالات شاشة جوهرية هي قلب دليل الجودة القابل لإعادة التشغيل.",
          ],
          en: [
            "Trace a core task end to end: a user signs in, your API verifies server-side and returns tokens stored in secure storage; their book list fetches from the API, caches locally, and shows instantly from cache on next open; a network drop shows last data with an offline indicator, not a dead error screen; reading progress updates locally and syncs on reconnection without duplication; downloading a book requests permission with contextual explanation and a denial alternative; and a Hero cover transition respects reduced motion. Every failure becomes an understandable retryable interface state, and every step has a test or measurement evidence. If you can narrate your task this way with no gap, your design coheres; where the story stumbles is your next work site.",
            "Evidence gathers in one place a grader reviews without chasing: a repository with run, test, and build instructions; a visible green pipeline; a test report; a signed release build; recorded performance measurement; documented accessibility and direction checks; and store assets with a privacy policy. Every claim in your project description matches re-checkable evidence: 'works offline' matches an airplane-mode scenario and repository test, 'fast' matches profile-mode numbers, 'accessible' matches a documented screen-reader task. The example is widget tests for a core screen's states, the heart of re-runnable quality evidence.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// library_screen_test.dart - حالات شاشة أساسية.
// يُشغّل بأمر واحد: flutter test
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

// بدائل اختبار تقوم مقام نتائج مستودع؛ لا شبكة
// حقيقية ولا ساعة جدار وحتمي كل تشغيل.
// (العنصر تحت الاختبار مستورد من حزمة التطبيق.)

void main() {
  testWidgets('shows loading state while fetching',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: _LibraryHarness(state: 'loading')),
    );
    expect(find.byType(CircularProgressIndicator), findsOneWidget);
  });

  testWidgets('shows books with progress in data state',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: _LibraryHarness(state: 'data')),
    );
    expect(find.text('The Design of Everyday Things'),
        findsOneWidget);
    expect(find.text('Reading progress 65 percent'),
        findsOneWidget);
  });

  testWidgets('shows empty state with a clear next action',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: _LibraryHarness(state: 'empty')),
    );
    expect(find.text('Your library is empty'), findsOneWidget);
    expect(find.text('Browse catalog'), findsOneWidget);
  });

  testWidgets('shows retryable error, never a white screen',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: _LibraryHarness(state: 'error')),
    );
    expect(find.text('Could not load your library'),
        findsOneWidget);
    expect(find.text('Retry'), findsOneWidget);
  });

  testWidgets('Arabic RTL layout mirrors without overflow',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        locale: Locale('ar'),
        home: Directionality(
          textDirection: TextDirection.rtl,
          child: _LibraryHarness(state: 'data'),
        ),
      ),
    );
    expect(tester.takeException(), isNull);
  });
}

// الهيكل يعرض كل حالة حتميًا للاختبارات؛
// والشاشة الحقيقية تستلم الحالات نفسها من طبقة
// إدارة حالتها المغذاة بالمستودعات.
class _LibraryHarness extends StatelessWidget {
  const _LibraryHarness({required this.state});
  final String state;

  @override
  Widget build(BuildContext context) {
    switch (state) {
      case 'loading':
        return const Scaffold(
            body: Center(child: CircularProgressIndicator()));
      case 'empty':
        return const Scaffold(
          body: Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text('Your library is empty'),
                Text('Browse catalog'),
              ],
            ),
          ),
        );
      case 'error':
        return const Scaffold(
          body: Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text('Could not load your library'),
                Text('Retry'),
              ],
            ),
          ),
        );
      default:
        return const Scaffold(
          body: ListTile(
            title: Text('The Design of Everyday Things'),
            subtitle: Text('Reading progress 65 percent'),
          ),
        );
    }
  }
}`,
          explanation: {
            ar: "اختبارات ودجت حتمية لحالات شاشة جوهرية الأربع واتجاه عربي، تشغل بأمر واحد في خط أنابيب أخضر، فتتحول ادعاءات الجودة إلى أدلة قابلة لإعادة الفحص.",
            en: "Deterministic widget tests for a core screen's four states and Arabic direction, run by one command in a green pipeline, turning quality claims into re-checkable evidence.",
          },
          expectedOutput: `$ flutter test
# كل الاختبارات نجحت: تحميل وبيانات وفراغ وخطأ قابل
# للإعادة وRTL عربي بلا فيض.
# خط أخضر على التزام الإصدار؛ وحزمة موقعة
# مبنية من الالتزام نفسه بوسم وملاحظات.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل ادعاء يقابله دليل قابل لإعادة الفحص",
            en: "Tip: every claim matches re-checkable evidence",
          },
          body: {
            ar: "قبل التسليم راجع وصف مشروعك جملة جملة واسأل: أين دليل هذه؟ «دون اتصال» سيناريو واختبار، و«سريع» أرقام ملف شخصي، و«متاح» مهمة قارئ شاشة. ادعاء بلا دليل احذفه أو ابن دليله.",
            en: "Before submission, review your project description sentence by sentence asking: where is this one's evidence? 'Offline' is a scenario and test, 'fast' is profile numbers, 'accessible' is a screen-reader task. A claim without evidence gets deleted or gets its evidence built.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم الموزون: أوزان وأدلة وخصومات صريحة",
          en: "The weighted rubric: weights, evidence, and explicit deductions",
        },
        paragraphs: {
          ar: [
            "السلّم يوزع 100 نقطة على سبعة محاور تعكس أولويات إنتاج حقيقية: معمارية وإدارة حالة 15، وواجهة وتخزين دون اتصال 15، ومصادقة وأمن 10، واختبارات وجودة 15، وخط أنابيب وبناء موقع وإصدار 15، ووصول واتجاه عربي 15، وأصول متجر ووثائق وتواصل 15. لكل محور أدلة مطلوبة معلنة في الجدول؛ عمل بلا دليل قابل لإعادة التشغيل لا يأخذ نقاط محوره مهما بدا مقنعًا في عرض. والخصومات الصريحة لأخطاء هيكلية — سر خادم في الحزمة، وبيانات إنتاج مختبرة، وبناء متجر يشير لبيئة وهمية، وغياب حالات خطأ، وادعاءات متجر كاذبة — معلنة قبل التقييم بقيم محددة، فتصلحها قبل التسليم بدل مفاجأة الدرجة.",
            "قبل التسليم راجع عملك كخصم بسلّم التقييم نفسه: شغّل الاختبارات وخط الأنابيب من نسخة نظيفة، وافصل الشبكة واختبر دون اتصال، وارفض كل إذن، وكبّر الخط لأقصاه، وقلب اللغة عربيًا وإنجليزيًا، وابحث في حزمة الإصدار المفكوكة عن أسرار، وتحقق من رقم بناء ووسم وملاحظات. وثّق كل نتيجة وإصلاح في ملف مراجعة ذاتية مرفق؛ مراجع يرى أدلة وخصومات أصلحتها بنفسك يثق ببقية عملك أكثر من عرض لامع بلا فحوص. والجدول التالي السلّم الكامل بأوزانه وأدلته وخصوماته.",
          ],
          en: [
            "The rubric distributes 100 points over seven axes reflecting real production priorities: architecture and state management 15, API and offline caching 15, authentication and security 10, tests and quality 15, pipeline, signed build, and release 15, accessibility and Arabic direction 15, and store assets, documentation, and communication 15. Each axis has required evidence declared in the table; work without re-runnable evidence earns no axis points however convincing in a presentation. Explicit deductions for structural errors—a server secret in the bundle, testing on production data, a store build pointing at a fake environment, missing error states, false store claims—are declared before grading at specified values, so you fix them before submission instead of being surprised by the grade.",
            "Before submission, review your work as a hostile reviewer using the rubric itself: run tests and pipeline from a clean copy, disconnect the network and test offline, deny every permission, maximize font scale, flip language Arabic and English, search the unpacked release bundle for secrets, and verify build number, tag, and notes. Document every result and fix in an attached self-review file; a reviewer seeing evidence and deductions you fixed yourself trusts the rest of your work more than a glossy presentation without checks. The table below is the full rubric with weights, evidence, and deductions.",
          ],
        },
        code: {
          language: "dart",
          snippet: `// قائمة مراجعة ذاتية (ترتيب سلّم وأكبر
// خصومات أولًا). أرفق النتائج بالتقديم.
//
// [ ] فك حزمة إصدار: ابحث بالسلاسل عن مفاتيح
//     خادم وكلمات مرور ومواد توقيع. يجب ألا يوجد شيء.
// [ ] أكد بناء متجر يشير لواجهة إنتاج ويحمل
//     اسم/أيقونة متجر بلا شريط بيئة.
// [ ] وضع طيران: آخر بيانات تظهر والتغيرات تُدرج،
//     وإعادة الاتصال تزامن دون فقد أو تكرار.
// [ ] ارفض كل إذن: التطبيق يبقى ذا قيمة ببدائل،
//     والرفض الدائم يرشد للإعدادات.
// [ ] أكبر مقياس خط وعربية وإنجليزية: لا قص
//     أو تداخل أو جمع مكسور أو أيقونة اتجاه خاطئ.
// [ ] مهمة قارئ شاشة: رحلة أساسية قابلة للإتمام
//     بلا عينين بعناصر مسماة بالفعل.
// [ ] تشغيل نسخة نظيفة: pub get وتحليل واختبار وبناء
//     إصدار كلها خضراء بأوامر موثقة.
// [ ] رقم بناء زِيد ووسم git حاضر وملاحظات إصدار
//     بشرية مكتوبة وخطة طرح معلنة.
// [ ] سياسة خصوصية وإعلانات بيانات تطابق سلوك
//     تطبيق حقيقي؛ ولقطات من التطبيق الفعلي.
//
// وثّق كل نتيجة وإصلاح في SELF_REVIEW.md.`,
          explanation: {
            ar: "مراجعة خصم ذاتية بترتيب أكبر الخصومات أولًا وأدلة قابلة لإعادة التشغيل، فتحول مفاجآت التقييم إلى إصلاحات هادئة قبل التسليم.",
            en: "Hostile self-review ordered by largest deductions first with re-runnable evidence, turning grading surprises into quiet pre-submission fixes.",
          },
          expectedOutput: `// SELF_REVIEW.md مرفق بنتيجة كل فحص
// وإصلاحات مطبقة. المصحح يتحقق أدلة بدل
// الثقة بادعاءات؛ وخصومات معلنة وجدها
// المؤلف أولًا لا تكلف شيئًا بعد الإصلاح.`,
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي: أوزان وأدلة وخصومات صريحة",
            en: "Capstone rubric: weights, evidence, and explicit deductions",
          },
          headers: {
            ar: ["المحور", "النقاط", "الأدلة المطلوبة", "خصومات صريحة معلنة"],
            en: [
              "Axis",
              "Points",
              "Required evidence",
              "Declared explicit deductions",
            ],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وإدارة حالة",
                "15",
                "حدود طبقات موثقة وحالة واحدة متسقة وحالات شاشة أربع",
                "منطق شبكة في ودجت أو حالة متناثرة لكل شاشة: حتى ‎-8",
              ],
              cellsEn: [
                "Architecture and state management",
                "15",
                "Documented layer boundaries, one consistent state approach, four screen states",
                "Network logic in widgets or scattered per-screen state: up to -8",
              ],
            },
            {
              cellsAr: [
                "واجهة وتخزين دون اتصال",
                "15",
                "سيناريو دون اتصال موثق ومزامنة بلا فقد أو تكرار واختبار مستودع",
                "شاشة خطأ ميتة عند انقطاع شبكة أو فقد تغيرات: حتى ‎-10",
              ],
              cellsEn: [
                "API and offline caching",
                "15",
                "Documented offline scenario, sync without loss or duplication, repository test",
                "Dead error screen on network drop or lost changes: up to -10",
              ],
            },
            {
              cellsAr: [
                "مصادقة وأمن",
                "10",
                "رموز في تخزين آمن وفحص حزمة بلا أسرار وبيئات منفصلة",
                "سر خادم في الحزمة: ‎-10 كاملة واعتبار الحادث أمنيًا",
              ],
              cellsEn: [
                "Authentication and security",
                "10",
                "Tokens in secure storage, bundle scan without secrets, separated environments",
                "Server secret in bundle: full -10, treated as a security incident",
              ],
            },
            {
              cellsAr: [
                "اختبارات وجودة",
                "15",
                "وحدة وودجت وتكامل خضراء بأمر واحد وتحليل ثابت نظيف",
                "اختبارات مسار سعيد فقط أو متقلبة تتجاهل: حتى ‎-8",
              ],
              cellsEn: [
                "Tests and quality",
                "15",
                "Unit, widget, and integration green by one command; clean static analysis",
                "Happy-path-only or ignored flaky tests: up to -8",
              ],
            },
            {
              cellsAr: [
                "خط أنابيب وبناء موقع وإصدار",
                "15",
                "خط أخضر وبناء موقع ورقم بناء متزايد ووسم وملاحظات وخطة إطلاق مرحلي",
                "بناء متجر يشير لبيئة وهمية أو توقيع مفقود الخطة: حتى ‎-10",
              ],
              cellsEn: [
                "Pipeline, signed build, and release",
                "15",
                "Green pipeline, signed build, increasing build number, tag, notes, staged rollout plan",
                "Store build pointing at fake environment or planless signing: up to -10",
              ],
            },
            {
              cellsAr: [
                "وصول واتجاه عربي",
                "15",
                "مهمة قارئ شاشة موثقة وأكبر خط سليم وعربي كامل بجمع صحيح",
                "عناصر صامتة دلاليًا أو تخطيط عربي مكسور: حتى ‎-10",
              ],
              cellsEn: [
                "Accessibility and Arabic direction",
                "15",
                "Documented screen-reader task, sound largest font, complete Arabic with correct plurals",
                "Semantically silent elements or broken Arabic layout: up to -10",
              ],
            },
            {
              cellsAr: [
                "أصول متجر ووثائق وتواصل",
                "15",
                "وصف ولقطات فعلية وخصوصية وتصريحات مطابقة وتعليمات تشغيل واختبار",
                "ادعاءات متجر كاذبة أو خصوصية لا تطابق السلوك: حتى ‎-10",
              ],
              cellsEn: [
                "Store assets, documentation, communication",
                "15",
                "Actual description and screenshots, matching privacy and declarations, run/test instructions",
                "False store claims or privacy mismatching behavior: up to -10",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خصومات معلنة قبل التقييم، بلا مفاجآت بعده",
            en: "Security: deductions declared before grading, no surprises after",
          },
          body: {
            ar: "سر في الحزمة أو اختبار على إنتاج أو ادعاء متجر كاذب أخطاء يعرف الطالب ثمنها مسبقًا من السلّم، فيصلحها قبل التسليم بدل اكتشافها في الدرجة. الإعلان المسبق عدالة تقييم وأداة تعليم معًا: يجعل الأولويات الهندسية صريحة قابلة للاتباع.",
            en: "A secret in the bundle, testing on production, or a false store claim are errors whose price students know in advance from the rubric, fixing them before submission instead of discovering them in the grade. Prior declaration is both grading fairness and a teaching tool: it makes engineering priorities explicit and followable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توسع شاشات قبل إثبات شريحة عمودية واحدة",
          en: "Expanding screens before proving one vertical slice",
        },
        body: {
          ar: "عشر شاشات هيكلية ببيانات وهمية تبدو تقدمًا وتنهار عند مصادقة حقيقية وانقطاع شبكة واختبار أول. شريحة مكتملة واحدة بكل طبقاتها وأدلتها تثبت المعمارية، ثم توسع فوق أساس آمن مختبر بدل ترقيع هيكل واسع مكشوف.",
          en: "Ten skeletal screens with fake data look like progress and collapse at real authentication, network drop, and first testing. One complete slice with all layers and evidence proves the architecture; then expand on a secure, tested foundation instead of patching a wide exposed skeleton.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "عرض لامع يخفي سرًا مشحونًا أو بيئة خاطئة",
          en: "A glossy presentation hiding a shipped secret or wrong environment",
        },
        body: {
          ar: "عرض سعيد لا يمحو سر خادم في حزمة قابلة للفك ولا بناء متجر يشير لتجريب. افحص الحزمة المفكوكة وإعداد الإنتاج بنفسك قبل التسليم بترتيب أكبر الخصومات، ووثق الفحص والإصلاح في مراجعة ذاتية مرفقة.",
          en: "A happy presentation erases neither a server secret in an unpackable bundle nor a store build pointing at staging. Inspect the unpacked bundle and production configuration yourself before submission in largest-deduction order, documenting check and fix in an attached self-review.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ميزات إضافية فوق أساس غير مثبت",
          en: "Extra features atop an unproven foundation",
        },
        body: {
          ar: "بحث متقدم وإشعارات وتقارير فوق مصادقة مهزوزة أو دون اتصال مكسور تزيد سطح الأعطال دون رفع التقييم. السلّم يوزن الأساس أولًا؛ استوف معايير القبول كاملة ثم توسع مرتبًا بالأثر والمخاطرة.",
          en: "Advanced search, notifications, and reports atop shaky authentication or broken offline behavior increase failure surface without raising the grade. The rubric weights the foundation first; meet every acceptance criterion, then extend ordered by impact and risk.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مراجعة خصم ذاتية بسلّم التقييم قبل التسليم",
          en: "Hostile self-review with the rubric before submission",
        },
        prompt: {
          ar: "راجع تسليمك بسلّم التقييم كخصم: افحص الحزمة عن أسرار، وافصل الشبكة، وارفض الأذونات، وكبر الخط، وقلب اللغة، وشغل كل شيء من نسخة نظيفة، ووثق كل نتيجة وإصلاح بترتيب أكبر الخصومات أولًا.",
          en: "Review your submission with the rubric as a hostile reviewer: scan the bundle for secrets, disconnect the network, deny permissions, maximize font, flip language, run everything from a clean copy, and document every result and fix ordered by largest deductions first.",
        },
        requirements: {
          ar: [
            "فحوص مرتبة بأكبر الخصومات أولًا: أسرار وبيئة ودون اتصال ووصول واتجاه.",
            "تشغيل نظيف موثق: تثبيت وتحليل واختبار وبناء إصدار بأوامر معلنة.",
            "كل نتيجة موثقة بدليل قابل لإعادة الفحص لا انطباع.",
            "إصلاحات مطبقة وإعادة فحص بعدها قبل اعتبار التسليم جاهزًا.",
          ],
          en: [
            "Checks ordered by largest deductions first: secrets, environment, offline, accessibility, direction.",
            "Documented clean run: install, analyze, test, and release build by declared commands.",
            "Every result documented with re-checkable evidence, not impression.",
            "Fixes applied and re-checked afterward before submission counts as ready.",
          ],
        },
        hint: {
          ar: "ابدأ بالخصومات الأكبر في السلّم — سر مشحون وبيئة خاطئة ودون اتصال مكسور — فهي الأعلى ثمنًا والأسهل فحصًا بنفسك قبل مقيم.",
          en: "Start with the rubric's largest deductions—shipped secret, wrong environment, broken offline—as they cost most and are easiest to check yourself before a grader.",
        },
        solution: {
          language: "dart",
          code: `// بنية SELF_REVIEW.md (أرفق بالتقديم):
//
// # مراجعة ذاتية عدائية وأكبر خصومات أولًا
//
// ## 1. أسرار وبيئة (مخاطر -10)
// - فككت حزمة إصدار وبحثت بالسلاسل عن مفاتيح
//   وكلمات مرور ومواد توقيع: لا شيء. [دليل:
//   أمر مسح وملخص مخرجات]
// - رابط واجهة بناء متجر الأساسي مطبوع بسجل إصدار:
//   https://api.example.com; name/icon are store
//   إصدارات؛ بلا شريط بيئة. [لقطة]
//
// ## 2. دون اتصال وأذونات (مخاطر -10)
// - وضع طيران: مكتبة تعرض آخر بيانات بمؤشر
//   دون اتصال؛ وتغير تقدم يُدرج؛ وإعادة اتصال تزامن
//   مرة بلا تكرار. [خطوات سيناريو ونتيجة]
// - إذن تنزيل مرفوض: بديل يدوي
//   يعرض؛ ورفض دائم يرشد للإعدادات.
//
// ## 3. إمكانية وصول وعربية (مخاطر -10)
// - مهمة TalkBack أساسية أُتمت بلا عينين. [خطوات]
// - أكبر خط وعربية وإنجليزية: لا قص/تداخل؛
//   وأعداد جمع 0/1/2/5/20 صحيحة. [لقطات]
//
// ## 4. أدلة نسخة نظيفة
// - flutter pub get / analyze / test / build appbundle
//   --release: كلها خضراء من استنساخ طازج. [سجلات]
// - رقم بناء ووسم git وملاحظات إصدار متحقق.
//
// ## إصلاحات مطبقة أثناء المراجعة
// - (اذكر كل عيب وجدته وإصلاحه ونتيجة إعادة فحصه)`,
          explanation: {
            ar: "مراجعة منهجية بأكبر الخصومات أولًا وأدلة قابلة لإعادة التشغيل، فتحول مفاجآت التقييم إلى إصلاحات هادئة موثقة قبل التسليم.",
            en: "Methodical review by largest deductions first with re-runnable evidence, turning grading surprises into quiet documented fixes before submission.",
          },
        },
      },
      {
        title: {
          ar: "احسب درجتك بالسلّم وخطط إصلاح أعلى أثر",
          en: "Score yourself with the rubric and plan highest-impact repair",
        },
        prompt: {
          ar: "قيّم مشروعك محورًا محورًا بأدلة مطلوبة وخصومات صريحة، ثم رتب إصلاحاتك بأثر النقاط والمخاطرة: ما يصلح أولًا قبل تسليم قريب، وما يؤجل بوعي موثق دون ادعاء اكتماله.",
          en: "Score your project axis by axis with required evidence and explicit deductions, then order repairs by point impact and risk: what is fixed first before a near submission, and what is consciously deferred with documentation, without claiming completeness.",
        },
        requirements: {
          ar: [
            "درجة كل محور مبررة بدليل موجود أو غائب صراحة لا بانطباع عام.",
            "خصومات هيكلية مطبقة كما أعلنت في السلّم قبل التقييم.",
            "إصلاحات مرتبة بأثر نقاط ومخاطرة مستخدم معًا.",
            "مؤجلات موثقة بصدق في وصف التسليم دون ادعاءات كاذبة.",
          ],
          en: [
            "Each axis score justified by explicitly present or absent evidence, not general impression.",
            "Structural deductions applied as declared in the rubric before grading.",
            "Repairs ordered by point impact and user risk together.",
            "Deferrals documented honestly in the submission description without false claims.",
          ],
        },
        hint: {
          ar: "نقطة تستعاد بإصلاح دليل غائب أرخص غالبًا من ميزة جديدة؛ اسأل عن كل محور: ما أصغر عمل يثبت هذا الادعاء لمراجع؟",
          en: "A point recovered by fixing absent evidence is usually cheaper than a new feature; ask of each axis: what is the smallest work proving this claim to a reviewer?",
        },
        solution: {
          language: "dart",
          code: `// مثال تقييم ذاتي (استبدل بأدلتك):
//
// محور                              مكتسب / وزن
// معمارية وحالة               12 / 15
//   دليل: وثائق طبقات وحالات أربع. فجوة: شاشة
//   ما زالت تستدعي مستودعًا مباشرة؛ وإعادة هيكلة مجدولة.
// واجهة وتخزين دون اتصال              13 / 15
//   دليل: سيناريو طيران واختبار مستودع.
// مصادقة وأمان          10 / 10
//   دليل: تخزين آمن ومسح حزمة نظيف.
// اختبارات وجودة                    11 / 15
//   دليل: وحدة وعناصر خضراء. فجوة: لا اختبار
//   تكامل بعد (-4 محور). إصلاح أعلى أثر.
// خط وبناء موقع وإصدار      14 / 15
//   دليل: خط أخضر وحزمة موقعة ووسم.
// إمكانية وصول وعربية             12 / 15
//   دليل: مهمة TalkBack ولقطات عربية. فجوة:
//   فحص أكبر خط مفقود بشاشة إعدادات.
// أصول متجر وتوثيق       13 / 15
//   دليل: إدراج صادق وخصوصية وتعليمات.
//
// مجموع محاور: 85/100. خصومات معلنة: لا شيء وُجد.
// ترتيب إصلاح قبل تقديم:
//   1. اختبار تكامل دخول -> فتح كتاب (+4)
//   2. فحص أكبر خط إعدادات وإصلاحه (+2)
//   3. إعادة هيكلة حد شاشة/مستودع (+2)
// مؤجل بصدق: بحث متقدم (موثق
// عملًا مستقبليًا؛ غير مدعى في الإدراج).`,
          explanation: {
            ar: "تقييم ذاتي بأدلة وخصومات معلنة يحوّل الدرجة من مفاجأة إلى خطة إصلاح مرتبة بالأثر، ومؤجلات موثقة بصدق تحفظ ثقة المراجع.",
            en: "Self-scoring with evidence and declared deductions turns the grade from surprise into an impact-ordered repair plan, with honest documented deferrals preserving reviewer trust.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي إنتاجي نظام واحد تتسق فيه معمارية وبيانات ومصادقة واختبارات وإصدار ووصول، لا شاشات منفصلة.",
      "شريحة عمودية مكتملة أولًا تثبت كل الطبقات، ثم توسع فوق أساس مختبر آمن.",
      "معايير قبول قابلة للقياس وأدلة قابلة لإعادة التشغيل هي عملة التقييم؛ ادعاء بلا دليل لا يأخذ نقاطًا.",
      "سلّم موزون من 100 نقطة وخصومات صريحة معلنة مسبقًا يحول التقييم من مفاجأة إلى خطة إصلاح قبل التسليم.",
      "سر مشحون أو بيئة خاطئة أو دون اتصال مكسور أخطاء هيكلية تصلح قبل أي ميزة إضافية أو عرض لامع.",
    ],
    takeawaysEn: [
      "A production capstone is one system where architecture, data, authentication, tests, release, and accessibility cohere, not separate screens.",
      "One complete vertical slice first proves every layer; then expand on a tested, secure foundation.",
      "Measurable acceptance criteria and re-runnable evidence are grading currency; a claim without evidence earns no points.",
      "A 100-point weighted rubric with pre-declared explicit deductions turns grading from surprise into a pre-submission repair plan.",
      "A shipped secret, wrong environment, or broken offline behavior are structural errors fixed before any extra feature or glossy presentation.",
    ],
    glossary: [
      {
        term: "Vertical Slice",
        definition: {
          ar: "ميزة واحدة مكتملة عبر كل الطبقات من واجهة لبيانات لاختبار تثبت المعمارية مبكرًا قبل التوسع.",
          en: "One complete feature through every layer from interface to data to test, proving architecture early before expansion.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "عتبات قابلة للقياس وإعادة الفحص بأمر أو بناء أو تقرير تحدد اكتمال عمل إنتاجي.",
          en: "Measurable, re-checkable thresholds by command, build, or report defining production work completeness.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم يوزع نقاطًا على محاور بأوزان وأدلة مطلوبة وخصومات صريحة معلنة قبل التقييم.",
          en: "A grading scale distributing points over axes with weights, required evidence, and pre-declared explicit deductions.",
        },
      },
      {
        term: "Offline Cache",
        definition: {
          ar: "تخزين محلي يعرض آخر بيانات معروفة دون شبكة ويزامن التغيرات عند عودة الاتصال بلا فقد أو تكرار.",
          en: "Local storage showing last known data without network and synchronizing changes on reconnection without loss or duplication.",
        },
      },
      {
        term: "Secure Storage",
        definition: {
          ar: "تخزين منصة محمي لمفاتيح ورموز حساسة، بدل تفضيلات عادية أو نصوص صلبة في التطبيق.",
          en: "Protected platform storage for sensitive keys and tokens, instead of plain preferences or hard-coded strings in the app.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// flutter-capstone-production-app-demo.dart
// محاكاة Dart نقية: مقيّم قائمة جاهزية ختامية
// بمحاور سلّم موزونة وخصومات معلنة.
// شغّل: dart run flutter-capstone-production-app-demo.dart

class AxisScore {
  const AxisScore(this.axis, this.weight, this.earned);
  final String axis;
  final int weight;
  final int earned;
}

class Deduction {
  const Deduction(this.reason, this.points, this.present);
  final String reason;
  final int points;
  final bool present;
}

void report(
  String label,
  List<AxisScore> axes,
  List<Deduction> deductions,
) {
  final weightTotal =
      axes.map((a) => a.weight).reduce((a, b) => a + b);
  final earnedTotal = axes
      .map((a) => a.earned > a.weight ? a.weight : a.earned)
      .reduce((a, b) => a + b);
  final deductionTotal = deductions
      .where((d) => d.present)
      .map((d) => d.points)
      .fold(0, (a, b) => a + b);
  var finalScore = earnedTotal - deductionTotal;
  if (finalScore < 0) finalScore = 0;

  print('== \$label ==');
  for (final axis in axes) {
    print('  \${axis.axis}: \${axis.earned}/\${axis.weight}');
  }
  for (final d in deductions.where((d) => d.present)) {
    print('  deduction: \${d.reason} -\${d.points}');
  }
  print('  weights sum: \$weightTotal (must be 100)');
  print('  final score: \$finalScore/100');
}

void main() {
  final axes = <AxisScore>[
    AxisScore('architecture and state', 15, 12),
    AxisScore('api and offline caching', 15, 13),
    AxisScore('authentication and security', 10, 10),
    AxisScore('tests and quality', 15, 11),
    AxisScore('pipeline and signed release', 15, 14),
    AxisScore('accessibility and Arabic RTL', 15, 12),
    AxisScore('store assets and docs', 15, 13),
  ];

  report('honest submission, no structural errors', axes, [
    Deduction('server secret in bundle', 10, false),
    Deduction('store build points at staging', 10, false),
    Deduction('dead error screen offline', 10, false),
  ]);

  report('same work, secret shipped in bundle', axes, [
    Deduction('server secret in bundle', 10, true),
    Deduction('store build points at staging', 10, false),
    Deduction('dead error screen offline', 10, false),
  ]);

  print('Fix structural deductions before adding features: '
      'they cost most and endanger real users.');
}`,
    quiz: [
      {
        questionAr:
          "تسليم فيه سر خادم داخل الحزمة وبناء متجر يشير لبيئة تجريب وعرض تقديمي لامع. كيف يعالجه السلّم؟",
        questionEn:
          "A submission has a server secret inside the bundle, a store build pointing at staging, and a glossy presentation. How does the rubric treat it?",
        optionsAr: [
          "العرض اللامع يعوض الأخطاء الهيكلية",
          "السر مقبول إن كان مشفرًا محليًا",
          "خصومات صريحة معلنة مسبقًا لكل خطأ هيكلي، فتصلح قبل التسليم بدل اكتشافها مفاجأة في الدرجة، والعرض لا يمحوها",
          "بيئة التجريب في بناء متجر ميزة اختبار مفيدة للمستخدمين",
        ],
        optionsEn: [
          "The glossy presentation compensates for structural errors",
          "The secret is acceptable if locally encrypted",
          "Pre-declared explicit deductions for each structural error, fixed before submission instead of discovered as a grade surprise, and presentation erases none of them",
          "A staging environment in a store build is a useful testing feature for users",
        ],
        answer: 2,
        explanationAr:
          "هذه أخطاء هيكلية بأثمان معلنة في السلّم تحديدًا لتصلح قبل التسليم. سر مشحون منشور عمليًا وبيئة خاطئة تكسر منتجًا حقيقيًا، ولا عرض يغير ذلك.",
        explanationEn:
          "These are structural errors with prices declared in the rubric precisely to be fixed before submission. A shipped secret is effectively published and a wrong environment breaks a real product; no presentation changes that.",
      },
      {
        questionAr:
          "فريق بنى عشر شاشات هيكلية ببيانات وهمية ثم اكتشف أن مصادقة وتخزينًا واختبارات ووصولًا لا تلتصق بها. ما الدرس الذي يفرضه المشروع؟",
        questionEn:
          "A team built ten skeletal screens with fake data, then discovered authentication, caching, tests, and accessibility would not bolt on. What lesson does the capstone enforce?",
        optionsAr: [
          "شريحة عمودية مكتملة واحدة أولًا بكل طبقاتها وأدلتها تثبت المعمارية، ثم توسع فوق أساس آمن مختبر بدل ترقيع هيكل واسع مكشوف",
          "مزيد من الشاشات قبل الأساس يوزع المخاطرة",
          "الاختبارات والوصول زينة أخيرة إن بقي وقت",
          "إعادة كتابة كل شيء بإطار آخر تحل التماسك",
        ],
        optionsEn: [
          "One complete vertical slice first with all layers and evidence proves the architecture, then expand on a secure tested foundation instead of patching a wide exposed skeleton",
          "More screens before the foundation spreads risk",
          "Tests and accessibility are final decoration if time remains",
          "Rewriting everything in another framework solves coherence",
        ],
        answer: 0,
        explanationAr:
          "المصادقة والتخزين والاختبار والوصول قرارات معمارية في الطبقات لا زينة أخيرة. الشريحة المكتملة تكشف صعوباتها مبكرًا وهي رخيصة الإصلاح.",
        explanationEn:
          "Authentication, caching, testing, and accessibility are architectural decisions in the layers, not final decoration. A complete slice exposes their difficulties early while cheap to fix.",
      },
      {
        questionAr:
          "ادعاء في وصف مشروع: «التطبيق سريع ومتاح ويعمل دون اتصال» بلا أرقام ولا اختبارات ولا فحص موثق. كيف يقيم بمعايير هذا الدرس؟",
        questionEn:
          "A project description claims 'the app is fast, accessible, and works offline' with no numbers, tests, or documented checks. How is it assessed by this lesson's criteria?",
        optionsAr: [
          "يقبل لأن النية حسنة والعرض مقنع",
          "يمنح نصف النقاط تقديرًا للجهد",
          "يطلب حذف الادعاءات من الوصف فقط ويمنح النقاط كاملة",
          "لا نقاط محاور بلا أدلة قابلة لإعادة الفحص: أرقام ملف شخصي ومهمة قارئ شاشة وسيناريو دون اتصال واختبار، أو يحذف الادعاء",
        ],
        optionsEn: [
          "Accepted because intent is good and presentation convincing",
          "Awarded half points in appreciation of effort",
          "Claims merely deleted from the description and full points awarded",
          "No axis points without re-checkable evidence: profile numbers, a screen-reader task, an offline scenario and test, or the claim is deleted",
        ],
        answer: 3,
        explanationAr:
          "معايير القبول أرقام وأدلة يعيد مراجع فحصها، لا صفات تسويقية. كل ادعاء يقابله دليل قابل لإعادة التشغيل أو يحذف من الوصف والتقييم معًا.",
        explanationEn:
          "Acceptance criteria are numbers and evidence a reviewer re-checks, not marketing adjectives. Every claim matches re-runnable evidence or is deleted from description and grading together.",
      },
      {
        questionAr:
          "قبل تسليم قريب، مشروع ينقصه اختبار تكامل وفحص أكبر خط، ويريد صاحبه إضافة بحث متقدم لامع. ما ترتيب العمل الصحيح بالسلّم؟",
        questionEn:
          "Before a near submission, a project lacks an integration test and largest-font check, and its author wants to add shiny advanced search. What is the correct work order by the rubric?",
        optionsAr: [
          "البحث المتقدم أولًا لأنه يبهر المراجع",
          "إصلاح أدلة الأساس الأعلى أثرًا أولًا — اختبار تكامل وفحص خط — وتأجيل البحث موثقًا بصدق دون ادعائه، لأن السلّم يوزن الأساس قبل التوسع",
          "حذف الاختبارات الحالية لتوفير وقت للبحث",
          "تسليم كما هو وادعاء اكتمال كل شيء في الوصف",
        ],
        optionsEn: [
          "Advanced search first because it impresses the reviewer",
          "Repair highest-impact foundation evidence first—integration test and font check—and defer search documented honestly without claiming it, because the rubric weights foundation before expansion",
          "Deleting existing tests to save time for search",
          "Submitting as-is and claiming everything complete in the description",
        ],
        answer: 1,
        explanationAr:
          "نقاط الأساس وأدلة الجودة والوصول أعلى أثرًا ومخاطرة من ميزة إضافية فوق أساس ناقص، والتأجيل الموثق بصدق يحفظ ثقة المراجع ونقاط التواصل.",
        explanationEn:
          "Foundation points and quality/accessibility evidence outweigh an extra feature atop an incomplete base in impact and risk, and honest documented deferral preserves reviewer trust and communication points.",
      },
    ],
  },
];
