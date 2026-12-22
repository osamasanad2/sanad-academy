import type { Course, CourseLesson } from "@/data/course-types";
import { cssUnit1Lessons } from "@/data/courses/css/unit-1-foundations";
import { cssUnit2Lessons } from "@/data/courses/css/unit-2-cascade-sizing";
import { cssUnit3Lessons } from "@/data/courses/css/unit-3-architecture-layout";
import { cssUnit4Lessons } from "@/data/courses/css/unit-4-modern-capstone";
import { jsUnit1Lessons } from "@/data/courses/javascript/unit-1-foundations";
import { jsUnit2Lessons } from "@/data/courses/javascript/unit-2-data-structures";
import { jsUnit3Lessons } from "@/data/courses/javascript/unit-3-browser-security";
import { jsUnit4Lessons } from "@/data/courses/javascript/unit-4-async-capstone";

export type { Course, CourseLesson };

export const courseCatalog: Course[] = [
  {
    slug: "css",
    code: "CSS",
    playgroundMode: "html",
    languageLabel: "HTML / CSS",
    titleAr: "تعلم CSS",
    titleEn: "Learn CSS",
    descriptionAr:
      "أتقن تنسيق الصفحات والتخطيط والاستجابة من الأساسيات إلى الأنماط المتقدمة.",
    descriptionEn:
      "Master styling, layout, and responsive design from fundamentals to advanced patterns.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "أساسيات CSS والمحددات والصندوق",
      "التتالي والأحجام والخلفيات والجداول",
      "الطبقات والاتجاهات والطباعة والسمات",
      "الحاويات والحركة والأداء والإتاحة والمشروع الختامي",
    ],
    roadmapEn: [
      "CSS fundamentals, selectors, and box model",
      "Cascade, sizing, backgrounds, and tables",
      "Layers, writing modes, typography, and themes",
      "Containers, motion, performance, a11y, and capstone",
    ],
    lessons: [
      ...cssUnit1Lessons,
      ...cssUnit2Lessons,
      ...cssUnit3Lessons,
      ...cssUnit4Lessons,
    ],
  },
  {
    slug: "javascript",
    code: "JS",
    playgroundMode: "javascript",
    languageLabel: "JavaScript",
    titleAr: "تعلم JavaScript",
    titleEn: "Learn JavaScript",
    descriptionAr:
      "مسار جامعي شامل في JavaScript من محرك التنفيذ والأنواع والإغلاقات إلى هياكل البيانات وDOM والأمان والتزامن والأداء والمشروع الختامي.",
    descriptionEn:
      "Complete JavaScript textbook track: execution model, closures, data structures, DOM & security, async concurrency, ES modules, performance, and capstone.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "الأساسيات ومحرك التنفيذ والدوال والإغلاقات والنماذج الأولية",
      "المصفوفات والكائنات و`Map`/`Set` والمولّدات ومعالجة الأخطاء",
      "DOM وتفويض الأحداث والنماذج والتخزين و`fetch` وأمن الواجهة",
      "حلقة الأحداث والوعود و`async/await` ووحدات ES والأداء والمشروع الختامي",
    ],
    roadmapEn: [
      "Execution model, types, closures, `this`, and prototypes",
      "Arrays, objects, `Map`/`Set`, generators, and error handling",
      "DOM, events, forms, storage, `fetch`, and frontend security",
      "Event loop, Promises, `async/await`, ES modules, performance, and capstone",
    ],
    lessons: [
      ...jsUnit1Lessons,
      ...jsUnit2Lessons,
      ...jsUnit3Lessons,
      ...jsUnit4Lessons,
    ],
  },
  {
    slug: "react",
    code: "React",
    playgroundMode: "readonly",
    languageLabel: "React (JSX)",
    titleAr: "React للتطبيقات",
    titleEn: "React applications",
    descriptionAr:
      "ابنِ واجهات قابلة لإعادة الاستخدام من Components وHooks وState.",
    descriptionEn:
      "Build reusable interfaces with components, hooks, and state.",
    levelAr: "متوسط",
    levelEn: "Intermediate",
    roadmapAr: [
      "Components وJSX",
      "Props وState",
      "Hooks",
      "الأحداث والنماذج",
      "Routing وData",
    ],
    roadmapEn: [
      "Components and JSX",
      "Props and state",
      "Hooks",
      "Events and forms",
      "Routing and data",
    ],
    lessons: [
      {
        slug: "react-components",
        titleAr: "Components وJSX",
        titleEn: "Components and JSX",
        summaryAr: "إنشاء أول component وتمرير البيانات بـprops.",
        summaryEn: "Create your first component and pass props.",
        duration: "28 دقيقة",
        source: "https://react.dev/learn",
        explanationAr: [
          "المكون دالة أو كائن يقبل props ويعيد JSX يصف واجهة قابلة للتحديث.",
          "JSX يشبه HTML لكنه يعبر عنه داخل JavaScript ويتحول إلى calls لبناء React Elements.",
          "يجب أن يعيد المكون عنصرًا واحدًا جذريًا أو Fragment أو مصفوفة من العناصر.",
          "تتدفق props من المكوّن الأب إلى الابن ولا تعدلها المكونات الابنة مباشرة.",
          "تُقسم واجهة التفاعل إلى Components صغيرة بمسؤوليات واضحة؛ وهذا يسهل الاختبار وإعادة الاستخدام.",
        ],
        explanationEn: [
          "A component accepts props and returns JSX that describes an updatable interface.",
          "JSX resembles HTML but lives inside JavaScript and is compiled into React element calls.",
          "A component must return one root element, Fragment, or array of elements.",
          "Props flow from parent to child and should not be mutated by the child.",
          "Break interactions into small components with clear responsibilities to improve reuse and testing.",
        ],
        code: "function Welcome({ name }) {\n  return <h1>أهلاً {name}</h1>;\n}",
        quiz: [
          {
            questionAr: "ما اسم المكون؟",
            questionEn: "What is the component name?",
            optionsAr: ["Welcome", "name", "h1"],
            optionsEn: ["Welcome", "name", "h1"],
            answer: 0,
          },
        ],
      },
    ],
  },
  {
    slug: "angular",
    code: "Ng",
    playgroundMode: "readonly",
    languageLabel: "Angular (TypeScript)",
    titleAr: "Angular للمؤسسات",
    titleEn: "Angular for applications",
    descriptionAr:
      "بناء تطبيقات ذات TypeScript وComponents وServices وRouting.",
    descriptionEn:
      "Build applications with TypeScript, components, services, and routing.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "TypeScript وAngular",
      "Components",
      "Templates وData binding",
      "Services وDI",
      "Routing وForms",
    ],
    roadmapEn: [
      "TypeScript and Angular",
      "Components",
      "Templates and binding",
      "Services and DI",
      "Routing and forms",
    ],
    lessons: [
      {
        slug: "angular-component",
        titleAr: "أول Component",
        titleEn: "First Angular component",
        summaryAr: "تعرف على Template والمكونات والبيانات.",
        summaryEn: "Learn templates, components, and data.",
        duration: "30 دقيقة",
        source: "https://angular.dev/overview",
        explanationAr: [
          "Angular Component يجمع Selector وTemplate والـStyles والـClass المنطقي.",
          "يكتب قالب HTML ويوجه البيانات بـInterpolation وProperty Binding وEvent Binding.",
          "تُستخدم الخدمات مع Dependency Injection لمشاركة المنطق والبيانات بين المكونات.",
          "ينظم Module أو Standalone Component اعتماداته ضمن بنية واضحة.",
          "تُفحص القيم وTypeScript Compiler يساعدك على اكتشاف الأخطاء قبل التشغيل.",
        ],
        explanationEn: [
          "An Angular component combines a selector, template, styles, and a logic class.",
          "Templates use interpolation, property binding, and event binding.",
          "Services with dependency injection share logic and data across components.",
          "Modules or standalone components organize application dependencies.",
          "Template and TypeScript checks help catch errors before runtime.",
        ],
        code: "@Component({\n  selector: 'app-welcome',\n  template: '<h1>أهلاً {{ name }}</h1>'\n})\nexport class WelcomeComponent { name = 'سند'; }",
        quiz: [
          {
            questionAr: "ما decorator المستخدم لتعريف المكون؟",
            questionEn: "Which decorator defines a component?",
            optionsAr: ["@Component", "@Module", "@Route"],
            optionsEn: ["@Component", "@Module", "@Route"],
            answer: 0,
          },
        ],
      },
    ],
  },
  {
    slug: "python",
    code: "PY",
    playgroundMode: "readonly",
    languageLabel: "Python 3",
    titleAr: "Python للمبتدئين",
    titleEn: "Python fundamentals",
    descriptionAr: "تعلم المتغيرات والهياكل والدوال ومكتبات Python.",
    descriptionEn:
      "Learn variables, structures, functions, and Python libraries.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "Python syntax",
      "أنواع البيانات",
      "الدوال",
      "الوحدات والمكتبات",
      "مشروع عملي",
    ],
    roadmapEn: [
      "Python syntax",
      "Data types",
      "Functions",
      "Modules and libraries",
      "Practical project",
    ],
    lessons: [
      {
        slug: "python-basics",
        titleAr: "أساسيات Python",
        titleEn: "Python basics",
        summaryAr: "كتابة أول برنامج والمتغيرات والجمل الشرطية.",
        summaryEn: "Write your first program, variables, and conditions.",
        duration: "20 دقيقة",
        source: "https://docs.python.org/3/tutorial/",
        explanationAr: [
          "Python تعتمد `indentation` لتحديد كتل الدوال والجمل الشرطية والحلقات.",
          "تستند المتغيرات إلى مراجع Objects، ولا يلزم إعلان النوع صراحةً.",
          "أنواع القيم الأساسية تشمل `str` و`int` و`float` و`bool` و`list` و`dict`.",
          "يُعرّف الشرط بـ`if` ويُكمل بـ`elif` و`else` مع شرط منطقي.",
          "تُستورد المكتبات بـ`import` وتُستخدم الدوال والأنواع الموجودة في Module المحدد.",
        ],
        explanationEn: [
          "Python uses indentation to define blocks for functions, conditions, and loops.",
          "Variables reference objects, and explicit type declarations are normally unnecessary.",
          "Core types include `str`, `int`, `float`, `bool`, `list`, and `dict`.",
          "Conditions use `if`, `elif`, and `else` with Boolean expressions.",
          "Use `import` to load modules and reuse their functions or types.",
        ],
        code: 'name = "سند"\nif name:\n    print(f"أهلاً {name}")',
        quiz: [
          {
            questionAr: "ما الدالة لطباعة النص؟",
            questionEn: "Which function prints text?",
            optionsAr: ["echo()", "print()", "write()"],
            optionsEn: ["echo()", "print()", "write()"],
            answer: 1,
          },
        ],
      },
    ],
  },
  {
    slug: "java",
    code: "JAVA",
    playgroundMode: "readonly",
    languageLabel: "Java",
    titleAr: "Java للمطورين",
    titleEn: "Java development",
    descriptionAr: "اتقن Type System والكائنات والمجموعات وواجهات Java.",
    descriptionEn: "Master types, objects, collections, and Java APIs.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "Java syntax",
      "الأنواع والمتغيرات",
      "OOP",
      "Collections",
      "الاستثناءات والمشاريع",
    ],
    roadmapEn: [
      "Java syntax",
      "Types and variables",
      "OOP",
      "Collections",
      "Exceptions and projects",
    ],
    lessons: [
      {
        slug: "java-basics",
        titleAr: "أول برنامج Java",
        titleEn: "First Java program",
        summaryAr: "فهم Class وMethod وmain.",
        summaryEn: "Understand classes, methods, and main.",
        duration: "22 دقيقة",
        source: "https://docs.oracle.com/javase/tutorial/java/",
        explanationAr: [
          "كل برنامج Java يبدأ بـ`Class` يحتوي method باسم `main` ويستقبل مصفوفة arguments.",
          "تتحدد الأنواع صراحةً؛ وتشمل الأنواع البدائية `int` و`double` و`boolean` والكائنات مثل `String`.",
          "تستخدم `System.out.println` لطباعة سطر، ويجب أن تتطابق الطريقة مع اسمها وSignature.",
          "يدعم Java البرمجة الكائنية عبر Encapsulation وInheritance وPolymorphism وAbstraction.",
          "تجمع واجهات Java الأساسية مثل Collections الكائنات وتوفر أنواعًا مثل `List` و`Set` و`Map`.",
        ],
        explanationEn: [
          "A Java program starts with a class containing `main`, which receives a string array.",
          "Types are explicit: primitives include `int`, `double`, and `boolean`, while `String` is an object.",
          "`System.out.println` prints a line and must match the declared method signature.",
          "Java supports encapsulation, inheritance, polymorphism, and abstraction.",
          "Collections APIs provide types such as `List`, `Set`, and `Map`.",
        ],
        code: 'public class Hello {\n  public static void main(String[] args) {\n    System.out.println("أهلاً Java");\n  }\n}',
        quiz: [
          {
            questionAr: "ما توقيع نقطة البداية?",
            questionEn: "What is the entry method signature?",
            optionsAr: ["start()", "main()", "run()"],
            optionsEn: ["start()", "main()", "run()"],
            answer: 1,
          },
        ],
      },
    ],
  },
];
