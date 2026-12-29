import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Windows Security lesson: a logon journey. */
export const windowsSecurityInteractives: Record<string, LessonInteractive> = {
  "windows-security/windows-architecture-processes-services": {
    title: {
      ar: "محاكاة: رحلة تسجيل دخول Windows من الشاشة إلى سطح المكتب (Logon Journey)",
      en: "Simulation: a Windows logon journey from sign-in screen to desktop",
    },
    intro: {
      ar: "شغّل الرحلة وتابع دخول مستخدم مختبر: Winlogon يعرض الشاشة، LSASS يتحقق من الاعتماد، يُبنى رمز الوصول، تُفتح الجلسة وسطح المكتب، ويُكتب حدث 4624 دليلًا في سجل الأمان.",
      en: "Play the journey and follow a lab user logon: Winlogon shows the screen, LSASS verifies credentials, an access token is built, the session and desktop open, and event 4624 is written to the Security log as evidence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "شاشة الدخول (Winlogon)",
          en: "Sign-in screen (Winlogon)",
        },
        role: { ar: "بوابة الجلسة الأولى", en: "First session gate" },
        detail: {
          ar: "Winlogon يدير سطح مكتب الدخول الآمن ويستقبل بيانات الاعتماد عبر موفر الاعتماد، بعيدًا عن تطبيقات المستخدم العادية.",
          en: "Winlogon manages the secure logon desktop and receives credentials via the credential provider, away from ordinary user apps.",
        },
        examples: ["Winlogon", "Ctrl+Alt+Del", "credential provider"],
        hue: 215,
      },
      {
        id: "node-2",
        label: { ar: "التحقق (LSASS)", en: "Verification (LSASS)" },
        role: { ar: "حارس الاعتماد المحلي", en: "Local credential guardian" },
        detail: {
          ar: "LSASS يتحقق مقابل SAM محليًا أو عبر Kerberos مع متحكم المجال، ويرفض أو يقبل دون كشف كلمة المرور للتطبيقات.",
          en: "LSASS verifies against the local SAM or via Kerberos with a domain controller, accepting or rejecting without exposing the password to apps.",
        },
        examples: ["LSASS", "SAM", "Kerberos"],
        hue: 190,
      },
      {
        id: "node-3",
        label: { ar: "رمز الوصول (Access Token)", en: "Access token" },
        role: { ar: "هوية وصلاحيات الجلسة", en: "Session identity and rights" },
        detail: {
          ar: "يُبنى رمز يحمل هوية المستخدم ومجموعاته وصلاحياته، ويرافق كل عملية يطلقها فيحسم وصولها للملفات والسجل والخدمات.",
          en: "A token is built carrying the user identity, groups, and privileges, accompanying every launched process and deciding its access to files, registry, and services.",
        },
        examples: ["whoami", "groups", "privileges"],
        hue: 160,
      },
      {
        id: "node-4",
        label: {
          ar: "الجلسة وسطح المكتب (Session & Desktop)",
          en: "Session and desktop",
        },
        role: { ar: "عمليات المستخدم تبدأ", en: "User processes start" },
        detail: {
          ar: "يبدأ explorer.exe وبرامج بدء التشغيل من مفاتيح Run وخدمات المستخدم، كل عملية ابنة تحمل الرمز نفسه وحدوده.",
          en: "explorer.exe and startup programs from Run keys and user services start, each child process carrying the same token and its limits.",
        },
        examples: ["explorer.exe", "Run keys", "startup"],
        hue: 130,
      },
      {
        id: "node-5",
        label: { ar: "الدليل (Event 4624)", en: "Evidence (Event 4624)" },
        role: { ar: "أثر في سجل الأمان", en: "Trace in the Security log" },
        detail: {
          ar: "يُكتب حدث دخول ناجح 4624 بحساب ونوع دخول وعنوان، فيستطيع المدافع إعادة بناء من دخل ومتى وكيف في أي تحقيق لاحق.",
          en: "A successful logon event 4624 is written with account, logon type, and address, letting a defender reconstruct who logged on, when, and how in any later investigation.",
        },
        examples: ["4624", "logon type 2", "Security log"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · شاشة الدخول (Winlogon)",
          en: "1 · Sign-in screen (Winlogon)",
        },
        body: {
          ar: "Winlogon يدير سطح مكتب الدخول الآمن ويستقبل بيانات الاعتماد عبر موفر الاعتماد، بعيدًا عن تطبيقات المستخدم العادية.",
          en: "Winlogon manages the secure logon desktop and receives credentials via the credential provider, away from ordinary user apps.",
        },
        nodeIndex: 0,
        payload: "credentials",
      },
      {
        title: { ar: "2 · التحقق (LSASS)", en: "2 · Verification (LSASS)" },
        body: {
          ar: "LSASS يتحقق مقابل SAM محليًا أو عبر Kerberos مع متحكم المجال، ويرفض أو يقبل دون كشف كلمة المرور للتطبيقات.",
          en: "LSASS verifies against the local SAM or via Kerberos with a domain controller, accepting or rejecting without exposing the password to apps.",
        },
        nodeIndex: 1,
        payload: "verify",
      },
      {
        title: { ar: "3 · رمز الوصول (Access Token)", en: "3 · Access token" },
        body: {
          ar: "يُبنى رمز يحمل هوية المستخدم ومجموعاته وصلاحياته، ويرافق كل عملية يطلقها فيحسم وصولها للملفات والسجل والخدمات.",
          en: "A token is built carrying the user identity, groups, and privileges, accompanying every launched process and deciding its access to files, registry, and services.",
        },
        nodeIndex: 2,
        payload: "token",
      },
      {
        title: {
          ar: "4 · الجلسة وسطح المكتب (Session & Desktop)",
          en: "4 · Session and desktop",
        },
        body: {
          ar: "يبدأ explorer.exe وبرامج بدء التشغيل من مفاتيح Run وخدمات المستخدم، كل عملية ابنة تحمل الرمز نفسه وحدوده.",
          en: "explorer.exe and startup programs from Run keys and user services start, each child process carrying the same token and its limits.",
        },
        nodeIndex: 3,
        payload: "explorer.exe",
      },
      {
        title: {
          ar: "5 · الدليل (Event 4624)",
          en: "5 · Evidence (Event 4624)",
        },
        body: {
          ar: "يُكتب حدث دخول ناجح 4624 بحساب ونوع دخول وعنوان، فيستطيع المدافع إعادة بناء من دخل ومتى وكيف في أي تحقيق لاحق.",
          en: "A successful logon event 4624 is written with account, logon type, and address, letting a defender reconstruct who logged on, when, and how in any later investigation.",
        },
        nodeIndex: 4,
        payload: "4624",
      },
    ],
  },
};
