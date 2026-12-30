import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Identity and Access Management lesson. */
export const iamLessonInteractives: Record<string, LessonInteractive> = {
  "identity-access-management/iam-identity-authentication-authorization": {
    title: {
      ar: "محاكاة: رحلة تسجيل دخول (Sign-In Journey) من الادعاء إلى قرار الوصول",
      en: "Simulation: sign-in journey from claim to access decision",
    },
    intro: {
      ar: "تتبّع سارة من كتابة اسمها حتى السماح بالطلبات ورفض الرواتب، وانقر كل عقدة لترى أي سؤال تجيب عنه: من أنت؟ كيف أثبتّ؟ ماذا يحق لك؟",
      en: "Follow Sara from typing her name to orders allowed and payroll denied, clicking each node to see which question it answers: who are you, how did you prove it, what may you do?",
    },
    layout: "flow",
    nodes: [
      {
        id: "user",
        label: { ar: "المستخدمة سارة (User)", en: "User Sara" },
        role: { ar: "تدّعي هوية sara.lab", en: "Claims identity sara.lab" },
        detail: {
          ar: "كتابة الاسم ادعاء فقط لا إثبات. الهوية قد تكون شخصًا أو جهازًا أو خدمة، ولكل حساب معرّف فريد.",
          en: "Typing a name is only a claim, not proof. An identity may be a person, device, or service, each account with a unique identifier.",
        },
        examples: ["sara.lab", "passkey", "OTP"],
        hue: 265,
      },
      {
        id: "idp",
        label: {
          ar: "مزوّد الهوية (Identity Provider)",
          en: "Identity provider",
        },
        role: {
          ar: "يصادق بعاملين ويصدر جلسة",
          en: "Authenticates with two factors, issues session",
        },
        detail: {
          ar: "المصادقة مركزية هنا: كلمة مرور أو passkey وعامل ثانٍ وقفل حساب وسياسة موحدة، ثم إثبات موقع تثق به التطبيقات دون رؤية كلمة المرور.",
          en: "Authentication centralizes here: password or passkey, second factor, lockout, uniform policy, then signed proof apps trust without seeing the password.",
        },
        examples: ["Entra ID", "Keycloak", "MFA", "SSO"],
        hue: 210,
      },
      {
        id: "directory",
        label: { ar: "الدليل (Directory)", en: "Directory" },
        role: {
          ar: "حسابات ومجموعات وسمات",
          en: "Accounts, groups, attributes",
        },
        detail: {
          ar: "يخزن أن حساب سارة مفعّل وأنها في مجموعة مبيعات وقسمها وفرعها. مصدر حقيقة يغذّي قرارات المصادقة والتفويض.",
          en: "Stores that Sara's account is enabled, in the sales group, with her department and branch. A source of truth feeding authentication and authorization decisions.",
        },
        examples: ["Active Directory", "LDAP", "groups"],
        hue: 160,
      },
      {
        id: "app",
        label: {
          ar: "التطبيق والبوابة (Application)",
          en: "Application portal",
        },
        role: {
          ar: "يفرض التفويض على موارده",
          en: "Enforces authorization on its resources",
        },
        detail: {
          ar: "يثق بمصادقة المزوّد لكنه يقرر وحده: دور مبيعات يفتح الطلبات ويُرفض من الرواتب في الخادم نفسه، لا بإخفاء زر فقط.",
          en: "Trusts the provider's authentication but decides itself: sales role opens orders and is denied payroll on the server itself, not by hiding a button.",
        },
        examples: ["200 /orders", "403 /payroll", "RBAC"],
        hue: 25,
      },
      {
        id: "audit",
        label: { ar: "سجل التدقيق (Audit Log)", en: "Audit log" },
        role: { ar: "من فعل ماذا ومتى", en: "Who did what and when" },
        detail: {
          ar: "المحاسبة تسجل دخولًا ناجحًا بعاملين ورفض رواتب وسببه، فيصبح التحقيق والمراجعة ممكنين بعد أي حادثة.",
          en: "Accounting records a successful two-factor sign-in and the payroll denial with its reason, making investigation and review possible after any incident.",
        },
        examples: ["sign-in success", "403 denied", "SIEM"],
        hue: 330,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ادعاء الهوية", en: "1 · Identity claim" },
        body: {
          ar: "تكتب سارة sara.lab في البوابة؛ لا شيء مثبت بعد، فيحوّلها التطبيق لمزوّد الهوية.",
          en: "Sara types sara.lab at the portal; nothing is proven yet, so the app redirects her to the identity provider.",
        },
        nodeIndex: 0,
        payload: "sara.lab",
      },
      {
        title: {
          ar: "2 · المصادقة بعاملين",
          en: "2 · Two-factor authentication",
        },
        body: {
          ar: "يتحقق المزوّد من كلمة المرور ورمز التطبيق مقابل الدليل: الحساب مفعّل وغير مقفل.",
          en: "The provider verifies password and app code against the directory: account enabled, not locked.",
        },
        nodeIndex: 1,
        payload: "password + OTP",
      },
      {
        title: { ar: "3 · جلسة موقعة", en: "3 · Signed session" },
        body: {
          ar: "يصدر المزوّد جلسة باسم سارة ووقت المصادقة وطريقتها، وتعود بها إلى البوابة.",
          en: "The provider issues a session naming Sara, authentication time, and method, returning her to the portal.",
        },
        nodeIndex: 2,
        payload: "session amr=pwd+otp",
      },
      {
        title: {
          ar: "4 · تفويض مختلف لموردين",
          en: "4 · Different authorization per resource",
        },
        body: {
          ar: "الطلبات تفتح بدور مبيعات والرواتب تُرفض 403؛ مصادقة واحدة صحيحة وقرارا تفويض مختلفان.",
          en: "Orders open with the sales role and payroll is denied 403; one valid authentication, two different authorization decisions.",
        },
        nodeIndex: 3,
        payload: "200 orders · 403 payroll",
      },
      {
        title: { ar: "5 · محاسبة وتدقيق", en: "5 · Accounting and audit" },
        body: {
          ar: "يسجل السجل الدخول والرفض وسببهما؛ ثلاث قرارات منفصلة في ثوانٍ قابلة للتحقيق.",
          en: "The log records sign-in, denial, and reasons; three separate decisions in seconds, ready for investigation.",
        },
        nodeIndex: 4,
        payload: "audit event written",
      },
    ],
  },
};
